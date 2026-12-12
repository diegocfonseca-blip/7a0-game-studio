import type { CSSProperties, ReactNode } from 'react'
import { Escudo, nomeLimpo, escudoDe } from './escudos'
import { coresReaisConhecidas } from './cores-clubes-reais'
import { identidadeDoMeuClube } from './clube-identidade-private'
import { fundoBandeirao } from './clube-identidade-model'
import './campo2d-bandeiroes.css'

type ClubeBandeirao = { nome: string; escudo?: ReactNode; cores: string[] }
export function coresBandeiraoCampo2D(nome: string, kitOriginal: string[]): string[] {
  const real = coresReaisConhecidas(nomeLimpo(nome))
  if (real) return real
  // O manto registrado (batismo/sala) é a identidade daquele clube.
  if (kitOriginal.length > 1) return kitOriginal
  // Clube genérico usa as mesmas cores do seu escudo já existente.
  const escudo = escudoDe(nome)
  return [escudo.c1, escudo.c2]
}
/** Escudo existente e cores do clube original, nunca o uniforme alternativo do confronto. */
export function BandeiroesCampo2D({ clubes, horizontal, parado, cabeceiras = false, golLado = null }: { clubes: [ClubeBandeirao, ClubeBandeirao]; horizontal: boolean; parado: boolean; cabeceiras?: boolean; /** 06/12: no gol (e na vitória), o bandeirão desse lado balança forte */ golLado?: 0 | 1 | null }) {
  return <div className={`c2d-bandeiroes${horizontal ? ' c2d-bandeiroes-horizontal' : ''}${cabeceiras ? ' c2d-bandeiroes-cabeceiras' : ''}`} style={{ '--c2d-bandeira-play': parado ? 'paused' : 'running' } as CSSProperties} aria-hidden="true">
    {clubes.map((clube, lado) => {
      const p=identidadeDoMeuClube(clube.nome).bandeirao??{cores:clube.cores,padrao:'faixa' as const}
      return <div key={lado} data-bandeirao-clube={clube.nome} data-bandeirao-cor={p.cores[0]} className={`c2d-bandeirao c2d-bandeirao-${lado}${golLado === lado ? ' c2d-bandeirao-gol' : ''}`} title={clube.nome} style={{ background: fundoBandeirao(p) }}>
      <span className="c2d-bandeirao-escudo">{clube.escudo ?? <Escudo nome={clube.nome} size={64}/>}</span>
      <span className="c2d-bandeirao-nome">{nomeLimpo(clube.nome)}</span>
    </div>})}
  </div>
}
