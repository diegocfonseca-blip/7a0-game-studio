import type { Card, Fame, Sector } from './types'

// ─── O catálogo de cartas ────────────────────────────────────────────
// NÍVEL exibido na carta (o `fame` guia CPU/curadoria e é convertido no label):
// 5 = LENDA (faixa estreita e altíssima)
// 4 = CRAQUE
// 3 e 2 = BOM JOGADOR (2 tem faixa mais LARGA — "o Obina tem dias")
// 1 = FOI PROFISSIONAL (limitado, overall baixo) / também incógnitas geradas
// `promessa: true` = 5º tier PROMESSA (fez auge só como promessa aqui e virou
//   estrela na Europa) — fica ABAIXO de craque, mesmo com fame 3/4 interno.
// O selo 🃏 folclórico é à parte (campo `folk`) — vibe, não nível.

type C = { name: string; club: string; year: number; fame: Fame; lo: number; hi: number; bio?: string; folk?: boolean; promessa?: boolean }

// texto de referência que aparece na carta-lembrança do álbum (só o campeão
// ganha). Mapeado por nome — assim dá pra ir preenchendo aos poucos sem mexer
// no catálogo. Quem não tem bio ainda mostra um texto genérico por categoria.
export const BIOS: Record<string, string> = {
  "Alexandre Pato": "Menino-prodígio: explodiu no Inter adolescente, campeão do Mundial de 2006 aos 17, e virou joia no Milan antes das lesões cobrarem o preço.",
  "Figueroa": "Chileno de alma colorada — tricampeão brasileiro pelo Inter (75/76) e eleito o melhor zagueiro do mundo três vezes. Elegância e leitura de jogo de outro planeta.",
  "Ademir de Menezes": "O 'Queixada' do Expresso da Vitória — artilheiro da Copa de 1950 e um dos maiores centroavantes da história do Vasco e do Brasil.",
  "Luizão": "Centroavante possante do Corinthians campeão do Mundial de 2000 e da Seleção de 2002 — força, impulsão e faro de gol.",
  "César Sampaio": "Volante de primeira classe do Palmeiras dos anos 90 e da Seleção — marcou de cabeça o primeiro gol da Copa de 98.",
  "Waldir Peres": "Goleiro titular do Brasil na Copa de 82 e ídolo eterno do São Paulo — reflexos e mais de uma década defendendo o Tricolor.",
  "Nelinho": "Lateral-direito do Cruzeiro campeão da Libertadores de 76 — mestre das cobranças de efeito e de um gol de trivela inesquecível na Copa de 78.",
  "Josimar": "Lateral-direito revelado no Botafogo — explodiu na Copa de 86 com dois petardos de fora da área que pararam o mundo.",
  "Raphinha": "Ponta veloz e decisivo do Barcelona — dribles, gols e assistências que o levaram a artilheiro e protagonista da Champions.",
  "Gabriel Magalhães": "Zagueiro dominante do Arsenal — imponente no jogo aéreo dos dois lados e um dos melhores centrais da Premier League.",
  "Bremer": "Zagueirão forte e rápido, muralha da Juventus — cabeceio, marcação sob pressão e saída de bola de nível europeu.",
  "Thomas Müller": "O 'Raumdeuter' do Bayern — mestre em achar espaços, campeão do mundo em 2014 e uma máquina de gols e assistências pela Alemanha.",
  "Reus": "Craque canhoto e fiel ao Dortmund — dribles, gols e categoria. Talento gigante perseguido pelo azar das lesões nas grandes decisões.",
  "Djorkaeff": "Meia-artista francês campeão do mundo em 98 — voleios, faltas e classe pura pelo Inter e pela seleção.",
  "Petit": "Volante elegante de cabelo ao vento — fez o 3º gol da França na final de 98 e mandou no meio-campo do Arsenal.",
  "Deschamps": "O capitão vencedor — bi da Champions, campeão do mundo em 98 como jogador e em 2018 como técnico. Discreto e decisivo.",
  "Foden": "Cria do Manchester City e joia inglesa — canhota refinada, dribles curtos e eleito o melhor da Premier League em 2024.",
  "Ter Stegen": "Goleiro alemão do Barcelona — reflexos felinos e jogo de pés de linha, referência moderna embaixo das traves.",
  "Maguire": "Zagueirão inglês que já valeu uma fortuna e vestiu a braçadeira do United — herói e alvo de memes na mesma temporada, mas cabeçudo dos dois lados do campo.",
  "Ricardo Quaresma": "O rei da TRIVELA — chutes e passes com a parte de fora do pé que desafiavam a física. Mais firula de craque do que títulos: folclore puro do futebol português.",
  "Nani": "Ponta explosivo do Manchester United — dribles, força e petardos de fora. Parceiro do CR7 no United e campeão da Euro 2016 com Portugal.",
  "Carvajal": "Lateral-direito do Real Madrid — subidas incansáveis e faro de gol em decisão. Multicampeão da Champions e campeão da Euro.",
  "Cucurella": "Lateral-esquerdo espanhol de cabeleira marcante — motorzinho pela ponta, campeão da Euro 2024 e da Champions pelo Chelsea.",
  "Míchel Salgado": "Lateral-direito raçudo dos Galácticos do Real Madrid — marcação dura e mais de uma década de títulos na Espanha.",
  "Ivanović": "Lateral e zagueiro sérvio possante do Chelsea — forte na marcação, mortal no jogo aéreo e decisivo em finais europeias.",
  "Sneijder": "Meia holandês genial — cérebro da Inter da tríplice coroa de 2010 e quase campeão do mundo. Passe e bomba de fora de sobra.",
  "Abel Ferreira": "Lateral apagado em Portugal que virou GIGANTE como TÉCNICO — bicampeão da Libertadores pelo Palmeiras. Na carta, joga só de brincadeira. 🃏",
  "Payet": "Meia-artista francês do Olympique de Marseille — faltas mágicas, passes de fantasia e herói da Euro 2016 jogando em casa.",
  "Souza": "Volante marcador do São Paulo na virada do milênio — pegada firme e saída de bola simples, alicerce do meio-campo.",
  "Giovanni": "Meia habilidoso revelado no Santos — dribles, visão de jogo e gols que o levaram ao Barcelona. Craque dos anos 90.",
  "Rodrigo Souto": "Meia-volante rodado do Vasco nos anos 2000 — marcação, chegada ao ataque e muita entrega no meio.",
  "Luciano": "Atacante-camisa 10 do São Paulo — faro de gol, dribles curtos e liderança. Um dos xodós recentes do Morumbi.",
  "Caio Ribeiro": "Promessa de ouro dos anos 90 — talento e faro de gol que encantaram no São Paulo e nas seleções de base. Hoje, craque de microfone.",
  "Oséas": "Centroavante artilheiro dos anos 90 — oportunista de área, goleador por Cruzeiro e Palmeiras.",
  "Donizete Pantera": "A Pantera — centroavante veloz e matador, artilheiro do Vasco campeão brasileiro de 1997.",
  "Galeano": "Volante do Palmeiras da Libertadores de 99, que também quebrava galho na zaga — marcação e raça no meio.",
  "Cláudio Pitbull": "Centroavante matador e xodó do Coritiba — faro de gol, raça de pitbull na área e artilharias que marcaram época.",
  "Domingos": "Zagueiro titular do Santos bicampeão paulista (2006 e 2007) — firme na marcação, viveu ali o melhor momento da carreira.",
  "Evaristo de Macedo": "Um dos maiores atacantes da história do Flamengo — artilheiro e multicampeão nos anos 50, que ainda brilhou no Barcelona e no Real Madrid. Lenda dentro e fora de campo.",
  "Rogério (pedala Robinho)": "Lateral-direito campeão da Libertadores de 99 pelo Palmeiras — carreira bem melhor do que lembram, apesar de ter entrado pra história como vítima das pedaladas do Robinho. 😅",
  "Richarlyson": "Lateral-esquerdo e volante versátil do São Paulo tricampeão brasileiro (2006, 2007 e 2008) — marcação, apoio pela ponta e muita regularidade.",
  "Enner Valencia": "Artilheiro equatoriano de força e oportunismo — goleador da seleção e do Internacional, sempre bem posicionado na área.",
  "Alan Patrick": "Camisa 10 do Internacional — criação, chute de fora e cobranças ensaiadas. Cérebro e líder do time colorado.",
  "Bernabei": "Lateral-esquerdo argentino do Internacional — velocidade e apoio pela ponta, bom pé pra cruzar e pra chutar.",
  "Matheus Pereira": "Meia habilidoso e criativo — dribles curtos, passes de visão e talento pra encantar a torcida.",
  "Kaio Jorge": "Centroavante que renasceu no Cruzeiro — faro de gol, jogo de costas e a volta por cima após as lesões na Juventus. De promessa do Santos a artilheiro de volta à Seleção.",
  "Neilton": "Ponta veloz e cheio de dribles — a promessa apelidada de 'novo Robinho' que foi campeão brasileiro jovem pelo Cruzeiro.",
  "GarrinSha": "Atacante haitiano batizado em homenagem ao Mané — virou febre no Carioca de 2026 com um golaço na estreia dos sonhos contra o Flamengo em Moça Bonita, pelo Bangu.",
  "Matheus Cunha": "Atacante brasileiro de força, técnica e faro de gol — explodiu no Wolves e virou titular da Seleção. Joga por dentro ou aberto pelos lados.",
  "Matip": "Zagueiro camaronês elegante — forte na saída de bola e no jogo aéreo, campeão da Champions e da Premier League pelo Liverpool.",
  "Keisuke Honda": "Camisa 10 japonês de personalidade — chute forte, faltas venenosas e liderança em três Copas do Mundo. Ídolo do CSKA e do Milan.",
  "Salomon Kalou": "Atacante marfinense veloz e oportunista — anos de Chelsea com Premier League, Copas da Inglaterra e a Champions de 2012.",
  "Bolívar": "Capitão e xerife do Inter bicampeão da Libertadores (2006 e 2010) e do Mundial de 2006. Liderança e raça que a torcida colorada nunca esquece.",
  "Índio": "Zagueirão de confiança, dupla eterna com Bolívar nas glórias do Inter — Libertadores, Mundial e um carinho especial do Beira-Rio.",
  "Dener": "Gênio do drible dos anos 90 — talento que encantava o país e seria titular da Seleção. Patrimônio eterno, partiu cedo demais.",
  "Adriano Gol Contra": "O zagueirão do Madureira que virou lenda do “Inacreditável Futebol Clube” — o rei do gol contra, folclore puro.",
  "Zagallo": "O Velho Lobo. Ponta bicampeão do mundo (58 e 62) ao lado de Pelé e Garrincha — o maior amuleto do futebol brasileiro.",
  "Hélton": "Goleiro revelado no Vasco de 2000 e ídolo eterno do Porto — mais de uma década de grife europeia.",
  "Igor Catatau": "Puro suco da resenha carioca. O nome já arranca risada na mesa — carta de meme por excelência.",
  "Yago Pikachu": "Pikachu! Lateral-atacante elétrico, virou artilheiro e ídolo no Fortaleza — apelido e gols de resenha.",
  "James Rodríguez": "Craque colombiano, Bola de Ouro da Copa de 2014, que passou pelo São Paulo — passe refinado e grife mundial.",
  "Ruy Cabeção": "O “Cabeção”. Lateral rodado e raçudo — o apelido virou folclore por si só.",
  "Fernando Diniz": "Meia dos anos 2000 que virou o técnico do jogo bonito e das maiores resenhas do país.",
  "Adílio": "O camisa 8 da era de ouro do Flamengo — campeão do mundo em 81 ao lado de Zico. Grife histórica carioca.",
  "Igor Thiago": "Menino ex-Cruzeiro que explodiu na Europa (Brugge, Brentford) — promessa moderna de alto teto.",
  "Suárez": "O Pistoleiro. Craque uruguaio que fez uma temporada absurda no Grêmio em 2023 — grife de elite mundial.",
  "Estêvão": "A joia do Palmeiras que o mundo inteiro quis — drible e faro de craque, rumo à Europa como fenômeno.",
  "Tevez": "O Apache. Craque argentino que carregou o Corinthians ao Brasileirão de 2005 — talento e raça de sobra.",
  "Seedorf": "Tetracampeão da Champions que foi fechar a carreira no Botafogo — pura grife e elegância holandesa.",
  "Depay": "Estrela holandesa (Barça, United) que desembarcou no Corinthians — nome de peso no mercado.",
  "Pablo Marí": "Zagueiro espanhol do Flamengo campeão da Libertadores de 2019 — sólido e vencedor.",
  "Jô": "O enigma. Artilheiro do Corinthians campeão de 2015 e alvo eterno de resenha pela entrega oscilante.",
  "Dimba": "Artilheiro do primeiro Brasileirão de pontos corridos (2003) pelo Goiás — 31 gols de puro folclore.",
  "Josiel": "Artilheiro do Brasileirão de 2007 pelo Paraná — brilhou forte e sumiu depois. Folclore dos pontos corridos.",
  "Dinei": "O trombador folclórico do Corinthians — raça, gols de pivô e resenha garantida.",
  "Michael": "Velocidade e dribles imprevisíveis pelo Flamengo campeão de 2020 — ninguém sabia o que ele ia fazer (às vezes nem ele).",
  "Marta": "A Rainha. Melhor do mundo 6 vezes — o maior nome do futebol brasileiro, sem distinção.",
  "Márcio Araújo": "Volante do “ame ou odeie” — rei do desarme e da polêmica no Flamengo. Resenha garantida.",
  "Hernane Brocador": "O Brocador. 2013 mágico no Flamengo: 36 gols e a Copa do Brasil — todo mundo lembra.",
  "Jorge Henrique": "Corria o campo todo, dava o chute no vácuo e provocava geral — Corinthians campeão de tudo em 2011-12.",
  "Ribamar": "“Hoje tem gol do Ribamar!” — o meme virou hino. Carta disputada a tapa só pela zoeira.",
  "Chay": "O herói do acesso do Botafogo em 2021 que brilhou forte e sumiu rápido — folclore instantâneo.",
  "Lincoln": "O ex-Flamengo da chance perdida na final contra o Liverpool. Piso baixo, emoção alta no leilão.",
  "Negueba": "A alegria nas pernas. Ícone folclórico dos anos 2010 — revelação que virou resenha eterna.",
  "Alex Muralha": "A “Muralha” que virou meme no Flamengo de 2017 — apelido de paredão, falhas de folclore. Carisma involuntário.",
  "Sidão": "Goleiro folclórico do São Paulo — até fez gol, mas as falhas renderam mais resenha que as defesas.",
  "Alecsandro": "O Alecgol. Centroavante rodado e de faro, campeão da Libertadores de 2013 pelo Galo — nome que todo mundo conhece.",
  "Pelé": "O Rei do Futebol. O maior de todos os tempos, topo absoluto do esporte mundial.",
  "Garrincha": "A alegria do povo. Dribles previsíveis, porém imparáveis, que carregaram o Brasil ao bi em 62.",
  "Ronaldo": "O Fenômeno. O maior camisa 9 da história: velocidade bizarra e potência que destruía defesas.",
  "Romário": "O gênio da grande área. Arranque curto mortal e frieza cirúrgica — campeão do mundo em 94.",
  "Neymar": "O maior talento técnico da última geração. O rei dos dribles plásticos.",
  "Zico": "O maior camisa 10 da história do Flamengo e a essência do futebol brasileiro pós-Pelé.",
  "Ronaldinho Gaúcho": "O auge mais plástico e mágico do futebol moderno. Fazia mágica sorrindo.",
  "Rivaldo": "Gênio da Copa de 2002. Passada elegante, finalização cirúrgica, eleito o melhor do mundo.",
  "Sócrates": "O Doutor. Inteligência pura, passes de calcanhar milimétricos e um dos maiores líderes do esporte.",
  "Jairzinho": "O Furacão da Copa. Único a marcar em todas as partidas de um Mundial (1970).",
  "Zizinho": "O grande ídolo de Pelé. Mestre do drible e do passe que dominou o futebol sul-americano.",
  "Leônidas da Silva": "O Diamante Negro. Inventor da bicicleta, artilheiro da Copa de 1938.",
  "Taffarel": "O maior goleiro da história da Seleção. O \"sai que é sua\" virou mantra nacional em 94.",
  "Gilmar": "O goleiro dos dois primeiros títulos mundiais (58 e 62). Sobriedade absoluta sob as traves.",
  "Rogério Ceni": "O goleiro-artilheiro que revolucionou a posição e fechou o gol no Mundial de 2005.",
  "Carlos Alberto Torres": "O Capita eterno do tri, autor do gol mais icônico da história das Copas.",
  "Nílton Santos": "A Enciclopédia do Futebol. Praticamente inventou a função do lateral moderno que ataca.",
  "Cafu": "Fôlego interminável, três finais de Copa seguidas e dono da lateral da Seleção por uma década.",
  "Roberto Carlos": "Transformou potência em arte. O chute de esquerda mais temido do planeta.",
  "Djalma Santos": "Uma rocha na lateral. Primeiro grande bicampeão mundial do Brasil.",
  "Domingos da Guia": "O Divino Mestre. Inventou a saída de bola driblando, na década de 1930.",
  "Lúcio": "O Cavalo de Aço. Desarmava e arrancava com a bola dominada até o ataque. Capitão de 2002.",
  "Hilderaldo Bellini": "O homem que inventou o gesto de erguer a taça. Capitão do primeiro título mundial.",
  "Didi": "O inventor da folha seca. Maestro do primeiro título mundial e melhor jogador da Copa de 58.",
  "Rivelino": "O dono do Maracanã. Chute canhoto violento e o drible da vaca que encantou o mundo.",
  "Vinicius Jr": "O protagonista da nova geração. Velocidade e drible que decidem Champions pelo Real Madrid.",
  "Casemiro": "O cão de guarda mais premiado do futebol. Pilar de um Real Madrid multicampeão da Champions.",
  "Rodrygo": "Iluminado nos momentos de pressão. Técnica e faro de gols decisivos no Real Madrid.",
  "Éder Militão": "Força e velocidade no mano a mano. Pilar defensivo do Real Madrid campeão da Champions.",
  "Marquinhos": "Zagueiro-capitão do PSG e da Seleção. Saída de bola e liderança há mais de uma década na Europa.",
  "Alisson": "Paredão da Seleção e do Liverpool. Posicionamento perfeito e frieza cirúrgica nos pênaltis.",
  "Bruno Guimarães": "Ditador de ritmo. Une a raça inglesa com a ginga e a visão de jogo brasileira no Newcastle.",
  "Lucas Paquetá": "Meia criativo de muita técnica e chegada à área. Do Flamengo pra Europa como craque.",
  "João Gomes": "Volante de pulmão infinito. Marca, recupera e ainda chega na área — revelação do Flamengo.",
  "Gabriel Jesus": "Camisa 9 de muita movimentação e entrega. Do Palmeiras direto pra Premier League.",
  "Richarlison Pombo": "O Pombo. Centroavante de raça, gols de bicicleta e entrega máxima pela Seleção.",
  "Endrick": "A joia de Palmeiras e Real Madrid. Finalização precoce de craque — o futuro do ataque.",
  "Antony": "Ponta canhoto de dribles e chute colocado. Do São Paulo pro Ajax e Manchester United.",
  "Vitor Roque": "O Matador. Centroavante jovem, forte e finalizador — do Athletico ao Barcelona.",
  "Yuri Alberto": "Faro de gol apurado. Artilheiro jovem que virou referência no Corinthians.",
  "Wesley": "Lateral moderno do Flamengo: potência, arrancada e muita chegada ao ataque.",
  "Deyverson": "O guerreiro folclórico. Roubou a bola e fez o gol do título da Libertadores de 2021 pelo Palmeiras.",
  "Marcos": "O São Marcos. Fez milagres na Libertadores de 99 e foi o paredão do penta em 2002.",
  "Emerson Leão": "Goleiro de personalidade e reflexo felino. Um dos maiores do Brasil nos anos 70.",
  "Júlio César": "No auge na Itália, foi eleito o melhor goleiro do mundo. Agilidade e explosão impressionantes.",
  "Cássio": "O gigante do Corinthians. Herói do Mundial de 2012, especialista em pegar pênalti.",
  "Manga": "Lenda dos anos 70. Jogava sem luvas, com os dedos tortos das boladas — puro folclore e raça.",
  "Castilho": "O maior goleiro da história do Fluminense. Elegância e segurança sob as traves.",
  "Dani Alves": "Uma máquina de empilhar taças. Revolucionou a lateral no Barcelona quase como um meia.",
  "Marcelo": "A habilidade de um camisa 10 jogando na lateral-esquerda. Empilhou Champions no Real Madrid.",
  "Júnior Maestro": "O Maestro. Inteligência pura com a bola nos pés no Flamengo de 81 e na Seleção de 82.",
  "Leandro": "Elegância absurda. Cruzava como ninguém no Flamengo dos anos 80.",
  "Filipe Luís": "Um estrategista em campo: leitura tática perfeita e saída de bola impecável.",
  "Aldair": "Frieza e elegância. Posicionamento impecável, pilar do tetra em 94 e ídolo na Roma.",
  "Thiago Silva": "Monstro da leitura tática. Um dos defensores mais perfeitos por antecipação da era moderna.",
  "Luís Pereira": "Técnica tão refinada que saía jogando driblando os atacantes. Ídolo no Palmeiras.",
  "Mauro Ramos": "Capitão do bicampeonato de 62. Elegância pura na zaga do Santos de Pelé.",
  "Falcão": "O Rei de Roma. Ditava o ritmo do jogo com uma elegância que redefiniu a posição de volante.",
  "Gérson Canhotinha de Ouro": "A Canhotinha de Ouro. Lançamentos de 40 metros que caíam no peito dos atacantes no tri de 70.",
  "Kaká": "Arranques verticais avassaladores e elegância pura. Último brasileiro a ganhar a Bola de Ouro.",
  "Raí": "O terror do Barcelona no Mundial de 92. Forte, elegante e decisivo nas grandes finais.",
  "Ademir da Guia": "O Divino. O maestro do Palmeiras, dono do ritmo do jogo com uma classe única.",
  "Neto": "A canhota mais precisa do país no início dos anos 90. Carregou o Corinthians ao primeiro título brasileiro.",
  "D'Alessandro": "O dono de Porto Alegre. Liderança, categoria e idolatria eterna no Internacional.",
  "Paulinho": "O volante que virava atacante. Defendia com raça e aparecia na área pra fazer gols decisivos.",
  "Clodoaldo": "O garoto que limpou o meio em 70 e driblou quatro italianos no gol mais bonito das Copas.",
  "Dunga": "A liderança em forma de homem. Garantiu a solidez mental e defensiva do tetra em 94.",
  "Juninho Pernambucano": "O maior batedor de faltas da história. Rei absoluto na França com sua precisão.",
  "Tostão": "Inteligência pura e raciocínio na velocidade da luz. O parceiro perfeito de Pelé em 70.",
  "Bebeto": "Movimentação e voleios perfeitos. Formou com Romário a dupla mais icônica do tetra.",
  "Careca": "Centroavante técnico, elegante e letal. Fez dupla histórica com Maradona no Napoli.",
  "Reinaldo": "Gênio dos gramados. Se não fossem os joelhos, brigaria com os maiores artilheiros da história.",
  "Robinho": "Pedaladas inesquecíveis que tiraram o Santos da fila. Futebol moleque de muita ousadia.",
  "Adriano": "O Imperador. Força física assustadora e uma patada de esquerda que virou lenda.",
  "Edmundo": "O Animal. Genialidade com a bola e um temperamento explosivo — talento puro.",
  "Roberto Dinamite": "O maior artilheiro da história do Brasileirão e lenda máxima do Vasco.",
  "Hulk": "Potência física e chutes de fora da área que parecem mísseis. Carregou o Galo.",
  "Luís Fabiano": "O Fabuloso. Centroavante completo, forte e de finalização cirúrgica.",
  "Bruno Henrique": "O predestinado do Flamengo. Velocidade e decisão em finais de Libertadores.",
  "Vavá": "O Peito de Aço. Raça e força, decisivo com gols nas finais das Copas de 58 e 62.",
  "Gabigol": "O predestinado. Faro de gol absurdo e poder de decisão gigante em finais de Libertadores.",
  "Evair": "A elegância em forma de camisa 9. Jogava de cabeça erguida e batia pênaltis com frieza.",
  "Fred": "O mestre do primeiro toque. Um dos centroavantes mais letais do futebol nacional.",
  "Obina": "O homem que a torcida jurava ser melhor que o Eto'o. Carisma puro e gols salvadores no Flamengo.",
  "Túlio Maravilha": "O marketing em pessoa. Prometia gols, criava apelidos e perseguiu os mil gols com irreverência.",
  "Renato Gaúcho": "O rei do Rio e de Porto Alegre. Marrento ao extremo, decidia até Mundial.",
  "Petkovic": "Gringo com alma brasileira. Cobranças de falta perfeitas que orquestraram o título de 2009.",
  "Valdivia": "O Mago. Destruía o jogo com dribles plásticos, provocações e genialidade.",
  "Dadá Maravilha": "O homem dos voos rasantes. Dizia que gol feio é não fazer — puro folclore e frases icônicas.",
  "Dida": "Frieza que assustava atacantes. Envergadura absurda e terror dos pênaltis, bicampeão da Champions pelo Milan.",
  "Fábio": "Uma das maiores consistências do país. Reflexo puríssimo que seguiu operando milagres no Cruzeiro.",
  "Jefferson": "Goleiro de defesas de cinema. Passou anos fazendo o impossível parecer normal no Botafogo.",
  "Zetti": "Elegância sob as traves. Esteio do São Paulo bicampeão do mundo no início dos anos 90.",
  "Carlos Germano": "Paredão do Vasco campeão da Libertadores de 98, seguro e decisivo nos mata-matas.",
  "Ronaldo Giovanelli": "Goleiro do Corinthians campeão paulista de 90, reflexos rápidos e boa saída.",
  "Velloso": "Goleiro raçudo do Palmeiras da Parmalat, peça da base vencedora dos anos 90.",
  "Harlei": "Ídolo do Goiás por mais de uma década. Regularidade e identificação total com o clube.",
  "Sérgio": "Goleiro do Palmeiras campeão brasileiro de 93, seguro e experiente.",
  "Wagner Leite": "Goleiro rodado dos anos 90, com passagens marcantes pelo Atlético-MG.",
  "Félix": "O goleiro do tri de 70. Estilo espetaculoso e reflexos felinos na Seleção.",
  "Weverton": "Regularidade assustadora e frieza nos jogos decisivos. Peça da era mais vencedora do Palmeiras.",
  "Victor": "O São Victor do Horto. Entrou pra história com a defesa de pé contra o Tijuana na Libertadores.",
  "Danrlei": "A raça imortal do Grêmio. Fechou o gol tricolor nas conquistas dos anos 90.",
  "Aranha": "Goleiro de bons reflexos do Santos, destaque no time campeão da Libertadores de 2011.",
  "Fábio Costa": "Capitão e paredão do Santos campeão brasileiro de 2002, decisivo nos mata-matas.",
  "Gatito Fernández": "Segurança pura e pegador de pênaltis nato. O porto seguro do Botafogo.",
  "Branco": "Dono de uma das faltas mais violentas do país. Pilar do apoio no tetra de 94.",
  "Jorginho": "Cruzamentos milimétricos na cabeça dos atacantes. Lateral eficiente e vital no tetra.",
  "Leonardo": "Lateral-esquerdo de muita técnica e chegada. Elegância no São Paulo e na Seleção.",
  "Maicon": "No auge na Itália foi imparável. Potência física avassaladora e gols cruciais pela Inter.",
  "Belletti": "Lateral seguro e vencedor. Marcou o gol do título da Champions pelo Barcelona.",
  "Zé Maria": "Lateral raçudo do Corinthians dos anos 70, marcador firme e capitão respeitado.",
  "Cicinho": "Velocidade e apoio devastadores no São Paulo campeão do mundo de 2005.",
  "Athirson": "Lateral-esquerdo habilidoso do Flamengo, bom cruzamento e chegada ao ataque.",
  "Léo": "O Guerreiro da Vila. Identificação máxima com o Santos, muita intensidade e raça.",
  "Sorín": "Lateral-esquerdo argentino de raça e apoio ofensivo. Brilhou no Cruzeiro e virou capitão da Argentina.",
  "Marcos Rocha": "Um dos maiores vencedores recentes. Excelente no apoio, multicampeão por Atlético e Palmeiras.",
  "Fágner": "Símbolo de regularidade e firmeza. Anos de confiança no Corinthians e na Seleção.",
  "Egídio": "Lateral-esquerdo de bom cruzamento, rodado por Cruzeiro, Palmeiras e Fluminense.",
  "Léo Moura": "Longevidade impressionante e o moicano icônico. Marcou época e resenha eterna no Flamengo.",
  "Rafinha": "Inteligência tática europeia. Anos em alto nível no Bayern, extremamente confiável.",
  "Ceará": "Lateral-esquerdo veloz e raçudo, peça do Fluminense campeão brasileiro de 2012.",
  "Alex Telles": "Especialista em bola parada e cruzamento. Revelou-se no Grêmio antes de brilhar na Europa.",
  "Renê": "Lateral-esquerdo titular do Sport, dono da ala esquerda na Ilha do Retiro antes de ir pro Flamengo.",
  "Guga": "Lateral-direito veloz e de bom cruzamento, destaque no Atlético-MG.",
  "Mayke": "Eficiência silenciosa. Multicampeão nacional por Cruzeiro e Palmeiras.",
  "Marcinho": "Lateral-direito veloz, ídolo do Botafogo pela entrega e chegada ao ataque.",
  "Pará": "Lateral-direito raçudo de Belém, escudeiro da era Neymar e Ganso no Santos campeão da Libertadores de 2011.",
  "Zeca": "Lateral-esquerdo raçudo revelado no Santos, muita entrega pelo corredor.",
  "Cortez": "Do estilo zigue-zague no Botafogo até virar campeão da América pelo Grêmio.",
  "Rodinei": "Lateral-direito raçudo e folclórico do Flamengo — corria o jogo todo, campeão querido da torcida.",
  "Isla": "Lateral-direito chileno de muita experiência, veterano vencedor no Flamengo.",
  "Oscar": "Zagueiro clássico e líder da Seleção nos anos 80. Marcação firme e saída limpa.",
  "Ricardo Gomes": "Técnico, elegante e líder nato. Capitão da Seleção e muito respeitado na Europa.",
  "Antônio Carlos": "Zagueiro de raça e bom passe longo. Campeão pelo Palmeiras da Parmalat e pela Roma.",
  "Juan": "Estilo clássico e silencioso. Categoria pra sair jogando e dupla lendária com Lúcio.",
  "Edmílson": "Zagueiro técnico que saía jogando com facilidade. Peça tática crucial na Copa de 2002.",
  "Mauro Galvão": "Venceu a idade com inteligência. Comandou a zaga do Vasco campeão da América aos 36.",
  "Júnior Baiano": "Especialista em sustos e carrinhos voadores. Marcava gols e rendia resenhas impagáveis.",
  "Chicão": "Zagueiro-artilheiro que batia falta e pênalti. Líder da reconstrução do Corinthians.",
  "Gamarra": "Estrangeiro de alma brasileira. Passou a Copa de 98 sem uma falta — desarme em nível artístico.",
  "Odvan": "O criador do estilo zagueiro-zagueiro. Folclore puro da Seleção de 98.",
  "Beto Bacamarte": "Zagueiro raçudo do Grêmio dos anos 70, eleito a Bola de Prata em 1972.",
  "Wilson Piazza": "Classe e liderança. Saía jogando de cabeça erguida no time de 70.",
  "Brito": "Zagueiro central do tri de 70, marcador firme e seguro na Seleção campeã.",
  "Miranda": "Zagueiro perfeito taticamente. Parede intransponível no auge na Espanha.",
  "Dedé": "O Mito. No auge físico, aliava velocidade a desarmes de carrinho perfeitos.",
  "David Luiz": "Cabelo icônico, técnica pra lançamentos e um estilo expansivo que rendeu títulos na Europa.",
  "Lugano": "O uruguaio que virou divindade no Morumbi. Deixava a vida em campo e intimidava no olhar.",
  "Gustavo Gómez": "Zagueiro paraguaio de muita raça e faro de gol. Capitão do Palmeiras multicampeão.",
  "Réver": "O Capitão América do Galo. Presença aérea avassaladora na defesa e no ataque.",
  "Geromel": "O Geromito. Dominou o futebol sul-americano com desarmes precisos e regularidade.",
  "Kannemann": "Estilo carrapato. Joga com raça de final em toda jogada — muralha do Grêmio.",
  "Robson Bambu": "Zagueiro criticado pelo desempenho no Vasco, virou personagem folclórico da torcida.",
  "Rodrigo Caio": "Antecipação e precisão cirúrgicas. O xerife do Flamengo no ano mágico de 2019.",
  "Fábio Luciano": "Capitão à moda antiga, xerife respeitado no grito por Corinthians e Flamengo.",
  "Gil": "Uma parede física. No auge do Corinthians de Tite, quase impossível de vencer no mano a mano.",
  "Léo Ortiz": "Zagueiro construtor de elite. Quebra linhas com passes verticais — do Bragantino ao Flamengo.",
  "Fabrício Bruno": "Zagueiro firme e de bom jogo aéreo, campeão da Libertadores pelo Flamengo e xerife do Cruzeiro.",
  "Léo Pereira": "Zagueiro canhoto de boa saída de bola e marcação, titular do Flamengo.",
  "Nino": "Zagueiro-capitão do Fluminense campeão da Libertadores de 2023. Liderança e gols decisivos.",
  "Vitão": "Zagueiro alto e veloz, líder da defesa do Internacional.",
  "Manoel": "Zagueiro seguro e experiente, rodado por Cruzeiro, Corinthians e Fluminense.",
  "Rhodolfo": "Zagueiro de bom jogo aéreo, rodado por Grêmio, Flamengo e Corinthians.",
  "Anderson Martins": "Zagueiro firme e líder, capitão em passagens por Vasco e São Paulo.",
  "Lucas Veríssimo": "Zagueiro veloz e de boa saída revelado no Santos antes de ir pro Benfica.",
  "Cerezo": "Fôlego interminável e técnica refinada. Transição defesa-ataque com naturalidade na Seleção de 82.",
  "Zinho": "Meia-esquerda inteligente e regular. Equilíbrio e qualidade no tetra de 94.",
  "Alex": "O camisa 10 clássico e cerebral. Comandou a Tríplice Coroa do Cruzeiro jogando arte.",
  "Djalminha": "A ousadia em pessoa. Capaz de driblar qualquer um e inventar jogadas geniais.",
  "Marcelinho Carioca": "O Pé de Anjo. O maior batedor de faltas da história do Corinthians.",
  "Edílson": "O Capetinha. As embaixadinhas que pararam o país na final do Paulistão de 99.",
  "Dario Conca": "Jogou as 38 rodadas de 2010 carregando o Fluminense ao título com assistências mágicas.",
  "Paulo Henrique Ganso": "Ritmo lento e genialidade em passes e fintas, com um toque dos anos 70.",
  "Felipe": "Meia habilidoso e polêmico do Vasco, dono de faltas e jogadas geniais nos anos 2000.",
  "PC Caju": "Polivalente e irreverente, craque do futebol brasileiro na virada dos anos 70.",
  "Ramires": "O Queniano. Fôlego inacreditável pra correr o campo, marcar e fazer gols históricos.",
  "Juninho Paulista": "Meia técnico e batedor de faltas: cria do São Paulo multicampeão de 93-94, ídolo no Middlesbrough e campeão do mundo em 2002.",
  "Zé Roberto": "Longevidade absurda e taticamente perfeito. Jogava em qualquer posição com a mesma intensidade.",
  "Rincón": "Volante colombiano poderoso, força e liderança no Corinthians campeão do mundo de 2000.",
  "Arrascaeta": "O mago uruguaio do Flamengo. Passes de gênio e gols decisivos nas Libertadores.",
  "Mascherano": "O Jefecito. Volante argentino de marcação impecável, brilhou no Corinthians antes da Europa.",
  "Renato Augusto": "Visão de jogo em câmera lenta. Ditava o ritmo com passes de três dedos no Corinthians.",
  "Diego": "A joia da Vila: meia clássico e cerebral que despontou no Santos bicampeão e virou estrela na Europa.",
  "Everton Ribeiro": "Dribles curtos e elegantes com a canhota. Craque dos títulos do Flamengo.",
  "Montillo": "O argentino franzino que deitava nas defesas com arrancadas e dribles secos no Cruzeiro.",
  "Vampeta": "O presidente da resenha. Volante campeão do mundo em 2002 e figura folclórica eterna.",
  "Marcelinho Paraíba": "Meia de chute fortíssimo e muita irreverência, artilheiro em vários clubes.",
  "Denílson": "O rei das pedaladas. Já foi o jogador mais caro do mundo pelo drible que ninguém parava.",
  "Biro-Biro": "Ídolo carismático do Corinthians dos anos 80, parte da Democracia Corinthiana.",
  "Beto Cachaça": "Talento no meio-campo, mas eternizado por curtir a noite carioca tanto quanto a bola.",
  "Perdigão": "Figuraça de físico improvável, mas cheio de carisma — campeão da Libertadores pelo Inter em 2006.",
  "Walter Minhoca": "Creditado como o pior camisa 10 da história do Flamengo — puro folclore de 2006.",
  "Hernanes (Profeta)": "O Profeta. Ambidestro que batia falta com as duas pernas e desequilibrava de fora da área.",
  "Thiago Neves": "Autor de um hat-trick na final da Libertadores de 2008. Meia técnico e decisivo.",
  "Nenê": "O vovô garoto. Cobranças de falta magistrais e liderança no Vasco e no Fluminense.",
  "Gerson": "O Coringa. Volante moderno de muita técnica e chegada, campeão pelo Flamengo.",
  "Gustavo Scarpa": "Meia canhoto de bom passe e bola parada, multicampeão pelo Palmeiras.",
  "Raphael Veiga": "Meia goleador do Palmeiras. Frieza nos pênaltis e gols em finais de Libertadores.",
  "Lucas Lima": "No auge na Vila, era o maior garçom do país, quebrando defesas com passes verticais.",
  "Giuliano": "Meia habilidoso e goleador, decisivo no Grêmio campeão da Copa do Brasil de 2016.",
  "Jadson": "O maestro silencioso do Corinthians campeão de 2015. Assistências açucaradas e frieza.",
  "Elias": "Dinâmica pura de área a área. Rompia linhas correndo de trás no Corinthians e na Seleção.",
  "Fernandinho": "Volante completo revelado no Athletico antes de virar peça de Guardiola no Manchester City.",
  "Andreas Pereira": "Meia de bom passe e chute de fora da área, com bola parada afiada.",
  "Willian Arão": "Volante versátil e regular, chegou a jogar de zagueiro — peça do Flamengo campeão.",
  "Thiago Maia": "Volante de muita pegada e boa saída, campeão pelo Flamengo e pelo Santos.",
  "Zé Rafael": "Volante de origem meia, muita chegada e gols de fora — pilar do Palmeiras.",
  "Patrick": "Meia de boa chegada e finalização, rodado por Internacional, São Paulo e Atlético-MG.",
  "Tinga": "Volante inteligente do Internacional bicampeão da Libertadores, também brilhou no Dortmund.",
  "Guiñazú": "Volante argentino carrapato, líder do meio-campo do Inter campeão da América.",
  "Fábio Rochemback": "Volante de lançamento preciso e chute forte, ídolo do Internacional.",
  "Diego Souza": "Meia-atacante de porte e faro de gol, artilheiro rodado por Sport, Botafogo e Grêmio.",
  "Alex Teixeira": "Meia veloz e goleador revelado no Vasco antes de explodir no Shakhtar.",
  "Lucas Silva": "Volante elegante de boa saída, revelado no Cruzeiro campeão antes do Real Madrid.",
  "Rodriguinho": "Meia de bom passe e chegada, destaque do Corinthians campeão brasileiro de 2017.",
  "Willian": "Ponta canhoto de dribles e chute colocado, revelado no Corinthians antes de Shakhtar e Chelsea.",
  "Aránguiz": "Volante chileno de muita técnica e marcação, craque do Inter e da seleção do Chile.",
  "Otávio": "Meia de boa técnica revelado no Athletico antes de brilhar no Porto.",
  "Camilo": "Camisa 10 de ofício. Viveu o melhor momento no Botafogo em 2016-17, a ponto de ser convocado pra Seleção — depois rodou por Internacional, Ponte Preta e Mirassol.",
  "Amoroso": "Gênio técnico e artilheiro. Brilhou no Guarani, no São Paulo e foi artilheiro da Bundesliga.",
  "Müller": "Ponta veloz e driblador, craque do São Paulo e da Seleção nos anos 80 e 90.",
  "Serginho Chulapa": "Centroavante raçudo e polêmico, maior artilheiro da história do São Paulo.",
  "Washington Coração Valente": "O Coração Valente. Parede na frente e superação que inspirou — artilheiro nato.",
  "Casagrande": "Centroavante técnico e símbolo da Democracia Corinthiana, parceiro de Sócrates.",
  "Viola": "O comemorador nato. Atacante folclórico do Corinthians, herói do título de 90.",
  "Loco Abreu": "O uruguaio da cavadinha. Carisma puro e gols de cobertura no Botafogo.",
  "Dodô": "O artilheiro dos gols bonitos. Finalizava de sem-pulo e cavadinha com maestria.",
  "Baltazar": "O Cabeça de Área. Centroavante artilheiro e oportunista, ídolo do Grêmio e do Corinthians.",
  "Kléber Gladiador": "Atacante raçudo e provocador, ídolo por Palmeiras, Cruzeiro e Portuguesa.",
  "Nunes": "Centroavante artilheiro do Flamengo campeão do mundo de 81, faro de gol nato.",
  "Grafite": "Fez história na Alemanha com um gol de calcanhar antológico humilhando o Bayern.",
  "Pedro": "O pivô clássico de futsal no campo. Domínio, giro rápido e faro de gol no Flamengo.",
  "Guerrero": "Centroavante peruano guerreiro e decisivo, ídolo do Corinthians e do Flamengo.",
  "Germán Cano": "Artilheiro argentino de faro absurdo. Renasceu e virou ídolo no Fluminense.",
  "Asprilla": "O colombiano imprevisível. Velocidade, dribles e loucura no Palmeiras.",
  "Barcos": "O Pirata. Faro de gol e comemoração icônica no Palmeiras.",
  "Miguel Borja": "Centroavante colombiano forte e finalizador, artilheiro pelo Palmeiras.",
  "Diego Tardelli": "Velocidade e inteligência. Recompunha e aparecia pra decidir no Atlético-MG.",
  "Emerson Sheik": "Atacante habilidoso e polêmico, ídolo do Corinthians campeão do mundo de 2012.",
  "Somália": "Meia raçudo e folclórico, figura rodada pelo futebol carioca.",
  "Ricardo Oliveira": "Longevidade e faro de gol intactos. Técnico saindo da área e finalizador letal.",
  "Flávio Caça-Rato": "Ícone carismático do Santa Cruz. Gols decisivos e dancinhas de comemoração.",
  "Kerlon Foquinha": "O inventor do drible da foca — a firula que parou o Mineirão em 2007.",
  "Deivid": "Grande artilheiro, mas eternizado pelo gol inacreditável perdido sem goleiro em Fla-Vasco.",
  "Souza Caveirão": "O criador do chororô. Centroavante trombador e provocador do Flamengo.",
  "Val Baiano": "Atacante folclórico do Flamengo: badalado, fez só 3 gols em 18 jogos.",
  "Everton Cebolinha": "Ponta canhoto veloz e driblador, craque do Grêmio e da Seleção.",
  "Dudu": "Baixinho, veloz e driblador. Ídolo e multicampeão pelo Palmeiras.",
  "Rony": "O motorzinho tático. Dedicação incansável e gols de bicicleta no Palmeiras.",
  "Keno": "Ponta veloz e driblador, decisivo no Atlético-MG e no Palmeiras.",
  "Amaral": "Volante folclórico e carismático, cheio de causos e resenha. Campeão brasileiro de 98 pelo Corinthians.",
  "Aloísio Boi Bandido": "Boi Bandido! Raça e carisma que apaixonaram o Morumbi — 22 gols em 2013 pelo São Paulo.",
  "Aloísio Chulapa": "O Chulapa dos anos 2000. Centroavante brigador, campeão da Libertadores e do Mundial de 2005 pelo São Paulo.",
  "Walter Gordinho": "O Gordinho. Chegou fora de forma no Goiás e encantou mesmo assim — talento de sobra e o folclore eterno do andarilho da bola.",
  "Jobson": "Chegou como herói do Botafogo contra o rebaixamento em 2009, driblando todo mundo — puro talento e drama que viraram lenda.",
  "Zé Love": "Parceiro de base do Neymar no Santos, virou personagem folclórico do futebol (e até de reality show).",
  "Diego Alves": "Goleiro seguro e pegador de pênaltis. Auge no Valencia e no Flamengo campeão (2019-2022).",
  "Bruno": "Capitão e goleirão do Flamengo campeão de 2009 — auge curto e altíssimo, personagem controverso do futebol.",
  "Arce": "Lateral-direito paraguaio, potente e goleador. Ídolo do Palmeiras campeão da Libertadores de 1999.",
  "Apodi": "Lateral-ala veloz e carismático, rodou o Brasil inteiro — folclore puro do Brasileirão.",
  "Roque Júnior": "Zagueiro campeão da Libertadores pelo Palmeiras e do mundo pela Seleção em 2002.",
  "Deco": "Meia genial. Já veterano no Fluminense, seguia diferenciado — passe e visão de craque mundial.",
  "Elano": "Meia de passe refinado e bola parada mortal. Brilhou no Santos e no Grêmio.",
  "Felipe Melo": "O Pitbull. Volante raçudo e polêmico, líder do Palmeiras — personagem folclórico por excelência.",
  "Paulo Baier": "Meia de enorme longevidade e um dos maiores cobradores de falta e pênalti do país. Mais de 100 gols na Série A.",
  "Thiago Almada": "Meia argentino craque, campeão da Libertadores pelo Botafogo em 2024 — talento rumo à Europa.",
  "Luiz Henrique": "Ponta explosivo, protagonista do Botafogo campeão de 2024.",
  "Madson Cu de Nitro": "Lateral-direito veloz feito foguete — o apelido \"Cu de Nitro\" já é lenda da várzea à Série A.",
  "Léo Pelé": "Zagueiro/lateral do apelido pomposo — rodou Bahia, São Paulo e Vasco.",
  "Paulão": "Zagueirão raçudo e desengonçado que virou meme nacional — folclore puro da zaga.",
  "André Balada": "O Balada. Centroavante boêmio e de faro — passou por meio Brasil deixando história (e resenha).",
  "Henrique Dourado": "O Ceifador. Artilheiro do Brasileirão pelo Fluminense — a comemoração de foice virou marca registrada.",
  "Jael Cruel": "O Cruel. Centroavante bruto e decisivo — peça da Libertadores do Grêmio em 2017.",
  "Bill": "Matador silencioso de Série A e B — goleador raiz que fez fama pelo Nordeste e Sul.",
  "Sassá": "Explodiu no Botafogo com golaços — carisma e resenha de sobra.",
  "Sávio": "O Anjo Loiro. Ponta genial do Flamengo dos anos 90 — dribles e assistencias antes de brilhar no Real Madrid.",
  "Philippe Coutinho": "Joia da base do Vasco que foi cedo pra Europa e virou craque no Liverpool — magia canhota e chutes de fora.",
  "Vágner Love": "O Imperador do Amor. Centroavante veloz, técnico e artilheiro — brilhou pelo Palmeiras, Flamengo e Corinthians.",
  "França": "Centroavante matador do São Paulo entre 98 e 02 — artilheiro e goleador que era craque de verdade.",
  "Rayan Oi, Boa Noite": "Joia da base do Vasco vendida por 60 milhoes ao Bournemouth — e o hino da torcida (\"Rayan, oi, boa noite\") virou febre nacional.",
  "Alex Silva Pirulito": "Zagueiro do São Paulo tricampeão brasileiro (2006-08) — folclórico, marcado pelo apelido Pirulito.",
  // ── Baralho da Liga Europa ──
  "Diego Maradona": "O Deus do futebol argentino. Levou o Napoli ao topo da Itália quase sozinho — a 'Mão de Deus' e o gol do século em 86. Gênio absoluto e caótico.",
  "Lionel Messi": "O maior da era moderna. Oito Bolas de Ouro, mago do drible e dos números impossíveis — a alma do Barça de uma geração inteira.",
  "Cristiano Ronaldo": "Máquina de gols e de títulos. Potência, salto e obsessão por recordes — decidiu Champions atrás de Champions no Real Madrid.",
  "Zinedine Zidane": "Elegância pura. O giro da Marselha, dois gols de cabeça na final da Copa de 98 e a Bola de Ouro no mesmo ano — o cérebro que sempre aparecia nas decisões.",
  "Johan Cruyff": "O profeta do futebol total. Craque holandês e depois arquiteto do estilo do Barça — mudou o esporte pra sempre.",
  "Alfredo Di Stéfano": "A Saeta Rubia. Jogava em todas as posições e ganhou 5 Champions seguidas com o Real — o primeiro grande da história.",
  "Ferenc Puskás": "O Comandante. Canhota mágica do Real Madrid e da Hungria dourada — um dos maiores artilheiros de todos os tempos.",
  "Eusébio": "A Pantera Negra. Velocidade e chute pólvora que levaram o Benfica e Portugal ao topo nos anos 60.",
  "Marco van Basten": "O cisne de Utrecht. Voleios impossíveis e faro de gol — o centroavante mais elegante que o Milan já teve.",
  "Franz Beckenbauer": "O Kaiser. Inventou o líbero moderno e comandou o Bayern e a Alemanha com classe imperial.",
  "Franco Baresi": "O capitão eterno do Milan. Zagueiro-líder de linha de impedimento milimétrica — a muralha rossonera.",
  "Paolo Maldini": "Nobreza no futebol. 25 anos de Milan como lateral e zagueiro impecável — elegância e lealdade sem fim.",
  "Gerd Müller": "Der Bomber. O maior finalizador de área da história — gols de todo jeito pelo Bayern e pela Alemanha.",
  "Michel Platini": "O maestro francês. Três Bolas de Ouro seguidas na Juventus — passe, gol e falta de outro planeta.",
  "Roberto Baggio": "O Rabo de Cavalo. Gênio melancólico do futebol italiano — magia nos pés e o pênalti eterno de 94.",
  "George Weah": "O único africano Bola de Ouro. Força e classe que encantaram o Milan — do Libéria ao topo do mundo.",
  "Andriy Shevchenko": "Sheva. Míssil ucraniano do Milan — velocidade, frieza e gols que ganharam a Champions.",
  "Zlatan Ibrahimović": "O rei do ego e das bicicletas. Sueco genial que marcou golaços absurdos por meia Europa.",
  "Robert Lewandowski": "Máquina polonesa de gols. Fez cinco em nove minutos e caçou os recordes do Gerd Müller no Bayern.",
  "Kylian Mbappé": "Foguete francês. Velocidade impossível e faro mortal — o herdeiro do trono do futebol mundial.",
  "Erling Haaland": "O robô norueguês do gol. Tamanho, força e números insanos — fábrica de gols do Manchester City.",
  "Luka Modrić": "Maestro croata. Quebrou a hegemonia de Messi e CR7 na Bola de Ouro — passe e visão de mestre no Real.",
  "Kevin De Bruyne": "O rei da assistência. Passe cirúrgico e chute de fora — o cérebro do City de Guardiola.",
  "Luís Figo": "Ponta português genial. Trocou o Barça pelo Real e virou vilão e Galáctico — dribles e cruzamentos de ouro.",
  "Ronaldo Fenômeno": "O Fenômeno no auge. No Inter, a velocidade e a potência que destruíam qualquer defesa antes das lesões.",
  "Vinícius Júnior": "Da Vila ao topo do mundo: velocidade, drible e o gol na final de Champions de 2024 — a estrela do Real.",
  "Hristo Stoichkov": "O búlgaro pavio-curto. Canhota venenosa do Dream Team do Barça e artilheiro da Copa de 94.",
  "Gianni Rivera": "O Golden Boy do Milan. Primeiro italiano Bola de Ouro — elegância e passes de mestre.",
  "Kenny Dalglish": "King Kenny. Ídolo máximo do Liverpool — inteligência, gols e a camisa 7 mais amada de Anfield.",
  "George Best": "O quinto Beatle. Gênio irlandês do United — dribles, boemia e talento puro nos anos 60.",
  "Denis Law": "The King de Old Trafford. Faro de gol e carisma — trio lendário com Best e Charlton.",
  "Bobby Charlton": "Cavalheiro do United. Sobrevivente de Munique, chute de longe indefensável e campeão de tudo.",
  "Bobby Moore": "O capitão perfeito. Zagueiro-líder da Inglaterra campeã de 66 — leitura de jogo impecável.",
  "Gordon Banks": "Campeão do mundo em 1966 quando era goleiro do Leicester. Depois fez a defesa do século contra Pelé em 70.",
  "Lev Yashin": "A Aranha Negra. O único goleiro Bola de Ouro — reflexos e presença que definiram a posição.",
  "Gianluigi Buffon": "Superman. O goleirão eterno da Juventus e da Itália — duas décadas de defesas impossíveis.",
  "Iker Casillas": "San Iker. As mãos de ouro do Real e da Espanha tricampeã — a defesa contra Robben em 2010.",
  "Oliver Kahn": "O Titã. Goleiro-fera do Bayern — agressividade e liderança que intimidavam qualquer atacante.",
  "Manuel Neuer": "O goleiro-linha. Revolucionou a posição jogando como líbero — paredão do Bayern e da Alemanha.",
  "Dino Zoff": "Campeão do mundo aos 40. Segurança e serenidade nas traves da Juventus e da Itália.",
  "Hugo Sánchez": "O maior mexicano da história. Rei das bicicletas e Pichichi atrás de Pichichi no Real Madrid.",
  "Paolo Rossi": "O herói da Copa de 82. Ressurgiu do nada pra ser artilheiro do mundo e ídolo da Juventus.",
  "Mario Kempes": "El Matador. Artilheiro da Copa de 78 em casa e goleador do Valencia — cabelos ao vento e faro mortal.",
  "Ruud Gullit": "Dreadlocks e classe total. Meia-atacante holandês Bola de Ouro — líder do Milan dos anos 80.",
  "Lothar Matthäus": "O alemão dos dois pulmões. Volante-líder da Inter e do Bayern — chegada, chute e Bola de Ouro.",
  "Thierry Henry": "Va-va-voom. O maior artilheiro da história do Arsenal — velocidade, classe e o gol no cantinho.",
  "Xavi": "O metrônomo do Barça e da Espanha. Tiki-taka em pessoa — passe curto que hipnotizava.",
  "Andrés Iniesta": "O Ilusionista. Drible no aperto e o gol do título mundial de 2010 — magia silenciosa.",
  "Andrea Pirlo": "O Maestro. Volante-armador de passes impossíveis e faltas de mestre no Milan e na Juve.",
  "Francesco Totti": "Il Capitano. Roma inteira num homem só — gênio, gol e fidelidade eterna à Loba.",
  "Alessandro Del Piero": "Pinturicchio. O golaço no ângulo virou marca — ídolo máximo da Juventus.",
  "Gabriel Batistuta": "Batigol. Canhão argentino ídolo da Fiorentina — força e potência de finalização brutais.",
  "Adriano Imperador": "O Imperador. No auge do Inter, força, velocidade e chute canhoto de rachar a rede.",
  "Dennis Bergkamp": "O holandês voador. Controle e passe de outro mundo — o toque de gênio do Arsenal.",
  "Raúl": "O capitão do Real. Faro, liderança e o dedo na boca calando estádios — ídolo eterno merengue.",
  "Ruud van Nistelrooy": "Máquina de gols de área. Frio e mortal na cara do gol pelo United e pelo Real.",
  "Didier Drogba": "O gigante do Chelsea. Decidiu a Champions de 2012 sozinho — força bruta e gols em finais.",
  "Wayne Rooney": "Coração e talento inglês. Do voleio contra o City ao posto de maior artilheiro do United.",
  "Samuel Eto'o": "Pantera camaronesa. Artilheiro implacável das trebles de Barça e Inter.",
  "Karim Benzema": "O 9 elegante do Real. Saiu da sombra de CR7 pra ganhar a Bola de Ouro carregando o time.",
  "Mohamed Salah": "O Faraó do Liverpool. Canhota mágica cortando pra dentro — gols em série em Anfield.",
  "Sergio Agüero": "Kun. O gol no último lance que deu o título ao City — faro absurdo dentro da área.",
  "Harry Kane": "O centroavante-camisa 10. Artilheiro nato e maior goleador da Inglaterra e do Tottenham.",
  "Luis Suárez": "O Pistoleiro no auge. Faro selvagem e a trinca MSN — artilheiro implacável do Barça.",
  "Alan Shearer": "O maior artilheiro da Premier League. Cotovelo alto, braço erguido e gol garantido no Newcastle.",
  "Arjen Robben": "O corte pra dentro e chute no ângulo — todo mundo sabia e ninguém parava. O holandês do Bayern.",
  "Franck Ribéry": "O francês da cicatriz e do drible. Ponta genial que fez a linha esquerda do Bayern tremer.",
  "Fernando Torres": "El Niño. Velocidade e frieza que encantaram Anfield — e o gol do título mundial da Espanha.",
  "David Villa": "El Guaje. Faro e canhota afiada — artilheiro da Espanha campeã e goleador do Barça e Valencia.",
  "Filippo Inzaghi": "O rei do impedimento. Vivia no limite da linha e fazia gols 'sujos' decisivos pelo Milan.",
  "David Trezeguet": "Trezegol. Finalizador seco e certeiro — franco-argentino ídolo da Juventus.",
  "Michael Owen": "O menino-prodígio de 98. Velocidade e frieza que fizeram história no Liverpool antes das lesões.",
  "Hernán Crespo": "Centroavante argentino de faro puro — gols e categoria por Inter, Lazio, Milan e Chelsea.",
  "Sergio Ramos": "O zagueiro-artilheiro. A cabeçada no 93' da Décima e a liderança feroz do Real e da Espanha.",
  "Fabio Cannavaro": "O muro de 1,75m. Zagueiro Bola de Ouro em 2006 — leitura e raça acima do tamanho.",
  "Virgil van Dijk": "O zagueirão que redefiniu a posição no Liverpool — imponência e saída de bola de craque.",
  "Carles Puyol": "Tubarão. Capitão-raça do Barça — cabeça, entrega e liderança da linha de trás.",
  "Alessandro Nesta": "Zaga com elegância. Marcação sem falta e antecipação perfeita no Milan.",
  "Nemanja Vidić": "O sérvio das cabeçadas. Dureza e liderança na zaga do United — parceria perfeita com Ferdinand.",
  "Rio Ferdinand": "Zagueiro-elegância inglês. Saída de bola e leitura de craque no United dos títulos.",
  "John Terry": "JT, o capitão eterno do Chelsea. Corpo na frente de tudo e gols de zagueiro decisivos.",
  "Gerard Piqué": "Zagueiro de saída de bola refinada — pilar do Barça e da Espanha campeões de tudo.",
  "Lilian Thuram": "Lateral-direito da Juventus em 2002, também atuava como zagueiro. O francês dos dois gols na semifinal da Copa de 98 — solidez, velocidade e classe na defesa.",
  "Jaap Stam": "O holandês que era um tanque. Força e velocidade improváveis na zaga da treble do United.",
  "David Beckham": "O rei da bola parada. Cruzamentos e faltas milimétricas — estrela global dentro e fora de campo.",
  "Steven Gerrard": "O coração do Liverpool. Chutaço, liderança e a virada épica de Istambul em 2005.",
  "Frank Lampard": "O volante-goleador. Maior artilheiro da história do Chelsea — chegada e chute de fora letais.",
  "Paul Scholes": "O ruivo do passe perfeito. Chute de fora e visão de jogo admirados por todos os craques.",
  "Toni Kroos": "Precisão alemã. Passe que nunca errava — o cérebro tranquilo do Real octacampeão europeu.",
  "Patrick Vieira": "O motor dos Invencíveis do Arsenal. Volante alto, elegante e dominante.",
  "Xabi Alonso": "O regista. Passe longo cirúrgico e inteligência tática — Liverpool, Real e Bayern.",
  "N'Golo Kanté": "Dizem que 70% da Terra é água; o resto é coberto por Kanté. Volante incansável, campeão de tudo.",
  "Clarence Seedorf": "O único tetra da Champions por três clubes — potência e passe no meio do Milan.",
  "Michael Ballack": "O alemão dos dois gols. Meia box-to-box, líder de Bayern, Chelsea e da Alemanha.",
  "Wesley Sneijder": "O cérebro da treble da Inter e do vice mundial de 2010 — passe e chute de fora afiados.",
  "Roy Keane": "O capitão-fúria do United. Liderança feroz e vontade de vencer que contagiavam o time todo.",
  "Ryan Giggs": "A ala esquerda eterna do United. Drible, longevidade e o gol antológico contra o Arsenal.",
  "Mesut Özil": "O rei da assistência. Passe entre linhas de elegância rara — Real e Arsenal.",
  "Bastian Schweinsteiger": "Schweini. Volante-líder alemão do Bayern e o herói silencioso da Copa de 2014.",
  "Edgar Davids": "O Pitbull de óculos. Volante holandês raçudo e incansável da Juventus.",
  "Éric Cantona": "Le King. Gola erguida, gênio e temperamento — o líder que acordou o United de Ferguson.",
  "Gianfranco Zola": "O baixinho mágico do Chelsea. Faltas e dribles que fizeram os ingleses se apaixonarem.",
  "Robert Pires": "Ponta francês dos Invencíveis. Drible, gol e classe no Arsenal de Wenger.",
  "Michael Laudrup": "Elegância dinamarquesa. Passe de calcanhar e visão de gênio no Barça e no Real.",
  "Fernando Redondo": "Volante de elegância argentina. O calcanhar mágico contra o United ficou eterno — Real Madrid.",
  "Youri Djorkaeff": "O Snake. Meia francês campeão do mundo em 98 — voleios e classe na Inter.",
  "Enzo Francescoli": "El Príncipe. Elegância uruguaia que encantou o Marseille — ídolo até do jovem Zidane.",
  "Pep Guardiola": "Antes do banco, o cérebro do Dream Team do Barça — o volante que ditava o ritmo.",
  "Gaizka Mendieta": "O motor do Valencia dos anos 2000 — chegada, gol e duas finais de Champions.",
  "Jean-Pierre Papin": "JPP. Bola de Ouro de 91 e rei dos voleios impossíveis no Marseille.",
  "Iván Zamorano": "Bam Bam. Centroavante chileno raçudo do Real — usou a camisa '1+8' na Inter.",
  "Gianluca Vialli": "Centroavante elegante da Sampdoria e da Juve — força e classe italianas.",
  "Denílson Show": "O drible pelo drible. Foi a transferência mais cara do mundo (98) e virou show de pedaladas no Betis.",
  "Michael Olise": "Ponta franco-argelino de passe e chute refinados — a nova estrela criativa do Bayern.",
  "Marcelo Vieira": "Lateral-esquerdo de samba. Drible, gol e a alegria brasileira no Real octacampeão europeu.",
  "Philipp Lahm": "O capitão perfeito do Bayern. Jogava as duas laterais e o meio com a mesma inteligência.",
  "Javier Zanetti": "Il Capitano da Inter por 19 anos. Pulmão infinito e classe eterna — jogava tudo.",
  "Ashley Cole": "O melhor lateral-esquerdo da sua era. Marcação e subida impecáveis no Arsenal e no Chelsea.",
  "Jordi Alba": "Ala-foguete do Barça. A tabela eterna com Messi — velocidade e chegada pela esquerda.",
  "Fernando Hierro": "Zagueiro-capitão-artilheiro do Real. Chegada, pênaltis e voz de líder de vestiário.",
  "Rui Costa": "O maestro português. Passe entre linhas de elegância rara — Fiorentina e Milan.",
  "Yaya Touré": "Volante-monstro do City. Força, chute de fora e chegada de meia que decidiam jogos.",
  "Sergio Busquets": "O volante invisível que fazia tudo funcionar — cérebro do meio do Barça e da Espanha.",
  "Ángel Di María": "El Fideo. Ponta argentino decisivo em finais — assistências e gols em noites de gala.",
  "Paul Pogba": "Talento e estilo franceses. Passe longo, chute e presença — campeão do mundo em 2018.",
  "Rodri": "O volante que ganhou a Bola de Ouro. Cérebro tranquilo e recuperador infinito do City de Guardiola.",
  "Ousmane Dembélé": "Campeão do mundo com a França em 2018 e Bola de Ouro — drible dos dois pés e velocidade elétrica, o ponta que explodiu no PSG.",
  "Paulo Dybala": "La Joya. Canhota de finalização refinada e a comemoração do gladiador — Juve e Roma.",
  "Mauro Icardi": "Matador de área. Frieza e faro que fizeram dele artilheiro e capitão da Inter.",
  "Emerson Ferreira": "Puskás, o volante. Força e passe que sustentaram o meio da Roma e do Real Madrid.",
  "André Onana": "Goleiro camaronês moderno — reflexo e saída de bola de linha, herói da treble da Inter.",
  "Petr Čech": "O goleiro de capacete do Chelsea. Recordista de jogos sem sofrer gol na Premier League.",
  "Edwin van der Sar": "Serenidade holandesa no gol. A defesa do pênalti que deu a Champions de 2008 ao United.",
  "Thibaut Courtois": "Muralha belga. A atuação de gala na final de 2022 que deu a Champions ao Real quase sozinho.",
  "Peter Schmeichel": "O grande dinamarquês do United. Presença gigante e reflexos que ganharam a treble de 99.",
  "Jan Oblak": "O paredão esloveno do Atlético. Reflexo felino e recordes de gols evitados na La Liga.",
  "Gianluigi Donnarumma": "O gigante italiano de mãos enormes. Herói dos pênaltis da Euro 2021 ainda jovem.",
  "Gheorghe Hagi": "O Maradona dos Cárpatos. Canhota mágica que encantou Real, Barça e Galatasaray.",
  "Frank Rijkaard": "Volante-zagueiro elegante do Milan holandês — força, passe e inteligência total.",
  "Abedi Pelé": "O gênio ganês do Marseille. Drible e passe que abriram caminho pros craques africanos.",
  "Diego Simeone": "El Cholo jogador: volante raçudo e provocador da Inter e da Lazio antes de virar técnico-ídolo.",
  "Juan Sebastián Verón": "La Brujita. Passe longo cirúrgico e chegada — maestro argentino da Lazio e do Inter.",
  "Daniel Passarella": "El Gran Capitán. Zagueiro-artilheiro argentino campeão do mundo em 78 — liderança e gols.",
  "Giorgio Chiellini": "O zagueirão-guerreiro da Juve. Marcação bruta e a arte de parar qualquer atacante.",
  "Leonardo Bonucci": "O zagueiro que saía jogando como meia — passe longo e leitura de craque na Juventus.",
  "Vincent Kompany": "O capitão-muralha do City. Liderança e a bomba de fora que decidiu um título inglês.",
  "Diego Godín": "O uruguaio das cabeçadas decisivas. Alma da defesa raçuda do Atlético de Simeone.",
  "Mats Hummels": "Zagueiro-elegância alemão. Saída de bola e antecipação de mestre no Bayern e no Dortmund.",
  "Christian Vieri": "Bobo Vieri. Centroavante-tanque italiano — força e faro que valeram transferências recordes.",
  "Henrik Larsson": "O rei sueco do Celtic. Faro de gol e classe — decisivo até já veterano no Barça.",
  "Mário Jardel": "Supermário. Máquina de cabeçadas e gols no Porto — um dos maiores goleadores da Europa.",
  "Miroslav Klose": "O recordista de gols em Copas. Discreto e mortal — o cambalhota alemão do Bayern e da Lazio.",
  "Radamel Falcao": "El Tigre. No Atlético, um dos centroavantes mais mortais do mundo — faro puro de gol.",
  "Sadio Mané": "O senegalês da esquerda do Liverpool — velocidade, gol e a treble com Salah e Firmino.",
  "Roberto Firmino": "O 9 falso do Liverpool. Pressão, passe e gols de letra — o coração do ataque de Klopp.",
  "Gonzalo Higuaín": "Pipita. Faro argentino de área — recordista de gols numa temporada da Serie A pelo Napoli.",
  "Edinson Cavani": "El Matador. Centroavante uruguaio de entrega total — maior artilheiro da história do PSG.",
  "Robin van Persie": "O holandês voador. Canhota afiada e o voleio da Copa de 2014 — artilheiro de Arsenal e United.",
  "Antoine Griezmann": "O francês do 'Fortnite'. Faro, passe e decisão — ídolo do Atlético e campeão do mundo.",
  "Diego Forlán": "O uruguaio de chute dos dois pés. Melhor jogador da Copa de 2010 e goleador do Atlético.",
  "Davor Šuker": "O croata da canhota mágica. Artilheiro da Copa de 98 e do Real Madrid — toques de veludo.",
  "Emilio Butragueño": "El Buitre. O abutre da área do Real dos anos 80 — faro e frieza da 'Quinta del Buitre'.",
  "Patrick Kluivert": "O centroavante-menino da final da Champions do Ajax. Elegância e faro no Barça.",
  "Jürgen Klinsmann": "O alemão do mergulho e do gol. Faro e entrega que brilharam na Inter, no Tottenham e no Bayern.",
  "Rudi Völler": "O alemão do cabelo cacheado. Faro de área e a dupla com Careca na Roma — campeão do mundo em 90.",
  "Gary Lineker": "O artilheiro-cavalheiro. Nunca tomou um cartão e ganhou a Chuteira de Ouro de 86 — goleador do Barça.",
  "Cesc Fàbregas": "O menino-capitão do Arsenal. Passe entre linhas de gênio — cérebro precoce do meio-campo.",
  "Thiago Alcântara": "O filho do Mazinho, mago do passe. Elegância e toque no Barça, Bayern e Liverpool.",
  "David Silva": "El Mago. O canhoto baixinho que fazia o meio do City girar — passe e classe raras.",
  "Bernardo Silva": "O português dos pés inquietos. Drible curto, pulmão e inteligência no City de Guardiola.",
  "Pavel Nedvěd": "A Fúria de Praga. Volante-corredor de chute de fora — Bola de Ouro de 2003 na Juventus.",
  "Juan Román Riquelme": "O último camisa 10 clássico. Tempo próprio e passe de gênio — o maior ídolo do Boca, dono da Libertadores de 2007.",
  "Esteban Cambiasso": "O Cuchu. Volante-cérebro da treble da Inter — recuperação e passe sempre no lugar certo.",
  "Fabinho": "O volante-'faxineiro' do Liverpool. Desarme e cobertura que blindaram o meio de Klopp.",
  "Gilberto Silva": "O Invisível dos Invencíveis. Volante campeão do mundo em 2002 — equilíbrio puro no Arsenal.",
  "Marcel Desailly": "The Rock. Volante-zagueiro francês de força e classe — pilar de Milan e Chelsea.",
  "Walter Samuel": "El Muro. Zagueiro argentino durão da Inter — marcação sem medo e liderança.",
  "Jamie Carragher": "Coração de Liverpool. Zagueiro-raça de Anfield — entrega total em cada dividida.",
  "Pepe": "O zagueiro mais durão (e polêmico) do Real. Raça, marcação feroz e longevidade absurda.",
  "Alessandro Costacurta": "Billy. Zagueiro elegante e eterno do Milan — parceria de ouro com Baresi e Maldini.",
  "Sol Campbell": "Zagueirão inglês dos Invencíveis. Força e imponência na defesa do Arsenal.",
  "Bixente Lizarazu": "O basco pequeno e raçudo. Lateral-esquerdo campeão do mundo e pilar do Bayern.",
  "Patrice Evra": "I love this game! Lateral-esquerdo veloz e líder de vestiário do United dos títulos.",
  "Gary Neville": "O lateral-direito de uma vida só. Raça e lealdade totais ao United — parceria eterna com Beckham.",
  "Alphonso Davies": "O foguete canadense. Lateral-esquerdo que corre como poucos — velocidade insana no Bayern.",
  "Matthijs de Ligt": "Capitão-zagueiro do Ajax aos 19. Força e liderança precoces que encantaram a Europa.",
  "Lamine Yamal": "A joia de La Masia. Aos 16 já decidia pelo Barça e pela Espanha — o futuro chegou cedo.",
  "Jude Bellingham": "O inglês completo. Chegou ao Real e virou decisão na hora — gol, passe e liderança precoce.",
  "Jamal Musiala": "Bambi. Drible driblando na corrida — a joia alemã do Bayern que encanta com naturalidade.",
  "Florian Wirtz": "O cérebro jovem do Leverkusen invicto — passe e visão de veterano num corpo de menino.",
  "Cole Palmer": "Frio como gelo. Saiu do City e explodiu no Chelsea — gol, pênalti e a comemoração dos calafrios.",
  "João Félix": "A joia de 126 milhões. Talento cristalino do Atlético — dribles e gols de quem promete o mundo.",
  "Eduardo Camavinga": "Elástico no meio-campo. Volante-menino do Real que rouba, dribla e sai jogando com calma rara.",
  "Ansu Fati": "Herdeiro da 10 do Barça. Explodiu cedo com gols de fazer chorar antes das lesões — talento raro.",
  "Samuel Lino": "Ponta-canhoto brasileiro que caiu nas graças do Atlético de Madrid — drible, gol e velocidade.",
  "Alexis Sánchez": "No Arsenal foi devastador — velocidade, gols e entrega. Um dos grandes camisas do clube.",
  "Andy Carroll": "O gigante de cabelo preso e cabeçada mortal. No Newcastle balançou as redes e virou recorde.",
  "Ali Dia": "A maior fraude do futebol. Fingiu ser primo do George Weah, entrou no Southampton e saiu no mesmo jogo.",
  "Bebé": "O maior mistério do mercado. O United pagou milhões num semi-desconhecido sem nem tê-lo visto jogar.",
  "Kerlon": "O rei do 'drible da foquinha' — quicava a bola na cabeça e saía correndo. Genial e apagado na Europa.",
  "Winston Bogarde": "O rei do salário. Ficou anos no Chelsea sem jogar, só recebendo — recusou sair por dinheiro.",
  "Massimo Taibi": "O goleiro das falhas históricas no United — a bola que passou por baixo do corpo virou meme eterno.",
  "Marouane Fellaini": "O cabelo black-power e os cotovelos. Belga folclórico dos anos cinza do United.",
  "Nicklas Bendtner": "Lord Bendtner. A autoconfiança maior que o talento — 'sou um dos melhores do mundo', dizia ele.",
  "Mario Balotelli": "Why always me? Gênio e caos em pessoa — fogos de artifício em casa e golaços de placa.",
  "El Hadji Diouf": "Talento e polêmica em doses iguais. O senegalês que dividia opiniões e confusão pelo Liverpool.",
  "Kléberson": "Campeão do mundo em 2002 que o United comprou achando ter achado o novo craque — não deu certo.",
  "Keirrison": "O atacante que o Barça comprou e emprestou pra meio mundo sem nunca jogar. O flop fantasma.",
  "Afonso Alves": "Goleador absurdo na Holanda que o Middlesbrough pagou caro — e travou de vez na Premier League.",
  "Fred (volante)": "O volante que brilhou no Shakhtar campeão ucraniano e foi pra Copa de 2018 com a Seleção.",
  "Eric Djemba-Djemba": "'Tão bom que puseram o nome duas vezes' — mas virou piada de flop no meio-campo do United.",
  "Titus Bramble": "O zagueiro das gafes. Cada saída errada virava gol do adversário — folclore de Newcastle.",
  "Phil Jones": "As caretas dele nos desarmes viraram meme mundial. Zagueiro de raça e de trapalhadas no United.",
  "Marco Materazzi": "O provocador-mor. Zagueiro raçudo da Inter, mas eterno pela cabeçada que levou do Zidane em 2006.",
  "Jerzy Dudek": "O herói de Istambul. As pernas de 'espaguete' no pênalti que deram a Champions de 2005 ao Liverpool.",
  "Heurelho Gomes": "Reflexo felino e falhas de folclore. O goleiro brasileiro que dividia aplausos e sustos no Tottenham.",
  "Loris Karius": "As duas falhas na final da Champions de 2018 que ninguém esquece — o goleiro do pesadelo do Liverpool.",
  "Djibril Cissé": "Velocidade, uma perna quebrada em cena chocante e visual extravagante — o francês cult do Liverpool.",
  "Peter Crouch": "2,01m de folclore. O robô-dança e a habilidade improvável num gigante — cult inglês querido.",
  "Emile Heskey": "O parceiro que segurava a bola pros outros brilharem — mais respeitado pelos companheiros que pelos gols.",
  "Fábio Grosso": "O herói improvável de 2006 — o gol no fim contra a Alemanha e o pênalti do título pra Itália.",
  "Jay-Jay Okocha": "Tão bom que o batizaram duas vezes. Dribles mágicos do nigeriano no PSG e no Bolton.",
  "Park Ji-sung": "Três pulmões. O coreano incansável do United que marcava os craques adversários o jogo todo.",
  "David Ginola": "Elegância e cabelos ao vento. O francês dos dribles e cruzamentos que encantou o Newcastle.",
  "Malcom": "Ponta habilidoso que o Barça comprou de surpresa e mal usou — brilhou mesmo foi na Rússia.",
  "Ganso": "O meia clássico do último passe. Genial no Santos ao lado de Neymar, não repetiu a magia na Espanha.",
}

const GOL: C[] = [
  { name: "John", club: "Botafogo", year: 2024, fame: 3, lo: 72, hi: 82, bio: "Goleirão do Botafogo bicampeão de 2024 (Libertadores + Brasileirão) — eleito o melhor goleiro do Brasileirão e o menos vazado, antes de ir pra Europa." },
  { name: "Waldir Peres", club: "São Paulo", year: 1982, fame: 3, lo: 69, hi: 78 },
  { name: "Gilmar", club: "Santos", year: 1962, fame: 5, lo: 92, hi: 96 },
  { name: "Taffarel", club: "Internacional", year: 1989, fame: 5, lo: 90, hi: 95 },
  { name: "Rogério Ceni", club: "São Paulo", year: 2005, fame: 5, lo: 90, hi: 95 },
  { name: "Marcos", club: "Palmeiras", year: 2002, fame: 5, lo: 90, hi: 95 },
  { name: "Dida", club: "Corinthians", year: 2000, fame: 4, lo: 83, hi: 90 },
  { name: "Fábio", club: "Cruzeiro", year: 2013, fame: 4, lo: 80, hi: 87 },
  { name: "Jefferson", club: "Botafogo", year: 2013, fame: 4, lo: 80, hi: 86 },
  { name: "Zetti", club: "São Paulo", year: 1993, fame: 4, lo: 78, hi: 85 },
  { name: "Carlos Germano", club: "Vasco", year: 1998, fame: 3, lo: 70, hi: 78 },
  { name: "Ronaldo Giovanelli", club: "Corinthians", year: 1990, fame: 3, lo: 68, hi: 77 },
  { name: "Velloso", club: "Palmeiras", year: 1994, fame: 3, lo: 66, hi: 75 },
  { name: "Sérgio", club: "Palmeiras", year: 1993, fame: 3, lo: 65, hi: 77, bio: "Goleiro que quebrou o jejum de 16 anos do Palmeiras no Paulista de 1993 e virou ídolo da geração Parmalat — bi paulista e campeão brasileiro." },
  { name: "Emerson Leão", club: "Palmeiras", year: 1974, fame: 5, lo: 89, hi: 95 },
  // 👑 VIROU LENDA por ordem do Diego (22/09): *"coloque goleiro Félix como lenda
  //    também, já que hoje acho que ele tá craque ainda"*. É o goleiro do
  //    tricampeonato de 1970. O NÍVEL subiu pouco (84-89, não 90+): a categoria é
  //    de lenda pela história, mas ele nunca foi o goleiro mais forte do baralho —
  //    inflar o nível dele mudaria o resultado de jogo, e isso ele não pediu.
  { name: "Félix", club: "Fluminense", year: 1970, fame: 5, lo: 89, hi: 94 },
  { name: "Júlio César", club: "Flamengo", year: 2003, fame: 4, lo: 77, hi: 83 },
  { name: "Cássio", club: "Corinthians", year: 2012, fame: 4, lo: 81, hi: 87 },
  { name: "Weverton", club: "Palmeiras", year: 2019, fame: 4, lo: 77, hi: 83 },
  { name: "Victor", club: "Atlético-MG", year: 2013, fame: 4, lo: 81, hi: 87 },
  { name: "Danrlei", club: "Grêmio", year: 1997, fame: 3, lo: 70, hi: 78 },
  { name: "Aranha", club: "Santos", year: 2011, fame: 3, lo: 62, hi: 74 },
  { name: "Manga", club: "Botafogo", year: 1966, fame: 5, lo: 90, hi: 95, folk: true },
  { name: "Fábio Costa", club: "Santos", year: 2002, fame: 3, lo: 67, hi: 76 },
  { name: "Gatito Fernández", club: "Botafogo", year: 2017, fame: 3, lo: 64, hi: 76 },
  { name: "Alisson", club: "Internacional", year: 2015, fame: 4, lo: 79, hi: 86 },
  { name: "Hélton", club: "Vasco", year: 2000, fame: 3, lo: 69, hi: 77 },
  { name: "Alex Muralha", club: "Flamengo", year: 2017, fame: 1, lo: 50, hi: 66 },
  { name: "Sidão", club: "São Paulo", year: 2017, fame: 1, lo: 49, hi: 65 },
  { name: "Diego Alves", club: "Flamengo", year: 2019, fame: 4, lo: 80, hi: 87 },
  { name: "Bruno", club: "Flamengo", year: 2009, fame: 3, lo: 64, hi: 76 },
  { name: "Fernando Prass", club: "Palmeiras", year: 2015, fame: 4, lo: 80, hi: 87 },
  { name: "Heurelho Gomes", club: "Cruzeiro", year: 2003, fame: 4, lo: 79, hi: 87 },
  { name: "Vanderlei", club: "Santos", year: 2017, fame: 3, lo: 69, hi: 77 },
  { name: "Muriel", club: "Fluminense", year: 2020, fame: 3, lo: 67, hi: 76 },
  { name: "Sérgio Rochet", club: "Internacional", year: 2025, fame: 3, lo: 72, hi: 79 },
  { name: "Doni", club: "Corinthians", year: 2005, fame: 3, lo: 69, hi: 77 },
  { name: "Rafael Cabral", club: "Santos", year: 2011, fame: 3, lo: 66, hi: 74, promessa: true },
  { name: "Marcelo Lomba", club: "Internacional", year: 2019, fame: 3, lo: 64, hi: 76, bio: "Goleiro gaúcho que começou no Bahia e virou ídolo e capitão do Internacional." }, // 22/11: a carta do Bahia 2012 saiu (mesma pessoa no MESMO baralho)
  { name: "Harlei", club: "Goiás", year: 2005, fame: 3, lo: 63, hi: 75 },
  { name: "Magrão", club: "Sport", year: 2008, fame: 3, lo: 63, hi: 75 },
  { name: "Castilho", club: "Fluminense", year: 1960, fame: 5, lo: 91, hi: 96 },
  { name: "Deola", club: "Palmeiras", year: 2007, fame: 1, lo: 52, hi: 68 },
  { name: "Fernando Henrique", club: "Fluminense", year: 2010, fame: 3, lo: 67, hi: 75 },
  { name: "Vladimir", club: "Santos", year: 2015, fame: 1, lo: 52, hi: 68 },
  { name: "Raul Plassmann", club: "Cruzeiro", year: 1976, fame: 4, lo: 82, hi: 88 },
  { name: "Léo Jardim", club: "Vasco", year: 2024, fame: 3, lo: 72, hi: 79 },
  { name: "Hugo Neneca", club: "Corinthians", year: 2025, fame: 3, lo: 69, hi: 77 },
  { name: "Clemer", club: "Internacional", year: 2004, fame: 3, lo: 67, hi: 76 },
  { name: "Denis", club: "São Paulo", year: 2016, fame: 1, lo: 51, hi: 67 },
  { name: "Everson", club: "Atlético-MG", year: 2021, fame: 3, lo: 65, hi: 77, bio: "Paredão e pegador de pênaltis do Galo campeão de tudo em 2021 — segurança que virou ídolo." },
  { name: "Danilo (Chape)", club: "Chapecoense", year: 2016, fame: 3, lo: 65, hi: 77, bio: "Goleiro-herói da Chapecoense na campanha mágica da Sul-Americana de 2016 — pegou o pênalti que levou o time à final. Homenagem eterna." },
  { name: "Follmann", club: "Chapecoense", year: 2016, fame: 1, lo: 49, hi: 65, bio: "Goleiro da Chape e um dos sobreviventes de 2016. Perdeu a perna direita e a carreira aos 24 anos, mas nunca perdeu a voz: hoje canta, e leva o Verdão do Oeste pra onde vai. Vamos, Chape. 💚" },
  { name: "Felipe", club: "Corinthians", year: 2009, fame: 3, lo: 64, hi: 76, bio: "Goleiro de reflexo firme e saída segura, com passagens marcantes por Corinthians (o auge) e Flamengo — confiança embaixo das traves." },
  { name: "Carlos Miguel", club: "Corinthians", year: 2024, fame: 3, lo: 65, hi: 77, bio: "Goleirão de reflexo e presença na área — teve seu auge no Corinthians em 2024 antes de rumar ao futebol inglês." },
  { name: "Marcelo Boeck", club: "Fortaleza", year: 2019, fame: 1, lo: 54, hi: 70, bio: "Goleiro rodado e seguro — regularidade que marcou passagens por Sporting, Chapecoense e o Fortaleza da elite." }
]

const LAT: C[] = [
  { name: "Bernabei", club: "Internacional", year: 2025, fame: 3, lo: 64, hi: 76 },
  { name: "Rogério (pedala Robinho)", club: "Palmeiras", year: 1999, fame: 3, lo: 64, hi: 76, folk: true },
  { name: "Richarlyson", club: "São Paulo", year: 2007, fame: 3, lo: 70, hi: 78 },
  { name: "Nelinho", club: "Cruzeiro", year: 1978, fame: 5, lo: 87, hi: 94 },
  { name: "Josimar", club: "Botafogo", year: 1986, fame: 3, lo: 72, hi: 81 },
  { name: "Guilherme Arana", club: "Atlético-MG", year: 2021, fame: 4, lo: 79, hi: 86 },
  { name: "Vanderlei Luxemburgo", club: "Flamengo", year: 1975, fame: 1, lo: 49, hi: 65, folk: true },
  { name: "Carlos Alberto Torres", club: "Santos", year: 1970, fame: 5, lo: 92, hi: 96 },
  { name: "Nílton Santos", club: "Botafogo", year: 1958, fame: 5, lo: 92, hi: 96 },
  { name: "Cafu", club: "São Paulo", year: 1993, fame: 4, lo: 86, hi: 92 },
  { name: "Roberto Carlos", club: "Palmeiras", year: 1995, fame: 4, lo: 84, hi: 90 },
  { name: "Júnior Maestro", club: "Flamengo", year: 1981, fame: 5, lo: 91, hi: 95 },
  { name: "Leandro", club: "Flamengo", year: 1983, fame: 5, lo: 91, hi: 95 },
  { name: "Branco", club: "Fluminense", year: 1984, fame: 4, lo: 83, hi: 88 },
  { name: "Jorginho", club: "Flamengo", year: 1989, fame: 4, lo: 83, hi: 89 },
  { name: "Leonardo", club: "São Paulo", year: 1993, fame: 4, lo: 78, hi: 83 },
  { name: "Maicon", club: "Cruzeiro", year: 2003, fame: 4, lo: 78, hi: 84 },
  { name: "Belletti", club: "São Paulo", year: 2001, fame: 4, lo: 76, hi: 84 },
  { name: "Zé Maria", club: "Corinthians", year: 1974, fame: 3, lo: 75, hi: 81 },
  { name: "Cicinho", club: "São Paulo", year: 2005, fame: 3, lo: 73, hi: 81 },
  { name: "Athirson", club: "Flamengo", year: 1999, fame: 3, lo: 63, hi: 75 },
  { name: "Léo", club: "Santos", year: 2002, fame: 3, lo: 68, hi: 77 },
  { name: "Sorín", club: "Cruzeiro", year: 2001, fame: 4, lo: 76, hi: 84 },
  { name: "Djalma Santos", club: "Palmeiras", year: 1962, fame: 5, lo: 91, hi: 96 },
  { name: "Dani Alves", club: "Bahia", year: 2002, fame: 3, lo: 81, hi: 89, promessa: true },
  { name: "Marcelo", club: "Fluminense", year: 2006, fame: 3, lo: 81, hi: 89, promessa: true },
  { name: "Marcos Rocha", club: "Palmeiras", year: 2019, fame: 3, lo: 71, hi: 79 },
  { name: "Egídio", club: "Cruzeiro", year: 2014, fame: 3, lo: 62, hi: 74 },
  { name: "Filipe Luís", club: "Flamengo", year: 2019, fame: 4, lo: 84, hi: 90 },
  { name: "Léo Moura", club: "Flamengo", year: 2009, fame: 3, lo: 72, hi: 80 },
  { name: "Rafinha", club: "Flamengo", year: 2019, fame: 4, lo: 78, hi: 84 },
  { name: "Ceará", club: "Cruzeiro", year: 2013, fame: 3, lo: 63, hi: 75 },
  { name: "Alex Telles", club: "Grêmio", year: 2013, fame: 3, lo: 80, hi: 88, promessa: true },
  { name: "Renê", club: "Sport", year: 2016, fame: 3, lo: 63, hi: 75 }, // 28/09: era Flamengo 2019 — Diego pediu o auge no Sport
  { name: "Guga", club: "Atlético-MG", year: 2020, fame: 3, lo: 63, hi: 75 },
  { name: "Pará", club: "Santos", year: 2011, fame: 3, lo: 67, hi: 75, folk: true },
  { name: "Cortez", club: "Grêmio", year: 2018, fame: 3, lo: 62, hi: 74 },
  { name: "Rodinei", club: "Flamengo", year: 2019, fame: 3, lo: 63, hi: 75, folk: true },
  { name: "Isla", club: "Flamengo", year: 2020, fame: 3, lo: 65, hi: 77 },
  { name: "Wesley", club: "Flamengo", year: 2023, fame: 3, lo: 74, hi: 88, promessa: true, bio: "Lateral moderno do Flamengo: potência, arrancada e muita chegada ao ataque." },
  { name: "Ruy Cabeção", club: "Grêmio", year: 2009, fame: 1, lo: 54, hi: 70, folk: true },
  { name: "Reinaldo", club: "São Paulo", year: 2020, fame: 3, lo: 68, hi: 80, bio: "Lateral-esquerdo de chegada e cobrador oficial do Morumbi — pênalti, falta e gol de lateral como poucos." },
  // 💚 UMA carta só, ano 2016 (decisão do Diego 28/08). Ele tinha duas — 2016 e
  // 2017 — e no post da Chape o nome aparecia REPETIDO, o que fica feio numa
  // homenagem. A de 2017 saiu e o que ela contava (a volta aos gramados) foi
  // pra bio desta aqui, pra história não se perder.
  { name: "Alan Ruschel", club: "Chapecoense", year: 2016, fame: 1, lo: 48, hi: 64, bio: "O lateral-esquerdo da campanha que levou a Chapecoense do interior de Santa Catarina até a final da Copa Sul-Americana de 2016 — o time que encantou o continente. Sobreviveu à tragédia, voltou a jogar e emocionou o futebol inteiro. 💚" },
  { name: "Arce", club: "Palmeiras", year: 1999, fame: 5, lo: 87, hi: 93 },
  { name: "Apodi", club: "Ceará", year: 2012, fame: 1, lo: 55, hi: 71, folk: true },
  { name: "Madson Cu de Nitro", club: "Athletico-PR", year: 2019, fame: 1, lo: 54, hi: 70, folk: true },
  { name: "Fábio Santos", club: "Corinthians", year: 2012, fame: 3, lo: 71, hi: 79 },
  { name: "André Santos", club: "Corinthians", year: 2009, fame: 3, lo: 68, hi: 77, folk: true },
  { name: "Fagner", club: "Corinthians", year: 2017, fame: 3, lo: 71, hi: 79, bio: "Lateral raçudo do Corinthians campeão de 2017 — dono da direita e presença de Seleção." },
  { name: "Nino Paraíba", club: "Bahia", year: 2019, fame: 1, lo: 54, hi: 70, bio: "O nome já é resenha — e o lateral foi sólido de verdade no Esquadrão. Cult do Nordeste." },
  { name: "Cortês", club: "Botafogo", year: 2011, fame: 1, lo: 50, hi: 66, bio: "Canhota de cruzamento doce que encantou o Rio — e sumiu do mapa tão rápido quanto brilhou." },
  { name: "Luciano Juba", club: "Bahia", year: 2023, fame: 3, lo: 67, hi: 79, bio: "Lateral-esquerdo/ponta de arrancada e bola parada afiada — explodiu no Sport e virou peça do Bahia." },
  { name: "Geferson", club: "Internacional", year: 2016, fame: 1, lo: 48, hi: 64, folk: true, bio: "Lateral revelado no Inter que entrou pro folclore ao sair de campo trocando farpas com a própria torcida." },
  { name: "Piquerez", club: "Palmeiras", year: 2023, fame: 3, lo: 69, hi: 79, bio: "Lateral-esquerdo uruguaio de fôlego e chegada — campeão da Libertadores e multicampeão pelo Palmeiras, marcação firme e apoio constante." },
  { name: "Juninho Capixaba", club: "Red Bull Bragantino", year: 2021, fame: 3, lo: 67, hi: 79, bio: "Lateral-esquerdo de bom cruzamento — viveu o auge no Red Bull Bragantino, vice da Sul-Americana de 2021." },
  { name: "Kaiki", club: "Cruzeiro", year: 2024, fame: 3, lo: 63, hi: 77, promessa: true, bio: "Lateral-direito da base do Cruzeiro — promessa veloz e de bom apoio, subindo pro time profissional." },
  { name: "Eugenio Mena", club: "Santos", year: 2014, fame: 3, lo: 63, hi: 75, bio: "Lateral da Roja bicampeã da América — passou pela Vila Belmiro correndo a esquerda." },
]

const ZAG: C[] = [
  { name: "Junior Alonso", club: "Atlético-MG", year: 2021, fame: 3, lo: 70, hi: 78 },
  { name: "Cláudio Caçapa", club: "Lyon", year: 2004, fame: 3, lo: 68, hi: 78, bio: "Zagueiro brasileiro sólido e de liderança — capitão e ídolo do Lyon na dinastia multicampeã do futebol francês nos anos 2000." },
  // 🍷 O ÚNICO PINGA DO JOGO — decisão do Diego (22/09): *"deixe apenas o Pinga
  //    zagueiro do Internacional de 1984. Só terá ele de Pinga no jogo"*.
  //    Chegaram a existir mais dois em 22/09 e os dois SAÍRAM por ordem dele: o
  //    mesmo zagueiro no Corinthians de 95, e o atacante do Vasco dos anos 50 (José
  //    Lázaro Robles), que é outra pessoa. Não recriar nenhum dos dois sem ele pedir.
  //    📅 O ANO MUDOU de 1992 pra 1984 a pedido dele — 84 é a prata olímpica, ANTES
  //    da lesão que arrebentou o joelho dele em 87. A bio foi ajustada pra isso: em
  //    84 a volta por cima ainda não tinha acontecido.
  //    ⚠️ Mudar o ano muda a CHAVE da carta (`nome|clube|ano`), que é o que amarra
  //    histórico de gols/assistências e livro de preços. Save antigo que tivesse a
  //    carta de 1992 passa a contar como carta diferente — aceitável porque ela tinha
  //    UM DIA de vida no ar.
  { name: "Pinga", club: "Internacional", year: 1984, fame: 3, lo: 66, hi: 78, bio: "Zagueiro colorado, titular da defesa do Brasil que ficou com a prata olímpica em 1984. Anos depois voltou de uma lesão que arrebentou todos os ligamentos do joelho e foi campeão da Copa do Brasil pelo Inter." },
  { name: "Domingos", club: "Santos", year: 2007, fame: 1, lo: 52, hi: 68 },
  { name: "Domingos da Guia", club: "Flamengo", year: 1944, fame: 5, lo: 91, hi: 96 },
  { name: "Aldair", club: "Flamengo", year: 1987, fame: 3, lo: 74, hi: 82, promessa: true },
  { name: "Lúcio", club: "Internacional", year: 2000, fame: 4, lo: 83, hi: 89 },
  { name: "Figueroa", club: "Internacional", year: 1976, fame: 5, lo: 91, hi: 96 },
  { name: "Bolívar", club: "Internacional", year: 2006, fame: 3, lo: 71, hi: 79 },
  { name: "Índio", club: "Internacional", year: 2010, fame: 3, lo: 69, hi: 77 },
  { name: "Thiago Silva", club: "Fluminense", year: 2008, fame: 4, lo: 83, hi: 89 },
  { name: "Luís Pereira", club: "Palmeiras", year: 1972, fame: 5, lo: 90, hi: 95 },
  { name: "Oscar", club: "São Paulo", year: 1980, fame: 4, lo: 78, hi: 83 },
  { name: "Ricardo Gomes", club: "Fluminense", year: 1987, fame: 4, lo: 83, hi: 89 },
  { name: "Antônio Carlos", club: "Palmeiras", year: 1993, fame: 3, lo: 74, hi: 80 },
  { name: "Juan", club: "Flamengo", year: 2000, fame: 4, lo: 80, hi: 88 },
  { name: "Edmílson", club: "São Paulo", year: 2000, fame: 4, lo: 77, hi: 84 },
  { name: "Mauro Galvão", club: "Vasco", year: 1997, fame: 5, lo: 88, hi: 93 },
  { name: "Gonçalves", club: "Botafogo", year: 1995, fame: 4, lo: 76, hi: 85 },
  { name: "Júnior Baiano", club: "Palmeiras", year: 1996, fame: 3, lo: 68, hi: 77 },
  { name: "Chicão", club: "Corinthians", year: 2009, fame: 3, lo: 67, hi: 76 },
  { name: "Gamarra", club: "Corinthians", year: 1998, fame: 5, lo: 89, hi: 96 },
  { name: "Odvan", club: "Vasco", year: 1997, fame: 3, lo: 68, hi: 77 },
  { name: "Hilderaldo Bellini", club: "Vasco", year: 1958, fame: 5, lo: 90, hi: 95 },
  { name: "Miranda", club: "São Paulo", year: 2010, fame: 4, lo: 83, hi: 89 },
  { name: "Dedé", club: "Cruzeiro", year: 2014, fame: 4, lo: 77, hi: 83 },
  { name: "David Luiz", club: "Flamengo", year: 2021, fame: 4, lo: 76, hi: 84 },
  { name: "Lugano", club: "São Paulo", year: 2006, fame: 4, lo: 80, hi: 86 },
  { name: "Gustavo Gómez", club: "Palmeiras", year: 2021, fame: 4, lo: 77, hi: 83 },
  { name: "Réver", club: "Atlético-MG", year: 2013, fame: 4, lo: 79, hi: 86 },
  { name: "Geromel", club: "Grêmio", year: 2017, fame: 4, lo: 80, hi: 87 },
  { name: "Kannemann", club: "Grêmio", year: 2017, fame: 3, lo: 72, hi: 79 },
  { name: "Robson Bambu", club: "Vasco", year: 2023, fame: 1, lo: 51, hi: 67, folk: true },
  { name: "Pablo Marí", club: "Flamengo", year: 2019, fame: 3, lo: 66, hi: 78 },
  { name: "Adriano Gol Contra", club: "Madureira", year: 2005, fame: 1, lo: 48, hi: 64, folk: true },
  { name: "Rodrigo Caio", club: "Flamengo", year: 2019, fame: 3, lo: 74, hi: 80 },
  { name: "Fábio Luciano", club: "Corinthians", year: 2000, fame: 3, lo: 63, hi: 75 },
  { name: "Gil", club: "Corinthians", year: 2015, fame: 3, lo: 72, hi: 80 },
  { name: "Léo Ortiz", club: "Red Bull Bragantino", year: 2021, fame: 3, lo: 66, hi: 78 },
  // 🔁 29/09 (Diego: "coloque o Fabrício Bruno do Flamengo pra outro time"): saiu do Flamengo 2023 → Cruzeiro 2025, mesma força
  { name: "Fabrício Bruno", club: "Cruzeiro", year: 2025, fame: 3, lo: 66, hi: 78, bio: "Zagueiro firme e de bom jogo aéreo, campeão da Libertadores pelo Flamengo — virou xerife da defesa do Cruzeiro em 2025." },
  { name: "Léo Pereira", club: "Flamengo", year: 2021, fame: 4, lo: 77, hi: 84 },
  { name: "Nino", club: "Fluminense", year: 2023, fame: 3, lo: 68, hi: 78 },
  { name: "Vitão", club: "Internacional", year: 2022, fame: 3, lo: 66, hi: 78 },
  { name: "Manoel", club: "Cruzeiro", year: 2017, fame: 3, lo: 64, hi: 76 },
  { name: "Anderson Martins", club: "Vasco", year: 2017, fame: 3, lo: 63, hi: 75 },
  { name: "Lucas Veríssimo", club: "Santos", year: 2020, fame: 3, lo: 66, hi: 78 },
  { name: "Marquinhos", club: "Corinthians", year: 2012, fame: 3, lo: 72, hi: 80, promessa: true },
  { name: "Éder Militão", club: "São Paulo", year: 2018, fame: 3, lo: 71, hi: 79, promessa: true },
  { name: "Roque Júnior", club: "Palmeiras", year: 1999, fame: 4, lo: 83, hi: 89 },
  { name: "Léo Pelé", club: "São Paulo", year: 2023, fame: 1, lo: 52, hi: 68, folk: true },
  { name: "Paulão", club: "Vasco", year: 2017, fame: 1, lo: 52, hi: 68, folk: true },
  { name: "Alex Silva Pirulito", club: "São Paulo", year: 2006, fame: 3, lo: 72, hi: 80, folk: true },
  { name: "Ricardo Rocha", club: "São Paulo", year: 1991, fame: 4, lo: 79, hi: 86 },
  { name: "Abel Braga", club: "Fluminense", year: 1975, fame: 3, lo: 63, hi: 75, folk: true, bio: "Antes de virar o eterno técnico raçudo de beira de campo, foi zagueiro de respeito — o nome já é resenha por si só." },
  { name: "Mozer", club: "Flamengo", year: 1986, fame: 4, lo: 81, hi: 88, bio: "Zagueiro elegante e de saída de bola limpa, ídolo do Flamengo pós-81 antes de brilhar em Benfica e Marseille." },
  { name: "Gottardo", club: "Botafogo", year: 1995, fame: 4, lo: 77, hi: 85, bio: "Zagueiro raçudo, ídolo do Botafogo campeão brasileiro de 1995." },
  { name: "Gum", club: "Fluminense", year: 2012, fame: 3, lo: 63, hi: 75, bio: "Zagueiro-ídolo do Flu bicampeão brasileiro (2010 e 2012) — raça, cabeçada e amor à camisa." },
  { name: "Fabão", club: "São Paulo", year: 2005, fame: 3, lo: 69, hi: 77, bio: "Capitão-zagueiro do São Paulo campeão da Libertadores e do Mundial de 2005 — liderança de vestiário." },
  { name: "Bordon", club: "São Paulo", year: 1997, fame: 3, lo: 66, hi: 78, bio: "Zagueiro técnico revelado no Morumbi que virou ídolo de década no Stuttgart — categoria rara." },
  { name: "Neto (Chape)", club: "Chapecoense", year: 2016, fame: 1, lo: 50, hi: 66, bio: "Zagueiro e símbolo da Chapecoense — sobreviveu à tragédia de 2016 e lutou pra vestir o manto de novo. Respeito eterno." },
  { name: "Digão (irmão do Kaká)", club: "Milan", year: 2007, fame: 1, lo: 48, hi: 64, folk: true, bio: "Carregou o sobrenome mais famoso do futebol brasileiro — 3 jogos pelo Milan, mas estava no elenco campeão mundial de 2007 junto do irmão. Folclore puro." },
  { name: "Werley", club: "Grêmio", year: 2013, fame: 1, lo: 54, hi: 70, bio: "O convocado-surpresa do Felipão que fez o Brasil inteiro perguntar 'quem?' — bom zagueiro, história melhor ainda." },
  { name: "Edu Dracena", club: "Santos", year: 2011, fame: 3, lo: 71, hi: 79, bio: "Zagueiro seguro e capitão — leitura de jogo e saída limpa no Santos de Neymar, depois de erguer o tri do Cruzeiro em 2003." },
  { name: "Durval", club: "Santos", year: 2013, fame: 3, lo: 62, hi: 74, bio: "Zagueiro veterano e capitão raçudo do Santos — cabeçada firme e liderança de vestiário por vários anos na Vila." },
  { name: "Arboleda", club: "São Paulo", year: 2022, fame: 3, lo: 68, hi: 78, bio: "Zagueirão equatoriano do São Paulo — imponente no jogo aéreo e ídolo da fiel, soma raça e saída de bola." },
  { name: "Paulo Miranda", club: "São Paulo", year: 2015, fame: 3, lo: 67, hi: 78, bio: "Viveu o auge no São Paulo por volta de 2015 — sólido o bastante pra ser convocado à Seleção do Dunga. Depois foi campeão da Copa do Brasil pelo Grêmio em 2016." },
  { name: "Leandro Eusébio", club: "Cruzeiro", year: 2009, fame: 3, lo: 63, hi: 75, bio: "Zagueiro firme e regular — peça da defesa do Cruzeiro campeão brasileiro de 2003 e também ídolo no Vasco." },
  { name: "Pedro Basílio", club: "Fortaleza", year: 1973, fame: 3, lo: 66, hi: 78, bio: "A 'Maravilha Negra' — maior ídolo defensivo da história do Fortaleza, recordista de jogos (479) e de títulos cearenses. Zagueirão que começou na lateral." },
  { name: "Lyanco", club: "Atlético-MG", year: 2024, fame: 3, lo: 65, hi: 77, bio: "Zagueiro brasileiro forte no jogo aéreo — rodou a Europa (Torino, Southampton) e voltou pra ser titular do Atlético-MG." },
  { name: "Yerry Mina", club: "Palmeiras", year: 2017, fame: 3, lo: 68, hi: 78, bio: "O gigante dançarino — zagueiro artilheiro que comemorava rebolando no Allianz." },
  { name: "Marcos González", club: "Flamengo", year: 2012, fame: 3, lo: 63, hi: 75, bio: "Zagueiro-torre chileno campeão da Copa do Brasil no Fla." },
]

const MEI: C[] = [
  { name: "Givanildo Oliveira", club: "Santa Cruz", year: 1976, fame: 4, lo: 75, hi: 85, bio: "Volante-símbolo do Santa Cruz, dono do recorde de jogos pelo clube (599, em duas passagens) e 7× campeão pernambucano. Em 1976, direto do Arruda, foi convocado pra Seleção e ganhou o Torneio do Bicentenário dos EUA — raridade pra época fora do eixo Rio-SP." },
  // 🟢⚪ DIRCEU KRÜGER — pedido do Diego (19/09), junto com a descoberta de que o
  // White Thigs do GuGu torce pro Coritiba. Tudo aqui é PESQUISADO, não chutado:
  // 252 jogos e 58 gols pelo Coritiba (1966-1976), 7 títulos paranaenses (68, 69 e
  // o penta de 71 a 75), eleito em 1999 o melhor jogador da história do clube numa
  // enquete da imprensa esportiva (53,3%), e escalado no MEIO do time de todos os
  // tempos — por isso a carta é MEI. Tem estátua na frente do Couto Pereira.
  // 📅 O ANO É ESCOLHA DE CURADORIA, e o Diego sabe: as fontes dão um CICLO de
  // títulos, não um "melhor ano" isolado. 1973 é o meio do penta, ele com 28 anos —
  // depois de se recuperar do lance de 1970 que quase o matou e antes da dor que o
  // aposentou aos 30, em 1975. Se ele quiser outro ano, é uma linha.
  // 🎚️ NÍVEL calibrado pelos vizinhos, não pelo olho: ídolo máximo de clube grande
  // de estado, recordista e multicampeão, mas SEM Seleção = fame 3, a mesma faixa
  // do Pedro Basílio (Fortaleza). O Givanildo Oliveira é fame 4 porque foi
  // convocado; Krüger não foi.
  { name: "Dirceu Krüger", club: "Coritiba", year: 1973, fame: 3, lo: 65, hi: 77, bio: "A 'Flecha Loira' — o maior ídolo da história do Coritiba: 252 jogos, 58 gols e 7 títulos paranaenses. Em 1999 a imprensa elegeu ele o melhor jogador da história do clube. Tem estátua no Couto Pereira." },
  { name: "Mazinho Deus Ébano", club: "Santa Cruz", year: 1975, fame: 3, lo: 63, hi: 75, folk: true, bio: "Armador batizado 'Deus de Ébano' pela imprensa assim que chegou ao Arruda em 1975 — peça-chave na melhor campanha da história do Santa Cruz: 4º lugar no Brasileirão daquele ano." },
  { name: "Roger Flores", club: "Fluminense", year: 2002, fame: 3, lo: 67, hi: 77, bio: "Meia canhoto de técnica e liderança revelado no Fluminense — dribles, passe e chute forte. Capitão raçudo; depois campeão brasileiro pelo Corinthians em 2005." },
  { name: "Mineiro", club: "São Paulo", year: 2005, fame: 4, lo: 79, hi: 86, bio: "Volante raçudo do São Paulo campeão de tudo em 2005 — dele o gol do título Mundial sobre o Liverpool em Yokohama. Tri pela Seleção na Copa América 2007." },
  { name: "Edenílson", club: "Internacional", year: 2021, fame: 3, lo: 68, hi: 78, bio: "Volante box-to-box do Internacional — chegada ao gol e passe decisivo. Duas vezes Bola de Prata como melhor volante do Brasil; 2021 foi seu auge, com 15 gols." },
  { name: "Rodrigo Lindoso", club: "Botafogo", year: 2017, fame: 3, lo: 64, hi: 76, bio: "Volante de marcação e liderança — projeção nacional no Botafogo (Série B 2015, Carioca, Libertadores) e anos firmes no Internacional." },
  { name: "Ramon Menezes", club: "Vasco", year: 1998, fame: 3, lo: 68, hi: 79, bio: "Meia habilidoso e exímio cobrador de falta do Vasco campeão da Libertadores de 1998 — foi o artilheiro do time naquele ano." },
  { name: "Toró", club: "Flamengo", year: 2009, fame: 3, lo: 63, hi: 75, bio: "Começou atacante e virou volante de intensidade no Flamengo — titular no título brasileiro de 2009 do Adriano e Petkovic. Revelado no Fluminense." },
  { name: "Alan Patrick", club: "Internacional", year: 2024, fame: 3, lo: 70, hi: 78 },
  { name: "Souza", club: "São Paulo", year: 2000, fame: 3, lo: 63, hi: 75 },
  { name: "Giovanni", club: "Santos", year: 1995, fame: 4, lo: 76, hi: 84 },
  { name: "Rodrigo Souto", club: "Vasco", year: 2003, fame: 3, lo: 62, hi: 74 },
  { name: "Matheus Pereira", club: "Cruzeiro", year: 2024, fame: 3, lo: 67, hi: 76 },
  { name: "César Sampaio", club: "Palmeiras", year: 1994, fame: 4, lo: 78, hi: 85 },
  { name: "Jhon Arias", club: "Fluminense", year: 2023, fame: 4, lo: 77, hi: 85 },
  { name: "Miguelito", club: "Santos", year: 2024, fame: 3, lo: 69, hi: 81, promessa: true },
  { name: "Danilo", club: "Corinthians", year: 2012, fame: 4, lo: 79, hi: 86 },
  { name: "Ralf", club: "Corinthians", year: 2012, fame: 3, lo: 70, hi: 78 },
  { name: "Renato Abreu", club: "Flamengo", year: 2009, fame: 4, lo: 79, hi: 86 },
  { name: "Zico", club: "Flamengo", year: 1981, fame: 5, lo: 95, hi: 99 },
  { name: "Didi", club: "Botafogo", year: 1958, fame: 5, lo: 93, hi: 97 },
  { name: "Rivelino", club: "Corinthians", year: 1972, fame: 5, lo: 93, hi: 97 },
  { name: "Sócrates", club: "Corinthians", year: 1983, fame: 5, lo: 93, hi: 97 },
  { name: "Ronaldinho Gaúcho", club: "Atlético-MG", year: 2013, fame: 4, lo: 83, hi: 89 },
  { name: "Ademir da Guia", club: "Palmeiras", year: 1972, fame: 5, lo: 90, hi: 96 },
  { name: "Falcão", club: "Internacional", year: 1979, fame: 5, lo: 93, hi: 97 },
  { name: "Gérson Canhotinha de Ouro", club: "Botafogo", year: 1968, fame: 5, lo: 93, hi: 97 },
  { name: "Rivaldo", club: "Palmeiras", year: 1996, fame: 4, lo: 83, hi: 89 },
  { name: "Kaká", club: "São Paulo", year: 2003, fame: 3, lo: 78, hi: 86, promessa: true },
  { name: "Raí", club: "São Paulo", year: 1992, fame: 5, lo: 90, hi: 96 },
  { name: "Cerezo", club: "Atlético-MG", year: 1980, fame: 5, lo: 90, hi: 96 },
  { name: "Dunga", club: "Internacional", year: 1984, fame: 5, lo: 90, hi: 96 },
  { name: "Juninho Pernambucano", club: "Vasco", year: 1997, fame: 4, lo: 83, hi: 89 },
  { name: "Zinho", club: "Palmeiras", year: 1994, fame: 4, lo: 80, hi: 86 },
  { name: "Alex", club: "Cruzeiro", year: 2003, fame: 5, lo: 91, hi: 97 },
  { name: "Djalminha", club: "Palmeiras", year: 1996, fame: 4, lo: 79, hi: 88, folk: true },
  { name: "Marcelinho Carioca", club: "Corinthians", year: 1995, fame: 5, lo: 90, hi: 95, folk: true },
  { name: "Petkovic", club: "Flamengo", year: 2009, fame: 4, lo: 81, hi: 87, folk: true },
  { name: "Dario Conca", club: "Fluminense", year: 2010, fame: 4, lo: 79, hi: 86 },
  { name: "Paulo Henrique Ganso", club: "Santos", year: 2010, fame: 4, lo: 79, hi: 87 },
  { name: "Felipe", club: "Vasco", year: 2000, fame: 3, lo: 75, hi: 83, bio: "Meia habilidoso e polêmico do Vasco, dono de faltas e jogadas geniais nos anos 2000." },
  { name: "Léo Lima", club: "Vasco", year: 2003, fame: 1, lo: 52, hi: 68, bio: "Meia de toque refinado da geração vascaína dos anos 2000 — lampejos de craque em São Januário." },
  { name: "Adryan", club: "Flamengo", year: 2013, fame: 1, lo: 50, hi: 66, bio: "A joia canhota da Gávea dos anos 2010 — futebol vistoso que o Maracanã abraçou cedo." },
  { name: "PC Caju", club: "Botafogo", year: 1968, fame: 3, lo: 63, hi: 75 },
  { name: "Ramires", club: "Cruzeiro", year: 2008, fame: 3, lo: 75, hi: 83, promessa: true },
  { name: "Clodoaldo", club: "Santos", year: 1970, fame: 4, lo: 83, hi: 90 },
  { name: "Juninho Paulista", club: "São Paulo", year: 1994, fame: 4, lo: 78, hi: 83 },
  { name: "Zé Roberto", club: "Palmeiras", year: 2016, fame: 4, lo: 78, hi: 83 },
  { name: "Rincón", club: "Corinthians", year: 1998, fame: 4, lo: 82, hi: 89 },
  { name: "Arrascaeta", club: "Flamengo", year: 2022, fame: 4, lo: 82, hi: 89 },
  { name: "Mascherano", club: "Corinthians", year: 2005, fame: 4, lo: 78, hi: 83 },
  { name: "Renato Augusto", club: "Corinthians", year: 2015, fame: 4, lo: 78, hi: 84 },
  { name: "Diego", club: "Santos", year: 2004, fame: 3, lo: 76, hi: 84, promessa: true, bio: "A joia da Vila: meia clássico e cerebral que despontou no Santos bicampeão e virou estrela na Europa." },
  { name: "Everton Ribeiro", club: "Flamengo", year: 2020, fame: 4, lo: 76, hi: 84 },
  { name: "Montillo", club: "Cruzeiro", year: 2012, fame: 3, lo: 70, hi: 78 },
  { name: "Valdivia", club: "Palmeiras", year: 2008, fame: 4, lo: 75, hi: 85, folk: true },
  { name: "Vampeta", club: "Corinthians", year: 1999, fame: 4, lo: 75, hi: 85, folk: true },
  { name: "Marcelinho Paraíba", club: "São Paulo", year: 2000, fame: 3, lo: 65, hi: 77 },
  { name: "Neto", club: "Corinthians", year: 1990, fame: 4, lo: 82, hi: 89, bio: "A canhota mais precisa do país no início dos anos 90. Carregou o Corinthians ao primeiro título brasileiro." },
  { name: "Denílson", club: "São Paulo", year: 1996, fame: 4, lo: 75, hi: 85 },
  { name: "Biro-Biro", club: "Corinthians", year: 1983, fame: 3, lo: 70, hi: 78, folk: true },
  { name: "Beto Cachaça", club: "Botafogo", year: 1995, fame: 1, lo: 51, hi: 67, folk: true },
  { name: "Perdigão", club: "Internacional", year: 2006, fame: 1, lo: 50, hi: 66, folk: true },
  { name: "Walter Minhoca", club: "Flamengo", year: 2006, fame: 1, lo: 48, hi: 64, folk: true },
  { name: "Paulinho", club: "Corinthians", year: 2012, fame: 4, lo: 79, hi: 87, bio: "O volante que virava atacante. Defendia com raça e aparecia na área pra fazer gols decisivos." },
  { name: "Hernanes (Profeta)", club: "São Paulo", year: 2009, fame: 4, lo: 78, hi: 84 },
  { name: "Thiago Neves", club: "Fluminense", year: 2008, fame: 4, lo: 80, hi: 87 },
  { name: "Nenê", club: "Vasco", year: 2018, fame: 3, lo: 70, hi: 78 },
  { name: "Gerson", club: "Flamengo", year: 2019, fame: 4, lo: 80, hi: 86 },
  { name: "Gustavo Scarpa", club: "Palmeiras", year: 2021, fame: 3, lo: 70, hi: 78 },
  { name: "Raphael Veiga", club: "Palmeiras", year: 2021, fame: 4, lo: 76, hi: 84 },
  { name: "Lucas Lima", club: "Santos", year: 2015, fame: 3, lo: 70, hi: 78 },
  { name: "Jadson", club: "Corinthians", year: 2015, fame: 3, lo: 69, hi: 78 },
  { name: "Elias", club: "Corinthians", year: 2010, fame: 3, lo: 67, hi: 77 },
  { name: "Fernandinho", club: "Atlético-PR", year: 2004, fame: 4, lo: 76, hi: 84 },
  { name: "Willian Arão", club: "Flamengo", year: 2019, fame: 3, lo: 65, hi: 77 },
  { name: "D'Alessandro", club: "Internacional", year: 2010, fame: 4, lo: 82, hi: 89 },
  { name: "Tinga", club: "Internacional", year: 2006, fame: 3, lo: 65, hi: 77 },
  { name: "Guiñazú", club: "Internacional", year: 2010, fame: 3, lo: 65, hi: 77 },
  { name: "Fábio Rochemback", club: "Internacional", year: 2000, fame: 3, lo: 65, hi: 77, bio: "Volante de lançamento preciso e chute forte, ídolo do Internacional." },
  { name: "Diego Souza", club: "Sport", year: 2016, fame: 4, lo: 78, hi: 85 },
  { name: "Alex Teixeira", club: "Vasco", year: 2009, fame: 2, lo: 70, hi: 84, promessa: true },
  { name: "Willian", club: "Corinthians", year: 2007, fame: 3, lo: 76, hi: 84, promessa: true },
  { name: "Aránguiz", club: "Internacional", year: 2015, fame: 3, lo: 67, hi: 77 },
  { name: "Camilo", club: "Botafogo", year: 2017, fame: 3, lo: 64, hi: 76 },
  { name: "Casemiro", club: "São Paulo", year: 2011, fame: 3, lo: 76, hi: 84, promessa: true },
  { name: "Bruno Guimarães", club: "Athletico-PR", year: 2019, fame: 3, lo: 75, hi: 83, promessa: true },
  { name: "Lucas Paquetá", club: "Flamengo", year: 2018, fame: 4, lo: 81, hi: 89, promessa: true },
  { name: "João Gomes", club: "Flamengo", year: 2022, fame: 3, lo: 65, hi: 77 },
  { name: "Amaral", club: "Corinthians", year: 1998, fame: 3, lo: 63, hi: 75, folk: true },
  { name: "Márcio Araújo", club: "Flamengo", year: 2015, fame: 3, lo: 69, hi: 77, folk: true },
  { name: "Seedorf", club: "Botafogo", year: 2013, fame: 4, lo: 79, hi: 86 },
  { name: "Adílio", club: "Flamengo", year: 1981, fame: 4, lo: 83, hi: 89 },
  { name: "Fernando Diniz", club: "Fluminense", year: 2001, fame: 1, lo: 49, hi: 65, folk: true },
  { name: "James Rodríguez", club: "São Paulo", year: 2023, fame: 3, lo: 66, hi: 77, bio: "Camisa 10 colombiano, mestre da trivela e da bola parada. Artilheiro da Copa de 2014, desembarcou pra encantar o Morumbi." },
  { name: "Deco", club: "Fluminense", year: 2011, fame: 4, lo: 77, hi: 84 },
  { name: "Elano", club: "Santos", year: 2004, fame: 4, lo: 79, hi: 86 },
  { name: "Felipe Melo", club: "Palmeiras", year: 2017, fame: 4, lo: 77, hi: 84, folk: true },
  { name: "Paulo Baier", club: "Goiás", year: 2005, fame: 4, lo: 77, hi: 84 },
  { name: "Thiago Almada", club: "Botafogo", year: 2024, fame: 3, lo: 74, hi: 82, promessa: true },
  { name: "Philippe Coutinho", club: "Vasco", year: 2009, fame: 3, lo: 74, hi: 82, promessa: true },
  { name: "Andrade", club: "Flamengo", year: 1981, fame: 4, lo: 80, hi: 87 },
  { name: "Carlos Alberto", club: "Fluminense", year: 2002, fame: 3, lo: 73, hi: 85, promessa: true, bio: "Revelação de ouro do Fluminense e campeão do Mundo aos 16 (Corinthians, 2000) — a promessa que brilhou jovem e ainda decidiu uma final de Champions na Europa." },
  { name: "Ibson", club: "Flamengo", year: 2009, fame: 3, lo: 62, hi: 74 },
  { name: "Fábio Baiano", club: "Flamengo", year: 1999, fame: 3, lo: 64, hi: 76 },
  { name: "Iranildo", club: "Flamengo", year: 1995, fame: 3, lo: 62, hi: 74, folk: true },
  { name: "Fumagalli", club: "Guarani", year: 2012, fame: 3, lo: 62, hi: 74, folk: true, bio: "Uma vida inteira no Guarani — ídolo eterno e folclore bugrino." },
  { name: "Gilberto Silva", club: "Atlético-MG", year: 2002, fame: 4, lo: 77, hi: 85, bio: "Volante de marcação e saída limpa, penta em 2002 e invencível no Arsenal — brilhou primeiro no Galo." },
  { name: "Mauro Silva", club: "Bragantino", year: 1990, fame: 4, lo: 77, hi: 85, bio: "Cabeça de área do tetra 94 e ídolo do Deportivo — despontou no Bragantino do Paulistão de 90." },
  { name: "Geovani", club: "Vasco", year: 1989, fame: 4, lo: 77, hi: 85, bio: "Meia canhoto de muito talento, craque do Vasco campeão brasileiro de 1989." },
  { name: "Kleberson", club: "Atlético-PR", year: 2002, fame: 4, lo: 80, hi: 87, bio: "O 'motorzinho' do penta 2002 — volante incansável revelado no Atlético-PR." },
  { name: "Mazinho", club: "Palmeiras", year: 1993, fame: 3, lo: 71, hi: 79, bio: "Volante versátil do tetra 94, peça do Palmeiras da era Parmalat." },
  { name: "Assis", club: "Fluminense", year: 1984, fame: 4, lo: 79, hi: 86, bio: "Meia de muito talento e visão, parceiro histórico do Renato Gaúcho — pura magia no meio-campo." },
  { name: "Falcão (do Futsal)", club: "São Paulo", year: 2005, fame: 1, lo: 54, hi: 70, folk: true, bio: "O maior craque da história do futsal — magia absurda na quadra, mas no campo pelo São Paulo quase não deu as caras. Folclore garantido." },
  { name: "Richard Ríos", club: "Palmeiras", year: 2024, fame: 3, lo: 70, hi: 78, bio: "Volante box-to-box colombiano que explodiu no Palmeiras — do futsal à Copa América, motor de força e passe que rendeu transferência à Europa." },
  { name: "Zito", club: "Santos", year: 1962, fame: 5, lo: 90, hi: 97, bio: "Camisa 5 do Santos de Pelé e da Seleção bicampeã do mundo — equilíbrio, liderança e o gol no título da Copa de 1962." },
  { name: "Somália", club: "Botafogo", year: 2010, fame: 1, lo: 52, hi: 68, folk: true },
  { name: "Pedrinho", club: "Vasco", year: 2000, fame: 3, lo: 67, hi: 79, bio: "Meia-craque do Vasco campeão brasileiro de 2000 — drible curto, passe e gols que fizeram a alegria de São Januário." },
  { name: "Felipe Bastos", club: "Vasco", year: 2011, fame: 1, lo: 52, hi: 68, bio: "Meia de bom pé em bola parada — rodou o país com passagens marcantes por Vasco e Goiás." },
  { name: "Bobô", club: "Bahia", year: 1988, fame: 3, lo: 66, hi: 78, bio: "Ídolo do Bahia campeão brasileiro de 1988 — faro de gol que depois o eternizou como lenda no Beşiktaş." },
  { name: "Zina", club: "Ceará", year: 2007, fame: 1, lo: 52, hi: 68, folk: true, bio: "Meia folclórico e xodó da torcida do Ceará — categoria e personalidade que marcaram época no Vozão." },
  { name: "Mattheus (filho do Bebeto)", club: "Flamengo", year: 2014, fame: 1, lo: 51, hi: 67, bio: "Meia canhoto revelado no Flamengo (campeão da Copa do Brasil 2013 e do Carioca 2014) antes de seguir carreira em Portugal." },
  // 🔁 13/10: estava no ATA como "ponta paraguaio" — era volante (que quebrava galho na zaga) brasileiro do Palmeiras de 99/2000 (bug do Renato)
  { name: "Galeano", club: "Palmeiras", year: 2000, fame: 3, lo: 63, hi: 75 }
]

const ATA: C[] = [
  { name: "Dentinho", club: "Corinthians", year: 2009, fame: 3, lo: 64, hi: 76, bio: "Revelado no Corinthians, brilhou em 2009 ao lado do Ronaldo (Paulista invicto + Copa do Brasil). Depois virou ídolo do Shakhtar na Ucrânia." },
  { name: "Adriano Gabiru", club: "Internacional", year: 2006, fame: 3, lo: 64, hi: 76, folk: true, bio: "O herói mais improvável: entrou e fez o gol do título Mundial do Inter sobre o Barcelona em 2006. Folclore puro do Beira-Rio." },
  { name: "Enner Valencia", club: "Internacional", year: 2024, fame: 3, lo: 67, hi: 77 },
  { name: "Luciano", club: "São Paulo", year: 2023, fame: 3, lo: 67, hi: 76 },
  { name: "Caio Ribeiro", club: "São Paulo", year: 1994, fame: 2, lo: 69, hi: 83, promessa: true },
  { name: "Oséas", club: "Cruzeiro", year: 2000, fame: 3, lo: 63, hi: 75 },
  { name: "Donizete Pantera", club: "Vasco", year: 1997, fame: 3, lo: 67, hi: 77 },
  { name: "Cláudio Pitbull", club: "Grêmio", year: 2003, fame: 3, lo: 63, hi: 75 },
  { name: "Evaristo de Macedo", club: "Flamengo", year: 1955, fame: 5, lo: 90, hi: 97 },
  { name: "Kaio Jorge", club: "Cruzeiro", year: 2024, fame: 3, lo: 67, hi: 77 },
  { name: "Neilton", club: "Cruzeiro", year: 2014, fame: 3, lo: 72, hi: 82, promessa: true },
  // 🪵 FOI PROFISSIONAL por ordem do Diego (15/09): *"coloque GarrinSha como foi
  // profissional"*. Nasceu 🎯 bom jogador; o nível (62-80) não muda, só a categoria.
  { name: "GarrinSha", club: "Bangu", year: 2026, fame: 1, lo: 57, hi: 73, folk: true },
  { name: "Paulinho", club: "Atlético-MG", year: 2024, fame: 4, lo: 77, hi: 85, bio: "Centroavante artilheiro que explodiu no Atlético-MG — força, velocidade e faro de gol que renderam a Seleção e a ida pra Europa. (Não confundir com o volante Paulinho do Corinthians!)" },
  { name: "Reinier", club: "Flamengo", year: 2019, fame: 3, lo: 69, hi: 79, folk: true, bio: "A joia do Flamengo vendida por uma fortuna ao Real Madrid aos 18 — mas a carreira virou uma turnê de empréstimos que nunca engrenou. O que prometia…" },
  { name: "Ademir de Menezes", club: "Vasco", year: 1950, fame: 5, lo: 90, hi: 97 },
  { name: "Luizão", club: "Corinthians", year: 2000, fame: 4, lo: 78, hi: 86 },
  { name: "Lucas Moura", club: "São Paulo", year: 2012, fame: 4, lo: 80, hi: 88, promessa: true },
  { name: "Taison", club: "Internacional", year: 2009, fame: 3, lo: 76, hi: 84, promessa: true },
  { name: "Alexandre Pato", club: "Internacional", year: 2007, fame: 3, lo: 76, hi: 84, promessa: true },
  { name: "Reinaldo Aleluia", club: "Ceará", year: 2006, fame: 1, lo: 54, hi: 70 },
  { name: "Clodoaldo Matador", club: "Fortaleza", year: 2004, fame: 1, lo: 54, hi: 70, folk: true },
  { name: "Fio Maravilha", club: "Flamengo", year: 1970, fame: 3, lo: 64, hi: 76, folk: true },
  { name: "Valdir Bigode", club: "Vasco", year: 1994, fame: 3, lo: 65, hi: 77, folk: true },
  { name: "Valdiram", club: "Vasco", year: 2006, fame: 1, lo: 55, hi: 71 },
  { name: "Pelé", club: "Santos", year: 1962, fame: 5, lo: 95, hi: 99 },
  { name: "Garrincha", club: "Botafogo", year: 1958, fame: 5, lo: 95, hi: 99 },
  { name: "Romário", club: "Vasco", year: 2000, fame: 5, lo: 92, hi: 96 },
  { name: "Ronaldo", club: "Cruzeiro", year: 1993, fame: 4, lo: 81, hi: 89, promessa: true },
  { name: "Neymar", club: "Santos", year: 2011, fame: 5, lo: 92, hi: 97 },
  { name: "Tostão", club: "Cruzeiro", year: 1970, fame: 5, lo: 91, hi: 97 },
  { name: "Jairzinho", club: "Botafogo", year: 1970, fame: 5, lo: 93, hi: 97 },
  { name: "Bebeto", club: "Vasco", year: 1989, fame: 5, lo: 91, hi: 97 },
  { name: "Careca", club: "São Paulo", year: 1986, fame: 5, lo: 91, hi: 97 },
  { name: "Reinaldo", club: "Atlético-MG", year: 1977, fame: 5, lo: 91, hi: 97, bio: "Gênio dos gramados. Se não fossem os joelhos, brigaria com os maiores artilheiros da história." },
  { name: "Robinho", club: "Santos", year: 2002, fame: 4, lo: 81, hi: 88 },
  { name: "Adriano", club: "Flamengo", year: 2009, fame: 4, lo: 84, hi: 89 },
  // 👑 VIROU LENDA por ordem do Diego (22/09): *"add Edmundo como lenda também, do
  //    Vasco da época dele"*. A carta JÁ era o Vasco de 1997 — a época certa, a do
  //    Brasileirão com 29 gols e o prêmio de melhor do campeonato. Então só a
  //    categoria mudou (craque → lenda) e o nível subiu.
  //    🃏 O `folk` FICA: a faixa larga (84-93) é a alma da carta do Animal — dia de
  //    decidir sozinho e dia de ser expulso. Fechar essa faixa seria tirar o que ele é.
  { name: "Edmundo", club: "Vasco", year: 1997, fame: 5, lo: 90, hi: 97, folk: true },
  { name: "Evair", club: "Palmeiras", year: 1993, fame: 4, lo: 83, hi: 89 },
  { name: "Amoroso", club: "Guarani", year: 1994, fame: 4, lo: 77, hi: 83 },
  { name: "Müller", club: "São Paulo", year: 1991, fame: 4, lo: 78, hi: 83 },
  { name: "Serginho Chulapa", club: "São Paulo", year: 1982, fame: 4, lo: 77, hi: 83 },
  { name: "Fred", club: "Fluminense", year: 2012, fame: 4, lo: 83, hi: 89 },
  { name: "Washington Coração Valente", club: "Atlético-PR", year: 2004, fame: 4, lo: 76, hi: 84 },
  { name: "Casagrande", club: "Corinthians", year: 1982, fame: 4, lo: 77, hi: 84 },
  { name: "Túlio Maravilha", club: "Botafogo", year: 1995, fame: 4, lo: 81, hi: 87, folk: true },
  { name: "Viola", club: "Corinthians", year: 1990, fame: 3, lo: 63, hi: 75, folk: true },
  { name: "Obina", club: "Flamengo", year: 2005, fame: 3, lo: 62, hi: 74, folk: true },
  { name: "Loco Abreu", club: "Botafogo", year: 2010, fame: 3, lo: 62, hi: 74, folk: true },
  { name: "Dadá Maravilha", club: "Atlético-MG", year: 1971, fame: 4, lo: 75, hi: 85, folk: true },
  { name: "Dodô", club: "São Paulo", year: 1997, fame: 3, lo: 63, hi: 75 },
  { name: "Kléber Gladiador", club: "Palmeiras", year: 2010, fame: 3, lo: 62, hi: 74 },
  { name: "Zizinho", club: "Flamengo", year: 1943, fame: 5, lo: 92, hi: 97 },
  { name: "Leônidas da Silva", club: "Flamengo", year: 1938, fame: 5, lo: 92, hi: 97 },
  { name: "Vavá", club: "Vasco", year: 1958, fame: 4, lo: 83, hi: 90 },
  { name: "Roberto Dinamite", club: "Vasco", year: 1980, fame: 5, lo: 91, hi: 97 },
  { name: "Nunes", club: "Flamengo", year: 1981, fame: 4, lo: 78, hi: 85 },
  { name: "Renato Gaúcho", club: "Grêmio", year: 1983, fame: 5, lo: 91, hi: 97, folk: true },
  { name: "Hulk", club: "Atlético-MG", year: 2021, fame: 4, lo: 81, hi: 88 },
  { name: "Luís Fabiano", club: "São Paulo", year: 2003, fame: 4, lo: 83, hi: 89 },
  { name: "Grafite", club: "São Paulo", year: 2005, fame: 4, lo: 77, hi: 83 },
  { name: "Gabigol", club: "Flamengo", year: 2019, fame: 4, lo: 83, hi: 89 },
  { name: "Pedro", club: "Flamengo", year: 2022, fame: 4, lo: 77, hi: 83, bio: "O pivô clássico de futsal no campo. Domínio, giro rápido e faro de gol no Flamengo." },
  { name: "Guerrero", club: "Corinthians", year: 2013, fame: 4, lo: 78, hi: 83 },
  { name: "Germán Cano", club: "Fluminense", year: 2022, fame: 4, lo: 77, hi: 83 },
  { name: "Asprilla", club: "Palmeiras", year: 2000, fame: 3, lo: 64, hi: 76 },
  { name: "Barcos", club: "Palmeiras", year: 2012, fame: 3, lo: 65, hi: 77 },
  { name: "Miguel Borja", club: "Palmeiras", year: 2017, fame: 3, lo: 64, hi: 76 },
  { name: "Diego Tardelli", club: "Atlético-MG", year: 2014, fame: 4, lo: 78, hi: 86 },
  { name: "Emerson Sheik", club: "Corinthians", year: 2012, fame: 4, lo: 75, hi: 85 },
  { name: "Deyverson", club: "Palmeiras", year: 2021, fame: 3, lo: 62, hi: 74, folk: true },
  { name: "Ricardo Oliveira", club: "Santos", year: 2015, fame: 4, lo: 79, hi: 86 },
  { name: "Flávio Caça-Rato", club: "Santa Cruz", year: 2013, fame: 3, lo: 62, hi: 74, folk: true },
  { name: "Kerlon Foquinha", club: "Cruzeiro", year: 2007, fame: 1, lo: 55, hi: 71, folk: true },
  { name: "Deivid", club: "Flamengo", year: 2012, fame: 1, lo: 53, hi: 69, folk: true },
  { name: "Souza Caveirão", club: "Flamengo", year: 2007, fame: 1, lo: 52, hi: 68, folk: true },
  { name: "Val Baiano", club: "Flamengo", year: 2010, fame: 1, lo: 50, hi: 66, folk: true },
  { name: "Bruno Henrique", club: "Flamengo", year: 2019, fame: 4, lo: 84, hi: 89 },
  { name: "Everton Cebolinha", club: "Grêmio", year: 2019, fame: 4, lo: 77, hi: 83 },
  { name: "Dudu", club: "Palmeiras", year: 2018, fame: 4, lo: 76, hi: 84 },
  { name: "Rony", club: "Palmeiras", year: 2021, fame: 3, lo: 65, hi: 77 },
  { name: "Keno", club: "Atlético-MG", year: 2021, fame: 3, lo: 65, hi: 77 },
  { name: "Vinicius Jr", club: "Flamengo", year: 2018, fame: 3, lo: 75, hi: 83, promessa: true },
  { name: "Rodrygo", club: "Santos", year: 2018, fame: 3, lo: 73, hi: 81, promessa: true },
  { name: "Gabriel Jesus", club: "Palmeiras", year: 2016, fame: 4, lo: 83, hi: 89 },
  { name: "Richarlison Pombo", club: "Fluminense", year: 2016, fame: 3, lo: 75, hi: 83, promessa: true },
  { name: "Endrick", club: "Palmeiras", year: 2023, fame: 3, lo: 72, hi: 81, promessa: true },
  { name: "Antony", club: "São Paulo", year: 2020, fame: 2, lo: 71, hi: 81, promessa: true },
  { name: "Vitor Roque", club: "Athletico-PR", year: 2023, fame: 3, lo: 74, hi: 84, promessa: true },
  { name: "Yuri Alberto", club: "Corinthians", year: 2023, fame: 3, lo: 64, hi: 76 },
  { name: "Alecsandro", club: "Atlético-MG", year: 2013, fame: 3, lo: 66, hi: 77, folk: true },
  { name: "Marta", club: "Santos", year: 2009, fame: 5, lo: 91, hi: 96 },
  { name: "Hernane Brocador", club: "Flamengo", year: 2013, fame: 3, lo: 63, hi: 75, folk: true },
  { name: "Jorge Henrique", club: "Corinthians", year: 2011, fame: 3, lo: 64, hi: 76, folk: true },
  { name: "Ribamar", club: "Botafogo", year: 2016, fame: 1, lo: 50, hi: 66, folk: true },
  { name: "Chay", club: "Botafogo", year: 2021, fame: 1, lo: 48, hi: 64, folk: true },
  { name: "Lincoln", club: "Flamengo", year: 2019, fame: 1, lo: 48, hi: 64, folk: true, bio: "O ex-Flamengo da chance perdida na final contra o Liverpool. Piso baixo, emoção alta no leilão." },
  { name: "Negueba", club: "Flamengo", year: 2012, fame: 1, lo: 50, hi: 66, folk: true },
  // 🔁 29/09: o Michael saiu daqui e foi pro AL-HILAL (baralho Mundo, Lote 39) — pedido do Diego
  { name: "Estêvão", club: "Palmeiras", year: 2024, fame: 4, lo: 76, hi: 85, promessa: true },
  { name: "Tevez", club: "Corinthians", year: 2005, fame: 4, lo: 83, hi: 89 },
  { name: "Depay", club: "Corinthians", year: 2024, fame: 4, lo: 76, hi: 84 },
  { name: "Jô", club: "Corinthians", year: 2017, fame: 4, lo: 79, hi: 86, folk: true },
  { name: "Dimba", club: "Goiás", year: 2003, fame: 3, lo: 62, hi: 74, folk: true },
  { name: "Josiel", club: "Paraná", year: 2007, fame: 3, lo: 62, hi: 74, folk: true },
  { name: "Dinei", club: "Corinthians", year: 1999, fame: 3, lo: 62, hi: 74, folk: true },
  { name: "Suárez", club: "Grêmio", year: 2023, fame: 4, lo: 77, hi: 84 },
  { name: "Igor Thiago", club: "Cruzeiro", year: 2021, fame: 3, lo: 67, hi: 77 },
  { name: "Yago Pikachu", club: "Fortaleza", year: 2021, fame: 3, lo: 64, hi: 76, folk: true },
  { name: "Zagallo", club: "Botafogo", year: 1962, fame: 5, lo: 91, hi: 96 },
  { name: "Igor Catatau", club: "Vasco", year: 2020, fame: 1, lo: 50, hi: 66, folk: true },
  { name: "Dener", club: "Vasco", year: 1994, fame: 4, lo: 82, hi: 90 },
  { name: "Aloísio Boi Bandido", club: "São Paulo", year: 2013, fame: 3, lo: 64, hi: 76, folk: true },
  { name: "Aloísio Chulapa", club: "São Paulo", year: 2005, fame: 3, lo: 64, hi: 76, folk: true },
  { name: "Walter Gordinho", club: "Goiás", year: 2012, fame: 1, lo: 53, hi: 69, folk: true },
  { name: "Jobson", club: "Botafogo", year: 2009, fame: 1, lo: 53, hi: 69, folk: true },
  { name: "Zé Love", club: "Santos", year: 2010, fame: 1, lo: 51, hi: 67, folk: true },
  { name: "Luiz Henrique", club: "Botafogo", year: 2024, fame: 3, lo: 75, hi: 83, promessa: true },
  { name: "André Balada", club: "Santos", year: 2010, fame: 3, lo: 73, hi: 82, folk: true },
  { name: "Henrique Dourado", club: "Fluminense", year: 2017, fame: 3, lo: 72, hi: 80, folk: true },
  { name: "Jael Cruel", club: "Grêmio", year: 2017, fame: 1, lo: 53, hi: 69, folk: true },
  { name: "Bill", club: "Ceará", year: 2016, fame: 1, lo: 51, hi: 67, folk: true },
  { name: "Sassá", club: "Botafogo", year: 2016, fame: 1, lo: 53, hi: 69, folk: true },
  { name: "Sávio", club: "Flamengo", year: 1997, fame: 4, lo: 80, hi: 87 },
  { name: "Vágner Love", club: "Palmeiras", year: 2004, fame: 4, lo: 79, hi: 86 },
  { name: "França", club: "São Paulo", year: 2000, fame: 4, lo: 82, hi: 88 },
  { name: "Rayan Oi, Boa Noite", club: "Vasco", year: 2025, fame: 3, lo: 76, hi: 84, promessa: true },
  { name: "Jardel", club: "Grêmio", year: 1996, fame: 4, lo: 83, hi: 89, bio: "Máquina de cabeçada e gol — goleador absurdo no Grêmio e depois no Porto." },
  { name: "Dagoberto", club: "São Paulo", year: 2008, fame: 3, lo: 65, hi: 77 },
  { name: "Nilmar", club: "Internacional", year: 2008, fame: 3, lo: 68, hi: 79 },
  { name: "Borges", club: "Santos", year: 2011, fame: 3, lo: 65, hi: 77 },
  { name: "Leandro Damião", club: "Internacional", year: 2011, fame: 3, lo: 68, hi: 80 },
  { name: "Savinho", club: "Atlético-MG", year: 2022, fame: 3, lo: 74, hi: 84, promessa: true, bio: "Ponta driblador do Galo que explodiu e foi brilhar no Manchester City — promessa cumprida." },
  { name: "Bernard", club: "Atlético-MG", year: 2013, fame: 3, lo: 67, hi: 77 },
  { name: "Rafael Sóbis", club: "Internacional", year: 2006, fame: 3, lo: 65, hi: 77 },
  { name: "Luan", club: "Grêmio", year: 2017, fame: 4, lo: 83, hi: 89, bio: "Craque do tri da Libertadores do Grêmio em 2017 — meia-atacante decisivo, eleito o melhor da América." },
  { name: "Romarinho (filho do Romário)", club: "América-RJ", year: 2024, fame: 1, lo: 48, hi: 64, folk: true, bio: "Filho do Baixinho — carregou um sobrenome gigante, mas a carreira foi de perna curta. Folclore puro." },
  { name: "Soteldo", club: "Santos", year: 2019, fame: 3, lo: 65, hi: 77 },
  { name: "Adriano Michael Jackson", club: "Palmeiras", year: 2011, fame: 1, lo: 50, hi: 66, folk: true, bio: "O nome de batismo já é show à parte — atacante profissional no Palmeiras, puro folclore de arquibancada." },
  { name: "John Kennedy", club: "Fluminense", year: 2023, fame: 3, lo: 63, hi: 75, bio: "Fez o gol do título da Libertadores 2023 na prorrogação contra o Boca — e foi expulso comemorando. Atacante de força e faro de gol." },
  { name: "Jean Chera", club: "Santos", year: 2008, fame: 1, lo: 50, hi: 66, bio: "A maior promessa da Vila que o país inteiro esperava — virou a lenda do 'e se…'." },
  { name: "M. Biancucchi (primo do Messi)", club: "Vitória", year: 2013, fame: 1, lo: 53, hi: 69, folk: true, bio: "Primo do Messi que fez fama por conta própria no Nordeste — resenha garantida." },
  { name: "Paulo Nunes", club: "Grêmio", year: 1996, fame: 4, lo: 79, hi: 86 },
  { name: "Marcelo Moreno", club: "Cruzeiro", year: 2014, fame: 3, lo: 65, hi: 77 },
  { name: "Anelka", club: "Atlético-MG (quase)", year: 2014, fame: 4, lo: 77, hi: 87, folk: true, bio: "O craque francês que QUASE vestiu o manto do Galo em 2014 — o reforço bombástico que só existiu na imaginação (e no sonho) da torcida." },
  { name: "Igor Jesus", club: "Botafogo", year: 2024, fame: 3, lo: 67, hi: 77, bio: "Centroavante que explodiu no Botafogo campeão da Libertadores em 2024 e ganhou a Seleção — força e faro de gol." },
  { name: "Amarildo", club: "Botafogo", year: 1962, fame: 4, lo: 79, hi: 86, bio: "O 'Possesso' que entrou no lugar de Pelé e decidiu a Copa de 62 — ídolo do Botafogo." },
  { name: "Calleri", club: "São Paulo", year: 2024, fame: 4, lo: 76, hi: 85, bio: "Centroavante argentino raçudo, ídolo e artilheiro do São Paulo — briga cada bola." },
  { name: "Wellington Paulista", club: "Fortaleza", year: 2019, fame: 3, lo: 64, hi: 75, folk: true, bio: "Centroavante andarilho que rodou o Brasil inteiro — o eterno 'salvador' de cada temporada." },
  { name: "Fábio Júnior", club: "Cruzeiro", year: 1999, fame: 3, lo: 63, hi: 75, folk: true, bio: "Veloz e goleador no Cruzeiro, mas eternizado como o rei de perder gol feito na Roma — 'errou que nem Fábio Júnior'." },
  { name: "Carlinhos Bala", club: "Sport", year: 2008, fame: 1, lo: 53, hi: 69, folk: true, bio: "Baixinho elétrico e ídolo da torcida pernambucana — puro folclore com a camisa do Sport." },
  { name: "Euller (Filho do Vento)", club: "Vasco", year: 1998, fame: 3, lo: 68, hi: 79, bio: "O 'Filho do Vento' — velocidade fulminante pela ponta, ídolo do Vasco campeão da Libertadores de 98." },
  { name: "Coutinho", club: "Santos", year: 1962, fame: 5, lo: 91, hi: 97, bio: "O parceiro mortal do Pelé no Santos — a dupla que decidia tudo. Faro de gol e tabelinha lendária." },
  { name: "Edílson", club: "Corinthians", year: 1998, fame: 4, lo: 79, hi: 86 },
  { name: "Fernandão", club: "Internacional", year: 2006, fame: 4, lo: 83, hi: 89, bio: "Capitão e ídolo eterno do Inter campeão da Libertadores e do Mundo em 2006 — artilheiro decisivo e líder nato." },
  { name: "Pepe", club: "Santos", year: 1962, fame: 5, lo: 91, hi: 97, bio: "O 'Canhão' do Santos de Pelé — chute violento de perna esquerda e um dos maiores artilheiros da história do clube." },
  { name: "Flaco López", club: "Palmeiras", year: 2025, fame: 3, lo: 68, hi: 79, bio: "O Flaco — centroavante argentino que virou artilheiro e xodó do Palmeiras, gol de todo jeito." },
  { name: "Vegetti", club: "Vasco", year: 2023, fame: 3, lo: 65, hi: 77, bio: "O 'Pirata' — centroavante argentino artilheiro e xodó do Vasco, faro de gol na área e comemoração que virou marca." },
  { name: "Alex Mineiro", club: "Athletico-PR", year: 2002, fame: 3, lo: 65, hi: 77, bio: "Artilheiro decisivo do Athletico no início dos anos 2000 — também brilhou em Palmeiras e Grêmio e vestiu a Seleção." },
  { name: "Víctor Aristizábal", club: "Santos", year: 1999, fame: 3, lo: 68, hi: 79, bio: "Goleador colombiano ídolo do Santos — faro de gol matador que marcou época na Vila Belmiro." },
  { name: "Roger Guedes", club: "Corinthians", year: 2022, fame: 3, lo: 67, hi: 77, bio: "Atacante de finalização caprichada e faltas venenosas, ídolo e artilheiro do Corinthians — voltou da China pra brilhar em Itaquera." },
  { name: "Thiago Galhardo", club: "Internacional", year: 2020, fame: 3, lo: 67, hi: 77, bio: "Meia-atacante de faro raro — vice-artilheiro do Brasileirão de 2020 pelo Inter, gol de todo tipo numa temporada mágica." },
  { name: "Mauro Shampoo", club: "Íbis", year: 1980, fame: 1, lo: 47, hi: 63, folk: true, bio: "Centroavante-cabeleireiro do Íbis, o time mais fraco do mundo — símbolo máximo do futebol folclórico. O pior nível do jogo, com muito orgulho." },
  { name: "Carlos Kaiser", club: "Bangu", year: 1986, fame: 1, lo: 47, hi: 63, folk: true, bio: "O maior farsante da história do futebol — passou a carreira inteira fingindo ser jogador sem nunca entrar em campo de verdade. No Bangu, arrumou briga com a torcida só pra ser expulso e não precisar jogar — e ainda ganhou renovação de contrato." },
  { name: "Wellington Rato", club: "São Paulo", year: 2023, fame: 3, lo: 64, hi: 76, bio: "Ponta esperto de último passe e chute de fora — brilhou no Atlético-GO e virou peça criativa do São Paulo." },
  { name: "Robinho Jr", club: "Santos", year: 2024, fame: 1, lo: 63, hi: 77, promessa: true, bio: "Cria da Vila e filho de Robinho — joia canhota que surgiu na base santista carregando um sobrenome de peso." },
  { name: "Nonato", club: "Fluminense", year: 2022, fame: 3, lo: 63, hi: 75, bio: "Meia de chegada à área e faro de gol — motor ofensivo do meio-campo tricolor." },
  { name: "Sérgio Alves", club: "Ceará", year: 1993, fame: 3, lo: 63, hi: 75, folk: true, bio: "O 'Furacão' — artilheiro histórico e maior ídolo goleador do Ceará, terror das defesas nordestinas." },
  { name: "Magno Alves", club: "Ceará", year: 2010, fame: 3, lo: 64, hi: 76, bio: "O 'Magrão' — faro de gol e longevidade absurda: artilheiro do Brasileirão de 2002 e ídolo eterno do Ceará, onde escreveu história." },
  { name: "Tiquinho Soares", club: "Botafogo", year: 2023, fame: 3, lo: 65, hi: 77, bio: "Centroavante matador — vice-artilheiro do Brasileirão de 2023 puxando o ataque do Botafogo." },
  { name: "Muñoz", club: "Palmeiras", year: 2003, fame: 3, lo: 63, hi: 75, bio: "Centroavante colombiano de Medellín — goleador xodó da torcida do Palmeiras, artilheiro na campanha do título da Série B de 2003." }
]

// 🆕 cartas novas (baralho BR) — pedidas pelo Diego: reais e folclóricos do futebol nacional.
const NOVOS_BR_GOL: C[] = [
  { name: "Ivan", club: "Ponte Preta", year: 2020, fame: 3, lo: 64, hi: 76, bio: "Goleiro revelado na Ponte Preta — grandes atuações que renderam a seleção olímpica antes de ir pro Corinthians." },
  { name: "Getúlio Vargas", club: "Flamengo", year: 2005, fame: 1, lo: 55, hi: 71, folk: true, bio: "Goleiro folclórico revelado no Flamengo — dividia o nome com o presidente e defendeu o gol rubro-negro nos anos 2000." },
  { name: "Gideão", club: "Náutico", year: 2011, fame: 1, lo: 55, hi: 71 },
  { name: "Saulo", club: "Sport", year: 2022, fame: 1, lo: 58, hi: 74, bio: "Goleiro que defendeu o gol do Sport na reta final da Série B de 2022 — passagem sólida pela Ilha do Retiro." },
  { name: "Matheus Donelli", club: "Corinthians", year: 2023, fame: 3, lo: 64, hi: 76, bio: "Goleiro da base do Corinthians que ganhou espaço entre os profissionais — bons reflexos no gol alvinegro." },
  { name: "Brazão", club: "Santos", year: 2025, fame: 3, lo: 70, hi: 78, bio: "Goleirão do Santos — assumiu o gol na volta à elite e virou um dos melhores do país, líder em defesas em 2025." },
  { name: "Diego", club: "Flamengo", year: 2009, fame: 1, lo: 57, hi: 73, bio: "Goleiro do Flamengo no fim dos anos 2000, antes da era dos grandes títulos." },
  { name: "Martín Silva", club: "Vasco", year: 2015, fame: 3, lo: 70, hi: 78, bio: "Goleirão uruguaio do Vasco — paredão querido em São Januário e titular da Celeste." },
  { name: 'Júlio César', club: 'Corinthians', year: 2010, fame: 1, lo: 50, hi: 66, bio: 'Goleiro titular do Corinthians em 2010-11, antes do Cássio chegar. (Não confundir com o Júlio César da Seleção!)' },
  { name: 'Renan Ribeiro', club: 'Atlético-MG', year: 2012, fame: 1, lo: 52, hi: 68, bio: 'Paredão suplente do Atlético-MG antes de rodar Portugal — reflexo e frieza no pênalti.' },
  { name: 'Sílvio Luiz', club: 'São Caetano', year: 2002, fame: 3, lo: 63, hi: 75, bio: 'Paredão do São Caetano na campanha do vice da Libertadores de 2002 — pegador de pênalti e voz de comando na área.' },
  { name: 'Edinho', club: 'Santos', year: 1994, fame: 3, lo: 62, hi: 74, folk: true, bio: 'Goleiro do Santos nos anos 90 e filho do Pelé — carregou o sobrenome mais pesado do futebol debaixo das traves e ainda assim foi titular do Peixe.' },
  { name: "Bosco", club: "Sport", year: 2000, fame: 3, lo: 64, hi: 76, bio: "Goleiro pernambucano ídolo do Sport — pegador de pênalti que brilhou na Ilha do Retiro e chegou à Seleção em 2000." },
  { name: "Max Walef", club: "Fortaleza", year: 2022, fame: 1, lo: 55, hi: 71, bio: "Goleiro piauiense revelado no Fortaleza — reflexos e regularidade no gol do Leão do Pici." },
  { name: "Milagres", club: "América-MG", year: 1997, fame: 1, lo: 55, hi: 71, folk: true, bio: "Goleiro folclórico recordista de jogos do América-MG — mais de 370 partidas defendendo o Coelho, uma vida inteira debaixo das traves." },
]
const NOVOS_BR_LAT: C[] = [
  { name: "Samuel Xavier", club: "Fluminense", year: 2022, fame: 3, lo: 65, hi: 77, bio: "Lateral-direito rodado e incansável — bom apoio e entrega, titular no Fluminense e por clubes do Nordeste." },
  { name: "Anderson Pico", club: "Grêmio", year: 2008, fame: 1, lo: 56, hi: 72 },
  { name: "Victor Ferraz", club: "Santos", year: 2016, fame: 3, lo: 67, hi: 79 },
  { name: "Zeca", club: "Santos", year: 2016, fame: 3, lo: 65, hi: 77 },
  { name: "Gustavo Nery", club: "São Paulo", year: 2004, fame: 3, lo: 69, hi: 78, bio: "Lateral-esquerdo canhoto de bom cruzamento — passou pela Seleção na Copa de 2002." },
  { name: "Carlinhos", club: "Fluminense", year: 2014, fame: 3, lo: 65, hi: 77 },
  { name: "Ilsinho", club: "São Paulo", year: 2006, fame: 3, lo: 74, hi: 82, bio: "Lateral/ponta-direita driblador do São Paulo — velocidade e dribles curtos." },
  { name: "Yoshimar Yotún", club: "Vasco", year: 2013, fame: 1, lo: 56, hi: 72, bio: "Lateral-esquerdo peruano de bom pé — passagem pelo Vasco antes de rodar o mundo." },
  { name: 'China', club: 'Flamengo', year: 2004, fame: 1, lo: 48, hi: 64, bio: 'Lateral raçudo do Flamengo — marcação e disposição pela faixa.' },
  { name: 'Jorge', club: 'Flamengo', year: 2016, fame: 3, lo: 74, hi: 82, bio: 'Lateral-esquerdo joia do Flamengo, arrancada e cruzamento — foi cedo pro Mônaco.' },
  { name: 'Sérginho', club: 'São Caetano', year: 2004, fame: 3, lo: 66, hi: 78, bio: 'Guerreiro do timaço do São Caetano dos anos 2000 — eternizado no coração do Azulão.' },
  { name: 'Triguinho', club: 'São Caetano', year: 2004, fame: 3, lo: 62, hi: 74, bio: 'De segurança a lateral-esquerdo campeão: passou por Figueirense, São Caetano e até a Bélgica. Raça pura na faixa.' },
  { name: 'Fabrício', club: 'Internacional', year: 2015, fame: 1, lo: 48, hi: 64, folk: true, bio: 'Eternizado em 2015: perdeu a cabeça, mostrou o dedo pra torcida do Inter, foi expulso, arrancou a camisa e jurou nunca mais jogar. 🖕' },
  { name: 'Eduardo Ratinho', club: 'Corinthians', year: 2005, fame: 3, lo: 62, hi: 74, bio: 'Lateral-direito veloz e driblador, com boa bola parada — a revelação do Corinthians em 2005; ainda passou por CSKA Moscou, Toulouse e Fluminense antes de parar cedo.' },
  { name: "Rodrigo Alvim", club: "Grêmio", year: 2005, fame: 1, lo: 57, hi: 73, bio: "Lateral-esquerdo revelado no Grêmio nos anos 2000 — apoio pela faixa antes de rodar por Portugal e Alemanha." },
  { name: "Brítez", club: "Fortaleza", year: 2023, fame: 3, lo: 67, hi: 79, bio: "Lateral-direito argentino xerife do Fortaleza — peça-chave da era Vojvoda, raça e marcação pela direita do Leão." },
]
const NOVOS_BR_MEI: C[] = [
  { name: "Zizão", club: "Corinthians", year: 2013, fame: 1, lo: 54, hi: 70, folk: true, bio: "Meia chinês (Chen Zhizhao), o primeiro asiático do Corinthians — chegou como aposta de marketing e virou campeão paulista de 2013. Saudade eterna do churrasco brasileiro." },
  { name: "Sandro Goiano", club: "Grêmio", year: 2005, fame: 3, lo: 65, hi: 77, folk: true, bio: "Volante e capitão ídolo do Grêmio — herói da Batalha dos Aflitos e do título da Série B de 2005, raça e liderança no meio-campo." },
  { name: "Preto Casagrande", club: "Santos", year: 2004, fame: 3, lo: 65, hi: 77, bio: "Volante raçudo campeão brasileiro de 2004 com o Santos — bi-nordestino pelo Vitória e Bola de Prata, marcação e liderança no meio." },
  { name: "Pochettino", club: "Fortaleza", year: 2024, fame: 3, lo: 65, hi: 77, bio: "Meia argentino motor do Fortaleza — chegada ao ataque, gols e assistências que fizeram dele um dos cérebros do Leão." },
  { name: "Feijão", club: "Bahia", year: 2013, fame: 1, lo: 55, hi: 71, folk: true, bio: "Volante revelado no Bahia — marcou o milésimo gol do Esquadrão em Brasileirões, entrando pra história tricolor." },
  { name: "Felipe Cabeleira", club: "Náutico", year: 2022, fame: 1, lo: 54, hi: 70, folk: true, bio: "Meia ofensivo pernambucano do Náutico — a cabeleira é marca registrada; drible e chegada pelo meio nos Aflitos." },
  { name: "Dudu Cearense", club: "Vitória", year: 2004, fame: 3, lo: 64, hi: 76, bio: "Volante cearense de marcação e fôlego — revelado no Vitória e campeão da Copa América 2004 antes de brilhar no CSKA." },
  { name: "Bismarck", club: "Vasco", year: 1989, fame: 3, lo: 71, hi: 80, bio: "Meia-artista do Vasco e depois ídolo eterno no Japão (Kashima) — passe fino e gols de placa." },
  { name: "René Júnior", club: "Bahia", year: 2017, fame: 3, lo: 63, hi: 75, bio: "Volante forte do Nordeste — pegada e chegada ao ataque pelo Bahia." },
  { name: "Cauly", club: "Bahia", year: 2023, fame: 3, lo: 65, hi: 77, bio: "Meia criativo do Bahia — passes de fantasia e gols que reacenderam o Esquadrão." },
  { name: "Morais", club: "Vasco", year: 2006, fame: 3, lo: 64, hi: 76 },
  { name: "Renato", club: "Santos", year: 2002, fame: 3, lo: 73, hi: 82, bio: "Volante de boa saída de bola e capitão de raça — meio-campo sólido no Brasil e na Europa." },
  { name: "Arouca", club: "Santos", year: 2012, fame: 3, lo: 73, hi: 81, bio: "Volante marcador do Santos de Neymar — pegada firme e primeiro passe simples." },
  { name: "Lúcio Flávio", club: "Botafogo", year: 2008, fame: 3, lo: 71, hi: 80, bio: "Meia canhoto de falta perigosa — maestro do Botafogo no fim dos anos 2000." },
  { name: "Nicolás Lodeiro", club: "Botafogo", year: 2013, fame: 3, lo: 74, hi: 82, bio: "Meia-atacante uruguaio criativo — passes e bolas paradas decisivas no Botafogo." },
  { name: "Jean Pyerre", club: "Grêmio", year: 2019, fame: 3, lo: 65, hi: 77, bio: "Meia de canhota abençoada do Grêmio — talento cru perseguido pelas lesões." },
  { name: "Maicosuel", club: "Botafogo", year: 2009, fame: 3, lo: 64, hi: 76 },
  { name: "Fellype Gabriel", club: "Botafogo", year: 2013, fame: 3, lo: 64, hi: 76, bio: "Meia de bom passe do Botafogo — equilíbrio e gols no time campeão carioca de 2013." },
  { name: "Bernardo", club: "Vasco", year: 2011, fame: 3, lo: 64, hi: 76 },
  { name: "Gustavo Blanco", club: "Atlético-MG", year: 2018, fame: 3, lo: 64, hi: 76 },
  { name: "Matías Defederico", club: "Corinthians", year: 2009, fame: 1, lo: 58, hi: 74, bio: "Meia argentino habilidoso que chegou com fama ao Corinthians." },
  { name: "Abedi Pelé", club: "Vasco", year: 2007, fame: 3, lo: 71, hi: 80 },
  { name: 'Lulinha', club: 'Corinthians', year: 2008, fame: 1, lo: 49, hi: 65, folk: true, bio: 'A joia mais badalada da base do Corinthians nos anos 2000.' },
  { name: 'Renato Cajá', club: 'Ponte Preta', year: 2012, fame: 3, lo: 73, hi: 82, folk: true, bio: 'Canhota refinada de passe — o auge cult foi comandando a Ponte Preta.' },
  { name: 'Camacho', club: 'Corinthians', year: 2017, fame: 1, lo: 52, hi: 68, bio: 'Volante de marcação e recomposição do Corinthians campeão de 2017.' },
  { name: 'Marlone', club: 'Corinthians', year: 2016, fame: 1, lo: 52, hi: 68, folk: true, bio: 'Meia do Corinthians dono de um golaço de bicicleta histórico.' },
  { name: 'Giovanni Augusto', club: 'Corinthians', year: 2016, fame: 1, lo: 53, hi: 69, bio: 'Meia de chegada à área — bom momento no Corinthians em 2016.' },
  { name: 'Rivaldinho', club: 'Mogi Mirim', year: 2015, fame: 1, lo: 49, hi: 65, folk: true, bio: 'O filho do Rivaldo — chegou a jogar ao lado do pai no Mogi Mirim.' },
  { name: 'Adjemar', club: 'São Caetano', year: 2002, fame: 3, lo: 62, hi: 74, bio: 'Meia habilidoso do timaço do São Caetano do Muricy — toque de bola nos anos dourados do Azulão.' },
  { name: 'Leandro Ávila', club: 'Botafogo', year: 1995, fame: 3, lo: 63, hi: 75, bio: 'Volante raçudo dos anos 90, passou pelos quatro grandes do Rio — peça do Botafogo campeão brasileiro de 1995.' },
  { name: 'Vinícius Pacheco', club: 'Paraná', year: 2007, fame: 1, lo: 48, hi: 64, bio: 'Meia-atacante canhoto e habilidoso que rodou o Brasil — teve boa passagem pelo Paraná Clube no fim dos anos 2000.' },
  { name: 'Dátolo', club: 'Atlético-MG', year: 2014, fame: 3, lo: 64, hi: 76, bio: 'Meia-atacante argentino de bom pé e bola parada — peça de criação do Atlético-MG, também com passagens por Napoli e no futebol argentino.' },
  { name: 'Gilmar Fubá', club: 'Corinthians', year: 1999, fame: 3, lo: 64, hi: 76, bio: 'Volante de marcação e raça — ídolo do Corinthians campeão paulista de 1997 e do Mundial de 2000; também passou pelo Schalke, na Alemanha.' },
  { name: 'Élvis', club: 'Santo André', year: 2004, fame: 3, lo: 63, hi: 75, bio: 'Meia-maestro do Santo André — cérebro da campanha histórica que levou o clube do ABC ao título da Copa do Brasil de 2004.' },
  { name: 'Tchê Tchê', club: 'Palmeiras', year: 2016, fame: 3, lo: 63, hi: 75, bio: 'Volante/meia brasileiro de fôlego e boa saída de bola — peça do Palmeiras campeão brasileiro de 2016; também passou por São Paulo e Botafogo.' },
  { name: 'Douglas Barriga de Cadela', club: 'Corinthians', year: 2014, fame: 1, lo: 48, hi: 64, folk: true, bio: 'O meia que a Fiel judiava pela forma física — ganhou o apelido cruel e virou meme eterno da arquibancada.' },
  { name: 'Cléber Santana', club: 'Chapecoense', year: 2016, fame: 3, lo: 70, hi: 78, bio: 'A braçadeira da Chape de 2016. Meia de passe e liderança, subiu do Sport pro Santos, o São Paulo, o Flamengo e o Atlético de Madrid — e escolheu Chapecó pra ser capitão. Eterno.' },
]
const NOVOS_BR_ATA: C[] = [
  { name: "Marcelo Ramos", club: "Cruzeiro", year: 1997, fame: 3, lo: 72, hi: 82, bio: "O Matador — centroavante goleador e quinto maior artilheiro do Cruzeiro, campeão da Libertadores de 1997." },
  { name: "Kempes (Chape)", club: "Chapecoense", year: 2016, fame: 3, lo: 64, hi: 76, bio: "Ganhou o nome do Matador argentino e passou a vida rodando: Ceará, Criciúma, Portuguesa, Joinville e até o Japão. Achou casa no ataque da Chape de 2016. Eterno." },
  { name: "Bruno Rangel", club: "Chapecoense", year: 2016, fame: 3, lo: 71, hi: 80, bio: "O maior artilheiro da história da Chapecoense. Artilheiro da Série B de 2013 com 31 gols, largou o dinheiro do Catar pra voltar e dar alegria pro povo de Chapecó. Goleador eterno do Verdão do Oeste. 💚" },
  { name: "Biel", club: "Bahia", year: 2023, fame: 3, lo: 63, hi: 75, bio: "Ponta veloz revelado no Bahia — dribles e gols que renderam a ida ao Sporting de Portugal." },
  { name: "Pimpão", club: "Botafogo", year: 2016, fame: 3, lo: 63, hi: 75, bio: "Atacante rodado (Rodrigo Pimpão) — faro de gol e cabeceio, xodó folclórico no Botafogo e no Vasco." },
  { name: "Kieza", club: "Bahia", year: 2015, fame: 3, lo: 63, hi: 75, bio: "Centroavante artilheiro do Nordeste — goleador por Bahia, Botafogo e ABC." },
  { name: "Negreiros", club: "Flamengo", year: 2004, fame: 1, lo: 56, hi: 72 },
  { name: "Marinho", club: "Santos", year: 2020, fame: 4, lo: 79, hi: 86, bio: "Atacante driblador e artilheiro do Santos vice da Libertadores 2020 — melhor da América no ano." },
  { name: "Lucas Pratto", club: "São Paulo", year: 2017, fame: 3, lo: 70, hi: 78, bio: "\u0022El Oso\u0022 — centroavante argentino brigador e goleador do São Paulo." },
  { name: "Ángel Romero", club: "Corinthians", year: 2016, fame: 3, lo: 71, hi: 80, bio: "Atacante paraguaio de faro e chute forte — peça do Corinthians campeão." },
  { name: "Germán Herrera", club: "Corinthians", year: 2008, fame: 3, lo: 64, hi: 76 },
  { name: "Leandro Amaral", club: "Vasco", year: 2007, fame: 3, lo: 64, hi: 76 },
  { name: "Victor Simões", club: "Botafogo", year: 2009, fame: 3, lo: 64, hi: 76 },
  { name: "Yuri Mamute", club: "Grêmio", year: 2014, fame: 1, lo: 67, hi: 81, promessa: true, bio: "Promessa de gols da base do Grêmio que não deslanchou." },
  { name: "Maicon Bolt", club: "Fluminense", year: 2009, fame: 3, lo: 63, hi: 75, bio: "Ponta-relâmpago do Fluminense — dupla com Fred na arrancada de 2009 contra o rebaixamento; velocidade de Usain Bolt." },
  { name: "Rodrigão", club: "Santos", year: 2016, fame: 3, lo: 63, hi: 75 },
  { name: "Pipico", club: "Santa Cruz", year: 2019, fame: 1, lo: 56, hi: 72, folk: true, bio: "Matador folclórico do Santa Cruz — artilheiro querido em Pernambuco: vacilou, levou, o Pipico é matador!" },
  { name: "Pimentinha", club: "Sampaio Corrêa", year: 2013, fame: 1, lo: 57, hi: 73, folk: true, bio: "Ídolo folclórico do Sampaio Corrêa — artilheiro querido no Maranhão." },
  { name: "Wendell Lira", club: "Goianésia", year: 2015, fame: 1, lo: 57, hi: 73, folk: true, bio: "Autor do gol vencedor do Prêmio Puskás 2015 — voleio de bicicleta que rodou o mundo." },
  { name: "Scocco", club: "Internacional", year: 2013, fame: 3, lo: 70, hi: 78, bio: "Centroavante argentino de faro apurado — grande fase no Inter antes de brilhar no River." },
  { name: "Kazu Miura", club: "Santos", year: 1986, fame: 3, lo: 64, hi: 76, bio: "\u0022Rei Kazu\u0022 — aprendeu futebol no Brasil (Santos) e virou lenda eterna do futebol japonês." },
  { name: 'Léo Gamalho', club: 'Goiás', year: 2016, fame: 1, lo: 54, hi: 70, bio: 'Centroavante goleador e andarilho — o auge de gols foi com a camisa do Goiás.' },
  { name: 'Finazzi', club: 'América-SP', year: 2005, fame: 1, lo: 51, hi: 67, folk: true, bio: 'Atacante cult do América de Rio Preto — faro de gol e comemoração marcante.' },
  { name: 'Maxi Lopez', club: 'Vasco', year: 2017, fame: 1, lo: 53, hi: 69, folk: true, bio: 'Centroavante argentino do Vasco — mais famoso pela novela do que pelos gols.' },
  { name: 'Paulinho Bóia', club: 'São Paulo', year: 2021, fame: 1, lo: 50, hi: 66, folk: true, bio: 'Ponta cria do São Paulo de apelido folclórico — velocidade pelos lados.' },
  { name: 'Loide Augusto', club: 'Vasco', year: 2025, fame: 1, lo: 52, hi: 68, bio: 'Revelado como profissional no Vasco — atacante rápido, faro de gol e a molecagem da base cruzmaltina.' },
  { name: 'Lenny', club: 'Fluminense', year: 2007, fame: 1, lo: 48, hi: 64, bio: 'Atacante que vestiu a camisa do Fluminense — passou pelo profissional tricolor lutando por espaço no ataque.' },
  { name: 'Valdir Papel', club: 'Vasco', year: 2006, fame: 1, lo: 48, hi: 64, folk: true, bio: 'Andarilho de 30+ clubes; teve seus 15 minutos no Vasco em 2006 — expulso na final da Copa do Brasil e ainda levou bronca do Renato no vestiário.' },
  { name: 'Gonzalo Plata', club: 'Flamengo', year: 2024, fame: 3, lo: 63, hi: 75, bio: 'Ponta equatoriano de drible e velocidade — chegou ao Flamengo pra dar profundidade e ligar o jogo pelos lados.' },
  { name: 'Vitor Roque (Barcelona)', club: 'Barcelona', year: 2024, fame: 1, lo: 52, hi: 68, bio: 'O Matador que atravessou o oceano cedo demais: no Barcelona não engrenou e virou aviso sobre pressa — depois voltou pra reencontrar o faro de gol.' },
  { name: 'Rafael Moura (He-Man)', club: 'Atlético-MG', year: 2017, fame: 3, lo: 63, hi: 75, bio: 'Centroavante brasileiro apelidado de "He-Man" pelo físico avantajado — rodou por Grêmio, Fluminense e Atlético-MG, sempre com faro de gol e presença na área.' },
  { name: 'Romarinho (Corinthians)', club: 'Corinthians', year: 2012, fame: 3, lo: 63, hi: 75, bio: 'Atacante eternizado pelo gol do Corinthians contra o Chelsea no Mundial de 2012 — matador querido da Fiel, depois artilheiro no futebol árabe.' },
  { name: 'Creedence', club: 'Figueirense', year: 2005, fame: 1, lo: 49, hi: 65, folk: true, bio: 'Atacante que rodou o Brasil (Figueirense, Botafogo-SP, Brasiliense) e ganhou fama pelo nome: batizado Creedence Clearwater Couto, em homenagem à banda.' },
  { name: 'Gonçalo Paciência', club: 'Sport', year: 2025, fame: 3, lo: 71, hi: 80, bio: 'Centroavante português com passagens por Porto, Frankfurt e Schalke — chegou ao Sport em 2025 pra liderar o ataque do Leão da Ilha.' },
  { name: 'Alef Manga', club: 'Coritiba', year: 2022, fame: 3, lo: 65, hi: 77, bio: 'Ponta-atacante que foi artilheiro do Coritiba em 2022 (16 gols) — velocidade e faro de gol pelo Couto Pereira.' },
  { name: 'Wallace Pernambucano', club: 'Confiança', year: 2014, fame: 3, lo: 64, hi: 76, folk: true, bio: 'Goleador nordestino de raça — campeão sergipano de 2014 pelo Confiança, depois virou ídolo artilheiro por onde passou.' },
  { name: 'Mascote', club: 'Retrô', year: 2024, fame: 1, lo: 53, hi: 69, folk: true, bio: 'Atacante folclórico do Retrô — chegou a fazer 4 gols num só tempo na Série D; o apelido \u0022Mascote\u0022 caiu como uma luva.' },
  { name: "Neto Baiano", club: "Vitória", year: 2009, fame: 3, lo: 64, hi: 76, folk: true, bio: "O \u0022artilheiro das decisões\u0022 — maior goleador da história do Barradão pelo Vitória, matador de finais por todo o Nordeste." },
  { name: "Robgol", club: "Bahia", year: 2002, fame: 3, lo: 64, hi: 76, folk: true, bio: "Centroavante de faro raro — o apelido é trocadilho com \u0022Batigol\u0022. Artilheiro e campeão do Nordeste pelo Bahia, ídolo depois no Paysandu." },
  { name: "Rogério (Neymar do Nordeste)", club: "Ceará", year: 2020, fame: 3, lo: 64, hi: 76, folk: true, bio: "Apelidado de \u0022Neymar do Nordeste\u0022 pelo drible e velocidade — campeão da Copa do Nordeste de 2020 pelo Ceará, folclórico querido da região." },
  { name: "Machuca", club: "Fortaleza", year: 2024, fame: 3, lo: 65, hi: 77, bio: "Ponta argentino de drible e velocidade — chegou pra dar profundidade ao ataque do Fortaleza pelos lados." },
  { name: "Vagalume", club: "Maranhão", year: 2025, fame: 1, lo: 51, hi: 67, folk: true, bio: "Ponta folclórico do Maranhão, orgulho do Coroadinho — o apelido pegou na base e virou marca no futebol nordestino." },
]
const NOVOS_BR_ZAG: C[] = [
  { name: "Ronaldo Angelim", club: "Flamengo", year: 2009, fame: 3, lo: 71, hi: 80, bio: "Zagueiro cearense de raça — eternizado pelo gol do título brasileiro do Flamengo em 2009, no Maracanã lotado." },
  { name: "Ewerton Páscoa", club: "Sport", year: 2014, fame: 3, lo: 64, hi: 76, bio: "Zagueiro pernambucano peça-chave do Sport na conquista da Copa do Nordeste e do Pernambucano de 2014 — firmeza na Ilha do Retiro." },
  { name: "Rodrigo Arroz", club: "Flamengo", year: 2005, fame: 1, lo: 57, hi: 73, folk: true, bio: "Zagueiro folclórico revelado na base do Flamengo nos anos 2000 — o apelido \u0022Arroz\u0022 ninguém esquece." },
  { name: "Victor Ramos", club: "Vitória", year: 2013, fame: 3, lo: 64, hi: 76, bio: "Zagueiro de força do Vitória — muralha baiana marcante na defesa rubro-negra." },
  { name: "Gustavo Geladeira", club: "Flamengo", year: 2011, fame: 1, lo: 57, hi: 73, folk: true, bio: "Zagueirão \u0022Geladeira\u0022 do Flamengo — o apelido nasceu no vestiário rubro-negro, parrudo e folclórico, parceiro do Ronaldinho Gaúcho." },
  // ⚠️ 28/08: aqui existia uma 2ª carta do MESMO cara ('Erazo', Flamengo 2014,
  // nível 1). É a mesma pessoa do 'Frickson Erazo' em `L24_BR_ZAG` — dava pra
  // ele cair duas vezes no mesmo pregão. O Diego mandou tirar e deixar só uma;
  // ficou a de nome completo, que é a melhor (nível 2, bio da seleção).
  // 🔁 29/09 (Diego): Rafael Vaz sai do Flamengo 2016 → VASCO 2015, o auge dele (bicampeão carioca 2015/16). Mesma força.
  { name: 'Rafael Vaz', club: 'Vasco', year: 2015, fame: 1, lo: 52, hi: 68, bio: 'Zagueiro canhoto de boa saída e gol de bola parada — peça do Vasco campeão carioca de 2015.' },
  { name: 'Lucão', club: 'São Paulo', year: 2016, fame: 1, lo: 51, hi: 67, bio: 'Zagueiro da base do São Paulo, firme na marcação.' },
  { name: 'Bressan', club: 'Grêmio', year: 2014, fame: 1, lo: 50, hi: 66, folk: true, bio: 'Zagueiro folclórico do Grêmio — a torcida prendia a respiração a cada recuo.' },
]

// 🆕 leva 2 de cartas novas (baralho BR) — pedidas pelo Diego, ago/2026.
const NOVOS_BR2_GOL: C[] = [
  { name: "Lucas Arcanjo", club: "Vitória", year: 2022, fame: 3, lo: 64, hi: 76, bio: "Goleiro cria da base do Vitória — virou titular a partir de 2021 e é um dos xodós recentes do Barradão." },
]
const NOVOS_BR2_LAT: C[] = [
  { name: "Cuiabano", club: "Botafogo", year: 2024, fame: 3, lo: 71, hi: 79, bio: "Lateral-esquerdo raçudo do Botafogo campeão brasileiro e da Libertadores em 2024 — força física e chegada ao ataque." },
  { name: "Matheuzinho", club: "Vitória", year: 2023, fame: 3, lo: 65, hi: 77, bio: "Lateral-direito de apoio constante e cruzamento afiado — titular do Vitória na volta à elite." },
  { name: "Natanael", club: "Coritiba", year: 2021, fame: 3, lo: 67, hi: 79, bio: "Lateral-direito revelado no Coritiba — velocidade e cruzamento que renderam sondagem da Europa antes de ir pro Atlético-MG." },
]
const NOVOS_BR2_ZAG: C[] = [
  { name: "Félix Torres", club: "Corinthians", year: 2024, fame: 3, lo: 71, hi: 80, bio: "Zagueiro equatoriano forte no jogo aéreo e na saída de bola — veio do futebol mexicano (Santos Laguna) pra ser titular do Corinthians." },
  { name: "Gabriel Mercado", club: "Internacional", year: 2021, fame: 3, lo: 64, hi: 76, bio: "Zagueiro argentino experiente, ex-Sevilla e Seleção Albiceleste — liderança e postura na defesa do Inter." },
  { name: "Titi", club: "Bahia", year: 2013, fame: 3, lo: 68, hi: 78, bio: "Zagueiro raçudo que fez 5 temporadas pelo Bahia (2011-2015) — tricampeão baiano no período, liderança e bola aérea na zaga tricolor." },
  { name: "Jemerson", club: "Atlético-MG", year: 2015, fame: 3, lo: 66, hi: 78, bio: "Zagueiro forte e elegante na saída de bola — titular do Atlético-MG antes de brilhar no Monaco." },
  { name: "Rafael Tolói", club: "São Paulo", year: 2014, fame: 3, lo: 64, hi: 76, bio: "Zagueiro revelado no São Paulo — foi pra Itália e virou capitão histórico da Atalanta por 10 temporadas." },
]
const NOVOS_BR2_MEI: C[] = [
  { name: "Rodrigo Garro", club: "Corinthians", year: 2024, fame: 4, lo: 76, hi: 83, bio: "Meia argentino de drible e categoria — ídolo rápido do Corinthians, cobranças de falta e assistências de gala." },
  { name: "Breno Bidon", club: "Corinthians", year: 2024, fame: 1, lo: 64, hi: 78, promessa: true, bio: "Volante-joia da base do Corinthians — chegada de área, personalidade e a braçadeira que virou promessa da Seleção." },
  { name: "Arthur", club: "Grêmio", year: 2017, fame: 4, lo: 80, hi: 87, bio: "Meia-camisa 8 de toque fino e visão de jogo — o auge tricolor antes da badalada ida ao Barcelona." },
  { name: "Bitello", club: "Grêmio", year: 2023, fame: 3, lo: 65, hi: 77, bio: "Meia-atacante de drible e faro de gol — peça de criação do Grêmio antes de rodar a Rússia." },
  { name: "Juan Cazares", club: "Atlético-MG", year: 2016, fame: 3, lo: 64, hi: 76, bio: "Meia equatoriano de categoria e visão de jogo — cérebro criativo do Atlético-MG por vários anos." },
  { name: "Edu", club: "Corinthians", year: 1999, fame: 4, lo: 79, hi: 86, bio: "Meia-artista revelado no Corinthians, bicampeão brasileiro (98/99) e campeão do Mundial de 2000 — brilhou na Europa (Arsenal, Valencia) antes de voltar pra encantar o Brasil de novo em 2009." },
  { name: "Gabriel Bontempo", club: "Santos", year: 2025, fame: 1, lo: 63, hi: 77, promessa: true, bio: "Meia-joia da base do Santos — visão de jogo e talento que já rendem comparações e moral de futuro camisa 10." },
  { name: "Lucas Crispim", club: "Fortaleza", year: 2023, fame: 3, lo: 65, hi: 77, bio: "Meia-atacante de passe certo e faro de assistência — peça-chave do Fortaleza nos anos de ouro no Nordeste." },
  { name: "Lucho González", club: "Athletico-PR", year: 2019, fame: 3, lo: 74, hi: 82, bio: "\u0022El Comandante\u0022 — meia argentino que chegou veterano (já tinha passado pelo Porto) e virou lenda do Athletico Paranaense, bicampeão da Sul-Americana (2018 e 2021)." },
]
const NOVOS_BR3_LAT: C[] = [
  { name: "Roger Machado", club: "Grêmio", year: 1996, fame: 3, lo: 69, hi: 79, bio: "Lateral-esquerdo raçudo dos anos 90 — 10 anos de Grêmio e 6 títulos (Libertadores 95, Brasileirão 96, 3 Copas do Brasil), hoje um dos maiores ídolos tricolores. Antes de virar treinador, foi decisivo em campo." },
  { name: "Mariano", club: "Fluminense", year: 2010, fame: 3, lo: 73, hi: 82, bio: "Lateral-direito que virou um dos melhores do país sob o Muricy — peça-chave do título brasileiro do Fluminense em 2010, antes de rodar a Europa e voltar multicampeão pelo Atlético-MG." },
  { name: "Cédric Soares", club: "São Paulo", year: 2025, fame: 1, lo: 52, hi: 68, bio: "Lateral-direito português, campeão da Eurocopa 2016 e ex-Arsenal — chegou de grife pro São Paulo." },
]
const NOVOS_BR3_ZAG: C[] = [
  { name: "Alexander Barboza", club: "Botafogo", year: 2024, fame: 3, lo: 71, hi: 80, bio: "Zagueirão argentino, muralha do Botafogo campeão da Libertadores e do Brasileiro em 2024 — na seleção da Libertadores e do Brasileirão daquele ano." },
]
const NOVOS_BR3_MEI: C[] = [
  { name: "Newton", club: "Botafogo", year: 2024, fame: 3, lo: 64, hi: 76, bio: "Volante de marcação do elenco do Botafogo campeão da Libertadores de 2024 — força no meio-campo e pouca visibilidade fora do Rio." },
  { name: "Marcelino Moreno", club: "Coritiba", year: 2023, fame: 3, lo: 64, hi: 76, bio: "Meia-camisa 10 argentino do Coritiba — categoria e passe que chamaram a atenção de times grandes do Brasil." },
  { name: "Allan Delon", club: "Vitória", year: 2002, fame: 3, lo: 64, hi: 76, folk: true, bio: "Meia-artilheiro ídolo do Vitória — 6 temporadas rubro-negras e campeão baiano de 2002 ao lado do Aristizábal. O nome é uma homenagem ao ator francês." },
  { name: "Valdívia (Poko Pika)", club: "Internacional", year: 2015, fame: 3, lo: 64, hi: 76, bio: "Meia do Inter apelidado de \u0022Poko Pika\u0022 — foi o meio-campista que mais fez gols no Brasil em 2015, seu auge de vermelho." },
]
const NOVOS_BR3_ATA: C[] = [
  { name: "Kevin Viveros", club: "Athletico-PR", year: 2026, fame: 3, lo: 70, hi: 78, bio: "Ponta colombiano veloz — artilheiro de TODO o Brasileirão de 2026 vestindo o Furacão." },
  { name: "Leozinho", club: "Athletico-PR", year: 2025, fame: 1, lo: 65, hi: 79, promessa: true, bio: "Veio do futsal — foi eleito o melhor do mundo na categoria antes de trocar de esporte contrariando os conselhos. Deu certo: virou reforço e renovou com o Furacão até 2028." },
  { name: "Willian Bigode", club: "Cruzeiro", year: 2014, fame: 3, lo: 71, hi: 80, bio: "Centroavante bicampeão brasileiro pelo Cruzeiro (2013 e 2014) — o bigode virou marca registrada e depois brilhou também no Palmeiras." },
  { name: "Alex Dias", club: "Goiás", year: 2004, fame: 3, lo: 71, hi: 80, bio: "O \u0022Pantaneiro\u0022 — vice-artilheiro do Brasileirão de 2004 com 22 gols vestindo o Goiás, faro de área que rendeu a ida pro Vasco ao lado do Romário." },
  { name: "Beto Acosta", club: "Náutico", year: 2007, fame: 3, lo: 71, hi: 80, bio: "Centroavante uruguaio artilheiro — vice-artilheiro do Brasileirão de 2007 pelo Náutico, um dos maiores ídolos recentes dos Aflitos." },
]
const NOVOS_BR2_ATA: C[] = [
  { name: "Gabriel Pec", club: "Vasco", year: 2023, fame: 3, lo: 65, hi: 77, bio: "Ponta-atacante de velocidade e faro de gol — xodó recente de São Januário antes de rumar aos Estados Unidos." },
  { name: "Lingard", club: "Corinthians", year: 2026, fame: 1, lo: 52, hi: 68, bio: "Meia-atacante inglês, ex-Manchester United — chegada badalada e de graça ao Corinthians." },
  { name: "Elkeson", club: "Botafogo", year: 2012, fame: 3, lo: 63, hi: 75, bio: "Centroavante de faro de gol revelado no Vitória e estourado no Botafogo — foi pra China, virou ídolo e até defendeu a seleção chinesa." },
  { name: "Rafael Borré", club: "Internacional", year: 2024, fame: 3, lo: 71, hi: 80, bio: "Centroavante colombiano de finalização e faro de área — reforço de peso pro ataque do Internacional." },
  { name: "Dirceu Lopes", club: "Cruzeiro", year: 1976, fame: 5, lo: 91, hi: 97, bio: "Craque do \u0022Cruzeiro Show de Bola\u0022 — categoria e passe que fizeram dele um dos maiores ídolos da história celeste, campeão da Libertadores de 1976." },
  { name: "Nikão", club: "Athletico-PR", year: 2019, fame: 3, lo: 71, hi: 80, bio: "Ponta-canhota de categoria — ídolo do Athletico Paranaense campeão da Sul-Americana e Recopa." },
  { name: "Marcelo Cirino", club: "Athletico-PR", year: 2019, fame: 3, lo: 62, hi: 74, bio: "Atacante cria da base do Athletico Paranaense — marcou o gol decisivo do título da Copa do Brasil de 2019, depois de rodar em empréstimos por Vitória, Flamengo e Internacional." },
  { name: "Jesé Rodríguez", club: "Coritiba", year: 2023, fame: 1, lo: 48, hi: 64, bio: "Ex-joia do Real Madrid e do PSG — chegou badalado ao Coritiba mas o auge já tinha ficado pra trás. Passagem que virou piada." },
  { name: "Alex Alves", club: "Cruzeiro", year: 1999, fame: 3, lo: 67, hi: 77, bio: "\u0022Capoeira\u0022 — centroavante artilheiro do Cruzeiro, comemorava os gols com golpes de capoeira. Artilheiro do time no Brasileirão de 1999, foi vendido pro Hertha Berlin por US$ 7 milhões." },
  { name: "Osvaldo", club: "Ceará", year: 2011, fame: 3, lo: 63, hi: 75, bio: "Centroavante de área — campeão cearense de 2011 pelo Ceará, antes do bom momento que rendeu a convocação pra Seleção jogando pelo São Paulo." },
]
// 🌍 LOTE COPA 24 (17/08) — parte BRASIL. Regra do Diego: a carta nasce no baralho
// de ONDE O CARA JOGOU. Estes três fizeram carreira no Brasil, então são carta do
// baralho BR mesmo sendo de outra seleção (a nacionalidade sai da etiqueta em
// paises.ts — sem ela, o baralho BR assume "brasileiro" por padrão).
// Ver o comentário completo da leva no bloco L24_WORLD_*.
const L24_BR_LAT: C[] = [
  { name: 'Miguel Trauco', club: 'Flamengo', year: 2019, fame: 3, lo: 64, hi: 76, bio: 'Lateral-esquerdo peruano de bom pé — anos de Flamengo e titular da seleção que voltou às Copas.' },
]
const L24_BR_ZAG: C[] = [
  // 🔁 29/09 (Diego): Erazo sai do Flamengo 2014 → GRÊMIO 2016 (campeão da Copa do Brasil). Mesma força.
  { name: 'Frickson Erazo', club: 'Grêmio', year: 2016, fame: 3, lo: 63, hi: 75, bio: 'Zagueiro equatoriano da seleção, campeão da Copa do Brasil de 2016 com o Grêmio.' },
]
const L24_BR_MEI: C[] = [
  { name: 'Christian Cueva', club: 'São Paulo', year: 2018, fame: 3, lo: 64, hi: 76, bio: 'Meia driblador peruano que passou por São Paulo e Santos — talento e polêmica na mesma medida.' },
]
// 🗂️ LOTE 27/08 — parte BRASIL. Pedido do Diego, nome por nome. Cada carta nasce
// no baralho de ONDE O CARA JOGOU (a nacionalidade sai da etiqueta em paises.ts).
// Quatro nomes da lista dele NÃO entraram porque eu não tinha certeza do dado —
// estão anotados em docs/pendencias.md em vez de virarem chute.
// ⚽ Roger Guerreiro entrou como LATERAL do FLAMENGO por pedido do Diego (28/08):
// *"bota flamengo quando jogou no Flamengo de lateral"*. Ele tinha nascido aqui como
// MEIA do Legia Varsóvia (foi lá que estourou e marcou pela Polônia na Euro 2008) —
// o Diego corrigiu os dois: o clube e a posição.
// 🇵🇱 A nacionalidade continua POLÔNIA mesmo com a carta no baralho BR, porque a
// etiqueta de `paises.ts` manda mais que o padrão do baralho. Era o pedido original
// dele: *"como polonês naturalizado, e se tiver seleção da Polônia ele jogará pela
// Polônia"*.
// 📅 Ano (2004) e categoria (foi profissional) vieram do Diego em 28/08 — eu tinha
// chutado 2003/bom jogador e ele corrigiu.
const L27_BR_LAT: C[] = [
  { name: 'William', club: 'Cruzeiro', year: 2024, fame: 3, lo: 69, hi: 79, bio: 'Lateral-direito campeão olímpico em 2016 que renasceu no Cruzeiro: melhor da posição no país em 2024, Bola de Prata e chamada pra Seleção.' },
  { name: 'Roger Guerreiro', club: 'Flamengo', year: 2004, fame: 1, lo: 55, hi: 71, bio: 'Saiu do Brasil e virou ídolo na Polônia: naturalizou-se e marcou pela seleção polonesa na Eurocopa de 2008.' },
]
const L27_BR_ATA: C[] = [
  { name: 'Fernando Baiano', club: 'Corinthians', year: 1999, fame: 3, lo: 72, hi: 82, bio: 'Artilheiro da Libertadores de 1999 com 11 gols — teve noite de CINCO gols num jogo só e quase foi parar no Bayern.' },
]
// 🎽 VALDO — CLUBE E ANO SÃO DECISÃO DO DIEGO (28/08): *"o Valdo é pra você pôr
// Botafogo, cara. Pedi só pra mudar o ano"*. Fica Botafogo · 1994.
// 📌 Pro registro, porque isso já me fez errar uma vez: a carreira que eu achei
// pesquisando é Figueirense 83 · Grêmio 84-88 · Benfica 88-91 · PSG 91-95 ·
// Benfica 95-97 · Nagoya 97-98 · Cruzeiro 98-00 · Santos 00-01 · Atlético-MG
// 01-02 · Juventude 02 · São Caetano 03 · Botafogo 03-04. A bio abaixo NÃO cita
// título nem temporada específica — a primeira versão dela dizia "campeão
// brasileiro de 1995 pelo Botafogo" e isso era falso. Bio errada é a parte que o
// jogador LÊ, então aqui só entra o que dá pra sustentar.
const L27_BR_MEI: C[] = [
  { name: 'Valdo', club: 'Botafogo', year: 1994, fame: 3, lo: 74, hi: 83, bio: 'Meia de passe fino e visão de jogo — anos de Grêmio, ídolo no Benfica e temporadas em Paris antes de fechar a carreira no Rio.' },
  // Andreas Pereira: a carta dele no baralho Brasil é SÓ esta desde 22/11 (a do Flamengo 2022 saiu — o Diego: mesma pessoa
  // não repete no mesmo baralho, "coloque Palmeiras").
  { name: 'Andreas Pereira', club: 'Palmeiras', year: 2026, fame: 3, lo: 71, hi: 80, bio: 'Meia de chegada e bola parada afiada: voltou ao Brasil pelo Palmeiras depois do Fulham e virou peça central do time.' },
  { name: 'Rodrigo Fabri', club: 'Grêmio', year: 2002, fame: 3, lo: 64, hi: 76, bio: 'Meia de chegada no Grêmio do começo dos anos 2000 — chute de fora da área e faro de área.' },
  { name: 'Rodrigo Mendes', club: 'Grêmio', year: 1999, fame: 3, lo: 63, hi: 75, bio: 'Meia gremista do fim dos anos 90 que depois foi jogar em Portugal.' },
  { name: 'Villasanti', club: 'Grêmio', year: 2023, fame: 3, lo: 64, hi: 76, bio: 'Volante paraguaio do Grêmio — pulmão, desarme e a braçadeira quando falta capitão.' },
  { name: 'Jean Lucas', club: 'Bahia', year: 2024, fame: 3, lo: 64, hi: 76, bio: 'Meio-campista rodado (Flamengo, Lyon, Mônaco, Santos) que virou peça fixa do Bahia.' },
]
// ─── L28 (12/09, pedido do Diego) ────────────────────────────────────────────
// ✅ CLUBE E ANO CONFIRMADOS PELO DIEGO (12/09). Eu tinha perguntado se a
// Formiga não devia ser São José em vez de Santos 2009; resposta dele: *"Deixa
// esse msm"*. Fica Santos · 2009, o MESMO clube e ano da carta da Marta — as
// duas jogaram juntas ali. Não trocar sem ele pedir.
// ⚠️ Lição do Valdo (28/08): bio errada é a parte que o JOGADOR LÊ, então as
// bios abaixo só afirmam o que se sustenta — o recorde de Copas/Olimpíadas da
// Formiga e a saída do Firmino adolescente pra Alemanha. Nenhuma cita título
// de clube, de propósito.
const L28_BR_MEI: C[] = [
  // 👑 A primeira mulher do baralho depois da Marta (Santos 2009). Volante.
  { name: 'Formiga', club: 'Santos', year: 2009, fame: 4, lo: 78, hi: 84, bio: 'Recordista do futebol mundial: 7 Copas do Mundo e 7 Olimpíadas, mais do que qualquer jogador ou jogadora na história. Volante de fôlego infinito, jogou até os 44 anos.' },
  // 2ª carta do Roberto Firmino (a 1ª é Liverpool 2019, no baralho da Europa) —
  // mesma pessoa em dois auges, igual Kaká São Paulo × Kaká Milan. Registrado em
  // MESMO_JOGADOR pra o `npm run paises` não achar que são duas pessoas.
  // 💎 promessa: fez o auge daqui ainda como joia e virou estrela lá fora.
  { name: 'Roberto Firmino', club: 'Figueirense', year: 2010, fame: 3, lo: 73, hi: 85, promessa: true, bio: 'Revelado no Figueirense, saiu do Brasil aos 19 anos direto pra Alemanha e virou o 9 falso do Liverpool campeão da Europa.' },
]

// ─── L29 (12/09, leva escolhida pelo Diego) ──────────────────────────────────
// Clube = onde foi o AUGE, ano = a temporada desse auge, e a bio só afirma o que
// se sustenta (lição do Valdo, 28/08). Quem teve auge FORA do Brasil está nos
// blocos L29 do baralho da Europa e do Resto do Mundo, mais abaixo — o baralho
// segue o lugar do auge, não a nacionalidade (essa mora no `paises.ts`).
const L29_BR_GOL: C[] = [
  { name: 'Mazaropi', club: 'Vasco', year: 1989, fame: 3, lo: 67, hi: 77, bio: 'Goleiro do Vasco nos anos 80, dono da meta cruzmaltina por quase uma década.' },
  { name: 'Acácio', club: 'Vasco', year: 1988, fame: 3, lo: 66, hi: 76, bio: 'Um dos goleiros com mais jogos na história do Vasco — passou os anos 80 inteiros debaixo das traves.' },
]
const L29_BR_LAT: C[] = [
  { name: 'Wladimir', club: 'Corinthians', year: 1983, fame: 3, lo: 73, hi: 82, folk: true, bio: 'Lateral-esquerdo com mais jogos na história do Corinthians e uma das vozes da Democracia Corintiana.' },
]
const L29_BR_MEI: C[] = [
  { name: 'Paulo Isidoro', club: 'Grêmio', year: 1980, fame: 3, lo: 73, hi: 82, bio: 'Ponta de drible curto e ídolo do Grêmio no fim dos anos 70, convocado para a Copa de 1982.' },
  { name: 'Válber', club: 'Vasco', year: 1997, fame: 3, lo: 67, hi: 77, bio: 'Meia de marcação e chegada no Vasco do fim dos anos 90.' },
  { name: 'Iarley', club: 'Internacional', year: 2006, fame: 3, lo: 68, hi: 79, folk: true, bio: 'Meia canhoto do Internacional campeão da Libertadores e do Mundial de 2006.' },
]
const L29_BR_ATA: C[] = [
  { name: 'Baltazar', club: 'Corinthians', year: 1990, fame: 3, lo: 72, hi: 82, folk: true, bio: 'O Cabeça de Área: centroavante de jogo aéreo temível, ídolo do Corinthians na virada dos anos 80 para os 90.' },
]
// L30 (14/09) — pedido do Diego: *"coloque Leo Maringá no jogo, ele jogou no
// Maringá FC"*. Auge = 2014, o ano em que ele foi capitão do Maringá FC na final
// do Paranaense, com o clube fundado havia só 4 anos (perdeu pro Londrina nos
// pênaltis, 1-1 no tempo normal). É o jogador com mais jogos pelo Maringá FC.
// 🪵 CATEGORIA: FOI PROFISSIONAL (fame 1) — **decisão do Diego em 15/09**: *"Leo
// Maringá coloca como foi profissional"*. Ele tinha nascido como 🎯 Bom Jogador
// (fame 2) e o Diego reclassificou; quem manda na categoria é ele.
// ⚠️ O NÍVEL NÃO MUDOU (62-80): essa faixa já é usada por outras cartas fame 1, então
// a carta continua valendo o mesmo em campo — só trocou de categoria (e de cor).
// A bio segue intocada: é fato sobre uma pessoa real, não muda com a categoria.
const L30_BR_MEI: C[] = [
  { name: 'Léo Maringá', club: 'Maringá', year: 2014, fame: 1, lo: 57, hi: 73, bio: 'Capitão do Maringá FC na final do Paranaense de 2014, com o clube fundado havia apenas 4 anos — caiu nos pênaltis pro Londrina. É o jogador que mais vestiu a camisa do MFC.' },
  // 🎚️ NÍVEL calibrado pelo VIZINHO, não pelo olho: mesma faixa do Alexander Barboza
  // (76-85), que é o outro pilar do mesmo time campeão. O Newton, do mesmo elenco,
  // é fame 2 porque era peça de rodízio — o Marlon era o capitão que jogava sempre.
  { name: 'Marlon Freitas', club: 'Botafogo', year: 2024, fame: 3, lo: 71, hi: 80, bio: 'Capitão e dono do meio-campo do Botafogo campeão da Libertadores e do Brasileiro em 2024 — volante de marcação, saída de bola e liderança na maior temporada da história do clube.' },
]
// ─── LEVA 31 (20/09/2026) — goleiros, zagueiros e laterais de agora, pedido do
// Diego: *"me dê uma lista de jogadores recentes pelo mundo que estão fazendo fama
// … na lateral, goleiro e zagueiro"*. Toda carta é o AUGE do cara, não o clube de
// hoje — regra dele. Nível calibrado pelos vizinhos de mesma categoria. ─────────
const L31_BR_GOL: C[] = [
  { name: "Rafael", club: "São Paulo", year: 2024, fame: 3, lo: 72, hi: 80, bio: "Paredão do São Paulo: chegou como reserva e virou um dos goleiros mais regulares do Brasileirão, decisivo em pênaltis." },
  { name: "Bento", club: "Athletico-PR", year: 2023, fame: 3, lo: 73, hi: 81, bio: "Formado no Athletico, virou goleiro da Seleção Brasileira pela regularidade e pelas defesas difíceis — saiu do Brasil valendo fortuna." },
  { name: "Agustín Rossi", club: "Flamengo", year: 2025, fame: 3, lo: 74, hi: 82, bio: "Goleiro argentino do Flamengo, ex-Boca Juniors — fama de pegador de pênalti em decisão." },
  { name: "Lucas Perri", club: "Botafogo", year: 2023, fame: 3, lo: 71, hi: 80, bio: "Goleiro do Botafogo da campanha de 2023 — sequência de defesaças que o levou direto pro futebol francês." },
  { name: "João Ricardo", club: "Fortaleza", year: 2026, fame: 3, lo: 65, hi: 77, bio: "Goleiro tardio que virou ídolo no Fortaleza — dono de uma das melhores sequências de jogos sem sofrer gol do Brasileirão." },
]
const L31_BR_ZAG: C[] = [
  { name: "Vitor Reis", club: "Palmeiras", year: 2024, fame: 3, lo: 65, hi: 79, promessa: true, bio: "Zagueiro canhoto da base do Palmeiras: estourou com 18 anos, saída de bola de meia, e foi vendido ao Manchester City por 37 milhões de euros." },
  { name: "Murilo", club: "Palmeiras", year: 2024, fame: 3, lo: 71, hi: 79, bio: "Zagueiro canhoto do Palmeiras — velocidade pra cobrir espaço e regularidade que rendeu convocação à Seleção." },
  { name: "Bastos", club: "Botafogo", year: 2024, fame: 3, lo: 73, hi: 81, bio: "Zagueiro angolano do Botafogo campeão da Libertadores e do Brasileiro em 2024 — força física e velocidade." },
  { name: "Bruno Fuchs", club: "Atlético-MG", year: 2024, fame: 3, lo: 70, hi: 78, bio: "Zagueiro alto e de bom jogo aéreo, pilar da defesa do Atlético-MG — carreira construída depois de rodar por Internacional e futebol árabe." },
]
const L31_BR_LAT: C[] = [
  { name: "Varela", club: "Flamengo", year: 2025, fame: 3, lo: 68, hi: 79, bio: "Lateral-direito uruguaio do Flamengo, ex-Manchester United e Dínamo de Moscou — raça e chegada ao ataque." },
  { name: "Vanderlan", club: "Palmeiras", year: 2024, fame: 3, lo: 73, hi: 85, promessa: true, bio: "Lateral-esquerdo da base do Palmeiras — arrancada longa e bom cruzamento, ganhando espaço entre os titulares." },
  { name: "Agustín Giay", club: "Palmeiras", year: 2025, fame: 3, lo: 73, hi: 85, promessa: true, bio: "Lateral-direito argentino, campeão mundial sub-20, comprado pelo Palmeiras ao San Lorenzo ainda jovem." },
]
const L31_BR_ATA: C[] = [
  { name: "Tuta", club: "Fluminense", year: 2006, fame: 3, lo: 66, hi: 78, bio: "Centroavante raçudo que rodou o Brasil inteiro — Athletico, Flamengo, Palmeiras, Grêmio e Coritiba — e encontrou a melhor fase no Fluminense dos anos 2000." },
]
// ─── L33 · lote pedido pelo Diego em 22/09 (parte BRASIL) ────────────────────
// Ele mandou dois áudios com uma lista comprida. Aqui estão SÓ os que eu tinha
// certeza de quem é, em que posição jogava e qual foi o auge — os outros ficaram
// de fora esperando ele confirmar, pela regra dele de 18/08 (*"qd vc N souber qm é
// a pessoa é como é me fala pow"*). O que ficou pendente está em docs/pendencias.md.
//
// ⚠️ NOME REPETIDO: o baralho já tinha "Allan" (Allan Delon, Vitória) e "Maicon"
// (lateral, Cruzeiro e Inter). Carta nova com nome igual precisa de nome PRÓPRIO
// distinto — senão `chaveEscudo`/`ident` e o histórico por carta embolam os dois —
// e ainda tem que entrar em MESMO_JOGADOR no paises.ts. É o mesmo caminho que o
// "Vitor Roque (Barcelona)" já usava.
// ─── L34 · CAMPEÕES DO MUNDO que faltavam (escolha do Diego, 22/09) ──────────
// Ele mandou: *"add também Ronaldão, Khedira, Matuidi, Tolisso, Fekir, Exequiel
// Palacios, Podolski, Mertesacker, Ricardinho"* — 9 dos 27 que o `npm run campeoes`
// apontou como campeões do mundo fora do baralho.
// 📏 Nível calibrado pelos vizinhos, como sempre. O CLUBE é o auge de cada um, não a
// seleção — e onde o auge era discutível eu anotei o critério na própria linha, pra
// outra sessão poder trocar sem adivinhar o que eu pensei.
const L34_BR_ZAG: C[] = [
  // 🏆 Entrou na Copa de 94 no lugar do Ricardo Gomes, cortado por lesão na véspera,
  //    e foi campeão do mundo SEM JOGAR UM MINUTO. Auge = São Paulo 1993 (bi da
  //    Libertadores e bi do Mundial); em 94 ele já estava no Japão.
  { name: "Ronaldão", club: "São Paulo", year: 1993, fame: 3, lo: 74, hi: 82, bio: "Zagueiro de liderança do São Paulo bicampeão da Libertadores e do mundo em 92 e 93. Foi convocado às pressas pra Copa de 94 no lugar do Ricardo Gomes e virou campeão do mundo sem entrar em campo." },
]
const L34_BR_MEI: C[] = [
  { name: "Ricardinho", club: "Corinthians", year: 2000, fame: 4, lo: 79, hi: 86, bio: "Meia canhoto de passe curto e chute de fora, campeão do Mundial de Clubes de 2000 com o Corinthians e campeão do mundo com a Seleção em 2002." },
]
const L34_EU_ZAG: C[] = [
  // 🇩🇪 Auge escolhido: Arsenal 2015 (Copa da Inglaterra, e a final de 2017 em que
  //    ele voltou do banco depois de um ano parado e foi o melhor em campo). A fase
  //    de Werder Bremen também serviria — troca de clube/ano aqui se preferirem.
  { name: "Per Mertesacker", club: "Arsenal", year: 2015, fame: 3, lo: 74, hi: 82, bio: "Zagueiro alemão de quase dois metros, campeão do mundo em 2014 e capitão do Arsenal — jogou uma final de Copa da Inglaterra depois de um ano parado e foi o melhor em campo." },
]
const L34_EU_MEI: C[] = [
  { name: "Sami Khedira", club: "Real Madrid", year: 2014, fame: 4, lo: 78, hi: 86, bio: "Volante alemão de chegada na área, campeão do mundo em 2014 e da Champions com o Real Madrid no mesmo ano." },
  { name: "Blaise Matuidi", club: "PSG", year: 2015, fame: 3, lo: 74, hi: 82, bio: "Volante francês que corria os 90 minutos inteiros, dono do meio do PSG dos títulos franceses e campeão do mundo em 2018." },
  { name: "Corentin Tolisso", club: "Bayern", year: 2020, fame: 3, lo: 73, hi: 81, bio: "Meia francês que saiu do Lyon pro Bayern e ganhou Champions e Copa do Mundo — carreira atravessada por lesões duras no melhor momento." },
  { name: "Nabil Fekir", club: "Lyon", year: 2018, fame: 3, lo: 74, hi: 82, bio: "Canhoto de drible curto e chute colocado, capitão e camisa 10 do Lyon, campeão do mundo em 2018 — depois virou ídolo no Betis." },
  { name: "Exequiel Palacios", club: "Bayer Leverkusen", year: 2024, fame: 3, lo: 73, hi: 81, bio: "Volante argentino campeão do mundo em 2022 e peça do Leverkusen que ganhou o Alemão invicto — passe de primeira e pegada no meio." },
]
const L34_EU_ATA: C[] = [
  // 🇩🇪 Auge escolhido: Colônia 2006 — era jogador do Colônia quando foi eleito o
  //    melhor jovem da Copa de 2006 em casa, e é lá que ele é ídolo. A fase de
  //    Arsenal é mais conhecida fora da Alemanha, mas rendeu menos.
  { name: "Lukas Podolski", club: "Colônia", year: 2006, fame: 4, lo: 77, hi: 84, bio: "Canhota canhão do futebol alemão: melhor jovem da Copa de 2006 jogando em casa, ídolo do Colônia e campeão do mundo em 2014." },
]
const L33_BR_GOL: C[] = [
  { name: "Viáfara", club: "Vitória", year: 2010, fame: 3, lo: 65, hi: 77, folk: true, bio: "Goleiro colombiano tricampeão baiano com o Vitória e peça do vice da Copa do Brasil de 2010 — e batia pênalti, o que é raríssimo pra goleiro e fez a torcida amar ele." },
]
const L33_BR_ZAG: C[] = [
  { name: "Márcio Santos", club: "Botafogo", year: 1995, fame: 4, lo: 79, hi: 86, bio: "Zagueiro da Seleção campeã da Copa de 1994 que viveu a melhor fase no Brasil com a camisa do Botafogo campeão brasileiro de 1995." },
  { name: "Marllon", club: "Remo", year: 2026, fame: 3, lo: 68, hi: 78, bio: "Zagueiro e capitão do Remo na Série A de 2026 — jogou todos os minutos do returno. Antes viveu quatro temporadas de referência no Cuiabá e foi bicampeão paulista com o Corinthians." },
]
const L33_BR_LAT: C[] = [
  { name: "Puma Rodríguez", club: "Vasco", year: 2024, fame: 3, lo: 67, hi: 79, bio: "Lateral-direito uruguaio do Vasco, ex-Peñarol — chegada firme e cruzamento de primeira." },
  { name: "Esquerdinha", club: "Vitória", year: 1997, fame: 3, lo: 68, hi: 77, bio: "Eleito pela torcida o melhor lateral-esquerdo da história do Vitória: tricampeão baiano e bicampeão do Nordeste, saiu do Leão direto pro Porto, onde foi campeão do penta português." },
  // 🪵 JOHN LENNON — o Diego pediu na categoria "foi profissional" e é exatamente
  //    isso: rodou o Brasil (Botafogo, CSA, Vila Nova, Juventude, Ypiranga) e a
  //    passagem pelo clube grande, o Cruzeiro em 2017, deu 7 jogos e acabou em
  //    rescisão. A fama é o nome — que é a régua dele: *"famoso sendo ruim ou bom
  //    tanto faz"*. Escrito John (é assim que ele assina), não Jhon.
  { name: "John Lennon", club: "Cruzeiro", year: 2017, fame: 1, lo: 47, hi: 63, folk: true, bio: "Lateral-direito goiano com o nome mais famoso do futebol brasileiro. Chegou ao Cruzeiro em 2017, fez sete jogos e teve o contrato rescindido — depois rodou o país inteiro." },
]
const L33_BR_MEI: C[] = [
  { name: "Claudinho", club: "Bragantino", year: 2021, fame: 4, lo: 77, hi: 85, bio: "Melhor jogador do Brasileirão de 2020 com a camisa do Bragantino: meia de chegada, gol de fora e passe pra dentro — vendido ao Zenit no auge." },
  { name: "Carrascal", club: "Flamengo", year: 2025, fame: 4, lo: 77, hi: 85, bio: "Meia colombiano de drible curto e chute forte, ídolo no River Plate antes de chegar ao Flamengo." },
  { name: "Lucho Acosta", club: "Fluminense", year: 2025, fame: 3, lo: 73, hi: 82, bio: "Argentino de estatura baixa e passe de último toque, eleito o melhor da liga americana em 2023 antes de vestir a camisa do Fluminense." },
  { name: "Maicon (Grêmio)", club: "Grêmio", year: 2017, fame: 3, lo: 71, hi: 80, bio: "Volante e capitão do Grêmio campeão da Libertadores de 2017 — liderança, pegada e chute de fora da área." },
  { name: "Álvaro Montoro", club: "Botafogo", year: 2025, fame: 3, lo: 71, hi: 84, promessa: true, bio: "Meia argentino formado no Vélez, comprado ainda adolescente pelo Botafogo — canhota de passe e drible em espaço curto." },
  // 🐋 DOUGLAS FRANKLIN — pesquisado a fundo a pedido dele. Ídolo gigantesco do
  //    Bahia: 1972-1980, 456 jogos, 184 gols (2º maior artilheiro da história do
  //    clube), líder de assistências e protagonista do HEPTA baiano (1973-1979).
  //    Antes disso foi formado no Santos e companheiro de Pelé no Brasileiro de 68.
  //    Morreu em 9 de agosto de 2026. O Diego pediu como MEIO-CAMPO — e bate: as
  //    fontes o descrevem como meia e centroavante.
  { name: "Douglas Franklin", club: "Bahia", year: 1976, fame: 3, lo: 74, hi: 83, bio: "Ídolo máximo do Bahia do heptacampeonato baiano: 184 gols em 456 jogos, segundo maior artilheiro da história do clube e líder de assistências. Foi formado no Santos e companheiro de Pelé." },
  // 🚭 MAGRÃO DO PALMEIRAS — Márcio Rodrigues, volante alto de passada larga, melhor
  //    fase no Palmeiras (2000-2005, 229 jogos), convocado pra Seleção em 2004 e 2005.
  //    Depois foi campeão da Sul-Americana de 2008 com o Internacional.
  //    ⚠️ NÃO É o Magrão goleiro do Sport, que continua no jogo — são DUAS PESSOAS
  //    com o mesmo apelido, e o Diego avisou: *"não remova o goleiro, são cartas
  //    diferentes"*. Por isso esta leva o clube no nome, pra ninguém confundir na tela.
  { name: "Magrão (Palmeiras)", club: "Palmeiras", year: 2004, fame: 3, lo: 71, hi: 80, bio: "Volante alto e de passada larga, a melhor fase foi no Palmeiras, onde virou convocado da Seleção em 2004. Venceu um câncer no meio da carreira e ainda foi campeão da Sul-Americana com o Internacional." },
]
const L33_BR_ATA: C[] = [
  { name: "Evandro Roncatto", club: "Guarani", year: 2004, fame: 1, lo: 56, hi: 72, folk: true, bio: "Cria do Guarani e craque do mundial sub-17 de 2003 (só o Fàbregas ficou na frente dele) — a promessa bugrina que rodou o mundo." }, // 28/09: estava no baralho Europa por engano — Guarani é brasileiro
  // 🃏 Os dois abaixo entraram em 22/09 a pedido do Diego, e são o retrato da régua
  //    dele (*"famoso sendo ruim ou bom tanto faz"*): a carta vale pela HISTÓRIA.
  { name: "Sandro Hiroshi", club: "São Paulo", year: 2000, fame: 3, lo: 63, hi: 75, folk: true, bio: "Atacante que chegou ao São Paulo como vice-artilheiro do Paulistão de 99 e fez dupla com o França — e que entrou pra história pelo escândalo do 'gato': descobriram que ele era um ano mais velho do que a certidão dizia." },
  // 🖤 LACRAIA — pesquisado a pedido dele (*"Lacraia do Santa Cruz, pesquise também"*).
  //    Teófilo Batista de Carvalho, estudante de engenharia, foi um dos 11 meninos que
  //    fundaram o Santa Cruz em 3 de fevereiro de 1914, desenhou o escudo do clube e
  //    foi o PRIMEIRO JOGADOR NEGRO do futebol de Pernambuco e do Norte-Nordeste. O
  //    preto do escudo do Santa está lá por causa dele.
  //    ⚠️ O ano é 1914, o da fundação — é a carta mais antiga do baralho. O nível é
  //    modesto de propósito: ele é gigante pela história, e não existe estatística de
  //    jogo de 1914 pra inventar craque. Nada aqui foi chutado; fontes no commit.
  { name: "Lacraia", club: "Santa Cruz", year: 1914, fame: 3, lo: 63, hi: 75, folk: true, bio: "Teófilo Batista de Carvalho, o Lacraia: um dos 11 fundadores do Santa Cruz em 1914, desenhou o escudo do clube e foi o primeiro jogador negro do futebol pernambucano. O preto do escudo do Santa é por causa dele." },
  // 🏎️ PAULINHO McLAREN — pesquisado a fundo. O Diego pediu "do Porto de Portugal",
  //    mas lá foram 16 jogos e 1 gol (1992-93). O AUGE dele é o SANTOS DE 1991: 23
  //    gols no ano, 15 no Brasileirão, ARTILHEIRO do Campeonato Brasileiro. E o
  //    apelido nasceu ali: comemorou um gol (justamente contra o Vitória) imitando
  //    um piloto de F-1 em homenagem ao Ayrton Senna, uma semana antes do Senna
  //    ganhar em Interlagos pela McLaren — e o apelido pegou pra vida.
  //    ⚠️ Como a regra do baralho é *"toda carta é o AUGE do cara"*, a carta ficou
  //    Santos 1991. Se ele preferir Porto, é só trocar clube/ano nesta linha.
  { name: "Paulinho McLaren", club: "Santos", year: 1991, fame: 3, lo: 72, hi: 82, folk: true, bio: "Artilheiro do Brasileirão de 1991 com 15 gols pelo Santos. Ganhou o apelido comemorando um gol como piloto de Fórmula 1, em homenagem ao Ayrton Senna — uma semana antes de Senna vencer em Interlagos pela McLaren." },
  { name: "Neto Berola", club: "Vitória", year: 2010, fame: 3, lo: 64, hi: 76, bio: "Atacante de arrancada que foi vice-artilheiro do Baiano de 2009 e um dos destaques do Vitória na campanha do vice da Copa do Brasil de 2010. Depois foi campeão da Libertadores com o Atlético-MG." },
  { name: "Allan (Palmeiras)", club: "Palmeiras", year: 2026, fame: 3, lo: 71, hi: 84, promessa: true, bio: "Atacante saído da base do Palmeiras — arrancada e finalização de dentro da área, apostado pelo clube pra virar titular." },
]
// ─── 🧱 LOTE 37 (29/09): cartas que fecham setor no Leilão de Clubes — parte BRASIL ─
// Diego: *"toda hora aparece ataque da Fiorentina… lateral do Flamengo"*. Cada carta
// aqui leva um clube que estava a 1 jogador de virar pacote (ver docs/pendencias.md 29/09).
// Palhinha foi pedido dele. Conferidos por nome E sobrenome no MESMO baralho.
const L37_BR_GOL: C[] = [
  { name: "Marcelo Grohe", club: "Grêmio", year: 2017, fame: 3, lo: 74, hi: 81, bio: "Goleiro do Grêmio tricampeão da Libertadores em 2017 — dono da defesa milagrosa contra o Barcelona de Guayaquil." },
]
const L37_BR_LAT: C[] = [
  { name: "Mancini", club: "Atlético-MG", year: 2002, fame: 3, lo: 70, hi: 79, bio: "Lateral-direito do Galo que foi pra Roma e virou o rei da pedalada na Itália." },
]
const L37_BR_ATA: C[] = [
  { name: "Palhinha", club: "Cruzeiro", year: 1976, fame: 4, lo: 79, hi: 85, bio: "Artilheiro da Libertadores de 1976 — o faro de gol do Cruzeiro campeão da América." },
  { name: "Charles", club: "Bahia", year: 1988, fame: 3, lo: 71, hi: 80, bio: "Centroavante do Bahia campeão brasileiro de 1988, o time que calou o Beira-Rio na final." },
]

// ─── 🟢 LOTE 39 (29/09): Romerito no Fluminense (a carta do Cosmos continua no Mundo) ──
const L39_BR_MEI: C[] = [
  { name: "Julio César Romero", club: "Fluminense", year: 1984, fame: 4, lo: 81, hi: 87, bio: "'Romerito', o paraguaio camisa 10 do Fluminense campeão brasileiro de 1984 — eleito o melhor jogador da América em 1985." },
]

// ⚽ 05/10, pedido do Diego: o atacante Gilberto do Bahia (artilheiro do clube em 2019-2020).
const L43_BR_ATA: C[] = [
  { name: "Gilberto", club: "Bahia", year: 2020, fame: 3, lo: 63, hi: 75, bio: "Centroavante artilheiro do Bahia — goleador do time no Brasileirão de 2019 e 2020." },
  // 👑 08/10, pedido do Diego ("quero ele de lenda"): Kelvin Oliveira, o K9 — apelido ao lado do nome, clube G3X.
  // 📉 09/11: faixa 87–95 aprovada para ficar abaixo de Inzaghi (88–96) e Agüero (89–96), mantendo Lenda.
  { name: "Kelvin Oliveira (K9)", club: "G3X", year: 2025, fame: 5, lo: 87, hi: 95, bio: "O Rei da Kings League: artilheiro e melhor jogador da liga no Brasil, camisa 9 e presidente do G3X — de Ipatinga pro mundo, disse não até ao Neymar pra seguir no seu time." },
  // 🔵⚫ 08/10, Diego: a 2ª carta do K9, no Grêmio, como BOM jogador no teto da categoria. ⚠️ EXCEÇÃO à regra
  // "mesmo jogador só em baralho diferente" (26/09), aberta por ele só pra este caso. O Grêmio dele foi o de
  // Fut7 (2023) — treinou com os profissionais, o Renato não aproveitou; a bio conta isso como é.
  { name: "Kelvin Oliveira (K9)", club: "Grêmio", year: 2023, fame: 3, lo: 75, hi: 83, bio: "O craque do Fut7 que o Grêmio levou pra treinar com os profissionais em 2023 — a comissão não apostou, ele voltou pro society e dali explodiu pro mundo." },
]
// 📚 Lote 45 (30/10, pedido do Diego): décadas, Copas lendárias, países campeões, a convocação de 2026 e os nomes que ele mandou.
//    Categoria e faixa decididas pelo Claude a mando dele (*"categorias e over vc decide de todos"*). Lista mestre: docs/cartas-novas-30-10.json
const L45_BR_GOL: C[] = [
  { name: "Lucas Barreto", club: "Botafogo", year: 2024, fame: 3, lo: 74, hi: 83, bio: "Goleiro cria do Botafogo, no elenco campeão da Libertadores de 2024 — herói nos pênaltis da Copinha, depois rodou pelo Atlético-GO." }, // 31/10, pedido do Diego (ano 2024, campeão da Liberta)
  { name: "Cantarele", club: "Flamengo", year: 1981, fame: 3, lo: 73, hi: 81 },
  { name: "Gilmar Rinaldi", club: "São Paulo", year: 1986, fame: 3, lo: 71, hi: 80 },
  { name: "Pedro Morisco", club: "Coritiba", year: 2026, fame: 3, lo: 72, hi: 82, promessa: true },
]
const L45_BR_LAT: C[] = [
  { name: "Renan Lodi", club: "Athletico-PR", year: 2018, fame: 3, lo: 78, hi: 88, promessa: true },
  { name: "De Sordi", club: "São Paulo", year: 1958, fame: 3, lo: 72, hi: 80 },
  { name: "Everaldo", club: "Grêmio", year: 1970, fame: 3, lo: 72, hi: 80 },
  { name: "Marinho Chagas", club: "Botafogo", year: 1974, fame: 4, lo: 83, hi: 88 },
]
const L45_BR_ZAG: C[] = [
  { name: "Wilson Piazza", club: "Cruzeiro", year: 1976, fame: 4, lo: 79, hi: 88 },
  { name: "Darío Pereyra", club: "São Paulo", year: 1986, fame: 4, lo: 83, hi: 89 },
  { name: "Hugo De León", club: "Grêmio", year: 1983, fame: 4, lo: 79, hi: 88 },
  { name: "Arthur Dias", club: "Athletico-PR", year: 2026, fame: 3, lo: 70, hi: 80, promessa: true },
  { name: "Jonathan Jesus", club: "Cruzeiro", year: 2026, fame: 3, lo: 68, hi: 80 },
  { name: "Leonardo Silva", club: "Atlético-MG", year: 2013, fame: 3, lo: 72, hi: 80 },
  { name: "Luizinho", club: "Atlético-MG", year: 1980, fame: 4, lo: 80, hi: 90 },
  { name: "Orlando Peçanha", club: "Vasco", year: 1958, fame: 3, lo: 73, hi: 82 },
  { name: "Anderson Polga", club: "Grêmio", year: 2002, fame: 3, lo: 68, hi: 78 },
]
const L45_BR_MEI: C[] = [
  { name: "Paulo César Carpegiani", club: "Internacional", year: 1976, fame: 4, lo: 78, hi: 87 },
  { name: "Tita", club: "Flamengo", year: 1981, fame: 4, lo: 81, hi: 86 },
  { name: "Silas", club: "São Paulo", year: 1986, fame: 4, lo: 80, hi: 87 },
  { name: "Zenon", club: "Corinthians", year: 1983, fame: 3, lo: 68, hi: 79 },
  { name: "André Luiz", club: "Corinthians", year: 2026, fame: 3, lo: 74, hi: 83, promessa: true },
  { name: "Danilo", club: "Botafogo", year: 2026, fame: 3, lo: 70, hi: 81 },
  { name: "Matheusinho", club: "Vitória", year: 2025, fame: 3, lo: 67, hi: 77 },
  { name: "Hakim Ziyech", club: "Botafogo", year: 2026, fame: 3, lo: 70, hi: 78 },
  { name: "Dirceu", club: "Vasco", year: 1978, fame: 4, lo: 78, hi: 88 },
  { name: "Zé Elias", club: "Corinthians", year: 1995, fame: 3, lo: 72, hi: 82 },
]
const L45_BR_ATA: C[] = [
  { name: "Dorval", club: "Santos", year: 1962, fame: 3, lo: 68, hi: 78 },
  { name: "Valdomiro", club: "Internacional", year: 1976, fame: 4, lo: 82, hi: 88 },
  { name: "Leivinha", club: "Palmeiras", year: 1972, fame: 4, lo: 79, hi: 86 },
  { name: "Doval", club: "Fluminense", year: 1976, fame: 4, lo: 79, hi: 88 },
  { name: "Tarciso", club: "Grêmio", year: 1983, fame: 3, lo: 72, hi: 79 },
  { name: "Diego Forlán", club: "Internacional", year: 2012, fame: 3, lo: 71, hi: 80 },
  { name: "Mazzola", club: "Palmeiras", year: 1958, fame: 4, lo: 78, hi: 86 },
  { name: "Éder", club: "Atlético-MG", year: 1982, fame: 4, lo: 78, hi: 87 },
]
// 📅 Lote 48 (02/11, Diego: *"mais jogadores pro baralho por causa desse negócio de décadas… famosos apenas"*): fecha pacotes de
//    clube por DÉCADA (goleiro e lateral são o gargalo) + os times históricos (Flamengo 81, Santos do Pelé, Inter 76, Grêmio 95).
//    Lista: docs/lista-cartas-decadas.md, reconferida contra o baralho de 02/11 (`npx tsx scripts/confere-lista-decadas.mts`).
const L48_BR_GOL: C[] = [
  { name: "Paulo Victor", club: "Grêmio", year: 2019, fame: 2, lo: 66, hi: 76 },
  { name: "Jailson", club: "Palmeiras", year: 2020, fame: 3, lo: 70, hi: 79 },
  { name: "Zé Carlos", club: "Flamengo", year: 1987, fame: 3, lo: 71, hi: 80 },
  { name: "Benítez", club: "Internacional", year: 1979, fame: 3, lo: 73, hi: 82 },
]
const L48_BR_LAT: C[] = [
  { name: "Kléber", club: "Corinthians", year: 2002, fame: 4, lo: 77, hi: 84 },
  { name: "Alessandro", club: "Corinthians", year: 2012, fame: 3, lo: 72, hi: 80 },
  { name: "Vitinho (Botafogo)", club: "Botafogo", year: 2024, fame: 3, lo: 71, hi: 80 },
  { name: "Mateo Ponte", club: "Botafogo", year: 2024, fame: 2, lo: 68, hi: 78 },
  { name: "Douglas Santos", club: "Atlético-MG", year: 2015, fame: 3, lo: 71, hi: 80 },
  { name: "Patric", club: "Atlético-MG", year: 2018, fame: 2, lo: 66, hi: 76 },
  { name: "Júnior César", club: "Atlético-MG", year: 2013, fame: 2, lo: 68, hi: 77 },
  { name: "Edílson (Grêmio)", club: "Grêmio", year: 2017, fame: 3, lo: 71, hi: 79 },
  { name: "Serginho (São Paulo)", club: "São Paulo", year: 1997, fame: 3, lo: 73, hi: 81 },
  { name: "Dalmo", club: "Santos", year: 1962, fame: 3, lo: 72, hi: 80 },
]
const L48_BR_ZAG: C[] = [
  { name: "Betão", club: "Corinthians", year: 2005, fame: 2, lo: 68, hi: 77 },
  { name: "Paulo André", club: "Corinthians", year: 2012, fame: 3, lo: 72, hi: 80 },
  { name: "David Braz", club: "Santos", year: 2015, fame: 2, lo: 68, hi: 77 },
  { name: "Adryelson", club: "Botafogo", year: 2023, fame: 3, lo: 72, hi: 80 },
  { name: "Marinho (Flamengo)", club: "Flamengo", year: 1981, fame: 3, lo: 73, hi: 81 },
  { name: "Edinho (Flamengo)", club: "Flamengo", year: 1987, fame: 3, lo: 73, hi: 82 },
  { name: "Mauro Ramos", club: "Santos", year: 1962, fame: 4, lo: 83, hi: 90 },
  { name: "Marinho Peres", club: "Internacional", year: 1976, fame: 4, lo: 82, hi: 89 },
  { name: "Adílson", club: "Grêmio", year: 1995, fame: 3, lo: 72, hi: 80 },
  { name: "Rivarola", club: "Grêmio", year: 1995, fame: 3, lo: 72, hi: 81 },
]
const L48_BR_MEI: C[] = [
  { name: "Thiago Maia", club: "Santos", year: 2016, fame: 3, lo: 74, hi: 84, promessa: true },
  { name: "Ramiro", club: "Grêmio", year: 2017, fame: 3, lo: 71, hi: 79 },
  { name: "Pintado", club: "São Paulo", year: 1993, fame: 3, lo: 73, hi: 81 },
  { name: "Mengálvio", club: "Santos", year: 1962, fame: 3, lo: 74, hi: 82 },
  { name: "Dinho", club: "Grêmio", year: 1995, fame: 3, lo: 73, hi: 81 },
  { name: "Arílson", club: "Grêmio", year: 1995, fame: 3, lo: 72, hi: 81 },
  { name: "Carlos Miguel (Grêmio)", club: "Grêmio", year: 1996, fame: 3, lo: 72, hi: 81 },
]
const L48_BR_ATA: C[] = [
  { name: "Michael", club: "Flamengo", year: 2021, fame: 3, lo: 71, hi: 81 },
  { name: "Luiz Araújo", club: "Flamengo", year: 2023, fame: 3, lo: 70, hi: 79 },
  { name: "Palhinha (São Paulo)", club: "São Paulo", year: 1992, fame: 3, lo: 74, hi: 83 },
  { name: "Lico", club: "Flamengo", year: 1981, fame: 3, lo: 73, hi: 82 },
  { name: "Joãozinho", club: "Cruzeiro", year: 1976, fame: 4, lo: 83, hi: 90 },
  { name: "Lula", club: "Internacional", year: 1976, fame: 3, lo: 73, hi: 81 },
]
// 🌐 LOTE 50 (08/12, Diego: "pode publicar todos"): famosos que só existiam fora das salas online (Brasil Oficial, Super Mundial, Champions, regionais e seleções) entram no baralho Brasil. Mesma carta (nome|clube|ano) de lá, sem repetir pessoa no baralho.
const L50_BR_GOL: C[] = [
  { name: "Wilson", club: "Figueirense", year: 2010, fame: 3, lo: 63, hi: 75, bio: "Goleiro artilheiro e Grande Ídolo do Figueira, onde também pendurou as luvas em 2024." },
]
const L50_BR_LAT: C[] = [
]
const L50_BR_ZAG: C[] = [
  { name: "Zózimo", club: "Bangu", year: 1958, fame: 4, lo: 82, hi: 90 },
]
const L50_BR_MEI: C[] = [
  { name: "Tite", club: "Guarani", year: 1986, fame: 2, lo: 60, hi: 72, bio: "Antes de virar técnico da Seleção, foi volante do Guarani vice-campeão brasileiro de 1986." },
  { name: "Marcos Senna (São Caetano)", club: "São Caetano", year: 2002, fame: 3, lo: 74, hi: 85 },
]
const L50_BR_ATA: C[] = [
  { name: "Gabriel Martinelli", club: "Ituano", year: 2019, fame: 3, lo: 70, hi: 80, bio: "Começou no Ituano em 2018 antes de virar Arsenal e Seleção.", promessa: true },
  { name: "Julinho", club: "Portuguesa", year: 1954, fame: 4, lo: 81, hi: 92 },
  { name: "Keirrison", club: "Coritiba", year: 2008, fame: 3, lo: 70, hi: 80, bio: "Dividiu a artilharia do Brasileirão de 2008 com 21 gols e fez 41 no ano — aí o Palmeiras foi buscar.", promessa: true },
  { name: "Edil Highlander", club: "Confiança", year: 2002, fame: 2, lo: 60, hi: 72, bio: "Artilheiro rodado de Vasco a Venezuela e Portugal, indicado ao Confiança em 2002." },
  { name: "Pedro Rocha", club: "Remo", year: 2025, fame: 3, lo: 66, hi: 77, bio: "Artilheiro da Série B de 2025 com 15 gols (19 no ano pelo Remo) no acesso que acabou com 31 anos longe da elite." },
]
// 🆕 Lote 51 (11/12, pedido do Diego): famosos de 2020–2026 que ainda não tinham carta — sem lenda, todas as categorias
const L51_BR_GOL: C[] = [
  { name: "Hugo Souza", club: "Corinthians", year: 2024, fame: 3, lo: 68, hi: 78 },
  { name: "Tadeu", club: "Goiás", year: 2023, fame: 1, lo: 55, hi: 66 },
]
const L51_BR_LAT: C[] = [
  { name: "Mayke", club: "Palmeiras", year: 2022, fame: 3, lo: 68, hi: 78 },
  { name: "Lucas Piton", club: "Vasco", year: 2024, fame: 3, lo: 68, hi: 78 },
  { name: "Alex Sandro", club: "Flamengo", year: 2025, fame: 3, lo: 70, hi: 79 },
  { name: "Khellven", club: "Athletico-PR", year: 2022, fame: 3, lo: 68, hi: 78 },
  { name: "Diogo Barbosa", club: "Fluminense", year: 2023, fame: 1, lo: 55, hi: 66 },
  { name: "Marçal", club: "Botafogo", year: 2023, fame: 1, lo: 55, hi: 66 },
  { name: "Igor Vinícius", club: "São Paulo", year: 2021, fame: 1, lo: 55, hi: 66 },
]
const L51_BR_ZAG: C[] = [
  { name: "Nathan Silva", club: "Atlético-MG", year: 2021, fame: 1, lo: 55, hi: 66 },
  { name: "Robert Renan", club: "Internacional", year: 2023, fame: 1, lo: 55, hi: 66 },
  { name: "Ignácio", club: "Fluminense", year: 2025, fame: 1, lo: 55, hi: 66 },
]
const L51_BR_MEI: C[] = [
  { name: "De la Cruz", club: "Flamengo", year: 2024, fame: 4, lo: 80, hi: 89 },
  { name: "Nacho Fernández", club: "Atlético-MG", year: 2021, fame: 4, lo: 79, hi: 88 },
  { name: "Zé Rafael", club: "Palmeiras", year: 2022, fame: 3, lo: 68, hi: 78 },
  { name: "Aníbal Moreno", club: "Palmeiras", year: 2024, fame: 3, lo: 68, hi: 78 },
  { name: "Erick Pulgar", club: "Flamengo", year: 2023, fame: 3, lo: 68, hi: 78 },
  { name: "Gregore", club: "Botafogo", year: 2024, fame: 3, lo: 68, hi: 78 },
  { name: "Zaracho", club: "Atlético-MG", year: 2021, fame: 3, lo: 68, hi: 78 },
  { name: "Payet", club: "Vasco", year: 2023, fame: 3, lo: 70, hi: 79 },
  { name: "Martinelli", club: "Fluminense", year: 2023, fame: 3, lo: 68, hi: 78 },
  { name: "Saúl Ñíguez", club: "Flamengo", year: 2025, fame: 3, lo: 68, hi: 78 },
  { name: "Matheus Henrique", club: "Cruzeiro", year: 2024, fame: 3, lo: 68, hi: 78 },
  { name: "Caio Alexandre", club: "Bahia", year: 2024, fame: 3, lo: 68, hi: 78 },
  { name: "Terans", club: "Athletico-PR", year: 2022, fame: 3, lo: 68, hi: 78 },
  { name: "Erick", club: "Athletico-PR", year: 2022, fame: 3, lo: 68, hi: 78 },
  { name: "Lucas Evangelista", club: "Red Bull Bragantino", year: 2023, fame: 3, lo: 68, hi: 78 },
  { name: "Battaglia", club: "Atlético-MG", year: 2024, fame: 3, lo: 68, hi: 78 },
  { name: "Lucas Romero", club: "Cruzeiro", year: 2024, fame: 3, lo: 68, hi: 78 },
  { name: "Christian", club: "Cruzeiro", year: 2025, fame: 3, lo: 68, hi: 78 },
  { name: "Pablo Maia", club: "São Paulo", year: 2023, fame: 3, lo: 70, hi: 81, promessa: true },
  { name: "Rodrigo Nestor", club: "São Paulo", year: 2023, fame: 3, lo: 70, hi: 81, promessa: true },
  { name: "Patrick de Paula", club: "Palmeiras", year: 2020, fame: 3, lo: 70, hi: 81, promessa: true },
  { name: "Gabriel Menino", club: "Palmeiras", year: 2020, fame: 3, lo: 70, hi: 81, promessa: true },
  { name: "Alexsander", club: "Fluminense", year: 2023, fame: 3, lo: 70, hi: 81, promessa: true },
  { name: "Igor Gomes", club: "São Paulo", year: 2021, fame: 1, lo: 55, hi: 66 },
  { name: "Matías Rojas", club: "Corinthians", year: 2023, fame: 1, lo: 55, hi: 66 },
  { name: "Medel", club: "Vasco", year: 2023, fame: 1, lo: 55, hi: 66 },
  { name: "Thaciano", club: "Bahia", year: 2023, fame: 1, lo: 55, hi: 66 },
  { name: "Alex Santana", club: "Athletico-PR", year: 2022, fame: 1, lo: 55, hi: 66 },
]
const L51_BR_ATA: C[] = [
  { name: "Savarino", club: "Botafogo", year: 2024, fame: 3, lo: 68, hi: 78 },
  { name: "Júnior Santos", club: "Botafogo", year: 2024, fame: 3, lo: 68, hi: 78 },
  { name: "Samuel Lino", club: "Flamengo", year: 2025, fame: 3, lo: 68, hi: 78 },
  { name: "Canobbio", club: "Athletico-PR", year: 2023, fame: 3, lo: 68, hi: 78 },
  { name: "Diego Costa", club: "Atlético-MG", year: 2021, fame: 3, lo: 68, hi: 78 },
  { name: "Lucero", club: "Fortaleza", year: 2024, fame: 3, lo: 68, hi: 78 },
  { name: "Moisés", club: "Fortaleza", year: 2023, fame: 3, lo: 68, hi: 78 },
  { name: "Mendoza", club: "Ceará", year: 2022, fame: 3, lo: 68, hi: 78 },
  { name: "Serna", club: "Fluminense", year: 2025, fame: 3, lo: 68, hi: 78 },
  { name: "Rafael Navarro", club: "Atlético-MG", year: 2025, fame: 3, lo: 68, hi: 78 },
  { name: "Marcos Leonardo", club: "Santos", year: 2023, fame: 3, lo: 70, hi: 81, promessa: true },
  { name: "Gabriel Veron", club: "Palmeiras", year: 2020, fame: 3, lo: 70, hi: 81, promessa: true },
  { name: "Kauã Elias", club: "Fluminense", year: 2024, fame: 3, lo: 70, hi: 81, promessa: true },
  { name: "Breno Lopes", club: "Palmeiras", year: 2020, fame: 1, lo: 55, hi: 66 },
  { name: "Eduardo Vargas", club: "Atlético-MG", year: 2021, fame: 1, lo: 55, hi: 66 },
  { name: "Pedro Raul", club: "Goiás", year: 2021, fame: 1, lo: 55, hi: 66 },
  { name: "Douglas Costa", club: "Grêmio", year: 2021, fame: 1, lo: 55, hi: 66 },
  { name: "Eduardo Sasha", club: "Red Bull Bragantino", year: 2023, fame: 1, lo: 55, hi: 66 },
  { name: "Thiago Borbas", club: "Red Bull Bragantino", year: 2024, fame: 1, lo: 55, hi: 66 },
  { name: "Saulo Mineiro", club: "Ceará", year: 2023, fame: 1, lo: 55, hi: 66 },
  { name: "Luan Cândido", club: "Red Bull Bragantino", year: 2023, fame: 1, lo: 55, hi: 66 },
]
export const CATALOG: Record<Sector, C[]> = { GOL: [...GOL, ...NOVOS_BR_GOL, ...NOVOS_BR2_GOL, ...L29_BR_GOL, ...L31_BR_GOL, ...L33_BR_GOL, ...L37_BR_GOL, ...L45_BR_GOL, ...L48_BR_GOL, ...L50_BR_GOL, ...L51_BR_GOL], LAT: [...LAT, ...NOVOS_BR_LAT, ...NOVOS_BR2_LAT, ...NOVOS_BR3_LAT, ...L24_BR_LAT, ...L27_BR_LAT, ...L29_BR_LAT, ...L31_BR_LAT, ...L33_BR_LAT, ...L37_BR_LAT, ...L45_BR_LAT, ...L48_BR_LAT, ...L50_BR_LAT, ...L51_BR_LAT], ZAG: [...ZAG, ...NOVOS_BR_ZAG, ...NOVOS_BR2_ZAG, ...NOVOS_BR3_ZAG, ...L24_BR_ZAG, ...L31_BR_ZAG, ...L33_BR_ZAG, ...L34_BR_ZAG, ...L45_BR_ZAG, ...L48_BR_ZAG, ...L50_BR_ZAG, ...L51_BR_ZAG], MEI: [...MEI, ...NOVOS_BR_MEI, ...NOVOS_BR2_MEI, ...NOVOS_BR3_MEI, ...L24_BR_MEI, ...L27_BR_MEI, ...L28_BR_MEI, ...L29_BR_MEI, ...L30_BR_MEI, ...L33_BR_MEI, ...L34_BR_MEI, ...L39_BR_MEI, ...L45_BR_MEI, ...L48_BR_MEI, ...L50_BR_MEI, ...L51_BR_MEI], ATA: [...ATA, ...NOVOS_BR_ATA, ...NOVOS_BR2_ATA, ...NOVOS_BR3_ATA, ...L27_BR_ATA, ...L29_BR_ATA, ...L31_BR_ATA, ...L33_BR_ATA, ...L37_BR_ATA, ...L43_BR_ATA, ...L45_BR_ATA, ...L48_BR_ATA, ...L50_BR_ATA, ...L51_BR_ATA] }

// ─── BARALHO ALTERNATIVO: AUGES DA LIGA EUROPA ───────────────────────
// Baralho paralelo, escolhido no início (partida rápida / carreira). Mesmas
// categorias do brasileiro: 5=LENDA, 4=CRAQUE, 3/2=BOM JOGADOR, 1=FOI
// PROFISSIONAL, `promessa` = 💎, `folk` = 🃏. Craques mundiais no auge no
// clube europeu. Os dois baralhos NUNCA se misturam numa mesma partida.
const GOL_EU: C[] = [
  { name: "Ter Stegen", club: "Barcelona", year: 2019, fame: 4, lo: 83, hi: 89 },
  { name: "Massimo Taibi (o frango do United)", club: "Man United", year: 1999, fame: 1, lo: 47, hi: 63, folk: true, bio: "O goleiro que deixou a bola passar por baixo do corpo no Old Trafford — 4 jogos e adeus. Flop lendário." },
  { name: "Lev Yashin", club: "Dínamo de Moscou", year: 1963, fame: 5, lo: 92, hi: 97 },
  { name: "Gianluigi Buffon", club: "Juventus", year: 2006, fame: 5, lo: 92, hi: 97 },
  { name: "Iker Casillas", club: "Real Madrid", year: 2010, fame: 5, lo: 90, hi: 95 },
  { name: "Oliver Kahn", club: "Bayern", year: 2002, fame: 5, lo: 90, hi: 95 },
  { name: "Manuel Neuer", club: "Bayern", year: 2014, fame: 5, lo: 90, hi: 95 },
  { name: "Dino Zoff", club: "Juventus", year: 1978, fame: 5, lo: 90, hi: 95 },
  { name: "Peter Schmeichel", club: "Man United", year: 1999, fame: 5, lo: 89, hi: 95 },
  { name: "Petr Čech", club: "Chelsea", year: 2005, fame: 5, lo: 90, hi: 96 },
  { name: "Thibaut Courtois", club: "Real Madrid", year: 2022, fame: 5, lo: 86, hi: 93 },
  { name: "Jan Oblak", club: "Atlético de Madrid", year: 2019, fame: 4, lo: 85, hi: 91 },
  { name: "Gianluigi Donnarumma", club: "PSG", year: 2023, fame: 4, lo: 82, hi: 88 },
  { name: "Dida", club: "Milan", year: 2007, fame: 5, lo: 89, hi: 96 },
  { name: "Fabien Barthez", club: "Man United", year: 2000, fame: 4, lo: 78, hi: 86 },
  { name: "Víctor Valdés", club: "Barcelona", year: 2011, fame: 4, lo: 78, hi: 86 },
  { name: "Pepe Reina", club: "Liverpool", year: 2009, fame: 4, lo: 80, hi: 87 },
  { name: "Júlio César", club: "Inter", year: 2010, fame: 4, lo: 86, hi: 92 },
  { name: "Alisson", club: "Liverpool", year: 2019, fame: 4, lo: 86, hi: 92 },
  { name: "Ederson", club: "Man City", year: 2019, fame: 4, lo: 83, hi: 89 },
  { name: "David Seaman", club: "Arsenal", year: 1998, fame: 4, lo: 80, hi: 87 },
  { name: "Jens Lehmann", club: "Arsenal", year: 2006, fame: 4, lo: 79, hi: 86 },
  { name: "Gordon Banks", club: "Leicester", year: 1966, fame: 5, lo: 90, hi: 95 },
  { name: "André Onana", club: "Inter", year: 2023, fame: 3, lo: 72, hi: 79 },
  { name: "Jerzy Dudek", club: "Liverpool", year: 2005, fame: 3, lo: 76, hi: 83, folk: true },
  { name: "Heurelho Gomes", club: "Tottenham", year: 2011, fame: 3, lo: 70, hi: 80, folk: true },
  { name: "Loris Karius", club: "Liverpool", year: 2018, fame: 3, lo: 66, hi: 80, folk: true },
  { name: "Keylor Navas", club: "Real Madrid", year: 2016, fame: 4, lo: 80, hi: 87, bio: "Tricampeão seguido da Champions no gol do Real — reflexo felino e frieza nas decisões." },
  { name: "Kepa", club: "Chelsea", year: 2019, fame: 3, lo: 72, hi: 80, folk: true, bio: "O goleiro mais caro da HISTÓRIA — eternizado por se recusar a ser substituído na final da Copa da Liga. Cinema." },
  { name: "Edwin van der Sar", club: "Man United", year: 2009, fame: 5, lo: 89, hi: 95, bio: "O holandês gigante do United campeão da Champions — recorde de minutos sem tomar gol e frieza total nas decisões." },
  { name: "Jordan Pickford", club: "Everton", year: 2018, fame: 3, lo: 73, hi: 81, bio: "Goleiro titular da Inglaterra — explosivo, bom de pênalti e sempre no meio de uma treta. Herói e vilão na mesma tarde." },
  { name: "Doni", club: "Roma", year: 2008, fame: 3, lo: 69, hi: 77, bio: "Goleiro brasileiro que fez carreira sólida na Roma antes de passar pelo Liverpool — reflexo firme na Série A." },
  { name: "Emiliano “Dibu” Martínez", club: "Aston Villa", year: 2023, fame: 4, lo: 83, hi: 89, bio: "Arqueiro argentino campeão do mundo em 2022 — luva de ouro, pegador de pênalti e provocador nato, herói na final e nas disputas." },
  { name: "Mike Maignan", club: "Milan", year: 2022, fame: 4, lo: 80, hi: 86, bio: "Goleiro francês de reflexo felino e saída de bola moderna — pilar do Milan campeão italiano de 2022." },
  { name: "Hugo Lloris", club: "Tottenham", year: 2018, fame: 4, lo: 80, hi: 86, bio: "Capitão da França campeã do mundo em 2018 — reflexos rápidos e uma década de regularidade no Tottenham." },
  { name: "Wojciech Szczęsny", club: "Juventus", year: 2021, fame: 3, lo: 74, hi: 81, bio: "Goleiro polonês seguro e experiente — anos de regularidade na Juventus após despontar no Arsenal." },
  { name: "Joe Hart", club: "Man City", year: 2012, fame: 3, lo: 75, hi: 82, bio: "Goleiro nº1 da Inglaterra no auge — quatro Luvas de Ouro da Premier League e dois títulos ingleses pelo City (2012 e 2014), reflexo explosivo." },
  { name: "Vítor Baía", club: "Porto", year: 2004, fame: 4, lo: 78, hi: 85, bio: "Ídolo eterno do Porto — campeão da Champions de 2004 com Mourinho e da Copa da UEFA; um dos maiores goleiros da história de Portugal." },
  { name: "Tim Howard", club: "Everton", year: 2014, fame: 3, lo: 74, hi: 81, bio: "Paredão americano do Everton — eternizado pelas 16 defesas contra a Bélgica na Copa de 2014, recorde do Mundial. Antes, FA Cup pelo United." },
  { name: "Rui Patrício", club: "Sporting", year: 2018, fame: 3, lo: 73, hi: 81, bio: "Paredão da Euro 2016 — o goleiro do único título de Portugal, frieza de monge." },
  { name: "Hans van Breukelen", club: "PSV", year: 1988, fame: 4, lo: 80, hi: 86, bio: "Pegou o pênalti que deu a Euro 88 à Holanda — provocador oficial das traves." },
  { name: "David Ospina", club: "Arsenal", year: 2015, fame: 3, lo: 69, hi: 77, bio: "O goleiro eterno da Colômbia — voava em Londres e na seleção com a mesma calma." },
  { name: "Fernando Muslera", club: "Lazio", year: 2010, fame: 3, lo: 71, hi: 80, bio: "Revelado na Lazio antes de virar lenda turca — reflexo elástico e cara de bravo." },
  { name: "Claudio Bravo", club: "Barcelona", year: 2015, fame: 3, lo: 75, hi: 82, bio: "Capitão chileno bicampeão da América — saía jogando com os pés antes de virar moda." },
  { name: "Jean-Marie Pfaff", club: "Bayern", year: 1986, fame: 4, lo: 78, hi: 85, bio: "Showman-goleiro do Bayern penta — eleito melhor do mundo em 87, carisma de programa de auditório." },
  { name: "Brad Friedel", club: "Blackburn", year: 2004, fame: 4, lo: 76, hi: 86, bio: "O muro americano da Premier League — 310 jogos seguidos sem faltar um, reflexos de gato e até gol marcado. Respeito eterno na Inglaterra." },
]
const LAT_EU: C[] = [
  { name: "Lilian Thuram", club: "Juventus", year: 2002, fame: 5, lo: 88, hi: 94 },
  { name: "Leighton Baines", club: "Everton", year: 2012, fame: 3, lo: 75, hi: 83, bio: "Lateral-esquerdo inglês de cruzamento e falta afiados — xodó do Everton." },
  { name: "Lucas Digne", club: "Everton", year: 2020, fame: 3, lo: 74, hi: 82 },
  { name: "Marcel Schmelzer", club: "Dortmund", year: 2013, fame: 3, lo: 67, hi: 79 },
  { name: "Łukasz Piszczek", club: "Dortmund", year: 2013, fame: 3, lo: 74, hi: 82, bio: "Lateral-direito polonês incansável do Dortmund campeão alemão." },
  { name: "Benjamin Mendy", club: "Man City", year: 2018, fame: 3, lo: 69, hi: 80, bio: "Lateral-esquerdo francês veloz e potente na subida — campeão do mundo com a França em 2018 e peça do Manchester City de Guardiola quando livre de lesões." },
  { name: "Ali Maamar", club: "Anderlecht", year: 2025, fame: 3, lo: 62, hi: 74, bio: "Lateral-direito belga do Anderlecht — subiu da base ao time principal, forte na marcação e no apoio pela direita." },
  { name: "Michel Bastos", club: "Lyon", year: 2010, fame: 3, lo: 72, hi: 83, bio: "Canhoto versátil (lateral e meia) — auge no Lyon com cobranças de falta perfeitas; titular da Seleção na Copa de 2010." },
  { name: "Rafael (irmão do Fábio)", club: "Man United", year: 2013, fame: 3, lo: 69, hi: 80, bio: "Lateral-direito gêmeo revelado no Fluminense — chegou garoto ao Manchester United de Ferguson, raçudo e ofensivo, bicampeão inglês." },
  { name: "Fábio (irmão do Rafael)", club: "Man United", year: 2011, fame: 3, lo: 67, hi: 79, bio: "Lateral-esquerdo gêmeo, irmão do Rafael — do Fluminense direto pro Manchester United bicampeão, com boa sequência depois no Cardiff." },
  { name: "Júnior", club: "Parma", year: 2002, fame: 3, lo: 69, hi: 79, bio: "Lateral-esquerdo brasileiro que brilhou no Parma (vice da Serie A e Copa Itália 2002) — reserva do penta em 2002. Antes, Palmeiras campeão da Libertadores de 99." },
  { name: "Carvajal", club: "Real Madrid", year: 2022, fame: 4, lo: 81, hi: 88 },
  { name: "Cucurella", club: "Chelsea", year: 2024, fame: 3, lo: 71, hi: 79 },
  { name: "Míchel Salgado", club: "Real Madrid", year: 2003, fame: 3, lo: 74, hi: 81 },
  { name: "Ivanović", club: "Chelsea", year: 2012, fame: 3, lo: 75, hi: 82 },
  { name: "Danilo", club: "Juventus", year: 2023, fame: 3, lo: 75, hi: 82, bio: "Lateral e zagueiro versátil, capitão da Juventus e da Seleção — leitura de jogo e liderança. Craque na Europa após surgir no Santos. (Não confundir com o volante Danilo do Corinthians!)" },
  { name: "Abel Ferreira", club: "Sporting", year: 2007, fame: 1, lo: 50, hi: 66, folk: true },
  { name: "Paolo Maldini", club: "Milan", year: 1994, fame: 5, lo: 92, hi: 97 },
  { name: "Roberto Carlos", club: "Real Madrid", year: 2002, fame: 5, lo: 90, hi: 95 },
  { name: "Cafu", club: "Milan", year: 2004, fame: 5, lo: 90, hi: 95 },
  { name: "Philipp Lahm", club: "Bayern", year: 2013, fame: 5, lo: 90, hi: 95 }, // 👑 promovido a LENDA (pedido do Diego 04/08): capitão da tríplice do Bayern 2013 e campeão do mundo em 2014
  { name: "Dani Alves", club: "Barcelona", year: 2011, fame: 5, lo: 89, hi: 95 },
  { name: "Javier Zanetti", club: "Inter", year: 2000, fame: 5, lo: 88, hi: 94 },
  { name: "Maicon", club: "Inter", year: 2010, fame: 4, lo: 86, hi: 92 },
  { name: "Marcelo", club: "Real Madrid", year: 2017, fame: 5, lo: 89, hi: 95 },
  { name: "Ashley Cole", club: "Chelsea", year: 2008, fame: 5, lo: 88, hi: 94 },
  { name: "Jordi Alba", club: "Barcelona", year: 2015, fame: 4, lo: 82, hi: 88 },
  { name: "Bixente Lizarazu", club: "Bayern", year: 2001, fame: 4, lo: 81, hi: 87 },
  { name: "Patrice Evra", club: "Man United", year: 2009, fame: 4, lo: 78, hi: 86 },
  { name: "Gary Neville", club: "Man United", year: 2000, fame: 3, lo: 75, hi: 82 },
  { name: "João Cancelo", club: "Man City", year: 2022, fame: 4, lo: 84, hi: 90 },
  { name: "Trent Alexander-Arnold", club: "Liverpool", year: 2020, fame: 4, lo: 84, hi: 90 },
  { name: "Maxwell", club: "PSG", year: 2014, fame: 3, lo: 75, hi: 82 },
  { name: "Sylvinho", club: "Barcelona", year: 2005, fame: 3, lo: 71, hi: 79 },
  { name: "Alphonso Davies", club: "Bayern", year: 2021, fame: 4, lo: 78, hi: 86 },
  { name: "Juliano Belletti", club: "Barcelona", year: 2006, fame: 3, lo: 75, hi: 82, folk: true },
  { name: "Fábio Grosso", club: "Palermo", year: 2006, fame: 3, lo: 75, hi: 83 },
  { name: "Éric Abidal", club: "Barcelona", year: 2011, fame: 4, lo: 78, hi: 86, bio: "Lateral do Barça de Guardiola que venceu um câncer e voltou pra levantar a Champions de capitão — futebol e vida gigantes." },
  { name: "Gianluca Zambrotta", club: "Juventus", year: 2006, fame: 4, lo: 80, hi: 87, bio: "Lateral das duas pontas, campeão do mundo com a Itália em 2006 — técnica e pulmão de elite." },
  { name: "Theo Hernández", club: "Milan", year: 2022, fame: 4, lo: 81, hi: 88, bio: "Trator da esquerda do Milan campeão de 2022 — arrancadas de 70 metros que viraram marca registrada." },
  { name: "Achraf Hakimi", club: "PSG", year: 2023, fame: 4, lo: 81, hi: 88, bio: "Foguete marroquino da direita — velocidade absurda e chegada de atacante, herói do Marrocos na Copa." },
  { name: "Andrew Robertson", club: "Liverpool", year: 2019, fame: 4, lo: 82, hi: 89, bio: "Incansável da esquerda do Liverpool campeão da Champions e da Premier — cruzamento na cabeça o jogo inteiro." },
  { name: "César Azpilicueta", club: "Chelsea", year: 2017, fame: 4, lo: 77, hi: 85, bio: "O capitão-faz-tudo do Chelsea — lateral dos dois lados e zagueiro, intocável no título inglês de 2017 e campeão da Champions." },
  { name: "Royston Drenthe", club: "Real Madrid", year: 2008, fame: 1, lo: 52, hi: 68, folk: true, bio: "A promessa galáctica que trocou o Bernabéu pelo rap — talento de sobra, foco nem tanto. Folclore mundial." },
  { name: "Pablo Armero", club: "Napoli", year: 2013, fame: 1, lo: 50, hi: 66, bio: "O colombiano da dancinha — memes, sorriso e um futebol que oscilava entre Seleção e resenha." },
  { name: "Benjamin Pavard", club: "Bayern", year: 2020, fame: 4, lo: 80, hi: 87, bio: "Lateral-direito francês campeão da Champions pelo Bayern — eternizado pelo golaço de voleio na Copa de 2018." },
  { name: "Giovanni van Bronckhorst", club: "Barcelona", year: 2006, fame: 3, lo: 75, hi: 82, bio: "Lateral-esquerdo holandês campeão da Champions pelo Barça — canhota afiada na bola parada e vice do Mundial de 2010 com a Holanda." },
  { name: "Gonzalo Montiel", club: "Sevilla", year: 2023, fame: 3, lo: 72, hi: 80, bio: "Lateral-direito argentino — bateu o pênalti que deu a Copa do Mundo de 2022, e faturou a Europa League pelo Sevilla." },
  { name: "Nicolás Tagliafico", club: "Ajax", year: 2019, fame: 3, lo: 72, hi: 80, bio: "Lateral-esquerdo argentino raçudo — titular do Ajax semifinalista da Champions de 2019 e campeão do mundo em 2022." },
  { name: "Marcos Acuña", club: "Sevilla", year: 2023, fame: 3, lo: 69, hi: 79, bio: "‘Huevo’ — lateral/ala esquerdo de pulmão infinito e cruzamento afiado, ídolo do Sevilla e campeão do mundo com a Argentina." },
  { name: "Lionel Scaloni", club: "Deportivo La Coruña", year: 2004, fame: 3, lo: 67, hi: 79, bio: "Antes de ser o técnico campeão do mundo, foi lateral-direito raçudo — ídolo do Deportivo La Coruña que brigou pela Champions." },
  { name: "Joshua Kimmich", club: "Bayern", year: 2020, fame: 4, lo: 83, hi: 89, bio: "Alemão versátil e cerebral — lateral e volante de passe milimétrico, peça do Bayern da tríplice coroa de 2020." },
  { name: "Douglas", club: "Barcelona", year: 2015, fame: 1, lo: 52, hi: 68, folk: true, bio: "Lateral-direito brasileiro que o Barça contratou e mal usou — virou símbolo do reforço que não vingou no Camp Nou." },
  { name: "Fábio Coentrão", club: "Real Madrid", year: 2012, fame: 3, lo: 74, hi: 83, bio: "Lateral-esquerdo português no auge — revelou-se no Benfica e virou titular do Real Madrid (La Liga 2012, Champions de 2014), fôlego e chegada ao ataque." },
  { name: "Arbeloa", club: "Real Madrid", year: 2012, fame: 3, lo: 70, hi: 79, bio: "Lateral versátil espanhol — campeão do mundo (2010), da Euro (2008 e 2012) e da Champions de 2014 pelo Real Madrid; marcação firme e experiência." },
  { name: "Capdevila", club: "Villarreal", year: 2010, fame: 3, lo: 72, hi: 80, bio: "Lateral-esquerdo campeão do mundo (2010) e da Euro (2008) pela Espanha — titular na base do Villarreal, cruzamento afiado." },
  { name: "Cuadrado", club: "Juventus", year: 2020, fame: 3, lo: 73, hi: 82, bio: "Colombiano habilidoso reconvertido em ala/lateral-direito — anos de Juventus multicampeã italiana, drible e cruzamento pela direita." },
  { name: "Emerson Royal", club: "Tottenham", year: 2023, fame: 1, lo: 59, hi: 73, bio: "Lateral-direito brasileiro que rodou a Europa — despontou no Betis, passou pelo Barcelona e teve sequência no Tottenham na Premier League." },
  { name: "Kyle Walker", club: "Man City", year: 2018, fame: 4, lo: 78, hi: 86, bio: "O lateral mais veloz da Premier: recuperava qualquer contra-ataque na base do foguete." },
  { name: "Antonio Cabrini", club: "Juventus", year: 1982, fame: 4, lo: 81, hi: 87, bio: "'Bell'Antonio' — lateral-galã campeão do mundo em 82, esquerda finíssima da Juve multicampeã." },
  { name: "Andreas Brehme", club: "Inter", year: 1990, fame: 4, lo: 83, hi: 89, bio: "Batia com as duas pernas igual. Fez o pênalti que deu a Copa de 90 pra Alemanha — frieza de cirurgião." },
  { name: "Christian Ziege", club: "Bayern", year: 1996, fame: 3, lo: 71, hi: 79, bio: "Esquerda de ferro do Bayern e da Alemanha da Euro 96 — cruzamento e falta venenosa." },
  { name: "Paulo Ferreira", club: "Chelsea", year: 2005, fame: 3, lo: 71, hi: 79, bio: "Contratado pelo Mourinho, bicampeão inglês — o lateral que nunca reclamava e nunca falhava." },
  { name: "Raphaël Guerreiro", club: "Dortmund", year: 2016, fame: 3, lo: 74, hi: 82, bio: "Lateral-meia de pé de veludo — cruzava, batia falta e ainda fazia gol de camisa 10." },
  { name: "Ruud Krol", club: "Ajax", year: 1974, fame: 4, lo: 81, hi: 88, bio: "O lateral do Carrossel Holandês — defendia, armava e ditava o futebol total de Cruyff." },
  { name: "Daley Blind", club: "Ajax", year: 2019, fame: 3, lo: 70, hi: 78, bio: "Filho do Danny, canhota pensante — jogava de lateral, zagueiro e volante SEM correr (genética)." },
  { name: "Santiago Arias", club: "PSV", year: 2018, fame: 3, lo: 64, hi: 76, bio: "Lateral-motorzinho colombiano campeão holandês — subia e descia a linha o jogo inteiro." },
  { name: "Martín Cáceres", club: "Juventus", year: 2012, fame: 3, lo: 65, hi: 77, bio: "'El Pelado' — lateral-zagueiro de carrinho voador, sempre convocado, sempre lesionado, sempre voltando." },
  { name: "Maxi Pereira", club: "Benfica", year: 2011, fame: 3, lo: 74, hi: 82, bio: "'El Mono' — dez anos de Benfica correndo a linha direita como se não houvesse amanhã." },
  { name: "Thomas Meunier", club: "PSG", year: 2018, fame: 3, lo: 64, hi: 76, bio: "Lateral-avião belga — cruzamento forte e chegada de surpresa na área." },
  { name: "Timothy Castagne", club: "Leicester", year: 2021, fame: 3, lo: 63, hi: 75, bio: "Lateral dos dois lados — motorzinho da geração dourada belga." },
  { name: "DaMarcus Beasley", club: "PSV", year: 2005, fame: 3, lo: 64, hi: 76, bio: "4 Copas do Mundo — o único americano a tanto, correndo a esquerda a 100 por hora." },
  { name: "Lee Young-pyo", club: "Tottenham", year: 2006, fame: 3, lo: 63, hi: 75, bio: "Lateral-relâmpago da geração coreana de 2002 — subia a esquerda de Seul a Londres." },
  { name: "Eric Gerets", club: "PSV", year: 1988, fame: 4, lo: 76, hi: 86, bio: "O 'Leão de Rekem' — capitão do PSV campeão europeu de 88, lateral que marcava no grito e na raça." },
  { name: "Jordan Lukaku", club: "Lazio", year: 2017, fame: 1, lo: 50, hi: 66, folk: true, bio: "O irmão do Lukaku — a genética foi quase toda pro Romelu, mas ele lutou bonito na Lazio." },
  { name: "Jean Beausejour", club: "Birmingham", year: 2011, fame: 3, lo: 62, hi: 74, bio: "Lateral chileno de duas Américas seguidas campeãs (2015/16) — cruzamento certeiro e pulmão infinito." },
  { name: "Cha Du-ri", club: "Celtic", year: 2010, fame: 3, lo: 62, hi: 74, bio: "Filho do lendário Cha Bum-kun — trator coreano pela direita no Celtic, correndo como se devesse dinheiro." },
  { name: "Park Joo-ho", club: "Dortmund", year: 2015, fame: 3, lo: 62, hi: 74, bio: "Lateral coreano do Dortmund — hoje mais famoso pelos filhos fofos na TV do que pelos cruzamentos, e tá tudo bem." },
  { name: "Camilo Zúñiga", club: "Napoli", year: 2013, fame: 3, lo: 64, hi: 76, bio: "Lateral colombiano voador do Napoli — no Brasil, tristemente eterno pela joelhada em Neymar em 2014. Perdão nunca. 😤" },
  { name: "Álvaro Pereira", club: "Inter", year: 2012, fame: 3, lo: 67, hi: 79, bio: "'Palito' — lateral uruguaio de garra charrúa pura, campeão da América de 2011 e depois guerreiro no São Paulo." },
  { name: "Steve Cherundolo", club: "Hannover", year: 2010, fame: 3, lo: 64, hi: 76, bio: "O 'Prefeito de Hannover' — 15 anos de clube único na Alemanha, tão querido que a cidade o adotou de vez." },
]
const ZAG_EU: C[] = [
  { name: "Matthias Ginter", club: "Mönchengladbach", year: 2019, fame: 3, lo: 73, hi: 81 },
  { name: "Presnel Kimpembe", club: "PSG", year: 2020, fame: 3, lo: 73, hi: 81, bio: "Zagueiro francês da base do PSG — campeão do mundo em 2018." },
  { name: "Taribo West", club: "Inter", year: 1998, fame: 3, lo: 66, hi: 78, bio: "Zagueiro nigeriano de marcação dura e cabelo inconfundível — muralha na Inter e no Milan." },
  { name: "Pau Torres", club: "Villarreal", year: 2021, fame: 3, lo: 74, hi: 81, bio: "Zagueiro espanhol canhoto de saída de bola elegante — peça do Villarreal campeão da Europa League e da seleção da Espanha, depois no Aston Villa." },
  { name: "Armando Obispo", club: "PSV", year: 2023, fame: 3, lo: 63, hi: 75, bio: "Zagueiro holandês do PSV — subiu da base ao time principal, forte no jogo aéreo e na saída de bola." },
  { name: "Frank de Boer", club: "Ajax", year: 1995, fame: 4, lo: 80, hi: 87, bio: "Zagueiro holandês elegante e canhoto — capitão do Ajax campeão da Europa em 1995, depois no Barcelona; recordista de jogos pela Holanda e mestre no passe longo." },
  { name: "Luisão", club: "Benfica", year: 2010, fame: 4, lo: 80, hi: 87, bio: "Zagueiro brasileiro — capitão e maior campeão da história do Benfica (20 títulos em 15 anos), líder na defesa e fortíssimo no jogo aéreo; campeão da Copa América de 2004 pelo Brasil." },
  { name: "Maguire", club: "Man United", year: 2019, fame: 3, lo: 69, hi: 77 },
  { name: "Matip", club: "Liverpool", year: 2019, fame: 3, lo: 74, hi: 81 },
  { name: "Gabriel Magalhães", club: "Arsenal", year: 2024, fame: 3, lo: 75, hi: 82 },
  { name: "Bremer", club: "Juventus", year: 2023, fame: 3, lo: 75, hi: 82 },
  { name: "Dante (o do 7 a 1)", club: "Bayern", year: 2014, fame: 3, lo: 74, hi: 81, folk: true, bio: "O eterno lembrete do 7 a 1 — a arquibancada nunca deixou passar. Folclore puro." },
  { name: "Winston Bogarde (a lenda do banco)", club: "Chelsea", year: 2002, fame: 1, lo: 47, hi: 63, folk: true, bio: "Passou 4 anos no Chelsea faturando fortunas e mal entrou em campo — ficou só pelo salário. Lenda do banco." },
  { name: "Franz Beckenbauer", club: "Bayern", year: 1974, fame: 5, lo: 94, hi: 98 },
  { name: "Franco Baresi", club: "Milan", year: 1989, fame: 5, lo: 92, hi: 97 },
  { name: "Fabio Cannavaro", club: "Real Madrid", year: 2006, fame: 5, lo: 91, hi: 96 },
  { name: "Sergio Ramos", club: "Real Madrid", year: 2014, fame: 5, lo: 91, hi: 96 },
  { name: "Alessandro Nesta", club: "Milan", year: 2004, fame: 5, lo: 90, hi: 96 },
  { name: "Thiago Silva", club: "Milan", year: 2011, fame: 5, lo: 89, hi: 95 },
  { name: "Carles Puyol", club: "Barcelona", year: 2010, fame: 5, lo: 89, hi: 95 },
  { name: "Virgil van Dijk", club: "Liverpool", year: 2019, fame: 5, lo: 86, hi: 92 },
  { name: "Nemanja Vidić", club: "Man United", year: 2009, fame: 5, lo: 88, hi: 94 },
  { name: "Rio Ferdinand", club: "Man United", year: 2008, fame: 5, lo: 88, hi: 94 },
  { name: "John Terry", club: "Chelsea", year: 2007, fame: 5, lo: 88, hi: 94 },
  { name: "Gerard Piqué", club: "Barcelona", year: 2011, fame: 5, lo: 85, hi: 91, bio: "Zagueiro do Barcelona campeão da Champions em 2011. Pelo clube, conquistou 30 títulos, incluindo três Champions e oito Ligas. Pela Espanha, ganhou a Copa de 2010 e a Euro de 2012." },
  { name: "Lúcio", club: "Inter", year: 2010, fame: 5, lo: 88, hi: 94 },
  { name: "Jaap Stam", club: "Man United", year: 1999, fame: 4, lo: 85, hi: 91 },
  { name: "Marcel Desailly", club: "Milan", year: 1994, fame: 5, lo: 89, hi: 95 },
  { name: "Walter Samuel", club: "Inter", year: 2010, fame: 4, lo: 81, hi: 87 },
  { name: "Jamie Carragher", club: "Liverpool", year: 2007, fame: 4, lo: 77, hi: 85 },
  { name: "Pepe", club: "Real Madrid", year: 2012, fame: 4, lo: 78, hi: 86, folk: true, bio: "O zagueiro mais durão (e polêmico) do Real. Raça, marcação feroz e longevidade absurda." },
  { name: "Aldair", club: "Roma", year: 1994, fame: 4, lo: 83, hi: 89 },
  { name: "Giorgio Chiellini", club: "Juventus", year: 2015, fame: 4, lo: 86, hi: 92 },
  { name: "Leonardo Bonucci", club: "Juventus", year: 2016, fame: 4, lo: 83, hi: 89 },
  { name: "Vincent Kompany", club: "Man City", year: 2012, fame: 4, lo: 83, hi: 89 },
  { name: "Diego Godín", club: "Atlético de Madrid", year: 2016, fame: 4, lo: 85, hi: 91 },
  { name: "Mats Hummels", club: "Bayern", year: 2016, fame: 4, lo: 83, hi: 89 },
  { name: "David Luiz", club: "Chelsea", year: 2012, fame: 4, lo: 83, hi: 89 },
  { name: "Alessandro Costacurta", club: "Milan", year: 1994, fame: 4, lo: 78, hi: 85 },
  { name: "Sol Campbell", club: "Arsenal", year: 2004, fame: 4, lo: 78, hi: 86 },
  { name: "Bobby Moore", club: "West Ham", year: 1966, fame: 5, lo: 92, hi: 97 },
  { name: "Daniel Passarella", club: "Fiorentina", year: 1985, fame: 5, lo: 88, hi: 94 },
  { name: "Matthijs de Ligt", club: "Ajax", year: 2019, fame: 4, lo: 78, hi: 87, promessa: true },
  { name: "Marco Materazzi", club: "Inter", year: 2006, fame: 4, lo: 82, hi: 89, folk: true },
  { name: "Fernando Hierro", club: "Real Madrid", year: 1998, fame: 5, lo: 88, hi: 94 },
  { name: "Phil Jones", club: "Man United", year: 2014, fame: 3, lo: 71, hi: 78, folk: true },
  { name: "Titus Bramble", club: "Newcastle", year: 2005, fame: 1, lo: 55, hi: 71, folk: true },
  { name: "Ricardo Carvalho", club: "Chelsea", year: 2005, fame: 4, lo: 82, hi: 88, bio: "Zagueiro cerebral do Chelsea de Mourinho — leitura de jogo cirúrgica, parceria clássica com Terry." },
  { name: "Kalidou Koulibaly", club: "Napoli", year: 2018, fame: 4, lo: 82, hi: 88, bio: "A muralha senegalesa do Napoli — força, velocidade e saída de bola de meia." },
  { name: "Rúben Dias", club: "Man City", year: 2021, fame: 4, lo: 83, hi: 89, bio: "Chegou e virou o chefe da defesa do City campeão — liderança lusitana de general." },
  { name: "Raphaël Varane", club: "Real Madrid", year: 2016, fame: 4, lo: 80, hi: 87, bio: "Elegância francesa no miolo do Real tetracampeão da Champions — campeão de tudo antes dos 30." },
  { name: "Sébastien Squillaci", club: "Arsenal", year: 2010, fame: 1, lo: 48, hi: 64, bio: "O francês que a torcida do Arsenal tenta esquecer — flop de grife, presença garantida em lista de piores contratações." },
  { name: "Jan Vertonghen", club: "Tottenham", year: 2017, fame: 4, lo: 80, hi: 86, bio: "Zagueiro belga canhoto do Tottenham — leitura de jogo, saída de bola e regularidade de elite por quase uma década." },
  { name: "Antonio Rüdiger", club: "Real Madrid", year: 2024, fame: 4, lo: 82, hi: 88, bio: "Zagueirão alemão de raça e velocidade — muralha do Real Madrid campeão da Champions e ex-pilar do Chelsea." },
  { name: "Aymeric Laporte", club: "Man City", year: 2021, fame: 4, lo: 79, hi: 86, bio: "Zagueiro canhoto de saída de bola refinada — peça dos títulos do City de Guardiola antes de defender a Espanha." },
  { name: "José María Giménez", club: "Atlético de Madrid", year: 2019, fame: 3, lo: 74, hi: 81, bio: "Zagueiro uruguaio de marcação feroz e jogo aéreo — parceria histórica com Godín na muralha do Atlético de Simeone." },
  { name: "Lisandro Martínez", club: "Man United", year: 2023, fame: 3, lo: 74, hi: 81, bio: "‘Carnicero’ — zagueiro-canhoto argentino baixinho e brabo, campeão do mundo em 2022 e muralha raçuda do Manchester United." },
  { name: "Nicolás Otamendi", club: "Man City", year: 2018, fame: 4, lo: 80, hi: 87, bio: "‘General’ argentino de marcação truculenta — bicampeão inglês pelo City e pilar eterno da seleção campeã do mundo em 2022." },
  // 👑 VIROU LENDA por ordem do Diego (22/09): *"além desse Koeman zagueiro, quero
  //    que vire lenda"*. Ele cabe: 253 gols de zagueiro, campeão europeu de seleção
  //    em 88 e o gol do título de Wembley em 92. Nível subiu pra faixa de lenda.
  { name: "Ronald Koeman", club: "Barcelona", year: 1992, fame: 5, lo: 90, hi: 96, bio: "Zagueiro-artilheiro holandês de canhota canhão — fez o gol do primeiro título europeu do Barça de Cruyff em Wembley, 1992." },
  { name: "David Alaba", club: "Real Madrid", year: 2022, fame: 3, lo: 74, hi: 81, bio: "Austríaco versátil e canhoto — campeão da Champions pelo Bayern e pelo Real Madrid, zagueiro de saída de bola e bola parada." },
  { name: "William Saliba", club: "Arsenal", year: 2024, fame: 4, lo: 80, hi: 87, bio: "Zagueiro francês elegante e veloz — a muralha do Arsenal da nova era, leitura de jogo e saída de bola de sobra." },
  { name: "Jérôme Boateng", club: "Bayern", year: 2020, fame: 4, lo: 81, hi: 88, bio: "Zagueiro alemão forte e de lançamento preciso — campeão do mundo em 2014 e pilar do Bayern da tríplice coroa de 2020." },
  { name: "Upamecano", club: "Bayern", year: 2023, fame: 3, lo: 75, hi: 82, bio: "Zagueiro francês forte e veloz — pilar da defesa do Bayern e da Seleção Francesa; saída de bola moderna e recuperação no corpo a corpo." },
  { name: "Barzagli", club: "Juventus", year: 2015, fame: 4, lo: 80, hi: 86, bio: "Um terço da lendária BBC da Juventus (com Bonucci e Chiellini) — campeão do mundo em 2006 e muralha de vários Scudettos, marcação impecável." },
  { name: "Albiol", club: "Napoli", year: 2016, fame: 3, lo: 72, hi: 79, bio: "Zagueiro espanhol seguro e experiente — campeão do mundo em 2010, anos de regularidade no Real Madrid e no Napoli, posicionamento inteligente." },
  { name: "Rafa Márquez", club: "Barcelona", year: 2006, fame: 4, lo: 77, hi: 84, bio: "Zagueiro-capitão do México, elegante com a bola nos pés — bicampeão da Champions pelo Barça (2006 e 2009), líder em cinco Copas do Mundo." },
  { name: "Fernando Couto", club: "Lazio", year: 2000, fame: 4, lo: 77, hi: 85, bio: "Cabeleira ao vento e cabeçada firme — zagueiro-símbolo da geração de ouro portuguesa." },
  { name: "Mario Yepes", club: "PSG", year: 2005, fame: 3, lo: 71, hi: 80, bio: "Capitão-zagueiro elegante — dez anos segurando a defesa da Colômbia no peito e na raça." },
  { name: "Cristián Zapata", club: "Milan", year: 2015, fame: 3, lo: 63, hi: 75, bio: "Zagueiro-velocista do Milan — resolvia no carrinho o que a zaga deixava passar." },
  { name: "Paolo Montero", club: "Juventus", year: 1998, fame: 4, lo: 82, hi: 88, bio: "O zagueiro mais casca-grossa da Juve — recordista de expulsões E de respeito na Itália." },
  { name: "Sebastián Coates", club: "Sporting", year: 2019, fame: 3, lo: 70, hi: 78, bio: "Torre uruguaia capitã do Sporting — cabeceava nas duas áreas." },
  { name: "Gary Medel", club: "Inter", year: 2014, fame: 3, lo: 70, hi: 78, bio: "'El Pitbull' — 1,71m de zagueiro que mordia centroavante de 1,90m no lombo." },
  { name: "Toby Alderweireld", club: "Tottenham", year: 2018, fame: 3, lo: 73, hi: 81, bio: "Saída de bola de meia e lançamento de 50 metros na cabeça do atacante." },
  { name: "Kim Min-jae", club: "Napoli", year: 2023, fame: 4, lo: 81, hi: 88, bio: "'The Monster' — o muro do scudetto do Napoli: melhor zagueiro da Itália no ano." },
  { name: "Alexi Lalas", club: "Padova", year: 1994, fame: 3, lo: 62, hi: 74, folk: true, bio: "A barba ruiva mais famosa dos gramados — primeiro americano da Serie A, parecia um viking perdido no Calcio." },
  { name: "Oguchi Onyewu", club: "Milan", year: 2009, fame: 3, lo: 62, hi: 74, bio: "O 'Gooch' — armário americano de 1,93m que assinou com o Milan e uma vez brigou no treino com o Ibrahimović. Sobreviveu." },
  { name: "Daniel Van Buyten", club: "Bayern", year: 2010, fame: 3, lo: 70, hi: 78, bio: "Torre belga de 1,97m do Bayern — subia pra cabecear e o estádio inteiro prendia a respiração." },
  { name: "Héctor Moreno", club: "Real Sociedad", year: 2018, fame: 3, lo: 65, hi: 77, bio: "Zagueiro mexicano de elegância europeia — uma década segurando atacante graúdo na Espanha e na Holanda." },
]
const MEI_EU: C[] = [
  { name: "Joseph Minala (Benjamin Button)", club: "Lazio", year: 2014, fame: 1, lo: 47, hi: 63, folk: true, bio: "O 'Benjamin Button' do futebol — camaronês da base da Lazio que virou meme em 2014 por parecer ter 40 anos aos 17. A idade foi confirmada; o folclore ficou." },
  { name: "Payet", club: "Marseille", year: 2017, fame: 4, lo: 77, hi: 84 },
  { name: "Petit", club: "Arsenal", year: 1998, fame: 4, lo: 78, hi: 85 },
  { name: "Deschamps", club: "Juventus", year: 1998, fame: 4, lo: 79, hi: 86 },
  { name: "Xavi Simons", club: "RB Leipzig", year: 2024, fame: 3, lo: 74, hi: 82 },
  { name: "Warren Zaïre-Emery", club: "PSG", year: 2025, fame: 3, lo: 72, hi: 83, promessa: true },
  { name: "Vitinha", club: "PSG", year: 2025, fame: 4, lo: 83, hi: 89, bio: "Maestro português do PSG campeão da Europa — dita o ritmo do meio, quase não erra passe e foi pódio da Bola de Ouro." },
  { name: "João Neves", club: "PSG", year: 2025, fame: 4, lo: 80, hi: 87, bio: "Volante português de 20 anos que joga como veterano — rouba, distribui e chega na área no PSG campeão da Champions." },
  { name: "Alexis Mac Allister", club: "Liverpool", year: 2024, fame: 4, lo: 79, hi: 86 },
  { name: "Arturo Vidal", club: "Juventus", year: 2015, fame: 4, lo: 83, hi: 89 },
  { name: "Bruno Fernandes", club: "Man United", year: 2021, fame: 4, lo: 83, hi: 89 },
  { name: "Ilkay Gündogan", club: "Man City", year: 2023, fame: 4, lo: 83, hi: 89 },
  { name: "Djemba-Djemba (nome em dobro)", club: "Man United", year: 2004, fame: 1, lo: 48, hi: 64, folk: true, bio: "Tão bom que botaram o nome duas vezes — mas no United virou sinônimo de contratação errada." },
  { name: "Zinedine Zidane", club: "Juventus", year: 1998, fame: 5, lo: 94, hi: 98 }, // 03/09: pedido do Diego — sai a carta do Real Madrid 2002, entra a da Juve de 1998 (o ano da Bola de Ouro dele)
  { name: "Ronaldinho Gaúcho", club: "Barcelona", year: 2005, fame: 5, lo: 94, hi: 98 },
  { name: "Michel Platini", club: "Juventus", year: 1984, fame: 5, lo: 94, hi: 98 },
  { name: "Kaká", club: "Milan", year: 2007, fame: 5, lo: 94, hi: 98 },
  { name: "Xavi", club: "Barcelona", year: 2010, fame: 5, lo: 92, hi: 97 },
  { name: "Andrés Iniesta", club: "Barcelona", year: 2012, fame: 5, lo: 92, hi: 97 },
  { name: "Andrea Pirlo", club: "Milan", year: 2006, fame: 5, lo: 91, hi: 97 },
  { name: "Luka Modrić", club: "Real Madrid", year: 2018, fame: 5, lo: 92, hi: 97 },
  { name: "Kevin De Bruyne", club: "Man City", year: 2020, fame: 5, lo: 91, hi: 96 },
  { name: "Luís Figo", club: "Real Madrid", year: 2001, fame: 5, lo: 92, hi: 97 },
  { name: "Rivaldo", club: "Barcelona", year: 1999, fame: 5, lo: 92, hi: 97 },
  { name: "Lothar Matthäus", club: "Inter", year: 1990, fame: 5, lo: 92, hi: 97 },
  { name: "Steven Gerrard", club: "Liverpool", year: 2009, fame: 5, lo: 91, hi: 97 },
  { name: "Frank Lampard", club: "Chelsea", year: 2010, fame: 5, lo: 90, hi: 96 },
  { name: "Paul Scholes", club: "Man United", year: 2003, fame: 5, lo: 90, hi: 96 },
  { name: "Toni Kroos", club: "Real Madrid", year: 2016, fame: 5, lo: 91, hi: 97 },
  { name: "Francesco Totti", club: "Roma", year: 2001, fame: 5, lo: 91, hi: 97 },
  { name: "Patrick Vieira", club: "Arsenal", year: 2001, fame: 5, lo: 90, hi: 96 },
  { name: "Xabi Alonso", club: "Real Madrid", year: 2012, fame: 4, lo: 83, hi: 89 },
  { name: "N'Golo Kanté", club: "Chelsea", year: 2017, fame: 4, lo: 83, hi: 89 },
  // 👑 VIROU LENDA por ordem do Diego (27/09): *"add Juninho Pernambucano lenda do Lyon,
  //    ano certo também"*. A carta JÁ era o Lyon de 2006 — o ano certo: 5º dos 7 títulos
  //    franceses seguidos e o auge das faltas. Só a categoria mudou (craque → lenda) e o
  //    nível subiu. A carta do Vasco 1997 (baralho Brasil) continua craque: lenda é uma carta só.
  { name: "Juninho Pernambucano", club: "Lyon", year: 2006, fame: 5, lo: 90, hi: 96 },
  { name: "Deco", club: "Barcelona", year: 2006, fame: 4, lo: 84, hi: 90 },
  { name: "Clarence Seedorf", club: "Milan", year: 2003, fame: 5, lo: 90, hi: 96 },
  { name: "Michael Ballack", club: "Bayern", year: 2002, fame: 5, lo: 90, hi: 96 },
  { name: "Wesley Sneijder", club: "Inter", year: 2010, fame: 4, lo: 85, hi: 91 },
  { name: "Roy Keane", club: "Man United", year: 2000, fame: 5, lo: 90, hi: 96 },
  { name: "Ryan Giggs", club: "Man United", year: 1999, fame: 5, lo: 90, hi: 96 },
  { name: "Mesut Özil", club: "Real Madrid", year: 2011, fame: 4, lo: 82, hi: 88 },
  { name: "Edgar Davids", club: "Juventus", year: 1998, fame: 4, lo: 80, hi: 86 },
  { name: "Zé Roberto", club: "Bayern", year: 2004, fame: 4, lo: 78, hi: 84 },
  { name: "Gennaro Gattuso", club: "Milan", year: 2007, fame: 4, lo: 80, hi: 86 },
  { name: "Claude Makélélé", club: "Chelsea", year: 2005, fame: 4, lo: 81, hi: 87 },
  { name: "Park Ji-sung", club: "Man United", year: 2008, fame: 3, lo: 73, hi: 81, folk: true },
  { name: "Dietmar Hamann", club: "Liverpool", year: 2005, fame: 3, lo: 71, hi: 79 },
  { name: "Jude Bellingham", club: "Real Madrid", year: 2024, fame: 4, lo: 85, hi: 91 },
  { name: "Pedri", club: "Barcelona", year: 2021, fame: 4, lo: 76, hi: 85 },
  { name: "Gavi", club: "Barcelona", year: 2022, fame: 3, lo: 77, hi: 87, promessa: true },
  { name: "Martin Ødegaard", club: "Arsenal", year: 2023, fame: 4, lo: 83, hi: 89 },
  { name: "Renato Sanches", club: "Bayern", year: 2016, fame: 3, lo: 72, hi: 86, promessa: true, folk: true },
  { name: "Casemiro", club: "Real Madrid", year: 2017, fame: 5, lo: 86, hi: 92 },
  { name: "David Silva", club: "Man City", year: 2013, fame: 4, lo: 83, hi: 89 },
  { name: "Bernardo Silva", club: "Man City", year: 2022, fame: 4, lo: 82, hi: 88 },
  { name: "Pavel Nedvěd", club: "Juventus", year: 2003, fame: 5, lo: 90, hi: 96 },
  { name: "Cesc Fàbregas", club: "Arsenal", year: 2010, fame: 4, lo: 82, hi: 88 },
  { name: "Thiago Alcântara", club: "Bayern", year: 2018, fame: 4, lo: 82, hi: 88 },
  { name: "Philippe Coutinho", club: "Liverpool", year: 2017, fame: 4, lo: 83, hi: 89 },
  { name: "Esteban Cambiasso", club: "Inter", year: 2010, fame: 4, lo: 80, hi: 86 },
  { name: "Willian", club: "Chelsea", year: 2016, fame: 3, lo: 72, hi: 79 },
  { name: "Oscar", club: "Chelsea", year: 2014, fame: 3, lo: 72, hi: 79 },
  { name: "Ramires", club: "Chelsea", year: 2013, fame: 4, lo: 77, hi: 85 },
  { name: "Fernandinho", club: "Man City", year: 2018, fame: 4, lo: 78, hi: 86 },
  { name: "Fabinho", club: "Liverpool", year: 2019, fame: 4, lo: 78, hi: 86 },
  { name: "Gilberto Silva", club: "Arsenal", year: 2004, fame: 4, lo: 78, hi: 86 },
  { name: "Juninho Paulista", club: "Middlesbrough", year: 1997, fame: 3, lo: 70, hi: 78, folk: true },
  { name: "Bernard", club: "Shakhtar Donetsk", year: 2014, fame: 3, lo: 65, hi: 77 },
  { name: "Anderson", club: "Man United", year: 2009, fame: 2, lo: 68, hi: 82, promessa: true, folk: true },
  { name: "John O'Shea", club: "Man United", year: 2007, fame: 3, lo: 72, hi: 79, folk: true },
  { name: "Momo Sissoko", club: "Liverpool", year: 2006, fame: 3, lo: 67, hi: 75 },
  { name: "Diego Maradona", club: "Napoli", year: 1987, fame: 5, lo: 95, hi: 99 },
  { name: "Bobby Charlton", club: "Man United", year: 1966, fame: 5, lo: 92, hi: 97 },
  { name: "Frank Rijkaard", club: "Milan", year: 1990, fame: 5, lo: 85, hi: 91, bio: "Bicampeão europeu pelo Milan em 1989 e 1990. Marcou o gol do título contra o Benfica e fez dois na decisão do Intercontinental de 1990. Campeão europeu pelo Ajax em 1995 e da Euro 1988 pela Holanda." },
  { name: "Gheorghe Hagi", club: "Galatasaray", year: 2000, fame: 4, lo: 86, hi: 92 },
  { name: "Rui Costa", club: "Milan", year: 2001, fame: 4, lo: 83, hi: 89 },
  { name: "Yaya Touré", club: "Man City", year: 2014, fame: 4, lo: 83, hi: 89 },
  { name: "Sergio Busquets", club: "Barcelona", year: 2015, fame: 5, lo: 90, hi: 96 },
  { name: "Ángel Di María", club: "Real Madrid", year: 2014, fame: 5, lo: 90, hi: 96 },
  { name: "Juan Sebastián Verón", club: "Lazio", year: 2000, fame: 4, lo: 82, hi: 88 },
  { name: "Paul Pogba", club: "Juventus", year: 2016, fame: 4, lo: 83, hi: 89 },
  { name: "Abedi Pelé", club: "Marseille", year: 1993, fame: 4, lo: 82, hi: 88, bio: "O gênio ganês do Marseille. Drible e passe que abriram caminho pros craques africanos." },
  { name: "Rodri", club: "Man City", year: 2024, fame: 5, lo: 91, hi: 97 },
  { name: "Emerson Ferreira", club: "Roma", year: 2003, fame: 4, lo: 80, hi: 86 },
  { name: "Diego Simeone", club: "Inter", year: 1998, fame: 4, lo: 78, hi: 84 },
  { name: "Rafinha Alcântara", club: "Barcelona", year: 2015, fame: 3, lo: 70, hi: 78 },
  { name: "Mario Götze", club: "Bayern", year: 2014, fame: 4, lo: 75, hi: 85 },
  { name: "Paul Gascoigne", club: "Lazio", year: 1992, fame: 4, lo: 79, hi: 86, folk: true },
  { name: "Jay-Jay Okocha", club: "PSG", year: 2002, fame: 3, lo: 74, hi: 82, folk: true },
  { name: "Gianni Rivera", club: "Milan", year: 1969, fame: 5, lo: 92, hi: 97 },
  { name: "Kenny Dalglish", club: "Liverpool", year: 1983, fame: 5, lo: 92, hi: 97 },
  { name: "Éric Cantona", club: "Man United", year: 1996, fame: 5, lo: 91, hi: 97 },
  { name: "Gianfranco Zola", club: "Chelsea", year: 1998, fame: 4, lo: 83, hi: 89 },
  { name: "Robert Pires", club: "Arsenal", year: 2004, fame: 4, lo: 83, hi: 89 },
  { name: "Michael Laudrup", club: "Barcelona", year: 1992, fame: 5, lo: 90, hi: 96 },
  { name: "Fernando Redondo", club: "Real Madrid", year: 1999, fame: 5, lo: 90, hi: 96 },
  { name: "Youri Djorkaeff", club: "Inter", year: 1998, fame: 4, lo: 82, hi: 88 },
  { name: "Enzo Francescoli", club: "Marseille", year: 1990, fame: 4, lo: 82, hi: 88 },
  { name: "Pep Guardiola", club: "Barcelona", year: 1994, fame: 4, lo: 80, hi: 86 },
  { name: "Jamal Musiala", club: "Bayern", year: 2023, fame: 4, lo: 79, hi: 86 },
  { name: "Florian Wirtz", club: "Leverkusen", year: 2024, fame: 4, lo: 81, hi: 88 },
  { name: "Cole Palmer", club: "Chelsea", year: 2024, fame: 4, lo: 81, hi: 88 },
  { name: "João Félix", club: "Benfica", year: 2019, fame: 3, lo: 76, hi: 84, promessa: true },
  { name: "Eduardo Camavinga", club: "Real Madrid", year: 2023, fame: 3, lo: 74, hi: 83 },
  { name: "Gaizka Mendieta", club: "Valencia", year: 2001, fame: 4, lo: 78, hi: 84 },
  { name: "David Ginola", club: "Newcastle", year: 1996, fame: 3, lo: 74, hi: 81, folk: true },
  { name: "Kléberson", club: "Man United", year: 2004, fame: 1, lo: 56, hi: 72, folk: true },
  { name: "Fred (volante)", club: "Shakhtar Donetsk", year: 2018, fame: 3, lo: 72, hi: 80 },
  { name: "Marouane Fellaini", club: "Man United", year: 2016, fame: 3, lo: 71, hi: 79, folk: true },
  { name: "Vampeta", club: "PSG", year: 2001, fame: 1, lo: 54, hi: 70, folk: true },
  { name: "Ganso", club: "Sevilla", year: 2016, fame: 1, lo: 57, hi: 73, folk: true },
  { name: "Lucas Paquetá", club: "West Ham", year: 2023, fame: 3, lo: 70, hi: 78 },
  { name: "Gerson", club: "Marseille", year: 2022, fame: 3, lo: 74, hi: 81 },
  { name: "Lucas Silva", club: "Real Madrid", year: 2015, fame: 1, lo: 54, hi: 70, folk: true },
  { name: "Mauro Silva", club: "Deportivo La Coruña", year: 1996, fame: 4, lo: 80, hi: 86 },
  { name: "Ljungberg", club: "Arsenal", year: 2004, fame: 4, lo: 79, hi: 86, bio: "O sueco ruivo dos Invencíveis do Arsenal — chegada surpresa pela direita e faro de gol nos momentos decisivos." },
  { name: "Alfie Haaland (pai do Erling)", club: "Man City", year: 2001, fame: 1, lo: 53, hi: 69, folk: true, bio: "Volante/zagueiro norueguês raçudo de Leeds e Manchester City — e, claro, o pai do fenômeno Erling. Eternizado na rivalidade com Roy Keane." },
  { name: "David Beckham", club: "Man United", year: 1999, fame: 5, lo: 91, hi: 97, bio: "O rei da bola parada — cruzamento e falta milimétricos pela direita do United da tríplice coroa. Ícone dentro e fora de campo." },
  { name: "Declan Rice", club: "Arsenal", year: 2024, fame: 4, lo: 80, hi: 86, bio: "Volante-motor da Inglaterra — desarme, fôlego e saída de bola que fizeram dele a espinha do meio do Arsenal e do West Ham." },
  { name: "Youri Tielemans", club: "Leicester", year: 2021, fame: 3, lo: 75, hi: 82, bio: "Meia belga de passe elegante — eternizado pelo golaço que deu a FA Cup ao Leicester em Wembley." },
  { name: "Phil Foden", club: "Man City", year: 2024, fame: 4, lo: 84, hi: 90, bio: "Joia de Stockport lapidada por Guardiola — canhota mágica e faro de gol que renderam o prêmio de melhor da Premier League em 2024." },
  { name: "Bastian Schweinsteiger", club: "Bayern", year: 2013, fame: 5, lo: 90, hi: 96, bio: "O 'Fussballgott' — volante-cérebro do Bayern da tríplice coroa e campeão do mundo com a Alemanha em 2014." },
  { name: "Hidetoshi Nakata", club: "Roma", year: 2001, fame: 3, lo: 75, hi: 82, bio: "O maior nome do futebol japonês — meia elegante campeão italiano pela Roma, pioneiro que abriu as portas da Europa para a Ásia." },
  { name: "Keisuke Honda", club: "Milan", year: 2014, fame: 3, lo: 70, hi: 78, bio: "Meia japonês de personalidade e chute venenoso de fora — brilhou no CSKA e vestiu a 10 do Milan, decisivo em Copas pelo Japão." },
  { name: "Lee Kang-in", club: "PSG", year: 2024, fame: 3, lo: 72, hi: 79, bio: "Meia sul-coreano de drible curto e passe refinado — revelado no Valencia e peça de talento no Paris Saint-Germain." },
  { name: "Christian Eriksen", club: "Tottenham", year: 2017, fame: 4, lo: 82, hi: 88, bio: "Meia dinamarquês de passe e bola parada de elite — cérebro criativo do Tottenham e depois de Inter e Manchester United." },
  { name: "Leandro Paredes", club: "Roma", year: 2017, fame: 3, lo: 66, hi: 77, bio: "Volante argentino de passe longo milimétrico e pé quente na bola parada — brilhou na Roma e no PSG, campeão do mundo em 2022." },
  { name: "Giovani Lo Celso", club: "Real Betis", year: 2019, fame: 3, lo: 67, hi: 77, bio: "Meia argentino canhoto de chegada e chute de fora — explodiu no Real Betis antes do Tottenham, peça da seleção campeã do mundo." },
  { name: "Pablo Aimar", club: "Valencia", year: 2002, fame: 4, lo: 77, hi: 84, bio: "‘El Payaso’ — meia argentino de drible e passe geniais, craque do Valencia bicampeão espanhol e ídolo de infância do Messi." },
  { name: "Lucas Leiva", club: "Liverpool", year: 2011, fame: 3, lo: 67, hi: 77, bio: "Volante brasileiro de marcação e regularidade — mais de dez anos de Liverpool e uma segunda casa na Lazio." },
  { name: "Ever Banega", club: "Sevilla", year: 2019, fame: 3, lo: 74, hi: 81, bio: "Meia argentino de passe refinado — cérebro do Sevilla multicampeão da Europa League, canhota precisa e visão de jogo. Antes, ídolo do Valencia." },
  { name: "De Rossi", club: "Roma", year: 2010, fame: 4, lo: 79, hi: 86, bio: "Volante-capitão da Roma por quase 20 anos — símbolo de raça e liderança, passe de primeira e campeão do mundo em 2006 com a Itália." },
  { name: "Andrés Guardado", club: "PSV", year: 2016, fame: 3, lo: 70, hi: 78, bio: "'El Principito' — canhota educada, 6 Copas do México no currículo (recorde de resenha)." },
  { name: "Frenkie de Jong", club: "Barcelona", year: 2022, fame: 4, lo: 77, hi: 85, bio: "Saída de bola hipnótica — atravessa a pressão driblando como quem passeia de bicicleta em Amsterdã." },
  { name: "Álvaro Recoba", club: "Inter", year: 1999, fame: 4, lo: 80, hi: 87, folk: true, bio: "'El Chino' — a canhota mais açucarada da Inter: gol de 40 metros era rotina, correr é que era opcional." },
  { name: "Walter Gargano", club: "Napoli", year: 2011, fame: 3, lo: 63, hi: 75, bio: "Volante-formiga do Napoli — 1,68m de pura mordida no tornozelo alheio." },
  { name: "Matías Fernández", club: "Villarreal", year: 2007, fame: 3, lo: 73, hi: 81, bio: "'Matigol' — melhor da América em 2006, canhota de falta que fez o Villarreal apostar alto." },
  { name: "Jan Ceulemans", club: "Brugge", year: 1986, fame: 3, lo: 74, hi: 82, bio: "O capitão da Bélgica de 86 (4º lugar na Copa) — recusou o Milan pra ficar em Brugge, lenda local." },
  { name: "Enzo Scifo", club: "Anderlecht", year: 1986, fame: 3, lo: 74, hi: 82, bio: "'O Mozart belga' — meia clássico de passe fino, 4 Copas do Mundo no currículo." },
  { name: "Axel Witsel", club: "Dortmund", year: 2018, fame: 3, lo: 64, hi: 76, bio: "Black power inconfundível — volante elegante da geração de ouro belga." },
  { name: "Claudio Reyna", club: "Rangers", year: 2000, fame: 3, lo: 63, hi: 75, bio: "Capitão América original — meia cerebral que abriu portas na Europa." },
  { name: "Ki Sung-yueng", club: "Swansea", year: 2015, fame: 3, lo: 63, hi: 75, bio: "Maestro coreano do país de Gales — passe limpo e pênalti garantido." },
  { name: "Michael Bradley", club: "Roma", year: 2013, fame: 3, lo: 65, hi: 77, bio: "O general americano — careca iluminada, passe seguro e liderança de quem nasceu capitão." },
  { name: "Jermaine Jones", club: "Schalke", year: 2012, fame: 3, lo: 63, hi: 75, bio: "Volante teuto-americano da pancadaria educada — carrinho, cartão e um golaço na Copa de 2014." },
  { name: "Lee Chung-yong", club: "Bolton", year: 2010, fame: 3, lo: 64, hi: 76, bio: "O 'Blue Dragon' — ponta coreano do Bolton, drible curto e gols que faziam a Premier respeitar a Coreia." },
  { name: "Koo Ja-cheol", club: "Augsburg", year: 2016, fame: 3, lo: 64, hi: 76, bio: "Capitão coreano na Bundesliga — chegava de trás e enchia a rede quando ninguém esperava." },
  { name: "Radja Nainggolan", club: "Roma", year: 2017, fame: 4, lo: 75, hi: 85, folk: true, bio: "O 'Ninja' — moicano, chute de trivela dos 30 metros e um cigarrinho pós-jogo. Craque e personagem no mesmo corpo." },
  { name: "Marc Wilmots", club: "Schalke", year: 1997, fame: 3, lo: 65, hi: 77, bio: "O 'Touro de Dongelberg' — herói da UEFA de 97 do Schalke, jogava no cascão e decidia." },
  { name: "David Pizarro", club: "Roma", year: 2007, fame: 4, lo: 75, hi: 85, bio: "O 'Pek' — maestro chileno da Roma, baixinho de passe milimétrico que tocava a orquestra de Totti." },
  { name: "Marcelo Díaz", club: "Basel", year: 2014, fame: 3, lo: 64, hi: 76, bio: "'Carepato' — volante cerebral do Chile bicampeão da América, dono do passe que virou pênalti histórico em 2015." },
]
const ATA_EU: C[] = [
  { name: "Berbatov", club: "Man United", year: 2011, fame: 4, lo: 79, hi: 88, bio: "Atacante búlgaro de classe e categoria — toque refinado e Chuteira de Ouro da Premier em 2011 pelo Manchester United. Também brilhou no Tottenham." },
  { name: "Rafael Leão", club: "Milan", year: 2022, fame: 4, lo: 80, hi: 88, bio: "Ponta português explosivo do Milan — velocidade, drible e potência. MVP da Serie A no Scudetto de 2022." },
  { name: "Ricardo Quaresma", club: "Porto", year: 2007, fame: 3, lo: 67, hi: 77, folk: true },
  { name: "Nani", club: "Man United", year: 2011, fame: 3, lo: 74, hi: 81 },
  { name: "Thomas Müller", club: "Bayern", year: 2014, fame: 5, lo: 90, hi: 97 },
  { name: "Reus", club: "Dortmund", year: 2013, fame: 4, lo: 79, hi: 86 },
  { name: "Matheus Cunha", club: "Wolves", year: 2024, fame: 3, lo: 74, hi: 82 },
  { name: "Salomon Kalou", club: "Chelsea", year: 2010, fame: 3, lo: 70, hi: 78 },
  { name: "Raphinha", club: "Barcelona", year: 2025, fame: 4, lo: 85, hi: 91 },
  { name: "Martinelli", club: "Arsenal", year: 2023, fame: 3, lo: 74, hi: 82 },
  { name: "Viktor Gyökeres", club: "Sporting", year: 2024, fame: 4, lo: 82, hi: 88 },
  { name: "Nico Williams", club: "Athletic Bilbao", year: 2024, fame: 4, lo: 79, hi: 86 },
  { name: "Gareth Bale", club: "Real Madrid", year: 2018, fame: 5, lo: 90, hi: 96, bio: "Cinco Champions pelo Real Madrid. Na final de 2018, saiu do banco, marcou duas vezes contra o Liverpool e foi eleito o melhor em campo. Um dos gols foi de bicicleta." },
  { name: "Eden Hazard", club: "Chelsea", year: 2015, fame: 5, lo: 90, hi: 96 },
  { name: "Son Heung-min", club: "Tottenham", year: 2020, fame: 4, lo: 83, hi: 89 },
  { name: "Ali Dia (o falso primo do Weah)", club: "Southampton", year: 1996, fame: 1, lo: 48, hi: 64, folk: true, bio: "Entrou no Southampton fingindo ser primo do George Weah. Jogou 53 minutos, foi substituído e sumiu — a maior trapaça do futebol." },
  { name: "Bebê (comprado às cegas)", club: "Man United", year: 2010, fame: 1, lo: 49, hi: 65, folk: true, bio: "Comprado pelo United por uma fortuna sem o Ferguson nunca ter visto jogar ao vivo — flop histórico." },
  { name: "Lionel Messi", club: "Barcelona", year: 2012, fame: 5, lo: 95, hi: 99 },
  { name: "Cristiano Ronaldo", club: "Real Madrid", year: 2014, fame: 5, lo: 95, hi: 99 },
  { name: "Ronaldo Fenômeno", club: "Inter", year: 1998, fame: 5, lo: 95, hi: 99 },
  // 🔁 28/09 (Diego): a carta do Cruyff saiu do Barcelona 1974 e foi pro AJAX 1972 — *"qual ele é
  //    mais lenda?"*: no Ajax, tri da Champions (71-72-73) e as Bolas de Ouro. Ajax e Barça são do
  //    MESMO baralho (Europa), então é uma carta só. Mesma faixa de nível. Quem tinha a do Barça
  //    no save passa pra do Ajax sozinho (`sincronizaNiveis`: nome com carta única muda de endereço).
  { name: "Johan Cruyff", club: "Ajax", year: 1972, fame: 5, lo: 95, hi: 99 },
  { name: "Alfredo Di Stéfano", club: "Real Madrid", year: 1957, fame: 5, lo: 95, hi: 99 },
  { name: "Marco van Basten", club: "Milan", year: 1989, fame: 5, lo: 94, hi: 98 },
  { name: "Romário", club: "Barcelona", year: 1994, fame: 5, lo: 94, hi: 98 },
  { name: "Neymar", club: "Barcelona", year: 2015, fame: 5, lo: 94, hi: 98 },
  { name: "Ferenc Puskás", club: "Real Madrid", year: 1960, fame: 5, lo: 94, hi: 98 },
  { name: "Eusébio", club: "Benfica", year: 1965, fame: 5, lo: 94, hi: 98 },
  { name: "Gerd Müller", club: "Bayern", year: 1972, fame: 5, lo: 92, hi: 97 },
  { name: "Thierry Henry", club: "Arsenal", year: 2004, fame: 5, lo: 92, hi: 97 },
  { name: "Roberto Baggio", club: "Juventus", year: 1994, fame: 5, lo: 92, hi: 97 },
  { name: "Ruud Gullit", club: "Milan", year: 1988, fame: 5, lo: 92, hi: 97 },
  { name: "Andriy Shevchenko", club: "Milan", year: 2004, fame: 5, lo: 92, hi: 97 },
  { name: "George Weah", club: "Milan", year: 1995, fame: 5, lo: 92, hi: 97 },
  { name: "Zlatan Ibrahimović", club: "Milan", year: 2012, fame: 5, lo: 92, hi: 97 },
  { name: "Robert Lewandowski", club: "Bayern", year: 2020, fame: 5, lo: 92, hi: 97 },
  { name: "Kylian Mbappé", club: "PSG", year: 2022, fame: 5, lo: 92, hi: 97 },
  { name: "Erling Haaland", club: "Man City", year: 2023, fame: 5, lo: 92, hi: 97 },
  { name: "Gabriel Batistuta", club: "Fiorentina", year: 1998, fame: 5, lo: 90, hi: 96 },
  { name: "Adriano Imperador", club: "Inter", year: 2005, fame: 5, lo: 90, hi: 96 },
  { name: "Dennis Bergkamp", club: "Arsenal", year: 1998, fame: 5, lo: 90, hi: 96 },
  { name: "Raúl", club: "Real Madrid", year: 2001, fame: 5, lo: 90, hi: 96 },
  // 👑 VIROU LENDA por ordem do Diego (27/09): *"coloque Van Nistelrooy como lenda também"*.
  //    Carta única dele, e já no auge: Man United 2002-03, artilheiro da Premier e 44 gols
  //    na temporada. Só a categoria mudou (craque → lenda); a faixa de nível já era de lenda.
  { name: "Ruud van Nistelrooy", club: "Man United", year: 2003, fame: 5, lo: 90, hi: 96 },
  { name: "Didier Drogba", club: "Chelsea", year: 2010, fame: 5, lo: 90, hi: 96 },
  { name: "Wayne Rooney", club: "Man United", year: 2010, fame: 5, lo: 90, hi: 96 },
  { name: "Alessandro Del Piero", club: "Juventus", year: 1998, fame: 5, lo: 90, hi: 96 },
  { name: "Samuel Eto'o", club: "Barcelona", year: 2006, fame: 5, lo: 90, hi: 96 },
  { name: "Karim Benzema", club: "Real Madrid", year: 2022, fame: 5, lo: 91, hi: 96 },
  { name: "Mohamed Salah", club: "Liverpool", year: 2019, fame: 5, lo: 92, hi: 97 }, // 👑 30/10, Diego: "coloque o Salah como lenda" (a carta do Liverpool, a única dele)
  { name: "Sergio Agüero", club: "Man City", year: 2015, fame: 5, lo: 89, hi: 96 },
  { name: "Harry Kane", club: "Tottenham", year: 2018, fame: 5, lo: 91, hi: 96 },
  { name: "Luis Suárez", club: "Barcelona", year: 2016, fame: 5, lo: 91, hi: 96 },
  { name: "Alan Shearer", club: "Newcastle", year: 1996, fame: 5, lo: 90, hi: 96 },
  { name: "Arjen Robben", club: "Bayern", year: 2013, fame: 5, lo: 90, hi: 96 },
  { name: "Franck Ribéry", club: "Bayern", year: 2013, fame: 5, lo: 90, hi: 96 },
  { name: "Fernando Torres", club: "Liverpool", year: 2008, fame: 4, lo: 83, hi: 89 },
  { name: "David Villa", club: "Valencia", year: 2009, fame: 5, lo: 86, hi: 92, bio: "El Guaje, maior artilheiro da Espanha: 59 gols em 98 jogos. Foram 129 gols em cinco temporadas pelo Valencia, incluindo 28 em 33 partidas de La Liga em 2008/09. Campeão e artilheiro da Euro 2008, campeão mundial em 2010 e autor de um gol na final da Champions de 2011 pelo Barcelona." },
  { name: "Robinho", club: "Real Madrid", year: 2007, fame: 4, lo: 80, hi: 86 },
  { name: "Hulk", club: "Porto", year: 2012, fame: 4, lo: 79, hi: 85 },
  { name: "Filippo Inzaghi", club: "Milan", year: 2003, fame: 5, lo: 88, hi: 96 },
  { name: "David Trezeguet", club: "Juventus", year: 2002, fame: 4, lo: 83, hi: 89 },
  { name: "Michael Owen", club: "Liverpool", year: 2001, fame: 5, lo: 90, hi: 96 },
  { name: "Hernán Crespo", club: "Inter", year: 2003, fame: 4, lo: 82, hi: 88 },
  { name: "Julio Baptista", club: "Sevilla", year: 2005, fame: 3, lo: 74, hi: 82 },
  { name: "Fernando Morientes", club: "Real Madrid", year: 2003, fame: 3, lo: 75, hi: 82 },
  { name: "Robbie Fowler", club: "Liverpool", year: 1996, fame: 4, lo: 77, hi: 84 },
  { name: "Dwight Yorke", club: "Man United", year: 1999, fame: 4, lo: 80, hi: 87 },
  { name: "Andy Cole", club: "Man United", year: 1999, fame: 4, lo: 78, hi: 85 },
  { name: "Hakan Şükür", club: "Galatasaray", year: 2000, fame: 4, lo: 79, hi: 87 },
  { name: "Dirk Kuyt", club: "Liverpool", year: 2008, fame: 3, lo: 70, hi: 78 },
  { name: "Amauri", club: "Juventus", year: 2009, fame: 3, lo: 67, hi: 76 },
  { name: "Peter Crouch", club: "Liverpool", year: 2006, fame: 3, lo: 65, hi: 77, folk: true },
  { name: "Emile Heskey", club: "Liverpool", year: 2001, fame: 3, lo: 64, hi: 76, folk: true },
  { name: "Alexandre Pato", club: "Milan", year: 2009, fame: 4, lo: 76, hi: 86 },
  { name: "Lamine Yamal", club: "Barcelona", year: 2025, fame: 4, lo: 86, hi: 92 },
  { name: "Endrick", club: "Real Madrid", year: 2024, fame: 3, lo: 73, hi: 87, promessa: true },
  { name: "Marcus Rashford", club: "Man United", year: 2016, fame: 3, lo: 75, hi: 85, promessa: true },
  { name: "Denílson Show", club: "Real Betis", year: 1998, fame: 3, lo: 68, hi: 79, folk: true },
  { name: "Bojan Krkić", club: "Barcelona", year: 2008, fame: 3, lo: 72, hi: 85, promessa: true },
  { name: "Freddy Adu", club: "Benfica", year: 2007, fame: 2, lo: 66, hi: 80, promessa: true, folk: true },
  { name: "Robin van Persie", club: "Man United", year: 2013, fame: 5, lo: 90, hi: 96 },
  { name: "Edinson Cavani", club: "PSG", year: 2017, fame: 4, lo: 86, hi: 92 },
  { name: "Gonzalo Higuaín", club: "Napoli", year: 2016, fame: 4, lo: 83, hi: 89 },
  { name: "Radamel Falcao", club: "Atlético de Madrid", year: 2012, fame: 4, lo: 86, hi: 92 },
  { name: "Sadio Mané", club: "Liverpool", year: 2019, fame: 4, lo: 83, hi: 89 },
  { name: "Roberto Firmino", club: "Liverpool", year: 2019, fame: 4, lo: 82, hi: 88 },
  { name: "Christian Vieri", club: "Inter", year: 2003, fame: 4, lo: 83, hi: 89 },
  { name: "Mário Jardel", club: "Porto", year: 2000, fame: 4, lo: 83, hi: 89 },
  { name: "Miroslav Klose", club: "Bayern", year: 2007, fame: 5, lo: 90, hi: 96 },
  { name: "Giovane Élber", club: "Bayern", year: 2001, fame: 4, lo: 80, hi: 86 },
  { name: "Márcio Amoroso", club: "Dortmund", year: 2002, fame: 4, lo: 80, hi: 86 },
  { name: "Sonny Anderson", club: "Lyon", year: 2000, fame: 4, lo: 79, hi: 86 },
  { name: "Grafite", club: "Wolfsburg", year: 2009, fame: 4, lo: 80, hi: 86 },
  { name: "Vágner Love", club: "CSKA Moscou", year: 2008, fame: 3, lo: 70, hi: 78 },
  { name: "Aílton", club: "Werder Bremen", year: 2004, fame: 4, lo: 78, hi: 86, folk: true },
  { name: "Mario Balotelli", club: "Man City", year: 2012, fame: 4, lo: 78, hi: 90, folk: true },
  { name: "Nicklas Bendtner", club: "Arsenal", year: 2009, fame: 1, lo: 56, hi: 72, folk: true },
  { name: "Djibril Cissé", club: "Liverpool", year: 2005, fame: 3, lo: 68, hi: 77, folk: true },
  { name: "Paolo Rossi", club: "Juventus", year: 1982, fame: 5, lo: 91, hi: 97 },
  { name: "Mario Kempes", club: "Valencia", year: 1978, fame: 5, lo: 91, hi: 97 },
  { name: "Hristo Stoichkov", club: "Barcelona", year: 1994, fame: 5, lo: 91, hi: 97 },
  { name: "Vinícius Júnior", club: "Real Madrid", year: 2024, fame: 5, lo: 92, hi: 97 },
  { name: "Ousmane Dembélé", club: "PSG", year: 2024, fame: 5, lo: 90, hi: 96 },
  { name: "Paulo Dybala", club: "Juventus", year: 2018, fame: 4, lo: 83, hi: 89 },
  { name: "Mauro Icardi", club: "Inter", year: 2018, fame: 4, lo: 80, hi: 86 },
  { name: "Antoine Griezmann", club: "Atlético de Madrid", year: 2018, fame: 5, lo: 85, hi: 91, bio: "Maior artilheiro da história do Atlético de Madrid. Fez dois gols na final da Europa League de 2018 e venceu a Supercopa da UEFA no mesmo ano. Campeão mundial com a França em 2018 e melhor jogador e artilheiro da Euro 2016." },
  { name: "Patrick Kluivert", club: "Barcelona", year: 2000, fame: 4, lo: 83, hi: 89 },
  { name: "Jürgen Klinsmann", club: "Inter", year: 1990, fame: 4, lo: 83, hi: 89 },
  { name: "Diego Forlán", club: "Atlético de Madrid", year: 2010, fame: 4, lo: 83, hi: 89 },
  { name: "Rudi Völler", club: "Roma", year: 1990, fame: 4, lo: 82, hi: 88 },
  { name: "Gary Lineker", club: "Barcelona", year: 1986, fame: 4, lo: 82, hi: 88 },
  { name: "Emilio Butragueño", club: "Real Madrid", year: 1986, fame: 4, lo: 82, hi: 88 },
  { name: "Davor Šuker", club: "Real Madrid", year: 1998, fame: 4, lo: 82, hi: 88 },
  { name: "Nwankwo Kanu", club: "Arsenal", year: 2002, fame: 3, lo: 74, hi: 81 },
  { name: "Totò Schillaci", club: "Juventus", year: 1990, fame: 4, lo: 78, hi: 86, folk: true },
  { name: "George Best", club: "Man United", year: 1968, fame: 5, lo: 92, hi: 97 },
  { name: "Hugo Sánchez", club: "Real Madrid", year: 1990, fame: 5, lo: 92, hi: 97 },
  { name: "Denis Law", club: "Man United", year: 1968, fame: 5, lo: 92, hi: 97 },
  { name: "Jean-Pierre Papin", club: "Marseille", year: 1991, fame: 5, lo: 90, hi: 96 },
  { name: "Careca", club: "Napoli", year: 1988, fame: 4, lo: 83, hi: 89 },
  { name: "Iván Zamorano", club: "Real Madrid", year: 1995, fame: 4, lo: 82, hi: 88 },
  { name: "Gianluca Vialli", club: "Juventus", year: 1995, fame: 4, lo: 82, hi: 88 },
  { name: "Rodrygo", club: "Real Madrid", year: 2024, fame: 4, lo: 80, hi: 87 },
  { name: "Ansu Fati", club: "Barcelona", year: 2021, fame: 3, lo: 75, hi: 86, promessa: true },
  { name: "Casagrande", club: "Torino", year: 1992, fame: 3, lo: 74, hi: 81 },
  { name: "Sávio", club: "Real Madrid", year: 1998, fame: 3, lo: 74, hi: 81 },
  { name: "Gabigol", club: "Inter", year: 2017, fame: 1, lo: 58, hi: 72, folk: true, bio: "Passagem apagada pela Itália, longe dos gramados que o fariam ídolo — antes da fase de decisões e taças de volta ao Brasil." },
  { name: "Keirrison", club: "Barcelona", year: 2009, fame: 1, lo: 50, hi: 66, folk: true },
  { name: "Afonso Alves", club: "Middlesbrough", year: 2008, fame: 1, lo: 56, hi: 72, folk: true },
  { name: "El Hadji Diouf", club: "Liverpool", year: 2003, fame: 3, lo: 66, hi: 76, folk: true },
  { name: "Kerlon", club: "Chievo", year: 2008, fame: 1, lo: 55, hi: 71, folk: true },
  { name: "Michael Olise", club: "Bayern", year: 2024, fame: 4, lo: 79, hi: 86 },
  { name: "Pedro", club: "Fiorentina", year: 2020, fame: 1, lo: 56, hi: 72, folk: true },
  { name: "Samuel Lino", club: "Atlético de Madrid", year: 2024, fame: 3, lo: 70, hi: 78 },
  { name: "Antony", club: "Man United", year: 2023, fame: 1, lo: 55, hi: 71, folk: true },
  { name: "Jô", club: "Man City", year: 2008, fame: 1, lo: 55, hi: 71, folk: true },
  { name: "Malcom", club: "Barcelona", year: 2018, fame: 1, lo: 57, hi: 73, folk: true },
  { name: "Alexis Sánchez", club: "Arsenal", year: 2014, fame: 4, lo: 83, hi: 89 },
  { name: "Andy Carroll", club: "Newcastle", year: 2010, fame: 3, lo: 70, hi: 78 },
  { name: "Bebeto", club: "Deportivo La Coruña", year: 1993, fame: 4, lo: 83, hi: 89 },
  { name: "Luís Boa Morte", club: "Fulham", year: 2003, fame: 3, lo: 67, hi: 77, bio: "Ponta-esquerda explosivo e raçudo — ídolo do Fulham nos anos 2000 e peça de Portugal, velocidade e entrega que marcaram a Premier League." },
  { name: "Andrey Arshavin", club: "Arsenal", year: 2009, fame: 3, lo: 72, hi: 79, bio: "Meia-atacante russo genial — eternizado pelos 4 gols que fez sozinho em Anfield pelo Arsenal. Talento explosivo e imprevisível." },
  { name: "Svetoslav Todorov", club: "Portsmouth", year: 2003, fame: 3, lo: 66, hi: 77, bio: "Centroavante búlgaro artilheiro do Portsmouth — carregou o clube à Premier League com uma temporada de gols na Championship." },
  { name: "Oliver Bierhoff", club: "Milan", year: 1999, fame: 3, lo: 74, hi: 81, bio: "Centroavante alemão letal de cabeça — autor do primeiro gol de ouro da história, na conquista da Euro 96, e artilheiro no Udinese e no Milan." },
  { name: "Giovani dos Santos", club: "Villarreal", year: 2014, fame: 3, lo: 74, hi: 81, bio: "Meia-atacante mexicano de drible e categoria — joia do Barça que engrenou no Villarreal e no Tottenham, craque histórico da seleção do México." },
  { name: "Khvicha Kvaratskhelia", club: "Napoli", year: 2023, fame: 4, lo: 82, hi: 88, bio: "'Kvaradona' — ponta georgiano de drible eletrizante que encantou a Itália e levou o Napoli ao scudetto de 2023." },
  { name: "Henrik Larsson", club: "Celtic", year: 2001, fame: 4, lo: 83, hi: 89, bio: "O 'Rei Leão' sueco — artilheiro lendário do Celtic e peça decisiva do Barça campeão da Champions de 2006." },
  { name: "Edin Džeko", club: "Roma", year: 2017, fame: 4, lo: 80, hi: 86, bio: "'Diamante' bósnio — centroavante alto e matador, artilheiro no Wolfsburg, campeão inglês pelo City e goleador histórico da Roma." },
  { name: "Marc Overmars", club: "Ajax", year: 1995, fame: 4, lo: 82, hi: 88, bio: "Ponta-esquerda holandês voador — velocidade pura no Ajax campeão da Champions de 1995 e no Arsenal do início dos Invencíveis." },
  { name: "Kingsley Coman", club: "Bayern", year: 2020, fame: 4, lo: 80, hi: 86, bio: "Ponta francês de explosão e drible — eternizado pelo gol de cabeça que deu a Champions ao Bayern em 2020." },
  { name: "Olivier Giroud", club: "Milan", year: 2023, fame: 3, lo: 72, hi: 79, bio: "Centroavante francês de pivô e voleios acrobáticos — artilheiro histórico da França, campeão do mundo em 2018 e do scudetto pelo Milan." },
  { name: "Bradley Barcola", club: "PSG", year: 2024, fame: 3, lo: 74, hi: 81, bio: "Ponta francês veloz e desequilibrante — revelado no Lyon e peça ofensiva de destaque no Paris Saint-Germain." },
  { name: "Gianluca Prestianni", club: "Benfica", year: 2024, fame: 3, lo: 68, hi: 82, promessa: true, bio: "Joia argentina de Vélez — ponta canhoto habilidoso que rumou cedo ao Benfica como aposta de futuro." },
  { name: "Santiago Solari", club: "Real Madrid", year: 2002, fame: 3, lo: 70, hi: 78, bio: "Ponta-esquerda argentino dos Galácticos do Real — velocidade e drible que renderam títulos, incluindo a Champions de 2002." },
  { name: "Giuliano Simeone", club: "Atlético de Madrid", year: 2025, fame: 3, lo: 69, hi: 83, promessa: true, bio: "Ponta argentino de correria incansável — filho do Cholo que ganhou espaço no Atlético na raça e na intensidade." },
  { name: "Diego Costa", club: "Atlético de Madrid", year: 2014, fame: 4, lo: 82, hi: 88, bio: "Centroavante hispano-brasileiro de força bruta, provocação e gols — artilheiro do Atlético campeão espanhol de 2014." },
  { name: "Julián Álvarez", club: "Atlético de Madrid", year: 2025, fame: 4, lo: 79, hi: 86, bio: "‘La Araña’ — centroavante argentino de movimentação e faro, campeão do mundo em 2022 e da tríplice coroa pelo City antes de brilhar no Atlético." },
  { name: "Lautaro Martínez", club: "Inter", year: 2024, fame: 4, lo: 83, hi: 89, bio: "‘El Toro’ — centroavante argentino matador e capitão da Inter campeã italiana de 2024, artilheiro e campeão do mundo em 2022." },
  { name: "Hakim Ziyech", club: "Ajax", year: 2019, fame: 3, lo: 74, hi: 81, bio: "Meia-atacante marroquino canhoto de passe e chute venenosos — cérebro criativo do Ajax semifinalista da Champions de 2019." },
  { name: "Benni McCarthy", club: "Porto", year: 2004, fame: 3, lo: 70, hi: 78, bio: "Centroavante sul-africano matador — herói do Porto de Mourinho campeão da Champions de 2004, com os gols que eliminaram o United." },
  { name: "Liedson", club: "Sporting", year: 2008, fame: 3, lo: 65, hi: 77, bio: "‘O Levita’ — goleador brasileiro que virou ídolo e artilheiro histórico do Sporting, faro de gol afiado que ainda o levou à Seleção." },
  { name: "Diogo Jota", club: "Liverpool", year: 2022, fame: 4, lo: 77, hi: 85, bio: "Atacante português clínico do Liverpool — finalizador frio e campeão inglês, titular de Portugal. Faleceu tragicamente em 2025; o Liverpool aposentou sua camisa 20 em homenagem." },
  { name: "Marcelo Salas", club: "Lazio", year: 1999, fame: 4, lo: 78, hi: 86, bio: "'El Matador' — matava no peito e fuzilava: o gol de peito-e-voleio contra a Inglaterra é poesia." },
  { name: "Romelu Lukaku", club: "Inter", year: 2020, fame: 4, lo: 80, hi: 87, bio: "Touro belga do scudetto da Inter — força bruta com faro fino: maior artilheiro da história da seleção." },
  { name: "Christian Pulisic", club: "Chelsea", year: 2021, fame: 3, lo: 71, hi: 80, bio: "'Captain America' — campeão da Champions com a bandeira dos EUA nas costas." },
  { name: "Clint Dempsey", club: "Fulham", year: 2012, fame: 3, lo: 71, hi: 80, folk: true, bio: "'Deuce' — o texano folgado que fazia gol de calcanhar na Premier e rimava rap nas horas vagas." },
  { name: "Cha Bum-kun", club: "Leverkusen", year: 1985, fame: 4, lo: 78, hi: 86, bio: "'Cha Boom' — o pai do futebol coreano: 98 gols na Bundesliga e chute que arrancava rede." },
  { name: "Ahn Jung-hwan", club: "Perugia", year: 2002, fame: 3, lo: 71, hi: 80, folk: true, bio: "Fez o gol que eliminou a Itália na Copa de 2002… e foi DEMITIDO do Perugia por isso. Lenda do caos." },
  { name: "Hwang Hee-chan", club: "Wolves", year: 2023, fame: 3, lo: 64, hi: 76, bio: "'Hwangso' (o touro) — correria incansável e gols de oportunista na Premier." },
  { name: "Michy Batshuayi", club: "Chelsea", year: 2017, fame: 3, lo: 62, hi: 74, folk: true, bio: "'Batsman' — rei do meme e do gol de última hora: decidiu título inglês entrando aos 88 minutos." },
  { name: "Christian Benteke", club: "Aston Villa", year: 2013, fame: 3, lo: 65, hi: 77, bio: "Centroavante belga de ombros largos — cabeceio de canhão e voleios que quebravam a trave inglesa." },
  { name: "Seol Ki-hyeon", club: "Anderlecht", year: 2002, fame: 3, lo: 62, hi: 74, bio: "O coreano do gol de empate contra a Itália em 2002 — o começo da noite mais insana das Copas." },
]
// 🆕 cartas novas (baralho EU) — pedidas pelo Diego.
const NOVOS_EU_GOL: C[] = [
  { name: "Danijel Subašić", club: "Monaco", year: 2017, fame: 3, lo: 74, hi: 82, bio: "Goleiro croata do Monaco — herói dos pênaltis na Copa de 2018." },
  { name: "Kiko Casilla", club: "Real Madrid", year: 2016, fame: 3, lo: 65, hi: 77 },
  { name: 'Javi Varas', club: 'Sevilla', year: 2011, fame: 3, lo: 65, hi: 77, folk: true, bio: 'Goleirão espanhol do Sevilla — e um nome que no Brasil vira piada na hora: "já vi vara". Mas debaixo das traves, levava a sério.' },
  { name: 'Luca Zidane', club: 'Granada', year: 2024, fame: 1, lo: 48, hi: 64, folk: true, bio: 'Goleiro filho de Zinedine Zidane — formado no Real Madrid, foi buscar espaço e titularidade longe da sombra do pai (Eibar, Granada).' },
]
const NOVOS_EU_MEI: C[] = [
  { name: "Ivan Rakitić", club: "Barcelona", year: 2016, fame: 4, lo: 83, hi: 89, bio: "Meia croata de motor e chute forte — parceiro de Busquets e Iniesta no Barça." },
  { name: "Aaron Ramsey", club: "Arsenal", year: 2015, fame: 3, lo: 74, hi: 82, bio: "Meia galês box-to-box do Arsenal — chegada à área e gol de final." },
  { name: "Marcelo Brozović", club: "Inter", year: 2020, fame: 4, lo: 79, hi: 86 },
  { name: "Mateo Kovačić", club: "Chelsea", year: 2020, fame: 3, lo: 74, hi: 82 },
  { name: "Joe Cole", club: "Chelsea", year: 2006, fame: 3, lo: 74, hi: 82, bio: "Meia-atacante inglês de drible e categoria — talento do Chelsea de Mourinho." },
  { name: "Dele Alli", club: "Tottenham", year: 2017, fame: 3, lo: 74, hi: 83, bio: "Meia inglês de chegada e gols — explosão no Tottenham de Pochettino." },
  { name: "Kevin-Prince Boateng", club: "Milan", year: 2011, fame: 3, lo: 71, hi: 80, bio: "Meião ganês-alemão de força e chute — noite de gala contra o Barça pelo Milan." },
  { name: "Lucas Piazón", club: "Chelsea", year: 2012, fame: 1, lo: 57, hi: 73, bio: "Meia brasileiro cheio de fama na base do Chelsea — vida de empréstimos." },
  { name: 'Koke', club: 'Atlético de Madrid', year: 2016, fame: 4, lo: 79, hi: 87, bio: 'O cérebro do Atlético do Simeone — camisa 6 eterno, passe milimétrico e raça de sobra no meio.' },
  { name: 'Marcos Senna', club: 'Villarreal', year: 2008, fame: 4, lo: 77, hi: 85, bio: 'Brasileiro que virou herói da Espanha: volante do Villarreal, campeão da Eurocopa de 2008 vestindo a Fúria.' },
  { name: 'Federico Valverde', club: 'Real Madrid', year: 2024, fame: 4, lo: 85, hi: 92, bio: 'Motor uruguaio do Real Madrid — corre o jogo inteiro, desarma, chega na área e solta a bomba de fora. Pulmão infinito.' },
  { name: 'Hakan Çalhanoğlu', club: 'Inter', year: 2024, fame: 4, lo: 80, hi: 87, bio: 'O regista turco da Inter — reinventado como camisa 6, dita o ritmo, cobra falta com veneno e não erra pênalti.' },
  { name: 'Brahim Díaz', club: 'Milan', year: 2022, fame: 3, lo: 66, hi: 77, bio: 'Meia-atacante veloz e driblador — foi no Milan que virou titular e brilhou, com arranques e gols, antes de voltar ao Real Madrid.' },
  { name: 'Danny Drinkwater', club: 'Leicester', year: 2016, fame: 3, lo: 64, hi: 76, bio: 'Volante inglês de marcação e passe certo — peça-chave do Leicester campeão inglês de 2016, o maior conto de fadas da Premier League.' },
  { name: 'Jobe Bellingham', club: 'Dortmund', year: 2025, fame: 2, lo: 69, hi: 83, promessa: true, bio: 'Irmão mais novo do Jude — também saiu cedo da Inglaterra, ganhou moral no Sunderland e foi contratado pelo Borussia Dortmund.' },
]
const NOVOS_EU_ATA: C[] = [
  { name: "Theo Walcott", club: "Arsenal", year: 2013, fame: 3, lo: 74, hi: 82, bio: "Ponta inglês raio do Arsenal — velocidade pura pela direita." },
  { name: "Ivan Perišić", club: "Inter", year: 2018, fame: 3, lo: 74, hi: 82, bio: "Ponta croata de força e bola aérea — canhota potente e finais decisivas." },
  { name: "Raheem Sterling", club: "Man City", year: 2019, fame: 4, lo: 83, hi: 89, bio: "Ponta inglês veloz e decisivo do City de Guardiola." },
  { name: "Pierre-Emerick Aubameyang", club: "Dortmund", year: 2016, fame: 4, lo: 83, hi: 90, bio: "Centroavante gabonês raio — artilheiro implacável do Dortmund." },
  { name: "Mario Mandžukić", club: "Juventus", year: 2016, fame: 4, lo: 79, hi: 86, bio: "Centroavante croata guerreiro — cabeceio, sacrifício e gols em finais." },
  { name: "Gervinho", club: "Arsenal", year: 2012, fame: 3, lo: 64, hi: 76, bio: "Ponta marfinense veloz — arrancadas eletrizantes." },
  { name: "Thorgan Hazard", club: "Dortmund", year: 2019, fame: 3, lo: 64, hi: 76 },
  { name: "Willian José", club: "Real Sociedad", year: 2018, fame: 3, lo: 73, hi: 81, bio: "Centroavante brasileiro de corpo e finalização — goleador na Real Sociedad." },
  { name: 'Jérémy Doku', club: 'Man City', year: 2024, fame: 4, lo: 79, hi: 88, bio: 'Ala belga de arrancada elétrica — dribla, chega na linha de fundo e faz zagueiro passar vergonha, na velocidade do City.' },
  { name: 'Hatem Ben Arfa', club: 'Nice', year: 2016, fame: 4, lo: 77, hi: 87, folk: true, bio: 'Talento francês de driblar meio time sozinho — o gol solo pelo Nice virou lenda. Gênio indomável: brigou com técnico atrás de técnico e desperdiçou parte do que prometia.' },
  { name: 'Roque Santa Cruz', club: 'Blackburn', year: 2008, fame: 3, lo: 64, hi: 76, bio: 'Centroavante paraguaio alto e técnico — jovem campeão pelo Bayern e artilheiro querido no Blackburn.' },
  { name: 'Quincy Promes', club: 'Spartak Moscou', year: 2018, fame: 3, lo: 67, hi: 77, bio: 'Ponta holandês veloz e goleador — brilhou no Spartak Moscou, passou por Sevilla e Ajax e defendeu a Holanda. Fora dos gramados, foi condenado na Justiça por tráfico de drogas e cumpre pena.' },
  { name: 'Cacau', club: 'Stuttgart', year: 2009, fame: 3, lo: 67, hi: 77, bio: 'Atacante brasileiro naturalizado alemão — artilheiro querido do Stuttgart na Bundesliga (307 jogos, 88 gols entre Stuttgart e Nuremberg) e da seleção da Alemanha na Copa de 2010.' },
  { name: 'Rummenigge', club: 'Bayern', year: 1981, fame: 5, lo: 92, hi: 97, bio: 'Karl-Heinz Rummenigge — atacante alemão duas vezes Bola de Ouro (1980 e 1981), craque elegante e ídolo máximo do Bayern de Munique, vice-campeão do mundo com a Alemanha.' },
  { name: 'Mancini', club: 'Roma', year: 2006, fame: 4, lo: 79, hi: 86, bio: 'Lateral brasileiro que virou ala na Itália — auge vestindo a Roma (2003-2008), ídolo da torcida com o golaço de calcanhar que virou "Tacco di Dio". Começou como lateral-direito no Atlético-MG, onde chegou a fazer 15 gols numa única Brasileirão.' },
]
// 🌍 LOTE COPA 24 (17/08) — parte EUROPA. Croácia e Dinamarca inteiras caem aqui
// (jogaram a vida toda na Europa), mais os peruanos e equatorianos que fizeram
// carreira europeia. Ver o comentário completo da leva no bloco L24_WORLD_*.
const L24_EU_GOL: C[] = [
  { name: 'Dominik Livaković', club: 'Dinamo Zagreb', year: 2022, fame: 3, lo: 71, hi: 80, bio: 'Paredão croata da Copa de 2022 — pegou três pênaltis contra o Japão e ainda defendeu o do Brasil nas quartas.' },
  { name: 'Kasper Schmeichel', club: 'Leicester', year: 2016, fame: 3, lo: 74, hi: 82, bio: 'Filho do Peter e campeão inglês no milagre do Leicester — provou que o sobrenome não pesou.' },
]
const L24_EU_LAT: C[] = [
  { name: 'Robert Jarni', club: 'Real Betis', year: 1998, fame: 3, lo: 73, hi: 82, bio: 'Canhota afiada do 3º lugar da Croácia em 98 — dele saiu o gol que derrubou a Alemanha nas quartas.' },
  { name: 'Vedran Ćorluka', club: 'Tottenham', year: 2010, fame: 3, lo: 67, hi: 79, bio: 'Lateral/zagueiro croata de cabelo platinado — Manchester City, Tottenham e anos de Rússia.' },
  { name: 'Šime Vrsaljko', club: 'Atlético de Madrid', year: 2018, fame: 3, lo: 67, hi: 79, bio: 'Lateral-direito do vice da Copa de 2018 e do Atlético de Simeone — marcação e fôlego.' },
  { name: 'Ivan Strinić', club: 'Napoli', year: 2018, fame: 3, lo: 63, hi: 75, bio: 'Lateral-esquerdo croata do vice-campeonato de 2018, com passagem por Napoli e Milan.' },
  { name: 'Thomas Helveg', club: 'Milan', year: 1999, fame: 3, lo: 69, hi: 79, bio: 'Lateral-direito dinamarquês campeão italiano pelo Milan — regularidade de relógio suíço.' },
  { name: 'Joakim Mæhle', club: 'Atalanta', year: 2021, fame: 3, lo: 69, hi: 79, bio: 'Explodiu na Euro 2020 com gols na campanha emocionante da Dinamarca até a semifinal.' },
  { name: 'Jan Heintze', club: 'PSV', year: 1997, fame: 3, lo: 64, hi: 76, bio: 'Capitão canhoto do PSV que jogou a Copa de 2002 aos 38 anos — carreira sem fim.' },
  { name: 'Daniel Wass', club: 'Valencia', year: 2019, fame: 3, lo: 64, hi: 76, bio: 'Curinga dinamarquês do Valencia — jogava de lateral, de volante e de meia sem perder nada.' },
  { name: 'Ulises de la Cruz', club: 'Aston Villa', year: 2003, fame: 3, lo: 69, hi: 79, bio: 'Lateral da primeira Copa do Equador — ficou tão famoso pelo futebol quanto por reconstruir a própria vila com o dinheiro que ganhou.' },
  { name: 'Pervis Estupiñán', club: 'Brighton', year: 2023, fame: 3, lo: 73, hi: 82, bio: 'Lateral-esquerdo equatoriano de subida infinita — brilhou no Brighton e foi parar no Milan.' },
]
const L24_EU_ZAG: C[] = [
  { name: 'Joško Gvardiol', club: 'Man City', year: 2024, fame: 4, lo: 77, hi: 85, bio: 'Zagueiro croata que joga de lateral e vira atacante — um dos defensores mais caros da história, peça do City de Guardiola.' },
  { name: 'Dejan Lovren', club: 'Liverpool', year: 2019, fame: 3, lo: 68, hi: 78, bio: 'Campeão da Champions pelo Liverpool e vice do mundo com a Croácia em 2018.' },
  { name: 'Domagoj Vida', club: 'Beşiktaş', year: 2018, fame: 3, lo: 67, hi: 78, bio: 'Zagueiro de raça do vice-campeonato croata de 2018 — jogava com a cabeça enfaixada se precisasse.' },
  { name: 'Igor Štimac', club: 'Derby County', year: 1998, fame: 3, lo: 65, hi: 77, bio: 'Xerife da Croácia do 3º lugar em 98 — durão na Inglaterra e no Hajduk Split.' },
  { name: 'Simon Kjær', club: 'Milan', year: 2021, fame: 3, lo: 71, hi: 80, bio: 'Capitão dinamarquês que socorreu Eriksen em campo na Euro 2020 e virou herói fora do futebol — em campo, líder do Milan.' },
  { name: 'Daniel Agger', club: 'Liverpool', year: 2012, fame: 3, lo: 71, hi: 80, bio: 'Zagueiro canhoto de saída de bola limpa e corpo tatuado dos pés à cabeça — ídolo de Anfield.' },
  { name: 'Andreas Christensen', club: 'Barcelona', year: 2023, fame: 3, lo: 71, hi: 80, bio: 'Campeão da Champions pelo Chelsea e titular do Barcelona — zagueiro elegante que sai jogando.' },
  { name: 'Morten Olsen', club: 'Anderlecht', year: 1983, fame: 3, lo: 71, hi: 80, bio: "Líbero elegante e capitão do 'Danish Dynamite' dos anos 80 — depois virou o técnico mais longevo da história da seleção." },
  { name: 'Alberto Rodríguez', club: 'Sporting Braga', year: 2015, fame: 3, lo: 65, hi: 77, bio: "'El Mudo' — xerife calado da zaga peruana que voltou às Copas, com anos de Portugal." },
]
const L24_EU_MEI: C[] = [
  { name: 'Zvonimir Boban', club: 'Milan', year: 1998, fame: 4, lo: 79, hi: 87, bio: 'Capitão da Croácia do 3º lugar em 98 e do Milan multicampeão — elegância pura no meio-campo.' },
  { name: 'Robert Prosinečki', club: 'Estrela Vermelha', year: 1991, fame: 4, lo: 79, hi: 87, bio: 'Campeão europeu aos 22 e único jogador a marcar em Copas por dois países (Iugoslávia em 90, Croácia em 98). Passou por Real Madrid e Barcelona.' },
  { name: 'Brian Laudrup', club: 'Rangers', year: 1996, fame: 4, lo: 79, hi: 87, bio: 'Irmão do Michael e herói da Eurocopa de 92 — ídolo máximo do Rangers, drible e velocidade de craque.' },
  { name: 'Pierre-Emile Højbjerg', club: 'Tottenham', year: 2021, fame: 3, lo: 71, hi: 80, bio: 'Volante dinamarquês de pulmão infinito — capitão precoce e motor do Tottenham.' },
  { name: 'Thomas Delaney', club: 'Dortmund', year: 2019, fame: 3, lo: 64, hi: 76, bio: 'Volante de marcação e chegada — Werder, Dortmund e o meio-campo da Dinamarca da Euro 2020.' },
  { name: 'Christian Poulsen', club: 'Sevilla', year: 2007, fame: 3, lo: 64, hi: 76, bio: 'Volante dinamarquês de trincheira, campeão da Copa da UEFA pelo Sevilla.' },
  { name: 'Nolberto Solano', club: 'Newcastle', year: 2002, fame: 3, lo: 71, hi: 80, bio: "'Ñol' — cruzamento e falta de primeira no Newcastle. Fora de campo, tocava trompete em banda de salsa." },
  { name: 'Renato Tapia', club: 'Celta de Vigo', year: 2021, fame: 3, lo: 65, hi: 77, bio: 'Volante peruano de contenção, dono do meio-campo no Celta e na seleção.' },
  { name: 'Christian Noboa', club: 'Zenit', year: 2012, fame: 3, lo: 65, hi: 77, bio: 'Meia equatoriano de bom pé e bola parada — mais de uma década jogando na Rússia.' },
  { name: 'Renato Ibarra', club: 'Vitesse', year: 2015, fame: 3, lo: 63, hi: 75, bio: 'Ponta driblador equatoriano formado no Ajax, com anos de destaque no América do México.' },
]
const L24_EU_ATA: C[] = [
  { name: 'Alen Bokšić', club: 'Marseille', year: 1993, fame: 4, lo: 80, hi: 87, bio: 'Campeão da Champions e artilheiro do Francês pelo Marseille em 93 — depois Lazio e Juventus.' },
  { name: 'Ivica Olić', club: 'Bayern', year: 2010, fame: 3, lo: 67, hi: 77, bio: 'Guerreiro croata que não parava nunca — hat-trick na semi da Champions contra o Lyon.' },
  { name: 'Eduardo da Silva', club: 'Arsenal', year: 2007, fame: 3, lo: 71, hi: 80, bio: 'Brasileiro naturalizado croata, artilheiro nato do Arsenal de Wenger — a carreira virou do avesso depois de uma fratura brutal em 2008.' },
  { name: 'Allan Simonsen', club: 'Mönchengladbach', year: 1977, fame: 5, lo: 90, hi: 97, bio: 'Bola de Ouro de 1977 e o único jogador a marcar nas finais das três copas europeias — o maior dinamarquês de todos.' },
  { name: 'Preben Elkjær', club: 'Verona', year: 1985, fame: 4, lo: 79, hi: 87, bio: "Centroavante bruto e genial do Verona campeão italiano surpresa de 85 — símbolo do 'Danish Dynamite'." },
  { name: 'Jon Dahl Tomasson', club: 'Milan', year: 2003, fame: 3, lo: 71, hi: 80, bio: 'Campeão da Champions pelo Milan e maior artilheiro da história da Dinamarca — faro de área puro.' },
  { name: 'Rasmus Højlund', club: 'Man United', year: 2024, fame: 3, lo: 71, hi: 80, bio: 'Centroavante jovem e forte que saiu da Atalanta pro Manchester United por uma fortuna.' },
  { name: 'Ebbe Sand', club: 'Schalke', year: 2001, fame: 3, lo: 65, hi: 77, folk: true, bio: 'Artilheiro do Schalke e dono do gol mais rápido de quem entra do banco em Copas: 16 segundos depois de pisar no campo, em 98.' },
  { name: 'Claudio Pizarro', club: 'Bayern', year: 2008, fame: 4, lo: 77, hi: 85, bio: 'O maior artilheiro estrangeiro da história da Bundesliga — ídolo de Bayern e Werder, jogou até os 41 anos.' },
  { name: 'Jefferson Farfán', club: 'Schalke', year: 2012, fame: 3, lo: 71, hi: 80, bio: "'La Foquita' — ponta explosivo do PSV e do Schalke, parceiro de Guerrero no Peru que voltou às Copas." },
  { name: 'Hugo Sotil', club: 'Barcelona', year: 1974, fame: 3, lo: 71, hi: 80, bio: "'El Cholo' — parceiro de Cruyff no Barcelona campeão espanhol de 74 e craque do Peru da Copa de 70." },
  { name: 'Gianluca Lapadula', club: 'Cagliari', year: 2022, fame: 3, lo: 64, hi: 76, bio: 'Ítalo-peruano que escolheu jogar pelo Peru e virou paixão nacional — comemorava chorando com a bandeira.' },
  { name: 'Felipe Caicedo', club: 'Lazio', year: 2020, fame: 3, lo: 67, hi: 77, bio: "'Panterone' — especialista em gol salvador nos acréscimos pela Lazio, terror dos times que já achavam que tinham ganhado." },
  { name: 'Jefferson Montero', club: 'Swansea', year: 2015, fame: 3, lo: 64, hi: 76, bio: 'Ponta equatoriano de drible seco — dava trabalho aos melhores laterais da Premier League.' },
]
// 🗂️ LOTE 27/08 — parte EUROPA (mesma leva do L27_BR_*).
// ⚠️ Este 'Alex' é o ZAGUEIRO do Chelsea (Alex Rodrigo Dias da Costa), NÃO o meia
// Alex do Cruzeiro que já existe no baralho BR. São duas pessoas diferentes com o
// mesmo nome — por isso o par está registrado como conferido em paises.ts.
const L27_EU_ATA: C[] = [
  { name: 'Donyell Malen', club: 'Roma', year: 2026, fame: 3, lo: 72, hi: 82, bio: 'Centroavante holandês que chegou à Roma emprestado e engatou 15 gols em 20 jogos — a compra virou obrigação.' },
]
const L27_EU_ZAG: C[] = [
  { name: 'Alex', club: 'Chelsea', year: 2010, fame: 3, lo: 72, hi: 82, bio: 'Zagueirão brasileiro do Chelsea campeão inglês de 2010 — porrada de fora da área que era quase pênalti pro goleiro.' },
  { name: 'Cris', club: 'Lyon', year: 2008, fame: 3, lo: 72, hi: 82, bio: 'Zagueiro brasileiro que virou capitão do Lyon na fila de títulos franceses — velocidade e porrada na bola dividida.' },
]
const L27_EU_LAT: C[] = [
  { name: 'Yan Couto', club: 'Girona', year: 2024, fame: 3, lo: 78, hi: 88, promessa: true, bio: 'Lateral-direito brasileiro de cruzamento afiado — foi dele boa parte das assistências do Girona que assustou a Espanha.' },
]
const L27_EU_MEI: C[] = [
  { name: 'Felipe Anderson', club: 'Lazio', year: 2018, fame: 4, lo: 77, hi: 85, bio: 'Ponta canhoto de drible curto e arrancada — o craque da Lazio antes de rodar a Europa.' },
  { name: 'Anderson Talisca', club: 'Benfica', year: 2016, fame: 3, lo: 72, hi: 82, bio: 'Meia-atacante baiano que estourou no Benfica — corpo de zagueiro, chute de fora e faro de área.' },
]

// ─── L29 · auges na EUROPA (12/09) ───────────────────────────────────────────
// ⚠️ Seis destes eu tinha chamado de "Resto do Mundo" na conversa com o Diego
// (Madjer, Yekini, Cahill, Viduka, Wanchope e o Chicharito). Estava errado: o
// baralho segue ONDE foi o auge, e o auge dos seis foi em clube europeu. A
// nacionalidade deles fica no `paises.ts`, que é coisa separada.
const L29_EU_ZAG: C[] = [
  { name: 'Siniša Mihajlović', club: 'Lazio', year: 2000, fame: 4, lo: 77, hi: 86, bio: 'Sérvio dono da bola parada: chegou a fazer três gols de falta num jogo só, e foi campeão italiano pela Lazio.' },
]
const L29_EU_MEI: C[] = [
  { name: 'Rafael van der Vaart', club: 'Tottenham', year: 2011, fame: 3, lo: 75, hi: 83, bio: 'Meia holandês de passe e chute de fora — brilhou no Ajax, passou pelo Real Madrid e virou ídolo no Tottenham.' },
  { name: 'Tim Cahill', club: 'Everton', year: 2010, fame: 3, lo: 71, hi: 80, folk: true, bio: 'Australiano que cabeceava melhor que centroavante e comemorava dando socos na bandeirinha de escanteio.' },
]
const L29_EU_ATA: C[] = [
  { name: 'Chicharito', club: 'Manchester United', year: 2011, fame: 3, lo: 74, hi: 84, bio: 'Centroavante mexicano do Manchester United, especialista em aparecer sozinho na hora certa dentro da área.' },
  { name: 'Victor Osimhen', club: 'Napoli', year: 2023, fame: 4, lo: 82, hi: 88, bio: 'Nigeriano de máscara: artilheiro do Napoli campeão italiano depois de 33 anos de fila.' },
  { name: 'Riyad Mahrez', club: 'Leicester City', year: 2016, fame: 4, lo: 82, hi: 88, bio: 'Argelino canhoto do Leicester campeão inglês de 2016, o título mais improvável da história da Premier League.' },
  { name: 'Luca Toni', club: 'Fiorentina', year: 2006, fame: 4, lo: 79, hi: 87, bio: 'Italiano campeão do mundo em 2006 — na mesma temporada fez 31 gols no Campeonato Italiano e levou a Chuteira de Ouro.' },
  { name: 'Teddy Sheringham', club: 'Manchester United', year: 1999, fame: 3, lo: 74, hi: 83, bio: 'Inglês do Manchester United da tríplice coroa de 1999: entrou no fim da final da Champions e empatou o jogo.' },
  { name: 'Ian Rush', club: 'Liverpool', year: 1984, fame: 4, lo: 84, hi: 90, bio: 'Galês, o maior artilheiro da história do Liverpool.' },
  { name: 'Rabah Madjer', club: 'Porto', year: 1987, fame: 3, lo: 74, hi: 83, folk: true, bio: 'O calcanhar mais famoso do futebol: o gol dele deu ao Porto o título europeu de 1987.' },
  { name: 'Rashidi Yekini', club: 'Vitória de Setúbal', year: 1994, fame: 3, lo: 73, hi: 82, folk: true, bio: 'O grito na rede: fez o primeiro gol da Nigéria em Copas do Mundo, em 1994, e agarrou a rede chorando.' },
  { name: 'Mark Viduka', club: 'Leeds United', year: 2001, fame: 3, lo: 74, hi: 83, bio: 'Centroavante australiano do Leeds — numa tarde de 2000 fez os quatro gols da virada sobre o Liverpool.' },
  { name: 'Paulo Wanchope', club: 'Derby County', year: 1998, fame: 3, lo: 68, hi: 80, folk: true, bio: 'Costa-riquenho desengonçado e imprevisível: marcou logo na estreia no Old Trafford e nunca deixou zagueiro entender o que ia fazer.' },
]
// ⚡ LOTE 30 (12/09) — pedido do Diego: *"coloque no jogo o jogador Yan Diomandé
// como promessa, com clube da Alemanha, Leipzig eu acho, e o ano de 2025; ele é
// da Costa do Marfim"*. Ele não estava em nenhum dos três baralhos (conferido).
// Os dados foram PESQUISADOS antes de cadastrar: marfinense de Abidjan, nascido
// em 14/11/2006, ponta; saiu do Leganés e o RB Leipzig comprou em 2025 por 20
// milhões de euros, com contrato até 2030. Na 1ª temporada na Alemanha: 46 jogos,
// 15 gols e 11 assistências. Nome com a grafia correta (Diomandé) e clube na
// MESMA grafia que já existia no baralho ("RB Leipzig", do Xavi Simons).
const L30_EU_ATA: C[] = [
  { name: 'Yan Diomandé', club: 'RB Leipzig', year: 2025, fame: 3, lo: 73, hi: 87, promessa: true, bio: 'Marfinense de Abidjan que o Leipzig comprou do Leganés em 2025: na primeira temporada na Alemanha foram 15 gols e 11 assistências, e a Europa inteira passou a brigar por ele.' },
]
// ─── LEVA 31 (20/09/2026) — a defesa do futebol de AGORA no baralho Europa.
// Mesma regra: cada carta é o AUGE do jogador. ─────────────────────────────────
const L31_EU_GOL: C[] = [
  { name: "David Raya", club: "Arsenal", year: 2025, fame: 4, lo: 82, hi: 88, bio: "Goleiro espanhol do Arsenal: duas Luvas de Ouro seguidas na Premier League, jogo com os pés de zagueiro e saída de área confiante." },
  { name: "Diogo Costa", club: "Porto", year: 2026, fame: 4, lo: 80, hi: 87, bio: "Goleiro português do Porto — reflexo curto, jogo com os pés e fama de pegador de pênaltis pela seleção." },
  { name: "Gregor Kobel", club: "Dortmund", year: 2024, fame: 3, lo: 75, hi: 82, bio: "Goleiro suíço do Borussia Dortmund — dos mais regulares da Bundesliga e peça da campanha europeia do clube." },
  { name: "Lucas Chevalier", club: "Lille", year: 2025, fame: 3, lo: 74, hi: 88, promessa: true, bio: "Revelado no Lille, virou o goleiro do momento na França e trocou o clube por um gigante ainda jovem — do jogo brilhante ao jogo de falha, na mesma temporada." },
  { name: "Mamardashvili", club: "Liverpool", year: 2026, fame: 3, lo: 79, hi: 91, promessa: true, bio: "Goleiro georgiano de quase dois metros que brilhou no Valencia e foi comprado pelo Liverpool — envergadura e defesas impossíveis." },
  { name: "Matz Sels", club: "Nottingham Forest", year: 2025, fame: 3, lo: 74, hi: 82, bio: "Goleiro belga do Nottingham Forest — luva de ouro na Premier League numa temporada surpreendente do clube." },
  { name: "Vicario", club: "Tottenham", year: 2024, fame: 3, lo: 74, hi: 82, bio: "Goleiro italiano do Tottenham — ótimo com os pés e nas defesas de curta distância." },
  // 🧤 L33 (22/09) · pedido do Diego: *"quero que add o filho dele também, o goleiro
  //    Koeman Jr"*. É o caso puro da régua dele de *"famoso sendo ruim ou bom tanto
  //    faz"*: a fama é o sobrenome, não a carreira — daí 🪵 foi profissional e `folk`.
  //    O NOME leva o "Jr" pra nunca embolar com o pai no histórico por carta.
  { name: "Ronald Koeman Jr", club: "Oostende", year: 2019, fame: 1, lo: 48, hi: 64, folk: true, bio: "Filho do Ronald Koeman, seguiu no futebol como goleiro e rodou clubes da Bélgica e da Holanda — carreira discreta com o sobrenome mais pesado do vestiário." },
]
// 🇵🇹 L33 (22/09) · pesquisado a fundo a pedido do Diego. João Miguel Passos Manuel
//    Pica, de Moura, no Alentejo: zagueiro de 1,85m, 337 jogos e 16 gols na carreira
//    entre Ribeirão, Varzim, Moreirense, Tondela e Académico de Viseu — onde ficou
//    quatro temporadas e meia (96 jogos) e pendurou as botas aos 35, indo trabalhar
//    na formação do clube. 🪵 foi profissional, e 🃏 porque no Brasil o nome dele é
//    inesquecível — que é justamente a régua do Diego (*"famoso sendo ruim ou bom"*).
const L33_EU_ZAG: C[] = [
  { name: "João Pica", club: "Académico de Viseu", year: 2019, fame: 1, lo: 50, hi: 66, folk: true, bio: "Zagueiro português de Moura, quatro temporadas e meia no Académico de Viseu. Fechou a carreira aos 35 anos e foi trabalhar na formação do próprio clube." },
]
const L31_EU_ZAG: C[] = [
  { name: "Marquinhos", club: "PSG", year: 2023, fame: 5, lo: 87, hi: 93, bio: "Zagueiro-capitão do PSG e da Seleção. Mais de uma década no topo, com saída de bola, antecipação e liderança." },
  { name: "Éder Militão", club: "Real Madrid", year: 2022, fame: 4, lo: 83, hi: 89, bio: "Zagueiro brasileiro do Real Madrid — velocidade e força de sobra, campeão de tudo pelo clube antes de as lesões cobrarem o preço." },
  { name: "Bastoni", club: "Inter", year: 2023, fame: 4, lo: 83, hi: 89, bio: "Zagueiro canhoto da Inter e da Itália — saída de bola de meio-campista e leitura de jogo rara pra idade." },
  { name: "Cristian Romero", club: "Tottenham", year: 2025, fame: 4, lo: 83, hi: 89, bio: "Zagueiro argentino campeão do mundo em 2022 e capitão do Tottenham — marcação agressiva, com cartão fácil no pacote." },
  { name: "Jules Koundé", club: "Barcelona", year: 2024, fame: 4, lo: 80, hi: 87, bio: "Zagueiro francês do Barcelona que virou lateral-direito de elite sem perder a categoria de zagueiro." },
  { name: "Willian Pacho", club: "PSG", year: 2025, fame: 4, lo: 82, hi: 88, bio: "Zagueiro equatoriano do PSG campeão da Europa — regularidade impressionante e quase nenhum erro na temporada." },
  { name: "Dean Huijsen", club: "Real Madrid", year: 2026, fame: 4, lo: 81, hi: 89, promessa: true, bio: "Zagueiro altíssimo que estourou no Bournemouth e foi comprado pelo Real Madrid com 20 anos — saída de bola de meia." },
  { name: "Ilya Zabarnyi", club: "PSG", year: 2026, fame: 3, lo: 76, hi: 86, promessa: true, bio: "Zagueiro ucraniano que se firmou na Premier League e foi pro PSG — jogo aéreo e calma com a bola no pé." },
  { name: "Calafiori", club: "Bologna", year: 2024, fame: 3, lo: 73, hi: 85, promessa: true, bio: "Zagueiro canhoto italiano da campanha histórica do Bologna na Champions — sobe como lateral e conduz como meia." },
  { name: "Leny Yoro", club: "Lille", year: 2024, fame: 3, lo: 71, hi: 85, promessa: true, bio: "Joia francesa do Lille: titular na Champions adolescente e vendido ao Manchester United antes dos 19 anos." },
  { name: "Lucas Beraldo", club: "PSG", year: 2025, fame: 3, lo: 68, hi: 82, promessa: true, bio: "Zagueiro canhoto revelado no São Paulo que foi direto pro PSG com 20 anos e ganhou a Champions." },
  { name: "Niklas Süle", club: "Bayern", year: 2020, fame: 3, lo: 75, hi: 83, bio: "Zagueirão alemão do Bayern campeão de tudo — força e velocidade raras pro tamanho; a forma física sempre foi o assunto." },
  { name: "Konaté", club: "Liverpool", year: 2025, fame: 3, lo: 74, hi: 83, bio: "Zagueiro francês do Liverpool — velocidade e porte de elite quando está inteiro." },
  { name: "Schlotterbeck", club: "Dortmund", year: 2024, fame: 3, lo: 75, hi: 83, bio: "Zagueiro canhoto alemão do Borussia Dortmund — passe vertical e agressividade pra jogar com a linha adiantada." },
  { name: "Van de Ven", club: "Tottenham", year: 2025, fame: 3, lo: 74, hi: 83, bio: "Zagueiro holandês do Tottenham — um dos jogadores mais rápidos da Premier League, apaga contra-ataque sozinho." },
  { name: "Sven Botman", club: "Newcastle", year: 2023, fame: 3, lo: 74, hi: 82, bio: "Zagueiro holandês do Newcastle — jogo aéreo e cobertura na defesa mais sólida da campanha do clube." },
  { name: "Murillo", club: "Nottingham Forest", year: 2025, fame: 3, lo: 74, hi: 82, bio: "Zagueiro brasileiro revelado no Corinthians que virou peça fixa do Nottingham Forest na Premier League." },
]
const L31_EU_LAT: C[] = [
  { name: "Nuno Mendes", club: "PSG", year: 2025, fame: 4, lo: 85, hi: 91, bio: "Lateral-esquerdo português do PSG campeão da Europa: ataca como ponta e marca como zagueiro — eleito o melhor da posição no mundo." },
  { name: "Grimaldo", club: "Leverkusen", year: 2024, fame: 4, lo: 82, hi: 89, bio: "Lateral-esquerdo espanhol do Leverkusen invicto — número de gols e assistências de meia-atacante, e bola parada de sobra." },
  { name: "Dimarco", club: "Inter", year: 2024, fame: 4, lo: 82, hi: 89, bio: "Lateral-esquerdo italiano da Inter — canhota mágica: cruzamento, chute de fora e bola parada." },
  { name: "Wesley", club: "Roma", year: 2026, fame: 4, lo: 80, hi: 86, bio: "Lateral-direito brasileiro revelado no Flamengo: potência, arrancada e chegada ao ataque que viraram titularidade na Itália." },
  { name: "Dumfries", club: "Inter", year: 2025, fame: 3, lo: 75, hi: 83, bio: "Lateral-direito holandês da Inter — força física e faro de gol nas chegadas à área." },
  { name: "Frimpong", club: "Leverkusen", year: 2024, fame: 3, lo: 74, hi: 83, bio: "Lateral-direito holandês do Leverkusen invicto — joga tão adiantado que parece ponta." },
  { name: "Pedro Porro", club: "Tottenham", year: 2025, fame: 3, lo: 74, hi: 84, bio: "Lateral-direito espanhol do Tottenham — cruzamento de primeira linha e defesa que oscila na mesma medida." },
  { name: "Aït-Nouri", club: "Wolves", year: 2025, fame: 3, lo: 75, hi: 83, bio: "Lateral-esquerdo argelino que se destacou no Wolverhampton pelo drible e pela chegada no último terço." },
  { name: "Vanderson", club: "Monaco", year: 2025, fame: 3, lo: 74, hi: 83, bio: "Lateral-direito brasileiro revelado no Grêmio, titular do Monaco na França e na Champions." },
  { name: "Álvaro Carreras", club: "Benfica", year: 2025, fame: 3, lo: 80, hi: 90, promessa: true, bio: "Lateral-esquerdo espanhol que explodiu no Benfica e foi comprado pelo Real Madrid." },
  { name: "Milos Kerkez", club: "Bournemouth", year: 2025, fame: 3, lo: 78, hi: 90, promessa: true, bio: "Lateral-esquerdo húngaro de pulmão infinito que se destacou no Bournemouth e foi pro Liverpool." },
]
const L31_EU_MEI: C[] = [
  { name: "Fábio Rochemback", club: "Sporting", year: 2005, fame: 3, lo: 68, hi: 80, bio: "Volante revelado no Internacional que teve a melhor fase no Sporting — chute de fora da área como marca registrada e final de Copa da UEFA." },
]
// 🧱 LOTE 35 (26/09) — pro LEILÃO DE SETORES (ideia do Diego): o lote do modo é o
// SETOR de um clube ("Zaga do River"), e ele quer UM clube por partida. Quem limita
// a sala é quantos clubes DIFERENTES fecham um setor — então esta leva completa o
// setor de clubes conhecidos que estavam a 1-3 cartas disso. Regras conferidas carta
// a carta: o MESMO jogador só entra em baralho DIFERENTE (o Maradona do Boca é do
// baralho Mundo; o do Napoli, do Europa). A CATEGORIA é a do jogador NAQUELE clube e
// NAQUELE ano — ser lenda em outro baralho não impede nem obriga (o Messi é lenda no
// Barcelona e no Inter Miami). Diego, 26/09: *"você que tem que dizer se era lenda ou
// não no ano e time que jogou"*.
const L35_EU_GOL: C[] = [
  { name: "Shay Given", club: "Aston Villa", year: 2012, fame: 3, lo: 67, hi: 77, bio: "Goleiro irlandês de reflexo absurdo, ídolo no Newcastle e depois no Aston Villa." },
  { name: "Peter Shilton", club: "Nottingham Forest", year: 1979, fame: 4, lo: 81, hi: 87, bio: "Goleiro recordista de jogos pela Inglaterra — bicampeão europeu com o Nottingham Forest em 1979 e 1980." },
  { name: "Tim Flowers", club: "Blackburn", year: 1995, fame: 3, lo: 68, hi: 77, bio: "Goleiro do Blackburn campeão inglês de 1995, com Shearer no ataque." },
  { name: "Fraser Forster", club: "Celtic", year: 2014, fame: 3, lo: 67, hi: 76, bio: "Goleirão do Celtic que parou o Barcelona de Messi na Champions de 2012." },
  { name: "Allan McGregor", club: "Rangers", year: 2010, fame: 3, lo: 67, hi: 76, bio: "Goleiro escocês do Rangers, tricampeão escocês entre 2009 e 2011." },
  { name: "Rinat Dasayev", club: "Spartak Moscou", year: 1988, fame: 4, lo: 78, hi: 84, bio: "Goleirão da URSS vice-campeã da Euro 88 e ídolo do Spartak Moscou." },
  { name: "Rüştü Reçber", club: "Fenerbahçe", year: 2002, fame: 4, lo: 77, hi: 84, bio: "O goleiro das faixas pretas no rosto — pilar da Turquia 3ª colocada na Copa de 2002." },
]
const L35_EU_LAT: C[] = [
  { name: "Ayrton Lucas", club: "Spartak Moscou", year: 2021, fame: 3, lo: 63, hi: 75, bio: "Lateral-esquerdo brasileiro de arrancada forte, titular do Spartak Moscou antes de voltar pro Flamengo." }, // 28/09: saiu do Flamengo 2023, a pedido do Diego (bom jogador)
  { name: "Jorginho", club: "Leverkusen", year: 1990, fame: 3, lo: 75, hi: 83, bio: "Lateral-direito do tetra, na fase alemã: três temporadas no Bayer Leverkusen antes do Bayern." },
  { name: "Adriano Correia", club: "Sevilla", year: 2008, fame: 3, lo: 70, hi: 79, bio: "Lateral brasileiro do Sevilla campeão da Copa da UEFA — depois seguiu pro Barcelona." },
  { name: "Nélson Semedo", club: "Benfica", year: 2017, fame: 3, lo: 79, hi: 88, promessa: true, bio: "Lateral-direito veloz do Benfica campeão português, que saiu de lá direto pro Barcelona." },
  { name: "Bacary Sagna", club: "Arsenal", year: 2011, fame: 3, lo: 74, hi: 82, bio: "Lateral-direito francês incansável, titular do Arsenal por sete temporadas." },
  { name: "John Arne Riise", club: "Liverpool", year: 2005, fame: 3, lo: 74, hi: 82, bio: "Lateral norueguês de canhota absurda, campeão da Champions de 2005 no milagre de Istambul." },
  { name: "Filipe Luís", club: "Atlético de Madrid", year: 2014, fame: 4, lo: 79, hi: 86, bio: "Lateral do Atlético do Simeone campeão espanhol de 2014 e finalista da Champions." },
  { name: "Juanfran", club: "Atlético de Madrid", year: 2014, fame: 3, lo: 74, hi: 82, bio: "Lateral-direito do Atlético campeão espanhol de 2014 — incansável no esquema do Simeone." },
]
const L35_EU_ZAG: C[] = [
  { name: "Edmilson", club: "Lyon", year: 2002, fame: 3, lo: 73, hi: 81, bio: "Zagueiro-volante do Lyon tricampeão francês — de lá foi pro Barcelona e ainda levantou o penta com a Seleção em 2002." },
  { name: "Giuseppe Favalli", club: "Lazio", year: 2000, fame: 3, lo: 65, hi: 77, bio: "Defensor canhoto e fiel da Lazio campeã italiana de 2000 — pau pra toda obra, jogava de zagueiro ou lateral." },
  { name: "Miranda", club: "Atlético de Madrid", year: 2014, fame: 4, lo: 79, hi: 86, bio: "Paredão do Atlético de Madrid do Simeone — campeão espanhol de 2014 e finalista da Champions, com Godín ao lado." },
  { name: "Fabricio Coloccini", club: "Newcastle", year: 2012, fame: 3, lo: 68, hi: 78, bio: "Zagueiro argentino da cabeleira inconfundível, capitão do Newcastle por anos." },
  { name: "Danny Blind", club: "Ajax", year: 1995, fame: 3, lo: 73, hi: 81, bio: "Capitão do Ajax campeão da Champions de 1995 — o pai do Daley Blind." },
  { name: "Jorge Costa", club: "Porto", year: 2004, fame: 4, lo: 79, hi: 86, bio: "\"O Bicho\" — capitão do Porto do Mourinho campeão da Champions de 2004." },
  { name: "Bruno Alves", club: "Porto", year: 2009, fame: 3, lo: 69, hi: 78, bio: "Zagueiro duro e bom de cabeça, tetracampeão português com o Porto e campeão da Euro 2016." },
  { name: "Aloísio", club: "Porto", year: 1995, fame: 3, lo: 69, hi: 78, bio: "Zagueiro brasileiro que virou ídolo no Porto dos anos 90, capitão de uma sequência de títulos portugueses." },
  { name: "Ricardo Gomes", club: "Benfica", year: 1990, fame: 3, lo: 74, hi: 82, bio: "Capitão da Seleção na Copa de 90 e líder da zaga do Benfica finalista da Copa dos Campeões de 1990." },
  { name: "Diego Carlos", club: "Sevilla", year: 2020, fame: 3, lo: 71, hi: 80, bio: "Zagueiro brasileiro campeão da Liga Europa com o Sevilla em 2020, antes de ir pra Premier League." },
  { name: "Federico Fazio", club: "Sevilla", year: 2012, fame: 3, lo: 65, hi: 77, bio: "Zagueiro argentino de quase dois metros, campeão da Liga Europa com o Sevilla." },
  { name: "Basile Boli", club: "Marseille", year: 1993, fame: 4, lo: 79, hi: 86, bio: "Fez de cabeça o gol do título do Marseille na final da Champions de 1993 contra o Milan." },
  { name: "Mozer", club: "Marseille", year: 1991, fame: 4, lo: 77, hi: 85, bio: "Depois do Flamengo, virou ídolo no Marseille tricampeão francês e finalista da Copa dos Campeões de 1991." },
  { name: "Roberto Ayala", club: "Valencia", year: 2002, fame: 4, lo: 82, hi: 88, bio: "\"El Ratón\" — zagueiro argentino do Valencia campeão espanhol de 2002 e 2004." },
  { name: "Carlos Marchena", club: "Valencia", year: 2004, fame: 3, lo: 71, hi: 80, bio: "Zagueiro do Valencia campeão da Liga e da Copa da UEFA em 2004, depois campeão do mundo com a Espanha." },
  { name: "Samuel Kuffour", club: "Bayern", year: 2001, fame: 3, lo: 74, hi: 82, bio: "Zagueiro ganês do Bayern campeão da Champions de 2001." },
]
const L35_EU_MEI: C[] = [
  { name: "Gabi", club: "Atlético de Madrid", year: 2014, fame: 3, lo: 73, hi: 81, bio: "Capitão e cérebro do Atlético de Madrid campeão espanhol de 2014." },
  { name: "Arda Turan", club: "Atlético de Madrid", year: 2014, fame: 3, lo: 74, hi: 82, bio: "Meia turco de drible e passe, peça criativa do Atlético campeão espanhol de 2014." },
  { name: "Rubén Baraja", club: "Valencia", year: 2004, fame: 3, lo: 74, hi: 82, bio: "\"El Pipo\" — volante do Valencia bicampeão espanhol, chegava na área e fazia gol." },
  { name: "Jesús Navas", club: "Sevilla", year: 2010, fame: 3, lo: 74, hi: 82, bio: "Ponta veloz e cria do Sevilla, campeão do mundo com a Espanha em 2010." },
  { name: "Enzo Fernández", club: "Benfica", year: 2022, fame: 3, lo: 77, hi: 85, promessa: true, bio: "Volante que o Benfica comprou do River e virou campeão do mundo e melhor jovem da Copa de 2022." },
  { name: "Maniche", club: "Porto", year: 2004, fame: 3, lo: 74, hi: 82, bio: "Meia de chute forte do Porto do Mourinho campeão da Champions de 2004." },
  { name: "João Moutinho", club: "Porto", year: 2011, fame: 3, lo: 74, hi: 82, bio: "Meia do Porto invicto campeão português e da Liga Europa de 2011, e campeão da Euro 2016." },
  { name: "Costinha", club: "Porto", year: 2004, fame: 3, lo: 71, hi: 80, bio: "Volante do Porto campeão da Champions de 2004 — o gol contra o Manchester United que o Mourinho comemorou correndo pela lateral." },
  { name: "Jari Litmanen", club: "Ajax", year: 1995, fame: 4, lo: 79, hi: 86, bio: "O maior jogador da história da Finlândia — o camisa 10 do Ajax campeão da Champions de 1995." },
  { name: "Ronald de Boer", club: "Ajax", year: 1995, fame: 4, lo: 79, hi: 86, bio: "Gêmeo do Frank, meia do Ajax campeão da Champions de 1995." },
  { name: "Johan Neeskens", club: "Ajax", year: 1972, fame: 5, lo: 90, hi: 96, bio: "Motor do Ajax tricampeão europeu nos anos 70 e da Holanda do \"futebol total\" vice em 1974." },
  { name: "Donny van de Beek", club: "Ajax", year: 2019, fame: 3, lo: 74, hi: 84, promessa: true, bio: "Meia de chegada do Ajax semifinalista da Champions de 2019." },
  { name: "Yohan Cabaye", club: "Newcastle", year: 2012, fame: 3, lo: 69, hi: 78, bio: "Meia francês de passe e chute de fora, destaque do Newcastle quinto colocado em 2012." },
  { name: "Julian Draxler", club: "Schalke", year: 2013, fame: 3, lo: 75, hi: 84, promessa: true, bio: "Revelação do Schalke que virou campeão do mundo com a Alemanha em 2014." },
  { name: "Kai Havertz", club: "Leverkusen", year: 2020, fame: 3, lo: 76, hi: 85, promessa: true, bio: "Joia do Leverkusen que saiu pro Chelsea e fez o gol do título da Champions de 2021." },
  { name: "Dejan Savićević", club: "Milan", year: 1994, fame: 4, lo: 80, hi: 86, bio: "O \"Gênio\" do Milan — o chute de cobertura na final da Champions de 1994, nos 4 a 0 sobre o Barcelona." },
  { name: "Tomáš Rosický", club: "Dortmund", year: 2002, fame: 3, lo: 77, hi: 85, promessa: true, bio: "\"O Pequeno Mozart\" — meia tcheco do Dortmund campeão alemão de 2002, antes do Arsenal." },
  { name: "Sergej Milinković-Savić", club: "Lazio", year: 2018, fame: 4, lo: 80, hi: 87, bio: "Meia sérvio alto e técnico, cérebro da Lazio por quase uma década." },
  { name: "Miralem Pjanić", club: "Juventus", year: 2018, fame: 4, lo: 77, hi: 84, bio: "Meia bósnio do passe e da bola parada, peça da Juventus multicampeã italiana." },
  { name: "Rodrigo Bentancur", club: "Juventus", year: 2019, fame: 3, lo: 71, hi: 80, bio: "Volante uruguaio da Juventus campeã italiana, depois do Tottenham." },
  { name: "Dejan Stanković", club: "Inter", year: 2010, fame: 4, lo: 77, hi: 84, bio: "Meia sérvio de chute forte, peça da Inter tríplice campeã de 2010." },
  { name: "Sulley Muntari", club: "Inter", year: 2010, fame: 3, lo: 69, hi: 78, bio: "Volante ganês da Inter tríplice campeã de 2010." },
]
const L35_EU_ATA: C[] = [
  { name: "Alexandre Lacazette", club: "Lyon", year: 2017, fame: 3, lo: 74, hi: 82, bio: "Artilheiro do Lyon por anos antes de ir pro Arsenal — faro de gol de centroavante." },
  { name: "Memphis Depay", club: "Lyon", year: 2020, fame: 3, lo: 73, hi: 81, bio: "Atacante holandês driblador, capitão e artilheiro do Lyon." },
  { name: "Luís Fabiano", club: "Sevilla", year: 2007, fame: 4, lo: 77, hi: 84, bio: "\"O Fabuloso\" na Espanha: artilheiro do Sevilla bicampeão da Copa da UEFA." },
  { name: "Carlos Bacca", club: "Sevilla", year: 2015, fame: 3, lo: 71, hi: 80, bio: "Centroavante colombiano, dois gols na final da Liga Europa de 2015 pelo Sevilla." },
  { name: "Mamadou Niang", club: "Marseille", year: 2010, fame: 3, lo: 67, hi: 77, bio: "Capitão e artilheiro do Marseille campeão francês de 2010." },
  { name: "Claudio López", club: "Valencia", year: 2000, fame: 3, lo: 74, hi: 82, bio: "\"El Piojo\" — atacante veloz do Valencia finalista da Champions em 2000." },
  { name: "Roberto Soldado", club: "Valencia", year: 2012, fame: 3, lo: 69, hi: 78, bio: "Centroavante goleador do Valencia de 2010 a 2013." },
  { name: "Patrik Schick", club: "Leverkusen", year: 2021, fame: 3, lo: 69, hi: 78, bio: "Centroavante tcheco do golaço do meio de campo na Euro 2020, artilheiro do Leverkusen." },
  { name: "Asprilla", club: "Parma", year: 1995, fame: 4, lo: 77, hi: 84, bio: "O auge do \"Tino\": campeão da Copa da UEFA de 1995 e autor da falta que acabou com a invencibilidade do Milan." },
  { name: "Enrico Chiesa", club: "Parma", year: 1998, fame: 3, lo: 73, hi: 81, bio: "Atacante do Parma campeão da Copa da UEFA de 1999 — o pai do Federico Chiesa." },
  { name: "Predrag Mijatović", club: "Real Madrid", year: 1998, fame: 4, lo: 79, hi: 86, bio: "Atacante montenegrino que fez o gol da 7ª Champions do Real Madrid, contra a Juventus, em 1998." },
  { name: "Jan Koller", club: "Dortmund", year: 2002, fame: 3, lo: 73, hi: 81, bio: "Centroavante gigante tcheco, parceiro do Rosický no Dortmund campeão alemão de 2002." },
  { name: "Darwin Núñez", club: "Benfica", year: 2022, fame: 3, lo: 76, hi: 85, promessa: true, bio: "Centroavante uruguaio veloz que explodiu no Benfica antes de ir pro Liverpool." },
  { name: "Dušan Vlahović", club: "Fiorentina", year: 2021, fame: 3, lo: 76, hi: 84, promessa: true, bio: "Centroavante sérvio artilheiro da Fiorentina antes de ir pra Juventus." },
  { name: "Mehdi Taremi", club: "Porto", year: 2022, fame: 3, lo: 74, hi: 82, bio: "Artilheiro iraniano do Porto — fez gol de bicicleta contra o Chelsea na Champions." },
  { name: "Luis Díaz", club: "Liverpool", year: 2023, fame: 4, lo: 77, hi: 84, bio: "Ponta colombiano driblador do Liverpool — artilheiro da Copa América de 2021 ao lado do Messi e campeão inglês em 2025." },
  { name: "José Altafini", club: "Milan", year: 1963, fame: 4, lo: 80, hi: 86, bio: "O \"Mazzola\" campeão do mundo com o Brasil em 1958 que virou ídolo na Itália — fez os dois gols do Milan na final da Copa dos Campeões de 1963." },
]

// ─── 🧱 LOTE 36 (28/09): 23 famosos que não estavam em baralho nenhum ─────────
// Pedido do Diego: *"jogadores MT famosos que não estão em baralho nenhum"*, escolhidos
// pra fechar setor de clube no Leilão de Clubes (16) + 7 bônus. Todos no baralho EUROPA
// (o país do clube manda). Conferidos pelo nome E pelo sobrenome nos 3 baralhos.
// ⚠️ Robbie Keane (Tottenham) NÃO é o Roy Keane (Man United, que já estava no jogo).
const L36_EU_LAT: C[] = [
  { name: "Vincent Candela", club: "Roma", year: 2001, fame: 3, lo: 73, hi: 82, bio: "Lateral francês campeão do mundo em 98 e do Scudetto da Roma de 2001." },
  { name: "Robin Gosens", club: "Atalanta", year: 2020, fame: 3, lo: 70, hi: 79, bio: "Ala alemão que chegava na área como centroavante na Atalanta de Gasperini." },
  { name: "Amedeo Carboni", club: "Valencia", year: 2001, fame: 3, lo: 69, hi: 78, bio: "Lateral-esquerdo italiano do Valencia de duas finais seguidas de Champions." },
  { name: "Djibril Sidibé", club: "Monaco", year: 2017, fame: 3, lo: 69, hi: 78, bio: "Lateral-direito do Monaco campeão francês de 2017, o time do Mbappé." },
  { name: "Christian Fuchs", club: "Leicester", year: 2016, fame: 3, lo: 69, hi: 78, bio: "Lateral austríaco do Leicester campeão inglês de 2016, o maior milagre da Premier." },
  { name: "Alex Sandro", club: "Juventus", year: 2018, fame: 3, lo: 74, hi: 82, bio: "Lateral-esquerdo brasileiro da Juventus que empilhava Scudetto atrás de Scudetto." },
]
const L36_EU_ZAG: C[] = [
  { name: "Jürgen Kohler", club: "Dortmund", year: 1997, fame: 4, lo: 80, hi: 86, bio: "Zagueiro campeão do mundo em 90 e da Champions de 97 com o Dortmund." },
  { name: "Kostas Manolas", club: "Roma", year: 2018, fame: 3, lo: 69, hi: 78, bio: "Zagueiro grego do gol de cabeça que eliminou o Barcelona na Champions de 2018." },
]
const L36_EU_MEI: C[] = [
  { name: "Marek Hamšík", club: "Napoli", year: 2017, fame: 4, lo: 78, hi: 84, bio: "O capitão do moicano: maior assistente e símbolo do Napoli por 12 temporadas." },
  { name: "Santi Cazorla", club: "Villarreal", year: 2008, fame: 4, lo: 77, hi: 84, bio: "Meia ambidestro do Villarreal vice-campeão espanhol, antes de brilhar no Arsenal." },
  { name: "Mahamadou Diarra", club: "Lyon", year: 2006, fame: 3, lo: 71, hi: 80, bio: "Volante malinês do Lyon que ganhava o Francês todo ano, depois foi pro Real Madrid." },
]
const L36_EU_ATA: C[] = [
  { name: "Ciro Immobile", club: "Lazio", year: 2020, fame: 4, lo: 80, hi: 86, bio: "Chuteira de Ouro de 2020 com 36 gols pela Lazio — maior artilheiro da história do clube." },
  { name: "Klaas-Jan Huntelaar", club: "Schalke", year: 2012, fame: 4, lo: 77, hi: 84, bio: "O Caçador holandês, artilheiro da Bundesliga de 2012 com o Schalke." },
  { name: "Alexander Isak", club: "Newcastle", year: 2025, fame: 4, lo: 80, hi: 86, bio: "Centroavante sueco que deu ao Newcastle a Copa da Liga de 2025, o primeiro título em décadas." },
  { name: "Robbie Keane", club: "Tottenham", year: 2008, fame: 3, lo: 73, hi: 81, bio: "Atacante irlandês da cambalhota, artilheiro do Tottenham campeão da Copa da Liga de 2008." },
  { name: "Aleksandar Mitrović", club: "Fulham", year: 2022, fame: 3, lo: 71, hi: 80, bio: "Centroavante sérvio que fez 43 gols numa Championship e levou o Fulham de volta." },
  { name: "Victor Boniface", club: "Leverkusen", year: 2024, fame: 3, lo: 71, hi: 80, bio: "Atacante nigeriano do Leverkusen invicto e campeão alemão de 2024." },
  { name: "Jamie Vardy", club: "Leicester", year: 2016, fame: 4, lo: 81, hi: 87, bio: "Da fábrica à Premier: gol em 11 jogos seguidos no Leicester campeão de 2016." },
  { name: "Lorenzo Insigne", club: "Napoli", year: 2017, fame: 4, lo: 79, hi: 85, bio: "O 'Magnífico' de Nápoles: o chute colocado de fora da área era marca registrada." },
  { name: "Dries Mertens", club: "Napoli", year: 2017, fame: 4, lo: 77, hi: 84, bio: "O belga virou centroavante no Napoli e passou o Maradona como maior artilheiro do clube." },
  { name: "Jadon Sancho", club: "Dortmund", year: 2020, fame: 4, lo: 77, hi: 84, bio: "Ponta inglês do Dortmund que empilhava gols e assistências antes dos 20 anos." },
  { name: "Douglas Costa", club: "Bayern", year: 2016, fame: 4, lo: 77, hi: 84, bio: "Ponta brasileiro canhoto e veloz do Bayern de Guardiola." },
  { name: "Giuseppe Signori", club: "Lazio", year: 1993, fame: 4, lo: 79, hi: 85, bio: "Canhoto artilheiro da Série A pela Lazio em 1993, 1994 e 1996." },
]

// ─── 🧱 LOTE 37 (29/09): cartas que fecham setor no Leilão de Clubes — parte EUROPA ─
// Cada uma leva um clube que estava a 1 jogador de virar pacote. Riquelme (Boca, no
// Mundo) e Lincoln (Flamengo, no Brasil) já tinham carta em OUTRO baralho — pode.
const L37_EU_GOL: C[] = [
  { name: "Angelo Peruzzi", club: "Lazio", year: 2005, fame: 3, lo: 73, hi: 81, bio: "Goleiro baixinho e elástico, campeão do mundo em 2006, que fechou a carreira como paredão da Lazio." },
  { name: "Roman Weidenfeller", club: "Dortmund", year: 2012, fame: 3, lo: 68, hi: 77, bio: "O goleiro do Dortmund de Klopp: bicampeão alemão e finalista da Champions de 2013." },
]
const L37_EU_LAT: C[] = [
  { name: "Leonardo Spinazzola", club: "Roma", year: 2021, fame: 3, lo: 73, hi: 82, bio: "Ala canhoto que voava pela esquerda na Itália campeã da Eurocopa de 2021." },
  { name: "José Gayà", club: "Valencia", year: 2019, fame: 3, lo: 70, hi: 79, bio: "Lateral-esquerdo e capitão do Valencia campeão da Copa do Rei de 2019." },
  { name: "Lee Dixon", club: "Arsenal", year: 1998, fame: 3, lo: 72, hi: 80, bio: "Lateral-direito da muralha do Arsenal campeão inglês de 1998 com o Wenger." },
  { name: "Seamus Coleman", club: "Everton", year: 2014, fame: 3, lo: 69, hi: 78, bio: "O irlandês que chegou por 60 mil libras e virou capitão e símbolo do Everton." },
  { name: "Antonio Benarrivo", club: "Parma", year: 1999, fame: 3, lo: 69, hi: 78, bio: "Lateral do Parma milionário que ganhou Copa da UEFA e Recopa nos anos 90." },
  { name: "Layvin Kurzawa", club: "Monaco", year: 2014, fame: 3, lo: 69, hi: 78, bio: "Lateral-esquerdo francês revelado no Monaco antes de ir pro PSG." },
  { name: "Ben Chilwell", club: "Leicester", year: 2019, fame: 3, lo: 69, hi: 78, bio: "Lateral inglês cria da base do Leicester, depois campeão da Champions pelo Chelsea." },
]
const L37_EU_ZAG: C[] = [
  { name: "Chris Smalling", club: "Roma", year: 2021, fame: 3, lo: 69, hi: 78, bio: "Zagueiro inglês que renasceu na Roma e virou xerife da defesa de Mourinho." },
  { name: "Neven Subotić", club: "Dortmund", year: 2011, fame: 3, lo: 72, hi: 79, bio: "Zagueiro sérvio da dupla com o Hummels no Dortmund campeão alemão de 2011." },
  { name: "Ezequiel Garay", club: "Valencia", year: 2017, fame: 3, lo: 70, hi: 78, bio: "Zagueiro argentino vice-campeão do mundo em 2014, líder da defesa do Valencia." },
  { name: "Javi Navarro", club: "Sevilla", year: 2006, fame: 3, lo: 68, hi: 77, bio: "Zagueiro duro e capitão do Sevilla bicampeão da Copa da UEFA em 2006 e 2007." },
]
const L37_EU_MEI: C[] = [
  { name: "Florent Malouda", club: "Lyon", year: 2006, fame: 3, lo: 73, hi: 81, bio: "Meia francês do Lyon que ganhava o Francês todo ano antes de brilhar no Chelsea." },
  { name: "Granit Xhaka", club: "Leverkusen", year: 2024, fame: 4, lo: 78, hi: 84, bio: "O cérebro suíço do Leverkusen invicto e campeão alemão de 2024." },
  { name: "Dani Parejo", club: "Valencia", year: 2019, fame: 3, lo: 73, hi: 81, bio: "Meia de passe fino, capitão do Valencia campeão da Copa do Rei de 2019." },
  { name: "Juan Román Riquelme", club: "Villarreal", year: 2006, fame: 4, lo: 80, hi: 86, bio: "O camisa 10 que levou o pequeno Villarreal à semifinal da Champions de 2006." },
  { name: "Lincoln", club: "Schalke", year: 2006, fame: 3, lo: 70, hi: 78, bio: "Meia brasileiro que foi o maestro do Schalke vice-campeão alemão." },
  { name: "Nicolás Gaitán", club: "Benfica", year: 2015, fame: 3, lo: 70, hi: 78, bio: "Meia-ponta argentino driblador do Benfica tricampeão português." },
]
const L37_EU_ATA: C[] = [
  { name: "Jermain Defoe", club: "Tottenham", year: 2009, fame: 3, lo: 73, hi: 81, bio: "Baixinho matador do Tottenham que fez 5 gols num jogo só contra o Wigan." },
  { name: "Dušan Tadić", club: "Ajax", year: 2021, fame: 3, lo: 74, hi: 82, bio: "Capitão sérvio do Ajax que chegou à semifinal da Champions de 2019." },
  { name: "Paco Alcácer", club: "Valencia", year: 2015, fame: 3, lo: 69, hi: 78, bio: "Centroavante cria do Valencia, depois reserva do trio MSN no Barcelona." },
  { name: "Chris Waddle", club: "Marseille", year: 1991, fame: 3, lo: 73, hi: 81, bio: "Ponta inglês do mullet e do drible, ídolo do Marseille tricampeão francês." },
  { name: "Ulf Kirsten", club: "Leverkusen", year: 1997, fame: 4, lo: 77, hi: 84, bio: "Três vezes artilheiro da Bundesliga — o maior goleador da história do Leverkusen." },
  { name: "Tomas Brolin", club: "Parma", year: 1994, fame: 3, lo: 71, hi: 80, bio: "Atacante sueco do Parma que foi 3º na Copa de 1994 com a Suécia." },
  { name: "Louis Saha", club: "Fulham", year: 2004, fame: 3, lo: 70, hi: 78, bio: "Atacante francês que explodiu no Fulham e foi comprado pelo Manchester United." },
]


// ─── 🌎 LOTE 40 (Europa) — 01/10: os clubes da carreira internacional que não fechavam um 11 ───
// Diego: "famosos, sendo ruim, muito ruim, bom ou muito bom, mas conhecido do público". Convocação
// internacional = só os jogadores do clube no baralho, então cada clube precisa fechar 1 GOL · 2 LAT ·
// 2 ZAG · 3 MEI · 3 ATA. Nenhum nome repete jogador que já existe neste baralho (conferido em 01/10).
const L40_EU_GOL: C[] = [
  { name: "Maarten Stekelenburg", club: "Ajax", year: 2010, fame: 3, lo: 71, hi: 80, bio: "Goleiro do Ajax titular da Holanda na final da Copa de 2010." },
  { name: "Michel Preud'homme", club: "Benfica", year: 1995, fame: 4, lo: 82, hi: 88, bio: "Melhor goleiro da Copa de 94, ídolo do Benfica nos anos 90." },
  { name: "Alex Meret", club: "Napoli", year: 2023, fame: 3, lo: 71, hi: 80, bio: "Goleiro do Napoli campeão italiano de 2023, o primeiro desde Maradona." },
  { name: "Ed de Goey", club: "Feyenoord", year: 1993, fame: 3, lo: 71, hi: 80, bio: "Goleiro do Feyenoord campeão holandês de 1993, depois Chelsea." },
  { name: "Steve Mandanda", club: "Marseille", year: 2010, fame: 3, lo: 71, hi: 80, bio: "Recordista de jogos pelo Olympique de Marseille, campeão francês de 2010." },
  { name: "René Adler", club: "Leverkusen", year: 2008, fame: 3, lo: 71, hi: 80, bio: "Goleiro revelado no Leverkusen, titular da Alemanha antes de perder a Copa de 2010 por lesão." },
  { name: "Santiago Cañizares", club: "Valencia", year: 2002, fame: 4, lo: 82, hi: 88, bio: "Goleiro do Valencia bicampeão espanhol e campeão da Copa da UEFA de 2004." },
  { name: "Grégory Coupet", club: "Lyon", year: 2005, fame: 3, lo: 71, hi: 80, bio: "Goleiro do Lyon heptacampeão francês." },
  { name: "Nick Pope", club: "Newcastle", year: 2023, fame: 3, lo: 71, hi: 80, bio: "Goleiro do Newcastle de volta à Champions em 2023." },
  { name: "Cláudio Taffarel", club: "Galatasaray", year: 2000, fame: 4, lo: 82, hi: 88, bio: "O goleiro do penta pegou pênaltis no título da Copa da UEFA do Galatasaray em 2000." },
  { name: "Jacky Munaron", club: "Anderlecht", year: 1983, fame: 3, lo: 64, hi: 76, bio: "Goleiro do Anderlecht campeão da Copa da UEFA de 1983." },
  { name: "Andriy Pyatov", club: "Shakhtar Donetsk", year: 2011, fame: 3, lo: 71, hi: 80, bio: "Goleiro do Shakhtar por mais de uma década, titular da Ucrânia." },
]
const L40_EU_LAT: C[] = [
  { name: "José Bosingwa", club: "Porto", year: 2007, fame: 3, lo: 73, hi: 82, bio: "Lateral do Porto tricampeão português antes de Chelsea." },
  { name: "Alex Telles", club: "Porto", year: 2019, fame: 3, lo: 73, hi: 82, bio: "Lateral-esquerdo do Porto bicampeão português, depois Manchester United." },
  { name: "Ulrich van Gobbel", club: "Feyenoord", year: 1993, fame: 3, lo: 65, hi: 77, bio: "Lateral do Feyenoord campeão holandês de 1993." },
  { name: "Bruno Martins Indi", club: "Feyenoord", year: 2012, fame: 3, lo: 65, hi: 77, bio: "Defensor do Feyenoord titular da Holanda na Copa de 2014." },
  { name: "Jocelyn Angloma", club: "Marseille", year: 1993, fame: 3, lo: 73, hi: 82, bio: "Lateral do Marseille campeão da Champions de 1993." },
  { name: "Anthony Réveillère", club: "Lyon", year: 2008, fame: 3, lo: 65, hi: 77, bio: "Lateral do Lyon heptacampeão francês." },
  { name: "João Pereira", club: "Sporting", year: 2011, fame: 3, lo: 65, hi: 77, bio: "Lateral do Sporting titular de Portugal na Euro de 2012." },
  { name: "Danny McGrain", club: "Celtic", year: 1975, fame: 4, lo: 82, hi: 88, bio: "Um dos maiores laterais da história escocesa, 20 anos de Celtic." },
  { name: "Steve Staunton", club: "Aston Villa", year: 1995, fame: 3, lo: 65, hi: 77, bio: "Lateral irlandês do Aston Villa campeão da Copa da Liga de 1994 e 1996." },
  { name: "Kieran Trippier", club: "Newcastle", year: 2023, fame: 3, lo: 73, hi: 82, bio: "Lateral que liderou o Newcastle de volta à Champions." },
  { name: "Ergün Penbe", club: "Galatasaray", year: 2000, fame: 3, lo: 65, hi: 77, bio: "Lateral do Galatasaray campeão da Copa da UEFA de 2000." },
  { name: "Ümit Davala", club: "Galatasaray", year: 2000, fame: 3, lo: 73, hi: 82, bio: "Lateral do Galatasaray campeão europeu e da Turquia 3ª colocada na Copa de 2002." },
  { name: "Arthur Numan", club: "Rangers", year: 1999, fame: 3, lo: 73, hi: 82, bio: "Lateral holandês do Rangers, titular na Euro de 2000." },
  { name: "Fernando Ricksen", club: "Rangers", year: 2003, fame: 3, lo: 65, hi: 77, bio: "Lateral holandês do Rangers, eleito melhor jogador da Escócia em 2005." },
  { name: "Olivier Deschacht", club: "Anderlecht", year: 2010, fame: 3, lo: 65, hi: 77, bio: "Recordista de jogos pelo Anderlecht nos anos 2000." },
  { name: "Darijo Srna", club: "Shakhtar Donetsk", year: 2011, fame: 4, lo: 81, hi: 87, bio: "O capitão croata recordista de jogos pelo Shakhtar." },
  { name: "Răzvan Raț", club: "Shakhtar Donetsk", year: 2009, fame: 3, lo: 73, hi: 82, bio: "Lateral romeno do Shakhtar campeão da Copa da UEFA de 2009." },
]
const L40_EU_ZAG: C[] = [
  { name: "Stan Valckx", club: "PSV", year: 1988, fame: 3, lo: 64, hi: 76, bio: "Zagueiro do PSV campeão europeu de 1988." },
  { name: "John de Wolf", club: "Feyenoord", year: 1993, fame: 3, lo: 64, hi: 76, bio: "Zagueiro de cabelo comprido do Feyenoord campeão de 1993." },
  { name: "Ron Vlaar", club: "Feyenoord", year: 2008, fame: 3, lo: 64, hi: 76, bio: "Capitão do Feyenoord campeão da Copa da Holanda de 2008." },
  { name: "Jens Nowotny", club: "Leverkusen", year: 2002, fame: 3, lo: 71, hi: 80, bio: "Capitão do Leverkusen vice-campeão de tudo em 2002." },
  { name: "Jonathan Tah", club: "Leverkusen", year: 2024, fame: 3, lo: 71, hi: 80, bio: "Zagueiro do Leverkusen campeão alemão invicto de 2024." },
  { name: "Kamil Glik", club: "Monaco", year: 2017, fame: 3, lo: 71, hi: 80, bio: "Zagueiro polonês do Monaco campeão francês de 2017." },
  { name: "Franck Dumas", club: "Monaco", year: 1997, fame: 3, lo: 64, hi: 76, bio: "Zagueiro do Monaco campeão francês de 1997." },
  { name: "Anderson Polga", club: "Sporting", year: 2003, fame: 3, lo: 71, hi: 80, bio: "O zagueiro campeão do mundo em 2002 pelo Brasil foi ídolo do Sporting." },
  { name: "Billy McNeill", club: "Celtic", year: 1967, fame: 4, lo: 83, hi: 89, bio: "Capitão dos Lisbon Lions, o Celtic campeão europeu de 1967." },
  { name: "Bobo Baldé", club: "Celtic", year: 2003, fame: 3, lo: 71, hi: 80, bio: "Zagueiro guineense do Celtic vice da Copa da UEFA de 2003." },
  { name: "Paul McGrath", club: "Aston Villa", year: 1993, fame: 4, lo: 83, hi: 89, bio: "O irlandês foi eleito o melhor jogador da Premier League em 1993 pelo Villa." },
  { name: "Olof Mellberg", club: "Aston Villa", year: 2004, fame: 3, lo: 71, hi: 80, bio: "Capitão sueco do Aston Villa nos anos 2000." },
  { name: "Bülent Korkmaz", club: "Galatasaray", year: 2000, fame: 3, lo: 71, hi: 80, bio: "Capitão do Galatasaray campeão da Copa da UEFA de 2000." },
  { name: "Gheorghe Popescu", club: "Galatasaray", year: 2000, fame: 4, lo: 80, hi: 87, bio: "Romeno ex-Barcelona que converteu o pênalti do título europeu do Galatasaray." },
  { name: "Richard Gough", club: "Rangers", year: 1992, fame: 4, lo: 81, hi: 87, bio: "Capitão do Rangers nos nove títulos seguidos." },
  { name: "Terry Butcher", club: "Rangers", year: 1988, fame: 4, lo: 81, hi: 87, bio: "O capitão da Inglaterra foi o xerife do Rangers tricampeão escocês." },
  { name: "Georges Grün", club: "Anderlecht", year: 1988, fame: 3, lo: 71, hi: 80, bio: "Zagueiro do Anderlecht e da Bélgica 4ª colocada na Copa de 86." },
  { name: "Hugo Broos", club: "Anderlecht", year: 1983, fame: 3, lo: 64, hi: 76, bio: "Zagueiro do Anderlecht campeão da Copa da UEFA de 1983, depois técnico campeão africano." },
  { name: "Dmytro Chygrynskiy", club: "Shakhtar Donetsk", year: 2009, fame: 3, lo: 71, hi: 80, bio: "Zagueiro do Shakhtar campeão da Copa da UEFA de 2009, vendido ao Barcelona." },
  { name: "Yaroslav Rakitskiy", club: "Shakhtar Donetsk", year: 2011, fame: 3, lo: 71, hi: 80, bio: "Zagueiro canhoto do Shakhtar e da seleção ucraniana." },
]
const L40_EU_MEI: C[] = [
  { name: "Mark van Bommel", club: "PSV", year: 2000, fame: 3, lo: 71, hi: 80, bio: "Volante do PSV tetracampeão holandês antes de Barcelona e Bayern." },
  { name: "Phillip Cocu", club: "PSV", year: 2005, fame: 3, lo: 74, hi: 81, bio: "Voltou do Barcelona pra ser capitão do PSV tricampeão holandês." },
  { name: "Willem van Hanegem", club: "Feyenoord", year: 1970, fame: 4, lo: 82, hi: 88, bio: "O Torto, maestro do Feyenoord campeão europeu e mundial de 1970." },
  { name: "Wim Jansen", club: "Feyenoord", year: 1970, fame: 4, lo: 82, hi: 88, bio: "Volante do Feyenoord campeão da Europa em 1970 e vice-mundial com a Holanda em 74." },
  { name: "Renato Augusto", club: "Leverkusen", year: 2010, fame: 3, lo: 71, hi: 80, bio: "Meia brasileiro do Leverkusen vice-campeão alemão de 2011, depois Corinthians e seleção." },
  { name: "Robson Ponte", club: "Leverkusen", year: 2004, fame: 3, lo: 64, hi: 76, bio: "Meia brasileiro do Leverkusen nos anos 2000, depois ídolo no Urawa Reds." },
  { name: "Ludovic Giuly", club: "Monaco", year: 2003, fame: 3, lo: 71, hi: 80, bio: "Capitão do Monaco vice-campeão da Champions de 2004, depois Barcelona." },
  { name: "Jérôme Rothen", club: "Monaco", year: 2003, fame: 3, lo: 71, hi: 80, bio: "Meia do Monaco vice da Champions de 2004, depois PSG." },
  { name: "Glenn Hoddle", club: "Monaco", year: 1988, fame: 4, lo: 82, hi: 88, bio: "O elegante meia inglês foi campeão francês pelo Monaco de Wenger em 1988." },
  { name: "William Carvalho", club: "Sporting", year: 2015, fame: 3, lo: 71, hi: 80, bio: "Volante do Sporting campeão da Euro de 2016 com Portugal." },
  { name: "Manuel Fernandes", club: "Sporting", year: 2005, fame: 3, lo: 64, hi: 76, bio: "Meia revelado no Sporting, depois Benfica, Valencia e Lokomotiv." },
  { name: "Paul Lambert", club: "Celtic", year: 1998, fame: 3, lo: 71, hi: 80, bio: "Campeão da Champions pelo Dortmund, voltou pra ser capitão do Celtic." },
  { name: "Stiliyan Petrov", club: "Celtic", year: 2003, fame: 3, lo: 71, hi: 80, bio: "Meia búlgaro do Celtic, campeão escocês quatro vezes." },
  { name: "Gareth Barry", club: "Aston Villa", year: 2007, fame: 3, lo: 71, hi: 80, bio: "Capitão do Aston Villa antes de Manchester City e Everton; recordista de jogos na Premier League." },
  { name: "John McGinn", club: "Aston Villa", year: 2021, fame: 3, lo: 71, hi: 80, bio: "Capitão escocês do Aston Villa de volta à Champions." },
  { name: "Jack Grealish", club: "Aston Villa", year: 2020, fame: 3, lo: 71, hi: 80, bio: "Cria do Villa, capitão do time antes da venda recorde pro Manchester City." },
  { name: "Okan Buruk", club: "Galatasaray", year: 2000, fame: 3, lo: 71, hi: 80, bio: "Meia do Galatasaray campeão da Copa da UEFA de 2000, depois Inter." },
  { name: "Emre Belözoğlu", club: "Galatasaray", year: 2000, fame: 3, lo: 71, hi: 80, bio: "Meia do Galatasaray campeão europeu aos 19 anos, depois Inter e Newcastle." },
  { name: "Barry Ferguson", club: "Rangers", year: 2003, fame: 3, lo: 71, hi: 80, bio: "Capitão do Rangers e da Escócia nos anos 2000." },
  { name: "Pär Zetterberg", club: "Anderlecht", year: 1998, fame: 3, lo: 71, hi: 80, bio: "Sueco duas vezes eleito melhor jogador da Bélgica pelo Anderlecht." },
  { name: "Franky Vercauteren", club: "Anderlecht", year: 1983, fame: 3, lo: 71, hi: 80, bio: "O Pequeno Príncipe, meia do Anderlecht campeão da Copa da UEFA de 1983." },
  { name: "Jádson", club: "Shakhtar Donetsk", year: 2009, fame: 3, lo: 71, hi: 80, bio: "Fez o gol do título da Copa da UEFA de 2009 do Shakhtar antes de voltar pro Corinthians." },
  { name: "Taison", club: "Shakhtar Donetsk", year: 2016, fame: 3, lo: 71, hi: 80, bio: "Meia brasileiro, ídolo do Shakhtar por oito temporadas." },
]
const L40_EU_ATA: C[] = [
  { name: "Luc Nilis", club: "PSV", year: 1998, fame: 4, lo: 82, hi: 88, bio: "Belga artilheiro do PSV, parceiro de ataque de Ronaldo e van Nistelrooy." },
  { name: "Wim Kieft", club: "PSV", year: 1988, fame: 3, lo: 71, hi: 80, bio: "Atacante do PSV campeão europeu e da Holanda campeã da Euro de 88." },
  { name: "Cody Gakpo", club: "PSV", year: 2022, fame: 3, lo: 71, hi: 80, bio: "Artilheiro do PSV e da Holanda na Copa de 2022 antes do Liverpool." },
  { name: "Pierre van Hooijdonk", club: "Feyenoord", year: 1999, fame: 3, lo: 71, hi: 80, bio: "Artilheiro do Feyenoord campeão holandês de 1999 e da Copa da UEFA de 2002." },
  { name: "Ove Kindvall", club: "Feyenoord", year: 1970, fame: 4, lo: 82, hi: 88, bio: "Sueco que fez o gol do título europeu do Feyenoord em 1970." },
  { name: "Graziano Pellè", club: "Feyenoord", year: 2013, fame: 3, lo: 71, hi: 80, bio: "Italiano artilheiro do Feyenoord antes de Southampton e seleção." },
  { name: "Dado Pršo", club: "Monaco", year: 2004, fame: 3, lo: 71, hi: 80, bio: "Croata que fez 4 gols num jogo da Champions pelo Monaco vice de 2004." },
  { name: "Wissam Ben Yedder", club: "Monaco", year: 2020, fame: 3, lo: 71, hi: 80, bio: "Artilheiro do Monaco e do Campeonato Francês em 2020." },
  { name: "Delio Onnis", club: "Monaco", year: 1980, fame: 4, lo: 82, hi: 88, bio: "Maior artilheiro da história do Campeonato Francês, ídolo do Monaco." },
  { name: "Simão Sabrosa", club: "Sporting", year: 2004, fame: 3, lo: 71, hi: 80, bio: "Capitão do Sporting vice da Copa da UEFA de 2005 antes do Atlético de Madrid." },
  { name: "Jimmy Johnstone", club: "Celtic", year: 1967, fame: 4, lo: 82, hi: 88, bio: "O Jinky, ponta dos Lisbon Lions, eleito o maior jogador da história do Celtic." },
  { name: "Chris Sutton", club: "Celtic", year: 2001, fame: 3, lo: 71, hi: 80, bio: "Parceiro de Larsson no ataque do Celtic campeão escocês." },
  { name: "Ollie Watkins", club: "Aston Villa", year: 2024, fame: 3, lo: 71, hi: 80, bio: "Artilheiro do Aston Villa e autor do gol da semifinal da Euro de 2024." },
  { name: "Gabriel Agbonlahor", club: "Aston Villa", year: 2010, fame: 3, lo: 64, hi: 76, bio: "Maior artilheiro do Aston Villa na era Premier League." },
  { name: "Burak Yılmaz", club: "Galatasaray", year: 2013, fame: 3, lo: 71, hi: 80, bio: "Artilheiro do Galatasaray na Champions de 2013." },
  { name: "Bafétimbi Gomis", club: "Galatasaray", year: 2018, fame: 3, lo: 71, hi: 80, bio: "Francês artilheiro do Campeonato Turco pelo Galatasaray campeão de 2018." },
  { name: "Ally McCoist", club: "Rangers", year: 1992, fame: 4, lo: 82, hi: 88, bio: "Maior artilheiro da história do Rangers e Chuteira de Ouro europeia em 1992 e 1993." },
  { name: "Mark Hateley", club: "Rangers", year: 1992, fame: 3, lo: 71, hi: 80, bio: "Atacante inglês eleito melhor jogador da Escócia em 1994 pelo Rangers." },
  { name: "Alfredo Morelos", club: "Rangers", year: 2019, fame: 3, lo: 71, hi: 80, bio: "O Búfalo colombiano, artilheiro do Rangers campeão escocês de 2021." },
  { name: "Aruna Dindane", club: "Anderlecht", year: 2004, fame: 3, lo: 71, hi: 80, bio: "Marfinense eleito melhor jogador da Bélgica em 2003 pelo Anderlecht." },
  { name: "Dieumerci Mbokani", club: "Anderlecht", year: 2012, fame: 3, lo: 64, hi: 76, bio: "Congolês artilheiro do Anderlecht campeão belga de 2012 e 2013." },
  { name: "Luiz Adriano", club: "Shakhtar Donetsk", year: 2011, fame: 3, lo: 71, hi: 80, bio: "Artilheiro do Shakhtar, fez 5 gols num jogo de Champions em 2014." },
  { name: "Alex Teixeira", club: "Shakhtar Donetsk", year: 2015, fame: 3, lo: 71, hi: 80, bio: "Artilheiro do Campeonato Ucraniano pelo Shakhtar antes da China." },
  { name: "Andriy Vorobey", club: "Shakhtar Donetsk", year: 2002, fame: 3, lo: 64, hi: 76, bio: "Atacante do Shakhtar campeão ucraniano de 2002." },
]

// ─── 🌍 LOTE 41 (02/10): as 8 seleções novas da Copa do Mundo de 32 ─────────────
// Pedido do Diego: *"vamos fazer 32 países… os jogadores têm que ser famosos, conhecidos
// mundialmente, pode ser ruim ou bom"*. Escócia, Sérvia, Turquia, Irlanda, Suécia, Argélia,
// Gana e Costa do Marfim passam a fechar um 4-3-3 com reserva. Todos em clube europeu →
// baralho Europa. Nenhum jogador repetido no mesmo baralho (conferido).

const L41_EU_GOL: C[] = [
  { name: "Andy Goram", club: "Rangers", year: 1993, fame: 3, lo: 71, hi: 80, bio: "Goleirão do Rangers nos anos dos nove títulos seguidos." },
  { name: "Vladimir Stojković", club: "Partizan", year: 2017, fame: 3, lo: 63, hi: 75, bio: "Goleiro da Sérvia em duas Copas, ídolo do Partizan." },
  { name: "Volkan Demirel", club: "Fenerbahçe", year: 2008, fame: 3, lo: 71, hi: 80, bio: "Goleiro do Fenerbahçe e da Turquia semifinalista da Euro 2008." },
  { name: "Thomas Ravelli", club: "IFK Göteborg", year: 1994, fame: 3, lo: 71, hi: 80, bio: "O goleiro da Suécia terceira colocada na Copa de 94." },
  { name: "Richard Kingson", club: "Wigan", year: 2010, fame: 3, lo: 63, hi: 75, bio: "Goleiro de Gana que quase levou a seleção à semi da Copa de 2010." },
  { name: "Boubacar Barry", club: "Lokeren", year: 2015, fame: 3, lo: 63, hi: 75, bio: "O 'Copa': defendeu e bateu o pênalti do título africano de 2015." },
]

const L41_EU_LAT: C[] = [
  { name: "Kieran Tierney", club: "Celtic", year: 2018, fame: 3, lo: 73, hi: 82, bio: "Lateral-esquerdo cria do Celtic, multicampeão escocês." },
  { name: "Aleksandar Kolarov", club: "Roma", year: 2018, fame: 3, lo: 73, hi: 82, bio: "Lateral da Sérvia com a canhota mais pesada da Itália." },
  { name: "Denis Irwin", club: "Man United", year: 1999, fame: 4, lo: 82, hi: 89, bio: "Lateral do Man United da Tríplice Coroa de 99." },
  { name: "Roland Nilsson", club: "Sheffield Wednesday", year: 1991, fame: 3, lo: 73, hi: 82, bio: "Lateral da Suécia nas Copas de 90 e 94." },
  { name: "Mikael Lustig", club: "Celtic", year: 2016, fame: 3, lo: 63, hi: 75, bio: "Lateral sueco, oito títulos escoceses pelo Celtic." },
  { name: "Faouzi Ghoulam", club: "Napoli", year: 2017, fame: 3, lo: 73, hi: 82, bio: "Lateral-esquerdo da Argélia, titular do Napoli de Sarri." },
  { name: "John Paintsil", club: "Fulham", year: 2010, fame: 3, lo: 63, hi: 75, bio: "Lateral-direito de Gana na Copa de 2010." },
  { name: "Hans Sarpei", club: "Leverkusen", year: 2010, fame: 3, lo: 63, hi: 75, bio: "Lateral de Gana, virou lenda das redes sociais na Alemanha." },
  { name: "Emmanuel Eboué", club: "Arsenal", year: 2008, fame: 3, lo: 67, hi: 77, bio: "Lateral da Costa do Marfim, figura do Arsenal de Wenger." },
]

const L41_EU_ZAG: C[] = [
  { name: "Alan Hansen", club: "Liverpool", year: 1984, fame: 4, lo: 81, hi: 88, bio: "Zagueiro elegante do Liverpool campeão europeu de 84." },
  { name: "Alpay Özalan", club: "Aston Villa", year: 2001, fame: 3, lo: 71, hi: 80, bio: "Zagueiro da Turquia terceira colocada na Copa de 2002." },
  { name: "Merih Demiral", club: "Juventus", year: 2020, fame: 3, lo: 71, hi: 80, bio: "Zagueiro turco campeão italiano pela Juventus." },
  { name: "Richard Dunne", club: "Man City", year: 2008, fame: 3, lo: 71, hi: 80, bio: "Zagueiro da Irlanda, capitão do Man City antes da era dos títulos." },
  { name: "Victor Lindelöf", club: "Man United", year: 2019, fame: 3, lo: 71, hi: 80, bio: "Zagueiro da Suécia nas quartas da Copa de 2018." },
  { name: "Patrik Andersson", club: "Bayern", year: 2001, fame: 3, lo: 71, hi: 80, bio: "Zagueiro sueco do Bayern campeão europeu de 2001." },
  { name: "Madjid Bougherra", club: "Rangers", year: 2009, fame: 3, lo: 71, hi: 80, bio: "Zagueiro e capitão da Argélia na Copa de 2010." },
  { name: "Aïssa Mandi", club: "Real Betis", year: 2019, fame: 3, lo: 63, hi: 75, bio: "Zagueiro da Argélia campeã africana de 2019." },
  { name: "John Mensah", club: "Lyon", year: 2008, fame: 3, lo: 71, hi: 80, bio: "Zagueiro de Gana, o 'Rock of Gibraltar' das Copas de 2006 e 2010." },
  { name: "Kolo Touré", club: "Arsenal", year: 2004, fame: 4, lo: 81, hi: 88, bio: "Zagueiro dos Invencíveis do Arsenal de 2004." },
  { name: "Eric Bailly", club: "Man United", year: 2017, fame: 3, lo: 63, hi: 75, bio: "Zagueiro marfinense do Man United campeão da Liga Europa." },
]

const L41_EU_MEI: C[] = [
  { name: "Graeme Souness", club: "Liverpool", year: 1984, fame: 4, lo: 80, hi: 87, bio: "O capitão de ferro do Liverpool campeão europeu." },
  { name: "Scott McTominay", club: "Napoli", year: 2025, fame: 4, lo: 80, hi: 87, bio: "Meia escocês, craque do Napoli campeão italiano de 2025." },
  { name: "Dragan Stojković", club: "Estrela Vermelha", year: 1990, fame: 4, lo: 80, hi: 87, bio: "Piksi, o maestro da Iugoslávia na Copa de 90." },
  { name: "Liam Brady", club: "Juventus", year: 1981, fame: 4, lo: 80, hi: 87, bio: "Meia irlandês de canhota mágica, campeão pela Juventus." },
  { name: "Damien Duff", club: "Chelsea", year: 2005, fame: 3, lo: 71, hi: 80, bio: "Ponta da Irlanda campeão inglês com o Chelsea de Mourinho." },
  { name: "Dejan Kulusevski", club: "Tottenham", year: 2023, fame: 3, lo: 71, hi: 80, bio: "Meia-ponta da Suécia, titular do Tottenham." },
  { name: "Emil Forsberg", club: "RB Leipzig", year: 2017, fame: 3, lo: 71, hi: 80, bio: "Meia sueco, rei das assistências na Bundesliga." },
  { name: "Sofiane Feghouli", club: "Valencia", year: 2013, fame: 3, lo: 71, hi: 80, bio: "Meia da Argélia que chegou às oitavas da Copa de 2014." },
  { name: "Ismaël Bennacer", club: "Milan", year: 2022, fame: 3, lo: 71, hi: 80, bio: "Volante da Argélia campeão italiano com o Milan." },
  { name: "Yacine Brahimi", club: "Porto", year: 2015, fame: 3, lo: 71, hi: 80, bio: "Meia driblador da Argélia, destaque do Porto." },
  { name: "Franck Kessié", club: "Milan", year: 2021, fame: 3, lo: 71, hi: 80, bio: "Meia da Costa do Marfim, motor do Milan campeão." },
  { name: "Didier Zokora", club: "Tottenham", year: 2008, fame: 3, lo: 62, hi: 74, bio: "Volante da Costa do Marfim nas Copas de 2006 e 2010." },
]

const L41_EU_ATA: C[] = [
  { name: "Nihat Kahveci", club: "Real Sociedad", year: 2003, fame: 3, lo: 71, hi: 80, bio: "Atacante turco vice-campeão espanhol com a Real Sociedad." },
  { name: "Kenan Yıldız", club: "Juventus", year: 2025, fame: 3, lo: 71, hi: 80, bio: "A joia turca que veste a 10 da Juventus." },
  { name: "Niall Quinn", club: "Sunderland", year: 1999, fame: 3, lo: 71, hi: 80, bio: "Centroavante da Irlanda nas Copas de 90 e 2002." },
  { name: "Tony Yeboah", club: "Leeds", year: 1995, fame: 4, lo: 80, hi: 87, bio: "Atacante de Gana, dono de golaços históricos pelo Leeds." },
  { name: "André Ayew", club: "Marseille", year: 2011, fame: 3, lo: 71, hi: 80, bio: "Atacante de Gana, filho de Abedi Pelé, ídolo do Marseille." },
  { name: "Mohammed Kudus", club: "West Ham", year: 2024, fame: 3, lo: 71, hi: 80, bio: "Atacante driblador de Gana, destaque do West Ham." },
]


// ─── 📚 LOTE 42 (04/10): Fiorentina vira coleção (11+ cartas) ─────────────
// Pedido do Diego: completar clubes com famosos que jogaram lá no auge, cada um na categoria
// daquele clube e daquele ano. Ninguém repetido no mesmo baralho (conferido).
const L42_EU_GOL: C[] = [
  { name: "Francesco Toldo", club: "Fiorentina", year: 1999, fame: 4, lo: 80, hi: 87, bio: "Goleirão da Fiorentina e da Itália, herói da semifinal da Euro 2000." },
]
const L42_EU_ZAG: C[] = [
  { name: "Wes Morgan", club: "Leicester", year: 2016, fame: 3, lo: 71, hi: 80, bio: "Capitão do Leicester campeão inglês de 2015-16, a maior zebra da história da Premier League." },
]
const L42_EU_MEI: C[] = [
  { name: "Giancarlo Antognoni", club: "Fiorentina", year: 1982, fame: 5, lo: 90, hi: 97, bio: "O maior ídolo da Fiorentina, campeão do mundo com a Itália em 1982." },
]
const L42_EU_ATA: C[] = [
  { name: "Kurt Hamrin", club: "Fiorentina", year: 1960, fame: 4, lo: 80, hi: 87, bio: "Ponta sueco, um dos maiores artilheiros da história da Fiorentina." },
  { name: "Adrian Mutu", club: "Fiorentina", year: 2008, fame: 4, lo: 80, hi: 87, bio: "Atacante romeno, artilheiro e ídolo da Fiorentina nos anos 2000." },
  { name: "Federico Chiesa", club: "Fiorentina", year: 2019, fame: 3, lo: 75, hi: 84, promessa: true, bio: "Revelado pela Fiorentina antes de brilhar pela Itália." },
  { name: "Edmundo", club: "Fiorentina", year: 1998, fame: 3, lo: 71, hi: 80, bio: "O Animal passou pela Fiorentina no fim dos anos 90, ao lado de Batistuta." },
]

// ─── 📚 LOTE 44 (21/10): pedido do Diego — Jorginho do Chelsea, Bruno Guimarães e Joelinton do Newcastle, Peyroteo e Bobby Tambling ─────────────
// Categoria de cada um no clube e no ano da carta. O Jorginho do Chelsea é OUTRA pessoa (o volante ítalo-brasileiro),
// não o lateral do tetra que já está no baralho — o país vai carta a carta em PAIS_POR_CARTA.
// 🌟 21/10 (Diego: "pesquise jogadores atuais… de 2026 que estão chamando atenção"): a geração que estourou em 2025/26 e na
// Copa do Mundo 2026. Carta = clube de 2026; os mais novos levam 💎 promessa.
const L44_EU_ZAG: C[] = [
  { name: "Pau Cubarsí", club: "Barcelona", year: 2026, fame: 4, lo: 79, hi: 86, bio: "Zagueiro de 19 anos, titular do Barcelona e da Espanha na Copa do Mundo de 2026." },
  { name: "Jérémy Jacquet", club: "Liverpool", year: 2026, fame: 3, lo: 65, hi: 76, promessa: true, bio: "Zagueiro francês, a surpresa do Liverpool na temporada 2026/27." },
]
const L44_EU_MEI: C[] = [
  { name: "Arda Güler", club: "Real Madrid", year: 2026, fame: 4, lo: 77, hi: 85, bio: "Meia turco eleito pela UEFA a revelação da Champions 2025/26." },
  { name: "Franco Mastantuono", club: "Real Madrid", year: 2026, fame: 3, lo: 72, hi: 84, promessa: true, bio: "Joia argentina que saiu do River Plate para o Real Madrid." },
  { name: "Max Dowman", club: "Arsenal", year: 2026, fame: 3, lo: 69, hi: 83, promessa: true, bio: "Aos 16 anos, o mais novo a jogar a Champions e a fazer gol na Premier League." },
  { name: "Lennart Karl", club: "Bayern", year: 2026, fame: 3, lo: 72, hi: 83, promessa: true, bio: "A revelação do Bayern em 2025/26." },
  { name: "Nico Paz", club: "Como", year: 2026, fame: 3, lo: 73, hi: 81, bio: "Meia argentino do Como, líder de assistências do Campeonato Italiano em 2025/26." },
  { name: "Rayan Cherki", club: "Man City", year: 2026, fame: 3, lo: 74, hi: 82, bio: "Meia francês de drible e passe, comprado pelo Manchester City." },
  { name: "Johan Manzambi", club: "Freiburg", year: 2026, fame: 3, lo: 72, hi: 83, promessa: true, bio: "Meia de 20 anos, três gols pela Suíça na fase de grupos da Copa de 2026." },
  { name: "Ayyoub Bouaddi", club: "Lille", year: 2026, fame: 3, lo: 71, hi: 83, promessa: true, bio: "Volante de 18 anos do Lille, uma das revelações de Marrocos na Copa de 2026." },
  { name: "Kobbie Mainoo", club: "Man United", year: 2026, fame: 3, lo: 69, hi: 78, bio: "Meia formado no Manchester United, passe limpo e calma com a bola." },
  { name: "Jorginho", club: "Chelsea", year: 2021, fame: 4, lo: 83, hi: 89, bio: "Volante ítalo-brasileiro, nascido em Imbituba (SC). Em 2021 foi campeão da Champions com o Chelsea e da Euro com a Itália, e 3º na Bola de Ouro." },
  { name: "Bruno Guimarães", club: "Newcastle", year: 2025, fame: 4, lo: 82, hi: 88, bio: "Capitão e cérebro do Newcastle, campeão da Copa da Liga Inglesa de 2025 — o primeiro título do clube em 70 anos." },
  { name: "Joelinton", club: "Newcastle", year: 2023, fame: 3, lo: 73, hi: 81, bio: "Chegou como centroavante e virou o motor do meio do Newcastle que voltou à Champions." },
]
const L44_EU_ATA: C[] = [
  { name: "Désiré Doué", club: "PSG", year: 2026, fame: 4, lo: 78, hi: 86, bio: "Atacante francês do PSG, um dos nomes da França na Copa de 2026." },
  { name: "Estêvão", club: "Chelsea", year: 2026, fame: 3, lo: 75, hi: 85, promessa: true, bio: "Ponta brasileiro que saiu do Palmeiras para o Chelsea por mais de 60 milhões de euros." },
  { name: "Andreas Schjelderup", club: "Benfica", year: 2026, fame: 3, lo: 69, hi: 78, bio: "Deu as duas assistências para Haaland na vitória da Noruega sobre o Brasil na Copa de 2026." },
  { name: "Julio Enciso", club: "Strasbourg", year: 2026, fame: 3, lo: 67, hi: 76, bio: "Fez o gol do Paraguai que ajudou a eliminar a Alemanha na Copa de 2026." },
  { name: "Fernando Peyroteo", club: "Sporting", year: 1947, fame: 5, lo: 90, hi: 97, bio: "Centroavante dos Cinco Violinos do Sporting, dono de uma das maiores médias de gol da história: mais de um gol por jogo." },
  { name: "Bobby Tambling", club: "Chelsea", year: 1965, fame: 4, lo: 79, hi: 86, bio: "Maior artilheiro da história do Chelsea por quase 50 anos, até o Lampard passar dele." },
]

// 📚 Lote 45 (30/10, pedido do Diego): décadas, Copas lendárias, países campeões, a convocação de 2026 e os nomes que ele mandou.
//    Categoria e faixa decididas pelo Claude a mando dele (*"categorias e over vc decide de todos"*). Lista mestre: docs/cartas-novas-30-10.json
const L45_EU_GOL: C[] = [
  { name: "Sepp Maier", club: "Bayern", year: 1974, fame: 5, lo: 91, hi: 96 },
  { name: "Ray Clemence", club: "Liverpool", year: 1977, fame: 4, lo: 77, hi: 85 },
  { name: "Bruce Grobbelaar", club: "Liverpool", year: 1984, fame: 4, lo: 79, hi: 88 },
  { name: "Andoni Zubizarreta", club: "Barcelona", year: 1992, fame: 4, lo: 81, hi: 86 },
  { name: "Lucas Perri", club: "Torino", year: 2026, fame: 3, lo: 73, hi: 82 },
  { name: "Yassine Bounou", club: "Sevilla", year: 2022, fame: 4, lo: 80, hi: 86 },
  { name: "Édouard Mendy", club: "Chelsea", year: 2021, fame: 4, lo: 78, hi: 88 },
  { name: "Unai Simón", club: "Athletic Bilbao", year: 2024, fame: 3, lo: 72, hi: 79 },
  { name: "Jan Jongbloed", club: "FC Amsterdam", year: 1974, fame: 3, lo: 71, hi: 80 },
]
const L45_EU_LAT: C[] = [
  { name: "Giacinto Facchetti", club: "Inter", year: 1965, fame: 5, lo: 89, hi: 96 },
  { name: "Tarcisio Burgnich", club: "Inter", year: 1965, fame: 4, lo: 83, hi: 88 },
  { name: "Paul Breitner", club: "Bayern", year: 1974, fame: 4, lo: 85, hi: 92 },
  { name: "Mauro Tassotti", club: "Milan", year: 1989, fame: 4, lo: 81, hi: 88 },
  { name: "Phil Neal", club: "Liverpool", year: 1984, fame: 4, lo: 79, hi: 87 },
  { name: "Christian Panucci", club: "Milan", year: 1994, fame: 3, lo: 73, hi: 83 },
  { name: "Carlos Augusto", club: "Inter", year: 2026, fame: 3, lo: 73, hi: 83 },
  { name: "Douglas Santos", club: "Zenit", year: 2026, fame: 3, lo: 70, hi: 79 },
  { name: "Reece James", club: "Chelsea", year: 2022, fame: 4, lo: 82, hi: 89 },
  { name: "Stuart Pearce", club: "Nottingham Forest", year: 1990, fame: 4, lo: 80, hi: 89 },
  { name: "Nahuel Molina", club: "Atlético de Madrid", year: 2023, fame: 3, lo: 74, hi: 81 },
  { name: "Dan Petrescu", club: "Chelsea", year: 1997, fame: 3, lo: 73, hi: 83 },
  { name: "Noussair Mazraoui", club: "Bayern", year: 2023, fame: 3, lo: 74, hi: 81 },
  { name: "Timothy Weah", club: "Juventus", year: 2024, fame: 3, lo: 71, hi: 79 },
]
const L45_EU_ZAG: C[] = [
  { name: "José Santamaría", club: "Real Madrid", year: 1960, fame: 4, lo: 85, hi: 91 },
  { name: "Cesare Maldini", club: "Milan", year: 1963, fame: 4, lo: 82, hi: 87 },
  { name: "Emlyn Hughes", club: "Liverpool", year: 1977, fame: 4, lo: 84, hi: 90 },
  { name: "Gaetano Scirea", club: "Juventus", year: 1982, fame: 4, lo: 86, hi: 92 },
  { name: "Claudio Gentile", club: "Juventus", year: 1982, fame: 4, lo: 82, hi: 88 },
  { name: "Ciro Ferrara", club: "Juventus", year: 1996, fame: 4, lo: 80, hi: 87 },
  { name: "Steve Bruce", club: "Man United", year: 1994, fame: 3, lo: 72, hi: 80 },
  { name: "Gary Pallister", club: "Man United", year: 1994, fame: 3, lo: 72, hi: 80 },
  { name: "Jair Cunha", club: "Nottingham Forest", year: 2026, fame: 3, lo: 70, hi: 81, promessa: true },
  { name: "Vitor Reis", club: "Man City", year: 2026, fame: 3, lo: 70, hi: 81, promessa: true },
  { name: "Laurent Blanc", club: "Barcelona", year: 1997, fame: 4, lo: 82, hi: 87 },
  { name: "Javier Mascherano", club: "Barcelona", year: 2011, fame: 4, lo: 81, hi: 88 },
  { name: "Tony Adams", club: "Arsenal", year: 1998, fame: 4, lo: 82, hi: 88 },
  { name: "Juan", club: "Roma", year: 2008, fame: 4, lo: 82, hi: 88 },
  { name: "Ronald Araújo", club: "Barcelona", year: 2023, fame: 4, lo: 79, hi: 87 },
  { name: "Jack Charlton", club: "Leeds", year: 1966, fame: 4, lo: 79, hi: 88 },
  { name: "John Stones", club: "Man City", year: 2023, fame: 4, lo: 83, hi: 89 },
  { name: "Matthias Sammer", club: "Dortmund", year: 1996, fame: 5, lo: 90, hi: 95, bio: "Líbero do Dortmund, Bola de Ouro em 1996. Bicampeão alemão (1995 e 1996) e campeão da Champions de 1997 pelo BVB. Campeão e melhor jogador da Euro 1996 pela Alemanha." },
  { name: "Slaven Bilić", club: "West Ham", year: 1996, fame: 3, lo: 69, hi: 78 },
  { name: "Benedikt Höwedes", club: "Schalke", year: 2014, fame: 3, lo: 71, hi: 79 },
]
const L45_EU_MEI: C[] = [
  { name: "Mário Coluna", club: "Benfica", year: 1962, fame: 4, lo: 80, hi: 87 },
  { name: "Giovanni Trapattoni", club: "Milan", year: 1963, fame: 3, lo: 67, hi: 77 },
  { name: "Nobby Stiles", club: "Man United", year: 1968, fame: 3, lo: 72, hi: 82 },
  { name: "Arie Haan", club: "Ajax", year: 1972, fame: 4, lo: 78, hi: 88 },
  { name: "Uli Hoeneß", club: "Bayern", year: 1974, fame: 4, lo: 82, hi: 89 },
  { name: "Marco Tardelli", club: "Juventus", year: 1982, fame: 4, lo: 82, hi: 88 },
  { name: "Carlo Ancelotti", club: "Milan", year: 1989, fame: 4, lo: 82, hi: 89 },
  { name: "Roberto Donadoni", club: "Milan", year: 1989, fame: 4, lo: 79, hi: 86 },
  { name: "Alemão", club: "Napoli", year: 1989, fame: 3, lo: 75, hi: 82 },
  { name: "Demetrio Albertini", club: "Milan", year: 1994, fame: 4, lo: 80, hi: 87 },
  { name: "Antonio Conte", club: "Juventus", year: 1996, fame: 4, lo: 78, hi: 88 },
  { name: "Paul Ince", club: "Man United", year: 1994, fame: 4, lo: 78, hi: 88 },
  { name: "Andrey Santos", club: "Chelsea", year: 2026, fame: 3, lo: 70, hi: 81 },
  { name: "João Gomes", club: "Wolves", year: 2026, fame: 3, lo: 73, hi: 81 },
  { name: "Marlon Gomes", club: "Shakhtar Donetsk", year: 2026, fame: 3, lo: 67, hi: 77 },
  { name: "Yordan Letchkov", club: "Hamburg", year: 1994, fame: 3, lo: 69, hi: 78 },
  { name: "Papa Bouba Diop", club: "Lens", year: 2002, fame: 3, lo: 70, hi: 81 },
  { name: "Bryan Ruiz", club: "Fulham", year: 2012, fame: 3, lo: 73, hi: 82 },
  { name: "Sofyan Amrabat", club: "Fiorentina", year: 2022, fame: 3, lo: 70, hi: 81 },
  { name: "Ritsu Doan", club: "Freiburg", year: 2022, fame: 3, lo: 67, hi: 77 },
  { name: "Rodrigo De Paul", club: "Atlético de Madrid", year: 2022, fame: 4, lo: 80, hi: 87 },
  { name: "Fabián Ruiz", club: "PSG", year: 2023, fame: 3, lo: 71, hi: 80 },
  { name: "Marco Verratti", club: "PSG", year: 2018, fame: 4, lo: 78, hi: 88 },
  { name: "Dominik Szoboszlai", club: "Liverpool", year: 2024, fame: 4, lo: 79, hi: 88 },
  { name: "Morgan Rogers", club: "Aston Villa", year: 2025, fame: 3, lo: 75, hi: 84, promessa: true },
  { name: "Lucas Torreira", club: "Arsenal", year: 2019, fame: 3, lo: 70, hi: 81 },
  { name: "Alan Ball", club: "Everton", year: 1970, fame: 4, lo: 78, hi: 88 },
  { name: "Martin Peters", club: "West Ham", year: 1966, fame: 4, lo: 80, hi: 88 },
  { name: "David Platt", club: "Sampdoria", year: 1993, fame: 3, lo: 67, hi: 77 },
  { name: "Bryan Robson", club: "Man United", year: 1985, fame: 4, lo: 79, hi: 88 },
  { name: "Matt Le Tissier", club: "Southampton", year: 1995, fame: 4, lo: 76, hi: 86, folk: true },
  { name: "Juan Mata", club: "Chelsea", year: 2012, fame: 4, lo: 78, hi: 88 },
  { name: "Luis Enrique", club: "Barcelona", year: 1998, fame: 4, lo: 79, hi: 86 },
  { name: "Dani Olmo", club: "Barcelona", year: 2024, fame: 4, lo: 79, hi: 88 },
  { name: "Christian Karembeu", club: "Real Madrid", year: 1998, fame: 3, lo: 67, hi: 77 },
  { name: "Raymond Kopa", club: "Real Madrid", year: 1958, fame: 5, lo: 91, hi: 97 },
  { name: "Aurélien Tchouaméni", club: "Real Madrid", year: 2024, fame: 4, lo: 82, hi: 88 },
  { name: "Fritz Walter", club: "Kaiserslautern", year: 1954, fame: 4, lo: 83, hi: 89 },
  { name: "Günter Netzer", club: "Borussia Mönchengladbach", year: 1972, fame: 4, lo: 77, hi: 85 },
  { name: "Thomas Häßler", club: "Roma", year: 1991, fame: 4, lo: 80, hi: 87 },
  { name: "Mauro Camoranesi", club: "Juventus", year: 2006, fame: 3, lo: 73, hi: 81 },
  { name: "Nicolò Barella", club: "Inter", year: 2023, fame: 4, lo: 79, hi: 86 },
  { name: "József Bozsik", club: "Honvéd", year: 1954, fame: 4, lo: 77, hi: 85 },
  { name: "Krasimir Balakov", club: "Sporting", year: 1994, fame: 4, lo: 80, hi: 87 },
  { name: "Kazimierz Deyna", club: "Legia Varsóvia", year: 1974, fame: 4, lo: 82, hi: 89 },
  { name: "Azzedine Ounahi", club: "Angers", year: 2022, fame: 3, lo: 67, hi: 77 },
  { name: "Enzo Zidane", club: "Real Madrid", year: 2017, fame: 3, lo: 63, hi: 75 },
  { name: "Khéphren Thuram", club: "Juventus", year: 2025, fame: 3, lo: 69, hi: 78 },
  { name: "Ianis Hagi", club: "Rangers", year: 2021, fame: 3, lo: 68, hi: 80 },
]
const L45_EU_ATA: C[] = [
  { name: "Francisco Gento", club: "Real Madrid", year: 1960, fame: 5, lo: 92, hi: 97 },
  { name: "José Torres", club: "Benfica", year: 1965, fame: 4, lo: 80, hi: 87 },
  { name: "Sandro Mazzola", club: "Inter", year: 1965, fame: 4, lo: 80, hi: 87 },
  { name: "Jair da Costa", club: "Inter", year: 1965, fame: 4, lo: 79, hi: 88 },
  { name: "Johnny Rep", club: "Ajax", year: 1973, fame: 4, lo: 79, hi: 87 },
  { name: "Kevin Keegan", club: "Hamburg", year: 1979, fame: 5, lo: 89, hi: 95 },
  { name: "Zbigniew Boniek", club: "Juventus", year: 1983, fame: 4, lo: 78, hi: 86 },
  { name: "John Barnes", club: "Liverpool", year: 1988, fame: 4, lo: 78, hi: 87 },
  { name: "Peter Beardsley", club: "Liverpool", year: 1988, fame: 4, lo: 78, hi: 88 },
  { name: "Daniele Massaro", club: "Milan", year: 1994, fame: 3, lo: 72, hi: 80 },
  { name: "Ole Gunnar Solskjær", club: "Man United", year: 1999, fame: 3, lo: 72, hi: 80 },
  { name: "Finidi George", club: "Ajax", year: 1995, fame: 3, lo: 68, hi: 80 },
  { name: "Alisson Santana", club: "Shakhtar Donetsk", year: 2026, fame: 3, lo: 73, hi: 85, promessa: true },
  { name: "Allan", club: "Man City", year: 2026, fame: 3, lo: 75, hi: 83, promessa: true },
  { name: "Rayan", club: "Bournemouth", year: 2026, fame: 3, lo: 73, hi: 85, promessa: true },
  { name: "Oleg Salenko", club: "Logroñés", year: 1994, fame: 3, lo: 69, hi: 78 },
  { name: "Florin Răducioiu", club: "Espanyol", year: 1996, fame: 3, lo: 68, hi: 79 },
  { name: "İlhan Mansız", club: "Beşiktaş", year: 2002, fame: 3, lo: 71, hi: 80 },
  { name: "Joel Campbell", club: "Arsenal", year: 2014, fame: 3, lo: 68, hi: 80 },
  { name: "Youssef En-Nesyri", club: "Sevilla", year: 2022, fame: 3, lo: 73, hi: 82 },
  { name: "Wout Weghorst", club: "Burnley", year: 2022, fame: 3, lo: 70, hi: 81, folk: true },
  { name: "Mateja Kežman", club: "Chelsea", year: 2004, fame: 3, lo: 63, hi: 75 },
  { name: "Nicolas Jackson", club: "Villarreal", year: 2023, fame: 3, lo: 75, hi: 83, promessa: true },
  { name: "Timo Werner", club: "RB Leipzig", year: 2020, fame: 3, lo: 75, hi: 83, promessa: true },
  { name: "Liam Delap", club: "Chelsea", year: 2025, fame: 1, lo: 53, hi: 69, folk: true },
  { name: "Peter Lorimer", club: "Leeds", year: 1972, fame: 4, lo: 79, hi: 86 },
  { name: "Anthony Gordon", club: "Newcastle", year: 2024, fame: 3, lo: 74, hi: 83, promessa: true },
  { name: "Yoane Wissa", club: "Newcastle", year: 2025, fame: 3, lo: 68, hi: 79 },
  { name: "Dixie Dean", club: "Everton", year: 1928, fame: 4, lo: 83, hi: 88 },
  { name: "Graeme Sharp", club: "Everton", year: 1985, fame: 3, lo: 67, hi: 77 },
  { name: "Oumar Niasse", club: "Everton", year: 2017, fame: 1, lo: 52, hi: 68, folk: true },
  { name: "Geoff Hurst", club: "West Ham", year: 1966, fame: 4, lo: 78, hi: 88 },
  { name: "Roger Hunt", club: "Liverpool", year: 1966, fame: 4, lo: 79, hi: 88 },
  { name: "Jimmy Greaves", club: "Tottenham", year: 1962, fame: 4, lo: 81, hi: 86 },
  { name: "Bukayo Saka", club: "Arsenal", year: 2024, fame: 4, lo: 80, hi: 87 },
  { name: "Ian Wright", club: "Arsenal", year: 1997, fame: 4, lo: 79, hi: 88 },
  { name: "Fernando Llorente", club: "Athletic Bilbao", year: 2012, fame: 3, lo: 73, hi: 81 },
  { name: "Álvaro Morata", club: "Atlético de Madrid", year: 2023, fame: 3, lo: 72, hi: 79 },
  { name: "Just Fontaine", club: "Reims", year: 1958, fame: 4, lo: 80, hi: 88 },
  { name: "Helmut Rahn", club: "Rot-Weiss Essen", year: 1954, fame: 4, lo: 81, hi: 86 },
  { name: "Uwe Seeler", club: "Hamburg", year: 1966, fame: 4, lo: 84, hi: 89 },
  { name: "Pierre Littbarski", club: "Köln", year: 1990, fame: 4, lo: 78, hi: 87 },
  { name: "Leroy Sané", club: "Bayern", year: 2023, fame: 4, lo: 80, hi: 87 },
  { name: "Alberto Gilardino", club: "Milan", year: 2007, fame: 3, lo: 70, hi: 81 },
  { name: "Gigi Riva", club: "Cagliari", year: 1970, fame: 4, lo: 83, hi: 89 },
  { name: "Giuseppe Meazza", club: "Inter", year: 1934, fame: 5, lo: 92, hi: 97 },
  { name: "Silvio Piola", club: "Lazio", year: 1938, fame: 4, lo: 80, hi: 87 },
  { name: "Roberto Mancini", club: "Sampdoria", year: 1991, fame: 4, lo: 79, hi: 88 },
  { name: "Jorge Valdano", club: "Real Madrid", year: 1986, fame: 4, lo: 80, hi: 88 },
  { name: "Rob Rensenbrink", club: "Anderlecht", year: 1976, fame: 4, lo: 82, hi: 88 },
  { name: "Sándor Kocsis", club: "Honvéd", year: 1954, fame: 4, lo: 83, hi: 89 },
  { name: "Nándor Hidegkuti", club: "MTK", year: 1954, fame: 4, lo: 79, hi: 88 },
  { name: "Zoltán Czibor", club: "Honvéd", year: 1954, fame: 4, lo: 82, hi: 88 },
  { name: "François Omam-Biyik", club: "Laval", year: 1990, fame: 3, lo: 67, hi: 77 },
  { name: "Emil Kostadinov", club: "Porto", year: 1994, fame: 3, lo: 69, hi: 78 },
  { name: "Ilie Dumitrescu", club: "Steaua Bucareste", year: 1994, fame: 3, lo: 72, hi: 79 },
  { name: "Hasan Şaş", club: "Galatasaray", year: 2002, fame: 3, lo: 72, hi: 82 },
  { name: "Grzegorz Lato", club: "Stal Mielec", year: 1974, fame: 4, lo: 80, hi: 86 },
  { name: "André Schürrle", club: "Chelsea", year: 2014, fame: 3, lo: 72, hi: 79 },
  { name: "Sofiane Boufal", club: "Angers", year: 2022, fame: 3, lo: 70, hi: 81 },
  { name: "Jordi Cruyff", club: "Barcelona", year: 1995, fame: 3, lo: 68, hi: 78 },
  { name: "Daniel Maldini", club: "Milan", year: 2021, fame: 3, lo: 74, hi: 83, promessa: true },
  { name: "Justin Kluivert", club: "Roma", year: 2019, fame: 3, lo: 68, hi: 78 },
  { name: "Giovanni Simeone", club: "Napoli", year: 2023, fame: 3, lo: 73, hi: 82 },
  { name: "Marcus Thuram", club: "Inter", year: 2024, fame: 4, lo: 80, hi: 86 },
]
// 🇪🇺 LOTE 46 (31/10, Diego): fechar as 24 seleções da EUROCOPA nas salas. Todas no baralho Europa; ninguém já estava no jogo.
const L46_EU_GOL: C[] = [
  { name: "Erik Thorstvedt", club: "Tottenham", year: 1991, fame: 3, lo: 68, hi: 77 }, // Noruega
  { name: "Helmuth Duckadam", club: "Steaua Bucareste", year: 1986, fame: 4, lo: 81, hi: 86 }, // Romênia
  { name: "Alexander Manninger", club: "Arsenal", year: 1998, fame: 3, lo: 73, hi: 81 }, // Áustria
  { name: "Antonios Nikopolidis", club: "Panathinaikos", year: 2004, fame: 3, lo: 67, hi: 78 }, // Grécia
]
const L46_EU_LAT: C[] = [
  { name: "Stig Inge Bjørnebye", club: "Liverpool", year: 1997, fame: 3, lo: 70, hi: 79 }, // Noruega
  { name: "Marek Jankulovski", club: "Milan", year: 2007, fame: 3, lo: 71, hi: 79 }, // Rep. Tcheca
  { name: "Vladimír Coufal", club: "West Ham", year: 2023, fame: 3, lo: 71, hi: 79 }, // Rep. Tcheca
  { name: "Stephan Lichtsteiner", club: "Juventus", year: 2015, fame: 4, lo: 83, hi: 88 }, // Suíça
  { name: "Ricardo Rodríguez", club: "Wolfsburg", year: 2015, fame: 3, lo: 71, hi: 79 }, // Suíça
  { name: "Oleksandr Zinchenko", club: "Arsenal", year: 2023, fame: 3, lo: 69, hi: 79 }, // Ucrânia
  { name: "Vitaliy Mykolenko", club: "Everton", year: 2023, fame: 3, lo: 74, hi: 82 }, // Ucrânia
  { name: "Yuri Zhirkov", club: "Chelsea", year: 2010, fame: 3, lo: 71, hi: 78 }, // Rússia
  { name: "Mário Fernandes", club: "CSKA Moscou", year: 2018, fame: 3, lo: 72, hi: 78 }, // Rússia
  { name: "Emanuel Pogatetz", club: "Middlesbrough", year: 2006, fame: 3, lo: 67, hi: 79 }, // Áustria
  { name: "Giourkas Seitaridis", club: "Porto", year: 2004, fame: 3, lo: 74, hi: 82 }, // Grécia
  { name: "Takis Fyssas", club: "Benfica", year: 2004, fame: 3, lo: 71, hi: 79 }, // Grécia
]
const L46_EU_ZAG: C[] = [
  { name: "Ronny Johnsen", club: "Man United", year: 1999, fame: 3, lo: 71, hi: 80 }, // Noruega
  { name: "Henning Berg", club: "Blackburn", year: 1995, fame: 3, lo: 69, hi: 78 }, // Noruega
  { name: "Jakub Kiwior", club: "Arsenal", year: 2024, fame: 3, lo: 73, hi: 81 }, // Polônia
  { name: "Tomáš Ujfaluši", club: "Fiorentina", year: 2006, fame: 3, lo: 70, hi: 78 }, // Rep. Tcheca
  { name: "Miroslav Kadlec", club: "Kaiserslautern", year: 1996, fame: 3, lo: 73, hi: 81 }, // Rep. Tcheca
  { name: "Cristian Chivu", club: "Inter", year: 2010, fame: 4, lo: 82, hi: 88 }, // Romênia
  { name: "Radu Drăgușin", club: "Tottenham", year: 2024, fame: 3, lo: 69, hi: 77 }, // Romênia
  { name: "Manuel Akanji", club: "Man City", year: 2023, fame: 4, lo: 83, hi: 89 }, // Suíça
  { name: "Fabian Schär", club: "Newcastle", year: 2023, fame: 3, lo: 69, hi: 77 }, // Suíça
  { name: "Sergei Ignashevich", club: "CSKA Moscou", year: 2018, fame: 3, lo: 69, hi: 78 }, // Rússia
  { name: "Vasili Berezutski", club: "CSKA Moscou", year: 2008, fame: 3, lo: 73, hi: 81 }, // Rússia
  { name: "Martin Hinteregger", club: "Eintracht Frankfurt", year: 2022, fame: 3, lo: 68, hi: 78 }, // Áustria
  { name: "Traianos Dellas", club: "Roma", year: 2004, fame: 3, lo: 69, hi: 78 }, // Grécia
]
const L46_EU_MEI: C[] = [
  { name: "Morten Gamst Pedersen", club: "Blackburn", year: 2006, fame: 3, lo: 67, hi: 77 }, // Noruega
  { name: "Jakub Błaszczykowski", club: "Dortmund", year: 2012, fame: 3, lo: 67, hi: 76 }, // Polônia
  { name: "Piotr Zieliński", club: "Napoli", year: 2022, fame: 4, lo: 80, hi: 87 }, // Polônia
  { name: "Tomáš Souček", club: "West Ham", year: 2023, fame: 3, lo: 68, hi: 79 }, // Rep. Tcheca
  { name: "Nicolae Stanciu", club: "Slavia Praga", year: 2021, fame: 3, lo: 68, hi: 76 }, // Romênia
  { name: "Xherdan Shaqiri", club: "Bayern", year: 2013, fame: 3, lo: 75, hi: 82 }, // Suíça
  { name: "Anatoliy Tymoshchuk", club: "Bayern", year: 2010, fame: 3, lo: 73, hi: 81 }, // Ucrânia
  { name: "Andriy Yarmolenko", club: "Dynamo Kyiv", year: 2016, fame: 3, lo: 68, hi: 78 }, // Ucrânia
  { name: "Ruslan Malinovskyi", club: "Atalanta", year: 2021, fame: 3, lo: 71, hi: 80 }, // Ucrânia
  { name: "Aleksandr Mostovoi", club: "Celta", year: 2000, fame: 3, lo: 67, hi: 77 }, // Rússia
  { name: "Denis Cheryshev", club: "Villarreal", year: 2018, fame: 3, lo: 68, hi: 76 }, // Rússia
  { name: "Aleksandr Golovin", club: "Monaco", year: 2022, fame: 3, lo: 69, hi: 78 }, // Rússia
  { name: "Andreas Herzog", club: "Werder Bremen", year: 1998, fame: 3, lo: 67, hi: 76 }, // Áustria
  { name: "Marcel Sabitzer", club: "RB Leipzig", year: 2020, fame: 3, lo: 72, hi: 79 }, // Áustria
  { name: "Konrad Laimer", club: "Bayern", year: 2024, fame: 3, lo: 68, hi: 76 }, // Áustria
  { name: "Theodoros Zagorakis", club: "AEK Atenas", year: 2004, fame: 4, lo: 80, hi: 87 }, // Grécia
  { name: "Giorgos Karagounis", club: "Inter", year: 2004, fame: 3, lo: 67, hi: 77 }, // Grécia
  { name: "Kostas Katsouranis", club: "AEK Atenas", year: 2004, fame: 3, lo: 70, hi: 77 }, // Grécia
  // 🏳️ Lote 47 (31/10, aprovado pelo Diego): meias pro leilão de SELEÇÕES fechar 36 pessoas + completar pacotes de clube por década
  { name: "Karel Poborský", club: "Man United", year: 1997, fame: 3, lo: 69, hi: 78 }, // Rep. Tcheca
  { name: "Grzegorz Krychowiak", club: "Sevilla", year: 2015, fame: 3, lo: 69, hi: 78 }, // Polônia
  { name: "Gökhan Inler", club: "Napoli", year: 2013, fame: 3, lo: 69, hi: 78 }, // Suíça
  { name: "Valeri Karpin", club: "Celta", year: 2000, fame: 3, lo: 69, hi: 78 }, // Rússia
  { name: "Leonardo", club: "Milan", year: 1999, fame: 4, lo: 80, hi: 87 }, // Brasil
  { name: "Jordan Henderson", club: "Liverpool", year: 2019, fame: 4, lo: 80, hi: 87 }, // Inglaterra
  { name: "Thiago Motta", club: "PSG", year: 2013, fame: 3, lo: 71, hi: 80 }, // Itália
  { name: "Sandro Tonali", club: "Milan", year: 2022, fame: 3, lo: 71, hi: 80 }, // Itália
  { name: "Thomas Partey", club: "Arsenal", year: 2022, fame: 3, lo: 70, hi: 78 }, // Gana
  { name: "Henrikh Mkhitaryan", club: "Inter", year: 2023, fame: 3, lo: 71, hi: 80 }, // Armênia
]
const L46_EU_ATA: C[] = [
  { name: "Milan Baroš", club: "Liverpool", year: 2005, fame: 4, lo: 78, hi: 85 }, // Rep. Tcheca
  { name: "Stéphane Chapuisat", club: "Dortmund", year: 1997, fame: 3, lo: 67, hi: 77 }, // Suíça
  { name: "Alexander Frei", club: "Dortmund", year: 2007, fame: 3, lo: 71, hi: 80 }, // Suíça
  { name: "Breel Embolo", club: "Monaco", year: 2023, fame: 3, lo: 71, hi: 80 }, // Suíça
  { name: "Oleg Blokhin", club: "Dynamo Kyiv", year: 1975, fame: 4, lo: 82, hi: 87 }, // Ucrânia
  { name: "Artem Dzyuba", club: "Zenit", year: 2018, fame: 3, lo: 68, hi: 76, folk: true }, // Rússia
  { name: "Hans Krankl", club: "Barcelona", year: 1979, fame: 4, lo: 81, hi: 86 }, // Áustria
  { name: "Toni Polster", club: "Köln", year: 1993, fame: 3, lo: 67, hi: 77 }, // Áustria
  { name: "Marko Arnautović", club: "West Ham", year: 2018, fame: 3, lo: 73, hi: 81 }, // Áustria
  { name: "Angelos Charisteas", club: "Werder Bremen", year: 2004, fame: 3, lo: 68, hi: 76 }, // Grécia
  { name: "Zisis Vryzas", club: "Fiorentina", year: 2004, fame: 3, lo: 68, hi: 78 }, // Grécia
  { name: "Giorgos Samaras", club: "Celtic", year: 2010, fame: 3, lo: 67, hi: 77 }, // Grécia
]

// 📅 Lote 48 (02/11, Diego: *"mais jogadores pro baralho por causa desse negócio de décadas… famosos apenas"*): fecha pacotes de
//    clube por DÉCADA (goleiro e lateral são o gargalo) + os times históricos (Flamengo 81, Santos do Pelé, Inter 76, Grêmio 95).
//    Lista: docs/lista-cartas-decadas.md, reconferida contra o baralho de 02/11 (`npx tsx scripts/confere-lista-decadas.mts`).
const L48_EU_GOL: C[] = [
  { name: "David de Gea", club: "Atlético de Madrid", year: 2010, fame: 3, lo: 75, hi: 85, promessa: true },
  { name: "Samir Handanović", club: "Inter", year: 2018, fame: 4, lo: 82, hi: 89 },
  { name: "Christian Abbiati", club: "Milan", year: 2004, fame: 3, lo: 71, hi: 80 },
  { name: "Hans-Jörg Butt", club: "Bayern", year: 2010, fame: 3, lo: 70, hi: 79 },
  { name: "Andriy Lunin", club: "Real Madrid", year: 2024, fame: 3, lo: 71, hi: 80 },
  { name: "Manuel Almunia", club: "Arsenal", year: 2008, fame: 3, lo: 70, hi: 79 },
  { name: "Yann Sommer", club: "Bayern", year: 2023, fame: 3, lo: 73, hi: 81 },
  { name: "Sergio Romero", club: "Man United", year: 2017, fame: 3, lo: 70, hi: 79 },
  { name: "Carlos Roa", club: "Mallorca", year: 1998, fame: 3, lo: 72, hi: 80 },
  { name: "Ricardo", club: "Sporting", year: 2004, fame: 3, lo: 72, hi: 80 },
]
const L48_EU_LAT: C[] = [
  { name: "Kakha Kaladze", club: "Milan", year: 2004, fame: 3, lo: 73, hi: 81 },
  { name: "Massimo Oddo", club: "Milan", year: 2007, fame: 3, lo: 72, hi: 80 },
  { name: "Rafinha", club: "Bayern", year: 2014, fame: 3, lo: 73, hi: 81 },
  { name: "Juan Bernat", club: "Bayern", year: 2015, fame: 3, lo: 71, hi: 79 },
  { name: "Ferland Mendy", club: "Real Madrid", year: 2022, fame: 3, lo: 73, hi: 81 },
  { name: "Lucas Vázquez", club: "Real Madrid", year: 2022, fame: 3, lo: 71, hi: 79 },
  { name: "Gaël Clichy", club: "Arsenal", year: 2008, fame: 3, lo: 72, hi: 80 },
  { name: "Pablo Zabaleta", club: "Man City", year: 2012, fame: 3, lo: 73, hi: 81 },
  { name: "Glen Johnson", club: "Liverpool", year: 2012, fame: 3, lo: 71, hi: 80 },
  { name: "Alberto Moreno", club: "Liverpool", year: 2015, fame: 2, lo: 67, hi: 77 },
  { name: "Steve Finnan", club: "Liverpool", year: 2005, fame: 3, lo: 71, hi: 79 },
  { name: "Phil Neville", club: "Man United", year: 1999, fame: 3, lo: 70, hi: 79 },
  { name: "Paul Parker", club: "Man United", year: 1994, fame: 3, lo: 70, hi: 79 },
  { name: "Thilo Kehrer", club: "PSG", year: 2020, fame: 2, lo: 68, hi: 77 },
  { name: "Marcos Alonso", club: "Chelsea", year: 2017, fame: 3, lo: 73, hi: 81 },
  { name: "Gregory van der Wiel", club: "Ajax", year: 2012, fame: 3, lo: 71, hi: 79 },
]
const L48_EU_ZAG: C[] = [
  { name: "Samuel Umtiti", club: "Barcelona", year: 2017, fame: 4, lo: 80, hi: 86 },
  { name: "Holger Badstuber", club: "Bayern", year: 2012, fame: 3, lo: 72, hi: 81 },
  { name: "Martin Keown", club: "Arsenal", year: 2002, fame: 3, lo: 73, hi: 81 },
  { name: "Joleon Lescott", club: "Man City", year: 2012, fame: 3, lo: 71, hi: 80 },
  { name: "Sami Hyypiä", club: "Liverpool", year: 2005, fame: 4, lo: 83, hi: 89 },
  { name: "Martin Škrtel", club: "Liverpool", year: 2009, fame: 3, lo: 72, hi: 80 },
  { name: "Gary Cahill", club: "Chelsea", year: 2015, fame: 3, lo: 73, hi: 81 },
  { name: "Laurent Koscielny", club: "Arsenal", year: 2015, fame: 3, lo: 74, hi: 82 },
  { name: "Stefan de Vrij", club: "Inter", year: 2019, fame: 3, lo: 74, hi: 82 },
]
const L48_EU_MEI: C[] = [
  { name: "Saúl Ñíguez", club: "Atlético de Madrid", year: 2016, fame: 4, lo: 82, hi: 89 },
  { name: "Samir Nasri", club: "Man City", year: 2012, fame: 3, lo: 74, hi: 82 },
  { name: "Leon Goretzka", club: "Bayern", year: 2020, fame: 4, lo: 83, hi: 89 },
]
const L48_EU_ATA: C[] = [
  { name: "Jesé Rodríguez", club: "Real Madrid", year: 2014, fame: 2, lo: 70, hi: 82, promessa: true },
  { name: "Diego Milito", club: "Inter", year: 2010, fame: 4, lo: 85, hi: 91 },
  { name: "Mario Gómez", club: "Bayern", year: 2011, fame: 4, lo: 82, hi: 89 },
  { name: "Daniel Sturridge", club: "Liverpool", year: 2014, fame: 4, lo: 80, hi: 87 },
  { name: "Tevez", club: "Man City", year: 2012, fame: 4, lo: 84, hi: 90 },
]
// 📅 Lote 49 (10/11, Diego: *"quero adicionar só os famosos… e aonde você adicionaria o auge"*): os famosos da lista do
//    Gabriel "Chelsão" que NÃO tinham carta (ou só tinham em OUTRO baralho), cada um no clube e ano do AUGE. Régua de 02/11.
const L49_EU_GOL: C[] = [
  // 🔁 17/11 (Diego: "sempre é jogador, ano e time" — o baralho é o do CLUBE, nunca o do país): estas eram do baralho Mundo com clube europeu; a Copa do Mundo acha cada um pelo país igual
  { name: 'Eiji Kawashima', club: 'Standard Liège', year: 2012, fame: 3, lo: 64, hi: 76, bio: 'Goleiro viajado do Japão, titular em três Copas do Mundo seguidas.' },
  { name: 'Thomas N’Kono', club: 'Espanyol', year: 1985, fame: 3, lo: 74, hi: 82, bio: 'Lenda camaronesa da Copa de 82 — tão bom que o Buffon batizou o filho de Thomas em homenagem a ele.' },
  { name: 'Tony Sylva', club: 'Lille', year: 2004, fame: 3, lo: 64, hi: 76, bio: 'Goleiro seguro da geração de ouro de Senegal que espantou a França em 2002.' },
  { name: 'Bono', club: 'Sevilla', year: 2023, fame: 3, lo: 74, hi: 82, bio: 'Goleiro marroquino do título da Liga Europa pelo Sevilla e da campanha histórica do Marrocos na Copa de 2022, quando pegou pênaltis e levou o time até a semifinal.' },
  { name: "Neto", club: "Valencia", year: 2019, fame: 3, lo: 72, hi: 80, bio: "Goleiro brasileiro titular do Valencia campeão da Copa do Rei de 2019." },
  { name: "Willy Caballero", club: "Man City", year: 2016, fame: 3, lo: 70, hi: 78 },
  { name: "Bart Verbruggen", club: "Brighton", year: 2025, fame: 3, lo: 71, hi: 79 },
  { name: "Neville Southall", club: "Everton", year: 1985, fame: 4, lo: 83, hi: 89 },
  { name: "Aaron Ramsdale", club: "Arsenal", year: 2022, fame: 3, lo: 72, hi: 80 },
]
const L49_EU_LAT: C[] = [
  // 🔁 17/11 (Diego: "sempre é jogador, ano e time" — o baralho é o do CLUBE, nunca o do país): estas eram do baralho Mundo com clube europeu; a Copa do Mundo acha cada um pelo país igual
  { name: 'Yukinari Sugawara', club: 'AZ Alkmaar', year: 2023, fame: 3, lo: 65, hi: 77, bio: 'Lateral japonês trabalhador — subiu e desceu a faixa direita do AZ sem cansar nunca.' },
  { name: 'Iván Piris', club: 'Udinese', year: 2015, fame: 3, lo: 62, hi: 74, bio: 'Lateral-direito paraguaio de passagem pela Roma e pela Udinese.' },
  { name: 'Yuto Nagatomo', club: 'Inter', year: 2013, fame: 3, lo: 69, hi: 79, bio: 'Lateral incansável do Japão — anos de Inter de Milão e recordista de Copas.' },
  { name: 'Atsuto Uchida', club: 'Schalke', year: 2011, fame: 3, lo: 68, hi: 79, bio: 'Lateral-direito elegante do Japão, titular do Schalke na semi da Champions.' },
  { name: 'Lauren', club: 'Arsenal', year: 2004, fame: 3, lo: 73, hi: 81, bio: "Lateral dos 'Invencíveis' do Arsenal e bicampeão africano com Camarões — marcação de ferro." },
  { name: 'Benoît Assou-Ekotto', club: 'Tottenham', year: 2011, fame: 3, lo: 64, hi: 76, bio: 'Lateral-esquerdo camaronês do Tottenham, famoso pela sinceridade fora de campo.' },
  { name: 'Pierre Womé', club: 'Inter', year: 2006, fame: 3, lo: 63, hi: 75, bio: 'Lateral canhoto potente de Camarões, veterano da Inter e do Bologna.' },
  { name: 'Timothée Atouba', club: 'Tottenham', year: 2005, fame: 3, lo: 63, hi: 75, bio: 'Lateral-esquerdo veloz de Camarões — Basel, Tottenham e Hamburgo.' },
  { name: 'Ferdinand Coly', club: 'Parma', year: 2006, fame: 3, lo: 63, hi: 75, bio: 'Lateral-direito de Senegal na campanha das quartas da Copa de 2002.' },
  { name: 'Habib Beye', club: 'Newcastle', year: 2008, fame: 3, lo: 64, hi: 76, bio: 'Lateral senegalês capitão do Marseille e do Newcastle — hoje treinador.' },
  { name: 'Youssouf Sabaly', club: 'Real Betis', year: 2022, fame: 3, lo: 64, hi: 76, bio: 'Lateral senegalês campeão africano em 2021 e da Copa do Rei pelo Betis.' },
  { name: 'Pape Souaré', club: 'Crystal Palace', year: 2016, fame: 1, lo: 55, hi: 71, bio: 'Lateral-esquerdo de Senegal no Crystal Palace, carreira interrompida por um grave acidente.' },
  { name: 'Serge Aurier', club: 'PSG', year: 2016, fame: 3, lo: 70, hi: 79, bio: 'Lateral-direito marfinense de fôlego e cruzamento, titular do PSG dos títulos franceses e capitão da Costa do Marfim.' },
  { name: 'Hiroki Sakai', club: 'Marseille', year: 2018, fame: 3, lo: 64, hi: 76, bio: 'Lateral raçudo do Japão que subia a linha toda no Marseille.' }, // 🔁 17/11: do baralho Mundo pro Europa (clube europeu)
  { name: "Antonio Valencia", club: "Man United", year: 2012, fame: 3, lo: 74, hi: 82 },
  { name: "Luke Shaw", club: "Man United", year: 2021, fame: 3, lo: 74, hi: 83 },
  { name: "Ryan Bertrand", club: "Southampton", year: 2015, fame: 3, lo: 72, hi: 80 },
]
const L49_EU_ZAG: C[] = [
  // 🔁 17/11 (Diego: "sempre é jogador, ano e time" — o baralho é o do CLUBE, nunca o do país): estas eram do baralho Mundo com clube europeu; a Copa do Mundo acha cada um pelo país igual
  { name: 'Rigobert Song', club: 'RC Lens', year: 2002, fame: 3, lo: 71, hi: 80, bio: 'Capitão eterno de Camarões — quatro Copas e um coração de leão indomável.' },
  { name: 'Lamine Diatta', club: 'Rennes', year: 2002, fame: 3, lo: 63, hi: 75, bio: 'Xerife da zaga de Senegal na campanha mágica das quartas da Copa de 2002.' },
  { name: 'Pape Abou Cissé', club: 'Olympiacos', year: 2019, fame: 1, lo: 56, hi: 72, bio: 'Zagueirão altíssimo de Senegal, torre grega no Olympiacos.' },
  { name: 'Yaya Banana', club: 'Olympiacos', year: 2018, fame: 3, lo: 62, hi: 74, folk: true, bio: 'Zagueiro camaronês de Maroua que rodou Tunísia, França e Grécia até chegar ao Olympiacos — e ficou famoso no Brasil pelo nome antes do futebol.' },
  { name: 'Maya Yoshida', club: 'Southampton', year: 2016, fame: 3, lo: 70, hi: 78, bio: 'Capitão zagueiro do Japão na Premier League — sério, técnico e líder.' },
  { name: 'Takehiro Tomiyasu', club: 'Arsenal', year: 2022, fame: 3, lo: 71, hi: 80, bio: 'Defensor versátil do Arsenal — joga nas duas laterais e na zaga com a mesma classe.' },
  { name: 'Nicolas N’Koulou', club: 'Marseille', year: 2013, fame: 3, lo: 65, hi: 77, bio: 'Zagueiro elegante de Camarões, muralha do Marseille e do Torino.' },
  { name: 'Sébastien Bassong', club: 'Tottenham', year: 2010, fame: 3, lo: 63, hi: 75, bio: 'Central camaronês de passagem pela Premier — Newcastle, Tottenham e Norwich.' },
  { name: 'Abdou Diallo', club: 'PSG', year: 2021, fame: 3, lo: 65, hi: 77, bio: 'Zagueiro/lateral senegalês do PSG — campeão africano em 2021.' },
  { name: 'Iván Córdoba', club: 'Inter', year: 2010, fame: 4, lo: 79, hi: 86, bio: 'Zagueiro colombiano baixinho e de marcação impecável, capitão da Inter da tríplice coroa de 2010 e autor do gol do título da Colômbia na Copa América de 2001.' },
  { name: 'Paulo da Silva', club: 'Sunderland', year: 2010, fame: 3, lo: 68, hi: 78, bio: 'Zagueirão e capitão histórico do Paraguai — recordista de jogos pela seleção.' }, // 🔁 17/11 (Diego: "é só botar Europa nos times certos"): carta de clube europeu passou do baralho Mundo pro Europa — a Copa do Mundo acha ele pelo país do mesmo jeito
  { name: "Nathan Aké", club: "Man City", year: 2023, fame: 3, lo: 74, hi: 82 },
  { name: "Marc Guéhi", club: "Crystal Palace", year: 2025, fame: 3, lo: 75, hi: 83 },
  { name: "Jonathan Woodgate", club: "Real Madrid", year: 2005, fame: 1, lo: 58, hi: 66, folk: true },
]
const L49_EU_MEI: C[] = [
  // 🔁 17/11 (Diego: "sempre é jogador, ano e time" — o baralho é o do CLUBE, nunca o do país): estas eram do baralho Mundo com clube europeu; a Copa do Mundo acha cada um pelo país igual
  { name: 'Derlis González', club: 'Dínamo Kyiv', year: 2015, fame: 3, lo: 64, hi: 76, bio: 'Atacante-meia que carregou o Paraguai à semi da Copa América de 2015 nos pênaltis.' },
  { name: 'Khalilou Fadiga', club: 'Auxerre', year: 2002, fame: 3, lo: 67, hi: 77, bio: 'Meia craque da geração dourada de Senegal na Copa de 2002 — drible e categoria.' },
  { name: 'Shinji Kagawa', club: 'Dortmund', year: 2012, fame: 4, lo: 79, hi: 87, bio: 'O japonês que encantou o Dortmund com dois títulos alemães. O nome faz rir no Brasil — mas em campo era pura categoria.' },
  { name: 'Moisés Caicedo', club: 'Brighton', year: 2023, fame: 4, lo: 79, hi: 87, bio: 'Volante equatoriano de pulmão infinito — desarma, sai jogando e virou um dos mais caros do mundo.' },
  { name: 'Miguel Almirón', club: 'Newcastle', year: 2022, fame: 3, lo: 67, hi: 77, bio: 'Meia-atacante veloz do Paraguai — do Atlético-MG ao Newcastle da Premier League.' },
  { name: 'Carlos Paredes', club: 'Porto', year: 2001, fame: 3, lo: 63, hi: 75, bio: 'Volante paraguaio de motor infinito — Porto, Reggina e três Copas.' },
  { name: 'Shunsuke Nakamura', club: 'Celtic', year: 2007, fame: 4, lo: 79, hi: 87, bio: 'O mestre das faltas do Japão — gols impossíveis pelo Celtic na Champions, canhota mágica.' },
  { name: 'Shinji Ono', club: 'Feyenoord', year: 2002, fame: 3, lo: 67, hi: 77, bio: 'Meia talentosíssimo do Japão, campeão da Copa da UEFA pelo Feyenoord em 2002.' },
  { name: 'Geremi', club: 'Chelsea', year: 2005, fame: 3, lo: 67, hi: 77, bio: 'Meia/lateral camaronês de faltas venenosas — Real Madrid, Chelsea e bicampeão africano.' },
  { name: 'Alex Song', club: 'Arsenal', year: 2011, fame: 3, lo: 67, hi: 77, bio: 'Volante camaronês do Arsenal e do Barcelona — desarme e lançamento de primeira.' },
  { name: 'Modeste M’bami', club: 'PSG', year: 2004, fame: 3, lo: 63, hi: 75, bio: 'Volante possante de Camarões, ouro olímpico em 2000 e anos de PSG.' },
  { name: 'André-Frank Zambo Anguissa', club: 'Napoli', year: 2023, fame: 3, lo: 71, hi: 80, bio: 'Motor do meio-campo do Napoli campeão italiano — força e chegada de Camarões.' },
  { name: 'Idrissa Gana Gueye', club: 'PSG', year: 2019, fame: 3, lo: 67, hi: 77, bio: 'Ladrão de bolas de Senegal — pulmão infinito no Everton e no PSG, campeão africano.' },
  { name: 'Aliou Cissé', club: 'Birmingham', year: 2002, fame: 3, lo: 62, hi: 74, bio: 'Capitão-volante de Senegal em 2002 — hoje o técnico campeão africano da seleção.' },
  { name: 'Salif Diao', club: 'Liverpool', year: 2002, fame: 3, lo: 62, hi: 74, bio: 'Volante senegalês do Liverpool, símbolo da campanha surpreendente de 2002.' },
  { name: 'Cheikhou Kouyaté', club: 'West Ham', year: 2016, fame: 3, lo: 63, hi: 75, bio: 'Volante/zagueiro alto e forte de Senegal — capitão de raça no West Ham e no Palace.' },
  { name: 'Michael Essien', club: 'Chelsea', year: 2007, fame: 4, lo: 79, hi: 86, bio: 'O Bisão. Volante ganês que corria por dois no Chelsea de Mourinho, marcava como zagueiro e soltava a bomba de fora da área.' },
  { name: "Matías Almeyda", club: "Lazio", year: 2000, fame: 3, lo: 74, hi: 82 },
  { name: "Javier Pastore", club: "PSG", year: 2012, fame: 3, lo: 75, hi: 83 },
  { name: "Freddy Guarín", club: "Porto", year: 2011, fame: 3, lo: 73, hi: 81 },
  { name: "Stefan Effenberg", club: "Bayern", year: 2001, fame: 4, lo: 82, hi: 88 },
  { name: "Andreas Möller", club: "Dortmund", year: 1997, fame: 4, lo: 81, hi: 88 },
  { name: "Mehmet Scholl", club: "Bayern", year: 2001, fame: 3, lo: 75, hi: 83 },
  { name: "Bernd Schuster", club: "Barcelona", year: 1985, fame: 4, lo: 82, hi: 88 },
  { name: "Juan Carlos Valerón", club: "Deportivo La Coruña", year: 2002, fame: 4, lo: 81, hi: 87 },
  { name: "Joaquín", club: "Real Betis", year: 2005, fame: 3, lo: 75, hi: 83 },
  { name: "Fernando Chalana", club: "Benfica", year: 1984, fame: 4, lo: 80, hi: 86 },
  { name: "Marcelinho Paraíba", club: "Hertha Berlin", year: 2003, fame: 3, lo: 74, hi: 82 },
  { name: "Amadou Onana", club: "Everton", year: 2023, fame: 3, lo: 71, hi: 79 },
  { name: "James Rodríguez", club: "Real Madrid", year: 2015, fame: 4, lo: 82, hi: 88 },
  { name: "James Milner", club: "Liverpool", year: 2018, fame: 3, lo: 74, hi: 82 },
  { name: "Mikel Arteta", club: "Everton", year: 2008, fame: 3, lo: 74, hi: 82 },
  { name: "Harry Kewell", club: "Leeds", year: 2001, fame: 3, lo: 75, hi: 83 },
  { name: "Kalvin Phillips", club: "Leeds", year: 2021, fame: 3, lo: 74, hi: 82 },
  { name: "Rúben Neves", club: "Wolves", year: 2019, fame: 3, lo: 75, hi: 83 },
  { name: "Douglas Luiz", club: "Aston Villa", year: 2024, fame: 3, lo: 75, hi: 83 },
  { name: "James Maddison", club: "Leicester", year: 2020, fame: 3, lo: 75, hi: 83 },
  { name: "Eberechi Eze", club: "Crystal Palace", year: 2025, fame: 3, lo: 76, hi: 84 },
  { name: "Weston McKennie", club: "Juventus", year: 2021, fame: 3, lo: 70, hi: 79 },
]
const L49_EU_ATA: C[] = [
  // 🔁 17/11 (Diego: "sempre é jogador, ano e time" — o baralho é o do CLUBE, nunca o do país): estas eram do baralho Mundo com clube europeu; a Copa do Mundo acha cada um pelo país igual
  { name: 'Kazuyoshi Miura', club: 'Genoa', year: 1994, fame: 3, lo: 67, hi: 77, bio: "'King Kazu' — pioneiro do futebol japonês, jogou profissional até depois dos 50 anos." },
  { name: 'Roger Milla', club: 'Montpellier', year: 1988, fame: 4, lo: 77, hi: 85, bio: 'A lenda da dança na bandeirinha — colocou a África no mapa das Copas em 1990 aos 38 anos.' },
  { name: 'Ismaïla Sarr', club: 'Watford', year: 2020, fame: 3, lo: 67, hi: 77, bio: 'Ponta veloz de Senegal, campeão africano — pesadelo dos laterais pelo Watford.' },
  { name: "Papa Waigo", club: "Fiorentina", year: 2008, fame: 3, lo: 64, hi: 76, bio: "Centroavante senegalês de força física — passagem pela Fiorentina." },
  { name: 'Takefusa Kubo', club: 'Real Sociedad', year: 2024, fame: 3, lo: 76, hi: 84, promessa: true, bio: 'A joia japonesa do drible, dono da bola no Real Sociedad. Baixinho endiabrado que enlouquece marcador.' },
  { name: 'Hirving Lozano', club: 'Napoli', year: 2020, fame: 3, lo: 64, hi: 76, bio: '"Chucky" — ponta mexicano explosivo, herói da vitória sobre a Alemanha na Copa de 2018 e destaque no Napoli.' },
  { name: 'Óscar Cardozo', club: 'Benfica', year: 2010, fame: 3, lo: 71, hi: 80, bio: 'Artilheiro paraguaio matador de pênaltis — ídolo goleador do Benfica.' },
  { name: 'Shinji Okazaki', club: 'Leicester', year: 2016, fame: 3, lo: 67, hi: 77, bio: 'Atacante trabalhador do Japão — peça do milagre do Leicester campeão inglês de 2016.' },
  { name: 'Kaoru Mitoma', club: 'Brighton', year: 2023, fame: 3, lo: 71, hi: 80, bio: "Ponta driblador do Japão — o 'homem do drible' que fez o Brighton voar na Premier." },
  { name: 'Yuya Osako', club: 'Werder Bremen', year: 2018, fame: 3, lo: 63, hi: 75, bio: 'Centroavante técnico do Japão — segurava a bola e girava a defesa no Werder Bremen.' },
  { name: 'Patrick Mboma', club: 'Parma', year: 2000, fame: 3, lo: 71, hi: 80, bio: 'Centroavante potente de Camarões — bicampeão africano e ouro olímpico em 2000.' },
  { name: 'Vincent Aboubakar', club: 'Porto', year: 2018, fame: 3, lo: 67, hi: 77, bio: 'Matador de Camarões — gol do título africano em 2017 e artilheiro da Copa de 2022.' },
  { name: 'Eric Maxim Choupo-Moting', club: 'Bayern', year: 2021, fame: 3, lo: 64, hi: 76, bio: 'Atacante camaronês que virou campeão da Champions e da Bundesliga pelo Bayern.' },
  { name: 'Karl Toko Ekambi', club: 'Lyon', year: 2021, fame: 3, lo: 63, hi: 75, bio: 'Ponta-goleador de Camarões, artilheiro pelo Villarreal e pelo Lyon.' },
  { name: 'Demba Ba', club: 'Newcastle', year: 2012, fame: 3, lo: 67, hi: 77, bio: 'Centroavante senegalês matador — gols pelo Newcastle e pelo Chelsea na Premier League.' },
  { name: 'Papiss Cissé', club: 'Newcastle', year: 2012, fame: 3, lo: 67, hi: 77, bio: 'Parceiro de Demba Ba no Newcastle — autor de um dos gols mais lindos da história da Premier.' },
  { name: 'Claudio Caniggia', club: 'Atalanta', year: 1990, fame: 4, lo: 79, hi: 86, folk: true, bio: 'O Filho do Vento. Argentino de velocidade assustadora e cabelo ao vento, fez os gols que tiraram o Brasil e a Itália da Copa de 1990.' },
  { name: 'Frédéric Kanouté', club: 'Sevilla', year: 2007, fame: 4, lo: 77, hi: 84, bio: 'Melhor jogador africano de 2007 defendendo o Mali. Atacante alto e técnico, foi o dono do ataque do Sevilla das duas Copas da UEFA seguidas.' },
  { name: 'Emmanuel Adebayor', club: 'Arsenal', year: 2008, fame: 4, lo: 77, hi: 85, bio: 'Togolês de 1,90m com toque de meia, fez 30 gols numa temporada pelo Arsenal e foi eleito o melhor da África em 2008.' },
  { name: 'Asamoah Gyan', club: 'Sunderland', year: 2011, fame: 3, lo: 74, hi: 82, folk: true, bio: 'Maior artilheiro da história de Gana em Copas. Herói de 2010 e, no mesmo torneio, o homem do pênalti perdido nos acréscimos contra o Uruguai.' },
  { name: "Lisandro López", club: "Porto", year: 2008, fame: 3, lo: 75, hi: 83 },
  { name: "Jackson Martínez", club: "Porto", year: 2014, fame: 3, lo: 75, hi: 83 },
  { name: "Duván Zapata", club: "Atalanta", year: 2019, fame: 3, lo: 74, hi: 82 },
  { name: "Muriel", club: "Atalanta", year: 2021, fame: 3, lo: 74, hi: 82 },
  { name: "Rafael Borré", club: "Eintracht Frankfurt", year: 2022, fame: 3, lo: 72, hi: 80 },
  { name: "Enner Valencia", club: "Fenerbahçe", year: 2023, fame: 3, lo: 72, hi: 80 },
  { name: "Karl-Heinz Riedle", club: "Dortmund", year: 1997, fame: 4, lo: 80, hi: 87 },
  { name: "Kevin Kurányi", club: "Stuttgart", year: 2005, fame: 3, lo: 73, hi: 81 },
  { name: "Roy Makaay", club: "Deportivo La Coruña", year: 2003, fame: 4, lo: 81, hi: 87 },
  { name: "Diego Tristán", club: "Deportivo La Coruña", year: 2002, fame: 4, lo: 80, hi: 86 },
  { name: "Aritz Aduriz", club: "Athletic Bilbao", year: 2016, fame: 3, lo: 75, hi: 83 },
  { name: "Pauleta", club: "PSG", year: 2006, fame: 4, lo: 79, hi: 86 },
  { name: "Nuno Gomes", club: "Benfica", year: 2005, fame: 3, lo: 73, hi: 81 },
  { name: "Jonas", club: "Benfica", year: 2016, fame: 4, lo: 80, hi: 86 },
  { name: "Antonio Di Natale", club: "Udinese", year: 2010, fame: 4, lo: 80, hi: 87 },
  { name: "Evanilson", club: "Porto", year: 2024, fame: 3, lo: 72, hi: 80 },
  { name: "Trevor Francis", club: "Nottingham Forest", year: 1979, fame: 4, lo: 81, hi: 88 },
  { name: "Raúl Jiménez", club: "Wolves", year: 2019, fame: 3, lo: 73, hi: 81 },
  { name: "Adama Traoré", club: "Wolves", year: 2020, fame: 3, lo: 70, hi: 80, folk: true },
  { name: "Ivan Toney", club: "Brentford", year: 2023, fame: 3, lo: 75, hi: 83 },
  { name: "Bryan Mbeumo", club: "Brentford", year: 2025, fame: 3, lo: 75, hi: 83 },
  { name: "Igor Thiago", club: "Brentford", year: 2026, fame: 3, lo: 74, hi: 82 },
  { name: "Richarlison", club: "Everton", year: 2020, fame: 3, lo: 74, hi: 82 },
  { name: "João Pedro", club: "Chelsea", year: 2025, fame: 4, lo: 80, hi: 86 },
  { name: "Pedro Neto", club: "Chelsea", year: 2025, fame: 3, lo: 74, hi: 82 },
  { name: "Wilfried Zaha", club: "Crystal Palace", year: 2019, fame: 3, lo: 75, hi: 83 },
  { name: "Jarrod Bowen", club: "West Ham", year: 2023, fame: 3, lo: 74, hi: 82 },
  { name: "Alexander Sørloth", club: "Villarreal", year: 2024, fame: 3, lo: 73, hi: 81 },
  { name: "Simone Zaza", club: "Juventus", year: 2016, fame: 1, lo: 60, hi: 66, folk: true },
]
// 🌐 LOTE 50 (08/12, Diego: "pode publicar todos"): famosos que só existiam fora das salas online (Brasil Oficial, Super Mundial, Champions, regionais e seleções) entram no baralho Europa. Mesma carta (nome|clube|ano) de lá, sem repetir pessoa no baralho.
const L50_EU_GOL: C[] = [
]
const L50_EU_LAT: C[] = [
]
const L50_EU_ZAG: C[] = [
  { name: "Andoni Goikoetxea", club: "Athletic Bilbao", year: 1984, fame: 3, lo: 72, hi: 78, bio: "Zagueiro do Athletic bicampeão espanhol (1983 e 1984)." },
]
const L50_EU_MEI: C[] = [
  { name: "Papu Gómez", club: "Atalanta", year: 2020, fame: 4, lo: 80, hi: 86, bio: "O \"Papu\", camisa 10 e capitão da Atalanta que chegou às quartas da Champions de 2019/20." },
  { name: "Josip Iličić", club: "Atalanta", year: 2020, fame: 4, lo: 80, hi: 86, bio: "Meia esloveno da Atalanta que fez 4 gols no Valencia nas oitavas da Champions de 2019/20." },
  { name: "Naby Keïta", club: "Salzburg", year: 2016, fame: 4, lo: 80, hi: 86, bio: "Meia guineense que explodiu no Salzburg e foi eleito o melhor da liga austríaca." },
  { name: "Juan Arango", club: "Borussia Mönchengladbach", year: 2012, fame: 4, lo: 79, hi: 86, bio: "Canhota mágica, maior ídolo da Venezuela, titular nos 34 jogos do Gladbach 4º colocado da Bundesliga de 2011/12." },
]
const L50_EU_ATA: C[] = [
  { name: "Ademola Lookman", club: "Atalanta", year: 2024, fame: 4, lo: 80, hi: 85, bio: "Atacante nigeriano que fez os 3 gols da Atalanta na final da Liga Europa de 2023/24." },
  { name: "Gerard Moreno", club: "Villarreal", year: 2021, fame: 4, lo: 80, hi: 85, bio: "Maior artilheiro da história do Villarreal, campeão e artilheiro da Liga Europa de 2020/21." },
  { name: "Giuseppe Rossi", club: "Villarreal", year: 2011, fame: 4, lo: 80, hi: 85, bio: "Atacante ítalo-americano, artilheiro do Villarreal semifinalista da Liga Europa de 2010/11." },
  { name: "Luka Jović", club: "Eintracht Frankfurt", year: 2019, fame: 3, lo: 75, hi: 79, bio: "Centroavante sérvio do Eintracht semifinalista da Liga Europa de 2018/19." },
]
// 🆕 Lote 51 (11/12, pedido do Diego): famosos de 2020–2026 que ainda não tinham carta — sem lenda, todas as categorias
const L51_EU_GOL: C[] = [
  { name: "Trubin", club: "Benfica", year: 2024, fame: 3, lo: 70, hi: 81, promessa: true },
  { name: "Robert Sánchez", club: "Chelsea", year: 2024, fame: 1, lo: 55, hi: 66 },
]
const L51_EU_LAT: C[] = [
  { name: "Ben White", club: "Arsenal", year: 2024, fame: 3, lo: 68, hi: 78 },
  { name: "Dalot", club: "Man United", year: 2023, fame: 3, lo: 68, hi: 78 },
  { name: "Di Lorenzo", club: "Napoli", year: 2023, fame: 3, lo: 70, hi: 79 },
  { name: "Udogie", club: "Tottenham", year: 2024, fame: 3, lo: 70, hi: 81, promessa: true },
  { name: "Balde", club: "Barcelona", year: 2023, fame: 3, lo: 70, hi: 81, promessa: true },
  { name: "Rico Lewis", club: "Man City", year: 2023, fame: 3, lo: 70, hi: 81, promessa: true },
  { name: "Miguel Gutiérrez", club: "Girona", year: 2024, fame: 3, lo: 70, hi: 81, promessa: true },
  { name: "Wan-Bissaka", club: "Man United", year: 2020, fame: 1, lo: 55, hi: 66 },
]
const L51_EU_ZAG: C[] = [
  { name: "Tomori", club: "Milan", year: 2022, fame: 3, lo: 68, hi: 78 },
  { name: "Rrahmani", club: "Napoli", year: 2023, fame: 3, lo: 68, hi: 78 },
  { name: "Tah", club: "Leverkusen", year: 2024, fame: 3, lo: 70, hi: 79 },
  { name: "Colwill", club: "Chelsea", year: 2025, fame: 3, lo: 70, hi: 81, promessa: true },
  { name: "Gonçalo Inácio", club: "Sporting", year: 2024, fame: 3, lo: 70, hi: 81, promessa: true },
  { name: "António Silva", club: "Benfica", year: 2023, fame: 3, lo: 70, hi: 81, promessa: true },
  { name: "Wesley Fofana", club: "Chelsea", year: 2023, fame: 1, lo: 55, hi: 66 },
]
const L51_EU_MEI: C[] = [
  { name: "Lobotka", club: "Napoli", year: 2023, fame: 3, lo: 70, hi: 79 },
  { name: "Koopmeiners", club: "Atalanta", year: 2024, fame: 3, lo: 70, hi: 79 },
  { name: "Mason Mount", club: "Chelsea", year: 2021, fame: 3, lo: 70, hi: 79 },
  { name: "Gravenberch", club: "Liverpool", year: 2025, fame: 3, lo: 70, hi: 79 },
  { name: "Palhinha", club: "Fulham", year: 2023, fame: 3, lo: 68, hi: 78 },
  { name: "Eze", club: "Crystal Palace", year: 2024, fame: 3, lo: 68, hi: 78 },
  { name: "Zubimendi", club: "Real Sociedad", year: 2024, fame: 3, lo: 70, hi: 79 },
  { name: "Merino", club: "Real Sociedad", year: 2023, fame: 3, lo: 68, hi: 78 },
  { name: "Otávio", club: "Porto", year: 2022, fame: 3, lo: 68, hi: 78 },
  { name: "Locatelli", club: "Juventus", year: 2022, fame: 3, lo: 68, hi: 78 },
  { name: "Rabiot", club: "Juventus", year: 2023, fame: 3, lo: 70, hi: 79 },
  { name: "Luis Alberto", club: "Lazio", year: 2021, fame: 3, lo: 68, hi: 78 },
  { name: "Fermín López", club: "Barcelona", year: 2024, fame: 3, lo: 70, hi: 81, promessa: true },
]
const L51_EU_ATA: C[] = [
  { name: "Nkunku", club: "RB Leipzig", year: 2022, fame: 4, lo: 80, hi: 89 },
  { name: "Gabriel Jesus", club: "Arsenal", year: 2023, fame: 3, lo: 70, hi: 79 },
  { name: "Ferran Torres", club: "Barcelona", year: 2023, fame: 3, lo: 68, hi: 78 },
  { name: "Iñaki Williams", club: "Athletic Bilbao", year: 2021, fame: 3, lo: 68, hi: 78 },
  { name: "Oyarzabal", club: "Real Sociedad", year: 2021, fame: 3, lo: 68, hi: 78 },
  { name: "Gnabry", club: "Bayern", year: 2020, fame: 3, lo: 70, hi: 79 },
  { name: "Guirassy", club: "Stuttgart", year: 2024, fame: 3, lo: 70, hi: 79 },
  { name: "Kolo Muani", club: "Eintracht Frankfurt", year: 2023, fame: 3, lo: 68, hi: 78 },
  { name: "Retegui", club: "Atalanta", year: 2025, fame: 3, lo: 68, hi: 78 },
  { name: "Jonathan David", club: "Lille", year: 2023, fame: 3, lo: 68, hi: 78 },
  { name: "Gonçalo Ramos", club: "Benfica", year: 2022, fame: 3, lo: 68, hi: 78 },
  { name: "Santiago Giménez", club: "Feyenoord", year: 2024, fame: 3, lo: 68, hi: 78 },
  { name: "Kyogo Furuhashi", club: "Celtic", year: 2023, fame: 3, lo: 68, hi: 78 },
  { name: "Garnacho", club: "Man United", year: 2024, fame: 3, lo: 70, hi: 81, promessa: true },
  { name: "Mudryk", club: "Chelsea", year: 2023, fame: 1, lo: 55, hi: 66 },
  { name: "Callum Wilson", club: "Newcastle", year: 2023, fame: 1, lo: 55, hi: 66 },
]
export const CATALOG_EU: Record<Sector, C[]> = { GOL: [...GOL_EU, ...NOVOS_EU_GOL, ...L24_EU_GOL, ...L31_EU_GOL, ...L35_EU_GOL, ...L37_EU_GOL, ...L40_EU_GOL, ...L41_EU_GOL, ...L42_EU_GOL, ...L45_EU_GOL, ...L46_EU_GOL, ...L48_EU_GOL, ...L49_EU_GOL, ...L50_EU_GOL, ...L51_EU_GOL], LAT: [...LAT_EU, ...L24_EU_LAT, ...L27_EU_LAT, ...L31_EU_LAT, ...L35_EU_LAT, ...L36_EU_LAT, ...L37_EU_LAT, ...L40_EU_LAT, ...L41_EU_LAT, ...L45_EU_LAT, ...L46_EU_LAT, ...L48_EU_LAT, ...L49_EU_LAT, ...L50_EU_LAT, ...L51_EU_LAT], ZAG: [...ZAG_EU, ...L24_EU_ZAG, ...L27_EU_ZAG, ...L29_EU_ZAG, ...L31_EU_ZAG, ...L33_EU_ZAG, ...L34_EU_ZAG, ...L35_EU_ZAG, ...L36_EU_ZAG, ...L37_EU_ZAG, ...L40_EU_ZAG, ...L41_EU_ZAG, ...L42_EU_ZAG, ...L44_EU_ZAG, ...L45_EU_ZAG, ...L46_EU_ZAG, ...L48_EU_ZAG, ...L49_EU_ZAG, ...L50_EU_ZAG, ...L51_EU_ZAG], MEI: [...MEI_EU, ...NOVOS_EU_MEI, ...L24_EU_MEI, ...L27_EU_MEI, ...L29_EU_MEI, ...L31_EU_MEI, ...L34_EU_MEI, ...L35_EU_MEI, ...L36_EU_MEI, ...L37_EU_MEI, ...L40_EU_MEI, ...L41_EU_MEI, ...L42_EU_MEI, ...L44_EU_MEI, ...L45_EU_MEI, ...L46_EU_MEI, ...L48_EU_MEI, ...L49_EU_MEI, ...L50_EU_MEI, ...L51_EU_MEI], ATA: [...ATA_EU, ...NOVOS_EU_ATA, ...L24_EU_ATA, ...L27_EU_ATA, ...L29_EU_ATA, ...L30_EU_ATA, ...L34_EU_ATA, ...L35_EU_ATA, ...L36_EU_ATA, ...L37_EU_ATA, ...L40_EU_ATA, ...L41_EU_ATA, ...L42_EU_ATA, ...L44_EU_ATA, ...L45_EU_ATA, ...L46_EU_ATA, ...L48_EU_ATA, ...L49_EU_ATA, ...L50_EU_ATA, ...L51_EU_ATA] }


// ─── BARALHO "RESTO DO MUNDO" (dormente — ainda NÃO exposto na UI) ──────────
// Craques que ficaram famosos SEM passar pela Europa nem pelo Brasil: idols do
// México, Argentina (só liga local), Colômbia, Peru, Bolívia, EUA/MLS, Oriente
// Médio, Ásia e África doméstica. Inclui os 5 "quase" (passagem curta/relâmpago
// pela Europa) a pedido. Mesmas categorias dos outros baralhos. Fica pronto pra
// virar o 3º baralho selecionável quando for liberado — por ora não tem seletor.
const GOL_WORLD: C[] = [
  { name: "Robert Kidiaba", club: "TP Mazembe", year: 2010, fame: 3, lo: 64, hi: 76, folk: true, bio: "Goleiro congolês do TP Mazembe — eternizado no Mundial de 2010, quando eliminou o Inter no 'Mazembe Day' e comemorou com a dança sentado no chão, batendo o bumbum na grama. Ídolo folclórico." },
  { name: "Jorge Campos", club: "Pumas", year: 1994, fame: 4, lo: 80, hi: 87, bio: "Goleiro mexicano das camisas fluorescentes desenhadas por ele mesmo — baixinho, elástico e tão ofensivo que às vezes jogava de atacante e fazia gol." },
  { name: "René Higuita", club: "Atlético Nacional", year: 1990, fame: 5, lo: 87, hi: 94, folk: true, bio: "O goleiro-líbero colombiano do escorpião em Wembley — saía driblando na área como um camisa 10. Ousadia e loucura em pessoa." },
  { name: "José Luis Chilavert", club: "Vélez Sarsfield", year: 1998, fame: 5, lo: 88, hi: 95, folk: true, bio: "O goleiro paraguaio que batia falta e pênalti e FAZIA gol — mais de 60 na carreira. Personalidade explosiva e mira de artilheiro." },
  { name: "Amadeo Carrizo", club: "River Plate", year: 1962, fame: 4, lo: 78, hi: 85, bio: "Pioneiro argentino: inventou o goleiro que sai da área e joga com os pés, décadas antes de virar moda. Lenda máxima do River." },
  { name: "Hugo Gatti", club: "Boca Juniors", year: 1980, fame: 3, lo: 74, hi: 82, bio: "'El Loco' — recordista de jogos no futebol argentino, provocador e adiantadíssimo. Um showman embaixo das traves." },
  { name: "Óscar Pérez", club: "Cruz Azul", year: 2000, fame: 3, lo: 71, hi: 80, bio: "'Conejo' — baixinho e eterno, foi convocado pra várias Copas do México ao longo de quase 20 anos de estrada." },
  { name: "Mohammed Al-Deayea", club: "Al-Hilal", year: 2002, fame: 3, lo: 73, hi: 81 },
  { name: "Óscar Córdoba", club: "Boca Juniors", year: 2001, fame: 4, lo: 80, hi: 87, bio: "Muralha colombiana do Boca bi da Libertadores e campeão do Mundo (Intercontinental) contra o Real." },
  { name: "Vozinha", club: "Colo-Colo", year: 2026, fame: 5, lo: 87, hi: 94, folk: true, bio: "O goleiro-símbolo dos Tubarões Azuis de Cabo Verde, a muralha da seleção-surpresa que encantou a África, agora no Colo-Colo. LENDA por aclamação popular: quem viu, viu." },
  { name: "Essam El-Hadary", club: "Al Ahly", year: 2008, fame: 4, lo: 80, hi: 87, bio: "Lenda egípcia e o jogador mais velho a atuar numa Copa do Mundo, aos 45 anos. Muralha multicampeã africana pelo Al Ahly." },
  { name: "Nery Pumpido", club: "River Plate", year: 1986, fame: 4, lo: 79, hi: 86, bio: "Goleiro campeão do mundo com a Argentina em 1986, titular na campanha do México." },
  { name: "Tony Meola", club: "MetroStars", year: 1996, fame: 3, lo: 64, hi: 76 },
  { name: "Memo Ochoa", club: "América do México", year: 2009, fame: 3, lo: 73, hi: 82, folk: true, bio: "O homem que parou o Brasil sozinho na Copa de 2014 — nas Copas vira paredão: 5 mundiais de milagres." },
  { name: "Johnny Herrera", club: "U. de Chile", year: 2011, fame: 3, lo: 64, hi: 76, bio: "Ídolo-goleiro da U tricampeã — personalidade do tamanho do Estádio Nacional." },
  { name: "Lee Woon-jae", club: "Suwon", year: 2002, fame: 3, lo: 65, hi: 77, bio: "A 'Mão-Aranha' — pegou o pênalti que botou a Coreia na semifinal de 2002. Herói nacional com carteirinha." },
  { name: "Kim Byung-ji", club: "Pohang Steelers", year: 2002, fame: 3, lo: 62, hi: 74, folk: true, bio: "Goleiro-líbero do topete platinado — saía driblando da área como se fosse meia. 706 jogos de loucura na K-League." },
]
const LAT_WORLD: C[] = [
  { name: "Silvio Marzolini", club: "Boca Juniors", year: 1965, fame: 4, lo: 80, hi: 86, bio: "O lateral-esquerdo mais elegante da história argentina — ídolo eterno do Boca, técnica e classe de sobra na marcação e no apoio." },
  { name: "Ramón Ramírez", club: "Chivas", year: 1997, fame: 3, lo: 73, hi: 82, bio: "Lateral/meia-esquerda incansável do Chivas e da seleção mexicana dos anos 90 — pé bom e fôlego infinito." },
  { name: "Salvador Carmona", club: "Toluca", year: 2000, fame: 3, lo: 64, hi: 76 },
  { name: "Frankie Hejduk", club: "Columbus Crew", year: 2008, fame: 3, lo: 62, hi: 74 },
  { name: "Jeff Agoos", club: "DC United", year: 1999, fame: 1, lo: 50, hi: 66 },
  { name: "Mario Méndez", club: "Monterrey", year: 2005, fame: 1, lo: 50, hi: 66 },
  { name: "Joel Sánchez", club: "Chivas", year: 1998, fame: 1, lo: 49, hi: 65 },
  { name: "Song Chong-gug", club: "Suwon", year: 2005, fame: 3, lo: 63, hi: 75, bio: "Lateral-direito herói da campanha coreana de 2002 — fôlego infinito diante do país inteiro." },
  { name: "Gabriel Mendoza", club: "Colo-Colo", year: 1991, fame: 3, lo: 64, hi: 76, bio: "O 'Coca' — lateral da Libertadores histórica do Colo-Colo em 91, depois figuraça no Corinthians de 99." },
]
const ZAG_WORLD: C[] = [
  { name: "Andrés Escobar", club: "Atlético Nacional", year: 1989, fame: 4, lo: 80, hi: 86, bio: "'El Caballero del fútbol' — zagueiro elegante e ídolo do Nacional, primeiro colombiano campeão da Libertadores. Assassinado dias após um gol contra na Copa de 1994, virou símbolo trágico do futebol." },
  { name: "Hong Myung-bo", club: "Pohang Steelers", year: 2002, fame: 4, lo: 79, hi: 86, bio: "O capitão-líbero da Coreia do Sul que levou o país à semifinal da Copa de 2002 — saída de bola de craque e liderança total." },
  { name: "Héctor Chumpitaz", club: "Universitario", year: 1975, fame: 3, lo: 74, hi: 82, bio: "'El Capitán de América' — o eterno capitão do Peru das Copas de 70 e 78, zagueiro-líbero de personalidade gigante." },
  { name: "Claudio Suárez", club: "Chivas", year: 1998, fame: 3, lo: 73, hi: 81, bio: "'El Emperador' — recordista mundial de jogos por seleção na época, muralha do México por quase 15 anos." },
  { name: "Alberto Quintano", club: "Cruz Azul", year: 1974, fame: 3, lo: 63, hi: 75 },
  { name: "Marcelo Balboa", club: "Colorado Rapids", year: 2000, fame: 3, lo: 63, hi: 75, bio: "O rabo-de-cavalo e as bicicletas do zagueiro símbolo dos EUA na Copa de 94 — pioneiro do futebol americano moderno." },
  { name: "Yuji Nakazawa", club: "Yokohama F. Marinos", year: 2005, fame: 3, lo: 63, hi: 75 },
  { name: "Eddie Pope", club: "DC United", year: 1998, fame: 3, lo: 63, hi: 75 },
  { name: "Iván Hurtado", club: "Emelec", year: 1994, fame: 3, lo: 63, hi: 75, bio: "Zagueiro do Emelec bicampeão equatoriano em 1993 e 1994, onde começou a se destacar; depois foi o recordista de jogos da seleção do Equador." }, // 🔁 17/11 (Diego: "não pode ter jogador com país… sempre é jogador, ano e time"): era club "Equador" 2002; virou o clube do auge dele (pt.wikipedia: 116 jogos e 2 títulos)
  { name: "Fernando Quirarte", club: "Chivas", year: 1986, fame: 3, lo: 63, hi: 75 },
  { name: "Rafael Albrecht", club: "San Lorenzo", year: 1968, fame: 3, lo: 63, hi: 75 },
  { name: "Choi Jin-cheul", club: "Jeonbuk", year: 2002, fame: 3, lo: 68, hi: 76 },
  { name: "Kim Young-gwon", club: "Guangzhou", year: 2018, fame: 3, lo: 65, hi: 77, bio: "O zagueiro do gol que ELIMINOU a Alemanha em 2018 — o Brasil inteiro gritou junto. Gratidão eterna. 🙏" },
]
const MEI_WORLD: C[] = [
  { name: "Juan Román Riquelme", club: "Boca Juniors", year: 2007, fame: 5, lo: 90, hi: 96 }, // 👑 LENDA no Boca de 2007 (Diego 26/09: tirou a carta do Villarreal e pôs esta — a do melhor clube). Mesma faixa de nível da carta antiga.
  { name: "Carlos Valderrama", club: "Deportivo Cali", year: 1988, fame: 5, lo: 91, hi: 97, bio: "'El Pibe' — a cabeleira loira e o passe mais genial da história colombiana. Enxergava lançamentos que ninguém via; pura arte no meio-campo." },
  { name: "Ricardo Bochini", club: "Independiente", year: 1984, fame: 4, lo: 82, hi: 88, bio: "O ídolo máximo do Maradona — 'El Bocha' passou a vida inteira no Independiente ditando o ritmo com toques curtos e a famosa 'pausa'." },
  { name: "Teófilo Cubillas", club: "Alianza Lima", year: 1978, fame: 4, lo: 82, hi: 88, bio: "O maior craque da história do Peru — meia goleador das Copas de 70 e 78, chute violento e faltas indefensáveis." },
  { name: "Cuauhtémoc Blanco", club: "América do México", year: 1998, fame: 4, lo: 79, hi: 86, bio: "Gênio malandro do América e do México — inventor da 'Cuauhtemiña', o salto driblando com a bola presa entre os pés. Craque e polêmico." },
  { name: "Norberto Alonso", club: "River Plate", year: 1977, fame: 3, lo: 75, hi: 82, bio: "'El Beto' — canhota de ouro do River campeão, faltas e passes de puro veludo. Craque amado no Monumental." },
  { name: "Álex Aguinaga", club: "Necaxa", year: 1998, fame: 3, lo: 73, hi: 81, bio: "O maior jogador da história do Equador — cérebro do Necaxa mexicano e da seleção por mais de uma década." },
  { name: "Tomás Boy", club: "Tigres", year: 1986, fame: 3, lo: 73, hi: 81, bio: "'El Jefe' — o meia-camisa-10 mandão dos Tigres e do México dos anos 80, líder de personalidade forte." },
  { name: "Alberto García Aspe", club: "América do México", year: 1994, fame: 3, lo: 71, hi: 80 },
  { name: "Leonel Álvarez", club: "Atlético Nacional", year: 1990, fame: 3, lo: 70, hi: 78 },
  { name: "Marco Etcheverry", club: "DC United", year: 1998, fame: 3, lo: 74, hi: 82, bio: "'El Diablo' — o maestro boliviano, craque da geração de ouro de 94 e ídolo fundador do DC United na MLS." },
  { name: "Amado Guevara", club: "MetroStars", year: 2004, fame: 3, lo: 64, hi: 76 },
  { name: "Julio César Baldivieso", club: "Bolívar", year: 1994, fame: 3, lo: 64, hi: 76 },
  { name: "Benjamín Galindo", club: "Cruz Azul", year: 1997, fame: 3, lo: 64, hi: 76 },
  { name: "Luis Flores", club: "Pumas", year: 1986, fame: 3, lo: 63, hi: 75 },
  { name: "Diego Cagna", club: "Boca Juniors", year: 2003, fame: 3, lo: 64, hi: 76 },
  { name: "Egidio Arévalo Ríos", club: "Tigres", year: 2011, fame: 3, lo: 63, hi: 75, bio: "'El Cacha' — o trator de marcação da Celeste campeã da América de 2011." },
  { name: "Gerardo Torrado", club: "Cruz Azul", year: 2008, fame: 3, lo: 63, hi: 75, bio: "O Borrego — volante-xerife do Cruz Azul e da seleção mexicana, barba e carrinho sempre em dia." },
  { name: "Kim Nam-il", club: "Chunnam Dragons", year: 2002, fame: 3, lo: 62, hi: 74, bio: "O volante 'faca nos dentes' de 2002 — marcava até o pensamento do adversário." },
  { name: "Kyle Beckerman", club: "Real Salt Lake", year: 2014, fame: 3, lo: 62, hi: 74, folk: true, bio: "O rasta mais famoso da MLS — dreadlock imponente e carrinho honesto. Estilo é tudo." },
  { name: "Tab Ramos", club: "Tigres", year: 1994, fame: 3, lo: 63, hi: 75, bio: "O primeiro camisa 10 de respeito dos EUA — talento puro que levou cotovelada criminosa do Leonardo em 94." },
  { name: "Cobi Jones", club: "LA Galaxy", year: 1998, fame: 3, lo: 62, hi: 74, folk: true, bio: "Dreadlocks ao vento e 164 jogos pela seleção americana — recorde eterno e cabelo eterno." },
  { name: "Cebolla Rodríguez", club: "Peñarol", year: 2017, fame: 3, lo: 63, hi: 75, bio: "O 'Cebolla' — ponta charrúa de dribles atrevidos que depois fez a alegria (e a raiva) da torcida do Grêmio." },
]
const ATA_WORLD: C[] = [
  { name: "Majed Abdullah", club: "Al-Nassr", year: 1984, fame: 4, lo: 79, hi: 86, bio: "'O Pelé árabe' — o maior ídolo do futebol saudita, artilheiro lendário do Al-Nassr e da seleção por quase 20 anos." },
  { name: "Ángel Labruna", club: "River Plate", year: 1950, fame: 4, lo: 82, hi: 88, bio: "Ídolo eterno do River e artilheiro histórico da 'Máquina' — mais de 300 gols e uma vida inteira de camisa vermelha." },
  { name: "Carlos Hermosillo", club: "Cruz Azul", year: 1994, fame: 3, lo: 74, hi: 82, bio: "Centroavante possante, tricampeão de artilharia e maior goleador da história do Cruz Azul e do México da sua era." },
  { name: "Salvador Cabañas", club: "América do México", year: 2007, fame: 3, lo: 74, hi: 82, bio: "Artilheiro paraguaio idolatrado no América-MEX, no auge quando foi baleado num bar em 2010 — sobreviveu, mas a tragédia interrompeu uma carreira brilhante." },
  { name: "Luis Hernández", club: "Necaxa", year: 1998, fame: 3, lo: 73, hi: 81, bio: "'El Matador' — o cabelo loiro oxigenado e os gols do México na Copa de 98. Velocidade e faro de artilheiro." },
  { name: "Saeed Al-Owairan", club: "Al-Shabab", year: 1994, fame: 3, lo: 74, hi: 82, bio: "Autor de um dos maiores gols da história das Copas: driblou meia Bélgica sozinho em 1994. O 'Maradona do deserto'." },
  { name: "Antony de Ávila", club: "América de Cali", year: 1990, fame: 3, lo: 71, hi: 80, bio: "'El Pitufo' — baixinho e mortal na área, artilheiro ídolo do América de Cali dos vice-campeonatos da Libertadores." },
  { name: "Carlos Caszely", club: "Colo-Colo", year: 1973, fame: 3, lo: 73, hi: 81, bio: "Ídolo do Colo-Colo e símbolo da resistência ao regime militar chileno — artilheiro corajoso dentro e fora de campo." },
  { name: "Enrique Borja", club: "América do México", year: 1971, fame: 3, lo: 74, hi: 81 },
  { name: "José Sanfilippo", club: "San Lorenzo", year: 1960, fame: 3, lo: 75, hi: 82 },
  { name: "Sami Al-Jaber", club: "Al-Hilal", year: 1996, fame: 3, lo: 73, hi: 81 },
  { name: "Mahmoud El-Khatib", club: "Al Ahly", year: 1983, fame: 3, lo: 74, hi: 82, bio: "'Bibo' — o maior ídolo da história do Al Ahly e do futebol egípcio, artilheiro elegante e Bola de Ouro africana." },
  { name: "Hossam Hassan", club: "Al Ahly", year: 1998, fame: 3, lo: 73, hi: 81 },
  { name: "Landon Donovan", club: "LA Galaxy", year: 2010, fame: 4, lo: 80, hi: 87, bio: "O maior nome da história do futebol dos EUA — decisivo nas Copas e maior artilheiro/garçom da seleção americana." },
  { name: "Masashi Nakayama", club: "Júbilo Iwata", year: 1998, fame: 3, lo: 64, hi: 76 },
  { name: "Zague", club: "América do México", year: 1993, fame: 3, lo: 65, hi: 77 },
  { name: "Bernabé Ferreyra", club: "River Plate", year: 1935, fame: 3, lo: 75, hi: 82, bio: "'La Fiera' — o chute mais temido dos anos 30, primeiro grande ídolo-artilheiro do River e recordista de gols da época." },
  { name: "Clint Mathis", club: "MetroStars", year: 2002, fame: 3, lo: 63, hi: 75 },
  { name: "Hwang Sun-hong", club: "Pohang Steelers", year: 1997, fame: 3, lo: 65, hi: 77, bio: "Matador coreano — abriu o placar contra a Polônia em 2002: a PRIMEIRA vitória da Coreia em Copas." },
  { name: "Eduardo Vargas", club: "U. de Chile", year: 2011, fame: 3, lo: 65, hi: 77, bio: "'Turboman' da U. de Chile campeã invicta da Sul-Americana de 2011 — na seleção virava monstro, artilheiro de duas Américas." },
  { name: "Humberto Suazo", club: "Monterrey", year: 2010, fame: 3, lo: 65, hi: 77, bio: "'Chupete' — chutava com os dois pés e mascava chiclete como quem já sabia que ia ser artilheiro do mundo em 2006." },
  // 🌍 Os dois maiores da era moderna, mas FORA da Europa (Diego 21/08). São
  // LENDA aqui também — só que num nível bem abaixo do que têm no baralho
  // europeu (Messi 92-96 no Barça, CR7 91-95 no Real). É a mesma ideia do
  // "auge na Europa" que o jogo já usa: a carta é do MOMENTO, não da lenda.
  { name: "Cristiano Ronaldo", club: "Al-Nassr", year: 2023, fame: 5, lo: 87, hi: 93, bio: "O maior artilheiro da história do futebol foi caçar gol no deserto — e continuou fazendo em série. O Al-Nassr virou notícia no mundo inteiro por causa dele." },
  { name: "Lionel Messi", club: "Inter Miami", year: 2023, fame: 5, lo: 87, hi: 93, bio: "Levou a magia pra Flórida e fez os Estados Unidos pararem pra ver futebol. Chegou e já foi campeão — o passe continua no lugar de sempre." },
]
// 🆕 cartas novas (baralho WORLD) — pedidas pelo Diego.
// 🌍 LOTE COPA (02/08): +62 famosos de Paraguai/Japão/Camarões/Senegal pra cada um
// fechar 22 (rumo à Copa do Mundo de 20 seleções). País etiquetado em paises.ts.
const NOVOS_WORLD_GOL: C[] = [
  { name: 'Yoshikatsu Kawaguchi', club: 'Yokohama F. Marinos', year: 2000, fame: 3, lo: 71, hi: 80, bio: 'Goleirão do Japão em quatro Copas — reflexos e liderança na Copa de 2002 em casa.' },
]
const NOVOS_WORLD_ZAG: C[] = [
  { name: 'Tsuneyasu Miyamoto', club: 'Gamba Osaka', year: 2002, fame: 3, lo: 63, hi: 75, bio: 'O capitão da máscara na Copa de 2002 — cérebro da defesa japonesa em casa.' },
]
const NOVOS_WORLD_LAT: C[] = [
  { name: 'Khuliso Mudau', club: 'Mamelodi Sundowns', year: 2023, fame: 3, lo: 62, hi: 74, bio: 'Lateral-direito sul-africano do Sundowns, motor incansável da seleção Bafana Bafana.' },
  { name: 'Claudio Morel Rodríguez', club: 'Boca Juniors', year: 2007, fame: 3, lo: 67, hi: 79, bio: 'Lateral-esquerdo aguerrido do Paraguai e da Boca campeã da Libertadores de 2007.' },
  { name: 'Denis Caniza', club: 'Cruz Azul', year: 2005, fame: 3, lo: 64, hi: 76, bio: 'Lateral guerreiro que jogou QUATRO Copas do Mundo pelo Paraguai.' },
]
const NOVOS_WORLD_MEI: C[] = [
  { name: 'Cristian Riveros', club: 'Cruz Azul', year: 2009, fame: 3, lo: 66, hi: 77, bio: 'Meia box-to-box do Paraguai nas quartas da Copa de 2010 — chegada e gol.' },
  { name: 'Julio César Romero', club: 'New York Cosmos', year: 1982, fame: 4, lo: 78, hi: 85, bio: "'Romerito' — melhor da América em 1985, craque do Fluminense campeão e do Cosmos de Pelé." },
  { name: 'Nelson Cuevas', club: 'River Plate', year: 2002, fame: 3, lo: 63, hi: 75, bio: 'Meia-atacante driblador do Paraguai, ídolo do River e herói da Copa de 2002.' },
  { name: 'Yasuhito Endo', club: 'Gamba Osaka', year: 2010, fame: 3, lo: 67, hi: 77, bio: 'Cérebro do meio-campo japonês por mais de uma década — recordista de jogos pela seleção.' },
]
const NOVOS_WORLD_ATA: C[] = [
  { name: 'Milton Caraglio', club: 'Cruz Azul', year: 2018, fame: 3, lo: 62, hi: 74, folk: true, bio: 'Centroavante argentino faro de área — e um nome que no Brasil rende piada garantida.' },
  { name: 'Carlos Vela', club: 'LAFC', year: 2019, fame: 4, lo: 80, hi: 87, bio: 'Craque mexicano de canhota abençoada — recordista de gols numa temporada mágica pelo LAFC nos Estados Unidos.' },
  { name: 'José Saturnino Cardozo', club: 'Toluca', year: 2003, fame: 3, lo: 71, hi: 80, bio: 'Maior artilheiro da história do Toluca e do Paraguai — faro de gol lendário no México.' },
  { name: 'Roberto Cabañas', club: 'América de Cali', year: 1986, fame: 3, lo: 71, hi: 80, bio: 'Atacante paraguaio dos anos 80 — Cosmos, América de Cali dos vices da Liberta e Copa 86.' },
]
// 🌍 LOTE COPA 24 (17/08, escolha do Diego) — parte MUNDO. A leva inteira são 65
// famosos de Croácia/Dinamarca/Peru/Equador pra cada seleção fechar 22 e a Copa
// do Mundo virar 24 (4 grupos de 6). A Suécia estava na lista e o Diego trocou
// pela Croácia; a Bolívia foi vetada por ele ("muito ruim").
// ⚠️ Regra do Diego (17/08): a carta nasce no BARALHO DE ONDE O CARA JOGOU, não
// no da nacionalidade — "Trauco por exemplo no Flamengo no ano certo, então é
// baralho do Brasil mas seleção Peru". Por isso esta leva está espalhada nos três
// baralhos (BR/EU/MUNDO); quem amarra tudo é a etiqueta de país em paises.ts.
// Aqui ficam os que jogaram FORA do Brasil e da Europa (América do Sul, México,
// MLS, Arábia). Molde de cada seleção: 2 GOL · 4 LAT · 4 ZAG · 6 MEI · 6 ATA = 22.
const L24_WORLD_GOL: C[] = [
  { name: 'Pedro Gallese', club: 'Orlando City', year: 2022, fame: 3, lo: 65, hi: 77, bio: "'El Pulpo' — goleiro do Peru nas Copas Américas de vice e semifinal, especialista em pênalti." },
  { name: 'Ramón Quiroga', club: 'Sporting Cristal', year: 1978, fame: 3, lo: 64, hi: 76, folk: true, bio: "'El Loco' — argentino naturalizado peruano que saía driblando até o campo adversário. Levou cartão por falta no ataque, coisa de goleiro nenhum." },
  { name: 'Alexander Domínguez', club: 'LDU Quito', year: 2015, fame: 3, lo: 65, hi: 77, bio: 'Goleirão equatoriano de 1,95m — dono do gol da seleção por uma década.' },
  { name: 'Máximo Banguera', club: 'Barcelona SC', year: 2014, fame: 1, lo: 57, hi: 73, bio: 'Goleiro ídolo do Barcelona de Guayaquil, presença constante na seleção equatoriana.' },
]
const L24_WORLD_LAT: C[] = [
  { name: 'Luis Advíncula', club: 'Boca Juniors', year: 2022, fame: 3, lo: 68, hi: 79, bio: 'Um dos laterais mais velozes da América — ídolo da Boca e motor da direita peruana.' },
  { name: 'Aldo Corzo', club: 'Universitario', year: 2018, fame: 3, lo: 62, hi: 74, bio: 'Lateral raçudo, capitão do Universitario e marcador de confiança do Peru.' },
  { name: 'Neicer Reasco', club: 'LDU Quito', year: 2008, fame: 3, lo: 67, hi: 79, bio: 'Lateral campeão da Libertadores de 2008 pela LDU, com passagem pelo São Paulo.' },
  { name: 'Mario Pineida', club: 'Barcelona SC', year: 2017, fame: 1, lo: 56, hi: 72, bio: 'Lateral-esquerdo equatoriano rodado, titular do Barcelona de Guayaquil por muitos anos.' },
]
const L24_WORLD_ZAG: C[] = [
  { name: 'Carlos Zambrano', club: 'Boca Juniors', year: 2021, fame: 3, lo: 65, hi: 77, bio: "'El Káiser' — zagueiro peruano de marcação pesada, formado no futebol alemão." },
  { name: 'Luis Abram', club: 'Vélez Sarsfield', year: 2021, fame: 3, lo: 63, hi: 75, bio: 'Zagueiro canhoto peruano revelado no Vélez — bom no jogo aéreo e na saída de bola.' },
]
const L24_WORLD_MEI: C[] = [
  { name: 'César Cueto', club: 'Alianza Lima', year: 1978, fame: 3, lo: 71, hi: 80, bio: "'O Poeta da Canhota' — meia mágico do Peru na Copa de 78, ídolo também no Atlético Nacional." },
  { name: 'Pedro Aquino', club: 'América do México', year: 2021, fame: 3, lo: 63, hi: 75, bio: 'Volante peruano de chute forte de fora da área — canhão de longa distância.' },
  { name: 'Edison Méndez', club: 'LDU Quito', year: 2008, fame: 3, lo: 71, hi: 80, bio: 'O maior camisa 10 da história do Equador — cérebro da LDU campeã da Libertadores de 2008, com passagem pelo Santos.' },
]
const L24_WORLD_ATA: C[] = [
  { name: 'André Carrillo', club: 'Al-Hilal', year: 2021, fame: 3, lo: 64, hi: 76, bio: "'La Culebra' — ponta peruano de drible curto, passou por Benfica e Watford antes de reinar na Arábia." },
  { name: 'Agustín Delgado', club: 'Necaxa', year: 2001, fame: 3, lo: 67, hi: 77, bio: "'El Tín' — os gols dele levaram o Equador à primeira Copa do Mundo da história, em 2002." },
  { name: 'Ángel Mena', club: 'León', year: 2019, fame: 3, lo: 63, hi: 75, bio: 'Ponta-goleador equatoriano, campeão e ídolo no México pelo León.' },
  { name: 'Michael Estrada', club: 'Toluca', year: 2021, fame: 3, lo: 62, hi: 74, bio: 'Centroavante equatoriano de força e velocidade, goleador no futebol mexicano.' },
]
// ─── L28 (12/09, pedido do Diego): o BOLT ────────────────────────────────────
// 🏃 Ele entra AQUI, no baralho do Resto do Mundo, e não no brasileiro: Bolt
// nunca jogou no Brasil, e o baralho BR é "auge no Brasil". A carreira e o
// "todos juntos" usam este baralho, então ele aparece lá; no Rápido só-BR, não.
// ⛔ DECIDIDO E ENCERRADO (12/09): eu oferecí mover pro BR pro gag pegar o jogo
// rápido, e o Diego cortou na hora — *"Como assim Bolt no baralho brasileiro
// cara.. Oq vc tá falando?? Ele é do mundo"*. Ele é do MUNDO e fica aqui.
// NÃO propor de novo.
// 🎲 FAIXA MAIS LARGA DO JOGO, de propósito: o nível é sorteado entre lo e hi a
// cada jogo, então ele tem dia de voar e dia de se perder em campo. É a piada da
// carta, e o fame 1 segura o preço (a CPU não paga caro por ele).
const L28_WORLD_ATA: C[] = [
  { name: 'Usain Bolt', club: 'Central Coast Mariners', year: 2018, fame: 1, lo: 49, hi: 65, folk: true, bio: 'O homem mais rápido do mundo tentou a sorte no futebol: treinou num clube australiano e fez dois gols num amistoso de pré-temporada, mas nunca chegou a assinar contrato profissional.' },
]

// ─── L29 · auges FORA da Europa e do Brasil (12/09) ──────────────────────────
const L29_WORLD_ATA: C[] = [
  { name: 'Ali Daei', club: 'Persepolis', year: 2006, fame: 3, lo: 74, hi: 83, bio: 'Iraniano que foi o maior artilheiro de seleções da história por quase 20 anos, até Cristiano Ronaldo passar.' },
  { name: 'Jared Borgetti', club: 'Santos Laguna', year: 2003, fame: 3, lo: 73, hi: 82, bio: 'Mexicano de cabeceio raro, artilheiro histórico da seleção do México e autor de um gol antológico contra a Itália na Copa de 2002.' },
  { name: 'Wu Lei', club: 'Shanghai SIPG', year: 2018, fame: 3, lo: 67, hi: 77, bio: 'O maior nome do futebol chinês moderno: 27 gols na temporada do título do Shanghai, recorde para um jogador chinês.' },
]
// ─── L32 · FAMOSOS QUE FALTAVAM NO MUNDO (21/09) ─────────────────────────────
// Ordem do Diego, depois de eu listar quem não estava em baralho NENHUM: *"acho
// que tem poucas cartas no baralho mundo… precisa de bem mais. Só que tem que ser
// famoso, sendo ruim ou bom tanto faz, e qualquer posição"*. Ele escolheu estes 14
// na mão e mandou: *"add esse com categoria, nível, ano e clube auge"*.
//
// ⚠️ TODOS FORAM CRUZADOS COM OS TRÊS BARALHOS antes de entrar (por nome E por
// sobrenome). A checagem por sobrenome pegou 5 armadilhas que a de nome inteiro
// deixou passar — Elías Figueroa, Asprilla, Tevez, Guerrero e Freddy Rincón JÁ
// existem, com a carta brasileira deles (Inter 76, Palmeiras, Corinthians…), e
// por isso ficaram FORA. Quem for adicionar mais: confira pelo sobrenome também.
//
// 📏 NÍVEL CALIBRADO pelas cartas que já existem, pra não inflar o baralho:
//    lenda ≈ 86-92/92-96 · craque ≈ 81-87/88-92 · bom ≈ 74-79/84-87.
//    Referências usadas: Godín f4 84-90 · Riquelme f4 84-90 · Yaya f4 85-91 ·
//    Mahrez f4 83-89 · Édouard Mendy f3 78-86 · Lauren/Nagatomo f3 74-84.
// 🃏 `folk` entra em quem é lembrado pela HISTÓRIA e não só pelo futebol (é a
//    régua que Okocha, Madjer e o Usain Bolt já usam).
const L32_WORLD_GOL: C[] = [
]
const L32_WORLD_LAT: C[] = [
]
const L32_WORLD_ZAG: C[] = [
  // 🇨🇲 L33 (22/09) · o Diego sabia quem era e queria o clube do auge. Pesquisado:
  //    Yaya Banana, de Maroua, zagueiro. Carreira em ES Tunis (2009-12), Sochaux na
  //    França, Platanias na Grécia e OLYMPIACOS (2017-19) — o maior clube por onde
  //    passou, e é esse o auge da carta. Depois Jordânia, Índia e França amadora.
]
const L32_WORLD_MEI: C[] = [
  { name: 'Ariel Ortega', club: 'River Plate', year: 1997, fame: 4, lo: 79, hi: 86, folk: true, bio: 'El Burrito. Argentino de drible curto e desequilíbrio puro, ídolo máximo do River — e tão explosivo fora de campo quanto dentro.' },
  { name: 'Gallardo', club: 'River Plate', year: 1997, fame: 4, lo: 79, hi: 86, bio: 'Meia argentino de passe milimétrico, a Muñeca do River dos anos 90 — depois virou o treinador mais vitorioso da história do clube.' },
  { name: 'Lakhdar Belloumi', club: 'GCR Mascara', year: 1982, fame: 3, lo: 74, hi: 82, folk: true, bio: 'Melhor jogador africano de 1981 e autor do gol que completou a maior zebra da história das Copas: Argélia 2 × 1 Alemanha Ocidental, em 1982.' },
]
const L32_WORLD_ATA: C[] = [
  { name: 'Martín Palermo', club: 'Boca Juniors', year: 2000, fame: 4, lo: 78, hi: 86, folk: true, bio: 'O Louco. Maior artilheiro da história do Boca e campeão do mundo em 2000 — e também o homem que perdeu três pênaltis num único jogo da Copa América.' },
]
// 🧱 LOTE 35 (26/09) — parte MUNDO (Boca, River e Cruz Azul: clubes de FORA do Brasil e da Europa). Ver o comentário do LOTE 35 acima do CATALOG_EU.
const L35_WORLD_GOL: C[] = [
  { name: "Jesús Corona", club: "Cruz Azul", year: 2014, fame: 3, lo: 67, hi: 76, bio: "\"Chuy\" — goleiro-símbolo do Cruz Azul e da seleção mexicana." },
]
const L35_WORLD_ZAG: C[] = [
  { name: "Walter Samuel", club: "Boca Juniors", year: 2000, fame: 3, lo: 74, hi: 82, promessa: true, bio: "\"The Wall\" começou no Boca: campeão da Libertadores e do Mundial de 2000 antes de ir pra Roma." },
  { name: "Rolando Schiavi", club: "Boca Juniors", year: 2004, fame: 3, lo: 66, hi: 77, bio: "Zagueirão raçudo e artilheiro de bola parada do Boca campeão da Libertadores de 2003." },
  { name: "Daniel Passarella", club: "River Plate", year: 1978, fame: 5, lo: 89, hi: 95, bio: "\"El Kaiser\" — capitão do River e da Argentina campeã do mundo em 1978, zagueiro que fazia gol como centroavante." },
  { name: "Oscar Ruggeri", club: "River Plate", year: 1986, fame: 4, lo: 79, hi: 86, bio: "\"El Cabezón\" — zagueiro campeão do mundo em 86 e da Libertadores com o River no mesmo ano." },
  { name: "Martín Demichelis", club: "River Plate", year: 2003, fame: 3, lo: 71, hi: 80, promessa: true, bio: "Zagueiro revelado pelo River que depois virou peça do Bayern e do Manchester City." },
]
const L35_WORLD_MEI: C[] = [
  { name: "Fernando Gago", club: "Boca Juniors", year: 2006, fame: 3, lo: 75, hi: 84, promessa: true, bio: "\"Pintita\" — volante elegante do Boca que saiu direto pro Real Madrid." },
  { name: "Sebastián Battaglia", club: "Boca Juniors", year: 2007, fame: 3, lo: 69, hi: 78, bio: "O jogador com mais títulos da história do Boca — volante de marcação e símbolo do clube." },
  { name: "Mohamed Aboutrika", club: "Al Ahly", year: 2006, fame: 4, lo: 77, hi: 84, bio: "O maior ídolo da história do Egito — meia do Al Ahly pentacampeão da Liga dos Campeões da África." },
]
const L35_WORLD_ATA: C[] = [
  { name: "Tevez", club: "Boca Juniors", year: 2003, fame: 4, lo: 79, hi: 85, bio: "\"El Apache\" em casa: campeão da Libertadores e do Mundial de 2003 com o Boca antes de vir pro Corinthians." },
  { name: "Guillermo Barros Schelotto", club: "Boca Juniors", year: 2000, fame: 4, lo: 79, hi: 86, bio: "Ponta ídolo do Boca, parceiro de Palermo nas Libertadores de 2000, 2001 e 2003." },
  { name: "Diego Maradona", club: "Boca Juniors", year: 1981, fame: 5, lo: 92, hi: 97, bio: "O Maradona do Boca antes da Europa: campeão argentino de 1981 com o clube do coração, antes de ir pro Barcelona." },
  { name: "Hernán Crespo", club: "River Plate", year: 1996, fame: 3, lo: 76, hi: 85, promessa: true, bio: "\"Valdanito\" — campeão da Libertadores de 1996 com o River, fez os dois gols da final." },
  { name: "Marcelo Salas", club: "River Plate", year: 1997, fame: 4, lo: 77, hi: 84, bio: "\"El Matador\" — ídolo chileno no River campeão argentino antes de ir pra Lazio." },
]
// ─── 🧱 LOTE 37 (29/09): parte MUNDO — fecha o ataque do América do México ─
const L37_WORLD_ATA: C[] = [
  { name: "Oribe Peralta", club: "América do México", year: 2014, fame: 3, lo: 70, hi: 78, bio: "Centroavante do ouro olímpico do México em 2012 e ídolo do América." },
]

// ─── 🌍 LOTE 38 (29/09): clubes do MUNDO pro Leilão de Clubes — só FAMOSO ─────
// Diego: *"time do Japão, time da Arábia… mais times pelo mundo… se não for jogador
// conhecido, nem me manda"*. Cada grupo fecha um pacote (4 atacantes / 4 meias / 2
// goleiros). Categoria = a do jogador NAQUELE clube e ano, aprovada por ele ("Ok pode
// fazer dessa forma"): Neymar no Al-Hilal é BOM JOGADOR (7 jogos e lesão); Zico no
// Kashima é LENDA (o "deus" do clube, tem estátua). Quem já tem carta na Europa/Brasil
// entra aqui porque é OUTRO baralho.
const L38_WORLD_GOL: C[] = [
  { name: "Yassine Bounou", club: "Al-Hilal", year: 2024, fame: 4, lo: 78, hi: 85, bio: "O Bono, herói do Marrocos semifinalista da Copa de 2022, virou o paredão do Al-Hilal campeão saudita." },
]
const L38_WORLD_MEI: C[] = [
  { name: "David Beckham", club: "LA Galaxy", year: 2011, fame: 4, lo: 78, hi: 84, bio: "O Beckham que levou o futebol pra Hollywood — bicampeão da MLS com o Galaxy." },
  { name: "Steven Gerrard", club: "LA Galaxy", year: 2015, fame: 3, lo: 70, hi: 78, bio: "O capitão do Liverpool foi fechar a carreira no sol de Los Angeles." },
  { name: "Jonathan dos Santos", club: "LA Galaxy", year: 2019, fame: 3, lo: 68, hi: 76, bio: "Volante mexicano da seleção, cria do Barcelona, que virou peça fixa do Galaxy." },
  { name: "Andrés Iniesta", club: "Vissel Kobe", year: 2019, fame: 4, lo: 77, hi: 83, bio: "O gênio do Barça ensinou futebol no Japão e deu ao Vissel Kobe a Copa do Imperador de 2019." },
  { name: "Zico", club: "Kashima Antlers", year: 1993, fame: 5, lo: 87, hi: 93, bio: "O 'deus' do Kashima: ajudou a fundar o futebol profissional japonês e ganhou até estátua na porta do estádio." },
  { name: "Leonardo", club: "Kashima Antlers", year: 1995, fame: 4, lo: 78, hi: 84, bio: "Campeão do mundo em 94, foi reinar no Japão e ganhou a J-League com o Kashima antes da Europa." },
  { name: "Bismarck", club: "Kashima Antlers", year: 1997, fame: 3, lo: 73, hi: 81, bio: "O meia do Vasco que virou ídolo no Japão, campeão da J-League com o Kashima." },
  { name: "Mitsuo Ogasawara", club: "Kashima Antlers", year: 2009, fame: 4, lo: 77, hi: 84, bio: "Maestro japonês e capitão do Kashima tricampeão da J-League de 2007 a 2009." },
]
const L38_WORLD_ATA: C[] = [
  { name: "Sadio Mané", club: "Al-Nassr", year: 2024, fame: 4, lo: 77, hi: 84, bio: "O senegalês do Liverpool campeão da Champions virou parceiro de ataque do Cristiano no Al-Nassr." },
  { name: "Anderson Talisca", club: "Al-Nassr", year: 2023, fame: 3, lo: 73, hi: 81, bio: "O canhotinha baiano da bomba de fora da área, artilheiro do Al-Nassr ao lado do Cristiano." },
  { name: "Neymar", club: "Al-Hilal", year: 2024, fame: 3, lo: 68, hi: 77, bio: "A transferência que parou o mundo — mas a lesão no joelho deixou o Neymar só 7 jogos em campo pelo Al-Hilal." },
  { name: "Aleksandar Mitrović", club: "Al-Hilal", year: 2024, fame: 4, lo: 77, hi: 84, bio: "O sérvio foi artilheiro do Al-Hilal campeão saudita invicto em 2024." },
  { name: "Malcom", club: "Al-Hilal", year: 2024, fame: 3, lo: 73, hi: 81, bio: "Ponta brasileiro canhoto, ex-Barcelona e Zenit, que virou goleador no Al-Hilal." },
  { name: "Karim Benzema", club: "Al-Ittihad", year: 2025, fame: 4, lo: 77, hi: 84, bio: "O Bola de Ouro de 2022 levou o Al-Ittihad ao título saudita de 2025, fazendo gol atrás de gol." },
  { name: "Moussa Diaby", club: "Al-Ittihad", year: 2025, fame: 3, lo: 70, hi: 78, bio: "Ponta francês veloz, ex-Leverkusen e Aston Villa, campeão saudita com o Al-Ittihad." },
  { name: "Steven Bergwijn", club: "Al-Ittihad", year: 2025, fame: 3, lo: 69, hi: 78, bio: "Atacante holandês ex-Ajax e Tottenham, campeão saudita com o Al-Ittihad." },
  { name: "Romarinho", club: "Al-Ittihad", year: 2023, fame: 3, lo: 69, hi: 78, bio: "O Romarinho do gol no Boca, em 2012, virou ídolo no Al-Ittihad campeão saudita de 2023." },
  { name: "Roberto Firmino", club: "Al-Ahli", year: 2024, fame: 3, lo: 73, hi: 81, bio: "O Bobby do Liverpool foi capitão do Al-Ahli campeão da Champions da Ásia de 2025." },
  { name: "Riyad Mahrez", club: "Al-Ahli", year: 2025, fame: 4, lo: 77, hi: 84, bio: "O argelino canhoto do Leicester e do City levou o Al-Ahli ao título da Champions da Ásia." },
  { name: "Ivan Toney", club: "Al-Ahli", year: 2025, fame: 3, lo: 73, hi: 81, bio: "Centroavante inglês do pênalti sem olhar pro goleiro, campeão asiático com o Al-Ahli." },
  { name: "Allan Saint-Maximin", club: "Al-Ahli", year: 2023, fame: 3, lo: 69, hi: 78, bio: "O ponta da faixa na cabeça e do drible maluco do Newcastle, agora no Al-Ahli." },
  { name: "Luis Suárez", club: "Inter Miami", year: 2024, fame: 4, lo: 77, hi: 84, bio: "O Pistoleiro reencontrou o Messi e bateu o recorde de gols de uma temporada do Inter Miami." },
  { name: "Gonzalo Higuaín", club: "Inter Miami", year: 2021, fame: 3, lo: 70, hi: 78, bio: "O Pipita fechou a carreira no Inter Miami, antes da chegada do Messi." },
  { name: "Josef Martínez", club: "Inter Miami", year: 2023, fame: 3, lo: 68, hi: 76, bio: "O venezuelano que já tinha sido o melhor da MLS pelo Atlanta, agora no Inter Miami." },
  { name: "Zlatan Ibrahimović", club: "LA Galaxy", year: 2019, fame: 4, lo: 76, hi: 83, bio: "Chegou dizendo que era 'o leão entre humanos' — e fez 53 gols em duas temporadas pelo Galaxy." },
  { name: "Robbie Keane", club: "LA Galaxy", year: 2014, fame: 4, lo: 77, hi: 84, bio: "Melhor jogador da MLS em 2014 e tricampeão com o Galaxy — a cambalhota virou marca em Los Angeles." },
  { name: "Chicharito", club: "LA Galaxy", year: 2021, fame: 3, lo: 70, hi: 78, bio: "O mexicano matador de área, ex-Man United e Real Madrid, virou o camisa 14 do Galaxy." },
  { name: "Sebastian Giovinco", club: "Toronto", year: 2015, fame: 4, lo: 77, hi: 84, bio: "A 'Formiga Atômica' italiana foi o melhor da MLS em 2015 e campeão com o Toronto em 2017." },
  { name: "Jermain Defoe", club: "Toronto", year: 2014, fame: 3, lo: 70, hi: 78, bio: "O baixinho matador do Tottenham atravessou o oceano pra fazer gol no Canadá." },
  { name: "Lorenzo Insigne", club: "Toronto", year: 2023, fame: 3, lo: 70, hi: 78, bio: "O 'Magnífico' de Nápoles trocou a Itália pelo Toronto com o maior salário da MLS." },
  { name: "Jozy Altidore", club: "Toronto", year: 2017, fame: 3, lo: 67, hi: 76, bio: "Centroavante da seleção dos EUA, campeão da MLS de 2017 com o Toronto." },
  { name: "David Villa", club: "Vissel Kobe", year: 2019, fame: 3, lo: 70, hi: 78, bio: "O maior artilheiro da história da Espanha fechou a carreira no Japão, ao lado do Iniesta." },
  { name: "Lukas Podolski", club: "Vissel Kobe", year: 2018, fame: 3, lo: 70, hi: 78, bio: "O canhotaço campeão do mundo com a Alemanha em 2014 virou capitão do Vissel Kobe." },
  { name: "Bojan Krkić", club: "Vissel Kobe", year: 2021, fame: 3, lo: 67, hi: 76, bio: "O menino-prodígio do Barcelona de Guardiola foi jogar com o Iniesta de novo, agora no Japão." },
  { name: "Yoshinori Muto", club: "Vissel Kobe", year: 2023, fame: 3, lo: 67, hi: 76, bio: "Atacante japonês ex-Newcastle, campeão da J-League com o Vissel Kobe em 2023." },
  { name: "Elkeson", club: "Guangzhou", year: 2014, fame: 4, lo: 77, hi: 84, bio: "O ex-Botafogo foi artilheiro da China e campeão da Champions da Ásia com o Guangzhou." },
  { name: "Ricardo Goulart", club: "Guangzhou", year: 2015, fame: 4, lo: 77, hi: 84, bio: "O ex-Cruzeiro foi o melhor jogador da liga chinesa e campeão da Ásia em 2015." },
  { name: "Robinho", club: "Guangzhou", year: 2015, fame: 3, lo: 69, hi: 78, bio: "Pedaladas na China: Robinho foi campeão chinês com o Guangzhou de Felipão." },
  { name: "Alan Carvalho", club: "Guangzhou", year: 2019, fame: 3, lo: 67, hi: 76, bio: "Atacante brasileiro naturalizado chinês, um dos estrangeiros mais marcantes do Guangzhou." },
]

// ─── 🗽 LOTE 39 (29/09): ATAQUE DO NEW YORK COSMOS — Diego: *"Pelé no Cosmos… quero que
// complete… Pelé será lenda também"*. 4 atacantes = o pacote "Ataque do Cosmos".
const L39_WORLD_ATA: C[] = [
  { name: "Pelé", club: "New York Cosmos", year: 1977, fame: 5, lo: 87, hi: 93, bio: "O Rei parou os Estados Unidos: melhor jogador da liga em 1976 e campeão com o Cosmos no jogo de despedida, em 1977." },
  { name: "Giorgio Chinaglia", club: "New York Cosmos", year: 1978, fame: 4, lo: 77, hi: 84, bio: "O italiano da Lazio virou o maior artilheiro da história da liga americana com a camisa do Cosmos." },
  { name: "Raúl", club: "New York Cosmos", year: 2015, fame: 3, lo: 69, hi: 78, bio: "O ídolo do Real Madrid fechou a carreira no Cosmos — e se despediu campeão da liga americana em 2015." },
  { name: "Dennis Tueart", club: "New York Cosmos", year: 1978, fame: 3, lo: 70, hi: 78, bio: "Ídolo do Manchester City e da seleção inglesa, foi campeão com o Cosmos em 1978." },
  // 🔁 29/09 (Diego: "passe o Michael do Flamengo pro Al-Hilal e coloque como se fosse nova") — mesma força da carta do Flamengo
  { name: "Michael", club: "Al-Hilal", year: 2022, fame: 3, lo: 65, hi: 77, bio: "Trocou o Flamengo pelo Al-Hilal e foi campeão saudita logo na chegada, com a mesma velocidade e o drible que ninguém entendia." },
]


// ─── 🌎 LOTE 40 (Mundo) — 01/10: os clubes da carreira internacional que não fechavam um 11 ───
// Diego: "famosos, sendo ruim, muito ruim, bom ou muito bom, mas conhecido do público". Convocação
// internacional = só os jogadores do clube no baralho, então cada clube precisa fechar 1 GOL · 2 LAT ·
// 2 ZAG · 3 MEI · 3 ATA. Nenhum nome repete jogador que já existe neste baralho (conferido em 01/10).
const L40_WORLD_GOL: C[] = [
  { name: "Oscar Ustari", club: "Independiente", year: 2005, fame: 3, lo: 71, hi: 80, bio: "Goleiro revelado no Independiente, campeão mundial sub-20 e ouro olímpico em 2008 pela Argentina." },
  { name: "Ladislao Mazurkiewicz", club: "Peñarol", year: 1966, fame: 4, lo: 82, hi: 88, bio: "O maior goleiro uruguaio da história, bicampeão da Libertadores e do Mundial com o Peñarol." },
  { name: "Jorge Seré", club: "Nacional-URU", year: 1988, fame: 3, lo: 71, hi: 80, bio: "Goleiro do Nacional campeão da Libertadores e do Mundial de 1988." },
  { name: "Mariano Andújar", club: "Estudiantes", year: 2009, fame: 3, lo: 71, hi: 80, bio: "Goleiro do Estudiantes campeão da Libertadores de 2009." },
  { name: "Agustín Cejas", club: "Racing", year: 1967, fame: 3, lo: 71, hi: 80, bio: "Goleiro do Racing campeão da Libertadores e do Mundial de 1967." },
  { name: "Ever Almeida", club: "Olimpia", year: 1979, fame: 4, lo: 82, hi: 88, bio: "Goleiro do Olimpia campeão da Libertadores e do Mundial de 1979." },
  { name: "Claudio Bravo", club: "Colo-Colo", year: 2005, fame: 3, lo: 71, hi: 80, bio: "O goleiro campeão da Copa América com o Chile começou no Colo-Colo." },
  { name: "Sebastián Torrico", club: "San Lorenzo", year: 2014, fame: 3, lo: 71, hi: 80, bio: "Goleiro do San Lorenzo campeão da Libertadores de 2014." },
  { name: "Norberto Scoponi", club: "Newell's Old Boys", year: 1988, fame: 3, lo: 71, hi: 80, bio: "Goleiro do Newell's campeão argentino de 1988 e vice da Libertadores em 1988 e 1992." },
  { name: "Jorge Broun", club: "Rosario Central", year: 2023, fame: 3, lo: 64, hi: 76, bio: "O Fatura, goleiro do Rosario Central campeão da Copa da Liga de 2023." },
  { name: "Enrique Vidallé", club: "Argentinos Juniors", year: 1985, fame: 3, lo: 64, hi: 76, bio: "Goleiro do Argentinos Juniors campeão da Libertadores de 1985." },
  { name: "Diego Barreto", club: "Cerro Porteño", year: 2008, fame: 3, lo: 64, hi: 76, bio: "Goleiro do Cerro Porteño e da seleção paraguaia na Copa de 2010." },
  { name: "Julio César Falcioni", club: "América de Cali", year: 1986, fame: 3, lo: 71, hi: 80, bio: "Goleiro argentino do América de Cali tricampeão vice da Libertadores nos anos 80." },
  { name: "Sergio Vargas", club: "U. de Chile", year: 1994, fame: 3, lo: 71, hi: 80, bio: "Superman, goleiro ídolo da Universidad de Chile bicampeã nos anos 90." },
  { name: "Martín Silva", club: "Libertad", year: 2020, fame: 3, lo: 71, hi: 80, bio: "O goleiro uruguaio ídolo do Vasco virou campeão paraguaio pelo Libertad." },
  { name: "Esteban Dreer", club: "Emelec", year: 2014, fame: 3, lo: 64, hi: 76, bio: "Goleiro argentino naturalizado equatoriano, ídolo do Emelec tricampeão." },
  { name: "Wuilker Faríñez", club: "Millonarios", year: 2018, fame: 3, lo: 64, hi: 76, bio: "Goleiro venezuelano do Millonarios, revelação da Copa América de 2019." },
  { name: "Óscar Ibáñez", club: "Universitario", year: 2000, fame: 3, lo: 71, hi: 80, bio: "Goleiro argentino naturalizado peruano, tricampeão com o Universitario." },
]
const L40_WORLD_LAT: C[] = [
  { name: "Hernán Díaz", club: "River Plate", year: 1996, fame: 3, lo: 73, hi: 82, bio: "Lateral-direito do River tricampeão argentino e campeão da Libertadores de 1996." },
  { name: "Gonzalo Montiel", club: "River Plate", year: 2018, fame: 3, lo: 73, hi: 82, bio: "Lateral do River campeão da Libertadores de 2018 em Madri; depois bateu o pênalti do título mundial da Argentina." },
  { name: "Néstor Clausen", club: "Independiente", year: 1984, fame: 3, lo: 73, hi: 82, bio: "Lateral do Independiente campeão da Libertadores e do Mundial de 1984." },
  { name: "Carlos Enrique", club: "Independiente", year: 1984, fame: 3, lo: 65, hi: 77, bio: "Lateral-esquerdo do Independiente campeão do mundo em 1984 contra o Liverpool." },
  { name: "Darío Rodríguez", club: "Peñarol", year: 2005, fame: 3, lo: 65, hi: 77, bio: "Lateral-esquerdo de chute forte, titular do Uruguai na Copa de 2002 e ídolo no Peñarol." },
  { name: "Gustavo Varela", club: "Peñarol", year: 2000, fame: 3, lo: 65, hi: 77, bio: "Lateral do Peñarol pentacampeão uruguaio na virada do século." },
  { name: "Darío Pereyra", club: "Nacional-URU", year: 1971, fame: 3, lo: 73, hi: 82, bio: "Lateral do Nacional campeão da Libertadores e do Mundial de 1971." },
  { name: "Jorge Fucile", club: "Nacional-URU", year: 2007, fame: 3, lo: 65, hi: 77, bio: "Lateral revelado no Nacional, semifinalista da Copa de 2010 com o Uruguai." },
  { name: "Clemente Rodríguez", club: "Estudiantes", year: 2009, fame: 3, lo: 65, hi: 77, bio: "Lateral-esquerdo do Estudiantes campeão da Libertadores de 2009, ex-Boca e Spartak." },
  { name: "Marcos Angeleri", club: "Estudiantes", year: 2007, fame: 3, lo: 65, hi: 77, bio: "Lateral do Estudiantes campeão argentino de 2006." },
  { name: "Iván Pillud", club: "Racing", year: 2015, fame: 3, lo: 65, hi: 77, bio: "Lateral do Racing campeão argentino de 2014." },
  { name: "Gabriel Mercado", club: "Racing", year: 2012, fame: 3, lo: 65, hi: 77, bio: "Lateral do Racing antes de virar titular da Argentina na Copa de 2018." },
  { name: "Raúl Cardozo", club: "Vélez Sarsfield", year: 1994, fame: 3, lo: 65, hi: 77, bio: "Lateral do Vélez campeão da Libertadores e do Mundial de 1994." },
  { name: "Fabián Cubero", club: "Vélez Sarsfield", year: 2010, fame: 3, lo: 73, hi: 82, bio: "Recordista de jogos pelo Vélez, lateral de seis títulos argentinos." },
  { name: "Francisco Arce", club: "Olimpia", year: 1992, fame: 3, lo: 73, hi: 82, bio: "O lateral de faltas certeiras começou no Olimpia antes de Grêmio e Palmeiras." },
  { name: "Ramón Hicks", club: "Olimpia", year: 1990, fame: 3, lo: 65, hi: 77, bio: "Lateral do Olimpia bicampeão da Libertadores em 1990." },
  { name: "Luis Fernando Herrera", club: "Atlético Nacional", year: 1989, fame: 3, lo: 73, hi: 82, bio: "O \"Chonto\", lateral do Atlético Nacional campeão da Libertadores de 1989." },
  { name: "León Villa", club: "Atlético Nacional", year: 1989, fame: 3, lo: 65, hi: 77, bio: "Lateral do Atlético Nacional campeão da Libertadores de 1989." },
  { name: "Lizardo Garrido", club: "Colo-Colo", year: 1991, fame: 3, lo: 65, hi: 77, bio: "Lateral do Colo-Colo campeão da Libertadores de 1991." },
  { name: "Paúl Ambrosi", club: "LDU Quito", year: 2008, fame: 3, lo: 65, hi: 77, bio: "Lateral da LDU campeã da Libertadores de 2008 no Maracanã." },
  { name: "Pablo Zabaleta", club: "San Lorenzo", year: 2004, fame: 3, lo: 73, hi: 82, bio: "O lateral do Manchester City começou no San Lorenzo." },
  { name: "Julio Buffarini", club: "San Lorenzo", year: 2014, fame: 3, lo: 65, hi: 77, bio: "Lateral do San Lorenzo campeão da Libertadores de 2014." },
  { name: "Juan Manuel Llop", club: "Newell's Old Boys", year: 1988, fame: 3, lo: 65, hi: 77, bio: "O Chocho, lateral do Newell's campeão argentino de 1988." },
  { name: "Cristian Ansaldi", club: "Newell's Old Boys", year: 2005, fame: 3, lo: 65, hi: 77, bio: "Lateral revelado no Newell's, depois Rubin Kazan, Zenit e Torino." },
  { name: "Paulo Ferrari", club: "Rosario Central", year: 2000, fame: 3, lo: 65, hi: 77, bio: "Lateral do Rosario Central nos anos 2000, depois River e Boca." },
  { name: "Claudio Úbeda", club: "Rosario Central", year: 1998, fame: 3, lo: 65, hi: 77, bio: "Lateral-esquerdo do Rosario Central, depois Racing e Boca." },
  { name: "Juan Pablo Sorín", club: "Argentinos Juniors", year: 1994, fame: 3, lo: 73, hi: 82, bio: "O lateral de cabelo comprido começou no Argentinos antes de Juventus, Cruzeiro e Barcelona." },
  { name: "Kevin Mac Allister", club: "Argentinos Juniors", year: 2019, fame: 3, lo: 65, hi: 77, bio: "Lateral do Argentinos Juniors, irmão do campeão do mundo Alexis." },
  { name: "Alan Benítez", club: "Cerro Porteño", year: 2017, fame: 1, lo: 57, hi: 73, bio: "Lateral do Cerro Porteño e da seleção paraguaia." },
  { name: "Juan Daniel Cáceres", club: "Cerro Porteño", year: 2001, fame: 3, lo: 65, hi: 77, bio: "Defensor do Cerro Porteño e titular do Paraguai nas Copas de 2002 e 2006." },
  { name: "Luis Capurro", club: "Barcelona SC", year: 1990, fame: 3, lo: 73, hi: 82, bio: "Lateral do Barcelona de Guayaquil vice-campeão da Libertadores de 1990." },
  { name: "Wilmer Cabrera", club: "América de Cali", year: 1990, fame: 3, lo: 65, hi: 77, bio: "Lateral do América de Cali e da Colômbia nas Copas de 90 e 98." },
  { name: "Jersson González", club: "América de Cali", year: 1997, fame: 3, lo: 65, hi: 77, bio: "Lateral do América de Cali campeão colombiano, depois seleção na Copa de 98." },
  { name: "Eugenio Mena", club: "U. de Chile", year: 2011, fame: 3, lo: 65, hi: 77, bio: "Lateral da U de Chile campeã da Sul-Americana de 2011." },
  { name: "Matías Rodríguez", club: "U. de Chile", year: 2012, fame: 3, lo: 65, hi: 77, bio: "Lateral argentino da U de Chile tricampeã e campeã da Sul-Americana." },
  { name: "Jorge Moreira", club: "Libertad", year: 2013, fame: 3, lo: 65, hi: 77, bio: "Lateral do Libertad antes de River e Portland Timbers." },
  { name: "Carlos Bonet", club: "Libertad", year: 2007, fame: 3, lo: 65, hi: 77, bio: "Lateral do Libertad e da seleção paraguaia nas Copas de 2006 e 2010." },
  { name: "Óscar Bagüí", club: "Emelec", year: 2014, fame: 3, lo: 65, hi: 77, bio: "Lateral do Emelec tricampeão equatoriano." },
  { name: "John Narváez", club: "Emelec", year: 2017, fame: 1, lo: 57, hi: 73, bio: "Lateral do Emelec campeão equatoriano de 2017." },
  { name: "Felipe Banguero", club: "Millonarios", year: 2017, fame: 1, lo: 57, hi: 73, bio: "Lateral do Millonarios campeão colombiano de 2017." },
  { name: "Deiver Machado", club: "Millonarios", year: 2016, fame: 3, lo: 65, hi: 77, bio: "Lateral do Millonarios antes de Gent, Toulouse e Lens." },
  { name: "Juan Vargas", club: "Universitario", year: 2005, fame: 3, lo: 73, hi: 82, bio: "O Loco começou no Universitario antes de Catania e Fiorentina." },
]
const L40_WORLD_ZAG: C[] = [
  { name: "Gabriel Milito", club: "Independiente", year: 2003, fame: 4, lo: 79, hi: 86, bio: "Zagueiro revelado no Independiente antes de brilhar no Zaragoza e no Barcelona." },
  { name: "Hugo Villaverde", club: "Independiente", year: 1984, fame: 3, lo: 71, hi: 80, bio: "Capitão e xerife do Independiente campeão da Libertadores de 1984." },
  { name: "Paolo Montero", club: "Peñarol", year: 2005, fame: 4, lo: 77, hi: 84, bio: "O zagueiro mais duro da Juventus voltou pra encerrar a carreira no Peñarol." },
  { name: "Walter Olivera", club: "Peñarol", year: 1980, fame: 3, lo: 71, hi: 80, bio: "Zagueiro do Peñarol campeão da Libertadores e do Mundial de 1982." },
  { name: "Hugo de León", club: "Nacional-URU", year: 1980, fame: 4, lo: 83, hi: 89, bio: "Capitão histórico do Nacional campeão da Libertadores de 1980 e de 1988." },
  { name: "Diego Godín", club: "Nacional-URU", year: 2006, fame: 3, lo: 71, hi: 80, bio: "O zagueiro do Atlético de Madrid começou no Nacional antes de ir pra Europa." },
  { name: "Leandro Desábato", club: "Estudiantes", year: 2009, fame: 3, lo: 71, hi: 80, bio: "Capitão duro do Estudiantes campeão da Libertadores de 2009." },
  { name: "Agustín Alayes", club: "Estudiantes", year: 2009, fame: 3, lo: 64, hi: 76, bio: "Zagueiro do Estudiantes campeão da Libertadores de 2009." },
  { name: "Roberto Perfumo", club: "Racing", year: 1967, fame: 4, lo: 83, hi: 89, bio: "O \"Mariscal\", zagueiro do Racing campeão do mundo em 1967 e ídolo do futebol argentino." },
  { name: "Alfio Basile", club: "Racing", year: 1967, fame: 3, lo: 71, hi: 80, bio: "Antes de técnico da Argentina, foi zagueiro do Racing campeão da Libertadores e do Mundial de 1967." },
  { name: "Mauricio Pellegrino", club: "Vélez Sarsfield", year: 1994, fame: 3, lo: 71, hi: 80, bio: "Zagueiro do Vélez campeão do mundo em 1994, depois Barcelona e Valencia." },
  { name: "Julio César Cáceres", club: "Olimpia", year: 2000, fame: 3, lo: 71, hi: 80, bio: "Zagueiro revelado no Olimpia, depois River, Boca e Atlético-MG." },
  { name: "Luis Monzón", club: "Olimpia", year: 1990, fame: 3, lo: 64, hi: 76, bio: "Zagueiro do Olimpia campeão da Libertadores de 1990." },
  { name: "Luis Carlos Perea", club: "Atlético Nacional", year: 1989, fame: 3, lo: 71, hi: 80, bio: "Zagueiro do Atlético Nacional campeão da Libertadores e da Colômbia na Copa de 90." },
  { name: "Javier Margas", club: "Colo-Colo", year: 1991, fame: 3, lo: 71, hi: 80, bio: "Zagueiro do Colo-Colo campeão da Libertadores de 1991, depois West Ham." },
  { name: "Miguel Ramírez", club: "Colo-Colo", year: 1991, fame: 3, lo: 64, hi: 76, bio: "Zagueiro do Colo-Colo campeão da Libertadores de 1991." },
  { name: "Norberto Araujo", club: "LDU Quito", year: 2008, fame: 3, lo: 71, hi: 80, bio: "Zagueiro argentino naturalizado equatoriano, capitão da LDU campeã da Libertadores de 2008." },
  { name: "Diego Calderón", club: "LDU Quito", year: 2008, fame: 3, lo: 64, hi: 76, bio: "Zagueiro da LDU campeã da Libertadores de 2008." },
  { name: "Santiago Gentiletti", club: "San Lorenzo", year: 2014, fame: 3, lo: 64, hi: 76, bio: "Zagueiro do San Lorenzo campeão da Libertadores de 2014." },
  { name: "Roberto Sensini", club: "Newell's Old Boys", year: 1988, fame: 3, lo: 71, hi: 80, bio: "Zagueiro do Newell's campeão de 1988 antes de Udinese, Parma e Lazio." },
  { name: "Mauricio Pochettino", club: "Newell's Old Boys", year: 1991, fame: 3, lo: 71, hi: 80, bio: "Antes de técnico de Tottenham e PSG, foi zagueiro do Newell's campeão de 1991." },
  { name: "Javier Pinola", club: "Rosario Central", year: 2017, fame: 3, lo: 71, hi: 80, bio: "Zagueiro canhoto do Rosario Central antes de ser campeão da Libertadores com o River." },
  { name: "Horacio Carbonari", club: "Rosario Central", year: 1993, fame: 3, lo: 71, hi: 80, bio: "O \"Bazuca\", zagueiro de chute potente do Rosario Central, depois Derby County." },
  { name: "Fernando Cáceres", club: "Argentinos Juniors", year: 1991, fame: 3, lo: 71, hi: 80, bio: "Zagueiro do Argentinos Juniors, depois Zaragoza, Boca e Valencia." },
  { name: "Juan José Serrizuela", club: "Argentinos Juniors", year: 1990, fame: 3, lo: 64, hi: 76, bio: "Zagueiro do Argentinos Juniors, depois River e seleção argentina na Copa de 90." },
  { name: "Carlos Gamarra", club: "Cerro Porteño", year: 1991, fame: 4, lo: 79, hi: 86, bio: "O zagueiro mais limpo da América começou no Cerro Porteño antes de Inter, Corinthians e Palmeiras." },
  { name: "Marcos Cáceres", club: "Cerro Porteño", year: 2015, fame: 3, lo: 64, hi: 76, bio: "Zagueiro do Cerro Porteño e da seleção paraguaia nos anos 2010." },
  { name: "Darío Aimar", club: "Barcelona SC", year: 2018, fame: 3, lo: 64, hi: 76, bio: "Zagueiro do Barcelona SC e da seleção equatoriana." },
  { name: "Christian Cruz", club: "Barcelona SC", year: 2017, fame: 3, lo: 64, hi: 76, bio: "Zagueiro do Barcelona SC e da seleção equatoriana." },
  { name: "Pedro Sarmiento", club: "América de Cali", year: 1985, fame: 3, lo: 64, hi: 76, bio: "Zagueiro do América de Cali pentacampeão colombiano nos anos 80." },
  { name: "Jorge Bermúdez", club: "América de Cali", year: 1993, fame: 3, lo: 71, hi: 80, bio: "O Patrón começou no América de Cali antes de virar capitão do Boca de Bianchi." },
  { name: "José Rojas", club: "U. de Chile", year: 2011, fame: 3, lo: 64, hi: 76, bio: "O Pepe, capitão da U de Chile campeã da Sul-Americana de 2011." },
  { name: "Igor Lichnovsky", club: "U. de Chile", year: 2011, fame: 3, lo: 64, hi: 76, bio: "Zagueiro revelado na U de Chile, depois Porto, Cruz Azul e Tigres." },
  { name: "Gustavo Gómez", club: "Libertad", year: 2012, fame: 3, lo: 71, hi: 80, bio: "O capitão do Palmeiras bicampeão da Libertadores começou no Libertad." },
  { name: "Juan Patiño", club: "Libertad", year: 2019, fame: 1, lo: 58, hi: 74, bio: "Zagueiro do Libertad e da seleção paraguaia." },
  { name: "Gabriel Achilier", club: "Emelec", year: 2014, fame: 3, lo: 64, hi: 76, bio: "Zagueiro do Emelec e da seleção equatoriana na Copa de 2014." },
  { name: "Marlon Mejía", club: "Emelec", year: 2016, fame: 1, lo: 58, hi: 74, bio: "Zagueiro do Emelec campeão equatoriano." },
  { name: "Andrés Cadavid", club: "Millonarios", year: 2017, fame: 3, lo: 64, hi: 76, bio: "Capitão do Millonarios campeão colombiano de 2017." },
  { name: "Pedro Franco", club: "Millonarios", year: 2012, fame: 3, lo: 64, hi: 76, bio: "Zagueiro do Millonarios campeão colombiano de 2012, depois Beşiktaş." },
  { name: "Carlos Galván", club: "Universitario", year: 2000, fame: 3, lo: 64, hi: 76, bio: "Zagueiro argentino, capitão do Universitario tricampeão peruano." },
]
const L40_WORLD_MEI: C[] = [
  { name: "Esteban Cambiasso", club: "Independiente", year: 1998, fame: 3, lo: 71, hi: 80, bio: "Volante que se firmou no Independiente antes de virar peça da Inter e do Real Madrid." },
  { name: "Federico Insúa", club: "Independiente", year: 2003, fame: 3, lo: 71, hi: 80, bio: "O meia \"Pocho\", camisa 10 do Independiente nos anos 2000." },
  { name: "Pedro Rocha", club: "Peñarol", year: 1965, fame: 5, lo: 92, hi: 97, bio: "O \"Verdugo\", maestro do Peñarol bicampeão mundial nos anos 60." },
  { name: "Pablo Bengoechea", club: "Peñarol", year: 1997, fame: 4, lo: 82, hi: 88, bio: "O \"Profesor\", meia de faltas perfeitas e pentacampeão uruguaio pelo Peñarol." },
  { name: "Álvaro Recoba", club: "Nacional-URU", year: 2010, fame: 4, lo: 77, hi: 84, bio: "O \"Chino\" voltou da Inter pra ser campeão uruguaio pelo Nacional." },
  { name: "Nicolás Lodeiro", club: "Nacional-URU", year: 2009, fame: 3, lo: 71, hi: 80, bio: "Meia do Nacional campeão uruguaio antes de rodar por Ajax, Botafogo e Boca." },
  { name: "Luis Cubilla", club: "Nacional-URU", year: 1962, fame: 4, lo: 82, hi: 88, bio: "Ponta do Nacional e do Peñarol, campeão da Libertadores dos dois lados do Uruguai." },
  { name: "Juan Sebastián Verón", club: "Estudiantes", year: 2009, fame: 4, lo: 82, hi: 88, bio: "A Bruxinha voltou da Europa pra levar o Estudiantes à Libertadores de 2009." },
  { name: "Carlos Bilardo", club: "Estudiantes", year: 1968, fame: 4, lo: 82, hi: 88, bio: "Antes de técnico campeão do mundo, foi o volante do Estudiantes tricampeão da Libertadores." },
  { name: "Enzo Pérez", club: "Estudiantes", year: 2009, fame: 3, lo: 71, hi: 80, bio: "Meia do Estudiantes campeão da Libertadores de 2009, depois Benfica e River." },
  { name: "Rubén Paz", club: "Racing", year: 1988, fame: 4, lo: 82, hi: 88, bio: "O uruguaio foi eleito melhor jogador da América do Sul em 1988 jogando pelo Racing." },
  { name: "Diego Simeone", club: "Racing", year: 2005, fame: 3, lo: 71, hi: 80, bio: "O Cholo encerrou a carreira de jogador no Racing e virou técnico ali mesmo." },
  { name: "Maxi Moralez", club: "Racing", year: 2008, fame: 3, lo: 64, hi: 76, bio: "O \"Frasquito\", meia baixinho e habilidoso revelado no Racing." },
  { name: "Christian Bassedas", club: "Vélez Sarsfield", year: 1994, fame: 3, lo: 71, hi: 80, bio: "Volante do Vélez campeão da Libertadores e do Mundial de 1994." },
  { name: "Marcelo Gómez", club: "Vélez Sarsfield", year: 1994, fame: 3, lo: 64, hi: 76, bio: "Meia do Vélez campeão do mundo em 1994 contra o Milan." },
  { name: "Nicolás Domínguez", club: "Vélez Sarsfield", year: 2018, fame: 3, lo: 64, hi: 76, bio: "Volante revelado no Vélez, depois Bologna e Nottingham Forest." },
  { name: "Adriano Samaniego", club: "Olimpia", year: 1990, fame: 3, lo: 71, hi: 80, bio: "Meia do Olimpia campeão da Libertadores de 1990." },
  { name: "Jorge Guasch", club: "Olimpia", year: 1990, fame: 3, lo: 71, hi: 80, bio: "Capitão do Olimpia campeão da Libertadores de 1990." },
  { name: "Richard Ortiz", club: "Olimpia", year: 2015, fame: 3, lo: 64, hi: 76, bio: "Volante do Olimpia e da seleção paraguaia nos anos 2010." },
  { name: "Alexis García", club: "Atlético Nacional", year: 1989, fame: 3, lo: 71, hi: 80, bio: "Meia do Atlético Nacional campeão da Libertadores de 1989." },
  { name: "Macnelly Torres", club: "Atlético Nacional", year: 2016, fame: 3, lo: 71, hi: 80, bio: "Camisa 10 do Atlético Nacional campeão da Libertadores de 2016." },
  { name: "Jaime Pizarro", club: "Colo-Colo", year: 1991, fame: 3, lo: 71, hi: 80, bio: "Capitão do Colo-Colo campeão da Libertadores de 1991." },
  { name: "Matías Fernández", club: "Colo-Colo", year: 2006, fame: 3, lo: 71, hi: 80, bio: "Melhor jogador da América do Sul em 2006 jogando pelo Colo-Colo." },
  { name: "Arturo Vidal", club: "Colo-Colo", year: 2006, fame: 3, lo: 71, hi: 80, bio: "O Rei Arturo começou no Colo-Colo antes de Leverkusen, Juventus e Bayern." },
  { name: "Patricio Urrutia", club: "LDU Quito", year: 2008, fame: 3, lo: 71, hi: 80, bio: "Volante da LDU campeã da Libertadores e vice-mundial contra o Manchester United." },
  { name: "Damián Manso", club: "LDU Quito", year: 2008, fame: 3, lo: 71, hi: 80, bio: "Meia argentino que comandou a LDU campeã da Libertadores de 2008." },
  { name: "Leandro Romagnoli", club: "San Lorenzo", year: 2001, fame: 3, lo: 71, hi: 80, bio: "O Pipi, ídolo do San Lorenzo em duas passagens, campeão da Libertadores de 2014." },
  { name: "Néstor Ortigoza", club: "San Lorenzo", year: 2014, fame: 3, lo: 71, hi: 80, bio: "Volante paraguaio, cobrou o pênalti do título da Libertadores de 2014 do San Lorenzo." },
  { name: "Ignacio Piatti", club: "San Lorenzo", year: 2014, fame: 3, lo: 71, hi: 80, bio: "Meia do San Lorenzo campeão da Libertadores de 2014, depois ídolo em Montreal." },
  { name: "Gerardo Martino", club: "Newell's Old Boys", year: 1988, fame: 3, lo: 71, hi: 80, bio: "O Tata, recordista de jogos pelo Newell's antes de treinar Barcelona e Argentina." },
  { name: "Maxi Rodríguez", club: "Newell's Old Boys", year: 2014, fame: 3, lo: 71, hi: 80, bio: "A Fiera voltou da Europa pra encerrar a carreira no Newell's, clube que o revelou." },
  { name: "Éver Banega", club: "Newell's Old Boys", year: 2014, fame: 3, lo: 71, hi: 80, bio: "Meia que passou pelo Newell's antes de ser campeão da Europa League pelo Sevilla." },
  { name: "Omar Palma", club: "Rosario Central", year: 1987, fame: 3, lo: 71, hi: 80, bio: "O Negro Palma, camisa 10 do Rosario Central campeão argentino de 1987." },
  { name: "Kily González", club: "Rosario Central", year: 2010, fame: 3, lo: 71, hi: 80, bio: "O Kily voltou ao Rosario Central depois de Valencia e Inter." },
  { name: "Ángel Di María", club: "Rosario Central", year: 2005, fame: 3, lo: 71, hi: 80, bio: "O Fideo começou no Rosario Central antes de Benfica, Real Madrid e PSG." },
  { name: "Fernando Redondo", club: "Argentinos Juniors", year: 1988, fame: 4, lo: 80, hi: 86, bio: "O volante elegante do Real Madrid foi revelado no Argentinos Juniors." },
  { name: "Claudio Borghi", club: "Argentinos Juniors", year: 1985, fame: 4, lo: 82, hi: 88, bio: "O Bichi, camisa 10 do Argentinos campeão da Libertadores de 1985 e campeão do mundo em 86." },
  { name: "Sergio Batista", club: "Argentinos Juniors", year: 1985, fame: 3, lo: 71, hi: 80, bio: "O Checho, volante do Argentinos campeão da Libertadores e da Argentina campeã de 86." },
  { name: "Alexis Mac Allister", club: "Argentinos Juniors", year: 2018, fame: 3, lo: 71, hi: 80, bio: "O campeão do mundo de 2022 se firmou no Argentinos antes de Brighton e Liverpool." },
  { name: "Saturnino Arrúa", club: "Cerro Porteño", year: 1970, fame: 3, lo: 71, hi: 80, bio: "Camisa 10 do Cerro Porteño nos anos 70, um dos maiores meias da história do Paraguai." },
  { name: "Juan Iturbe", club: "Cerro Porteño", year: 2017, fame: 3, lo: 64, hi: 76, bio: "Meia-ponta que passou por Porto, Roma e Bournemouth antes de voltar ao Cerro." },
  { name: "Virgilio Ferreira", club: "Cerro Porteño", year: 1996, fame: 3, lo: 64, hi: 76, bio: "Meia do Cerro Porteño e da seleção paraguaia nos anos 90." },
  { name: "Damián Díaz", club: "Barcelona SC", year: 2016, fame: 3, lo: 71, hi: 80, bio: "O Kitu, meia argentino naturalizado, ídolo do Barcelona SC campeão equatoriano." },
  { name: "Matías Oyola", club: "Barcelona SC", year: 2015, fame: 3, lo: 64, hi: 76, bio: "Volante argentino, capitão do Barcelona SC campeão equatoriano de 2016." },
  { name: "Michael Arroyo", club: "Barcelona SC", year: 2013, fame: 3, lo: 64, hi: 76, bio: "Meia do Barcelona SC campeão equatoriano de 2012." },
  { name: "Juan Manuel Battaglia", club: "América de Cali", year: 1983, fame: 3, lo: 71, hi: 80, bio: "Meia paraguaio, craque do América de Cali pentacampeão colombiano." },
  { name: "Alex Escobar", club: "América de Cali", year: 1986, fame: 3, lo: 71, hi: 80, bio: "O Pibe de Oro colombiano, meia do América de Cali dos anos 80." },
  { name: "Freddy Rincón", club: "América de Cali", year: 1992, fame: 4, lo: 82, hi: 88, bio: "O Coloso brilhou no América de Cali antes de Palmeiras, Napoli e Corinthians." },
  { name: "Charles Aránguiz", club: "U. de Chile", year: 2011, fame: 3, lo: 71, hi: 80, bio: "O Príncipe comandou a U de Chile de Sampaoli antes de Inter e Leverkusen." },
  { name: "Marcelo Díaz", club: "U. de Chile", year: 2011, fame: 3, lo: 71, hi: 80, bio: "Volante da U de Chile campeã da Sul-Americana, bicampeão da Copa América com o Chile." },
  { name: "Leonardo Rodríguez", club: "U. de Chile", year: 1994, fame: 3, lo: 71, hi: 80, bio: "Meia argentino, ídolo da U de Chile bicampeã chilena em 1994 e 1995." },
  { name: "Víctor Cáceres", club: "Libertad", year: 2008, fame: 3, lo: 64, hi: 76, bio: "Volante do Libertad, depois Flamengo e seleção paraguaia." },
  { name: "Sergio Aquino", club: "Libertad", year: 2010, fame: 3, lo: 64, hi: 76, bio: "Meia do Libertad e da seleção paraguaia." },
  { name: "Pablo Guiñazú", club: "Libertad", year: 2015, fame: 3, lo: 71, hi: 80, bio: "O Cholo, volante argentino ídolo do Internacional, encerrou a carreira no Libertad." },
  { name: "Alfonso Obregón", club: "Emelec", year: 2002, fame: 3, lo: 64, hi: 76, bio: "Volante do Emelec e da seleção equatoriana na Copa de 2002." },
  { name: "Fernando Gaibor", club: "Emelec", year: 2014, fame: 3, lo: 64, hi: 76, bio: "Meia do Emelec tricampeão equatoriano, depois Independiente." },
  { name: "Pedro Quiñónez", club: "Emelec", year: 2014, fame: 3, lo: 64, hi: 76, bio: "Volante do Emelec e da seleção equatoriana." },
  { name: "Adolfo Pedernera", club: "Millonarios", year: 1949, fame: 4, lo: 82, hi: 88, bio: "O Maestro do River e do Millonarios, cérebro do Ballet Azul colombiano." },
  { name: "Néstor Rossi", club: "Millonarios", year: 1949, fame: 3, lo: 71, hi: 80, bio: "O Pipo, volante argentino do Millonarios do Ballet Azul." },
  { name: "Mario Vanemerak", club: "Millonarios", year: 1988, fame: 3, lo: 71, hi: 80, bio: "Meia argentino, ídolo do Millonarios bicampeão colombiano em 1987 e 1988." },
  { name: "Willington Ortiz", club: "Millonarios", year: 1978, fame: 4, lo: 82, hi: 88, bio: "O Viejo Willy, considerado o maior jogador colombiano antes de Valderrama." },
  { name: "José Luis Carranza", club: "Universitario", year: 1990, fame: 3, lo: 71, hi: 80, bio: "O Puma, volante símbolo do Universitario por quase 20 anos." },
  { name: "Germán Leguía", club: "Universitario", year: 1980, fame: 3, lo: 71, hi: 80, bio: "Meia do Universitario e da seleção peruana na Copa de 82." },
  { name: "Edison Flores", club: "Universitario", year: 2015, fame: 3, lo: 64, hi: 76, bio: "O Orejas, meia do Universitario e da seleção peruana na Copa de 2018." },
]
const L40_WORLD_ATA: C[] = [
  { name: "Sergio Agüero", club: "Independiente", year: 2006, fame: 4, lo: 79, hi: 86, bio: "O Kun estreou no Independiente aos 15 anos e saiu pro Atlético de Madrid como a maior joia do país." },
  { name: "Jorge Burruchaga", club: "Independiente", year: 1984, fame: 4, lo: 82, hi: 88, bio: "Craque do Independiente campeão mundial de 1984; dois anos depois fez o gol do título da Copa de 86." },
  { name: "Daniel Bertoni", club: "Independiente", year: 1973, fame: 4, lo: 82, hi: 88, bio: "Ponta do Independiente tricampeão da Libertadores nos anos 70 e campeão do mundo em 78." },
  { name: "Fernando Morena", club: "Peñarol", year: 1975, fame: 4, lo: 82, hi: 88, bio: "Maior artilheiro da história do Peñarol e do Campeonato Uruguaio." },
  { name: "Alberto Spencer", club: "Peñarol", year: 1961, fame: 5, lo: 92, hi: 97, bio: "O equatoriano é o maior artilheiro da história da Libertadores, com 54 gols, quase todos pelo Peñarol." },
  { name: "Diego Forlán", club: "Peñarol", year: 2015, fame: 3, lo: 71, hi: 80, bio: "O melhor jogador da Copa de 2010 encerrou a carreira uruguaia no clube do coração." },
  { name: "Sebastián Abreu", club: "Nacional-URU", year: 2010, fame: 3, lo: 71, hi: 80, bio: "O Loco voltou do Botafogo pra ser campeão uruguaio pelo Nacional." },
  { name: "Rubén Sosa", club: "Nacional-URU", year: 1999, fame: 3, lo: 71, hi: 80, bio: "O \"Principito\" encerrou no Nacional a carreira que passou por Lazio e Inter." },
  { name: "Luis Artime", club: "Nacional-URU", year: 1971, fame: 4, lo: 82, hi: 88, bio: "Centroavante argentino, artilheiro do Nacional campeão da Libertadores e do Mundial de 1971." },
  { name: "Mariano Pavone", club: "Estudiantes", year: 2006, fame: 3, lo: 71, hi: 80, bio: "Artilheiro do Estudiantes campeão argentino de 2006." },
  { name: "Gastón Fernández", club: "Estudiantes", year: 2009, fame: 3, lo: 71, hi: 80, bio: "A \"Gata\", atacante do Estudiantes campeão da Libertadores de 2009." },
  { name: "Juan Ramón Verón", club: "Estudiantes", year: 1968, fame: 4, lo: 82, hi: 88, bio: "A Bruxa, pai do Sebastián: ponta do Estudiantes tricampeão da Libertadores e campeão mundial de 1968." },
  { name: "Diego Milito", club: "Racing", year: 2008, fame: 4, lo: 82, hi: 88, bio: "O Príncipe, ídolo do Racing que voltou da Inter pra encerrar a carreira em casa." },
  { name: "Lautaro Martínez", club: "Racing", year: 2017, fame: 3, lo: 71, hi: 80, bio: "O Toro explodiu no Racing antes de virar artilheiro da Inter e campeão do mundo." },
  { name: "Claudio López", club: "Racing", year: 1994, fame: 3, lo: 71, hi: 80, bio: "O Piojo começou no Racing antes de brilhar no Valencia e na Lazio." },
  { name: "Carlos Bianchi", club: "Vélez Sarsfield", year: 1970, fame: 4, lo: 82, hi: 88, bio: "Antes de ser o técnico mais vencedor da Libertadores, foi artilheiro do Vélez campeão de 1968." },
  { name: "Omar Asad", club: "Vélez Sarsfield", year: 1994, fame: 3, lo: 71, hi: 80, bio: "O Turco fez o gol do título mundial do Vélez contra o Milan em 1994." },
  { name: "Mauro Zárate", club: "Vélez Sarsfield", year: 2007, fame: 3, lo: 71, hi: 80, bio: "Atacante revelado no Vélez, depois Lazio, West Ham e Boca." },
  { name: "Roque Santa Cruz", club: "Olimpia", year: 2016, fame: 3, lo: 71, hi: 80, bio: "O maior nome do Paraguai moderno voltou do Bayern e da Inglaterra pra jogar no Olimpia." },
  { name: "Raúl Vicente Amarilla", club: "Olimpia", year: 1990, fame: 3, lo: 71, hi: 80, bio: "Artilheiro do Olimpia campeão da Libertadores de 1990." },
  { name: "Gabriel González", club: "Olimpia", year: 1990, fame: 3, lo: 64, hi: 76, bio: "Atacante do Olimpia campeão da Libertadores de 1990." },
  { name: "Faustino Asprilla", club: "Atlético Nacional", year: 1991, fame: 4, lo: 82, hi: 88, bio: "O Tino explodiu no Atlético Nacional antes de Parma e Newcastle." },
  { name: "Víctor Aristizábal", club: "Atlético Nacional", year: 1993, fame: 3, lo: 71, hi: 80, bio: "Maior artilheiro da história do Atlético Nacional." },
  { name: "Juan Pablo Ángel", club: "Atlético Nacional", year: 1996, fame: 3, lo: 71, hi: 80, bio: "Atacante do Atlético Nacional antes de River, Aston Villa e MLS." },
  { name: "Iván Zamorano", club: "Colo-Colo", year: 2001, fame: 4, lo: 77, hi: 84, bio: "Bam-Bam voltou do Real Madrid e da Inter pra ser campeão chileno pelo Colo-Colo." },
  { name: "Marcelo Barticciotto", club: "Colo-Colo", year: 1991, fame: 3, lo: 71, hi: 80, bio: "Atacante argentino naturalizado, ídolo do Colo-Colo campeão da Libertadores de 1991." },
  { name: "Claudio Bieler", club: "LDU Quito", year: 2008, fame: 3, lo: 71, hi: 80, bio: "O Taca, artilheiro argentino da LDU campeã da Libertadores de 2008." },
  { name: "Joffre Guerrón", club: "LDU Quito", year: 2008, fame: 3, lo: 71, hi: 80, bio: "Ponta da LDU campeã da Libertadores de 2008, depois Getafe e Cruzeiro." },
  { name: "Hernán Barcos", club: "LDU Quito", year: 2011, fame: 3, lo: 71, hi: 80, bio: "O Pirata, artilheiro argentino da LDU antes de Palmeiras e Grêmio." },
  { name: "Ezequiel Lavezzi", club: "San Lorenzo", year: 2005, fame: 3, lo: 71, hi: 80, bio: "O Pocho começou no San Lorenzo antes de Napoli e PSG." },
  { name: "Bernardo Romeo", club: "San Lorenzo", year: 2001, fame: 3, lo: 71, hi: 80, bio: "Artilheiro do San Lorenzo campeão argentino de 2001." },
  { name: "Gabriel Batistuta", club: "Newell's Old Boys", year: 1988, fame: 4, lo: 77, hi: 84, bio: "Batigol foi revelado no Newell's antes de River, Boca e Fiorentina." },
  { name: "Abel Balbo", club: "Newell's Old Boys", year: 1988, fame: 3, lo: 71, hi: 80, bio: "Atacante do Newell's campeão argentino de 1988, depois Udinese e Roma." },
  { name: "Jorge Valdano", club: "Newell's Old Boys", year: 1973, fame: 4, lo: 82, hi: 88, bio: "Campeão do mundo em 1986 pela Argentina, começou a carreira no Newell's." },
  { name: "Mario Kempes", club: "Rosario Central", year: 1973, fame: 5, lo: 92, hi: 97, bio: "O Matador explodiu no Rosario Central antes de ser o craque da Copa de 78." },
  { name: "Marco Ruben", club: "Rosario Central", year: 2016, fame: 3, lo: 71, hi: 80, bio: "Artilheiro do Rosario Central campeão da Copa Argentina de 2018." },
  { name: "Aldo Pedro Poy", club: "Rosario Central", year: 1971, fame: 3, lo: 71, hi: 80, bio: "Autor da \"palomita\" mais famosa do futebol argentino, contra o Newell's em 1971." },
  { name: "Nicolás González", club: "Argentinos Juniors", year: 2017, fame: 3, lo: 71, hi: 80, bio: "Atacante revelado no Argentinos antes de Stuttgart, Fiorentina e Juventus." },
  { name: "Pedro Pasculli", club: "Argentinos Juniors", year: 1985, fame: 3, lo: 71, hi: 80, bio: "Atacante do Argentinos campeão da Libertadores de 1985 e da Argentina campeã de 86." },
  { name: "Carlos Ereros", club: "Argentinos Juniors", year: 1985, fame: 3, lo: 64, hi: 76, bio: "Atacante do Argentinos Juniors campeão da Libertadores de 1985." },
  { name: "José Cardozo", club: "Cerro Porteño", year: 1993, fame: 4, lo: 82, hi: 88, bio: "Maior artilheiro da história da seleção paraguaia, revelado no Cerro Porteño." },
  { name: "Jorge Achucarro", club: "Cerro Porteño", year: 2003, fame: 3, lo: 64, hi: 76, bio: "Atacante do Cerro Porteño campeão paraguaio de 2001." },
  { name: "Sergio Díaz", club: "Cerro Porteño", year: 2015, fame: 3, lo: 64, hi: 76, bio: "Atacante revelado no Cerro Porteño, contratado pelo Real Madrid aos 18 anos." },
  { name: "Carlos Muñoz", club: "Barcelona SC", year: 1990, fame: 3, lo: 71, hi: 80, bio: "O Diablo, artilheiro do Barcelona SC vice-campeão da Libertadores de 1990." },
  { name: "Ariel Graziani", club: "Barcelona SC", year: 1998, fame: 3, lo: 71, hi: 80, bio: "Atacante argentino naturalizado equatoriano, artilheiro do Barcelona SC vice da Libertadores de 1998." },
  { name: "Fidel Martínez", club: "Barcelona SC", year: 2019, fame: 3, lo: 64, hi: 76, bio: "Atacante do Barcelona SC e da seleção equatoriana." },
  { name: "Ricardo Gareca", club: "América de Cali", year: 1985, fame: 3, lo: 71, hi: 80, bio: "Antes de técnico do Peru, foi artilheiro argentino do América de Cali." },
  { name: "Diego Rivarola", club: "U. de Chile", year: 2004, fame: 3, lo: 71, hi: 80, bio: "O Gokú, atacante argentino ídolo da Universidad de Chile." },
  { name: "Gustavo Canales", club: "U. de Chile", year: 2011, fame: 3, lo: 64, hi: 76, bio: "Atacante da U de Chile campeã da Sul-Americana de 2011." },
  { name: "Mauricio Pinilla", club: "U. de Chile", year: 2018, fame: 3, lo: 64, hi: 76, bio: "O Pinigol encerrou a carreira na Universidad de Chile." },
  { name: "Jorge Recalde", club: "Libertad", year: 2018, fame: 3, lo: 64, hi: 76, bio: "Atacante do Libertad e da seleção paraguaia." },
  { name: "Antonio Bareiro", club: "Libertad", year: 2019, fame: 3, lo: 64, hi: 76, bio: "Atacante do Libertad campeão paraguaio." },
  { name: "Adam Bareiro", club: "Libertad", year: 2018, fame: 3, lo: 64, hi: 76, bio: "Centroavante revelado no Libertad, depois San Lorenzo e River." },
  { name: "Iván Kaviedes", club: "Emelec", year: 1998, fame: 3, lo: 71, hi: 80, bio: "O Nine, artilheiro do Emelec e autor do gol do Equador na Copa de 2006." },
  { name: "Carlos Tenorio", club: "Emelec", year: 2002, fame: 3, lo: 64, hi: 76, bio: "O Demoledor, atacante do Emelec e da seleção equatoriana nas Copas de 2002 e 2006." },
  { name: "Miller Bolaños", club: "Emelec", year: 2014, fame: 3, lo: 71, hi: 80, bio: "Atacante do Emelec tricampeão equatoriano, depois Grêmio." },
  { name: "Alfredo Di Stéfano", club: "Millonarios", year: 1949, fame: 5, lo: 92, hi: 97, bio: "Antes do Real Madrid, a Saeta Rubia encantou a Colômbia no Millonarios do Ballet Azul." },
  { name: "Arnoldo Iguarán", club: "Millonarios", year: 1985, fame: 3, lo: 71, hi: 80, bio: "O Guajiro, maior artilheiro da seleção colombiana por décadas, ídolo do Millonarios." },
  { name: "Radamel Falcao", club: "Millonarios", year: 2024, fame: 3, lo: 71, hi: 80, bio: "O Tigre voltou à Colômbia pra realizar o sonho de jogar no Millonarios." },
  { name: "Lolo Fernández", club: "Universitario", year: 1939, fame: 4, lo: 82, hi: 88, bio: "O Cañonero, maior ídolo da história do Universitario e do futebol peruano." },
  { name: "Raúl Ruidíaz", club: "Universitario", year: 2013, fame: 3, lo: 71, hi: 80, bio: "A Pulga, artilheiro do Universitario campeão peruano de 2013, depois Seattle Sounders." },
  { name: "Juan Carlos Oblitas", club: "Universitario", year: 1972, fame: 3, lo: 71, hi: 80, bio: "O Ciego, ponta do Universitario e da seleção peruana nas Copas de 78 e 82." },
]


// ─── 📚 LOTE 42 (04/10): Cosmos, Inter Miami, Kashima e Al-Nassr viram coleção ─────────────
// Famosos que jogaram lá, na categoria daquele clube e daquele ano. Ninguém repetido no baralho Mundo.
const L42_WORLD_GOL: C[] = [
  { name: "Shep Messing", club: "New York Cosmos", year: 1977, fame: 3, lo: 63, hi: 75, bio: "Goleiro americano do Cosmos campeão de 1977." },
  { name: "Drake Callender", club: "Inter Miami", year: 2023, fame: 3, lo: 63, hi: 75, bio: "Goleiro do Inter Miami campeão da Leagues Cup de 2023." },
  { name: "Hitoshi Sogahata", club: "Kashima Antlers", year: 2008, fame: 3, lo: 71, hi: 80, bio: "Goleiro do Kashima tricampeão japonês." },
  { name: "David Ospina", club: "Al-Nassr", year: 2023, fame: 3, lo: 71, hi: 80, bio: "Goleiro colombiano, recordista de jogos pela seleção." },
]
const L42_WORLD_LAT: C[] = [
  { name: "Carlos Alberto Torres", club: "New York Cosmos", year: 1977, fame: 4, lo: 78, hi: 85, bio: "O Capita do tri jogou no Cosmos ao lado de Pelé e Beckenbauer." },
  { name: "Jordi Alba", club: "Inter Miami", year: 2023, fame: 4, lo: 78, hi: 84, bio: "Lateral campeão de tudo pelo Barça, reencontrou Messi em Miami." },
  { name: "Jorginho", club: "Kashima Antlers", year: 1996, fame: 4, lo: 78, hi: 85, bio: "Lateral do tetra, foi jogar no Kashima Antlers." },
]
const L42_WORLD_ZAG: C[] = [
  { name: "Franz Beckenbauer", club: "New York Cosmos", year: 1978, fame: 4, lo: 79, hi: 86, bio: "O Kaiser levou sua classe pro Cosmos no fim da carreira." },
  { name: "Gen Shoji", club: "Kashima Antlers", year: 2017, fame: 3, lo: 71, hi: 80, bio: "Zagueiro do Kashima e do Japão na Copa de 2018." },
  { name: "Aymeric Laporte", club: "Al-Nassr", year: 2024, fame: 3, lo: 73, hi: 80, bio: "Zagueiro campeão da Euro 2024 com a Espanha, no Al-Nassr de Cristiano." },
]
const L42_WORLD_MEI: C[] = [
  { name: "Johan Neeskens", club: "New York Cosmos", year: 1979, fame: 4, lo: 77, hi: 84, bio: "Craque da Laranja Mecânica que jogou no Cosmos." },
  { name: "Vladislav Bogićević", club: "New York Cosmos", year: 1980, fame: 3, lo: 71, hi: 80, bio: "Meia iugoslavo, o garçom do Cosmos." },
  { name: "Marcos Senna", club: "New York Cosmos", year: 2013, fame: 3, lo: 71, hi: 80, bio: "Campeão europeu com a Espanha, fechou a carreira no Cosmos." },
  { name: "Sergio Busquets", club: "Inter Miami", year: 2023, fame: 4, lo: 77, hi: 84, bio: "Volante campeão de tudo pelo Barça, reencontrou Messi em Miami." },
  { name: "Rodrigo De Paul", club: "Inter Miami", year: 2025, fame: 4, lo: 76, hi: 83, bio: "Campeão do mundo com a Argentina, foi jogar com Messi no Inter Miami." },
  { name: "Blaise Matuidi", club: "Inter Miami", year: 2020, fame: 3, lo: 71, hi: 80, bio: "Campeão do mundo em 2018, encerrou a carreira no Inter Miami." },
  { name: "Diego Gómez", club: "Inter Miami", year: 2023, fame: 3, lo: 75, hi: 84, promessa: true, bio: "Meia paraguaio que brilhou no Inter Miami e foi vendido pra Europa." },
  { name: "Masashi Motoyama", club: "Kashima Antlers", year: 2001, fame: 3, lo: 71, hi: 80, bio: "Meia histórico do Kashima Antlers." },
  { name: "Koji Nakata", club: "Kashima Antlers", year: 2002, fame: 3, lo: 71, hi: 80, bio: "Volante do Kashima e da seleção japonesa." },
  { name: "Marcelo Brozović", club: "Al-Nassr", year: 2024, fame: 3, lo: 74, hi: 81, bio: "Volante croata vice do mundo em 2018, jogador do Al-Nassr." },
  { name: "Otávio", club: "Al-Nassr", year: 2024, fame: 3, lo: 71, hi: 80, bio: "Meia luso-brasileiro do Al-Nassr." },
  { name: "Seko Fofana", club: "Al-Nassr", year: 2024, fame: 3, lo: 71, hi: 80, bio: "Meia marfinense do Al-Nassr." },
]
const L42_WORLD_ATA: C[] = [
  { name: "Tadeo Allende", club: "Inter Miami", year: 2025, fame: 3, lo: 71, hi: 80, bio: "Atacante argentino do Inter Miami." },
  { name: "Alcindo", club: "Kashima Antlers", year: 1993, fame: 3, lo: 71, hi: 80, bio: "Atacante brasileiro do Kashima nos primeiros anos da J-League." },
  { name: "Atsushi Yanagisawa", club: "Kashima Antlers", year: 2001, fame: 3, lo: 71, hi: 80, bio: "Atacante do Kashima e da seleção japonesa." },
  { name: "Kingsley Coman", club: "Al-Nassr", year: 2025, fame: 3, lo: 72, hi: 80, bio: "Ponta francês que trocou o Bayern pelo Al-Nassr em 2025." },
  { name: "Jhon Durán", club: "Al-Nassr", year: 2025, fame: 3, lo: 71, hi: 80, bio: "Atacante colombiano que chegou ao Al-Nassr em 2025." },
]

// 🌟 21/10: Gilberto Mora, o mais novo da Copa do Mundo 2026 (Tijuana fica no baralho Resto do Mundo)
const L44_WORLD_MEI: C[] = [
  { name: "Gilberto Mora", club: "Tijuana", year: 2026, fame: 3, lo: 68, hi: 82, promessa: true, bio: "Meia mexicano de 17 anos, o jogador mais novo da Copa do Mundo de 2026." },
]

// 📚 Lote 45 (30/10, pedido do Diego): décadas, Copas lendárias, países campeões, a convocação de 2026 e os nomes que ele mandou.
//    Categoria e faixa decididas pelo Claude a mando dele (*"categorias e over vc decide de todos"*). Lista mestre: docs/cartas-novas-30-10.json
const L45_WORLD_GOL: C[] = [
  { name: "Bento", club: "Al-Nassr", year: 2026, fame: 3, lo: 69, hi: 77 },
  { name: "Germán Burgos", club: "River Plate", year: 1998, fame: 3, lo: 69, hi: 77 },
  { name: "Roberto Abbondanzieri", club: "Boca Juniors", year: 2003, fame: 4, lo: 81, hi: 89 },
  { name: "Franco Armani", club: "River Plate", year: 2018, fame: 4, lo: 79, hi: 86 },
  { name: "Keylor Navas", club: "Saprissa", year: 2008, fame: 3, lo: 67, hi: 79 },
  { name: "Tim Howard", club: "MetroStars", year: 2002, fame: 3, lo: 72, hi: 79 },
  { name: "Sergio Romero", club: "Boca Juniors", year: 2023, fame: 3, lo: 72, hi: 79 },
  { name: "Esteban Andrada", club: "Boca Juniors", year: 2019, fame: 3, lo: 70, hi: 79 },
  { name: "Roque Máspoli", club: "Peñarol", year: 1950, fame: 4, lo: 80, hi: 86 },
  { name: "Ubaldo Fillol", club: "River Plate", year: 1978, fame: 4, lo: 81, hi: 86 },
  { name: "Sergio Goycochea", club: "Racing", year: 1990, fame: 3, lo: 71, hi: 80 },
]
const L45_WORLD_LAT: C[] = [
  { name: "Javier Zanetti", club: "Banfield", year: 1995, fame: 3, lo: 78, hi: 89, promessa: true },
  { name: "Marcos Acuña", club: "Racing", year: 2017, fame: 3, lo: 70, hi: 80 },
  { name: "Nicolás Tagliafico", club: "Independiente", year: 2017, fame: 3, lo: 70, hi: 80 },
  { name: "Mauricio Isla", club: "Universidad Católica", year: 2007, fame: 3, lo: 69, hi: 81 },
  { name: "Maxi Pereira", club: "Defensor Sporting", year: 2006, fame: 3, lo: 71, hi: 79 },
  { name: "João Cancelo", club: "Al-Hilal", year: 2024, fame: 3, lo: 69, hi: 81 },
  { name: "Renan Lodi", club: "Al-Hilal", year: 2024, fame: 3, lo: 70, hi: 79 },
]
const L45_WORLD_ZAG: C[] = [
  { name: "Roberto Ayala", club: "River Plate", year: 1995, fame: 4, lo: 79, hi: 86 },
  { name: "Gabriel Heinze", club: "Newell's Old Boys", year: 1998, fame: 3, lo: 71, hi: 80 },
  { name: "Diego Lugano", club: "Nacional-URU", year: 2002, fame: 3, lo: 72, hi: 82 },
  { name: "Rafael Márquez", club: "Atlas", year: 1998, fame: 3, lo: 69, hi: 79, promessa: true },
  { name: "Mario Yepes", club: "River Plate", year: 2002, fame: 4, lo: 83, hi: 89 },
  { name: "Nicolás Otamendi", club: "Vélez Sarsfield", year: 2009, fame: 3, lo: 68, hi: 80 },
  { name: "Lisandro Martínez", club: "Defensa y Justicia", year: 2018, fame: 3, lo: 70, hi: 80, promessa: true },
  { name: "Kalidou Koulibaly", club: "Al-Hilal", year: 2024, fame: 4, lo: 78, hi: 85 },
  { name: "José Nasazzi", club: "Nacional-URU", year: 1930, fame: 4, lo: 85, hi: 91 },
]
const L45_WORLD_MEI: C[] = [
  { name: "Kaká", club: "Orlando City", year: 2015, fame: 3, lo: 68, hi: 78 },
  { name: "Andrea Pirlo", club: "New York City", year: 2016, fame: 3, lo: 70, hi: 78 },
  { name: "Frank Lampard", club: "New York City", year: 2016, fame: 3, lo: 69, hi: 77 },
  { name: "N'Golo Kanté", club: "Al-Ittihad", year: 2024, fame: 4, lo: 77, hi: 84 },
  { name: "Fabinho", club: "Al-Ittihad", year: 2024, fame: 3, lo: 67, hi: 77 },
  { name: "Sergej Milinković-Savić", club: "Al-Hilal", year: 2024, fame: 4, lo: 78, hi: 85 },
  { name: "Rúben Neves", club: "Al-Hilal", year: 2024, fame: 3, lo: 68, hi: 80 },
  { name: "Dunga", club: "Júbilo Iwata", year: 1997, fame: 4, lo: 79, hi: 85 },
  { name: "Pablo Aimar", club: "River Plate", year: 1999, fame: 4, lo: 79, hi: 86 },
  { name: "Obdulio Varela", club: "Peñarol", year: 1950, fame: 4, lo: 83, hi: 89 },
  { name: "Juan Alberto Schiaffino", club: "Peñarol", year: 1950, fame: 4, lo: 83, hi: 88 },
]
const L45_WORLD_ATA: C[] = [
  { name: "Thierry Henry", club: "New York Red Bulls", year: 2011, fame: 4, lo: 76, hi: 83 },
  { name: "Wayne Rooney", club: "DC United", year: 2018, fame: 3, lo: 69, hi: 78 },
  { name: "Didier Drogba", club: "Montreal Impact", year: 2015, fame: 3, lo: 67, hi: 77 },
  { name: "Gary Lineker", club: "Nagoya Grampus", year: 1993, fame: 3, lo: 73, hi: 81 },
  { name: "Hristo Stoichkov", club: "Kashiwa Reysol", year: 1999, fame: 3, lo: 68, hi: 78 },
  { name: "Edinson Cavani", club: "Boca Juniors", year: 2024, fame: 3, lo: 70, hi: 78 },
  { name: "Alcides Ghiggia", club: "Peñarol", year: 1950, fame: 4, lo: 81, hi: 86 },
  { name: "Héctor Scarone", club: "Nacional-URU", year: 1930, fame: 4, lo: 80, hi: 88 },
]
// 📅 Lote 48 (02/11, Diego: *"mais jogadores pro baralho por causa desse negócio de décadas… famosos apenas"*): fecha pacotes de
//    clube por DÉCADA (goleiro e lateral são o gargalo) + os times históricos (Flamengo 81, Santos do Pelé, Inter 76, Grêmio 95).
//    Lista: docs/lista-cartas-decadas.md, reconferida contra o baralho de 02/11 (`npx tsx scripts/confere-lista-decadas.mts`).
const L48_WORLD_GOL: C[] = [
  { name: "Justo Villar", club: "Estudiantes", year: 2010, fame: 3, lo: 71, hi: 80 },
]
// 📅 Lote 49 (10/11) — parte Mundo: argentinos no auge (River, Boca, Estudiantes, Racing, Newell's) + Gignac no Tigres
const L49_WORLD_GOL: C[] = [
  { name: "Marcelo Barovero", club: "River Plate", year: 2015, fame: 3, lo: 72, hi: 80 },
]
const L49_WORLD_LAT: C[] = [
  { name: "Hugo Ibarra", club: "Boca Juniors", year: 2001, fame: 3, lo: 72, hi: 80 },
]
const L49_WORLD_MEI: C[] = [
  { name: "Pity Martínez", club: "River Plate", year: 2018, fame: 4, lo: 80, hi: 86 },
  { name: "Juan Fernando Quintero", club: "River Plate", year: 2018, fame: 4, lo: 79, hi: 86 },
  { name: "Leonardo Ponzio", club: "River Plate", year: 2018, fame: 3, lo: 72, hi: 80 },
  { name: "Leonardo Astrada", club: "River Plate", year: 1996, fame: 3, lo: 72, hi: 80 },
  { name: "Antonio Rattín", club: "Boca Juniors", year: 1962, fame: 4, lo: 80, hi: 87 },
]
const L49_WORLD_ATA: C[] = [
  { name: "Lucas Pratto", club: "River Plate", year: 2018, fame: 3, lo: 73, hi: 81 },
  { name: "Rodrigo Mora", club: "River Plate", year: 2015, fame: 3, lo: 72, hi: 80 },
  { name: "Teófilo Gutiérrez", club: "River Plate", year: 2014, fame: 3, lo: 73, hi: 81 },
  { name: "Fernando Cavenaghi", club: "River Plate", year: 2003, fame: 3, lo: 73, hi: 81 },
  { name: "Ramón Díaz", club: "River Plate", year: 1981, fame: 4, lo: 80, hi: 87 },
  { name: "Javier Saviola", club: "River Plate", year: 2000, fame: 4, lo: 79, hi: 86 },
  { name: "Darío Benedetto", club: "Boca Juniors", year: 2017, fame: 3, lo: 73, hi: 81 },
  { name: "Cristian Pavón", club: "Boca Juniors", year: 2018, fame: 3, lo: 72, hi: 80 },
  { name: "Marcelo Delgado", club: "Boca Juniors", year: 2000, fame: 3, lo: 73, hi: 81 },
  { name: "Rodrigo Palacio", club: "Boca Juniors", year: 2006, fame: 3, lo: 73, hi: 81 },
  { name: "Mauro Boselli", club: "Estudiantes", year: 2009, fame: 3, lo: 73, hi: 81 },
  { name: "Juan Carlos Cárdenas", club: "Racing", year: 1967, fame: 4, lo: 80, hi: 86 },
  { name: "Scocco", club: "Newell's Old Boys", year: 2013, fame: 3, lo: 74, hi: 82 },
  { name: "André-Pierre Gignac", club: "Tigres", year: 2017, fame: 4, lo: 80, hi: 87 },
]
// 🌐 LOTE 50 (08/12, Diego: "pode publicar todos"): famosos que só existiam fora das salas online (Brasil Oficial, Super Mundial, Champions, regionais e seleções) entram no baralho Mundo. Mesma carta (nome|clube|ano) de lá, sem repetir pessoa no baralho.
const L50_WORLD_GOL: C[] = [
  { name: "Hugo Lloris", club: "LAFC", year: 2025, fame: 3, lo: 70, hi: 76, bio: "Do elenco do LAFC no Mundial de Clubes de 2025." },
]
const L50_WORLD_LAT: C[] = [
  { name: "Antonio Valencia", club: "LDU Quito", year: 2019, fame: 3, lo: 68, hi: 78, bio: "Voltou ao Equador depois de uma década no Manchester United e fez 25 jogos pela LDU em 2019." },
]
const L50_WORLD_ZAG: C[] = [
  { name: "Sergio Ramos", club: "Monterrey", year: 2025, fame: 3, lo: 72, hi: 77, bio: "Do elenco do Monterrey no Mundial de Clubes de 2025." },
  { name: "Giorgio Chiellini", club: "LAFC", year: 2022, fame: 3, lo: 68, hi: 74, bio: "O italiano campeão da Euro que fechou a carreira no LAFC campeão da MLS de 2022." },
  { name: "Yerry Mina", club: "Santa Fe", year: 2015, fame: 3, lo: 67, hi: 77, bio: "Zagueiro titular do Santa Fe campeão da Copa Sul-Americana de 2015, com 4 gols em 54 jogos no ano." },
  { name: "Figueroa", club: "Palestino", year: 1978, fame: 4, lo: 80, hi: 90, bio: "Zagueiro lendário que ganhou a Copa Chile de 1977 e o Campeonato Chileno de 1978 pelo Palestino." },
]
const L50_WORLD_MEI: C[] = [
  { name: "Moisés Caicedo", club: "Independiente del Valle", year: 2020, fame: 3, lo: 68, hi: 79, bio: "Volante cria do Del Valle: 6 gols e 2 assistências em 28 jogos em 2020, antes de ser vendido ao Brighton." },
  { name: "Arrascaeta", club: "Defensor Sporting", year: 2014, fame: 3, lo: 69, hi: 79, bio: "Meia de 9 gols e 12 assistências em 38 jogos no Defensor semifinalista da Libertadores de 2014." },
  { name: "Keisuke Honda", club: "Pachuca", year: 2018, fame: 3, lo: 70, hi: 76, bio: "O japonês do Pachuca que jogou o Mundial de Clubes de 2017." },
  { name: "Freddie Ljungberg", club: "Seattle Sounders", year: 2009, fame: 3, lo: 68, hi: 74, bio: "O sueco ex-Arsenal na 1ª temporada do Seattle na MLS." },
  { name: "Víctor Espárrago", club: "Nacional-URU", year: 1971, fame: 4, lo: 78, hi: 87, bio: "Meia do Nacional campeão da Libertadores e do Mundial de 1971, com três Copas do Mundo pelo Uruguai." },
  { name: "Gary Medel", club: "Universidad Católica", year: 2008, fame: 3, lo: 66, hi: 77, bio: "Volante revelado na UC e eleito o jogador do ano do clube em 2008, antes de Boca, Sevilla e Inter." },
]
const L50_WORLD_ATA: C[] = [
  { name: "Gareth Bale", club: "LAFC", year: 2022, fame: 3, lo: 68, hi: 74, bio: "O galês que empatou a final da MLS de 2022 no último lance da prorrogação, e o LAFC foi campeão nos pênaltis." },
  { name: "Olivier Giroud", club: "LAFC", year: 2025, fame: 3, lo: 68, hi: 73, bio: "Do elenco do LAFC no Mundial de Clubes de 2025." },
  { name: "Luis Díaz", club: "Junior Barranquilla", year: 2018, fame: 3, lo: 70, hi: 79, bio: "Ponta de 16 gols e 7 assistências em 59 jogos no Junior campeão do Finalización de 2018." },
  { name: "Germán Cano", club: "Independiente Medellín", year: 2018, fame: 3, lo: 72, hi: 81, bio: "Artilheiro do campeonato colombiano de 2018 pelo DIM, com 34 gols em 50 jogos — o maior goleador da história do clube." },
  { name: "Guerrero", club: "Alianza Lima", year: 2025, fame: 3, lo: 68, hi: 78, bio: "Paolo Guerrero voltou ao clube da base e, já com 41 anos, fez 18 gols em 38 jogos pelo Alianza em 2025." },
  { name: "Claudio Pizarro", club: "Alianza Lima", year: 1999, fame: 3, lo: 68, hi: 79, bio: "Fez 25 gols em 44 jogos pelo Alianza (1997–99), com 5 num jogo só contra o Unión Minas, e foi pro Werder." },
  { name: "Hirving Lozano", club: "Pachuca", year: 2017, fame: 3, lo: 72, hi: 78, bio: "\"Chucky\", o ponta mexicano que explodiu no Pachuca campeão da Concacaf de 2017." },
  { name: "Washington", club: "Urawa Reds", year: 2006, fame: 3, lo: 73, hi: 79, bio: "Centroavante brasileiro, artilheiro e melhor jogador do Japão no título do Urawa em 2006." },
  { name: "Obafemi Martins", club: "Seattle Sounders", year: 2014, fame: 3, lo: 72, hi: 78, bio: "Atacante nigeriano veloz, eleito na seleção da MLS pelo Seattle." },
  { name: "Asamoah Gyan", club: "Al Ain", year: 2013, fame: 3, lo: 74, hi: 79, bio: "Centroavante ganês, artilheiro em série da liga dos Emirados pelo Al Ain." },
  { name: "Waldemar Victorino", club: "Nacional-URU", year: 1980, fame: 4, lo: 79, hi: 88, bio: "Fez o gol do título da Libertadores de 1980 contra o Internacional e o da Copa Intercontinental contra o Nottingham Forest." },
  { name: "Usuriaga", club: "Atlético Nacional", year: 1989, fame: 3, lo: 68, hi: 79, bio: "O \"Palomo\" fez o segundo gol do 2 a 0 sobre o Olimpia na volta da final da Libertadores de 1989, em Bogotá." },
]
// 🆕 Lote 51 (11/12, pedido do Diego): famosos de 2020–2026 que ainda não tinham carta — sem lenda, todas as categorias
const L51_WORLD_GOL: C[] = [
  { name: "Rochet", club: "Nacional-URU", year: 2023, fame: 3, lo: 68, hi: 78 },
  { name: "Al-Owais", club: "Al-Hilal", year: 2022, fame: 3, lo: 68, hi: 78 },
]
const L51_WORLD_LAT: C[] = [
  { name: "Frank Fabra", club: "Boca Juniors", year: 2022, fame: 1, lo: 55, hi: 66 },
  { name: "Casco", club: "River Plate", year: 2021, fame: 1, lo: 55, hi: 66 },
  { name: "Saud Abdulhamid", club: "Al-Hilal", year: 2022, fame: 1, lo: 55, hi: 66 },
]
const L51_WORLD_ZAG: C[] = [
  { name: "Al-Bulaihi", club: "Al-Hilal", year: 2022, fame: 1, lo: 55, hi: 66 },
]
const L51_WORLD_MEI: C[] = [
  { name: "James Rodríguez", club: "León", year: 2025, fame: 3, lo: 68, hi: 78 },
  { name: "Al-Dawsari", club: "Al-Hilal", year: 2022, fame: 3, lo: 68, hi: 78 },
  { name: "Riqui Puig", club: "LA Galaxy", year: 2023, fame: 3, lo: 68, hi: 78 },
  { name: "Diego Valdés", club: "América do México", year: 2023, fame: 3, lo: 68, hi: 78 },
  { name: "Luciano Acosta", club: "FC Cincinnati", year: 2023, fame: 3, lo: 68, hi: 78 },
  { name: "Igor Coronado", club: "Al-Ittihad", year: 2023, fame: 3, lo: 68, hi: 78 },
  { name: "Mastantuono", club: "River Plate", year: 2025, fame: 3, lo: 70, hi: 81, promessa: true },
  { name: "Echeverri", club: "River Plate", year: 2024, fame: 3, lo: 70, hi: 81, promessa: true },
  { name: "Enzo Fernández", club: "River Plate", year: 2022, fame: 3, lo: 70, hi: 81, promessa: true },
  { name: "Valentín Barco", club: "Boca Juniors", year: 2023, fame: 3, lo: 70, hi: 81, promessa: true },
  { name: "Zenón", club: "Boca Juniors", year: 2024, fame: 3, lo: 70, hi: 81, promessa: true },
  { name: "Cristian Medina", club: "Boca Juniors", year: 2023, fame: 3, lo: 70, hi: 81, promessa: true },
  { name: "Thiago Almada", club: "Atlanta United", year: 2022, fame: 3, lo: 70, hi: 81, promessa: true },
  { name: "Reus", club: "LA Galaxy", year: 2025, fame: 1, lo: 55, hi: 66 },
  { name: "Forsberg", club: "New York Red Bulls", year: 2024, fame: 1, lo: 55, hi: 66 },
  { name: "Jordan Henderson", club: "Al-Ettifaq", year: 2023, fame: 1, lo: 55, hi: 66 },
  { name: "Shaqiri", club: "Chicago Fire", year: 2022, fame: 1, lo: 55, hi: 66 },
  { name: "Guardado", club: "León", year: 2024, fame: 1, lo: 55, hi: 66 },
  { name: "Edwin Cardona", club: "Racing", year: 2023, fame: 1, lo: 55, hi: 66 },
]
const L51_WORLD_ATA: C[] = [
  { name: "Son Heung-min", club: "LAFC", year: 2025, fame: 4, lo: 80, hi: 89 },
  { name: "Julián Álvarez", club: "River Plate", year: 2022, fame: 4, lo: 80, hi: 89 },
  { name: "Thomas Müller", club: "Vancouver Whitecaps", year: 2025, fame: 3, lo: 70, hi: 79 },
  { name: "Bouanga", club: "LAFC", year: 2023, fame: 3, lo: 68, hi: 78 },
  { name: "Merentiel", club: "Boca Juniors", year: 2024, fame: 3, lo: 68, hi: 78 },
  { name: "Hamdallah", club: "Al-Ittihad", year: 2023, fame: 3, lo: 68, hi: 78 },
  { name: "Ighalo", club: "Al-Hilal", year: 2022, fame: 3, lo: 68, hi: 78 },
  { name: "Berterame", club: "Monterrey", year: 2024, fame: 3, lo: 68, hi: 78 },
  { name: "Driussi", club: "Austin FC", year: 2023, fame: 3, lo: 68, hi: 78 },
  { name: "Facundo Torres", club: "Orlando City", year: 2024, fame: 3, lo: 68, hi: 78 },
  { name: "Marega", club: "Al-Hilal", year: 2022, fame: 1, lo: 55, hi: 66 },
  { name: "Benteke", club: "DC United", year: 2024, fame: 1, lo: 55, hi: 66 },
  { name: "Bernardeschi", club: "Toronto", year: 2023, fame: 1, lo: 55, hi: 66 },
  { name: "Carrasco", club: "Al-Shabab", year: 2024, fame: 1, lo: 55, hi: 66 },
]
export const CATALOG_WORLD: Record<Sector, C[]> = { GOL: [...GOL_WORLD, ...NOVOS_WORLD_GOL, ...L24_WORLD_GOL, ...L32_WORLD_GOL, ...L35_WORLD_GOL, ...L38_WORLD_GOL, ...L40_WORLD_GOL, ...L42_WORLD_GOL, ...L45_WORLD_GOL, ...L48_WORLD_GOL, ...L49_WORLD_GOL, ...L50_WORLD_GOL, ...L51_WORLD_GOL], LAT: [...LAT_WORLD, ...NOVOS_WORLD_LAT, ...L24_WORLD_LAT, ...L32_WORLD_LAT, ...L40_WORLD_LAT, ...L42_WORLD_LAT, ...L45_WORLD_LAT, ...L49_WORLD_LAT, ...L50_WORLD_LAT, ...L51_WORLD_LAT], ZAG: [...ZAG_WORLD, ...NOVOS_WORLD_ZAG, ...L24_WORLD_ZAG, ...L32_WORLD_ZAG, ...L35_WORLD_ZAG, ...L40_WORLD_ZAG, ...L42_WORLD_ZAG, ...L45_WORLD_ZAG, ...L50_WORLD_ZAG, ...L51_WORLD_ZAG], MEI: [...MEI_WORLD, ...NOVOS_WORLD_MEI, ...L24_WORLD_MEI, ...L32_WORLD_MEI, ...L35_WORLD_MEI, ...L38_WORLD_MEI, ...L40_WORLD_MEI, ...L42_WORLD_MEI, ...L44_WORLD_MEI, ...L45_WORLD_MEI, ...L49_WORLD_MEI, ...L50_WORLD_MEI, ...L51_WORLD_MEI], ATA: [...ATA_WORLD, ...NOVOS_WORLD_ATA, ...L24_WORLD_ATA, ...L28_WORLD_ATA, ...L29_WORLD_ATA, ...L32_WORLD_ATA, ...L35_WORLD_ATA, ...L37_WORLD_ATA, ...L38_WORLD_ATA, ...L39_WORLD_ATA, ...L40_WORLD_ATA, ...L42_WORLD_ATA, ...L45_WORLD_ATA, ...L49_WORLD_ATA, ...L50_WORLD_ATA, ...L51_WORLD_ATA] }

// ─── BARALHO COMBINADO: TRÊS baralhos juntos (BR + Europa + Resto do Mundo) ──
// A CARREIRA usa sempre este (mais cartas reais = menos perna-de-pau preenchendo).
// No RÁPIDO (offline/online) ele é a opção "Todos juntos" — o baralho Mundo NUNCA
// entra sozinho nos modos rápidos (tem poucas cartas), só somado aos outros.
// Nomes repetidos entre baralhos são auges DIFERENTES (Kaká SP × Kaká Milan) — é
// desejado: viram cartas distintas.
export const CATALOG_BOTH: Record<Sector, C[]> = {
  GOL: [...CATALOG.GOL, ...CATALOG_EU.GOL, ...CATALOG_WORLD.GOL],
  LAT: [...CATALOG.LAT, ...CATALOG_EU.LAT, ...CATALOG_WORLD.LAT],
  ZAG: [...CATALOG.ZAG, ...CATALOG_EU.ZAG, ...CATALOG_WORLD.ZAG],
  MEI: [...CATALOG.MEI, ...CATALOG_EU.MEI, ...CATALOG_WORLD.MEI],
  ATA: [...CATALOG.ATA, ...CATALOG_EU.ATA, ...CATALOG_WORLD.ATA],
}

// nomes marcados como PROMESSA — última rede do `ehPromessa()` (ver lá embaixo, do
// lado do `clubCanon`). ⚠️ SÓ nome que tem UMA carta no baralho inteiro entra: nome
// repetido (Dani Alves, Kaká…) tem que ser resolvido pelo trio nome|clube|ano,
// senão a carta de LENDA vira PROMESSA roxa (bug que o Diego pegou em 13/09).
// 🌎 e agora o baralho do MUNDO entra na conta — ficava de fora, então promessa de
// lá (Gilberto Mora, Takefusa Kubo) nunca ganhava o 💎 sem o flag.
export const PROMESSA_SET = (() => {
  const todas = [...Object.values(CATALOG).flat(), ...Object.values(CATALOG_EU).flat(), ...Object.values(CATALOG_WORLD).flat()]
  const quantas = new Map<string, number>()
  for (const c of todas) quantas.set(c.name, (quantas.get(c.name) ?? 0) + 1)
  return new Set(todas.filter(c => c.promessa && quantas.get(c.name) === 1).map(c => c.name))
})()

// ─── Incógnitas: SÓ como último recurso, quando o catálogo real de uma
// posição se esgota (salas online gigantes, com muitos bots preenchendo
// a tabela, precisam de mais gente do que os jogadores reais que temos).
// Nunca aparecem no leilão dos humanos — o baralho do leilão é montado
// primeiro, então pega os reais antes dos bots. Algumas escondem joias.
const INC_FIRST = ['Valdir', 'Josimar', 'Cleiton', 'Ednaldo', 'Wanderson', 'Gonçalves', 'Íris', 'Baltemar', 'Osmarino', 'Delei', 'Nivaldo', 'Juraci', 'Aloísio', 'Ademilson', 'Zé Roberto', 'Toninho', 'Gersinho', 'Maurício', 'Índio', 'Fumagalli']
const INC_NICK = ['da Ilha', 'Perna Torta', 'Bola Sete', 'do Sertão', 'Trovoada', 'Canela Fina', 'Pé de Ferro', 'Maestro', 'Furacão', 'da Baixada', 'Gaúcho', 'Paraíba', 'Matuto', 'Serrano', 'do Brejo', 'Cigano', 'Foguete', 'Peixe Frito', 'da Várzea', 'Bicudo']
const INC_CLUBS = ['Operário', 'Treze', 'Caldense', 'Ypiranga', 'Ferroviário', 'Uberlândia', 'Anapolina', 'Itabaiana', 'River-PI', 'Sergipe', 'Central-PE', 'Mixto', 'Rio Branco', 'Olaria', 'Bangu', 'Portuguesa', 'Inter de Limeira', 'União São João', 'Tuna Luso', 'XV de Piracicaba']

// 🏀 versão STREETBALL das incógnitas (só o basquete usa): lendas de quadra de
// rua, jogadas em praças FAMOSAS de verdade (Rucker Park, Venice Beach…). É o
// espelho da várzea do futebol — o desconhecido em que você aposta às cegas na
// base (Street League). NUNCA entra no futebol (o flag `nba` só vem do basquete).
const INC_FIRST_NBA = ['Tyrone', 'Jamal', 'DeShawn', 'Marcus', 'Reggie', 'Antoine', 'Rashad', 'Terrell', 'Lamar', 'Cedric', 'Darius', 'Marquis', 'Tyreke', 'Jermaine', 'Kwame', 'Malik', 'Trey', 'Deon', 'Devonte', 'Rasheed']
const INC_NICK_NBA = ['Buckets', 'Hops', 'Crossover', 'Downtown', 'Splash', 'Handles', 'Slim', 'And-One', 'Skywalker', 'Playground', 'Blacktop', 'Half-Court', 'Franchise', 'Money', 'Deadeye', 'Ankles', 'Air', 'Cash', 'The Truth', 'Rim Rocker']
const INC_CLUBS_NBA = ['Rucker Park', 'Venice Beach', 'The Cage', 'Dyckman', 'Goodman League', 'Drew League', 'Barry Farm', 'Nike Pro City', 'King Towers', 'Gersh Park', 'West 4th St', 'Kingdome', 'Tri-State', 'Baisley Park', 'Sole in the Hole', 'Watts', 'Compton Rec', 'Oakland Rec', 'St. Mary', 'Hunter College']

export function makeIncognita(pos: Sector, idx: number, gem: boolean, rng: () => number, salt = '', nba = false): Card {
  const lo = gem ? 72 + Math.floor(rng() * 6) : 46 + Math.floor(rng() * 12)
  const width = 12 + Math.floor(rng() * 7)
  const hi = Math.min(93, lo + width)
  const first = nba ? INC_FIRST_NBA : INC_FIRST
  const nick = nba ? INC_NICK_NBA : INC_NICK
  const clubs = nba ? INC_CLUBS_NBA : INC_CLUBS
  const name = `${first[Math.floor(rng() * first.length)]} ${nick[Math.floor(rng() * nick.length)]}`
  const club = clubs[Math.floor(rng() * clubs.length)]
  const year = nba ? 1998 + Math.floor(rng() * 26) : 1968 + Math.floor(rng() * 40)
  return { id: `inc-${pos}-${idx}${salt ? `-${salt}` : ''}`, name, club, year, pos, fame: 1, lo, hi, fake: true }
}

// ─── Nomes de técnicos CPU e times ───────────────────────────────────
export const CPU_MANAGERS = [
  { name: 'Tonhão', team: 'Tonhão FC' },
  { name: 'PC Magrão', team: 'Magrão EC' },
  { name: 'Biriba', team: 'Biriba United' },
  { name: 'Zé Colmeia', team: 'Zé Colmeia' },
  { name: 'Painitto', team: 'Painitto FC' },
  { name: 'Marcão Pelado', team: 'Pelado FR' },
  { name: 'Casa de Vó', team: 'Casa de Vó' },
  { name: 'Neguinho do Apito', team: 'FC Galáticos' },
  { name: 'Bilu Tetéia', team: 'Tetéia SAF' },
  { name: 'Dedé Bigode', team: 'Bigode FC' },
  { name: 'Adãozinho', team: 'Adão Esporte' },
  { name: 'Cabeção da Vila', team: 'Paris São Geraldo' },
  { name: 'Duda Fortuna', team: 'Fortuna SAF' },
  { name: 'Miúdo do Gol', team: 'Miúdo EC' },
  { name: 'Serjão', team: 'Serjão SAF' },
  { name: 'Robertão', team: 'Robertão United' },
  { name: 'Sinhozinho', team: 'Sinhô Futebol' },
  { name: 'Tico do Bar', team: 'Tico do Bar FR' },
  { name: 'Xandão da Bola', team: 'Xandão EC' },
  { name: 'Waguinho Pipa', team: 'Fatality FC' },
  { name: 'Gugu Canela', team: 'Canela EC' },
  { name: 'Baixinho da Kombi', team: 'Kombi United' },
  { name: 'Zé Ruela', team: 'Neymarzetti' }, // ⚽ clube BATIZADO (time do Diego, dono do jogo — ex-Paixandu)
  { name: 'Toninho Grelha', team: 'Grelha SAF' },
  { name: 'Vavá Peteca', team: 'Peteca FR' },
  { name: 'Nininho', team: 'Nininho EC' },
  { name: 'Careca do Posto', team: 'Posto 7 FC' },
  { name: 'Dão da Feira', team: 'Feira Nova FR' },
  { name: 'Juca Trovão', team: 'Trovão SAF' },
  { name: 'Mão de Onça', team: 'Onça Parda EC' },
  { name: 'Piu do Grêmio', team: 'Barcenite FC' },
  { name: 'Beto Foguete', team: 'Foguete FC' },
  { name: 'Lelê da Serra', team: 'Serra Azul FR' },
  { name: 'Cabelo de Fogo', team: 'Fogaréu EC' },
  { name: 'Zorra Total FC', team: 'Zorra FC' },
  { name: 'Tião Bagre', team: 'Bagre do Rio' },
  { name: 'Nego do Xote', team: 'Mano Paulista' },
  { name: 'Val do Buraco', team: 'São Luiz FC' }, // ⚽ clube BATIZADO (gabrielnegreirosamaral99) — a reserva carrega o nome ATUAL, senão o clube aparecia 2× na mesma temporada
  { name: 'Zé do Caixote', team: 'La Bestia Negra' }, // ⚽ clube BATIZADO por apoiador (eltonfrossard45 — La Bestia Negra, ex-River Prato)
  { name: 'Zé Chapéu', team: 'Brodeiragem' },
]

// ─── Pirâmide da carreira: cada divisão tem seu PRÓPRIO elenco de 20 times ──
// A "grandeza" sobe da D (várzea) até a A (elite). Os times circulam entre
// divisões conforme sobem/caem. D e C usam nossos folclóricos; B e A usam
// clubes fictícios "de gente grande" (inventados, não são paródia de reais).
export type CareerTeam = { name: string; team: string }

// ─── 🏷️ CARTAS RENOMEADAS (velho → novo, mesmo clube e ano) ───────────────
// Quando o NOME de uma carta muda no catálogo, o save de quem já tinha a carta continua com o nome
// velho — e o jogo passava a achar que eram DUAS pessoas: o catálogo "soltava" a carta de nome novo
// pra outro clube, e a mesma carta existia em dois elencos (Marcelo do Renaton, 13/10: ele tinha o
// "Marcelo Vieira" e o Leite de Verdade FC listou o "Marcelo" no leilão). O `sincronizaNiveis`
// (store.tsx) troca o nome velho pelo novo em todo save que abre e tira a cópia repetida.
// ⚠️ Mudou o nome de uma carta? ENTRA AQUI, senão o bug volta.
export const CARTAS_RENOMEADAS: [velho: string, novo: string, clube: string, ano: number][] = [
  ['Marcelo Vieira', 'Marcelo', 'Real Madrid', 2017], // 26/09: a carta virou só "Marcelo" (pedido do Diego)
]

// ─── Times RENOMEADOS (novo → velho) ─────────────────────────────────────
// Saves antigos guardam o nome da época (managers, colocações, caixa, títulos).
// Estas pontes deixam qualquer geração de save achar o time no nome atual.
// 🏷️ GRAFIAS ANTIGAS DE CLUBE (03/08 padronizou 35 cartas; saves de antes
// carregam a grafia velha). Sem este mapa, o jogo achava que "Edwin van der Sar
// | Manchester United" (save) e "Edwin van der Sar | Man United" (baralho) eram
// JOGADORES DIFERENTES — e entregava o mesmo cara de novo pra outro clube
// (relato 08/08: dois van der Sar no mesmo leilão). A identidade da carta agora
// passa por aqui.
export const CLUB_GRAFIA: Record<string, string> = {
  'Manchester United': 'Man United', 'Manchester City': 'Man City',
  'Inter de Milão': 'Inter', 'Bayer Leverkusen': 'Leverkusen',
  'Universidad de Chile': 'U. de Chile', // 01/10: Lote 40 unificou as cartas na grafia curta
  'Sporting CP': 'Sporting', 'Borussia Dortmund': 'Dortmund',
  'Suwon Bluewings': 'Suwon', 'Pohang': 'Pohang Steelers',
  'Olympique Marseille': 'Marseille', 'Schalke 04': 'Schalke',
  'FC Porto': 'Porto', 'Birmingham City': 'Birmingham',
  'Leicester City': 'Leicester', 'Bayern München': 'Bayern',
  'Olympique Lyon': 'Lyon',
  // 🏷️ 28/09 (Diego: *"o América do México você abreviou pra América apenas… parece que fosse o
  // América-RJ. Cuidado com abreviações"*). As cartas agora têm o nome INTEIRO; estas três linhas
  // só fazem save antigo (que guardou o nome curto) continuar batendo com o mesmo clube.
  'América': 'América do México', 'Vélez': 'Vélez Sarsfield', 'Guadalajara': 'Chivas',
  // o Athletico se chamava Atlético-PR até 2018: as cartas de 2002/2004 guardam o nome DA ÉPOCA, mas é o mesmo clube
  'Atlético-PR': 'Athletico-PR',
}
export const clubCanon = (club: string): string => CLUB_GRAFIA[club] ?? club

// ─── 💎 PROMESSA: a resposta é por CARTA, nunca por NOME ─────────────────────
// ⚠️ ACHADO DO DIEGO (13/09): *"Daniel Alves do Barcelona é lenda, Daniel Alves do
// Bahia é promessa. Kaká do Milan é lenda, Kaká do SP é promessa"*. O antigo
// `PROMESSA_SET` era um set de NOMES, então QUALQUER carta daquele nome que
// chegasse SEM o flag `promessa` era pintada de roxo 💎. E chega sem flag o tempo
// todo: a tabela `user_cards` (o álbum da nuvem) guarda só nome/clube/ano/pos/fame
// — não guarda `promessa`. Resultado no ar: a carta 👑 LENDA do Dani Alves do
// Barcelona e a do Kaká do Milan apareciam como 💎 PROMESSA no álbum, com a cor,
// o selo e os 💎💎💎 errados. Eram 12 cartas (2 lendas, 6 craques).
// Regra nova, na mesma linha do `FICHA_ATUAL` do store:
//   1º pelo trio nome|clube|ano (resposta definitiva, pros dois lados);
//   2º só pelo nome — e SÓ se aquele nome tiver UMA carta no baralho inteiro
//      (assim save velho com clube/ano de antes ainda acerta, sem contaminar
//      o outro auge da mesma pessoa).
const CARTAS_TODAS = [...Object.values(CATALOG).flat(), ...Object.values(CATALOG_EU).flat(), ...Object.values(CATALOG_WORLD).flat()]
const chaveCarta = (name: string, club: string, year: number) => `${name}|${clubCanon(club)}|${year}`
const PROMESSA_CARTA = new Set(CARTAS_TODAS.filter(c => c.promessa).map(c => chaveCarta(c.name, c.club, c.year)))
const CARTA_CONHECIDA = new Set(CARTAS_TODAS.map(c => chaveCarta(c.name, c.club, c.year)))
/** 💎 esta CARTA é promessa? Use sempre isto — nunca `PROMESSA_SET.has(nome)`. */
export function ehPromessa(c: { name: string; club?: string; year?: number; promessa?: boolean }): boolean {
  if (c.promessa != null) return !!c.promessa                       // o dado manda
  if (c.club != null && c.year != null) {
    const k = chaveCarta(c.name, c.club, c.year)
    if (PROMESSA_CARTA.has(k)) return true
    if (CARTA_CONHECIDA.has(k)) return false                        // é do baralho e NÃO é promessa: fim
  }
  return PROMESSA_SET.has(c.name)                                   // só nome único cai aqui
}

export const OLD_NAME: Record<string, string> = {
  'Chelsão da Massa FC': 'CRBebê', // 🦁 batismo do ccaonta (16/10): assumiu o assento da Série C que era do bot CRBebê — save antigo com CRBebê (ou Peteca FR, o nome mais velho) vira Chelsão da Massa FC ao abrir.
  'Inter Vale FC': 'Tetéia SAF', // 🥊⚫⚪ batismo do marcus.viniciuslopessantos79 (12/10): assumiu o assento da Série C que era do bot Tetéia SAF — save antigo com Tetéia SAF vira Inter Vale FC ao abrir. (O Tetéia SAF continua existindo na lista CPU_MANAGERS do jogo rápido; só o assento da pirâmide mudou de nome.)
  'Le Prince FC': 'Perna de Pau City', // 🐓👑 batismo do henriquejunger07 (08/10): assumiu o assento da Várzea que era do bot Perna de Pau City — save antigo com Perna de Pau City vira Le Prince FC ao abrir.
  'K9 FC': 'Meia-Boca FC', // 👑🧊 batismo do kelvinoliveiraandradeenunes (06/10): assumiu o assento da Várzea que era do bot Meia-Boca FC — save antigo com Meia-Boca FC vira K9 FC ao abrir.
  'Vasco SAF': 'Vasco da Grana', // ⚽🏴‍☠️ batismo do brunnodeluca90 (24/09): o Vasco da Grana (batismo sem dono, pedido do Diego em 03/08) virou Vasco SAF — save antigo chega no nome novo
  'Cruzeiro de Berretinho': 'Metrópole FC', // ⭐🐺 batismo do weslleygomes749 (25/09): assumiu o assento da Série D que era do bot Metrópole FC — save antigo com Metrópole FC vira Cruzeiro de Berretinho ao carregar
  'Milhaça FC': 'Real Bets', // ⚽ batismo do igormarquesn99: save antigo com Real Bets vira Milhaça FC ao carregar (24/08)
  'Napolitano': 'Canela EC', 'Ponte Branca': 'Grelha SAF', 'CRBebê': 'Peteca FR',
  'Semervilha': 'Posto 7 FC', 'Real Bets': 'Feira Nova FR', 'Goiaba FC': 'Onça Parda EC',
  'Leve-cuscuz': 'Foguete FC', 'Torta de Rã': 'Fogaréu EC', 'Astronáutico': 'Sinhô Futebol',
  'Inter Estadual': 'Bigode FC', 'Cuiabagre': 'Bagres do Rio', 'Santos Dumont': 'Tonhão FC',
  'Vieira FC': 'Prestígio FC', // 😈 batismo do felipe.vrod10 (03/10): assumiu o assento da Série D que era do bot Prestígio FC — save antigo com Prestígio FC vira Vieira FC ao abrir.
  'Gaviões SCCP': 'Zorra FC', // 🦅 batismo do kauealves584 (02/10): assumiu o assento da Série C que era do Zorra FC — save antigo com Zorra FC vira Gaviões SCCP ao abrir. (O Zorra FC continua existindo em CLASSIC_CLUBS; só o assento da pirâmide mudou de nome.)
  'El Mineiro': 'Brodeiragem', // 🐓 batismo do bastosmbc (27/09): assumiu o assento da Série C que era do Brodeiragem — save antigo com Brodeiragem vira El Mineiro ao abrir. (O Brodeiragem continua existindo na lista morta CPU_MANAGERS; só o assento da pirâmide mudou de nome.)
  'Pantera Negra FC': 'Miúdo EC', // 🐆👑 batismo do ericrabelo29 (20/09): assumiu o assento da Série C que era do Miúdo EC — save antigo com Miúdo EC vira Pantera Negra FC ao abrir. (O Miúdo do Gol continua existindo na lista morta CPU_MANAGERS; só o assento da pirâmide mudou de nome.)
  'Marreco FC': 'Inter Estadual', // ⚽ batismo do lucasigorbortoliniii: save antigo com Inter Estadual (ou Bigode FC) vira Marreco FC ao carregar
  'Império Samambaia': 'Cuiabagre', // ⚽ batismo do jorgericardo777: save antigo com Cuiabagre (ou Bagres do Rio) vira Império Samambaia ao carregar
  'Leão da Estradinha': 'Império Samambaia', // 🦁 REBATISMO do mesmo dono (23/08): o Império Samambaia virou Leão da Estradinha (Rio Branco-PR) — save antigo segue a corrente e chega no nome novo
  'Inter de Bailão': 'Alfacehh', // 🪩 RENOMEAÇÃO do mesmo dono (matheus223lms, 14/09): o Alfacehh virou Inter de Bailão. Save antigo segue a corrente (Athletico do Porto → Alfacehh → Inter de Bailão) e chega no nome novo.
  'Alfacehh': 'Athletico do Porto', // ⚽ batismo do matheus223lms: ele DESCEU pra Série B em 23/08 e passou a ocupar o assento do Athletico do Porto — save antigo com esse nome vira Alfacehh ao carregar
  'Pesadelo Verde FC': 'Zé Colmeia', // 🌑🐺 batismo do portaltech.ep (18/09): assumiu o assento da Série C que era do Zé Colmeia — save antigo com Zé Colmeia vira Pesadelo Verde FC ao abrir. (O Zé Colmeia continua existindo na lista morta CPU_MANAGERS; só o assento da pirâmide mudou de nome.)
  'Fridão FC': 'Casa de Vó', // 🐴 batismo do felipe.ofrida (16/09): assumiu o assento da Série C que era do Casa de Vó — save antigo com Casa de Vó vira Fridão FC ao abrir. (O Casa de Vó continua existindo na lista morta CPU_MANAGERS; só o assento da pirâmide mudou de nome.)
  'Monarca Tricolor': 'Excelsior SAF', // 👑⚪🔴⚫ batismo FUNDADOR do danieltorresreus (05/11): assumiu o assento da Série D que era do bot Excelsior SAF (o último bot sem dono da D) — save antigo com Excelsior SAF vira Monarca Tricolor ao abrir.
  'Paizão FC': 'Monarca EC', // 👑🎩 batismo FUNDADOR do enzocromero9 (30/10): assumiu o assento da Série D que era do bot Monarca EC — save antigo com Monarca EC vira Paizão FC ao abrir.
  'Piranhão FC': 'Continental Real', // 🐟🏛️ batismo FUNDADOR do bruno.cunha2007 (29/10): assumiu o assento da Série D que era do bot Continental Real — save antigo com Continental Real vira Piranhão FC ao abrir.
  'Milan Recifense': 'Dragão Imperial', // 🐆💜 batismo do danicorreafilho (05/11): assumiu o assento da Série D que era do bot Dragão Imperial — save antigo com Dragão Imperial vira Milan Recifense ao abrir.
  'Príncipe Rubro Negro': 'Aurora Suprema', // 👑🔴⚫ batismo do pedroglima50 (02/11): assumiu o assento da Série D que era do bot Aurora Suprema — save antigo com Aurora Suprema vira Príncipe Rubro Negro ao abrir.
  'Lulubaba FC': 'Fênix Dourada', // 🧤💛 batismo do lucasfonseca363 (29/10): assumiu o assento da Série D que era do bot Fênix Dourada — save antigo com Fênix Dourada vira Lulubaba FC ao abrir.
  'Leões da Tuf EC': 'Chuteira Rachada FC', // 🦁🇧🇷 batismo do sergioricardocf16 (14/11): assumiu o assento da Várzea que era do bot Chuteira Rachada FC.
  'Reffatti FC': 'Atlético Pelada', // 🎮👑 batismo do leoreffattig (15/11): assumiu o assento da Várzea que era do bot Atlético Pelada — save antigo com Atlético Pelada vira Reffatti FC ao abrir.
  'História dos Gigantes': 'Real Domingueira', // 🧔⚽ batismo do will.a.n (16/11): assumiu o assento da Várzea que era do bot Real Domingueira — save antigo com Real Domingueira vira História dos Gigantes ao abrir.
  'Ceará SP Club': 'Barcelona da Vila', // 👑⚫ batismo do lucasnicodemosqq (19/11): assumiu o assento da Várzea que era do bot Barcelona da Vila — save antigo com Barcelona da Vila vira Ceará SP Club ao abrir.
  'Império FC': 'Juventude do Churrasco', // 👑🦡 batismo do leodicasttro (20/11): assumiu o assento da Várzea que era do bot Juventude do Churrasco — save antigo com Juventude do Churrasco vira Império FC ao abrir.
  'Lavras FC': 'Canelada Real', // 🐆👑 26/11: batismo de lavrasfc.pro (exceção do Diego: mesma arte do Eight8 FC), no assento do bot Canelada Real
  'Eight8 FC': 'Galáticos do Bairro', // 🔁 25/11: era 'Lavras FC' (o dono renomeou; Lavras FC ficou livre e NÃO entra na corrente, senão quem criar um Lavras FC herdaria o escudo). 🐆👑 batismo do hugopereirabrito (16/11): assumiu o assento da Várzea que era do bot Galáticos do Bairro — save antigo com Galáticos do Bairro vira Lavras FC ao abrir.
  'Cabuloso JP': 'Descampado EC', // 🦊👑 batismo FUNDADOR do rafaelazevedo455 (21/11): assumiu o assento da Várzea que era do bot Descampado EC — save antigo com Descampado EC vira Cabuloso JP ao abrir.
  'Vila Yolanda FC': 'Boleiros da Brisa', // 🐷💚 batismo FUNDADOR do vf291204 (30/11): assumiu o assento da Várzea que era do bot Boleiros da Brisa — save antigo com Boleiros da Brisa vira Vila Yolanda FC ao abrir.
  'Sporting Alagoas': 'Campo de Terra SC', // 🦅💚 batismo do marcelinho77augusto77 (11/12): assumiu o assento da Várzea que era do bot Campo de Terra SC — save antigo com Campo de Terra SC vira Sporting Alagoas ao abrir.
  'Femininos FC': 'Society do Zé', // 👑🍷 batismo FUNDADOR do matheusferrettia (02/12): assumiu o assento da Várzea que era do bot Society do Zé — save antigo com Society do Zé vira Femininos FC ao abrir.
  'Sport Clube Betasso': 'Falta Técnica FC', // 🎸👑 batismo FUNDADOR do caiomooca2013 (23/11): assumiu o assento da Várzea que era do bot Falta Técnica FC — save antigo com Falta Técnica FC vira Sport Clube Betasso ao abrir.
  'Pirituba SF': 'Doze Contra Onze', // 🐸👑 batismo FUNDADOR do pedrosilveira0810 (23/11): assumiu o assento da Várzea que era do bot Doze Contra Onze — save antigo com Doze Contra Onze vira Pirituba SF ao abrir.
  'Tunaldo FC': 'Espeto Corrido FC', // ⚫⚓ batismo do faertes9 (22/11): assumiu o assento da Várzea que era do bot Espeto Corrido FC — save antigo com Espeto Corrido FC vira Tunaldo FC ao abrir.
  'Obelisko FC': 'Trave Torta EC', // 👁️👑 batismo FUNDADOR do felipefazzio (18/11): assumiu o assento da Várzea que era do bot Trave Torta EC — save antigo com Trave Torta EC vira Obelisko FC ao abrir.
  'Duarte FC': 'Ressaca United', // 🧤👑 batismo FUNDADOR do luizfelipeduarte212 (18/11): assumiu o assento da Várzea que era do bot Ressaca United — save antigo com Ressaca United vira Duarte FC ao abrir.
  'Cabritiiin F.C': 'Unidos da Resenha', // 🐐👑 batismo FUNDADOR do lucassaboia14 (13/11): assumiu o assento da Várzea que era do bot Unidos da Resenha — save antigo com Unidos da Resenha vira Cabritiiin F.C ao abrir.
  'dSouza FC': 'Kombi United', // 🐶💚 batismo FUNDADOR do alexandre12cdm (28/10): assumiu o assento da Série C que era do bot Kombi United — save antigo com Kombi United vira dSouza FC ao abrir. (O Kombi United continua no jogo rápido.)
  'Vila Esporte Clube': 'Imperador SAF', // ⭐🦁 batismo do oluisantonio.contato (27/10): assumiu o assento da Série D que era do bot Imperador SAF — save antigo com Imperador SAF vira Vila Esporte Clube ao abrir.
  'Neymar_FC': 'Galáxia EC', // 🐐👑 batismo do sheeryarie772 (21/10): assumiu o assento da Série D que era do bot Galáxia EC — save antigo com Galáxia EC vira Neymar FC ao abrir.
  'ComVerissimo FC': 'Soberano Nacional', // 🟢 batismo do cesar.verissimo27 (15/10): assumiu o assento da Série D que era do bot Soberano Nacional — save antigo com Soberano Nacional vira ComVerissimo FC ao abrir.
  'Internacional de Madrid': 'Adão Esporte', // 👑 batismo do matheusstefanello372 (14/09): assumiu o assento da Série C que era do Adão Esporte — save antigo com Adão Esporte vira Internacional de Madrid ao abrir. (O Adão Esporte continua existindo na lista morta CPU_MANAGERS; só o assento da pirâmide mudou de nome.)
  'Bonança SSFC': 'Torta de Rã', // 🔊 batismo do duselecta: assumiu o assento da Série C que era do Torta de Rã — save antigo com Torta de Rã (ou Fogaréu EC, o nome mais velho ainda) vira Bonança SSFC ao carregar (09/09)
  'Final Boss FC': 'Ponte Branca', // 🐂 batismo do gustavo99828: assumiu o assento da Série C que era do Ponte Branca — save antigo com Ponte Branca (ou Grelha SAF, o nome mais velho ainda) vira Final Boss FC ao carregar (05/09)
  'Sistematizados FC': 'Coliseu United', // 🎮 batismo do gaancaxd (07/09): assumiu o assento da Série D que era do Coliseu United — save antigo com Coliseu United vira Sistematizados FC ao abrir
  'Nova Eclipse FC': 'Zequinha SAF', // 🌑 batismo do jh9415474 (07/09): assumiu o assento da Série C que era do Zequinha SAF — save antigo com Zequinha SAF vira Nova Eclipse FC ao abrir
  'Stocco FC': 'Semervilha', // ⚡ batismo do stoccoassessoria: assumiu o assento da Série C que era do Semervilha — save antigo com Semervilha (ou Posto 7 FC, o nome mais velho ainda) vira Stocco FC ao carregar (04/09)
  'Corporação Capsule FC': 'Real Tabuleiro', // 🐉 batismo do contatovegetta14: assumiu o assento da Série B que era do Real Tabuleiro — save antigo com Real Tabuleiro vira Corporação Capsule FC ao carregar (03/09)
  'Jurubeba FC': 'Ferroviário do Sul', // 🧦 batismo do luizguilhermeps: assumiu o assento da Série B que era do Ferroviário do Sul — save antigo com Ferroviário do Sul vira Jurubeba FC ao carregar (02/09)
  'Esqueceram do Lluch FC': 'Litoral United', // 🏠 batismo do lluchmarcel81: assumiu o assento da Série B que era do Litoral United — save antigo com Litoral United vira Esqueceram do Lluch FC ao carregar (28/08)
  'Papão United Madrid': 'Santos Dumont', // ⚽ batismo do agrostinho88: assumiu o assento da Série D que era do Alfacehh — save antigo com Santos Dumont (ou Tonhão FC) vira Papão United Madrid ao carregar (23/08)
  'Theuzudo FC': 'Comercial do Norte', // ⚽ batismo do matheusfilipealves: save antigo com Comercial do Norte vira Theuzudo FC ao carregar (21/08)
  'São Luiz FC': 'Flamengo do Sertão', // ⚽ batismo do gabrielnegreirosamaral99: save antigo com Flamengo do Sertão vira São Luiz FC ao carregar (21/08)

  'Pardemeias': 'Tico do Bar FR', 'Livre-pool': 'Xandão EC',
  'White Thigs do GuGu': 'Astronáutico',
  'Nightfull FC': 'Pelado FR', // ⚽ batismo do Guilherme: em save antigo, o Pelado FR vira Nightfull FC ao carregar
  'Murriz FC': 'Robertão United', // ⚽ batismo do msb102010: save antigo com Robertão United vira Murriz FC ao carregar
  'Xurupitas FC': 'Tokyo City Esperion', // ⚽ 10/08 (Diego): o batismo do denilson.stifler10 virou XURUPITAS FC (ex-Tokyo City Esperion, ex-FC Galáticos) — porco/Palmeiras. Com FC pra bater com o nome que ele já usa na carreira/ranking.
  'Tokyo City Esperion': 'FC Galáticos', // ⚽ elo da corrente do denilson: FC Galáticos → Tokyo City Esperion → Xurupitas FC
  'Tôka10': 'Biriba United', // ⚽ batismo do ofc.toka10: save antigo com Biriba United vira Tôka10 ao carregar
  'Skyy FC': 'Fortuna SAF', // ⚽ batismo do matheusncruz1: save antigo com Fortuna SAF vira Skyy FC ao carregar
  'Sapekeiros FC': 'Pardemeias', // ⚽ batismo do tiosapeka: save antigo com Pardemeias vira Sapekeiros FC ao carregar (20/08)
  'Crias do Bigão': 'Ferroviária do Vale', // ⚽ batismo do giovannecastro784: save antigo com Ferroviária do Vale vira Crias do Bigão ao carregar (17/08)
  'SC Ferrari': 'Painitto FC', // ⚽ batismo do adriano.ferrari: save antigo com Painitto FC vira SC Ferrari ao carregar
  'Barcenite FC': 'Milanesa FC', // ⚽ batismo do ricardopessoafreire: save antigo com Milanesa FC vira Barcenite FC ao carregar
  'Bicho da Seda': 'Red Bull Diet', // ⚽ batismo do davisantana1312 (Davi) — mariposa. Corrente direta Red Bull Diet → Bicho da Seda (o elo "Xurupitas FC" saiu em 10/08: esse nome agora é do denilson).
  'Neymarzetti': 'Paixandu', // ⚽ time do Diego 09/08: save antigo com Paixandu vira Neymarzetti ao carregar
  'Manfré FC': 'Livre-pool', // ⚽ batismo do danielmanfre5: save antigo com Livre-pool (ou Xandão EC) vira Manfré FC ao carregar
  'La Bestia Negra': 'River Prato', // ⚽ batismo do eltonfrossard45: save antigo com River Prato vira La Bestia Negra ao carregar
  'Scorporila FC': 'Realeza FC', // ⚽ batismo do lucassrribeiroo2023: save antigo com Realeza FC vira Scorporila FC ao carregar
  'Deportivo Montreal': 'Titan Capital', // ⚽ batismo do nevesgabriel95: save antigo com Titan Capital vira Deportivo Montreal ao carregar
  // 🔁 02/10: 'Marolados FC' ← 'Real Madruga' SAIU. "Real Madruga" virou batismo de OUTRO dono
  // (luck.45, Série A); se o mapa ficasse, o clube novo viraria Marolados ao carregar.
  'Remoçada': 'Olimpo FC', // ⚽ batismo do luiz.maia.luiz: save antigo com Olimpo FC vira Remoçada ao carregar
  'Seven City': 'Seven FC', // ⚽ 15/08: o nome certo é Seven CITY (o "Seven FC" ficou no ar por ~1h); quem pegou o nome errado vira Seven City ao carregar
  'Seven FC': 'Apogeu FC', // ⚽ batismo do glaucomiranda: elo da corrente Apogeu FC → Seven FC → Seven City
  'Tricolor do Arruda': 'Legado EC', // ⚽ batismo do souzact12: save antigo com Legado EC vira Tricolor do Arruda ao carregar
  'Tricolor do Arruda FC': 'Tricolor do Arruda', // ⚽ 16/08: o nome certo é com FC no fim (o "Tricolor do Arruda" pelado ficou no ar por ~1h); elo da corrente Legado EC → Tricolor do Arruda → Tricolor do Arruda FC
  'Coringas do Diniz': 'Vanguarda Nacional', // ⚽ batismo do lucas_calefi: save antigo com Vanguarda Nacional vira Coringas do Diniz ao carregar (16/08)
  'Nata de SP': 'Paris São Geraldo', // ⚽ batismo do pedrinhocamisa8: save antigo com Paris São Geraldo vira Nata de SP ao carregar (17/08)
}
// corrente de nomes antigos: 'White Thigs do GuGu' → ['Astronáutico', 'Sinhô Futebol']
export const oldChain = (name: string): string[] => {
  const out: string[] = []
  let n: string | undefined = OLD_NAME[name]
  while (n && !out.includes(n)) { out.push(n); n = OLD_NAME[n] }
  return out
}
// caminho inverso: dado um nome VELHO, devolve o nome ATUAL do time
const NEW_OF: Record<string, string> = {}
for (const k in OLD_NAME) NEW_OF[OLD_NAME[k]] = k
export const newestTeamName = (name: string): string => {
  let n = name, hops = 0
  while (NEW_OF[n] && hops++ < 8) n = NEW_OF[n]
  return n
}


// 🌱 TIMES DA VÁRZEA (Fase 2 da escada — carreira nova, teste do Diego): os
// bots de preenchimento da sala na divisão V. Nomes 100% zoeira de peladão.
// 🌱 nomes dos CRIAS DA BASE (contratos: tapa-buraco quando o técnico deixa um
// jogador ir). Cada entrada na carreira usa um nome NOVO (o jogo não repete).
export const CRIA_NOMES = ['Zezinho', 'Guri', 'Pituquinha', 'Neneca', 'Cabecinha', 'Juninho Pipoca', 'Toquinho', 'Buiú', 'Sapinho', 'Carequinha', 'Foguinho', 'Pezão', 'Miudinho', 'Bidu', 'Cotoco', 'Mirim', 'Formiguinha', 'Pintinho', 'Grilo', 'Peninha', 'Xandoca', 'Tonhinho', 'Ratinho', 'Biscoito', 'Chulé', 'Fubá', 'Pipoquinha', 'Zé Pequeno da Base', 'Canelinha', 'Tampinha']
// 🌱 APELIDO DE VÁRZEA em vez de NÚMERO (Diego 15/09). Palavras dele: *"não gostei desses
// nomes Cotoco 33, Pimentinha 25, não ficou bom desse jeito, parecem robôs pow… até porque
// o jogador não foi vendido do time, ele é o mesmo da base de sempre"*.
// Ele tinha razão: acabados os 30 nomes, o código colava o CONTADOR no fim — era a
// engrenagem aparecendo na cara de quem joga. Agora o guri ganha apelido, como todo
// moleque de campinho: "Cotoco da Vila", "Pimentinha Foguete".
// 📏 Só nomes de UMA palavra entram na combinação (senão sai "Zé Pequeno da Base do
// Morro"), o que dá 28 × 24 = 672 nomes antes de qualquer número — ou seja, nunca.
export const CRIA_APELIDOS = [
  'da Vila', 'do Morro', 'do Campinho', 'da Ponte', 'do Beco', 'da Pracinha',
  'da Várzea', 'do Areião', 'da Quebrada', 'do Bairro', 'da Lagoa', 'do Matinho',
  'Canhoto', 'Foguete', 'Ligeiro', 'Teimoso', 'Danado', 'Bala', 'Raio',
  'Peixinho', 'Sombra', 'Carrapato', 'Chicote', 'Trovão',
]

export const VARZEA_TEAMS: CareerTeam[] = [
  { name: 'Lucas', team: 'Cabritiiin F.C' }, // 🐐👑 clube BATIZADO por apoiador (lucassaboia14 — Cabritiiin F.C, ex-Unidos da Resenha, Várzea; plano FUNDADOR nº101 + sócio nº89; coração CEARÁ; escudo do bode de coroa e óculos escuros, mascote O Cabritiiin; azul #0159C7 + branco #F6F6F6 MEDIDOS na camisa, 13/11). `OLD_NAME` leva save antigo pro nome novo. ⚠️ Memória do repo: no POST não se diz de quem era o assento (regra 05/09).
  { name: 'Sérgio', team: 'Leões da Tuf EC' }, // 🦁🇧🇷 clube BATIZADO por apoiador (sergioricardocf16 — Leões da Tuf EC, ex-Chuteira Rachada FC e ex-EhuLaion FC, Várzea; batismo dado pelo Diego; sócio nº90; escudo do leão de boné fazendo o L, mascote O Leão da Tuf; branco #FEFEFE + vermelho #E90201 MEDIDOS na camisa, 14/11). `OLD_NAME` leva save antigo pro nome novo. ⚠️ Memória do repo: no POST não se diz de quem era o assento (regra 05/09).
  { name: 'Leo', team: 'Reffatti FC' }, // 🎮👑 clube BATIZADO por apoiador (leoreffattig — Reffatti FC, ex-Atlético Pelada, Várzea; batismo; sócio nº91; escudo do streamer de boné, fone e coroa apontando, mascote O Reffatti; branco #F9F4FB + verde-neon #2AF604 MEDIDOS na camisa, 15/11). `OLD_NAME` leva save antigo pro nome novo. ⚠️ Memória do repo: no POST não se diz de quem era o assento (regra 05/09).
  { name: 'Hugo', team: 'Eight8 FC' }, // 🔁 25/11: ex-Lavras FC (renomeado pelo dono). // 🐆👑 clube BATIZADO por apoiador (hugopereirabrito — Lavras FC, ex-Galáticos do Bairro, Várzea; batismo; escudo preto e dourado da pantera, mascote A Pantera; preto #0A0806 + dourado #F3AD03 MEDIDOS na camisa, 16/11).
  { name: 'Will', team: 'História dos Gigantes' }, // 🧔⚽ clube BATIZADO por apoiador (will.a.n — História dos Gigantes, ex-Real Domingueira, Várzea; batismo; escudo da bola de capotão 'do futebol', mascote O Vovô Gigante; creme #FEE9BD + marrom #7A2B06 MEDIDOS na camisa, 16/11). ⚠️ No POST não se diz de quem era o assento (regra 05/09).
  { name: 'Felipe', team: 'Duarte FC' }, // 🧤👑 clube BATIZADO por apoiador (luizfelipeduarte212 — Duarte FC, ex-Ressaca United, Várzea; plano FUNDADOR nº102 + sócio nº94; coração ATLÉTICO MINEIRO; escudo do goleiro de luva erguida com o galo, mascote O Paredão; preto #101010 + branco #F1F1F0 MEDIDOS na camisa, dourado de 3ª cor, 18/11). `OLD_NAME` leva save antigo pro nome novo. ⚠️ Memória do repo: no POST não se diz de quem era o assento (regra 05/09).
  { name: 'Felipe', team: 'Obelisko FC' }, // 👁️👑 clube BATIZADO por apoiador (felipefazzio — Obelisko FC, ex-Trave Torta EC, Várzea; plano FUNDADOR nº103 + sócio nº95; coração FLAMENGO; escudo do colosso azul com moldura dourada e o Olho de Hórus, faixa ATORMENTADOR; mascote O Atormentador; preto #0F0E18 + roxo #862EE0 MEDIDOS na camisa, azul de 3ª cor, 18/11). `OLD_NAME` leva save antigo pro nome novo. ⚠️ Memória do repo: no POST não se diz de quem era o assento (regra 05/09).
  { name: 'Lucas', team: 'Ceará SP Club' }, // 👑⚫ clube BATIZADO por apoiador (lucasnicodemosqq — Ceará SP Club, ex-Barcelona da Vila, Várzea; batismo; escudo com coroa e o farol, mascote O Rei de camisa listrada; preto #060606 + branco #F3F4F4 MEDIDOS na camisa, azul #0863E9 de 3ª cor, 19/11). ⚠️ No POST não se diz de quem era o assento (regra 05/09).
  { name: 'Leo', team: 'Império FC' }, // 👑🦡 clube BATIZADO por apoiador (leodicasttro — Império FC, ex-Juventude do Churrasco, Várzea; batismo; coração ATLÉTICO-MG; escudo com coroa, o texugo do mel e o castelo; mascote O Texugo Rei; branco #F8F3F0 + preto #0A0703 MEDIDOS na camisa, dourado #F1AD10 de 3ª cor, 20/11). ⚠️ No POST não se diz de quem era o assento (regra 05/09).
  { name: 'Kelvin', team: 'K9 FC' }, // 👑🧊 clube BATIZADO por apoiador (kelvinoliveiraandradeenunes — K9 FC, ex-Meia-Boca FC, Várzea; escudo com coroa e gelo, mascote O Rei K9; branco #E5E8F3 + azul #0723B4 MEDIDOS na camisa do dono; Lenda + fundador nº85, 06/10). ⚠️ Memória do repo: no POST não se diz de quem era o assento (regra 05/09).
  { name: 'Chinesinho', team: 'Le Prince FC' }, // 🐓👑 clube BATIZADO por apoiador (henriquejunger07 — Le Prince FC, ex-Perna de Pau City, Várzea; escudo listrado com o galo de coroa, mascote O Galo Rei surfando no lobo; preto #0F0E0D + branco #E6E2DD MEDIDOS na camisa do dono; Lenda + fundador nº87 + sócio nº68, 08/10). ⚠️ Memória do repo: no POST não se diz de quem era o assento (regra 05/09).
  { name: 'Russo', team: 'Várzea Legends' },
  { name: 'Rafael', team: 'Cabuloso JP' }, // 🦊👑 clube BATIZADO por apoiador (rafaelazevedo455 — Cabuloso JP, ex-Descampado EC, Várzea; plano FUNDADOR nº104 + sócio nº98; coração CRUZEIRO; escudo azul com coroa, a raposa e as estrelas do Cruzeiro do Sul; mascote A Raposa Cabulosa; azul #00208C + branco #EFEEF0 MEDIDOS na camisa, 21/11). ⚠️ No POST não se diz de quem era o assento (regra 05/09).
  { name: 'Tunaldo', team: 'Tunaldo FC' }, // ⚫⚓ clube BATIZADO por apoiador (faertes9 — Tunaldo FC, ex-Espeto Corrido FC, Várzea; batismo; coração CORINTHIANS; escudo preto e prata com coroa, o Tunaldo de boné dos Gaviões e a âncora; mascote O Craque Tunaldo; preto #0F0F0F + cinza #706F6F MEDIDOS na camisa, 22/11)
  { name: 'Matheus', team: 'Femininos FC' }, // 👑🍷 clube BATIZADO por apoiador (matheusferrettia — Femininos FC, ex-Society do Zé, Várzea; plano FUNDADOR nº108 + sócio nº104, manual pelo Diego; escudo preto e dourado com coroa, a mesa da ceia e a bola; mascote O Pensador; preto #140F0B + dourado #F8B703 MEDIDOS na camisa, 02/12). ⚠️ No POST não se diz de quem era o assento (regra 05/09).
  { name: 'Marcelo', team: 'Sporting Alagoas' }, // 🦅💚 clube BATIZADO por apoiador (marcelinho77augusto77 — Sporting Alagoas "SCA", ex-Campo de Terra SC, Várzea; Batismo de 11/12 por Pix, sem número de fundador; escudo verde com o leão dourado; mascote a Águia do SCA; verde-escuro #013311 + verde-claro #10B810 MEDIDOS na camisa; coração Palmeiras). ⚠️ No POST não se diz de quem era o assento (regra 05/09).
  { name: 'Gobato', team: 'Vila Yolanda FC' }, // 🐷💚 clube BATIZADO por apoiador (vf291204 — Vila Yolanda FC, ex-Boleiros da Brisa, Várzea; plano FUNDADOR nº107 + sócio nº103; coração PALMEIRAS; escudo verde com a estrela vermelha e o P; mascote Gobato; verde #025221 + branco #F2F2F1 MEDIDOS na camisa, 30/11). ⚠️ No POST não se diz de quem era o assento (regra 05/09).
  { name: 'Lavras', team: 'Lavras FC' }, // 🐆👑 clube BATIZADO por apoiador (lavrasfc.pro — Lavras FC, ex-Canelada Real, Várzea; batismo, 26/11). Exceção do Diego: mesma arte (escudo/Pantera/manto) do Eight8 FC.
  { name: 'Beto', team: 'Sport Clube Betasso' }, // 🎸👑 clube BATIZADO por apoiador (caiomooca2013 — Sport Clube Betasso, ex-Falta Técnica FC, Várzea; plano FUNDADOR nº106 + sócio nº101; coração CORINTHIANS / Juventus-SP; escudo grená com o Beto, a lata e o violão; mascote Apenas um Beto; grená #890329 + branco #F7F4F4)
  { name: 'Pedro', team: 'Pirituba SF' }, // 🐸👑 clube BATIZADO por apoiador (pedrosilveira0810 — Pirituba SF, ex-Doze Contra Onze, Várzea; plano FUNDADOR nº105 + sócio nº100; coração CORINTHIANS; escudo azul e rosa com coroa e o Pererecão de boné; mascote Pererecão; azul #0199F6 + rosa #FC22BC)
]
// times EXTRAS de Série D (só na escada): completam a D quando rivais escolhidos
// pelo usuário "ocupam" nomes da lista D original (eles começam na Várzea junto).
export const EXTRA_D_TEAMS: CareerTeam[] = [
  { name: 'Chico', team: 'Ferroviário da Serra' },
  { name: 'Waldir', team: 'Operário do Sul' },
  { name: 'Tonho', team: 'Comercial da Baixada' },
  { name: 'Serjão', team: 'Nacional do Agreste' },
  { name: 'Piru', team: 'Independente do Norte' },
  { name: 'Caco', team: 'Esportivo da Colônia' },
  { name: 'Nando', team: 'União da Fronteira' },
  { name: 'Beto', team: 'Guarani do Cerrado' },
  { name: 'Lelo', team: 'Marítimo da Ilha' },
  { name: 'Duda', team: 'Rural EC' },
  // ⬇️ 04/09 — OS 32 QUE FALTAVAM. **Sem eles a Série A ficava com 11 times.**
  // Relato do Gabriel Pena: *"no modo carreira a série A está bugada pra mim, só
  // tem 11 times. E em várias das 38 rodadas... fica parada como se tivesse
  // simulando o jogo, mas não tem jogo"*.
  //
  // POR QUE 11, exatamente: numa carreira solo os 19 bots da sua liga são
  // batizados com os nomes dos clubes da ELITE (`TIMES_ELITE` = Série A). Esses
  // nomes ficam OCUPADOS, então a Série A de verdade precisa se completar com
  // RESERVAS. Sobrava 1 clube da elite + os 10 reservas de então = **11**. A conta
  // batia exata com o print dele.
  //
  // Isto passou a valer em **30/08**, quando a Série A e a Série D trocaram de
  // times (ver o aviso logo abaixo): antes os extras completavam a D, que precisava
  // de pouca gente; depois passaram a completar a A, que precisa de ~20. A lista
  // não cresceu junto — foi esse o furo.
  //
  // ⚠️ REGRA PRA QUEM MEXER AQUI: esta lista tem que ter **20 nomes livres a mais**
  // do que o pior caso de colisão, senão alguma divisão fecha com menos de 20 e o
  // calendário de 38 rodadas passa a ter rodada VAZIA (a tela anima e não sai jogo).
  // O `scripts/checa-piramide.mjs` confere isso sozinho — rode antes de commitar.
  { name: 'Zezinho', team: 'Portuária do Cais' },
  { name: 'Peninha', team: 'Esperança do Vale' },
  { name: 'Ratinho', team: 'Recreativo do Porto' },
  { name: 'Xexéu', team: 'Cultural do Planalto' },
  { name: 'Bigodinho', team: 'Estrela do Litoral' },
  { name: 'Pinduca', team: 'Bandeirante do Oeste' },
  { name: 'Juca', team: 'Ipiranga da Mata' },
  { name: 'Dedeco', team: 'Sete de Abril FC' },
  { name: 'Chicão', team: 'Comercial do Trilho' },
  { name: 'Tião', team: 'Primavera do Sul' },
  { name: 'Baleia', team: 'Aliança do Sertão' },
  { name: 'Sabiá', team: 'Trem Bala EC' },
  { name: 'Marreta', team: 'Palmeira do Riacho' },
  { name: 'Girafa', team: 'Radiante FC' },
  { name: 'Bagre', team: 'Boa Sorte EC' },
  { name: 'Foguinho', team: 'Tupi do Cerrado' },
  { name: 'Pipoca', team: 'Andorinha FC' },
  { name: 'Bolinha', team: 'Serrano do Norte' },
  { name: 'Gordinho', team: 'Grêmio do Riacho' },
  { name: 'Nenê', team: 'Vila Rica EC' },
  { name: 'Pardal', team: 'Atlético do Brejo' },
  { name: 'Corujão', team: 'Progresso da Barra' },
  { name: 'Tatu', team: 'Colonial do Campo' },
  { name: 'Melão', team: 'Rondon FC' },
  { name: 'Sardinha', team: 'Ferroviária do Trilho' },
  { name: 'Coió', team: 'Usina Velha FC' },
  { name: 'Piaba', team: 'Nacional da Ponte' },
  { name: 'Quebranto', team: 'Beira-Mar do Norte' },
  { name: 'Mangaba', team: 'Real Capivara' },
  { name: 'Jiló', team: 'Lagoa Seca FC' },
  { name: 'Catuaba', team: 'Independente do Vale' },
  { name: 'Pé de Anjo', team: 'Guarani da Serra' },
]

// ─── 🪜 OS TIMES DE CADA DIVISÃO ────────────────────────────────────────────
//
// ⚠️ 30/08 — A SÉRIE A E A SÉRIE D TROCARAM DE TIMES. Decisão do Diego:
//   *"não tem sentido pagar mais p dizer que vai p série D. Certo seria esses
//    times que estão pagando mais serem os times da série A na carreira e
//    também serem os times que entram no modo online"*.
//
// O que estava errado: o batismo de Série D custa R$69,90 (dez reais a mais)
// porque é a Série D que aparece no jogo RÁPIDO — a vitrine. Só que "Série D"
// é o nome da pior divisão. O cara pagava mais caro pra ficar na última série.
// O preço e o nome brigavam.
//
// Agora os 20 clubes que estavam na D (com os 18 batismos) são a SÉRIE A, e os
// 20 que estavam na A viraram a Série D. A escada da carreira continua a mesma
// — Várzea → D → C → B → A — só que agora o topo é onde estão os pagantes, que
// é também quem aparece no rápido.
//
// 🔒 CARREIRA ANTIGA NÃO SENTE: a pirâmide de uma carreira salva é montada pela
// COLOCAÇÃO GUARDADA no save (`careerPlacements`), não por esta lista. Quem já
// estava jogando continua com os times onde eles estavam.
export const DIVISION_TEAMS: Record<'A' | 'B' | 'C' | 'D', CareerTeam[]> = {
  // 👑 SÉRIE A — a elite. É esta lista que aparece no JOGO RÁPIDO e é ela que
  // o batismo de R$69,90 compra. (era a "Série D" até 30/08)
  A: [
    { name: 'Zé Ruela', team: 'Neymarzetti' }, // ⚽ clube BATIZADO (time do Diego, dono do jogo — ex-Paixandu)
    { name: 'Labubu', team: 'Labubu FC' }, // 🐰⚪ clube BATIZADO por apoiador (caelborba — Labubu FC; coração Real Madrid; escudo coroado com o monograma e o pelo preto atrás, mascote O Labubu de uniforme branco nº 10; branco #EFEEED + marinho #03101F MEDIDOS na camisa; ouro + sócio nº72, SEM nº de fundador pela regra de 14/10). Assento que era do Só Deus Sabe FC, que DESCEU pra Série C por decisão do Diego pra abrir esta vaga. ⚠️ SEM OLD_NAME: o Só Deus Sabe não foi renomeado, só mudou de divisão. ⚠️ Memória do repo: no POST não se diz de quem era o assento (regra 05/09).
    { name: 'Heitor', team: 'Arrogantchi FC' }, // 😜🔵⚫ clube BATIZADO por apoiador (heitormonaco98 — Arrogantchi FC; o boleiro de boné e língua de fora com a boneca Mavie no colo; azul-celeste #4EC3FC + preto #141716 MEDIDOS na camisa; era grátis, virou Lenda + fundador nº88 + sócio nº69, 08/10). Assento que era do Bagres 1993, que DESCEU pra Série B por decisão do Diego pra abrir esta vaga. ⚠️ SEM OLD_NAME: o Bagres 1993 não foi renomeado, só mudou de divisão. ⚠️ Memória do repo: no POST não se diz de quem era o assento (regra 05/09).
    { name: 'Marcão', team: 'São Marcos Antônio FC' }, // 😇🐷 clube BATIZADO por apoiador (marcomak03 — São Marcos Antônio FC; o goleiro de auréola e o porquinho, verde-garrafa + creme; coração Palmeiras; era ⭐ Craque, virou Lenda + fundador nº68 + sócio nº49, 13/09). Assento que era do Marolados FC, que DESCEU pra Série B por decisão do Diego pra abrir esta vaga. ⚠️ SEM OLD_NAME: o Marolados não foi renomeado, só mudou de divisão (o OLD_NAME dele continua sendo o Real Madruga). ⚠️ Isto aqui é memória do repo — no POST não se diz de quem era o assento (regra 05/09).
    { name: 'Seu Bruno da Roça', team: 'Leite de Verdade FC' }, // 🐮 clube BATIZADO por apoiador (brunolopesmiranda15 — Leite de Verdade FC; vaca malhada de chapéu de palha e óculos escuros, creme e preto com dourado; Lenda + fundador nº67 + sócio nº45, 10/09). Assento que era do Barcenite FC, que DESCEU pra Série B por decisão do Diego pra abrir esta vaga. ⚠️ SEM OLD_NAME: o Barcenite não foi renomeado, só mudou de divisão (o OLD_NAME dele continua sendo o Milanesa FC).
    { name: 'Tião Bagre', team: 'Leão da Estradinha' }, // ⚽🦁 clube BATIZADO por apoiador (jorgericardo777 — Leão da Estradinha, ex-Império Samambaia, ex-Cuiabagre; homenagem ao Rio Branco-PR, o Leão da Estradinha de 1913, time do coração dele; rebatismo 23/08). ⬆️ VOLTOU pra Série A em 13/10 (decisão do Diego, com arte nova), no assento do Vidraceiro FC, que desceu pra B na vaga dele. SEM OLD_NAME: nenhum dos dois foi renomeado. ⚠️ No POST não se diz de quem era o assento (regra 05/09).
    { name: 'Saci', team: 'Guimarães SCI' }, // 🔴⚪ clube BATIZADO por apoiador (jadriovani — Guimarães SCI; o Saci de gorro vermelho e cachimbo; vermelho + branco; Lenda + fundador nº82 + sócio nº63, 02/10). Assento que era do Tôka10, que DESCEU pra Série B por decisão do Diego pra abrir esta vaga. ⚠️ SEM OLD_NAME: o Tôka10 não foi renomeado, só mudou de divisão (a corrente Biriba United → Tôka10 segue valendo). ⚠️ Memória do repo: no POST não se diz de quem era o assento (regra 05/09).
    { name: 'D10', team: 'Fala D10' }, // 🎙️ clube BATIZADO por apoiador (diegohdsf — Fala D10; coração Corinthians; Lenda + fundador nº64 + sócio nº42, 09/09). Assento que era do Skyy FC, que DESCEU pra Série D por decisão do Diego pra abrir esta vaga. ⚠️ SEM OLD_NAME: o Skyy não foi renomeado, só mudou de divisão (o OLD_NAME dele continua sendo o Fortuna SAF).
    { name: 'Galo', team: 'Briga de Galo FC' }, // 🐓 clube BATIZADO por apoiador (pedrovianacarneiroq — Briga de Galo FC; preto e branco listrado com dourado, mascote o Galo de punhos fechados; Lenda + fundador nº62 + sócio nº40, 08/09). Assento que era do Vasco da Grana, que DESCEU pra Série D por decisão do Diego pra abrir esta vaga. ⚠️ SEM OLD_NAME: o Vasco da Grana não foi renomeado, só mudou de divisão (o OLD_NAME dele continua sendo o Magrão EC).
    { name: 'Fabuloso', team: 'Fabulous EC' }, // 🦅🔴⚫ clube BATIZADO por apoiador (koeppfabio — Fabulous EC; a águia vermelha e preta com a garra na bola, Cristo Redentor no escudo; coração Flamengo; Lenda + fundador nº76 + sócio nº57, 23/09). Assento que era do Xurupitas FC, que DESCEU pra Série C por decisão do Diego pra abrir esta vaga. ⚠️ SEM OLD_NAME: o Xurupitas não foi renomeado, só mudou de divisão — e ele tem corrente própria de nomes velhos (Tokyo City Esperion / FC Galáticos) que continua valendo. Mapear faria os dois desenharem o mesmo escudo. ⚠️ Memória do repo: no POST não se diz de quem era o assento (regra 05/09).
    { name: 'Diabinha', team: 'Wen Milan B' }, // 😈🔴⚫ clube BATIZADO por apoiador (vittor@tidex — Wen Milan B; escudo listrado vermelho e preto com o tridente e a diabinha de língua de fora; mascote A Diabinha; coração São Paulo; plano Fundador, fundador nº92 + sócio nº76, 17/10). Assento que era do Al Takhadao FC, que DESCEU pra Série C por decisão do Diego. ⚠️ No POST não falar de quem era o assento.
    { name: 'Tubarão', team: 'Julia Barranquila' }, // 🦈🔴⚪ clube BATIZADO por apoiador (dondeestasleomessi10 — Julia Barranquila; escudo com o tubarão nas ondas e o coqueiro, mascote O Tubarão de óculos dourado; coração CORINTHIANS; Lenda + fundador nº77 + sócio nº58, 24/09). Assento que era do Leão da Estradinha, que DESCEU pra Série B por decisão do Diego pra abrir esta vaga. ⚠️ SEM OLD_NAME: o Leão não foi renomeado, só mudou de divisão. ⚠️ Memória do repo: no POST não se diz de quem era o assento (regra 05/09).
    { name: 'Urubu', team: 'Mengão Malvadão' }, // 🦅🔴⚫ clube BATIZADO por apoiador (atilasoaresjr21 — Mengão Malvadão; o urubu de coroa pisando no porco, escudo com 4 Libertadores e 1 Mundial; vermelho #CE1313 + preto #171514 MEDIDOS na camisa; coração Flamengo; era ⭐ Craque, virou Lenda + fundador nº86 + sócio nº67, 06/10). Assento que era do Nata de SP, que DESCEU pra Série B por decisão do Diego pra abrir esta vaga. ⚠️ SEM OLD_NAME: o Nata de SP não foi renomeado, só mudou de divisão (a corrente Paris São Geraldo → Nata de SP segue valendo). ⚠️ Memória do repo: no POST não se diz de quem era o assento (regra 05/09).
    { name: 'Cuiudo', team: 'Cuiudos FC' }, // 🤠🔵 clube BATIZADO por apoiador (matheussoaresg2018 — Cuiudos FC; escudo com o boiadeiro de chapéu e óculos, bandeiras do Brasil, caminhonetes e a placa de madeira; mascote O Cuiudo segurando o cartaz "Só os Cuiudos FC"; azul #02308B + amarelo #E7AC0B MEDIDOS na camisa; plano 🖋 Fundador: ouro + fundador nº91 + sócio nº75, 17/10). Assento que era do Papão United Madrid, que DESCEU pra Série C por decisão do Diego. ⚠️ SEM OLD_NAME: o Papão não foi renomeado, só mudou de divisão. ⚠️ Memória do repo: no POST não se diz de quem era o assento (regra 05/09).
    { name: 'Zé do Caixote', team: 'La Bestia Negra' }, // ⚽ clube BATIZADO por apoiador (eltonfrossard45 — La Bestia Negra, ex-River Prato)
    { name: 'Madruguinha', team: 'Real Madruga' }, // 👒⚪ clube BATIZADO por apoiador (luck.45 — Real Madruga; o boleiro de chapéu de pescador e bigodão, encostado no barril; branco + preto; Lenda + fundador nº81 + sócio nº62, 02/10). Assento que era do Bicho da Seda, que DESCEU pra Série B por decisão do Diego pra abrir esta vaga. ⚠️ SEM OLD_NAME: o Bicho não foi renomeado, só mudou de divisão (a corrente dele Red Bull Diet → Bicho da Seda segue valendo). ⚠️ 'Real Madruga' JÁ FOI nome velho do Marolados FC — esse elo foi cortado em 02/10 (ver OLD_NAME). ⚠️ Memória do repo: no POST não se diz de quem era o assento (regra 05/09).
    { name: 'Gaúcho', team: 'Grêmio FBPA' }, // 🔵⚫⚪ clube BATIZADO por apoiador (danieldias11 — Grêmio FBPA; o gaúcho de chapéu e manto rasgado, preto + azul com filete branco; coração Grêmio; Lenda + fundador nº75 + sócio nº56, 21/09). Assento que era do SC Ferrari, que DESCEU pra Série B por decisão do Diego pra abrir esta vaga. ⚠️ SEM OLD_NAME: o Ferrari não foi renomeado, só mudou de divisão — e ele tem corrente própria de nome velho (Painitto FC) que continua valendo. Mapear faria os dois desenharem o mesmo escudo. ⚠️ Memória do repo: no POST não se diz de quem era o assento (regra 05/09).
    { name: 'Majestade', team: 'Rei da Bola FC' }, // 👑🦁 clube BATIZADO por apoiador (caiobegnamii — Rei da Bola FC; leão branco coroado, manto branco com faixa vermelha e preta; Lenda + fundador nº70 + sócio nº51, 16/09). Assento que era do Sapekeiros FC, que DESCEU pra Série B por decisão do Diego pra abrir esta vaga. ⚠️ SEM OLD_NAME: o Sapekeiros não foi renomeado, só mudou de divisão — e ele já tem corrente própria de nome velho (Pardemeias) que continua valendo.
    { name: 'Rossini', team: 'Rossini Money' }, // 💴🔴⚫ clube BATIZADO por apoiador (luizeduardorossini0013 — Rossini Money; escudo com a coroa, os corvos e a lua vermelha, mascote O Ninja agachado no pilar do dinheiro; preto #120D0D + vermelho #C21C1B MEDIDOS na camisa; Lenda + fundador nº90 + sócio nº71, 12/10). Assento que era do Bagres de Wall Street FC, que DESCEU pra Série B por decisão do Diego pra abrir esta vaga. ⚠️ SEM OLD_NAME: o Bagres não foi renomeado, só mudou de divisão. ⚠️ Memória do repo: no POST não se diz de quem era o assento (regra 05/09).
    { name: 'Val do Buraco', team: 'São Luiz FC' }, // ⚽ clube BATIZADO por apoiador (gabrielnegreirosamaral99 — São Luiz FC, ex-Flamengo do Sertão; coração Flamengo, mascote pitbull 🐶, 21/08)
  ],
  B: [
    { name: 'Seu Ferreira', team: 'Crias do Bigão' }, // ⚽ clube BATIZADO por apoiador (giovannecastro784 — Crias do Bigão, ex-Ferroviária do Vale, 17/08)
    // 🐟📉 BAGRES DE WALL STREET FC (iago.cortellini) DESCEU da Série A pra cá em 12/10, por decisão do Diego, pra
    // abrir o assento do Rossini Money. Ocupa a vaga do bot "Fatality FC" (o último bot da Série B; segue vivo em
    // CPU_MANAGERS, o elenco do jogo rápido). SEM OLD_NAME: o Bagres não foi renomeado, só mudou de divisão.
    { name: 'Bagrão de Terno', team: 'Bagres de Wall Street FC' }, // 🐟📉 clube BATIZADO por apoiador (iago.cortellini — Bagres de Wall Street FC; coração São Paulo; bagre de terno, coroa e charuto na bolsa de valores, preto + dourado; Lenda + fundador nº66 + sócio nº44, 09/09). Assento que era do Manfré FC, que DESCEU pra Série B por decisão do Diego pra abrir esta vaga. ⚠️ SEM OLD_NAME: o Manfré não foi renomeado, só mudou de divisão (o OLD_NAME dele continua sendo o Livre-pool). ⚠️ NÃO é o mesmo clube que o 'Bagres 1993' (caiohcris) — são dois donos diferentes.
    // 🥛 NATA DE SP (pedrinhocamisa8) DESCEU da Série A pra cá em 06/10, por decisão do Diego, pra
    // abrir o assento do Mengão Malvadão. Ocupa a vaga que era do bot "Nacional da Serra" (só existia
    // aqui e em CLASSIC_CLUBS). SEM OLD_NAME: não foi renomeado, só mudou de divisão.
    { name: 'Cabeção da Vila', team: 'Nata de SP' }, // ⚽ clube BATIZADO por apoiador (pedrinhocamisa8 — Nata de SP, ex-Paris São Geraldo, 17/08)
    // 🪟 VIDRACEIRO FC (guiouriques) DESCEU da Série A pra cá em 13/10, por decisão do Diego, pra
    // abrir o assento do Leão da Estradinha, que voltou pra A. Ocupa a vaga do Leão (troca 1:1).
    // SEM OLD_NAME: não foi renomeado, só mudou de divisão.
    { name: 'Zé da Vidraça', team: 'Vidraceiro FC' }, // 🪟 clube BATIZADO por apoiador (guiouriques — Vidraceiro FC; Lenda + fundador nº58 + sócio nº36, 05/09). Assento que era do Murriz FC, que DESCEU pra Série B por decisão do Diego pra abrir esta vaga. ⚠️ Igual ao caso do Marreco/Al Takhadao: NÃO existe OLD_NAME aqui — o Murriz não foi renomeado, só mudou de divisão, e mapear faria os dois desenharem o mesmo escudo. Escudo, mascote (🪟 O Cristal) e manto azul-vidro + preto com a arte própria do dono.
    // ⚽ Manfré FC (danielmanfre5) DESCEU da Série A pra cá em 09/09, por decisão
    // do Diego, pra abrir o assento do Bagres de Wall Street FC. Ocupa a vaga que era
    // do bot "União da Baixada" (escolhido por só existir aqui e em CLASSIC_CLUBS,
    // em mais lugar nenhum do jogo).
    // ⚠️ DE PROPÓSITO **não** existe `OLD_NAME['Manfré FC'] = 'União da Baixada'`:
    // ele não foi renomeado, só mudou de divisão — o nome velho dele (Livre-pool,
    // e antes Xandão EC) segue valendo.
    { name: 'Xandão da Bola', team: 'Manfré FC' }, // ⚽ clube BATIZADO por apoiador (danielmanfre5 — Manfré FC, ex-Livre-pool). Escudo, mascote e manto seguem os dele, sem mudança nenhuma.
    // ⚽ Barcenite FC (ricardopessoafreire) DESCEU da Série A pra cá em 10/09, por
    // decisão do Diego, pra abrir o assento do Leite de Verdade FC. Ocupa a vaga que
    // era do bot "Marítimo do Recôncavo" (escolhido por só existir aqui e em
    // CLASSIC_CLUBS, em mais lugar nenhum do jogo) — e era o bot mais FORTE nessa
    // condição, que é o justo pra quem vem da Série A.
    // ⚠️ DE PROPÓSITO **não** existe `OLD_NAME['Barcenite FC'] = 'Marítimo do Recôncavo'`:
    // ele não foi renomeado, só mudou de divisão — o nome velho dele (Milanesa FC)
    // segue valendo.
    { name: 'Piu do Grêmio', team: 'Barcenite FC' }, // ⚽ clube BATIZADO por apoiador (ricardopessoafreire — Barcenite FC, ex-Milanesa FC; fundador nº31). Escudo, mascote e manto seguem os dele, sem mudança nenhuma.
    // 🌙 Nightfull FC (Guilherme) DESCEU da Série A pra cá em 09/09, por decisão do
    // Diego, pra abrir o assento do Só Deus Sabe FC. Ocupa a vaga que era do bot
    // "Guarani do Agreste" (só existia aqui e em CLASSIC_CLUBS). ⚠️ DE PROPÓSITO
    // **não** existe `OLD_NAME['Nightfull FC'] = 'Guarani do Agreste'`: ele não foi
    // renomeado, só mudou de divisão — o nome velho dele (Pelado FR) segue valendo.
    { name: 'Guilherme', team: 'Nightfull FC' }, // ⚽ clube BATIZADO por apoiador (Guilherme). Escudo, mascote e manto seguem os dele, sem mudança nenhuma.
    { name: 'Painitto', team: 'SC Ferrari' }, // ⚽ clube BATIZADO por apoiador (adriano.ferrari — SC Ferrari, ex-Painitto FC). ⬇️ DESCEU da Série A em 21/09, por decisão do Diego, pra abrir a vaga do Grêmio FBPA. Assento que era do 🤖 Comercial das Gerais — que continua existindo em CLASSIC_CLUBS e na lista morta de CPU; só perdeu o lugar na pirâmide. ⚠️ SEM OLD_NAME novo: o Ferrari não foi renomeado, a corrente dele (Painitto FC) é a de sempre.
    // ⚽ Marolados FC (paisagensetrilha) DESCEU da Série A pra cá em 13/09, por decisão
    // do Diego, pra abrir o assento do São Marcos Antônio FC. Ocupa a vaga que era do
    // bot "Ipiranga da Fronteira" (escolhido por só existir aqui, em mais lugar nenhum
    // do jogo). ⚠️ DE PROPÓSITO **não** existe `OLD_NAME['Marolados FC'] = 'Ipiranga da
    // Fronteira'`: ele não foi renomeado, só mudou de divisão — o nome velho dele (Real
    // Madruga) segue valendo.
    { name: 'Serjão', team: 'Marolados FC' }, // ⚽ clube BATIZADO por apoiador (paisagensetrilha — Marolados FC, ex-Real Madruga; molecada da várzea, Lenda + fundador, 11/08). Escudo, mascote e manto seguem os dele, sem mudança nenhuma.
    // 🥋 White Thigs do GuGu (o 1º batismo da história) DESCEU da Série A pra cá
    // em 06/09, por decisão do Diego, pra abrir o assento do Bagres 1993. Ocupa a
    // vaga que era do bot "Estrela do Pantanal" (escolhido por só existir aqui e
    // em CLASSIC_CLUBS, em mais lugar nenhum do jogo).
    // ⚠️ DE PROPÓSITO **não** existe `OLD_NAME['White Thigs do GuGu'] = 'Estrela do
    // Pantanal'`: ele não foi renomeado, só mudou de divisão — e já tem corrente
    // própria de nomes velhos (Astronáutico → Sinhô Futebol), que segue intacta.
    { name: 'GuGu', team: 'White Thigs do GuGu' }, // ⚽ clube BATIZADO por apoiador (1º da história!). Escudo, mascote e manto seguem os dele, sem mudança nenhuma.
    // 🐛 BICHO DA SEDA (davisantana1312) DESCEU da Série A pra cá em 02/10, por decisão
    // do Diego, pra abrir o assento do Real Madruga. Ocupa a vaga que era do bot
    // "Operário das Docas" (escolhido por só existir aqui e em CLASSIC_CLUBS). SEM OLD_NAME:
    // ele não foi renomeado, só mudou de divisão. Escudo, mascote e manto seguem os dele.
    { name: 'Nininho', team: 'Bicho da Seda' }, // ⚽ clube BATIZADO por apoiador (davisantana1312/Davi — Bicho da Seda, ex-Red Bull Diet; correção 10/08)
    // 🧢 TÔKA10 (ofc.toka10) DESCEU da Série A pra cá em 02/10, por decisão do Diego, pra
    // abrir o assento do Guimarães SCI. Ocupa a vaga que era do bot "Botafogo da Colônia"
    // (só existia aqui e em CLASSIC_CLUBS). SEM OLD_NAME: não foi renomeado, só mudou de divisão.
    { name: 'Biriba', team: 'Tôka10' }, // ⚽ clube BATIZADO por apoiador (ofc.toka10 — Tôka10, ex-Biriba United)
    // 🐟 BAGRES 1993 (caiohcris) DESCEU da Série A pra cá em 08/10, por decisão do Diego, pra abrir o
    // assento do Arrogantchi FC. Ocupa a vaga do bot "Fluminense de Caicó" (só existia aqui e em CLASSIC_CLUBS).
    // SEM OLD_NAME: não foi renomeado, só mudou de divisão.
    { name: 'Bagrão', team: 'Bagres 1993' }, // 🐟 clube BATIZADO por apoiador (caiohcris — Bagres 1993; verde e branco, mascote o Bagre de boné; Lenda + fundador nº59 + sócio nº37, 06/09). Assento que era do White Thigs do GuGu, que DESCEU pra Série B por decisão do Diego pra abrir esta vaga. ⚠️ SEM OLD_NAME: o GuGu não foi renomeado, só mudou de divisão — e ele tem corrente própria de nomes velhos (Astronáutico/Sinhô Futebol) que continua valendo.
    // 🧔 Murriz FC (msb102010) DESCEU da Série A pra cá em 05/09, por decisão do
    // Diego, pra abrir o assento do Vidraceiro FC. Ocupa a vaga que era do bot
    // "Atlético Seringueiro" (escolhido por só existir aqui e na CLASSIC_CLUBS —
    // não aparece em mais lugar nenhum do jogo).
    // ⚠️ DE PROPÓSITO **não** existe `OLD_NAME['Murriz FC'] = 'Atlético Seringueiro'`:
    // o Murriz não foi renomeado, só mudou de divisão (o OLD_NAME dele continua
    // sendo o Robertão United, de quando ele foi batizado). Mapear faria uma
    // carreira que tem OS DOIS desenhar o escudo do Murriz no Seringueiro também.
    // 👑💜 09/11 (Diego: *"ele entrará no lugar do Murriz FC"*): o Double Duo FC assumiu ESTE assento da Série B. O Murriz FC sai da
    // pirâmide (sem vaga), mas continua batismo: escudo, mascote, manto e nome reservado seguem o e-mail dele. SEM OLD_NAME (ninguém
    // foi renomeado). ⚠️ No POST não se diz de quem era o assento (regra 05/09).
    { name: 'Streamer', team: 'Double Duo FC' }, // 👑💜 clube BATIZADO por apoiador (doublecontatocomercial — Double Duo FC; streamer de jogos de manager; escudo DD coroado com as redes dele, mascote O Streamer; preto #161016 + roxo #A131BF MEDIDOS na camisa, azul na 3ª cor; plano FUNDADOR nº100, 09/11).
    { name: 'Cápsula', team: 'Corporação Capsule FC' }, // 🐉 clube BATIZADO por apoiador (contatovegetta14 — Corporação Capsule FC, ex-Real Tabuleiro; mascote DragonBola, preto + azul escuro; Lenda + fundador nº55, 03/09)
    // 🐝👑 Sapekeiros FC (tiosapeka / @tiosapekagg) DESCEU da Série A pra cá em 16/09,
    // por decisão do Diego, pra abrir o assento do Rei da Bola FC. Ocupa a vaga que era
    // do bot "Íbis da Mata" (escolhido por só existir aqui e em CLASSIC_CLUBS, em mais
    // lugar nenhum do jogo).
    // ⚠️ DE PROPÓSITO **não** existe `OLD_NAME['Sapekeiros FC'] = 'Íbis da Mata'`: ele
    // não foi renomeado, só mudou de divisão — e já tem corrente própria de nome velho
    // (Pardemeias → Sapekeiros FC) que segue valendo. Escudo, mascote e manto dele
    // continuam exatamente os mesmos.
    { name: 'Tico do Bar', team: 'Sapekeiros FC' }, // 🐝👑 clube BATIZADO por apoiador (tiosapeka@gmail.com / @tiosapekagg — ex-Pardemeias; abelha coroada, manto preto+dourado, 20/08)
    { name: 'Nortista', team: 'Theuzudo FC' }, // ⚽ clube BATIZADO por apoiador (matheusfilipealves — Theuzudo FC, ex-Comercial do Norte; coração Valência, mascote morcego 🦇, 21/08)
    { name: 'Litorâneo', team: 'Esqueceram do Lluch FC' }, // ⚽ clube BATIZADO por apoiador (lluchmarcel81 — Esqueceram do Lluch FC, ex-Litoral United; Lenda + fundador nº50, 28/08)
    { name: 'Meia Canela', team: 'Jurubeba FC' }, // 🧦 clube BATIZADO por apoiador (luizguilhermeps — Jurubeba FC, ex-Ferroviário do Sul; "Meia na Canela", amarelo + verde-petróleo, mascote a meia de óculos escuros; Lenda + fundador nº54 + sócio nº32, 02/09)
    // 🦆 Marreco FC (lucasigorbortoliniii) DESCEU da Série A pra cá em 01/09, por
    // decisão do Diego, pra abrir o assento do Al Takhadao FC. Ocupa a vaga que era
    // do bot "Serrano FC" (escolhido por ser o único 'Serra' que não é usado em
    // outra lista — o 'Nacional da Serra' também mora em CLASSIC_CLUBS).
    // ⚠️ DE PROPÓSITO **não** existe `OLD_NAME['Marreco FC'] = 'Serrano FC'`: o
    // Marreco não foi renomeado, só mudou de divisão. Se a gente mapeasse, uma
    // carreira que já tem OS DOIS passaria a desenhar o escudo do Marreco no
    // Serrano também — dois clubes com o mesmo escudo na mesma tabela.
    // Save antigo com Serrano FC segue funcionando com o nome e o escudo dele
    // (a divisão de bot num save vem do `placements` guardado, não desta lista).
    { name: 'Dedé Bigode', team: 'Marreco FC' }, // ⚽ clube BATIZADO por apoiador (lucasigorbortoliniii — Marreco FC, ex-Inter Estadual)
  ],
  C: [
    // 🐴 Fridão FC (felipe.ofrida) entrou aqui em 16/09, por decisão do Diego, na
    // vaga do bot "Casa de Vó". Save antigo com Casa de Vó vira Fridão FC ao abrir
    // (ver OLD_NAME). O bot CONTINUA existindo em CPU_MANAGERS — que é o elenco de
    // bots do jogo rápido, outra lista, sem nada a ver com as divisões da carreira.
    { name: 'Fridão', team: 'Fridão FC' }, // 🐴 clube BATIZADO por apoiador (felipe.ofrida — Fridão FC, ex-Casa de Vó, Série C; escudo alvinegro coroado com o cavalo de crina branca, mascote O Fridão; preto #161616 + branco #D5D5D5 MEDIDOS na camisa do dono; Lenda + fundador nº72 + sócio nº53, 16/09)
    // 🌑🐺 Pesadelo Verde FC (portaltech.ep) entrou aqui em 18/09, por decisão do
    // Diego, na vaga do bot "Zé Colmeia". Save antigo com Zé Colmeia vira Pesadelo
    // Verde FC ao abrir (ver OLD_NAME). O bot CONTINUA existindo em CPU_MANAGERS —
    // que é o elenco do jogo rápido, outra lista, sem nada a ver com a carreira.
    { name: 'Pesadelo', team: 'Pesadelo Verde FC' }, // 🌑🐺 clube BATIZADO por apoiador (portaltech.ep — Pesadelo Verde FC, ex-Zé Colmeia, Série C; brasão da lua cheia sobre a floresta, mascote O Pesadelo; quase-preto #030A04 + verde-musgo #597751 MEDIDOS na camisa do dono; Lenda + fundador nº73 + sócio nº54, 18/09)
    { name: 'DJ Bailão', team: 'Inter de Bailão' }, // 🪩 clube BATIZADO por apoiador (matheus223lms — Inter de Bailão, ex-Alfacehh, ex-Athletico do Porto; escudo com as caixas de som e o monograma IDB, mascote a bola de espelho de chapéu-bucket, azul #0040CD + preto MEDIDOS na camisa do dono; Lenda + fundador nº30 + sócio nº3). DESCEU da Série B pra cá em 14/09, na troca 1:1 com o Fatality FC.
    { name: 'Pantera', team: 'Pantera Negra FC' }, // 🐆👑 clube BATIZADO por apoiador (ericrabelo29 — Pantera Negra FC; o dono em uniforme de pantera, preto + dourado, bola-galáxia no pé; coração FLAMENGO, dito pelo Diego em 21/09 e gravado em `esc_socios.time_coracao`; Lenda + fundador nº74 + sócio nº55, 20/09). Assento que era do Miúdo EC. ⚠️ Isto aqui é memória do repo — no POST não se diz de quem era o assento (regra 05/09).
    { name: 'Eclipse', team: 'Nova Eclipse FC' }, // 🌑 clube BATIZADO por apoiador (jh9415474 — Nova Eclipse FC, ex-Zequinha SAF, Série C; mascote O Eclipse, preto + branco; Lenda + fundador nº60, 07/09)
    // ⚽ O XURUPITAS FC desceu da Série A pra cá em 23/09, por decisão do Diego,
    // pra abrir a vaga do Fabulous EC. Ele pega o assento do bot "Mano Paulista",
    // que CONTINUA existindo em CPU_MANAGERS (o elenco do jogo rápido, outra lista).
    // ⚠️ SEM OLD_NAME aqui: o Xurupitas não virou outro clube, só trocou de divisão —
    // o OLD_NAME dele continua sendo a corrente Tokyo City Esperion / FC Galáticos.
    { name: 'Neguinho do Apito', team: 'Xurupitas FC' }, // ⚽ clube BATIZADO por apoiador (denilson.stifler10 — Xurupitas FC, ex-Tokyo City Esperion, ex-FC Galáticos; porco/Palmeiras). Veio da Série A em 23/09.
    // 🐓 EL MINEIRO (bastosmbc, batismo de 27/09) no assento do bot Brodeiragem (o 1º bot
    // sem dono da Série C). `OLD_NAME` leva save antigo pro nome novo. O Brodeiragem continua
    // existindo em CPU_MANAGERS (o elenco do jogo rápido, outra lista).
    { name: 'Galo Doido', team: 'El Mineiro' }, // 🐓 clube BATIZADO por apoiador (bastosmbc — El Mineiro, ex-Brodeiragem, Série C; escudo alvinegro com o galo de crista vermelha e a estrela, mascote O Galo Doido; preto #100C0C + branco #E1D9D5 MEDIDOS na camisa do dono; coração ATLÉTICO MINEIRO; Lenda + fundador nº80 + sócio nº61, 27/09)
    { name: 'Siuuu', team: 'Internacional de Madrid' }, // 👑 clube BATIZADO por apoiador (matheusstefanello372 — Internacional de Madrid, ex-Adão Esporte, Série C; escudo com a coroa e o monograma SCI, vermelho #A90605 + branco #FCF6F1 MEDIDOS na arte do dono; mascote o SIUUU coroado; Lenda + fundador nº69 + sócio nº50, 14/09)
    // 🦅 GAVIÕES SCCP (kauealves584, batismo de 02/10) no assento do bot Zorra FC (bot sem dono
    // da Série C). `OLD_NAME` leva save antigo pro nome novo. O Zorra FC continua existindo em
    // CLASSIC_CLUBS (partida rápida); só o assento da pirâmide mudou de nome.
    { name: 'Gavião', team: 'Gaviões SCCP' }, // 🦅⚫⚪ clube BATIZADO por apoiador (kauealves584 — Gaviões SCCP, ex-Zorra FC, Série C; escudo listrado com o gavião de asas abertas, mascote O Gavião; preto #161314 + branco #F9F8F8 MEDIDOS na camisa do dono; Lenda + fundador nº83, 02/10). ⚠️ Memória do repo: no POST não se diz de quem era o assento (regra 05/09).
    // 🥊 INTER VALE FC (marcus.viniciuslopessantos79, batismo de 12/10) no assento do bot Tetéia SAF
    // (o 1º bot sem dono da Série C). `OLD_NAME` leva save antigo pro nome novo. O Tetéia SAF continua
    // existindo em CPU_MANAGERS (o elenco do jogo rápido, outra lista).
    { name: 'Marcus', team: 'Inter Vale FC' }, // 🥊⚫⚪ clube BATIZADO por apoiador (marcus.viniciuslopessantos79 — Inter Vale FC, ex-Tetéia SAF, Série C; escudo redondo alvinegro com o monograma IV e o 08, mascote O Lutador de muay thai; preto #0E0E0E + branco #E4E3E1 MEDIDOS na camisa do dono; Lenda + fundador nº89 + sócio nº70, 12/10). ⚠️ Memória do repo: no POST não se diz de quem era o assento (regra 05/09).
    // 🙏 SÓ DEUS SABE FC (contateste577660006) DESCEU da Série A pra cá em 14/10, por decisão do Diego, pra abrir o
    // assento do Labubu FC. Ocupa a vaga do bot "Napolitano" (o 1º bot sem dono da Série C). SEM OLD_NAME: nem o
    // Só Deus Sabe nem o Napolitano foram renomeados — o Napolitano só saiu da pirâmide.
    { name: 'Anjo Caído', team: 'Só Deus Sabe FC' }, // 🙏 clube BATIZADO por apoiador (contateste577660006 — Só Deus Sabe FC; coração Atlético Mineiro; anjo de joelhos no gramado, preto + dourado; Lenda + fundador nº65 + sócio nº43, 09/09). Assento que era do Nightfull FC, que DESCEU pra Série B por decisão do Diego pra abrir esta vaga. ⚠️ SEM OLD_NAME: o Nightfull não foi renomeado, só mudou de divisão (o OLD_NAME dele continua sendo o Pelado FR).
    { name: 'Boss', team: 'Final Boss FC' }, // 🐂 clube BATIZADO por apoiador (gustavo99828 — Final Boss FC, ex-Ponte Branca, Série C; mascote o touro O Boss, vermelho + preto sobre branco; Lenda + fundador nº57, 05/09)
    { name: 'Leão da Massa', team: 'Chelsão da Massa FC' }, // 🦁🔵 clube BATIZADO por apoiador (ccaonta — Chelsão da Massa FC, ex-CRBebê, Série C; escudo coroado com o leão azul de turbante; mascote O Leão da Massa de capa e turbante; azul #032169 + dourado #E4A745 MEDIDOS na camisa; plano 🖋 Batismo: ouro + sócio nº74, sem nº de fundador, 16/10). ⚠️ Memória do repo: no POST não se diz de quem era o assento (regra 05/09).
    { name: 'Relâmpago', team: 'Stocco FC' }, // ⚡🐺 clube BATIZADO por apoiador (stoccoassessoria — Stocco FC, ex-Semervilha, Série C; mascote o Lobo Relâmpago, roxo + preto; Lenda + fundador nº56, 04/09)
    { name: 'Dão da Feira', team: 'Milhaça FC' }, // ⚽🌽 clube BATIZADO por apoiador (igormarquesn99 / @igumarques, jornalista — Milhaça FC, ex-Real Bets, Série C; escudo e mascote com arte própria do dono, 24/08)
    // 🐺 PAPÃO UNITED MADRID (agrostinho88) DESCEU da Série A pra cá em 17/10, por decisão do Diego, pra abrir o assento do
    // Cuiudos FC. Ocupa a vaga do bot "Goiaba FC" (o 1º bot sem dono da Série C). SEM OLD_NAME: nem o Papão nem o Goiaba foram
    // renomeados — o Goiaba só saiu da pirâmide.
    { name: 'Tonhão', team: 'Papão United Madrid' }, // ⚽ clube BATIZADO por apoiador (agrostinho88 — Papão United Madrid, ex-Santos Dumont; Lenda + fundador nº39 + sócio nº29, 23/08).
    // 🦜 AL TAKHADAO FC (fontourajoao04) DESCEU da Série A pra cá em 17/10, por decisão do Diego, pra abrir o assento do
    // Wen Milan B. Ocupa a vaga do bot "Leve-cuscuz" (o 1º bot sem dono da Série C). SEM OLD_NAME: ninguém foi renomeado.
    { name: 'Zé do Mercado', team: 'Al Takhadao FC' }, // 🦜🛒 clube BATIZADO por apoiador (fontourajoao04 — Al Takhadao FC; papagaio de avental, carrinho de mercado, verde+laranja; coração Internacional; Lenda + fundador nº53, 01/09). Assento que era do Marreco FC, que DESCEU pra Série B por decisão do Diego pra abrir esta vaga. ⚠️ Isto aqui é memória do repo — no POST o Diego pediu pra NÃO falar "entrou no lugar do Marreco", só "entrou na Série A".
    // 🥊 Raiva Cajuri FC (feliperamiro0501) entrou aqui em 16/09, por decisão do Diego,
    // na vaga do bot "Serra Azul FR". ⚠️ SEM OLD_NAME: o bot não foi renomeado, saiu da
    // pirâmide. Ele CONTINUA existindo em CPU_MANAGERS (o elenco de bots do jogo rápido),
    // que é outra lista e não tem nada a ver com as divisões da carreira.
    { name: 'Raivoso', team: 'Raiva Cajuri FC' }, // 🥊 clube BATIZADO por apoiador (feliperamiro0501 — Raiva Cajuri FC; preto e vermelho, mascote O Raiva pulando do ringue; Lenda + fundador nº71 + sócio nº52, 16/09)
    { name: 'Selecta', team: 'Bonança SSFC' }, // 🔊 clube BATIZADO por apoiador (duselecta — Bonança SSFC, ex-Torta de Rã, Série C; paredão de som jamaicano, preto + amarelo com vermelho; mascote O Selecta, Lenda + fundador nº63, 09/09)
    { name: 'Alexandre', team: 'dSouza FC' }, // 🐶💚 clube BATIZADO por apoiador (alexandre12cdm — dSouza FC, ex-Kombi United, Série C; plano FUNDADOR nº94 + sócio nº79; coração PALMEIRAS; escudo do pitbull de boné com os quadros das lendas, mascote O Pitbull; preto #0A0A09 + verde-neon #73E541 MEDIDOS na camisa; empresa dele: dSouza Empreendimentos, 28/10). `OLD_NAME` leva save antigo pro nome novo.
  ],
  // 🅳 SÉRIE D — a base profissional, logo acima da Várzea. (era a "Série A")
  D: [
    // ⭐🐺 CRUZEIRO DE BERRETINHO (weslleygomes749, batismo de 25/09) no assento do bot
    // Metrópole FC (o 1º bot sem dono da lista). `OLD_NAME` leva save antigo pro nome novo.
    { name: 'Berretinho', team: 'Cruzeiro de Berretinho' }, // ⭐🐺 clube BATIZADO por apoiador (weslleygomes749 — Cruzeiro de Berretinho, ex-Metrópole FC; escudo com a coroa, os dois lobos e o Cruzeiro do Sul, mascote O Lobo Rei no trono; coração CRUZEIRO; Lenda + fundador nº79 + sócio nº60, 25/09)
    { name: 'Verissimo', team: 'ComVerissimo FC' }, // 🟢⚪ clube BATIZADO por apoiador (cesar.verissimo27 — ComVerissimo FC, ex-Soberano Nacional; coração PALMEIRAS; escudo coroado com a caricatura do dono e o P, "Futebol e Resenha"; mascote O Verissimo; verde #034727 + branco #F0F0EC MEDIDOS na camisa; plano 🖋 Fundador: ouro + fundador nº3 (já tinha desde agosto) + sócio nº73, 15/10). ⚠️ Memória do repo: no POST não se diz de quem era o assento (regra 05/09).
    { name: 'Sistematizado', team: 'Sistematizados FC' }, // 🎮 clube BATIZADO por apoiador (gaancaxd — Sistematizados FC, ex-Coliseu United, Série D; mascote O Sistematizado, preto + roxo; Lenda + fundador nº61, 07/09)
    { name: 'Bode Rei', team: 'Neymar_FC' }, // 🐐👑 clube BATIZADO por apoiador (sheeryarie772 — Neymar_FC (com underline, é como ele joga), ex-Galáxia EC, Série D; coração SÃO PAULO; escudo dourado com o bode coroado, mascote O Bode Rei; creme #F2D8B8 + preto #090806 MEDIDOS na camisa; ouro + sócio nº77, 21/10). `OLD_NAME` leva save antigo pro nome novo.
    { name: 'Leão', team: 'Vila Esporte Clube' }, // ⭐🦁 clube BATIZADO por apoiador (oluisantonio.contato — Vila Esporte Clube, ex-Imperador SAF, Série D; coração ATLÉTICO MINEIRO; escudo VEC com a estrela, mascote O Leão; preto #0C0C0C + branco #DADADA MEDIDOS na camisa; ouro + sócio nº78, 27/10). `OLD_NAME` leva save antigo pro nome novo.
    { name: 'Realeza', team: 'Scorporila FC' }, // ⚽ clube BATIZADO por apoiador (lucassrribeiroo2023 — Scorporila FC, ex-Realeza FC)
    { name: 'Lucas', team: 'Lulubaba FC' }, // 🧤💛 clube BATIZADO por apoiador (lucasfonseca363 — Lulubaba FC, ex-Fênix Dourada, Série D; coração BOTAFOGO; escudo do goleiro platinado com as luvas de coroa, mascote O Goleiro; preto #161516 + branco #E3E2E2 MEDIDOS na camisa nova (a 1ª era amarela e preta); virou FUNDADOR nº95 no mesmo dia; ouro + sócio nº80, 29/10). `OLD_NAME` leva save antigo pro nome novo.
    { name: 'Gabriel', team: 'Deportivo Montreal' }, // ⚽ clube BATIZADO por apoiador (nevesgabriel95 — Deportivo Montreal, ex-Titan Capital; Lenda + fundador, 11/08)
    { name: 'Luiz', team: 'Remoçada' }, // ⚽ clube BATIZADO por apoiador (luiz.maia.luiz — Remoçada, ex-Olimpo FC; Leão do Remo/Thor, Lenda + fundador nº35, 12/08)
    { name: 'Presidente', team: 'Piranhão FC' }, // 🐟🏛️ clube BATIZADO por apoiador (bruno.cunha2007 — Piranhão FC, ex-Continental Real, Série D; coração BOTAFOGO; escudo do Presidente coroado com as piranhas, mascote O Presidente; preto #100F0E + branco #E2E1E1 MEDIDOS na camisa; plano FUNDADOR nº96 + ouro + sócio nº81, 29/10). `OLD_NAME` leva save antigo pro nome novo.
    { name: 'Paizão', team: 'Paizão FC' }, // 👑🎩 clube BATIZADO por apoiador (enzocromero9 — Paizão FC, ex-Monarca EC, Série D; escudo do Paizão coroado com Kick/Insta/TikTok, mascote O Paizão; preto #100F0F + dourado #D99C32 MEDIDOS na camisa; plano FUNDADOR nº98 + ouro + sócio nº82, 30/10). `OLD_NAME` leva save antigo pro nome novo.
    { name: 'Coringa', team: 'Coringas do Diniz' }, // ⚽ clube BATIZADO por apoiador (lucas_calefi — Coringas do Diniz, ex-Vanguarda Nacional; Lenda + fundador nº44 + sócio nº24, coração Corinthians, 16/08)
    { name: 'Pedro', team: 'Príncipe Rubro Negro' }, // 👑🔴⚫ clube BATIZADO por apoiador (pedroglima50 — Príncipe Rubro Negro, ex-Aurora Suprema, Série D; coração VITÓRIA; escudo do príncipe de cabelo vermelho com coroa e garras, mascote O Príncipe; vermelho #C3030C + preto #0D0707 MEDIDOS na camisa; ouro + sócio, 02/11). `OLD_NAME` leva save antigo pro nome novo.
    { name: 'Dani', team: 'Milan Recifense' }, // 🐆💜 clube BATIZADO por apoiador (danicorreafilho — Milan Recifense, ex-Dragão Imperial, Série D; coração FLAMENGO; escudo do puma rugindo com tochas roxas e faixa 2005, mascote O Puma; roxo #C402F5 + preto #0C060A MEDIDOS na camisa; ouro + sócio, sem fundador — 05/11)
    // 🦅 Skyy FC (matheusncruz1) DESCEU da Série A pra cá em 09/09, por decisão do
    // Diego (*"troque pelo Skyy FC, mas não remova o Skyy FC"*), pra abrir o
    // assento do Fala D10. Ocupa a vaga que era do bot "Cosmopolita FC" (escolhido
    // por só existir aqui, em mais lugar nenhum do jogo). ⚠️ DE PROPÓSITO **não**
    // existe `OLD_NAME['Skyy FC'] = 'Cosmopolita FC'`: ele não foi renomeado, só
    // mudou de divisão — e o nome velho dele (Fortuna SAF) continua valendo.
    // Escudo, mascote (🦅 a águia) e manto seguem os dele, sem mudança nenhuma.
    { name: 'Duda Fortuna', team: 'Skyy FC' }, // ⚽ clube BATIZADO por apoiador (matheusncruz1 — Skyy FC, ex-Fortuna SAF)
    // ⚽ VASCO SAF (brunnodeluca90, batismo de 24/09) — é o antigo VASCO DA GRANA.
    // O Vasco da Grana era um batismo que o próprio Diego pediu em 03/08, SEM dono
    // (ele achava que era deste usuário). Em 24/09 ele mandou: *"ele entra no lugar do
    // Vasco da Grana"*. Então é RENOMEAÇÃO de verdade: mesmo assento da Série D, e
    // `OLD_NAME['Vasco SAF'] = 'Vasco da Grana'` faz save antigo chegar no nome novo.
    // (O Vasco da Grana tinha descido da A pra cá em 08/09, no lugar do bot Zênite United.)
    { name: 'Brunno', team: 'Vasco SAF' }, // ⚽🏴‍☠️ clube BATIZADO por apoiador (brunnodeluca90 — Vasco SAF, ex-Vasco da Grana; escudo da caravela com o Rio ao fundo, mascote O Pirata com o saco de dinheiro; coração VASCO; Lenda + fundador nº78 + sócio nº59, 24/09)
    { name: 'Monarca', team: 'Monarca Tricolor' }, // 👑⚪🔴⚫ clube BATIZADO por apoiador (danieltorresreus — Monarca Tricolor, ex-Excelsior SAF, Série D; escudo do goleiro-rei coroado, mascote O Monarca; branco #F2F1F3 + vermelho #D40101 MEDIDOS na camisa, preto na 3ª cor; coração São Paulo; plano FUNDADOR nº99 + ouro + sócio nº85, 05/11). `OLD_NAME` leva save antigo pro nome novo.
    // 😈 VIEIRA FC (felipe.vrod10, batismo de 03/10) no assento do bot Prestígio FC (bot sem dono da
    // Série D, que só existia aqui). `OLD_NAME` leva save antigo pro nome novo.
    { name: 'Diabo', team: 'Vieira FC' }, // 😈🔴⚫ clube BATIZADO por apoiador (felipe.vrod10 — Vieira FC, ex-Prestígio FC, Série D; escudo preto e vermelho com o diabo e o tridente, mascote O Diabo; preto #171212 + vermelho #DE1B19 MEDIDOS na camisa do dono; Lenda + fundador nº84, 03/10). ⚠️ Memória do repo: no POST não se diz de quem era o assento (regra 05/09).
    { name: 'Geovany Souza', team: 'Tricolor do Arruda FC' }, // ⚽ clube BATIZADO por apoiador (souzact12 — Tricolor do Arruda FC, ex-Legado EC; homenagem ao Santa Cruz, time do coração dele; Lenda + fundador nº43, 16/08)
    { name: 'Apogeu', team: 'Seven City' }, // ⚽ clube BATIZADO por apoiador (glaucomiranda — Seven City, ex-Apogeu FC; homenagem ao Seven Gamer @sevengamersp, Lenda + fundador nº42, 15/08)
  ],
}

// 🏟️ A LISTA QUE APARECE NO JOGO RÁPIDO e que serve de rival na carreira.
// Existe com nome próprio de propósito: assim, se um dia a letra mudar de novo,
// muda AQUI e mais nada no jogo precisa saber de letra nenhuma.
export const TIMES_ELITE: CareerTeam[] = DIVISION_TEAMS.A

// ─── Clubes clássicos que completam a liga de 20 ─────────────────────
export const CLASSIC_CLUBS: { name: string; atk: number; def: number }[] = [
  { name: 'Crias do Bigão', atk: 78, def: 76 }, // ⚽ ex-Ferroviária do Vale (batismo 17/08) — mesma força, só o nome muda
  { name: 'Inter de Bailão', atk: 76, def: 78 }, // 🪩 ex-Alfacehh, ex-Athletico do Porto — MESMA força, só o nome muda (renomeado em 14/09)
  { name: 'Nacional da Serra', atk: 75, def: 73 },
  { name: 'Esporte do Cerrado', atk: 73, def: 75 },
  { name: 'Manfré FC', atk: 72, def: 71 }, // ⚽ desceu da Série A em 09/09 (abriu o assento do Bagres de Wall Street FC) — MESMA força do bot que cedeu a vaga (União da Baixada)
  { name: 'Barcenite FC', atk: 70, def: 72 }, // ⚽ desceu da Série A em 10/09 (abriu o assento do Leite de Verdade FC) — MESMA força do bot que cedeu a vaga (Marítimo do Recôncavo)
  { name: 'Nightfull FC', atk: 70, def: 68 }, // 🌙 desceu da Série A em 09/09 (abriu o assento do Só Deus Sabe FC) — MESMA força do bot que cedeu a vaga (Guarani do Agreste)
  { name: 'Comercial das Gerais', atk: 68, def: 70 },
  { name: 'Ipiranga da Fronteira', atk: 67, def: 66 },
  { name: 'White Thigs do GuGu', atk: 65, def: 67 }, // 🥋 desceu da Série A em 06/09 (abriu o assento do Bagres 1993) — MESMA força do bot que cedeu a vaga (Estrela do Pantanal)
  { name: 'Operário das Docas', atk: 64, def: 65 },
  { name: 'Botafogo da Colônia', atk: 63, def: 62 },
  { name: 'Fluminense de Caicó', atk: 61, def: 63 },
  { name: 'Double Duo FC', atk: 60, def: 60 }, // 👑💜 09/11: assumiu o assento do Murriz FC (mesma força). Antes: Murriz FC — 🧔 desceu da Série A em 05/09 (abriu o assento do Vidraceiro FC) — MESMA força do bot que cedeu a vaga (Atlético Seringueiro)
  { name: 'Corporação Capsule FC', atk: 58, def: 59 }, // 🐉 ex-Real Tabuleiro (batismo 03/09) — MESMA força do bot que cedeu o assento
  { name: 'Sapekeiros FC', atk: 55, def: 54 }, // 🐝 desceu da Série A em 16/09 (abriu o assento do Rei da Bola FC) — MESMA força do bot que cedeu a vaga (Íbis da Mata)
]

// ─── 🌎 LIBERTADORES: os 24 clubes do continente ──────────────────────────
// Desenho fechado com o Diego em 20/08: a liga classifica os **8 primeiros**,
// que entram como CABEÇA DE CHAVE (pote 1, um por grupo), e estes 24 completam
// os 32. Palavras dele: *"Faça times tipo river prato. Boca zudo, Penhalol
// coisas assim"* — ou seja, **quase-nome**, o mesmo estilo que a casa já usa
// (Vasco da Grana, Livre-pool, Cuiabagre, Paris São Geraldo). Nenhum clube real.
//
// 🎱 POTES: 8 grupos × 4 = 32. O pote 1 é dos classificados da liga, então estes
// 24 se dividem 8 · 8 · 8 nos potes 2, 3 e 4, do mais forte pro mais fraco.
//
// ⚠️ "River Prato" NÃO deu: esse nome já existe em `OLD_NAME` como o nome VELHO
// do **La Bestia Negra** (batismo do eltonfrossard45). Se fosse usado, quem
// abrisse um save antigo veria o clube virar La Bestia Negra e ainda pegaria o
// escudo dele. Virou **River Preite**. Os outros 23 foram conferidos um a um
// contra os clubes do jogo, o `OLD_NAME` e as chaves de `LOGOS_PRONTAS`.
export const LIBERTA_CLUBS: { name: string; atk: number; def: number; pote: 2 | 3 | 4 }[] = [
  // pote 2 — os pesos do continente
  { name: 'River Preite', atk: 78, def: 76, pote: 2 },
  { name: 'Boca Xuniors', atk: 77, def: 77, pote: 2 },
  { name: 'Penhalol', atk: 75, def: 74, pote: 2 },
  { name: 'Nassional', atk: 74, def: 73, pote: 2 },
  { name: 'Colo do Colo', atk: 73, def: 72, pote: 2 },
  { name: 'Atlético Cafezal', atk: 73, def: 71, pote: 2 },
  { name: 'Independente da Grana', atk: 72, def: 73, pote: 2 },
  { name: 'Serro Portenho', atk: 71, def: 72, pote: 2 },
  // pote 3 — os do meio
  { name: 'Estudantes da Prata', atk: 70, def: 72, pote: 3 },
  { name: 'Olímpia do Tereré', atk: 70, def: 70, pote: 3 },
  { name: 'The Fortão', atk: 69, def: 69, pote: 3 },
  { name: 'Barcelona da Linha', atk: 69, def: 68, pote: 3 },
  { name: 'Rachando Club', atk: 68, def: 69, pote: 3 },
  { name: 'Universidade do Chilique', atk: 67, def: 68, pote: 3 },
  { name: 'Milionários FC', atk: 67, def: 66, pote: 3 },
  { name: 'Aliança Limão', atk: 66, def: 66, pote: 3 },
  // pote 4 — os azarões
  { name: 'Liberdade FC', atk: 65, def: 67, pote: 4 },
  { name: 'Liga de Quitanda', atk: 65, def: 65, pote: 4 },
  { name: 'Defensor Suplente', atk: 63, def: 65, pote: 4 },
  { name: 'Cobra Loka', atk: 63, def: 63, pote: 4 },
  { name: 'América do Calil', atk: 62, def: 62, pote: 4 },
  { name: 'Sporting Cristaleira', atk: 61, def: 62, pote: 4 },
  { name: 'Bolívar 3.600', atk: 60, def: 60, pote: 4 },
  { name: 'Deportivo Tá Xiro', atk: 58, def: 59, pote: 4 },
]
