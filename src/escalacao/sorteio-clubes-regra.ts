// 🎲 regras PURAS do sorteio ao vivo dos clubes (28/11) — a tela mora em `sorteio-clubes.tsx`; a trava é `npm run sorteio-clubes`.
export type ParSorteio = { uid: string; clube: string }
export type DadosSorteio = { sorteio: ParSorteio[]; desde: string }

// ⏱️ o ritmo (Diego: suspense, mas sem segurar a sala): abertura 3 s · 6,5 s por técnico · 4 s de quadro final
export const SORTEIO_INTRO_MS = 3000
export const SORTEIO_POR_MS = 6500
export const SORTEIO_FIM_MS = 4000
export const duracaoSorteioMs = (n: number) => SORTEIO_INTRO_MS + n * SORTEIO_POR_MS + SORTEIO_FIM_MS

export const ehDadosSorteio = (t: unknown): t is DadosSorteio =>
  !!t && typeof t === 'object' && Array.isArray((t as DadosSorteio).sorteio) && typeof (t as DadosSorteio).desde === 'string'

function embaralha<T>(xs: T[]): T[] {
  const a = [...xs]
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] }
  return a
}

/** 👑 o DONO sorteia (uma vez só): técnicos de gente × os N clubes mais fortes, os dois embaralhados */
export function montaSorteio(uids: string[], clubesDoMaisForte: string[], inicioMs = Date.now()): DadosSorteio {
  const urna = embaralha(clubesDoMaisForte.slice(0, uids.length))
  const ordem = embaralha(uids).slice(0, urna.length)
  return { sorteio: ordem.map((uid, i) => ({ uid, clube: urna[i] })), desde: new Date(inicioMs).toISOString() }
}

/** a urna de clubes ANTES do sorteio (pro palco de espera): os N mais fortes */
export const urnaDeClubes = (clubesDoMaisForte: string[], nTecnicos: number) => clubesDoMaisForte.slice(0, Math.max(0, nTecnicos))

