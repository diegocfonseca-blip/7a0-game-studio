// ─── 🖋️ QUEM TEM CLUBE PRÓPRIO — a lista única ──────────────────────────────
//
// Nasceu em 30/08 com o Salão dos Batismos. Antes esta informação existia só
// espalhada em comentário (`apoio.tsx`, `escudos.tsx`, `data.ts`) e num script
// solto — e foi assim que em 20/08 achamos 8 batismos sem reserva de nome.
// Aqui é o lugar ÚNICO: quem entrou, de que tipo, e com que número.
//
// 🎫 BATISMO x SÓCIO — a diferença que já deu ruim (Futpoint FC, 19/08):
//   · BATISMO: o clube TOMA a vaga de um time de CPU na pirâmide, e o dono
//     ganha número de FUNDADOR.
//   · SÓCIO: o clube é do dono e NÃO tira o lugar de ninguém — logo, sem vaga
//     na pirâmide e sem número de fundador. Palavras do Diego na época:
//     *"eu N pedi p ele entrar no lugar de ng... eu disse q ele era sócio"*.
//   Os DOIS aparecem no Salão (decisão dele, 30/08: *"sócios tb entram no
//   salão do batismo ok"*) — só que com o selo certo, cada um o seu.
//
// ⚠️ SEM E-MAIL AQUI. Este arquivo desce pro navegador de todo mundo; o que
// identifica é o NOME DO CLUBE. O número de fundador é copiado de
// `FUNDADOR_N` (apoio.tsx) e `npm run batismos` reclama se os dois brigarem.
//
// 📌 O nome é sempre o ATUAL. Nome velho (Livre-pool, Império Samambaia…) mora
// em `OLD_NAME` no data.ts e o jogo resolve sozinho pelo `newestTeamName`.

export interface Batismo {
  /** nome ATUAL do clube */
  clube: string
  /** batismo toma vaga na pirâmide e tem nº de fundador; sócio, não */
  tipo: 'batismo' | 'socio'
  /** nº de FUNDADOR (só batismo). Copiado de FUNDADOR_N — o guarda confere. */
  fundador: number | null
  /** selo que aparece no lugar do nº (batismo antigo sem número conhecido) */
  selo?: string
  /**
   * 🎽 as 2 cores do manto, MEDIDAS na camisa que o dono mandou. Sem isto = o
   * dono nunca mandou arte, e quem depende daqui usa a peça genérica.
   *
   * ⚠️ Por que a cor aparece AQUI e não só em `MANTO_CONTAS`: lá a chave é o
   * E-MAIL, e e-mail só serve pra decorar a tela do PRÓPRIO dono. A foto do
   * campeão em O MARTELO é diferente — quem lê o jornal pode ser qualquer um,
   * e o campeão é achado pelo NOME DO CLUBE. Cor de camisa não é segredo (ela
   * já está à vista na Loja do Clube), então pode descer pra todo mundo; o
   * e-mail, não — por isso ele continua fora deste arquivo.
   *
   * 🔒 As duas listas têm que bater: `npm run batismos` compara e reclama.
   *
   * 🎨 NEM TODA COR AQUI FOI MEDIDA EM ARTE. Clube cujo dono nunca mandou camisa
   * tem manto ESCOLHIDO pelo Diego no painel (mora em `esc_socios`, sem linha em
   * `MANTO_CONTAS`). Essas cores também entram aqui, porque são o uniforme do
   * clube no jogo — e a regra que ele deu pra foto do campeão foi por CLUBE, não
   * por origem da cor: *"quando for genérico, mantém genérico"* vale pra clube de
   * CPU, não pra batismo que tem manto.
   */
  manto?: [string, string]
}

