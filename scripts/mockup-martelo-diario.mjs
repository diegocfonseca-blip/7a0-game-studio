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
const abas = () => `<div class="tabs">${['CAMPEÕES', 'RANKING', 'CLÃS', '📰 O MARTELO'].map(t => `<span class="${t.includes('MARTELO') ? 'on' : ''}">${t}</span>`).join('')}</div>`
const PAGS = ['Capa', 'Sua divisão', 'Colunas', 'Tuiter']
const pag = at => `<div class="pags">${PAGS.map((p, i) => `<span class="${i === at ? 'on' : ''}">${p}</span>`).join('')}</div>`
const cab = `<div class="cab"><span class="lg">🔨</span><div><h1>O MARTELO</h1><small>EDIÇÃO DE SEGUNDA · 08/12 · Nº 14</small></div><span class="sh">📲</span></div>`
const nav = at => `<div class="nav"><span>${at ? '← ' + PAGS[at - 1] : ''}</span>${at < 3 ? `<span class="go">${PAGS[at + 1]} →</span>` : ''}</div>`
const tela = (at, corpo) => `<div class="cel"><div class="tag">PÁGINA ${at + 1} · ${PAGS[at].toUpperCase()}</div>${abas()}${cab}${pag(at)}${corpo}${nav(at)}</div>`

const capa = tela(0, `<div class="capa"><em>RANKING DA SEMANA · VIRADA DE DIVISÕES</em>
  <h2>SOBE E <span>DESCE</span></h2>
  <p>Fechou a semana: 16 times subiram, 16 caíram. Na Série A, o <b>Tubarões FC</b> é o campeão da semana com 11 títulos.</p>
  <div class="sd"><div><b>⬆️ SUBIRAM PRA A</b><div class="row">${esc(...T.GA)}${esc(...T.PI)}${esc(...T.RE)}${esc(...T.CO)}</div></div>
   <div><b class="dn">⬇️ CAÍRAM PRA B</b><div class="row">${esc(...T.LE)}${esc(...T.AR)}${esc('BQ', '#555', '#ddd')}${esc('MO', '#E8503A', '#fff')}</div></div></div>
  <div class="num"><div><b>11</b><small>títulos do campeão</small></div><div><b>1</b><small>ponto separou o 4º do 5º na B</small></div><div><b>3</b><small>semanas seguidas do Tubarões no G4</small></div></div>
  <div class="sv"><em>👤 SUA SEMANA</em>
  <div class="wr">${esc(...T.VC, 46)}<div><b>Seu Time FC</b><small>subiu pra Série B ⬆️</small></div></div>
  <div class="num n4"><div><b>7</b><small>títulos</small></div><div><b>3º</b><small>na Série C</small></div><div><b>41</b><small>gols</small></div><div><b>12</b><small>salas</small></div></div>
  <div class="ln">⭐ Craque: <b>Romário</b> · 14 gols &nbsp;·&nbsp; 💸 <b>Zico</b> por 87 🪙</div></div></div>`)

const divisao = tela(1, `<div class="cr"><em>SÉRIE B · COMO FICOU A SUA NOVA DIVISÃO</em><h3>VOCÊ CHEGOU NA B</h3>
  <div class="tb"><div class="th"><span></span><span>Clube</span><span>Semana passada</span></div>${[['1', 'LE', 'Leões da Serra', 'caiu da A ⬇️'], ['2', 'AR', 'Araras FC', 'caiu da A ⬇️'], ['3', 'CO', 'Corujas FC', '5º na B'], ['4', 'GA', 'Galos do Norte', '6º na B'], ['…', '', '', ''], ['17', 'VC', 'Seu Time FC', 'subiu da C ⬆️']].map(([p, k, n, st]) => `<div class="${n.includes('Seu') ? 'me' : ''}"><span>${p}</span><span>${k ? esc(...T[k], 22) : ''} ${n}</span><span>${st}</span></div>`).join('')}</div>
  <div class="cf"><b>⚔️ SEU CONFRONTO DA SEMANA</b><p>Você e o <b>Leões da Serra</b> se cruzaram em 4 salas: 3 × 1 pra você. Ele caiu, você subiu.</p></div>
  <div class="cf"><b>🎯 PRA SUBIR DE NOVO</b><p>Ficar no G4 da B até domingo.</p></div></div>`)

