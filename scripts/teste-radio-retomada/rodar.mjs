import { chromium } from 'playwright-core'
import assert from 'node:assert/strict'
const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/usr/bin/chromium', headless: true, args: ['--no-sandbox'] })
try {
  for (const width of [390, 1440]) {
    const p = await b.newPage({ viewport: { width, height: 844 } }), erros = []
    await p.route('**/*', r => new URL(r.request().url()).hostname === '127.0.0.1' ? r.continue() : r.abort())
    p.on('pageerror', e => erros.push(e.message))
    await p.goto((process.env.TEST_ORIGIN || 'http://127.0.0.1:4337') + '/scripts/teste-radio-retomada/index.html')
    await p.waitForFunction(() => !!window.entrar)
    await p.evaluate(() => window.entrar())
    await p.waitForFunction(() => window.canais.some(c => c.topic === 'realtime:escalacao:sala-a' && c.state === 'joined'))
    await p.evaluate(() => {
      window.antigo = window.foto({ screen: 'auction' })
      window.atual = window.foto({ screen: 'season', round: 3 })
      window.canalA = window.canais.find(c => c.topic === 'realtime:escalacao:sala-a')
      window.canalA.entrega('state', window.antigo)
      window.canalA.entrega('state', window.atual)
    })
    await p.waitForFunction(() => window.estado.screen === 'season' && window.estado.round === 3)
    assert.equal(await p.evaluate(() => window.estado.youIdx), 1, 'a identidade local permanece a do convidado')
    await p.evaluate(() => window.canalA.entrega('state', window.antigo))
    await p.waitForTimeout(80)
    assert.equal(await p.evaluate(() => window.estado.screen), 'season')
    // Nem host antigo em formato legado pode navegar o convidado para o menu.
    await p.evaluate(() => window.canalA.entrega('state', window.fotoLegada({ screen: 'intro' })))
    await p.waitForTimeout(80)
    assert.equal(await p.evaluate(() => window.estado.screen), 'season')
    // A escalação/tática do convidado continua sendo enviada ao dono.
    await p.evaluate(() => window.ctx.dispatch({ type: 'SET_TACTIC', mgrId: 1, tactic: 'ataque' }))
    assert.ok(await p.evaluate(() => window.canais.some(c => c.sent.some(m => m.event === 'action' && m.payload.type === 'SET_TACTIC'))))
    await p.evaluate(() => {
      const acao = window.canais.flatMap(c => c.sent).find(m => m.event === 'action' && m.payload.type === 'SET_TACTIC').payload
      window.canalA.entrega('state', window.fotoAposAcao(acao))
    })
    await p.waitForFunction(() => window.estado.tactics?.[1] === 'ataque')
    await p.evaluate(() => window.entrar('sala-b'))
    await p.waitForFunction(() => window.estado.roomId === 'sala-b')
    await p.evaluate(() => window.canalA.entrega('state', window.atual))
    await p.evaluate(() => {
      window.canalA.entrega('kick', { playerIndex: 1 })
      window.canalA.entrega('host_change', { newHostIndex: 1 })
    })
    await p.waitForTimeout(80)
    assert.equal(await p.evaluate(() => window.estado.roomId), 'sala-b')
    assert.equal(await p.evaluate(() => window.estado.isHost), false, 'aviso antigo não altera a coroa')
    assert.notEqual(await p.evaluate(() => window.estado.screen), 'season', 'callback do canal encerrado não altera a nova sala')
    await p.evaluate(() => window.canais.find(c => c.topic === 'realtime:escalacao:sala-b').entrega('kick', { playerIndex: 1 }))
    await p.waitForFunction(() => window.estado.screen === 'lobby' && !window.estado.roomId)
    // Mensagem local do dono não vira uma fotografia de menu para a sala.
    await p.evaluate(() => window.entrar('sala-c', true))
    await p.waitForFunction(() => window.estado.roomId === 'sala-c' && window.estado.isHost)
    await p.evaluate(() => window.ctx.dispatch({ type: 'GO_LOBBY_ONLINE' }))
    await p.waitForFunction(() => window.estado.screen === 'lobby')
    await p.waitForTimeout(450)
    assert.equal(await p.evaluate(() => window.canais.filter(c => c.topic === 'realtime:escalacao:sala-c').flatMap(c => c.sent).filter(m => m.event === 'state' || m.event === 'stateP').length), 0)
    assert.deepEqual(erros, [])
    console.log(`✅ provider real ${width}px: pacote atrasado, menu, identidade, ação de escalação e troca de sala`)
    await p.close()
  }
} finally { await b.close() }
