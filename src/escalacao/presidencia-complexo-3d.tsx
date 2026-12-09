import {lerPedidoCena,pedidoCena,type PedidoCena} from './cenas-bairro-model'
import {planoCenaCompacta,planoTrecho} from './mapa-compacto/cenas'
import {acabamentoCompacto} from './mapa-compacto/finish'
import {criarCarrosCompactos} from './mapa-compacto/owned-cars'
import {criarMapaCompacto,enquadrarCompacto,type MapaCompacto} from './mapa-compacto/environment'
import {MAPA_COMPACTO_GERAL} from './mapa-compacto/model'
import {criarRelogioCompacto} from './mapa-compacto/day-clock'
import {simplificarMateriaisCampo} from './presidencia-material-difuso-leve'
import {criarCenaFocadaPartida,planoProximoPartida} from './presidencia-partida-cena'
import {criaRitmoPartida} from './presidencia-partida-quadros'
import {manterFocoNaPartida} from './presidencia-partida-foco'
import {MapaPreparando,type EtapaAbrirMapa} from './presidencia-mapa-preparando'
import {criarTransicaoCameraMapa} from './presidencia-complexo-transicao'
import {culturaDoBairro} from './bairro-cultura'
import {modeloVeiculo} from './veiculos-modelos'
import {PRESIDENCIA_CATALOGO} from './presidencia-economia'
import type {SentidoPasseio} from './veiculos-passeio-planta'
import {distribuirRotulosMapa} from './mapa-clube-layout'
import {LOTE_MUSEU_CLUBE,criarPredioMuseu,interfereLoteMuseu} from './museu-clube-predio'
import './career-review.css'
import {criarVidaLocais} from './presidencia-locais-vida'
import {ARENA_ONLINE as ARENA} from './arena-planta'
import {TERRENO_USUARIO as HOME,RESERVA_BAIRRO_USUARIO} from './residencia-planta'
import {RESERVA_CAMPUS} from './presidencia-implantacao-urbana'
import {duplaDaGaragem} from './presidencia-garagem'
import {LOTE_AGENCIA_CLUBE,nomeAgenciaClube,type DestinoClubeMapa} from './clube-mapa-destinos'
import './clube-mapa.css'
import {DSOUZA_NO_MAPA,LOTES_PATROCINADORES_CIDADE,CENTRO_PATROCINADORES_CIDADE} from './presidencia-patrocinadores-planta'
import {criarZoomCameraFixa} from './presidencia-camera-zoom-fixo'
import {framePacer} from './cidade3d/frame-pacer.mjs'
import {criarLodCadeirasMobile} from './presidencia-cadeiras-lod-mobile'
import {renderBudget} from './cidade3d/render-budget.mjs'
import {criarVidaBotecos} from './presidencia-vida-botecos'
import {criarCidadeViva} from './presidencia-cidade-viva-3d'
import {criarTradicoesBairroSeguro} from './presidencia-bairro-tradicoes-3d'
import {contextoBairroDoMapa,vidaDoBairro,lugarDoBairroAberto,HORARIO_LUGAR_BAIRRO,type LugarDeHorario} from './presidencia-bairro-tradicoes'
import type {CidadeViva} from './presidencia-cidade-viva'
import {criarPreparacaoEstadio} from './presidencia-preparacao-estadio'
import {criarAcessosEstadio} from './presidencia-acessos-estadio'
import {useEffect,useId,useLayoutEffect,useRef,useState,type ReactNode} from 'react'
import * as THREE from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import type {StadiumSave} from './estadiodata'
import type {EstadoPartidaEstadio} from './presidencia-partida-model'
import {complexoDoEstadio,PLANTA_COMPLEXO} from './presidencia-complexo-model'
import {criarArquiteturaComplexo} from './presidencia-complexo-arquitetura'
import {criarEntornoComplexo} from './presidencia-complexo-entorno'
import {PLANTA_VADICO} from './presidencia-complexo-concessionaria'
import {PLANTA_SHOPPING,LOJINHAS_SHOPPING} from './presidencia-shopping-clube'
import {LojaButton} from './loja-clube'
import {criarPartidaComplexo} from './presidencia-complexo-partida'
import {criarPlacasComplexo} from './presidencia-complexo-placas'
import {criarCameraPartidaContinua,type CameraPartidaContinua} from './presidencia-camera-partida-continua'
import {createResidents} from './cidade3d/residents.mjs'
import {criarEquipeApoioEstadio} from './presidencia-estadio-equipe-apoio'
import {criarOuvinteEstadio,setMuted,isMuted,onSoundChange} from './sound'
import {criarDiaDeJogo} from './presidencia-dia-jogo'
import {criarDiaDeFinal} from './presidencia-complexo-final'
import {criarCameraOnibus} from './presidencia-onibus-camera'
import {criarChegadaEquipes,type ElencoChegadaCidade} from './presidencia-cidade-equipes'
import {observarCidade} from './presidencia-cidade-camera'
import {criarComercioCidade} from './presidencia-cidade-comercio'
import {cityTrafficBudget} from './cidade3d/population.mjs'
import {criarCirculacaoComplexo,type PopulacaoTesteComplexo} from './presidencia-complexo-circulacao'
import {criarTorcidaComplexo,type PublicoTorcidaComplexo} from './presidencia-complexo-torcida'
import {criarBandeiroesComplexo} from './presidencia-complexo-bandeiroes'
import {criarSaidaTorcidaComplexo} from './presidencia-complexo-torcida-saida'
import {publicoDoEstadio,type DiaEstadio} from './presidencia-estadio-publico'
import {criarVisitaComplexo,opcoesVisitaComplexo} from './presidencia-complexo-visita'
import {criarMobiliaComplexo} from './presidencia-complexo-mobilia'
import {criarRotinasPatrocinadores} from './patrocinadores-rotinas-3d'
import {criarEntregasVeiculos,type EstadoPasseioCarro} from './veiculos-entrega-3d'
import {criarTransporteComplexo} from './presidencia-complexo-transporte'
import {gerarPlantaTransporte} from './presidencia-complexo-transporte-model'
import {distribuirFluxoComplexo} from './presidencia-complexo-fluxo'
import {criarNavegacaoComplexo,type ModoNavegacaoComplexo} from './presidencia-complexo-camera'
import {calcularQualidadeComplexo,aplicarQualidadeTexturasComplexo} from './presidencia-complexo-qualidade'
import {nivelMapaInicial,guardaNivelMapa,ajustesNivelMapa,NIVEIS_MAPA,ABRIR_LENTO_MS,ENGASGO_MS,ENGASGO_QUADROS,proximoEngasgo,type NivelMapa} from './presidencia-mapa-qualidade'
import type {JornadaComplexo} from './presidencia-complexo-jornada'
import {criarIluminacaoComplexo} from './presidencia-complexo-iluminacao'
import type {PresidenciaCarteira} from './presidencia-economia'
import type {PresidenteBaseSave} from './presidencia-carreira'
import {criarPresidenteComplexo,type EstadoArtePresidente} from './presidencia-presidente-3d'
import {criarEfeitosMapa} from './presidencia-efeitos-mapa'
import {superficieCampo2D} from './campo2d-superficie'
import {criarFanZone,limitesFanZone,type EstadoPasseioPessoa,type FaseFanZone,type CadeiraFanZone,type ObstaculoFanZone} from './presidencia-fanzone-3d'
import {FanZoneHud} from './presidencia-fanzone-hud'
import {criarPisoPasseio} from './presidencia-passeio-geometria'
import {destinosDoPasseio,painelDoPasseio} from './presidencia-passeio-destinos'
import {useFanZoneLiberada,usePreviaDiego} from './sport'
import {useT,getLang} from './lang'
import {INFO_PATROCINADORES,ehPatrocinadorCidade} from './presidencia-patrocinadores-info'
import {criarColecaoSala} from './presidencia-sala-colecao-3d'
import type {TrofeuPresidencia} from './presidencia-trofeus'
import type {ArtesIdentidadeSala} from './presidencia-sala-identidade-assets'
import {tiraCameraPedida,assinaCameraPedida,tiraVistaPedida,assinaVistaPedida,temCameraPedida,avisaGiroFeito} from './controle-partida-mapa'
import './presidencia-complexo-3d.css'
import {criarCasaLuca} from './presidencia-casa-luca-3d'
import {getSport} from './sport'
import {criarArenaBasquete3D} from './presidencia-arena-basquete-3d'
import {AREAS_CASA_LUCA,LIMITES_COMPLEXO_CASA_LUCA} from './presidencia-casa-luca-planta'
import {abrirDoacaoLuca,abrirPlanoCoracao,MuralLuca} from './casa-luca'

export type VistaComplexo='gecg-futebol'|'pipas'|'pagode'|'festa-junina'|'passeio-carro'|'gestao-clube'|'museu-clube'|'casa-luca'|'arena-online'|'casa-usuario'|'agencia-clube'|'patrocinadores'|'dsouza'|'tidex'|'oittolabs'|'gecg'|'original'|'region'|'field'|'stands'|'entrance'|'away-entrance'|'office'|'room'|'president'|'shelf'|'visit-home'|'visit-away'|'follow-home'|'follow-away'|'loja'|'shopping'|'hotel'|'chopp'|'praca'|'estacao'|'metro'|'onibus'|'estacionamento'|'vadico'|'city-street'|'coach-arrival'|'coach-door'|'technical-area'|'team-entrance'|'team-field'|'matchday'|'matchday-streets'|'boteco-oswaldo'|'bar-esquina'|'balada'|'clube-lazer'|'feira'|'banca'|'campinho'|'padaria'|'praca-bairro'|'espetinho'|'jogo-bairro'|'varal'|'flanelinha'|'cadeiras'|'tv-boteco'
/** 🔋 quanto tempo a cidade continua andando depois do último toque no mapa */
const VIVO_MS=12000
const CAMERAS_PARTIDA:readonly {value:CameraPartidaContinua;label:readonly [string,string]}[]=[
 {value:'tv',label:['Câmera de TV','TV camera']},
 {value:'broadcast',label:['Transmissão','Broadcast']},
 {value:'fixed',label:['Lateral fixa','Fixed sideline']},
 {value:'follow',label:['Acompanhar o lance','Follow the play']},
 {value:'tele',label:['Lateral próxima','Close sideline']},
 {value:'wide',label:['Ampla','Wide']},
 {value:'goal',label:['Atrás do gol','Behind the goal']},
 {value:'tactical',label:['Tática','Tactical']},
 {value:'free',label:['Mapa livre','Free map']},
]
/** 🩺 a linha da placa de vídeo + quadros/s é ferramenta de conferência: só com `?diag=1` (ou `#diag`) no endereço */
const diagnosticoLigado=()=>{try{localStorage.removeItem('esc-diag');return /[?&]diag=1\b/.test(location.search)||/diag/.test(location.hash)}catch{return false}} // (21/11: não fica mais lembrado — só com o endereço especial)
export type ControleComplexo={/** Bancada: a cena e a câmera (só pra medir o peso). */qaCena?:()=>{scene:THREE.Scene;camera:THREE.Camera};/** Bancada: muda apenas a qualidade local do mapa. */qaQuality?:(level:NivelMapa)=>void;openPlace:(view:VistaComplexo)=>void;closePlace:()=>void;resetView:()=>void;/** Bancada: avança somente o passeio decorativo, sem alterar a partida. */qaAdvanceCar?:(elapsed:number)=>void;driveCar:(id:string,direction:SentidoPasseio)=>{ok:boolean;error?:string};followCar:()=>void;checkCivilian:(index?:number)=>void;setMatchCamera:(mode:CameraPartidaContinua|'abertura',giro?:string)=>void;view:(view:VistaComplexo)=>void;zoom:(direction:1|-1)=>void;setNavigationMode:(mode:ModoNavegacaoComplexo)=>void;seekCirculation:(seconds:number)=>void;inspect:()=>unknown;checkLighting:()=>{invalidSamples:number;litSamples:number};checkDealershipView:()=>{id:string;visible:boolean;occluder?:string}[];/** 🔎 só pra foto de conferência (bancada): olha de um ponto pra outro */qaOlhar?:(alvo:[number,number,number],de:[number,number,number])=>void;/** 🔎 bancada: simula gol do seu time (Fan Zone comemora) e conta os obstáculos */qaFanGol?:()=>void;/** 🚌 17/11 (quadro de chegada do jogo grande, aba Jogos): adianta o relógio do DIA DE JOGO até o ônibus poder sair (75 s + as Kombis das barracas montadas), pra ele chegar na hora em vez de ~2 min depois. Só cenário; devolve false se o dia de jogo ainda não começou. */adiantarProOnibus?:()=>boolean;/** 🚌 17/11: com o ônibus do mandante JÁ rodando, pula `seg` segundos do trajeto (o começo passa entre sobrados e a câmera dele fica atrás de telhado). Só cenário. */adiantarOnibusNaEstrada?:(seg:number)=>boolean}

// Consultar um endereço aproxima suavemente, mantendo o lado de observação do mapa.
const NOMES_LUGARES_MAPA:Partial<Record<VistaComplexo,readonly [string,string]>>={
 'gestao-clube':['Gestão do clube','Club management'],'museu-clube':['Museu do clube','Club museum'],'casa-usuario':['Minha casa','My house'],'casa-luca':['Casa Luca','Casa Luca'],'agencia-clube':['Agência','Agency'],'arena-online':['Arena Legends','Arena Legends'],loja:['Loja da torcida','Supporters’ store'],shopping:['Shopping Legends','Legends Mall'],vadico:['Vadico Veículos','Vadico Vehicles'],hotel:['Hotel','Hotel'],chopp:['Bar do clube','Club bar'],praca:['Praça de alimentação','Food court'],dsouza:['dSouza Empreendimentos','dSouza Empreendimentos'],tidex:['Tidex','Tidex'],oittolabs:['OittoLabs','OittoLabs'],gecg:['Grêmio Campo Grande','Grêmio Campo Grande'],
 'boteco-oswaldo':['Boteco do Oswaldo','Oswaldo’s pub'],'bar-esquina':['Bar da Esquina','Corner pub'],balada:['Balada','Nightclub'],'clube-lazer':['Clube de lazer','Leisure club'],feira:['Feira livre','Street market'],banca:['Banca de jornal','Newsstand'],campinho:['Campinho de terra','Dirt pitch'],padaria:['Padaria','Bakery'],'praca-bairro':['Praça do bairro','Neighbourhood square'],espetinho:['Espetinho e podrão','Skewers and burgers'],varal:['Varal do bairro','Neighbourhood clothesline'],cadeiras:['Conversa na calçada','Pavement conversations'],'tv-boteco':['Futebol no boteco','Football at the pub'],pipas:['Pipas na praça','Kites in the square'],pagode:['Pagode no boteco','Music at the pub'],'festa-junina':['Festa junina','June festival']
}
const lugarComCartao=(view:VistaComplexo)=>!!NOMES_LUGARES_MAPA[view]
// 🏀 16/11: no basquete o campinho é a quadra do bairro e a TV do boteco passa basquete
const NOMES_BASQUETE:Partial<Record<VistaComplexo,readonly [string,string]>>={campinho:['Quadra do bairro','Street court'],'tv-boteco':['Basquete no boteco','Basketball at the pub']}
const nomeDoLugar=(view:VistaComplexo)=>(getSport()==='basquete'?NOMES_BASQUETE[view]:undefined)??NOMES_LUGARES_MAPA[view]

