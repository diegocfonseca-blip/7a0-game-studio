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
  const naUltimaFileira = horizontal ? linha > 0 : linha < 2
  return naEscada || ladoDosBancos && naUltimaFileira && BANCOS.some(centro => Math.abs(posicao - centro) < 0.061)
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
  for (let fila = 0; fila < 3; fila++) {
    const topo = fila * profundidade / 3
    bloco(0, topo, comprimento, profundidade / 3, fila % 2 ? '#363a3a' : '#292d2d')
    bloco(0, topo, comprimento, Math.max(1, escala * 0.21), '#585c59')
    bloco(0, topo + Math.max(1, escala * 0.21), comprimento, 1, '#191e20')
  }
  for (const posicao of posicoesDasEscadas(setorDividido, horizontal)) {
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

  const faixa = profundidade * .58
  const fundo = horizontal ? profundidade - faixa : 0
  bloco(comprimento * .20, horizontal ? 0 : profundidade - faixa, comprimento * .60, faixa, '#626862')
  BANCOS.forEach((posicao, i) => {
    const w = comprimento * .112
    const longo = posicao * comprimento - w / 2
    const costas = horizontal ? fundo + faixa * .82 : fundo
    bloco(longo, fundo, w, faixa, '#646a65')
    bloco(longo, costas, w, faixa * .18, '#acbab8')
    bloco(longo, fundo, 1.5, faixa, '#adb7b2')
    bloco(longo + w - 1.5, fundo, 1.5, faixa, '#adb7b2')
    for (let assento = 0; assento < 6; assento++) {
      const x = longo + (assento + .7) * w / 7
      const y = horizontal ? fundo + faixa * .48 : fundo + faixa * .18
      bloco(x, y, w / 11, faixa * .36, '#172024')
      bloco(x + 1, y + 1, w / 11 - 2, faixa * .24, cores[1 - i][0] ?? '#65716b')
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
