// 🌵 COPA DO NORDESTE DO BRASIL OFICIAL (29/11, Diego: *"tem que ter Copa do Nordeste também… com as mesmas regras oficiais…
// organize a data com base nos estaduais… é só pra quem disputa, igual estadual"*). Formato REAL de 2026
// (fonte: https://pt.wikipedia.org/wiki/Copa_do_Nordeste_de_Futebol_de_2026):
//  · 20 clubes, sem fase preliminar: campeão e vice dos 9 estaduais do ANO ANTERIOR (18) + 1 clube a mais pras 2 melhores
//    federações do Ranking Nacional (Bahia e Ceará = 20). Clube que disputa Libertadores ou Sul-Americana no ano NÃO joga
//    (foi o que tirou o Bahia, campeão de 2025) — a vaga desce pro próximo do estadual.
//  · 4 grupos de 5; turno único CRUZADO (A×B e C×D: cada um enfrenta os 5 do grupo parceiro); os 2 de cada estado ficam em grupos
//    parceiros (o clássico estadual acontece). Passam os 2 primeiros.
//  · Quartas em jogo único na casa do 1º (1A×2C · 1D×2B · 1B×2D · 1C×2A), empate = pênaltis.
//  · Semifinal e final em ida e volta, a volta na casa da melhor campanha; empate = pênaltis.
//  · Desempate na tabela: pontos, vitórias, saldo, gols pró (`ordena`). Cartões não existem no jogo.
//  · Campeão: vaga na 3ª fase da Copa do Brasil do ano seguinte.
//  · Calendário real: 25/03 a 06/06 — começa logo depois dos estaduais.
// ⚠️ INCERTO (régua minha, a mais simples que respeita o real): o sorteio dos grupos de 2027 em diante (o real tem potes que a
// fonte não detalha) e a vaga extra de BA/CE (o real usa o Ranking Nacional de Clubes; aqui o 3º do estadual). Piauí e RN não
// têm estadual no modo: ficam com o par real de 2026 (e, se faltar, o melhor do estado pela divisão).
import { type Joga, type Penaltis, type Linha, type Jogo, type Confronto, type CtxJogo, ordena, embaralha, rngDe, idaEVolta } from './campeonato-oficial'
import type { FaseEstadual, ResultadoEstadual } from './estaduais'

export const NOME_NORDESTE = 'Copa do Nordeste'
export type ResultadoNordeste = ResultadoEstadual

/** os grupos REAIS de 2026 (temporada 1), já com o nome dos clubes no modo */
export const GRUPOS_NORDESTE_2026: string[][] = [
  ['Vitória', 'ASA', 'Sousa', 'Fluminense-PI', 'Itabaiana'],
  ['Confiança', 'Juazeirense', 'Botafogo-PB', 'CRB', 'Piauí'],
  ['Sport', 'Ceará', 'Ferroviário-CE', 'América-RN', 'Imperatriz'],
  ['ABC', 'Fortaleza', 'Retrô', 'Jacuipense', 'Maranhão'],
]
/** estado → estadual do modo (PI e RN não têm) e quantas vagas (2; BA e CE 3) */
export const ESTADOS_NORDESTE: { uf: string; estadual?: string; vagas: number; real2026: string[] }[] = [
  { uf: 'AL', estadual: 'Alagoano', vagas: 2, real2026: ['CRB', 'ASA'] },
  { uf: 'BA', estadual: 'Baiano', vagas: 3, real2026: ['Vitória', 'Jacuipense', 'Juazeirense'] },
  { uf: 'CE', estadual: 'Cearense', vagas: 3, real2026: ['Fortaleza', 'Ceará', 'Ferroviário-CE'] },
  { uf: 'MA', estadual: 'Maranhense', vagas: 2, real2026: ['Maranhão', 'Imperatriz'] },
  { uf: 'PB', estadual: 'Paraibano', vagas: 2, real2026: ['Sousa', 'Botafogo-PB'] },
  { uf: 'PE', estadual: 'Pernambucano', vagas: 2, real2026: ['Retrô', 'Sport'] },
  { uf: 'PI', vagas: 2, real2026: ['Piauí', 'Fluminense-PI'] },
  { uf: 'RN', vagas: 2, real2026: ['América-RN', 'ABC'] },
  { uf: 'SE', estadual: 'Sergipano', vagas: 2, real2026: ['Confiança', 'Itabaiana'] },
]
export type VagasNordeste = { porEstado: { uf: string; clubes: string[] }[] }

