// 🟫 Série D do Brasil Oficial renovada pelos estaduais (01/12). Várias temporadas seguidas com os clubes reais do modo.
//   npx tsx --import ./scripts/node-stub-reg.mjs scripts/testa-serie-d-oficial.mts
import assert from 'node:assert/strict'
import { serieDProximoAno, cotaSerieD, SERIE_D_TAMANHO, UFS_BRASIL, campanhaDaSerieD, terceiraFaseDaSerieD } from '../src/escalacao/serie-d-oficial'
import { CLUBES_BR_TODOS, ESTADUAL_DA_UF } from '../src/escalacao/brasil-oficial'
import { simulaEstadual } from '../src/escalacao/estaduais'

const rnd = (s: number) => () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x7fffffff }
const embaralha = <T,>(a: T[], r: () => number) => { const x = [...a]; for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [x[i], x[j]] = [x[j], x[i]] } return x }
const clubes = CLUBES_BR_TODOS.map(c => ({ nome: c.nome, uf: c.uf }))
const ufDe = new Map(clubes.map(c => [c.nome, c.uf]))
assert.equal(UFS_BRASIL.length, 27)
assert.equal(UFS_BRASIL.reduce((s, uf) => s + cotaSerieD(uf), 0), 64, '64 vagas das federações (4 + 8×3 + 18×2)')

// pirâmide inicial = a real de 2026
let elite = new Map(CLUBES_BR_TODOS.filter(c => c.div === 'A' || c.div === 'B' || c.div === 'C').map(c => [c.nome, c.div as string]))
let D = CLUBES_BR_TODOS.filter(c => c.div === 'D').map(c => c.nome)
assert.equal(D.length, 96, 'D real de 2026 tem 96')
const turma = new Set(D.slice(0, 20)) // os 20 com técnico (o usuário é o 1º)
let totalSaiu = 0
for (let ano = 1; ano <= 12; ano++) {
  const r = rnd(1000 + ano)
  // estaduais do ano
  const cls = new Map<string, string[] | null>()
  for (const uf of UFS_BRASIL) {
    const est = ESTADUAL_DA_UF[uf]
    if (!est) { cls.set(uf, null); continue }
    const j = rnd(77 + ano)
    const res = simulaEstadual(est, ano * 31, () => ({ gc: Math.floor(j() * 4), gf: Math.floor(j() * 3) }), a => a)
    cls.set(uf, res?.classificacao ?? null)
  }
  // a D do ano: campanha embaralhada, 6 sobem (da 3ª fase), 2 caem da C
  const campanhaD = embaralha(D, r)
  const terceira = campanhaD.slice(0, 32)
  const sobem = terceira.slice(0, 6)
  const naC = [...elite].filter(([, d]) => d === 'C').map(([n]) => n)
  const caemDaC = embaralha(naC, r).slice(0, 2)
  const novaElite = new Map(elite); for (const n of caemDaC) novaElite.delete(n); for (const n of sobem) novaElite.set(n, 'C')
  const naElite = new Set(novaElite.keys())
  const res = serieDProximoAno({ caemDaC, naElite, campanhaD, terceiraFase: terceira, fixos: turma, clubes, classificacao: uf => cls.get(uf) ?? null })
  const prox = res.clubes
  // regras
  assert.equal(prox.length, SERIE_D_TAMANHO, `ano ${ano}: D com 96`)
  assert.equal(new Set(prox).size, prox.length, `ano ${ano}: ninguém repetido`)
  for (const n of prox) assert.ok(!naElite.has(n), `ano ${ano}: ${n} da A/B/C não joga a D`)
  for (const n of caemDaC) assert.ok(prox.includes(n), `ano ${ano}: rebaixado da C (${n}) cai na D`)
  for (const n of terceira) if (!sobem.includes(n)) assert.ok(prox.includes(n), `ano ${ano}: ${n} chegou à 3ª fase e fica`)
  for (const n of turma) if (D.includes(n) && !naElite.has(n)) assert.ok(prox.includes(n), `ano ${ano}: clube da turma (${n}) nunca sai`)
  // cada estado com estadual: os mais bem colocados sem divisão ficam com as vagas da cota
  for (const uf of UFS_BRASIL) {
    const c = cls.get(uf); if (!c) continue
    const viaEst = prox.filter(n => res.origem[n] === 'estadual' && ufDe.get(n) === uf)
    assert.ok(viaEst.length <= cotaSerieD(uf), `${uf}: no máximo a cota`)
    // ninguém pior colocado entra pelo estadual na frente de um melhor colocado elegível que ficou de fora
    const fora = c.filter(n => ufDe.get(n) === uf && !prox.includes(n) && !naElite.has(n))
    for (const n of viaEst) for (const f of fora) assert.ok(c.indexOf(n) < c.indexOf(f), `${uf}: ${n} entrou na frente de ${f}`)
  }
  const saiu = D.filter(n => !prox.includes(n) && !naElite.has(n))
  totalSaiu += saiu.length
  // próximo ano
  elite = novaElite; D = prox
}
assert.ok(totalSaiu > 50, `a D se renova de verdade (saíram ${totalSaiu} em 12 anos)`)

// campanha e 3ª fase saem do mata-mata guardado
const grupos = [{ tabela: [{ name: 'X', pts: 9, gf: 5, ga: 1 }, { name: 'Y', pts: 3, gf: 2, ga: 4 }] }, { tabela: [{ name: 'Z', pts: 7, gf: 4, ga: 2 }, { name: 'W', pts: 1, gf: 1, ga: 6 }] }]
const mm = [{ nome: '2ª fase', confrontos: [{ a: 'X', b: 'W' }, { a: 'Z', b: 'Y' }] }, { nome: '3ª fase', confrontos: [{ a: 'X', b: 'Z' }] }]
assert.deepEqual(campanhaDaSerieD(grupos, mm), ['X', 'Z', 'Y', 'W'])
assert.deepEqual(terceiraFaseDaSerieD(mm), ['X', 'Z'])
console.log(`✅ Série D pelos estaduais: 12 temporadas, 96 sempre, regras da CBF respeitadas (saíram ${totalSaiu} clubes no total)`)
