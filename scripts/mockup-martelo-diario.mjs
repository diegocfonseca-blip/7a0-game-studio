#!/usr/bin/env node
// ─── 📰 MOCKUP: a aba do Tuiter vira "O MARTELO" (jornal) — edição de segunda (10/12) ───
// Diego mostrou o "Diário da Super Liga" (PDF de outra liga) e perguntou como ficaria NA ABA, com outro nome, edição de segunda
// com quem subiu e caiu. Nomes de times inventados.  Rodar: node scripts/mockup-martelo-diario.mjs [saida.png]
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright-core'
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const OUT = process.argv[2] ?? `${ROOT}/scripts/mockups/martelo-diario.png`
const b64 = w => readFileSync(`${ROOT}/scripts/fonts/oswald-latin-${w}-normal.woff2`).toString('base64')
const FONTS = [500, 700].map(w => `@font-face{font-family:Oswald;src:url(data:font/woff2;base64,${b64(w)}) format('woff2');font-weight:${w}}`).join('')
const esc = (ini, c1, c2, sz = 34) => `<span class="esc" style="width:${sz}px;height:${sz}px;background:linear-gradient(135deg,${c1} 50%,${c2} 50%);font-size:${sz * .36}px">${ini}</span>`
const T = { TU: ['TU', '#0E3E86', '#FFC400'], LE: ['LE', '#C2452F', '#111'], AR: ['AR', '#1B7A3D', '#fff'], CO: ['CO', '#7C3AED', '#fff'], GA: ['GA', '#E8503A', '#FFC400'], PI: ['PI', '#111', '#fff'], RE: ['RE', '#0a7', '#111'], VC: ['VC', '#111', '#FFC400'] }
const abas = on => `<div class="tabs">${['CAMPEÕES', 'RANKING', 'CLÃS', '📰 O MARTELO'].map(t => `<span class="${t.includes('MARTELO') ? 'on' : ''}">${t}</span>`).join('')}</div>`
const pag = (n, at) => `<div class="pags">${['Capa', 'Sua divisão', 'Colunas', 'Mural'].map((p, i) => `<span class="${i === at ? 'on' : ''}">${i + 1} · ${p}</span>`).join('')}</div>`
const cab = `<div class="cab"><span class="lg">🔨</span><div><h1>O MARTELO</h1><small>EDIÇÃO DE SEGUNDA · 08/12 · Nº 14</small></div><span class="sh">📲</span></div>`

const cel1 = `<div class="cel"><div class="tag">1 · CAPA DA SEGUNDA</div>${abas()}${cab}${pag(0, 0)}
 <div class="capa"><em>RANKING DA SEMANA · VIRADA DE DIVISÕES</em>
  <h2>SOBE E <span>DESCE</span></h2>
  <p>Fechou a semana: 16 times subiram, 16 caíram. Na Série A, o <b>Tubarões FC</b> é o novo campeão da semana com 11 títulos.</p>
  <div class="sd"><div><b>⬆️ SUBIRAM PRA A</b><div class="row">${esc(...T.GA)}${esc(...T.PI)}${esc(...T.RE)}${esc(...T.CO)}</div></div>
   <div><b class="dn">⬇️ CAÍRAM PRA B</b><div class="row">${esc(...T.LE)}${esc(...T.AR)}${esc('BQ', '#555', '#ddd')}${esc('MO', '#E8503A', '#fff')}</div></div></div>
  <div class="num"><div><b>11</b><small>títulos do campeão</small></div><div><b>1</b><small>ponto separou o 4º do 5º na B</small></div><div><b>3</b><small>semanas seguidas do Tubarões no G4</small></div></div></div>
 <div class="voce"><b>👤 VOCÊ NESTA EDIÇÃO</b><p>Seu Time FC <b>subiu pra Série B</b> (3º na C). Página 2 →</p></div>
 <div class="nav"><span>←</span><span class="go">Próxima página →</span></div></div>`

