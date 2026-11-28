import {createServer} from 'vite'
import {chromium} from 'playwright-core'
import {mkdirSync,writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
process.env.DEPLOY_BASE='/'
const out='/workspace/shared/pregao-pacotes-20261128';mkdirSync(out,{recursive:true})
const server=await createServer({cacheDir:'/tmp/vite-pa28-pacotes',optimizeDeps:{entries:['scripts/teste-pregao-visual/index.html']},server:{host:'127.0.0.1',port:5586,strictPort:true,hmr:false,watch:null}});await server.listen()
const browser=await chromium.launch({executablePath:'/usr/bin/chromium',headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});const results=[]
try{
const cases=[[360,800],[432,936],[1280,720],[1440,900]].filter(([w])=>!process.env.QA_WIDTH||w===Number(process.env.QA_WIDTH))
for(const[width,height]of cases)for(const duo of [false,true]){
 const ctx=await browser.newContext({viewport:{width,height},locale:'pt-BR'});await ctx.route('**/*',r=>r.request().url().startsWith('http://127.0.0.1:5586')?r.continue():r.abort());await ctx.routeWebSocket('**/*',w=>w.close())
 await ctx.addInitScript(()=>{localStorage.setItem('bl_lang','pt');localStorage.setItem('esc-sound-muted','1');window.qaFlights=[];const animate=Element.prototype.animate;Element.prototype.animate=function(...a){const result=animate.apply(this,a);if(this.classList.contains('pa28-flight'))result.finished.then(()=>window.qaFlights.push('landed')).catch(()=>{});return result}})
 const p=await ctx.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));await p.goto('http://127.0.0.1:5586/scripts/teste-pregao-visual/?pacotes=1'+(duo?'&duas=1':''),{waitUntil:'networkidle'});await p.waitForFunction(()=>window.qaState?.pa)
 assert.equal(await p.locator('.pa28-mesa').count(),duo?2:1);assert.equal(await p.locator('.pa28-purchases').count(),1);assert(await p.locator('.pa28-pitch').isVisible());assert.equal(await p.locator('[data-avatar-key]').count(),0)
 assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false)
 const first=p.locator('.pa28-mesa').first(),id=await p.evaluate(()=>window.qaState.currentCards[0].id)
 assert(await first.locator('.pa28-pack-crest :is(img,svg)').count()>0)
 assert(!/LENDA|CRAQUE|PROMESSA/.test(await first.innerText()),'sem revelar categoria de pacote')
 await first.locator('input').fill('9999');assert(await first.getByRole('button',{name:'DAR LANCE',exact:true}).isDisabled());await first.locator('input').fill('9');await first.getByRole('button',{name:'DAR LANCE',exact:true}).click()
 await p.waitForFunction(id=>window.qaState.pa.vendidos.some(v=>v.cardId===id),id)
 await p.waitForTimeout(850)
 assert.match(await first.locator('.pa28-stamp').innerText(),/Futpoint FC LEVOU/i)
 const geometry=await first.evaluate(el=>{const stamp=el.querySelector('.pa28-stamp').getBoundingClientRect(),name=el.querySelector('.pa28-front .pa28-pack-footer').getBoundingClientRect();return{stampBottom:stamp.bottom,nameTop:name.top}})
 assert(geometry.stampBottom<=geometry.nameTop,'carimbo não cobre o nome do clube')
 assert.equal(await p.locator('[data-avatar-key]').count(),0)
 if(duo){const other=p.locator('.pa28-mesa').nth(1);await other.locator('input').fill('7');await other.getByRole('button',{name:'DAR LANCE',exact:true}).click();assert.equal(await p.evaluate(()=>window.qaState.pa.m2.lider),await p.evaluate(()=>window.qaState.managers[0].id))}
 await p.screenshot({path:`${out}/${width}-${duo?'duas':'uma'}.png`,fullPage:true})
 await p.waitForFunction(id=>window.qaState.currentCards[0]?.id!==id&&!(window.qaState.pa.viraAte>Date.now()),id)
 assert.equal(await p.locator('.pa-palco').count(),0);assert.deepEqual(errors,[])
 results.push({width,height,duo,errors,geometry,automaticNext:true,flights:await p.evaluate(()=>window.qaFlights)});console.log('OK',width,duo?'duas':'uma');await ctx.close()
}
// O observador vê o dono, sem poder lançar ou avançar o motor.
const ctx=await browser.newContext({viewport:{width:432,height:936},locale:'pt-BR'});await ctx.route('**/*',r=>r.request().url().startsWith('http://127.0.0.1:5586')?r.continue():r.abort());await ctx.routeWebSocket('**/*',w=>w.close());const p=await ctx.newPage();await p.goto('http://127.0.0.1:5586/scripts/teste-pregao-visual/?pacotes=1&online=1&observador=1',{waitUntil:'networkidle'});await p.waitForFunction(()=>window.qaState?.pa);await p.waitForTimeout(800);assert.equal(await p.evaluate(()=>window.qaActions?.length??0),0);assert(await p.locator('.pa28-mesa input').first().isDisabled());assert.equal(await p.locator('.pa28-quick button:not(:disabled)').count(),0);await p.keyboard.press('1');assert.equal(await p.evaluate(()=>window.qaActions?.length??0),0);await p.screenshot({path:out+'/observador-mobile.png',fullPage:true});await ctx.close();results.push({spectatorReadOnly:true});writeFileSync(out+'/conferencia'+(process.env.QA_WIDTH?'-'+process.env.QA_WIDTH:'')+'.json',JSON.stringify(results,null,2));console.log('OK observador')
}finally{await browser.close();await server.close()}
