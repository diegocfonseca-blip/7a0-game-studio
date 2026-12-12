import {createServer} from 'vite'
import {chromium} from 'playwright-core'
import {mkdirSync,writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'
process.env.DEPLOY_BASE='/'
const out='/workspace/shared/campo2d-imersao-20261128';mkdirSync(out,{recursive:true})
const server=await createServer({cacheDir:'/tmp/vite-gol2d',optimizeDeps:{entries:['scripts/teste-gol-2d/index.html']},server:{port:5584,host:'127.0.0.1',strictPort:true,hmr:false,watch:null}});await server.listen()
const browser=await chromium.launch({executablePath:'/usr/bin/chromium',headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});const results=[]
try{for(const [nome,width,height,query]of [['mobile-oficial',360,800,'oficial=1&casa=Flamengo&fora=Internacional&corCasa=%23C8102E&corFora=%23C8102E'],['mobile-batismo',432,936,'casa=Futpoint%20FC&fora=Fabulous%20EC'],['desktop-generico',1280,800,'pc=1&casa=Cidade%20Nova%20FC&fora=Vila%20Esperança%20FC&grama=100&lot=0.35'],['celular-menor',320,720,'casa=Cidade%20Nova%20FC&fora=Vila%20Esperança%20FC'],['desktop-motor2',1280,800,'pc=1&m2=1&vel=8'],['movimento-reduzido',432,936,'']].filter(c=>!process.env.QA_CASE||c[0]===process.env.QA_CASE)){
 const ctx=await browser.newContext({viewport:{width,height},locale:'pt-BR',reducedMotion:nome==='movimento-reduzido'?'reduce':'no-preference'})
 await ctx.route('**/*',r=>r.request().url().startsWith('http://127.0.0.1:5584')?r.continue():r.abort());await ctx.routeWebSocket('**/*',w=>w.close())
 const p=await ctx.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));await p.goto('http://127.0.0.1:5584/scripts/teste-gol-2d/?'+query,{waitUntil:'networkidle'});await p.waitForFunction(()=>window.qa2D?.minuto>=2)
 const bandeiras=p.locator('[data-bandeirao-clube]');assert.equal(await bandeiras.count(),2)
 await p.waitForFunction(()=>[...document.querySelectorAll('.c2d-bandeirao-escudo img')].every(im=>im.complete&&im.naturalWidth>0))
 const flags=await bandeiras.evaluateAll(els=>els.map(el=>{const r=el.getBoundingClientRect(),field=el.closest('.c2d-bandeiroes').getBoundingClientRect(),crest=el.querySelector('.c2d-bandeirao-escudo');return{nome:el.dataset.bandeiraoClube,cor:el.dataset.bandeiraoCor,escudo:!!crest.querySelector('svg,img'),dentro:r.left>=field.left-2&&r.right<=field.right+2,animacao:getComputedStyle(el).animationName}}))
 assert(flags.every(f=>f.escudo&&f.dentro));if(nome==='mobile-oficial')assert.equal(flags[1].cor,'#E4002B')
 assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false)
 await p.evaluate(()=>window.qa2D.pause(true));await p.waitForTimeout(150);const min=await p.evaluate(()=>window.qa2D.minuto)
 await p.waitForTimeout(300);assert.equal(await p.evaluate(()=>window.qa2D.minuto),min)
 assert(await bandeiras.first().evaluate(el=>getComputedStyle(el).animationPlayState==='paused'||getComputedStyle(el).animationName==='none'))
 if(nome==='movimento-reduzido')assert(flags.every(f=>f.animacao==='none'))
 await p.screenshot({path:out+'/'+nome+'.png'})
 await p.evaluate(()=>{window.qa2D.speed(4);window.qa2D.pause(false)});await p.waitForTimeout(600);assert((await p.evaluate(()=>window.qa2D.minuto))>=min)
 if(nome==='desktop-motor2'){await p.evaluate(()=>window.qa2D.speed(16));await p.waitForFunction(()=>window.qa2D.minuto===93,null,{timeout:20000});assert(await p.evaluate(()=>window.qaMotor2.t>80))}
 assert.deepEqual(errors,[]);results.push({nome,width,height,flags,errors,pausa:true,velocidade:true});await ctx.close();console.log('OK',nome)
}
// Custo do desenho da torcida: sprites/cache reais, nenhuma simulação de partida.
const p=await browser.newPage();await p.goto('http://127.0.0.1:5584/scripts/teste-gol-2d/',{waitUntil:'networkidle'});
const performanceResult=await p.evaluate(async()=>{const {criarTorcidaCampo2D}=await import('/src/escalacao/campo2d-torcida.ts');const c=document.createElement('canvas');c.width=2200;c.height=1600;const g=c.getContext('2d');g.scale(2,2);const crowd=criarTorcidaCampo2D([{x:0,y:0,w:1100,h:70},{x:0,y:700,w:1100,h:70}],true,8,1,[['#c8102e','#111'],['#006437','#fff']],2);const values=[];for(let i=0;i<60;i++){const t=performance.now();crowd.desenhar(g,i/12,i*84,{tipo:'gol',lado:0,forca:1});values.push(performance.now()-t)}values.sort((a,b)=>a-b);return{median:values[30],p95:values[57],draws:60,browserOnly:true}})
await p.evaluate(()=>window.qa2D.pause(true));await p.waitForTimeout(120)
const soundResult=await p.evaluate(async()=>{const s=await import('/src/escalacao/sound.ts');const nodes=[],original=AudioContext.prototype.createGain;AudioContext.prototype.createGain=function(){const g=original.call(this);nodes.push(g);return g};s.setSoundAllowed(true);s.setMuted(false);s.startCrowd();const activity=nodes.at(-1),master=nodes[0],before=master.gain.value,targets=[],set=activity.gain.setTargetAtTime.bind(activity.gain);activity.gain.setTargetAtTime=(value,...rest)=>{targets.push(value);return set(value,...rest)};const a=s.criarClimaSonoroCampo2D(),b=s.criarClimaSonoroCampo2D();a.update(.48);b.update(1.12);b.dispose();a.dispose();const sameMaster=master.gain.value===before;s.setMuted(true);const muted=s.isMuted();s.stopCrowd();AudioContext.prototype.createGain=original;return{targets,sameMaster,muted,gainNodes:nodes.length}});assert.deepEqual(soundResult.targets.slice(-4),[.48,1.12,.48,1]);assert(soundResult.sameMaster&&soundResult.muted);results.push({soundResult});console.log('SOM',soundResult)
assert(performanceResult.median<8,'cache da torcida dentro do orçamento da bancada');console.log('CUSTO',performanceResult);results.push({performanceResult});writeFileSync(out+'/conferencia'+(process.env.QA_CASE?'-'+process.env.QA_CASE:'')+'.json',JSON.stringify(results,null,2))
}finally{await browser.close();await server.close()}
