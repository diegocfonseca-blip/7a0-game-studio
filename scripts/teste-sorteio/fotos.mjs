// tira as fotos da bancada do sorteio em 390 e 1280
import {createRequire} from 'node:module'
const require=createRequire(import.meta.url)
const {chromium}=require('/opt/node22/lib/node_modules/playwright')
const {createServer}=await import('vite')
const srv=await createServer({server:{port:5199},logLevel:'error',base:'/7a0-game-studio/'}); await srv.listen()
const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium'})
const casos=[['antes','v=antes'],['antes-convidado','v=antes&dono=0'],['abre','t=500'],['tecnico','t=10000'],['pista1','t=11800'],['pista2','t=13100'],['escudo','t=15000'],['fim','t=45000'],['sel-antes','v=antes&sel='],['sel-pista','sel=&t=11800'],['euro-pista','sel=24&t=11800'],['sel-escudo','sel=16&t=15000']]
for (const w of [390,1280]) for (const [n,qs] of casos) {
  const p=await b.newPage({viewport:{width:w,height:900}}); await p.goto(`http://localhost:5199/7a0-game-studio/scripts/teste-sorteio/sorteio.html?${qs}`); await p.waitForTimeout(1500)
  await p.screenshot({path:`/tmp/claude-0/-home-user-7a0-game-studio/eff68882-b963-5eee-b2bb-3ea2ad04e5b9/scratchpad/sort-${w}-${n}.png`,fullPage:true}); await p.close()
}
await b.close(); await srv.close(); console.log('ok')
