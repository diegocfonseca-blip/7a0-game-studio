// 🧑‍💼 Presidente 3D (08/12): o boneco girando na hora de ESCOLHER o personagem. Carregado sob demanda (lazy),
// então o three.js e os arquivos 3D só descem pra quem abre o editor. Arrastar gira; sem zoom e sem arrastar a câmera.
// O tom de pele é pintado no próprio material: cada peça traz a cor de pele de referência dela (extras.pele) e o
// shader troca os pixels com cara de pele (tom laranja-rosado, nem escuro de cabelo, nem dourado de roupa) — 08/12: o rosto, mais pálido,
// também entra (antes ficava claro com a pele escura); o brilho de cada ponto é mantido, comprimido nos claros pra não estourar — assim cabeça e corpo, que vieram de bonecos diferentes, ficam iguais.
import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { TONS_PELE, type TomPele } from './presidente-pele'
import { arquivoCabeca3D, arquivoCorpo3D } from './presidente-3d-catalogo'

const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
const cache = new Map<string, Promise<THREE.Group>>()
function carregar(arquivo: string): Promise<THREE.Group> {
  let p = cache.get(arquivo)
  if (!p) {
    p = loader.loadAsync(import.meta.env.BASE_URL + arquivo).then(g => g.scene)
    p.catch(() => cache.delete(arquivo))
    cache.set(arquivo, p)
  }
  return p
}
type Dados = { pele: [number, number, number]; tipo?: string; corte?: number; bhx?: number }
function dadosDa(root: THREE.Object3D): Dados {
  let d: Dados = { pele: [190, 120, 75] }
  root.traverse(o => { const u = o.userData as Partial<Dados>; if (Array.isArray(u.pele) && u.pele.length === 3) d = u as Dados })
  return d
}
function vestir(peca: THREE.Group, alvo: { value: THREE.Vector3 }): THREE.Group {
  const c = peca.clone(true), dd = dadosDa(peca), ref = dd.pele
  // corpo: a pele do queixo do corpo (debaixo da barba da cabeça) some; a gola fica inteira
  const roupa = dd.tipo === 'roupa' && typeof dd.corte === 'number' && typeof dd.bhx === 'number'
  c.traverse(o => {
    const m = o as THREE.Mesh
    if (!m.isMesh) return
    if (!m.geometry.attributes.normal) m.geometry.computeVertexNormals()
    const mat = (m.material as THREE.MeshStandardMaterial).clone()
    if (!roupa) mat.side = THREE.DoubleSide // cabeça: furinho na barba mostra o lado de dentro, não o fundo
    mat.onBeforeCompile = sh => {
      sh.uniforms.uRef = { value: new THREE.Vector3(ref[0] / 255, ref[1] / 255, ref[2] / 255) }
      sh.uniforms.uAlvo = alvo
      sh.uniforms.uCorte = { value: roupa ? dd.corte! : 0 }
      sh.uniforms.uBhx = { value: roupa ? dd.bhx! : 0 }
      sh.vertexShader = 'varying vec3 vPc;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvPc=position;')
      sh.fragmentShader = 'uniform vec3 uRef;uniform vec3 uAlvo;uniform float uCorte;uniform float uBhx;varying vec3 vPc;\n' + sh.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>
 vec3 cs=pow(max(diffuseColor.rgb,vec3(0.0)),vec3(1.0/2.2));float lt=dot(cs,vec3(.299,.587,.114)),lr=dot(uRef,vec3(.299,.587,.114));
 vec3 c8=cs*255.0;float mx=max(c8.r,max(c8.g,c8.b)),mn=min(c8.r,min(c8.g,c8.b)),sp=mx-mn;
 float w=smoothstep(12.0,22.0,c8.r-c8.g)*smoothstep(2.0,10.0,c8.g-c8.b)*smoothstep(26.0,36.0,sp)*(1.0-smoothstep(140.0,165.0,sp))*smoothstep(100.0,120.0,c8.r)*smoothstep(0.6,0.75,lt/lr)*(1.0-smoothstep(0.0,14.0,(c8.g-c8.b)-(c8.r-c8.g)));
 float kk=lt/lr;kk=kk<1.0?kk:1.0+(kk-1.0)*0.3;vec3 tt=clamp(uAlvo*kk,0.0,1.0);diffuseColor.rgb=pow(mix(cs,tt,w),vec3(2.2));
 if(uCorte>0.0&&vPc.x>uBhx-0.01&&(vPc.y>uCorte+0.003||(w>0.3&&abs(vPc.z)<0.025&&vPc.y>uCorte-0.025)))discard;`)
    }
    m.material = mat
  })
  return c
}
const corDoTom = (t?: TomPele) => { const rgb = (TONS_PELE.find(x => x.id === t) ?? TONS_PELE.find(x => x.id === 'medium')!).rgb; return new THREE.Vector3(rgb[0] / 255, rgb[1] / 255, rgb[2] / 255) }

export default function Presidente3D({ corpo, cabeca, tom, rosto = false }: { corpo: string; cabeca: string; tom?: TomPele; rosto?: boolean }) {
  const box = useRef<HTMLDivElement>(null)
  const cena = useRef<{ boneco: THREE.Group; alvo: { value: THREE.Vector3 }; enquadra: (rosto: boolean) => void } | null>(null)
  const [estado, setEstado] = useState<'carregando' | 'ok' | 'erro'>('carregando')
  const rostoRef = useRef(rosto)
  rostoRef.current = rosto

  // cena: uma vez só
  useEffect(() => {
    const el = box.current
    if (!el) return
    let renderer: THREE.WebGLRenderer
    try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }) } catch { setEstado('erro'); return }
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1))
    renderer.outputColorSpace = THREE.SRGBColorSpace
    el.appendChild(renderer.domElement)
    renderer.domElement.style.touchAction = 'pan-y'
    const scene = new THREE.Scene()
    scene.add(new THREE.HemisphereLight(0xffffff, 0x998866, 2.0))
    const sol = new THREE.DirectionalLight(0xffffff, 1.5); sol.position.set(2, 4, 3); scene.add(sol)
    const cam = new THREE.PerspectiveCamera(28, 1, 0.01, 50)
    const boneco = new THREE.Group(); boneco.rotation.y = -Math.PI / 2; scene.add(boneco)
    const giro = new OrbitControls(cam, renderer.domElement)
    giro.enableZoom = false; giro.enablePan = false; giro.enableDamping = true
    giro.minPolarAngle = giro.maxPolarAngle = Math.PI / 2
    giro.autoRotate = true; giro.autoRotateSpeed = 1.2
    giro.addEventListener('start', () => { giro.autoRotate = false })
    const enquadra = (r: boolean) => {
      const b = new THREE.Box3().setFromObject(boneco)
      if (b.isEmpty()) return
      const alt = b.max.y - b.min.y, cy = r ? b.max.y - alt * 0.12 : (b.max.y + b.min.y) / 2, d = r ? alt * 0.62 : alt * 2.05
      giro.target.set(0, cy, 0)
      const dir = cam.position.clone().sub(giro.target).setY(0)
      if (dir.lengthSq() < 1e-6) dir.set(0, 0, 1)
      cam.position.copy(giro.target).add(dir.normalize().multiplyScalar(d))
      giro.update()
    }
    const alvo = { value: new THREE.Vector3() }
    cena.current = { boneco, alvo, enquadra }
    const ajusta = () => { const w = el.clientWidth || 1, h = el.clientHeight || 1; renderer.setSize(w, h, false); renderer.domElement.style.width = '100%'; renderer.domElement.style.height = '100%'; cam.aspect = w / h; cam.updateProjectionMatrix() }
    ajusta()
    const ro = new ResizeObserver(ajusta); ro.observe(el)
    let raf = 0, visivel = true
    const io = new IntersectionObserver(es => { visivel = es.some(e => e.isIntersecting) }); io.observe(el)
    const anda = () => { raf = requestAnimationFrame(anda); if (!visivel || document.hidden) return; giro.update(); renderer.render(scene, cam) }
    anda()
    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); giro.dispose()
      boneco.traverse(o => { const m = o as THREE.Mesh; if (m.isMesh) (m.material as THREE.Material).dispose() })
      renderer.dispose(); renderer.domElement.remove(); cena.current = null
    }
  }, [])

  // peças: troca na hora
  useEffect(() => {
    let vivo = true
    setEstado(e => (e === 'erro' ? e : 'carregando'))
    Promise.all([carregar(arquivoCorpo3D(corpo)), carregar(arquivoCabeca3D(cabeca))]).then(([c, h]) => {
      const s = cena.current
      if (!vivo || !s) return
      const primeira = s.boneco.children.length === 0
      for (const o of [...s.boneco.children]) { s.boneco.remove(o); o.traverse(x => { const m = x as THREE.Mesh; if (m.isMesh) (m.material as THREE.Material).dispose() }) }
      s.boneco.add(vestir(c, s.alvo), vestir(h, s.alvo))
      if (primeira) s.enquadra(rostoRef.current)
      setEstado('ok')
    }, () => { if (vivo) setEstado('erro') })
    return () => { vivo = false }
  }, [corpo, cabeca])

  useEffect(() => { const s = cena.current; if (s) s.alvo.value.copy(corDoTom(tom)) }, [tom])
  useEffect(() => { cena.current?.enquadra(rosto) }, [rosto])

  return <div ref={box} className="p3d-box" style={{ position: 'relative', width: '100%', height: '100%', minHeight: 260, background: estado === 'erro' ? 'transparent' : '#F4ECD6', cursor: 'grab' }}>
    {estado === 'carregando' && <span className="p3d-msg" style={{ position: 'absolute', left: 0, right: 0, bottom: 8, textAlign: 'center', fontWeight: 800, fontSize: 12, opacity: 0.7, pointerEvents: 'none' }}>⏳</span>}
  </div>
}
