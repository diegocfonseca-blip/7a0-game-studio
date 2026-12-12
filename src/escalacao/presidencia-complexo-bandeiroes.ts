import * as THREE from 'three'
import type { AssentoComplexo } from './presidencia-complexo-arquitetura'
import { coresReaisConhecidas } from './cores-clubes-reais'
import { escudoDe, nomeLimpo } from './escudos'
import { identidadeDoMeuClube } from './clube-identidade-private'

// 🚩 07/12 (Diego: "pode fazer tudo"): os BANDEIRÕES do Campo 2D também na arquibancada do jogo 3D do mapa.
// Mesma régua do 2D (campo2d-bandeiroes.tsx): sempre as CORES ORIGINAIS do clube (nunca o uniforme alternativo do confronto),
// com o nome do clube. Só desenho: 3 faixas por torcida, penduradas na frente da arquibancada de baixo.

type Lado = 'home' | 'away'
const POR_LADO = 3
const LARG = 10, ALT = 4

function coresDoClube(nome: string): string[] {
  const proprio = identidadeDoMeuClube(nome).bandeirao?.cores
  if (proprio?.length) return proprio
  const real = coresReaisConhecidas(nomeLimpo(nome))
  if (real) return real
  const e = escudoDe(nome)
  return [e.c1, e.c2]
}

function textura(nome: string, cores: string[]): THREE.CanvasTexture {
  const c = document.createElement('canvas'); c.width = 512; c.height = 182
  const g = c.getContext('2d')!
  const cs = cores.length ? cores : ['#1B7A3D', '#F4ECD6']
  const faixa = c.height / Math.max(3, cs.length * 2 - 1)
  for (let i = 0, y = 0; y < c.height; i++, y += faixa) { g.fillStyle = cs[i % cs.length]; g.fillRect(0, y, c.width, faixa + 1) }
  g.lineWidth = 12; g.strokeStyle = '#0C0C0C'; g.strokeRect(6, 6, c.width - 12, c.height - 12)
  const txt = nomeLimpo(nome).toUpperCase()
  let px = 74; g.font = `900 ${px}px Oswald, Arial, sans-serif`
  while (px > 28 && g.measureText(txt).width > c.width - 60) { px -= 4; g.font = `900 ${px}px Oswald, Arial, sans-serif` }
  g.textAlign = 'center'; g.textBaseline = 'middle'
  g.lineWidth = Math.max(6, px / 6); g.strokeStyle = '#0C0C0C'; g.strokeText(txt, c.width / 2, c.height / 2 + 4)
  g.fillStyle = '#FFFFFF'; g.fillText(txt, c.width / 2, c.height / 2 + 4)
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4
  return t
}

export function criarBandeiroesComplexo(scene: THREE.Scene, seats: readonly AssentoComplexo[]) {
  const root = new THREE.Group(); root.name = 'bandeiroes-torcida'; root.visible = false; scene.add(root)
  const lado = (s: AssentoComplexo): Lado => s.supporterSide ?? (s.sector === 'visitante' ? 'away' : 'home')
  // a 1ª fileira da arquibancada de baixo, espalhada em 3 pontos por torcida
  const frente: Record<Lado, AssentoComplexo[]> = { home: [], away: [] }
  for (const s of seats) if (s.tier === 'lower' && s.sector !== 'camarote') frente[lado(s)].push(s)
  const pontos: Record<Lado, AssentoComplexo[]> = { home: [], away: [] }
  for (const l of ['home', 'away'] as const) {
    const lista = frente[l]; if (!lista.length) continue
    // (a 1ª fileira fica atrás das placas de publicidade: o bandeirão vai estendido por cima da torcida, umas fileiras acima)
    const rows = [...new Set(lista.map(s => s.row))].sort((a, b) => a - b)
    const alvo = rows[Math.min(rows.length - 1, 4)]
    const fila = lista.filter(s => s.row === alvo).sort((a, b) => Math.atan2(a.position.z, a.position.x) - Math.atan2(b.position.z, b.position.x))
    // no MEIO do setor de cada torcida (antes ia pras quinas, fora do quadro das câmeras): o do centro e um de cada lado, a ~14 m
    if (!fila.length) continue
    const meio = Math.floor(fila.length / 2), c = fila[meio].position
    const dist = (s: AssentoComplexo) => Math.hypot(s.position.x - c.x, s.position.z - c.z)
    const esq = fila.slice(0, meio).reverse().find(s => dist(s) >= 14), dir = fila.slice(meio + 1).find(s => dist(s) >= 14)
    for (const s of [esq, fila[meio], dir]) if (s && pontos[l].length < POR_LADO) pontos[l].push(s)
  }
  const geo = new THREE.PlaneGeometry(LARG, ALT)
  const meshes: THREE.Mesh[] = []
  const mats: Record<Lado, THREE.MeshBasicMaterial | null> = { home: null, away: null }
  let chave = ''
  function configure(nomes: readonly [string, string] | undefined, ativo: boolean) {
    root.visible = !!nomes && ativo
    if (!nomes || !ativo) return
    const k = nomes.join('|'); if (k === chave) return
    chave = k
    for (const m of meshes) root.remove(m)
    meshes.length = 0
    for (const [i, l] of (['home', 'away'] as const).entries()) {
      mats[l]?.map?.dispose(); mats[l]?.dispose()
      const mat = new THREE.MeshBasicMaterial({ map: textura(nomes[i], coresDoClube(nomes[i])), side: THREE.DoubleSide, toneMapped: false })
      mats[l] = mat
      for (const s of pontos[l]) {
        const m = new THREE.Mesh(geo, mat)
        // pendurada na mureta da frente: um pouco abaixo do degrau e virada pro campo (+Z local do assento aponta pro campo)
        const dir = new THREE.Vector3(Math.sin(s.heading), 0, Math.cos(s.heading))
        m.position.set(s.position.x + dir.x * .4, s.position.y + 1.6, s.position.z + dir.z * .4)
        m.rotation.order = 'YXZ'; m.rotation.y = s.heading
        m.rotation.x = -.55 // deitado na inclinação da arquibancada, como bandeirão estendido sobre a torcida
        meshes.push(m); root.add(m)
      }
    }
  }
  if (import.meta.env.DEV) (window as unknown as { __bandeiroes?: unknown }).__bandeiroes = { root, pontos }
  return {
    root, configure,
    dispose() { root.removeFromParent(); geo.dispose(); for (const l of ['home', 'away'] as const) { mats[l]?.map?.dispose(); mats[l]?.dispose() } },
  }
}
