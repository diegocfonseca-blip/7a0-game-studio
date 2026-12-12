// 🚌 CHEGADA DA FINAL em 3D, montada AO VIVO no aparelho (01/12, Diego: só ele e o Futpoint por enquanto).
// Os dois ônibus dos finalistas, caracterizados (cores, escudo, frase), chegando lado a lado ao estádio. Sem cidade, sem NPC.
import * as THREE from 'three'
import {criarOnibusEquipe} from '../presidencia-onibus-equipe'
import {identidadeDoMeuClube} from '../clube-identidade-private'
import {pintarOnibusClube} from '../onibus-pintura'
import {ownerPresentationEnabled} from '../online-preview'
import {COMPS,type CompId} from '../competicoes-visual'

export type TimeFinal={nome:string,c1:string,c2:string,escudo?:CanvasImageSource|null}
export const FINAL_DUR=8 // 02/12 (Diego: "pode deixar com 8… só pode ir pro jogo quando acabar ou ele pular"): 8 s, e o dono segura o apito até acabar
export async function montarFinal(canvas:HTMLCanvasElement,A0:TimeFinal,B0:TimeFinal,comp:CompId,lite=false){
const W=canvas.clientWidth||640,H=canvas.clientHeight||480,T=FINAL_DUR
type Time={nome:string,c1:string,c2:string}
const A:Time={nome:A0.nome.toUpperCase(),c1:A0.c1,c2:A0.c2},B:Time={nome:B0.nome.toUpperCase(),c1:B0.c1,c2:B0.c2}
const TEMA=COMPS[comp]??COMPS.liga
const r=new THREE.WebGLRenderer({canvas,antialias:!lite});r.setPixelRatio(Math.min(window.devicePixelRatio||1,lite?1.25:1.75));r.setSize(W,H,false);r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap
r.outputColorSpace=THREE.SRGBColorSpace;r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=1.05
const s=new THREE.Scene()
// céu de fim de tarde (final é sempre no fim do dia)
{const c=document.createElement('canvas');c.width=4;c.height=256;const g=c.getContext('2d')!;const gr=g.createLinearGradient(0,0,0,256);gr.addColorStop(0,'#3a5fa8');gr.addColorStop(.55,'#f0a35e');gr.addColorStop(1,'#ffd9a0');g.fillStyle=gr;g.fillRect(0,0,4,256);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;s.background=t}
s.fog=new THREE.Fog('#f2b98a',140,360)
const cam=new THREE.PerspectiveCamera(46,W/H,.3,900)
s.add(new THREE.HemisphereLight('#ffe9cf','#4a5f33',1.0))
const sun=new THREE.DirectionalLight('#ffd2a0',2.6);sun.position.set(-70,60,30);sun.castShadow=true;sun.shadow.mapSize.set(lite?1024:2048,lite?1024:2048)
Object.assign(sun.shadow.camera,{left:-50,right:50,top:50,bottom:-50,far:300});s.add(sun);s.add(sun.target)

let seed=11;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647
const mats=new Map<string,THREE.MeshStandardMaterial>()
const M=(c:string,o:any={})=>{const k=c+JSON.stringify(o);if(!mats.has(k))mats.set(k,new THREE.MeshStandardMaterial({color:c,roughness:.85,...o}));return mats.get(k)!}
const plane=(w:number,d:number,m:THREE.Material,x:number,y:number,z:number)=>{const g=new THREE.Mesh(new THREE.PlaneGeometry(w,d),m);g.rotation.x=-Math.PI/2;g.position.set(x,y,z);g.receiveShadow=true;s.add(g);return g}
const box=(w:number,h:number,d:number,m:THREE.Material,x:number,y:number,z:number,p:THREE.Object3D=s)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);b.position.set(x,y,z);b.castShadow=b.receiveShadow=true;p.add(b);return b}
const tex=(w:number,h:number,draw:(g:CanvasRenderingContext2D)=>void)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d')!);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t}

