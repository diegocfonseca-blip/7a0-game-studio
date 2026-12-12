type Ponto = [number, number]

export function divisaDaTorcida(horizontal: boolean, estadioDetalhado: boolean) {
  // Reserva o espaço dos bancos na lateral mandante mantendo a proporção de lugares.
  const corte = estadioDetalhado ? .44 : .4
  return horizontal ? corte : 1 - corte
}

function posicoesDasEscadas(setorDividido: boolean, horizontal: boolean) {
  return setorDividido ? [0.19, divisaDaTorcida(horizontal, true), 0.81] : [0.17, 0.5, 0.83]
}

const BANCOS = [0.29, 0.71] as const

export function espacoDaArquibancada(posicao: number, linha: number, escala: number, comprimento: number,
  setorDividido: boolean, horizontal: boolean, ladoDosBancos: boolean) {
  const naEscada = posicoesDasEscadas(setorDividido, horizontal).some(centro => Math.abs(posicao - centro) * comprimento < escala * 1.28)
  // 06/12: o banco fica COLADO no campo (antes ficava no fundo, com torcedor na frente dele)
  const naUltimaFileira = horizontal ? linha < 2 : linha > 0
  // 06/12 (Diego: "parece que está em cima da torcida"): atrás do banco NÃO tem torcedor — o banco ocupa o vão inteiro
  void naUltimaFileira
  return naEscada || ladoDosBancos && BANCOS.some(centro => Math.abs(posicao - centro) < 0.078)
}

/** Desenhada no fundo em cache. As faixas mantêm as dimensões em pé e deitadas. */
export function desenharArquibancada(g: CanvasRenderingContext2D, horizontal: boolean, largura: number, altura: number,
  escala: number, setorDividido: boolean, ladoDosBancos: boolean, cores: [string[], string[]]) {
  const comprimento = horizontal ? largura : altura
  const profundidade = horizontal ? altura : largura
  const bloco = (longo: number, fundo: number, w: number, h: number, cor: string) => {
    g.fillStyle = cor
    if (horizontal) g.fillRect(longo, fundo, w, h)
    else g.fillRect(fundo, longo, h, w)
  }
  const filas = horizontal ? 3 : 2 // em pé (celular) são 2 fileiras de gente MAIOR: 3 viravam pontinho
  for (let fila = 0; fila < filas; fila++) {
    const topo = fila * profundidade / filas
    bloco(0, topo, comprimento, profundidade / filas, fila % 2 ? '#363a3a' : '#292d2d')
    bloco(0, topo, comprimento, Math.max(1, escala * 0.21), '#585c59')
    bloco(0, topo + Math.max(1, escala * 0.21), comprimento, 1, '#191e20')
  }
  for (const posicao of horizontal ? posicoesDasEscadas(setorDividido, horizontal) : []) {
    const centro = posicao * comprimento
    const larguraEscada = escala * 2.56
    bloco(centro - larguraEscada / 2, 0, larguraEscada, profundidade, '#464a47')
    for (let degrau = 0; degrau < 6; degrau++) {
      bloco(centro - larguraEscada / 2, degrau * profundidade / 6, larguraEscada, Math.max(1, escala * 0.13), '#737873')
    }
    bloco(centro - larguraEscada / 2, 0, 1, profundidade, '#9ea49b')
    bloco(centro + larguraEscada / 2 - 1, 0, 1, profundidade, '#151b1b')
  }
  const juntoAoCampo = horizontal === ladoDosBancos ? 1 : profundidade - 2
  bloco(0, juntoAoCampo, comprimento, 2, '#9b9e8e')
  if (!ladoDosBancos) return

  // 🪑 06/12 (Diego: "não parecem banco"): banco COBERTO colado no campo, com os reservas sentados nas cores do time
  const faixa = profundidade * .6
  const fundo = horizontal ? 0 : profundidade - faixa // o lado do campo
  const bola = (longo: number, prof: number, r: number, cor: string) => {
    g.fillStyle = cor; g.beginPath()
    if (horizontal) g.arc(longo, prof, r, 0, 7); else g.arc(prof, longo, r, 0, 7)
    g.fill()
  }
  BANCOS.forEach((posicao, i) => {
    const w = comprimento * .125
    const longo = posicao * comprimento - w / 2
    const cor = cores[1 - i][0] ?? '#65716b', cor2 = cores[1 - i][1] ?? '#f4ecd6'
    // o VÃO do banco: um recorte de concreto claro na arquibancada inteira (nenhum torcedor atrás), com mureta dos lados
    const vao = comprimento * .156, v0 = posicao * comprimento - vao / 2
    bloco(v0, 0, vao, profundidade, '#0e1315')
    bloco(v0 + 1.5, 0, vao - 3, profundidade, '#7d857f')
    bloco(v0 + 1.5, horizontal ? profundidade - 2 : 0, vao - 3, 2, '#565d58')
    // chão + moldura do banco
    bloco(longo - 1, fundo - (horizontal ? 0 : 1), w + 2, faixa + 1, '#0e1315')
    bloco(longo, fundo, w, faixa, '#39424a')
    // cobertura de acrílico no lado da arquibancada, com a faixa na cor do time
    const tras = horizontal ? fundo + faixa * .58 : fundo
    bloco(longo, tras, w, faixa * .42, 'rgba(196,226,240,.78)')
    bloco(longo, horizontal ? fundo + faixa * .9 : fundo, w, Math.max(1.5, faixa * .12), cor)
    for (let k = 1; k < 4; k++) bloco(longo + k * w / 4 - .4, tras, .8, faixa * .42, 'rgba(20,30,36,.55)')
    // os reservas: ombro na cor do time + cabeça, de frente pro campo
    const n = 6, r = Math.min(w / (n * 2.5), faixa * .2)
    for (let k = 0; k < n; k++) {
      const x = longo + (k + .5) * w / n
      const y = horizontal ? fundo + faixa * .36 : fundo + faixa * .64
      bola(x, y, r * 1.28, '#0e1315')
      bola(x, y, r * 1.05, k % 2 ? cor2 : cor)
      bola(x, y, r * .62, ['#d9a47d', '#a86d52', '#eac3a0', '#80503b'][(k + i) % 4])
    }
  })
}

