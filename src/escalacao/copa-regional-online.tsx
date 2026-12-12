import {withCupPlans} from './copa-planos'
import { tamTime } from './futsal-modo'
import './copa-lado.css'
import { AbasCopaAntiga } from './copa-abas-antiga'
import { QuemEJogador } from './quem-e-jogador'
import {FootballRegionalCupView} from './football-cup-regional'
import { FimCopaCtx } from './football-cup-view'
import type {CupPenaltyPresentation} from './football-cup-featured'
import { CopaAssistirJogo, useCopaJogoAssistido } from './copa-assistir-jogo'
import {useOwnerLayout,useOwnerFootballPilot,useOwnerFootballAvailable,OwnerPlayback,OwnerChampionBanner,CampeaoCinemaDe} from './owner-online-visual'
import {MASCOTES,mascoteKeyDoTime} from './mascotes'
// ─── 🏟️ COPA REGIONAL NA SALA ONLINE (Diego 10/10) ───────────────────────────
//
// Liga + 🏖️🏙️ Rio × SP · 🧉 Sul × Minas-PR · 🌵 Nordeste. Acabou a liga, os primeiros da
// tabela (16 com a copa cheia) escolhem um CLUBE da região, um de cada vez, na ordem
// da tabela — 45s cada, e quem não escolher fica com o PIOR clube que sobrou. Depois
// todo mundo convoca junto em 90s (o mesmo tempo da convocação do Leilão de Clubes).
// Os bots pegam os melhores que sobraram. Os últimos da liga ficam de fora, assistindo.
//
// ⚠️ É o MESMO desenho seguro da Copa do Mundo da sala (`copa-mundo-online.tsx`):
//   · NÃO passa pelo motor do leilão — nada de assento, nada de reducer. É uma tela por
//     cima da sala parada no fim da liga. Tirar daqui = a sala volta a ser liga comum.
//   · a escolha mora em `room_players.copa` (cada um escreve a PRÓPRIA linha) e a fase
//     em `esc_copa_salas` (só o DONO escreve) — as mesmas tabelas da Copa do Mundo. Uma
//     sala é Liga + Mundo OU Liga + regional, nunca as duas, então não se misturam.
//   · o torneio é PURO e semeado (`simulaRegional`): o dono publica só a ficha (clubes +
//     os 11 de cada um) e cada aparelho recalcula a copa inteira, gol por gol.
//   · o relógio sincronizado é `esc_regional_clock` (docs/sql/regional-clock.sql). Se o
//     banco ainda não tiver essa função, cada aparelho conta o próprio relógio — o
//     resultado é o mesmo pra todo mundo, só o ritmo deixa de andar junto.
import { TunelFinal, FestaCampeao, Trofeu, TemaCompCtx, FraseCopa, COMPS } from './competicoes-visual' // 🎬 túnel da final e festa do campeão (23/10)
import { useCampo2DLigado, doisDDoPasso, Campo2DDoPassoCtx } from './campo2d-modo'
import { usePreparaTroca2D } from './troca2d-copa'
import { fimDoPassoMs, seguraPelaDisputa } from './copa-clock-preview'
import { useTaticasCopa, CartaoTaticaCopa } from './copa-taticas-online' // ⚔️ tática no regional da sala (23/10)
import { montaQualTatica, copaComTatica } from './copa-taticas'
import { DUR_2D_SALA_MS } from './campo2d-motor'
import { vel2dBanco, VEL2D_SALA_OPTS } from './vel2d-regra'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { supabase } from '../lib/supabase'
import { tr, getLang, ordinal } from './lang'
import { agoraSala } from './relogio'
import { CompetitionStage, CompetitionMatch, AberturaCopa, ResumoFase, ArtilheiroCopaCard, type AberturaFase, type ArtilheiroLinha } from './online-match-visual'
import { RESUMO_MS, respiroAntes } from './copa-passos'
import { finalSegura } from './cenas-sala' // 🚌⏸️ 02/12: o dono espera os ônibus da final // 🎬 abertura da rodada + ✅❌ resumo da fase (13/10)
import './online-match-visual.css'
import { Penaltis2D } from './campo2d-penaltis-react' // 🥅 disputa de pênaltis no campinho 2D (07/11)
import type { ConfigPenaltisCampo } from './campo2d-penaltis'
import { LiveScoreCard, PensShootout, pensRevealDelay, useApitoDeLargada, FaixaPlacarMini, usePlacarFora } from './pyramidseason'
import { SoNoManual, ChatWidget, GiroDaRodada, TrocaCampo2DSala, CardCollectPrompt } from './screens'
import { startCrowd, stopCrowd } from './sound'
import { corDoClubeReal } from './cores-clubes-reais' // 🎽 26/11: camisa do clube no Campo 2D
import { SeloClube } from './selo-clube' // 🛡️ 13/10: escudo OFICIAL do clube quando o jogo tem (os mesmos do Leilão de Clubes)
import { CMModal, ConvocacaoScreen, ConvocacaoAoVivo, useGravaRascunho, rascunhoValido, type Entrant, type Formation } from './copa-mundo'
import { RelogioConvocacao, SEG_CONVOCA_SALA } from './relogio-convocacao'
import { clubesDaCopa as _clubesDaCopaS, forcaDoClube as _forcaS, melhorClubeLivre as _melhorLivreS, ladoDoClube as _ladoS, COPAS_REGIONAIS as _COPAS_S } from './copa-regional'
import { SorteioAoVivo, PalcoAntesDoSorteio, montaSorteio, urnaDeClubes, ehDadosSorteio, duracaoSorteioMs, pistaDoCraque, type DadosSorteio } from './sorteio-clubes'
import { NaoSai, useChamaNaVez, CartaoSuaVez, AvisoDupla } from './proxima-competicao'
import { quemAgePorAssento, minhaDuplaNaCopa, duplaDoAssento, quemAgePeloEstado, soQuemEstaNaSala, minhaDuplaPeloEstado, duplaDoAssentoPeloEstado, type DuplaDoEstado } from './dupla-copa'
import {
  COPAS_REGIONAIS, clubesDaCopa, poolDoClube, completaXIClube, xiPorChavesClube, xiDaMaquinaClube, forcaDoXI,
  piorClubeLivre, melhorClubeLivre, simulaRegional, tabelaDoLado, passosRegional, passoRegionalRodaBola, artilhariaRegional, garconsRegional,
  type CopaRegionalId, type MundoRegional, type ConfrontoRegional, type GolRegional,
} from './copa-regional'

const INK = '#0C0C0C', GOLD = '#FFC400', GREEN = '#1B7A3D', ROXO = '#7C3AED'
const ZONA_REG: Record<CopaRegionalId, string> = { riosp: '#1E88E5', sulminas: '#2E7D32', nordeste: '#E86A1C' } // 🎨 quem passa, na cor da copa (23/10)
const OSWALD = { fontFamily: "'Oswald','Arial Narrow',system-ui,sans-serif" } as const
const box = (bg: string) => ({ border: `3px solid ${INK}`, borderRadius: 14, boxShadow: `4px 4px 0 0 ${INK}`, background: bg }) as const
const semEmoji = (n: string) => n.replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{2B00}-\u{2BFF}]/gu, '').trim() || tr('Técnico', 'Manager')
const nomeCopa = (id: CopaRegionalId) => { const c = COPAS_REGIONAIS[id]; return `${c.emoji} ${getLang() === 'en' ? c.nomeEn : c.nome}` }
const nomeLado = (id: CopaRegionalId, l: 0 | 1) => { const s = COPAS_REGIONAIS[id].lados[l]; return `${s.emoji} ${getLang() === 'en' ? s.nomeEn : s.nome}` }

// ⏱️ OS RELÓGIOS (Diego 10/10, ajustado em 11/10): 15s de AVISO antes da escolha
// (*"tem q ter um banner avisando antes c 15s"*) · 45s pra escolher o clube, um de cada
// vez (*"reduza o tempo p 45s"*) · 15s de banner · 90s de convocação, todo mundo junto
// (a mesma constante do Leilão de Clubes).
// · 13/10: 45 → 40s (Diego: *"baixe o tempo de escolha pra 40s também o do time"*)
export const SEG_ESCOLHA = 40
const SEG_AVISO = 15
const SEG_BANNER = 15
export const SEG_CONVOCA = SEG_CONVOCA_SALA // ⏱️ 16/11: 90 → 100 (Diego)

// a escolha de UMA pessoa (mesma forma da Copa do Mundo: `pais` aqui é o CLUBE)
interface Pick { pais: string; xiKeys: string[]; form: Formation }
const temClube = (p?: Pick | null): p is Pick => !!p && typeof p.pais === 'string' && !!p.pais
const temTime = (p?: Pick | null) => !!p && Array.isArray(p.xiKeys) && p.xiKeys.length === tamTime()
const chaveCarta = (c: { name: string; club: string; year: number }) => `${c.name}|${c.club}|${c.year}`

export interface TimeRegional { pais: string; nome: string; uid?: string; xiKeys?: string[] }
export interface FichaRegional { seed: number; edicao: number; times: TimeRegional[]; /** ⚔️ nasceu com tática (23/10)? */ tatica?: boolean }
export interface LugarNaLiga { id: number; nome: string; humano: boolean }
type Fase = 'aviso' | 'sorteio' | 'bandeira' | 'banner' | 'convocacao' | 'torneio'
interface LinhaFase { edicao: number; seed: number; fase: Fase; vez_uid: string | null; ate: string | null; times: TimeRegional[] | null; campeao: string | null; criada_em?: string | null }
interface LinhaSala { user_id: string; player_index: number; manager_name: string; copa: Pick | null; dupla_partner_of?: string | null; dupla_categories?: Record<string, string> | null; copa_rascunho?: unknown }

const segundosAte = (ate?: string | null) => (ate ? Math.max(0, Math.ceil((new Date(ate).getTime() - agoraSala()) / 1000)) : 0)

/**
 * 🧾 o dono monta a FICHA: os `vagas` primeiros da liga, na ordem da tabela.
 *  · gente que escolheu → o clube dela (reservado desde o começo, pra bot que terminou
 *    acima não "roubar" — o mesmo bug de 02/09 da Copa do Mundo);
 *  · bot → o MELHOR que sobrou;
 *  · gente que deixou os 45s passarem → o PIOR que sobrou (castigo do Diego).
 * Os times saem na ordem dos LADOS (lado A, depois lado B), que é o que o motor come.
 */
export function montaFichaRegional(copa: CopaRegionalId, classificacao: LugarNaLiga[], uidDe: Map<number, string>, picks: Map<string, Pick>, seed: number, edicao: number): FichaRegional {
  const { ladoA, ladoB, todos } = clubesDaCopa(copa)
  const lugares = classificacao.slice(0, todos.length)
  const reservados = new Set<string>()
  for (const l of lugares) { const u = uidDe.get(l.id); const p = u ? picks.get(u) : undefined; if (l.humano && temClube(p) && todos.includes(p.pais)) reservados.add(p.pais) }
  const pegos = new Set<string>()
  const porClube = new Map<string, TimeRegional>()
  for (const l of lugares) {
    const uid = uidDe.get(l.id)
    const p = uid ? picks.get(uid) : undefined
    const clube = temClube(p) && todos.includes(p.pais) && !pegos.has(p.pais) ? p.pais
      : l.humano ? piorClubeLivre(copa, pegos) : melhorClubeLivre(copa, pegos, reservados)
    pegos.add(clube)
    const xiKeys = l.humano ? completaXIClube(clube, p?.form ?? '4-3-3', temClube(p) && p.pais === clube ? p.xiKeys : []).map(chaveCarta) : undefined
    porClube.set(clube, { pais: clube, nome: l.nome, ...(uid ? { uid } : {}), ...(xiKeys ? { xiKeys } : {}) })
  }
  // clube que sobrou sem dono (liga menor que a copa) vira time da máquina
  const times = [...ladoA, ...ladoB].map(c => porClube.get(c) ?? { pais: c, nome: c })
  return { seed, edicao, times }
}
export function entrantesRegionais(f: FichaRegional, meuUid?: string): Entrant[] {
  return f.times.map(t => {
    const xi = t.xiKeys?.length ? xiPorChavesClube(t.pais, t.xiKeys) : xiDaMaquinaClube(t.pais).xi
    return { uid:t.uid, club: t.nome, you: !!t.uid && t.uid === meuUid, pais: t.pais, xi, str: forcaDoXI(xi), humano: !!t.uid }
  })
}

