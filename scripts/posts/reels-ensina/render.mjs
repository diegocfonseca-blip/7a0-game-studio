// 🎞️ renderiza um dos 5 reels: node render.mjs <1..5> [--so 2.5] → ensina-<n>.mp4 (sem áudio; com o MP3 da narração: --audio arquivo.mp3)
import { createRequire } from 'node:module'
import { mkdirSync, rmSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
const { chromium } = createRequire(import.meta.url)('/opt/node22/lib/node_modules/playwright')
const D = new URL('./', import.meta.url).pathname
const v = process.argv[2] ?? '1'
const arg = k => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : undefined }
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' })
const p = await b.newPage({ viewport: { width: 1080, height: 1920 } })
p.on('pageerror', e => console.log('💥', e.message))
await p.goto(`file://${D}reels.html?v=${v}`); await p.waitForTimeout(1500)
const total = await p.evaluate(() => window.TOTAL)
const espera = () => p.evaluate(() => Promise.all([...document.images].filter(x => !x.complete).map(x => new Promise(r => { x.onload = x.onerror = r }))))
if (arg('--so')) { // 📸 uma foto só (conferência)
  for (const t of arg('--so').split(',')) { await p.evaluate(t => window.render(t), Number(t)); await espera(); await p.screenshot({ path: `${D}prova-v${v}-${t}.jpg`, type: 'jpeg', quality: 80 }) }
  await b.close(); process.exit(0)
}
const F = `${D}frames-${v}`; rmSync(F, { recursive: true, force: true }); mkdirSync(F)
const N = Math.round(total * 30)
for (let i = 0; i < N; i++) { await p.evaluate(t => window.render(t), i / 30); await espera(); await p.screenshot({ path: `${F}/f${String(i).padStart(4, '0')}.jpg`, type: 'jpeg', quality: 90 }) }
await b.close()
const audio = arg('--audio')
execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-framerate', '30', '-i', `${F}/f%04d.jpg`, ...(audio ? ['-i', audio, '-af', 'apad', '-shortest', '-c:a', 'aac'] : []), '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '20', `${D}ensina-${v}.mp4`])
rmSync(F, { recursive: true, force: true })
console.log('🎬', `ensina-${v}.mp4`, total.toFixed(1) + 's')
