// 📱 STORY DO 🎲 SORTEIO AO VIVO (28/11, pedido do Diego) — mesmo formato dos stories das salas (stories-champions-mundial-sala.mjs):
// 1080×1920, creme · borda preta · sombra dura · Oswald, com telas reais da bancada EM PORTUGUÊS
// (node scripts/teste-sorteio/fotos-story.mjs → scripts/mockups/sorteio-convocacao/story-*.png).
//   node scripts/stories-sorteio.mjs → scripts/posts/story-sorteio-ao-vivo.png
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { chromium } from 'playwright-core'
const b64 = w => readFileSync(`scripts/fonts/oswald-latin-${w}-normal.woff2`).toString('base64')
const FONTES = [500, 700].map(w => `@font-face{font-family:Oswald;src:url(data:font/woff2;base64,${b64(w)}) format('woff2');font-weight:${w}}`).join('')
const img = f => `data:image/${f.endsWith('.webp') ? 'webp' : 'png'};base64,${readFileSync(f).toString('base64')}`
const esc = c => { const f = `public/escudos-clubes/${c}.webp`; if (!existsSync(f)) throw new Error('sem escudo: ' + c); return img(f) }
const INK = '#0C0C0C', GREEN = '#1B7A3D', CREME = '#F4ECD6'
const CL = ['real-madrid', 'man-city', 'bayern', 'psg', 'barcelona', 'liverpool', 'flamengo', 'palmeiras', 'boca-juniors', 'river-plate', 'inter', 'chelsea']
const html = `<!doctype html><meta charset="utf-8"><style>${FONTES}
*{box-sizing:border-box;margin:0}body{width:1080px;height:1920px;background:${CREME};font-family:Oswald,sans-serif;color:${INK};padding:70px 56px;display:flex;flex-direction:column}
.sel{align-self:flex-start;font-weight:700;font-size:30px;letter-spacing:3px;padding:10px 24px;border:5px solid ${INK};border-radius:14px;box-shadow:7px 7px 0 ${INK};background:#0b1030;color:#FFC400}
h1{font-size:112px;font-weight:700;text-transform:uppercase;line-height:.9;margin:26px 0 12px;letter-spacing:-2px} h1 b{color:#2a3f8f}
.lead{font-size:34px;font-weight:500;line-height:1.3;color:#333}
.telas{display:flex;gap:22px;margin:30px 0 22px;justify-content:center;align-items:flex-start}
.tela{width:470px;height:760px;border:6px solid ${INK};border-radius:28px;box-shadow:9px 9px 0 ${INK};overflow:hidden;background:#05060f}
.tela img{display:block;width:100%}
.esc{display:grid;grid-template-columns:repeat(12,1fr);gap:4px;margin:6px 0 26px}.esc img{width:100%;height:62px;object-fit:contain}
.fmt{display:flex;gap:14px;justify-content:center;margin-bottom:24px}.fmt div{background:#fff;border:5px solid ${INK};border-radius:18px;box-shadow:6px 6px 0 ${INK};padding:14px 16px;text-align:center;font-weight:700;font-size:30px;line-height:1.05;flex:1}
.fmt span{display:block;font-size:20px;font-weight:500;color:#555;margin-top:4px}
.pe{margin-top:auto;text-align:center}.pe .l{font-size:52px;font-weight:700;text-transform:uppercase}.pe .l span{color:#C2452F}
.pe .s{display:inline-block;margin-top:14px;font-weight:700;font-size:34px;background:${GREEN};color:#fff;border:5px solid ${INK};border-radius:16px;padding:12px 36px;box-shadow:7px 7px 0 ${INK}}
</style><body>
<div class="sel">🎲 NOVO NAS SALAS</div>
<h1>Sorteio<br><b>ao vivo</b></h1>
<div class="lead">Nas salas <b>convocando</b>, quem cria escolhe: pegar o clube ou a seleção <b>pelo ranking da liga</b>… ou num <b>sorteio com suspense</b>, um a um, pra sala inteira ver.</div>
<div class="telas"><div class="tela"><img src="${img('scripts/mockups/sorteio-convocacao/story-pista.png')}"></div><div class="tela"><img src="${img('scripts/mockups/sorteio-convocacao/story-escudo.png')}"></div></div>
<div class="esc">${CL.map(c => `<img src="${esc(c)}">`).join('')}</div>
<div class="fmt"><div>🧑‍💼<span>sai o técnico</span></div><div>🔎 pistas<span>país · craque</span></div><div>🛡️ vira<span>escudo ou bandeira</span></div><div>🤖 bots<span>ficam com o que sobrar</span></div></div>
<div style="text-align:center;font-size:28px;font-weight:500;color:#333;margin-bottom:14px">🤖 Tem bot na liga? Ele <b>não entra no sorteio</b>: fica com os clubes ou seleções que sobrarem.</div>
<div style="text-align:center;font-size:26px;font-weight:500;color:#333;margin-bottom:22px">Copa do Mundo · Euro · Copa América · Libertadores · Champions · copas regionais</div>
<div class="pe"><div class="l">⚽ Leilão <span>Legends</span></div><div class="s">leilaolegends.com</div></div>
</body>`
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' })
const tmp = `/tmp/story-sorteio-${process.pid}.html`; writeFileSync(tmp, html)
const p = await b.newPage({ viewport: { width: 1080, height: 1920 } })
await p.goto('file://' + tmp); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(700)
await p.screenshot({ path: 'scripts/posts/story-sorteio-ao-vivo.png' }); await b.close(); console.log('scripts/posts/story-sorteio-ao-vivo.png')
