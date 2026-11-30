// 🌵 Copa do Nordeste do Brasil Oficial: formato real de 2026 (grupos cruzados, quartas 1A×2C…, semis/final ida e volta)
//   npx tsx --import ./scripts/node-stub-reg.mjs scripts/testa-nordeste-oficial.mts
import assert from 'node:assert/strict'
import { vagasNordeste, simulaNordeste, GRUPOS_NORDESTE_2026, ESTADOS_NORDESTE } from '../src/escalacao/nordeste-oficial'
import { clubeOficial, CLUBES_BR_TODOS } from '../src/escalacao/brasil-oficial'
const existe = (n: string) => !!clubeOficial(n)
const doEstado = (uf: string) => CLUBES_BR_TODOS.filter(c => c.uf === uf).map(c => c.nome)
for (const n of GRUPOS_NORDESTE_2026.flat()) assert.ok(existe(n), `clube real de 2026 existe no modo: ${n}`)
const rnd = (s: number) => () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x7fffffff }
let r = rnd(7)
const joga = () => ({ gc: Math.floor(r() * 4), gf: Math.floor(r() * 3) })
const pen = (a: string) => a
// T1: os reais
const v1 = vagasNordeste(1, () => null, new Set(), existe, doEstado)
assert.equal(v1.porEstado.flatMap(e => e.clubes).length, 20)
const res1 = simulaNordeste(v1, 123, 1, joga, pen)!
assert.ok(res1, 'T1 simula')
assert.deepEqual(res1.fases[0].tabelas.map(t => t.tabela.map(l => l.time).sort()), GRUPOS_NORDESTE_2026.map(g => [...g].sort()), 'T1 = grupos reais')
assert.equal(res1.jogos.filter(j => j.ctx.fase === 'Fase de grupos').length, 50, '50 jogos de grupo (5 rodadas × 10)')
for (const t of res1.fases[0].tabelas) for (const l of t.tabela) assert.equal(l.j, 5, 'cada um joga 5')
// cruzado: ninguém enfrenta alguém do próprio grupo
const grupoDe = new Map(res1.fases[0].tabelas.flatMap((t, i) => t.tabela.map(l => [l.time, i] as const)))
for (const j of res1.jogos.filter(j => j.ctx.fase === 'Fase de grupos')) { const a = grupoDe.get(j.casa)!, b = grupoDe.get(j.fora)!; assert.ok(a !== b && Math.floor(a / 2) === Math.floor(b / 2), 'A×B e C×D') }
assert.deepEqual(res1.fases.map(f => f.nome), ['Fase de grupos', 'Quartas de final', 'Semifinal', 'Final'])
assert.equal(res1.fases[1].confrontos.length, 4); assert.equal(res1.fases[1].confrontos[0].jogos.length, 1, 'quartas jogo único')
assert.equal(res1.fases[2].confrontos[0].jogos.length, 2, 'semi ida e volta'); assert.equal(res1.fases[3].confrontos[0].jogos.length, 2, 'final ida e volta')
const [A, , C] = res1.fases[0].tabelas.map(t => t.tabela.map(l => l.time))
assert.deepEqual([res1.fases[1].confrontos[0].a, res1.fases[1].confrontos[0].b], [A[0], C[1]], 'quartas 1A×2C na casa do 1º')
assert.equal(res1.classificacao.length, 20); assert.equal(res1.classificacao[0], res1.campeao)
// T2+: campeão/vice do estadual; clube em Libertadores/Sula sai e a vaga desce
const cls = (e: string) => e === 'Pernambucano' ? ['Sport', 'Náutico', 'Santa Cruz', 'Retrô'] : e === 'Baiano' ? ['Bahia', 'Vitória', 'Jacuipense', 'Juazeirense'] : null
const v2 = vagasNordeste(2, cls, new Set(['Bahia']), existe, doEstado)
assert.deepEqual(v2.porEstado.find(e => e.uf === 'PE')!.clubes, ['Sport', 'Náutico'])
assert.deepEqual(v2.porEstado.find(e => e.uf === 'BA')!.clubes, ['Vitória', 'Jacuipense', 'Juazeirense'], 'Bahia na Libertadores não joga')
assert.equal(v2.porEstado.flatMap(e => e.clubes).length, 20)
r = rnd(9)
const res2 = simulaNordeste(v2, 99, 2, joga, pen)!
assert.ok(res2)
const g2 = new Map(res2.fases[0].tabelas.flatMap((t, i) => t.tabela.map(l => [l.time, i] as const)))
for (const e of v2.porEstado) { const [x, y] = e.clubes; const a = g2.get(x)!, b = g2.get(y)!; assert.ok(a !== b && Math.floor(a / 2) === Math.floor(b / 2), `clássico ${e.uf} em grupos parceiros`) }
assert.equal(ESTADOS_NORDESTE.reduce((s, e) => s + e.vagas, 0), 20)
console.log('✅ Copa do Nordeste: formato real 2026')
