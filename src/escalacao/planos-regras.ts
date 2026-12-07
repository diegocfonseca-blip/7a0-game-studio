// ─── 💳 PLANOS V2 (08/10, Diego) — as REGRAS num lugar só ─────────────────────
//
// Gratuito · ⭐ Craque completo R$ 12,90/mês (era 9,90 até 09/10) · 🖋 Batismo Lenda R$ 69,90 · 🖋✨ Batismo Plus R$ 89,90 (era 79,99 até 13/10, Diego: "Plus passa a custar 89").
// Não existe mais Craque/Lenda avulso nem passe trimestral. Quem comprou o antigo FICA com tudo.
//
// Este arquivo é PURO (sem banco, sem React): a tela, o reducer e a trava `npm run planos` leem as
// mesmas funções — regra de ouro contra botão mudo (19/09). O banco tem a CÓPIA da mesma régua em
// `esc_direitos_de` (supabase/migrations/20261008230000_planos_v2_direitos.sql); mudou aqui, muda lá.
//
// As três camadas ficam SEPARADAS e nunca se misturam:
//   • LEGADO: o tier de sempre (user_colors / lista FOUNDERS), fundador, sócio. Nunca vence.
//   • ASSINATURA: o Craque mensal. Vence sozinho na data; ao vencer some SÓ o que veio dela.
//   • BATISMO: antigo (esc_socios origem 'batismo') ou novo (Lenda/Plus). Pra sempre.

export type TierCor = 'bege' | 'verde' | 'roxo' | 'prata' | 'ouro'

/** 💰 preços — o único lugar com número de plano no jogo */
export const PRECOS = {
  craqueMensal: 9.9, // 💰 14/10 (Diego: "coloca 9,90 o valor mensal"). Era 12,90 de 09/10 a 13/10.
  batismoLenda: 79.9, // 💰 14/10 (Diego): Batismo 79,90 (era 69,90); Batismo Lenda segue 89,90
  batismoPlus: 89.9,
} as const

/** 💳 14/10 (Diego): PLANOS DE UMA VEZ SÓ, a vitrine que o PÚBLICO vê. Sai o Sócio (mensal); o Batismo Lenda passa a
 *  se chamar 🖋️ FUNDADOR (o único que ganha número de fundador daqui pra frente — quem já tem número fica com ele).
 *  Subir de plano = paga só a DIFERENÇA entre os preços de hoje (`precoSubida`). */
/** 17/10 (Diego): Lenda caiu de 49,90 pra 44,90 — as subidas se ajustam sozinhas (diferença + R$ 5). */
// 26/10 (loja nova, mockup `loja-craque-mensal-lenda-vez.png`): 👑 Lenda 44,90 → 59,90. O ⭐ Craque de 29,90 NÃO é mais vendido (o
// Craque virou mensal, `MENSAIS`), mas o 29,90 continua aqui porque é a base da diferença de quem JÁ tem o Craque de uma vez.
// No banco: `esc_mp_preco` (mesmos números) — mudou aqui, muda lá.
export const PRECOS_UNICO = { craque: 29.9, lenda: 59.9, batismo: 79.9, fundador: 99.9 } as const
/** o Lenda custava 44,90 até 26/10: quem comprou nesse preço sobe pela diferença de 44,90 (banco: `esc_mp_preco`, atual = 2) */
export const LENDA_PRECO_ANTIGO = 44.9
/** ⭐📅 26/10: os DOIS Craques mensais, no Pix recorrente da Vendria. Quem libera é o webhook (`esc_vendria_aplica`), pelo VALOR. */
export const MENSAIS = {
  craque_salas: { preco: 9.9, link: 'https://app.vendria.com.br/c/5NdmF6I4FEuAFrhelEWUS0Ttft_aMNbG' },
  craque_completo: { preco: 15.9, link: '' }, // 💰 07/12 (Diego: "coloque o plano mensal do Lenda pra 15,90"). Era 16,90 desde 03/12; quem já assina mantém o valor.
} as const
export type PlanoUnico = keyof typeof PRECOS_UNICO
/** 💛 PLANO DUPLO (16/10, Diego): 2 do MESMO plano — um pra quem paga, outro de presente — num Pix só, com 10% a menos
 *  (arredondado pro ,90). A MESMA tabela mora no banco (`esc_mp_preco_ref`, ref 'd-<id do presente>'): mudou aqui, muda lá. */