function desenharTecnico(g: CanvasRenderingContext2D, x: number, y: number,
  escala: number, horizontal: boolean, cor: string, comemorando: boolean) {
  g.save()
  g.translate(x, y)
  if (!horizontal) g.rotate(Math.PI / 2)
  g.scale(escala, escala)
  g.fillStyle = 'rgba(0,0,0,.35)'
  g.beginPath(); g.ellipse(0, .77, .65, .28, 0, 0, Math.PI * 2); g.fill()
  g.fillStyle = '#111618'
  g.fillRect(-.47, .12, .94, .52)
  g.fillRect(-.38, .52, .28, .33); g.fillRect(.10, .52, .28, .33)
  g.fillStyle = '#f4ecd6'
  g.beginPath(); g.roundRect(-.66, -.50, 1.32, .92, .26); g.fill()
  g.fillStyle = '#252d31'
  g.beginPath(); g.roundRect(-.57, -.41, 1.14, .74, .22); g.fill()
  g.fillStyle = cor
  g.fillRect(-.52, -.30, .13, .40); g.fillRect(.39, -.30, .13, .40)
  if (comemorando) {
    g.strokeStyle = '#252d31'
    g.lineWidth = .27
    g.lineCap = 'round'
    g.beginPath(); g.moveTo(.42, -.14); g.lineTo(.70, -.50); g.lineTo(.68, -.99); g.stroke()
    g.fillStyle = cor
    g.fillRect(.55, -1.10, .25, .19)
  }
  g.fillStyle = '#f4ecd6'
  g.beginPath(); g.arc(0, -.54, .40, 0, Math.PI * 2); g.fill()
  g.fillStyle = '#392e25'
  g.beginPath(); g.arc(0, -.54, .31, 0, Math.PI * 2); g.fill()
  g.restore()
}

/** Duas poses rasterizadas ao montar o campo. Cada quadro continua desenhando um só técnico por lado. */
export function criarTecnicoNaLateral(escala: number, horizontal: boolean, cor: string, dpr: number) {
  const raio = Math.ceil(escala * 1.32)
  const tamanho = raio * 2
  const poses = [false, true].map(comemorando => {
    const canvas = document.createElement('canvas')
    canvas.width = Math.ceil(tamanho * dpr)
    canvas.height = canvas.width
    const g = canvas.getContext('2d')!
    g.scale(canvas.width / tamanho, canvas.height / tamanho)
    desenharTecnico(g, raio, raio, escala, horizontal, cor, comemorando)
    return canvas
  })
  return (g: CanvasRenderingContext2D, x: number, y: number, comemorando: boolean) => {
    g.drawImage(poses[comemorando ? 1 : 0], x - raio, y - raio, tamanho, tamanho)
  }
}

