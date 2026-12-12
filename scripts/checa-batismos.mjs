#!/usr/bin/env node
// ─── 🖋️ GUARDA DOS BATISMOS — o que está faltando em cada clube ─────────────
//
// Pedido do Diego (30/08): *"preciso saber todos batismos q tão faltando
// informações tb"*.
//
// Um batismo não é uma coisa só: ele nasce espalhado por SEIS lugares, e é
// fácil um deles ficar pra trás — foi assim que em 20/08 achamos 8 batismos
// sem reserva de nome nenhuma, e o dono do Coringas não conseguia usar o
// próprio nome. Este guarda olha os seis de uma vez:
//
//   1. `LOGOS_PRONTAS`  (escudos.tsx)   — o escudo próprio
//   2. `CARIMBO_GOL`    (mascotes.tsx)  — a mascote que carimba o gol
//   3. `MANTO_CONTAS`   (manto.ts)      — as 2 cores medidas na camisa do dono
//   4. `FOUNDERS`       (apoio.tsx)     — o tier ouro (batismo NASCE ouro)
//   5. `FUNDADOR_N`     (apoio.tsx)     — o número de fundador
//   6. `DIVISION_TEAMS` (data.ts)       — a vaga na pirâmide
//
// ⚠️ SÓCIO NÃO É BATISMO. Sócio tem clube próprio mas NÃO toma a vaga de
// ninguém e NÃO ganha número de fundador (ordem do Diego no caso do Futpoint,
// 19/08: *"eu N pedi p ele entrar no lugar de ng"*). Por isso os sócios estão
// numa lista à parte aqui — pra não aparecerem como "faltando" o que não
// deviam ter.
//
// 🗄️ A parte de BANCO (nome reservado em `esc_nomes_batismo`) não dá pra
// checar daqui, porque este script roda sem chave de servidor. O que ele checa
// é o CÓDIGO, que é a parte que enferruja — o banco tem gatilho próprio.
//
// Roda com `npm run batismos`.

import fs from 'node:fs'

const ler = f => fs.readFileSync(f, 'utf8')
const chave = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '')
  .replace(/\s+(FC|EC|SC|AS)$/i, '').toLowerCase().replace(/[^a-z0-9]/g, '')

