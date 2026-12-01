import {useEffect,useRef,useState} from 'react'
import {tr} from './lang'
import {useCo2,co2Contexto,co2InicioPersonagem,co2LeGavetasConferidas,co2LePrivado,co2PodeEscrever} from './co2'
import {inicioBasico,inicioRestante,type Co2Inicio} from './co2-inicio-model'
import {useEsc,reducer,INITIAL} from './store'
import {pack,unpack} from './netpack'
import type {EscState} from './types'
import {usePresidenteConta,salvarPresidenteConta} from './presidente-conta'
import {PresidenteFormulario} from './presidente-formulario'
import {PresidenteBusto,PresidenteDaConta,usePresidenteDe,rankDoPresidente} from './presidente-avatar'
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
 const [busy,setBusy]=useState(false),[erro,setErro]=useState(''),[confirmar,setConfirmar]=useState(false),[editando,setEditando]=useState(false)
 const [agora,setAgora]=useState(Date.now()),[prontos,setProntos]=useState<Record<string,boolean>>({})
 usePresidenteDe(sn.uid) // busca o plano da conta: o fundo do busto é a cor do PRÓPRIO tier (nunca dourado fixo)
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
 // 🎨 01/12 (Diego: "não tá combinando com o jogo"; mockup `scripts/mockups/co2-personagem/`): relógio grande, o SEU presidente pronto
 // pra usar (editor só se apertar Mudar visual) e a lista de quem vai pro leilão com o presidente de cada um. A lógica não mudou.
 const euPronto=!!prontos[sn.uid??'']
 const h2={fontFamily:'Oswald,sans-serif',fontWeight:900,fontSize:15,textTransform:'uppercase' as const,margin:'0 0 8px'}
 const sub={fontSize:12,fontWeight:700,opacity:.65,margin:'3px 0 0'}
 const pill=(ok:boolean)=>({marginLeft:'auto',fontFamily:'Oswald,sans-serif',fontWeight:900,fontSize:11,padding:'3px 9px',border:'2px solid #0C0C0C',borderRadius:999,background:ok?'#1B7A3D':'#FFF3C4',color:ok?'#fff':'#0C0C0C',flex:'none'})
 return <div className="col-tela space-y-4" style={{maxWidth:560,margin:'0 auto'}} data-co2-inicio>
  <section style={{...box,display:'flex',alignItems:'center',gap:12,padding:'12px 14px'}} aria-label={tr('Preparação da carreira','Career preparation')}>
   <div style={{flex:1,minWidth:0}}>
    <h1 style={{fontFamily:'Oswald,sans-serif',fontSize:22,fontWeight:900,lineHeight:1.05,margin:0,textTransform:'uppercase'}}>{tr('Antes do leilão: seu presidente','Before the auction: your president')}</h1>
    <p style={sub}>{tr(`${inicio.clubes.length} clubes · começam na Várzea com 100 moedas`,`${inicio.clubes.length} clubs · start in the Várzea with 100 coins`)}</p>
   </div>
   <div role="timer" aria-live="off" style={{flex:'none',background:restante?'#FFC400':'#C2452F',color:restante?'#0C0C0C':'#fff',border:'3px solid #0C0C0C',borderRadius:14,boxShadow:'3px 3px 0 #0C0C0C',padding:'6px 10px',textAlign:'center',fontFamily:'Oswald,sans-serif',fontWeight:900,lineHeight:1,minWidth:58}}>
    <b style={{display:'block',fontSize:26}}>{restante}</b><small style={{fontSize:9}}>{restante?tr('SEG','SEC'):tr('ACABOU','TIME UP')}</small>
   </div>
  </section>
  {inicio.etapa==='personagem'&&(editando
   ?<PresidenteFormulario guided existing value={draft} busy={busy} error={erro} rotuloAvancar={tr('CONFIRMAR PERSONAGEM','CONFIRM CHARACTER')} intro={tr('Só você escolhe o nome e o visual do seu presidente.','Only you choose your president’s name and look.')} onChange={v=>{editou.current=true;setDraft(v);setErro('')}} onConfirm={()=>void escolher().then(()=>setEditando(false))} onBack={()=>setEditando(false)}/>
   :<section style={{...box,background:euPronto?'#D5EBD9':'#F4ECD6'}} data-co2-meu-presidente>
    <h2 style={h2}>{euPronto?tr('✅ Você está pronto','✅ You are ready'):tr('🧑‍💼 Seu presidente','🧑‍💼 Your president')}</h2>
    <div style={{display:'flex',gap:12,alignItems:'center'}}>
     <PresidenteBusto visual={draft} size={104} rank={rankDoPresidente(sn.uid)} reserva={<span style={{width:104,height:104,borderRadius:'50%',border:'2px solid #0C0C0C',background:'#fff',display:'inline-flex',alignItems:'center',justifyContent:'center',fontSize:44,flex:'none'}}>🧑‍💼</span>}/>
     <div style={{flex:1,minWidth:0}}>
      <p style={{fontFamily:'Oswald,sans-serif',fontWeight:900,fontSize:22,textTransform:'uppercase',lineHeight:1,margin:0}}>{draft.name}</p>
      <p style={{...sub,marginBottom:8}}>{clube.nome}</p>
      {!euPronto&&<button style={button} disabled={busy} onClick={()=>void escolher()} data-co2-usar>{tr('✅ USAR ESTE','✅ USE THIS ONE')}</button>}
      <button style={{...button,background:'#fff',marginTop:7}} disabled={busy} onClick={()=>setEditando(true)}>{tr('✏️ MUDAR VISUAL','✏️ CHANGE LOOK')}</button>
     </div>
    </div>
   </section>)}
  <section style={box}>
   <h2 style={h2}>{tr('🏟️ Quem vai pro leilão','🏟️ Who is going to the auction')}</h2>
   <div style={{display:'grid',gap:6}}>{inicio.clubes.map(c=>{const ok=!!prontos[c.uid];return <div key={c.uid} style={{display:'flex',alignItems:'center',gap:9,border:'2.5px solid #0C0C0C',borderRadius:12,padding:'6px 9px',background:'#fff',fontWeight:800,fontSize:13}}>
    <PresidenteDaConta uid={c.uid} size={30} reserva={<span style={{width:30,height:30,borderRadius:'50%',border:'2px solid #0C0C0C',background:'#F4ECD6',display:'inline-flex',alignItems:'center',justifyContent:'center',flex:'none'}}>{c.uid===sn.sala?.dono?'👑':'⚽'}</span>}/>
    <span style={{minWidth:0,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{c.nome}{c.uid===sn.sala?.dono?' 👑':''}</span>
    <span style={pill(ok)}>{ok?tr('✅ PRONTO','✅ READY'):'⏳'}</span>
   </div>})}</div>
   {erro&&!editando&&<p role="alert" style={{color:'#A82519',fontWeight:900,marginTop:8}}>{erro}</p>}
   {inicio.etapa==='pronto'?<><p style={{fontWeight:800,marginTop:10}}>{tr('🔨 Preparando o leilão inicial…','🔨 Preparing the opening auction…')}</p>{dono&&erro&&<button style={button} disabled={busy} onClick={()=>void iniciar()}>{tr('Tentar novamente','Retry')}</button>}</>:dono?<>
    {!confirmar||!restante?<button style={{...button,background:'#1B7A3D',color:'#fff',marginTop:10}} disabled={busy} onClick={()=>restante?setConfirmar(true):void fechar(false)}>{tr('🔨 ABRIR O LEILÃO →','🔨 OPEN THE AUCTION →')}</button>:<div role="alertdialog" aria-label={tr('Confirmar início antecipado','Confirm early start')} style={{marginTop:10}}>
     <p style={{fontWeight:900,fontSize:17}}>{tr(`Ainda faltam ${restante}s. Abrir o leilão agora?`,`${restante}s left. Open the auction now?`)}</p>
     <p style={{fontSize:13}}>{tr('Quem não confirmou entra com o presidente da conta (ou o básico). Todos continuam com seus clubes.','Unconfirmed players keep their account president (or the basic one). Everyone keeps their club.')}</p>
     <div style={{display:'flex',gap:10,marginTop:10}}><button style={{...button,background:'#1B7A3D',color:'#fff'}} disabled={busy} onClick={()=>void fechar(true)}>{tr('SIM, ABRIR','YES, OPEN')}</button><button style={{...button,background:'#fff'}} disabled={busy} onClick={()=>setConfirmar(false)}>{tr('ESPERAR','WAIT')}</button></div>
    </div>}
    <p style={{fontSize:11.5,fontWeight:700,opacity:.65,textAlign:'center',margin:'8px 0 0'}}>{tr('Se o tempo acabar, quem não escolheu entra com o presidente da conta.','If time runs out, whoever did not choose keeps their account president.')}</p>
   </>:<p style={{fontSize:12,fontWeight:700,opacity:.7,textAlign:'center',margin:'10px 0 0'}}>{tr('👑 O dono abre o leilão quando todos estiverem prontos (ou o tempo acabar).','👑 The owner opens the auction when everyone is ready (or time runs out).')}</p>}
  </section>
 </div>
}
