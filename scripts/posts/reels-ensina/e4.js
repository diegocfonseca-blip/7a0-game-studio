// 🎓 CARREIRA 1 — "DA VÁRZEA À SÉRIE A" (como funciona a carreira)
const ESC = (n, a, cor, at) => `<div class="degrau${a ? ' a' : ''}" data-in="degrau" data-at="${at}" style="height:${n}px;background:${cor}">${''}</div>`
window.CENAS = [
 { dur: 5.4, html: `
  <div class="big" style="top:100px;font-size:84px">PEGUEI UM TIME DE<br><span class="ouro">VÁRZEA</span>…</div>
  ${BONECO(280, 700, 520, 0.2)}
  ${FALA('…E LEVEI ATÉ A LIBERTADORES! 🏆', 80, 520, 1.8, -3)}` },
 { dur: 5.6, html: `${PASSO(1)}
  <div class="big" style="top:110px;left:250px;font-size:74px;text-align:left">CRIA O SEU <span class="ouro">CLUBE</span><br>E O SEU PRESIDENTE</div>
  <div data-in="pop" data-at="0.4" style="position:absolute;left:330px;top:470px;width:420px;height:500px;background:linear-gradient(135deg,#1B7A3D 50%,#FFC400 50%);border:12px solid #0C0C0C;border-radius:40px 40px 210px 210px;box-shadow:14px 14px 0 #0C0C0C;display:flex;align-items:center;justify-content:center;font-size:150px;text-shadow:6px 6px 0 #000">SC</div>
  <div class="big" style="top:1040px"><span class="chip" data-in="pop" data-at="1.2">✏️ nome</span><span class="chip" data-in="pop" data-at="1.5">🛡️ escudo</span><span class="chip" data-in="pop" data-at="1.8">🎨 cores</span></div>
  ${BONECO(330, 1240, 420, 2.2)}` },
 { dur: 5.4, html: `${PASSO(2)}
  <div class="big" style="top:110px;left:250px;font-size:74px;text-align:left">A <span class="ouro">CENTRAL</span><br>MOSTRA TUDO</div>
  ${FONE('carreira.png', 250, 420, 580, 1256, 0.2, -2)}
  <div class="balao" data-in="pop" data-at="1.8" data-rot="6" style="right:30px;top:900px">📺 TV · 🤝 PATROCÍNIO</div>` },
 { dur: 5.8, html: `${PASSO(3)}
  <div class="big" style="top:110px;left:250px;font-size:74px;text-align:left">LEILÃO TODO<br><span class="ouro">FIM DE TEMPORADA</span></div>
  <img class="carta" src="c-garrincha.png" data-in="flip" data-at="0.4" data-rot="-8" data-bob="1" style="left:40px;top:480px;width:340px">
  <img class="carta" src="c-rivaldo.png" data-in="flip" data-at="0.8" data-bob="1" style="left:370px;top:440px;width:340px">
  <img class="carta" src="c-zico.png" data-in="flip" data-at="1.2" data-rot="8" data-bob="1" style="left:700px;top:490px;width:340px">
  <div class="big" data-in="pop" data-at="2.4" style="top:1120px;font-size:66px">CONTRATA <span class="ouro">LENDAS</span>,<br>VENDE QUEM NÃO RENDE</div>` },
 { dur: 6.0, html: `${PASSO(4)}
  <div class="big" style="top:110px;left:250px;font-size:74px;text-align:left">SOBE DIVISÃO<br>POR <span class="ouro">DIVISÃO</span></div>
  <div class="escada" style="top:520px;height:820px">
   <div class="degrau" data-in="degrau" data-at="0.3" style="height:220px">V</div>
   <div class="degrau" data-in="degrau" data-at="0.7" style="height:340px">D</div>
   <div class="degrau" data-in="degrau" data-at="1.1" style="height:460px">C</div>
   <div class="degrau" data-in="degrau" data-at="1.5" style="height:580px">B</div>
   <div class="degrau a" data-in="degrau" data-at="1.9" style="height:700px">A</div>
  </div>
  <div class="big ouro" data-in="zoom" data-at="2.8" data-flash=".4" style="top:1420px;font-size:100px">SÉRIE A! 🏆</div>` },
 { dur: 5.4, html: `${PASSO(5)}
  <div class="big" style="top:110px;left:250px;font-size:74px;text-align:left">E AS <span class="ouro">COPAS</span></div>
  <div class="linha" data-in="esq" data-at="0.3" style="top:470px"><i>🏆</i> COPA DO BRASIL</div>
  <div class="linha top" data-in="dir" data-at="0.8" style="top:650px"><i>🌎</i> LIBERTADORES</div>
  <div class="linha" data-in="esq" data-at="1.3" style="top:830px"><i>⭐</i> CHAMPIONS</div>
  <div class="linha" data-in="dir" data-at="1.8" style="top:1010px"><i>🌍</i> COPA DO MUNDO</div>
  ${BONECO(620, 1250, 380, 0.5)}` },
 { dur: 5.0, html: `
  <div class="big" style="top:150px;font-size:84px">PREFERE TIME<br><span class="ouro">DE VERDADE?</span></div>
  <div class="big" data-in="zoom" data-at="0.8" data-flash=".3" style="top:520px;font-size:110px"><span class="tag verde">🇧🇷 BRASIL OFICIAL</span></div>
  <div class="big" style="top:800px;font-size:62px">PEGA O SEU CLUBE DO<br>CORAÇÃO, DA SÉRIE A À D</div>
  ${BONECO(300, 1130, 480, 0.4)}` },
 ...ONDE(),
 FIM('🏆 CRIA O SEU CLUBE'),
]

window.DUR_NARRA=[5.04, 6.08, 6.24, 5.6, 6.56, 6.4, 4.56, 2.72, 3.36, 4.48]
