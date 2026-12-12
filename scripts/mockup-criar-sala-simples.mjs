#!/usr/bin/env node
// ─── 🧭 MOCKUP: criar sala simples (09/12) ───────────────────────────────────
// Diego (live de 08/12): *"quem não entende do jogo entra lá pra criar a sala, não entende nada… o botão amarelo do rápido
// apertado e um monte de coisa do lado, GTA, liga… o cara apertava rápido, mas eu vou onde agora?"*
// Proposta: 1 pergunta por vez. (A) escolhe o jogo — o Rápido grande e "recomendado", os outros numa lista menor;
// (B) depois de escolher, tudo já vem pronto: resumo + CRIAR SALA grande, e os ajustes ficam recolhidos (opcional).
// Rodar: node scripts/mockup-criar-sala-simples.mjs [saida.png]
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright-core'
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const OUT = process.argv[2] ?? `${ROOT}/scripts/mockups/criar-sala-simples.png`
const b64 = w => readFileSync(`${ROOT}/scripts/fonts/oswald-latin-${w}-normal.woff2`).toString('base64')
const FONTS = [500, 700].map(w => `@font-face{font-family:Oswald;src:url(data:font/woff2;base64,${b64(w)}) format('woff2');font-weight:${w}}`).join('')

const OUTROS = [
  ['📋', 'Liga Draft', 'Leilão na 1ª temporada, draft depois.', '⭐'],
  ['🏆', 'Liga da Turma', 'A liga dos amigos que não acaba.', '⭐'],
  ['👑', 'Kings League', '7 contra 7, com as regras da Kings.', ''],
  ['🌴', 'Vice City', 'Pregão com cartas de golpe.', ''],
  ['🃏', 'Bafo', 'Suas cartas de campeão valendo.', ''],
]
const rapido = on => `<div class="big${on ? ' on' : ''}"><em>👍 RECOMENDADO PRA COMEÇAR</em><b>⚡ SALA RÁPIDA</b><p>Leilão + campeonato numa noite só. Acabou, acabou a sala.</p></div>`
const outros = `<p class="rot">OU UM MODO ESPECIAL</p><div class="lista">${OUTROS.map(([i, n, f, s]) => `<div class="row"><span class="ic">${i}</span><span class="tx"><b>${s ? s + ' ' : ''}${n}</b><small>${f}</small></span><span class="seta">›</span></div>`).join('')}</div>`
const passo = (n, t, sub) => `<div class="ph"><span class="n">${n}</span><div><h3>${t}</h3>${sub ? `<p>${sub}</p>` : ''}</div></div>`
const pronto = `<div class="res">
  <div class="li"><span>🔨 Leilão</span><b>Envelope cego</b></div>
  <div class="li"><span>🃏 Cartas</span><b>Brasil · 4-3-3</b></div>
  <div class="li"><span>🏆 Campeonato</span><b>Liga + Copa dos 8</b></div>
  <div class="li"><span>📺 Jogo</span><b>Automático</b></div>
  <div class="li"><span>🚪 Sala</span><b>Aberta · chat ligado</b></div></div>`
const blocosHoje = [['2','🔨','O LEILÃO','Escolha o jeito do lance e o que vai a leilão'],['3','🃏','O TIME','Baralho, formação, solo ou duplas'],['4','🏆','O CAMPEONATO','Só a liga, Copa dos 8, Liberta, Copa do Mundo…'],['5','📺','A PARTIDA','Automático ou manual, placar ou campo 2D'],['6','🚪','A SALA','Nome, senha e chat']].map(([n,i,t,f])=>`<div class="bh"><span class="n">${n}</span><div><b>${i} ${t}</b><small>${f}</small></div><span class="sv">⌄</span></div>`).join('')
const ajustes = `<div class="aj"><b>⚙️ Quer mudar alguma regra?</b><small>Opcional. Toque pra abrir: leilão, baralho, campeonato, partida, sala.</small><span>＋</span></div>`
const topo = `<div class="top"><h1>CRIAR SALA</h1><p>Primeiro escolha o jogo. Depois monte a sua sala.</p></div>`

const celA = `<div class="cel"><div class="tag">ANTES DE ESCOLHER</div>${topo}
  <section>${passo(1, '🎮 O que vocês vão jogar?')}${rapido(false)}${outros}</section>
  <div class="pe"><div class="btn off">👆 ESCOLHA UM JOGO ACIMA</div></div></div>`
const celB = `<div class="cel"><div class="tag">DEPOIS DE TOCAR EM SALA RÁPIDA</div>${topo}
  <section class="mini"><span class="ok">✅</span><b>⚡ SALA RÁPIDA</b><span class="troca">trocar</span></section>
  <p class="rot2">AGORA MONTE A SUA SALA</p>${blocosHoje}
  <div class="btn big2">🔨 CRIAR SALA</div></div>`
const pc = `<div class="pc"><div class="tag">COMPUTADOR</div>${topo.replace('class="top"', 'class="top pc-top"')}
  <div class="cols"><section>${passo(1, '🎮 O que vocês vão jogar?')}${rapido(true)}${outros}</section>
  <div><p class="rot2" style="margin-top:0">AGORA MONTE A SUA SALA</p>${blocosHoje}<div class="btn big2">🔨 CRIAR SALA</div></div></div></div>`

