import * as THREE from 'three'
import type { OnibusIdentidade } from './clube-identidade-model'
import type { criarOnibusEquipe } from './presidencia-onibus-equipe'

/** Mesma pintura no provador e na chegada. O escudo não é uma opção removível. */
export function pintarOnibusClube(rig:ReturnType<typeof criarOnibusEquipe>,p:OnibusIdentidade,escudo:(g:CanvasRenderingContext2D,x:number,y:number,h:number)=>void){
 const [principal,secundaria,detalhe=secundaria]=p.cores
 rig.setColor(principal);rig.setSecondaryColor(secundaria)
 function textura(w:number,h:number,teto=false){
  const c=document.createElement('canvas');c.width=w;c.height=h
  const g=c.getContext('2d')!;g.fillStyle=principal;g.fillRect(0,0,w,h)
  if(p.padrao==='faixa'){g.fillStyle=secundaria;if(teto)g.fillRect(w*.36,0,w*.28,h);else g.fillRect(0,h*.62,w,h*.20)}
  if(p.padrao==='linhas'){for(const [k,cor] of [[.7,secundaria],[.83,detalhe]] as const){g.fillStyle=cor;if(teto)g.fillRect(w*k,0,w*.045,h);else g.fillRect(0,h*k,w,h*.045)}}
  // Uma base neutra protege o desenho mesmo com cores iguais ou muito claras.
  const hh=teto?w*.77:h*.83,cx=w/2,cy=h/2
  g.fillStyle='#f4ecd6';g.strokeStyle='#0c0c0c';g.lineWidth=3
  g.beginPath();g.ellipse(cx,cy,hh*.52,hh*.53,0,0,Math.PI*2);g.fill();g.stroke()
  escudo(g,cx,cy,hh*.91)
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t
 }
 function placa(nome:string,w:number,h:number,map:THREE.Texture,x:number,y:number,z:number,rx:number,ry:number){
  const mesh=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map,roughness:.6,polygonOffset:true,polygonOffsetFactor:-2}))
  mesh.name=nome;mesh.position.set(x,y,z);mesh.rotation.set(rx,ry,0);rig.root.add(mesh);return mesh
 }
 const lado=textura(1200,256)
 // Placas separadas: nenhum escudo é espelhado na lateral oposta.
 placa('escudo-lateral-direita',10.8,2.3,lado,1.49,2.12,-.4,0,Math.PI/2)
 placa('escudo-lateral-esquerda',10.8,2.3,lado,-1.49,2.12,-.4,0,-Math.PI/2)
 placa('escudo-traseira',2.3,2.3,textura(256,256),0,2.15,-6.49,0,Math.PI)
 placa('escudo-teto',2.4,10.8,textura(256,1152,true),0,3.755,-.3,-Math.PI/2,0)
}
