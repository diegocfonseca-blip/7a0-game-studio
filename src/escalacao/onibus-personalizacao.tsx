import { useEffect, useRef, useState } from 'react'
import { Escudo } from './escudos'
import { coresDoClube, useImagemDoNo } from './cenas-sala'
import { CORES_IDENTIDADE, type OnibusIdentidade } from './clube-identidade-model'
import { lerIdentidadePrivada, salvarIdentidadePrivada, podePersonalizar } from './clube-identidade-private'
import { tr } from './lang'
import type { VistaOnibus } from './onibus-provador-3d'

function VistaPlana({pintura:p,vista,img}:{pintura:OnibusIdentidade;vista:VistaOnibus;img:CanvasImageSource|null}){
 const canvas=useRef<HTMLCanvasElement>(null)
 useEffect(()=>{const g=canvas.current?.getContext('2d');if(!g||!img)return
  g.clearRect(0,0,720,300);g.fillStyle='#13261b';g.fillRect(0,0,720,300)
  const [a,b,c=b]=p.cores,lado=vista==='lateral',teto=vista==='teto'
  const x=lado?48:teto?220:270,y=teto?22:50,w=lado?624:teto?280:180,h=teto?256:195
  g.fillStyle=a;g.strokeStyle='#0c0c0c';g.lineWidth=5;g.beginPath();g.roundRect(x,y,w,h,18);g.fill();g.stroke()
  if(!teto){g.fillStyle='#152a32';g.fillRect(x+8,y+10,w-16,lado?65:42)}
  g.fillStyle=b
  if(p.padrao==='faixa'){if(teto)g.fillRect(x+w*.35,y+3,w*.3,h-6);else g.fillRect(x+3,y+h*.7,w-6,h*.18)}
  if(p.padrao==='linhas')for(const [v,color]of [[.76,b],[.87,c]] as const){g.fillStyle=color;if(teto)g.fillRect(x+w*v,y+3,w*.035,h-6);else g.fillRect(x+3,y+h*v,w-6,h*.035)}
  const cy=teto?150:lado?167:170,hh=teto?125:lado?120:110
  g.fillStyle='#f4ecd6';g.strokeStyle='#0c0c0c';g.lineWidth=3;g.beginPath();g.ellipse(360,cy,hh*.56,hh*.56,0,0,Math.PI*2);g.fill();g.stroke()
  const im=img as HTMLImageElement,ww=hh*(im.naturalWidth||im.width)/(im.naturalHeight||im.height);g.drawImage(img,360-ww/2,cy-hh/2,ww,hh)
  if(lado){for(const xx of [170,550]){g.fillStyle='#151d20';g.beginPath();g.arc(xx,246,27,0,7);g.fill();g.fillStyle='#bcc1bd';g.beginPath();g.arc(xx,246,13,0,7);g.fill()}}
  if(vista==='tras'){g.fillStyle='#ed4233';g.fillRect(x+8,220,10,20);g.fillRect(x+w-18,220,10,20)}
 },[img,JSON.stringify(p),vista])
 return <canvas ref={canvas} width={720} height={300} aria-label={tr('Prévia das cores e escudo no ônibus','Coach colours and crest preview')} style={{width:'100%',height:'auto',display:'block',borderRadius:10}}/>
}

