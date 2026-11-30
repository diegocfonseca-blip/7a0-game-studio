// 🎬 REELS 5 — "COMO JOGAR COM OS AMIGOS" (explicativo da sala online, passo a passo)
const T = (txt, top = 120, fs = 74) => `<div class="big" style="top:${top}px;left:260px;text-align:left;font-size:${fs}px">${txt}</div>`
window.CENAS = [
 { dur: 4.6, html: `
  <div class="big" style="top:180px"><span class="tag">📲 COM A TURMA</span></div>
  <div data-in="pop" data-at="0.4" style="position:absolute;left:0;right:0;top:420px;text-align:center;font-size:280px">👥</div>
  <div class="big" style="top:880px;font-size:110px">QUER JOGAR COM<br>OS SEUS <span class="ouro">AMIGOS</span>?</div>
  <div class="big" style="top:1260px;font-size:80px">É ASSIM 👇</div>` },
 { dur: 5.2, html: `${PASSO(1)}${T('CRIA UMA<br><span class="ouro">SALA</span>')}
  <div class="balao b" data-in="pop" data-at="0.6" data-rot="-3" style="left:150px;right:150px;top:560px;font-size:120px">🔑 ABC123</div>
  <div class="tag verde" data-in="pop" data-at="1.8" style="position:absolute;left:250px;top:900px">✅ A 1ª DO DIA É GRÁTIS</div>` },
 { dur: 5.6, html: `${PASSO(2)}${T('MANDA O CÓDIGO<br>NO <span class="ouro">GRUPO</span>')}
  <div class="msg" data-in="esq" data-at="0.4" style="left:60px;top:480px"><b>Você</b>bora leilão? sala ABC123 🔨</div>
  <div class="msg" data-in="dir" data-at="1.2" style="left:300px;top:690px"><b>Amigo 1</b>entrei 😎</div>
  <div class="msg" data-in="esq" data-at="1.9" style="left:60px;top:880px"><b>Amigo 2</b>hoje o Pelé é meu</div>
  <div class="big" data-in="pop" data-at="2.8" style="top:1200px;font-size:80px">ATÉ <span class="ouro">36 AMIGOS</span><br>NA MESMA SALA</div>` },
 { dur: 6.2, html: `${PASSO(3)}${T('ESCOLHE O JEITO<br>DO <span class="ouro">LEILÃO</span>')}
  <div class="linha" data-in="esq" data-at="0.5" style="top:460px"><i>✉️</i>ENVELOPE CEGO</div>
  <div class="linha" data-in="dir" data-at="1.1" style="top:630px"><i>🐊</i>TOCAIA</div>
  <div class="linha" data-in="esq" data-at="1.7" style="top:800px"><i>🧱</i>LEILÃO DE CLUBES</div>
  <div class="linha" data-in="dir" data-at="2.3" style="top:970px;background:#FFC400"><i>🔨</i>PREGÃO ABERTO</div>
  <div class="big" style="top:1290px;font-size:62px">E O FORMATO DA LIGA TAMBÉM</div>` },
 { dur: 6.2, html: `${PASSO(4)}${T('LEILÃO <span class="ouro">AO VIVO</span><br>COM ZOEIRA')}
  <img class="carta" src="c-pele.png" data-in="pop" data-at="0.3" data-rot="-4" style="left:330px;top:430px;width:400px">
  <div class="linha cinza" data-in="esq" data-at="1.3" style="top:1050px"><i>🫵</i>VOCÊ<b>40</b></div>
  <div class="linha top" data-in="dir" data-at="2.1" data-flash=".4" style="top:1215px"><i>😈</i>AMIGO 2<b>41</b></div>
  <div class="msg" data-in="pop" data-at="3.2" style="left:280px;top:1440px"><b>Amigo 2</b>falei que era meu kkkk 🤡</div>` },
 { dur: 5.6, html: `${PASSO(5, 70)}${T('E COMEÇA<br>A <span class="ouro">LIGA</span>', 80, 72)}
  <div class="campo" data-in="sobe" data-at="0.2" style="top:330px"><img data-campo="A" data-de="0" data-at="0.5" data-hold="13,1.4"></div>` },
 FIM('📲 CRIA A SALA'),
]
