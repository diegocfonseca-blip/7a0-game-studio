// 🎓 ONLINE 2 — "COMO FUNCIONA O LEILÃO ÀS CEGAS" (história do Pelé por 1 moeda)
window.CENAS = [
 { dur: 5.2, html: `
  <div class="big" style="top:100px;font-size:84px">MEU AMIGO LEVOU O<br><span class="ouro">PELÉ POR 1 MOEDA</span></div>
  <img class="carta" src="c-pele.png" data-in="flip" data-at="0.3" data-rot="-6" data-bob="1" style="left:90px;top:420px;width:420px">
  ${BONECO(500, 700, 520, 0.4)}
  ${FALA('COMO ASSIM?! 😱', 480, 560, 2.2, 4, 'v')}` },
 { dur: 4.8, html: `${PASSO(1)}
  <div class="big" style="top:130px;left:250px;font-size:80px;text-align:left">CADA UM COMEÇA<br>COM <span class="ouro">100 MOEDAS</span></div>
  <div class="big ouro" data-in="zoom" data-at="0.5" style="top:560px;font-size:300px">💰<span data-conta="0,100,0.6,1.4">0</span></div>
  <div class="big" style="top:1150px;font-size:70px">O MESMO DINHEIRO<br>PRA TODO MUNDO</div>` },
 { dur: 5.6, html: `${PASSO(2)}
  <div class="big" style="top:110px;left:250px;font-size:74px;text-align:left">LANCE EM <span class="ouro">SEGREDO</span><br>NINGUÉM VÊ</div>
  ${FONE('lance.png', 250, 430, 580, 1256, 0.2, -2)}
  <div class="balao v" data-in="pop" data-at="2.2" data-rot="8" style="right:40px;top:520px">🔒 ÀS CEGAS</div>` },
 { dur: 6.0, html: `${PASSO(3)}
  <div class="big" style="top:110px;left:250px;font-size:74px;text-align:left">ABRE OS<br><span class="ouro">ENVELOPES</span></div>
  <img class="carta" src="c-pele.png" data-in="pop" data-at="0" style="left:340px;top:360px;width:400px">
  <div class="linha cinza" data-in="esq" data-at="0.9" style="top:1000px"><i>😎</i> VOCÊ <b>40</b></div>
  <div class="linha top" data-in="dir" data-at="1.7" style="top:1170px"><i>🤠</i> ZÉ <b>41</b></div>
  <div class="big ouro" data-in="zoom" data-at="2.8" data-flash=".4" style="top:1380px;font-size:130px">QUASE! 😭</div>` },
 { dur: 5.6, html: `${PASSO(4)}
  <div class="big" style="top:110px;left:250px;font-size:72px;text-align:left">POSIÇÃO POR POSIÇÃO<br>ATÉ FECHAR OS <span class="ouro">11</span></div>
  ${TIME433(470, 0.3, 0.28, ['GOL', 'LAT', 'ZAG', 'ZAG', 'LAT', 'MEI', 'MEI', 'MEI', 'ATA', 'ATA', 'ATA'])}
  <div class="big" data-in="pop" data-at="3.6" style="top:1450px;font-size:62px"><span class="tag vermelha">⚠️ SOBROU PRO GOLEIRO?</span></div>` },
 { dur: 5.8, html: `${PASSO(5)}
  <div class="big" style="top:110px;left:250px;font-size:74px;text-align:left">E O SEU TIME<br><span class="ouro">JOGA DE VERDADE</span></div>
  <div class="campo" data-in="sobe" data-at="0" style="top:440px;height:1180px"><img data-campo="B" data-de="109" data-max="235"></div>` },
 ...ONDE(),
 FIM('🔨 DÁ O SEU LANCE'),
]

window.DUR_NARRA=[5.44, 5.12, 6.02, 6.54, 6.56, 4.24, 2.64, 5.12, 6.56]
