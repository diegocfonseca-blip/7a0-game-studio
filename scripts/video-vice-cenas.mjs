// 🎬 03/12: grava as cenas do Vice City rodando no motor de verdade (partida rápida, 9 robôs), celular.
// uso: (com VICE_CENAS_GERAL = true só na bancada) node scripts/video-vice-cenas.mjs → /tmp/claude-0/vice-cenas-jogo.webm
import { chromium } from 'playwright-core'
import { renameSync, mkdirSync, readdirSync } from 'node:fs'
const PORTA = 5296
process.env.DEPLOY_BASE = '/'
const { createServer } = await import('vite')
const vite = await createServer({ server: { port: PORTA, strictPort: true, watch: null, hmr: false } })
await vite.listen()
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' })
{ const p = await b.newPage(); await p.goto(`http://localhost:${PORTA}/`, { waitUntil: 'domcontentloaded' }); await p.evaluate(`Promise.all([import('/src/escalacao/pregao-aberto.tsx'),import('/src/escalacao/store.tsx')])`); await p.waitForTimeout(4000); await p.close() }
const W = Number(process.env.W || 390), H = Number(process.env.H || 800)
mkdirSync('/tmp/claude-0/vidvc', { recursive: true })
const ctx = await b.newContext({ viewport: { width: W, height: H }, recordVideo: { dir: '/tmp/claude-0/vidvc', size: { width: W, height: H } } })
await ctx.addInitScript(() => { try { localStorage.setItem('bl_lang', 'pt') } catch {} })
const p = await ctx.newPage()
p.on('pageerror', e => console.log('PAGEERR', e.message))
await p.goto(`http://localhost:${PORTA}/`, { waitUntil: 'domcontentloaded' })
await p.waitForTimeout(2000)
await p.evaluate(`(async()=>{
  const txt = await (await fetch('/src/escalacao/vice-city-ui.tsx')).text()
  const txt2 = await (await fetch('/src/main.tsx')).text()
  const pega = (t, k) => { const i = t.indexOf(k); const j = t.indexOf(String.fromCharCode(34), i); const j2 = t.indexOf(String.fromCharCode(39), i); const fim = [j, j2].filter(x => x > 0).sort((a,b)=>a-b)[0]; return t.slice(i, fim) }
  const R = await import(pega(txt, '/node_modules/.vite/deps/react.js')); const React = R.default ?? R; const h = React.createElement
  const RD = await import(pega(txt2, '/node_modules/.vite/deps/react-dom_client.js')); const createRoot = RD.createRoot ?? RD.default?.createRoot
  const St = await import('/src/escalacao/store.tsx')
  const PA = await import('/src/escalacao/pregao-aberto.tsx')
  document.getElementById('root')?.remove()
  const root=document.createElement('div'); root.id='root'; document.body.appendChild(root)
  const SEQ = [['blitz',1],['roubo',2],['assalto',3],['cadeia',1],['colete',null],['multa',4],['tiroteio',5],['sequestro',2],['pneu',6],['jacare',7],['npc',8],['delacao',3],['tanque',4],['barreira',5],['lavagem',6],['propina',null],['x9',null],['sniper',null],['trapaca',null],['FUGA',1],['COLETE',2]]
  function Harness(){ const { state, dispatch } = St.useEsc(); const [ok,setOk]=React.useState(0)
    React.useEffect(()=>{ if(ok===0){ dispatch({type:'NEW_GAME'}); setOk(1) } else if(ok===1){ dispatch({ type:'START', teamName:'Futpoint FC', formation:'4-3-3', rivals:9, career:false, league:'both', copaMode:'liga', intro:true, pregaoAberto:true, vice:true }); setOk(2) } else if(ok===2){ dispatch({type:'START_STREAM_AUCTION'}); setOk(3) } else if (ok===3 && state.pa?.vice && !window.__semeou) { window.__semeou = 1;
        const me = state.managers[state.youIdx]; const bots = state.managers.filter(m=>!m.isHuman)
        const pool = state.pa.fila.slice(5)
        bots.forEach((bt,i)=>{ for (let k=0;k<2;k++){ const c = pool[i*2+k]; if(!c) continue; const w = { ...c, id:'seed-'+bt.id+'-'+k, paid: 20+k, buyPrice: 20+k }; bt.squad.push(w); state.pa.vice.ultimo[bt.id] = w.id } })
        for (let k=0;k<4;k++){ const c = pool[40+k]; if (c) me.squad.push({ ...c, id:'seed-me-'+k, paid:5, buyPrice:5 }) }
        state.pa.vice.sorteioAte = 0
        window.__seq = 0; setOk(4) } else if (ok===4 && !window.__p4) { window.__p4=1; setTimeout(()=>setOk(5), 1500) } else if (ok>=5) {
        const i = ok-5; if (i >= SEQ.length || window['__f'+i]) return; window['__f'+i] = 1
        const me = state.managers[state.youIdx]; const bots = state.managers.filter(m=>!m.isHuman)
        const [g, bi] = SEQ[i]
        if (g === 'FUGA' || g === 'COLETE') { const alvo = bots[bi]; if (g==='FUGA') state.pa.vice.fuga[alvo.id] = true; else state.pa.vice.colete[alvo.id] = true; state.pa.vice.mao[me.id] = ['multa']; dispatch({ type:'VICE_USAR', mgrId: me.id, golpe: 'multa', alvo: alvo.id }) }
        else { state.pa.vice.mao[me.id] = [g]; dispatch({ type:'VICE_USAR', mgrId: me.id, golpe: g, alvo: bi==null ? undefined : bots[bi].id }) }
        setTimeout(()=>setOk(ok+1), 4300) } },[ok, state])
    return ok>=3 ? h(PA.PregaoAberto) : h('div',null,'...') }
  createRoot(root).render(h(St.EscProvider, null, h(Harness)))
})()`)
await p.waitForTimeout(6000 + 21 * 4300 + 1500)
await ctx.close(); await b.close(); await vite.close()
const f = readdirSync('/tmp/claude-0/vidvc').filter(x => x.endsWith('.webm')).map(x => '/tmp/claude-0/vidvc/' + x).pop()
renameSync(f, process.env.SAIDA || '/tmp/claude-0/vice-cenas-jogo.webm'); console.log('🎬 ok')
