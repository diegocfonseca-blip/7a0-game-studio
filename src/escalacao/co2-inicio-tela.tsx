import {useEffect,useRef,useState} from 'react'
import {tr} from './lang'
import {useCo2,co2Contexto,co2InicioPersonagem,co2LeGavetasConferidas,co2LePrivado,co2PodeEscrever} from './co2'
import {inicioBasico,inicioRestante,type Co2Inicio} from './co2-inicio-model'
import {useEsc,reducer,INITIAL} from './store'
import {pack,unpack} from './netpack'
import type {EscState} from './types'
import {usePresidenteConta,salvarPresidenteConta} from './presidente-conta'
import {PresidenteFormulario} from './presidente-formulario'
import {presidenteCadastrado} from './presidencia-entrada-model'
import type {PresidenteBaseSave} from './presidencia-carreira'

const box={background:'#F4ECD6',color:'#0C0C0C',border:'3px solid #0C0C0C',borderRadius:18,padding:16,boxShadow:'4px 4px 0 #0C0C0C'}
const button={fontFamily:'Oswald,sans-serif',fontWeight:900,fontSize:17,border:'3px solid #0C0C0C',borderRadius:12,padding:'12px 16px',background:'#FFC400',color:'#0C0C0C',cursor:'pointer',width:'100%'}