const cel2 = `<div class="cel"><div class="tag">2 · SUA DIVISÃO</div>${abas()}${cab}${pag(1, 1)}
 <div class="pg"><em>SÉRIE B · COMO FICOU A SUA NOVA DIVISÃO</em><h3>VOCÊ CHEGOU NA B</h3>
  <table><tr><th></th><th>Clube</th><th>Semana passada</th></tr>
  ${[['1', 'LE', 'Leões da Serra', 'caiu da A ⬇️'], ['2', 'AR', 'Araras FC', 'caiu da A ⬇️'], ['3', 'TU', 'Corujas FC', '5º na B'], ['…', '', '', ''], ['17', 'VC', 'Seu Time FC', 'subiu da C ⬆️']].map(([p, k, n, s]) => `<tr class="${n.includes('Seu') ? 'me' : ''}"><td>${p}</td><td>${k ? esc(...(T[k] || T.CO), 24) : ''} ${n}</td><td>${s}</td></tr>`).join('')}</table>
  <div class="riv"><b>⚔️ SEU CONFRONTO DA SEMANA</b><p>Você e o <b>Leões da Serra</b> se cruzaram em 4 salas: 3 × 1 pra você. Ele caiu, você subiu.</p></div></div>
 <div class="pg col"><em>COLUNAS</em>
  <div class="cl">${esc('ZM', '#7C3AED', '#7C3AED', 30)}<div><b>Zé Martelada · editor</b><p>Semana de faxina: quatro gigantes da A desceram. Quem dormiu, acordou na B.</p></div></div>
  <div class="cl">${esc('SC', '#111', '#111', 30)}<div><b>Seu Contrário · o do contra</b><p>Discordo da festa: o Tubarões ganhou 11, mas 7 foram contra bots. 🤷</p></div></div>
  <div class="cl tor">${esc('DC', '#E8503A', '#E8503A', 30)}<div><b>Dona Cida da arquibancada</b><p>"Subimos! Agora é Série B, mãe."</p></div></div></div>
 <div class="nav"><span>← Capa</span><span class="go">Mural →</span></div></div>`