const colunas = tela(2, `<div class="capa"><em>OPINIÃO · OS COLUNISTAS DO MARTELO</em><h2>COLU<span>NAS</span></h2>
  <div class="cl">${esc('ZM', '#7C3AED', '#7C3AED', 34)}<div><b>Zé Martelada · editor</b><p>Semana de faxina: quatro gigantes da A desceram. Quem dormiu, acordou na B.</p></div></div>
  <div class="cl">${esc('SC', '#333', '#333', 34)}<div><b>Seu Contrário · o do contra</b><p>Discordo da festa: o Tubarões ganhou 11, mas 7 foram em sala com bot. 🤷</p></div></div>
  <div class="cl">${esc('VR', '#1B7A3D', '#1B7A3D', 34)}<div><b>Vovô do Rádio · memória</b><p>Na minha época o Leões não caía. Três semanas no G4 e agora isso.</p></div></div>
  <div class="cl tor">${esc('DC', '#E8503A', '#E8503A', 34)}<div><b>Dona Cida · arquibancada</b><p>"Subimos! Agora é Série B, mãe."</p></div></div></div>`)

const mural = tela(3, `<div class="capa"><em>A GALERA · O QUE ESTÃO DIZENDO</em><h2>TUI<span>TER</span></h2>
  <div class="tw"><input placeholder="Escreva no Tuiter (até 120 letras)"><span>POSTAR</span></div>
  <div class="mp">${esc(...T.CO, 30)}<div><b>Corujas FC</b> · 2 min<p>Tubarões, segura esse G4 que eu tô chegando 🦉</p><small>❤️ 18 · 😂 6 · 🤡 1</small></div></div>
  <div class="mp">${esc(...T.LE, 30)}<div><b>Leões da Serra</b> · 9 min<p>Caímos, mas volto na outra segunda. Anotem.</p><small>❤️ 4 · 😂 31 · 🤡 12</small></div></div>
  <div class="mp">${esc(...T.TU, 30)}<div><b>Tubarões FC</b> · 20 min<p>11 títulos. Alguém aí quer revanche?</p><small>❤️ 40 · 😂 3 · 🤡 9</small></div></div></div>`)

