// 🎬 REELS 2 — "COMO FUNCIONA EM 4 PASSOS" (explicativo, pra quem nunca jogou)
const T = (txt, top = 120, fs = 78) => `<div class="big" style="top:${top}px;left:260px;text-align:left;font-size:${fs}px">${txt}</div>`
window.CENAS = [
 { dur: 4.6, html: `
  <div class="big" style="top:200px"><span class="tag">🤔 NUNCA JOGOU?</span></div>
  <img class="logo" src="@/logo-ll.webp" data-in="pop" data-at="0.4" style="top:430px">
  <div class="big" style="top:760px;font-size:120px">TE EXPLICO EM<br><span class="ouro">4 PASSOS</span></div>
  <div class="big" style="top:1180px;font-size:60px">LEILÃO <span class="ouro">LEGENDS</span> · O JOGO DE LEILÃO DO FUTEBOL</div>` },
 { dur: 5.2, html: `${PASSO(1)}${T('TODO MUNDO COMEÇA<br>COM <span class="ouro">100 MOEDAS</span>')}
  <div style="position:absolute;left:90px;right:90px;top:480px;display:grid;grid-template-columns:1fr 1fr;gap:40px">
   ${['😎 Você', '🤠 Amigo 1', '🧔 Amigo 2', '👩 Amiga 3'].map((n, i) => `<div class="balao b" data-in="pop" data-at="${0.6 + i * 0.4}" style="position:relative;font-size:48px">${n}<br><span style="font-size:80px">🪙 100</span></div>`).join('')}</div>
  <div class="big" style="top:1400px;font-size:64px">O MESMO DINHEIRO PRA TODO MUNDO</div>` },
 { dur: 5.6, html: `${PASSO(2)}${T('AS <span class="ouro">LENDAS</span><br>VÃO A LEILÃO')}
  <img class="carta" src="c-pele.png" data-in="flip" data-at="0.4" data-rot="-7" data-bob="1" style="left:30px;top:470px;width:340px">
  <img class="carta" src="c-zico.png" data-in="flip" data-at="1.1" data-bob="1" style="left:370px;top:430px;width:340px">
  <img class="carta" src="c-romario.png" data-in="flip" data-at="1.8" data-rot="7" data-bob="1" style="left:710px;top:490px;width:340px">
  <div class="balao v" data-in="zoom" data-at="3.0" data-rot="-3" style="left:160px;right:160px;top:1300px">✉️ LANCE ÀS CEGAS</div>
  <div class="big" style="top:1520px;font-size:56px">MAIOR LANCE LEVA · NINGUÉM VÊ O DO OUTRO</div>` },
 { dur: 5.0, html: `${PASSO(3)}${T('MONTE OS SEUS<br><span class="ouro">11 TITULARES</span>')}
  ${TIME433(420, 0.5, 0.24, ['GOL', 'LAT', 'ZAG', 'ZAG', 'LAT', 'MEI', 'Zico', 'MEI', 'ATA', 'Romário', 'Pelé'])}` },
 { dur: 6.6, html: `${PASSO(4, 70)}${T('COMEÇA A <span class="ouro">LIGA</span><br>NO CAMPO 2D', 80, 72)}
  <div class="campo" data-in="sobe" data-at="0.2" style="top:330px"><img data-campo="A" data-de="0" data-at="0.6" data-hold="13,1.6"></div>` },
 { dur: 5.0, html: `
  <div data-in="zoom" data-at="0.1" data-flash=".5" style="position:absolute;left:0;right:0;top:160px;text-align:center;font-size:260px">🏆</div>
  <div class="big ouro" style="top:520px;font-size:110px">CAMPEÃO GANHA<br>CARTA NOVA</div>
  <img class="carta" src="c-garrincha.png" data-in="flip" data-at="1.4" data-bob="1" style="left:330px;top:840px;width:420px">` },
 FIM('🔨 BORA PRO 1º LEILÃO'),
]
