// 📱 STORY das novidades do Vice City (03/12, Diego: "me mande postagem de stories C todos novidades do modo gta").
// 1080×1920, a cara neon do Vice City. Clubes do desenho são inventados (nunca nome de usuário real no post).
//   node scripts/mockup-story-vice-cenas.mjs → scripts/posts/story-vice-city-novidades.png
import { readFileSync } from 'node:fs'
import { chromium } from 'playwright-core'
const b64 = w => readFileSync(`scripts/fonts/oswald-latin-${w}-normal.woff2`).toString('base64')
const FONTES = [500, 700].map(w => `@font-face{font-family:Oswald;src:url(data:font/woff2;base64,${b64(w)}) format('woff2');font-weight:${w}}`).join('')
const INK = '#0C0C0C', NEON = '#ff4fd8', CIANO = '#4ff3ff', OURO = '#ffd24d'
const esc = (sigla, cor, nome, extra = '') => `<div class="sl ${extra}"><div class="es" style="background:${cor}">${sigla}</div><b>${nome}</b></div>`
const carta = (e, n, f) => `<div class="ct"><div class="ce">${e}</div><div><b>${n}</b><span>${f}</span></div></div>`
const html = `<!doctype html><meta charset="utf-8"><style>${FONTES}
*{box-sizing:border-box;margin:0}body{width:1080px;height:1920px;overflow:hidden;font-family:Oswald,sans-serif;color:#fff;padding:46px 58px;display:flex;flex-direction:column;
background:radial-gradient(ellipse at 50% 0%,#ff7ac855 0%,transparent 45%),linear-gradient(170deg,#1b0b3a 0%,#5b1a6e 55%,#2a0e3e 100%)}
.sel{align-self:flex-start;background:${INK};color:${CIANO};font-weight:700;font-size:30px;letter-spacing:4px;padding:10px 24px;border-radius:14px;border:3px solid ${NEON};box-shadow:0 0 22px ${NEON}aa,7px 7px 0 #000;text-shadow:0 0 10px ${CIANO}}
h1{font-size:90px;font-weight:700;text-transform:uppercase;line-height:.9;margin:20px 0 8px;letter-spacing:-1px;text-shadow:5px 5px 0 #000}h1 b{color:${OURO};text-shadow:0 0 24px ${OURO}aa,5px 5px 0 #000}
.lead{font-size:29px;font-weight:500;line-height:1.3;color:#f0dcff;margin-bottom:18px}.lead b{color:#fff;font-weight:700}
.box{background:rgba(10,0,25,.72);border:5px solid ${NEON};border-radius:26px;box-shadow:0 0 26px ${NEON}88,8px 8px 0 #000;padding:16px 24px;margin-bottom:18px}
.h{font-size:31px;font-weight:700;text-transform:uppercase;color:${CIANO};letter-spacing:2px;margin-bottom:10px;text-shadow:0 0 12px ${CIANO}}
.topo{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;position:relative}
.sl{background:#14062a;border:4px solid ${NEON};border-radius:18px;padding:12px 6px 10px;text-align:center;box-shadow:5px 5px 0 #000}
.sl.eu{border-color:${OURO}}.sl.alvo{box-shadow:0 0 26px 8px #ff2b2b,5px 5px 0 #000}
.es{width:62px;height:62px;margin:0 auto;border-radius:50%;border:4px solid ${INK};display:grid;place-items:center;font-weight:700;font-size:28px;box-shadow:3px 3px 0 #000}
.sl b{display:block;font-size:22px;margin-top:6px;text-transform:uppercase;white-space:nowrap}
.car{position:absolute;font-size:64px;left:50%;top:116px;transform:scaleX(-1);filter:drop-shadow(4px 5px 0 #0009)}
.mini{position:absolute;left:44%;top:118px;width:44px;height:58px;border-radius:8px;background:linear-gradient(#ffe27a,#f8b703);border:3px solid #000;font-size:24px;display:grid;place-items:center;box-shadow:0 0 16px ${OURO}}
.leg{margin-top:78px;background:${INK};border:3px solid ${NEON};border-radius:14px;padding:10px 16px;font:500 27px Oswald;text-align:center}
.cenas{display:flex;flex-wrap:wrap;gap:10px;margin-top:16px}.cenas span{font-size:23px;font-weight:700;background:#fff;color:${INK};border:3px solid #000;border-radius:12px;padding:4px 12px;box-shadow:3px 3px 0 #000}
.ct{display:flex;align-items:center;gap:18px;background:#fff;color:${INK};border:4px solid #000;border-radius:18px;padding:8px 18px;box-shadow:5px 5px 0 #000;margin-bottom:10px}
.ce{font-size:50px;line-height:1}.ct b{display:block;font-size:33px;text-transform:uppercase;line-height:1}.ct span{display:block;font-size:26px;font-weight:500;color:#333;margin-top:4px}
.pol{border-color:#ff3b3b;box-shadow:0 0 30px #ff3b3b99,8px 8px 0 #000}
.pol .h{color:#ff5b5b;text-shadow:0 0 12px #ff3b3b}
.fx{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.fx div{background:${OURO};color:${INK};border:4px solid #000;border-radius:16px;padding:10px 12px;text-align:center;box-shadow:4px 4px 0 #000}
.fx b{display:block;font-size:34px;text-transform:uppercase}.fx span{font-size:25px;font-weight:500}
.nao{margin-top:12px;font-size:27px;font-weight:500;color:#ffd6d6;text-align:center}.nao b{color:#fff}
.pe{margin-top:auto;text-align:center}.pe .x{font-size:30px;font-weight:500;color:#f0dcff;margin-bottom:10px}.pe .x b{color:#fff}
.pe .l{font-size:50px;font-weight:700;text-transform:uppercase;text-shadow:4px 4px 0 #000}.pe .l span{color:${OURO}}
.pe .s{display:inline-block;margin-top:10px;font-weight:700;font-size:32px;background:#1B7A3D;color:#fff;border:5px solid ${INK};border-radius:16px;padding:12px 36px;box-shadow:7px 7px 0 ${INK}}
</style><body>
<div class="sel">🌴 VICE CITY · NOVIDADES</div>
<h1>AS CARTAS<br><b>GANHARAM VIDA</b></h1>
<p class="lead">Agora cada <b>golpe</b> vira <b>cena</b> na tela de todo mundo da sala — de um escudo pro outro.</p>
<div class="box">
  <p class="h">🎬 O golpe acontece na sua frente</p>
  <div class="topo">
    ${esc('LE', '#1B7A3D', 'Você', 'eu')}${esc('TU', '#1f5fbf', 'Tubarões')}${esc('GA', '#7C3AED', 'Gaviões', 'alvo')}${esc('RV', '#C2452F', 'Real Várzea')}
    <div class="car">🚗</div><div class="mini">🃏</div>
  </div>
  <div class="leg">🚗 Você roubou o atacante do Gaviões!</div>
  <div class="cenas"><span>🚓 Blitz</span><span>💰 Assalto</span><span>🔒 Cadeia</span><span>🚁 Helicóptero</span><span>🐊 Jacaré</span><span>🛡️ Colete</span></div>
</div>
<div class="box">
  <p class="h">🃏 Cartas novas</p>
  ${carta('🏚️', 'Esconderijo', '30 s sem ninguém poder te mirar')}
  ${carta('❤️', 'Lucia, meu amor', 'amarra você e um rival: o próximo golpe pega os dois')}
  ${carta('🤿', 'Mergulho', 'tira 2 das suas estrelas')}
</div>
<div class="box pol">
  <p class="h">🚨 5 estrelas? A polícia chega em 10 s</p>
  <div class="fx"><div><b>🎨 Funilaria</b><span>zera tudo e você foge</span></div><div><b>🤿 Mergulho</b><span>−2 estrelas e você foge</span></div></div>
  <p class="nao">Não fugiu? <b>BUSTED!</b> Seus 5 melhores viram Profissionais.</p>
</div>
<div class="pe"><p class="x">Crie a sala <b>🌴 Vice City</b> nas salas online</p><p class="l">⚽ LEILÃO <span>LEGENDS</span></p><div class="s">leilaolegends.com</div></div>
</body>`
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' })
const p = await b.newPage({ viewport: { width: 1080, height: 1920 } })
await p.setContent(html, { waitUntil: 'networkidle' })
await p.screenshot({ path: 'scripts/posts/story-vice-city-novidades.png' })
await b.close(); console.log('scripts/posts/story-vice-city-novidades.png')