/** Relógio de aviso como na Liga Draft: só o dono fecha; não dispara partida sozinho. */
export function Co2InicioPreparacao({inicio,onSair}:{inicio:Co2Inicio;onSair:()=>void}){
 const sn=useCo2(),{dispatch}=useEsc(),conta=usePresidenteConta()
 const dono=sn.uid===sn.sala?.dono,clube=inicio.clubes.find(c=>c.uid===sn.uid)
 const [draft,setDraft]=useState<PresidenteBaseSave>(()=>inicioBasico(clube?.nome??'Presidente'))
 const editou=useRef(false),sugeriu=useRef(false),iniciando=useRef(false)
 const [busy,setBusy]=useState(false),[erro,setErro]=useState(''),[confirmar,setConfirmar]=useState(false)
 const [agora,setAgora]=useState(Date.now()),[prontos,setProntos]=useState<Record<string,boolean>>({})
 useEffect(()=>{const timer=setInterval(()=>setAgora(Date.now()),250);return()=>clearInterval(timer)},[])
 useEffect(()=>{
  if(!editou.current&&presidenteCadastrado(conta.value))setDraft(conta.value)
 },[conta.value])
 useEffect(()=>{
  if(sugeriu.current||inicio.etapa!=='personagem'||!co2PodeEscrever())return
  sugeriu.current=true
  void co2InicioPersonagem('escolher').then(r=>{if(!r.ok)sugeriu.current=false})
 },[inicio.id,inicio.etapa,sn.aparelho])
 useEffect(()=>{
  let vivo=true
  void co2LeGavetasConferidas().then(cs=>{
   if(!vivo||!cs)return
   setProntos(Object.fromEntries(cs.map(c=>{const p=c.publico?.inicioPresidente as {id?:string;confirmado?:boolean}|undefined;return [c.user_id,p?.id===inicio.id&&p.confirmado===true]})))
  })
  return()=>{vivo=false}
 },[sn.clubes,inicio.id])
 const restante=inicioRestante(inicio,agora)
 const erroRede=()=>setErro(tr('Não consegui confirmar agora. Sua carreira continua guardada; tente novamente.','Could not confirm now. Your career remains saved; try again.'))
 const escolher=async()=>{
  if(busy||!presidenteCadastrado(draft))return
  const ctx=co2Contexto();setBusy(true);setErro('')
  try{
   if(!await salvarPresidenteConta(draft)){erroRede();return}
   if(ctx!==co2Contexto())return
   const r=await co2InicioPersonagem('escolher',{confirmar:true})
   if(ctx===co2Contexto()&&!r.ok)erroRede()
  }catch{if(ctx===co2Contexto())erroRede()}finally{setBusy(false)}
 }
 const fechar=async(forcar:boolean)=>{
  if(!dono||busy)return
  setBusy(true);setErro('')
  try{const r=await co2InicioPersonagem('fechar',{forcar});if(!r.ok)erroRede();else setConfirmar(false)}catch{erroRede()}finally{setBusy(false)}
 }
 const iniciar=async()=>{
  if(!dono||iniciando.current||inicio.etapa!=='pronto'||!co2PodeEscrever())return
  iniciando.current=true;setBusy(true);setErro('');const ctx=co2Contexto()
  try{
   const clubes=[...inicio.clubes].sort((a,b)=>a.assento-b.assento),eu=clubes.findIndex(c=>c.uid===sn.uid)
   if(eu<0)throw Error('clube')
   const novo=reducer(structuredClone(INITIAL),{type:'START_CAREER_SOLO',teamName:clubes[eu].nome,formation:'4-3-3',rivals:inicio.bots,league:inicio.baralho,presidentBase:inicio.personagens?.[sn.uid!],co2:{sala:sn.sala!.id,nomes:clubes.map(c=>c.nome),assento:eu}})
   const r=await co2InicioPersonagem('iniciar',{foto:pack(novo)})
   if(ctx!==co2Contexto())return
   if(!r.ok)throw Error(r.erro)
   let save=novo
   if(r.ja){const d=await co2LePrivado();if(typeof d?.z!=='string')throw Error('save');save=unpack<EscState>(d.z)}
   if(ctx!==co2Contexto()||save.co2?.sala!==sn.sala?.id)return
   dispatch({type:'CO2_ABRE',save})
  }catch{if(ctx===co2Contexto())erroRede();iniciando.current=false}finally{setBusy(false)}
 }
 useEffect(()=>{if(dono&&inicio.etapa==='pronto')void iniciar()},[inicio.etapa,inicio.id,dono,sn.aparelho]) // confirmação do dono já gravada; retomável após recarregar
 if(!clube)return <div style={box}><p>{tr('Seu clube não está nesta preparação. Volte para conferir a sala.','Your club is not in this preparation. Return to check the room.')}</p><button style={button} onClick={onSair}>{tr('Voltar','Back')}</button></div>
 return <div className="col-tela space-y-4" style={{maxWidth:1050,margin:'0 auto'}}>
  <section style={box} aria-label={tr('Preparação da carreira','Career preparation')}>
   <h1 style={{fontFamily:'Oswald,sans-serif',fontSize:28,fontWeight:900}}>{tr('ESCOLHA SEU PERSONAGEM','CHOOSE YOUR CHARACTER')}</h1>
   <p>{clube.nome} · {tr('Nova carreira · Várzea · 100 moedas por clube','New career · Várzea · 100 coins per club')}</p>
   <p role="timer" aria-live="off" style={{fontWeight:900,fontSize:21,color:restante?'#0C0C0C':'#C2452F'}}>{restante?`⏱ ${restante}s`:tr('⏱ Tempo esgotado · o dono da sala decide','⏱ Time’s up · the owner decides')}</p>
   <p>{tr('Use seu personagem da conta ou ajuste nome e visual. Quem não confirmar segue com o personagem atual ou com o básico gratuito.','Use your account character or adjust name and appearance. Unconfirmed players keep their current character or the free basic one.')}</p>
   <div style={{display:'grid',gap:7,marginTop:12}}>{inicio.clubes.map(c=><div key={c.uid} style={{border:'2px solid #0C0C0C',borderRadius:10,padding:8,background:prontos[c.uid]?'#DBF0DF':'#fff',fontWeight:800}}>{c.nome}{c.uid===sn.sala?.dono?' 👑':''} — {prontos[c.uid]?tr('Pronto','Ready'):tr('Escolhendo','Choosing')}</div>)}</div>
  </section>
  {inicio.etapa==='personagem'&&<PresidenteFormulario guided existing value={draft} busy={busy} error={erro} rotuloAvancar={prontos[sn.uid??'']?tr('ATUALIZAR E CONFIRMAR','UPDATE AND CONFIRM'):tr('CONFIRMAR PERSONAGEM','CONFIRM CHARACTER')} intro={tr('Este é o seu personagem da conta. Só você escolhe seu nome e visual.','This is your account character. Only you choose your name and appearance.')} onChange={v=>{editou.current=true;setDraft(v);setErro('')}} onConfirm={()=>void escolher()} onBack={onSair}/>}
  <section style={box}>
   {erro&&<p role="alert" style={{color:'#A82519',fontWeight:900}}>{erro}</p>}
   {inicio.etapa==='pronto'?<><p>{tr('Preparando o leilão inicial…','Preparing the opening auction…')}</p>{dono&&erro&&<button style={button} disabled={busy} onClick={()=>void iniciar()}>{tr('Tentar novamente','Retry')}</button>}</>:dono?<>
    {!confirmar||!restante?<button style={button} disabled={busy} onClick={()=>restante?setConfirmar(true):void fechar(false)}>{tr('SEGUIR PARA O LEILÃO →','CONTINUE TO AUCTION →')}</button>:<div role="alertdialog" aria-label={tr('Confirmar início antecipado','Confirm early start')}>
     <p style={{fontWeight:900,fontSize:19}}>{tr(`Ainda faltam ${restante}s. Quer seguir antes de acabar o tempo?`,`There are ${restante}s left. Continue before the time runs out?`)}</p>
     <p>{tr('Quem não confirmou ficará com o personagem atual ou com o básico gratuito. Todos continuam com seus clubes.','Unconfirmed players keep their current character or the free basic one. Everyone keeps their club.')}</p>
     <div style={{display:'flex',gap:10,marginTop:10}}><button style={button} disabled={busy} onClick={()=>void fechar(true)}>{tr('SIM, INICIAR O LEILÃO','YES, START AUCTION')}</button><button style={{...button,background:'#fff'}} disabled={busy} onClick={()=>setConfirmar(false)}>{tr('AGUARDAR','WAIT')}</button></div>
    </div>}
   </>:<p>{tr('O dono da sala libera o leilão quando a preparação terminar.','The room owner opens the auction when preparation ends.')}</p>}
  </section>
 </div>
}
