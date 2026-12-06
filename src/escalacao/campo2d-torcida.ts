import { desenharArquibancada, divisaDaTorcida, espacoDaArquibancada } from './campo2d-estadio'

// Apresentação do 2D: lugares/sprites pré-calculados, sem tocar no motor ou na lotação.
export type ReacaoTorcida2D = { tipo: 'normal' | 'perigo' | 'quase' | 'gol'; lado: 0 | 1 | null; forca: number }
type Faixa = { x: number; y: number; w: number; h: number }
export type LugarTorcida2D = { x: number; y: number; lado: 0 | 1; grupo: number; variante: number; ocupado: boolean }
const hash = (n: number) => (Math.imul(n + 3, 0x9e3779b1) ^ Math.imul(n + 19, 0x85ebca6b)) >>> 0
export function lugaresTorcida2D(faixas: Faixa[], horizontal: boolean, escala: number, lotacao: number, estadioDetalhado = true): LugarTorcida2D[][] {
  const lugares = faixas.map((f, fi) => {
    const profundidade = horizontal ? f.h : f.w, comprimento = horizontal ? f.w : f.h
    // 06/12 (Diego: "torcida das laterais é só pontinho"): em pé, 2 fileiras de gente maior no lugar de 3 de pontinho
    const filas = estadioDetalhado && !horizontal ? 2 : 3
    const n = Math.max(12, Math.round(comprimento / (escala * (filas === 2 ? 1.72 : 1.35)))), rival = horizontal ? fi === 0 : fi === 1
    const corte = rival ? divisaDaTorcida(horizontal, estadioDetalhado) : -1, vao = escala * 1.6 / comprimento
    const out: LugarTorcida2D[] = []
    for (let r = 0; r < filas; r++) for (let i = 0; i < n; i++) {
      const p = (i + .5) / n
      if (corte >= 0 && Math.abs(p - corte) < vao) continue
      if (estadioDetalhado && espacoDaArquibancada(p, r, escala, comprimento, rival, horizontal, !rival)) continue
      const variacao = hash(i * 97 + r * 53 + fi * 193)
      const ao = p * comprimento + ((i * 7 + r * 3) % 5 - 2) * .6
      const base = (r + .5) / filas * profundidade + (estadioDetalhado ? ((variacao % 11) - 5) * escala * .042 : 0)
      const lado = rival && (horizontal ? p > corte : p < corte) ? 1 : 0
      out.push({ x: horizontal ? ao : base, y: horizontal ? base : ao, lado, grupo: fi * 1000 + Math.floor(i / 10), variante: estadioDetalhado ? variacao % 3 : (i + r * 7) % 3, ocupado: false })
    }
    return out
  })
  // Mesmo total de pessoas por lado; lugares próximos formam setores, não ruído espalhado.
  for (const lado of [0, 1] as const) {
    const seats = lugares.flat().filter(p => p.lado === lado)
    seats.sort((a, b) => hash(a.grupo) - hash(b.grupo) || hash(Math.round(a.x * 31 + a.y * 17)) - hash(Math.round(b.x * 31 + b.y * 17)))
    const total = Math.round(seats.length * Math.min(1, Math.max(0, Number.isFinite(lotacao) ? lotacao : 1)))
    for (let i = 0; i < total; i++) seats[i].ocupado = true
  }
  return lugares
}

export function reacaoTorcida2D(cena: { festa?: { lado: 0 | 1 } | null; bola: { y: number; dono?: { lado: 0 | 1; grupo?: string } | null } }, quase?: { lado: 0 | 1 } | null): ReacaoTorcida2D {
  if (cena.festa) return { tipo: 'gol', lado: cena.festa.lado, forca: 1 }
  if (quase) return { tipo: 'quase', lado: quase.lado, forca: .65 }
  const dono = cena.bola.dono, distancia = dono?.lado === 0 ? cena.bola.y : 105 - cena.bola.y
  return dono && dono.grupo !== 'GOL' && distancia < 34
    ? { tipo: 'perigo', lado: dono.lado, forca: Math.min(.65, .22 + (34 - Math.max(0, distancia)) / 60) }
    : { tipo: 'normal', lado: null, forca: 0 }
}

