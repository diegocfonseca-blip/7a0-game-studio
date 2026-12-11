// 🎓 ajudantes dos reels que ENSINAM o jogo (10/12) — mesmo padrão dos reels-5 (fim.js) + o boneco do video-boneco
// 🔨 o apresentador = o MASCOTE MARTELO do Diego (10/12: "e isso aqui? daria pra fazer no lugar do boneco? daria pra ele falar também?"), arte dele em mascote.webp. A boca abre/fecha por cima da arte: um remendo cor de madeira cobre a boca original e a própria boca (recortada da arte) estica no eixo Y. Fala sozinho enquanto a cena roda (reels.html anima .bon)
// 2 mascotes (Diego 10/12: "também tem esse aqui, você pode variar"): o BONECO() alterna entre eles a cada chamada
const MASC = [
 { src: 'mascote.webp', w: 1143, h: 1376, cx: 548, cy: 444, rx: 80, ry: 44, top: 408, cor: '#D6771E', linha: 'M470 430 Q548 470 626 420' },
 { src: 'mascote2.webp', w: 1312, h: 1199, cx: 655, cy: 442, rx: 104, ry: 56, top: 392, cor: '#B45F1F', linha: 'M555 420 Q655 470 755 420' },
]
const svgMasc = (m, k) => `<svg viewBox="0 0 ${m.w} ${m.h}"><defs><clipPath id="clipBoca${k}"><ellipse cx="${m.cx}" cy="${m.cy}" rx="${m.rx}" ry="${m.ry}"/></clipPath></defs>
 <g class="corpo" style="transform-origin:${m.w / 2}px ${m.h - 60}px"><image href="${m.src}" width="${m.w}" height="${m.h}"/>
 <ellipse cx="${m.cx}" cy="${m.cy + 2}" rx="${m.rx + 4}" ry="${m.ry + 2}" fill="${m.cor}"/><path d="${m.linha}" fill="none" stroke="#1a0a02" stroke-width="10" stroke-linecap="round"/>
 <g class="boca" style="transform-origin:${m.cx}px ${m.top}px"><image href="${m.src}" width="${m.w}" height="${m.h}" clip-path="url(#clipBoca${k})"/></g></g></svg>`
let vezMasc = 0
window.BONECO = (left, top, w = 520, at = 0, extra = '', qual) => { const k = qual ?? (vezMasc++ % 2); const m = MASC[k]; const W = w * 1.2
  return `<div class="bon" data-in="sobe" data-at="${at}" style="left:${left - w * 0.1}px;top:${top - 40 + (k === 1 ? W * 0.08 : 0)}px;width:${W}px;${extra}">${svgMasc(m, k)}</div>` }
// 💬 balão de fala do boneco (história)
window.FALA = (txt, left, top, at, rot = -2, cls = '') => `<div class="balao b ${cls}" data-in="pop" data-at="${at}" data-rot="${rot}" style="left:${left}px;top:${top}px;font-size:50px;max-width:640px">${txt}</div>`
// 🔢 o número grande do passo
window.PASSO = (n, top = 110) => `<div data-in="pop" data-at="0" data-rot="-6" style="position:absolute;left:60px;top:${top}px;width:170px;height:170px;border-radius:50%;background:#FFC400;color:#0C0C0C;border:9px solid #0C0C0C;box-shadow:10px 10px 0 #0C0C0C;display:flex;align-items:center;justify-content:center;font-size:120px;text-shadow:none">${n}</div>`
// 📱 celular com uma tela REAL do jogo (corta pelo alto; top/left/largura em px)
window.FONE = (src, left, top, w, h, at = 0, rot = 0) => `<div class="fone" data-in="sobe" data-at="${at}" data-rot="${rot}" style="left:${left}px;top:${top}px;width:${w}px;height:${h}px"><img src="${src}"></div>`
// 🌐 navegador digitando o site
window.NAV = (top, at) => `<div data-in="sobe" data-at="${at}" style="position:absolute;left:70px;right:70px;top:${top}px;background:#F4ECD6;border:9px solid #0C0C0C;border-radius:34px;box-shadow:12px 12px 0 #0C0C0C;padding:22px 26px;text-shadow:none;color:#0C0C0C">
 <div style="display:flex;gap:14px;margin-bottom:18px"><i style="width:30px;height:30px;border-radius:50%;background:#E8503A;border:4px solid #0C0C0C"></i><i style="width:30px;height:30px;border-radius:50%;background:#FFC400;border:4px solid #0C0C0C"></i><i style="width:30px;height:30px;border-radius:50%;background:#1B7A3D;border:4px solid #0C0C0C"></i></div>
 <div style="background:#fff;border:6px solid #0C0C0C;border-radius:999px;padding:14px 30px;font-size:62px;font-family:Arial,'Noto Color Emoji',sans-serif;font-weight:bold">🔒 <span data-digita="leilaolegends.com" data-at="${at + 0.6}"></span><span data-pisca-cursor>|</span></div></div>`
