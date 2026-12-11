// 🎓 ONLINE 3 — "OS MODOS DA SALA ONLINE"
window.CENAS = [
 { dur: 4.8, html: `
  <div class="big" style="top:120px;font-size:90px">SALA ONLINE NÃO É<br>SÓ <span class="ouro">UM JOGO</span></div>
  ${BONECO(280, 640, 520, 0.2)}
  ${FALA('OLHA QUANTOS MODOS! 👇', 150, 520, 1.8, -3)}` },
 { dur: 5.4, html: `${PASSO(1)}
  <div class="big" style="top:130px;left:250px;font-size:80px;text-align:left">⚡ SALA <span class="ouro">RÁPIDA</span></div>
  <div class="big" style="top:360px;font-size:62px">LEILÃO + CAMPEONATO<br>NUMA NOITE SÓ</div>
  <div class="big" style="top:640px"><span class="chip on" data-in="pop" data-at="0.8">🏆 Liga</span><span class="chip" data-in="pop" data-at="1.1">⭐ Champions</span></div>
  <div class="big" style="top:800px"><span class="chip" data-in="pop" data-at="1.4">🌍 Copa do Mundo</span><span class="chip" data-in="pop" data-at="1.7">🏆 Libertadores</span></div>
  <img class="carta" src="c-romario.png" data-in="flip" data-at="2.0" data-rot="-7" data-bob="1" style="left:150px;top:1010px;width:340px">
  <img class="carta" src="c-zico.png" data-in="flip" data-at="2.4" data-rot="7" data-bob="1" style="left:590px;top:1030px;width:340px">` },
 { dur: 5.4, html: `${PASSO(2)}
  <div class="big" style="top:130px;left:250px;font-size:80px;text-align:left">🏆 LIGA DA <span class="ouro">TURMA</span></div>
  <div class="big" style="top:380px;font-size:66px">UMA LIGA SÓ COM<br>OS SEUS AMIGOS…</div>
  <div class="big ouro" data-in="zoom" data-at="1.6" data-flash=".3" style="top:700px;font-size:120px">QUE NÃO<br>ACABA!</div>
  ${BONECO(300, 1140, 480, 0.3)}` },
 { dur: 5.8, html: `${PASSO(3)}
  <div class="big" style="top:130px;left:250px;font-size:80px;text-align:left">📋 LIGA <span class="ouro">DRAFT</span></div>
  <div class="big" style="top:380px;font-size:62px">TODO MUNDO COMEÇA FRACO…</div>
  <div class="big" data-in="pop" data-at="1.4" style="top:540px;font-size:62px">E A CADA TEMPORADA TEM<br>A <span class="ouro">NOITE DO DRAFT</span></div>
  <div class="coberta" data-in="flip" data-at="2.4" style="top:820px">?</div>` },
 { dur: 5.6, html: `${PASSO(4)}
  <div class="big" style="top:110px;left:250px;font-size:74px;text-align:left">VOCÊ ESCOLHE O<br><span class="ouro">JEITO DO LANCE</span></div>
  <div class="linha" data-in="esq" data-at="0.4" style="top:520px"><i>✉️</i> ENVELOPE ÀS CEGAS</div>
  <div class="linha" data-in="dir" data-at="0.9" style="top:700px"><i>🐊</i> TOCAIA</div>
  <div class="linha top" data-in="esq" data-at="1.4" style="top:880px"><i>🔨</i> PREGÃO AO VIVO</div>
  <div class="linha" data-in="dir" data-at="1.9" style="top:1060px"><i>🧱</i> LEILÃO DE CLUBES</div>
  ${BONECO(620, 1260, 380, 0.5)}` },
 { dur: 5.0, html: `
  <div class="big" style="top:110px;font-size:84px">TUDO ISSO COM<br>ATÉ <span class="ouro">20 AMIGOS</span></div>
  ${SALA20(470, 0.3)}` },
 ...ONDE(),
 FIM('📲 ESCOLHE O MODO E CHAMA A TURMA'),
]

window.DUR_NARRA=[4.24, 7.14, 4.48, 5.28, 6.32, 3.28, 2.72, 3.45, 4.37]
