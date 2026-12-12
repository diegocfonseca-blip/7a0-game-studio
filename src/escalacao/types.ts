// ─── A ESCALAÇÃO — leilão cego por setor + temporada de 38 rodadas ───

export type Sector = 'GOL' | 'LAT' | 'ZAG' | 'MEI' | 'ATA'
export const SECTORS: Sector[] = ['GOL', 'LAT', 'ZAG', 'MEI', 'ATA']
export const SECTOR_LABEL: Record<Sector, string> = {
  GOL: 'Goleiros', LAT: 'Laterais', ZAG: 'Zagueiros', MEI: 'Meio-campo', ATA: 'Ataque',
}

// ─── 🤝 DUPLA: 2 pessoas dividindo o comando de UM time ───
// As 6 categorias que a dupla divide (3 pra cada). O MONTE é categoria própria,
// não gruda em posição nenhuma — quem pega as sobras é quem ficou com ele.
export type DuplaCat = Sector | 'MONTE'
export const DUPLA_CATS: DuplaCat[] = ['GOL', 'LAT', 'ZAG', 'MEI', 'ATA', 'MONTE']
export const DUPLA_CAT_LABEL: Record<DuplaCat, string> = {
  GOL: 'Goleiro', LAT: 'Lateral', ZAG: 'Zagueiro', MEI: 'Meia', ATA: 'Atacante', MONTE: 'Monte (sobras)',
}
export const DUPLA_CAT_ICON: Record<DuplaCat, string> = {
  GOL: '🧤', LAT: '🏃', ZAG: '🛡️', MEI: '🎩', ATA: '⚽', MONTE: '📦',
}
// Uma vaga de time comandada por 2 pessoas. Fica em `EscState.duplas[mgrId]`.
export interface DuplaSeat {
  ownerUid: string      // dono do assento (quem tem o player_index de verdade)
  ownerName: string
  partnerUid?: string   // vazio = ainda procurando parceiro (vaga 1/2)
  partnerName?: string
  seek?: 'aberta' | 'privada' // como a vaga aparece pra sala enquanto procura
  // categoria → user_id de quem MANDA nela. Vazio = ainda não dividiram.
  cats?: Partial<Record<DuplaCat, string>>
  // um dos dois SAIU de verdade da sala → quem ficou assume TUDO (sem trava).
  // Guarda o uid de quem ficou. Só trocar de tela/perder o foco NÃO seta isto.
  soloUid?: string
}

// ✋ Tocar numa categoria na tela de dividir. Mesma regra usada na SALA DE
// ESPERA (que grava direto no banco) e dentro do JOGO (reducer) — de novo uma
// função só, pra não existirem duas versões da regra que possam discordar.
// Devolve a divisão nova, ou `null` quando o toque não vale (categoria já é do
// parceiro, ou você já está com as suas 3).
export function duplaToggleCat(
  cats: Partial<Record<DuplaCat, string>> | undefined,
  cat: DuplaCat, uid: string, outroUid: string,
): Partial<Record<DuplaCat, string>> | null {
  const n = { ...(cats ?? {}) }
  const dono = n[cat]
  if (dono === uid) delete n[cat]        // soltei a minha (dá pra mudar de ideia)
  else if (dono) return null             // já é do parceiro: quem tocou primeiro levou
  else {
    if (DUPLA_CATS.filter(c => n[c] === uid).length >= 3) return null // teto de 3
    n[cat] = uid
  }
  // fechou as 3? as outras 3 caem AUTOMÁTICO pro parceiro (ninguém confirma nada)
  if (DUPLA_CATS.filter(c => n[c] === uid).length === 3) {
    for (const c of DUPLA_CATS) if (!n[c]) n[c] = outroUid
  }
  return n
}

// 🤝 PAR CRUZADO (19/10, sala WUQGBH): A parceiro de B E B parceiro de A (os dois pediram um ao outro e os dois aceitaram)
// fazia a partida nascer com DOIS times espelhados. Aqui vira UMA dupla só: quem tem a cadeira mais baixa (`player_index`)
// fica de DONO e o outro segue de parceiro. Determinístico: todo aparelho chega no MESMO resultado. Sem par cruzado,
// devolve a lista como veio.
export function desfazParCruzado<T extends { user_id: string; player_index: number; dupla_partner_of?: string | null }>(rows: readonly T[]): T[] {
  return rows.map(p => {
    const alvo = p.dupla_partner_of ? rows.find(d => d.user_id === p.dupla_partner_of) : undefined
    if (alvo && alvo.dupla_partner_of === p.user_id && (p.player_index < alvo.player_index || (p.player_index === alvo.player_index && p.user_id < alvo.user_id))) return { ...p, dupla_partner_of: null }
    return p
  })
}

// ⚖️ A REGRA ÚNICA da dupla — usada pela TELA (pra mostrar 🔒) e pelo HOST (pra
// recusar de verdade). Ter UMA função só é de propósito: se tela e host usassem
// regras separadas, elas poderiam discordar — e é exatamente aí que nascem os
// bugs de assento ("dei lance por outro"). Devolve `true` se PODE agir.
export function duplaPodeAgir(
  duplas: Record<number, DuplaSeat> | undefined,
  mgrId: number, cat: DuplaCat, uid?: string,
): boolean {
  const d = duplas?.[mgrId]
  if (!d || !d.partnerUid) return true // vaga normal (ou dupla ainda não formada): tudo como sempre
  if (d.soloUid) return d.soloUid === uid // o parceiro saiu de verdade: quem ficou manda em tudo
  const dono = d.cats?.[cat]
  if (!dono) return true // ainda não dividiram → não trava ninguém (nunca atrasa o jogo)
  return dono === uid
}

// fama é interna: guia a CPU e a curadoria do baralho. Nunca é exibida.
// nível exibido: 5=lenda · 4=craque · 3 e 2=bom jogador · 1=foi profissional (limitado)
// (o selo "folclórico" é à parte, no campo folk — não é nível)
export type Fame = 1 | 2 | 3 | 4 | 5

export interface Card {
  /** @deprecated Só leitura para limpar bancadas locais rejeitadas; nunca criado no jogo. */
  calibracaoCarreira?: import('./hierarquia-inicial-carreira').MarcaCalibracao
  /** Brasil Oficial: base contratual do atleta; taxa paga/buyPrice continua separada. */
  valorBaseCarreira?: number
  /** 🪜 06/12: sondado de time de fundo que virou lote — o clube de onde veio (decide quem pode dar lance pela série do clube). */
  origemClube?: string
  id: string
  name: string
  club: string
  year: number
  pos: Sector
  fame: Fame
  lo: number // faixa de nível — oculta até a Cerimônia da Revelação
  hi: number
  bio?: string // texto de referência (aparece na carta-lembrança do álbum)
  folk?: boolean // "folclórico": vibe irreverente/engraçada, independe do nível
  promessa?: boolean // 5º tier: foi só promessa aqui e virou estrela na Europa (nível abaixo de craque)
  fake?: boolean // jogador INCÓGNITO (nome gerado, não é do catálogo real) — usado só pra completar elenco quando o baralho real acaba; nunca entra no mercado de venda dos bots
  seller?: number // carreira online: id do técnico/bot que LISTOU esta carta pro mercado — quando ela é vendida (leilão ou monte), ele recebe a grana na caixa
  /** 📝 CONTRATO ENCERRADO: a carta chegou ao mercado porque o contrato VENCEU e o dono
   *  deixou ir. Faz duas coisas: (1) o ex-dono NÃO pode recomprá-la neste leilão nem
   *  pegá-la no monte (senão "deixar vencer" sairia mais barato que renovar) e (2) ele
   *  recebe no máximo o valor oficial quando ela é vendida. */
  semContrato?: boolean
  sondadoPor?: number // 🕵️ 27/11 carreira online: reserva de AMIGO sondada — id de quem sondou (preferência de igualar; o dono não dá lance; ninguém quis = volta pro dono)
  /** 💰 SÓ O TETO, sem a punição de não poder recuperar (19/09). Nasceu do caso do
   *  Garrincha (Rei da Bola FC) e do Maradona (Raiva Cajuri FC): quem LISTA um jogador
   *  está vendendo por vontade própria, e o Diego é categórico — *"ele listou o jogador,
   *  ele pode pegar o jogador dele de volta se ninguém pegar e for pro monte. É diferente
   *  do caso de sair por contrato"*. Antes a listagem carimbava `semContrato` quando o
   *  contrato acabava naquela virada, e o dono perdia a carta pra sempre. */
  tetoOficial?: boolean
  /** 🔁 VOLTA COMO SAIU (Diego 20/09): o valor que a carta tinha ANTES de cair no monte
   *  pela metade. Só existe enquanto ela está no monte. Se o PRÓPRIO dono a recupera,
   *  ela volta com este valor (e o contrato de quando saiu) — não pela metade, não com
   *  contrato novo de graça. Pra qualquer outro clube, vale a metade, como sempre. */
  paidAntes?: number
  /** 🧱 LEILÃO DE CLUBES: esta "carta" é um PACOTE — o setor de um clube (todos os
   *  goleiros do Palmeiras…). Quem ganha convoca os que vão jogar depois do pregão. */
  pacote?: { clube: string; cartas: Card[]; /** 🏳️ pacote de seleção (31/10) */ selecao?: boolean; /** 📅 década do pacote, ex. 1990 (31/10) */ decada?: number; /** 🏅 tema do Leilão de Conquistas (25/11) */ conquista?: string }
  /** 🎩 KINGS (12/11): esta carta é um PRESIDENTE (mora na vaga 'LAT' da Kings, que não tem lateral). Não entra em campo;
   *  bate o pênalti do presidente. A carta leva as cores do time no lugar da cor da categoria (`kings-presidentes.ts`). */
  presidente?: boolean
  cria?: boolean // 🌱 Cria da Base: tapa-buraco sem contrato, ruim de doer, invendável — some quando chega reforço // 📝 CONTRATOS (carreira): esta carta chegou ao leilão porque o CONTRATO ENCERROU (não foi venda planejada) — a grana do vendedor tem TETO no valor oficial do jogador (o que passar "fica com a família/empresário")
}

export type Acquisition = 'leilao' | 'repescagem' | 'monte' | 'bot'

// 🕴️ AGÊNCIA 2.0 (carreira solo nova): carta do ÁLBUM convocada pra "ativa".
// Guarda só o essencial pra identificar o auge (nome+clube+ano) e calcular a renda.
export interface AgCard { name: string; club: string; year: number; pos: string; fame: number; promessa?: boolean; folk?: boolean }
// um acontecimento que rendeu comissão (aparece na fatura da Cerimônia)
export interface AgEvento { emoji: string; texto: string; coins: number; nome?: string }

export interface WonCard extends Card {
  paid: number
  via: Acquisition
  /** 🃏 Bafo novo (21/11): o id desta carta na coleção da conta (`user_cards`) — é ele que troca de dono no fim */
  bafoId?: string
  // 📝❄️ EMPRÉSTIMO CONGELA O CONTRATO (Diego 13/09: *"quando o jogador é emprestado não
  // quero que conte o empréstimo — congela o tempo. Ele volta com o mesmo número que
  // tava quando emprestou"*). Gravado na ida pra SAF: quantas temporadas faltavam ALÉM
  // da corrente (contratoAte − seasonNo). Na volta vira contratoAte = temporada da
  // volta + isto, e some. Empréstimo antigo (sem o campo) cai na cura legada.
  contratoRestante?: number
  mldDesde?: number // 📋 Liga Draft (02/11): temporada em que a carta chegou NESTE time (sem o campo = veio no leilão da 1ª temporada). Sondar só depois de 3 temporadas no time.
  contratoAte?: number // 📝 CONTRATOS (carreira): temporada em que o contrato ENCERRA (vence no FIM dela). Sorteado 5-10 na chegada; renovação = 10 anos (valor cheio) ou 5 (metade). Ausente em carreira COM contratosOn = ganha na próxima cerimônia; carreira ANTIGA (sem contratosOn) NUNCA ganha — contratos são só de carreira criada depois de 02/08 (decisão de produto, ver diário)
  reforco?: boolean // carreira online: comprado no leilão de reservas/mercado (não é do elenco original) — usado pras frases de "como vão as contratações"
  emprestado?: 'saf' | 'dono' // 🏢 SAF: jogador de EMPRÉSTIMO (propriedade não mudou) — 'saf' = veio da SAF pro dono; 'dono' = veio do dono pra SAF. Nunca pode ser vendido/listado; volta sozinho na virada de temporada.
  byClub?: number // 🏛️ MULTICLUBES: qual dos SEUS clubes fez este empréstimo (id do manager). Só usado quando há 2º clube — pra devolver o empréstimo pro clube certo na virada. Ausente = carreira normal (1 clube).
  buyPrice?: number // 💰 quanto se PAGOU de fato ao comprar (imutável). Diferente de `paid`, que é o piso e pode subir com bônus de artilheiro. Usado no Extrato/Transferências pra mostrar o valor pago e a valorização sem distorção.
}

// 🧾 livro-caixa da carreira SOLO: cada entrada/saída de dinheiro vira um
// lançamento (só pra exibição — NUNCA volta a mexer no caixa de verdade).
export interface LedgerEntry {
  id: string
  season: number // temporada do lançamento
  kind: 'reward' | 'gate' | 'salary' | 'buy' | 'sell' | 'sponsor' | 'saf' | 'stadium' | 'safbuy' | 'safsell' | 'opening' | 'empresario' | 'banco' | 'bico' | 'socio' | 'presidency' | 'clube2buy' | 'clube2sell' | 'clube2interno' // bens da presidência separados de transferências de jogadores
  label: string
  amount: number // sinal: + entrada, − saída
  player?: string // compra/venda: nome do jogador
  pos?: Sector // compra/venda: posição
  buyPrice?: number // venda: quanto tinha sido pago (pra calcular o lucro)
}

// 💼 carta na "agência" do Empresário (por carreira): as cartas ganhas no pacote
// de campeão desta carreira. Guarda só o essencial pra mostrar e ranquear a renda.
export interface EmpCard {
  name: string
  club: string
  year: number
  pos: Sector
  fame: number
  folk?: boolean
  promessa?: boolean
  season?: number // 💼 temporada em que a carta foi ganha — só começa a render na temporada SEGUINTE (não na que ela foi tirada no fim)
}

// 🎭 EVENTOS DE JOGADOR (carreira SOLO): o "causo" da temporada — noitada,
// expulsão ou lesão de um jogador do SEU time titular. O banner trava o avanço
// da rodada até o técnico decidir (regras completas no comentário do EscState).
export type EventoTipo = 'noitada' | 'expulsao' | 'lesao'
export interface EventoAtivo {
  /** New events are settled in Squad before selecting a match presentation. */
  momento?: 'preparacao' | 'partida'
  club?:string
  year?:number
  season: number   // temporada do evento (marca o "1 por temporada")
  round: number    // rodada (0-based) em que apareceu — o jogo que AINDA vai rolar
  mgrId: number    // clube do evento (o ativo na hora — multiclube não mistura)
  tipo: EventoTipo
  cardId: string
  nome: string
  pos: Sector
  rodadas: number  // jogos fora (noitada 1 · expulsão 1-3 · lesão 1-5)
  historia: string // o texto do banner (sorteado uma vez, não muda no reload)
  /** 🏐 17/11: a noitada foi pro futevôlei no clube do bairro (só história e cena; o efeito é o da noitada) */
  variante?: 'futevolei'
  // pendente = banner na tela (trava o avanço) · banco = trocou (volta na rodada `volta`)
  // campo = "escalar assim mesmo" (queda pequena SÓ naquele jogo) · manchete = sem reserva, só zoeira
  status: 'pendente' | 'banco' | 'campo' | 'manchete'
  volta?: number   // rodada em que o titular VOLTA (round + rodadas) — só status 'banco'
  desgaste?: boolean // 😓 LESÃO POR DESGASTE (12/09): veio do gás (🥵/🚑), não do causo da temporada — pode haver mais de uma por temporada; não entra no eventoHist
  subId?: string   // quem assumiu a vaga
  subNome?: string
  // 🌱 SEM RESERVA na posição (Diego 13/08): em vez de virar manchete sem efeito,
  // o banner mostra 3 nomes de Cria da Base pra ESCOLHER (ninguém sobe sozinho
  // sem o técnico decidir). Presente só quando `status: 'pendente'` e não há
  // reserva de verdade — nesse caso a tela troca a lista de reservas por estes.
  criaOptions?: string[]
}
export interface EventoManchete { season: number; round: number; emoji: string; titulo: string; sub: string }

