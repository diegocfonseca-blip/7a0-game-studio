// 🧪 bancada do botão de segurar (+ do lance): conta passos e trava no teto (fica disabled no meio do aperto)
import { createRoot } from 'react-dom/client'
import { useState } from 'react'
import { HoldButton } from '../../src/escalacao/screens'
const w = window as unknown as { passos: number }
w.passos = 0
function App() {
  const [v, setV] = useState(0)
  const teto = 10
  return <div style={{ padding: 40 }}>
    <span id="v">{v}</span>
    <HoldButton onStep={() => { w.passos++; setV(x => Math.min(teto, x + 1)) }} disabled={v >= teto} style={{ width: 80, height: 80 }}>+</HoldButton>
    <HoldButton onStep={() => setV(x => Math.max(0, x - 1))} style={{ width: 80, height: 80 }}>−</HoldButton>
  </div>
}
createRoot(document.getElementById('root')!).render(<App />)
