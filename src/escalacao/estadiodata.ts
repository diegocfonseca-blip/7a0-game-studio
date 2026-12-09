// ─── 🏟️ ESTÁDIO da carreira — dados e regras (módulo PURO, sem React) ────
// Usado pela tela (estadio.tsx) e pelo reducer (store.tsx). O estádio é do
// TÉCNICO (por id de manager no save da carreira): investe aos poucos nas
// arquibancadas, melhorias destravam em árvore, e TUDO rende moeda por
// temporada — o ralo de dinheiro que dá motivo pra seguir ganhando.

import { getLang } from './lang' // 🌐 BR/EN (12/09): só pros RÓTULOS; as chaves (k) e os números não mudam

export interface StadiumSave {
 inv: Record<string, number>; ext: string[]; roofClosed?:boolean
 /** Etapas novas do estacionamento; ausente + ext.estac preserva a compra antiga completa. */
 estacionamentoInvestido?:number
 /** 🏗️ (03/11) quando cada obra da CIDADE foi comprada: `temporada:rodadas jogadas`. Só desenho — na rodada da compra o mapa
  * mostra tapume e guindaste; save antigo sem o campo = tudo pronto. Não entra em preço, renda nem requisito. */
 obrasRodada?:Record<string,string>
}

export const STADIUM_STEP = 20 // moedas por clique de "investir" num setor
// 🎟️ BILHETERIA-BASE: todo clube tem um estádio que já vende ingresso — mesmo
// sem investir nada, rende isto por temporada (desde a 1ª). O que você constrói
// (setores + melhorias) SOMA em cima. Dá oxigênio pro meio de tabela sem inventar
// uma "renda solta": a grana vem do estádio, claro na tela. Máximo = 20 + 92 = 112.
export const STADIUM_BASE = 20

export interface StadiumSector { k: string; n: string; cost: number; inc: number; seats: number }
// 🌱 GRAMADO é o PRIMEIRO setor da árvore (Diego 05/08): TODO estádio nasce
// terra batida com buraco — mesmo carreira que já estava rolando (save antigo:
// sectorPct lê inv['grama'] ⁇ 0, então começa em 0% igual todo mundo). Vai
// enchendo de verde igual qualquer setor (clica, investe 20 em 20, % sobe) —
// e quando fica 100% é o MESMO gramado bonito de sempre, sem mudar nada nele.
export const STADIUM_SECTORS: StadiumSector[] = [
  // 💸 ENTRADA BARATEADA (Diego 16/09). Medido em `scripts/custo-estadio.mjs`: o
  // Gramado e o Geral eram as DUAS PIORES obras do jogo (30 temporadas pra se
  // pagar cada uma) e o jogo OBRIGAVA a fazer as duas antes de liberar a 🛍️ Loja,
  // que é a melhor de todas (6 temporadas). Eram 200 moedas até a primeira camisa
  // vendida — na Várzea, ~5 temporadas guardando tudo sem ver retorno.
  // O Gramado leva o corte maior porque ele é o único setor com ZERO assentos:
  // não vira torcida, não vira camisa, e rende 2/temporada pra sempre.
  // ⚠️ BAIXAR CUSTO NÃO TIRA NADA DE NINGUÉM: `sectorPct` é inv ÷ cost com teto de
  // 100, então quem já tinha investido 40 no Gramado passa de 67% pra 100% —
  // ganha o setor pronto. Ninguém perde moeda nem % nenhum.
  { k: 'grama',     n: '🌱 Gramado',  cost: 30,  inc: 4,  seats: 0 },
  { k: 'geral',     n: 'Geral',     cost: 40,  inc: 4,  seats: 21500 },
  { k: 'cadeiras',  n: 'Cadeiras',  cost: 90,  inc: 6,  seats: 18500 },
  { k: 'visitante', n: 'Visitante', cost: 120, inc: 8,  seats: 22838 },
  { k: 'camarote',  n: 'Camarote',  cost: 150, inc: 10, seats: 16000 },
]

