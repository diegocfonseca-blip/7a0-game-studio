// 🎨 REELS — "SEU CLUBE DO SEU JEITO" (04/12): a personalização do clube, no padrão explicativo dos reels de 30/11
// peças REAIS do jogo (pecas.tsx → p-*.png): escudo, camisa, Campo 2D, ônibus 3D, bandeirão, tema da sala
const NUM = (n, top = 110) => PASSO(n, top)
window.CENAS = [
 { dur: 3.38, html: `
  <div class="big" style="top:140px;font-size:96px">E SE O SEU CLUBE<br>TIVESSE A <span class="ouro">SUA CARA?</span></div>
  <img src="p-esc-padrao.png" data-in="pop" data-at="0.4" data-rot="-6" style="position:absolute;left:90px;top:560px;width:400px">
  <div class="big" data-in="pop" data-at="1.4" style="top:780px;font-size:150px">➜</div>
  <img src="p-esc-custom.png" data-in="flip" data-at="1.9" data-rot="6" data-bob="1" style="position:absolute;left:590px;top:540px;width:420px;filter:drop-shadow(0 0 40px rgba(255,196,0,.7))">
  <div class="big" data-in="pop" data-at="2.8" style="top:1320px"><span class="tag">🎨 AGORA DÁ!</span></div>` },
 { dur: 5.07, html: `${NUM(1)}
  <div class="big" style="top:130px;left:250px;text-align:left;font-size:96px">MONTA O<br><span class="ouro">ESCUDO</span></div>
  <img src="p-esc-custom.png" data-in="pop" data-at="0.3" data-rot="-5" data-bob="1" style="position:absolute;left:60px;top:520px;width:330px">
  <img src="p-esc-2.png" data-in="pop" data-at="0.8" data-bob="1" style="position:absolute;left:375px;top:600px;width:330px">
  <img src="p-esc-3.png" data-in="pop" data-at="1.3" data-rot="5" data-bob="1" style="position:absolute;left:690px;top:520px;width:330px">
  <div class="big" style="top:1180px;font-size:56px"><span class="chip on">FORMATO</span><span class="chip on">CORES</span><span class="chip on">SÍMBOLO</span></div>` },
 { dur: 4.25, html: `${NUM(2)}
  <div class="big" style="top:130px;left:250px;text-align:left;font-size:96px">ESCOLHE O<br><span class="ouro">MANTO</span></div>
  <img src="p-camisa-1.png" data-in="esq" data-at="0.3" data-rot="-4" style="position:absolute;left:60px;top:420px;width:290px">
  <img src="p-camisa-2.png" data-in="pop" data-at="0.7" style="position:absolute;left:395px;top:400px;width:290px">
  <img src="p-camisa-3.png" data-in="dir" data-at="1.1" data-rot="4" style="position:absolute;left:730px;top:420px;width:290px">
  <div class="fone" data-in="sobe" data-at="1.8" style="left:190px;top:780px;width:700px"><img src="p-campo.png"></div>
  <div class="balao" data-in="pop" data-at="3.4" data-rot="-3" style="left:150px;top:1640px">⚽ É ELE QUE ENTRA EM CAMPO</div>` },
 { dur: 4.91, html: `${NUM(3)}
  <div class="big" style="top:130px;left:250px;text-align:left;font-size:92px">PINTA O<br><span class="ouro">ÔNIBUS DA FINAL</span></div>
  <div class="fone" data-in="dir" data-at="0.4" data-rot="-2" style="left:60px;top:560px;width:960px;border-radius:44px"><img src="p-onibus-zoom.png"></div>
  <div class="big" data-in="pop" data-at="1.8" style="top:1180px;font-size:60px">🛡️ SEU ESCUDO NAS LATERAIS,<br>NA TRASEIRA E NO TETO</div>` },
 { dur: 3.94, html: `${NUM(4)}
  <div class="big" style="top:130px;left:250px;text-align:left;font-size:96px">LEVANTA O<br><span class="ouro">BANDEIRÃO</span></div>
  <img src="p-bandeirao.png" data-in="esq" data-at="0.4" data-rot="-3" style="position:absolute;left:40px;top:640px;width:1000px;filter:drop-shadow(10px 10px 0 #0C0C0C)">
  <div class="big" data-in="pop" data-at="1.6" style="top:1000px;font-size:64px">📣 SUAS CORES NA TORCIDA</div>` },
 { dur: 3.51, html: `${NUM(5)}
  <div class="big" style="top:130px;left:250px;text-align:left;font-size:96px">E A SALA<br><span class="ouro">COM O SEU ESCUDO</span></div>
  <div class="fone" data-in="sobe" data-at="0.3" style="left:300px;top:470px;width:480px;filter:brightness(1.35)"><img src="p-tema.png"></div>
  <img src="p-esc-custom.png" data-in="pop" data-at="1.0" data-bob="1" style="position:absolute;left:400px;top:640px;width:280px;filter:drop-shadow(0 0 40px rgba(255,196,0,.7))">
  <div data-in="pop" data-at="1.4" style="position:absolute;left:330px;top:1060px;width:420px;text-align:center;font-size:44px;color:#fff;text-shadow:4px 4px 0 #000">TROVÃO AZUL FC<br><span style="font-size:30px;color:#FFC400">SALA DE ESPERA</span></div>
  <div class="balao" data-in="pop" data-at="1.9" data-rot="3" style="left:90px;top:1300px">🛡️ TEMA DA SALA DE ESPERA</div>` },
 { dur: 5.31, html: `
  <div class="big" style="top:150px;font-size:110px">E O MELHOR:<br><span class="ouro">TODO MUNDO VÊ</span></div>
  <div class="linha top" data-in="esq" data-at="0.6" style="top:620px"><i>👀</i>A SALA INTEIRA VÊ</div>
  <div class="linha" data-in="dir" data-at="1.3" style="top:800px"><i>☁️</i>FICA NA SUA CONTA</div>
  <div class="linha" data-in="esq" data-at="2.0" style="top:980px"><i>📱</i>EM QUALQUER APARELHO</div>
  <img src="p-esc-custom.png" data-in="pop" data-at="2.8" data-rot="-6" data-bob="1" style="position:absolute;left:400px;top:1220px;width:280px">` },
 { dur: 3.96, html: `
  <div class="big" style="top:200px;font-size:84px">ONDE?</div>
  <div class="big" data-in="pop" data-at="0.4" style="top:400px"><span class="tag" style="font-size:80px">🛒 LOJA DO CLUBE</span></div>
  <div class="big" data-in="pop" data-at="0.9" style="top:560px;font-size:120px">⬇</div>
  <div class="big" data-in="pop" data-at="1.3" style="top:760px"><span class="tag creme" style="font-size:80px">🎨 SEU CLUBE</span></div>
  <div class="big" data-in="pop" data-at="2.2" style="top:1060px;font-size:76px">COM QUALQUER <span class="ouro">PLANO ⭐</span></div>` },
 { ...FIM('🎨 PERSONALIZE O SEU'), dur: 7.8 },
]
