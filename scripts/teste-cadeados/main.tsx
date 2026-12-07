// 🧪 bancada dos avisos de cadeado (07/12): ?qual=manual | sala
import {createRoot} from 'react-dom/client'
import {EscCtxBancada,INITIAL} from '../../src/escalacao/store'
import '../../src/escalacao/screens'
import {ManualLockButton} from '../../src/escalacao/pyramidseason'
import {LimiteSalaVenda} from '../../src/escalacao/limite-sala-venda'
import '../../src/index.css'
const noop=()=>{},ctx:any={state:structuredClone(INITIAL),dispatch:noop,emotes:[],emote:noop,addEmote:noop,chat:[],chatUnread:0,sendChat:noop,chatOpen:false,setChatOpen:noop,hostStale:false,kickPlayer:noop,leaveRoom:noop}
const qual=new URLSearchParams(location.search).get('qual')
createRoot(document.getElementById('root')!).render(<EscCtxBancada.Provider value={ctx}>{qual==='sala'?<LimiteSalaVenda onPagou={noop}/>:<ManualLockButton/>}</EscCtxBancada.Provider>)
if(qual!=='sala')setTimeout(()=>window.dispatchEvent(new Event('ll-abre-trava-manual')),1500)
