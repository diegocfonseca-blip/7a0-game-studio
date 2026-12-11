// 🔨 LEILÃO FANTASY — o MOTOR (11/12, Diego: "até 20 e jogador único… podemos começar a fazer já tudo só p mim e futpoint").
// Arquivo PURO (sem React, sem Supabase, sem catálogo do jogo): o MESMO código roda no aparelho (tela ao vivo, simulações)
// e na função do servidor (`supabase/functions/fantasy-rodada`), que grava os pontos e os preços oficiais de cada dia.
// · Um MUNDO só pra todas as ligas: a Série A 2027 (20 clubes) joga uma rodada por dia às 21h (Brasília). Mesmo dia = mesmo
//   resultado em qualquer aparelho e no servidor (semente = dia). Cada liga só decide QUEM é dono de qual jogador.
// · Placar e autor do gol na régua das copas da sala (copa-regional.ts: Poisson 1,25 ± 0,05 × diferença de força; ATA pesa 4,
//   MEI 2, defesa 1, goleiro nunca). Copiado aqui de propósito, pra o servidor não precisar do jogo inteiro.
// · Pontos e preços são PROVISÓRIOS (mockup scripts/mockups/leilao-fantasy.png) — mudar só aqui (`PONTOS`, `precoInicial`, `variacao`).

export type Sec = 'GOL' | 'LAT' | 'ZAG' | 'MEI' | 'ATA'
export type CartaFantasy = { id: string; nome: string; clube: string; pos: Sec; titular: boolean; fame: number; lo: number; hi: number }

export const PONTOS = {
  gol: 8, assist: 5, semSofrerGol: 6, semSofrerDef: 4, vitoria: 2, empate: 1, golSofridoGoleiro: -1, lesao: -2, capitao: 2,
} as const

/** 📅 dia do Fantasy = dias desde 14/12/2026 no calendário de Brasília (UTC−3, sem horário de verão) */
const DIA0_UTC = Date.UTC(2026, 11, 14, 3, 0, 0) // 14/12/2026 00:00 em Brasília
export function diaDe(ms: number): number { return Math.floor((ms - DIA0_UTC) / 86_400_000) }
/** a hora (em ms) em que a rodada do dia começa (21:00 Brasília) e quanto dura a transmissão (10 min) */
export const RODADA_DURA_MS = 10 * 60_000
export function inicioRodada(dia: number): number { return DIA0_UTC + dia * 86_400_000 + 21 * 3_600_000 }
/** o mercado do dia fecha às 20:50 (Brasília) */
export function fechaMercado(dia: number): number { return DIA0_UTC + dia * 86_400_000 + 20 * 3_600_000 + 50 * 60_000 }

// ── dado ────────────────────────────────────────────────────────────────────────────────────────────────────
export function mulberry(seed: number) { return () => { seed |= 0; seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 } }
export const hash = (s: string, h = 2166136261) => { for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 0x01000193) >>> 0; return h >>> 0 }
function poisson(r: () => number, lambda: number) { let k = 0, p = 1; const L = Math.exp(-lambda); do { k++; p *= r() } while (p > L); return Math.min(6, k - 1) }
const media = (c: CartaFantasy) => (c.lo + c.hi) / 2

// ── tabela de jogos (turno e returno de 38 rodadas, método do círculo) ─────────────────────────────────────────
export function jogosDaRodada(clubes: string[], dia: number): [string, string][] {
  const n = clubes.length, meia = n - 1
  const r = ((dia % (2 * meia)) + 2 * meia) % (2 * meia)
  const volta = r >= meia, k = r % meia
  const ordem = [clubes[0], ...clubes.slice(1).map((_, i) => clubes[1 + ((i + k) % meia)])]
  const pares: [string, string][] = []
  for (let i = 0; i < n / 2; i++) {
    let a = ordem[i], b = ordem[n - 1 - i]
    if ((i === 0 && k % 2 === 1) || (i > 0 && i % 2 === 1)) [a, b] = [b, a]
    pares.push(volta ? [b, a] : [a, b])
  }
  return pares
}

// ── quem joga pelo clube no dia: os 11 titulares; cada um tem 12% de ficar de fora (descanso/lesão) e entra o reserva ───
export function escalacaoDoClube(cartas: CartaFantasy[], clube: string, dia: number): CartaFantasy[] {
  const doClube = cartas.filter(c => c.clube === clube)
  const tit = doClube.filter(c => c.titular)
  const res = doClube.filter(c => !c.titular).sort((a, b) => media(b) - media(a))
  const usados = new Set<string>()
  const xi: CartaFantasy[] = []
  for (const t of tit) {
    const r = mulberry(hash(`fora|${dia}|${t.id}`))
    if (r() < 0.12) {
      const sub = res.find(c => c.pos === t.pos && !usados.has(c.id))
      if (sub) { usados.add(sub.id); xi.push(sub); continue }
    }
    xi.push(t)
  }
  return xi
}