/** Physical reconstruction for local visual review. It only reads the existing save and match clock. */
export default function PresidenciaComplexo3D({focusSession,museumStage,cidadeViva,stadium,cityStadium,clubName,onOpenClub,match,circulation=false,qaPopulation=false,day,awayStadium,awayDay,presidency,president,trophies=[],identityArt,trophyPage=0,journey,arrivalTeams,fora=false,visitRow=5,visitTier='lower',presentation='map',matchPresentation='3d',onUnavailable,onReady,onWalkChange,hud,garage}:{focusSession?:boolean;museumStage?:number;/** 🚗 03/11: a dupla escolhida em "Sua garagem" (sem ela: os 2 primeiros veículos) */garage?:unknown;/** 🏙️ obra em canteiro, humor do boteco e carreata (presidencia-cidade-viva.ts) */cidadeViva?:CidadeViva;stadium?:StadiumSave;cityStadium?:StadiumSave;clubName?:string;onOpenClub?:(target:DestinoClubeMapa)=>void;match?:EstadoPartidaEstadio;circulation?:boolean;qaPopulation?:boolean;day?:DiaEstadio;awayStadium?:StadiumSave;awayDay?:DiaEstadio;presidency?:PresidenciaCarteira|null;president?:PresidenteBaseSave;trophies?:readonly TrofeuPresidencia[];identityArt?:ArtesIdentidadeSala;trophyPage?:number;journey?:JornadaComplexo;arrivalTeams?:ElencoChegadaCidade;fora?:boolean;visitRow?:number;visitTier?:'lower'|'upper';presentation?:'map'|'window'|'office';matchPresentation?:'2d'|'3d';onUnavailable?:()=>void;onReady?:(api:ControleComplexo|null)=>void;onWalkChange?:(active:boolean)=>void;/** 📺 25/10: placar e controle da partida desenhados POR CIMA do 3D (vale na tela cheia) */hud?:ReactNode}){
 const root=useRef<HTMLDivElement>(null),api=useRef<ControleComplexo|null>(null),ready=useRef(onReady),matchRef=useRef(match),wake=useRef(()=>{}),refreshPopulation=useRef(()=>{}),refreshFurniture=useRef(()=>{}),refreshJourney=useRef(()=>{}),walletRef=useRef(presidency),journeyRef=useRef(journey)
 const t=useT()
 const bbUI=getSport()==='basquete' // 🏀 16/11: no basquete os textos do mapa falam de ARENA e QUADRA (Diego: o mapa é todo de basquete)
 const focusSessionRef=useRef(false);focusSessionRef.current=focusSession??!!match
 const [fieldOnly,setFieldOnly]=useState(false),[seatUnavailable,setSeatUnavailable]=useState(false)
 const clubActionRef=useRef(onOpenClub);clubActionRef.current=onOpenClub
 const cenaPedidaRef=useRef<string|null>(null)
 const cidadeVivaRef=useRef(cidadeViva);cidadeVivaRef.current=cidadeViva;const cidadeVivaKey=JSON.stringify(cidadeViva??null)
 useEffect(()=>{wake.current()},[cidadeVivaKey]) // 🏙️ mudou a cidade (obra, resultado, título): um quadro novo, sem laço
 const museumRef=useRef(museumStage);museumRef.current=museumStage
 const refreshMuseum=useRef(()=>{})
 const managementEnabled=!!onOpenClub
 const museumEnabled=managementEnabled&&museumStage!==undefined
 const arrivalRef=useRef(arrivalTeams);arrivalRef.current=arrivalTeams
 const garageRef=useRef<unknown>(garage);garageRef.current=garage
 ready.current=onReady;matchRef.current=match;walletRef.current=presidency;journeyRef.current=journey
 const isWindow=presentation==='window',isOffice=presentation==='office',unavailable=useRef(onUnavailable);unavailable.current=onUnavailable
 const presidentRef=useRef(president);presidentRef.current=president
 const [presidentStatus,setPresidentStatus]=useState<EstadoArtePresidente>('empty'),retryPresident=useRef(()=>{})
 const collectionRef=useRef({trophies,identityArt,trophyPage});collectionRef.current={trophies,identityArt,trophyPage}
 const presidentKey=JSON.stringify([president??null,trophies,identityArt,trophyPage])
 const [error,setError]=useState(''),[loaded,setLoaded]=useState(false),[hasSeatView,setHasSeatView]=useState(false),[visitable,setVisitable]=useState({home:false,away:false}),[following,setFollowing]=useState<'home'|'away'|null>(null),[paused,setPaused]=useState(false),pausedRef=useRef(paused)
 const [loadingStage,setLoadingStage]=useState<EtapaAbrirMapa>('cidade')
 const userExploring=useRef(false)
 const [nivel,setNivel]=useState<NivelMapa>(nivelMapaInicial),[caiuProLeve,setCaiuProLeve]=useState(false),nivelRef=useRef(nivel);nivelRef.current=nivel
 // ⚙️ travou de verdade (abriu devagar demais ou ficou engasgando): cai pro Leve, guarda e avisa — só pra BAIXO e uma vez
 const popAplicado=useRef(''),jornadaAplicada=useRef('')
 // 🩺 04/11 (Diego: *"botei Leve e não mudou nada"*): o que a placa de vídeo do aparelho é e quantos quadros por segundo o mapa faz AGORA
 const [diag,setDiag]=useState<{gpu:string;soft:boolean;fps:number|null;pr?:number}|null>(null)
 const previaMapa=usePreviaDiego(),fanZoneOk=useFanZoneLiberada(),fanRef=useRef<ReturnType<typeof criarFanZone>|null>(null),fzFaseRef=useRef<FaseFanZone>('fora')
 const [fzFase,setFzFase]=useState<FaseFanZone>('fora'),passeando=fanZoneOk&&fzFase!=='fora',[fzCadeiras,setFzCadeiras]=useState<CadeiraFanZone[]>([]),[fzEscolhida,setFzEscolhida]=useState('')
 useEffect(()=>{onWalkChange?.(passeando);return()=>onWalkChange?.(false)},[passeando,onWalkChange])
 const caiPraLeve=useRef(()=>{});caiPraLeve.current=()=>{if(nivelRef.current==='leve')return;guardaNivelMapa('leve');setCaiuProLeve(true);setNivel('leve')}
 const [stadiumSound,setStadiumSound]=useState(false),stadiumSoundRef=useRef(false);stadiumSoundRef.current=stadiumSound
 const [matchCamera,setMatchCamera]=useState<CameraPartidaContinua>('free')
 const [opening,setOpening]=useState(false),openingRequest=useRef<{camera:CameraPartidaContinua|'abertura';giro?:string}|null>(null)
 const [replayOn,setReplayOn]=useState(false),replayRef=useRef(false)
 useEffect(()=>{if(!loaded)return;const atende=()=>{if(!api.current)return;const c=temCameraPedida()?tiraCameraPedida():openingRequest.current;if(c)api.current.setMatchCamera(c.camera as CameraPartidaContinua|'abertura',c.giro)};atende();return assinaCameraPedida(atende)},[loaded]) // A abertura só precisa do cenário carregado, mesmo antes de existir partida.
 const [lucaEmBreve,setLucaEmBreve]=useState(false) // 💙 aviso "em breve" do botão AJUDAR O LUCA
 const [shoppingOpen,setShoppingOpen]=useState(false)
 type WalkView={position:number[];target:number[];fov:number;mode:VistaComplexo;navigation:ModoNavegacaoComplexo}
 const walkReturn=useRef<WalkView|null>(null),walkResume=useRef<{key:string;walk:EstadoPasseioPessoa;camera:WalkView;returnView:WalkView|null}|null>(null)
 const tripResume=useRef<{key:string;snapshot:EstadoPasseioCarro;follow:boolean}|null>(null)
 const [driveState,setDriveState]=useState<{id:string;phase:string}|null>(null),[driveCar,setDriveCar]=useState(''),[driveError,setDriveError]=useState('')
 const garageCars=duplaDaGaragem(presidency?.owned??[],garage).filter((id):id is NonNullable<typeof id>=>!!id&&modeloVeiculo(id)?.kind==='car')
 const selectedCar=garageCars.includes(driveCar as typeof garageCars[number])?driveCar:garageCars[0]??''
 const carName=(id:string)=>{const item=PRESIDENCIA_CATALOGO.find(i=>i.id===id);return item?t(item.pt,item.en):id}
 const startDrive=(direction:SentidoPasseio)=>{const id=direction==='home'?driveState?.id:selectedCar;if(!id)return;const result=api.current?.driveCar(id,direction);setDriveError(result?.ok?'':result?.error==='no-parking'?(bbUI?t('Construa a primeira etapa do estacionamento da arena.','Build the first stage of the arena parking.'):t('Construa a primeira etapa do estacionamento do estádio.','Build the first stage of the stadium parking.')):result?.error==='not-owned'?t('Escolha um carro que está na sua garagem.','Choose a car in your garage.'):result?.error==='busy'?t('Conclua o passeio atual antes de sair com outro carro.','Finish the current trip before using another car.'):t('O acesso está bloqueado. Confira as obras e tente novamente.','The access is blocked. Check the construction and try again.'))}
 const [browsingPlace,setBrowsingPlace]=useState(false)
 const [cartaoFechado,setCartaoFechado]=useState<string|null>(null) // ✕ 04/11: o cartão do lugar fecha no ✕ ou tocando fora (Diego: "não dá pra fechar")
 const [expanded,setExpanded]=useState(false),[placesOpen,setPlacesOpen]=useState(false),[navigationMode,setNavigationMode]=useState<ModoNavegacaoComplexo>('pan'),[selectedView,setSelectedView]=useState<VistaComplexo>('original')
 const poiLabels=useRef<HTMLDivElement>(null)
 useEffect(()=>{if(loaded)wake.current()},[loaded,selectedView])
 const section=useRef<HTMLElement>(null),expandButton=useRef<HTMLButtonElement>(null),placesButton=useRef<HTMLButtonElement>(null),navigationModeRef=useRef(navigationMode)
 const expansionOrigin=useRef<{x:number;y:number;focus:HTMLElement|null}|null>(null),uiId=useId()
 const restoreExpansionFrame=useRef(0)
 navigationModeRef.current=navigationMode
 pausedRef.current=paused
 const toggleExpanded=()=>{
  if(!expanded)expansionOrigin.current={x:window.scrollX,y:window.scrollY,focus:expandButton.current}
  setPlacesOpen(false);setExpanded(value=>!value)
 }
 useLayoutEffect(()=>{
  if(!expanded)return
  cancelAnimationFrame(restoreExpansionFrame.current)
  const body=document.body,html=document.documentElement
  const previous={bodyOverflow:body.style.overflow,htmlOverflow:html.style.overflow,overscroll:body.style.overscrollBehavior}
  body.style.overflow='hidden';html.style.overflow='hidden';body.style.overscrollBehavior='none'
  expandButton.current?.focus({preventScroll:true})
  return()=>{
   body.style.overflow=previous.bodyOverflow;html.style.overflow=previous.htmlOverflow;body.style.overscrollBehavior=previous.overscroll
   const origin=expansionOrigin.current
   // Restore after React has finished removing the dialog presentation. Touch
   // browsers do not necessarily focus the opening button on pointer-down.
   restoreExpansionFrame.current=requestAnimationFrame(()=>{
    if(origin){if(origin.focus?.isConnected)origin.focus.focus({preventScroll:true});window.scrollTo({left:origin.x,top:origin.y,behavior:'instant'})}
   })
  }
 },[expanded])
 // A presentation-clock update must never rebuild the stadium or reset the camera.
 const saveKey=JSON.stringify(stadium??{inv:{},ext:[]}),walletKey=JSON.stringify(presidency??null),journeyKey=JSON.stringify(journey??null)
 const citySaveKey=JSON.stringify(cityStadium??stadium??{inv:{},ext:[]})
 const currentCityState=complexoDoEstadio(cityStadium??stadium)
 const currentState=complexoDoEstadio(stadium),hasBox=managementEnabled||currentState.lowerComplete&&currentState.progress.camarote>0
 // Arrival, the match and departure belong to the same attendance reservation.
 // A final whistle changes routes, not the identities or number of people
 // already walking through a doorway or sitting in the stadium.
 const populationDay=day&&journey?.hosting&&journey.phase!=='idle'?{...day,match:journey.phase==='interval'?'interval' as const:'playing' as const}:day
 const visitorDay=awayDay&&journey?.hosting&&journey.phase!=='idle'?{...awayDay,match:journey.phase==='interval'?'interval' as const:'playing' as const}:awayDay
 // QA is opt-in. Missing career data must not manufacture a visiting fanbase.
 const attendance=populationDay&&currentState.valid?publicoDoEstadio(stadium??{inv:{},ext:[]},populationDay):undefined
 const awayAttendance=attendance&&awayStadium&&visitorDay?publicoDoEstadio(awayStadium,visitorDay):undefined
 const populationMode=attendance?'career':qaPopulation?'qa-sample':'off'
 const teamColors=useRef<{key?:string;home?:string;away?:string}>({})
 const foraRef=useRef(fora);foraRef.current=fora // 🚶 Fan Zone: camisa e gol do SEU lado (o efeito do mapa não refaz quando muda)
 const teamKey=journey?.key??match?.context.id
 // The next calendar day can arrive before its match snapshot. Missing
 // colours must not replace people still completing the previous journey.
 if(teamColors.current.key!==teamKey)teamColors.current={...teamColors.current,key:teamKey}
 if(arrivalTeams&&arrivalTeams.fixtureId===journey?.fixtureId){teamColors.current.home=arrivalTeams?.teams[0]?.color;teamColors.current.away=arrivalTeams?.teams[1]?.color}
 if(match){teamColors.current.home=match.homeColor;teamColors.current.away=match.awayColor}
 const enabled=circulation&&populationMode!=='off'&&currentState.valid
 const options:PopulacaoTesteComplexo=attendance?{
  stadium:stadium??{inv:{},ext:[]},day:populationDay,awayStadium:awayAttendance?awayStadium:undefined,awayDay:awayAttendance?visitorDay:undefined,
  // 🚌 jogo fora de casa: a cidade é a sua, mas o seu povo foi ver o jogo longe — ruas mais vazias
  pedestrians:fora?1:Math.min(3,attendance.outside),homeFans:fora?1:Math.min(3,attendance.outside),awayFans:awayAttendance?.playing?Math.min(fora?1:2,awayAttendance.outside):0,cars:fora?1:Math.min(2,attendance.cars),
 }:{pedestrians:3,homeFans:1,awayFans:1,cars:1}
 // Only bounded actor counts and their data source affect expensive path validation.
 const actorKey=enabled?JSON.stringify([populationMode,!!options.awayFans&&!!awayAttendance,options.homeFans,options.awayFans,options.cars,options.pedestrians]):'off'
 const crowdPopulation:PublicoTorcidaComplexo={
  ...(populationDay&&currentState.valid?{mode:'career' as const,stadium:stadium??{inv:{},ext:[]},day:populationDay,away:awayStadium&&visitorDay?{stadium:awayStadium,day:visitorDay}:undefined}
   :qaPopulation?{mode:'qa-sample' as const,homeOccupancy:.7,awayOccupancy:.5}:{mode:'off' as const}),
  homeColor:teamColors.current.home,awayColor:teamColors.current.away,
 }
 const populationKey=JSON.stringify([actorKey,attendance,awayAttendance,crowdPopulation,visitRow,visitTier])
 const populationRef=useRef({enabled,actorKey,options,attendance,awayAttendance,crowdPopulation,visitRow,visitTier})
 populationRef.current={enabled,actorKey,options,attendance,awayAttendance,crowdPopulation,visitRow,visitTier}
 useEffect(()=>{wake.current()},[match,paused,stadiumSound,focusSession])
 useEffect(()=>{
  const el=root.current;if(!el)return
  setLoaded(false);setPlacesOpen(false);setLoadingStage('cidade');setHasSeatView(false);setFollowing(null);setVisitable({home:false,away:false});setError('')
  const ajuste=ajustesNivelMapa(nivel),abriuEm=performance.now()
  const save:StadiumSave=JSON.parse(saveKey),state=complexoDoEstadio(save),cityState=complexoDoEstadio(JSON.parse(citySaveKey))
  let contextLost=false
  let renderer:THREE.WebGLRenderer
  const profundidadeNormal=!isOffice&&!isWindow&&matchPresentation==='3d'&&(focusSessionRef.current||ajuste.leve||window.matchMedia('(pointer: coarse)').matches)
  try{renderer=new THREE.WebGLRenderer({antialias:!ajuste.leve,powerPreference:'high-performance',logarithmicDepthBuffer:!profundidadeNormal})}
  catch{setError(getLang()==='en'?'This 3D view could not be opened on this device.':'Não foi possível abrir esta vista 3D neste aparelho.');unavailable.current?.();return}
  renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFShadowMap
  renderer.domElement.setAttribute('aria-label',getLang()==='en'?(isOffice?'President\'s office in 3D':isWindow?'Stadium seen from the President\'s window':'3D stadium map'):(isOffice?'Sala da Presidência em três dimensões':isWindow?'Estádio visto pela janela da Presidência':'Mapa do estádio em três dimensões'));if(!isWindow)renderer.domElement.setAttribute('aria-describedby',`${uiId}-help`);renderer.domElement.tabIndex=-1;el.append(renderer.domElement)
  const gl=renderer.getContext(),gpuExtension=gl.getExtension('WEBGL_debug_renderer_info')
  const nomeGPU=String(gpuExtension?gl.getParameter(gpuExtension.UNMASKED_RENDERER_WEBGL):gl.getParameter(gl.RENDERER))
  const softwareGPU=/SwiftShader|llvmpipe|software|Basic Render/i.test(nomeGPU)
  setDiag({gpu:nomeGPU.replace(/^ANGLE \((.*)\)$/,'$1').replace(/Direct3D.*$/,'').replace(/,\s*$/,'').slice(0,60),soft:softwareGPU,fps:null})
  let fpsQuadros=0,fpsDesde=0
  const scene=new THREE.Scene();scene.background=new THREE.Color('#cbd2cd');scene.fog=new THREE.Fog('#cbd2cd',1100,2200)
  const matchBackdrop=new THREE.Mesh(new THREE.PlaneGeometry(1800,2600),new THREE.MeshLambertMaterial({color:'#668247'}));matchBackdrop.name='campo-fundo-leve';matchBackdrop.rotation.x=-Math.PI/2;matchBackdrop.position.y=-.3;matchBackdrop.visible=false;scene.add(matchBackdrop)
  const visualProfile=(width:number,height:number)=>{const profile=calcularQualidadeComplexo({width,height,devicePixelRatio:window.devicePixelRatio||1,
   coarsePointer:window.matchMedia('(pointer: coarse)').matches,deviceMemory:(navigator as Navigator&{deviceMemory?:number}).deviceMemory,
   maxTextureSize:renderer.capabilities.maxTextureSize,maxAnisotropy:renderer.capabilities.getMaxAnisotropy()});{const pr=Math.min(profile.pixelRatio,ajuste.tetoPixel);if(pr!==profile.pixelRatio){profile.pixelRatio=pr;profile.drawingWidth=Math.max(1,Math.floor(width*pr));profile.drawingHeight=Math.max(1,Math.floor(height*pr))}profile.maxFPS=Math.min(profile.maxFPS,ajuste.maxFPS)}if(softwareGPU){profile.pixelRatio=Math.min(profile.pixelRatio,.75);profile.drawingWidth=Math.max(1,Math.floor(width*profile.pixelRatio));profile.drawingHeight=Math.max(1,Math.floor(height*profile.pixelRatio))}return profile}
  let quality=visualProfile(el.clientWidth,el.clientHeight)
  const mobileGraphics=window.matchMedia('(pointer: coarse)').matches||quality.constrained||ajuste.leve
  // Retain lighting and cheap contact shadows; omit extra city shadow passes
  // on mobile (up to five heavy passes with the stadium floodlights).
  renderer.shadowMap.enabled=!mobileGraphics
  const graphicsBudget=renderBudget({minPixelRatio:mobileGraphics?.8:nivel==='padrao'?1:1.25}),presentationPacer=framePacer();let ultimoQuadro=0,engasgo=0,quadrosVistos=0;let adaptiveScale=1,interactionUntil=0,vivoAte=0
  const sharpenTextures=()=>aplicarQualidadeTexturasComplexo(scene,quality.anisotropy)
  let focusSamples=0,focusMeanGap=0,sceneFocus=false
  let openingPending:{giro?:string}|null=null,openingControls=true
  const focoPartida=()=>!openingPending&&!isOffice&&!isWindow&&matchPresentation==='3d'&&!!matchRef.current&&manterFocoNaPartida({session:focusSessionRef.current,started:matchRef.current.finished||matchRef.current.minute>0||!matchRef.current.paused||matchRef.current.visualClock?.running===true,finished:!!matchRef.current.finished,level:nivel,software:softwareGPU,samples:focusSamples,meanGap:focusMeanGap})
  const camera=new THREE.PerspectiveCamera(38,1,.12,4000),controls=new OrbitControls(camera,renderer.domElement)
  const matchCameraController=criarCameraPartidaContinua(camera,controls,setMatchCamera)
  const hemisphere=new THREE.HemisphereLight('#c9dcf0','#8c7d61',.85);scene.add(hemisphere)
  // Luz suave só na prévia noturna: os personagens precisam ser legíveis no quadro pequeno.
  const luzCena=new THREE.HemisphereLight('#b9c2ea','#62604b',0);scene.add(luzCena)
  const sun=new THREE.DirectionalLight('#fff0d9',2.8);sun.position.set(-340,450,270);sun.castShadow=true;sun.shadow.mapSize.set(softwareGPU||el.clientWidth<600?1024:ajuste.sombra,softwareGPU||el.clientWidth<600?1024:ajuste.sombra)
  sun.shadow.normalBias=.055;sun.shadow.bias=-.00012;sun.shadow.radius=2.5
  sun.shadow.intensity=.55 // 🌤️ 28/10 (Diego no mapa de verdade: a sombra do estádio cobria metade do campo em PRETO e quem estava nela virava vulto): sombra só escurece, nunca apaga
  sun.shadow.camera.near=1;sun.shadow.camera.far=1300;scene.add(sun,sun.target)
  // ⏳ 04/11 (Diego: *"no PC mais pesado travou"*; medido: a abertura era UM bloco só, a página congelava inteira): a montagem
  // agora RESPIRA entre as etapas (cidade → gente/estádio vivo → população), deixando a tela responder no meio. Mesmo mundo, mesma
  // ordem, mesmo resultado final; se a pessoa sair no meio, para onde estiver e solta a placa de vídeo.
  let cancelado=false,limpar=()=>{renderer.dispose();renderer.forceContextLoss();renderer.domElement.remove()}
  const respira=()=>new Promise<void>(r=>window.setTimeout(r,0))
  void (async()=>{
  await respira();if(cancelado)return
  let compactMap:MapaCompacto|undefined
  if(MAPA_COMPACTO_GERAL&&getSport()==='futebol'&&!isOffice&&!isWindow){try{compactMap=await criarMapaCompacto(scene,cityState,()=>wake.current(),{management:managementEnabled,name:clubName})}catch(error){console.warn('Mapa compacto indisponível; abrindo o cenário anterior',error)}}
  if(cancelado){compactMap?.dispose();controls.dispose();return}
  const surround=compactMap?.surround??criarEntornoComplexo(scene,cityState,()=>wake.current(),{name:clubName,crest:collectionRef.current.identityArt?.crest,residence:managementEnabled,arena:managementEnabled,museum:museumEnabled})
  if(compactMap){scene.background=new THREE.Color('#eee7d3');scene.fog=new THREE.Fog('#eee7d3',700,1500)}
  // Cidade e estádio não prendem mais a página no mesmo bloco de montagem.
  await respira();if(cancelado){surround.dispose();controls.dispose();return}
  const arquiteturaFutebol=criarArquiteturaComplexo(scene,state,{interior:isOffice,semSala:managementEnabled&&!isOffice&&!isWindow})
  if(MAPA_COMPACTO_GERAL&&getSport()==='futebol')acabamentoCompacto(arquiteturaFutebol.root)
  // 🏀 16/11 (Diego: *"o mapa é todo voltado p basquete e N mais futebol"*): no basquete o estádio de futebol some e no lugar entra a ARENA
  // aprovada (prédio fechado, arquibancada colada na quadra, telão). Sem cadeiras do estádio = sem torcida de futebol andando pra elas.
  const mapaBasquete=getSport()==='basquete'
  if(mapaBasquete){arquiteturaFutebol.root.visible=false;const arena=new THREE.Group();arena.name='arena-basquete';criarArenaBasquete3D(arena,{cortado:true,semQuadra:true,nome:clubName?`${clubName.toUpperCase()} ARENA`:undefined});scene.add(arena)}
  // 🏀 tudo que é do jogo de FUTEBOL em volta do campo (placas do gramado, bancos, regador, portões, efeito de gol, ônibus com os 11)
  // monta dentro deste grupo ESCONDIDO no basquete — nada aparece, nem o que carrega depois; o código do futebol não muda.
  const sumidouroFutebol=new THREE.Group();sumidouroFutebol.name='futebol-escondido-no-basquete';sumidouroFutebol.visible=false;scene.add(sumidouroFutebol)
  const cenaFutebol=(mapaBasquete?sumidouroFutebol:scene) as THREE.Scene
  const architecture=mapaBasquete?{...arquiteturaFutebol,seats:[],seatAccess:[],counts:{...arquiteturaFutebol.counts,presidentBox:0}}:arquiteturaFutebol
  let museum:ReturnType<typeof criarPredioMuseu>|undefined
  refreshMuseum.current=()=>{museum?.dispose();if(museumEnabled){museum=criarPredioMuseu(museumRef.current??0);museum.root.position.set(compactMap?.museum.x??LOTE_MUSEU_CLUBE.x,0,compactMap?.museum.z??LOTE_MUSEU_CLUBE.z);scene.add(museum.root)}wake.current()}
  refreshMuseum.current()
  const seatLod=criarLodCadeirasMobile(architecture.root,true)
  // 💙 05/11: Casa Luca (o projeto do Luca) — só existe no mapa do clube, num quarteirão do bairro (presidencia-casa-luca-3d.ts)
  const casaLuca=surround.casaLuca?criarCasaLuca(scene,{leve:ajuste.leve,onReady:()=>wake.current(),areas:surround.casaLucaSul}):undefined;if(casaLuca)surround.solids.push(...casaLuca.solids)
  // Automatic football cameras may sit above the roof. Cut away only its
  // colour pass; on desktop the depth pass still casts the real shade.
  // Mobile already omits those shadows: skip the zero-opacity roof draw too.
  // Free exploration restores the purchased roof without changing the save.
  const cameraRoofMaterials:{material:THREE.MeshStandardMaterial;transparent:boolean;opacity:number;depthWrite:boolean;visible:boolean}[]=[]
  architecture.root.traverse(node=>{if(node instanceof THREE.Mesh)for(const material of Array.isArray(node.material)?node.material:[node.material]){
   if(material instanceof THREE.MeshStandardMaterial&&['cobertura-cinza-curva','juntas-cobertura'].includes(material.name)&&!cameraRoofMaterials.some(entry=>entry.material===material))cameraRoofMaterials.push({material,transparent:material.transparent,opacity:material.opacity,depthWrite:material.depthWrite,visible:material.visible})
  }})
  // O concreto/cadeiras foscos ocupam boa parte da tela no estádio completo.
  // Refletores, emissivos e cobertura mantêm seus materiais/controladores.
  const releaseArchitectureMaterials=mobileGraphics?simplificarMateriaisCampo(architecture.root,material=>cameraRoofMaterials.some(entry=>entry.material===material)||!!material.userData.complexoNightEmission||material instanceof THREE.MeshStandardMaterial&&material.emissive.getHex()!==0):()=>{}
  let cameraRoofCutaway=false
  setLoadingStage('bairro')
  await respira();if(cancelado)return
  const residents=createResidents(scene,surround.root,surround.solids)
  const commerce=criarComercioCidade(scene)
  const pubLife=criarVidaBotecos(scene,surround.botecos,()=>wake.current())
  const cidade=criarCidadeViva(scene,{botecos:surround.botecos,pubLife,transport:surround.transport,onReady:()=>wake.current()})
  const tradicoes=criarTradicoesBairroSeguro(scene,{bairro:surround.bairro,botecos:surround.botecos,solids:surround.solids,clubName,onReady:()=>wake.current()}) // 🇧🇷 feira · banca · pelada
  let lastFieldSubjects:ReturnType<typeof game.subjects>=[],lastFieldFixture:string|undefined
  const teamArrival=criarChegadaEquipes(cenaFutebol,state,()=>wake.current(),matchPresentation==='2d',!!compactMap)
  // 🚌🎥 04/11: no tempo morto antes do jogo a câmera acompanha o ônibus de cada time chegando; qualquer toque devolve o controle
  const busCam=criarCameraOnibus();let ultimoToque=0
  const toqueNoMapa=()=>{ultimoToque=performance.now();busCam.tocou()}
  const matchday=compactMap?criarRelogioCompacto(scene):criarDiaDeJogo(scene,state,architecture.seats,()=>wake.current())
  const finalDay=criarDiaDeFinal(scene,state,architecture.seats,()=>wake.current(),!!compactMap) // 🏆 dia de FINAL (só existe em final; tudo no arquivo dele)
  setHasSeatView(architecture.seats.length>0)
  const furniture=criarMobiliaComplexo(scene,state,walletRef.current,{interior:isOffice})
  const deliveries=compactMap?criarCarrosCompactos(scene,managementEnabled,cityState.parking.stage,()=>compactMap!.life.vehicles()):criarEntregasVeiculos(scene,surround.root,surround.solids,managementEnabled&&!compactMap&&!isOffice&&!isWindow,{parkingStage:cityState.parking.stage,blockers:()=>transportActors?.inspect().vehicles.filter(v=>v.kind!=='metro'&&(v.kind!=='bus'||!['origin','terminal'].includes(v.phase))).map(v=>({position:v.position}))??[]})
  let followDrive=false,lastDrivePhase='',lastDriveId=''
  setDriveState(null);setDriveError('')
  deliveries.sync(walletRef.current,duplaDaGaragem(walletRef.current?.owned??[],garageRef.current))
  const retainedTrip=tripResume.current;tripResume.current=null
  const restoredTrip=retainedTrip?.key===citySaveKey&&deliveries.restoreTrip(retainedTrip.snapshot)
  const sponsorLife=criarRotinasPatrocinadores(scene,surround.root,surround.doors,surround.solids,{enabled:managementEnabled&&!compactMap&&!isOffice&&!isWindow,mobile:softwareGPU||el.clientWidth<600,light:ajuste.leve,onReady:()=>wake.current()})
  let render=()=>{},disposed=false,compilando=false
  let startupReadyMs:number|null=null
  let avatarFrame:number|undefined
  const roomLights:THREE.SpotLight[]=[]
  const presidentBody=criarPresidenteComplexo(scene,state,{interior:isOffice||managementEnabled,onChange:status=>{
   if(disposed)return
   setPresidentStatus(status)
   if(status==='loading')return
   if(avatarFrame!==undefined)cancelAnimationFrame(avatarFrame)
   // Rendering is separate from the artwork promise: a WebGL exception must
   // not be mistaken for an image download failure or discard valid artwork.
   avatarFrame=requestAnimationFrame(()=>{
    avatarFrame=undefined;if(disposed)return
    sharpenTextures();roomLights.forEach(lamp=>{lamp.shadow.needsUpdate=true});render()
   })
  }})
  retryPresident.current=()=>{presidentBody.retry()}
  // 🚫🏛️ 04/11 (Diego: *"não quero mais no jogo sala do presidente… no mapa também tem a sala aparecendo pro lado de fora"*): no mapa da
  // carreira o camarote fica VAZIO — sem móveis, sem troféus e sem o boneco do presidente lá dentro (e nada disso é montado, fica mais leve)
  const semSala=managementEnabled&&!isOffice&&!isWindow
  const collection=criarColecaoSala(scene,state,()=>render(),isOffice);furniture.root.visible=collection.root.visible=!semSala;if(!semSala)collection.update(walletRef.current,collectionRef.current.trophies,collectionRef.current.identityArt,collectionRef.current.trophyPage)
  const game=criarPartidaComplexo(scene,save,matchRef.current,()=>{renderer.shadowMap.needsUpdate=true;wake.current()},()=>presidentRef.current,matchPresentation,mobileGraphics)
  // 🪧 03/11: placa do Patrocinador Master (fachada + telão, só com contrato ativo) e as placas de patrocínio em volta do gramado.
  // Ela sai junto com o campo (mesmo ciclo de vida), sem mexer na lista de limpeza do mapa.
  const placasEstadio=criarPlacasComplexo(scene,state,()=>wake.current()),soltaCampo=game.dispose;game.dispose=()=>{placasEstadio.dispose();soltaCampo()}
  const localLife=criarVidaLocais(scene,surround.root,surround.solids,managementEnabled&&!compactMap&&!ajuste.leve,()=>wake.current(),!compactMap&&!isOffice&&!isWindow)
  const stadiumAccess=criarAcessosEstadio(cenaFutebol,state)
  const stadiumStaff=criarEquipeApoioEstadio(cenaFutebol,()=>wake.current(),matchPresentation==='3d')
  const stadiumPreparation=criarPreparacaoEstadio(cenaFutebol,state,architecture.seatAccess,()=>wake.current())
  const stadiumListener=criarOuvinteEstadio(),offSound=onSoundChange(()=>wake.current())
  if(compactMap){cidade.root.visible=false;const oldTraditions=scene.getObjectByName('bairro-tradicoes');if(oldTraditions)oldTraditions.visible=false}
  // The probe sees real static geometry. Exclude bump derivatives from its convolution.
  const detailedReflections=!compactMap&&!mobileGraphics&&(!managementEnabled||isOffice||isWindow||nivel==='alta')
  const bumpMaps=new Map<THREE.MeshStandardMaterial,THREE.Texture>()
  if(detailedReflections)scene.traverse(node=>{if(node instanceof THREE.Mesh)for(const mat of Array.isArray(node.material)?node.material:[node.material]){
   if(mat instanceof THREE.MeshStandardMaterial&&mat.bumpMap){bumpMaps.set(mat,mat.bumpMap);mat.bumpMap=null;mat.needsUpdate=true}
  }})
  const generator=new THREE.PMREMGenerator(renderer)
  const reflectedPlayers=scene.getObjectByName('complexo-partida');if(reflectedPlayers)reflectedPlayers.visible=false
  // Capturing the whole city in six cube directions blocked mobile startup.
  // A neutral sky probe retains PBR ambient light without rendering that city
  // six extra times. O mapa no Padrão também usa o céu neutro; reflexos da
  // cidade permanecem no Alta, nas vistas interiores e fora do mapa de gestão.
  const probeScene=detailedReflections?scene:new THREE.Scene()
  if(!detailedReflections)probeScene.background=new THREE.Color('#cbd2cd')
  const reflection=generator.fromScene(probeScene,0,.1,1800,{size:64,position:new THREE.Vector3(0,8,90)})
  if(reflectedPlayers)reflectedPlayers.visible=true
  for(const [material,map] of bumpMaps){material.bumpMap=map;material.needsUpdate=true}
  scene.environment=reflection.texture;scene.environmentIntensity=.35;generator.dispose();renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true
  // Local ceiling light keeps purchased furniture readable under the roof.
  // Bounded cones illuminate this room; the outdoor exposure stays unchanged.
  if(architecture.counts.presidentBox){
   for(const [x,z,targetZ,intensity] of [[-6.4,72.4,69.7,390],[8,74.1,72.5,170]]){
    const lamp=new THREE.SpotLight('#ffe6c4',intensity,12,.42,.70,2)
    lamp.position.set(x,16.43,z);lamp.target.position.set(x,9.7,targetZ)
    lamp.castShadow=true;lamp.shadow.mapSize.set(512,512)
    lamp.shadow.normalBias=.032;lamp.shadow.bias=-.00002
    lamp.shadow.camera.near=.1;lamp.shadow.camera.far=12
    lamp.shadow.autoUpdate=false;lamp.shadow.needsUpdate=true
    scene.add(lamp,lamp.target);roomLights.push(lamp)
   }
  }
  const lighting=criarIluminacaoComplexo({scene,state,sun,hemisphere,solids:surround.solids})
  lighting.setPeriod(journeyRef.current?.period??'day');if(compactMap){const color=journeyRef.current?.period==='night'?'#0d1c16':'#eee7d3';scene.background=new THREE.Color(color);if(scene.fog)scene.fog.color.set(color)}
  const crowd=criarTorcidaComplexo(scene,architecture.seats,populationRef.current.crowdPopulation,{detailedDistance:mobileGraphics?60:100,pixelDistance:240,detailLimit:mobileGraphics?16:40}/* 🪶 05/12: menos boneco detalhado perto da câmera (era 40 no celular, 100 no PC) */)
  const bandeiroes=criarBandeiroesComplexo(scene,architecture.seats) // 🚩 07/12: bandeirões das duas torcidas no jogo
  const releaseCrowdMaterials=mobileGraphics?simplificarMateriaisCampo(crowd.root):()=>{}
  // ✨ 07/11: efeitos de lance no estádio (trave · chapéu · onde a bola cai · fogos/sinalizador no seu gol · replay no telão). Só
  // desenho, lido da superfície do campinho 2D — só aparece quando a conta tem os efeitos ligados (o campinho manda `efeitos`).
  const efeitosMapa=criarEfeitosMapa(cenaFutebol,{seats:()=>architecture.seats,telao:!!state.screenVisible});let efAntes=0
  // 🚶 07/11: FAN ZONE (só a conta do Diego) — o boneco anda pelo bairro, entra pelo portão da torcida e senta numa cadeira
  let fzAntes=0,fzControles=true,walkWasFocused=false
  let walkRestoring=false
  const walkKey=JSON.stringify([citySaveKey,clubName??null]),walkFloorIds=new Set(surround.transport.surfaces.filter(s=>s.kind==='stair'||s.kind==='platform').map(s=>s.id)),walkGround=criarPisoPasseio(scene)
  const walkDestinations=()=>compactMap?.destinos()??destinosDoPasseio({gestao:managementEnabled,agencia:!!clubName,museu:museumEnabled,loja:!!state.extras.loja})
  const fan=criarFanZone(scene,{somenteEstadio:focoPartida,piso:walkGround,destinos:walkDestinations,onInteragir:id=>{const destination=painelDoPasseio(id,!!state.extras.loja);if(destination)clubActionRef.current?.(destination)},limites:managementEnabled?limitesFanZone([...surround.bairro.quadras,...RESERVA_CAMPUS,...RESERVA_BAIRRO_USUARIO,...LOTE_AGENCIA_CLUBE.footprint]):undefined,seats:()=>architecture.seats,cor:()=>foraRef.current?teamColors.current.away:teamColors.current.home,obstaculos:()=>[...surround.solids.map(o=>({...o,piso:walkFloorIds.has(o.id)})),...((surround.root.userData.residentObstacles??[]) as ObstaculoFanZone[])],ocupadas:()=>new Set(crowd.inspect().seats.map(seat=>seat.id)),onFase:(f,extra)=>{
   if(disposed)return
   if(f!=='fora'&&fzFaseRef.current==='fora'){
    fzControles=controls.enabled;walkWasFocused=focoPartida();controls.enabled=false
    if(!walkRestoring){walkReturn.current={position:camera.position.toArray(),target:controls.target.toArray(),fov:camera.fov,mode,navigation:navigation.inspect().mode};mapFlight.cancel()}
   }
   if(f==='fora'){
    const returnToWeek=walkWasFocused&&!focusSessionRef.current
    controls.enabled=walkWasFocused?!focoPartida():fzControles;walkWasFocused=false;fzAntes=0
    const saved=walkReturn.current
    if(focoPartida()){walkReturn.current=null;setFootballCamera('tv')}
    else if(returnToWeek){walkReturn.current=null;view('original',false)}
    if(!returnToWeek&&!focoPartida()&&saved&&!walkRestoring){walkReturn.current=null;mode=saved.mode;setSelectedView(saved.mode);navigation.beginView({fitOnResize:false,terrainGuard:false});navigation.setMode(saved.navigation);setNavigationMode(saved.navigation);mapFlight.start({position:new THREE.Vector3().fromArray(saved.position),target:new THREE.Vector3().fromArray(saved.target),fov:saved.fov},performance.now(),reduced.matches?0:1000)}
   }
   fzFaseRef.current=f;setFzFase(f);if(extra?.cadeiras)setFzCadeiras(extra.cadeiras);if(extra?.escolhida!==undefined)setFzEscolhida(extra.escolhida);vivoAte=performance.now()+VIVO_MS;wake.current()}})
  fanRef.current=fan
  if(fzFaseRef.current!=='fora'){fzFaseRef.current='fora';setFzFase('fora')} // a cena foi refeita (ex.: caiu pro Leve): o passeio recomeça do botão
  let circulationActors:ReturnType<typeof criarCirculacaoComplexo>|undefined,previousActorKey='',previousCirculationKey='',populationRebuilds=0
  let transportActors:ReturnType<typeof criarTransporteComplexo>|undefined,flow:ReturnType<typeof distribuirFluxoComplexo>|undefined
  const transportPlan=gerarPlantaTransporte(state)
  // Include the owned station and its stairs, not the entire regional rail line.
  const stationFrame=transportPlan.surfaces.filter(s=>s.kind==='platform'||s.kind==='stair').flatMap(s=>
   s.polygon.flatMap(p=>[new THREE.Vector3(p.x,s.y,p.z),new THREE.Vector3(p.x,s.y+(s.kind==='platform'?4.63:1.1),p.z)]))
  let visits:ReturnType<typeof criarVisitaComplexo>[]=[],previousVisitKey=''
  let crowdDeparture:ReturnType<typeof criarSaidaTorcidaComplexo>|undefined
  const sunOffset=new THREE.Vector3(-.9,1.4,.65).normalize().multiplyScalar(600)
  let followSide:'home'|'away'|undefined,followedCenter:THREE.Vector3|undefined,followedRig:THREE.Group|undefined
  const retiringVisits=new Set<ReturnType<typeof criarVisitaComplexo>>()
  const visitorSides=new Map<ReturnType<typeof criarVisitaComplexo>,'home'|'away'>()
  const visitorKeys=new Map<ReturnType<typeof criarVisitaComplexo>,string>()
  const followedActor=(side:'home'|'away')=>compactMap?.life.actor(side)??transportActors?.actor(side)??visits.find(visit=>visitorSides.get(visit)===side)
  const selectedAccess=(side:'home'|'away')=>architecture.seatAccess.filter(access=>access.side===side&&access.seat.tier===populationRef.current.visitTier&&!crowdDeparture?.reserveSeatIds().includes(access.seatId)).sort((a,b)=>Math.abs(a.seat.row-populationRef.current.visitRow)-Math.abs(b.seat.row-populationRef.current.visitRow)||a.seat.row-b.seat.row)[0]
  let cenaCentral:string|undefined, pedidoTrecho:PedidoCena|undefined
  let mode:VistaComplexo=isOffice?'room':isWindow?'office':'original',savedMapView:VistaComplexo=mode,fieldWatchPending=false,focusedSeat:string|undefined,raf=0,visible=true,rendering=false,seconds=6,last=0
  const rebuildPopulation=()=>{
   const population=populationRef.current,publico=crowd.inspect()
   if(compactMap){residents.configure({enabled:false,supporters:0,built:0,mobile:true});crowd.reserve([]);setVisitable({home:!!population.attendance?.playing,away:!!population.awayAttendance?.playing});return false}
   const residentBefore=residents.count()
   residents.configure({enabled:population.enabled&&!ajuste.leve,supporters:population.attendance?.supporters??(population.crowdPopulation.mode==='qa-sample'?120000:0),built:Object.values(state.extras).filter(Boolean).length,mobile:softwareGPU||el.clientWidth<600||quality.constrained||ajuste.populacaoReduzida})
   commerce.configure({enabled:false}) // 🚗 05/11: os clientes andavam até a Vadico VELHA, que saiu do mapa (a nova fica no Shopping do Clube). Antes: population.enabled&&!ajuste.leve
   void ajuste // ⚡ 04/11: no Leve a cidade fica PARADA (sem moradores/comércio/carros andando); torcida e dia de jogo continuam
   const ambientCars=cityTrafficBudget({enabled:population.enabled&&!ajuste.leve,supporters:population.attendance?.supporters??(qaPopulation?120000:0),mobile:softwareGPU||el.clientWidth<600||quality.constrained||ajuste.populacaoReduzida})
   const residentChanged=residentBefore!==residents.count()
   // A reserved place consumes the same bounded crowd budget as its occupant.
   // One complete visit per side avoids piling up bodies in the shared stairway.
   const candidates=population.enabled?(['home','away'] as const).flatMap(side=>{const access=selectedAccess(side);return access&&Math.round(publico.quota[side]*publico.occupancy[side])>0?[access]:[]}):[]
   const integrated=!!journeyRef.current?.calendarKnown&&!!journeyRef.current?.hosting
   const homeDemand=population.crowdPopulation.mode==='qa-sample'?6:population.attendance?.outside??0
   const awayDemand=population.crowdPopulation.mode==='qa-sample'?2:population.awayAttendance?.playing?population.awayAttendance.outside:0
   const metroSide=integrated&&homeDemand>0&&(!awayDemand||journeyRef.current!.variantSeed%2===0)?'home' as const:'away' as const
   const flowInput={mode:population.crowdPopulation.mode,enabled:population.enabled,home:population.attendance,away:population.awayAttendance,journey:journeyRef.current,transportSeats:integrated,metroSide,
    visits:{home:candidates.filter(a=>a.side==='home').length,away:candidates.filter(a=>a.side==='away').length},
    station:state.extras.estacao,parking:state.extras.estac,destinations:['loja','hotel','chopp'].filter(id=>state.extras[id]).length}
   const desired=distribuirFluxoComplexo(flowInput)
   for(const visit of visits)if(integrated&&desired.transportVisits[visitorSides.get(visit)!]>0){retiringVisits.add(visit);visit.finishAtOrigin()}
   if(population.enabled){
    const transportOptions={coachPriority:false,...desired.transport,transit:true,journey:journeyRef.current,
     metroSide:desired.metroSide,seatAccess:integrated?Object.fromEntries(candidates.filter(access=>desired.transportVisits[access.side]>0).map(access=>[access.side,access])):undefined,
     source:population.crowdPopulation.mode==='career'?'career' as const:'qa-sample' as const,homeColor:population.crowdPopulation.homeColor,awayColor:population.crowdPopulation.awayColor}
    if(transportActors)transportActors.configure(transportOptions)
    else{transportActors=criarTransporteComplexo(scene,state,transportOptions);transportActors.update(seconds)}
   }else{transportActors?.dispose();transportActors=undefined}
   flow=distribuirFluxoComplexo({...flowInput,retainedTransport:transportActors?.allocation().effective,retainedMetroSide:transportActors?.allocation().metroSide})
   circulationActors?.configureJourney(journeyRef.current);circulationActors?.configureColors(population.crowdPopulation.homeColor,population.crowdPopulation.awayColor)
   visits.forEach(visit=>{
    if(!retiringVisits.has(visit)){
     visit.configureJourney(journeyRef.current)
     visit.configureColor(visitorSides.get(visit)==='home'?population.crowdPopulation.homeColor:population.crowdPopulation.awayColor)
    }
   })
   const reservedTransport=new Set(transportActors?.reservedSeatIds()??[])
   const drainingVisits=visits.filter(visit=>retiringVisits.has(visit)&&!visit.journeyState().completed)
   const accesses=[...candidates.filter(access=>flow!.visits[access.side]>0&&!reservedTransport.has(access.seatId)),
    ...drainingVisits.flatMap(visit=>{const access=architecture.seatAccess.find(access=>access.id===visitorKeys.get(visit));return access?[access]:[]})]
    .filter((access,index,list)=>list.findIndex(other=>other.id===access.id)===index)
   for(const side of ['home','away'] as const){
    const count=accesses.filter(access=>access.side===side).length,extra=count-flow.visits[side]
    flow.visits[side]=count;flow.used[side]+=extra;flow.draining[side]=Math.max(flow.draining[side],flow.used[side]-flow.budget[side])
   }
   const refreshSeats=()=>{
    const reserved=[...visits.map(visit=>visit.seatId),...reservedTransport]
    const reservationCount=(side:'home'|'away')=>new Set(reserved.filter(id=>architecture.seatAccess.some(access=>access.seatId===id&&access.side===side))).size
    const cohortBudget={home:Math.max(0,Math.round(publico.quota.home*publico.occupancy.home)-reservationCount('home')),away:Math.max(0,Math.round(publico.quota.away*publico.occupancy.away)-reservationCount('away'))}
    if(!population.enabled){crowdDeparture?.dispose();crowdDeparture=undefined}
    if(integrated&&population.enabled&&!crowdDeparture){
     crowdDeparture=criarSaidaTorcidaComplexo(scene,{state,accesses:architecture.seatAccess,excludedSeatIds:reserved,
      budget:cohortBudget,
      journey:journeyRef.current,homeColor:population.crowdPopulation.homeColor,awayColor:population.crowdPopulation.awayColor})
     crowdDeparture.update(seconds)
    }
    crowdDeparture?.configure({journey:journeyRef.current,budget:cohortBudget,homeColor:population.crowdPopulation.homeColor,awayColor:population.crowdPopulation.awayColor})
    crowd.reserve([...reserved,...(crowdDeparture?.reserveSeatIds()??[])])
    const availability={home:!!followedActor('home'),away:!!followedActor('away')}
    setVisitable(old=>old.home===availability.home&&old.away===availability.away?old:availability)
   }
   const key=JSON.stringify([population.actorKey,accesses.map(access=>access.id),flow.used,flow.transport,flow.pedestrians,flow.fans,flow.streetCars,ambientCars])
   if(key===previousActorKey){refreshSeats();return residentChanged}
   const circulationKey=JSON.stringify([population.actorKey,flow.pedestrians,flow.fans,flow.streetCars,flow.rua,ambientCars])
   if(circulationKey!==previousCirculationKey){circulationActors?.dispose();circulationActors=undefined}
   const visitKey=JSON.stringify(accesses.map(access=>access.id))
   if(visitKey!==previousVisitKey){
    const previousVisits=visits
    visits=[]
    for(const access of accesses){
     const color=access.side==='home'?population.crowdPopulation.homeColor:population.crowdPopulation.awayColor
     const actorVisitKey=access.id
     let visit=previousVisits.find(candidate=>visitorKeys.get(candidate)===actorVisitKey)
     if(!visit){
      visit=criarVisitaComplexo(scene,{...opcoesVisitaComplexo(state,access),color,journey:journeyRef.current,startSeconds:integrated?seconds:undefined})
      if(visit.inspect().problems.length){visit.dispose();continue}
      visitorSides.set(visit,access.side);visitorKeys.set(visit,actorVisitKey)
     }
     visit.update(seconds);visits.push(visit)
    }
    for(const visit of previousVisits)if(!visits.includes(visit)){
     visit.dispose();visitorSides.delete(visit);visitorKeys.delete(visit);retiringVisits.delete(visit)
    }
    // Arrival on the other side must not replace this rig or release its camera.
    // A changed/removed destination leaves the current camera in place.
    if(followSide&&followedRig&&!followedRig.parent){followSide=undefined;followedCenter=undefined;followedRig=undefined;setFollowing(null)}
   previousVisitKey=visitKey
   }
   refreshSeats()
   if(population.enabled&&!circulationActors){
    circulationActors=criarCirculacaoComplexo(scene,state,surround.solids,{...population.options,journey:journeyRef.current,
     pedestrians:flow.pedestrians,homeFans:flow.rua.fansHome,awayFans:flow.rua.fansAway,cars:Math.min(10,flow.rua.cars+ambientCars),homeColor:population.crowdPopulation.homeColor,awayColor:population.crowdPopulation.awayColor})
    circulationActors.update(seconds);populationRebuilds++
   }
   previousCirculationKey=circulationKey
   previousActorKey=key
   lighting.refreshSources()
   sharpenTextures()
   return true
  }
  setLoadingStage('imagem')
  await respira();if(cancelado)return
  rebuildPopulation();popAplicado.current=populationKey;jornadaAplicada.current=journeyKey // ⚡ 04/11: a abertura já montou a gente andando com o estado de agora
  // Open the district while its train is at the platform. This is only the
  // decorative timetable; the official football clock still comes from match.
  const firstMetro=transportActors?.inspect().vehicles.find(vehicle=>vehicle.kind==='metro')
  if(firstMetro)seconds=firstMetro.markers.arrival+2.2
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)')
  const mapFlight=criarTransicaoCameraMapa(camera,controls.target)
  let lastShadowAt=-Infinity,lastShadowSpan=0,ataque:1|-1=1,ataqueDesde:number|null=null
  const lastShadowTarget=new THREE.Vector3(Infinity,Infinity,Infinity)
  const updateShadows=()=>{
   const distance=camera.position.distanceTo(controls.target)
   const span=THREE.MathUtils.clamp(distance*.85,24,750),now=performance.now()
   // (〰️ 26/10: vendo o jogo, a sombra do boneco andava em degraus — 15×/s no celular, 30×/s no PC — e "tremia" embaixo dele.
   // Com a câmera do jogo ligada a sombra acompanha: todo quadro no PC, 30×/s no celular)
   const jogo=!!matchRef.current&&matchCameraController.inspect().mode!=='free'
   const cadence=distance>180?250:jogo?(softwareGPU||el.clientWidth<600?1000/31:0):softwareGPU||el.clientWidth<600?1000/15:1000/30
   const urgent=lastShadowTarget.distanceToSquared(controls.target)>144||Math.abs(span-lastShadowSpan)>10
   if(urgent||now-lastShadowAt>=cadence){renderer.shadowMap.needsUpdate=true;lastShadowAt=now;lastShadowSpan=span;lastShadowTarget.copy(controls.target)}
   // A tall portrait view moves the camera much farther back. Keep the map
   // itself clear; haze belongs beyond the district, not over the stadium.
   if(scene.fog instanceof THREE.Fog){scene.fog.near=Math.max(1100,distance+550);scene.fog.far=Math.max(2200,distance+1600)}
   sun.target.position.copy(controls.target);sun.target.position.y=0;sun.position.copy(sun.target.position).add(sunOffset)
   Object.assign(sun.shadow.camera,{left:-span/2,right:span/2,top:span/2,bottom:-span/2});sun.shadow.camera.updateProjectionMatrix()
   // Scale the receiver offset to the filtered shadow texel. A fixed bias
   // leaves curved self-shadow bands on distant roofs and detaches the small
   // contact shadow under a player's boots when the camera is close.
   const texel=span/sun.shadow.mapSize.x,depth=sun.shadow.camera.far-sun.shadow.camera.near
   sun.shadow.bias=-texel*Math.max(1,sun.shadow.radius)*.8/depth
   sun.shadow.normalBias=THREE.MathUtils.clamp(texel*.5,.008,.16)
  }
  const cenaPartida=criarCenaFocadaPartida(scene)
  let lastLogisticsAt=-Infinity,lastLogisticsKey='',cityVisualUpdates=0,logisticsUpdates=0
  const frameStats={frames:0,lastRenderMs:0,meanRenderMs:0}
  render=()=>{
   if(disposed||rendering||contextLost)return
   const started=performance.now();rendering=true
   try{
   const focused=focoPartida(),updateCity=!focused
   if(updateCity)cityVisualUpdates++
   matchCameraController.setPitchOnly(focused)
   if(focused!==sceneFocus){sceneFocus=focused;surround.root.visible=!focused;
    matchBackdrop.visible=focused;setFieldOnly(focused);setPlacesOpen(false);setSeatUnavailable(false);if(!focused&&!fan.ativo()){controls.enabled=true;if(!focusSessionRef.current)view('original',false)}}
   if(openingPending)controls.enabled=false
   if(focused){controls.enabled=false;if(!fan.ativo()&&matchCameraController.inspect().mode==='free')setFootballCamera('tv');if(fan.ativo()&&['andando','portao'].includes(fan.fase())){if(!fan.entrar())fan.desligar()}}
   mapFlight.update(performance.now())
   if(isOffice){
    const b=PLANTA_COMPLEXO.presidentBox
    camera.position.clamp(new THREE.Vector3(b.minX+.5,b.floor+.6,b.minZ+.5),new THREE.Vector3(b.maxX-.5,b.ceiling-.5,b.maxZ-.5))
    if(mode!=='office'){
     controls.target.clamp(new THREE.Vector3(b.minX+1,b.floor+.5,b.minZ+1),new THREE.Vector3(b.maxX-1,b.ceiling-1,b.maxZ-1))
     for(const item of furniture.inspect().placements){
      const min=new THREE.Vector3(item.bounds.min.x-.25,item.bounds.min.y-.25,item.bounds.min.z-.25),max=new THREE.Vector3(item.bounds.max.x+.25,item.bounds.max.y+.25,item.bounds.max.z+.25)
      if(new THREE.Box3(min,max).containsPoint(camera.position)){
       const choices: ['x'|'y'|'z',number][]=[['x',min.x],['x',max.x],['y',max.y],['z',min.z],['z',max.z]]
       choices.sort((a,b)=>Math.abs(camera.position[a[0]]-a[1])-Math.abs(camera.position[b[0]]-b[1]))
       camera.position[choices[0][0]]=choices[0][1]
      }
     }
    }
    camera.lookAt(controls.target);camera.updateMatrixWorld()
   }
   if(fieldWatchPending&&matchRef.current){fieldWatchPending=false;setFootballCamera(matchPresentation==='2d'?'field2d':'tv')}
   if(game.subjects().length&&matchRef.current){lastFieldFixture=matchRef.current.context.id;lastFieldSubjects=game.subjects().map(p=>({...p}))}
   game.setSpectatorView?.(fan.ativo())
   game.update(matchRef.current,performance.now(),camera,el.clientHeight)
   {const insp=game.frame() as {ball:{x:number;y:number;z:number;presentation?:{x:number;y:number;z:number}};phase?:string;replay?:boolean;owner?:string};const subj=game.subjects();let foco:{x:number;y:number;z:number}|undefined
    if(!!insp.replay!==replayRef.current){replayRef.current=!!insp.replay;setReplayOn(replayRef.current)}
    if(insp.phase==='fim'&&subj.length){let sx=0,sz=0,n=0;for(const q of subj){if(q.visible===false)continue;sx+=q.mx;sz+=q.mz;n++}if(n)foco={x:sx/n,y:.2,z:sz/n}}
    // 🎥 pra que lado o time com a bola ataca (o goleiro dele defende o outro lado). Só troca depois de ~0,9 s com a posse firme:
    // dividida e bola batendo-voltando não fazem a câmera 'Acompanhar o lance' virar de lado à toa
    {const own=insp.owner?subj.find(q=>q.key===insp.owner):undefined,gk=own?subj.find(q=>q.side===own.side&&q.keeper):undefined,want:1|-1|undefined=gk?(gk.mx<0?1:-1):undefined,agora=performance.now()
     if(want!==undefined&&want!==ataque){ataqueDesde??=agora;if(agora-ataqueDesde>900){ataque=want;ataqueDesde=null}}else ataqueDesde=null}
    const preparando=!!openingPending||!!matchRef.current?.preMatch
    matchCameraController.update(preparando||!matchRef.current?{x:0,y:.11,z:0}:insp.ball,performance.now(),preparando?[]:subj,preparando?undefined:foco,preparando?undefined:insp.replay?'goal':undefined,ataque)}
   // 📱 19/11 (Diego: *"não tá dando pra ver o jogo de tão lento"*): no CELULAR, com a câmera de jogo (fora o giro de abertura), a vista
   // termina a ~200 m (com névoa suave antes, pra não aparecer o corte) — a cidade lá longe (~130 mil triângulos) sai do desenho; estádio, campo e arredores ficam. Mapa livre volta ao normal.
   {const fc=matchCameraController.inspect().mode,jogo3d=mobileGraphics&&matchPresentation==='3d'&&fc!=='free',abr=jogo3d&&matchCameraController.abrindo,far=abr?520:jogo3d?200:4000;if(camera.far!==far){camera.far=far;camera.updateProjectionMatrix()}if(jogo3d&&scene.fog instanceof THREE.Fog){scene.fog.near=abr?330:120;scene.fog.far=abr?510:195}} // 🎬 no giro de abertura do celular a vista vai até ~500 m (o estádio inteiro, sem a cidade lá do fundo)
   // 🎉 torcida: a arquibancada do time que fez o gol pula durante a festa (lado 0 do motor = quem manda no estádio)
   {const fr=game.frame() as {phase?:string;replay?:boolean;quase?:{side:'home'|'away'};official?:{events?:{tipo:string;lado:number}[]}};let lado:'home'|'away'|null=null;if(fr?.phase==='gol'||fr?.replay){const evs=fr.official?.events;for(let i=(evs?.length??0)-1;i>=0;i--)if(evs![i].tipo==='gol'){lado=evs![i].lado===0?'home':'away';break}}crowd.festa(lado,seconds,fr?.quase?.side??null);if(lado&&lado===(foraRef.current?'away':'home'))fan.gol()
    {const agoraEf=performance.now(),mid=(game.frame() as {matchId?:string}).matchId;efeitosMapa.update(mid?superficieCampo2D(mid):undefined,foraRef.current?'away':'home',efAntes?(agoraEf-efAntes)/1000:0,agoraEf);efAntes=agoraEf}} // 😱 04/11: no QUASE do 2D a torcida de quem atacou faz "uhhh" (levanta e senta devagar)
   const changedCrowd=crowd.setMatchView(focused&&!fan.ativo());if(crowd.perto(camera.position,false,{fov:camera.fov,height:el.clientHeight})||changedCrowd)renderer.shadowMap.needsUpdate=true // (⚡ os detalhados da torcida acompanham a câmera)
   const cutaway=matchCameraController.inspect().mode!=='free'
   if(cutaway!==cameraRoofCutaway){cameraRoofCutaway=cutaway;for(const entry of cameraRoofMaterials){entry.material.visible=cutaway&&mobileGraphics?false:entry.visible;entry.material.transparent=cutaway||entry.transparent;entry.material.opacity=cutaway?0:entry.opacity;entry.material.depthWrite=cutaway?false:entry.depthWrite;entry.material.needsUpdate=true}}
   if(updateCity&&!compactMap){residents.update(seconds,camera,el.clientHeight)
   commerce.update(seconds,camera,el.clientHeight)}
   if(updateCity)deliveries.update(seconds)
   const drive=deliveries.commute()
   if(drive){
    if(drive.phase!==lastDrivePhase||drive.id!==lastDriveId){lastDrivePhase=drive.phase;lastDriveId=drive.id;setDriveState({id:drive.id,phase:drive.phase})}
    if(followDrive){const p=drive.position;controls.target.set(p[0],p[1]+1,p[2]);camera.position.set(p[0]-17,p[1]+20,p[2]+25);camera.lookAt(controls.target)}
   }else if(lastDrivePhase){setDriveState({id:lastDriveId,phase:'home'});lastDrivePhase='';followDrive=false}

   if(updateCity&&!compactMap){sponsorLife.update(seconds,camera,el.clientHeight,journeyRef.current?.period??'day',contextoBairroDoMapa(cidadeVivaRef.current,journeyRef.current,matchRef.current))
   localLife.update(seconds,camera,el.clientHeight,journeyRef.current?.period??'day')
   surround.clubeLazer?.periodo(journeyRef.current?.period??'day',seconds);surround.balada?.periodo(journeyRef.current?.period??'day',seconds) // 👥 17/11
   casaLuca?.update(seconds,camera,el.clientHeight,journeyRef.current?.period??'day')}
   const sourceMatch=matchRef.current
   const dayJourney=journeyRef.current&&sourceMatch&&sourceMatch.context.id===journeyRef.current.fixtureId?{...journeyRef.current,phase:sourceMatch.finished?'departure' as const:sourceMatch.paused&&sourceMatch.minute===45?'interval' as const:'playing' as const}:journeyRef.current
   const liveRosters=sourceMatch?.officialTeams&&sourceMatch.officialInput?{fixtureId:sourceMatch.context.id,teams:sourceMatch.officialTeams.map((name,i)=>({name,color:i?sourceMatch.awayColor:sourceMatch.homeColor,players:(i?sourceMatch.officialInput!.fora:sourceMatch.officialInput!.casa).map(p=>({name:p.name,pos:p.pos,club:p.club,year:p.year}))}))}:undefined
   const tripRosters=arrivalRef.current?.fixtureId===dayJourney?.fixtureId?arrivalRef.current:liveRosters
   const currentTeams=tripRosters?.teams??(matchRef.current?.officialTeams?.map((name,i)=>({name,color:i?matchRef.current!.awayColor:matchRef.current!.homeColor}))??[])
   stadiumAccess.configure(currentTeams,sourceMatch?.viewerClubId!==undefined?sourceMatch.viewerClubId===sourceMatch.context.awayClubId?'away':'home':fora?'away':'home')
   matchday.configure({journey:dayJourney,teams:currentTeams,supporters:populationRef.current.attendance?.supporters??0,mobile:softwareGPU||el.clientWidth<600||mobileGraphics,lotacao:(populationRef.current.attendance?.attendance??50)/100},seconds)
   if(compactMap){const bairro=vidaDoBairro(contextoBairroDoMapa(cidadeVivaRef.current,dayJourney,sourceMatch));compactMap.setFair(bairro.feira);compactMap.life.configure({humor:cidadeVivaRef.current?.humor,carreata:cidadeVivaRef.current?.carreata,feira:bairro.feira,pelada:bairro.pelada,enabled:circulation&&state.valid,journey:dayJourney,home:populationRef.current.attendance,away:populationRef.current.awayAttendance,mobile:mobileGraphics,awayMatch:foraRef.current,homeColor:currentTeams[0]?.color??populationRef.current.crowdPopulation.homeColor??cidadeVivaRef.current?.cor,awayColor:currentTeams[1]?.color??populationRef.current.crowdPopulation.awayColor,period:cenaCentral==='balada'?'night':cenaCentral==='clube-lazer'?'day':dayJourney?.period,night:cenaCentral==='balada'||cenaCentral!=='clube-lazer'&&dayJourney?.period==='night',rain:populationRef.current.attendance?.wet});if(updateCity)compactMap.life.update(seconds,camera,el.clientHeight);if(updateCity)compactMap.life.clipUpdate(performance.now(),reduced.matches);if(cenaCentral==='city-street'){const p=compactMap.life.parade();if(p){controls.target.set(p.x,p.y+3,p.z);camera.position.set(p.x+(pedidoTrecho?9:17),p.y+(pedidoTrecho?7:11),p.z+(pedidoTrecho?15:23))}}}
   const logisticsKey=[dayJourney?.key,dayJourney?.phase,sourceMatch?.context.id].join('|')
   const updateLogistics=!focused||logisticsKey!==lastLogisticsKey||performance.now()-lastLogisticsAt>=500
   if(updateLogistics){lastLogisticsAt=performance.now();lastLogisticsKey=logisticsKey;logisticsUpdates++;matchday.update(seconds,camera,el.clientHeight)}
   if(updateCity&&!compactMap)cidade.configure(cidadeVivaRef.current,{mobile:softwareGPU||el.clientWidth<600,enabled:populationRef.current.enabled}) // 🏙️ antes do boteco: o humor entra no mesmo quadro
   finalDay.update({match:sourceMatch,journey:dayJourney,teams:currentTeams,frame:game.frame(),subjects:game.subjects().length?game.subjects():lastFieldSubjects,residents:residents.count(),mobile:softwareGPU||el.clientWidth<600,seconds},camera,el.clientHeight)
   if(updateCity&&!compactMap){pubLife.configure({pagode:culturaDoBairro(contextoBairroDoMapa(cidadeVivaRef.current,dayJourney)).pagode,day:matchday.day(),journey:dayJourney,mobile:softwareGPU||el.clientWidth<600,supporters:populationRef.current.attendance?.supporters??0,enabled:populationRef.current.enabled})
   pubLife.update(seconds,camera,el.clientHeight)
   cidade.update(seconds,camera,el.clientHeight)
   tradicoes.configure(cidadeVivaRef.current,dayJourney,{mobile:softwareGPU||el.clientWidth<600,enabled:populationRef.current.enabled,parkingStage:cityState.parking.stage,sound:stadiumSoundRef.current&&!isMuted()&&visible&&!document.hidden&&!pausedRef.current&&!blockedByPanel()});tradicoes.update(seconds,camera,el.clientHeight)}
   void teamArrival.configure(dayJourney,tripRosters,seconds,!!matchRef.current,lastFieldFixture===dayJourney?.fixtureId?lastFieldSubjects:[])
   // Public bus terminal and private coach route have independently tested swept volumes.
   const delegationVisible=!!sourceMatch&&(sourceMatch.finished||sourceMatch.paused&&sourceMatch.minute===45)
   if(updateLogistics||delegationVisible)teamArrival.update(seconds,camera,el.clientHeight,true,matchday.key()===journeyRef.current?.key&&matchday.coachesAllowed(),matchday.coachStart())
   game.setPresentationVisible(!teamArrival.overrideField()&&!finalDay.overrideField())
   {const shot=teamArrival.coachShot(),fc=matchCameraController.inspect()
    // (só no dia de jogo em casa, com os ônibus chegando, sem jogo publicado, câmera livre e fora da sala/escritório)
    const permitido=!compactMap&&shot.active&&!followDrive&&!sourceMatch&&!focused&&fc.mode==='free'&&!fc.returning&&!isOffice&&!isWindow&&!reduced.matches&&!followSide&&!['office','room','president','shelf'].includes(mode)
    const retrato=camera.aspect<.85
    const p=busCam.quadro({key:dayJourney?.key??'',permitido,fases:shot.phases,onibus:shot.coaches,baia:{target:[-94,1.8,-14],camera:retrato?[-114,11,-34]:[-114,8,-34]},atual:{camera:camera.position.toArray() as [number,number,number],target:controls.target.toArray() as [number,number,number]},agora:performance.now()/1000,desdeToque:(performance.now()-ultimoToque)/1000,retrato})
    if(p){camera.position.set(...p.camera);controls.target.set(...p.target);camera.lookAt(controls.target);camera.updateMatrixWorld()}}
   crowd.presentDay(matchday.day()?.standFill??1)
   bandeiroes.configure(sourceMatch?.officialTeams,!!sourceMatch&&!sourceMatch.preMatch)
   stadiumStaff.configure({day:matchday.day(),match:sourceMatch,mobile:softwareGPU||el.clientWidth<600,presidentName:presidentRef.current?.name})
   const observedBall=(game.frame() as {ball?:{x:number;z:number}}).ball
   stadiumStaff.update(seconds,camera,el.clientHeight,observedBall)
   if(updateCity&&!compactMap){stadiumPreparation.configure({day:matchday.day(),mobile:softwareGPU||el.clientWidth<600,supporters:populationRef.current.attendance?.supporters??0,coaches:teamArrival.inspect().coaches})
   stadiumPreparation.update(seconds,camera,el.clientHeight)}
   const soundDistance=(fan.ativo()?fan.posicao():camera.position).distanceTo(new THREE.Vector3(0,0,0)),soundLevel=(.04+.96/(1+Math.pow(soundDistance/145,2)))*(matchday.day()?.standFill??0)
   stadiumListener.update((stadiumSoundRef.current||fan.ativo())&&!isMuted()&&visible&&!document.hidden&&!isOffice&&!!matchday.day()?.active,soundLevel)
   if(updateCity){circulationActors?.update(seconds)
   const departure=crowdDeparture?.inspect()
   const drainingSide=(side:'home'|'away')=>visits.some(visit=>visitorSides.get(visit)===side&&retiringVisits.has(visit)&&!visit.journeyState().completed)
   const blockNew={home:!!(departure?.busySides.home||departure?.returnPendingSides.home||drainingSide('home')),away:!!(departure?.busySides.away||departure?.returnPendingSides.away||drainingSide('away'))}
   transportActors?.setAccessBlocked(blockNew)
   const occupiedCorridor=()=>{
    const outside=transportActors?.inspect().passengers.filter(p=>p.phase!=='riding')??[]
    const walkers=visits.map(visit=>({side:visit.side,journey:visit.journeyState()})).filter(visit=>!visit.journey.completed&&visit.journey.localSeconds>1e-7)
    return{home:outside.some(p=>p.side==='home')||walkers.some(p=>p.side==='home'),away:outside.some(p=>p.side==='away')||walkers.some(p=>p.side==='away')}
   }
   const before=occupiedCorridor()
   if(transportActors?.update(seconds))rebuildPopulation()
   visits.forEach(visit=>{visit.setAccessBlocked(!retiringVisits.has(visit)&&blockNew[visitorSides.get(visit)!]);visit.update(seconds)})
   if(visits.some(visit=>retiringVisits.has(visit)&&visit.journeyState().completed))rebuildPopulation()
   const after=occupiedCorridor()
   crowdDeparture?.update(seconds,{blockedSides:{home:before.home||after.home,away:before.away||after.away}})}
   if(followSide){
    if(followedRig?.parent&&followedRig.visible&&followedRig.userData.side===followSide){
     const center=followedRig.position.clone().add(new THREE.Vector3(0,1.12,0))
     if(followedCenter){
      const delta=center.clone().sub(followedCenter)
      camera.position.add(delta);controls.target.add(delta)
     }
     followedCenter=center
     camera.lookAt(controls.target)
    }else{followSide=undefined;followedCenter=undefined;followedRig=undefined;setFollowing(null)}
   }
   {const fzAgora=performance.now();fan.update(fzAntes?(fzAgora-fzAntes)/1000:0,camera,controls.target);fzAntes=fzAgora};seatLod.update(camera);architecture.updateSeats(camera);updateShadows();if(profundidadeNormal){const near=planoProximoPartida(camera.position.distanceTo(controls.target),fan.ativo());if(camera.near!==near){camera.near=near;camera.updateProjectionMatrix()}}if(cenaPartida.sync(focused,delegationVisible))lighting.refreshSources();lighting.update(camera,controls.target,focused);renderer.render(scene,camera)
   if(openingPending&&!matchCameraController.abrindo&&!matchCameraController.transitioning){const giro=openingPending.giro;openingPending=null;openingRequest.current=null;renderer.domElement.inert=false;controls.enabled=openingControls;setOpening(false);avisaGiroFeito(giro)}
   if(poiLabels.current){
    const anchors:Record<string,[number,number,number]>={'gestao-clube':[0,12,80],'casa-luca':[-125,10,178],'casa-usuario':[HOME.x,7,HOME.z],patrocinadores:[CENTRO_PATROCINADORES_CIDADE.x,20,CENTRO_PATROCINADORES_CIDADE.z],'museu-clube':[LOTE_MUSEU_CLUBE.x,10,LOTE_MUSEU_CLUBE.z],'agencia-clube':[LOTE_AGENCIA_CLUBE.x,LOTE_AGENCIA_CLUBE.height+2,LOTE_AGENCIA_CLUBE.z],shopping:[141,33,-247],loja:[PLANTA_COMPLEXO.lots.loja.x,8,PLANTA_COMPLEXO.lots.loja.z]}
    const labels=Array.from(poiLabels.current.querySelectorAll<HTMLElement>('[data-poi]'))
    const projected=labels.flatMap(label=>{const id=label.dataset.poi??'',b=compactMap?.location(id),point=compactMap&&id==='gestao-clube'?[-4.55,3,96] as [number,number,number]:b?[(b.minX+b.maxX)/2,5,(b.minZ+b.maxZ)/2] as [number,number,number]:anchors[id];if(!point)return[];const v=new THREE.Vector3(...point),d=camera.position.distanceTo(v),p=v.project(camera);return[{id,x:p.x,y:p.y,z:p.z,distance:d,label:label.textContent??''}]})
    const placements=distribuirRotulosMapa(projected,el.clientWidth,el.clientHeight)
    for(const label of labels){const p=placements.find(p=>p.id===label.dataset.poi);label.hidden=!p;if(p){label.style.left=p.left+'px';label.style.top=p.top+'px'}}
   }
   }finally{rendering=false;frameStats.frames++;frameStats.lastRenderMs=performance.now()-started;frameStats.meanRenderMs+=(frameStats.lastRenderMs-frameStats.meanRenderMs)/Math.min(120,frameStats.frames)}
  }
  let placeDirection:THREE.Vector3|null=null
  const fit=(minX:number,maxX:number,minZ:number,maxZ:number,top:number,landmarks:THREE.Vector3[]=[],directionOverride?:THREE.Vector3)=>{
   controls.target.set((minX+maxX)/2,top*.2,(minZ+maxZ)/2)
   // In portrait, a steeper view spends the screen on the district instead of sky.
   const direction=(placeDirection??directionOverride??new THREE.Vector3(.01,camera.aspect<.85?2.5:1.05,1.45)).clone().normalize()
   const points=[minX,maxX].flatMap(x=>[minZ,maxZ].flatMap(z=>[0,top].map(y=>new THREE.Vector3(x,y,z))))
   const place=(distance:number)=>{camera.position.copy(controls.target).addScaledVector(direction,distance);camera.lookAt(controls.target);camera.updateMatrixWorld()}
   const fits=(p:THREE.Vector3)=>{const n=p.clone().project(camera);return Math.abs(n.x)<.92&&Math.abs(n.y)<.89}
   const frame=(required:THREE.Vector3[])=>{
    let low=15,high=1700
    for(let i=0;i<24;i++){const d=(low+high)/2;place(d);if(required.every(fits))high=d;else low=d}
    place(high)
   }
   frame(points)
   if(landmarks.length&&!landmarks.every(fits)){
    // Recenter only when a purchased landmark is clipped (notably in portrait).
    // Fit the actual vertices, avoiding the empty corners of a larger rectangle.
    controls.target.x=(Math.min(minX,...landmarks.map(p=>p.x))+Math.max(maxX,...landmarks.map(p=>p.x)))/2
    frame([...points,...landmarks])
   }
  }
  let placeReturnCamera:{position:number[];target:number[];fov:number;mode:VistaComplexo;navigation:ModoNavegacaoComplexo;follow:boolean}|null=null
  let activePlace:VistaComplexo|null=null
  const navigation=criarNavegacaoComplexo({camera,controls,floating:!!compactMap,bounds:compactMap?{minX:-288,maxX:348,minZ:-243,maxZ:289}:undefined,solidos:()=>surround.solids,onChange:()=>{interactionUntil=performance.now()+250;vivoAte=performance.now()+VIVO_MS;wake.current()},onExplore:()=>{if(cenaCentral){cenaCentral=undefined;pedidoTrecho=undefined;compactMap?.life.clip.start(undefined);cenaPedidaRef.current=null;luzCena.intensity=0;refreshJourney.current()}mapFlight.cancel();placeReturnCamera=null;activePlace=null;setBrowsingPlace(false);setSelectedView(mode);followDrive=false;toqueNoMapa();userExploring.current=true;fieldWatchPending=false;matchCameraController.explore();followSide=undefined;followedCenter=undefined;setFollowing(null)}})
  const fixedCameraZoom=criarZoomCameraFixa(renderer.domElement,()=>focoPartida()||['fixed','field2d'].includes(matchCameraController.inspect().mode),factor=>{if(matchCameraController.zoomFixed(factor))resume()})
  navigation.setMode(navigationModeRef.current)
  if(isWindow)controls.enabled=false
  const view=(next:VistaComplexo,draw=true)=>{
   const pedido=lerPedidoCena(String(next))
   const cena=pedido?.view??(String(next).startsWith('cena:')?String(next).slice(5).split('?')[0]:undefined)
   if(cena)next=cena as VistaComplexo
   if(openingPending)return
   if(focoPartida()){setFootballCamera(matchCameraController.inspect().mode==='free'?'tv':matchCameraController.inspect().mode);return}
   mapFlight.cancel()
   cenaCentral=cena
   pedidoTrecho=pedido
   // A replay is a one-shot command. Resize/quality rebuilds retain progress.
   cenaPedidaRef.current=pedido?pedidoCena(pedido.view,pedido.key,pedido.kind,!!pedido.manual,false,pedido.ator):cena?`cena:${cena}`:null
   compactMap?.life.clip.start(pedido,cidadeVivaRef.current?.cor??populationRef.current.crowdPopulation.homeColor??'#1b7a3d',reduced.matches)
   luzCena.intensity=cena==='balada'?.8:0
   const periodoCena=cena==='balada'?'night':cena==='clube-lazer'?'day':journeyRef.current?.period??'day'
   lighting.setPeriod(periodoCena)
   if(compactMap){const color=periodoCena==='night'?'#0d1c16':'#eee7d3';scene.background=new THREE.Color(color);if(scene.fog)scene.fog.color.set(color)}
   if(!lugarComCartao(next))placeReturnCamera=null
   activePlace=lugarComCartao(next)?next:null;setBrowsingPlace(!!activePlace&&!!placeReturnCamera)
   busCam.tocou() // (trocar de lugar = o usuário pegou a câmera)
   if(managementEnabled&&!isOffice&&next==='room')next='casa-usuario'
   if(next==='field'&&matchRef.current&&!isOffice&&!isWindow){setFootballCamera(matchPresentation==='2d'?'field2d':'tv');return}
   fieldWatchPending=next==='field'&&!isOffice&&!isWindow
   matchCameraController.explore()
   if(isOffice&&!['room','office','president','shelf'].includes(next))next='room'
   if(isOffice){controls.enabled=next!=='office';camera.fov=next==='president'?32:48;camera.updateProjectionMatrix()}
   else{camera.fov=38;camera.updateProjectionMatrix()}
   navigation.beginView({fitOnResize:!cena&&['gestao-clube','casa-luca','arena-online','casa-usuario','original','region','field','estacao','loja','hotel','chopp','praca','shopping','vadico','museu-clube','agencia-clube','patrocinadores','dsouza','tidex','oittolabs','gecg','gecg-futebol','pipas','pagode','festa-junina','boteco-oswaldo','bar-esquina','balada','clube-lazer','feira','banca','campinho','padaria','praca-bairro','espetinho','jogo-bairro','varal','flanelinha','cadeiras','tv-boteco'].includes(next),terrainGuard:['gestao-clube','casa-luca','arena-online','casa-usuario','original','region','estacao','loja','hotel','chopp','praca','shopping','vadico','museu-clube','agencia-clube','patrocinadores','dsouza','tidex','oittolabs','gecg'].includes(next)||(next==='field'&&!state.roofClosed)})
   setSelectedView(next);setCartaoFechado(null);setShoppingOpen(false)
   mode=next;followDrive=next==='passeio-carro';focusedSeat=undefined;followSide=undefined;followedCenter=undefined;setFollowing(null)
   const compactBounds=compactMap?.location(next)
   const planoCena=cena&&compactMap?(pedido?planoTrecho(cena,camera.aspect):planoCenaCompacta(cena,camera.aspect)):undefined
   if(planoCena){controls.target.set(...planoCena.target);camera.position.set(...planoCena.camera)}
   else if(compactBounds)enquadrarCompacto(compactBounds,(a,b,c,d,h)=>fit(a,b,c,d,h,[],['original','region'].includes(next)?(managementEnabled&&el.clientWidth<600?new THREE.Vector3(.25,2.1,1.2):new THREE.Vector3(.65,1.15,1.2)):new THREE.Vector3(.25,.85,1.3)),next==='original'||next==='region'?37:next==='shopping'?30:next==='hotel'?25:16)
   else if(next==='original'){if(managementEnabled)fit(-220,330,-290,350,37,[],new THREE.Vector3(.12,camera.aspect<.85?2:1.65,1.4));else fit(-220,330,-290,350,37,stationFrame)}
   else if(next==='passeio-carro'){const c=deliveries.commute();if(c){const p=c.position;controls.target.set(p[0],p[1]+1,p[2]);camera.position.set(p[0]-17,p[1]+20,p[2]+25)}}
   else if(next==='region'){camera.fov=camera.aspect<.85?60:38;camera.updateProjectionMatrix();fit(-500,580,-360,565,35,[],new THREE.Vector3(.01,3.1,1.1))}
   else if(next==='field'){
    if(state.roofClosed){controls.target.set(0,0,-8);camera.position.set(0,14,39)}
    else fit(-57,57,-40,40,2)
   }
   else if(next==='stands'){
    const occupied=crowd.inspect().seats,occupiedIds=new Set(occupied.map(seat=>seat.id))
    const preferred=architecture.seats.filter(seat=>seat.tier==='lower'&&(seat.sector==='geral'||seat.sector==='cadeiras'))
    const filled=preferred.filter(seat=>occupiedIds.has(seat.id)),otherFilled=occupied.filter(seat=>seat.tier==='lower')
    const candidates=filled.length?filled:otherFilled.length?otherFilled:preferred
    const seat=candidates.sort((a,b)=>Math.abs(a.row-5)-Math.abs(b.row-5)||Math.abs(a.position.x)-Math.abs(b.position.x))[0]??architecture.seats[0]
    if(!seat){view('field');return}
    const p=seat.position;focusedSeat=seat.id
    controls.target.set(p.x,p.y+1,p.z)
    camera.position.set(p.x+Math.sin(seat.heading)*8,p.y+3,p.z+Math.cos(seat.heading)*8)
   }
   // 🏟️ 08/11: mais alto e mais longe — a fachada inteira até o chão; de perto só aparecia a laje de cima "flutuando" sobre o túnel
   else if(next==='entrance'){const gate=PLANTA_COMPLEXO.gates.home;controls.target.set(gate.threshold.x,5,gate.threshold.z-4);if(camera.aspect<.85)camera.position.set(26,40,176);else camera.position.set(30,27,146)}
   else if(next==='away-entrance'){const gate=PLANTA_COMPLEXO.gates.away;controls.target.set(gate.threshold.x,2,gate.threshold.z);camera.position.set(138,12,24)}
   else if(next==='visit-home'||next==='visit-away'){
    const side=next==='visit-home'?'home':'away',access=selectedAccess(side)
    if(!access){view(side==='home'?'entrance':'away-entrance');return}
    const p=access.standing,heading=access.seat.heading,distance=camera.aspect<.85?1.65:1;focusedSeat=access.seatId
    controls.target.set(p.x,p.y+1,p.z)
    camera.position.set(p.x+(Math.sin(heading)*5+Math.cos(heading)*2)*distance,p.y+1+1.7*distance,p.z+(Math.cos(heading)*5-Math.sin(heading)*2)*distance)
   }
   else if(next==='follow-home'||next==='follow-away'){
    const side=next==='follow-home'?'home':'away',actor=followedActor(side),access=selectedAccess(side)
    if(!actor||!access){view(side==='home'?'entrance':'away-entrance');return}
    followSide=side;followedRig=actor.root;followedCenter=actor.root.position.clone().add(new THREE.Vector3(0,1.12,0));setFollowing(side);focusedSeat=String(actor.root.userData.seatId??access.seatId)
    const p=followedCenter,h=access.seat.heading,distance=camera.aspect<.85?1.65:1
    controls.target.copy(p);camera.position.set(p.x+(Math.sin(h)*5+Math.cos(h)*2)*distance,p.y+1.7*distance,p.z+(Math.cos(h)*5-Math.sin(h)*2)*distance)
   }
   else if(next==='room'){
    presidentBody.update(presidentRef.current,walletRef.current)
    if(architecture.counts.presidentBox){camera.position.set(-6.4,11.4,76.3);controls.target.set(-6.4,10.1,69.7)}
    else{view('entrance');return}
   }
   else if(next==='president'){
    const body=presidentBody.inspect().president,seat=body?.seated
    const z=seat?69.7:70,y=PLANTA_COMPLEXO.presidentBox.floor+(seat?1.1:1.4)
    // 🪟 08/11: a cadeira fica bem atrás do montante preto do vidro (x −7) e a vista antiga, de trás dela, cortava o campo no meio.
    // Agora o olhar sai de pé, à direita da cadeira, e passa pelo MEIO do vidro central (entre os montantes −7 e 7) até o campo
    controls.target.set(-2,1,10);camera.position.set(-2.4,y+.85,z+3)
   }
   else if(next==='shelf'){controls.target.set(-12.5,10.3,78.2);camera.position.set(-10.7,11.4,73.5)}
   else if(next==='office'){
    if(architecture.counts.presidentBox||isWindow){camera.position.fromArray(PLANTA_COMPLEXO.presidentBox.camera);controls.target.fromArray(PLANTA_COMPLEXO.presidentBox.target)}
    else{mode='entrance';controls.target.set(0,2,82);camera.position.set(18,12,116)}
   }
   else if(next==='city-street'){
    const people=[...residents.root.children,...commerce.root.children.filter(p=>p.name.startsWith('civilian-vadico-customer-'))],cars=circulationActors?.root.children.filter(c=>c.name.startsWith('complexo-carro-'))??[]
    const shot=observarCidade(camera,people,cars,surround.root);camera.position.copy(shot.position);controls.target.copy(shot.target)
   }
   else if(next==='matchday'){
    if(camera.aspect<.85){controls.target.set(-17,1.25,106);camera.position.set(-10,2.6,111)}else{controls.target.set(0,1.5,104);camera.position.set(0,15,141)}
   }
   else if(next==='matchday-streets'){ // 🏳️ ruas enfeitadas no dia de jogo em casa (bandeiras nos postes + bandeirolas)
    const posts=(matchday.inspect().streets?.flagPosts??[]) as {x:number;z:number;dirX:number;dirZ:number}[];if(!posts.length){view('matchday');return}
    // De lado do braço do poste: a bandeira aparece de frente, com o varal atrás
    const p=posts[0],side=(p.x*-p.dirZ+(p.z-110)*p.dirX)>0?-1:1
    controls.target.set(p.x+p.dirX*.5,4.6,p.z+p.dirZ*.5);camera.position.set(p.x-p.dirZ*side*13+p.dirX*3,camera.aspect<.85?6.5:5.5,p.z+p.dirX*side*13+p.dirZ*3)
   }
   else if(next==='coach-arrival'){
    controls.target.set(-94,1.8,-14);camera.position.fromArray(camera.aspect<.85?[-114,11,-34]:[-114,8,-34])
   }
   else if(next==='coach-door'){
    controls.target.set(-92.3,1.7,-19.35);camera.position.set(-91,3,-30)
   }
   else if(next==='technical-area'){
    // 🪑 08/11: o banco inteiro (10 m) e o técnico na frente dele, visto do gramado. No celular (em pé) a câmera fica na ponta do
    // banco olhando ao comprido dele — de frente, pra caber os 10 m, ela ficava tão longe que o banco virava um risco
    if(camera.aspect<.85){controls.target.set(-20,.7,-36.6);camera.position.set(-8.6,3.3,-30.2)}else{controls.target.set(-18,.8,-36.4);camera.position.set(-10.5,3.4,-26.5)}
   }
   else if(next==='team-entrance'){
    controls.target.set(-90.4,1.4,0);camera.position.set(-103,4,9)
   }
   else if(next==='team-field'){
    controls.target.set(0,1.1,37.2);camera.position.set(14,6,23)
   }
   else if(next==='clube-lazer'){
    const c=surround.clubeLazer;if(!c){view('original');return}const a=c.centro,k=camera.aspect<.85?1.5:1;controls.target.set(a.x,1,a.z);camera.position.set(a.x+34*k,42*k,a.z+46*k)
   }
   else if(next==='balada'){
    const b=surround.balada;if(!b){view('original');return}const p=b.root.position,k=camera.aspect<.85?1.4:1;controls.target.set(p.x,p.y+2.6,p.z+4);camera.position.set(p.x-9*k,p.y+6*k,p.z+19*k)
   }
   else if(next==='boteco-oswaldo'||next==='bar-esquina'){
    const pub=surround.botecos.find(p=>p.id===(next==='boteco-oswaldo'?'oswaldo':'bar-da-esquina'));if(!pub){view('original');return}const p=pub.root.position,k=camera.aspect<.85?1.4:1;controls.target.set(p.x,p.y+1.4,p.z+7);camera.position.set(p.x+9*k,p.y+6*k,p.z+20*k)
   }
   else if(next==='pipas'||next==='pagode'||next==='festa-junina'||next==='feira'||next==='banca'||next==='campinho'||next==='padaria'||next==='praca-bairro'||next==='espetinho'||next==='jogo-bairro'||next==='varal'||next==='flanelinha'||next==='cadeiras'||next==='tv-boteco'){const v=tradicoes.vista(next,camera.aspect);if(!v){view('original');return}controls.target.set(...v.target);camera.position.set(...v.camera)}
   else if(next==='arena-online')fit(ARENA.x-ARENA.width/2-3,ARENA.x+ARENA.width/2+3,ARENA.z-ARENA.depth/2-3,ARENA.frontWalkZ,ARENA.height+2,[],new THREE.Vector3(.3,1,1.3))
   else if(next==='casa-usuario')fit(HOME.x-HOME.width/2-6,HOME.x+HOME.width/2+6,HOME.z-HOME.depth/2-6,HOME.z+HOME.depth/2+6,5,[],new THREE.Vector3(.25,1.05,1.3))
   else if(next==='loja'){
    const p=PLANTA_COMPLEXO.lots.loja,h=p.door?.heading??p.heading
    fit(Math.min(...p.footprint.map(p=>p.x))-3,Math.max(...p.footprint.map(p=>p.x))+3,Math.min(...p.footprint.map(p=>p.z))-3,Math.max(...p.footprint.map(p=>p.z))+3,6,[],new THREE.Vector3(Math.sin(h)*1.1-Math.cos(h)*.85,.55,Math.cos(h)*1.1+Math.sin(h)*.85))
   }
   else if(next==='hotel'){
    // 🏨 08/11: o prédio inteiro (torre + recepção), de frente pra fachada do letreiro; antes a câmera colava na porta e a torre cortava meia tela
    const p=PLANTA_COMPLEXO.lots.hotel,xs=p.footprint.map(q=>q.x),zs=p.footprint.map(q=>q.z)
    // no celular (em pé) a torre é olhada de frente pela fachada estreita, com o comprido dela indo pro fundo — cabe de perto
    if(camera.aspect<.85){const d=new THREE.Vector3(.8,.62,.6).normalize();controls.target.set(p.x,8,p.z);camera.position.copy(controls.target).addScaledVector(d,camera.aspect<.6?150:125)}
    else fit(Math.min(...xs)-2,Math.max(...xs)+2,Math.min(...zs)-2,Math.max(...zs)+2,23,[],new THREE.Vector3(1.05,.55,.62))
   }
   else if(next==='chopp'||next==='praca'){
    const p=PLANTA_COMPLEXO.lots[next],xs=p.footprint.map(q=>q.x),zs=p.footprint.map(q=>q.z),h=p.door?.heading??p.heading,mobile=camera.aspect<.85
    if(next==='chopp'&&mobile&&p.door){
     const d=p.door,c=Math.cos(h),sn=Math.sin(h),corners=[-24.8,6.8].flatMap(u=>[-13.2,2.2].map(v=>({x:d.x+u*c+v*sn,z:d.z-u*sn+v*c})))
     fit(Math.min(...corners.map(p=>p.x))-1,Math.max(...corners.map(p=>p.x))+1,Math.min(...corners.map(p=>p.z))-1,Math.max(...corners.map(p=>p.z))+1,6,[],new THREE.Vector3(sn*1.3+c*.2,.75,c*1.3-sn*.2))
    }
    else if(next==='praca'&&mobile)fit(p.x-24,p.x+24,p.z-19,p.z+19,10,[],new THREE.Vector3(.15,1.05,1.4))
    else fit(Math.min(...xs)-3,Math.max(...xs)+3,Math.min(...zs)-8,Math.max(...zs)+4,next==='praca'?10:6,[],new THREE.Vector3(Math.sin(h)*1.3+Math.cos(h)*.25,.8,Math.cos(h)*1.3-Math.sin(h)*.25))
   }
   else if(next==='vadico'){
    // 🚗 05/11: a Vadico mudou pro lado do Shopping do Clube (prédio próprio + pátio); a velha saiu do mapa
    const v=PLANTA_SHOPPING.vadico,b={minX:v.minX,maxX:v.maxX,minZ:v.minZ,maxZ:v.patio.maxZ}
    fit(b.minX-2,b.maxX+2,b.minZ-2,b.maxZ+2,12,[],camera.aspect<.85?new THREE.Vector3(-.25,1.05,1.3):new THREE.Vector3(.18,.65,1.3))
   }
   // 🛍️ 08/11: no computador o quadro vai até o fim da Vadico, do lado — antes a logo dela entrava cortada na borda
   else if(next==='shopping'){const b=PLANTA_SHOPPING.building,pk=PLANTA_SHOPPING.parking,mobile=camera.aspect<.85;fit(mobile?104:b.minX-2,mobile?179:PLANTA_SHOPPING.vadico.maxX+2,b.minZ+4,pk.maxZ+2,PLANTA_SHOPPING.height+4,[],mobile?new THREE.Vector3(.06,.75,1.4):new THREE.Vector3(.15,.62,1.3))}
   else if(next==='casa-luca'){const c=LIMITES_COMPLEXO_CASA_LUCA;fit(c.minX-1,c.maxX+1,c.minZ-1,c.maxZ+2,6,[],new THREE.Vector3(-.25,1.05,1.3))} // 💙 06/11: o complexo inteiro (prédio, jardim, piquenique e quadra)
   else if(next==='gestao-clube')fit(-48,48,50,110,28,[],new THREE.Vector3(.3,.9,1.3))
    else if(next==='museu-clube'){const b=LOTE_MUSEU_CLUBE.building;fit(b.minX-2,b.maxX+2,b.minZ-11,b.maxZ+1,11,[],new THREE.Vector3(.6,1.2,-1.5))}
   else if(next==='agencia-clube'){const b=LOTE_AGENCIA_CLUBE.building;fit(b.minX-1.5,b.maxX+1.5,b.minZ-1,b.maxZ+10,LOTE_AGENCIA_CLUBE.height+3,[],new THREE.Vector3(.5,.95,1.5))}
   else if(next==='patrocinadores')fit(-196,315,-287,322,36,[],new THREE.Vector3(.08,1.8,1.45))
   else if(next==='gecg-futebol'){const p=LOTES_PATROCINADORES_CIDADE.gecg;fit(p.x-28,p.x+28,p.z-18,p.z+18,4,[],camera.aspect<.85?new THREE.Vector3(1.5,1.2,.1):new THREE.Vector3(.1,1.2,1.6))}
   else if(next==='dsouza'||next==='tidex'||next==='oittolabs'||next==='gecg'){
    const p=LOTES_PATROCINADORES_CIDADE[next],sport=next==='gecg'
    fit(p.x-(sport?p.width/2:p.buildingWidth/2+5),p.x+(sport?p.width/2:p.buildingWidth/2+5),p.z-(sport?p.depth/2:p.buildingDepth/2+3),p.z+(sport?p.depth/2:p.buildingDepth/2+18),p.height+5,[],sport?new THREE.Vector3(.04,2.1,1.1):new THREE.Vector3(.22,.72,1.4))
   }
   else if(next==='estacao'){
    const points=transportPlan.surfaces.filter(surface=>surface.id.startsWith('estacao-')).flatMap(surface=>surface.polygon)
    if(!points.length){view('original');return}
    fit(Math.min(...points.map(p=>p.x))-8,Math.max(...points.map(p=>p.x))+8,
     Math.min(...points.map(p=>p.z))-8,Math.max(...points.map(p=>p.z))+8,16)
   }
   else if(next==='metro'||next==='onibus'||next==='estacionamento'){
    const kind=next==='metro'?'metro':next==='onibus'?'bus':'car',service=transportPlan.services.find(s=>s.kind===kind)
    if(!service){view('original');return}
    const p=service.stop.position,h=service.stop.heading,side=service.door.side,portrait=camera.aspect<.85?1.25:1
    if(kind==='metro'){
     // Stand inside the platform at human height. A high aerial camera sees
     // the canopy instead of the person crossing the train doorway.
     // 🚇 08/11: de dentro da plataforma, na altura do olho, a vista era só trilho (sem o trem, sobrava a via). Agora a câmera
     // fica alta, além da ponta da estação, olhando AO LONGO dela: as duas plataformas, as coberturas, a via e o trem (quando
     // está) aparecem juntos — e a estação comprida cabe em pé no celular.
     const floor=p.y+service.floorHeight,back=portrait>1?36:52,up=portrait>1?8:8.5
     controls.target.set(p.x-Math.sin(h)*6,floor+1,p.z-Math.cos(h)*6)
     camera.position.set(p.x+Math.sin(h)*back-Math.cos(h)*side*3,floor+up,p.z+Math.cos(h)*back+Math.sin(h)*side*3)
    }else{
     const distance=(kind==='bus'?17:12)*portrait
     controls.target.set(p.x,p.y+service.floorHeight+1,p.z)
     camera.position.set(p.x+Math.cos(h)*side*distance+Math.sin(h)*distance*.35,controls.target.y+distance*.48,p.z-Math.sin(h)*side*distance+Math.cos(h)*distance*.35)
    }
   }
   else{const lot=PLANTA_COMPLEXO.lots[next];const door=lot.door;controls.target.set(door?.threshold.x??lot.x,2.4,door?.threshold.z??lot.z);const heading=door?.heading??lot.heading;camera.position.set(controls.target.x+Math.sin(heading)*24,12,controls.target.z+Math.cos(heading)*24)}
   // No celular a visão inicial aproxima o bairro do estádio. "Ver cidade" mantém o panorama inteiro.
   if(compactBounds&&next==='original'&&managementEnabled&&el.clientWidth<600){camera.position.sub(controls.target).multiplyScalar(.74).add(controls.target)}
   if(draw){navigation.constrain();if(!controls.update())wake.current()}
  }
  const openPlace=(next:VistaComplexo)=>{
   if(openingPending||focoPartida())return
   if(!lugarComCartao(next)){view(next);return}
   if(!placeReturnCamera)placeReturnCamera={position:camera.position.toArray(),target:controls.target.toArray(),fov:camera.fov,mode,navigation:navigation.inspect().mode,follow:followDrive}
   const before=mapFlight.capture()
   // Mantém a direção atual: o museu não vira mais o mapa para o lado oposto.
   const direction=before.position.clone().sub(before.target).normalize()
   placeDirection=direction
   try{view(next,false)}finally{placeDirection=null}
   // Bares e lugares do bairro têm enquadramentos próprios, sem passar por fit.
   // Preserva a direção também nesses destinos.
   const distance=camera.position.distanceTo(controls.target)
   camera.position.copy(controls.target).addScaledVector(direction,distance)
   navigation.beginView({fitOnResize:false,terrainGuard:false});navigation.constrain()
   const destination=mapFlight.capture();mapFlight.restore(before)
   mapFlight.start(destination,performance.now(),reduced.matches?0:1000)
   setBrowsingPlace(true);resume()
  }
  const closePlace=()=>{
   const saved=placeReturnCamera;placeReturnCamera=null;setBrowsingPlace(false);setShoppingOpen(false)
   if(!saved){setCartaoFechado(activePlace??mode);return}
   activePlace=null;matchCameraController.explore();navigation.beginView({fitOnResize:false,terrainGuard:false})
   navigation.setMode(saved.navigation);setNavigationMode(saved.navigation);mode=saved.mode
   mapFlight.start({position:new THREE.Vector3().fromArray(saved.position),target:new THREE.Vector3().fromArray(saved.target),fov:saved.fov},performance.now(),reduced.matches?0:1000)
   followDrive=saved.follow&&!!deliveries.commute()?.moving;setSelectedView(saved.mode);setCartaoFechado(null)
   resume()
  }
  const resetView=()=>{if(openingPending)return;if(isOffice){view('room');resume();return}const before=mapFlight.capture();placeReturnCamera=null;activePlace=null;setBrowsingPlace(false);navigation.setMode('pan');setNavigationMode('pan');view(isOffice?'room':'original',false);navigation.constrain();const destination=mapFlight.capture();mapFlight.restore(before);mapFlight.start(destination,performance.now(),reduced.matches?0:1000);resume()}
  const resize=()=>{if(contextLost)return;mapFlight.cancel();const width=el.clientWidth,height=el.clientHeight;if(!width||!height)return
   quality=visualProfile(width,height);renderer.setPixelRatio(quality.pixelRatio*adaptiveScale)
   renderer.setSize(width,height,false);const shadowSize=softwareGPU||width<600?1024:ajuste.sombra;if(sun.shadow.mapSize.x!==shadowSize){sun.shadow.map?.dispose();sun.shadow.map=null;sun.shadow.mapSize.set(shadowSize,shadowSize);renderer.shadowMap.needsUpdate=true}sharpenTextures()
   if(fan.ativo()){camera.aspect=width/height;camera.updateProjectionMatrix();render();resume();return}
   const footballCamera=matchCameraController.inspect()
   if(footballCamera.mode!=='free'||footballCamera.returning){camera.aspect=width/height;camera.updateProjectionMatrix();render();resume()}
   else if(cenaCentral){camera.aspect=width/height;camera.updateProjectionMatrix();view((pedidoTrecho?`cena:${pedidoTrecho.view}?evento=${encodeURIComponent(pedidoTrecho.key)}&acao=${pedidoTrecho.kind}${pedidoTrecho.manual?'&manual=1':''}`:`cena:${cenaCentral}`) as VistaComplexo,false);render();resume()}
   else navigation.resize(width,height,()=>view(mode,false))
   if(isWindow){view('office',false);camera.lookAt(controls.target);render()}
  }
  // City time advances only in the visible map. Distant observation uses a low
  // cadence; hidden tabs, closed maps, explicit pause and reduced motion stop it.
  const walking=()=>!!(compactMap?.life.active()||residents.count()||circulationActors||transportActors||visits.length||crowdDeparture||deliveries.active()||sponsorLife.active())&&!pausedRef.current&&!reduced.matches&&!isOffice&&!isWindow
  // 🤝 depois do apito o laço segue por 45 s: é o tempo de os 22 andarem até o meio-campo (o motor avança 1/60 s por quadro desenhado,
  // `fimQuadros` no adaptador). Sem isto o último quadro congelava com todo mundo plantado onde o jogo acabou (filmado 25/10)
  let fimDesde:number|null=null,fimDe:string|null=null
  const cumprimentos=()=>{const m=matchRef.current;if(!m||!m.finished){fimDesde=null;fimDe=null;return false}const id=m.context?.id??'';if(fimDe!==id){fimDe=id;fimDesde=performance.now()}return performance.now()-(fimDesde??0)<45000}
  const blockedByPanel=()=>document.body.classList.contains('clube-mapa-gestao-aberta')
  const driving=()=>!!deliveries.commute()?.moving&&!pausedRef.current&&!isOffice&&!isWindow
  const running=()=>visible&&!document.hidden&&!blockedByPanel()&&(compactMap?.life.clip.playing()||mapFlight.active||fan.ativo()||efeitosMapa.ativo()||matchCameraController.transitioning||walking()||driving()||cumprimentos()||finalDay.animating()||(!!matchRef.current&&(matchRef.current.visualClock?.running??(!matchRef.current.paused&&!matchRef.current.finished))))
  // 🎞️ 21/11: no jogo 3D (cidade fora da cena) o teto deixa de ser o do nível do mapa (30 no celular, 45 no PC): tenta 60 e, se o
  // aparelho não segura, trava em 30 até o fim da partida (`presidencia-partida-quadros.ts`). Pouca memória e placa simulada ficam como eram.
  const ritmoPartida=criaRitmoPartida(),ritmoVale=()=>!softwareGPU&&focoPartida()&&!!matchRef.current&&!matchRef.current.finished&&!fan.ativo()
  // ✨ 21/11 (Diego, com o jogo já liso a 59 quadros/s no S25: *"visualmente tô achando feio… muito apagado… falta um algo a mais"*): no
  // nível Leve a imagem era desenhada com 1 ponto por ponto de tela — num celular de tela 3× isso fica quadriculado e sem vida.
  // Durante a partida (cidade fora da cena) e SÓ enquanto o aparelho segura os 60 quadros, o jogo é desenhado com até o dobro de
  // nitidez e ganha um reforço leve de cor. Caiu pra 30 (`ritmoPartida`) ou a placa reclamou (`graphicsBudget`), volta ao de antes.
  const CORES_JOGO='saturate(1.14) contrast(1.05)',nivelNitidez=Number(/[?&]nitidez=([123])\b/.exec(location.search)?.[1]??0),forcaNitidez=nivelNitidez>0 // 🔬 22/11 (Diego: *"precisamos mexer nisso p ver"*): ?nitidez=1 força a nitidez do jogo liso · 2 = até 2,5× sem o freio automático · 3 = a tela inteira do aparelho, sem freio
  const nitidezJogo=()=>((ritmoVale()&&ritmoPartida.alvo(60)===60&&!quality.constrained)||((forcaNitidez||(!quality.constrained&&!softwareGPU))&&focoPartida()&&!!matchRef.current))?/* 🔬 22/11 (Diego testou os 3 níveis no S25: *"ficou melhor e não travou"*): o nível 1 virou o PADRÃO da partida — nitidez do jogo liso sempre, com o freio automático ligado; aparelho fraco (≤2 GB) e sem placa ficam como antes */Math.max(quality.pixelRatio,nivelNitidez>=3?(window.devicePixelRatio||1):nivelNitidez===2?Math.min(window.devicePixelRatio||1,2.5):Math.min(window.devicePixelRatio||1,2,Math.sqrt(1_500_000/Math.max(1,el.clientWidth*el.clientHeight)))):quality.pixelRatio
  const targetFPS=()=>{if(ritmoVale())return ritmoPartida.alvo(quality.constrained?30:60);if(fan.ativo())return quality.maxFPS;if(matchRef.current&&!matchRef.current.finished)return quality.maxFPS;const interacting=performance.now()<vivoAte||performance.now()<interactionUntil;if(interacting||mapFlight.active)return quality.maxFPS;const distance=camera.position.distanceTo(controls.target);return distance>350?12:mobileGraphics?24:30}
  const tick=(now:number)=>{raf=0;if(disposed)return;if(!visible||document.hidden||blockedByPanel()){last=0;presentationPacer.reset();return}const fps=targetFPS();if(!presentationPacer.take(now,fps)){raf=requestAnimationFrame(tick);return}if((walking()||driving())&&last)seconds+=(now-last)/1000;last=now;{const base=nitidezJogo();if(nivelNitidez>=2)adaptiveScale=1;else if(!softwareGPU){const scale=graphicsBudget.observe(now,base,fps);if(scale!==null)adaptiveScale=scale}const quer=base*adaptiveScale;if(Math.abs(renderer.getPixelRatio()-quer)>.01)renderer.setPixelRatio(quer);const vivo=base>quality.pixelRatio?CORES_JOGO:'';if(renderer.domElement.style.filter!==vivo)renderer.domElement.style.filter=vivo}render();if(ritmoVale())ritmoPartida.observa(now,matchRef.current!.context.id);{fpsQuadros++;if(!fpsDesde)fpsDesde=now;else if(now-fpsDesde>=2000){const f=Math.round(fpsQuadros*1000/(now-fpsDesde));fpsQuadros=0;fpsDesde=now;{const pr=Math.round(renderer.getPixelRatio()*100)/100;setDiag(d=>d&&(d.fps!==f||d.pr!==pr)?{...d,fps:f,pr}:d)}}}{const gap=now-ultimoQuadro;ultimoQuadro=now;if(gap>0&&gap<2000){const sample=Math.min(gap,250);focusSamples++;focusMeanGap=focusSamples===1?sample:focusMeanGap*.95+sample*.05}if(gap>0&&gap<2000){engasgo=proximoEngasgo(engasgo,gap);if(++quadrosVistos>=ENGASGO_QUADROS&&engasgo>ENGASGO_MS)caiPraLeve.current()}else{engasgo=0;quadrosVistos=0}}if(running())raf=requestAnimationFrame(tick)}
  // Clock publications and texture callbacks share the pending visual frame.
  // The scoreboard's simulation keeps its own clock, including offscreen.
  const resume=()=>{if(disposed||compilando||contextLost)return;if(!visible||document.hidden||blockedByPanel()){game.setViewportVisible?.(false);stadiumListener.update(false,0);cancelAnimationFrame(raf);raf=0;last=0;return}game.setViewportVisible?.(true);if(raf)return;last=0;raf=requestAnimationFrame(tick)};wake.current=resume
  function setFootballCamera(value:CameraPartidaContinua|'abertura',giro?:string){
   // 🏟️ 19/11: 'abertura' = o giro em volta do estádio que termina na câmera de TV (só no 3D; no 2D vira o campinho de sempre)
   if(value==='free'&&openingRequest.current){openingPending=null;openingRequest.current=null;renderer.domElement.inert=false;controls.enabled=openingControls;setOpening(false)}
   else if(openingPending&&value!=='abertura')return
   const pediuAbertura=value==='abertura',abrir=pediuAbertura&&(!focoPartida()||!!matchRef.current?.finished);if(value==='abertura')value='tv';if(focoPartida()&&value==='free')value='tv'
   if(matchPresentation==='2d'&&value!=='free')value='field2d'
   mapFlight.cancel();userExploring.current=value==='free';busCam.tocou()
   if(isOffice||isWindow)return
   fieldWatchPending=false
   navigation.beginView({fitOnResize:false,terrainGuard:false});followSide=undefined;followedCenter=undefined;setFollowing(null)
   if(value!=='free'){
    if(matchCameraController.inspect().mode==='free')savedMapView=mode
    mode='field';setSelectedView('field')
   }else{mode=savedMapView;setSelectedView(savedMapView)}
   if(pediuAbertura||giro){fan.desligar();if(!openingPending)openingControls=controls.enabled;openingPending={giro};openingRequest.current={camera:pediuAbertura?'abertura':value,giro};renderer.domElement.inert=true;controls.enabled=false;setOpening(true);setPlacesOpen(false);setBrowsingPlace(false);activePlace=null;placeReturnCamera=null}
   matchCameraController.setMode(value as CameraPartidaContinua);if(abrir&&matchPresentation==='3d')matchCameraController.abrir(performance.now());resume()
  }
  refreshPopulation.current=()=>{if(disposed)return;crowd.update(populationRef.current.crowdPopulation);if(rebuildPopulation())resume();else render()}
  refreshFurniture.current=()=>{if(disposed)return;const deliveryChanged=deliveries.sync(walletRef.current,duplaDaGaragem(walletRef.current?.owned??[],garageRef.current)),changed=!semSala&&furniture.update(walletRef.current),bodyChanged=!semSala&&(!managementEnabled||isOffice||['room','office','president','shelf'].includes(mode))&&presidentBody.update(presidentRef.current,walletRef.current),collectionChanged=!semSala&&collection.update(walletRef.current,collectionRef.current.trophies,collectionRef.current.identityArt,collectionRef.current.trophyPage);if(changed||bodyChanged||collectionChanged||deliveryChanged){roomLights.forEach(lamp=>{lamp.shadow.needsUpdate=true});sharpenTextures();render();resume()}}
  refreshJourney.current=()=>{if(disposed)return;const period=cenaCentral==='balada'?'night':cenaCentral==='clube-lazer'?'day':journeyRef.current?.period??'day';lighting.setPeriod(period);if(compactMap){const color=period==='night'?'#0d1c16':'#eee7d3';scene.background=new THREE.Color(color);if(scene.fog)scene.fog.color.set(color)};rebuildPopulation();resume()}
  const homeKey=(event:KeyboardEvent)=>{toqueNoMapa();if(event.key==='Home'&&!event.altKey&&!event.ctrlKey&&!event.metaKey&&!event.shiftKey&&event.target===renderer.domElement){event.preventDefault();resetView()}}
  renderer.domElement.addEventListener('keydown',homeKey)
  const checkLighting=()=>{const pixels=new Uint16Array(reflection.width*reflection.height*4);renderer.readRenderTargetPixels(reflection,0,0,reflection.width,reflection.height,pixels);let invalidSamples=0,litSamples=0;for(let i=0;i<pixels.length;i++)if(i%4!==3){if((pixels[i]&0x7c00)===0x7c00)invalidSamples++;else if(pixels[i]>0)litSamples++}return {invalidSamples,litSamples}}
  const inspectCirculation=()=>circulationActors?{...circulationActors.inspect(),attendance:populationRef.current.attendance,awayAttendance:populationRef.current.awayAttendance}:undefined
  const checkDealershipView=()=>{
   scene.updateMatrixWorld(true)
   const sign=surround.root.userData.dealership.sign.position
   const targets=[{id:'letreiro',position:new THREE.Vector3(sign.x,sign.y,sign.z),allowance:.04},
    ...PLANTA_VADICO.cars.map(car=>({id:car.id,position:new THREE.Vector3(car.x,car.y+.9,car.z+2.2),allowance:2.5}))]
   const ray=new THREE.Raycaster()
   return targets.map(target=>{
    const direction=target.position.clone().sub(camera.position),distance=direction.length()
    ray.set(camera.position,direction.normalize());ray.near=.12;ray.far=Math.max(.12,distance-target.allowance)
    // Stop before the car's own body, but retain real foreground occlusion.
    // Frustum projection alone missed the hotel covering stock in portrait.
    const hit=ray.intersectObjects(scene.children,true).find(hit=>{
     for(let object:THREE.Object3D|null=hit.object;object;object=object.parent)if(!object.visible)return false
     return true
    })
    return{id:target.id,visible:!hit,occluder:hit?.object.name}
   })
  }
  api.current={qaCena:()=>({scene,camera}),qaQuality:level=>{if(!NIVEIS_MAPA.includes(level)||level===nivelRef.current)return;guardaNivelMapa(level);setCaiuProLeve(false);setNivel(level)},openPlace,closePlace,resetView,qaAdvanceCar:elapsed=>{const span=Math.min(600,Math.max(0,Number.isFinite(elapsed)?elapsed:0)),start=seconds;for(let dt=.1;dt<=span+.00001;dt+=.1){transportActors?.update(start+dt);circulationActors?.update(start+dt);deliveries.update(start+dt);compactMap?.life.update(start+dt,camera,el.clientHeight)}seconds=start+span;last=0;render()},driveCar:(id,direction)=>{const result=deliveries.drive(id,direction);if(result.ok){userExploring.current=true;pausedRef.current=false;setPaused(false);view('passeio-carro');resume()}return result},followCar:()=>{view('passeio-carro');resume()},qaFanGol:()=>fan.gol(),adiantarOnibusNaEstrada:seg=>{const sh=teamArrival.coachShot();if(!sh.active||sh.phases[0]!=='arriving'||!(seg>0))return false;seconds+=Math.min(90,seg);last=0;render();return true},adiantarProOnibus:()=>{const md=matchday.inspect() as {active?:boolean};if(!md.active||matchday.key()!==journeyRef.current?.key||journeyRef.current?.phase!=='arrival')return false;const alvo=matchday.onibusLiberadoEm()-1;if(alvo>seconds){seconds=alvo;last=0;render()}return true},qaOlhar:(alvo,de)=>{mapFlight.cancel();navigation.beginView({fitOnResize:false,terrainGuard:false});controls.target.set(...alvo);camera.position.set(...de);camera.lookAt(controls.target);controls.update();render()},checkCivilian:(index=0)=>{mapFlight.cancel();const info=residents.inspect() as {actors:{position:number[]}[]};const p=info.actors[index]?.position;if(!p)return;navigation.beginView({fitOnResize:false,terrainGuard:true});controls.target.set(p[0],p[1]+.85,p[2]);camera.position.set(p[0]-3,p[1]+2.2,p[2]+4.5);camera.lookAt(controls.target);controls.update();render()},setMatchCamera:setFootballCamera,view,zoom:direction=>{if(openingPending)return;if(focoPartida()){matchCameraController.zoomFixed(direction===1?.8:1.25);resume();return}interactionUntil=performance.now()+300;if(matchCameraController.zoomFixed(direction===1?.8:1.25)){resume()}else if(isOffice&&mode==='office'){camera.fov=THREE.MathUtils.clamp(camera.fov*(direction===1?.82:1.22),16,65);camera.updateProjectionMatrix();wake.current()}else navigation.zoom(direction)},setNavigationMode:value=>{if(openingPending||focoPartida())return;mapFlight.cancel();navigation.setMode(value);setNavigationMode(value)},checkLighting,checkDealershipView,seekCirculation:value=>{seconds=Number.isFinite(value)?Math.max(0,value):0;last=0;render()},inspect:()=>({centralScene:{requested:cenaPedidaRef.current,current:cenaCentral},compacto:compactMap?.inspect()??null,intro:{pending:!!openingPending,giro:openingPending?.giro,running:matchCameraController.abrindo},focus:{locked:focoPartida(),sceneFocus,samples:focusSamples,meanGap:focusMeanGap,cityUpdateMs:sceneFocus?null:0,cityVisualUpdates,logisticsUpdates,scene:cenaPartida.inspect()},startup:{readyMs:startupReadyMs,detailedReflections},cameraTransition:mapFlight.active,museum:museum?{stage:museum.root.userData.stage,lot:LOTE_MUSEU_CLUBE,instances:scene.children.filter(n=>n.name==='museu-do-clube').length,overlappingSolids:surround.solids.filter(o=>o.id!=='museu-clube'&&interfereLoteMuseu(o)).map(o=>o.id)}:null,fanZone:fan.inspect(),efeitosMapa:efeitosMapa.inspect(),softwareGPU,shadowResolution:sun.shadow.mapSize.x,matchCamera:matchCameraController.inspect(),cameraRoofCutaway,state,journey:journeyRef.current,lighting:lighting.inspect(),match:game.inspect(),residents:residents.inspect(),commerce:commerce.inspect(),vehicleDeliveries:deliveries.inspect(),carTrip:deliveries.commute(),sponsorLife:sponsorLife.inspect(),localLife:localLife.inspect(),casaLuca:casaLuca?.inspect()??(compactMap?{compact:true}:null),botecos:pubLife.inspect(),cidadeViva:cidade.inspect(),tradicoes:tradicoes.inspect(),teamArrival:teamArrival.inspect(),busCamera:busCam.inspect(),stadiumStaff:stadiumStaff.inspect(),preparation:stadiumPreparation.inspect(),entrances:stadiumAccess.inspect(),matchday:matchday.inspect(),circulation:inspectCirculation(),transport:transportActors?.inspect(),flow,crowd:crowd.inspect(),crowdDeparture:crowdDeparture?.inspect(),visits:visits.map(visit=>({...visit.inspect(),source:populationRef.current.crowdPopulation.mode})),president:presidentBody.inspect(),collection:collection.inspect(),furniture:{...furniture.inspect(),ceilingLights:roomLights.length},populationRebuilds,view:mode,following:followSide??null,visitRow:populationRef.current.visitRow,visitTier:populationRef.current.visitTier,focusedSeat,camera:camera.position.toArray(),target:controls.target.toArray(),cameraFov:camera.fov,viewport:[el.clientWidth,el.clientHeight],navigation:navigation.inspect(),quality:{...quality,mobileGraphics,targetFPS:targetFPS(),adaptiveScale,effectivePixelRatio:renderer.getPixelRatio()},seatLod:seatLod.inspect(),frameStats:{...frameStats},drawCalls:renderer.info.render.calls,triangles:renderer.info.render.triangles,memory:{...renderer.info.memory},canvas:[renderer.domElement.width,renderer.domElement.height],shadowMap:renderer.shadowMap.enabled,architecture:architecture.root.userData,seatDetail:architecture.inspectSeatDetail(),landscape:surround.root.userData.landscape,roads:surround.root.userData.roadNetwork?.diagnostics,pedestrianNetwork:surround.root.userData.pedestrianNetwork,dealership:surround.root.userData.dealership,sponsors:surround.root.userData.sponsors,clubPlaces:surround.root.userData.clubPlaces,residence:surround.root.userData.residence,cityState,establishments:[...surround.establishments]})}
  let tap:{x:number;y:number;id:number;at:number}|null=null
  const clubPointerDown=(e:PointerEvent)=>{toqueNoMapa();vivoAte=performance.now()+VIVO_MS;resume();if(clubActionRef.current&&e.isPrimary&&e.button===0)tap={x:e.clientX,y:e.clientY,id:e.pointerId,at:performance.now()}}
  const clubPointerUp=(e:PointerEvent)=>{
   const start=tap;tap=null;if(!start||start.id!==e.pointerId||Math.hypot(e.clientX-start.x,e.clientY-start.y)>6||performance.now()-start.at>700||!clubActionRef.current)return
   const rect=renderer.domElement.getBoundingClientRect(),ray=new THREE.Raycaster();ray.setFromCamera(new THREE.Vector2((e.clientX-rect.left)/rect.width*2-1,1-(e.clientY-rect.top)/rect.height*2),camera)
   if(compactMap){const hit=compactMap.pick(ray);if(hit){userExploring.current=true;openPlace(hit)}return}
   const shop=PLANTA_COMPLEXO.lots.loja,a=LOTE_AGENCIA_CLUBE
   const targets:{id:DestinoClubeMapa;view:VistaComplexo;box:THREE.Box3}[]=[{id:'presidencia',view:'casa-usuario',box:new THREE.Box3(new THREE.Vector3(HOME.x-HOME.width/2,0,HOME.z-HOME.depth/2),new THREE.Vector3(HOME.x+HOME.width/2,5,HOME.z+HOME.depth/2))}]
   targets.push({id:'veiculos',view:'vadico',box:new THREE.Box3(new THREE.Vector3(PLANTA_SHOPPING.vadico.minX,0,PLANTA_SHOPPING.vadico.minZ),new THREE.Vector3(PLANTA_SHOPPING.vadico.maxX,18,PLANTA_SHOPPING.vadico.patio.maxZ))})
   targets.push({id:'loja',view:'loja',box:new THREE.Box3(new THREE.Vector3(Math.min(...shop.footprint.map(p=>p.x)),.16,Math.min(...shop.footprint.map(p=>p.z))),new THREE.Vector3(Math.max(...shop.footprint.map(p=>p.x)),8,Math.max(...shop.footprint.map(p=>p.z))))})
   if(museumEnabled){const b=LOTE_MUSEU_CLUBE.building;targets.push({id:'museu',view:'museu-clube',box:new THREE.Box3(new THREE.Vector3(b.minX,0,b.minZ),new THREE.Vector3(b.maxX,8,b.maxZ))})}
   if(clubName)targets.push({id:'agencia',view:'agencia-clube',box:new THREE.Box3(new THREE.Vector3(a.building.minX,.16,a.building.minZ),new THREE.Vector3(a.building.maxX,a.height+3,a.building.maxZ))})
   targets.push({id:'arena',view:'arena-online',box:new THREE.Box3(new THREE.Vector3(ARENA.building.minX,0,ARENA.building.minZ),new THREE.Vector3(ARENA.building.maxX,ARENA.height,ARENA.building.maxZ))})
   // 🏢 03/11: tocar no prédio de um patrocinador abre o cartão dele (logo, texto, link)
   const sponsorTargets=[...(DSOUZA_NO_MAPA?['dsouza','tidex','oittolabs','gecg'] as const:['tidex','oittolabs','gecg'] as const).map(id=>{const l=LOTES_PATROCINADORES_CIDADE[id];return{id,view:id as VistaComplexo,box:new THREE.Box3(new THREE.Vector3(l.x-l.width/2,0,l.z-l.depth/2),new THREE.Vector3(l.x+l.width/2,l.height+2,l.z+l.depth/2))}}),
    // 🛍️ 05/11: tocar no Shopping abre o cartão com as lojinhas
    {id:'shopping',view:'shopping' as VistaComplexo,box:new THREE.Box3(new THREE.Vector3(PLANTA_SHOPPING.building.minX,0,PLANTA_SHOPPING.building.minZ),new THREE.Vector3(PLANTA_SHOPPING.building.maxX,PLANTA_SHOPPING.height+4,PLANTA_SHOPPING.building.maxZ))}]
   const sponsorHit=sponsorTargets.flatMap(t=>{const p=ray.ray.intersectBox(t.box,new THREE.Vector3());return p?[{...t,d:ray.ray.origin.distanceTo(p)}]:[]}).sort((a,b)=>a.d-b.d)[0]
   // 💙 05/11: tocar na Casa Luca (prédio ou pátio) abre o cartão dela
   const lucaHit=casaLuca?(()=>{const ds=AREAS_CASA_LUCA.flatMap(a=>{const p=ray.ray.intersectBox(new THREE.Box3(new THREE.Vector3(a.minX,-.3,a.minZ),new THREE.Vector3(a.maxX,a.top,a.maxZ)),new THREE.Vector3());return p?[ray.ray.origin.distanceTo(p)]:[]});return ds.length?Math.min(...ds):undefined})():undefined // 💙 06/11: qualquer parte do complexo
   if(lucaHit!==undefined&&(!sponsorHit||lucaHit<sponsorHit.d)){const near=targets.flatMap(t=>{const p=ray.ray.intersectBox(t.box,new THREE.Vector3());return p?[ray.ray.origin.distanceTo(p)]:[]});if(near.every(d=>lucaHit<d)){userExploring.current=true;openPlace('casa-luca');return}}
   const hits=targets.flatMap(t=>{const p=ray.ray.intersectBox(t.box,new THREE.Vector3());return p?[{...t,d:ray.ray.origin.distanceTo(p)}]:[]}).sort((a,b)=>a.d-b.d),hit=hits[0]
   if(!hit||sponsorHit&&sponsorHit.d<hit.d){if(sponsorHit){userExploring.current=true;openPlace(sponsorHit.view)}return}
   const blocker=ray.intersectObjects([surround.root,architecture.root],true).find(i=>i.object.visible&&(!('material'in i.object)||(Array.isArray(i.object.material)?i.object.material:[i.object.material]).some(m=>m.visible&&m.opacity>0)))
   if(blocker&&blocker.distance<hit.d-.75)return
   userExploring.current=true;openPlace(hit.view) // 🚗 a Vadico abre primeiro o cartão (site + comprar carros)
  }
  const acordaRoda=()=>{toqueNoMapa();vivoAte=performance.now()+VIVO_MS;resume()};renderer.domElement.addEventListener('wheel',acordaRoda,{passive:true});renderer.domElement.addEventListener('pointerdown',clubPointerDown);renderer.domElement.addEventListener('pointerup',clubPointerUp)
  const observer=new ResizeObserver(resize);observer.observe(el)
  const visibility=new IntersectionObserver(entries=>{visible=entries[0]?.isIntersecting===true;resume()});visibility.observe(el)
  const panelObserver=new MutationObserver(resume);panelObserver.observe(document.body,{attributes:true,attributeFilter:['class']})
  document.addEventListener('visibilitychange',resume)
  reduced.addEventListener('change',resume)
  const lost=(event:Event)=>{event.preventDefault();contextLost=true;cancelAnimationFrame(raf);setLoaded(false);renderer.domElement.tabIndex=-1;api.current=null;ready.current?.(null);setError(getLang()==='en'?'The 3D view was interrupted. Reopen it to try again.':'A vista 3D foi interrompida. Reabra para tentar novamente.');unavailable.current?.()};renderer.domElement.addEventListener('webglcontextlost',lost)
  // ⚡ 25/10 (Diego: *"senti que tá travando"*): o 1º desenho compilava ~30–40 programas da placa de vídeo de uma vez, travando a
  // tela uns segundos (medido: 2,5 s no PC, 4× isso no celular). Agora a compilação corre em paralelo na placa (`compileAsync`,
  // quando o aparelho suporta) e o mapa aparece quando ela termina — mesmos materiais, mesma qualidade, só sem congelar a página.
  // Até lá, o laço não desenha (o "carregando seu estádio…" continua na tela).
  // ⚙️ demorou demais pra abrir (mundo + placa de vídeo)? da próxima vez — e já agora — vai no Leve
  const vigiaAbrir=window.setTimeout(()=>{if(!disposed&&!contextLost&&compilando)caiPraLeve.current()},ABRIR_LENTO_MS)
  const primeiroDesenho=()=>{if(disposed||contextLost)return;renderer.domElement.tabIndex=isWindow?-1:0;if(restoredTrip&&retainedTrip?.follow)view('passeio-carro',false);window.clearTimeout(vigiaAbrir);if(performance.now()-abriuEm>ABRIR_LENTO_MS)caiPraLeve.current();compilando=false;resize();if(cenaPedidaRef.current)view(cenaPedidaRef.current as VistaComplexo,false);const savedWalk=walkResume.current;walkResume.current=null;if(savedWalk?.key===walkKey){walkRestoring=true;walkReturn.current=savedWalk.returnView;const restored=fan.restaurar(savedWalk.walk);if(restored){camera.position.fromArray(savedWalk.camera.position);controls.target.fromArray(savedWalk.camera.target);camera.fov=savedWalk.camera.fov;camera.updateProjectionMatrix()}else walkReturn.current=null;walkRestoring=false}startupReadyMs=performance.now()-abriuEm;builtKey.current=saveKey;setLoaded(true);ready.current?.(api.current);resume()}
  if(gl.getExtension('KHR_parallel_shader_compile')){compilando=true;renderer.compileAsync(scene,camera).then(primeiroDesenho,primeiroDesenho)}
  else primeiroDesenho()
  // Start artwork downloads after the synchronous world/probe construction.
  // Otherwise its loading timeout can expire while the initial 3D render is
  // still blocking the main thread on a slow device.
  if(!managementEnabled||isOffice)presidentBody.update(presidentRef.current,walletRef.current)
  limpar=()=>{walkResume.current=fan.ativo()?{key:walkKey,walk:fan.snapshot(),camera:{position:camera.position.toArray(),target:controls.target.toArray(),fov:camera.fov,mode,navigation:navigation.inspect().mode},returnView:walkReturn.current}:compilando?walkResume.current:null;const snapshot=deliveries.snapshotTrip();tripResume.current=snapshot?{key:citySaveKey,snapshot,follow:followDrive}:null;disposed=true;cenaPartida.dispose();matchBackdrop.geometry.dispose();matchBackdrop.material.dispose();matchBackdrop.removeFromParent();window.clearTimeout(vigiaAbrir);cancelAnimationFrame(raf);if(avatarFrame!==undefined)cancelAnimationFrame(avatarFrame);retryPresident.current=()=>{};api.current=null;ready.current?.(null);wake.current=()=>{};refreshPopulation.current=()=>{};refreshFurniture.current=()=>{};refreshJourney.current=()=>{};observer.disconnect();visibility.disconnect();panelObserver.disconnect();document.removeEventListener('visibilitychange',resume);reduced.removeEventListener('change',resume);fixedCameraZoom.dispose();navigation.dispose();renderer.domElement.removeEventListener('wheel',acordaRoda);renderer.domElement.removeEventListener('pointerdown',clubPointerDown);renderer.domElement.removeEventListener('pointerup',clubPointerUp);renderer.domElement.removeEventListener('keydown',homeKey);controls.dispose();renderer.domElement.removeEventListener('webglcontextlost',lost);lighting.dispose();residents.dispose();commerce.dispose();deliveries.dispose();sponsorLife.dispose();localLife.dispose();casaLuca?.dispose();pubLife.dispose();cidade.dispose();tradicoes.dispose();stadiumAccess.dispose();stadiumStaff.dispose();stadiumPreparation.dispose();stadiumListener.dispose();offSound();teamArrival.dispose();matchday.dispose();finalDay.dispose();circulationActors?.dispose();transportActors?.dispose();visits.forEach(visit=>visit.dispose());fan.dispose();fanRef.current=null;efeitosMapa.dispose();presidentBody.dispose();collection.dispose();furniture.dispose();crowdDeparture?.dispose();releaseCrowdMaterials();crowd.dispose();bandeiroes.dispose();game.dispose();seatLod.dispose();releaseArchitectureMaterials();architecture.dispose();museum?.dispose();refreshMuseum.current=()=>{};surround.dispose();reflection.dispose();roomLights.forEach(lamp=>{lamp.shadow.map?.dispose();lamp.dispose()});sun.shadow.map?.dispose();renderer.dispose();renderer.forceContextLoss();renderer.domElement.remove()}
  })()
  return()=>{cancelado=true;limpar()}
 },[saveKey,citySaveKey,clubName,managementEnabled,museumEnabled,isWindow,isOffice,matchPresentation,nivel])
 // ⚡ 04/11 (medido: a gente andando era montada 3× ao abrir): só remonta quando o estado MUDOU de verdade depois da abertura
 useEffect(()=>{if(popAplicado.current===populationKey)return;popAplicado.current=populationKey;refreshPopulation.current()},[populationKey])
 useEffect(()=>{refreshMuseum.current()},[museumStage])
 useEffect(()=>{refreshFurniture.current()},[walletKey,presidentKey,JSON.stringify(garage??null)])
 useEffect(()=>{if(jornadaAplicada.current===journeyKey)return;jornadaAplicada.current=journeyKey;refreshJourney.current()},[journeyKey])
 // Initial match presentation can focus the field, but a user already exploring
 // the neighbourhood keeps that camera while the same match starts underneath.
 // (jogo fora troca o estádio e o mundo se refaz: espera o mundo NOVO ficar pronto pra levar a câmera)
 const matchStarted=useRef<string|null>(null),builtKey=useRef(''),matchId=match&&!match.finished?match.context.id:null
 useEffect(()=>{const k=matchId+'|'+saveKey;if(!loaded||isWindow||isOffice||!matchId||builtKey.current!==saveKey||matchStarted.current===k)return;matchStarted.current=k;if(!userExploring.current)api.current?.view('field')},[loaded,matchId,isWindow,isOffice,saveKey])
 const go=(destination:VistaComplexo)=>{cenaPedidaRef.current=String(destination).startsWith('cena:')?String(destination):null;userExploring.current=true;if(destination==='original')api.current?.resetView();else if(lugarComCartao(destination))api.current?.openPlace(destination);else api.current?.view(destination);root.current?.querySelector('canvas')?.focus({preventScroll:true});setPlacesOpen(false)}
 const goRef=useRef(go);goRef.current=go
 useLayoutEffect(()=>{const atende=()=>{if(!api.current)return;const v=tiraVistaPedida();if(v){cenaPedidaRef.current=v.startsWith('cena:')?v:null;if(matchCamera!=='free')api.current.setMatchCamera('free');setTimeout(()=>goRef.current(v as VistaComplexo),matchCamera!=='free'?120:0)}};atende();return assinaVistaPedida(atende)},[loaded]) // eslint-disable-line react-hooks/exhaustive-deps -- 📍 o lugar que a Central pediu (cena do bairro)
 // 🕐 feira, padaria, praça e espetinho só têm movimento em certo dia/hora: o menu lê a MESMA vida do bairro que o 3D desenha
 // (contextoBairroDoMapa → vidaDoBairro). Fora do horário o lugar aparece travado, dizendo quando funciona.
 const contextoBairro=contextoBairroDoMapa(cidadeViva,journey,match),vidaBairro=vidaDoBairro(contextoBairro),culturaBairro=culturaDoBairro(contextoBairro)
 const lugarDeHorario=(id:LugarDeHorario,rotulo:string)=>lugarDoBairroAberto(id,vidaBairro)
  ?<button key={id} type="button" onClick={()=>go(id)}>{rotulo}</button>
  :<button key={id} type="button" className="pc3-place-off" disabled aria-describedby={`${uiId}-h-${id}`}><span>{rotulo}</span><small id={`${uiId}-h-${id}`}>{t(...HORARIO_LUGAR_BAIRRO[id])}</small></button>
 const temPartida=!!match&&!match.finished // ▶ "Ver partida" só existe com jogo rolando (ou o replay salvo tocando)
 const verDiag=diagnosticoLigado()||/[?&]nitidez=[123]\b/.test(location.search) // 🔬 no teste de nitidez o mostrador aparece (quadros/s + nitidez)
 const cartaoAberto=loaded&&cartaoFechado!==selectedView&&(browsingPlace||ehPatrocinadorCidade(selectedView)||selectedView==='shopping'||managementEnabled&&['gestao-clube','casa-luca','arena-online','casa-usuario','loja','museu-clube','agencia-clube'].includes(selectedView))
 const dismissPlace=()=>{api.current?.closePlace();setPlacesOpen(false)}
 const genericPlaceCard=browsingPlace&&cartaoAberto&&lugarComCartao(selectedView)&&!ehPatrocinadorCidade(selectedView)&&!['shopping','casa-luca','gestao-clube','arena-online','casa-usuario','loja','museu-clube','agencia-clube'].includes(selectedView)
 return <section ref={section} className={`pc3-review${isOffice?' pc3-office':''}${isWindow?' pc3-window':''}${expanded?' pc3-expanded':''}`} data-map-ready={loaded} data-map-view={selectedView} data-expanded={expanded} data-presentation={presentation} data-match-intro={opening} data-field-only={fieldOnly} data-watching-match={!!match&&matchCamera!=='free'} data-camera-mode={matchCamera} data-card-open={cartaoAberto}
  role={expanded?'dialog':undefined} aria-modal={expanded?true:undefined} aria-label={isOffice?t('Sala da Presidência','President\'s office'):(bbUI?t('Mapa da arena','Arena map'):t('Mapa do estádio','Stadium map'))} onKeyDown={event=>{
   if(event.key==='Escape'){
    if(placesOpen){setPlacesOpen(false);placesButton.current?.focus();event.preventDefault();event.stopPropagation()}
    else if(expanded){setExpanded(false);event.preventDefault();event.stopPropagation()}
   }
   if(expanded&&event.key==='Tab'){
    const elements=Array.from(section.current?.querySelectorAll<HTMLElement>('button:not(:disabled),select:not(:disabled),canvas[tabindex="0"]')??[]).filter(node=>node.getClientRects().length)
    const first=elements[0],last=elements.at(-1)
    if(event.shiftKey&&document.activeElement===first){event.preventDefault();last?.focus()}
    else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first?.focus()}
   }
  }}>
  <div className="pc3-stage">
   {opening&&<p className="pc3-intro-status" role="status">{t('Apresentação do estádio…','Stadium presentation…')}</p>}
   {loaded&&replayOn&&<div className="pc3-replay" aria-live="polite">🔁 REPLAY</div>}
   <div ref={root} className="pc3-viewport" data-complexo-3d="true" aria-busy={!loaded} onPointerDown={()=>{setPlacesOpen(false);setCartaoFechado(selectedView)}}>
    {!isWindow&&!isOffice&&managementEnabled&&loaded&&['original','region'].includes(selectedView)&&<div ref={poiLabels} className="cr3-map-labels" aria-label={t('Destinos do mapa','Map destinations')}>{([['gestao-clube',t('Gestão','Management')],['loja',t('Loja','Store')],...(museumEnabled?[['museu-clube',t('Museu','Museum')]]:[]),['agencia-clube',t('Agência','Agency')],['shopping','Shopping'],['casa-luca','Casa Luca'],['casa-usuario',t('Minha casa','My house')]] as [VistaComplexo,string][]).map(([id,label])=><button key={id} type="button" data-poi={id} hidden onClick={e=>{e.stopPropagation();go(id)}}><span>{label}</span></button>)}</div>}
    {!loaded&&!error&&<MapaPreparando etapa={loadingStage}/>}
    {error&&<p className="pc3-error" role="alert">{error}</p>}
   </div>
   {loaded&&selectedView==='gecg-futebol'&&<nav className="cr3-map-partners" aria-label="Grêmio Esportivo Campo Grande"><button type="button" onClick={()=>go('gecg')}>← Grêmio Campo Grande</button></nav>}
   {loaded&&fanZoneOk&&!isWindow&&!isOffice&&<FanZoneHud somenteEstadio={fieldOnly} fase={fzFase} cadeiras={fzCadeiras} escolhida={fzEscolhida} fan={fanRef.current}/>}
   {!isWindow&&loaded&&(presidentStatus==='loading'||presidentStatus==='error')&&<div className="pc3-avatar-status" role={presidentStatus==='error'?'alert':'status'}>
    {presidentStatus==='loading'?t('Carregando seu personagem…','Loading your character…'):<>{t('O visual não carregou. Suas escolhas foram mantidas.','The look did not load. Your choices were kept.')}<button type="button" onClick={()=>retryPresident.current()}>{t('Tentar novamente','Try again')}</button></>}
   </div>}
   {!isWindow&&<><div className="pc3-hud pc3-topbar">
    <div className="pc3-primary">
     {passeando?<button type="button" style={{background:'#FFC400'}} onClick={()=>fanRef.current?.desligar()}>{t('✕ Sair do passeio','✕ Exit walk')}</button>:<>
     {isOffice?<><button type="button" disabled={!loaded} aria-pressed={selectedView==='room'} onClick={()=>go('room')}>{t('Minha sala','My office')}</button><button type="button" disabled={!loaded} aria-pressed={selectedView==='office'} onClick={()=>go('office')}>{t('Janela','Window')}</button><button type="button" disabled={!loaded} aria-pressed={selectedView==='president'} onClick={()=>go('president')}>{t('Presidente','President')}</button><button type="button" disabled={!loaded} onClick={()=>go('shelf')}>{t('Estante','Shelf')}</button></>:<>
     <button type="button" disabled={!loaded} className="pc3-reset-camera" aria-label={t('Voltar à visão inicial do mapa','Return to the initial map view')} title={t('Restaurar posição, zoom e rotação do mapa','Restore map position, zoom and rotation')} onClick={()=>go(fieldOnly?'field':'original')}>{fieldOnly?t('Ver partida','Watch match'):t('Visão inicial','Initial view')}</button>
     {(matchCamera==='free'||matchPresentation==='2d')&&(matchPresentation!=='2d'||temPartida||matchCamera==='field2d')&&<button type="button" disabled={!loaded} aria-pressed={matchPresentation==='2d'?matchCamera==='field2d':selectedView==='field'} onClick={()=>go('field')}>{matchPresentation==='2d'?t('Ver partida','Watch match'):(bbUI?t('Ver quadra','See court'):t('Ver campo','See pitch'))}</button>}
     {!fieldOnly&&matchCamera==='free'&&<button ref={placesButton} type="button" disabled={!loaded} aria-expanded={placesOpen} aria-controls={`${uiId}-places`} onClick={()=>setPlacesOpen(value=>!value)}>{t('Locais ','Places ')}<span aria-hidden="true">⌄</span></button>}
     {fanZoneOk&&!isOffice&&<button type="button" disabled={!loaded||!fanRef.current} onClick={()=>{setPlacesOpen(false);fanRef.current?.ligar();setSeatUnavailable(fanRef.current?.fase()==='fora')}}>{t('🚶 Passear','🚶 Walk')}</button>}
     {match&&matchCamera!=='free'&&matchPresentation!=='2d'&&<label className="pc3-camera-choice" htmlFor={`${uiId}-camera`}><span className="pc3-camera-title">{t('Câmera','Camera')}</span>
      <select id={`${uiId}-camera`} aria-label={t('Câmera da partida','Match camera')} disabled={!loaded} value={matchCamera} onChange={event=>{api.current?.setMatchCamera(event.currentTarget.value as CameraPartidaContinua);setPlacesOpen(false)}}>
       {CAMERAS_PARTIDA.filter(option=>!fieldOnly||option.value!=='free').map(option=><option key={option.value} value={option.value}>{t(...option.label)}</option>)}
      </select>
     </label>}</>}</>}
    </div>
    <button ref={expandButton} className="pc3-expand" type="button" aria-label={isOffice?(expanded?t('Fechar sala ampliada','Close enlarged office'):t('Ampliar sala','Enlarge office')):(expanded?t('Fechar mapa ampliado','Close enlarged map'):t('Ampliar mapa','Enlarge map'))} title={isOffice?(expanded?t('Fechar sala ampliada','Close enlarged office'):t('Ampliar sala','Enlarge office')):(expanded?t('Fechar mapa ampliado','Close enlarged map'):t('Ampliar mapa','Enlarge map'))} onClick={toggleExpanded}>
     <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">{expanded?<path d="m6 6 12 12M18 6 6 18"/>:<path d="M9 3H3v6m12-6h6v6M3 15v6h6m12-6v6h-6"/>}</svg>
    </button>
   </div>
   {loaded&&caiuProLeve&&!isWindow&&!placesOpen&&<div style={{position:'absolute',top:62,left:'50%',transform:'translateX(-50%)',zIndex:4,pointerEvents:'auto'}}><div role="status" style={{background:'#0C0C0C',color:'#fff',border:'2px solid #FFC400',borderRadius:10,padding:'5px 8px',fontSize:11.5,fontWeight:800,maxWidth:260,display:'flex',gap:6,alignItems:'flex-start'}}><span>{t('⚡ O mapa estava travando neste aparelho — passamos pro Leve. Dá pra trocar aqui embaixo.','⚡ The map was lagging on this device — switched to Light. You can change it below.')}</span><button type="button" aria-label={t('Fechar','Close')} onClick={()=>setCaiuProLeve(false)} style={{all:'unset',cursor:'pointer',color:'#FFC400',fontWeight:900}}>✕</button></div></div>}
   {loaded&&placesOpen&&!isOffice&&!fieldOnly&&<div className="pc3-places pc3-places-organized" id={`${uiId}-places`} aria-label={t('Locais do mapa','Map places')}>
     <details name={`${uiId}-places-group`}><summary>{t('Meu clube','My club')}</summary>
      {managementEnabled&&<><button type="button" onClick={()=>go('gestao-clube')}>{t('Gestão · finanças e contratos','Management · finances and contracts')}</button><button type="button" onClick={()=>go('agencia-clube')}>{nomeAgenciaClube(clubName??'do Clube')}</button><button type="button" onClick={()=>go('loja')}>{currentCityState.extras.loja?t('Loja da torcida','Supporters’ store'):t('Terreno da loja · ver requisitos','Store plot · requirements')}</button>{museumEnabled&&<button type="button" onClick={()=>go('museu-clube')}>{t('Museu do clube','Club museum')} · {museumStage}/4</button>}<button type="button" onClick={()=>clubActionRef.current?.('estrutura')}>{t('Estrutura e obras','Facilities and construction')}</button></>}
<details className="pc3-stadium-places"><summary>{(bbUI?t('Passear na arena','Explore the arena'):t('Passear no estádio','Explore the stadium'))}</summary>{hasSeatView&&<button type="button" onClick={()=>go('stands')}>{t('Arquibancada','Stands')}</button>}
    <button type="button" onClick={()=>go(fora?'away-entrance':'entrance')}>{t('Torcida do meu clube','My club\'s fans')}</button>
    <button type="button" onClick={()=>go(fora?'entrance':'away-entrance')}>{t('Torcida visitante','Away fans')}</button>
    {visitable.home&&<button type="button" aria-pressed={following==='home'} onClick={()=>go('follow-home')}>{t('Acompanhar torcida da casa','Follow home fans')}</button>}
    {visitable.away&&<button type="button" aria-pressed={following==='away'} onClick={()=>go('follow-away')}>{t('Acompanhar visitantes','Follow away fans')}</button>}
    {hasBox&&!managementEnabled&&<><button type="button" onClick={()=>go('office')}>{t('Vista do camarote','Box view')}</button></>}
    {journey?.hosting&&journey.phase!=='idle'&&<button type="button" onClick={()=>go('matchday')}>{t('Dia de jogo · torcida e barracas','Match day · fans and stalls')}</button>}
    <button type="button" onClick={()=>go('technical-area')}>{t('Banco e área técnica','Bench and technical area')}</button>
    <button type="button" aria-pressed={stadiumSound} onClick={()=>{if(!stadiumSound)setMuted(false);setStadiumSound(v=>!v)}}>{stadiumSound?t('Desligar som do mapa','Turn off map sound'):t('Som do mapa','Map sound')}</button>
    </details>     </details>
     {managementEnabled&&<details name={`${uiId}-places-group`}><summary>{t('Minha vida','My life')}</summary><button type="button" onClick={()=>go('casa-usuario')}>{t('Minha casa e garagem','My house and garage')}</button><button type="button" onClick={()=>go('casa-luca')}>💙 Casa Luca</button></details>}
     <details name={`${uiId}-places-group`}><summary>{t('Compras','Shopping')}</summary><button type="button" onClick={()=>go('shopping')}>Shopping Legends · R$</button><button type="button" onClick={()=>go('vadico')}>Vadico Veículos</button></details>
     <details name={`${uiId}-places-group`}><summary>{t('Patrocinadores','Sponsors')}</summary><button type="button" onClick={()=>go('patrocinadores')}>{t('Todos os patrocinadores','All sponsors')}</button>{(DSOUZA_NO_MAPA?['dsouza','tidex','oittolabs','gecg'] as const:['tidex','oittolabs','gecg'] as const).map(id=><button type="button" key={id} onClick={()=>go(id)}>{LOTES_PATROCINADORES_CIDADE[id].label}</button>)}</details>
     <details name={`${uiId}-places-group`}><summary>{t('Bairro e comunidade','Neighbourhood and community')}</summary>{managementEnabled&&<button type="button" onClick={()=>go('arena-online')}>{t('Arena Legends · salas abertas','Arena Legends · open rooms')}</button>}
{circulation&&<button type="button" onClick={()=>go('city-street')}>{t('Pessoas e trânsito','People and traffic')}</button>}
    {journey?.hosting&&journey.phase!=='idle'&&<><button type="button" onClick={()=>go('coach-arrival')}>{t('Ônibus e desembarque','Bus and drop-off')}</button><button type="button" onClick={()=>go('coach-door')}>{t('Porta do ônibus · atletas','Bus door · players')}</button><button type="button" onClick={()=>go('team-entrance')}>{t('Serviço e delegações','Service and squads')}</button><button type="button" onClick={()=>go('team-field')}>{(bbUI?t('Entrada das equipes na quadra','Teams walking out'):t('Entrada das equipes no campo','Teams walking out'))}</button></>}
    <button type="button" onClick={()=>go('boteco-oswaldo')}>Boteco do Oswaldo</button>
    <button type="button" onClick={()=>go('bar-esquina')}>Bar da Esquina</button>
    {previaMapa&&<><button type="button" onClick={()=>go('balada')}>{t('Balada','Nightclub')}</button>
    <button type="button" onClick={()=>go('clube-lazer')}>{t('Clube (piscina e futevôlei)','Club (pool and footvolley)')}</button></>}
    {lugarDeHorario('feira',t('Feira livre','Street market'))}<button type="button" onClick={()=>go('banca')}>{t('Banca de jornal','Newsstand')}</button><button type="button" onClick={()=>go('campinho')}>{(bbUI?t('Quadra do bairro','Street court'):t('Campinho de terra','Dirt pitch'))}</button>
    {([['pipas',t('Pipas na praça','Kites in the square'),culturaBairro.pipas,t('À tarde','Afternoons')],['pagode',t('Pagode no boteco','Music at the pub'),culturaBairro.pagode,t('Sábado e domingo à noite','Saturday and Sunday nights')],['festa-junina',t('Festa junina','June festival'),culturaBairro.junina,t('Em junho, à tarde e à noite','June afternoons and nights')]] as [VistaComplexo,string,boolean,string][]).map(([id,label,open,when])=><button key={id} type="button" disabled={!open} className={!open?'pc3-place-off':undefined} onClick={()=>go(id)}><span>{label}</span>{!open&&<small>{when}</small>}</button>)}
    {lugarDeHorario('padaria',t('Padaria','Bakery'))}{lugarDeHorario('praca-bairro',t('Praça (dominó e carrinhos)','Square (dominoes and carts)'))}{lugarDeHorario('espetinho',t('Espetinho e podrão','Skewers and burger trailer'))}
    {(['loja','hotel','chopp','praca'] as const).filter(id=>currentCityState.extras[id]&&(id!=='loja'||!managementEnabled)).map(id=><button key={id} type="button" onClick={()=>go(id)}>{{loja:t('Loja do clube','Club store'),hotel:t('Hotel','Hotel'),chopp:t('Choperia','Beer house'),praca:t('Praça','Square')}[id]}</button>)}
    {circulation&&<button type="button" onClick={()=>go('onibus')}>{t('Ponto de ônibus','Bus stop')}</button>}
    {currentCityState.extras.estacao&&<><button type="button" onClick={()=>go('estacao')}>{t('Estação e passarelas','Station and walkways')}</button><button type="button" onClick={()=>go('metro')}>{t('Metrô','Subway')}</button></>}
    {currentCityState.extras.estac&&<button type="button" onClick={()=>go('estacionamento')}>{t('Estacionamento','Parking')}</button>}
         </details>
     <details name={`${uiId}-places-group`}><summary>{t('Configurações','Settings')}</summary>
<div className="pc3-qualidade" style={{display:'flex',flexDirection:'column',gap:5,alignItems:'flex-start',padding:'4px 0 8px',borderBottom:'1px solid rgba(12,12,12,.15)',marginBottom:6}}><p style={{margin:0}}>{t('Qualidade do mapa','Map quality')}</p>

    <span role="group" aria-label={t('Qualidade do mapa','Map quality')} style={{display:'inline-flex',border:'2px solid #0C0C0C',borderRadius:9,overflow:'hidden',background:'#fffaf0',boxShadow:'2px 2px 0 #0C0C0C'}}>
     {NIVEIS_MAPA.map(n=><button key={n} type="button" aria-pressed={nivel===n} onClick={()=>{if(n===nivel)return;guardaNivelMapa(n);setCaiuProLeve(false);setNivel(n)}} style={{all:'unset',cursor:'pointer',padding:'4px 8px',fontFamily:'Oswald, "Arial Narrow", Arial, sans-serif',fontWeight:700,fontSize:12,textTransform:'uppercase',background:nivel===n?'#FFC400':'transparent',color:'#0C0C0C'}}>{n==='leve'?t('⚡ Leve','⚡ Light'):n==='padrao'?t('⚖️ Padrão','⚖️ Standard'):t('✨ Alta','✨ High')}</button>)}
    </span>
    {diag&&verDiag&&<span style={{background:'rgba(12,12,12,.78)',color:'#fff',borderRadius:7,padding:'2px 7px',fontSize:10.5,fontWeight:700,maxWidth:280}}>🖥️ {diag.gpu}{diag.fps!=null?<> · <b style={{color:diag.fps<15?'#E8503A':diag.fps<25?'#FFC400':'#7CE08E'}}>{diag.fps} {t('quadros/s','fps')}</b>{diag.pr?<> · {t('nitidez','sharpness')} {diag.pr}×</>:null}</>:null}</span>}
    {diag?.soft&&<span role="status" style={{background:'#C2452F',color:'#fff',border:'2px solid #0C0C0C',borderRadius:9,padding:'5px 8px',fontSize:11.5,fontWeight:800,maxWidth:280}}>{t('⚠️ O navegador está desenhando SEM a placa de vídeo — por isso fica pesado em qualquer qualidade. No Chrome: Configurações › Sistema › ligue "Usar aceleração de hardware" e reabra.','⚠️ The browser is drawing WITHOUT the graphics card — that is why it is slow at any quality. In Chrome: Settings › System › turn on "Use hardware acceleration" and reopen.')}</span>}
   </div>
    {circulation&&<button className="pc3-pause" type="button" aria-pressed={paused} onClick={()=>setPaused(value=>!value)}>{paused?t('Retomar passeio','Resume walk'):t('Pausar passeio','Pause walk')}</button>}
        </details>
    </div>}
   {managementEnabled&&!!error&&<div className="pc3-club-place"><strong>{t('Seu clube','Your club')}</strong><button type="button" onClick={()=>clubActionRef.current?.('presidencia')}>{t('Minha casa','My house')}</button><button type="button" onClick={()=>clubActionRef.current?.('financas')}>{t('Finanças','Finances')}</button><button type="button" onClick={()=>clubActionRef.current?.('loja')}>{t('Loja da torcida','Supporters’ store')}</button><button type="button" onClick={()=>clubActionRef.current?.('agencia')}>{t('Agência e patrocínios','Agency and sponsorships')}</button><button type="button" onClick={()=>clubActionRef.current?.('arena')}>{t('Consultar salas abertas','See open rooms')}</button></div>}
   {loaded&&ehPatrocinadorCidade(selectedView)&&cartaoFechado!==selectedView&&(()=>{const info=INFO_PATROCINADORES[selectedView],en=getLang()==='en';return <div className="pc3-club-place pc3-sponsor-card">
    <button type="button" className="pc3-card-x" aria-label={t('Fechar','Close')} onClick={dismissPlace}>✕</button>
    <span className="pc3-sponsor-logo" style={{background:info.logo.background}}><img src={info.logo.src} width={info.logo.width} height={info.logo.height} alt={info.nome}/></span>
    <strong>{info.nome}</strong>
    <p>{en?info.en:info.pt}</p>
    <a className="pc3-sponsor-link" href={info.link} target="_blank" rel="noopener noreferrer">{en?info.linkEn:info.linkPt}</a>
    {selectedView==='vadico'&&managementEnabled&&<button type="button" onClick={()=>clubActionRef.current?.('veiculos')}>{t('🚗 Comprar carros e motos','🚗 Buy cars and bikes')}</button>}
    {selectedView==='gecg'&&<button type="button" onClick={()=>go('gecg-futebol')}>{(bbUI?t('Ver o basquete de perto','Watch basketball up close'):t('Ver o futebol de perto','Watch football up close'))}</button>}
    <small>{t('Patrocinador do Leilão Legends','Leilão Legends sponsor')}</small>
   </div>})()}
   {/* 🛍️ SHOPPING DO CLUBE (05/11): cada lojinha abre a MESMA Loja da home, já rolada na parte dela */}
   {loaded&&selectedView==='shopping'&&cartaoFechado!=='shopping'&&<div className={`pc3-club-place pc3-shopping-card${shoppingOpen?' pc3-shopping-expanded':''}`}>
    <button type="button" className="pc3-card-x" aria-label={t('Fechar','Close')} onClick={dismissPlace}>✕</button>
    <strong>{t('Shopping Legends','Legends Mall')}</strong>
    <small>{t('Planos e itens da conta · compras com R$','Account plans and items · purchases with R$')}</small>
    <button type="button" aria-expanded={shoppingOpen} onClick={()=>setShoppingOpen(v=>!v)}>{shoppingOpen?t('Recolher categorias','Hide categories'):t('Explorar shopping','Explore shopping')}</button>
    {shoppingOpen&&<div className="pc3-shopping-lojas">{LOJINHAS_SHOPPING.map(l=><LojaButton key={l.id} ancora={l.ancora} naCarreira={managementEnabled} className="pc3-shopping-loja" style={{background:l.cor,color:l.tinta}}><b>{t(l.pt,l.en)}</b><small>{t(l.itensPt,l.itensEn)}</small></LojaButton>)}</div>}
   </div>}
   {/* 💙 05/11: cartão da Casa Luca — mesmo jeito do cartão de patrocinador (✕ ou toque fora fecha). NUNCA mostrar valor, total ou contagem de doações. */}
   {managementEnabled&&loaded&&selectedView==='casa-luca'&&cartaoFechado!=='casa-luca'&&<div className="pc3-club-place pc3-luca-card" role="dialog" aria-label="Casa Luca">
    <button type="button" className="pc3-card-x" aria-label={t('Fechar','Close')} onClick={dismissPlace}>✕</button>
    <strong>💙 CASA LUCA</strong>
    {/* ✍️ TEXTO PROVISÓRIO — o Diego vai revisar (05/11) */}
    <p>{t('O jogo nasceu por causa do meu filho, o Luca. Se quiser ajudar no tratamento dele, ajude aqui.','This game was born because of my son, Luca. If you would like to help with his treatment, you can help here.')}</p>
    {/* 💙 05/11: os valores do Pix já à vista — cada um abre a doação com o valor escolhido (casa-luca.tsx). Trava fechada = "em breve". */}
    <section className="pc3-luca-bloco" aria-label={t('Ajudar o Luca','Help Luca')}>
     <b className="pc3-luca-titulo">{t('💙 AJUDAR O LUCA','💙 HELP LUCA')}</b>
     <div className="pc3-luca-valores">
      {([5,10,20,'outro'] as const).map(v=><button key={v} type="button" className={v==='outro'?'pc3-luca-outro':undefined} onClick={()=>{ if(!abrirDoacaoLuca(v)) setLucaEmBreve(true) }}>{v==='outro'?t('Outro valor','Other amount'):`R$ ${v}`}</button>)}
     </div>
     <small>{t('100% vai pro tratamento do Luca · não dá nada no jogo','100% goes to Luca\'s treatment · gives nothing in the game')}</small>
    </section>
    <section className="pc3-luca-bloco pc3-luca-coracao" aria-label={t('Plano Coração','Heart Plan')}>
     <b className="pc3-luca-titulo">{t('💙 PLANO CORAÇÃO','💙 HEART PLAN')}</b>
     <p>{t('Metade do preço nos planos mensais pra quem é PcD ou pai/mãe de criança especial.','Half price on monthly plans for people with disabilities or parents of children with special needs.')}</p>
     <button type="button" onClick={()=>{ if(!abrirPlanoCoracao()) setLucaEmBreve(true) }}>{t('💙 QUERO O PLANO CORAÇÃO','💙 GET THE HEART PLAN')}</button>
    </section>
    {lucaEmBreve&&<p role="status" className="pc3-luca-breve">{t('Em breve! A forma de ajudar ainda está sendo preparada.','Coming soon! The way to help is still being set up.')}</p>}
    <MuralLuca noCartao />
   </div>}
   {genericPlaceCard&&<div className="pc3-club-place"><button type="button" className="pc3-card-x" aria-label={t('Fechar','Close')} onClick={dismissPlace}>✕</button><strong>{t(...nomeDoLugar(selectedView)!)}</strong></div>}
   {managementEnabled&&loaded&&['gestao-clube','arena-online','casa-usuario','loja','museu-clube','agencia-clube'].includes(selectedView)&&cartaoFechado!==selectedView&&<div className="pc3-club-place">
    <button type="button" className="pc3-card-x" aria-label={t('Fechar','Close')} onClick={dismissPlace}>✕</button>
    <strong>{selectedView==='gestao-clube'?t('Gestão do clube','Club management'):selectedView==='museu-clube'?t('Museu do clube','Club museum'):selectedView==='arena-online'?'Arena Legends':selectedView==='loja'?t('Loja da torcida','Supporters’ store'):selectedView==='agencia-clube'?nomeAgenciaClube(clubName??'do Clube'):selectedView==='vadico'?'Vadico Veículos':t('Minha casa','My house')}</strong>
    <button type="button" onClick={()=>clubActionRef.current?.(selectedView==='museu-clube'?'museu':selectedView==='gestao-clube'?'financas':selectedView==='arena-online'?'arena':selectedView==='loja'?(currentCityState.extras.loja?'loja':'estrutura'):selectedView==='agencia-clube'?'agencia':selectedView==='vadico'?'veiculos':'presidencia')}>{selectedView==='gestao-clube'?t('Finanças do clube','Club finances'):selectedView==='loja'&&!currentCityState.extras.loja?t('Ver obras e requisitos','View building requirements'):selectedView==='arena-online'?t('Consultar salas','See rooms'):t('Entrar','Enter')}</button>
    {selectedView==='gestao-clube'&&<button type="button" onClick={()=>clubActionRef.current?.('patrocinio')}>{t('Patrocínios e contratos','Sponsorships and contracts')}</button>}
    {selectedView==='casa-usuario'&&<div className="pc3-drive-home"><p>{t('Bairro residencial · do outro lado da avenida','Residential neighbourhood · across the avenue')}</p>
     {garageCars.length>0?<><label htmlFor={`${uiId}-drive-car`}>{t('Carro da garagem','Garage car')}</label><select id={`${uiId}-drive-car`} value={selectedCar} onChange={e=>setDriveCar(e.target.value)} disabled={!!driveState&&driveState.phase!=='home'}>{garageCars.map(id=><option key={id} value={id}>{carName(id)}</option>)}</select><button type="button" disabled={!selectedCar||!!driveState&&driveState.phase!=='home'} onClick={()=>startDrive('stadium')}>{(bbUI?t('Ir à arena de carro','Drive to the arena'):t('Ir ao estádio de carro','Drive to the stadium'))}</button></>:<p>{t('Seu carro aparecerá aqui depois da compra na Vadico.','Your car will appear here after purchasing it at Vadico.')}</p>}
     {driveError&&<p role="status">{driveError}</p>}
    </div>}

   </div>}
   {managementEnabled&&!isWindow&&!isOffice&&loaded&&driveState&&<div className="pc3-drive-status" aria-label={t('Passeio de carro','Car trip')}>
    <strong aria-live="polite">{driveState.phase==='going-stadium'?(bbUI?t('A caminho da arena','Driving to the arena'):t('A caminho do estádio','Driving to the stadium')):driveState.phase==='at-stadium'?(bbUI?t('Estacionado na arena','Parked at the arena'):t('Estacionado no estádio','Parked at the stadium')):driveState.phase==='going-home'?t('Voltando para casa','Returning home'):t('Você chegou em casa','You arrived home')}</strong>
    <span>{carName(driveState.id)}</span>
    {driveState.phase==='at-stadium'?<button type="button" onClick={()=>startDrive('home')}>{t('Voltar para casa de carro','Drive back home')}</button>:driveState.phase==='home'?<button type="button" onClick={()=>{setDriveState(null);go('casa-usuario')}}>{t('Ver minha casa','See my house')}</button>:<button type="button" onClick={()=>api.current?.followCar()}>{t('Acompanhar carro','Follow car')}</button>}
    {['going-stadium','going-home'].includes(driveState.phase)&&<button type="button" onClick={()=>setPaused(value=>!value)}>{paused?t('Continuar passeio','Resume trip'):t('Pausar passeio','Pause trip')}</button>}
    <button type="button" onClick={()=>go('original')}>{t('Explorar mapa','Explore map')}</button>
    {driveError&&<p role="status">{driveError}</p>}
   </div>}
   {diag&&verDiag&&<span style={{position:'absolute',left:8,bottom:1,zIndex:9,pointerEvents:'none',background:'rgba(12,12,12,.82)',color:'#fff',borderRadius:5,padding:'1px 5px',fontSize:8.5,fontWeight:700,maxWidth:'calc(100% - 16px)',whiteSpace:'nowrap',overflow:'hidden',textOverflow:'ellipsis',lineHeight:1.2}}>🖥️ {diag.gpu}{diag.soft?' · SEM PLACA':''} · {nivel}{diag.fps!=null?<> · <b style={{color:diag.fps<15?'#E8503A':diag.fps<25?'#FFC400':'#7CE08E'}}>{diag.fps} {t('quadros/s','fps')}</b>{diag.pr?<> · {t('nitidez','sharpness')} {diag.pr}×</>:null}</>:null}</span>}
   <div className="pc3-hud pc3-navigation" aria-label={t('Controles do mapa','Map controls')} style={passeando?{display:"none"}:undefined}>
    <button type="button" className="pc3-zoom" disabled={!loaded} aria-label={t('Aproximar','Zoom in')} title={t('Aproximar','Zoom in')} onClick={()=>api.current?.zoom(1)}>+</button>
    <button type="button" className="pc3-zoom" disabled={!loaded} aria-label={t('Afastar','Zoom out')} title={t('Afastar','Zoom out')} onClick={()=>api.current?.zoom(-1)}>−</button>
    {!fieldOnly&&<button type="button" disabled={!loaded} onClick={()=>go(isOffice?'room':'region')}>{isOffice?t('Ver sala','See office'):t('Ver cidade','View city')}</button>}
    {!fieldOnly&&<button type="button" disabled={!loaded||(matchCamera==='fixed'||matchCamera==='field2d')} aria-label={t('Girar','Rotate')} aria-pressed={navigationMode==='rotate'} title={t('Ativar ou desativar rotação ao arrastar','Turn rotate-on-drag on or off')} onClick={()=>api.current?.setNavigationMode(navigationMode==='pan'?'rotate':'pan')}>{t('Girar','Rotate')}</button>}
   </div>
      {hud&&!isWindow&&!isOffice&&loaded&&<div hidden={(passeando&&fzFase!=='sentado')||managementEnabled&&['passeio-carro','gestao-clube','casa-luca','arena-online','casa-usuario','vadico','loja','shopping','museu-clube','agencia-clube'].includes(selectedView)}>{hud}</div>}
   {seatUnavailable&&<p role="status" className="pc3-seat-status">{t('Não há assento disponível agora. Continue acompanhando pela transmissão.','No seat is available right now. Keep watching the broadcast.')}</p>}
   <p className="pc3-help" id={`${uiId}-help`} style={passeando?{display:"none"}:undefined}>{fieldOnly?<>{t('Foco na partida · ajuste o zoom dentro do campo.','Match focus · adjust the zoom within the pitch.')}</>:(matchCamera==='fixed'||matchCamera==='field2d')?<>{matchPresentation==='2d'?(bbUI?t('Jogo na arena.','Game at the arena.'):t('Campo 2D no estádio.','2D pitch in the stadium.')):t('Lateral fixa · acompanha a jogada.','Fixed side · follows the play.')} {t('Use +, − ou dois dedos para ajustar o zoom.','Use +, − or two fingers to zoom.')}</>:matchCamera!=='free'?<>{t('Câmera automática','Automatic camera')} · {(l=>l?t(...l):'')(CAMERAS_PARTIDA.find(option=>option.value===matchCamera)?.label)}. {t('Arraste para explorar o mapa.','Drag to explore the map.')}</>:<>{navigationMode==='rotate'?t('Arraste para girar.','Drag to rotate.'):t('Arraste para explorar.','Drag to explore.')} <span className="pc3-help-touch">{t('Use dois dedos para aproximar.','Use two fingers to zoom.')}</span><span className="pc3-help-mouse">{t('Use a roda para aproximar. Setas para mover.','Use the wheel to zoom. Arrows to move.')}</span></>}</p></>}
     </div>
 </section>
}
