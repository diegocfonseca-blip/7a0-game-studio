// trava do botão de segurar (+/− do lance): para ao travar no teto, para ao soltar, não fica contando sozinho
//   node scripts/teste-hold/testa.mjs
import { createRequire } from 'node:module'
const require = createRequire(import.meta.url)
const { chromium } = require('/opt/node22/lib/node_modules/playwright')
const { createServer } = await import('vite')
const srv = await createServer({ server: { port: 5196 }, logLevel: 'error', base: '/7a0-game-studio/' }); await srv.listen()
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' })
const p = await (await b.newContext({ viewport: { width: 390, height: 500 } })).newPage()
await p.goto('http://localhost:5196/7a0-game-studio/scripts/teste-hold/hold.html'); await p.waitForSelector('#v', { timeout: 60000 })
const botoes = await p.$$('button'); const box = await botoes[0].boundingBox(); const bm = await botoes[1].boundingBox()
let falhas = 0; const ok = (c, m) => { if (!c) { falhas++; console.log('❌', m) } else console.log('✅', m) }
const valor = () => p.textContent('#v')
await p.mouse.move(box.x + 40, box.y + 40); await p.mouse.down(); await p.waitForTimeout(3500)
ok(await valor() === '10', 'segurando o + chega no teto (10)')
const p1 = await p.evaluate(() => window.passos); await p.waitForTimeout(1000)
ok(await p.evaluate(() => window.passos) === p1, 'travado no teto, o + para de contar (não fica rodando sozinho)')
await p.mouse.up()
for (let i = 0; i < 3; i++) { await p.mouse.click(bm.x + 40, bm.y + 40); await p.waitForTimeout(120) }
await p.waitForTimeout(800); ok(await valor() === '7', 'o − baixa e o + não sobe de volta sozinho')
await p.mouse.click(box.x + 40, box.y + 40); await p.waitForTimeout(700); ok(await valor() === '8', 'toque rápido no + conta 1 só')
await p.mouse.move(box.x + 40, box.y + 40); await p.mouse.down(); await p.waitForTimeout(500); await p.mouse.move(box.x + 300, box.y + 300); await p.mouse.up()
const v1 = await valor(); await p.waitForTimeout(800); ok(await valor() === v1, 'soltou fora do botão: para na hora')
await b.close(); await srv.close(); process.exit(falhas ? 1 : 0)
