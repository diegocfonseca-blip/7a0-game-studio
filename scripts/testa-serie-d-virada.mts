// 🟫 Série D pelos estaduais — ponta a ponta no motor de verdade: começa na D, simula a temporada inteira, vira o ano
// (promocoesOficial + buildPyramid) e confere o mundo novo. 3 viradas.   npx tsx scripts/testa-serie-d-virada.mts
import assert from 'node:assert/strict'
const { createServer } = await import('vite')
const vite = await createServer({ server: { middlewareMode: true, watch: null }, appType: 'custom', logLevel: 'silent' })
const { reducer, INITIAL } = await vite.ssrLoadModule('/src/escalacao/store.tsx')
const { _forcaBrasilOficialParaTeste } = await vite.ssrLoadModule('/src/escalacao/sport.ts')
const carga = await vite.ssrLoadModule('/src/escalacao/baralho-oficial-carga.ts')
const P = await vite.ssrLoadModule('/src/escalacao/pyramidseason.tsx')
const BO = await vite.ssrLoadModule('/src/escalacao/brasil-oficial.ts')
_forcaBrasilOficialParaTeste(true); await carga.carregaBaralhoOficial()
const clube = BO.clubesDaDivisao('D')[5].nome
const s = reducer(INITIAL, { type: 'START_CAREER_SOLO', teamName: clube, formation: '4-3-3', rivals: 5, league: 'both', oficial: { clube } } as never)
assert.ok(s.oficial, 'carreira começou')
let pl = s.careerPlacements as Record<string, string>
let fundo = P.seedCpuSquadsOficial(s)
const semDiv = () => BO.CLUBES_BR_OUTROS.filter((c: { div: string }) => c.div === 'E').map((c: { nome: string }) => c.nome)
for (let ano = 1; ano <= 3; ano++) {
  const mundo = P.buildPyramid(s.managers, 0, s.seed, s.deckLeague, pl, fundo, true)
  assert.equal(mundo.D.length, 96, `ano ${ano}: D com 96 (veio ${mundo.D.length})`)
  assert.ok(Object.values(mundo).flat().some((t: { you?: boolean }) => t.you), `ano ${ano}: seu clube está no mundo`)
  const fim = P.simulaTemporadaOficial(mundo, s.seed + ano, 38, 2025 + ano)
  const cache = new Map<string, string[] | null>()
  const est = (e: string) => { if (!cache.has(e)) cache.set(e, P.computeEstadualCarreira(e, mundo, s.seed, ano)?.resultado.classificacao ?? null); return cache.get(e)! }
  const novo = P.promocoesOficial(fim.tables, fim.oficial, s.seed, semDiv(), est)
  const naD = Object.entries(novo).filter(([, d]) => d === 'D').map(([k]) => k)
  const sairam = Object.entries(novo).filter(([, d]) => d === 'E').length
  assert.equal(naD.length, 96, `ano ${ano}: 96 marcados na D`)
  for (const n of fim.oficial.D.sobem ?? []) assert.ok(!naD.includes(n), `ano ${ano}: quem subiu (${n}) não fica na D`)
  for (const k of Object.keys(novo).filter(k => /^m\d+$/.test(k))) assert.notEqual(novo[k], 'E', `ano ${ano}: clube com técnico ${k} nunca sai`)
  console.log(`ano ${ano}: sobem ${fim.oficial.D.sobem?.length} · saem da D ${sairam} · D do ano seguinte 96`)
  pl = { ...pl, ...novo }
  // fichas pros que chegaram (o jogo sorteia na hora)
  fundo = { ...P.seedCpuSquadsOficial({ ...s, careerPlacements: pl }), ...fundo }
}
console.log('✅ virada da Série D pelos estaduais: 3 anos no motor de verdade')
await vite.close()
