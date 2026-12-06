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
// 🌐 o "ONDE JOGAR" (sempre DEPOIS da explicação — pedido do Diego 06/12): sem baixar nada → navegador → site → até 36 amigos
window.NAV = (top, at) => `<div data-in="sobe" data-at="${at}" style="position:absolute;left:70px;right:70px;top:${top}px;background:#F4ECD6;border:9px solid #0C0C0C;border-radius:34px;box-shadow:12px 12px 0 #0C0C0C;padding:22px 26px;text-shadow:none;color:#0C0C0C">
 <div style="display:flex;gap:14px;margin-bottom:18px"><i style="width:30px;height:30px;border-radius:50%;background:#E8503A;border:4px solid #0C0C0C"></i><i style="width:30px;height:30px;border-radius:50%;background:#FFC400;border:4px solid #0C0C0C"></i><i style="width:30px;height:30px;border-radius:50%;background:#1B7A3D;border:4px solid #0C0C0C"></i></div>
 <div style="background:#fff;border:6px solid #0C0C0C;border-radius:999px;padding:14px 30px;font-size:62px;font-family:Arial,'Noto Color Emoji',sans-serif;font-weight:bold">🔒 <span data-digita="leilaolegends.com" data-at="${at + 0.6}"></span><span data-pisca-cursor>|</span></div></div>`
const AV36 = ['😎','🤠','🧔','👩','🧑‍🦱','👨‍🦰','🥸','🤓','😈','👴','👱‍♀️','🧑','😜','🤡','👲','🧕','🦁','🐯','🐸','🐵','👨‍🦲','👩‍🦰','🙋','🧑‍🎤','😤','🤩','👦','👧','🥷','🦸','🧙','🐻','🐶','🦊','🐼','🐔']
window.SALA36 = (top, t0) => `<div style="position:absolute;left:110px;top:${top}px;width:860px;display:grid;grid-template-columns:repeat(6,1fr);gap:16px">${AV36.map((e, i) => `<div data-in="pop" data-at="${(t0 + i * 0.06).toFixed(2)}" style="height:124px;border-radius:50%;background:${i === 0 ? '#FFC400' : '#F4ECD6'};border:6px solid #0C0C0C;box-shadow:5px 5px 0 #0C0C0C;display:flex;align-items:center;justify-content:center;font-size:64px">${e}</div>`).join('')}</div>`
window.ONDE = () => [
 { dur: 4.4, html: `
  <div class="big" style="top:170px;font-size:100px">E PRA JOGAR?</div>
  <div data-in="pop" data-at="0.5" style="position:absolute;left:0;right:0;top:470px;text-align:center;font-size:300px">📲</div>
  <div data-in="zoom" data-at="1.1" data-flash=".4" style="position:absolute;left:340px;top:470px;width:400px;height:400px;border-radius:50%;border:34px solid #E8503A"><div style="position:absolute;left:50%;top:-20px;bottom:-20px;width:34px;margin-left:-17px;background:#E8503A;transform:rotate(45deg)"></div></div>
  <div class="big" style="top:1000px;font-size:120px"><span class="verm">NÃO PRECISA</span><br>BAIXAR NADA</div>` },
 { dur: 4.8, html: `
  <div class="big" style="top:200px;font-size:96px">ABRE O <span class="ouro">NAVEGADOR</span><br>E DIGITA</div>
  ${NAV(640, 0.3)}
  <div class="big" style="top:1180px"><span class="chip" data-in="pop" data-at="2.4">📱 celular</span><span class="chip" data-in="pop" data-at="2.7">💻 computador</span></div>` },
 { dur: 4.8, html: `
  <div class="big" style="top:200px;font-size:92px">CRIA A SALA E CHAMA<br>ATÉ <span class="ouro">35 AMIGOS</span></div>
  ${SALA36(560, 0.3)}
  <div class="big" data-in="pop" data-at="2.8" style="top:1560px"><span class="tag">👥 36 NA MESMA SALA</span></div>` },
]