// ─── ⏱️ o relógio da sala (banco) — mesmo contrato do da Copa do Mundo ─────────
type Row = { revision: number; step: number; running: boolean; manual: boolean; speed: number; vel2d?: number | null; started_at: string; updated_at: string; duration_ms: number; extra_ms: number }
type Cmd = 'next' | 'skip' | 'finish' | 'manual' | 'auto' | 'speed' | 'vel2d' // ⏩📺 06/11: 'vel2d' = a marcha do 2D (coluna própria)
interface Relogio { row: Row | null; now: number; isHost: boolean; busy: boolean; command: (c: Cmd, speed?: number) => Promise<void> }
const minutoDo = (r: Row, now: number) => (r.running ? Math.max(0, Math.min(93, Math.round((now - Date.parse(r.started_at)) / (r.duration_ms * 0.82) * 93))) : 93)
function useRelogioRegional(roomId: string, edicao: number, seed: number, isHost: boolean, rodadas: number, ko: number, fim: number, extraDoPasso: (s: number) => number, doisD = false): Relogio | undefined {
  const [row, setRow] = useState<Row | null>(null)
  const [semBanco, setSemBanco] = useState(false)
  const [busy, setBusy] = useState(false)
  const [now, setNow] = useState(Date.now())
  const prepara2D = usePreparaTroca2D(roomId, isHost) // 📺⚡ troca 2D ↔ rápido marcada pelo dono: entra entre um passo e outro
  const atual = useRef<Row | null>(null), offset = useRef(0), voando = useRef(false), extra = useRef(extraDoPasso)
  extra.current = extraDoPasso
  const rpc = useCallback(async (cmd: 'read' | 'init' | Cmd, speed = 1) => {
    if (voando.current || semBanco) return
    if (cmd !== 'read' && !isHost) return
    voando.current = true
    if (cmd !== 'read') setBusy(true)
    const enviado = Date.now()
    try {
      const { data, error } = await supabase.rpc('esc_regional_clock', { p_room: roomId, p_edicao: edicao, p_seed: seed, p_command: cmd, p_revision: atual.current?.revision ?? -1, p_speed: speed, p_extra: cmd === 'next' ? extra.current((atual.current?.step ?? 0) + 1) : 0, p_rodadas: rodadas, p_ko: ko })
      if (error) {
        // a função ainda não existe no banco → cada aparelho conta sozinho (ver cabeçalho)
        if (error.code === 'PGRST202' || /esc_regional_clock|function/i.test(error.message ?? '')) setSemBanco(true)
        return
      }
      const d = data as { clock: Row | null; server_ms: number }
      offset.current = Number(d.server_ms) - (enviado + Date.now()) / 2
      if (d.clock && (!atual.current || d.clock.revision >= atual.current.revision)) { atual.current = d.clock; setRow(d.clock) }
      setNow(Date.now() + offset.current)
    } catch { /* a próxima batida tenta de novo */ } finally { voando.current = false; setBusy(false) }
  }, [roomId, edicao, seed, isHost, rodadas, ko, semBanco])
  useEffect(() => {
    void rpc(isHost ? 'init' : 'read')
    // 📡 02/12 (vigia: 2 convidados da Sala do Pio com ~1.800 leituras/h do relógio cada): não pergunta com a aba escondida (ao voltar,
    // o 'visibilitychange' lê na hora) nem depois que a copa ACABOU (o relógio parado no último passo não muda mais).
    const iv = setInterval(() => { if (typeof document !== 'undefined' && document.hidden) return; const r = atual.current; if (r && !r.running && r.step >= fim) return; void rpc(isHost && !atual.current ? 'init' : 'read') }, 2000)
    const volta = () => { if (!document.hidden) void rpc('read') }
    document.addEventListener('visibilitychange', volta)
    return () => { clearInterval(iv); document.removeEventListener('visibilitychange', volta) }
  }, [rpc, isHost, fim])
  useEffect(() => {
    const t = setInterval(() => {
      const agora = Date.now() + offset.current
      setNow(agora)
      const r = atual.current
      if (!isHost || !r) return
      const pronto2D = r.running ? true : prepara2D() // 📺⚡ bola parada: a troca marcada pelo dono já vai sendo aplicada (auto E manual)
      if (r.running) { const due = fimDoPassoMs(r, doisDDoPasso(r) ?? doisD, extra.current(r.step)); if (agora >= due && !seguraPelaDisputa(due, agora)) void rpc('finish') } // 🥅 segura enquanto a disputa roda na tela do dono // 📺 sala 2D fecha no apito do campinho (mesma conta do banco)
      else if (!r.manual && r.step < fim && agora >= Date.parse(r.updated_at) + respiroAntes(passoRegionalRodaBola(passosRegional(rodadas), r.step + 1), r.step, r.step + 1 >= passosRegional(rodadas).PRIMEIRO_KO, r.step + 1 === passosRegional(rodadas).FINAL) && pronto2D && !finalSegura()) void rpc('next') // 🎬 5s de abertura antes de rodar bola (+5s de resumo em fase do mata-mata)
    }, 250)
    return () => clearInterval(t)
  }, [isHost, rpc, fim, rodadas, doisD, prepara2D])
  if (semBanco) return undefined
  return { row, now, isHost, busy, command: (c: Cmd, sp?: number) => (c === 'next' && !prepara2D() ? Promise.resolve() : rpc(c, sp)) } // 📺⚡ o 'next' do manual também espera a troca entrar
}

