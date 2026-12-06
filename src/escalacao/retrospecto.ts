// ─── 🆚 RETROSPECTO ENTRE AMIGOS + ⭐ CRAQUE DO JOGO (13/10) ───────────────────
// Diego aprovou o mockup `scripts/mockups/online-3-ideias.png` (*"pode fazer o 1 e 2"*; a copa dos campeões ele NÃO quis).
//
// 🆚 RETROSPECTO: antes da bola rolar, a linha da Rádio no placar mostra "VOCÊ × <dono do outro clube>: 1V 0E 4D" e
//    uma provocação. Só jogo de GENTE × GENTE nas salas online (rápida e Minhas Ligas), de todas as salas. O banco
//    (`docs/sql/retrospecto.sql`) guarda por PAR de contas; só o DONO da sala escreve (host-autoritativo) e cada um só
//    lê os próprios pares. É zoeira: não dá prêmio, não mexe em jogo nem ranking.
//    🙈 ANTI-SPOILER: o host só grava a rodada quando o resultado já revelou na tela; a leitura acontece quando a rodada
//    COMEÇA — então o jogo que está rolando nunca entra no número que aparece antes dele.
//    🪑 Quem é quem sai do `seatUids` (assento → conta), nunca do nome. Sala de DUPLAS fica de fora (o "VOCÊ" seria
//    ambíguo) — regra 5 do CLAUDE.md: cuidado extremo com assento.
// ⭐ CRAQUE DO JOGO: no apito, a mesma linha mostra quem mais decidiu (gol vale 3, assistência 2 — o que vale pro gol
//    vale pra assistência, regra de 19/09). Sem autor (jogador de mentira não tem súmula, regra 19/09) = sem craque.
import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

export type Retro = { v: number; e: number; d: number; /** 🆚 08/11: últimos até 10 jogos, do MEU lado: V/E/D, o mais novo no fim */ seq?: string
  /** 📜 23/11 livro do clássico (do MEU lado): último jogo, maior goleada e artilheiros (nome → gols) de cada lado */
  ultimo?: { eu: number; ele: number; em?: string }; maior?: { eu: number; ele: number; em?: string }; artMeus?: Record<string, number>; artDele?: Record<string, number> }
/** 🐔 23/11 (Diego: *"com dez vitórias de vantagem"*): freguês = 10 vitórias de vantagem ou mais */
export const FREGUES_VANTAGEM = 10
/** 🔥 a sequência que está valendo agora (do fim pra trás): `{ tipo: 'V', n: 3 }` = 3 vitórias seguidas. Menos de 2 = nada. */
export function sequenciaAtual(r: Retro | undefined): { tipo: 'V' | 'E' | 'D'; n: number } | null {
  const s = r?.seq ?? ''
  if (s.length < 2) return null
  const t = s[s.length - 1] as 'V' | 'E' | 'D'
  let n = 0
  for (let i = s.length - 1; i >= 0 && s[i] === t; i--) n++
  return n >= 2 ? { tipo: t, n } : null
}
export type JogoRetro = { a: string; b: string; ga: number; gb: number; /** 📜 quem fez os gols de cada lado (nome da carta) */ ea?: string[]; eb?: string[] }

/** grava os jogos de gente × gente de UMA rodada (só o dono da sala consegue; o banco ignora repetição da mesma chave) */
export function gravaRetrospecto(roomId: string, chave: string, jogos: JogoRetro[]): void {
  if (!roomId || jogos.length === 0) return
  void supabase.rpc('esc_retrospecto_soma', { p_room: roomId, p_chave: chave.slice(0, 120), p_jogos: jogos.slice(0, 20) }).then(() => {}, () => {})
}

