import { createServer } from 'vite'
import { chromium } from 'playwright-core'
import { mkdirSync,writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'
process.env.DEPLOY_BASE='/'
const out='/workspace/shared/gol-2d-autor-20261128';mkdirSync(out,{recursive:true})
const server=await createServer({cacheDir:'/tmp/vite-gol2d',optimizeDeps:{entries:['scripts/teste-gol-2d/index.html']},server:{port:5583,host:'127.0.0.1',strictPort:true,hmr:false,watch:null}});await server.listen()
const browser=await chromium.launch({executablePath:'/usr/bin/chromium',headless:true,args:['--no-sandbox','--disable-dev-shm-usage']})
const results=[]
try{for(const [name,width,height,query,avatar] of [['celular-lenda',432,936,'',true],['celular-comum',360,800,'caso=comum',false],['desktop-lenda',1280,800,'pc=1',true]]){
 const ctx=await browser.newContext({viewport:{width,height},locale:'pt-BR'});await ctx.route('**/*',r=>r.request().url().startsWith('http://127.0.0.1:5583')?r.continue():r.abort());await ctx.routeWebSocket('**/*',w=>w.close())
 const p=await ctx.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));await p.goto('http://127.0.0.1:5583/scripts/teste-gol-2d/?'+query,{waitUntil:'networkidle'});const goal=p.locator('[data-festa-gol-campo2d]');await goal.waitFor({timeout:30000})
 assert.match(await goal.innerText(),avatar?/ROMÁRIO/:/DENTINHO/)
 assert.equal(await goal.locator('[data-avatar-autor-gol]').count(),avatar?1:0)
 assert.equal(await goal.locator('[data-mascote-original]').count(),0)
 if(avatar)await p.waitForFunction(()=>document.querySelector('[data-avatar-autor-gol] img')?.naturalWidth>0)
 await p.screenshot({path:out+'/'+name+'.png'})
 assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false)
 assert.deepEqual(errors,[]);results.push({name,avatar,errors,noMascot:true});await ctx.close();console.log('OK',name)
}writeFileSync(out+'/conferencia.json',JSON.stringify(results,null,2))}finally{await browser.close();await server.close()}
