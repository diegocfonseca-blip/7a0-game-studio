import {preview} from 'vite'
import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
import {mkdirSync,writeFileSync,readFileSync} from 'node:fs'

// Valida rotas públicas reais, navegação e a home com/sem JavaScript.
// Bloqueia serviços externos: não usa conta, sala, anúncio ou save de produção.
const base=process.env.QA_INFO_BASE??'/'
const outDir=process.env.QA_INFO_DIST??'dist'
process.env.DEPLOY_BASE=base
const out=process.env.QA_INFO_OUT??'/workspace/shared/site-info-20261129'
mkdirSync(out,{recursive:true})
const server=await preview({base,build:{outDir},preview:{host:'127.0.0.1',port:5595,strictPort:true}})
const origin='http://127.0.0.1:5595',home=origin+base
const browser=await chromium.launch({executablePath:'/usr/bin/chromium',headless:true,args:['--no-sandbox','--disable-dev-shm-usage']})
const slugs=['como-jogar','sobre','privacidade','termos'],results=[]
async function context(options){
 const ctx=await browser.newContext({locale:'pt-BR',...options})
 await ctx.route('**/*',r=>r.request().url().startsWith(origin)?r.continue():r.abort())
 await ctx.routeWebSocket('**/*',w=>w.close())
 return ctx
}
try{
 for(const width of (process.env.QA_INFO_COMPACT?[432]:[320,432,1440])){
  const ctx=await context({viewport:{width,height:936},javaScriptEnabled:false}),p=await ctx.newPage()
  for(const slug of slugs){
   const response=await p.goto(home+slug+'/');assert.equal(response.status(),200)
   await p.locator('.ll-info-main h1').waitFor()
   assert((await p.locator('main').innerText()).length>1000,`${slug}: conteúdo útil sem JS`)
   assert.equal(await p.locator('script').count(),0,'página pública sem motor/anúncios')
   assert.equal(await p.locator('.ll-info-footer .ll-info-links a').count(),4)
   assert.equal(await p.locator('html').getAttribute('lang'),'pt-BR')
   assert.equal(await p.locator('link[rel="canonical"]').getAttribute('href'),`https://leilaolegends.com/${slug}/`)
   assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,`${width}/${slug}: overflow`)
   await p.screenshot({path:`${out}/${slug}-${width}.png`,fullPage:true})
   await p.getByRole('link',{name:'← Voltar ao jogo',exact:true}).click();assert.equal(p.url(),home)
   assert((await p.locator('#root').innerText()).includes('O SEU TIME COMEÇA'))
   results.push({width,slug,staticPage:true,returnHome:true})
  }
  await p.goto(home);assert.equal(await p.locator('.ll-info-loading').count(),1)
  assert((await p.locator('#root').innerText()).includes('JavaScript'))
  await p.locator('.ll-info-footer a[href$="sobre/"]').click();assert.equal(p.url(),home+'sobre/')
  await ctx.close()
 }
 for(const width of (process.env.QA_INFO_COMPACT?[432]:[432,1440])){
  const ctx=await context({viewport:{width,height:936}}),p=await ctx.newPage(),errors=[]
  p.on('pageerror',e=>errors.push(e.message));await p.goto(home,{waitUntil:'networkidle'})
  await p.locator('.home-v03').waitFor({timeout:45000});assert.equal(await p.locator('.ll-info-loading').count(),0)
  assert.equal(await p.locator('.hv3-info-links a').count(),4)
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false)
  for(const slug of slugs)assert.equal(await p.locator(`.hv3-info-links a[href$="${slug}/"]`).getAttribute('href'),base+slug+'/')
  await p.evaluate(()=>scrollTo(0,document.documentElement.scrollHeight));await p.screenshot({path:`${out}/rodape-${width}.png`})
  await p.getByRole('button',{name:/Ver as regras completas/i}).click();assert(await p.getByText('Manual do Técnico',{exact:false}).first().isVisible())
  await p.getByRole('button',{name:'Fechar',exact:true}).last().click()
  await p.locator('.hv3-info-links a[href$="privacidade/"]').click();assert.equal(p.url(),home+'privacidade/')
  await p.getByRole('link',{name:'← Voltar ao jogo',exact:true}).click();await p.locator('.home-v03').waitFor()
  await p.getByRole('button',{name:/JOGAR AGORA/i}).click();await p.getByRole('heading',{name:/monte sua partida/i}).waitFor()
  assert.deepEqual(errors,[]);results.push({width,interactiveHome:true,manualPreserved:true,quickSetup:true,errors});await ctx.close()
 }
 for(const slug of slugs){
  const html=readFileSync(`${outDir}/${slug}/index.html`,'utf8');assert(!/adsbygoogle|<script|noindex/.test(html));assert(html.includes('../site-info/site.css'))
 }
 assert(readFileSync(`${outDir}/robots.txt`,'utf8').includes('https://leilaolegends.com/sitemap.xml'))
 const sitemap=readFileSync(`${outDir}/sitemap.xml`,'utf8');for(const slug of slugs)assert(sitemap.includes(`https://leilaolegends.com/${slug}/`))
 assert(readFileSync(`${outDir}/index.html`,'utf8').includes('O SEU TIME COMEÇA'))
 writeFileSync(`${out}/conferencia.json`,JSON.stringify({base,results},null,2));console.log('OK páginas estáticas, home sem JS, navegação, manual e partida rápida:',base)
}finally{await browser.close();await new Promise(r=>server.httpServer.close(r))}
