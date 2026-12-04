// 📸 fotografa as peças REAIS (pecas.tsx) em PNG com fundo transparente: node fotos.mjs
import { createRequire } from 'node:module'
const require = createRequire(import.meta.url)
const { chromium } = require('/opt/node22/lib/node_modules/playwright')
const { createServer } = await import('vite')
const D = new URL('./', import.meta.url).pathname
const srv = await createServer({ server: { port: 5232 }, logLevel: 'error', base: '/7a0-game-studio/' }); await srv.listen()
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] })
const p = await (await b.newContext({ viewport: { width: 1600, height: 1400 }, deviceScaleFactor: 2, locale: 'pt-BR' })).newPage()
p.on('pageerror', e => console.log('💥', e.message))
await p.goto('http://localhost:5232/7a0-game-studio/scripts/posts/reels-clube/pecas.html', { timeout: 120000 })
await p.waitForSelector('#tema', { timeout: 120000 }); await p.waitForTimeout(9000)
for (const id of ['esc-padrao', 'esc-custom', 'esc-2', 'esc-3', 'camisa-1', 'camisa-2', 'camisa-3', 'campo', 'onibus', 'bandeirao', 'tema']) {
  await p.evaluate(() => { document.body.style.background = 'transparent' })
  await p.locator(`#${id}`).screenshot({ path: `${D}p-${id}.png`, omitBackground: true })
}
console.log('ok'); await b.close(); await srv.close(); process.exit(0)
