import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import type { AssentoComplexo } from './presidencia-complexo-arquitetura'
import type { StadiumSave } from './estadiodata'
import { publicoDoEstadio, type DiaEstadio } from './presidencia-estadio-publico'
import { estadioVisualValido } from './presidencia-estadio-validacao'
import { geometriaHumana, materialHumano } from './presidencia-humano-acabamento'

type Colors = { homeColor?: string; awayColor?: string }
export type PublicoTorcidaComplexo = Colors & (
  | { mode: 'off' }
  | { mode: 'qa-sample'; /** Frações de 0 a 1, sem público implícito. */ homeOccupancy?: number; awayOccupancy?: number }
  | { mode: 'career'; stadium: StadiumSave; day: DiaEstadio; away?: { stadium: StadiumSave; day: DiaEstadio } }
)
type Side = 'home' | 'away'
type Part = 'skin' | 'shirt' | 'lower'
type Place = AssentoComplexo & { side: Side; rank: number }
export const LIMITE_TORCIDA_COMPLEXO = 800
const UP = new THREE.Vector3(0, 1, 0)
const fraction = (value: unknown) => typeof value === 'number' && Number.isFinite(value) ? THREE.MathUtils.clamp(value, 0, 1) : 0
const hash = (key: string) => {
  let value = 2166136261
  for (let i = 0; i < key.length; i++) value = Math.imul(value ^ key.charCodeAt(i), 16777619)
  return value >>> 0
}
const color = (value: unknown, fallback: string) => typeof value === 'string' && (/^#[\da-f]{3}(?:[\da-f]{3})?$/i.test(value) || Object.prototype.hasOwnProperty.call(THREE.Color.NAMES, value.toLowerCase()))
  ? new THREE.Color(value).getHexString() : new THREE.Color(fallback).getHexString()

/** Static seated figures, measured from the step, with no facial features.
 * The seat supports the pelvis; bent knees clear its front edge, and both
 * soles remain on the same step instead of scaling a standing character. */
function seatedGeometry(seatHeight: number): Record<Part, THREE.BufferGeometry> {
  const pieces: Record<Part, THREE.BufferGeometry[]> = { skin: [], shirt: [], lower: [] }
  const add = (part: Part, geometry: THREE.BufferGeometry, x: number, y: number, z: number, shade = 1) => {
    geometry.translate(x, y, z)
    const flat = geometry.index ? geometry.toNonIndexed() : geometry
    if (flat !== geometry) geometry.dispose()
    // The three instanced batches keep their per-supporter colors. Hair and
    // shoe finish are baked into vertex colors, without extra draw calls or
    // materials and without coloring the anonymous face with facial marks.
    let colors = flat.getAttribute('color')
    if (!colors) {
      colors = new THREE.Float32BufferAttribute(new Float32Array(flat.getAttribute('position').count * 3).fill(1), 3)
      flat.setAttribute('color', colors)
    }
    if (shade !== 1) for (let i = 0; i < colors.count; i++) colors.setXYZ(i, colors.getX(i) * shade, colors.getY(i) * shade, colors.getZ(i) * shade)
    pieces[part].push(flat)
  }
  const shape = (part: Part, form: Parameters<typeof geometriaHumana>[0], w: number, h: number, d: number, x: number, y: number, z: number, shade = 1) => {
    const geometry = geometriaHumana(form, 'crowd')
    geometry.scale(w, h, d); add(part, geometry, x, y, z, shade)
  }
  const limb = (part: Part, form: 'upperArm' | 'forearm' | 'thigh' | 'shin', a: THREE.Vector3, b: THREE.Vector3, width: number, depth = width) => {
    // Profile +Y is proximal: the fuller shoulder/thigh belongs at a,
    // while its taper reaches the elbow/knee at b.
    const direction = a.clone().sub(b), geometry = geometriaHumana(form, 'crowd')
    geometry.scale(width, direction.length(), depth)
    geometry.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(UP, direction.normalize()))
    add(part, geometry, (a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2)
  }
  shape('lower', 'pelvis', .31, .15, .235, 0, seatHeight + .075, -.055)
  shape('shirt', 'torso', .43, .47, .255, 0, seatHeight + .355, -.055)
  add('skin', new THREE.CylinderGeometry(.057, .065, .085, 8), 0, seatHeight + .625, -.055)
  shape('skin', 'head', .255, .335, .275, 0, seatHeight + .81, -.055)
  shape('skin', 'hair', .262, .341, .282, 0, seatHeight + .812, -.055, .09)
  for (const side of [-1, 1]) {
    const shoulder = new THREE.Vector3(side * .21, seatHeight + .535, -.055)
    const elbow = new THREE.Vector3(side * .225, seatHeight + .27, .13)
    const sleeveEnd = shoulder.clone().lerp(elbow, .42)
    const hand = new THREE.Vector3(side * .15, seatHeight + .17, .27)
    limb('shirt', 'upperArm', shoulder, sleeveEnd, .145, .135)
    limb('skin', 'upperArm', sleeveEnd, elbow, .102, .096)
    limb('skin', 'forearm', elbow, hand, .095, .082)
    const palm = new THREE.SphereGeometry(1, 8, 4)
    palm.scale(.046, .035, .065); add('skin', palm, hand.x, hand.y, hand.z)
    const hip = new THREE.Vector3(side * .105, seatHeight + .08, -.055)
    const knee = new THREE.Vector3(side * .11, seatHeight + .065, .27)
    limb('lower', 'thigh', hip, knee, .15, .145)
    limb('lower', 'shin', knee, new THREE.Vector3(side * .11, .095, .29), .114, .105)
    shape('lower', 'shoe', .14, .095, .24, side * .11, .0475, .365, .32)
  }
  return Object.fromEntries((['skin', 'shirt', 'lower'] as const).map(part => {
    const geometry = mergeGeometries(pieces[part], false)!
    pieces[part].forEach(piece => piece.dispose())
    geometry.computeBoundingBox(); geometry.computeBoundingSphere()
    return [part, geometry]
  })) as Record<Part, THREE.BufferGeometry>
}

/** 🪑 25/10 TORCIDA DISTANTE: o torcedor de baixo-polígono (~60 triângulos contra ~2300 do detalhado) que enche os milhares de
 * assentos que ficavam vazios. Mesmas 3 partes (pele/camisa/calça) e as mesmas cores — de longe ninguém distingue; de perto os
 * detalhados continuam onde estão. Sentado na mesma altura do banco. */
function farGeometry(seatHeight: number): Record<Part, THREE.BufferGeometry> {
  const pieces: Record<Part, THREE.BufferGeometry[]> = { skin: [], shirt: [], lower: [] }
  const add = (part: Part, geometry: THREE.BufferGeometry, x: number, y: number, z: number) => {
    geometry.translate(x, y, z)
    const flat = geometry.index ? geometry.toNonIndexed() : geometry
    if (flat !== geometry) geometry.dispose()
    flat.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(flat.getAttribute('position').count * 3).fill(1), 3))
    pieces[part].push(flat)
  }
  add('lower', new THREE.BoxGeometry(.34, .16, .26), 0, seatHeight + .08, -.05) // (pélvis no banco)
  add('lower', new THREE.BoxGeometry(.3, .14, .34), 0, seatHeight + .07, .17) // (coxas pra frente)
  add('shirt', new THREE.BoxGeometry(.42, .46, .24), 0, seatHeight + .36, -.055) // (tronco)
  add('shirt', new THREE.BoxGeometry(.12, .3, .12), -.26, seatHeight + .4, 0) // (braços)
  add('shirt', new THREE.BoxGeometry(.12, .3, .12), .26, seatHeight + .4, 0)
  add('skin', new THREE.SphereGeometry(.13, 6, 4), 0, seatHeight + .78, -.055) // (cabeça)
  return Object.fromEntries((['skin', 'shirt', 'lower'] as const).map(part => {
    const geometry = mergeGeometries(pieces[part], false)!
    pieces[part].forEach(piece => piece.dispose())
    geometry.computeBoundingBox(); geometry.computeBoundingSphere()
    return [part, geometry]
  })) as Record<Part, THREE.BufferGeometry>
}
/** Pessoas de poucos pixels conservam cadeira, cor e largura. Na transmissão
 * e na vista distante, planos cruzados poupam membros que não são distinguíveis.
 * Quem passeia perto continua vendo a malha detalhada. */
