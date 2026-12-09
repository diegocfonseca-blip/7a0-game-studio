// ─── 🤖 TORCIDA BOT do TUITER LEGENDS (03/12) ─────────────────────────────────────────────────────────────────────────
// Escolha do Diego: 💛 fã · 😈 hater · 📰 setorista · 🗣️ corneteiro (torce mas reclama) · 🧓 saudosista · 🔥 torcida do rival
// (só no post do SEU rival, provocando o SEU time). Frases com DADO DE VERDADE ({art}, {gols}, {vice}, {campeao}, {clube}, {meu}…)
// e acervo grande (~20 por tipo de post), PT e EN na MESMA posição. Tudo preso na chave do post: todo aparelho vê a mesma torcida
// (a do rival depende de quem olha, de propósito). Bot é SEMPRE marcado na tela. Nada de pênalti, nada de pessoa real inventada.
// Frase nova: entra no grupo certo, com o [pt, en] junto.

export type Persona = 'fa' | 'hater' | 'setorista' | 'corneteiro' | 'saudosista' | 'rival'
export type Comentario = { bot: string; persona: Persona; texto: string }
export type GrupoPost = 'titulo' | 'mico' | 'compra' | 'cla' | 'podio' | 'manual' | 'tabela' | 'doping'
type F = [string, string]

export const PERSONA_VISUAL: Record<Persona, { ico: string; pt: string; en: string; cor: string }> = {
  fa: { ico: '💛', pt: 'FÃ', en: 'FAN', cor: '#1B7A3D' },
  hater: { ico: '😈', pt: 'HATER', en: 'HATER', cor: '#C2452F' },
  setorista: { ico: '📰', pt: 'SETORISTA', en: 'REPORTER', cor: '#2B5FB3' },
  corneteiro: { ico: '🗣️', pt: 'CORNETEIRO', en: 'GRUMPY FAN', cor: '#B86E00' },
  saudosista: { ico: '🧓', pt: 'SAUDOSISTA', en: 'OLD-TIMER', cor: '#6B5B3E' },
  rival: { ico: '🔥', pt: 'TORCIDA RIVAL', en: 'RIVAL FANS', cor: '#E8503A' },
}

const NOMES: Record<Exclude<Persona, 'rival'>, string[]> = {
  fa: ['torcedor_raiz', 'apaixonado_fc', 'bandeira_no_carro', 'grito_de_gol', 'vovo_arquibancada', 'fiel_desde_88', 'arquibancada_viva', 'menino_da_geral', 'socio_de_coracao', 'bandeirao_oficial', 'tia_do_cachorro_quente', 'camisa_12', 'canta_e_pula'],
  hater: ['secador_oficial', 'contra_tudo_fc', 'olho_gordo', 'zueira_fc', 'rei_da_resenha', 'bola_murcha', 'chato_da_firma', 'tiozao_do_zap', 'anti_tudo', 'secando_desde_ontem'],
  setorista: ['plantao_legends', 'furo_de_reportagem', 'microfone_aberto', 'reporter_da_bola', 'setorista_raiz', 'bastidores_fc', 'apurou_aqui'],
  corneteiro: ['corneta_da_casa', 'paciencia_zero', 'apita_tudo', 'torcedor_exigente', 'reclama_mas_vai', 'chorao_do_setor_b', 'nunca_ta_bom'],
  saudosista: ['saudades_de_92', 'radio_de_pilha', 'figurinha_carimbada', 'na_minha_epoca', 'velho_do_radinho', 'album_de_figurinha', 'tempo_bom_fc'],
}

