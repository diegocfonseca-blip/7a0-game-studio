// 🧪 Bancada (02/12): o cartão "🌐 Suas carreiras" no visual das salas online (?hub=1) e no antigo, com dados de exemplo.
import '../../src/index.css'
import '../../src/escalacao/online-lobby-layout.css'
import { createRoot } from 'react-dom/client'
import { Co2SuasCarreirasLista } from '../../src/escalacao/co2-telas'
const hub = new URLSearchParams(location.search).get('hub') === '1'
const salas = [
  { id: 'a', nome: 'Fut e Diego', codigo: 'F4B04C', temporada: 1, meuClube: 'Neymarzetti', souDono: true },
  { id: 'b', nome: 'Carreira do Futpoint', codigo: 'D1C615', temporada: 3, meuClube: 'Neymarzetti', souDono: false },
  { id: 'c', nome: 'Carreira do Neymarzetti', codigo: 'FA2973', temporada: 0, meuClube: 'Neymarzetti', souDono: true },
]
const lista = <Co2SuasCarreirasLista salas={salas} aviso="" ocupado={null} onlineHub={hub} onAbre={() => {}} onTira={() => {}} />
createRoot(document.getElementById('root')!).render(hub
  ? <div className="ll-online-hub" style={{ background: '#0c0f0c', minHeight: '100vh', padding: 12 }}>{lista}</div>
  : <div style={{ padding: 12 }}>{lista}</div>)
