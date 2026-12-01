// 🎬 VÍDEO-MOCKUP das cenas com festa nas salas online (01/12, Diego: "Sim" pro mockup com o presidente em movimento e as lendas).
// 4 cenas seguidas na janela do jogo da sala: abertura da liga · campeão da liga · final da copa · campeão da copa.
// Versão LEVE (desenho + CSS, sem 3D) — a mais segura pra sala cheia no celular.
//   node scripts/video-cenas-sala.mjs → scripts/posts/cenas-sala-online.mp4
import { readFileSync, writeFileSync, mkdirSync, readdirSync, rmSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { chromium } from 'playwright-core'
const uri = p => `data:image/${p.endsWith('.png') ? 'png' : 'webp'};base64,${readFileSync(p).toString('base64')}`
const b64 = w => readFileSync(`scripts/fonts/oswald-latin-${w}-normal.woff2`).toString('base64')
const FONTES = [500, 700].map(w => `@font-face{font-family:Oswald;src:url(data:font/woff2;base64,${b64(w)}) format('woff2');font-weight:${w}}`).join('')
const I = 'src/escalacao/img/'
const EST = uri(I + 'online-estadio-v25.webp')
const ESC = { vy: uri(I + 'vilayolanda-escudo.webp'), bt: uri(I + 'betasso-escudo.webp'), pi: uri(I + 'pirituba-escudo.webp'), du: uri(I + 'duarte-escudo.webp'), ca: uri(I + 'cabuloso-escudo.webp') }
const PRES = uri(I + 'career-president-terno.webp')
const LEN = ['pele-santos-1962', 'zico-flamengo-1981', 'romario-vasco-2000'].map(n => uri(`public/avatars/lendas-v1/${n}.webp`))
const TL = uri('public/trofeus-v137/liga-A.webp'), TC = uri('public/trofeus-v137/copa.webp')
const S = 5600 // duração de cada cena (ms)
const conf = (n = 46) => Array.from({ length: n }, (_, i) => `<i style="left:${(i * 37) % 100}%;background:${['#FFC400', '#1B7A3D', '#fff', '#E8503A', '#7C3AED'][i % 5]};animation-delay:${(i * 113) % 1800}ms;animation-duration:${1800 + (i * 71) % 1200}ms"></i>`).join('')
const onibus = (cor, esc, nome, cls = '') => `<div class="bus ${cls}" style="--c:${cor}"><div class="jan2"></div><img src="${esc}"><b>${nome}</b><span class="r r1"></span><span class="r r2"></span></div>`
const pres = (d, x) => `<img class="pres pula" src="${PRES}" style="left:${x}px;animation-delay:${d}ms,${d + 600}ms">`
const lendas = (d0, xs) => LEN.map((s, i) => `<img class="len pula" src="${s}" style="left:${xs[i]}px;animation-delay:${d0 + i * 280}ms,${d0 + i * 280 + 600}ms">`).join('')
const cena = (k, inner) => `<div class="cena" style="animation-delay:${k * S}ms">${inner}<div class="pular">⏩ PULAR <small>(dono)</small></div></div>`
const html = `<!doctype html><meta charset="utf-8"><style>${FONTES}
*{box-sizing:border-box;margin:0}body{width:400px;height:820px;background:#141414;font-family:Inter,system-ui,sans-serif;color:#fff;overflow:hidden}
.top{padding:16px 16px 8px}.top b{display:block;font:700 22px Oswald}.top span{font-size:12px;opacity:.7}
.abas{display:flex;gap:8px;padding:0 14px 10px}.abas i{font-style:normal;font:700 13px Oswald;padding:6px 12px;border-radius:10px;border:2px solid #333}.abas i.on{background:#FFC400;color:#000;border-color:#FFC400}
.jan{position:relative;margin:0 12px;height:470px;border:4px solid #FFC400;border-radius:18px;overflow:hidden;background:#0b2a14}
.cena{position:absolute;inset:0;opacity:0;animation:vis ${S}ms linear forwards}
@keyframes vis{0%{opacity:0}3%{opacity:1}96%{opacity:1}100%{opacity:0}}
.bg{position:absolute;inset:0;background:url(${EST}) center/cover;filter:brightness(.75)}
.ceu{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 20%,rgba(255,196,0,.25),transparent 60%)}
.tit{position:absolute;left:0;right:0;top:16px;text-align:center;font:700 32px/1 Oswald;color:#FFC400;text-shadow:3px 3px 0 #000;text-transform:uppercase;z-index:9}
.tit small{display:block;font:700 12px Oswald;letter-spacing:.2em;color:#fff;margin-top:6px}
.chao{position:absolute;left:0;right:0;bottom:0;height:120px;background:linear-gradient(#1f7a39,#16602c);border-top:4px solid #0C0C0C}
.bus{position:absolute;bottom:92px;width:250px;height:96px;background:var(--c);border:4px solid #0C0C0C;border-radius:18px 26px 10px 10px;box-shadow:4px 4px 0 #000}
.bus .jan2{position:absolute;left:14px;right:52px;top:12px;height:30px;background:repeating-linear-gradient(90deg,#bfe3ff 0 40px,#0C0C0C 40px 44px);border:3px solid #0C0C0C;border-radius:6px}
.bus img{position:absolute;left:18px;bottom:8px;height:40px}.bus b{position:absolute;left:66px;bottom:16px;font:700 16px Oswald;color:#fff;text-shadow:2px 2px 0 #000;white-space:nowrap}
.bus .r{position:absolute;bottom:-18px;width:34px;height:34px;background:#222;border:5px solid #0C0C0C;border-radius:50%}.bus .r1{left:30px}.bus .r2{right:30px}
.vem{left:420px;animation:vem 1300ms cubic-bezier(.2,.9,.3,1) forwards}@keyframes vem{to{left:70px}}
.vemE{left:-260px;animation:vemE 1200ms cubic-bezier(.2,.9,.3,1) forwards}@keyframes vemE{to{left:-60px}}
.vemD{left:420px;animation:vemD 1200ms cubic-bezier(.2,.9,.3,1) forwards}@keyframes vemD{to{left:186px}}
.pres{position:absolute;bottom:70px;height:150px;opacity:0;z-index:5;filter:drop-shadow(3px 3px 0 #000)}
.len{position:absolute;bottom:74px;height:84px;opacity:0;z-index:6;filter:drop-shadow(3px 3px 0 #000)}
.pula{animation:sai 600ms cubic-bezier(.2,1.6,.4,1) forwards,quica 520ms ease-in-out infinite alternate}
@keyframes sai{from{opacity:0;transform:translateY(40px) scale(.6)}to{opacity:1;transform:none}}
@keyframes quica{from{translate:0 0}to{translate:0 -14px}}
.balao{position:absolute;left:16px;top:96px;background:#fff;color:#000;font:700 15px Oswald;border:3px solid #000;border-radius:12px;padding:6px 10px;opacity:0;animation:sai 500ms 1500ms forwards;z-index:9}
.escs{position:absolute;left:0;right:0;bottom:10px;display:flex;justify-content:center;gap:8px;z-index:9}.escs img{height:34px;filter:drop-shadow(2px 2px 0 #000);opacity:0;animation:sai 400ms forwards}
.podio{position:absolute;left:50%;bottom:60px;width:260px;margin-left:-130px;height:70px;background:#FFC400;border:4px solid #0C0C0C;border-radius:8px;box-shadow:4px 4px 0 #000;display:grid;place-items:center;font:700 22px Oswald;color:#0C0C0C}
.taca{position:absolute;left:50%;bottom:128px;height:150px;margin-left:-50px;z-index:7;filter:drop-shadow(0 0 22px rgba(255,196,0,.9));animation:ergue 700ms 300ms cubic-bezier(.2,1.6,.4,1) both,quica 600ms 1000ms ease-in-out infinite alternate}
@keyframes ergue{from{transform:translateY(80px) scale(.4);opacity:0}to{transform:none;opacity:1}}
.conf i{position:absolute;top:-20px;width:8px;height:13px;animation:cai linear infinite;z-index:8}@keyframes cai{to{transform:translateY(520px) rotate(540deg)}}
.fogo{position:absolute;width:120px;height:120px;border-radius:50%;background:radial-gradient(circle,#fff 0 6%,var(--f) 7% 14%,transparent 15%),repeating-conic-gradient(var(--f) 0 6deg,transparent 6deg 30deg);-webkit-mask:radial-gradient(circle,#000 30%,transparent 70%);mask:radial-gradient(circle,#000 30%,transparent 70%);animation:estoura 1100ms ease-out infinite;opacity:0;z-index:4}
@keyframes estoura{0%{transform:scale(.1);opacity:1}70%{opacity:1}100%{transform:scale(1.3);opacity:0}}
.flash{position:absolute;inset:0;background:#fff;opacity:0;animation:fl 500ms 1300ms;z-index:8}@keyframes fl{0%{opacity:.8}100%{opacity:0}}
.vs{position:absolute;left:50%;top:150px;margin-left:-40px;font:700 64px Oswald;color:#FFC400;text-shadow:4px 4px 0 #000;opacity:0;animation:sai 500ms 1300ms forwards,quica 500ms 1800ms ease-in-out infinite alternate;z-index:9}
.cont{position:absolute;left:0;right:0;bottom:18px;text-align:center;font:700 18px Oswald;z-index:9;opacity:0;animation:sai 400ms 2600ms forwards}
.pular{position:absolute;right:10px;bottom:132px;font:700 12px Oswald;background:#FFC400;color:#000;border:2px solid #000;border-radius:9px;padding:4px 8px;z-index:10}.pular small{font-size:10px}
.prox{display:flex;justify-content:space-between;margin:12px 14px 0;font:700 14px Oswald;opacity:.8}
.leg{margin:10px 14px 0;font-size:13px;opacity:.75;line-height:1.35}
</style><body>
<div class="top"><b>SALA DA RESENHA</b><span>👥 10 técnicos · Liga + Copa</span></div>
<div class="abas"><i class="on">Partida</i><i>Tabela</i><i>Chat</i></div>
<div class="jan">
${cena(0, `<div class="bg"></div><div class="ceu"></div><div class="tit">Abertura da liga<small>OS TÉCNICOS CHEGANDO AO ESTÁDIO</small></div><div class="chao"></div>
${onibus('#025221', ESC.vy, 'Vila Yolanda FC', 'vem')}${pres(1500, 6)}${lendas(1900, [118, 196, 274])}
<div class="balao">👋 Vila Yolanda FC chegou!</div>
<div class="escs">${[ESC.vy, ESC.bt, ESC.pi, ESC.du, ESC.ca].map((s, i) => `<img src="${s}" style="animation-delay:${2600 + i * 250}ms">`).join('')}</div>`)}
${cena(1, `<div class="bg"></div><div class="ceu"></div><div class="flash"></div><div class="tit">É campeão!<small>LIGA · VILA YOLANDA FC</small></div>
<div class="fogo" style="--f:#FFC400;left:10px;top:70px;animation-delay:400ms"></div><div class="fogo" style="--f:#1B7A3D;right:10px;top:110px;animation-delay:900ms"></div><div class="fogo" style="--f:#E8503A;left:120px;top:40px;animation-delay:1500ms"></div>
<div class="chao"></div><div class="podio">CAMPEÃO</div><img class="taca" src="${TL}">${pres(500, -6)}${lendas(800, [74, 244, 300])}
<div class="conf">${conf()}</div><div class="escs"><img src="${ESC.vy}" style="animation-delay:200ms"></div>`)}
${cena(2, `<div class="bg"></div><div class="tit">Final da copa<small>OS DOIS FINALISTAS NA PORTA DO ESTÁDIO</small></div><div class="chao"></div>
${onibus('#890329', ESC.bt, 'Betasso', 'vemE')}${onibus('#0199F6', ESC.pi, 'Pirituba SF', 'vemD')}<div class="vs">VS</div>
<div class="cont">⚽ A BOLA ROLA EM 3s</div>`)}
${cena(3, `<div class="bg" style="filter:brightness(.6) hue-rotate(-20deg)"></div><div class="ceu"></div><div class="flash"></div><div class="tit">Campeão da copa!<small>COPA · SPORT CLUBE BETASSO</small></div>
<div class="fogo" style="--f:#890329;left:10px;top:70px;animation-delay:300ms"></div><div class="fogo" style="--f:#FFC400;right:10px;top:100px;animation-delay:800ms"></div><div class="fogo" style="--f:#fff;left:130px;top:40px;animation-delay:1400ms"></div>
<div class="chao"></div><div class="podio">CAMPEÃO</div><img class="taca" src="${TC}">${pres(500, -6)}${lendas(800, [74, 244, 300])}
<div class="conf">${conf()}</div><div class="escs"><img src="${ESC.bt}" style="animation-delay:200ms"></div>`)}
</div>
<div class="prox"><span>Rodada 1 · 19 jogos</span><span>⚡ 2,5×</span></div>
<p class="leg">Mockup em movimento · as 4 cenas em sequência (abertura, campeão da liga, final da copa, campeão da copa).</p>
</body>`
const dir = '/tmp/claude-0/vid-cenas'; rmSync(dir, { recursive: true, force: true }); mkdirSync(dir, { recursive: true })
writeFileSync(`${dir}/p.html`, html)
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' })
const ctx = await b.newContext({ viewport: { width: 400, height: 820 }, recordVideo: { dir, size: { width: 400, height: 820 } } })
const p = await ctx.newPage(); await p.goto(`file://${dir}/p.html`); await p.waitForTimeout(4 * S + 600); await ctx.close(); await b.close()
const webm = readdirSync(dir).find(f => f.endsWith('.webm'))
mkdirSync('scripts/posts', { recursive: true })
execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', `${dir}/${webm}`, '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-r', '30', '-movflags', '+faststart', 'scripts/posts/cenas-sala-online.mp4'])
console.log('scripts/posts/cenas-sala-online.mp4')
