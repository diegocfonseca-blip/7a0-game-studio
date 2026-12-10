#!/usr/bin/env node
// ─── 🐤 MOCKUP: Tuiter v2 — jornal sobre gente + compartilhar nos stories (10/12) ───
// Diego: *"as imagens daria pra compartilhar nos stories, no TikTok… o usuário vendo coisas dele, rivalizando…
// ou só coisa da divisão dele… o que mais você poderia dar de ideia? Faz um mockup"*. Nomes de times são inventados.
// Rodar: node scripts/mockup-tuiter-v2.mjs [saida.png]
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright-core'
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const OUT = process.argv[2] ?? `${ROOT}/scripts/mockups/tuiter-v2.png`
const b64 = w => readFileSync(`${ROOT}/scripts/fonts/oswald-latin-${w}-normal.woff2`).toString('base64')
const FONTS = [500, 700].map(w => `@font-face{font-family:Oswald;src:url(data:font/woff2;base64,${b64(w)}) format('woff2');font-weight:${w}}`).join('')
const esc = (ini, c1, c2, sz = 44) => `<span class="esc" style="width:${sz}px;height:${sz}px;background:linear-gradient(135deg,${c1} 50%,${c2} 50%);font-size:${sz * .36}px">${ini}</span>`
const TUB = ['TU', '#0E3E86', '#FFC400'], LEO = ['LE', '#C2452F', '#111'], ARA = ['AR', '#1B7A3D', '#fff'], COR = ['CO', '#7C3AED', '#fff'], VOC = ['VC', '#111', '#FFC400']
const reac = (a, b, c) => `<div class="rc"><span>❤️ ${a}</span><span>😂 ${b}</span><span>🤡 ${c}</span><span class="sh">📲 Compartilhar</span></div>`

const cel1 = `<div class="cel"><div class="tag">1 · O FEED (CELULAR)</div>
 <div class="hd"><span class="pi">🐤</span><div><h1>TUITER LEGENDS</h1><p>O jornal da sua divisão</p></div></div>
 <div class="voce"><b>👤 SOBRE VOCÊ</b>
   <p>🔥 <b>Leões da Serra</b> te passou: você caiu pra <b>5º</b> na Série B.</p>
   <p>🎯 Falta <b>1 título</b> pra voltar pro G4. Ainda dá hoje.</p></div>
 <div class="tabs"><span class="on">🏟️ MINHA DIVISÃO</span><span>⚔️ MEUS RIVAIS</span><span>🌍 GERAL</span></div>
 <div class="man"><em>📰 MANCHETE DO DIA · O MARTELO</em>
   <div class="manart">${esc(...TUB, 58)}<span class="x">3 × 0</span>${esc(...LEO, 58)}</div>
   <h2>FREGUESIA!</h2><p>Terceira final seguida que o <b>Tubarões FC</b> ganha do <b>Leões da Serra</b>. Na Série B, já tem música.</p>
   ${reac(212, 88, 41)}</div>
 <div class="po"><div class="ph">🔨 <b>O Martelo</b> <i>AUTO</i></div>
   <div class="box zeb"><b>🦓 ZEBRA</b><p><b>Araras FC</b>, o lanterna, ganhou uma sala de 12. Ninguém viu chegando.</p></div>${reac(64, 120, 9)}</div>
 <div class="po"><div class="ph">🔨 <b>O Martelo</b> <i>AUTO</i></div>
   <div class="box dis"><b>🏁 BRIGA PELO ACESSO</b><div class="tab4"><span>3º Corujas · 9</span><span>4º Tubarões · 8</span><span class="me">5º VOCÊ · 8</span><span>6º Leões · 7</span></div><p>4 times em 2 pontos. Segunda sobe quem estiver no G4.</p></div>${reac(31, 4, 2)}</div>
 <div class="po galera"><div class="ph">${esc(...COR, 26)} <b>Corujas FC</b> · 2 min</div><p>Tubarões, segura esse G4 que eu tô chegando 🦉</p>${reac(18, 6, 1)}</div>
</div>`

const story = `<div class="story">
  <div class="st-top">🔨 O MARTELO <span>· 10/12</span></div>
  <div class="st-art">${esc(...TUB, 96)}<span class="stx">3 × 0</span>${esc(...LEO, 96)}</div>
  <div class="st-h">FREGUESIA!</div>
  <div class="st-p">Terceira final seguida que o <b>Tubarões FC</b> ganha do <b>Leões da Serra</b>.</div>
  <div class="st-sel">SÉRIE B · RANKING DA SEMANA</div>
  <div class="st-pe">⚽ leilaolegends.com<br><small>Monte seu time no leilão e venha pro Tuiter</small></div></div>`
const cel2 = `<div class="cel"><div class="tag">2 · TOCOU EM 📲 COMPARTILHAR</div>
  <p class="cap">O jogo monta a imagem em pé (formato de story), com a cara do O Martelo e o link do site.</p>
  ${story}
  <div class="redes"><span>📸 Instagram</span><span>🎵 TikTok</span><span>💬 WhatsApp</span><span>⬇️ Salvar</span></div></div>`