export interface StadiumExtra { k: string; n: string; cost: number; inc: number; reqTxt: string; perk?: string }
export const STADIUM_EXTRAS: StadiumExtra[] = [
  { k: 'refl',  n: '💡 Refletores',       cost: 30,  inc: 2, reqTxt: 'Geral 100%' }, // 💸 16/09: 50 → 30. A 50 ele levava CINQUENTA temporadas pra se pagar (+1 de renda) — era a pior peça do jogo, de longe
  { k: 'telao', n: '📺 Telão',            cost: 60,  inc: 3, reqTxt: 'Cadeiras 100%' },
  { k: 'loja',  n: '🛍️ Loja do Clube',    cost: 60,  inc: 6, reqTxt: '1 setor pronto' }, // 💸 16/09: 80 → 60 e o requisito caiu de 2 setores pra 1 (ver extraUnlocked). É a MELHOR obra do jogo e estava trancada atrás das duas piores
  { k: 'estac', n: '🅿️ Estacionamento',   cost: 70,  inc: 4, reqTxt: 'Loja do Clube' },
  // 🏬 NOVOS ESTABELECIMENTOS (Diego 12/08) — só carreira nova (agenciaOn), mesmo
  // gate do médico/retrátil pra NUNCA mexer no meio da carreira de ninguém. Entram
  // na conta do "estádio completo" e engatam na renda por ocupação (torcidômetro).
  { k: 'praca',  n: '🍔 Praça de Alimentação', cost: 110, inc: 7, reqTxt: 'Loja do Clube', perk: 'o food court do estádio' },
  { k: 'chopp',  n: '🍻 Choperia do Estádio',  cost: 90,  inc: 6, reqTxt: 'Praça de Alimentação', perk: 'esquenta antes do jogo' },
  { k: 'estacao', n: '🚇 Estação / Acesso Fácil', cost: 120, inc: 5, reqTxt: 'Estacionamento', perk: '+8% de lotação: mais gente consegue chegar' },
  { k: 'cober', n: '☂️ Cobertura',        cost: 130, inc: 8, reqTxt: '4 setores prontos' },
  { k: 'hotel',  n: '🏨 Hotel do Clube',   cost: 160, inc: 9, reqTxt: 'Arquibancadas 100%', perk: 'hospeda torcedor visitante e delegação' },
  // 🏟️ RETRÁTIL (decisão do Diego 09/08: saiu do sócio — "não tem a ver com
  // sócio-torcedor" — e virou obra normal da árvore, no padrão de valores):
  // upgrade da Cobertura comum, +10/temporada. Não muda o desenho (StadiumSvg
  // é sagrado). Só nas carreiras novas (mesmo gate do médico) — regra nova
  // nunca muda o meio da carreira de ninguém.
  { k: 'retratil', n: '🏟️ Cobertura Retrátil', cost: 180, inc: 10, reqTxt: 'Cobertura', perk: 'teto que abre e fecha — casa cheia até na chuva' },
  // 🏥 O DEPARTAMENTO MÉDICO SAIU DO JOGO (Diego 12/09: *"não quero dep médico, já
  // disse… quem comprou esquece, vai ser igual p todos"*). Lesão agora é igual pra
  // todo mundo (ver condicao.ts). A chave 'medico' pode existir em save antigo —
  // hasExtra() a ignora porque ela não está mais nesta lista.
]

// 🌐 rótulos em inglês das obras — a CHAVE (k) continua a mesma no save; só o texto lido troca.
const SECTOR_EN: Record<string, string> = { grama: '🌱 Pitch', geral: 'Terraces', cadeiras: 'Seats', visitante: 'Away end', camarote: 'Boxes' }
const EXTRA_EN: Record<string, { n: string; req: string; perk?: string }> = {
  refl:  { n: '💡 Floodlights', req: 'Terraces 100%' },
  telao: { n: '📺 Big screen', req: 'Seats 100%' },
  loja:  { n: '🛍️ Club Store', req: '2 stands finished' },
  estac: { n: '🅿️ Parking', req: 'Club Store' },
  praca: { n: '🍔 Food Court', req: 'Club Store', perk: 'the stadium food court' },
  chopp: { n: '🍻 Stadium Beer Hall', req: 'Food Court', perk: 'pre-match warm-up' },
  estacao: { n: '🚇 Station / Easy Access', req: 'Parking', perk: '+8% attendance: more people can get there' },
  cober: { n: '☂️ Roof', req: '4 stands finished' },
  hotel: { n: '🏨 Club Hotel', req: 'Stands 100%', perk: 'hosts away fans and delegations' },
  retratil: { n: '🏟️ Retractable Roof', req: 'Roof', perk: 'a roof that opens and closes — full house even in the rain' },
}
export const sectorNome = (s: StadiumSector): string => (getLang() === 'en' ? (SECTOR_EN[s.k] ?? s.n) : s.n)
export const extraNome = (e: StadiumExtra): string => (getLang() === 'en' ? (EXTRA_EN[e.k]?.n ?? e.n) : e.n)
export const extraReq = (e: StadiumExtra): string => (getLang() === 'en' ? (EXTRA_EN[e.k]?.req ?? e.reqTxt) : e.reqTxt)
export const extraPerk = (e: StadiumExtra): string | undefined => (getLang() === 'en' ? (EXTRA_EN[e.k]?.perk ?? e.perk) : e.perk)

export const emptyStadium = (): StadiumSave => ({ inv: {}, ext: [] })

