// 🎽 MANTO DO CORAÇÃO + personalização do sócio (manto/estádio/mascote).
// Fonte OFICIAL: esc_socios no Supabase (Diego seta pelo painel via
// esc_admin_socio_perso). A lista no código vira reserva (beta da conta do
// Diego). A fichinha branca do campinho FICA como é — o coração entra como
// FAIXINHA LISTRADA no topo + barrinha de título, nas cores do clube que o
// dono torce. ⚠️ Nome/escudo de clube REAL nunca aparece: só as CORES.
import { nomeOfensivo } from './nome-ofensivo' // 🚫 21/10
import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import { loggedEmail } from './apoio'
import { registraMeuBatismo } from './mimos'
import { getLang } from './lang' // 🌐 NOME_MSG sai no idioma do botão BR/EN
import { releConta } from './conta-vez' // 📉 30/10: só relê quando a conta muda (ou foi pagar)
import { listrasDeitadas } from './camisas-2d' // 🐍 02/12: listras deitadas (Tricolor do Arruda)

// 🛡️ ESCUDO AVULSO PAGO (19/11) — conta → chave em LOGOS_PRONTAS (escudos.tsx). Quem comprou só o escudo
// (sem batismo/sócio) vê ele no PRÓPRIO clube, pelo e-mail, igual ao escudo de batismo. Os outros jogadores
// continuam vendo o automático (nome igual a outra conta não pode herdar o escudo de quem pagou).
export const ESCUDO_AVULSO_CONTAS: Record<string, string> = {
  'isaaxx2026@gmail.com': 'zz avulso deportivo la puneta', // Deportivo La Puñeta
}

