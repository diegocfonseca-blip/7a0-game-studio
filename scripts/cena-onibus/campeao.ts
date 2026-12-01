// Cena de TESTE (não vai pro jogo): festa do CAMPEÃO pra sala online.
// Tudo sai da cor/escudo do clube do campeão; mascote entra se o clube tiver; lendas do elenco
// aparecem em carta; presidente sobe no palco. Sem cidade, sem NPC da carreira.
import * as THREE from 'three'
import escudoImg from '../../src/escalacao/img/neymarzetti-escudo.webp'
import mascoteImg from '../../src/escalacao/img/neymarzetti-mascote.webp'
import {comporPresidenteOriginal} from '../../src/escalacao/presidente-textura-original'
// o presidente que a PESSOA montou (roupa, cabelo, barba, pele, acessórios) — no teste, o do Diego
const PRESIDENTE={version:5,name:'Diego Fonseca',outfit:'gala-dourada',appearance:{version:22,hair:'neymar-2011-hair',beard:'gullit-1988-moustache',skinTone:'warm',accessories:['silver-studs']}} as any
import {COMPS,type CompId} from '../../src/escalacao/competicoes-visual'
// @ts-ignore
import {carregaJogadorNovo,criarJogadorNovo} from '../../src/escalacao/futebol3d/jogador-novo.mjs'
// @ts-ignore
import {uniformeDoTime} from '../../src/escalacao/futebol3d/uniformes.mjs'

const q=new URLSearchParams(location.search)
const W=+(q.get('w')||960),H=+(q.get('h')||720),T=+(q.get('dur')||10)
const BASE=import.meta.env.BASE_URL
const COMP=(q.get('comp')||'liga') as CompId,TEMA=COMPS[COMP]||COMPS.liga
const hexes=(css:string)=>css.match(/#[0-9a-fA-F]{6}/g)||['#222222']
const BG=hexes(TEMA.bg)
const TIME={nome:'NEYMARZETTI',c1:'#0b0c0b',c2:'#f0efef',titulo:TEMA.campeao[0].toUpperCase(),temporada:TEMA.nome[0].toUpperCase()+' · TEMPORADA 7'}
const LENDAS=[{nome:'PELÉ',img:'pele-santos-1962'},{nome:'RONALDINHO',img:'ronaldinho-gaucho-barcelona-2005'},{nome:'ZICO',img:'zico-flamengo-1981'}]

const r=new THREE.WebGLRenderer({antialias:true});r.setSize(W,H);r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap
r.outputColorSpace=THREE.SRGBColorSpace;r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=1.1;document.body.appendChild(r.domElement)
const s=new THREE.Scene();const ceuCor=new THREE.Color(BG[0]).lerp(new THREE.Color('#05070f'),.55)
s.background=TEMA.extra==='sol'?(()=>{const c=document.createElement('canvas');c.width=4;c.height=256;const g=c.getContext('2d')!;const gr=g.createLinearGradient(0,0,0,256);gr.addColorStop(0,'#2a3f7a');gr.addColorStop(.6,BG[0]);gr.addColorStop(1,'#ffd27a');g.fillStyle=gr;g.fillRect(0,0,4,256);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t})():ceuCor
s.fog=new THREE.Fog(ceuCor.clone().lerp(new THREE.Color(BG[0]),.4),90,230)
const cam=new THREE.PerspectiveCamera(44,W/H,.2,600)
s.add(new THREE.HemisphereLight(new THREE.Color(BG[0]).lerp(new THREE.Color('#ffffff'),.55),'#2a4a2a',1.15))
const key=new THREE.SpotLight('#fff4dc',900,120,.55,.5);key.position.set(18,40,30);key.castShadow=true;key.shadow.mapSize.set(2048,2048);s.add(key);s.add(key.target)
const fill=new THREE.SpotLight(new THREE.Color(BG[0]).lerp(new THREE.Color('#ffffff'),.4),700,120,.6,.6);fill.position.set(-25,32,-10);s.add(fill);s.add(fill.target)

let seed=5;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647
const M=(c:string,o:any={})=>new THREE.MeshStandardMaterial({color:c,roughness:.8,...o})
const box=(w:number,h:number,d:number,m:THREE.Material,x:number,y:number,z:number,p:THREE.Object3D=s)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);b.position.set(x,y,z);b.castShadow=b.receiveShadow=true;p.add(b);return b}
const tex=(w:number,h:number,draw:(g:CanvasRenderingContext2D)=>void)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d')!);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t}
const loadImg=(src:string)=>new Promise<HTMLImageElement|null>(ok=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>ok(null);i.src=src})
const claro=(c:string)=>{const v=new THREE.Color(c);return v.r*.3+v.g*.59+v.b*.11>.5}
const CTXT=claro(TIME.c1)?TIME.c1:TIME.c2 // cor que aparece na noite

// ---------- gramado ----------
const grama=tex(512,512,g=>{for(let i=0;i<10;i++){g.fillStyle=i%2?'#2f7a34':'#378a3c';g.fillRect(0,i*51.2,512,51.2)}g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=4;g.beginPath();g.arc(256,256,60,0,7);g.stroke();g.beginPath();g.moveTo(0,256);g.lineTo(512,256);g.stroke()})
const campo=new THREE.Mesh(new THREE.PlaneGeometry(70,105),M('#fff',{map:grama}));campo.rotation.x=-Math.PI/2;campo.receiveShadow=true;s.add(campo)
const pista=new THREE.Mesh(new THREE.RingGeometry(55,64,64),M('#2b2f36'));pista.rotation.x=-Math.PI/2;pista.position.y=-.01;s.add(pista)

