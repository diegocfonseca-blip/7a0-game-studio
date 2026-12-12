import {createContext,useCallback,useContext,useEffect,useId,useMemo,useRef,useState,type ReactNode} from 'react'
import {CampeaoCinema,temaDoTitulo,type TemaCampeao} from './campeao-cinema'
import {createPortal} from 'react-dom'
import {useOnlineRoomPresentation as useOwnerPresentation} from './presentation-release'
import {tr} from './lang'
import {APOIO_PERKS,myApoioPerk} from './apoio'
import type {Tactic,EscState} from './types'
import logo from './img/logo-ll.webp'
import stadium from './img/online-estadio-v25.webp'
import quadra from './img/home-bidlegends-v01.webp' // 🏀 10/11: no basquete a festa do campeão é na arena
import {legendAvatar} from './legend-avatars'
import {ehBasquete,marcaNome,marcaFraseLance} from './marca'
import './owner-online-visual.css'
import './owner-waiting.css'
import './owner-contrast.css'
import { useFootballMatchPilot, useFootballMatchAdAccess, FootballMatchPilotView } from './football-match-pilot'
import {useFootballMatchNavigation,registerFootballChatDock} from './football-match-navigation'
import {FootballTacticsPanel} from './football-tactics-panel'
import {useEscTalvez} from './store'
import {useCenasSala} from './sport'
import {PresidenteDaConta,usePresidenteDe} from './presidente-avatar'
import {coresDoClube} from './cenas-sala'
import type {CompId} from './competicoes-visual'
import {footballPlanRoom,footballPlanQuick} from './football-live-tactics'

/** Local presentation only. Never serialized into EscState or a room payload. */
export function ownerOnlineScope(state:{sport?:string;careerOnline?:boolean;careerIntent?:boolean;co2?:unknown;screen?:string}){
 return !state.careerOnline&&!state.careerIntent&&!state.co2&&!!state.screen&&['setup','lobby','streamIntro','auction','monte','cerimonia','convocacao','season','liberta','champions','draft','end'].includes(state.screen)
}
export function useOwnerOnlineVisual(state:Parameters<typeof ownerOnlineScope>[0]){const owner=useOwnerPresentation();return owner&&ownerOnlineScope(state)}

type Slot='view'|'kings'|'tactic'|'controls'|'ad'|'tabs'|'lineup'|'summary'|'rivals'|'next-rival'|'leaders'|'rival-preview'|'room'|'wait-heading'|'wait-people'|'wait-invite'|'wait-rules'|'wait-themes'|'wait-banter'|'wait-start'
type Targets=Partial<Record<Slot,HTMLDivElement|null>>
type OwnerState=Pick<EscState,'managers'|'youIdx'|'quickCopa'|'onlineMode'>&{roomId?:string;nbaSala?:EscState['nbaSala'];sport?:string;screen?:string;careerOnline?:boolean;careerIntent?:boolean;co2?:unknown;pokeLiga?:unknown;isHost?:boolean;copaSala?:boolean;dinastia?:boolean}
type Layout={accountName?:string;state?:OwnerState;enabled:boolean;pilot:boolean;pilotAvailable:boolean;matchAd:ReactNode;togglePilot:()=>void;primary:string|null;claim:(id:string)=>void;release:(id:string)=>void;target:(slot:Slot,node:HTMLDivElement|null)=>void;targets:Targets}
const noop=()=>{}
const Context=createContext<Layout>({enabled:false,pilot:false,pilotAvailable:false,matchAd:null,togglePilot:noop,primary:null,claim:noop,release:noop,target:noop,targets:{}})
/** A cup overlay owns its presentation slots; the league beneath retains its own targets. */
function useMatchTargets(){
 const [primary,setPrimary]=useState<string|null>(null),[targets,setTargets]=useState<Targets>({})
 const claim=useCallback((id:string)=>setPrimary(old=>old??id),[])
 const release=useCallback((id:string)=>setPrimary(old=>old===id?null:old),[])
 const target=useCallback((slot:Slot,node:HTMLDivElement|null)=>setTargets(old=>old[slot]===node?old:{...old,[slot]:node}),[])
 return {primary,claim,release,target,targets}
}
export function OwnerMatchScope({children}:{children:ReactNode}){
 const parent=useContext(Context),targets=useMatchTargets()
 return <Context.Provider value={{...parent,...targets}}>{children}</Context.Provider>
}
export function OwnerOnlineProvider({enabled,state,accountName,children,matchAd}:{enabled:boolean;state:OwnerState;accountName?:string;children:ReactNode;matchAd?:ReactNode}){
 const pilot=useFootballMatchPilot(enabled?state:{})
 const adAccess=useFootballMatchAdAccess(enabled?state:{})
 const {primary,claim,release,target,targets}=useMatchTargets()
 const value=useMemo(()=>({accountName,state,enabled,pilot:pilot.enabled,pilotAvailable:pilot.available,matchAd:adAccess?matchAd:null,togglePilot:pilot.toggle,primary,claim,release,target,targets}),[accountName,state,enabled,pilot.enabled,pilot.available,adAccess,matchAd,pilot.toggle,primary,claim,release,target,targets])
 return <Context.Provider value={value}>{children}</Context.Provider>
}
export function useOwnerLayout(){return useContext(Context).enabled}
export function useOwnerFootballPilot(){return useContext(Context).pilot}
export function useOwnerFootballAvailable(){return useContext(Context).pilotAvailable}
export function useOwnerState(){return useContext(Context).state}
export function useOwnerMatchAd(){return !!useContext(Context).matchAd}
export function FootballChatTarget(){
 const {pilot,state}=useContext(Context),room=state?.roomId??''
 const cleanup=useRef<(()=>void)|undefined>(undefined)
 const ref=useCallback((node:HTMLDivElement|null)=>{cleanup.current?.();cleanup.current=pilot&&node?registerFootballChatDock(room,node):undefined},[room,pilot])
 return pilot?<div className="fp-chat-target" ref={ref}/>:null
}
export function FootballSidebarTarget({name}:{name:'leaders'|'rival-preview'}){
 const ctx=useContext(Context)
 const ref=useCallback((node:HTMLDivElement|null)=>ctx.target(name,node),[ctx.target,name])
 return ctx.pilot?<div className="fp-sidebar-extra-target" ref={ref}/>:null
}
/** Keep the navigation targets available before kickoff as well. */
export function FootballMatchPlaceholder({children}:{children:ReactNode}){
 const pilot=useOwnerFootballPilot()
 return pilot?<OwnerPrimary label={tr('SEU JOGO','YOUR MATCH')}>{children}</OwnerPrimary>:<>{children}</>
}
export function OwnerSlot({name,children}:{name:Slot;children:ReactNode}){
 const ctx=useContext(Context),target=ctx.targets[name]
 // Sidebar-only slots must never fall back into the page flow on phones.
 if((name==='leaders'||name==='rival-preview')&&(!ctx.pilot||!target))return null
 const content=ctx.pilot&&name==='view'?<FootballMatchPilotView>{children}</FootballMatchPilotView>:children
 return ctx.enabled&&target?createPortal(content,target):<>{content}</>
}

