// 🃏 cartas de verdade (CollectibleCard) pros reels: cada uma numa caixa #c-<id> pra virar PNG
import '../../../src/index.css'
import { createRoot } from 'react-dom/client'
import { CollectibleCard } from '../../../src/escalacao/screens'
const C: [string, string, string, number, string, number][] = [
  ['pele', 'Pelé', 'Santos', 1962, 'ATA', 5], ['zico', 'Zico', 'Flamengo', 1981, 'MEI', 5], ['garrincha', 'Garrincha', 'Botafogo', 1958, 'ATA', 5],
  ['romario', 'Romário', 'Vasco', 2000, 'ATA', 5], ['adriano', 'Adriano Imperador', 'Inter', 2005, 'ATA', 5], ['rivaldo', 'Rivaldo', 'Barcelona', 1999, 'MEI', 5],
]
createRoot(document.getElementById('root')!).render(<>{C.map(([id, n, c, y, p, f]) => <div key={id} id={`c-${id}`} className="c"><CollectibleCard name={n} club={c} year={y} pos={p} fame={f} big showBio /></div>)}</>)