// ---------- arquibancada lotada, nas cores do campeão ----------
const N=5200,gente=new THREE.InstancedMesh(new THREE.BoxGeometry(.55,1,.45),M('#fff',{roughness:.9}),N);s.add(gente)
const cores=[TIME.c1,TIME.c2,TIME.c1,TIME.c2,...TEMA.conf.slice(0,2)].map(c=>new THREE.Color(c))
const gD:{x:number,y:number,z:number,ph:number}[]=[]
for(let i=0;i<N;i++){const fila=Math.floor(rnd()*22),ang=rnd()*Math.PI*2,R=60+fila*1.25;const x=Math.cos(ang)*R*1.05,z=Math.sin(ang)*R*1.25,y=1.2+fila*.85;gD.push({x,y,z,ph:rnd()*6.3});gente.setColorAt(i,cores[Math.floor(rnd()*cores.length)])}
for(let k=0;k<22;k++){const deg=new THREE.Mesh(new THREE.TorusGeometry(60+k*1.25,.5,3,80),M('#3a3f48'));deg.scale.set(1.05,1.25,1);deg.rotation.x=Math.PI/2;deg.position.y=.6+k*.85;s.add(deg)}
// torres de luz
for(const [x,z] of [[-62,-78],[62,-78],[-62,78],[62,78]]){box(1.4,46,1.4,M('#555'),x,23,z);box(9,4,1.4,M('#fffbe8',{emissive:'#fff6d0',emissiveIntensity:2}),x,46,z).lookAt(0,0,0)}

// ---------- palco com telão ----------
const palco=new THREE.Group();s.add(palco)
box(16,1.2,9,M('#15171b'),0,.6,0,palco);box(16.2,.12,9.2,M(TEMA.vsBg,{emissive:TEMA.vsBg,emissiveIntensity:.45}),0,1.25,0,palco)
for(const [y,w] of [[.25,18],[.5,17]] as const)box(w,.5,10.5,M('#1d2026'),0,y,0,palco)
let telaoMat:THREE.MeshStandardMaterial
// degraus com faixa
// pilares de fogo (pirotecnia) e canhões de papel
const fogo:THREE.Mesh[]=[];for(const x of [-8.5,8.5])for(const z of [-3.5,3.5]){box(.9,1.2,.9,M('#222'),x,1.8,z,palco);const f=new THREE.Mesh(new THREE.ConeGeometry(.55,5,10,1,true),new THREE.MeshBasicMaterial({color:'#ffb12a',transparent:true,opacity:.9,blending:THREE.AdditiveBlending,depthWrite:false}));f.position.set(x,4.9,z);palco.add(f);fogo.push(f)}
const fogoLuz=new THREE.PointLight('#ff9a3a',0,40);fogoLuz.position.set(0,6,0);s.add(fogoLuz)

// ---------- jogadores comemorando (camisa do campeão) ----------
type Jog={g:THREE.Group,aL:THREE.Object3D,aR:THREE.Object3D,ph:number,base:THREE.Vector3,capitao?:boolean}
const jogs:Jog[]=[]
const PELE=['#f1c9a5','#d9a37c','#a8714d','#7a4a2c','#5a3520']
function jogador(x:number,z:number,capitao=false){const g=new THREE.Group();g.position.set(x,1.3,z);g.lookAt(0,1.3,12);palco.add(g)
 const pele=M(PELE[Math.floor(rnd()*PELE.length)]),camisa=M(TIME.c1),det=M(TIME.c2)
 for(const sx of [-.15,.15]){box(.24,.5,.26,M('#f4f4f4'),sx,.25,0,g);box(.26,.45,.28,det,sx,.72,0,g)}
 box(.66,.32,.36,det,0,1.06,0,g);box(.7,.8,.38,camisa,0,1.6,0,g);box(.72,.12,.4,det,0,1.75,0,g)
 const n=box(.3,.3,.04,det,0,1.65,-.2,g);void n
 const cab=new THREE.Mesh(new THREE.SphereGeometry(.23,12,10),pele);cab.position.y=2.25;cab.castShadow=true;g.add(cab)
 const braco=(sx:number)=>{const p=new THREE.Group();p.position.set(sx*.43,1.92,0);g.add(p);box(.18,.42,.2,camisa,0,.18,0,p);box(.15,.42,.16,pele,0,.58,0,p);return p}
 g.scale.setScalar(capitao?1.55:1.4);const j:Jog={g,aL:braco(-1),aR:braco(1),ph:rnd()*6.3,base:g.position.clone(),capitao};jogs.push(j);return j}
// jogadores 3D de verdade (o mesmo boneco da partida 3D), com a camisa do campeão, carregados no fim
type J3={j:any,acao:any,dur:number,off:number,holder:THREE.Group,rota?:{r:number,a0:number,v:number},cap?:boolean}
const j3:J3[]=[];let capJ:J3|null=null
const cap={g:new THREE.Group()};s.add(cap.g)

