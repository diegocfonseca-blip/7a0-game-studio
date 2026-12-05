css=open('index.html').read().split('</style>')[0]
css=css.replace("#m{display:flex;gap:26px;padding:26px;width:max-content}","#m{display:grid;grid-template-columns:repeat(3,390px);gap:30px 26px;padding:26px;width:max-content}")
css=css.replace("height:800px","height:860px")
css+="""
.q{font-family:Oswald;font-weight:800;font-size:13px;text-transform:uppercase;margin:10px 0 6px;display:flex;gap:6px;align-items:center}.q small{font-family:Inter;font-weight:700;font-size:10.5px;color:#666;text-transform:none}
.card.p{padding:7px 10px;margin-bottom:6px;border-radius:12px}.card.p .em{font-size:21px;width:26px}.card.p b{font-size:14px}.card.p span{font-size:10.5px}
.row{display:grid;grid-template-columns:1fr 1fr;gap:6px}.row3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px}
.pill{background:#fff;border:3px solid #000;border-radius:11px;box-shadow:2px 2px 0 #000;padding:8px 6px;text-align:center;font-family:Oswald;font-weight:800;font-size:13px;text-transform:uppercase;margin-bottom:6px}
.pill small{display:block;font-family:Inter;font-weight:700;font-size:9.5px;color:#555;text-transform:none;margin-top:2px}
.pill.sel{background:#FFF3C4;box-shadow:2px 2px 0 #000,0 0 0 3px #FFC400 inset}
</style>"""
def bar(n,tot=6): return '<div class="bar">'+''.join('<i class="%s"></i>'%("on" if i<n else "now" if i==n else "") for i in range(tot))+'</div>'
def tela(cap,n,h,sub,body,last=False):
    if last: pe='<div class="pe"><div class="bt v">◂ Voltar</div><div class="bt g">🚪 Criar sala</div></div><p class="pula">⚙️ Ver tudo numa tela só (como é hoje)</p>'
    elif n==0: pe='<div class="pe"><div class="bt c">Continuar ▸</div></div>'
    else: pe='<div class="pe"><div class="bt v">◂ Voltar</div><div class="bt c">Continuar ▸</div></div><p class="pula">Não sei · deixar o padrão e pular</p>'
    top="🚪 Criar sala" if n==0 else "⚡ Sala rápida · passo %d de 6"%(n+1)
    return '<div class="col"><p class="cap">%s</p><div class="tel"><div class="top">%s<span class="x">✕</span></div>%s<h2>%s</h2><p class="sub">%s</p>%s%s</div></div>'%(cap,top,bar(n),h,sub,body,pe)
def card(em,t,d,sel=False,tag='',cls=''):
    tg='<div class="tag %s">%s</div>'%(cls,tag) if tag else ''
    return '<div class="card p %s">%s<div class="em">%s</div><div><b>%s</b><span>%s</span></div>%s</div>'%("sel" if sel else "",tg,em,t,d,'<div class="ok">✅</div>' if sel else '')
def pill(t,d='',sel=False): return '<div class="pill %s">%s%s</div>'%("sel" if sel else "",t,'<small>%s</small>'%d if d else '')
def q(t,s=''): return '<p class="q">%s <small>%s</small></p>'%(t,s)
R='<div class="row">'; R3='<div class="row3">'; E='</div>'
t1=tela('1 · O que jogar',0,'O que vocês querem jogar?','Escolha um modo. Cada um tem as suas perguntas depois.',
 card('⚡','Sala rápida','Leilão + um campeonato. Acaba em ~25 min.',True,'Comece por aqui')+card('🏆','Liga da Turma','Liga só dos seus amigos, que continua por várias temporadas.')+card('📋','Liga Draft','Todo mundo começa fraco e melhora o time no draft.')+card('🌴','Vice City','Leilão com cartas de golpe pra atrapalhar os rivais.',False,'Novo','t')+card('👑','Kings League','Times de 7, regras da Kings. Partidas mais longas.')+card('🃏','Bafo','Jogue com as cartas que você ganhou. O campeão toma uma.')+card('🌐','Carreira online','A carreira completa com até 20 amigos.')+card('🏀','NBA (basquete)','O mesmo leilão, com as lendas da NBA.'))
