import { createRequire } from 'node:module'
const require = createRequire(import.meta.url)
const { chromium } = require('/opt/node22/lib/node_modules/playwright')
const { createServer } = await import('vite')
const out = process.argv[2] ?? '/tmp/ne'
const srv = await createServer({ server: { port: Number(process.env.PORTA ?? 5207) }, logLevel: 'error', base: '/7a0-game-studio/' }); await srv.listen()
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' })
const w = Number(process.argv[3] ?? 390)
const p = await (await b.newContext({ viewport: { width: w, height: 900 } })).newPage()
const errs = []; p.on('pageerror', e => errs.push(e.message))
await p.addInitScript(() => { localStorage.setItem('bl_lang', 'pt'); localStorage.setItem('esc-sim-manual', '0') })
await p.goto('http://localhost:' + (process.env.PORTA ?? 5207) + '/7a0-game-studio/scripts/teste-nordeste/index.html?clube=' + encodeURIComponent(process.argv[4] ?? 'América-RN'), { timeout: 180000 })
await p.waitForFunction(() => window.qaState, null, { timeout: 180000 })
await p.waitForTimeout(4000)
await p.screenshot({ path: `${out}-0.png` })
const txt = async () => (await p.locator('body').innerText())
console.log((await txt()).slice(0, 600).replace(/\n+/g, ' | '))
const clica = async (re) => { const bt = p.getByRole('button', { name: re }); const n = await bt.count(); for (let i = 0; i < n; i++) { const x = bt.nth(i); if (await x.isVisible().catch(() => false) && await x.isEnabled().catch(() => false)) { await x.click().catch(() => {}); return true } } return false }
let fotos = 0
for (let i = 0; i < 400; i++) {
  if (await p.evaluate(() => (window.qaState.oficialEstaduais ?? []).length > 0)) break
  await clica(/COMEÇAR A COPA DO NORDESTE|Continuar a Copa do Nordeste|Ir pra Central|Placar|Começar o jogo|Pular|Seguir|Próxim|Continuar|Avançar|Entendi/i)
  await p.waitForTimeout(1500)
  const t = await txt()
  if (/Copa do Nordeste/.test(t) && /GRUPO A/i.test(t) && /RODADA 3\/5/.test(t) && fotos < 1) { await p.screenshot({ path: `${out}-${++fotos}.png`, fullPage: false }); console.log('foto', fotos, t.slice(0, 300).replace(/\n+/g, ' | ')) }
}
console.log('estaduais', JSON.stringify(await p.evaluate(() => window.qaState.oficialEstaduais)), 'fin', JSON.stringify(await p.evaluate(() => (window.qaState.careerFinLog ?? window.qaState.finLog ?? []).slice(-3))))
console.log('fim', (await txt()).slice(0, 800).replace(/\n+/g, ' | '))
console.log('erros', errs)
await b.close(); await srv.close(); process.exit(0)