/** lê o MEU retrospecto contra cada conta da lista. `chave` muda a cada rodada → relê (poucas linhas minúsculas) */
/** `espectadorDaSala`: quem só ASSISTE lê pela função do banco (o RLS só deixa cada conta ler os próprios pares) */
const RETRO_CACHE = new Map<string, { t: number; p: Promise<{ data: unknown }> }>()
export function useRetrospecto(eu: string | null | undefined, rivais: string[], chave: string, espectadorDaSala?: string | null): Record<string, Retro> {
  const [mapa, setMapa] = useState<Record<string, Retro>>({})
  const lista = rivais.filter(r => r && r !== eu).sort().join(',')
  useEffect(() => {
    if (!eu || !lista) { setMapa({}); return }
    let vivo = true
    const ids = lista.split(',')
    // 📉 06/12 (vigia: uma conta lia esc_retrospecto ~14×/min): a tela que remonta repetia a busca a cada montagem. Mesma
    // consulta (eu + rivais + chave) dentro de 60 s reaproveita a resposta; a `chave` muda a cada rodada, então nada fica velho.
    const ck = `${eu}|${lista}|${chave}|${espectadorDaSala ?? ''}`
    const ja = RETRO_CACHE.get(ck)
    const busca = ja && Date.now() - ja.t < 60_000 ? ja.p : espectadorDaSala
      ? supabase.rpc('esc_retrospecto_espectador', { p_room: espectadorDaSala, p_eu: eu, p_rivais: ids })
      : supabase.from('esc_retrospecto').select('a,b,vit_a,empates,vit_b,ultimos,ultimo,maior,artilheiros').or(`and(a.eq.${eu},b.in.(${ids.join(',')})),and(b.eq.${eu},a.in.(${ids.join(',')}))`)
    if (!ja || Date.now() - ja.t >= 60_000) RETRO_CACHE.set(ck, { t: Date.now(), p: Promise.resolve(busca) as Promise<{ data: unknown }> })
    if (RETRO_CACHE.size > 40) RETRO_CACHE.delete(RETRO_CACHE.keys().next().value as string)
    Promise.resolve(busca)
      .then(({ data }) => {
        if (!vivo || !Array.isArray(data)) return
        const m: Record<string, Retro> = {}
        type Placar = { ga: number; gb: number; em?: string } | null | undefined
        const vira = (p: Placar, euSouA: boolean) => p && typeof p.ga === 'number' ? { eu: euSouA ? p.ga : p.gb, ele: euSouA ? p.gb : p.ga, em: p.em } : undefined
        const arts = (o: Record<string, number> | null | undefined, lado: 'a' | 'b') => { const out: Record<string, number> = {}; for (const [k, n] of Object.entries(o ?? {})) if (k.startsWith(lado + '|')) out[k.slice(2)] = n; return out }
        for (const r of data as { a: string; b: string; vit_a: number; empates: number; vit_b: number; ultimos?: string; ultimo?: Placar; maior?: Placar; artilheiros?: Record<string, number> }[]) {
          // 'A' = a venceu · 'B' = b venceu (gravado do lado de `a`) → vira V/E/D do MEU lado
          const meu = (euSouA: boolean) => (r.ultimos ?? '').split('').map(c => c === 'E' ? 'E' : (c === 'A') === euSouA ? 'V' : 'D').join('')
          if (r.a === eu) m[r.b] = { v: r.vit_a, e: r.empates, d: r.vit_b, seq: meu(true), ultimo: vira(r.ultimo, true), maior: vira(r.maior, true), artMeus: arts(r.artilheiros, 'a'), artDele: arts(r.artilheiros, 'b') }
          else m[r.a] = { v: r.vit_b, e: r.empates, d: r.vit_a, seq: meu(false), ultimo: vira(r.ultimo, false), maior: vira(r.maior, false), artMeus: arts(r.artilheiros, 'b'), artDele: arts(r.artilheiros, 'a') }
        }
        setMapa(m)
      }, () => { /* sem rede: fica o que tinha */ })
    return () => { vivo = false }
  }, [eu, lista, chave, espectadorDaSala])
  return mapa
}

