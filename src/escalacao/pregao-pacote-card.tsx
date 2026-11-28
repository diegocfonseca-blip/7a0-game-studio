import type { Card } from './types'
import { nomePacote } from './screens'
import { SeloPacote } from './selo-clube'
import { useT } from './lang'

/** Pacotes não revelam nomes/categorias dos jogadores: isso pertence à convocação. */
export function PregaoPacoteCard({ card }: { card: Card }) {
  const t = useT()
  const pack = card.pacote
  const count = pack?.cartas?.length ?? 0
  return <div className="pa28-packet-face" aria-label={nomePacote(card)} title={nomePacote(card)}>
    <div className="pa28-pack-tags"><b>{card.pos}</b><span>{t('PACOTE', 'PACK')}</span></div>
    <div className="pa28-pack-crest"><SeloPacote c={card} size={160}/></div>
    <p className="pa28-pack-note">{t('Quem vem? Só na convocação.', 'Players revealed at the call-up.')}</p>
    <div className="pa28-pack-footer"><strong>{pack?.clube ?? card.club}{pack?.decada ? ` · ${pack.decada}` : ''}</strong><small>{t(`${count} ${count === 1 ? 'jogador no pacote' : 'jogadores no pacote'}`, `${count} ${count === 1 ? 'player in the pack' : 'players in the pack'}`)}</small></div>
  </div>
}
