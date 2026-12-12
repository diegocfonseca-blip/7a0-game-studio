// Cena de TESTE (não vai pro jogo): ABERTURA DA LIGA — o desfile dos clubes da sala (20 técnicos de verdade),
// cada um com o porta-bandeira de camisa do clube e a bandeira com o escudo, saindo do túnel e formando a roda no gramado.
import * as THREE from 'three'
// @ts-ignore
import {carregaJogadorNovo,criarJogadorNovo} from '../../src/escalacao/futebol3d/jogador-novo.mjs'
// @ts-ignore
import {uniformeDoTime} from '../../src/escalacao/futebol3d/uniformes.mjs'
import CLUBES from './clubes-abertura.json'
import logoLL from '../../src/escalacao/img/logo-ll.webp'
import PRESIDENTES from './presidentes-abertura.json'
import {comporPresidenteOriginal} from '../../src/escalacao/presidente-textura-original'

const ESCUDOS = import.meta.glob('../../src/escalacao/img/*-escudo.webp', { eager: true, query: '?url', import: 'default' }) as Record<string, string>
const urlEscudo = (f: string) => Object.entries(ESCUDOS).find(([k]) => k.endsWith('/' + f))?.[1]
const q = new URLSearchParams(location.search)
const W = +(q.get('w') || 960), H = +(q.get('h') || 720), T = +(q.get('dur') || 12)
const BASE = import.meta.env.BASE_URL
type Clube = { n: string, f: string, c: [string, string] }
const TIMES = (CLUBES as Clube[]).slice(0, +(q.get('n') || 20))
const N = TIMES.length

const r = new THREE.WebGLRenderer({ antialias: true }); r.setSize(W, H); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap
r.outputColorSpace = THREE.SRGBColorSpace; r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.3; document.body.appendChild(r.domElement)
const s = new THREE.Scene(); s.background = new THREE.Color('#0a1028'); s.fog = new THREE.Fog('#101a38', 110, 240)
const cam = new THREE.PerspectiveCamera(46, W / H, .2, 600)
s.add(new THREE.HemisphereLight('#c9d6ff', '#2a4a2a', 1.1))
const key = new THREE.SpotLight('#fff4dc', 1300, 140, .7, .5); key.position.set(20, 45, 30); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); s.add(key); s.add(key.target)
const fill = new THREE.SpotLight('#cfe0ff', 700, 140, .7, .6); fill.position.set(-30, 40, -20); s.add(fill); s.add(fill.target)

let seed = 9; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
const M = (c: string, o: any = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .8, ...o })
const box = (w: number, h: number, d: number, m: THREE.Material, x: number, y: number, z: number, p: THREE.Object3D = s) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); b.castShadow = b.receiveShadow = true; p.add(b); return b }
const tex = (w: number, h: number, draw: (g: CanvasRenderingContext2D) => void) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d')!); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t }
const loadImg = (src?: string) => new Promise<HTMLImageElement | null>(ok => { if (!src) return ok(null); const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = src })
const claro = (c: string) => { const v = new THREE.Color(c); return v.r * .3 + v.g * .59 + v.b * .11 > .5 }