const wrap = `<div class="story roxo">
  <div class="st-top">🗓️ SUA SEMANA <span>· 01 a 07/12</span></div>
  <div class="wr">${esc(...VOC, 70)}<div><b>Seu Time FC</b><small>Série B</small></div></div>
  <div class="wgrid"><div><b>7</b><small>títulos</small></div><div><b>3º</b><small>na Série B</small></div><div><b>41</b><small>gols</small></div><div><b>⬆️</b><small>subiu!</small></div></div>
  <div class="wl">⚔️ Rival da semana: <b>Leões da Serra</b> (2 × 1 pra você)</div>
  <div class="wl">⭐ Craque da semana: <b>Romário</b> · 14 gols</div>
  <div class="wl">💸 Compra mais cara: <b>Zico</b> por 87 🪙</div>
  <div class="st-pe">⚽ leilaolegends.com</div></div>`
const cel3 = `<div class="cel"><div class="tag">3 · TODA SEGUNDA: SUA SEMANA</div>
  <p class="cap">Na virada da semana, cada um ganha o seu resumo pronto pra postar (estilo "retrospectiva").</p>${wrap}
  <div class="redes"><span>📲 Compartilhar</span></div></div>`

const html = `<!doctype html><html><head><meta charset="utf-8"><style>${FONTS}
*{box-sizing:border-box;margin:0}body{background:#F4ECD6;font-family:system-ui,sans-serif;padding:28px;width:1680px;color:#0C0C0C}
h0{display:block;font:700 15px Oswald;letter-spacing:.08em;color:#7C3AED}.tit{font:700 40px Oswald;margin:4px 0 22px}
.wrap{display:flex;gap:26px;align-items:flex-start}
.cel{position:relative;width:400px;background:#161a17;border:5px solid #0C0C0C;border-radius:30px;padding:24px 14px 16px;color:#F4ECD6}
.tag{position:absolute;top:-16px;left:16px;background:#7C3AED;color:#fff;font:700 13px Oswald;letter-spacing:.05em;padding:4px 10px;border:2.5px solid #000;border-radius:8px}
.cap{font-size:12.5px;font-weight:600;color:#cfc7ae;margin:6px 2px 12px}
.hd{display:flex;gap:10px;align-items:center;margin-bottom:10px}.pi{width:42px;height:42px;border-radius:99px;background:#FFC400;border:3px solid #000;display:grid;place-items:center;font-size:22px}
.hd h1{font:700 22px Oswald;color:#FFC400}.hd p{font-size:12px;color:#cfc7ae}
.voce{background:#2a2410;border:2.5px solid #FFC400;border-radius:12px;padding:9px 11px;margin-bottom:10px}.voce b{font:700 12px Oswald;color:#FFC400;letter-spacing:.06em}.voce p{font-size:12.5px;margin-top:4px}.voce p b{font:inherit;color:#fff;font-weight:800;letter-spacing:0}
.tabs{display:flex;gap:6px;margin-bottom:10px}.tabs span{font:700 11px Oswald;border:2px solid #F4ECD6;border-radius:99px;padding:4px 9px}.tabs .on{background:#F4ECD6;color:#000}
.esc{display:inline-grid;place-items:center;border-radius:99px;border:3px solid #000;color:#fff;font-family:Oswald;font-weight:700;text-shadow:0 1px 2px #000;flex-shrink:0;vertical-align:middle}
.man{background:#fff;color:#0C0C0C;border:3px solid #000;border-radius:16px;box-shadow:4px 4px 0 #000;overflow:hidden;margin-bottom:10px}
.man em{display:block;background:#0C0C0C;color:#FFC400;font:700 11.5px Oswald;font-style:normal;letter-spacing:.08em;padding:5px 10px}
.manart{display:flex;align-items:center;justify-content:center;gap:14px;padding:14px;background:radial-gradient(circle,#FFE38A,#FFC400)}.x{font:700 30px Oswald;white-space:nowrap}
.man h2{font:700 30px Oswald;text-align:center;margin-top:8px}.man>p{font-size:13px;text-align:center;padding:2px 14px 0}
.rc{display:flex;gap:10px;align-items:center;font-size:12px;padding:8px 12px}.rc .sh{margin-left:auto;background:#1B7A3D;color:#fff;font:700 11.5px Oswald;border:2px solid #000;border-radius:8px;padding:3px 8px}
.po{background:#fff;color:#0C0C0C;border:2.5px solid #000;border-radius:14px;margin-bottom:10px;overflow:hidden}.po .ph{font-size:12.5px;padding:8px 10px 0;display:flex;align-items:center;gap:6px}.po i{font:700 9px Oswald;font-style:normal;background:#000;color:#FFC400;border-radius:4px;padding:1px 5px}
.po.galera{background:#F4ECD6}.po.galera>p{font-size:13px;padding:4px 12px 0}
.box{margin:8px 10px 0;border:2px solid #000;border-radius:10px;padding:8px 10px}.box b{font:700 14px Oswald}.box p{font-size:12.5px;margin-top:3px}
.zeb{background:#E9F7EC}.dis{background:#FFF4CF}.tab4{display:grid;grid-template-columns:1fr 1fr;gap:4px;margin-top:6px;font-size:11.5px;font-weight:700}.tab4 span{background:#fff;border:1.5px solid #000;border-radius:6px;padding:3px 6px}.tab4 .me{background:#FFC400}
.story{width:360px;height:640px;margin:0 auto;border:4px solid #000;border-radius:18px;background:linear-gradient(170deg,#FFC400,#FFE38A 55%,#F4ECD6);color:#0C0C0C;display:flex;flex-direction:column;align-items:center;padding:26px 20px;box-shadow:5px 5px 0 #000;text-align:center}
.st-top{font:700 20px Oswald;background:#0C0C0C;color:#FFC400;padding:6px 14px;border-radius:10px}.st-top span{color:#fff;font-weight:500}
.st-art{display:flex;align-items:center;gap:10px;margin:46px 0 18px}.stx{font:700 40px Oswald;white-space:nowrap}
.st-h{font:700 62px Oswald;line-height:1}.st-p{font-size:17px;font-weight:600;margin-top:12px}
.st-sel{margin-top:22px;font:700 13px Oswald;letter-spacing:.08em;border:2.5px solid #000;border-radius:99px;padding:4px 12px;background:#fff}
.st-pe{margin-top:auto;font:700 20px Oswald}.st-pe small{display:block;font:600 11.5px system-ui}
.roxo{background:linear-gradient(170deg,#7C3AED,#B08CFF 60%,#F4ECD6)}.roxo .st-top{background:#fff;color:#7C3AED}.roxo .st-top span{color:#000}
.wr{display:flex;align-items:center;gap:12px;margin:30px 0 16px;text-align:left}.wr b{font:700 26px Oswald;display:block;color:#fff;text-shadow:2px 2px 0 #000}.wr small{font:700 14px Oswald;color:#fff}
.wgrid{display:grid;grid-template-columns:1fr 1fr;gap:8px;width:100%}.wgrid div{background:#fff;border:3px solid #000;border-radius:12px;padding:8px}.wgrid b{font:700 34px Oswald;display:block;line-height:1}.wgrid small{font-size:12px;font-weight:700}
.wl{width:100%;background:#fff;border:2.5px solid #000;border-radius:10px;padding:7px 10px;font-size:13px;margin-top:8px;text-align:left}
.redes{display:flex;gap:6px;justify-content:center;margin-top:14px;flex-wrap:wrap}.redes span{background:#F4ECD6;color:#000;font:700 13px Oswald;border:2.5px solid #000;border-radius:10px;padding:7px 10px;box-shadow:2px 2px 0 #000}
.ideias{margin-top:28px;display:grid;grid-template-columns:repeat(3,1fr);gap:16px}.id{background:#fff;border:3px solid #000;border-radius:14px;box-shadow:4px 4px 0 #000;padding:14px}.id h3{font:700 18px Oswald;margin-bottom:6px}.id p{font-size:13.5px;line-height:1.45}
</style></head><body>
<h0>MOCKUP · TUITER V2</h0><div class="tit">🐤 UM JORNAL SOBRE VOCÊ E A SUA DIVISÃO, PRONTO PRA POSTAR</div>
<div class="wrap">${cel1}${cel2}${cel3}</div>
<div class="ideias">
 <div class="id"><h3>👤 Começa por você</h3><p>No topo, só o que é seu: quem te passou, quanto falta pro G4, se o rival ganhou. A bolinha de novidade só acende quando é sobre você.</p></div>
 <div class="id"><h3>🏟️ Minha divisão é o padrão</h3><p>Abre mostrando só a sua divisão (gente do seu nível). ⚔️ Meus rivais = só os confrontos com quem você mais joga contra. 🌍 Geral pra quem quer tudo.</p></div>
 <div class="id"><h3>📰 1 manchete por dia</h3><p>A maior história do dia vira capa do O Martelo com imagem (escudos, placar, taça ou a carta da lenda). É o post que vale compartilhar.</p></div>
 <div class="id"><h3>📲 Compartilhar = imagem pronta</h3><p>O jogo monta a imagem em pé (story) com o link do site embaixo. Vale pro Instagram, TikTok e WhatsApp. Cada post vira propaganda grátis do jogo.</p></div>
 <div class="id"><h3>🦓 Histórias, não resultados</h3><p>Freguesia (3ª vitória seguida contra o mesmo), zebra (lanterna ganhando sala grande), briga pelo acesso, fim de jejum. Poucas e boas.</p></div>
 <div class="id"><h3>🗓️ Sua semana (toda segunda)</h3><p>Resumo pessoal pronto pra postar: títulos, posição, rival, craque e compra mais cara. O tipo de coisa que a galera posta sozinha.</p></div>
</div></body></html>`
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' })
const p = await b.newPage({ viewport: { width: 1680, height: 900 }, deviceScaleFactor: 2 })
await p.setContent(html); await p.waitForTimeout(300)
await p.screenshot({ path: OUT, fullPage: true }); await b.close()
console.log('📸', OUT)
