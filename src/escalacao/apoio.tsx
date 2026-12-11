// ── APOIO: benefícios visuais de quem apoia o projeto (só cosmético, nunca
// vantagem em campo). Cada conta pode ter um "tier" que define a COR do time
// em todo o jogo + o selo (emoji pequeno) ao lado do nome.
// Por enquanto a lista vive aqui no código (contas fundadoras); depois migra
// pra tabela user_colors no Supabase, aí outros jogadores também enxergam.
import { useEffect, useState } from 'react'
import { registraNomesSemEscudo } from './mimos' // 🛡️📧 escudo de batismo só pelo e-mail (02/11)
import { supabase } from '../lib/supabase'
import { tr } from './lang' // 🌐 BR/EN (12/09)
import { lerDireitos, tierEfetivo, temManual, type Direitos } from './planos-regras'
import { buscaVitrine, medalhaDaPos } from './vitrine-dados' // 🥇 medalha da semana (13/10)
import { pagando } from './conta-vez' // 💳 30/10: voltou de pagar → relê o plano

export type ApoioTier = 'bege' | 'verde' | 'roxo' | 'prata' | 'ouro'

export interface ApoioPerk {
  tier: ApoioTier
  selo: string        // emoji ao lado do nome ('' = sem selo — bege e verde)
  solid: string       // cor sólida do time (chips, nomes, molduras)
  light: string       // fundo claro da faixa/linha nas tabelas
  holo: number        // intensidade do brilho (0 = sem brilho)
  grad: string        // degradê CSS — o MESMO visual da carta da categoria
  svgFull: [string, string]  // estádio: setor 100% (topo → base)
  svgPart: [string, string]  // estádio: setor em construção
}

export const APOIO_PERKS: Record<ApoioTier, ApoioPerk> = {
  bege:  { tier: 'bege',  selo: '',   solid: '#B2A583', light: '#EFE9D6', holo: 0,
           grad: 'linear-gradient(160deg,#DBD1B5,#CBBF9E 55%,#B2A583)', svgFull: ['#DBD1B5', '#B2A583'], svgPart: ['#cbbf9e', '#948967'] },
  // 🫥 selo INVISÍVEL (pedido do Diego 17/08 — "sem emoji"): sem NENHUM sinal
  // no nome, os outros jogadores não têm como saber a cor de quem não é a
  // própria conta — o jogo não consulta o banco pra isso, lê um sinalzinho
  // junto do nome (mesmo esquema de ⭐💎👑). Verde nasceu sem selo (junto do
  // bege); agora ganha o caractere U+2063 (SEPARADOR INVISÍVEL) — funciona
  // igual aos outros selos pro jogo detectar, mas não aparece NADA na tela.
  // Não muda nada de sócio/plano/preço.
  verde: { tier: 'verde', selo: '⁣', solid: '#2E9E5B', light: '#CBEFD7', holo: 0,
           grad: 'linear-gradient(160deg,#41C07A,#2E9E5B 55%,#1E7A45)', svgFull: ['#41C07A', '#1E7A45'], svgPart: ['#2fa85c', '#15612f'] },
  roxo:  { tier: 'roxo',  selo: '💎', solid: '#8B5CF6', light: '#E4D6FB', holo: 0.3,
           grad: 'linear-gradient(160deg,#C9A9FF,#8B5CF6 52%,#5B2FB0)', svgFull: ['#C9A9FF', '#7C3AED'], svgPart: ['#a98be0', '#5B2FB0'] },
  prata: { tier: 'prata', selo: '⭐', solid: '#8E9BAB', light: '#E9EDF2', holo: 0.5,
           grad: 'linear-gradient(160deg,#F4F7FB,#CBD4DE 52%,#9BA7B5)', svgFull: ['#F4F7FB', '#9BA7B5'], svgPart: ['#cfd6de', '#7d8896'] },
  ouro:  { tier: 'ouro',  selo: '👑', solid: '#C9A227', light: '#F6E9C0', holo: 0.75,
           grad: 'linear-gradient(160deg,#FFE79A,#FFC400 40%,#E8A200 70%,#FFDD70)', svgFull: ['#ffd85a', '#e09e00'], svgPart: ['#e6c766', '#a67c00'] },
}

// 🎨 COR ADICIONAL (02/11, Diego — mockup scripts/mockups/cor-adicional.png): R$ 14,90 cada, pra sempre, só pra quem TEM
// PLANO (⭐ Craque / 👑 Lenda pra cima). Dourado, prata e bege são do PLANO e o preto é reservado: nenhum deles está aqui.
// A cor é SÓ visual: o `tier` do perk continua o do plano (Manual, salas, tudo igual) — só troca degradê/cor/brilho.
// 🔒 Como os OUTROS sabem: uma MARCA INVISÍVEL por cor viaja no nome (igual ao selo invisível do verde), e só vale junto do
// ⭐/👑 (sem plano, a marca é ignorada). O stripEmoji arranca essas marcas de nome digitado — ninguém se pinta sozinho.
export type CorExtra = 'roxo' | 'verde' | 'rosa' | 'azul' | 'vermelho' | 'laranja' | 'turquesa'
export interface CorExtraInfo { nome: string; en: string; emoji: string; marca: string; solid: string; light: string; grad: string; svgFull: [string, string]; svgPart: [string, string] }
export const CORES_EXTRA: Record<CorExtra, CorExtraInfo> = {
  roxo:     { nome: 'Roxo', en: 'Purple', emoji: '💜', marca: '\u2061', solid: '#7C3AED', light: '#E4D6FB', grad: 'linear-gradient(160deg,#D9C2FF,#8B5CF6 45%,#5B2FB0 75%,#C9A9FF)', svgFull: ['#C9A9FF', '#5B2FB0'], svgPart: ['#a98be0', '#4a2590'] },
  verde:    { nome: 'Verde', en: 'Green', emoji: '💚', marca: '\u2062', solid: '#16A34A', light: '#D6F5DE', grad: 'linear-gradient(160deg,#8FF0AE,#22C55E 40%,#0E9B45 70%,#6FE39A)', svgFull: ['#5FE08A', '#12833B'], svgPart: ['#4bc873', '#0e6630'] },
  rosa:     { nome: 'Rosa', en: 'Pink', emoji: '🩷', marca: '\u2064', solid: '#DB2777', light: '#FCE0EE', grad: 'linear-gradient(160deg,#FFC2E2,#EC4899 45%,#B0246E 75%,#FF9ECF)', svgFull: ['#FF9ECF', '#B0246E'], svgPart: ['#e98bbb', '#8c1c58'] },
  azul:     { nome: 'Azul', en: 'Blue', emoji: '💙', marca: '\u206A', solid: '#2563EB', light: '#DCE9FF', grad: 'linear-gradient(160deg,#B9DBFF,#3B82F6 45%,#1D4FB8 75%,#8EC2FF)', svgFull: ['#8EC2FF', '#1D4FB8'], svgPart: ['#7aa9e0', '#173f93'] },
  vermelho: { nome: 'Vermelho', en: 'Red', emoji: '❤️', marca: '\u206B', solid: '#DC2626', light: '#FDE0DC', grad: 'linear-gradient(160deg,#FFB3A8,#E8503A 45%,#A8261A 75%,#FF8C7A)', svgFull: ['#FF8C7A', '#A8261A'], svgPart: ['#e07a6a', '#861e14'] },
  laranja:  { nome: 'Laranja', en: 'Orange', emoji: '🧡', marca: '\u206C', solid: '#EA580C', light: '#FFE6CC', grad: 'linear-gradient(160deg,#FFD6A0,#F97316 45%,#B9500B 75%,#FFB46B)', svgFull: ['#FFB46B', '#B9500B'], svgPart: ['#e09a55', '#934009'] },
  turquesa: { nome: 'Turquesa', en: 'Turquoise', emoji: '🩵', marca: '\u206D', solid: '#0D9488', light: '#D2F7F2', grad: 'linear-gradient(160deg,#B5FFF4,#14B8A6 45%,#0B7C70 75%,#7DEEDD)', svgFull: ['#7DEEDD', '#0B7C70'], svgPart: ['#69d3c3', '#085f56'] },
}
export const COR_EXTRA_PRECO = 14.9
const COR_POR_MARCA = new Map(Object.entries(CORES_EXTRA).map(([k, v]) => [v.marca, k as CorExtra]))
/** a cor comprada que viaja no nome (null = nenhuma) */
export function corExtraDoNome(n: string): CorExtra | null {
  for (const ch of n) { const c = COR_POR_MARCA.get(ch); if (c) return c }
  return null
}
/** o perk do PLANO vestido com a cor comprada (o tier e o selo não mudam). Só vale em quem tem plano (prata/ouro). */
export function vesteCor(p: ApoioPerk, c: CorExtra | null): ApoioPerk {
  if (!c || (p.tier !== 'prata' && p.tier !== 'ouro')) return p
  const k = CORES_EXTRA[c]
  return { ...p, solid: k.solid, light: k.light, grad: k.grad, svgFull: k.svgFull, svgPart: k.svgPart, holo: Math.max(p.holo, 0.75) }
}
/** atalho pros leitores de selo: perk do plano (lido do nome) + a cor comprada que vem no mesmo nome */
export function comCorDoNome(p: ApoioPerk | null, n: string): ApoioPerk | null { return p ? vesteCor(p, corExtraDoNome(n)) : p }
// as MINHAS cores (do banco; nunca do aparelho — trocar de celular não perde nada)
let minhasCores: CorExtra[] = []
let corAtiva: CorExtra | null = null
async function fetchCores(email: string) {
  try {
    const { data, error } = await supabase.rpc('esc_minhas_cores')
    if (myEmail !== email || error) return
    const d = (data ?? {}) as { cores?: string[]; ativa?: string | null }
    minhasCores = (d.cores ?? []).filter((c): c is CorExtra => c in CORES_EXTRA)
    corAtiva = d.ativa && d.ativa in CORES_EXTRA ? d.ativa as CorExtra : null
    avisaDireitos()
  } catch { /* sem banco: fica a cor do plano */ }
}
export function minhasCoresExtra(): { cores: CorExtra[]; ativa: CorExtra | null } { return { cores: minhasCores, ativa: corAtiva } }
export function recarregaCores(): void { if (myEmail) void fetchCores(myEmail) }
/** 🧪 SÓ a bancada (scripts/teste-cor) — o app NUNCA chama */
export function _bancadaCores(cores: CorExtra[], ativa: CorExtra | null): void { minhasCores = cores; corAtiva = ativa }
/** escolhe qual usar (null = a cor do plano). Vale na PRÓXIMA sala/tela que montar o nome. */
export async function usarCorExtra(c: CorExtra | null): Promise<boolean> {
  try {
    const { data, error } = await supabase.rpc('esc_cor_usar', { p_cor: c })
    if (error || data !== true) return false
    corAtiva = c; avisaDireitos(); return true
  } catch { return false }
}
/** a marca invisível da MINHA cor (só se eu tenho plano e escolhi uma) */
function minhaMarcaCor(tier: ApoioTier | null | undefined): string {
  return corAtiva && (tier === 'prata' || tier === 'ouro') ? CORES_EXTRA[corAtiva].marca : ''
}

