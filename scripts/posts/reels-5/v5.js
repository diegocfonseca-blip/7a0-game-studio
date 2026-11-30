// 🎬 REELS 5 — "PERDEU POR 1 MOEDA PRO AMIGO" (leilão com a turma)
window.CENAS = [
 { dur: 5.6, html: `
  <div class="big" style="top:120px;font-size:84px">JÁ PERDEU UM CRAQUE<br>POR <span class="ouro">1 MOEDA</span>…</div>
  <img class="carta" src="c-adriano.png" data-in="flip" data-at="0.3" data-rot="-4" style="left:340px;top:420px;width:400px">
  <div class="linha cinza" data-in="esq" data-at="1.6" style="top:1050px"><i>🫵</i>VOCÊ<b>55</b></div>
  <div class="linha top" data-in="dir" data-at="2.4" data-flash=".4" style="top:1215px"><i>😈</i>SEU AMIGO<b>56</b></div>
  <div class="big ouro" data-in="zoom" data-at="3.4" data-rot="-4" style="top:1460px;font-size:100px">…PRO SEU MELHOR AMIGO?</div>` },
 { dur: 5.4, html: `
  <div class="big" style="top:130px;font-size:96px">ATÉ <span class="ouro">36 AMIGOS</span><br>NA MESMA SALA</div>
  <div style="position:absolute;left:120px;width:840px;top:440px;display:grid;grid-template-columns:repeat(6,1fr);gap:18px">
   ${Array.from({ length: 36 }, (_, j) => `<i data-in="pop" data-at="${0.4 + j * 0.05}" style="font-style:normal;display:flex;align-items:center;justify-content:center;aspect-ratio:1;border-radius:50%;background:${['#FFC400', '#1B7A3D', '#E8503A', '#7C3AED', '#F4ECD6', '#2f7de1'][j % 6]};border:5px solid #0C0C0C;box-shadow:4px 4px 0 #0C0C0C;font-size:60px">${['😎', '🤠', '🧔', '👨‍🦱', '👩', '🧑‍🦰', '👴', '🧑', '😁'][j % 9]}</i>`).join('')}</div>
  <div class="big" style="top:1500px;font-size:60px">CRIA A SALA E MANDA O <span class="ouro">CÓDIGO</span></div>` },
 { dur: 6.4, html: `
  <div class="big" style="top:130px;font-size:92px">CADA SALA UM<br><span class="ouro">JEITO DE LEILÃO</span></div>
  <div class="linha" data-in="esq" data-at="0.5" style="top:460px"><i>✉️</i>ENVELOPE CEGO</div>
  <div class="linha" data-in="dir" data-at="1.2" style="top:640px"><i>🐊</i>TOCAIA</div>
  <div class="linha" data-in="esq" data-at="1.9" style="top:820px"><i>🧱</i>LEILÃO DE CLUBES</div>
  <div class="linha" data-in="dir" data-at="2.6" style="top:1000px;background:#FFC400"><i>🔨</i>PREGÃO ABERTO</div>
  <div class="big ouro" data-in="zoom" data-at="3.6" data-rot="-3" style="top:1250px;font-size:100px">DOU-LHE UMA…<br>DOU-LHE DUAS…</div>` },
 { dur: 5.4, html: `
  <div class="big" style="top:130px;font-size:96px">E A <span class="ouro">ZOEIRA</span><br>NO CHAT 😂</div>
  <div class="msg" data-in="esq" data-at="0.4" style="left:60px;top:480px"><b>Seu amigo</b>pagou 56 no Adriano kkkkk 🤡</div>
  <div class="msg" data-in="dir" data-at="1.2" style="left:250px;top:700px"><b>Você</b>espera a liga pra ver 😤</div>
  <div class="msg" data-in="esq" data-at="2.0" style="left:60px;top:920px"><b>Outro amigo</b>💸💸💸 chuva de dinheiro</div>
  <div data-in="pop" data-at="2.8" data-flash=".3" style="position:absolute;left:0;right:0;top:1150px;text-align:center;font-size:300px">🦁</div>
  <div class="big" data-in="pop" data-at="3.0" style="top:1520px;font-size:64px">E A <span class="ouro">MASCOTE</span> INVADINDO A TELA</div>` },
 { dur: 6.0, html: `
  <div class="big" style="top:70px;font-size:80px">DEPOIS, O SEU TIME<br>CONTRA O <span class="ouro">DELES</span></div>
  <div class="campo" data-in="sobe" data-at="0" style="top:330px"><img data-campo="B" data-de="0" data-hold="4,1.6"></div>` },
 { dur: 5.0, html: `
  <div data-in="zoom" data-at="0.2" data-flash=".6" style="position:absolute;left:0;right:0;top:380px;text-align:center;font-size:380px">🏆</div>
  <div class="big ouro" style="top:900px;font-size:130px">CAMPEÃO</div>
  <div class="big" style="top:1100px;font-size:76px">E A RESENHA<br>A <span class="ouro">SEMANA INTEIRA</span></div>` },
 FIM('📲 CHAMA A TURMA'),
]