// ─── 🤝 PATROCÍNIO POR APOSTA (carreira, 05/08) ────────────────────────────
// Modelo novo (substitui o antigo "escolhe a marca, ganha fixo por divisão"):
// toda temporada, ANTES de começar, o técnico aposta num dos 3 níveis de meta.
// Bate a meta → ganha o valor do nível escolhido. Ficou AQUÉM da meta (ex.:
// apostou "não cair" e caiu) → NÃO ganha nada. Superou a meta (ex.: apostou
// "não cair" e foi campeão) → ganha só o valor apostado, nunca o do nível
// maior — quem mirou baixo "deu mole" e perde o resto do prêmio.
export type SponsorBetTier = 1 | 2 | 3
export const SPONSOR_BET_META: Record<SponsorBetTier, { label: string; emoji: string; desc: string }> = {
  1: { label: 'Não cair de divisão', emoji: '🛡️', desc: 'Aposta segura: termine fora da zona de rebaixamento (fora do Z4).' },
  2: { label: 'Acesso (top 4)', emoji: '📈', desc: 'Termine entre os 4 primeiros da sua divisão.' },
  3: { label: 'Campeão (liga ou copa)', emoji: '👑', desc: 'Seja CAMPEÃO — da liga ou da Copa Legends. Ganhar as duas não dobra o prêmio.' },
}
// 🌐 a mesma ficha em inglês (emoji e números vêm da tabela de cima)
const SPONSOR_BET_META_EN: Record<SponsorBetTier, { label: string; desc: string }> = {
  1: { label: 'Avoid relegation', desc: 'Safe bet: finish outside the relegation zone (out of the bottom 4).' },
  2: { label: 'Promotion (top 4)', desc: 'Finish in the top 4 of your division.' },
  3: { label: 'Champion (league or cup)', desc: 'Be CHAMPION — of the league or the Legends Cup. Winning both does not double the prize.' },
}
export function sponsorBetMeta(t: SponsorBetTier): { label: string; emoji: string; desc: string } {
  return getLang() === 'en' ? { ...SPONSOR_BET_META[t], ...SPONSOR_BET_META_EN[t] } : SPONSOR_BET_META[t]
}
// 💰 quanto paga cada nível, por divisão. Histórico:
//   · 11/08 (Diego dobrou a tabela pra aliviar a grana no começo da carreira):
//     Várzea 2/4/6 · D 4/8/12 · C 8/16/24 · B 16/32/48 · A 32/64/96.
//   · 13/09 (Diego: *"aumente em mais 2 4 6 8 10 moedas também o patrocinador pontual
//     pras divisões começando da Várzea até Série A"*) — soma fixa por divisão, nos 3
//     níveis: Várzea +2 · D +4 · C +6 · B +8 · A +10 →
//     Várzea 4/6/8 · D 8/12/16 · C 14/22/30 · B 24/40/56 · A 42/74/106.
//   ⚠️ O MASTER NÃO usa mais esta tabela como base (ver MASTER_BASE): a régua dele foi
//   aprovada à parte e não muda quando o Pontual muda.
export const SPONSOR_BET_PAY: Record<string, [number, number, number]> = {
  V: [4, 6, 8], D: [8, 12, 16], C: [14, 22, 30], B: [24, 40, 56], A: [42, 74, 106],
}
export interface SponsorBrand { id: string; name: string; emoji: string; color: string; tier: SponsorBetTier; logo?: 'vadico' | 'ero' | 'maxjoias' | 'reidastintas' | 'uomo' | 'tidex' | 'oittolabs' | 'gecg' | 'dsouza' }
// 3 marcas por nível — a marca é só IDENTIDADE (todas do mesmo nível pagam igual).
export const SPONSOR_BRANDS: SponsorBrand[] = [
  { id: 'padaria',     name: 'Padaria do Zé',        emoji: '🥖', color: '#B5651D', tier: 1 },
  { id: 'acougue',     name: 'Açougue Bom Corte',    emoji: '🥩', color: '#8A1E1E', tier: 1 },
  { id: 'maxjoias',    name: 'Max Joias',            emoji: '💍', color: '#B8860B', tier: 1, logo: 'maxjoias' }, // amigo do Diego (07/08)
  { id: 'espetinho',   name: 'Espetinho do Baixinho', emoji: '🍗', color: '#8A1E1E', tier: 2 },
  { id: 'reidastintas', name: 'Rei das Tintas',       emoji: '🎨', color: '#C2452F', tier: 2, logo: 'reidastintas' }, // amigo do Diego (14/08)
  { id: 'guarana',     name: 'Guaraná Craque',        emoji: '🥤', color: '#127A33', tier: 2 },
  { id: 'vadico',      name: 'Vadico Veículos',       emoji: '🚗', color: '#0E3E86', tier: 3, logo: 'vadico' },
  { id: 'ero',         name: 'ERO Odontologia',       emoji: '🦷', color: '#2E6C9E', tier: 3, logo: 'ero' }, // amigo do Diego (05/08)
  { id: 'diamante',    name: 'Diamante Joias',        emoji: '💎', color: '#7C3AED', tier: 3 },
  // 🅾️ 5ª marca REAL do Master (Diego, 23/09): *"no patrocinador Master, coloque a
  //    Uomo Concetto no lugar também como Master, sendo agora 5 marcas. Sendo a
  //    Vadico a mais cara ainda mesmo"*. Fica no nível 3 junto das outras grandes.
  { id: 'uomo',        name: 'Uomo Concetto',        emoji: '🅾️', color: '#0C0C0C', tier: 3, logo: 'uomo' },
  // 🤖 6ª marca REAL do Master (19/10, Diego: "a Tidex agora é mais um patrocinador que entra lá na carreira…" e depois "igual a
  //    Vadico"). Paga o MESMO que a Vadico (5 temporadas); o que muda entre as duas é a meta/bônus sorteado.
  { id: 'tidex',       name: 'Tidex',                emoji: '🤖', color: '#0B1220', tier: 3, logo: 'tidex' },
  // 🧪 marca REAL do Master (21/10): entrou no lugar da Max Joias (1 temporada) — ver MASTER_PRAZOS
  { id: 'oittolabs',   name: 'OittoLabs',            emoji: '🧪', color: '#1C3A5E', tier: 1, logo: 'oittolabs' },
  // ⚽ marca REAL do Master (23/10, Diego: "troque o ERO por esse patrocinador"): Grêmio Esportivo Campo Grande, clube de várzea com
  //    estádio próprio em Jurubatuba (Zona Sul de SP). Pega o lugar da ERO (3 temporadas); contrato da ERO correndo vai até o fim.
  { id: 'gecg',        name: 'Grêmio Esportivo Campo Grande', emoji: '⚽', color: '#14286A', tier: 3, logo: 'gecg' },
  // 🐶 7ª marca REAL do Master (28/10, Diego: "acabou de fechar patrocínio Master… coloque em todos locais"): dSouza Empreendimentos,
  //    loja de quadros decorativos (futebol) no Mercado Livre. Entra JUNTO, sem tirar ninguém, com 3 temporadas (= Grêmio Campo Grande).
  { id: 'dsouza',      name: 'dSouza Empreendimentos', emoji: '🐶', color: '#0B3D1A', tier: 3, logo: 'dsouza' },
]
export function sponsorBrandsOfTier(tier: SponsorBetTier): SponsorBrand[] { return SPONSOR_BRANDS.filter(b => b.tier === tier) }
export function sponsorBrandOf(id?: string): SponsorBrand | undefined { return SPONSOR_BRANDS.find(b => b.id === id) }
// valor da aposta pro nível+divisão (0 se divisão desconhecida)
export function sponsorBetValue(div: string, tier: SponsorBetTier): number { return (SPONSOR_BET_PAY[div] ?? [0, 0, 0])[tier - 1] }
// bateu a meta escolhida? pos = colocação final (1 = campeão) na divisão `div`.
export function sponsorBetHit(tier: SponsorBetTier, pos: number, champDiv: boolean, champCopa: boolean): boolean {
  if (tier === 3) return champDiv || champCopa
  if (tier === 2) return pos <= 4
  return pos <= 16 // 🛡️ não cair: fora da zona de rebaixamento (Z4 de 20 times)
}

