import {useEffect,useState} from 'react'
import {ehKings,useEscTalvez} from './store'
import {FOOTBALL_LOCAL_ORDER,DEFAULT_FOOTBALL_PLAN,footballPlanRoom,footballPlanQuick,footballPlanActor,footballTestRoom,planFor,nextPlanFor,quickFootballMatch,footballClockContext,useFootballClock,type FootballPlan} from './football-live-tactics'
import {tr} from './lang'
import {getSport} from './sport'
import type {Tactic} from './types'

const same=(a:FootballPlan,b:FootballPlan)=>JSON.stringify(a)===JSON.stringify(b)
export function FootballTacticsPanel({value,onChange,disabled,note,minimal=false}:{value:Tactic;onChange:(t:Tactic)=>void;disabled:boolean;note?:string;minimal?:boolean}){
 const ctx=useEscTalvez(),clock=useFootballClock()
 const state=ctx?.state,manager=state?.managers[state.youIdx]
 const actual=state&&manager?planFor(state,manager.id):{...DEFAULT_FOOTBALL_PLAN,posture:value}
 const canSave=!!state&&!!manager&&footballPlanRoom(state)&&(footballPlanActor(state.youUid)||footballPlanQuick(state))&&['season','liberta','champions'].includes(state.screen)&&!ehKings(state)&&!!(state.quickCopa||state.screen!=='season'||state.champion==null)&&!state.espectador
 const preferred=state&&manager?nextPlanFor(state,manager.id):actual
 const key=state?`${state.roomId}:${state.seed}:${state.youUid}:${manager?.id}:${canSave?'saved':state.round}`:'fixture'
 const [draftState,setDraft]=useState<{key:string;plan:FootballPlan}|null>(null),[pending,setPending]=useState<string|null>(null),[error,setError]=useState('')
 const draft={...(draftState?.key===key?draftState.plan:preferred),mark:null}
 const match=state&&manager?(state.quickCopa?quickFootballMatch(state,manager.id):state.lastResults.find(r=>r.homeId===manager.id||r.awayId===manager.id)):undefined
 const order=match?.footballLive?.orders.filter(o=>o.by===manager?.id).at(-1)
 const eligible=!!state&&footballTestRoom(state)&&state.screen==='season'&&!match?.kings&&!!(state.quickCopa||state.champion==null)
 const minute=clock?.room===state?.roomId&&clock?.round===state?.round&&(!state?.quickCopa||clock?.context===footballClockContext(state))?clock?.minute:undefined
 const live=eligible&&!!match&&minute!=null&&minute<88&&!!clock&&Date.now()-clock.at<7000
 const changed=!same(draft,actual)
 const saving=canSave&&!same(draft,preferred)
 const draftSignature=JSON.stringify(draft)
 useEffect(()=>{
  if(draftState?.key===key&&same(draftState.plan,preferred)){setDraft(null);setError('')}
 },[draftState,key,preferred])
 useEffect(()=>{
  if(!saving)return
  const timer=setTimeout(()=>{setDraft(null);setError(tr('O plano não foi salvo. Tente novamente quando a sala estiver conectada.','The plan was not saved. Try again when the room is connected.'))},7000)
  return()=>clearTimeout(timer)
 },[saving,key,draftSignature])
 useEffect(()=>{
  if(!pending)return
  if(order?.id===pending){setPending(null);setError('');return}
  const timer=setTimeout(()=>{setPending(null);setError(tr('A ordem não entrou. Confira se a partida ainda está rolando e tente novamente.','The order was not applied. Check that the match is still running and try again.'))},1800)
  return()=>clearTimeout(timer)
 },[pending,order?.id])
 const change=<K extends keyof FootballPlan>(field:K,next:FootballPlan[K])=>{
  const plan={...draft,[field]:next};if(same(plan,draft))return;setDraft({key,plan});setError('')
  if(canSave&&state&&manager)ctx?.dispatch({type:'FOOTBALL_SAVE_PLAN',mgrId:manager.id,by:state.youUid??'',plan})
  else if(field==='posture'&&!eligible)onChange(next as Tactic)
 }
 const group=<K extends 'posture'|'attack'|'pressure'|'pace'>(field:K,label:string,options:{value:FootballPlan[K];label:string}[])=><div className="fp-order-group"><span>{label}</span><div role="group" aria-label={label}>{options.map(option=><button type="button" key={option.value} aria-pressed={draft[field]===option.value} disabled={disabled||!!pending} onClick={()=>change(field,option.value)}>{option.label}</button>)}</div></div>
 const bb=getSport()==='basquete' // 🏀 12/12: o MESMO plano, com as palavras do basquete
 const tradeoffBB=draft.pressure==='high'?tr('Pressão na quadra toda: rouba mais bolas e deixa mais espaço pra bandeja do rival.','Full-court press: more steals and more open layups for the rival.'):draft.pace==='fast'?tr('Correria: mais posses e mais pontos, dos dois lados.','Run and gun: more possessions and more points, on both ends.'):draft.pace==='slow'?tr('Cadenciado: trabalha a bola, menos posses e mais proteção.','Slow tempo: works the ball, fewer possessions and more protection.'):draft.attack==='middle'?tr('Garrafão: joga pelo ala-pivô e pelo pivô.','Paint: plays through the power forward and the center.'):draft.attack==='wings'?tr('Bola de 3: joga pelos armadores e pelo ala, de fora.','Three-pointers: plays through the guards and the forward, from outside.'):tr('Equilibre as escolhas conforme o quinteto que você montou.','Balance your choices to fit the five you built.')
 const tradeoff=bb?tradeoffBB:draft.pressure==='high'?tr('Pressão alta: busca recuperar a bola adiantada e deixa mais espaço nas costas.','High press: tries to win the ball higher and leaves more space behind.'):draft.pace==='fast'?tr('Ritmo rápido: mais iniciativa, com mais espaço para o contra-ataque.','Fast tempo: more initiative, with more space for counterattacks.'):draft.pace==='slow'?tr('Cadenciado: menos iniciativa no ataque e mais proteção.','Slow tempo: less attacking initiative and more protection.'):draft.attack==='middle'?tr('Pelo meio: aproveita a qualidade dos seus meias.','Through the middle: uses your midfielders’ quality.'):draft.attack==='wings'?tr('Pelas pontas: aproveita laterais e atacantes, expondo um pouco a defesa.','Down the wings: uses wide players and forwards, leaving the defence more exposed.'):tr('Equilibre as escolhas conforme o time que você montou.','Balance your choices around the team you built.')
 return <section className={`ov3-tactics fp-match-tactics fp-advanced-tactics${minimal?' fp-tactics-minimal':''}`} aria-label={tr('Plano do seu time','Your team plan')}><header><small>{minimal?tr('TÁTICA DO SEU TIME','YOUR TEAM TACTICS'):tr('SEU TIME','YOUR TEAM')}</small>{!minimal&&<h3>{tr('MUDE O PLANO','CHANGE THE PLAN')}</h3>}{order&&<b>{minute!=null&&minute>=order.from?tr('EM VIGOR','IN EFFECT'):tr(`ENTRA AOS ${order.from}′`,`FROM ${order.from}′`)}</b>}</header>
  {group('posture',tr('POSTURA','MENTALITY'),[{value:'retranca',label:bb?tr('Defensivo','Defensive'):tr('Retranca','Defensive')},{value:'equilibrio',label:tr('Equilíbrio','Balanced')},{value:'ataque',label:tr('Ofensivo','Attacking')}])}
  {group('attack',tr('CAMINHO DO ATAQUE','ATTACKING ROUTE'),[{value:'mixed',label:tr('Variado','Mixed')},{value:'middle',label:bb?tr('Garrafão','Paint'):tr('Pelo meio','Middle')},{value:'wings',label:bb?tr('Bola de 3','Threes'):tr('Pontas','Wings')}])}
  {group('pressure',tr('MARCAÇÃO','PRESSING'),[{value:'normal',label:tr('Normal','Normal')},{value:'high',label:bb?tr('Quadra toda','Full court'):tr('Pressão alta','High press')}])}
  <p className="fp-plan-tradeoff">{tradeoff}</p>
  <div className="fp-extra-orders">{group('pace',tr('RITMO DO ATAQUE','ATTACKING TEMPO'),[{value:'slow',label:tr('Cadenciado','Slow')},{value:'normal',label:tr('Normal','Normal')},{value:'fast',label:bb?tr('Correria','Run & gun'):tr('Rápido','Fast')}])}<small>{tr('Não altera a velocidade da transmissão.','Does not change playback speed.')}</small></div>
  {/* 28/11 (Diego): fora do teste de ordens ao vivo o botão ficava cinza e parecia travado — some, e o aviso diz que já salvou */}
  {ctx&&eligible&&<button type="button" className="fp-send-order" disabled={!changed||!live||disabled||!!pending||saving} onClick={()=>{
   if(!state||!manager||!live)return
   const requestId=crypto.randomUUID();setPending(requestId);setError('')
   ctx.dispatch({type:'FOOTBALL_LIVE_PLAN',mgrId:manager.id,by:state.youUid!,round:state.round,cupContext:state.quickCopa?footballClockContext(state):undefined,plan:draft,requestId,localProof:FOOTBALL_LOCAL_ORDER})
  }}>{pending?tr('Enviando ordem…','Sending order…'):saving?tr('Salvando plano…','Saving plan…'):canSave&&!live?tr('Plano salvo para os próximos jogos','Plan saved for the next matches'):changed?tr('Enviar ordens','Send orders'):tr('Plano atual aplicado','Current plan applied')}</button>}
  {!error&&canSave&&!eligible?<p className="fp-plan-status fp-plan-saved" role="status">{saving?tr('Salvando sua escolha…','Saving your choice…'):tr('✅ Salvo! Vale a partir do próximo jogo.','✅ Saved! Applies from the next match.')}</p>:<p className="fp-plan-status" role="status">{error||(saving?tr('Salvando sua escolha na sala…','Saving your choice in the room…'):canSave?tr('Seu plano fica salvo para os próximos jogos, até você mudar.'+(live&&changed?' Enviar ordens também aplica nesta partida.':order&&eligible?` Ordem em vigor a partir dos ${order.from}′.`:''),'Your plan stays saved for the next matches until you change it.'+(live&&changed?' Send orders also applies it to this match.':order&&eligible?` Order applies from ${order.from}′.`:'')):order&&eligible?tr(`Ordem recebida: vale a partir dos ${order.from}′. Os lances anteriores ficam iguais.`,`Order received: applies from ${order.from}′. Earlier play is unchanged.`):!ctx?tr('Sua escolha vale para o próximo jogo.','Your choice applies to the next match.'):!eligible?tr('Seu plano vale para o próximo jogo. O envio durante a partida depende do modo da competição.','Your plan applies to the next match. Sending during play depends on the competition mode.'):!live?tr('As ordens entram com a partida rolando, até os 87′.','Orders can be sent while the match is running, until 87′.'):tr('Enviar muda o restante desta partida, sem apagar gols ou reiniciar o relógio.','Sending changes the rest of this match without removing goals or restarting the clock.'))}</p>}{note&&<small>{note}</small>}
 </section>
}