// escudo genérico (time sem batismo): o mesmo jeitão de escudo simples, com as iniciais
function escudoGenerico(t:Time,g:CanvasRenderingContext2D,x:number,y:number,w:number,h:number){
 g.save();g.translate(x,y);const p=new Path2D();p.moveTo(0,0);p.lineTo(w,0);p.lineTo(w,h*.55);p.quadraticCurveTo(w,h*.85,w/2,h);p.quadraticCurveTo(0,h*.85,0,h*.55);p.closePath()
 g.fillStyle=t.c2;g.fill(p);g.lineWidth=w*.07;g.strokeStyle='#0c0c0c';g.stroke(p);g.clip(p)
 g.fillStyle=t.c1;for(let i=0;i<5;i+=2)g.fillRect(w*i/5,0,w/5,h)
 g.fillStyle=t.c2;g.fillRect(0,h*.3,w,h*.28);g.fillStyle='#0c0c0c';g.font=`900 ${h*.22}px Oswald, Impact, sans-serif`;g.textAlign='center';g.textBaseline='middle'
 g.fillText(t.nome.split(' ').map(p=>p[0]).join('').slice(0,3),w/2,h*.45);g.restore()}
function desenhaEscudo(t:Time,img:any,g:CanvasRenderingContext2D,cx:number,cy:number,hh:number){
 if(img){const w=hh*img.width/img.height;g.drawImage(img,cx-w/2,cy-hh/2,w,hh)}else escudoGenerico(t,g,cx-hh*.42,cy-hh/2,hh*.84,hh)}

// ---------- chão ----------
plane(700,700,M('#567f37'),0,0,0)
plane(14,380,M('#34383b'),0,.02,30)
for(const x of [-9.5,9.5])plane(5,380,M('#c9c0ab'),x,.03,30)
for(let z=200;z>-110;z-=9)plane(.35,4,M('#f4f0e0'),0,.04,z)
// faixa de pedestre na porta
for(let x=-6;x<=6;x+=1.6)plane(.9,6,M('#f4f0e0'),x,.05,-96)

// ---------- estádio ----------
const st=new THREE.Group();st.position.set(0,0,-178);s.add(st)
const ring=new THREE.Mesh(new THREE.CylinderGeometry(62,66,26,72,1,true),M('#ddd6c8',{side:THREE.DoubleSide}));ring.position.y=13;ring.castShadow=true;st.add(ring)
const cob=new THREE.Mesh(new THREE.TorusGeometry(64,3.2,8,72),M('#f4f4f0'));cob.rotation.x=Math.PI/2;cob.position.y=26.5;st.add(cob)
for(let a=0;a<72;a++){const ang=a/72*Math.PI*2;box(1.3,26,1.3,M('#b7ae9e'),Math.sin(ang)*66.4,13,Math.cos(ang)*66.4,st)}
for(const [k,y] of [5,9,13,17,21].entries()){const t=new THREE.Mesh(new THREE.TorusGeometry(66.7,.55,4,72),M([A.c2,B.c1,'#ffc400',B.c1,A.c2][k]));t.position.y=y;t.rotation.x=Math.PI/2;st.add(t)}
// portão + letreiro FINAL
box(24,14,4,M('#262a2d'),0,7,-108);box(16,10.5,4.3,M('#0b0d0e'),0,5.2,-108)
const letreiro=tex(1024,160,g=>{g.fillStyle='#ffc400';g.fillRect(0,0,1024,160);g.strokeStyle='#0c0c0c';g.lineWidth=14;g.strokeRect(7,7,1010,146);g.fillStyle='#0c0c0c';g.font='900 104px Oswald, Impact, sans-serif';g.textAlign='center';g.textBaseline='middle';let f=104;g.font=`900 ${f}px Oswald, Impact, sans-serif`;const tx='★ FINAL · '+TEMA.nome[0].toUpperCase()+' ★';while(g.measureText(tx).width>960&&f>40){f-=4;g.font=`900 ${f}px Oswald, Impact, sans-serif`}g.fillText(tx,512,86)})
const let3=new THREE.Mesh(new THREE.PlaneGeometry(26,4),new THREE.MeshStandardMaterial({map:letreiro,emissive:'#ffffff',emissiveMap:letreiro,emissiveIntensity:.45}));let3.position.set(0,16,-105.7);s.add(let3)
// torres de luz acesas
const torres:THREE.Mesh[]=[]
for(const [x,z] of [[-72,-150],[72,-150],[-72,-250],[72,-250]]){box(1.6,58,1.6,M('#6f6f6f'),x,29,z);torres.push(box(10,6,1.6,M('#fffbe6',{emissive:'#fff6cc',emissiveIntensity:1.4}),x,59,z))}

