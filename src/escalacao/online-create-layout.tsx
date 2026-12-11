import { createContext, useContext, useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode, type MouseEvent } from 'react'
import { tr } from './lang'
import './online-create-layout.css'

export const OnlineCreateContext = createContext({ enabled: false, summaries: {} as Record<string, string>, expansion: { version: 0, open: true } })

/** Original fields remain mounted while an accordion is closed. */
export function OnlineCreateSection({ num, title, icon, sub, children }: { num: number; title: string; icon: string; sub?: string; children: ReactNode }) {
  const { summaries, expansion } = useContext(OnlineCreateContext), id = useId()
  const [open, setOpen] = useState(title === tr('O leilão', 'The auction'))
  useEffect(() => { if (expansion.version) setOpen(expansion.open) }, [expansion])
  return <details className="ll-create-accordion" data-section={title} open={open} onToggle={e => setOpen(e.currentTarget.open)}>
    <summary aria-controls={id}><span className="ll-create-number">{num}</span><span className="ll-create-accordion-label"><b>{icon} {title}</b><small>{summaries[title] || sub}</small></span><span className="ll-create-chevron" aria-hidden="true">⌄</span></summary>
    <div id={id} className="ll-create-accordion-body space-y-3">{children}</div>
  </details>
}

export function OnlineCreateLayout({ enabled, modes, children, rows, summaries, name, button, responsibility, error, errorKey, notice, rotulo, passos }: {
  enabled: boolean; modes: ReactNode; children: ReactNode; rows: [string, string][]; summaries: Record<string, string>; name: string
  button: ReactNode; responsibility: ReactNode; error: ReactNode; errorKey: string; notice: string
  /** 🧩 18/11: o nome do resumo ("SUA SALA" nas salas; a Partida Rápida usa "SUA PARTIDA") */
  rotulo?: string
  /** 🧭 09/12: criar sala PASSO A PASSO — uma decisão por tela (Jogo → os blocos de sempre, um de cada vez). */
  passos?: boolean
}) {
  const sua = rotulo ?? tr('SUA SALA', 'YOUR ROOM')
  const [expansion, setExpansion] = useState({ version: 0, open: true }), [allOpen, setAllOpen] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null), restore = useRef<HTMLButtonElement>(null), root = useRef<HTMLDivElement>(null), id = useId()
  const available = Boolean(button)
  useEffect(() => {
    if (enabled && errorKey) { setExpansion(e => ({ version: e.version + 1, open: true })); setAllOpen(true); dialog.current?.close() }
  }, [enabled, errorKey])
  useEffect(() => {
    const element = root.current
    if (!enabled || !element) return
    const update = () => {
      const cards = [...element.querySelectorAll<HTMLDetailsElement>('.ll-create-accordion')]
      setAllOpen(cards.length > 0 && cards.every(card => card.open))
    }
    element.addEventListener('toggle', update, true)
    return () => element.removeEventListener('toggle', update, true)
  }, [enabled, available])
  if (!enabled) return <>{children}</>
  if (passos && button) return <CriarPassos modes={modes} rows={rows} summaries={summaries} name={name} button={button} responsibility={responsibility} error={error} errorKey={errorKey} rotulo={sua}>{children}</CriarPassos>
  // 🧭 11/12: modo TRAVADO (ex.: 🌐 Carreira online com a meta do Insta) no passo a passo continua com a cara do passo 1, sem pular pro visual antigo
  if (passos && !button) return <div className="ll-create-v01 ll-wiz ll-wiz-jogo"><div className="ll-create-modes cs-claro">{modes}</div>{error && <div className="ll-create-inline-error" role="alert">{error}</div>}</div>
  if (!button) return <div className="ll-create-v01"><div className="ll-create-modes cs-claro">{modes}</div>{error && <div className="ll-create-inline-error" role="alert">{error}</div>}{children}</div>
  const summary = <dl className="ll-create-summary-rows">{rows.filter(([, value]) => value).map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
  const closeSummary = () => { dialog.current?.close(); restore.current?.focus() }
  return <OnlineCreateContext.Provider value={{ enabled, summaries, expansion }}>
    <div className="ll-create-v01" ref={root}>
      <div className="ll-create-modes cs-claro">{modes}</div>
      <div className="ll-create-builder">
        <section className="ll-create-config"><header className="ll-create-config-heading"><div><h2>{tr('PERSONALIZE A PARTIDA', 'CUSTOMIZE THE MATCH')}</h2><p>{tr('Abra só o que quiser ajustar.', 'Open only what you want to adjust.')}</p></div><button type="button" onClick={() => { setExpansion(e => ({ version: e.version + 1, open: !allOpen })); setAllOpen(!allOpen) }}>{allOpen ? tr('RECOLHER TUDO −', 'COLLAPSE ALL −') : tr('EXPANDIR TUDO ＋', 'EXPAND ALL ＋')}</button></header>
          {children}
          <p className="ll-create-config-note">{tr('As opções disponíveis seguem o modo, o baralho e as permissões da conta.', 'Available options follow the mode, deck and account permissions.')}</p>
          {error && <div className="ll-create-inline-error" role="alert">{error}</div>}
        </section>
        <aside className="ll-create-summary"><small>{tr('CONFIRA SUAS ESCOLHAS', 'REVIEW YOUR CHOICES')}</small><h2>{sua}</h2><p className="ll-create-summary-name">{name}</p>{summary}<div className="ll-create-responsibility">{responsibility}</div><div className="ll-create-submit">{button || <p>{notice}</p>}</div></aside>
      </div>
      {button && <div className="ll-create-mobile-bar"><button type="button" ref={restore} onClick={() => dialog.current?.showModal()} aria-haspopup="dialog"><small>{sua}</small><b>{rows[0]?.[1]} · {rows.find(([key]) => key === tr('Campeonato', 'Championship'))?.[1] || name}</b><span>{tr('VER RESUMO ⌃', 'VIEW SUMMARY ⌃')}</span></button><div className="ll-create-submit">{button}</div></div>}
      <dialog ref={dialog} className="ll-create-summary-dialog" aria-labelledby={id} onClose={() => restore.current?.focus()} onClick={e => {
        if (e.target !== e.currentTarget) return
        const bounds = e.currentTarget.getBoundingClientRect()
        if (e.clientX < bounds.left || e.clientX > bounds.right || e.clientY < bounds.top || e.clientY > bounds.bottom) closeSummary()
      }}><header><h2 id={id}>{sua}</h2><button type="button" aria-label={tr('Fechar resumo', 'Close summary')} onClick={closeSummary}>×</button></header><p className="ll-create-summary-name">{name}</p>{summary}<div className="ll-create-responsibility">{responsibility}</div><div className="ll-create-submit" onClickCapture={e => { if ((e.target as Element).closest('button')) dialog.current?.close() }}>{button}</div></dialog>
    </div>
  </OnlineCreateContext.Provider>
}

