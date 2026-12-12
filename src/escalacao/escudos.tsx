// ─── 🛡️ ESCUDOS DOS CLUBES — desenhados POR CÓDIGO (peso ZERO no servidor) ──
// Mockup aprovado pelo Diego (04/08). Nada de imagem baixada: o brasão nasce do
// NOME do time. O gerador lê as palavras ("Sertão" → cacto, "meias" → par de
// meias, "fogo" → labareda); sem palavra conhecida, cai num sorteio FIXO do nome
// (mesmo escudo em todo aparelho, pra sempre). Serve os ~134 times do jogo E
// qualquer time de batismo que o usuário inventar, sem custo nenhum.
//
// ⚠️ REGRA DE SEGURANÇA (decisão do Diego): paródia de clube real NUNCA vira
// cópia. "Flamengo do Sertão" lê «Sertão» (cacto), não «Flamengo» — escudo de
// clube profissional é marca registrada e não entra aqui de jeito nenhum.
//
// 💰 LOGO ARTESANAL: quem paga entra em LOGOS_PRONTAS (nome → desenho próprio) e
// passa na frente do automático. É só acrescentar no mapa lá embaixo.
//
// 🖼️ EXCEÇÃO APROVADA (Diego, 10/08): batismo pode usar ARTE PRÓPRIA em imagem
// quando o dono manda o arquivo (caso Tôka10). Regra prática: webp comprimido,
// kit inteiro ≤ ~40 KB (o site tem ~3 MB, então isso é ~1% — irrelevante).
import { identidadeDoMeuClube, useIdentidadeRevision } from './clube-identidade-private'
import type { EscudoIdentidade } from './clube-identidade-model'
import { ESCUDOS_NBA } from './escudos-nba'
import { getSport } from './sport'
import { escudosOficiaisLigados } from './escudo-oficial-chave'
import { ESCUDOS_OFICIAIS } from './escudos-oficiais'
import type { ReactNode } from 'react'
import tokaEscudoImg from './img/toka10-escudo.webp'
import erosEscudoImg from './img/eros-escudo.webp'
import sapekEscudoImg from './img/sapek-escudo.webp'
import arrudaEscudoImg from './img/arruda-escudo.webp'
import punetaEscudoImg from './img/puneta-escudo.webp' // 🛡️ escudo AVULSO pago (19/11) — só a conta que pagou vê, via ESCUDO_AVULSO_CONTAS (manto.ts)
import coringasEscudoImg from './img/coringas-escudo.webp'
import nataEscudoImg from './img/nata-escudo.webp'
import theuzudoEscudoImg from './img/theuzudo-escudo.webp' // 🦇 Theuzudo FC (matheusfilipealves): arte própria do dono
import saoluizEscudoImg from './img/saoluiz-escudo.webp' // 🐶 São Luiz FC (gabrielnegreirosamaral99): arte própria do dono
import papaoEscudoImg from './img/papao-escudo.webp' // 🐺 Papão United Madrid (agrostinho88): arte própria do dono
import lluchEscudoImg from './img/lluch-escudo.webp' // 🏠 Esqueceram do Lluch FC (lluchmarcel81): arte própria do dono
import neymarzettiEscudoImg from './img/neymarzetti-escudo.webp' // 🦇 Neymarzetti (diego.c.fonseca): arte própria do dono — RENOVADA em 16/09 (morcego-N cromado + letreiro; 345x360, antes 360x299)
import milhacaEscudoImg from './img/milhaca-escudo.webp' // 🌽 Milhaça FC (igormarquesn99 / @igumarques): arte própria do dono, 24/08
import takahdaoEscudoImg from './img/al-takahdao-escudo.webp' // 🦜🛒 Al Takahdao FC (fontourajoao04): arte própria do dono, 01/09
import capsuleEscudoImg from './img/capsule-escudo.webp' // 🐉 Corporação Capsule FC (contatovegetta14): arte própria do dono, 03/09
import stoccoEscudoImg from './img/stocco-escudo.webp' // ⚡ Stocco FC (stoccoassessoria): arte própria do dono, 04/09
import finalBossEscudoImg from './img/finalboss-escudo.webp' // 🐂 Final Boss FC (gustavo99828): arte própria do dono, 05/09
import novaEclipseEscudoImg from './img/novaeclipse-escudo.webp' // 🌑 Nova Eclipse FC (jh9415474): arte própria do dono, 07/09
import sistematizadosEscudoImg from './img/sistematizados-escudo.webp' // 🎮 Sistematizados FC (gaancaxd): arte própria do dono, 07/09
import brigaDeGaloEscudoImg from './img/brigadegalo-escudo.webp' // 🐓 Briga de Galo FC (pedrovianacarneiroq): arte própria do dono, 08/09
import saoMarcosAntonioEscudoImg from './img/saomarcosantonio-escudo.webp' // 😇🐷 São Marcos Antônio FC (marcomak03): arte própria do dono, 13/09
import interMadridEscudoImg from './img/internacional-madrid-escudo.webp' // 👑 Internacional de Madrid (matheusstefanello372): arte própria do dono, 14/09
import raivaCajuriEscudoImg from './img/raivacajuri-escudo.webp' // 🥊 Raiva Cajuri FC (feliperamiro0501): arte própria do dono, 16/09
import reiDaBolaEscudoImg from './img/reidabola-escudo.webp' // 👑🦁 Rei da Bola FC (caiobegnamii): arte própria do dono, 16/09
import murrizEscudoImg from './img/murriz-escudo.webp' // ⚔️ Murriz FC (msb102010): arte própria do dono, RENOVADA em 16/09 (antes era SVG desenhado à mão)
import barceniteEscudoImg from './img/barcenite-escudo.webp' // 🛡️🐈 Barcenite FC (ricardopessoafreire): arte própria do dono, RENOVADA em 16/09 (antes era SVG desenhado à mão)
import marinheirosEscudoImg from './img/marinheiros-escudo.webp' // ⚓🐷 Marinheiros AS (feehcamp11): arte própria do dono, RENOVADA em 16/09 (antes era SVG desenhado à mão)
import fridaoEscudoImg from './img/fridao-escudo.webp' // 🐴 Fridão FC (felipe.ofrida): arte própria do dono, batismo de 16/09
import guguEscudoImg from './img/gugu-escudo.webp' // ⚽🥋 White Thigs do GuGu: arte própria do dono — o 1º BATISMO da história finalmente com escudo (18/09)
import pesadeloEscudoImg from './img/pesadelo-escudo.webp' // 🌑🐺 Pesadelo Verde FC (portaltech.ep): arte própria do dono, batismo de 18/09
import remocadaEscudoImg from './img/remocada-escudo.webp' // 🦁⚡ Remoçada (luiz.maia.luiz): arte própria do dono, RENOVADA em 18/09 (antes era SVG desenhado à mão)
import bestiaEscudoImg from './img/bestia-escudo.webp' // 🦊 La Bestia Negra (eltonfrossard45): arte própria do dono, RENOVADA em 18/09 (antes era SVG desenhado à mão)
import maroladosEscudoImg from './img/marolados-escudo.webp' // 🛡️🌱 Marolados FC (paisagensetrilha): arte própria do dono, RENOVADA em 16/09 (antes era SVG desenhado à mão)
import scorporilaEscudoImg from './img/scorporila-escudo.webp' // 🦍🦂 Scorporila FC (lucassrribeiroo2023): arte própria do dono, RENOVADA em 16/09 (antes era SVG desenhado à mão)
import nightfullEscudoImg from './img/nightfull-escudo.webp' // 🐓🌙 Nightfull FC (guilhermevictor539): arte própria do dono, RENOVADA em 16/09 (antes era SVG desenhado à mão)
import interBailaoEscudoImg from './img/inter-bailao-escudo.webp' // 🪩 Inter de Bailão (matheus223lms, ex-Alfacehh): arte própria do dono, 14/09
import bonancaEscudoImg from './img/bonanca-escudo.webp' // 🔊 Bonança SSFC (duselecta): arte própria do dono, 09/09
import falaD10EscudoImg from './img/falad10-escudo.webp' // 🎙️ Fala D10 (diegohdsf): arte própria do dono, 09/09
import soDeusSabeEscudoImg from './img/sodeussabe-escudo.webp' // 🙏 Só Deus Sabe FC (contateste577660006): arte própria do dono, 09/09
import bagresWallStEscudoImg from './img/bagreswallst-escudo.webp' // 🐟📉 Bagres de Wall Street FC (iago.cortellini): arte propria do dono, 09/09
import bichoDaSedaEscudoImg from './img/bichodaseda-escudo.webp' // 🐛 Bicho da Seda (davisantana1312): arte NOVA do dono, 09/09 (substitui o SVG desenhado a mao de 10/08)
import vascoSafEscudoImg from './img/vasco-saf-escudo.webp' // ⚽🏴‍☠️ Vasco SAF (brunnodeluca90): arte própria do dono
import cruzeiroBerretinhoEscudoImg from './img/cruzeiro-berretinho-escudo.webp' // ⭐🐺 Cruzeiro de Berretinho (weslleygomes749): arte própria do dono
import elMineiroEscudoImg from './img/el-mineiro-escudo.webp' // 🐓 El Mineiro (bastosmbc): arte própria do dono
import guimaraesEscudoImg from './img/guimaraes-escudo.webp' // 🔴⚪ Guimarães SCI (jadriovani): arte própria do dono
import gavioesEscudoImg from './img/gavioes-escudo.webp' // 🦅⚫⚪ Gaviões SCCP (kauealves584): arte própria do dono
import vieiraEscudoImg from './img/vieira-escudo.webp' // 😈🔴⚫ Vieira FC (felipe.vrod10): arte própria do dono
import mengaoEscudoImg from './img/mengao-escudo.webp' // 🦅🔴⚫ Mengão Malvadão (atilasoaresjr21): arte própria do dono
import arrogantchiEscudoImg from './img/arrogantchi-escudo.webp' // 😜🔵⚫ Arrogantchi FC (heitormonaco98): arte própria do dono
import intervaleEscudoImg from './img/intervale-escudo.webp' // 🥊⚫⚪ Inter Vale FC (marcus.viniciuslopessantos79): arte própria do dono
import comverissimoEscudoImg from './img/comverissimo-escudo.webp' // 🟢⚪ ComVerissimo FC (cesar.verissimo27): arte própria do dono, 15/10
import cuiudosEscudoImg from './img/cuiudos-escudo.webp' // 🤠🔵 Cuiudos FC (matheussoaresg2018): arte própria do dono, 17/10
import wenMilanEscudoImg from './img/wenmilan-escudo.webp' // 😈🔴⚫ Wen Milan B (vittor@tidex): arte própria do dono, 17/10
import chelsaoEscudoImg from './img/chelsao-escudo.webp' // 🦁🔵 Chelsão da Massa FC (ccaonta): arte própria do dono, 16/10
import doubleduoEscudoImg from './img/doubleduo-escudo.webp' // 👑💜 Double Duo FC (doublecontatocomercial): arte própria do dono, 09/11
import calabresosEscudoImg from './img/calabresos-escudo.webp' // 👑🌭 Calabresos FC (silviovicente87): arte própria do dono, 11/11
import gotiEscudoImg from './img/goti-escudo.webp' // 👑😴 Goti FC (klebim877): arte própria do dono, 11/11
import monarcaEscudoImg from './img/monarca-tricolor-escudo.webp' // 👑⚪🔴⚫ Monarca Tricolor (danieltorresreus): arte própria do dono, 05/11
import paizaoEscudoImg from './img/paizao-escudo.webp' // 👑🎩 Paizão FC (enzocromero9): arte própria do dono, 30/10
import piranhaoEscudoImg from './img/piranhao-escudo.webp' // 🐟🏛️ Piranhão FC (bruno.cunha2007): arte própria do dono, 29/10
import milanRecifenseEscudoImg from './img/milan-recifense-escudo.webp' // 🐆💜 Milan Recifense (danicorreafilho): arte própria do dono, 05/11
import principeEscudoImg from './img/principe-escudo.webp' // 👑🔴⚫ Príncipe Rubro Negro (pedroglima50): arte própria do dono, 02/11
import lulubabaEscudoImg from './img/lulubaba-escudo.webp' // 🧤💛 Lulubaba FC (lucasfonseca363): arte própria do dono, 29/10
import dsouzaEscudoImg from './img/dsouza-escudo.webp' // 🐶💚 dSouza FC (alexandre12cdm): arte própria do dono, 28/10
import leoestufEscudoImg from './img/leoestuf-escudo.webp' // 🦁🇧🇷 Leões da Tuf EC (sergioricardocf16): arte própria do dono, 14/11
import reffattiEscudoImg from './img/reffatti-escudo.webp' // 🎮👑 Reffatti FC (leoreffattig): arte própria do dono, 15/11
import hgigantesEscudoImg from './img/hgigantes-escudo.webp' // 🧔⚽ História dos Gigantes (will.a.n): arte própria do dono, 16/11
import cearaspEscudoImg from './img/cearasp-escudo.webp' // 👑⚫ Ceará SP Club (lucasnicodemosqq): arte própria do dono, 19/11
import imperioEscudoImg from './img/imperio-escudo.webp' // 👑🦡 Império FC (leodicasttro): arte própria do dono, 20/11
import tunaldoEscudoImg from './img/tunaldo-escudo.webp' // ⚫⚓ Tunaldo FC (faertes9, batismo de 22/11): arte própria do dono
import vilayolandaEscudoImg from './img/vilayolanda-escudo.webp' // 🐷💚 Vila Yolanda FC (vf291204, Fundador de 30/11): arte própria do dono
import daddyaliceEscudoImg from './img/daddyalice-escudo.webp' // 🎩🐇 Daddy & Alice in Borderland (mickael.mearepresentacoes, Fundador nº33): arte própria do dono, 10/12
import sportingAlagoasEscudoImg from './img/sporting-alagoas-escudo.webp' // 🦅💚 Sporting Alagoas (marcelinho77augusto77, Batismo de 11/12): arte própria do dono
import femininosEscudoImg from './img/femininos-escudo.webp' // 👑🍷 Femininos FC (matheusferrettia, Fundador de 02/12): arte própria do dono
import betassoEscudoImg from './img/betasso-escudo.webp' // 🎸👑 Sport Clube Betasso (caiomooca2013, Fundador de 23/11): arte própria do dono
import piritubaEscudoImg from './img/pirituba-escudo.webp' // 🐸👑 Pirituba SF (pedrosilveira0810, Fundador de 23/11): arte própria do dono
import lavrasEscudoImg from './img/lavras-escudo.webp' // 🐆👑 Lavras FC (hugopereirabrito): arte própria do dono, 16/11
import cabritiiinEscudoImg from './img/cabritiiin-escudo.webp' // 🐐👑 Cabritiiin F.C (lucassaboia14): arte própria do dono, 13/11
import duarteEscudoImg from './img/duarte-escudo.webp' // 🧤👑 Duarte FC (luizfelipeduarte212): arte própria do dono, 18/11
import cabulosoEscudoImg from './img/cabuloso-escudo.webp' // 🦊👑 Cabuloso JP (rafaelazevedo455): arte própria do dono, 21/11
import obeliskoEscudoImg from './img/obelisko-escudo.webp' // 👁️👑 Obelisko FC (felipefazzio): arte própria do dono, 18/11
import vilaEscudoImg from './img/vila-escudo.webp' // ⭐🦁 Vila Esporte Clube (oluisantonio.contato): arte própria do dono, 27/10
import neymarfcEscudoImg from './img/neymarfc-escudo.webp' // 🐐👑 Neymar FC (sheeryarie772): arte própria do dono, 21/10
import labubuEscudoImg from './img/labubu-escudo.webp' // 🐰⚪ Labubu FC (caelborba): arte própria do dono, 14/10
import rossiniEscudoImg from './img/rossini-escudo.webp' // 💴🔴⚫ Rossini Money (luizeduardorossini0013): arte própria do dono
import leprinceEscudoImg from './img/leprince-escudo.webp' // 🐓👑 Le Prince FC (henriquejunger07): arte própria do dono
import k9EscudoImg from './img/k9-escudo.webp' // 👑🧊 K9 FC (kelvinoliveiraandradeenunes): arte própria do dono
import madrugaEscudoImg from './img/madruga-escudo.webp' // 👒 Real Madruga (luck.45): arte própria do dono
import juliaEscudoImg from './img/julia-escudo.webp' // 🦈🔴⚪ Julia Barranquila (dondeestasleomessi10): arte própria do dono
import fabulousEscudoImg from './img/fabulous-escudo.webp' // 🦅🔴⚫ Fabulous EC (koeppfabio): arte própria do dono
import xurupitasEscudoImg from './img/xurupitas-escudo.webp' // 🟢 Xurupitas FC (denilson.stifler10): arte NOVA do dono, 09/09 (substitui o SVG do porco de 10/08)
import sevenCityEscudoImg from './img/sevencity-escudo-v2.webp' // 🍀7️⃣ Seven City (glaucomiranda): arte NOVA do dono, 17/10 — preto e dourado com a coroa e o 7 no trevo (a de 12/09 era verde)
import leiteDeVerdadeEscudoImg from './img/leitedeverdade-escudo.webp' // 🐮 Leite de Verdade FC (brunolopesmiranda15): arte do dono, 10/09
import vidraceiroEscudoImg from './img/vidraceiro-escudo.webp' // 🪟 Vidraceiro FC (guiouriques): arte própria do dono, 05/09
import bagresEscudoImg from './img/bagres-escudo.webp' // 🐟 Bagres 1993 (caiohcris): arte própria do dono, 06/09
import jurubebaEscudoImg from './img/jurubeba-escudo.webp' // 🧦 Jurubeba FC (luizguilhermeps): arte própria do dono, 02/09
import leaoEstradinhaEscudoImg from './img/leao-estradinha-escudo.webp' // 🦁 Leão da Estradinha (jorgericardo777): arte própria do dono
import skyyEscudoImg from './img/skyy-escudo.webp'
import bigaoEscudoImg from './img/bigao-escudo.webp'
import futpointEscudoImg from './img/futpoint-escudo.webp'
import marrecoEscudoImg from './img/marreco-escudo.webp' // 🦆 Marreco FC (lucasigorbortoliniii): arte própria do dono
import panteraEscudoImg from './img/pantera-escudo.webp' // 🐆👑 Pantera Negra FC (ericrabelo29): arte própria do dono
import gremioEscudoImg from './img/gremio-escudo.webp' // 🔵⚫⚪ Grêmio FBPA (danieldias11): arte própria do dono
import ferrariEscudoImg from './img/ferrari-escudo.webp' // 🏎️ Ferrari SC (adriano): arte própria do dono
import manfreEscudoImg from './img/manfre-escudo.webp' // 🐦‍⬛ Manfré FC (danielmanfre5): arte própria do dono, 30/08
import { newestTeamName, DIVISION_TEAMS, EXTRA_D_TEAMS, VARZEA_TEAMS } from './data' // 🔁 nome ATUAL a partir de um nome VELHO (batismo)
import { chaveEscudo, ehMeuClube, meuEscudoBatismo, escudoDaSala, nomeSemEscudo, mesmoNomeExato } from './mimos' // 🎁 escudo do dono segue o e-mail (e a sala inteira enxerga)

const INK = '#0C0C0C'

// ─── paleta (só cores da identidade do jogo) ──────────────────────────────
// [fundo, detalhe] — fundo sempre escuro/saturado, detalhe sempre claro.
const PALETAS: [string, string][] = [
  ['#1B7A3D', '#FFC400'], // verde + ouro
  ['#C2452F', '#F4ECD6'], // vermelho + creme
  ['#0E3E86', '#F4ECD6'], // azul + creme
  ['#7C3AED', '#FFC400'], // roxo + ouro
  ['#0C0C0C', '#FFC400'], // preto + ouro
  ['#C1571F', '#FFC400'], // laranja terra + ouro
  ['#14401f', '#8BD44A'], // verde escuro + verde claro
  ['#8f2a1c', '#F4ECD6'], // vinho + creme
  ['#17808c', '#F4ECD6'], // azul-petróleo + creme
  ['#7a4a1e', '#FFC400'], // marrom + ouro
  ['#2b2d6e', '#8BD44A'], // azul-noite + verde
  ['#B23A2A', '#FFC400'], // telha + ouro
  // ⚠️ daqui pra baixo as paletas NÃO entram no sorteio (SORTEIO_PALETAS trava
  // em 12) — adicionar linha aqui não muda a cor de nenhum escudo existente.
  // Elas só saem por TRAVA: DICIO (3º item) ou CORES_TRAVADAS (nome inteiro).
  ['#0C0C0C', '#FDFDFB'], // 12: preto + branco (alvinegro raiz)
]
// 🔒 o sorteio continua entre as 12 primeiras PRA SEMPRE. Se fosse
// PALETAS.length, cada paleta nova mudaria o `h % length` de TODO clube do
// jogo — todo escudo sorteado trocaria de cor da noite pro dia.
const SORTEIO_PALETAS = 12

// 🎨 COR TRAVADA POR NOME: casos em que só a COR precisa obedecer (o formato,
// o padrão e a letra continuam os sorteados do nome). 1º caso (28/08): jogador
// mandou e-mail pro Diego — o "Corinthians SCCP" dele tinha saído VERDE no
// sorteio ("chega dar arrepio ver meu Corinthians com logo verde, rival do
// Palmeiras"). Diego: "coloque preto e branco". Vale pra qualquer nome que
// contenha a palavra (não é batismo, não reserva nome — é só a cor certa).
const CORES_TRAVADAS: [string[], number][] = [
  [['corinthian', 'corintian', 'coringao', 'coringão'], 12], // ⚫⚪ alvinegro
]
function corTravada(alvo: string): number | undefined {
  for (const [palavras, pal] of CORES_TRAVADAS) {
    if (palavras.some(p => alvo.includes(semAcento(p)))) return pal
  }
  return undefined
}

// ─── formatos do escudo ───────────────────────────────────────────────────
const SHAPES: string[] = [
  'M18 30 H182 V145 C182 188 138 214 100 234 C62 214 18 188 18 145 Z',              // clássico
  'M100 22 L182 46 V142 C182 184 140 210 100 230 C60 210 18 184 18 142 V46 Z',      // pontudo
  'M100 20 A92 92 0 1 1 99.9 20 Z',                                                  // redondo
  'M26 34 H174 A12 12 0 0 1 186 46 V138 C186 182 140 212 100 232 C60 212 14 182 14 138 V46 A12 12 0 0 1 26 34 Z', // ombro reto
]

// ─── padrões de fundo (dentro do escudo, recortados) ──────────────────────
function padrao(i: number, c2: string): ReactNode {
  switch (i) {
    case 1: return <> {/* listras */}
      <rect x="42" y="10" width="24" height="240" fill={c2} />
      <rect x="134" y="10" width="24" height="240" fill={c2} />
    </>
    case 2: return <rect x="0" y="112" width="200" height="34" fill={c2} /> // faixa
    case 3: return <path d="M-20 250 L210 20 v40 L20 250 Z" fill={c2} opacity=".9" /> // diagonal
    case 4: return <rect x="100" y="0" width="110" height="250" fill={c2} opacity=".35" /> // meio a meio
    case 5: return <> {/* aro */}
      <circle cx="100" cy="122" r="76" fill="none" stroke={c2} strokeWidth="9" />
    </>
    case 6: return <> {/* ondas no pé */}
      <path d="M-10 176 q40 -22 80 0 t80 0 t80 0 V250 H-10 Z" fill={c2} opacity=".55" />
      <path d="M-10 196 q40 -22 80 0 t80 0 t80 0 V250 H-10 Z" fill={c2} opacity=".8" />
    </>
    default: return null // liso
  }
}

