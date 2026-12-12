// 🎨 peças REAIS da personalização do clube pros reels/stories (04/12): um clube inventado "sentado na sala" com personalização
import '../../../src/index.css'
import '../../../src/escalacao/clube-identidade-preview.css'
import '../../../src/escalacao/temas-sala.css'
import { createRoot } from 'react-dom/client'
import { Escudo } from '../../../src/escalacao/escudos'
import { registraIdentidadesDaSala } from '../../../src/escalacao/clube-identidade-private'
import { CamisaIdentidade, CampoIdentidade } from '../../../src/escalacao/clube-identidade-preview'
import { Vista } from '../../../src/escalacao/onibus-personalizacao'
import { ArteBandeirao } from '../../../src/escalacao/bandeirao-identidade'
import { TemaEscudoSala } from '../../../src/escalacao/tema-escudo-sala'
import type { EscudoIdentidade } from '../../../src/escalacao/clube-identidade-model'

const NOME = 'Trovão Azul FC'
const esc: EscudoIdentidade = { modo: 'custom', shape: 1, pat: 3, c1: '#0E3E86', c2: '#FFC400', simbolo: 'emoji', emoji: '⚡' }
const esc2: EscudoIdentidade = { modo: 'custom', shape: 2, pat: 5, c1: '#8E1B1B', c2: '#FFFFFF', simbolo: 'emoji', emoji: '🦁' }
const esc3: EscudoIdentidade = { modo: 'custom', shape: 0, pat: 1, c1: '#1B7A3D', c2: '#0C0C0C', simbolo: 'emoji', emoji: '🐊' }
const cores = ['#0E3E86', '#FFC400']
registraIdentidadesDaSala([{ clube: NOME, dados: { escudo: esc, camisa: { cores, padrao: 'listras' }, onibus: { cores: ['#0E3E86', '#FFC400', '#FFFFFF'], padrao: 'faixa' }, bandeirao: { cores: ['#0E3E86', '#FFC400'], padrao: 'faixa' } } }])
const T = (id: string, el: React.ReactNode, w?: number) => <div className="c" id={id} style={w ? { width: w } : undefined}>{el}</div>
createRoot(document.getElementById('root')!).render(<>
  {T('esc-padrao', <Escudo nome={NOME} original size={300} />)}
  {T('esc-custom', <Escudo nome={NOME} size={300} />)}
  {T('esc-2', <Escudo nome="Leões do Norte" design={esc2} size={300} />)}
  {T('esc-3', <Escudo nome="Jacarés FC" design={esc3} size={300} />)}
  {T('camisa-1', <div style={{ width: 300 }}><CamisaIdentidade cores={cores} padrao="listras" /></div>)}
  {T('camisa-2', <div style={{ width: 300 }}><CamisaIdentidade cores={['#8E1B1B', '#FFFFFF']} padrao="horizontais" /></div>)}
  {T('camisa-3', <div style={{ width: 300 }}><CamisaIdentidade cores={['#0C0C0C', '#7BC043']} padrao="diagonal" /></div>)}
  {T('campo', <div style={{ width: 420 }}><CampoIdentidade cores={cores} padrao="listras" nome={NOME} /></div>)}
  {T('onibus', <div style={{ width: 720 }}><Vista nome={NOME} pintura={{ cores: ['#0E3E86', '#FFC400', '#FFFFFF'], padrao: 'faixa' }} vista="lateral" /></div>)}
  {T('bandeirao', <div style={{ width: 720 }}><ArteBandeirao nome={NOME} pintura={{ cores: ['#0E3E86', '#FFC400'], padrao: 'faixa' }} /></div>)}
  {T('tema', <div style={{ position: 'relative', width: 420, height: 640, overflow: 'hidden', borderRadius: 24, transform: 'translateZ(0)' }}><TemaEscudoSala tema={{ nome: NOME, escudo: esc }} /></div>)}
</>)
