import * as THREE from 'three'
import { criarOnibusEquipe } from './presidencia-onibus-equipe'
import { pintarOnibusClube } from './onibus-pintura'
import type { OnibusIdentidade } from './clube-identidade-model'

export type VistaOnibus='lateral'|'tras'|'teto'
export function montarProvadorOnibus(canvas:HTMLCanvasElement,p:OnibusIdentidade,img:CanvasImageSource){
 const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:false})
 renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.5));renderer.outputColorSpace=THREE.SRGBColorSpace
 const scene=new THREE.Scene();scene.background=new THREE.Color('#13261b')
 const cam=new THREE.PerspectiveCamera(36,1,.1,150)
 scene.add(new THREE.HemisphereLight('#fff4df','#315e3c',2))
 const light=new THREE.DirectionalLight('#ffffff',3);light.position.set(8,15,12);scene.add(light)
 const rig=criarOnibusEquipe(scene,'provador-onibus-final')
 pintarOnibusClube(rig,p,(g,x,y,h)=>{const im=img as HTMLImageElement;const w=h*(im.naturalWidth||im.width)/(im.naturalHeight||im.height);g.drawImage(img,x-w/2,y-h/2,w,h)})
 const piso=new THREE.Mesh(new THREE.PlaneGeometry(70,70),new THREE.MeshStandardMaterial({color:'#203c2a',roughness:1}));piso.rotation.x=-Math.PI/2;piso.position.y=.01;scene.add(piso)
 let vista:VistaOnibus='lateral',vivo=true
 function render(){if(!vivo)return;const w=canvas.clientWidth,h=canvas.clientHeight;if(w<2||h<2)return;renderer.setSize(w,h,false);cam.aspect=w/h
  const scale=cam.aspect<1.4?1.4/cam.aspect:1
  const pos=vista==='teto'?[.05,24,0]:vista==='tras'?[0,6,-24]:[22,10,14]
  cam.position.set(pos[0]*scale,pos[1]*scale,pos[2]*scale);cam.lookAt(0,1.8,0);cam.updateProjectionMatrix();renderer.render(scene,cam)
 }
 const obs=new ResizeObserver(render);obs.observe(canvas);render()
 return{vista(v:VistaOnibus){vista=v;render()},dispose(){vivo=false;obs.disconnect();scene.traverse((o)=>{const m=o as THREE.Mesh;m.geometry?.dispose();const mats=Array.isArray(m.material)?m.material:m.material?[m.material]:[];for(const material of mats){const mat=material as THREE.MeshStandardMaterial;mat.map?.dispose();mat.dispose()}});renderer.dispose()}}
}
