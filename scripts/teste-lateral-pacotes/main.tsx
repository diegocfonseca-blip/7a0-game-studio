// Bancada: a lateral "Seu time" do leilão no PC, no leilão de pacotes (01/12). Só a peça, com dados fictícios.
import {createRoot} from 'react-dom/client'
import {AuctionDesktopLayout} from '../../src/escalacao/desktop-layout'
import '../../src/index.css'
const pac=new URLSearchParams(location.search).has('pacotes')
const slots=[['GOL','🧤 Goleiros do Racing'],['LAT',null],['ZAG','🛡️ Zaga do Fluminense'],['MEI','🎯 Meio do Inter'],['ATA',null]].map(([position,pacote])=>pac?{position:position as string,open:pacote?0:1,pacote}:{position:position as string,open:pacote?0:1})
createRoot(document.getElementById('root')!).render(<div className="ll-shell-content ll-desk ll-desk2" style={{maxWidth:1280,margin:'0 auto'}}><AuctionDesktopLayout enabled title="Leilão de pacotes" description="Bancada" budget={{balance:43}} slots={slots}><div style={{height:200}}/></AuctionDesktopLayout></div>)
