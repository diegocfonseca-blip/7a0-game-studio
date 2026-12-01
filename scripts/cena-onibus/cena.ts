import * as THREE from 'three'
import {criarOnibusEquipe} from '../../src/escalacao/presidencia-onibus-equipe'
const q=new URLSearchParams(location.search)
const W=+(q.get('w')||960),H=+(q.get('h')||720)
const r=new THREE.WebGLRenderer({antialias:true});r.setSize(W,H);r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap
r.outputColorSpace=THREE.SRGBColorSpace;r.toneMapping=THREE.ACESFilmicToneMapping;document.body.appendChild(r.domElement)
const s=new THREE.Scene();s.background=new THREE.Color('#8cc4ea');s.fog=new THREE.Fog('#a9d3ee',120,330)
const cam=new THREE.PerspectiveCamera(48,W/H,.5,800)
s.add(new THREE.HemisphereLight('#dff0ff','#4d6b35',1.1))
const sun=new THREE.DirectionalLight('#fff3dd',2.4);sun.position.set(-60,90,40);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048)
Object.assign(sun.shadow.camera,{left:-60,right:60,top:60,bottom:-60,far:300});s.add(sun);s.add(sun.target)
const M=(c:string,o:any={})=>new THREE.MeshStandardMaterial({color:c,roughness:.9,...o})
const plane=(w:number,d:number,m:THREE.Material,x:number,y:number,z:number)=>{const g=new THREE.Mesh(new THREE.PlaneGeometry(w,d),m);g.rotation.x=-Math.PI/2;g.position.set(x,y,z);g.receiveShadow=true;s.add(g);return g}
const box=(w:number,h:number,d:number,m:THREE.Material,x:number,y:number,z:number)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);b.position.set(x,y,z);b.castShadow=b.receiveShadow=true;s.add(b);return b}
// chão: grama, avenida (z de +200 até o estádio em -120), calçadas
plane(600,600,M('#5f8f3c'),0,0,0)
plane(14,330,M('#3d4144'),0,.02,40)
for(const x of [-9.5,9.5])plane(5,330,M('#cfc6b2'),x,.03,40)
for(let z=200;z>-110;z-=9)plane(.35,4,M('#f4f0e0'),0,.04,z)
// postes com bandeiras das duas cores
const C1=q.get('c1')||'#1f8a3c',C2=q.get('c2')||'#c42a22'
for(let z=180,i=0;z>-90;z-=22,i++)for(const x of [-12.5,12.5]){box(.25,9,.25,M('#555'),x,4.5,z);const f=box(.06,2.2,3.2,M(i%2?C1:C2,{side:THREE.DoubleSide}),x,7.6,z+ (x<0?1.6:1.6))}
// estádio no fim da avenida
const st=new THREE.Group();st.position.set(0,0,-175);s.add(st)
const ring=new THREE.Mesh(new THREE.CylinderGeometry(62,66,24,64,1,true),M('#d9d4c8',{side:THREE.DoubleSide}));ring.position.y=12;ring.castShadow=true;st.add(ring)
const cob=new THREE.Mesh(new THREE.TorusGeometry(64,3,8,64),M('#f2f2ee'));cob.rotation.x=Math.PI/2;cob.position.y=24.5;st.add(cob)
for(let a=0;a<64;a++){const ang=a/64*Math.PI*2,p=new THREE.Mesh(new THREE.BoxGeometry(1.2,24,1.2),M('#b9b2a4'));p.position.set(Math.sin(ang)*66.4,12,Math.cos(ang)*66.4);st.add(p)}
for(const [k,y] of [6,10,14,18].entries()){const t=new THREE.Mesh(new THREE.TorusGeometry(66.6,.5,4,64),M(k%2?C1:C2));t.position.y=y;t.rotation.x=Math.PI/2;st.add(t)}
// portão de entrada
const gate=box(22,13,4,M('#262a2d'),0,6.5,-108);box(16,10,4.2,M('#0d0f10'),0,5,-108)
box(24,3.2,4.6,M('#ffc400',{emissive:'#664d00'}),0,14.6,-108)
// torres de luz
for(const [x,z] of [[-70,-120],[70,-120],[-70,-230],[70,-230]]){box(1.5,52,1.5,M('#777'),x,26,z-55);box(9,5,1.5,M('#fffbe6',{emissive:'#fff6cc',emissiveIntensity:.8}),x,53,z-55)}
// prédios e árvores nas laterais (só pra dar escala)
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647
for(let z=190;z>-95;z-=14)for(const sd of [-1,1]){if(rnd()<.45){const t=new THREE.Mesh(new THREE.ConeGeometry(2.6,7,8),M('#2f6d2c'));t.position.set(sd*(16+rnd()*3),5,z);t.castShadow=true;s.add(t);box(.5,2,.5,M('#5b3d24'),t.position.x,1,z)}else{const h=8+rnd()*18;box(10,h,11,M(['#e6dcc6','#d8c3a5','#c9d3da','#efe6d2'][Math.floor(rnd()*4)]),sd*(24+rnd()*4),h/2,z)}}
// torcida na porta
const pes:THREE.Mesh[]=[];for(let i=0;i<140;i++){const c=i%2?C1:C2,m=new THREE.Mesh(new THREE.CapsuleGeometry(.32,.9,3,6),M(c));const sd=i%2?1:-1;m.position.set(sd*(8.5+rnd()*5),1,-92+rnd()*-12);m.userData.f=rnd()*6;m.castShadow=true;s.add(m);pes.push(m)}
// os dois ônibus, lado a lado
const a=criarOnibusEquipe(s,'casa'),b=criarOnibusEquipe(s,'visitante');a.setColor(C1);b.setColor(C2);a.setSecondaryColor('#111');b.setSecondaryColor('#111')
a.root.rotation.y=b.root.rotation.y=Math.PI
const T=+(q.get('dur')||6)
const ease=(t:number)=>t<1?1-Math.pow(1-t,2.2):1
;(window as any).renderAt=(t:number)=>{
 const k=Math.min(t/T,1)
 const zA=150-ease(k)*232, zB=zA+1.5
 a.root.position.set(-3.1,0,zA);b.root.position.set(3.1,0,zB);a.update(-zA);b.update(-zB)
 const zc=(zA+zB)/2, back=26-k*6, up=10-k*3
 cam.position.set(0,up,zc+back);cam.lookAt(0,3.5-k*.5,zc-30)
 sun.position.set(-60,90,zc+40);sun.target.position.set(0,0,zc-10)
 for(const p of pes)p.position.y=1+Math.max(0,Math.sin(t*9+p.userData.f))*.45*k
 r.render(s,cam)}
;(window as any).renderAt(0);(window as any).pronto=true
