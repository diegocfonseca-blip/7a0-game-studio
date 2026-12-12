import { useRef, useState, type ReactNode } from 'react'
import { tr } from './lang'

export function useCopaJogoAssistido(rodada: string) {
  const [escolha, setEscolha] = useState<{ rodada: string; casa: number } | null>(null)
  const campo = useRef<HTMLDivElement>(null)
  const assistir = (casa: number) => {
    setEscolha({ rodada, casa })
    campo.current?.focus({ preventScroll: true })
    campo.current?.scrollIntoView({ block: 'start' })
  }
  return { casa: escolha?.rodada === rodada ? escolha.casa : undefined, campo, assistir }
}

export function CopaAssistirJogo({ casa, fora, encerrado, onClick, children }: {
  casa: string
  fora: string
  encerrado: boolean
  onClick: () => void
  children: ReactNode
}) {
  return <div className="copa-jogo-escolhivel" onClick={event => {
    if (event.defaultPrevented || !(event.target instanceof Element)) return
    if (event.target.closest('button, a, summary, input, select, textarea, label, [role="button"], [role="link"], [contenteditable="true"]')) return
    onClick()
  }}>
    {children}
    <button type="button" onClick={onClick} aria-label={tr(
      `${encerrado ? 'Ver partida' : 'Assistir'} · ${casa} × ${fora}`,
      `${encerrado ? 'View match' : 'Watch'} · ${casa} × ${fora}`,
    )}>{encerrado ? tr('Ver partida', 'View match') : tr('▶ Assistir', '▶ Watch')}</button>
  </div>
}