// ── frases por tipo de post (cada persona com várias) ──
const FALAS: Record<GrupoPost, Partial<Record<Exclude<Persona, 'rival'>, F[]>>> = {
  titulo: {
    fa: [
      ['Que time! Ano que vem tem mais 🏆', 'What a team! More next year 🏆'], ['Chorei aqui na arquibancada 😭💛', 'Crying in the stands 😭💛'],
      ['{art} com {gols} gols, esse homem não é humano', '{art} with {gols} goals, this man is not human'], ['Respeita a camisa do {clube}! 🔥', 'Respect the {clube} shirt! 🔥'],
      ['O presidente acertou em tudo no leilão', 'The president nailed every bid'], ['{vice} ficou na saudade de novo 😎', '{vice} left wanting again 😎'],
      ['Temporada {temp} vai ficar na história', 'Season {temp} goes down in history'], ['Pode bordar mais uma estrela no escudo ⭐', 'Stitch another star on the crest ⭐'],
      ['{art} merece estátua na porta do estádio', '{art} deserves a statue at the stadium gate'], ['Campeão é campeão, o resto é conversa', 'Champions are champions, the rest is talk'],
      ['Vamo comemorar até amanhã! 🍻', 'Partying till tomorrow! 🍻'],
      ['O {clube} é gigante, aceitem 💛', '{clube} is massive, deal with it 💛'],
      ['Taça no armário e sorriso no rosto 😁', 'Trophy in the cabinet, smile on the face 😁'],
      ['Minha mãe ligou pra dar parabéns 📞', 'My mom called to congratulate 📞'],
      ['Do primeiro ao último lance, campeão merecido', 'From the first bid to the last, deserved champions'],
      ['O {art} vai ganhar a chave da cidade 🔑', '{art} is getting the key to the city 🔑'],
      ['Hoje ninguém dorme no bairro 🎆', 'Nobody sleeps in the neighborhood tonight 🎆'],
      ['Coloquei a camisa e não tiro mais', 'Put the shirt on and I’m not taking it off'],
    ],
    hater: [
      ['Campeão contra bot também né 🤡', 'Champion against bots, sure 🤡'], ['Comprou o título no leilão, sem graça', 'Bought the title at auction, boring'],
      ['Quero ver repetir a dose', 'Let’s see them do it again'], ['Sorte de principiante', 'Beginner’s luck'],
      ['Tirando o {art} esse time não é nada', 'Without {art} this team is nothing'], ['{vice} jogou melhor, todo mundo viu', '{vice} played better, everyone saw it'],
      ['Liga fraca, título fraco', 'Weak league, weak title'], ['Até meu avô ganhava com esse elenco', 'Even my grandpa would win with this squad'],
      ['Comemora agora porque a próxima é minha', 'Celebrate now, the next one is mine'],
      ['Com esse leilão até eu era campeão', 'With that auction even I’d be champion'],
      ['Cadê o {vice}? Sumiu né 🤭', 'Where’s {vice}? Vanished huh 🤭'],
      ['Título bom é título difícil, esse foi fácil', 'Good titles are hard ones, this was easy'],
      ['Vou fingir que não vi esse post 🙈', 'I’ll pretend I didn’t see this post 🙈'],
      ['Daqui a pouco tá chorando na próxima', 'Soon crying in the next one'],
    ],
    setorista: [
      ['Apurei: o presidente do {clube} já mira mais uma lenda no próximo leilão', 'Exclusive: {clube}’s president is already eyeing another legend next auction'],
      ['Bastidores: {art} vai ganhar aumento depois dos {gols} gols', 'Inside info: {art} is getting a raise after {gols} goals'],
      ['Clima de festa no vestiário do {clube}, segundo fontes', 'Party mood in the {clube} locker room, sources say'],
      ['O {vice} vai mexer pesado no elenco depois do vice, apurei', '{vice} plans big changes after finishing second, I’m told'],
      ['Fontes confirmam: festa no CT vai até de madrugada', 'Sources confirm: party at the training ground till dawn'],
      ['Apurei que o {art} já recebeu proposta de outro clube', 'I hear {art} already got an offer from another club'],
      ['Bastidores: o presidente prometeu reforço pra próxima', 'Inside: the president promised signings for next season'],
    ],
    corneteiro: [
      ['Campeão, mas aquele goleiro… pelo amor de Deus', 'Champions, but that keeper… my goodness'],
      ['Ganhou, mas sofrendo demais. Meu coração não aguenta', 'We won, but way too much suffering. My heart can’t take it'],
      ['Se não fosse o {art} a gente tava chorando agora', 'If not for {art} we’d be crying right now'],
      ['Campeão com esse meio-campo? Milagre', 'Champions with that midfield? A miracle'],
      ['Campeão, mas o meio-campo me deu gastrite', 'Champions, but the midfield gave me heartburn'],
      ['Ganhou, mas sofreu mais do que devia', 'Won it, but suffered way more than needed'],
      ['Só fico feliz se ganhar a próxima também', 'I’m only happy if we win the next one too'],
    ],
    saudosista: [
      ['Bonito, mas bom mesmo era o time de 3 temporadas atrás', 'Nice, but the team from 3 seasons ago was the real deal'],
      ['Na minha época título se comemorava com radinho de pilha', 'Back in my day we celebrated titles on a pocket radio'],
      ['{art} me lembrou os craques antigos. Quase', '{art} reminded me of the old greats. Almost'],
      ['Igual aquele time de antigamente, que saudade', 'Just like that old team, I miss it'],
      ['Tô velho mas ainda choro com título', 'I’m old but titles still make me cry'],
    ],
  },
  mico: {
    fa: [
      ['Fase ruim, mas a gente não abandona 💪', 'Tough spell, but we never quit 💪'], ['Ano que vem é outro campeonato', 'Next year is another story'],
      ['Clube grande também cai, mas levanta', 'Big clubs fall too, but they get up'], ['Tô com vocês até na lanterna 🔦💛', 'With you even at the bottom 🔦💛'],
      ['O leilão do ano que vem vai ser outro', 'Next year’s auction will be different'],
      ['Calma, próxima temporada a gente volta', 'Easy, we’ll be back next season'],
      ['Fase ruim, mas o amor não acaba', 'Bad spell, but the love never ends'],
    ],
    hater: [
      ['Lanterna com estilo 🔦😂', 'Last place in style 🔦😂'], ['Gastou tudo no goleiro e esqueceu o resto', 'Spent it all on the keeper and forgot the rest'],
      ['Rebaixamento pra várzea JÁ', 'Relegation to the pickup league NOW'], ['O leilão desse aí foi um crime', 'That auction was a crime'],
      ['O {campeao} agradece os 3 pontos garantidos', '{campeao} thanks you for the guaranteed points'], ['Nem o bot perdia tanto', 'Not even a bot loses this much'],
      ['Que vexame, {clube}', 'What a disgrace, {clube}'],
      ['Lanterna até no escuro 🔦', 'Last place even in the dark 🔦'],
      ['Já pensou em jogar outro jogo?', 'Ever thought about playing another game?'],
      ['Esse time é patrocinado pela lanterna', 'This team is sponsored by the flashlight'],
    ],
    setorista: [
      ['Apurei: o presidente do {clube} vai fazer limpa no elenco', 'Exclusive: {clube}’s president is clearing out the squad'],
      ['Reunião de emergência no {clube} depois da lanterna', 'Emergency meeting at {clube} after finishing last'],
      ['Fontes dizem que o técnico do {clube} balança', 'Sources say {clube}’s manager is on thin ice'],
    ],
    corneteiro: [
      ['Avisei desde a primeira rodada que ia dar ruim', 'I warned from round one this would end badly'],
      ['Pagaram caro em quem? Me mostra', 'Who did we overpay for? Show me'],
      ['Esse time não tem alma', 'This team has no soul'],
    ],
    saudosista: [
      ['Na minha época o {clube} não passava essa vergonha', 'Back in my day {clube} didn’t embarrass us like this'],
      ['Saudade do time de antigamente', 'I miss the old team'],
    ],
  },
  compra: {
    fa: [
      ['Ficou lindo demais! 😍', 'Looks amazing! 😍'], ['Clube grande é outra coisa', 'A big club is something else'],
      ['Investimento de quem quer taça', 'That’s how you chase trophies'], ['{clube} subindo de patamar 📈', '{clube} moving up a level 📈'],
      ['Agora ninguém segura', 'Now nobody can stop us'], ['Já quero a camisa', 'I want the shirt already'],
      ['Isso é clube de verdade, {clube}', 'Now that’s a real club, {clube}'], ['Torcida do {clube} com orgulho hoje', '{clube} fans are proud today'],
      ['Investimento certo, clube grande é assim', 'Smart investment, that’s how big clubs do it'],
      ['Agora o {clube} tá com cara de gigante', 'Now {clube} looks like a giant'],
      ['Que capricho, presidente! 👏', 'What style, president! 👏'],
    ],
    hater: [
      ['Dinheiro não compra título 💸', 'Money can’t buy titles 💸'], ['Muito visual, pouco futebol', 'All looks, no football'],
      ['Agora tem que ganhar, hein', 'Now you have to win, huh'], ['Gastou tudo e o elenco continua o mesmo', 'Spent it all and the squad is the same'],
      ['Ostentação de quem tá no meio da tabela', 'Showing off from mid-table'],
      ['Gastou tudo e esqueceu de montar time', 'Spent it all and forgot to build a team'],
      ['Visual novo, mesmo time fraco', 'New look, same weak team'],
    ],
    setorista: [
      ['Confirmado: o {clube} investiu pesado esta semana', 'Confirmed: {clube} invested big this week'],
      ['Apurei que vem mais novidade no {clube} por aí', 'I hear more news is coming at {clube}'],
      ['Diretoria do {clube} quer chegar forte no próximo leilão', '{clube} board wants to go big at the next auction'],
    ],
    corneteiro: [
      ['Bonito. Agora contrata um zagueiro', 'Nice. Now sign a center-back'],
      ['Gasta com visual e esquece o time…', 'Spends on looks and forgets the team…'],
      ['Isso não faz gol', 'This doesn’t score goals'],
    ],
    saudosista: [
      ['Antigamente o escudo era desenhado na mão', 'In the old days the crest was hand drawn'],
      ['Na minha época a camisa era de algodão e a gente ganhava', 'Back then shirts were cotton and we won'],
    ],
  },
  cla: {
    fa: [
      ['Tô dentro! ⚔️', 'I’m in! ⚔️'], ['Clã forte, vai dar trabalho', 'Strong clan, watch out'], ['{cla} vai dominar o ranking', '{cla} will rule the ranking'],
      ['Que nome brabo', 'What a sick name'], ['Chama que eu vou', 'Call me and I’m there'],
      ['{clube} liderando o {cla}, respeito', '{clube} leading {cla}, respect'], ['Clã com cara de campeão', 'A clan that looks like champions'], ['Bora encher o pódio de clãs', 'Let’s fill the clan podium'],
    ],
    hater: [
      ['Mais um clã que vai sumir em uma semana', 'Another clan gone in a week'], ['Clã de um homem só 😂', 'One-man clan 😂'],
      ['{cla}? Nunca ouvi falar', '{cla}? Never heard of it'], ['Ranking de clãs agradece o saco de pancada', 'The clan ranking thanks you for the punching bag'],
      ['Clã bonito no nome, fraco no campo', 'Pretty name, weak on the pitch'], ['Vão juntar 5 pra perder junto', 'Five of them losing together'],
    ],
    setorista: [
      ['Apurei: o {cla} já está recrutando craques do ranking', 'Exclusive: {cla} is already recruiting top managers'],
      ['Movimentação forte nos bastidores dos clãs esta semana', 'Big moves behind the scenes in the clans this week'],
      ['O {cla} quer pódio já na semana que vem, apurei', '{cla} wants the podium next week, I hear'],
    ],
    corneteiro: [
      ['Vamos ver quanto tempo dura', 'Let’s see how long it lasts'],
      ['Clã bom é clã que ganha título', 'A good clan is one that wins titles'],
      ['Tem que ver quem vai entrar nesse {cla}', 'Depends who joins this {cla}'],
    ],
    saudosista: [
      ['Na minha época era só a turma do bairro', 'Back in my day it was just the neighborhood crew'],
      ['Clã bom era o da minha rua, sem internet', 'The best clan was my street, no internet'],
    ],
  },
  podio: {
    fa: [
      ['Monstro da semana! 🔥', 'Beast of the week! 🔥'], ['Esse técnico não para', 'This manager never stops'], ['{tit} títulos numa semana, absurdo', '{tit} titles in a week, insane'],
      ['Respeita o {pos}º lugar', 'Respect the #{pos} spot'], ['Vício saudável 😂', 'A healthy addiction 😂'],
      ['{clube} é o técnico da semana', '{clube} is manager of the week'], ['Ranking tremeu com o {clube}', 'The ranking shook with {clube}'], ['Medalha merecida 🏅', 'A deserved medal 🏅'],
    ],
    hater: [
      ['Não tem vida social, só pode', 'No social life, clearly'], ['Semana que vem cai', 'He’ll drop next week'],
      ['Só ganha sala de bot', 'Only wins rooms full of bots'], ['{tit} títulos e nenhum amigo', '{tit} titles and zero friends'],
      ['Pódio comprado, só pode', 'Bought podium, surely'], ['Semana fraca de concorrência', 'Weak competition this week'],
    ],
    setorista: [
      ['Apurei: o {clube} quer o 1º lugar na semana que vem', 'Exclusive: {clube} wants #1 next week'],
      ['Ranking da semana fechou e o {clube} tá no pódio', 'The weekly ranking is in and {clube} made the podium'],
      ['Fontes: o {clube} jogou até de madrugada pra subir no ranking', 'Sources: {clube} played till dawn to climb the ranking'],
    ],
    corneteiro: [
      ['Pódio é bom, mas cadê o 1º lugar?', 'Podium is nice, but where’s first place?'],
      ['Podia ter ganho mais umas duas salas', 'Could’ve won a couple more rooms'],
      ['{pos}º? Eu queria o 1º', '#{pos}? I wanted first'],
    ],
    saudosista: [
      ['Bom mesmo foi o pódio de umas semanas atrás', 'The podium a few weeks ago was the real one'],
      ['Na minha época o ranking era no caderno', 'Back in my day the ranking was in a notebook'],
    ],
  },
  // 🐤 08/12: notícias do O Martelo sobre a TABELA do ranking por divisões ({clube} = o time citado, {div} = Série A…Várzea)
  tabela: {
    fa: [
      ['Vai dar {clube}! Confia 💛', 'It’s going to be {clube}! Trust 💛'], ['Essa semana é nossa, {div} que se prepare', 'This week is ours, {div} better get ready'],
      ['Arquibancada lotada pro {clube} hoje 🔥', 'Packed stands for {clube} today 🔥'], ['Ninguém segura o {clube} nessa reta final', 'Nobody stops {clube} on the home stretch'],
      ['Cada título vale ouro agora, bora!', 'Every title is gold now, let’s go!'], ['Tô com fé, {clube} não decepciona', 'I believe, {clube} won’t let us down'],
      ['Bora {clube}! Essa tabela vai virar', 'Come on {clube}! This table will turn'],
      ['Coração na mão, mas confiante 🙏', 'Heart in my mouth, but confident 🙏'],
      ['Hoje eu jogo junto, nem que seja no grito', 'Playing along today, even if just shouting'],
      ['{clube} subindo é música pro meu ouvido 🎶', '{clube} climbing is music to my ears 🎶'],
      ['Cada ponto vale um ano de vida', 'Every point is worth a year of my life'],
      ['Quem duvidou do {clube} vai ter que engolir', 'Whoever doubted {clube} will have to swallow it'],
    ],
    hater: [
      ['{clube} vai amarelar, anota aí 🤡', '{clube} will choke, mark my words 🤡'], ['Já vi esse filme, termina em choro', 'Seen this movie, it ends in tears'],
      ['A {div} é pequena demais pra esse papo', 'The {div} is too small for this talk'], ['Segura a emoção, a semana ainda não acabou', 'Hold your horses, the week isn’t over'],
      ['Print tirado pra zoar na segunda 📸', 'Screenshot saved for Monday 📸'],
      ['Subiu hoje, cai amanhã 📉', 'Up today, down tomorrow 📉'],
      ['Essa tabela muda mais que humor de técnico', 'This table changes more than a manager’s mood'],
      ['Aproveita que segunda chega rápido 😏', 'Enjoy it, Monday comes fast 😏'],
      ['{clube} na ponta? Alguém conferiu isso aí?', '{clube} on top? Did anyone check that?'],
      ['Vou guardar esse tuíte pra semana que vem', 'Saving this tweet for next week'],
    ],
    setorista: [
      ['Apurei: o {clube} vai entrar em todas as salas até domingo', 'I hear {clube} will join every room until Sunday'],
      ['Clima tenso na {div}, fontes dizem que ninguém dorme essa semana', 'Tense mood in the {div}, sources say nobody sleeps this week'],
      ['Bastidores: o presidente do {clube} já fez as contas e acha que dá', 'Inside info: {clube}’s president did the math and thinks it’s on'],
      ['Urgente: a tabela da {div} acabou de mexer', 'Breaking: the {div} table just moved'],
      ['Fontes dizem que o vestiário do {clube} explodiu de alegria', 'Sources say the {clube} dressing room exploded with joy'],
      ['Números não mentem: a {div} tá a mais apertada da semana', 'Numbers don’t lie: the {div} is the tightest this week'],
    ],
    corneteiro: [
      ['Se o {clube} tivesse jogado direito antes, não tava nesse sufoco', 'If {clube} had played right before, we wouldn’t be in this mess'],
      ['Sofrimento todo santo domingo, não aguento mais', 'Suffering every single Sunday, I can’t take it'],
      ['Com esse técnico eu não confio não', 'I don’t trust this manager at all'],
      ['Tá bom, mas ainda falta muito', 'Fine, but there’s a long way to go'],
      ['Passou um, mas toma gol bobo igual', 'Passed one, still concedes silly goals'],
      ['Comemorar só no domingo, calma aí', 'Celebrate on Sunday, slow down'],
    ],
    saudosista: [
      ['Briga boa assim só nas temporadas antigas', 'A fight like this only in the old seasons'], ['Na minha época a {div} era decidida no grito', 'Back in my day the {div} was decided by shouting'],
      ['Na minha época a tabela era no jornal de papel 📰', 'Back in my day the table was in the paper 📰'],
      ['Disputa assim lembra os anos 90', 'A race like this reminds me of the 90s'],
      ['Meu radinho de pilha não aguenta essa emoção 📻', 'My little radio can’t handle this 📻'],
    ],
  },
  // 🧪 08/12: resenha/doping SEM NOME — a torcida também não sabe quem foi
  doping: {
    fa: [['Que não seja o meu time, por favor 🙏', 'Please don’t let it be my team 🙏'], ['Tô tranquilo, aqui é tudo no suor', 'I’m calm, here it’s all sweat'], ['Quero saber quem é! 👀', 'I want to know who it is! 👀']],
    hater: [['Já sei quem é, todo mundo sabe 😏', 'I know who it is, everyone knows 😏'], ['Explica muita coisa da tabela 🤡', 'Explains a lot about the table 🤡'], ['Tira mais pontos que é pouco!', 'Take more points, that’s not enough!']],
    setorista: [['Apurei: o clube vai recorrer, mas a chance é pequena', 'I hear the club will appeal, but chances are slim'], ['Fontes dizem que o exame foi feito logo depois do leilão', 'Sources say the test was right after the auction'], ['O Martelo não revela, mas o caso é na {div}', 'O Martelo won’t say, but the case is in the {div}']],
    corneteiro: [['Por isso que a {div} tá esse caos', 'That’s why the {div} is such a mess'], ['Era só jogar limpo, gente', 'You just had to play clean, people']],
    saudosista: [['Na minha época o que dopava era o café da concentração', 'Back in my day the only doping was training-camp coffee']],
  },
  manual: {
    fa: [
      ['Falou tudo! 👏', 'Well said! 👏'], ['Vamo que vamo 💪', 'Let’s go 💪'], ['Esse presidente fala o que a torcida pensa', 'This president speaks for the fans'],
      ['Assino embaixo', 'I second that'], ['É isso, {clube}!', 'That’s it, {clube}!'],
      ['Presidente que fala com a torcida é outro nível', 'A president who talks to the fans is another level'], ['Arrepiei 🔥', 'Goosebumps 🔥'], ['Isso vai pro mural do clube', 'This goes on the club wall'],
      ['Falou tudo! 👏', 'Said it all! 👏'],
      ['Assino embaixo ✍️', 'I’d sign that ✍️'],
      ['Esse presidente entende de bola', 'This president knows football'],
      ['Tô contigo nessa! 💛', 'With you on this one! 💛'],
    ],
    hater: [
      ['Fala muito e ganha pouco 🤡', 'Talks a lot, wins little 🤡'], ['Print pra cobrar depois 📸', 'Screenshotting this for later 📸'],
      ['Ninguém perguntou', 'Nobody asked'], ['Menos tuíte, mais título', 'Fewer posts, more titles'],
      ['Apaga antes que dê vergonha', 'Delete it before it’s embarrassing'], ['Postou e já tá perdendo', 'Posted and already losing'],
      ['Ninguém perguntou 🙄', 'Nobody asked 🙄'],
      ['Fala muito, ganha pouco', 'Talks a lot, wins little'],
      ['Mais um tuíte pra minha coleção de micos', 'Another one for my blooper collection'],
    ],
    setorista: [
      ['Apurei que o presidente do {clube} escreveu isso ainda no vestiário', 'I hear {clube}’s president wrote this from the locker room'],
      ['Recado dado. Os bastidores ferveram', 'Message sent. The backstage is boiling'],
      ['A diretoria do {clube} confirmou: o presidente falou sério', '{clube}’s board confirms: the president meant it'],
      ['Anotado. Vou repercutir no plantão', 'Noted. Will cover it on air'],
    ],
    corneteiro: [
      ['Fala bonito, mas e o meio-campo?', 'Nice words, but what about the midfield?'],
      ['Menos post e mais treino, presidente', 'Less posting, more training, president'],
      ['Bonito, agora joga', 'Nice, now go play'],
      ['Menos tuíte e mais título', 'Fewer tweets, more titles'],
    ],
    saudosista: [
      ['Na minha época presidente não ficava postando', 'Back in my day presidents didn’t post online'],
      ['Bom era quando a gente só via o jogo no radinho', 'The good days were just the game on the radio'],
      ['No meu tempo isso se resolvia no campo', 'In my time we settled this on the pitch'],
    ],
  },
}

