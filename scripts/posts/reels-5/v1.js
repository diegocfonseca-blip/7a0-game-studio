// 🎬 REELS 1 — "VOCÊ TEM 100 MOEDAS" (o leilão às cegas, o QUASE! e o time em campo)
window.CENAS = [
 { dur: 5.8, html: `
  <div class="big" style="top:150px"><span class="tag">🪙 VOCÊ TEM 100 MOEDAS</span></div>
  <img class="carta" src="c-pele.png" data-in="flip" data-at="0.3" data-rot="-7" data-bob="1" style="left:30px;top:420px;width:360px">
  <img class="carta" src="@/c-messi.png" data-in="flip" data-at="1.3" data-bob="1" style="left:360px;top:360px;width:360px">
  <img class="carta" src="@/c-ronaldinho.png" data-in="flip" data-at="2.3" data-rot="7" data-bob="1" style="left:690px;top:430px;width:360px">
  <div class="big" style="top:1300px;font-size:120px">EM QUEM VOCÊ<br><span class="ouro">GASTA?</span></div>` },
 { dur: 4.8, html: `
  <div class="big" style="top:150px;font-size:110px">O LANCE É<br><span class="ouro">ÀS CEGAS</span></div>
  <div data-in="pop" data-at="0.5" style="position:absolute;left:0;right:0;top:500px;text-align:center;font-size:330px">✉️</div>
  <div class="balao b" data-in="esq" data-at="1.4" data-rot="-3" style="left:70px;top:960px">😎 Você · 🔒 ??</div>
  <div class="balao b" data-in="dir" data-at="2.0" data-rot="3" style="left:420px;top:1130px">🤠 Amigo 1 · 🔒 ??</div>
  <div class="balao b" data-in="esq" data-at="2.6" data-rot="-2" style="left:110px;top:1300px">🧔 Amigo 2 · 🔒 ??</div>
  <div class="big" style="top:1560px;font-size:64px">NINGUÉM VÊ O LANCE DO OUTRO</div>` },
 { dur: 5.95, html: `
  <img class="carta" src="c-pele.png" data-in="pop" data-at="0.1" data-rot="-4" style="left:330px;top:120px;width:420px">
  <div class="linha cinza" data-in="esq" data-at="0.4" style="top:820px"><i>🫵</i>VOCÊ<b>40</b></div>
  <div class="linha top" data-in="dir" data-at="2.1" data-flash=".4" style="top:990px"><i>😈</i>SEU AMIGO<b>41</b></div>
  <div class="big verm" data-in="zoom" data-at="4.4" data-rot="-5" data-flash=".6" style="top:1250px;font-size:190px;text-shadow:0 0 30px rgba(232,80,58,.6),8px 8px 0 #000">😱 QUASE!</div>
  <div class="big" data-in="pop" data-at="4.9" style="top:1520px;font-size:62px">PERDEU POR <span class="ouro">1 MOEDA</span></div>` },
 { dur: 3.95, html: `
  <div class="big" style="top:150px;font-size:96px">GASTOU TUDO<br>NO <span class="ouro">ATAQUE?</span></div>
  <div class="big" style="top:520px;font-size:60px">SEU CAIXA</div>
  <div class="big ouro" data-in="pop" data-at="0.3" data-conta="100,0,0.6,1.8" data-suf=" 🪙" style="top:600px;font-size:220px">100 🪙</div>
  <div class="vaga" data-in="pop" data-at="1.6" style="left:440px;top:1050px;width:200px;height:200px;font-size:60px">GOL</div>
  <div class="balao v" data-in="zoom" data-at="2.2" data-rot="-3" data-flash=".4" style="left:90px;right:90px;top:1350px">😬 E O GOLEIRO, PAGA COMO?</div>` },
 { dur: 4.05, html: `
  <div class="big" style="top:120px;font-size:88px">MONTA OS <span class="ouro">11</span><br>COM O QUE TEM</div>
  ${TIME433(430, 0.3, 0.22, ['GOL', 'LAT', 'ZAG', 'ZAG', 'LAT', 'MEI', 'MEI', 'MEI', 'ATA', 'ATA', 'ATA'])}
  <div class="balao" data-in="pop" data-at="2.8" data-rot="-3" style="left:250px;top:1430px">✅ TIME FECHADO!</div>` },
 { dur: 5.9, html: `
  <div class="big" style="top:70px;font-size:84px">E O SEU TIME<br><span class="ouro">ENTRA EM CAMPO</span></div>
  <div class="campo" data-in="sobe" data-at="0" style="top:330px"><img data-campo="A" data-de="0" data-hold="13,1.4"></div>` },
 { ...FIM('🔨 MONTA O SEU TIME'), dur: 8.7 }, // ⏱️ tempos medidos na narração do Diego (30/11)
]
