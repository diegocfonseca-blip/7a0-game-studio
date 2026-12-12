import { createRequire } from 'node:module'
const require = createRequire(import.meta.url)
const { chromium } = require('/opt/node22/lib/node_modules/playwright')
const D = new URL('./', import.meta.url).pathname
const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 420, height: 300 }, deviceScaleFactor: 2 })).newPage()
await p.goto('file://' + D + 'index.html'); await p.waitForTimeout(2000); await p.locator('#m').screenshot({ path: D + 'selo.png' }); await b.close()
