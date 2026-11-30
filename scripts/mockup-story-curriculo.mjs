// 📱 STORY + VÍDEO DO LEILÃO DE CURRÍCULO (30/11, Diego: "faça uma imagem falando desse novo modo p postar nos stories e quero vídeo tb").
// 1080×1920, cara do jogo. Pacotes de EXEMPLO com cartas que existem no baralho e estão na lista do tema (conferido em
// cartasDoTema de conquistas.ts). No jogo os nomes são sorteados a cada leilão — por isso a arte diz "exemplo".
//   node scripts/mockup-story-curriculo.mjs   → scripts/posts/story-curriculo.png + story-curriculo.mp4
import { readFileSync, writeFileSync, mkdirSync, readdirSync, renameSync, rmSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { chromium } from 'playwright-core'
const b64 = w => readFileSync(`scripts/fonts/oswald-latin-${w}-normal.woff2`).toString('base64')
const FONTES = [500, 700].map(w => `@font-face{font-family:Oswald;src:url(data:font/woff2;base64,${b64(w)}) format('woff2');font-weight:${w}}`).join('')
const INK = '#0C0C0C', GOLD = '#FFC400', GREEN = '#1B7A3D', CREME = '#F4ECD6', RED = '#C2452F', ROXO = '#7C3AED'
const PACOTES = [
  { cor: GOLD, tinta: INK, tema: '🥇 Bola de Ouro', pos: 'Meias', cartas: [['Zidane', 'Juventus 1998'], ['Kaká', 'Milan 2007'], ['Modrić', 'Real Madrid 2018'], ['Ronaldinho', 'Barcelona 2005']] },
  { cor: RED, tinta: '#fff', tema: '🟥 Rei do cartão vermelho', pos: 'Zagueiros', cartas: [['Sergio Ramos', 'Real Madrid 2014'], ['Pepe', 'Real Madrid 2012'], ['Materazzi', 'Inter 2006']] },
  { cor: ROXO, tinta: '#fff', tema: '🌙 Fugiu do CT pra balada', pos: 'Atacantes', cartas: [['Romário', 'Barcelona 1994'], ['Adriano', 'Inter 2005'], ['Balotelli', 'Man City 2012']] },
]
const TEMAS = ['🏆 Campeão do Mundo', '⭐ Campeão da Champions', '👨‍👦 Família de boleiro', '🔁 Jogou nos dois rivais', '🐪 Foi pra Arábia', '🛂 Trocou de seleção', '😂 Folclóricos']
const html = (animar) => `<!doctype html><meta charset="utf-8"><style>${FONTES}
*{box-sizing:border-box;margin:0}body{width:1080px;height:1920px;background:${CREME};font-family:Oswald,sans-serif;color:${INK};padding:52px 56px;display:flex;flex-direction:column;overflow:hidden}
.sel{align-self:flex-start;background:${INK};color:${GOLD};font-weight:700;font-size:30px;letter-spacing:3px;padding:10px 24px;border-radius:14px;box-shadow:7px 7px 0 ${GOLD}}
h1{font-size:92px;font-weight:700;text-transform:uppercase;line-height:.9;margin:22px 0 8px;letter-spacing:-2px}h1 b{color:${RED}}
.lead{font-size:29px;font-weight:500;line-height:1.3;color:#333;margin-bottom:24px}.lead b{font-weight:700;color:${INK}}
.p{position:relative;flex-shrink:0;background:#fff;border:5px solid ${INK};border-radius:24px;box-shadow:8px 8px 0 ${INK};margin-bottom:20px;overflow:hidden}
.ph{display:flex;align-items:center;justify-content:space-between;padding:10px 22px;border-bottom:5px solid ${INK}}
.ph .t{font-size:36px;font-weight:700;text-transform:uppercase;line-height:1}.ph .t small{display:block;font-size:24px;font-weight:500;opacity:.85;text-transform:none;margin-top:4px}
.ph .q{font-size:26px;font-weight:700;background:#fff;color:${INK};border:4px solid ${INK};border-radius:12px;padding:4px 12px;white-space:nowrap}
.cs{position:relative;overflow:hidden;padding:8px 22px 12px}.pl{display:flex;justify-content:space-between;font-size:27px;font-weight:500;border-top:3px dashed #0002;padding:3px 0}.pl:first-child{border-top:0}.pl b{font-weight:700}
.capa{position:absolute;inset:0;background:repeating-linear-gradient(45deg,${INK} 0 18px,#1d1d1d 18px 36px);display:grid;place-items:center;color:${GOLD};font-size:44px;font-weight:700;letter-spacing:2px}
.temas{display:flex;flex-wrap:wrap;gap:10px;margin:4px 0 0}.tg{font-size:24px;font-weight:700;background:#fff;border:3px solid ${INK};border-radius:10px;padding:4px 12px;box-shadow:3px 3px 0 ${INK}}
.pe{margin-top:auto;text-align:center}.pe .x{font-size:30px;font-weight:500;color:#333;margin-bottom:12px}.pe .x b{color:${INK}}.pe .l{font-size:52px;font-weight:700;text-transform:uppercase}.pe .l span{color:${RED}}
.pe .s{display:inline-block;margin-top:12px;font-weight:700;font-size:34px;background:${GREEN};color:#fff;border:5px solid ${INK};border-radius:16px;padding:12px 36px;box-shadow:7px 7px 0 ${INK}}
${animar ? `
@keyframes entra{from{opacity:0;transform:translateY(40px) scale(.96)}to{opacity:1;transform:none}}
@keyframes abre{0%{transform:none}100%{transform:translateY(-105%)}}
@keyframes bate{0%{transform:scale(1)}40%{transform:scale(1.05) rotate(-1deg)}100%{transform:scale(1)}}
.a{opacity:0;animation:entra .6s ease-out forwards}
.p{opacity:0;animation:entra .6s ease-out forwards}
.capa{animation:abre .55s ease-in forwards}
.p.bt{animation:entra .6s ease-out forwards, bate .5s ease-out forwards}
` : '.capa{display:none}'}
</style><body>
<div class="sel a" style="animation-delay:.1s">🔨 NOVO MODO DE LEILÃO</div>
<h1 class="a" style="animation-delay:.4s">Leilão de<br><b>📜 Currículo</b></h1>
<div class="lead a" style="animation-delay:.9s">Cada pacote é um <b>tema surpresa</b>. Você vê só o tema e quantos vêm dentro. <b>Os nomes aparecem no martelo.</b></div>
${PACOTES.map((p, i) => {
  const ent = 1.6 + i * 2.4, abre = ent + 1.3
  return `<div class="p${animar ? ' bt' : ''}" style="animation-delay:${ent}s${animar ? `, ${abre}s` : ''}">
<div class="ph" style="background:${p.cor};color:${p.tinta}"><div class="t">${p.tema}<small>${p.pos} · exemplo de pacote</small></div><div class="q">${p.cartas.length} cartas</div></div>
<div class="cs">${p.cartas.map(([a, b]) => `<div class="pl"><b>${a}</b><span>${b}</span></div>`).join('')}
<div class="capa" style="animation-delay:${abre}s">🔒 ${p.cartas.length} CARTAS</div></div></div>`
}).join('')}
<div class="a" style="animation-delay:${1.6 + 3 * 2.4}s"><div style="font-size:28px;font-weight:700;text-transform:uppercase;margin-bottom:8px">E tem muito mais tema:</div>
<div class="temas">${TEMAS.map(t => `<span class="tg">${t}</span>`).join('')}</div></div>
<div class="pe a" style="animation-delay:${2.2 + 3 * 2.4}s"><div class="x">Crie a sala com <b>🧱 Leilão de Clubes → 📜 Currículo</b><br>Partida Rápida e salas online</div><div class="l">⚽ Leilão <span>Legends</span></div><div class="s">leilaolegends.com</div></div>
</body>`
mkdirSync('scripts/posts', { recursive: true })
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' })
// 1) imagem parada
{
  const tmp = `/tmp/story-curr-${process.pid}.html`; writeFileSync(tmp, html(false))
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } })
  await p.goto('file://' + tmp); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(600)
  await p.screenshot({ path: 'scripts/posts/story-curriculo.png' }); await p.close(); console.log('scripts/posts/story-curriculo.png')
}
// 2) vídeo (~15s)
{
  const dir = `/tmp/story-curr-vid-${process.pid}`; mkdirSync(dir, { recursive: true })
  const tmp = `${dir}/p.html`; writeFileSync(tmp, html(true))
  const ctx = await b.newContext({ viewport: { width: 1080, height: 1920 }, recordVideo: { dir, size: { width: 1080, height: 1920 } } })
  const p = await ctx.newPage(); await p.goto('file://' + tmp); await p.waitForTimeout(15000); await ctx.close()
  const webm = readdirSync(dir).find(f => f.endsWith('.webm'))
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', `${dir}/${webm}`, '-ss', '0.3', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-r', '30', '-movflags', '+faststart', 'scripts/posts/story-curriculo.mp4'])
  rmSync(dir, { recursive: true, force: true }); console.log('scripts/posts/story-curriculo.mp4')
}
await b.close()