// 👥 a sala com 20 técnicos (Diego 10/12: "jogam até 20 na mesma sala")
const AV20 = ['😎','🤠','🧔','👩','🧑‍🦱','👨‍🦰','🥸','🤓','😈','👴','👱‍♀️','🧑','😜','🤡','🦁','🐯','🐸','🐵','🙋','🤩']
window.SALA20 = (top, t0) => `<div style="position:absolute;left:110px;top:${top}px;width:860px;display:grid;grid-template-columns:repeat(5,1fr);gap:22px">${AV20.map((e, i) => `<div data-in="pop" data-at="${(t0 + i * 0.08).toFixed(2)}" style="height:150px;border-radius:50%;background:${i === 0 ? '#FFC400' : '#F4ECD6'};border:7px solid #0C0C0C;box-shadow:6px 6px 0 #0C0C0C;display:flex;align-items:center;justify-content:center;font-size:80px">${e}</div>`).join('')}</div>`
// ⚽ campinho 4-3-3 enchendo
window.TIME433 = (top, t0, passo, nomes) => {
  const pos = [[470, 760], [190, 600], [370, 640], [570, 640], [750, 600], [250, 420], [470, 440], [690, 420], [230, 200], [470, 160], [710, 200]]
  return `<div style="position:absolute;left:120px;top:${top}px;width:840px;height:900px;border:10px solid #0C0C0C;border-radius:36px;box-shadow:14px 14px 0 #0C0C0C;background:repeating-linear-gradient(0deg,#1B7A3D 0 90px,#16692f 90px 180px);overflow:hidden">
   <div style="position:absolute;left:0;right:0;top:445px;border-top:5px solid rgba(255,255,255,.6)"></div>
   <div style="position:absolute;left:320px;top:345px;width:200px;height:200px;border:5px solid rgba(255,255,255,.6);border-radius:50%"></div>
   ${pos.map(([x, y], i) => `<div class="vaga" style="left:${x - 75}px;top:${y - 75}px"></div><div class="vaga cheia" data-in="pop" data-at="${t0 + i * passo}" style="left:${x - 75}px;top:${y - 75}px;font-size:${nomes[i].length > 7 ? 30 : 38}px;text-align:center;line-height:1">${nomes[i]}</div>`).join('')}
  </div>`
}
// 🌐 ONDE JOGAR (sempre depois da explicação): não baixa nada → digita o site → até 20 amigos
window.ONDE = (amigos = true) => [
 { dur: 4.4, html: `
  <div class="big" style="top:170px;font-size:100px">E PRA JOGAR?</div>
  <div data-in="pop" data-at="0.5" style="position:absolute;left:0;right:0;top:470px;text-align:center;font-size:300px">📲</div>
  <div data-in="zoom" data-at="1.1" data-flash=".4" style="position:absolute;left:340px;top:470px;width:400px;height:400px;border-radius:50%;border:34px solid #E8503A"><div style="position:absolute;left:50%;top:-20px;bottom:-20px;width:34px;margin-left:-17px;background:#E8503A;transform:rotate(45deg)"></div></div>
  <div class="big" style="top:1000px;font-size:120px"><span class="verm">NÃO PRECISA</span><br>BAIXAR NADA</div>` },
 { dur: 4.8, html: `
  <div class="big" style="top:200px;font-size:96px">ABRE O <span class="ouro">NAVEGADOR</span><br>E DIGITA</div>
  ${NAV(640, 0.3)}
  <div class="big" style="top:1180px"><span class="chip" data-in="pop" data-at="2.4">📱 celular</span><span class="chip" data-in="pop" data-at="2.7">💻 computador</span></div>` },
]
// 🔚 fecho
window.FIM = (botao) => ({ dur: 6, html: `
 <img class="logo" src="@/logo-ll.webp" data-in="pop" data-at="0" style="top:170px">
 <div class="big ouro" style="top:450px;font-size:150px;line-height:.92">LEILÃO<br>LEGENDS</div>
 <div class="big" style="top:760px;font-size:50px">O PRIMEIRO JOGO DE LEILÃO DO FUTEBOL</div>
 <div class="big" style="top:880px"><span class="tag verde">✅ GRÁTIS</span>&nbsp;&nbsp;<span class="tag">🌐 SEM BAIXAR</span></div>
 <div class="btn" data-in="pop" data-at="1.4" data-pulsa="1" style="top:1090px">${botao}</div>
 <div class="big" style="top:1350px;font-size:70px;letter-spacing:3px;text-transform:none">leilaolegends.com</div>
 <div class="big ouro" style="top:1460px;font-size:50px;text-transform:none">@leilaolegendscom</div>` })
