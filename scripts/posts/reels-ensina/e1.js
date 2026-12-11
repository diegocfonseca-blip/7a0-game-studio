// 🎓 ONLINE 1 — "JOGA COM ATÉ 20 AMIGOS" (como criar a sala, passo a passo)
window.CENAS = [
 { dur: 5.0, html: `
  <div class="big" style="top:110px;font-size:88px">SEXTA À NOITE,<br><span class="ouro">GRUPO DA TURMA…</span></div>
  <div class="msg" data-in="esq" data-at="0.3" style="left:60px;top:420px"><b>Zé</b>bora jogar alguma coisa? 🤔</div>
  <div class="msg" data-in="dir" data-at="1.1" style="right:60px;top:600px;background:#DCF8C6"><b>Léo</b>todo mundo junto, sem baixar nada</div>
  ${BONECO(280, 900, 520, 0.2)}
  ${FALA('EU TENHO A RESPOSTA! 😎', 120, 800, 2.4, -4)}` },
 { dur: 5.2, html: `${PASSO(1)}
  <div class="big" style="top:130px;left:250px;font-size:80px;text-align:left">ABRE O <span class="ouro">NAVEGADOR</span></div>
  ${NAV(520, 0.3)}
  <div class="big" data-in="zoom" data-at="2.6" data-flash=".3" style="top:1000px"><span class="tag vermelha">🚫 NÃO BAIXA NADA</span></div>
  ${BONECO(560, 1230, 420, 0.4)}` },
 { dur: 5.0, html: `${PASSO(2)}
  <div class="big" style="top:130px;left:250px;font-size:80px;text-align:left">TOCA EM<br><span class="ouro">CRIAR SALA</span></div>
  ${FONE('criar.png', 230, 420, 620, 1395, 0.2, -3)}
  <div class="balao" data-in="pop" data-at="1.6" data-rot="6" style="right:40px;top:1050px">⚡ RÁPIDO</div>` },
 { dur: 5.6, html: `${PASSO(3)}
  <div class="big" style="top:110px;left:250px;font-size:74px;text-align:left">MANDA O CÓDIGO<br>NO <span class="ouro">GRUPO</span></div>
  ${SALA20(460, 0.4)}
  <div class="big" data-in="zoom" data-at="2.6" data-flash=".35" style="top:1430px;font-size:110px">ATÉ <span class="ouro">20</span> NA SALA!</div>` },
 { dur: 5.8, html: `${PASSO(4)}
  <div class="big" style="top:110px;left:250px;font-size:74px;text-align:left">O LEILÃO DAS<br><span class="ouro">LENDAS</span> AO VIVO</div>
  <div class="fone" style="left:250px;width:580px;height:1256px;top:440px">
   <img src="@/z-pa04.png">
   <img src="@/z-pa08.png" data-in="corte" data-at="0.6" style="position:absolute;left:0;top:0">
   <img src="@/z-pa16.png" data-in="corte" data-at="1.3" style="position:absolute;left:0;top:0">
   <img src="@/z-pa18.png" data-in="corte" data-at="2.0" style="position:absolute;left:0;top:0">
   <img src="@/z-pa21.png" data-in="corte" data-at="2.8" style="position:absolute;left:0;top:0">
  </div>
  <div class="balao b" data-in="esq" data-at="0.6" data-rot="-4" style="left:30px;top:700px;font-size:46px">😈 +10!</div>
  <div class="balao b" data-in="dir" data-at="1.4" data-rot="4" style="right:30px;top:880px;font-size:46px">🤠 +5!</div>
  <div class="big verm" data-in="zoom" data-at="3.0" data-rot="-8" data-flash=".6" style="top:1050px;font-size:150px;text-shadow:0 0 30px rgba(232,80,58,.6),8px 8px 0 #000">🔨 VENDIDO!</div>` },
 { dur: 6.0, html: `${PASSO(5)}
  <div class="big" style="top:110px;left:250px;font-size:74px;text-align:left">TODO MUNDO CONTRA<br>TODO MUNDO NO <span class="ouro">2D</span></div>
  <div class="campo" data-in="sobe" data-at="0" style="top:440px;height:1180px"><img data-campo="A" data-de="0"></div>` },
 { dur: 4.8, html: `
  <div class="big" style="top:130px;font-size:96px">E A <span class="ouro">ZOEIRA</span><br>NÃO PARA 😂</div>
  <div class="msg" data-in="esq" data-at="0.3" style="left:60px;top:470px"><b>Zé</b>perdeu o Pelé por 1 moeda KKKK</div>
  <div class="msg" data-in="dir" data-at="1.0" style="right:60px;top:650px;background:#DCF8C6"><b>Léo</b>semana que vem é revanche 😤</div>
  <div class="msg" data-in="esq" data-at="1.7" style="left:60px;top:830px"><b>Bia</b>campeã de novo 👑</div>
  ${BONECO(280, 1060, 520, 0.2)}` },
 FIM('📲 CRIA A SALA E CHAMA A TURMA'),
]

window.DUR_NARRA=[5.52, 6.24, 3.7, 5.06, 5.36, 6.13, 3.13, 7.49]
