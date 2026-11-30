// 🎬 REELS 3 — "DA SÉRIE D À LIBERTADORES" (modo Brasil Oficial)
window.CENAS = [
 { dur: 5.6, html: `
  <div class="big" style="top:150px"><span class="tag">🇧🇷 MODO BRASIL OFICIAL</span></div>
  <div class="big" style="top:400px;font-size:104px">SEU TIME DO<br>CORAÇÃO NA<br><span class="verm" style="text-shadow:6px 6px 0 #000">SÉRIE D</span>…</div>
  <div class="big" data-in="zoom" data-at="2.6" data-rot="-3" data-flash=".4" style="top:1050px;font-size:110px">…ATÉ A<br><span class="ouro">LIBERTADORES?</span> 🏆</div>` },
 { dur: 5.6, html: `
  <div class="big" style="top:130px;font-size:90px">CLUBES <span class="ouro">REAIS</span><br>DIVISÕES DE VERDADE</div>
  <div style="position:absolute;left:50px;right:50px;top:520px;text-align:center">
   ${['Flamengo', 'Palmeiras', 'Corinthians', 'São Paulo', 'Grêmio', 'Inter', 'Vasco', 'Sport', 'Bahia', 'Fortaleza', 'Remo', 'Paysandu', 'Santa Cruz', 'ABC'].map((n, i) => `<span class="chip${i % 5 === 0 ? ' on' : ''}" data-in="pop" data-at="${0.4 + i * 0.16}">${n}</span>`).join('')}</div>
  <div class="big" style="top:1420px;font-size:58px">SÉRIES A, B, C E D · 4 DIVISÕES</div>` },
 { dur: 6.4, html: `
  <div class="big" style="top:80px;font-size:76px">ESTADUAL · <span class="ouro">COPA DO NORDESTE</span><br>COPA DO BRASIL</div>
  <div class="fone" data-in="sobe" data-at="0.2" data-rot="-3" style="left:70px;width:470px;height:1080px;top:420px"><img src="ne-central.png"></div>
  <div class="fone" data-in="sobe" data-at="0.8" data-rot="3" style="left:560px;width:470px;height:1080px;top:470px"><img src="ne-grupos.png"></div>
  <div class="balao" data-in="pop" data-at="2.4" data-rot="-3" style="left:180px;top:1600px">📋 TUDO NO FORMATO REAL</div>` },
 { dur: 5.4, html: `
  <div class="big" style="top:130px;font-size:86px">CONTRATA NO <span class="ouro">LEILÃO</span><br>CUIDA DO <span class="ouro">CAIXA</span></div>
  <img class="carta" src="c-romario.png" data-in="flip" data-at="0.4" data-rot="-6" data-bob="1" style="left:90px;top:460px;width:400px">
  <img class="carta" src="c-zico.png" data-in="flip" data-at="1.2" data-rot="6" data-bob="1" style="left:590px;top:520px;width:400px">
  <div class="linha" data-in="esq" data-at="2.4" style="top:1200px"><i>💰</i>CAIXA<b>350 🪙</b></div>
  <div class="linha" data-in="dir" data-at="3.0" style="top:1370px"><i>📄</i>SALÁRIOS<b>-41 🪙</b></div>` },
 { dur: 5.4, html: `
  <div class="big" style="top:70px;font-size:80px">E JOGA CADA RODADA<br>NO <span class="ouro">CAMPO 2D</span></div>
  <div class="campo" data-in="sobe" data-at="0" style="top:330px"><img data-campo="A" data-de="120"></div>` },
 { dur: 6.2, html: `
  <div class="big" style="top:140px;font-size:96px">SOBE, SOBE…</div>
  <div class="escada" style="top:520px"><div class="degrau" data-in="degrau" data-at="0.4" style="height:150px">D</div><div class="degrau" data-in="degrau" data-at="0.9" style="height:230px">C</div><div class="degrau" data-in="degrau" data-at="1.4" style="height:310px">B</div><div class="degrau a" data-in="degrau" data-at="1.9" style="height:390px">A</div></div>
  <div data-in="zoom" data-at="3.0" data-flash=".6" style="position:absolute;left:0;right:0;top:1000px;text-align:center;font-size:260px">🏆</div>
  <div class="big ouro" data-in="pop" data-at="3.3" style="top:1340px;font-size:120px">LIBERTADORES!</div>` },
 FIM('🇧🇷 QUAL TIME VOCÊ PEGA?', `<div class="big" data-in="pop" data-at="2.4" style="top:1600px;font-size:56px">💬 COMENTA AÍ O SEU!</div>`),
]