// ─── 🎨 os símbolos (paths simples, borda preta grossa — estilo do jogo) ───
// Cada um desenha dentro de ~(60..140, 58..165). `d` = cor do detalhe.
const SIM: Record<string, (d: string) => ReactNode> = {
  trem: d => <>
    <rect x="52" y="92" width="96" height="52" rx="9" fill={d} stroke={INK} strokeWidth="6" />
    <rect x="64" y="102" width="28" height="22" rx="4" fill={INK} />
    <rect x="104" y="102" width="28" height="22" rx="4" fill={INK} />
    <rect x="118" y="66" width="22" height="28" rx="4" fill={d} stroke={INK} strokeWidth="6" />
    <circle cx="74" cy="152" r="13" fill={d} stroke={INK} strokeWidth="6" />
    <circle cx="126" cy="152" r="13" fill={d} stroke={INK} strokeWidth="6" />
  </>,
  estrela: d => <path d="M100 52 L117 102 L169 102 L127 133 L143 184 L100 153 L57 184 L73 133 L31 102 L83 102 Z" fill={d} stroke={INK} strokeWidth="6" strokeLinejoin="round" />,
  coroa: d => <>
    <path d="M50 148 L44 78 L74 104 L100 60 L126 104 L156 78 L150 148 Z" fill={d} stroke={INK} strokeWidth="6" strokeLinejoin="round" />
    <rect x="48" y="148" width="104" height="20" rx="7" fill={d} stroke={INK} strokeWidth="6" />
  </>,
  leao: d => <>
    <circle cx="100" cy="116" r="52" fill={d} stroke={INK} strokeWidth="6" />
    {[0, 45, 90, 135, 180, 225, 270, 315].map(a => <circle key={a} cx={100 + 52 * Math.cos(a * Math.PI / 180)} cy={116 + 52 * Math.sin(a * Math.PI / 180)} r="17" fill={d} stroke={INK} strokeWidth="6" />)}
    <circle cx="100" cy="116" r="38" fill={d} stroke={INK} strokeWidth="5" />
    <circle cx="86" cy="108" r="6" fill={INK} /><circle cx="114" cy="108" r="6" fill={INK} />
    <path d="M92 126 h16 l-8 9 Z" fill={INK} />
    <path d="M86 140 q14 10 28 0" stroke={INK} strokeWidth="5" fill="none" strokeLinecap="round" />
  </>,
  aguia: d => <>
    <path d="M100 78 L36 108 q26 6 34 20 L62 132 q22 4 30 18 L100 168 l8-18 q8-14 30-18 l-8-4 q8-14 34-20 Z" fill={d} stroke={INK} strokeWidth="6" strokeLinejoin="round" />
    <circle cx="100" cy="70" r="16" fill={d} stroke={INK} strokeWidth="6" />
    <path d="M112 66 l16 6 -16 6 Z" fill={INK} />
    <circle cx="98" cy="66" r="4" fill={INK} />
  </>,
  onca: d => <>
    <path d="M56 84 L70 62 L86 78 h28 l16-16 14 22 q12 16 12 34 a48 40 0 0 1 -96 0 q0-18 12-36 Z" fill={d} stroke={INK} strokeWidth="6" strokeLinejoin="round" />
    <circle cx="84" cy="112" r="6" fill={INK} /><circle cx="116" cy="112" r="6" fill={INK} />
    <path d="M92 132 h16 l-8 8 Z" fill={INK} />
    <path d="M84 144 q16 10 32 0" stroke={INK} strokeWidth="5" fill="none" strokeLinecap="round" />
    <g fill={INK} opacity=".55"><circle cx="66" cy="98" r="4" /><circle cx="134" cy="98" r="4" /><circle cx="70" cy="130" r="4" /><circle cx="130" cy="130" r="4" /></g>
  </>,
  touro: d => <>
    <path d="M46 74 q-8 34 18 48 M154 74 q8 34 -18 48" stroke={INK} strokeWidth="17" fill="none" strokeLinecap="round" />
    <path d="M46 74 q-8 34 18 48 M154 74 q8 34 -18 48" stroke={d} strokeWidth="9" fill="none" strokeLinecap="round" />
    <path d="M66 108 h68 q10 0 10 12 v20 a44 34 0 0 1 -88 0 v-20 q0-12 10-12 Z" fill={d} stroke={INK} strokeWidth="6" strokeLinejoin="round" />
    <circle cx="84" cy="126" r="5.5" fill={INK} /><circle cx="116" cy="126" r="5.5" fill={INK} />
    <ellipse cx="100" cy="152" rx="17" ry="12" fill={INK} opacity=".5" />
  </>,
  cavalo: d => <>
    <path d="M74 168 V116 q0-26 22-38 l6-22 14 10 20 4 -10 14 q16 10 16 30 v54 Z" fill={d} stroke={INK} strokeWidth="6" strokeLinejoin="round" />
    <path d="M96 56 l-4-16 12 10 Z" fill={d} stroke={INK} strokeWidth="5" strokeLinejoin="round" />
    <circle cx="112" cy="82" r="5" fill={INK} />
  </>,
  cobra: d => <>
    <path d="M62 164 q40 0 40-24 t-40-24 q-40 0 -40-22 t44-18" fill="none" stroke={INK} strokeWidth="22" strokeLinecap="round" />
    <path d="M62 164 q40 0 40-24 t-40-24 q-40 0 -40-22 t44-18" fill="none" stroke={d} strokeWidth="12" strokeLinecap="round" />
    <circle cx="112" cy="76" r="17" fill={d} stroke={INK} strokeWidth="6" />
    <circle cx="118" cy="72" r="4" fill={INK} />
    <path d="M128 80 l16 6 -16 2" stroke={INK} strokeWidth="4" fill="none" strokeLinecap="round" />
  </>,
  peixe: d => <>
    <path d="M64 118 q34-38 74 0 q-40 38 -74 0 Z" fill={d} stroke={INK} strokeWidth="6" strokeLinejoin="round" />
    <path d="M64 118 l-26-22 v44 Z" fill={d} stroke={INK} strokeWidth="6" strokeLinejoin="round" />
    <circle cx="120" cy="112" r="5" fill={INK} />
    <path d="M74 146 q26 22 52 0" stroke={d} strokeWidth="7" fill="none" strokeLinecap="round" opacity=".8" />
  </>,
  arvore: d => <>
    <path d="M92 172 V128 h16 v44 Z" fill={INK} />
    <circle cx="100" cy="98" r="42" fill={d} stroke={INK} strokeWidth="6" />
    <circle cx="66" cy="116" r="24" fill={d} stroke={INK} strokeWidth="6" />
    <circle cx="134" cy="116" r="24" fill={d} stroke={INK} strokeWidth="6" />
    <circle cx="100" cy="98" r="42" fill={d} />
  </>,
  cacto: d => <>
    <g stroke={INK} strokeWidth="16" strokeLinecap="round" fill="none">
      <path d="M100 176 V72" /><path d="M76 112 V128 Q76 141 91 141" /><path d="M124 96 V122 Q124 135 109 135" />
    </g>
    <g stroke={d} strokeWidth="8" strokeLinecap="round" fill="none">
      <path d="M100 176 V72" /><path d="M76 112 V128 Q76 141 91 141" /><path d="M124 96 V122 Q124 135 109 135" />
    </g>
  </>,
  sol: d => <>
    {Array.from({ length: 12 }, (_, i) => i * 30).map(a => <path key={a} d={`M100 116 l${52 * Math.cos(a * Math.PI / 180)} ${52 * Math.sin(a * Math.PI / 180)}`} stroke={INK} strokeWidth="13" strokeLinecap="round" />)}
    {Array.from({ length: 12 }, (_, i) => i * 30).map(a => <path key={a} d={`M100 116 l${50 * Math.cos(a * Math.PI / 180)} ${50 * Math.sin(a * Math.PI / 180)}`} stroke={d} strokeWidth="6" strokeLinecap="round" />)}
    <circle cx="100" cy="116" r="32" fill={d} stroke={INK} strokeWidth="6" />
  </>,
  lua: d => <path d="M124 58 a58 58 0 1 0 0 116 a46 46 0 1 1 0 -116 Z" fill={d} stroke={INK} strokeWidth="6" strokeLinejoin="round" />,
  raio: d => <path d="M112 52 L62 124 h30 l-16 62 L142 108 h-32 l14-56 Z" fill={d} stroke={INK} strokeWidth="6" strokeLinejoin="round" />,
  fogo: d => <>
    <path d="M100 52 C126 92 138 110 138 132 A38 38 0 0 1 62 132 C62 110 74 92 100 52 Z" fill={d} stroke={INK} strokeWidth="6" strokeLinejoin="round" />
    <path d="M100 104 c11 17 15 23 15 33 a17 17 0 0 1 -30 0 c0-10 4-16 15-33 Z" fill={INK} opacity=".35" />
  </>,
  onda: d => <>
    <path d="M40 108 q30-30 60 0 t60 0" stroke={INK} strokeWidth="19" fill="none" strokeLinecap="round" />
    <path d="M40 140 q30-30 60 0 t60 0" stroke={INK} strokeWidth="19" fill="none" strokeLinecap="round" />
    <path d="M40 108 q30-30 60 0 t60 0" stroke={d} strokeWidth="10" fill="none" strokeLinecap="round" />
    <path d="M40 140 q30-30 60 0 t60 0" stroke={d} strokeWidth="10" fill="none" strokeLinecap="round" />
  </>,
  ancora: d => <>
    <path d="M100 66 V166" stroke={INK} strokeWidth="17" strokeLinecap="round" />
    <path d="M64 100 h72" stroke={INK} strokeWidth="15" strokeLinecap="round" />
    <path d="M52 126 q0 44 48 44 q48 0 48-44" stroke={INK} strokeWidth="17" fill="none" strokeLinecap="round" />
    <path d="M100 66 V166 M64 100 h72" stroke={d} strokeWidth="8" strokeLinecap="round" />
    <path d="M52 126 q0 44 48 44 q48 0 48-44" stroke={d} strokeWidth="8" fill="none" strokeLinecap="round" />
    <circle cx="100" cy="66" r="15" fill="none" stroke={INK} strokeWidth="12" />
    <circle cx="100" cy="66" r="15" fill="none" stroke={d} strokeWidth="6" />
  </>,
  montanha: d => <>
    <path d="M36 166 L86 84 L116 126 L134 100 L168 166 Z" fill={d} stroke={INK} strokeWidth="6" strokeLinejoin="round" />
    <path d="M86 84 L104 114 h-36 Z" fill={INK} opacity=".3" />
  </>,
  castelo: d => <>
    <path d="M52 166 V88 h14 V72 h16 v16 h14 V72 h16 v16 h14 V72 h16 v16 h14 v78 Z" fill={d} stroke={INK} strokeWidth="6" strokeLinejoin="round" />
    <path d="M90 166 v-38 a10 10 0 0 1 20 0 v38 Z" fill={INK} opacity=".45" />
  </>,
  predio: d => <>
    <rect x="52" y="94" width="42" height="76" fill={d} stroke={INK} strokeWidth="6" />
    <rect x="102" y="66" width="46" height="104" fill={d} stroke={INK} strokeWidth="6" />
    <g fill={INK} opacity=".45">
      <rect x="62" y="106" width="10" height="12" /><rect x="76" y="106" width="10" height="12" />
      <rect x="62" y="128" width="10" height="12" /><rect x="76" y="128" width="10" height="12" />
      <rect x="112" y="80" width="11" height="13" /><rect x="128" y="80" width="11" height="13" />
      <rect x="112" y="104" width="11" height="13" /><rect x="128" y="104" width="11" height="13" />
      <rect x="112" y="128" width="11" height="13" /><rect x="128" y="128" width="11" height="13" />
    </g>
  </>,
  farol: d => <>
    <path d="M78 166 L86 90 h28 l8 76 Z" fill={d} stroke={INK} strokeWidth="6" strokeLinejoin="round" />
    <rect x="80" y="72" width="40" height="22" rx="5" fill={d} stroke={INK} strokeWidth="6" />
    <path d="M100 58 l10 12 h-20 Z" fill={d} stroke={INK} strokeWidth="5" strokeLinejoin="round" />
    <path d="M76 82 l-24-10 M124 82 l24-10" stroke={d} strokeWidth="8" strokeLinecap="round" />
    <path d="M84 122 h32 M82 144 h36" stroke={INK} strokeWidth="6" opacity=".4" />
  </>,
  engrenagem: d => <>
    {Array.from({ length: 8 }, (_, i) => i * 45).map(a => <rect key={a} x="92" y="46" width="16" height="26" fill={d} stroke={INK} strokeWidth="5" transform={`rotate(${a} 100 116)`} />)}
    <circle cx="100" cy="116" r="46" fill={d} stroke={INK} strokeWidth="6" />
    <circle cx="100" cy="116" r="19" fill={INK} />
  </>,
  martelo: d => <>
    <path d="M56 68 h58 v30 h-58 Z" fill={d} stroke={INK} strokeWidth="6" strokeLinejoin="round" transform="rotate(-24 100 110)" />
    <path d="M104 84 L142 162" stroke={INK} strokeWidth="19" strokeLinecap="round" />
    <path d="M104 84 L142 162" stroke={d} strokeWidth="10" strokeLinecap="round" />
  </>,
  carro: d => <>
    <path d="M46 142 v-18 l14-30 q3-8 12-8 h56 q9 0 12 8 l14 30 v18 Z" fill={d} stroke={INK} strokeWidth="6" strokeLinejoin="round" />
    <path d="M68 96 h64 l8 22 H60 Z" fill={INK} opacity=".4" />
    <circle cx="70" cy="146" r="14" fill={d} stroke={INK} strokeWidth="6" />
    <circle cx="130" cy="146" r="14" fill={d} stroke={INK} strokeWidth="6" />
  </>,
  foguete: d => <>
    <path d="M100 50 q26 30 26 66 v22 H74 v-22 q0-36 26-66 Z" fill={d} stroke={INK} strokeWidth="6" strokeLinejoin="round" />
    <circle cx="100" cy="98" r="13" fill={INK} opacity=".45" />
    <path d="M74 118 l-20 26 20 -6 Z" fill={d} stroke={INK} strokeWidth="5" strokeLinejoin="round" />
    <path d="M126 118 l20 26 -20 -6 Z" fill={d} stroke={INK} strokeWidth="5" strokeLinejoin="round" />
    <path d="M88 140 h24 l-12 34 Z" fill={INK} opacity=".5" />
  </>,
  bola: d => <>
    <circle cx="100" cy="116" r="50" fill={d} stroke={INK} strokeWidth="6" />
    <path d="M100 84 l26 19 -10 31 h-32 l-10-31 Z" fill={INK} />
    <path d="M100 66 v18 M74 104 l-18-8 M126 104 l18-8 M90 134 l-12 24 M110 134 l12 24" stroke={INK} strokeWidth="7" />
  </>,
  chuteira: d => <>
    <path d="M52 96 h30 v34 l38 8 q22 5 22 22 v10 H52 Z" fill={d} stroke={INK} strokeWidth="6" strokeLinejoin="round" />
    <g fill={INK}><rect x="60" y="170" width="11" height="12" rx="3" /><rect x="88" y="170" width="11" height="12" rx="3" /><rect x="116" y="170" width="11" height="12" rx="3" /></g>
    <path d="M84 112 l24 10 M84 126 l30 12" stroke={INK} strokeWidth="5" strokeLinecap="round" opacity=".6" />
  </>,
  meias: d => <>
    <g transform="rotate(-14 100 120)">
      <path d="M56 62 H86 V116 H116 A15 15 0 0 1 116 146 H56 Z" fill={d} stroke={INK} strokeWidth="6" strokeLinejoin="round" />
      <rect x="56" y="62" width="30" height="16" fill={INK} opacity=".45" />
    </g>
    <g transform="rotate(12 120 130)">
      <path d="M96 78 H126 V132 H156 A15 15 0 0 1 156 162 H96 Z" fill={d} stroke={INK} strokeWidth="6" strokeLinejoin="round" />
      <rect x="96" y="78" width="30" height="16" fill={INK} opacity=".45" />
    </g>
  </>,
  espeto: d => <>
    <path d="M40 158 L160 74" stroke={INK} strokeWidth="12" strokeLinecap="round" />
    <path d="M40 158 L160 74" stroke={d} strokeWidth="5" strokeLinecap="round" />
    {[[70, 138], [98, 118], [126, 98]].map(([x, y], i) => <g key={i}>
      <rect x={x - 17} y={y - 17} width="34" height="34" rx="10" fill={d} stroke={INK} strokeWidth="6" transform={`rotate(-35 ${x} ${y})`} />
    </g>)}
  </>,
  copo: d => <>
    <path d="M62 76 h64 l-8 88 q-1 10 -11 10 h-26 q-10 0 -11-10 Z" fill={d} stroke={INK} strokeWidth="6" strokeLinejoin="round" />
    <path d="M126 96 h16 a14 14 0 0 1 0 28 h-18" fill="none" stroke={INK} strokeWidth="6" />
    <path d="M58 76 q10-16 22-6 q12-14 24 0 q12-12 24 2 q6 4 4 4 H58 Z" fill={d} stroke={INK} strokeWidth="6" strokeLinejoin="round" />
  </>,
  casa: d => <>
    <path d="M100 56 L166 110 h-16 v58 H50 v-58 H34 Z" fill={d} stroke={INK} strokeWidth="6" strokeLinejoin="round" />
    <rect x="86" y="126" width="28" height="42" fill={INK} opacity=".45" />
  </>,
  // 🥬 pé de alface: folhas em roseta (pedido do Diego pro Alfacehh FC)
  alface: d => <>
    <circle cx="66" cy="118" r="24" fill={d} stroke={INK} strokeWidth="6" />
    <circle cx="134" cy="118" r="24" fill={d} stroke={INK} strokeWidth="6" />
    <circle cx="78" cy="86" r="23" fill={d} stroke={INK} strokeWidth="6" />
    <circle cx="122" cy="86" r="23" fill={d} stroke={INK} strokeWidth="6" />
    <circle cx="100" cy="76" r="23" fill={d} stroke={INK} strokeWidth="6" />
    <circle cx="100" cy="140" r="22" fill={d} stroke={INK} strokeWidth="6" />
    <circle cx="100" cy="112" r="38" fill={d} stroke={INK} strokeWidth="6" />
    <circle cx="100" cy="112" r="38" fill="#fff" opacity=".22" /> {/* miolo mais claro: lê como pé de alface, não bola */}
    <path d="M100 76 v72 M78 86 q10 28 0 52 M122 86 q-10 28 0 52" stroke={INK} strokeWidth="5" fill="none" strokeLinecap="round" opacity=".4" />
  </>,
  moeda: d => <>
    <circle cx="88" cy="118" r="42" fill={d} stroke={INK} strokeWidth="6" />
    <circle cx="120" cy="126" r="42" fill={d} stroke={INK} strokeWidth="6" />
    <text x="120" y="144" fontFamily="Oswald, sans-serif" fontWeight="900" fontSize="46" fill={INK} textAnchor="middle">$</text>
  </>,
  cocar: d => <>
    {[-42, -21, 0, 21, 42].map((a, i) => <ellipse key={a} cx="100" cy={i === 2 ? 78 : Math.abs(a) === 21 ? 82 : 88} rx="10" ry={i === 2 ? 38 : Math.abs(a) === 21 ? 36 : 34} transform={`rotate(${a} 100 140)`} fill={d} stroke={INK} strokeWidth="5" />)}
    <rect x="56" y="136" width="88" height="24" rx="11" fill={INK} />
    <path d="M70 148 h12 M94 148 h12 M118 148 h12" stroke={d} strokeWidth="6" strokeLinecap="round" />
  </>,
  espiga: d => <>
    <path d="M100 60 q26 26 26 58 t-26 46 q-26-14 -26-46 t26-58 Z" fill={d} stroke={INK} strokeWidth="6" strokeLinejoin="round" />
    <path d="M100 74 v82 M84 92 q16 6 32 0 M84 114 q16 6 32 0 M84 136 q16 6 32 0" stroke={INK} strokeWidth="4.5" fill="none" opacity=".55" />
  </>,
  ponte: d => <>
    <path d="M34 150 q66-72 132 0" fill="none" stroke={INK} strokeWidth="15" strokeLinecap="round" />
    <path d="M34 150 q66-72 132 0" fill="none" stroke={d} strokeWidth="7" strokeLinecap="round" />
    <rect x="28" y="150" width="144" height="16" rx="5" fill={d} stroke={INK} strokeWidth="6" />
    <path d="M66 150 V126 M100 150 V112 M134 150 V126" stroke={INK} strokeWidth="6" />
  </>,
  bigode: d => <>
    <circle cx="100" cy="112" r="48" fill={d} stroke={INK} strokeWidth="6" />
    <circle cx="84" cy="102" r="6" fill={INK} /><circle cx="116" cy="102" r="6" fill={INK} />
    <path d="M62 128 q20-14 38 2 q18-16 38-2 q-14 22 -38 10 q-24 12 -38-10 Z" fill={INK} />
    <path d="M64 82 q16-14 34-8 M136 82 q-16-14 -34-8" stroke={INK} strokeWidth="6" fill="none" strokeLinecap="round" />
  </>,
  dragao: d => <>
    <path d="M46 152 q22-58 62-58 q-6-18 10-28 q4 16 16 18 q26 4 26 30 q0 34-38 42 q-40 8 -76-4 Z" fill={d} stroke={INK} strokeWidth="6" strokeLinejoin="round" />
    <path d="M96 74 l14-20 4 22" fill={d} stroke={INK} strokeWidth="5" strokeLinejoin="round" />
    <circle cx="126" cy="88" r="5" fill={INK} />
    <path d="M60 150 q30 14 62 6" stroke={INK} strokeWidth="5" fill="none" opacity=".5" />
  </>,
  fenix: d => <>
    <path d="M100 56 q-14 26 -8 44 q-26-20 -50-14 q22 12 28 34 q-20-2 -30 8 q26 4 40 22 q18 22 20 34 q2-12 20-34 q14-18 40-22 q-10-10 -30-8 q6-22 28-34 q-24-6 -50 14 q6-18 -8-44 Z" fill={d} stroke={INK} strokeWidth="6" strokeLinejoin="round" />
  </>,
}

