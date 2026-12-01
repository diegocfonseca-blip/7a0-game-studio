import { chromium } from 'playwright-core'
const PORTA = 5295
process.env.DEPLOY_BASE = '/'
const { createServer } = await import('vite')
const vite = await createServer({ server: { port: PORTA, strictPort: true, watch: null, hmr: false } })
await vite.listen()
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' })
const p = await b.newPage({ viewport: { width: 390, height: 760 }, deviceScaleFactor: 2 })
await p.addInitScript(() => { try { localStorage.setItem('bl_lang', 'pt') } catch {} })
await p.goto(`http://localhost:${PORTA}/`, { waitUntil: 'domcontentloaded' })
await p.evaluate(`import('/src/escalacao/campeao-cinema.tsx')`); await p.waitForTimeout(4000)
await p.evaluate(`(async()=>{
  const R = await import('/@id/react'); const h = (R.default ?? R).createElement
  const RD = await import('/@id/react-dom/client'); const createRoot = RD.createRoot ?? RD.default?.createRoot
  const C = await import('/src/escalacao/campeao-cinema.tsx'); const E = await import('/src/escalacao/escudos.tsx')
  document.getElementById('root')?.remove()
  const root=document.createElement('div'); document.body.appendChild(root)
  createRoot(root).render(h(C.CampeaoCinema,{chave:'t'+Date.now(),tema:'regional',nome:'Palmeiras',crest:h(E.Escudo,{nome:'Palmeiras',size:52}),retratos:[],dupla:"Gui Sant'Ana & Teteu"}))
})()`)
await p.waitForTimeout(6500)
await p.screenshot({ path: 'scripts/mockups/campeao-dupla.png' })
await b.close(); await vite.close(); console.log('ok')