// ─── 🛡️ a grade dos clubes, dividida pelos dois lados ─────────────────────────
function GradeDeClubes({ copa, pegos, marcado, podeMarcar, aoMarcar }: { copa: CopaRegionalId; pegos: Map<string, string>; marcado: string | null; podeMarcar: boolean; aoMarcar: (c: string) => void }) {
  const { ladoA, ladoB } = clubesDaCopa(copa)
  const lado = (l: 0 | 1, clubes: string[]) => (
    <div style={{ marginBottom: 10 }}>
      <p style={{ ...OSWALD, fontWeight: 900, fontSize: 13, margin: '0 0 6px', textTransform: 'uppercase' }}>{nomeLado(copa, l)}</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: 7 }}>
        {clubes.map(c => {
          const dono = pegos.get(c), eu = marcado === c
          return (
            <button key={c} disabled={!!dono || !podeMarcar} onClick={() => aoMarcar(c)}
              style={{ display: 'flex', alignItems: 'center', gap: 8, textAlign: 'left', border: `2.5px solid ${INK}`, borderRadius: 11, padding: '7px 8px', cursor: dono || !podeMarcar ? 'default' : 'pointer',
                background: dono ? '#e7e1d0' : eu ? GOLD : '#fff', opacity: dono ? .7 : 1, boxShadow: dono ? 'none' : `2px 2px 0 0 ${INK}`, color: INK }}>
              <SeloClube clube={c} size={30} />
              <span style={{ minWidth: 0 }}>
                <span style={{ ...OSWALD, fontWeight: 900, fontSize: 13, display: 'block', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{c}</span>
                <span style={{ fontSize: 9.5, fontWeight: 800, color: dono ? '#B23B2E' : GREEN }}>{dono ? `🔒 ${dono}` : eu ? tr('✔️ marcado', '✔️ marked') : tr('livre', 'free')}</span>
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
  return <>{lado(0, ladoA)}{lado(1, ladoB)}</>
}

function Barra({ seg, total, cor = GOLD }: { seg: number; total: number; cor?: string }) {
  const pct = Math.max(0, Math.min(100, (seg / total) * 100))
  return (
    <div className="ov3-surface" style={{ marginTop: 8, height: 16, border: `2.5px solid ${INK}`, borderRadius: 999, background: '#fff', overflow: 'hidden', position: 'relative' }}>
      <div style={{ position: 'absolute', inset: 0, width: `${pct}%`, background: seg <= 10 ? '#E8503A' : cor, transition: 'width .9s linear' }} />
      <b style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', fontSize: 10.5, fontWeight: 900, ...OSWALD, color: INK }}>{seg}s</b>
    </div>
  )
}

export function EscolheClube({ copa, pegos, seg, aoConfirmar }: { copa: CopaRegionalId; pegos: Map<string, string>; seg: number; aoConfirmar: (c: string) => void }) {
  const [marcado, setMarcado] = useState<string | null>(null)
  const enviado = useRef(false), marcadoRef = useRef<string | null>(null), topo = useRef<HTMLDivElement>(null)
  marcadoRef.current = marcado
  useEffect(() => { topo.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }, [])
  // ⏰ acabou o tempo no MEU aparelho: mando o marcado; sem marcado, o dono carimba o pior por mim
  useEffect(() => {
    if (seg > 0 || enviado.current) return
    enviado.current = true
    if (marcadoRef.current) aoConfirmar(marcadoRef.current)
  }, [seg]) // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div ref={topo} style={{ scrollMarginTop: 8 }}>
      <h3 style={{ margin: '0 0 2px' }}>{tr('🏟️ É A SUA VEZ — ESCOLHA O CLUBE', '🏟️ YOUR TURN — PICK THE CLUB')}</h3>
      <Barra seg={seg} total={SEG_ESCOLHA} />
      <p style={{ fontSize: 11, fontWeight: 700, color: 'rgba(0,0,0,.6)', margin: '6px 0 10px', lineHeight: 1.4 }}>
        {getLang() === 'en'
          ? <>Tap to mark and confirm. If time runs out you take the one marked — and, with none marked, <b>the worst club left</b>.</>
          : <>Toque pra marcar e confirme. Se o tempo acabar, você leva o que estiver marcado — e, sem nada marcado, <b>o pior clube que sobrou</b>.</>}
      </p>
      <GradeDeClubes copa={copa} pegos={pegos} marcado={marcado} podeMarcar aoMarcar={setMarcado} />
      <div className="ll27-confirmar-barra">
        <button onClick={() => { if (marcado) { enviado.current = true; aoConfirmar(marcado) } }} disabled={!marcado} className={`ll27-confirmar${marcado ? ' pronto' : ''}`}>
          {marcado ? `${tr('✅ PEGAR O', '✅ TAKE')} ${marcado.toUpperCase()}` : tr('toque num clube', 'tap a club')}
        </button>
      </div>
    </div>
  )
}

// ─── 🚪 O PORTÃO: o que a sala vê quando a liga acaba ─────────────────────────
export function CopaRegionalGate({ copa, roomId, souDono, meuUid, classificacao, matchSeed, aoStatus, seasonNo = 1, aoRemover, assentos, duplas, sorteio = false }: {
  /** 🎲 28/11: o dono escolheu SORTEIO AO VIVO na criação (marca `sorteioClubes` da sala) */
  sorteio?: boolean
  /** 🪑 quem senta em cada assento e as duplas — do ESTADO da partida (20/10): manda mais que o número do banco */
  assentos?: string[]
  duplas?: Record<number, DuplaDoEstado>
  copa: CopaRegionalId
  roomId: string
  souDono: boolean
  meuUid?: string
  /** a tabela FINAL da liga, do 1º ao último */
  classificacao: LugarNaLiga[]
  matchSeed?: number
  aoStatus?: (s: { pendente: boolean; campeao: { nome: string; pais: string } | null; /** 🃏 22/11: a chave da cartinha do campeão (pro resgate) */ chave?: string }) => void
  seasonNo?: number
  aoRemover?: (id: number, nome: string) => void
}) {
  const en = getLang() === 'en'
  const cfg = COPAS_REGIONAIS[copa]
  const vagas = clubesDaCopa(copa).todos.length
  const [linhas, setLinhas] = useState<LinhaSala[]>([])
  const [fase, setFase] = useState<LinhaFase | null>(null)
  const [lido, setLido] = useState(false)
  const [aberta, setAberta] = useState(false)
  const [comecando, setComecando] = useState(false)
  const [erro, setErro] = useState('')
  const [, setTique] = useState(0)
  const [convocaAberta, setConvocaAberta] = useState(true)
  useEffect(() => { const iv = setInterval(() => setTique(t => t + 1), 1000); return () => clearInterval(iv) }, [])
  const edicao = Math.max(1, Math.floor(Number(seasonNo) || 1))

  // 🧯 leitura que falha NÃO apaga o que a tela sabe (lição de 07/09 da Copa do Mundo)
  const ler = useCallback(async () => {
    try {
      const [{ data: pls, error: e1 }, { data: fs, error: e2 }] = await Promise.all([
        supabase.from('room_players').select('user_id, player_index, manager_name, copa, dupla_partner_of, dupla_categories, copa_rascunho').eq('room_id', roomId),
        supabase.from('esc_copa_salas').select('edicao, seed, fase, vez_uid, ate, times, campeao, criada_em').eq('room_id', roomId).eq('edicao', edicao).limit(1),
      ])
      if (e1 || e2 || !pls || !fs) return null
      setLinhas(pls as LinhaSala[])
      const f = fs[0] as LinhaFase | undefined
      setFase(f ? { ...f, seed: Number(f.seed) } : null)
      setLido(true)
      acabouRef.current = !!f?.campeao // 🏆 09/11: Copa com campeão → para de perguntar ao banco
      return { linhas: pls as LinhaSala[], fase: f ? { ...f, seed: Number(f.seed) } : undefined }
    } catch { return null }
  }, [roomId, edicao])
  // 🧯 09/11: a leitura de 2 s seguia pra sempre na tela de fim, mesmo com a Copa já decidida (1,6 milhão de leituras em 10 dias).
  // Com campeão ela PARA; a 1ª leitura de cada edição sempre acontece (é ela que descobre se já tem campeão).
  const acabouRef = useRef(false)
  // 🐢 23/11 (Diego: "ok faça"): com a Copa ROLANDO (fase 'torneio') a leitura cai de 2 s pra 6 s — nessa hora ela só serve pra
  // descobrir o campeão (o jogo anda pelo relógio do banco e a tática tem leitura própria). Escolha de seleção/convocação seguem em 2 s.
  const torneioRef = useRef(false)
  useEffect(() => { torneioRef.current = fase?.fase === 'torneio' }, [fase?.fase])
  useEffect(() => {
    void ler()
    let ultima = Date.now()
    const iv = setInterval(() => {
      if (acabouRef.current) return
      if (torneioRef.current && Date.now() - ultima < 6000) return
      ultima = Date.now(); void ler()
    }, 2000)
    return () => clearInterval(iv)
  }, [ler])

  // 🤝 assento → quem age por ele (na dupla, só UM escolhe e convoca — `dupla-copa.ts`, 15/10)
  // 🪑 20/10: com o estado da partida, o assento sai do `seatUids` (a renumeração do banco já errou em dupla cruzada)
  const porEstado = useMemo(() => quemAgePeloEstado(assentos, duplas), [assentos, duplas])
  const presentes = useMemo(() => new Set(linhas.map(l => l.user_id)), [linhas])
  const uidDe = useMemo(() => porEstado ? soQuemEstaNaSala(porEstado, assentos, duplas, presentes) : quemAgePorAssento(linhas), [porEstado, assentos, duplas, presentes, linhas])
  const dupla = useMemo(() => {
    const d = porEstado ? minhaDuplaPeloEstado(assentos, duplas, meuUid) : minhaDuplaNaCopa(linhas, meuUid)
    // 🔁 21/10: quem a dupla marcou saiu da sala → quem ficou escolhe e convoca
    return d && porEstado && !presentes.has(d.age) && presentes.has(d.outro) ? { age: d.outro, outro: d.age, nomeAge: d.nomeOutro, nomeOutro: d.nomeAge } : d
  }, [porEstado, assentos, duplas, linhas, meuUid, presentes])
  const euUid = dupla?.age ?? meuUid       // o "eu" da copa: na dupla, é quem convoca por ela
  const soAssisto = !!dupla && dupla.age !== meuUid
  // 👀 05/12: dupla — quem convoca grava o rascunho; o parceiro só lê e vê o campinho ao vivo
  const gravaRascunho = useGravaRascunho(roomId, meuUid, !!dupla && !soAssisto)
  const rascunhoDupla = soAssisto && dupla ? rascunhoValido(linhas.find(l => l.user_id === dupla.age)?.copa_rascunho) : null
  const nomeDe = useMemo(() => new Map(linhas.map(l => [l.user_id, semEmoji(l.manager_name)])), [linhas])
  const picks = useMemo(() => { const m = new Map<string, Pick>(); for (const l of linhas) if (temClube(l.copa)) m.set(l.user_id, l.copa); return m }, [linhas])
  // a FILA: só gente, só quem ficou entre os classificados da liga, na ordem da tabela
  const classificados = useMemo(() => classificacao.slice(0, vagas), [classificacao, vagas])
  const fila = useMemo(() => classificados.filter(c => c.humano && uidDe.has(c.id)).map((c, i) => ({ ...c, uid: uidDe.get(c.id)!, vez: i + 1 })), [classificados, uidDe])
  // 🎲 sorteio ao vivo (28/11): a urna = os N clubes mais fortes (N = técnicos de gente); bot nunca aparece
  const clubesForteS = useMemo(() => [..._clubesDaCopaS(copa).todos].sort((x, y) => _forcaS(y) - _forcaS(x) || x.localeCompare(y)), []) // eslint-disable-line react-hooks/exhaustive-deps
  const nomeClubeS = (c: string) => c
  const pistasS = (c: string) => [(() => { const l = _COPAS_S[copa].lados[_ladoS(copa, c)]; return `${l.emoji} ${getLang() === 'en' ? l.nomeEn : l.nome}` })(), pistaDoCraque(c)].filter((x): x is string => !!x)
  const dadosSorteio: DadosSorteio | null = fase?.fase === 'sorteio' && ehDadosSorteio(fase.times as unknown) ? fase.times as unknown as DadosSorteio : null
  const pegos = useMemo(() => { const m = new Map<string, string>(); for (const f of fila) { const p = picks.get(f.uid); if (p) m.set(p.pais, f.nome) } return m }, [fila, picks])
  const seg = segundosAte(fase?.ate)
  const minha = euUid ? picks.get(euUid) ?? null : null
  const souAVez = !soAssisto && fase?.fase === 'bandeira' && fase.vez_uid === meuUid && !minha
  const fiqueiDeFora = !!euUid && classificacao.some(c => c.humano && uidDe.get(c.id) === euUid) && !fila.some(f => f.uid === euUid)
  // 🔜 NÃO SAI + CHAMA NA VEZ (Diego 13/10) — só aviso, não mexe na fila nem no relógio
  const minhaFila = fila.find(f => f.uid === euUid)
  const antesDeMim = minhaFila ? fila.filter(f => f.vez < minhaFila.vez && !picks.get(f.uid)).length : 0
  const mostraNaoSai = !!minhaFila && !minha && !souAVez && (!fase || fase.fase === 'aviso' || fase.fase === 'bandeira') && !sorteio
  const chama = useChamaNaVez(soAssisto ? null : souAVez ? `vez-${fase?.edicao}` : fase?.fase === 'convocacao' && minha && !temTime(minha) ? `convoca-${fase?.edicao}` : null)

  // ─── 👑 só o DONO empurra a fase (a vez, o prazo, o castigo de quem dormiu) ───
  const passo = useCallback(async () => {
    if (!souDono || acabouRef.current) return // 🏆 Copa decidida: nada pra empurrar
    const l = await ler()
    if (!l?.fase) return
    const f = l.fase
    const pk = new Map<string, Pick>(); for (const x of l.linhas) if (temClube(x.copa)) pk.set(x.user_id, x.copa)
    const uid = porEstado ? soQuemEstaNaSala(porEstado, assentos, duplas, new Set(l.linhas.map(x => x.user_id))) : quemAgePorAssento(l.linhas) // 🔁 21/10: só quem tem linha na sala
    const filaAgora = classificados.filter(c => c.humano).map(c => ({ id: c.id, uid: uid.get(c.id) })).filter((x): x is { id: number; uid: string } => !!x.uid)
    const venceu = f.ate ? agoraSala() >= new Date(f.ate).getTime() : true
    const grava = (o: Record<string, unknown>) => supabase.from('esc_copa_salas').update(o).eq('room_id', roomId).eq('edicao', f.edicao)
    if (f.fase === 'sorteio') {
      // 🎲 acabou o tempo do sorteio: carimba o clube de cada um (o mesmo campo da escolha) e segue pro banner
      if (!venceu) return
      const d = ehDadosSorteio(f.times as unknown) ? f.times as unknown as DadosSorteio : null
      for (const par of d?.sorteio ?? []) {
        if (pk.has(par.uid)) continue
        await supabase.from('room_players').update({ copa: { pais: par.clube, form: '4-3-3', xiKeys: [] } }).eq('room_id', roomId).eq('user_id', par.uid)
        pk.set(par.uid, { pais: par.clube, form: '4-3-3', xiKeys: [] } as Pick)
      }
      // quem chegou depois do sorteio (ou ficou de fora dele) leva o melhor clube que sobrou — nunca fica sem clube
      for (const x of filaAgora) {
        if (pk.has(x.uid)) continue
        const pegosS = new Set([...pk.values()].map(p => p.pais))
        const cl = _melhorLivreS(copa, pegosS)
        await supabase.from('room_players').update({ copa: { pais: cl, form: '4-3-3', xiKeys: [] } }).eq('room_id', roomId).eq('user_id', x.uid)
        pk.set(x.uid, { pais: cl, form: '4-3-3', xiKeys: [] } as Pick)
      }
      await grava({ fase: 'banner', vez_uid: null, times: null, ate: new Date(Date.now() + SEG_BANNER * 1000).toISOString() })
      return
    }
    if (f.fase === 'aviso') {
      // 📣 acabou o aviso de 15s: abre a escolha pro 1º da fila
      if (!venceu) return
      const primeiro = filaAgora.find(x => !pk.has(x.uid))
      await grava(primeiro ? { fase: 'bandeira', vez_uid: primeiro.uid, ate: new Date(Date.now() + SEG_ESCOLHA * 1000).toISOString() }
        : { fase: 'banner', vez_uid: null, ate: new Date(Date.now() + SEG_BANNER * 1000).toISOString() })
      return
    }
    if (f.fase === 'bandeira') {
      const sem = filaAgora.filter(x => !pk.has(x.uid))
      if (!sem.length) { await grava({ fase: 'banner', vez_uid: null, ate: new Date(Date.now() + SEG_BANNER * 1000).toISOString() }); return }
      const daVez = sem[0]
      if (f.vez_uid !== daVez.uid) { await grava({ vez_uid: daVez.uid, ate: new Date(Date.now() + SEG_ESCOLHA * 1000).toISOString() }); return }
      if (venceu) {
        // ⏰ estourou: o PIOR clube livre, e a vez anda
        const pior = piorClubeLivre(copa, new Set([...pk.values()].map(p => p.pais)))
        await supabase.from('room_players').update({ copa: { pais: pior, form: '4-3-3', xiKeys: [] } }).eq('room_id', roomId).eq('user_id', daVez.uid)
        const prox = sem[1]
        await grava(prox ? { vez_uid: prox.uid, ate: new Date(Date.now() + SEG_ESCOLHA * 1000).toISOString() } : { fase: 'banner', vez_uid: null, ate: new Date(Date.now() + SEG_BANNER * 1000).toISOString() })
      }
      return
    }
    if (f.fase === 'banner') { if (venceu) await grava({ fase: 'convocacao', ate: new Date(Date.now() + SEG_CONVOCA * 1000).toISOString() }); return }
    if (f.fase === 'convocacao') {
      if (!venceu && !filaAgora.every(x => temTime(pk.get(x.uid)))) return
      const ficha = montaFichaRegional(copa, classificacao, uid, pk, f.seed, f.edicao)
      await grava({ fase: 'torneio', vez_uid: null, ate: null, times: ficha.times })
    }
  }, [souDono, ler, classificados, classificacao, roomId, copa, porEstado, assentos, duplas])
  useEffect(() => { if (!souDono) return; const iv = setInterval(() => { void passo() }, 2000); return () => clearInterval(iv) }, [souDono, passo])

  async function comecar() {
    if (!souDono || comecando) return
    setComecando(true); setErro('')
    try {
      const { data: fs, error } = await supabase.from('esc_copa_salas').select('edicao').eq('room_id', roomId).eq('edicao', edicao).limit(1)
      if (error) { setErro(tr('Não consegui ler a sala agora. Tenta de novo em instantes.', "Couldn't read the room right now. Try again in a moment.")); return }
      if ((fs ?? []).length > 0) { await ler(); return } // 🛡️ uma copa por temporada
      if (edicao > 1) await supabase.from('room_players').update({ copa: null }).eq('room_id', roomId) // temporada nova, clubes novos
      const primeiro = fila[0]?.uid ?? null
      if (sorteio && fila.length) {
        // 🎲 o DONO sorteia uma vez só e grava tudo: todo aparelho mostra o mesmo sorteio no mesmo tempo
        const dados = montaSorteio(fila.map(x => x.uid), clubesForteS, Date.now() + 1000)
        const { error: eS } = await supabase.from('esc_copa_salas').insert({
          room_id: roomId, edicao, seed: Math.floor(Math.random() * 1e9), times: dados, fase: 'sorteio', vez_uid: null,
          ate: new Date(Date.parse(dados.desde) + duracaoSorteioMs(dados.sorteio.length)).toISOString(),
        })
        if (eS) { setErro(tr('Não consegui começar o sorteio agora. Tenta de novo em instantes.', "Couldn't start the draw right now. Try again in a moment.")); return }
        await ler(); return
      }
      const { error: e2 } = await supabase.from('esc_copa_salas').insert({
        room_id: roomId, edicao, seed: Math.floor(Math.random() * 1e9), times: null,
        // 📣 com gente na fila, começa pelo AVISO de 15s; a vez do 1º só abre depois dele
        fase: primeiro ? 'aviso' : 'convocacao', vez_uid: null,
        ate: new Date(Date.now() + (primeiro ? SEG_AVISO : SEG_CONVOCA) * 1000).toISOString(),
      })
      if (e2) { setErro(tr('Não consegui começar a copa agora. Tenta de novo em instantes.', "Couldn't start the cup right now. Try again in a moment.")); return }
      await ler()
    } finally { setComecando(false) }
  }
  async function gravaClube(clube: string) {
    if (!meuUid || soAssisto) return
    try { await supabase.from('room_players').update({ copa: { pais: clube, form: '4-3-3', xiKeys: [] } }).eq('room_id', roomId).eq('user_id', meuUid); await ler() } catch { /* a batida tenta de novo */ }
  }
  async function gravaTime(xiKeys: string[], form: Formation, parcial = false) {
    if (!meuUid || !minha || soAssisto) return
    if (!parcial && xiKeys.length !== tamTime()) return
    try { await supabase.from('room_players').update({ copa: { ...minha, form, xiKeys } }).eq('room_id', roomId).eq('user_id', meuUid); await ler() } catch { /* idem */ }
  }

  const ficha: FichaRegional | null = fase?.fase === 'torneio' && fase.times ? { seed: fase.seed, edicao: fase.edicao, times: fase.times, tatica: copaComTatica(fase.criada_em) } : null
  useEffect(() => { if (ficha && !fase?.campeao) setAberta(true) }, [ficha?.seed]) // eslint-disable-line react-hooks/exhaustive-deps
  const campeao = useMemo(() => { if (!fase?.campeao) return null; const [nome, pais] = fase.campeao.split(' | '); return nome ? { nome, pais: pais ?? '' } : null }, [fase?.campeao])
  useEffect(() => { aoStatus?.({ pendente: !campeao, campeao, chave: campeao && fase?.seed != null ? `regional:${roomId}:${fase.seed}:${fase.edicao}:${copa}` : undefined }) }, [campeao]) // eslint-disable-line react-hooks/exhaustive-deps
  async function gravaCampeao(nome: string, clube: string) {
    if (!souDono || !fase) return
    try {
      await supabase.from('esc_copa_salas').update({ campeao: `${nome} | ${clube}` }).eq('room_id', roomId).eq('edicao', fase.edicao)
      if (matchSeed != null) {
        const { data: existe } = await supabase.from('game_champions').select('id').eq('room_id', roomId).eq('match_seed', matchSeed).maybeSingle()
        if (existe) await supabase.from('game_champions').update({ copa_champion_name: `${nome} (${clube})` }).eq('id', existe.id)
      }
      await ler()
    } catch { /* nunca trava a copa */ }
  }

  const daVezNome = fase?.vez_uid ? nomeDe.get(fase.vez_uid) ?? tr('alguém', 'someone') : ''
  const status = fase?.fase === 'sorteio' ? tr('🎲 Sorteio ao vivo dos clubes', '🎲 Live club draw') : !fase && sorteio ? tr('🎲 Esperando o dono iniciar o sorteio', '🎲 Waiting for the host to start the draw') : fase?.fase === 'aviso' ? `${tr('A escolha dos clubes começa em', 'Club picks start in')} ${seg}s`
    : fase?.fase === 'bandeira' ? (souAVez ? tr('É a sua vez de escolher o clube', 'Your turn to pick a club') : `${daVezNome} ${tr('está escolhendo o clube', 'is picking a club')} · ${seg}s`)
    : fase?.fase === 'banner' ? `${tr('A convocação abre em', 'Call-up opens in')} ${seg}s`
    : fase?.fase === 'convocacao' ? (temTime(minha) ? tr('Seu time está convocado · esperando a turma', 'Your team is called up · waiting for the crew') : soAssisto ? `${dupla!.nomeAge} ${tr('está convocando pela dupla', 'is calling up for your duo')} · ${seg}s` : `${tr('Convoque o seu time', 'Call up your team')} · ${seg}s`)
    : fase?.fase === 'torneio' ? tr('Competição em andamento', 'Competition in progress')
    : tr('Aguardando o dono abrir a copa', 'Waiting for the host to open the cup')
  const detalhe = en
    ? `The top ${vagas} of the league pick a club in table order (${SEG_ESCOLHA}s each) and call up their team. The last ones sit this one out.`
    : `Os ${vagas} primeiros da liga escolhem um clube na ordem da tabela (${SEG_ESCOLHA}s cada) e convocam o time. Os últimos ficam de fora.`
  const removiveis = fila.filter(f => f.uid !== euUid)
  const [gerenciar, setGerenciar] = useState(false)

  return (
    <>
      {/* na convocação a tela dos 11 já abre sozinha: lá só vibra/apita, sem cartão (não gasta toque do relógio) */}
      {chama.aberto?.startsWith('vez') && <CartaoSuaVez titulo={tr('Sua vez de escolher!', 'Your turn to pick!')} texto={`${nomeCopa(copa)} · ${en ? `you have ${SEG_ESCOLHA}s to pick your club` : `você tem ${SEG_ESCOLHA}s pra pegar o clube`}`} botao={tr('Escolher meu clube', 'Pick my club')} aoFechar={chama.fechar} />}
      <CompetitionStage kind="copa8" patroKind="regional" title={tr('A LIGA TERMINOU · PRÓXIMA COMPETIÇÃO', 'THE LEAGUE IS OVER · NEXT COMPETITION')} phase={nomeCopa(copa)} detail={detalhe} status={status}>
        <div className="ll26-cup-entry">
        {fase?.fase === 'convocacao' && temTime(minha) && <QuemEJogador />}{/* 🃏 23/11: joguinho enquanto a turma convoca (some quando a Copa começa) */}
          {soAssisto && dupla && <AvisoDupla quem={dupla.nomeAge} />}
          {mostraNaoSai && <NaoSai minhaVez={minhaFila!.vez} antes={antesDeMim} fase={fase?.fase} seg={seg} segPorVez={SEG_ESCOLHA} />}
          {fiqueiDeFora && <p className="ll27-portao-aviso">{tr(`😬 Você terminou a liga fora dos ${vagas} primeiros — fica de fora desta copa. Dá pra assistir daqui.`, `😬 You finished outside the top ${vagas} — you sit out this cup. You can watch from here.`)}</p>}
          {!!fila.length && fase?.fase !== 'torneio' && fase?.fase !== 'convocacao' && !(sorteio && (!fase || fase.fase === 'sorteio')) && (
            <div className="ll27-fila">
              <h3>{tr('🥇 QUEM TERMINOU NA FRENTE ESCOLHE PRIMEIRO', '🥇 WHOEVER FINISHED HIGHER PICKS FIRST')}</h3>
              {fila.map(f => {
                const p = picks.get(f.uid), eu = f.uid === euUid
                const du = (porEstado ? duplaDoAssentoPeloEstado(assentos, duplas, f.id) : duplaDoAssento(linhas, f.id))
                const daVez = fase?.fase === 'bandeira' && !p && fila.find(x => !picks.get(x.uid))?.uid === f.uid
                return (
                  <div key={f.uid} className={`ll27-fila-linha${daVez ? ' vez' : ''}${eu ? ' eu' : ''}`}>
                    <span className="ll27-fila-n">{ordinal(f.vez)}</span>
                    <span className="ll27-fila-nome">{f.nome}{eu ? (soAssisto ? tr(' (sua dupla)', ' (your duo)') : tr(' (você)', ' (you)')) : ''}{du && <small style={{ display: 'block', fontSize: 10.5, fontWeight: 700, color: 'rgba(0,0,0,.55)' }}>{en ? `🏳️ ${du.nomeAge} picks · 🤝 ${du.nomeOutro} watches` : `🏳️ ${du.nomeAge} escolhe · 🤝 ${du.nomeOutro} assiste`}</small>}</span>
                    {p ? <span className="ll27-fila-pais"><SeloClube clube={p.pais} size={22} /> {p.pais}{temTime(p) ? ' ✔️' : ''}</span>
                      : <span className="ll27-fila-espera">{daVez ? `⏳ ${seg}s` : tr('na fila', 'in line')}</span>}
                  </div>
                )
              })}
            </div>
          )}
          {!fase && lido && sorteio && <PalcoAntesDoSorteio nTecnicos={fila.length} urna={urnaDeClubes(clubesForteS, fila.length)} souDono={souDono} comecando={comecando} aoIniciar={() => { void comecar() }} nomeClube={nomeClubeS} />}
          {dadosSorteio && <SorteioAoVivo dados={dadosSorteio} meuUid={euUid} nomeClube={nomeClubeS} pistas={pistasS} nomeDe={u => nomeDe.get(u) ?? tr('Técnico', 'Manager')} />}
          {!fase && lido && !sorteio && (souDono
            ? <>
                <button className="ll27-portao-botao" disabled={comecando} onClick={() => { void comecar() }}>{comecando ? tr('⏳ Começando…', '⏳ Starting…') : `${tr('COMEÇAR A', 'START THE')} ${nomeCopa(copa).toUpperCase()}`}</button>
                <p style={{ fontSize: 11, fontWeight: 700, color: 'rgba(0,0,0,.6)', margin: '8px 2px 0', lineHeight: 1.45 }}>
                  {en ? <>From then on the clock runs: <b>{SEG_ESCOLHA}s</b> for each one to pick a club, in table order, then <b>{SEG_CONVOCA}s</b> for everyone to call up their team together.</>
                    : <>A partir daí o relógio corre: <b>{SEG_ESCOLHA}s</b> pra cada um escolher o clube, na ordem da tabela, e depois <b>{SEG_CONVOCA}s</b> pra todo mundo convocar o time junto.</>}
                </p>
              </>
            : <p className="ll27-portao-aviso">{tr('⏳ O dono da sala abre a copa — segura aí.', '⏳ The room owner opens the cup — hang on.')}</p>)}
          <details className="ll26-format" style={{ marginTop: fase ? 0 : 6 }}>
            <summary>{tr('REGULAMENTO', 'FORMAT')}</summary>
            <p>{en
              ? `${vagas} clubs in two sides of ${vagas / 2} (${cfg.lados[0].nomeEn} × ${cfg.lados[1].nomeEn}). Each club plays the ${vagas / 2} clubs of the OTHER side once, with a separate table per side. Then a crossed knockout (1st of one side × last qualifier of the other), one-off games, draws go to penalties. Tiebreak: points → wins → goal difference → goals.`
              : `${vagas} clubes em dois lados de ${vagas / 2} (${cfg.lados[0].nome} × ${cfg.lados[1].nome}). Cada clube joga uma vez contra os ${vagas / 2} do OUTRO lado, com tabela separada por lado. Depois mata-mata cruzado (1º de um lado × último classificado do outro), jogo único, empate vai pros pênaltis. Desempate: pontos → vitórias → saldo → gols.`}</p>
          </details>
          {fase?.fase === 'bandeira' && (souAVez
            ? <EscolheClube copa={copa} pegos={pegos} seg={seg} aoConfirmar={c => { void gravaClube(c) }} />
            : <>
                <p className="ll27-portao-aviso">{minha
                  ? (en ? <><SeloClube clube={minha.pais} size={22} /> You are <b>{minha.pais}</b>. Now wait for the line — <b>{daVezNome}</b> is picking ({seg}s).</> : <><SeloClube clube={minha.pais} size={22} /> Você é o <b>{minha.pais}</b>. Agora é esperar a fila — <b>{daVezNome}</b> está escolhendo ({seg}s).</>)
                  : (en ? <>⏳ <b>{daVezNome}</b> is picking a club ({seg}s). Your turn comes in table order.</> : <>⏳ <b>{daVezNome}</b> está escolhendo o clube ({seg}s). A sua vez vem na ordem da tabela.</>)}</p>
                <GradeDeClubes copa={copa} pegos={pegos} marcado={minha?.pais ?? null} podeMarcar={false} aoMarcar={() => {}} />
              </>)}
          {fase?.fase === 'aviso' && (
            <div style={{ ...box(`linear-gradient(150deg,#FFE79A,${GOLD} 55%,#E8A200)`), padding: '14px 13px', textAlign: 'center' }}>
              <p style={{ fontSize: 40, margin: 0 }}>{cfg.emoji}</p>
              <p style={{ ...OSWALD, fontWeight: 900, fontSize: 19, margin: '2px 0 0', textTransform: 'uppercase' }}>{tr('A escolha dos clubes vai começar!', 'Club picks are about to start!')}</p>
              <p style={{ fontSize: 11.5, fontWeight: 800, color: 'rgba(0,0,0,.7)', margin: '5px 0 0', lineHeight: 1.4 }}>
                {en ? <>One at a time, in <b>league table order</b>: each one has <b>{SEG_ESCOLHA} seconds</b> to pick a club.<br />⚠️ Didn't pick in time? The system gives you the <b>worst club left</b>.</>
                  : <>Um de cada vez, na <b>ordem da tabela da liga</b>: cada um tem <b>{SEG_ESCOLHA} segundos</b> pra escolher o clube.<br />⚠️ Não escolheu no tempo? O sistema te dá o <b>pior clube que sobrou</b>.</>}
              </p>
              <Barra seg={seg} total={SEG_AVISO} cor="#fff" />
            </div>
          )}
          {fase?.fase === 'banner' && (
            <div style={{ ...box(`linear-gradient(150deg,#FFE79A,${GOLD} 55%,#E8A200)`), padding: '14px 13px', textAlign: 'center' }}>
              <p style={{ fontSize: 40, margin: 0 }}>{cfg.emoji}</p>
              <p style={{ ...OSWALD, fontWeight: 900, fontSize: 19, margin: '2px 0 0', textTransform: 'uppercase' }}>{tr('Todos os clubes escolhidos!', 'All clubs picked!')}</p>
              <p style={{ fontSize: 11.5, fontWeight: 800, color: 'rgba(0,0,0,.7)', margin: '5px 0 0', lineHeight: 1.4 }}>
                {en ? <>Now you have <b>{SEG_CONVOCA} seconds</b> to call up <b>{tamTime()} players</b> from your club.<br />⚠️ Whoever doesn't call up enters with the <b>worst {tamTime()}</b>.</>
                  : <>Agora você tem <b>{SEG_CONVOCA} segundos</b> pra convocar <b>{tamTime()} jogadores</b> do seu clube.<br />⚠️ Quem não convocar entra com os <b>{tamTime()} piores</b>.</>}
              </p>
              <Barra seg={seg} total={SEG_BANNER} cor="#fff" />
            </div>
          )}
          {fase?.fase === 'convocacao' && (
            <div className="ll27-convoca">
              <h3>{temTime(minha) ? tr('✅ TIME CONVOCADO', '✅ TEAM CALLED UP') : soAssisto ? (en ? `⏳ ${dupla!.nomeAge.toUpperCase()} IS CALLING UP THE ${tamTime()}` : `⏳ ${dupla!.nomeAge.toUpperCase()} ESTÁ CONVOCANDO OS ${tamTime()}`) : tr(`⚽ CONVOQUE OS ${tamTime()}`, `⚽ CALL UP THE ${tamTime()}`)}</h3>
              <RelogioConvocacao seg={seg} total={SEG_CONVOCA} />
              {minha && !temTime(minha) && !soAssisto && <div style={{ marginTop: 10 }}><button className="ll27-portao-botao verde" onClick={() => setConvocaAberta(true)}>{tr('⚽ VOLTAR PRA CONVOCAÇÃO', '⚽ BACK TO THE CALL-UP')}</button></div>}
              {temTime(minha) && <p className="ll27-portao-aviso" style={{ marginTop: 8 }}><SeloClube clube={minha!.pais} size={22} /> <b>{minha!.pais}</b> {tr(`com ${tamTime()} no papel. A copa começa quando o tempo acabar (ou quando todo mundo terminar).`, `with ${tamTime()} on paper. The cup starts when time runs out (or when everyone finishes).`)}</p>}
            </div>
          )}
          {!!erro && <p style={{ fontSize: 11, fontWeight: 800, color: '#B23B2E', margin: '8px 2px 0', lineHeight: 1.4 }}>{erro}</p>}
          {ficha && !aberta && <div style={{ marginTop: 8 }}><button className="ll27-portao-botao" onClick={() => setAberta(true)}>{`${tr('VOLTAR PRA', 'BACK TO THE')} ${nomeCopa(copa).toUpperCase()}`}</button></div>}
          {souDono && aoRemover && removiveis.length > 0 && fase?.fase !== 'torneio' && (
            <div style={{ marginTop: 10 }}>
              <button onClick={() => setGerenciar(g => !g)} style={{ border: 'none', background: 'transparent', ...OSWALD, fontWeight: 900, fontSize: 12, textDecoration: 'underline', cursor: 'pointer', color: INK }}>{tr('⚙️ Gerenciar técnicos', '⚙️ Manage managers')}</button>
              {gerenciar && removiveis.map(f => (
                <div key={f.uid} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '4px 0', fontSize: 12, fontWeight: 800 }}>
                  <span style={{ flex: 1 }}>{f.nome}</span>
                  <button onClick={() => aoRemover(f.id, f.nome)} style={{ border: '1px solid rgba(0,0,0,.2)', borderRadius: 8, padding: '4px 8px', fontSize: 11, fontWeight: 900, background: '#F4ECD6', color: '#B23A2A', cursor: 'pointer' }}>{tr('remover', 'remove')}</button>
                </div>
              ))}
            </div>
          )}
        </div>
      </CompetitionStage>

      {fase?.fase === 'convocacao' && soAssisto && dupla && minha && !temTime(minha) && <ConvocacaoAoVivo pais={minha.pais} poolPronto={poolDoClube(minha.pais)} emblema={<SeloClube clube={minha.pais} size={26} />} rascunho={rascunhoDupla} nomeAge={dupla.nomeAge} seg={seg} />}
      {/* a convocação (a MESMA tela da Copa do Mundo, com o elenco do clube) abre sozinha */}
      {fase?.fase === 'convocacao' && convocaAberta && minha && !temTime(minha) && !soAssisto && (
        <CMModal>
          <ConvocacaoScreen pais={minha.pais} poolPronto={poolDoClube(minha.pais)} emblema={<SeloClube clube={minha.pais} size={30} />} rotuloTime={tr('seu clube', 'your club')} prazoSeg={seg} aoMudar={gravaRascunho}
            fecharam={{ total: picks.size, nomes: [...picks].filter(([, p]) => temTime(p)).map(([u]) => nomeDe.get(u) ?? '').filter(Boolean) }}
            onBack={() => setConvocaAberta(false)}
            aoEstourar={(parcial, f) => { setConvocaAberta(false); void gravaTime(parcial.map(chaveCarta), f, true) }}
            onDone={(xi, f) => { setConvocaAberta(false); void gravaTime(xi.map(chaveCarta), f) }} />
        </CMModal>
      )}
      {ficha && aberta && (
        <CMModal wide cinematic onlineBroadcast>
          {/* 💬 o modal da copa cobre o botão do chat da sala — então ele vem junto, por cima */}
          <ChatWidget />
          <CopaRegionalTorneio copa={copa} ficha={ficha} roomId={roomId} meuUid={euUid} souDono={souDono}
            aoCampeao={(nome, clube) => { void gravaCampeao(nome, clube) }} aoFechar={() => setAberta(false)} />
        </CMModal>
      )}
    </>
  )
}

// 🪶 o placar grande que, ao rolar a tela pra ver a tabela, vira a TIRA no topo — a
// mesma peça da liga online (`FaixaPlacarMini` + `usePlacarFora`). Só gols até o
// minuto da tela: nada de spoiler.
function PlacarQueGruda({ min, fim, home, away, goals, youIsHome, children }: {
  min: number; fim: boolean; home: string; away: string; goals: GolRegional[]; youIsHome: boolean; children: React.ReactNode
}) {
  const caixa = useRef<HTMLDivElement | null>(null)
  const fora = usePlacarFora(caixa)
  const hg = goals.filter(g => g.home).length
  return (
    <>
      <div ref={caixa} style={{ marginBottom: 8 }}>{children}</div>
      {fora && <FaixaPlacarMini topo={0} min={min} fim={fim} home={home} away={away} hg={hg} ag={goals.length - hg} youIsHome={youIsHome}
        onAbrir={() => caixa.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })} />}
    </>
  )
}

