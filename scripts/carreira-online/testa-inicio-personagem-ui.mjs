import {chromium} from 'playwright-core'
import {createServer} from 'vite'
import {mkdirSync} from 'node:fs'
import assert from 'node:assert/strict'
process.env.VITE_SUPABASE_URL='https://faabglpjutwursgmrpny.supabase.co';process.env.VITE_SUPABASE_PUBLISHABLE_KEY='fixture-public-key';
const server=await createServer({base:'/',server:{port:0,host:'127.0.0.1'},logLevel:'error'});await server.listen()
let browser
const out='/tmp/co2-inicio-provas';mkdirSync(out,{recursive:true})
const host='00000000-0000-4000-8000-000000000001',guest='00000000-0000-4000-8000-000000000002',sala='00000000-0000-4000-8000-000000000010'
try{for(const {actor,launch} of [{actor:host},{actor:guest},{actor:host,launch:true}]){
 browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH??'/usr/bin/chromium',args:['--no-sandbox','--no-zygote','--single-process','--disable-dev-shm-usage']})
 const context=await browser.newContext({viewport:{width:430,height:920}}),p=await context.newPage(),errors=[]
 p.on('console',m=>{if(m.type()==='error')console.error('CONSOLE',m.text())});
 p.on('pageerror',e=>{errors.push(e.message);console.error('PAGE ERROR',e.message)})
 await p.routeWebSocket(/supabase/,ws=>ws.close())
 const now=Date.now(),inicio={id:'inicio-teste',etapa:'personagem',ate:new Date(now+30000).toISOString(),clubes:[{uid:host,nome:'Neymarzetti',assento:0},{uid:guest,nome:'Futpoint FC',assento:1}],modo:'dinamica',bots:3,baralho:'todos',tempos:{pausa:60,rodada:60}}
 const clubes=inicio.clubes.map(c=>({sala,user_id:c.uid,nome:c.nome,assento:c.assento,publico:{},pronto_rodada:-1,na_sala_em:null}))
 let chosen=0,closed=0,started=0,forced=[]
 const visual={version:5,name:actor===host?'Diego':'Futpoint',outfit:'camiseta-branca',appearance:{version:16,hair:'none',beard:'none'}}
 const user={id:actor,email:'bancada@example.test',aud:'authenticated',role:'authenticated',user_metadata:{display_name:actor===host?'Neymarzetti':'Futpoint FC'},created_at:new Date(now).toISOString()}
 const token=Buffer.from(JSON.stringify({alg:'HS256',typ:'JWT'})).toString('base64url')+'.'+Buffer.from(JSON.stringify({sub:actor,exp:Math.floor(now/1000)+3600,role:'authenticated'})).toString('base64url')+'.fixture'
 await context.addInitScript(({session})=>{localStorage.setItem('sb-faabglpjutwursgmrpny-auth-token',JSON.stringify(session));localStorage.setItem('bl_lang','pt');const real=Date.now;Date.now=()=>window.__QA_NOW??real()},{session:{access_token:token,refresh_token:'fixture',expires_at:Math.floor(now/1000)+3600,expires_in:3600,token_type:'bearer',user}})
 await p.route('**/*',async route=>{
  const req=route.request(),u=new URL(req.url());if(u.hostname==='127.0.0.1'||u.hostname==='localhost')return route.continue()
  if(!u.hostname.endsWith('supabase.co'))return route.abort()
  let data=[];const body=req.postDataJSON?.()
  if(u.pathname.endsWith('/auth/v1/user'))data=user
  else if(u.pathname.includes('/auth/v1/token'))data={access_token:token,refresh_token:'fixture',user,expires_in:3600}
  else if(u.pathname.endsWith('/rpc/esc_carr_aparelho'))data='ok'
  else if(u.pathname.endsWith('/rpc/esc_carr_inicio_personagem')){
   if(body.p_acao==='escolher'){chosen++;clubes.find(c=>c.user_id===actor).publico={inicioPresidente:{id:inicio.id,visual,confirmado:!!body.p_confirmar}}}
   if(body.p_acao==='fechar'){closed++;assert.equal(actor,host);forced.push(body.p_forcar);if(launch){inicio.etapa='pronto';inicio.personagens={[host]:{...visual,name:'Diego'},[guest]:{...visual,name:'Futpoint'}}}}
   if(body.p_acao==='iniciar'){started++;assert.ok(body.p_foto.length>100);inicio.etapa='leilao'}
   data={ok:true,inicio}
  }else if(u.pathname.includes('/esc_carr_sala'))data=u.searchParams.get('select')==='mundo'?{mundo:{ordem:inicio.etapa==='leilao'?[host,guest]:[],inicio}}:{id:sala,codigo:'TESTE',nome:'Carreira teste',dono:host,temporada:1,rodada:0,fase:'preparo',prazo:inicio.ate}
  else if(u.pathname.includes('/esc_carr_clube'))data=clubes
  else if(u.pathname.endsWith('/esc_presidente'))data=req.method()==='POST'?null:{visual}
  else if(u.pathname.endsWith('/rpc/esc_carr_sinais'))data=[]
  else if(u.pathname.endsWith('/rpc/esc_carr_leilao'))data=null
  else if(u.pathname.includes('/rpc/'))data=null
  return route.fulfill({status:200,contentType:'application/json',body:JSON.stringify(data)})
 })
 await p.goto(`http://127.0.0.1:${server.httpServer.address().port}/scripts/teste-co2-inicio/`,{waitUntil:'commit'})

 await p.getByRole('heading',{name:'Antes do leilão: seu presidente',exact:true}).waitFor({timeout:90000}).catch(async e=>{console.log((await p.locator('body').innerText()).slice(0,1500));throw e})
 // 01/12: o presidente da conta já vem pronto pra usar; o editor só abre no Mudar visual
 await p.getByRole('button',{name:'✏️ MUDAR VISUAL',exact:true}).click()
 await p.getByRole('textbox',{name:'NOME DO PRESIDENTE',exact:true}).waitFor()
 await p.getByRole('button',{name:'CONFIRMAR PERSONAGEM',exact:true}).click()
 await p.getByRole('heading',{name:'✅ Você está pronto',exact:true}).waitFor()
 assert.ok(chosen>=2,'Confirma escolha individual depois da sugestão')
 await p.screenshot({path:`${out}/${actor===host?'host':'convidado'}-30s.png`,fullPage:true})
 if(actor===host){
  await p.getByRole('button',{name:'🔨 ABRIR O LEILÃO →',exact:true}).click()
  await p.getByRole('alertdialog',{name:'Confirmar início antecipado'}).waitFor()
  assert.equal(closed,0,'Primeiro clique apenas avisa')
  await p.screenshot({path:`${out}/host-aviso-antecipar.png`,fullPage:true})
  await p.getByRole('button',{name:'ESPERAR',exact:true}).click();assert.equal(closed,0)
  await p.getByRole('button',{name:'🔨 ABRIR O LEILÃO →',exact:true}).click()
  await p.getByRole('button',{name:'SIM, ABRIR',exact:true}).click()
  await p.waitForFunction(()=>!document.querySelector('[role="alertdialog"]'))
  assert.equal(closed,1);assert.deepEqual(forced,[true])
  if(launch){await p.getByTestId('leilao-aberto').waitFor();assert.match(await p.getByTestId('leilao-aberto').innerText(),/auction · Diego · 2/);assert.equal(started,1);assert.deepEqual(errors,[]);await browser.close();browser=null;console.log('PASS UI transição real: confirmação → preparação → leilão único com dois clubes e personagem do dono');continue}
  await p.evaluate(t=>{window.__QA_NOW=t},now+31000)
  await p.getByText('ACABOU',{exact:true}).waitFor()
  assert.equal(await p.getByRole('alertdialog').count(),0)
  await p.getByRole('button',{name:'🔨 ABRIR O LEILÃO →',exact:true}).click()
  await p.waitForTimeout(500);assert.deepEqual(forced,[true,false],'Depois de zero, segue sem confirmação extra')
 }else assert.equal(await p.getByRole('button',{name:'🔨 ABRIR O LEILÃO →',exact:true}).count(),0,'Convidado não comanda')
 assert.ok(chosen>=1,'Carrega sugestão da própria conta')
 assert.deepEqual(errors,[])
 await browser.close();browser=null
 console.log('PASS UI',actor===host?'host: relógio, aviso, cancelar e confirmar antes do prazo':'convidado: formulário próprio, sem comando do host')
}}finally{await browser?.close();await server.close()}
