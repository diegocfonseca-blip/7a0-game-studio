// 🔨 trava do Leilão Fantasy: o motor roda 38 rodadas com o baralho de verdade e confere régua de gols, pontos e preços.
// npx tsx scripts/testa-fantasy.mts
import { CARTAS_FANTASY } from '../src/escalacao/fantasy/baralho'
import { rodadaDoDia, pontosDoDia, jogosDaRodada, precoInicial, variacao, cabe, contagem, formacaoDe, posicoesQueCabem, proximaVagaAuto, type Sec } from '../src/escalacao/fantasy/motor'
import { readFileSync } from 'node:fs'
const clubes = [...new Set(CARTAS_FANTASY.map(c => c.clube))].sort()
let falhas = 0; const ok = (c: boolean, m: string) => { if (!c) { falhas++; console.log('❌', m) } }
// cada clube joga 1 vez por rodada e enfrenta todo mundo 2× em 38
const vs = new Map<string, number>()
for (let d = 0; d < 38; d++) { const j = jogosDaRodada(clubes, d); ok(new Set(j.flat()).size === 20, `rodada ${d}: clube repetido`); for (const [a, b] of j) vs.set(a + '|' + b, (vs.get(a + '|' + b) ?? 0) + 1) }
ok(vs.size === 380, `confrontos casa/fora = ${vs.size} (devia 380)`)
// régua
let gols = 0, jogos = 0, zero = 0
const tot = new Map<string, number>(), preco = new Map(CARTAS_FANTASY.map(c => [c.id, precoInicial(c)]))
for (let d = 0; d < 38; d++) {
  const r = rodadaDoDia(CARTAS_FANTASY, clubes, d); const p = pontosDoDia(CARTAS_FANTASY, r)
  for (const j of r) { gols += j.gc + j.gf; jogos++; if (j.gc + j.gf === 0) zero++ }
  for (const [id, v] of Object.entries(p)) tot.set(id, (tot.get(id) ?? 0) + v.pts)
  for (const c of CARTAS_FANTASY) preco.set(c.id, Math.max(1, preco.get(c.id)! + variacao(c, p[c.id]?.pts)))
  ok(JSON.stringify(r) === JSON.stringify(rodadaDoDia(CARTAS_FANTASY, clubes, d)), `rodada ${d} não é determinística`)
}
const media = gols / jogos
console.log(`⚽ ${media.toFixed(2)} gols/jogo · 0×0 ${(100 * zero / jogos).toFixed(0)}%`)
ok(media > 2 && media < 3.2, 'média de gols fora de 2–3,2')
const top = [...tot.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8)
console.log('🏅 mais pontos em 38 rodadas:', top.map(([id, v]) => `${id} ${v}`).join(' · '))
const ini = CARTAS_FANTASY.map(precoInicial); console.log(`🏷️ preço inicial ${Math.min(...ini)}–${Math.max(...ini)} · soma dos 11 mais caros ${ini.sort((a, b) => b - a).slice(0, 11).reduce((s, x) => s + x, 0)}`)
const fim = [...preco.values()]; console.log(`🏷️ preço depois de 38 rodadas ${Math.min(...fim)}–${Math.max(...fim)}`)
ok(readFileSync('src/escalacao/fantasy/motor.ts', 'utf8') === readFileSync('supabase/functions/fantasy-rodada/motor.ts', 'utf8'), 'o motor da função do servidor está diferente do jogo: cp src/escalacao/fantasy/motor.ts supabase/functions/fantasy-rodada/')
// 📐 formação sai das posições compradas (Diego 11/12): 4-2-4 e 4-3-3 valem; dois goleiros, 5 atacantes ou defesa de 2 não
ok(formacaoDe(contagem(['GOL','LAT','LAT','ZAG','ZAG','MEI','MEI','ATA','ATA','ATA','ATA'])) === '4-2-4', 'formação 4-2-4')
ok(cabe(contagem(['GOL','LAT','LAT','ZAG','ZAG','MEI','MEI','MEI','ATA','ATA','ATA'])), '4-3-3 cabe')
ok(!cabe(contagem(['GOL','GOL'])), 'dois goleiros não cabem')
ok(!cabe(contagem(['ATA','ATA','ATA','ATA','ATA'])), '5 atacantes não cabem')
ok(!posicoesQueCabem(contagem(['GOL','LAT','ZAG','MEI','MEI','MEI','MEI','MEI','ATA','ATA'])).includes('ATA'), 'defesa de 2 obriga a completar a defesa')
for (const ini of [[], ['ATA','ATA','ATA','ATA'], ['MEI','MEI','MEI','MEI','MEI'], ['GOL']] as Sec[][]) {
  const q = contagem(ini); let n = ini.length
  while (n < 11) { const s = proximaVagaAuto(q); if (!s) break; q[s]++; n++ }
  ok(n === 11 && cabe(q), `completar ${ini.join(',') || 'vazio'} fecha 11 válido (${formacaoDe(q)})`)
}
console.log(falhas ? `❌ ${falhas} falha(s)` : '✅ Fantasy ok'); process.exit(falhas ? 1 : 0)
