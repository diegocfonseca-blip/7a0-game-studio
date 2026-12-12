import { createRequire } from 'node:module'; const { chromium } = createRequire(import.meta.url)('playwright')
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1380, height: 900 }, deviceScaleFactor: 2 })
await p.goto('file://' + process.cwd() + '/mock.html'); await p.waitForTimeout(1500)
await p.screenshot({ path: 'co2-personagem.png', fullPage: true }); await b.close()
