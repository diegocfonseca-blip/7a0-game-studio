// Telas locais não são fotografias da partida. Volta para a espera e saída
// continuam pelos comandos/status existentes; nunca por um broadcast atrasado.
const TELAS_LOCAIS = new Set(['intro', 'lobby', 'setup', 'album', 'ranking'])

export function estadoDeJogoDaSala(estado: unknown, sala: string): boolean {
  if (!estado || typeof estado !== 'object') return false
  const s = estado as { screen?: unknown; managers?: unknown; roomId?: unknown; onlineMode?: unknown }
  return typeof s.screen === 'string' && !TELAS_LOCAIS.has(s.screen)
    && Array.isArray(s.managers) && s.managers.length > 0
    && (s.roomId == null || s.roomId === sala)
    && (s.onlineMode == null || s.onlineMode === 'online')
}
