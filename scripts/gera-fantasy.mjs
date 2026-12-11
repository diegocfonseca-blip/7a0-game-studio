// 🔨 Leilão Fantasy: lê docs/fantasy/elenco-*.md e gera
//   · src/escalacao/fantasy/baralho.ts (o baralho no jogo — só o Fantasy importa isto)
//   · docs/sql/fantasy-cartas.sql (a carga da tabela esc_fantasy_cartas no banco)
// node scripts/gera-fantasy.mjs
import { readFileSync, writeFileSync, readdirSync } from 'node:fs'
const CLUBES = {
  'athletico-pr': 'Athletico-PR', 'atletico-mg': 'Atlético-MG', bahia: 'Bahia', bragantino: 'Bragantino', corinthians: 'Corinthians',
  coritiba: 'Coritiba', cruzeiro: 'Cruzeiro', flamengo: 'Flamengo', fluminense: 'Fluminense', gremio: 'Grêmio', mirassol: 'Mirassol',
  palmeiras: 'Palmeiras', santos: 'Santos', 'sao-paulo': 'São Paulo', vasco: 'Vasco', vitoria: 'Vitória', novorizontino: 'Novorizontino',
  juventude: 'Juventude', 'vila-nova': 'Vila Nova', fortaleza: 'Fortaleza',
}
const slug = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const POS = new Set(['GOL', 'LAT', 'ZAG', 'MEI', 'ATA'])
const cartas = [], avisos = []
for (const f of readdirSync('docs/fantasy').filter(f => /^elenco-.*\.md$/.test(f)).sort()) {
  const k = f.replace(/^elenco-|\.md$/g, '')
  const clube = CLUBES[k]
  if (!clube) { avisos.push(`arquivo sem clube conhecido: ${f}`); continue }
  let n = 0, tit = 0
  for (const l of readFileSync(`docs/fantasy/${f}`, 'utf8').split('\n')) {
    if (!l.startsWith('|')) continue
    const c = l.split('|').slice(1, -1).map(x => x.trim())
    if (c.length < 6 || !POS.has(c[1])) continue
    const [nome, pos, t, fame, lo, hi] = c
    const fa = Number(fame), a = Number(lo), b = Number(hi)
    if (!nome || !(fa >= 1 && fa <= 4) || !(a > 30 && b >= a && b < 100)) { avisos.push(`${clube}: linha estranha "${nome}"`); continue }
    let id = `${slug(clube)}|${slug(nome)}`
    // dois xarás no mesmo clube (ex.: os dois Marcos Paulo do Juventude, ZAG e ATA): o id ganha a posição, o nome fica limpo
    if (cartas.some(x => x.id === id)) id = `${id}-${pos.toLowerCase()}`
    if (cartas.some(x => x.id === id)) { avisos.push(`${clube}: repetido ${nome}`); continue }
    const titular = /^s/i.test(t)
    cartas.push({ id, nome, clube, pos, titular, fame: fa, lo: a, hi: b }); n++; if (titular) tit++
  }
  if (tit !== 11) avisos.push(`${clube}: ${tit} titulares (devia ser 11)`)
  if (n < 18) avisos.push(`${clube}: só ${n} jogadores`)
}
writeFileSync('src/escalacao/fantasy/baralho.ts', `// ⚠️ ARQUIVO GERADO por scripts/gera-fantasy.mjs a partir de docs/fantasy/elenco-*.md — não editar na mão.
// 🔨 Cartas SÓ do Leilão Fantasy (Série A 2027, elenco real de dez/2026). Nunca entram em sala, Partida Rápida, carreira ou álbum.
import type { CartaFantasy } from './motor'
export const CARTAS_FANTASY: CartaFantasy[] = [
${cartas.map(c => '  ' + JSON.stringify(c) + ',').join('\n')}
]
`)
const q = s => `'${String(s).replace(/'/g, "''")}'`
writeFileSync('docs/sql/fantasy-cartas.sql', `-- ⚠️ GERADO por scripts/gera-fantasy.mjs — a carga do baralho do Leilão Fantasy (${cartas.length} cartas)
insert into public.esc_fantasy_cartas (id, nome, clube, pos, titular, fame, lo, hi) values
${cartas.map(c => `(${q(c.id)}, ${q(c.nome)}, ${q(c.clube)}, ${q(c.pos)}, ${c.titular}, ${c.fame}, ${c.lo}, ${c.hi})`).join(',\n')}
on conflict (id) do update set nome = excluded.nome, clube = excluded.clube, pos = excluded.pos, titular = excluded.titular,
  fame = excluded.fame, lo = excluded.lo, hi = excluded.hi;
`)
console.log(`🃏 ${cartas.length} cartas de ${new Set(cartas.map(c => c.clube)).size} clubes`)
for (const a of avisos) console.log('⚠️', a)