// ---------- prédios e árvores (escala) ----------
for(let z=200;z>-60;z-=14)for(const sd of [-1,1]){if(rnd()<.45){const t=new THREE.Mesh(new THREE.ConeGeometry(2.6,7,8),M('#2d662a'));t.position.set(sd*(26+rnd()*3),5,z);t.castShadow=true;s.add(t);box(.5,2,.5,M('#5b3d24'),t.position.x,1,z)}else{const h=8+rnd()*20;box(10,h,11,M(['#e6dcc6','#d8c3a5','#c9d3da','#efe6d2'][Math.floor(rnd()*4)]),sd*(32+rnd()*4),h/2,z)}}

// ---------- faixa grande atravessando a avenida ----------
const faixaRua=(z:number,txt:string,c1:string,c2:string)=>{for(const x of [-12.8,12.8])box(.3,14,.3,M('#444'),x,7,z)
 const t=tex(1024,128,g=>{g.fillStyle=c1;g.fillRect(0,0,1024,128);g.fillStyle=c2;g.font='900 84px Oswald, Impact, sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,512,70)})
 const m=new THREE.Mesh(new THREE.PlaneGeometry(25.4,3,24,1),new THREE.MeshStandardMaterial({map:t,side:THREE.DoubleSide}));m.position.set(0,12.6,z);m.castShadow=true;s.add(m);return m}
const faixas=[faixaRua(60,'É DIA DE FINAL!','#c2452f','#fff'),faixaRua(-30,'O MUNDO TODO TÁ OLHANDO','#0c0c0c','#ffc400')]

// ---------- torcedores (gente de verdade, não pino) ----------
const PELE=['#f1c9a5','#d9a37c','#a8714d','#7a4a2c','#5a3520']
type Fan={g:THREE.Group,armL:THREE.Object3D,armR:THREE.Object3D,ph:number,pula:number,flag?:THREE.Mesh}
const fans:Fan[]=[],flags:THREE.Mesh[]=[]
const bandeiraTex=new Map<string,THREE.Texture>()
const bandeiraAnterior=(t:Time)=>{if(!bandeiraTex.has(t.nome))bandeiraTex.set(t.nome,tex(256,160,g=>{g.fillStyle=t.c1;g.fillRect(0,0,256,160);g.fillStyle=t.c2;for(let i=0;i<4;i++)g.fillRect(0,i*40+20,256,20);g.fillStyle=t.c1;g.beginPath();g.arc(128,80,42,0,7);g.fill();g.fillStyle=t.c2;g.font='900 34px Oswald, Impact, sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(t.nome.split(' ')[0].slice(0,6),128,82)}));return bandeiraTex.get(t.nome)!}
const bandeira=(t:Time)=>{if(!ownerPresentationEnabled())return bandeiraAnterior(t);if(!bandeiraTex.has(t.nome))bandeiraTex.set(t.nome,tex(256,160,g=>{
 const p=identidadeDoMeuClube(t.nome).bandeirao,cores=p?.cores??[t.c1,t.c2],[c1,c2,c3=c2]=cores
 g.fillStyle=c1;g.fillRect(0,0,256,160)
 if(!p){g.fillStyle=c2;for(let i=0;i<4;i++)g.fillRect(0,i*40+26,256,12)}
 else if(p.padrao==='faixa'){g.fillStyle=c2;g.fillRect(0,58,256,44)}
 else if(p.padrao==='linhas'){g.fillStyle=c2;g.fillRect(0,116,256,7);g.fillStyle=c3;g.fillRect(0,136,256,6)}
 g.fillStyle='#f4ecd6';g.beginPath();g.arc(128,80,57,0,7);g.fill();g.strokeStyle='#0c0c0c';g.lineWidth=2;g.stroke()
 desenhaEscudo(t,t===A?A0.escudo:B0.escudo,g,128,80,101)
 }));return bandeiraTex.get(t.nome)!}
function torcedor(t:Time,x:number,z:number,olhaX:number){
 const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=Math.atan2(olhaX-x,0)+ (rnd()-.5)*.6;s.add(g)
 const camisa=rnd()<.7?t.c1:t.c2,pele=M(PELE[Math.floor(rnd()*PELE.length)])
 const calca=M(['#23262b','#3a4a6a','#55606a','#2a2a2a'][Math.floor(rnd()*4)])
 const esc=.9+rnd()*.25;g.scale.setScalar(esc)
 box(.22,.85,.24,calca,-.13,.43,0,g);box(.22,.85,.24,calca,.13,.43,0,g)
 box(.6,.72,.32,M(camisa),0,1.22,0,g)
 if(camisa===t.c1&&t.c2)box(.61,.12,.33,M(t.c2),0,1.3,0,g) // listra da camisa
 const cab=new THREE.Mesh(new THREE.SphereGeometry(.2,10,8),pele);cab.position.y=1.8;cab.castShadow=true;g.add(cab)
 if(rnd()<.35)box(.42,.12,.42,M(rnd()<.5?t.c1:t.c2),0,1.98,0,g) // boné
 const braco=(sx:number)=>{const piv=new THREE.Group();piv.position.set(sx*.38,1.52,0);g.add(piv);box(.16,.7,.16,M(camisa),0,.3,0,piv);const m=new THREE.Mesh(new THREE.SphereGeometry(.09,6,5),pele);m.position.y=.7;piv.add(m);return piv}
 const armL=braco(-1),armR=braco(1)
 const f:Fan={g,armL,armR,ph:rnd()*6.28,pula:rnd()<.45?1:0}
 if(rnd()<.32){ // bandeira na mão
  const mastro=box(.05,2.6,.05,M('#ddd'),0,1.3,0,armR)
  const geo=new THREE.PlaneGeometry(1.6,1,10,4);geo.translate(.8,0,0)
  const fl=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({map:bandeira(t),side:THREE.DoubleSide,roughness:.9}));fl.position.set(0,2.15,0);fl.castShadow=true;mastro.add(fl)
  ;(fl.userData as any).base=Float32Array.from(geo.attributes.position.array as Float32Array);f.flag=fl;flags.push(fl)
 } else if(rnd()<.25){ // cachecol esticado acima da cabeça
  const c=box(1.3,.18,.04,M(t.c2==='#f0efef'?'#f0efef':t.c2),0,2.35,.1,g);c.userData.cachecol=1}
 fans.push(f);return f}
// alas: casa (esquerda) e visitante (direita), mais gente perto do portão
for(let i=0;i<(lite?220:420);i++){const sd=i%2?1:-1,t=sd<0?A:B;const z=-104+Math.pow(rnd(),1.7)*170;const x=sd*(8.2+rnd()*(z<-80?6:4.5));torcedor(t,x,z,0)}
// grupo misturado em frente ao portão (atrás da grade)
for(const x of [-12,12])for(let k=0;k<8;k++)box(.08,1.1,.08,M('#222'),x>0?7+k*.8:-7-k*.8,.55,-99)
// bandeirões gigantes deitados na arquibancada de fora (torcida segurando)
const bandeirao=(t:Time,x:number,z:number)=>{const geo=new THREE.PlaneGeometry(7,4.5,14,8);const m=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({map:bandeira(t),side:THREE.DoubleSide}));m.rotation.x=-Math.PI/2+.25;m.position.set(x,2.9,z);m.castShadow=true;s.add(m);(m.userData as any).base=Float32Array.from(geo.attributes.position.array as Float32Array);m.userData.bandeirao=1;flags.push(m)}
bandeirao(A,-13,-70);bandeirao(B,13,-62);bandeirao(A,-13,-30);bandeirao(B,13,-20)

// ---------- sinalizadores e fumaça colorida ----------
const fumacaTex=tex(128,128,g=>{const gr=g.createRadialGradient(64,64,4,64,64,62);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,128,128)})
type Puff={sp:THREE.Sprite,x:number,z:number,ph:number,vida:number}
const puffs:Puff[]=[],chamas:{m:THREE.Mesh,l:THREE.PointLight|null}[]=[]
const sinalizador=(x:number,z:number,cor:string,luz:boolean)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(.18,8,6),new THREE.MeshBasicMaterial({color:'#ff5a2a'}));m.position.set(x,2.3,z);s.add(m)
 const l=luz?new THREE.PointLight('#ff6a2a',30,14):null;if(l){l.position.copy(m.position);s.add(l)}chamas.push({m,l})
 for(let i=0;i<9;i++){const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:fumacaTex,color:cor,transparent:true,depthWrite:false,opacity:.8}));s.add(sp);puffs.push({sp,x,z,ph:i/9,vida:3.2})}}
