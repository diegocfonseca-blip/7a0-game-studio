// Artes originais do acervo scripts/kits, publicadas como arquivos separados.
//
// ⚠️ NOME DE ARQUIVO LEVA VERSÃO (-v1, -v2…) — e isto NÃO é frescura. Estes arquivos
// moram em `public/`, então o endereço deles é FIXO: não ganham hash como o resto do
// build. Se a arte muda e o nome não, o navegador continua servindo a VELHA do cache.
// Foi o que aconteceu com o Neymarzetti em 16/09: a camisa branca subiu, o deploy
// fechou verde, e o Diego continuou vendo a preta — *"aquela camisa antiga do
// Neymarzetti porém N quero mais"*. Arte nova = NOME NOVO, sempre.
// Carregadas somente no detalhe do clube; sem manto inventado ou vínculo por e-mail.
import { ehMeuClube, meuEscudoBatismo } from './mimos'

/** 🎽 a camisa da Loja do Clube: pelo NOME do clube e, se o clube é o MEU (e-mail do
 *  batismo, `mimos.ts`), pela camisa do batismo mesmo que eu tenha dado outro nome ao
 *  clube na carreira. Regra do Diego (28/09): *"o que vale sempre é o e-mail de batismo"*.
 *  Caso de 09/10: o dono do La Bestia Negra joga a carreira como "Cruzeiro Esporte
 *  Clube²" e a Loja mostrava a camisa genérica em vez da dele. */
export function camisaSalaoDe(time: string): string | undefined {
  const direta = CAMISAS_SALAO[time]
  if (direta) return direta
  const batismo = ehMeuClube(time) ? meuEscudoBatismo() : null
  return batismo ? CAMISAS_SALAO[batismo] : undefined
}

