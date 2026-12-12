import { logApoio } from './apoio'
import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { Escudo, escudoDe } from './escudos'
import { mascoteInteiraDoTime } from './mascotes'
import { desenharMarcadorCampo2D } from './campo2d-marcador'
import { CORES_IDENTIDADE, EMOJIS_IDENTIDADE, faixasHorizontais, type ClubeIdentidade, type EscudoIdentidade, type PadraoIdentidade } from './clube-identidade-model'
import { lerIdentidadePrivada, salvarIdentidadePrivada, useIdentidadeRevision, usePodePersonalizar } from './clube-identidade-private'
import { useMeuSocio, meusKits } from './manto'
import { CLUBES_TEMA_CORACAO, temaValido } from './temas-sala'
import { tr } from './lang'
import './clube-identidade-preview.css'
import { BandeiraoPersonalizacao } from './bandeirao-identidade'
import { OnibusPersonalizacao } from './onibus-personalizacao'

function rolar(id:string){document.getElementById(id)?.scrollIntoView({behavior:'smooth',block:'start'})}

export function CamisaIdentidade({ cores, padrao }: { cores: string[]; padrao: PadraoIdentidade }) {
 const id = useId()
 const [cor, listra, filete] = cores
 const contorno = 'M36 10H44Q60 27 76 10H84L116 29L104 51L91 44V96H29V44L16 51L4 29Z'

 return <svg width="116" height="100" viewBox="0 0 120 104" role="img" aria-label={tr('Frente da primeira camisa', 'Front of the first kit')}>
  <defs><clipPath id={id}><path d={contorno}/></clipPath></defs>
  <path d={contorno} fill={cor}/>
  <g clipPath={`url(#${id})`}>
   {padrao === 'listras' && <>
    <path d="M45 12V96M75 12V96" stroke={listra} strokeWidth="10"/>
    {filete && <path d="M53 12V96M67 12V96" stroke={filete} strokeWidth="3.5"/>}
   </>}
   {padrao === 'diagonal' && <path d="M16 18L103 91" stroke={listra} strokeWidth="16"/>}
   {padrao === 'horizontais' && faixasHorizontais(cores).map((f,i)=><rect key={i} x="0" y={10+f.y*86} width="120" height={f.altura*86+.25} fill={f.cor}/>)}

  </g>
  <path d={contorno} fill="none" stroke="#0c0c0c" strokeWidth="3" strokeLinejoin="round"/>
  <text x="60" y="69" textAnchor="middle" fill="#fff" stroke="#0c0c0c" strokeWidth="2.5" paintOrder="stroke" fontFamily="Oswald, sans-serif" fontSize="24" fontWeight="800">10</text>
 </svg>
}

