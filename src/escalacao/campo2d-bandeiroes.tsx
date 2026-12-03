import type { CSSProperties, ReactNode } from 'react'
import { Escudo, nomeLimpo, escudoDe } from './escudos'
import { coresReaisConhecidas } from './cores-clubes-reais'
import { SELOS } from './selos-clubes'
import { CORES_CLUBES_REAIS } from './cores-clubes-reais'
import { clubCanon } from './data'
import { ownerPresentationEnabled } from './online-preview'
import { identidadeDoMeuClube } from './clube-identidade-private'
import { fundoBandeirao } from './clube-identidade-model'
import './campo2d-bandeiroes.css'

type ClubeBandeirao = { nome: string; escudo?: ReactNode; cores: string[] }
export function coresBandeiraoCampo2D(nome: string, kitOriginal: string[]): string[] {
  const realDaPrevia=ownerPresentationEnabled()?coresReaisConhecidas(nomeLimpo(nome)):null;if(realDaPrevia)return realDaPrevia
  // O manto registrado (batismo/sala) é a identidade daquele clube.
  if (kitOriginal.length > 1) return kitOriginal
  const nomeClube = nomeLimpo(nome), canon = clubCanon(nomeClube)
  const selo = SELOS[canon] ?? SELOS[nomeClube]
  if (selo) return [selo.c1, selo.c2]
  const real = CORES_CLUBES_REAIS[canon] ?? CORES_CLUBES_REAIS[nomeClube]
  if (real) return real
  // Clube genérico usa as mesmas cores do seu escudo já existente.
  const escudo = escudoDe(nome)
  return [escudo.c1, escudo.c2]
}
/** Escudo existente e cores do clube original, nunca o uniforme alternativo do confronto. */
export function BandeiroesCampo2D({ clubes, horizontal, parado }: { clubes: [ClubeBandeirao, ClubeBandeirao]; horizontal: boolean; parado: boolean }) {
  return <div className={`c2d-bandeiroes${horizontal ? ' c2d-bandeiroes-horizontal' : ''}`} style={{ '--c2d-bandeira-play': parado ? 'paused' : 'running' } as CSSProperties} aria-hidden="true">
    {clubes.map((clube, lado) => {
      const p=identidadeDoMeuClube(clube.nome).bandeirao??{cores:clube.cores,padrao:'faixa' as const}
      return <div key={lado} data-bandeirao-clube={clube.nome} data-bandeirao-cor={p.cores[0]} className={`c2d-bandeirao c2d-bandeirao-${lado}`} title={clube.nome} style={{ background: fundoBandeirao(p) }}>
      <span className="c2d-bandeirao-escudo">{clube.escudo ?? <Escudo nome={clube.nome} size={64}/>}</span>
      <span className="c2d-bandeirao-nome">{nomeLimpo(clube.nome)}</span>
    </div>})}
  </div>
}