// ---------- gramado com o logo no círculo central ----------
const gramaCv = document.createElement('canvas'); gramaCv.width = gramaCv.height = 1024
const grama = new THREE.CanvasTexture(gramaCv); grama.colorSpace = THREE.SRGBColorSpace; grama.anisotropy = 8
function pintaGrama(logo: HTMLImageElement | null) {
  const g = gramaCv.getContext('2d')!
  for (let i = 0; i < 14; i++) { g.fillStyle = i % 2 ? '#2f7a34' : '#378a3c'; g.fillRect(0, i * 1024 / 14, 1024, 1024 / 14) }
  g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 6; g.strokeRect(20, 20, 984, 984); g.beginPath(); g.moveTo(20, 512); g.lineTo(1004, 512); g.stroke()
  g.beginPath(); g.arc(512, 512, 150, 0, 7); g.stroke()
  // 🔨 a marca de verdade: o ícone LL + LEILÃO LEGENDS com a barrinha amarela, no creme com borda preta
  g.fillStyle = '#F4ECD6'; g.beginPath(); g.arc(512, 512, 144, 0, 7); g.fill(); g.lineWidth = 9; g.strokeStyle = '#0C0C0C'; g.stroke()
  if (logo) g.drawImage(logo, 512 - 34, 404, 68, 68)
  g.fillStyle = '#0C0C0C'; g.textAlign = 'center'; g.textBaseline = 'middle'
  const cabe = (txt: string, px: number, max: number) => { let f = px; g.font = `900 ${f}px Oswald, Impact, sans-serif`; while (g.measureText(txt).width > max && f > 16) { f -= 2; g.font = `900 ${f}px Oswald, Impact, sans-serif` } }
  cabe('LEGENDS', 52, 190); g.fillText('LEILÃO', 512, 506); g.fillText('LEGENDS', 512, 556)
  g.fillStyle = '#FFC400'; g.fillRect(452, 588, 120, 11); g.strokeStyle = '#0C0C0C'; g.lineWidth = 3; g.strokeRect(452, 588, 120, 11)
  grama.needsUpdate = true
}
pintaGrama(null)
const campo = new THREE.Mesh(new THREE.PlaneGeometry(70, 70 * 1.5), M('#fff', { map: grama })); campo.rotation.x = -Math.PI / 2; campo.receiveShadow = true; s.add(campo)
const pista = new THREE.Mesh(new THREE.RingGeometry(55, 66, 64), M('#2b2f36')); pista.rotation.x = -Math.PI / 2; pista.position.y = -.01; s.add(pista)

// ---------- arquibancada lotada, com as cores de TODOS os clubes misturadas ----------
const NG = 5600, gente = new THREE.InstancedMesh(new THREE.BoxGeometry(.55, 1, .45), M('#fff', { roughness: .9 }), NG); s.add(gente)
const cores = TIMES.flatMap(t => t.c).map(c => new THREE.Color(c))
const gD: { x: number, y: number, z: number, ph: number }[] = []
for (let i = 0; i < NG; i++) { const fila = Math.floor(rnd() * 22), ang = rnd() * Math.PI * 2, R = 60 + fila * 1.25; const x = Math.cos(ang) * R * 1.05, z = Math.sin(ang) * R * 1.3, y = 1.2 + fila * .85; gD.push({ x, y, z, ph: rnd() * 6.3 }); gente.setColorAt(i, cores[Math.floor(rnd() * cores.length)]) }
for (let k = 0; k < 22; k++) { const deg = new THREE.Mesh(new THREE.TorusGeometry(60 + k * 1.25, .5, 3, 80), M('#3a3f48')); deg.scale.set(1.05, 1.3, 1); deg.rotation.x = Math.PI / 2; deg.position.y = .6 + k * .85; s.add(deg) }
for (const [x, z] of [[-62, -82], [62, -82], [-62, 82], [62, 82]]) { box(1.4, 46, 1.4, M('#555'), x, 23, z); box(9, 4, 1.4, M('#fffbe8', { emissive: '#fff6d0', emissiveIntensity: 2 }), x, 46, z).lookAt(0, 0, 0) }

// ---------- túnel de entrada com o arco ----------
const ZT = -50
box(14, 7, 6, M('#1c1f24'), 0, 3.5, ZT - 3); box(10, 5.6, 6.2, M('#06080a'), 0, 2.8, ZT - 3)
const arcoT = tex(1024, 160, g => { g.fillStyle = '#ffc400'; g.fillRect(0, 0, 1024, 160); g.strokeStyle = '#0c0c0c'; g.lineWidth = 14; g.strokeRect(7, 7, 1010, 146); g.fillStyle = '#0c0c0c'; g.font = '900 78px Oswald, Impact, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('LEILÃO LEGENDS · ABERTURA', 512, 86) })
const arco = new THREE.Mesh(new THREE.PlaneGeometry(16, 2.5), new THREE.MeshStandardMaterial({ map: arcoT, emissive: '#ffffff', emissiveMap: arcoT, emissiveIntensity: .5 })); arco.position.set(0, 8.2, ZT + .05); s.add(arco)
// fumaça colorida na saída do túnel
const fumTex = tex(128, 128, g => { const gr = g.createRadialGradient(64, 64, 4, 64, 64, 62); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128) })
const fumaca: { sp: THREE.Sprite, x: number, z: number, ph: number }[] = []
for (const x of [-7.5, 7.5]) for (let i = 0; i < 9; i++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: fumTex, color: ['#ffc400', '#ffffff', '#c2452f'][i % 3], transparent: true, depthWrite: false, opacity: .5 })); s.add(sp); fumaca.push({ sp, x, z: ZT + 2, ph: i / 9 }) }
// colunas de fogo dos dois lados do túnel
const fogo: THREE.Mesh[] = []; for (const x of [-9, 9]) { const f = new THREE.Mesh(new THREE.ConeGeometry(.6, 5, 10, 1, true), new THREE.MeshBasicMaterial({ color: '#ffb12a', transparent: true, opacity: .9, blending: THREE.AdditiveBlending, depthWrite: false })); f.position.set(x, 3.5, ZT + 1); s.add(f); fogo.push(f) }