const html = `<!doctype html><html><head><meta charset="utf-8"><style>${FONTS}
*{box-sizing:border-box;margin:0}body{background:#F4ECD6;font-family:system-ui,sans-serif;padding:28px;width:1500px;color:#0C0C0C}
.k{font:700 15px Oswald;letter-spacing:.08em;color:#7C3AED}.tit{font:700 38px Oswald;margin:4px 0 22px}
.wrap{display:flex;gap:26px;align-items:flex-start}
.cel{position:relative;width:410px;background:#14120c;border:5px solid #0C0C0C;border-radius:30px;padding:22px 14px 16px;color:#F4ECD6}
.tag{position:absolute;top:-16px;left:16px;background:#7C3AED;color:#fff;font:700 13px Oswald;padding:4px 10px;border:2.5px solid #000;border-radius:8px}
.tabs{display:flex;gap:4px;border-bottom:2px solid #444;padding-bottom:8px;margin-bottom:10px}.tabs span{font:700 11.5px Oswald;color:#aaa;padding:5px 7px}.tabs .on{background:#FFC400;color:#000;border:2px solid #000;border-radius:8px}
.cab{display:flex;align-items:center;gap:10px;border-bottom:3px double #FFC400;padding-bottom:8px}.lg{width:40px;height:40px;border-radius:99px;background:#FFC400;display:grid;place-items:center;font-size:22px;border:3px solid #000}
.cab h1{font:700 28px Oswald;line-height:1}.cab small{font:700 10.5px Oswald;color:#FFC400;letter-spacing:.08em}.cab .sh{margin-left:auto;background:#1B7A3D;border:2px solid #000;border-radius:8px;padding:4px 7px}
.pags{display:flex;gap:4px;margin:8px 0 10px}.pags span{flex:1;text-align:center;font:700 10px Oswald;color:#999;border-bottom:3px solid #444;padding-bottom:3px}.pags .on{color:#FFC400;border-color:#FFC400}
.capa em,.pg em{display:block;font:700 11px Oswald;font-style:normal;color:#FFC400;letter-spacing:.08em}
.capa h2{font:700 54px Oswald;line-height:.95;margin:4px 0 6px}.capa h2 span{color:#FFC400}.capa>p{font-size:13.5px;line-height:1.45;color:#e8e0c8}.capa b,.pg b{color:#fff}
.sd{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:12px 0}.sd>div{background:#1e1b12;border:1.5px solid #4a4330;border-radius:10px;padding:8px}.sd b{font:700 11px Oswald;color:#5fd38a}.sd b.dn{color:#ff7a66}.row{display:flex;gap:4px;margin-top:6px}
.esc{display:inline-grid;place-items:center;border-radius:99px;border:2.5px solid #000;color:#fff;font-family:Oswald;font-weight:700;text-shadow:0 1px 2px #000;vertical-align:middle;flex-shrink:0}
.num{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}.num div{background:#1e1b12;border:1.5px solid #4a4330;border-radius:10px;padding:7px}.num b{font:700 30px Oswald;color:#FFC400;display:block;line-height:1}.num small{font-size:10.5px;color:#cfc7ae}
.voce{background:#2a2410;border:2.5px solid #FFC400;border-radius:12px;padding:8px 10px;margin-top:10px}.voce b{font:700 12px Oswald;color:#FFC400}.voce p{font-size:13px;margin-top:3px}.voce p b{color:#fff;font:inherit;font-weight:800}
.nav{display:flex;justify-content:space-between;align-items:center;margin-top:12px;font:700 14px Oswald;color:#aaa}.nav .go{background:#FFC400;color:#000;border:2.5px solid #000;border-radius:10px;padding:8px 14px;box-shadow:3px 3px 0 #000}
.pg{background:#F4ECD6;color:#0C0C0C;border:3px solid #000;border-radius:14px;padding:10px 12px;margin-bottom:10px}.pg b{color:#0C0C0C}.pg em{color:#7C3AED}.pg h3{font:700 28px Oswald;margin:2px 0 8px}
table{width:100%;border-collapse:collapse;font-size:12.5px}th{font:700 10.5px Oswald;text-align:left;color:#6b6250;padding:3px}td{padding:5px 3px;border-top:1px solid #d8cfb4}tr.me td{background:#FFC400;font-weight:800}
.riv{margin-top:10px;background:#fff;border:2px solid #000;border-radius:10px;padding:8px}.riv b{font:700 12.5px Oswald}.riv p{font-size:12.5px;margin-top:2px}
.cl{display:flex;gap:8px;align-items:flex-start;padding:7px 0;border-top:1px dashed #b9ae8f}.cl:first-of-type{border-top:0}.cl b{font:700 13px Oswald}.cl p{font-size:12.5px}.tor p{font-style:italic}
.ideias{margin-top:26px;display:grid;grid-template-columns:repeat(3,1fr);gap:14px}.id{background:#fff;border:3px solid #000;border-radius:14px;box-shadow:4px 4px 0 #000;padding:13px}.id h3{font:700 17px Oswald;margin-bottom:5px}.id p{font-size:13.5px;line-height:1.45}
.side{width:560px}
</style></head><body>
<div class="k">MOCKUP · A ABA VIRA JORNAL</div><div class="tit">📰 "TUITER" VIRA <u>O MARTELO</u>: UM JORNAL COM EDIÇÃO TODA SEGUNDA</div>
<div class="wrap">${cel1}${cel2}
<div class="side"><div class="ideias" style="grid-template-columns:1fr;margin-top:0">
 <div class="id"><h3>🔨 Nome: O MARTELO</h3><p>O jogo já tem o jornal O Martelo (o fim da liga, a Champions). A aba vira a casa dele. "Tuiter" some, ninguém confunde com rede social.</p></div>
 <div class="id"><h3>🗓️ Edição de segunda</h3><p>Sai junto com a virada das divisões: <b>Capa</b> (quem subiu, quem caiu, o campeão da semana) · <b>Sua divisão</b> (como ficou a sua tabela e o seu confronto da semana) · <b>Colunas</b> (os colunistas fictícios e a torcida) · <b>Mural</b> (os posts da galera, como hoje).</p></div>
 <div class="id"><h3>📰 No resto da semana</h3><p>Uma manchete por dia (a maior história) no topo; embaixo, o Mural. A edição da segunda fica guardada pra reler (Nº 13, Nº 12…).</p></div>
 <div class="id"><h3>📲 Toda página vira story</h3><p>O botão verde monta a página em pé, com leilaolegends.com embaixo. Quem subiu de divisão vai querer postar.</p></div>
 <div class="id"><h3>💡 Meu conselho</h3><p>Começar pela <b>edição de segunda</b> (só a capa + sua divisão), sem mexer no resto. É o que tem história certa toda semana e dá vontade de compartilhar. Colunas e edição de fim de temporada da Liga da Turma vêm depois.</p></div>
</div></div></div></body></html>`
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' })
const p = await b.newPage({ viewport: { width: 1500, height: 900 }, deviceScaleFactor: 2 })
await p.setContent(html); await p.waitForTimeout(300)
await p.screenshot({ path: OUT, fullPage: true }); await b.close()
console.log('📸', OUT)
