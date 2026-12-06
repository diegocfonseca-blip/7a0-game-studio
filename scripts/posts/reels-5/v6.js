// 🎬 REELS 6 — "NÃO PRECISA BAIXAR NADA" (foco: visitas no site leilaolegends.com)
const NAV = (top, at) => `<div data-in="sobe" data-at="${at}" style="position:absolute;left:70px;right:70px;top:${top}px;background:#F4ECD6;border:9px solid #0C0C0C;border-radius:34px;box-shadow:12px 12px 0 #0C0C0C;padding:22px 26px;text-shadow:none;color:#0C0C0C">
 <div style="display:flex;gap:14px;margin-bottom:18px"><i style="width:30px;height:30px;border-radius:50%;background:#E8503A;border:4px solid #0C0C0C"></i><i style="width:30px;height:30px;border-radius:50%;background:#FFC400;border:4px solid #0C0C0C"></i><i style="width:30px;height:30px;border-radius:50%;background:#1B7A3D;border:4px solid #0C0C0C"></i></div>
 <div style="background:#fff;border:6px solid #0C0C0C;border-radius:999px;padding:14px 30px;font-size:62px;font-family:Arial,'Noto Color Emoji',sans-serif;font-weight:bold">🔒 <span data-digita="leilaolegends.com" data-at="${at + 0.6}"></span><span data-pisca-cursor>|</span></div></div>`
const AV = ['😎','🤠','🧔','👩','🧑‍🦱','👨‍🦰','🥸','🤓','😈','👴','👱‍♀️','🧑','😜','🤡','👲','🧕','🦁','🐯','🐸','🐵','👨‍🦲','👩‍🦰','🙋','🧑‍🎤','😤','🤩','👦','👧','🥷','🦸','🧙','🐻','🐶','🦊','🐼','🐔']
const SALA36 = (top, t0) => `<div style="position:absolute;left:110px;top:${top}px;width:860px;display:grid;grid-template-columns:repeat(6,1fr);gap:16px">${AV.map((e, i) => `<div data-in="pop" data-at="${(t0 + i * 0.07).toFixed(2)}" style="height:124px;border-radius:50%;background:${i === 0 ? '#FFC400' : '#F4ECD6'};border:6px solid #0C0C0C;box-shadow:5px 5px 0 #0C0C0C;display:flex;align-items:center;justify-content:center;font-size:64px">${e}</div>`).join('')}</div>`
window.CENAS = [
 { dur: 4.6, html: `
  <div class="big" style="top:170px;font-size:104px">QUER JOGAR<br>COM OS AMIGOS?</div>
  <div data-in="pop" data-at="0.6" style="position:absolute;left:0;right:0;top:560px;text-align:center;font-size:300px">📲</div>
  <div data-in="zoom" data-at="1.3" data-flash=".4" style="position:absolute;left:340px;top:560px;width:400px;height:400px;border-radius:50%;border:34px solid #E8503A"><div style="position:absolute;left:50%;top:-20px;bottom:-20px;width:34px;margin-left:-17px;background:#E8503A;transform:rotate(45deg)"></div></div>
  <div class="big" style="top:1080px;font-size:120px"><span class="verm">NÃO PRECISA</span><br>BAIXAR NADA</div>
  <div class="big" style="top:1450px"><span class="tag verde">✅ ZERO DOWNLOAD</span></div>` },
 { dur: 5.2, html: `${PASSO(1)}
  <div class="big" style="top:330px;font-size:96px">ABRE O<br><span class="ouro">NAVEGADOR</span></div>
  ${NAV(680, 0.4)}
  <div class="big" style="top:1180px;font-size:62px">CELULAR · COMPUTADOR · TABLET</div>
  <div class="big" style="top:1320px"><span class="chip" data-in="pop" data-at="2.4">📱</span><span class="chip" data-in="pop" data-at="2.6">💻</span><span class="chip" data-in="pop" data-at="2.8">🖥️</span></div>` },
 { dur: 5.2, html: `${PASSO(2)}
  <div class="big" style="top:330px;font-size:96px">CRIA A SALA E<br><span class="ouro">CHAMA A TURMA</span></div>
  <div class="msg" data-in="esq" data-at="0.6" style="left:60px;top:740px"><b>Você</b>bora leilão? sala ABC123 🔨</div>
  <div class="msg" data-in="dir" data-at="1.4" style="left:300px;top:960px"><b>Amigo 1</b>tô dentro, é só abrir o link? 😮</div>
  <div class="msg" data-in="esq" data-at="2.3" style="left:60px;top:1180px"><b>Você</b>só isso. nada de app 😎</div>` },
 { dur: 5.6, html: `${PASSO(3)}
  <div class="big" style="top:300px;font-size:92px">ATÉ <span class="ouro">36 PESSOAS</span><br>NA MESMA SALA</div>
  ${SALA36(600, 0.4)}
  <div class="big" data-in="pop" data-at="3.4" style="top:1610px"><span class="tag">👥 36/36 · SALA CHEIA</span></div>` },
 { dur: 5.4, html: `${PASSO(4)}
  <div class="big" style="top:300px;font-size:92px">LEILÃO DE<br><span class="ouro">LENDAS</span> ÀS CEGAS</div>
  <img class="carta" src="c-romario.png" data-in="flip" data-at="0.4" data-rot="-7" data-bob="1" style="left:40px;top:690px;width:340px">
  <img class="carta" src="c-pele.png" data-in="flip" data-at="1.0" data-bob="1" style="left:370px;top:640px;width:340px">
  <img class="carta" src="c-zico.png" data-in="flip" data-at="1.6" data-rot="7" data-bob="1" style="left:700px;top:700px;width:340px">
  <div class="big" style="top:1420px;font-size:64px">QUEM DÁ MAIS<br>LEVA <span class="ouro">✉️</span></div>` },
 { dur: 6.2, html: `
  <div class="big" style="top:70px;font-size:84px">E O SEU TIME<br><span class="ouro">JOGA AO VIVO</span></div>
  <div class="campo" data-in="sobe" data-at="0" style="top:330px"><img data-campo="A" data-de="0"></div>` },
 { ...FIM('🌐 JOGA AGORA NO NAVEGADOR'), dur: 7 },
]