// ---------- o caminho do desfile: sai do túnel, vem pelo meio e abre a roda no círculo central ----------
const RODA = 17
const SAIDA = 0.5 // uma DUPLA de clubes a cada 0,5 s (duas filas lado a lado: 20 clubes em 5 s)
const ANDA = 8   // m/s (trote de desfile)
function posDe(i: number, t: number) {
  const t0 = .4 + Math.floor(i / 2) * SAIDA, u = t - t0, fila = i % 2 ? 1.6 : -1.6
  const ini = new THREE.Vector3(fila, 0, ZT + 1), meio = new THREE.Vector3(fila * .4, 0, -RODA * 1.12)
  if (u <= 0) return { p: ini.clone(), dir: new THREE.Vector3(0, 0, 1), chegou: false, vis: false }
  const d1 = ini.distanceTo(meio), d = u * ANDA
  if (d < d1) return { p: ini.clone().lerp(meio, d / d1), dir: meio.clone().sub(ini).normalize(), chegou: false, vis: true }
  // da boca do círculo, contorna a borda (um vai pra esquerda, o outro pra direita) até a sua vaga — os primeiros vão mais longe
  const lado = i % 2 ? 1 : -1, rank = Math.floor(i / 2), meia = Math.ceil(N / 2)
  const alvoAng = Math.PI * (meia - rank) / (meia + .5), raioMed = RODA * 1.06
  const ang = Math.min(alvoAng, (d - d1) / raioMed), chegou = ang >= alvoAng
  const p = new THREE.Vector3(Math.sin(ang) * RODA * lado, 0, -Math.cos(ang) * RODA * 1.12)
  const dir = chegou ? p.clone().multiplyScalar(-1).normalize() : new THREE.Vector3(Math.cos(ang) * lado, 0, Math.sin(ang) * 1.12).normalize()
  return { p, dir, chegou, vis: true }
}