export const BATISMOS: Batismo[] = [
  // 🥋 O 1º batismo da história (dono/e-mail desconhecido até hoje — por isso sem
  // nº de fundador). Diego, 08/09: *"todos esses entram sim"*. Se o e-mail aparecer,
  // dar o próximo FUNDADOR_N e trocar o selo pelo número.
  // ❤️ CORITIBA — o Diego confirmou em 19/09. Fica AQUI, no código, e não em
  // `esc_socios.time_coracao` como os outros, porque este clube não tem dono nem
  // e-mail conhecido: não existe linha no banco pra guardar. No dia em que o dono
  // aparecer, leva o coração junto com o nº de fundador.
  // 🎽 manto MEDIDO na camisa que o dono mandou em 18/09 (verde 10,2% · claro 59,5%).
  // O VERDE vem primeiro de propósito: o fundo do jogo é creme, e listra branca em
  // creme some (a mesma lição do Papão United Madrid).
  { clube: 'White Thigs do GuGu', tipo: 'batismo', fundador: null, selo: '🥇 1º da história', manto: ['#0A3020', '#D9D3C8'] },
  { clube: 'Neymarzetti', tipo: 'batismo', fundador: 1, manto: ['#080908', '#F0EFEF'] },
  { clube: 'Bicho da Seda', tipo: 'batismo', fundador: 11, manto: ['#0F0F0F', '#E6DED4'] },
  { clube: 'Vasco SAF', tipo: 'batismo', fundador: 78, manto: ['#161414', '#ECE6E1'] }, // ⚽🏴‍☠️ Série D (24/09) — o antigo Vasco da Grana (batismo sem dono do Diego, 03/08) virou do brunnodeluca90. Preto e branco medidos na camisa — o MESMO par do `manto.ts`
  { clube: 'Cruzeiro de Berretinho', tipo: 'batismo', fundador: 79, manto: ['#0130AD', '#F2F9FF'] }, // ⭐🐺 Série D (25/09) — weslleygomes749, no assento do bot Metrópole FC. Azul e branco medidos na camisa — as MESMAS 2 cores do `MANTO_CONTAS`.
  { clube: 'El Mineiro', tipo: 'batismo', fundador: 80, manto: ['#100C0C', '#E1D9D5'] }, // 🐓 Série C (27/09) — bastosmbc, no assento do bot Brodeiragem. Preto e branco medidos na camisa — as MESMAS 2 cores do `MANTO_CONTAS`.
  { clube: 'Arrogantchi FC', tipo: 'batismo', fundador: 88, manto: ['#4EC3FC', '#141716'] }, // 😜🔵⚫ Série A (08/10) — heitormonaco98, no assento do Bagres 1993 (que desceu pra B). Azul e preto medidos na camisa — o MESMO par do `manto.ts`
  { clube: 'Inter Vale FC', tipo: 'batismo', fundador: 89, manto: ['#0E0E0E', '#E4E3E1'] }, // 🥊⚫⚪ Série C (12/10) — marcus.viniciuslopessantos79, no assento do bot Tetéia SAF. Preto e branco medidos na camisa — o MESMO par do `manto.ts`
  { clube: 'ComVerissimo FC', tipo: 'batismo', fundador: 3, manto: ['#034727', '#F0F0EC'] }, // 🟢⚪ Série D (15/10) — cesar.verissimo27, plano Fundador (já era o fundador nº3 desde agosto), no assento do bot Soberano Nacional. Verde e branco medidos na camisa — o MESMO par do `manto.ts`
  { clube: 'Cuiudos FC', tipo: 'batismo', fundador: 91, manto: ['#02308B', '#E7AC0B'] }, // 🤠🔵 Série A (17/10) — matheussoaresg2018, plano Fundador, no assento do Papão United Madrid (que desceu pra C). Azul do corpo e amarelo da gola/frisos medidos na camisa — o MESMO par do `manto.ts`
  { clube: 'Wen Milan B', tipo: 'batismo', fundador: 92, manto: ['#DF1224', '#180F0E'] }, // 😈🔴⚫ Série A (17/10) — vittor@tidex, plano Fundador, no assento do Al Takhadao FC (que desceu pra C). Vermelho e preto das listras medidos na camisa
  { clube: 'Chelsão da Massa FC', tipo: 'batismo', fundador: null, manto: ['#032169', '#E4A745'] }, // 🦁🔵 Série C (16/10) — ccaonta, no assento do bot CRBebê. Azul do corpo e dourado dos frisos/leão medidos na camisa — o MESMO par do `manto.ts`. Sem nº de fundador (regra 14/10)
  { clube: 'Vila Esporte Clube', tipo: 'batismo', fundador: null, manto: ['#0C0C0C', '#DADADA'] }, // ⭐🦁 Série D (27/10) — oluisantonio.contato, no assento do bot Imperador SAF. Preto e branco medidos na camisa — o MESMO par do `manto.ts`.
  { clube: 'dSouza FC', tipo: 'batismo', fundador: 94, manto: ['#0A0A09', '#73E541'] }, // 🐶💚 Série C (28/10) — alexandre12cdm, plano Fundador, no assento do bot Kombi United. Preto e verde-neon medidos na camisa — o MESMO par do `manto.ts`.
  { clube: 'Cabritiiin F.C', tipo: 'batismo', fundador: 101, manto: ['#0159C7', '#F6F6F6'] }, // 🐐👑 Várzea (13/11) — lucassaboia14, plano Fundador, no assento do bot Unidos da Resenha. Azul e branco medidos na camisa — o MESMO par do `manto.ts`.
  { clube: 'Duarte FC', tipo: 'batismo', fundador: 102, manto: ['#101010', '#F1F1F0'] }, // 🧤👑 Várzea (18/11) — luizfelipeduarte212, plano Fundador, no assento do bot Ressaca United. Preto e branco medidos na camisa — o MESMO par do `manto.ts`.
  { clube: 'Cabuloso JP', tipo: 'batismo', fundador: 104, manto: ['#00208C', '#EFEEF0'] }, // 🦊👑 Várzea (21/11) — rafaelazevedo455, plano Fundador, no assento do bot Descampado EC. Azul e branco medidos na camisa — o MESMO par do `manto.ts`.
  { clube: 'Obelisko FC', tipo: 'batismo', fundador: 103, manto: ['#0F0E18', '#862EE0'] }, // 👁️👑 Várzea (18/11) — felipefazzio, plano Fundador, no assento do bot Trave Torta EC. Preto e roxo medidos na camisa — o MESMO par do `manto.ts`.
  { clube: 'Leões da Tuf EC', tipo: 'batismo', fundador: null, manto: ['#FEFEFE', '#E90201'] }, // 🦁🇧🇷 Várzea (14/11) — sergioricardocf16, batismo dado pelo Diego, no assento do bot Chuteira Rachada FC. Branco e vermelho medidos na camisa — o MESMO par do `manto.ts`. Sem nº de fundador (regra 14/10)
  { clube: 'Reffatti FC', tipo: 'batismo', fundador: null, manto: ['#F9F4FB', '#2AF604'] }, // 🎮👑 Várzea (15/11) — leoreffattig, batismo, no assento do bot Atlético Pelada. Branco e verde-neon medidos na camisa — o MESMO par do `manto.ts`.
  { clube: 'História dos Gigantes', tipo: 'batismo', fundador: null, manto: ['#FEE9BD', '#7A2B06'] }, // 🧔⚽ Várzea (16/11) — will.a.n, batismo, no assento do bot Real Domingueira. Creme e marrom medidos na camisa — o MESMO par do `manto.ts`.
  { clube: 'Ceará SP Club', tipo: 'batismo', fundador: null, manto: ['#060606', '#F3F4F4'] }, // 👑⚫ Várzea (19/11) — lucasnicodemosqq, batismo, no assento do bot Barcelona da Vila. Preto e branco medidos na camisa — o MESMO par do `manto.ts`.
  { clube: 'Império FC', tipo: 'batismo', fundador: null, manto: ['#F8F3F0', '#0A0703'] }, // 👑🦡 Várzea (20/11) — leodicasttro, batismo, no assento do bot Juventude do Churrasco. Branco e preto medidos na camisa — o MESMO par do `manto.ts`.
  { clube: 'Tunaldo FC', tipo: 'batismo', fundador: null, manto: ['#0F0F0F', '#706F6F'] }, // ⚫⚓ Várzea (22/11) — faertes9, batismo, no assento do bot Espeto Corrido FC. Preto e cinza medidos na camisa — o MESMO par do `manto.ts`.
  { clube: 'Vila Yolanda FC', tipo: 'batismo', fundador: 107, manto: ['#025221', '#F2F2F1'] }, // 🐷💚 Várzea (30/11) — vf291204, plano Fundador, no assento do bot Boleiros da Brisa. Verde e branco medidos na camisa.
  { clube: 'Sporting Alagoas', tipo: 'batismo', fundador: null, manto: ['#013311', '#10B810'] }, // 🦅💚 Várzea (11/12) — marcelinho77augusto77, Batismo (Pix), no assento do bot Campo de Terra SC. Verde-escuro e verde-claro das listras medidos na camisa — o MESMO par do `manto.ts`.
  { clube: 'Femininos FC', tipo: 'batismo', fundador: 108, manto: ['#140F0B', '#F8B703'] }, // 👑🍷 Várzea (02/12) — matheusferrettia, plano Fundador (manual), no assento do bot Society do Zé. Preto e dourado medidos na camisa — o MESMO par do `manto.ts`.
  { clube: 'Sport Clube Betasso', tipo: 'batismo', fundador: 106, manto: ['#890329', '#F7F4F4'] }, // 🎸👑 Várzea (23/11) — caiomooca2013, plano Fundador, no assento do bot Falta Técnica FC. Grená e branco medidos na camisa — o MESMO par do `manto.ts`.
  { clube: 'Pirituba SF', tipo: 'batismo', fundador: 105, manto: ['#0199F6', '#FC22BC'] }, // 🐸👑 Várzea (23/11) — pedrosilveira0810, plano Fundador, no assento do bot Doze Contra Onze. Azul e rosa medidos na camisa — o MESMO par do `manto.ts`.
  { clube: 'Lavras FC', tipo: 'batismo', fundador: null, manto: ['#0A0806', '#F3AD03'] }, // 🐆👑 Várzea (26/11) — lavrasfc.pro, batismo por exceção do Diego (mesma arte do Eight8 FC), no assento do bot Canelada Real.
  { clube: 'Eight8 FC', tipo: 'batismo', fundador: null, manto: ['#0A0806', '#F3AD03'] }, // 🐆👑 Várzea (16/11) — hugopereirabrito, batismo, no assento do bot Galáticos do Bairro. Preto e dourado medidos na camisa — o MESMO par do `manto.ts`.
  { clube: 'Piranhão FC', tipo: 'batismo', fundador: 96, manto: ['#100F0E', '#E2E1E1'] }, // 🐟🏛️ Série D (29/10) — bruno.cunha2007, plano Fundador, no assento do bot Continental Real. Preto e branco medidos na camisa — o MESMO par do `manto.ts`.
  { clube: 'Goti FC', tipo: 'batismo', fundador: null, manto: ['#FCF9F9', '#D70506'] }, // 👑😴 (11/11) — klebim877; joga na sala do K9, sem vaga na pirâmide. Branco e vermelho medidos na camisa — o MESMO par do `manto.ts`.
  { clube: 'Calabresos FC', tipo: 'batismo', fundador: null, manto: ['#16100E', '#C71D07'] }, // 👑🌭 (11/11) — silviovicente87; joga na sala do K9, sem vaga na pirâmide. Preto e vermelho medidos na camisa — o MESMO par do `manto.ts`.
  { clube: 'Double Duo FC', tipo: 'batismo', fundador: 100, manto: ['#161016', '#A131BF'] }, // 👑💜 (09/11) — doublecontatocomercial, plano Fundador, streamer. Preto e roxo medidos na camisa — o MESMO par do `manto.ts`.
  { clube: 'Monarca Tricolor', tipo: 'batismo', fundador: 99, manto: ['#F2F1F3', '#D40101'] }, // 👑⚪🔴⚫ Série D (05/11) — danieltorresreus, plano Fundador, no assento do bot Excelsior SAF. Branco e vermelho medidos na camisa — o MESMO par do `manto.ts`.
  { clube: 'Paizão FC', tipo: 'batismo', fundador: 98, manto: ['#100F0F', '#D99C32'] }, // 👑🎩 Série D (30/10) — enzocromero9, plano Fundador, no assento do bot Monarca EC. Preto e dourado medidos na camisa — o MESMO par do `manto.ts`.
  { clube: 'Milan Recifense', tipo: 'batismo', fundador: null, manto: ['#C402F5', '#0C060A'] }, // 🐆💜 Série D (05/11) — danicorreafilho, no assento do bot Dragão Imperial. Roxo e preto medidos na camisa — o MESMO par do `manto.ts`.
  { clube: 'Príncipe Rubro Negro', tipo: 'batismo', fundador: null, manto: ['#C3030C', '#0D0707'] }, // 👑🔴⚫ Série D (02/11) — pedroglima50, no assento do bot Aurora Suprema. Vermelho e preto medidos na camisa — o MESMO par do `manto.ts`.
  { clube: 'Lulubaba FC', tipo: 'batismo', fundador: 95, manto: ['#161516', '#E3E2E2'] }, // 🧤🖤 Série D (29/10) — lucasfonseca363, no assento do bot Fênix Dourada; virou 🖋 Fundador no mesmo dia (arte nova, goleiro do Botafogo). Preto e branco medidos na camisa nova — o MESMO par do `manto.ts`.
  { clube: 'Neymar_FC', tipo: 'batismo', fundador: 97, manto: ['#F2D8B8', '#090806'] }, // 🐐👑 Série D (21/10) — sheeryarie772, no assento do bot Galáxia EC. Creme e preto medidos na camisa — o MESMO par do `manto.ts`.
  { clube: 'Labubu FC', tipo: 'batismo', fundador: null, manto: ['#EFEEED', '#03101F'] }, // 🐰⚪ Série A (14/10) — caelborba, no assento do Só Deus Sabe FC (que desceu pra C). Branco e azul-marinho medidos na camisa — o MESMO par do `manto.ts`. Sem nº de fundador (regra de 14/10: só o plano Fundador ganha)
  { clube: 'Rossini Money', tipo: 'batismo', fundador: 90, manto: ['#120D0D', '#C21C1B'] }, // 💴🔴⚫ Série A (12/10) — luizeduardorossini0013, no assento do Bagres de Wall Street FC (que desceu pra B). Preto e vermelho medidos na camisa — o MESMO par do `manto.ts`
  { clube: 'Le Prince FC', tipo: 'batismo', fundador: 87, manto: ['#0F0E0D', '#E6E2DD'] }, // 🐓👑 Várzea (08/10) — henriquejunger07, no assento do bot Perna de Pau City. Preto e branco medidos na camisa — o MESMO par do `manto.ts`
  { clube: 'Mengão Malvadão', tipo: 'batismo', fundador: 86, manto: ['#CE1313', '#171514'] }, // 🦅🔴⚫ Série A (06/10) — atilasoaresjr21, no assento do Nata de SP (que desceu pra B). Vermelho e preto medidos na camisa — o MESMO par do `manto.ts`
  { clube: 'K9 FC', tipo: 'batismo', fundador: 85, manto: ['#E5E8F3', '#0723B4'] }, // 👑🧊 Várzea (06/10) — kelvinoliveiraandradeenunes, no assento do bot Meia-Boca FC. Branco e azul medidos na camisa — o MESMO par do `manto.ts`
  { clube: 'Vieira FC', tipo: 'batismo', fundador: 84, manto: ['#171212', '#DE1B19'] }, // 😈🔴⚫ Série D (03/10) — felipe.vrod10, no assento do bot Prestígio FC. Preto e vermelho medidos na camisa — o MESMO par do `manto.ts`
  { clube: 'Gaviões SCCP', tipo: 'batismo', fundador: 83, manto: ['#161314', '#F9F8F8'] }, // 🦅⚫⚪ Série C (02/10) — kauealves584, no assento do bot Zorra FC. Preto e branco medidos na camisa — o MESMO par do `manto.ts`
  { clube: 'Guimarães SCI', tipo: 'batismo', fundador: 82, manto: ['#C50208', '#FEFBFC'] }, // 🔴⚪ Série A (02/10) — jadriovani, no assento do Tôka10 (que desceu pra B). Vermelho e branco medidos na camisa — o MESMO par do `manto.ts`
  { clube: 'Real Madruga', tipo: 'batismo', fundador: 81, manto: ['#F3F1F0', '#161412'] }, // 👒⚪ Série A (02/10) — luck.45, no assento do Bicho da Seda (que desceu pra B). Branco e preto medidos na camisa — o MESMO par do `manto.ts`
  { clube: 'Julia Barranquila', tipo: 'batismo', fundador: 77, manto: ['#E60205', '#F7F5F3'] }, // 🦈🔴⚪ vermelho e branco, medidos na camisa do dono (24/09) — o MESMO par do `manto.ts`
  { clube: 'Fabulous EC', tipo: 'batismo', fundador: 76, manto: ['#161011', '#CE0E17'] }, // 🦅🔴⚫ preto e vermelho, medidos na camisa do dono (23/09) — o MESMO par do `manto.ts`
  { clube: 'Xurupitas FC', tipo: 'batismo', fundador: 13, manto: ['#063215', '#F8EACF'] },
  { clube: 'Nightfull FC', tipo: 'batismo', fundador: 18, manto: ['#0A0A0A', '#D6D2CF'] },
  { clube: 'Murriz FC', tipo: 'batismo', fundador: 21, manto: ['#C81D1C', '#150A0A'] },
  { clube: 'Tôka10', tipo: 'batismo', fundador: 23, manto: ['#FCDC04', '#055E1D'] },
  { clube: 'Skyy FC', tipo: 'batismo', fundador: 24, manto: ['#237581', '#0D3558'] }, // 🦅 ❤️ Vasco da Gama (o Diego confirmou em 19/09). O coração dele fica ANOTADO AQUI, e não no `manto.ts`, porque o Skyy não tem linha lá: o manto dele foi escolhido no painel e mora só em `esc_socios`
  { clube: 'Marinheiros AS', tipo: 'socio', fundador: null, manto: ['#0D4926', '#F5EBE1'] },
  { clube: 'Leão da Estradinha', tipo: 'batismo', fundador: 28, manto: ['#950C0D', '#FFFFFF'] }, // 🎨 13/10: arte nova do dono, vermelho remedido na camisa
  { clube: 'Marreco FC', tipo: 'batismo', fundador: 29, manto: ['#04512A', '#E4CDA6'] }, // 🦆👑 verde e creme, medidos na prancha do dono (19/09)
  { clube: 'Pantera Negra FC', tipo: 'batismo', fundador: 74, manto: ['#191615', '#CB9D3E'] }, // 🐆👑 preto e dourado, medidos na prancha do dono (20/09) — o MESMO par do `manto.ts` (o `npm run batismos` reprova se discordarem)
  { clube: 'Grêmio FBPA', tipo: 'batismo', fundador: 75, manto: ['#141C24', '#0B6397'] }, // 🔵⚫⚪ preto e azul, medidos na camisa do dono (21/09) — o MESMO par do `manto.ts`
  { clube: 'Al Takhadao FC', tipo: 'batismo', fundador: 53, manto: ['#00461C', '#EE5400'] },
  { clube: 'Jurubeba FC', tipo: 'batismo', fundador: 54, manto: ['#F6BB06', '#053F42'] },
  { clube: 'Stocco FC', tipo: 'batismo', fundador: 56, manto: ['#050306', '#6A04D7'] },
  { clube: 'Final Boss FC', tipo: 'batismo', fundador: 57, manto: ['#CD0C12', '#070505'] },
  { clube: 'Vidraceiro FC', tipo: 'batismo', fundador: 58, manto: ['#2186D9', '#080809'] },
  { clube: 'Bagres 1993', tipo: 'batismo', fundador: 59, manto: ['#084C2C', '#F3F1EC'] },
  { clube: 'Nova Eclipse FC', tipo: 'batismo', fundador: 60, manto: ['#0A0A0A', '#E3E2E1'] },
  { clube: 'Sistematizados FC', tipo: 'batismo', fundador: 61, manto: ['#0D0C10', '#6E16C3'] },
  { clube: 'Briga de Galo FC', tipo: 'batismo', fundador: 62, manto: ['#0F0E0E', '#EAE5E1'] },
  { clube: 'São Marcos Antônio FC', tipo: 'batismo', fundador: 68, manto: ['#033E23', '#ECEAD4'] },
  { clube: 'Bonança SSFC', tipo: 'batismo', fundador: 63, manto: ['#101210', '#F1C02C'] }, // 🔊 ❤️ São Paulo (19/09)
  { clube: 'Só Deus Sabe FC', tipo: 'batismo', fundador: 65, manto: ['#12100F', '#D19B36'] },
  { clube: 'Bagres de Wall Street FC', tipo: 'batismo', fundador: 66, manto: ['#100E0D', '#EAAD3D'] },
  { clube: 'Leite de Verdade FC', tipo: 'batismo', fundador: 67, manto: ['#EBE0CD', '#090908'] },
  { clube: 'Fala D10', tipo: 'batismo', fundador: 64, manto: ['#0E0C0B', '#DD9C30'] },
  { clube: 'Corporação Capsule FC', tipo: 'batismo', fundador: 55, manto: ['#050A13', '#0C5CB3'] },
  { clube: 'Inter de Bailão', tipo: 'batismo', fundador: 30, manto: ['#0040CD', '#040609'] }, // 🪩 ex-Alfacehh (renomeado pelo dono em 14/09)
  { clube: 'Barcenite FC', tipo: 'batismo', fundador: 31, manto: ['#F2B010', '#013882'] },
  { clube: 'Manfré FC', tipo: 'batismo', fundador: 34, manto: ['#EC121C', '#0135A3'] },
  { clube: 'Remoçada', tipo: 'batismo', fundador: 35, manto: ['#072246', '#F8F8F8'] },
  { clube: 'Scorporila FC', tipo: 'batismo', fundador: 36, manto: ['#161516', '#E3DCD6'] },
  { clube: 'Deportivo Montreal', tipo: 'batismo', fundador: 37, manto: ['#0C0C0C', '#FFFFFF'] },
  { clube: 'Marolados FC', tipo: 'batismo', fundador: 38, manto: ['#024623', '#F5EBD7'] },
  { clube: 'Papão United Madrid', tipo: 'batismo', fundador: 39, manto: ['#001A6C', '#D4D6DD'] },
  { clube: 'Eros FC', tipo: 'batismo', fundador: 40, manto: ['#C2452F', '#7C7C7C'] }, // 🐶 era 'socio' por engano — no banco e no apoio.tsx é batismo nº 40 (achado 28/09 na entrada de gala)
  { clube: 'Sapekeiros FC', tipo: 'batismo', fundador: 41, manto: ['#0C0C0C', '#C9A227'] },
  { clube: 'Rei da Bola FC', tipo: 'batismo', fundador: 70, manto: ['#D4121F', '#121010'] },
  { clube: 'Raiva Cajuri FC', tipo: 'batismo', fundador: 71, manto: ['#0F0505', '#C40B0E'] },
  { clube: 'Seven City', tipo: 'batismo', fundador: 42, manto: ['#0F0E0D', '#D99E44'] }, // 17/10: arte nova preta e dourada (era verde e creme)
  { clube: 'Tricolor do Arruda FC', tipo: 'batismo', fundador: 43, manto: ['#110D0E', '#F5F2EF'] },
  { clube: 'Coringas do Diniz', tipo: 'batismo', fundador: 44, manto: ['#FFFFFF', '#0C0C0C'] },
  { clube: 'Nata de SP', tipo: 'batismo', fundador: 45, manto: ['#FFC400', '#0C0C0C'] },
  { clube: 'Crias do Bigão', tipo: 'batismo', fundador: 46, manto: ['#0E62AA', '#FCD111'] },
  { clube: 'Theuzudo FC', tipo: 'batismo', fundador: 47, manto: ['#F06000', '#0C0C0C'] },
  { clube: 'São Luiz FC', tipo: 'batismo', fundador: 48, manto: ['#C70107', '#080808'] },
  { clube: 'Milhaça FC', tipo: 'batismo', fundador: 49, manto: ['#AE1A13', '#F3B212'] },
  { clube: 'Esqueceram do Lluch', tipo: 'batismo', fundador: 50, manto: ['#C00018', '#111111'] },
  { clube: 'La Bestia Negra', tipo: 'batismo', fundador: 51, manto: ['#011B8A', '#E8E8EB'] },
  { clube: 'SC Ferrari', tipo: 'batismo', fundador: 52, manto: ['#C2452F', '#141414'] },
  { clube: 'Daddy & Alice', tipo: 'socio', fundador: 33, manto: ['#750B73', '#1C0A19'] }, // 🎩🐇 (10/12) — nome curto por ordem do Diego ("Daddy & Alice apenas"; o escudo e a gala dizem "in Borderland") — mickael.mearepresentacoes, Fundador nº33 desde 08/08 (ex-Dérick FC); clube próprio SEM assento na pirâmide, igual ao Futpoint
  { clube: 'Futpoint FC', tipo: 'socio', fundador: 93, manto: ['#181818', '#B89040'] },
  { clube: 'Internacional de Madrid', tipo: 'batismo', fundador: 69, manto: ['#A90605', '#FCF6F1'] },
  { clube: 'Fridão FC', tipo: 'batismo', fundador: 72, manto: ['#161616', '#D5D5D5'] },
  { clube: 'Pesadelo Verde FC', tipo: 'batismo', fundador: 73, manto: ['#030A04', '#597751'] },
]

/** chave de comparação: ignora caixa, acento e o FC/EC/SC/AS do fim */
export const chaveClube = (nome: string): string =>
  nome.normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/\s+(FC|EC|SC|AS)$/i, '')
    .toLowerCase().replace(/[^a-z0-9]/g, '')

const PORCHAVE = new Map(BATISMOS.map(b => [chaveClube(b.clube), b]))
/** acha o clube pelo nome (qualquer forma: com FC, sem acento, minúsculo) */
export const batismoDe = (nome: string): Batismo | null => PORCHAVE.get(chaveClube(nome)) ?? null

/**
 * 🎽 as 2 cores do manto de um clube, pelo NOME. `null` = clube de CPU, ou
 * batismo cujo dono ainda não mandou camisa — e aí quem chamou usa o genérico.
 */
export const mantoDoClube = (nome?: string | null): [string, string] | null =>
  (nome ? batismoDe(nome)?.manto ?? null : null)
