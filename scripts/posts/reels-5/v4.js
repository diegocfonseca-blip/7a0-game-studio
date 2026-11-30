// 🎬 REELS 4 — "ADIVINHA A LENDA" (quiz de pistas: a carta coberta do pregão)
const pista = (n, txt, top, at) => `<div class="pista" data-in="esq" data-at="${at}" data-flash=".25" style="top:${top}px"><small>PISTA ${n}</small>${txt}</div>`
window.CENAS = [
 { dur: 4.4, html: `
  <div class="big" style="top:150px"><span class="tag">🕵️ ADIVINHA A LENDA</span></div>
  <div class="coberta" data-in="pop" data-at="0.3" data-bob="1" style="top:420px">❓</div>
  <div class="big" style="top:1300px;font-size:90px">VOCÊ TEM<br><span class="ouro">3 PISTAS</span></div>` },
 { dur: 9.6, html: `
  <div class="coberta" style="top:110px;width:400px;height:560px;left:340px;font-size:220px">❓</div>
  ${pista(1, '⚽ ATACANTE', 760, 0.3)}${pista(2, '🇧🇷 BRASIL · ANOS 90', 980, 1.8)}${pista(3, 'BAIXINHO · CAMISA 11 · CAMPEÃO DO MUNDO EM 94', 1200, 3.4)}
  <div class="balao v" data-in="zoom" data-at="6.6" data-rot="-3" style="left:150px;right:150px;top:1580px">💬 COMENTA ANTES DE VIRAR!</div>` },
 { dur: 3.6, html: `
  <img class="carta" src="c-romario.png" data-in="flip" data-at="0.2" data-bob="1" style="left:250px;top:240px;width:580px">
  <div class="big ouro" data-in="zoom" data-at="0.8" data-flash=".6" style="top:1150px;font-size:170px">ROMÁRIO! 👑</div>` },
 { dur: 7.6, html: `
  <div class="big" style="top:110px;font-size:92px">AGORA A <span class="verm" style="text-shadow:6px 6px 0 #000">DIFÍCIL</span> 😈</div>
  <div class="coberta" style="top:290px;width:360px;height:504px;left:360px;font-size:200px">❓</div>
  ${pista(1, '🎩 MEIA', 860, 0.8)}${pista(2, '🇦🇷 ARGENTINA · ANOS 80', 1060, 2.2)}${pista(3, '✋ GOL COM A MÃO', 1260, 3.6)}` },
 { dur: 3.6, html: `
  <img class="carta" src="@/c-maradona.png" data-in="flip" data-at="0.2" data-bob="1" style="left:250px;top:240px;width:580px">
  <div class="big ouro" data-in="zoom" data-at="0.8" data-flash=".6" style="top:1150px;font-size:160px">MARADONA! 👑</div>` },
 { dur: 6.4, html: `
  <div class="big" style="top:140px;font-size:84px">NO PREGÃO A CARTA<br>VEM <span class="ouro">COBERTA</span></div>
  <div class="coberta" data-in="pop" data-at="0.3" data-bob="1" style="top:440px;left:200px">❓</div>
  <div class="balao" data-in="pop" data-at="1.4" data-rot="6" style="left:640px;top:520px">LENDA<br>OU NÃO?</div>
  <div class="balao v" data-in="pop" data-at="2.2" data-rot="-5" style="left:40px;top:1040px">🔨 DOU-LHE<br>UMA…</div>
  <div class="big" style="top:1470px;font-size:66px">QUEM ENTENDE DE FUTEBOL<br><span class="ouro">LEVA VANTAGEM</span></div>` },
 FIM('🕵️ QUANTAS VOCÊ ACERTOU?', `<div class="big" data-in="pop" data-at="2.4" style="top:1600px;font-size:56px">💬 COMENTA AÍ!</div>`),
]