export const PRECOS_DUPLO: Record<PlanoUnico, number> = { craque: 53.9, lenda: 107.9, batismo: 143.9, fundador: 179.9 } // 26/10: Lenda 2×59,90 −10%
/** 💰 14/10 (Diego): *"todo usuário que tem um plano e quer passar pra um novo teria que pagar pelo menos 5 reais a mais"*.
 *  Subir de plano = a diferença + R$ 5. */
export const TAXA_SUBIDA = 5
/** Batismo → Fundador: preço fixo (no banco: `esc_mp_preco`, mudou aqui, muda lá) */
export const SUBIDA_BATISMO_FUNDADOR = 29.9
/** quanto custa chegar em `alvo` pra quem já tem `atual` (nunca negativo; o mesmo plano ou um menor = 0) */
export function precoSubida(alvo: PlanoUnico, atual: PlanoUnico | null): number {
  // 17/10 (Diego): *"qm já é batismo pra passar p ser fundador aumente de 25 pra 29,90"* — a única subida com preço fixo.
  if (atual === 'batismo' && alvo === 'fundador') return SUBIDA_BATISMO_FUNDADOR
  // (quem tem o Lenda comprou a 44,90 — até 26/10 todos; a tela usa essa base, o banco confere pelo pedido pago)
  const dif = PRECOS_UNICO[alvo] - (atual === 'lenda' ? LENDA_PRECO_ANTIGO : atual ? PRECOS_UNICO[atual] : 0)
  if (dif <= 0) return 0
  return Math.round((dif + (atual ? TAXA_SUBIDA : 0)) * 100) / 100
}
/** o plano que a pessoa já tem, lido dos direitos do banco + o tier (prata = Craque · ouro = Lenda) */
export function planoAtual(d: { batismoPlano: 'antigo' | 'lenda' | 'plus' | null } | null, tier: TierCor | null | undefined): PlanoUnico | null {
  if (d?.batismoPlano === 'plus') return 'fundador'
  if (d?.batismoPlano) return 'batismo'
  if (tier === 'ouro') return 'lenda'
  if (tier === 'prata') return 'craque'
  return null
}

/** 💳 o plano PAGO PRA SEMPRE (pra preço e subida): o ⭐ Craque mensal NÃO conta — quem assina paga o preço cheio no Pix, igual ao
 *  banco (`esc_plano_rank_fixo`). Pra saber o que a pessoa GANHA (personagem, clã…), continua `planoAtual`. */
export function planoFixo(d: Direitos | null, tier: TierCor | null | undefined): PlanoUnico | null {
  if (d?.mensalPlano) return planoAtual(d, d.craqueAtivo || d.batismo ? 'ouro' : d.tierLegado)
  return planoAtual(d, tier)
}

/** "R$ 12,90" / "R$ 12.90" */
export function precoTxt(v: number, en = false): string {
  return `R$ ${v.toFixed(2).replace('.', en ? '.' : ',')}`
}

// 🏟️ LIMITES DE SALA — centralizados pra o Diego decidir depois (ordem de 08/10: "não inventar cotas,
// não reduzir tamanho, não prometer ilimitado"). Os números são os MESMOS de antes; só mudaram de casa.
export const LIMITES_SALA = {
  /** técnicos numa sala normal (a tabela tem 20; o que falta vira bot) */
  jogadores: 20,
  /** ⭐ Só Champions */
  jogadoresChampions: 36,
  /** ligas que cada pessoa pode CRIAR (entrar não tem limite) */
  ligasPorPessoa: 5,
  /** salas rápidas abertas ao mesmo tempo por pessoa */
  rapidasAbertas: 2,
  /** modos que só um dono PAGANTE cria. Quem entra nunca paga. A sala rápida NÃO está aqui:
   *  restringir a criação grátis não foi autorizado (08/10) — só como proposta. */
  modosPagos: ['liga', 'carreira', 'elenco'] as const,
}
export type ModoSala = 'rapido' | 'liga' | 'carreira' | 'elenco' | 'mundo'