for(const [x,z,c,l] of [[-10,-88,'#ffffff',1],[10,-85,B.c2,1],[-11,-60,'#ff3b2a',1],[11,-50,B.c1,0],[-10.5,-38,'#ffffff',0],[10.5,-96,B.c2,0],[-9.5,-98,'#bbbbbb',0]] as const)sinalizador(x,z,c,!!l)

// ---------- papel picado e serpentina caindo perto do portão ----------
const CONF=lite?450:900,confG=new THREE.PlaneGeometry(.22,.14),confM=new THREE.MeshBasicMaterial({side:THREE.DoubleSide,vertexColors:false})
const conf=new THREE.InstancedMesh(confG,confM,CONF);s.add(conf)
const cores=[A.c2,B.c1,B.c2,'#ffffff','#ffc400','#c2452f'].map(c=>new THREE.Color(c))
const confD=[...Array(CONF)].map((_,i)=>{conf.setColorAt(i,cores[i%cores.length]);return{x:(rnd()-.5)*30,z:-110+rnd()*80,y0:rnd()*22,v:1.2+rnd()*1.6,sp:rnd()*6,w:rnd()*6}})

// ---------- batedores da polícia na frente ----------
const motos:{g:THREE.Group,luz:THREE.Mesh[]}[]=[]
for(const x of [-2.2,2.2]){const g=new THREE.Group();s.add(g);box(.35,.7,1.9,M('#f4f4f4'),0,.75,0,g);for(const z of [-.75,.75]){const w=new THREE.Mesh(new THREE.TorusGeometry(.34,.11,6,14),M('#111'));w.rotation.y=Math.PI/2;w.position.set(0,.36,z);g.add(w)}
 box(.5,.7,.4,M('#1d3a6e'),0,1.45,.15,g);const cab=new THREE.Mesh(new THREE.SphereGeometry(.22,10,8),M('#f4f4f4'));cab.position.set(0,2.0,.15);g.add(cab)
 const l1=box(.18,.12,.12,new THREE.MeshBasicMaterial({color:'#2a5cff'}),-.14,1.2,-.9,g),l2=box(.18,.12,.12,new THREE.MeshBasicMaterial({color:'#ff2a2a'}),.14,1.2,-.9,g);motos.push({g,luz:[l1,l2]});(g.userData as any).x=x}