// ─── ⚽ O TORNEIO ─────────────────────────────────────────────────────────────
export function CopaRegionalTorneio({ copa, ficha, roomId, meuUid, souDono, aoCampeao, aoFechar, semRelogio = false }: {
  copa: CopaRegionalId; ficha: FichaRegional; roomId: string; meuUid?: string; souDono: boolean
  aoCampeao: (nome: string, clube: string) => void; aoFechar: () => void
  /** 🧪 bancada: força o relógio de cada aparelho (sem banco) */
  semRelogio?: boolean
}) {
  const entrants = useMemo(() => entrantesRegionais(ficha, meuUid), [ficha, meuUid])
  // ⚔️ 23/10: o relógio pede o tempo dos pênaltis ao mundo JÁ com as táticas — lê de uma ref, preenchida logo abaixo
  const mundoRef = useRef<MundoRegional | null>(null)
  // 🏆 FESTA DO CAMPEÃO (23/10): quando o regional acaba, a festa na paleta dele, 1x por edição
  const festaRegKey = `esc-festa-reg-${roomId}-${copa}-${ficha.edicao}`
  const [festaRegVista, setFestaRegVista] = useState(() => { try { return sessionStorage.getItem(festaRegKey) === '1' } catch { return false } })
  const [pacoteSt, setPacoteSt] = useState<string>('checking') // 🚪 09/12: status do pacote do campeão (fim automático da copa)
  const P = passosRegional(Math.floor(entrants.length / 2)) // = mundo.n
  const penMs = (t: ConfrontoRegional) => (t.pen ? pensRevealDelay(t.pen, !!(entrants[t.h].humano || entrants[t.a].humano)) * 1000 : 0)
  const extraDoPasso = (s: number) => { const i = s - P.PRIMEIRO_KO; const f = mundoRef.current?.ko[i]; return f ? Math.round(Math.max(0, ...f.ties.map(penMs))) : 0 }
  const c2dSala = useCampo2DLigado() // 📺 a sala escolheu o 2D (o relógio do banco também sabe)
  const relogioBanco = useRelogioRegional(roomId, ficha.edicao, ficha.seed, souDono, P.RODADAS, P.KO, P.FIM, extraDoPasso, c2dSala)
  // ⚔️ TÁTICA (23/10, `copa-taticas.ts`): só linhas CONGELADAS do banco; a tela espera a que decide o jogo da vez.
  // Sem relógio no banco (bancada/fallback) não tem tática — cada aparelho andaria sozinho.
  const comTatica = !semRelogio && !!ficha.tatica
  const tat = useTaticasCopa('regional', roomId, ficha.edicao, ficha.seed, comTatica ? relogioBanco?.row : undefined, meuUid)
  const uidsDaFicha = useMemo(() => ficha.times.map(t => t.uid), [ficha])
  const qual = useMemo(() => (comTatica ? withCupPlans(montaQualTatica(tat.linhas, uidsDaFicha),tat.planos,uidsDaFicha) : undefined), [comTatica, tat.linhas,tat.planos, uidsDaFicha])
  const mundo: MundoRegional = useMemo(() => simulaRegional(entrants, ficha.seed, qual), [entrants, ficha.seed, qual])
  mundoRef.current = mundo
  const ultimoPronto = useRef<Row | null>(null)
  if (tat.pronto && relogioBanco?.row) ultimoPronto.current = relogioBanco.row
  const relogio = semRelogio ? undefined : relogioBanco && !tat.pronto ? { ...relogioBanco, row: ultimoPronto.current } : relogioBanco

  // 🛟 sem relógio no banco: cada aparelho anda sozinho, no automático
  const [passoLocal, setPassoLocal] = useState(0)
  const [acabouLocal, setAcabouLocal] = useState(true)
  const [paradoDesde, setParadoDesde] = useState(Date.now()) // ✅❌ quando a bola parou / o passo virou (pro resumo local)
  const [inicioLocal, setInicioLocal] = useState(Date.now())
  const [, setTique] = useState(0)
  useEffect(() => { if (relogio) return; const iv = setInterval(() => setTique(t => t + 1), 200); return () => clearInterval(iv) }, [!!relogio]) // eslint-disable-line react-hooks/exhaustive-deps
  const c2d = doisDDoPasso(relogio?.row) ?? c2dSala // 📺⚡ o passo da vez manda (o banco carimbou), senão a sala
  const ROUND_MS = c2d ? DUR_2D_SALA_MS : 16000 // 📺 2D = 2,5× (06/11) · ⏱️ 13/10 (Diego: +1s em cada jogo da copa). O banco manda (`docs/sql/regional-clock-16s.sql`); este só vale sem relógio
  const step = relogio ? relogio.row?.step ?? 0 : passoLocal
  const assistido = useCopaJogoAssistido(`${roomId}:${ficha.seed}:${step}`)
  const liveDone = relogio ? !!relogio.row && !relogio.row.running : acabouLocal
  const roundMs = relogio?.row?.duration_ms ?? ROUND_MS
  const liveMin = relogio ? (relogio.row ? minutoDo(relogio.row, relogio.now) : 0) : (acabouLocal ? 93 : Math.max(0, Math.min(93, Math.round((Date.now() - inicioLocal) / (ROUND_MS * 0.82) * 93))))
  useEffect(() => {
    if (relogio || acabouLocal) return
    const t = setTimeout(() => { setAcabouLocal(true); setParadoDesde(Date.now()) }, ROUND_MS + 700 + extraDoPasso(passoLocal))
    return () => clearTimeout(t)
  }, [passoLocal, acabouLocal, !!relogio]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (relogio || !acabouLocal || passoLocal >= P.FIM) return
    const t = setTimeout(() => { const s = passoLocal + 1; setPassoLocal(s); setParadoDesde(Date.now()); if (passoRegionalRodaBola(P, s)) { setAcabouLocal(false); setInicioLocal(Date.now()) } }, respiroAntes(passoRegionalRodaBola(P, passoLocal + 1), passoLocal, passoLocal + 1 >= P.PRIMEIRO_KO))
    return () => clearTimeout(t)
  }, [acabouLocal, passoLocal, !!relogio]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => { startCrowd(); return () => stopCrowd() }, [])
  useApitoDeLargada(`regional-${copa}`, passoRegionalRodaBola(P, step) ? step : null, true)

  const ownerVisual=useOwnerLayout()
  const cupPilot=useOwnerFootballPilot()
  const cupFeatures=useOwnerFootballAvailable()
  const done = step >= P.FIM
  const finalVista = step >= P.FINAL && liveDone
  const avisou = useRef(false)
  useEffect(() => {
    if (!finalVista || avisou.current) return
    avisou.current = true
    const c = mundo.campeao
    aoCampeao(entrants[c].club, entrants[c].pais)
  }, [finalVista]) // eslint-disable-line react-hooks/exhaustive-deps

  const myIdx = entrants.findIndex(e => e.you)
  const isYou = (i: number) => i === myIdx
  const dono = (i: number) => (entrants[i].humano ? entrants[i].club : undefined)
  const rodadaAtual = Math.min(P.RODADAS, step)
  const rodadasVistas = step <= P.RODADAS && !liveDone ? Math.max(0, rodadaAtual - 1) : rodadaAtual
  const vagasLado = mundo.ko[0]?.tipo === 'quartas' ? 4 : mundo.ko[0]?.tipo === 'semi' ? 2 : 1
  const golsAte = (ev: GolRegional[]) => (liveDone ? ev : ev.filter(g => g.min <= liveMin))

  // 🥅 07/11 (Diego: "em qualquer competição… a disputa tem que ser no campinho"): com o 📺 2D a disputa do jogo grande acontece no
  // campinho, só com o resultado guardado (placar + nomes): todo aparelho da sala vê igual. Cabe no `extra` que o passo já segura.
  const cfgPen2D = (t: ConfrontoRegional): ConfigPenaltisCampo | undefined => c2d && t.pen ? {
    id: `regional:${step}:${t.h}:${t.a}:${t.g.join('x')}`, pens: t.pen, aName: entrants[t.h].pais, bName: entrants[t.a].pais,
    aSquad: entrants[t.h].xi, bSquad: entrants[t.a].xi, orcamento: penMs(t) / 1000,
  } : undefined
  const live = (h: number, a: number, ev: GolRegional[], pen?: CupPenaltyPresentation, escolhido = false) => (
    <PlacarQueGruda min={Math.min(93, liveMin)} fim={liveDone} home={entrants[h].pais} away={entrants[a].pais} goals={golsAte(ev)} youIsHome={isYou(h)}>
      <LiveScoreCard broadcastTransition={cupPilot&&!escolhido?abertura:undefined} penaltyPanel={pen?.panel} neutro={!isYou(h)&&!isYou(a)} disputaPenaltis={pen?.sessao} estadoPenaltis={pen?.estado} enhancedOnline displayMinute={relogio ? liveMin : undefined} homeName={entrants[h].pais} awayName={entrants[a].pais} homeColor={c2d ? corDoClubeReal(entrants[h].pais) : GREEN} awayColor={c2d ? corDoClubeReal(entrants[a].pais) : "#C2452F"}
        homeOwner={dono(h)} awayOwner={dono(a)} homeEmblem={<SeloClube clube={entrants[h].pais} size={58} />} awayEmblem={<SeloClube clube={entrants[a].pais} size={58} />}
        youIsHome={isYou(h)} goals={ev} roundKey={step} roundMs={roundMs} finished={liveDone} footTint={{ bg: '#FFF3C2', border: '#f0d98a', holo: 0.5 }} elencos={{ casa: entrants[h].xi, fora: entrants[a].xi }} />
    </PlacarQueGruda>
  )
  const jogoLinha = (h: number, a: number, ev: GolRegional[], key: string, status: string, pen?: [number, number]) => {
    const g = golsAte(ev)
    return <CompetitionMatch key={key} showOwners goals={g} home={entrants[h].pais} away={entrants[a].pais} homeOwner={dono(h)} awayOwner={dono(a)}
      homeCrest={<SeloClube clube={entrants[h].pais} size={26} />} awayCrest={<SeloClube clube={entrants[a].pais} size={26} />}
      homeScore={g.filter(x => x.home).length} awayScore={g.filter(x => !x.home).length} mine={isYou(h) || isYou(a)} status={status}
      detail={pen && (liveDone || liveMin >= 93) ? <PensShootout compactOnline pens={pen} aName={entrants[h].pais} bName={entrants[a].pais} aCrest={<SeloClube clube={entrants[h].pais} size={20} />} bCrest={<SeloClube clube={entrants[a].pais} size={20} />} aSquad={entrants[h].xi} bSquad={entrants[a].xi} lento={!!(entrants[h].humano || entrants[a].humano)} /> : undefined} />
  }
  const tabela = (lado: 0 | 1) => {
    const linhas = tabelaDoLado(mundo, lado, rodadasVistas)
    const COLS = '18px 26px minmax(0,1fr) 30px 26px 32px'
    return (
      <div style={{ ...box('#fff'), color: INK, padding: 10, marginBottom: 10 }}>
        {/* 🎨 23/10: cabeçalho e zona de quem passa nas cores da copa (Rio×SP azul · Sul×Minas verde · Nordeste laranja) */}
        <p style={{ ...OSWALD, fontWeight: 900, fontSize: 14, margin: '-10px -10px 8px', padding: '6px 10px', textTransform: 'uppercase', background: COMPS[copa].bg, color: '#fff', borderRadius: '11px 11px 0 0', borderBottom: `2px solid ${INK}` }}>{nomeLado(copa, lado)}</p>
        <div style={{ display: 'grid', gridTemplateColumns: COLS, gap: 6, padding: '0 6px 3px', ...OSWALD, fontSize: 9.5, color: 'rgba(0,0,0,.5)' }}>
          <span>#</span><span /><span>{tr('CLUBE', 'CLUB')}</span><span style={{ textAlign: 'right' }}>PTS</span><span style={{ textAlign: 'right' }}>{tr('V', 'W')}</span><span style={{ textAlign: 'right' }}>{tr('SG', 'GD')}</span>
        </div>
        {linhas.map((r, i) => (
          <div key={r.t}>
            <div style={{ display: 'grid', gridTemplateColumns: COLS, gap: 6, alignItems: 'center', padding: '4px 6px', fontSize: 11.5, fontWeight: isYou(r.t) ? 900 : 700,
              background: i < vagasLado ? ZONA_REG[copa] + '2E' : 'transparent', borderLeft: `4px solid ${i < vagasLado ? ZONA_REG[copa] : 'transparent'}`, outline: isYou(r.t) ? `2.5px solid ${ROXO}` : undefined, outlineOffset: -2.5 }}>
              <span>{i + 1}</span><SeloClube clube={entrants[r.t].pais} size={22} />
              <span style={{ minWidth: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{entrants[r.t].pais}{entrants[r.t].humano ? <small style={{ fontWeight: 700, color: 'rgba(0,0,0,.5)' }}> · {entrants[r.t].club}</small> : null}</span>
              <span style={{ textAlign: 'right', fontWeight: 900 }}>{r.pts}</span><span style={{ textAlign: 'right' }}>{r.w}</span><span style={{ textAlign: 'right' }}>{r.sg > 0 ? '+' : ''}{r.sg}</span>
            </div>
            {i === vagasLado - 1 && <div style={{ background: ZONA_REG[copa], color: '#fff', ...OSWALD, fontSize: 9.5, textAlign: 'center', padding: '2px 0' }}>{vagasLado === 4 ? tr('▲ 4 PRIMEIROS VÃO PRAS QUARTAS', '▲ TOP 4 GO TO THE QUARTER-FINALS') : vagasLado === 2 ? tr('▲ 2 PRIMEIROS VÃO PRA SEMI', '▲ TOP 2 GO TO THE SEMI-FINALS') : tr('▲ O 1º VAI PRA FINAL', '▲ THE 1ST GOES TO THE FINAL')}</div>}
          </div>
        ))}
      </div>
    )
  }
  const nomeFase = (t: 'quartas' | 'semi' | 'final') => (t === 'quartas' ? tr('QUARTAS DE FINAL', 'QUARTER-FINALS') : t === 'semi' ? tr('SEMIFINAL', 'SEMI-FINALS') : tr('🏆 FINAL', '🏆 FINAL'))
  const faseAtual = step >= P.PRIMEIRO_KO && step <= P.FINAL ? mundo.ko[step - P.PRIMEIRO_KO] : null
  const proximoRotulo = !liveDone ? tr('⏳ Deixa o jogo acabar…', '⏳ Let the game finish…')
    : step < P.RODADAS ? `${tr('▶️ Rodada', '▶️ Round')} ${step + 1} ${tr('de', 'of')} ${P.RODADAS}`
    : step === P.RODADAS ? tr('⚔️ Ver o mata-mata', '⚔️ See the knockouts')
    : step < P.FINAL ? `▶️ ${nomeFase(mundo.ko[step + 1 - P.PRIMEIRO_KO]?.tipo ?? 'final')}`
    : tr('🎉 Cerimônia', '🎉 Ceremony')
  const controles = relogio?.row && (
    // 🎮 13/10 (print do Diego na live do Futpoint: *"o que aconteceu com o botão manual?"*): o painel ficava com o
    // padding próprio por cima do do CSS — o rótulo "RITMO DA PARTIDA" caía em cima do MANUAL — e sem a classe dos
    // botões. Agora é a MESMA peça do controle da Copa do Mundo (`ll27-world-controls` + `ll31-tournament-controls`).
    <section className={ownerVisual?'ov3-clock-controls':'ll27-world-controls ll31-tournament-controls'} aria-label={tr('Ritmo da copa', 'Cup pace')}>
      {ownerVisual&&relogio.isHost ? <OwnerPlayback manual={relogio.row.manual} onToggle={()=>void relogio.command(relogio.row?.manual?'auto':'manual')} speed={c2d?vel2dBanco(true,relogio.row.vel2d):relogio.row.speed} onSpeed={v=>void relogio.command(c2d?'vel2d':'speed',v)} opts={c2d?VEL2D_SALA_OPTS:undefined} canNext={!relogio.busy&&liveDone&&!done} onNext={()=>void relogio.command('next')} onSkip={()=>void relogio.command(relogio.row?.running?'skip':'next')} nextLabel={proximoRotulo} busy={relogio.busy} speedDisabled={relogio.row.running} allowAutoSpeed/> : relogio.isHost ? <>
        <div className="ll27-world-rhythm">
          <button className={relogio.row.manual ? 'selected' : ''} disabled={relogio.busy} onClick={() => void relogio.command('manual')}>MANUAL</button>
          <button className={!relogio.row.manual ? 'selected' : ''} disabled={relogio.busy} onClick={() => void relogio.command('auto')}>AUTO</button>
          <select aria-label={tr('Velocidade', 'Speed')} value={c2d ? vel2dBanco(true, relogio.row.vel2d) : relogio.row.speed} disabled={relogio.busy || relogio.row.running} onChange={e => void relogio.command(c2d ? 'vel2d' : 'speed', Number(e.target.value))}>
            {c2d ? VEL2D_SALA_OPTS.map(o => <option key={o.v} value={o.v}>{tr(o.pt, o.en)}</option>) /* ⏩📺 06/11: no 2D a marcha é absoluta (o banco: `docs/sql/campo2d-sala-2-5x.sql`) */
              : <><option value={0.25}>¼×</option><option value={0.5}>½×</option><option value={1}>Normal</option><option value={2}>2×</option><option value={3}>3×</option><option value={4}>4×</option></>}
          </select>
        </div>
        {/* 🎮 07/12 (Diego): Próxima/Pular só no MANUAL (ou sala Stream) — no automático o painel não tem botão de pular */}
          <SoNoManual manual={!!relogio.row.manual}><div className="ll27-world-rhythm ll31-tournament-actions">
          <button className="primary" disabled={relogio.busy || !liveDone || done} onClick={() => void relogio.command('next')}>{proximoRotulo}</button>
          <button disabled={relogio.busy} onClick={() => void relogio.command(relogio.row?.running ? 'skip' : 'next')}>{tr('PULAR', 'SKIP')}</button>
        </div></SoNoManual>
      </> : <p style={{ fontSize: 11, fontWeight: 700, margin: 0 }}>{tr('Ritmo da sala', 'Room pace')}: {relogio.row.manual ? 'manual' : tr('automático', 'auto')} · {c2d ? vel2dBanco(relogio.row.manual, relogio.row.vel2d) : relogio.row.speed}× · {tr('controlado pelo host', 'controlled by the host')}</p>}
      {!done && <TrocaCampo2DSala />}{/* 📺⚡ o dono troca 2D ↔ rápido: vale do próximo passo (só aparece pro dono) */}
    </section>
  )
  const etapa = done ? tr('Campeão definido', 'Champion decided') : step === 0 ? tr('Começando', 'Starting') : step <= P.RODADAS ? `${tr('Rodada', 'Round')} ${step} ${tr('de', 'of')} ${P.RODADAS}` : step === P.CHAVE ? tr('Mata-mata definido', 'Knockouts set') : nomeFase(faseAtual?.tipo ?? 'final')

  // 🎬 ABERTURA DA RODADA (Diego 13/10): com a bola parada e o PRÓXIMO passo rodando bola, o palco mostra o
  // caminho da copa + os confrontos que vêm (o seu em destaque) + a contagem até a largada. Some ao rolar.
  const proxPasso = step + 1
  const aberturaOn = liveDone && !done && passoRegionalRodaBola(P, proxPasso)
  const abertura = aberturaOn ? (() => {
    const jogosProx: { h: number; a: number }[] = proxPasso <= P.RODADAS ? mundo.rodadas[proxPasso - 1] : (mundo.ko[proxPasso - P.PRIMEIRO_KO]?.ties ?? [])
    const minhaEm = (js: { h: number; a: number }[]) => js.some(j => isYou(j.h) || isYou(j.a))
    const ordem: { label: string; passos: number[]; jogos: { h: number; a: number }[] }[] = [
      { label: tr('RODADAS', 'ROUNDS'), passos: Array.from({ length: P.RODADAS }, (_, i) => i + 1), jogos: mundo.rodadas.flat() },
      ...mundo.ko.map((f, i) => ({ label: f.tipo === 'quartas' ? tr('QUARTAS', 'QF') : f.tipo === 'semi' ? 'SEMI' : 'FINAL', passos: [P.PRIMEIRO_KO + i], jogos: f.ties })),
    ]
    const idxOn = ordem.findIndex(o => o.passos.includes(proxPasso))
    const fases: AberturaFase[] = ordem.map((o, i) => ({ label: i === 0 && proxPasso <= P.RODADAS ? `${o.label} ${proxPasso}/${P.RODADAS}` : o.label, estado: i < idxOn ? 'ok' : i === idxOn ? 'on' : '', meu: i <= idxOn && minhaEm(o.jogos) }))
    const meus = jogosProx.filter(j => isYou(j.h) || isYou(j.a)), outros = jogosProx.filter(j => !(isYou(j.h) || isYou(j.a)))
    const lista = [...meus, ...outros.slice(0, 5)]
    const confrontos = lista.map(j => ({ home: entrants[j.h].pais, away: entrants[j.a].pais, mine: isYou(j.h) || isYou(j.a), homeCrest: <SeloClube clube={entrants[j.h].pais} size={30} />, awayCrest: <SeloClube clube={entrants[j.a].pais} size={30} /> }))
    const comResumo = proxPasso >= P.PRIMEIRO_KO
    const respiro = respiroAntes(true, step, comResumo, proxPasso === P.FINAL)
    const seg = relogio?.row ? (relogio.row.manual ? null : Math.max(0, Math.ceil((Date.parse(relogio.row.updated_at) + respiro - relogio.now) / 1000))) : null
    const espera = relogio?.row?.manual ? (relogio.isHost ? tr('▶️ Dê a largada nos controles', '▶️ Kick off from the controls') : tr('⏳ O host dá a largada', '⏳ The host kicks off')) : tr('⚽ Já vai rolar…', '⚽ About to kick off…')
    const total = Math.ceil(respiro / 1000)
    // ✅❌ RESUMO DA FASE (13/10, mockup nº 2): 5s antes da abertura de uma fase do mata-mata — quem passou, quem caiu.
    // Antes da 1ª fase é o resumo das RODADAS (os classificados dos dois lados).
    const desde = relogio ? (relogio.row ? Date.parse(relogio.row.updated_at) : 0) : paradoDesde
    const agora = relogio ? relogio.now : Date.now()
    if (comResumo && agora < desde + RESUMO_MS) {
      const sel = (i: number) => ({ nome: entrants[i].pais, crest: <SeloClube clube={entrants[i].pais} size={18} />, meu: isYou(i) })
      const fechada = mundo.ko[proxPasso - P.PRIMEIRO_KO - 1]
      const passaram = fechada ? fechada.ties.map(t => sel(t.winner)) : [...mundo.classificados[0], ...mundo.classificados[1]].map(sel)
      const dentro = new Set(fechada ? fechada.ties.map(t => t.winner) : [...mundo.classificados[0], ...mundo.classificados[1]])
      const cairam = fechada ? fechada.ties.map(t => sel(t.winner === t.h ? t.a : t.h)) : entrants.map((_, i) => i).filter(i => !dentro.has(i)).map(sel)
      const proxFase = mundo.ko[proxPasso - P.PRIMEIRO_KO]
      const titulo = fechada ? `${nomeFase(fechada.tipo)} ${fechada.ties.length === 1 ? tr('ENCERRADA', 'OVER') : tr('ENCERRADAS', 'OVER')}` : tr('RODADAS ENCERRADAS', 'ROUNDS OVER')
      return <ResumoFase titulo={titulo} passaram={passaram} cairam={cairam} proxima={proxFase ? (proxFase.tipo === 'final' ? tr('A FINAL', 'THE FINAL') : nomeFase(proxFase.tipo)) : ''} seg={seg} total={total} cor="#E8503A" espera={espera} />
    }
    // 🎬 TÚNEL DA FINAL (23/10): a abertura da final vira o túnel na paleta do regional (mesmo relógio)
    { const fx = mundo.ko[proxPasso - P.PRIMEIRO_KO]; if (fx?.tipo === 'final' && fx.ties.length === 1) { const t0 = fx.ties[0]; return <TunelFinal onibus podePular={!!relogio?.isHost} comp={copa} seg={seg} total={total} espera={espera} casa={{ nome: entrants[t0.h].pais, crest: <SeloClube clube={entrants[t0.h].pais} size={92} /> }} fora={{ nome: entrants[t0.a].pais, crest: <SeloClube clube={entrants[t0.a].pais} size={92} /> }} /> } }
    return <AberturaCopa fases={fases} confrontos={confrontos} mais={Math.max(0, jogosProx.length - lista.length)} seg={seg} total={total} cor="#E8503A" espera={espera} />
  })() : null
  const cupPlan=meuUid&&relogio?.row?{key:`${roomId}:${ficha.edicao}:${ficha.seed}:${meuUid}`,uid:meuUid,step,minute:liveMin,running:relogio.row.running,duration:relogio.row.duration_ms,hasMatch:step<=P.RODADAS?!!mundo.rodadas[step-1]?.some(g=>isYou(g.h)||isYou(g.a)):!!faseAtual?.ties.some(g=>isYou(g.h)||isYou(g.a)),enabled:tat.plansEnabled&&tat.pronto,rows:tat.planos,legacy:tat.minha,activePosture:qual?.(entrants.findIndex(e=>e.you),step)??'equilibrio',send:tat.enviarPlano}:undefined
  // 🚪 09/12: fim pronto = copa acabou + festa vista + pacote do campeão aberto (a tela volta sozinha pra sala — football-cup-view)
  const fimPronto = done && festaRegVista && (!isYou(mundo.campeao) || pacoteSt === 'revealed' || pacoteSt === 'noauth')
  if(cupPilot)return <Campo2DDoPassoCtx.Provider value={doisDDoPasso(relogio?.row)}><TemaCompCtx.Provider value={copa}><FimCopaCtx.Provider value={fimPronto}><FootballRegionalCupView done={done} title={nomeCopa(copa)} world={mundo} entrants={entrants} step={step} minute={liveMin} finished={liveDone} field={c2d} ladoNames={[nomeLado(copa,0),nomeLado(copa,1)]} renderMatch={(g,pc,escolhido)=>live(g.h,g.a,g.ev,pc,escolhido)} transition={abertura} controls={controles} tactics={comTatica&&relogio?.row&&!!meuUid&&ficha.times.some(t=>t.uid===meuUid)&&step<=P.FINAL?<CartaoTaticaCopa plan={cupPlan} minha={tat.minha} podeEscolher={tat.podeEscolher} aviso={tat.aviso} onEscolher={t=>void tat.escolher(t)}/>:null} onClose={aoFechar} tournamentKey={`regional:${roomId}:${ficha.seed}:${ficha.edicao}:${copa}`} ceremony={<>
    {finalVista&&isYou(mundo.campeao)&&<CardCollectPrompt motivo={nomeCopa(copa)} seasonKey={`regional:${roomId}:${ficha.seed}:${ficha.edicao}:${copa}`} origin="online" onStatus={setPacoteSt}/>}
    {done && !festaRegVista && <FestaCampeao comp={copa} nome={entrants[mundo.campeao].pais} crest={<SeloClube clube={entrants[mundo.campeao].pais} size={150} />}
        mascote={ownerVisual?MASCOTES[mascoteKeyDoTime(entrants[mundo.campeao].club)??'']:undefined} lendas={ownerVisual?entrants[mundo.campeao].xi.filter(c=>c.fame>=5).map(c=>({nome:c.name,club:c.club,year:c.year})):undefined} souCampeao={isYou(mundo.campeao)} souVice={(() => { const f = mundo.ko[mundo.ko.length - 1]?.ties[0]; return !!f && (isYou(f.h) || isYou(f.a)) })()} onDone={() => { setFestaRegVista(true); try { sessionStorage.setItem(festaRegKey, '1') } catch { /* segue */ } }}
        artilheiro={(() => { const r = artilhariaRegional(mundo)[0]; return r && r.goals > 0 ? { nome: r.name, time: entrants[r.team].pais, n: r.goals } : null })()}
        garcom={(() => { const r = garconsRegional(mundo)[0]; return r && r.assists > 0 ? { nome: r.name, time: entrants[r.team].pais, n: r.assists } : null })()} />}
    {done&&<OwnerChampionBanner uid={entrants[mundo.campeao].uid} tema="regional" title={nomeCopa(copa)} name={entrants[mundo.campeao].pais} crest={<SeloClube clube={entrants[mundo.campeao].pais} size={52}/>} trophy={<Trofeu comp={copa} size={160}/>} own={isYou(mundo.campeao)} legends={entrants[mundo.campeao].xi.filter(c=>c.fame>=5).map(c=>({nome:c.name,club:c.club,year:c.year}))} mascot={MASCOTES[mascoteKeyDoTime(entrants[mundo.campeao].club)??'']}/>}
  </>}/></FimCopaCtx.Provider></TemaCompCtx.Provider></Campo2DDoPassoCtx.Provider>
  return (
    <Campo2DDoPassoCtx.Provider value={doisDDoPasso(relogio?.row)}>{/* 📺⚡ todo placar desta copa desenha o 2D do PASSO (todo aparelho igual) */}
    <TemaCompCtx.Provider value={copa}>
      <AbasCopaAntiga entrants={entrants} crest={(i, n) => <SeloClube clube={entrants[i].pais} size={n} />} chave={`regional:${roomId}:${ficha.seed}:${ficha.edicao}:${copa}:${step}`}
        jogosVistos={[...mundo.rodadas.slice(0, rodadasVistas).flat(), ...mundo.ko.filter((_, i) => step > P.PRIMEIRO_KO + i || (step === P.PRIMEIRO_KO + i && liveDone)).flatMap(f => f.ties)].map(j => ({ h: j.h, a: j.a, ev: j.ev }))}>
      <CompetitionStage kind="copa8" patroKind="regional" title={nomeCopa(copa).toUpperCase()} phase={etapa} detail={tr('Cada clube enfrenta os do outro lado. Tabela separada por lado.', 'Each club faces the other side. One table per side.')}>{abertura}</CompetitionStage>
      {/* 📢 19/10 (Diego: "deve ser em todas as competições… regional"): o MESMO telão da liga */}
      <GiroDaRodada cinema />
      {/* ⚔️ 23/10: o cartão de tática — só pra quem tem clube nesta copa e enquanto ainda falta jogo */}
      <div className="copa-partida">{comTatica && relogio?.row && !!meuUid && ficha.times.some(t => t.uid === meuUid) && (cupFeatures ? relogio.row.step <= P.FINAL : relogio.row.step < P.FINAL) && <CartaoTaticaCopa plan={cupPlan} minha={tat.minha} podeEscolher={tat.podeEscolher} aviso={tat.aviso} onEscolher={t => void tat.escolher(t)} />}</div>
      {/* RODADAS: o meu jogo ao vivo em cima; os clássicos da rodada; as duas tabelas (só o que já apitou) */}
      {step >= 1 && step <= P.RODADAS && (() => {
        const rod = mundo.rodadas[rodadaAtual - 1]
        const meu = rod.find(j => isYou(j.h) || isYou(j.a))
        return <>
          {meu && <div className={liveDone ? 'copa-partida' : 'copa-jogo-fixo'}>{live(meu.h, meu.a, meu.ev)}</div>}
          <div className="copa-partida">{controles}</div>
          <div data-aba="copa">{tabela(0)}{tabela(1)}</div>
          <div className="copa-partida"><p style={{ ...OSWALD, fontWeight: 900, fontSize: 13, color: GOLD, margin: '4px 0 6px' }}>{tr('⚽ CLÁSSICOS DA RODADA', '⚽ DERBIES OF THE ROUND')} {rodadaAtual}</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 6, marginBottom: 10 }}>
            {rod.filter(j => j !== meu).map((j, k) => jogoLinha(j.h, j.a, j.ev, `r${k}`, liveDone ? tr('ENCERRADO', 'FULL TIME') : `${Math.min(90, liveMin)}′ · ${tr('AO VIVO', 'LIVE')}`))}
          </div></div>
        </>
      })()}
      {step === 0 && <div className="copa-partida">{controles}</div>}
      {(step === 0 || step === P.CHAVE) && <div data-aba="copa">{tabela(0)}{tabela(1)}</div>}
      {/* CHAVE: quem pega quem no mata-mata (cruzado) */}
      {step === P.CHAVE && <div className="copa-partida">
        {controles}
        <div style={{ ...box('#fff'), color: INK, padding: 10, marginBottom: 10 }}>
          <p style={{ ...OSWALD, fontWeight: 900, fontSize: 13, margin: '0 0 6px' }}>{`⚔️ ${nomeFase(mundo.ko[0].tipo)} · ${tr('CRUZADO, JOGO ÚNICO', 'CROSSED, ONE-OFF')}`}</p>
          {mundo.ko[0].ties.map((t, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6, borderTop: '2px solid rgba(0,0,0,.08)', padding: '6px 2px', fontSize: 12, fontWeight: isYou(t.h) || isYou(t.a) ? 900 : 700 }}>
              <SeloClube clube={entrants[t.h].pais} size={22} /> {entrants[t.h].pais} <span style={{ color: 'rgba(0,0,0,.4)' }}>×</span> {entrants[t.a].pais} <SeloClube clube={entrants[t.a].pais} size={22} />
              {(isYou(t.h) || isYou(t.a)) && <b style={{ color: ROXO }}>{tr(' 👈 VOCÊ', ' 👈 YOU')}</b>}
            </div>
          ))}
        </div>
      </div>}
      {/* MATA-MATA */}
      {faseAtual && (() => {
        const grande = faseAtual.ties.find(t => t.h === assistido.casa)
          ?? faseAtual.ties.find(t => isYou(t.h) || isYou(t.a))
          ?? faseAtual.ties[0]
        const neutro = !!grande && faseAtual.ties.length > 1 && !isYou(grande.h) && !isYou(grande.a)
        const resultado = neutro && liveDone
        return <><div className="copa-ko-grid copa-partida copa-selecao-ao-vivo">
          {grande && <div className={liveDone ? undefined : 'copa-jogo-fixo'} ref={assistido.campo} role="region" aria-label={tr('Partida em destaque', 'Featured match')} tabIndex={-1}><Penaltis2D key={`${step}:${grande.h}:${grande.a}`} config={cfgPen2D(grande)} ativo={liveMin >= 93 && !!grande.pen && !resultado} somenteVisual={neutro}>{pc => <>
          {live(grande.h, grande.a, grande.ev, pc)}
          {/* 🥅 13/10: a disputa entra aos 93', dentro do `extra` reservado pra ela (antes esperava `liveDone` e era cortada) */}
          {liveMin >= 93 && grande.pen && (
            <div style={{ ...box('#fff'), padding: 8, marginBottom: 8, color: INK }}>
              <p style={{ ...OSWALD, fontWeight: 900, fontSize: 11, margin: '0 0 4px', textAlign: 'center' }}>🥅 {grande.g[0]}×{grande.g[1]} {tr('NO TEMPO NORMAL — DECISÃO NOS PÊNALTIS', 'AFTER 90 MINUTES — DECIDED ON PENALTIES')}</p>
              <PensShootout pronto={resultado} campo={pc.estado} compactOnline final={faseAtual.tipo === 'final'} pens={grande.pen} aName={entrants[grande.h].pais} bName={entrants[grande.a].pais} aCrest={<SeloClube clube={entrants[grande.h].pais} size={20} />} bCrest={<SeloClube clube={entrants[grande.a].pais} size={20} />} aSquad={entrants[grande.h].xi} bSquad={entrants[grande.a].xi} lento={!!(entrants[grande.h].humano || entrants[grande.a].humano)} />
            </div>
          )}</>}</Penaltis2D></div>}
          {controles}
          {faseAtual.ties.length > 1 && <div className="copa-outros-lado"><p style={{ ...OSWALD, fontWeight: 900, fontSize: 13, color: GOLD, margin: '4px 0 6px' }}>{nomeFase(faseAtual.tipo)} · {tr('JOGO ÚNICO', 'ONE-OFF')}</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 6, marginBottom: 10 }}>
            {faseAtual.ties.filter(t => t !== grande).map(t => <CopaAssistirJogo key={t.h} casa={entrants[t.h].pais} fora={entrants[t.a].pais} encerrado={liveDone} onClick={() => assistido.assistir(t.h)}>{jogoLinha(t.h, t.a, t.ev, `k${t.h}`, liveDone ? tr('ENCERRADO · JOGO ÚNICO', 'FULL TIME · ONE-OFF') : `${Math.min(90, liveMin)}′ · ${tr('AO VIVO', 'LIVE')}`, t.pen)}</CopaAssistirJogo>)}
          </div></div>}
        </div></>
      })()}
      {/* fases que já passaram, recolhidas */}
      <div data-aba="copa">{mundo.ko.map((f, i) => step > P.PRIMEIRO_KO + i && (
        <details key={f.tipo} className="ll26-bracket-history"><summary>{nomeFase(f.tipo)} · {tr('RESULTADOS', 'RESULTS')}</summary>
          {f.ties.map((t, k) => <CompetitionMatch key={k} showOwners goals={t.ev} home={entrants[t.h].pais} away={entrants[t.a].pais} homeOwner={dono(t.h)} awayOwner={dono(t.a)} homeCrest={<SeloClube clube={entrants[t.h].pais} size={26} />} awayCrest={<SeloClube clube={entrants[t.a].pais} size={26} />} homeScore={t.g[0]} awayScore={t.g[1]} mine={isYou(t.h) || isYou(t.a)} status={t.pen ? `${tr('pênaltis', 'penalties')} ${t.pen[0]}×${t.pen[1]}` : tr('ENCERRADO', 'FULL TIME')} />)}
        </details>
      ))}
      {step > P.CHAVE && <details className="ll26-bracket-history"><summary>{tr('FASE DE CLASSIFICAÇÃO · AS DUAS TABELAS', 'QUALIFYING STAGE · BOTH TABLES')}</summary>{tabela(0)}{tabela(1)}</details>}</div>
      {/* CERIMÔNIA */}
      {finalVista && isYou(mundo.campeao) && <CardCollectPrompt
        motivo={`${tr('🏆 Campeão da','🏆 Champion of')} ${nomeCopa(copa)}`}
        seasonKey={`regional:${roomId}:${ficha.seed}:${ficha.edicao}:${copa}`} origin="online" />}
      {done && !festaRegVista && <FestaCampeao comp={copa} nome={entrants[mundo.campeao].pais} crest={<SeloClube clube={entrants[mundo.campeao].pais} size={150} />}
        mascote={ownerVisual?MASCOTES[mascoteKeyDoTime(entrants[mundo.campeao].club)??'']:undefined} lendas={ownerVisual?entrants[mundo.campeao].xi.filter(c=>c.fame>=5).map(c=>({nome:c.name,club:c.club,year:c.year})):undefined} souCampeao={isYou(mundo.campeao)} souVice={(() => { const f = mundo.ko[mundo.ko.length - 1]?.ties[0]; return !!f && (isYou(f.h) || isYou(f.a)) })()} onDone={() => { setFestaRegVista(true); try { sessionStorage.setItem(festaRegKey, '1') } catch { /* segue */ } }}
        artilheiro={(() => { const r = artilhariaRegional(mundo)[0]; return r && r.goals > 0 ? { nome: r.name, time: entrants[r.team].pais, n: r.goals } : null })()}
        garcom={(() => { const r = garconsRegional(mundo)[0]; return r && r.assists > 0 ? { nome: r.name, time: entrants[r.team].pais, n: r.assists } : null })()} />}
      {done && (() => {
        const c = mundo.campeao, fin = mundo.ko[mundo.ko.length - 1].ties[0]
        const art = artilhariaRegional(mundo).slice(0, 5)
        return <>
          <CampeaoCinemaDe sala comp={copa} uid={entrants[c].uid} tecnico={entrants[c].humano?entrants[c].club:undefined} tema="regional" title={nomeCopa(copa)} name={entrants[c].pais} crest={<SeloClube clube={entrants[c].pais} size={52}/>} legends={entrants[c].xi.filter(x=>x.fame>=5).map(x=>({nome:x.name,club:x.club,year:x.year}))}/>
          {ownerVisual ? <OwnerChampionBanner uid={entrants[c].uid} tema="regional" title={nomeCopa(copa)} name={entrants[c].pais} crest={<SeloClube clube={entrants[c].pais} size={52}/>} trophy={<Trofeu comp={copa} size={210}/>} own={isYou(c)} legends={entrants[c].xi.filter(x=>x.fame>=5).map(x=>({nome:x.name,club:x.club,year:x.year}))} mascot={MASCOTES[mascoteKeyDoTime(entrants[c].club)??'']} line={`${tr('Final','Final')}: ${entrants[fin.h].pais} ${fin.g[0]} × ${fin.g[1]} ${entrants[fin.a].pais}`}/> : (
          <div style={{ ...box(isYou(c) ? `linear-gradient(150deg,#FFE79A,${GOLD} 55%,#E8A200)` : '#fff'), color: INK, padding: 14, marginBottom: 10, textAlign: 'center' }}>
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-end', gap: 10 }}><SeloClube clube={entrants[c].pais} size={70} /><Trofeu comp={copa} size={64} /></div>
            <p style={{ ...OSWALD, fontWeight: 900, fontSize: 19, margin: '6px 0 0', textTransform: 'uppercase' }}>{entrants[c].pais} {tr('CAMPEÃO!', 'CHAMPION!')}</p>
            <p style={{ fontSize: 11, fontWeight: 800, margin: '3px 0 0' }}>{isYou(c) ? tr('🎉 É VOCÊ! A taça é sua.', '🎉 IT’S YOU! The trophy is yours.') : entrants[c].humano ? `${tr('Técnico', 'Manager')}: ${entrants[c].club}` : tr('Título da máquina 🤖', 'Won by the machine 🤖')}</p>
            <p style={{ fontSize: 9.5, fontWeight: 700, color: 'rgba(0,0,0,.55)', margin: '6px 0 0' }}>{tr('final', 'final')}: {entrants[fin.h].pais} {fin.g[0]}×{fin.g[1]} {entrants[fin.a].pais}{fin.pen ? ` (${tr('pên.', 'pens')} ${fin.pen[0]}×${fin.pen[1]})` : ''}</p>
          </div>
          )}
          {/* 🥇 ARTILHEIRO EM CARTÃO (13/10, mockup nº 3): o 1º com gols, clube e carta; 2º e 3º embaixo */}
          <ArtilheiroCopaCard titulo={tr('ARTILHEIRO DA COPA', 'CUP TOP SCORER')} linhas={art.slice(0, 3).map((r): ArtilheiroLinha => { const carta = entrants[r.team].xi.find(c => c.name === r.name); return { nome: r.name, clube: entrants[r.team].pais, carta: carta ? `${carta.club} ${carta.year}` : undefined, gols: r.goals, crest: <SeloClube clube={entrants[r.team].pais} size={40} />, meu: isYou(r.team) } })} />
        </>
      })()}
      <div className="copa-fim"><FraseCopa />
      <button className="ll31-back-room" onClick={aoFechar} style={{ width: '100%', border: `3px solid ${INK}`, borderRadius: 14, padding: 12, ...OSWALD, fontWeight: 900, fontSize: 14, background: done ? GREEN : '#fff', color: done ? '#fff' : INK, boxShadow: `4px 4px 0 0 ${INK}`, cursor: 'pointer' }}>{tr('VOLTAR À SALA', 'BACK TO THE ROOM')}</button></div>
      </AbasCopaAntiga>
    </TemaCompCtx.Provider>
    </Campo2DDoPassoCtx.Provider>
  )
}
