import type {ReactNode} from 'react'
import type {Entrant} from './copa-mundo'
import type {CupGame} from './football-cup-view'
import {Penaltis2D} from './campo2d-penaltis-react'
import {PensShootout,pensRevealDelay} from './pyramidseason'
import type {DisputaPenaltisCampo,EstadoPenaltisCampo} from './campo2d-penaltis'
import {tr} from './lang'

export type CupPenaltyPresentation={sessao?:DisputaPenaltisCampo;estado?:EstadoPenaltisCampo;panel?:ReactNode}
export function CupFeaturedGame({ game, entrants, crest, minute, field, render, matchId, showResult = false, onlyWatch = false }: {
  game: CupGame
  entrants: Entrant[]
  crest: (i: number, size: number) => ReactNode
  minute: number
  field: boolean
  render: (g: CupGame, pen: CupPenaltyPresentation) => ReactNode
  matchId: string
  showResult?: boolean
  onlyWatch?: boolean
}) {
  const home = entrants[game.h], away = entrants[game.a]
  const slow = !!(home.humano || away.humano)
  const pens = minute >= 93 ? game.pen : undefined
  const config = field && game.pen ? {
    id: `${matchId}:${game.step}:${game.h}:${game.a}`,
    pens: game.pen, aName: home.pais, bName: away.pais,
    aSquad: home.xi, bSquad: away.xi, orcamento: pensRevealDelay(game.pen, slow),
  } : undefined
  return <Penaltis2D config={config} ativo={!!pens && !showResult} somenteVisual={onlyWatch}>{pc => render(game, {
    ...pc,
    panel: pens ? <section className="fp-cup-penalties" aria-label={tr('Disputa de pênaltis', 'Penalty shootout')}>
      <p>{tr('DECISÃO NOS PÊNALTIS', 'PENALTY SHOOTOUT')}</p>
      <PensShootout pronto={showResult} campo={pc.estado} compactOnline lento={slow} pens={pens}
        aCrest={crest(game.h, 20)} bCrest={crest(game.a, 20)} aName={home.pais} bName={away.pais} aSquad={home.xi} bSquad={away.xi} />
    </section> : undefined,
  })}</Penaltis2D>
}
