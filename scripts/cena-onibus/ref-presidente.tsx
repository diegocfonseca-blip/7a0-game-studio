// 🧪 gera a IMAGEM DE REFERÊNCIA pro Tripo: o presidente de frente, careca e sem barba, com a roupa pedida (o 3D sai disso)
import {comporPresidenteOriginal} from '../../src/escalacao/presidente-textura-original'
const q=new URLSearchParams(location.search)
;(async()=>{
 const a=await comporPresidenteOriginal({version:5,name:'Ref',outfit:q.get('roupa')||'terno',appearance:{version:22,hair:q.get('cabelo')||'none',beard:q.get('barba')||'none',skinTone:q.get('pele')||'light',accessories:[]}} as any,'standing')
 const b=a.bounds,m=80,c=document.createElement('canvas');c.width=b.right-b.left+m*2;c.height=b.bottom-b.top+m*2
 const g=c.getContext('2d')!;g.fillStyle='#ffffff';g.fillRect(0,0,c.width,c.height);g.drawImage(a.canvas,-b.left+m,-b.top+m)
 document.body.appendChild(c);(window as any).pronto=true
})()
