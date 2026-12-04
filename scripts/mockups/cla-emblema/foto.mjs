import { createRequire } from 'node:module'
const require = createRequire(import.meta.url)
const { chromium } = require('/opt/node22/lib/node_modules/playwright')
const { createServer } = await import('vite')
const D = new URL('./', import.meta.url).pathname
const srv = await createServer({ server: { port: 5233 }, logLevel: 'error', base: '/7a0-game-studio/' }); await srv.listen()
const b = await chromium.launch()
const p = await (await b.newContext({ viewport: { width: 414, height: 900 }, deviceScaleFactor: 2, locale: 'pt-BR' })).newPage()
p.on('pageerror', e => console.log('💥', e.message))
await p.goto('http://localhost:5233/7a0-game-studio/scripts/mockups/cla-emblema/index.html', { timeout: 120000 })
await p.waitForSelector('#ed', { timeout: 120000 }); await p.waitForTimeout(4000)
await p.locator('#root > div').screenshot({ path: `${D}editor.png` })
console.log('ok'); await b.close(); await srv.close(); process.exit(0)