// 4-3-3 e 4-4-2 são as formações INICIAIS (base do leilão). As demais são trocas
// TÁTICAS que o técnico faz na carreira quando tem elenco pra preencher (nunca
// no início). GOL é sempre 1 e LAT sempre 2 — o que varia é ZAG/MEI/ATA.
// 4-2-4 e 5-4-1 entraram em 26/08 (martelo do Diego nas 15 formações), medidas
// no motor real (25 temporadas × 4 perfis de elenco): nenhuma passa de 48% de
// título nem no cenário mais favorável — mesma faixa das 5 antigas.
// 🛡️ 13/11 (Diego: *"a formação 3-4-3 não deveria ter lateral… são 3 zagueiros, 4 meias e 3 atacantes"*, opção 1): o 3-4-3 que se
// ESCOLHE daqui pra frente é o `'3-4-3z'` (3 ZAG · 4 MEI · 3 ATA, sem lateral). A chave `'3-4-3'` continua existindo e valendo
// do jeito antigo (2 laterais + 1 zagueiro) só pra quem JÁ estava nela — ninguém fica com o time quebrado. Na tela os dois se
// chamam "3-4-3" (`rotuloFormacao`).
// 🛡️ 23/11 (Diego: *"poderia ter 352 c 5 meias q hj só tem c dois laterais"*): mesmo caminho do 3-4-3 — o 3-5-2 de verdade é a
// chave `'3-5-2z'` (3 ZAG · 5 MEI · 2 ATA, sem lateral). O 3-5-2 ANTIGO (5-3-2 com os laterais de alas, `formationView '3-5-2'`)
// continua valendo pra quem já estava nele; na tela os dois se chamam "3-5-2".
export type FormationKey = '4-3-3' | '4-4-2' | '4-5-1' | '3-4-3' | '3-4-3z' | '3-5-2z' | '5-3-2' | '4-2-4' | '5-4-1' | 'kings' | 'pokemon' | FormacaoFutsal
// ⚽🟦 FUTSAL (06/12, mockup `scripts/mockups/futsal/futsal.png`, Diego: *"ok, pode fazer"*): 5 por time (goleiro + 4). O baralho do
// futsal junta zagueiros+laterais na DEFESA (vaga 'ZAG') e meias+atacantes no ATAQUE (vaga 'ATA'); o leilão tem 3 levas. Todas
// as formações têm a MESMA conta de vagas (1 · 2 · 2) — o que muda é o DESENHO na quadra (quem fica onde). Só nasce no START com futsal.
export type FormacaoFutsal = 'fs-2-2' | 'fs-1-2-1' | 'fs-3-1' | 'fs-1-3' | 'fs-2-1-1' | 'fs-1-1-2'
export const FORMACOES_FUTSAL: readonly FormacaoFutsal[] = ['fs-2-2', 'fs-1-2-1', 'fs-3-1', 'fs-1-3', 'fs-2-1-1', 'fs-1-1-2']
export const FUTSAL_INICIAL: FormacaoFutsal = 'fs-2-2'
export const ehFutsal = (f: FormationKey | string | undefined | null): f is FormacaoFutsal => typeof f === 'string' && f.startsWith('fs-')
/** 👑 11/11 (Diego: *"formação coloca 2 2 2"*): o NOME que aparece na tela. A chave 'kings' continua no save/motor; a pessoa lê 2-2-2. */
export const rotuloFormacao = (f: FormationKey | string | undefined): string => f === 'kings' ? '2-2-2' : ehFutsal(f) ? f.slice(3) : f === '3-4-3z' ? '3-4-3' : f === '3-5-2z' ? '3-5-2' : (f ?? '')

export const FORMATIONS: Record<FormationKey, Record<Sector, number>> = {
  '4-3-3': { GOL: 1, LAT: 2, ZAG: 2, MEI: 3, ATA: 3 },
  '4-4-2': { GOL: 1, LAT: 2, ZAG: 2, MEI: 4, ATA: 2 },
  '4-5-1': { GOL: 1, LAT: 2, ZAG: 2, MEI: 5, ATA: 1 },
  '3-4-3': { GOL: 1, LAT: 2, ZAG: 1, MEI: 4, ATA: 3 }, // 🗡️ o 3-4-3 ANTIGO (2 lat + 1 zag): só quem já estava nele (13/11)
  '3-4-3z': { GOL: 1, LAT: 0, ZAG: 3, MEI: 4, ATA: 3 }, // 🛡️ o 3-4-3 de verdade (13/11): 3 zagueiros, 4 meias, 3 atacantes
  '3-5-2z': { GOL: 1, LAT: 0, ZAG: 3, MEI: 5, ATA: 2 }, // 🛡️ o 3-5-2 de verdade (23/11): 3 zagueiros, 5 meias, 2 atacantes
  '5-3-2': { GOL: 1, LAT: 2, ZAG: 3, MEI: 3, ATA: 2 }, // 🧱 muralha: 5 na defesa (2 lat + 3 zag), retranca
  '4-2-4': { GOL: 1, LAT: 2, ZAG: 2, MEI: 2, ATA: 4 }, // 🔥 tudo no ataque: 4 atacantes DE VERDADE (exigência do Diego: "424 não pode ser 433")
  '5-4-1': { GOL: 1, LAT: 2, ZAG: 3, MEI: 4, ATA: 1 }, // 🚌 ônibus: 5 atrás + 4 meias segurando, 1 lá na frente
  // 👑 KINGS LEAGUE (15/10, só a conta do Diego): futebol 7 = goleiro + 6. Só nasce no START com `kings` — nenhuma
  // tela de escolha de formação oferece esta (o leilão de sempre monta 7 vagas por time).
  kings: { GOL: 1, LAT: 1, ZAG: 2, MEI: 2, ATA: 2 }, // 🎩 12/11: a vaga 'LAT' da Kings é o PRESIDENTE (não entra em campo)
  // ⚡ MODO POKÉMON (25/10, só a conta do Diego, em teste): 6 pokémon nos 5 setores do motor, que viram LOTES (pokemon-modo.ts)
  pokemon: { GOL: 1, LAT: 1, ZAG: 1, MEI: 1, ATA: 2 },
  // ⚽🟦 FUTSAL: goleiro + 2 da Defesa + 2 do Ataque, em toda formação (o desenho é que muda)
  'fs-2-2': { GOL: 1, LAT: 0, ZAG: 2, MEI: 0, ATA: 2 }, 'fs-1-2-1': { GOL: 1, LAT: 0, ZAG: 2, MEI: 0, ATA: 2 }, 'fs-3-1': { GOL: 1, LAT: 0, ZAG: 2, MEI: 0, ATA: 2 },
  'fs-1-3': { GOL: 1, LAT: 0, ZAG: 2, MEI: 0, ATA: 2 }, 'fs-2-1-1': { GOL: 1, LAT: 0, ZAG: 2, MEI: 0, ATA: 2 }, 'fs-1-1-2': { GOL: 1, LAT: 0, ZAG: 2, MEI: 0, ATA: 2 },
}

/** ⚽ 04/11 (Diego): as formações "de verdade" que a carreira oferece — as mesmas abrem na convocação do Leilão de Clubes
 *  e das Copas de seleções (acende só a que o elenco fecha). Kings e Pokémon nunca entram aqui. */
export const FORMACOES_JOGO: readonly FormationKey[] = ['4-3-3', '4-4-2', '4-5-1', '3-4-3z', '3-5-2z', '5-3-2', '4-2-4', '5-4-1']

export type Tactic = 'retranca' | 'equilibrio' | 'ataque'

export interface Manager {
  id: number
  name: string
  teamName: string
  isHuman: boolean
  // participa do leilão (humanos sempre; CPUs rivais no modo solo). Bots de
  // preenchimento (online, quando a sala é menor que 20) já entram com
  // elenco pronto e NUNCA dão lance — mantém o leilão do tamanho exato da
  // demanda real dos humanos, sem diluir com gente que nem está disputando.
  auctionRival: boolean
  // carreira: rival de OUTRA divisão que entra só pra dar lance no leilão (mantém
  // vida própria na pirâmide). Bidder no pregão, mas NÃO entra na sua liga.
  auctionOnly?: boolean
  formation: FormationKey
  // 🎭 rótulo VISÍVEL da formação quando difere da conta do motor (as "15
  // formações", só carreira e por enquanto só conta liberada): ex '4-2-3-1'
  // roda por dentro como uma das FormationKey. O mapa rótulo→conta vive em
  // formacoes.ts e é segredo de produção — nunca aparece em texto de UI.
  // Ausente = a formação é a do motor mesmo (todo save antigo).
  formationView?: string
  // 🎽 carreira: destrava a troca de formação (4-3-3↔4-4-2) na aba Elenco.
  // Vira true na PRIMEIRA vez que o elenco chega a 22 jogadores reais e FICA true
  // pra sempre (não tranca mais se depois cair de 22). A trava por-posição segue
  // valendo em cada troca, então nunca entra perna-de-pau.
  formUnlocked?: boolean
  money: number
  squad: WonCard[]
  // carreira online: BOT FIADOR do leilão — rival de CPU que só entra pra dar lance
  // quando uma posição fica sem disputa (0 ou 1 humano ofertando), pra não deixar
  // ninguém pegar de graça / campar o monte. É time real (caixa própria, joga a
  // liga, sobe/desce de divisão). Quantidade = floor(humanos/2).
  backstop?: boolean
  // carreira online, leilão de RESERVAS: elenco fundo — o time passa a mirar 22
  // (XI + banco = 2× a formação por posição). Fora do leilão de reservas fica
  // undefined, então o leilão normal (T1/solo/dinastia/rápido) segue mirando 11.
  deepSquad?: boolean
  /** 🔨 Brasil Oficial (18/11): leilão de ABERTURA — quantas cartas o clube tinha em cada posição quando ele abriu. Enquanto existe,
   *  o alvo do pregão é isso + 1 (uma vaga por posição, igual pra todos). Some no fim da cerimônia. */
  aberturaBase?: Partial<Record<Sector, number>>
  // 🔁 carreira (14/10): jogadores que perderam a vaga pra um reforço do bot e vão ser LISTADOS no próximo leilão
  // (o bot recebe o dinheiro da venda, igual quem lista). Só bot rival; humano nunca.
  aVender?: string[]
  /** 🧱 no leilão de clubes, durante o pregão o técnico precisa de 1 PACOTE por setor */
  modoClubes?: boolean
  // 🏀 carreira do basquete: alvo de vagas POR POSIÇÃO deste técnico (1 quinteto →
  // 2 rotação → 3 elenco cheio). Cresce a cada temporada só p/ você (+ rivais);
  // bots ficam sem = quinteto. undefined fora do basquete.
  nbaSlots?: number
  // carreira OFFLINE (pirâmide solo): rival ESCOLHIDO pelo jogador (nome próprio).
  // É CPU (usa clubCash), mas aparece COLORIDO e marcado como rival no display,
  // igual à carreira antiga. Não afeta economia — só o visual.
  rival?: boolean
  // pirâmide, mercado dos 80: time de FUNDO (dos 80) materializado como participante
  // TEMPORÁRIO só neste leilão, porque um jogador dele foi sorteado pro mercado. Ele
  // briga na posição da perda (leilão + monte, com preferência no próprio) e no fim
  // a ficha dele (cpuSquads) é atualizada e ele SAI da lista. Fica sempre em 11.
  marketCpu?: boolean
  marketTeam?: string // nome do time de fundo que este participante temporário representa (chave da ficha/clubCash)
  // 🏛️ MULTICLUBES: `mine` = 2º clube do PRÓPRIO jogador (assento independente, id
  // próprio → caixa/títulos/estádio separados). `dormindo` = não está no comando
  // agora (fica congelado, "mesmo time", não vai ao leilão, não dá lance). Só solo.
  mine?: boolean
  dormindo?: boolean
  // arquétipo da CPU
  aggression: number // 0..1 — quanto gasta cedo
  starHunger: number // 0..1 — quanto concentra em figurões
}

export interface Bid {
  mgr: number
  amount: number
  /** 🔁 lance de REFORÇO de bot com elenco cheio (14/10): vale mesmo sem vaga aberta; quem perde a vaga vai a leilão depois */
  reforco?: boolean
}

// resultado da disputa de uma carta, pronto pra revelação dramática
export interface ResolvedCard {
  card: Card
  bids: Bid[] // ordenado desc
  winner: number | null // manager id ou null (sem lance → Monte)
  paid: number
  voided: number[] // managers cujo lance foi anulado (setor já cheio)
}

export type AuctionPhase = 'envelope' | 'reveal' | 'resq_envelope' | 'resq_reveal' | 'tiebreak' | 'holandes' | 'pregao'

