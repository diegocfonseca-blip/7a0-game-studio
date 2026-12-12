// 🐊 MASCOTES DO SÓCIO + FESTÃO DO TÍTULO (aprovado pelo Diego 09/08 via GIF):
// a mascote é desenhada à mão (em código, tipo o escudo) e ATRAVESSA a tela
// quicando por cima da UI quando o dono é CAMPEÃO — pulão no meio, sombra,
// confete, ~4s, toque pula. SÓ o time campeão vê a própria festa (lei do som
// do martelo) e SÓ depois do apito (zero spoiler). A chave da mascote vem do
// esc_socios.mascote_key (Diego seta pelo painel).
import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { ehMeuClube, meuMascoteBatismo, mascoteDaSala } from './mimos' // 🎁 mascote do dono segue o e-mail (e a sala inteira enxerga)
import tokaMascoteImg from './img/toka10-mascote.webp'
import erosNinaImg from './img/eros-nina-mascote.webp'
import sapekAbelhaImg from './img/sapek-mascote.webp'
import arrudaCobraImg from './img/arruda-mascote.webp'
import coringasMascoteImg from './img/coringas-mascote.webp'
import ferrariMascoteImg from './img/ferrari-mascote.webp' // 🏎️ Ferrari SC (adriano): arte própria do dono
import nataMascoteImg from './img/nata-mascote.webp' // 🤡 Nata de SP (pedrinhocamisa8): arte própria do dono
import theuzudoMascoteImg from './img/theuzudo-mascote.webp' // 🦇 Theuzudo FC (matheusfilipealves): arte própria do dono
import saoluizMascoteImg from './img/saoluiz-mascote.webp' // 🐶 São Luiz FC (gabrielnegreirosamaral99): arte própria do dono
import papaoMascoteImg from './img/papao-mascote.webp' // 🐺 Papão United Madrid (agrostinho88): arte própria do dono
import lluchMascoteImg from './img/lluch-mascote.webp' // 🏠 Esqueceram do Lluch FC (lluchmarcel81): arte própria do dono
import leaoEstradinhaMascoteImg from './img/leao-estradinha-mascote.webp' // 🦁 Leão da Estradinha (jorgericardo777): arte própria do dono
import takahdaoMascoteImg from './img/al-takahdao-mascote.webp' // 🦜 Al Takahdao FC (fontourajoao04): arte própria do dono, 01/09
import capsuleMascoteImg from './img/capsule-mascote.webp' // 🐉 Corporação Capsule FC (contatovegetta14): arte própria do dono, 03/09
import stoccoMascoteImg from './img/stocco-mascote.webp' // ⚡🐺 Stocco FC (stoccoassessoria): arte própria do dono, 04/09
import finalBossMascoteImg from './img/finalboss-mascote.webp' // 🐂 Final Boss FC (gustavo99828): arte própria do dono, 05/09
import novaEclipseMascoteImg from './img/novaeclipse-mascote.webp' // 🌑 Nova Eclipse FC (jh9415474): arte própria do dono, 07/09
import sistematizadosMascoteImg from './img/sistematizados-mascote.webp' // 🎮 Sistematizados FC (gaancaxd): arte própria do dono, 07/09
import brigaDeGaloMascoteImg from './img/brigadegalo-mascote.webp' // 🐓 Briga de Galo FC (pedrovianacarneiroq): arte própria do dono, 08/09
import saoMarcosAntonioMascoteImg from './img/saomarcosantonio-mascote.webp' // 😇🐷 São Marcos Antônio FC (marcomak03): arte própria do dono, 13/09
import interMadridMascoteImg from './img/internacional-madrid-mascote.webp' // 👑 Internacional de Madrid (matheusstefanello372): arte própria do dono, 14/09
import raivaCajuriMascoteImg from './img/raivacajuri-mascote.webp' // 🥊 Raiva Cajuri FC (feliperamiro0501): arte própria do dono, 16/09
import reiDaBolaMascoteImg from './img/reidabola-mascote.webp' // 👑🦁 Rei da Bola FC (caiobegnamii): arte própria do dono, 16/09
import murrizMascoteImg from './img/murriz-mascote.webp' // ⚔️ Murriz FC (msb102010): arte própria do dono, RENOVADA em 16/09 (antes era SVG desenhado à mão)
import barceniteMascoteImg from './img/barcenite-mascote.webp' // 🛡️🐈 Barcenite FC (ricardopessoafreire): arte própria do dono, RENOVADA em 16/09 (antes era SVG desenhado à mão)
import marinheirosMascoteImg from './img/marinheiros-mascote.webp' // ⚓🐷 Marinheiros AS (feehcamp11): arte própria do dono, RENOVADA em 16/09 (antes era SVG desenhado à mão)
import guguMascoteImg from './img/gugu-mascote.webp' // ⚽🥋 White Thigs do GuGu: arte própria do dono — o 1º BATISMO da história finalmente com mascote (18/09)
import pesadeloMascoteImg from './img/pesadelo-mascote.webp' // 🌑🐺 Pesadelo Verde FC (portaltech.ep): arte própria do dono, batismo de 18/09
import remocadaMascoteImg from './img/remocada-mascote.webp' // 🦁⚡ Remoçada (luiz.maia.luiz): arte própria do dono, RENOVADA em 18/09 (antes era SVG desenhado à mão)
import bestiaMascoteImg from './img/bestia-mascote.webp' // 🦊 La Bestia Negra (eltonfrossard45): arte própria do dono, RENOVADA em 18/09 (antes era SVG desenhado à mão)
import fridaoMascoteImg from './img/fridao-mascote.webp' // 🐴 Fridão FC (felipe.ofrida): arte própria do dono, batismo de 16/09
import maroladosMascoteImg from './img/marolados-mascote.webp' // 🛡️🌱 Marolados FC (paisagensetrilha): arte própria do dono, RENOVADA em 16/09 (antes era SVG desenhado à mão)
import scorporilaMascoteImg from './img/scorporila-mascote.webp' // 🦍🦂 Scorporila FC (lucassrribeiroo2023): arte própria do dono, RENOVADA em 16/09 (antes era SVG desenhado à mão)
import nightfullMascoteImg from './img/nightfull-mascote.webp' // 🐓🌙 Nightfull FC (guilhermevictor539): arte própria do dono, RENOVADA em 16/09 (antes era SVG desenhado à mão)
import interBailaoMascoteImg from './img/inter-bailao-mascote.webp' // 🪩 Inter de Bailão (matheus223lms, ex-Alfacehh): arte própria do dono, 14/09
import bonancaMascoteImg from './img/bonanca-mascote.webp' // 🔊 Bonança SSFC (duselecta): arte própria do dono, 09/09
import falaD10MascoteImg from './img/falad10-mascote.webp' // 🎙️ Fala D10 (diegohdsf): arte própria do dono, 09/09
import soDeusSabeMascoteImg from './img/sodeussabe-mascote.webp' // 🙏 Só Deus Sabe FC (contateste577660006): arte própria do dono, 09/09
import bagresWallStMascoteImg from './img/bagreswallst-mascote.webp' // 🐟📉 Bagres de Wall Street FC (iago.cortellini): arte propria do dono, 09/09
import bichoDaSedaMascoteImg from './img/bichodaseda-mascote.webp' // 🐛 Bicho da Seda (davisantana1312): arte NOVA do dono, 09/09
import xurupitasMascoteImg from './img/xurupitas-mascote.webp' // 🟢 Xurupitas FC (denilson.stifler10): arte NOVA do dono, 09/09
import sevenCityMascoteImg from './img/sevencity-mascote-v2.webp' // 🍀7️⃣ Seven City (glaucomiranda): arte NOVA do dono, 17/10 (o boleiro de chapéu preto jogando a moeda da sorte em cima dos baús)
import leiteDeVerdadeMascoteImg from './img/leitedeverdade-mascote.webp' // 🐮 Leite de Verdade FC (brunolopesmiranda15): arte do dono, 10/09
import vidraceiroMascoteImg from './img/vidraceiro-mascote.webp' // 🪟 Vidraceiro FC (guiouriques): arte própria do dono, 05/09
import bagresMascoteImg from './img/bagres-mascote.webp' // 🐟 Bagres 1993 (caiohcris): arte própria do dono, 06/09
import jurubebaMascoteImg from './img/jurubeba-mascote.webp' // 🧦 Jurubeba FC (luizguilhermeps): arte própria do dono, 02/09
import skyyMascoteImg from './img/skyy-mascote.webp' // 🦅 Skyy FC (matheusncruz1): arte própria do dono
import neymarzettiMascoteImg from './img/neymarzetti-mascote.webp' // 🦇 Neymarzetti (diego.c.fonseca): arte própria do dono — RENOVADA em 16/09
import milhacaMascoteImg from './img/milhaca-mascote.webp' // 🌽 Milhaça FC (igormarquesn99): arte própria do dono, 24/08
import bigaoMascoteImg from './img/bigao-mascote.webp' // 🧢 Crias do Bigão (giovannecastro784): arte própria do dono
import futpointMascoteImg from './img/futpoint-mascote.webp' // 📍 Futpoint FC (gfpicolo13): arte própria do dono
import marrecoMascoteImg from './img/marreco-mascote.webp' // 🦆 Marreco FC (lucasigorbortoliniii): arte própria do dono
import panteraMascoteImg from './img/pantera-mascote.webp' // 🐆👑 Pantera Negra FC (ericrabelo29): arte própria do dono
import vascoSafMascoteImg from './img/vasco-saf-mascote.webp' // ⚽🏴‍☠️ Vasco SAF (brunnodeluca90): arte própria do dono
import cruzeiroBerretinhoMascoteImg from './img/cruzeiro-berretinho-mascote.webp' // ⭐🐺 Cruzeiro de Berretinho (weslleygomes749): arte própria do dono
import elMineiroMascoteImg from './img/el-mineiro-mascote.webp' // 🐓 El Mineiro (bastosmbc): arte própria do dono
import guimaraesMascoteImg from './img/guimaraes-mascote.webp' // 🔴 Guimarães SCI (jadriovani): arte própria do dono
import gavioesMascoteImg from './img/gavioes-mascote.webp' // 🦅 Gaviões SCCP (kauealves584): arte própria do dono
import vieiraMascoteImg from './img/vieira-mascote.webp' // 😈 Vieira FC (felipe.vrod10): arte própria do dono
import mengaoMascoteImg from './img/mengao-mascote.webp' // 🦅 Mengão Malvadão (atilasoaresjr21): arte própria do dono
import arrogantchiMascoteImg from './img/arrogantchi-mascote.webp' // 😜 Arrogantchi FC (heitormonaco98): arte própria do dono
import intervaleMascoteImg from './img/intervale-mascote.webp' // 🥊 Inter Vale FC (marcus.viniciuslopessantos79): arte própria do dono
import comverissimoMascoteImg from './img/comverissimo-mascote.webp' // 🟢 ComVerissimo FC (cesar.verissimo27): arte própria do dono, 15/10
import cuiudosMascoteImg from './img/cuiudos-mascote.webp' // 🤠 Cuiudos FC (matheussoaresg2018): arte própria do dono, 17/10
import wenMilanMascoteImg from './img/wenmilan-mascote.webp' // 😈 Wen Milan B (vittor@tidex): arte própria do dono, 17/10
import chelsaoMascoteImg from './img/chelsao-mascote.webp' // 🦁 Chelsão da Massa FC (ccaonta): arte própria do dono, 16/10
import doubleduoMascoteImg from './img/doubleduo-mascote.webp' // 🎮 Double Duo FC (doublecontatocomercial): arte própria do dono, 09/11
import calabresosMascoteImg from './img/calabresos-mascote.webp' // 🌭 Calabresos FC (silviovicente87): arte própria do dono, 11/11
import gotiMascoteImg from './img/goti-mascote.webp' // 😴 Goti FC (klebim877): arte própria do dono, 11/11
import monarcaMascoteImg from './img/monarca-tricolor-mascote.webp' // 👑 Monarca Tricolor (danieltorresreus): arte própria do dono, 05/11
import paizaoMascoteImg from './img/paizao-mascote.webp' // 🎩 Paizão FC (enzocromero9): arte própria do dono, 30/10
import piranhaoMascoteImg from './img/piranhao-mascote.webp' // 🏛️ Piranhão FC (bruno.cunha2007): arte própria do dono, 29/10
import milanRecifenseMascoteImg from './img/milan-recifense-mascote.webp' // 🐆 Milan Recifense (danicorreafilho): arte própria do dono, 05/11
import principeMascoteImg from './img/principe-mascote.webp' // 👑 Príncipe Rubro Negro (pedroglima50): arte própria do dono, 02/11
import lulubabaMascoteImg from './img/lulubaba-mascote.webp' // 🧤 Lulubaba FC (lucasfonseca363): arte própria do dono, 29/10
import dsouzaMascoteImg from './img/dsouza-mascote.webp' // 🐶 dSouza FC (alexandre12cdm): arte própria do dono, 28/10
import leoestufMascoteImg from './img/leoestuf-mascote.webp' // 🦁 Leões da Tuf EC (sergioricardocf16): arte própria do dono, 14/11
import reffattiMascoteImg from './img/reffatti-mascote.webp' // 🎮 Reffatti FC (leoreffattig): arte própria do dono, 15/11
import hgigantesMascoteImg from './img/hgigantes-mascote.webp' // 🧔 História dos Gigantes (will.a.n): arte própria do dono, 16/11
import cearaspMascoteImg from './img/cearasp-mascote.webp' // 👑 Ceará SP Club (lucasnicodemosqq): arte própria do dono, 19/11
import imperioMascoteImg from './img/imperio-mascote.webp' // 👑🦡 Império FC (leodicasttro): arte própria do dono, 20/11
import tunaldoMascoteImg from './img/tunaldo-mascote.webp' // ⚫⚓ Tunaldo FC (faertes9, batismo de 22/11): arte própria do dono
import vilayolandaMascoteImg from './img/vilayolanda-mascote.webp' // 🐷💚 Vila Yolanda FC (vf291204, Fundador de 30/11): arte própria do dono
import daddyaliceMascoteImg from './img/daddyalice-mascote.webp' // 🎩🐇 Daddy & Alice in Borderland (mickael.mearepresentacoes, Fundador nº33): a Alice, arte do dono (10/12)
import sportingAlagoasMascoteImg from './img/sporting-alagoas-mascote.webp' // 🦅💚 Sporting Alagoas (marcelinho77augusto77, Batismo de 11/12): arte própria do dono
import femininosMascoteImg from './img/femininos-mascote.webp' // 👑🍷 Femininos FC (matheusferrettia, Fundador de 02/12): arte própria do dono
import betassoMascoteImg from './img/betasso-mascote.webp' // 🎸👑 Sport Clube Betasso (caiomooca2013, Fundador de 23/11): arte própria do dono
import piritubaMascoteImg from './img/pirituba-mascote.webp' // 🐸👑 Pirituba SF (pedrosilveira0810, Fundador de 23/11): arte própria do dono
import lavrasMascoteImg from './img/lavras-mascote.webp' // 🐆 Lavras FC (hugopereirabrito): arte própria do dono, 16/11
import cabritiiinMascoteImg from './img/cabritiiin-mascote.webp' // 🐐 Cabritiiin F.C (lucassaboia14): arte própria do dono, 13/11
import duarteMascoteImg from './img/duarte-mascote.webp' // 🧤 Duarte FC (luizfelipeduarte212): arte própria do dono, 18/11
import cabulosoMascoteImg from './img/cabuloso-mascote.webp' // 🦊 Cabuloso JP (rafaelazevedo455): arte própria do dono, 21/11
import obeliskoMascoteImg from './img/obelisko-mascote.webp' // 👁️ Obelisko FC (felipefazzio): arte própria do dono, 18/11
import vilaMascoteImg from './img/vila-mascote.webp' // 🦁 Vila Esporte Clube (oluisantonio.contato): arte própria do dono, 27/10
import neymarfcMascoteImg from './img/neymarfc-mascote.webp' // 🐐 Neymar FC (sheeryarie772): arte própria do dono, 21/10
import labubuMascoteImg from './img/labubu-mascote.webp' // 🐰 Labubu FC (caelborba): arte própria do dono, 14/10
import rossiniMascoteImg from './img/rossini-mascote.webp' // 💴 Rossini Money (luizeduardorossini0013): arte própria do dono
import leprinceMascoteImg from './img/leprince-mascote.webp' // 🐓 Le Prince FC (henriquejunger07): arte própria do dono
import k9MascoteImg from './img/k9-mascote.webp' // 👑 K9 FC (kelvinoliveiraandradeenunes): arte própria do dono
import madrugaMascoteImg from './img/madruga-mascote.webp' // 👒 Real Madruga (luck.45): arte própria do dono
import juliaMascoteImg from './img/julia-mascote.webp' // 🦈🔴⚪ Julia Barranquila (dondeestasleomessi10): arte própria do dono
import fabulousMascoteImg from './img/fabulous-mascote.webp' // 🦅🔴⚫ Fabulous EC (koeppfabio): arte própria do dono
import gremioMascoteImg from './img/gremio-mascote.webp' // 🔵⚫⚪ Grêmio FBPA (danieldias11): arte própria do dono
import manfreMascoteImg from './img/manfre-mascote.webp' // 🐦‍⬛ Manfré FC (danielmanfre5): arte própria do dono, 30/08

const INK = '#0C0C0C'