// ─── 🏆 PATROCINADOR MASTER — contrato de VÁRIAS temporadas (Diego 13/09) ────
// Palavras dele: *"um patrocinador que vai fazer um ano de contrato, outro dois,
// outro três, outro cinco… botando apenas os reais que tem no jogo: ERO, Rei das
// Tintas, Max Joias e Vadico Veículos. Quero que a Vadico seja o que dá mais grana
// porém mais temporadas. Se ele fechou na Várzea um contrato de cinco temporadas e
// na segunda já vai pra Série D, não importa, continua ganhando aquele valor. Só
// quando acabar o contrato chega outra proposta, com base na divisão que ele está."*
//
// Como funciona, sem exceção:
//   · 4 contratos, SEMPRE os mesmos, abertos de uma vez: cada marca real tem o SEU
//     prazo fixo (a ordem 1·2·3·5 segue o nível que cada marca já tem no Pontual).
//   · o valor POR TEMPORADA sai da divisão em que o clube ASSINOU e CONGELA até o
//     fim — subiu ou caiu, tanto faz. Paga no fecho de cada temporada do contrato.
//   · régua: 1 temporada = a aposta 🛡️ "não cair" da divisão E MAIS UM QUARTO dela ·
//     cada temporada a mais soma METADE da aposta · 5 temporadas = um pouco acima do
//     que 👑 campeão pagaria, garantido.
//     (V 3·4·5·7 · D 5·7·9·13 · C 10·14·18·26 · B 20·28·36·52 · A 40·56·72·104 por
//     temporada, pra 1·2·3·5 temporadas. Dobra a cada divisão de D pra cima; a Várzea
//     arredonda pra cima, .5 → inteiro.)
//     🔼 13/09, logo depois de publicar, o Diego pediu *"aumente um pouco mais o
//     valor, quase nada, de cada patrocinador e cada divisão"* — era base × (1 +
//     (anos−1)/2); virou base × (1,25 + (anos−1)/2). Quem já tinha assinado ganha o
//     valor novo também (a conta é refeita na hora de pagar — `masterValor`).
//   · a proposta aparece na 1ª temporada (já na Várzea) e depois SÓ quando o
//     contrato termina — aí com os valores da divisão em que o clube estiver.
//     No meio do contrato não há nada pra decidir (não atrasa o começo da temporada).
//   · o Master SOMA com o Pontual (a aposta de sempre, que só mudou de nome).
export const MASTER_PRAZOS: { brandId: string; anos: number }[] = [
  // 🧪 21/10 (Diego: "tira Max Joias e bote ele"): a OittoLabs pega o lugar da Max Joias (1 temporada). Contrato da Max Joias
  //    que já está correndo em save antigo continua até acabar (a marca segue em SPONSOR_BRANDS); só não é oferecida mais.
  { brandId: 'oittolabs', anos: 1 },
  // 🚫 28/10 (Diego: "remova a Uomo dos patrocinadores master… e remova Rei das Tintas também"): as duas saíram da mesa. Contrato
  //    delas que já está correndo em save antigo vai até o fim (as marcas seguem em SPONSOR_BRANDS); só não são oferecidas mais.
  //    A Uomo virou fornecedor de material (`loja.ts`, no lugar da GuchiGuchi).
  // ⚽ 23/10: o Grêmio Esportivo Campo Grande pega o lugar da ERO (3 temporadas). Contrato da ERO que já está correndo em save
  //    antigo continua até acabar (a marca segue em SPONSOR_BRANDS); só não é oferecida mais.
  { brandId: 'gecg', anos: 3 },
  // 🚫 09/12 (Diego: "remova todos patrocínios do dsouza"): a dSouza saiu da mesa do Master. Contrato dela que já está correndo em
  //    save antigo vai até o fim (a marca segue em SPONSOR_BRANDS, senão o save perde o logo e o dinheiro); só não é oferecida mais.
  // 🅾️ 4 TEMPORADAS, e o número foi escolhido a dedo: a régua do Master é só
  //    divisão × prazo, então quem tem o prazo maior paga mais. Com 4, a Uomo
  //    entra ENTRE a ERO e a Vadico e a **Vadico continua sendo a mais cara**,
  //    que foi a condição que ele pôs. A escada virou 1 · 2 · 3 · 4 · 5.
  // 🤖 19/10 (Diego: "igual a Vadico… porém a cada temporada uma pode ser melhor que a outra com base nos bônus"): mesmo prazo e
  //    mesmo valor da Vadico; quem desempata é a META sorteada de cada uma (`masterMetaOferta` sorteia por marca).
  { brandId: 'tidex', anos: 5 },
  { brandId: 'vadico', anos: 5 },
]
export interface MasterContrato { brandId: string; anos: number; div: string; desde: number; porTemporada: number }
/** base da régua do Master por divisão. Nasceu igual ao 🛡️ "não cair" do Pontual de
 *  então (2/4/8/16/32) e ficou CONGELADA aqui em 13/09, quando o Diego subiu o Pontual
 *  sem pedir pra mexer no Master — a régua dele (V 3/4/5/7 · D 5/7/9/13 · C 10/14/18/26 ·
 *  B 20/28/36/52 · A 40/56/72/104) continua a aprovada. */
