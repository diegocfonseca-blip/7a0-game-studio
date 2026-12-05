css=open('index.html').read().split('</style>')[0]
css=css.replace("#m{display:flex;gap:26px;padding:26px;width:max-content}","#m{display:grid;grid-template-columns:repeat(4,390px);gap:30px 26px;padding:26px;width:max-content}")
css=css.replace("height:800px","height:900px")
css+="""
.q{font-family:Oswald;font-weight:800;font-size:13px;text-transform:uppercase;margin:10px 0 6px;display:flex;gap:6px;align-items:center}.q small{font-family:Inter;font-weight:700;font-size:10.5px;color:#666;text-transform:none}
.card.p{padding:7px 10px;margin-bottom:6px;border-radius:12px}.card.p .em{font-size:21px;width:26px}.card.p b{font-size:14px}.card.p span{font-size:10.5px}
.row{display:grid;grid-template-columns:1fr 1fr;gap:6px}.row3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px}
.pill{background:#fff;border:3px solid #000;border-radius:11px;box-shadow:2px 2px 0 #000;padding:8px 6px;text-align:center;font-family:Oswald;font-weight:800;font-size:13px;text-transform:uppercase;margin-bottom:6px}
.pill small{display:block;font-family:Inter;font-weight:700;font-size:9.5px;color:#555;text-transform:none;margin-top:2px}
.pill.sel{background:#FFF3C4;box-shadow:2px 2px 0 #000,0 0 0 3px #FFC400 inset}
.big{background:#fff;border:3px solid #000;border-radius:14px;box-shadow:3px 3px 0 #000;padding:10px 12px;margin-bottom:9px;position:relative}
.big.sel{background:#FFF3C4;box-shadow:3px 3px 0 #000,0 0 0 3px #FFC400 inset}
.big h4{font-family:Oswald;font-weight:800;font-size:17px;text-transform:uppercase;margin:0 0 3px;display:flex;gap:8px;align-items:center}.big h4 i{font-style:normal;font-size:22px}.big h4 u{margin-left:auto;text-decoration:none}
.big p{font-size:11.5px;font-weight:700;color:#333;margin:0 0 5px;line-height:1.35}
.chips{display:flex;gap:5px;flex-wrap:wrap}.chips span{font-size:10px;font-weight:800;background:#0C0C0C;color:#fff;border-radius:99px;padding:2px 8px}.chips span.g{background:#1B7A3D;flex:none}
</style>"""
def bar(n,tot=8): return '<div class="bar">'+''.join('<i class="%s"></i>'%("on" if i<n else "now" if i==n else "") for i in range(tot))+'</div>'
def tela(cap,n,h,sub,body,last=False):
    if last: pe='<div class="pe"><div class="bt v">◂ Voltar</div><div class="bt g">🚪 Criar sala</div></div><p class="pula">⚙️ Ver tudo numa tela só (como é hoje)</p>'
    elif n==0: pe='<div class="pe"><div class="bt c">Continuar ▸</div></div>'
    else: pe='<div class="pe"><div class="bt v">◂ Voltar</div><div class="bt c">Continuar ▸</div></div><p class="pula">Não sei · deixar o padrão e pular</p>'
    top="🚪 Criar sala" if n==0 else "⚡ Sala rápida · passo %d de 8"%(n+1)
    return '<div class="col"><p class="cap">%s</p><div class="tel"><div class="top">%s<span class="x">✕</span></div>%s<h2>%s</h2><p class="sub">%s</p>%s%s</div></div>'%(cap,top,bar(n),h,sub,body,pe)
def card(em,t,d,sel=False,tag='',cls=''):
    tg='<div class="tag %s">%s</div>'%(cls,tag) if tag else ''
    return '<div class="card p %s">%s<div class="em">%s</div><div><b>%s</b><span>%s</span></div>%s</div>'%("sel" if sel else "",tg,em,t,d,'<div class="ok">✅</div>' if sel else '')
def big(em,t,d,chips,sel=False,tag='',cls=''):
    tg='<div class="tag %s">%s</div>'%(cls,tag) if tag else ''
    return '<div class="big %s">%s<h4><i>%s</i>%s%s</h4><p>%s</p><div class="chips">%s</div></div>'%('sel' if sel else '',tg,em,t,'<u>✅</u>' if sel else '',d,''.join('<span class="%s">%s</span>'%('g' if c.startswith('+') else '',c.lstrip('+')) for c in chips))
