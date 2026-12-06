// 🎬 REELS 6 — "UM TIME SÓ DE LENDAS" (foco: VISITAS NO SITE) · explica primeiro, onde jogar no fim
window.CENAS = [
 { dur: 4.6, html: `
  <div class="big" style="top:150px;font-size:100px">JÁ PENSOU MONTAR<br>UM TIME SÓ DE <span class="ouro">LENDAS?</span></div>
  <img class="carta" src="@/c-maradona.png" data-in="flip" data-at="0.4" data-rot="-7" data-bob="1" style="left:30px;top:620px;width:360px">
  <img class="carta" src="c-pele.png" data-in="flip" data-at="1.0" data-bob="1" style="left:360px;top:560px;width:360px">
  <img class="carta" src="@/c-messi.png" data-in="flip" data-at="1.6" data-rot="7" data-bob="1" style="left:690px;top:630px;width:360px">` },
 { dur: 5, html: `${PASSO(1)}
  <div class="big" style="top:330px;font-size:92px">AS LENDAS VÃO<br>A <span class="ouro">LEILÃO</span></div>
  <img class="carta" src="@/c-ronaldinho.png" data-in="flip" data-at="0.4" data-rot="-7" data-bob="1" style="left:30px;top:720px;width:360px">
  <img class="carta" src="@/c-zidane.png" data-in="flip" data-at="1.0" data-bob="1" style="left:360px;top:660px;width:360px">
  <img class="carta" src="@/c-ronaldo.png" data-in="flip" data-at="1.6" data-rot="7" data-bob="1" style="left:690px;top:730px;width:360px">` },
 { dur: 4.8, html: `${PASSO(2)}
  <div class="big" style="top:330px;font-size:92px">O LANCE É<br><span class="ouro">ÀS CEGAS</span></div>
  <div data-in="pop" data-at="0.4" style="position:absolute;left:0;right:0;top:620px;text-align:center;font-size:300px">✉️</div>
  <div class="balao b" data-in="esq" data-at="1.2" data-rot="-3" style="left:70px;top:1050px">😎 Você · 🔒 ??</div>
  <div class="balao b" data-in="dir" data-at="1.8" data-rot="3" style="left:420px;top:1220px">🤠 Amigo · 🔒 ??</div>
  <div class="big" style="top:1460px;font-size:62px">NINGUÉM VÊ O LANCE DO OUTRO</div>` },
 { dur: 5.4, html: `${PASSO(3)}
  <img class="carta" src="c-pele.png" data-in="pop" data-at="0.1" data-rot="-4" style="left:420px;top:90px;width:400px">
  <div class="linha cinza" data-in="esq" data-at="0.5" style="top:780px"><i>🫵</i>VOCÊ<b>40</b></div>
  <div class="linha top" data-in="dir" data-at="1.6" data-flash=".4" style="top:950px"><i>😈</i>SEU AMIGO<b>41</b></div>
  <div class="big verm" data-in="zoom" data-at="3.0" data-rot="-5" data-flash=".6" style="top:1200px;font-size:180px;text-shadow:0 0 30px rgba(232,80,58,.6),8px 8px 0 #000">😱 QUASE!</div>
  <div class="big" data-in="pop" data-at="3.6" style="top:1460px;font-size:62px">QUEM DÁ MAIS <span class="ouro">LEVA</span></div>` },
 { dur: 4.4, html: `${PASSO(4)}
  <div class="big" style="top:300px;font-size:86px">MONTA OS <span class="ouro">11</span></div>
  ${TIME433(500, 0.3, 0.2, ['GOL', 'LAT', 'ZAG', 'ZAG', 'LAT', 'MEI', 'MEI', 'MEI', 'ATA', 'ATA', 'ATA'])}` },
 { dur: 7, html: `${PASSO(5, 70)}
  <div class="big" style="top:70px;font-size:80px">E VÊ SEU TIME<br><span class="ouro">JOGAR NO 2D</span></div>
  <div class="campo" data-in="sobe" data-at="0" style="top:330px"><img data-campo="A" data-de="0"></div>` },
 ...ONDE(),
 { ...FIM('🌐 ENTRA E JOGA AGORA'), dur: 6.5 },
]