const STORY = (titulo, corpo) => `<div class="story"><div class="cab"><span class="lg">🔨</span><div><h1>O MARTELO</h1><small>EDIÇÃO DE SEGUNDA · 08/12</small></div></div>${titulo}${corpo}<div class="pe">⚽ leilaolegends.com</div></div>`
const stories = `<div class="sto"><p class="cap2">📲 O BOTÃO VERDE MONTA A <b>MESMA</b> PÁGINA EM PÉ, PRA STORY (Instagram, TikTok, WhatsApp):</p><div class="srow">
 ${STORY('<h2>SOBE E <span>DESCE</span></h2>', `<div class="sd"><div><b>⬆️ SUBIRAM PRA A</b><div class="row">${esc(...T.GA)}${esc(...T.PI)}${esc(...T.RE)}${esc(...T.CO)}</div></div><div><b class="dn">⬇️ CAÍRAM PRA B</b><div class="row">${esc(...T.LE)}${esc(...T.AR)}${esc('BQ', '#555', '#ddd')}${esc('MO', '#E8503A', '#fff')}</div></div></div>`)}
 ${STORY('<h2>SUA <span>SEMANA</span></h2>', `<div class="wr">${esc(...T.VC, 54)}<div><b>Seu Time FC</b><small>subiu pra Série B ⬆️</small></div></div><div class="num n4"><div><b>7</b><small>títulos</small></div><div><b>3º</b><small>na Série C</small></div><div><b>41</b><small>gols</small></div><div><b>12</b><small>salas</small></div></div>`)}
</div></div>`
const html = `<!doctype html><html><head><meta charset="utf-8"><style>${FONTS}
*{box-sizing:border-box;margin:0}body{background:#F4ECD6;font-family:system-ui,sans-serif;padding:28px;width:1820px;color:#0C0C0C}
.k{font:700 15px Oswald;letter-spacing:.08em;color:#7C3AED}.tit{font:700 38px Oswald;margin:4px 0 22px}
.wrap{display:flex;gap:26px;align-items:flex-start}
.cel{position:relative;width:410px;min-height:790px;display:flex;flex-direction:column;background:#14120c;border:5px solid #0C0C0C;border-radius:30px;padding:22px 14px 16px;color:#F4ECD6}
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
.nav{margin-top:auto!important;display:flex;justify-content:space-between;align-items:center;margin-top:12px;font:700 14px Oswald;color:#aaa}.nav .go{background:#FFC400;color:#000;border:2.5px solid #000;border-radius:10px;padding:8px 14px;box-shadow:3px 3px 0 #000}
.pg{background:#F4ECD6;color:#0C0C0C;border:3px solid #000;border-radius:14px;padding:10px 12px;margin-bottom:10px}.pg b{color:#0C0C0C}.pg em{color:#7C3AED}.pg h3{font:700 28px Oswald;margin:2px 0 8px}
table{width:100%;border-collapse:collapse;font-size:12.5px}th{font:700 10.5px Oswald;text-align:left;color:#6b6250;padding:3px}td{padding:5px 3px;border-top:1px solid #d8cfb4}tr.me td{background:#FFC400;font-weight:800}
.riv{margin-top:10px;background:#fff;border:2px solid #000;border-radius:10px;padding:8px}.riv b{font:700 12.5px Oswald}.riv p{font-size:12.5px;margin-top:2px}
.cl{display:flex;gap:8px;align-items:flex-start;padding:7px 0;border-top:1px dashed #b9ae8f}.cl:first-of-type{border-top:0}.cl b{font:700 13px Oswald}.cl p{font-size:12.5px}.tor p{font-style:italic}
.ideias{margin-top:26px;display:grid;grid-template-columns:repeat(3,1fr);gap:14px}.id{background:#fff;border:3px solid #000;border-radius:14px;box-shadow:4px 4px 0 #000;padding:13px}.id h3{font:700 17px Oswald;margin-bottom:5px}.id p{font-size:13.5px;line-height:1.45}
.side{width:560px}
.wr{display:flex;align-items:center;gap:12px;margin:10px 0}.wr b{font:700 22px Oswald;display:block;color:#fff}.wr small{font:700 13px Oswald;color:#5fd38a}
.n4{grid-template-columns:repeat(4,1fr)}.ln{background:#1e1b12;border:1.5px solid #4a4330;border-radius:10px;padding:8px 10px;font-size:13px;margin-top:7px}
.tb{margin-top:6px}.tb div{display:grid;grid-template-columns:28px 1fr auto;gap:6px;align-items:center;font-size:13px;padding:6px 4px;border-bottom:1px solid #3a3426}.tb .me{background:#FFC400;color:#000;font-weight:800;border-radius:8px}
.capa .cl{border-top:1px dashed #4a4330}.capa .cl b{color:#FFC400}.capa .cl p{color:#e8e0c8}
.tw{display:flex;gap:6px;margin:8px 0}.tw input{flex:1;border:2px solid #000;border-radius:8px;padding:8px;font-size:12px}.tw span{background:#1B7A3D;color:#fff;font:700 13px Oswald;border:2px solid #000;border-radius:8px;padding:8px 10px}
.mp{display:flex;gap:8px;background:#F4ECD6;color:#0C0C0C;border:2px solid #000;border-radius:12px;padding:8px;margin-top:7px}.mp b{font:700 13px Oswald;color:#000}.mp p{font-size:13px}.mp small{font-size:11.5px}
.sto{margin-top:26px}
.sv{margin-top:12px;border-top:2px solid #FFC400;padding-top:8px}.sv>em{font:700 13px Oswald;color:#FFC400;font-style:normal}
.cr{background:#F4ECD6;color:#0C0C0C;border:3px solid #000;border-radius:14px;padding:12px;margin-top:8px;box-shadow:3px 3px 0 #000}.cr>em{font:700 12px Oswald;color:#7C3AED;font-style:normal}.cr h3{font:700 30px Oswald;margin:4px 0 6px}
.cr .tb div{border-bottom:1px solid #d8ccab;color:#0C0C0C}.cr .tb .th{font:700 11px Oswald;color:#666}.cr .tb .me{background:#FFC400}
.cf{background:#fff;border:2.5px solid #000;border-radius:10px;padding:8px 10px;margin-top:8px;font-size:13px}.cf b{font:700 13px Oswald}.cap2{font:700 15px Oswald;margin-bottom:10px}.srow{display:flex;gap:20px}
.story{width:330px;height:586px;background:#14120c;color:#F4ECD6;border:4px solid #000;border-radius:18px;padding:18px;display:flex;flex-direction:column;box-shadow:5px 5px 0 #000}.story .sd{grid-template-columns:1fr}.story h2{font:700 58px Oswald;line-height:.95;margin:20px 0 14px}.story h2 span{color:#FFC400}.story .pe{margin-top:auto;font:700 18px Oswald;text-align:center;color:#FFC400}
</style></head><body>
<div class="k">MOCKUP · A ABA VIRA JORNAL</div><div class="tit">📰 "TUITER" VIRA <u>O MARTELO</u>: UM JORNAL COM EDIÇÃO TODA SEGUNDA</div>
<div class="wrap">${capa}${divisao}${colunas}${mural}</div>${stories}
</body></html>`
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' })
const p = await b.newPage({ viewport: { width: 1820, height: 900 }, deviceScaleFactor: 2 })
await p.setContent(html); await p.waitForTimeout(300)
await p.screenshot({ path: OUT, fullPage: true }); await b.close()
console.log('📸', OUT)
