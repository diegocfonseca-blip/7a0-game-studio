// 🧪 bancada da Copa do Nordeste: carreira Brasil Oficial do Sport (PE) na pré-temporada (Pernambucano → Copa do Nordeste)
import {useReducer} from 'react'
import {createRoot} from 'react-dom/client'
import {EscCtxBancada,reducer,INITIAL} from '../../src/escalacao/store'
import '../../src/escalacao/screens'
import {PyramidSeasonScreen} from '../../src/escalacao/pyramidseason'
import {_bancadaApoio} from '../../src/escalacao/apoio'
import {_forcaBrasilOficialParaTeste} from '../../src/escalacao/sport'
import {carregaBaralhoOficial} from '../../src/escalacao/baralho-oficial-carga'
import '../../src/index.css'
const W=window as any, clube=new URLSearchParams(location.search).get('clube')??'Sport'
_bancadaApoio('auditoria-local@example.invalid','ouro');_forcaBrasilOficialParaTeste(true)
await carregaBaralhoOficial()
let seed=reducer(structuredClone(INITIAL),{type:'START_CAREER_SOLO',teamName:clube,formation:'4-3-3',rivals:3,oficial:{clube}})
if(!seed.oficial)throw new Error('Fixture oficial não foi criada')
seed={...seed,screen:'season',oficialAbertura:undefined,seed:20261129,simSpeed:4,careerSubMode:'dinamico'}
seed=reducer(seed,{type:'SET_MASTER',brandId:'dsouza'})
const id=seed.managers[seed.youIdx].id
seed={...seed,careerSeen:{...seed.careerSeen,'guia-primeiro-jogo':true}}
function App(){
 const [state,dispatch]=useReducer(reducer,seed);W.qaState=state;W.qaDispatch=dispatch
 const noop=()=>{},ctx:any={state,dispatch,emotes:[],emote:noop,addEmote:noop,chat:[],chatUnread:0,sendChat:noop,chatOpen:false,setChatOpen:noop,hostStale:false,kickPlayer:noop,leaveRoom:noop}
 return <EscCtxBancada.Provider value={ctx}><PyramidSeasonScreen/></EscCtxBancada.Provider>
}
createRoot(document.getElementById('root')!).render(<App/>)
