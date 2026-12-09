#!/usr/bin/env node
// ─── 🧭 MOCKUP: criar sala PASSO A PASSO (09/12) ─────────────────────────────
// Diego: *"E se for passo a passo… a cada passo uma decisão"*. 1 tela = 1 decisão, barra de progresso em cima,
// ← Voltar / Próximo → embaixo; o último passo tem o CRIAR SALA. As opções são as MESMAS de hoje.
// Rodar: node scripts/mockup-criar-sala-passos.mjs [saida.png]
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright-core'
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const OUT = process.argv[2] ?? `${ROOT}/scripts/mockups/criar-sala-passos.png`
const b64 = w => readFileSync(`${ROOT}/scripts/fonts/oswald-latin-${w}-normal.woff2`).toString('base64')
const FONTS = [500, 700].map(w => `@font-face{font-family:Oswald;src:url(data:font/woff2;base64,${b64(w)}) format('woff2');font-weight:${w}}`).join('')

const PASSOS = ['Jogo', 'Leilão', 'Time', 'Campeonato', 'Partida', 'Sala']
const barra = at => `<div class="bar">${PASSOS.map((p, i) => `<div class="st${i < at ? ' feito' : i === at ? ' agora' : ''}"><i></i><span>${i < at ? '<em class="ck">✔</em>' : i + 1}</span><small>${p}</small></div>`).join('')}</div>`
const op = (t, sub, on, extra = '') => `<div class="op${on ? ' on' : ''}"><b>${t}</b>${sub ? `<small>${sub}</small>` : ''}${extra}</div>`
const ops = (lista, cols = 2) => `<div class="ops c${cols}">${lista.join('')}</div>`
const pe = (proximo, ok = true, criar = false) => `<div class="pe"><span class="volta">← Voltar</span><span class="prox${criar ? ' criar' : ''}${ok ? '' : ' off'}">${proximo}</span></div>`
const tela = (tag, at, titulo, pergunta, corpo, rodape) => `<div class="cel"><div class="tag">${tag}</div><div class="top"><h1>CRIAR SALA</h1></div>${barra(at)}
  <section><p class="q">PASSO ${at + 1} DE 6</p><h2>${titulo}</h2><p class="sub">${pergunta}</p>${corpo}</section>${rodape}</div>`

const OUTROS = [['📋', 'Liga Draft', 'Leilão na 1ª temporada, draft depois.', '⭐'], ['🏆', 'Liga da Turma', 'A liga dos amigos que não acaba.', '⭐'], ['👑', 'Kings League', '7 contra 7, com as regras da Kings.', ''], ['🌴', 'Vice City', 'Pregão com cartas de golpe.', ''], ['🃏', 'Bafo', 'Suas cartas de campeão valendo.', '']]
const t1 = tela('PASSO 1', 0, '🎮 O jogo', 'O que vocês vão jogar hoje?', `
  <div class="big"><em>👍 RECOMENDADO PRA COMEÇAR</em><b>⚡ SALA RÁPIDA</b><p>Leilão + campeonato numa noite só.</p></div>
  <p class="rot">OU UM MODO ESPECIAL</p><div class="lista">${OUTROS.map(([i, n, f, s]) => `<div class="row"><span class="ic">${i}</span><span class="tx"><b>${s ? s + ' ' : ''}${n}</b><small>${f}</small></span><span class="seta">›</span></div>`).join('')}</div>`,
  pe('👆 Escolha um jogo', false))
const t2 = tela('PASSO 2', 1, '🔨 O leilão', 'Como vocês vão comprar os jogadores?', `
  <p class="rot">JEITO DO LANCE</p>${ops([op('✉️ Envelope cego', 'Lance escondido, o maior leva.', true), op('🔨 Pregão aberto', 'Todo mundo vê, martelo em 5s.'), op('🐊 Tocaia', 'O preço cai até alguém pegar.'), op('⚡ Envelope único', 'Todas as posições de uma vez.')])}
  <p class="rot">O QUE VAI A LEILÃO</p>${ops([op('🃏 Jogador', '', true), op('🧱 Clubes'), op('🏳️ Seleções'), op('📜 Currículo')])}`,
  pe('Próximo →'))