// 🟢 VERDE BRILHANTE DE LENDA — pele especial (só cosmética): tudo do tier OURO
// (selo 👑, brilho holo 0.75, Modo Manual…), mas com o degradê/cor VERDE no MESMO
// capricho do dourado. Usada SÓ na carreira offline pra contas do CAREER_GREEN
// (pedido do Diego). Em todo o resto (online, rápido…) a conta segue ouro normal.
const VERDE_LENDA: ApoioPerk = {
  tier: 'ouro', selo: '👑', solid: '#1B9E4B', light: '#D6F5DE', holo: 0.75,
  grad: 'linear-gradient(160deg,#8FF0AE,#22C55E 40%,#0E9B45 70%,#6FE39A)', svgFull: ['#5FE08A', '#12833B'], svgPart: ['#4bc873', '#0e6630'],
}
// contas que veem o VERDE DE LENDA só na carreira offline (senão, ouro normal).
const CAREER_GREEN = new Set<string>(['feehcamp11@gmail.com'])
// 🎨 "contexto de cor": a carreira OFFLINE liga isto (setCareerColorCtx) enquanto a
// tela está montada; fora dela fica null. É o que faz o verde valer SÓ lá.
let careerColorCtx: 'offline' | null = null
export function setCareerColorCtx(v: 'offline' | null) { careerColorCtx = v }