// 🔼 15/09: o Diego mandou subir SÓ da Várzea até a Série C, *"um pouco mais… quase
// nada… até pra não atrapalhar o que ganha da Série B e as que ficam na frente"*.
// Era V2 · D4 · C8. Virou V3 · D5 · C10; B e A ficam intactas de propósito — o degrau
// de subir de divisão continua valendo a pena (o melhor da C, 33/temporada num contrato
// de 5, segue abaixo do de 3 temporadas da B, que é 36).
export const MASTER_BASE: Record<string, number> = { V: 3, D: 5, C: 10, B: 16, A: 32 }
/** quanto o Master paga POR TEMPORADA, pra um contrato de `anos` fechado na divisão `div` */
export function masterPorTemporada(div: string, anos: number): number {
  const base = MASTER_BASE[div] ?? 0
  return Math.round(base * (1.25 + (anos - 1) / 2))
}
/** o que um contrato paga por temporada HOJE — refaz a conta pela divisão e prazo
 *  congelados no contrato (assim um ajuste de régua vale pra quem já assinou; a
 *  divisão da assinatura continua sendo a que manda). */
export function masterValor(c: MasterContrato): number { return Math.max(c.porTemporada ?? 0, masterPorTemporada(c.div, c.anos)) }
/** o contrato cobre a temporada `seasonNo`? (desde … desde+anos−1) */
export function masterAtivo(c: MasterContrato | undefined, seasonNo: number): c is MasterContrato {
  return !!c && seasonNo >= c.desde && seasonNo < c.desde + c.anos
}
/** temporada corrente DENTRO do contrato (1 = primeira) — só pra tela */
export function masterAnoAtual(c: MasterContrato, seasonNo: number): number { return Math.min(c.anos, Math.max(1, seasonNo - c.desde + 1)) }

