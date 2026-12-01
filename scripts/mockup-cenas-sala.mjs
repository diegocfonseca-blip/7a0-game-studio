// 🎬 MOCKUP: cenas animadas nas salas online (01/12, Diego: "depois da cerimônia ao apertar iniciar… antes do primeiro jogo da liga pra todos…
// depois o campeão da liga… depois a final… e depois campeão da copa… campeões sempre com festa e muita algazarra… faz mockup de tudo").
// As cenas aparecem NA JANELA DO JOGO da sala (onde fica o placar rápido / Campo 2D), pra sala inteira. As imagens são as cenas 3D que a
// carreira JÁ tem (chegada do ônibus e festa no pódio do mapa) — o mockup só mostra o lugar e o roteiro.
//   node scripts/mockup-cenas-sala.mjs <pasta-com-as-imagens>  → scripts/mockups/cenas-sala-online.png
import { readFileSync, writeFileSync } from 'node:fs'
import { chromium } from 'playwright-core'
const D = process.argv[2]
const img = f => `data:image/${f.endsWith('.webp') ? 'webp' : 'png'};base64,${readFileSync(`${D}/${f}`).toString('base64')}`
const b64 = w => readFileSync(`scripts/fonts/oswald-latin-${w}-normal.woff2`).toString('base64')
const FONTES = [500, 700].map(w => `@font-face{font-family:Oswald;src:url(data:font/woff2;base64,${b64(w)}) format('woff2');font-weight:${w}}`).join('')
const ESC = ['vilayolanda', 'betasso', 'pirituba', 'duarte', 'cabuloso'].map(n => img(`${n}-escudo.webp`))
const fone = (n, titulo, corpo, legenda) => `<div class="col"><div class="tag">${n} ${titulo}</div><div class="fone">
<div class="top"><b>SALA DA RESENHA</b><span>👥 10 técnicos · Liga + Copa</span></div>
<div class="abas"><i class="on">Partida</i><i>Tabela</i><i>Chat</i></div>${corpo}
<div class="prox"><span>Rodada 1 · 19 jogos</span><span>⚡ 2,5×</span></div></div><p class="leg">${legenda}</p></div>`
const janela = (bg, sobre, pos = 'center') => `<div class="jan"><div class="bg" style="background-image:url(${bg});background-position:${pos}"></div>${sobre}<div class="pular">⏩ PULAR</div></div>`
const conf = Array.from({ length: 40 }, (_, i) => `<i style="left:${(i * 37) % 100}%;top:${(i * 53) % 90}%;background:${['#FFC400', '#1B7A3D', '#fff', '#E8503A', '#7C3AED'][i % 5]};transform:rotate(${(i * 47) % 180}deg)"></i>`).join('')
const html = `<!doctype html><meta charset="utf-8"><style>${FONTES}
*{box-sizing:border-box;margin:0}body{width:1860px;background:#F4ECD6;font-family:Inter,system-ui,sans-serif;color:#0C0C0C;padding:34px 36px}
h1{font:700 52px/1 Oswald;text-transform:uppercase;letter-spacing:-.5px}h1 b{color:#C2452F}.sub{font-size:19px;color:#444;margin:10px 0 26px;max-width:1500px}
.row{display:flex;gap:26px;align-items:flex-start}.col{width:430px}
.tag{display:inline-block;font:700 20px Oswald;text-transform:uppercase;background:#FFC400;border:4px solid #0C0C0C;border-radius:14px;padding:6px 14px;box-shadow:4px 4px 0 #000;margin-bottom:12px}
.fone{background:#141414;border:5px solid #0C0C0C;border-radius:30px;overflow:hidden;box-shadow:6px 6px 0 #000;color:#fff;padding-bottom:12px}
.top{padding:14px 16px 8px}.top b{display:block;font:700 22px Oswald}.top span{font-size:12px;opacity:.7}
.abas{display:flex;gap:8px;padding:0 14px 10px}.abas i{font-style:normal;font:700 13px Oswald;padding:6px 12px;border-radius:10px;border:2px solid #333}.abas i.on{background:#FFC400;color:#000;border-color:#FFC400}
.jan{position:relative;margin:0 12px;height:380px;border:4px solid #FFC400;border-radius:18px;overflow:hidden}
.bg{position:absolute;inset:0;background-size:cover}
.vel{position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.55),transparent 35%,transparent 60%,rgba(0,0,0,.75))}
.tit{position:absolute;left:0;right:0;top:14px;text-align:center;font:700 30px/1 Oswald;color:#FFC400;text-shadow:3px 3px 0 #000;text-transform:uppercase}
.tit small{display:block;font:700 13px Oswald;letter-spacing:.22em;color:#fff;margin-top:6px}
.faixa{position:absolute;left:10px;right:10px;bottom:52px;background:rgba(12,12,12,.82);border-radius:12px;padding:8px 10px;font:700 15px Oswald;color:#fff}
.faixa em{font-style:normal;color:#FFC400}
.escs{position:absolute;left:0;right:0;bottom:12px;display:flex;justify-content:center;gap:8px}.escs img{height:34px;filter:drop-shadow(2px 2px 0 #000)}
.pular{position:absolute;right:10px;bottom:14px;font:700 12px Oswald;background:#FFC400;color:#000;border:2px solid #000;border-radius:9px;padding:4px 8px}
.conf i{position:absolute;width:9px;height:14px;opacity:.9}
.pres{position:absolute;left:14px;bottom:52px;height:150px;filter:drop-shadow(3px 3px 0 #000)}
.balao{position:absolute;left:122px;bottom:160px;background:#fff;color:#000;font:700 14px Oswald;border:3px solid #000;border-radius:12px;padding:6px 10px}
.fogos{position:absolute;inset:0;font-size:34px}.fogos span{position:absolute}
.prox{display:flex;justify-content:space-between;margin:12px 14px 0;font:700 14px Oswald;opacity:.8}
.leg{font-size:16px;line-height:1.4;margin-top:12px;color:#222}.leg b{color:#0C0C0C}
.regras{margin-top:28px;background:#fff;border:4px solid #0C0C0C;border-radius:20px;box-shadow:5px 5px 0 #000;padding:18px 24px;font-size:18px;line-height:1.5;max-width:1790px}
.regras h2{font:700 26px Oswald;text-transform:uppercase;margin-bottom:6px}
</style><body>
<h1>Salas online: <b>cenas com festa</b> na janela do jogo</h1>
<p class="sub">Aparecem pra <b>sala inteira</b>, no lugar do placar rápido / Campo 2D, usando as cenas 3D que a carreira já tem (ônibus chegando e festa no pódio). Cada uma dura até ~6 s, tem PULAR, e não muda nada do jogo.</p>
<div class="row">
${fone('①', 'Abertura da liga', janela(img('onibus.png'), `<div class="vel"></div><div class="tit">Abertura da liga<small>OS 10 TÉCNICOS CHEGANDO AO ESTÁDIO</small></div>
<img class="pres" src="${img('pres.webp')}"><div class="balao">👋 Vila Yolanda FC chegou!</div>
<div class="faixa">🚌 Os ônibus desfilam um atrás do outro · <em>presidente de quem tem plano</em> desce acenando</div><div class="escs">${ESC.map(s => `<img src="${s}">`).join('')}</div>`),
'Depois da <b>cerimônia de revelação</b>, quando o dono aperta <b>INICIAR</b>: antes da 1ª rodada, cada time de gente chega de ônibus com o escudo na lateral. Quem tem plano desce com o <b>próprio presidente</b>.')}
${fone('②', 'Campeão da liga', janela(img('festa-liga.png'), `<div class="vel"></div><div class="conf">${conf}</div><div class="fogos"><span style="left:8%;top:22%">🎆</span><span style="right:10%;top:18%">🎇</span><span style="left:44%;top:30%">🎉</span><span style="right:22%;top:44%">📣</span></div>
<div class="tit">É campeão!<small>LIGA · VILA YOLANDA FC</small></div><div class="faixa">🏆 Pódio, taça erguida, fogos e papel picado · toca o <em>canto da torcida</em> do campeão</div><div class="escs"><img src="${ESC[0]}"></div>`, 'center 60%'),
'No <b>apito da última rodada</b>: o campeão sobe no pódio no meio do campo, com fogos, confete e a torcida cantando. Depois vem a animação de campeão que já existe.')}
${fone('③', 'Antes da final da copa', janela(img('onibus-estrada.png'), `<div class="vel"></div><div class="tit">Final da copa<small>OS DOIS FINALISTAS NA PORTA DO ESTÁDIO</small></div>
<div class="faixa">🚌 Os dois ônibus chegam juntos · torcida dividida · <em>"a bola rola em 3s"</em></div><div class="escs"><img src="${ESC[1]}"><span style="font:700 28px Oswald;color:#FFC400;align-self:center">VS</span><img src="${ESC[2]}"></div>`, 'center'),
'Antes do <b>jogo da final</b> da copa (Copa dos 8, Liberta e as de convocar): os dois finalistas chegam ao estádio, frente a frente.')}
${fone('④', 'Campeão da copa', janela(img('festa-copa.png'), `<div class="vel"></div><div class="conf">${conf}</div><div class="fogos"><span style="left:10%;top:26%">🎆</span><span style="right:8%;top:20%">🎇</span><span style="left:40%;top:36%">🥁</span><span style="right:26%;top:46%">🎉</span><span style="left:20%;top:50%">📣</span></div>
<div class="tit">Campeão da copa!<small>LIBERTADORES · SPORT CLUBE BETASSO</small></div><div class="faixa">🏆 Pódio com a taça da copa · fogos, confete, bateria e <em>volta olímpica</em></div><div class="escs"><img src="${ESC[1]}"></div>`, 'center 60%'),
'No <b>apito da final</b>: a mesma festa da liga, com a <b>taça e as cores da copa</b>. Em seguida, a animação de campeão de sempre.')}
</div>
<div class="regras"><h2>Como fica</h2>
• <b>Só 4 momentos</b> por sala: abertura, campeão da liga, final da copa e campeão da copa. Nada entre as rodadas, pra não atrasar o jogo.<br>
• Aparece <b>pra todo mundo da sala</b> ao mesmo tempo, na janela do jogo (placar ou Campo 2D), nunca tapando a tela inteira.<br>
• <b>Quem tem plano</b> aparece com o próprio presidente e o ônibus na cor do tier; quem não tem, com o escudo.<br>
• Celular fraco ou economia de bateria: no lugar do 3D, a versão leve (escudo, confete e fogos), sem travar a sala.
</div></body>`
writeFileSync('/tmp/mockup-cenas.html', html)
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' })
const p = await b.newPage({ viewport: { width: 1860, height: 1000 }, deviceScaleFactor: 1.5 })
await p.goto('file:///tmp/mockup-cenas.html'); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(500)
await p.screenshot({ path: 'scripts/mockups/cenas-sala-online.png', fullPage: true }); await b.close(); console.log('scripts/mockups/cenas-sala-online.png')
