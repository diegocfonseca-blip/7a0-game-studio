// 🔨 Leilão Fantasy — calcula a rodada do dia (jogos, pontos) e os preços do dia seguinte. UMA vez por dia, pra todas as ligas.
// Quem chama: a tela do Fantasy, quando `esc_fantasy_falta_calcular()` diz que a rodada de hoje ainda não existe (depois das 20h50).
// Idempotente: se outra chamada já gravou o dia, para. O motor é o MESMO do jogo (cópia de src/escalacao/fantasy/motor.ts).
import { createClient } from 'npm:@supabase/supabase-js@2.49.1'
import { diaDe, fechaMercado, rodadaDoDia, pontosDoDia, precoInicial, variacao, type CartaFantasy } from './motor.ts'

const cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'authorization, x-client-info, apikey, content-type' }

Deno.serve(async req => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors })
  const sb = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!)
  const agora = Date.now()
  const hoje = diaDe(agora)
  const ate = agora >= fechaMercado(hoje) ? hoje : hoje - 1
  const { data: ult } = await sb.from('esc_fantasy_rodadas').select('dia').order('dia', { ascending: false }).limit(1)
  let de = ult?.[0] ? ult[0].dia + 1 : ate
  if (de > ate) return new Response(JSON.stringify({ ok: true, nada: true }), { headers: { ...cors, 'content-type': 'application/json' } })
  de = Math.max(de, ate - 14) // nunca recalcula mais de 2 semanas de uma vez
  const { data: cs, error } = await sb.from('esc_fantasy_cartas').select('*')
  if (error || !cs?.length) return new Response(JSON.stringify({ erro: 'sem_cartas' }), { status: 500, headers: cors })
  const cartas = cs as CartaFantasy[]
  const clubes = [...new Set(cartas.map(c => c.clube))].sort()
  const feitos: number[] = []
  for (let d = de; d <= ate; d++) {
    const jogos = rodadaDoDia(cartas, clubes, d)
    const { error: e1 } = await sb.from('esc_fantasy_rodadas').insert({ dia: d, jogos })
    if (e1) break // outra chamada já gravou
    const pts = pontosDoDia(cartas, jogos)
    const linhas = Object.entries(pts).map(([carta, p]) => ({ dia: d, carta, pts: p.pts, ev: p.ev }))
    if (linhas.length) await sb.from('esc_fantasy_pontos').upsert(linhas)
    // preços do dia seguinte = preço de hoje + variação (o último preço gravado até hoje, ou o inicial)
    const { data: pr } = await sb.from('esc_fantasy_precos').select('carta, preco').eq('dia', d).limit(5000)
    const atual = new Map<string, number>()
    for (const x of pr ?? []) atual.set(x.carta, x.preco)
    const novos = cartas.map(c => ({ dia: d + 1, carta: c.id, preco: Math.max(1, (atual.get(c.id) ?? precoInicial(c)) + variacao(c, pts[c.id]?.pts)) }))
    await sb.from('esc_fantasy_precos').upsert(novos)
    feitos.push(d)
  }
  return new Response(JSON.stringify({ ok: true, feitos }), { headers: { ...cors, 'content-type': 'application/json' } })
})