// % construído de um setor (0–100), a partir das moedas investidas
export function sectorPct(st: StadiumSave | undefined, k: string): number {
  // 🌱 MIGRAÇÃO: quem já tinha comprado "Gramado de Elite" (a melhoria antiga,
  // hoje virou este setor) fica com o gramado PRONTO — ninguém perde o que já
  // pagou. Só quem nunca comprou nasce (ou continua) na terra batida.
  if (k === 'grama' && st?.ext.includes('grama')) return 100
  const sec = STADIUM_SECTORS.find(s => s.k === k)
  if (!sec) return 0
  return Math.min(100, Math.round(((st?.inv[k] ?? 0) / sec.cost) * 100))
}
export function sectorsDone(st: StadiumSave | undefined): number {
  return STADIUM_SECTORS.filter(s => sectorPct(st, s.k) >= 100).length
}
export function hasExtra(st: StadiumSave | undefined, k: string): boolean {
  return !!st?.ext.includes(k)
}
// melhoria destravada? (árvore de requisitos)
export function extraUnlocked(st: StadiumSave | undefined, k: string): boolean {
  switch (k) {
    case 'refl':  return sectorPct(st, 'geral') >= 100
    case 'telao': return sectorPct(st, 'cadeiras') >= 100
    case 'loja':  return sectorsDone(st) >= 1 // 💸 16/09: era 2. A Loja é a porta da venda de camisa e do fornecedor; trancá-la atrás de 2 setores segurava o começo do jogo inteiro
    case 'estac': return hasExtra(st, 'loja')
    case 'praca': return hasExtra(st, 'loja')       // 🍔 na ala comercial
    case 'chopp': return hasExtra(st, 'praca')      // 🍻 estende a praça de alimentação
    case 'estacao': return hasExtra(st, 'estac')    // 🚇 evolui o acesso do estacionamento
    case 'hotel': return sectorsDone(st) >= STADIUM_SECTORS.length // 🏨 obra grande: arquibancadas 100%
    case 'cober': return sectorsDone(st) >= 4
    case 'retratil': return hasExtra(st, 'cober') // 🏟️ upgrade da cobertura comum
    default: return false
  }
}
// 🏬 melhorias NOVAS (Diego 12/08): só carreira nova. Nas checagens de "estádio
// completo" (SAF, Craque) elas são tratadas como o médico/retrátil — opcionais pra
// quem não é carreira nova, pra nunca mudar o meio da carreira de ninguém.
export const NEW_EXTRAS = ['praca', 'chopp', 'estacao', 'hotel']
// melhoria que só aparece/conta em carreira nova (agenciaOn)? (retrátil já era
// assim; as 4 novas também. O médico foi removido do jogo em 12/09.)
export function extraNovaOnly(k: string): boolean { return k === 'retratil' || NEW_EXTRAS.includes(k) }

// 🎟️ OCUPAÇÃO (Diego 12/08): quão CHEIO o estádio fica pela COLOCAÇÃO final da
// temporada — é o que vira renda (só fatura o que encher). Top 4 lota; Z4 às moscas.
// A Estação/Acesso soma +8% (mais gente consegue chegar). Teto 100%.
export function occByPos(pos: number): number {
  if (pos <= 4) return 1.0    // 🥇 zona de acesso — LOTADO
  if (pos <= 7) return 0.82   // 🔵 quase lá
  if (pos <= 14) return 0.55  // ⚪ meio de tabela
  if (pos <= 16) return 0.40  // 🟠 escapou do Z4 (era 0.35 — Diego 16/09)
  // 🔴 rebaixamento. ERA 0.18, e isso era castigo em cima de castigo: quem está
  // em 17º recebia 18% do estádio que PAGOU, justo quem mais precisa de dinheiro
  // pra sair de lá. Medido: com 0.18, VINTE de 25 investimentos de 20 moedas não
  // mudavam nada na tela. O Diego escolheu o número: *"abaixo que tava 18%
  // coloque 27%"*.
  return 0.27
}
export function stadiumOccupancy(pos: number, st: StadiumSave | undefined): number {
  const bump = hasExtra(st, 'estacao') ? 0.08 : 0
  return Math.min(1, occByPos(pos) + bump)
}
// 🎟️ RENDA REAL da temporada pela ocupação: piso garantido + o CONSTRUÍDO × ocupação.
// occ = 0..1. Só carreira nova usa isto; a antiga segue no stadiumIncome cheio.
export function stadiumIncomeAt(st: StadiumSave | undefined, occ: number, semLoja = false): number {
  return STADIUM_BASE + Math.floor(stadiumBuiltIncome(st, semLoja) * Math.max(0, Math.min(1, occ)))
}
// renda por TEMPORADA: BILHETERIA-BASE + setores proporcionais ao construído +
// melhorias fixas. A base vale mesmo com o estádio zerado (st indefinido).
// 🛍️ 15/09: quem tem a LOJA DO CLUBE de verdade (a aba, em teste fechado) não
// recebe mais o +6 fixo dela — palavras do Diego: *"diz ali que rende 6 moedas;
// agora não renderá mais, porque na verdade renderá venda de camisas e terá
// patrocínio de fornecedor de material esportivo"*. A obra deixa de ser um
// numerozinho e passa a render pelo que ela é.
// ⚠️ `semLoja` só é ligado pra quem TEM `careerLoja` no save, e a única porta que
// cria isso é a aba travada por e-mail. Pra todo mundo mais, nada muda: o +6
// continua caindo igual, e ninguém perde renda que já tinha.
// 🎟️ OS LUGARES PASSARAM A CONTAR NA BILHETERIA (Diego 16/09).
// ⚠️ ANTES a bilheteria NÃO olhava os lugares: era só `base + renda fixa × lotação`.
// Dava pra ter 78 mil lugares ou ZERO que a bilheteria era a mesma — construir
// arquibancada só servia pra vender camisa. Era o encanamento trocado: cadeira tem
// que encher bilheteria. Agora cada 3.000 lugares construídos valem +1 moeda, e
// isso entra no CONSTRUÍDO — ou seja, ainda é multiplicado pela lotação, que é o
// certo: lugar vazio não paga ingresso.
export const BILHETERIA_POR_LUGARES = 3000
export function stadiumIncome(st: StadiumSave | undefined, semLoja = false): number {
  let r = STADIUM_BASE
  if (st) {
    for (const s of STADIUM_SECTORS) r += Math.floor(s.inc * sectorPct(st, s.k) / 100)
    for (const e of STADIUM_EXTRAS) if (hasExtra(st, e.k) && !(semLoja && e.k === 'loja')) r += e.inc
    r += Math.floor(stadiumSeats(st).now / BILHETERIA_POR_LUGARES)
  }
  return r
}
// só a parte CONSTRUÍDA (sem a base) — pra mostrar a conta separada na tela.
export function stadiumBuiltIncome(st: StadiumSave | undefined, semLoja = false): number {
  return stadiumIncome(st, semLoja) - STADIUM_BASE
}
export function stadiumSeats(st: StadiumSave | undefined): { now: number; max: number } {
  let now = 0, max = 0
  for (const s of STADIUM_SECTORS) { now += Math.round(s.seats * sectorPct(st, s.k) / 100); max += s.seats }
  return { now, max }
}
/** 🌱🏟️ o estádio no CAMPINHO 2D (21/10, Diego: *"várzea começa marronzinho… cada melhora no gramado melhora mais, até o
 *  perfeito"* · *"vai ampliando, vai aumentando a quantidade de torcedores"*): gramado = o % do setor Gramado (0 = terra,
 *  100 = perfeito); lotação = os lugares CONSTRUÍDOS sobre o máximo, com um tiquinho de gente até no estádio zerado. */
