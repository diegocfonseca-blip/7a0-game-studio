import { faixasHorizontais } from './clube-identidade-model'

export type MarcadorCampo2D={pattern?:'listras'|'liso'|'diagonal'|'laterais'|'horizontais';name:string;color:string;number:string;portrait:HTMLImageElement|null;owned:boolean;step?:number;heading?:number;referee?:boolean;/** 👕 06/11: os detalhes da camisa (2ª/3ª cor do manto) em listras finas; o corpo continua `color` */stripes?:string[];/** 🐍 02/12: listras DEITADAS (clube que tem argolas, ex. Tricolor do Arruda) */deitadas?:boolean}
const INK='#0C0C0C',font=(px:number,weight=700)=>`${weight} ${Math.round(px)}px Oswald, "Arial Narrow", Arial, sans-serif`
/** The same inexpensive 2D artwork on the existing canvas and on map markers. */
export function desenharMarcadorCampo2D(cx:CanvasRenderingContext2D,X:number,Y:number,R:number,m:MarcadorCampo2D){
 const camisa=m.color,n=parseInt((camisa||'#888888').replace('#','').slice(0,6).padEnd(6,'8'),16),tinta=m.deitadas?'#fff':((n>>16)&255)*.299+((n>>8)&255)*.587+(n&255)*.114>160?INK:'#fff',im=m.portrait,temRosto=!!(im?.complete&&im.naturalWidth)
 // Peça de botão: base espessa, sombra e aro; sem pés/corpo humano.
 cx.beginPath();cx.ellipse(X+1,Y+R*.53,R*1.08,R*.62,0,0,7);cx.fillStyle='rgba(0,0,0,.28)';cx.fill()
 cx.beginPath();cx.arc(X,Y+2,R+1,0,7);cx.fillStyle='#111913';cx.fill()
 cx.save();cx.beginPath();cx.arc(X,Y,R,0,7);cx.closePath();cx.fillStyle=camisa;cx.fill();cx.clip()
 if(temRosto){cx.fillStyle='#fff';cx.fillRect(X-R,Y-R,R*2,R*2);cx.drawImage(im!,im!.naturalWidth*.29,im!.naturalHeight*.02,im!.naturalWidth*.42,im!.naturalWidth*.42,X-R,Y-R,R*2,R*2)}
 else{
  // 👕 manto: duas listras da 2ª cor (e um filete da 3ª no meio delas) — o corpo segue a principal, o número por cima com contorno
  const ls=m.stripes??[]
  if(m.pattern==='liso'){}
  else if(m.pattern==='horizontais'||m.pattern==='laterais'){
   // Faixas deitadas atravessam a peça toda, não só as bordas.
   for(const f of faixasHorizontais([camisa,...ls])){cx.fillStyle=f.cor;cx.fillRect(X-R,Y-R+f.y*R*2,R*2,f.altura*R*2+.25)}
  }
  else if(m.pattern==='diagonal'){cx.save();cx.translate(X,Y);cx.rotate(-Math.PI/4);cx.fillStyle=ls[0]??camisa;cx.fillRect(-R*.25,-R*2,R*.5,R*4);cx.restore()}
  else if(m.deitadas){
   // 🐍 02/12 (arte do Tricolor do Arruda que o dono mandou): fundo CLARO, faixa ESCURA em cima, faixa da 3ª cor embaixo e o
   // claro sempre no meio — o preto NUNCA encosta no vermelho. Vale pras duas camisas (a peça é a mesma na arte).
   const lum=(c:string)=>{const v=parseInt((c||'#888888').replace('#','').slice(0,6).padEnd(6,'8'),16);return ((v>>16)&255)*.299+((v>>8)&255)*.587+(v&255)*.114}
   const cs=[camisa,...ls].filter(Boolean),ord=[...cs].sort((a,b)=>lum(a)-lum(b)),escuro=ord[0],claro=ord[ord.length-1],outro=cs.find(c=>c!==escuro&&c!==claro)??escuro
   cx.fillStyle=claro;cx.fillRect(X-R,Y-R,R*2,R*2)
   // as duas peças da arte do dono: 1ª (corpo escuro) = argolas de cima a baixo (preto·branco·vermelho·branco·preto·branco·vermelho)
   // · 2ª (corpo claro) = branca com UMA faixa preta acima do meio e UMA vermelha abaixo
   if(lum(camisa)<=lum(claro)-1){const seq=[escuro,claro,outro,claro,escuro,claro,outro],h=R*2/seq.length;seq.forEach((c,i)=>{cx.fillStyle=c;cx.fillRect(X-R,Y-R+i*h,R*2,h+.5)})}
   else{cx.fillStyle=escuro;cx.fillRect(X-R,Y-R*.44,R*2,R*.36);cx.fillStyle=outro;cx.fillRect(X-R,Y+R*.12,R*2,R*.36)}
  }else{
  if(ls[0]){cx.fillStyle=ls[0];cx.fillRect(X-R*.62,Y-R,R*.3,R*2);cx.fillRect(X+R*.32,Y-R,R*.3,R*2)}
  if(ls[1]){cx.fillStyle=ls[1];cx.fillRect(X-R*.32,Y-R,R*.12,R*2);cx.fillRect(X+R*.2,Y-R,R*.12,R*2)}
  }
  cx.fillStyle='rgba(0,0,0,.22)';cx.fillRect(X-R,Y-R,R*2,R*.48);cx.font=font(R*1.05,800);cx.textAlign='center'
  if(ls.length&&!m.referee){cx.lineWidth=Math.max(1.5,R*.16);cx.lineJoin='round';cx.strokeStyle=tinta===INK?'rgba(255,255,255,.85)':'rgba(0,0,0,.7)';cx.strokeText(m.number,X,Y+R*.42)}
  cx.fillStyle=m.referee?'#FFE600':tinta;cx.fillText(m.number,X,Y+R*.42)}
 cx.restore();cx.beginPath();cx.arc(X,Y,R,0,7);cx.lineWidth=temRosto?3.5:2;cx.strokeStyle=m.referee?'#FFE600':temRosto?camisa:INK;cx.stroke()
 cx.beginPath();cx.arc(X,Y,R*.84,Math.PI*1.08,Math.PI*1.75);cx.lineWidth=Math.max(1,R*.11);cx.strokeStyle='rgba(255,255,255,.55)';cx.stroke()
 if(m.heading!=null&&!m.referee){cx.beginPath();cx.arc(X,Y,R+.8,m.heading-.17,m.heading+.17);cx.lineWidth=2;cx.strokeStyle=tinta;cx.stroke()}
 if(temRosto){cx.beginPath();cx.arc(X,Y,R+2.2,0,7);cx.lineWidth=1.5;cx.strokeStyle='#fff';cx.stroke()}
 if(m.owned){cx.beginPath();cx.arc(X,Y,R+3.5,0,7);cx.lineWidth=2;cx.strokeStyle='rgba(255,255,255,.95)';cx.setLineDash([4,3]);cx.stroke();cx.setLineDash([]);cx.fillStyle='#fff';cx.beginPath();cx.moveTo(X,Y-R-7);cx.lineTo(X-5,Y-R-14);cx.lineTo(X+5,Y-R-14);cx.closePath();cx.fill()}
 if(m.name)desenharNomeCampo2D(cx,X,Y,R,m.name)
}
/** A faixinha do nome embaixo do boneco. Separada pra poder ser desenhada DEPOIS de todos os bonecos (aí ninguém tampa o nome). */
export function desenharNomeCampo2D(cx:CanvasRenderingContext2D,X:number,Y:number,R:number,name:string){
 const nm=name.length>13?name.split(' ').slice(-1)[0]:name;cx.font=font(Math.max(8,R*.72));const w=cx.measureText(nm).width+6;cx.fillStyle='rgba(0,0,0,.6)';cx.fillRect(X-w/2,Y+R+1,w,R*.95);cx.fillStyle='#fff';cx.textAlign='center';cx.fillText(nm,X,Y+R+R*.78)
}
