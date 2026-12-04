import { Escudo, escudoDe } from './escudos'
import { identidadeValida } from './clube-identidade-model'
import { lerIdentidadePrivada } from './clube-identidade-private'
import { meuEscudoBatismo } from './mimos'
import { tr } from './lang'

const PREFIXO = 'escudo-plano:'

export function temaEscudoDaSala(valor: unknown) {
  if (typeof valor !== 'string' || valor.length > 900 || !valor.startsWith(PREFIXO)) return null
  try {
    const dados = JSON.parse(valor.slice(PREFIXO.length))
    if (!dados || typeof dados.nome !== 'string' || !dados.nome.trim() || dados.nome.length > 100) return null
    return { nome: dados.nome, escudo: identidadeValida({ escudo: dados.escudo }).escudo }
  } catch { return null }
}

export function temaEscudoDoAnfitriao(nome: string) {
  const clube = (meuEscudoBatismo() || nome).trim().slice(0, 100)
  if (!clube) return null
  return PREFIXO + JSON.stringify({ nome: clube, escudo: lerIdentidadePrivada(clube).escudo })
}

export function TemaEscudoSala({ tema, aoEscolher, ativo = false }: {
  tema: NonNullable<ReturnType<typeof temaEscudoDaSala>>
  aoEscolher?: () => void
  ativo?: boolean
}) {
  const cor = tema.escudo?.modo === 'custom' ? tema.escudo.c1 : escudoDe(tema.nome).c1
  const fundo = `radial-gradient(ellipse at 50% 5%,${cor},#0c0c0c 75%)`
  const escudo = (size: number) => <Escudo nome={tema.nome} design={tema.escudo} original={!tema.escudo} size={size} />
  if (aoEscolher) return <button type="button" onClick={aoEscolher} aria-pressed={ativo}
    style={{ flex: 1, minWidth: 96, border: '3px solid #0c0c0c', borderRadius: 12, overflow: 'hidden', background: '#f4ecd6', padding: 0 }}>
    <span style={{ height: 66, display: 'grid', placeItems: 'center', background: fundo }}>{escudo(50)}</span>
    <b style={{ display: 'block', padding: '4px 3px 5px', font: '700 11px Oswald, sans-serif', color: '#0c0c0c' }}>
      {ativo ? '✓ ' : ''}{tr('ESCUDO DO CLUBE', 'CLUB CREST')}
    </b>
  </button>
  return <div className="tema-fundo tema-escuro" aria-hidden>
    <span className="tema-pano" style={{ background: fundo }} />
    <span className="tema-marca tema-marca-clube" style={{ display: 'grid', placeItems: 'center' }}>{escudo(310)}</span>
  </div>
}