export type Lance = { min: number; tipo: 'gol' | 'lesao'; id: string; clube: string; assist?: string }
export type Jogo = { casa: string; fora: string; gc: number; gf: number; lances: Lance[]; xiCasa: string[]; xiFora: string[] }

function autor(r: () => number, xi: CartaFantasy[]): CartaFantasy {
  const pool: CartaFantasy[] = []
  for (const c of xi) { const w = c.pos === 'ATA' ? 4 : c.pos === 'MEI' ? 2 : c.pos === 'GOL' ? 0 : 1; for (let i = 0; i < w; i++) pool.push(c) }
  return pool[Math.floor(r() * pool.length)] ?? xi[xi.length - 1]
}
function garcom(dia: number, ck: string, xi: CartaFantasy[], quem: string, min: number): string | undefined {
  const r = mulberry(hash(`as|${dia}|${ck}|${quem}|${min}`))
  if (r() < 0.25) return undefined // gol sem assistência (jogada individual, rebote…)
  const pool: CartaFantasy[] = []
  for (const c of xi) { if (c.id === quem) continue; const w = c.pos === 'MEI' ? 4 : c.pos === 'ATA' ? 3 : c.pos === 'LAT' ? 2 : c.pos === 'GOL' ? 0 : 1; for (let i = 0; i < w; i++) pool.push(c) }
  return pool[Math.floor(r() * pool.length)]?.id
}

/** 🏟️ a rodada do dia: os 10 jogos, com placar, gols, assistências e lesões */
export function rodadaDoDia(cartas: CartaFantasy[], clubes: string[], dia: number): Jogo[] {
  return jogosDaRodada(clubes, dia).map(([casa, fora]) => {
    const xc = escalacaoDoClube(cartas, casa, dia), xf = escalacaoDoClube(cartas, fora, dia)
    const fc = xc.reduce((s, c) => s + media(c), 0) / xc.length + 1.5 // fator casa
    const ff = xf.reduce((s, c) => s + media(c), 0) / xf.length
    const r = mulberry(hash(`jogo|${dia}|${casa}|${fora}`))
    const adv = fc - ff
    const gc = poisson(r, Math.max(0.25, 1.25 + adv * 0.05)), gf = poisson(r, Math.max(0.25, 1.25 - adv * 0.05))
    const lances: Lance[] = []
    for (let i = 0; i < gc; i++) { const a = autor(r, xc); lances.push({ min: 2 + Math.floor(r() * 89), tipo: 'gol', id: a.id, clube: casa }) }
    for (let i = 0; i < gf; i++) { const a = autor(r, xf); lances.push({ min: 2 + Math.floor(r() * 89), tipo: 'gol', id: a.id, clube: fora }) }
    for (const l of lances) { const as = garcom(dia, `${casa}|${fora}|${l.clube}`, l.clube === casa ? xc : xf, l.id, l.min); if (as) l.assist = as }
    // 🚑 lesão: dado próprio (não mexe no placar), 2% por jogador
    for (const [xi, clube] of [[xc, casa], [xf, fora]] as const) for (const c of xi) {
      const rl = mulberry(hash(`les|${dia}|${c.id}`))
      if (rl() < 0.02) lances.push({ min: 5 + Math.floor(rl() * 80), tipo: 'lesao', id: c.id, clube })
    }
    lances.sort((a, b) => a.min - b.min)
    return { casa, fora, gc, gf, lances, xiCasa: xc.map(c => c.id), xiFora: xf.map(c => c.id) }
  })
}

export type PontoDia = { pts: number; ev: string[] } // ev = ['gol','assist','sg','vit','emp','gs:2','les']
/** 📏 os pontos de cada jogador que entrou em campo no dia (quem não jogou não aparece = 0) */
export function pontosDoDia(cartas: CartaFantasy[], jogos: Jogo[]): Record<string, PontoDia> {
  const porId = new Map(cartas.map(c => [c.id, c]))
  const out: Record<string, PontoDia> = {}
  const add = (id: string, p: number, e: string) => { const o = out[id] ?? (out[id] = { pts: 0, ev: [] }); o.pts += p; o.ev.push(e) }
  for (const j of jogos) {
    for (const [xi, meus, deles] of [[j.xiCasa, j.gc, j.gf], [j.xiFora, j.gf, j.gc]] as const) {
      for (const id of xi) {
        out[id] ??= { pts: 0, ev: [] }
        const c = porId.get(id); if (!c) continue
        if (meus > deles) add(id, PONTOS.vitoria, 'vit'); else if (meus === deles) add(id, PONTOS.empate, 'emp')
        if (deles === 0 && c.pos === 'GOL') add(id, PONTOS.semSofrerGol, 'sg')
        if (deles === 0 && (c.pos === 'ZAG' || c.pos === 'LAT')) add(id, PONTOS.semSofrerDef, 'sg')
        if (deles > 0 && c.pos === 'GOL') add(id, PONTOS.golSofridoGoleiro * deles, `gs:${deles}`)
      }
    }
    for (const l of j.lances) {
      if (l.tipo === 'gol') { add(l.id, PONTOS.gol, 'gol'); if (l.assist) add(l.assist, PONTOS.assist, 'assist') }
      else add(l.id, PONTOS.lesao, 'les')
    }
  }
  return out
}

