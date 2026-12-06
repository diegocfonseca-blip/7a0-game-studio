// 🎬 REELS 7 — "VOCÊ CONTRA 35 AMIGOS" (foco: seguidores no Instagram; explicativo)
window.CENAS = [
 { dur: 5, html: `
  <div class="big" style="top:170px;font-size:100px">VOCÊ E <span class="ouro">35 AMIGOS</span></div>
  <div class="big" style="top:420px;font-size:100px">100 🪙 PRA CADA</div>
  <div class="big verm" data-in="zoom" data-at="1.8" data-rot="-4" data-flash=".5" style="top:700px;font-size:150px;text-shadow:0 0 30px rgba(232,80,58,.6),8px 8px 0 #000">SÓ UM<br>CAMPEÃO</div>
  <div data-in="pop" data-at="2.6" style="position:absolute;left:0;right:0;top:1140px;text-align:center;font-size:280px">🏆</div>` },
 { dur: 5.4, html: `${PASSO(1)}
  <div class="big" style="top:330px;font-size:92px">LANCE NO<br><span class="ouro">ENVELOPE</span></div>
  <img class="carta" src="c-garrincha.png" data-in="flip" data-at="0.3" data-rot="-4" style="left:330px;top:620px;width:420px">
  <div class="linha cinza" data-in="esq" data-at="1.6" style="top:1290px"><i>🫵</i>VOCÊ<b>🔒 ??</b></div>
  <div class="linha cinza" data-in="dir" data-at="2.2" style="top:1450px"><i>😈</i>SEU AMIGO<b>🔒 ??</b></div>` },
 { dur: 4.6, html: `${PASSO(2)}
  <div class="big" style="top:300px;font-size:90px">ABRE OS<br><span class="ouro">ENVELOPES</span></div>
  <div class="linha cinza" data-in="esq" data-at="0.4" style="top:800px"><i>🫵</i>VOCÊ<b>38</b></div>
  <div class="linha top" data-in="dir" data-at="1.3" data-flash=".4" style="top:970px"><i>😈</i>SEU AMIGO<b>39</b></div>
  <div class="big verm" data-in="zoom" data-at="2.6" data-rot="-5" data-flash=".6" style="top:1230px;font-size:180px;text-shadow:0 0 30px rgba(232,80,58,.6),8px 8px 0 #000">😱 QUASE!</div>` },
 { dur: 4.4, html: `${PASSO(3)}
  <div class="big" style="top:300px;font-size:86px">MONTA O <span class="ouro">TIME</span></div>
  ${TIME433(500, 0.3, 0.2, ['GOL', 'LAT', 'ZAG', 'ZAG', 'LAT', 'MEI', 'MEI', 'MEI', 'ATA', 'ATA', 'ATA'])}` },
 { dur: 6.4, html: `
  ${PASSO(4, 70)}
  <div class="big" style="top:70px;font-size:80px">E VÊ ELE<br><span class="ouro">JOGAR NO 2D</span></div>
  <div class="campo" data-in="sobe" data-at="0" style="top:330px"><img data-campo="B" data-de="0"></div>` },
 { dur: 5, html: `
  <div class="big" style="top:160px;font-size:92px">E A <span class="ouro">ZOEIRA</span><br>NO CHAT 😂</div>
  <div class="msg" data-in="esq" data-at="0.4" style="left:60px;top:600px"><b>Amigo 1</b>paguei 39 no Garrincha e ganhei kkkk</div>
  <div class="msg" data-in="dir" data-at="1.3" style="left:300px;top:830px"><b>Você</b>foi por 1 moeda 😤</div>
  <div class="msg" data-in="esq" data-at="2.2" style="left:60px;top:1040px"><b>Amigo 2</b>revanche AGORA 🔨</div>
  <div class="big" data-in="pop" data-at="3.2" style="top:1380px"><span class="tag">👥 ATÉ 36 NA SALA</span></div>` },
 { ...FIM('🔔 SIGA PRA NÃO PERDER', `<div class="big" style="top:1580px;font-size:46px">🌐 JOGA NO NAVEGADOR · SEM BAIXAR NADA</div>`), dur: 7 },
]
