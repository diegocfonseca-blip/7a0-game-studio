// 🟫 SÉRIE D DO BRASIL OFICIAL RENOVADA PELOS ESTADUAIS (01/12, Diego: *"Fazer a Série D se renovar todo ano pelos estaduais, como no
// real. Quem não subir volta pro estadual e entra quem ganhou a vaga"*). Pesquisa e fontes: `docs/brasil-oficial/vagas-estaduais.md`.
//
// Regulamento da CBF desde 2026 (Série D com 96 clubes). A Série D do ano SEGUINTE é:
//  1. os rebaixados da Série C;
//  2. os clubes que chegaram à 3ª FASE da Série D (os 32) e não subiram (26);
//  3. as vagas das FEDERAÇÕES pelo estadual do ano: SP 4 · RJ, MG, RS, PR, CE, GO, SC, BA 3 · demais 2 (Ranking Nacional das
//     Federações). O estadual manda os mais bem colocados na classificação final que NÃO estão na A, B ou C; se um deles já tem
//     vaga, a vaga passa pro seguinte da classificação (regra escrita no Baiano, Paraibano, Alagoano e Gauchão);
//  4. o resto até 96 pelo Ranking Nacional de Clubes (melhor clube sem divisão).
// ⚠️ INCERTO / régua do jogo (o jogo não tem como reproduzir):
//  · copas estaduais (Copa Paulista, Copa Rio, Copa FGF, Copa SC, Copa Governo de SE…) não existem no modo — a vaga delas vai pro
//    seguinte da classificação do estadual;
//  · os 10 estados sem estadual no modo (AC, AP, DF, ES, MS, PI, RN, RO, RR, TO) ficam com os clubes deles que estão no modo, primeiro
//    quem jogou a D (pela campanha), depois quem está fora;
//  · o Ranking Nacional de Clubes não é simulado — a sobra vai pra quem fez a melhor campanha na D do ano;
//  · os 20 clubes da SUA turma (o seu e os rivais com técnico) nunca saem da pirâmide: a vaga deles na D fica guardada.
// Função PURA: mesma entrada → mesma saída (o online e a nuvem batem).

export const SERIE_D_TAMANHO = 96

