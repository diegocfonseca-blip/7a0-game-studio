// 🎓 CARREIRA 3 — "DIA DE JOGO: PLACAR, 2D OU 3D"
window.CENAS = [
 { dur: 5.0, html: `
  <div class="big" style="top:110px;font-size:90px">DIA DE <span class="ouro">JOGO</span><br>NA CARREIRA ⚽</div>
  ${BONECO(280, 680, 520, 0.2)}
  ${FALA('VOCÊ ESCOLHE COMO VER! 👀', 90, 540, 1.8, -3)}` },
 { dur: 5.4, html: `${PASSO(1)}
  <div class="big" style="top:110px;left:250px;font-size:74px;text-align:left">A CENTRAL<br><span class="ouro">PERGUNTA</span></div>
  <div class="linha" data-in="esq" data-at="0.4" style="top:500px"><i>📋</i> SÓ O PLACAR</div>
  <div class="linha top" data-in="dir" data-at="0.9" style="top:690px"><i>📺</i> CAMPO 2D</div>
  <div class="linha" data-in="esq" data-at="1.4" style="top:880px;background:#FFC400"><i>🏟️</i> ESTÁDIO 3D</div>
  ${BONECO(300, 1130, 480, 0.4)}` },
 { dur: 6.0, html: `${PASSO(2)}
  <div class="big" style="top:110px;left:250px;font-size:74px;text-align:left">NO <span class="ouro">2D</span>, LANCE<br>POR LANCE</div>
  <div class="campo" data-in="sobe" data-at="0" style="top:440px;height:1180px"><img data-campo="A" data-de="0"></div>` },
 { dur: 5.6, html: `${PASSO(3)}
  <div class="big" style="top:110px;left:250px;font-size:74px;text-align:left">NO <span class="ouro">3D</span>, CÂMERA<br>DE TV</div>
  ${FONE('jogo3d.jpg', 220, 430, 640, 1196, 0.2, 2)}` },
 { dur: 5.6, html: `${PASSO(4)}
  <div class="big" style="top:110px;left:250px;font-size:74px;text-align:left">NO INTERVALO,<br><span class="ouro">VOCÊ MEXE</span></div>
  <div class="linha" data-in="esq" data-at="0.4" style="top:500px"><i>🔁</i> TROCA QUEM CANSOU</div>
  <div class="linha" data-in="dir" data-at="0.9" style="top:690px"><i>🧩</i> MUDA A TÁTICA</div>
  <div class="linha top" data-in="esq" data-at="1.4" style="top:880px"><i>📣</i> E VIRA O JOGO</div>
  ${BONECO(300, 1130, 480, 0.4)}` },
 { dur: 5.2, html: `${PASSO(5)}
  <div class="big" style="top:110px;left:250px;font-size:74px;text-align:left">PÊNALTI DECISIVO?<br><span class="ouro">VOCÊ BATE</span></div>
  <div data-in="pop" data-at="0.4" style="position:absolute;left:0;right:0;top:520px;text-align:center;font-size:360px">🥅</div>
  <div data-in="zoom" data-at="1.3" style="position:absolute;left:470px;top:1000px;font-size:160px">⚽</div>
  <div class="big ouro" data-in="zoom" data-at="2.4" data-flash=".5" style="top:1280px;font-size:150px">GOOOL!</div>` },
 ...ONDE(),
 FIM('⚽ CRIA O SEU CLUBE'),
]

window.DUR_NARRA=[4.48, 5.92, 6.0, 5.28, 5.84, 5.44, 2.8, 3.36, 4.4]