// ---------- a taça: cada competição tem a sua ----------
function criaTaca(c:CompId){const g=new THREE.Group()
 const ouro=M('#ffcf3a',{metalness:.35,roughness:.25,emissive:'#b88400',emissiveIntensity:.55}),prata=M('#e8edf2',{metalness:.45,roughness:.2,emissive:'#7d8794',emissiveIntensity:.45})
 const lathe=(pts:number[][],m:THREE.Material,y=0)=>{const l=new THREE.Mesh(new THREE.LatheGeometry(pts.map(([x,yy])=>new THREE.Vector2(x,yy)),32),m);l.position.y=y;l.castShadow=true;g.add(l);return l}
 const alca=(m:THREE.Material,r:number,y:number,dx:number,esp=.06)=>{for(const sx of [-1,1]){const al=new THREE.Mesh(new THREE.TorusGeometry(r,esp,8,18,Math.PI*1.2),m);al.position.set(sx*dx,y,0);al.rotation.z=sx>0?-1.2:1.2+Math.PI;g.add(al)}}
 const base=(cor:string,h=.3,w=.5)=>{const b=new THREE.Mesh(new THREE.CylinderGeometry(w*.85,w,h,24),M(cor,{roughness:.5}));b.position.y=h/2;g.add(b);return h}
 const classica=(m:THREE.Material,y=0)=>{lathe([[0,0],[.55,0],[.55,.12],[.22,.2],[.16,.55],[.3,.75],[.5,1.1],[.55,1.5],[.5,1.75],[0,1.75]],m,y);alca(m,.32,y+1.25,.62)}
 if(c==='liberta'){const h=base('#5a3418',.55,.5);lathe([[0,0],[.3,0],[.12,.25],[.1,.9],[.24,1.15],[.42,1.6],[.46,2],[.4,2.15],[0,2.15]],prata,h);const jog=new THREE.Mesh(new THREE.SphereGeometry(.14,10,8),prata);jog.position.y=h+2.3;g.add(jog);alca(prata,.26,h+1.55,.5,.05)}
 else if(c==='sula'){base('#2a2a2a',.35,.55);lathe([[0,0],[.45,0],[.2,.2],[.18,.6],[.55,.95],[.62,1.4],[0,1.4]],prata,.35);alca(prata,.3,1.4,.75)}
 else if(c==='champions'){lathe([[0,0],[.5,0],[.5,.12],[.2,.3],[.16,.7],[.42,1.1],[.5,1.6],[.44,1.9],[0,1.9]],prata);for(const sx of [-1,1]){const o=new THREE.Mesh(new THREE.TorusGeometry(.55,.07,8,24,Math.PI*1.5),prata);o.position.set(sx*.62,1.25,0);o.rotation.z=sx>0?-2.2:2.2+Math.PI;o.scale.y=1.35;g.add(o)}}
 else if(c==='mundo'){lathe([[0,0],[.5,0],[.5,.3],[.42,.36],[.42,.42],[0,.42]],M('#1b7a3d',{roughness:.4}));for(let i=0;i<3;i++){const tw=new THREE.Mesh(new THREE.TorusGeometry(.18+i*.01,.12,8,20),ouro);tw.position.y=.62+i*.32;tw.rotation.x=Math.PI/2+.5*(i%2?1:-1);g.add(tw)}const col=new THREE.Mesh(new THREE.CylinderGeometry(.18,.28,1.1,14),ouro);col.position.y=.95;g.add(col);const glo=new THREE.Mesh(new THREE.SphereGeometry(.48,20,16),ouro);glo.position.y=1.85;g.add(glo)}
 else if(c==='mundial'||c==='supermundial'){base('#1a1a1a',.35,.45);const col=new THREE.Mesh(new THREE.CylinderGeometry(.12,.22,1,12),ouro);col.position.y=.85;g.add(col);const d=new THREE.Mesh(c==='supermundial'?new THREE.CylinderGeometry(.62,.62,.12,32):new THREE.SphereGeometry(.5,20,16),ouro);d.position.y=1.75;if(c==='supermundial')d.rotation.x=Math.PI/2;g.add(d)}
 else if(c==='euro'){lathe([[0,0],[.42,0],[.18,.2],[.14,1],[.36,1.5],[.42,2],[0,2]],prata);alca(prata,.4,1.3,.48,.05)}
 else if(c==='america'){const h=base('#c9a227',.4,.45);lathe([[0,0],[.25,0],[.12,.3],[.12,.8],[.38,1.15],[.45,1.6],[0,1.6]],prata,h);alca(prata,.25,h+1.25,.55)}
 else if(c==='relampago'){classica(ouro);const r=new THREE.Shape();r.moveTo(0,0);r.lineTo(.25,.5);r.lineTo(.08,.5);r.lineTo(.22,.95);r.lineTo(-.15,.35);r.lineTo(.02,.35);r.lineTo(-.12,0);const rr=new THREE.Mesh(new THREE.ExtrudeGeometry(r,{depth:.08,bevelEnabled:false}),M('#ffe14d',{emissive:'#ffe14d',emissiveIntensity:.8}));rr.position.set(-.05,1.75,0);g.add(rr)}
 else if(c==='copa8'){const h=base('#c2452f',.4,.55);classica(ouro,h)}
 else if(c==='riosp'||c==='sulminas'||c==='nordeste'){const h=base(TEMA.vsBg,.35,.5);classica(ouro,h)}
 else classica(ouro)
 return g}
const taca=criaTaca(COMP);const corpo={material:null}
taca.scale.setScalar(.5);s.add(taca);void corpo;void cap
const brilho=new THREE.PointLight('#ffd76a',0,10);taca.add(brilho);brilho.position.y=1

// ---------- cartas/billboards (lendas, presidente, mascote) ----------
// arte 2D que DOBRA: o corpo balança, inclina e amassa no pulo (não fica uma placa dura)
const flex=(t:THREE.Texture,w:number,h:number)=>{const g=new THREE.PlaneGeometry(w,h,4,18);g.translate(0,h/2,0);const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:t,transparent:true,side:THREE.DoubleSide,toneMapped:false,alphaTest:.05}));(m.userData as any).base=Float32Array.from(g.attributes.position.array as Float32Array);(m.userData as any).h=h;return m}
function dobra(m:THREE.Mesh,t:number,vel:number,forca:number){const base=(m.userData as any).base as Float32Array,h=(m.userData as any).h,pos=m.geometry.attributes.position as THREE.BufferAttribute,a=pos.array as Float32Array
 const pulo=Math.sin(t*vel),solo=Math.max(0,-pulo)
 for(let i=0;i<a.length;i+=3){const x=base[i],y=base[i+1],u=y/h,cima=u*u
  a[i]=x*(1+solo*.12*(1-u))+Math.sin(t*vel*.5)*forca*cima+Math.sin(t*vel*1.3+u*3)*.05*u
  a[i+1]=y*(1-solo*.14)+Math.max(0,pulo)*.05*u;a[i+2]=Math.cos(t*vel*.5)*forca*.6*cima}
 pos.needsUpdate=true}
const quad=(t:THREE.Texture,w:number,h:number)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t,transparent:true,side:THREE.DoubleSide,toneMapped:false}));return m}
function cartaLenda(img:HTMLImageElement|null,nome:string){return tex(320,440,g=>{
 const gr=g.createLinearGradient(0,0,320,440);gr.addColorStop(0,'#fff3b0');gr.addColorStop(.5,'#ffc400');gr.addColorStop(1,'#c58a00');g.fillStyle='#0c0c0c';g.beginPath();g.roundRect(0,0,320,440,26);g.fill()
 g.fillStyle=gr;g.beginPath();g.roundRect(8,8,304,424,20);g.fill();g.fillStyle='#f4ecd6';g.beginPath();g.roundRect(22,22,276,300,14);g.fill()
 if(img){const k=Math.max(276/img.width,300/img.height),w=img.width*k,h=img.height*k;g.save();g.beginPath();g.roundRect(22,22,276,300,14);g.clip();g.drawImage(img,22+(276-w)/2,22+(300-h)/2,w,h);g.restore()}
 g.fillStyle='#0c0c0c';g.font='900 44px Oswald, Impact, sans-serif';g.textAlign='center';g.fillText(nome,160,378);g.font='800 24px Oswald, Impact, sans-serif';g.fillText('★ LENDA ★',160,414)})}