def pill(t,d='',sel=False): return '<div class="pill %s">%s%s</div>'%("sel" if sel else "",t,'<small>%s</small>'%d if d else '')
def q(t,s=''): return '<p class="q">%s <small>%s</small></p>'%(t,s)
R='<div class="row">'; R3='<div class="row3">'; E='</div>'
t1=tela('1 · O que jogar',0,'O que vocês querem jogar?','Escolha um modo. Cada um tem as suas perguntas depois.',
 card('⚡','Sala rápida','Leilão + um campeonato. Acaba em ~25 min.',True,'Comece por aqui')+card('🏆','Liga da Turma','Liga só dos seus amigos, que continua por várias temporadas.')+card('📋','Liga Draft','Todo mundo começa fraco e melhora o time no draft.')+card('🌴','Vice City','Leilão com cartas de golpe pra atrapalhar os rivais.',False,'Novo','t')+card('👑','Kings League','Times de 7, regras da Kings. Partidas mais longas.')+card('🃏','Bafo','Jogue com as cartas que você ganhou. O campeão toma uma.')+card('🌐','Carreira online','A carreira completa com até 20 amigos.')+card('🏀','NBA (basquete)','O mesmo leilão, com as lendas da NBA.'))
t2=tela('2 · O que vai a leilão',1,'O que vai a leilão?','O que aparece na mesa pra vocês disputarem.',
 big('🃏','Jogador','Cada carta é um jogador. Você monta o time comprando um por um, posição por posição.',['+Mais usado','O mais estratégico'],True,'Comece por aqui')
 +big('🧱','Clubes','Cada lance leva um pacote: a zaga do Fluminense, o ataque do Barcelona. Você só vê quem veio depois de comprar.',['Mais rápido','Tem surpresa'])
 +big('🌍','Seleções','Igual a Clubes, mas os pacotes são de países: o meio do Brasil, a defesa da Itália.',['Mais rápido','Tem surpresa'])
 +big('🕰️','Décadas','Pacotes por época: os atacantes dos anos 90, os goleiros dos anos 2000.',['Mais rápido','Nostalgia'])
 +big('📜','Currículo','Pacotes por conquista: quem ganhou Bola de Ouro, quem já levou cartão vermelho em final.',['Zoeira','Tem surpresa']))
t3=tela('3 · Jeito do lance',2,'Como vocês dão o lance?','É a regra do leilão. Muda bastante o clima da sala.',
 big('✉️','Envelope cego','Todo mundo escreve o lance escondido, ao mesmo tempo. Abriu o envelope: quem pagou mais leva. Ninguém sabe o que o outro ofereceu.',['+Mais usado','⏱️ ~10 min','Blefe'],True,'Comece por aqui')
 +big('🔨','Pregão aberto','Uma carta por vez na mesa. Os lances aparecem pra todos e o martelo bate 5s depois do último. A carta fica coberta até alguém levar.',['⏱️ ~20 min','Mais emoção','Bom pra live'])
 +big('🐊','Tocaia','O preço começa alto e vai caindo. Quem apertar primeiro leva pelo preço da hora. Esperou demais, perdeu.',['⏱️ ~12 min','Nervoso'])
 +big('⚡','Envelope único','Um envelope só com as 5 posições de uma vez. Uma revelação e o leilão acabou.',['⏱️ ~5 min','O mais rápido'])
 +'<div class="dica">⏱️ Tempo pra dar lance: <b>padrão</b> &nbsp;<u>mudar</u></div>')
t4=tela('4 · O time',3,'Como é o time de cada um?','De onde vêm as cartas e como o time joga.',
 q('Quem comanda cada time')+R+pill('👤 Solo','cada um com o seu',True)+pill('🤝 Duplas','dois amigos, um time')+E
 +q('Baralho','de onde vêm os jogadores')+card('🌎','Todos','Brasil + Europa + resto do mundo.',True,'Mais cartas')+card('🇧🇷','Brasil','Só lendas de clubes brasileiros.')+card('🌍','Europa','Só lendas de clubes europeus.')
 +q('Jogadores')+R+pill('Todos','de lenda a profissional',True)+pill('🥅 Várzea','só os mais fracos')+E
 +q('Formação','vale pra todos no leilão')+R+pill('4-3-3','',True)+pill('4-4-2')+E)
