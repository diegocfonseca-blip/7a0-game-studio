// 🎬 REELS 2 — "VOCÊ MONTOU. AGORA ASSISTE." (o Campo 2D rolando)
window.CENAS = [
 { dur: 5.0, html: `
  <div class="big" style="top:70px;font-size:96px">VOCÊ <span class="ouro">MONTOU</span>…<br>AGORA <span class="ouro">ASSISTE</span></div>
  <div class="campo" data-in="pop" data-at="0.2" style="top:360px"><img data-campo="A" data-de="300"></div>` },
 { dur: 6.4, html: `
  <div class="big" style="top:70px;font-size:80px">LANCE A LANCE<br><span class="ouro">NO CAMPINHO</span></div>
  <div class="campo" style="top:330px"><img data-campo="A" data-de="0" data-at="0" data-hold="12,2.6"></div>
  <div class="balao" data-in="zoom" data-at="1.3" data-rot="-4" data-flash=".5" style="left:220px;top:1660px">⚽ ROMÁRIO 23'</div>` },
 { dur: 5.2, html: `
  <div class="big" style="top:100px;font-size:84px">NARRAÇÃO DE<br><span class="ouro">CADA JOGADA</span></div>
  <div class="campo" style="top:400px;height:1000px"><img data-campo="A" data-de="60" style="height:auto"></div>
  <div class="msg" data-in="esq" data-at="0.6" style="left:60px;top:1450px">🎙️ Romário tenta a cavadinha…</div>
  <div class="msg" data-in="dir" data-at="2.0" style="left:200px;top:1600px">🎙️ Que defesa! O goleiro buscou!</div>` },
 { dur: 6.0, html: `
  <div class="big" style="top:110px;font-size:84px">A <span class="ouro">SUA FORMAÇÃO</span><br>VAI PRO CAMPO</div>
  ${TIME433(430, 0.4, 0.22, ['Taffarel', 'Cafu', 'T. Silva', 'Índio', 'R. Carlos', 'Mineiro', 'Zico', 'Kaká', 'Dentinho', 'Romário', 'Ronaldo'])}
  <div class="balao" data-in="pop" data-at="3.4" data-rot="-3" style="left:110px;right:110px;top:1430px">CADA UM NA VAGA QUE VOCÊ MANDOU</div>` },
 { dur: 5.6, html: `
  <div class="big" style="top:80px;font-size:86px">CHUVA, SOL<br>E JOGO <span class="ouro">À NOITE</span> 🌧️</div>
  <div class="campo" data-in="sobe" data-at="0" style="top:360px"><img data-campo="B" data-de="160"></div>` },
 { dur: 6.4, html: `
  <div class="big" style="top:130px;font-size:92px">SERVE PRA<br><span class="ouro">TUDO</span></div>
  <div style="position:absolute;left:60px;right:60px;top:460px;text-align:center">
   <span class="chip" data-in="pop" data-at="0.5">🏆 Liga</span><span class="chip" data-in="pop" data-at="0.9">🇧🇷 Copa do Brasil</span>
   <span class="chip on" data-in="pop" data-at="1.3">🏆 Libertadores</span><span class="chip" data-in="pop" data-at="1.7">⭐ Champions</span>
   <span class="chip on" data-in="pop" data-at="2.1">🌍 Copa do Mundo</span><span class="chip" data-in="pop" data-at="2.5">🌐 Salas online</span>
   <span class="chip" data-in="pop" data-at="2.9">🧭 Carreira</span></div>
  <div class="big" style="top:1300px;font-size:66px">TUDO NO <span class="ouro">CAMPO 2D</span> 📺</div>` },
 FIM('📺 VEM VER SEU TIME JOGAR'),
]
