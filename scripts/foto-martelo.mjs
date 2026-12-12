// 📸 O Martelo (aba da Comunidade) renderizado sozinho, com dados de exemplo — celular e computador.
//   node scripts/foto-martelo.mjs   → scripts/mockups/martelo-real-<largura>-<pagina>.png
import { chromium } from 'playwright-core'
const PORTA = '5283'
process.env.DEPLOY_BASE = '/'
const { createServer } = await import('vite')
const vite = await createServer({ server: { port: +PORTA, strictPort: true, watch: null, hmr: false } })
await vite.listen()
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' })
const EU = '11111111-1111-4111-8111-111111111111'
let k = 0; const id = () => `aaaaaaaa-aaaa-4aaa-8aaa-${String(++k).padStart(12, '0')}`
const T = (div, pos, nome, pts, mov, t = 0) => ({ div, pos, uid: id(), nome, time: nome, pts, mov, t })
const ed = { previa: true, semana: '2026-12-07', eu: { div: 3, pos: 2, pts: 23, t: 9, mov: 'sobe', time: 'Palmeiros' }, euFila: null,
  campeoes: [T(1, 1, 'Januzaj FC 🥇', 82, null, 47), T(2, 1, 'Atletico Laranjal', 27, null, 25), T(3, 1, 'Showbol F.C', 43, null, 25), T(4, 1, 'Matador FC', 20, null, 9), T(5, 1, 'Leoxizbr', 17, null, 6), T(6, 1, 'Fellua FC', 52, null, 27)],
  subiram: [[2, ['Atletico Laranjal', 'Bagres do Jv', 'Malvadão_FC', 'Lluch FC']], [3, ['Showbol F.C', 'Palmeiros', 'Montoyazn', 'Sem Compromisso FC']], [4, ['Matador FC', 'Vila Mineira FC', 'PapaXotas FC', 'Caraterñeinstinto FC']], [5, ['Leoxizbr', 'Angolanosfc', 'Riotti', 'Gui']], [6, ['Fellua FC', 'Bytarrola(rafa)', 'Jordan United', 'Dérick FC']]]
    .flatMap(([d, l]) => l.map((n, i) => T(d, i + 1, n, 30 - i * 3, d === 6 ? 'entra' : 'sobe'))),
  cairam: [[1, ['DEVOTOS DE DEYVERSON', 'Chelsão da Massa FC', 'Lincoln FC', 'Principe Rubro Negro']], [2, ['Guimarães Sci', 'Corninthians', 'Galo Vingador', 'Migueis']], [3, ['Cervejeiros FC', 'Real Catupiry FC', 'Aranha FC', 'Samuelvbl100']], [4, ['Phrangel', 'Corinthians Pe', 'Boca Júnior', 'Quentoes FC']], [5, ['Ceceloprime FC', 'TF2', 'Agora Samos do Bem', 'Jensen Huang']]]
    .flatMap(([d, l]) => l.map((n, i) => T(d, 17 + i, n, 0, d === 5 ? 'sai' : 'cai'))) }
const nomesC = ['Showbol F.C', 'Palmeiros', 'Montoyazn', 'Sem Compromisso FC', 'Sport Clube Betasso', 'Gabriel FC', 'P Diddy FC', 'Cansados FC', 'Micael Aurudo Farma', 'Lele', 'Labubu F.C', 'Merele', 'Besequitas', 'Narigudo FC', 'Serie B FC', 'Lá Bestia', 'Cervejeiros FC', 'Real Catupiry FC', 'Aranha FC', 'Samuelvbl100']
const painel = { div: 3, eu: { div: 3, pos: 2, pts: 23, t: 9 }, linhas: nomesC.map((n, i) => ({ pos: i + 1, uid: id(), nome: n, time: n, pts: Math.max(0, 43 - i * 4), t: Math.max(0, 16 - i) })) }
const b64 = o => Buffer.from(JSON.stringify(o)).toString('base64url')
const jwt = `${b64({ alg: 'HS256', typ: 'JWT' })}.${b64({ sub: EU, role: 'authenticated', exp: 4102444800, email: 'teste@exemplo.com' })}.x`
const user = { id: EU, aud: 'authenticated', role: 'authenticated', email: 'teste@exemplo.com', user_metadata: { name: 'Palmeiros' }, app_metadata: {}, created_at: '2026-01-01T00:00:00Z' }
const session = { access_token: jwt, token_type: 'bearer', expires_in: 3600, expires_at: 4102444800, refresh_token: 'r', user }
for (const w of [390, 1280]) for (const pg of [0, 1]) {
  const ctx = await b.newContext({ viewport: { width: w, height: 900 }, deviceScaleFactor: 1 })
  await ctx.addInitScript(s => { try { localStorage.setItem('bl_lang', 'pt'); localStorage.setItem('sb-faabglpjutwursgmrpny-auth-token', JSON.stringify(s)) } catch {} }, session)
  const p = await ctx.newPage(); p.on('pageerror', e => console.error('💥', e.message))
  await p.route('https://faabglpjutwursgmrpny.supabase.co/**', r => {
    const u = new URL(r.request().url()), m = r.request().method()
    const ok = body => r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*' }, body: JSON.stringify(body) })
    if (m === 'OPTIONS') return r.fulfill({ status: 200, headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' } })
    if (u.pathname.startsWith('/auth/v1/user')) return ok(user)
    if (u.pathname.endsWith('/esc_martelo_edicao')) return ok(ed)
    if (u.pathname.endsWith('/esc_div_painel')) return ok(painel)
    if (u.pathname.startsWith('/rest/v1/rpc/')) return ok(null)
    return ok([])
  })
  await p.goto(`http://localhost:${PORTA}/`, { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(2500)
  await p.evaluate(`(async()=>{
    const txt = await (await fetch('/src/main.tsx')).text()
    const pega = (t, k) => { const i = t.indexOf(k); const j = t.indexOf(String.fromCharCode(34), i); const j2 = t.indexOf(String.fromCharCode(39), i); const fim = [j, j2].filter(x => x > 0).sort((a,b)=>a-b)[0]; return t.slice(i, fim) }
    const R = await import(pega(txt, '/node_modules/.vite/deps/react.js')); const React = R.default ?? R; const h = React.createElement
    const RD = await import(pega(txt, '/node_modules/.vite/deps/react-dom_client.js')); const createRoot = RD.createRoot ?? RD.default?.createRoot
    await import('/src/escalacao/online-lobby-layout.css')
    const M = await import('/src/escalacao/martelo-semana.tsx')
    const old = document.getElementById('root'); old.innerHTML = ''; const root = document.createElement('div'); old.replaceWith(root); root.id = 'root'
    root.style.cssText = 'background:#F4ECD6;padding:12px;max-width:${w < 600 ? 390 : 560}px'
    createRoot(root).render(h('div', { className: 'll-hub-community-panel' }, h(M.MarteloSemana, { visivel: true })))
  })()`)
  await p.waitForTimeout(2500)
  await p.evaluate(() => document.getElementById('ll-cookies')?.remove())
  for (let i = 0; i < pg; i++) { await p.locator('button', { hasText: '→' }).last().click(); await p.waitForTimeout(500) }
  await p.screenshot({ path: `scripts/mockups/martelo-real-${w}-${pg}.png`, fullPage: true })
  console.log('📸', w, pg)
  await ctx.close()
}
await b.close(); await vite.close(); process.exit(0)