// reserva no código (beta) — conta → [cor1, cor2]
export const MANTO_CONTAS: Record<string, [string, string]> = {
  // 🦁 Leão da Estradinha (jorgericardo777) — vermelho e branco MEDIDOS na camisa da arte nova (13/10)
  'jorgericardo777@gmail.com': ['#950C0D', '#FFFFFF'],
  // 🦇 Neymarzetti — PRETO e BRANCO, MEDIDOS na arte NOVA que o dono mandou (16/09):
  // branco 83,6% do manto, preto 10,3%. A camisa virou BRANCA com detalhe preto.
  // O PRETO vem primeiro de propósito: listra clara em cima da tela creme do jogo
  // some (mesma ordem do Tricolor do Arruda e do Briga de Galo).
  // 🕰️ histórico: era vermelho e preto até 24/08, depois preto e prata (listrada).
  'ofc.toka10@gmail.com': ['#FCDC04', '#055E1D'], // 🧢 Tôka10 — amarelo e verde, MEDIDOS na camisa que o dono mandou (16/09): amarelo 80,4% do manto, verde 11,5%. O AZUL #013088 da touca e do calção é a 3ª cor (MANTO_TRI) — ele é só 0,3% da camisa, mas é 21% do mascote e é a cor do escudo
  'diego.c.fonseca@gmail.com': ['#080908', '#F0EFEF'],
  'adriano.ferrari@quepazseguros.com.br': ['#C2452F', '#141414'], // 🏎️ Ferrari SC — vermelho e preto
  'matheusfilipealves@hotmail.com': ['#F06000', '#0C0C0C'], // 🦇 Theuzudo FC — laranja e preto, MEDIDOS na arte que o dono mandou (21/08)
  'fontourajoao04@gmail.com': ['#00461C', '#EE5400'], // 🦜🛒 Al Takhadao FC — verde e laranja, MEDIDOS na camisa que o dono mandou (01/09)
  // 🦆👑 Marreco FC — VERDE e CREME, MEDIDOS na prancha que o dono mandou (19/09).
  // ⚠️ O verde veio do ESCUDO, não da camisa, e isso é escolha consciente: a camisa
  //    foi renderizada numa cena escura e o pano dela mede #072E1F mesmo na metade
  //    ILUMINADA — quase preto, que na listra fininha do jogo lê como preto e some.
  //    O escudo tem a MESMA tinta, com luz par: #04512A. O creme é da camisa (#E4CDA6,
  //    metade iluminada), que é o tom de areia do pano — o do escudo é mais claro
  //    porque ali é letra. Os dois medidos, nenhum chutado.
  'lucasigorbortoliniii@hotmail.com': ['#04512A', '#E4CDA6'],
  // 🐆👑 Pantera Negra FC — PRETO e DOURADO, MEDIDOS na prancha que o dono mandou
  // (20/09). Medição nas TRÊS peças, e elas concordam: dourado #CB9D3E na camisa
  // (11,3% dela), #DEA152 no escudo, #D38952 no mascote; escuro #0E0C0C na camisa
  // (82,8%).
  // ⚠️ O PRETO É LEVANTADO DE PROPÓSITO (#0E0C0C → #191615), pelo MESMO motivo
  //    já escrito na linha do Futpoint aqui em cima: preto de arte escura, na
  //    listra fininha do jogo, lê como BURACO em vez de tecido. O tom quente
  //    (R>G>B) é o medido; só a luz subiu.
  // ⚠️ E O BANCO GANHA DO CÓDIGO: `meuManto()` lê `esc_socios` primeiro — a linha
  //    dele no banco tem que sair com ESTE par (foi o furo do Manfré, 19 dias com
  //    a cor errada na tela do dono).
  'ericrabelo29@gmail.com': ['#191615', '#CB9D3E'],
  // 🔵⚫⚪ Grêmio FBPA — PRETO e AZUL, MEDIDOS na camisa que o dono mandou (21/09):
  // preto 49,5% do manto, azul 25,2%, branco 9,6%. O BRANCO é a 3ª cor
  // (`MANTO_TRI`), porque o clube é TRICOLOR de verdade e a camisa é listrada
  // azul/preto com filete branco — mesmo caso do Vidraceiro.
  // ⚠️ O preto sobe de #06090B pra #141C24 pelo motivo de sempre (ver Futpoint):
  //    preto de arte escura, na listra fininha, lê como buraco. O tom frio
  //    (R<G<B) é o medido; só a luz subiu.
  'danieldias11@gmail.com': ['#141C24', '#0B6397'],
  // 📍 Futpoint FC — PRETO e DOURADO. O manto dele vivia só na lista pública
  // (`batismos.ts`), e por isso o `npm run batismos` cobrava "manto medido" desde
  // sempre: aqui a chave é o E-MAIL, e é esta lista que decora a tela do PRÓPRIO
  // dono. Em 19/09 o dono mandou a prancha nova e eu REMEDI na camisa dela:
  // preto #0C0909 e dourado #BE8F47 — ou seja, a arte nova CONFIRMOU a cor que o
  // jogo já usava. Fica #181818/#B89040 (o mesmo par de `batismos.ts`, que o
  // `npm run batismos` exige igual): o preto é levantado de propósito, porque
  // #0C0909 é preto de cena escura e na listra fininha do jogo lê como buraco.
  // ⚠️ O BANCO GANHA DO CÓDIGO: `meuManto()` lê `esc_socios` primeiro. Se a linha
  //    dele no banco tiver outra cor, é ela que ele vê — conferir lá também.
  'gfpicolo13@gmail.com': ['#181818', '#B89040'],
  'luizguilhermeps@hotmail.com': ['#F6BB06', '#053F42'], // 🧦 Jurubeba FC — amarelo e verde-petróleo, MEDIDOS na camisa que o dono mandou (02/09)
  'caiohcris@gmail.com': ['#084C2C', '#F3F1EC'], // 🐟 Bagres 1993 — verde-mato e branco, MEDIDOS na camisa que o dono mandou (mediana dos verdes e dos brancos do manto, 06/09). O DOURADO é a 3ª cor, em MANTO_TRI: é a moldura, a coroa e o louro do escudo. ❤️ São Paulo (o Diego confirmou em 19/09)
  'guiouriques@hotmail.com': ['#2186D9', '#080809'], // 🪟 Vidraceiro FC — azul-vidro e preto, MEDIDOS na camisa que o dono mandou (mediana dos azuis e dos pretos do manto, 05/09). O BRANCO é a 3ª cor, em MANTO_TRI: a camisa é listrada azul/preto com filete branco
  'contateste577660006@gmail.com': ['#12100F', '#D19B36'], // 🙏 Só Deus Sabe FC — preto e dourado, MEDIDOS na camisa que o dono mandou (mediana dos pretos, 74% do manto, e dos dourados das listras/gola, 09/09). O BRANCO é a 3ª cor (MANTO_TRI): as nuvens da barra e os filetes das mangas
  'iago.cortellini@gmail.com': ['#100E0D', '#EAAD3D'], // 🐟📉 Bagres de Wall Street FC — preto e dourado, MEDIDOS na camisa que o dono mandou (mediana dos pretos, 84% do manto, e dos dourados do nome/gola/punhos, 09/09). O BRANCO é a 3ª cor (MANTO_TRI): as listras do ombro e o "DE WALL STREET"
  'davisantana1312@gmail.com': ['#0F0F0F', '#E6DED4'], // 🐛 Bicho da Seda — preto e branco-creme, MEDIDOS na camisa que o dono mandou em 09/09 (listras verticais; mediana dos pretos, 54% do manto, e dos claros, 30%). Os FIOS de seda são a 3ª cor (MANTO_TRI)
  // ⚽🏴‍☠️ Vasco SAF — PRETO e BRANCO, MEDIDOS na camisa que o dono mandou (24/09):
  // preto 72% (dois tons), branco 25%. O preto sobe de #080707 pra #161414 pelo motivo
  // de sempre: preto de arte escura, na listra fininha, lê como buraco.
  'brunnodeluca90@gmail.com': ['#161414', '#ECE6E1'],
  // ⭐🐺 Cruzeiro de Berretinho — AZUL e BRANCO, MEDIDOS na camisa que o dono mandou (25/09):
  // azul 92% (mediana #0130AD), branco das listras e das estrelas 2,4% (#F2F9FF).
  'weslleygomes749@gmail.com': ['#0130AD', '#F2F9FF'],
  // 🐓 El Mineiro — PRETO e BRANCO, MEDIDOS na camisa que o dono mandou (27/09):
  // preto 60% (mediana #100C0C), branco das listras 29% (#E1D9D5). O dourado dos frisos (2%) fica de fora.
  'bastosmbc@gmail.com': ['#100C0C', '#E1D9D5'],
  // 🦈🔴⚪ Julia Barranquila — VERMELHO e BRANCO, MEDIDOS na camisa que o dono
  // mandou (24/09): vermelho 31,7% do manto, branco 30,9%. O azul-marinho é só
  // gola e contorno (14%), então fica de fora — 3ª cor só pra tricolor de verdade.
  'dondeestasleomessi10@gmail.com': ['#E60205', '#F7F5F3'],
  // 👒⚪ Real Madruga — BRANCO e PRETO, MEDIDOS na camisa que o dono mandou (02/10):
  // branco 66% (mediana #F3F1F0), preto das listras e da gola 28% (#080706). O dourado
  // dos frisos (2%) fica de fora. O preto sobe pra #161412 pelo motivo de sempre (listra
  // fininha de preto puro lê como buraco); o tom quente medido foi mantido.
  'luck.45@live.com': ['#F3F1F0', '#161412'],
  // 😈🔴⚫ Vieira FC — PRETO e VERMELHO, MEDIDOS na camisa que o dono mandou (03/10): preto 91% (mediana
  // #110D0D, sobe pra #171212 — listra fina de preto puro lê como buraco) e vermelho das listras/gola 5% (#DE1B19).
  'felipe.vrod10@gmail.com': ['#171212', '#DE1B19'],
  // 👑🧊 K9 FC — BRANCO e AZUL, MEDIDOS na camisa que o dono mandou (06/10): branco 81% (mediana #E5E8F3)
  // e azul das listras/gola 3,5% (#0723B4).
  'kelvinoliveiraandradeenunes@gmail.com': ['#E5E8F3', '#0723B4'],
  // 🦅🔴⚫ Mengão Malvadão — VERMELHO e PRETO, MEDIDOS na camisa que o dono mandou (06/10): vermelho das
  // listras 35% (#CE1313) e preto 59% (#171514).
  'atilasoaresjr21@gmail.com': ['#CE1313', '#171514'],
  // 🐓👑 Le Prince FC — PRETO e BRANCO, MEDIDOS na camisa que o dono mandou (08/10): preto 66% (mediana #0F0E0D)
  // e branco das listras 20% (#E6E2DD).
  'henriquejunger07@gmail.com': ['#0F0E0D', '#E6E2DD'],
  // 🟢⚪ ComVerissimo FC — VERDE e BRANCO, MEDIDOS na camisa que o dono mandou (15/10): verde do corpo (#034727)
  // e o branco da gola/punhos (#F0F0EC).
  'cesar.verissimo27@gmail.com': ['#034727', '#F0F0EC'],
  // 🤠🔵 Cuiudos FC — AZUL e AMARELO, MEDIDOS na camisa que o dono mandou (17/10): azul do corpo 77% (mediana #02308B) e o
  // amarelo da gola, dos frisos e do nome (#E7AC0B). O verde dos punhos (3%) fica de fora.
  'matheussoaresg2018@gmail.com': ['#02308B', '#E7AC0B'],
  // 😈🔴⚫ Wen Milan B — VERMELHO e PRETO, MEDIDOS nas listras do peito da camisa que o dono mandou (17/10): #DF1224 e #180F0E.
  'vittor@tidex.com.br': ['#DF1224', '#180F0E'],
  // 🦁🔵 Chelsão da Massa FC — AZUL e DOURADO, MEDIDOS na camisa que o dono mandou (16/10): azul do corpo 77% (mediana
  // #032169) e o dourado dos frisos e do leão do peito (#E4A745). O preto da gola/ombros (14%) some no azul escuro.
  'ccaonta@gmail.com': ['#032169', '#E4A745'],
  // 🐐👑 Neymar FC — CREME e PRETO, MEDIDOS na camisa que o dono mandou (21/10): creme do corpo (mediana dos pixels claros,
  // #F2D8B8) e o preto das faixas, gola e punhos (#090806). O dourado dos frisos fica de fora (manto é de 2 cores).
  // 🐟🏛️ Piranhão FC — PRETO e BRANCO do Botafogo, MEDIDOS na camisa que o dono mandou (29/10): preto das listras (#100F0E) e o
  // branco (#E2E1E1). O dourado da gola e dos punhos fica de fora (manto é de 2 cores).
  'bruno.cunha2007@gmail.com': ['#100F0E', '#E2E1E1'],
  // 👑🎩 Paizão FC — PRETO e DOURADO, MEDIDOS na camisa que o dono mandou (30/10): preto do corpo (66%, #100F0F) e o dourado das
  // pinceladas, gola e punhos (#D99C32).
  // 👑💜 Double Duo FC — PRETO e ROXO, MEDIDOS na camisa que o dono mandou (09/11): preto do corpo (54%, mediana #080508, levantado pra
  // #161016 pelo motivo de sempre: preto de arte escura, na listra fininha, lê como buraco; o tom R≈B é o medido) e o roxo das
  // pinceladas (25%, #A131BF). O AZUL da gola e das faixas (6%, #0170F2) é a 3ª cor, em MANTO_TRI.
  // ⛔ LIGA QUANDO A CONTA EXISTIR (regra 07/09: mimo por e-mail antes da conta = quem criar primeiro leva):
  // 'doublecontatocomercial@gmail.com': ['#161016', '#A131BF'],
  // 👑⚪🔴 Monarca Tricolor — BRANCO e VERMELHO, MEDIDOS na camisa que o dono mandou (05/11): branco do corpo (46%, #F2F1F3) e o
  // vermelho das listras, gola e punhos (#D40101). O PRETO (16%) é a 3ª cor, em MANTO_TRI (tricolor à moda São Paulo).
  'danieltorresreus@gmail.com': ['#F2F1F3', '#D40101'],
  // 👑🌭 Calabresos FC — PRETO e VERMELHO, MEDIDOS na camisa que o dono mandou (11/11): preto do corpo (36%, mediana #140402, levantado
  // pra #16100E pelo motivo de sempre: preto de arte escura, na listra fininha, lê como buraco) e o vermelho das listras (18%, #C71D07).
  // O dourado da gola fica de fora (manto é de 2 cores).
  'silviovicente87@gmail.com': ['#16100E', '#C71D07'],
  // 👑😴 Goti FC — BRANCO e VERMELHO, MEDIDOS na camisa que o dono mandou (11/11): branco do corpo (33%, #FCF9F9) e o vermelho da
  // listra do peito, gola e punhos (#D70506). O PRETO (25%, #0C0909) é a 3ª cor, em MANTO_TRI (tricolor à moda São Paulo, o clube dele).
  'klebim877@gmail.com': ['#FCF9F9', '#D70506'],
  'enzocromero9@gmail.com': ['#100F0F', '#D99C32'],
  // 🐆💜 Milan Recifense — ROXO e PRETO, MEDIDOS na camisa que o dono mandou (05/11): roxo das listras (mediana, #C402F5) e o
  // preto do corpo (#0C060A).
  'danicorreafilho@gmail.com': ['#C402F5', '#0C060A'],
  // 👑🔴⚫ Príncipe Rubro Negro — VERMELHO e PRETO, MEDIDOS na camisa que o dono mandou (02/11): vermelho das listras (mediana,
  // #C3030C) e o preto do corpo (#0D0707).
  'pedroglima50@gmail.com': ['#C3030C', '#0D0707'],
  // 🧤🖤 Lulubaba FC — PRETO e BRANCO do Botafogo, MEDIDOS na camisa NOVA que o dono mandou (29/10, quando virou Fundador):
  // preto do corpo (média dos escuros, #161516) e o branco dos frisos e da gola (#E3E2E2). (A 1ª camisa era amarela e preta.)
  'lucasfonseca363@gmail.com': ['#161516', '#E3E2E2'],
  // 🐶💚 dSouza FC — PRETO e VERDE-NEON, MEDIDOS na camisa que o dono mandou (28/10): preto do corpo (64%, #0A0A09) e o
  // verde-neon das faixas (média dos pixels neon, #73E541).
  'alexandre12cdm@gmail.com': ['#0A0A09', '#73E541'],
  // 🐐👑 Cabritiiin F.C — AZUL e BRANCO, MEDIDOS na camisa que o dono mandou (13/11): azul das listras (mediana, #0159C7) e o
  // branco do corpo (#F6F6F6).
  'lucassaboia14@gmail.com': ['#0159C7', '#F6F6F6'],
  // 🦁🇧🇷 Leões da Tuf EC — BRANCO e VERMELHO, MEDIDOS na camisa que o dono mandou (14/11): branco do corpo (38%, #FEFEFE) e o
  // vermelho das faixas (#E90201). O AZUL das faixas (#0132AF) é a 3ª cor (MANTO_TRI).
  'sergioricardocf16@gmail.com': ['#FEFEFE', '#E90201'],
  // 🎮👑 Reffatti FC — BRANCO e VERDE-NEON, MEDIDOS na camisa que o dono mandou (15/11): branco do corpo (#F9F4FB) e o verde
  // das faixas (#2AF604). O PRETO das faixas é a 3ª cor (MANTO_TRI).
  'leoreffattig@gmail.com': ['#F9F4FB', '#2AF604'],
  // 🧤👑 Duarte FC — PRETO e BRANCO, MEDIDOS na camisa que o dono mandou (18/11): preto 57% do manto (#101010), branco 26%
  // (#F1F1F0). O PRETO vem primeiro porque listra clara na tela creme some. O DOURADO da gola e dos punhos é a 3ª cor (MANTO_TRI).
  'luizfelipeduarte212@gmail.com': ['#101010', '#F1F1F0'],
  // 👁️👑 Obelisko FC — PRETO e ROXO, MEDIDOS na camisa que o dono mandou (18/11): preto 61% do manto (#0F0E18) e o roxo das
  // faixas (#862EE0). O AZUL do monstro no peito (#4853AB) é a 3ª cor (MANTO_TRI).
  'felipefazzio@gmail.com': ['#0F0E18', '#862EE0'],
  // 🦊👑 Cabuloso JP — AZUL e BRANCO, MEDIDOS na camisa que o dono mandou (21/11): azul do corpo (#00208C, mediana dos azuis) e o
  // branco/prata das faixas e da gola (#EFEEF0).
  'rafaelazevedo455@gmail.com': ['#00208C', '#EFEEF0'],
  // 🧔⚽ História dos Gigantes — CREME e MARROM, MEDIDOS na camisa que o dono mandou (16/11): creme do corpo (#FEE9BD) e o marrom
  // da faixa/gola (#7A2B06).
  'will.a.n@hotmail.com': ['#FEE9BD', '#7A2B06'],
  // 👑⚫ Ceará SP Club — PRETO e BRANCO, MEDIDOS na camisa que o dono mandou (19/11): preto das listras (#060606) e o branco (#F3F4F4).
  // O AZUL dos frisos (#0863E9) é a 3ª cor (MANTO_TRI).
  'lucasnicodemosqq@gmail.com': ['#060606', '#F3F4F4'],
  // 👑🦡 Império FC — BRANCO e PRETO, MEDIDOS na camisa que o dono mandou (20/11): branco do corpo (#F8F3F0) e o preto da faixa
  // diagonal (#0A0703). O DOURADO dos frisos (#F1AD10) é a 3ª cor (MANTO_TRI).
  'leodicasttro@hotmail.com': ['#F8F3F0', '#0A0703'],
  // ⚫⚓ Tunaldo FC — PRETO e CINZA, MEDIDOS na camisa que o dono mandou (22/11): preto do corpo (#0F0F0F) e o cinza do 9/âncora/punhos (#706F6F).
  'faertes9@gmail.com': ['#0F0F0F', '#706F6F'],
  // 🐸👑 Pirituba SF — AZUL e ROSA, MEDIDOS na camisa que o dono mandou (23/11): azul do corpo (#0199F6, 45%) e o rosa das faixas (#FC22BC, 23%).
  'pedrosilveira0810@gmail.com': ['#0199F6', '#FC22BC'],
  // 🐷💚 Vila Yolanda FC — VERDE e BRANCO, MEDIDOS na camisa que o dono mandou (30/11): verde do corpo (#025221, 63%) e o branco das faixas/gola/P (#F2F2F1, 16%).
  'vf291204@gmail.com': ['#025221', '#F2F2F1'],
  // 🎩🐇 Daddy & Alice in Borderland — ROXO e PRETO do losango, MEDIDOS na camisa que o dono mandou (10/12): roxo (#750B73, 42%) e preto (#1C0A19, 51%); gola/punho dourados (#F9AF15).
  'mickael.mearepresentacoes@gmail.com': ['#750B73', '#1C0A19'],
  // 🦅💚 Sporting Alagoas — VERDE-ESCURO e VERDE-CLARO das listras, MEDIDOS na camisa que o dono mandou (11/12): faixa escura (#013311) e faixa clara (#10B810).
  'marcelinho77augusto77@gmail.com': ['#013311', '#10B810'],
  // 👑🍷 Femininos FC — PRETO e DOURADO, MEDIDOS na camisa que o dono mandou (02/12): preto do corpo (#140F0B) e o dourado das faixas (#F8B703).
  'matheusferrettia@gmail.com': ['#140F0B', '#F8B703'],
  // 🎸👑 Sport Clube Betasso — GRENÁ e BRANCO, MEDIDOS na camisa que o dono mandou (23/11): grená do corpo (#890329, 44%) e o branco das listras/gola (#F7F4F4, 12%).
  'caiomooca2013@gmail.com': ['#890329', '#F7F4F4'],
  // 🐆👑 Lavras FC — PRETO e DOURADO, MEDIDOS na camisa que o dono mandou (16/11): preto do corpo (#0A0806) e o dourado das
  // faixas/gola (#F3AD03).
  'hugopereirabrito@gmail.com': ['#0A0806', '#F3AD03'],
  'lavrasfc.pro@gmail.com': ['#0A0806', '#F3AD03'], // 🐆 Lavras FC (26/11) — mesmas cores do Eight8 FC
  // ⭐🦁 Vila Esporte Clube — PRETO e BRANCO, MEDIDOS na camisa que o dono mandou (27/10): preto das listras/mangas (58%, #0C0C0C)
  // e o branco das listras (32%, #DADADA).
  'oluisantonio.contato@gmail.com': ['#0C0C0C', '#DADADA'],
  'sheeryarie772@gmail.com': ['#F2D8B8', '#090806'],
  // 🐰⚪ Labubu FC — BRANCO e AZUL-MARINHO, MEDIDOS na camisa que o dono mandou (14/10): branco do corpo (mediana dos
  // pixels claros, #EFEEED — a marca d'água cinza do bicho puxava pra #DFDDDD) e o marinho da gola e dos punhos (#03101F).
  'caelborba@gmail.com': ['#EFEEED', '#03101F'],
  // 💴🔴⚫ Rossini Money — PRETO e VERMELHO, MEDIDOS na camisa que o dono mandou (12/10): preto 79% (mediana #120D0D)
  // e o vermelho VIVO das faixas e golas (#C21C1B; a mediana de todo vermelho dava #961413, puxada pela sombra do desenho).
  'luizeduardorossini0013@gmail.com': ['#120D0D', '#C21C1B'],
  // 🥊⚫⚪ Inter Vale FC — PRETO e BRANCO, MEDIDOS na camisa que o dono mandou (12/10): preto 73% (mediana #0E0E0E)
  // e branco da gola/listras 4% (#E4E3E1).
  'marcus.viniciuslopessantos79@gmail.com': ['#0E0E0E', '#E4E3E1'],
  // 😜🔵⚫ Arrogantchi FC — AZUL-CELESTE e PRETO, MEDIDOS na camisa que o dono mandou (08/10): azul 65% (#4EC3FC)
  // e preto 22% (mediana #040706, sobe pra #141716 — listra fina de preto puro lê como buraco).
  'heitormonaco98@gmail.com': ['#4EC3FC', '#141716'],
  // 🦅⚫⚪ Gaviões SCCP — PRETO e BRANCO, MEDIDOS na camisa que o dono mandou (02/10): preto 77%
  // (mediana #100D0E, sobe pra #161314 — listra fina de preto puro lê como buraco) e branco da
  // gola/punhos 4% (#F9F8F8).
  'kauealves584@gmail.com': ['#161314', '#F9F8F8'],
  // 🔴⚪ Guimarães SCI — VERMELHO e BRANCO, MEDIDOS na camisa que o dono mandou (02/10):
  // vermelho 84% (mediana #C50208), branco da gola e dos punhos 4% (#FEFBFC).
  'jadriovani@gmail.com': ['#C50208', '#FEFBFC'],
  // 🦅🔴⚫ Fabulous EC — PRETO e VERMELHO, MEDIDOS na camisa que o dono mandou
  // (23/09): preto 84,3% do manto, vermelho 12,3%.
  // ⚠️ O preto sobe de #0D0809 pra #161011 pelo motivo de sempre (ver Futpoint):
  //    preto de arte escura, na listra fininha, lê como buraco. O tom quente
  //    (R>G) é o medido; só a luz subiu.
  'koeppfabio@gmail.com': ['#161011', '#CE0E17'],
  'denilson.stifler10@gmail.com': ['#063215', '#F8EACF'], // 🟢 Xurupitas FC — verde-escuro e creme, MEDIDOS na camisa que o dono mandou em 09/09 (mediana dos verdes escuros, 78% do manto, e do creme da gola/nome/listras). A GOSMA verde-clara é a 3ª cor (MANTO_TRI)
  'glaucomiranda@outlook.com': ['#0F0E0D', '#D99E44'], // 🍀 17/10: camisa NOVA preta e dourada — preto 65% (#0F0E0D) + dourado dos frisos (#D99E44), MEDIDOS. (antes: // 🍀 Seven City — verde-mata e creme, MEDIDOS na camisa que o dono mandou em 12/09 (mediana dos verdes, 54% do manto, e dos cremes da faixa central e das mangas, 23%). O DOURADO da gola, do 7 e das listras é a 3ª cor (MANTO_TRI). Antes era dourado + azul-marinho, só no banco. ❤️ Corinthians (o Diego confirmou em 19/09)
  'brunolopesmiranda15@gmail.com': ['#EBE0CD', '#090908'], // 🐮 Leite de Verdade FC — creme-leite e preto malhado, MEDIDOS na camisa que o dono mandou em 10/09 (creme 39% do manto, preto 36%). O creme vem PRIMEIRO porque é a base da camisa e a cara do clube (leite); as manchas de vaca são por cima. O DOURADO da coroa é a 3ª cor (MANTO_TRI) ❤️ Grêmio (o Diego confirmou em 19/09)
  'souzact12@gmail.com': ['#110D0E', '#F5F2EF'], // 🐍 Tricolor do Arruda FC — preto e branco, MEDIDOS na camisa que o dono mandou em 09/09 (faixas horizontais; o VERMELHO é a 3ª cor em MANTO_TRI, com o amortecedor branco de sempre)
  'diegohdsf@gmail.com': ['#0E0C0B', '#DD9C30'], // 🎙️ Fala D10 — preto e dourado, MEDIDOS na camisa que o dono mandou (mediana dos pretos, 83% do manto, e dos dourados das listras/coroa, 09/09). Sem 3ª cor: o branco do "FALA" é só 1% da camisa
  'duselecta@gmail.com': ['#101210', '#F1C02C'], // 🔊 Bonança SSFC — preto e amarelo, MEDIDOS na camisa que o dono mandou (mediana dos pretos, 80% do manto, e dos amarelos das listras rasta, 09/09). O VERMELHO é a 3ª cor (MANTO_TRI); o verde da bandeira fica no escudo · ❤️ torce pro SÃO PAULO (o Diego confirmou em 19/09; está em `esc_socios.time_coracao`)
  'matheus223lms@icloud.com': ['#0040CD', '#040609'], // 🪩 Inter de Bailão — azul e preto, MEDIDOS na camisa que o dono mandou (mediana de 21.126 px do azul e 32.119 px do preto no corpo da camisa, 14/09)
  'matheusstefanello372@gmail.com': ['#A90605', '#FCF6F1'], // 👑 Internacional de Madrid — vermelho e branco, MEDIDOS na arte que o dono mandou (mediana de 13.309 px do vermelho da camisa e 41.238 px do branco, 14/09)
  'marcomak03@gmail.com': ['#033E23', '#ECEAD4'], // 😇🐷 São Marcos Antônio FC — verde-garrafa e creme, MEDIDOS na camisa que o dono mandou (mediana dos verdes, 79% do manto, e dos claros das listras/mangas, 13/09)
  'pedrovianacarneiroq@gmail.com': ['#0F0E0E', '#EAE5E1'], // 🐓 Briga de Galo FC — preto e branco, MEDIDOS na camisa que o dono mandou (2ª prancha; mediana dos pretos, 73% do manto, e dos brancos das listras, 08/09). O DOURADO é a 3ª cor (MANTO_TRI): coroa, "FC" e o BDG do peito
  'gaancaxd@gmail.com': ['#0D0C10', '#6E16C3'], // 🎮 Sistematizados FC — preto e roxo, MEDIDOS na camisa que o dono mandou (mediana dos pretos, 73% do manto, e dos roxos, 07/09). O BRANCO é a 3ª cor (MANTO_TRI)
  'jh9415474@gmail.com': ['#0A0A0A', '#E3E2E1'], // 🌑 Nova Eclipse FC — preto e branco, MEDIDOS na camisa que o dono mandou (mediana dos pretos, 72% do manto, e dos brancos das pinceladas, 07/09)
  'feliperamiro0501@hotmail.com': ['#0F0505', '#C40B0E'], // 🥊 Raiva Cajuri FC — preto e vermelho, MEDIDOS na camisa que o dono mandou (mediana dos pretos, 78,5% do manto, e dos vermelhos dos raios, 30,5%, 16/09). SEM 3ª cor: o claro não chega a 0,4% da camisa
  'caiobegnamii@gmail.com': ['#D4121F', '#121010'], // 👑🦁 Rei da Bola FC — vermelho e preto, MEDIDOS na camisa que o dono mandou (mediana dos vermelhos da faixa, 6,8% do manto, e dos pretos, 17,1%, 16/09). O BRANCO-CREME #ECE1D9 é a 3ª cor (MANTO_TRI): é a base da camisa, 70% dela — vem em 3º porque listra quase branca some no creme da tela, mesma escolha do Final Boss FC
  'portaltech.ep@gmail.com': ['#030A04', '#597751'], // 🌑🐺 Pesadelo Verde FC — quase-preto e verde-musgo, MEDIDOS na camisa que o dono mandou (escuro 84% do manto, verde 7%, 18/09). O ESCURO vem primeiro porque é o que domina a camisa e porque listra clara na tela creme some. O BRANCO #D8D6D1 da gola e dos punhos é a 3ª cor (MANTO_TRI). ❤️ Palmeiras (o Diego confirmou em 19/09)
  'eltonfrossard45@gmail.com': ['#011B8A', '#E8E8EB'], // 🦊 La Bestia Negra — azul e branco, MEDIDOS na camisa NOVA que o dono mandou (18/09; o azul é a leitura do PANO, p65-p75 do brilho — a mediana crua puxava pro quase-preto por causa do sombreado pesado da arte). ⚠️ ANTES o manto dele vinha só do banco, com `#0E3E86` + `#F4ECD6` — e essa 2ª cor é EXATAMENTE o creme da tela do jogo, ou seja a listra clara sumia no fundo. Agora a 2ª cor é o branco de verdade da camisa. ❤️ Cruzeiro (as 5 estrelas estão no escudo e na camisa)
  'luiz.maia.luiz@gmail.com': ['#072246', '#F8F8F8'], // 🦁⚡ Remoçada — azul-marinho e branco, MEDIDOS na camisa que o dono mandou (18/09; o azul é a leitura do PANO nos ombros, longe da sombra do leão estampado — a mediana crua dava #031936, quase preto, porque a arte tem sombreado pesado). O azul é 86% do manto e o branco 4% (gola, punhos e as duas listras da manga). ❤️ Clube do Remo (o Leão Azul do norte). SEM 3ª cor: o vermelho é da CAPA da mascote, não da camisa
  'felipe.ofrida@gmail.com': ['#161616', '#D5D5D5'], // 🐴 Fridão FC — preto e branco, MEDIDOS na camisa que o dono mandou (preto 65% do manto, branco 15%, 16/09). O PRETO vem primeiro porque listra clara na tela creme SOME (mesma ordem do Tricolor do Arruda, do Briga de Galo e do Nightfull). Listras VERTICAIS, que é o padrão — sem linha no MANTO_ANGLE. SEM 3ª cor: o amarelo da bola e do escudinho é o PATROCÍNIO ("Meia na Canela"), não cor de manto, e dá 0,7% da camisa
  'feehcamp11@gmail.com': ['#0D4926', '#F5EBE1'], // ⚓🐷 Marinheiros AS — verde-garrafa e creme, MEDIDOS na camisa NOVA que o dono mandou (verde 46% do manto, creme 37%, 16/09). Ele NÃO tinha linha aqui antes: o manto dele vinha só do banco (#1B7A3D/#FFFFFF). Argolas HORIZONTAIS — o `porco_marinheiro: 0` do MANTO_ANGLE já estava certo e continua valendo. ❤️ Palmeiras
  'paisagensetrilha@gmail.com': ['#024623', '#F5EBD7'], // 🛡️🌱 Marolados FC — verde-mato e branco-creme, MEDIDOS na camisa NOVA que o dono mandou (verde 42% do manto, creme 36%, 16/09; antes era #1B7A3D/#FFFFFF). O verde vem primeiro porque listra clara na tela creme some. O AMARELO #F7C617 da faixa rasta (gola e punhos) é a 3ª cor (MANTO_TRI) — o vermelho da mesma faixa é metade disso e fica de fora
  'lucassrribeiroo2023@gmail.com': ['#161516', '#E3DCD6'], // 🦍🦂 Scorporila FC — preto e branco, MEDIDOS na camisa NOVA que o dono mandou (preto 60% do manto, branco 32%, 16/09). ⚠️ A ORDEM FOI INVERTIDA de propósito: no banco estava o BRANCO PURO (#FFFFFF) em 1º, e listra branca em cima da tela creme do jogo SOME — é o caso exato da regra, o mesmo motivo do Tricolor do Arruda e do Briga de Galo. O DOURADO #EDB228 da cauda, da gola e dos punhos é a 3ª cor (MANTO_TRI). ❤️ Santos — alvinegro, como o time do coração dele
  'ricardopessoafreire@gmail.com': ['#F2B010', '#013882'], // 🛡️🐈 Barcenite FC — amarelo e azul, MEDIDOS na camisa NOVA que o dono mandou (peito alto, antes da arte suja do gato: no resto da camisa a textura envelhecida puxava o amarelo pra um #DE9C09 barrento, 16/09). Listras VERTICAIS, que é o padrão. A ORDEM foi mantida como já estava no banco (amarelo primeiro) — é a cara do clube dele hoje, e trocar seria mudança visual que ninguém pediu
  'guilhermevictor539@gmail.com': ['#0A0A0A', '#D6D2CF'], // 🐓🌙 Nightfull FC — preto e branco, MEDIDOS na camisa NOVA que o dono mandou (preto 64% do manto; o branco veio do TOPO das listras, onde a arte de penas ainda não escurece o pano, 16/09). O PRETO vem primeiro porque listra clara em cima da tela creme some (mesma ordem do Tricolor do Arruda e do Briga de Galo). O DOURADO #C5A373 da gola/punhos é a 3ª cor (MANTO_TRI). ❤️ Atlético Mineiro — alvinegro, como o time do coração dele
  'msb102010@hotmail.com': ['#C81D1C', '#150A0A'], // ⚔️ Murriz FC — vermelho e preto, MEDIDOS na camisa NOVA que o dono mandou (mediana dos pretos, 53% do manto, e dos vermelhos das listras, 28%, 16/09). Rubro-negro de verdade: o dono é ❤️ Flamengo. SEM 3ª cor: o bronze dos rasgos é sombra, não cor de manto
  'gustavo99828@gmail.com': ['#CD0C12', '#070505'], // 🐂 Final Boss FC — vermelho e preto, MEDIDOS na camisa que o dono mandou (mediana dos vermelhos e dos pretos do manto, 05/09). O BRANCO é a 3ª cor, em MANTO_TRI: a camisa dele é branca com faixa vermelha e preta
  'stoccoassessoria@gmail.com': ['#050306', '#6A04D7'], // ⚡ Stocco FC — preto e roxo, MEDIDOS na arte que o dono mandou (mediana dos pixels escuros e o roxo vivo do corpo da camisa, 04/09)
  'contatovegetta14@gmail.com': ['#050A13', '#0C5CB3'], // 🐉 Corporação Capsule FC — preto e azul, MEDIDOS na arte que o dono mandou (mediana dos pixels pretos e dos azuis do escudo, 03/09)
  'gabrielnegreirosamaral99@hotmail.com': ['#C70107', '#080808'], // 🐶 São Luiz FC — vermelho e preto, REMEDIDOS na camisa NOVA que o dono mandou (vermelho 41% do manto, preto 28%, branco 26%, 16/09; antes era #E00000/#0C0C0C, de 21/08). O BRANCO #D9D9D8 é a 3ª cor (MANTO_TRI), com o amortecedor de sempre — vermelho não pode encostar em preto
  'igormarquesn99@gmail.com': ['#AE1A13', '#F3B212'], // 🌽 Milhaça FC — vermelho e amarelo, MEDIDOS na camisa que o dono mandou (24/08) ❤️ São Paulo (o Diego confirmou em 19/09)
  'lluchmarcel81@gmail.com': ['#C00018', '#111111'], // 🏠 Esqueceram do Lluch FC — vermelho e preto, MEDIDOS na camisa que o dono mandou (28/08). ❤️ São Paulo (por isso o manto é TRICOLOR listrado; o branco é a 3ª cor, em MANTO_TRI)
  'danielmanfre5@gmail.com': ['#EC121C', '#0135A3'], // 🐦‍⬛ Manfré FC — vermelho e azul, MEDIDOS na 2ª camisa que o dono mandou (30/08, a da gralha AZUL). ❤️ Paraná Clube (de onde vem a gralha-azul)
  'agrostinho88@gmail.com': ['#001A6C', '#D4D6DD'], // 🐺 Papão United Madrid — azul-marinho e branco, REMEDIDOS na camisa NOVA que o dono mandou (branco 50,5% do manto, azul 37,6%, 16/09; antes era #0C2460/#FFFFFF, da camisa de 23/08). O AZUL vem primeiro porque listra branca na tela creme some. O DOURADO #DC9D3B da gola, dos punhos e dos filetes é a 3ª cor (MANTO_TRI). ❤️ Paysandu (o "Papão da Curuzu", de onde vem o nome do clube)
}