t5=tela('5 · A liga',4,'Como é a liga?','O campeonato de pontos corridos da sala.',
 q('Rivais')+big('🤖','Com bots','A máquina completa a liga até 20 times. Dá pra jogar com pouca gente.',['+Padrão','A partir de 2 pessoas'],True)+big('🚫','Sem bots','Só os times de gente. A liga fica do tamanho da turma.',['Mínimo 4 pessoas'])
 +q('Tamanho')+R+pill('20 times · 38 rodadas','ida e volta',True)+pill('10 times · 19 rodadas','mais curto')+E)
t6=tela('6 · Depois da liga',5,'E quando a liga acabar?','Dá pra emendar uma copa. É aqui que a noite fica longa (ou não).',
 big('📊','Só a liga','Acabou a liga, tem campeão. Simples e rápido.',['+Mais rápido','⏱️ +0 min'],True)
 +big('🏆','Copa dos 8','Os 8 melhores da liga jogam um mata-mata com o MESMO time do leilão.',['⏱️ +5 min'])
 +big('🌐','Copa do Mundo · Euro · Copa América','Cada um escolhe uma seleção e convoca 11 jogadores de verdade daquele país.',['⏱️ +15 min','Tem convocação'])
 +big('🏟️','Libertadores · Champions · Regionais','Cada um pega um clube real e convoca 11 do elenco histórico dele.',['⏱️ +15 min','Tem convocação'])
 +big('⚡','Sem liga','Relâmpago (mata-mata de 16 ou 32) ou Só Champions: do leilão direto pra copa.',['Sem pontos corridos'])
 +'<div class="dica">🎲 Na copa com convocação: escolhe por <b>ranking da liga</b> &nbsp;<u>ou sorteio ao vivo</u></div>')
t7=tela('7 · A partida',6,'Como o jogo passa na tela?','Vale pra todos os jogos da sala.',
 q('Jogo')+big('📊','Placar rápido','O placar correndo, com os gols e a narração. Cada rodada passa em segundos.',['+Padrão','O mais ágil'],True)+big('📺','Campo 2D ⭐','O jogo rolando num campinho, com os jogadores se mexendo. Cerca de 1:30 por partida.',['Mais bonito','Demora mais'])
 +q('Ritmo')+R+pill('⚡ Automático','as rodadas seguem sozinhas',True)+pill('🎮 Manual ⭐','o dono aperta e escolhe a velocidade')+E
 +'<div class="dica">⭐ = precisa de plano de quem cria. Quem entra na sala nunca paga.</div>')
t8=tela('8 · A sala',7,'Tudo certo? Crie a sala','Toque numa linha do resumo pra voltar naquele passo.',
 '<div class="res"><h3>A sua sala</h3><p>⚡ Sala rápida <u>mudar</u></p><p>🃏 Jogador <u>mudar</u></p><p>✉️ Envelope cego <u>mudar</u></p><p>👤 Solo · 🌎 Todos · 4-3-3 <u>mudar</u></p><p>🤖 20 times · 38 rodadas <u>mudar</u></p><p>📊 Só a liga <u>mudar</u></p><p>📊 Placar rápido · ⚡ Automático <u>mudar</u></p><p style="margin:0">⏱️ Dura uns 25 minutos</p></div>'
 +q('Entrada')+R+pill('🔓 Aberta','aparece nas salas abertas',True)+pill('🔒 Com senha','só quem tem a senha')+E
 +q('Chat')+R+pill('💬 Ligado','',True)+pill('🔕 Sem chat')+E
 +q('Vai transmitir ao vivo?')+R+pill('Não','',True)+pill('🔴 Modo Stream','esconde o código da sala')+E
 +'<div class="dica">👥 Depois de criar você recebe o link pra chamar a turma. Precisa de pelo menos 2 pessoas.</div>',True)
open('index.html','w').write(css+'</head><body><div id="m">'+t1+t2+t3+t4+t5+t6+t7+t8+'</div></body></html>')