// ---------- bandeiras ----------
function bandeiraTex(t: Clube, img: HTMLImageElement | null) {
  return tex(512, 340, g => {
    const [c1, c2] = t.c; g.fillStyle = c1; g.fillRect(0, 0, 512, 340); g.fillStyle = c2; g.fillRect(0, 0, 512, 34); g.fillRect(0, 306, 512, 34)
    g.globalAlpha = .18; for (let i = 0; i < 6; i++) g.fillRect(i * 96 - 20, 34, 40, 272); g.globalAlpha = 1
    if (img) { const h = 210, w = h * img.width / img.height; g.drawImage(img, 256 - w / 2, 46, w, h) }
    g.fillStyle = claro(c1) ? '#0c0c0c' : '#ffffff'; let f = 44; g.font = `900 ${f}px Oswald, Impact, sans-serif`; const nm = t.n.toUpperCase(); while (g.measureText(nm).width > 480 && f > 18) { f -= 2; g.font = `900 ${f}px Oswald, Impact, sans-serif` }
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(nm, 256, 284)
  })
}
type Del = { pres?: { j: any, acao: any, acaoP: any, dur: number, durP: number, cab: THREE.Mesh, osso: THREE.Object3D | undefined }, t: Clube, j: any, acao: any, acaoP: any, dur: number, durP: number, off: number, mastro: THREE.Group, flag: THREE.Mesh, base: Float32Array }
const dels: Del[] = []
// arte 2D do presidente que DOBRA (balança, inclina, amassa no passo) — a mesma da festa do campeão
const flex = (t: THREE.Texture, w: number, h: number) => { const g = new THREE.PlaneGeometry(w, h, 4, 18); g.translate(0, h / 2, 0); const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: t, transparent: true, side: THREE.DoubleSide, toneMapped: false, alphaTest: .05 })); (m.userData as any).base = Float32Array.from(g.attributes.position.array as Float32Array); (m.userData as any).h = h; return m }
function dobra(m: THREE.Mesh, t: number, vel: number, forca: number) { const base = (m.userData as any).base as Float32Array, h = (m.userData as any).h, pos = m.geometry.attributes.position as THREE.BufferAttribute, a = pos.array as Float32Array
  const pulo = Math.sin(t * vel), solo = Math.max(0, -pulo)
  for (let i = 0; i < a.length; i += 3) { const x = base[i], y = base[i + 1], u = y / h, cima = u * u
    a[i] = x * (1 + solo * .1 * (1 - u)) + Math.sin(t * vel * .5) * forca * cima; a[i + 1] = y * (1 - solo * .08); a[i + 2] = Math.cos(t * vel * .5) * forca * .6 * cima }
  pos.needsUpdate = true }

// papel picado + fogos no fim
const CONF = 1400, conf = new THREE.InstancedMesh(new THREE.PlaneGeometry(.16, .1), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }), CONF); s.add(conf)
const cD = [...Array(CONF)].map((_, i) => { conf.setColorAt(i, cores[i % cores.length].clone().lerp(new THREE.Color('#ffc400'), i % 4 === 0 ? .7 : 0)); return { x: (rnd() - .5) * 44, z: (rnd() - .5) * 50, y0: rnd() * 24, v: 1.3 + rnd() * 1.6, sp: rnd() * 6, w: rnd() * 6 } })
const brasa = tex(64, 64, g => { const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.35, 'rgba(255,255,255,.8)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64) })
type Fogo = { pts: THREE.Points, vel: Float32Array, t0: number, c: THREE.Vector3 }
const fogos: Fogo[] = []
for (let i = 0; i < 26; i++) {
  const n = 220, geo = new THREE.BufferGeometry(), vel = new Float32Array(n * 3)
  for (let k = 0; k < n; k++) { const th = rnd() * 6.28, ph = Math.acos(2 * rnd() - 1), v = 10 + rnd() * 4; vel.set([Math.sin(ph) * Math.cos(th) * v, Math.cos(ph) * v, Math.sin(ph) * Math.sin(th) * v], k * 3) }
  geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3))
  const t = TIMES[i % N], cor = claro(t.c[0]) || new THREE.Color(t.c[0]).getHSL({ h: 0, s: 0, l: 0 }).l > .2 ? t.c[0] : t.c[1]
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ map: brasa, color: cor, size: 2, fog: false, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); pts.visible = false; s.add(pts)
  fogos.push({ pts, vel, t0: T * .45 + i * .22 + rnd() * .2, c: new THREE.Vector3((rnd() - .5) * 90, 32 + rnd() * 16, (rnd() - .5) * 80) })
}