/** 🧭 09/12 (Diego: *"passo a passo… a cada passo uma decisão"*). Os MESMOS blocos (OnlineCreateSection) continuam montados — só um
 * aparece por vez — então nenhuma opção, regra ou trava muda: muda só a ordem em que a pessoa vê. Mockup `criar-sala-passos.png`. */
function CriarPassos({ modes, children, rows, summaries, name, button, responsibility, error, errorKey, rotulo }: {
  modes: ReactNode; children: ReactNode; rows: [string, string][]; summaries: Record<string, string>; name: string
  button: ReactNode; responsibility: ReactNode; error: ReactNode; errorKey: string; rotulo: string
}) {
  const [passo, setPasso] = useState(0), [escolheu, setEscolheu] = useState(false), [secs, setSecs] = useState<string[]>([])
  const root = useRef<HTMLDivElement>(null)
  const total = secs.length
  // 📋 os blocos que o modo escolhido tem (a Liga ganha "Os rivais", por exemplo) — lidos do que está montado
  useLayoutEffect(() => {
    const el = root.current
    if (!el) return
    const ds = [...el.querySelectorAll<HTMLDetailsElement>('.ll-create-accordion')]
    const t = ds.map(d => d.dataset.section || '')
    setSecs(p => p.join('|') === t.join('|') ? p : t)
    ds.forEach((d, i) => { const on = i === passo - 1; d.hidden = !on; if (on && !d.open) d.open = true })
  })
  useEffect(() => { if (total && passo > total) setPasso(total) }, [passo, total])
  const vai = (n: number) => { setPasso(n); requestAnimationFrame(() => root.current?.scrollIntoView({ block: 'start', behavior: 'smooth' })) }
  // 👆 tocou num modo: escolheu. A Sala Rápida (o caminho comum) já pula pro passo seguinte; os outros ficam pra pessoa ler a explicação.
  const tocouModo = (e: MouseEvent) => {
    const card = (e.target as Element).closest<HTMLButtonElement>('[data-mode]')
    if (!card || card.disabled) return
    setEscolheu(true)
    if (card.dataset.chave === 'rapido') setTimeout(() => vai(1), 120)
  }
  const ultimo = passo >= total && total > 0
  const curto = (t: string) => { const x = t.replace(/^(O|A|Os|As|The)\s+/i, ''); return x.charAt(0).toUpperCase() + x.slice(1) }
  const nomes = [tr('Jogo', 'Game'), ...secs.map(curto)]
  void errorKey
  return <OnlineCreateContext.Provider value={{ enabled: true, summaries, expansion: WIZ_ABERTO }}><div className={`ll-create-v01 ll-wiz${passo === 0 ? ' ll-wiz-jogo' : ''}${escolheu ? '' : ' ll-wiz-nada'}`} ref={root}>
    <ol className="ll-wiz-bar" aria-label={tr('Passos', 'Steps')}>{nomes.map((l, i) => (
      <li key={i} className={i < passo ? 'feito' : i === passo ? 'agora' : ''}>
        <button type="button" disabled={i >= passo} onClick={() => vai(i)} aria-current={i === passo ? 'step' : undefined}><span>{i < passo ? '✔' : i + 1}</span><small>{l}</small></button>
      </li>))}</ol>
    <p className="ll-wiz-q">{tr(`PASSO ${passo + 1} DE ${total + 1}`, `STEP ${passo + 1} OF ${total + 1}`)}</p>
    <div className="ll-create-modes cs-claro" hidden={passo !== 0} onClickCapture={tocouModo}>{modes}</div>
    <section className="ll-create-config ll-wiz-corpo" hidden={passo === 0}>
      {children}
      {ultimo && <div className="ll-wiz-resumo"><small>📋 {rotulo}</small><p className="ll-create-summary-name">{name}</p><dl className="ll-create-summary-rows">{rows.filter(([, v]) => v).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl><div className="ll-create-responsibility">{responsibility}</div></div>}
    </section>
    {error && <div className="ll-create-inline-error" role="alert">{error}</div>}
    <div className="ll-wiz-pe">
      <button type="button" className="ll-wiz-volta" disabled={passo === 0} onClick={() => vai(passo - 1)}>{tr('← Voltar', '← Back')}</button>
      {ultimo ? <div className="ll-create-submit ll-wiz-criar">{button}</div>
        : <button type="button" className="ll-wiz-prox" disabled={passo === 0 && !escolheu} onClick={() => vai(passo + 1)}>{passo === 0 && !escolheu ? tr('👆 Escolha um jogo', '👆 Pick a game') : tr('Próximo →', 'Next →')}</button>}
    </div>
  </div></OnlineCreateContext.Provider>
}
const WIZ_ABERTO = { version: 0, open: true }