/** Moves the existing waiting-room controls, retaining their handlers and permissions. */
function WaitingTarget({name}:{name:Slot}) {
 const ctx=useContext(Context)
 const ref=useCallback((node:HTMLDivElement|null)=>ctx.target(name,node),[ctx.target,name])
 return <div className={`ow-target ow-${name}`} ref={ref}/>
}
/** 💬 28/11 (print do Diego, sala do "História do Futebol"): no computador o chat da sala de espera abria FLUTUANDO por cima da coluna
 * das regras. Agora ele mora DENTRO da coluna da direita, embaixo das regras (o mesmo encaixe do chat no jogo). Celular segue igual. */
function WaitingChatTarget({room}:{room:string}){
 const cleanup=useRef<(()=>void)|undefined>(undefined)
 const ref=useCallback((node:HTMLDivElement|null)=>{cleanup.current?.();cleanup.current=node&&room?registerFootballChatDock(room,node):undefined},[room])
 return <div className="ow-chat-target" ref={ref}/>
}
export function OwnerWaitingLayout({children,canTheme,chatEnabled,hasRules,room}:{children:ReactNode;canTheme:boolean;chatEnabled:boolean;hasRules:boolean;room?:string}) {
 const theme=useRef<HTMLDetailsElement>(null)
 const showTheme=()=>{if(!theme.current)return;theme.current.open=true;theme.current.scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});theme.current.querySelector('summary')?.focus()}
 return <div className="ow-layout">
  <header className="ow-heading"><WaitingTarget name="wait-heading"/><WaitingTarget name="wait-invite"/></header>
  <div className="ow-grid">
   <main className="ow-main">
    <WaitingTarget name="wait-people"/>
    <WaitingTarget name="wait-start"/>
    {(chatEnabled||canTheme)&&<section className="ow-climate"><h2>{tr('O CLIMA DA SALA','THE ROOM ATMOSPHERE')}</h2>
     {chatEnabled&&<details className="ow-banter"><summary>{tr('Provocações e áudios','Banter and audio')}<span aria-hidden="true">＋</span></summary><WaitingTarget name="wait-banter"/></details>}
     {canTheme&&<button type="button" className="ow-theme-shortcut" onClick={showTheme}>{tr('Trocar tema','Change theme')} →</button>}
    </section>}
   </main>
   <aside className="ow-aside">
    {hasRules&&<section className="ow-rules"><h2>{tr('REGRAS COMBINADAS','ROOM RULES')}</h2><WaitingTarget name="wait-rules"/></section>}
    {chatEnabled&&room&&<WaitingChatTarget room={room}/>}
    {canTheme&&<details ref={theme} className="ow-themes"><summary>{tr('PERSONALIZE A SALA','PERSONALIZE THE ROOM')}<span aria-hidden="true">＋</span></summary><WaitingTarget name="wait-themes"/></details>}
   </aside>
  </div>
  <div className="ow-extra">{children}</div>
 </div>
}
export function OwnerRoomTarget(){
 const ctx=useContext(Context),ref=useCallback((node:HTMLDivElement|null)=>ctx.target('room',node),[ctx.target])
 return ctx.enabled?<div className="ov3-room-nav-target" ref={ref}/>:null
}
export function OwnerRoomNavigation({children}:{children:ReactNode}){
 const ctx=useContext(Context),[desktop,setDesktop]=useState(()=>typeof window!=='undefined'&&window.innerWidth>=1100)
 useEffect(()=>{const media=matchMedia('(min-width:1100px)'),update=()=>setDesktop(media.matches);media.addEventListener('change',update);return()=>media.removeEventListener('change',update)},[])
 return ctx.enabled&&desktop&&ctx.targets.room?createPortal(children,ctx.targets.room):<>{children}</>
}
/** One primary match receives the existing controls; no second simulation is created. */
export function OwnerPrimary({children,label,field=false}:{children:ReactNode;label?:string;field?:boolean}){
 const ctx=useContext(Context),id=useId(),active=ctx.enabled&&ctx.primary===id
 useEffect(()=>{if(ctx.enabled&&!ctx.primary)ctx.claim(id)},[ctx.enabled,ctx.primary,ctx.claim,id])
 useEffect(()=>()=>ctx.release(id),[ctx.release,id])
 const view=useCallback((n:HTMLDivElement|null)=>ctx.target('view',n),[ctx.target])
 const kings=useCallback((n:HTMLDivElement|null)=>ctx.target('kings',n),[ctx.target]) // 👑 11/11: avisos e shootout da Kings logo ABAIXO do placar (antes da tática e do anúncio)
 const tactic=useCallback((n:HTMLDivElement|null)=>ctx.target('tactic',n),[ctx.target])
 const controls=useCallback((n:HTMLDivElement|null)=>ctx.target('controls',n),[ctx.target])
 const ad=useCallback((n:HTMLDivElement|null)=>ctx.target('ad',n),[ctx.target])
 const tabs=useCallback((n:HTMLDivElement|null)=>ctx.target('tabs',n),[ctx.target])
 const lineup=useCallback((n:HTMLDivElement|null)=>ctx.target('lineup',n),[ctx.target])
 const summary=useCallback((n:HTMLDivElement|null)=>ctx.target('summary',n),[ctx.target])
 const rivals=useCallback((n:HTMLDivElement|null)=>ctx.target('rivals',n),[ctx.target])
 const nextRival=useCallback((n:HTMLDivElement|null)=>ctx.target('next-rival',n),[ctx.target])
 if(!ctx.enabled)return <>{children}</>
 return <section className={`ov3-primary ll31-cinema ${active?'ov3-primary-active':''} ${field?'ov3-primary-field':''} ${ctx.pilot?'fp-match-primary':''}`} data-primary={active||undefined}>
  {active&&<div key="tabs" className="ov3-tabs-slot" ref={tabs}/>}
  {active&&<div key="view" className="ov3-viewline"><span>{label??tr('PARTIDA EM DESTAQUE','FEATURED MATCH')}</span><div ref={view}/></div>}
  <div key="native" className="ov3-native">{children}</div>
  {active&&ctx.matchAd&&<div key="match-ad" className="ov3-ad-slot" ref={ad}>{ctx.matchAd}</div>}
  {active&&<><div className="ov3-kings-slot" ref={kings} style={{display:'flex',flexDirection:'column',gap:10}}/><div className="ov3-tactic-slot" ref={tactic}/><div className="ov3-lineup-slot" ref={lineup}/>{ctx.pilot&&<div className="ov3-next-rival-slot" ref={nextRival}/>}<div className="ov3-summary-slot" ref={summary}/>{ctx.pilot&&<div className="ov3-rivals-slot" ref={rivals}/>}<div className="ov3-controls-slot" ref={controls}/>{!ctx.matchAd&&<div className="ov3-ad-slot" ref={ad}/>}</>}
 </section>
}

