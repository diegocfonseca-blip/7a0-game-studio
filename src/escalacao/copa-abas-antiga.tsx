// 🗂️ 01/12 (Diego: "cadê as abas nas copas no visual antigo?… Sim"): no COMPUTADOR, as copas da sala no visual
// anterior ganham as mesmas abas do visual novo — Partida · Copa e jogos · Estatísticas · Elenco · Rivalidades.
// Só esconde/mostra o que a tela JÁ desenha (nada de motor, relógio ou resultado). No celular nada muda: a barra
// não aparece e a página continua inteira, rolando, como sempre foi (as abas novas — estatística, elenco e
// rivalidade — só existem no computador).
// Quem usa: marca os pedaços da página com `className="copa-partida"` (só na aba Partida) ou `data-aba="copa"`
// (só na aba Copa e jogos). O que não tem marca aparece em todas (título, voltar à sala…).
import { useState, type ReactNode } from 'react'
import { useEsc } from './store'
import { useRetrospecto } from './retrospecto'
import { PrateleiraRivalidades } from './rivalidades-sala'
import { tr } from './lang'
import type { Entrant } from './copa-mundo'
import './copa-lado.css'

export type JogoVisto = { h: number; a: number; ev: { name: string; home: boolean; assist?: string }[] }
type Aba = 'partida' | 'copa' | 'stats' | 'elenco' | 'rivais'

export function AbasCopaAntiga({ entrants, jogosVistos, crest, chave, children }: {
  entrants: Entrant[]
  /** só os jogos que a tela JÁ mostrou inteiros (sem spoiler) */
  jogosVistos: JogoVisto[]
  crest: (i: number, size: number) => ReactNode
  chave: string
  children: ReactNode
}) {
  const { state } = useEsc()
  const [aba, setAba] = useState<Aba>('partida')
  const my = entrants.findIndex(e => e.you)
  const [time, setTime] = useState(my >= 0 ? my : 0)
  const amigos = entrants.flatMap((t, i) => !t.uid || i === my || t.uid === entrants[my]?.uid ? [] : [{ uid: t.uid, nome: t.club, time: `${t.pais} · ${t.club}`, temporada: { w: 0, d: 0, l: 0 } }])
  const mapa = useRetrospecto(entrants[my]?.uid, amigos.map(a => a.uid), chave, state.espectador ? state.roomId : null)
  const tops = (() => {
    const gols = new Map<string, { name: string; team: number; total: number }>(), ass = new Map<string, { name: string; team: number; total: number }>()
    for (const g of jogosVistos) for (const e of g.ev) {
      const team = e.home ? g.h : g.a
      for (const [nome, m] of [[e.name, gols], [e.assist, ass]] as const) if (nome) { const k = `${team}:${nome}`; m.set(k, { name: nome, team, total: (m.get(k)?.total ?? 0) + 1 }) }
    }
    const top = (m: typeof gols) => [...m.values()].sort((a, b) => b.total - a.total || a.name.localeCompare(b.name)).slice(0, 10)
    return { gols: top(gols), ass: top(ass) }
  })()
  const abas: [Aba, string][] = [['partida', tr('Partida', 'Match')], ['copa', tr('Copa e jogos', 'Cup and matches')], ['stats', tr('Estatísticas', 'Statistics')], ['elenco', tr('Elenco', 'Squad')], ...(amigos.length ? [['rivais', tr('Rivalidades', 'Rivalries')] as [Aba, string]] : [])]
  const lista = (titulo: string, l: typeof tops.gols) => (
    <section className="copa-aba-card"><h3>{titulo}</h3>
      {l.length ? l.map((r, i) => <div key={`${r.team}:${r.name}`} className={entrants[r.team].you ? 'mine' : ''}><span>{i + 1}</span>{crest(r.team, 20)}<b>{r.name}</b><small>{entrants[r.team].pais}</small><strong>{r.total}</strong></div>)
        : <p>{tr('Ainda sem jogo encerrado nesta Copa.', 'No finished match in this Cup yet.')}</p>}
    </section>
  )
  return (
    <div className="copa-abas" data-on={aba}>
      <div className="ov3-tabs-slot copa-abas-barra"><nav className="ll25-tabs" aria-label={tr('Conteúdo da copa', 'Cup content')}>
        {abas.map(([id, nome]) => <button key={id} type="button" className="ll25-button" aria-pressed={aba === id} onClick={() => setAba(id)}>{nome}</button>)}
      </nav></div>
      {children}
      <div data-aba="stats" className="copa-aba-stats">
        <p className="copa-aba-nota">{tr('Somente jogos encerrados desta competição.', 'Only finished matches from this competition.')}</p>
        {lista(tr('⚽ ARTILHARIA', '⚽ TOP SCORERS'), tops.gols)}
        {lista(tr('🅰️ ASSISTÊNCIAS', '🅰️ ASSISTS'), tops.ass)}
      </div>
      <div data-aba="elenco">
        <label className="copa-aba-sel">{tr('TIME DESTA COMPETIÇÃO', 'TEAM IN THIS COMPETITION')}
          <select value={time} onChange={e => setTime(Number(e.target.value))}>{entrants.map((t, i) => <option key={i} value={i}>{t.pais}{t.humano ? ` · ${t.club}` : ''}</option>)}</select></label>
        <section className="copa-aba-card"><h3>{crest(time, 30)} {entrants[time].pais}{entrants[time].form ? ` · ${entrants[time].form}` : ''}</h3>
          {(['GOL', 'LAT', 'ZAG', 'MEI', 'ATA'] as const).map(sec => { const cs = entrants[time].xi.filter(c => c.sec === sec); return cs.length ? <div key={sec} className="copa-aba-xi"><small>{sec}</small>{cs.map(c => <span key={`${c.name}|${c.club}|${c.year}`}><b>{c.name}</b> {c.club} {c.year}</span>)}</div> : null })}
          <p>{tr('Escalação inscrita nesta Copa.', 'The squad registered for this Cup.')}</p>
        </section>
      </div>
      {amigos.length > 0 && <div data-aba="rivais"><PrateleiraRivalidades amigos={amigos} mapa={mapa} proximo={null} meuTime={entrants[my]?.pais ?? ''} hideNext classico /></div>}
    </div>
  )
}