// contas fundadoras / apoios aplicados à mão (email → tier). O criador do jogo
// entra com tudo do tier máximo — menos o batismo de clube, que é só dos apoiadores.
const FOUNDERS: Record<string, ApoioTier> = {
  'igormarquesn99@gmail.com': 'ouro', // 👑 Lenda — todo batismo já nasce sócio + fundador (regra 17/08); Milhaça FC (24/08)
  'diego.c.fonseca@gmail.com': 'ouro',
  'willian.chagass@outlook.com': 'ouro',
  'gabrielcunico1909@gmail.com': 'ouro',
  'davidsccp16@gmail.com': 'prata', // ⭐ Craque (pago) — cor/selo prata + Modo Manual
  'daviddmartinsff11m@gmail.com': 'prata', // ⭐ Craque — cor/selo prata + Modo Manual
  'victorcarvalhoalves@hotmail.com': 'prata', // ⭐ Craque — cor/selo prata + Modo Manual
  'victorreservauso@gmail.com': 'prata', // ⭐ Craque — cor/selo prata + Modo Manual
  'venturakaua2@gmail.com': 'prata', // ⭐ Craque — cor/selo prata + Modo Manual
  'luancamposreal@hotmail.com': 'prata', // ⭐ Craque — cor/selo prata + Modo Manual
  'juniormelocdm@hotmail.com': 'prata', // ⭐ Craque — cor/selo prata + Modo Manual
  'lipeh_95@hotmail.com': 'ouro', // 👑 Lenda (pago) — tudo do ouro, SEM fundador (não entra no FUNDADOR_N) (era Craque, subiu pra Lenda) (12/08)
  'pedronovikoff27@gmail.com': 'prata', // ⭐ Craque (pago) — cor/selo prata + Modo Manual (p9koff) (11/08)
  'nevesgabriel95@gmail.com': 'ouro', // 👑 Lenda (pago) — tudo do ouro + FUNDADOR + batismo (Desportivo Montreal, homenagem à filha Maitê) (11/08)
  'valentinnavitoria165@gmail.com': 'prata', // ⭐ Craque (pago) — cor/selo prata + Modo Manual
  'mmmartins246@gmail.com': 'ouro', // 👑 Lenda (pago) — tudo do ouro + FUNDADOR (era Craque, subiu pra Lenda)
  'feeriibeiro25@gmail.com': 'prata', // ⭐ Craque — cor/selo prata + Modo Manual
  'jorgericardo777@gmail.com': 'ouro', // 👑 Lenda (pago) — tudo do ouro + FUNDADOR + batismo (Leão da Estradinha, ex-Império Samambaia, ex-Cuiabagre; rebatismo 23/08, homenagem ao Rio Branco-PR)
  'dasilva1227br@gmail.com': 'ouro', // 👑 Lenda (pago) — tudo do ouro + FUNDADOR
  'davisantana1312@gmail.com': 'ouro', // 👑 Lenda (pago) — tudo do ouro + FUNDADOR + batismo (Bicho da Seda 🦋 — CORREÇÃO FINAL 10/08: a mariposa/Palmeiras são do Davi)
  'ambielvictor@gmail.com': 'ouro', // 👑 Lenda (pago) — tudo do ouro + FUNDADOR
  'cesar.verissimo27@gmail.com': 'ouro', // 👑 Lenda (pago) — tudo do ouro + FUNDADOR nº3. Batismo ComVerissimo FC (Série D, plano 🖋 Fundador, sócio nº73, 15/10) — mantém o nº3 (quem já tem número fica com ele)
  'denilson.stifler10@gmail.com': 'ouro', // 👑 Lenda (pago) — tudo do ouro + FUNDADOR + batismo Xurupitas FC (o porco 🐷, Palmeiras de coração; nome bate com o "Xurupitas" que ele já usa no ranking)
  'filipeabraaodasilva@gmail.com': 'ouro', // 👑 Lenda (pago) — tudo do ouro, SEM fundador (não entra no FUNDADOR_N)
  'taylorsenachek2@gmail.com': 'ouro', // 👑 Lenda (pago) — tudo do ouro + FUNDADOR
  'pedrohmbispo@gmail.com': 'ouro', // 👑 Lenda (pago) — tudo do ouro + FUNDADOR
  'wandersonosantos@hotmail.com': 'ouro', // 👑 Lenda (pago) — tudo do ouro + FUNDADOR
  'rodriguinhobettiojr@gmail.com': 'ouro', // 👑 Lenda (pago) — tudo do ouro + FUNDADOR
  'guilhermevictor539@gmail.com': 'ouro', // 👑 Lenda (pago) — tudo do ouro + FUNDADOR + batismo (Nightfull FC)
  'lipegmd@icloud.com': 'ouro', // 👑 Lenda (pago) — tudo do ouro + FUNDADOR
  'diogoluz2309@gmail.com': 'ouro', // 👑 Lenda (pago) — tudo do ouro + FUNDADOR
  'msb102010@hotmail.com': 'ouro', // 👑 Lenda (pago) — tudo do ouro + FUNDADOR + batismo (Murriz FC)
  'ofc.toka10@gmail.com': 'ouro', // 👑 Lenda (pago) — tudo do ouro + FUNDADOR + batismo (Tôka10)
  'gabrielnegreirosamaral99@hotmail.com': 'ouro', // 👑 Lenda — batismo São Luiz FC (Série D) + fundador nº48 (21/08)
  'matheusfilipealves@hotmail.com': 'ouro', // 👑 Lenda — batismo Theuzudo FC (Série B) + fundador nº47 (21/08). Regra 17/08: todo batismo já nasce sócio + fundador.
  'gfpicolo13@gmail.com': 'ouro', // 👑 Lenda (pago) + SÓCIO nº27 do Futpoint FC (19/08) · 🖋 18/10: virou FUNDADOR nº93 (ordem do Diego). Continua SÓCIO: não tira o lugar de nenhum clube na pirâmide.
  'delaofut@gmail.com': 'ouro', // 👑 Lenda + SÓCIO nº28 (Guilherme De La Ó, o Diego deu, 22/08). ⚠️ NÃO É BATISMO, e isso foi ordem dele: *"apenas como sócio e lenda. Sem batismo de trocar time do jogo por ele"* — então NÃO entra no FUNDADOR_N, NÃO tem clube em LOGOS_PRONTAS/MASCOTES, NÃO mexe em data.ts e NENHUM time do jogo sai do lugar. O "De La Ó FUT" existe só como mockup (scripts/mockup-batismo.mjs) enquanto ele não aprova.
  'alvarolino7712@gmail.com': 'prata', // ⭐ Craque — cor/selo prata + Modo Manual
  'matheusncruz1@gmail.com': 'ouro', // 👑 Lenda (pago) — tudo do ouro + FUNDADOR + batismo (Skyy FC)
  'giovannecastro784@hotmail.com': 'ouro', // 👑 Lenda — tudo do ouro + FUNDADOR + batismo (Crias do Bigão)
  'adriano.ferrari@quepazseguros.com.br': 'ouro', // 👑 Lenda (pago) — tudo do ouro + batismo (SC Ferrari)
  'vt6.wallace@gmail.com': 'prata', // ⭐ Craque — cor/selo prata + Modo Manual
  'gabriel.cozendey92@gmail.com': 'prata', // ⭐ Craque (pago) — cor/selo prata + Modo Manual
  'pedrohenriquedasilva315@gmail.com': 'ouro', // 👑 Lenda (pago) — tudo do ouro + FUNDADOR
  'gabriel.arruda.1999@hotmail.com': 'ouro', // 👑 Lenda (pago) — tudo do ouro + FUNDADOR
  'feehcamp11@gmail.com': 'ouro', // 👑 Lenda (pago) + FUNDADOR — ouro normal em tudo, MAS verde brilhante SÓ na carreira offline (CAREER_GREEN)
  'felipe.ofrida@gmail.com': 'ouro', // 👑 Lenda — tudo do ouro + FUNDADOR nº72 + SÓCIO nº53 + batismo (Fridão FC, Série C, ex-Casa de Vó; cavalo alvinegro coroado, 16/09)
  'portaltech.ep@gmail.com': 'ouro', // 👑 Lenda — tudo do ouro + FUNDADOR nº73 + SÓCIO nº54 + batismo (Pesadelo Verde FC, Série C, ex-Zé Colmeia; lobo uivando pra lua, 18/09). ⬆️ ERA PRATA (Craque): virou batismo por ordem do Diego, então sobe pra ouro
  'eltonfrossard45@gmail.com': 'ouro', // 👑 Lenda — tudo do ouro + FUNDADOR nº51 + SÓCIO nº13 + batismo (La Bestia Negra, Série D, ex-River Prato; raposa azul, ❤️ Cruzeiro). ⚠️ ESTA LINHA FALTAVA desde 09/08 e o `npm run batismos` cobrava: no BANCO (`user_colors`, que é a fonte oficial) ele já era ouro, então ele nunca deixou de ver o dourado — mas a RESERVA do código estava vazia. Fechado em 18/09, junto da arte nova
  'lucasigorbortoliniii@hotmail.com': 'ouro', // 👑 Lenda (pago) — tudo do ouro + FUNDADOR + batismo (Marreco FC, ex-Inter Estadual)
  'ericrabelo29@gmail.com': 'ouro', // 👑 Lenda — batismo Pantera Negra FC (Série C, ex-Miúdo EC) + fundador nº74 (20/09). Regra 17/08: todo batismo já nasce sócio + fundador.
  'brunnodeluca90@gmail.com': 'ouro', // 👑 Lenda — batismo Vasco SAF (Série D, ex-Vasco da Grana) + fundador nº78 + sócio nº59 (24/09). Regra 17/08: todo batismo já nasce sócio + fundador.
  'weslleygomes749@gmail.com': 'ouro', // 👑 Lenda — batismo Cruzeiro de Berretinho (Série D, no assento do bot Metrópole FC) + fundador nº79 + sócio nº60 (25/09). Regra 17/08: todo batismo já nasce sócio + fundador.
  'bastosmbc@gmail.com': 'ouro', // 👑 Lenda — batismo El Mineiro (Série C, no assento do bot Brodeiragem) + fundador nº80 + sócio nº61 (27/09). Regra 17/08: todo batismo já nasce sócio + fundador.
  'heitormonaco98@gmail.com': 'ouro', // 👑 Lenda — batismo Arrogantchi FC (Série A, no assento do Bagres 1993, que desceu pra B) + fundador nº88 (08/10). Regra 17/08: todo batismo já nasce sócio + fundador.
  'marcus.viniciuslopessantos79@gmail.com': 'ouro', // 👑 Lenda — batismo Inter Vale FC (Série C, no assento do bot Tetéia SAF) + fundador nº89 + sócio nº70 (12/10). Regra 17/08: todo batismo já nasce sócio + fundador.
  'matheussoaresg2018@gmail.com': 'ouro', // 👑 batismo Cuiudos FC (Série A, plano 🖋 Fundador, no assento do Papão United Madrid, que desceu pra C) + fundador nº91 + sócio nº75 (17/10)
  'vittor@tidex.com.br': 'ouro', // 👑 batismo Wen Milan B (Série A, plano 🖋 Fundador, no assento do Al Takhadao FC, que desceu pra C) + fundador nº92 + sócio nº76 (17/10)
  'ccaonta@gmail.com': 'ouro', // 👑 batismo Chelsão da Massa FC (Série C, no assento do bot CRBebê) + sócio nº74 (16/10). Sem número de fundador (regra 14/10: só o plano Fundador).
  // ⛔ LIGA QUANDO A CONTA EXISTIR (regra 07/09: mimo por e-mail antes da conta = quem criar primeiro leva):
  // 'doublecontatocomercial@gmail.com': 'ouro', // 👑 batismo FUNDADOR Double Duo FC (streamer, 09/11) + fundador nº100 + sócio nº86.
  'danieltorresreus@gmail.com': 'ouro', // 👑 batismo FUNDADOR Monarca Tricolor (Série D, no assento do bot Excelsior SAF) + fundador nº99 + sócio nº85 (05/11, pago por fora no Pix).
  'enzocromero9@gmail.com': 'ouro', // 👑 batismo FUNDADOR Paizão FC (Série D, no assento do bot Monarca EC) + fundador nº98 + sócio nº82 (30/10).
  'bruno.cunha2007@gmail.com': 'ouro', // 👑 batismo FUNDADOR Piranhão FC (Série D, no assento do bot Continental Real) + fundador nº96 + sócio nº81 (29/10).
  'klebim877@gmail.com': 'ouro', // 👑😴 batismo Goti FC (11/11; joga na sala do K9 — SEM vaga na pirâmide, decisão do Diego; ❤️ São Paulo). Batismo de 79,90: SEM número de fundador (regra 14/10).
  'silviovicente87@gmail.com': 'ouro', // 👑🌭 batismo Calabresos FC (11/11; joga na sala do K9 — SEM vaga na pirâmide, decisão do Diego). Batismo de 79,90: SEM número de fundador (regra 14/10).
  'danicorreafilho@gmail.com': 'ouro', // 🐆💜 batismo Milan Recifense (Série D, no assento do bot Dragão Imperial) + sócio (05/11). Batismo de 79,90: SEM número de fundador (regra 14/10).
  'pedroglima50@gmail.com': 'ouro', // 👑 batismo Príncipe Rubro Negro (Série D, no assento do bot Aurora Suprema) + sócio (02/11). Batismo de 79,90: SEM número de fundador (regra 14/10).
  'lucasfonseca363@gmail.com': 'ouro', // 👑 batismo FUNDADOR Lulubaba FC (Série D, no assento do bot Fênix Dourada) + fundador nº95 + sócio nº80 (29/10; entrou como Batismo e subiu pra Fundador no mesmo dia).
  'alexandre12cdm@gmail.com': 'ouro', // 👑 batismo FUNDADOR dSouza FC (Série C, no assento do bot Kombi United) + fundador nº94 + sócio nº79 (28/10).
  'rafaelazevedo455@gmail.com': 'ouro', // 👑 batismo FUNDADOR Cabuloso JP (Várzea, no assento do bot Descampado EC) + fundador nº104 + sócio nº98 (21/11).
  'felipefazzio@gmail.com': 'ouro', // 👑 batismo FUNDADOR Obelisko FC (Várzea, no assento do bot Trave Torta EC) + fundador nº103 + sócio nº95 (18/11).
  'luizfelipeduarte212@gmail.com': 'ouro', // 👑 batismo FUNDADOR Duarte FC (Várzea, no assento do bot Ressaca United) + fundador nº102 + sócio nº94 (18/11).
  'lucassaboia14@gmail.com': 'ouro', // 👑 batismo FUNDADOR Cabritiiin F.C (Várzea, no assento do bot Unidos da Resenha) + fundador nº101 + sócio nº89 (13/11).
  'sergioricardocf16@gmail.com': 'ouro', // 👑 batismo Leões da Tuf EC (Várzea, no assento do bot Chuteira Rachada FC) + sócio nº90 (14/11, dado pelo Diego). Sem nº de fundador (regra 14/10).
  'leoreffattig@gmail.com': 'ouro', // 👑 batismo Reffatti FC (Várzea, no assento do bot Atlético Pelada) + sócio nº91 (15/11). Sem nº de fundador (regra 14/10).
  'will.a.n@hotmail.com': 'ouro', // 🧔⚽ batismo História dos Gigantes (Várzea, no assento do bot Real Domingueira) (16/11). Sem nº de fundador (regra 14/10).
  'lucasnicodemosqq@gmail.com': 'ouro', // 👑⚫ batismo Ceará SP Club (Várzea, no assento do bot Barcelona da Vila) (19/11). Sem nº de fundador (regra 14/10).
  'leodicasttro@hotmail.com': 'ouro', // 👑🦡 batismo Império FC (Várzea, no assento do bot Juventude do Churrasco) (20/11). Sem nº de fundador (regra 14/10).
  'faertes9@gmail.com': 'ouro', // ⚫⚓ batismo Tunaldo FC (Várzea, no assento do bot Espeto Corrido FC) (22/11). Sem nº de fundador (regra 14/10).
  'vf291204@gmail.com': 'ouro', // 👑 batismo FUNDADOR Vila Yolanda FC (Várzea, no assento do bot Boleiros da Brisa) + fundador nº107 + sócio nº103 (30/11)
  'marcelinho77augusto77@gmail.com': 'ouro', // 👑 batismo Sporting Alagoas (Várzea, no assento do bot Campo de Terra SC), Batismo 79,90 sem número de fundador (11/12, Pix)
  'matheusferrettia@gmail.com': 'ouro', // 👑 batismo FUNDADOR Femininos FC (Várzea, no assento do bot Society do Zé) + fundador nº108 + sócio nº104 (02/12, manual pelo Diego)
  'caiomooca2013@gmail.com': 'ouro', // 👑 batismo FUNDADOR Sport Clube Betasso (Várzea, no assento do bot Falta Técnica FC) + fundador nº106 + sócio nº101 (23/11). Antes: Lenda (10/11) → Batismo (18/11) → Fundador (23/11).
  'pedrosilveira0810@gmail.com': 'ouro', // 👑 batismo FUNDADOR Pirituba SF (Várzea, no assento do bot Doze Contra Onze) + fundador nº105 + sócio nº100 (23/11).
  'lavrasfc.pro@gmail.com': 'ouro', // 🐆👑 batismo Lavras FC (Várzea, no assento do bot Canelada Real) (26/11). Exceção: mesma arte do Eight8 FC. Sem nº de fundador.
  'hugopereirabrito@gmail.com': 'ouro', // 🐆👑 batismo Lavras FC (Várzea, no assento do bot Galáticos do Bairro) (16/11). Sem nº de fundador (regra 14/10).
  'oluisantonio.contato@gmail.com': 'ouro', // 👑 batismo Vila Esporte Clube (Série D, no assento do bot Imperador SAF) + sócio nº78 (27/10). Batismo de 79,90 (pagou a subida pelo Pix): SEM número de fundador (regra 14/10).
  'sheeryarie772@gmail.com': 'ouro', // 👑 batismo FUNDADOR Neymar FC (Série D, no assento do bot Galáxia EC) + fundador nº97 + sócio nº77 (21/10; subiu de Batismo pra Fundador em 29/10).
  'caelborba@gmail.com': 'ouro', // 👑 batismo Labubu FC (Série A, no assento do Só Deus Sabe FC, que desceu pra C) + sócio nº72 (14/10). Regra NOVA 14/10: batismo de 79,90 NÃO ganha número de fundador (só o plano Fundador).
  'luizeduardorossini0013@gmail.com': 'ouro', // 👑 Lenda — batismo Rossini Money (Série A, no assento do Bagres de Wall Street FC, que desceu pra B) + fundador nº90 + sócio nº71 (12/10). Regra 17/08: todo batismo já nasce sócio + fundador.
  'henriquejunger07@gmail.com': 'ouro', // 👑 Lenda — batismo Le Prince FC (Várzea, no assento do bot Perna de Pau City) + fundador nº87 (08/10). Regra 17/08: todo batismo já nasce sócio + fundador.
  'atilasoaresjr21@gmail.com': 'ouro', // 👑 Lenda — batismo Mengão Malvadão (Série A, no assento do Nata de SP, que desceu pra B) + fundador nº86 (06/10). Era ⭐ Craque, subiu pra Lenda com o batismo. Regra 17/08: todo batismo já nasce sócio + fundador.
  'kelvinoliveiraandradeenunes@gmail.com': 'ouro', // 👑 Lenda — batismo K9 FC (Várzea, no assento do bot Meia-Boca FC) + fundador nº85 (06/10). Regra 17/08: todo batismo já nasce sócio + fundador.
  'felipe.vrod10@gmail.com': 'ouro', // 👑 Lenda — batismo Vieira FC (Série D, no assento do bot Prestígio FC) + fundador nº84 (03/10). Era ⭐ Craque pago (prata), subiu pra Lenda com o batismo. Regra 17/08: todo batismo já nasce sócio + fundador.
  'kauealves584@gmail.com': 'ouro', // 👑 Lenda — batismo Gaviões SCCP (Série C, no assento do bot Zorra FC) + fundador nº83 (02/10). Regra 17/08: todo batismo já nasce sócio + fundador.
  'jadriovani@gmail.com': 'ouro', // 👑 Lenda — batismo Guimarães SCI (Série A) + fundador nº82 (02/10). Regra 17/08: todo batismo já nasce sócio + fundador.
  'luck.45@live.com': 'ouro', // 👑 Lenda — batismo Real Madruga (Série A) + fundador nº81 (02/10). Regra 17/08: todo batismo já nasce sócio + fundador.
  'dondeestasleomessi10@gmail.com': 'ouro', // 👑 Lenda — batismo Julia Barranquila (Série A) + fundador nº77 (24/09). Regra 17/08: todo batismo já nasce sócio + fundador.
  'koeppfabio@gmail.com': 'ouro', // 👑 Lenda — batismo Fabulous EC (Série A) + fundador nº76 (23/09). Regra 17/08: todo batismo já nasce sócio + fundador.
  'danieldias11@gmail.com': 'ouro', // 👑 Lenda — batismo Grêmio FBPA (Série A) + fundador nº75 (21/09). Regra 17/08: todo batismo já nasce sócio + fundador.
  'fontourajoao04@gmail.com': 'ouro', // 👑 Lenda (pago) — tudo do ouro + FUNDADOR nº53 + batismo (Al Takhadao FC, Série A; coração Internacional, 01/09)
  'luizguilhermeps@hotmail.com': 'ouro', // 👑 Lenda (pago) — tudo do ouro + FUNDADOR nº54 + SÓCIO nº32 + batismo (Jurubeba FC, Série B, ex-Ferroviário do Sul; mascote a meia 🧦, 02/09)
  'caiohcris@gmail.com': 'ouro', // 👑 Lenda (pago) — tudo do ouro + FUNDADOR nº59 + SÓCIO nº37 + batismo (Bagres 1993, Série A, no assento que era do White Thigs do GuGu; verde e branco, mascote o Bagre 🐟, 06/09). ⚠️ A fonte OFICIAL do tier é a tabela `user_colors` no banco — esta lista é RESERVA.
  'guiouriques@hotmail.com': 'ouro', // 👑 Lenda (pago) — tudo do ouro + FUNDADOR nº58 + SÓCIO nº36 + batismo (Vidraceiro FC, Série A, no assento que era do Murriz FC; 05/09; escudo, mascote e manto com arte própria do dono). ⚠️ A fonte OFICIAL do tier é a tabela `user_colors` no banco — esta lista é RESERVA.
  'gaancaxd@gmail.com': 'ouro', // 👑 Lenda (pago) — tudo do ouro + FUNDADOR nº61 + SÓCIO nº39 + batismo (Sistematizados FC, Série D, ex-Coliseu United; mascote O Sistematizado 🎮, preto + roxo; 07/09)
  'contateste577660006@gmail.com': 'ouro', // 👑 Lenda (pago) — tudo do ouro + FUNDADOR nº65 + SÓCIO nº43 + batismo (Só Deus Sabe FC, Série A, no assento que era do Nightfull FC; coração Atlético Mineiro; 09/09). ⚠️ A fonte OFICIAL do tier é a tabela `user_colors` no banco — esta lista é RESERVA.
  'iago.cortellini@gmail.com': 'ouro', // 🐟📉 Lenda (pago) — tudo do ouro + FUNDADOR nº66 + SÓCIO nº44 + batismo (Bagres de Wall Street FC, Série A, no assento que era do Manfré FC; coração São Paulo; 09/09). ⚠️ A fonte OFICIAL do tier é a tabela `user_colors` no banco — esta lista é RESERVA.
  'brunolopesmiranda15@gmail.com': 'ouro', // 🐮 Lenda (pago) — tudo do ouro + FUNDADOR nº67 + SÓCIO nº45 + batismo (Leite de Verdade FC, Série A, no assento que era do Barcenite FC; 10/09). ⚠️ A fonte OFICIAL do tier é a tabela `user_colors` no banco — esta lista é RESERVA.
  'diegohdsf@gmail.com': 'ouro', // 👑 Lenda (pago) — tudo do ouro + FUNDADOR nº64 + SÓCIO nº42 + batismo (Fala D10, Série A, no assento que era do Skyy FC; coração Corinthians; 09/09). ⚠️ A fonte OFICIAL do tier é a tabela `user_colors` no banco — esta lista é RESERVA.
  'duselecta@gmail.com': 'ouro', // 👑 Lenda (pago) — tudo do ouro + FUNDADOR nº63 + SÓCIO nº41 + batismo (Bonança SSFC, Série C, ex-Torta de Rã; paredão de som 🔊, preto + amarelo com vermelho; 09/09). ⚠️ A fonte OFICIAL do tier é a tabela `user_colors` no banco — esta lista é RESERVA.
  'pedrovianacarneiroq@gmail.com': 'ouro', // 👑 Lenda (pago) — tudo do ouro + FUNDADOR nº62 + SÓCIO nº40 + batismo (Briga de Galo FC, Série A, no assento que era do Vasco da Grana; mascote o Galo 🐓, preto + branco listrado com dourado; 08/09). ⚠️ A fonte OFICIAL do tier é a tabela `user_colors` no banco — esta lista é RESERVA.
  'matheusstefanello372@gmail.com': 'ouro', // 👑 Lenda (pago) — tudo do ouro + FUNDADOR nº69 + SÓCIO nº50 + batismo (Internacional de Madrid, Série C, no assento do bot Adão Esporte, que foi renomeado; escudo com coroa e monograma SCI, mascote o SIUUU coroado, vermelho + branco, 14/09). ⚠️ A fonte OFICIAL do tier é a tabela `user_colors` no banco — esta lista é RESERVA.
  'marcomak03@gmail.com': 'ouro', // 👑 Lenda (pago) — era ⭐ Craque, virou batismo de R$69,90 (13/09): tudo do ouro + FUNDADOR nº68 + SÓCIO nº49 + batismo (São Marcos Antônio FC, Série A; goleiro de auréola e o porquinho 😇🐷, verde + creme). ⚠️ A fonte OFICIAL do tier é a tabela `user_colors` no banco — esta lista é RESERVA.
  'jh9415474@gmail.com': 'ouro', // 👑 Lenda (pago) — tudo do ouro + FUNDADOR nº60 + SÓCIO nº38 + batismo (Nova Eclipse FC, Série C, ex-Zequinha SAF; mascote O Eclipse 🌑, preto + branco; 07/09)
  'gustavo99828@gmail.com': 'ouro', // 👑 Lenda (pago) — tudo do ouro + FUNDADOR nº57 + batismo (Final Boss FC, Série C, ex-Ponte Branca; mascote o touro O Boss 🐂, vermelho + preto sobre branco, 05/09). ⚠️ A fonte OFICIAL do tier é a tabela `user_colors` no banco — esta lista é RESERVA.
  'stoccoassessoria@gmail.com': 'ouro', // 👑 Lenda (pago) — tudo do ouro + FUNDADOR nº56 + batismo (Stocco FC, Série C, ex-Semervilha; mascote o Relâmpago 🐺, roxo + preto, 04/09). ⚠️ A fonte OFICIAL do tier é a tabela `user_colors` no banco — esta lista é RESERVA.
  'contatovegetta14@gmail.com': 'ouro', // 👑 Lenda (pago) — tudo do ouro + FUNDADOR nº55 + batismo (Corporação Capsule FC, Série B, ex-Real Tabuleiro; mascote DragonBola 🐉, preto + azul escuro, 03/09). ⚠️ A fonte OFICIAL do tier é a tabela `user_colors` no banco — esta lista é RESERVA.
  'matheus223lms@icloud.com': 'ouro', // 👑 Lenda (pago) — tudo do ouro + FUNDADOR nº30 + SÓCIO nº3 + batismo (Inter de Bailão, ex-Alfacehh, ex-Athletico do Porto; renomeado pelo dono em 14/09, Série C). ⚠️ A fonte OFICIAL do tier é a tabela `user_colors` no banco — esta lista é RESERVA.
  'ricardopessoafreire@gmail.com': 'ouro', // 👑 Lenda (pago) — tudo do ouro + FUNDADOR + batismo (Barcenite FC, ex-Milanesa FC)
  'victordudu.monte14@gmail.com': 'prata', // ⭐ Craque (pago) — cor/selo prata + Modo Manual (04/08)
  'allanchris2011@gmail.com': 'ouro', // 👑 Lenda (pago) — tudo do ouro + FUNDADOR (05/08)
  'gabriel.alves.martins.2010@gmail.com': 'prata', // ⭐ Craque (pago) — cor/selo prata + Modo Manual (07/08)
  'mickael.mearepresentacoes@gmail.com': 'ouro', // 👑 Lenda (pago) — tudo do ouro + FUNDADOR (08/08)
  'macson100vitorio@gmail.com': 'prata', // ⭐ Craque — cor/selo prata + Modo Manual (08/08)
  'danielmanfre5@gmail.com': 'ouro', // 👑 Lenda (pago) — tudo do ouro + FUNDADOR + batismo (Manfré FC, ex-Livre-pool) (08/08)
  'luiz.maia.luiz@gmail.com': 'ouro', // 👑 Lenda (pago) — tudo do ouro + FUNDADOR (08/08)
  'souzact12@gmail.com': 'ouro', // 👑 Lenda (pago) — Geovany Souza: tudo do ouro + FUNDADOR + batismo (Tricolor do Arruda FC, ex-Legado EC; anel do Arruda com o T no escudo, cobra de cachimbo de mascote; coração Santa Cruz) — era Craque prata, subiu no batismo (16/08)
  'lucas_calefi@outlook.com': 'ouro', // 👑 Lenda (pago) — tudo do ouro + FUNDADOR nº44 + sócio nº24; batizou os CORINGAS DO DINIZ (ex-Vanguarda Nacional, Série A); coração Corinthians, manto preto e branco (16/08)
  'lucassrribeiroo2023@gmail.com': 'ouro', // 👑 Lenda (pago) — tudo do ouro + FUNDADOR + batismo (Scorporila FC) (11/08)
  'paisagensetrilha@gmail.com': 'ouro', // 👑 Lenda (pago) — tudo do ouro + FUNDADOR + batismo (Marolados FC — molecada da várzea) (11/08)
  'lluchmarcel81@gmail.com': 'ouro', // 👑 Lenda — batismo (Esqueceram do Lluch FC, ex-Litoral United, Série B) + FUNDADOR nº50 (28/08)
  'agrostinho88@gmail.com': 'ouro', // 👑 Lenda (pago) — tudo do ouro + FUNDADOR nº39 + sócio nº29 + batismo (Papão United Madrid, ex-Santos Dumont, Série D; Leandro/Obina) (nome reservado 11/08, clube entregue 23/08)
  'erosreis@outlook.com.br': 'ouro', // 👑 Lenda (pago) — tudo do ouro + FUNDADOR + batismo (Eros FC — influencer @erosreis; nomes: Eros Reis FC / Eros Reis / Eros; mascote Nina 🐶) (12/08)
  'feliperamiro0501@hotmail.com': 'ouro', // 👑 Lenda — tudo do ouro + FUNDADOR nº71 + batismo (Raiva Cajuri FC, Série C; lutador mascarado 🥊; manto preto e vermelho; coração Corinthians) (16/09)
  'caiobegnamii@gmail.com': 'ouro', // 👑 Lenda — tudo do ouro + FUNDADOR nº70 + batismo (Rei da Bola FC, Série A; leão branco coroado 👑🦁; manto branco com faixa vermelha e preta; coração São Paulo — daí o tricolor) (16/09)
  'tiosapeka@gmail.com': 'ouro', // 👑 Lenda (pago) — tudo do ouro + FUNDADOR + batismo (Sapekeiros FC — influencer @tiosapekagg; mascote abelha coroada 🐝; coração Santos) (12/08)
  'chiarentin.dyno127@gmail.com': 'ouro', // 👑 Lenda (pago) — tudo do ouro, SEM fundador (não entra no FUNDADOR_N) (12/08)
  'glaucomiranda@outlook.com': 'ouro', // 👑 Lenda (pago) — tudo do ouro + FUNDADOR + sócio nº22 (Glauco; batismo Série A a definir) (15/08)
  'pedrinhocamisa8@gmail.com': 'ouro', // 👑 Lenda (pago) — tudo do ouro + FUNDADOR nº45; batizou o NATA DE SP (ex-Paris São Geraldo, Série D); coração Corinthians (17/08)

  // 🎨 COR DE RECONHECIMENTO (pedido do Diego 17/08) — NÃO é sócio, NÃO é
  // Craque/Lenda, NÃO tem batismo nem entra no FUNDADOR_N. É só a cor do nome
  // brilhando quando jogam online, de presente por jogarem MUITO o jogo — o
  // tier aqui é usado só pra pintar (nenhum outro benefício vem junto).
  // ⚠️ ROXO é o tier real "💎 Promessa" que sócios pagantes recebem pelo
  // painel de admin (admin.tsx) — NUNCA usar roxo pra essa lista de
  // reconhecimento, senão parece que a pessoa é sócia sem ser.
  'brunomontoya011@gmail.com': 'verde', // Bruno — reconhecimento, joga muito (17/08)
  'beatrizsilvavieira624@gmail.com': 'verde', // Beatriz — reconhecimento, joga muito; mesma cor do Bruno (17/08)
}

