// ⚽🟦 FUTSAL nas competições CONVOCADAS (06/12, Diego: *"vai poder jogar com todas as competições… convocando, sem ser convocando…
// a única diferença é que o outro tem 11 jogadores e agora vai ter 5"*). Uma chave só, do módulo, religada pela SALA em que a pessoa
// está (o motor liga na largada/retomada; a sala de espera liga pelo `formation` da sala). Com ela ligada, toda convocação vira
// goleiro + 2 da Defesa + 2 do Ataque: as vagas são 1·0·2·0·2 em QUALQUER formação, os laterais contam como Defesa e os meias como
// Ataque, e "time completo" são 5. Arquivo sem dependência nenhuma, pra quem precisa ler não puxar o jogo inteiro.
type Sec = 'GOL' | 'LAT' | 'ZAG' | 'MEI' | 'ATA'
let ligado = false
export function setFutsalModo(v: boolean): void { ligado = !!v }
export function futsalModo(): boolean { return ligado }
/** quantos entram em campo: 5 no futsal, 11 no resto */
export function tamTime(): number { return ligado ? 5 : 11 }
export const VAGAS_FUTSAL: Record<Sec, number> = { GOL: 1, LAT: 0, ZAG: 2, MEI: 0, ATA: 2 }
/** as vagas de uma formação: no futsal são sempre as do futsal (a formação guardada só muda o desenho) */
export function vagasComFutsal<F extends string>(base: Record<F, Record<Sec, number>>): Record<F, Record<Sec, number>> {
  return new Proxy(base, { get: (t, k: string) => (ligado ? VAGAS_FUTSAL : (t as Record<string, Record<Sec, number>>)[k]), has: (t, k) => (ligado && typeof k === 'string' && k.startsWith('fs-')) || k in t /* o desenho do futsal ('fs-2-2'…) também é formação válida aqui */ }) as Record<F, Record<Sec, number>>
}
const prontos = new WeakMap<object, unknown>()
/** o elenco pra convocar, no futsal: laterais viram Defesa, meias viram Ataque (em ordem de nome). Fora do futsal, devolve o mesmo. */
export function poolComFutsal<T extends { name: string; sec: Sec }>(pool: Record<Sec, T[]>): Record<Sec, T[]> {
  if (!ligado) return pool
  const ja = prontos.get(pool) as Record<Sec, T[]> | undefined
  if (ja) return ja
  const junta = (a: T[], b: T[], sec: Sec) => [...a, ...b.map(c => ({ ...c, sec }))].sort((x, y) => x.name.localeCompare(y.name, 'pt'))
  const out: Record<Sec, T[]> = { GOL: pool.GOL, LAT: [], ZAG: junta(pool.ZAG, pool.LAT, 'ZAG'), MEI: [], ATA: junta(pool.ATA, pool.MEI, 'ATA') }
  prontos.set(pool, out)
  return out
}