export function estadioNoCampinho(st: StadiumSave | undefined): { grama: number; lotacao: number } {
  const { now, max } = stadiumSeats(st)
  return { grama: sectorPct(st, 'grama'), lotacao: Math.min(1, 0.08 + 0.92 * (max > 0 ? now / max : 0)) }
}
// nível/apelido do estádio pelo total de peças prontas (setores + melhorias)
export function stadiumLevel(st: StadiumSave | undefined, bb = false): { n: number; name: string } {
  const n = sectorsDone(st) + STADIUM_EXTRAS.filter(e => hasExtra(st, e.k)).length
  const en = getLang() === 'en'
  // 🏀 basquete = nomes de QUADRA/ARENA; ⚽ futebol = estádio. Ambos bilíngues.
  const name = bb
    ? (n >= 9 ? (en ? '👑 Basketball Temple' : '👑 Templo do Basquete') : n >= 6 ? (en ? '🏟️ Arena' : '🏟️ Arena') : n >= 4 ? (en ? '🏛️ City Arena' : '🏛️ Ginásio Municipal') : n >= 2 ? (en ? '🏫 Community Gym' : '🏫 Ginásio de Bairro') : n >= 1 ? (en ? '🚧 Under Construction' : '🚧 Em Obras') : (en ? '🏀 Street Court' : '🏀 Quadra de Rua'))
    : (en
      ? (n >= 9 ? '👑 Legends Temple' : n >= 6 ? '🏟️ Legends Arena' : n >= 4 ? '🏛️ Municipal Stadium' : n >= 2 ? '🪵 Neighborhood Ground' : n >= 1 ? '🚧 Building Site' : '🌱 Sunday League Pitch')
      : (n >= 9 ? '👑 Templo Legends' : n >= 6 ? '🏟️ Arena Legends' : n >= 4 ? '🏛️ Estádio Municipal' : n >= 2 ? '🪵 Estádio de Bairro' : n >= 1 ? '🚧 Canteiro de Obras' : '🌱 Campo de Várzea'))
  return { n, name }
}
export function stadiumComplete(st: StadiumSave | undefined): boolean {
  return sectorsDone(st) >= STADIUM_SECTORS.length && STADIUM_EXTRAS.every(e => hasExtra(st, e.k))
}