// ─── 🔻 LEILÃO HOLANDÊS (modo à parte, aprovado pelo Diego 20/09) ───────────
// O leilão de sempre é CEGO: todo mundo escreve escondido e o maior lance leva.
// O holandês é o contrário — o preço COMEÇA LÁ EM CIMA (100, que é o que todo
// mundo tem no bolso) e vai CAINDO na frente de todos. Quem apertar primeiro
// leva pelo preço que estiver na tela. Ninguém apertou até o preço chegar a 0?
// O jogador vai pras SOBRAS, igual acontece hoje.
//
// ⚠️ O QUE ELE **NÃO** MUDA (de propósito): o holandês só troca o jeito de
// COLETAR o lance. Quem paga, quem entra no elenco, o livro de preços, a
// comissão do agente, a revelação, a repescagem e o monte continuam sendo o
// MESMO código do leilão de hoje (`sealAndResolve` → `resolve`). Por isso ele
// não tem como estragar o pregão que já está no ar.
// 📋 A LEVA INTEIRA NA TELA, UM PREÇO SÓ (decisão do Diego, 20/09). Ele
// perguntou: *"achei q fosse tipo aparecer todos listados igual já é no nosso
// leilão e a barra de 100 moedas caindo c/ botão ali da pessoa pegar"*. É melhor
// mesmo, por três motivos medidos:
//  1. ⏱️ o tempo da leva fica IGUAL ao de hoje (uma descida de ~45s pra leva
//     inteira, em vez de uma descida por carta);
//  2. 📶 cada degrau passa a durar ~2 SEGUNDOS em vez de 0,2 — que é o que tira
//     a vantagem de quem tem internet melhor (o medo dele: *"tô preocupado c/
//     delay"*);
//  3. 🎯 e a carta boa passa a valer preço de carta boa: com 12 cartas
//     disputando a MESMA descida, quem quer o craque tem que apertar cedo.
//
// ✋ E O DELAY: apertar não arremata NA HORA — vira um PEDIDO. O degrau fecha,
// e aí o host resolve todos os pedidos daquele preço de uma vez. Gente passa na
// frente de robô; gente contra gente no mesmo preço vai pra ROLETA. Assim
// ninguém é roubado por meio segundo de internet.
/** 🔨 PREGÃO ABERTO (16/10): o leilão aberto clássico — UMA carta por vez, lance à vista, martelo em 6s */
export type PregaoAbertoState = {
  /** todas as cartas do baralho, EMBARALHADAS entre as posições (ninguém sabe a próxima) */
  fila: Card[]
  /** índice da carta na mesa (fila[idx]); -1 = ainda não abriu */
  idx: number
  /** lance atual (0 = ninguém deu lance ainda) e quem está na frente */
  preco: number
  lider: number | null
  /** os lances desta carta, em ordem */
  lances: { mgr: number; valor: number }[]
  /** quando o martelo bate se ninguém cobrir (ms) */
  deadline: number | null
  /** 🃏 carta coberta (16/10): até quando a carta que acabou de sair fica VIRADA na mesa antes da próxima abrir (ms) */
  viraAte?: number
  /** teto de cada robô pra carta da mesa (o MESMO `cpuEnvelope` do envelope decide) */
  tetos: Record<number, number>
  /** 🎲 contador de tiques da carta: o dado do pregão precisa ANDAR a cada tique (o `rngOf` é fixo por estado) */
  tiques: number
  /** o que já saiu, pra tela contar a história (mgr null = ninguém quis) */
  vendidos: { cardId: string; nome: string; pos: Sector; mgr: number | null; time: string | null; preco: number; segundo: number }[]
  /** ninguém quis → vai pro Monte no fim */
  sobras: Card[]
  /** 🃏 qual carta está VIRANDO na mesa 1 agora (a que acabou de sair dela) */
  viraId?: string
  /** 🔨🔨 DUAS MESAS (17/10, Diego: "a partir de 11 pessoas será duplo, até 10 mantém individual"): a 2ª carta na mesa, sempre de
   *  posição DIFERENTE da 1ª, com lance e relógio próprios. A mesa 1 continua morando nos campos de cima + `currentCards[0]`. */
  duplo?: boolean
  m2?: PaMesa
  /** 🌴 VICE CITY (19/11): as cartas de golpe, as estrelas e os efeitos correndo (só existe na sala Vice City) */
  vice?: ViceState
}
/** 🌴 o estado das cartas de golpe — mora DENTRO do pregão (some com ele no fim). Chave = id do técnico. */
export type ViceState = {
  /** as cartas na mão de cada técnico de gente (ids de `GOLPES`, vice-city.ts) */
  mao: Record<number, string[]>
  /** quantas cartas cada um já recebeu (3, todas no sorteio do começo; salas antigas: 2) */
  recebidas: Record<number, number>
  /** 🎰 até quando a janela do sorteio das cartas fica na tela (hora do dono) */
  sorteioAte?: number
  /** ⭐ estrelas escondidas: quem LEVA golpe ganha 1 */
  estrelas: Record<number, number>
  /** 🚨 quem já tomou BUSTED (só 1 por sala) */
  busted?: number
  /** 🚨 19/11: a pena (5 melhores → 5 Profissionais) já caiu no fim do pregão */
  bustedFeito?: boolean
  /** o último jogador que cada um levou no martelo (alvo do 🚗 Roubo de carro) */
  ultimo: Record<number, string>
  /** efeitos correndo: até quando (ms, hora do dono) ou "vale na próxima carta" (true) */
  blitzAte: Record<number, number>
  tiroteioAte: Record<number, number>
  tanqueAte: Record<number, number>
  /** 🚧 barreira: o índice da fila da carta em que ele não pode dar lance */
  barreiraIdx: Record<number, number>
  cadeia: Record<number, boolean>
  multa: Record<number, boolean>
  /** 💸 lavagem: alvo → quem recebe a metade */
  lavagem: Record<number, number>
  propina: Record<number, boolean>
  colete: Record<number, boolean>
  fuga: Record<number, boolean>
  /** 🆕 21/11 (opcionais: sala que já estava jogando não tem) — 🛞 pneu furado até quando · 🐊 jacaré: vítima → quem armou ·
   *  💼 missão: técnico → índice da carta da mesa que vale o bônus */
  pneuAte?: Record<number, number>
  /** 🆕 03/12: 🏚️ esconderijo — até quando ninguém mira nele · ❤️ parceria (Lucia, meu amor) — os dois amarrados (ida e volta) */
  esconderijoAte?: Record<number, number>
  /** 🚨 03/12: chegou em 5 estrelas → a polícia está chegando: até quando ele pode fugir (Funilaria/Mergulho) antes do BUSTED */
  cercado?: Record<number, number>
  parceria?: Record<number, number>
  jacare?: Record<number, number>
  missao?: Record<number, number>
  /** 📡🎯 o segredo que só quem usou vê: X9 (nomes das próximas cartas) e Sniper (o ranking naquele momento) */
  segredo: Record<number, { tipo: 'x9' | 'sniper'; linhas: string[]; ate: number }>
  /** 📣 o que aconteceu, pra sala inteira (mais novo em cima) */
  feed: { id: number; pt: string; en: string; t: number; busted?: boolean; /** 🆕 21/11: a cena especial na tela de todos */ cena?: 'aviao' | 'paraquedas' | 'jacare'
    /** 🎬 03/12: quem fez o quê em quem (a cena entre os escudos). Opcional: aparelho velho ignora */
    g?: string; de?: number; para?: number; volta?: 'colete' | 'fuga' }[]
  /** contador pra id do feed e pro dado andar */
  n: number
}
/** 🔨🔨 a 2ª mesa do pregão aberto: os MESMOS campos da 1ª, mais a carta dela */
export type PaMesa = {
  card: Card | null
  preco: number
  lider: number | null
  lances: { mgr: number; valor: number }[]
  deadline: number | null
  viraAte?: number
  viraId?: string
  tetos: Record<number, number>
}
export type HolandesState = {
  /** preço na tela agora — UM só pra leva inteira (vai caindo pela escada) */
  preco: number
  /** em que degrau da escada de preços a gente está */
  passo: number
  /**
   * teto de cada técnico de CPU por carta (`cardId` → `mgrId` → moedas).
   * Calculado UMA VEZ ao abrir a leva, com o MESMO `cpuEnvelope` do leilão
   * cego — então o bot gasta exatamente o mesmo dinheiro que gastaria hoje,
   * só que apertando o botão quando o preço chega no valor dele.
   */
  tetos: Record<string, Record<number, number>>
  /** quem já arrematou nesta leva (vira o bidMap na hora de resolver) */
  levados: { cardId: string; mgr: number; preco: number }[]
  /**
   * ✋ PEDIDOS DO DEGRAU DA VEZ — quem apertou neste preço e ainda não foi
   * resolvido. Zera a cada degrau. É esta lista que mata o problema do delay:
   * o host não decide por ordem de chegada (quem tem internet melhor), decide
   * quando o degrau FECHA, com todo mundo dentro.
   */
  pedidos: { cardId: string; mgr: number; humano: boolean }[]
  /**
   * 🛟 a "virada do resgate" já aconteceu nesta leva (o preço cruzou a faixa
   * baixa e os robôs com buraco reavaliaram o que ainda está na mesa).
   * É o que substitui a REPESCAGEM dentro da própria descida — ver `store.tsx`.
   */
  resgateFeito?: boolean
  /** esta descida é a REPESCAGEM do setor (as sobras voltando pra mesa) */
  resgate?: boolean
  /**
   * o que aconteceu no degrau que acabou de fechar (faixa da tela).
   * `perdedores` = quem pediu esta carta e NÃO levou. É por causa desta lista
   * que quem perdeu a corrida vê o motivo na tela, em vez da carta simplesmente
   * sumir ("toda trava explica o porquê" — regra do Diego).
   */
  ultimo?: { nome: string; time: string; preco: number; roleta?: boolean; perdedores?: number[] } | null
}

// desempate: quando ≥2 técnicos empatam no MAIOR lance de uma carta, eles
// re-lançam às cegas só nela (quem paga mais leva). Empatou de novo → roleta
// (sorteio) entre quem ficou no topo. Os demais só assistem.
export interface TieBreak {
  cardId: string
  card: Card
  amount: number // valor empatado — piso do re-lance
  managers: number[] // ids empatados no topo (elegíveis)
  submitted: number[] // quem já re-lançou nesta disputa
  winner: number | null // decidido
  paid: number
  viaRoulette: boolean // true = empatou de novo e caiu na roleta
  via: Acquisition // 'leilao' | 'repescagem' (pra registrar na carta ganha)
  bids?: Record<number, number> // quanto cada empatado cobriu no re-lance (pra revelação)
}

export interface LeagueTeam {
  id: number // 0..19 — managers usam o mesmo id; clubes clássicos vêm depois
  name: string
  isManager: boolean
  // clubes clássicos têm força fixa por setor; managers calculam por partida
  baseAtk: number
  baseDef: number
  pts: number; w: number; d: number; l: number; gf: number; ga: number
}

export interface MatchHighlight {
  min: number
  text: string
  teamId: number // de quem foi o gol — usado pro placar ao vivo no ticker de minutos
  // 🚨 O QUE É ESTE LANCE. Nasceu do bug do placar inflado (Diego 25/08: *"o placar
  // q tava estranho mas os gols contava certo"*): a lista de lances passou a ter
  // também a ASSISTÊNCIA, e o card do jogo contava CADA lance como um gol — como
  // ~75% dos gols têm passe, um 5x0 de verdade aparecia como 9x0 na tela.
  // Agora quem monta o placar só soma `kind !== 'assist'`. Campo opcional de
  // propósito: no online o convidado pode receber estado de um host em versão
  // antiga (sem o campo), e lá o filtro cai no texto.
  kind?: 'gol' | 'assist'
}

/** 👑 KINGS LEAGUE (15/10): a carta secreta é SORTEADA (ninguém escolhe) — o coringa vira outra na hora */
export type CartaKingsTipo = 'penalti' | 'shootout' | 'suspensao' | 'gol_dobro' | 'estrela' | 'penalti_inverso' | 'coringa'
/** 🎩🃏 uma cobrança 1×1 da partida (presidente ou carta): quem bate, quem defende, os cantos e se entrou */
export interface DueloKingsInfo {
  key: string
  tipo: 'presidente' | 'penalti' | 'shootout' | 'penalti_inverso'
  /** minuto na escala do placar (0–93) */
  min: number
  batedor: number; goleiro: number
  /** cantos 0..5 (↖ ↑ ↗ ↙ ↓ ↘) */
  chute: number; pulo: number
  gol: boolean
  /** quem ganhou o gol (no pênalti inverso, o gol é de quem DEFENDEU) — `null` = não saiu gol */
  golPara: number | null
}
export interface CartaKingsInfo { teamId: number; min: number; sorteada: CartaKingsTipo; vale: Exclude<CartaKingsTipo, 'coringa'>; estrela?: string
  /** 🟥 suspensão: o jogador do RIVAL que sai 4 min (sorteado) */
  suspenso?: string }
/** 👑 KINGS LEAGUE (15/10): o que a regra da Kings fez nesta partida (só existe na liga da Kings). Os minutos dos
 *  lances seguem na escala de sempre do placar (0–93); a tela traduz pros 40 da Kings (`kings-liga.ts`). */
export interface KingsInfo {
  /** 🎲 o dado do 18': 1 = 👑 cara do rei (1×1 com goleiro) · 2 = 2×2 · 3 = 3×3 */
  dado: 1 | 2 | 3
  /** ⚽ quem ficou com a bola quando ela caiu da gaiola */
  posse?: number
  /** (regra até 10/11) a bola do 38': dourada/vermelha — jogos novos usam `mb` */
  bola?: 'dourada' | 'vermelha'
  /** ⏱️ MATCH BALL (regra de 10/11): no 36' o relógio para. `empate` = foi direto pro shootout; senão `alvo` = quantos gols
   *  vence (o líder + 1). `fim` = minuto do placar (0–93) em que o jogo acabou. */
  mb?: { empate: boolean; alvo?: number; fim: number }
  /** decidido no gol de ouro (bola dourada) */
  ouro: boolean
  /** 🎩 o pênalti do presidente de cada time */
  pres: { teamId: number; min: number; gol: boolean }[]
  /** 🃏 a carta sorteada de cada time */
  cartas?: CartaKingsInfo[]
  /** 🥅 as cobranças 1×1 (presidente e cartas de pênalti/shootout/inverso) */
  duelos?: DueloKingsInfo[]
  /** 🟨🟥 cartões: na Kings ninguém é expulso de vez — amarelo = 2 min fora, vermelho = 5 min fora (o time joga com um a menos) */
  cartoes?: CartaoKingsInfo[]
  /** empate no apito = SHOOTOUT (casa, fora) — quem ganha leva 2 pontos, quem perde 1 */
  pens?: [number, number]
  pensSeq?: string
}
/** 👑 a partida "crua" (antes da regra da Kings) guardada nos jogos de GENTE: quando a pessoa escolhe o canto, a
 *  partida é refeita a partir daqui (mesma semente) com a escolha dela. */
/** 🟨🟥 um cartão da Kings: `min` no relógio do placar (0–93), `ate` = minuto da KINGS (0–40) em que o jogador volta */
export interface CartaoKingsInfo { teamId: number; nome: string; cor: 'amarelo' | 'vermelho'; min: number; ate: number }
export interface KingsBase {
  highlights: MatchHighlight[]
  /** 🟨🟥 os cartões do jogo (saem junto com os gols, no `simulaGolsKings`) */
  cartoes?: CartaoKingsInfo[]
  tmpS: ScorerRow[]; tmpA: AssistRow[]
  seed: number
  rodada: number
  /** escolha de quem é gente em cada cobrança (chave do duelo → canto) */
  decisoes: Record<string, number>
  /** artilharia/garçons que ESTE jogo pôs nas listas (pra tirar antes de refazer) */
  art: { s: ScorerRow[]; a: AssistRow[] }
}

export interface MatchResult {
  footballLive?:import('./football-live-tactics').FootballLive
  kings?: KingsInfo
  kingsBase?: KingsBase
  presentationGoals?: MatchHighlight[] // prévia: eventos reais, sem alterar highlights públicos
  homeId: number
  awayId: number
  hg: number
  ag: number
  highlights: MatchHighlight[] // só preenchido no jogo do humano
  /** 📺🏀 basquete: pontos de cada jogador NESTE jogo, por id do time (só jogo com gente) — a Quadra 2D distribui as cestas por eles */
  bbPts?: Record<number, { n: string; p: number; a?: number; r?: number }[]>
}

// 🏆 COPA DOS 8 — modo rápido (online e offline). Top-8 da liga, seedado
// 1×8 · 2×7 · 3×6 · 4×5 (ida e volta); semis e final seguem do cruzamento
// clássico do chaveamento; final é jogo único. Mesmo motor de partida do
// campeonato (simMatch), só que fora do calendário de pontos corridos.
export interface QuickCopaTie {
  lastFootballLive?:import('./football-live-tactics').FootballLive
  lastPresentationGoals?: MatchHighlight[]
  aId: number; bId: number; aName: string; bName: string
  legs: [number, number][] // placares [gols de A, gols de B] de cada perna já jogada
  pens?: [number, number]  // ⚽ disputa de pênaltis · 🏀 pontos da PRORROGAÇÃO, se empatou no agregado
  pensSeq?: string         // 🎬 as cobranças de verdade ('1' gol / '0' erro, A,B,A,B…) — a tela mostra isto (12/10)
  ot?: boolean             // 🏀 o desempate foi PRORROGAÇÃO (basquete), não pênaltis (14/09)
  winner: number | null    // id de quem passou (null = ainda rolando)
  lastHighlights?: MatchHighlight[] // gols do ÚLTIMO leg jogado — pro placar ao vivo
  /** 📺🏀 pontos de cada jogador no ÚLTIMO jogo da série (por id do time) — a Quadra 2D */
  lastBbPts?: Record<number, { n: string; p: number; a?: number; r?: number }[]>
  /** 👑 Kings: o que a regra da Kings fez no último jogo (banners do relógio) */
  lastKings?: KingsInfo
  /** 👑 Kings: o último jogo inteiro, se tem gente nele (pra refazer quando a pessoa escolhe o canto) */
  kingsJogo?: MatchResult
}
// 🌎 'oitavas' existe SÓ pra Libertadores, que começa o mata-mata com 16 clubes
// (a Copa dos 8 continua começando nas quartas — nada muda pra ela).
// ⭐ 'repescao' existe SÓ pra Champions (25/09): o repescão (9º–24º, ida e volta) roda no
// MESMO motor do mata-mata — relógio, pênaltis e cobrança manual iguais aos da Copa.
// ⚡ 'r32' existe SÓ pro Mata-mata Relâmpago com chave de 32 (28/10): a "Rodada de 32", antes das oitavas.
// 🏀 'playin' existe SÓ na sala NBA do basquete (18/11): o Play-In antes dos playoffs (jogo único, 2 rodadas).
export type CopaFase = 'playin' | 'repescao' | 'r32' | 'oitavas' | 'quartas' | 'semis' | 'final' | 'done'
export interface QuickCopaState {
  phase: CopaFase
  ties: QuickCopaTie[]  // confrontos da fase ATUAL
  legIdx: number         // ⚽ perna sendo jogada (0 ida · 1 volta; final usa só a 0) · 🏀 jogo da série (0 = jogo 1)
  /** 🏀 18/11 (Diego: *"playoffs é sempre melhor de 7"*): quantos jogos a série pode ter. Sem o campo = 3 (série antiga, salva antes). */
  bo?: 3 | 7
  /** 🏀 Play-In da sala NBA: cada grupo (conferência, ou 'U' na sala de 10) com os classificados DIRETOS e os 4 do Play-In na ordem
   *  da tabela. Rodada 1 = 7º×8º e 9º×10º; rodada 2 = perdedor do 7×8 × vencedor do 9×10. */
  playin?: { rodada: 1 | 2; grupos: { conf: 'L' | 'O' | 'U'; direto: number[]; seeds: number[]; vagaA?: number; perdA?: number; vencB?: number }[] }
  bracket: { phase: Exclude<CopaFase, 'done'>; ties: QuickCopaTie[] }[] // fases já fechadas
  champion?: { id: number; name: string; you: boolean } | null
  scorers?: ScorerRow[] // 🏆 artilharia SÓ da Copa (não mistura com a da liga)
  assists?: AssistRow[] // 🅰️ garçons SÓ da Copa (mesma regra: não mistura com a liga)
  /** 👑 Kings League: o 1º da liga, que pula as quartas e espera direto na semi */
  kingsDireto?: number
}

