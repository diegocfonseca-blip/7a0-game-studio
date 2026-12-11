// 🏀/⚽ QUAL ESPORTE — fundação do BidLegends (basquete) morando no MESMO app.
// leilaolegends.com → futebol · bidlegendsarena.com → basquete.
//
// SEGURANÇA (regra #1 do Diego — nunca quebrar o futebol): o padrão é SEMPRE
// futebol. Só vira basquete no hostname EXATO do BidLegends ou por escolha
// explícita do usuário. Nenhuma tela de futebol muda por causa disto.
//
// TESTÁVEL ANTES DO DNS: como o domínio bidlegendsarena.com ainda não aponta
// pro site, dá pra ver o modo basquete por ?sport=basquete na URL (ou #basquete).
// A escolha fica gravada no aparelho, então sobrevive à navegação sem o ?sport.

import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import { isInternationalCareerTester } from './career-international'

export type Sport = 'futebol' | 'basquete'

const LS_KEY = 'll_sport' // escolha do usuário neste aparelho

// hostname do basquete. SÓ isto (ou a escolha explícita) vira basquete sozinho.
function sportFromHost(): Sport | null {
  try {
    const h = (window.location.hostname || '').toLowerCase()
    if (h.includes('bidlegends')) return 'basquete'
    if (h.includes('leilaolegends')) return 'futebol'
  } catch { /* sem window */ }
  return null
}