export const CAMISAS_SALAO: Record<string, string> = {
  "Al Takhadao FC": "al-takahdao-camisa.webp",
  "Tricolor do Arruda FC": "arruda-camisa.webp",
  "Bagres 1993": "bagres-camisa.webp",
  "Bagres de Wall Street FC": "bagreswallst-camisa.webp",
  "Bicho da Seda": "bichodaseda-camisa.webp",
  "Crias do Bigão": "bigao-camisa.webp",
  "Bonança SSFC": "bonanca-camisa.webp",
  "Briga de Galo FC": "brigadegalo-camisa.webp",
  "Corporação Capsule FC": "capsule-camisa.webp",
  "Fala D10": "falad10-camisa.webp",
  "Final Boss FC": "finalboss-camisa.webp",
  // 🔁 19/09: camisa NOVA (o dono refez a prancha). O nome do arquivo mudou de
  // propósito — endereço fixo é cache de navegador, e quem já tinha aberto a Loja
  // continuaria vendo a camisa velha pra sempre. É o aviso que o `npm run salao` dá.
  "Futpoint FC": "futpoint-camisa-v2.webp",
  "Marreco FC": "marreco-camisa-v1.webp",
  "Pantera Negra FC": "pantera-camisa-v1.webp",
  "Grêmio FBPA": "gremio-camisa-v1.webp", // 🐆👑 com -v1 de propósito: endereço fixo é cache de navegador, e no dia em que a arte trocar quem já abriu a Loja continuaria vendo a velha
  "Rei da Bola FC": "reidabola-camisa-v1.webp",
  "Murriz FC": "murriz-camisa-v1.webp",
  "Nightfull FC": "nightfull-camisa-v1.webp",
  "Barcenite FC": "barcenite-camisa-v1.webp",
  "Scorporila FC": "scorporila-camisa-v1.webp",
  "Marolados FC": "marolados-camisa-v1.webp",
  "Marinheiros AS": "marinheiros-camisa-v1.webp",
  "Raiva Cajuri FC": "raivacajuri-camisa-v1.webp", // 🥊 batismo de 16/09 (feliperamiro0501)
  "Tôka10": "toka10-camisa-v2.webp", // 🧢 arte renovada em 16/09 (ofc.toka10) // 👑🦁 batismo de 16/09 (caiobegnamii)
  "Inter de Bailão": "interbailao-camisa.webp", // 🪩 ex-Alfacehh (renomeado 14/09) — a 1ª camisa de verdade dele no salão
  "Jurubeba FC": "jurubeba-camisa.webp",
  "Leão da Estradinha": "leao-estradinha-camisa.webp",
  "Leite de Verdade FC": "leitedeverdade-camisa.webp",
  "White Thigs do GuGu": "gugu-camisa-v1.webp", // ⚽🥋 o 1º batismo da história — a 1ª camisa de verdade dele na Loja (18/09)
  "Esqueceram do Lluch": "lluch-camisa.webp",
  "Manfré FC": "manfre-camisa.webp",
  "Nova Eclipse FC": "novaeclipse-camisa.webp",
  "Papão United Madrid": "papao-camisa-v2.webp",
  "Seven City": "sevencity-camisa-v2.webp", // 17/10: camisa nova preta e dourada
  "Sistematizados FC": "sistematizados-camisa.webp",
  "Skyy FC": "skyy-camisa.webp",
  "Só Deus Sabe FC": "sodeussabe-camisa.webp",
  "Stocco FC": "stocco-camisa.webp",
  "Vidraceiro FC": "vidraceiro-camisa.webp",
  "Vasco SAF": "vasco-saf-camisa-v1.webp", // ⚽🏴‍☠️ com -v1 de propósito: endereço fixo é cache de navegador
  "Cruzeiro de Berretinho": "cruzeiro-berretinho-camisa-v1.webp", // ⭐🐺 25/09 — com -v1 de propósito (cache do navegador)
  "El Mineiro": "el-mineiro-camisa-v1.webp", // 🐓 27/09 — com -v1 de propósito (cache do navegador)
  "Guimarães SCI": "guimaraes-camisa-v1.webp", // 🔴⚪ Guimarães SCI (jadriovani, 02/10)
  "Gaviões SCCP": "gavioes-camisa-v1.webp", // 🦅⚫⚪ Gaviões SCCP (kauealves584, 02/10)
  "Arrogantchi FC": "arrogantchi-camisa-v1.webp", // 😜🔵⚫ Arrogantchi FC (heitormonaco98, 08/10)
  "Inter Vale FC": "intervale-camisa-v1.webp", // 🥊⚫⚪ Inter Vale FC (marcus.viniciuslopessantos79, 12/10)
  "ComVerissimo FC": "comverissimo-camisa-v1.webp", // 🟢⚪ ComVerissimo FC (cesar.verissimo27, 15/10)
  "Cuiudos FC": "cuiudos-camisa-v1.webp", // 🤠🔵 Cuiudos FC (matheussoaresg2018, 17/10)
  "Wen Milan B": "wenmilan-camisa-v1.webp", // 😈🔴⚫ Wen Milan B (vittor@tidex, 17/10)
  "Chelsão da Massa FC": "chelsao-camisa-v1.webp", // 🦁🔵 Chelsão da Massa FC (ccaonta, 16/10)
  "Double Duo FC": "doubleduo-camisa-v1.webp", // 👑💜 Double Duo FC (doublecontatocomercial, 09/11)
  "Calabresos FC": "calabresos-camisa-v1.webp", // 👑🌭 Calabresos FC (silviovicente87, 11/11)
  "Goti FC": "goti-camisa-v1.webp", // 👑😴 Goti FC (klebim877, 11/11)
  "Monarca Tricolor": "monarca-tricolor-camisa-v1.webp", // 👑⚪🔴⚫ Monarca Tricolor (danieltorresreus, 05/11)
  "Paizão FC": "paizao-camisa-v1.webp", // 👑🎩 Paizão FC (enzocromero9, 30/10)
  "Piranhão FC": "piranhao-camisa-v1.webp", // 🐟🏛️ Piranhão FC (bruno.cunha2007, 29/10)
  "Milan Recifense": "milan-recifense-camisa-v1.webp", // 🐆💜 Milan Recifense (danicorreafilho, 05/11)
  "Príncipe Rubro Negro": "principe-camisa-v1.webp", // 👑🔴⚫ Príncipe Rubro Negro (pedroglima50, 02/11)
  "Lulubaba FC": "lulubaba-camisa-v2.webp", // 🧤🖤 Lulubaba FC (lucasfonseca363, 29/10; v2 = a camisa preta e branca do Botafogo, quando virou Fundador)
  "dSouza FC": "dsouza-camisa-v1.webp", // 🐶💚 dSouza FC (alexandre12cdm, 28/10)
  "Leões da Tuf EC": "leoestuf-camisa-v1.webp", // 🦁🇧🇷 Leões da Tuf EC (sergioricardocf16, 14/11)
  "Reffatti FC": "reffatti-camisa-v1.webp", // 🎮👑 Reffatti FC (leoreffattig, 15/11)
  "História dos Gigantes": "hgigantes-camisa-v1.webp", // 🧔⚽ História dos Gigantes (will.a.n, 16/11)
  "Ceará SP Club": "cearasp-camisa-v1.webp", // 👑⚫ Ceará SP Club (lucasnicodemosqq, 19/11)
  "Império FC": "imperio-camisa-v1.webp", // 👑🦡 Império FC (leodicasttro, 20/11)
  "Tunaldo FC": "tunaldo-camisa-v1.webp", // ⚫⚓ Tunaldo FC (faertes9, 22/11)
  "Vila Yolanda FC": "vilayolanda-camisa-v1.webp", // 🐷💚 Vila Yolanda FC (vf291204, 30/11)
  "Daddy & Alice": "daddyalice-camisa-v1.webp", // 🎩🐇 Daddy & Alice in Borderland (mickael.mearepresentacoes, Fundador nº33, 10/12)
  "Sporting Alagoas": "sporting-alagoas-camisa-v1.webp", // 🦅💚 Sporting Alagoas (marcelinho77augusto77, 11/12)
  "Femininos FC": "femininos-camisa-v1.webp", // 👑🍷 Femininos FC (matheusferrettia, 02/12)
  "Sport Clube Betasso": "betasso-camisa-v1.webp", // 🎸👑 Sport Clube Betasso (caiomooca2013, 23/11)
  "Pirituba SF": "pirituba-camisa-v1.webp", // 🐸👑 Pirituba SF (pedrosilveira0810, 23/11)
  "Lavras FC": "lavras-camisa-v1.webp", // 🐆 26/11: lavrasfc.pro (mesma camisa do Eight8 FC, exceção do Diego)
  "Eight8 FC": "lavras-camisa-v1.webp", // 🔁 25/11: ex-Lavras FC // 🐆👑 Lavras FC (hugopereirabrito, 16/11)
  "Cabuloso JP": "cabuloso-camisa-v1.webp", // 🦊👑 Cabuloso JP (rafaelazevedo455, 21/11)
  "Obelisko FC": "obelisko-camisa-v1.webp", // 👁️👑 Obelisko FC (felipefazzio, 18/11)
  "Duarte FC": "duarte-camisa-v1.webp", // 🧤👑 Duarte FC (luizfelipeduarte212, 18/11)
  "Cabritiiin F.C": "cabritiiin-camisa-v1.webp", // 🐐👑 Cabritiiin F.C (lucassaboia14, 13/11)
  "Vila Esporte Clube": "vila-camisa-v1.webp", // ⭐🦁 Vila Esporte Clube (oluisantonio.contato, 27/10)
  "Neymar_FC": "neymarfc-camisa-v1.webp", // 🐐👑 Neymar FC (sheeryarie772, 21/10)
  "Labubu FC": "labubu-camisa-v1.webp", // 🐰⚪ Labubu FC (caelborba, 14/10)
  "Rossini Money": "rossini-camisa-v1.webp", // 💴🔴⚫ Rossini Money (luizeduardorossini0013, 12/10)
  "Le Prince FC": "leprince-camisa-v1.webp", // 🐓👑 Le Prince FC (henriquejunger07, 08/10)
  "Mengão Malvadão": "mengao-camisa-v1.webp", // 🦅🔴⚫ Mengão Malvadão (atilasoaresjr21, 06/10)
  "K9 FC": "k9-camisa-v1.webp", // 👑🧊 K9 FC (kelvinoliveiraandradeenunes, 06/10)
  "Vieira FC": "vieira-camisa-v1.webp", // 😈🔴⚫ Vieira FC (felipe.vrod10, 03/10)
  "Real Madruga": "madruga-camisa-v1.webp", // 👒⚪ Real Madruga (luck.45, 02/10)
  "Julia Barranquila": "julia-camisa-v1.webp", // 🦈🔴⚪ com -v1 de propósito: endereço fixo é cache de navegador
  "Fabulous EC": "fabulous-camisa-v1.webp", // 🦅🔴⚫ com -v1 de propósito: endereço fixo é cache de navegador
  "Xurupitas FC": "xurupitas-camisa.webp",
  "Neymarzetti": "neymarzetti-camisa-v2.webp",
  "Milhaça FC": "milhaca.webp",
  "São Luiz FC": "saoluiz-camisa-v2.webp",
  "Theuzudo FC": "theuzudo.webp",
  // ── 🧺 A GAVETA ESQUECIDA (18/09) ─────────────────────────────────────────
  // O Diego pegou: *"a camisa do La Bestia Negra não atualizou"*. Não era cache,
  // nem arte errada: o clube NUNCA esteve nesta lista. A arte que o dono mandou
  // estava parada em `scripts/kits/` desde o dia do batismo — ou seja, o post
  // saiu com a camisa certa e a LOJA DO CLUBE mostrava o molde genérico (camisa
  // creme + escudo de letra). Varrendo os 53 batismos/sócios, o mesmo tinha
  // acontecido com outros quatro. Publicados todos de uma vez aqui.
  "La Bestia Negra": "bestia-camisa-v1.webp",                       // 🦊 eltonfrossard45 (arte do dono desde 09/08; renovada em 18/09)
  "Pesadelo Verde FC": "pesadelo-camisa-v1.webp",                   // 🌑🐺 portaltech.ep (18/09)
  "Fridão FC": "fridao-camisa-v1.webp",                             // 🐴 felipe.ofrida (16/09)
  "São Marcos Antônio FC": "saomarcosantonio-camisa-v1.webp",       // 😇🐷 marcomak03 (13/09)
  "Internacional de Madrid": "internacional-madrid-camisa-v1.webp", // 👑 matheusstefanello372 (14/09)
  "Remoçada": "remocada-camisa-v1.webp",                            // 🦁⚡ luiz.maia.luiz (arte do dono em 18/09)
}

// Janela de exibição das camisas em quatro artes antigas que também têm shorts.
// Mantém o arquivo original e não mostra a parte inferior do conjunto.
export const RECORTE_CAMISA: Record<string, [number, number, number]> = {
  "Papão United Madrid": [175, 321, 219],
  // 🦇 Neymarzetti saiu daqui em 16/09: a arte NOVA é SÓ A CAMISA (547x700). A velha
  // era o uniforme inteiro (343x620, com calção) e por isso precisava de janela — com
  // a janela ligada, a camisa nova sairia cortada no meio.
  "Milhaça FC": [413, 620, 425],
}