const PROVOCA: Record<'primeiro' | 'freguesia' | 'dono' | 'parelho' | 'atras' | 'frente', [string, string][]> = {
  // (23/11: "freguês" só com 10 vitórias de vantagem — até lá é só "na frente"/"atrás")
  atras: [['Ele leva vantagem. Hoje é dia de diminuir. 😤', 'They have the edge. Time to close the gap. 😤'], ['Tá atrás nesse clássico — revanche? 🔥', 'Behind in this derby — revenge time? 🔥'], ['Hoje dá pra encostar no placar geral. 👀', 'Today you can close in on the head-to-head. 👀']],
  frente: [['Você leva vantagem nesse clássico. 😏', 'You have the edge in this derby. 😏'], ['Tá na frente — hoje é pra aumentar. 📈', 'You are ahead — time to stretch it. 📈'], ['Mais uma e ele fica mais perto da placa de freguês. 🐔', 'One more and they get closer to the regulars plaque. 🐔']],
  primeiro: [['Primeiro duelo entre vocês. Que comece a história!', 'First ever meeting. Let the story begin!'], ['Nunca se enfrentaram. Hoje nasce uma rivalidade.', 'Never met before. A rivalry is born today.'], ['Estreia do confronto. Quem sai na frente?', 'Debut of the matchup. Who strikes first?']],
  freguesia: [['Freguesia declarada, hein? 😏', 'This is turning into a habit, huh? 😏'], ['Tá devendo essa, viu? 👀', 'You owe this one, you know? 👀'], ['Hoje é dia de quebrar o tabu? 🔨', 'Is today the day the curse breaks? 🔨'], ['O outro lado já tá rindo à toa. 😂', 'The other side is already laughing. 😂']],
  dono: [['Freguês de carteirinha do outro lado. 😎', 'Card-carrying customer on the other side. 😎'], ['Quem manda nesse clássico é você. 👑', 'You run this derby. 👑'], ['Mais uma pro freguês? 🍽️', 'Another one for the regular? 🍽️'], ['O rival entra pra tentar a revanche. 😤', 'The rival comes in looking for revenge. 😤']],
  parelho: [['Clássico parelho. Ninguém dá mole. 🤝', 'An even derby. Nobody gives an inch. 🤝'], ['Tudo muito igual. Hoje desempata? ⚖️', 'Dead even. Does today break the tie? ⚖️'], ['Rivalidade das boas: ninguém manda em ninguém.', 'A proper rivalry: nobody owns anybody.']],
}
/** a frase do retrospecto antes da bola rolar */
export function fraseRetro(r: Retro | undefined, en: boolean, semente: number): string {
  const t = r ? r.v + r.e + r.d : 0
  const tipo = t === 0 ? 'primeiro' : r!.d >= r!.v + FREGUES_VANTAGEM ? 'freguesia' : r!.v >= r!.d + FREGUES_VANTAGEM ? 'dono' : r!.d >= r!.v + 2 ? 'atras' : r!.v >= r!.d + 2 ? 'frente' : 'parelho'
  const lista = PROVOCA[tipo]
  const par = lista[Math.abs(semente) % lista.length]
  const p = en ? par[1] : par[0]
  if (t === 0) return p
  const placar = en ? `${r!.v}W · ${r!.e}D · ${r!.d}L in ${t} ${t === 1 ? 'game' : 'games'}.` : `${r!.v}V · ${r!.e}E · ${r!.d}D em ${t} ${t === 1 ? 'jogo' : 'jogos'}.`
  return `${placar} ${p}`
}

export type GolCraque = { name: string; min: number; home: boolean; assist?: string }
/** ⭐ o craque do jogo: gol 3, assistência 2; desempata quem marcou mais e depois quem marcou primeiro. null = sem autor nenhum */
export function craqueDoJogo(gols: GolCraque[]): { name: string; home: boolean; gols: number; assist: number } | null {
  const t = new Map<string, { name: string; home: boolean; gols: number; assist: number; primeiro: number }>()
  const bom = (n?: string) => !!n && n.trim().length > 1 && !/^(gol|goal)\b/i.test(n.trim())
  for (const g of gols) {
    if (bom(g.name)) { const k = `${g.home}|${g.name}`; const x = t.get(k) ?? { name: g.name, home: g.home, gols: 0, assist: 0, primeiro: g.min }; x.gols++; t.set(k, x) }
    if (bom(g.assist)) { const k = `${g.home}|${g.assist}`; const x = t.get(k) ?? { name: g.assist!, home: g.home, gols: 0, assist: 0, primeiro: g.min }; x.assist++; t.set(k, x) }
  }
  const lista = [...t.values()].sort((a, b) => (b.gols * 3 + b.assist * 2) - (a.gols * 3 + a.assist * 2) || b.gols - a.gols || a.primeiro - b.primeiro)
  return lista[0] ? { name: lista[0].name, home: lista[0].home, gols: lista[0].gols, assist: lista[0].assist } : null
}
export function fraseCraque(c: { name: string; gols: number; assist: number }, clube: string, en: boolean): string {
  const g = c.gols ? (en ? `⚽ ${c.gols} ${c.gols === 1 ? 'goal' : 'goals'}` : `⚽ ${c.gols} ${c.gols === 1 ? 'gol' : 'gols'}`) : ''
  const a = c.assist ? (en ? `🅰️ ${c.assist} ${c.assist === 1 ? 'assist' : 'assists'}` : `🅰️ ${c.assist} ${c.assist === 1 ? 'assistência' : 'assistências'}`) : ''
  return `${c.name} · ${clube} · ${[g, a].filter(Boolean).join(' · ')}`
}
