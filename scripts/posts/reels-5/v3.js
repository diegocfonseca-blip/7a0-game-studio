// 🎬 REELS 3 — "O QUE SIGNIFICA A COR DE CADA CARTA" (explicativo: categorias + estratégia das 100 moedas)
const rotulo = (txt, top, at, cor = '#FFC400', tinta = '#0C0C0C') => `<div class="balao" data-in="pop" data-at="${at}" data-rot="-2" style="left:90px;right:90px;top:${top}px;background:${cor};color:${tinta}">${txt}</div>`
window.CENAS = [
 { dur: 5.0, html: `
  <div class="big" style="top:150px"><span class="tag">🃏 QUANTO VALE CADA CARTA?</span></div>
  <img class="carta" src="c-leolima.png" data-in="flip" data-at="0.3" data-rot="-14" style="left:20px;top:560px;width:300px">
  <img class="carta" src="c-mineiro.png" data-in="flip" data-at="0.6" data-rot="-7" style="left:210px;top:500px;width:300px">
  <img class="carta" src="c-kakasp.png" data-in="flip" data-at="0.9" style="left:390px;top:470px;width:300px">
  <img class="carta" src="c-adrianofla.png" data-in="flip" data-at="1.2" data-rot="7" style="left:570px;top:500px;width:300px">
  <img class="carta" src="c-pele.png" data-in="flip" data-at="1.5" data-rot="14" style="left:760px;top:560px;width:300px">
  <div class="big" style="top:1240px;font-size:96px">CADA <span class="ouro">COR</span><br>É UMA CATEGORIA</div>` },
 { dur: 5.4, html: `
  <img class="carta" src="c-pele.png" data-in="flip" data-at="0.2" data-bob="1" style="left:270px;top:120px;width:540px">
  ${rotulo('👑 LENDA · OS MAIORES DA HISTÓRIA', 960, 0.9)}
  <div class="big" style="top:1260px;font-size:62px">AS MAIS <span class="ouro">DISPUTADAS</span> DO LEILÃO</div>` },
 { dur: 5.6, html: `
  <img class="carta" src="c-adrianofla.png" data-in="flip" data-at="0.2" data-rot="-5" data-bob="1" style="left:60px;top:160px;width:440px">
  <img class="carta" src="c-kakasp.png" data-in="flip" data-at="1.8" data-rot="5" data-bob="1" style="left:580px;top:200px;width:440px">
  ${rotulo('⭐ CRAQUE · PRATA', 1000, 0.8, '#E6E9EE')}
  ${rotulo('💎 PROMESSA · BRILHOU JOVEM', 1190, 2.4, '#A78BFA', '#fff')}` },
 { dur: 5.8, html: `
  <img class="carta" src="c-mineiro.png" data-in="flip" data-at="0.2" data-rot="-5" data-bob="1" style="left:60px;top:160px;width:440px">
  <img class="carta" src="c-leolima.png" data-in="flip" data-at="1.8" data-rot="5" data-bob="1" style="left:580px;top:200px;width:440px">
  ${rotulo('🎯 BOM JOGADOR · VERDE', 1000, 0.8, '#3DB872', '#fff')}
  ${rotulo('🪵 PROFISSIONAL · O MAIS BARATO', 1190, 2.4, '#D8CBA8')}
  <div class="big" style="top:1450px;font-size:60px">ELES <span class="ouro">COMPLETAM</span> O TIME</div>` },
 { dur: 7.6, html: `
  <div class="big" style="top:130px;font-size:90px">100 MOEDAS NÃO<br>DÃO <span class="ouro">11 LENDAS</span> 😅</div>
  <div class="big ouro" data-in="pop" data-at="0.5" data-conta="100,0,0.6,1.6" data-suf=" 🪙" style="top:470px;font-size:170px">100 🪙</div>
  <div class="balao v" data-in="pop" data-at="2.4" data-rot="-3" style="left:90px;right:90px;top:780px">🕳️ TIME CHEIO DE ESTRELA… E BURACO NA ZAGA</div>
  <div class="balao" data-in="pop" data-at="4.4" data-rot="3" data-flash=".3" style="left:90px;right:90px;top:1080px">⚖️ TIME EQUILIBRADO GANHA!</div>
  <div class="big" style="top:1420px;font-size:62px">O SEGREDO É <span class="ouro">EQUILIBRAR</span></div>` },
 { dur: 5.4, html: `
  <div class="big" style="top:70px;font-size:80px">E NO <span class="ouro">CAMPO 2D</span> VOCÊ VÊ<br>SE DEU CERTO</div>
  <div class="campo" data-in="sobe" data-at="0" style="top:330px"><img data-campo="A" data-de="0" data-at="0.4" data-hold="13,1.4"></div>` },
 FIM('🃏 MONTA O SEU TIME'),
]
