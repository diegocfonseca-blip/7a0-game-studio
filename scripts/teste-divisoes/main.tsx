// 🧪 bancada do ranking por divisões (08/12): a resposta do banco é falsa (a Playwright intercepta a chamada)
import {createRoot} from 'react-dom/client'
import {EscCtxBancada,INITIAL} from '../../src/escalacao/store'
import '../../src/escalacao/screens'
import {RankingDivisoes} from '../../src/escalacao/ranking-divisoes'
import '../../src/index.css'
const noop=()=>{},ctx:any={state:structuredClone(INITIAL),dispatch:noop,emotes:[],emote:noop,addEmote:noop,chat:[],chatUnread:0,sendChat:noop,chatOpen:false,setChatOpen:noop,hostStale:false,kickPlayer:noop,leaveRoom:noop}
createRoot(document.getElementById('root')!).render(<EscCtxBancada.Provider value={ctx}><RankingDivisoes logado/></EscCtxBancada.Provider>)