t2=tela('2 · O leilão',1,'Como vai ser o leilão?','É como vocês compram os jogadores.',
 q('O que vai a leilão')+R+pill('🃏 Jogador','um por um',True)+pill('🧱 Clubes','pacote por clube')+pill('🌍 Seleções','pacote por país')+pill('🕰️ Décadas','pacote por época')+E+pill('📜 Currículo','pacotes por conquista (Bola de Ouro, cartão vermelho…)')
 +q('Jeito do lance')+card('✉️','Envelope cego','Lance escondido. Quem pagar mais, leva.',True,'Mais usado')+card('🔨','Pregão aberto','Uma carta por vez, lance na frente de todos.')+card('🐊','Tocaia','O preço vai caindo. Quem apertar primeiro, leva.')+card('⚡','Envelope único','Um envelope só pras 5 posições. O mais rápido.')
 +q('Tempo pra dar lance')+R3+pill('30s')+pill('45s','padrão',True)+pill('60s')+E)
t3=tela('3 · O time',2,'Como é o time de cada um?','De onde vêm as cartas e como o time joga.',
 q('Quem comanda cada time')+R+pill('👤 Solo','cada um com o seu',True)+pill('🤝 Duplas','dois amigos, um time')+E
 +q('Baralho','de onde vêm os jogadores')+card('🌎','Todos','Brasil + Europa + resto do mundo.',True,'Mais cartas')+card('🇧🇷','Brasil','Só lendas de clubes brasileiros.')+card('🌍','Europa','Só lendas de clubes europeus.')
 +q('Jogadores')+R+pill('Todos','de lenda a profissional',True)+pill('🥅 Várzea','só os mais fracos')+E
 +q('Formação','vale pra todos no leilão')+R+pill('4-3-3','',True)+pill('4-4-2')+E)
t4=tela('4 · O campeonato',3,'Qual campeonato?','O que vocês disputam depois do leilão.',
 q('Rivais')+R+pill('🤖 Com bots','completa até 20 times',True)+pill('🚫 Sem bots','só gente (mín. 4)')+E
 +q('Tamanho')+R+pill('20 times · 38 rodadas','ida e volta',True)+pill('10 times · 19 rodadas','mais curto')+E
 +q('Depois da liga')+card('📊','Só a liga','Quem somar mais pontos é campeão.',True,'Mais rápido')+card('🏆','Copa dos 8','Os 8 melhores jogam um mata-mata.')+card('🌐','Copa do Mundo · Euro · Copa América','Cada um convoca uma seleção.')+card('🏟️','Libertadores · Champions · Regionais','Cada um convoca um clube de verdade.')+card('⚡','Sem liga: Relâmpago ou Só Champions','Do leilão direto pro mata-mata.')
 +q('Quem escolhe o time na copa')+R+pill('🏆 Pelo ranking','da liga',True)+pill('🎲 Sorteio','ao vivo')+E)
t5=tela('5 · A partida',4,'Como o jogo passa na tela?','Vale pra todos os jogos da sala.',
 q('Jogo')+card('📊','Placar rápido','O placar correndo com os gols. O mais ágil.',True,'Padrão')+card('📺','Campo 2D ⭐','O jogo rolando no campinho, 1:30 por partida.')
 +q('Ritmo')+card('⚡','Automático','As rodadas seguem sozinhas.',True)+card('🎮','Manual ⭐','O dono da sala aperta pra cada rodada e escolhe a velocidade.')
 +'<div class="dica">⭐ = precisa de plano de quem cria. Quem entra na sala nunca paga.</div>')
t6=tela('6 · A sala',5,'Tudo certo? Crie a sala','Toque numa linha do resumo pra voltar naquele passo.',
 '<div class="res"><h3>A sua sala</h3><p>⚡ Sala rápida <u>mudar</u></p><p>🃏 Jogador · ✉️ Envelope · 45s <u>mudar</u></p><p>👤 Solo · 🌎 Todos · 4-3-3 <u>mudar</u></p><p>🤖 20 times · 📊 Só a liga <u>mudar</u></p><p>📊 Placar rápido · ⚡ Automático <u>mudar</u></p><p style="margin:0">⏱️ Dura uns 25 minutos</p></div>'
 +q('Entrada')+R+pill('🔓 Aberta','aparece nas salas abertas',True)+pill('🔒 Com senha','só quem tem a senha')+E
 +q('Chat')+R+pill('💬 Ligado','',True)+pill('🔕 Sem chat')+E
 +q('Vai transmitir ao vivo?')+R+pill('Não','',True)+pill('🔴 Modo Stream','esconde o código da sala')+E
 +'<div class="dica">👥 Depois de criar você recebe o link pra chamar a turma. Precisa de pelo menos 2 pessoas.</div>',True)
open('index.html','w').write(css+'</head><body><div id="m">'+t1+t2+t3+t4+t5+t6+'</div></body></html>')
