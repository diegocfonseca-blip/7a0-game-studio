// 📸 Leilão Fantasy com dados de exemplo, no celular (EMAIL_TESTER=<conta de teste> node scripts/foto-fantasy.mjs)
//   → scripts/mockups/fantasy-real-<tela>.png
import { chromium } from 'playwright-core'
const PORTA = '5285'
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
const jwt = `${b64({ alg: 'HS256', typ: 'JWT' })}.${b64({ sub: EU, role: 'authenticated', exp: 4102444800, email: process.env.EMAIL_TESTER })}.x`
const user = { id: EU, aud: 'authenticated', role: 'authenticated', email: process.env.EMAIL_TESTER, user_metadata: { name: 'Palmeiros' }, app_metadata: {}, created_at: '2026-01-01T00:00:00Z' }
const session = { access_token: jwt, token_type: 'bearer', expires_in: 3600, expires_at: 4102444800, refresh_token: 'r', user }


const { CARTAS_FANTASY } = await import('../src/escalacao/fantasy/baralho.ts')
const { rodadaDoDia, precoInicial } = await import('../src/escalacao/fantasy/motor.ts')
const clubes = [...new Set(CARTAS_FANTASY.map(c => c.clube))].sort()
const C = n => CARTAS_FANTASY.find(c => c.nome === n)
const meu = ['Rossi', 'Varela', 'Léo Ortiz', 'Léo Pereira', 'Alex Sandro', 'De Arrascaeta', 'Jorginho', 'Erick Pulgar', 'Pedro', 'Samuel Lino', 'Lucas Moura'].map(C).filter(Boolean)
const el = meu.map((c, i) => ({ id: c.id, nome: c.nome, clube: c.clube, pos: c.pos, titular: c.titular, preco: precoInicial(c) + (i % 3) - 1, antes: precoInicial(c), pago: precoInicial(c) }))
const painelF = {
  liga: { id: 'L1', code: 'K7Q2PX', nome: 'Liga dos Parças', status: 'rodando', dono: true, dia_inicio: -3, rodadas: 7 },
  agora: { dia: -2, dia_mercado: -2, fecha: new Date(Date.now() + 3600e3 * 5).toISOString(), inicio: new Date(Date.now() + 3600e3 * 5.2).toISOString() },
  feitas: [-3], eu: { bolso: 12, formacao: '4-3-3', capitao: C('De Arrascaeta').id },
  membros: [{ uid: 'a', time: 'Gama FC', eu: false, total: 71, ultima: 71, qtd: 11 }, { uid: 'b', time: 'Palmeiros', eu: true, total: 64, ultima: 64, qtd: 11 }, { uid: 'c', time: 'Bagres do Jv', eu: false, total: 38, ultima: 38, qtd: 11 }],
  elenco: el, lances: [{ carta: C('Lucas Moura')?.id ?? 'x', nome: 'Hulk', pos: 'ATA', clube: 'Fluminense', valor: 9, planob: 'y', planob_nome: 'Paulinho', planob_valor: 6 }],
  revelacao: null,
}
const livres = pos => CARTAS_FANTASY.filter(c => (!pos || c.pos === pos) && !meu.includes(c)).map((c, i) => ({ id: c.id, nome: c.nome, clube: c.clube, pos: c.pos, titular: c.titular, preco: precoInicial(c), ult: (i * 7) % 11 - 2 }))
const jogos = rodadaDoDia(CARTAS_FANTASY, clubes, -3)
const nomes = Object.fromEntries(CARTAS_FANTASY.map(c => [c.id, { n: c.nome, c: c.clube, p: c.pos }]))
const outros = [CARTAS_FANTASY.filter(c => c.clube === 'Palmeiras' && c.titular), CARTAS_FANTASY.filter(c => c.clube === 'Cruzeiro' && c.titular)]
const aovivo = { jogos, nomes, times: [{ uid: 'b', time: 'Palmeiros', eu: true, cartas: meu.map(c => c.id), capitao: C('De Arrascaeta').id }, { uid: 'a', time: 'Gama FC', eu: false, cartas: outros[0].map(c => c.id), capitao: null }, { uid: 'c', time: 'Bagres do Jv', eu: false, cartas: outros[1].map(c => c.id), capitao: null }] }
for (const tela of (process.env.TELAS || 'lista,time,mercado,aovivo').split(',')) {
  const ctx = await b.newContext({ viewport: { width: 390, height: tela === 'mercado' ? 2000 : 900 }, deviceScaleFactor: 1 })
  await ctx.addInitScript(s => { try { localStorage.setItem('bl_lang', 'pt'); localStorage.setItem('sb-faabglpjutwursgmrpny-auth-token', JSON.stringify(s)) } catch {} }, session)
  const p = await ctx.newPage(); p.on('pageerror', e => console.error('💥', e.message))
  await p.route('https://faabglpjutwursgmrpny.supabase.co/**', r => {
    const u = new URL(r.request().url()), m = r.request().method()
    const ok = body => r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*' }, body: JSON.stringify(body) })
    if (m === 'OPTIONS') return r.fulfill({ status: 200, headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' } })
    if (u.pathname.startsWith('/auth/v1/user')) return ok(user)
    if (u.pathname.endsWith('/esc_fantasy_minhas')) return ok([{ id: 'L1', code: 'K7Q2PX', nome: 'Liga dos Parças', status: 'rodando', dono: true, membros: 3 }])
    if (u.pathname.endsWith('/esc_fantasy_painel')) return ok(painelF)
    if (u.pathname.endsWith('/esc_fantasy_livres')) return ok(livres(JSON.parse(r.request().postData() || '{}').p_pos))
    if (u.pathname.endsWith('/esc_fantasy_aovivo')) return ok(aovivo)
    if (u.pathname.startsWith('/rest/v1/rpc/')) return ok(null)
    return ok([])
  })
  await p.goto(`http://localhost:${PORTA}/`, { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(2500)
  await p.evaluate(`(async()=>{
    const txt = await (await fetch('/src/main.tsx')).text()
    const pega = (t, k) => { const i = t.indexOf(k); const j = t.indexOf(String.fromCharCode(34), i); const j2 = t.indexOf(String.fromCharCode(39), i); const fim = [j, j2].filter(x => x > 0).sort((a,b)=>a-b)[0]; return t.slice(i, fim) }
    const R = await import(pega(txt, '/node_modules/.vite/deps/react.js')); const React = R.default ?? R; const h = React.createElement
    const RD = await import(pega(txt, '/node_modules/.vite/deps/react-dom_client.js')); const createRoot = RD.createRoot ?? RD.default?.createRoot
    const M = await import('/src/escalacao/fantasy/fantasy-tela.tsx')
    const old = document.getElementById('root'); old.innerHTML = ''; const root = document.createElement('div'); old.replaceWith(root); root.id = 'root'
    createRoot(root).render(h(M.FantasyApp, { onFechar: () => {} }))
  })()`)
  await p.waitForTimeout(2000)
  if (tela !== 'lista') {
    await p.getByText('Liga dos Parças').first().click(); await p.waitForTimeout(1500)
    const aba = { time: 'Meu time', mercado: 'Mercado', aovivo: 'Ao vivo' }[tela]
    await p.getByRole('button', { name: aba }).first().click(); await p.waitForTimeout(1500)
    if (tela === 'mercado') { await p.getByRole('button', { name: 'Flamengo' }).first().click(); await p.waitForTimeout(800); await p.getByText('Mercado', { exact: false }).first().scrollIntoViewIfNeeded() }
  }
  await p.evaluate(() => document.getElementById('ll-cookies')?.remove())
  await p.screenshot({ path: `scripts/mockups/fantasy-real-${tela}.png`, fullPage: true })
  console.log('📸', tela)
  await ctx.close()
}
await b.close(); await vite.close(); process.exit(0)