export function OwnerModalBrand(){
 const {state,accountName}=useContext(Context),manager=state?.managers[state.youIdx],perk=myApoioPerk()??APOIO_PERKS.bege
 return <><header className="ov3-brand"><div className="ov3-logo">{ehBasquete()?<span className="ov3-sigla" aria-hidden="true">BL</span>:<img src={logo} alt="" width={34} height={34}/>}<span><b>{marcaNome()}</b><small>{marcaFraseLance()}</small></span></div><span className="ov3-account" style={{marginLeft:'auto',background:perk.grad,color:perk.tier==='roxo'||perk.tier==='verde'?'#fff':'#0c0c0c'}}>{accountName||manager?.name||tr('Minha conta','My account')}</span></header><FootballPresentationSwitch modal/></>
}

function FootballPresentationSwitch({modal=false}:{modal?:boolean}){
 const pilot=useContext(Context)
 return pilot.pilotAvailable?<div className={`fp-match-switchback${modal?' fp-match-switchback-modal':''}`}><span>{pilot.pilot?tr('Visual das partidas','Match presentation'):tr('Visual anterior ativado','Previous presentation enabled')}</span><button type="button" onClick={pilot.togglePilot}>{pilot.pilot?tr('Voltar ao visual anterior','Use previous presentation'):tr('Ativar novo visual','Enable new presentation')}</button></div>:null
}