/**
 * Quem joga. Temporada 1 = os 20 reais de 2026. Da 2ª em diante: pela classificação final de cada estadual do ano anterior
 * (`classificacao`), pulando quem está na Libertadores/Sul-Americana do ano (`fora`) e quem não existe no modo (`existe`).
 * `clubesDoEstado` = os outros clubes do estado (do melhor pro pior), pra fechar a vaga quando a classificação não basta.
 */
export function vagasNordeste(seasonNo: number, classificacao: (estadual: string) => string[] | null, fora: ReadonlySet<string>, existe: (nome: string) => boolean, clubesDoEstado: (uf: string) => string[]): VagasNordeste {
  const usados = new Set<string>()
  const porEstado = ESTADOS_NORDESTE.map(e => {
    const ordem: string[] = []
    const poe = (n: string) => { if (!ordem.includes(n)) ordem.push(n) }
    if (seasonNo > 1 && e.estadual) (classificacao(e.estadual) ?? []).forEach(poe)
    e.real2026.forEach(poe)
    clubesDoEstado(e.uf).forEach(poe)
    const clubes: string[] = []
    for (const n of ordem) {
      if (clubes.length >= e.vagas) break
      if (usados.has(n) || !existe(n) || (seasonNo > 1 && fora.has(n))) continue
      clubes.push(n); usados.add(n)
    }
    return { uf: e.uf, clubes }
  })
  return { porEstado }
}

const perdedor = (c: Confronto) => (c.vencedor === c.a ? c.b : c.a)
function unico(casa: string, fora: string, joga: Joga, pen: Penaltis, ctx: CtxJogo): Confronto {
  const p = joga(casa, fora, ctx)
  const jogos: Jogo[] = [{ casa, fora, gc: p.gc, gf: p.gf, ctx }]
  if (p.gc !== p.gf) return { a: casa, b: fora, jogos, vencedor: p.gc > p.gf ? casa : fora }
  return { a: casa, b: fora, jogos, vencedor: pen(casa, fora, ctx), penaltis: true }
}
/** turno único só contra o grupo parceiro: rodada r = A[i] × B[(i+r) % 5], mando alternado */
function cruzado(A: string[], B: string[]): [string, string][][] {
  const n = A.length
  return Array.from({ length: n }, (_, r) => A.map((a, i) => { const b = B[(i + r) % n]; return ((i + r) % 2 ? [b, a] : [a, b]) as [string, string] }))
}

/** monta os 4 grupos: T1 = os reais; depois, cada par estadual dividido entre grupos parceiros (A/B ou C/D), por sorteio */
export function gruposNordeste(v: VagasNordeste, seasonNo: number, r: () => number): string[][] | null {
  const todos = v.porEstado.flatMap(e => e.clubes)
  if (todos.length !== 20) return null
  if (seasonNo <= 1 && GRUPOS_NORDESTE_2026.flat().every(n => todos.includes(n))) return GRUPOS_NORDESTE_2026.map(g => [...g])
  // 10 duplas: os 2 primeiros de cada estado (9) + a dupla dos 3ºs de BA e CE
  const duplas: [string, string][] = v.porEstado.map(e => [e.clubes[0], e.clubes[1]] as [string, string])
  const extras = v.porEstado.flatMap(e => e.clubes.slice(2))
  duplas.push([extras[0], extras[1]])
  const ord = embaralha(duplas, r)
  const G: string[][] = [[], [], [], []]
  ord.forEach(([x, y], i) => {
    const par = i < 5 ? [0, 1] : [2, 3]
    const [g1, g2] = r() < 0.5 ? par : [par[1], par[0]]
    G[g1].push(x); G[g2].push(y)
  })
  return G.map(g => embaralha(g, r))
}

