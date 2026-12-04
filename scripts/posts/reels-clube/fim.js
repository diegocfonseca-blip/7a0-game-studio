// 🔚 cena final de todos os reels (o mesmo fecho do "Quanto você pagaria?")
window.FIM = (botao, extra = '') => ({ dur: 6.5, html: `
 <img class="logo" src="@/logo-ll.webp" data-in="pop" data-at="0" style="top:170px">
 <div class="big ouro" style="top:450px;font-size:150px;line-height:.92">LEILÃO<br>LEGENDS</div>
 <div class="big" style="top:760px;font-size:50px">O PRIMEIRO JOGO DE LEILÃO DO FUTEBOL</div>
 <div class="big" style="top:880px"><span class="tag verde">✅ GRÁTIS</span>&nbsp;&nbsp;<span class="tag">📱 NO CELULAR</span></div>
 <div class="btn" data-in="pop" data-at="1.6" data-pulsa="1" style="top:1090px">${botao}</div>
 <div class="big" style="top:1350px;font-size:70px;letter-spacing:3px">leilaolegends.com</div>
 <div class="big ouro" style="top:1460px;font-size:50px">@leilaolegendscom</div>${extra}` })
// ⚽ campinho com 11 vagas (4-3-3); `cheias` = quantas já vieram do leilão, `t0`/`passo` = quando cada uma enche
window.TIME433 = (top, t0, passo, nomes) => {
  const pos = [[470, 760], [190, 600], [370, 640], [570, 640], [750, 600], [250, 420], [470, 440], [690, 420], [230, 200], [470, 160], [710, 200]]
  return `<div style="position:absolute;left:120px;top:${top}px;width:840px;height:900px;border:10px solid #0C0C0C;border-radius:36px;box-shadow:14px 14px 0 #0C0C0C;background:repeating-linear-gradient(0deg,#1B7A3D 0 90px,#16692f 90px 180px);overflow:hidden">
   <div style="position:absolute;left:0;right:0;top:445px;border-top:5px solid rgba(255,255,255,.6)"></div>
   <div style="position:absolute;left:320px;top:345px;width:200px;height:200px;border:5px solid rgba(255,255,255,.6);border-radius:50%"></div>
   ${pos.map(([x, y], i) => `<div class="vaga" style="left:${x - 75 - 120 + 120}px;top:${y - 75}px"></div><div class="vaga cheia" data-in="pop" data-at="${t0 + i * passo}" style="left:${x - 75}px;top:${y - 75}px;font-size:${nomes[i].length > 7 ? 30 : 38}px;text-align:center;line-height:1">${nomes[i]}</div>`).join('')}
  </div>`
}
// 🔢 o número grande do passo (padrão explicativo)
window.PASSO = (n, top = 110) => `<div data-in="pop" data-at="0" data-rot="-6" style="position:absolute;left:60px;top:${top}px;width:170px;height:170px;border-radius:50%;background:#FFC400;color:#0C0C0C;border:9px solid #0C0C0C;box-shadow:10px 10px 0 #0C0C0C;display:flex;align-items:center;justify-content:center;font-size:120px;text-shadow:none">${n}</div>`
