// 🎓 CARREIRA 2 — "O MAPA DO SEU CLUBE"
window.CENAS = [
 { dur: 5.0, html: `
  <div class="big" style="top:110px;font-size:84px">SABIA QUE O SEU CLUBE<br>TEM UM <span class="ouro">BAIRRO INTEIRO</span>?</div>
  ${BONECO(280, 700, 520, 0.2)}
  ${FALA('VEM VER! 🗺️', 200, 560, 1.8, -4)}` },
 { dur: 5.6, html: `${PASSO(1)}
  <div class="big" style="top:110px;left:250px;font-size:74px;text-align:left">NA ABA <span class="ouro">CLUBE</span><br>FICA O MAPA</div>
  ${FONE('_mapa-hoje.jpg', 150, 430, 780, 1076, 0.2, -2)}
  <div class="balao" data-in="pop" data-at="1.8" data-rot="-6" style="left:40px;top:1440px">🌱 CAMPO DE VÁRZEA</div>` },
 { dur: 5.8, html: `${PASSO(2)}
  <div class="big" style="top:110px;left:250px;font-size:74px;text-align:left">O ESTÁDIO <span class="ouro">CRESCE</span><br>DE VERDADE</div>
  ${FONE('_mapa-clube.jpg', 70, 480, 940, 810, 0.2, 2)}
  <div class="balao" data-in="pop" data-at="1.8" data-rot="5" style="right:40px;top:1360px">🏟️ NÍVEL 0 → NÍVEL 5</div>` },
 { dur: 5.2, html: `${PASSO(3)}
  <div class="big" style="top:110px;left:250px;font-size:74px;text-align:left">DÁ PRA <span class="ouro">PASSEAR</span><br>PELO BAIRRO</div>
  <div class="big" style="top:500px"><span class="chip on" data-in="pop" data-at="0.4">🚶 Passear</span></div>
  <div class="big" style="top:680px"><span class="chip" data-in="pop" data-at="0.8">🏠 moradores</span><span class="chip" data-in="pop" data-at="1.1">📣 torcida</span></div>
  <div class="big" style="top:840px"><span class="chip" data-in="pop" data-at="1.4">🌭 ambulantes</span><span class="chip" data-in="pop" data-at="1.7">🚌 ônibus</span></div>
  ${BONECO(300, 1080, 480, 0.3)}` },
 { dur: 6.0, html: `${PASSO(4)}
  <div class="big" style="top:110px;left:250px;font-size:74px;text-align:left">DIA DE JOGO NO<br>SEU ESTÁDIO, EM <span class="ouro">3D</span></div>
  ${FONE('jogo3d.jpg', 220, 430, 640, 1196, 0.2, -2)}
  <div class="balao v" data-in="pop" data-at="2.0" data-rot="6" style="right:30px;top:640px">👥 13.301 TORCEDORES</div>` },
 ...ONDE(),
 FIM('🗺️ CRIA O SEU CLUBE'),
]

window.DUR_NARRA=[4.48, 6.32, 5.68, 4.8, 5.28, 2.8, 3.36, 4.64]