// 🌎 LIBERTADORES — a fase de GRUPOS. O mata-mata depois dela reusa o
// `QuickCopaState` (mesmo motor de ida-e-volta com pênalti da Copa dos 8),
// entrando pela fase 'oitavas'.
// ⭐ CHAMPIONS LEGENDS — a fase de TABELA ÚNICA (o formato real de 2024+).
// Diferente da Liberta em duas coisas que mudam tudo: **não tem grupo** (são 36
// numa tabela só, cada um com 8 adversários diferentes) e existe um **repescão**
// entre a tabela e as oitavas (9º-24º jogam ida e volta por 8 vagas). Quem cuida
// de quem entra, dos potes e do calendário é o `champions.ts`; as oitavas em
// diante reusam o `QuickCopaState`, igual à Liberta.
export interface ChampionsTeam {
  id: number          // humanos/bots da liga mantêm o id deles; os 28 convidados usam 1800+
  name: string
  pote: 1 | 2 | 3 | 4 // por FORÇA (pote 1 = os 9 mais fortes), como na Champions de verdade
  isManager: boolean  // veio da liga (tem elenco) ou é convidado (só atk/def)
  divisao?: string    // 🖋️ a série de onde o convidado veio (A/B/C/D/V) — só pra tela
  baseAtk: number; baseDef: number
  pts: number; w: number; d: number; l: number; gf: number; ga: number
}
export interface ChampionsState {
  /** 'tabela' = as 8 rodadas · 'repescao' = 9º-24º por 8 vagas · 'mata' = saiu pro quickCopa */
  fase: 'tabela' | 'repescao' | 'mata'
  times: ChampionsTeam[]            // os 36
  rodada: number                    // 0..8 da fase de tabela
  fixtures: [number, number][][]    // 8 rodadas × 18 jogos
  lastResults: MatchResult[]        // resultados da última rodada
  /** 🥊 os 8 confrontos do repescão (ida e volta) — só existe na fase 'repescao' */
  repescao?: QuickCopaTie[]
  repescaoLeg?: 0 | 1
  scorers?: ScorerRow[]             // artilharia DA CHAMPIONS (passa pro quickCopa no mata-mata)
  assists?: AssistRow[]             // 🅰️ garçons DA CHAMPIONS (andam junto com a artilharia)
}

export interface LibertaTeam {
  id: number          // humanos/bots da liga mantêm o id deles; os 24 do continente usam 900+
  name: string
  pote: 1 | 2 | 3 | 4 // pote 1 = os 8 classificados da liga (cabeças de chave)
  grupo: number       // 0..7  (A..H)
  isManager: boolean  // veio da liga (tem elenco) ou é clube do continente (só atk/def)
  baseAtk: number; baseDef: number
  /** 🌍 Só Super Mundial (26/11): o clube de VERDADE do Mundial de 2025 (joga com as cartas dele) */
  clubeReal?: string
  pts: number; w: number; d: number; l: number; gf: number; ga: number
}
export interface LibertaState {
  fase: 'grupos' | 'mata'
  times: LibertaTeam[]              // os 32
  rodada: number                    // 0..6 da fase de grupos
  /** 🌍 quantas rodadas tem a fase de grupos (sem o campo = 6, a Libertadores). O Super Mundial tem 3 (turno único). */
  rodadas?: number
  /** 🌍 é o Só Super Mundial (26/11): chave de 2025 e mata-mata em jogo único */
  superMundial?: boolean
  fixtures: [number, number][][]    // 6 rodadas × 16 jogos (todos os grupos juntos)
  lastResults: MatchResult[]        // resultados da última rodada de grupo
  scorers?: ScorerRow[]             // artilharia DA LIBERTADORES (grupos; passa pro quickCopa no mata-mata)
  assists?: AssistRow[]             // 🅰️ garçons DA LIBERTADORES (anda junto com a artilharia dela)
}

export interface ScorerRow {
  name: string
  teamId: number
  teamName: string
  goals: number
  /** 🏀 18/11 estatísticas do BASQUETE (no basquete `goals` = pontos): jogos, rebotes, assistências, roubos e tocos. Futebol não usa. */
  j?: number; reb?: number; ast?: number; rou?: number; toc?: number
  /** 🏀 posição da carta (GOL..ATA = PG..C), pra tabela do elenco */
  pos?: string
}
// 🅰️ GARÇOM no modo RÁPIDO (24/08) — irmã da ScorerRow, contando passes pro gol.
export interface AssistRow {
  name: string
  teamId: number
  teamName: string
  assists: number
}

export type Screen =
  | 'intro'
  | 'lobby'
  | 'setup'
  | 'streamIntro'
  | 'auction'
  | 'monte'
  | 'cerimonia'
  | 'convocacao' // 🧱 leilão de clubes: escolher os 11 dentro dos pacotes ganhos
  | 'reserveList'
  | 'season'
  | 'liberta' // 🌎 fase de grupos da Libertadores (o mata-mata dela roda na 'season')
  | 'champions' // ⭐ a TABELA ÚNICA de 36 da Champions (o repescão e o mata-mata rodam na 'season')
  | 'draft' // 📋 a noite do draft da Liga Draft (entre uma temporada e outra)
  | 'end'
  | 'album'
  | 'ranking'

export type OnlineMode = 'cpu' | 'online'

// modo carreira (solo): sobe/desce entre divisões e salva o progresso
export type Division = 'A' | 'B' | 'C' | 'D' | 'V' // 'V' = Várzea (só carreira nova com escada — teste do Diego)

// rival fixo da carreira: escolhido no início, é rival pra vida toda. Tem vida
// própria na pirâmide (sobe/cai sozinho) — só te enfrenta quando está na sua
// divisão. h2h = retrospecto vitalício [suas vitórias, empates, vitórias dele].
export interface CareerRival {
  team: string
  name: string
  division: Division
  h2h: [number, number, number]
  lastPos: number | null // posição na última temporada (pro rastreador)
}