const bloco = (txt, marca) => {
  const i = txt.indexOf(marca); if (i < 0) return ''
  const j = txt.indexOf('\n}', i); return txt.slice(i, j < 0 ? txt.length : j)
}
const chavesDe = b => new Set([...b.matchAll(/^ {2}'([^']+)':/gm)].map(m => chave(m[1])))
const emailsDe = (b, rx) => new Set([...b.matchAll(rx)].map(m => m[1]))

const esc = ler('src/escalacao/escudos.tsx')
const mas = ler('src/escalacao/mascotes.tsx')
const manto = ler('src/escalacao/manto.ts')
const apoio = ler('src/escalacao/apoio.tsx')
const data = ler('src/escalacao/data.ts')

const LOGOS = chavesDe(bloco(esc, 'export const LOGOS_PRONTAS'))
const CARIMBO = chavesDe(bloco(mas, 'export const CARIMBO_GOL'))
const MANTO = emailsDe(bloco(manto, 'export const MANTO_CONTAS'), /'([^']+@[^']+)':/g)
const OURO = emailsDe(apoio, /'([^']+@[^']+)': 'ouro'/g)
const FUND = new Map([...bloco(apoio, 'const FUNDADOR_N').matchAll(/'([^']+@[^']+)':\s*(\d+)/g)]
  .map(m => [m[1], Number(m[2])]))

const DIV = new Map()
const bd = bloco(data, 'export const DIVISION_TEAMS')
for (const d of ['A', 'B', 'C', 'D']) {
  const m = new RegExp(`^ {2}${d}: \\[([\\s\\S]*?)^ {2}\\]`, 'm').exec(bd)
  if (m) for (const t of m[1].matchAll(/team: '([^']+)'/g)) DIV.set(chave(t[1]), d)
}
// 🌱 06/10: a VÁRZEA também é vaga (K9 FC foi o 1º batismo lá) — os bots da sua liga na escada
for (const t of (bloco(data, 'export const VARZEA_TEAMS').split('\n]')[0]).matchAll(/team: '([^']+)'/g)) DIV.set(chave(t[1]), 'V')

// ── quem é quem. Fonte: o que o Diego já decidiu, clube por clube. ──────────
// (só o e-mail identifica; o nome do clube é o ATUAL)
const BATISMOS = [
  ['danieldias11@gmail.com', 'Grêmio FBPA'], // 🔵⚫⚪ Série A (21/09)
  ['brunnodeluca90@gmail.com', 'Vasco SAF'], // ⚽🏴‍☠️ Série D (24/09) — o antigo Vasco da Grana
  ['weslleygomes749@gmail.com', 'Cruzeiro de Berretinho'], // ⭐🐺 Série D (25/09) — no assento do bot Metrópole FC
  ['bastosmbc@gmail.com', 'El Mineiro'], // 🐓 Série C (27/09) — no assento do bot Brodeiragem
  ['heitormonaco98@gmail.com', 'Arrogantchi FC'], // 😜🔵⚫ Série A (08/10) — assento do Bagres 1993, que desceu pra B
  ['marcus.viniciuslopessantos79@gmail.com', 'Inter Vale FC'], // 🥊⚫⚪ Série C (12/10) — no assento do bot Tetéia SAF
  ['cesar.verissimo27@gmail.com', 'ComVerissimo FC'], // 🟢⚪ Série D (15/10) — plano Fundador, assento do bot Soberano Nacional
  ['matheussoaresg2018@gmail.com', 'Cuiudos FC'], // 🤠🔵 Série A (17/10) — plano Fundador, assento do Papão United Madrid, que desceu pra C
  ['vittor@tidex.com.br', 'Wen Milan B'], // 😈🔴⚫ Série A (17/10) — plano Fundador, assento do Al Takhadao FC, que desceu pra C
  ['ccaonta@gmail.com', 'Chelsão da Massa FC'], // 🦁🔵 Série C (16/10) — assento do bot CRBebê
  ['klebim877@gmail.com', 'Goti FC'], // 👑😴 (11/11) — joga na sala do K9; SEM vaga na pirâmide (decisão do Diego)
  ['silviovicente87@gmail.com', 'Calabresos FC'], // 👑🌭 (11/11) — joga na sala do K9; SEM vaga na pirâmide (decisão do Diego)
  ['doublecontatocomercial@gmail.com', 'Double Duo FC'], // 👑💜 Série B (09/11, Fundador) — streamer; no assento do Murriz FC
  ['danieltorresreus@gmail.com', 'Monarca Tricolor'], // 👑⚪🔴⚫ Série D (05/11, Fundador) — assento do bot Excelsior SAF
  ['enzocromero9@gmail.com', 'Paizão FC'], // 👑🎩 Série D (30/10, Fundador) — no assento do bot Monarca EC
  ['bruno.cunha2007@gmail.com', 'Piranhão FC'], // 🐟🏛️ Série D (29/10, Fundador) — no assento do bot Continental Real
  ['danicorreafilho@gmail.com', 'Milan Recifense'], // 🐆💜 Série D (05/11) — no assento do bot Dragão Imperial
  ['pedroglima50@gmail.com', 'Príncipe Rubro Negro'], // 👑🔴⚫ Série D (02/11) — no assento do bot Aurora Suprema
  ['lucasfonseca363@gmail.com', 'Lulubaba FC'], // 🧤🖤 Série D (29/10, virou Fundador) — no assento do bot Fênix Dourada
  ['alexandre12cdm@gmail.com', 'dSouza FC'], // 🐶💚 Série C (28/10, Fundador) — no assento do bot Kombi United
  ['sergioricardocf16@gmail.com', 'Leões da Tuf EC'], // 🦁🇧🇷 Várzea (14/11, batismo) — no assento do bot Chuteira Rachada FC
  ['leoreffattig@gmail.com', 'Reffatti FC'], // 🎮👑 Várzea (15/11, batismo) — no assento do bot Atlético Pelada
  ['will.a.n@hotmail.com', 'História dos Gigantes'], // 🧔⚽ Várzea (16/11, batismo) — no assento do bot Real Domingueira
  ['lucasnicodemosqq@gmail.com', 'Ceará SP Club'], // 👑⚫ Várzea (19/11, batismo) — no assento do bot Barcelona da Vila
  ['leodicasttro@hotmail.com', 'Império FC'], // 👑🦡 Várzea (20/11, batismo) — no assento do bot Juventude do Churrasco
  ['vf291204@gmail.com', 'Vila Yolanda FC'], // 🐷💚 Várzea (30/11, Fundador) — no assento do bot Boleiros da Brisa
  ['marcelinho77augusto77@gmail.com', 'Sporting Alagoas'], // 🦅💚 Várzea (11/12, Batismo) — no assento do bot Campo de Terra SC
  ['matheusferrettia@gmail.com', 'Femininos FC'], // 👑🍷 Várzea (02/12, Fundador) — no assento do bot Society do Zé
  ['caiomooca2013@gmail.com', 'Sport Clube Betasso'], // 🎸👑 Várzea (23/11, Fundador) — no assento do bot Falta Técnica FC
  ['pedrosilveira0810@gmail.com', 'Pirituba SF'], // 🐸👑 Várzea (23/11, Fundador) — no assento do bot Doze Contra Onze
  ['faertes9@gmail.com', 'Tunaldo FC'], // ⚫⚓ Várzea (22/11, batismo) — no assento do bot Espeto Corrido FC
  ['lavrasfc.pro@gmail.com', 'Lavras FC'], // 🐆👑 Várzea (26/11, batismo, exceção: mesma arte do Eight8 FC) — no assento do bot Canelada Real
  ['hugopereirabrito@gmail.com', 'Eight8 FC'], // 🔁 25/11: ex-Lavras FC // 🐆👑 Várzea (16/11, batismo) — no assento do bot Galáticos do Bairro
  ['rafaelazevedo455@gmail.com', 'Cabuloso JP'], // 🦊👑 Várzea (21/11, Fundador) — no assento do bot Descampado EC
  ['felipefazzio@gmail.com', 'Obelisko FC'], // 👁️👑 Várzea (18/11, Fundador) — no assento do bot Trave Torta EC
  ['luizfelipeduarte212@gmail.com', 'Duarte FC'], // 🧤👑 Várzea (18/11, Fundador) — no assento do bot Ressaca United
  ['lucassaboia14@gmail.com', 'Cabritiiin F.C'], // 🐐👑 Várzea (13/11, Fundador) — no assento do bot Unidos da Resenha
  ['oluisantonio.contato@gmail.com', 'Vila Esporte Clube'], // ⭐🦁 Série D (27/10) — assento do bot Imperador SAF
  ['sheeryarie772@gmail.com', 'Neymar_FC'], // 🐐👑 Série D (21/10; Fundador em 29/10) — assento do bot Galáxia EC
  ['caelborba@gmail.com', 'Labubu FC'], // 🐰⚪ Série A (14/10) — assento do Só Deus Sabe FC, que desceu pra C
  ['luizeduardorossini0013@gmail.com', 'Rossini Money'], // 💴🔴⚫ Série A (12/10) — assento do Bagres de Wall Street FC, que desceu pra B
  ['henriquejunger07@gmail.com', 'Le Prince FC'], // 🐓👑 Várzea (08/10) — no assento do bot Perna de Pau City
  ['atilasoaresjr21@gmail.com', 'Mengão Malvadão'], // 🦅🔴⚫ Série A (06/10) — assento do Nata de SP, que desceu pra B
  ['kelvinoliveiraandradeenunes@gmail.com', 'K9 FC'], // 👑🧊 Várzea (06/10) — no assento do bot Meia-Boca FC
  ['felipe.vrod10@gmail.com', 'Vieira FC'], // 😈🔴⚫ Série D (03/10) — no assento do bot Prestígio FC
  ['kauealves584@gmail.com', 'Gaviões SCCP'], // 🦅⚫⚪ Série C (02/10) — no assento do bot Zorra FC
  ['jadriovani@gmail.com', 'Guimarães SCI'], // 🔴⚪ Série A (02/10) — assento do Tôka10, que desceu pra B
  ['luck.45@live.com', 'Real Madruga'], // 👒⚪ Série A (02/10) — assento do Bicho da Seda, que desceu pra B
  ['dondeestasleomessi10@gmail.com', 'Julia Barranquila'], // 🦈🔴⚪ Série A (24/09)
  ['koeppfabio@gmail.com', 'Fabulous EC'], // 🦅🔴⚫ Série A (23/09) — assento que era do Xurupitas FC, que desceu pra C
  ['ericrabelo29@gmail.com', 'Pantera Negra FC'], // 🐆👑 Série C, no assento do Miúdo EC (20/09)
  ['fontourajoao04@gmail.com', 'Al Takhadao FC'], ['luizguilhermeps@hotmail.com', 'Jurubeba FC'],
  ['stoccoassessoria@gmail.com', 'Stocco FC'], ['gustavo99828@gmail.com', 'Final Boss FC'],
  // 🪟 Vidraceiro FC (05/09) e 🐟 Bagres 1993 (06/09): os dois entraram na Série A
  // no assento de um clube que DESCEU pra Série B (Murriz FC e White Thigs do GuGu).
  ['guiouriques@hotmail.com', 'Vidraceiro FC'], ['caiohcris@gmail.com', 'Bagres 1993'],
  ['jh9415474@gmail.com', 'Nova Eclipse FC'], // 🌑 Série C, ex-Zequinha SAF (07/09)
  ['gaancaxd@gmail.com', 'Sistematizados FC'], // 🎮 Série D, ex-Coliseu United (07/09)
  ['pedrovianacarneiroq@gmail.com', 'Briga de Galo FC'], // 🐓 Série A, no assento do Vasco da Grana, que desceu pra D (08/09)
  ['marcomak03@gmail.com', 'São Marcos Antônio FC'], // 😇🐷 Série A, no assento do Marolados FC, que desceu pra B (13/09)
  ['matheusstefanello372@gmail.com', 'Internacional de Madrid'], // 👑 Série C, no assento do bot Adão Esporte, que foi RENOMEADO (padrão da Série C) (14/09)
  ['duselecta@gmail.com', 'Bonança SSFC'], // 🔊 Série C, ex-Torta de Rã (09/09)
  ['diegohdsf@gmail.com', 'Fala D10'], // 🎙️ Série A, no assento do Skyy FC, que desceu pra D (09/09)
  ['contateste577660006@gmail.com', 'Só Deus Sabe FC'], // 🙏 Série A, no assento do Nightfull FC, que desceu pra B (09/09)
  ['iago.cortellini@gmail.com', 'Bagres de Wall Street FC'], // 🐟📉 Série A, no assento do Manfré FC, que desceu pra B (09/09)
  ['brunolopesmiranda15@gmail.com', 'Leite de Verdade FC'], // 🐮 Série A, no assento do Barcenite FC, que desceu pra B (10/09)
  ['contatovegetta14@gmail.com', 'Corporação Capsule FC'],
  ['denilson.stifler10@gmail.com', 'Xurupitas FC'], ['matheus223lms@icloud.com', 'Inter de Bailão'],
  ['jorgericardo777@gmail.com', 'Leão da Estradinha'], ['nevesgabriel95@gmail.com', 'Deportivo Montreal'],
  ['eltonfrossard45@gmail.com', 'La Bestia Negra'], ['ofc.toka10@gmail.com', 'Tôka10'],
  ['glaucomiranda@outlook.com', 'Seven City'], ['danielmanfre5@gmail.com', 'Manfré FC'],
  ['lucassrribeiroo2023@gmail.com', 'Scorporila FC'], ['paisagensetrilha@gmail.com', 'Marolados FC'],
  ['diego.c.fonseca@gmail.com', 'Neymarzetti'], ['souzact12@gmail.com', 'Tricolor do Arruda FC'],
  ['adriano.ferrari@quepazseguros.com.br', 'SC Ferrari'], ['matheusfilipealves@hotmail.com', 'Theuzudo FC'],
  ['lucas_calefi@outlook.com', 'Coringas do Diniz'], ['luiz.maia.luiz@gmail.com', 'Remoçada'],
  ['davisantana1312@gmail.com', 'Bicho da Seda'], ['msb102010@hotmail.com', 'Murriz FC'],
  ['guilhermevictor539@gmail.com', 'Nightfull FC'], ['ricardopessoafreire@gmail.com', 'Barcenite FC'],
  ['matheusncruz1@gmail.com', 'Skyy FC'], ['giovannecastro784@hotmail.com', 'Crias do Bigão'],
  ['gabrielnegreirosamaral99@hotmail.com', 'São Luiz FC'], ['pedrinhocamisa8@gmail.com', 'Nata de SP'],
  ['agrostinho88@gmail.com', 'Papão United Madrid'], ['igormarquesn99@gmail.com', 'Milhaça FC'],
  ['lluchmarcel81@gmail.com', 'Esqueceram do Lluch'], ['tiosapeka@gmail.com', 'Sapekeiros FC'],
  ['caiobegnamii@gmail.com', 'Rei da Bola FC'],
  ['feliperamiro0501@hotmail.com', 'Raiva Cajuri FC'], // 🥊 Série C (16/09), na vaga do bot Serra Azul FR // 👑🦁 Série A (16/09), no assento do Sapekeiros FC — que desceu pra Série B
  ['lucasigorbortoliniii@hotmail.com', 'Marreco FC'],
  ['felipe.ofrida@gmail.com', 'Fridão FC'], // 🐴 Série C (16/09), na vaga do bot Casa de Vó
  ['portaltech.ep@gmail.com', 'Pesadelo Verde FC'], // 🌑🐺 Série C (18/09), na vaga do bot Zé Colmeia
]
// 🪑 FORA DA PIRÂMIDE por decisão do Diego (batismo continua valendo, só não tem assento): Murriz FC cedeu o lugar ao Double Duo FC (09/11).
const FORA_DA_PIRAMIDE = new Set(['msb102010@hotmail.com', 'silviovicente87@gmail.com', 'klebim877@gmail.com']) // + Calabresos FC (11/11: *"não precisa pôr ele em divisões"*)
// 🎫 SÓCIOS: clube próprio, SEM vaga na pirâmide e SEM número de fundador.
const SOCIOS = [
  ['gfpicolo13@gmail.com', 'Futpoint FC'], ['erosreis@outlook.com.br', 'Eros FC'],
  ['feehcamp11@gmail.com', 'Marinheiros AS'],
  ['mickael.mearepresentacoes@gmail.com', 'Daddy & Alice'], // 🎩🐇 Fundador nº33 (08/08, ex-Dérick FC) — arte nova 10/12; sem assento na pirâmide, igual ao Futpoint
]

// 🖋 REGRA NOVA (14/10, Diego): *"melhor deixar fundador só qm faz o fundador… mas qm já tem número de fundador deixe como
// está"*. Batismo de 79,90 feito daqui pra frente NÃO ganha número — entra aqui. (Quem compra o plano Fundador ganha.)
const SEM_FUNDADOR = new Set(['marcelinho77augusto77@gmail.com', 'lavrasfc.pro@gmail.com', 'faertes9@gmail.com', 'klebim877@gmail.com', 'silviovicente87@gmail.com', 'danicorreafilho@gmail.com', 'pedroglima50@gmail.com', 'ccaonta@gmail.com', 'caelborba@gmail.com', 'oluisantonio.contato@gmail.com', 'sergioricardocf16@gmail.com', 'leoreffattig@gmail.com', 'hugopereirabrito@gmail.com', 'will.a.n@hotmail.com', 'lucasnicodemosqq@gmail.com', 'leodicasttro@hotmail.com'])
const olha = ([email, clube], ehSocio) => {
  const k = chave(clube); const falta = []
  if (!LOGOS.has(k)) falta.push('escudo próprio')
  if (!CARIMBO.has(k)) falta.push('mascote que carimba o gol')
  if (!MANTO.has(email)) falta.push('manto medido na camisa')
  if (!OURO.has(email)) falta.push('tier OURO (batismo nasce ouro)')
  if (!ehSocio && !FUND.has(email) && !SEM_FUNDADOR.has(email)) falta.push('número de fundador')
  if (!ehSocio && !DIV.has(k) && !FORA_DA_PIRAMIDE.has(email)) falta.push('vaga na pirâmide')
  return { clube, falta }
}

const res = [...BATISMOS.map(b => olha(b, false)), ...SOCIOS.map(s => olha(s, true))]
const furados = res.filter(r => r.falta.length)

// 🔢 número de fundador repetido = dois donos com o mesmo nº. Isso já
// aconteceu (30/08): o 36 era do Elton no banco e do Lucas no código.
const porNum = new Map()
for (const [em, n] of FUND) { porNum.set(n, [...(porNum.get(n) ?? []), em]) }
const repetidos = [...porNum].filter(([, e]) => e.length > 1)

console.log(`\n🖋️  ${BATISMOS.length} batismos + ${SOCIOS.length} sócios · ${res.length - furados.length} completos\n`)
if (repetidos.length) {
  console.log('🔴 NÚMERO DE FUNDADOR REPETIDO — dois donos com o mesmo selo:')
  for (const [n, es] of repetidos) console.log(`   nº${n}: ${es.join(' e ')}`)
  console.log()
}
const porFalta = new Map()
for (const r of furados) for (const f of r.falta) porFalta.set(f, [...(porFalta.get(f) ?? []), r.clube])
for (const [f, clubes] of [...porFalta].sort((a, b) => b[1].length - a[1].length)) {
  console.log(`• ${f} — ${clubes.length}`)
  console.log(`  ${clubes.join(' · ')}\n`)
}
// 💛 "manto medido" é OPCIONAL: só existe quando o dono manda a camisa. Fica
// no relatório porque é bom saber de quem falta pedir, mas não é defeito.
console.log('💡 "manto medido" só existe quando o dono manda a camisa — é lista de')
console.log('   a-quem-pedir, não defeito. O resto é buraco de verdade.\n')

// ─── 🎽 AS DUAS LISTAS DE MANTO TÊM QUE BATER (18/09) ───────────────────────
// Desde a foto do campeão em O MARTELO, as 2 cores existem em DOIS lugares:
//   · `MANTO_CONTAS` (manto.ts) — por E-MAIL, decora a tela do próprio dono;
//   · `BATISMOS`     (batismos.ts) — por NOME DO CLUBE, porque quem lê o jornal
//     pode ser qualquer um e o campeão é achado pelo nome.
// Duas listas sempre acabam discordando: um dia alguém remede a camisa e troca
// só uma. Aqui elas são comparadas clube a clube.
const mantoCor = new Map([...bloco(manto, 'export const MANTO_CONTAS')
  .matchAll(/'([^']+@[^']+)':\s*\['(#[0-9A-Fa-f]{6})',\s*'(#[0-9A-Fa-f]{6})'\]/g)]
  .map(m => [m[1], [m[2].toUpperCase(), m[3].toUpperCase()]]))
const batCor = new Map([...ler('src/escalacao/batismos.ts')
  .matchAll(/clube: '([^']+)'[^}]*manto: \['(#[0-9A-Fa-f]{6})',\s*'(#[0-9A-Fa-f]{6})'\]/g)]
  .map(m => [chave(m[1]), [m[2].toUpperCase(), m[3].toUpperCase()]]))
const brigas = []
for (const [em, clube] of [...BATISMOS, ...SOCIOS]) {
  const a = mantoCor.get(em); const b = batCor.get(chave(clube))
  if (!a && !b) continue
  // ⚠️ SÓ UM DOS LADOS PODE FALTAR, e é sempre o mesmo: `MANTO_CONTAS` só tem
  // quem mandou CAMISA. Clube com manto escolhido no painel (que mora só em
  // `esc_socios`) entra em `batismos.ts` e não aqui — isso é certo, não é furo.
  // O contrário É furo: cor por e-mail sem cor por nome = foto do campeão saindo
  // genérica pra um clube que tem manto.
  if (!b) brigas.push(`${clube}: tem cor por e-mail, mas FALTA em batismos.ts (o jornal vai sair genérico)`)
  else if (a && (a[0] !== b[0] || a[1] !== b[1])) brigas.push(`${clube}: ${a.join('/')} (manto.ts) × ${b.join('/')} (batismos.ts)`)
}
if (brigas.length) {
  console.log('🔴 MANTO EM DESACORDO — as duas listas têm que dizer a mesma coisa:')
  for (const b of brigas) console.log(`   · ${b}`)
  console.log()
}
process.exit(repetidos.length || brigas.length ? 1 : 0)
