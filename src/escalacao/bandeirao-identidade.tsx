import { useState, type CSSProperties, type ReactNode } from 'react'
import { Escudo } from './escudos'
import { CORES_IDENTIDADE, fundoBandeirao, type OnibusIdentidade } from './clube-identidade-model'
import { coresDoClube } from './cenas-sala'
import { lerIdentidadePrivada, salvarIdentidadePrivada } from './clube-identidade-private'
import { tr } from './lang'


export function ArteBandeirao({nome,pintura,escudo,style}:{nome:string;pintura:OnibusIdentidade;escudo?:ReactNode;style?:CSSProperties}){
 return <div role="img" aria-label={tr('Bandeirão de ','Giant flag of ')+nome} style={{background:fundoBandeirao(pintura),minHeight:140,display:'flex',alignItems:'center',justifyContent:'center',border:'3px solid #0c0c0c',borderRadius:8,boxShadow:'3px 3px 0 #0c0c0c',...style}}><span style={{display:'flex',alignItems:'center',justifyContent:'center',background:'#f4ecd6',border:'2px solid #0c0c0c',borderRadius:'50%',padding:10}}>{escudo??<Escudo nome={nome} size={92}/>}</span></div>
}
export function BandeiraoPersonalizacao({nome}:{nome:string}){
 const inicial:OnibusIdentidade={cores:coresDoClube(nome),padrao:'faixa'}
 const [p,setP]=useState<OnibusIdentidade>(()=>lerIdentidadePrivada(nome).bandeirao??inicial),[slot,setSlot]=useState(0),[msg,setMsg]=useState('')
 function cor(c:string){setP(s=>{const cores=[...s.cores];cores[slot]=c;return{...s,cores}});setMsg('')}
 return <div><h3>{tr('SUA TORCIDA, SUAS CORES','YOUR SUPPORTERS, YOUR COLOURS')}</h3><p>{tr('O escudo permanece no centro. A pintura não muda o uniforme do time.','The crest stays in the centre. The paint does not change your kit.')}</p><ArteBandeirao nome={nome} pintura={p}/><div className="cip-colorslots">{[0,1,2].map(i=><button type="button" key={i} aria-pressed={slot===i} onClick={()=>setSlot(i)}>{tr('Cor','Colour')} {i+1}<i style={{background:p.cores[i]??p.cores[1]}}/></button>)}</div><div className="cip-palette">{CORES_IDENTIDADE.map(c=><button type="button" key={c} aria-label={tr('Escolher cor ','Choose colour ')+c} style={{background:c}} onClick={()=>cor(c)}/>)}</div><label className="cip-inline">{tr('Outra cor','Other colour')}<input type="color" value={p.cores[slot]??p.cores[1]} onChange={e=>cor(e.target.value)}/></label><div className="cip-tabs">{(['liso','faixa','linhas'] as const).map((v,i)=><button type="button" key={v} aria-pressed={p.padrao===v} onClick={()=>setP(s=>({...s,padrao:v}))}>{[tr('Liso','Plain'),tr('Faixa','Band'),tr('Linhas','Lines')][i]}</button>)}</div><button className="cip-apply" type="button" onClick={()=>{const ok=salvarIdentidadePrivada(nome,{...lerIdentidadePrivada(nome),bandeirao:p});setMsg(ok?tr('Bandeirão aplicado neste aparelho.','Giant flag applied on this device.'):tr('Não consegui guardar sua escolha.','Could not save your choice.'))}}>{tr('APLICAR BANDEIRÃO','APPLY GIANT FLAG')}</button><button type="button" className="cip-link" onClick={()=>{const salvo={...lerIdentidadePrivada(nome)};delete salvo.bandeirao;if(salvarIdentidadePrivada(nome,salvo)){setP(inicial);setMsg(tr('Bandeirão automático restaurado.','Automatic giant flag restored.'))}}}>{tr('Voltar ao bandeirão automático','Restore automatic giant flag')}</button><p className="cip-message" role="status">{msg}</p></div>
}