export interface EscState {
  /** ⚡ MODO POKÉMON (partida rápida, só a conta do Diego): a liga de batalhas depois da cerimônia (`pokemon-liga.tsx`) */
  pokeLiga?: import('./pokemon-batalha').PokeLigaEstado
  /** 👑 10/11: a partida da Kings usa o baralho PRÓPRIO dos jogadores da Kings League (`kings-baralho.ts`) */
  kingsBaralho?: boolean
  screen: Screen
  // 🏀 esporte da partida atual: ausente/'futebol' = futebol (padrão, tudo como
  // hoje); 'basquete' = BidLegends. Só metadado — o motor usa o mesmo fluxo.
  sport?: 'futebol' | 'basquete'
  // 🏀 carreira do basquete (Street League): true = é carreira (salva, avança
  // temporada, leilão de reservas cresce 5→10→15); ausente/false = jogo rápido.
  nbaCareer?: boolean
  nbaCareerId?: string // 🏀 código FIXO da carreira do basquete (a `seed` muda a cada temporada) — chave da lista Minhas Carreiras
  // 🏀 andar da pirâmide do basquete: 'street' (base) → 'gleague' → 'nba' (topo).
  // Sobe quando você termina no top 4. Muda os adversários (crews→afiliados→franquias).
  nbaTier?: 'street' | 'gleague' | 'nba'
  /** 🏀 18/11: SALA NBA (rápido online do basquete): tamanho da liga (30 = NBA real, 20, 10) e formato (só a liga ou liga +
   *  Play-In + Playoffs melhor de 7). Sem o campo = a sala de antes (20 times, Leste/Oeste por id, playoffs top 4 e NBA Cup). */
  nbaSala?: { tam: 30 | 20 | 10; formato: 'liga' | 'playoffs' }
  /** 🌍 18/11: baralho "NBA + Mundo" (clubes de fora da NBA, Europa inclusa). Ausente = só NBA. Só no rápido/salas. */
  nbaMundo?: boolean
  /** 🏀 conferência de cada time na sala NBA de 30/20 (L = Leste · O = Oeste), pelo time REAL de cada franquia. */
  nbaConf?: Record<number, 'L' | 'O'>
  seed: number
  // online
  onlineMode: OnlineMode
  roomId: string
  roomCode: string
  roomName?: string // nome que o host deu à sala (ex.: "Sala do Pava") — só pra exibir; some se não foi definido
  isHost: boolean
  humanCount: number
  submitted: number[]          // ids de técnicos que lacraram o envelope nesta fase
  pendingEnvelopes: Record<number, { cardId: string; amount: number }[]> // host-only (não vaza no broadcast)
  presence: number[]           // ids online (presence do canal)
  restartReadyUids?: string[]   // 🤝 crachás de quem já disse 'estou pronto' no novo pregão — numa dupla os DOIS precisam
  presenceUids?: string[]      // 🤝 crachás online — numa dupla os dois dividem o mesmo assento, então só o id do técnico não diz QUEM está aí
  // sala
  managers: Manager[]
  youIdx: number
  // 🤝 DUPLAS — tudo opcional: sala que não é de duplas nunca vê nada disso.
  eventoHist?: Record<string, number> // 🎭 nome do jogador → última temporada em que ele aprontou (descanso de 5 temporadas)
  duplasMode?: boolean            // a SALA foi criada no modo "Duplas (beta)"
  duplas?: Record<number, DuplaSeat> // mgrId → a dupla daquele assento
  // 🪑 QUEM SENTA EM CADA ASSENTO (12/09, sala EHWPR4 do Futpoint × Cajuri): índice =
  // id do técnico humano montado no START_ONLINE, valor = user_id (crachá) do dono do
  // assento. É a ÚNICA amarração que sobrevive ao "novo leilão": ali o host remonta
  // os times pela lista limpa do banco e os ids dos humanos MUDAM (quem era o 3º vira
  // o 2º se alguém saiu). Reancorar o `youIdx` pelo id velho punha o convidado num
  // BOT (o Cajuri virou "Papão United Madrid") e o time dele ficava sem dono. Vai no
  // broadcast (é do jogo, não identidade), e o convidado se acha pelo próprio uid.
  seatUids?: string[]
  // ⚠️ IDENTIDADE — LOCAL a cada aparelho, igual ao youIdx: NUNCA sincroniza.
  // É o meu user_id; é ele que diz se EU mando na categoria da vez.
  youUid?: string
  // 👁️ ESPECTADOR "FANTASMA" (28/10) — LOCAL, igual ao youIdx: NUNCA sincroniza. Só assiste: sem cadeira, sem presença, sem
  // ação, sem coroa. `espHostUid` = o dono da sala, por cujos olhos a tela é desenhada (youIdx ancora na cadeira dele).
  espectador?: boolean
  espHostUid?: string
  // leilão
  sectorIdx: number // 0..4 dentro de SECTORS
  deck: Record<Sector, Card[]>
  surpriseId?: string // 1 jogador surpresa por leilão: nome escondido no lance, revelado no martelo
  /** 🕵️ 1 jogador ENIGMA por leilão: além do nome, esconde CLUBE e ANO — só a posição
   *  e uma DICA aparecem. Não é carta a mais: toma o lugar de uma carta que já ia pro
   *  pregão, igual o `surpriseId` faz (ordem do Diego, 20/09: *"ele só tira o lugar de
   *  outro jogador… é um jogador que já iria pro leilão"*). Nunca é a MESMA carta do
   *  surpresa. Revela no martelo, igual. */
  mudoId?: string
  phase: AuctionPhase
  currentCards: Card[] // cartas em disputa nesta fase
  revealQueue: ResolvedCard[] // ordenado por pote crescente
  /**
   * 🏆😂 PREMIAÇÃO DA RESENHA — o caderninho do vexame do pregão (25/08).
   * Preenchido setor a setor no reducer, porque o `revealQueue` é zerado a cada
   * setor e o 2º lance se perderia. Ausente = partida antiga: a premiação
   * simplesmente não mostra o prêmio que depende dele (nada quebra).
   * NÃO entra no lacre anti-trapaça — é só contabilidade de zoeira.
   */
  resenha?: {
    /** por técnico: quanto ele pagou A MAIS que o 2º colocado, somado e no pior caso */
    furada: Record<number, { total: number; pior: { nome: string; pago: number; segundo: number; jogadoFora: number; pac?: Sector } }> // `pac` = era PACOTE do Leilão de Clubes (a tela escreve "Goleiros do Bayern") (12/10)
  }
  revealIdx: number
  stock: Record<Sector, number> // estoque restante no baralho (contador vivo)
  sectorCursor: number // até onde já foi dealt do deck[pos] atual (levas)
  sectorUnsoldAccum: Card[] // não vendidos acumulados nas levas do setor até a repescagem
  /** 🔻 modo LEILÃO HOLANDÊS ligado nesta partida (o pregão cego de hoje é o padrão) */
  holandes?: boolean
  /** 🧱 LEILÃO DE CLUBES: o lote é o setor de um clube (27/09, em teste) */
  leilaoClubes?: boolean
  /** 🏳️ 31/10 (em teste): com leilaoClubes, o pacote é de SELEÇÃO ("Ataque da Argentina") em vez de clube */
  leilaoSelecao?: boolean
  /** 📅 31/10 (em teste): com leilaoClubes, o pacote é de clube/seleção NUMA DÉCADA ("Meio do Milan · anos 90") */
  leilaoDecada?: boolean
  /** 🏅 25/11: Leilão de Conquistas (pacote = tema de conquista) */
  leilaoConquistas?: boolean
  /** 🧱 a convocação já foi feita nesta partida (o pacote já virou cartas) */
  leilaoClubesConvocado?: boolean
  /** 🧱 relógio da convocação (80s, igual à Copa) — ms */
  convocacaoDeadline?: number | null
  /** 🧱 quem já fechou a convocação (ids de técnico) */
  convocacaoFeitos?: number[]
  /** 🤝 dupla: quem da dupla já mandou a SUA parte da convocação (`mgrId:crachá`) */
  convocacaoDuplaFeitos?: string[]
  /** 🧱 o que cada um escolheu (só o host guarda; não viaja pros convidados) */
  convocacaoEscolhas?: Record<number, string[]>
  /** ⚽ 04/11: a formação que cada técnico escolheu NA convocação do Leilão de Clubes (vale se o pacote fechar) */
  convocacaoFormacao?: Record<number, FormationKey>
  /** 🔨 modo PREGÃO ABERTO ligado nesta partida (16/10, em teste) */
  pregaoAberto?: boolean
  /** 🃏 26/11 (Diego): pregão aberto com UMA carta na mesa mesmo com 11+ clubes (escolha de quem cria) */
  paUmaCarta?: boolean
  /** 🌴 sala Vice City (19/11): pregão aberto com cartas de golpe */
  viceCity?: boolean
  /** 🃏 19/11: quantas cartas de golpe cada técnico recebe (3 padrão · 4 · 5), escolha de quem cria */
  viceCartas?: number
  /** ⚡ ENVELOPE ÚNICO (28/10, mockup scripts/mockups/envelope-unico.png): as 5 posições num envelope só, 180s, uma revelação */
  envUnico?: boolean
  /** ⚡ o envelope único está aberto (a fila tem as cartas das 5 posições) / a revelação única está rolando */
  euAberto?: boolean
  euRevelando?: boolean
  /** ⚡ 28/10: 1 = a lista de todas as cartas · 2 = a 2ª LISTA, só com as sobras da 1ª (depois dela, Monte) */
  euRodada?: 1 | 2
  /** ⚡ o que sobrou da 1ª lista, esperando a revelação acabar pra abrir a 2ª */
  euSobras?: Card[]
  /** 🔨 estado vivo do pregão aberto (só existe enquanto `phase === 'pregao'`) */
  pa?: PregaoAbertoState
  /** 🎁 pregão aberto sem Monte (16/10): as cartas dadas de graça a cada time no fim (id do técnico → ids das cartas) */
  paPresentes?: Record<number, string[]>
  /** 🔻 estado vivo do holandês (só existe enquanto `phase === 'holandes'`) */
  hol?: HolandesState
  /**
   * 🔻 marca de UM instante: o holandês já decidiu quem levou cada carta e está
   * entregando o resultado pro `sealAndResolve`. Sem isto, os bots dariam lance
   * DE NOVO no fechamento e brigariam com o próprio arremate. Nunca fica ligada
   * entre uma ação e outra (liga e desliga dentro da mesma chamada).
   */
  holFechando?: boolean
  roundIdx: number // rodada por vaga dentro do setor atual (só modo online)
  // monte final
  monte: Card[]
  monteOrder: number[] // sequência serpente de manager ids
  monteIdx: number
  // temporada
  league: LeagueTeam[]
  fixtures: [number, number][][] // 38 rodadas de pares [home, away]
  round: number // 0-based; 38 = fim
  tactics: Record<number, Tactic> // tática por técnico (cada humano define a sua)
  footballPlans?:Record<number,import('./football-live-tactics').FootballPlan>
  footballNextPlans?:Record<number,import('./football-live-tactics').FootballPlan> // escolhas persistentes; entram na próxima rodada ou por ordem ao vivo
  careerTactics?: Record<number, Record<number, Tactic>> // carreira online: tática POR JOGO (mgrId → rodada 0-based → tática); vale daquela rodada em diante até trocar
  careerCoins?: Record<number, number> // carreira online: caixa de moedas por técnico (mgrId → moedas), pra reforços; +100/temporada + bônus de título/acesso, -queda
  clubCash?: Record<string, number> // carreira online: caixa dos OUTROS times (CPUs + reservas de fundo, tudo que não é humano/fiador), por teamKey. Base por divisão + título/acesso/queda. Aparece no ranking pra todo time ter grana real.
  careerHonors?: Record<string, { A: number; B: number; C: number; D: number; V?: number }> // carreira online: títulos por divisão de CADA time (chave = m<id> humano / nome do CPU), acumulados por temporada; base do Ranking
  careerCronica?: Record<string, { t: number; div: string; campeao?: 1; copa?: 1; sup?: 1 }[]> // 📼 MEMÓRIA DO JORNAL (Diego 24/08): uma linha POR TEMPORADA por clube humano (chave m<id>) — divisão jogada, título da divisão, Copa, Supercopa. É daqui que o jornal puxa manchete de história ("3º título seguido", "acabou o jejum"). Começa a gravar a partir de agora (o passado não tem como reconstruir); teto de 200 temporadas.
  /** 🌎 campanha internacional congelada por temporada (desde a T1 desde 27/11; Brasil Oficial T40+); ausente nos saves antigos. */
  careerInternational?: import('./career-international-season').InternationalCampaign | null
  /** 🌎 Histórico por temporada, independente do clube representado; ausente nos saves antigos. */
  careerMuseums?: Record<number, import('./museu-clube').MuseuClubeSave>
  careerInternationalHistory?: import('./career-international-season').InternationalHistoryEntry[]
  /** 🌎 placar ACUMULADO dos jogadores da máquina nas 3 competições internacionais: chave da carta
   *  (nome|clube|ano) → [jogos, gols, assistências], somando todas as temporadas. Substitui a lista
   *  `botPlayerStats` que cada temporada guardava inteira (~45 KB por temporada — 03/10, save do
   *  marcomak03). Os números são os mesmos; só param de se repetir a cada ano. */
  careerIntlBotTotals?: Record<string, [number, number, number]>
  careerTorcida?: Record<string, number> // 🎪 TORCIDÔMETRO (Diego 11/08): 0-100 por time HUMANO (chave = m<id>), começa em 50. Atualiza no fim de cada temporada pela colocação final (ver torcidaDeltas em pyramidseason.tsx) + bônus/punição de subida/queda de verdade. Só dá BÔNUS de moedas quando alto — nunca desconta o fixo do estádio.
  careerTorcidaHist?: Record<string, { delta: number; motivo: string }[]> // 🎪 histórico SUTIL do torcidômetro (chave = m<id>): últimos eventos que mudaram a torcida (ex.: "+5 · 3º lugar", "−5 · caiu de divisão"), guarda só os últimos 6, mostra só os últimos 3 no cabeçalho
  careerDebtBarrier?: Record<number, number> // 🚨 CRISE FINANCEIRA (Diego 12/08): pior barreira de -500 negativos já CRUZADA por técnico (mgrId → valor, ex. -500/-1000/-1500...). Só carreira SOLO. 1ª observação vira baseline SEM disparar banner (quem já tava fundo no vermelho quando o recurso saiu não é punido retroativo — só a PRÓXIMA barreira, daqui pra frente, dispara).
  careerCrise?: Record<number, { playerId: string; playerName: string; pos: Sector }> // 🚨 crise ativa aguardando decisão do técnico (mgrId → jogador que anunciou saída). Some ao resolver (RESOLVE_CAREER_CRISE) — vira folclórico de graça ou Cria da Base, sem custo.
  locked?: boolean // sala fechada (com senha) — guardado no estado pra sobreviver ao autosave
  pwHash?: string // hash da senha da sala (SHA-256) — idem
  reserveAuction?: boolean // carreira online: o leilão em curso é o de RESERVAS (mantém elenco, mira 22, orçamento = caixa). No fim, sincroniza a caixa e tira o elenco fundo.
  reserveListed?: Record<number, string[]> // carreira online: cartas que cada técnico LISTOU pro leilão (mgrId → ids), escolhidas na tela de venda (45s)
  reserveListMesmo?: boolean // 🔒 a tela de venda (reserveList) atual veio do voto "mesmo time" — só decide contrato, sem mercado/leilão depois (CONFIRM_MESMO_TIME fecha)
  /** 💾 ESCALAÇÃO A e B salvas (23/10, carreira): mgrId → 'A'|'B' → o time guardado por CARTA (`escalacao-salva.ts`) */
  careerEscalacoes?: Record<number, { A?: import('./escalacao-salva').EscalacaoSalva; B?: import('./escalacao-salva').EscalacaoSalva; /** qual dos dois entrou por último e com quais 11 — é o que a pílula mostra */ ativo?: { qual: 'A' | 'B'; ids: string[] } }>
  careerLineup?: Record<number, Record<number, string[]>> // carreira online: escalação (XI) POR JOGO (mgrId → rodada → ids dos 11 titulares); vale da rodada em diante, como a tática
  careerSubMode?: 'dinamico' | 'intervalo' // 27/11: legado ignorado no futebol; preferência ainda usada no basquete.
  /** 🧯 22/11: quando o técnico LIGOU o "só no intervalo" (temporada + rodada). O modo vale do jogo SEGUINTE — ligar entre dois jogos fazia o jogo já apitado esperar um intervalo que nunca viria. */
  careerSubModeDesde?: { s: number; r: number }
  careerMatchInjury?:import('./lesao-partida').LesaoPartida
  careerNeighborhood?:Record<number,import('./cenas-bairro-model').DiarioBairro>
  careerMemory?:Record<number,import('./career-memory').ClubMemory>
  careerCupLive?: Record<string,import('./career-live-plan').CareerCupLive>
  careerCupActive?: string
  careerHalftime?: Record<number, Record<number, { xi2: string[]; formation?: FormationKey; tactic?: Tactic; revisao?: number; /** 🔁 23/11: trocas/tática com o jogo rolando (t = instante do motor, ids das cartas) — só aquele jogo */ aoVivo?: { t: number; sai?: string; entra?: string; tactic?: Tactic; formation?:FormationKey }[] }>> // 🔁 decisão de intervalo POR RODADA (mgrId → rodada 0-based → time do 2º tempo). xi2 = os 11 ids que entram no 2º tempo (no máx. 3 diferentes do 1º tempo, mesma posição/formação — validado no reducer). Só vale pro 2º tempo daquele jogo; NÃO muda o time do próximo (isso é no careerLineup). Zera entre temporadas. Motor re-simula o 2º tempo com sub-rng ISOLADO (não cascateia em outros jogos).
  careerColetiva?: Record<number, import('./coletiva').ColetivaSave> // 🎙️ COLETIVA DE IMPRENSA (19/10): por clube (mgrId). Histórico das respostas, promessas, fama, arquirrival e os efeitos pendentes (moral no próximo jogo / clássico). Só carreira solo. Ausente = nunca deu coletiva.
  // 🌐 CARREIRA ONLINE v2 (19/10, só conta do Diego): este aparelho roda a carreira SOLO do próprio clube e os outros clubes de gente chegam pelas gavetas (`carreira-online-v2.ts`). Ausente = carreira solo de sempre (nada muda).
  // `comanda` = este aparelho conduz as fases de TODOS (leilão etc.: o dono, ou o vice no dia dele); `espelho` = este aparelho só ASSISTE o leilão do dono (o que ele aperta vai pro dono).
  co2?: { /** 📰 03/12: rodadas que a turma jogou sem mim (alcançadas de uma vez) — a Central mostra o resumo uma vez */ ausencia?: { t: number; de: number; ate: number }; sala: string; assento: number; gavetas: import('./carreira-online-v2').GavetaPublica[]; comanda?: boolean; espelho?: boolean; minha?: import('./carreira-online-v2').GavetaPublica; congeladoAte?: number; /** 🔄 26/11 virada: temporada em que ESTE aparelho fechou o próprio clube (a gaveta leva o `fechamento`) */ fechou?: number; /** 🔄 virada: o meu estado de antes do leilão de todos, guardado só na memória enquanto eu espelho o leilão do dono (volta junto no fim, `co2JuntaVirada`) */ base?: EscState; /** 🔄 virada: clubes de gente que NÃO fecharam a temporada (fora do leilão; contrato vencido renova sozinho) */ fora?: number[]; /** 🕵️ 27/11: quem sondou cada carta (cardId → mgrId), juntado dos fechamentos pelo dono */ sondou?: Record<string, number>; /** 🕵️ titulares de cada clube de gente (o sondar de amigo só pega reserva) */ tit?: Record<number, string[]>; /** 🌍 27/11: a MINHA decisão na Copa do Mundo da temporada (vai na gaveta) */ minhaCopa?: import('./co2-copa-mundo').Co2CopaEscolha; /** 🌎 27/11: a MINHA decisão na Libertadores/Champions da temporada (vai na gaveta) */ minhaIntl?: import('./co2-internacional').Co2IntlEscolha; /** ✍️ 27/11: faltei na virada — quem renovou sozinho (recado discreto ao voltar, fecha no ✕) */ renovadosFora?: { season: number; nomes: string[] } }
  /** ⚽🧠 MOTOR NOVO NA CARREIRA (20/10, só a conta do Diego por enquanto): a partir de qual temporada/rodada (0-based, o próximo
   *  jogo) o SEU jogo é decidido pelo motor v2. Rodada já jogada nunca muda. Ausente = simulação de sempre, byte a byte. */
  motor2Desde?: { season: number; round: number }
  /** Recepção contextual: somente novas partidas/competições na conta de teste. */
  motor2RecepcaoDesde?: import('./motor2-recepcao-conta').MarcoRecepcaoM2
  /** Critérios versionados: passam a valer somente na primeira temporada nova após a atualização. */
  criteriosCarreiraDesde?: number
  /** Eventual suspensão só começa na virada seguinte; conserva as regras de temporadas anteriores. */
  criteriosCarreiraAte?: number
  /** 💾 os resultados do motor novo, DENTRO do save (21/10): o mesmo save no celular e no PC mostra o mesmo placar, e ajuste do
   *  motor nunca muda jogo já visto. Chave = assinatura da entrada do jogo; fica a temporada atual e a anterior. */
  m2Res?: Record<string, import('./motor2/carreira').GuardadoM2>
  careerPenalty?: Record<number, Record<number, { scored: boolean; taker: string }>> // ⚽ PÊNALTI DECISIVO POR RODADA (mgrId → índice do jogo 0-based → resultado). SÓ CARREIRA OFFLINE. Aparece 0-2x/temporada em jogo decisivo de última hora (um gol empata ou vira). `taker` = id do cobrador escolhido; `scored` = converteu. Motor SÓ soma 1 gol ao time do humano naquele jogo se scored (min 90), sem rng — resultado já decidido pelo jogador. Vazio = simulação BYTE-IDÊNTICA (não afeta ninguém). Zera entre temporadas.
  marketValues?: Record<string, number> // carreira online: LIVRO DE PREÇOS global (nome do jogador → último preço). Toda venda/lance vencedor e ida ao monte atualiza; todo baralho novo consulta pra carimbar o piso. Assim o valor de cada jogador é memória do jogo inteiro (ex.: Kaká vendido 30 → monte 15 → volta valendo 15).
  marketLog?: string[] // carreira online: resumo do que os BOTS fizeram no leilão/monte (arrematou X, pegou Y de graça, comprou o listado Z por W) — mostrado na cerimônia pra dar visibilidade. Zera a cada leilão.
  booksSeason?: number // 💰 temporada cujo FECHAMENTO financeiro (prêmios, bilheteria, patrocínio, empresário, folha) já foi lançado no caixa. Trava anti-duplicidade: a contabilidade roda UMA vez, assim que a temporada+copas acabam.
  tvBannerSeen?: string[] // 📺 divisões (D/C/B/A) cujo banner de "a TV descobriu seu clube" já foi mostrado (1x cada, carreira solo). Depois dos 4, não aparece mais.
  tvExtraVisto?: boolean // 📺 aviso ÚNICO da cota extra de TV (vídeo nas redes, Diego 23/08) já mostrado — aparece 1x na virada de temporada, pra conta antiga ou nova, e nunca mais.
  /** 💸 MERCADO DA TEMPORADA (03/10, pra Central): TODO negócio do pregão desta temporada — de todo clube,
   *  humano ou bot. Só a temporada atual (a virada começa lista nova), no máximo 80 lotes, só exibição. */
  careerTransferHistory?:import('./career-transfer-history').CareerDeal[]
  careerMercado?: { season: number; lotes: { name: string; pos: string; team: string; teamId: number; paid: number; via: 'leilao' | 'monte' | 'desempate' }[] }
  careerLedger?: LedgerEntry[] // 🧾 carreira SOLO: livro-caixa (extrato + transferências) — só exibição, nunca realimenta o caixa. Cresce ao longo da carreira; limitado às últimas ~250 entradas.
  careerLedgers?: Record<number, LedgerEntry[]> // 🧾 carreira ONLINE: livro-caixa por técnico (mgrId → extrato). Offline usa careerLedger (single).
  // 🤝 PATROCÍNIO POR APOSTA (05/08, substitui o antigo "marca fixa por divisão"):
  // toda temporada o técnico aposta num nível de meta (não cair · top 4 · campeão).
  // Bate a meta escolhida → ganha o valor dela; fica AQUÉM → zero; supera → só o
  // valor apostado mesmo assim (vale pra solo E online — chave é sempre o mgrId).
  careerSponsorBet?: Record<number, { tier: 1 | 2 | 3; brandId: string; season: number }> // aposta da temporada ATUAL (pro banner de início não mostrar de novo se já escolheu)
  careerSponsorResult?: Record<number, { season: number; tier: 1 | 2 | 3; brandId: string; hit: boolean; amount: number; floored?: boolean }>
  // 🏆 PATROCINADOR MASTER (13/09): contrato de várias temporadas, por técnico. O valor
  // por temporada CONGELA na divisão da assinatura (`div`) e paga no fecho de cada
  // temporada de `desde` até `desde + anos − 1`. Vencido, fica guardado (histórico) e a
  // tela oferece os 4 contratos de novo. Regras completas em estadiodata.ts (MASTER_PRAZOS).
  careerMaster?: Record<number, import('./master-historia').MasterContratoHist> // 🎯📞💔 17/10: + meta/bônus, ligação pra renovar e rescisão (master-historia.ts) // resultado da temporada PASSADA (bateu?/quanto rendeu) — pro banner de resultado. floored = não bateu mas a garantia de fidelidade pagou o mínimo mesmo assim
  // 🛍️ LOJA DO CLUBE (15/09, teste fechado — trava por e-mail em sport.ts).
  // Por técnico: contrato de material vigente, preço escolhido pra temporada, as 2
  // cores do clube (escudo base) e o balanço da temporada que FECHOU.
  careerLoja?: Record<number, import('./loja').LojaSave>
  empresarioCards?: EmpCard[] // 💼 carreira SOLO: agência do Empresário — cartas ganhas no pacote de campeão desta carreira (começa vazia). Rende por temporada por raridade (categorias destravam com estádio/SAF). Aceita REPETIDAS (o álbum geral ignora; a agência do save conta).
  empresarioClaimKeys?: string[] // 💼 idempotência: seasonKeys dos pacotes já registrados na agência (o pacote reoferece a carta no reload, então dedup por temporada, não por carta).
  careerEmpresario?: Record<number, EmpCard[]> // 💼 carreira ONLINE: agência do Empresário por técnico (mgrId → cartas). Offline usa empresarioCards.
  careerEmpresarioClaims?: Record<number, string[]> // 💼 idempotência da agência online, por técnico.
  careerEra?: number // 🎮 carreira SOLO: "geração" da carreira. Ausente = carreira ANTIGA (começou antes da cobrança do Modo Manual) → manual liberado pra sempre (grandfather). Preenchido = carreira NOVA, o manual pede o apoio. Nunca mexe em save antigo.
  marketSellers?: Record<Sector, number[]> // carreira online: por posição, os ids dos BOTS que perderam um jogador pro mercado neste leilão — são justamente eles que podem dar lance NAQUELA posição (rebuscar o que perderam), quando 0 ou 1 humano oferta.
  seasonVotes?: Record<number, 'leilao' | 'mesmo'> // carreira online: no fim da temporada cada humano vota entre abrir o leilão de transferências ou seguir com o mesmo time. O host só inicia quando todos votam; empate → o voto do host decide. Zera ao iniciar a próxima temporada.
  careerScorersAll?: Record<string, { name: string; teamName: string; teamId: number; div: 'A' | 'B' | 'C' | 'D' | 'V'; goals: number; you: boolean; human: boolean; club?: string; year?: number }> // carreira online: artilharia de TODOS OS TEMPOS (gols de liga E de copa somados entre as temporadas). Alimenta a aba Rank › Artilheiros. 🃏 A chave é a CARTA (nome|clube|ano), não o nome — ordem do Diego 19/09; save antigo é convertido na abertura (`migraArtilhariaPorCarta`).
  // 🅰️ GARÇONS DE TODOS OS TEMPOS — o espelho do `careerScorersAll` (19/09).
  // Ordem do Diego: *"todos dados q tá fazendo de gols sempre serve p assistência
  // tb hein"*. Não existia nada: assistência NUNCA teve histórico, em canto nenhum.
  // Mesma chave (a CARTA), mesmas competições (liga + todas as copas), mesmo teto.
  careerAssistsAll?: Record<string, { name: string; teamName: string; teamId: number; div: 'A' | 'B' | 'C' | 'D' | 'V'; assists: number; you: boolean; human: boolean; club?: string; year?: number }>
  // 🥇 MELHOR DO MUNDO por temporada (19/09) — o que somou mais GOL + ASSISTÊNCIA
  // no ano, em qualquer divisão. Ideia do Diego: *"será o prêmio da FIFA de melhor
  // do mundo… não é o artilheiro e também não é o garçom, é o cara que conseguiu
  // unir os dois"*. Guardado por temporada (chave = o número dela) pra dar pra
  // dizer um dia "fulano foi 3× melhor do mundo". Custa ~100 bytes por ano.
  careerMelhorMundo?: Record<string, { name: string; club?: string; year?: number; teamName: string; teamId: number; div: 'A' | 'B' | 'C' | 'D' | 'V'; you: boolean; human: boolean; goals: number; assists: number; total: number }>
  /** 🥇💰 O PRÊMIO DA BOLA DE OURO (Diego 19/09): *"todo bola de ouro q o time tiver o
   *  clube ganhará 20 moedas extras e o jogador passa a valorizar mais 10 de piso"*.
   *  Aqui mora a PARTE DO JOGADOR: chave `nome|clube` (o mesmo `ident` do livro de
   *  preços) → quanto de piso ele ganhou, somando 10 por título (2 bolas = 20).
   *  Fica em campo PRÓPRIO, e não no `marketValues`, por dois motivos: o livro de
   *  preços é reescrito por toda venda/leilão (o bônus sumiria), e assim dá pra
   *  mostrar na ficha de onde veio o dinheiro. O `valorOficial` soma os dois. */
  careerBolaOuroPiso?: Record<string, number>
  statsSeason?: number // carreira online: última temporada cujos artilheiros já foram somados no acumulado (evita contar 2x)
  lastResults: MatchResult[] // resultados da última rodada simulada
  news: string[] // manchetes (dias inspirados etc.)
  champion: number | null
  // 🏆 COPA DOS 8 (modo rápido — online e offline): escolhida na criação da
  // sala/jogo. 'liga_copa' (padrão) roda a Copa logo que a liga termina, antes
  // da votação; 'liga' pula direto pro fim, como sempre foi.
  // 🌎 'liga_liberta' (20/08): quando a liga acaba, os 8 primeiros se classificam
  // pra uma LIBERTADORES DE 32 — eles + os 24 clubes do continente
  // (`LIBERTA_CLUBS`), em 8 grupos de 4. Copa dos 8 e Libertadores nunca rodam
  // juntas: é uma OU a outra, e o seletor da tela reflete isso.
  copaMode?: 'liga' | 'liga_copa' | 'liga_liberta' | 'liga_champions' | 'champions' | 'relampago' | 'supermundial' // 'champions' = SÓ Champions (25/09): sem liga, direto na tabela de 36 — rápido offline e salas online
  // ⚡ MATA-MATA RELÂMPAGO (28/10, Diego: *"faz c 16 então msm e 32 a pessoa escolhe ao criar e pênalti padrão igual as outras
  // normais"*): só sala online. Leilão de sempre → chave sorteada → ida e volta, final em jogo único (*"tem q ter ida e volta,
  // somente final que não"*); empate no agregado = os pênaltis automáticos de sempre. Sem liga. `relampagoChave` = o tamanho da chave que o dono escolheu ao criar (bots completam).
  relampagoChave?: 16 | 32
  // 📮 SALA DE CHAMPIONS (25/09, sala 9LSKXI travou com 27): o host tem a "caixa de entrada"
  // própria (`escalacao-in:<sala>`), e o convidado manda o lance SÓ pra ele em vez de espalhar
  // pra sala inteira. Quem liga é o host no START_ONLINE — host de versão velha não liga, e aí
  // o convidado continua no caminho de sempre (nunca manda lance pra uma caixa que ninguém lê).
  hostInbox?: boolean
  ligaFechada?: boolean // 🏆 LIGA FECHADA: sala online só com os humanos, SEM bots na tabela. A liga tem o tamanho da galera (returno duplo); ímpar folga. Copa só destrava com 8+.
  ligaFechadaEscolha?: boolean // 🚫🤖 19/10: o que o DONO escolheu na criação ("Sem bots"); `ligaFechada` é o que VALE nesta partida (só com 4+ pessoas)
  // 📣 (13/09) o dono voltou pra sala de espera NO MEIO DO PREGÃO (antes da 1ª rodada)
  // pra chamar mais gente: a temporada que estava nascendo não aconteceu, então a
  // próxima abertura do pregão REPETE o número dela em vez de somar 1. START_ONLINE limpa.
  ligaRepeteTemporada?: boolean
  // 🏆 (13/09) esta sala online É uma liga do "Minhas Ligas" (game_state.mode === 'liga').
  // Antes o estado não sabia; só o banco sabia. Liga tem regras próprias: o dono nunca
  // passa a coroa ao sair, e o "📣 Chamar mais gente" só existe nela (ordem do Diego:
  // "é apenas Minhas Ligas e não modo rápido online").
  ligaMode?: boolean
  // 📋 LIGA DRAFT (19/10, só a conta do Diego): liga do "Minhas Ligas" que começa com time fraco e, entre as temporadas,
  // abre a noite do draft (1 jogador por técnico, de todo o jogo, campeão primeiro). Regras em `liga-draft.ts`.
  ligaDraft?: boolean
  turnoUnico?: boolean // ⚡ (06/11) sala online com liga de 20: 19 rodadas só ida, todo jogo em campo neutro (escolha do dono ao criar; sem o campo = 38)
  tamanhoLiga?: 10 // 📏 Liga Draft (02/11): liga de 10 times (usuários + bots) — sem isto a tabela completa até 20
  draftRegras?: { semLendas?: boolean; semCraques?: boolean; soBrasil?: boolean; piorPrimeiro?: boolean } // 📜 regras da turma no draft (05/11)
  draftPremios?: number[] // 💰 prêmio por colocação editado pelo criador (05/11); vazio = padrão do tamanho da liga
  mldBotVez?: number // 🤖 Liga Draft (05/11): de qual bot é a vez de receber a próxima sobra (fila 1→7→1)
  minhaLigaDraft?: boolean // 📋🏆 Minha Liga Draft (01/11): T1 leilão normal, draft 45 s com ✋ pronto, perde a vez sem auto
  draft?: import('./liga-draft').DraftEstado | null
  draftFeito?: number // a temporada cujo draft já aconteceu (não abre duas vezes)
  // 🃏 BAFO: sala sem leilão, cada um traz o time da própria carreira e no fim
  // quem ficou atrás entrega UMA carta daquela carreira pro de cima (cascata).
  bafoOn?: boolean
  /** 🃏 BAFO NOVO (21/11): 22 cartas da coleção da conta, só gente, só liga, o campeão toma 1 carta (bafo2.ts) */
  bafo2?: boolean
  bafoDonos?: Record<number, { uid: string; seed: number; via: 'elenco' | 'convocados' }> // mgrId → dono do time (conta + carreira que ele trouxe). É por aqui que a cascata sabe de QUEM sai a carta e pra QUAL carreira ela vai.
  bafoValendo?: boolean // 🃏 a partida vale carta de verdade (padrão) ou é amistoso — escolha do host na criação da sala
  colecoesRecebidas?: string[] // 📚 idempotência das COLEÇÕES recebidas nesta carreira (04/10): a mesma recebida não paga duas vezes
  bafoTrocasFeitas?: string[] // 🃏 idempotência do COFRE da carreira: chaves das trocas de Bafo já aplicadas neste save (o servidor já trocou o dono; isto evita tirar/pôr a carta duas vezes no aparelho).
  quickCopa?: QuickCopaState | null
  liberta?: LibertaState | null // 🌎 fase de grupos da Libertadores (o mata-mata dela usa o quickCopa)
  champions?: ChampionsState | null // ⭐ tabela única de 36 da Champions (repescão + mata-mata usam o quickCopa)
  // 🏀 NBA CUP — a copa do MEIO da temporada do BidLegends (jogo único, 8 times).
  // ⚠️ SLOT PRÓPRIO DE PROPÓSITO. O `quickCopa` acima é o slot ÚNICO do mata-mata de
  // FIM de temporada (Copa dos 8 · Libertadores · playoffs da NBA) e só é semeado se
  // estiver VAZIO. Se a Cup usasse ele no meio do caminho e sobrasse qualquer coisa,
  // a temporada terminaria SEM playoffs. Campo separado = o fim de temporada não
  // muda em nada, e o futebol nunca passa por aqui (só nasce com sport 'basquete').
  nbaCup?: QuickCopaState | null
  nbaCupFeita?: number | null // nº da temporada em que a Cup daquele ano já rolou (não repete)
  phaseDeadline: number | null // timestamp (ms) do fim do envelope
  monteDeadline: number | null // timestamp (ms) do fim da vez atual no Monte (online)
  cerimoniaDeadline: number | null // timestamp (ms) do fim da cerimônia (auto-começa o campeonato)
  cpuAtkAdj: number // ajuste de força dos CPUs (online): escala os bots à média dos humanos
  cpuDefAdj: number
  // 📏 ESCALA DE FORÇA DOS BOTS DA SALA (05/11): gravada no START_ONLINE. undefined = sala que nasceu antes do conserto
  // (segue com os números velhos até acabar); 2 = régua nova das cartas (02/11). Ver `ESCALA_BOTS` no store.
  escalaBots?: number
  streamMode: boolean // sala de stream: esconde os VALORES dos lances na tela (pra live)
  // 🎮 sala em MODO MANUAL: o host ganha o botão manual/auto DENTRO do jogo (igual
  // stream), pra decidir avançar cada rodada/etapa ou deixar no automático. NÃO
  // esconde valores (isso é só do stream). Escolhido na criação; 'auto' (padrão) = online normal.
  manualRoom?: boolean
  // 💬 chat da sala: o HOST decide ligar/desligar. Padrão = ligado (undefined/false).
  // true = o host desligou o chat pra sala toda. Sincroniza via estado.
  chatOff?: boolean
  // ⏱️ TEMPO DO LEILÃO (pregão) por envelope, escolhido pelo host na criação da sala.
  // undefined = padrão (45s). N>0 = N segundos. 0 = SEM cronômetro: o host avança
  // cada envelope no botão e todo mundo segue sincronizado (só online).
  auctionSecs?: number
  // ⏩ velocidade da simulação (só quando o passo é do host/você — modo manual/stream
  // ou solo). Multiplicador do ritmo: 1 = normal (padrão), <1 = mais devagar (0.5=2×
  // devagar, 0.25=4×), >1 = mais rápido (2=2×, 4=4×). Sincroniza via estado pra os
  // relógios das partidas baterem igual pra todo mundo na sala.
  simSpeed?: number
  /** ⏩📺 06/11: marcha ABSOLUTA do Campo 2D escolhida pelo DONO no Manual (sala online / carreira online) — viaja no estado, vale pra sala toda.
   *  Sem ela: sala 3×, carreira online 2× (`vel2d-regra.ts`). Nada a ver com o `simSpeed` (placar normal). */
  vel2d?: number
  /** ⏱️ 07/11: rodada da liga online + hora (relógio do dono) em que ela começou — quem volta no meio entra no minuto certo */
  rodadaEm?: { r: number; at: number }
  // 🎥 modo stream: a carta que o campeão tirou (liga/copa) fica AQUI e vai pra
  // sala inteira via broadcast — todo mundo vê e pode abrir o pacote do campeão.
  // Quem não é campeão só assiste (não grava no álbum). null/vazio = ainda não abriu.
  streamChampCard?: { liga?: WonCard | null; copa?: WonCard | null } | null
  deckLeague: 'br' | 'eu' | 'both' | 'todos' // baralho escolhido ('todos' = BR+Europa+Mundo — carreira, teste do Diego): 🇧🇷 Brasileirão, 🌍 Liga Europa ou 🌎 os dois juntos (both = só na carreira online)
  regionalSala?: string // 🏟️ sala de COPA REGIONAL (10/10): o baralho do leilão ganha as cartas regionais DAQUELA copa (`cartas-regionais.ts`) — e só aqui
  varzea?: boolean // 🥅 rápido online + baralho BR, categoria "Sem craques": leilão só com bom jogador + foi profissional
  campo2d?: boolean // 📺 sala online escolhida "📺 2D" pelo dono (20/10): todo jogo da sala aparece no Campo 2D e dura 1:30
  campo2dProximo?: boolean // 📺⚡ 05/11: o DONO trocou 2D ↔ placar rápido no meio da sala — fica guardado aqui e só vira `campo2d` no PRÓXIMO jogo (`viraCampo2D`), nunca no meio de uma partida
  contratosOn?: boolean // 📝 CONTRATOS de jogador ligados NESTA carreira. Só carreira NOVA nasce com true (decisão do Diego) — save antigo fica sem contratos pra sempre (nada muda no meio da carreira de ninguém)
  // 🕴️ AGÊNCIA 2.0 (carreira solo NOVA): o técnico convoca até 22 cartas do
  // ÁLBUM dele pra "ativa" — só elas rendem (mensalidade por categoria + bônus
  // folclórico) e pagam comissão por acontecimento (artilheiro/transação — campeão
  // NÃO paga desde 16/09, ordem do Diego).
  // A renda cai SEMPRE no caixa do 1º clube (decisão do Diego), mesmo dormindo.
  agenciaOn?: boolean // ligada SÓ em carreira solo NOVA (save antigo segue com o empresário clássico)
  agenciaClubeId?: number // clube que recebe a renda da agência (nasce = 1º clube; com 2º clube o dono troca no toggle)
  agenciaDividir?: boolean // 🤝 com 2 clubes: renda da agência meio a meio (moeda ímpar → clube no comando)
  agenciados?: AgCard[] // os até 22 convocados "na ativa" (escolhidos do álbum)
  agenciaEventos?: { season: number; rows: AgEvento[]; eventosDone?: boolean } // eventos PENDENTES da temporada (artilheiro) — pagos na virada
  agenciaFatura?: { season: number; mensal: number; rows: AgEvento[]; total: number } // fatura JÁ PAGA (mensalidades + comissões) — vira o quadro da Cerimônia/aba
  agenciaHist?: Record<string, number> // acumulado por carta (chave name|club|year) — "já te rendeu X nesta carreira"
  // 🪜 ESCADA DE CATEGORIAS (carreira solo NOVA, teste na conta do Diego): cada
  // divisão só negocia certas categorias no leilão — V(estreia)=foi-prof+bom ·
  // D=bom+promessa · C/B=promessa+craque · A=craque+lenda — ATÉ liberar geral
  // (2 temporadas jogadas na Série A). O leilão de reservas funciona desde a 2ª
  // temporada como na carreira normal (compra; venda na 3ª) — só a régua muda.
  escadaOn?: boolean // ligada só em carreira nova de conta liberada (ESCADA)
  escadaLivre?: boolean // true = mercado liberou geral (2 temporadas na A) — vira o jogo normal pra sempre
  escadaTempA?: number // temporadas COMPLETAS jogadas na Série A (conta até 2)
  escadaSubiu?: boolean // já subiu da divisão de estreia (virou profissional)? não tranca de novo se cair
  // 🗺️ GUIA DA CARREIRA (banners de desbloqueio explicado, 13/08): cada chave é um
  // banner que o técnico já fechou (toque em "Entendi!") — nunca mais aparece
  // NESTA carreira. Zera junto com tudo o mais na fundação de carreira nova.
  careerSeen?: Record<string, true>
  // 😓 CONDIÇÃO / GÁS (12/09): temporada em que o clube chegou na Série C — a
  // partir dela o gás vale (ver condicao.ts). Ausente = ainda não ligou. Gravado na
  // VIRADA (CAREER_ADVANCE) ou, pra quem já estava em C/B/A quando a regra chegou,
  // no PLAY_ROUND (com condicaoDesdeR). Não desliga se o clube cair de volta.
  // O gás em si NÃO é guardado: é derivado de careerLineup.
  condicaoDesde?: number
  // 😓 rodada (0-based) a partir da qual o gás CONTA na temporada `condicaoDesde` —
  // só existe quando o clube JÁ ESTAVA em C/B/A na hora em que a regra chegou
  // (liga na próxima rodada, todo mundo em 100%, e rodada passada não muda).
  // Ausente/0 = ligou na virada, conta desde a rodada 0.
  condicaoDesdeR?: number
  // 😓 O CANSAÇO ATRAVESSA A VIRADA (13/09, escolha do Diego). Antes o gás era
  // 100% derivado da temporada em curso e zerava toda virada — com a escada nova
  // (1º–54º inteiro · 55º 😓 · 60º 🥵 · 65º+ 🚑) isso deixaria o gás de enfeite,
  // porque a temporada tem só 38 rodadas. Então na virada o jogo GUARDA aqui como
  // cada jogador do seu elenco terminou, e a temporada nova começa daí.
  // Chave = IDENTIDADE da carta (`nome|clube|ano`), NÃO o id: no leilão as cartas
  // ganham id novo, e é a pessoa que continua cansada. `g` = gás (0-100) · `j` =
  // jogos somados na carreira. Ausente = 100 e 0 (save antigo entra inteiro).
  // ⚽🅰️ `gl` e `as` (18/09) = GOLS e ASSISTÊNCIAS somados do mesmo jeito, pra ficha
  // do jogador mostrar "nesta temporada × no seu clube" (pedido do Diego).
  // ⚠️ São OPCIONAIS de propósito: carreira que já estava rolando não tem esse
  // passado gravado — ninguém nunca guardou —, então esses dois começam do ZERO e
  // contam daqui pra frente. Os jogos continuam certos, porque já vinham.
  // 🔑 E é sempre NO SEU CLUBE: o `guardaCansaco` só anota elenco de humano, nunca
  // de bot, então jogo/gol feito em outro time não entra em lugar nenhum.
  condicaoCarry?: Record<string, { g: number; j: number; gl?: number; as?: number }>
  // 🕵️🏟️ alvo sondado num TIME DE FUNDO (13/09). Esses clubes são adversários de
  // verdade da sua divisão, mas não têm manager nem elenco guardado — o time deles é
  // receita, desenhada na hora. Então a tela manda a carta junto e ela espera aqui até
  // virar lote no leilão de reservas. Some assim que o leilão monta os lotes.
  aliciarFundo?: { cardId: string; clube: string; card: WonCard; squad: WonCard[] }
  // 🔁 RODÍZIO AUTOMÁTICO (13/09, pedido do Diego: *"coloque um botão de troca
  // automática, na qual o preparador informa as coisas e automaticamente se troca,
  // fazendo com que não atrapalhe pro cara ficar mexendo toda hora"*).
  // Ligado = o preparador aplica a MESMA sugestão do botão 🔁 RODIZIAR sozinho, na
  // rodada que ainda vai ser jogada. Continua sendo o jogo do técnico: ele liga e
  // desliga quando quer, vê o time já trocado no campinho ANTES de mandar jogar, e
  // pode desfazer na mão. Nunca entra fake, nunca entra suspenso, nunca entra quem
  // está voltando de lesão — as mesmas travas do botão. Preferência do técnico:
  // NÃO zera entre temporadas.
  condicaoAuto?: boolean
  // 🌱 CRIA DA BASE (contratos): "deixar ir" marcado na janela de renovação;
  // se a saída quebrar o XI, um cria tapa o buraco (sem contrato, invendável).
  contratoRelease?: string[] // ids marcados "deixar ir" na janela atual (consumido no leilão)
  criaNames?: string[] // nomes de cria já usados NESTA carreira (nunca repete)
  criaNews?: { texto: string; nome: string; pos: Sector }[] // historinhas da virada (banner na cerimônia)
  // 🎭 EVENTOS DE JOGADOR (carreira SOLO): no MÁXIMO 1 por temporada — noitada
  // (🍾 baladeiro escolhe: banco 1 jogo ou "escalar assim mesmo" com queda
  // pequena SÓ naquele jogo), expulsão (🟥 pavio-curto, 1-3 rodadas) e lesão
  // (🩹 qualquer um, 1-5 rodadas — MORRE pra sempre com o Departamento Médico).
  // Só dispara se EXISTE reserva na posição (senão vira só manchete de zoeira,
  // nada trava). A suspensão vive em careerLineup (troca na rodada + volta na
  // rodada certa) — a formação NUNCA quebra. Morre na virada da temporada.
  eventoTemporada?: EventoAtivo | null
  eventoManchetes?: EventoManchete[] // manchetes pro jornal (página "Aconteceu na temporada") — últimas ~24
  criaDeEvento?: boolean // 🌱 já subiu algum Cria da Base por FALTA de reserva num evento (noitada/expulsão/lesão) — liga o banner explicando (uma vez só, guia da carreira)
  // 🕴️ BICO DE FOLGA (Guia da Carreira, 13/08): renda extra fixa enquanto o clube
  // tá na Várzea/Série D, a partir da Temporada 3. A escolha fica guardada mesmo
  // fora da janela de elegibilidade (subiu pra C) — reabre sozinha se cair de
  // volta, com o MESMO patrocinador (ideia do Diego: "pede o emprego de volta").
  // 🕴️ Bico de Folga. `esnobou` = já chegou na Série B e largou o bico uma vez;
  // se cair de volta, volta humilde — e ganhando o teto (10), porque já foi gerente.
  /** 🕴️ marca da zeragem única do bico (15/09) — ver zeraBicoUmaVez em store.tsx */
  bicoZeradoV2?: boolean
  /** 🏥💸 marca da DEVOLUÇÃO única das moedas do Departamento Médico (15/09).
   *  A obra saiu do jogo em 12/09 pra virar 😓 condição física + 🏋️ preparador, e na
   *  hora ficou sem reembolso (ordem dele). Ele voltou atrás: *"pode doar de volta p
   *  todos esses"*. Esta marca é o que garante que ninguém receba duas vezes — ela é
   *  gravada MESMO em quem não tinha a obra, pra não varrer o save toda vez que abre. */
  medicoDevolvidoV1?: boolean
  /** quanto foi devolvido agora (só pra tela avisar uma vez; some quando fecha) */
  medicoDevolvido?: number
  /** 🏋️💸 TROCO DO PREPARADOR 👑 LENDA (19/09). Ele baixou o preço de 1.000 pra 800
   *  e mandou devolver a diferença a quem já tinha comprado: *"aumente 200 de moedas
   *  pra quem tem o preparador [👑], igual o time Rei da Bola, porque eu diminuí o
   *  valor de 1000 pra 800"*. Mesma mecânica do reembolso do Dep. Médico: a marca é
   *  gravada ao abrir o save (mesmo em quem não tem preparador nenhum), então ninguém
   *  recebe duas vezes e o save não precisa ser varrido toda vez. */
  preparadorDevolvidoV1?: boolean
  /** quanto de troco entrou agora (só pra tela avisar uma vez; some quando fecha) */
  preparadorDevolvido?: number
  /** 💰 QUAL TEMPORADA JÁ FOI PAGA em cada contrato FIXO, por técnico (15/09).
   *  Master, fornecedor de material e bico passaram a cair no caixa ao APERTAR
   *  "Começar a temporada" (ordem do Diego: *"já deve entrar na hora que ele aperta
   *  pra iniciar a temporada, já de cara"*) — mas o fechamento continua tentando
   *  pagar o que ficou pra trás. Esta marca é o que impede pagar duas vezes e, ao
   *  mesmo tempo, garante que ninguém perca uma parcela na virada do deploy: save
   *  que JÁ tinha começado a temporada não recebeu no início, então recebe no fim;
   *  da temporada seguinte em diante, recebe no início. */
  pagoAdiantado?: Record<number, { master?: number; forn?: number; bico?: number }>
  /** `div` = a divisão em que a carteira foi assinada. É ela que faz o passo do bico
   *  VOLTAR quando o clube sobe ou cai — regra do Diego (15/09): *"o bico, depois de
   *  escolhido, só troca se subir de divisão ou cair"* (é quando o cargo muda de
   *  degrau). Save antigo não tem o campo: aí a divisão de hoje vale como a de origem
   *  e ninguém é incomodado à toa. */
  careerBico?: { brandId: 'vadico' | 'maxjoias' | 'ero' | 'reidastintas'; since: number; esnobou?: boolean; div?: string } | null
  careerDivision: Division | null // modo carreira (solo): divisão atual (null = partida rápida)
  careerOnline?: boolean // sala online no MODO CARREIRA (4 divisões) — diferencia do online "rápido"
  /** 🏢 já comprou SAF alguma vez nesta carreira (23/10, Diego: "se ele comprou, já destrava… mesmo se vender depois") — a 👑 Lenda da Agência fica destravada pra sempre */
  safJaTeve?: boolean
  careerFilial?: {
    team: string; since: number; earned?: number
    titlesAtBuy?: number // 🏢 nº de títulos que o clube JÁ tinha na hora da compra — só o que ele ganhar DEPOIS conta pro valor de venda (não os títulos da vida dele antes de você)
    loanOut?: WonCard[] // jogadores SEUS emprestados PRA SAF (somem do seu elenco, jogam lá) — nº de vagas cresce com a divisão (D=1, C=2, B=3, A=4)
    loanIn?: WonCard[]  // jogadores DA SAF emprestados pra VOCÊ (jogam no seu time)
  } | null // 🏢 SAF (carreira OFFLINE, em teste): clube da Série D comprado — 50% dos prêmios de campanha dele (± em queda) caem no seu caixa
  careerFilials?: Record<number, { team: string; since: number; earned?: number; titlesAtBuy?: number; loanOut?: WonCard[]; loanIn?: WonCard[] }> // 🏢 SAF na carreira ONLINE, por técnico (mgrId → SAF). Offline usa careerFilial (single).
  filialTrimNotice?: number | null // 🏢 aviso: quantos empréstimos voltaram sozinhos na última virada por REBAIXAMENTO (SAF perdeu vaga). Some ao dispensar. null/0 = nada a avisar
  // 🏛️ MULTICLUBES (carreira SOLO, em construção — invisível pro público): 2º clube
  // comprado por 4.000 moedas (só Lenda). Igual à SAF: escolhe um clube EXISTENTE da
  // Série D, que passa a ser seu (herda nome/história, vira sua cor). O não-selecionado
  // DORME (não lista/compra/dá lance). Fase 1 = só a compra.
  // `id` = id do assento do 2º clube (manager independente). Caixa/títulos/estádio/
  // divisão são keyed por id → JÁ separados. Os campos "únicos" do solo (extrato, SAF,
  // patrocínio, agência) NÃO são keyed por id, então guardamos aqui a versão do clube
  // que está DORMINDO — troca no seletor (nada mistura entre os dois).
  multiClube?: {
    team: string; since: number; id: number
    ledger?: LedgerEntry[]; filial?: EscState['careerFilial']
    empresario?: EmpCard[]; empresarioClaims?: string[]
  } | null
  // 🏢➡️⚽ SAF QUE VIRA 2º CLUBE (13/10, só com `saf2Liberado()` — sport.ts). Regras puras em `saf2.ts`.
  // Fica FORA do `multiClube` de propósito: aquele objeto descreve "o clube que dorme" e é refeito a
  // cada troca de comando — guardar coisa do 2º clube lá dentro trocaria de dono na troca.
  saf2?: {
    migrado?: boolean       // já passou pela tela "O jogo mudou" (quem tinha SAF e 2º clube separados)
    semEspera?: boolean     // ficou com a SAF na migração → pode assumir o comando na hora, sem as 10 temporadas
    origemSaf?: boolean     // o 2º clube nasceu da SAF (pagou 2.000 + 4.000). Ausente = 2º clube ANTIGO (venda = maior entre 3.000 e as taças)
    clubeId?: number        // id do assento do 2º clube (o `mine`) a que `tacas`/`aportes` se referem
    tacas?: string[]        // coleção de taças ganhas com o 2º clube (cada tipo uma vez — ver TACAS_SAF2)
    aportes?: number        // soma dos aportes principal → 2º clube (conta como investido)
    transfSeason?: number   // temporada da última transferência de vez entre os dois clubes (1 por janela)
    emprestimos?: { cardId: string; de: number; para: number; season: number }[] // empréstimos entre os SEUS dois clubes (voltam sozinhos na virada)
  }
  multiClubeAtivo?: boolean // true = o 2º clube está no comando (youIdx aponta pra ele); false/undefined = principal ativo
  // 🏛️ MULTICLUBES · cartas GUARDADAS: quando o clube que DORMIA foi campeão (título de
  // divisão e/ou Copa Legends), a carta fica pendente aqui, keyed pelo id do clube (já
  // separado). Ao passar o comando pra ele, o pacote aparece pra você abrir. `copa`
  // distingue a carta da Copa Legends da carta do título (podem cair as duas na mesma
  // temporada = duas entradas).
  multiClubePendingCards?: Record<number, { season: number; copa?: boolean }[]>
  simV?: number // versão da fórmula da simulação: 2+ = teto de elite 1.28 (só vale de temporada NOVA em diante — a que está rolando termina na fórmula em que começou)
  careerPlacements?: Record<string, string> | null // pirâmide: chave do time → divisão ('A'..'D'). Compacto (só a colocação). Atualiza a cada temporada.
  copaDoneSeason?: number // pirâmide: nº da temporada cuja Copa Legends JÁ foi assistida até o fim — ao retomar o save, não re-anima a Copa do zero (mostra direto os campeões/decisão).
  // 🔒 A COPA, DEPOIS DE SORTEADA, NÃO MUDA MAIS (regra do Diego 17/08:
  // "o que aparecer no final, se ele ganhou o título, ele ganha — não importa se
  // substituiu ou não"). A Copa/Supercopa nascem inteiras a partir da FORÇA dos
  // times, e a força do humano vem da escalação. Sem isto, encostar no elenco ou
  // trocar de formação DEPOIS da liga re-sorteava a Copa por baixo e o campeão
  // que você viu na tela podia virar outro (bug do leodiniz85).
  // Congelamos a ESCALAÇÃO que gerou a Copa — assim a Copa inteira (chave,
  // placares, artilheiros, campeão, prêmios e carta) fica idêntica pra sempre, e
  // o técnico segue 100% livre pra mexer no time quando quiser.
  copaXiSeason?: number // temporada cuja escalação da Copa já foi congelada
  calCopaSeason?: number // 📅 24/10: temporada em que a Copa nacional é jogada NAS QUARTAS, no meio da Liga (calendário — só conta do Diego)
  copaXi?: Record<number, string[]> // mgrId → os 11 que entraram na Copa daquela temporada
  botFadigaDesde?: number // 🔁 rival com banco (13/10): 1ª temporada em que os bots cansam (nasce na virada depois de ligar — temporada em andamento nunca muda)
  botCarry?: Record<string, number> // 🔁 gás com que cada carta de BOT terminou a temporada (chave = chaveCarry), igual ao condicaoCarry do humano
  econBotsSeason?: number // 💰 economia dos bots (13/10): a última temporada já paga (trava anti-dobro do toque duplo)
  econBotsRel?: Record<string, { tv: number; bilheteria: number; folha: number; saldo: number; caixa: number; patrocinio?: number }> // 💰 o balanço da última virada de cada clube bot (a Central mostra)
  copaPrizeDone?: Record<string, boolean> // 🌍 Copa do Mundo: chave `${mgrId}:${temporada}` já creditada (+100) — trava anti-perda/anti-dobro no próprio estado do jogo (persiste no autosave), pra o prêmio não sumir se o app fechar entre creditar e marcar "já joguei".
  // 🌍 ESPELHO do mural da Copa do Mundo (Diego 14/08): o mural "de verdade" segue
  // vivendo local (localStorage `llcopa:<seed>`, ver copa-mundo.tsx — motor isolado
  // de propósito, não mexi nisso). Esse campo aqui é só uma CÓPIA que anda junto
  // com o save (nuvem), pra sobreviver a troca de aparelho/limpeza de dados —
  // antes, o título de Copa do Mundo do ranking global só existia no aparelho de
  // origem e sumia se a pessoa trocasse de celular. Mescla com o local, nunca some.
  copaMundoMural?: { season: number; selecao: string; campeao: string; voce: boolean }[]
  // ⚽🅰️🏃 O QUE CADA CARTA FEZ NA COPA DO MUNDO desta temporada (26/09). Chave = a
  // CARTA (nome|clube|ano). Entra na ficha (temporada e "no seu clube"), na Bola de
  // Ouro e na artilharia de todos os tempos. Uma temporada só: a próxima sobrescreve.
  copaMundoStats?: { season: number; linhas: { name: string; club: string; year: number; pais: string; gols: number; ass: number; jogos: number }[] }
  copaRound?: number // 🌐 ONLINE (Diego 11/08): fase da Copa Legends ao vivo AGORA (0=oitavas), sincronizada pelo host — sem isto, cada convidado avançava a fase sozinho no próprio relógio e via um placar diferente do host num F5/reconexão.
  stadiums?: Record<number, import('./estadiodata').StadiumSave> // 🏟️ estádio da carreira por técnico (mgrId): setores, melhorias e investimentos graduais preservados no save.
  careerCopaHonors?: Record<string, number> // 🏆 títulos da Copa (teamKey → nº de Copas) — MESMO contador serve pra Copa Legends E Copa do Brasil (Diego 16/08: "não são coisas novas, só alterou o nome e o formato" — quem já tinha títulos de Copa Legends não perde nada, o histórico é o mesmo, só troca a etiqueta exibida)
  careerSupercopaHonors?: Record<string, number> // 🏆🔵 títulos da SUPERCOPA LEGENDS por time — essa sim é NOVA de verdade, critério próprio no ranking, logo depois da Copa (docs/conceito-copa-brasil.md §7.3)
  // 🧾 O RECIBO DOS SEUS TÍTULOS DE COPA (16/08 — relato "ganhei a Copa do Brasil
  // e não contou"). Lista das TEMPORADAS em que VOCÊ foi campeão. Existe porque
  // um contador solto não sabe se um número está inflado (título contado duas
  // vezes) ou furado (título perdido) — e a "cura" que tentava adivinhar isso
  // APAGAVA título de verdade (medido: 3 Copas viravam 0 só de continuar a
  // carreira). Com a lista, a conta é o tamanho dela: não duplica (a temporada
  // já está lá) e não some (nada apaga a lista).
  careerCopaSeasons?: number[]
  careerSupercopaSeasons?: number[]
  cpuSquads?: Record<string, Card[]> // pirâmide: a "ficha" (elenco guardado) dos times de fundo, por NOME. ⚠️ São 80 (4 divisões × 20) na carreira COM Várzea, que é a de hoje; 60 só no formato antigo, sem Várzea. A pirâmide toda tem 100 vagas: 20 são a sua liga (você + 19) e o resto é fundo. Antes eram recalculados na hora (receita fixa); agora têm MEMÓRIA — 11 fixos que só o mercado mexe (troca), pra negociarem de verdade. Reserva de bot só quando houver mais cartas. Semeado 1x pela receita determinística.
  dinastia?: boolean // modo Dinastia (teste): usa o leilão real; a economia assume após a cerimônia
  dinastiaBudget?: number // orçamento (moedas do clube) que o pregão do Dinastia usa
  dinastiaPaused?: boolean // Dinastia: temporada pausada na JANELA DO MEIO (metade do calendário)
  dinastiaMidUsed?: boolean // Dinastia: já abriu a janela do meio nesta temporada (não reabre)
  careerIntent: boolean // ao ir pro setup, sinaliza que é carreira (não partida rápida)
  /** 🇧🇷 BRASIL OFICIAL (15/11): carreira com clube REAL. Só existe nessa carreira; liga as cartas de `data-oficial.ts`. */
  /** `giro` (19/11): a partir de qual temporada os clubes de FORA (Liberta/Sula/Mundial) sorteiam o elenco de novo todo ano */
  /** Mercado de bots já realizado nesta temporada; não repete gasto ao retomar janela. */
  /** Shared management starts prospectively; old played seasons stay intact. */
  careerManagementSince?: number
  oficialMercadoBotsSeason?: number
  oficialFisica?: { season: number; cal: Record<number, number[]>; clubes?: Record<string, number[]>; copas?: Record<string, import('./carreira-fisica').JogoFisicoOficial> }
  oficial?: { clube: string; desde: number; giro?: number; /** @deprecated Removido ao ler uma antiga bancada local; não afeta partidas. */ forcaInicial?: import('./hierarquia-inicial-carreira').CalibracaoInicial; /** novas inscrições continentais a partir desta temporada */ vagasDesde?: number; /** revisão econômica prospectiva, sem cobrança retroativa */ economiaDesde?: number }
  /** 🏟️ Brasil Oficial: o ESTADUAL de cada temporada, guardado quando termina (campeão, rebaixados e a classificação final —
   *  é dela que saem as vagas da Copa do Brasil do ano seguinte). Gravado no fim (`ESTADUAL_FEITO`): o resultado mostrado nunca
   *  muda depois, mesmo que a escalação mude. */
  /** 🏆 Brasil Oficial: os campeões de cada temporada (Série A e Copa do Brasil) — é deles a Supercopa Rei da temporada seguinte */
  oficialCampeoes?: { temporada: number; serieA: string; serieAVice: string; copa: string; copaVice: string; serieATop?: string[]; liberta?: string; libertaVice?: string; sula?: string; intercontinental?: string; /** 17/11: campeões da C e da D (vaga na 3ª fase da Copa do Brasil seguinte) */ campeaoC?: string; campeaoD?: string }[]
  oficialEstaduais?: { temporada: number; nome: string; campeao: string; vice: string; caem: string[]; classificacao: string[]; /** 🌵 29/11 */ nordeste?: { campeao: string; vice: string }; /** 🏆 07/12: campeão da Supercopa Rei (antes não era guardado) */ supercopaRei?: { campeao: string; vice: string } }[]
  // 🎭 Identidade visual do presidente. Campo opcional para saves antigos e
  // puramente cosmético: não interfere em leilão, nível, dinheiro ou partidas.
  careerPresident?: {
    name: string
    outfit: 'casual' | 'polo' | 'social' | 'terno'
  }
  careerPresidentBase?: import('./presidencia-carreira').PresidenteBaseSave
  careerPresidency?: Record<number, import('./presidencia-carreira').BensPresidencia>
  careerTitles: number // títulos acumulados na carreira atual (qualquer divisão)
  careerTitlesA: number // títulos da SÉRIE A (viram estrelas ⭐ no escudo)
  careerGratisAte?: number // 🔒 27/10: última temporada da carreira GRÁTIS de quem já estava acima da 50 (= temporada da 1ª virada + 10); ver carreira-gratis.ts
  careerRivalCount: number // quantos rivais de leilão (3/5/7/9) na carreira
  careerRivals: CareerRival[] // rivais fixos (vida própria na pirâmide)
  // 🧢 TÉCNICOS da carreira (26/08, em teste na conta do Diego): clube → NOME do
  // técnico (a ficha inteira — categoria/faixa/formações — vem de tecnicos.ts na
  // hora, então atualização de nível pega de graça, igual sincronizaNiveis).
  // Semeado por divisão na primeira visita à área de aliciar; null = clube ficou
  // sem técnico (perdeu no leilão e não havia ninguém livre). Você começa SEM.
  careerTecnicos?: Record<string, string | null>
  // desde QUANDO o técnico atual do clube está lá ({t: temporada, r: rodada}).
  // O efeito dele no MOTOR só vale de r em diante naquela temporada (e inteira
  // nas seguintes) — regra anti-"placar mudou": rodada já simulada nunca muda.
  careerTecnicosDesde?: Record<string, { t: number; r: number }>
  // 🏠 formação DA CASA (regra do Diego 26/08): a formação que o time JÁ USAVA
  // quando o técnico chegou SOMA ao cardápio dele (contratou técnico de 4-4-2
  // jogando 4-3-3 → fica com as duas). Se o técnico já usa a atual, não soma
  // (nada de dobrar). Recalculada a cada contratação. Chave = teamName.
  careerFormacaoExtra?: Record<string, string>
  // 💰 valor de MERCADO do técnico (regra do Diego 27/08 — igual jogador): nasce
  // ZERADO e vira o que pagarem por ele em leilão (bot ou usuário). Salário =
  // valor/10 (entra na folha). Chave = NOME do técnico (o valor segue a pessoa).
  careerTecnicoPago?: Record<string, number>
  // 📝 contrato do SEU técnico: temporada em que ENCERRA (5 anos: compra na T
  // → encerra no fim da T+4). Vencido → aba de renovar junto com os jogadores.
  // Chave = teamName do humano.
  careerTecnicoContrato?: Record<string, number>
  // 🕴️ ex-dono HUMANO de técnico liberado no fim de contrato: quando ALGUÉM
  // contratar esse técnico depois, o ex-dono recupera METADE do preço (regra do
  // Diego 27/08: "deixar ir não paga multa e ainda recupera uma parte").
  // Chave = nome do técnico → teamName do ex-dono. Apaga ao pagar.
  careerTecnicoExDono?: Record<string, string>
  // 🏋️ PREPARADOR FÍSICO (15/09) — clube → `key` do preparador em `preparadores.ts`
  // (faria/pintus/paixao/seirulo). Guardo a CHAVE, não a ficha: preço, salário,
  // benefício e bio saem do catálogo na hora, então acertar um número lá vale pra
  // todo save aberto — mesma ideia do técnico, que guarda só o nome.
  // Ele é quem libera o 🔁 RODIZIAR (e o 👑 libera também o 🤖 AUTOMÁTICO) e faz o
  // banco devolver mais gás por rodada. Sem preparador nada trava: o técnico troca
  // na mão, tocando no jogador, como uma substituição normal.
  careerPreparador?: Record<string, string | null>
  // 📝 contrato do preparador: temporada em que ENCERRA (5 temporadas, igual ao
  // técnico: compra na T → encerra no fim da T+4). Chave = teamName do humano.
  careerPreparadorContrato?: Record<string, number>
  // 🤖 vida dos técnicos dos BOTS: roda no MÁXIMO 1× por temporada e SÓ na
  // rodada 0 (virada) — bot contratar/trocar técnico ou formação no meio da
  // temporada re-simularia rodada já vista e mudaria placar (proibido).
  tecnicosVidaSeason?: number
  // resultado do último leilão de aliciar (transiente, só pra tela contar a história)
  aliciarLog?: { titulo: string; corpo: string; venceu: boolean }
  // 🎯 ALVOS ALICIADOS (v2, 27/08 — a regra que o Diego quis, igual à Dinastia):
  // marcar NÃO tira ninguém do clube. Os marcados viram LOTES que ABREM o
  // próximo leilão de reservas, com lances de verdade (você × rivais × o dono).
  // Ninguém cobriu? O alvo FICA onde está. Técnico por NOME, jogador por cardId.
  aliciarTecnicos?: string[]
  aliciarJogadores?: string[]
  /** 👀 MERCADO (Brasil Oficial, 18/11): de olho DURANTE a temporada em quem fica livre no fim dela. Na janela, a tela do Sondar
   *  transforma isso no sondado de verdade (ALICIAR_MARCAR, com as travas de sempre) e apaga. Jogador vai pela chave da carta
   *  (nome|clube|ano) — o cardId não serve de chave porque muda. */
  /** 🤖 18/11: carreira NOVA (criada com a regra ligada) em que os BOTS têm preparador e pagam técnico/preparador do caixa — a carreira
   *  que já estava rolando fica como era (equilíbrio). O Brasil Oficial tem isso sempre. */
  botComissao?: boolean
  /** 🔨 Brasil Oficial: o leilão em andamento é o de ABERTURA (5 vagas, 1 por posição, pra todos) */
  oficialAbertura?: boolean
  /** 🏀🇺🇸 EUA OFICIAL (19/11): carreira do basquete com UMA das 30 franquias reais, na NBA, sem sobe e desce. `franquia` = a chave
   *  da franquia (a mesma das cartas e do ESCUDOS_NBA). Só existe nessa carreira. */
  euaOficial?: { franquia: string; extras?: Card[] }
  /** 🏀🌍 títulos do EUA Oficial pro ranking global do basquete (20/11): anel 50 · conferência 30 · NBA Cup 25 · melhor campanha 20.
   *  `ultima` = a última temporada já contada (não conta 2×). */
  euaTitulos?: { aneis: number; conferencias: number; copas: number; campanhas: number; temporadas: number; ultima?: number }
  /** 🏀🎓 o Draft do EUA Oficial desta virada (eua-draft.ts): a loteria, a ordem das 30 escolhas (ids) e quem escolheu quem */
  euaDraft?: { temporada: number; fora: number[]; sorteio: number[]; ordem: number[]; idx: number; fase: 'loteria' | 'escolha' | 'feito'; prazo?: number
    picks: { mgrId: number; name: string; club: string; year: number; pos: Sector; auto?: boolean }[] }
  /** 🏀✍️ CONTRATOS do EUA Oficial (eua-agencia.ts): `nome|clube|ano` → a temporada em que o contrato ACABA (no fim dela). */
  euaContratos?: Record<string, number>
  /** 🏀✍️ a Agência livre desta virada: os SEUS contratos que acabaram (`meus`), o que você decidiu, e quem ficou livre (vai pro seu leilão). */
  euaAgencia?: { temporada: number; meus: string[]; decididos: Record<string, 'renova' | 'sai'>; livres: Card[]; botsRenovaram: number; /** quem soltou cada livre (chave → franquia) */ de?: Record<string, string>; /** livres que outra franquia contratou na hora */ assinaram?: { name: string; club: string; year: number; pos: string; de: string; para: string }[]; /** 🔁 a troca desta virada (1 por temporada) */ troca?: { deu: string; recebeu: string; time: string } }
  /** 🏀🏆 a NBA Cup REAL do EUA Oficial: os 6 grupos de 5 e os jogos de grupo desta temporada (eua-cup.ts). O mata-mata é o `nbaCup`. */
  euaCup?: import('./eua-cup').EuaCupEstado
  deOlho?: { tec?: string; jog?: { chave: string; nome: string; clube: string; pos: string } }
  /** 📋 Mercado (21/11, janela nova): ids das SUAS cartas marcadas "pôr à venda" durante a temporada — na virada viram `reserveListed` (pela MESMA regra do listar) e o campo some */
  aVendaMercado?: string[]
  // 🧢 SETOR TÉCNICO (27/08, a forma FINAL — palavras do Diego: "é idêntico ao
  // leilão normal, só vem antes do goleiro; é como uma posição nova apenas"):
  // quando você alicia um técnico, ele vira este lote e o pregão REAL abre com
  // o setor Técnico — mesma tela, mesmo envelope cego, mesmo martelo. Ninguém
  // cobriu? Ele fica onde está. null/ausente = leilão normal de sempre.
  tecLote?: { nome: string; clube: string | null; piso: number } | null
  scorers: ScorerRow[] // artilharia acumulada da temporada
  assists?: AssistRow[] // 🅰️ garçons da temporada no modo RÁPIDO (24/08). Espelho da artilharia; ausente em save antigo = simplesmente não mostra nada.
  scorersPrev?: ScorerRow[] // 🙈 anti-spoiler (liga offline): foto da artilharia ANTES da rodada que está animando — a tela mostra esta até o apito

  seasonNo: number // conta quantas temporadas essa sala/sessão já jogou (revanche)
  // "Reiniciar com novos times" (re-draft): precisa da galera toda online e
  // pronta antes de refazer o leilão. restartPending liga o painel de espera;
  // restartReady junta os ids que já confirmaram "estou pronto".
  restartPending: boolean
  restartReady: number[]
  // desempate de lances (ver TieBreak). tiebreakPending é host-only (não vaza
  // no broadcast — mantém o re-lance cego, igual pendingEnvelopes).
  tiebreaks: TieBreak[]
  tiebreakIdx: number
  tiebreakPending: Record<number, number> // mgrId -> valor do re-lance
  // rivalidade de clássicos (só entre humanos): chave "aVb" com a<b (ids de
  // técnico) -> [vitórias de a, vitórias de b, empates]. Acumula ao longo das
  // temporadas da mesma sala.
  rivalries: Record<string, [number, number, number]>
}