// 🖋️ FUNDADORES (os 100 primeiros Lendas): e-mail → número do fundador.
// O selo 🖋️ cola no 👑 no nome ("Fulano 👑🖋️") em todo canto do jogo.
// O número entra no mural "Fundadores do Leilão Legends" (tela futura).
const FUNDADOR_N: Record<string, number> = {
  'diego.c.fonseca@gmail.com': 1, // 🖋️ o criador do jogo — fundador nº 1
  'fontourajoao04@gmail.com': 53, // 🦜 Al Takhadao FC (01/09)
  'luizguilhermeps@hotmail.com': 54, // 🧦 Jurubeba FC (02/09)
  'stoccoassessoria@gmail.com': 56, // ⚡ Stocco FC (04/09)
  'gustavo99828@gmail.com': 57, // 🐂 Final Boss FC (05/09)
  'guiouriques@hotmail.com': 58, // 🪟 Vidraceiro FC (05/09)
  'jh9415474@gmail.com': 60, // 🌑 Nova Eclipse FC (07/09)
  'gaancaxd@gmail.com': 61, // 🎮 Sistematizados FC (07/09)
  'pedrovianacarneiroq@gmail.com': 62, // 🐓 Briga de Galo FC (08/09)
  'duselecta@gmail.com': 63, // 🔊 Bonança SSFC (09/09)
  'diegohdsf@gmail.com': 64, // 🎙️ Fala D10 (09/09)
  'contateste577660006@gmail.com': 65, // 🙏 Só Deus Sabe FC (09/09)
  'iago.cortellini@gmail.com': 66, // 🐟📉 Bagres de Wall Street FC (09/09)
  'brunolopesmiranda15@gmail.com': 67, // 🐮 Leite de Verdade FC (10/09)
  'marcomak03@gmail.com': 68, // 😇🐷 São Marcos Antônio FC (13/09)
  'matheusstefanello372@gmail.com': 69, // 👑 Internacional de Madrid (14/09)
  'caiohcris@gmail.com': 59, // 🐟 Bagres 1993 (06/09)
  'contatovegetta14@gmail.com': 55, // 🐉 Corporação Capsule FC (03/09)
  'cesar.verissimo27@gmail.com': 3,
  'dasilva1227br@gmail.com': 9,
  'davisantana1312@gmail.com': 11,
  'ambielvictor@gmail.com': 12,
  'denilson.stifler10@gmail.com': 13,
  'taylorsenachek2@gmail.com': 14,
  'pedrohmbispo@gmail.com': 15,
  'wandersonosantos@hotmail.com': 16,
  'rodriguinhobettiojr@gmail.com': 17,
  'guilhermevictor539@gmail.com': 18,
  'lipegmd@icloud.com': 19,
  'diogoluz2309@gmail.com': 20,
  'msb102010@hotmail.com': 21,
  'mmmartins246@gmail.com': 22,
  'ofc.toka10@gmail.com': 23,
  'matheusncruz1@gmail.com': 24,
  'pedrohenriquedasilva315@gmail.com': 25,
  'gabriel.arruda.1999@hotmail.com': 26,
  'feehcamp11@gmail.com': 27,
  'jorgericardo777@gmail.com': 28,
  'lucasigorbortoliniii@hotmail.com': 29,
  'ericrabelo29@gmail.com': 74, // 🐆👑 Pantera Negra FC (20/09)
  'brunnodeluca90@gmail.com': 78, // ⚽ Vasco SAF (24/09)
  'weslleygomes749@gmail.com': 79, // ⭐🐺 Cruzeiro de Berretinho (25/09)
  'bastosmbc@gmail.com': 80, // 🐓 El Mineiro (27/09)
  'felipe.vrod10@gmail.com': 84, // 😈🔴⚫ Vieira FC (03/10)
  'heitormonaco98@gmail.com': 88, // 😜🔵⚫ Arrogantchi FC (08/10)
  'marcus.viniciuslopessantos79@gmail.com': 89, // 🥊⚫⚪ Inter Vale FC (12/10)
  'luizeduardorossini0013@gmail.com': 90, // 💴🔴⚫ Rossini Money (12/10)
  'matheussoaresg2018@gmail.com': 91, // 🤠🔵 Cuiudos FC (17/10, plano Fundador)
  'vittor@tidex.com.br': 92, // 😈🔴⚫ Wen Milan B (17/10, plano Fundador)
  'alexandre12cdm@gmail.com': 94, // 🐶💚 dSouza FC (28/10, plano Fundador)
  'lucasfonseca363@gmail.com': 95,
  'bruno.cunha2007@gmail.com': 96,
  // ⛔ LIGA QUANDO A CONTA EXISTIR (regra 07/09: mimo por e-mail antes da conta = quem criar primeiro leva):
  // 'doublecontatocomercial@gmail.com': 100, // 👑💜 Double Duo FC (09/11, plano Fundador) — o fundador nº100!
  'danieltorresreus@gmail.com': 99, // 👑⚪🔴⚫ Monarca Tricolor (05/11, plano Fundador)
  'vf291204@gmail.com': 107, // 🐷💚 Vila Yolanda FC (30/11, plano Fundador)
  'matheusferrettia@gmail.com': 108, // 👑🍷 Femininos FC (02/12, plano Fundador)
  'caiomooca2013@gmail.com': 106, // 🎸👑 Sport Clube Betasso (23/11, plano Fundador)
  'pedrosilveira0810@gmail.com': 105, // 🐸👑 Pirituba SF (23/11, plano Fundador)
  'rafaelazevedo455@gmail.com': 104, // 🦊👑 Cabuloso JP (21/11, plano Fundador)
  'felipefazzio@gmail.com': 103, // 👁️👑 Obelisko FC (18/11, plano Fundador)
  'luizfelipeduarte212@gmail.com': 102, // 🧤👑 Duarte FC (18/11, plano Fundador)
  'lucassaboia14@gmail.com': 101, // 🐐👑 Cabritiiin F.C (13/11, plano Fundador)
  'enzocromero9@gmail.com': 98, // 👑🎩 Paizão FC (30/10, plano Fundador)
  'sheeryarie772@gmail.com': 97, // 🐐👑 Neymar_FC (29/10, subiu de Batismo pra Fundador) // 🐟🏛️ Piranhão FC (29/10, plano Fundador) // 🧤🖤 Lulubaba FC (29/10, subiu de Batismo pra Fundador)
  'gfpicolo13@gmail.com': 93, // 📍 Futpoint FC (18/10, Diego deu o plano Fundador; o 92 está guardado pro Wen Milan B)
  'henriquejunger07@gmail.com': 87, // 🐓👑 Le Prince FC (08/10)
  'atilasoaresjr21@gmail.com': 86, // 🦅🔴⚫ Mengão Malvadão (06/10)
  'kelvinoliveiraandradeenunes@gmail.com': 85, // 👑🧊 K9 FC (06/10)
  'kauealves584@gmail.com': 83, // 🦅⚫⚪ Gaviões SCCP (02/10)
  'jadriovani@gmail.com': 82, // 🔴⚪ Guimarães SCI (02/10)
  'luck.45@live.com': 81, // 👒⚪ Real Madruga (02/10)
  'dondeestasleomessi10@gmail.com': 77, // 🦈🔴⚪ Julia Barranquila (24/09)
  'koeppfabio@gmail.com': 76, // 🦅🔴⚫ Fabulous EC (23/09)
  'danieldias11@gmail.com': 75, // 🔵⚫⚪ Grêmio FBPA (21/09)
  'matheus223lms@icloud.com': 30,
  'ricardopessoafreire@gmail.com': 31,
  'allanchris2011@gmail.com': 32,
  'mickael.mearepresentacoes@gmail.com': 33, // 🩹 tava faltando (virou ouro em 08/08 mas ninguém tinha posto o número)
  'danielmanfre5@gmail.com': 34,
  'luiz.maia.luiz@gmail.com': 35,
  'lucassrribeiroo2023@gmail.com': 36,
  'nevesgabriel95@gmail.com': 37, // 🖋️ Gabriel — batismo Desportivo Montreal (11/08)
  'paisagensetrilha@gmail.com': 38, // 🖋️ Marolados FC — molecada da várzea (11/08)
  'agrostinho88@gmail.com': 39, // 🖋️ Leandro/Obina — Lenda (nome "Papão United Madrid") (11/08)
  'erosreis@outlook.com.br': 40, // 🖋️ Eros Reis — batismo Eros FC (influencer @erosreis, mascote Nina 🐶) (12/08)
  'feliperamiro0501@hotmail.com': 71, // 🖋️ Raiva Cajuri FC — batismo na Série C (16/09)
  'felipe.ofrida@gmail.com': 72,
  'portaltech.ep@gmail.com': 73, // 🌑🐺 Pesadelo Verde FC — batismo na Série C, na vaga do bot Zé Colmeia (18/09) // 🐴 Fridão FC — batismo na Série C, na vaga do bot Casa de Vó (16/09)
  'caiobegnamii@gmail.com': 70, // 🖋️ Rei da Bola FC — batismo na Série A (16/09)
  'tiosapeka@gmail.com': 41, // 🖋️ Tio Sapeka — batismo Sapekeiros FC (influencer @tiosapekagg, mascote abelha coroada 🐝) (12/08)
  'glaucomiranda@outlook.com': 42, // 🖋️ Glauco — Lenda + sócio nº22; batismo Seven FC (15/08)
  'souzact12@gmail.com': 43, // 🖋️ Geovany Souza — batismo Tricolor do Arruda FC (ex-Legado EC, Série A); anel do Arruda com o T no escudo, cobra de cachimbo de mascote (16/08)
  'lucas_calefi@outlook.com': 44, // 🖋️ Lucas Calefi — Lenda + sócio nº24; batizou os Coringas do Diniz (Série A); coração Corinthians (16/08)
  'pedrinhocamisa8@gmail.com': 45, // 🖋️ batizou o Nata de SP (ex-Paris São Geraldo, Série D); coração Corinthians (17/08)
  'giovannecastro784@hotmail.com': 46, // 🖋️ batizou os Crias do Bigão (ex-Ferroviária do Vale, Série B) — mascote é o próprio dono (17/08)
  'matheusfilipealves@hotmail.com': 47, // 🖋️ batizou o Theuzudo FC (ex-Comercial do Norte, Série B); coração Valência, mascote morcego 🦇 laranja e preto (21/08)
  'gabrielnegreirosamaral99@hotmail.com': 48,
  'igormarquesn99@gmail.com': 49,
  'lluchmarcel81@gmail.com': 50, // 🖋️ batizou o Esqueceram do Lluch FC (ex-Litoral United, Série B); ❤️ São Paulo, mascote o menino de gorro ⚽ tricolor vermelho/preto/branco (28/08) // 🖋️ batizou o Milhaça FC (ex-Real Bets, Série C); jornalista @igumarques, mascote boleiro de boné 🌽 vermelho e amarelo (24/08) // 🖋️ batizou o São Luiz FC (ex-Flamengo do Sertão, Série D); coração Flamengo, mascote pitbull 🐶 (21/08)
  // 🩹 30/08 — CONSERTO DE DOIS BURACOS que a auditoria (`npm run batismos`) achou.
  // O Diego, quando contei: *"o fundador q tiver duplicado troque o número, n tem
  // problema"*.
  //
  // 1) O nº 36 estava DUPLICADO: aqui no código era do Lucas (Scorporila FC) e no
  //    banco (`esc_fundadores`) era do Elton (La Bestia Negra). O jogo lê DAQUI —
  //    então o Lucas já ostentava o 36 e o Elton, que tem batismo desde 09/08 e
  //    pagou, não via selo NENHUM. Quem já mostra o número fica com ele (mexer
  //    nisso bagunçaria post e print de quem já ostenta); o Elton entra no próximo
  //    livre.
  // 2) O Adriano (SC Ferrari) nunca teve número — batismo de 14/08, passou batido.
  'eltonfrossard45@gmail.com': 51, // 🖋️ batizou La Bestia Negra (ex-River Prato, Série D); ❤️ Cruzeiro, mascote raposa 🦊 (09/08 — número só saiu em 30/08)
  'adriano.ferrari@quepazseguros.com.br': 52, // 🖋️ batizou o SC Ferrari (ex-Painitto FC); o piloto na bola 🏎️ serve de escudo e de mascote (14/08 — número só saiu em 30/08)
}
export function myFundadorN(): number | null {
  return myEmail != null ? (FUNDADOR_N[myEmail] ?? null) : null
}

