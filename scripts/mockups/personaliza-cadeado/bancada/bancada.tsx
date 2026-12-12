import { createRoot } from 'react-dom/client'
import '../../../../src/escalacao/screens'
import { ClubeIdentidadePreview } from '../../../../src/escalacao/clube-identidade-preview'
createRoot(document.getElementById('root')!).render(<div id="ed" style={{ maxWidth: 420, padding: 10 }}><ClubeIdentidadePreview nome="Trovão Azul FC" temasNaLoja={false} onPlanos={() => {}} /></div>)