// override de teste pela URL: ?sport=basquete|futebol  ou  #basquete|#futebol
function sportFromUrl(): Sport | null {
  try {
    const q = new URLSearchParams(window.location.search).get('sport')
    const raw = (q || window.location.hash.replace(/^#/, '')).trim().toLowerCase()
    if (raw === 'basquete' || raw === 'basket' || raw === 'nba') return 'basquete'
    if (raw === 'futebol' || raw === 'futbol' || raw === 'soccer') return 'futebol'
  } catch { /* ignora */ }
  return null
}

function readStored(): Sport | null {
  try {
    const v = localStorage.getItem(LS_KEY)
    if (v === 'futebol' || v === 'basquete') return v
  } catch { /* ignora */ }
  return null
}

// prioridade: URL (teste) > escolha salva > hostname > futebol (padrão seguro)
function resolveSport(): Sport {
  return sportFromUrl() ?? readStored() ?? sportFromHost() ?? 'futebol'
}

let current: Sport = resolveSport()
let unlocked = false // 🔒 conta liberada no basquete (BASQUETE_TESTERS) — ver applyUnlock
// se veio pela URL, grava a escolha (pra colar mesmo depois de trocar de tela)
if (sportFromUrl()) { try { localStorage.setItem(LS_KEY, current) } catch { /* ignora */ } }

const listeners = new Set<() => void>()

// 🔒 20/10: quem NÃO é conta liberada no basquete enxerga SEMPRE futebol, venha o link com ?sport=basquete, a escolha
// guardada no aparelho ou o endereço bidlegendsarena.com. Antes só a home olhava a trava; as telas que leem o esporte
// (ajustes da partida, álbum, salas…) abriam o basquete pra qualquer um que chegasse com esse link.
// `unlocked` é declarado mais abaixo (é `let` de módulo): só é lido quando alguém chama, nunca na carga.
export function getSport(): Sport { return unlocked ? current : 'futebol' }

export function setSport(s: Sport): void {
  if (s === current) return
  current = s
  try { localStorage.setItem(LS_KEY, s) } catch { /* ignora */ }
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}

export function onSportChange(fn: () => void): () => void {
  listeners.add(fn)
  return () => { listeners.delete(fn) }
}

// hook React: [esporte, trocar]
export function useSport(): [Sport, (s: Sport) => void] {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return [unlocked ? current : 'futebol', setSport] // 🔒 mesma trava do getSport
}

// 🔒 ACESSO ANTECIPADO AO BASQUETE — regra do Diego (26/07): enquanto o
// BidLegends está em construção, NADA de basquete pode aparecer pra ninguém.
// SÓ estas contas veem o seletor ⚽/🏀; pra todo o resto o app é 100% futebol,
// sem UMA vírgula a mais na tela. Trava é por CONTA logada (não por domínio):
// vale mesmo no leilaolegends.com quando o Diego entra na conta dele.
const BASQUETE_TESTERS = new Set(['diego.c.fonseca@gmail.com'])

// 🏀🔒 19/11 (Diego: *"modo carreira irá ficar em breve no basquete"*): quando o BidLegends abrir pra todos, a CARREIRA do basquete
// fica com o selo EM BREVE (vai virar a "EUA Oficial" — plano em docs/carreira-eua-oficial-plano.md). Só as contas testers seguem
// entrando. Liberar pra todos = `true` aqui. (A régua é a LISTA de testers, não o `unlocked`, que vira geral no lançamento.)
const BASQUETE_CARREIRA_GERAL = false
let basqueteTester = false
export function carreiraBasqueteLiberada(): boolean { return BASQUETE_CARREIRA_GERAL || basqueteTester }
/** 🏀🇺🇸 19/11: a carreira EUA Oficial (franquia real da NBA, sem sobe e desce) — por enquanto SÓ na conta do Diego (testers).
 *  Liberar pra todos = `EUA_OFICIAL_GERAL = true`. */
const EUA_OFICIAL_GERAL = false
export function euaOficialLiberado(): boolean { return EUA_OFICIAL_GERAL || basqueteTester }
function applyUnlock(email?: string | null): void {
  const u = !!email && BASQUETE_TESTERS.has(email.toLowerCase())
  basqueteTester = u
  if (u === unlocked) return
  unlocked = u
  // deslogou / trocou pra conta comum: volta pro futebol NA HORA (nada de
  // basquete sobra na tela de quem não é tester).
  if (!u && current === 'basquete') current = 'futebol'
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
// 🇧🇷 BRASIL OFICIAL (15/11): carreira com clubes REAIS. Em construção → só a conta do Diego (a mesma lista do basquete)
// até ele testar e mandar liberar. Plano em docs/carreira-oficial-plano.md. Liberar = trocar a régua aqui.
let oficialTeste = false
/** só pras travas (`npm run brasil-oficial`) */
export function _forcaBrasilOficialParaTeste(v: boolean) { oficialTeste = v }
// 🟢 18/11 (Diego: "publique pra todos já!"): LIBERADO PRA TODOS. `false` aqui = volta só pra conta dele.
const BRASIL_OFICIAL_GERAL = true
export function brasilOficialLiberado(): boolean { return BRASIL_OFICIAL_GERAL || unlocked || oficialTeste }
export function useBrasilOficial(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return BRASIL_OFICIAL_GERAL || unlocked || oficialTeste
}
/** a conta do Diego (e o navegador de teste) — as PRÉVIAS que ainda não foram liberadas leem isto, não o Brasil Oficial */
export function useSoDiego(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return unlocked || oficialTeste
}
// 👀 18/11 (Diego: "publique… e tudo p minha conta só até agora"): as novidades de 17/11 (ônibus em jogo grande, balada e clube
// de lazer no mapa, mais gente no portão, 1 linha a mais nos dias, cena do bairro na Central, futevôlei na noitada) ficam SÓ na
// conta dele até ele mandar liberar. Liberar = trocar a régua aqui (mesma lista do Brasil Oficial).
// 🟢 18/11 (Diego: "isso tudo aqui já pode pra todos… carreira antiga também"): LIBERADO PRA TODOS. `false` aqui = volta só pra conta dele.
const NOVIDADES_17_11_GERAL = true
export function previaDiego(): boolean { return NOVIDADES_17_11_GERAL || unlocked || oficialTeste }
export function usePreviaDiego(): boolean { const so = useSoDiego(); return NOVIDADES_17_11_GERAL || so }
// 📺 18/11 (Diego: "pode publicar tudo na minha conta já"): a Central nova de 18/11 (Próximos jogos, lista "Antes da estreia", TV depois
// do 1º jogo, sem feira, torcida chegando na estreia em casa, "Ver no mapa" no lugar certo) SÓ na conta dele. Liberar = `true` aqui.
// 🟢 18/11 (Diego: "pode publicar p todos já"): LIBERADO PRA TODOS. `false` aqui = volta só pra conta dele.
const CENTRAL_18_11_GERAL = true
export function previaCentral(): boolean { return CENTRAL_18_11_GERAL || unlocked || oficialTeste }
export function usePreviaCentral(): boolean { const so = useSoDiego(); return CENTRAL_18_11_GERAL || so }
// 🧪 só no modo de desenvolvimento (o build de produção apaga este bloco): liga o Brasil Oficial no navegador de teste, pra
// conferir as telas sem a conta do Diego. `window.__brasilOficialDev()` no console.
if (import.meta.env?.DEV && typeof window !== 'undefined') (window as unknown as Record<string, unknown>).__brasilOficialDev = () => { oficialTeste = true; listeners.forEach(fn => { try { fn() } catch { /* ignora */ } }) }
// 🌙 TEMA NOTURNO — decisão do Diego (03/08): por enquanto SÓ a conta dele vê o
// botão e consegue ligar (vai virar REGALIA DE PLANO PAGO depois — aí a trava
// troca de "lista de e-mails" pra "tier de apoio" num lugar só). Conta sem
// direito: se o noturno estiver ligado por qualquer caminho (localStorage/URL),
// é DESLIGADO na hora que o login resolve — o claro é o padrão de todos.
const TEMA_TESTERS = new Set(['diego.c.fonseca@gmail.com'])
let temaLiberado = false
function applyTemaUnlock(email?: string | null): void {
  const u = !!email && TEMA_TESTERS.has(email.toLowerCase())
  if (u === temaLiberado) return
  temaLiberado = u
  if (!u) {
    try {
      if (document.documentElement.classList.contains('noturno')) {
        document.documentElement.classList.remove('noturno')
        localStorage.setItem('esc-tema', 'claro')
      }
    } catch { /* segue no claro */ }
  }
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
export function useTemaLiberado(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return temaLiberado
}

// 🕴️ AGÊNCIA 2.0 — decisão do Diego (03/08): por enquanto SÓ contas de teste.
// (histórico: nasceu como teste fechado por lista de conta. Desde 03/08 está
// geral — a lista abaixo virou só o plano B.)
// A MESMA chave libera a ESCADA (Várzea + régua) e o baralho 'todos'.
// 🔓 LIBERADO GERAL (03/08, ordem do Diego: "pode liberar já pra todos o novo
// carreira") — a carreira nova (Agência 2.0 + Escada/Várzea + baralho todos +
// Estrutura) vale pra TODO MUNDO. Pra voltar ao teste fechado: AGENCIA_GERAL
// = false e a lista de testers reassume.
const AGENCIA_GERAL = true
// ⚠️ LEIA O VALOR, NÃO O COMENTÁRIO. `AGENCIA_GERAL = true` desde 03/08: a
// Agência 2.0 vale pra TODA CONTA. Esta lista é só o fallback caso volte ao
// teste fechado.
// 🚧 O QUE "GERAL" NÃO QUER DIZER (Diego 16/08, e ele tem razão): NÃO liberou
// pra carreira ANTIGA. Só carreira criada DEPOIS de 03/08 nasce com a flag —
// "saves antigos intocados", nas palavras do commit. Carreira sem a flag segue
// 100% como era e NÃO grava nada em ranking (nem no global, nem no da home):
// as travas estão em pyramidseason.tsx (4001, 4419, 4450) e copa-mundo.tsx.
const AGENCIA_TESTERS = new Set([
  'diego.c.fonseca@gmail.com',
  'msb102010@hotmail.com',
  'denilson.stifler10@gmail.com',
])
let agenciaOk = AGENCIA_GERAL
function applyAgenciaUnlock(email?: string | null): void {
  const u = AGENCIA_GERAL || (!!email && AGENCIA_TESTERS.has(email.toLowerCase()))
  if (u === agenciaOk) return
  agenciaOk = u
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
export function agenciaLiberada(): boolean { return agenciaOk }
// 🪜 ESCADA DE CATEGORIAS na carreira: anda junto com a Agência (mesma chave).
// ⚠️ o comentário antigo aqui dizia "por enquanto SÓ o Diego testa" e ficou pra
// trás em 03/08 — já enganou sessão (16/08). Hoje: carreira NOVA de qualquer
// conta nasce com a escada; carreira antiga continua sem.
export function escadaLiberada(): boolean { return agenciaOk }
export function useEscadaLiberada(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return agenciaOk
}
// hook React: re-renderiza quando o login resolve/troca de conta
export function useAgenciaLiberada(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return agenciaOk
}


// 🛍️ LOJA DO CLUBE — 🔓 LIBERADA GERAL (15/09, ordem do Diego).
// Nasceu em teste fechado na conta dele (*"pode aprovar tudo que fizemos, só pro
// e-mail do usuário diego.c.fonseca@gmail.com"*) e foi liberada pra todo mundo no
// mesmo dia: *"tá tudo aprovado, pode publicar pra todos: na loja, ou vendas de
// camisas, bico passo a passo, enfim tudo pro meu usuário agora pra todos também"*.
//
// ⚠️ A trava não some, vira interruptor: pra voltar ao teste fechado é só pôr
// LOJA_GERAL = false e a lista reassume sozinha. E vale lembrar que a Loja tem uma
// SEGUNDA porta natural — só existe pra quem construiu a obra 🛍️ Loja do Clube no
// estádio, então liberar aqui não muda nada pra quem ainda não chegou lá.
const LOJA_GERAL = true
const LOJA_TESTERS = new Set(['diego.c.fonseca@gmail.com'])
let lojaOk = LOJA_GERAL
function applyLojaUnlock(email?: string | null): void {
  const u = LOJA_GERAL || (!!email && LOJA_TESTERS.has(email.toLowerCase()))
  if (u === lojaOk) return
  lojaOk = u
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}

// 🏆📊 RANKING POR DIVISÕES (07/12, Diego: "consegue fazer tudo mas só p minha conta por enquanto"): Série A–D + Várzea de 20
// e a Fila; sobe 4 / cai 4 toda segunda. Banco: `esc_div_painel` (migration 20261207200000_ranking_divisoes.sql). Prêmio ainda
// NÃO é entregue (`esc_div_premios_ligado` = false). Liberar geral = DIVISOES_GERAL = true (e ligar os prêmios no banco).
const DIVISOES_GERAL = true // 🟢 07/12: Diego "pod publicar pra todos"
const DIVISOES_TESTERS = new Set(['diego.c.fonseca@gmail.com', 'gfpicolo13@gmail.com']) // + Futpoint FC (07/12, Diego: "só p mim e futpoint")
let divisoesOk = DIVISOES_GERAL
function applyDivisoes(email?: string | null): void {
  const u = DIVISOES_GERAL || (!!email && DIVISOES_TESTERS.has(email.toLowerCase()))
  if (u === divisoesOk) return
  divisoesOk = u
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
// 🏆📣 11/12 SEGUNDA DO RANKING POR DIVISÕES (Diego: "Ok pode fazer tudo isso", mockup ranking-divisoes-segunda-v2.png): prêmio do
// top 4 (cartas + moedas pra carreira), aviso de quem caiu/entrou/saiu, selo do campeão, zoeira entre amigos e taças no perfil.
// Banco: migration 20261211060000_div_segunda.sql (o banco também só paga as contas de `esc_div_testers()` enquanto
// `esc_div_premios_ligado()` = false). Liberar geral = DIV_SEGUNDA_GERAL = true + ligar os prêmios no banco.
const DIV_SEGUNDA_GERAL = true // 🟢 11/12: Diego "pode ativar e publicar… p todos… se não quem ganhar não leva"
const DIV_SEGUNDA_TESTERS = new Set(['diego.c.fonseca@gmail.com'])
let divSegundaOk = DIV_SEGUNDA_GERAL
function applyDivSegunda(email?: string | null): void {
  const u = DIV_SEGUNDA_GERAL || (!!email && DIV_SEGUNDA_TESTERS.has(email.toLowerCase()))
  if (u === divSegundaOk) return
  divSegundaOk = u
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
export function divSegundaLiberada(): boolean { return divSegundaOk }
export function useDivSegunda(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return divSegundaOk
}
// 🔨 11/12 LEILÃO FANTASY (Diego: "podemos começar a fazer já tudo só p mim e futpoint"): liga de amigos com a Série A 2027,
// rodada todo dia às 21h. Banco: migration 20261211080000_leilao_fantasy.sql (o banco também trava em `esc_fantasy_pode()`).
const FANTASY_GERAL = false
const FANTASY_TESTERS = new Set(['diego.c.fonseca@gmail.com', 'gfpicolo13@gmail.com'])
let fantasyOk = FANTASY_GERAL
function applyFantasy(email?: string | null): void {
  const u = FANTASY_GERAL || (!!email && FANTASY_TESTERS.has(email.toLowerCase()))
  if (u === fantasyOk) return
  fantasyOk = u
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
export function useFantasy(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return fantasyOk
}
// 🔎 08/12 AJUSTES DA HOME PRO GOOGLE (Diego: "pode publicar na minha conta apenas p eu ver por enquanto"): foto da vitrine sem
// escudo (home-leilao-v08.webp), "Como jogar" do topo → /como-jogar/ e 3 selos no rodapé. Liberar geral = HOME_GOOGLE_GERAL = true.
const HOME_GOOGLE_GERAL = true // 🟢 08/12: Diego "pode liberar o 1"
const HOME_GOOGLE_TESTERS = new Set(['diego.c.fonseca@gmail.com'])
let homeGoogleOk = HOME_GOOGLE_GERAL
function applyHomeGoogle(email?: string | null): void {
  const u = HOME_GOOGLE_GERAL || (!!email && HOME_GOOGLE_TESTERS.has(email.toLowerCase()))
  if (u === homeGoogleOk) return
  homeGoogleOk = u
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
// 🚪 09/12 FIM DAS COPAS IGUAL AO DA LIGA (Diego: "esses daqui me parecem melhores a serem copiados… Pode"): Copa do Mundo,
// Libertadores, Champions, Mundial e regionais acabam, a festa do campeão passa (e o pacote do campeão é aberto) e a tela fecha
// sozinha — todo mundo cai no fim padrão da sala, sem o "Voltar à sala". Só Diego + Futpoint até ele mandar liberar.
const FIM_AUTO_COPA_GERAL = true // 🟢 09/12: Diego "seria p todos e N só p mim e futpoint"
const FIM_AUTO_COPA_TESTERS = new Set(['diego.c.fonseca@gmail.com', 'gfpicolo13@gmail.com'])
let fimAutoCopaOk = FIM_AUTO_COPA_GERAL
function applyFimAutoCopa(email?: string | null): void {
  const u = FIM_AUTO_COPA_GERAL || (!!email && FIM_AUTO_COPA_TESTERS.has(email.toLowerCase()))
  if (u === fimAutoCopaOk) return
  fimAutoCopaOk = u
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
export function useFimAutoCopa(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return fimAutoCopaOk
}
// 🧭 09/12 CRIAR SALA PASSO A PASSO (Diego, depois de uma live: *"quem não entende do jogo entra lá pra criar a sala, não entende
// nada"* → *"E se for passo a passo… a cada passo uma decisão"*). Mockup `scripts/mockups/criar-sala-passos.png`. Os blocos de sempre,
// um por tela (Jogo → Leilão → Time → … → Sala), com Voltar/Próximo; nada de opção nova. false = volta a tela de blocos abertos.
const CRIAR_PASSOS_GERAL = true
const CRIAR_PASSOS_TESTERS = new Set(['diego.c.fonseca@gmail.com', 'gfpicolo13@gmail.com'])
let criarPassosOk = CRIAR_PASSOS_GERAL
function applyCriarPassos(email?: string | null): void {
  const u = CRIAR_PASSOS_GERAL || (!!email && CRIAR_PASSOS_TESTERS.has(email.toLowerCase()))
  if (u === criarPassosOk) return
  criarPassosOk = u
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
export function useCriarPassos(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return criarPassosOk
}
export function useHomeGoogle(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return homeGoogleOk
}
export function useDivisoesLiberado(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return divisoesOk
}
export function lojaLiberada(): boolean { return lojaOk }
export function useLojaLiberada(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return lojaOk
}

// 🔨🎬 REVELAÇÃO CINEMA (em teste, 03/08): a revelação do martelo ganha tremida
// de tela, brilho/confete na Lenda e o selo "QUASE!". SÓ a conta do Diego vê,
// pra ele sentir ao vivo (com os SONS reais do jogo) antes de liberar pra todos.
// Não muda NADA da lógica do leilão — é só a cara do momento. Liberar geral: é
// só trocar a lista por AGENCIA_GERAL-style ou esvaziar a checagem.
// 🔓 LIBERADO GERAL (04/08, ordem do Diego): a Revelação Cinema é PRA TODOS.
// Pra voltar ao teste fechado: REVEAL_CINEMA_GERAL = false e a lista reassume.
const REVEAL_CINEMA_GERAL = true
const REVEAL_CINEMA_TESTERS = new Set(['diego.c.fonseca@gmail.com'])
let revealCinema = REVEAL_CINEMA_GERAL
function applyRevealCinema(email?: string | null): void {
  const u = REVEAL_CINEMA_GERAL || (!!email && REVEAL_CINEMA_TESTERS.has(email.toLowerCase()))
  if (u === revealCinema) return
  revealCinema = u
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
export function revealCinemaOn(): boolean { return revealCinema }
export function useRevealCinema(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return revealCinema
}

// ⚽🧪 MODO TESTE DO PÊNALTI (temporário, Diego 12/08): pro Diego CONFERIR os dois
// modos (Você bate / Bate sozinho) sem esperar a raridade de 0-2/temporada, na conta
// dele o pênalti aparecia em TODO jogo decisivo de última hora. Pra todo mundo continua
// raro (0-2/temporada). ✅ Diego já testou (12/08, ficou "pênalti toda hora, dá nem pra
// jogar direito") — desligado. Sua conta agora segue a raridade normal como todo mundo.
// 🎽 15 FORMAÇÕES (em construção, 26/08 — martelo do Diego): o seletor de
// formação da CARREIRA passa a ter 15 opções em 3 estilos (ofensivas/posse/
// retranca) e o campinho ganha os desenhos novos (losango, alas, líbero) com
// altura padrão. Por enquanto SÓ a conta do Diego vê — pra todo o resto o
// seletor segue com as 5 de sempre e o campinho fica EXATAMENTE como era.
// 🔓 LIBERADO PRA TODO MUNDO em 28/08 (ordem do Diego: "libera o modo técnico
// pra todos, que consequentemente também as novas formações"). A lista de
// testers fica aqui vazia só como interruptor de emergência: é só voltar
// `formacoes15Ok = false` no começo e repovoar o Set que tudo volta a ser teste
// fechado, sem mexer em mais nada do jogo.
// ⚠️ ONDE VALE: carreira SOLO (offline). No ONLINE ninguém contrata técnico —
// então lá o seletor segue com as 5 de sempre, senão o time ficaria preso numa
// formação só, sem caminho pra destravar. A trava fica nas telas.
const FORMACOES15_TESTERS = new Set<string>([])
let formacoes15Ok = true
function applyFormacoes15(email?: string | null): void {
  const u = true // liberado geral; o Set acima é só o interruptor de emergência
  void email; void FORMACOES15_TESTERS
  if (u === formacoes15Ok) return
  formacoes15Ok = u
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
export function formacoes15On(): boolean { return formacoes15Ok }
export function useFormacoes15(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return formacoes15Ok
}

// 🔎 ALICIAR JOGADOR (teste fechado, 26/08): dentro da área de aliciar do
// Elenco (carreira), a lista de JOGADORES dos clubes só aparece pra estas
// contas — todo o resto (quando a feature abrir) vê apenas o técnico.
// 🔒 SONDAR JOGADOR: DESLIGADO PRA TODO MUNDO, O DIEGO INCLUSIVE (28/08).
// Palavras dele: "não, jogador não. Só técnico do time por enquanto, cara.
// Inclusive tira da minha conta agora, só o técnico, pra eu ver como aparecerá
// pra todo mundo também." Ou seja: a área de Sondar mostra SÓ o técnico do
// clube, na conta dele igual à de qualquer pessoa — sem versão especial.
// O código do sondar jogador continua inteiro no jogo, só não desenha.
// 🔓 VOLTOU, COMO BENEFÍCIO DO OLHEIRO (ordem do Diego 07/09): *"quero q tenha
// jogador novamente de volta junto c técnico… só quem for lenda consegue sondar
// lendas p baixo, e só quem for craque consegue ver jogadores craques p baixo,
// igual já funciona c overall"*. Ou seja: a lista de jogadores existe pra TODO
// MUNDO que tem Olheiro (⭐ Craque = prata · 👑 Lenda = ouro), e a régua de
// quem pode sondar quem é a MESMA do overall (`olheiroTier` em pyramidseason):
// prata sonda fame < 5, ouro sonda tudo. Quem não tem Olheiro vê a porta.
// Este Set ficou só como INTERRUPTOR DE EMERGÊNCIA: `aliciarJogOk = false` no
// começo + e-mails no Set = volta a ser teste fechado sem mexer em mais nada.
const ALICIAR_JOG_TESTERS = new Set<string>([])
let aliciarJogOk = true
function applyAliciarJog(email?: string | null): void {
  const u = true // liberado geral (pra quem tem Olheiro); o Set acima é só o interruptor
  void email; void ALICIAR_JOG_TESTERS
  if (u === aliciarJogOk) return
  aliciarJogOk = u
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
export function useAliciarJogador(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return aliciarJogOk
}

// 👑 KINGS LEAGUE na Partida Rápida (15/10) — só a conta do Diego até ele aprovar (`docs/conceito-kings-league.md`)
// 10/11 (Diego: *"por enquanto a kings poderá ver apenas eu e o henriquejunger07"*): o Rossini Money (16/10) saiu da lista.
// O Campo 2D da Kings segue esta MESMA lista (`useKingsLiberada` no Botao2D e no LiveScoreCard).
const KINGS_TESTERS = new Set(['diego.c.fonseca@gmail.com', 'henriquejunger07@gmail.com', 'kelvinoliveiraandradeenunes@gmail.com']) // 👑 10/11: K9 FC liberado pelo Diego
// 🟢 12/11 (Diego: *"pode publicar pra todos e coloca uma de graça, igual às salas rápidas"*): Kings liberada pra TODOS. Criar a sala
// conta como a sala grátis do dia (o gatilho `esc_sala_por_dia` vale pra qualquer sala): depois, 🎟️ 3 salas R$ 4,90 · ⭐ Craque Salas.
// `false` volta a fechar só nos testadores.
export const KINGS_GERAL = true
let kingsOk = KINGS_GERAL
function applyKings(email?: string | null): void {
  const u = KINGS_GERAL || (!!email && KINGS_TESTERS.has(email.toLowerCase()))
  if (u === kingsOk) return
  kingsOk = u
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
export function useKingsLiberada(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return kingsOk
}

// 🌴 VICE CITY (19/11, Diego: *"pode fazer adorei"* — mockup `scripts/mockups/vice-city-pregao.png`): sala online de Pregão aberto com
// cartas de golpe. Nasce só na conta do Diego; `VICE_CITY_GERAL = true` libera pra todo mundo.
const VICE_CITY_TESTERS = new Set(['diego.c.fonseca@gmail.com', 'gfpicolo13@gmail.com']) // + Futpoint FC (19/11, Diego: "publique p mim e futpoint testarmos")
export const VICE_CITY_GERAL = true // 🟢 19/11: liberado pra todos (Diego: "Pode publicar p todos já")
let viceOk = VICE_CITY_GERAL
// 🎬 03/12 (Diego: *"faça p mim e futpoint apenas"*): cada carta de golpe vira CENA entre os escudos (mockup `scripts/mockups/vice-cenas-top4.webm`).
// Quem não está na lista continua vendo a faixa de texto de sempre. Liberar pra todos = `VICE_CENAS_GERAL = true`.
const VICE_CENAS_TESTERS = new Set(['diego.c.fonseca@gmail.com', 'gfpicolo13@gmail.com'])
export const VICE_CENAS_GERAL = true // 🟢 03/12: "Publique pra todos já"
let viceCenasOk = VICE_CENAS_GERAL
function applyVice(email?: string | null): void {
  const u = VICE_CITY_GERAL || (!!email && VICE_CITY_TESTERS.has(email.toLowerCase()))
  const c = VICE_CENAS_GERAL || (!!email && VICE_CENAS_TESTERS.has(email.toLowerCase()))
  if (u === viceOk && c === viceCenasOk) return
  viceOk = u; viceCenasOk = c
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
// 🧭 FLUXO NOVO DA CENTRAL (19/11, mockup `scripts/mockups/fluxo-central-jogo.png`, aprovado: *"pode aprovar pra todos e ver o 3D
// também"*): os dias e os acontecimentos (ônibus chegando…) ficam SÓ na Central; no dia do jogo a Central pergunta 📺 Campo 2D ou
// 🏟️ Campo 3D; a aba Jogos não mostra jogo parado; o mapa ganha "← Voltar pra Central". Nasce na conta do Diego; `FLUXO_CENTRAL_GERAL`.
const FLUXO_CENTRAL_TESTERS = new Set(['diego.c.fonseca@gmail.com'])
export const FLUXO_CENTRAL_GERAL = true
let fluxoCentralOk = FLUXO_CENTRAL_GERAL
function applyFluxoCentral(email?: string | null): void {
  const u = FLUXO_CENTRAL_GERAL || (!!email && FLUXO_CENTRAL_TESTERS.has(email.toLowerCase()))
  if (u === fluxoCentralOk) return
  fluxoCentralOk = u
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
export function useFluxoCentral(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return fluxoCentralOk
}
// 🧭 CENTRAL DIRETA (22/11, mockups `scripts/mockups/central-nova-*.png`, Diego: *"Sim"*): sem dias pra passar — a Central abre no
// PRÓXIMO JOGO; a cena da semana (ônibus, obra, boteco, balada…) vem antes, num banner com "Seguir"; a escolha 2D/3D/Placar fica numa
// fileira de botões pequenos. Nasce na conta do Diego; `CENTRAL_DIRETA_GERAL = true` libera pra todos.
const CENTRAL_DIRETA_TESTERS = new Set(['diego.c.fonseca@gmail.com'])
export const CENTRAL_DIRETA_GERAL = true // 🟢 22/11: liberada pra todos (Diego: *"publique também a central nova já pra todos"*)
let centralDiretaOk = CENTRAL_DIRETA_GERAL || (() => { try { return localStorage.getItem('esc-central-direta-dev') === '1' } catch { return false } })() // 🧪 bancada: liga sem conta
function applyCentralDireta(email?: string | null): void {
  let dev = false; try { dev = localStorage.getItem('esc-central-direta-dev') === '1' } catch { /* sem aparelho */ }
  const u = CENTRAL_DIRETA_GERAL || dev || (!!email && CENTRAL_DIRETA_TESTERS.has(email.toLowerCase()))
  if (u === centralDiretaOk) return
  centralDiretaOk = u
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
export function useCentralDireta(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return centralDiretaOk
}
// 🏟️ MAPA EM 3D (19/11, Diego: *"gostaria de ver novamente em 3D com jogadores com base no último boneco… e não mais aquele jogo de
// botão… só no campo do mapa. Na aba de jogos mantém igual"*): o estádio do MAPA volta a mostrar a partida em 3D (boneco novo), com a
// abertura girando o estádio e a câmera de TV. A aba Jogos segue no 2D. Nasce só na conta do Diego; `MAPA_3D_GERAL = true` libera.
const MAPA_3D_TESTERS = new Set(['diego.c.fonseca@gmail.com'])
export const MAPA_3D_GERAL = true
let mapa3dOk = MAPA_3D_GERAL
let mapa3dQA = false
/** 🧪 só a bancada (`scripts/mapa3d/bancada.html`) chama: liga o 3D do mapa sem login */
export function qaLigaMapa3D(): void { mapa3dQA = true; applyMapa3d(null) }
function applyMapa3d(email?: string | null): void {
  const u = MAPA_3D_GERAL || mapa3dQA || (!!email && MAPA_3D_TESTERS.has(email.toLowerCase()))
  if (u === mapa3dOk) return
  mapa3dOk = u
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
export function mapa3dLiberado(): boolean { return mapa3dOk }
// 🔨 JANELA NOVA (21/11, desenho aprovado pelo Diego): na carreira solo, apertar 🔨 Leilão não cai mais no Sondar/"Contratos e vendas" —
// sondar e pôr à venda moram no 🛒 Mercado (a temporada toda), o Leilão pede uma CONFIRMAÇÃO e os contratos vencendo ganham uma
// tela grande só deles. Nasce só na conta do Diego; `JANELA_NOVA_GERAL = true` libera. 🧪 no `vite` de bancada, `?janela=1` liga.
const JANELA_NOVA_TESTERS = new Set(['diego.c.fonseca@gmail.com'])
export const JANELA_NOVA_GERAL = true // 🟢 21/11: liberada pra todos ("publica tudo já, pra todo mundo")
let janelaNovaQA = false
try { janelaNovaQA = import.meta.env.DEV && typeof location !== 'undefined' && new URLSearchParams(location.search).get('janela') === '1' } catch { /* fora do navegador (travas em node): fica desligado */ }
let janelaNovaOk = JANELA_NOVA_GERAL || janelaNovaQA
/** 🧪 só as travas (`npm run janela-nova`) chamam */
export function _forcaJanelaNovaParaTeste(v: boolean): void { janelaNovaQA = v; applyJanelaNova(null) }
function applyJanelaNova(email?: string | null): void {
  const u = JANELA_NOVA_GERAL || janelaNovaQA || (!!email && JANELA_NOVA_TESTERS.has(email.toLowerCase()))
  if (u === janelaNovaOk) return
  janelaNovaOk = u
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
export function janelaNovaLiberada(): boolean { return janelaNovaOk }
export function useJanelaNova(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return janelaNovaOk
}
export function useMapa3D(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return mapa3dOk
}
export function useViceCity(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return viceOk
}
/** 🆕 03/12: as cartas novas (Esconderijo, Lucia meu amor) só saem nas salas que rodam no aparelho do Diego/Futpoint */
export function viceCartasTeste(): boolean { return viceCenasOk }
export function useViceCenas(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return viceCenasOk
}

// ⚡ MODO POKÉMON na Partida Rápida (25/10) — Diego e Futpoint FC, em teste (`docs/conceito-pokemon.md`). Pikachu & cia são
// marca da Nintendo: abrir pra todo mundo é decisão dele (avisado).
const POKEMON_TESTERS = new Set(['diego.c.fonseca@gmail.com', 'gfpicolo13@gmail.com'])
let pokemonOk = false
function applyPokemon(email?: string | null): void {
  const u = !!email && POKEMON_TESTERS.has(email.toLowerCase())
  if (u === pokemonOk) return
  pokemonOk = u
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
/** 🧪 só bancada */
export function applyPokemonBancada(): void { pokemonOk = true; listeners.forEach(fn => { try { fn() } catch { /* ignora */ } }) }
export function usePokemonLiberado(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return pokemonOk
}

// 🚶 FAN ZONE NO MAPA 3D (07/11, Diego: *"pode p eu testar"*): andar pelo bairro com o boneco 3D, entrar pelo portão da torcida e
// sentar numa cadeira pra ver o jogo. Só a conta dele; liberar geral = FANZONE_GERAL = true.
const FANZONE_GERAL = true // 15/11: passeio liberado junto do mapa público, por autorização de Diego.
const FANZONE_TESTERS = new Set(['diego.c.fonseca@gmail.com'])
let fanZoneOk = FANZONE_GERAL
function applyFanZone(email?: string | null): void {
  const u = FANZONE_GERAL || (!!email && FANZONE_TESTERS.has(email.toLowerCase()))
  if (u === fanZoneOk) return
  fanZoneOk = u
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
/** 🧪 só bancada (página de QA do mapa) */
export function applyFanZoneBancada(): void { fanZoneOk = true; listeners.forEach(fn => { try { fn() } catch { /* ignora */ } }) }
export function useFanZoneLiberada(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return fanZoneOk
}

// 📋 LIGA DRAFT (19/10) — só a conta do Diego CRIA (ordem dele: *"só pro meu usuário… ninguém pode ver"*). Quem ele chamar
// com código + senha entra e joga normal; a sala não aparece na lista de salas abertas. Liberar geral = LIGA_DRAFT_GERAL = true.
const LIGA_DRAFT_GERAL = false
const LIGA_DRAFT_TESTERS = new Set(['diego.c.fonseca@gmail.com'])
let ligaDraftOk = LIGA_DRAFT_GERAL
function applyLigaDraft(email?: string | null): void {
  const u = LIGA_DRAFT_GERAL || (!!email && LIGA_DRAFT_TESTERS.has(email.toLowerCase()))
  if (u === ligaDraftOk) return
  ligaDraftOk = u
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
export function useLigaDraftLiberada(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return ligaDraftOk
}

// 📋🏆 MINHA LIGA DRAFT (01/11) — variante da Liga Draft com as regras fechadas com o Diego (docs/pendencias.md, "Minhas Ligas
// + Draft"): 1ª temporada com o leilão NORMAL, draft de 45 s por vez com ✋ pronto, o dono pode pular, tempo acabou = perde a vez.
// Só Diego e Futpoint FC VEEM e CRIAM; quem eles chamarem com código + senha entra e joga normal. Liberar geral = MINHA_LIGA_DRAFT_GERAL.
// 🟢 05/11: LIBERADA PRA TODOS (Diego: *"libere já… a Liga Draft com todas as regras de criação de sala, liga, plano"*). Criar continua
// do plano (Craque Salas 2 · Completo+ 3, `limiteCriarLigas`); grátis joga em 1 de cada (`esc_liga_limite_gratis`).
const MINHA_LIGA_DRAFT_GERAL = true
const MINHA_LIGA_DRAFT_TESTERS = new Set(['diego.c.fonseca@gmail.com', 'gfpicolo13@gmail.com', 'vbtrabalhos22@gmail.com', 'lucasfonseca363@gmail.com']) // + vbtrabalhos22 (01/11) + Lucas Barreto 30 (02/11), pedidos do Diego
let minhaLigaDraftOk = MINHA_LIGA_DRAFT_GERAL
function applyMinhaLigaDraft(email?: string | null): void {
  const u = MINHA_LIGA_DRAFT_GERAL || (!!email && MINHA_LIGA_DRAFT_TESTERS.has(email.toLowerCase()))
  if (u === minhaLigaDraftOk) return
  minhaLigaDraftOk = u
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
export function useMinhaLigaDraft(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return minhaLigaDraftOk
}

// ⚡ MATA-MATA RELÂMPAGO (28/10, mockup `scripts/mockups/mata-relampago.png`) — competição nova das salas online: leilão de sempre
// e direto pro mata-mata (chave de 16 ou 32, ida e volta, final em jogo único). Começa só na conta do Diego (CRIAR a sala; quem
// ele chamar entra e joga normal). Liberar geral = RELAMPAGO_GERAL = true.
const RELAMPAGO_GERAL = true // 🟢 28/10 LIBERADO PRA TODOS — o selo "EM TESTES" virou "NOVO" no mesmo dia (Diego) (*"qd publicar pode por o todos e apenas escrever em testes"*)
const RELAMPAGO_TESTERS = new Set(['diego.c.fonseca@gmail.com'])
let relampagoOk = RELAMPAGO_GERAL
function applyRelampago(email?: string | null): void {
  const u = RELAMPAGO_GERAL || (!!email && RELAMPAGO_TESTERS.has(email.toLowerCase()))
  if (u === relampagoOk) return
  relampagoOk = u
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
// ⚡ ENVELOPE ÚNICO (28/10, Diego: "pode fazer esse modo mas apenas na minha conta por enquanto e faça tb pro partida rápida").
// Liberar geral = ENVELOPE_UNICO_GERAL = true.
const ENVELOPE_UNICO_GERAL = true // 🟢 28/10: liberado pra todos (Diego: "publique p todos agora e coloque selo de novo")
const ENVELOPE_UNICO_TESTERS = new Set(['diego.c.fonseca@gmail.com', 'gfpicolo13@gmail.com']) // + Futpoint FC (28/10, Diego: "libere pro Futpoint… partida rápida também")
let envelopeUnicoOk = ENVELOPE_UNICO_GERAL
function applyEnvelopeUnico(email?: string | null): void {
  const u = ENVELOPE_UNICO_GERAL || (!!email && ENVELOPE_UNICO_TESTERS.has(email.toLowerCase()))
  if (u === envelopeUnicoOk) return
  envelopeUnicoOk = u
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
export function useEnvelopeUnicoLiberado(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return envelopeUnicoOk
}
// 🏅 LEILÃO DE CONQUISTAS (25/11, Diego: "faça esse novo modo tb mas por enquanto p mim e futpoint so"). 4ª variante do
// Leilão de Clubes (pacote = tema: Bola de Ouro, Foi pra Arábia…). Só eles VEEM e CRIAM; quem entrar na sala joga normal.
// Liberar geral = CONQUISTAS_GERAL = true.
const CONQUISTAS_GERAL = true // 🟢 30/11: liberado pra todos com o nome 📜 Currículo (Diego: "Libera p todos currículo já e publique")
const CONQUISTAS_TESTERS = new Set(['diego.c.fonseca@gmail.com', 'gfpicolo13@gmail.com']) // Diego + Futpoint FC
let conquistasOk = CONQUISTAS_GERAL
function applyConquistas(email?: string | null): void {
  const u = CONQUISTAS_GERAL || (!!email && CONQUISTAS_TESTERS.has(email.toLowerCase()))
  if (u === conquistasOk) return
  conquistasOk = u
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
export function useConquistasLiberado(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return conquistasOk
}
// 🔨 PREGÃO ABERTO DE CARA NOVA (26/11, Diego: *"Faz só na minha conta, pra eu ver"*): palco da virada, carimbo nas duas cartas,
// últimas marteladas, quem ainda precisa, teclado no PC, tudo na tela do celular, martelo pra sala toda e a escolha de uma/duas
// cartas ao criar a sala. Só na conta dele; o resto segue no pregão de hoje. Liberar geral = PREGAO_NOVO_GERAL = true.
const PREGAO_NOVO_GERAL = false
const PREGAO_NOVO_TESTERS = new Set(['diego.c.fonseca@gmail.com'])
let pregaoNovoOk = PREGAO_NOVO_GERAL
function applyPregaoNovo(email?: string | null): void {
  const u = PREGAO_NOVO_GERAL || (!!email && PREGAO_NOVO_TESTERS.has(email.toLowerCase()))
  if (u === pregaoNovoOk) return
  pregaoNovoOk = u
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
export function usePregaoNovo(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return pregaoNovoOk
}
// 🌍 SUPER MUNDIAL + LIGA + CHAMPIONS CONVOCADA (26/11, Diego: *"primeiro vai ser só pra minha conta… e pro Footpoint"*): as
// competições novas da sala — Liga + Super Mundial (convoca clube do Mundial de 2025), Só Super Mundial (time do leilão) e
// Liga + Champions (convoca clube da última Champions). Só eles VEEM e CRIAM; quem entrar na sala joga normal.
// Liberar geral = SUPER_MUNDIAL_GERAL = true.
const SUPER_MUNDIAL_GERAL = true // 🟢 05/12 (Diego: "Quero q lance o supermundial pra todos já"). false = volta só Diego + Futpoint
// ⭐ 26/11 (Diego: *"pode publicar já a Champions com a Liga… convocando… selo de novo"*): a LIGA + CHAMPIONS convocando sai da
// trava e vale pra TODOS. O Super Mundial (os dois modos) segue só Diego + Futpoint. Desligar = false.
export const CHAMPIONS_SALA_GERAL = true
const SUPER_MUNDIAL_TESTERS = new Set(['diego.c.fonseca@gmail.com', 'gfpicolo13@gmail.com']) // Diego + Futpoint FC
let superMundialOk = SUPER_MUNDIAL_GERAL
function applySuperMundial(email?: string | null): void {
  const u = SUPER_MUNDIAL_GERAL || (!!email && SUPER_MUNDIAL_TESTERS.has(email.toLowerCase()))
  if (u === superMundialOk) return
  superMundialOk = u
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
export function useSuperMundialLiberado(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return superMundialOk
}
// ⚽🟦 FUTSAL (06/12, mockup `scripts/mockups/futsal/futsal.png`, Diego: *"pode fazer… primeiro faça pra mim e pro Futpoint só"*):
// a opção "Futsal (5 por time)" na criação de sala. Quem ENTRA numa sala de futsal joga normalmente (a trava é só de quem cria).
// Liberar geral = FUTSAL_GERAL = true.
const FUTSAL_GERAL = true // 🟢 07/12 (Diego: "Pode" — liberar pra todos antes do post). false = volta só Diego + Futpoint
const FUTSAL_TESTERS = new Set(['diego.c.fonseca@gmail.com', 'gfpicolo13@gmail.com'])
let futsalOk = FUTSAL_GERAL
function applyFutsal(email?: string | null): void {
  const u = FUTSAL_GERAL || (!!email && FUTSAL_TESTERS.has(email.toLowerCase()))
  if (u === futsalOk) return
  futsalOk = u
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
export function useFutsal(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return futsalOk
}
// 👀 DUPLA VÊ A CONVOCAÇÃO AO VIVO (05/12, Diego: *"pode fazer já"* · *"só não quero bugs"*): quem convoca SEMPRE grava o rascunho
// (coluna própria, ninguém mais lê); quem VÊ o campinho ao vivo começa só Diego + Futpoint. Liberar geral = DUPLA_AO_VIVO_GERAL = true.
const DUPLA_AO_VIVO_GERAL = true // 🟢 05/12 (Diego: "Pode p todos já"). false = volta só Diego + Futpoint
const DUPLA_AO_VIVO_TESTERS = new Set(['diego.c.fonseca@gmail.com', 'gfpicolo13@gmail.com'])
let duplaAoVivoOk = DUPLA_AO_VIVO_GERAL
function applyDuplaAoVivo(email?: string | null): void {
  const u = DUPLA_AO_VIVO_GERAL || (!!email && DUPLA_AO_VIVO_TESTERS.has(email.toLowerCase()))
  if (u === duplaAoVivoOk) return
  duplaAoVivoOk = u
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
export function useDuplaAoVivo(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return duplaAoVivoOk
}
// 🎬 CENAS COM FESTA NAS SALAS ONLINE (01/12, mockup `scripts/mockups/cenas-sala-online.png`, Diego: "faz esses 4 aqui" + "é somente o
// trecho do vídeo"): trechos GRAVADOS das cenas 3D da carreira (ônibus chegando, festa no pódio) tocando como vídeo na sala — abertura
// da liga (rodada 1, o dono segura a largada até o fim do trecho ou o PULAR), túnel da final das copas e o fundo da animação de
// campeão (liga e copas). Nenhum 3D roda na sala. Começa só Diego + Futpoint; liberar geral = CENAS_SALA_GERAL = true.
const CENAS_SALA_GERAL = true // 🟢 01/12 (Diego: "publique já pra todo mundo… da chegada da final e também do campeão"). false = volta só Diego + Futpoint
const CENAS_SALA_TESTERS = new Set(['diego.c.fonseca@gmail.com', 'gfpicolo13@gmail.com'])
let cenasSalaOk = CENAS_SALA_GERAL
let cenasSalaQA = false // 🧪 só a bancada local liga (via __cenasSalaQA, que nem existe no build)
function applyCenasSala(email?: string | null): void {
  const u = CENAS_SALA_GERAL || cenasSalaQA || (!!email && CENAS_SALA_TESTERS.has(email.toLowerCase()))
  if (u === cenasSalaOk) return
  cenasSalaOk = u
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
export const cenasSalaLiberadas = () => cenasSalaOk
// 🧪 só na bancada local (some do build): liga as cenas pra testar sem logar
if (import.meta.env.DEV && typeof window !== 'undefined') (window as unknown as Record<string, unknown>).__cenasSalaQA = () => { cenasSalaQA = true; cenasSalaOk = true; listeners.forEach(fn => { try { fn() } catch { /* */ } }) }
export function useCenasSala(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return cenasSalaOk
}
// ⚡ TURNO ÚNICO NA LIGA DE 20 (06/11, pedido aprovado pelo Diego): quem CRIA a sala (Rápido, 🏆 Liga da Turma, 📋 Liga Draft)
// escolhe 38 rodadas (ida e volta, padrão) ou 19 rodadas (só ida, TODO jogo em campo neutro). Começa só na conta do Diego (CRIAR a
// sala; quem ele chamar entra e joga igual — a escolha é da SALA). Liberar geral = TURNO_UNICO_GERAL = true.
const TURNO_UNICO_GERAL = true // 🟢 06/11 LIBERADO PRA TODOS (Diego: "pode publicar já")
const TURNO_UNICO_TESTERS = new Set(['diego.c.fonseca@gmail.com'])
let turnoUnicoOk = TURNO_UNICO_GERAL
function applyTurnoUnico(email?: string | null): void {
  const u = TURNO_UNICO_GERAL || (!!email && TURNO_UNICO_TESTERS.has(email.toLowerCase()))
  if (u === turnoUnicoOk) return
  turnoUnicoOk = u
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
export function useTurnoUnicoLiberado(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return turnoUnicoOk
}
// 🇪🇺 LIGA + EUROCOPA NAS SALAS (31/10, Diego: *"liga + Eurocopa… 16 ou 32 igual o relâmpago… temática, troféu, túnel, arte do vencedor"*).
// Mockup `scripts/mockups/eurocopa-16.png`. A mesma porta da Copa do Mundo depois da liga, só com seleções da Europa. Começa só na conta
// do Diego (CRIAR a sala; quem ele chamar entra e joga). Liberar geral = EURO_GERAL = true.
const EURO_GERAL = true // 🟢 31/10 LIBERADO PRA TODOS com selo NOVO (Diego: *"pode publicar e coloque como novo… de convocar, liga + eurocopa"*)
const EURO_TESTERS = new Set(['diego.c.fonseca@gmail.com'])
let euroOk = EURO_GERAL
function applyEuro(email?: string | null): void {
  const u = EURO_GERAL || (!!email && EURO_TESTERS.has(email.toLowerCase()))
  if (u === euroOk) return
  euroOk = u
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
export function useEuroLiberada(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return euroOk
}
// 🌎 LIGA + COPA AMÉRICA NAS SALAS (19/11, Diego: *"copa América igual fizemos a eurocopa… C regra da copa América"*): a MESMA porta
// da Eurocopa, com as 16 seleções do formato real de 2024 (10 da Conmebol + 6 convidadas da Concacaf). Só na conta do Diego até ele
// mandar liberar. Liberar = `AMERICA_GERAL = true`.
const AMERICA_GERAL = true
export function useAmericaLiberada(): boolean { const so = useSoDiego(); return AMERICA_GERAL || so }
// 🏆 LIGA + LIBERTADORES NAS SALAS (19/11, Diego): acabou a liga, cada um escolhe um clube sul-americano DE VERDADE na ordem da
// tabela e convoca 11 das cartas dele; 32 clubes, formato real (8 grupos em turno e returno, ida e volta até a semi, final única).
// Motor em `liberta-sala.ts`, tela em `liberta-sala-online.tsx`. Só na conta do Diego até ele mandar. Liberar = `LIBERTA_SALA_GERAL = true`.
const LIBERTA_SALA_GERAL = true
export function useLibertaSalaLiberada(): boolean { const so = useSoDiego(); return LIBERTA_SALA_GERAL || so }
export function useRelampagoLiberado(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return relampagoOk
}

// 📅 CALENDÁRIO DA CARREIRA (24/10, mockups `carreira-calendario*.png` — *"faça apenas no meu usuário"*): Liga no domingo 16h,
// Copa na quarta 21h, os dias entre os jogos passando (1s por dia no automático; Pular/Próximo adversário vão direto), a mesma
// barra de data em toda aba e o escritório (Elenco/Tabelas/Rank/Clube) parando o tempo. Só DESENHO e ritmo da tela: a simulação,
// o save e as regras não mudam. Liberar = CALENDARIO_GERAL = true.
const CALENDARIO_GERAL = true // 🟢 25/10 LIBERADO PRA TODOS (*"publique pra todos já, sem o mapa 3D e o campo 2D"*) — o 3D e o 2D seguem nas travas deles
const CALENDARIO_TESTERS = new Set(['diego.c.fonseca@gmail.com'])
let calendarioOk = CALENDARIO_GERAL
function applyCalendario(email?: string | null): void {
  const u = CALENDARIO_GERAL || (!!email && CALENDARIO_TESTERS.has(email.toLowerCase()))
  if (u === calendarioOk) return
  calendarioOk = u
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
export function useCalendarioCarreira(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return calendarioOk
}
/** 🧪 só bancada */
export function applyCalendarioBancada(): void { calendarioOk = true; listeners.forEach(fn => { try { fn() } catch { /* ignora */ } }) }

// 🗂️ SALAS COM VISUAL NOVO (23/10, mockup `salas-hoje-x-proposta` — *"só pra mim essas formas de visualização, quero testar
// antes"*): lista de salas com filtros, criar sala em linhas que abrem, sala de espera com o botão do dono fixo no rodapé e o
// cartão de Minhas Ligas. Só muda o DESENHO — regras, lances e envio da sala são os mesmos. Liberar = SALAS_VISUAL_GERAL = true.
// 🟢 03/11: apresentação aprovada para todos. Campo 2D e mapa/3D mantêm suas travas próprias.
const SALAS_VISUAL_GERAL = true
const SALAS_VISUAL_TESTERS = new Set(['diego.c.fonseca@gmail.com'])
let salasVisualOk = SALAS_VISUAL_GERAL
function applySalasVisual(email?: string | null): void {
  const u = SALAS_VISUAL_GERAL || (!!email && SALAS_VISUAL_TESTERS.has(email.toLowerCase()))
  if (u === salasVisualOk) return
  salasVisualOk = u
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
// 🗂️③ A SALA DE ESPERA NOVA SAIU DO TESTE (23/10, Diego: *"gostei dessa tela… só vou aprovar essa daqui pra todos, a parte de
// criação de sala e etc ainda não"*). Só ela: nome + código no topo, selos das regras, convite, técnicos em 2 colunas, zoeira em
// fileira e o botão do dono fixo no pé. A lista de salas, o criar sala e o cartão de Minhas Ligas seguem só na conta dele.
const SALAS_ESPERA_GERAL = true
export function useSalasEsperaNova(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return SALAS_ESPERA_GERAL || salasVisualOk
}
// 🗂️④ A LISTA DE SALAS ABERTAS SAIU DO TESTE (31/10, Diego mandou o print: *"libere essa forma aqui de visualização de salas
// criadas igual já é do meu perfil"*). Só a LISTA: filtros por tipo, contador "N/20 técnicos" grande e o selo de quem pode entrar.
// O criar sala e o cartão de Minhas Ligas continuam só na conta dele (useSalasVisualNovo). Voltar = SALAS_LISTA_GERAL = false.
const SALAS_LISTA_GERAL = true
export function useSalasListaNova(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return SALAS_LISTA_GERAL || salasVisualOk
}
export function useSalasVisualNovo(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return salasVisualOk
}

// 🖥️ TELAS DE COMPUTADOR (23/10, mockups `desktop-hoje-ficaria-*` e `desktop-{liga,copa}-{placar,campinho}`, *"aprovado pode
// fazer"*): no PC o jogo deixa de ser a coluna do celular esticada no meio. Criar sala com TODAS as etapas abertas + "Sua sala" ao
// lado; liga e copa rolando em 2 colunas (placar/campinho à esquerda · tabela/chave fixa à direita). Só a partir de 1100px de
// largura — celular byte a byte igual. Só muda o DESENHO. Só a conta dele por enquanto; liberar = DESKTOP_NOVO_GERAL = true.
const DESKTOP_NOVO_GERAL = true
const DESKTOP_NOVO_TESTERS = new Set(['diego.c.fonseca@gmail.com'])
let desktopNovoOk = DESKTOP_NOVO_GERAL
let desktopNovoBancada = false
function applyDesktopNovo(email?: string | null): void {
  const u = DESKTOP_NOVO_GERAL || desktopNovoBancada || (!!email && DESKTOP_NOVO_TESTERS.has(email.toLowerCase()))
  if (u === desktopNovoOk) return
  desktopNovoOk = u
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
/** 🧪 só a bancada `scripts/teste-desktop-hoje` usa (lá não tem login) */
export function applyDesktopNovoBancada(): void { desktopNovoBancada = true; applyDesktopNovo() }
export const DESKTOP_MIN = 1100
/** a tela é de computador (≥ 1100px) E a conta tem o desenho novo (liga/copa rolando em 2 colunas) */
export function useDesktopNovo(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  const larga = useTelaPC() // ⚠️ hook: sempre chamado (nada de `&&` na frente)
  return desktopNovoOk && larga
}
/** 🖥️ só a largura: ≥ 1100px. O CRIAR SALA com tudo aberto + "Sua sala" ao lado usa só isto — liberado pra TODOS
 *  (23/10, Diego: *"o resumo eu disse que é pra todos também"*). */
export function useTelaPC(): boolean {
  const [larga, setLarga] = useState(() => typeof window !== 'undefined' && window.innerWidth >= DESKTOP_MIN)
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return
    const mq = window.matchMedia(`(min-width: ${DESKTOP_MIN}px)`)
    const ver = () => setLarga(mq.matches)
    ver()
    mq.addEventListener('change', ver)
    return () => mq.removeEventListener('change', ver)
  }, [])
  return larga
}

// 📺 CAMPO 2D (20/10) — o jogo ao vivo no campinho. Só a conta do Diego enquanto é construído (*"não coda pra todo mundo não,
// mas já começa a fazer"*). Regra dele pra quando liberar: é PAGO, do ⭐ Craque pra cima (na carreira, botão junto do Manual;
// nas salas, escolha na hora de criar: "⚡ Padrão rápido" ou "📺 2D"). Liberar = CAMPO2D_GERAL = true + a trava de plano.
// 🟢 05/11: LIBERADO PRA TODOS (Diego: *"libere já o campo 2D pra aparecer em todos os modos offline ou online pra todos igual aparece
// na minha conta"*). Continua PAGO fora da sala (⭐ Craque Salas pra cima) e na sala quem CRIA precisa de plano. O que segue SÓ na conta
// do Diego (`useCampo2DTester`): o MOTOR NOVO decidindo o jogo da carreira e o teste de ritmo da Partida Rápida. Mapa 3D: outra trava.
const CAMPO2D_GERAL = true
const CAMPO2D_TESTERS = new Set(['diego.c.fonseca@gmail.com']) // 🔒 03/11: instrução mais recente do Diego: Campo 2D somente na conta dele.
let campo2dOk = CAMPO2D_GERAL
let campo2dTesterOk = false // 🧪 só a conta do Diego: motor novo na carreira + teste de ritmo (não liberados)
/** 🧪 só bancada */
export function applyCampo2DBancada(): void { campo2dOk = true; campo2dTesterOk = true; listeners.forEach(fn => { try { fn() } catch { /* ignora */ } }) }
function applyCampo2D(email?: string | null): void {
  const u = CAMPO2D_GERAL || (!!email && CAMPO2D_TESTERS.has(email.toLowerCase()))
  const tr2 = TROCA_2D_SALA_GERAL || (!!email && TROCA_2D_SALA_TESTERS.has(email.toLowerCase())) // 📺⚡ troca na sala (mesma batida do login)
  const te = !!email && CAMPO2D_TESTERS.has(email.toLowerCase())
  if (u === campo2dOk && tr2 === troca2dSalaOk && te === campo2dTesterOk) return
  campo2dOk = u
  campo2dTesterOk = te
  troca2dSalaOk = tr2
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
// 📺⚡ TROCA 2D ↔ PLACAR RÁPIDO NO MEIO DA SALA (05/11): por enquanto SÓ a conta do Diego (*"E por enquanto só na minha conta"*).
// Vale a conta do DONO da sala: o botão só aparece pra ele, e o reducer (que só roda no aparelho do dono) também confere.
// Liberar = TROCA_2D_SALA_GERAL = true (aí a régua volta a ser a da criação: 2D liberado + plano).
const TROCA_2D_SALA_GERAL = true // 🟢 05/11: liberado (Diego viu o Futpoint na Liga Draft sem poder trocar pro placar)
const TROCA_2D_SALA_TESTERS = new Set(['diego.c.fonseca@gmail.com'])
let troca2dSalaOk = TROCA_2D_SALA_GERAL
/** a conta logada NESTE aparelho pode trocar 2D ↔ rápido na sala dela? (o reducer do dono lê isto) */
export function troca2DSalaLiberada(): boolean { return troca2dSalaOk }
/** 🧪 só bancada/trava */
export function applyTroca2DSalaBancada(v: boolean): void { troca2dSalaOk = v; listeners.forEach(fn => { try { fn() } catch { /* ignora */ } }) }
export function useTroca2DSala(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return troca2dSalaOk
}
// ⚽🧠 05/11 (Diego: *"Sim"*): o MOTOR NOVO decide o jogo da carreira de TODO MUNDO — liga uma vez por carreira, a partir do próximo
// jogo (`LIGA_MOTOR2`), nada que já foi jogado muda. Desligar = MOTOR2_CARREIRA_GERAL = false (volta só pra conta de teste).
const MOTOR2_CARREIRA_GERAL = true
export function useMotor2Carreira(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return MOTOR2_CARREIRA_GERAL || campo2dTesterOk
}
// 📡✂️ RÁDIO EM PEDAÇOS (10/11, Diego: *"liga primeiro nas salas que eu criar"*): o dono manda a sala inteira de vez em quando e,
// no meio, só o que mudou (`radio-pedaco.ts`, −78% de tráfego no simulador). Vale só quando o DONO da sala é uma conta daqui — e mesmo
// assim só se TODOS na sala estão na versão nova (store.tsx, `pedacoPode`). Liberar pra todos = RADIO_PEDACO_GERAL = true.
const RADIO_PEDACO_GERAL = true // 🟢 10/11 ~13h40: Diego testou na sala 2R2Y2T (pedaço ~8 KB × 22 KB da sala inteira, 0 erro) e mandou: *"publique p todos"*
const RADIO_PEDACO_TESTERS = new Set(['diego.c.fonseca@gmail.com'])
let radioPedacoOk = false
function applyRadioPedaco(email?: string | null): void { radioPedacoOk = RADIO_PEDACO_GERAL || (!!email && RADIO_PEDACO_TESTERS.has(email.toLowerCase())) }
/** (não é hook: o envio da sala lê na hora de mandar) */
export function radioPedacoLiberado(): boolean { return RADIO_PEDACO_GERAL || radioPedacoOk }
/** 🧪 a conta de TESTE do 2D (só o Diego): o que ainda não foi liberado junto com o 2D — motor novo na carreira e teste de ritmo */
export function useCampo2DTester(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return campo2dTesterOk
}
export function useCampo2DLiberado(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return campo2dOk
}

// 📊 ESTATÍSTICAS NO PLACAR CINEMA (07/11, Diego: o resumo do apito do 2D também no placar normal). Só a conta dele até ele
// aprovar; liberar = STATS_PLACAR_GERAL = true. Regra e conta em stats-placar.ts · trava `npm run stats-placar`.
const STATS_PLACAR_GERAL = true // 🟢 19/11: liberado pra todos (Diego: "isso aqui já pode")
const STATS_PLACAR_TESTERS = new Set(['diego.c.fonseca@gmail.com'])
let statsPlacarOk = STATS_PLACAR_GERAL
let statsPlacarBancada = false // 🧪 a bancada liga e o login (sem conta) não desliga
function applyStatsPlacar(email?: string | null): void {
  const u = STATS_PLACAR_GERAL || statsPlacarBancada || (!!email && STATS_PLACAR_TESTERS.has(email.toLowerCase()))
  if (u === statsPlacarOk) return
  statsPlacarOk = u
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
/** 🧪 só bancada */
export function applyStatsPlacarBancada(): void { statsPlacarBancada = true; statsPlacarOk = true; listeners.forEach(fn => { try { fn() } catch { /* ignora */ } }) }
export function useStatsPlacar(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return statsPlacarOk
}

const PEN_TEST_TESTERS = new Set<string>([])
let penTestOk = false
function applyPenTest(email?: string | null): void {
  const u = !!email && PEN_TEST_TESTERS.has(email.toLowerCase())
  if (u === penTestOk) return
  penTestOk = u
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
export function usePenaltiTeste(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return penTestOk
}

// 🏆🇧🇷 COPA DO BRASIL LEGENDS: substitui a Copa Legends na pirâmide de
// carreira — 100 clubes, mata-mata puro, + a Supercopa Legends no fim.
// 🔓 LIBERADO GERAL (16/08, ordem do Diego: "atualiza já p td mundo") —
// vale pra TODO MUNDO; a Copa Legends saiu de cena. Pra voltar ao teste
// fechado: COPA_BRASIL_GERAL = false e a lista de testers reassume
// (mesmo padrão da Agência/Revelação Cinema acima).
const COPA_BRASIL_GERAL = true
const COPA_BRASIL_TESTERS = new Set(['diego.c.fonseca@gmail.com'])
let copaBrasilOk = COPA_BRASIL_GERAL
function applyCopaBrasilUnlock(email?: string | null): void {
  const u = COPA_BRASIL_GERAL || (!!email && COPA_BRASIL_TESTERS.has(email.toLowerCase()))
  if (u === copaBrasilOk) return
  copaBrasilOk = u
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
export function copaBrasilLiberada(): boolean { return copaBrasilOk }
export function useCopaBrasilLiberada(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return copaBrasilOk
}

// 🌎 Conteúdo internacional da CARREIRA (T40): teste fechado na conta do Diego.
// Separado das travas de Libertadores/Champions do jogo rápido e das salas.
// A liberação depende da sessão autenticada, sem parâmetro de URL ou localStorage.
let internacionalCarreiraOk = false
let internacionalCarreiraAuthReady = false
// Sessão restaurada do armazenamento local não basta para liberar o teste:
// getUser confirma a identidade no Auth antes de abrir o fluxo.
let internacionalCarreiraAuthVersion = 0
function pendingInternacionalCarreira(): void {
  if (!internacionalCarreiraAuthReady && !internacionalCarreiraOk) return
  internacionalCarreiraAuthReady = false
  internacionalCarreiraOk = false
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
function applyInternacionalCarreira(email?: string | null): void {
  const next = isInternationalCareerTester(email)
  if (next === internacionalCarreiraOk && internacionalCarreiraAuthReady) return
  internacionalCarreiraAuthReady = true
  internacionalCarreiraOk = next
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
function authorizeInternacionalCarreira(user: { email?: string | null } | null | undefined, version: number): void {
  if (version !== internacionalCarreiraAuthVersion) return
  if (!isInternationalCareerTester(user?.email)) { applyInternacionalCarreira(null); return }
  pendingInternacionalCarreira()
  // O e-mail verificado por getUser é condição necessária. O servidor decide
  // a autorização final pelo auth.uid() do token; RPC ausente falha fechada.
  void supabase.rpc('esc_private_international_rank_allowed').then(({ data, error }) => {
    if (version === internacionalCarreiraAuthVersion) applyInternacionalCarreira(!error && data === true ? user?.email : null)
  }, () => {
    if (version === internacionalCarreiraAuthVersion) applyInternacionalCarreira(null)
  })
}
function verifyInternacionalCarreira(sessionUser?: { id: string } | null): void {
  const version = ++internacionalCarreiraAuthVersion
  if (!sessionUser) { applyInternacionalCarreira(null); return }
  pendingInternacionalCarreira()
  void supabase.auth.getUser().then(({ data, error }) => {
    if (version !== internacionalCarreiraAuthVersion) return
    authorizeInternacionalCarreira(!error && data?.user?.id === sessionUser.id ? data.user : null, version)
  }, () => {
    if (version === internacionalCarreiraAuthVersion) applyInternacionalCarreira(null)
  })
}
export function internacionalCarreiraLiberada(): boolean { return internacionalCarreiraOk }
export function internacionalCarreiraAuthResolvida(): boolean { return internacionalCarreiraAuthReady }
export function useInternacionalCarreiraLiberada(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return internacionalCarreiraOk
}
export function useInternacionalCarreiraAuthResolvida(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return internacionalCarreiraAuthReady
}

// 🃏 BAFO (batizado pelo Diego 17/08) — modo NOVO do rápido online: em vez de leiloar,
// cada um traz o time da PRÓPRIA carreira (os 22 do elenco ou 22 convocados do
// cofre) e joga VALENDO CARTA. Desenho fechado em docs/pendencias.md.
// O nome é o do jogo de figurinha de rua: você joga valendo a carta do outro —
// todo brasileiro entende sem explicação, e não colide com a Carreira Online real
// que o Diego vai lançar (essa é UMA partida com o que você já construiu; a outra
// é construir junto, temporada após temporada).
// 🔒 EM CONSTRUÇÃO: só a conta do Diego enxerga. Pra abrir pra todo mundo depois,
// é o mesmo caminho da Copa do Brasil — vira SALA_ELENCO_GERAL = true.
const SALA_ELENCO_GERAL = true // 🟢 21/11: Bafo liberado pra todos (Diego: "já pode valer para todo mundo agora")
const SALA_ELENCO_TESTERS = new Set(['diego.c.fonseca@gmail.com', 'gfpicolo13@gmail.com']) // + Futpoint FC (21/11, Bafo novo: "só pra minha conta e Futpoint FC")
let salaElencoOk = SALA_ELENCO_GERAL
function applySalaElencoUnlock(email?: string | null): void {
  const u = SALA_ELENCO_GERAL || (!!email && SALA_ELENCO_TESTERS.has(email.toLowerCase()))
  if (u === salaElencoOk) return
  salaElencoOk = u
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
export function salaElencoLiberada(): boolean { return salaElencoOk }
export function useSalaElencoLiberada(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return salaElencoOk
}


// 📚🤝 COLEÇÕES DE CLUBES + TROCAS DE CARTAS (04/10, regras fechadas com o Diego, mockup v2).
// TODAS as cartas do clube fecham o time → Receber na Agência da carreira; as cartas ficam marcadas
// "usadas" (continuam no álbum). O sorteio da carta passa a incluir o baralho Mundo, lenda a 4% e
// pode repetir. Trocas: até 10 cartas de cada lado + recado.
// 🟢 LIBERADO PRA TODOS em 04/10 (*"pode fazer tudo e publicar pra todos"*). `false` volta a fechar.
const COLECOES_GERAL = true
const COLECOES_TESTERS = new Set(['diego.c.fonseca@gmail.com'])
let colecoesOk = COLECOES_GERAL
function applyColecoesUnlock(email?: string | null): void {
  let dev = false
  try { dev = import.meta.env?.DEV && localStorage.getItem('esc-colecoes-dev') === '1' } catch { /* ignora */ }
  const u = COLECOES_GERAL || dev || (!!email && COLECOES_TESTERS.has(email.toLowerCase()))
  if (u === colecoesOk) return
  colecoesOk = u
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
export function colecoesLiberadas(): boolean { return colecoesOk }
export function useColecoesLiberadas(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return colecoesOk
}

// ─── 🏆 LIGA FECHADA — a sala que fica de pé ─────────────────────────────────
// A liga da turma: horário marcado, sempre a MESMA sala (é o que faz o troféu
// acumular), só entra quem é 👑 Lenda ou dono de clube batizado, e o dono manda
// nela (arruma troféu, escreve a regra do ranking).
// 🚀 LIBERADO PRA TODOS (29/08 — *"pode virar a chave"*). Ficou em construção de
// 20 a 29/08, só nas contas do Diego. Regras que subiram junto, decididas por ele:
//   • CRIAR é do 👑 Lenda (e batismo, que já nasce ouro) — teto de 2 ligas;
//   • JOGAR é de qualquer conta, com o código + a senha;
//   • a liga é SEMPRE privada: senha obrigatória e fora da lista de salas abertas.
// Voltar a fechar, se precisar: LIGA_GERAL = false (o resto do código não muda).
const LIGA_GERAL = true
// 🧪 A 2ª conta do Diego entra aqui pra ele testar a Liga com DOIS usuários ao
// mesmo tempo (22/08): *"vou testar esse usuário c o diego.c.fonseca@gmail.com q
// criou uma sala agora. Aí já quero ver como ele vê tb"*. Repare: ela está SÓ
// aqui, e de propósito NÃO entra na lista de ouro do `apoio.tsx` — assim ela
// ENXERGA a Liga como um jogador comum (sem Lenda) e bate na trava de criar,
// que é exatamente o que ele quer ver.
const LIGA_TESTERS = new Set(['diego.c.fonseca@gmail.com', 'diego.c.fonseca2@gmail.com'])
let ligaOk = LIGA_GERAL
function applyLigaUnlock(email?: string | null): void {
  const u = LIGA_GERAL || (!!email && LIGA_TESTERS.has(email.toLowerCase()))
  if (u === ligaOk) return
  ligaOk = u
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
export function ligaLiberada(): boolean { return ligaOk }

// ─── 🔨 CRIAR SALA v2 — "1 decisão + o botão" ────────────────────────────────
// Proposta de 29/08, depois do Diego perguntar *"se você pudesse reformular toda a
// área de criar sala, o que você faria?"*. Diagnóstico medido: a tela pedia 11
// decisões antes de deixar a pessoa jogar. A v2 põe o MODO em cartões, sobe o
// botão pro alto e joga os outros 10 num ⚙️ Ajustes fechado — com uma linha
// dizendo o que está valendo, pra não virar caixa-preta.
// 🚀 LIBERADA PRA TODOS (29/08 — *"pode codar e publicar agora essa nova forma de
// visualização"*), depois de ele testar e mandar 5 rodadas de acerto: o botão só no
// fim, as configurações já abertas, o modo sem repetir, a linha do resumo fora,
// cada modo explicando o que é, e Carreira/Bafo com selo EM BREVE.
// A tela ANTIGA continua inteira no código: voltar atrás é `false` aqui, sem
// cicatriz nenhuma.
const CRIAR2_GERAL = true
const CRIAR2_TESTERS = new Set(['diego.c.fonseca@gmail.com', 'diego.c.fonseca2@gmail.com'])
let criar2Ok = CRIAR2_GERAL
function applyCriar2(email?: string | null): void {
  const u = CRIAR2_GERAL || (!!email && CRIAR2_TESTERS.has(email.toLowerCase()))
  if (u === criar2Ok) return
  criar2Ok = u
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
// ─── 👁️ VER COMO JOGADOR COMUM ──────────────────────────────────────────────
// Pedido do Diego (29/08): *"code pra mim também como fica o modal do WhatsApp no
// final da sala… só pra eu ver como fica pra quem NÃO é Lenda"*.
//
// O problema é permanente e vai voltar sempre: ele é 👑 ouro, então TODA tela que
// existe só pra quem não é Lenda fica invisível justamente pra quem precisa
// aprovar o desenho. Em vez de resolver caso a caso, isto é o interruptor geral:
// com ele ligado, as telas de jogador comum aparecem pra ele — sempre marcadas
// como 👁️ prévia, pra ele nunca confundir com o que os outros estão vendo.
// ⚠️ É SÓ VISUAL. Não muda benefício, não libera nada, não mexe em regra nenhuma.
const PREVIEW_COMUM_TESTERS = new Set(['diego.c.fonseca@gmail.com', 'diego.c.fonseca2@gmail.com'])
let previewComumOk = false
function applyPreviewComum(email?: string | null): void {
  const u = !!email && PREVIEW_COMUM_TESTERS.has(email.toLowerCase())
  if (u === previewComumOk) return
  previewComumOk = u
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
export function usePreviewComum(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return previewComumOk
}

// ─── 🏛️ SALÃO DOS BATISMOS (30/08) — 🔓 ABERTO PRA TODO MUNDO em 13/09 ───────
// Nasceu fechado (*"gostei do salão dos batismos vamos fazer e codar só p mim"*)
// e ficou em obra até o Diego mandar publicar: *"agora publique também a sala de
// batismos"* (13/09) — junto com a aba de torcidas, sem os números de fundador e
// sem a lista de donos embaixo das barras (ver `salao.tsx`).
// A lista de testers fica aqui só de história; com `SALAO_GERAL = true` ela não
// muda nada. Reverter a abertura = voltar esta linha pra false.
const SALAO_GERAL = true
const SALAO_TESTERS = new Set(['diego.c.fonseca@gmail.com', 'diego.c.fonseca2@gmail.com'])
let salaoOk = false
function applySalao(email?: string | null): void {
  const u = SALAO_GERAL || (!!email && SALAO_TESTERS.has(email.toLowerCase()))
  if (u === salaoOk) return
  salaoOk = u
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
export function useSalao(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return salaoOk
}

// ─── 🌍 COPA DO MUNDO ONLINE — em construção, só a conta do Diego ────────────
// Pedido dele (31/08): *"faça a copa do mundo online, pegando o que já existe no
// modo carreira"*. A sala nova é `mode: 'mundo'` e ela NÃO passa pelo motor do
// leilão: é o mesmo torneio da carreira (`copa-mundo.tsx`), que já é uma função
// pura e semeada — todo mundo na sala roda a MESMA semente e vê a MESMA Copa,
// sem sincronizar um jogo sequer no meio do caminho.
// 🔓 LIBERADO GERAL no mesmo dia (31/08, ordem dele: *"code p geral já tb"*).
// Nasceu fechado por conta e ficou fechado por umas horas. A lista abaixo virou
// o plano B: pra voltar ao teste fechado é `MUNDO_GERAL = false` e ela reassume.
// ⚠️ LEIA O VALOR, NÃO O COMENTÁRIO.
// 🛡️ Por que dava pra soltar rápido sem medo: a Copa é um TIPO DE SALA NOVO e
// não encosta em nenhum modo que já existia — nem no leilão, nem em assento, nem
// no reducer. O pior caso é a Copa em si dar problema pra quem escolher jogá-la;
// o futebol de sempre segue exatamente como estava.
const MUNDO_GERAL = true
const MUNDO_TESTERS = new Set(['diego.c.fonseca@gmail.com', 'diego.c.fonseca2@gmail.com'])
let mundoOk = MUNDO_GERAL
function applyMundo(email?: string | null): void {
  const u = MUNDO_GERAL || (!!email && MUNDO_TESTERS.has(email.toLowerCase()))
  if (u === mundoOk) return
  mundoOk = u
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
export function mundoLiberado(): boolean { return mundoOk }
export function useMundoLiberado(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return mundoOk
}

export function useCriarSala2(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return criar2Ok
}
export function useLigaLiberada(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return ligaOk
}

// ─── 🏆 TABELA "LIGA FECHADA" na sala RÁPIDA ────────────────────────────────
// Não confundir com o MODO Liga acima (aquele é a sala que fica de pé, com
// horário marcado). Isto aqui é o seletor **Aberta × Liga Fechada** que aparece
// na criação da sala rápida:
//   · 🌍 Aberta       = tabela de 20, os que faltam entram como CPU (como sempre)
//   · 🏆 Liga Fechada = só a galera na tabela, NENHUM bot; a liga tem o tamanho
//                       de vocês (ida e volta) e a Copa destrava com 8+
// Tudo isso já está construído e testado — o que faltava era só APARECER.
// Antes era um `const LIGA_FECHADA_LIBERADA = false` cravado no `lobby.tsx`, que
// escondia o seletor de todo mundo, inclusive do Diego. Agora é trava por CONTA,
// no padrão da casa: ele vê rodando, e abre pra todos quando quiser.
// 🔓 PRA ABRIR PRA TODO MUNDO: LIGA_FECHADA_GERAL = true. É só isso.
// (Criar continua sendo benefício do 👑 Lenda, e a trava de ENTRADA na liga —
// só Lenda ou dono de batismo — já está no `lobby.tsx` e não muda.)
const LIGA_FECHADA_GERAL = false
const LIGA_FECHADA_TESTERS = new Set(['diego.c.fonseca@gmail.com'])
let ligaFechadaOk = LIGA_FECHADA_GERAL
function applyLigaFechadaUnlock(email?: string | null): void {
  const u = LIGA_FECHADA_GERAL || (!!email && LIGA_FECHADA_TESTERS.has(email.toLowerCase()))
  if (u === ligaFechadaOk) return
  ligaFechadaOk = u
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
// ⚠️ PARADO — NÃO USAR (22/08). Esta trava foi criada por mim pra mostrar o
// seletor "🌍 Aberta × 🏆 Liga Fechada" dentro da sala rápida. Só que esse
// desenho o Diego RECUSOU em 20/08: Liga Fechada é MODO DE JOGO, não detalhe da
// partida (ver o comentarão em `lobby.tsx`). O seletor ficou `false` fixo lá, e
// esta função não é mais chamada por ninguém. Quem for mexer em Liga Fechada
// usa `useLigaLiberada` (o MODO). Deixo aqui, sem uso, só pra ninguém recriar a
// mesma coisa achando que faltava.
export function useLigaFechadaLiberada(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return ligaFechadaOk
}

// ─── 🌎 LIBERTADORES — a terceira opção do "Depois da liga" ──────────────────
// A liga de 20 roda igual; no fim, os 8 primeiros entram numa Libertadores de 32
// (8 grupos de 4 com os clubes do continente, passam 2, mata-mata até a final
// única). Desenho fechado com o Diego em 20/08.
// 🔓 LIBERADO GERAL (20/08): a Libertadores aparece pra TODA CONTA no "Depois
// da liga", online e offline. Ordem do Diego, inclusive DEPOIS do primeiro erro
// que foi pro ar (*"deixa aberto e arruma"*) — o conserto veio no mesmo dia.
// Pra voltar ao teste fechado é LIBERTA_GERAL = false.
const LIBERTA_GERAL = true
const LIBERTA_TESTERS = new Set(['diego.c.fonseca@gmail.com'])
let libertaOk = LIBERTA_GERAL
function applyLibertaUnlock(email?: string | null): void {
  const u = LIBERTA_GERAL || (!!email && LIBERTA_TESTERS.has(email.toLowerCase()))
  if (u === libertaOk) return
  libertaOk = u
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
export function libertaLiberada(): boolean { return libertaOk }
export function useLibertaLiberada(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return libertaOk
}

// ─── ⭐ CHAMPIONS LEGENDS — a quarta opção do "Depois da liga" ───────────────
// O formato REAL de hoje: 36 numa tabela só (os 8 primeiros da liga + 28 clubes
// de BATISMO, por ordem de série), cada um com 8 adversários diferentes; 1º-8º
// vão direto pras oitavas, 9º-24º jogam o repescão, 25º-36º caem fora.
//
// 🔒 **NÃO LIBERADA GERAL** — ordem do Diego (21/09): *"N libere ainda ela pra
// todos não, coloque um selo de em breve"*. Então a opção APARECE pra todo mundo
// (com a tarja EM BREVE, que é o recado de que está vindo), mas só quem está em
// `CHAMPIONS_TESTERS` consegue de fato escolher. Pra abrir pra geral é só virar
// CHAMPIONS_GERAL = true — nada mais precisa mudar.
// 🟢 LIBERADA PRA TODOS em 25/09. Diego, depois de testar a Só Champions no rápido e no
// online: *"já tá funcionando o online, pode liberar"*.
const CHAMPIONS_GERAL = true
const CHAMPIONS_TESTERS = new Set(['diego.c.fonseca@gmail.com'])
let championsOk = CHAMPIONS_GERAL
function applyChampionsUnlock(email?: string | null): void {
  const u = CHAMPIONS_GERAL || (!!email && CHAMPIONS_TESTERS.has(email.toLowerCase()))
  if (u === championsOk) return
  championsOk = u
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
/** dá pra JOGAR a Champions nesta conta? (a tarja EM BREVE aparece pra todos) */
export function championsLiberada(): boolean { return championsOk }
export function useChampionsLiberada(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return championsOk
}

// ─── 🏟️ COPAS REGIONAIS CONVOCADAS (10/10) — em construção, só pra conta do Diego ──
// Liga + 🔥 Rio × SP · 🧉 Sul × Minas-PR · 🌵 Nordeste (`copa-regional.ts`). Nasce escondida
// (regra dele: mockup e teste antes de soltar); pra abrir pra todos é virar REGIONAL_GERAL.
// 🟢 LIBERADA PRA TODOS EM 11/10 (Diego: *"pode publicar, vamos testar pra todos"*). `false` fecha de novo só na conta dele.
const REGIONAL_GERAL = true
const REGIONAL_TESTERS = new Set(['diego.c.fonseca@gmail.com'])
let regionalOk = REGIONAL_GERAL
function applyRegionalUnlock(email?: string | null): void {
  const u = REGIONAL_GERAL || (!!email && REGIONAL_TESTERS.has(email.toLowerCase()))
  if (u === regionalOk) return
  regionalOk = u
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
export function useRegionalLiberada(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return regionalOk
}

// ─── 🔨 PREGÃO ABERTO (16/10) — em construção, só pra conta do Diego ─────────
// Ideia dele: o leilão aberto clássico — UMA carta por vez, lance à vista ("dou 10… 11… uma, duas, três,
// vendido"), ordem das posições embaralhada, martelo em 6s. 3º jeito de dar lance, ao lado do ✉️ Envelope
// e da 🐊 Tocaia. Nasce escondido: só PREGAO_ABERTO_TESTERS vê a opção na Partida Rápida.
// 🟢 LIBERADO PRA TODOS EM 17/10 (Diego: *"já pode publicar também na sala online para todo mundo o novo modo leilão aberto"*):
// Partida Rápida + salas online (rápido e Minhas Ligas; fora da Só Champions e da carreira). Voltar ao teste fechado: false.
const PREGAO_ABERTO_GERAL = true
const PREGAO_ABERTO_TESTERS = new Set(['diego.c.fonseca@gmail.com', 'luizeduardorossini0013@gmail.com']) // + Rossini Money (16/10, pedido do Diego)
let pregaoAbertoOk = PREGAO_ABERTO_GERAL
function applyPregaoAberto(email?: string | null): void {
  const u = PREGAO_ABERTO_GERAL || (!!email && PREGAO_ABERTO_TESTERS.has(email.toLowerCase()))
  if (u === pregaoAbertoOk) return
  pregaoAbertoOk = u
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
export function pregaoAbertoLiberado(): boolean { return pregaoAbertoOk }
export function usePregaoAberto(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return pregaoAbertoOk
}

// ─── 👥 AMIGOS + PERFIL (18/10) — LIBERADO PRA TODOS EM 19/10 (*"pode fazer p todos"*) ─────────────────────────
// Ideia dele ("estilo Orkut", sem as comunidades, que ele cortou: *"é doideira, melhor não"*): toque no nome → adicionar
// amigo / ver perfil com títulos; "👥 Amigos" na home. Mockup aprovado: `scripts/mockups/amigos-perfil.png`.
// Pra abrir pra todos: AMIGOS_GERAL = true.
const AMIGOS_GERAL = true
const AMIGOS_TESTERS = new Set(['diego.c.fonseca@gmail.com'])
let amigosOk = AMIGOS_GERAL
function applyAmigos(email?: string | null): void {
  const u = AMIGOS_GERAL || (!!email && AMIGOS_TESTERS.has(email.toLowerCase()))
  if (u === amigosOk) return
  amigosOk = u
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
export function useAmigos(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return amigosOk
}

// ─── 🌐 CARREIRA ONLINE v2 (19/10) — em construção, só nas contas do Diego ─────────────────────────────────────
// *"Carreira online só p minha conta ainda… tem que ser igual a carreira que temos hoje em tudo. Menos ter segundo clube"*.
// Cada aparelho roda a carreira SOLO do próprio clube; os outros clubes chegam pelas gavetas (`carreira-online-v2.ts`,
// `co2.ts`). Lista do que falta: `docs/carreira-online-checklist.md`. Pra todos: CO2_GERAL = true (não antes do OK dele).
const CO2_GERAL = false
const CO2_TESTERS = new Set(['diego.c.fonseca@gmail.com', 'diego.c.fonseca2@gmail.com', 'gfpicolo13@gmail.com', 'teste.claude.co2a@leilaolegends.com', 'teste.claude.co2b@leilaolegends.com']) // + Futpoint FC (27/11, Diego: "só p minha conta e do Futpoint")
let co2Ok = CO2_GERAL
function applyCo2(email?: string | null): void {
  const u = CO2_GERAL || (!!email && CO2_TESTERS.has(email.toLowerCase()))
  if (u === co2Ok) return
  co2Ok = u
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
// 🔓 LIBERTADORES/CHAMPIONS DESDE A T1 NA CARREIRA TRADICIONAL (27/11, Diego: *"inclusive na tradicional também… de início já"* →
// *"faça tudo mas só p minha conta e do Futpoint"*). Os outros seguem na temporada 40. Pra todos: INTL_T1_GERAL = true.
const INTL_T1_GERAL = false
const INTL_T1_TESTERS = new Set(['diego.c.fonseca@gmail.com', 'diego.c.fonseca2@gmail.com', 'gfpicolo13@gmail.com'])
let intlT1Ok = INTL_T1_GERAL
function applyIntlT1(email?: string | null): void {
  const u = INTL_T1_GERAL || (!!email && INTL_T1_TESTERS.has(email.toLowerCase()))
  if (u === intlT1Ok) return
  intlT1Ok = u
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
export function intlT1Liberado(): boolean { return intlT1Ok }
export function useIntlT1(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return intlT1Ok
}
export function useCarreiraOnline2(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return co2Ok
}

// ─── ⭐ VICE DAS MINHAS LIGAS (19/10) — em teste, só nas contas do Diego ──────────────────────────────
// O dono escolhe UM vice; o vice só abre o pregão quando o dono não está na sala de espera, e o dono
// retoma ao voltar (só na espera, nunca no meio). Mockup aprovado: `scripts/mockups/liga-vice.png`.
// Regras no banco (`esc_liga_vice`, `esc_liga_vice_abrir`, `esc_liga_dono_aqui`). Pra todos: LIGA_VICE_GERAL = true.
const LIGA_VICE_GERAL = false
const LIGA_VICE_TESTERS = new Set(['diego.c.fonseca@gmail.com', 'diego.c.fonseca2@gmail.com'])
let ligaViceOk = LIGA_VICE_GERAL
function applyLigaVice(email?: string | null): void {
  const u = LIGA_VICE_GERAL || (!!email && LIGA_VICE_TESTERS.has(email.toLowerCase()))
  if (u === ligaViceOk) return
  ligaViceOk = u
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
export function useLigaVice(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return ligaViceOk
}

// ─── 🧱 LEILÃO DE CLUBES (27/09) — em construção, só pra conta do Diego ──────
// Ideia dele: o lote do leilão é o SETOR de um clube ("Goleiros do Palmeiras") e,
// depois do pregão, cada um convoca os seus 11 dentro dos pacotes que ganhou. Vale
// junto com o tipo de pregão (envelope às cegas / Tocaia). Nasce escondido: aparece
// só pra quem está em CLUBES_TESTERS; pra abrir pra todos é virar CLUBES_GERAL.
const CLUBES_GERAL = true // 🟢 28/09: liberado no online (rápidas e Minhas Ligas) — ordem do Diego
const CLUBES_TESTERS = new Set(['diego.c.fonseca@gmail.com'])
let clubesOk = CLUBES_GERAL
function applyClubesUnlock(email?: string | null): void {
  const u = CLUBES_GERAL || (!!email && CLUBES_TESTERS.has(email.toLowerCase()))
  if (u === clubesOk) return
  clubesOk = u
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
export function clubesLiberado(): boolean { return clubesOk }
export function useClubesLiberado(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return clubesOk
}

// ─── 🏠 HOME NOVA — a tela de abertura redesenhada ──────────────────────────
// Reclamação do Diego (20/08): *"o visual da home ainda acho que não tá legal,
// ainda acho que tá poluído e desorganizado, e o jogo não está claro as regras"*.
// A home nova é scroll longo com tudo ABERTO e um MENU FIXO no rodapé (ideia
// dele) — assim navegar não depende de rolar de volta, e nada precisa ficar
// escondido atrás de clique.
// 🔓 LIBERADA GERAL (20/08, depois de ele ver rodando na conta dele: *"coloque
// pra todos já verem normal, e não mais só travado pra mim não"*).
// A lista abaixo virou só o plano B: HOME_NOVA_GERAL = false devolve pra teste
// fechado na conta dele, e a home de hoje volta pra todo mundo — num commit.
const HOME_NOVA_GERAL = true
const HOME_NOVA_TESTERS = new Set(['diego.c.fonseca@gmail.com'])
let homeNovaOk = HOME_NOVA_GERAL
function applyHomeNovaUnlock(email?: string | null): void {
  const u = HOME_NOVA_GERAL || (!!email && HOME_NOVA_TESTERS.has(email.toLowerCase()))
  if (u === homeNovaOk) return
  homeNovaOk = u
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
export function useHomeNova(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return homeNovaOk
}

// ─── 🏛️ HOME ILUSTRADA — teste fechado do novo salão do pregão ────────────
// Esta é uma experiência separada da HOME_NOVA acima. Ela começa sempre
// desligada e só acende depois que o Supabase confirma exatamente a conta do
// Diego. Assim, quem estiver deslogado ou em qualquer outro e-mail continua na
// home geral atual — inclusive durante a resolução inicial da sessão.
const HOME_ILUSTRADA_TESTERS = new Set(['diego.c.fonseca@gmail.com'])
// Home V07 aprovada e liberada para todos em 05/09/2026.
const HOME_ILUSTRADA_GERAL = true
let homeIlustradaOk = HOME_ILUSTRADA_GERAL
function applyHomeIlustradaUnlock(email?: string | null): void {
  const u = HOME_ILUSTRADA_GERAL || (!!email && HOME_ILUSTRADA_TESTERS.has(email.trim().toLowerCase()))
  if (u === homeIlustradaOk) return
  homeIlustradaOk = u
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
export function useHomeIlustrada(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return homeIlustradaOk
}

// ─── 🪜 BARRA DE BAIXO NA CARREIRA ──────────────────────────────────────────
// Mesma ideia da barra da home, agora na Carreira (mockup
// `scripts/mockup-carreira-barra.mjs`): as 5 abas que já existem — Jogos,
// Tabelas, Elenco, Rank e Clube — saem do meio da página (onde rolam e somem) e
// vão coladas no rodapé; e o cabeçalho preto ganha uma faixa fina que gruda no
// topo quando a pessoa rola, com rodada, posição e caixa.
// ✅ LIBERADA PRA TODOS em 21/08 (o Diego viu rodando na conta dele e aprovou:
// *"acho q ficou bem melhor assim c abas em baixo… publique p todos já"*).
// Pra voltar ao teste fechado é `false` — a Carreira volta com as pílulas no
// meio da página, exatamente como era.
const BARRA_CARR_GERAL = true
const BARRA_CARR_TESTERS = new Set(['diego.c.fonseca@gmail.com'])
let barraCarrOk = BARRA_CARR_GERAL
function applyBarraCarrUnlock(email?: string | null): void {
  const u = BARRA_CARR_GERAL || (!!email && BARRA_CARR_TESTERS.has(email.toLowerCase()))
  if (u === barraCarrOk) return
  barraCarrOk = u
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
export function useBarraCarreira(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return barraCarrOk
}

// ─── 📺 CENTRAL LEGENDS (03/10) ─────────────────────────────────────────────
// A "home" do modo carreira: próximo jogo visto do camarote, giro da rodada, O
// MARTELO com notícias da temporada, mercado, tabela e agenda — tudo num lugar,
// com o MESMO botão de jogar a rodada (nada de passo novo). Mockup v4 aprovado
// pelo Diego em 03/10 (cel + desktop). 🔒 Por enquanto só na conta dele (*"publique
// tudo agora só pro meu usuário"*). Pra abrir pra todos é `CENTRAL_GERAL = true`.
// 🟢 LIBERADA PRA TODOS em 03/10 (Diego: *"pode publicar pra todos já!!"*). Voltar a `false` fecha só na conta dele.
const CENTRAL_GERAL = true
const CENTRAL_TESTERS = new Set(['diego.c.fonseca@gmail.com'])
let centralOk = CENTRAL_GERAL
function applyCentralUnlock(email?: string | null): void {
  // 🧪 só no `vite` de bancada (import.meta.env.DEV some do build): o harness de fotos roda
  // sem login, então liga a Central por uma chave local. Em produção isto não existe.
  const bancada = import.meta.env?.DEV && typeof localStorage !== 'undefined' && localStorage.getItem('esc-central-dev') === '1'
  const u = CENTRAL_GERAL || bancada || (!!email && CENTRAL_TESTERS.has(email.toLowerCase()))
  if (u === centralOk) return
  centralOk = u
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
export function useCentralCarreira(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return centralOk
}

// ─── 🔎 RAIO-X DO ADVERSÁRIO NA CENTRAL (31/10) — só na conta do Diego até ele aprovar ────────────────────
// Pedido dele (análise carreira × FM): formação, estilo, os 3 melhores, cansaço e últimos 5 do rival, na Central.
const RAIOX_GERAL = true // 🟢 19/11: liberado pra todos (Diego: "isso aqui já pode")
const RAIOX_TESTERS = new Set(['diego.c.fonseca@gmail.com'])
let raioxOk = RAIOX_GERAL
function applyRaioX(email?: string | null): void {
  const u = RAIOX_GERAL || (!!email && RAIOX_TESTERS.has(email.toLowerCase()))
  if (u === raioxOk) return
  raioxOk = u
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
export function useRaioX(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return raioxOk
}

// ─── 🎙️ COLETIVA DE IMPRENSA DA CARREIRA (19/10) — em construção, só pra conta do Diego ────────────────────────
// Mockup aprovado (*"adorei"*): `scripts/mockups/coletiva.png`. Pra abrir pra todos: COLETIVA_GERAL = true.
const COLETIVA_GERAL = true
const COLETIVA_TESTERS = new Set(['diego.c.fonseca@gmail.com'])
let coletivaOk = COLETIVA_GERAL
function applyColetiva(email?: string | null): void {
  const bancada = import.meta.env?.DEV && typeof localStorage !== 'undefined' && localStorage.getItem('esc-coletiva-dev') === '1'
  const u = COLETIVA_GERAL || bancada || (!!email && COLETIVA_TESTERS.has(email.toLowerCase()))
  if (u === coletivaOk) return
  coletivaOk = u
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
export function useColetiva(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return coletivaOk
}
export function coletivaLiberada(): boolean { return coletivaOk }

// ─── 🔨 PREGÃO LIMPO (opção 4) ──────────────────────────────────────────────
// O pregão é a ÚNICA tela do jogo com relógio (42s), e hoje ela abre com 4
// quadros de regra antes da primeira carta — cada segundo lendo é um segundo
// sem dar lance. Com isto ligado:
//   · moedas · VAGAS · tempo ficam fixos na barra (não rolam com as cartas);
//   · as regras saem da frente e viram o botão ❓ ao lado do dinheiro;
//   · o quadro do piso some (a carta já mostra "mín 🔒 7") e o do surpresa
//     também (a carta já mostra 🎁 com o nome borrado);
//   · o ensino INTEIRO volta no 1º pregão de CADA CARREIRA (hoje a marca é do
//     aparelho, então quem começa a 2ª carreira não recebe ensino nenhum).
// ⚠️ Mexe na ferida que o Diego apontou ("as pessoas não entendem o leilão"):
// nenhuma regra some, todas ficam a UM toque.
// ✅ LIBERADO PRA TODOS em 21/08 (*"esses daí pode abrir tb p todos"*). Pra
// voltar ao teste fechado é `false` — os 4 quadros de regra voltam pra frente
// das cartas, exatamente como era.
const PREGAO_GERAL = true
const PREGAO_TESTERS = new Set(['diego.c.fonseca@gmail.com'])
let pregaoOk = PREGAO_GERAL
function applyPregaoUnlock(email?: string | null): void {
  const u = PREGAO_GERAL || (!!email && PREGAO_TESTERS.has(email.toLowerCase()))
  if (u === pregaoOk) return
  pregaoOk = u
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
export function usePregaoLimpo(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return pregaoOk
}

// ─── 🏆 TELA DE DESFECHO DA TEMPORADA (opção 5) ─────────────────────────────
// Achado que motivou isto: quando a temporada fecha, o CAMPEÃO ganha uma faixa
// dourada de uma linha + a carta; quem SOBE de divisão não ganha NADA e quem
// CAI não ganha NADA — a pessoa descobre olhando a setinha ▲/▼ na tabela. O
// jogo inteiro é uma pirâmide de 5 divisões: subir é a razão de existir do Modo
// Carreira e não tinha momento nenhum.
// Com isto ligado: UMA tela (não uma sequência — a regra do Diego é que nada
// atrasa o ritmo), UM toque, com o desfecho grande, de onde saiu → pra onde vai
// e o que a pessoa levou. Nenhum número/prêmio muda: a tela só CONTA.
// ✅ LIBERADO PRA TODOS em 21/08 (*"esses daí pode abrir tb p todos"*), com o
// aviso dado a ele de que eu NÃO consegui ver a tela rodando numa temporada de
// verdade aqui (o robô não joga 38 rodadas). Pra desligar é `false`.
const FIMTEMP_GERAL = true
const FIMTEMP_TESTERS = new Set(['diego.c.fonseca@gmail.com'])
let fimTempOk = FIMTEMP_GERAL
function applyFimTempUnlock(email?: string | null): void {
  const u = FIMTEMP_GERAL || (!!email && FIMTEMP_TESTERS.has(email.toLowerCase()))
  if (u === fimTempOk) return
  fimTempOk = u
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
export function useTelaDesfecho(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return fimTempOk
}

// ─── 📌 SUB-ABAS GRUDADAS (sub-abas · rodada 2, "Ideia 1") ──────────────────
// HISTÓRICO IMPORTANTE PRA NÃO REPETIR ERRO: na 1ª tentativa (21/08) eu troquei
// as pílulas do Clube/Elenco por uma tirinha fina (só texto + sublinhado) e o
// Diego REPROVOU: *"ficou meio apagada… não ficou muito clara onde tá a sub aba.
// Principalmente p quem nunca jogou ainda"*. Ele está certo: pra quem chega
// agora é o PESO (borda grossa, sombra dura, pílula roxa cheia) que diz "isto é
// um botão e você está NESTE".
// Então aqui NADA muda de visual: são as MESMAS pílulas, mesmo tamanho, mesma
// cor, mesma borda, mesma sombra. A única diferença é que elas GRUDAM no topo e
// param de sumir na rolagem — que era o problema real (quem descia até o fim das
// Finanças tinha que rolar tudo de volta pra trocar de sub-aba).
// ✅ Liberado pra todos em 21/08 (*"perfeito pode fazer p todos já tb em relação
// às pílulas"*) e 🔴 DESLIGADO no MESMO dia: o Diego recebeu vídeo de usuário com
// a fileira de pílulas aparecendo NO MEIO da tela do intervalo, por cima da lista
// de jogadores, ao rolar pra cima e pra baixo. Não é o grudar em si que está
// errado — é o `position: sticky` sobrevivendo em cima do BANNER DO INTERVALO,
// que é desenhado ANTES do bloco das abas (linha ~5572 do pyramidseason.tsx) e
// portanto aparece em QUALQUER aba. Com a aba Elenco/Clube aberta, as pílulas
// grudadas ficam boiando sobre o banner.
// Voltar pra `true` só depois de: (1) reproduzir com o banner do intervalo
// aberto, (2) desligar o grudar enquanto banner de intervalo/pênalti/festa está
// na tela. Com `false` fica exatamente como era antes: as pílulas rolam junto
// com o conteúdo e nada boia. Reversível numa linha.
//
// ✅ LIGADO PRA TODOS em 22/08, com o OK do Diego (*"pílula pode fazer sim"*).
// As DUAS condições acima foram cumpridas em 21/08: o bug foi reproduzido num
// navegador de verdade (carreira montada do zero, ficando na aba Elenco até o
// apito dos 45' — só reproduz assim) e o conserto é o `grudaOk = subGrudadas &&
// !sagrado` em `pyramidseason.tsx`: enquanto o banner do intervalo, o do pênalti
// ou a festa de campeão estão na tela, NADA gruda.
// 🩹 De quebra, isto conserta uma promessa furada: a novidade de 21/08 ("Carreira
// com menu embaixo") já dizia à galera que *"dentro do Clube e do Elenco as abas
// de dentro também param de sumir quando você rola"* — e estava desligado pra
// todo mundo. Agora o que está escrito na tela de novidades é verdade. Por isso
// esta entrega NÃO ganha linha nova em `novidades.ts`: ela já tem a dela.
// Pra desligar de novo, se aparecer qualquer coisa estranha: `false` aqui.
const PILULAS_GERAL = true
const PILULAS_TESTERS = new Set(['diego.c.fonseca@gmail.com'])
let pilulasOk = PILULAS_GERAL
function applyPilulasUnlock(email?: string | null): void {
  const u = PILULAS_GERAL || (!!email && PILULAS_TESTERS.has(email.toLowerCase()))
  if (u === pilulasOk) return
  pilulasOk = u
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
export function useSubAbasGrudadas(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return pilulasOk
}

// 👥 ABA ELENCO NOVA + BANCO DE 16 (16/09) — ordem do Diego no dia da entrega:
// *"só p meu usuário msm por enquanto"*. Enquanto está fechado, NINGUÉM MAIS VÊ
// NADA: nem o desenho novo (campo + tabela), nem o +1 por posição — o elenco de
// todo mundo segue 22 e a aba fica byte a byte como era.
// ⚠️ São as DUAS coisas na MESMA trava de propósito: o banco de 16 sem a tabela
// nova estoura a listinha de meia largura (foi o "buraco na esquerda"), e a
// tabela sem o banco maior não tem por que existir.
// 🔓 SOLTO PRA TODO MUNDO em 18/09 (*"publique isso pra todos já, não só no meu
// usuário"*). Ficou uma tarde inteira travado na conta dele, telinha por telinha.
// A lista abaixo virou RESERVA — se precisar fechar de novo, é só voltar pra `false`
// e ela reassume (o e-mail dele continua lá).
const ELENCO27_GERAL = true
const ELENCO27_TESTERS = new Set(['diego.c.fonseca@gmail.com'])
let elenco27Ok = ELENCO27_GERAL
let elenco27Bancada = false // 🧪 só a bancada de teste liga isto (ver abaixo)
function applyElenco27(email?: string | null): void {
  const u = elenco27Bancada || ELENCO27_GERAL || (!!email && ELENCO27_TESTERS.has(email.toLowerCase()))
  if (u === elenco27Ok) return
  elenco27Ok = u
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
/** 🧪 SÓ A BANCADA (`scripts/teste-elenco`) chama isto, pra tirar print da tela
 *  nova sem login. O app NUNCA chama — nenhuma tela de jogador passa por aqui. */
export function _bancadaElencoNovo(v: boolean): void {
  // ⚠️ tem que ser PEGAJOSO: o `getUser()` do Supabase resolve depois e chamaria
  // `applyElenco27(undefined)`, desligando tudo no meio do print.
  elenco27Bancada = v
  elenco27Ok = v || ELENCO27_GERAL
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
/** versão SEM React: o motor (`store.tsx`) precisa do teto do elenco fora de tela */
export function elencoNovoLiberado(): boolean { return elenco27Ok }
export function useElencoNovo(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return elenco27Ok
}

// ─── 💳 PLANOS V2 (08–09/10) ──────────────────────────────────────────────────
// Gratuito · ⭐ Craque completo R$ 9,90/mês · 🖋 Batismo Lenda R$ 69,90 · 🖋✨ Batismo Plus R$ 89,90 (era 79,99 até 13/10).
// Diego (09/10): *"publique só pro meu usuário pra eu ver como ficará"*. Enquanto for `false`, só as
// contas abaixo veem a vitrine nova, a tela do mensal e os textos novos; o resto do mundo segue com os
// planos antigos, sem mudar nada. A 2ª conta (diego2, grátis) serve pra ele ver como o gratuito enxerga.
// Liberar pra todos: PLANOS2_GERAL = true.
const PLANOS2_GERAL = false
// 💳 14/10: o Sócio mensal SAIU (Diego). A V2 (vitrine do mensal) fecha também pra ele — todo mundo vê a mesma tela
// (V1, com Craque/Lenda/Batismo/Fundador de uma vez só). Pra reabrir o teste, recoloque os e-mails aqui.
const PLANOS2_TESTERS = new Set<string>([])
let planos2Ok = PLANOS2_GERAL
function applyPlanos2(email?: string | null): void {
  const u = PLANOS2_GERAL || (!!email && PLANOS2_TESTERS.has(email.toLowerCase()))
  if (u === planos2Ok) return
  planos2Ok = u
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
export function planos2Liberado(): boolean { return planos2Ok }
export function usePlanos2(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return planos2Ok
}

// 💳 PIX DO MERCADO PAGO (15/10, Diego: "pode fazer tudo já… pode publicar"). Pix único gerado na hora, o MP avisa e o
// servidor confere antes de liberar (`pix-mp.tsx` + Edge Functions `mp-criar-pix`/`mp-webhook`). Primeiro SÓ na conta do
// Diego, pra ele fazer o Pix de teste de R$ 1; o resto do mundo segue com a chave fixa + comprovante. Liberar: PIX_MP_GERAL = true.
// 🔓 LIBERADO GERAL (16/10, Diego: *"pode liberar já o pix novo e configuração nova p todos"*), depois dos testes dele
// (moedas e salas extras caíram e liberaram sozinhas). Pra voltar ao teste fechado: PIX_MP_GERAL = false e a lista reassume.
const PIX_MP_GERAL = true
const PIX_MP_TESTERS = new Set(['diego.c.fonseca@gmail.com', 'diego.c.fonseca2@gmail.com'])
let pixMpOk = PIX_MP_GERAL
function applyPixMp(email?: string | null): void {
  const u = PIX_MP_GERAL || (!!email && PIX_MP_TESTERS.has(email.toLowerCase()))
  if (u === pixMpOk) return
  pixMpOk = u
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
export function usePixMp(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return pixMpOk
}

// 💰 ECONOMIA DOS BOTS NA CARREIRA (13/10, Diego: "Perfeito pode fazer"). Os clubes bot passam a ganhar
// TV + bilheteria pela divisão e a pagar salário, igual o humano (mockup `scripts/mockups/carreira-bots.png`).
// 🔒 Primeiro SÓ nas contas do Diego, pra ele testar numa carreira dele; liberar pra todos: ECON_BOTS_GERAL = true.
// A regra mora em `store.tsx` (`aplicaEconomiaBots`) e só roda na virada da temporada.
const ECON_BOTS_GERAL = true // 🟢 13/10: liberado pra todos (Diego: "pode publicar")
const ECON_BOTS_TESTERS = new Set(['diego.c.fonseca@gmail.com', 'diego.c.fonseca2@gmail.com'])
let econBotsOk = ECON_BOTS_GERAL
function applyEconBots(email?: string | null): void {
  const u = ECON_BOTS_GERAL || (!!email && ECON_BOTS_TESTERS.has(email.toLowerCase()))
  if (u === econBotsOk) return
  econBotsOk = u
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
export function econBotsLiberado(): boolean { return econBotsOk }
export function useEconBots(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return econBotsOk
}

// 🏢➡️⚽ SAF QUE VIRA 2º CLUBE (13/10, Diego: "Ok pode ser assim"). A SAF e o 2º clube viram UM degrau só:
// compra a SAF → 10 temporadas como dono → assume o comando (só pagante) → vende pela divisão/coleção de taças.
// 🔒 Primeiro SÓ nas contas do Diego; liberar pra todos: SAF2_GERAL = true. Com a chave desligada, a SAF e o
// 2º clube antigos seguem EXATAMENTE como sempre foram. As regras puras moram em `saf2.ts`.
const SAF2_GERAL = true // 🟢 13/10: liberado pra todos (Diego: "pode publicar")
const SAF2_TESTERS = new Set(['diego.c.fonseca@gmail.com', 'diego.c.fonseca2@gmail.com'])
let saf2Ok = SAF2_GERAL
function applySaf2(email?: string | null): void {
  const u = SAF2_GERAL || (!!email && SAF2_TESTERS.has(email.toLowerCase()))
  if (u === saf2Ok) return
  saf2Ok = u
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
export function saf2Liberado(): boolean { return saf2Ok }
/** 🧪 só pra trava `npm run saf2` (node, sem login): liga/desliga a chave na hora. O jogo nunca chama. */
export function saf2ParaTeste(on: boolean): void { saf2Ok = on }
export function useSaf2(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return saf2Ok
}

// 🔁 RIVAL COM BANCO (13/10, Diego: "pode fazer"): bots com elenco de 22, cansaço e lesão iguais aos do
// humano, e duas receitas novas (patrocínio + prêmio pela colocação). Só carreira. O motor puro mora em
// `bots-banco.ts`. 🔒 Primeiro SÓ nas contas do Diego; liberar pra todos: BOT_BANCO_GERAL = true. Desligada,
// a carreira segue EXATAMENTE como antes (o cansaço do bot só começa numa temporada NOVA depois de ligar).
const BOT_BANCO_GERAL = true // 🟢 13/10: liberado pra todos (Diego: "pode publicar pra todos já")
const BOT_BANCO_TESTERS = new Set(['diego.c.fonseca@gmail.com', 'diego.c.fonseca2@gmail.com'])
let botBancoOk = BOT_BANCO_GERAL
function applyBotBanco(email?: string | null): void {
  const u = BOT_BANCO_GERAL || (!!email && BOT_BANCO_TESTERS.has(email.toLowerCase()))
  if (u === botBancoOk) return
  botBancoOk = u
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
export function botBancoLiberado(): boolean { return botBancoOk }
/** 🧪 só pra trava `npm run bots-banco` (node, sem login). O jogo nunca chama. */
export function botBancoParaTeste(on: boolean): void { botBancoOk = on }
export function useBotBanco(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return botBancoOk
}

// 💙 CASA LUCA (05/11, mockups `scripts/mockups/casa-luca/*.png`): 💙 Plano Coração (50% nos mensais pra PcD e pais/responsáveis de
// criança especial, com foto que é APAGADA ao decidir) + 💙 doação pro Luca (Pix do MP, não dá nada no jogo) + o Mural. Só a conta do
// Diego até ele aprovar o visual. Liberar geral = CASA_LUCA_GERAL = true AQUI e `esc_casa_luca_config.aberto = true` NO BANCO (o banco
// também barra: pedido, foto e Pix de doação só abrem pra quem a config deixa).
const CASA_LUCA_GERAL = true // 🟢 07/11 Diego: "ative o plano coração… coloque já o plano p valer no pacote de planos"
const CASA_LUCA_TESTERS = new Set(['diego.c.fonseca@gmail.com'])
let casaLucaOk = CASA_LUCA_GERAL
function applyCasaLuca(email?: string | null): void {
  const u = CASA_LUCA_GERAL || (!!email && CASA_LUCA_TESTERS.has(email.toLowerCase()))
  if (u === casaLucaOk) return
  casaLucaOk = u
  listeners.forEach(fn => { try { fn() } catch { /* ignora */ } })
}
export function casaLucaLiberada(): boolean { return casaLucaOk }
/** 🧪 só pras fotos de conferência (`scripts/foto-casa-luca.mjs`, sem login). O jogo nunca chama. */
export function casaLucaParaTeste(on: boolean): void { casaLucaOk = on; listeners.forEach(fn => { try { fn() } catch { /* ignora */ } }) }
export function useCasaLucaLiberada(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return casaLucaOk
}

supabase.auth.getUser().then(({ data }) => { applyEuro(data?.user?.email); applyTurnoUnico(data?.user?.email); applyUnlock(data?.user?.email); applyTemaUnlock(data?.user?.email); applyAgenciaUnlock(data?.user?.email); applyRevealCinema(data?.user?.email); applyPenTest(data?.user?.email); applyFormacoes15(data?.user?.email); applyAliciarJog(data?.user?.email); applyCopaBrasilUnlock(data?.user?.email); if (internacionalCarreiraAuthVersion === 0) authorizeInternacionalCarreira(data?.user, 0); applySalaElencoUnlock(data?.user?.email); applyLigaUnlock(data?.user?.email); applyLigaFechadaUnlock(data?.user?.email); applyLibertaUnlock(data?.user?.email); applyChampionsUnlock(data?.user?.email); applyRegionalUnlock(data?.user?.email); applyHomeNovaUnlock(data?.user?.email); applyHomeIlustradaUnlock(data?.user?.email); applyBarraCarrUnlock(data?.user?.email); applyCentralUnlock(data?.user?.email); applyPregaoUnlock(data?.user?.email); applyFimTempUnlock(data?.user?.email); applyPilulasUnlock(data?.user?.email); applyCriar2(data?.user?.email); applyPreviewComum(data?.user?.email); applySalao(data?.user?.email); applyMundo(data?.user?.email); applyLojaUnlock(data?.user?.email); applyElenco27(data?.user?.email); applyClubesUnlock(data?.user?.email); applyPregaoAberto(data?.user?.email); applyAmigos(data?.user?.email); applyColecoesUnlock(data?.user?.email); applyPlanos2(data?.user?.email); applyPixMp(data?.user?.email); applyEconBots(data?.user?.email); applySaf2(data?.user?.email); applyBotBanco(data?.user?.email); applyKings(data?.user?.email); applyPokemon(data?.user?.email); applyLigaDraft(data?.user?.email); applyRelampago(data?.user?.email); applyEnvelopeUnico(data?.user?.email); applyCampo2D(data?.user?.email); applySalasVisual(data?.user?.email); applyCalendario(data?.user?.email); applyDesktopNovo(data?.user?.email); applyColetiva(data?.user?.email); applyLigaVice(data?.user?.email); applyCo2(data?.user?.email); applyIntlT1(data?.user?.email); applyRaioX(data?.user?.email); applyMinhaLigaDraft(data?.user?.email); applyCasaLuca(data?.user?.email); applyFanZone(data?.user?.email); applyStatsPlacar(data?.user?.email); applyRadioPedaco(data?.user?.email); applyVice(data?.user?.email); applyMapa3d(data?.user?.email); applyJanelaNova(data?.user?.email); applyFluxoCentral(data?.user?.email); applyCentralDireta(data?.user?.email); applyConquistas(data?.user?.email); applyPregaoNovo(data?.user?.email); applySuperMundial(data?.user?.email); applyCenasSala(data?.user?.email); applyDuplaAoVivo(data?.user?.email); applyFutsal(data?.user?.email); applyDivisoes(data?.user?.email); applyHomeGoogle(data?.user?.email); applyFimAutoCopa(data?.user?.email); applyCriarPassos(data?.user?.email); applyDivSegunda(data?.user?.email); applyFantasy(data?.user?.email) }, () => { applyColecoesUnlock(null); if (internacionalCarreiraAuthVersion === 0) applyInternacionalCarreira(null) })
supabase.auth.onAuthStateChange((_event, s) => { applyEuro(s?.user?.email); applyTurnoUnico(s?.user?.email); applyUnlock(s?.user?.email); applyTemaUnlock(s?.user?.email); applyAgenciaUnlock(s?.user?.email); applyRevealCinema(s?.user?.email); applyPenTest(s?.user?.email); applyFormacoes15(s?.user?.email); applyAliciarJog(s?.user?.email); applyCopaBrasilUnlock(s?.user?.email); verifyInternacionalCarreira(s?.user); applySalaElencoUnlock(s?.user?.email); applyLigaUnlock(s?.user?.email); applyLigaFechadaUnlock(s?.user?.email); applyLibertaUnlock(s?.user?.email); applyChampionsUnlock(s?.user?.email); applyRegionalUnlock(s?.user?.email); applyHomeNovaUnlock(s?.user?.email); applyHomeIlustradaUnlock(s?.user?.email); applyBarraCarrUnlock(s?.user?.email); applyCentralUnlock(s?.user?.email); applyPregaoUnlock(s?.user?.email); applyFimTempUnlock(s?.user?.email); applyPilulasUnlock(s?.user?.email); applyCriar2(s?.user?.email); applyPreviewComum(s?.user?.email); applySalao(s?.user?.email); applyMundo(s?.user?.email); applyLojaUnlock(s?.user?.email); applyElenco27(s?.user?.email); applyClubesUnlock(s?.user?.email); applyPregaoAberto(s?.user?.email); applyAmigos(s?.user?.email); applyColecoesUnlock(s?.user?.email); applyPlanos2(s?.user?.email); applyPixMp(s?.user?.email); applyEconBots(s?.user?.email); applySaf2(s?.user?.email); applyBotBanco(s?.user?.email); applyKings(s?.user?.email); applyPokemon(s?.user?.email); applyLigaDraft(s?.user?.email); applyRelampago(s?.user?.email); applyEnvelopeUnico(s?.user?.email); applyCampo2D(s?.user?.email); applySalasVisual(s?.user?.email); applyCalendario(s?.user?.email); applyDesktopNovo(s?.user?.email); applyColetiva(s?.user?.email); applyLigaVice(s?.user?.email); applyCo2(s?.user?.email); applyIntlT1(s?.user?.email); applyRaioX(s?.user?.email); applyMinhaLigaDraft(s?.user?.email); applyCasaLuca(s?.user?.email); applyFanZone(s?.user?.email); applyStatsPlacar(s?.user?.email); applyRadioPedaco(s?.user?.email); applyVice(s?.user?.email); applyMapa3d(s?.user?.email); applyJanelaNova(s?.user?.email); applyFluxoCentral(s?.user?.email); applyCentralDireta(s?.user?.email); applyConquistas(s?.user?.email); applyPregaoNovo(s?.user?.email); applySuperMundial(s?.user?.email); applyCenasSala(s?.user?.email); applyDuplaAoVivo(s?.user?.email); applyFutsal(s?.user?.email); applyDivisoes(s?.user?.email); applyHomeGoogle(s?.user?.email); applyFimAutoCopa(s?.user?.email); applyCriarPassos(s?.user?.email); applyDivSegunda(s?.user?.email); applyFantasy(s?.user?.email) })

export function isSportUnlocked(): boolean { return unlocked }

// hook React: true só pra conta liberada (Diego). Re-renderiza quando o login
// resolve ou troca de conta.
export function useSportUnlocked(): boolean {
  const [, force] = useState(0)
  useEffect(() => onSportChange(() => force(n => n + 1)), [])
  return unlocked
}

// marca visível de cada esporte (o "arena" mora só no endereço do domínio)
/** 🌐 22/11 (Diego: *"um endereço para cada jogo, a mesma conta nos dois"*): o endereço que vai no compartilhar/rodapé das artes.
 *  Futebol = leilaolegends.com (igual sempre); basquete = bidlegendsarena.com. Quem não é tester vê sempre o futebol (`getSport`). */
export function siteDoJogo(): { nome: string; url: string; dominio: string } {
  return getSport() === 'basquete'
    ? { nome: 'BidLegends', url: 'https://bidlegendsarena.com', dominio: 'bidlegendsarena.com' }
    : { nome: 'Leilão Legends', url: 'https://leilaolegends.com', dominio: 'leilaolegends.com' }
}

export const SPORT_BRAND: Record<Sport, { name: string; emoji: string; tab: string }> = {
  futebol: { name: 'Leilão Legends', emoji: '⚽', tab: 'Futebol' },
  basquete: { name: 'BidLegends', emoji: '🏀', tab: 'Basquete' },
}

/** 🏀 18/11 (Diego): salas de basquete por etapas — por enquanto só o ⚡ Rápido. Liga da Turma, Liga Draft e Carreira online
 *  aparecem com EM BREVE na criação de sala. `true` = libera os três de novo (como era até 17/11). */
// 🏀 19/11 (Diego: *"siga o liga da turma e liga draft contando que é basquete"*): as ligas abrem no basquete (no formato da sala NBA);
// a carreira online do basquete continua EM BREVE.
export const BASQUETE_LIGAS_ONLINE = true
export const BASQUETE_CARREIRA_ONLINE = false