/** o que o banco devolve em `esc_meus_direitos()` (já lido e com tipos certos) */
export interface Direitos {
  tierLegado: TierCor | null
  fundador: boolean
  socioAtivo: boolean
  batismo: boolean
  batismoPlano: 'antigo' | 'lenda' | 'plus' | null
  plus: boolean
  craqueAtivo: boolean
  craqueAte: string | null
  craqueCancelada: boolean
  /** ⭐📅 26/10: Craque MENSAL da Vendria ativo (Salas 9,90 · Completo 14,90) — o banco só manda quando o mês está pago */
  mensalPlano: 'craque_salas' | 'craque_completo' | null
  mensalAte: string | null
  mensalCancelada: boolean
  /** a cor/tier na tela (o maior entre o antigo e o que a assinatura/batismo dá) */
  tier: TierCor | null
  manual: boolean
  /** pode CRIAR sala de modo pago */
  salasPagas: boolean
  /** carreira nova sobe pra nuvem */
  pago: boolean
  /** pedido do mensal esperando o Diego (a pessoa deixou o WhatsApp) */
  pedido: { status: 'novo' | 'link_enviado'; criadoEm: string } | null
}

const TIERS: TierCor[] = ['bege', 'verde', 'roxo', 'prata', 'ouro']
const ehTier = (t: unknown): t is TierCor => typeof t === 'string' && (TIERS as string[]).includes(t)

/** lê a resposta crua do banco sem confiar em nada (campo faltando = não tem) */
export function lerDireitos(raw: unknown): Direitos | null {
  if (!raw || typeof raw !== 'object') return null
  const r = raw as Record<string, unknown>
  const b = (k: string) => r[k] === true
  const plano = r.batismo_plano
  const ped = r.pedido as Record<string, unknown> | null | undefined
  return {
    tierLegado: ehTier(r.tier_legado) ? r.tier_legado : null,
    fundador: b('fundador'),
    socioAtivo: b('socio_ativo'),
    batismo: b('batismo'),
    batismoPlano: plano === 'antigo' || plano === 'lenda' || plano === 'plus' ? plano : null,
    plus: b('plus'),
    craqueAtivo: b('craque_ativo'),
    craqueAte: typeof r.craque_ate === 'string' ? r.craque_ate : null,
    craqueCancelada: b('craque_cancelada'),
    mensalPlano: r.mensal_plano === 'craque_salas' || r.mensal_plano === 'craque_completo' ? r.mensal_plano : null,
    mensalAte: typeof r.mensal_ate === 'string' ? r.mensal_ate : null,
    mensalCancelada: b('mensal_cancelada'),
    tier: ehTier(r.tier) ? r.tier : null,
    manual: b('manual'),
    salasPagas: b('salas_pagas'),
    pago: b('pago'),
    pedido: ped && (ped.status === 'novo' || ped.status === 'link_enviado') ? { status: ped.status, criadoEm: String(ped.criado_em ?? '') } : null,
  }
}

/**
 * 🎨 o tier que a pessoa VÊ. `legado` é o de sempre (banco ou lista do código). A assinatura ativa e o
 * batismo sobem pra ouro (o Craque completo traz o visual premium do antigo Lenda); quando a assinatura
 * vence, volta pro legado — nada do que foi comprado antes some.
 * Se o banco não respondeu (`d` nulo), fica o legado: o jogo nunca TIRA nada por falta de rede.
 */
export function tierEfetivo(legado: TierCor | null | undefined, d: Direitos | null): TierCor | null {
  if (d && (d.craqueAtivo || d.batismo || d.mensalPlano === 'craque_completo')) return 'ouro'
  // 03/12: Salas continua prata. Completo vira Lenda; o identificador e os contratos antigos ficam intactos.
  if (d?.mensalPlano && legado !== 'ouro') return 'prata'
  return legado ?? null
}

