// fotos da bancada do sorteio EM PORTUGUÊS, em 2×, pro story (scripts/stories-sorteio.mjs)
import {createRequire} from 'node:module'
const require=createRequire(import.meta.url)
const {chromium}=require('/opt/node22/lib/node_modules/playwright')
const {createServer}=await import('vite')
const srv=await createServer({server:{port:5197},logLevel:'error',base:'/7a0-game-studio/'}); await srv.listen()
const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium'})
const casos=[['pista','sel=&t=11300'],['escudo','t=13300'],['antes','v=antes']]
for (const [n,qs] of casos) {
  const ctx=await b.newContext({viewport:{width:390,height:900},deviceScaleFactor:2,locale:'pt-BR'}); const p=await ctx.newPage()
  await p.addInitScript(()=>{try{localStorage.setItem('bl_lang','pt')}catch{}})
  await p.goto(`http://localhost:5197/7a0-game-studio/scripts/teste-sorteio/sorteio.html?${qs}`); await p.waitForTimeout(1200)
  await p.screenshot({path:`scripts/mockups/sorteio-convocacao/story-${n}.png`,fullPage:true}); await ctx.close()
}
await b.close(); await srv.close(); console.log('ok')
