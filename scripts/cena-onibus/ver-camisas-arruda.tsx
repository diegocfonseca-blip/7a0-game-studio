// 🧪 bancada: as duas camisas do Tricolor do Arruda como aparecem na Loja (não vai pro jogo)
import { createRoot } from 'react-dom/client'
import { Previa } from '../../src/escalacao/mantos-loja'
const k1 = ['#110D0E', '#F5F2EF', '#B91515'], k2 = ['#F5F2EF', '#110D0E', '#B91515']
const Card = ({ t, sub, k, n }: { t: string; sub: string; k: string[]; n: number }) => <div style={{ background: '#fff', border: '3px solid #0c0c0c', borderRadius: 14, padding: 12, margin: '14px 0', display: 'flex', gap: 14, alignItems: 'center', boxShadow: '3px 3px 0 #000' }}>
  <div style={{ transform: 'scale(1.6)', transformOrigin: 'left center', width: 180 }}><Previa cores={k} n={n} deitadas /></div>
  <div style={{ fontFamily: 'Oswald, sans-serif' }}><b style={{ fontSize: 22 }}>{t}</b><div style={{ fontSize: 14, color: '#555' }}>{sub}</div></div></div>
createRoot(document.getElementById('r')!).render(<div style={{ padding: 16, maxWidth: 520, background: '#F4ECD6' }}>
  <Card t="1ª CAMISA" sub="do batismo (preto · branco · vermelho)" k={k1} n={10} />
  <Card t="2ª CAMISA" sub="branca, entra quando bater cor com o rival" k={k2} n={9} />
</div>)
;(window as unknown as { pronto: boolean }).pronto = true