const clamp = (x: number) => Math.max(0, Math.min(1, x)), lerp = (a: number, b: number, u: number) => a + (b - a) * clamp(u), ease = (x: number) => { x = clamp(x); return x * x * (3 - 2 * x) }
const leg = document.createElement('div'); leg.style.cssText = 'position:fixed;left:18px;bottom:22px;display:flex;align-items:center;gap:10px;background:#0C0C0Ce6;border:3px solid #FFC400;border-radius:14px;padding:6px 14px 6px 8px;font-family:Oswald,Impact,sans-serif;color:#fff;text-transform:uppercase;box-shadow:4px 4px 0 #000;transition:none'
document.body.appendChild(leg)
const urlsEsc = TIMES.map(t => urlEscudo(t.f) ?? '')
const leg2 = leg.cloneNode() as HTMLDivElement; leg2.style.left = ''; leg2.style.right = '18px'; document.body.appendChild(leg2)
function umaLegenda(el: HTMLDivElement, i: number, k: number) {
  if (i < 0 || i >= N) { el.style.opacity = '0'; return }
  el.style.opacity = String(Math.min(1, k * 5, (1 - k) * 4 + .25))
  el.innerHTML = `<img src="${urlsEsc[i]}" style="height:46px;width:auto"><div><div style="font-size:11px;letter-spacing:.2em;color:#FFC400;font-weight:800">${i + 1}º A ENTRAR</div><div style="font-size:21px;font-weight:900;line-height:1">${TIMES[i].n}</div></div>`
}
function legenda(t: number) {
  const par = Math.floor((t - .4) / SAIDA), k = (t - .4) / SAIDA - par
  if (t > 7.6 || t < .6) { leg.style.opacity = '0'; leg2.style.opacity = '0'; return }
  umaLegenda(leg, par * 2, k); umaLegenda(leg2, par * 2 + 1, k)
}
function renderAt(t: number) {
 legenda(t)
  // 🎬 câmera: (1) baixa na boca do túnel vendo os primeiros saírem · (2) travelling do lado da fila · (3) sobe por cima mostrando a roda inteira
  if (t < 3.5) { const u = t / 3.5; cam.position.set(lerp(5, 3, u), lerp(2.2, 2.8, u), lerp(ZT + 14, ZT + 20, u)); cam.lookAt(0, 2.4, ZT + 1) }
  else if (t < 7.5) { // travelling do lado, seguindo o meio da fila
    const vis = dels.map((_, i) => posDe(i, t)).filter(x => x.vis), m = vis.reduce((a, x) => a.add(x.p), new THREE.Vector3()).multiplyScalar(1 / Math.max(1, vis.length))
    const u = (t - 3.5) / 4; cam.position.set(m.x - 13, lerp(4, 6, u), m.z + 5); cam.lookAt(m.x, 2.2, m.z) }
  else { const u = ease((t - 7.5) / (T - 7.5)); const ang = -.35 + u * .55; cam.position.set(Math.sin(ang) * lerp(40, 36, u), lerp(9, 16, u), Math.cos(ang) * lerp(40, 34, u)); cam.lookAt(0, 1.5, -2) }
  key.target.position.set(0, 0, -10); fill.target.position.set(0, 0, -10)
  for (let i = 0; i < dels.length; i++) {
    const d = dels[i], st = posDe(i, t)
    d.j.holder.visible = st.vis; d.mastro.visible = st.vis
    d.j.holder.position.copy(st.p); d.j.holder.lookAt(st.p.clone().add(st.dir))
    if (st.chegou) { d.acaoP.weight = 1; d.acao.weight = 0; d.acaoP.time = (t + d.off) % d.durP } else { d.acao.weight = 1; d.acaoP.weight = 0; d.acao.time = (t * 1 + d.off) % d.dur }
    d.j.mixer.update(0)
    // a bandeira vai no mastro, preso na mão direita
    const mao = d.j.root.getObjectByName('mixamorigRightHand'); const mp = mao ? mao.getWorldPosition(new THREE.Vector3()) : st.p.clone().add(new THREE.Vector3(0, 1.4, 0))
    if (d.pres) { // 🎩 o presidente em 3D, andando do lado de fora do porta-bandeira
      const P = d.pres, lado = new THREE.Vector3(-st.dir.z, 0, st.dir.x).multiplyScalar(1.5 * (i % 2 ? 1 : -1))
      P.j.holder.visible = st.vis; P.cab.visible = st.vis
      P.j.holder.position.copy(st.p).add(lado); P.j.holder.lookAt(P.j.holder.position.clone().add(st.dir))
      if (st.chegou) { P.acaoP.weight = 1; P.acao.weight = 0; P.acaoP.time = (t + i * .37) % P.durP } else { P.acao.weight = 1; P.acaoP.weight = 0; P.acao.time = (t + i * .37) % P.dur }
      P.j.mixer.update(0)
      if (P.osso) { P.j.root.updateMatrixWorld(true); const h = P.osso.getWorldPosition(new THREE.Vector3()); P.cab.position.copy(h).add(new THREE.Vector3(0, .17, 0)); P.cab.quaternion.copy(cam.quaternion) } }
    d.mastro.position.copy(mp); d.mastro.quaternion.copy(d.j.holder.quaternion); d.mastro.rotateZ(st.chegou ? Math.sin(t * 2.4 + i) * .25 : -.12)
    const pos = d.flag.geometry.attributes.position as THREE.BufferAttribute, a = pos.array as Float32Array
    for (let k = 0; k < a.length; k += 3) { const x = d.base[k]; a[k + 2] = d.base[k + 2] + Math.sin(t * 8 - x * 2.6 + i) * Math.max(0, x) * .22 }
    pos.needsUpdate = true
  }
  const fy = clamp(t / .4) * clamp((T * .55 - t) / .6) + clamp((t - T * .78) / .2)
  fogo.forEach((f, i) => { f.scale.set(1, fy * (.85 + Math.sin(t * 30 + i) * .15) + .001, 1); f.visible = fy > .02 })
  for (const f of fumaca) { const u = ((t / 3) + f.ph) % 1; f.sp.position.set(f.x + Math.sin(u * 5 + f.ph * 9) * .8, 1 + u * 9, f.z); f.sp.scale.setScalar(2 + u * 7); f.sp.material.opacity = .5 * (1 - u) }
  const o = new THREE.Object3D()
  for (let i = 0; i < NG; i++) { const g = gD[i]; o.position.set(g.x, g.y + Math.max(0, Math.sin(t * 7 + g.ph)) * .35, g.z); o.rotation.set(0, 0, 0); o.updateMatrix(); gente.setMatrixAt(i, o.matrix) } gente.instanceMatrix.needsUpdate = true
  const ti = T * .6
  for (let i = 0; i < CONF; i++) { const c = cD[i], ini = Math.max(0, t - ti); const y = c.y0 + 22 - ((ini * c.v) % (c.y0 + 22)); o.position.set(c.x + Math.sin(t * 1.2 + c.w) * 1.2, t < ti ? -5 : y, c.z); o.rotation.set(t * c.sp, t * c.sp * .6, c.w); o.updateMatrix(); conf.setMatrixAt(i, o.matrix) } conf.instanceMatrix.needsUpdate = true
  for (const f of fogos) { const u = t - f.t0; f.pts.visible = u > 0 && u < 2; if (!f.pts.visible) continue; const a = (f.pts.geometry.attributes.position as THREE.BufferAttribute).array as Float32Array; for (let k = 0; k < a.length; k += 3) { a[k] = f.c.x + f.vel[k] * u; a[k + 1] = f.c.y + f.vel[k + 1] * u - 4.9 * u * u; a[k + 2] = f.c.z + f.vel[k + 2] * u }; (f.pts.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true; (f.pts.material as THREE.PointsMaterial).opacity = Math.max(0, 1 - u / 2) }
  r.render(s, cam)
}

;(async () => {
  try { await document.fonts.load('900 40px Oswald') } catch { /* */ }
  const asset = await carregaJogadorNovo(BASE)
  const imgs = await Promise.all(TIMES.map(t => loadImg(urlEscudo(t.f))))
  pintaGrama(await loadImg(logoLL))
  const presImgs = await Promise.all(TIMES.map(t => { const pv = (PRESIDENTES as Record<string, unknown>)[t.n]; return pv ? comporPresidenteOriginal(pv as any, 'standing').catch(() => null) : Promise.resolve(null) }))
  const PELES = ['#f1c9a5', '#e0b08a', '#c68c64', '#a8714d', '#7a4a2c', '#5a3520']
  TIMES.forEach((t, i) => {
    const j = criarJogadorNovo(asset, uniformeDoTime(t.n, t.c[0], t.c[1]), PELES[Math.floor(rnd() * PELES.length)]); j.holder.scale.setScalar(1.45); s.add(j.holder)
    const acao = (j.acao('trote') ?? j.acao('idle'))!, acaoP = (j.acao(['comemora1', 'comemora2', 'comemora3'][i % 3]) ?? j.acao('idle'))!
    acao.play(); acaoP.play(); acao.weight = 1; acaoP.weight = 0
    const mastro = new THREE.Group(); s.add(mastro); box(.06, 4.2, .06, M('#dcdcdc', { metalness: .6, roughness: .3 }), 0, 1.6, 0, mastro)
    const geo = new THREE.PlaneGeometry(2.6, 1.72, 14, 6); geo.translate(1.3, 0, 0)
    const frente = bandeiraTex(t, imgs[i]), verso = frente.clone(); verso.wrapS = THREE.RepeatWrapping; verso.repeat.x = -1; verso.offset.x = 1; verso.needsUpdate = true // verso lido do lado certo (nada espelhado)
    const flag = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: frente, side: THREE.FrontSide, roughness: .85 })); flag.position.set(.03, 2.7, 0); flag.castShadow = true; mastro.add(flag)
    const tras = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: verso, side: THREE.BackSide, roughness: .85 })); flag.add(tras)
    let pres: Del['pres']
    const pa = presImgs[i]
    if (pa) {
      const cv = pa.canvas as HTMLCanvasElement, b = pa.bounds, g = cv.getContext('2d', { willReadFrequently: true })!
      // 🎨 as cores da roupa saem do desenho que a pessoa montou (paletó, camisa, calça, sapato), nada chutado
      const amostra = (fx: number, fy: number, fw: number, fh: number) => { const x = b.left + (b.right - b.left) * fx, y = b.top + (b.bottom - b.top) * fy, w = Math.max(2, (b.right - b.left) * fw), h = Math.max(2, (b.bottom - b.top) * fh)
        const d = g.getImageData(Math.round(x), Math.round(y), Math.round(w), Math.round(h)).data; let r = 0, gg = 0, bb = 0, n = 0; for (let k = 0; k < d.length; k += 4) if (d[k + 3] > 200) { r += d[k]; gg += d[k + 1]; bb += d[k + 2]; n++ }
        return n ? '#' + [r, gg, bb].map(v => Math.round(v / n).toString(16).padStart(2, '0')).join('') : null }
      const paleto = amostra(.18, .42, .1, .12) ?? '#222', camisa = amostra(.47, .33, .06, .06) ?? '#eee', calca = amostra(.36, .75, .1, .1) ?? '#222', sapato = amostra(.34, .96, .1, .025) ?? '#111', pele = amostra(.47, .14, .05, .04)
      const kit = { tipo: 'liso', corpo: paleto, mangas: paleto, gola: camisa, detalhe: camisa, calcao: calca, meiao: calca, chuteira: sapato }
      const pj = criarJogadorNovo(asset, kit, pele); pj.holder.scale.setScalar(1.45); s.add(pj.holder)
      const osso = pj.root.getObjectByName('mixamorigHead'); if (osso) osso.scale.setScalar(.001) // a cabeça do boneco sai: entra a do desenho dela
      const pa1 = (pj.acao('trote') ?? pj.acao('idle'))!, pa2 = (pj.acao('idle'))!; pa1.play(); pa2.play(); pa2.weight = 0
      // cabeça + cabelo + barba do presidente (o mesmo recorte do busto do jogo)
      const hc = document.createElement('canvas'); hc.width = 340; hc.height = 330; hc.getContext('2d')!.drawImage(cv, 342, 0, 340, 330, 0, 0, 340, 330) // só cabeça, cabelo e barba (sem a gola do desenho)
      const ht = new THREE.CanvasTexture(hc); ht.colorSpace = THREE.SRGBColorSpace
      const cab = new THREE.Mesh(new THREE.PlaneGeometry(.66, .64), new THREE.MeshBasicMaterial({ map: ht, transparent: true, alphaTest: .05, toneMapped: false, depthWrite: true })); s.add(cab)
      pres = { j: pj, acao: pa1, acaoP: pa2, dur: pa1.getClip().duration, durP: pa2.getClip().duration, cab, osso }
    }
    dels.push({ pres, t, j, acao, acaoP, dur: acao.getClip().duration, durP: acaoP.getClip().duration, off: rnd() * 3, mastro, flag, base: Float32Array.from(geo.attributes.position.array as Float32Array) })
  })
  ;(window as any).renderAt = renderAt; renderAt(0); (window as any).pronto = true
})()