// e-mail da conta logada, cacheado — os pontos que usam (playerColors, nomes)
// são síncronos, então mantemos o valor atualizado via auth listener.
let myEmail: string | null = null
// tier vindo da TABELA user_colors do Supabase (gerida pelo Diego no painel):
// e-mail → tier. É a fonte oficial; a lista FOUNDERS no código vira reserva.
let dbTier: ApoioTier | null = null
async function fetchDbTier(email: string | null) {
  dbTier = null
  direitos = null
  avisaDireitos()
  minhasCores = []; corAtiva = null
  if (!email) return
  fetchDireitos(email)
  void fetchCores(email) // 🎨 02/11
  try {
    const { data } = await supabase.from('user_colors').select('tier').eq('email', email).maybeSingle()
    const t = (data?.tier ?? '') as ApoioTier
    if (t && t in APOIO_PERKS) dbTier = t
  } catch { /* tabela ainda não existe / rede — segue com FOUNDERS */ }
}

// 💳 PLANOS V2 (08/10): os direitos JUNTADOS pelo banco (`esc_meus_direitos`): o tier de sempre + a
// assinatura do ⭐ Craque mensal + o batismo (antigo, Lenda ou Plus). As regras moram em
// planos-regras.ts. Banco fora do ar = `direitos` nulo = vale só o que a pessoa já tinha (nunca tira).
let direitos: Direitos | null = null
const ouvintesDireitos = new Set<() => void>()
function avisaDireitos() { ouvintesDireitos.forEach(f => { try { f() } catch { /* ignora */ } }) }
async function fetchDireitos(email: string) {
  try {
    const { data, error } = await supabase.rpc('esc_meus_direitos')
    if (myEmail !== email) return // trocou de conta no meio
    direitos = error ? null : lerDireitos(data)
  } catch { direitos = null }
  avisaDireitos()
}
/** os direitos da conta logada (null = deslogado, ainda carregando ou banco sem resposta) */
export function meusDireitos(): Direitos | null { return direitos }
/** relê do banco (depois de mandar o pedido do mensal, por exemplo) */
export function recarregaDireitos(): void { if (myEmail) fetchDireitos(myEmail) }
/** hook: re-renderiza quando os direitos chegam/mudam */
export function useDireitos(): Direitos | null {
  const [, bump] = useState(0)
  useEffect(() => { const f = () => bump(n => n + 1); ouvintesDireitos.add(f); return () => { ouvintesDireitos.delete(f) } }, [])
  return direitos
}
/** o tier de SEMPRE (banco ou lista do código), sem a assinatura — é o que nunca vence */
export function meuTierLegado(): ApoioTier | null { return myEmail ? (dbTier ?? FOUNDERS[myEmail] ?? null) : null }
supabase.auth.getUser().then(({ data }) => { if (bancadaFixa) return; myEmail = data?.user?.email?.toLowerCase() ?? null; if (myEmail) markHadLogin(); fetchDbTier(myEmail); fixOldEmojiName(data?.user) }, () => {})
supabase.auth.onAuthStateChange((_e, s) => { if (bancadaFixa) return; const em = s?.user?.email?.toLowerCase() ?? null; if (em) markHadLogin(); if (em !== myEmail) { myEmail = em; fetchDbTier(em) } else if (pagando()) relePlano(); fixOldEmojiName(s?.user) }) // 💳 30/10: voltou de pagar → relê o plano na hora
// 💳 30/10: relê plano e tier SEM apagar o que está na tela (nada de piscar bege) — usado na volta de quem foi pagar
function relePlano() {
  const em = myEmail
  if (!em) return
  fetchDireitos(em)
  void fetchCores(em) // 🎨 02/11: voltou de pagar a cor → ela já aparece
  supabase.from('user_colors').select('tier').eq('email', em).maybeSingle().then(({ data }) => {
    const t = (data?.tier ?? '') as ApoioTier
    if (myEmail === em && t && t in APOIO_PERKS && t !== dbTier) { dbTier = t; avisaDireitos() }
  }, () => {})
}
if (typeof document !== 'undefined') document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && pagando()) relePlano() })