export function criarTorcidaCampo2D(faixas: Faixa[], horizontal: boolean, escala: number, lotacao: number, cores: [string[], string[]], dpr: number, estadioDetalhado = true) {
  const lugares = lugaresTorcida2D(faixas, horizontal, escala, lotacao, estadioDetalhado)
  const grande = estadioDetalhado && !horizontal
  const raio = grande ? Math.max(2.3, escala * .6) : Math.max(1.6, escala * .42), tamanho = Math.ceil(raio * 4 + 4)
  const sprites = cores.map(paleta => [0, 1, 2].map(variacao => {
    const c = document.createElement('canvas'); c.width = c.height = tamanho * dpr
    const g = c.getContext('2d')!; g.scale(dpr, dpr)
    const centro = tamanho / 2
    g.fillStyle = paleta[variacao === 1 && paleta[1] ? 1 : 0]
    if (estadioDetalhado) {
      g.beginPath()
      g.roundRect(centro - raio, centro - raio * .3, raio * 2, raio * 1.7, raio * .38)
      g.fill()
      g.strokeStyle = paleta[variacao === 1 ? 0 : 1] ?? '#e2d6ba'
      g.lineWidth = Math.max(.8, raio * .26)
      g.beginPath()
      g.moveTo(centro - raio * .63, centro + raio * .3)
      g.lineTo(centro + raio * .65, centro + raio * .58)
      g.stroke()
    } else g.fillRect(centro - raio, centro - raio * .3, raio * 2, raio * 1.7)
    if (grande) { g.fillStyle = '#14171a'; g.beginPath(); g.arc(centro, centro - raio * .8, raio * .8, 0, 7); g.fill() }
    g.fillStyle = ['#c38b5d', '#e5b88c', '#855638'][variacao]
    g.beginPath(); g.arc(centro, centro - raio * .8, raio * .65, 0, 7); g.fill()
    if (grande) { g.fillStyle = ['#211a18', '#483329', '#171919'][variacao]; g.fillRect(centro - raio * .6, centro - raio * 1.5, raio * 1.2, raio * .42) }
    g.fillStyle = '#17201b'; g.fillRect(centro - raio, centro + raio * 1.2, raio * 2, .8)
    return c
  }))
  const camadas = faixas.map(f => {
    const c = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(f.w * dpr)); c.height = Math.max(1, Math.ceil(f.h * dpr))
    const g = c.getContext('2d')!; g.scale(dpr, dpr)
    return { c, g }
  })
  // Grupos prontos: numa atualização desenha dezenas de blocos, não centenas de pessoas.
  const bases = camadas.map(({ c: camada }, fi) => {
    const c = document.createElement('canvas');c.width=camada.width;c.height=camada.height
    const g=c.getContext('2d')!;g.scale(dpr,dpr)
    const f=faixas[fi],prof=horizontal?f.h:f.w
    if (estadioDetalhado) {
      const rival = horizontal ? fi === 0 : fi === 1
      desenharArquibancada(g, horizontal, f.w, f.h, escala, rival, !rival, cores)
    } else {
      g.fillStyle='#1b232c';g.fillRect(0,0,f.w,f.h)
      for(let r=0;r<3;r++){g.fillStyle=r%2?'#25312e':'#1c2728';if(horizontal)g.fillRect(0,r/3*prof,f.w,prof/3);else g.fillRect(r/3*prof,0,prof/3,f.h)}
    }
    for(const p of lugares[fi])if(!p.ocupado){g.fillStyle='rgba(139,154,165,.3)';g.fillRect(p.x-raio*.7,p.y-raio*.5,raio*1.4,raio)}
    return c
  })
  const blocos=lugares.map(seats=>{
    const grupos=new Map<string,LugarTorcida2D[]>()
    for(const p of seats)if(p.ocupado){const key=`${p.grupo}:${p.lado}`,grupo=grupos.get(key)??[];grupo.push(p);grupos.set(key,grupo)}
    return [...grupos.values()].map(pessoas=>{
      const x=Math.floor(Math.min(...pessoas.map(p=>p.x))-tamanho/2),y=Math.floor(Math.min(...pessoas.map(p=>p.y))-tamanho/2)
      const w=Math.ceil(Math.max(...pessoas.map(p=>p.x))-x+tamanho/2),h=Math.ceil(Math.max(...pessoas.map(p=>p.y))-y+tamanho/2)
      const c=document.createElement('canvas');c.width=Math.max(1,w*dpr);c.height=Math.max(1,h*dpr)
      const g=c.getContext('2d')!;g.scale(dpr,dpr)
      for (const p of pessoas) g.drawImage(sprites[p.lado][p.variante], p.x - x - tamanho / 2, p.y - y - tamanho / 2, tamanho, tamanho)
      const torcedor = pessoas[Math.floor(pessoas.length / 2)]
      if (estadioDetalhado && pessoas.length >= 10 && torcedor.grupo % 4 === (torcedor.lado ? 1 : 2)) {
        const fx = torcedor.x - x - raio
        const fy = torcedor.y - y - raio * 1.7
        g.fillStyle = '#a5a89d'
        g.fillRect(fx, fy, .8, raio * 2.5)
        g.fillStyle = cores[torcedor.lado][0]
        g.fillRect(fx + 1, fy, raio * 2.8, raio * 1.5)
        g.fillStyle = cores[torcedor.lado][1] ?? '#eee4d2'
        g.fillRect(fx + 1, fy + raio * .58, raio * 2.8, raio * .48)
      }
      return {c,x,y,w,h,lado:pessoas[0].lado,grupo:pessoas[0].grupo}
    })
  })
  let ultimo = -Infinity, ultimaReacao = '', ultimoTempo = NaN
  return { desenhar(g: CanvasRenderingContext2D, tempo: number, agora: number, reacao: ReacaoTorcida2D) {
    const chave = `${reacao.tipo}:${reacao.lado}`
    if (chave !== ultimaReacao || tempo !== ultimoTempo && agora - ultimo >= 1000 / 12) {
      ultimo = agora; ultimaReacao = chave; ultimoTempo = tempo
      faixas.forEach((f, fi) => {
        const { g: c } = camadas[fi]
        c.clearRect(0,0,f.w,f.h);c.drawImage(bases[fi],0,0,f.w,f.h)
        for(const p of blocos[fi]){
          const fase=tempo*(reacao.tipo==='gol'?7:3.5)+p.grupo*1.37
          const amplitude=reacao.lado===p.lado?reacao.tipo==='gol'?raio*1.1:raio*reacao.forca*.65:raio*.1
          const salto=Math.max(0,Math.sin(fase))*amplitude
          c.globalAlpha=reacao.tipo==='gol'&&reacao.lado!==p.lado ? .66 : 1
          if (estadioDetalhado && !horizontal) c.drawImage(p.c,p.x + (fi === 0 ? salto : -salto),p.y,p.w,p.h)
          else c.drawImage(p.c,p.x,p.y-salto,p.w,p.h)
        }
        c.globalAlpha = 1
        // Grade conserva a separação 70% casa / 30% visitante.
        if (horizontal ? fi === 0 : fi === 1 && !estadioDetalhado) {
          const comprimento = horizontal ? f.w : f.h, corte = comprimento * divisaDaTorcida(horizontal, estadioDetalhado), largura = escala * 2.56
          c.fillStyle = '#060b0a'
          if (horizontal) c.fillRect(corte - largura / 2, 0, largura, f.h); else c.fillRect(0, corte - largura / 2, f.w, largura)
          c.fillStyle = '#52605b'
          for (let i = 0; i < 5; i++) if (horizontal) c.fillRect(corte - largura / 2 + i / 4 * (largura - 1.5), 0, 1.2, f.h); else c.fillRect(0, corte - largura / 2 + i / 4 * (largura - 1.5), f.w, 1.2)
        }
      })
    }
    faixas.forEach((f, i) => g.drawImage(camadas[i].c, f.x, f.y, f.w, f.h))
  } }
}