let mascote:THREE.Mesh|null=null,pres:THREE.Mesh|null=null
const lendas:THREE.Mesh[]=[]
const lendaJ:any[]=[]
const imprensaPresos:{b:THREE.Object3D|undefined,obj:THREE.Object3D,off:THREE.Vector3,holder:THREE.Object3D}[]=[],flashes:{fl:THREE.Mesh,luz:THREE.PointLight,ph:number,vel:number}[]=[]
// tom de pele tirado do rosto da carta (o mesmo jeito do jogo 3D da partida)
function peleDaCarta(im:HTMLImageElement|null){if(!im)return null;const S=96,cv=document.createElement('canvas');cv.width=cv.height=S;const cx=cv.getContext('2d',{willReadFrequently:true})!;cx.drawImage(im,0,0,S,S);const d=cx.getImageData(0,0,S,S).data
 let top=S,bot=0,l=S,r=0;for(let y=0;y<S;y++)for(let x=0;x<S;x++){const k=(y*S+x)*4;if(d[k+3]>200&&!(d[k]>235&&d[k+1]>235&&d[k+2]>235)){top=Math.min(top,y);bot=Math.max(bot,y);l=Math.min(l,x);r=Math.max(r,x)}}
 if(bot<=top)return null;const h=bot-top,cxm=(l+r)/2,w=r-l,c=[0,0,0];let n=0
 for(let y=Math.floor(top+h*.27);y<top+h*.33;y++)for(let x=Math.floor(cxm-w*.2);x<cxm-w*.08;x++){const k=(y*S+x)*4;if(d[k+3]<200)continue;c[0]+=d[k];c[1]+=d[k+1];c[2]+=d[k+2];n++}
 return n?'#'+c.map(v=>Math.round(v/n).toString(16).padStart(2,'0')).join(''):null}
// papel picado nas cores do campeão
const CONF=1600,conf=new THREE.InstancedMesh(new THREE.PlaneGeometry(.16,.1),new THREE.MeshBasicMaterial({side:THREE.DoubleSide}),CONF);s.add(conf)
const cc=[...TEMA.conf,TIME.c2].map(c=>new THREE.Color(c))
const cD=[...Array(CONF)].map((_,i)=>{conf.setColorAt(i,cc[i%cc.length]);return{x:(rnd()-.5)*34,z:(rnd()-.5)*24,y0:rnd()*20,v:1.3+rnd()*1.6,sp:rnd()*6,w:rnd()*6}})
// fogos
type Fogo={pts:THREE.Points,vel:Float32Array,t0:number,c:THREE.Vector3,dur:number}
const fogos:Fogo[]=[]
// 🎆 fogos nas cores do CAMPEÃO (preto não aparece no céu da noite → vira prata), com um dourado de vez em quando
const corFogo=(c:string)=>{const v=new THREE.Color(c);return v.r*.3+v.g*.59+v.b*.11<.18?'#d9dde3':c}
const brasaTex=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d')!;const gr=g.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.35,'rgba(255,255,255,.8)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,64,64);return new THREE.CanvasTexture(c)})()
const CORES_FOGO=[corFogo(TIME.c1),corFogo(TIME.c2),corFogo(TIME.c1),corFogo(TIME.c2),'#ffc400']
for(let i=0;i<30;i++){const n=260,geo=new THREE.BufferGeometry(),vel=new Float32Array(n*3)
 for(let k=0;k<n;k++){const th=rnd()*6.28,ph=Math.acos(2*rnd()-1),v=10+rnd()*4;vel.set([Math.sin(ph)*Math.cos(th)*v,Math.cos(ph)*v,Math.sin(ph)*Math.sin(th)*v],k*3)}
 geo.setAttribute('position',new THREE.BufferAttribute(new Float32Array(n*3),3))
 const pts=new THREE.Points(geo,new THREE.PointsMaterial({map:brasaTex,color:CORES_FOGO[i%CORES_FOGO.length],size:i%2===0?2.2:1.3,fog:false,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));pts.visible=false;s.add(pts)
 const atras=i%2===0,ang=rnd()*Math.PI*2;fogos.push({pts,vel,t0:.5+i*.3+rnd()*.25,c:atras?new THREE.Vector3((rnd()-.5)*60,24+rnd()*16,-32-rnd()*20):new THREE.Vector3(Math.cos(ang)*55,40+rnd()*15,Math.sin(ang)*60-10),dur:2})}

// ---------- efeitos do tema ----------
const placas=tex(2048,64,g=>{g.fillStyle=TEMA.faixaBg;g.fillRect(0,0,2048,64);g.fillStyle=TEMA.faixaInk;g.font='900 44px Oswald, Impact, sans-serif';g.textBaseline='middle';for(let x=0;x<2048;x+=512)g.fillText('★ '+TEMA.nome[0].toUpperCase(),x+20,34)})
placas.wrapS=THREE.RepeatWrapping;placas.repeat.set(6,1)
const placaAnel=new THREE.Mesh(new THREE.CylinderGeometry(58.6,58.6,1.2,80,1,true),new THREE.MeshStandardMaterial({map:placas,emissive:'#ffffff',emissiveMap:placas,emissiveIntensity:.8,side:THREE.DoubleSide}));placaAnel.scale.set(1.05,1,1.25);placaAnel.position.y=.6;s.add(placaAnel)
let estrelas:THREE.Points|null=null
if(TEMA.extra==='estrelas'||!TEMA.extra){const n=900,p=new Float32Array(n*3);for(let i=0;i<n;i++){const a=rnd()*6.28,e=.25+rnd()*1.2,R2=200;p.set([Math.cos(a)*Math.cos(e)*R2,Math.sin(e)*R2,Math.sin(a)*Math.cos(e)*R2],i*3)}const g2=new THREE.BufferGeometry();g2.setAttribute('position',new THREE.BufferAttribute(p,3));estrelas=new THREE.Points(g2,new THREE.PointsMaterial({color:TEMA.extra==='estrelas'?TEMA.sub:'#ffffff',size:TEMA.extra==='estrelas'?1.6:.9,sizeAttenuation:false,fog:false}));s.add(estrelas)}
const fumTex=tex(128,128,g=>{const gr=g.createRadialGradient(64,64,4,64,64,62);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,128,128)})
const fumaca:{sp:THREE.Sprite,x:number,z:number,ph:number}[]=[]
if(TEMA.extra==='fumaca'||TEMA.extra==='faixas'||TEMA.extra==='sol')for(const [x,z] of [[-12,-4],[12,-4]])for(let i=0;i<8;i++){const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:fumTex,color:TEMA.conf[(i+Math.abs(x))%TEMA.conf.length],transparent:true,depthWrite:false,opacity:.6}));s.add(sp);fumaca.push({sp,x,z,ph:i/10})}
const raios:THREE.Line[]=[];let flash:THREE.PointLight|null=null
if(TEMA.extra==='raios'){flash=new THREE.PointLight('#e9e3ff',0,400);flash.position.set(0,80,-60);s.add(flash)
 for(let k=0;k<4;k++){const pts:THREE.Vector3[]=[];let x=(rnd()-.5)*120,y=110,z=-80-rnd()*40;while(y>30){pts.push(new THREE.Vector3(x,y,z));x+=(rnd()-.5)*10;y-=6+rnd()*6}const l=new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),new THREE.LineBasicMaterial({color:'#fff7b0',fog:false}));l.visible=false;s.add(l);raios.push(l)}}
