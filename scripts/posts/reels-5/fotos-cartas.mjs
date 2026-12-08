import { createRequire } from 'node:module'
const require = createRequire(import.meta.url)
const { chromium } = require('/opt/node22/lib/node_modules/playwright')
const { createServer } = await import('vite')
const D = new URL('./', import.meta.url).pathname
const srv = await createServer({ server: { port: 5231 }, logLevel: 'error', base: '/7a0-game-studio/' }); await srv.listen()
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' })
const p = await (await b.newContext({ viewport: { width: 1200, height: 1400 }, deviceScaleFactor: 2 })).newPage()
p.on('pageerror', e => console.log('💥', e.message))
await p.goto('http://localhost:5231/7a0-game-studio/scripts/posts/reels-5/cartas.html', { timeout: 120000 })
await p.waitForSelector('#c-pele', { timeout: 120000 }); await p.waitForTimeout(3000)
for (const id of ['pele', 'zico', 'garrincha', 'romario', 'adriano', 'rivaldo', 'adrianofla', 'kakasp', 'mineiro', 'leolima', 'gabigol', 'didi']) await p.locator(`#c-${id}`).screenshot({ path: `${D}c-${id}.png`, omitBackground: true })
console.log('ok'); await b.close(); await srv.close(); process.exit(0)