// ─── 💼 EMPRESÁRIO — renda das cartas ganhas NA carreira (por raridade) ─────
// Cada carta que o técnico ganha no pacote de campeão entra na "agência" do save
// (começa vazia pra todo mundo). Cada categoria rende um fixo por temporada e só
// conta quando DESBLOQUEADA — puxando o estádio e a SAF. Só a base é livre.
export type EmpCat = 'prof' | 'bom' | 'promessa' | 'craque' | 'lenda'
export const EMP_ORDER: EmpCat[] = ['lenda', 'craque', 'promessa', 'bom', 'prof']
export const EMP_META: Record<EmpCat, { label: string; emoji: string; value: number; req: string }> = {
  lenda:    { label: 'Lenda',            emoji: '👑', value: 6, req: 'comprar a SAF' },
  craque:   { label: 'Craque',           emoji: '⭐', value: 4, req: 'estádio 100% completo' },
  promessa: { label: 'Promessa',         emoji: '💎', value: 3, req: '3 setores prontos' },
  bom:      { label: 'Bom Jogador',      emoji: '📇', value: 2, req: '1 setor do estádio pronto' },
  prof:     { label: 'Profissional', emoji: '💼', value: 1, req: 'livre' },
}
// categoria de uma carta pela raridade (promessa manda; senão pela fama)
export function empCat(c: { fame?: number; promessa?: boolean }): EmpCat {
  if (c.promessa) return 'promessa'
  const f = c.fame ?? 1
  return f >= 5 ? 'lenda' : f === 4 ? 'craque' : f >= 2 ? 'bom' : 'prof'
}
// categoria desbloqueada? (gates ligados ao estádio/SAF — grandfather automático:
// quem já completou/comprou já entra destravado)
export function empCatUnlocked(cat: EmpCat, st: StadiumSave | undefined, hasFilial: boolean, bb = false): boolean {
  switch (cat) {
    case 'prof': return true
    case 'bom': return sectorsDone(st) >= 1
    case 'promessa': return sectorsDone(st) >= 3
    // ⚠️ NÃO usa stadiumComplete(): quando o 🏥 Dep. Médico entrou na lista de
    // melhorias, quem JÁ tinha o estádio 100% não pode PERDER a renda de Craque
    // até construir o médico (grandfather). O gate segue sendo o estádio "clássico".
    case 'craque': return sectorsDone(st) >= STADIUM_SECTORS.length && STADIUM_EXTRAS.every(e => extraNovaOnly(e.k) || hasExtra(st, e.k))
    // 🏀 basquete NÃO tem SAF: a LENDA destrava pela ARENA 100% completa (o teto do
    // basquete). Futebol segue exigindo a SAF (hasFilial), idêntico.
    case 'lenda': return bb ? stadiumComplete(st) : hasFilial
    default: return false
  }
}
// ─── 🕴️ AGÊNCIA 2.0 (carreira solo NOVA) — os 22 "na ativa" ─────────────────
// Valores por categoria decididos pelo Diego: lenda vale 5 AQUI (o empresário
// clássico dos saves antigos segue com 6) + carta FOLCLÓRICA ganha +1 por cima.
// Os desbloqueios são os MESMOS do empresário clássico (estádio/SAF).
export const AG_VALUES: Record<EmpCat, number> = { lenda: 6, craque: 4, promessa: 3, bom: 2, prof: 1 }
export const AG_FOLK_BONUS = 1
export function agenciaRenda(cards: { fame?: number; promessa?: boolean; folk?: boolean }[] | undefined, st: StadiumSave | undefined, hasFilial: boolean, bb = false): { total: number; by: Record<EmpCat, { count: number; unlocked: boolean; value: number; income: number }>; folkCount: number; folkIncome: number } {
  const by = {} as Record<EmpCat, { count: number; unlocked: boolean; value: number; income: number }>
  for (const k of EMP_ORDER) by[k] = { count: 0, unlocked: empCatUnlocked(k, st, hasFilial, bb), value: AG_VALUES[k], income: 0 }
  let folkCount = 0, folkIncome = 0
  for (const c of cards ?? []) {
    const k = empCat(c)
    by[k].count++
    // bônus folclórico só rende junto com a categoria destravada (anda colado nela)
    if (c.folk) { folkCount++; if (by[k].unlocked) folkIncome += AG_FOLK_BONUS }
  }
  let total = folkIncome
  for (const k of EMP_ORDER) { const b = by[k]; b.income = b.unlocked ? b.count * b.value : 0; total += b.income }
  return { total, by, folkCount, folkIncome }
}

// renda por temporada + detalhamento por categoria (só as desbloqueadas rendem)
export function empresarioIncome(cards: { fame?: number; promessa?: boolean }[] | undefined, st: StadiumSave | undefined, hasFilial: boolean, bb = false): { total: number; by: Record<EmpCat, { count: number; unlocked: boolean; value: number; income: number }> } {
  const by = {} as Record<EmpCat, { count: number; unlocked: boolean; value: number; income: number }>
  for (const k of EMP_ORDER) by[k] = { count: 0, unlocked: empCatUnlocked(k, st, hasFilial, bb), value: EMP_META[k].value, income: 0 }
  for (const c of cards ?? []) by[empCat(c)].count++
  let total = 0
  for (const k of EMP_ORDER) { const b = by[k]; b.income = b.unlocked ? b.count * b.value : 0; total += b.income }
  return { total, by }
}