const t4 = tela('PASSO 4', 3, '🏆 O campeonato', 'O que vem depois das 38 rodadas?', `
  <div class="dest"><em>🔥 O MAIS ESCOLHIDO · CONVOCANDO</em><p class="dsub">Depois da liga, cada um assume um clube de verdade e convoca o time.</p>
  ${ops([op('⭐ Liga + Champions', '', true), op('🌎 Liga + Libertadores'), op('🌍 Liga + Super Mundial'), op('🌐 Liga + Copa do Mundo'), op('🗺️ Liga + Regional')])}</div>
  <p class="rot">⚽ COM O SEU TIME</p>${ops([op('📊 Só a liga'), op('🏆 Liga + Copa dos 8'), op('⭐ Só Champions'), op('⚡ Relâmpago')]).replace(/"op"/g,'"op pq"')}
  <p class="rot">🎲 COMO CADA UM PEGA O CLUBE</p>${ops([op('🏆 Pelo ranking'), op('🎲 Sorteio ao vivo', '', true)])}`,
  pe('Próximo →'))
const t6 = tela('ÚLTIMO PASSO', 5, '🚪 A sala', 'Quem entra e como fica?', `
  <p class="rot">NOME</p><div class="inp">Sala do Diego</div>
  <p class="rot">ENTRADA</p>${ops([op('🔓 Aberta', '', true), op('🔒 Com senha')])}
  <p class="rot">CHAT</p>${ops([op('💬 Ligado', '', true), op('🔕 Desligado')])}
  <div class="res"><p class="rot" style="margin:0 0 4px">📋 SUA SALA</p>⚡ Sala Rápida · ✉️ Envelope · 🃏 Brasil 4-3-3 · ⭐ Liga + Champions · 🎲 sorteio · ⚡ Auto</div>`,
  pe('🔨 CRIAR SALA', true, true))

