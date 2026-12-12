// 🇧🇷 29/11: no Brasil Oficial, lenda de clube da MESMA série pode ser comprada/sondada; carta nova e clube de outra série seguem a régua.
//   npx tsx --import ./scripts/node-stub-reg.mjs scripts/testa-lance-serie-oficial.mts
import assert from 'node:assert/strict'
import { lancePermitido, contratacaoOficialPermitida, motivoCategoriaOficial } from '../src/escalacao/store'
const eu = { id: 0, teamName: 'Tricolor do Arruda', isHuman: true, squad: [] } as any
const botD = { id: 1, teamName: 'Flamengo', isHuman: false, squad: [] } as any
const botA = { id: 2, teamName: 'Palmeiras', isHuman: false, squad: [] } as any
const s = { oficial: {}, managers: [eu, botD, botA], youIdx: 0, careerPlacements: { m0: 'D', m1: 'D', m2: 'A', Santos: 'D', Bahia: 'B' }, careerDivision: 'D' } as any
const lenda = (extra = {}) => ({ id: 'x', name: 'K9', club: 'Santos', year: 2025, pos: 'ATA', fame: 5, ...extra }) as any
assert.equal(lancePermitido(s, eu, lenda()), false, 'lenda nova na D: não')
assert.ok(motivoCategoriaOficial(s, eu, lenda())?.pt.includes('interesse'))
assert.equal(lancePermitido(s, eu, lenda({ seller: 1 })), true, 'lenda que clube da D soltou: pode')
assert.equal(lancePermitido(s, eu, lenda({ seller: 2 })), false, 'lenda que clube da A soltou: não')
assert.equal(contratacaoOficialPermitida(s, eu, lenda(), 'Flamengo'), true, 'sondar lenda do Flamengo na D: pode')
assert.equal(contratacaoOficialPermitida(s, eu, lenda(), 'Santos'), true, 'time de fundo da D: pode')
assert.equal(contratacaoOficialPermitida(s, eu, lenda(), 'Bahia'), false, 'time de fundo da B: não')
assert.equal(lancePermitido(s, eu, lenda({ fame: 2 })), true, 'bom jogador na D: pode')
console.log('✅ lance/sondar por série no Brasil Oficial')