// ─── 📖 dicionário: palavra no nome → símbolo (a ordem importa: 1ª que casar) ──
// Só vocabulário GENÉRICO do futebol/geografia — nunca mascote de clube real.
// ⚠️ Chave que começa com espaço = precisa ser INÍCIO DE PALAVRA. Sem isso,
// "Ope-RÁRIO DO-cas" casava com «rio » e virava onda; "col-MEIA" virava meias. 😅
// Ordem: bicho/objeto CONCRETO primeiro, título genérico (coroa, esporte) depois —
// senão "Dragão Imperial" vira coroa em vez de dragão.
// 3º item (opcional) = TRAVA a paleta (índice em PALETAS), quando a cor faz
// parte da identidade da palavra. Sem ele, a cor sai do sorteio pelo nome.
const DICIO: [string[], keyof typeof SIM, number?][] = [
  // 🥬 alface/verdura SEMPRE verde (pedido do Diego pro Alfacehh) — paleta 6
  [['alfac', ' couve', ' folha', 'verdura', ' horta', ' salada', ' rúcula', ' rucula'], 'alface', 6],
  [['ferroviar', 'ferrovia', ' trem', 'locomotiv', 'maria fuma'], 'trem'],
  [['sertao', 'sertão', 'agreste', 'caatinga', 'cariri', 'serido', 'seridó'], 'cacto'],
  [['meias', ' meia'], 'meias'],
  [['dragao', 'dragão'], 'dragao'],
  [['fenix', 'fênix', 'phoenix'], 'fenix'],
  [[' leao', ' leão', ' lion', 'leonin'], 'leao'],
  [['aguia', 'águia', 'gaviao', 'gavião', 'falcao', 'falcão', 'condor'], 'aguia'],
  [['onca', 'onça', 'jaguar', 'tigre', 'pantera', ' gato', ' puma', 'felin'], 'onca'],
  [['touro', ' boi ', ' bull', 'bufalo', 'búfalo', ' zebu', ' vaca'], 'touro'],
  [['cavalo', ' potro', ' egua', ' égua', 'jumento', ' burro'], 'cavalo'],
  [['cobra', ' naja', 'serpent', 'jararac', 'jacar'], 'cobra'],
  [['bagre', 'peixe', 'tubara', 'tubarã', 'piranha', 'sardinh', 'marreco', ' pato', 'baiacu'], 'peixe'],
  [['fogo', 'fogar', ' chama', ' brasa', 'labared', 'inferno', 'vulca', 'vulcã', 'incendi'], 'fogo'],
  [['estrela', ' astro', 'galat', 'galát', 'stellar', ' star'], 'estrela'],
  [['guarani', ' tupi', 'tamoio', 'cacique', ' indio', ' índio', 'potiguar', 'tabajara', 'carij'], 'cocar'],
  [['trovao', 'trovão', ' raio', 'relampag', 'relâmpag', 'tempestad', 'eletric', 'elétric', 'furac'], 'raio'],
  [['doca', ' porto', 'ancora', 'âncora', 'marinh', ' naval', ' barco', ' canoa'], 'ancora'],
  [['operari', 'operári', 'industri', 'maquina', 'máquina', ' motor', 'mecanic', 'mecânic', 'engrenag', ' usina', 'fabrica', 'fábrica'], 'engrenagem'],
  [['maritim', 'marítim', 'litoral', ' praia', ' onda', ' mar ', ' costa', 'nautic', 'náutic', ' rio ', ' ilha', ' lagoa', ' aqua'], 'onda'],
  [['serra', 'serran', ' monte', ' pico', 'cordilh', 'planalt', ' morro'], 'montanha'],
  [['cerrad', 'seringu', ' mata', 'florest', ' bosque', ' rural', ' campo', 'varzea', 'várzea', 'descampad', ' roca', ' roça', ' parque', 'arvore', 'árvore', 'pantanal', ' verde'], 'arvore'],
  [['aurora', ' sol ', 'alvorad', 'nascent', 'amanhec', ' raiar', 'oriente'], 'sol'],
  [['night', ' lua ', 'noturn', 'meia-noite', 'madrug', 'eclipse'], 'lua'],
  [['coliseu', 'castelo', 'fortalez', 'muralha', ' torre'], 'castelo'],
  [['perna', 'chuteir', 'canela', 'canelad', ' trave', ' onze', ' doze'], 'chuteira'],
  [['metropol', 'metrópol', ' city', ' urban', 'capital', ' centro', ' cidade', 'municipal'], 'predio'],
  [['farol', ' posto', ' guarda'], 'farol'],
  [['martelo', ' forja', 'ferreir', ' obra', 'construt', 'pedreir'], 'martelo'],
  [['kombi', 'ferrari', ' carro', 'veicul', 'veícul', ' turbo', ' garag', ' pneu', 'volante'], 'carro'],
  [['foguet', 'galaxi', 'galáxi', ' cosmo', 'espaci', 'dumont', ' aviao', ' avião', ' voo', ' sky', 'astronaut', 'orbita', 'órbita', 'cometa', 'meteor'], 'foguete'],
  [['churrasc', 'espeto', 'grelha', ' carne', 'picanha', 'linguic', 'linguiç', 'espetinh'], 'espeto'],
  [[' bar ', 'boteco', 'resenha', 'ressaca', ' brisa', ' chopp', 'cerveja', 'domingueir', ' copo', ' gole', ' birit'], 'copo'],
  [['cuscuz', ' milho', ' feira', 'colheit', 'espiga', 'goiaba', ' fruta', 'tapioc', 'canjic', ' torta', 'milanes', 'napolitan', ' pizza'], 'espiga'],
  [[' casa', ' vo ', ' vó', ' lar ', 'bairro', ' vila', 'morada', 'quintal', 'condomin'], 'casa'],
  [[' grana', ' bets', 'fortuna', ' banco', 'dinheir', ' ouro', 'milionar', 'milionár', 'tesour', ' cofre', 'comercial'], 'moeda'],
  [['ponte', 'fronteira'], 'ponte'],
  [['bigode', ' barba', 'magra', 'magrã', 'tonha', 'tonhã', 'xanda', 'xandã', 'serja', 'serjã', 'robert', 'sinho', 'sinhô', ' ze ', ' zé ', ' mano ', 'nininho', ' miudo', ' miúdo', ' gugu'], 'bigode'],
  [['imperador', 'imperial', 'monarca', 'realeza', 'soberan', ' rei ', 'majestad', ' nobre', 'olimpo', ' titan', ' titã', 'prestigi', 'prestígi', ' legado', 'apogeu', ' coroa', 'principe', 'príncipe', 'imperi', 'impéri'], 'coroa'],
  [[' gol ', 'peteca', 'pelad', 'society', 'boleir', ' pelot', 'craque', ' bola', 'futebol', 'esport', 'atletic', 'atlétic', 'juventu'], 'chuteira'],
]

// ─── 🧼 nome LIMPO: sem emoji e sem espaço sobrando ───────────────────────
// Na tabela o nome vem com o SELO do tier ("Fulano FC 👑🖊️"). Sem limpar, o
// escudo mudaria quando a pessoa trocasse de tier — e o clube perderia a cara.
// (Regex igual ao stripEmoji do apoio.tsx; cópia local pra este módulo ficar puro.)
export function nomeLimpo(nome: string): string {
  return nome
    .replace(/[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\u{1F3FB}-\u{1F3FF}‍️︎⃣]/gu, '')
    // 🧹 sufixos de TELA que algumas partes do jogo grudam no nome pra marcar
    // quem é quem ("(você)", "🔥" pros amigos). Eles não fazem parte do nome do
    // clube — e, colados, faziam o escudo comprado sumir (caso do São Luiz FC na
    // Copa, 21/08). Tirar aqui protege qualquer tela nova que faça o mesmo.
    .replace(/\s*\((você|voce)\)\s*$/i, '')
    .replace(/\s+/g, ' ').trim()
}

// ─── 🔒 hash determinístico do nome (mesmo nome = mesmo escudo, sempre) ────
function hashNome(nome: string): number {
  let h = 2166136261
  const s = nome.trim().toLowerCase()
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) }
  return Math.abs(h)
}
const semAcento = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')

export interface EscudoDesign { shape: number; pat: number; c1: string; c2: string; sim: keyof typeof SIM | null; letra: string }

// a receita do escudo a partir do NOME (pura, sem estado)
export function escudoDe(nomeCru: string): EscudoDesign {
  const nome = nomeLimpo(nomeCru) || nomeCru // 🧼 tira o selo do tier (👑🖊️) antes de tudo
  const h = hashNome(nome)
  const alvo = ' ' + semAcento(nome) + ' '
  let sim: keyof typeof SIM | null = null
  let paletaFixa: number | undefined
  for (const [palavras, s, pal] of DICIO) {
    if (palavras.some(p => alvo.includes(semAcento(p)))) { sim = s; paletaFixa = pal; break }
  }
  // cor travada por nome de clube vence tudo (Corinthians NUNCA sai verde,
  // nem que o nome também tenha uma palavra do DICIO com cor própria)
  const [c1, c2] = PALETAS[corTravada(alvo) ?? paletaFixa ?? (h % SORTEIO_PALETAS)]
  return {
    shape: (h >> 4) % SHAPES.length,
    pat: (h >> 8) % 7,
    c1, c2, sim,
    letra: (nome.trim()[0] ?? '?').toUpperCase(),
  }
}

// 🎮🐶 Eros FC (batismo do erosreis@outlook.com.br / @erosreis, aprovado pelo Diego
// 12/08): o Eros com o videogame retrô no escudo vermelho e cinza — ARTE PRÓPRIA do
// dono (imagem webp, exceção aprovada; ver nota no topo). Mesma arte vale pros 4
// nomes reservados do clube (Eros FC / Eros Reis FC / Eros Reis / Eros).
const erosEscudoRender = (size: number) => (
  <img
    src={erosEscudoImg}
    height={size}
    width={Math.round(size * 419 / 520)}
    alt="Eros FC"
    style={{ flex: 'none', display: 'block', objectFit: 'contain' }}
  />
)

// 🐝👑 Sapekeiros FC (batismo do tiosapeka@gmail.com / @tiosapekagg, aprovado pelo
// Diego 12/08): a logo REAL do clube (abelha coroada com a bola) — arte própria do
// dono (imagem webp redonda). Vale pros nomes 'Sapekeiros FC' e 'Sapekeiros'.
const sapekEscudoRender = (size: number) => (
  <img src={sapekEscudoImg} height={size} width={size} alt="Sapekeiros FC" style={{ flex: 'none', display: 'block', objectFit: 'contain', borderRadius: '50%' }} />
)

// 🏟️🇧🇷 Tricolor do Arruda (batismo do souzact12@gmail.com — Geovani GS).
// TROCA DE ESCUDO (16/08, 2ª arte do dono): saiu o escudo com a cobra na frente,
// entrou o ANEL DO ARRUDA visto de cima (arquibancada vermelha/preta/branca) com
// o "T" de Tricolor no meio do gramado. Arte enviada pelo próprio dono; aqui só
// tiramos o fundo quadriculado e reduzimos pra 360px (o escudo nunca aparece
// maior que 78px na tela, então 360 já é o dobro do necessário em retina).
// A cobra de cachimbo da 1ª arte CONTINUA sendo a mascote (mascotes.tsx,
// chave "cobra_arruda") — ela só não mora mais dentro do escudo.
// 🔁 10/09 (madrugada): o Diego trocou pelo escudo DEITADO da prancha só-escudo —
// o estádio inteiro visto de cima (placas SANTA e PITÚ), mais largo que alto:
// 360x260 no arquivo, então width = size*360/260 (o render usa a ALTURA como base).
// 🔁 09/09: ARTE NOVA do dono — o Arruda em 3D visto de cima (torres de luz,
// gramado, arquibancada tricolor) e o escudo listrado embaixo. 285x360 no arquivo
// (era 304x360). A prancha era verde-neon com o GRAMADO verde dentro do escudo:
// chave apertada medida na imagem (fundo g-max(r,b) >= 128, gramado <= 129 —
// rampa 132→148) e o escudo separado por COMPONENTE, porque a cauda da cobra
// invade a faixa de colunas dele sem encostar. Conferido sobre creme: gramado inteiro.
const punetaEscudoRender = (size: number) => (
  <img src={punetaEscudoImg} height={size} width={size} alt="Deportivo La Puñeta" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)
const arrudaEscudoRender = (size: number) => (
  <img src={arrudaEscudoImg} height={size} width={Math.round(size * 360 / 260)} alt="Tricolor do Arruda" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)

// 🃏⚫⚪ Coringas do Diniz (lucas_calefi) — ex-Vanguarda Nacional, Série A. Arte
// enviada pelo próprio dono; aqui só tiramos o fundo quadriculado falso, cortamos
// no limite do desenho e reduzimos (o escudo nunca passa de 78px na tela).
const coringasEscudoRender = (size: number) => (
  <img src={coringasEscudoImg} height={size} width={Math.round(size * 219 / 248)} alt="Coringas do Diniz" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)