function pixelGeometry(seatHeight:number):Record<Part,THREE.BufferGeometry>{
 const part=(w:number,h:number,y:number)=>{const upright=new THREE.PlaneGeometry(w,h),top=new THREE.PlaneGeometry(w,w*.65);upright.translate(0,y,-.055);top.rotateX(-Math.PI/2);top.translate(0,y+h*.3,-.055);const g=mergeGeometries([upright,top],false)!;upright.dispose();top.dispose();g.setAttribute('color',new THREE.Float32BufferAttribute(new Float32Array(g.getAttribute('position').count*3).fill(1),3));return g};
 return{skin:part(.26,.26,seatHeight+.78),shirt:part(.48,.46,seatHeight+.36),lower:part(.34,.16,seatHeight+.08)}
}
/** teto da torcida DISTANTE (baixo-polígono), além dos `LIMITE_TORCIDA_COMPLEXO` detalhados */
// 🪶 05/12 (Diego: *"coloque menos torcida desenhada… mais fake… que fique mais leve"*): 7000 → 3500. Com o estádio pronto do Brasil
// Oficial o mapa 3D caía pela metade na bancada; menos gente distante e mais dela como 'pontinho' (ver o corte de pixels abaixo).
export const LIMITE_TORCIDA_LONGE = 3500
/** ⚡ 25/10: com a câmera conhecida, só os N torcedores MAIS PERTO dela usam o boneco detalhado (os outros, o simples — de longe é igual) */
export const PERTO_DA_CAMERA = 260

