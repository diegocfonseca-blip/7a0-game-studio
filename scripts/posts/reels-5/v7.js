// 🎬 REELS 7 — "QUEM LEVA O PELÉ?" (foco: SEGUIDORES) · explica primeiro, onde jogar no fim
window.CENAS = [
 { dur: 4.6, html: `
  <div class="big" style="top:150px;font-size:100px">VOCÊ E SEUS AMIGOS<br>BRIGANDO PELAS <span class="ouro">LENDAS</span></div>
  <img class="carta" src="c-romario.png" data-in="flip" data-at="0.4" data-rot="-7" data-bob="1" style="left:30px;top:620px;width:360px">
  <img class="carta" src="@/c-cr7.png" data-in="flip" data-at="1.0" data-bob="1" style="left:360px;top:560px;width:360px">
  <img class="carta" src="c-zico.png" data-in="flip" data-at="1.6" data-rot="7" data-bob="1" style="left:690px;top:630px;width:360px">` },
 { dur: 5, html: `${PASSO(1)}
  <div class="big" style="top:330px;font-size:92px">UMA LENDA<br>APARECE</div>
  <div class="coberta" data-in="pop" data-at="0.3" data-some="2.2" style="top:720px">?</div>
  <img class="carta" src="c-garrincha.png" data-in="flip" data-at="2.3" style="left:280px;top:720px;width:520px">` },
 { dur: 4.8, html: `${PASSO(2)}
  <div class="big" style="top:330px;font-size:92px">CADA UM DÁ O LANCE<br><span class="ouro">ESCONDIDO</span> ✉️</div>
  <div class="linha cinza" data-in="esq" data-at="0.6" style="top:800px"><i>😎</i>VOCÊ<b>🔒 ??</b></div>
  <div class="linha cinza" data-in="dir" data-at="1.1" style="top:970px"><i>🤠</i>AMIGO 1<b>🔒 ??</b></div>
  <div class="linha cinza" data-in="esq" data-at="1.6" style="top:1140px"><i>🧔</i>AMIGO 2<b>🔒 ??</b></div>` },
 { dur: 5, html: `${PASSO(3)}
  <div class="big" style="top:300px;font-size:90px">ABRE OS<br><span class="ouro">ENVELOPES</span></div>
  <div class="linha cinza" data-in="esq" data-at="0.4" style="top:740px"><i>🧔</i>AMIGO 2<b>22</b></div>
  <div class="linha cinza" data-in="esq" data-at="1.0" style="top:900px"><i>😎</i>VOCÊ<b>38</b></div>
  <div class="linha top" data-in="dir" data-at="1.8" data-flash=".4" style="top:1060px"><i>🤠</i>AMIGO 1<b>39</b></div>
  <div class="big verm" data-in="zoom" data-at="3.0" data-rot="-5" data-flash=".6" style="top:1300px;font-size:170px;text-shadow:0 0 30px rgba(232,80,58,.6),8px 8px 0 #000">😱 POR 1!</div>` },
 { dur: 4.4, html: `${PASSO(4)}
  <div class="big" style="top:300px;font-size:86px">MONTA O <span class="ouro">TIME</span></div>
  ${TIME433(500, 0.3, 0.2, ['GOL', 'LAT', 'ZAG', 'ZAG', 'LAT', 'MEI', 'MEI', 'MEI', 'ATA', 'ATA', 'ATA'])}` },
 { dur: 6.6, html: `${PASSO(5, 70)}
  <div class="big" style="top:70px;font-size:80px">E O JOGO RODA<br><span class="ouro">NO CAMPO 2D</span></div>
  <div class="campo" data-in="sobe" data-at="0" style="top:330px"><img data-campo="B" data-de="0"></div>` },
 { dur: 4.6, html: `
  <div class="big" style="top:160px;font-size:92px">E A <span class="ouro">ZOEIRA</span><br>NO CHAT 😂</div>
  <div class="msg" data-in="esq" data-at="0.4" style="left:60px;top:600px"><b>Amigo 1</b>levei o Garrincha por 39 kkkk</div>
  <div class="msg" data-in="dir" data-at="1.3" style="left:300px;top:830px"><b>Você</b>foi por 1 moeda 😤</div>
  <div class="msg" data-in="esq" data-at="2.2" style="left:60px;top:1040px"><b>Amigo 2</b>revanche AGORA 🔨</div>` },
 ...ONDE(),
 { ...FIM('🔔 SIGA A GENTE'), dur: 6.5 },
]