/** 🎮 Modo Manual: o selo `manual` antigo, Craque/Lenda antigo, assinatura, batismo ou ⭐ Craque COMPLETO mensal.
 *  ⚠️ `legado` é o tier COMPRADO (banco/lista), nunca o da tela: o ⭐ Craque Salas mensal pinta prata mas NÃO tem Manual. */
export function temManual(legado: TierCor | null | undefined, manualCol: boolean, d: Direitos | null): boolean {
  if (manualCol || legado === 'prata' || legado === 'ouro') return true
  return !!d && (d.manual || d.craqueAtivo || d.batismo || d.mensalPlano === 'craque_completo')
}

/**
 * 🏟️ pode CRIAR sala desse modo? Sala rápida/Copa do Mundo: sempre (é grátis). Modo pago: só com
 * direito pago — assinatura, batismo, ou qualquer direito antigo (Craque/Lenda permanente, fundador,
 * sócio em dia). Sem resposta do banco, vale o legado do aparelho (prata/ouro ou batismo antigo),
 * que é o que a pessoa já tinha antes desta mudança.
 */
export function podeCriarModo(modo: ModoSala, legado: TierCor | null | undefined, d: Direitos | null, barao = false): boolean {
  if (!(LIMITES_SALA.modosPagos as readonly string[]).includes(modo)) return true
  if (d) return d.salasPagas
  return legado === 'prata' || legado === 'ouro' || barao
}

/** 🚪 entrar numa sala de QUALQUER modo: convidado nunca paga (ordem de 08/10). O que segura um modo
 *  em construção (Carreira Online, Bafo) é a liberação do modo, não o plano. */
export function podeEntrarModo(_modo: ModoSala): boolean { return true }

/** 💾 fichas de carreira: grátis 1 · Craque (antigo) 2 · Lenda/Craque completo/batismo 4 */
export function fichasDoPlano(tier: TierCor | null | undefined, barao: boolean): number {
  if (barao || tier === 'ouro') return 4
  if (tier === 'prata') return 2
  return 1
}

/** 🎤 o canto da torcida e a 🚁 gala única são do Plus (a arte/áudio é produzida caso a caso) */
export function temExtrasPlus(d: Direitos | null): boolean { return !!d && d.plus }

/** a frase da situação do mensal pra mostrar na tela ("ativo até 08/11", "cancelado, vale até…") */
export function situacaoCraque(d: Direitos | null, agora = Date.now()): 'nunca' | 'ativo' | 'cancelado_no_prazo' | 'vencido' {
  if (!d || !d.craqueAte) return 'nunca'
  const ate = Date.parse(d.craqueAte)
  if (!(ate > agora)) return 'vencido'
  return d.craqueCancelada ? 'cancelado_no_prazo' : 'ativo'
}

/** WhatsApp: só dígitos, 10 a 15 (o banco confere de novo) */
export function whatsappValido(txt: string): string | null {
  const n = txt.replace(/\D/g, '')
  return n.length >= 10 && n.length <= 15 ? n : null
}

/** 🏆📋 05/11 (Diego): quantas ligas a pessoa pode CRIAR, de CADA tipo (Liga da Turma e Liga Draft contam separado).
 *  Sem plano = 0 (só entra, 1 de cada por vez) · ⭐ Craque Salas mensal = 2 · qualquer plano acima (Craque Completo, Craque
 *  antigo, Lenda, Batismo, Fundador, sócio) = 3. ENTRAR é ilimitado pra quem paga. Quem já criou mais fica com todas — o teto
 *  só barra a liga NOVA. `legado` = tier COMPRADO (banco/lista), nunca o da tela. */
export function limiteCriarLigas(legado: TierCor | null | undefined, d: Direitos | null): number {
  const acimaDoSalas = legado === 'prata' || legado === 'ouro' || !!d && (d.craqueAtivo || d.batismo || d.fundador || d.socioAtivo || d.mensalPlano === 'craque_completo')
  if (acimaDoSalas) return 4 // 06/11 (Diego: "aumente pra cria 3 e cria 4"): era 3
  if (d?.mensalPlano === 'craque_salas') return 3 // era 2
  return 0
}