const html = `<!doctype html><html><head><meta charset="utf-8"><style>${FONTS}
*{box-sizing:border-box;margin:0}body{background:#0b120e;font-family:system-ui,sans-serif;padding:24px;width:1920px;color:#0C0C0C}
.wrap{display:flex;gap:28px;align-items:flex-start}
.tag{position:absolute;top:-14px;left:16px;background:#7C3AED;color:#fff;font:700 13px Oswald;letter-spacing:.06em;padding:4px 10px;border:2.5px solid #000;border-radius:8px}
.cel{position:relative;width:390px;background:#11201a;border:3px solid #333;border-radius:26px;padding:22px 14px 16px}
.pc{position:relative;width:1050px;background:#11201a;border:3px solid #333;border-radius:18px;padding:22px 22px 22px}
.top h1{font:700 30px Oswald;color:#FFC400;letter-spacing:.02em}.top p{color:#e9e2cc;font-size:13.5px;font-weight:600;margin:2px 0 14px}
section{background:#F4ECD6;border:3px solid #000;box-shadow:4px 4px 0 #000;border-radius:18px;padding:14px;margin-bottom:14px}
.ph{display:flex;gap:10px;align-items:center;margin-bottom:12px}.ph .n{width:30px;height:30px;border-radius:99px;background:#0C0C0C;color:#FFC400;display:grid;place-items:center;font:700 16px Oswald;flex-shrink:0}
.ph h3{font:700 20px Oswald;text-transform:uppercase}.ph p{font-size:12px;color:#6b6250;font-weight:600}
.big{position:relative;background:#fff;border:3px solid #000;border-radius:16px;padding:34px 14px 14px;text-align:center;box-shadow:3px 3px 0 #000}
.big.on{background:#FFC400}
.big em{position:absolute;left:0;right:0;top:0;background:#1B7A3D;color:#fff;font:700 12px Oswald;letter-spacing:.06em;font-style:normal;padding:4px;border-bottom:3px solid #000;border-radius:13px 13px 0 0}
.big b{font:700 28px Oswald;display:block}.big p{font-size:13px;font-weight:600;color:#3b3000;margin-top:4px}
.rot{font:700 12px Oswald;letter-spacing:.08em;color:#6b6250;margin:16px 0 6px}
.lista{border:2.5px solid #000;border-radius:12px;overflow:hidden;background:#fff}
.row{display:flex;align-items:center;gap:10px;padding:9px 12px;border-top:2px solid #e2d9c0}.row:first-child{border-top:0}
.row .ic{font-size:20px}.row .tx{flex:1}.row b{font:700 15px Oswald;text-transform:uppercase;display:block}.row small{font-size:11.5px;color:#6b6250;font-weight:600}.row .seta{font:700 22px Oswald;color:#999}
.pe{position:sticky;bottom:0;margin-top:6px}
.btn{font:700 20px Oswald;text-align:center;border:3px solid #000;border-radius:14px;padding:14px;box-shadow:4px 4px 0 #000}
.btn.off{background:#3a3a33;color:#bdb6a0;box-shadow:none;border-color:#555}
.btn.big2{background:#1B7A3D;color:#fff;font-size:26px;margin:14px 0 12px}
.mini{display:flex;align-items:center;gap:10px;padding:10px 14px;background:#FFC400}.mini b{font:700 18px Oswald;flex:1}.mini .troca{font-size:12px;font-weight:800;text-decoration:underline}
.res{background:#fff;border:2.5px solid #000;border-radius:12px;padding:4px 12px}
.li{display:flex;justify-content:space-between;padding:7px 0;border-top:2px dashed #e2d9c0;font-size:13.5px}.li:first-child{border-top:0}.li span{color:#6b6250;font-weight:700}.li b{font-weight:800}
.aj{position:relative;border:2.5px dashed #000;border-radius:12px;padding:10px 40px 10px 12px;background:#fffaf0}.aj b{display:block;font:700 15px Oswald}.aj small{font-size:11.5px;color:#6b6250;font-weight:600}.aj span{position:absolute;right:12px;top:50%;transform:translateY(-50%);font:700 22px Oswald}
.rot2{font:700 15px Oswald;letter-spacing:.06em;color:#FFC400;margin:4px 0 8px}.bh{display:flex;align-items:center;gap:10px;background:#F4ECD6;border:3px solid #000;box-shadow:3px 3px 0 #000;border-radius:14px;padding:10px 12px;margin-bottom:10px}.bh .n{width:28px;height:28px;border-radius:99px;background:#0C0C0C;color:#FFC400;display:grid;place-items:center;font:700 15px Oswald;flex-shrink:0}.bh div{flex:1}.bh b{font:700 17px Oswald;display:block}.bh small{font-size:11.5px;color:#6b6250;font-weight:600}.bh .sv{font:700 20px Oswald}
.nota{color:#cfc7ae;font-size:12px;font-weight:600;text-align:center}
.cols{display:grid;grid-template-columns:1.15fr 1fr;gap:18px;align-items:start}
.legenda{color:#fff;font:700 15px system-ui;margin:0 0 22px;max-width:1800px;line-height:1.5}.legenda b{color:#FFC400}
</style></head><body>
<p class="legenda"><b>Proposta v2:</b> nada vem marcado de cara · Sala Rápida grande com “recomendado” · modos especiais numa lista, com a <b>Liga Draft na frente</b> · depois de escolher, o modo fica numa faixa amarela (dá pra trocar) e aparecem os blocos de sempre pra montar a sala (leilão, time, campeonato, partida, sala) — sem nada “já pronto”.</p>
<div class="wrap">${celA}${celB}${pc}</div></body></html>`

const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' })
const p = await b.newPage({ viewport: { width: 1920, height: 900 }, deviceScaleFactor: 2 })
await p.setContent(html); await p.waitForTimeout(300)
await p.screenshot({ path: OUT, fullPage: true }); await b.close()
console.log('📸', OUT)
