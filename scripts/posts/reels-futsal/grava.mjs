// 🎬 node scripts/posts/reels-futsal/grava.mjs → futsal-reels.mp4 (1080×1920, ~37 s, sem áudio) + futsal-story.png
import { createServer } from 'vite'
import { createRequire } from 'module'
import { execFileSync } from 'node:child_process'
import { readdirSync, rmSync, mkdirSync } from 'node:fs'
const require = createRequire('/opt/node22/lib/node_modules/')
const { chromium } = require('playwright')
const D = new URL('./', import.meta.url).pathname
const server = await createServer({ root: '/home/user/7a0-game-studio', server: { port: 5238 }, logLevel: 'error' }); await server.listen()
const URL0 = 'http://localhost:5238/7a0-game-studio/scripts/posts/reels-futsal/index.html'
const b = await chromium.launch()
// story (foto)
{ const pg = await b.newPage({ viewport: { width: 400, height: 711 }, deviceScaleFactor: 2.7 }); pg.on('pageerror', e => console.log('ERR', e.message.slice(0, 300)))
  await pg.goto(URL0 + '?story=1'); await pg.waitForTimeout(9000); await pg.screenshot({ path: D + 'futsal-story.png' }); await pg.close() }
// reels (vídeo): quadros de verdade, capturados em tempo real
if (!process.argv.includes('--so-story')) {
  const F = D + 'frames'; rmSync(F, { recursive: true, force: true }); mkdirSync(F)
  const pg = await b.newPage({ viewport: { width: 400, height: 711 }, deviceScaleFactor: 1.8 }); pg.on('pageerror', e => console.log('ERR', e.message.slice(0, 300)))
  await pg.goto(URL0 + '?lento=2.4'); await pg.waitForFunction(() => typeof window.__t === 'number')
  const tempos = []
  for (let i = 0; ; i++) { const t = await pg.evaluate(() => window.__t); if (t > 37.2) break; await pg.screenshot({ path: `${F}/f${String(i).padStart(5, '0')}.jpg`, type: 'jpeg', quality: 82 }); tempos.push(t) }
  await pg.close()
  const fps = (tempos.length - 1) / (tempos[tempos.length - 1] - tempos[0])
  console.log('quadros', tempos.length, 'fps real', fps.toFixed(1))
  execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-framerate', fps.toFixed(3), '-i', `${F}/f%05d.jpg`, '-vf', 'scale=1080:1920:flags=lanczos,fps=30', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '20', D + 'futsal-reels.mp4'])
  rmSync(F, { recursive: true, force: true })
}
await b.close(); await server.close(); process.exit(0)
