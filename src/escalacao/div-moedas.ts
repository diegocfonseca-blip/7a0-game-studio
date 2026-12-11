/** 🏆📊 11/12 (Diego, mockup ranking-divisoes-segunda-v2.png): moedas pra carreira do top 4 de cada série do Ranking por divisões
 *  (1 = Série A … 5 = Várzea; 6 = os que saem da Fila). Com plano, o dobro (o banco diz se tinha plano na virada).
 *  Arquivo pequeno de propósito: o reducer (store.tsx) e a tela da segunda (div-segunda.tsx) leem daqui. */
export const DIV_MOEDAS: Record<number, [number, number, number, number]> = {
  1: [40, 30, 20, 15], 2: [30, 20, 15, 10], 3: [20, 15, 10, 8], 4: [15, 10, 8, 6], 5: [10, 8, 6, 5], 6: [5, 5, 5, 5],
}
export function moedasDaDiv(div: number, pos: number, dobro: boolean): number {
  const v = DIV_MOEDAS[div]?.[pos - 1] ?? 0
  return dobro ? v * 2 : v
}