// cadastro ANTIGO com emoji no nome: corrige no banco uma vez, no login.
// (nome que era só emoji vira o prefixo do e-mail.)
let fixedName = false
function fixOldEmojiName(u: { email?: string; user_metadata?: Record<string, unknown> } | null | undefined) {
  if (!u || fixedName) return
  const dn = u.user_metadata?.display_name as string | undefined
  if (!dn) return
  const clean = stripEmoji(dn).trim() || u.email?.split('@')[0] || 'Técnico'
  if (clean === dn) return
  fixedName = true
  supabase.auth.updateUser({ data: { display_name: clean } }).then(() => {}, () => {})
}

// 🎨 INTENÇÃO DE APOIO: anota no banco cada passo relevante do modal APOIE
// (abriu opção, copiou Pix, tocou no botão da DM com a escolha). Só pro admin
// cruzar Pix ↔ escolha — nunca aparece pra ninguém, nunca trava o jogo.
export function logApoio(choice: string) {
  ;(async () => {
    try {
      const { data } = await supabase.auth.getUser()
      await supabase.from('apoio_intents').insert({
        email: data?.user?.email?.toLowerCase() ?? null,
        nick: (data?.user?.user_metadata?.display_name as string | undefined) ?? null,
        choice: choice.slice(0, 120),
      })
    } catch { /* silencioso */ }
  })()
}