// cache do MEU sócio (mesmo padrão do myEmail do apoio: pontos de uso são
// síncronos, então mantemos o valor vivo via auth listener)
export interface MeuSocio { socioN: number | null; ativo: boolean; origem: string | null; manto: [string, string] | null; estadioNome: string | null; mascoteKey: string | null; escudoTime: string | null }
let meu: MeuSocio | null = null
const listeners = new Set<() => void>()
async function fetchMeuSocio() {
  meu = null
  try {
    const { data } = await supabase.rpc('esc_meu_socio')
    const r = (Array.isArray(data) ? data[0] : data) as { socio_n?: number; ativo?: boolean; origem?: string; manto_c1?: string | null; manto_c2?: string | null; estadio_nome?: string | null; mascote_key?: string | null; escudo_time?: string | null } | undefined
    if (r) meu = {
      socioN: r.socio_n ?? null, ativo: !!r.ativo, origem: r.origem ?? null,
      manto: r.manto_c1 && r.manto_c2 ? [r.manto_c1, r.manto_c2] : null,
      estadioNome: r.estadio_nome ?? null, mascoteKey: r.mascote_key ?? null,
      escudoTime: r.escudo_time ?? null,
    }
  } catch { /* sem rede — fica na reserva do código */ }
  // 🎁 08/09: escudo e mascote do dono passam a seguir o E-MAIL (ver mimos.ts).
  // Só sócio ATIVO leva; deslogou/venceu → limpa, e o clube volta ao automático.
  let em: string | null = null
  try { em = (await supabase.auth.getSession()).data.session?.user?.email?.toLowerCase() ?? null } catch { /* sem sessão */ }
  const avulso = em ? (ESCUDO_AVULSO_CONTAS[em] ?? null) : null
  registraMeuBatismo(meu?.ativo && meu.escudoTime ? meu.escudoTime : avulso, meu?.ativo ? meu.mascoteKey : null)
  await fetchMeusKits()
  listeners.forEach(fn => fn())
}