// 🔥 torcida do RIVAL (aparece no post do seu rival, provocando o SEU time: {meu})
const RIVAL: F[] = [
  ['Tá vendo, {meu}? Aprende 😎', 'See that, {meu}? Take notes 😎'], ['O {meu} tá onde mesmo? 🤡', 'Where’s {meu} again? 🤡'],
  ['Clássico é nosso, {meu}. Sempre foi', 'The derby is ours, {meu}. Always was'], ['Manda um abraço pro {meu} 👋', 'Say hi to {meu} 👋'],
  ['O {meu} assistindo de casa 📺', '{meu} watching from home 📺'], ['Freguês, {meu}. Freguês', 'Pushovers, {meu}. Pushovers'],
  ['Esperando a resposta do {meu}… sentado', 'Waiting for {meu} to answer… sitting down'], ['Isso aqui o {meu} só vê no videogame', '{meu} only sees this in video games'],
]

function semente(k: string): () => number {
  let h = 2166136261
  for (let i = 0; i < k.length; i++) { h ^= k.charCodeAt(i); h = Math.imul(h, 16777619) }
  return () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return ((h >>> 0) % 100000) / 100000 }
}
const pega = <T,>(r: () => number, l: T[]): T => l[Math.floor(r() * l.length) % l.length]