// 🧪 SÓ A BANCADA (`scripts/teste-elenco`) chama isto, pra ver a coluna do Olheiro
// sem login. O app NUNCA chama.
export function _bancadaApoio(email: string, tier: ApoioTier): void {
  // ⚠️ PEGAJOSO: o `getUser()` do Supabase resolve depois e zeraria `myEmail`.
  bancadaFixa = { email: email.toLowerCase(), tier }
  myEmail = bancadaFixa.email
  dbTier = tier
}
let bancadaFixa: { email: string; tier: ApoioTier } | null = null

// e-mail da conta logada (pra gates de teste de features) — null se deslogado
export function loggedEmail(): string | null { return myEmail }

// 🔑 marcador "esta pessoa JÁ logou ao menos uma vez neste aparelho". Serve SÓ
// pra decidir se mostramos o aviso "sua sessão caiu". Quem NUNCA logou não tem
// o marcador — então nunca vê o aviso (não atrapalha jogador sem conta).
function markHadLogin() { try { localStorage.setItem('esc-had-login', '1') } catch { /* ignora */ } }
export function hadLogin(): boolean { try { return localStorage.getItem('esc-had-login') === '1' } catch { return false } }
// logout "limpo": apaga o marcador ANTES de sair (senão o aviso apareceria pra
// quem saiu de propósito) e desloga de fato.
export function logout() { try { localStorage.removeItem('esc-had-login') } catch { /* ignora */ } return supabase.auth.signOut() }

export function myApoioPerk(): ApoioPerk | null {
  if (!myEmail) return null
  // 💳 o Craque mensal ativo e o batismo valem ouro; vencido, volta pro tier de sempre (planos-regras.ts)
  const tier = tierEfetivo(dbTier ?? FOUNDERS[myEmail], direitos)
  if (!tier) return null
  // 🟢 pele verde de Lenda SÓ na carreira offline (pra quem está no CAREER_GREEN);
  // em qualquer outro contexto, a cor é a do tier normal (ouro etc.).
  if (careerColorCtx === 'offline' && CAREER_GREEN.has(myEmail)) return VERDE_LENDA
  return vesteCor(APOIO_PERKS[tier], corAtiva) // 🎨 02/11: a cor comprada por cima (o tier continua o do plano)
}

// 🎮 ACESSO AO MODO MANUAL (na carreira): liberado pra quem tem o tier Craque
// (prata, R$ 19,90 — o Modo Manual mora nele) ou Lenda (ouro), OU pra quem tem
// o selo `manual` avulso na tabela user_colors. A coluna `manual` é
// consultada à PARTE (query própria) pra que, se ela ainda não existir no banco,
// a leitura das CORES não quebre. Enquanto o Diego não roda o SQL nem libera
// ninguém, só o Lenda destrava — e nada afeta save antigo (isso é o grandfather,
// tratado na carreira, não aqui).
const manualCache = new Map<string, Promise<boolean>>()
export function useHasManual(): boolean {
  const [manualCol, setManualCol] = useState(false)
  const [, bump] = useState(0) // re-render em troca de conta pra reler myApoioPerk()
  useEffect(() => {
    let alive = true
    const check = async (email?: string | null) => {
      bump(n => n + 1)
      const em = (email ?? '').toLowerCase()
      if (!em) { if (alive) setManualCol(false); return }
      // 📉 06/12 (vigia: Vila Yolanda FC lia user_colors ~44×/min numa sala em revelação): tela que monta e desmonta toda hora
      // repetia a leitura a cada montagem. Agora é UMA leitura por conta (guardada aqui); só relê de novo na volta de quem foi pagar.
      if (pagando()) manualCache.delete(em)
      let p = manualCache.get(em)
      if (!p) {
        p = Promise.resolve(supabase.from('user_colors').select('manual').eq('email', em).maybeSingle())
          .then(({ data }) => (data as { manual?: boolean } | null)?.manual === true, () => { manualCache.delete(em); return false })
        manualCache.set(em, p)
      }
      const v = await p
      if (alive) setManualCol(v)
    }
    // 📉 30/10: só relê quando a conta muda (ou voltou de pagar) — antes era a cada volta pro jogo
    let visto: string | null | undefined
    const vez = (email?: string | null) => { const em = (email ?? '').toLowerCase(); if (em === visto && !pagando()) return; visto = em; void check(em) }
    supabase.auth.getSession().then(({ data }) => vez(data?.session?.user?.email), () => {})
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => vez(s?.user?.email))
    return () => { alive = false; sub.subscription.unsubscribe() }
  }, [])
  // 🎮 o Modo Manual vem no Craque (prata) e no Lenda (ouro); ou pelo selo `manual`
  // avulso. Promessa (roxo) é só cor.
  useDireitos() // re-renderiza quando a assinatura/batismo chega do banco
  // (o tier COMPRADO, não o da tela: o ⭐ Craque Salas mensal pinta prata e não tem Manual — 26/10)
  return temManual(myEmail ? (dbTier ?? FOUNDERS[myEmail] ?? null) : null, manualCol, direitos)
}

/** 📺 05/11 (Diego): o CAMPO 2D vem do ⭐ Craque SALAS pra cima — o Manual continua só do Completo pra cima
 *  (*"o botão manual tudo bem não permitir, mas o 2D teria que ter"*). Sem o Manual, o 2D roda no automático. */
export function useTem2D(): boolean {
  const manual = useHasManual()
  const d = useDireitos()
  return manual || d?.mensalPlano === 'craque_salas'
}