// registro das mascotes prontas (chave → desenho). Cada sócio que pedir ganha
// a dele aqui — 1ª da casa: a alface brava do Alfacehh FC.
export const MASCOTES: Record<string, ReactNode> = {
  // 🍀7️⃣ O TREVO do Seven City (batismo do glaucomiranda, Sócio nº 22) — 12/09: o
  // dono mandou arte NOVA (o trevo da sorte de terno, cartola e corrente, pisando na
  // bola em cima das moedas — "SORTE TAMBÉM JOGA"). O leão em SVG saiu; entrou o
  // .webp dele, 303x440 (largura pela proporção real). mascote_key = "trevo_seven".
  // ⚠️ o nome "O Trevo" é PROVISÓRIO (a arte veio sem nome) — confirmar com o dono.
  trevo_seven: (
    <img src={sevenCityMascoteImg} height={176} width={Math.round(176 * 363 / 440)} alt="O Sortudo — Seven City FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 🐈💛💙 O Gatão — Barcenite FC (ricardopessoafreire, 16/09). 222x440 no arquivo,
  // então a largura sai da PROPORÇÃO REAL (nunca width={size} chutado). O gato
  // de braços cruzados, com o uniforme listrado azul e amarelo do clube.
  // 🧷 A CHAVE continua `gatao_bfc` de propósito: é o que está gravado no banco
  // (esc_socios.mascote_key do dono). Só a arte trocou — era SVG desenhado à mão
  // aqui dentro (pré-regra de peso), agora é webp fora do bundle.
  // 🚫 O SWOOSH da Nike saiu das duas chuteiras: marca real não entra em arte do
  // jogo. O couro foi reconstruído com o grão do próprio calçado, então o que
  // sobrou é vinco de couro, não logo. Mesmo tratamento que falta no Inter de Bailão.
  gatao_bfc: (
    <img src={barceniteMascoteImg} height={176} width={Math.round(176 * 222 / 440)} alt="O Gatão — Barcenite FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 🏎️⚽ Ferrari SC (adriano.ferrari) — ARTE PRÓPRIA do dono (imagem webp): o cavalo-
  // piloto comemorando GOL, de macacão vermelho e capacete do Brasil. Pro festão do
  // campeão. mascote_key = "piloto_bola".
  piloto_bola: (
    <img src={ferrariMascoteImg} height={188} width={188} alt="Ferrari SC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 🦁⚡ O Leão de Thor — Remoçada (luiz.maia.luiz). ARTE DO DONO, mandada pelo
  // Diego em 18/09: o Leão do Remo de elmo alado com o Mjölnir, capa vermelha e
  // uniforme azul-marinho. 280x440 no arquivo, então a largura sai da PROPORÇÃO
  // REAL (nunca width={size} chutado).
  // 🧷 A CHAVE continua `leao_thor` de propósito: é o que está gravado no banco
  // (`esc_socios.mascote_key` dele). Só a arte trocou — era SVG à mão aqui dentro.
  leao_thor: (
    <img src={remocadaMascoteImg} height={176} width={Math.round(176 * 280 / 440)} alt="O Leão de Thor — Remoçada" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 🤙🌱 O Marolado — Marolados FC (paisagensetrilha, 16/09). 230x440 no arquivo,
  // então a largura sai da PROPORÇÃO REAL (nunca width={size} chutado). O moleque
  // rastafari de touca e dreads, fazendo joia, com o pé na bola.
  // 🧷 A CHAVE continua `marolado` de propósito: é o que está gravado no banco
  // (esc_socios.mascote_key do dono). Só a arte trocou — era SVG desenhado à mão
  // aqui dentro (pré-regra de peso), agora é webp fora do bundle.
  marolado: (
    <img src={maroladosMascoteImg} height={176} width={Math.round(176 * 230 / 440)} alt="O Marolado — Marolados FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 👶😎 Desportivo Montreal (batismo do nevesgabriel95): a MAITÊ — bebê BRAVA de óculos
  // escuros, homenagem do Gabriel à filha. Aparece no festão do gol. mascote_key = "maite".
  maite: (
    <svg width="150" height="188" viewBox="0 0 200 250">
      <ellipse cx="100" cy="242" rx="54" ry="9" fill="rgba(0,0,0,.15)"/>
  <g fill="none" stroke="#BFC6CC" strokeWidth="5" strokeLinecap="round" opacity=".8">
    <path d="M46 60 q-8 -8 0 -16 q8 -8 0 -16"/><path d="M154 60 q8 -8 0 -16 q-8 -8 0 -16"/>
  </g>
  <path d="M66 196 Q60 168 82 158 L118 158 Q140 168 134 196 Q138 228 100 234 Q62 228 66 196 Z" fill="#1BA34C" stroke="#0C0C0C" strokeWidth="6" strokeLinejoin="round"/>
  <path d="M80 160 Q100 150 120 160 Q116 172 100 172 Q84 172 80 160 Z" fill="#ffffff" stroke="#0C0C0C" strokeWidth="5" strokeLinejoin="round"/>
  <path d="M100 174 L100 220 M84 196 h32" stroke="#0F7A37" strokeWidth="4" strokeLinecap="round"/>
  <path d="M70 172 Q44 176 40 158" fill="none" stroke="#1BA34C" strokeWidth="15" strokeLinecap="round"/>
  <path d="M130 172 Q156 176 160 158" fill="none" stroke="#1BA34C" strokeWidth="15" strokeLinecap="round"/>
  <circle cx="38" cy="150" r="12" fill="#F1C39B" stroke="#0C0C0C" strokeWidth="5"/>
  <circle cx="162" cy="150" r="12" fill="#F1C39B" stroke="#0C0C0C" strokeWidth="5"/>
  <path d="M84 232 l-2 12 M116 232 l2 12" stroke="#F1C39B" strokeWidth="13" strokeLinecap="round"/>
  <ellipse cx="80" cy="246" rx="12" ry="7" fill="#ffffff" stroke="#0C0C0C" strokeWidth="4"/>
  <ellipse cx="120" cy="246" rx="12" ry="7" fill="#ffffff" stroke="#0C0C0C" strokeWidth="4"/>
  <circle cx="100" cy="104" r="60" fill="#F1C39B" stroke="#0C0C0C" strokeWidth="6"/>
  <ellipse cx="42" cy="108" rx="10" ry="13" fill="#F1C39B" stroke="#0C0C0C" strokeWidth="5"/>
  <ellipse cx="158" cy="108" rx="10" ry="13" fill="#F1C39B" stroke="#0C0C0C" strokeWidth="5"/>
  <path d="M92 48 Q100 34 108 48 Q104 44 100 44 Q96 44 92 48 Z" fill="#5A3A22" stroke="#0C0C0C" strokeWidth="4" strokeLinejoin="round"/>
  <path d="M74 60 Q86 48 100 52 Q114 48 126 60 Q112 54 100 56 Q88 54 74 60 Z" fill="#5A3A22" stroke="#0C0C0C" strokeWidth="4" strokeLinejoin="round"/>
  <g transform="translate(132 62) rotate(18)">
    <path d="M0 0 L-20 -12 L-20 12 Z" fill="#E8509A" stroke="#0C0C0C" strokeWidth="4" strokeLinejoin="round"/>
    <path d="M0 0 L20 -12 L20 12 Z" fill="#E8509A" stroke="#0C0C0C" strokeWidth="4" strokeLinejoin="round"/>
    <circle cx="0" cy="0" r="6" fill="#C23B7C" stroke="#0C0C0C" strokeWidth="4"/>
  </g>
  <circle cx="64" cy="122" r="11" fill="#E86A6A" opacity=".8"/>
  <circle cx="136" cy="122" r="11" fill="#E86A6A" opacity=".8"/>
  <path d="M66 82 L92 92" stroke="#0C0C0C" strokeWidth="7" strokeLinecap="round"/>
  <path d="M134 82 L108 92" stroke="#0C0C0C" strokeWidth="7" strokeLinecap="round"/>
  <circle cx="80" cy="104" r="18" fill="#18181C" stroke="#0C0C0C" strokeWidth="5"/>
  <circle cx="120" cy="104" r="18" fill="#18181C" stroke="#0C0C0C" strokeWidth="5"/>
  <path d="M98 103 h4" stroke="#0C0C0C" strokeWidth="6"/>
  <path d="M62 101 L44 104 M138 101 L156 104" stroke="#0C0C0C" strokeWidth="5" strokeLinecap="round"/>
  <path d="M72 97 Q78 92 86 95" stroke="#ffffff" strokeWidth="3.5" fill="none" strokeLinecap="round" opacity=".65"/>
  <path d="M112 97 Q118 92 126 95" stroke="#ffffff" strokeWidth="3.5" fill="none" strokeLinecap="round" opacity=".65"/>
  <path d="M84 132 Q100 126 116 132 Q118 150 100 154 Q82 150 84 132 Z" fill="#7A1B1B" stroke="#0C0C0C" strokeWidth="5" strokeLinejoin="round"/>
  <path d="M88 134 Q100 130 112 134 Q108 138 100 137 Q92 138 88 134 Z" fill="#ffffff"/>
  <ellipse cx="100" cy="148" rx="6" ry="4" fill="#E86A6A"/>
  <path d="M150 96 q6 8 0 14 q-6 -6 0 -14 Z" fill="#7FC6E8" stroke="#0C0C0C" strokeWidth="3" strokeLinejoin="round"/>
    </svg>
  ),
  // 🦍🦂 O Scorporila — Scorporila FC (lucassrribeiroo2023, 16/09). 249x440 no
  // arquivo, então a largura sai da PROPORÇÃO REAL (nunca width={size} chutado).
  // O gorila de corpo inteiro com a cauda de escorpião erguida e as mãos-pinças,
  // de uniforme listrado preto e branco.
  // 🧷 A CHAVE continua `scorporila` de propósito: é o que está gravado no banco
  // (esc_socios.mascote_key do dono). Só a arte trocou — era SVG desenhado à mão
  // aqui dentro (pré-regra de peso), agora é webp fora do bundle.
  scorporila: (
    <img src={scorporilaMascoteImg} height={176} width={Math.round(176 * 249 / 440)} alt="O Scorporila — Scorporila FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 🐴 O Fridão — Fridão FC (felipe.ofrida, batismo de 16/09). 272x440 no arquivo,
  // então a largura sai da PROPORÇÃO REAL (nunca width={size} chutado). O cavalo
  // alvinegro de crina branca, ajoelhado com a mão na bola, apontando pra frente.
  fridao_cavalo: (
    <img src={fridaoMascoteImg} height={176} width={Math.round(176 * 272 / 440)} alt="O Fridão — Fridão FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // ⚓🐷 O Marujo — Marinheiros AS (feehcamp11, 16/09). 281x440 no arquivo, então a
  // largura sai da PROPORÇÃO REAL (nunca width={size} chutado). O porco marujo de
  // cachimbo e lata de espinafre, mostrando o bíceps, com o pé na bola.
  // 🧷 A CHAVE continua `porco_marinheiro` de propósito: é o que está gravado no
  // banco (esc_socios.mascote_key do dono) e no MANTO_ANGLE (argolas horizontais).
  // Só a arte trocou — era SVG desenhado à mão aqui dentro, agora é webp.
  porco_marinheiro: (
    <img src={marinheirosMascoteImg} height={176} width={Math.round(176 * 281 / 440)} alt="O Marujo — Marinheiros AS" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // ⚔️ O Murriz — Murriz FC (msb102010, 16/09). 316x440 no arquivo, então a largura
  // sai da PROPORÇÃO REAL (nunca width={size} chutado). O guerreiro careca de barba
  // ruiva, de armadura e machado-de-bola, em cima do entulho.
  // 🧷 A CHAVE continua `careca_ruivo` de propósito: é o que está gravado no banco
  // (esc_socios.mascote_key do dono) e no MANTO_ANGLE. Só a arte trocou — era SVG
  // desenhado à mão aqui dentro (pré-regra de peso), agora é webp fora do bundle.
  careca_ruivo: (
    <img src={murrizMascoteImg} height={176} width={Math.round(176 * 316 / 440)} alt="O Murriz — Murriz FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 🌿👑 samambaia BRABA coroada (Império Samambaia — jorgericardo777, Rio Branco)
  samambaia: (
    <svg width={140} height={203} viewBox="0 0 200 290">
      <defs>
              <clipPath id="pot"><path d="M62 150 H138 L128 208 72 208 Z"/></clipPath>
            </defs>
            <ellipse cx="100" cy="272" rx="58" ry="10" fill="rgba(0,0,0,.15)"/>
            <path d="M100.0 150.0 Q76.6 127.2 45.1 118.3" fill="none" stroke="#0F5528" strokeWidth="4.4" strokeLinecap="round"/><ellipse cx="92.3" cy="137.8" rx="14.4" ry="6.0" transform="rotate(-106.0 92.3 137.8)" fill="#3AAE63" stroke="#0C0C0C" strokeWidth="2.4"/><ellipse cx="88.0" cy="148.3" rx="14.4" ry="6.0" transform="rotate(150.0 88.0 148.3)" fill="#3AAE63" stroke="#0C0C0C" strokeWidth="2.4"/><ellipse cx="84.3" cy="131.9" rx="13.0" ry="5.5" transform="rotate(-106.0 84.3 131.9)" fill="#1F8A46" stroke="#0C0C0C" strokeWidth="2.4"/><ellipse cx="80.4" cy="141.4" rx="13.0" ry="5.5" transform="rotate(150.0 80.4 141.4)" fill="#1F8A46" stroke="#0C0C0C" strokeWidth="2.4"/><ellipse cx="75.8" cy="126.8" rx="11.6" ry="4.9" transform="rotate(-106.0 75.8 126.8)" fill="#3AAE63" stroke="#0C0C0C" strokeWidth="2.4"/><ellipse cx="72.4" cy="135.3" rx="11.6" ry="4.9" transform="rotate(150.0 72.4 135.3)" fill="#3AAE63" stroke="#0C0C0C" strokeWidth="2.4"/><ellipse cx="66.9" cy="122.4" rx="10.2" ry="4.3" transform="rotate(-106.0 66.9 122.4)" fill="#1F8A46" stroke="#0C0C0C" strokeWidth="2.4"/><ellipse cx="63.9" cy="129.9" rx="10.2" ry="4.3" transform="rotate(150.0 63.9 129.9)" fill="#1F8A46" stroke="#0C0C0C" strokeWidth="2.4"/><ellipse cx="57.6" cy="118.8" rx="8.8" ry="3.7" transform="rotate(-106.0 57.6 118.8)" fill="#3AAE63" stroke="#0C0C0C" strokeWidth="2.4"/><ellipse cx="55.0" cy="125.2" rx="8.8" ry="3.7" transform="rotate(150.0 55.0 125.2)" fill="#3AAE63" stroke="#0C0C0C" strokeWidth="2.4"/><ellipse cx="47.8" cy="115.9" rx="7.4" ry="3.1" transform="rotate(-106.0 47.8 115.9)" fill="#1F8A46" stroke="#0C0C0C" strokeWidth="2.4"/><ellipse cx="45.7" cy="121.3" rx="7.4" ry="3.1" transform="rotate(150.0 45.7 121.3)" fill="#1F8A46" stroke="#0C0C0C" strokeWidth="2.4"/><ellipse cx="45.1" cy="118.3" rx="7.7" ry="3.4" transform="rotate(-150.0 45.1 118.3)" fill="#1F8A46" stroke="#0C0C0C" strokeWidth="2.4"/><path d="M100.0 150.0 Q85.0 114.6 56.8 88.4" fill="none" stroke="#0F5528" strokeWidth="4.4" strokeLinecap="round"/><ellipse cx="97.3" cy="134.5" rx="14.4" ry="6.0" transform="rotate(-81.0 97.3 134.5)" fill="#3AAE63" stroke="#0C0C0C" strokeWidth="2.4"/><ellipse cx="89.0" cy="142.3" rx="14.4" ry="6.0" transform="rotate(175.0 89.0 142.3)" fill="#3AAE63" stroke="#0C0C0C" strokeWidth="2.4"/><ellipse cx="91.4" cy="124.2" rx="13.0" ry="5.5" transform="rotate(-81.0 91.4 124.2)" fill="#1F8A46" stroke="#0C0C0C" strokeWidth="2.4"/><ellipse cx="83.9" cy="131.2" rx="13.0" ry="5.5" transform="rotate(175.0 83.9 131.2)" fill="#1F8A46" stroke="#0C0C0C" strokeWidth="2.4"/><ellipse cx="84.8" cy="114.4" rx="11.6" ry="4.9" transform="rotate(-81.0 84.8 114.4)" fill="#3AAE63" stroke="#0C0C0C" strokeWidth="2.4"/><ellipse cx="78.1" cy="120.6" rx="11.6" ry="4.9" transform="rotate(175.0 78.1 120.6)" fill="#3AAE63" stroke="#0C0C0C" strokeWidth="2.4"/><ellipse cx="77.5" cy="105.1" rx="10.2" ry="4.3" transform="rotate(-81.0 77.5 105.1)" fill="#1F8A46" stroke="#0C0C0C" strokeWidth="2.4"/><ellipse cx="71.6" cy="110.5" rx="10.2" ry="4.3" transform="rotate(175.0 71.6 110.5)" fill="#1F8A46" stroke="#0C0C0C" strokeWidth="2.4"/><ellipse cx="69.5" cy="96.2" rx="8.8" ry="3.7" transform="rotate(-81.0 69.5 96.2)" fill="#3AAE63" stroke="#0C0C0C" strokeWidth="2.4"/><ellipse cx="64.4" cy="101.0" rx="8.8" ry="3.7" transform="rotate(175.0 64.4 101.0)" fill="#3AAE63" stroke="#0C0C0C" strokeWidth="2.4"/><ellipse cx="60.8" cy="87.9" rx="7.4" ry="3.1" transform="rotate(-81.0 60.8 87.9)" fill="#1F8A46" stroke="#0C0C0C" strokeWidth="2.4"/><ellipse cx="56.5" cy="91.9" rx="7.4" ry="3.1" transform="rotate(175.0 56.5 91.9)" fill="#1F8A46" stroke="#0C0C0C" strokeWidth="2.4"/><ellipse cx="56.8" cy="88.4" rx="7.7" ry="3.4" transform="rotate(-125.0 56.8 88.4)" fill="#1F8A46" stroke="#0C0C0C" strokeWidth="2.4"/><path d="M100.0 150.0 Q101.0 109.6 86.2 72.0" fill="none" stroke="#0F5528" strokeWidth="4.4" strokeLinecap="round"/><ellipse cx="104.0" cy="134.4" rx="14.4" ry="6.0" transform="rotate(-56.0 104.0 134.4)" fill="#3AAE63" stroke="#0C0C0C" strokeWidth="2.4"/><ellipse cx="93.3" cy="137.9" rx="14.4" ry="6.0" transform="rotate(-160.0 93.3 137.9)" fill="#3AAE63" stroke="#0C0C0C" strokeWidth="2.4"/><ellipse cx="102.9" cy="121.9" rx="13.0" ry="5.5" transform="rotate(-56.0 102.9 121.9)" fill="#1F8A46" stroke="#0C0C0C" strokeWidth="2.4"/><ellipse cx="93.2" cy="125.1" rx="13.0" ry="5.5" transform="rotate(-160.0 93.2 125.1)" fill="#1F8A46" stroke="#0C0C0C" strokeWidth="2.4"/><ellipse cx="101.0" cy="109.6" rx="11.6" ry="4.9" transform="rotate(-56.0 101.0 109.6)" fill="#3AAE63" stroke="#0C0C0C" strokeWidth="2.4"/><ellipse cx="92.3" cy="112.4" rx="11.6" ry="4.9" transform="rotate(-160.0 92.3 112.4)" fill="#3AAE63" stroke="#0C0C0C" strokeWidth="2.4"/><ellipse cx="98.2" cy="97.4" rx="10.2" ry="4.3" transform="rotate(-56.0 98.2 97.4)" fill="#1F8A46" stroke="#0C0C0C" strokeWidth="2.4"/><ellipse cx="90.5" cy="99.9" rx="10.2" ry="4.3" transform="rotate(-160.0 90.5 99.9)" fill="#1F8A46" stroke="#0C0C0C" strokeWidth="2.4"/><ellipse cx="94.5" cy="85.3" rx="8.8" ry="3.7" transform="rotate(-56.0 94.5 85.3)" fill="#3AAE63" stroke="#0C0C0C" strokeWidth="2.4"/><ellipse cx="87.9" cy="87.5" rx="8.8" ry="3.7" transform="rotate(-160.0 87.9 87.5)" fill="#3AAE63" stroke="#0C0C0C" strokeWidth="2.4"/><ellipse cx="90.0" cy="73.4" rx="7.4" ry="3.1" transform="rotate(-56.0 90.0 73.4)" fill="#1F8A46" stroke="#0C0C0C" strokeWidth="2.4"/><ellipse cx="84.5" cy="75.3" rx="7.4" ry="3.1" transform="rotate(-160.0 84.5 75.3)" fill="#1F8A46" stroke="#0C0C0C" strokeWidth="2.4"/><ellipse cx="86.2" cy="72.0" rx="7.7" ry="3.4" transform="rotate(-100.0 86.2 72.0)" fill="#1F8A46" stroke="#0C0C0C" strokeWidth="2.4"/><path d="M100.0 150.0 Q114.8 112.4 113.8 72.0" fill="none" stroke="#0F5528" strokeWidth="4.4" strokeLinecap="round"/><ellipse cx="109.1" cy="136.7" rx="14.4" ry="6.0" transform="rotate(-36.0 109.1 136.7)" fill="#3AAE63" stroke="#0C0C0C" strokeWidth="2.4"/><ellipse cx="97.8" cy="136.3" rx="14.4" ry="6.0" transform="rotate(-140.0 97.8 136.3)" fill="#3AAE63" stroke="#0C0C0C" strokeWidth="2.4"/><ellipse cx="112.4" cy="124.6" rx="13.0" ry="5.5" transform="rotate(-36.0 112.4 124.6)" fill="#1F8A46" stroke="#0C0C0C" strokeWidth="2.4"/><ellipse cx="102.1" cy="124.2" rx="13.0" ry="5.5" transform="rotate(-140.0 102.1 124.2)" fill="#1F8A46" stroke="#0C0C0C" strokeWidth="2.4"/><ellipse cx="114.8" cy="112.3" rx="11.6" ry="4.9" transform="rotate(-36.0 114.8 112.3)" fill="#3AAE63" stroke="#0C0C0C" strokeWidth="2.4"/><ellipse cx="105.6" cy="112.0" rx="11.6" ry="4.9" transform="rotate(-140.0 105.6 112.0)" fill="#3AAE63" stroke="#0C0C0C" strokeWidth="2.4"/><ellipse cx="116.3" cy="99.9" rx="10.2" ry="4.3" transform="rotate(-36.0 116.3 99.9)" fill="#1F8A46" stroke="#0C0C0C" strokeWidth="2.4"/><ellipse cx="108.2" cy="99.6" rx="10.2" ry="4.3" transform="rotate(-140.0 108.2 99.6)" fill="#1F8A46" stroke="#0C0C0C" strokeWidth="2.4"/><ellipse cx="117.0" cy="87.4" rx="8.8" ry="3.7" transform="rotate(-36.0 117.0 87.4)" fill="#3AAE63" stroke="#0C0C0C" strokeWidth="2.4"/><ellipse cx="110.0" cy="87.1" rx="8.8" ry="3.7" transform="rotate(-140.0 110.0 87.1)" fill="#3AAE63" stroke="#0C0C0C" strokeWidth="2.4"/><ellipse cx="116.8" cy="74.7" rx="7.4" ry="3.1" transform="rotate(-36.0 116.8 74.7)" fill="#1F8A46" stroke="#0C0C0C" strokeWidth="2.4"/><ellipse cx="111.0" cy="74.4" rx="7.4" ry="3.1" transform="rotate(-140.0 111.0 74.4)" fill="#1F8A46" stroke="#0C0C0C" strokeWidth="2.4"/><ellipse cx="113.8" cy="72.0" rx="7.7" ry="3.4" transform="rotate(-80.0 113.8 72.0)" fill="#1F8A46" stroke="#0C0C0C" strokeWidth="2.4"/><path d="M100.0 150.0 Q128.1 123.8 143.2 88.4" fill="none" stroke="#0F5528" strokeWidth="4.4" strokeLinecap="round"/><ellipse cx="113.6" cy="142.2" rx="14.4" ry="6.0" transform="rotate(-11.0 113.6 142.2)" fill="#3AAE63" stroke="#0C0C0C" strokeWidth="2.4"/><ellipse cx="103.5" cy="137.1" rx="14.4" ry="6.0" transform="rotate(-115.0 103.5 137.1)" fill="#3AAE63" stroke="#0C0C0C" strokeWidth="2.4"/><ellipse cx="121.3" cy="133.1" rx="13.0" ry="5.5" transform="rotate(-11.0 121.3 133.1)" fill="#1F8A46" stroke="#0C0C0C" strokeWidth="2.4"/><ellipse cx="112.2" cy="128.5" rx="13.0" ry="5.5" transform="rotate(-115.0 112.2 128.5)" fill="#1F8A46" stroke="#0C0C0C" strokeWidth="2.4"/><ellipse cx="128.3" cy="123.6" rx="11.6" ry="4.9" transform="rotate(-11.0 128.3 123.6)" fill="#3AAE63" stroke="#0C0C0C" strokeWidth="2.4"/><ellipse cx="120.1" cy="119.4" rx="11.6" ry="4.9" transform="rotate(-115.0 120.1 119.4)" fill="#3AAE63" stroke="#0C0C0C" strokeWidth="2.4"/><ellipse cx="134.5" cy="113.5" rx="10.2" ry="4.3" transform="rotate(-11.0 134.5 113.5)" fill="#1F8A46" stroke="#0C0C0C" strokeWidth="2.4"/><ellipse cx="127.4" cy="109.8" rx="10.2" ry="4.3" transform="rotate(-115.0 127.4 109.8)" fill="#1F8A46" stroke="#0C0C0C" strokeWidth="2.4"/><ellipse cx="140.1" cy="102.9" rx="8.8" ry="3.7" transform="rotate(-11.0 140.1 102.9)" fill="#3AAE63" stroke="#0C0C0C" strokeWidth="2.4"/><ellipse cx="133.9" cy="99.8" rx="8.8" ry="3.7" transform="rotate(-115.0 133.9 99.8)" fill="#3AAE63" stroke="#0C0C0C" strokeWidth="2.4"/><ellipse cx="145.0" cy="91.9" rx="7.4" ry="3.1" transform="rotate(-11.0 145.0 91.9)" fill="#1F8A46" stroke="#0C0C0C" strokeWidth="2.4"/><ellipse cx="139.7" cy="89.2" rx="7.4" ry="3.1" transform="rotate(-115.0 139.7 89.2)" fill="#1F8A46" stroke="#0C0C0C" strokeWidth="2.4"/><ellipse cx="143.2" cy="88.4" rx="7.7" ry="3.4" transform="rotate(-55.0 143.2 88.4)" fill="#1F8A46" stroke="#0C0C0C" strokeWidth="2.4"/><path d="M100.0 150.0 Q131.4 141.1 154.9 118.3" fill="none" stroke="#0F5528" strokeWidth="4.4" strokeLinecap="round"/><ellipse cx="114.4" cy="149.4" rx="14.4" ry="6.0" transform="rotate(14.0 114.4 149.4)" fill="#3AAE63" stroke="#0C0C0C" strokeWidth="2.4"/><ellipse cx="107.4" cy="140.5" rx="14.4" ry="6.0" transform="rotate(-90.0 107.4 140.5)" fill="#3AAE63" stroke="#0C0C0C" strokeWidth="2.4"/><ellipse cx="123.5" cy="145.4" rx="13.0" ry="5.5" transform="rotate(14.0 123.5 145.4)" fill="#1F8A46" stroke="#0C0C0C" strokeWidth="2.4"/><ellipse cx="117.2" cy="137.3" rx="13.0" ry="5.5" transform="rotate(-90.0 117.2 137.3)" fill="#1F8A46" stroke="#0C0C0C" strokeWidth="2.4"/><ellipse cx="132.2" cy="140.6" rx="11.6" ry="4.9" transform="rotate(14.0 132.2 140.6)" fill="#3AAE63" stroke="#0C0C0C" strokeWidth="2.4"/><ellipse cx="126.6" cy="133.4" rx="11.6" ry="4.9" transform="rotate(-90.0 126.6 133.4)" fill="#3AAE63" stroke="#0C0C0C" strokeWidth="2.4"/><ellipse cx="140.4" cy="135.1" rx="10.2" ry="4.3" transform="rotate(14.0 140.4 135.1)" fill="#1F8A46" stroke="#0C0C0C" strokeWidth="2.4"/><ellipse cx="135.5" cy="128.8" rx="10.2" ry="4.3" transform="rotate(-90.0 135.5 128.8)" fill="#1F8A46" stroke="#0C0C0C" strokeWidth="2.4"/><ellipse cx="148.3" cy="128.9" rx="8.8" ry="3.7" transform="rotate(14.0 148.3 128.9)" fill="#3AAE63" stroke="#0C0C0C" strokeWidth="2.4"/><ellipse cx="144.0" cy="123.4" rx="8.8" ry="3.7" transform="rotate(-90.0 144.0 123.4)" fill="#3AAE63" stroke="#0C0C0C" strokeWidth="2.4"/><ellipse cx="155.6" cy="121.9" rx="7.4" ry="3.1" transform="rotate(14.0 155.6 121.9)" fill="#1F8A46" stroke="#0C0C0C" strokeWidth="2.4"/><ellipse cx="152.0" cy="117.3" rx="7.4" ry="3.1" transform="rotate(-90.0 152.0 117.3)" fill="#1F8A46" stroke="#0C0C0C" strokeWidth="2.4"/><ellipse cx="154.9" cy="118.3" rx="7.7" ry="3.4" transform="rotate(-30.0 154.9 118.3)" fill="#1F8A46" stroke="#0C0C0C" strokeWidth="2.4"/>
            <rect x="74" y="204" width="20" height="46" rx="8" fill="#1F8A46" stroke="#0C0C0C" strokeWidth="5"/>
            <rect x="106" y="204" width="20" height="46" rx="8" fill="#1F8A46" stroke="#0C0C0C" strokeWidth="5"/>
            <path d="M66 244 q-8 10 4 16 l24 0 0 -16 Z" fill="#136A34" stroke="#0C0C0C" strokeWidth="5" strokeLinejoin="round"/>
            <path d="M106 244 l0 16 24 0 q12 -6 4 -16 Z" fill="#136A34" stroke="#0C0C0C" strokeWidth="5" strokeLinejoin="round"/>
            <path d="M70 206 Q100 198 130 206 L126 214 74 214 Z" fill="#1F8A46" stroke="#0C0C0C" strokeWidth="5" strokeLinejoin="round"/>
            <path d="M74 210 Q46 214 44 184" fill="none" stroke="#1F8A46" strokeWidth="16" strokeLinecap="round"/>
            <path d="M126 210 Q154 214 156 184" fill="none" stroke="#1F8A46" strokeWidth="16" strokeLinecap="round"/>
            <circle cx="44" cy="176" r="14" fill="#1F8A46" stroke="#0C0C0C" strokeWidth="5"/>
            <circle cx="156" cy="176" r="14" fill="#1F8A46" stroke="#0C0C0C" strokeWidth="5"/>
            <path d="M36 176 h16 M36 172 h15" stroke="#136A34" strokeWidth="2.5"/>
            <path d="M148 176 h16 M149 172 h15" stroke="#136A34" strokeWidth="2.5"/>
            <path d="M62 150 H138 L128 208 72 208 Z" fill="#FFFFFF" stroke="#0C0C0C" strokeWidth="6" strokeLinejoin="round"/>
            <g clipPath="url(#pot)"><g transform="rotate(-38 100 180)"><rect x="30" y="120" width="15" height="150" fill="#E5271C"/><rect x="60" y="120" width="15" height="150" fill="#E5271C"/><rect x="90" y="120" width="15" height="150" fill="#E5271C"/><rect x="120" y="120" width="15" height="150" fill="#E5271C"/><rect x="150" y="120" width="15" height="150" fill="#E5271C"/><rect x="180" y="120" width="15" height="150" fill="#E5271C"/></g></g>
            <path d="M62 150 H138 L128 208 72 208 Z" fill="none" stroke="#0C0C0C" strokeWidth="6" strokeLinejoin="round"/>
            <rect x="56" y="140" width="88" height="16" rx="6" fill="#E5271C" stroke="#0C0C0C" strokeWidth="5"/>
            <g transform="translate(100 176) scale(1.02)">
            <path d="M-30 -10 L-8 -2" stroke="#0C0C0C" strokeWidth="7" strokeLinecap="round"/>
            <path d="M30 -10 L8 -2" stroke="#0C0C0C" strokeWidth="7" strokeLinecap="round"/>
            <ellipse cx="-16" cy="6" rx="9" ry="8" fill="#fff" stroke="#0C0C0C" strokeWidth="3"/>
            <ellipse cx="16" cy="6" rx="9" ry="8" fill="#fff" stroke="#0C0C0C" strokeWidth="3"/>
            <circle cx="-13" cy="8" r="4" fill="#0C0C0C"/><circle cx="19" cy="8" r="4" fill="#0C0C0C"/>
            <path d="M-20 26 Q0 20 20 26 Q16 42 0 42 Q-16 42 -20 26 Z" fill="#7a1410" stroke="#0C0C0C" strokeWidth="4" strokeLinejoin="round"/>
            <path d="M-16 27 L-11 33 -6 27 -1 33 4 27 9 33 14 27" fill="#fff" stroke="#0C0C0C" strokeWidth="1.5"/>
          </g>
            <path d="M78.0 140.0 L78.0 124.2 L90.8 134.7 L100.0 118.0 L109.2 134.7 L122.0 124.2 L122.0 140.0 Z" fill="#FFC400" stroke="#0C0C0C" strokeWidth="3.1" strokeLinejoin="round"/><rect x="78.0" y="140.0" width="44.0" height="7.5" rx="2.6" fill="#FFC400" stroke="#0C0C0C" strokeWidth="3.1"/><circle cx="100.0" cy="126.4" r="4.0" fill="#E5271C" stroke="#0C0C0C" strokeWidth="1.6"/><circle cx="78.0" cy="124.2" r="2.6" fill="#FFFFFF" stroke="#0C0C0C" strokeWidth="1.4"/><circle cx="122.0" cy="124.2" r="2.6" fill="#FFFFFF" stroke="#0C0C0C" strokeWidth="1.4"/>
    </svg>
  ),
  // 🟢 O Xurupita — Xurupitas FC (denilson.stifler10/Denis). 09/09: arte NOVA do
  // dono, 334x440 no arquivo (a gosma verde de camisa e chuteira, braços cruzados,
  // pé na bola, pingando), então a largura sai da PROPORÇÃO REAL. Substituiu o
  // porco em SVG de 10/08.
  xurupitas_gosma: (
    <img src={xurupitasMascoteImg} height={176} width={Math.round(176 * 334 / 440)} alt="O Xurupita — Xurupitas FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 🐮 A Mimosa — Leite de Verdade FC (10/09). 291x440 no arquivo (a vaca de chapéu
  // de palha e óculos escuros, braços cruzados, pé na bola, latão e a placa do curral),
  // então a largura sai da PROPORÇÃO REAL.
  leiteverdade_vaca: (
    <img src={leiteDeVerdadeMascoteImg} height={176} width={Math.round(176 * 291 / 440)} alt="A Mimosa — Leite de Verdade FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 🧷 `porco` era a chave antiga (10/08) e pode estar num save/na linha do sócio
  // ainda não atualizada: aponta pra MESMA arte nova, nunca pra um buraco.
  porco: (
    <img src={xurupitasMascoteImg} height={176} width={Math.round(176 * 334 / 440)} alt="O Xurupita — Xurupitas FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 🧢 o MENINO DA TOUCA (Tôka10 — ofc.toka10) — ARTE RENOVADA em 16/09: touca
  // azul, oclinhos, bigode, piscadinha, joinha, camisa 10 e a bola do 10 no pé.
  // 248x440 no arquivo (era 156x300). A largura passou a sair da PROPORÇÃO REAL —
  // estava `width={92}` chumbado, que por sorte batia com a arte velha e ia
  // ESTICAR a nova.
  toka: (
    <img
      src={tokaMascoteImg}
      height={176}
      width={Math.round(176 * 248 / 440)}
      alt="Tôka10"
      style={{ flex: 'none', display: 'block', objectFit: 'contain' }}
    />
  ),
  // 🐝👑 a ABELHA COROADA (mascote do Sapekeiros FC — tiosapeka/@tiosapekagg, aprovado
  // 12/08): abelha/vespa coroada de asas abertas agarrando a bola. Arte própria do dono
  // (webp, gerada no estilo do escudo, fundo transparente). mascote_key = "sapek_abelha".
  sapek_abelha: (
    <img src={sapekAbelhaImg} height={176} width={Math.round(176 * 440 / 373)} alt="Abelha — Sapekeiros FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 🐍💨 a COBRA DO ARRUDA (mascote do Tricolor do Arruda — souzact12, aprovado
  // 16/08): a MESMA cobra que aparece no escudo, recortada dele (boné virado,
  // cachimbo fumegando, isqueiro na mão). Arte própria do dono; o recorte do
  // escudo de trás foi feito aqui. mascote_key = "cobra_arruda".
  // 🔁 10/09 (madrugada): a COBRA DA DINAMITE — boné tricolor, isqueiro, cartucheira,
  // bananas de dinamite e fogo no chão. 304x440 no arquivo.
  // 🧼 A 1ª prancha vinha com a cobra POR CIMA do escudo e da camisa (fumaça e cauda
  // sobrepostas, sem recorte honesto). O Diego pediu a arte SOZINHA e mandou de novo —
  // é esta. Fundo verde-ESCURO desta vez: a chave é por DISTÂNCIA da cor do fundo
  // (medida: fundo a ≤8 de distância, arte a ≥28), não pelo verde puro. Como o fundo
  // escuro TINGE o contorno preto do desenho (fio verde-musgo em volta), todo pixel em
  // que o verde lidera vira neutro — a arte não tem verde nenhum. Zero perda.
  cobra_arruda: (
    <img src={arrudaCobraImg} height={176} width={Math.round(176 * 304 / 440)} alt="Cobra Coral — Tricolor do Arruda FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 🃏⚫⚪ o CORINGA (mascote dos Coringas do Diniz — lucas_calefi, aprovado 16/08):
  // o coringa de camisa listrada preto e branco, com a bola no braço e a carta na
  // mão. Arte própria do dono (webp, fora do bundle). mascote_key = "coringa_diniz".
  coringa_diniz: (
    <img src={coringasMascoteImg} height={176} width={Math.round(176 * 248 / 320)} alt="O Coringa — Coringas do Diniz" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 🦅🩵 a ÁGUIA (mascote do Skyy FC — matheusncruz1, aprovado 17/08): a águia de
  // peito branco e asas azul-piscina, garras douradas, olhando de frente. Arte
  // própria do dono (webp, fora do bundle). mascote_key = "skyy_aguia".
  skyy_aguia: (
    <img src={skyyMascoteImg} height={176} width={Math.round(176 * 354 / 440)} alt="A Águia — Skyy FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 🧢💙💛 o BIGÃO (mascote dos Crias do Bigão — giovannecastro784, 17/08): o
  // próprio dono de boné, camisa azul e amarela, chutando a bola. Arte própria
  // do dono (webp, fora do bundle). mascote_key = "bigao".
  // 📍⚽ o PONTINHO (mascote do Futpoint FC — gfpicolo13, 19/08): bola de boné
  // dando joinha. Arte própria do dono (webp, fora do bundle).
  // SÓCIO, não batismo: o clube é o dele e não substitui time de CPU nenhum.
  // mascote_key = "futpoint_bola".
  // 🦆👑 O REI DO CAIS (mascote do Marreco FC — lucasigorbortoliniii, 19/09):
  // marreco de coroa, corrente de ouro e braços cruzados, com a placa "MARRECO É
  // ATITUDE" e a bola no pé. Arte do próprio dono; aqui só tiramos o fundo verde
  // chroma, cortamos no limite do desenho e reduzimos (na tela ele dá 176px).
  // 📏 321×440, 42,1 KB. mascote_key = "marreco_rei".
  marreco_rei: (
    <img src={marrecoMascoteImg} height={176} width={Math.round(176 * 321 / 440)} alt="O Rei do Cais — Marreco FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 🐆👑 A PANTERA (mascote do Pantera Negra FC — ericrabelo29, 20/09): o próprio
  // dono em uniforme preto e dourado de pantera, braços cruzados e o pé em cima
  // de uma bola-galáxia. Arte do próprio dono; aqui só tiramos o fundo verde
  // chroma, cortamos no limite do desenho e reduzimos (na tela ele dá 176px).
  // ⚠️ O MASCOTE DELE É A CENA INTEIRA, não só o boneco: o BALÃO de fala em cima
  //    ("se eu chuto com as duas? eu sou tridestro") e a PLAQUINHA de madeira
  //    embaixo, ao lado da bola ("joguei em 16 países, 14 continentes e 36
  //    galáxias"). Ordem do Diego (20/09): *"faltou a plaquinha com frase embaixo
  //    do mascote ao lado da bola e também em cima o balão com frase"*.
  //    Na primeira versão eu tinha jogado os dois fora achando que eram peça de
  //    post — eram identidade do clube. Arte que vem do dono: perguntar o que
  //    entra, não decidir por ele.
  // 📏 400×440, 40,6 KB. mascote_key = "pantera_negra".
  // ⚽🏴‍☠️ O PIRATA (mascote do Vasco SAF — brunnodeluca90, 24/09): o pirata de
  // chapéu com a cruz, óculos dourados e barba, apontando pra quem olha, com o saco
  // de dinheiro na mão e o pé em cima da bola e das pilhas de moedas e notas.
  // 📏 277×440, 40,0 KB. mascote_key = "vasco_pirata".
  vasco_pirata: (
    <img src={vascoSafMascoteImg} height={176} width={Math.round(176 * 277 / 440)} alt="O Pirata — Vasco SAF" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // ⭐🐺 O LOBO REI (mascote do Cruzeiro de Berretinho — weslleygomes749, 25/09): o lobo
  // azul de coroa, sentado no trono com a camisa 10, entre duas taças.
  // 📏 392×440, 42,8 KB. mascote_key = "cruzeiro_lobo_rei".
  cruzeiro_lobo_rei: (
    <img src={cruzeiroBerretinhoMascoteImg} height={176} width={Math.round(176 * 392 / 440)} alt="O Lobo Rei — Cruzeiro de Berretinho" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 🐓 O GALO DOIDO (mascote do El Mineiro — bastosmbc, 27/09): o galo de crista vermelha
  // com a camisa listrada em preto e branco, fazendo chifrinho com as duas mãos.
  // 📏 237×440, 44 KB. mascote_key = "el_mineiro_galo_doido".
  el_mineiro_galo_doido: (
    <img src={elMineiroMascoteImg} height={176} width={Math.round(176 * 237 / 440)} alt="O Galo Doido — El Mineiro" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 😈 O DIABO (mascote do Vieira FC — felipe.vrod10, 03/10): o diabo vermelho de chifres e
  // tridente, agachado com a garra em cima da bola. Arte do próprio dono.
  // 📏 258×440, 45 KB — é ALTO, então a altura fica em 176. mascote_key = "vieira_diabo".
  // 👑 O REI K9 (mascote do K9 FC — kelvinoliveiraandradeenunes, 06/10): o próprio camisa 9 de coroa,
  // braços cruzados e braçadeira de capitão, entre as duas taças, pisando no gelo. Arte do próprio dono.
  // Diego (06/10): a 1ª versão (só o jogador, sem taças/gelo) ficou *"horrível"* — a cena inteira é a mascote.
  // O braço da braçadeira passa por cima do escudo na prancha: recortado fora do círculo do escudo.
  // 📏 325×440, 44 KB (arte nova de 23/10) — a altura fica em 176. mascote_key = "k9_rei".
  // 🦅 O URUBU MALVADÃO (mascote do Mengão Malvadão — atilasoaresjr21, 06/10): o urubu de coroa e camisa
  // rubro-negra, braços cruzados, pisando no porco. A cena inteira é a mascote (régua do K9, 06/10). Arte do dono.
  // 📏 330×440, 41 KB — a altura fica em 176. mascote_key = "mengao_urubu".
  mengao_urubu: (
    <img src={mengaoMascoteImg} height={176} width={Math.round(176 * 330 / 440)} alt="O Urubu Malvadão — Mengão Malvadão" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 🐓👑 O GALO REI (mascote do Le Prince FC — henriquejunger07, 08/10): o galo de coroa e manto real,
  // apontando o dedo, surfando em cima do lobo azul. A cena inteira é a mascote. Arte do próprio dono.
  // 📏 333×440, ≤45 KB — a altura fica em 176. mascote_key = "leprince_galo_rei".
  // 🟢 O VERISSIMO (mascote do ComVerissimo FC — cesar.verissimo27, 15/10): o próprio dono em caricatura, boné
  // virado, camisa verde nº 10 apontando pra frente e o pé em cima da bola. Arte do dono.
  // 📏 241×440, 37 KB — altura 176. mascote_key = "comverissimo".
  comverissimo: (
    <img src={comverissimoMascoteImg} height={176} width={Math.round(176 * 241 / 440)} alt="O Verissimo — ComVerissimo FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 😈 A DIABINHA (mascote do Wen Milan B — vittor@tidex, 17/10): a diabinha de chifres, rabo de coração e língua de fora,
  // de uniforme listrado vermelho e preto, sentada na bola. Arte do dono. Nome confirmado pelo Diego (17/10).
  // 📏 250×440, 37 KB — altura 176. mascote_key = "wenmilan_diaba".
  wenmilan_diaba: (
    <img src={wenMilanMascoteImg} height={176} width={Math.round(176 * 250 / 440)} alt="A Diabinha — Wen Milan B" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 🤠 O CUIUDO (mascote do Cuiudos FC — matheussoaresg2018, 17/10): o boiadeiro de chapéu, óculos escuros e corrente de
  // ouro, camisa azul e calça branca, segurando o cartaz "Só os Cuiudos FC". Arte do dono.
  // 📏 267×440, 39 KB — altura 176. mascote_key = "cuiudos".
  cuiudos: (
    <img src={cuiudosMascoteImg} height={176} width={Math.round(176 * 267 / 440)} alt="O Cuiudo — Cuiudos FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 🦁 O LEÃO DA MASSA (mascote do Chelsão da Massa FC — ccaonta, 16/10): o leão azul de turbante branco, capa e roupa
  // azul com dourado, braços cruzados e a faixa "Proerd" na cintura. Arte do dono.
  // 📏 297×440, 44 KB — altura 176. mascote_key = "chelsao_leao".
  chelsao_leao: (
    <img src={chelsaoMascoteImg} height={176} width={Math.round(176 * 297 / 440)} alt="O Leão da Massa — Chelsão da Massa FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 🧤 O GOLEIRO (mascote do Lulubaba FC — lucasfonseca363, 29/10): o goleiro de cabelo platinado voando na bola, de uniforme
  // amarelo e preto e luvas com coroa, numa explosão de tinta verde e amarela. Arte do próprio dono. 📏 440×351, 42 KB — altura 176.
  // mascote_key = "lulubaba_goleiro".
  // 🏛️ O PRESIDENTE (mascote do Piranhão FC — bruno.cunha2007, 29/10): o Presidente ajoelhado no gramado comemorando de punho
  // cerrado, de camisa alvinegra e luvas com coroa. Arte do próprio dono. 📏 407×440, 44 KB — altura 176. mascote_key = "piranhao_presidente".
  piranhao_presidente: (
    <img src={piranhaoMascoteImg} height={176} width={Math.round(176 * 407 / 440)} alt="O Presidente — Piranhão FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 🎩 O PAIZÃO (mascote do Paizão FC — enzocromero9, 30/10): o Paizão de uniforme preto e dourado apontando, com o pé na bola
  // da coroa e a taça-cartola do Cartola na mão. Arte do próprio dono. 📏 258×440, 19 KB — altura 176. mascote_key = "paizao_cartola".
  // 👑 O MONARCA (mascote do Monarca Tricolor — danieltorresreus, 05/11): o goleiro-rei de preto, vermelho e branco, camisa 01 e
  // braçadeira de capitão, com a capa vermelha de arminho e a bola debaixo do braço. Arte do próprio dono. 📏 391×440, 39 KB — altura
  // 176. mascote_key = "monarca_rei".
  // 😴 O GOTI (mascote do Goti FC — klebim877, 11/11): o próprio dono de venda nos olhos, relaxado no trono vermelho, camisa 22
  // tricolor, pé na bola com a coroa. Arte do próprio dono. 📏 270×440, 42 KB — altura 176. mascote_key = "goti_rei".
  goti_rei: (
    <img src={gotiMascoteImg} height={176} width={Math.round(176 * 270 / 440)} alt="O Goti — Goti FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 🌭 O REI CALABRESA (mascote do Calabresos FC — silviovicente87, 11/11): a calabresa musculosa de coroa, óculos dourados e capa
  // de arminho, braços cruzados, com o calção do clube. Arte do próprio dono. 📏 281×440, 40 KB — altura 176. mascote_key = "calabresos_rei".
  calabresos_rei: (
    <img src={calabresosMascoteImg} height={176} width={Math.round(176 * 281 / 440)} alt="O Rei Calabresa — Calabresos FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 🎮 O STREAMER (mascote do Double Duo FC — doublecontatocomercial, 09/11): o próprio dono, de braços cruzados com o uniforme
  // preto e roxo nº10 e o fone no pescoço, na frente do setup de stream (redes, monitor com o campinho, prancheta e o livro do
  // Leilão Legends). Arte do próprio dono. 📏 339×440, 43 KB — altura 176. mascote_key = "doubleduo_streamer".
  doubleduo_streamer: (
    <img src={doubleduoMascoteImg} height={176} width={Math.round(176 * 339 / 440)} alt="O Streamer — Double Duo FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  monarca_rei: (
    <img src={monarcaMascoteImg} height={176} width={Math.round(176 * 391 / 440)} alt="O Monarca — Monarca Tricolor" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  paizao_cartola: (
    <img src={paizaoMascoteImg} height={176} width={Math.round(176 * 258 / 440)} alt="O Paizão — Paizão FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 🐆 O PUMA (mascote do Milan Recifense — danicorreafilho, 05/11): o puma preto de manchas roxas (palavras do dono no pedido)
  // agachado, garras de fora, rachando o chão. Arte do próprio dono. 📏 400×399, 44 KB — altura 176. mascote_key = "puma_milan".
  puma_milan: (
    <img src={milanRecifenseMascoteImg} height={176} width={Math.round(176 * 400 / 399)} alt="O Puma — Milan Recifense" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 👑 O PRÍNCIPE (mascote do Príncipe Rubro Negro — pedroglima50, 02/11): o príncipe de cabelo vermelho de uniforme rubro-negro,
  // apontando, numa explosão de raios vermelhos. Arte do próprio dono. 📏 351×440, 44 KB — altura 176 (arte nova 02/11: o cabelo vinha cortado em cima). mascote_key = "principe_rubronegro".
  principe_rubronegro: (
    <img src={principeMascoteImg} height={176} width={Math.round(176 * 351 / 440)} alt="O Príncipe — Príncipe Rubro Negro" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  lulubaba_goleiro: (
    <img src={lulubabaMascoteImg} height={176} width={Math.round(176 * 440 / 342)} alt="O Goleiro — Lulubaba FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 🐶 O PITBULL (mascote do dSouza FC — alexandre12cdm, 28/10): o pitbull de boné e moletom dSouza FC carregando os quadros
  // das lendas, com as caixas da loja dele. Arte do próprio dono. 📏 398×440, 32 KB — altura 176. mascote_key = "dsouza_pitbull".
  // 🐐👑 O CABRITIIIN (mascote do Cabritiiin F.C — lucassaboia14, 13/11): o bode de coroa e óculos escuros, braços cruzados,
  // pé em cima da bola, camisa 10 listrada. Arte do próprio dono. 📏 300×440, 40 KB — altura 176. mascote_key = "cabritiiin_bode".
  // 🎮👑 O REFFATTI (mascote do Reffatti FC — leoreffattig, 15/11): o streamer de boné, fone verde e moletom do clube, apontando,
  // controle na mão e tênis de coroa. Arte do próprio dono. 📏 291×440, 36 KB — altura 176. mascote_key = "reffatti_gamer".
  reffatti_gamer: (
    <img src={reffattiMascoteImg} height={176} width={Math.round(176 * 291 / 440)} alt="O Reffatti — Reffatti FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 🧔⚽ O VOVÔ GIGANTE (mascote do História dos Gigantes — will.a.n, 16/11): vovô de boina e suspensório, braços abertos, pé na bola
  // de capotão. Arte do próprio dono. 📏 440×432, 41 KB — altura 176 (sombra do chão tirada). mascote_key = "hgigantes_vovo".
  hgigantes_vovo: (
    <img src={hgigantesMascoteImg} height={176} width={Math.round(176 * 440 / 432)} alt="O Vovô Gigante — História dos Gigantes" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 👑⚫ O REI (mascote do Ceará SP Club — lucasnicodemosqq, 19/11): o jogador de camisa listrada preta e branca, camisa 9, mostrando
  // os bíceps. Arte do próprio dono. 📏 219×440, 31 KB — altura 176. mascote_key = "cearasp_rei".
  // 👑🦡 O TEXUGO REI (mascote do Império FC — leodicasttro, 20/11): o texugo do mel de coroa e manto de arminho, braços cruzados,
  // com o uniforme branco, preto e dourado. Arte do próprio dono. 📏 236×440, 39 KB — altura 176. mascote_key = "imperio_texugo".
  imperio_texugo: (
    <img src={imperioMascoteImg} height={176} width={Math.round(176 * 236 / 440)} alt="O Texugo Rei — Império FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),  // ⚫⚓ O CRAQUE TUNALDO (mascote do Tunaldo FC — faertes9, 22/11): o próprio Tunaldo de boné dos Gaviões, dedo pro alto,
  // correndo com o uniforme preto e a camisa 9. Arte do próprio dono. 📏 196×440, 25 KB — altura 176. mascote_key = "tunaldo_craque".
  tunaldo_craque: (
    <img src={tunaldoMascoteImg} height={176} width={Math.round(176 * 196 / 440)} alt="O Craque Tunaldo — Tunaldo FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 🐸👑 O PERERECÃO (mascote do Pirituba SF — pedrosilveira0810, Fundador de 23/11): o sapo azul de boné rosa virado, agachado na
  // POSE DE SAPO (pedido do Diego, 23/11), com a camisa e o calção azul e rosa. Arte do próprio dono. 📏 424×440, 44 KB — altura 176. mascote_key = "pirituba_pererecao".
  // 👑🍷 O PENSADOR (mascote do Femininos FC — matheusferrettia, Fundador de 02/12): o boleiro de cabelo platinado, mão no queixo,
  // manto vermelho, sentado no barril com o pé na bola. Arte do próprio dono. 📏 275×440, 39 KB — altura 176. mascote_key = "femininos_pensador".
  // 🎩🐇 A ALICE (mascote do Daddy & Alice in Borderland — mickael.mearepresentacoes, Fundador nº33): a menina de cachos e laço azul,
  // vestido azul de avental com o ♠, meia listrada, piscando e apontando, com o pé na bola. Arte do dono. 📏 234×440, 39 KB — altura 176. mascote_key = "daddyalice_alice".
  daddyalice_alice: (
    <img src={daddyaliceMascoteImg} height={176} width={Math.round(176 * 234 / 440)} alt="Alice — Daddy & Alice in Borderland" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 🦅💚 A ÁGUIA DO SCA (mascote do Sporting Alagoas — marcelinho77augusto77, Batismo de 11/12): águia branca de asas verdes, braços
  // dourados bombados, punho erguido, camisa listrada verde do SCA e o pé em cima da bola. Arte do dono. 📏 327×440, 44 KB — altura 176. mascote_key = "sportingalagoas_aguia".
  sportingalagoas_aguia: (
    <img src={sportingAlagoasMascoteImg} height={176} width={Math.round(176 * 327 / 440)} alt="Águia do SCA — Sporting Alagoas" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  femininos_pensador: (
    <img src={femininosMascoteImg} height={176} width={Math.round(176 * 275 / 440)} alt="O Pensador — Femininos FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 🐷💚 O GOBATO (mascote do Vila Yolanda FC — vf291204, Fundador de 30/11): o porco verde bombado de punho erguido, camisa verde
  // do Palmeiras Vila Yolanda e o pé em cima da bola na pedra. Arte do próprio dono. 📏 275×440, 41 KB — altura 176. mascote_key = "vilayolanda_gobato".
  vilayolanda_gobato: (
    <img src={vilayolandaMascoteImg} height={176} width={Math.round(176 * 275 / 440)} alt="Gobato — Vila Yolanda FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 🎸👑 APENAS UM BETO (mascote do Sport Clube Betasso — caiomooca2013, Fundador de 23/11): o próprio Beto de boné preto, tomando a
  // lata, violão nas costas, pé em cima da bola, com o uniforme grená camisa 10. Arte do próprio dono. 📏 220×440, 36 KB — altura 176. mascote_key = "betasso_beto".
  betasso_beto: (
    <img src={betassoMascoteImg} height={176} width={Math.round(176 * 220 / 440)} alt="Apenas um Beto — Sport Clube Betasso" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  pirituba_pererecao: (
    <img src={piritubaMascoteImg} height={176} width={Math.round(176 * 424 / 440)} alt="Pererecão — Pirituba SF" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),

  cearasp_rei: (
    <img src={cearaspMascoteImg} height={176} width={Math.round(176 * 219 / 440)} alt="O Rei — Ceará SP Club" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 🐆👑 A PANTERA (mascote do Lavras FC — hugopereirabrito, 16/11): pantera negra de braços cruzados, uniforme preto e dourado
  // com coroa. Arte do próprio dono. 📏 219×440, 27 KB — altura 176 (sombra do chão tirada). mascote_key = "lavras_pantera".
  lavras_pantera: (
    <img src={lavrasMascoteImg} height={176} width={Math.round(176 * 219 / 440)} alt="A Pantera" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 🦁🇧🇷 O LEÃO DA TUF (mascote do Leões da Tuf EC — sergioricardocf16, 14/11): o leão de boné virado e moletom do clube, fazendo
  // o L, encostado no caixão. Arte do próprio dono. 📏 337×440, 43 KB — altura 176. mascote_key = "leoestuf_leao".
  leoestuf_leao: (
    <img src={leoestufMascoteImg} height={176} width={Math.round(176 * 337 / 440)} alt="O Leão da Tuf — Leões da Tuf EC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 🧤👑 O PAREDÃO (mascote do Duarte FC — luizfelipeduarte212, 18/11): o goleiro camisa 1 caído de lado, defendendo com o PÉ
  // pro alto (a pose da defesa do Victor que o dono pediu). Arte do próprio dono. 📏 440×335, 41 KB — é LARGO, então a largura
  // fica em 176. mascote_key = "duarte_paredao".
  // 👁️👑 O ATORMENTADOR (mascote do Obelisko FC — felipefazzio, 18/11): o colosso de armadura azul, garra estendida pra frente.
  // Arte do próprio dono. 📏 374×440, 43 KB — altura 176. mascote_key = "obelisko_atormentador".
  // 🦊👑 A RAPOSA CABULOSA (mascote do Cabuloso JP — rafaelazevedo455, 21/11): a raposa de braços cruzados, pé em cima da bola,
  // com o uniforme azul das estrelas. Arte do próprio dono. 📏 172×440, 32 KB — altura 176. mascote_key = "cabuloso_raposa".
  cabuloso_raposa: (
    <img src={cabulosoMascoteImg} height={176} width={Math.round(176 * 172 / 440)} alt="A Raposa Cabulosa — Cabuloso JP" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  obelisko_atormentador: (
    <img src={obeliskoMascoteImg} height={176} width={Math.round(176 * 374 / 440)} alt="O Atormentador — Obelisko FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  duarte_paredao: (
    <img src={duarteMascoteImg} width={176} height={Math.round(176 * 335 / 440)} alt="O Paredão — Duarte FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  cabritiiin_bode: (
    <img src={cabritiiinMascoteImg} height={176} width={Math.round(176 * 300 / 440)} alt="O Cabritiiin — Cabritiiin F.C" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  dsouza_pitbull: (
    <img src={dsouzaMascoteImg} height={176} width={Math.round(176 * 398 / 440)} alt="O Pitbull — dSouza FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 🦁 O LEÃO (mascote do Vila Esporte Clube — oluisantonio.contato, 27/10): o leão de juba preta e branca, de uniforme listrado
  // preto e branco com o escudo VEC, em posição de ataque. Arte do próprio dono. 📏 401×440, ≤45 KB — altura 176. mascote_key = "vila_leao".
  vila_leao: (
    <img src={vilaMascoteImg} height={176} width={Math.round(176 * 401 / 440)} alt="O Leão — Vila Esporte Clube" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 🐐 O BODE REI (mascote do Neymar FC — sheeryarie772, 21/10): o bode de chifre dourado com a manta do monograma NJ,
  // com o craque de uniforme creme nº 10 sentado nele e a bola de pé. A cena inteira é a mascote. Arte do próprio dono.
  // 📏 440×415, ≤45 KB — altura 176 (é mais larga que alta). mascote_key = "neymarfc_bode".
  neymarfc_bode: (
    <img src={neymarfcMascoteImg} height={176} width={Math.round(176 * 440 / 415)} alt="O Bode Rei — Neymar_FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 🐰 O LABUBU (mascote do Labubu FC — caelborba, 14/10): o bichinho de pelo preto, orelhas de coelho e olhos de
  // cores diferentes, com o uniforme branco nº 10 e a bola debaixo do braço. Arte do próprio dono.
  // 📏 252×440, ≤45 KB — altura 176. mascote_key = "labubu".
  labubu: (
    <img src={labubuMascoteImg} height={176} width={Math.round(176 * 252 / 440)} alt="O Labubu — Labubu FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 💴 O NINJA (mascote do Rossini Money — luizeduardorossini0013, 12/10): o ninja de bandana agachado no pilar
  // "金の道", entre corvos, lua vermelha e pilhas de dinheiro. A cena inteira é a mascote. Arte do próprio dono.
  // 📏 295×440, ≤45 KB — altura 176. mascote_key = "rossini_ninja".
  rossini_ninja: (
    <img src={rossiniMascoteImg} height={176} width={Math.round(176 * 295 / 440)} alt="O Ninja — Rossini Money" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 🥊 O LUTADOR (mascote do Inter Vale FC — marcus.viniciuslopessantos79, 12/10): o lutador de muay thai,
  // careca, tapa-olho e cicatriz, mãos enfaixadas, em cima da pedra "DISCIPLINA FORÇA VALE". A cena inteira é a
  // mascote. Arte do próprio dono. 📏 322×440, ≤45 KB — altura 176. mascote_key = "intervale_lutador".
  intervale_lutador: (
    <img src={intervaleMascoteImg} height={176} width={Math.round(176 * 322 / 440)} alt="O Lutador — Inter Vale FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 😜 O ARROGANTCHI (mascote do Arrogantchi FC — heitormonaco98, 08/10): o boleiro de boné pra trás, língua de
  // fora, com a boneca "Mavie" no colo e a bola no pé ("pra que jogar a bola na Mavie?"). A cena inteira é a
  // mascote. Arte do próprio dono. 📏 299×440, ≤45 KB — altura 176. mascote_key = "arrogantchi_boleiro".
  arrogantchi_boleiro: (
    <img src={arrogantchiMascoteImg} height={176} width={Math.round(176 * 299 / 440)} alt="O Arrogantchi — Arrogantchi FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  leprince_galo_rei: (
    <img src={leprinceMascoteImg} height={176} width={Math.round(176 * 333 / 440)} alt="O Galo Rei — Le Prince FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  k9_rei: (
    <img src={k9MascoteImg} height={176} width={Math.round(176 * 325 / 440)} alt="O Rei K9 — K9 FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  vieira_diabo: (
    <img src={vieiraMascoteImg} height={176} width={Math.round(176 * 258 / 440)} alt="O Diabo — Vieira FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 🦅 O GAVIÃO (mascote do Gaviões SCCP — kauealves584, 02/10): o gavião preto e branco de
  // asas abertas, gritando, com a bandeira listrada "GAVIÕES SCCP" nas garras. Arte do dono.
  // 📏 224×440, 36 KB — é ALTO, então a altura fica em 176. mascote_key = "gavioes_gaviao".
  gavioes_gaviao: (
    <img src={gavioesMascoteImg} height={176} width={Math.round(176 * 224 / 440)} alt="O Gavião — Gaviões SCCP" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 🔴 O SACI (mascote do Guimarães SCI — jadriovani, 02/10): de gorro vermelho e cachimbo,
  // uniforme vermelho do clube, numa perna só levantando a terra. Arte do próprio dono.
  // 📏 320×440, 41 KB — é ALTO, então a altura fica em 176. mascote_key = "guimaraes_saci".
  guimaraes_saci: (
    <img src={guimaraesMascoteImg} height={176} width={Math.round(176 * 320 / 440)} alt="O Saci — Guimarães SCI" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 👒 O MADRUGA (mascote do Real Madruga — luck.45, 02/10): o boleiro de chapéu de
  // pescador e bigodão, uniforme branco do clube, encostado no barril, com o jornal
  // de "VAGAS DE EMPREGO" no chão de pedra. Arte do próprio dono.
  // 📏 440×416, 43,5 KB — é LARGO, então a largura fica em 176 e a altura sai da
  // proporção real. mascote_key = "madruga_boleiro".
  madruga_boleiro: (
    <img src={madrugaMascoteImg} width={176} height={Math.round(176 * 416 / 440)} alt="O Madruga — Real Madruga" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 🦈🔴⚪ O TUBARÃO (mascote do Julia Barranquila — dondeestasleomessi10, 24/09):
  // tubarão de óculos espelhado dourado, camisa listrada do clube, tênis azul e a
  // bola suja do lado. Arte do próprio dono (a 2ª que ele mandou, a que vale).
  // 📏 440×366, 43,7 KB — é LARGO, então o lado maior (a largura) fica em 176 e a
  // altura sai da proporção real. O tufo de grama embaixo dos tênis foi apagado.
  // mascote_key = "julia_tubarao".
  julia_tubarao: (
    <img src={juliaMascoteImg} width={176} height={Math.round(176 * 366 / 440)} alt="O Tubarão — Julia Barranquila" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 🦅🔴⚫ A FABULOSA (mascote do Fabulous EC — koeppfabio, 23/09): a águia
  // vermelha e preta de asas abertas, a garra fincada na bola e os cacos de pedra
  // saltando do impacto. Arte do próprio dono.
  // 📏 311×440, 42,0 KB. mascote_key = "fabulous_aguia".
  fabulous_aguia: (
    <img src={fabulousMascoteImg} height={176} width={Math.round(176 * 311 / 440)} alt="A Fabulosa — Fabulous EC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 🔵⚫⚪ O GAÚCHO (mascote do Grêmio FBPA — danieldias11, 21/09): o gaúcho de
  // chapéu com pena, bigode, manto rasgado com o nome do clube e o pé na bola
  // com o mapa do RS. Arte do próprio dono.
  // 📏 252×440, 41,7 KB. mascote_key = "gremio_gaucho".
  gremio_gaucho: (
    <img src={gremioMascoteImg} height={176} width={Math.round(176 * 252 / 440)} alt="O Gaúcho — Grêmio FBPA" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  pantera_negra: (
    <img src={panteraMascoteImg} height={176} width={Math.round(176 * 400 / 440)} alt="A Pantera — Pantera Negra FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 🔁 O PONTINHO GANHOU ARTE NOVA em 19/09 (mesma personagem, desenho refeito
  // pelo dono): bola de boné virado, moletom preto e dourado, joinha e a plaquinha
  // de play na mão, com o pé em cima da bola.
  // ⚠️ SAIU DA ARTE o símbolo da NIKE das duas chuteiras (`scripts/tira-marcas-
  //    futpoint.py`): é marca de outra empresa e ia dentro do arquivo que TODO
  //    jogador baixa. O que ficou é a chuteira preta, o friso e as travas douradas.
  // 📏 285×440, 39,0 KB. mascote_key segue "futpoint_bola".
  futpoint_bola: (
    <img src={futpointMascoteImg} height={176} width={Math.round(176 * 285 / 440)} alt="O Pontinho — Futpoint FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  bigao: (
    <img src={bigaoMascoteImg} height={176} width={Math.round(176 * 319 / 440)} alt="O Bigão — Crias do Bigão" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 🤡🟡⚫ o PALHAÇO (mascote do Nata de SP — pedrinhocamisa8, aprovado 17/08):
  // arte própria do dono (webp, fora do bundle). mascote_key = "nata_palhaco".
  // 🐶 São Luiz FC — o pitbull de uniforme preto. O Diego escolheu a SEGUNDA arte
  // que o dono mandou (o bicho sozinho, de regata e short pretos), não a do
  // conjunto. mascote_key = "saoluiz_pitbull". 267x440 no arquivo.
  saoluiz_pitbull: (
    <img src={saoluizMascoteImg} height={176} width={Math.round(176 * 267 / 440)} alt="Luizão — São Luiz FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 🐺 Papão United Madrid — o lobo chifrudo de faixa azul e branca.
  // arte própria do dono (webp, fora do bundle). mascote_key = "papao_lobo".
  // 281x440 no arquivo — o TRIDENTE conta na largura, por isso ele é mais largo
  // que os outros mascotes. Veio da 2ª arte que o dono mandou (peças separadas,
  // fundo branco): a 1ª tinha um bloco quadriculado colado no corpo e o Diego
  // reprovou. Aqui é a fera inteira, sem remendo.
  // 🦁 Leão da Estradinha (jorgericardo777) — leão de camisa 1913 com a bola.
  // Rebatismo do Império Samambaia (23/08); a samambaia coroada em SVG fica
  // (regra 6: os SVGs antigos não nascem mais, mas ficam onde estão).
  leao_estradinha: (
    <img src={leaoEstradinhaMascoteImg} height={176} width={Math.round(176 * 370 / 440)} alt="O Leão — Leão da Estradinha" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 🦜 Al Takahdao FC — papagaio de boné e avental de mercado, polegar pra cima.
  // arte própria do dono (webp, fora do bundle). mascote_key = "takahdao_papagaio".
  takahdao_papagaio: (
    <img src={takahdaoMascoteImg} height={176} width={Math.round(176 * 269 / 440)} alt="O Papagaio — Al Takahdao FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 🧦 Jurubeba FC — a meia amarela de óculos escuros, sorriso de canto, pé na
  // bola, apontando pra você. Arte própria do dono (webp, fora do bundle).
  // 202x440 no arquivo. mascote_key = "jurubeba_meia".
  // 🐉 O DragonBola — Corporação Capsule FC (contatovegetta14, 03/09). 260x440 no
  // arquivo, então a largura sai da PROPORÇÃO REAL (nunca width={size} chutado).
  stocco_lobo: (
    <img src={stoccoMascoteImg} height={176} width={Math.round(176 * 263 / 440)} alt="O Relâmpago — Stocco FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 🐟 O Bagre — Bagres 1993 (caiohcris, 06/09). 244x440 no arquivo, então a
  // largura sai da PROPORÇÃO REAL (nunca width={size} chutado).
  bagres_bagre: (
    <img src={bagresMascoteImg} height={176} width={Math.round(176 * 244 / 440)} alt="O Bagre — Bagres 1993" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 🪟 O Cristal — Vidraceiro FC (guiouriques, 05/09). 208x440 no arquivo, então a
  // largura sai da PROPORÇÃO REAL (nunca width={size} chutado).
  vidraceiro_vidro: (
    <img src={vidraceiroMascoteImg} height={176} width={Math.round(176 * 208 / 440)} alt="O Cristal — Vidraceiro FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 🎮 O Sistematizado — Sistematizados FC (gaancaxd, 07/09). 271x440 no arquivo,
  // então a largura sai da PROPORÇÃO REAL (nunca width={size} chutado).
  sistematizados_streamer: (
    <img src={sistematizadosMascoteImg} height={176} width={Math.round(176 * 271 / 440)} alt="O Sistematizado — Sistematizados FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 🐓 O Galo — Briga de Galo FC (pedrovianacarneiroq, 08/09, 2ª prancha). 272x440
  // no arquivo, então a largura sai da PROPORÇÃO REAL (nunca width={size} chutado).
  // Galo de crista vermelha, bico aberto, camisa listrada e punhos fechados.
  // 🔊 O Selecta — Bonança SSFC (duselecta, 09/09). 247x440 no arquivo, então a
  // largura sai da PROPORÇÃO REAL (nunca width={size} chutado). Jogador de braços
  // cruzados com o paredão de caixas de som no lugar da cabeça.
  bonanca_selecta: (
    <img src={bonancaMascoteImg} height={176} width={Math.round(176 * 247 / 440)} alt="O Selecta — Bonança SSFC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 🎙️ O D10 — Fala D10 (diegohdsf, 09/09). 238x440 no arquivo, então a largura
  // sai da PROPORÇÃO REAL (nunca width={size} chutado). É a caricatura do próprio
  // dono, de megafone e camisa 10, com o pé na bola.
  falad10_d10: (
    <img src={falaD10MascoteImg} height={176} width={Math.round(176 * 238 / 440)} alt="O D10 — Fala D10" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 🙏 O Anjo — Só Deus Sabe FC (09/09). 404x440 no arquivo (a cena é LARGA: anjo
  // de joelhos, asas abertas, gol e bola atrás), então a largura sai da
  // PROPORÇÃO REAL (nunca width={size} chutado).
  sodeussabe_anjo: (
    <img src={soDeusSabeMascoteImg} height={176} width={Math.round(176 * 404 / 440)} alt="O Anjo — Só Deus Sabe FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 🐟📉 O Bagre Investidor — Bagres de Wall Street FC (09/09). 311x440 no
  // arquivo (a cena é LARGA: o bagre de terno sentado no caixote, bola, placas e
  // dinheiro no chão), então a largura sai da PROPORÇÃO REAL (nunca width chutado).
  bagreswallst_bagre: (
    <img src={bagresWallStMascoteImg} height={176} width={Math.round(176 * 311 / 440)} alt="O Bagre Investidor — Bagres de Wall Street FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  brigadegalo_galo: (
    <img src={brigaDeGaloMascoteImg} height={176} width={Math.round(176 * 272 / 440)} alt="O Galo — Briga de Galo FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 😇 Marcos — São Marcos Antônio FC (marcomak03, 13/09). 297x440 no arquivo,
  // então a largura sai da PROPORÇÃO REAL (nunca width={size} chutado). A mascote é o
  // próprio Marcos: o goleiro de auréola ajoelhado apontando pro céu, com o porquinho
  // de auréola do lado.
  saomarcos_porco: (
    <img src={saoMarcosAntonioMascoteImg} height={176} width={Math.round(176 * 297 / 440)} alt="Marcos — São Marcos Antônio FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 👑 O Siuuu — Internacional de Madrid (matheusstefanello372, 14/09). 364x440 no
  // arquivo, então a largura sai da PROPORÇÃO REAL (nunca width={size} chutado).
  // A chave é `internacional_siuuu` porque já está gravada no banco (esc_socios.mascote_key).
  internacional_siuuu: (
    <img src={interMadridMascoteImg} height={176} width={Math.round(176 * 364 / 440)} alt="O Siuuu — Internacional de Madrid" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 🥊 O Raiva — Raiva Cajuri FC (feliperamiro0501, 16/09). 392x440 no arquivo, então a
  // largura sai da PROPORÇÃO REAL (nunca width={size} chutado). O lutador mascarado
  // voando — E O RINGUE VAI JUNTO: ordem do Diego, *"a corda do ringue faz parte do
  // mascote q tá pulando"*. Ele está se jogando da quina do ringue; separar os dois
  // deixaria o bicho pulando do nada.
  raivacajuri_lutador: (
    <img src={raivaCajuriMascoteImg} height={176} width={Math.round(176 * 392 / 440)} alt="O Raiva — Raiva Cajuri FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 👑🦁 O Rei — Rei da Bola FC (caiobegnamii, 16/09). 440x404 no arquivo, então a
  // largura sai da PROPORÇÃO REAL (nunca width={size} chutado). O leão branco coroado,
  // de manto vermelho, com o pé na bola em cima da pedra.
  // 🪚 O recorte deste teve que ser CURVO: na prancha do dono a camisa fica coladinha no
  // mascote e a distância entre os dois MUDA com a altura (em y=460 o vão está em x≈950,
  // em y=780 em x≈1048). O primeiro corte foi uma linha reta e o Diego pegou na hora:
  // *"tem manga da camisa aparecendo no mascote e também saiu parte da manga da camisa"*.
  // Agora o corte acompanha o vão de verde linha por linha — e por isso o mascote ficou
  // MAIS LARGO que na 1ª tentativa: a capa e a pedra estavam sendo comidas junto.
  reidabola_leao: (
    <img src={reiDaBolaMascoteImg} height={176} width={Math.round(176 * 440 / 404)} alt="O Rei — Rei da Bola FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 🪩 O Bailão — Inter de Bailão (matheus223lms, 14/09). 232x440 no arquivo, então a
  // largura sai da PROPORÇÃO REAL (nunca width={size} chutado). A bola de espelho de
  // chapéu-bucket e corrente de ouro, com o pé na bola.
  bailao_espelho: (
    <img src={interBailaoMascoteImg} height={176} width={Math.round(176 * 232 / 440)} alt="O Bailão — Inter de Bailão" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 🌑 O Eclipse — Nova Eclipse FC (jh9415474, 07/09). 245x440 no arquivo, então a
  // largura sai da PROPORÇÃO REAL (nunca width={size} chutado).
  novaeclipse_eclipse: (
    <img src={novaEclipseMascoteImg} height={176} width={Math.round(176 * 245 / 440)} alt="O Eclipse — Nova Eclipse FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 🐂 O Boss — Final Boss FC (gustavo99828, 05/09). 221x440 no arquivo, então a
  // largura sai da PROPORÇÃO REAL (nunca width={size} chutado).
  finalboss_touro: (
    <img src={finalBossMascoteImg} height={176} width={Math.round(176 * 221 / 440)} alt="O Boss — Final Boss FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  capsule_dragao: (
    <img src={capsuleMascoteImg} height={176} width={Math.round(176 * 260 / 440)} alt="O DragonBola — Corporação Capsule FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  jurubeba_meia: (
    <img src={jurubebaMascoteImg} height={176} width={Math.round(176 * 202 / 440)} alt="A Meia na Canela — Jurubeba FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  papao_lobo: (
    <img src={papaoMascoteImg} height={176} width={Math.round(176 * 281 / 440)} alt="O Papão — Papão United Madrid" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 🏠 Esqueceram do Lluch FC — o menino de gorro amarelo equilibrando a bola no
  // dedo, de camisa listrada vermelha e preta. Arte própria do dono (webp, fora
  // do bundle). mascote_key = "lluch_menino". 253x440 no arquivo.
  lluch_menino: (
    <img src={lluchMascoteImg} height={176} width={Math.round(176 * 252 / 440)} alt="O Esquecido — Esqueceram do Lluch FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 🦇 Neymarzetti (Diego, dono do jogo) — arte RENOVADA em 16/09: o camisa 10 de
  // óculos escuros, de joelhos comemorando, de manto BRANCO com detalhe preto.
  // 346x440 no arquivo (era 193x440, o mascarado de manto preto e prata).
  // ⚠️ A CHAVE continua `neymarzetti_mascarado` DE PROPÓSITO: ela está gravada na
  // `esc_socios.mascote_key` do banco e em save de gente. Trocar a chave por causa
  // do desenho quebraria os dois — o nome de tela (MASCOTE_NOME) é que pode mudar,
  // e esse fica como está até o Diego escolher um novo (ele não usa mais máscara).
  // 24/08: aposenta o `moicano` (SVG à mão de 09/08), que fica no arquivo só pra
  // não quebrar save antigo que tenha a chave gravada.
  // 🌽 Milhaça FC (igormarquesn99, @igumarques) — o boleiro de boné e óculos
  // vermelhos com a bola no braço. 199x440 no arquivo.
  milhaca_boleiro: (
    <img src={milhacaMascoteImg} height={176} width={Math.round(176 * 199 / 440)} alt="O Milhaça — Milhaça FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  neymarzetti_mascarado: (
    <img src={neymarzettiMascoteImg} height={176} width={Math.round(176 * 346 / 440)} alt="O Mascarado — Neymarzetti" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 🦇 Theuzudo FC — o morcego de boné (coração Valência, laranja e preto).
  // arte própria do dono (webp, fora do bundle). mascote_key = "theuzudo_morcego".
  // 264x351 no arquivo: a 176px de altura ele fica no tamanho certo, sem esticar.
  theuzudo_morcego: (
    <img src={theuzudoMascoteImg} height={176} width={Math.round(176 * 264 / 351)} alt="Theuzinho — Theuzudo FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  nata_palhaco: (
    <img src={nataMascoteImg} height={176} width={Math.round(176 * 369 / 440)} alt="O Palhaço — Nata de SP" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 🐶🎮 a NINA (mascote do Eros FC — erosreis/@erosreis, aprovado 12/08): a
  // cachorrinha do dono, de coleira vermelha, sentada na pilha de cartuchos com o
  // controle no peito. Arte própria do dono (webp, exceção aprovada). mascote_key = "eros_nina".
  eros_nina: (
    <img
      src={erosNinaImg}
      height={176}
      width={Math.round(176 * 400 / 474)}
      alt="Nina — Eros FC"
      style={{ flex: 'none', display: 'block', objectFit: 'contain' }}
    />
  ),
  // 🐓🌙 O Nightfull — Nightfull FC (guilhermevictor539, 16/09). 244x440 no arquivo,
  // então a largura sai da PROPORÇÃO REAL (nunca width={size} chutado). O galo
  // guerreiro alvinegro de capa de penas, crista vermelha e a lua no peito.
  // 🧷 A CHAVE continua `galo` de propósito: é o que está gravado no banco
  // (esc_socios.mascote_key do dono). Só a arte trocou — era SVG desenhado à mão
  // aqui dentro (pré-regra de peso), agora é webp fora do bundle.
  galo: (
    <img src={nightfullMascoteImg} height={176} width={Math.round(176 * 244 / 440)} alt="O Nightfull — Nightfull FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 🐦‍⬛ Manfré FC — a GRALHA AZUL de braço cruzado (coração Paraná Clube),
  // camisa metade vermelha metade azul. Arte própria do dono (webp, fora do
  // bundle). O dono pediu a gralha AZUL — a 1ª arte, do mesmo dia 30/08, tinha
  // o bicho escuro; esta é a que vale.
  // mascote_key = "manfre_gralha". 256x440 no arquivo: a 176px de altura fica no
  // tamanho certo, sem esticar. 30/08: APOSENTA a gralha que era SVG desenhado
  // à mão aqui dentro (a de 09/08).
  manfre_gralha: (
    <img src={manfreMascoteImg} height={176} width={Math.round(176 * 256 / 440)} alt="A Gralha — Manfré FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 💇‍♂️ o boleiro do MOICANO (Neymarzetti — Diego, aprovado 09/08 v5): perfil
  // driblando, crista preto+loiro, camisa 11, meião branco, bota amarela.
  moicano: (
    <svg width="126" height="178" viewBox="0 0 120 170">
      <g transform="translate(0,4)">
        <ellipse cx="56" cy="158" rx="42" ry="9" fill="rgba(0,0,0,.15)" />
        <circle cx="30" cy="148" r="12" fill="#fff" stroke={INK} strokeWidth="4" />
        <path d="M30 140 l5 5 -2 7 h-6 l-2 -7 Z" fill={INK} />
        <path d="M64 114 Q69 122 72 128" stroke="#E8B98A" strokeWidth="8" fill="none" strokeLinecap="round" />
        <path d="M71 126 L78 143" stroke={INK} strokeWidth="11" strokeLinecap="round" />
        <path d="M71 126 L78 143" stroke="#ffffff" strokeWidth="6.5" strokeLinecap="round" />
        <path d="M74 140 l0 10 14 1 -3 -9 Z" fill="#FFC400" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
        <path d="M50 114 Q46 120 44 125" stroke="#E8B98A" strokeWidth="8" fill="none" strokeLinecap="round" />
        <path d="M44 124 L38 137" stroke={INK} strokeWidth="11" strokeLinecap="round" />
        <path d="M44 124 L38 137" stroke="#ffffff" strokeWidth="6.5" strokeLinecap="round" />
        <path d="M30 132 l-6 6 12 8 5 -8 Z" fill="#FFC400" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
        <path d="M44 98 72 98 74 118 58 114 56 118 42 116 Z" fill="#ffffff" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
        <path d="M46 64 76 68 74 102 42 98 Z" fill="#ffffff" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
        <text x="52" y="92" fontFamily="Oswald, sans-serif" fontWeight="900" fontSize="17" fill={INK}>11</text>
        <path d="M48 70 Q34 76 28 88" stroke="#E8B98A" strokeWidth="6" fill="none" strokeLinecap="round" />
        <circle cx="27" cy="90" r="4.5" fill="#E8B98A" stroke={INK} strokeWidth="3" />
        <path d="M74 72 Q86 80 88 92" stroke="#E8B98A" strokeWidth="6" fill="none" strokeLinecap="round" />
        <circle cx="89" cy="94" r="4.5" fill="#E8B98A" stroke={INK} strokeWidth="3" />
        <g transform="translate(16,-10) scale(0.42)">
          <path d="M76 100 C70 108 67 114 64 120 L56 134 Q54 138 58 140 L64 142 Q57 146 61 149 Q53 155 64 158 Q56 163 66 165 Q62 171 74 172 Q88 176 102 174 Q112 172 117 166 L122 176 L138 176 Q146 148 148 130 Q148 102 124 92 Q98 82 76 100 Z" fill="#E8B98A" stroke={INK} strokeWidth="7" strokeLinejoin="round" />
          <path d="M72 102 L64 58 L80 82 L84 36 L98 74 L106 30 L116 72 L128 40 L132 76 L146 58 L146 94 L156 112 L152 146 L142 138 L146 162 L134 150 Q140 116 122 104 Q100 92 72 102 Z" fill="#0C0C0C" />
          <path d="M70 84 L64 58 L80 82 L84 36 L98 74 L106 30 L116 72 L128 40 L132 76 L146 58 L146 94 L156 112 L151 132 L146 124 Q138 102 120 92 Q98 82 70 84 Z" fill="#F2C14E" />
          <path d="M60 116 L84 109" stroke={INK} strokeWidth="6" strokeLinecap="round" />
          <path d="M64 126 q9 -5 16 -1 q-7 6 -16 1 Z" fill="#fff" stroke={INK} strokeWidth="3.5" />
          <circle cx="71" cy="125" r="3.4" fill={INK} />
          <circle cx="60" cy="139" r="2.6" fill={INK} />
          <path d="M58 152 q10 7 20 2" stroke={INK} strokeWidth="4.5" fill="none" strokeLinecap="round" />
          <path d="M59 151 q10 6 18 3 l-3 6 q-10 2 -15 -9 Z" fill="#fff" stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M104 126 l8 -3 3 16 -7 2 Z" fill="#0C0C0C" opacity=".85" />
          <path d="M112 136 q10 -6 12 4 q2 10 -8 12 q-6 1 -8 -6" fill="#E8B98A" stroke={INK} strokeWidth="5" />
          <circle cx="115" cy="158" r="6.5" fill="#ffffff" stroke={INK} strokeWidth="4" />
        </g>
      </g>
    </svg>
  ),
  // 🐛 O Bicho da Seda — Bicho da Seda (davisantana1312/Davi). 09/09: arte NOVA
  // do dono, 436x440 no arquivo (cena quase quadrada: o bicho de óculos escuros e
  // camisa alvinegra, braços cruzados, pé na bola, carretel de linha e folhas), então
  // a largura sai da PROPORÇÃO REAL. Substituiu a mariposa em SVG de 10/08.
  bichodaseda_bicho: (
    <img src={bichoDaSedaMascoteImg} height={176} width={Math.round(176 * 436 / 440)} alt="O Bicho da Seda — Bicho da Seda" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 🧷 `mariposa` era a chave antiga (10/08) e pode estar num save/na linha do sócio
  // ainda não atualizada: aponta pra MESMA arte nova, nunca pra um buraco.
  mariposa: (
    <img src={bichoDaSedaMascoteImg} height={176} width={Math.round(176 * 436 / 440)} alt="O Bicho da Seda — Bicho da Seda" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // ⚽🥋 O Bigode — White Thigs do GuGu (o 1º BATISMO da história, arte de 18/09).
  // 320x440 no arquivo, então a largura sai da PROPORÇÃO REAL.
  // O torcedor de bucket hat e cachecol, sentado no bloco "COXA SEMPRE", com a
  // bandeira do clube atrás. ⚠️ o nome "O Bigode" é PROVISÓRIO — a prancha veio sem
  // nome de mascote; confirmar com o Diego/dono (regra: não inventar gente real).
  gugu_bigode: (
    <img src={guguMascoteImg} height={176} width={Math.round(176 * 320 / 440)} alt="O Bigode — White Thigs do GuGu" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 🌑🐺 O Pesadelo — Pesadelo Verde FC (portaltech.ep, batismo 18/09).
  // 🔁 ARTE NOVA em 19/09, a pedido do dono pelo Diego (*"troque o mascote do
  // pesadelo verde por esse aqui"*): saiu o lobo uivando na pedra, entrou o LOBO
  // DE ARMADURA, de capa esfarrapada, espada fincada e o pé em cima da bola —
  // com a mesma cena atrás (lua cheia, fumaça verde e os pinheiros), que é a cara
  // do clube e já era assim na arte antiga.
  // 📏 287×440, 43,8 KB (com o escudo dá 72,8 KB dos 75 do teto) — a largura sai
  // da PROPORÇÃO REAL do arquivo, que mudou (era 312×440).
  // ⚠️ O recorte tem script próprio (`scripts/recorta-pesadelo-mascote.py`): o
  //    clube é VERDE-NEON em cima de fundo VERDE CHROMA, e o critério de sempre
  //    apagava 20% do desenho. Lá o alvo é a COR EXATA do chroma, não "o verde".
  pesadelo_lobo: (
    <img src={pesadeloMascoteImg} height={176} width={Math.round(176 * 287 / 440)} alt="O Pesadelo — Pesadelo Verde FC" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  // 🦊 A Bestia — La Bestia Negra (eltonfrossard45, 18/09). 368x440 no arquivo,
  // então a largura sai da PROPORÇÃO REAL (nunca width={size} chutado). A raposa
  // azul rosnando em cima do entulho, com o galo derrubado embaixo da pata — a
  // zoeira Cruzeiro × Galo que o próprio dono desenhou.
  // 🧷 A CHAVE continua `raposa` de propósito: é o que está gravado no banco
  // (`esc_socios.mascote_key` dele). Só a arte trocou — era SVG à mão aqui dentro.
  raposa: (
    <img src={bestiaMascoteImg} height={176} width={Math.round(176 * 368 / 440)} alt="A Bestia — La Bestia Negra" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
  ),
  alface: (
    <svg width="120" height="164" viewBox="0 0 120 170">
      <g transform="translate(0,10)">
        <path d="M48 118 48 140 40 146 56 146 55 118 Z" fill={INK} />
        <path d="M72 118 72 140 80 146 64 146 65 118 Z" fill={INK} />
        <path d="M44 104 76 104 78 122 62 118 60 122 42 122 Z" fill="#141414" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
        <path d="M40 66 80 66 88 110 32 110 Z" fill="#2E9E5B" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
        <path d="M50 66 58 66 60 110 54 110 Z" fill="#141414" />
        <path d="M66 66 74 66 78 110 72 110 Z" fill="#141414" />
        <path d="M42 70 30 44 38 40 50 66" fill="#2E9E5B" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
        <path d="M78 70 90 44 82 40 70 66" fill="#2E9E5B" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
        <g stroke={INK} strokeWidth="4" strokeLinejoin="round">
          <ellipse cx="38" cy="34" rx="13" ry="15" fill="#2E9E5B" />
          <ellipse cx="82" cy="34" rx="13" ry="15" fill="#2E9E5B" />
          <ellipse cx="46" cy="18" rx="13" ry="14" fill="#41C07A" />
          <ellipse cx="74" cy="18" rx="13" ry="14" fill="#41C07A" />
          <circle cx="60" cy="34" r="24" fill="#7CD492" />
        </g>
        <path d="M44 26 56 31 M76 26 64 31" stroke={INK} strokeWidth="4" strokeLinecap="round" />
        <circle cx="52" cy="36" r="4.2" fill={INK} /><circle cx="68" cy="36" r="4.2" fill={INK} />
        <path d="M50 47 Q60 53 70 47" stroke={INK} strokeWidth="4" fill="none" strokeLinecap="round" />
      </g>
      <g stroke={INK} strokeWidth="3.5" strokeLinejoin="round">
        <path d="M48 8 72 8 70 22 Q60 32 50 22 Z" fill="#FFC400" />
        <path d="M48 10 40 10 44 22 50 20 M72 10 80 10 76 22 70 20" fill="#FFC400" />
        <rect x="56" y="30" width="8" height="6" fill="#FFC400" />
        <rect x="51" y="36" width="18" height="6" fill="#E8A200" />
      </g>
    </svg>
  ),
}

// ⚽🎉 CARIMBO DO GOL (Diego 15/08, depois de aprovar o "7" do Seven City: "já faça
// o de todos os mascotes tb aparecer alguma coisa deles no gol"): quando um clube
// BATIZADO marca, a carinha dele carimba o placar por ~1,7s e some sozinha.
// Regras que valem aqui (as mesmas do martelo/festão):
//   · só de QUEM MARCA — gol do rival não carimba nada;
//   · NÃO adiciona passo nem espera: é overlay por cima do que já está rolando,
//     o relógio não para e ninguém precisa tocar em nada;
//   · time sem batismo = nada muda (o placar fica exatamente como sempre foi).
// Nome do clube → chave em MASCOTES. Quem tem nome antigo no save cai aqui pelo
// `newestTeamName` (quem chama resolve antes de procurar).
// ⚠️ NÃO "limpar" Marinheiros AS / Eros FC / Sapekeiros FC / Futpoint FC por não acharem na
// pirâmide: esses são batismos de RESERVA DE NOME (o clube do próprio jogador, que
// não substitui time de CPU) — o carimbo deles dispara quando o dono marca.
export const CARIMBO_GOL: Record<string, string> = {
  // 🦇 24/08: o Mascarado (arte .webp do dono) toma o lugar do `moicano` (SVG à
  // mão de 09/08). As 4 formas do nome + o nome VELHO, como manda a regra.
  'Neymarzetti': 'neymarzetti_mascarado',
  'Neymarzetti FC': 'neymarzetti_mascarado',
  'Neymarzetti EC': 'neymarzetti_mascarado',
  'Paixandu': 'neymarzetti_mascarado',
  'Milhaça FC': 'milhaca_boleiro', // 🌽 o Milhaça carimba o placar (igormarquesn99, 24/08)
  'Milhaça': 'milhaca_boleiro',
  'Milhaça EC': 'milhaca_boleiro',
  'Real Bets': 'milhaca_boleiro',
  // 🐦‍⬛ a Gralha carimba o placar (danielmanfre5, 30/08). As 4 formas do nome
  // + o nome VELHO: carreira antiga com o Livre-pool acompanha o batismo.
  'Manfré FC': 'manfre_gralha',
  'Manfré': 'manfre_gralha',
  'Manfré EC': 'manfre_gralha',
  'Manfre FC': 'manfre_gralha',
  'Livre-pool': 'manfre_gralha',
  // 🥊 Raiva Cajuri FC (feliperamiro0501, 16/09). CARIMBO_GOL é busca EXATA: 4 formas
  // do nome + CAIXA ALTA. Sem nome velho — o clube nasce agora, no lugar de um bot.
  'Raiva Cajuri': 'raivacajuri_lutador',
  'Raiva Cajuri FC': 'raivacajuri_lutador',
  'Raiva Cajuri EC': 'raivacajuri_lutador',
  'Raiva Cajuri SC': 'raivacajuri_lutador',
  'RAIVA CAJURI': 'raivacajuri_lutador',
  'RAIVA CAJURI FC': 'raivacajuri_lutador',
  // 👑🦁 Rei da Bola FC (caiobegnamii, 16/09). CARIMBO_GOL é busca EXATA: entram as
  // 4 formas do nome + CAIXA ALTA. Sem nome velho — o clube nasce agora.
  'Rei da Bola': 'reidabola_leao',
  'Rei da Bola FC': 'reidabola_leao',
  'Rei da Bola EC': 'reidabola_leao',
  'Rei da Bola SC': 'reidabola_leao',
  'REI DA BOLA': 'reidabola_leao',
  'REI DA BOLA FC': 'reidabola_leao',
  // 🪩 Inter de Bailão (matheus223lms) — renomeado em 14/09 (era Alfacehh). O nome
  // VELHO fica apontando pra mascote NOVA: quem tem save antigo não perde o carimbo.
  'Inter de Bailão': 'bailao_espelho',
  'Inter de Bailão FC': 'bailao_espelho',
  'Inter de Bailão EC': 'bailao_espelho',
  'Inter de Bailão SC': 'bailao_espelho',
  'INTER DE BAILÃO': 'bailao_espelho',
  'Alfacehh': 'bailao_espelho',
  'Alfacehh FC': 'bailao_espelho',
  'Alfacehh EC': 'bailao_espelho',
  'Leão da Estradinha': 'leao_estradinha', // 🦁 o leão carimba o placar (rebatismo 23/08)
  'Leão da Estradinha FC': 'leao_estradinha',
  'Leão da Estradinha EC': 'leao_estradinha',
  'Império Samambaia': 'leao_estradinha', // nome velho → mascote novo (carreira antiga acompanha o rebatismo)
  'Bicho da Seda': 'bichodaseda_bicho',
  'Bicho da Seda FC': 'bichodaseda_bicho',
  'Bicho da Seda EC': 'bichodaseda_bicho',
  'BICHO DA SEDA': 'bichodaseda_bicho',
  'BICHO DA SEDA FC': 'bichodaseda_bicho',
  // 🐓🌙 Nightfull FC (guilhermevictor539). CARIMBO_GOL é busca EXATA: entram as 4
  // formas do nome reservado + a caixa alta, senão o carimbo do gol falha quando o
  // dono escreve o clube de outro jeito.
  'Nightfull': 'galo',
  'Nightfull FC': 'galo',
  'Nightfull EC': 'galo',
  'Nightfull SC': 'galo',
  'NIGHTFULL': 'galo',
  'NIGHTFULL FC': 'galo',
  // ⚔️ Murriz FC (msb102010). CARIMBO_GOL é busca EXATA: entram as 4 formas do nome
  // reservado + a caixa alta, senão o carimbo do gol falha quando o dono escreve
  // o clube de outro jeito.
  'Murriz': 'careca_ruivo',
  'Murriz FC': 'careca_ruivo',
  'Murriz EC': 'careca_ruivo',
  'Murriz SC': 'careca_ruivo',
  'MURRIZ': 'careca_ruivo',
  'MURRIZ FC': 'careca_ruivo',
  'Tôka10': 'toka',
  'SC Ferrari': 'piloto_bola',
  // 🛡️🐈 Barcenite FC (ricardopessoafreire). CARIMBO_GOL é busca EXATA: entram as 4
  // formas do nome reservado + a caixa alta + o nome VELHO (Milanesa FC), senão o
  // carimbo do gol falha em save antigo.
  'Barcenite': 'gatao_bfc',
  'Barcenite FC': 'gatao_bfc',
  'Barcenite EC': 'gatao_bfc',
  'Barcenite SC': 'gatao_bfc',
  'BARCENITE': 'gatao_bfc',
  'BARCENITE FC': 'gatao_bfc',
  'Milanesa FC': 'gatao_bfc',
  // 🌑🐺 Pesadelo Verde FC (portaltech.ep). CARIMBO_GOL é busca EXATA: entram as
  // 4 formas reservadas do nome e as maiúsculas.
  // ⚽🥋 White Thigs do GuGu. CARIMBO_GOL é busca EXATA (nem caixa ele normaliza),
  // então entram as 4 formas, a CAIXA ALTA e os dois nomes VELHOS da corrente dele
  // (Astronáutico / Sinhô Futebol) — carreira antiga carimba o gol igual.
  'White Thigs do GuGu': 'gugu_bigode',
  'White Thigs do GuGu FC': 'gugu_bigode',
  'White Thigs do GuGu EC': 'gugu_bigode',
  'White Thigs do GuGu SC': 'gugu_bigode',
  'WHITE THIGS DO GUGU': 'gugu_bigode',
  'Astronáutico': 'gugu_bigode',
  'Sinhô Futebol': 'gugu_bigode',
  'Pesadelo Verde': 'pesadelo_lobo',
  'Pesadelo Verde FC': 'pesadelo_lobo',
  'Pesadelo Verde EC': 'pesadelo_lobo',
  'Pesadelo Verde SC': 'pesadelo_lobo',
  'PESADELO VERDE': 'pesadelo_lobo',
  'PESADELO VERDE FC': 'pesadelo_lobo',
  // 🦊 La Bestia Negra (eltonfrossard45). As 4 formas do nome + as maiúsculas —
  // CARIMBO_GOL é busca EXATA, então cada forma precisa estar escrita aqui.
  'La Bestia Negra': 'raposa',
  'La Bestia Negra FC': 'raposa',
  'La Bestia Negra EC': 'raposa',
  'La Bestia Negra SC': 'raposa',
  'LA BESTIA NEGRA': 'raposa',
  'LA BESTIA NEGRA FC': 'raposa',
  'Xurupitas FC': 'xurupitas_gosma',
  'Xurupitas': 'xurupitas_gosma',
  'Xurupitas EC': 'xurupitas_gosma',
  'XURUPITAS FC': 'xurupitas_gosma',
  'XURUPITAS': 'xurupitas_gosma',
  // 🐮 Leite de Verdade FC — as 4 formas do nome e a CAIXA ALTA.
  'Leite de Verdade FC': 'leiteverdade_vaca',
  'Leite de Verdade': 'leiteverdade_vaca',
  'Leite de Verdade EC': 'leiteverdade_vaca',
  'LEITE DE VERDADE FC': 'leiteverdade_vaca',
  'LEITE DE VERDADE': 'leiteverdade_vaca',
  // 🐴 Fridão FC (felipe.ofrida, batismo 16/09). CARIMBO_GOL é busca EXATA, então
  // entram as 4 formas reservadas do nome E as mesmas SEM O TIL — "fridao fc" é
  // como o dono digita o nome dele nas salas online (conferido no room_players).
  'Fridão': 'fridao_cavalo',
  'Fridão FC': 'fridao_cavalo',
  'Fridão EC': 'fridao_cavalo',
  'Fridão SC': 'fridao_cavalo',
  'FRIDÃO FC': 'fridao_cavalo',
  'Fridao': 'fridao_cavalo',
  'Fridao FC': 'fridao_cavalo',
  'Fridao EC': 'fridao_cavalo',
  'Fridao SC': 'fridao_cavalo',
  'FRIDAO FC': 'fridao_cavalo',
  // ⚓🐷 Marinheiros AS (feehcamp11). CARIMBO_GOL é busca EXATA: entram as formas
  // do nome + a caixa alta. ⚠️ O clube dele termina em "AS", não em FC/EC — as
  // variações reservadas são "Marinheiros AS FC/EC", que é o que o gatilho do
  // banco gerou. Por isso a lista aqui é diferente da dos outros clubes.
  'Marinheiros': 'porco_marinheiro',
  'Marinheiros AS': 'porco_marinheiro',
  'Marinheiros AS FC': 'porco_marinheiro',
  'Marinheiros AS EC': 'porco_marinheiro',
  'MARINHEIROS AS': 'porco_marinheiro',
  // 🦍🦂 Scorporila FC (lucassrribeiroo2023). CARIMBO_GOL é busca EXATA: entram as 4
  // formas do nome reservado + a caixa alta + o nome VELHO (Realeza FC), senão o
  // carimbo do gol falha em save antigo.
  'Scorporila': 'scorporila',
  'Scorporila FC': 'scorporila',
  'Scorporila EC': 'scorporila',
  'Scorporila SC': 'scorporila',
  'SCORPORILA': 'scorporila',
  'SCORPORILA FC': 'scorporila',
  'Realeza FC': 'scorporila',
  'Deportivo Montreal': 'maite',
  // 🛡️🌱 Marolados FC (paisagensetrilha). CARIMBO_GOL é busca EXATA: entram as 4
  // formas do nome reservado + a caixa alta. (O nome velho "Real Madruga" SAIU daqui
  // em 02/10: virou batismo de outro dono, luck.45.)
  'Marolados': 'marolado',
  'Marolados FC': 'marolado',
  'Marolados EC': 'marolado',
  'Marolados SC': 'marolado',
  'MAROLADOS': 'marolado',
  'MAROLADOS FC': 'marolado',
  // 🦁⚡ Remoçada (luiz.maia.luiz) — as 4 formas do nome + o nome VELHO, como manda
  // a regra dos batismos (o Olimpo FC vira Remoçada ao carregar save antigo).
  'Remoçada': 'leao_thor',
  'Remoçada FC': 'leao_thor',
  'Remoçada EC': 'leao_thor',
  'Remoçada SC': 'leao_thor',
  'Olimpo FC': 'leao_thor',
  'Eros FC': 'eros_nina',
  'Sapekeiros FC': 'sapek_abelha',
  'Tricolor do Arruda FC': 'cobra_arruda', // 🐍 a cobra do cachimbo carimba o placar (16/08)
  // 🍀 SEVEN CITY (glaucomiranda) — 12/09, ordem do Diego com a arte nova: *"passa a ser
  // o trevo"*. O 7 dourado (SETE_SEVEN) deixa de carimbar; fica no código só por
  // segurança de save. CARIMBO_GOL é busca EXATA: 4 formas + CAIXA ALTA.
  'Seven City': 'trevo_seven',
  'Seven City FC': 'trevo_seven',
  'Seven City EC': 'trevo_seven',
  'Seven City SC': 'trevo_seven',
  'SEVEN CITY': 'trevo_seven',
  'SEVEN CITY FC': 'trevo_seven',
  'Coringas do Diniz': 'coringa_diniz', // 🃏 o coringa carimba o placar (16/08)
  'Nata de SP': 'nata_palhaco', // 🤡 o palhaço carimba o placar (pedrinhocamisa8, 17/08)
  'Theuzudo FC': 'theuzudo_morcego', // 🦇 o morcego carimba o placar (matheusfilipealves, 21/08)
  'São Luiz FC': 'saoluiz_pitbull', // 🐶 o pitbull carimba o placar (gabrielnegreirosamaral99, 21/08)
  'São Luiz': 'saoluiz_pitbull',
  'São Luiz EC': 'saoluiz_pitbull',
  'Esqueceram do Lluch FC': 'lluch_menino', // 🏠 o esquecido carimba o placar (lluchmarcel81, 28/08)
  'Esqueceram do Lluch': 'lluch_menino',
  'Esqueceram do Lluch EC': 'lluch_menino',
  'Esqueceram do Lluch SC': 'lluch_menino',
  'Litoral United': 'lluch_menino', // nome VELHO nunca fica livre (save antigo)
  // 🦜 AL TAKHADAO (fontourajoao04, 01/09) — o papagaio carimba o placar.
  // CARIMBO_GOL é busca EXATA: não normaliza caixa nem sufixo. Então entram as
  // DUAS grafias (TAKHADAO, a do dono, e TAKAHDAO, a da arte), nas 4 formas e
  // também em CAIXA ALTA, que é como o clube dele está salvo. NÃO APAGAR.
  'AL TAKHADAO': 'takahdao_papagaio',
  'Al Takhadao FC': 'takahdao_papagaio',
  'Al Takhadao': 'takahdao_papagaio',
  'Al Takhadao EC': 'takahdao_papagaio',
  'Al Takhadao SC': 'takahdao_papagaio',
  'AL TAKAHDAO': 'takahdao_papagaio',
  'Al Takahdao FC': 'takahdao_papagaio',
  'Al Takahdao': 'takahdao_papagaio',
  'Al Takahdao EC': 'takahdao_papagaio',
  'Al Takahdao SC': 'takahdao_papagaio',
  // 🧦 JURUBEBA FC (luizguilhermeps, 02/09) — a meia carimba o placar. Busca
  // EXATA: as 4 formas + CAIXA ALTA + o nome velho do assento (save antigo).
  // 🐉 Corporação Capsule FC — CARIMBO_GOL é busca EXATA (nem caixa ele normaliza),
  // então entram as 4 formas + CAIXA ALTA + o nome velho do bot.
  // ⚡🐺 Stocco FC — CARIMBO_GOL é busca por texto EXATO, então vão as 4 formas
  // do nome, a CAIXA ALTA e o nome velho do assento.
  'Stocco FC': 'stocco_lobo',
  'Stocco': 'stocco_lobo',
  'Stocco EC': 'stocco_lobo',
  'Stocco SC': 'stocco_lobo',
  'STOCCO FC': 'stocco_lobo',
  'STOCCO': 'stocco_lobo',
  'Semervilha': 'stocco_lobo',
  // 🐟 Bagres 1993 — busca EXATA: as 4 formas do nome + CAIXA ALTA. SEM nome
  // velho (o GuGu só desceu de divisão, segue com a mascote dele).
  'Bagres 1993': 'bagres_bagre',
  'Bagres 1993 FC': 'bagres_bagre',
  'Bagres 1993 EC': 'bagres_bagre',
  'Bagres 1993 SC': 'bagres_bagre',
  'BAGRES 1993': 'bagres_bagre',
  'BAGRES 1993 FC': 'bagres_bagre',
  // 🪟 Vidraceiro FC — busca EXATA: as 4 formas do nome + CAIXA ALTA. SEM nome
  // velho (o Murriz só desceu de divisão, segue com a mascote dele).
  'Vidraceiro FC': 'vidraceiro_vidro',
  'Vidraceiro': 'vidraceiro_vidro',
  'Vidraceiro EC': 'vidraceiro_vidro',
  'Vidraceiro SC': 'vidraceiro_vidro',
  'VIDRACEIRO FC': 'vidraceiro_vidro',
  'VIDRACEIRO': 'vidraceiro_vidro',
  // 🐂 Final Boss FC — mesma regra: busca EXATA, então vão as 4 formas do nome,
  // a CAIXA ALTA e o nome velho do assento (Ponte Branca).
  'Final Boss FC': 'finalboss_touro',
  'Final Boss': 'finalboss_touro',
  'Final Boss EC': 'finalboss_touro',
  'Final Boss SC': 'finalboss_touro',
  'FINAL BOSS FC': 'finalboss_touro',
  'FINAL BOSS': 'finalboss_touro',
  'Ponte Branca': 'finalboss_touro',
  // 🌑 Nova Eclipse FC — mesma regra: busca EXATA, então vão as 4 formas do nome,
  // a CAIXA ALTA e o nome velho do assento (Zequinha SAF).
  'Nova Eclipse FC': 'novaeclipse_eclipse',
  'Nova Eclipse': 'novaeclipse_eclipse',
  'Nova Eclipse EC': 'novaeclipse_eclipse',
  'Nova Eclipse SC': 'novaeclipse_eclipse',
  'NOVA ECLIPSE FC': 'novaeclipse_eclipse',
  'NOVA ECLIPSE': 'novaeclipse_eclipse',
  'Zequinha SAF': 'novaeclipse_eclipse',
  // 🎮 Sistematizados FC — as 4 formas do nome, a CAIXA ALTA e o nome velho (Coliseu United)
  'Sistematizados FC': 'sistematizados_streamer',
  'Sistematizados': 'sistematizados_streamer',
  'Sistematizados EC': 'sistematizados_streamer',
  'Sistematizados SC': 'sistematizados_streamer',
  'SISTEMATIZADOS FC': 'sistematizados_streamer',
  'SISTEMATIZADOS': 'sistematizados_streamer',
  'Coliseu United': 'sistematizados_streamer',
  // 🐓 Briga de Galo FC — as 4 formas do nome e a CAIXA ALTA (sem nome velho: o
  // Vasco da Grana só mudou de divisão, continua no jogo)
  'Briga de Galo FC': 'brigadegalo_galo',
  'Briga de Galo': 'brigadegalo_galo',
  'Briga de Galo EC': 'brigadegalo_galo',
  'Briga de Galo SC': 'brigadegalo_galo',
  'BRIGA DE GALO FC': 'brigadegalo_galo',
  // 😇🐷 São Marcos Antônio FC — as 4 formas do nome e a CAIXA ALTA (13/09)
  'São Marcos Antônio FC': 'saomarcos_porco',
  'São Marcos Antônio': 'saomarcos_porco',
  'São Marcos Antônio EC': 'saomarcos_porco',
  'São Marcos Antônio SC': 'saomarcos_porco',
  'SÃO MARCOS ANTÔNIO FC': 'saomarcos_porco',
  // 👑 Internacional de Madrid — as 4 formas do nome, a CAIXA ALTA e o nome VELHO
  // (Adão Esporte), pra save antigo não abrir sem mascote (14/09)
  'Internacional de Madrid': 'internacional_siuuu',
  'Internacional de Madrid FC': 'internacional_siuuu',
  'Internacional de Madrid EC': 'internacional_siuuu',
  'Internacional de Madrid SC': 'internacional_siuuu',
  'INTERNACIONAL DE MADRID': 'internacional_siuuu',
  'Adão Esporte': 'internacional_siuuu',
  'BRIGA DE GALO': 'brigadegalo_galo',
  // 🔊 Bonança SSFC — as formas do nome, a CAIXA ALTA e os nomes velhos
  'Bonança SSFC': 'bonanca_selecta',
  'Bonança': 'bonanca_selecta',
  'Bonança FC': 'bonanca_selecta',
  'Bonança EC': 'bonanca_selecta',
  'Bonanca SSFC': 'bonanca_selecta',
  'BONANÇA SSFC': 'bonanca_selecta',
  'BONANÇA': 'bonanca_selecta',
  'Torta de Rã': 'bonanca_selecta',
  'Fogaréu EC': 'bonanca_selecta',
  // 🎙️ Fala D10 — as 4 formas do nome e a CAIXA ALTA (sem nome velho: o Skyy só
  // mudou de divisão). "FalaD10" sem espaço é de OUTRA conta — não entra.
  'Fala D10': 'falad10_d10',
  'Fala D10 FC': 'falad10_d10',
  'Fala D10 EC': 'falad10_d10',
  'Fala D10 SC': 'falad10_d10',
  'FALA D10': 'falad10_d10',
  'FALA D10 FC': 'falad10_d10',
  // 🙏 Só Deus Sabe FC — as 4 formas do nome e a CAIXA ALTA (sem nome velho: o
  // Nightfull só mudou de divisão)
  'Só Deus Sabe FC': 'sodeussabe_anjo',
  'Só Deus Sabe': 'sodeussabe_anjo',
  'Só Deus Sabe EC': 'sodeussabe_anjo',
  'Só Deus Sabe SC': 'sodeussabe_anjo',
  'SÓ DEUS SABE FC': 'sodeussabe_anjo',
  'SÓ DEUS SABE': 'sodeussabe_anjo',
  'So Deus Sabe FC': 'sodeussabe_anjo',
  // 🐟📉 Bagres de Wall Street FC — as 4 formas do nome e a CAIXA ALTA (sem nome
  // velho: o Manfré só mudou de divisão, não foi renomeado).
  'Bagres de Wall Street FC': 'bagreswallst_bagre',
  'Bagres de Wall Street': 'bagreswallst_bagre',
  'Bagres de Wall Street EC': 'bagreswallst_bagre',
  'Bagres de Wall Street SC': 'bagreswallst_bagre',
  'BAGRES DE WALL STREET FC': 'bagreswallst_bagre',
  'BAGRES DE WALL STREET': 'bagreswallst_bagre',
  'Corporação Capsule FC': 'capsule_dragao',
  'Corporação Capsule': 'capsule_dragao',
  'Corporação Capsule EC': 'capsule_dragao',
  'Corporação Capsule SC': 'capsule_dragao',
  'CORPORAÇÃO CAPSULE FC': 'capsule_dragao',
  'CORPORAÇÃO CAPSULE': 'capsule_dragao',
  'Capsule FC': 'capsule_dragao',
  'Capsule': 'capsule_dragao',
  'CAPSULE FC': 'capsule_dragao',
  'Real Tabuleiro': 'capsule_dragao',
  // 🧦 04/09 — nome novo do mesmo dono (ver escudos.tsx). CARIMBO_GOL é busca por
  // texto EXATO, então vão as formas que ele pode ter digitado.
  'Meia na Canela de Desportos': 'jurubeba_meia',
  'MEIA NA CANELA DE DESPORTOS': 'jurubeba_meia',
  'Meia na Canela de Desportos FC': 'jurubeba_meia',
  'Meia na Canela': 'jurubeba_meia',
  'MEIA NA CANELA': 'jurubeba_meia',
  'Jurubeba FC': 'jurubeba_meia',
  'Jurubeba': 'jurubeba_meia',
  'Jurubeba EC': 'jurubeba_meia',
  'Jurubeba SC': 'jurubeba_meia',
  'JURUBEBA FC': 'jurubeba_meia',
  'JURUBEBA': 'jurubeba_meia',
  'Ferroviário do Sul': 'jurubeba_meia',
  'Papão United Madrid': 'papao_lobo', // 🐺 o lobo carimba o placar (agrostinho88, 23/08)
  'Papão United Madrid FC': 'papao_lobo',
  'Papão United Madrid EC': 'papao_lobo',
  'Theuzudo': 'theuzudo_morcego',
  'Theuzudo EC': 'theuzudo_morcego',
  'Skyy FC': 'skyy_aguia', // 🦅 a águia carimba o placar (matheusncruz1, 17/08)
  'Crias do Bigão': 'bigao', // 🧢 o Bigão carimba o placar (giovannecastro784, 17/08)
  // 🦆👑 o Rei do Cais carimba o gol do Marreco FC (lucasigorbortoliniii, 19/09).
  // CARIMBO_GOL é busca EXATA: entram as 4 formas do nome e o nome VELHO.
  // 🐆👑 a Pantera carimba o gol do Pantera Negra FC (ericrabelo29, 20/09).
  // 🔵⚫⚪ o Gaúcho carimba o gol do Grêmio FBPA (danieldias11, 21/09).
  // 🦅🔴⚫ a Fabulosa carimba o gol do Fabulous EC (koeppfabio, 23/09).
  // 🦈🔴⚪ o Tubarão carimba o gol do Julia Barranquila (dondeestasleomessi10, 24/09).
  // ⚽🏴‍☠️ o Pirata carimba o gol do Vasco SAF (brunnodeluca90, 24/09) — e do nome velho.
  'Vasco SAF': 'vasco_pirata',
  'Vasco SAF FC': 'vasco_pirata',
  'Vasco SAF EC': 'vasco_pirata',
  'Vasco SAF SC': 'vasco_pirata',
  'Vasco da Grana': 'vasco_pirata',
  // ⭐🐺 o Lobo Rei carimba o gol do Cruzeiro de Berretinho (weslleygomes749, 25/09) — com "de" e com "do".
  'Cruzeiro de Berretinho': 'cruzeiro_lobo_rei',
  'Cruzeiro de Berretinho FC': 'cruzeiro_lobo_rei',
  'Cruzeiro de Berretinho EC': 'cruzeiro_lobo_rei',
  'Cruzeiro de Berretinho SC': 'cruzeiro_lobo_rei',
  'Cruzeiro do Berretinho': 'cruzeiro_lobo_rei',
  'Cruzeiro do Berretinho FC': 'cruzeiro_lobo_rei',
  'Cruzeiro do Berretinho EC': 'cruzeiro_lobo_rei',
  'Cruzeiro do Berretinho SC': 'cruzeiro_lobo_rei',
  'Metrópole FC': 'cruzeiro_lobo_rei',
  // 🐓 o Galo Doido carimba o gol do El Mineiro (bastosmbc, 27/09).
  'El Mineiro': 'el_mineiro_galo_doido',
  'El Mineiro FC': 'el_mineiro_galo_doido',
  'El Mineiro EC': 'el_mineiro_galo_doido',
  'El Mineiro SC': 'el_mineiro_galo_doido',
  'Brodeiragem': 'el_mineiro_galo_doido',
  // 😈 o Diabo carimba o gol do Vieira FC (felipe.vrod10, 03/10).
  'Vieira FC': 'vieira_diabo',
  'Vieira': 'vieira_diabo',
  'Vieira EC': 'vieira_diabo',
  'Vieira SC': 'vieira_diabo',
  'Prestígio FC': 'vieira_diabo',
  // 👑 o Rei K9 carimba o gol do K9 FC (kelvinoliveiraandradeenunes, 06/10).
  'K9 FC': 'k9_rei',
  'K9': 'k9_rei',
  'K9 EC': 'k9_rei',
  'K9 SC': 'k9_rei',
  'Meia-Boca FC': 'k9_rei',
  // 🐓 o Galo Rei carimba o gol do Le Prince FC (henriquejunger07, 08/10).
  'Le Prince FC': 'leprince_galo_rei',
  'Le Prince': 'leprince_galo_rei',
  'Le Prince EC': 'leprince_galo_rei',
  'Le Prince SC': 'leprince_galo_rei',
  'Perna de Pau City': 'leprince_galo_rei',
  // 🟢 o Verissimo carimba o gol do ComVerissimo FC (cesar.verissimo27, 15/10).
  'ComVerissimo FC': 'comverissimo',
  'ComVerissimo': 'comverissimo',
  'ComVerissimo EC': 'comverissimo',
  'ComVerissimo SC': 'comverissimo',
  'Soberano Nacional': 'comverissimo',
  // 🤠 o Cuiudo carimba o gol do Cuiudos FC (matheussoaresg2018, 17/10).
  'Cuiudos FC': 'cuiudos',
  'Cuiudos': 'cuiudos',
  'Cuiudos EC': 'cuiudos',
  'Cuiudos SC': 'cuiudos',
  // 😈 a Diabinha carimba o gol do Wen Milan B (vittor@tidex, 17/10).
  'Wen Milan B': 'wenmilan_diaba',
  'Wen Milan B FC': 'wenmilan_diaba',
  'Wen Milan B EC': 'wenmilan_diaba',
  'Wen Milan B SC': 'wenmilan_diaba',
  // 🦁 o Leão da Massa carimba o gol do Chelsão da Massa FC (ccaonta, 16/10).
  'Chelsão da Massa FC': 'chelsao_leao',
  'Chelsão da Massa': 'chelsao_leao',
  'Chelsão da Massa EC': 'chelsao_leao',
  'Chelsão da Massa SC': 'chelsao_leao',
  'CRBebê': 'chelsao_leao',
  'Peteca FR': 'chelsao_leao',
  // 🧤 o Goleiro carimba o gol do Lulubaba FC (lucasfonseca363, 29/10).
  // 🏛️ o Presidente carimba o gol do Piranhão FC (bruno.cunha2007, 29/10).
  'Piranhão FC': 'piranhao_presidente',
  'Piranhão': 'piranhao_presidente',
  'Piranhão EC': 'piranhao_presidente',
  'Piranhão SC': 'piranhao_presidente',
  'Piranhao FC': 'piranhao_presidente',
  'Piranhao': 'piranhao_presidente',
  'Continental Real': 'piranhao_presidente',
  // 🎮 o Streamer carimba o gol do Double Duo FC (doublecontatocomercial, 09/11).
  'Double Duo FC': 'doubleduo_streamer',
  'Double Duo': 'doubleduo_streamer',
  'Double Duo EC': 'doubleduo_streamer',
  'Double Duo SC': 'doubleduo_streamer',
  // 🌭 o Rei Calabresa carimba o gol do Calabresos FC (silviovicente87, 11/11).
  'Calabresos FC': 'calabresos_rei',
  'Calabresos': 'calabresos_rei',
  'Calabresos EC': 'calabresos_rei',
  'Calabresos SC': 'calabresos_rei',
  // 😴 o Goti carimba o gol do Goti FC (klebim877, 11/11).
  'Goti FC': 'goti_rei',
  'Goti': 'goti_rei',
  'Goti EC': 'goti_rei',
  'Goti SC': 'goti_rei',
  // 👑 o Monarca carimba o gol do Monarca Tricolor (danieltorresreus, 05/11).
  'Monarca Tricolor': 'monarca_rei',
  'Monarca Tricolor FC': 'monarca_rei',
  'Monarca Tricolor EC': 'monarca_rei',
  'Monarca Tricolor SC': 'monarca_rei',
  'Excelsior SAF': 'monarca_rei',
  // 🎩 o Paizão carimba o gol do Paizão FC (enzocromero9, 30/10).
  'Paizão FC': 'paizao_cartola',
  'Paizão': 'paizao_cartola',
  'Paizão EC': 'paizao_cartola',
  'Paizão SC': 'paizao_cartola',
  'Paizao FC': 'paizao_cartola',
  'Paizao': 'paizao_cartola',
  'Monarca EC': 'paizao_cartola',
  'Lulubaba FC': 'lulubaba_goleiro',
  'Lulubaba': 'lulubaba_goleiro',
  'Lulubaba EC': 'lulubaba_goleiro',
  'Lulubaba SC': 'lulubaba_goleiro',
  'Fênix Dourada': 'lulubaba_goleiro',
  // 👑 o Príncipe carimba o gol do Príncipe Rubro Negro (pedroglima50, 02/11).
  'Príncipe Rubro Negro': 'principe_rubronegro',
  'Príncipe Rubro Negro FC': 'principe_rubronegro',
  'Príncipe Rubro Negro EC': 'principe_rubronegro',
  'Príncipe Rubro Negro SC': 'principe_rubronegro',
  'Aurora Suprema': 'principe_rubronegro',
  // 🐆 o Puma carimba o gol do Milan Recifense (danicorreafilho, 05/11).
  'Milan Recifense': 'puma_milan',
  'Milan Recifense FC': 'puma_milan',
  'Milan Recifense EC': 'puma_milan',
  'Milan Recifense SC': 'puma_milan',
  'Dragão Imperial': 'puma_milan',
  // 🐶 o Pitbull carimba o gol do dSouza FC (alexandre12cdm, 28/10).
  'dSouza FC': 'dsouza_pitbull',
  'dSouza': 'dsouza_pitbull',
  'dSouza EC': 'dsouza_pitbull',
  'dSouza SC': 'dsouza_pitbull',
  // 🐐 o Cabritiiin carimba o gol do Cabritiiin F.C (lucassaboia14, 13/11).
  // 🎮 o Reffatti carimba o gol do Reffatti FC (leoreffattig, 15/11).
  'Reffatti FC': 'reffatti_gamer',
  'Reffatti': 'reffatti_gamer',
  'Reffattifc': 'reffatti_gamer',
  'Reffatti EC': 'reffatti_gamer',
  'Reffatti SC': 'reffatti_gamer',
  // 🧔 o Vovô Gigante carimba o gol do História dos Gigantes (will.a.n, 16/11).
  'História dos Gigantes': 'hgigantes_vovo',
  'História dos Gigantes FC': 'hgigantes_vovo',
  'História dos Gigantes EC': 'hgigantes_vovo',
  'História dos Gigantes SC': 'hgigantes_vovo',
  // 👑 o Rei carimba o gol do Ceará SP Club (lucasnicodemosqq, 19/11).
  'Ceará SP Club': 'cearasp_rei',
  'Ceara SP Club': 'cearasp_rei',
  'Ceará SP Club FC': 'cearasp_rei',
  'Ceará SP Club EC': 'cearasp_rei',
  'Ceará SP Club SC': 'cearasp_rei',
  // 👑🦡 o Texugo Rei carimba o gol do Império FC (leodicasttro, 20/11).
  'Império FC': 'imperio_texugo',
  'Imperio FC': 'imperio_texugo',
  'Império F.C': 'imperio_texugo',
  'Império F.C.': 'imperio_texugo',
  'Império EC': 'imperio_texugo',
  'Império SC': 'imperio_texugo',
  // ⚫⚓ o Craque Tunaldo carimba o gol do Tunaldo FC (faertes9, 22/11).
  'Tunaldo FC': 'tunaldo_craque',
  'Tunaldo': 'tunaldo_craque',
  'Tunaldo F.C': 'tunaldo_craque',
  'Tunaldo F.C.': 'tunaldo_craque',
  'Tunaldo EC': 'tunaldo_craque',
  'Tunaldo SC': 'tunaldo_craque',
  // 🐸👑 o Pererecão carimba o gol do Pirituba SF (pedrosilveira0810, 23/11).
  'Pirituba SF': 'pirituba_pererecao',
  // 🎩🐇 a Alice carimba o gol do Daddy & Alice in Borderland (mickael.mearepresentacoes, 10/12).
  'Daddy & Alice in Borderland': 'daddyalice_alice',
  'Daddy & Alice': 'daddyalice_alice',
  'Daddy & Alice FC': 'daddyalice_alice',
  'Daddy & Alice EC': 'daddyalice_alice',
  'Daddy & Alice in Borderland FC': 'daddyalice_alice',
  'Daddy & Alice in Borderland EC': 'daddyalice_alice',
  // 🦅💚 a Águia carimba o gol do Sporting Alagoas (marcelinho77augusto77, 11/12).
  'Sporting Alagoas': 'sportingalagoas_aguia',
  'Sporting Alagoas FC': 'sportingalagoas_aguia',
  'Sporting Alagoas EC': 'sportingalagoas_aguia',
  'Sporting Alagoas SC': 'sportingalagoas_aguia',
  // 👑🍷 o Pensador carimba o gol do Femininos FC (matheusferrettia, 02/12).
  'Femininos FC': 'femininos_pensador',
  'Femininos': 'femininos_pensador',
  'Femininos EC': 'femininos_pensador',
  'Femininos SC': 'femininos_pensador',
  // 🐷💚 o Gobato carimba o gol do Vila Yolanda FC (vf291204, 30/11).
  'Vila Yolanda FC': 'vilayolanda_gobato',
  'Vila Yolanda': 'vilayolanda_gobato',
  'Vila Yolanda EC': 'vilayolanda_gobato',
  'Palmeiras Vila Yolanda': 'vilayolanda_gobato',
  'Palmeiras Vila Yolanda FC': 'vilayolanda_gobato',
  // 🎸👑 o Beto carimba o gol do Sport Clube Betasso (caiomooca2013, 23/11).
  'Sport Clube Betasso': 'betasso_beto',
  'Betasso': 'betasso_beto',
  'Betasso FC': 'betasso_beto',
  'Betasso EC': 'betasso_beto',
  'Betasso SC': 'betasso_beto',
  'Betasso Sport Clube': 'betasso_beto',
  'SC Betasso': 'betasso_beto',
  'Pirituba': 'pirituba_pererecao',
  'Pirituba Sex Football': 'pirituba_pererecao',
  'Pirituba FC': 'pirituba_pererecao',
  'Pirituba EC': 'pirituba_pererecao',
  'Pirituba S.F': 'pirituba_pererecao',
  // 🐆 a Pantera carimba o gol do Eight8 FC (hugopereirabrito, ex-Lavras FC) (25/11: renomeado de Lavras FC → Eight8 FC a pedido do Diego; o nome Lavras FC ficou LIVRE pra qualquer um).
  'Eight8 FC': 'lavras_pantera',
  'Eight8': 'lavras_pantera',
  'Eight8 EC': 'lavras_pantera',
  'Eight8 SC': 'lavras_pantera',
  // 🐆 Lavras FC (lavrasfc.pro, 26/11) — exceção do Diego: a MESMA Pantera do Eight8 FC
  'Lavras FC': 'lavras_pantera',
  'Lavras': 'lavras_pantera',
  'Lavras EC': 'lavras_pantera',
  'Lavras SC': 'lavras_pantera',
  // 🦁 o Leão da Tuf carimba o gol do Leões da Tuf EC (sergioricardocf16, 14/11).
  'Leões da Tuf EC': 'leoestuf_leao',
  'Leões da Tuf': 'leoestuf_leao',
  'Leões da Tuf FC': 'leoestuf_leao',
  'Leões da Tuf SC': 'leoestuf_leao',
  // 🧤 o Paredão carimba o gol do Duarte FC (luizfelipeduarte212, 18/11).
  // 👁️ o Atormentador carimba o gol do Obelisko FC (felipefazzio, 18/11).
  // 🦊 a Raposa Cabulosa carimba o gol do Cabuloso JP (rafaelazevedo455, 21/11).
  'Cabuloso JP': 'cabuloso_raposa',
  'Cabulosojp': 'cabuloso_raposa',
  'Cabuloso JP FC': 'cabuloso_raposa',
  'Cabuloso JP EC': 'cabuloso_raposa',
  'Cabuloso JP SC': 'cabuloso_raposa',
  'Obelisko FC': 'obelisko_atormentador',
  'Obelisko': 'obelisko_atormentador',
  'Obelisko EC': 'obelisko_atormentador',
  'Obelisko SC': 'obelisko_atormentador',
  'Duarte FC': 'duarte_paredao',
  'Duarte': 'duarte_paredao',
  'Duarte EC': 'duarte_paredao',
  'Duarte SC': 'duarte_paredao',
  'Cabritiiin F.C': 'cabritiiin_bode',
  'Cabritiiin FC': 'cabritiiin_bode',
  'Cabritiiin': 'cabritiiin_bode',
  'Cabritiiin EC': 'cabritiiin_bode',
  'Cabritiiin SC': 'cabritiiin_bode',
  // 🦁 o Leão carimba o gol do Vila Esporte Clube (oluisantonio.contato, 27/10).
  'Vila Esporte Clube': 'vila_leao',
  'Vila Esporte Clube FC': 'vila_leao',
  'Vila Esporte Clube EC': 'vila_leao',
  'Vila Esporte Clube SC': 'vila_leao',
  'Imperador SAF': 'vila_leao',
  // 🐐 o Bode Rei carimba o gol do Neymar FC (sheeryarie772, 21/10).
  'Neymar_FC': 'neymarfc_bode', // o nome que ele usa (com underline)
  'Neymar FC': 'neymarfc_bode',
  'Neymar': 'neymarfc_bode',
  'Neymar EC': 'neymarfc_bode',
  'Neymar SC': 'neymarfc_bode',
  'Galáxia EC': 'neymarfc_bode',
  // 🐰 o Labubu carimba o gol do Labubu FC (caelborba, 14/10).
  'Labubu FC': 'labubu',
  'Labubu': 'labubu',
  'Labubu EC': 'labubu',
  'Labubu SC': 'labubu',
  // 💴 o Ninja carimba o gol do Rossini Money (luizeduardorossini0013, 12/10).
  'Rossini Money': 'rossini_ninja',
  'Rossini Money FC': 'rossini_ninja',
  'Rossini Money EC': 'rossini_ninja',
  'Rossini Money SC': 'rossini_ninja',
  // 🥊 o Lutador carimba o gol do Inter Vale FC (marcus.viniciuslopessantos79, 12/10).
  'Inter Vale FC': 'intervale_lutador',
  'Inter Vale': 'intervale_lutador',
  'Inter Vale EC': 'intervale_lutador',
  'Inter Vale SC': 'intervale_lutador',
  // 😜 o Arrogantchi carimba o gol do Arrogantchi FC (heitormonaco98, 08/10).
  'Arrogantchi FC': 'arrogantchi_boleiro',
  'Arrogantchi': 'arrogantchi_boleiro',
  'Arrogantchi EC': 'arrogantchi_boleiro',
  'Arrogantchi SC': 'arrogantchi_boleiro',
  // 🦅 o Urubu Malvadão carimba o gol do Mengão Malvadão (atilasoaresjr21, 06/10).
  'Mengão Malvadão': 'mengao_urubu',
  'Mengão Malvadão FC': 'mengao_urubu',
  'Mengão Malvadão EC': 'mengao_urubu',
  'Mengão Malvadão SC': 'mengao_urubu',
  // 🦅 o Gavião carimba o gol do Gaviões SCCP (kauealves584, 02/10).
  'Gaviões SCCP': 'gavioes_gaviao',
  'Gaviões SCCP FC': 'gavioes_gaviao',
  'Gaviões SCCP EC': 'gavioes_gaviao',
  'Gaviões SCCP SC': 'gavioes_gaviao',
  // 🔴 o Saci carimba o gol do Guimarães SCI (jadriovani, 02/10).
  'Guimarães SCI': 'guimaraes_saci',
  'Guimarães SCI FC': 'guimaraes_saci',
  'Guimarães SCI EC': 'guimaraes_saci',
  // 👒 o Madruga carimba o gol do Real Madruga (luck.45, 02/10).
  'Real Madruga': 'madruga_boleiro',
  'Real Madruga FC': 'madruga_boleiro',
  'Real Madruga EC': 'madruga_boleiro',
  'Real Madruga SC': 'madruga_boleiro',
  'Julia Barranquila': 'julia_tubarao',
  'Julia Barranquila FC': 'julia_tubarao',
  'Julia Barranquila EC': 'julia_tubarao',
  'Julia Barranquila SC': 'julia_tubarao',
  'Fabulous EC': 'fabulous_aguia',
  'Fabulous': 'fabulous_aguia',
  'Fabulous FC': 'fabulous_aguia',
  'Fabulous SC': 'fabulous_aguia',
  'Grêmio FBPA': 'gremio_gaucho',
  'Gremio FBPA': 'gremio_gaucho',
  'Grêmio FBPA FC': 'gremio_gaucho',
  'Grêmio FBPA EC': 'gremio_gaucho',
  'Pantera Negra FC': 'pantera_negra',
  'Pantera Negra': 'pantera_negra',
  'Pantera Negra EC': 'pantera_negra',
  'Pantera Negra SC': 'pantera_negra',
  'Miúdo EC': 'pantera_negra',
  'Marreco FC': 'marreco_rei',
  'Marreco': 'marreco_rei',
  'Marreco EC': 'marreco_rei',
  'Marreco SC': 'marreco_rei',
  'Inter Estadual': 'marreco_rei',
  'Futpoint FC': 'futpoint_bola', // 📍 o Pontinho carimba o placar (gfpicolo13, 19/08) — RESERVA DE NOME (sócio, não batismo)
}

// 7️⃣ carimbo exclusivo do Seven City: o sete dourado com borda preta grossa.
// Fica fora de MASCOTES de propósito — não é mascote de festão, é só o carimbo.
const SETE_SEVEN = (
  <svg width="134" height="168" viewBox="0 0 120 150" aria-hidden="true">
    <path d="M22 18 L104 18 L98 46 L62 140 L28 140 L64 50 L18 50 Z" fill="#C9A227" stroke={INK} strokeWidth="7" strokeLinejoin="round" />
  </svg>
)

// 🏷️ NOME PRÓPRIO da mascote (o dono batiza a mascote, não só o clube).
// Hoje isso ainda NÃO aparece na tela — o card do perfil escreve só "mascote".
// Fica registrado aqui pra virar rótulo quando o Diego aprovar o mockup; quem
// não estiver nesta lista continua caindo no "mascote" genérico de sempre.
export const MASCOTE_NOME: Record<string, string> = {
  cobra_arruda: 'Cobra Coral', // 🐍 Tricolor do Arruda FC (Geovany Souza, 16/08)
  coringa_diniz: 'O Coringa',  // 🃏 Coringas do Diniz (Lucas Calefi, 16/08)
  eros_nina: 'Nina',           // 🐶 Eros FC — a cachorrinha do dono
  maite: 'Maitê',              // 💚 Desportivo Montreal — homenagem à filha do Gabriel
  nata_palhaco: 'O Palhaço',   // 🤡 Nata de SP (pedrinhocamisa8, 17/08)
  theuzudo_morcego: 'Theuzinho', // 🦇 Theuzudo FC (matheusfilipealves, 21/08)
  saoluiz_pitbull: 'Luizão',     // 🐶 São Luiz FC (gabrielnegreirosamaral99, 21/08)
  papao_lobo: 'O Papão',         // 🐺 Papão United Madrid (agrostinho88, 23/08)
  takahdao_papagaio: 'O Papagaio', // 🦜 Al Takahdao FC (fontourajoao04, 01/09)
  stocco_lobo: 'O Relâmpago', // ⚡🐺 Stocco FC (stoccoassessoria, 04/09) — tirado do "OS RELÂMPAGOS" que o dono pôs na manga da camisa
  bagres_bagre: 'O Bagre', // 🐟 Bagres 1993 (caiohcris, 06/09) — o bagre de boné do escudo. ⚠️ nome PROVISÓRIO: a arte veio sem nome de mascote, confirmar com o dono
  vidraceiro_vidro: 'O Cristal', // 🪟 Vidraceiro FC (guiouriques, 05/09) — a chapa de vidro do escudo. ✅ nome CONFIRMADO pelo Diego ("mascote tudo bem ser Cristal", 05/09)
  sodeussabe_anjo: 'O Anjo', // 🙏 Só Deus Sabe FC (09/09) — o anjo de joelhos no gramado, chorando pro céu. nome CONFIRMADO pelo Diego em 09/09 ("tá certo os nomes")
  bagreswallst_bagre: 'O Bagre Investidor', // 🐟📉 Bagres de Wall Street FC (09/09) — o bagre de terno, coroa e charuto sentado no caixote. nome CONFIRMADO pelo Diego em 09/09 ("tá certo os nomes")
  bichodaseda_bicho: 'O Bicho da Seda', // 🐛 Bicho da Seda (09/09) — o bicho de óculos escuros, braços cruzados e pé na bola. nome CONFIRMADO pelo Diego em 09/09 ("tá certo os nomes")
  xurupitas_gosma: 'O Xurupita', // 🟢 Xurupitas FC (09/09) — a gosma verde de sorriso maroto e pé na bola. ⚠️ nome PROVISÓRIO: a arte veio sem nome de mascote, confirmar com o Diego/dono
  trevo_seven: 'O Sortudo', // 🍀 Seven City — 17/10 a arte virou o boleiro de chapéu preto com a moeda da sorte (a key continua trevo_seven pra não quebrar save). ⚠️ nome PROVISÓRIO: a arte veio sem nome de mascote, confirmar com o Diego/dono
  leiteverdade_vaca: 'A Mimosa', // 🐮 Leite de Verdade FC (10/09) — a vaca de chapéu de palha e óculos escuros. ⚠️ nome PROVISÓRIO: a arte veio sem nome de mascote, confirmar com o Diego/dono
  porco: 'O Xurupita', // 🧷 chave antiga (10/08) — mesma mascote
  mariposa: 'O Bicho da Seda', // 🧷 chave antiga (10/08) — mesma mascote
  falad10_d10: 'O D10', // 🎙️ Fala D10 (diegohdsf, 09/09) — a caricatura do dono, de megafone. ⚠️ nome PROVISÓRIO: a arte veio sem nome de mascote, confirmar com o dono
  bonanca_selecta: 'O Selecta', // 🔊 Bonança SSFC (duselecta, 09/09) — o paredão de som que joga de camisa 10. ⚠️ nome PROVISÓRIO: a arte veio sem nome de mascote, confirmar com o dono
  brigadegalo_galo: 'O Galo', // 🐓 Briga de Galo FC (pedrovianacarneiroq, 08/09) — o galo de punhos fechados do escudo. ⚠️ nome PROVISÓRIO: a arte veio sem nome de mascote, confirmar com o dono
  raivacajuri_lutador: 'O Raiva', // 🥊 Raiva Cajuri FC (feliperamiro0501, 16/09) — o lutador mascarado
  reidabola_leao: 'O Rei', // 👑🦁 Rei da Bola FC (caiobegnamii, 16/09) — o leão coroado
  porco_marinheiro: 'O Marujo', // ⚓🐷 Marinheiros AS (feehcamp11, 16/09) — o porco marujo de cachimbo e espinafre. ⚠️ nome PROVISÓRIO: a arte veio sem nome de mascote, confirmar com o dono
  gugu_bigode: 'O Bigode', // ⚽🥋 White Thigs do GuGu (18/09) — o torcedor de bucket hat no bloco "COXA SEMPRE". ⚠️ nome PROVISÓRIO: a prancha veio sem nome de mascote, confirmar com o dono
  pesadelo_lobo: 'O Pesadelo', // 🌑🐺 Pesadelo Verde FC (portaltech.ep, 18/09) — desde 19/09 é o lobo de armadura com a espada e o pé na bola (era o lobo uivando). ⚠️ nome PROVISÓRIO: as duas artes vieram sem nome de mascote, confirmar com o dono
  leao_thor: 'O Leão de Thor', // 🦁⚡ Remoçada (luiz.maia.luiz, arte do dono em 18/09) — o Leão do Remo de elmo alado com o Mjölnir. ⚠️ nome PROVISÓRIO: a arte veio sem nome de mascote, confirmar com o dono
  raposa: 'A Bestia', // 🦊 La Bestia Negra (eltonfrossard45, 18/09) — a raposa azul do escudo. ⚠️ nome PROVISÓRIO: a arte veio sem nome de mascote, confirmar com o dono
  fridao_cavalo: 'O Fridão', // 🐴 Fridão FC (felipe.ofrida, 16/09) — o cavalo alvinegro coroado, de crina branca. ⚠️ nome PROVISÓRIO: a arte veio sem nome de mascote, confirmar com o dono
  marolado: 'O Marolado', // 🛡️🌱 Marolados FC (paisagensetrilha, 16/09) — o moleque rastafari da várzea. ⚠️ nome PROVISÓRIO: a arte veio sem nome de mascote, confirmar com o dono
  scorporila: 'O Scorporila', // 🦍🦂 Scorporila FC (lucassrribeiroo2023, 16/09) — o gorila-escorpião. ⚠️ nome PROVISÓRIO: a arte veio sem nome de mascote, confirmar com o dono
  gatao_bfc: 'O Gatão', // 🛡️🐈 Barcenite FC (ricardopessoafreire, 16/09) — o gato de braços cruzados. ⚠️ nome PROVISÓRIO: a arte veio sem nome de mascote, confirmar com o dono
  galo: 'O Nightfull', // 🐓🌙 Nightfull FC (guilhermevictor539, 16/09) — o galo guerreiro da noite. ⚠️ nome PROVISÓRIO: a arte veio sem nome de mascote, confirmar com o dono
  careca_ruivo: 'O Murriz', // ⚔️ Murriz FC (msb102010, 16/09) — o guerreiro de barba ruiva e machado-de-bola. ⚠️ nome PROVISÓRIO: a arte veio sem nome de mascote, confirmar com o dono
  bailao_espelho: 'O Bailão', // 🪩 Inter de Bailão (matheus223lms, 14/09) — a bola de espelho. ⚠️ a chave antiga era `alface`; o banco (esc_socios.mascote_key) foi atualizado junto.
  internacional_siuuu: 'O Siuuu', // 👑 Internacional de Madrid (matheusstefanello372, 14/09) — o grito coroado é a marca do clube. A chave fica `internacional_siuuu` porque já está gravada no banco (esc_socios.mascote_key).
  saomarcos_porco: 'Marcos', // 😇 São Marcos Antônio FC (marcomak03, 13/09) — a mascote é o próprio Marcos, o goleiro de auréola (palavras do Diego: "Mascote do São Marcos é o Marcos mesmo"); o porquinho vai junto na arte. A chave fica `saomarcos_porco` porque já está gravada no banco (esc_socios.mascote_key).
  sistematizados_streamer: 'O Sistematizado', // 🎮 Sistematizados FC (gaancaxd, 07/09) — a caricatura do streamer, com headset e controle. ⚠️ nome PROVISÓRIO: a arte veio sem nome de mascote, confirmar com o dono
  novaeclipse_eclipse: 'O Eclipse', // 🌑 Nova Eclipse FC (jh9415474, 07/09) — o jogador encapuzado com o eclipse no lugar do rosto. ⚠️ nome PROVISÓRIO: a arte veio sem nome de mascote, confirmar com o dono
  finalboss_touro: 'O Boss', // 🐂 Final Boss FC (gustavo99828, 05/09) — o touro do escudo. ⚠️ nome PROVISÓRIO: a arte veio sem nome de mascote, então é pra confirmar com o dono
  capsule_dragao: 'O DragonBola', // 🐉 Corporação Capsule FC (contatovegetta14, 03/09) — o nome que o dono deu
  jurubeba_meia: 'A Meia na Canela', // 🧦 Jurubeba FC (luizguilhermeps, 02/09) — é o que está escrito no escudo dele
  lluch_menino: 'O Esquecido',   // 🏠 Esqueceram do Lluch FC (lluchmarcel81, 28/08)
  leao_estradinha: 'O Leão',     // 🦁 Leão da Estradinha (jorgericardo777, 23/08)
  neymarzetti_mascarado: 'O Mascarado', // 🦇 Neymarzetti (diego.c.fonseca, 24/08)
  milhaca_boleiro: 'O Milhaça',  // 🌽 Milhaça FC (igormarquesn99, 24/08)
  skyy_aguia: 'A Águia',       // 🦅 Skyy FC (matheusncruz1, 17/08)
  bigao: 'O Bigão',            // 🧢 Crias do Bigão (giovannecastro784, 17/08)
  marreco_rei: 'O Rei do Cais', // 🦆👑 Marreco FC (lucasigorbortoliniii, 19/09)
  pantera_negra: 'A Pantera',  // 🐆👑 Pantera Negra FC (ericrabelo29, 20/09)
  vasco_pirata: 'O Pirata', // ⚽🏴‍☠️ Vasco SAF (brunnodeluca90, 24/09)
  cruzeiro_lobo_rei: 'O Lobo Rei', // ⭐🐺 Cruzeiro de Berretinho (weslleygomes749, 25/09)
  el_mineiro_galo_doido: 'O Galo Doido', // 🐓 El Mineiro (bastosmbc, 27/09)
  guimaraes_saci: 'O Saci', // 🔴 Guimarães SCI (jadriovani, 02/10)
  gavioes_gaviao: 'O Gavião', // 🦅 Gaviões SCCP (kauealves584, 02/10)
  vieira_diabo: 'O Diabo', // 😈 Vieira FC (felipe.vrod10, 03/10)
  mengao_urubu: 'O Urubu Malvadão', // 🦅 Mengão Malvadão (atilasoaresjr21, 06/10)
  cuiudos: 'O Cuiudo', // 🤠 Cuiudos FC (matheussoaresg2018, 17/10)
  wenmilan_diaba: 'A Diabinha', // 😈 Wen Milan B (vittor@tidex, 17/10)
  chelsao_leao: 'O Leão da Massa', // 🦁 Chelsão da Massa FC (ccaonta, 16/10)
  piranhao_presidente: 'O Presidente', // 🏛️ Piranhão FC (bruno.cunha2007, 29/10)
  doubleduo_streamer: 'O Streamer', // 🎮 Double Duo FC (doublecontatocomercial, 09/11)
  calabresos_rei: 'O Rei Calabresa', // 🌭 Calabresos FC (silviovicente87, 11/11)
  goti_rei: 'O Goti', // 😴 Goti FC (klebim877, 11/11)
  monarca_rei: 'O Monarca', // 👑 Monarca Tricolor (danieltorresreus, 05/11)
  paizao_cartola: 'O Paizão', // 🎩 Paizão FC (enzocromero9, 30/10)
  principe_rubronegro: 'O Príncipe', // 👑 Príncipe Rubro Negro (pedroglima50, 02/11)
  puma_milan: 'O Puma', // 🐆 Milan Recifense (danicorreafilho, 05/11)
  lulubaba_goleiro: 'O Goleiro', // 🧤 Lulubaba FC (lucasfonseca363, 29/10)
  dsouza_pitbull: 'O Pitbull', // 🐶 dSouza FC (alexandre12cdm, 28/10)
  reffatti_gamer: 'O Reffatti', // 🎮 Reffatti FC (leoreffattig, 15/11)
  hgigantes_vovo: 'O Vovô Gigante', // 🧔 História dos Gigantes (will.a.n, 16/11)
  cearasp_rei: 'O Rei', // 👑 Ceará SP Club (lucasnicodemosqq, 19/11)
  imperio_texugo: 'O Texugo Rei', // 👑🦡 Império FC (leodicasttro, 20/11)
  vilayolanda_gobato: 'Gobato', // 🐷💚 Vila Yolanda FC (vf291204, Fundador de 30/11)
  daddyalice_alice: 'Alice', // 🎩🐇 Daddy & Alice in Borderland (mickael.mearepresentacoes, Fundador nº33, 10/12)
  sportingalagoas_aguia: 'Águia do SCA', // 🦅💚 Sporting Alagoas (marcelinho77augusto77, Batismo de 11/12) — nome provisório, falta o dono confirmar
  femininos_pensador: 'O Pensador', // 👑🍷 Femininos FC (matheusferrettia, Fundador de 02/12)
  betasso_beto: 'Apenas um Beto', // 🎸👑 Sport Clube Betasso (caiomooca2013, Fundador de 23/11)
  pirituba_pererecao: 'Pererecão', // 🐸👑 Pirituba SF (pedrosilveira0810, Fundador de 23/11)
  tunaldo_craque: 'O Craque Tunaldo', // ⚫⚓ Tunaldo FC (faertes9, batismo de 22/11)
  lavras_pantera: 'A Pantera', // 🐆 Lavras FC (hugopereirabrito, 16/11)
  leoestuf_leao: 'O Leão da Tuf', // 🦁 Leões da Tuf EC (sergioricardocf16, 14/11)
  cabuloso_raposa: 'A Raposa Cabulosa', // 🦊 Cabuloso JP (rafaelazevedo455, 21/11)
  obelisko_atormentador: 'O Atormentador', // 👁️ Obelisko FC (felipefazzio, 18/11)
  duarte_paredao: 'O Paredão', // 🧤 Duarte FC (luizfelipeduarte212, 18/11)
  cabritiiin_bode: 'O Cabritiiin', // 🐐 Cabritiiin F.C (lucassaboia14, 13/11)
  vila_leao: 'O Leão', // 🦁 Vila Esporte Clube (oluisantonio.contato, 27/10)
  neymarfc_bode: 'O Bode Rei', // 🐐 Neymar FC (sheeryarie772, 21/10)
  labubu: 'O Labubu', // 🐰 Labubu FC (caelborba, 14/10)
  comverissimo: 'O Verissimo', // 🟢 ComVerissimo FC (cesar.verissimo27, 15/10)
  rossini_ninja: 'O Ninja', // 💴 Rossini Money (luizeduardorossini0013, 12/10)
  intervale_lutador: 'O Lutador', // 🥊 Inter Vale FC (marcus.viniciuslopessantos79, 12/10)
  arrogantchi_boleiro: 'O Arrogantchi', // 😜 Arrogantchi FC (heitormonaco98, 08/10)
  leprince_galo_rei: 'O Galo Rei', // 🐓👑 Le Prince FC (henriquejunger07, 08/10)
  k9_rei: 'O Rei K9', // 👑 K9 FC (kelvinoliveiraandradeenunes, 06/10)
  madruga_boleiro: 'O Madruga', // 👒 Real Madruga (luck.45, 02/10)
  julia_tubarao: 'O Tubarão', // 🦈🔴⚪ Julia Barranquila (dondeestasleomessi10, 24/09)
  fabulous_aguia: 'A Fabulosa', // 🦅🔴⚫ Fabulous EC (koeppfabio, 23/09)
  gremio_gaucho: 'O Gaúcho',   // 🔵⚫⚪ Grêmio FBPA (danieldias11, 21/09)
  futpoint_bola: 'O Pontinho', // 📍 Futpoint FC (gfpicolo13, 19/08)
  manfre_gralha: 'A Gralha',   // 🐦‍⬛ Manfré FC (danielmanfre5, 30/08)
}

// 🎯 MASCOTE DE CORPO INTEIRO QUE CARIMBA DO **PEITO PRA CIMA** (Diego 24/08).
// Palavras dele: *"na animação quero só q apareça do peito p cima qd faz gol…
// pq ele vai aparecer em todos os lugares inteiro. Só no gol q é do peito p
// cima"*.
// Faz sentido e é de graça: mascote que é GENTE INTEIRA (cabeça aos pés) fica
// com a cara minúscula quando espremido em 176px de altura — no carimbo, que é
// um flash rápido, ninguém reconhece o boneco. Cortando no peito, o rosto
// aparece grande.
// ⚖️ E o corte é feito em CSS, no MESMO arquivo .webp: **0 KB a mais**, nenhuma
// arte nova (a regra de peso do batismo continua respeitada).
// Só entra aqui quem é figura humana de corpo inteiro; bicho continua inteiro.
const CARIMBO_BUSTO: Record<string, { src: string; alt: string }> = {
  milhaca_boleiro: { src: milhacaMascoteImg, alt: 'O Milhaça — Milhaça FC' },
  neymarzetti_mascarado: { src: neymarzettiMascoteImg, alt: 'O Mascarado — Neymarzetti' },
}
const bustoDe = (src: string, alt: string) => (
  // a janela mostra os ~38% de cima da arte (cabeça + peito) e o resto fica fora
  <div style={{ height: 176, width: 176, overflow: 'hidden', display: 'flex', justifyContent: 'center', alignItems: 'flex-start', flex: 'none' }}>
    <img src={src} alt={alt} style={{ height: 176 / 0.38, width: 'auto', objectFit: 'contain', display: 'block' }} />
  </div>
)

// 🎁 08/09: a chave da mascote de um clube — lista fixa primeiro; se o nome não
// está lá MAS é o do MEU clube e eu sou dono de batismo, vale a minha mascote
// (regra do Diego: mimo segue o E-MAIL, o dono renomeia e não perde). Ver mimos.ts.
const carimboKey = (time: string): string | undefined => {
  // 1º a lista FIXA: nome de clube batizado ganha de tudo — assim ninguém rouba
  //    arte alheia digitando o nome do clube dos outros
  const fixa = CARIMBO_GOL[time]
  if (fixa) return fixa
  // 2º o que o SERVIDOR disse sobre os assentos DESTA sala (18/09): é o que faz a
  //    mascote do amigo carimbar o gol pra TODO MUNDO, mesmo com ele jogando com
  //    outro nome — ordem do Diego, *"deve aparecer nos times de batismo p todo mundo"*
  const daSala = mascoteDaSala(time)
  if (daSala) return daSala
  // 3º o meu próprio batismo (vale offline também, onde não existe sala)
  return ehMeuClube(time) ? (meuMascoteBatismo() ?? undefined) : undefined
}

/** 🔑 a chave da mascote de um clube, pelo MESMO caminho do carimbo de gol: lista fixa
 *  (com os nomes velhos/variações) → o que o servidor disse sobre os assentos da sala
 *  (dono jogando com outro nome) → o meu próprio batismo. Usada pela Entrada de Gala. */
export const mascoteKeyDoTime = (time: string): string | undefined => carimboKey(time)

// arte do carimbo de um clube (ou null se ele não é batizado / não tem mascote)
export const carimboDoTime = (time: string): ReactNode | null => {
  const k = carimboKey(time)
  if (!k) return null
  if (k === 'sete_seven') return SETE_SEVEN
  const busto = CARIMBO_BUSTO[k]
  if (busto) return bustoDe(busto.src, busto.alt)
  return MASCOTES[k] ?? null
}

// 👑 a mascote INTEIRA de um clube (sem o recorte de busto do carimbo de gol) —
// é a que a Entrada de Gala e a linha dourada da sala usam (28/09: no busto o
// Neymarzetti saía cortado, só a cabeça). `null` = clube sem batismo/mascote.
export const mascoteInteiraDoTime = (time: string): ReactNode | null => {
  const k = carimboKey(time)
  if (!k) return null
  if (k === 'sete_seven') return SETE_SEVEN
  return MASCOTES[k] ?? null
}

// ─── 🎬 CADA MASCOTE COMEMORA DO SEU JEITO (Diego, 17/08) ───────────────────
// Palavras dele: *"na comemoração do gol cada mascote tem que ter suas
// individualidades. Se é águia tem que ser algo relacionado a águia. Cada um é
// o que depende do outro, as coisas que faz"*. Antes TODO mundo entrava com o
// mesmo carimbo (`coCarimba`): caía girado e sumia. Agora o movimento combina
// com o bicho — a águia MERGULHA de cima, o palhaço QUICA, a cobra RASTEJA
// pelo lado, o coringa vira no ar feito carta sendo dada.
//
// 📌 DECIDIDO ASSIM depois de uma ida e volta com o Diego, e o histórico fica
// aqui pra ninguém "corrigir" de novo achando que é engano: ele chegou a pedir
// *"no gol tem que ser igual pra todos"*, eu tirei, e em seguida ele mandou
// *"volte o gol como estava, que você tinha feito no anterior"*. Ou seja, vale
// o que está aqui: **gol E título, os dois por mascote**.
//
// 🛡️ Duas regras que não mudam, custe o que custar:
//   1. o tempo é o MESMO (1,7s) e o carimbo continua `pointer-events:none` —
//      regra de ouro do Diego: zoeira nova nunca atrasa o ritmo do jogo;
//   2. mascote sem entrada própria cai no `coCarimba` de sempre — ninguém
//      perde o que já tinha, e batismo novo nasce funcionando mesmo antes de
//      alguém pensar numa animação pra ele.
export const CARIMBO_ANIM: Record<string, string> = {
  skyy_aguia: 'coVoa',        // 🦅 mergulha de cima e sobe planando de volta
  nata_palhaco: 'coQuica',    // 🤡 entra quicando, gingando pros dois lados
  theuzudo_morcego: 'coVoa',  // 🦇 morcego: mergulha de cima e sobe planando
  saoluiz_pitbull: 'coPulinho', // 🐶 pitbull: chega com pulinho firme, peito estufado
  cobra_arruda: 'coRasteja',  // 🐍 entra rastejando pelo lado, ondulando
  coringa_diniz: 'coCarta',   // 🃏 vira no ar como carta sendo dada na mesa
  sapek_abelha: 'coZumbe',    // 🐝 chega vibrando, parando no ar
  eros_nina: 'coPulinho',     // 🐶 pulinho curto e feliz
  marreco_rei: 'coVoa',       // 🦆 marreco VOA: entra planando, como pato entra no brejo
  futpoint_bola: 'coQuica',   // 📍 é uma BOLA: entra quicando, como bola faz
  manfre_gralha: 'coVoa',     // 🐦‍⬛ gralha: mergulha de cima e sobe planando
}
export const carimboAnimDoTime = (time: string): string =>
  CARIMBO_ANIM[carimboKey(time) ?? ''] ?? 'coCarimba'

// 🏆 e no FESTÃO de campeão a mesma ideia: o bicho atravessa a tela do jeito
// DELE. Quem VOA plana no alto e não tem sombra no chão (era o mais errado de
// todos: a águia quicando no gramado feito bola). Quem RASTEJA ondula colado no
// chão. O resto continua quicando, igual sempre foi.
export const FESTA_JEITO: Record<string, 'voa' | 'rasteja' | 'quica'> = {
  marreco_rei: 'voa', // 🦆 pato voa — na festa de campeão ele plana por cima do placar
  skyy_aguia: 'voa',
  sapek_abelha: 'voa',
  cobra_arruda: 'rasteja',
}

// as entradas em si. Ficam aqui (do lado de quem sabe qual mascote é qual) e
// são injetadas pelo placar ao vivo junto com os keyframes que já existiam.
export const CARIMBO_KEYFRAMES = `
@keyframes coVoa{0%{opacity:0;transform:translate(70px,-96px) scale(1.5) rotate(16deg)}22%{opacity:1;transform:translate(0,6px) scale(1) rotate(-4deg)}34%{transform:translate(0,-4px) scale(1) rotate(2deg)}46%{transform:translate(0,2px) scale(1) rotate(-2deg)}72%{opacity:1;transform:translate(0,0) scale(1) rotate(0)}100%{opacity:0;transform:translate(-46px,-70px) scale(.86) rotate(-12deg)}}
@keyframes coQuica{0%{opacity:0;transform:translateY(-90px) scale(.8) rotate(-16deg)}20%{opacity:1;transform:translateY(0) scale(1.12,.86) rotate(0)}30%{transform:translateY(-26px) scale(.94,1.08) rotate(7deg)}42%{transform:translateY(0) scale(1.08,.9) rotate(0)}52%{transform:translateY(-12px) scale(1) rotate(-6deg)}64%{transform:translateY(0) scale(1.04,.96) rotate(0)}80%{opacity:1;transform:translateY(0) scale(1) rotate(0)}100%{opacity:0;transform:translateY(-30px) scale(1.1) rotate(0)}}
@keyframes coRasteja{0%{opacity:0;transform:translate(-120px,14px) scale(.9) rotate(-6deg)}18%{opacity:1;transform:translate(-30px,-6px) rotate(5deg)}30%{transform:translate(-4px,8px) rotate(-5deg)}42%{transform:translate(14px,-4px) rotate(4deg)}54%{transform:translate(0,4px) rotate(-2deg)}74%{opacity:1;transform:translate(0,0) rotate(0)}100%{opacity:0;transform:translate(96px,10px) scale(.92) rotate(6deg)}}
@keyframes coCarta{0%{opacity:0;transform:translateY(-40px) rotateY(-540deg) scale(.5)}26%{opacity:1;transform:translateY(0) rotateY(0) scale(1.06)}36%{transform:scale(1) rotate(-6deg)}72%{opacity:1;transform:scale(1) rotate(-6deg)}100%{opacity:0;transform:rotateY(180deg) scale(.8)}}
@keyframes coZumbe{0%{opacity:0;transform:translate(60px,-40px) scale(.7)}18%{opacity:1;transform:translate(0,0) scale(1)}24%{transform:translate(-3px,2px)}30%{transform:translate(3px,-2px)}36%{transform:translate(-2px,-2px)}42%{transform:translate(2px,2px)}48%{transform:translate(-2px,1px)}72%{opacity:1;transform:translate(0,0) scale(1)}100%{opacity:0;transform:translate(-40px,-34px) scale(.85)}}
@keyframes coPulinho{0%{opacity:0;transform:translateY(26px) scale(.8)}18%{opacity:1;transform:translateY(0) scale(1)}30%{transform:translateY(-16px) rotate(-6deg)}42%{transform:translateY(0) rotate(0)}52%{transform:translateY(-9px) rotate(5deg)}62%{transform:translateY(0) rotate(0)}78%{opacity:1}100%{opacity:0;transform:translateY(-18px) scale(1.08)}}
`

// 🎉 FESTÃO: overlay de ~4,2s por cima da tela de fim — versão viva do GIF.
// `nome` = time campeão · `mascote` = chave em MASCOTES. Toque pula.
export function FestaoMascote({ nome, mascote, onDone }: { nome: string; mascote: string; onDone: () => void }) {
  const [saindo, setSaindo] = useState(false)
  useEffect(() => {
    const t1 = setTimeout(() => setSaindo(true), 3800)
    const t2 = setTimeout(onDone, 4300)
    return () => { clearTimeout(t1); clearTimeout(t2) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  const art = MASCOTES[mascote]
  const jeitoFesta = FESTA_JEITO[mascote] ?? 'quica'
  if (!art) return null
  // 🍃 o Império Samambaia chove FOLHA no lugar do confete (pedido do Diego 10/08)
  const folhas = mascote === 'samambaia'
  const conf = Array.from({ length: 26 }, (_, i) => ({
    x: (i * 137 + 40) % 100, dur: 2.2 + ((i * 79) % 100) / 70, delay: -((i * 211) % 200) / 100,
    w: 5 + (i % 3) * 2, cor: ['#FFC400', '#E8503A', '#7C3AED', '#41C07A', '#ffffff', '#2E7DD1'][i % 6], rot: (i * 47) % 360,
  }))
  return (
    <div onClick={onDone} style={{ position: 'fixed', inset: 0, zIndex: 99998, overflow: 'hidden', cursor: 'pointer', background: 'radial-gradient(circle at 50% 38%, #1F8C46, #0d3a1e 78%)', opacity: saindo ? 0 : 1, transition: 'opacity .45s' }}>
      <style>{`
        @keyframes fmRaios{0%{transform:translate(-50%,-50%) rotate(0)}100%{transform:translate(-50%,-50%) rotate(360deg)}}
        @keyframes fmCruza{0%{left:-24%}100%{left:104%}}
        @keyframes fmQuica{0%,100%{transform:translateY(0) rotate(-7deg) scaleY(.96)}50%{transform:translateY(-84px) rotate(7deg) scaleY(1.03)}}
        @keyframes fmPlana{0%,100%{transform:translateY(0) rotate(-3deg)}50%{transform:translateY(-30px) rotate(3deg)}}
        @keyframes fmOndula{0%,100%{transform:translateY(0) rotate(-9deg) scaleX(1.03)}50%{transform:translateY(-16px) rotate(9deg) scaleX(.97)}}
        @keyframes fmConf{0%{top:-6%}100%{top:104%}}
        @keyframes fmPulsa{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}
      `}</style>
      <div style={{ position: 'absolute', left: '50%', top: '40%', width: 900, height: 900, borderRadius: 999, animation: 'fmRaios 14s linear infinite', background: 'repeating-conic-gradient(rgba(255,196,0,.20) 0 14deg, transparent 14deg 30deg)' }} />
      {conf.map((c, i) => folhas ? (
        <span key={i} style={{ position: 'absolute', left: `${c.x}%`, top: '-6%', width: c.w + 7, height: c.w + 3, borderRadius: '0 100% 0 100%', background: ['#3AAE63', '#1F8A46', '#136A34'][i % 3], transform: `rotate(${c.rot}deg)`, animation: `fmConf ${c.dur}s linear ${c.delay}s infinite` }} />
      ) : (
        <span key={i} style={{ position: 'absolute', left: `${c.x}%`, top: '-6%', width: c.w, height: c.w + 4, borderRadius: 2, background: c.cor, transform: `rotate(${c.rot}deg)`, animation: `fmConf ${c.dur}s linear ${c.delay}s infinite` }} />
      ))}
      <p style={{ position: 'relative', textAlign: 'center', marginTop: '13vh', fontFamily: 'Oswald, sans-serif', fontWeight: 900, fontSize: 42, color: '#FFC400', textTransform: 'uppercase', textShadow: `3px 3px 0 ${INK}`, letterSpacing: '.04em', lineHeight: 1, animation: 'fmPulsa 1.1s ease-in-out infinite' }}>🏆 Campeão!</p>
      <p style={{ position: 'relative', textAlign: 'center', marginTop: 6, fontFamily: 'Oswald, sans-serif', fontWeight: 800, fontSize: 17, color: '#fff', textTransform: 'uppercase', textShadow: '2px 2px 0 rgba(0,0,0,.7)' }}>{nome}</p>
      {/* 🥬 a mascote SOLTA: atravessa a tela do JEITO DELA (Diego 17/08 — "se é
          águia tem que ser algo relacionado a águia"). Quem voa vai alto e sem
          sombra no chão; quem rasteja ondula rente; o resto quica como sempre. */}
      <div style={{ position: 'absolute', bottom: jeitoFesta === 'voa' ? '40vh' : '16vh', left: '-24%', animation: `fmCruza ${jeitoFesta === 'voa' ? 5.6 : 6.5}s linear infinite` }}>
        <div style={{ animation: `${jeitoFesta === 'voa' ? 'fmPlana 1.5s' : jeitoFesta === 'rasteja' ? 'fmOndula .8s' : 'fmQuica .62s'} ease-in-out infinite` }}>{art}</div>
        {/* sombra no chão só pra quem PISA no chão — bicho voando não tem */}
        {jeitoFesta !== 'voa' && <div style={{ width: 84, height: 12, borderRadius: 999, background: 'rgba(0,0,0,.3)', margin: '4px auto 0' }} />}
      </div>
      <p style={{ position: 'absolute', bottom: '4vh', left: 0, right: 0, textAlign: 'center', fontSize: 11, fontWeight: 800, color: 'rgba(255,255,255,.7)' }}>toque pra pular 👆</p>
    </div>
  )
}
