import { createRoot } from 'react-dom/client'
import '../../../src/escalacao/screens'
import { ConvocacaoAoVivoTela, countryPool } from '../../../src/escalacao/copa-mundo'
const pool = countryPool('Brasil')
const k = (c: { name: string; club: string; year: number }) => `${c.name}|${c.club}|${c.year}`
const keys = [pool.GOL[0], pool.ZAG[0], pool.ZAG[1], pool.ZAG[2], pool.MEI[0], pool.MEI[1], pool.ATA[0]].map(k)
createRoot(document.getElementById('root')!).render(<div id="ed" style={{ maxWidth: 400, padding: 10 }}>
  <ConvocacaoAoVivoTela pais="Brasil" rascunho={{ keys, form: '3-4-3z' }} nomeAge="Deny" seg={62} />
</div>)