/** Visual sample only. Seats come from the actual architecture; attendance
 * never buys a stand, creates a visitor, changes income or runs another clock. */
export function criarTorcidaComplexo(scene: THREE.Scene, seats: readonly AssentoComplexo[], population: PublicoTorcidaComplexo = { mode: 'off' },options:{detailedDistance?:number;pixelDistance?:number;detailLimit?:number}={}) {
  const root = new THREE.Group(); root.name = 'complexo-torcida-sentada'; scene.add(root)
  // (os corpos que só fazem sombra moram num grupo À PARTE: dentro de `root` só existe gente de verdade)
  const rootSombra = new THREE.Group(); rootSombra.name = 'complexo-torcida-sombra'; scene.add(rootSombra)
  const seen = new Set<string>(), places: Place[] = []
  let invalidSeats = 0
  for (const seat of seats) {
    if (!seat || typeof seat.id !== 'string' || !seat.id || seen.has(seat.id)
      || !['geral', 'cadeiras', 'visitante', 'camarote'].includes(seat.sector)
      || !['lower', 'upper'].includes(seat.tier)
      || (seat.supporterSide !== undefined && !['home', 'away'].includes(seat.supporterSide))
      || ![seat.position?.x, seat.position?.y, seat.position?.z, seat.heading, seat.seatHeight, seat.row, seat.column].every(Number.isFinite)
      || seat.seatHeight < .25 || seat.seatHeight > .75) { invalidSeats++; continue }
    seen.add(seat.id)
    places.push({ ...seat, position: { ...seat.position }, side: seat.supporterSide ?? (seat.sector === 'visitante' ? 'away' : 'home'), rank: hash(seat.id) })
  }
  const ranked = {
    home: places.filter(p => p.side === 'home').sort((a, b) => a.rank - b.rank || a.id.localeCompare(b.id)),
    away: places.filter(p => p.side === 'away').sort((a, b) => a.rank - b.rank || a.id.localeCompare(b.id)),
  }
  const available = { home: ranked.home.length, away: ranked.away.length }
  const budget = Math.min(LIMITE_TORCIDA_COMPLEXO, places.length)
  // Fixed side quotas keep increases monotonic and avoid moving home fans when
  // an independently supplied away attendance changes. Unused seats stay empty.
  const quota = { home: places.length ? Math.round(budget * available.home / places.length) : 0, away: 0 }
  quota.away = budget - quota.home
  // (a torcida distante: a cota de TODOS os assentos, até o teto, na mesma proporção)
  const budgetLonge = Math.min(LIMITE_TORCIDA_LONGE, places.length)
  const quotaLonge = { home: places.length ? Math.round(budgetLonge * available.home / places.length) : 0, away: 0 }
  quotaLonge.away = budgetLonge - quotaLonge.home
  const prototypes = new Map<number, Record<Part, THREE.BufferGeometry>>()
  // 🎉 25/10 (Diego: "torcida reagindo"): cada LADO tem os próprios materiais, com um balanço leve o tempo todo e o PULO no gol do time
  // (feito no vertex shader por uniform — nenhuma matriz de instância muda, custo zero de CPU). `uFesta` 0–1 é a festa daquele lado.
  // 😱 04/11: o "UHHH" do QUASE (trave/defesa difícil) — a torcida de quem atacou LEVANTA de uma vez e vai sentando devagar (`uUhh`)
  const festaUniforms = { home: { uFesta: { value: 0 }, uTime: { value: 0 }, uUhh: { value: 0 } }, away: { uFesta: { value: 0 }, uTime: { value: 0 }, uUhh: { value: 0 } } }
  const materialsPorLado = Object.fromEntries((['home', 'away'] as const).map(side => [side, (['skin', 'shirt', 'lower'] as const).map(part => {
    const material = materialHumano('#ffffff', part === 'skin' ? 'skin' : 'fabric')
    material.name = `torcida-${side}-${part}`
    material.onBeforeCompile = shader => {
      shader.uniforms.uFesta = festaUniforms[side].uFesta; shader.uniforms.uTime = festaUniforms[side].uTime; shader.uniforms.uUhh = festaUniforms[side].uUhh
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\nuniform float uFesta;uniform float uTime;uniform float uUhh;')
        .replace('#include <begin_vertex>', `#include <begin_vertex>
        { float id = float(gl_InstanceID); float fase = fract(sin(id * 12.9898) * 43758.5453) * 6.2832;
          float balanco = sin(uTime * 1.7 + fase) * 0.012;
          float pulo = max(0.0, sin(uTime * 8.0 + fase)) * 0.22 * uFesta;
          float uhh = uUhh * (0.16 + 0.04 * sin(fase * 3.0));
          transformed.y += (balanco + pulo + uhh) * step(0.3, position.y); }`)
    }
    material.customProgramCacheKey = () => 'torcida-festa-uhh-' + side
    return material
  })])) as Record<Side, THREE.MeshStandardMaterial[]>
  const groups = new Map<string, Place[]>()
  for (const side of ['home', 'away'] as const) for (const place of ranked[side]) {
    const key = `${place.side}:${place.sector}:${place.tier}:${place.seatHeight}`
    const group = groups.get(key) ?? []; group.push(place); groups.set(key, group)
  }
  const prototypesLonge = new Map<number, Record<Part, THREE.BufferGeometry>>(),pixels=new Map<number,Record<Part,THREE.BufferGeometry>>();let pixelActive=false
  // (o corpo que só existe pra fazer sombra: não pinta cor nem profundidade na tela — o passe de sombra usa o material de profundidade dele)
  const materialSombra = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false }); materialSombra.name = 'torcida-so-sombra'
  const batches = [...groups.entries()].flatMap(([key, group]) => (['near', 'mid', 'pixel'] as const).map(level => {
    const detalhe=level==='near',isPixel=level==='pixel';
    const library=detalhe?prototypes:isPixel?pixels:prototypesLonge
    let geometry = library.get(group[0].seatHeight)
    if (!geometry) { geometry = detalhe ? seatedGeometry(group[0].seatHeight) : isPixel?pixelGeometry(group[0].seatHeight):farGeometry(group[0].seatHeight); library.set(group[0].seatHeight, geometry) }
    const capacity = Math.min(detalhe ? budget : budget + budgetLonge, group.length)
    const meshes = (['skin', 'shirt', 'lower'] as const).map((part, index) => {
      const mesh = new THREE.InstancedMesh(geometry![part], materialsPorLado[group[0].side][index], capacity)
      mesh.name = `torcida-${key}-${level}-${part}`; mesh.castShadow = detalhe; mesh.receiveShadow = true
      mesh.instanceMatrix.setUsage(THREE.StaticDrawUsage)
      mesh.count = 0; mesh.visible = false
      mesh.userData = { part, side: group[0].side, sector: group[0].sector, tier: group[0].tier, seatIds: [] as string[] }
      root.add(mesh); return mesh
    })
    // ⚡ 25/10 (Diego: "o mapa pesado… sem prejudicar o real"; medido: 80% dos triângulos de cada quadro do jogo eram o passe de
    // SOMBRA, e o grosso eram os torcedores detalhados — 2300 triângulos cada — desenhando a própria sombra). A sombra de um torcedor
    // ocupa 1–4 pontinhos do mapa de sombras: quem desenha a sombra agora é o torcedor SIMPLES no mesmo lugar (invisível na tela), e o
    // detalhado só aparece. Mesma sombra, mesmo boneco na tela, ~40× menos triângulos na sombra
    let sombra: THREE.InstancedMesh | undefined
    if (detalhe) {
      let simples = prototypesLonge.get(group[0].seatHeight)
      if (!simples) { simples = farGeometry(group[0].seatHeight); prototypesLonge.set(group[0].seatHeight, simples) }
      sombra = new THREE.InstancedMesh(mergeGeometries([simples.skin, simples.shirt, simples.lower], false)!, materialSombra, capacity)
      sombra.name = `torcida-${key}-sombra`; sombra.castShadow = true; sombra.receiveShadow = false
      sombra.instanceMatrix.setUsage(THREE.StaticDrawUsage); sombra.count = 0; sombra.visible = false; sombra.userData = { sombra: true }
      meshes.forEach(mesh => { mesh.castShadow = false }); rootSombra.add(sombra)
    }
    return { places: group, detalhe, level, occupied: [] as Place[], meshes, sombra, count: 0, color: '' }
  }))
  const transform = new THREE.Matrix4(), rotation = new THREE.Quaternion(), position = new THREE.Vector3(), unit = new THREE.Vector3(1, 1, 1)
  const skinTones = ['#754b35', '#a56f4c', '#c58d65', '#dda57e'].map(value => new THREE.Color(value))
  const neutral = new THREE.Color('#d5ceba'), lower = new THREE.Color('#29312f'), tint = new THREE.Color()
  let disposed = false, updates = 0, matrixUpdates = 0,dayProgress=1,watchingField=false
  const applyDayMask=()=>{for(const batch of batches){const n=Math.floor(batch.count*dayProgress);for(const m of batch.meshes){m.count=n;m.visible=n>0}if(batch.sombra){batch.sombra.count=n;batch.sombra.visible=n>0}}}
  let mode: PublicoTorcidaComplexo['mode'] = 'off', selected: Place[] = []
  let attendance: ReturnType<typeof publicoDoEstadio> | undefined, awayAttendance: ReturnType<typeof publicoDoEstadio> | undefined
  let occupancy = { home: 0, away: 0 }
  const counts = { home: 0, away: 0 }, countsLonge = { home: 0, away: 0 }
  let selectedLonge: Place[] = [],selectedPixels:Place[]=[]
  let projection:{fov:number;height:number}|undefined,projectionKey=''
  const screenPixels=(p:Place)=>{if(!olho)return Infinity;const distance=Math.hypot(p.position.x-olho.x,p.position.y-olho.y,p.position.z-olho.z);return (projection?projection.height/(2*Math.tan(THREE.MathUtils.degToRad(projection.fov)/2)):600)*1.25/Math.max(1,distance)}
  let reservations = new Set<string>(), selectionKey = '', lastPopulation = population
  // (o ponto da câmera — sem ele, a escolha dos detalhados é a de sempre, pela ordem fixa; com ele, os mais perto)
  let olho: { x: number; y: number; z: number } | null = null, olhoKey = ''
  const seatById = new Map(places.map(place => [place.id, place]))
  const reservedCounts = { home: 0, away: 0 }

  function update(input: PublicoTorcidaComplexo = { mode: 'off' }) {
    if (disposed) return
    lastPopulation = input
    mode = input?.mode === 'career' || input?.mode === 'qa-sample' ? input.mode : 'off'
    attendance = awayAttendance = undefined
    occupancy = { home: 0, away: 0 }
    if (input?.mode === 'qa-sample') occupancy = { home: fraction(input.homeOccupancy), away: fraction(input.awayOccupancy) }
    if (input?.mode === 'career' && input.day && estadioVisualValido(input.stadium)) {
      attendance = publicoDoEstadio(input.stadium, input.day)
      occupancy.home = attendance.playing && attendance.inside > 0 ? fraction(attendance.attendance / 100) : 0
      if (input.away?.day && estadioVisualValido(input.away.stadium)) {
        awayAttendance = publicoDoEstadio(input.away.stadium, input.away.day)
        // Visitors use the host's seats, not their own stadium's capacity.
        if (attendance.playing && awayAttendance.playing) occupancy.away = fraction(awayAttendance.attendance / 100)
      }
    }
    const target = { home: Math.round(quota.home * occupancy.home), away: Math.round(quota.away * occupancy.away) }
    const targetLonge = { home: Math.round(quotaLonge.home * occupancy.home), away: Math.round(quotaLonge.away * occupancy.away) }
    // The animated visitor occupies its own chair throughout the visit. Remove
    // that chair AND its share of the sample, rather than drawing a second body.
    for (const side of ['home', 'away'] as const) { target[side] = Math.max(0, target[side] - reservedCounts[side]); targetLonge[side] = Math.max(target[side], targetLonge[side] - reservedCounts[side]) }
    const colors = { home: color(input?.homeColor, '#1B7A3D'), away: color(input?.awayColor, '#C2452F') }
    const nextSelection = `${target.home}:${target.away}:${targetLonge.home}:${targetLonge.away}:${[...reservations].sort().join('|')}:${olhoKey}:${projectionKey}:${watchingField}`
    const changedSelection = nextSelection !== selectionKey
    if (changedSelection) {
      selectionKey = nextSelection
      counts.home = target.home; counts.away = target.away
      countsLonge.home = Math.max(0, targetLonge.home - target.home); countsLonge.away = Math.max(0, targetLonge.away - target.away)
      // (os primeiros da fila, pela ordem fixa, são os detalhados; os seguintes, até a cota cheia, são os de longe)
      const fila = { home: ranked.home.filter(p => !reservations.has(p.id)), away: ranked.away.filter(p => !reservations.has(p.id)) }
      selected = [...fila.home.slice(0, counts.home), ...fila.away.slice(0, counts.away)]
      selectedLonge = [...fila.home.slice(counts.home, counts.home + countsLonge.home), ...fila.away.slice(counts.away, counts.away + countsLonge.away)]
      // ⚡ com a câmera: OS MESMOS assentos ocupados (mesma gente, mesmas cores), só que o boneco detalhado vai pros mais perto dela
      if (olho) {
        const o = olho, todos = [...selected, ...selectedLonge], d2 = (p: Place) => (p.position.x - o.x) ** 2 + (p.position.y - o.y) ** 2 + (p.position.z - o.z) ** 2
        const limit=watchingField?28:options.detailedDistance??Infinity
        const perto = new Set(todos.filter(p=>d2(p)<=limit*limit&&screenPixels(p)>=32).sort((a, b) => d2(a) - d2(b) || a.rank - b.rank).slice(0, Math.min(selected.length,watchingField?Math.min(8,options.detailLimit??8):options.detailLimit??PERTO_DA_CAMERA)).map(p => p.id))
        selected = todos.filter(p => perto.has(p.id)); selectedLonge = todos.filter(p => !perto.has(p.id))
      }
    }
    if(changedSelection){const previousPixels=new Set(selectedPixels.map(p=>p.id));selectedPixels=selectedLonge.filter(p=>watchingField||screenPixels(p)<(previousPixels.has(p.id)?42:36)) /* 🪶 05/12: era 24/20 — mais torcedor vira o boneco simples ('pontinho'), que é o mais leve */;pixelActive=selectedPixels.length>0}
    const chosenPixels=changedSelection?new Set(selectedPixels.map(p=>p.id)):undefined
    const chosen = changedSelection ? new Set(selected.map(p => p.id)) : undefined
    const chosenLonge = changedSelection ? new Set(selectedLonge.map(p => p.id)) : undefined
    let changed = false
    for (const batch of batches) {
      const side = batch.places[0].side
      const occupied = chosen ? batch.places.filter(p => (batch.detalhe?chosen.has(p.id):batch.level==='pixel'?chosenPixels!.has(p.id):chosenLonge!.has(p.id)&&!chosenPixels!.has(p.id))) : batch.occupied
      const count = occupied.length
      const moved = count !== batch.count || occupied.some((p, i) => p.id !== batch.occupied[i]?.id), recolored = batch.color !== colors[side]
      if (!moved && !recolored) continue
      changed = true
      batch.count = count; batch.color = colors[side]; batch.occupied = occupied
      const shirt = new THREE.Color('#' + colors[side]), ids = occupied.map(p => p.id)
      batch.meshes.forEach(mesh => { mesh.count = count; mesh.visible = count > 0; if (moved) mesh.userData.seatIds = ids })
      if (batch.sombra) { batch.sombra.count = count; batch.sombra.visible = count > 0 }
      for (let i = 0; i < count; i++) {
        const seat = occupied[i]
        if (moved) {
          position.set(seat.position.x, seat.position.y, seat.position.z); rotation.setFromAxisAngle(UP, seat.heading)
          transform.compose(position, rotation, unit)
          batch.meshes.forEach(mesh => mesh.setMatrixAt(i, transform))
          batch.sombra?.setMatrixAt(i, transform)
        }
        batch.meshes[0].setColorAt(i, skinTones[seat.rank % skinTones.length])
        tint.copy(seat.rank % 5 === 0 ? neutral : shirt).multiplyScalar(.88 + (seat.rank % 7) * .02)
        batch.meshes[1].setColorAt(i, tint); batch.meshes[2].setColorAt(i, lower)
      }
      for (const mesh of batch.meshes) {
        if (moved) { mesh.instanceMatrix.needsUpdate = true; mesh.computeBoundingBox(); mesh.computeBoundingSphere() }
        if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
      }
      if (moved && batch.sombra) { batch.sombra.instanceMatrix.needsUpdate = true; batch.sombra.computeBoundingBox(); batch.sombra.computeBoundingSphere() }
      if (moved) matrixUpdates++
    }
    if (changed) updates++
    applyDayMask()
  }
  function perto(camera: { x: number; y: number; z: number },force=false,screen?:{fov:number;height:number}) {
      if(disposed)return false
      if(screen)projection=screen
      const nextKey=projection?`${Math.round(projection.fov/2)}:${Math.round(projection.height/64)}`:''
      const moved=!olho||(camera.x-olho.x)**2+(camera.y-olho.y)**2+(camera.z-olho.z)**2>=(watchingField?144:9)
      if(!force&&!moved&&nextKey===projectionKey)return false
      projectionKey=nextKey;olho={x:camera.x,y:camera.y,z:camera.z};olhoKey=`${Math.round(camera.x)},${Math.round(camera.y)},${Math.round(camera.z)}`
      update(lastPopulation);return true
  }
  update(population)
  return {
    root, update,
    /** Rendering only. Never changes attendance, tickets, selected seats or reservations. */
    presentDay(value:number){const next=Math.round(fraction(value)*32)/32;if(next!==dayProgress){dayProgress=next;applyDayMask()}},
    /** 🎉 a festa do gol: `side` pula (0→1 em ~0,3 s), o outro lado fica parado; `null` desliga. `t` em segundos anda o balanço */
    festa(side: Side | null, t: number, uhh: Side | null = null) {
      for (const s of ['home', 'away'] as const) { const u = festaUniforms[s]; u.uTime.value = t; const alvo = side === s ? 1 : 0; u.uFesta.value += (alvo - u.uFesta.value) * (alvo > u.uFesta.value ? 0.25 : 0.06)
        const a2 = uhh === s && side == null ? 1 : 0; u.uUhh.value += (a2 - u.uUhh.value) * (a2 > u.uUhh.value ? 0.35 : 0.04) }
    },
    /** Reavalia por deslocamento de 3 m no passeio, 12 m na transmissão ou mudança de projeção. */
    perto,
    /** Mesma gente/assentos/cores. Malha detalhada só perto de quem está passeando. */
    setMatchView(value:boolean){if(watchingField===value)return false;watchingField=value;if(!value)selectedPixels=[];if(olho)perto(olho,true);else update(lastPopulation);return true},
    reserve(ids: readonly string[] = []) {
      if (disposed) return
      reservations = new Set(ids.filter(id => seatById.has(id)))
      reservedCounts.home = reservedCounts.away = 0
      for (const id of reservations) reservedCounts[seatById.get(id)!.side]++
      update(lastPopulation)
    },
    inspect() {
      return { mode, pixelActive, watchingField,lod:{near:selected.length,mid:selectedLonge.length-selectedPixels.length,pixel:selectedPixels.length}, total: counts.home + counts.away, home: counts.home, away: counts.away, available: { ...available }, sampleLimit: LIMITE_TORCIDA_COMPLEXO, longe: { home: countsLonge.home, away: countsLonge.away, limit: LIMITE_TORCIDA_LONGE }, festa: { home: festaUniforms.home.uFesta.value, away: festaUniforms.away.uFesta.value, t: festaUniforms.home.uTime.value },
        attendance: attendance ? { ...attendance } : undefined, awayAttendance: awayAttendance ? { ...awayAttendance } : undefined,
        occupancy: { ...occupancy }, presentation:{fraction:dayProgress,drawn:batches.reduce((n,b)=>n+b.meshes[0].count,0)},quota: { ...quota }, reservations: [...reservations], reserved: { ...reservedCounts }, invalidSeats, updates, matrixUpdates, instanceRebuilds: 0,
        batches: batches.reduce((total, batch) => total + batch.meshes.length, 0),
        triangles: batches.reduce((total, batch) => total + batch.meshes.reduce((sum, mesh) => sum + (mesh.geometry.index?.count ?? mesh.geometry.getAttribute('position').count) / 3 * mesh.count, 0), 0),
        seats: selected.map(({ rank: _rank, ...seat }) => ({ ...seat, position: { ...seat.position } })),
      }
    },
    dispose() {
      if (disposed) return
      disposed = true
      root.removeFromParent(); root.clear(); rootSombra.removeFromParent(); rootSombra.clear()
      for (const batch of batches) for (const mesh of batch.meshes) { mesh.count = 0; mesh.visible = false; mesh.userData.seatIds = []; mesh.dispose() }
      for (const batch of batches) if (batch.sombra) { batch.sombra.geometry.dispose(); batch.sombra.dispose() }
      materialSombra.dispose()
      for (const geometry of [...prototypes.values(), ...prototypesLonge.values(),...pixels.values()]) for (const part of Object.values(geometry)) part.dispose()
      const maps = new Set<THREE.Texture>()
      Object.values(materialsPorLado).flat().forEach(material => {
        for (const value of Object.values(material)) if (value instanceof THREE.Texture) maps.add(value)
        material.dispose()
      })
      maps.forEach(map => map.dispose())
      selected = []; selectedLonge = []; selectedPixels=[]; counts.home = counts.away = 0; countsLonge.home = countsLonge.away = 0
    },
  }
}