export function desgasteDaPequenaArea(g: CanvasRenderingContext2D, largura: number, comprimento: number, escala: number,
  tr: (x: number, y: number) => Ponto) {
  for (const ponta of [0, comprimento]) {
    const direcao = ponta === 0 ? 1 : -1
    for (let i = 0; i < 30; i++) {
      const [x, y] = tr(largura / 2 + ((i * 37) % 113 - 56) * 0.12, ponta + direcao * (0.6 + ((i * 13) % 29) * 0.15))
      g.fillStyle = i % 2 ? 'rgba(163,137,77,.12)' : 'rgba(208,177,111,.11)'
      g.fillRect(x, y, escala * (0.16 + (i % 4) * 0.17), escala * (0.15 + (i % 3) * 0.19))
    }
  }
}

export function malhaDaRede(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, horizontal: boolean) {
  const colunas = horizontal ? 4 : 8
  const filas = horizontal ? 8 : 4
  g.strokeStyle = 'rgba(238,249,233,.53)'
  g.lineWidth = 0.75
  g.beginPath()
  for (let i = 1; i < colunas; i++) { g.moveTo(x + w * i / colunas, y); g.lineTo(x + w * i / colunas, y + h) }
  for (let i = 1; i < filas; i++) { g.moveTo(x, y + h * i / filas); g.lineTo(x + w, y + h * i / filas) }
  g.stroke()
}

/** Faixa fixa diante e atrás do gramado. Só repinta ao mudar de tamanho, lotação ou cores. */
/** `pulando`: 0 = parada · 1/2 = os dois quadros da festa (metade da torcida no ar, de braço pra cima, alternando) */
export function pintarCabeceira(canvas: HTMLCanvasElement, w: number, h: number, cores: string[], porTras: boolean, lotacao: number, pulando: 0 | 1 | 2 = 0) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  canvas.width = Math.round(w * dpr)
  canvas.height = Math.round(h * dpr)
  const g = canvas.getContext('2d')
  if (!g) return
  g.scale(canvas.width / w, canvas.height / h)
  g.fillStyle = '#292e30'; g.fillRect(0, 0, w, h)
  const peles = ['#d9a47d', '#a86d52', '#eac3a0', '#80503b']
  const cabelos = ['#211a18', '#483329', '#171919', '#734e31']
  const n = Math.ceil(w / 6.8)
  for (let fila = 0; fila < 4; fila++) {
    const y0 = (fila + .5) * (h - 4) / 4 + 1
    const y = y0
    g.fillStyle = fila % 2 ? '#444648' : '#393d3e'
    g.fillRect(0, y + 2, w, 1.5)
    for (let i = 0; i < n; i++) {
      const semente = (Math.imul(i + 17, 13907809) ^ Math.imul(fila + 31, 2654435761)) >>> 0
      const x = (i + .48 + ((semente >>> 8) % 9 - 4) * .055) * w / n
      const altura = 4.7 + ((semente >>> 12) % 5) * .31
      const tom = semente % 4
      if ((semente >>> 10) % 100 >= lotacao * 100) {
        g.fillStyle = '#202526'; g.fillRect(x - 2.6, y0, 4.8, 3.1)
        continue
      }
      const noAr = pulando > 0 && ((semente >>> 5) + pulando) % 2 === 0
      const y = noAr ? y0 - 2.6 : y0
      if (pulando) { // braços pra cima
        g.strokeStyle = porTras ? cores[(semente >>> 15) % Math.max(1, cores.length)] ?? '#e6dfcc' : peles[tom]; g.lineWidth = 1.1
        g.beginPath(); g.moveTo(x - 2.4, y + 1.6); g.lineTo(x - 3.2, y - (noAr ? 2.6 : 1.4)); g.moveTo(x + 2.4, y + 1.6); g.lineTo(x + 3.2, y - (noAr ? 2.6 : 1.4)); g.stroke()
      }
      g.fillStyle = '#14171a'; g.fillRect(x - 3.15, y + .6, 6.5, altura)
      g.fillStyle = cores[(semente >>> 15) % Math.max(1, cores.length)] ?? '#e6dfcc'
      g.beginPath(); g.roundRect(x - 2.8, y + .7, 5.6, altura - .45, 1.1); g.fill()
      g.fillStyle = porTras ? cabelos[tom] : peles[tom]
      g.beginPath(); g.ellipse(x, y, 1.49, 1.75, 0, 0, Math.PI * 2); g.fill()
      g.fillStyle = porTras ? peles[tom] : cabelos[tom]
      g.fillRect(x - 1.02, y + (porTras ? 1.05 : -1.35), 2.05, .87)
    }
  }
  const rail = porTras ? 2 : h - 3
  g.fillStyle = '#121719'; g.fillRect(0, rail - 1.7, w, 3.6)
  g.fillStyle = '#89918c'; g.fillRect(0, rail, w, .85)
  for (let x = 7; x < w; x += 21) g.fillRect(x, rail - 1, .75, 3)
}
