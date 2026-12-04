import { createRoot } from 'react-dom/client'
import { EditorEmblema, EmblemaCla } from '../../../src/escalacao/cla'
const c = { id: 43, nome: 'Duarte', emblema: 'escudo:Duarte FC', aberto: true, lider: 'x', lider_nome: 'Luiz', membros: 29, titulos: 0, campeao: false }
const ex = ['k:14-6-0-0-4', 'k:0-4-2-3-26', 'k:11-1-1-2-8', 'k:8-6-3-1-22', 'k:2-0-0-3-12', 'k:15-1-2-0-30', 'k:12-6-1-0-47', 'k:17-0-3-2-40']
createRoot(document.getElementById('root')!).render(<div style={{ maxWidth: 390, padding: 12 }}>
  <div id="ex" style={{ background: '#fff', border: '3px solid #0C0C0C', borderRadius: 14, padding: 10, display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
    {ex.map(k => <EmblemaCla key={k} emblema={k} size={42} />)}
    <div style={{ width: '100%', display: 'flex', gap: 10, alignItems: 'center', fontWeight: 800, fontSize: 12 }}>{ex.slice(0, 4).map(k => <span key={k} style={{ display: 'inline-flex', gap: 3, alignItems: 'center', border: '1.5px solid #0C0C0C', borderRadius: 99, padding: '2px 7px', background: '#FFF3C4' }}><EmblemaCla emblema={k} size={16} />Duarte</span>)}</div>
  </div>
  <div id="ed"><EditorEmblema c={c} ocupado={false} onEscolher={() => {}} /></div>
</div>)