export function CampoIdentidade({cores,padrao,nome}:{cores:string[];padrao:PadraoIdentidade;nome:string}){
 const canvas=useRef<HTMLCanvasElement>(null)
 useEffect(()=>{const el=canvas.current;if(!el)return;const draw=()=>{const w=el.clientWidth;if(!w)return;const h=w*.58,d=Math.min(window.devicePixelRatio||1,2);el.width=w*d;el.height=h*d;const c=el.getContext('2d');if(!c)return;c.scale(d,d);for(let i=0;i<10;i++){c.fillStyle=i%2?'#24783e':'#1d6b35';c.fillRect(w*i/10,0,w/10+1,h)}c.strokeStyle='#e7efcf';c.lineWidth=1;c.strokeRect(10,10,w-20,h-20);c.beginPath();c.moveTo(w/2,10);c.lineTo(w/2,h-10);c.stroke();c.beginPath();c.arc(w/2,h/2,h*.16,0,Math.PI*2);c.stroke();c.strokeRect(10,h*.29,w*.13,h*.42);c.strokeRect(w*.87-10,h*.29,w*.13,h*.42);const positions=[[.08,.5],[.22,.19],[.25,.4],[.25,.64],[.22,.84],[.41,.28],[.39,.7],[.5,.49],[.65,.16],[.7,.5],[.65,.84]];positions.forEach(([x,y],i)=>desenharMarcadorCampo2D(c,w*x,h*y,Math.max(7,w*.023),{name:'',color:cores[0],stripes:cores.slice(1),pattern:padrao,number:String(i+1),portrait:null,owned:false}));[[.92,.5],[.81,.23],[.81,.77],[.63,.35],[.58,.65],[.34,.5]].forEach(([x,y],i)=>desenharMarcadorCampo2D(c,w*x,h*y,Math.max(7,w*.023),{name:'',color:'#c2452f',number:String(i+1),portrait:null,owned:false}));c.fillStyle='#fff';c.beginPath();c.arc(w*.52,h*.56,3,0,7);c.fill()}
 draw()
 let frame = 0
 let observedWidth = el.clientWidth
 const observer = new ResizeObserver(() => {
  if (el.clientWidth === observedWidth) return
  observedWidth = el.clientWidth
  cancelAnimationFrame(frame)
  frame = requestAnimationFrame(draw)
 })
 observer.observe(el)
 return () => {
  observer.disconnect()
  cancelAnimationFrame(frame)
 }
 },[cores.join(','),padrao])
 return <div className="cip-pitch"><div className="cip-score"><span><Escudo nome={nome} size={25}/>{nome}</span><small>{tr('PROVADOR · CAMPO 2D','FITTING · 2D PITCH')}</small></div><canvas ref={canvas} role="img" aria-label={tr('Prévia do seu manto no Campo 2D','Your kit preview on the 2D pitch')} /><div className="cip-banner" style={{background:cores[0]}}><Escudo nome={nome} size={22}/><b>{nome}</b></div></div>
}
function SalaIdentidade({nome,tema,cor,escudo,mascote}:{nome:string;tema:string;cor:string;escudo?:ReactNode;mascote?:ReactNode}){
 const oficial = temaValido(tema)
 return <div className="cip-room" style={{'--cip-cor':oficial?.botao??cor} as CSSProperties}>
  <div className="cip-room-art">{oficial?<img src={oficial.escudo} alt=""/>:tema==='mascote'&&mascote?mascote:escudo??<Escudo nome={nome} size={170}/>}</div>
  <h3>{nome}</h3><small>{tr('SALA DE ESPERA · PRÉVIA','WAITING ROOM · PREVIEW')}</small><div className="cip-seats"><span>👑<small>{tr('Você','You')}</small></span><span>＋<small>{tr('Convidado','Guest')}</small></span><span>＋<small>{tr('Convidado','Guest')}</small></span></div>
 </div>
}
export function ClubeIdentidadePreview({ nome, temasNaLoja, onPlanos }: { nome: string; temasNaLoja: boolean; onPlanos?: () => void }){
 useMeuSocio();useIdentidadeRevision()
 const pode = usePodePersonalizar() // 🎨 04/12: aplicar é de quem tem plano (montar e experimentar é de todo mundo)
 const kits = meusKits()
 const salvo=lerIdentidadePrivada(nome),base=escudoDe(nome)
 const inicial:EscudoIdentidade={modo:'custom',shape:base.shape,pat:base.pat,c1:base.c1,c2:base.c2,simbolo:'nome',emoji:'🦇'}
 const [draft,setDraft]=useState<EscudoIdentidade>(salvo.escudo??inicial)
 const [origem,setOrigem]=useState<'original'|'auto'|'custom'>(salvo.escudo?.modo==='auto'?'auto':salvo.escudo?'custom':'original')
 const [cores,setCores]=useState<string[]>(salvo.camisa?.cores??kits?.k1??kits?.mantoBatismo??[base.c1,base.c2])
 const [padrao,setPadrao]=useState<PadraoIdentidade>(salvo.camisa?.padrao??'listras')
 const [tab,setTab]=useState<'escudo'|'manto'|'temas'|'onibus'|'bandeirao'>('escudo'),[slot,setSlot]=useState(0),[tema,setTema]=useState<string>('escudo'),[msg,setMsg]=useState('')
 const [favorito,setFavorito]=useState('')
 // Account reads may resolve after the dialog opens: do not replace an edited draft.
 const touched=useRef(false)
 useEffect(()=>{if(touched.current)return;setCores(salvo.camisa?.cores??kits?.k1??kits?.mantoBatismo??[base.c1,base.c2])},[kits])
 const update=(patch:Partial<EscudoIdentidade>)=>{touched.current=true;setOrigem('custom');setDraft(v=>({...v,modo:'custom',...patch}));setMsg('')}
 const display=<Escudo nome={nome} size={132} original={origem==='original'} automatic={origem==='auto'} design={origem==='custom'?draft:undefined}/>
 const commit = (patch: Partial<ClubeIdentidade>) => {
  if (pode === false) { setMsg(tr('🔒 Aplicar é de quem tem plano. Escolha um plano e seu clube aparece assim pra todo mundo.', '🔒 Applying needs a plan. Pick a plan and everyone will see your club like this.')); onPlanos?.(); return false }
  const ok = salvarIdentidadePrivada(nome, {...lerIdentidadePrivada(nome), ...patch})
  setMsg(ok
    ? tr('✅ Aplicado no seu clube. Fica na sua conta e todo mundo na sala vê.', '✅ Applied to your club. Saved to your account and everyone in the room sees it.')
    : tr('Não consegui guardar. Suas escolhas continuam aqui.', 'Could not save. Your choices remain here.'))
  return ok
 }
 const mascote = mascoteInteiraDoTime(nome)
 const currentDesign=origem==='original'?undefined:origem==='auto'?{...inicial,modo:'auto' as const}:draft
 const color=(c:string)=>{touched.current=true;if(tab==='escudo')update(slot===0?{c1:c}:slot===1?{c2:c}:{c3:c});else setCores(cs=>{const n=[...cs];n[slot]=c;return n})}
 const swatches=<><div className="cip-colorslots">{[0,1,2].map(i=><button key={i} type="button" aria-pressed={slot===i} onClick={()=>setSlot(i)}>{tr('Cor','Colour')} {i+1}<i style={{background:tab==='escudo'?[draft.c1,draft.c2,draft.c3??'#ffffff'][i]:cores[i]??'#ffffff'}}/></button>)}</div><div className="cip-palette">{CORES_IDENTIDADE.map(c=><button type="button" key={c} aria-label={tr('Escolher cor ','Choose colour ')+c} style={{background:c}} onClick={()=>color(c)}/>)}</div><label className="cip-inline">{tr('Outra cor','Other colour')}<input type="color" value={(tab==='escudo'?[draft.c1,draft.c2,draft.c3]:cores)[slot]??'#ffffff'} onChange={e=>color(e.target.value)}/></label></>
 return <section className={pode===false?'cip cip-trancado':'cip'} id="loja-identidade"><header><span className="cip-label">{tr('PERSONALIZAÇÃO','CUSTOMIZATION')}</span><h2>{tr('SEU CLUBE EM CAMPO.','YOUR CLUB ON THE PITCH.')}</h2><p>{tr('Experimente antes de aplicar. O original continua guardado.','Try before applying. Your original stays available.')}</p></header>{pode===false&&<div className="cip-cadeado"><span>🔒</span><p><b>{tr('Monte à vontade e veja como fica.','Build it freely and see how it looks.')}</b> {tr('Pra aplicar no seu clube, com escudo, manto, ônibus e bandeirão que a sala inteira vê, precisa de um plano.','To apply it to your club, with the crest, kit, coach and flag the whole room sees, you need a plan.')}</p>{onPlanos&&<button type="button" onClick={()=>{logApoio('🔒 personalizar clube → ver os planos');onPlanos()}}>{tr('⭐ Ver os planos','⭐ See the plans')}</button>}</div>}<div className="cip-tabs">{(['escudo','manto','temas','onibus','bandeirao'] as const).map((v,i)=><button type="button" aria-pressed={tab===v} key={v} onClick={()=>{setTab(v);setSlot(0);setMsg('')}}>{[tr('Escudo','Crest'),tr('Manto','Kit'),tr('Temas da sala','Room themes'),tr('Ônibus','Coach'),tr('Bandeirão','Giant flag')][i]}</button>)}</div>
 {tab==='escudo'&&<><div className="cip-crestpreview">{display}<div><h3>{nome}</h3><span>{origem==='original'?tr('Seu escudo atual','Your current crest'):origem==='auto'?tr('Automático do jogo','Game-generated crest'):tr('Experimentando mudanças','Trying changes')}</span></div></div><div className="cip-options"><button onClick={()=>{setOrigem('original');setMsg('')}} aria-pressed={origem==='original'}><Escudo nome={nome} original size={55}/>{tr('Meu original','My original')}</button><button onClick={()=>{setOrigem('auto');setMsg('')}} aria-pressed={origem==='auto'}><Escudo nome={nome} automatic size={55}/>{tr('Automático','Automatic')}</button><button onClick={()=>{setOrigem('custom');setMsg('')}} aria-pressed={origem==='custom'}><Escudo nome={nome} design={draft} size={55}/>{tr('Personalizar','Customize')}</button></div><h3>{tr('CORES DO ESCUDO','CREST COLOURS')}</h3>{swatches}<div className="cip-fields"><label>{tr('Formato','Shape')}<select value={draft.shape} onChange={e=>update({shape:Number(e.target.value)})}>{[tr('Clássico','Classic'),tr('Pontudo','Pointed'),tr('Redondo','Round'),tr('Ombro reto','Straight shoulders')].map((x,i)=><option key={x} value={i}>{x}</option>)}</select></label><label>{tr('Desenho','Pattern')}<select value={draft.pat} onChange={e=>update({pat:Number(e.target.value)})}>{[tr('Liso','Plain'),tr('Listras','Stripes'),tr('Faixa','Band'),tr('Diagonal','Diagonal'),tr('Duas metades','Halves'),tr('Aro','Ring'),tr('Ondas','Waves')].map((x,i)=><option key={x} value={i}>{x}</option>)}</select></label></div><h3>{tr('SÍMBOLO DO CLUBE','CLUB SYMBOL')}</h3><div className="cip-tabs"><button aria-pressed={draft.simbolo==='nome'} onClick={()=>update({simbolo:'nome'})}>{tr('Símbolo do nome','Name symbol')}</button><button aria-pressed={draft.simbolo==='inicial'} onClick={()=>update({simbolo:'inicial'})}>{tr('Inicial automática','Automatic initial')} · {base.letra}</button></div><p>{base.sim?tr('O desenho reconhecido pelo jogo é mantido ao mudar as cores.','The game’s recognized drawing stays when changing colours.'):tr('Este nome usa a inicial padrão. Você também pode escolher um emoji.','This name uses its standard initial. You can also choose an emoji.')}</p><div className="cip-emojis">{EMOJIS_IDENTIDADE.map(emoji=><button key={emoji} aria-label={emoji} aria-pressed={draft.simbolo==='emoji'&&draft.emoji===emoji} onClick={()=>update({simbolo:'emoji',emoji})}>{emoji}</button>)}</div><button className="cip-apply" onClick={()=>{commit({escudo:currentDesign})}}>{tr('APLICAR ESCUDO','APPLY CREST')}</button><button className="cip-link" onClick={()=>{const next={...lerIdentidadePrivada(nome)};delete next.escudo;if(salvarIdentidadePrivada(nome,next)){setOrigem('original');setDraft(inicial);setMsg(tr('Original restaurado.','Original restored.'))}}}>{tr('Voltar ao meu escudo original','Restore my original crest')}</button><button className="cip-link" onClick={()=>rolar('loja-escudo-clube')}>{kits?.escudo?tr('Você já tem arte exclusiva · ver opções','You own exclusive art · see options'):tr('Quer uma arte exclusiva? Ver escudo personalizado','Want exclusive art? See custom crest')}</button></>}
 {tab==='manto'&&<><CampoIdentidade cores={cores} padrao={padrao} nome={nome}/><div className="cip-kit-preview"><h3>{tr('CORES DA 1ª CAMISA','FIRST KIT COLOURS')}</h3><CamisaIdentidade cores={cores} padrao={padrao}/></div>{swatches}<div className="cip-tabs">{(['listras','liso','diagonal','horizontais'] as const).map((v,i)=><button key={v} aria-pressed={v===padrao} onClick={()=>setPadrao(v)}>{[tr('Listras','Stripes'),tr('Liso','Plain'),tr('Faixa diagonal','Diagonal band'),tr('Listras horizontais','Horizontal stripes')][i]}</button>)}</div><button className="cip-apply" onClick={()=>commit({camisa:{cores,padrao}})}>{tr('APLICAR MANTO','APPLY KIT')}</button><button className="cip-link" onClick={()=>{if(!commit({camisa:undefined}))return;setCores(kits?.k1??kits?.mantoBatismo??[base.c1,base.c2]);setPadrao('listras');setMsg(tr('Manto original restaurado.','Original kit restored.'))}}>{tr('Voltar ao manto original','Restore original kit')}</button><div className="cip-owned"><span>{kits?.tem1?tr('✓ 1ª camisa disponível','✓ First kit available'):tr('Personalize as cores do seu manto','Customize your kit colours')}</span><button className="cip-link" onClick={()=>rolar('loja-mantos')}>{kits?.tem2?tr('✓ Você tem a 2ª · gerenciar','✓ You own the second · manage'):tr('Ainda não tem a 2ª? Ver compra','No second kit? See purchase')}</button></div></>}
 {tab==='temas' && <>
  <SalaIdentidade nome={nome} tema={tema} cor={cores[0]} escudo={display} mascote={mascote}/>
  <div className="cip-themechoices">
   <button aria-pressed={tema==='escudo'} onClick={()=>setTema('escudo')}>🛡️ {tr('Tema Escudo','Crest theme')}<small>{tr('Incluído em qualquer plano ativo','Included with any active plan')}</small></button>
   {mascote && <button aria-pressed={tema==='mascote'} onClick={()=>setTema('mascote')}>🐾 {tr('Tema Mascote','Mascot theme')}</button>}
  </div>
  <label>{tr('Experimentar time de coração','Preview a favourite team')}
   <select value={favorito} onChange={e=>{setFavorito(e.target.value);if(e.target.value)setTema(`c:${e.target.value}`)}}>
    <option value="">{tr('Escolha um time','Choose a team')}</option>
    {CLUBES_TEMA_CORACAO.map(c=><option key={c.slug} value={c.slug}>{c.nome}</option>)}
   </select>
  </label>
  {tema==='escudo' ? <p>{tr('Para usar, crie uma sala e escolha Escudo do clube na sala de espera.','To use it, create a room and choose Club crest in the waiting room.')}</p> : temasNaLoja && <button className="cip-apply" onClick={()=>rolar('loja-temas')}>{tr('VER TEMAS NA LOJA','SEE THEMES IN THE SHOP')}</button>}
 </>}
 {tab==='bandeirao' && <BandeiraoPersonalizacao key={nome} nome={nome}/>}
 {tab==='onibus' && <OnibusPersonalizacao key={nome} nome={nome}/>}
  <p className="cip-message" role="status">{msg}</p><p className="cip-foot">{tr('Fica salvo na sua conta (vale em qualquer aparelho) e quem joga com você vê. Aplicar é de quem tem plano.','Saved to your account (any device) and whoever plays with you sees it. Applying needs a plan.')}</p></section>
}
