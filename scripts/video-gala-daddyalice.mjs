// 🎬 grava a gala única do Daddy & Alice in Borderland rodando DE VERDADE (o componente do jogo), tela de celular.
// uso: node scripts/video-gala-daddyalice.mjs  → scripts/posts/gala-daddyalice.webm
import { chromium } from 'playwright-core'
import { renameSync, mkdirSync, readdirSync } from 'node:fs'
const PORTA = "5296"
process.env.DEPLOY_BASE = '/'
const { createServer } = await import('vite')
const vite = await createServer({ server: { port: Number(PORTA), strictPort: true, watch: null, hmr: false } }) // sem vigiar arquivos (o contêiner estoura o limite de watchers)
await vite.listen()
for (let i = 0; i < 60; i++) { try { const r = await fetch(`http://localhost:${PORTA}/`); if (r.ok) break } catch {} await new Promise(r => setTimeout(r, 500)) }
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' })
// 1ª passada só aquece o vite (não grava)
{ const p = await b.newPage(); await p.goto(`http://localhost:${PORTA}/`, { waitUntil: 'domcontentloaded' }); await p.evaluate(`import('/src/escalacao/gala-daddyalice.tsx')`); await p.waitForTimeout(3000); await p.close() }
mkdirSync('/tmp/claude-0/viddaddy', { recursive: true })
const ctx = await b.newContext({ viewport: { width: 390, height: 760 }, recordVideo: { dir: '/tmp/claude-0/viddaddy', size: { width: 390, height: 760 } } })
await ctx.addInitScript(() => { try { localStorage.setItem('bl_lang', 'pt'); localStorage.setItem('ll_cookies', 'essencial') } catch {} })
const p = await ctx.newPage()
await p.goto(`http://localhost:${PORTA}/`, { waitUntil: 'domcontentloaded' })
await p.evaluate(`(async()=>{
  const R = await import('/@id/react'); const h = (R.default ?? R).createElement
  const RD = await import('/@id/react-dom/client'); const createRoot = RD.createRoot ?? RD.default?.createRoot
  const G = await import('/src/escalacao/gala-daddyalice.tsx')
  document.getElementById('root')?.remove(); document.body.style.background='#F4ECD6'
  const root=document.createElement('div'); document.body.appendChild(root)
  for(const el of [...document.querySelectorAll('div,section,aside')]) if(/Usamos cookies|We use cookies/.test(el.textContent||'') && el.children.length<8) el.remove()
  await new Promise(r=>setTimeout(r,700))
  createRoot(root).render(h(G.GalaDaddyAlice,{clube:'Daddy & Alice in Borderland',chave:'v',mostra:'Daddy & Alice in Borderland',grito:'DADDY & ALICE'}))
})()`)
await p.waitForTimeout(11200)
await ctx.close(); await b.close(); await vite.close()
const f = readdirSync('/tmp/claude-0/viddaddy').filter(x => x.endsWith('.webm')).map(x => '/tmp/claude-0/viddaddy/' + x).pop()
renameSync(f, 'scripts/posts/gala-daddyalice.webm'); console.log('🎬 scripts/posts/gala-daddyalice.webm')
