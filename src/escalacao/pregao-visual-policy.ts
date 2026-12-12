import type { EscState } from './types'

/** Liberação visual aprovada em 28/11; reversão não altera o estado do leilão. */
export const PREGAO_VISUAL_PUBLICO = true

/** 🏀 12/12 (Diego: realinhar o basquete com tudo do futebol): o basquete entra no MESMO pregão de cara nova (Vice segue fora). */
export function usaPregaoVisualPublico(state: EscState, _basquete = false): boolean {
  const pa = state.pa
  const formation = state.managers[state.youIdx]?.formation
  return PREGAO_VISUAL_PUBLICO && !!pa
    && !pa.vice
    && formation !== 'kings' && formation !== 'pokemon'
}