// ---------- os dois ônibus, caracterizados ----------
// cada ônibus leva uma frase diferente (nunca as duas iguais)
const FRASES=['A TAÇA É NOSSA','HOJE TEM HISTÓRIA','NASCEMOS PRA ISSO','VAMOS BUSCAR','RESPEITA A CAMISA','É HOJE, TORCIDA','O TÍTULO VEM AÍ','RAÇA ATÉ O FIM']
const i0=Math.floor(rnd()*FRASES.length),fraseDe=[FRASES[i0],FRASES[(i0+1+Math.floor(rnd()*(FRASES.length-1)))%FRASES.length]]
function caracteriza(rig:ReturnType<typeof criarOnibusEquipe>,t:Time,img:any,lado:1|-1){
 rig.setColor(t.c1);rig.setSecondaryColor(t.c2)
 const pintura=identidadeDoMeuClube(t.nome).onibus
 if(pintura){pintarOnibusClube(rig,pintura,(g,x,y,h)=>desenhaEscudo(t,img,g,x,y,h))}
 else {
 // adesivo lateral: listra diagonal + escudo grande + nome
 const lateral=tex(1024,256,g=>{g.clearRect(0,0,1024,256)
  g.fillStyle=t.c2;g.beginPath();g.moveTo(0,190);g.lineTo(1024,40);g.lineTo(1024,90);g.lineTo(0,240);g.fill()
  g.fillStyle='#ffc400';g.beginPath();g.moveTo(0,240);g.lineTo(1024,90);g.lineTo(1024,104);g.lineTo(0,254);g.fill()
  desenhaEscudo(t,img,g,170,128,200)
  g.font='900 70px Oswald, Impact, sans-serif';g.textBaseline='middle';g.lineWidth=10;g.strokeStyle=t.c1===A.c1?'#000':t.c1;g.fillStyle=t.c2===t.c1?'#fff':(t.c2)
  g.strokeStyle='#0c0c0c';g.strokeText(t.nome,300,70);g.fillText(t.nome,300,70)
  g.font='800 34px Oswald, Impact, sans-serif';g.fillStyle='#ffc400';g.fillText('RUMO À TAÇA ★',306,128)})
 const mat=new THREE.MeshStandardMaterial({map:lateral,transparent:true,roughness:.5,polygonOffset:true,polygonOffsetFactor:-2})
 for(const sx of [-1,1]){const p=new THREE.Mesh(new THREE.PlaneGeometry(11.6,2.9),mat);p.position.set(sx*1.47,2.15,-.35);p.rotation.y=sx*Math.PI/2;if(sx<0)p.scale.x=-1;rig.root.add(p)}
 // traseira: escudo grande + "A FINAL É NOSSA"
 const tras=tex(512,512,g=>{g.fillStyle=t.c1;g.fillRect(0,0,512,512);g.fillStyle=t.c2;g.fillRect(0,300,512,22);desenhaEscudo(t,img,g,256,150,250);g.font='900 62px Oswald, Impact, sans-serif';g.textAlign='center';g.fillStyle=t.c2===t.c1?'#fff':t.c2;g.strokeStyle='#0c0c0c';g.lineWidth=9;const fr=fraseDe[lado<0?0:1];g.strokeText(fr,256,380);g.fillText(fr,256,380)})
 const pt=new THREE.Mesh(new THREE.PlaneGeometry(2.3,2.3),new THREE.MeshStandardMaterial({map:tras,roughness:.5}));pt.position.set(0,2.45,-6.47);pt.rotation.y=Math.PI;rig.root.add(pt)
 // teto pintado com o escudo (aparece de cima)
 const teto=tex(256,512,g=>{g.fillStyle=t.c1;g.fillRect(0,0,256,512);g.fillStyle=t.c2;g.fillRect(100,0,56,512);desenhaEscudo(t,img,g,128,256,180)})
 const pteto=new THREE.Mesh(new THREE.PlaneGeometry(2.4,10.8),new THREE.MeshStandardMaterial({map:teto}));pteto.rotation.x=-Math.PI/2;pteto.position.set(0,3.75,-.3);rig.root.add(pteto)
 } // automático permanece idêntico sem preferência privada
 // bandeirinhas pra fora das janelas
 for(const sx of [-1,1])for(const z of [-3.5,0,3]){const m=box(.04,1.3,.04,M('#ddd'),sx*1.55,3.2,z,rig.root);m.rotation.z=-sx*.5
  const geo=new THREE.PlaneGeometry(.9,.6,6,2);geo.translate(0,0,-.45);const fl=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({map:bandeira(t),side:THREE.DoubleSide}));fl.rotation.y=Math.PI/2;fl.position.set(0,.5,0);m.add(fl);(fl.userData as any).base=Float32Array.from(geo.attributes.position.array as Float32Array);fl.userData.onibus=1;flags.push(fl)}
 void lado}