// 🦅🩵 Skyy FC (matheusncruz1) — ex-Fortuna SAF, Série D. Escudo azul-piscina com
// a águia de asas abertas segurando a bola, borda dourada. Arte enviada pelo
// próprio dono; aqui só tiramos o fundo quadriculado falso, cortamos no limite do
// desenho e reduzimos (o escudo nunca passa de 78px na tela, então 360 já é o
// dobro do necessário em retina).
const skyyEscudoRender = (size: number) => (
  <img src={skyyEscudoImg} height={size} width={Math.round(size * 348 / 360)} alt="Skyy FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)

// 🧢💙💛 Crias do Bigão (giovannecastro784) — ex-Ferroviária do Vale, Série B.
// Escudo azul/amarelo com a cara do próprio dono de boné e a faixa com o nome.
// Arte enviada pelo próprio dono; aqui só tiramos o fundo branco, cortamos no
// limite do desenho e reduzimos (o escudo nunca passa de 78px na tela).
const bigaoEscudoRender = (size: number) => (
  <img src={bigaoEscudoImg} height={size} width={Math.round(size * 302 / 360)} alt="Crias do Bigão" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)

// 📍⚫🟡 Futpoint FC (gfpicolo13) — SÓCIO, não batismo: o clube é o DELE, não
// substitui nenhum time de CPU da pirâmide (mesmo caso do Eros FC, Sapekeiros FC
// e Marinheiros AS). Escudo preto/dourado com o alfinete de mapa e a bola
// dentro, faixa com o nome e "EST. 2024". Arte enviada pelo próprio dono; aqui
// só tiramos o fundo branco, cortamos no limite do desenho e reduzimos (o
// escudo nunca passa de 78px na tela).
// 🦆👑 MARRECO FC (lucasigorbortoliniii) — ex-Inter Estadual, batismo com fundador
// nº29 que estava há tempos SEM ARTE NENHUMA (o `npm run batismos` cobrava escudo,
// mascote e manto). Em 19/09 o dono mandou a prancha: escudo, mascote e camisa.
// Escudo verde-escuro e creme, com o marreco coroado, taboas do brejo e a faixa
// "RESPEITO É DE CAIS".
// ⚠️ A prancha veio sobre FUNDO VERDE CHROMA e o clube É VERDE — o recorte tem
//    script próprio (`scripts/recorta-marreco.py`) justamente por isso: corta só o
//    verde claro saturado, apaga o verde PRESO entre as pernas da mascote (erro do
//    Skyy FC) e separa as três peças pelo desenho, não por régua.
// 📏 241×360, 27,8 KB — a largura é declarada pela proporção REAL do arquivo.
// 🐆👑 PANTERA NEGRA FC (ericrabelo29, batismo de 20/09) — Série C.
// 📏 292×360, 27,7 KB — a largura é declarada pela PROPORÇÃO REAL do arquivo
//    (regra de peso, item 4): `width={size}` chutado deixaria o escudo gordo.
// ✂️ Recorte por `scripts/recorta-prancha-pantera.py`. A prancha veio em chroma
//    verde com CINCO peças (escudo, mascote, camisa, plaquinha e balão de fala):
//    as peças são escolhidas por POSIÇÃO no eixo X, não por tamanho, senão a
//    plaquinha entrava no lugar da camisa.
// 🔵⚫⚪ GRÊMIO FBPA (danieldias11, batismo de 21/09) — Série A.
// 📏 270×360, 29,7 KB — largura pela PROPORÇÃO REAL do arquivo.
// ✂️ `scripts/recorta-prancha-gremio.py` + `scripts/tira-chroma-gremio.py`:
//    o manto do gaúcho é RASGADO (bordas em tiras) e o chroma verde ficava
//    preso nos rasgos, na pena do chapéu e nos vãos da luva. Aqui dá pra caçar
//    verde por COR porque o clube é azul/preto/branco — não tem verde nenhum no
//    desenho. (Em clube que TEM verde isso comeria a arte; ver Pesadelo Verde.)
const gremioEscudoRender = (size: number) => (
  <img src={gremioEscudoImg} height={size} width={Math.round(size * 270 / 360)} alt="Grêmio FBPA" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)

const panteraEscudoRender = (size: number) => (
  <img src={panteraEscudoImg} height={size} width={Math.round(size * 292 / 360)} alt="Pantera Negra FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)

const marrecoEscudoRender = (size: number) => (
  <img src={marrecoEscudoImg} height={size} width={Math.round(size * 241 / 360)} alt="Marreco FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)

// 🔁 ESCUDO NOVO em 19/09: o dono mandou a prancha refeita (escudo, mascote e
// camisa). Saiu o alfinete de mapa e entrou o brasão preto/dourado com o
// monograma "FP" em prata e a bolinha no meio do P. O arquivo é o MESMO endereço
// (`futpoint-escudo.webp`) porque arte de dentro do jogo leva carimbo do Vite —
// cache não segura. A do SALÃO é que precisou de nome novo (ver salao-camisas).
// 📏 228×360, 17,7 KB — a largura sai da proporção REAL (antes era 293×360).
const futpointEscudoRender = (size: number) => (
  <img src={futpointEscudoImg} height={size} width={Math.round(size * 228 / 360)} alt="Futpoint FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)

// 🤡🟡⚫ Nata de SP (pedrinhocamisa8) — ex-Paris São Geraldo, Série D. Escudo
// amarelo/preto com o palhaço e faixas de risco; arte enviada pelo próprio dono,
// aqui só tiramos o fundo quadriculado falso, cortamos no limite do desenho e
// reduzimos (o escudo nunca passa de 78px na tela).
// 🐶 São Luiz FC — ESCUDO NOVO em 16/09, mandado pelo dono: o brasão redondo
// vermelho/preto/branco com o "SLFC" e as estrelas. 360x355 no arquivo, então a
// largura sai da PROPORÇÃO REAL (antes era 283x279 — quase quadrado nos dois
// casos, mas a proporção foi atualizada junto pra não espremer nada).
// ⚠️ A MASCOTE (o pitbull) NÃO foi tocada: o dono mandou só escudo e manto.
const saoluizEscudoRender = (size: number) => (
  <img src={saoluizEscudoImg} height={size} width={Math.round(size * 360 / 355)} alt="São Luiz FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)
const leaoEstradinhaRender = (size: number) => (
  <img src={leaoEstradinhaEscudoImg} height={size} width={Math.round(size * 256 / 360)} alt="Leão da Estradinha" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)
// 🏠🔴⚫ Esqueceram do Lluch FC (lluchmarcel81) — o escudo vermelho e preto com o
// menino esquecido em casa, o desenho da casa, o ladrão e a viatura. Arte própria
// do dono; aqui só tiramos o fundo escuro (recorte por GrabCut, porque o preto do
// desenho e o fundo eram parecidos demais pro corte por cor), cortamos no limite
// do desenho e reduzimos pra 360px (o escudo nunca passa de 78px na tela).
const lluchEscudoRender = (size: number) => (
  <img src={lluchEscudoImg} height={size} width={Math.round(size * 296 / 360)} alt="Esqueceram do Lluch FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)

// 🐺 Papão United Madrid — brasão de coroa com o lobo chifrudo, o tridente e a
// caravela, azul-marinho, branco e vermelho. 232x360 no arquivo, então a largura
// sai da PROPORÇÃO REAL (nunca width={size} chutado).
// 🔁 ESCUDO NOVO em 16/09, mandado pelo dono. Palavras do Diego: *"alargamos o
// escudo e mudamos o manto. O mascote é o mesmo, não se mudou nada dele"* — por
// isso a MASCOTE não foi tocada nesta entrega, só escudo e manto.
// Ele ficou mesmo mais largo: 0,64 contra 0,57 do anterior.
// 🕰️ histórico (23/08): o dono mandou DUAS artes na época. A 1ª trazia escudo,
// fera e camisa grudados com xadrez falso por baixo, e o Diego reprovou ("ficou
// ruim"); a 2ª veio com as peças separadas. Conferido sobre fundo CREME, nunca
// sobre branco — "PAPÃO UNITED" e "DE MADRID" intactos (o furo do Theuzudo).
const papaoEscudoRender = (size: number) => (
  <img src={papaoEscudoImg} height={size} width={Math.round(size * 232 / 360)} alt="Papão United Madrid" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)
// 🦜🛒 Al Takahdao FC — brasão com carrinho de mercado, bola e ramos, verde e
// laranja. 337x360 no arquivo (largura pela proporção REAL, nunca chutada).
// O fundo da arte vinha escuro com brilho radial: cor sozinha não separava,
// porque o verde escuro do escudo e o oliva do brilho se parecem. O que separou
// foi o VERMELHO — no brilho R≈80 (oliva claro), na sombra do desenho R≈0
// (verde quase preto). Com isso os vãos entre as penas ficaram vazados e os
// quadradinhos de dentro do carrinho ficaram cheios, que é o certo.
const takahdaoEscudoRender = (size: number) => (
  <img src={takahdaoEscudoImg} height={size} width={Math.round(size * 337 / 360)} alt="Al Takahdao FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)
// 🧦 Jurubeba FC — escudo amarelo com "MEIA NA CANELA" em verde-petróleo, coroa,
// a meia e a bola (2025). 285x360 no arquivo (largura pela proporção REAL). A
// arte veio com alfa: só apagou a poeira (alfa ≤ 40) e recortou no bbox.
// 🐉 Corporação Capsule FC — 240x360 no arquivo, então a largura sai da PROPORÇÃO
// REAL (nunca width={size} chutado, senão o escudo achata).
const capsuleEscudoRender = (size: number) => (
  <img src={capsuleEscudoImg} height={size} width={Math.round(size * 240 / 360)} alt="Corporação Capsule FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)
// ⚡ Stocco FC — 277x360 no arquivo, então a largura sai da PROPORÇÃO REAL
// (nunca width={size} chutado, senão o escudo achata).
const stoccoEscudoRender = (size: number) => (
  <img src={stoccoEscudoImg} height={size} width={Math.round(size * 277 / 360)} alt="Stocco FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)
// 🎮 Sistematizados FC — 311x360 no arquivo, então a largura sai da PROPORÇÃO REAL
// (nunca width={size} chutado). Arte do dono (gaancaxd, 07/09): escudo roxo/prata
// com a caricatura do streamer.
const sistematizadosEscudoRender = (size: number) => (
  <img src={sistematizadosEscudoImg} height={size} width={Math.round(size * 311 / 360)} alt="Sistematizados FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)
// 🐓 Briga de Galo FC — 280x360 no arquivo, então a largura sai da PROPORÇÃO REAL
// (nunca width={size} chutado). Arte do dono (pedrovianacarneiroq, 08/09, 2ª
// prancha): escudo preto e branco com os dois galos frente a frente e coroa prata.
const brigaDeGaloEscudoRender = (size: number) => (
  <img src={brigaDeGaloEscudoImg} height={size} width={Math.round(size * 280 / 360)} alt="Briga de Galo FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)
// 😇🐷 São Marcos Antônio FC — 248x360 no arquivo, então a largura sai da PROPORÇÃO
// REAL (nunca width={size} chutado). Arte do dono (marcomak03, 13/09): o goleiro de
// auréola e o porquinho, verde e creme, "SMA FC".
const saoMarcosAntonioEscudoRender = (size: number) => (
  <img src={saoMarcosAntonioEscudoImg} height={size} width={Math.round(size * 248 / 360)} alt="São Marcos Antônio FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)
// 👑 Internacional de Madrid — 282x360 no arquivo, então a largura sai da PROPORÇÃO
// REAL (nunca width={size} chutado). Arte do dono (matheusstefanello372, 14/09): o
// escudo redondo vermelho com a coroa em cima, o monograma SCI e "1909".
const interMadridEscudoRender = (size: number) => (
  <img src={interMadridEscudoImg} height={size} width={Math.round(size * 282 / 360)} alt="Internacional de Madrid" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)
// 🪩 Inter de Bailão — 313x360 no arquivo, então a largura sai da PROPORÇÃO REAL
// (nunca width={size} chutado). Arte do dono (matheus223lms, 14/09): escudo redondo
// azul e preto com as caixas de som, o monograma IDB coroado e a estrela em cima.
const interBailaoEscudoRender = (size: number) => (
  <img src={interBailaoEscudoImg} height={size} width={Math.round(size * 313 / 360)} alt="Inter de Bailão" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)
// 🥊 Raiva Cajuri FC — 248x360 no arquivo, então a largura sai da PROPORÇÃO REAL
// (nunca width={size} chutado). Arte do dono (feliperamiro0501, 16/09): brasão preto e
// vermelho com o lutador mascarado, coroa de espinhos e a bola embaixo.
const raivaCajuriEscudoRender = (size: number) => (
  <img src={raivaCajuriEscudoImg} height={size} width={Math.round(size * 248 / 360)} alt="Raiva Cajuri FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)
// 👑🦁 Rei da Bola FC — 258x360 no arquivo, então a largura sai da PROPORÇÃO REAL
// (nunca width={size} chutado). Arte do dono (caiobegnamii, 16/09): escudo-brasão
// listrado vermelho/branco/preto, com o leão branco coroado e a coroa por cima.
const reiDaBolaEscudoRender = (size: number) => (
  <img src={reiDaBolaEscudoImg} height={size} width={Math.round(size * 258 / 360)} alt="Rei da Bola FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)
// ⚔️ Murriz FC — 240x360 no arquivo, então a largura sai da PROPORÇÃO REAL
// (nunca width={size} chutado). Arte NOVA do dono (msb102010, 16/09): brasão
// rubro-negro com o guerreiro careca de barba ruiva e o letreiro "MURRIZ FC".
// 🧹 Esta renovação TIROU do bundle um escudo que era SVG desenhado à mão — era
// código baixado por TODO jogador, mesmo quem nunca cruza com o clube. Agora é
// arquivo separado (28 KB), que só desce pra quem encontra o Murriz.
const murrizEscudoRender = (size: number) => (
  <img src={murrizEscudoImg} height={size} width={Math.round(size * 240 / 360)} alt="Murriz FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)
// 🐓🌙 Nightfull FC — 249x360 no arquivo, então a largura sai da PROPORÇÃO REAL
// (nunca width={size} chutado). Arte NOVA do dono (guilhermevictor539, 16/09):
// brasão alvinegro de moldura dourada, com o galo coroado de crista vermelha,
// a lua e as estrelas. ❤️ Atlético Mineiro — o Galo, alvinegro; a arte é a cara
// do time do coração dele.
// 🧹 Esta renovação TIROU do bundle mais um escudo que era SVG desenhado à mão.
// 🛡️🐈 Barcenite FC — 268x360 no arquivo, então a largura sai da PROPORÇÃO REAL
// (nunca width={size} chutado). Arte NOVA do dono (ricardopessoafreire, 16/09):
// brasão azul e amarelo com o BFC dourado, as listras e a bola no meio.
// ⚠️ A 1ª prancha que ele mandou trazia um escudo com COROA; ele corrigiu na hora
// (*"o escudo certo é esse daqui"*) e a arte boa é esta, SEM coroa e mais larga
// (0,74 contra 0,68 da outra) — por isso a proporção mudou.
// 🧹 Esta renovação TIROU do bundle mais um escudo que era SVG desenhado à mão.
const barceniteEscudoRender = (size: number) => (
  <img src={barceniteEscudoImg} height={size} width={Math.round(size * 268 / 360)} alt="Barcenite FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)
// 🦍🦂 Scorporila FC — 262x360 no arquivo, então a largura sai da PROPORÇÃO REAL
// (nunca width={size} chutado). Arte NOVA do dono (lucassrribeiroo2023, 16/09):
// brasão alvinegro com o gorila-escorpião, cauda dourada e as pinças abraçando.
// ❤️ Santos — alvinegro, como o time do coração dele.
// 🧹 Esta renovação TIROU do bundle mais um escudo que era SVG desenhado à mão.
// 🛡️🌱 Marolados FC — 298x360 no arquivo, então a largura sai da PROPORÇÃO REAL
// (nunca width={size} chutado). Arte NOVA do dono (paisagensetrilha, 16/09):
// brasão de coqueiros e onda, verde e dourado, com a faixa rasta e a bola.
// 🧹 Esta renovação TIROU do bundle mais um escudo que era SVG desenhado à mão.
// ⚓🐷 Marinheiros AS — 290x360 no arquivo, então a largura sai da PROPORÇÃO REAL
// (nunca width={size} chutado). Arte NOVA do dono (feehcamp11, 16/09): brasão
// redondo de corda e âncora, verde e creme, com o porco marujo de cachimbo.
// 🧹 Esta renovação TIROU do bundle mais um escudo que era SVG desenhado à mão.
// 🐴 Fridão FC — 245x360 no arquivo, então a largura sai da PROPORÇÃO REAL
// (nunca width={size} chutado). Arte do dono (felipe.ofrida, batismo de 16/09):
// brasão alvinegro coroado, com o cavalo de crina branca e a bola do patrocínio.
// 🦊 La Bestia Negra — 274x360 no arquivo, então a largura sai da PROPORÇÃO REAL
// (nunca width={size} chutado). Arte do dono (eltonfrossard45, 18/09): brasão
// azul com a raposa e as 5 estrelas do Cruzeiro, o time de coração dele.
// 🌑🐺 Pesadelo Verde FC — 231x360 no arquivo, então a largura sai da PROPORÇÃO
// REAL (nunca width={size} chutado). Arte do dono (portaltech.ep, batismo 18/09):
// brasão escuro com a lua cheia, a floresta de pinheiros e o rio.
// ⚽🥋 White Thigs do GuGu — 238x360 no arquivo, então a largura sai da PROPORÇÃO
// real (nunca `width={size}` chutado: o escudo é alto e estreito, com a coroa e a
// estrela em cima, e chutar quadrado achataria o desenho).
const guguEscudoRender = (size: number) => (
  <img src={guguEscudoImg} height={size} width={Math.round(size * 238 / 360)} alt="White Thigs do GuGu" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)
const pesadeloEscudoRender = (size: number) => (
  <img src={pesadeloEscudoImg} height={size} width={Math.round(size * 231 / 360)} alt="Pesadelo Verde FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)
const remocadaEscudoRender = (size: number) => (
  <img src={remocadaEscudoImg} height={size} width={Math.round(size * 291 / 360)} alt="Remoçada" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)
const bestiaEscudoRender = (size: number) => (
  <img src={bestiaEscudoImg} height={size} width={Math.round(size * 274 / 360)} alt="La Bestia Negra" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)
const fridaoEscudoRender = (size: number) => (
  <img src={fridaoEscudoImg} height={size} width={Math.round(size * 245 / 360)} alt="Fridão FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)
const marinheirosEscudoRender = (size: number) => (
  <img src={marinheirosEscudoImg} height={size} width={Math.round(size * 290 / 360)} alt="Marinheiros AS" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)
const maroladosEscudoRender = (size: number) => (
  <img src={maroladosEscudoImg} height={size} width={Math.round(size * 298 / 360)} alt="Marolados FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)
const scorporilaEscudoRender = (size: number) => (
  <img src={scorporilaEscudoImg} height={size} width={Math.round(size * 262 / 360)} alt="Scorporila FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)
const nightfullEscudoRender = (size: number) => (
  <img src={nightfullEscudoImg} height={size} width={Math.round(size * 249 / 360)} alt="Nightfull FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)
// 🔊 Bonança SSFC — 305x360 no arquivo, então a largura sai da PROPORÇÃO REAL
// (nunca width={size} chutado). Arte do dono (duselecta, 09/09): escudo redondo
// com o paredão de caixas de som, coroa e as bandeirinhas da Jamaica.
const bonancaEscudoRender = (size: number) => (
  <img src={bonancaEscudoImg} height={size} width={Math.round(size * 305 / 360)} alt="Bonança SSFC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)
// 🎙️ Fala D10 — 256x360 no arquivo, então a largura sai da PROPORÇÃO REAL (nunca
// width={size} chutado). Arte do dono (diegohdsf, 09/09): escudo preto e dourado
// com a caricatura do próprio dono, megafone, raios e coroa.
const falaD10EscudoRender = (size: number) => (
  <img src={falaD10EscudoImg} height={size} width={Math.round(size * 256 / 360)} alt="Fala D10" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)
// 🙏 Só Deus Sabe FC — 266x360 no arquivo, então a largura sai da PROPORÇÃO REAL
// (nunca width={size} chutado). Arte do dono (09/09): escudo preto e dourado com
// as mãos em prece, a cruz, a auréola e a bola sobre as nuvens.
const soDeusSabeEscudoRender = (size: number) => (
  <img src={soDeusSabeEscudoImg} height={size} width={Math.round(size * 266 / 360)} alt="Só Deus Sabe FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)
// 🐟📉 Bagres de Wall Street FC — 244x360 no arquivo, entao a largura sai da
// PROPORCAO REAL (nunca width={size} chutado). Arte do dono (iago.cortellini,
// 09/09): escudo de bolsa de valores com fronton, colunas, velas do grafico,
// a seta vermelha despencando e o bagre de terno, coroa e charuto.
const bagresWallStEscudoRender = (size: number) => (
  <img src={bagresWallStEscudoImg} height={size} width={Math.round(size * 244 / 360)} alt="Bagres de Wall Street FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)
// 🐛 Bicho da Seda — 325x360 no arquivo, entao a largura sai da PROPORCAO REAL
// (nunca width={size} chutado). Arte NOVA do dono (davisantana1312/Davi, 09/09):
// o bicho-da-seda de oculos escuros enrolado nos fios, folhas de amoreira e o
// casulo, preto e branco-creme. Substituiu o escudo em SVG desenhado a mao (10/08).
const bichoDaSedaEscudoRender = (size: number) => (
  <img src={bichoDaSedaEscudoImg} height={size} width={Math.round(size * 325 / 360)} alt="Bicho da Seda" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)
// ⚽🏴‍☠️ VASCO SAF (brunnodeluca90, batismo de 24/09) — Série D, o antigo Vasco da Grana.
// 📏 266×360, 29,0 KB — largura pela PROPORÇÃO REAL do arquivo.
// ✂️ `scripts/recorta-prancha-chroma.py` (só o verde CHROMA forte: as notas de
//    dinheiro do mascote são esverdeadas e ficaram inteiras).
// 🔍 Conferido sobre o creme e o roxo: o "VASCO" branco e as velas ficaram inteiros.
const vascoSafEscudoRender = (size: number) => (
  <img src={vascoSafEscudoImg} height={size} width={Math.round(size * 266 / 360)} alt="Vasco SAF" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)

// ⭐🐺 CRUZEIRO DE BERRETINHO (weslleygomes749, batismo de 25/09) — Série D, no assento do
// bot Metrópole FC. Escudo com a coroa, os dois lobos e o Cruzeiro do Sul.
// 📏 347×360, 29,1 KB — largura pela PROPORÇÃO REAL do arquivo.
// ✂️ `scripts/recorta-prancha-chroma.py` + limpeza do verde que sobrou nas caudas dos
//    lobos (o branco tinha virado verde-água) — conferido sobre o creme e o roxo.
const cruzeiroBerretinhoEscudoRender = (size: number) => (
  <img src={cruzeiroBerretinhoEscudoImg} height={size} width={Math.round(size * 347 / 360)} alt="Cruzeiro de Berretinho" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)
// 🐓 EL MINEIRO (bastosmbc, batismo de 27/09) — Série C, no assento do bot Brodeiragem.
// Escudo alvinegro com o galo de crista vermelha e a estrela, "EL MINEIRO · GALO DOIDO".
// 📏 249×360, 24 KB — largura pela PROPORÇÃO REAL do arquivo.
// ✂️ `scripts/recorta-prancha-chroma.py` com CHROMA_GB=30 (fundo verde-água) — conferido
//    sobre o creme e o vermelho.
const elMineiroEscudoRender = (size: number) => (
  <img src={elMineiroEscudoImg} height={size} width={Math.round(size * 249 / 360)} alt="El Mineiro" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)

// 🔴⚪ GUIMARÃES SCI (jadriovani, batismo de 02/10) — Série A.
// 📏 229×360, 27,4 KB — largura pela PROPORÇÃO REAL do arquivo (o Saci espiando por cima
// do brasão faz parte do escudo). Fundo verde tirado por componente; conferido sobre o creme.
const guimaraesEscudoRender = (size: number) => (
  <img src={guimaraesEscudoImg} height={size} width={Math.round(size * 229 / 360)} alt="Guimarães SCI" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)

// 😈🔴⚫ VIEIRA FC (felipe.vrod10, batismo de 03/10) — Série D, no assento do bot Prestígio FC.
// 📏 196×360, 23 KB — largura pela PROPORÇÃO REAL do arquivo. Fundo verde tirado por componente;
// conferido sobre fundo colorido.
// 👑🧊 K9 FC (kelvinoliveiraandradeenunes, batismo de 06/10) — Várzea, no assento do bot Meia-Boca FC.
// 📏 226×360, 27 KB — largura pela PROPORÇÃO REAL do arquivo (escudo com coroa, estrela e gelo).
// Fundo verde tirado por máscara (prancha com jogador, camisa e troféus); conferido sobre fundo colorido.
// 🦅🔴⚫ MENGÃO MALVADÃO (atilasoaresjr21, batismo de 06/10) — Série A, no assento do Nata de SP (que desceu pra B).
// 📏 266×360, 29 KB — largura pela PROPORÇÃO REAL do arquivo. Fundo verde tirado pelo recorte chroma;
// conferido sobre fundo colorido.
const mengaoEscudoRender = (size: number) => (
  <img src={mengaoEscudoImg} height={size} width={Math.round(size * 266 / 360)} alt="Mengão Malvadão" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)

// 🐓👑 LE PRINCE FC (henriquejunger07, batismo de 08/10) — Várzea, no assento do bot Perna de Pau City.
// 📏 251×360, ≤30 KB — largura pela PROPORÇÃO REAL do arquivo (escudo listrado com o galo de coroa e manto).
// Fundo verde tirado por máscara (a capa encostava no escudo e o dedo na camisa); conferido sobre fundo colorido.
// 😜🔵⚫ ARROGANTCHI FC (heitormonaco98, batismo de 08/10) — Série A, no assento do Bagres 1993 (que desceu pra B).
// 📏 266×360, ≤30 KB — largura pela PROPORÇÃO REAL do arquivo. Fundo verde tirado pelo recorte chroma;
// conferido sobre fundo colorido.
// 🐰⚪ LABUBU FC (caelborba, batismo de 14/10) — Série A, no assento do Só Deus Sabe FC (que desceu pra C).
// 📏 230×360, ≤30 KB — largura pela PROPORÇÃO REAL do arquivo (escudo coroado com o monograma e o pelo preto atrás).
// Fundo verde chroma tirado; conferido sobre verde, creme e preto.
const comverissimoEscudoRender = (size: number) => (
  <img src={comverissimoEscudoImg} height={size} width={Math.round(size * 254 / 360)} alt="ComVerissimo FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)

// 😈🔴⚫ WEN MILAN B (vittor@tidex, batismo de 17/10, plano Fundador) — Série A. 📏 247×360, 29 KB.
const wenMilanEscudoRender = (size: number) => (
  <img src={wenMilanEscudoImg} height={size} width={Math.round(size * 247 / 360)} alt="Wen Milan B" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)
// 🤠🔵 CUIUDOS FC (matheussoaresg2018, batismo de 17/10, plano Fundador) — Série A. 📏 276×360, 29 KB.
const cuiudosEscudoRender = (size: number) => (
  <img src={cuiudosEscudoImg} height={size} width={Math.round(size * 276 / 360)} alt="Cuiudos FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)

// 🦁🔵 CHELSÃO DA MASSA FC (ccaonta, batismo de 16/10) — Série C, no assento do bot CRBebê. 📏 246×360, 28 KB.
const chelsaoEscudoRender = (size: number) => (
  <img src={chelsaoEscudoImg} height={size} width={Math.round(size * 246 / 360)} alt="Chelsão da Massa FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)

// ⭐🦁 VILA ESPORTE CLUBE (oluisantonio.contato, batismo de 27/10) — Série D, no assento do bot Imperador SAF. 📏 360×359, 29 KB.
// Escudo redondo preto e branco com a estrela e o monograma VEC. Fundo verde chroma tirado; conferido sobre creme e verde.
// 🧤🖤 LULUBABA FC (lucasfonseca363, batismo de 29/10; virou 🖋 Fundador e trocou a arte no mesmo dia — goleiro do Botafogo) — Série D, no assento do bot Fênix Dourada. 📏 328×360, 26 KB.
// O goleiro de cabelo platinado com as luvas de coroa, na frente do gol, amarelo e preto. Fundo verde chroma tirado; conferido sobre vermelho.
// 🐟🏛️ PIRANHÃO FC (bruno.cunha2007, batismo FUNDADOR de 29/10) — Série D, no assento do bot Continental Real. 📏 269×290, 29 KB
// (290 e não 360: arte cheia de detalhe, em 360 dava 39 KB; na tela o escudo nunca passa de 78px). O Presidente coroado de camisa
// alvinegra, as duas piranhas na água, os louros e a faixa "LÁ EM CASA TODO MUNDO É 13". Fundo verde chroma tirado; conferido sobre vermelho.
// 👑🎩 PAIZÃO FC (enzocromero9, batismo FUNDADOR de 30/10) — Série D, no assento do bot Monarca EC. 📏 333×360, 28 KB.
// O Paizão sorrindo com a coroa, Kick/Instagram/TikTok e a estrela, preto e dourado (2º escudo que o Diego mandou, 30/10). Fundo verde chroma tirado;
// conferido sobre vermelho.
// 👑⚪🔴⚫ MONARCA TRICOLOR (danieltorresreus, batismo FUNDADOR de 05/11) — Série D, no assento do bot Excelsior SAF. 📏 278×360, 29 KB.
// O goleiro-rei de capa com a coroa por cima, louros dourados, faixa "MONARCA TRICOLOR" e as listras do São Paulo (o time de coração
// dele). Fundo verde chroma tirado; conferido sobre vermelho.
// 👑💜 DOUBLE DUO FC (doublecontatocomercial, batismo FUNDADOR de 09/11 — streamer de jogos de manager de futebol). 📏 297×360, 28 KB.
// O monograma DD azul com a coroa dourada, os louros, o controle, a prancheta e as redes dele (YouTube, TikTok, Kick, Instagram).
// Fundo verde chroma tirado (o K verde do Kick ficou: só sai o verde que encosta na borda); conferido sobre vermelho e creme.
// 👑😴 GOTI FC (klebim877, batismo de 11/11 — joga na sala do K9; SEM vaga na pirâmide, decisão do Diego; ❤️ São Paulo).
// O dono de venda nos olhos, mãos na nuca, camisa 22 tricolor, coroa e louros. 📏 281×320, 29 KB. Conferido sobre vermelho e creme.
const gotiEscudoRender = (size: number) => (
  <img src={gotiEscudoImg} height={size} width={Math.round(size * 281 / 320)} alt="Goti FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)
// 👑🌭 CALABRESOS FC (silviovicente87, batismo de 11/11 — joga sempre na sala do K9; SEM vaga na pirâmide, decisão do Diego).
// O rei calabresa de coroa, óculos e cetro no trono. 📏 282×320, 29 KB. Fundo verde chroma tirado; conferido sobre vermelho e creme.
const calabresosEscudoRender = (size: number) => (
  <img src={calabresosEscudoImg} height={size} width={Math.round(size * 282 / 320)} alt="Calabresos FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)
const doubleduoEscudoRender = (size: number) => (
  <img src={doubleduoEscudoImg} height={size} width={Math.round(size * 297 / 360)} alt="Double Duo FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)
const monarcaEscudoRender = (size: number) => (
  <img src={monarcaEscudoImg} height={size} width={Math.round(size * 278 / 360)} alt="Monarca Tricolor" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)
const paizaoEscudoRender = (size: number) => (
  <img src={paizaoEscudoImg} height={size} width={Math.round(size * 333 / 360)} alt="Paizão FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)
const piranhaoEscudoRender = (size: number) => (
  <img src={piranhaoEscudoImg} height={size} width={Math.round(size * 269 / 290)} alt="Piranhão FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)
// 🐆💜 MILAN RECIFENSE (danicorreafilho, batismo de 05/11) — Série D, no assento do bot Dragão Imperial. 📏 297×360, 29 KB.
// O puma preto de manchas roxas rugindo dentro do escudo, tochas roxas dos lados, faixa "2005" e o monograma MR (o Liverpool 2005
// que o dono pediu, de roxo e preto). Coração: Flamengo. Fundo verde chroma tirado; conferido sobre vermelho e sobre creme.
const milanRecifenseEscudoRender = (size: number) => (
  <img src={milanRecifenseEscudoImg} height={size} width={Math.round(size * 297 / 360)} alt="Milan Recifense" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)
// 👑🔴⚫ PRÍNCIPE RUBRO NEGRO (pedroglima50, batismo de 02/11) — Série D, no assento do bot Aurora Suprema. 📏 297×360, 29 KB.
// O príncipe de cabelo vermelho com coroa e garras, escudo prata e o "PRÍNCIPE RUBRO NEGRO". Coração: Vitória. Fundo verde chroma
// tirado; conferido sobre vermelho e sobre creme.
const principeEscudoRender = (size: number) => (
  <img src={principeEscudoImg} height={size} width={Math.round(size * 297 / 360)} alt="Príncipe Rubro Negro" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)
const lulubabaEscudoRender = (size: number) => (
  <img src={lulubabaEscudoImg} height={size} width={Math.round(size * 328 / 360)} alt="Lulubaba FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)
// 🐶💚 dSOUZA FC (alexandre12cdm, batismo FUNDADOR de 28/10) — Série C, no assento do bot Kombi United. 📏 360×334, 26 KB.
// O pitbull de boné dSouza FC com os quadros das lendas, preto e verde-neon. Fundo verde chroma tirado; conferido sobre creme e vermelho.
// 🐐👑 CABRITIIIN F.C (lucassaboia14, batismo FUNDADOR de 13/11) — Várzea, no assento do bot Unidos da Resenha. 📏 302×360, 29 KB.
// O bode de coroa e óculos escuros, braços cruzados, listrado azul e branco. Fundo verde chroma tirado; conferido sobre creme e vermelho.
// 🎮👑 REFFATTI FC (leoreffattig, batismo de 15/11) — Várzea, no assento do bot Atlético Pelada. 📏 235×360, 29 KB.
// O streamer de boné, fone verde e coroa apontando, com o controle. Fundo verde chroma tirado À MÃO (o verde do desenho é o MESMO do
// fundo: só saíram o fundo de fora e os 3 vãos fechados — entre as pernas, o cabo do controle e a mão); conferido sobre creme e vermelho.
const reffattiEscudoRender = (size: number) => (
  <img src={reffattiEscudoImg} height={size} width={Math.round(size * 235 / 360)} alt="Reffatti FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)
// 🧔⚽ HISTÓRIA DOS GIGANTES (will.a.n, batismo de 16/11) — Várzea, no assento do bot Real Domingueira. 📏 339×360, 28 KB.
// Escudo redondo creme/marrom com a bola de capotão e "DO FUTEBOL". Fundo verde chroma tirado; conferido sobre vermelho.
const hgigantesEscudoRender = (size: number) => (
  <img src={hgigantesEscudoImg} height={size} width={Math.round(size * 339 / 360)} alt="História dos Gigantes" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)
// 👑⚫ CEARÁ SP CLUB (lucasnicodemosqq, batismo de 19/11) — Várzea, no assento do bot Barcelona da Vila. 📏 312×360, 30 KB.
// Escudo preto e branco listrado com coroa, louros e o farol com coqueiro. Fundo verde chroma tirado; conferido sobre vermelho.
const cearaspEscudoRender = (size: number) => (
  <img src={cearaspEscudoImg} height={size} width={Math.round(size * 312 / 360)} alt="Ceará SP Club" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)
// 👑🦡 IMPÉRIO FC (leodicasttro, batismo de 20/11) — Várzea, no assento do bot Juventude do Churrasco. 📏 244×360, 28 KB.
// Escudo preto e dourado com coroa, o texugo do mel de manto real e o castelo. Fundo verde chroma tirado; conferido sobre vermelho.
const imperioEscudoRender = (size: number) => (
  <img src={imperioEscudoImg} height={size} width={Math.round(size * 244 / 360)} alt="Império FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)
// ⚫⚓ TUNALDO FC (faertes9, batismo de 22/11) — Várzea, no assento do bot Espeto Corrido FC. 📏 227×360, 23 KB.
// Escudo preto e prata com coroa, o Tunaldo de boné dos Gaviões e a âncora. Fundo verde chroma tirado; conferido sobre vermelho.
const tunaldoEscudoRender = (size: number) => (
  <img src={tunaldoEscudoImg} height={size} width={Math.round(size * 227 / 360)} alt="Tunaldo FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)
// 🐸👑 PIRITUBA SF (pedrosilveira0810, batismo FUNDADOR nº105 de 23/11) — Várzea, no assento do bot Doze Contra Onze. 📏 309×360, 29 KB.
// Escudo redondo azul e rosa com coroa, o Pererecão de boné rosa e "SF · SEX FOOTBALL". Fundo verde chroma tirado; conferido sobre vermelho.
// 👑🍷 FEMININOS FC (matheusferrettia, batismo FUNDADOR nº108 de 02/12) — Várzea, no assento do bot Society do Zé. 📏 256×360, 28 KB.
// Escudo preto e dourado com coroa, louros, a mesa da ceia e a bola. Fundo verde chroma tirado; conferido sobre vermelho.
// 🎩🐇 DADDY & ALICE IN BORDERLAND (mickael.mearepresentacoes, FUNDADOR nº33 desde 08/08; ex-Dérick FC) — arte nova de 10/12. 📏 234×360, 29 KB.
// Escudo roxo e dourado com coroa: o pai de cartola (Chapeleiro), a Alice piscando, o Gato de Cheshire, cartas, relógio e cogumelos.
// Fundo verde chroma tirado; conferido sobre roxo e creme.
const daddyaliceEscudoRender = (size: number) => (
  <img src={daddyaliceEscudoImg} height={size} width={Math.round(size * 234 / 360)} alt="Daddy & Alice in Borderland" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)
// 🦅💚 SPORTING ALAGOAS (marcelinho77augusto77, Batismo de 11/12) — Várzea, no assento do bot Campo de Terra SC. 📏 286×360, 28 KB.
// Escudo verde com faixas brancas, o leão dourado e o "SCA" em cima. Fundo verde chroma tirado; conferido sobre vermelho e creme.
const sportingAlagoasEscudoRender = (size: number) => (
  <img src={sportingAlagoasEscudoImg} height={size} width={Math.round(size * 286 / 360)} alt="Sporting Alagoas" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)
const femininosEscudoRender = (size: number) => (
  <img src={femininosEscudoImg} height={size} width={Math.round(size * 256 / 360)} alt="Femininos FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)
// 🐷💚 VILA YOLANDA FC (vf291204, batismo FUNDADOR nº107 de 30/11) — Várzea, no assento do bot Boleiros da Brisa. 📏 234×360, 28 KB.
// Escudo verde e branco com a estrela vermelha, "PALMEIRAS · VILA YOLANDA · FC", o P e os louros. Fundo verde chroma tirado; conferido sobre vermelho e creme.
const vilayolandaEscudoRender = (size: number) => (
  <img src={vilayolandaEscudoImg} height={size} width={Math.round(size * 234 / 360)} alt="Vila Yolanda FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)
// 🎸👑 SPORT CLUBE BETASSO (caiomooca2013, batismo FUNDADOR nº106 de 23/11) — Várzea, no assento do bot Falta Técnica FC. 📏 258×360, 28 KB.
// Escudo grená e branco: o Beto de boné tomando a lata, o violão atrás, "BETASSO · SPORT CLUBE" e a bola. Fundo verde chroma tirado; conferido sobre verde.
const betassoEscudoRender = (size: number) => (
  <img src={betassoEscudoImg} height={size} width={Math.round(size * 258 / 360)} alt="Sport Clube Betasso" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)
const piritubaEscudoRender = (size: number) => (
  <img src={piritubaEscudoImg} height={size} width={Math.round(size * 309 / 360)} alt="Pirituba SF" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)
// 🐆👑 LAVRAS FC (hugopereirabrito, batismo de 16/11) — Várzea, no assento do bot Galáticos do Bairro. 📏 258×360, 24 KB.
// Escudo preto e dourado com a pantera e "LAVRAS FC E-SPORTS". Fundo verde chroma tirado (o desenho não tem verde); conferido sobre creme.
const lavrasEscudoRender = (size: number) => (
  <img src={lavrasEscudoImg} height={size} width={Math.round(size * 258 / 360)} alt="Escudo" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)
// 🦁🇧🇷 LEÕES DA TUF EC (sergioricardocf16, batismo de 14/11, dado pelo Diego) — Várzea, no assento do bot Chuteira Rachada FC.
// 📏 278×360, 29 KB. O leão de boné e moletom fazendo o L, branco/vermelho/azul. Fundo verde chroma tirado; conferido sobre vermelho.
const leoestufEscudoRender = (size: number) => (
  <img src={leoestufEscudoImg} height={size} width={Math.round(size * 278 / 360)} alt="Leões da Tuf EC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)
// 🧤👑 DUARTE FC (luizfelipeduarte212, batismo FUNDADOR de 18/11) — Várzea, no assento do bot Ressaca United. 📏 277×360, 27 KB.
// O goleiro camisa 1 de luva erguida e o galo, listrado preto e branco, estrela dourada e picaretas. Fundo verde chroma tirado; conferido sobre vermelho.
// 👁️👑 OBELISKO FC (felipefazzio, batismo FUNDADOR de 18/11) — Várzea, no assento do bot Trave Torta EC. 📏 284×320, 30 KB
// (320 de altura porque o escudo é muito detalhado e a 360 passava do teto). O colosso azul de braços abertos, moldura dourada com
// o Olho de Hórus e a faixa "ATORMENTADOR" — o 2º escudo que o dono mandou, o escolhido pelo Diego. Conferido sobre creme.
// 🦊👑 CABULOSO JP (rafaelazevedo455, batismo FUNDADOR de 21/11) — Várzea, no assento do bot Descampado EC. 📏 243×360, 28 KB.
// Escudo azul com coroa, a raposa de manto azul e as estrelas do Cruzeiro do Sul. Fundo verde chroma tirado; conferido sobre vermelho.
const cabulosoEscudoRender = (size: number) => (
  <img src={cabulosoEscudoImg} height={size} width={Math.round(size * 243 / 360)} alt="Cabuloso JP" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)
const obeliskoEscudoRender = (size: number) => (
  <img src={obeliskoEscudoImg} height={size} width={Math.round(size * 284 / 320)} alt="Obelisko FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)
const duarteEscudoRender = (size: number) => (
  <img src={duarteEscudoImg} height={size} width={Math.round(size * 277 / 360)} alt="Duarte FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)
const cabritiiinEscudoRender = (size: number) => (
  <img src={cabritiiinEscudoImg} height={size} width={Math.round(size * 302 / 360)} alt="Cabritiiin F.C" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)
const dsouzaEscudoRender = (size: number) => (
  <img src={dsouzaEscudoImg} height={size} width={Math.round(size * 360 / 334)} alt="dSouza FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)
const vilaEscudoRender = (size: number) => (
  <img src={vilaEscudoImg} height={size} width={Math.round(size * 360 / 359)} alt="Vila Esporte Clube" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)

// 🐐👑 NEYMAR FC (sheeryarie772, batismo de 21/10) — Série D, no assento do bot Galáxia EC. 📏 290×360, 28 KB.
// Escudo dourado com o bode coroado e o rosto, NEYMAR FC e a bola. Fundo verde chroma tirado; conferido sobre creme e verde.
const neymarfcEscudoRender = (size: number) => (
  <img src={neymarfcEscudoImg} height={size} width={Math.round(size * 290 / 360)} alt="Neymar_FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)

const labubuEscudoRender = (size: number) => (
  <img src={labubuEscudoImg} height={size} width={Math.round(size * 230 / 360)} alt="Labubu FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)

// 💴🔴⚫ ROSSINI MONEY (luizeduardorossini0013, batismo de 12/10) — Série A, no assento do Bagres de Wall Street FC.
// 📏 287×360, ≤30 KB — largura pela PROPORÇÃO REAL do arquivo (escudo com a coroa, os corvos e a lua vermelha).
// Fundo verde chroma tirado; conferido sobre fundo verde e creme.
const rossiniEscudoRender = (size: number) => (
  <img src={rossiniEscudoImg} height={size} width={Math.round(size * 287 / 360)} alt="Rossini Money" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)

// 🥊⚫⚪ INTER VALE FC (marcus.viniciuslopessantos79, batismo de 12/10) — Série C, no assento do bot Tetéia SAF.
// 📏 346×360, ≤30 KB — largura pela PROPORÇÃO REAL do arquivo (escudo redondo com o monograma IV).
// Fundo verde chroma tirado; conferido sobre fundo vermelho e creme.
const intervaleEscudoRender = (size: number) => (
  <img src={intervaleEscudoImg} height={size} width={Math.round(size * 346 / 360)} alt="Inter Vale FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)

const arrogantchiEscudoRender = (size: number) => (
  <img src={arrogantchiEscudoImg} height={size} width={Math.round(size * 266 / 360)} alt="Arrogantchi FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)

const leprinceEscudoRender = (size: number) => (
  <img src={leprinceEscudoImg} height={size} width={Math.round(size * 251 / 360)} alt="Le Prince FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)

const k9EscudoRender = (size: number) => (
  <img src={k9EscudoImg} height={size} width={Math.round(size * 226 / 360)} alt="K9 FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)

const vieiraEscudoRender = (size: number) => (
  <img src={vieiraEscudoImg} height={size} width={Math.round(size * 196 / 360)} alt="Vieira FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)

// 🦅⚫⚪ GAVIÕES SCCP (kauealves584, batismo de 02/10) — Série C, no assento do bot Zorra FC.
// 📏 200×360, 29 KB — largura pela PROPORÇÃO REAL do arquivo (o gavião de asas abertas por
// cima do brasão listrado). Fundo verde tirado por componente; conferido sobre fundo colorido.
const gavioesEscudoRender = (size: number) => (
  <img src={gavioesEscudoImg} height={size} width={Math.round(size * 200 / 360)} alt="Gaviões SCCP" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)

// 👒⚪ REAL MADRUGA (luck.45, batismo de 02/10) — Série A.
// 📏 258×360, 28,9 KB — largura pela PROPORÇÃO REAL do arquivo.
// ✂️ fundo verde (chroma) tirado por componente + despill; conferido sobre o creme e
//    sobre o roxo — as letras brancas do "MADRUGA" ficaram inteiras.
const madrugaEscudoRender = (size: number) => (
  <img src={madrugaEscudoImg} height={size} width={Math.round(size * 258 / 360)} alt="Real Madruga" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)

// 🦈🔴⚪ JULIA BARRANQUILA (dondeestasleomessi10, batismo de 24/09) — Série A.
// 📏 251×360, 26,4 KB — largura pela PROPORÇÃO REAL do arquivo.
// ✂️ `scripts/recorta-prancha-chroma.py`: o chroma verde saiu por COR porque o
//    clube é VERMELHO, BRANCO e AZUL — não tem verde nenhum no desenho.
// 🔍 Conferido sobre o creme e sobre o roxo, nunca sobre branco: as letras
//    brancas do "BARRANQUILA" e os dentes do tubarão ficaram inteiros.
const juliaEscudoRender = (size: number) => (
  <img src={juliaEscudoImg} height={size} width={Math.round(size * 251 / 360)} alt="Julia Barranquila" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)

// 🦅🔴⚫ FABULOUS EC (koeppfabio, batismo de 23/09) — Série A.
// 📏 267×360, 27,9 KB — largura pela PROPORÇÃO REAL do arquivo.
// ✂️ `scripts/recorta-prancha-fabulous.py`: o chroma verde saiu por COR porque o
//    clube é VERMELHO, PRETO e PRATA — não tem verde nenhum no desenho. (Em clube
//    que TEM verde isso comeria a arte; ver Pesadelo Verde.)
// 🔍 Conferido sobre o creme do jogo, nunca sobre branco: as letras brancas do
//    "FABULOUS" são o ponto frágil (lição do Theuzudo, 21/08) e ficaram inteiras.
const fabulousEscudoRender = (size: number) => (
  <img src={fabulousEscudoImg} height={size} width={Math.round(size * 267 / 360)} alt="Fabulous EC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)

// 🟢 Xurupitas FC — 248x360 no arquivo, entao a largura sai da PROPORCAO REAL
// (nunca width={size} chutado). Arte NOVA do dono (denilson.stifler10/Denis,
// 09/09): a gosma verde de sorriso maroto, bracos cruzados, escudo verde-escuro
// com creme e a gota. Substituiu o escudo do porco em SVG desenhado a mao (10/08).
// ⚠️ A prancha era VERDE em fundo VERDE: o recorte usou chave apertada (fundo tem
// g-max(r,b) >= 144, a arte fica <= 120). Conferido sobre creme: nada comido.
const xurupitasEscudoRender = (size: number) => (
  <img src={xurupitasEscudoImg} height={size} width={Math.round(size * 248 / 360)} alt="Xurupitas FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)
// 🐮 Leite de Verdade FC — 284x360 no arquivo, entao a largura sai da PROPORCAO
// REAL (nunca width={size} chutado). Arte do dono (brunolopesmiranda15, 10/09): a
// vaca malhada de oculos escuros mascando capim, o curral com celeiro e cata-vento,
// os latoes de leite e o respingo. ⚠️ A prancha era verde-neon com VERDE DENTRO da
// arte (o pasto do escudo e a grama): o corte foi por DISTANCIA da cor do fundo
// (fundo a <30, o verde mais proximo da arte a 68), nunca por 'quanto tem de verde'.
const leiteDeVerdadeEscudoRender = (size: number) => (
  <img src={leiteDeVerdadeEscudoImg} height={size} width={Math.round(size * 284 / 360)} alt="Leite de Verdade FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)
// 🌑 Nova Eclipse FC — 241x360 no arquivo, então a largura sai da PROPORÇÃO REAL
// (nunca width={size} chutado). Arte do dono (jh9415474, 07/09): escudo prata
// com coroa e o eclipse.
const novaEclipseEscudoRender = (size: number) => (
  <img src={novaEclipseEscudoImg} height={size} width={Math.round(size * 241 / 360)} alt="Nova Eclipse FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)
// 🐂 Final Boss FC — 264x360 no arquivo, então a largura sai da PROPORÇÃO REAL
// (nunca width={size} chutado, senão o escudo achata).
const finalBossEscudoRender = (size: number) => (
  <img src={finalBossEscudoImg} height={size} width={Math.round(size * 264 / 360)} alt="Final Boss FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)
// 🪟 Vidraceiro FC — 259x360 no arquivo, então a largura sai da PROPORÇÃO REAL
// (nunca width={size} chutado, senão o escudo achata).
const vidraceiroEscudoRender = (size: number) => (
  <img src={vidraceiroEscudoImg} height={size} width={Math.round(size * 259 / 360)} alt="Vidraceiro FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)
// 🐟 Bagres 1993 — 290x360 no arquivo, então a largura sai da PROPORÇÃO REAL
// (nunca width={size} chutado, senão o escudo achata).
const bagresEscudoRender = (size: number) => (
  <img src={bagresEscudoImg} height={size} width={Math.round(size * 290 / 360)} alt="Bagres 1993" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)
const jurubebaEscudoRender = (size: number) => (
  <img src={jurubebaEscudoImg} height={size} width={Math.round(size * 285 / 360)} alt="Jurubeba FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)
// 🦇 Neymarzetti — o "N" de asa de morcego, prateado sobre preto. 360x299 no
// arquivo. Fundo tirado por INUNDAÇÃO a partir da borda (nunca "apaga todo
// branco"): assim o brilho claro do metal e o vinco do N ficaram inteiros.
// 🌽 Milhaça FC — brasão de raio amarelo sobre explosão vermelha. 308x360 no
// arquivo. A arte veio com fundo TRANSPARENTE de verdade (a 2ª que o dono
// mandou), mas com 29.597 px de POEIRA DE ALFA — o bbox cru mentiria, então o
// corte foi medido com alfa >= 40 e mínimo de 3 px por linha/coluna.
// Conferido sobre fundo CREME: as letras amarelas e o contorno preto inteiros.
const milhacaEscudoRender = (size: number) => (
  <img src={milhacaEscudoImg} height={size} width={Math.round(size * 308 / 360)} alt="Milhaça FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)
const neymarzettiEscudoRender = (size: number) => (
  <img src={neymarzettiEscudoImg} height={size} width={Math.round(size * 345 / 360)} alt="Neymarzetti" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)
// 🦇 Theuzudo FC — morcego (coração Valência), laranja e preto. 293x360 no arquivo.
const theuzudoEscudoRender = (size: number) => (
  <img src={theuzudoEscudoImg} height={size} width={Math.round(size * 293 / 360)} alt="Theuzudo FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)
// 🐦‍⬛ Manfré FC — a gralha-azul (coração Paraná Clube) no escudo vermelho e
// azul. 294x360 no arquivo. 30/08 (2ª arte, no mesmo dia): o DONO pediu a
// gralha AZUL, não escura — é ela que está aqui. 30/08: esta arte APOSENTA o escudo que era SVG
// desenhado à mão aqui dentro (o de 09/08) — vale a regra de peso do batismo:
// arte nasce .webp FORA do bundle, então só desce pra quem cruza com o clube.
// Recorte conferido sobre CREME e sobre VERDE (nunca sobre branco): as letras
// brancas de "MANFRÉ FC" e o contorno preto ficaram inteiros.
const manfreEscudoRender = (size: number) => (
  <img src={manfreEscudoImg} height={size} width={Math.round(size * 294 / 360)} alt="Manfré FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)
const nataEscudoRender = (size: number) => (
  <img src={nataEscudoImg} height={size} width={Math.round(size * 312 / 360)} alt="Nata de SP" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)

// 🏎️⚽ Ferrari SC (batismo do adriano.ferrari, aprovado pelo Diego 14/08): a arte é
// o PILOTO dirigindo uma bola de futebol gigante — macacão vermelho, capacete do
// Brasil, bola com rodas de aro vermelho. Arte AUTORAL do jogo (NÃO usa marca: sem
// o cavalinho/emblema da Ferrari, que é registrado). A MESMA arte serve de escudo e
// de mascote (ver mascotes.tsx, chave "piloto_bola"). Desenhada em 0..200 x 0..200.
export function pilotBallSC(): ReactNode {
  return (
    <>
      <ellipse cx="100" cy="186" rx="74" ry="9" fill="rgba(0,0,0,.15)" />
      <path d="M55 168 H145" stroke="#141414" strokeWidth="8" />
      <circle cx="55" cy="168" r="17" fill="#141414" stroke="#0C0C0C" strokeWidth="5" /><circle cx="55" cy="168" r="10" fill="#C2452F" stroke="#0C0C0C" strokeWidth="2.5" /><circle cx="55" cy="168" r="3.5" fill="#CFCFCF" />
      <circle cx="145" cy="168" r="17" fill="#141414" stroke="#0C0C0C" strokeWidth="5" /><circle cx="145" cy="168" r="10" fill="#C2452F" stroke="#0C0C0C" strokeWidth="2.5" /><circle cx="145" cy="168" r="3.5" fill="#CFCFCF" />
      <circle cx="100" cy="130" r="52" fill="#F7F7F2" stroke="#0C0C0C" strokeWidth="6" />
      <path d="M100 106 l19 14 -8 22 h-22 l-8 -22 Z" fill="#141414" />
      <path d="M60 121 l15 3 3 17 -15 7 -12 -12 Z" fill="#141414" opacity=".92" />
      <path d="M140 121 l-15 3 -3 17 15 7 12 -12 Z" fill="#141414" opacity=".92" />
      <path d="M83 165 l7 -14 20 0 7 14 -17 9 Z" fill="#141414" opacity=".92" />
      <path d="M100 106 v-10 M119 120 l12 -7 M111 142 l13 10 M89 142 l-13 10 M81 120 l-12 -7" stroke="#141414" strokeWidth="3.2" />
      <path d="M78 108 Q76 82 100 78 Q124 82 122 108 Q112 103 100 103 Q88 103 78 108 Z" fill="#C2452F" stroke="#0C0C0C" strokeWidth="5" strokeLinejoin="round" />
      <path d="M87 84 H113" stroke="#FFC400" strokeWidth="5" strokeLinecap="round" />
      <circle cx="100" cy="96" r="7.5" fill="#F4ECD6" stroke="#0C0C0C" strokeWidth="3" />
      <path d="M100 92 l3.5 2.5 -1.3 4.3 h-4.4 l-1.3 -4.3 Z" fill="#141414" />
      <rect x="114" y="97" width="11" height="8.5" rx="1.5" fill="#1B7A3D" stroke="#0C0C0C" strokeWidth="1.6" />
      <path d="M119.5 98.5 l4 2.7 -4 2.7 -4 -2.7 Z" fill="#FFC400" /><circle cx="119.5" cy="101.2" r="1.6" fill="#1E4F9E" />
      <path d="M80 103 Q67 112 77 123" fill="none" stroke="#C2452F" strokeWidth="12" strokeLinecap="round" />
      <path d="M120 103 Q133 112 123 123" fill="none" stroke="#C2452F" strokeWidth="12" strokeLinecap="round" />
      <ellipse cx="100" cy="125" rx="24" ry="10" fill="none" stroke="#141414" strokeWidth="6.5" />
      <circle cx="100" cy="125" r="4.5" fill="#141414" />
      <path d="M100 125 L81 120 M100 125 L119 120 M100 125 V135" stroke="#141414" strokeWidth="4.5" />
      <circle cx="76" cy="123" r="7.5" fill="#141414" stroke="#0C0C0C" strokeWidth="3.5" />
      <circle cx="124" cy="123" r="7.5" fill="#141414" stroke="#0C0C0C" strokeWidth="3.5" />
      <path d="M78 56 Q78 30 100 30 Q122 30 122 56 L122 65 Q122 73 113 73 H87 Q78 73 78 65 Z" fill="#1B7A3D" stroke="#0C0C0C" strokeWidth="5.5" strokeLinejoin="round" />
      <path d="M80 51 H120" stroke="#FFC400" strokeWidth="8" />
      <path d="M82 56 H118 V66 Q118 70 111 70 H89 Q82 70 82 66 Z" fill="#1b2c66" stroke="#0C0C0C" strokeWidth="4.5" strokeLinejoin="round" />
      <path d="M82 55 H118" stroke="#FFC400" strokeWidth="3.5" />
      <path d="M85 61 q15 -5 30 0" stroke="#3f63c9" strokeWidth="3" fill="none" opacity=".8" />
      <path d="M91 71 Q100 77 109 71 Q100 74 91 71 Z" fill="#fff" stroke="#0C0C0C" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M100 32 l11 9 -11 9 -11 -9 Z" fill="#FFC400" stroke="#0C0C0C" strokeWidth="2.6" strokeLinejoin="round" />
      <circle cx="100" cy="41" r="4.4" fill="#1E4F9E" />
      <path d="M96 41 q4 -3 8 0" stroke="#fff" strokeWidth="1.6" fill="none" />
    </>
  )
}
// 🖼️ o escudo FINAL do Ferrari SC é a ARTE PRÓPRIA do dono (imagem webp) — o
// cavalo-piloto no carrinho de bola. (A pilotBallSC acima ficou como fallback em
// vetor, não é mais usada no render.)
const ferrariSCRender = (size: number) => (
  <img src={ferrariEscudoImg} height={size} width={size} alt="Ferrari SC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)

// 🍀7️⃣ SEVEN CITY (batismo do glaucomiranda, Lenda fundador nº42, ex-Apogeu FC) —
// homenagem ao Seven Gamer (@sevengamersp). 12/09: o dono mandou arte NOVA (trevo
// da sorte, verde e dourado, "SORTE TAMBÉM JOGA") — o escudo azul-marinho em SVG
// saiu e entrou o .webp dele, 248x360, então a largura sai da PROPORÇÃO real.
const sevenCityRender = (size: number) => (
  <img src={sevenCityEscudoImg} height={size} width={Math.round(size * 266 / 360)} alt="Seven City FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
)

// 💰 LOGOS ARTESANAIS (pagas): nome do time → desenho próprio, entra no lugar do
// automático. É só adicionar aqui quando alguém comprar.
export const LOGOS_PRONTAS: Record<string, (size: number) => ReactNode> = {
  // 🍀7️⃣ Seven City (glaucomiranda, Lenda fundador nº42, ex-Apogeu FC) — homenagem ao
  // Seven Gamer (@sevengamersp). Arte nova do dono em 12/09 (trevo, verde e dourado).
  // 🩹 15/08: registrado nos 3 nomes (o clube nasceu como "Seven FC" por engano e
  // ficou ~1h no ar) — assim nenhum save antigo cai no escudo automático.
  // 12/09: + as 4 formas do nome novo da camisa ("Seven City FC").
  'Seven City': sevenCityRender,
  'Seven City FC': sevenCityRender,
  'Seven City EC': sevenCityRender,
  'SEVEN CITY': sevenCityRender,
  'SEVEN CITY FC': sevenCityRender,
  // 🏎️⚽ Ferrari SC (adriano) — piloto na bola (mesma arte da mascote), todos os nomes
  // 🐛 FIX 14/08 (relato do Diego: "logo não aparece"): o time DE VERDADE se chama
  // 'SC Ferrari' (data.ts, ex-Painitto FC) — o registro só tinha 'Ferrari SC'
  // (ordem trocada), então o lookup falhava e caía no escudo automático.
  'SC Ferrari': ferrariSCRender,
  // 🐝👑 Sapekeiros FC (Tio Sapeka) — mesmo escudo pros dois nomes
  'Sapekeiros FC': sapekEscudoRender,
  'Sapekeiros': sapekEscudoRender,
  // 🏟️🇧🇷 Tricolor do Arruda FC (souzact12) — ex-Legado EC, Série A. Os nomes
  // sem "FC" continuam registrados: quem pegou o save da 1ª hora não fica sem escudo.
  // 🛡️ ESCUDO AVULSO (pago no Pix, 19/11): chave que ninguém digita — o nome de verdade ('Deportivo La Puñeta')
  // tem dois donos no jogo, então o escudo segue o E-MAIL de quem pagou (ESCUDO_AVULSO_CONTAS em manto.ts).
  'zz avulso deportivo la puneta': punetaEscudoRender,
  'Tricolor do Arruda FC': arrudaEscudoRender,
  'Tricolor do Arruda': arrudaEscudoRender,
  // 🃏⚫⚪ Coringas do Diniz (lucas_calefi) — ex-Vanguarda Nacional, Série A. O nome
  // velho fica registrado: quem já tinha carreira com o Vanguarda não fica sem escudo.
  'Coringas do Diniz': coringasEscudoRender,
  'Coringas do Diniz FC': coringasEscudoRender,
  // 🤡🟡⚫ Nata de SP (pedrinhocamisa8) — ex-Paris São Geraldo, Série D. O nome
  // velho fica registrado: quem já tinha carreira com o Paris não fica sem escudo.
  // 🐶🔴⚫ São Luiz FC (gabrielnegreirosamaral99) — ex-Flamengo do Sertão, Série D. O
  // nome velho fica registrado: quem já tinha carreira com o Flamengo do Sertão
  // não fica sem escudo.
  'São Luiz FC': saoluizEscudoRender,
  'São Luiz': saoluizEscudoRender,
  'São Luiz EC': saoluizEscudoRender,
  'Sao Luiz FC': saoluizEscudoRender,
  'Flamengo do Sertão': saoluizEscudoRender,
  // 🐺🔵⚪ Papão United Madrid (agrostinho88) — ex-Santos Dumont, Série D. O nome
  // velho fica registrado: quem já tinha carreira com o Santos Dumont não fica sem
  // escudo. As 4 formas do nome (regra 20/08) já estão reservadas no banco.
  // 🏠 Esqueceram do Lluch FC (lluchmarcel81) — ex-Litoral United, Série B.
  // As 4 formas do nome (regra do Diego 20/08) + o nome VELHO, que nunca fica
  // livre: save antigo com Litoral United mostra o escudo novo.
  'Esqueceram do Lluch FC': lluchEscudoRender,
  'Esqueceram do Lluch': lluchEscudoRender,
  'Esqueceram do Lluch EC': lluchEscudoRender,
  'Esqueceram do Lluch SC': lluchEscudoRender,
  'Litoral United': lluchEscudoRender,
  'Papão United Madrid': papaoEscudoRender,
  'Papão United Madrid FC': papaoEscudoRender,
  'Papão United Madrid EC': papaoEscudoRender,
  'Papao United Madrid': papaoEscudoRender,
  'Santos Dumont': papaoEscudoRender,
  // 🦜🛒 AL TAKHADAO (fontourajoao04) — Série A, no assento que era do Marreco FC
  // (que desceu pra Série B em 01/09).
  // 🔤 DUAS GRAFIAS DE PROPÓSITO (decisão do Diego, 01/09): a ARTE que o dono
  // mandou escreve "AL TAKAHDAO", mas a CONTA e o CLUBE dele no jogo são
  // "AL TAKHADAO" (H e A trocados). O Diego mandou valer o nome DELE — *"altera
  // o nome pro time dele q é a verdade"* — e deixar as DUAS aparecendo com a
  // logo. `chaveEscudo` perdoa caixa/acento/FC-EC-SC, mas NÃO letra trocada:
  // por isso cada grafia precisa da própria chave. NÃO APAGAR nenhuma das duas.
  'Al Takhadao FC': takahdaoEscudoRender,
  'Al Takhadao': takahdaoEscudoRender,
  'Al Takhadao EC': takahdaoEscudoRender,
  'Al Takhadao SC': takahdaoEscudoRender,
  'Al Takahdao FC': takahdaoEscudoRender,
  'Al Takahdao': takahdaoEscudoRender,
  'Al Takahdao EC': takahdaoEscudoRender,
  'Al Takahdao SC': takahdaoEscudoRender,
  // 🧦 JURUBEBA FC (luizguilhermeps) — Série B, no assento que era do bot
  // Ferroviário do Sul (02/09). O nome velho fica registrado: save antigo que já
  // tinha o Ferroviário não fica sem escudo.
  // 🐉 Corporação Capsule FC (contatovegetta14) — ex-Real Tabuleiro, Série B. As 4
  // formas do nome + o nome velho (save antigo não fica sem escudo).
  // ⚡ Stocco FC — as 4 formas do nome (o batismo reserva todas) + o nome velho
  'Stocco FC': stoccoEscudoRender,
  'Stocco': stoccoEscudoRender,
  'Stocco EC': stoccoEscudoRender,
  'Stocco SC': stoccoEscudoRender,
  'Semervilha': stoccoEscudoRender,
  // 🐂 Final Boss FC (gustavo99828) — Série C, no assento que era do bot Ponte
  // Branca (05/09). As 4 formas do nome (o batismo reserva todas) + o nome velho,
  // pra save antigo com Ponte Branca (ou Grelha SAF, o nome mais velho ainda,
  // que o newestTeamName resolve na corrente) não ficar sem escudo.
  // 🐟 Bagres 1993 (caiohcris) — Série A, no assento que era do White Thigs do
  // GuGu (06/09). ⚠️ SEM o nome velho: o GuGu não foi renomeado, só desceu pra
  // Série B — ele continua com o escudo DELE.
  'Bagres 1993': bagresEscudoRender,
  'Bagres 1993 FC': bagresEscudoRender,
  'Bagres 1993 EC': bagresEscudoRender,
  'Bagres 1993 SC': bagresEscudoRender,
  // 🪟 Vidraceiro FC (guiouriques) — Série A, no assento que era do Murriz FC
  // (05/09). ⚠️ SEM o nome velho aqui de propósito: o Murriz não foi renomeado,
  // só desceu pra Série B — ele continua com o escudo DELE.
  'Vidraceiro FC': vidraceiroEscudoRender,
  'Vidraceiro': vidraceiroEscudoRender,
  'Vidraceiro EC': vidraceiroEscudoRender,
  'Vidraceiro SC': vidraceiroEscudoRender,
  'Final Boss FC': finalBossEscudoRender,
  'Final Boss': finalBossEscudoRender,
  'Final Boss EC': finalBossEscudoRender,
  'Final Boss SC': finalBossEscudoRender,
  'Ponte Branca': finalBossEscudoRender,
  // 🌑 Nova Eclipse FC (jh9415474) — Série C, no assento que era do bot Zequinha
  // SAF (07/09). As 4 formas do nome + o nome velho, pra save antigo com Zequinha
  // SAF não ficar sem escudo.
  'Nova Eclipse FC': novaEclipseEscudoRender,
  'Nova Eclipse': novaEclipseEscudoRender,
  'Nova Eclipse EC': novaEclipseEscudoRender,
  'Nova Eclipse SC': novaEclipseEscudoRender,
  'Zequinha SAF': novaEclipseEscudoRender,
  // 🎮 Sistematizados FC (gaancaxd) — Série D, no assento que era do bot Coliseu
  // United (07/09). As 4 formas do nome + o nome velho.
  'Sistematizados FC': sistematizadosEscudoRender,
  'Sistematizados': sistematizadosEscudoRender,
  'Sistematizados EC': sistematizadosEscudoRender,
  'Sistematizados SC': sistematizadosEscudoRender,
  'Coliseu United': sistematizadosEscudoRender,
  // 🐓 Briga de Galo FC (pedrovianacarneiroq) — Série A, no assento que era do
  // Vasco da Grana (08/09), que DESCEU pra Série D. As 4 formas do nome.
  // ⚠️ SEM o nome velho aqui de propósito: o Vasco da Grana não foi renomeado, só
  // mudou de divisão — mapear faria os dois desenharem o mesmo escudo.
  'Briga de Galo FC': brigaDeGaloEscudoRender,
  'Briga de Galo': brigaDeGaloEscudoRender,
  'Briga de Galo EC': brigaDeGaloEscudoRender,
  'Briga de Galo SC': brigaDeGaloEscudoRender,
  // 😇🐷 São Marcos Antônio FC (marcomak03) — batismo de 13/09, Série A, no assento
  // que era do Marolados FC (que DESCEU pra Série B). As 4 formas do nome. ⚠️ SEM o
  // nome velho: o Marolados só mudou de divisão, continua desenhando o escudo dele.
  'São Marcos Antônio FC': saoMarcosAntonioEscudoRender,
  'São Marcos Antônio': saoMarcosAntonioEscudoRender,
  'São Marcos Antônio EC': saoMarcosAntonioEscudoRender,
  'São Marcos Antônio SC': saoMarcosAntonioEscudoRender,
  // 👑 Internacional de Madrid (matheusstefanello372) — batismo de 14/09, Série C, no
  // assento que era do bot Adão Esporte, que foi RENOMEADO (é o padrão da Série C).
  // As 4 formas do nome + o nome VELHO, pra save antigo não ficar sem escudo.
  'Internacional de Madrid': interMadridEscudoRender,
  'Internacional de Madrid FC': interMadridEscudoRender,
  'Internacional de Madrid EC': interMadridEscudoRender,
  'Internacional de Madrid SC': interMadridEscudoRender,
  'Adão Esporte': interMadridEscudoRender,
  // 🪩 Inter de Bailão (matheus223lms) — RENOMEAÇÃO de 14/09: era Alfacehh, que por sua
  // vez era o bot Athletico do Porto. As 4 formas do nome NOVO + as do nome VELHO, pra
  // save antigo (e quem ainda chama de Alfacehh) continuar vendo o escudo.
  // 👑🦁 Rei da Bola FC (caiobegnamii, 16/09) — chega na Série A. As 4 formas do nome
  // ficam presas ao mesmo escudo (regra dos 4 nomes reservados). ⚠️ SEM OLD_NAME: o
  // Sapekeiros FC não foi renomeado, só desceu pra Série B — mapear faria os dois
  // clubes desenharem o mesmo escudo.
  // 🥊 Raiva Cajuri FC (feliperamiro0501, 16/09) — chega na Série C. As 4 formas do nome
  // presas ao mesmo escudo. ⚠️ SEM OLD_NAME: entrou no lugar de um BOT (Serra Azul FR),
  // que não foi renomeado — simplesmente saiu da pirâmide.
  'Raiva Cajuri': raivaCajuriEscudoRender,
  'Raiva Cajuri FC': raivaCajuriEscudoRender,
  'Raiva Cajuri EC': raivaCajuriEscudoRender,
  'Raiva Cajuri SC': raivaCajuriEscudoRender,
  'Rei da Bola': reiDaBolaEscudoRender,
  'Rei da Bola FC': reiDaBolaEscudoRender,
  'Rei da Bola EC': reiDaBolaEscudoRender,
  'Rei da Bola SC': reiDaBolaEscudoRender,
  'Inter de Bailão': interBailaoEscudoRender,
  'Inter de Bailão FC': interBailaoEscudoRender,
  'Inter de Bailão EC': interBailaoEscudoRender,
  'Inter de Bailão SC': interBailaoEscudoRender,
  'Alfacehh': interBailaoEscudoRender,
  'Alfacehh FC': interBailaoEscudoRender,
  'Alfacehh EC': interBailaoEscudoRender,
  // 🔊 Bonança SSFC (duselecta) — Série C, no assento que era do bot Torta de Rã
  // (09/09). As formas do nome + o nome velho e o mais velho ainda (Fogaréu EC),
  // pra save antigo não ficar sem escudo. ⚠️ `chaveEscudo` corta FC/EC/SC do fim,
  // mas NÃO o "SSFC" — por isso as duas grafias entram na mão.
  'Bonança SSFC': bonancaEscudoRender,
  'Bonança': bonancaEscudoRender,
  'Bonança FC': bonancaEscudoRender,
  'Bonança EC': bonancaEscudoRender,
  'Bonanca SSFC': bonancaEscudoRender,
  'Torta de Rã': bonancaEscudoRender,
  'Fogaréu EC': bonancaEscudoRender,
  // 🎙️ Fala D10 (diegohdsf) — Série A, no assento que era do Skyy FC (09/09), que
  // DESCEU pra Série D. As 4 formas do nome. ⚠️ SEM nome velho: o Skyy só mudou
  // de divisão. ⚠️ NÃO registrar "FalaD10" (sem espaço): é o nome de OUTRA conta
  // (fala.od10) — mimo é do e-mail, não da palavra.
  'Fala D10': falaD10EscudoRender,
  'Fala D10 FC': falaD10EscudoRender,
  'Fala D10 EC': falaD10EscudoRender,
  'Fala D10 SC': falaD10EscudoRender,
  // 🙏 Só Deus Sabe FC (contateste577660006) — Série A, no assento que era do
  // Nightfull FC (09/09), que DESCEU pra Série B. As 4 formas do nome (a
  // `chaveEscudo` já ignora acento e caixa). ⚠️ SEM nome velho: o Nightfull só
  // mudou de divisão.
  'Só Deus Sabe FC': soDeusSabeEscudoRender,
  'Só Deus Sabe': soDeusSabeEscudoRender,
  'Só Deus Sabe EC': soDeusSabeEscudoRender,
  'Só Deus Sabe SC': soDeusSabeEscudoRender,
  // 🐟📉 Bagres de Wall Street FC (iago.cortellini) — Série A, no assento que era
  // do Manfré FC (09/09), que DESCEU pra Série B. As 4 formas do nome (a
  // `chaveEscudo` já ignora acento e caixa). ⚠️ SEM nome velho: o Manfré só mudou de
  // divisão — e ele tem corrente própria de nome velho (Livre-pool) que segue valendo.
  // ⚠️ NÃO confundir com o 'Bagres 1993' (caiohcris): são dois clubes diferentes,
  // por isso só o nome INTEIRO vale como chave.
  'Bagres de Wall Street FC': bagresWallStEscudoRender,
  'Bagres de Wall Street': bagresWallStEscudoRender,
  'Bagres de Wall Street EC': bagresWallStEscudoRender,
  'Bagres de Wall Street SC': bagresWallStEscudoRender,
  'Corporação Capsule FC': capsuleEscudoRender,
  'Corporação Capsule': capsuleEscudoRender,
  'Corporação Capsule EC': capsuleEscudoRender,
  'Corporação Capsule SC': capsuleEscudoRender,
  'Capsule FC': capsuleEscudoRender,
  'Capsule': capsuleEscudoRender,
  'Real Tabuleiro': capsuleEscudoRender,
  // 🧦 04/09 — O DONO RENOMEOU O CLUBE e perdeu o escudo. Regra do Diego na hora:
  // *"ele tem mesmo e-mail, então deveria ter escudo e mascote e manto em QUALQUER
  // time que ele fizer novo"*. A regra geral (mimos pelo E-MAIL) vem em seguida;
  // isto aqui é o destrave imediato dele, pelo nome novo.
  // `chaveEscudo` já ignora caixa, acento e FC/EC/SC — uma linha cobre
  // "MEIA NA CANELA DE DESPORTOS", "Meia na Canela de Desportos FC" etc.
  'Meia na Canela de Desportos': jurubebaEscudoRender,
  'Meia na Canela': jurubebaEscudoRender,
  'Jurubeba FC': jurubebaEscudoRender,
  'Jurubeba': jurubebaEscudoRender,
  'Jurubeba EC': jurubebaEscudoRender,
  'Jurubeba SC': jurubebaEscudoRender,
  'Ferroviário do Sul': jurubebaEscudoRender,
  // 🦇🟠⚫ Theuzudo FC (matheusfilipealves) — ex-Comercial do Norte, Série B. O nome
  // velho fica registrado: quem já tinha carreira com o Comercial não fica sem escudo.
  'Theuzudo FC': theuzudoEscudoRender,
  'Theuzudo': theuzudoEscudoRender,
  'Theuzudo EC': theuzudoEscudoRender,
  'Comercial do Norte': theuzudoEscudoRender,
  'Nata de SP': nataEscudoRender,
  'Nata de SP FC': nataEscudoRender,
  // 🦅🩵 Skyy FC (matheusncruz1) — ex-Fortuna SAF, Série D. O nome velho fica
  // registrado: quem já tinha carreira com o Fortuna não fica sem escudo.
  'Skyy FC': skyyEscudoRender,
  'Skyy': skyyEscudoRender,
  'Skyy FC SAF': skyyEscudoRender,
  // 🧢💙💛 Crias do Bigão (giovannecastro784) — ex-Ferroviária do Vale, Série B.
  // O nome velho fica registrado: quem já tinha carreira com a Ferroviária não
  // fica sem escudo.
  'Crias do Bigão': bigaoEscudoRender,
  'Crias do Bigao': bigaoEscudoRender,
  'Crias do Bigão FC': bigaoEscudoRender,
  // 🦆👑 Marreco FC (lucasigorbortoliniii) — BATISMO. Entram as 4 formas do nome
  // (a regra de 20/08) e o NOME VELHO, porque save antigo abre como Inter Estadual
  // e o `OLD_NAME` do data.ts vira o clube pra Marreco ao carregar.
  // 🐆👑 Pantera Negra FC (ericrabelo29) — BATISMO. As 4 formas do nome (regra
  // de 20/08) + o nome VELHO: save antigo abre como Miúdo EC e o `OLD_NAME` do
  // data.ts vira o clube pra Pantera Negra ao carregar.
  // 🔵⚫⚪ Grêmio FBPA (danieldias11) — BATISMO. As 4 formas do nome (regra 20/08).
  'Grêmio FBPA': gremioEscudoRender,
  'Gremio FBPA': gremioEscudoRender,
  'Grêmio FBPA FC': gremioEscudoRender,
  'Grêmio FBPA EC': gremioEscudoRender,
  'Pantera Negra FC': panteraEscudoRender,
  'Pantera Negra': panteraEscudoRender,
  'Pantera Negra EC': panteraEscudoRender,
  'Pantera Negra SC': panteraEscudoRender,
  'Miúdo EC': panteraEscudoRender,
  'Marreco FC': marrecoEscudoRender,
  'Marreco': marrecoEscudoRender,
  'Marreco EC': marrecoEscudoRender,
  'Marreco SC': marrecoEscudoRender,
  'Inter Estadual': marrecoEscudoRender,
  // 📍⚫🟡 Futpoint FC (gfpicolo13) — SÓCIO com clube próprio (reserva de nome):
  // não tira o lugar de ninguém na pirâmide, o escudo aparece quando o dono usa
  // o nome dele. Só as variações do nome — nenhum clube de CPU entra aqui.
  'Futpoint FC': futpointEscudoRender,
  'Futpoint': futpointEscudoRender,
  'FutPoint FC': futpointEscudoRender,
  'Fut Point FC': futpointEscudoRender,
  // 🎮🐶 Eros FC + variações reservadas (todas puxam o MESMO escudo)
  'Eros FC': erosEscudoRender,
  'Eros Reis FC': erosEscudoRender,
  'Eros Reis': erosEscudoRender,
  // 🛡️🐈 Barcenite FC (ricardopessoafreire) — ARTE NOVA em 16/09, mandada pelo dono.
  // O brasão azul e amarelo, com o BFC dourado, as listras e a bola.
  // As 4 formas do nome ficam presas ao mesmo escudo (regra dos 4 nomes reservados),
  // e o nome VELHO (Milanesa FC) resolve sozinho via newestTeamName.
  // 🧹 O escudo ANTIGO era SVG à mão aqui dentro (era pré-regra de peso); saiu de
  // vez e virou webp fora do bundle.
  'Barcenite': barceniteEscudoRender,
  'Barcenite FC': barceniteEscudoRender,
  'Barcenite EC': barceniteEscudoRender,
  'Barcenite SC': barceniteEscudoRender,
  // 🦁⚡ Remoçada (luiz.maia.luiz) — ARTE DO DONO, mandada pelo Diego em 18/09.
  // Brasão redondo azul-marinho do Leão do Remo de elmo alado, com as bandeiras do
  // Pará e do Brasil e a faixa "IMPONDO RESPEITO NO NORTE DO BRASIL".
  // 291x360 no arquivo, então a largura sai da PROPORÇÃO REAL (nunca width={size}).
  // 🧹 O escudo ANTIGO era SVG à mão aqui dentro (era pré-regra de peso); saiu de
  // vez e virou webp fora do bundle.
  'Remoçada': remocadaEscudoRender,
  'Remoçada FC': remocadaEscudoRender,
  'Remoçada EC': remocadaEscudoRender,
  'Remoçada SC': remocadaEscudoRender,
  // 🛡️🌱 Marolados FC (paisagensetrilha) — ARTE NOVA em 16/09, mandada pelo dono.
  // O brasão de coqueiros e onda, com o "MAROLADOS FC" em letra de pincel, a
  // faixa rasta e a bola. As 4 formas do nome ficam presas ao mesmo escudo;
  // ⚠️ 02/10: o nome velho "Real Madruga" deixou de apontar pro Marolados — virou
  // batismo de OUTRO dono (luck.45). O Marolados segue pelo nome atual e pelo e-mail.
  // 🧹 O escudo ANTIGO era SVG à mão aqui dentro, com versão MINI pra tabela (era
  // pré-regra de peso); saiu de vez e virou webp fora do bundle.
  'Marolados': maroladosEscudoRender,
  'Marolados FC': maroladosEscudoRender,
  'Marolados EC': maroladosEscudoRender,
  'Marolados SC': maroladosEscudoRender,
  // 🛡️ Deportivo Montreal (batismo do nevesgabriel95 — Lenda + fundador, aprovado 11/08):
  // recriação do escudo verde (estrela-bússola + faixas DEPORTIVO/MONTREAL + 2026 + bola),
  // ex-Titan Capital (Série A). SVG estilo da casa, com versão MINI pra tabela.
  'Deportivo Montreal': (size: number) => {
    const mini = size < 40
    const w = Math.round(size * 200 / 240)
    return (
      <svg width={w} height={size} viewBox="0 0 200 240" aria-label="Deportivo Montreal" role="img" style={{ flex: 'none', display: 'block' }}>
        <defs><clipPath id="dmS"><path d="M100 20 L174 38 C178 92 176 140 166 168 C154 200 130 222 100 232 C70 222 46 200 34 168 C24 140 22 92 26 38 Z" /></clipPath></defs>
        {mini ? (
          <><path d="M100 20 L174 38 C178 92 176 140 166 168 C154 200 130 222 100 232 C70 222 46 200 34 168 C24 140 22 92 26 38 Z" fill="#0C0C0C"/><g transform="translate(100 126) scale(0.955) translate(-100 -126)"><path d="M100 20 L174 38 C178 92 176 140 166 168 C154 200 130 222 100 232 C70 222 46 200 34 168 C24 140 22 92 26 38 Z" fill="#ffffff"/></g><g transform="translate(100 126) scale(0.90) translate(-100 -126)"><path d="M100 20 L174 38 C178 92 176 140 166 168 C154 200 130 222 100 232 C70 222 46 200 34 168 C24 140 22 92 26 38 Z" fill="#1BA34C"/></g><g clipPath="url(#dmS)"><path d="M100.0 32.0 L110.7 98.1 L165.1 58.9 L125.9 113.3 L192.0 124.0 L125.9 134.7 L165.1 189.1 L110.7 149.9 L100.0 216.0 L89.3 149.9 L34.9 189.1 L74.1 134.7 L8.0 124.0 L74.1 113.3 L34.9 58.9 L89.3 98.1 Z" fill="#ffffff" stroke="#0C0C0C" strokeWidth="2.5" strokeLinejoin="round" opacity=".97"/></g><g transform="translate(100 126) scale(0.90) translate(-100 -126)"><path d="M100 20 L174 38 C178 92 176 140 166 168 C154 200 130 222 100 232 C70 222 46 200 34 168 C24 140 22 92 26 38 Z" fill="none" stroke="#0C0C0C" strokeWidth="3"/></g><circle cx="100" cy="190" r="26" fill="#ffffff" stroke="#0C0C0C" strokeWidth="3"/><path d="M100.0 181.2 L108.4 187.3 L105.2 197.2 L94.8 197.2 L91.6 187.3 Z" fill="#0C0C0C"/><path d="M100.0 181.2 L100.0 166.1" stroke="#0C0C0C" strokeWidth="2.4"/><circle cx="113.1" cy="171.9" r="4.2" fill="#0C0C0C"/><path d="M108.4 187.3 L122.7 182.6" stroke="#0C0C0C" strokeWidth="2.4"/><circle cx="121.3" cy="196.9" r="4.2" fill="#0C0C0C"/><path d="M105.2 197.2 L114.1 209.4" stroke="#0C0C0C" strokeWidth="2.4"/><circle cx="100.0" cy="212.4" r="4.2" fill="#0C0C0C"/><path d="M94.8 197.2 L85.9 209.4" stroke="#0C0C0C" strokeWidth="2.4"/><circle cx="78.7" cy="196.9" r="4.2" fill="#0C0C0C"/><path d="M91.6 187.3 L77.3 182.6" stroke="#0C0C0C" strokeWidth="2.4"/><circle cx="86.9" cy="171.9" r="4.2" fill="#0C0C0C"/><circle cx="100" cy="190" r="26" fill="none" stroke="#0C0C0C" strokeWidth="3"/></>
        ) : (
          <><path d="M100 20 L174 38 C178 92 176 140 166 168 C154 200 130 222 100 232 C70 222 46 200 34 168 C24 140 22 92 26 38 Z" fill="#0C0C0C"/><g transform="translate(100 126) scale(0.955) translate(-100 -126)"><path d="M100 20 L174 38 C178 92 176 140 166 168 C154 200 130 222 100 232 C70 222 46 200 34 168 C24 140 22 92 26 38 Z" fill="#ffffff"/></g><g transform="translate(100 126) scale(0.90) translate(-100 -126)"><path d="M100 20 L174 38 C178 92 176 140 166 168 C154 200 130 222 100 232 C70 222 46 200 34 168 C24 140 22 92 26 38 Z" fill="#1BA34C"/></g><g clipPath="url(#dmS)"><path d="M100.0 32.0 L110.7 98.1 L165.1 58.9 L125.9 113.3 L192.0 124.0 L125.9 134.7 L165.1 189.1 L110.7 149.9 L100.0 216.0 L89.3 149.9 L34.9 189.1 L74.1 134.7 L8.0 124.0 L74.1 113.3 L34.9 58.9 L89.3 98.1 Z" fill="#ffffff" stroke="#0C0C0C" strokeWidth="2.5" strokeLinejoin="round" opacity=".97"/></g><g transform="translate(100 126) scale(0.90) translate(-100 -126)"><path d="M100 20 L174 38 C178 92 176 140 166 168 C154 200 130 222 100 232 C70 222 46 200 34 168 C24 140 22 92 26 38 Z" fill="none" stroke="#0C0C0C" strokeWidth="3"/></g><text x="100" y="49" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" fontWeight="700" fontSize="23" letterSpacing="4" paintOrder="stroke" stroke="#ffffff" strokeWidth="5" strokeLinejoin="round" fill="#0C0C0C">2026</text><circle cx="100" cy="196" r="22" fill="#ffffff" stroke="#0C0C0C" strokeWidth="3"/><path d="M100.0 188.5 L107.1 193.7 L104.4 202.1 L95.6 202.1 L92.9 193.7 Z" fill="#0C0C0C"/><path d="M100.0 188.5 L100.0 175.8" stroke="#0C0C0C" strokeWidth="2.4"/><circle cx="111.1" cy="180.7" r="3.5" fill="#0C0C0C"/><path d="M107.1 193.7 L119.2 189.7" stroke="#0C0C0C" strokeWidth="2.4"/><circle cx="118.0" cy="201.8" r="3.5" fill="#0C0C0C"/><path d="M104.4 202.1 L111.9 212.4" stroke="#0C0C0C" strokeWidth="2.4"/><circle cx="100.0" cy="214.9" r="3.5" fill="#0C0C0C"/><path d="M95.6 202.1 L88.1 212.4" stroke="#0C0C0C" strokeWidth="2.4"/><circle cx="82.0" cy="201.8" r="3.5" fill="#0C0C0C"/><path d="M92.9 193.7 L80.8 189.7" stroke="#0C0C0C" strokeWidth="2.4"/><circle cx="88.9" cy="180.7" r="3.5" fill="#0C0C0C"/><circle cx="100" cy="196" r="22" fill="none" stroke="#0C0C0C" strokeWidth="3"/><g transform="rotate(-8 100 96)"><path d="M14 82 Q100 74 186 82 L182 110 Q100 102 18 110 Z" fill="#ffffff" stroke="#0C0C0C" strokeWidth="4" strokeLinejoin="round"/><path d="M14 82 l-8 8 l10 8 Z M186 82 l8 8 l-10 8 Z" fill="#ffffff" stroke="#0C0C0C" strokeWidth="3.5" strokeLinejoin="round"/><text x="100" y="102" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" fontWeight="700" fontSize="21" letterSpacing="2" fill="#0C0C0C">DEPORTIVO</text></g><g transform="rotate(6 100 140)"><path d="M14 126 Q100 118 186 126 L182 154 Q100 146 18 154 Z" fill="#ffffff" stroke="#0C0C0C" strokeWidth="4" strokeLinejoin="round"/><path d="M14 126 l-8 8 l10 8 Z M186 126 l8 8 l-10 8 Z" fill="#ffffff" stroke="#0C0C0C" strokeWidth="3.5" strokeLinejoin="round"/><text x="100" y="146" textAnchor="middle" fontFamily="Georgia, 'Times New Roman', serif" fontWeight="700" fontSize="21" letterSpacing="2" fill="#0C0C0C">MONTREAL</text></g></>
        )}
      </svg>
    )
  },
  // 🦍🦂 Scorporila FC (lucassrribeiroo2023) — ARTE NOVA em 16/09, mandada pelo dono.
  // O brasão alvinegro com o gorila-escorpião: cauda dourada segmentada por cima,
  // as pinças abraçando o escudo e o "SCORPORILA" em letra de raio.
  // As 4 formas do nome ficam presas ao mesmo escudo (regra dos 4 nomes reservados);
  // o nome velho (Realeza FC) resolve sozinho via newestTeamName.
  // 🧹 O escudo ANTIGO era SVG à mão aqui dentro, com versão MINI pra tabela (era
  // pré-regra de peso); saiu de vez e virou webp fora do bundle — o `objectFit:
  // contain` já dá conta do tamanho da tabela.
  'Scorporila': scorporilaEscudoRender,
  'Scorporila FC': scorporilaEscudoRender,
  'Scorporila EC': scorporilaEscudoRender,
  'Scorporila SC': scorporilaEscudoRender,
  // 🐴 Fridão FC (felipe.ofrida) — BATISMO de 16/09, com arte própria do dono.
  // As 4 formas do nome ficam presas ao mesmo escudo (regra dos 4 nomes
  // reservados: puro, FC, EC e SC — a caixa já está coberta porque a chave
  // ignora maiúscula/minúscula).
  'Fridão': fridaoEscudoRender,
  'Fridão FC': fridaoEscudoRender,
  'Fridão EC': fridaoEscudoRender,
  'Fridão SC': fridaoEscudoRender,
  // 🔤 e as formas SEM O TIL, porque é assim que o dono digita o nome na sala
  // ("fridao fc" no room_players e no esc_results). Sem isto o escudo não
  // aparece pra ele nas partidas que ele já joga hoje.
  'Fridao': fridaoEscudoRender,
  'Fridao FC': fridaoEscudoRender,
  'Fridao EC': fridaoEscudoRender,
  'Fridao SC': fridaoEscudoRender,
  // ⚓🐷 Marinheiros AS (feehcamp11) — ARTE NOVA em 16/09, mandada pelo dono.
  // O brasão redondo de corda e âncora, com o porco marujo de cachimbo e o 2026.
  // ⭐ É 1ª ASSINATURA (personalização de conta), NÃO é batismo: o clube não tira
  // o lugar de ninguém na pirâmide. Por isso o post dele sai com --socio.
  // 🧹 O escudo ANTIGO era SVG à mão aqui dentro; saiu e virou webp fora do bundle.
  'Marinheiros': marinheirosEscudoRender,
  'Marinheiros AS': marinheirosEscudoRender,
  'Marinheiros AS FC': marinheirosEscudoRender,
  'Marinheiros AS EC': marinheirosEscudoRender,
  // ⚔️ Murriz FC (msb102010) — ARTE NOVA em 16/09, mandada pelo dono. As 4 formas
  // do nome ficam presas ao mesmo escudo (regra dos 4 nomes reservados). O escudo
  // ANTIGO era SVG à mão aqui dentro (era pré-regra de peso); saiu de vez e virou
  // webp fora do bundle, como manda o CLAUDE.md.
  'Murriz': murrizEscudoRender,
  'Murriz FC': murrizEscudoRender,
  'Murriz EC': murrizEscudoRender,
  'Murriz SC': murrizEscudoRender,
  // 🦁 Leão da Estradinha (jorgericardo777) — ex-Império Samambaia. REBATISMO
  // 23/08: o dono trocou o clube pro apelido do time do coração dele, o Rio
  // Branco-PR ("Leão da Estradinha", 1913). O escudo antigo era SVG à mão no
  // bundle (era pré-regra); saiu de vez — agora é webp fora do bundle, como
  // manda o CLAUDE.md. O nome velho continua apontando pra cá: carreira antiga
  // vê a cara nova sem perder nada.
  'Leão da Estradinha': leaoEstradinhaRender,
  'Leão da Estradinha FC': leaoEstradinhaRender,
  'Leão da Estradinha EC': leaoEstradinhaRender,
  'Leao da Estradinha': leaoEstradinhaRender,
  'Império Samambaia': leaoEstradinhaRender,
  // 🟢 Xurupitas FC (denilson.stifler10/Denis — coração PALMEIRAS). 09/09: o dono
  // mandou arte própria (escudo + mascote + camisa) e ela SUBSTITUIU o porco em SVG
  // desenhado à mão de 10/08. As 4 formas do nome; a corrente de nomes velhos
  // (Tokyo City Esperion ← FC Galáticos) segue no OLD_NAME do data.ts.
  // ⚽🏴‍☠️ Vasco SAF (brunnodeluca90) — BATISMO. As 4 formas do nome (regra 20/08) + o
  // nome VELHO (Vasco da Grana), que é RENOMEAÇÃO de verdade: o clube virou este.
  'Vasco SAF': vascoSafEscudoRender,
  'Vasco SAF FC': vascoSafEscudoRender,
  'Vasco SAF EC': vascoSafEscudoRender,
  'Vasco SAF SC': vascoSafEscudoRender,
  'Vasco da Grana': vascoSafEscudoRender,
  // ⭐🐺 Cruzeiro de Berretinho (weslleygomes749) — BATISMO. As 4 formas do nome (regra
  // 20/08) + as 4 com "DO", que é como ELE escrevia o nome no jogo antes do batismo.
  // + o nome VELHO do assento (Metrópole FC), como manda a regra: save antigo mostra o escudo novo.
  'Cruzeiro de Berretinho': cruzeiroBerretinhoEscudoRender,
  'Cruzeiro de Berretinho FC': cruzeiroBerretinhoEscudoRender,
  'Cruzeiro de Berretinho EC': cruzeiroBerretinhoEscudoRender,
  'Cruzeiro de Berretinho SC': cruzeiroBerretinhoEscudoRender,
  'Cruzeiro do Berretinho': cruzeiroBerretinhoEscudoRender,
  'Cruzeiro do Berretinho FC': cruzeiroBerretinhoEscudoRender,
  'Cruzeiro do Berretinho EC': cruzeiroBerretinhoEscudoRender,
  'Cruzeiro do Berretinho SC': cruzeiroBerretinhoEscudoRender,
  'Metrópole FC': cruzeiroBerretinhoEscudoRender,
  // 🐓 El Mineiro (bastosmbc) — BATISMO. As 4 formas do nome (regra 20/08) + o nome VELHO
  // do assento (Brodeiragem): save antigo mostra o escudo novo.
  'El Mineiro': elMineiroEscudoRender,
  'El Mineiro FC': elMineiroEscudoRender,
  'El Mineiro EC': elMineiroEscudoRender,
  'El Mineiro SC': elMineiroEscudoRender,
  'Brodeiragem': elMineiroEscudoRender,
  // 😈🔴⚫ Vieira FC (felipe.vrod10) — BATISMO. As 4 formas do nome (regra 20/08) + o nome VELHO do
  // assento (Prestígio FC só existia na pirâmide, então save antigo passa a desenhar o clube novo).
  'Vieira FC': vieiraEscudoRender,
  'Vieira': vieiraEscudoRender,
  'Vieira EC': vieiraEscudoRender,
  'Vieira SC': vieiraEscudoRender,
  'Prestígio FC': vieiraEscudoRender,
  // 👑🧊 K9 FC (kelvinoliveiraandradeenunes) — BATISMO. As 4 formas do nome (regra 20/08) + o nome VELHO do
  // assento (Meia-Boca FC só existia como bot da Várzea, então save antigo passa a desenhar o clube novo).
  'K9 FC': k9EscudoRender,
  'K9': k9EscudoRender,
  'K9 EC': k9EscudoRender,
  'K9 SC': k9EscudoRender,
  'Meia-Boca FC': k9EscudoRender,
  // 🐓👑 Le Prince FC (henriquejunger07) — BATISMO. As 4 formas do nome (regra 20/08) + o nome VELHO do
  // assento (Perna de Pau City só existia como bot da Várzea, então save antigo passa a desenhar o clube novo).
  'Le Prince FC': leprinceEscudoRender,
  'Le Prince': leprinceEscudoRender,
  'Le Prince EC': leprinceEscudoRender,
  'Le Prince SC': leprinceEscudoRender,
  'Perna de Pau City': leprinceEscudoRender,
  // 🟢⚪ ComVerissimo FC (cesar.verissimo27) — BATISMO. As 4 formas do nome (regra 20/08) + o nome VELHO do
  // assento (Soberano Nacional só existia como bot da Série D, então save antigo passa a desenhar o clube novo).
  'ComVerissimo FC': comverissimoEscudoRender,
  'ComVerissimo': comverissimoEscudoRender,
  'ComVerissimo EC': comverissimoEscudoRender,
  'ComVerissimo SC': comverissimoEscudoRender,
  'Soberano Nacional': comverissimoEscudoRender,
  // 🤠🔵 Cuiudos FC (matheussoaresg2018) — BATISMO. As 4 formas do nome (regra 20/08). Sem nome velho: o Papão continua
  // existindo (foi pra C).
  'Cuiudos FC': cuiudosEscudoRender,
  'Cuiudos': cuiudosEscudoRender,
  'Cuiudos EC': cuiudosEscudoRender,
  'Cuiudos SC': cuiudosEscudoRender,
  // 😈🔴⚫ Wen Milan B (vittor@tidex) — BATISMO. As 4 formas do nome (regra 20/08). Sem nome velho: o Al Takhadao continua
  // existindo (foi pra C).
  'Wen Milan B': wenMilanEscudoRender,
  'Wen Milan B FC': wenMilanEscudoRender,
  'Wen Milan B EC': wenMilanEscudoRender,
  'Wen Milan B SC': wenMilanEscudoRender,
  // 🦁🔵 Chelsão da Massa FC (ccaonta) — BATISMO. As 4 formas do nome (regra 20/08) + os nomes VELHOS do assento
  // (CRBebê e Peteca FR só existiam como bot da Série C).
  'Chelsão da Massa FC': chelsaoEscudoRender,
  'Chelsão da Massa': chelsaoEscudoRender,
  'Chelsão da Massa EC': chelsaoEscudoRender,
  'Chelsão da Massa SC': chelsaoEscudoRender,
  'CRBebê': chelsaoEscudoRender,
  'Peteca FR': chelsaoEscudoRender,
  // 🧤💛 Lulubaba FC (lucasfonseca363) — BATISMO. As 4 formas do nome (regra 20/08) + o nome do bot que cedeu o assento.
  'Piranhão FC': piranhaoEscudoRender, // 🐟🏛️ Piranhão FC (bruno.cunha2007) — BATISMO FUNDADOR. As formas do nome (com e sem til) + o bot que cedeu o assento.
  'Piranhão': piranhaoEscudoRender,
  'Piranhão EC': piranhaoEscudoRender,
  'Piranhão SC': piranhaoEscudoRender,
  'Piranhao FC': piranhaoEscudoRender,
  'Piranhao': piranhaoEscudoRender,
  'Continental Real': piranhaoEscudoRender,
  'Double Duo FC': doubleduoEscudoRender, // 👑💜 Double Duo FC (doublecontatocomercial) — BATISMO FUNDADOR. As 4 formas do nome.
  'Double Duo': doubleduoEscudoRender,
  'Double Duo EC': doubleduoEscudoRender,
  'Double Duo SC': doubleduoEscudoRender,
  'Calabresos FC': calabresosEscudoRender, // 👑🌭 Calabresos FC (silviovicente87) — BATISMO. As 4 formas do nome.
  'Calabresos': calabresosEscudoRender,
  'Calabresos EC': calabresosEscudoRender,
  'Calabresos SC': calabresosEscudoRender,
  'Goti FC': gotiEscudoRender, // 👑😴 Goti FC (klebim877) — BATISMO. As 4 formas do nome.
  'Goti': gotiEscudoRender,
  'Goti EC': gotiEscudoRender,
  'Goti SC': gotiEscudoRender,
  'Monarca Tricolor': monarcaEscudoRender, // 👑⚪🔴⚫ Monarca Tricolor (danieltorresreus) — BATISMO FUNDADOR. As 4 formas do nome + o bot que cedeu o assento.
  'Monarca Tricolor FC': monarcaEscudoRender,
  'Monarca Tricolor EC': monarcaEscudoRender,
  'Monarca Tricolor SC': monarcaEscudoRender,
  'Excelsior SAF': monarcaEscudoRender,
  'Paizão FC': paizaoEscudoRender, // 👑🎩 Paizão FC (enzocromero9) — BATISMO FUNDADOR. As formas do nome (com e sem til) + o bot que cedeu o assento.
  'Paizão': paizaoEscudoRender,
  'Paizão EC': paizaoEscudoRender,
  'Paizão SC': paizaoEscudoRender,
  'Paizao FC': paizaoEscudoRender,
  'Paizao': paizaoEscudoRender,
  'Monarca EC': paizaoEscudoRender,
  'Lulubaba FC': lulubabaEscudoRender,
  'Lulubaba': lulubabaEscudoRender,
  'Lulubaba EC': lulubabaEscudoRender,
  'Lulubaba SC': lulubabaEscudoRender,
  'Fênix Dourada': lulubabaEscudoRender,
  // 👑🔴⚫ Príncipe Rubro Negro (pedroglima50) — BATISMO. As 4 formas do nome (regra 20/08) + o nome do bot que cedeu o assento.
  'Príncipe Rubro Negro': principeEscudoRender,
  'Príncipe Rubro Negro FC': principeEscudoRender,
  'Príncipe Rubro Negro EC': principeEscudoRender,
  'Príncipe Rubro Negro SC': principeEscudoRender,
  'Aurora Suprema': principeEscudoRender,
  // 🐆💜 Milan Recifense (danicorreafilho) — BATISMO. As 4 formas do nome (regra 20/08) + o nome do bot que cedeu o assento.
  'Milan Recifense': milanRecifenseEscudoRender,
  'Milan Recifense FC': milanRecifenseEscudoRender,
  'Milan Recifense EC': milanRecifenseEscudoRender,
  'Milan Recifense SC': milanRecifenseEscudoRender,
  'Dragão Imperial': milanRecifenseEscudoRender,
  // 🐶💚 dSouza FC (alexandre12cdm) — BATISMO FUNDADOR. As 4 formas do nome (regra 20/08). O Kombi United (bot que cedeu o
  // assento) continua no jogo rápido, por isso o nome velho NÃO desenha o escudo novo.
  'dSouza FC': dsouzaEscudoRender,
  'dSouza': dsouzaEscudoRender,
  'dSouza EC': dsouzaEscudoRender,
  'dSouza SC': dsouzaEscudoRender,
  // 🐐👑 Cabritiiin F.C (lucassaboia14) — BATISMO FUNDADOR. As 4 formas do nome (regra 20/08). O Unidos da Resenha (bot que
  // cedeu o assento) continua no jogo rápido, por isso o nome velho NÃO desenha o escudo novo.
  // 🎮👑 Reffatti FC (leoreffattig) — BATISMO. As 4 formas do nome (regra 20/08). O Atlético Pelada (bot que cedeu o assento)
  // continua no jogo rápido, por isso o nome velho NÃO desenha o escudo novo.
  'Reffatti FC': reffattiEscudoRender,
  'Reffatti': reffattiEscudoRender,
  'Reffattifc': reffattiEscudoRender,
  'Reffatti EC': reffattiEscudoRender,
  'Reffatti SC': reffattiEscudoRender,
  // 🧔⚽ História dos Gigantes (will.a.n) — BATISMO. As 4 formas do nome (regra 20/08). O Real Domingueira continua no jogo rápido.
  'História dos Gigantes': hgigantesEscudoRender,
  'História dos Gigantes FC': hgigantesEscudoRender,
  'História dos Gigantes EC': hgigantesEscudoRender,
  'História dos Gigantes SC': hgigantesEscudoRender,
  // 👑⚫ Ceará SP Club (lucasnicodemosqq) — BATISMO. As formas do nome (regra 20/08), com e sem acento. O Barcelona da Vila continua no jogo rápido.
  'Ceará SP Club': cearaspEscudoRender,
  'Ceara SP Club': cearaspEscudoRender,
  'Ceará SP Club FC': cearaspEscudoRender,
  'Ceará SP Club EC': cearaspEscudoRender,
  'Ceará SP Club SC': cearaspEscudoRender,
  // 👑🦡 Império FC (leodicasttro) — BATISMO. As formas do nome (regra 20/08), com e sem acento. O Juventude do Churrasco continua no jogo rápido.
  'Império FC': imperioEscudoRender,
  'Imperio FC': imperioEscudoRender,
  'Império F.C': imperioEscudoRender,
  'Império F.C.': imperioEscudoRender,
  'Império EC': imperioEscudoRender,
  'Império SC': imperioEscudoRender,
  // ⚫⚓ Tunaldo FC (faertes9) — BATISMO. As formas do nome (regra 20/08). O Espeto Corrido FC continua no jogo rápido.
  'Tunaldo FC': tunaldoEscudoRender,
  'Tunaldo': tunaldoEscudoRender,
  'Tunaldo F.C': tunaldoEscudoRender,
  'Tunaldo F.C.': tunaldoEscudoRender,
  'Tunaldo EC': tunaldoEscudoRender,
  'Tunaldo SC': tunaldoEscudoRender,
  // 🐸👑 Pirituba SF (pedrosilveira0810) — BATISMO FUNDADOR. As formas do nome (regra 20/08). O Doze Contra Onze continua no jogo rápido.
  'Pirituba SF': piritubaEscudoRender,
  // 🐷💚 Vila Yolanda FC (vf291204) — BATISMO FUNDADOR. As formas do nome (regra 20/08). O Boleiros da Brisa continua no jogo rápido.
  // 🎩🐇 Daddy & Alice in Borderland (mickael.mearepresentacoes) — FUNDADOR nº33. As formas do nome (regra 20/08) + o nome curto.
  'Daddy & Alice in Borderland': daddyaliceEscudoRender,
  'Daddy & Alice': daddyaliceEscudoRender,
  'Daddy & Alice FC': daddyaliceEscudoRender,
  'Daddy & Alice EC': daddyaliceEscudoRender,
  'Daddy & Alice in Borderland FC': daddyaliceEscudoRender,
  'Daddy & Alice in Borderland EC': daddyaliceEscudoRender,
  // 👑🍷 Femininos FC (matheusferrettia) — BATISMO FUNDADOR. As formas do nome (regra 20/08). O Society do Zé continua no jogo rápido.
  // 🦅💚 Sporting Alagoas (marcelinho77augusto77) — BATISMO. As formas do nome (regra 20/08) + o SCA e o nome antigo da conta.
  'Sporting Alagoas': sportingAlagoasEscudoRender,
  'Sporting Alagoas FC': sportingAlagoasEscudoRender,
  'Sporting Alagoas EC': sportingAlagoasEscudoRender,
  'Sporting Alagoas SC': sportingAlagoasEscudoRender,
  'SCA': sportingAlagoasEscudoRender,
  'Real Torres EC': sportingAlagoasEscudoRender,
  'Femininos FC': femininosEscudoRender,
  'Femininos': femininosEscudoRender,
  'Femininos EC': femininosEscudoRender,
  'Femininos SC': femininosEscudoRender,
  'Vila Yolanda FC': vilayolandaEscudoRender,
  'Vila Yolanda': vilayolandaEscudoRender,
  'Vila Yolanda EC': vilayolandaEscudoRender,
  'Palmeiras Vila Yolanda': vilayolandaEscudoRender,
  'Palmeiras Vila Yolanda FC': vilayolandaEscudoRender,
  // 🎸👑 Sport Clube Betasso (caiomooca2013) — BATISMO FUNDADOR. As formas do nome (regra 20/08). O Falta Técnica FC continua no jogo rápido.
  'Sport Clube Betasso': betassoEscudoRender,
  'Betasso': betassoEscudoRender,
  'Betasso FC': betassoEscudoRender,
  'Betasso EC': betassoEscudoRender,
  'Betasso SC': betassoEscudoRender,
  'Betasso Sport Clube': betassoEscudoRender,
  'SC Betasso': betassoEscudoRender,
  'Pirituba': piritubaEscudoRender,
  'Pirituba Sex Football': piritubaEscudoRender,
  'Pirituba FC': piritubaEscudoRender,
  'Pirituba EC': piritubaEscudoRender,
  'Pirituba S.F': piritubaEscudoRender,
  // 🐆👑 Eight8 FC (hugopereirabrito, ex-Lavras FC) — BATISMO. As 4 formas do nome (regra 20/08). (25/11: renomeado de Lavras FC → Eight8 FC a pedido do Diego; o nome Lavras FC ficou LIVRE pra qualquer um).
  // O nome velho NÃO desenha mais o escudo: quem criar um "Lavras FC" agora é outra pessoa. O Galáticos do Bairro também não.
  'Eight8 FC': lavrasEscudoRender,
  'Eight8': lavrasEscudoRender,
  'Eight8 EC': lavrasEscudoRender,
  'Eight8 SC': lavrasEscudoRender,
  // 🐆👑 Lavras FC (lavrasfc.pro, 26/11) — BATISMO por EXCEÇÃO do Diego: mesma arte do Eight8 FC. As 4 formas do nome.
  'Lavras FC': lavrasEscudoRender,
  'Lavras': lavrasEscudoRender,
  'Lavras EC': lavrasEscudoRender,
  'Lavras SC': lavrasEscudoRender,
  // 🦁🇧🇷 Leões da Tuf EC (sergioricardocf16) — BATISMO. As 4 formas do nome (regra 20/08).
  'Leões da Tuf EC': leoestufEscudoRender,
  'Leões da Tuf': leoestufEscudoRender,
  'Leões da Tuf FC': leoestufEscudoRender,
  'Leões da Tuf SC': leoestufEscudoRender,
  // 🧤👑 Duarte FC (luizfelipeduarte212) — BATISMO FUNDADOR. As 4 formas do nome (regra 20/08). O Ressaca United (bot que cedeu o
  // assento) continua no jogo rápido, por isso o nome velho NÃO desenha o escudo novo.
  // 👁️👑 Obelisko FC (felipefazzio) — BATISMO FUNDADOR. As 4 formas do nome (regra 20/08). O Trave Torta EC (bot que cedeu o
  // assento) continua no jogo rápido, por isso o nome velho NÃO desenha o escudo novo.
  // 🦊👑 Cabuloso JP (rafaelazevedo455) — BATISMO FUNDADOR. As formas do nome (regra 20/08). O Descampado EC continua no jogo rápido.
  'Cabuloso JP': cabulosoEscudoRender,
  'Cabulosojp': cabulosoEscudoRender,
  'Cabuloso JP FC': cabulosoEscudoRender,
  'Cabuloso JP EC': cabulosoEscudoRender,
  'Cabuloso JP SC': cabulosoEscudoRender,
  'Obelisko FC': obeliskoEscudoRender,
  'Obelisko': obeliskoEscudoRender,
  'Obelisko EC': obeliskoEscudoRender,
  'Obelisko SC': obeliskoEscudoRender,
  'Duarte FC': duarteEscudoRender,
  'Duarte': duarteEscudoRender,
  'Duarte EC': duarteEscudoRender,
  'Duarte SC': duarteEscudoRender,
  'Cabritiiin F.C': cabritiiinEscudoRender,
  'Cabritiiin FC': cabritiiinEscudoRender,
  'Cabritiiin': cabritiiinEscudoRender,
  'Cabritiiin EC': cabritiiinEscudoRender,
  'Cabritiiin SC': cabritiiinEscudoRender,
  // ⭐🦁 Vila Esporte Clube (oluisantonio.contato) — BATISMO. As 4 formas do nome (regra 20/08) + o nome do bot que cedeu o assento.
  'Vila Esporte Clube': vilaEscudoRender,
  'Vila Esporte Clube FC': vilaEscudoRender,
  'Vila Esporte Clube EC': vilaEscudoRender,
  'Vila Esporte Clube SC': vilaEscudoRender,
  'Imperador SAF': vilaEscudoRender,
  // 🐐👑 Neymar FC (sheeryarie772) — BATISMO. As 4 formas do nome (regra 20/08) + o nome do bot que cedeu o assento.
  'Neymar_FC': neymarfcEscudoRender, // o nome que ele usa (com underline — chaveEscudo não corta o _FC)
  'Neymar FC': neymarfcEscudoRender,
  'Neymar': neymarfcEscudoRender,
  'Neymar EC': neymarfcEscudoRender,
  'Neymar SC': neymarfcEscudoRender,
  'Galáxia EC': neymarfcEscudoRender,
  // 🐰⚪ Labubu FC (caelborba) — BATISMO. As 4 formas do nome (regra 20/08). Sem nome velho: o Só Deus Sabe continua
  // existindo (foi pra C).
  'Labubu FC': labubuEscudoRender,
  'Labubu': labubuEscudoRender,
  'Labubu EC': labubuEscudoRender,
  'Labubu SC': labubuEscudoRender,
  // 💴🔴⚫ Rossini Money (luizeduardorossini0013) — BATISMO. As 4 formas do nome (regra 20/08). Sem nome velho:
  // o Bagres de Wall Street continua existindo (foi pra B).
  'Rossini Money': rossiniEscudoRender,
  'Rossini Money FC': rossiniEscudoRender,
  'Rossini Money EC': rossiniEscudoRender,
  'Rossini Money SC': rossiniEscudoRender,
  // 🥊⚫⚪ Inter Vale FC (marcus.viniciuslopessantos79) — BATISMO. As 4 formas do nome (regra 20/08). Só o nome
  // INTEIRO (nunca "Inter" sozinho — regra do Arruda). Sem o nome velho: o Tetéia SAF segue vivo no jogo rápido.
  'Inter Vale FC': intervaleEscudoRender,
  'Inter Vale': intervaleEscudoRender,
  'Inter Vale EC': intervaleEscudoRender,
  'Inter Vale SC': intervaleEscudoRender,
  // 😜🔵⚫ Arrogantchi FC (heitormonaco98) — BATISMO. As 4 formas do nome (regra 20/08). Sem nome velho: o
  // Bagres 1993 continua existindo (foi pra B).
  'Arrogantchi FC': arrogantchiEscudoRender,
  'Arrogantchi': arrogantchiEscudoRender,
  'Arrogantchi EC': arrogantchiEscudoRender,
  'Arrogantchi SC': arrogantchiEscudoRender,
  // 🦅🔴⚫ Mengão Malvadão (atilasoaresjr21) — BATISMO. As 4 formas do nome (regra 20/08). Só o nome INTEIRO
  // (nunca "Mengão" sozinho — regra do Arruda, 20/08). Sem nome velho: o Nata de SP continua existindo (foi pra B).
  'Mengão Malvadão': mengaoEscudoRender,
  'Mengão Malvadão FC': mengaoEscudoRender,
  'Mengão Malvadão EC': mengaoEscudoRender,
  'Mengão Malvadão SC': mengaoEscudoRender,
  // 🦅⚫⚪ Gaviões SCCP (kauealves584) — BATISMO. As 4 formas do nome (regra 20/08). Só o nome INTEIRO
  // (nunca "Gaviões" sozinho — regra do Arruda, 20/08). O "Zorra FC" NÃO entra: o bot continua vivo
  // nas partidas rápidas (CLASSIC_CLUBS) e não pode aparecer com o escudo de um dono de verdade.
  'Gaviões SCCP': gavioesEscudoRender,
  'Gaviões SCCP FC': gavioesEscudoRender,
  'Gaviões SCCP EC': gavioesEscudoRender,
  'Gaviões SCCP SC': gavioesEscudoRender,
  // 🔴⚪ Guimarães SCI (jadriovani) — BATISMO. Só o nome INTEIRO (nunca "Guimarães" sozinho — regra do Arruda, 20/08).
  'Guimarães SCI': guimaraesEscudoRender,
  'Guimarães SCI FC': guimaraesEscudoRender,
  'Guimarães SCI EC': guimaraesEscudoRender,
  // 👒⚪ Real Madruga (luck.45) — BATISMO. As 4 formas do nome (regra 20/08).
  'Real Madruga': madrugaEscudoRender,
  'Real Madruga FC': madrugaEscudoRender,
  'Real Madruga EC': madrugaEscudoRender,
  'Real Madruga SC': madrugaEscudoRender,
  // 🦈🔴⚪ Julia Barranquila (dondeestasleomessi10) — BATISMO. As 4 formas do nome (regra 20/08).
  'Julia Barranquila': juliaEscudoRender,
  'Julia Barranquila FC': juliaEscudoRender,
  'Julia Barranquila EC': juliaEscudoRender,
  'Julia Barranquila SC': juliaEscudoRender,
  // 🦅🔴⚫ Fabulous EC (koeppfabio) — BATISMO. As 4 formas do nome (regra 20/08).
  'Fabulous EC': fabulousEscudoRender,
  'Fabulous': fabulousEscudoRender,
  'Fabulous FC': fabulousEscudoRender,
  'Fabulous SC': fabulousEscudoRender,
  'Xurupitas FC': xurupitasEscudoRender,
  'Xurupitas': xurupitasEscudoRender,
  'Xurupitas EC': xurupitasEscudoRender,
  'Xurupitas SC': xurupitasEscudoRender,
  // 🐮 Leite de Verdade FC (brunolopesmiranda15) — Série A, no assento que era do
  // Barcenite FC (10/09), que DESCEU pra Série B. As 4 formas do nome.
  // ⚠️ SEM nome velho: o Barcenite só mudou de divisão, não foi renomeado (o OLD_NAME
  // dele continua sendo o Milanesa FC).
  'Leite de Verdade FC': leiteDeVerdadeEscudoRender,
  'Leite de Verdade': leiteDeVerdadeEscudoRender,
  'Leite de Verdade EC': leiteDeVerdadeEscudoRender,
  'Leite de Verdade SC': leiteDeVerdadeEscudoRender,
  // 🧢 Tôka10 (ofc.toka10) — ARTE RENOVADA em 16/09. O escudo agora é a TOUCA
  // SOZINHA, por ordem do Diego (*"o primeiro anexo será o escudo que é uma touca
  // sozinha"*): touca amarela/verde/azul com o 10 e o TÔKA no punho. 360x348 no
  // arquivo (antes 322x340, o selo redondo com o menino dentro).
  // ⚠️ O brasão redondo que veio na 2ª prancha foi DESCARTADO de propósito — ele
  // mandou usar dali só o mascote e o manto.
  'Tôka10': (size: number) => (
    <img
      src={tokaEscudoImg}
      height={size}
      width={Math.round(size * 360 / 348)}
      alt="Tôka10"
      style={{ flex: 'none', display: 'block', objectFit: 'contain' }}
    />
  ),
  // 🐛 Bicho da Seda (davisantana1312/Davi — coração BOTAFOGO). 09/09: o dono
  // mandou arte própria (escudo + mascote + camisa) e ela SUBSTITUIU o escudo em
  // SVG desenhado à mão de 10/08 (mariposa). As 4 formas do nome; o nome velho
  // (Red Bull Diet) segue no OLD_NAME do data.ts.
  'Bicho da Seda': bichoDaSedaEscudoRender,
  'Bicho da Seda FC': bichoDaSedaEscudoRender,
  'Bicho da Seda EC': bichoDaSedaEscudoRender,
  'Bicho da Seda SC': bichoDaSedaEscudoRender,
  // 🐓🌙 Nightfull FC (guilhermevictor539) — ARTE NOVA em 16/09, mandada pelo dono.
  // O galo alvinegro coroado, com a crista vermelha e a lua, no brasão listrado de
  // moldura dourada. As 4 formas do nome ficam presas ao mesmo escudo (regra dos 4
  // nomes reservados). O escudo ANTIGO era SVG à mão aqui dentro, com até uma
  // versão MINI pra tabela (era pré-regra de peso); saiu de vez e virou webp fora
  // do bundle — o `objectFit: contain` já dá conta do tamanho da tabela.
  'Nightfull': nightfullEscudoRender,
  'Nightfull FC': nightfullEscudoRender,
  'Nightfull EC': nightfullEscudoRender,
  'Nightfull SC': nightfullEscudoRender,
  // 🐦‍⬛ Manfré FC (danielmanfre5) — ex-Livre-pool, Série D. 30/08: a arte que o
  // dono mandou APOSENTA o escudo que era SVG desenhado à mão aqui dentro (o de
  // 09/08). 📛 as 4 FORMAS reservadas do nome (regra do Diego 20/08): nome puro
  // + FC + EC, e a caixa já está coberta porque a chave é comparada em
  // minúscula. O nome VELHO fica registrado: quem já tinha carreira com o
  // Livre-pool não fica sem escudo.
  'Manfré FC': manfreEscudoRender,
  'Manfré': manfreEscudoRender,
  'Manfré EC': manfreEscudoRender,
  'Manfre FC': manfreEscudoRender,
  'Livre-pool': manfreEscudoRender,
  // 🦇 Neymarzetti (time do DIEGO, dono do jogo — ex-Paixandu). 24/08: a arte
  // que ele mandou APOSENTA o escudo que era SVG desenhado à mão aqui dentro
  // (o moicano de 09/08). Vale a regra de peso do batismo: arte nasce .webp
  // FORA do bundle, então só desce pra quem cruza com o clube.
  // 360x299 no arquivo — a largura sai da proporção REAL, nunca chutada.
  // Recorte conferido sobre fundo CREME (nunca branco): o prateado e o vinco
  // claro do 'N' continuam inteiros.
  // 📛 as 4 FORMAS reservadas do nome (regra do Diego 20/08): nome puro + FC +
  // EC, e a caixa já está coberta porque a chave é comparada em minúscula.
  // 🌽 Milhaça FC (igormarquesn99) — ex-Real Bets, Série C. As 4 formas do nome.
  'Milhaça FC': milhacaEscudoRender,
  'Milhaça': milhacaEscudoRender,
  'Milhaça EC': milhacaEscudoRender,
  'Real Bets': milhacaEscudoRender, // 🕰️ nome VELHO: save antigo abre com o escudo novo
  Neymarzetti: neymarzettiEscudoRender,
  'Neymarzetti FC': neymarzettiEscudoRender,
  'Neymarzetti EC': neymarzettiEscudoRender,
  Paixandu: neymarzettiEscudoRender, // 🕰️ o nome VELHO: save antigo abre com o escudo novo
  // 🌑🐺 Pesadelo Verde FC (portaltech.ep) — BATISMO de 18/09, com arte do dono.
  // As 4 formas do nome ficam presas ao mesmo escudo (regra dos 4 nomes reservados).
  // ⚽🥋 White Thigs do GuGu — as 4 formas do nome E os dois nomes VELHOS da
  // corrente dele (`OLD_NAME`): quem tem carreira antiga como Astronáutico ou
  // Sinhô Futebol vê o escudo novo no mesmo clube, sem perder nada.
  'White Thigs do GuGu': guguEscudoRender,
  'White Thigs do GuGu FC': guguEscudoRender,
  'White Thigs do GuGu EC': guguEscudoRender,
  'White Thigs do GuGu SC': guguEscudoRender,
  'Astronáutico': guguEscudoRender,
  'Sinhô Futebol': guguEscudoRender,
  'Pesadelo Verde': pesadeloEscudoRender,
  'Pesadelo Verde FC': pesadeloEscudoRender,
  'Pesadelo Verde EC': pesadeloEscudoRender,
  'Pesadelo Verde SC': pesadeloEscudoRender,
  // 🦊 La Bestia Negra (eltonfrossard45) — ARTE NOVA em 18/09, mandada pelo dono.
  // Brasão azul com a cabeça da raposa e as 5 estrelas do Cruzeiro (❤️ dele).
  // As 4 formas do nome ficam presas ao mesmo escudo (regra dos 4 nomes).
  // 🧹 O escudo ANTIGO era SVG desenhado à mão aqui dentro (nasceu em 09/08, antes
  // da regra de peso); saiu de vez e virou webp FORA do bundle.
  'La Bestia Negra': bestiaEscudoRender,
  'La Bestia Negra FC': bestiaEscudoRender,
  'La Bestia Negra EC': bestiaEscudoRender,
  'La Bestia Negra SC': bestiaEscudoRender,
}

// 🔑 CHAVE DO ESCUDO ARTESANAL — regra ditada pelo Diego (20/08): *"qd eu te
// falar o time dele você já deve reservar o escudo pra esse nome seja letras
// minúscula ou maiúsculas e tb c fc e ec no final do nome do time. E c isso ng
// poderia ter esses 4 nomes"*.
//
// Traduzindo: cada batismo/sócio **reserva 4 formas do MESMO nome** — o nome
// puro (em qualquer caixa), com **FC** e com **EC** no fim. Ninguém mais pode
// ter nenhuma das 4. Aqui no desenho, a chave normaliza essas 4 formas pra uma
// só; a trava que IMPEDE outra pessoa de pegar mora no banco
// (`esc_nomes_batismo` + RPC `esc_nome_livre`), com uma linha por forma.
// SC entra junto porque já existiam clubes registrados assim ('SC Ferrari').
//
// 🐛 O que isso conserta (achado em 20/08): a busca era pela string EXATA e a
// lista tinha APELIDOS registrados ('Arruda', 'Coringas', 'Ferrari', 'Seven',
// 'Crias', 'Eros', 'Nata SP'). Resultado: `arrudabernardo213076@gmail.com`, que
// só pôs o próprio sobrenome de time, jogava com o escudo do Tricolor do Arruda
// FC do Geovany. Palavras do Diego: *"não tem nada a ver o cara escreveu o nome
// de Arruda, e isso ser uma chave dos escudos do tricolor do Arruda, está
// errado"*. Os apelidos foram APAGADOS: agora só o nome completo vale.
// (a `chaveEscudo` mora em mimos.ts — mascotes.tsx e store.tsx usam a mesma)
const LOGOS_POR_CHAVE: Map<string, (size: number) => ReactNode> =
  new Map(Object.entries(LOGOS_PRONTAS).map(([k, v]) => [chaveEscudo(k), v]))
// 🎁 08/09: se o nome não está na lista fixa MAS é o do MEU clube e eu sou dono
// de batismo, entra o escudo do meu batismo — o dono renomeia à vontade e não
// perde o escudo (regra do Diego: mimo segue o E-MAIL). Ver mimos.ts.
// 🛡️📧 02/11 (Diego: "não deveria seguir pelo nome… somente pelo e-mail"): nome que o BANCO diz ser de conta que copiou um
// batismo (`nomeSemEscudo`, ex.: "Mengão Malvadao" do João Victor) NUNCA ganha o escudo do batismo. O nome do clube como os
// BOTS usam (o do assento na pirâmide) segue com o escudo — bot não tem conta, e o batismo nas salas é vitrine do dono.
const NOMES_DE_ASSENTO = [...DIVISION_TEAMS.A, ...DIVISION_TEAMS.B, ...DIVISION_TEAMS.C, ...DIVISION_TEAMS.D, ...EXTRA_D_TEAMS, ...VARZEA_TEAMS].map(t => t.team)
const copiaDeBatismo = (n: string) => nomeSemEscudo(n) && !NOMES_DE_ASSENTO.some(t => mesmoNomeExato(t, n))
const logoPronta = (n: string) => {
  const fixa = copiaDeBatismo(n) ? undefined : LOGOS_POR_CHAVE.get(chaveEscudo(n))
  if (fixa) return fixa // 1º a lista FIXA: nome de clube batizado sempre ganha (menos cópia de conta que não é a dona)
  // 2º o que o SERVIDOR disse sobre os assentos DESTA sala (18/09) — é isto que faz
  // o batismo do amigo aparecer pra todo mundo, mesmo com ele jogando com outro nome
  const daSala = escudoDaSala(n)
  if (daSala) { const l = LOGOS_POR_CHAVE.get(chaveEscudo(daSala)); if (l) return l }
  // 3º o meu próprio batismo (vale offline também, onde não existe sala)
  const meu = ehMeuClube(n) ? meuEscudoBatismo() : null
  return meu ? LOGOS_POR_CHAVE.get(chaveEscudo(meu)) : undefined
}

// ─── 🛡️ o componente ──────────────────────────────────────────────────────
// `size` = altura em px. Abaixo de 40px entra a versão MINI: sem detalhes finos
// e com traço mais grosso (o que lê na tabela é a silhueta + a cor).
// 🇧🇷 BRASIL OFICIAL (15/11): durante a carreira do modo, clube REAL aparece com o escudo OFICIAL (o mesmo do leilão de clubes,
// `escudos-oficiais.ts`, arquivo fora do bundle). Liga/desliga junto do baralho do modo (`setActiveCatalog` no store); fora do
// modo nada muda.
export { ligaEscudosOficiais } from './escudo-oficial-chave'
export function Escudo({ nome: nomeCru, size = 30, title, automatic=false, original=false, design }: { nome: string; size?: number; title?: string; automatic?:boolean; original?:boolean; design?:EscudoIdentidade }) {
  useIdentidadeRevision() // 🎨 04/12: a personalização dos clubes da sala chega depois — o escudo se redesenha quando chega
  const personalizado=design ?? (!automatic && !original ? identidadeDoMeuClube(nomeCru).escudo : undefined)
  const gerado=automatic || !!personalizado
  const nome = nomeLimpo(nomeCru) || nomeCru // 🧼 mesmo escudo com ou sem o selo do tier
  // 🏀🛡️ 18/11 (Diego: *"pedi escudos oficiais"*): no basquete, as 30 franquias da NBA usam o logo OFICIAL (public/escudos-nba)
  const nba = getSport() === 'basquete' && !gerado ? ESCUDOS_NBA[nome] : undefined
  if (nba) return <img src={`${import.meta.env.BASE_URL}${nba.src}`} alt={title ?? nome} title={title ?? nome} width={Math.round(size * nba.w / nba.h)} height={size} style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  const of = escudosOficiaisLigados() && !gerado ? (ESCUDOS_OFICIAIS as Record<string, { src: string; w: number; h: number }>)[nome] : undefined
  if (of) return <img src={`${import.meta.env.BASE_URL}${of.src}`} alt={title ?? nome} title={title ?? nome} width={Math.round(size * of.w / of.h)} height={size} style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  // logo artesanal: bate pelo nome EXATO; se não achar, tenta o nome ATUAL do
  // batismo (save antigo que ficou com o nome velho — ex.: "Cuiabagre" →
  // "Império Samambaia"). Assim a logo comprada aparece mesmo em carreira antiga.
  const pronta = gerado ? null : logoPronta(nome) ?? logoPronta(newestTeamName(nome))
  if (pronta) return <>{pronta(size)}</>
  const base=escudoDe(nome)
  const d=personalizado?.modo==='custom'?{...base,...personalizado,sim:personalizado.simbolo==='nome'?base.sim:null}:base
  const emoji=personalizado?.modo==='custom'&&personalizado.simbolo==='emoji'?personalizado.emoji:null
  const mini = size < 40
  const shape = SHAPES[d.shape]
  const cid = 'esc' + hashNome(nome+JSON.stringify(personalizado??null)).toString(36)
  const w = Math.round(size * 200 / 240)
  return (
    <svg width={w} height={size} viewBox="0 0 200 240" aria-label={title ?? nome} role="img" style={{ flex: 'none', display: 'block' }}>
      <defs><clipPath id={cid}><path d={shape} /></clipPath></defs>
      <path d={shape} fill={d.c1} />
      <g clipPath={`url(#${cid})`}>{padrao(d.pat, d.c2)}{personalizado?.modo==='custom'&&personalizado.c3&&<path d="M76 0V240M124 0V240" stroke={personalizado.c3} strokeWidth="7" />}</g>
      <path d={shape} fill="none" stroke={INK} strokeWidth={mini ? 9 : 7} strokeLinejoin="round" />
      {emoji ? <text x="100" y="143" textAnchor="middle" fontSize="83">{emoji}</text> : d.sim
        // escala pra NENHUM símbolo encostar na borda (o mini cresce um tico: na
        // tabela o que vale é enxergar a silhueta). O centro do escudo é ~(100,118).
        ? <g transform={`translate(100 118) scale(${mini ? 1 : .88}) translate(-100 -118)`}>{SIM[d.sim](d.c2)}</g>
        : <>
          <circle cx="100" cy="118" r="46" fill={d.c2} stroke={INK} strokeWidth={mini ? 8 : 6} />
          <text x="100" y="146" fontFamily="Oswald, sans-serif" fontWeight="900" fontSize="74" fill={INK} textAnchor="middle">{d.letra}</text>
        </>}
    </svg>
  )
}