export function Vista({nome,pintura,vista}:{nome:string;pintura:OnibusIdentidade;vista:VistaOnibus}){
 const escudo=useImagemDoNo(<Escudo nome={nome} size={256}/>),canvas=useRef<HTMLCanvasElement>(null)
 const rig=useRef<ReturnType<typeof import('./onibus-provador-3d')['montarProvadorOnibus']>|null>(null)
 const [erro,setErro]=useState(false)
 useEffect(()=>{let ativo=true;setErro(false);if(!escudo.img||!canvas.current)return
  import('./onibus-provador-3d').then(m=>{if(!ativo||!canvas.current)return;const r=m.montarProvadorOnibus(canvas.current,pintura,escudo.img!);rig.current=r;r.vista(vista)}).catch(()=>{if(ativo)setErro(true)})
  return()=>{ativo=false;rig.current?.dispose();rig.current=null}
 },[escudo.img,JSON.stringify(pintura)]) // o escudo usa o desenho atual; nada é redesenhado à mão
 useEffect(()=>{rig.current?.vista(vista)},[vista])
 return <>{escudo.el}<canvas ref={canvas} aria-label={tr('Seu ônibus da final em 3D','Your final coach in 3D')} style={{width:'100%',height:230,display:erro?'none':'block',borderRadius:10,background:'#13261b'}}/>{erro&&<><VistaPlana pintura={pintura} vista={vista} img={escudo.img}/><p>{tr('Prévia 2D: o 3D não está disponível neste aparelho.','2D preview: 3D is unavailable on this device.')}</p></>}</>
}
export function OnibusPersonalizacao({nome}:{nome:string}){
 const inicial:OnibusIdentidade={cores:coresDoClube(nome),padrao:'faixa'}
 const [p,setP]=useState<OnibusIdentidade>(()=>lerIdentidadePrivada(nome).onibus??inicial)
 const [slot,setSlot]=useState(0),[vista,setVista]=useState<VistaOnibus>('lateral'),[msg,setMsg]=useState('')
 function cor(c:string){setP(v=>{const cores=[...v.cores];cores[slot]=c;return{...v,cores}});setMsg('')}
 return <div><h3>{tr('SEU ESCUDO VIAJA COM O TIME','YOUR CREST TRAVELS WITH THE TEAM')}</h3><p>{tr('Escudo sempre nas duas laterais, na traseira e no teto.','Your crest stays on both sides, the rear and the roof.')}</p><Vista nome={nome} pintura={p} vista={vista}/><div className="cip-tabs">{(['lateral','tras','teto'] as const).map((v,i)=><button key={v} type="button" aria-pressed={vista===v} onClick={()=>setVista(v)}>{[tr('Lateral','Side'),tr('Traseira','Rear'),tr('Teto','Roof')][i]}</button>)}</div><div className="cip-colorslots">{[0,1,2].map(i=><button key={i} type="button" aria-pressed={slot===i} onClick={()=>setSlot(i)}>{tr('Cor','Colour')} {i+1}<i style={{background:p.cores[i]??p.cores[1]}}/></button>)}</div><div className="cip-palette">{CORES_IDENTIDADE.map(c=><button key={c} type="button" aria-label={tr('Escolher cor ','Choose colour ')+c} style={{background:c}} onClick={()=>cor(c)}/>)}</div><label className="cip-inline">{tr('Outra cor','Other colour')}<input type="color" value={p.cores[slot]??p.cores[1]} onChange={e=>cor(e.target.value)}/></label><div className="cip-tabs">{(['liso','faixa','linhas'] as const).map((v,i)=><button key={v} type="button" aria-pressed={p.padrao===v} onClick={()=>{setP(s=>({...s,padrao:v}));setMsg('')}}>{[tr('Liso','Plain'),tr('Faixa','Band'),tr('Linhas','Lines')][i]}</button>)}</div><button className="cip-apply" type="button" onClick={()=>{const ok=salvarIdentidadePrivada(nome,{...lerIdentidadePrivada(nome),onibus:p});setMsg(podePersonalizar()===false?tr('🔒 Aplicar é de quem tem plano. Escolha um plano na Loja e todo mundo vê seu clube assim.','🔒 Applying needs a plan. Pick one in the Shop and everyone sees your club like this.'):ok?tr('✅ Ônibus aplicado no seu clube: todo mundo na sala vê.','✅ Coach applied to your club: everyone in the room sees it.'):tr('Não consegui guardar a escolha.','Could not save your choice.'))}}>{tr('APLICAR ÔNIBUS','APPLY COACH')}</button><button className="cip-link" type="button" onClick={()=>{const salvo={...lerIdentidadePrivada(nome)};delete salvo.onibus;const ok=salvarIdentidadePrivada(nome,salvo);if(ok){setP(inicial);setMsg(tr('Ônibus automático restaurado.','Automatic coach restored.'))}}}>{tr('Voltar ao ônibus automático','Restore automatic coach')}</button><p className="cip-message" role="status">{msg}</p></div>
}