const bandeiroes:THREE.Mesh[]=[]
if(TEMA.extra==='faixas'||TEMA.extra==='sol'){const tf=tex(512,128,g=>{g.fillStyle=TEMA.faixaBg;g.fillRect(0,0,512,128);g.fillStyle=TEMA.faixaInk;g.font='900 64px Oswald, Impact, sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(TEMA.frase[0].toUpperCase(),256,68)})
 for(let i=0;i<8;i++){const a=i/8*Math.PI*2+.2,m=new THREE.Mesh(new THREE.PlaneGeometry(18,4.5,16,2),new THREE.MeshStandardMaterial({map:tf,side:THREE.DoubleSide}));m.position.set(Math.cos(a)*66*1.05,14,Math.sin(a)*66*1.25);m.lookAt(0,14,0);s.add(m);bandeiroes.push(m)}}

const clamp=(x:number)=>Math.max(0,Math.min(1,x)),easeOut=(x:number)=>1-Math.pow(1-clamp(x),3)
function renderAt(t:number){
 // câmera: começa aberta mostrando o estádio, gira e fecha no palco
 // 🎬 cortes de câmera, como transmissão de TV
 const lerp=(a:number,b:number,u:number)=>a+(b-a)*clamp(u)
 if(t<2.4){const u=t/2.4,ang=-1.1+u*.7,R=50-u*14,h=26-u*8;cam.position.set(Math.sin(ang)*R,h,Math.cos(ang)*R);cam.lookAt(0,4,0)}
 else if(t<3.7){const u=(t-2.4)/1.3;cam.position.set(lerp(-3.4,-1.8,u),3.0,2.6);cam.lookAt(lerp(-1.5,.5,u),1.7,9)} // 📸 a imprensa: flashes e a câmera de TV
 else if(t<5.6){const u=(t-3.7)/1.9;cam.position.set(lerp(2.4,1.2,u),lerp(1.8,2.1,u),lerp(12,10.6,u));cam.lookAt(0,lerp(4.2,5.8,u),3.4)}
 else if(t<7){const u=(t-5.6)/1.4;cam.position.set(lerp(-9,-2,u),3.4,lerp(8,9,u));cam.lookAt(lerp(-6,0,u),3.2,0)}
 else if(t<8.3){const u=(t-7)/1.3;cam.position.set(lerp(11,8.5,u),3.2,lerp(7,8,u));cam.lookAt(5,3.4,0)}
 else {const u=(t-8.3)/(T-8.3);cam.position.set(Math.sin(u*.4)*2,lerp(4.2,5.4,u),lerp(11.5,13.5,u));cam.lookAt(0,lerp(4,4.8,u),0)} // 📷 a foto oficial do título
 key.target.position.set(0,0,0);fill.target.position.set(0,0,0)
 // levanta a taça aos 2,2 s
 const sobe=easeOut((t-4)/.8)
 for(const j of jogs){continue;const pula=Math.max(0,Math.sin(t*7.5+j.ph));j.g.position.y=j.base.y+pula*(j.capitao?.25:.55);
  j.aL.rotation.z=Math.PI-.3+Math.sin(t*7.5+j.ph)*.35;j.aR.rotation.z=-Math.PI+.3-Math.sin(t*7.5+j.ph+.8)*.35
  if(j.capitao){j.aL.rotation.z=Math.PI*(.15+.85*sobe);j.aR.rotation.z=-Math.PI*(.15+.85*sobe)}}
 brilho.intensity=sobe*30
 for(const p of j3){
  if(p.rota){const a=p.rota.a0+t*p.rota.v;p.holder.position.set(Math.cos(a)*p.rota.r,0,Math.sin(a)*p.rota.r*.8+2);p.holder.rotation.y=-a+(p.rota.v>0?0:Math.PI)}
  p.acao.time=(t+p.off)%p.dur;p.j.mixer.update(0)}
 if(capJ){const mL=capJ.j.root.getObjectByName('mixamorigLeftHand'),mR=capJ.j.root.getObjectByName('mixamorigRightHand');if(mL&&mR){const a=mL.getWorldPosition(new THREE.Vector3()),b=mR.getWorldPosition(new THREE.Vector3());taca.position.copy(a.add(b).multiplyScalar(.5));taca.position.y-=.15}}
 // pirotecnia quando a taça sobe
 const py=clamp((t-4.2)/.2)*clamp((5.8-t)/.4)+clamp((t-8.2)/.2)*clamp((9.8-t)/.4)
 fogo.forEach((f,i)=>{f.scale.set(1,py*(.85+Math.sin(t*30+i)*.15)+.001,1);f.visible=py>.02});fogoLuz.intensity=py*260
 // mascote pula do lado do palco
 if(mascote){const e=easeOut((t-.8)/.6),p=Math.abs(Math.sin(t*4.2));mascote.position.set(-6.4,1.3+p*1.0*e,1.6);mascote.scale.setScalar(Math.max(.001,e));dobra(mascote,t,4.2*2,.35);mascote.lookAt(cam.position.x,mascote.position.y,cam.position.z)}
 if(pres){const e=easeOut((t-1.2)/.6),p=Math.abs(Math.sin(t*3.6+1));pres.position.set(6.4,1.3+p*.5*e,1.6);pres.scale.setScalar(Math.max(.001,e));dobra(pres,t,3.6*2,.28);pres.lookAt(cam.position.x,pres.position.y,cam.position.z)}
 // lendas sobem atrás do palco, uma a uma
 for(const p of imprensaPresos){if(!p.b)continue;const q=p.holder.getWorldQuaternion(new THREE.Quaternion());p.obj.position.copy(p.b.getWorldPosition(new THREE.Vector3())).add(p.off.clone().multiplyScalar(1.45).applyQuaternion(q));p.obj.quaternion.copy(q);p.obj.scale.setScalar(1.45)}
 let clarao=0;for(const f of flashes){const u=(t*f.vel+f.ph)%1.7,k2=t>1.5?Math.max(0,1-u/.22):0;(f.fl.material as THREE.MeshBasicMaterial).opacity=k2;f.luz.intensity=k2*160;clarao=Math.max(clarao,k2)}
 r.toneMappingExposure=1.1+clarao*.22 // 📸 clarão leve na tela quando estoura um flash
 lendas.forEach((l,i)=>{const dono=lendaJ[i];if(!dono)return;const cab=dono.j.root.getObjectByName('mixamorigHead');const p=cab?cab.getWorldPosition(new THREE.Vector3()):dono.holder.position.clone();l.position.set(p.x,p.y+1.55+Math.sin(t*2.4+i)*.08,p.z);l.lookAt(cam.position)})
 // telão pisca
 if(telaoMat)telaoMat.emissiveIntensity=.85+Math.sin(t*6)*.12
 // torcida pula e balança
 const d=new THREE.Object3D();for(let i=0;i<N;i++){const g=gD[i];d.position.set(g.x,g.y+Math.max(0,Math.sin(t*7+g.ph))*.35,g.z);d.rotation.set(0,0,0);d.updateMatrix();gente.setMatrixAt(i,d.matrix)}gente.instanceMatrix.needsUpdate=true
 for(let i=0;i<CONF;i++){const c=cD[i],ini=Math.max(0,t-3.2);const y=c.y0+22-((ini*c.v+(t<3.2?-30:0))%(c.y0+22)+(c.y0+22))%(c.y0+22);d.position.set(c.x+Math.sin(t*1.2+c.w)*1.2,t<3.2?-5:y,c.z);d.rotation.set(t*c.sp,t*c.sp*.6,c.w);d.updateMatrix();conf.setMatrixAt(i,d.matrix)}conf.instanceMatrix.needsUpdate=true
 for(const f of fogos){const u=t-f.t0;f.pts.visible=u>0&&u<f.dur;if(!f.pts.visible)continue;const a=(f.pts.geometry.attributes.position as THREE.BufferAttribute).array as Float32Array
  for(let i=0;i<a.length;i+=3){a[i]=f.c.x+f.vel[i]*u;a[i+1]=f.c.y+f.vel[i+1]*u-4.9*u*u;a[i+2]=f.c.z+f.vel[i+2]*u};(f.pts.geometry.attributes.position as THREE.BufferAttribute).needsUpdate=true;(f.pts.material as THREE.PointsMaterial).opacity=Math.max(0,1-u/f.dur)}
 for(const f of fumaca){const u=((t/3)+f.ph)%1;f.sp.position.set(f.x+Math.sin(u*5+f.ph*9)*.8,1.6+u*10,f.z);f.sp.scale.setScalar(2+u*8);f.sp.material.opacity=.4*(1-u)}
 raios.forEach((l,i)=>{const on=((t*1.7+i*.37)%2.6)<.12&&t>1;l.visible=on});if(flash)flash.intensity=raios.some(l=>l.visible)?9000:0
 placas.offset.x=-t*.15
 r.render(s,cam)}

;(async()=>{try{await document.fonts.load('900 40px Oswald')}catch{}
 const [esc,masc,pr,...lImgs]=await Promise.all([loadImg(escudoImg),loadImg(mascoteImg),comporPresidenteOriginal(PRESIDENTE,'standing').then(a=>{const b=a.bounds,c=document.createElement('canvas');c.width=b.right-b.left;c.height=b.bottom-b.top;c.getContext('2d')!.drawImage(a.canvas,-b.left,-b.top);return c as any}).catch(e=>{console.log('clips pres-erro',String(e));return null}),...LENDAS.map(l=>loadImg(`${BASE}avatars/lendas-v1/${l.img}.webp`))])
 // telão do palco: escudo + nome + título, nas cores do clube
 const tt=tex(1024,512,g=>{g.fillStyle=TIME.c1;g.fillRect(0,0,1024,512);g.fillStyle=TIME.c2;for(let i=0;i<8;i++){g.globalAlpha=.12;g.fillRect(i*140-40,0,60,512)}g.globalAlpha=1
  g.strokeStyle=TEMA.vsBg;g.lineWidth=16;g.strokeRect(8,8,1008,496)
  if(esc){const h=300,w=h*esc.width/esc.height;g.drawImage(esc,60+(280-w)/2,106,w,h)}
  const cabe=(txt:string,px:number,max:number,peso=900)=>{let f=px;g.font=`${peso} ${f}px Oswald, Impact, sans-serif`;while(g.measureText(txt).width>max&&f>20){f-=4;g.font=`${peso} ${f}px Oswald, Impact, sans-serif`}}
  g.fillStyle=claro(TIME.c1)?'#0c0c0c':'#ffffff';g.textBaseline='middle';cabe(TIME.nome,120,600);g.fillText(TIME.nome,370,190)
  g.fillStyle=claro(TIME.c1)?TEMA.vsInk:TEMA.titulo;cabe('★ '+TIME.titulo,76,600);g.fillText('★ '+TIME.titulo,370,315);g.fillStyle=claro(TIME.c1)?'#333':'#cfcfcf';cabe(TIME.temporada,44,600,800);g.fillText(TIME.temporada,374,410)})
 telaoMat=new THREE.MeshStandardMaterial({map:tt,emissive:'#ffffff',emissiveMap:tt,emissiveIntensity:.9});const telao=new THREE.Mesh(new THREE.PlaneGeometry(16,8),telaoMat);telao.position.set(0,6,-6.6);palco.add(telao)
 box(16.6,8.6,.5,M('#111'),0,6,-6.95,palco);for(const x of [-8.4,8.4])box(.5,11,.5,M('#222'),x,5.5,-6.9,palco)
 if(masc){mascote=flex(tex(masc.width,masc.height,g=>g.drawImage(masc,0,0)),2.7*masc.width/masc.height,2.7);s.add(mascote)}
 if(pr){pres=flex(tex(pr.width,pr.height,g=>g.drawImage(pr,0,0)),3.0*pr.width/pr.height,3.0);s.add(pres)}
 LENDAS.forEach((l,i)=>{const m=quad(cartaLenda(lImgs[i],l.nome),1.05,1.44);s.add(m);lendas.push(m)})
 const asset=await carregaJogadorNovo(BASE)
 console.log('clips',[...asset.clips.keys()].filter((k:string)=>/comemora|giro|idle|trote/.test(k)).join(','))
 const kit=uniformeDoTime(TIME.nome,TIME.c1,TIME.c2)
 const PELES=['#f1c9a5','#e0b08a','#c68c64','#a8714d','#7a4a2c','#5a3520']
 const COMEMORA=['comemora1','comemora2','comemora3','comemora1','giro','comemora2']
 const novo=(clip:string,x:number,z:number,ry:number,esc=1)=>{const j=criarJogadorNovo(asset,kit,PELES[Math.floor(rnd()*PELES.length)]);j.holder.position.set(x,0,z);j.holder.rotation.y=ry;j.holder.scale.setScalar(esc);s.add(j.holder)
  const a=j.acao(clip)??j.acao('idle');a.play();const it:J3={j,acao:a,dur:a.getClip().duration,off:rnd()*a.getClip().duration,holder:j.holder};j3.push(it);return it}
 // no palco: o grupo pulando em volta do capitão
 for(let i=0;i<10;i++){const a=-1.15+i/9*2.3;const x=Math.sin(a)*5.6,z=Math.cos(a)*2.4-1.5;const p=novo(COMEMORA[i%COMEMORA.length],x,0,0,1.5);p.holder.position.set(x,1.3,z);p.holder.lookAt(cam.position.x*0+x*.2,1.3,14)}
// ⭐ as lendas do elenco campeão: corpo 3D com a camisa do campeão, pele da carta e a cartinha em cima da cabeça
 const LUG=[[-3.6,2.6],[3.6,2.6],[2.5,1.6],[-2.5,1.6]] // longe da frente do capitão: a taça aparece limpa no close
 LENDAS.forEach((l,i)=>{const [x,z]=LUG[i%LUG.length];const p=novo(['comemora1','comemora3','giro'][i%3],x,0,0,1.55);p.holder.position.set(x,1.3,z);p.holder.lookAt(x*.3,1.3,20);const pe=peleDaCarta(lImgs[i]);if(pe)p.j.setPele(pe);lendaJ.push(p)})
// 📸 imprensa embaixo do palco: fotógrafos com flash, cinegrafista com a câmera no ombro e repórter com microfone
 const kitImprensa={...uniformeDoTime('Imprensa','#3a3f47','#2a3550'),tipo:'liso',mangas:'#3a3f47',gola:'#3a3f47',calcao:'#2f4a73',meiao:'#2f4a73',chuteira:'#1a1a1a'} // roupa comum: camiseta chumbo + jeans (nada de cor de juiz)
 const imp=(clip:string,x:number,z:number,olha:[number,number])=>{const j=criarJogadorNovo(asset,kitImprensa,PELES[Math.floor(rnd()*PELES.length)]);j.holder.position.set(x,0,z);j.holder.lookAt(olha[0],0,olha[1]);j.holder.scale.setScalar(1.45);s.add(j.holder);const a=j.acao(clip)??j.acao('idle');a.play();const it:J3={j,acao:a,dur:a.getClip().duration,off:rnd()*a.getClip().duration,holder:j.holder};j3.push(it);return j}
 const preso=(j:any,osso:string,obj:THREE.Object3D,off:[number,number,number])=>{const b=j.root.getObjectByName(osso);imprensaPresos.push({b,obj,off:new THREE.Vector3(...off),holder:j.holder});s.add(obj)}
 // 📸 fotógrafos: câmera num TRIPÉ apoiado na grama (nada grudado na cabeça), o fotógrafo atrás dela, flash em cima
 const pernaM=M('#2a2a2a',{metalness:.6,roughness:.4})
 const tripe=(x:number,z:number,altura:number,alvo:THREE.Vector3)=>{const tri=new THREE.Group();tri.position.set(x,0,z);s.add(tri);tri.lookAt(alvo.x,0,alvo.z)
  for(let k=0;k<3;k++){const a=k/3*Math.PI*2+.5,ab=.18+altura*.12,pe=new THREE.Mesh(new THREE.CylinderGeometry(.022,.03,1,8),pernaM);const base=new THREE.Vector3(Math.cos(a)*ab,0,Math.sin(a)*ab),topo=new THREE.Vector3(0,altura-.08,0);pe.position.copy(base).add(topo).multiplyScalar(.5);pe.scale.y=base.distanceTo(topo);pe.lookAt(topo.clone().applyMatrix4(tri.matrixWorld));pe.quaternion.copy(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),topo.clone().sub(base).normalize()));pe.castShadow=true;tri.add(pe)}
  const cab=new THREE.Group();cab.position.y=altura;tri.add(cab);return {tri,cab}}
 for(const [x,z] of [[-6.6,6.2],[-4.8,6.9],[-3.0,7.4],[3.0,7.4],[4.8,6.9],[6.6,6.2]] as const){
  const alvo=new THREE.Vector3(x*.3,0,2.5);const {tri,cab}=tripe(x,z,1.95+rnd()*.3,alvo)
  box(.36,.26,.24,M('#111',{roughness:.4}),0,0,0,cab);const lente=new THREE.Mesh(new THREE.CylinderGeometry(.09,.1,.38,14),M('#1c1c1c'));lente.rotation.x=Math.PI/2;lente.position.z=.3;cab.add(lente)
  const vid=new THREE.Mesh(new THREE.CircleGeometry(.085,14),new THREE.MeshStandardMaterial({color:'#24406e',metalness:.9,roughness:.1}));vid.position.z=.495;cab.add(vid)
  box(.16,.12,.1,M('#1a1a1a'),0,.2,.02,cab) // flash em cima
  const fl=new THREE.Mesh(new THREE.SphereGeometry(.26,12,10),new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false}));fl.position.set(0,.22,.12);cab.add(fl)
  const luz=new THREE.PointLight('#eef4ff',0,11);fl.add(luz);flashes.push({fl,luz,ph:rnd()*10,vel:1.6+rnd()*1.4})
  // o fotógrafo atrás do tripé, olhando pelo visor
  const atras=new THREE.Vector3(0,0,-.75).applyQuaternion(tri.quaternion).add(tri.position);imp('idle',atras.x,atras.z,[tri.position.x,tri.position.z])}
 // 🎥 câmera de TV num tripé alto, no chão, com o cinegrafista atrás (o boneco não precisa segurar nada)
 {const tri=new THREE.Group();tri.position.set(-1.9,0,8.9);s.add(tri);tri.lookAt(0,0,3)
  const perna=M('#2a2a2a',{metalness:.6,roughness:.4})
  for(let k=0;k<3;k++){const a=k/3*Math.PI*2+.5,pe=new THREE.Mesh(new THREE.CylinderGeometry(.03,.04,2.5,8),perna);pe.position.set(Math.cos(a)*.42,1.2,Math.sin(a)*.42);pe.lookAt(0,2.6,0);pe.rotateX(Math.PI/2);pe.castShadow=true;tri.add(pe)}
  box(.08,.5,.08,perna,0,2.55,0,tri);const cab=new THREE.Group();cab.position.set(0,2.95,0);tri.add(cab)
  box(.42,.48,1.0,M('#1a1a1a',{roughness:.5}),0,0,0,cab);const l=new THREE.Mesh(new THREE.CylinderGeometry(.15,.18,.45,16),M('#0d0d0d'));l.rotation.x=Math.PI/2;l.position.z=.7;cab.add(l)
  const vidro=new THREE.Mesh(new THREE.CircleGeometry(.14,16),new THREE.MeshStandardMaterial({color:'#223a66',metalness:.9,roughness:.1}));vidro.position.z=.93;cab.add(vidro)
  box(.28,.2,.04,M('#111'),-.3,.12,-.35,cab);box(.04,.04,.04,new THREE.MeshBasicMaterial({color:'#ff2020'}),.15,.27,.45,cab)
  box(.04,.04,.6,perna,.0,-.12,-.75,cab) // cabo de manobra
  const tv=tex(256,64,g=>{g.fillStyle='#ffc400';g.fillRect(0,0,256,64);g.fillStyle='#0c0c0c';g.font='900 40px Oswald, Impact, sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('TV LEGENDS',128,34)})
  for(const sx of [-1,1]){const pl=new THREE.Mesh(new THREE.PlaneGeometry(.8,.2),new THREE.MeshStandardMaterial({map:tv}));pl.position.set(sx*.215,.0,0);pl.rotation.y=sx*Math.PI/2;cab.add(pl)}
  const cine=imp('idle',0,0,[0,0]);const atras=new THREE.Vector3(0,0,-1.15).applyQuaternion(tri.quaternion).add(tri.position);cine.holder.position.copy(atras);cine.holder.lookAt(tri.position.x,0,tri.position.z)}
 const rep=imp('idle',-4.4,8.2,[-4.4,20]);{const m=new THREE.Group();const cabo=new THREE.Mesh(new THREE.CylinderGeometry(.035,.03,.32,8),M('#222'));m.add(cabo);const bola=new THREE.Mesh(new THREE.SphereGeometry(.07,10,8),M('#666',{metalness:.6}));bola.position.y=.18;m.add(bola);box(.13,.1,.13,M(TEMA.vsBg),0,.06,0,m);preso(rep,'mixamorigRightHand',m,[0,.05,.05])}
 capJ=novo(q.get('capclip')||'comemora2',0,0,0,1.6);capJ.holder.position.set(0,1.3,3.4);capJ.holder.lookAt(0,1.3,20);capJ.cap=true
 // volta olímpica em volta do palco
 for(let i=0;i<6;i++){const p=novo('trote',0,0,0,1.45);p.rota={r:13+(i%2)*1.6,a0:i*1.05,v:.35}}
 ;(window as any).__dbg=()=>imprensaPresos.slice(0,2).map(p=>{const h=p.b!.getWorldPosition(new THREE.Vector3());const hip=p.holder.position;const toe=p.holder.children[0];return {hold:[hip.x,hip.z].map(v=>+v.toFixed(2)),head:[h.x,h.y,h.z].map(v=>+v.toFixed(2)),obj:[p.obj.position.x,p.obj.position.y,p.obj.position.z].map(v=>+v.toFixed(2)),nose:(()=>{const n=(toe as any).getObjectByName('mixamorigLeftEye')||(toe as any).getObjectByName('mixamorigLeftToeBase');return n?n.getWorldPosition(new THREE.Vector3()).toArray().map((v:number)=>+v.toFixed(2)):null})()}})
 ;(window as any).renderAt=renderAt;renderAt(0);(window as any).pronto=true})()