// ── 🏷️ preços: começa pela força da carta; depois de cada rodada sobe/desce pelo que fez (máx. ±3) ──────────────
// reserva começa mais barato (60%): ele só pontua quando o titular fica de fora
export function precoInicial(c: CartaFantasy): number { return Math.max(1, Math.round((media(c) - 52) / 2 * (c.titular ? 1 : 0.6))) }
const esperado = (c: CartaFantasy) => (c.titular ? 3 : 1) + c.fame
export function variacao(c: CartaFantasy, pts: number | undefined): number {
  if (pts === undefined) return c.titular ? -1 : 0 // titular que não jogou cai um pouco
  return Math.max(-3, Math.min(3, Math.round((pts - esperado(c)) / 4)))
}

/** 📐 11/12 (Diego: "a formação vai ativar com base no jogador da posição que ele comprar… 4 atacantes, 2 meias, 2 zag e 2 lat
 *  = 4-2-4; 3 atacantes, 3 meias… = 4-3-3"): NÃO se escolhe formação — ela SAI das posições compradas. Os 11 comprados
 *  jogam todos (não existe banco). Pra continuar sendo futebol: 1 goleiro, até 2 laterais, até 3 zagueiros, até 5 meias, até
 *  4 atacantes, e no mínimo 3 na defesa e 2 no meio. A MESMA régua está no banco (`esc_fantasy_cabe`). */
export const LIMITE_POS: Record<Sec, number> = { GOL: 1, LAT: 2, ZAG: 3, MEI: 5, ATA: 4 }
export const MIN_DEFESA = 3, MIN_MEIO = 2
export type Contagem = Record<Sec, number>
export const contagem = (pos: Sec[]): Contagem => { const q: Contagem = { GOL: 0, LAT: 0, ZAG: 0, MEI: 0, ATA: 0 }; for (const s of pos) q[s]++; return q }
/** ainda dá pra fechar 11 dentro da régua com essa contagem (parcial)? */
export function cabe(q: Contagem): boolean {
  const total = q.GOL + q.LAT + q.ZAG + q.MEI + q.ATA
  if (total > 11) return false
  for (const s of Object.keys(LIMITE_POS) as Sec[]) if (q[s] > LIMITE_POS[s]) return false
  const falta = 11 - total
  const precisa = (1 - q.GOL) + Math.max(0, MIN_DEFESA - q.LAT - q.ZAG) + Math.max(0, MIN_MEIO - q.MEI)
  return precisa <= falta
}
/** em quais posições ainda cabe mais um */
export function posicoesQueCabem(q: Contagem): Sec[] {
  return (['GOL', 'LAT', 'ZAG', 'MEI', 'ATA'] as Sec[]).filter(s => cabe({ ...q, [s]: q[s] + 1 }))
}
/** o desenho que a contagem forma: defesa-meio-ataque (ex.: 4-2-4) */
export function formacaoDe(q: Contagem): string { return `${q.LAT + q.ZAG}-${q.MEI}-${q.ATA}` }
/** vaga vazia na hora do fechamento: o jogo completa nessa ordem (goleiro, defesa mínima, meio mínimo e depois rumo ao 4-3-3) */
export function proximaVagaAuto(q: Contagem): Sec | null {
  const pode = posicoesQueCabem(q)
  if (!pode.length || q.GOL + q.LAT + q.ZAG + q.MEI + q.ATA >= 11) return null
  const alvo: Contagem = { GOL: 1, LAT: 2, ZAG: 2, MEI: 3, ATA: 3 }
  return pode.slice().sort((a, b) => (alvo[b] - q[b]) - (alvo[a] - q[a]))[0]
}

/** os pontos de UM time na rodada: os 11 dele, capitão vale × 2 */
export function pontosDoTime(escalados: string[], capitao: string | null, pontos: Record<string, PontoDia>): number {
  let s = 0
  for (const id of escalados) { const p = pontos[id]?.pts ?? 0; s += id === capitao ? p * PONTOS.capitao : p }
  return s
}