// ✉️ TRAVA DE E-MAIL (04/08): o Supabase avisou de bounce alto — e-mail digitado
// errado no cadastro (gmail.con, gmai.com…) faz o "esqueci a senha" voltar e
// arrisca o envio de e-mail do jogo inteiro. Corrige os erros clássicos com
// sugestão e barra domínio temporário ANTES de criar a conta.
// Devolve null = ok, ou a mensagem de erro pra mostrar na tela.
const DOM_CERTO: Record<string, string> = {
  'gmail.con': 'gmail.com', 'gmail.co': 'gmail.com', 'gmail.com.br': 'gmail.com', 'gmail': 'gmail.com',
  'gmai.com': 'gmail.com', 'gmial.com': 'gmail.com', 'gnail.com': 'gmail.com', 'gamil.com': 'gmail.com',
  'gemail.com': 'gmail.com', 'gmaill.com': 'gmail.com', 'gmail.om': 'gmail.com', 'gmail.cm': 'gmail.com', 'gmail.comm': 'gmail.com',
  'hotmail.con': 'hotmail.com', 'hotmal.com': 'hotmail.com', 'hotmial.com': 'hotmail.com', 'hotmail': 'hotmail.com',
  'homail.com': 'hotmail.com', 'hotmails.com': 'hotmail.com', 'hotmail.co': 'hotmail.com',
  'outlook.con': 'outlook.com', 'outlok.com': 'outlook.com', 'outlook': 'outlook.com',
  'iclod.com': 'icloud.com', 'icloud.con': 'icloud.com', 'icloud': 'icloud.com',
  'yahoo.con': 'yahoo.com', 'yaho.com': 'yahoo.com', 'yahoo': 'yahoo.com',
}
const DOM_TEMP = ['temp-mail', 'tempmail', 'mailinator', '10minutemail', 'guerrillamail', 'yopmail', 'trashmail', 'sharklasers', 'getnada', 'dispostable', '.temp']
export function emailProblema(email: string): string | null {
  const em = email.trim().toLowerCase()
  const partes = em.split('@')
  if (partes.length !== 2 || !partes[0]) return 'Esse e-mail não parece completo — confere se tem @ e o final (ex.: nome@gmail.com).'
  const dom = partes[1]
  const certo = DOM_CERTO[dom]
  if (certo) return `Confere o final do e-mail: você escreveu @${dom} — não seria @${certo}? 🧐`
  if (DOM_TEMP.some(t => dom.includes(t))) return 'E-mail temporário não vale: se esquecer a senha, você perde a conta (e as cartas) pra sempre. Usa teu e-mail de verdade.'
  if (!/^[^\s@]+\.[^\s@]{2,}$/.test(dom)) return 'O final do e-mail parece incompleto (ex.: @gmail.com) — dá uma conferida.'
  return null
}
// selo pronto pra colar no fim do nome (' 👑', ' 👑🖋️' pra fundador, ou '').
// O 🖋️ vem GRUDADO no 👑 — quem procura o 👑 no nome (perkFromSelo etc.)
// continua achando, então cor/tier não mudam em nada.
// 🥇🥈🥉 MEDALHA DA SEMANA (13/10, Diego): quem está no TOP 3 do ranking da semana leva a medalha ao
// lado do nome, junto do selo do plano — nas salas e em todo lugar onde o selo vai. Empate: todos os
// empatados levam. Saiu do top 3, perde (o nome é montado de novo ao entrar na próxima sala). A posição
// vem do banco (`esc_vitrine_salas`, campo `eu`) e é LIDA pelo próprio aparelho: ninguém "se dá" medalha
// digitando, porque o stripEmoji tira 🥇🥈🥉 de nome digitado (são pictogramas).
let medalhaSemana = ''
export function minhaMedalhaDaSemana(): string { return medalhaSemana }
export async function carregaMedalhaDaSemana(): Promise<void> {
  // 🏅 19/10: a medalha de AGORA (top 3 da semana) + as GANHAS nos fechos dos últimos 30 dias (`ganhas`, mais nova primeiro)
  try { const v = await buscaVitrine(); medalhaSemana = medalhaDaPos(v?.eu?.pos) + (v?.ganhas ?? '') } catch { /* sem banco: sem medalha */ }
}
// 🎭 NOME FAKE (27/10, Diego: "quem tem plano reserva o nome p sempre… o que tava gratuito irá aparecer joaquim fc fake").
// Quem é GRÁTIS e usa o nome de conta de alguém COM plano (ou de um batismo que não é dele) leva o selo 🎭 FAKE grudado no
// nome — do mesmo jeito que a medalha da semana: quem decide é o BANCO (`esc_meu_nome_fake`), o aparelho só lê. Ninguém tira
// o selo digitando, e ninguém "se dá" ele: o stripEmoji arranca o 🎭 de nome digitado.
export const MARCA_FAKE = ' 🎭FAKE'
let nomeFake = false
export function meuNomeFake(): boolean { return nomeFake }
// ⏸️ 10/11 (Diego: *"tira essa porra de nome fake pra parar de pesar, depois vejo o que é"*): a consulta pesava no banco (~400 ms,
// 73 mil vezes) e entrou na travada de 4 min das 16h14. DESLIGADA: ninguém leva o selo 🎭 FAKE até ele decidir. Religar = true.
const NOME_FAKE_LIGADO = false
export async function carregaNomeFake(): Promise<void> {
  if (!NOME_FAKE_LIGADO) { nomeFake = false; return }
  try { const { data, error } = await supabase.rpc('esc_meu_nome_fake'); if (!error) nomeFake = data === true } catch { /* sem banco: sem selo */ }
}
// 💙 SELO DO PLANO CORAÇÃO (05/11, Diego): opcional, DESLIGADO até a pessoa ligar ("Mostrar meu selo"). É só um 💙 do lado do nome
// — não diz "Plano Coração" em lugar nenhum. Quem decide é o BANCO (`esc_coracao_meu`: aprovado + escolheu mostrar); ninguém se dá
// o selo digitando (o stripEmoji arranca o 💙 de nome digitado). Enquanto a Casa Luca está em teste, só vale na conta liberada
// (quem chama passa a trava `casaLucaLiberada()` — o apoio não importa o sport.ts, pra não puxar o login nas travas de node).
export const SELO_CORACAO = ' 💙'
let seloCoracao = false
export function meuSeloCoracao(): boolean { return seloCoracao }
/** a tela do Plano Coração chama ao ligar/desligar (o nome com o selo é montado de novo ao entrar na próxima sala) */
export function defineSeloCoracao(on: boolean): void { seloCoracao = on }
export async function carregaSeloCoracao(liberada: boolean): Promise<void> {
  if (!liberada) { seloCoracao = false; return }
  try { const { data, error } = await supabase.rpc('esc_coracao_meu'); if (!error) seloCoracao = (data as { selo?: boolean } | null)?.selo === true } catch { /* sem banco: sem selo */ }
}
/** 🛡️📧 02/11: nomes de conta que copiaram um batismo (o banco decide pelo e-mail) — o escudo do batismo não é desenhado pra eles */
let nomesSemEscudoCarregado = false
let nomesSemEscudoPendente:Promise<void>|null=null
export function carregaNomesSemEscudo(): Promise<void> {
  if (nomesSemEscudoCarregado) return Promise.resolve()
  if (nomesSemEscudoPendente) return nomesSemEscudoPendente
  nomesSemEscudoPendente=Promise.resolve().then(async()=>{
    try {
      const { data, error } = await supabase.rpc('esc_nomes_sem_escudo')
      if (!error && Array.isArray(data)) { registraNomesSemEscudo(data as string[]); nomesSemEscudoCarregado = true }
    } catch { /* sem banco: fica como antes */ }
  }).finally(()=>{nomesSemEscudoPendente=null})
  return nomesSemEscudoPendente
}
/** separa o selo 🎭 FAKE do nome (pra desenhar ele como etiqueta vermelha) */
export function separaFake(name: string): { nome: string; fake: boolean } {
  const i = name.indexOf(MARCA_FAKE.trim())
  return i < 0 ? { nome: name, fake: false } : { nome: (name.slice(0, i) + name.slice(i + MARCA_FAKE.trim().length)).replace(/\s+/g, ' ').trim(), fake: true }
}
export function SeloFake() {
  return <span style={{ fontFamily: 'Oswald, sans-serif', fontWeight: 800, fontSize: '0.78em', background: '#C2452F', color: '#fff', borderRadius: 5, padding: '0 5px', marginLeft: 4, letterSpacing: 0.3, whiteSpace: 'nowrap', textTransform: 'uppercase' }}>🎭 FAKE</span>
}

/** o nome com o 🎭 FAKE desenhado como etiqueta (sala de espera, chat) */
export function NomeComFake({ nome }: { nome: string }) {
  const f = separaFake(nome)
  return <>{f.nome}{f.fake && <SeloFake />}</>
}

export function apoioSelo(): string {
  const p = myApoioPerk()
  const selo = p && p.selo ? ` ${p.selo}${myFundadorN() != null ? '🖋️' : ''}${minhaMarcaCor(p.tier)}` : ''
  const base = medalhaSemana ? `${selo || ' '}${medalhaSemana}` : selo
  const coracao = seloCoracao ? SELO_CORACAO : ''
  return nomeFake ? base + coracao + MARCA_FAKE : base + coracao
}

// nome com o selo garantido (sem duplicar — saves antigos já podem ter o emoji)
export function apoioName(name: string): string {
  const fake = (seloCoracao && !name.includes(SELO_CORACAO.trim()) ? SELO_CORACAO : '') + (nomeFake && !name.includes(MARCA_FAKE.trim()) ? MARCA_FAKE : '') // 💙 05/11: o selo do coração vai junto, antes do 🎭
  const p = myApoioPerk()
  const marca = p && !corExtraDoNome(name) ? minhaMarcaCor(p.tier) : '' // 🎨 02/11
  if (!p || !p.selo || name.includes(p.selo)) return (medalhaSemana && !name.includes(medalhaSemana) ? `${name} ${medalhaSemana}` : name) + marca + fake
  return `${name} ${p.selo}${myFundadorN() != null ? '🖋️' : ''}${marca}${medalhaSemana}${fake}`
}

// tira emoji/pictogramas dos nomes digitados (cadastro, sala, time): os selos
// 💎⭐👑 são EXCLUSIVOS de quem apoia — ninguém "se promove" digitando emoji.
export function stripEmoji(s: string): string {
  // \u2063 = selo INVIS\u00CDVEL do tier verde (ver APOIO_PERKS) \u2014 tem que sair
  // daqui tamb\u00E9m, sen\u00E3o dava pra "forjar" a cor verde digitando esse caractere
  // escondido no pr\u00F3prio nome (mesma trava que j\u00E1 existe pros selos vis\u00EDveis).
  return s.replace(/[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\u{1F3FB}-\u{1F3FF}\u200D\uFE0F\uFE0E\u20E3\u2063\u2061\u2062\u2064\u206A-\u206D]/gu, '') // 🎨 02/11: + as marcas da cor adicional
}

// ── BRILHO ────────────────────────────────────────────────────────────────
// keyframes globais injetados UMA vez — qualquer tela usa sem <style> local.
const APOIO_CSS = '@keyframes apoioSheen{0%{transform:translateX(-160%) skewX(-18deg)}100%{transform:translateX(560%) skewX(-18deg)}}'
  + '@keyframes apoioTextShine{0%{background-position:0% center}100%{background-position:200% center}}'
if (typeof document !== 'undefined' && !document.getElementById('apoio-css')) {
  const el = document.createElement('style')
  el.id = 'apoio-css'
  el.textContent = APOIO_CSS
  document.head.appendChild(el)
}

// faixa de luz que varre o elemento (o pai precisa de position:relative +
// overflow:hidden — ou use apoioBox() no style do pai).
export function ApoioSheen({ holo, dur = 3.6 }: { holo: number; dur?: number }) {
  if (holo <= 0) return null
  return <div style={{ position: 'absolute', top: '-60%', bottom: '-60%', left: 0, width: '30%',
    background: `linear-gradient(105deg,transparent,rgba(255,255,255,${(holo * 0.55).toFixed(2)}),transparent)`,
    animation: `apoioSheen ${dur}s ease-in-out infinite`, pointerEvents: 'none', zIndex: 1 }} />
}

// style pro PAI que vai receber o degradê + a varredura (junta com o resto)
export function apoioBox(perk: ApoioPerk): React.CSSProperties {
  return { background: perk.grad, position: 'relative', overflow: 'hidden' }
}

// texto com o degradê da categoria passando por dentro das letras (nome
// dourado brilhando nas tabelas, placar, etc). Sem holo, só a cor sólida.
export function apoioText(perk: ApoioPerk): React.CSSProperties {
  if (perk.holo <= 0) return { color: perk.solid }
  return { background: perk.grad, backgroundSize: '200% auto', WebkitBackgroundClip: 'text',
    backgroundClip: 'text', color: 'transparent', animation: 'apoioTextShine 3s linear infinite' }
}

// marca d'água das PRÉVIAS (o gostinho do dourado nas abas): deixa claro que
// é modelo de teste — a cor de verdade vem pelo APOIE.
export function ApoioPreviewMark() {
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 3, pointerEvents: 'none', display: 'flex', flexDirection: 'column', justifyContent: 'space-around', overflow: 'hidden' }}>
      {[0, 1, 2].map(i => (
        <p key={i} style={{ transform: 'rotate(-16deg)', textAlign: 'center', fontWeight: 900, fontSize: 20, color: 'rgba(0,0,0,.22)', letterSpacing: 2, whiteSpace: 'nowrap', margin: 0, fontFamily: 'Oswald, sans-serif', textTransform: 'uppercase' }}>{tr('✨ prévia · modelo de teste ✨', '✨ preview · test sample ✨')}</p>
      ))}
    </div>
  )
}