const a=criarOnibusEquipe(s,'casa'),b=criarOnibusEquipe(s,'visitante')
a.root.rotation.y=b.root.rotation.y=Math.PI

// ---------- fogos no céu quando param ----------
type Fogo={pts:THREE.Points,vel:Float32Array,t0:number,c:THREE.Vector3}
const fogos:Fogo[]=[]
for(let i=0;i<6;i++){const n=160,geo=new THREE.BufferGeometry(),pos=new Float32Array(n*3),vel=new Float32Array(n*3)
 for(let k=0;k<n;k++){const th=rnd()*6.28,ph=Math.acos(2*rnd()-1),v=9+rnd()*5;vel.set([Math.sin(ph)*Math.cos(th)*v,Math.cos(ph)*v,Math.sin(ph)*Math.sin(th)*v],k*3)}
 geo.setAttribute('position',new THREE.BufferAttribute(pos,3))
 const pts=new THREE.Points(geo,new THREE.PointsMaterial({color:[A.c2,B.c2,'#ffc400',B.c1,'#ffffff','#ff5a3a'][i],size:.9,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));pts.visible=false;s.add(pts)
 fogos.push({pts,vel,t0:T*.55+i*.35,c:new THREE.Vector3((i%2?1:-1)*(10+rnd()*25),34+rnd()*16,-150-rnd()*30)})}

const ease=(t:number)=>t<1?1-Math.pow(1-t,2.3):1
function renderAt(t:number){
 const k=Math.min(t/T*1.15,1)
 const zA=150-ease(k)*226,zB=zA+1.2
 a.root.position.set(-3.1,0,zA);b.root.position.set(3.1,0,zB);a.update(-zA);b.update(-zB)
 for(const m of motos){const x=(m.g.userData as any).x;m.g.position.set(x,0,zA-14-ease(k)*0);m.g.rotation.y=0;const pisca=Math.floor(t*6)%2;(m.luz[0].material as THREE.MeshBasicMaterial).color.set(pisca?'#2a5cff':'#0a1640');(m.luz[1].material as THREE.MeshBasicMaterial).color.set(pisca?'#300808':'#ff2a2a')
  if(k>=1)m.g.position.x=x*3.2}
 const zc=(zA+zB)/2,back=25-k*7,up=9.5-k*3.2
 cam.position.set(Math.sin(t*.35)*1.2,up,zc+back);cam.lookAt(0,3.6+Math.max(0,(t-T*.6)/(T*.4))*7,zc-28)
 sun.position.set(-70,60,zc+30);sun.target.position.set(0,0,zc-15)
 // torcida: pula e balança os braços; mais forte quando o ônibus passa perto
 for(const f of fans){const perto=Math.max(0,1-Math.abs(f.g.position.z-zc)/30),e=.35+perto*.9
  f.g.position.y=f.pula?Math.max(0,Math.sin(t*8+f.ph))*.35*e:0
  f.armL.rotation.z=2.6+Math.sin(t*7+f.ph)*.5*e;f.armR.rotation.z=-2.6-Math.sin(t*7+f.ph+1)*.5*e
  if(f.flag)f.armR.rotation.z=-2.8-Math.sin(t*3+f.ph)*.6}
 for(const fl of flags){const base=(fl.userData as any).base as Float32Array,pos=fl.geometry.attributes.position as THREE.BufferAttribute,arr=pos.array as Float32Array
  const bd=fl.userData.bandeirao,ob=fl.userData.onibus
  for(let i=0;i<arr.length;i+=3){const x=base[i],y=base[i+1],z=base[i+2]
   if(bd){arr[i+2]=z+Math.sin(t*3+x*.7+y*.4)*.35}else if(ob){arr[i]=x+Math.sin(t*14+z*5)*.12*Math.abs(z)}else{const amp=Math.max(0,x)*.28;arr[i+2]=z+Math.sin(t*9-x*3.2)*amp}}
  pos.needsUpdate=true}
 for(const f of faixas){const pos=f.geometry.attributes.position as THREE.BufferAttribute;if(!(f.userData as any).base)(f.userData as any).base=Float32Array.from(pos.array as Float32Array);const base=(f.userData as any).base,arr=pos.array as Float32Array;for(let i=0;i<arr.length;i+=3)arr[i+2]=base[i+2]+Math.sin(t*2.5+base[i]*.4)*.3;pos.needsUpdate=true}
 for(const c of chamas){const fl=.7+Math.sin(t*37+c.m.position.x)*.2+Math.sin(t*23)*.1;c.m.scale.setScalar(fl*1.4);if(c.l)c.l.intensity=24*fl}
 for(const p of puffs){const u=((t/p.vida)+p.ph)%1;p.sp.position.set(p.x+u*3+Math.sin(u*6+p.ph*9)*.6,2.4+u*9,p.z-u*1.5);p.sp.scale.setScalar(1.5+u*8);p.sp.material.opacity=.85*(1-u)}
 const d=new THREE.Object3D()
 for(let i=0;i<CONF;i++){const c=confD[i];let y=c.y0+14-((t*c.v)%(c.y0+14));d.position.set(c.x+Math.sin(t*1.3+c.w)*1.2,y,c.z);d.rotation.set(t*c.sp,t*c.sp*.7,c.w);d.updateMatrix();conf.setMatrixAt(i,d.matrix)}
 conf.instanceMatrix.needsUpdate=true
 for(const f of fogos){const u=t-f.t0;f.pts.visible=u>0&&u<1.8;if(!f.pts.visible)continue;const arr=(f.pts.geometry.attributes.position as THREE.BufferAttribute).array as Float32Array
  for(let i=0;i<arr.length;i+=3){arr[i]=f.c.x+f.vel[i]*u;arr[i+1]=f.c.y+f.vel[i+1]*u-4.9*u*u;arr[i+2]=f.c.z+f.vel[i+2]*u};(f.pts.geometry.attributes.position as THREE.BufferAttribute).needsUpdate=true;(f.pts.material as THREE.PointsMaterial).opacity=Math.max(0,1-u/1.8)}
 r.render(s,cam)}

 try{await document.fonts.load('900 40px Oswald')}catch{}
 caracteriza(a,A,A0.escudo??null,-1);caracteriza(b,B,B0.escudo??null,1)
 renderAt(0)
 const fovBase=cam.fov
 const resize=(w:number,h:number)=>{if(w<2||h<2)return;r.setSize(w,h,false);cam.aspect=w/h;cam.fov=cam.aspect<1?fovBase+16:cam.aspect<1.3?fovBase+8:fovBase;cam.updateProjectionMatrix()} // 📱 tela em pé: abre o ângulo pra caber
 resize(W,H)
 const dispose=()=>{a.dispose();b.dispose();s.traverse((o:any)=>{o.geometry?.dispose?.();const ms=Array.isArray(o.material)?o.material:o.material?[o.material]:[];for(const m of ms){for(const k in m){const v=m[k];if(v&&v.isTexture)v.dispose()}m.dispose()}});r.dispose();r.forceContextLoss()}
 return {renderAt,resize,dispose,dur:T}
}