/** a Copa do Nordeste inteira. `null` = inscrição incompleta (falta clube no modo). */
export function simulaNordeste(v: VagasNordeste, seed: number, seasonNo: number, joga: Joga, pen: Penaltis): ResultadoNordeste | null {
  const r = rngDe(seed)
  const grupos = gruposNordeste(v, seasonNo, r)
  if (!grupos) return null
  const fases: FaseEstadual[] = [], jogos: Jogo[] = []
  const L = new Map<string, Linha>()
  for (const g of grupos) for (const t of g) L.set(t, { time: t, j: 0, v: 0, e: 0, d: 0, gp: 0, gc: 0, pts: 0 })
  const ab = cruzado(grupos[0], grupos[1]), cd = cruzado(grupos[2], grupos[3])
  const jg: Jogo[] = []
  for (let ri = 0; ri < 5; ri++) {
    for (const [casa, fora] of [...ab[ri], ...cd[ri]]) {
      const ctx: CtxJogo = { serie: NOME_NORDESTE, fase: 'Fase de grupos', rodada: ri + 1 }
      const p = joga(casa, fora, ctx)
      jg.push({ casa, fora, gc: p.gc, gf: p.gf, ctx })
      const lc = L.get(casa)!, lf = L.get(fora)!
      lc.j++; lf.j++; lc.gp += p.gc; lc.gc += p.gf; lf.gp += p.gf; lf.gc += p.gc
      if (p.gc > p.gf) { lc.v++; lc.pts += 3; lf.d++ } else if (p.gc < p.gf) { lf.v++; lf.pts += 3; lc.d++ } else { lc.e++; lf.e++; lc.pts++; lf.pts++ }
    }
  }
  const tabelas = grupos.map((g, i) => ({ nome: `Grupo ${'ABCD'[i]}`, tabela: ordena(g.map(t => L.get(t)!), jg) }))
  fases.push({ nome: 'Fase de grupos', tabelas, confrontos: [], rodadas: 5 })
  jogos.push(...jg)
  const campanha = ordena(tabelas.flatMap(t => t.tabela), jg).map(l => l.time)
  const pos = (t: string) => { const i = campanha.indexOf(t); return i < 0 ? 999 : i }
  const [A, B, C, D] = tabelas.map(t => t.tabela.map(l => l.time))
  // quartas: 1A×2C (E) · 1D×2B (F) · 1B×2D (G) · 1C×2A (H), jogo único na casa do 1º
  const q = [[A[0], C[1]], [D[0], B[1]], [B[0], D[1]], [C[0], A[1]]].map(([c, f]) => unico(c, f, joga, pen, { serie: NOME_NORDESTE, fase: 'Quartas de final', rodada: 1 }))
  fases.push({ nome: 'Quartas de final', tabelas: [], confrontos: q, rodadas: 1 })
  jogos.push(...q.flatMap(c => c.jogos))
  // semis: E×F e G×H, ida e volta (volta na casa da melhor campanha)
  const melhorPrimeiro = (x: string, y: string): [string, string] => pos(x) <= pos(y) ? [x, y] : [y, x]
  const s = [[q[0].vencedor, q[1].vencedor], [q[2].vencedor, q[3].vencedor]].map(([x, y]) => { const [m, p] = melhorPrimeiro(x, y); return idaEVolta(m, p, joga, pen, { serie: NOME_NORDESTE, fase: 'Semifinal', rodada: 1 }, 'penaltis') })
  fases.push({ nome: 'Semifinal', tabelas: [], confrontos: s, rodadas: 2 })
  jogos.push(...s.flatMap(c => c.jogos))
  const [fm, fp] = melhorPrimeiro(s[0].vencedor, s[1].vencedor)
  const fin = idaEVolta(fm, fp, joga, pen, { serie: NOME_NORDESTE, fase: 'Final', rodada: 1 }, 'penaltis')
  fases.push({ nome: 'Final', tabelas: [], confrontos: [fin], rodadas: 2 })
  jogos.push(...fin.jogos)
  const campeao = fin.vencedor, vice = perdedor(fin)
  const out: string[] = [campeao, vice]
  for (const t of [...s.map(perdedor), ...q.map(perdedor), ...campanha]) if (!out.includes(t)) out.push(t)
  return { estadual: NOME_NORDESTE, fases, jogos, campeao, vice, caem: [], classificacao: out }
}

/** 📅 o dia (mês, dia) de cada página, na ordem: 5 rodadas de grupo, quartas, semi, final (2026; ida e volta = o dia da ida) */
export const DATAS_NORDESTE: readonly [number, number][] = [
  [3, 25], [4, 1], [4, 8], [4, 22], [4, 29],
  [5, 6], [5, 20], [6, 2],
]
/** 💰 prêmio (⚠️ número meu: entre o estadual e a Sul-Americana) */
export const NORDESTE_OFICIAL = { participou: 3, quartas: 5, semi: 8, vice: 12, campeao: 20 }
export function premioNordesteDet(res: ResultadoNordeste, nome: string): { v: number; fase: [string, string] } | null {
  if (!res.classificacao.includes(nome)) return null
  const E = NORDESTE_OFICIAL
  if (res.campeao === nome) return { v: E.campeao, fase: ['campeão', 'champions'] }
  if (res.vice === nome) return { v: E.vice, fase: ['vice', 'runners-up'] }
  const caiu = (f: string) => res.fases.find(x => x.nome === f)?.confrontos.some(c => (c.a === nome || c.b === nome) && c.vencedor !== nome)
  if (caiu('Semifinal')) return { v: E.semi, fase: ['semifinal', 'semi-final'] }
  if (caiu('Quartas de final')) return { v: E.quartas, fase: ['quartas', 'quarter-final'] }
  return { v: E.participou, fase: ['participou', 'took part'] }
}
