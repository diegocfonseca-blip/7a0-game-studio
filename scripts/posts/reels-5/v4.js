// 🎬 REELS 4 — "E SE VOCÊ FOSSE PRESIDENTE?" (explicativo do modo carreira, passo a passo)
const T = (txt, top = 120, fs = 74) => `<div class="big" style="top:${top}px;left:260px;text-align:left;font-size:${fs}px">${txt}</div>`
window.CENAS = [
 { dur: 5.0, html: `
  <div class="big" style="top:180px"><span class="tag">🧑‍💼 MODO CARREIRA</span></div>
  <div data-in="pop" data-at="0.4" style="position:absolute;left:0;right:0;top:420px;text-align:center;font-size:300px">🏟️</div>
  <div class="big" style="top:900px;font-size:110px">E SE VOCÊ FOSSE<br><span class="ouro">PRESIDENTE</span><br>DE UM CLUBE?</div>` },
 { dur: 6.0, html: `${PASSO(1)}${T('CRIE O SEU <span class="ouro">CLUBE</span>…')}
  <div class="balao b" data-in="esq" data-at="0.6" data-rot="-3" style="left:90px;right:90px;top:480px;font-size:66px">🛡️ NOME, ESCUDO E CORES</div>
  <div class="big" data-in="pop" data-at="2.0" style="top:820px;font-size:80px">…OU PEGUE UM <span class="ouro">TIME REAL</span></div>
  <div style="position:absolute;left:60px;right:60px;top:1000px;text-align:center">
   ${['Flamengo', 'Corinthians', 'Grêmio', 'Sport', 'Bahia', 'Remo', 'Santa Cruz'].map((n, i) => `<span class="chip${i === 3 ? ' on' : ''}" data-in="pop" data-at="${2.6 + i * 0.18}">${n}</span>`).join('')}</div>
  <div class="big" style="top:1450px;font-size:56px">🇧🇷 NO MODO BRASIL OFICIAL</div>` },
 { dur: 5.6, html: `${PASSO(2)}${T('COMEÇA <span class="ouro">LÁ EMBAIXO</span>')}
  <div class="escada" style="top:480px"><div class="degrau a" data-in="degrau" data-at="0.4" style="height:110px">V</div><div class="degrau" data-in="degrau" data-at="0.55" style="height:170px">D</div><div class="degrau" data-in="degrau" data-at="0.7" style="height:230px">C</div><div class="degrau" data-in="degrau" data-at="0.85" style="height:290px">B</div><div class="degrau" data-in="degrau" data-at="1.0" style="height:350px">A</div></div>
  <div class="balao" data-in="pop" data-at="1.6" data-rot="-4" style="left:60px;top:900px">📍 VOCÊ ESTÁ AQUI</div>
  <div class="big" style="top:1250px;font-size:70px">E TODO ANO MONTA O ELENCO<br>NO <span class="ouro">LEILÃO</span> 🔨</div>` },
 { dur: 6.2, html: `${PASSO(3)}${T('CUIDA DO<br><span class="ouro">CLUBE</span>')}
  <div class="linha" data-in="esq" data-at="0.5" style="top:470px"><i>💰</i>CAIXA<b>350 🪙</b></div>
  <div class="linha" data-in="dir" data-at="1.2" style="top:640px"><i>📄</i>SALÁRIOS<b>-41</b></div>
  <div class="linha" data-in="esq" data-at="1.9" style="top:810px"><i>🤝</i>PATROCINADOR<b>+11</b></div>
  <div class="linha top" data-in="dir" data-at="2.6" style="top:980px"><i>🏟️</i>AUMENTA O ESTÁDIO</div>
  <div class="big" style="top:1300px;font-size:66px">CADA DECISÃO É <span class="ouro">SUA</span></div>` },
 { dur: 5.4, html: `${PASSO(4, 70)}${T('JOGA LIGA E COPAS<br>NO <span class="ouro">CAMPO 2D</span>', 80, 66)}
  <div class="campo" data-in="sobe" data-at="0.2" style="top:330px"><img data-campo="B" data-de="0" data-at="0.4" data-hold="4,1.4"></div>` },
 { dur: 6.4, html: `${PASSO(5)}${T('SOBE, SOBE…')}
  <div class="escada" style="top:420px"><div class="degrau" style="height:110px">V</div><div class="degrau" style="height:170px">D</div><div class="degrau" style="height:230px">C</div><div class="degrau" style="height:290px">B</div><div class="degrau a" data-in="pop" data-at="0.6" data-flash=".3" style="height:350px">A</div></div>
  <div data-in="zoom" data-at="2.2" data-flash=".6" style="position:absolute;left:0;right:0;top:900px;text-align:center;font-size:260px">🏆</div>
  <div class="big ouro" data-in="pop" data-at="2.6" style="top:1240px;font-size:96px">ATÉ A SÉRIE A<br>E A LIBERTADORES</div>` },
 FIM('🧑‍💼 CRIA O SEU CLUBE'),
]