export function OwnerOnlineHeader({name,club,balance,onHome,onRooms=()=>{},online,brand}:{brand?:{name:string;monogram:string;tagline:string};name:string;club?:string;balance?:ReactNode;onHome:()=>void;onRooms?:()=>void;online:boolean}){
 const perk=myApoioPerk()??APOIO_PERKS.bege
 return <><header className="ov3-brand"><button type="button" className="ov3-logo" onClick={onHome}>{brand?<span className="ov3-sigla" aria-hidden="true">{brand.monogram}</span>:ehBasquete()?<span className="ov3-sigla" aria-hidden="true">BL</span>:<img src={logo} alt="" width={34} height={34}/>}<span><b>{brand?.name??marcaNome()}</b><small>{brand?.tagline??marcaFraseLance()}</small></span></button><nav><button onClick={onHome}>{tr('Menu inicial','Main menu')}</button>{online&&<button onClick={onRooms}>{tr('Salas abertas','Open rooms')}</button>}</nav><span className="ov3-account" style={{background:perk.grad,color:perk.tier==='roxo'||perk.tier==='verde'?'#fff':'#0c0c0c'}}>{name||club||tr('Minha conta','My account')}</span>{balance!=null&&<div className="ov3-coins">{balance}</div>}</header><div className="ov3-roomline"><button onClick={onHome}>‹ {tr('Menu','Menu')}</button><span>{online?tr('Sala online','Online room'):tr('Partida Rápida','Quick Match')}{club?` · ${club}`:''}</span></div>{!brand&&<FootballPresentationSwitch/>}</>
}

export function OwnerTactics({value,onChange,disabled=false,note,postureOnly=false}:{value:Tactic;onChange:(t:Tactic)=>void;disabled?:boolean;note?:string;postureOnly?:boolean}){
 const {pilot,pilotAvailable,state}=useContext(Context)
 const full=useEscTalvez()?.state
 const draftPlano=!!full&&(!!full.minhaLigaDraft||footballPlanQuick(full))&&footballPlanRoom(full) // + 25/11: Partida Rápida offline // ⚔️ 24/11: a Liga Draft ganhou o plano novo (postura · ataque · pressão alta · ritmo) mesmo sem o visual novo das partidas
 if((pilotAvailable||draftPlano)&&!postureOnly&&!state?.managers.some(m=>m.formation==='kings'))return <OwnerSlot name="tactic"><FootballTacticsPanel minimal={!pilot} value={value} onChange={onChange} disabled={disabled} note={note}/></OwnerSlot>
 return <OwnerSlot name="tactic"><section className={`ov3-tactics ${pilot?'fp-match-tactics':''}`} aria-label={tr('Tática do seu time','Your team tactics')}><span>{tr('TÁTICA DO SEU TIME','YOUR TEAM TACTICS')}</span>{pilot&&<h3>{tr('MUDE O PLANO','CHANGE THE PLAN')}</h3>}<div role="group" aria-label={tr('Escolher tática','Choose tactics')}>{(['retranca','equilibrio','ataque'] as const).map(t=><button type="button" key={t} disabled={disabled} aria-pressed={value===t} onClick={()=>onChange(t)}>{t==='retranca'?tr('Retranca','Defensive'):t==='ataque'?tr('Ofensivo','Attacking'):(pilot?tr('Equilíbrio','Balanced'):tr('Equilibrado','Balanced'))}</button>)}</div>{note&&<small>{note}</small>}{pilot&&<p>{tr('Sua escolha vale para o próximo jogo.','Your choice applies to the next match.')}</p>}</section></OwnerSlot>
}