// 🎽 09/11: AS CAMISAS DA LOJA (1ª e 2ª, 2 ou 3 cores cada) — `esc_meus_kits`. A 1ª comprada/montada GANHA do manto do
// batismo (quem trocou a ordem na Loja escolheu isso). Sem rede ou sem a função no banco: fica tudo como era.
export interface MeusKits { tem1: boolean; tem2: boolean; k1: string[] | null; k2: string[] | null; mantoBatismo: string[] | null; mascote: boolean; escudo: boolean; gala: boolean; producao: string[] }
let kits: MeusKits | null = null
const hexOk = (a: unknown): a is string[] => Array.isArray(a) && a.length >= 2 && a.every(c => typeof c === 'string' && /^#[0-9a-f]{6}$/i.test(c))
async function fetchMeusKits() {
  kits = null
  try {
    const { data, error } = await supabase.rpc('esc_meus_kits')
    const r = data as Record<string, unknown> | null
    if (!error && r && typeof r === 'object') kits = {
      tem1: !!r.tem1, tem2: !!r.tem2, k1: hexOk(r.k1) ? r.k1.slice(0, 3) : null, k2: hexOk(r.k2) ? r.k2.slice(0, 3) : null,
      mantoBatismo: hexOk(r.manto_batismo) ? r.manto_batismo.slice(0, 2) : null,
      mascote: !!r.mascote, escudo: !!r.escudo, gala: !!r.gala, producao: Array.isArray(r.producao) ? (r.producao as string[]) : [],
    }
  } catch { /* sem rede */ }
}
export const meusKits = (): MeusKits | null => kits
/** relê depois de comprar/salvar na Loja (avisa quem usa `useMeuSocio`) */
export async function recarregaKits(): Promise<void> { await fetchMeusKits(); listeners.forEach(fn => fn()) }
/** 🎽 a 2ª camisa do dono logado (null = não tem/ainda não montou) — só vale na tela do PRÓPRIO dono, fora de sala */
export const meuKit2 = (): string[] | null => (kits?.tem2 && kits.k2) ? kits.k2 : null
/** salva as cores de uma camisa (o banco confere se é dela) */
export async function salvaKit(slot: 1 | 2, cores: string[]): Promise<boolean> {
  try { const { data } = await supabase.rpc('esc_kit_salvar', { p_slot: slot, p_cores: cores }); if (data) await recarregaKits(); return !!data } catch { return false }
}
/** ⇅ troca a ordem da 1ª com a 2ª (manda as duas como estão AGORA, com a 3ª cor do batismo junto) */
export async function trocaKits(k1: string[], k2: string[]): Promise<boolean> {
  try { const { data } = await supabase.rpc('esc_kit_trocar', { p_k1: k1, p_k2: k2 }); if (data) await recarregaKits(); return !!data } catch { return false }
}
supabase.auth.getSession().then(({ data }) => { if (releConta('manto', data.session?.user?.id)) fetchMeuSocio() }, () => {})
supabase.auth.onAuthStateChange((_e, s) => { if (releConta('manto', s?.user?.id)) fetchMeuSocio() })

// manto da conta logada NESTE aparelho — banco primeiro, reserva do código
// depois. Só decora o PRÓPRIO time de quem vê (nunca sincroniza pros outros).
export function meuManto(): [string, string] | null {
  if (kits?.tem1 && kits.k1) return [kits.k1[0], kits.k1[1]] // 🎽 09/11: a 1ª camisa montada na Loja
  if (meu?.ativo && meu.manto) return meu.manto
  const em = loggedEmail()
  return em ? (MANTO_CONTAS[em] ?? null) : null
}

// 🏟️ nome do estádio batizado (null = usa o nome padrão por nível)
export function meuEstadioNome(): string | null {
  return meu?.ativo ? (meu.estadioNome ?? null) : null
}

// 🖋️ sou barão (dono de batismo)? — pro limite de fichas de carreira etc.
export function souBarao(): boolean {
  return !!(meu?.ativo && meu.origem === 'batismo')
}

// ✏️ o PRÓPRIO sócio batiza o estádio (o RPC valida se é sócio ativo; vazio =
// volta ao nome padrão). Atualiza o cache local na hora — sem esperar refetch.
export async function batizarEstadio(nome: string): Promise<{ ok: boolean; erro?: string }> {
  try {
    const { data, error } = await supabase.rpc('esc_socio_estadio_nome', { p_nome: nome })
    if (error) return { ok: false, erro: error.message }
    if (meu) { meu = { ...meu, estadioNome: (data as string | null) ?? null }; listeners.forEach(fn => fn()) }
    return { ok: true }
  } catch { return { ok: false, erro: 'sem conexão — tenta de novo' } }
}

// hook pra telas que precisam re-renderizar quando o sócio carrega
/** 🧪 SÓ PRA BANCADA (`npm run mascote-botao`): finge um sócio com mascote na
 *  página que já está aberta, pra a máquina poder FOTOGRAFAR e CONFERIR o botão
 *  "SOLTA A SUA MASCOTE". Sem isto não dá: o botão só existe pra quem tem clube
 *  batizado, e a bancada não faz login. Nada do jogo muda por causa disto —
 *  ninguém chama esta função em tela nenhuma. */
export function bancadaSocio(mascoteKey: string | null) {
  meu = mascoteKey ? { socioN: 1, ativo: true, origem: 'bancada', manto: null, estadioNome: null, mascoteKey, escudoTime: null } : null
  listeners.forEach(fn => fn())
}

export function useMeuSocio(): MeuSocio | null {
  const [, bump] = useState(0)
  useEffect(() => {
    const fn = () => bump(n => n + 1)
    listeners.add(fn)
    return () => { listeners.delete(fn) }
  }, [])
  return meu
}

// listras do manto pra usar como background. `angle` = direção das listras
// (90 = verticais, padrão camisa; 0 = horizontais/marujo; 45 = diagonais).
// `c3` (opcional) = 3ª cor: quando passado, a listra vira de 3 cores (ex.: Desportivo
// Montreal preto/branco/verde). Sem c3, segue o padrão de 2 cores de sempre.
// `bufferC3` (pedido do Diego 16/08, Tricolor do Arruda FC): o padrão normal de
// 3 cores REPETE em ciclo (c0,c1,c3,c0,c1,c3…) e isso faz c3 encostar em c0 na
// costura do ciclo — pro Arruda (preto/vermelho) isso é proibido. Com bufferC3,
// a c1 entra de novo DEPOIS da c3 (c0,c1,c3,c1,repete), então c0 e c3 nunca ficam
// vizinhas — sempre tem c1 no meio. Só afeta quem estiver marcado como buffered;
// Desportivo Montreal e Ferrari SC continuam no padrão de sempre.
export const mantoStripes = (c: [string, string], w = 9, angle = 90, c3?: string | null, bufferC3 = false) =>
  c3
    ? (bufferC3
      ? `repeating-linear-gradient(${angle}deg, ${c[0]} 0 ${w}px, ${c[1]} ${w}px ${w * 2}px, ${c3} ${w * 2}px ${w * 3}px, ${c[1]} ${w * 3}px ${w * 4}px)`
      : `repeating-linear-gradient(${angle}deg, ${c[0]} 0 ${w}px, ${c[1]} ${w}px ${w * 2}px, ${c3} ${w * 2}px ${w * 3}px)`)
    : `repeating-linear-gradient(${angle}deg, ${c[0]} 0 ${w}px, ${c[1]} ${w}px ${w * 2}px)`

// 🎽 direção da listra por mascote do clube (pedido do Diego 10/08). Batismo que
// pediu listra diferente entra aqui; quem não está aqui fica vertical (padrão).
const MANTO_ANGLE: Record<string, number> = {
  samambaia: 45,        // 🌿 Império Samambaia — diagonais (Rio Branco)
  careca_ruivo: 0,      // 🔴⚫ Murriz FC — horizontais (rubro-negro)
  saoluiz_pitbull: 0,   // 🔴⚫⚪ São Luiz FC — horizontais: a camisa NOVA do dono (16/09) é de argolas, não de listras em pé. Sem esta linha o manto dele sairia vertical (o padrão) e não bateria com a camisa de verdade
  porco_marinheiro: 0,  // 🐷⚓ Marinheiros AS — horizontais (marujo/Palmeiras)
  cobra_arruda: 0,      // 🐍 Tricolor do Arruda FC — horizontais (02/12, a arte das duas camisas que o dono mandou)
}
// ângulo da listra do MEU manto (pelo meu mascote). Só o próprio dono decora o seu.
export function meuMantoAngle(): number {
  if (kits?.tem1 && kits.k1) return 90 // 🎽 camisa da Loja: listra reta
  const k = meu?.ativo ? meu.mascoteKey : null
  return (k && MANTO_ANGLE[k] != null) ? MANTO_ANGLE[k] : 90
}

// 🎽 3ª COR do manto por mascote (caso especial pedido pelo Diego): manto de 3
// cores. Ex.: Desportivo Montreal (mascote "maite") = preto + branco + VERDE.
// Só o PRÓPRIO dono vê a 3ª cor no seu manto (igual o ângulo) — não afeta os
// outros times. Quem não está aqui segue com manto de 2 cores normal.
const MANTO_TRI: Record<string, string> = {
  leoestuf_leao: '#0132AF', // 🦁🇧🇷 Leões da Tuf EC (sergioricardocf16) — 3ª cor AZUL: as faixas azuis da camisa (medida na arte dele, 14/11)
  reffatti_gamer: '#0C0C0C', // 🎮👑 Reffatti FC (leoreffattig) — 3ª cor PRETA: a faixa diagonal e as golas da camisa (15/11)
  duarte_paredao: '#F7D50A', // 🧤👑 Duarte FC (luizfelipeduarte212) — 3ª cor DOURADA: gola e punhos da camisa (18/11)
  obelisko_atormentador: '#4853AB', // 👁️👑 Obelisko FC (felipefazzio) — 3ª cor AZUL: o monstro estampado no peito da camisa (18/11)
  cearasp_rei: '#0863E9', // 👑⚫ Ceará SP Club (lucasnicodemosqq) — 3ª cor AZUL: os frisos da camisa (19/11)
  imperio_texugo: '#F1AD10', // 👑🦡 Império FC (leodicasttro) — 3ª cor DOURADA: frisos, gola e punhos da camisa (20/11)
  maite: '#1BA34C', // 🟢 Desportivo Montreal — 3ª cor verde (preto/branco/verde)
  reidabola_leao: '#ECE1D9', // 👑🦁 Rei da Bola FC (caiobegnamii) — 3ª cor BRANCO-CREME: a base da camisa, medida na arte dele (16/09)
  toka: '#013088', // 🧢 Tôka10 — 3ª cor AZUL: a touca (que é o escudo) e o calção, medidos na arte dele (16/09)
  piloto_bola: '#FFFFFF', // 🏎️ Ferrari SC (adriano) — 3ª cor BRANCA (vermelho/preto/branco)
  cobra_arruda: '#B91515', // 🐍 Tricolor do Arruda FC (Geovany Souza) — 3ª cor VERMELHA (preto/branco/vermelho). 09/09: MEDIDA na camisa nova que o dono mandou (era #C2001E chutado em 16/08); preto #110D0E e branco #F5F2EF foram pro banco (esc_socios)
  futpoint_bola: '#EAE2E0', // 📍 Futpoint FC (gfpicolo13) — 3ª cor BRANCA: a faixa do meio da camisa. REMEDIDA na prancha nova do dono (19/09; era #FFFFFF de 19/08) — branco de pano, não branco de papel
  saoluiz_pitbull: '#D9D9D8', // 🐶 São Luiz FC — 3ª cor BRANCA, REMEDIDA na camisa NOVA do dono (26% do manto, 16/09; era #FFFFFF chutado em 21/08)
  bagres_bagre: '#D9A95D', // 🐟 Bagres 1993 (caiohcris) — 3ª cor DOURADA: a moldura, a coroa e o louro do escudo (medidas na arte dele, 06/09)
  vidraceiro_vidro: '#FFFFFF', // 🪟 Vidraceiro FC (guiouriques) — 3ª cor BRANCA: a camisa é listrada azul/preto com filete branco (medidas na arte dele, 05/09)
  sistematizados_streamer: '#F3F1F6', // 🎮 Sistematizados FC (gaancaxd) — 3ª cor BRANCA: os filetes e o nome na camisa (medidos na arte dele, 07/09)
  sodeussabe_anjo: '#F8F4EB', // 🙏 Só Deus Sabe FC — 3ª cor BRANCA: as nuvens da barra e os filetes das mangas (medida na arte dele, 09/09)
  bagreswallst_bagre: '#F8F5EB', // 🐟📉 Bagres de Wall Street FC — 3ª cor BRANCA: as listras do ombro e o "DE WALL STREET" no peito (medida na arte dele, 09/09)
  bichodaseda_bicho: '#DDCEBF', // 🐛 Bicho da Seda — 3ª cor CREME dos fios de seda que cruzam a camisa (medida na arte dele, 09/09)
  xurupitas_gosma: '#819954', // 🟢 Xurupitas FC — 3ª cor VERDE-GOSMA que escorre pela camisa (medida na arte dele, 09/09)
  trevo_seven: '#F0EDE2', // 17/10: a 3ª cor agora é o BRANCO da faixa central da camisa nova (o dourado virou a 2ª). Antes: // 🍀 Seven City (glaucomiranda) — 3ª cor DOURADA: gola, listras, coroa e o 7 (medida na camisa dele, 12/09)
  leiteverdade_vaca: '#CDAA77', // 🐮 Leite de Verdade FC — 3ª cor DOURADA da coroa, da gola e do 'FC' (medida na arte dele, 10/09)
  bonanca_selecta: '#B51516', // 🔊 Bonança SSFC (duselecta) — 3ª cor VERMELHA: a listra rasta da camisa, medida na arte dele (09/09)
  pesadelo_lobo: '#D8D6D1', // 🌑🐺 Pesadelo Verde FC (portaltech.ep) — 3ª cor BRANCA: a gola, os punhos e o filete da camisa (medida na arte do dono, 18/09)
  marolado: '#F7C617', // 🛡️🌱 Marolados FC (paisagensetrilha) — 3ª cor AMARELA: a faixa rasta da gola e dos punhos, e a moldura do escudo (medida na camisa NOVA dele, 16/09)
  scorporila: '#EDB228', // 🦍🦂 Scorporila FC (lucassrribeiroo2023) — 3ª cor DOURADA: a cauda do escorpião, a gola, os punhos e o escudo do peito (medida na camisa NOVA dele, 16/09)
  papao_lobo: '#DC9D3B', // 🐺 Papão United Madrid (agrostinho88) — 3ª cor DOURADA: a gola, os punhos, os filetes do ombro e a moldura do escudo do peito (medida na camisa NOVA dele, 16/09)
  galo: '#C5A373', // 🐓🌙 Nightfull FC (guilhermevictor539) — 3ª cor DOURADA: a gola, os punhos e os filetes da camisa (medida na arte NOVA dele, 16/09). ⚠️ chave `galo` mesmo — é a que está no banco; não confundir com `brigadegalo_galo`, que é outro clube
  brigadegalo_galo: '#A38758', // 🐓 Briga de Galo FC (pedrovianacarneiroq) — 3ª cor DOURADA: a coroa, o "FC" e o BDG da camisa (medida na arte dele, 08/09)
  finalboss_touro: '#FFFFFF', // 🐂 Final Boss FC (gustavo99828) — 3ª cor BRANCA: a camisa é branca com faixa vermelha e preta (medidas na arte dele, 05/09)
  gremio_gaucho: '#EDECEB', // 🔵⚫⚪ Grêmio FBPA (danieldias11) — 3ª cor BRANCA: o filete entre as listras azul e preta (medida na camisa dele, 21/09)
  goti_rei: '#0C0909', // 👑😴 Goti FC (klebim877) — 3ª cor PRETA: a listra do peito (medida na camisa dele, 11/11)
  doubleduo_streamer: '#0170F2', // 👑💜 Double Duo FC (doublecontatocomercial) — 3ª cor AZUL: a gola e as faixas da camisa (medida na arte dele, 09/11)
  monarca_rei: '#060604', // 👑 Monarca Tricolor (danieltorresreus) — 3ª cor PRETA: a listra larga do peito e das mangas (medida na camisa dele, 05/11)
  lluch_menino: '#FFFFFF', // 🏠 Esqueceram do Lluch FC — 3ª cor BRANCA: o manto é TRICOLOR listrado à moda São Paulo (vermelho/preto/branco), como o Diego corrigiu em 28/08
}
/** 👕 06/11 (camisas do Campo 2D): a 3ª cor do manto de um clube pela CHAVE da mascote (pública: vem da lista fixa ou da sala) */
export const mantoTriDaChave = (k: string | null | undefined): string | null => (k && MANTO_TRI[k]) ? MANTO_TRI[k] : null
export function meuMantoC3(): string | null {
  if (kits?.tem1 && kits.k1) return kits.k1[2] ?? null // 🎽 09/11: a 3ª cor é a que a pessoa escolheu na Loja
  const k = meu?.ativo ? meu.mascoteKey : null
  return (k && MANTO_TRI[k]) ? MANTO_TRI[k] : null
}

// 🚫🔴⚫ quem precisa do "amortecedor" (ver `bufferC3` em mantoStripes) — hoje só
// o Tricolor do Arruda FC, porque vermelho não pode encostar em preto.
const MANTO_TRI_BUFFER = new Set(['cobra_arruda', 'saoluiz_pitbull']) // 🐶 São Luiz FC entra aqui pelo mesmo motivo do Arruda: vermelho não pode encostar em preto
export function meuMantoC3Buffer(): boolean {
  if (kits?.tem1 && kits.k1) return false
  const k = meu?.ativo ? meu.mascoteKey : null
  return !!(k && MANTO_TRI_BUFFER.has(k))
}

// ─── 🔒 NOME DE TIME ÚNICO (tipo @ do Instagram — pedido do Diego 10/08) ───
// Antes de gravar um nome novo de técnico/time, pergunta ao servidor se está
// livre. 🔁 27/10: só quem tem PLANO trava o nome (nome de outra conta COM plano → bloqueia
// pra quem também tem plano; grátis passa com `fake: true` e leva o 🎭 FAKE). Nome de clube de
// BATISMO → reservado pro dono. Quem JÁ tem nome repetido de antes, mantém
// (a trava só pega troca/cadastro novos). Servidor fora do ar → deixa passar
// (não trava o jogo — padrão da casa).
// `email` = o e-mail DIGITADO no formulário de cadastro. Existe por causa de um
// ovo-e-galinha (04/09): o dono do Stocco FC não conseguia criar a conta com o
// nome do próprio clube, porque a checagem compara o dono do nome com o e-mail de
// QUEM ESTÁ LOGADO — e no cadastro ainda não há login. O nome reservado PRA ELE
// era o que o impedia de se cadastrar. Valia pra todo dono de batismo sem conta.
// 🔒 O banco só aceita esse e-mail quando NÃO HÁ SESSÃO (ou seja, só no cadastro);
// quem já está logado continua tendo que bater com o e-mail real do login.
export async function nomeLivre(nome: string, email?: string): Promise<{ livre: boolean; motivo?: string; fake?: boolean }> {
  const nm = nome.trim()
  if (!nm) return { livre: true }
  if (nomeOfensivo(nm)) return { livre: false, motivo: 'ofensivo' } // 🚫 21/10: preconceito não passa (o banco também barra)
  try {
    const { data, error } = await supabase.rpc('esc_nome_livre', { p_nome: nm, p_email: email?.trim() || null })
    if (error || !data) return { livre: true }
    return data as { livre: boolean; motivo?: string; fake?: boolean }
  } catch { return { livre: true } }
}
// mensagens prontas (aviso claro: o PORQUÊ e o CAMINHO)
const NOME_MSG_PT: Record<string, string> = {
  // 🔒 27/10: só quem tem plano trava o nome — então "em uso" agora é sempre o nome de outro clube COM plano
  em_uso: '🔒 Esse nome é de quem tem plano: é nome único, só dele. Tenta uma variação: acrescenta FC, um número ou teu apelido.',
  fake: '✅ Pode usar — mas esse nome é de quem tem plano, então você aparece como 🎭 fake. Quer o seu nome só seu? Qualquer plano trava ele.',
  batismo: '🔒 Esse nome é de um clube de BATISMO e fica reservado pro dono dele. Se o clube é teu, entra com a conta do batismo; senão, escolhe outro nome.',
  ofensivo: '🚫 Esse nome não é permitido: nada que ofenda alguém no Leilão Legends (nazismo, racismo, estupro, abuso). Zoeira tudo bem — escolhe outro nome.',
}
const NOME_MSG_EN: Record<string, string> = {
  em_uso: '🔒 That name belongs to a plan holder: it’s a unique name, only theirs. Try a variation: add FC, a number or your nickname.',
  fake: '✅ You can use it — but that name belongs to a plan holder, so you show up as 🎭 fake. Want a name that is only yours? Any plan locks it.',
  batismo: '🔒 That name belongs to a NAMED club and is reserved for its owner. If the club is yours, sign in with the club account; otherwise, pick another name.',
  ofensivo: '🚫 That name is not allowed: nothing offensive in Leilão Legends (nazism, racism, rape). Banter is fine — pick another name.',
}
// 🌐 lê o idioma na hora do uso (mesmo truque do POS_LABEL): quem faz NOME_MSG[k] não muda nada
export const NOME_MSG: Record<string, string> = new Proxy(NOME_MSG_PT, { get: (_t, k: string) => (getLang() === 'en' ? NOME_MSG_EN : NOME_MSG_PT)[k] })
/** 🐍 02/12: o MEU clube (dono do batismo) tem listras deitadas? (Tricolor do Arruda — `LISTRAS_DEITADAS`, camisas-2d.ts) */
export const meuClubeDeitado = (): boolean => !!(meu?.ativo && meu.escudoTime && listrasDeitadas(meu.escudoTime))
