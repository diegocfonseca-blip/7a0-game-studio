// 📸 Faixa do SORTEIO do Fundador na home (29/11): véspera e último dia, celular e computador.
//   node scripts/foto-banner-sorteio.mjs [--out pasta]
import { chromium } from 'playwright-core'
const arg = (n, d = '') => { const i = process.argv.indexOf(`--${n}`); return i > 0 && process.argv[i + 1] ? process.argv[i + 1] : d }
const OUT = arg('out', 'scripts/mockups'), PORTA = '5294'
process.env.DEPLOY_BASE = '/'
const { createServer } = await import('vite')
const vite = await createServer({ server: { port: +PORTA, strictPort: true, watch: null, hmr: false } }); await vite.listen()
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' })
const casos = [['vespera', Date.parse('2026-11-29T01:00:00Z')], ['ultimo', Date.parse('2026-11-29T15:00:00Z')]]
for (const w of [390, 1280]) for (const [nome, agora] of casos) {
  const ctx = await b.newContext({ viewport: { width: w, height: 420 }, deviceScaleFactor: 2 })
  await ctx.addInitScript(() => { try { localStorage.setItem('bl_lang', 'pt') } catch {} })
  const p = await ctx.newPage(); p.on('pageerror', e => console.error('💥', e.message))
  await p.route('https://faabglpjutwursgmrpny.supabase.co/**', r => r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: '[]' }))
  await p.goto(`http://localhost:${PORTA}/`, { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(1500)
  await p.evaluate(`(async()=>{
    const txt=await (await fetch('/src/main.tsx')).text()
    const pega=(t,k)=>{const i=t.indexOf(k);const j=t.indexOf(String.fromCharCode(34),i);const j2=t.indexOf(String.fromCharCode(39),i);const f=[j,j2].filter(x=>x>0).sort((a,b)=>a-b)[0];return t.slice(i,f)}
    const R=await import(pega(txt,'/node_modules/.vite/deps/react.js'));const React=R.default??R;const h=React.createElement
    const RD=await import(pega(txt,'/node_modules/.vite/deps/react-dom_client.js'));const createRoot=RD.createRoot??RD.default?.createRoot
    const B=await import('/src/escalacao/banner-sorteio.tsx')
    const old=document.getElementById('root');const root=document.createElement('div');old.replaceWith(root);root.id='root'
    root.style.cssText='padding:16px;background:#F4ECD6;min-height:100vh'
    createRoot(root).render(h('div',{style:{maxWidth:560,margin:'0 auto'}},h(B.BannerSorteio,{agora:${agora}})))
  })()`)
  await p.waitForTimeout(1800)
  const f = `${OUT}/banner-sorteio-${nome}-${w}.png`
  await p.screenshot({ path: f, clip: { x: 0, y: 0, width: w, height: 190 } }); console.log('📸', f)
  await ctx.close()
}
await b.close(); await vite.close(); process.exit(0)