const html = `<!doctype html><html><head><meta charset="utf-8"><style>${FONTS}
*{box-sizing:border-box;margin:0}body{background:#0b120e;font-family:system-ui,sans-serif;padding:24px;width:1740px;color:#0C0C0C}
.wrap{display:flex;gap:22px;align-items:flex-start}
.cel{position:relative;width:400px;background:#11201a;border:3px solid #333;border-radius:26px;padding:22px 14px 16px}
.tag{position:absolute;top:-14px;left:16px;background:#7C3AED;color:#fff;font:700 13px Oswald;letter-spacing:.06em;padding:4px 10px;border:2.5px solid #000;border-radius:8px}
.top h1{font:700 26px Oswald;color:#FFC400}
.bar{display:flex;margin:10px 0 14px}.st{flex:1;position:relative;text-align:center}.st i{position:absolute;top:13px;left:-50%;right:50%;height:4px;background:#444}.st:first-child i{display:none}
.st span{position:relative;display:inline-grid;place-items:center;width:28px;height:28px;border-radius:99px;background:#2a332e;color:#999;border:2.5px solid #555;font:700 13px Oswald}
.st small{display:block;font:500 10.5px Oswald;color:#8a8a80;margin-top:3px;letter-spacing:.03em}
.st.feito span{background:#1B7A3D;color:#fff;border-color:#000}.st.feito i,.st.agora i{background:#1B7A3D}
.ck{font:700 14px system-ui;font-style:normal}.st.agora span{background:#FFC400;color:#000;border-color:#000}.st.agora small{color:#FFC400}
section{background:#F4ECD6;border:3px solid #000;box-shadow:4px 4px 0 #000;border-radius:18px;padding:14px;margin-bottom:14px;min-height:560px}
.q{font:700 11.5px Oswald;letter-spacing:.1em;color:#7C3AED}h2{font:700 26px Oswald;text-transform:uppercase;line-height:1.1}.sub{font-size:13px;color:#6b6250;font-weight:700;margin:2px 0 6px}
.rot{font:700 12px Oswald;letter-spacing:.08em;color:#6b6250;margin:12px 0 6px}
.ops{display:grid;gap:7px}.ops.c2{grid-template-columns:1fr 1fr}
.op{background:#fff;border:2.5px solid #000;border-radius:11px;padding:9px 8px;text-align:center}.op.on{background:#FFC400;box-shadow:2px 2px 0 #000}
.op b{font:700 14px Oswald;text-transform:uppercase;display:block}.op small{font-size:10.5px;color:#6b6250;font-weight:600;display:block;margin-top:2px;line-height:1.2}
.big{position:relative;background:#fff;border:3px solid #000;border-radius:16px;padding:32px 12px 12px;text-align:center;box-shadow:3px 3px 0 #000;margin-top:8px}
.big em{position:absolute;left:0;right:0;top:0;background:#1B7A3D;color:#fff;font:700 11.5px Oswald;letter-spacing:.06em;font-style:normal;padding:4px;border-bottom:3px solid #000;border-radius:13px 13px 0 0}
.big b{font:700 26px Oswald;display:block}.big p{font-size:12.5px;font-weight:600;color:#3b3000}
.lista{border:2.5px solid #000;border-radius:12px;overflow:hidden;background:#fff}.row{display:flex;align-items:center;gap:9px;padding:8px 11px;border-top:2px solid #e2d9c0}.row:first-child{border-top:0}
.row .ic{font-size:18px}.row .tx{flex:1}.row b{font:700 14px Oswald;text-transform:uppercase;display:block}.row small{font-size:11px;color:#6b6250;font-weight:600}.row .seta{font:700 20px Oswald;color:#999}
.dest{position:relative;margin-top:10px;background:#fff7d6;border:3px solid #000;border-radius:14px;padding:30px 9px 10px;box-shadow:3px 3px 0 #000}.dest em{position:absolute;left:0;right:0;top:0;background:#C2452F;color:#fff;font:700 12px Oswald;letter-spacing:.06em;font-style:normal;text-align:center;padding:4px;border-bottom:3px solid #000;border-radius:11px 11px 0 0}.dsub{font-size:11.5px;font-weight:700;color:#6b6250;margin:0 2px 8px}.dest .op{padding:12px 8px}.dest .op b{font-size:15px}.op.pq{padding:6px}.op.pq b{font-size:12px}
.inp{background:#fff;border:2.5px solid #000;border-radius:11px;padding:10px;font-weight:700}
.res{margin-top:14px;background:#fff;border:2.5px dashed #000;border-radius:12px;padding:10px;font-size:12px;font-weight:700;line-height:1.5}
.pe{display:flex;gap:10px;align-items:center}.volta{font:700 15px Oswald;color:#cfc7ae;padding:12px 6px}
.prox{flex:1;text-align:center;font:700 20px Oswald;background:#FFC400;border:3px solid #000;border-radius:14px;padding:12px;box-shadow:4px 4px 0 #000}
.prox.off{background:#3a3a33;color:#bdb6a0;box-shadow:none;border-color:#555}.prox.criar{background:#1B7A3D;color:#fff;font-size:22px}
.legenda{color:#fff;font:700 15px system-ui;margin:0 0 24px;line-height:1.5}.legenda b{color:#FFC400}
</style></head><body>
<p class="legenda"><b>Passo a passo:</b> uma decisão por tela · a barra em cima mostra onde a pessoa está (Jogo → Leilão → Time → Campeonato → Partida → Sala) · <b>Próximo →</b> embaixo, <b>← Voltar</b> do lado · cada passo já vem com o padrão marcado, então quem não quer pensar só vai apertando Próximo · no último passo aparece o resumo e o <b>CRIAR SALA</b>. Os passos 3 (Time) e 5 (Partida) seguem o mesmo molde. No computador é igual, centralizado.</p>
<div class="wrap">${t1}${t2}${t4}${t6}</div></body></html>`
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' })
const p = await b.newPage({ viewport: { width: 1740, height: 900 }, deviceScaleFactor: 2 })
await p.setContent(html); await p.waitForTimeout(300)
await p.screenshot({ path: OUT, fullPage: true }); await b.close()
console.log('📸', OUT)