export function OwnerPlayback({manual,onToggle,speed,onSpeed,opts,canNext,onNext,onSkip,nextLabel,busy=false,speedDisabled=false,allowAutoSpeed=false}:{manual:boolean;onToggle:()=>void;speed:number;onSpeed:(v:number)=>void;opts?:{v:number;pt:string;en:string}[];canNext:boolean;onNext:()=>void;onSkip?:()=>void;nextLabel?:string;busy?:boolean;speedDisabled?:boolean;allowAutoSpeed?:boolean}){
 const {pilot}=useContext(Context)
 const [open,setOpen]=useState(false),trigger=useRef<HTMLButtonElement>(null),sheet=useRef<HTMLDivElement>(null),id=useId()
 const close=useCallback(()=>{setOpen(false);requestAnimationFrame(()=>trigger.current?.focus())},[])
 useEffect(()=>{if(!open)return;const old=document.body.style.overflow;document.body.style.overflow='hidden';const before=document.activeElement as HTMLElement|null;sheet.current?.querySelector<HTMLElement>('button,select')?.focus();const key=(e:KeyboardEvent)=>{if(e.key==='Escape'){e.preventDefault();close()}if(e.key==='Tab'){const els=Array.from(sheet.current?.querySelectorAll<HTMLElement>('button,select')??[]).filter(e=>!e.hasAttribute('disabled'));const first=els[0],last=els[els.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last?.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first?.focus()}}};document.addEventListener('keydown',key);return()=>{document.body.style.overflow=old;document.removeEventListener('keydown',key);before?.focus()}},[open,close])
 const choices=opts??[{v:.25,pt:'4× mais lento',en:'4× slower'},{v:.5,pt:'2× mais lento',en:'2× slower'},{v:1,pt:'Normal · 1×',en:'Normal · 1×'},{v:2,pt:'2×',en:'2×'},{v:3,pt:'3×',en:'3×'},{v:4,pt:'4×',en:'4×'}]
 const value=speed>0?speed:opts?.[0]?.v??1
 const label=nextLabel&&!/^(⏳|Deixa|Let the)/i.test(nextLabel)?nextLabel.replace(/^[▶️⚽🌎⭐🏆\s]+/u,''):tr('Próxima rodada','Next round')
 useEffect(()=>{if(pilot)setOpen(false)},[pilot])
 if(pilot)return <OwnerSlot name="controls"><section className="fp-match-playback" aria-label={tr('Ritmo da sala','Room pace')}><div className="fp-playback-heading"><span>{tr('RITMO DA SALA','ROOM PACE')}</span><b>{tr('CONTROLE DO DONO','HOST CONTROLS')}</b></div><div className="fp-playback-settings"><div role="group" aria-label={tr('Andamento','Progression')}><button type="button" disabled={busy} aria-pressed={!manual} onClick={()=>{if(manual)onToggle()}}>AUTO</button><button type="button" disabled={busy} aria-pressed={manual} onClick={()=>{if(!manual)onToggle()}}>MANUAL</button></div><label>{tr('VELOCIDADE','SPEED')}<select aria-label={tr('Velocidade','Speed')} disabled={busy||speedDisabled||(!manual&&!allowAutoSpeed)} value={value} onChange={e=>onSpeed(Number(e.target.value))}>{choices.map(o=><option key={o.v} value={o.v}>{tr(o.pt,o.en)}</option>)}</select></label></div>{manual&&<div className="fp-playback-advance"><button type="button" className="ov3-next" disabled={!canNext||busy} onClick={onNext}>{label} →</button>{onSkip&&!canNext&&<button type="button" className="ov3-skip" disabled={busy} onClick={onSkip}>{tr('Pular','Skip')}</button>}</div>}<small>{manual&&!canNext?tr('Próxima rodada libera quando a partida terminar.','Next round becomes available when the match finishes.'):tr('O ritmo escolhido vale para toda a sala.','The selected pace applies to the whole room.')}</small></section></OwnerSlot>
 return <OwnerSlot name="controls"><div className="ov3-playback"><div className="ov3-playback-line"><div className="ov3-advance">{manual?<><button type="button" className="ov3-next" disabled={!canNext||busy} onClick={onNext}>{label} →</button>{onSkip&&!canNext&&<button type="button" className="ov3-skip" disabled={busy} onClick={onSkip}>{tr('Pular','Skip')}</button>}</>:<span className="ov3-auto">{tr('Partida seguindo automaticamente','Match advancing automatically')}</span>}</div><div className="ov3-speed-area"><small>{manual?tr('Manual','Manual'):tr('Auto','Auto')} · {value}×</small><button ref={trigger} type="button" className="ov3-speed" aria-expanded={open} aria-controls={id} onClick={()=>setOpen(true)}>⚙ {tr('Velocidade','Speed')}</button></div></div>{manual&&!canNext&&<small className="ov3-wait">{tr('Próxima rodada libera quando a partida terminar.','Next round becomes available when the match finishes.')}</small>}</div>{open&&createPortal(<div className="ov3-dialog-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)close()}}><div ref={sheet} id={id} className="ov3-speed-dialog" role="dialog" aria-modal="true" aria-label={tr('Velocidade da partida','Match speed')}><header><div><small>{tr('SEU JEITO DE ACOMPANHAR','YOUR WAY TO WATCH')}</small><h2>{tr('Velocidade da partida','Match speed')}</h2></div><button type="button" aria-label={tr('Fechar','Close')} onClick={close}>×</button></header><label><span>{tr('Andamento','Progression')}<small>{tr('Avance por rodada ou deixe seguir sozinho.','Advance each round or continue automatically.')}</small></span><select aria-label={tr('Andamento','Progression')} disabled={busy} value={manual?'manual':'auto'} onChange={e=>{if((e.target.value==='manual')!==manual)onToggle()}}><option value="manual">{tr('Manual','Manual')}</option><option value="auto">{tr('Auto','Auto')}</option></select></label><label><span>{tr('Velocidade','Speed')}<small>{tr('Ritmo de exibição dos lances.','Playback speed of the action.')}</small></span><select aria-label={tr('Velocidade','Speed')} disabled={busy||speedDisabled||(!manual&&!allowAutoSpeed)} value={value} onChange={e=>onSpeed(Number(e.target.value))}>{choices.map(o=><option key={o.v} value={o.v}>{tr(o.pt,o.en)}</option>)}</select></label><button type="button" className="ov3-dialog-done" onClick={close}>{tr('Concluir','Done')}</button></div></div>,document.body)}</OwnerSlot>
}

/** 🏆 24/11: o campeão "cinema" pra QUALQUER conta (a faixa de baixo é da apresentação nova; isto toca pra todo mundo) */
/** 🤝 01/12 (Diego: *"aparece o nome da dupla na animação de campeões, seja na liga ou qualquer copa"*): os dois nomes da dupla campeã.
 *  Acha o assento pelo `uid` (copas convocadas: o campeão é um CLUBE/seleção, o uid diz de quem é) ou pelo nome do time (liga/copas
 *  com o time do leilão). Time de uma pessoa só = null. */
export function duplaDoCampeao(s:Pick<EscState,'duplas'|'seatUids'|'managers'>|null|undefined,uid?:string,time?:string):string|null{
 const ds=s?.duplas
 if(!ds)return null
 let i=-1
 if(uid)i=(s?.seatUids??[]).findIndex((dono,k)=>dono===uid||ds[k]?.partnerUid===uid)
 if(i<0&&time)i=(s?.managers??[]).find(m=>m.teamName===time||m.name===time)?.id??-1
 const d=i>=0?ds[i]:undefined
 if(!d?.partnerUid)return null
 const limpa=(x?:string)=>(x??'').replace(/\p{Extended_Pictographic}|\uFE0F/gu,'').trim()
 const a=limpa(d.ownerName),b=limpa(d.partnerName)
 return a&&b?`${a} & ${b}`:a||b||null
}
// 🏆 01/12: o tema do cinema → a competição da festa 3D (troféu, céu e efeitos de cada uma)
const COMP_DO_TEMA:Partial<Record<TemaCampeao,CompId>>={liga:'liga',copa8:'copa8',liberta:'liberta',champions:'champions',mundo:'mundo',mundialclubes:'mundial',euro:'euro',america:'america',relampago:'relampago'}
const FESTA_3D_CAMPEAO = false
export function CampeaoCinemaDe({title,name,crest,mascot,legends=[],tema,uid,onDone,comp,sala,tecnico}:{/** 🧑‍💼 08/12: o nome de quem ganhou (copas convocadas mandam o time da pessoa) */tecnico?:string;title:string;name:string;crest?:ReactNode;mascot?:ReactNode;legends?:{nome:string;club:string;year:number}[];tema?:TemaCampeao;/** 🤝 de quem é o clube campeão (copas convocadas) */uid?:string;onDone?:()=>void;/** 🏆 01/12: a competição exata (tema da festa 3D) */comp?:CompId;/** é sala online (telas de copa que não estão no estado da sala) */sala?:boolean}){
 const est=useEscTalvez()?.state
 const cenasSala=useCenasSala()
 // 🏆 02/12 (Diego: "coloque então só a animação da final… o banner que mandei é mt mais leve"): a festa 3D do campeão saiu — volta o
 // vídeo de campeão em tela cheia (imagem + efeito, leve). O 3D fica só nos ônibus da final. Religar = FESTA_3D_CAMPEAO = true.
 const festaOn=FESTA_3D_CAMPEAO&&cenasSala&&!ehBasquete()&&(sala||est?.onlineMode==='online')
 const donoUid=uid??(()=>{const m=est?.managers?.find(m=>m.teamName===name||m.name===name);return m?est?.seatUids?.[m.id]??undefined:undefined})()
 const presidente=usePresidenteDe(festaOn?donoUid:null)
 const bb=ehBasquete() // 🏀 12/12: o basquete também tem o vídeo de campeão (arena + anel), igual ao futebol
 const temaF=tema&&!bb?tema:temaDoTitulo(title,bb)
 const [c1,c2]=coresDoClube(name)
 const lendasF=legends.filter((l,i,a)=>a.findIndex(x=>x.nome===l.nome&&x.club===l.club&&x.year===l.year)===i).slice(0,4).map(l=>{const a=legendAvatar(l.nome,l.club,l.year);return {nome:l.nome.toUpperCase(),img:a?(a.src.startsWith('/')?import.meta.env.BASE_URL+a.src.slice(1):a.src):undefined}})
 const festa=festaOn?{comp:comp??COMP_DO_TEMA[temaF]??'liga',nome:name,c1,c2,presidente:presidente??undefined,lendas:lendasF}:undefined
 const retratos=legends.filter((l,i,a)=>a.findIndex(x=>x.nome===l.nome&&x.club===l.club&&x.year===l.year)===i).map(l=>legendAvatar(l.nome,l.club,l.year)).filter((a):a is NonNullable<typeof a>=>!!a).slice(0,3).map(a=>a.src.startsWith('/')?import.meta.env.BASE_URL+a.src.slice(1):a.src)
 const dupla=duplaDoCampeao(est,uid,name)
 // 🧑‍💼 08/12 (Diego: "deveria aparecer o nome do usuário que ganhou a copa… qualquer competição, duplas também, liga também"): o nome de
 // quem ganhou embaixo do clube. Dupla já aparece pela linha 🤝. Robô não tem nome de gente: nada aparece.
 const limpa=(x?:string)=>(x??'').replace(/\p{Extended_Pictographic}|\uFE0F/gu,'').trim()
 const quem=dupla?null:(()=>{const ms=est?.managers??[];const m=(uid?ms.find(x=>est?.seatUids?.[x.id]===uid):undefined)??ms.find(x=>x.teamName===name||x.name===name)
  const cand=m?(m.isHuman?[limpa(m.name),limpa(m.teamName)]:[]):[limpa(tecnico)]
  return cand.find(n=>n&&n.toLowerCase()!==limpa(name).toLowerCase())??null})()
 return <CampeaoCinema chave={`${temaF}|${name}`} tema={temaF} nome={name} crest={crest} mascote={mascot} retratos={retratos} dupla={dupla} tecnico={quem} rosto={quem&&donoUid?<PresidenteDaConta uid={donoUid} size={58} reserva={<span>🧑‍💼</span>}/>:null} festa={festa} onDone={onDone}/>
}
export function OwnerChampionBanner({title,name,crest,trophy,mascot,legends=[],line,extra,own=false,head,faixa,tema,uid}:{uid?:string;tema?:TemaCampeao;head?:string;faixa?:string;title:string;name:string;crest?:ReactNode;trophy:ReactNode;mascot?:ReactNode;legends?:{nome:string;club:string;year:number}[];line?:ReactNode;extra?:ReactNode;own?:boolean}){
 const portraits=legends.filter((l,i,a)=>a.findIndex(x=>x.nome===l.nome&&x.club===l.club&&x.year===l.year)===i).map(l=>({l,art:legendAvatar(l.nome,l.club,l.year)})).filter(x=>x.art).slice(0,3)
 // 🏆 24/11: o campeão "cinema" (tela cheia ~9 s, cada competição com a sua arte) antes da faixa de sempre — só futebol
 const cinema=<CampeaoCinemaDe uid={uid} title={title} name={name} crest={crest} mascot={mascot} legends={legends} tema={tema}/>
 // 🎬 27/11 (Diego: *"pode tirar se já tiver o vídeo de animação que dá pro título"*): no futebol o vídeo do campeão já conta o título —
 // a faixa fixa "CAMPEÃO DEFINIDO" embaixo dele saiu (o mesmo teatro não aparece duas vezes). 🏀 12/12: o basquete ganhou o vídeo também.
 if(cinema)return cinema
 return <>{cinema}<section className="ov3-champion" aria-label={tr('Campeão da competição','Competition champion')} style={{backgroundImage:`linear-gradient(180deg,#09160ad0,#081009e8),url(${ehBasquete()?quadra:stadium})`,backgroundSize:'cover',backgroundPosition:'center'}}><div className="ov3-champion-confetti" aria-hidden="true">{Array.from({length:38},(_,i)=><i key={i} style={{left:(i*37)%100+'%',top:(i*23)%86+'%',transform:`rotate(${i*49}deg)`,background:['#ffc400','#f4ecd6','#1b7a3d'][i%3]}}/>)}</div><small>{title}</small><h2>{head??(own?tr('É CAMPEÃO!','CHAMPIONS!'):tr('CAMPEÃO DEFINIDO','CHAMPION CROWNED'))}</h2><div className="ov3-champion-club">{crest}<h3>{name}</h3></div><div className="ov3-champion-scene"><div className="ov3-champion-legends">{portraits.map(({l,art})=><figure key={`${l.nome}-${l.club}-${l.year}`}><img src={art!.src.startsWith('/')?import.meta.env.BASE_URL+art!.src.slice(1):art!.src} alt={l.nome}/><figcaption>{l.nome}</figcaption></figure>)}</div><div className="ov3-champion-trophy"><div>{trophy}</div><span>{faixa??(ehBasquete()?(own?tr('O ANEL É SEU','THE RING IS YOURS'):tr('O ANEL TEM DONO','THE RING HAS A WINNER')):own?tr('A TAÇA É SUA','THE TROPHY IS YOURS'):tr('A TAÇA TEM DONO','THE TROPHY HAS A WINNER'))}</span></div><div className="ov3-champion-mascot">{mascot}</div></div>{line&&<p>{line}</p>}{extra&&<div className="ov3-champion-extra">{extra}</div>}</section></>
}

export function OwnerMatchNavigation({value,onChange,cup=false}:{value:'jogos'|'tabela'|'estatisticas'|'elenco';onChange:(value:'jogos'|'tabela'|'estatisticas'|'elenco')=>void;cup?:boolean}){
 const {state,pilot}=useContext(Context),[bracket,setBracket]=useState(false),close=useRef<HTMLButtonElement>(null),dialog=useRef<HTMLDivElement>(null)
 const navigation=useFootballMatchNavigation(state?.roomId??'',pilot)
 const qc=state?.quickCopa
 const [legacySection,setLegacySection]=useState<'table'|'rivals'|null>(null)
 useEffect(()=>setLegacySection(null),[pilot])
 const chooseLegacy=(next:typeof value)=>{setLegacySection(null);onChange(next)}
 useEffect(()=>{if(pilot)onChange(navigation.page==='stats'?'estatisticas':navigation.page==='squad'?'elenco':'jogos')},[pilot,navigation.page,onChange])
 useEffect(()=>{if(!bracket)return;const before=document.activeElement as HTMLElement|null,overflow=document.body.style.overflow;document.body.style.overflow='hidden';close.current?.focus();const key=(e:KeyboardEvent)=>{if(e.key==='Escape')setBracket(false);if(e.key==='Tab'){const buttons=Array.from(dialog.current?.querySelectorAll<HTMLButtonElement>('button:not(:disabled)')??[]),first=buttons[0],last=buttons[buttons.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last?.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first?.focus()}}};document.addEventListener('keydown',key);return()=>{document.body.style.overflow=overflow;document.removeEventListener('keydown',key);before?.focus()}},[bracket])
 const scroll=(selector:string)=>{onChange('jogos');requestAnimationFrame(()=>requestAnimationFrame(()=>document.querySelector(selector)?.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})))}
 const rounds=qc?[...qc.bracket.filter(r=>r.phase!==qc.phase),{phase:qc.phase,ties:qc.ties}]:[]
 const piN={n:0}
 // 🏀 18/11: no basquete a chave tem os nomes da NBA (Play-In → 1ª rodada → semis/finais de conferência → Finals)
 const roundName=(phase:string)=>ehBasquete()?(phase==='playin'?(piN.n++===0?tr('Play-In · 1ª rodada','Play-In · round 1'):tr('Play-In · a última vaga','Play-In · the last spot')):phase==='oitavas'?tr('1ª rodada','First round'):phase==='quartas'?tr('Semis de conferência','Conference semi-finals'):phase==='semis'?tr('Finais de conferência','Conference finals'):phase==='final'?'Finals':tr('Fase encerrada','Completed stage')):phase==='repescao'?tr('Repescagem','Play-offs'):phase==='r32'?tr('Rodada de 32','Round of 32'):phase==='oitavas'?tr('Oitavas de final','Round of 16'):phase==='quartas'?tr('Quartas de final','Quarter-finals'):phase==='semis'?tr('Semifinais','Semi-finals'):phase==='final'?tr('Final','Final'):tr('Fase encerrada','Completed stage')
 if(pilot)return <OwnerSlot name="tabs"><nav className="ll25-tabs fp-page-tabs" aria-label={tr('Conteúdo da competição','Competition content')}>{([
  ['match',tr('Partida','Match')],['table',cup?tr('Copa e jogos','Cup and matches'):tr('Tabela e jogos','Table and matches')],['stats',tr('Estatísticas','Statistics')],['squad',tr('Elenco','Squad')],['rivals',tr('Rivalidades','Rivalries')],
 ] as const).map(([page,label])=><button type="button" className="ll25-button" key={page} aria-pressed={navigation.page===page} onClick={()=>{navigation.choose(page);onChange(page==='stats'?'estatisticas':page==='squad'?'elenco':'jogos')}}>{label}</button>)}</nav></OwnerSlot>
 return <OwnerSlot name="tabs"><nav className="ll25-tabs" aria-label={tr('Conteúdo da competição','Competition content')}><button className="ll25-button" aria-pressed={!legacySection&&value==='jogos'} onClick={()=>chooseLegacy('jogos')}>{tr('Partida','Match')}</button><button className="ov3-section-shortcut" aria-pressed={legacySection==='table'} onClick={()=>{setLegacySection('table');if(qc)setBracket(true);else scroll('.ov3 .ll31-table, .ov3 table')}}>{qc?tr('Chave','Bracket'):tr('Tabela','Table')}</button><button className="ll25-button" aria-pressed={!legacySection&&value==='estatisticas'} onClick={()=>chooseLegacy('estatisticas')}>{tr('Estatísticas','Statistics')}</button><button className="ll25-button" aria-pressed={!legacySection&&value==='elenco'} onClick={()=>chooseLegacy('elenco')}>{tr('Elenco','Squad')}</button>{state?.onlineMode==='online'&&state.managers.filter(m=>m.isHuman).length>1&&<button className="ov3-section-shortcut" aria-pressed={legacySection==='rivals'} onClick={()=>{setLegacySection('rivals');scroll('.ov3-rivalries')}}>{tr('Rivalidades','Rivalries')}</button>}</nav>{bracket&&qc&&createPortal(<div className="ov3-bracket-dialog" role="dialog" aria-modal="true" aria-label={tr('Chave completa','Full bracket')}><div ref={dialog} className="ov3-bracket-content"><header><h2>{tr('Chave completa','Full bracket')}</h2><button ref={close} type="button" onClick={()=>setBracket(false)}>{tr('Voltar à partida','Back to the match')}</button></header><div className="ov3-bracket-rounds">{rounds.filter(r=>r.ties.length).map((r,i)=><section key={`${r.phase}-${i}`}><h3>{roundName(r.phase)}</h3>{r.ties.map((tie,j)=><div key={`${tie.aId}-${tie.bId}-${j}`} className="ov3-bracket-pair"><span>{tie.aName}</span><span>{tie.bName}</span></div>)}</section>)}</div><p>{tr('Os próximos confrontos são definidos após a classificação em cada fase.','The next ties are decided after qualification in each stage.')}</p></div></div>,document.body)}</OwnerSlot>
}
