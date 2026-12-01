// 🚪 bancada: o clube do usuário SEM divisão nacional no Brasil Oficial (não renovou a vaga na D).
//   ?round=N  avança N rodadas · ?fora=0 o clube na D normal (comparação)
import {useReducer} from 'react'
import {createRoot} from 'react-dom/client'
import {EscCtxBancada,reducer,INITIAL} from '../../src/escalacao/store'
import '../../src/escalacao/screens'
import {PyramidSeasonScreen} from '../../src/escalacao/pyramidseason'
import {_bancadaApoio} from '../../src/escalacao/apoio'
import {_forcaBrasilOficialParaTeste} from '../../src/escalacao/sport'
import {carregaBaralhoOficial} from '../../src/escalacao/baralho-oficial-carga'
import '../../src/index.css'
const W=window as any,q=new URLSearchParams(location.search)
_bancadaApoio('auditoria-local@example.invalid','ouro');_forcaBrasilOficialParaTeste(true)
await carregaBaralhoOficial()
const clube=q.get('clube')??'Santa Cruz'
const r0=Math.random;Math.random=()=>0.20261201
let seed=reducer(structuredClone(INITIAL),{type:'START_CAREER_SOLO',teamName:clube,formation:'4-3-3',rivals:3,oficial:{clube}})
Math.random=r0
if(!seed.oficial)throw new Error('sem oficial')
seed={...seed,seasonNo:2,calCopaSeason:2,tvBannerSeen:['A','B','C','D'],tvExtraVisto:true,screen:'season',oficialAbertura:undefined,seed:20261201,careerSubMode:'dinamico',simSpeed:Number(q.get('speed')??8),careerSeen:{...(seed.careerSeen??{}),'guia-primeiro-jogo':true}}
if(q.get('fora')!=='0')seed={...seed,careerPlacements:{...seed.careerPlacements,m0:'E'}}
seed=reducer(seed,{type:'SET_MASTER',brandId:'dsouza'})
// ?estfeito=1 o Pernambucano já jogado (Santa Cruz 3º) · ?estfeito=fora (Santa Cruz 7º)
if(q.get('estfeito')){const cls=q.get('estfeito')==='fora'?['Sport','Náutico','Retrô','Maguary','Decisão','Jaguar','Santa Cruz','Vitória das Tabocas']:['Sport','Náutico','Santa Cruz','Retrô','Maguary','Decisão','Jaguar','Vitória das Tabocas'];seed={...seed,oficialEstaduais:[{temporada:2,nome:'Pernambucano',campeao:cls[0],vice:cls[1],caem:[cls[7]],classificacao:cls}]}}
const n=Number(q.get('round')??0);if(n)seed=reducer(seed,{type:'SIM_MANY',count:n})
function App(){
 const [state,dispatch]=useReducer((s:any,a:any)=>{W.qaActions??=[];W.qaActions.push(a.type);return reducer(s,a)},seed);W.qaState=state;W.qaDispatch=dispatch
 const noop=()=>{},ctx:any={state,dispatch,emotes:[],emote:noop,addEmote:noop,chat:[],chatUnread:0,sendChat:noop,chatOpen:false,setChatOpen:noop,hostStale:false,kickPlayer:noop,leaveRoom:noop}
 return <EscCtxBancada.Provider value={ctx}><PyramidSeasonScreen/></EscCtxBancada.Provider>
}
createRoot(document.getElementById('root')!).render(<App/>)
