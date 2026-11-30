// 📺 grava o Campo 2D DE VERDADE (bancada scripts/teste-campo2d/) quadro a quadro com relógio controlado
//   node scripts/posts/reels-5/grava-campo.mjs <pasta> <minutoInicial> <segundos> [clima]
import { createRequire } from 'node:module'
import { mkdirSync } from 'node:fs'
const require = createRequire(import.meta.url)
const { chromium } = require('/opt/node22/lib/node_modules/playwright')
const { createServer } = await import('vite')
const [, , pasta, de = '19', seg = '8', clima = 'sol'] = process.argv
mkdirSync(pasta, { recursive: true })
const srv = await createServer({ server: { port: 5232 }, logLevel: 'error', base: '/7a0-game-studio/' }); await srv.listen()
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' })
const p = await (await b.newContext({ viewport: { width: 420, height: 760 }, deviceScaleFactor: 2 })).newPage()
p.on('pageerror', e => console.log('💥', e.message))
await p.clock.install()
const q = new URLSearchParams({ de, vel: '1', clima, noite: process.env.NOITE ?? '0', titulo: ' ' })
await p.goto(`http://localhost:5232/7a0-game-studio/scripts/teste-campo2d/index.html?${q}`, { timeout: 180000 })
await p.waitForTimeout(4000)
await p.clock.runFor(Number(process.env.AQUECE ?? 600))
const N = Math.round(Number(seg) * 30)
for (let i = 0; i < N; i++) {
  await p.clock.runFor(1000 / 30)
  await p.screenshot({ path: `${pasta}/q${String(i).padStart(4, '0')}.jpg`, type: 'jpeg', quality: 88, clip: { x: 0, y: 40, width: 420, height: 640 } })
}
console.log('quadros', N); await b.close(); await srv.close(); process.exit(0)
