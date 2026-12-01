// 🧪 bancada local: o túnel da final e a festa do campeão com as cenas 3D ligadas (não vai pro jogo)
import { createRoot } from 'react-dom/client'
import { TunelFinal } from '../../src/escalacao/competicoes-visual'
import { CampeaoCinemaDe } from '../../src/escalacao/owner-online-visual'
import { Escudo } from '../../src/escalacao/escudos'
import { MASCOTES, mascoteKeyDoTime } from '../../src/escalacao/mascotes'
const qa = () => (window as unknown as { __cenasSalaQA: () => void }).__cenasSalaQA(); qa()
const q = new URLSearchParams(location.search), modo = q.get('modo') || 'final', comp = (q.get('comp') || 'liberta') as never
const A = 'Neymarzetti', B = q.get('b') || 'Real Tabajara FC'
function App() {
  if (modo === 'final') return <div style={{ maxWidth: 800, margin: '12px auto', padding: 12 }}>
    <TunelFinal comp={comp} seg={8} total={10} onibus casa={{ nome: A, crest: <Escudo nome={A} size={96} /> }} fora={{ nome: B, crest: <Escudo nome={B} size={96} /> }} /></div>
  return <div style={{ maxWidth: 800, margin: '12px auto', padding: 12 }}>
    <div {...(q.get('semplacar') ? {} : { 'data-cena-host': '' })} style={{ position: 'relative', height: q.get('h') || '420px', border: '4px solid #0c0c0c', borderRadius: 14, overflow: 'hidden', background: '#2a6' }}>placar</div>
    <CampeaoCinemaDe sala comp={comp} title="Copa" name={A} crest={<Escudo nome={A} size={52} />} mascot={MASCOTES[mascoteKeyDoTime(A) ?? '']}
      legends={[{ nome: 'Pelé', club: 'Santos', year: 1962 }, { nome: 'Ronaldinho Gaúcho', club: 'Barcelona', year: 2005 }, { nome: 'Zico', club: 'Flamengo', year: 1981 }]} />
  </div>
}
const w = window as unknown as { __raiz?: ReturnType<typeof createRoot> }
w.__raiz ??= createRoot(document.getElementById('r')!)
w.__raiz.render(<App />)
