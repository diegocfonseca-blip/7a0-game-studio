import * as THREE from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
const q=new URLSearchParams(location.search),url=q.get('f')!
const r=new THREE.WebGLRenderer({antialias:true});r.setSize(900,700);r.outputColorSpace=THREE.SRGBColorSpace;document.body.appendChild(r.domElement)
const s=new THREE.Scene();s.background=new THREE.Color('#d9d4c8');s.add(new THREE.HemisphereLight('#fff','#776',2));const d=new THREE.DirectionalLight('#fff',2);d.position.set(3,5,4);s.add(d)
new GLTFLoader().load(url,g=>{const o=g.scene;s.add(o);const b=new THREE.Box3().setFromObject(o),sz=b.getSize(new THREE.Vector3()),c=b.getCenter(new THREE.Vector3())
 const cam=new THREE.PerspectiveCamera(35,900/700,.01,100);cam.position.set(c.x+sz.y*.5,c.y+sz.y*.1,c.z+sz.y*1.9);cam.lookAt(c);
 const names:string[]=[];o.traverse((x:any)=>{if(x.isMesh)names.push(x.name)});(window as any).info={anims:g.animations.map(a=>a.name).slice(0,30),meshes:names.slice(0,30),size:sz.toArray()}
 r.render(s,cam);(window as any).pronto=true})
