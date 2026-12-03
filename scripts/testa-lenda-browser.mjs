import { chromium } from 'playwright-core'
import assert from 'node:assert/strict'
import { mkdirSync } from 'node:fs'
const out = process.env.LENDA_OUTPUT ?? '/tmp/lenda-revisao'
mkdirSync(out, { recursive: true })
const browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']})
try {
 for (const width of [390,1280,320]) {
  const page = await browser.newPage({viewport:{width,height:900}}), errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  await page.addInitScript(()=>localStorage.setItem('bl_lang','pt'))
  await page.route('**/*', r=>r.request().url().startsWith('http://127.0.0.1:4246/') || r.request().url().startsWith('data:') ? r.continue() : r.abort())
  await page.goto('http://127.0.0.1:4246/7a0-game-studio/scripts/teste-planos-historia-meta/',{waitUntil:'domcontentloaded',timeout:90000})
  await page.getByRole('button',{name:'Abrir planos',exact:true}).click()
  const dialog=page.getByRole('dialog'), cards=dialog.locator('.ls1-monthly .ls1-plan')
  await cards.first().waitFor({state:'visible',timeout:60000})
  assert.equal(await cards.count(),2)
  assert.match(await cards.nth(0).innerText(),/CRAQUE SALAS/)
  assert.match(await cards.nth(0).innerText(),/9,90/)
  assert.match(await cards.nth(1).innerText(),/LENDA/)
  assert.match(await cards.nth(1).innerText(),/16,90/)
  assert.match(await cards.nth(1).innerText(),/dourado/)
  assert.match(await cards.nth(1).innerText(),/4 carreiras/)
  assert.equal(await cards.nth(1).evaluate(el=>getComputedStyle(el).backgroundColor),'rgb(246, 233, 192)')
  assert.equal(await dialog.locator('.ls1-fixed-lenda').count(),0,'vitalício fora de venda')
  assert.equal(await dialog.evaluate(el=>el.scrollWidth>el.clientWidth+1),false,'sem rolagem horizontal')
  await cards.nth(1).scrollIntoViewIfNeeded()
  await page.screenshot({path:`${out}/planos-${width}.png`})
  assert.deepEqual(errors,[])
  console.log('✅ vitrine real '+width+'px: Salas 9,90; Lenda 16,90 dourado; sem vitalício e sem overflow')
  await page.close()
 }
} finally {await browser.close()}