/** troca {x} pelos dados; se faltar algum dado que a frase usa, a frase não serve (devolve null) */
function preenche(t: string, dados: Record<string, string>): string | null {
  let ok = true
  const out = t.replace(/\{(\w+)\}/g, (_, k: string) => { const v = dados[k]; if (!v) ok = false; return v ?? '' })
  return ok ? out : null
}

const PESO: [Exclude<Persona, 'rival'>, number][] = [['fa', .34], ['hater', .28], ['setorista', .13], ['corneteiro', .14], ['saudosista', .11]]

// 🔁 09/12 (Diego: "os comentários têm que variar mais… muita coisa se repetindo em vários tuítes iguais"): a frase é de UM post só na
// tela — o primeiro que usa fica com ela, os outros sorteiam outra. (Memória do aparelho; esvazia sozinha quando passa de 600.)
const donoDaFrase = new Map<string, string>()
const frasePega = (frase: string, post: string): boolean => {
  const dono = donoDaFrase.get(frase)
  if (dono && dono !== post) return false
  if (!dono) { if (donoDaFrase.size > 600) donoDaFrase.clear(); donoDaFrase.set(frase, post) }
  return true
}
export function torcidaDoPost(o: {
  k: string; grupo: GrupoPost; dados: Record<string, string>; ehDoMeuRival: boolean; meuClube: string | null; tr: (pt: string, en: string) => string
  /** 🐤 08/12 (Diego: "às vezes os 3, às vezes 2, às vezes 1, às vezes não"): na Comunidade cada post leva de 0 a 3 */
  ateTres?: boolean
}): Comentario[] {
  const r = semente(o.k + '#torcida')
  const falas = FALAS[o.grupo]
  const qtd = o.ateTres ? Math.floor(r() * 4) : 3 + Math.floor(r() * 3)
  const out: Comentario[] = [], usados = new Set<string>(), botsUsados = new Set<string>()
  for (let i = 0; i < qtd * 6 && out.length < qtd; i++) {
    let x = r(), persona: Exclude<Persona, 'rival'> = 'fa'
    for (const [p, w] of PESO) { if (x < w) { persona = p; break } x -= w }
    if (o.grupo === 'mico' && persona === 'fa' && r() < .4) persona = 'hater' // lanterna apanha mais
    const lista = falas[persona]
    if (!lista?.length) continue
    const [pt, en] = pega(r, lista)
    if (usados.has(pt) || !frasePega(pt, o.k)) continue
    const texto = preenche(o.tr(pt, en), o.dados)
    if (!texto) continue
    const livres = NOMES[persona].filter(b => !botsUsados.has(b))
    if (!livres.length) continue
    const bot = pega(r, livres)
    usados.add(pt); botsUsados.add(bot)
    out.push({ bot, persona, texto })
  }
  // 🔥 no post do MEU rival, a torcida dele provoca o MEU time (1 ou 2 comentários, por cima)
  if (o.ehDoMeuRival && o.meuClube) {
    const rr = semente(o.k + '#rival#' + o.meuClube), q = 1 + Math.floor(rr() * 2), tag = (o.dados.clube || 'rival').toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, '').slice(0, 14)
    const vistos = new Set<number>()
    for (let i = 0; i < 6 && vistos.size < q; i++) {
      const idx = Math.floor(rr() * RIVAL.length)
      if (vistos.has(idx)) continue
      vistos.add(idx)
      const [pt, en] = RIVAL[idx]
      if (!frasePega('rival:' + pt + o.meuClube, o.k)) continue
      const texto = preenche(o.tr(pt, en), { ...o.dados, meu: o.meuClube })
      if (texto) out.unshift({ bot: `torcida_${tag || 'rival'}`, persona: 'rival', texto })
    }
  }
  return out
}

/** quantas frases cada grupo tem (a trava confere que nenhum ficou magro e que PT/EN andam juntos) */
export function contaFalas(): Record<GrupoPost, number> {
  const out = {} as Record<GrupoPost, number>
  for (const g of Object.keys(FALAS) as GrupoPost[]) out[g] = Object.values(FALAS[g]).reduce((a, l) => a + (l?.length ?? 0), 0)
  return out
}