/** vagas de cada federação na Série D (Ranking Nacional das Federações 2026: 1º SP 4; 2º–9º 3; 10º–27º 2) */
export const COTA_SERIE_D: Record<string, number> = { SP: 4, RJ: 3, MG: 3, RS: 3, PR: 3, CE: 3, GO: 3, SC: 3, BA: 3 }
export const cotaSerieD = (uf: string) => COTA_SERIE_D[uf] ?? 2
export const UFS_BRASIL = ['AC', 'AL', 'AM', 'AP', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA', 'MG', 'MS', 'MT', 'PA', 'PB', 'PE', 'PI', 'PR', 'RJ', 'RN', 'RO', 'RR', 'RS', 'SC', 'SE', 'SP', 'TO']

export type OrigemD = 'caiu-da-C' | 'terceira-fase' | 'estadual' | 'estado-sem-estadual' | 'ranking' | 'turma'

export type EntradaSerieD = {
  /** quem acabou de cair da C (já decidido pela C) */
  caemDaC: string[]
  /** quem vai jogar A, B ou C no ano seguinte (sobe da D incluso) — nunca entra na D */
  naElite: ReadonlySet<string>
  /** a D do ano que acabou, do melhor pro pior pela campanha (fase alcançada, depois grupo) */
  campanhaD: string[]
  /** os 32 que chegaram à 3ª fase da D do ano */
  terceiraFase: string[]
  /** clubes que NUNCA saem (a turma de 20 com técnico, o clube do usuário) — guardam a vaga se estavam na D */
  fixos: ReadonlySet<string>
  /** todos os clubes brasileiros do modo (nome + estado) */
  clubes: { nome: string; uf: string }[]
  /** classificação final do estadual do ANO de cada estado (do 1º ao último) ou null se o estado não tem estadual no modo */
  classificacao: (uf: string) => string[] | null
}

export type SerieDProxima = { clubes: string[]; origem: Record<string, OrigemD> }

export function serieDProximoAno(e: EntradaSerieD): SerieDProxima {
  const out: string[] = [], origem: Record<string, OrigemD> = {}
  const existe = new Set(e.clubes.map(c => c.nome))
  const pode = (n: string) => existe.has(n) && !e.naElite.has(n) && !origem[n]
  const poe = (n: string, o: OrigemD) => { if (!pode(n) || out.length >= SERIE_D_TAMANHO) return false; out.push(n); origem[n] = o; return true }
  const naD = new Set(e.campanhaD)
  // 0. a turma com técnico que estava na D (e não subiu) não sai — régua do jogo, conta dentro dos 96
  for (const n of e.campanhaD) if (e.fixos.has(n)) poe(n, 'turma')
  // 1. rebaixados da C
  for (const n of e.caemDaC) poe(n, 'caiu-da-C')
  // 2. 3ª fase que não subiu
  for (const n of e.campanhaD) if (e.terceiraFase.includes(n)) poe(n, 'terceira-fase')
  // 3. federações, estado por estado (ordem fixa)
  const ordemCampanha = new Map(e.campanhaD.map((n, i) => [n, i]))
  for (const uf of UFS_BRASIL) {
    const cota = cotaSerieD(uf)
    const doEstado = e.clubes.filter(c => c.uf === uf).map(c => c.nome)
    const cls = e.classificacao(uf)
    // quem é do estado, na ordem em que a vaga é oferecida
    const fila: string[] = []
    const add = (n: string) => { if (!fila.includes(n)) fila.push(n) }
    if (cls) cls.filter(n => doEstado.includes(n)).forEach(add)
    // sem estadual (ou a classificação não fecha a cota): quem jogou a D pela campanha, depois quem está fora, por nome
    doEstado.filter(n => naD.has(n)).sort((a, b) => ordemCampanha.get(a)! - ordemCampanha.get(b)!).forEach(add)
    doEstado.filter(n => !naD.has(n)).sort((a, b) => a.localeCompare(b)).forEach(add)
    let n = 0
    for (const nome of fila) { if (n >= cota) break; if (poe(nome, cls?.includes(nome) ? 'estadual' : 'estado-sem-estadual')) n++ }
  }
  // 4. ranking (aqui: melhor campanha na D do ano), depois quem sobrar por nome — até 96
  for (const n of e.campanhaD) poe(n, 'ranking')
  for (const n of [...existe].sort((a, b) => a.localeCompare(b))) poe(n, 'ranking')
  return { clubes: out, origem }
}

/** a campanha da D (pra ordenar quem fez mais): fase do mata-mata alcançada, depois posição e pontos no grupo */
export function campanhaDaSerieD(grupos: { tabela: { name: string; pts: number; gf: number; ga: number }[] }[], mataMata: { nome: string; confrontos: { a: string; b: string }[] }[]): string[] {
  const fase = new Map<string, number>()
  mataMata.forEach((f, i) => { if (f.nome === 'Playoff de acesso') return; for (const c of f.confrontos) for (const n of [c.a, c.b]) fase.set(n, Math.max(fase.get(n) ?? 0, i + 1)) })
  const linhas = grupos.flatMap(g => g.tabela.map((t, pos) => ({ n: t.name, pos, pts: t.pts, sg: t.gf - t.ga, gf: t.gf })))
  return linhas.sort((x, y) => (fase.get(y.n) ?? 0) - (fase.get(x.n) ?? 0) || x.pos - y.pos || y.pts - x.pts || y.sg - x.sg || y.gf - x.gf || x.n.localeCompare(y.n)).map(l => l.n)
}

/** os 32 que entraram na 3ª fase (os dois de cada confronto dela) */
export const terceiraFaseDaSerieD = (mataMata: { nome: string; confrontos: { a: string; b: string }[] }[]) =>
  (mataMata.find(f => f.nome === '3ª fase')?.confrontos ?? []).flatMap(c => [c.a, c.b])

/** 🔌 desliga a renovação pelos estaduais (volta à régua antiga: ninguém sai da D). Vale na PRÓXIMA virada de temporada. */
export const SERIE_D_PELOS_ESTADUAIS = true
