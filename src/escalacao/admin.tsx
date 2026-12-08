// ─── Painel do Criador — analytics do Leilão Legends 38 ───
// Aberto em qualquer hora via  leilaolegends.com/#admin
// Só libera pra conta admin (diego.c.fonseca@gmail.com). Qualquer outro login
// vê "acesso restrito". Os dados são lidos por uma função protegida no banco.

import { useEffect, useState, useCallback } from 'react'
import { supabase } from '../lib/supabase'
import { logout } from './apoio'
import { PRECOS } from './planos-regras'
import { PixMP } from './pix-mp'
import { guardaStorage, medeStorage, testaEscrita, type ProbeStorage } from '../storage-guard' // 🗄️ armazenamento do aparelho (21/09)

const ADMIN_EMAIL = 'diego.c.fonseca@gmail.com'
// contas liberadas pra testar o MODO MANAGER (além do criador) — não dá acesso
// ao painel do criador (#admin), só ao modo em teste.
const MANAGER_TESTERS = [ADMIN_EMAIL].map(e => e.toLowerCase()) // só o Diego (04/08: removidos os outros testers)
// contas liberadas pra testar a CARREIRA ONLINE (4 divisões) — em construção,
// travada pro público. AGORA SÓ O DIEGO (pedido dele 04/08: tirar todos os outros
// testers da Carreira Online — só a conta dele vê o modo pirâmide no online).
const CAREER_ONLINE_TESTERS = [ADMIN_EMAIL].map(e => e.toLowerCase())
const INK = '#0C0C0C'
const GOLD = '#F5B301'
const OSWALD = { fontFamily: 'Oswald, sans-serif' } as const
// ⚠️ ALERTA DE CAIXA SUSPEITA: careerCoins é AUTO-REPORTADO pelo navegador do
// jogador (heartbeat) — o servidor não valida. A partir deste teto, o painel
// marca em vermelho com ⚠️ só pra o admin OBSERVAR. É sinalização visual pura:
// nada é feito com a conta do jogador.
const COINS_ALERT = 20000

// 🚩 DETECTOR DE SAVE SUSPEITO — a carreira roda NO NAVEGADOR do jogador
// (client-side): dá pra editar no DevTools. Em vez de olhar só o número final, a
// gente CRUZA os campos: caixa e títulos têm um MÁXIMO plausível pro tanto de
// temporada jogada. Quem passa disso deu um "pulo" que não vem de jogar (ex.: 500
// → 99 mil moedas, ou mais títulos do que temporadas). É SÓ alerta visual pro
// admin — nada é feito com a conta do jogador.
const DIV_COIN_CAP: Record<string, number> = { D: 600, C: 1000, B: 2000 } // teto de caixa plausível nas séries de baixo (rendem pouco)
// A caixa REAL fica baixa (gasta-se no leilão a cada temporada). Estes tetos são
// bem FOLGADOS de propósito: melhor deixar passar um trapaceiro na dúvida do que
// acusar quem jogou muito e juntou de verdade.
const COIN_BASE = 2000        // colchão inicial
const COIN_PER_SEASON = 500   // folga por temporada jogada (o ganho real fica ~150/temporada)
const nf = (n: number) => n.toLocaleString('pt-BR')
// devolve a LISTA do que está brusco (moeda / título), com o número — pra mostrar
// exatamente o que destoa. Vazio = nada suspeito.
function suspectReasons(p: LiveRow): string[] {
  if (p.mode !== 'career') return []
  const season = p.careerSeason ?? 1
  const coins = p.careerCoins ?? 0
  const titles = p.careerTitles ?? 0
  const div = p.careerDivision
  const out: string[] = []
  // 💰 caixa impossível pro tanto de temporada jogada (pega o pulo brusco de moeda)
  const capSeason = COIN_BASE + Math.max(1, season) * COIN_PER_SEASON
  if (coins > capSeason) out.push(`💰 ${nf(coins)} moedas com só ${season} temporada(s) — jogando dá no máx. ~${nf(capSeason)}`)
  else if (div && DIV_COIN_CAP[div] != null && coins > DIV_COIN_CAP[div]) out.push(`💰 ${nf(coins)} moedas alto demais pra Série ${div} (plausível ~${nf(DIV_COIN_CAP[div])})`)
  // 🏆 mais títulos do que temporadas jogadas é impossível (1 liga por temporada)
  if (titles > season) out.push(`🏆 ${titles} títulos em só ${season} temporada(s) — no máx. 1 por temporada`)
  else if (div === 'D' && titles >= 4) out.push(`🏆 ${titles} títulos ainda na Série D — o campeão da D sobe de série`)
  else if (div === 'C' && titles >= 8) out.push(`🏆 ${titles} títulos ainda na Série C`)
  return out
}

// 🚩 DETECTOR DE PULO (salto no tempo) — guarda NO APARELHO do admin quanto cada
// jogador tinha da última vez que o painel viu e compara. Se a caixa ou os títulos
// deram um salto que NÃO cabe nas temporadas que passaram (ex.: 200 → 10.000 sem
// jogar), marca o pulo e o mantém visível até você limpar. Fica só no localStorage
// do admin — não toca em NADA do jogo nem da conta do jogador.
type SeenSnap = { coins: number; titles: number; season: number; at: number }
export type JumpInfo = { coinsFrom?: number; coinsTo?: number; titlesFrom?: number; titlesTo?: number; at: number }
const SEEN_KEY = 'esc-admin-seen-v1'
const JUMPS_KEY = 'esc-admin-jumps-v1'
// folga de caixa entre duas leituras sem virar "pulo": um fixo (venda de reserva no
// meio da temporada) + a folga por temporada que passou entre uma leitura e outra.
const JUMP_CUSHION = 1500
function readMap<T>(key: string): Record<string, T> {
  try { const r = localStorage.getItem(key); if (r) return JSON.parse(r) as Record<string, T> } catch { /* ignora */ }
  return {}
}
function writeMap(key: string, m: unknown) { try { localStorage.setItem(key, JSON.stringify(m)) } catch { /* ignora */ } }
function detectJumps(list: LiveRow[]): Record<string, JumpInfo> {
  const seen = readMap<SeenSnap>(SEEN_KEY)
  const jumps = readMap<JumpInfo>(JUMPS_KEY)
  for (const p of list) {
    if (p.mode !== 'career' || !p.uid || typeof p.careerCoins !== 'number') continue
    const cur: SeenSnap = { coins: p.careerCoins, titles: p.careerTitles ?? 0, season: p.careerSeason ?? 1, at: Date.now() }
    const prev = seen[p.uid]
    if (prev) {
      const seasonsPassed = Math.max(0, cur.season - prev.season)
      const allowedGain = JUMP_CUSHION + seasonsPassed * COIN_PER_SEASON
      const j: JumpInfo = { ...(jumps[p.uid] ?? { at: 0 }) }
      let hit = false
      if (cur.coins - prev.coins > allowedGain) { j.coinsFrom = prev.coins; j.coinsTo = cur.coins; hit = true }
      if (cur.titles - prev.titles > seasonsPassed + 1) { j.titlesFrom = prev.titles; j.titlesTo = cur.titles; hit = true }
      if (hit) { j.at = Date.now(); jumps[p.uid] = j }
    }
    seen[p.uid] = cur
  }
  writeMap(SEEN_KEY, seen)
  writeMap(JUMPS_KEY, jumps)
  return jumps
}
// texto do pulo pra mostrar na linha do jogador
function jumpReasons(j: JumpInfo | undefined): string[] {
  if (!j) return []
  const out: string[] = []
  if (j.coinsTo != null) out.push(`💰 PULO: ${nf(j.coinsFrom ?? 0)} → ${nf(j.coinsTo)} moedas`)
  if (j.titlesTo != null) out.push(`🏆 PULO: ${j.titlesFrom ?? 0} → ${j.titlesTo} títulos`)
  return out
}

type DailyRow = { day: string; plays: number; cpu: number; online: number; visits: number }
type UserRow = { name: string; sid: string; total: number; today: number; last_play: string; registered: boolean }
type LiveRow = { name: string; mode: string; screen: string; playing: boolean; ago: number; careerSeason?: number | null; careerDivision?: string | null; deckLeague?: string | null; careerModo?: string | null; registered?: boolean; careerCoins?: number | null; careerTitles?: number | null; uid?: string | null }
// elenco da carreira de um usuário CADASTRADO (lido do save na nuvem, só admin)
type SquadCard = { name: string; pos: string; lo?: number; hi?: number; paid?: number; fame?: number; fake?: boolean; reforco?: boolean }
type SquadView = { team: string; season?: number; division?: string | null; coins?: string | null; formation?: string; updated?: string; squad: SquadCard[] }
type CareerRow = { name: string; division: string; season: number; titles: number; updated: string }
type Dash = {
  online_now: number; playing_now: number; live_list: LiveRow[]
  peak: number; peak_at: string
  today: number; week: number; month: number; total: number
  today_cpu: number; today_online: number
  week_cpu: number; week_online: number
  month_cpu: number; month_online: number
  total_cpu: number; total_online: number
  players_total: number; players_today: number
  returning_players: number; returning_7d: number
  visits_today: number; visits_week: number; visits_month: number; visits_total: number
  visitors_today: number; visitors_total: number
  daily: DailyRow[]; users: UserRow[]; careers: CareerRow[]
}
const DIV_LABEL: Record<string, string> = { A: 'Série A', B: 'Série B', C: 'Série C', D: 'Série D', V: 'Várzea' }

const SCREEN_LABEL: Record<string, string> = {
  intro: 'Na home', lobby: 'Na sala (esperando)',
  setup: 'Montando', auction: 'No leilão', monte: 'No monte',
  cerimonia: 'Cerimônia', season: 'Temporada', end: 'Fim', album: 'Álbum', ranking: 'Ranking',
}
// modo do jogador ao vivo: carreira x partida rápida x online
const MODE_LABEL: Record<string, string> = { career: 'modo carreira', online: 'partida online', cpu: 'partida rápida' }
const MODE_ICON: Record<string, string> = { career: '🪜', online: '👥', cpu: '🤖' }

function useHashAdmin() {
  const [on, setOn] = useState(() => typeof window !== 'undefined' && window.location.hash === '#admin')
  useEffect(() => {
    const f = () => setOn(window.location.hash === '#admin')
    window.addEventListener('hashchange', f)
    return () => window.removeEventListener('hashchange', f)
  }, [])
  return on
}

export function AdminPanel() {
  const open = useHashAdmin()
  if (!open) return null
  return <AdminOverlay />
}

// hook: true só quando o usuário logado é o admin
export function useIsAdmin() {
  const [isAdmin, setIsAdmin] = useState(false)
  useEffect(() => {
    let alive = true
    supabase.auth.getUser().then(({ data }) => { if (alive) setIsAdmin(data?.user?.email === ADMIN_EMAIL) })
    const { data: sub } = supabase.auth.onAuthStateChange((_, s) => setIsAdmin(s?.user?.email === ADMIN_EMAIL))
    return () => { alive = false; sub.subscription.unsubscribe() }
  }, [])
  return isAdmin
}

// hook: true quando o usuário logado pode acessar o MODO MANAGER (criador + testers)
export function useCanManager() {
  const [ok, setOk] = useState(false)
  useEffect(() => {
    let alive = true
    const check = (email?: string | null) => MANAGER_TESTERS.includes((email ?? '').toLowerCase())
    supabase.auth.getUser().then(({ data }) => { if (alive) setOk(check(data?.user?.email)) })
    const { data: sub } = supabase.auth.onAuthStateChange((_, s) => setOk(check(s?.user?.email)))
    return () => { alive = false; sub.subscription.unsubscribe() }
  }, [])
  return ok
}

// mesma ideia do useCanManager, mas pra CARREIRA ONLINE (4 divisões) em teste.
export function useCanCareerOnline() {
  const [ok, setOk] = useState(false)
  useEffect(() => {
    let alive = true
    const check = (email?: string | null) => CAREER_ONLINE_TESTERS.includes((email ?? '').toLowerCase())
    supabase.auth.getUser().then(({ data }) => { if (alive) setOk(check(data?.user?.email)) })
    const { data: sub } = supabase.auth.onAuthStateChange((_, s) => setOk(check(s?.user?.email)))
    return () => { alive = false; sub.subscription.unsubscribe() }
  }, [])
  return ok
}

// botão que SÓ aparece pro criador (quando logado com o e-mail admin).
export function AdminButton() {
  const isAdmin = useIsAdmin()
  if (!isAdmin) return null
  return (
    <button onClick={() => { window.location.hash = 'admin' }} style={{
      width: '100%', boxSizing: 'border-box', background: 'transparent', color: GOLD,
      border: `2px solid ${GOLD}`, borderRadius: 99, padding: '9px 16px',
      fontWeight: 800, fontSize: 14, cursor: 'pointer', marginTop: 2, ...OSWALD,
    }}>
      📊 Painel do Criador
    </button>
  )
}


// ── 🏦 BANCO LEGENDS · Caixa do Gerente (só admin) ───────────────────────────
// Fluxo manual do Diego: Pix caiu → gera a FICHA aqui → manda no zap → acompanha
// quem resgatou. A ficha é queimada pelo RPC bl_redeem (uma vez, por conta).
// 💛 APOIADORES — ENTREGA NA HORA (08/08): o Pix caiu, o Diego digita o e-mail
// e escolhe o tier — a pessoa recebe na próxima aberta do jogo, SEM deploy.
// Escreve na tabela user_colors (que o jogo já lê com prioridade sobre a lista
// do código) através de uma função que só aceita o e-mail do Diego.
// 🗄️ ARMAZENAMENTO DESTE APARELHO (21/09, sala do Neymarzetti): o Diego abre o
// painel no PRÓPRIO celular e vê se o navegador está cheio — que é o que faz o
// login morrer a cada reload (a biblioteca de login desiste do localStorage quando
// o teste de escrita estoura a cota). Mostra o teste, o total e as maiores chaves,
// e o botão de limpar chat de sala velha (o único lixo que a gente apaga sozinho).
function StorageAdmin() {
  const [p, setP] = useState<(ProbeStorage & { apagadas?: number; cofreKB?: number }) | null>(null)
  const mede = () => { try { setP({ escrita: testaEscrita(), ...medeStorage() }) } catch { setP(null) } }
  useEffect(() => { mede() }, [])
  const limpar = () => { try { setP(guardaStorage()) } catch { /* ignora */ } }
  return (
    <div style={card()}>
      <p style={{ fontWeight: 800, fontSize: 18, marginBottom: 6 }}>🗄️ Armazenamento deste aparelho</p>
      <p style={{ opacity: 0.7, fontSize: 12.5, marginBottom: 10, lineHeight: 1.4 }}>
        Se o teste de escrita der <b>cheio</b>, o login deste navegador vive só na memória e cai a cada reload. O botão apaga só chat de sala velha — save, cofre e login ficam.
      </p>
      {p ? (
        <>
          <p style={{ fontSize: 14, marginBottom: 6 }}>
            teste de escrita: <b style={{ color: p.escrita === 'ok' ? '#7CE38B' : '#FF6B5A' }}>{p.escrita}</b> · <b>{p.usadoKB} KB</b> em <b>{p.chaves}</b> chaves{p.apagadas != null ? ` · apagadas agora: ${p.apagadas}` : ''}{p.cofreKB ? ` · cofre duplicado liberado: ${p.cofreKB} KB` : ''}
          </p>
          <div style={{ fontSize: 12, opacity: 0.85, marginBottom: 10 }}>
            {p.maiores.map(m => <div key={m.chave} style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}><span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{m.chave}</span><b>{m.kb} KB</b></div>)}
          </div>
        </>
      ) : <p style={{ opacity: 0.6, fontSize: 13 }}>Não deu pra ler o armazenamento (bloqueado?).</p>}
      <div style={{ display: 'flex', gap: 8 }}>
        <button onClick={limpar} style={btn(GOLD, INK)}>🧹 Limpar chat de salas velhas</button>
        <button onClick={mede} style={btn('#333', '#fff')}>medir de novo</button>
      </div>
    </div>
  )
}

function ApoioAdmin() {
  const [email, setEmail] = useState('')
  const [tier, setTier] = useState<'roxo' | 'prata' | 'ouro'>('prata')
  const [lista, setLista] = useState<{ email: string; tier: string; manual: boolean; updated_at: string }[]>([])
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState(false)
  const carregar = async () => {
    const { data } = await supabase.rpc('esc_admin_apoio_list')
    setLista((data ?? []) as typeof lista)
  }
  useEffect(() => { carregar() }, [])
  const liberar = async () => {
    const em = email.trim().toLowerCase()
    if (!em || !em.includes('@')) { setMsg('❌ digita o e-mail da conta do jogador'); return }
    setBusy(true); setMsg('')
    const { error } = await supabase.rpc('esc_admin_apoio_set', { p_email: em, p_tier: tier })
    setMsg(error ? `❌ ${error.message}` : `✅ ${em} liberado como ${tier.toUpperCase()} — já vale na próxima aberta do jogo`)
    if (!error) { setEmail(''); carregar() }
    setBusy(false)
  }
  const remover = async (em: string) => {
    if (!window.confirm(`Tirar o apoio de ${em}?`)) return
    await supabase.rpc('esc_admin_apoio_set', { p_email: em, p_tier: null })
    carregar()
  }
  const TIERS: ['roxo' | 'prata' | 'ouro', string][] = [['roxo', '💎 Promessa'], ['prata', '⭐ Craque'], ['ouro', '👑 Lenda']]
  return (
    <div style={{ border: '2px solid #C9A9FF', borderRadius: 16, padding: 14, marginTop: 16 }}>
      <p style={{ ...OSWALD, fontWeight: 900, fontSize: 15, color: '#C9A9FF', textTransform: 'uppercase', margin: '0 0 4px' }}>💛 Apoiadores · entrega na hora</p>
      <p style={{ fontSize: 10.5, fontWeight: 700, color: 'rgba(242,232,207,.6)', margin: '0 0 10px' }}>Pix caiu → digita o e-mail da conta → escolhe o tier → LIBERAR. Sem esperar deploy: vale assim que a pessoa abrir o jogo. (Craque e Lenda já ganham o Modo Manual junto.)</p>
      <input value={email} onChange={e => setEmail(e.target.value)} placeholder="email da conta do jogador"
        style={{ width: '100%', border: '2px solid #C9A9FF', borderRadius: 10, padding: '9px 10px', background: 'transparent', color: '#F2E8CF', fontWeight: 700, fontSize: 13, marginBottom: 8 }} />
      <div style={{ display: 'flex', gap: 6, marginBottom: 8 }}>
        {TIERS.map(([k, lb]) => (
          <button key={k} onClick={() => setTier(k)} style={{ flex: 1, border: '2.5px solid #C9A9FF', borderRadius: 10, padding: '7px 2px', ...OSWALD, fontWeight: 900, fontSize: 12, cursor: 'pointer', background: tier === k ? '#C9A9FF' : 'transparent', color: tier === k ? '#0C0C0C' : '#C9A9FF' }}>{lb}</button>
        ))}
      </div>
      <button onClick={liberar} disabled={busy} style={{ width: '100%', border: 'none', borderRadius: 12, padding: 10, ...OSWALD, fontWeight: 900, fontSize: 13, textTransform: 'uppercase', background: '#C9A9FF', color: '#0C0C0C', cursor: 'pointer' }}>{busy ? '…' : '⚡ LIBERAR AGORA'}</button>
      {msg && <p style={{ fontSize: 11.5, fontWeight: 800, color: msg.startsWith('✅') ? '#6fdb8f' : '#ff8a75', margin: '7px 0 0', textAlign: 'center' }}>{msg}</p>}
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 11, fontWeight: 700, marginTop: 10 }}>
        <thead><tr>{['Email', 'Tier', 'Quando', ''].map(h => <th key={h} style={{ padding: '4px 6px', textAlign: 'left', color: 'rgba(242,232,207,.55)', fontSize: 9.5, letterSpacing: 1, textTransform: 'uppercase' }}>{h}</th>)}</tr></thead>
        <tbody>
          {lista.map(r => (
            <tr key={r.email}>
              <td style={{ padding: '4px 6px', borderTop: '1px solid rgba(242,232,207,.15)', wordBreak: 'break-all' }}>{r.email}</td>
              <td style={{ padding: '4px 6px', borderTop: '1px solid rgba(242,232,207,.15)' }}>{r.tier === 'ouro' ? '👑' : r.tier === 'prata' ? '⭐' : '💎'} {r.tier}</td>
              <td style={{ padding: '4px 6px', borderTop: '1px solid rgba(242,232,207,.15)' }}>{new Date(r.updated_at).toLocaleDateString('pt-BR')}</td>
              <td style={{ padding: '4px 6px', borderTop: '1px solid rgba(242,232,207,.15)' }}><button onClick={() => remover(r.email)} style={{ background: 'none', border: 'none', color: '#ff8a75', fontWeight: 900, cursor: 'pointer' }}>✕</button></td>
            </tr>
          ))}
          {lista.length === 0 && <tr><td colSpan={4} style={{ padding: 8, color: 'rgba(242,232,207,.5)' }}>ninguém liberado por aqui ainda — os antigos seguem valendo pela lista do código</td></tr>}
        </tbody>
      </table>
    </div>
  )
}

// 🎁 PRESENTES DE PLANO (14/10). O jogador pede pela Loja (nada é liberado) → paga e manda comprovante → aqui você
// ENTREGA. Craque/Lenda ligam o tier na hora (nunca rebaixam quem já tem mais). Batismo/Fundador só marcam entregue: o
// clube você monta pelo roteiro de batismo, falando com o amigo. O amigo vê "FULANO TE DEU UM PRESENTE!" ao entrar.
// 🎟️ SALAS EXTRAS (14/10): Pix de R$ 4,90 caiu → e-mail da conta → +3. O gatilho da sala do dia gasta 1 quando a grátis acabou.
function SalasExtrasAdmin() {
  const [email, setEmail] = useState('')
  const [msg, setMsg] = useState('')
  const dar = async () => {
    const em = email.trim().toLowerCase()
    if (!em.includes('@')) { setMsg('❌ digita o e-mail da conta'); return }
    const { data, error } = await supabase.rpc('esc_admin_salas_extras_add', { p_email: em, p_qtd: 3 })
    setMsg(error ? `❌ ${error.message.includes('SEM_CONTA') ? 'não existe conta com esse e-mail' : error.message}` : `✅ ${em} agora tem ${data} sala(s) extra(s)`)
    if (!error) setEmail('')
  }
  return (
    <div style={{ border: '2px solid #FFC400', borderRadius: 16, padding: 14, marginTop: 16 }}>
      <p style={{ ...OSWALD, fontWeight: 900, fontSize: 15, color: '#FFC400', textTransform: 'uppercase', margin: '0 0 4px' }}>🎟️ Salas extras · +3</p>
      <p style={{ fontSize: 10.5, fontWeight: 700, color: 'rgba(242,232,207,.6)', margin: '0 0 8px' }}>Só depois de ver o Pix de R$ 4,90. Não vencem.</p>
      <div style={{ display: 'flex', gap: 6 }}>
        <input value={email} onChange={e => setEmail(e.target.value)} placeholder="email da conta" style={{ flex: 1, border: '2px solid #FFC400', borderRadius: 10, padding: '8px 10px', background: 'transparent', color: '#F2E8CF', fontWeight: 700, fontSize: 13 }} />
        <button onClick={dar} style={{ border: 'none', borderRadius: 10, padding: '8px 12px', background: '#FFC400', fontWeight: 900, cursor: 'pointer' }}>+3</button>
      </div>
      {msg && <p style={{ fontSize: 11.5, fontWeight: 800, color: msg.startsWith('✅') ? '#6fdb8f' : '#ff8a75', margin: '7px 0 0' }}>{msg}</p>}
    </div>
  )
}

// 🧪 RESENHA DO TUITER (08/12, Diego: "doping… não falamos o nome, mas avisando que um jogador foi pego e o time foi punido perdendo
// pontuação"). Sai no 🐤 Tuiter da Comunidade como notícia do O Martelo — SEM nome, só a divisão e os pontos. Tirar os pontos do
// time continua sendo feito à parte (como no caso do laranjal): isto aqui é só a notícia.
function TuiterResenhaAdmin() {
  const [tipo, setTipo] = useState<'doping' | 'resenha'>('doping')
  const [div, setDiv] = useState(2)
  const [pts, setPts] = useState(0)
  const [texto, setTexto] = useState('')
  const [msg, setMsg] = useState('')
  const postar = async () => {
    const { error } = await supabase.rpc('esc_tuiter_resenha', { p_tipo: tipo, p_div: div, p_pontos: pts, p_texto: texto })
    setMsg(error ? `❌ ${error.message}` : '✅ saiu no Tuiter (sem nome)')
    if (!error) setTexto('')
  }
  const campo: React.CSSProperties = { border: '2px solid #FFC400', borderRadius: 10, padding: '8px 10px', background: 'transparent', color: '#F2E8CF', fontWeight: 700, fontSize: 13 }
  return (
    <div style={{ border: '2px solid #FFC400', borderRadius: 16, padding: 14, marginTop: 16 }}>
      <p style={{ ...OSWALD, fontWeight: 900, fontSize: 15, color: '#FFC400', textTransform: 'uppercase', margin: '0 0 4px' }}>🧪 Tuiter · doping e resenha (sem nome)</p>
      <p style={{ fontSize: 10.5, fontWeight: 700, color: 'rgba(242,232,207,.6)', margin: '0 0 8px' }}>O Martelo publica sem dizer quem é: só a divisão e quantos pontos o time perdeu. Não escreva o nome do clube no texto.</p>
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        <select value={tipo} onChange={e => setTipo(e.target.value as 'doping' | 'resenha')} style={campo}><option value="doping">🧪 Doping</option><option value="resenha">🤫 Resenha</option></select>
        <select value={div} onChange={e => setDiv(Number(e.target.value))} style={campo}>{['Série A', 'Série B', 'Série C', 'Série D', 'Várzea'].map((d, i) => <option key={d} value={i + 1}>{d}</option>)}</select>
        <input type="number" min={0} value={pts} onChange={e => setPts(Number(e.target.value) || 0)} style={{ ...campo, width: 80 }} placeholder="pontos" />
      </div>
      <div style={{ display: 'flex', gap: 6, marginTop: 6 }}>
        <input value={texto} maxLength={200} onChange={e => setTexto(e.target.value)} placeholder="detalhe opcional (sem nome!)" style={{ ...campo, flex: 1 }} />
        <button onClick={postar} style={{ border: 'none', borderRadius: 10, padding: '8px 12px', background: '#FFC400', fontWeight: 900, cursor: 'pointer' }}>Publicar</button>
      </div>
      {msg && <p style={{ fontSize: 11.5, fontWeight: 800, color: msg.startsWith('✅') ? '#6fdb8f' : '#ff8a75', margin: '7px 0 0' }}>{msg}</p>}
    </div>
  )
}

// 👁️ ESPECTADORES (28/10): quem pode ASSISTIR qualquer sala sem jogar e sem aparecer na lista ("fantasma"). A sua conta
// sempre pode. Tirar = some o botão 👁️ ASSISTIR da próxima vez que a pessoa abrir a lista de salas.
function EspectadoresAdmin() {
  const [lista, setLista] = useState<{ email: string; criado_em: string }[]>([])
  const [email, setEmail] = useState('')
  const [msg, setMsg] = useState('')
  const carrega = async () => {
    const { data } = await supabase.rpc('esc_admin_espectadores')
    setLista((data as { email: string; criado_em: string }[] | null) ?? [])
  }
  useEffect(() => { void carrega() }, [])
  const muda = async (em: string, ativo: boolean) => {
    const e = em.trim().toLowerCase()
    if (!e.includes('@')) { setMsg('❌ digita o e-mail da conta'); return }
    const { error } = await supabase.rpc('esc_admin_espectador_set', { p_email: e, p_ativo: ativo })
    setMsg(error ? `❌ ${error.message.includes('SEM_CONTA') ? 'não existe conta com esse e-mail' : error.message}` : ativo ? `✅ ${e} pode assistir` : `✅ ${e} não assiste mais`)
    if (!error) { setEmail(''); void carrega() }
  }
  return (
    <div style={{ border: '2px solid #a58cff', borderRadius: 16, padding: 14, marginTop: 16 }}>
      <p style={{ ...OSWALD, fontWeight: 900, fontSize: 15, color: '#c7b8ff', textTransform: 'uppercase', margin: '0 0 4px' }}>👁️ Espectadores liberados</p>
      <p style={{ fontSize: 10.5, fontWeight: 700, color: 'rgba(242,232,207,.6)', margin: '0 0 8px' }}>Vê o botão 👁️ ASSISTIR em toda sala: entra, vê tudo e LÊ o chat, mas não escreve, não joga e não aparece na lista. A sua conta sempre pode.</p>
      {lista.map(r => (
        <div key={r.email} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '5px 0', borderTop: '1px solid rgba(242,232,207,.15)', fontSize: 12.5, fontWeight: 700 }}>
          <span>{r.email}</span>
          <button onClick={() => { if (window.confirm(`Tirar ${r.email} dos espectadores?`)) void muda(r.email, false) }} style={{ background: 'none', border: 'none', color: '#ff8a75', fontWeight: 900, cursor: 'pointer' }}>tirar</button>
        </div>
      ))}
      {lista.length === 0 && <p style={{ fontSize: 11.5, color: 'rgba(242,232,207,.5)', margin: '0 0 6px' }}>ninguém além de você ainda</p>}
      <div style={{ display: 'flex', gap: 6, marginTop: 6 }}>
        <input value={email} onChange={e => setEmail(e.target.value)} placeholder="email da conta" style={{ flex: 1, border: '2px solid #a58cff', borderRadius: 10, padding: '8px 10px', background: 'transparent', color: '#F2E8CF', fontWeight: 700 }} />
        <button onClick={() => { void muda(email, true) }} style={{ border: 'none', borderRadius: 10, padding: '8px 12px', background: '#a58cff', fontWeight: 900, cursor: 'pointer' }}>+ liberar</button>
      </div>
      {msg && <p style={{ fontSize: 11.5, fontWeight: 800, color: msg.startsWith('✅') ? '#6fdb8f' : '#ff8a75', margin: '7px 0 0' }}>{msg}</p>}
    </div>
  )
}

// 💳 PIX DO MERCADO PAGO (15/10). Cada Pix gerado no jogo vira um pedido; o MP avisa, o servidor confere no MP e libera
// sozinho o automático (Craque, Lenda, salas extras, tudo do Lenda no Batismo/Fundador). Aqui: o que caiu, quem deixou
// WhatsApp, o "🖋 Batismos pra fazer" (o que a pessoa escreveu de como imagina o clube) e o Pix de teste de R$ 1.
type PedidoMp = { id: string; email: string; produto: string; valor: number; status: string; telefone: string | null; criado_em: string; pago_em: string | null; liberado_por: string | null; briefing: Record<string, string> | null }
// ⏱️ ANÚNCIOS PAGOS DE 24 H (16/10, Diego: "todo anúncio dura 24h desde que colocado no ar"): ⚡ Dia da marca (Copa dos 8
// "apresentada por…") e 📣 Anúncio do dia (letreiro). O Diego escolhe QUANDO entra no ar (padrão: agora) e ele sai sozinho 24 h
// depois. Os manuais (mensal, como a Vadico) moram em `esc_anuncios_fixos` desde 19/10 (caixa 📌 Anúncios fixos, abaixo).
type AnuncioAdm = { id: number; tipo: string; texto: string; emoji: string; inicio: string; fim: string; autor?: string | null }
const agoraLocal = () => { const d = new Date(Date.now() - new Date().getTimezoneOffset() * 60_000); return d.toISOString().slice(0, 16) }
const quando = (iso: string) => new Date(iso).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })
// 💬 18/10: tipo 'recado' = os recados pagos dos jogadores (sem formulário: só a lista pra TIRAR do ar o que ofender)
function AnuncioAdmin({ tipo }: { tipo: 'marca' | 'giro' | 'recado' }) {
  const marca = tipo === 'marca'
  const recado = tipo === 'recado'
  const [lista, setLista] = useState<AnuncioAdm[]>([])
  const [inicio, setInicio] = useState(agoraLocal)
  const [texto, setTexto] = useState('')
  const [emoji, setEmoji] = useState('⭐')
  const [msg, setMsg] = useState('')
  const [autor, setAutor] = useState('') // 💬 recado manual (19/10): o time que "assina"
  const [horas, setHoras] = useState<1 | 24>(1)
  const carregar = async () => {
    const { data } = await supabase.from('esc_anuncios').select('id, tipo, texto, emoji, inicio, fim, autor').eq('tipo', tipo).gt('fim', new Date().toISOString()).order('inicio')
    setLista((data ?? []) as AnuncioAdm[])
  }
  useEffect(() => { carregar() }, [])
  const salvar = async () => {
    const ini = new Date(inicio)
    const { error } = await supabase.rpc('esc_admin_anuncio', { p_tipo: tipo, p_inicio: isNaN(ini.getTime()) ? null : ini.toISOString(), p_texto: texto, p_emoji: emoji })
    setMsg(error ? `❌ ${error.message}` : `✅ no ar de ${quando(ini.toISOString())} até 24 h depois`)
    setTexto(''); setInicio(agoraLocal()); carregar()
  }
  // 💬 SUPER CHAT MANUAL (19/10, Diego: "as vezes eu posso dar recado do dia se passando por algum time. Faça ali manual")
  const salvarRecado = async () => {
    const ini = new Date(inicio)
    const { data, error } = await supabase.rpc('esc_admin_recado', { p_inicio: isNaN(ini.getTime()) ? null : ini.toISOString(), p_horas: horas, p_autor: autor, p_texto: texto })
    const R: Record<string, string> = { ok: `✅ no ar de ${quando(ini.toISOString())} por ${horas === 1 ? '1 hora' : '24 h'}`, time_tamanho: '❌ o nome do time precisa ter de 2 a 30 letras',
      texto_tamanho: '❌ o recado precisa ter de 2 a 60 letras', sem_permissao: '❌ só a sua conta pode mexer aqui', duracao: '❌ escolha 1 hora ou dia todo' }
    setMsg(error ? `❌ ${error.message}` : R[String(data)] ?? String(data))
    if (data === 'ok') { setTexto(''); setAutor(''); setInicio(agoraLocal()) }
    carregar()
  }
  const tirar = async (r: AnuncioAdm) => {
    if (!window.confirm(`Tirar "${r.texto}" do ar?`)) return
    const { error } = await supabase.rpc('esc_admin_anuncio_tirar', { p_id: r.id })
    setMsg(error ? `❌ ${error.message}` : '🗑️ tirado'); carregar()
  }
  const inp: React.CSSProperties = { background: '#fff', color: '#0C0C0C', border: '2px solid #000', borderRadius: 8, padding: '5px 7px', fontSize: 12, fontWeight: 700 }
  const agora = Date.now()
  return (
    <div style={{ border: `2px solid ${recado ? '#FF5FA2' : '#FFC400'}`, borderRadius: 16, padding: 14, marginTop: 16 }}>
      <p style={{ ...OSWALD, fontWeight: 900, fontSize: 15, color: recado ? '#FF5FA2' : '#FFC400', textTransform: 'uppercase', margin: '0 0 4px' }}>{recado ? '💬 Recados dos jogadores · letreiro' : marca ? '⚡ Dia da marca · Copa dos 8' : '📣 Anúncio do dia · letreiro'}</p>
      {recado ? <>
      <p style={{ fontSize: 10.5, fontWeight: 700, color: 'rgba(242,232,207,.6)', margin: '0 0 10px' }}>Recados que estão no ar (1 h ou dia todo), pagos ou seus. Ofendeu alguém? Aperte "tirar". {lista.length === 0 ? 'Nenhum no ar agora.' : ''}</p>
      <div style={{ display: 'grid', gap: 6, borderTop: '2px dashed rgba(255,95,162,.4)', paddingTop: 10 }}>
        <b style={{ ...OSWALD, color: '#F2E8CF', fontSize: 13, textTransform: 'uppercase' }}>✍️ Mandar um recado como um time</b>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          <input type="datetime-local" value={inicio} onChange={e => setInicio(e.target.value)} style={inp} />
          <input value={autor} onChange={e => setAutor(e.target.value)} maxLength={30} placeholder="Nome do time" style={{ ...inp, flex: 1, minWidth: 120 }} />
        </div>
        <input value={texto} onChange={e => setTexto(e.target.value)} maxLength={60} placeholder="O recado (até 60 letras)" style={inp} />
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
          {([1, 24] as const).map(h => <button key={h} onClick={() => setHoras(h)} style={{ ...inp, background: horas === h ? '#FF5FA2' : '#fff', color: horas === h ? '#fff' : '#0C0C0C', cursor: 'pointer' }}>{h === 1 ? '1 hora' : 'Dia todo'}</button>)}
          <span style={{ fontSize: 10.5, fontWeight: 700, color: 'rgba(242,232,207,.5)', flex: 1 }}>{texto.length}/60</span>
          <button disabled={autor.trim().length < 2 || texto.trim().length < 2} onClick={salvarRecado} style={{ ...inp, background: '#1B7A3D', color: '#fff', cursor: 'pointer', opacity: autor.trim().length < 2 || texto.trim().length < 2 ? .5 : 1 }}>Pôr no ar</button>
        </div>
      </div></> : <>
      <p style={{ fontSize: 10.5, fontWeight: 700, color: 'rgba(242,232,207,.6)', margin: '0 0 10px' }}>{marca
        ? 'A Copa dos 8 sai "apresentada por" essa marca pra TODO MUNDO por 24 h, contando de quando entra no ar.'
        : 'O texto passa no letreiro "Anúncio do dia" de TODO MUNDO por 24 h, contando de quando entra no ar, antes dos fixos. Até 120 letras.'}</p>
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        <input type="datetime-local" value={inicio} onChange={e => setInicio(e.target.value)} style={inp} />
        {marca && <input value={emoji} onChange={e => setEmoji(e.target.value)} maxLength={8} style={{ ...inp, width: 46, textAlign: 'center' }} />}
        <input value={texto} onChange={e => setTexto(e.target.value)} maxLength={marca ? 40 : 120} placeholder={marca ? 'Nome da marca' : 'Marca · Oferta do dia: …'} style={{ ...inp, flex: 1, minWidth: 160 }} />
        <button disabled={texto.trim().length < (marca ? 2 : 4)} onClick={salvar} style={{ ...inp, background: '#1B7A3D', color: '#fff', cursor: 'pointer' }}>Pôr no ar</button>
      </div></>}
      {msg && <p style={{ fontSize: 11, fontWeight: 800, color: '#F2E8CF', margin: '8px 0 0' }}>{msg}</p>}
      {lista.map(r => <div key={r.id} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 11.5, color: '#F2E8CF', borderTop: '1px solid rgba(242,232,207,.15)', padding: '6px 0', marginTop: 6 }}>
        <b style={{ flex: 'none' }}>{Date.parse(r.inicio) <= agora ? '🟢 no ar' : '⏳ ' + quando(r.inicio)}</b>
        <span style={{ flex: 1 }}>{marca ? r.emoji + ' ' : ''}{recado && r.autor ? <b>{r.autor}: </b> : null}{r.texto} <small style={{ opacity: .6 }}>· até {quando(r.fim)}</small></span>
        <button onClick={() => tirar(r)} style={{ background: 'transparent', color: '#ff9b8a', border: '1px solid #ff9b8a', borderRadius: 7, fontSize: 11, cursor: 'pointer' }}>tirar</button>
      </div>)}
    </div>
  )
}

// 📌 ANÚNCIOS FIXOS DO TELÃO (19/10, Diego: "deveria aparecer no painel as três p eu remover editar ou add nova"). São os que
// ficam no ar até ele mudar (Vadico, K9, Max Joias…), na ordem da lista, depois dos pagos de 24 h. Moram em `esc_anuncios_fixos`;
// quem lê é o `patrocinio.ts`. Só a conta do Diego grava (as funções conferem o e-mail). Quem já está com o jogo aberto vê a
// mudança em até 30 min; quem abre depois vê na hora.
type FixoAdm = { id: number; texto: string; link: string | null }
export function AnunciosFixosAdmin() {
  const [lista, setLista] = useState<FixoAdm[]>([])
  const [rasc, setRasc] = useState<Record<number, { texto: string; link: string }>>({})
  const [novo, setNovo] = useState({ texto: '', link: '' })
  const [msg, setMsg] = useState('')
  const carregar = async () => {
    const { data, error } = await supabase.from('esc_anuncios_fixos').select('id, texto, link').eq('ativo', true).order('ordem').order('id')
    if (error) { setMsg(`❌ ${error.message}`); return }
    const l = (data ?? []) as FixoAdm[]
    setLista(l); setRasc(Object.fromEntries(l.map(r => [r.id, { texto: r.texto, link: r.link ?? '' }])))
  }
  useEffect(() => { carregar() }, [])
  const RESP: Record<string, string> = { criado: '✅ anúncio novo no ar', salvo: '✅ salvo', tirado: '🗑️ tirado do ar', subiu: '⬆️ subiu na fila', ja_primeiro: 'já é o primeiro',
    texto_tamanho: '❌ o texto precisa ter de 4 a 90 letras', link_https: '❌ o link tem que começar com https://', sem_permissao: '❌ só a sua conta pode mexer aqui', nao_achou: '❌ não achei esse anúncio' }
  const roda = async (fn: string, args: Record<string, unknown>) => {
    const { data, error } = await supabase.rpc(fn, args)
    setMsg(error ? `❌ ${error.message}` : RESP[String(data)] ?? String(data))
    await carregar()
    return !error && ['criado', 'salvo', 'tirado', 'subiu'].includes(String(data))
  }
  const inp: React.CSSProperties = { background: '#fff', color: '#0C0C0C', border: '2px solid #000', borderRadius: 8, padding: '5px 7px', fontSize: 12, fontWeight: 700, minWidth: 0 }
  const bt = (bg: string, cor = '#fff'): React.CSSProperties => ({ ...inp, background: bg, color: cor, cursor: 'pointer', whiteSpace: 'nowrap' })
  return (
    <div style={{ border: '2px solid #FFC400', borderRadius: 16, padding: 14, marginTop: 16 }}>
      <p style={{ ...OSWALD, fontWeight: 900, fontSize: 15, color: '#FFC400', textTransform: 'uppercase', margin: '0 0 4px' }}>📌 Anúncios fixos · telão</p>
      <p style={{ fontSize: 10.5, fontWeight: 700, color: 'rgba(242,232,207,.6)', margin: '0 0 10px' }}>Ficam no ar até você mudar, nessa ordem, depois dos anúncios de 24 h. Até 90 letras. O link é opcional e tem que começar com https:// (site, WhatsApp, YouTube). Quem está com o jogo aberto vê a mudança em até 30 min.</p>
      {msg && <p style={{ fontSize: 11.5, fontWeight: 800, color: msg.startsWith('❌') ? '#ff8a75' : '#6fdb8f', margin: '0 0 8px' }}>{msg}</p>}
      {lista.length === 0 && <p style={{ fontSize: 11.5, fontWeight: 700, color: '#F2E8CF', margin: '0 0 8px' }}>Nenhum anúncio fixo no ar.</p>}
      {lista.map((r, i) => {
        const d = rasc[r.id] ?? { texto: r.texto, link: r.link ?? '' }
        const mudou = d.texto !== r.texto || d.link !== (r.link ?? '')
        return <div key={r.id} style={{ borderTop: '1px solid rgba(242,232,207,.15)', padding: '8px 0', display: 'grid', gap: 5 }}>
          <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
            <b style={{ color: '#FFC400', fontSize: 12, flex: 'none' }}>{i + 1}º</b>
            <textarea value={d.texto} maxLength={90} rows={2} onChange={e => setRasc({ ...rasc, [r.id]: { ...d, texto: e.target.value.replace(/\n/g, ' ') } })} style={{ ...inp, flex: 1, resize: 'none', fontFamily: 'inherit' }} />
          </div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            <input value={d.link} placeholder="link (opcional) https://…" onChange={e => setRasc({ ...rasc, [r.id]: { ...d, link: e.target.value } })} style={{ ...inp, flex: 1, minWidth: 160, fontWeight: 600 }} />
            <button disabled={!mudou} onClick={() => roda('esc_admin_fixo_salvar', { p_id: r.id, p_texto: d.texto, p_link: d.link })} style={{ ...bt(mudou ? '#1B7A3D' : '#555'), opacity: mudou ? 1 : .6 }}>Salvar</button>
            {i > 0 && <button onClick={() => roda('esc_admin_fixo_subir', { p_id: r.id })} style={bt('#fff', '#0C0C0C')} aria-label="subir">⬆️</button>}
            <button onClick={() => { if (window.confirm(`Tirar do ar?\n\n${r.texto}`)) roda('esc_admin_fixo_tirar', { p_id: r.id }) }} style={{ ...bt('transparent', '#ff9b8a'), border: '1px solid #ff9b8a' }}>tirar</button>
          </div>
          <span style={{ fontSize: 10.5, color: 'rgba(242,232,207,.5)', fontWeight: 700 }}>{d.texto.length}/90 letras{r.link ? '' : ' · sem link'}</span>
        </div>
      })}
      <div style={{ borderTop: '2px dashed rgba(255,196,0,.4)', paddingTop: 10, marginTop: 6, display: 'grid', gap: 6 }}>
        <b style={{ ...OSWALD, color: '#F2E8CF', fontSize: 13, textTransform: 'uppercase' }}>➕ Novo anúncio fixo</b>
        <textarea value={novo.texto} maxLength={90} rows={2} placeholder="🛒 Marca · Oferta: …" onChange={e => setNovo({ ...novo, texto: e.target.value.replace(/\n/g, ' ') })} style={{ ...inp, resize: 'none', fontFamily: 'inherit' }} />
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          <input value={novo.link} placeholder="link (opcional) https://…" onChange={e => setNovo({ ...novo, link: e.target.value })} style={{ ...inp, flex: 1, minWidth: 160, fontWeight: 600 }} />
          <button disabled={novo.texto.trim().length < 4} onClick={async () => { if (await roda('esc_admin_fixo_salvar', { p_id: null, p_texto: novo.texto, p_link: novo.link })) setNovo({ texto: '', link: '' }) }} style={{ ...bt('#1B7A3D'), opacity: novo.texto.trim().length < 4 ? .5 : 1 }}>Pôr no ar</button>
        </div>
        <span style={{ fontSize: 10.5, color: 'rgba(242,232,207,.5)', fontWeight: 700 }}>{novo.texto.length}/90 letras · entra no fim da fila</span>
      </div>
    </div>
  )
}

function PixMpAdmin() {
  const [lista, setLista] = useState<PedidoMp[]>([])
  const [msg, setMsg] = useState('')
  const [teste, setTeste] = useState(false)
  const carregar = async () => { const { data, error } = await supabase.rpc('esc_admin_mp_lista'); if (error) setMsg(`❌ ${error.message}`); setLista((data ?? []) as PedidoMp[]) }
  useEffect(() => { carregar() }, [])
  const liberar = async (r: PedidoMp) => {
    if (!window.confirm(`Liberar ${r.produto.toUpperCase()} pra ${r.email}?`)) return
    const { data, error } = await supabase.rpc('esc_admin_mp_liberar', { p_pedido: r.id })
    setMsg(error ? `❌ ${error.message}` : `✅ ${data}`); carregar()
  }
  const td: React.CSSProperties = { padding: '4px 6px', borderTop: '1px solid rgba(242,232,207,.15)', verticalAlign: 'top' }
  const cor: Record<string, string> = { criado: 'rgba(242,232,207,.5)', pago: '#FFC400', liberado: '#6fdb8f', divergente: '#ff8a75', cancelado: 'rgba(242,232,207,.4)' }
  // 💛 plano duplo (16/10) e presente de Batismo/Fundador também viram clube pra fazer: vão como 'presente' (ref 'd-<id>' = duplo)
  const ehBat = (r: { produto: string; valor: number | string }) => r.produto === 'batismo' || r.produto === 'fundador' || r.produto === 'mascote_clube' || r.produto === 'escudo_clube' || r.produto === 'gala_clube' || (r.produto === 'presente' && Number(r.valor) >= 79.9)
  const rotulo = (r: { produto: string; ref?: string | null }) => r.produto === 'presente' && r.ref?.startsWith('d-') ? '💛 DUPLO (você + presente)' : r.produto.toUpperCase()
  const batismos = lista.filter(r => ehBat(r) && (r.status === 'pago' || r.status === 'liberado'))
  const naoPagos = lista.filter(r => r.status === 'criado')
  return (
    <div style={{ border: '2px solid #009EE3', borderRadius: 16, padding: 14, marginTop: 16 }}>
      <p style={{ ...OSWALD, fontWeight: 900, fontSize: 15, color: '#5fc8ff', textTransform: 'uppercase', margin: '0 0 4px' }}>💳 Pix do Mercado Pago</p>
      <p style={{ fontSize: 10.5, fontWeight: 700, color: 'rgba(242,232,207,.6)', margin: '0 0 10px' }}>Só conta o que o Mercado Pago confirmou com o valor certo. Craque/Lenda/salas/Lenda-do-batismo entram sozinhos; o personalizado é com você.</p>
      {msg && <p style={{ fontSize: 11.5, fontWeight: 800, color: msg.startsWith('✅') ? '#6fdb8f' : '#ff8a75', margin: '0 0 8px' }}>{msg}</p>}
      <button onClick={() => setTeste(t => !t)} style={{ border: 'none', borderRadius: 8, padding: '6px 10px', background: '#5fc8ff', fontWeight: 900, cursor: 'pointer', marginBottom: 10 }}>{teste ? 'fechar teste' : '🧪 Fazer um Pix de teste (R$ 1)'}</button>
      {teste && <div style={{ maxWidth: 380, marginBottom: 12, color: INK }}><PixMP produto="teste" valor={1} /></div>}
      {batismos.length > 0 && <>
        <p style={{ ...OSWALD, fontWeight: 900, fontSize: 13, color: '#FFC400', margin: '8px 0 4px' }}>🖋 Batismos e artes pra fazer (mascote · escudo · gala)</p>
        {batismos.map(r => <div key={r.id} style={{ fontSize: 11, color: '#F2E8CF', borderTop: '1px solid rgba(242,232,207,.15)', padding: '6px 0' }}>
          <b>{rotulo(r)}</b> · {r.email}{r.telefone ? ` · 📲 ${r.telefone}` : ''} · {new Date(r.pago_em ?? r.criado_em).toLocaleString('pt-BR')}<br />
          {r.briefing ? Object.entries(r.briefing).filter(([, v]) => v).map(([k, v]) => <span key={k} style={{ display: 'block' }}>• <b>{k}</b>: {v}</span>) : <i>ainda não escreveu como imagina o clube</i>}
        </div>)}
      </>}
      {naoPagos.length > 0 && <p style={{ fontSize: 10.5, fontWeight: 700, color: 'rgba(242,232,207,.6)', margin: '10px 0 4px' }}>⏳ {naoPagos.length} Pix gerado(s) e ainda não pago(s) nas últimas 24h{naoPagos.some(r => r.telefone) ? ' · quem deixou WhatsApp aparece na lista: dá pra chamar e recuperar a venda' : ''}</p>}
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 11, color: '#F2E8CF', marginTop: 6 }}>
        <tbody>
          {lista.map(r => <tr key={r.id}>
            <td style={td}>{new Date(r.criado_em).toLocaleString('pt-BR')}<br /><span style={{ opacity: .5 }}>{r.id.slice(0, 8).toUpperCase()}</span></td>
            <td style={td}><b>{rotulo(r)}</b> · R$ {Number(r.valor).toFixed(2).replace('.', ',')}<br />{r.email}{r.telefone ? <><br />📲 {r.telefone}</> : null}</td>
            <td style={{ ...td, color: cor[r.status] ?? '#F2E8CF', fontWeight: 900 }}>{r.status}{r.liberado_por ? <><br /><span style={{ fontWeight: 700, opacity: .7 }}>({r.liberado_por})</span></> : null}
              {r.status === 'pago' && <><br /><button onClick={() => liberar(r)} style={{ border: 'none', borderRadius: 8, padding: '4px 8px', background: '#6fdb8f', fontWeight: 900, cursor: 'pointer', marginTop: 4 }}>LIBERAR</button></>}</td>
          </tr>)}
          {lista.length === 0 && <tr><td style={td}>nenhum Pix ainda</td></tr>}
        </tbody>
      </table>
    </div>
  )
}

// 🎨 TEMAS DA SALA (18/10). Diego: *"o fundador eu pergunto qual ele quer, do time ou mascote"* — aqui ele DÁ o tema incluso do
// Fundador e LIBERA o tema do clube depois que a arte fica pronta (a compra nasce "em produção"). Só a conta dele (`esc_admin_tema`).
type TemaLinha = { email: string; tipo: string; alvo: string; status: string; origem: string; criado_em: string }
function TemasAdmin() {
  const [lista, setLista] = useState<TemaLinha[]>([])
  const [em, setEm] = useState(''); const [tipo, setTipo] = useState<'coracao' | 'clube'>('coracao'); const [alvo, setAlvo] = useState('')
  const [msg, setMsg] = useState('')
  const carregar = () => { supabase.rpc('esc_admin_temas').then(({ data }) => setLista((data ?? []) as TemaLinha[]), () => {}) }
  useEffect(carregar, [])
  const dar = async (e: string, t: string, a: string, st: string) => {
    const { data, error } = await supabase.rpc('esc_admin_tema', { p_email: e.trim(), p_tipo: t, p_alvo: a.trim(), p_status: st })
    setMsg(error ? `❌ ${error.message}` : data === 'ok' ? '✅ feito' : `❌ ${data}`); carregar()
  }
  const td: React.CSSProperties = { padding: '4px 6px', borderTop: '1px solid rgba(242,232,207,.15)', verticalAlign: 'top' }
  const inp: React.CSSProperties = { border: '2px solid #FFC400', borderRadius: 8, padding: '5px 7px', fontSize: 12, fontWeight: 700, background: '#111', color: '#F2E8CF' }
  return (
    <div style={{ border: '2px solid #FFC400', borderRadius: 16, padding: 14, marginTop: 16 }}>
      <p style={{ ...OSWALD, fontWeight: 900, fontSize: 15, color: '#FFC400', textTransform: 'uppercase', margin: '0 0 4px' }}>🎨 Temas da sala</p>
      <p style={{ fontSize: 10.5, fontWeight: 700, color: 'rgba(242,232,207,.6)', margin: '0 0 8px' }}>Dar o tema incluso do Fundador ou liberar o tema do clube quando a arte ficar pronta. Coração: o "alvo" é o nome do arquivo do escudo (ex.: flamengo, santa-cruz, sao-paulo). Clube: o nome do clube batizado (ex.: K9 FC).</p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
        <input value={em} onChange={e => setEm(e.target.value)} placeholder="e-mail" style={{ ...inp, flex: '2 1 160px' }} />
        <select value={tipo} onChange={e => setTipo(e.target.value as 'coracao' | 'clube')} style={inp}><option value="coracao">❤️ coração</option><option value="clube">🛡️ clube</option></select>
        <input value={alvo} onChange={e => setAlvo(e.target.value)} placeholder={tipo === 'coracao' ? 'flamengo' : 'K9 FC'} style={{ ...inp, flex: '1 1 110px' }} />
        <button onClick={() => void dar(em, tipo, alvo, 'ativo')} disabled={!em.trim() || !alvo.trim()} style={{ border: 'none', borderRadius: 8, padding: '6px 10px', background: '#6fdb8f', fontWeight: 900, cursor: 'pointer' }}>DAR / LIBERAR</button>
      </div>
      {msg && <p style={{ fontSize: 11.5, fontWeight: 800, color: msg.startsWith('✅') ? '#6fdb8f' : '#ff8a75', margin: '6px 0 0' }}>{msg}</p>}
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 11, color: '#F2E8CF', marginTop: 8 }}>
        <tbody>
          {lista.map(r => <tr key={r.email + r.tipo + r.alvo} style={{ opacity: r.status === 'producao' ? 1 : .7 }}>
            <td style={td}>{r.email}</td><td style={td}>{r.tipo === 'clube' ? '🛡️' : '❤️'} {r.alvo}</td><td style={td}>{r.origem}</td>
            <td style={td}>{r.status === 'producao'
              ? <button onClick={() => void dar(r.email, r.tipo, r.alvo, 'ativo')} style={{ border: 'none', borderRadius: 8, padding: '3px 7px', background: '#FFC400', fontWeight: 900, cursor: 'pointer' }}>⏳ em produção → LIBERAR</button>
              : '✅ ativo'}</td>
          </tr>)}
          {lista.length === 0 && <tr><td style={td}>nenhum tema vendido ainda</td></tr>}
        </tbody>
      </table>
    </div>
  )
}

// 📢 CLIQUES NOS ANÚNCIOS (17/10). Diego: *"alguma info de que a pessoa apertou no link dos patrocinadores"* — a placa
// "📢 Anúncio do dia" (onde era o giro da rodada). Cada toque já caía em `apoio_intents`; o banco soma por anúncio
// (`esc_admin_cliques_anuncios`, só a conta dele) pra não baixar milhares de linhas aqui.
type CliqueAnuncio = { anuncio: string; hoje: number; sete_dias: number; total: number; pessoas: number; ultimo: string }
function CliquesAnunciosAdmin() {
  const [lista, setLista] = useState<CliqueAnuncio[] | null>(null)
  const carregar = () => { supabase.rpc('esc_admin_cliques_anuncios').then(({ data }) => setLista((data ?? []) as CliqueAnuncio[]), () => setLista([])) }
  useEffect(carregar, [])
  const td: React.CSSProperties = { padding: '6px 6px', borderTop: '1px solid rgba(242,232,207,.15)', textAlign: 'right' }
  const th: React.CSSProperties = { ...td, borderTop: 'none', fontSize: 10, color: 'rgba(242,232,207,.6)', textTransform: 'uppercase', fontWeight: 900 }
  const soma = (k: 'hoje' | 'sete_dias' | 'total') => (lista ?? []).reduce((a, r) => a + Number(r[k]), 0)
  return (
    <div style={{ border: '2px solid #FFC400', borderRadius: 16, padding: 14, marginTop: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
        <p style={{ ...OSWALD, fontWeight: 900, fontSize: 15, color: '#FFC400', textTransform: 'uppercase', margin: 0 }}>📢 Cliques nos anúncios</p>
        <button onClick={carregar} style={{ border: 'none', borderRadius: 8, padding: '4px 8px', background: '#FFC400', fontWeight: 900, cursor: 'pointer', fontSize: 11 }}>↻ atualizar</button>
      </div>
      <p style={{ fontSize: 10.5, fontWeight: 700, color: 'rgba(242,232,207,.6)', margin: '4px 0 10px' }}>Quantas vezes tocaram em cada anúncio da placa "📢 Anúncio do dia" (e abriram o link). "Pessoas" = contas diferentes; quem tocou sem estar logado conta como uma só.</p>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12, color: '#F2E8CF' }}>
        <thead><tr><th style={{ ...th, textAlign: 'left' }}>anúncio</th><th style={th}>hoje</th><th style={th}>7 dias</th><th style={th}>total</th><th style={th}>pessoas</th><th style={th}>último</th></tr></thead>
        <tbody>
          {(lista ?? []).map(r => <tr key={r.anuncio}>
            <td style={{ ...td, textAlign: 'left', fontWeight: 800 }}>{r.anuncio}</td>
            <td style={{ ...td, fontWeight: 900, color: '#FFC400' }}>{r.hoje}</td>
            <td style={td}>{r.sete_dias}</td>
            <td style={td}>{r.total}</td>
            <td style={td}>{r.pessoas}</td>
            <td style={{ ...td, whiteSpace: 'nowrap', opacity: .6, fontSize: 10.5 }}>{new Date(r.ultimo).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })}</td>
          </tr>)}
          {lista && lista.length > 1 && <tr><td style={{ ...td, textAlign: 'left', fontWeight: 900 }}>TOTAL</td><td style={{ ...td, fontWeight: 900, color: '#FFC400' }}>{soma('hoje')}</td><td style={{ ...td, fontWeight: 900 }}>{soma('sete_dias')}</td><td style={{ ...td, fontWeight: 900 }}>{soma('total')}</td><td style={td} /><td style={td} /></tr>}
          {lista && lista.length === 0 && <tr><td style={{ ...td, textAlign: 'left' }} colSpan={6}>ninguém tocou ainda</td></tr>}
          {!lista && <tr><td style={{ ...td, textAlign: 'left' }} colSpan={6}>carregando…</td></tr>}
        </tbody>
      </table>
    </div>
  )
}

// 📊 FUNIL DOS PLANOS (26/10). Diego: *"quero saber se tem algum lugar que posso ver quantos estão apertando no 9,90, 14,90 e
// todos os planos… e quando alguém tenta criar sala online e não consegue"*. Números (hoje e 7 dias) somados no banco
// (`esc_admin_funil_mensal`) a partir dos toques de `apoio_intents` + quem já assina o mensal pela Vendria.
type LinhaFunil = { nome: string; hoje: number; pessoas_hoje: number; sete: number; pessoas_sete: number }
type Assinante = { email: string; plano: string; ate: string; cancelada: boolean; conta_ok: boolean }
function FunilPlanosAdmin() {
  const [d, setD] = useState<{ linhas: LinhaFunil[]; assinantes: Assinante[] } | null>(null)
  const carregar = () => { supabase.rpc('esc_admin_funil_mensal').then(({ data }) => { if (data) setD(data as { linhas: LinhaFunil[]; assinantes: Assinante[] }) }, () => {}) }
  useEffect(() => { carregar() }, [])
  const td: React.CSSProperties = { padding: '5px 6px', borderTop: '1px solid rgba(242,232,207,.15)', textAlign: 'center' }
  const th: React.CSSProperties = { padding: '4px 6px', color: 'rgba(242,232,207,.55)', fontSize: 9.5, letterSpacing: 1, textTransform: 'uppercase' }
  return (
    <div style={{ border: '2px solid #FFC400', borderRadius: 16, padding: 14, marginTop: 16 }}>
      <p style={{ ...OSWALD, fontWeight: 900, fontSize: 15, color: '#FFC400', textTransform: 'uppercase', margin: '0 0 4px' }}>📊 Quem apertou nos planos</p>
      <p style={{ fontSize: 10.5, fontWeight: 700, color: 'rgba(242,232,207,.6)', margin: '0 0 10px' }}>Toques (e quantas pessoas diferentes) hoje e nos últimos 7 dias. <button onClick={carregar} style={{ background: 'none', border: 'none', color: '#FFC400', fontWeight: 900, cursor: 'pointer' }}>↻ atualizar</button></p>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 11.5, color: '#F2E8CF', fontWeight: 700 }}>
        <thead><tr><th style={{ ...th, textAlign: 'left' }}>O quê</th><th style={th}>Hoje</th><th style={th}>7 dias</th></tr></thead>
        <tbody>
          {d?.linhas.map(l => <tr key={l.nome}>
            <td style={{ ...td, textAlign: 'left' }}>{l.nome}</td>
            <td style={{ ...td, color: '#FFC400', fontWeight: 900 }}>{l.hoje} <span style={{ opacity: .55, fontWeight: 700 }}>· {l.pessoas_hoje} pess.</span></td>
            <td style={td}>{l.sete} <span style={{ opacity: .55 }}>· {l.pessoas_sete} pess.</span></td>
          </tr>)}
          {!d && <tr><td style={{ ...td, textAlign: 'left' }} colSpan={3}>carregando…</td></tr>}
        </tbody>
      </table>
      <p style={{ ...OSWALD, fontWeight: 900, fontSize: 13, color: '#6fdb8f', textTransform: 'uppercase', margin: '12px 0 4px' }}>✅ Assinantes do mensal: {d?.assinantes.length ?? '…'}</p>
      {d?.assinantes.map(a => <p key={a.email} style={{ fontSize: 11, fontWeight: 700, color: '#F2E8CF', margin: '2px 0' }}>
        {a.plano === 'craque_completo' ? '⭐ Completo' : '⭐ Salas'} · {a.email} · até {new Date(a.ate).toLocaleDateString('pt-BR')}{a.cancelada ? ' (cancelou)' : ''}{a.conta_ok ? '' : ' ⚠️ sem conta no jogo'}
      </p>)}
    </div>
  )
}

// 🛒 QUEM QUASE COMPROU (16/10). Diego perguntou se os toques da Loja já caíam no painel. Caíam (`apoio_intents`), mas
// afogados na lista dos 40 últimos toques. Depois corrigiu o pedido: *"abriu Pix também — é importante saber quem apertou
// mas não seguiu"*. Então aqui é POR PESSOA: a trilha dos toques dela nos últimos 7 dias (abriu a loja → viu o plano →
// gerou o Pix → copiou → caiu) e ATÉ ONDE ela chegou. Quem só abriu e parou aparece em cinza — é o lead pra chamar.
type Toque = { id: number; created_at: string; email: string | null; nick: string | null; choice: string }
const PASSO = (c: string): [number, string] =>
  /caiu|liberado|entregue/.test(c) ? [4, '#6fdb8f'] : /copiou|comprovante|pediu presente|briefing/.test(c) ? [3, '#FFC400'] : /gerou|escolheu|deixou o WhatsApp|ver plano|mensal/.test(c) ? [2, '#5fc8ff'] : [1, 'rgba(242,232,207,.5)']
function QuaseComprouAdmin() {
  const [lista, setLista] = useState<Toque[]>([])
  useEffect(() => {
    supabase.from('apoio_intents').select('*').gte('created_at', new Date(Date.now() - 7 * 86400e3).toISOString()).order('id', { ascending: false }).limit(1500)
      .then(({ data }) => { if (data) setLista(data as Toque[]) }, () => {})
  }, [])
  // junta por pessoa (e-mail; sem e-mail vale o apelido; sem nada = anônimo) — do toque mais novo pro mais velho
  const pessoas = new Map<string, { quem: string; ultimo: string; trilha: string[]; topo: number; cor: string }>()
  for (const r of lista) {
    const k = (r.email ?? r.nick ?? 'anônimo').toLowerCase()
    const c = r.choice.replace(/\s*\(trava\)$/, '')
    const [n, cor] = PASSO(c)
    let p = pessoas.get(k)
    if (!p) { p = { quem: r.email ?? r.nick ?? 'anônimo', ultimo: r.created_at, trilha: [], topo: 0, cor: 'rgba(242,232,207,.5)' }; pessoas.set(k, p) }
    if (!p.trilha.includes(c) && p.trilha.length < 8) p.trilha.push(c)
    if (n > p.topo) { p.topo = n; p.cor = cor }
  }
  const linhas = [...pessoas.values()].sort((a, b) => b.topo - a.topo || b.ultimo.localeCompare(a.ultimo)).slice(0, 120)
  const td: React.CSSProperties = { padding: '5px 6px', borderTop: '1px solid rgba(242,232,207,.15)', verticalAlign: 'top' }
  return (
    <div style={{ border: '2px solid #FFC400', borderRadius: 16, padding: 14, marginTop: 16 }}>
      <p style={{ ...OSWALD, fontWeight: 900, fontSize: 15, color: '#FFC400', textTransform: 'uppercase', margin: '0 0 4px' }}>🛒 Quem quase comprou · últimos 7 dias</p>
      <p style={{ fontSize: 10.5, fontWeight: 700, color: 'rgba(242,232,207,.6)', margin: '0 0 10px' }}>Uma linha por pessoa, com o caminho que ela fez (do 1º toque ao último) e a cor de até onde chegou: <span style={{ color: '#6fdb8f' }}>■ pagou</span> · <span style={{ color: '#FFC400' }}>■ copiou o Pix / mandou comprovante</span> · <span style={{ color: '#5fc8ff' }}>■ gerou Pix / viu o plano</span> · <span style={{ color: 'rgba(242,232,207,.5)' }}>■ só abriu e parou</span>. Os cinzas e azuis são quem apertou e não seguiu.</p>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 11, color: '#F2E8CF' }}>
        <tbody>
          {linhas.map(p => <tr key={p.quem}>
            <td style={{ ...td, whiteSpace: 'nowrap', opacity: .6 }}>{new Date(p.ultimo).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })}</td>
            <td style={{ ...td, fontWeight: 800, color: p.cor, maxWidth: 160, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.quem}</td>
            <td style={td}>{[...p.trilha].reverse().join(' → ')}</td>
          </tr>)}
          {linhas.length === 0 && <tr><td style={td}>ninguém ainda</td></tr>}
        </tbody>
      </table>
    </div>
  )
}

// 💙 PLANO CORAÇÃO (05/11): a fila dos pedidos. A foto é vista por link assinado de 5 min (bucket PRIVADO) e, ao APROVAR ou
// RECUSAR, a Edge Function `coracao-decidir` grava a decisão e APAGA a foto na hora. Fica só: conta · quem · tipo · decisão · data.
// Embaixo, o mural da doação pro Luca (só nome; dá pra esconder um nome). Valor de doação NUNCA aparece aqui — só no Pix do MP.
type PedidoCoracao = { id: number; email: string; clube: string | null; quem: string; prova: string; foto_path: string | null; status: string; criado_em: string; decidido_em: string | null; foto_apagada_em: string | null }
type LinhaMuralAdmin = { email: string; nome: string; escondido: boolean; criado_em: string }
export function CoracaoAdmin({ previa }: { previa?: { lista: PedidoCoracao[]; fotos?: Record<number, string>; mural?: LinhaMuralAdmin[] } } = {}) {
  const [lista, setLista] = useState<PedidoCoracao[]>(previa?.lista ?? [])
  const [fotos, setFotos] = useState<Record<number, string>>(previa?.fotos ?? {})
  const [grande, setGrande] = useState<string | null>(null)
  const [msg, setMsg] = useState('')
  const [ocupado, setOcupado] = useState<number | null>(null)
  const [mural, setMural] = useState<LinhaMuralAdmin[]>(previa?.mural ?? [])
  const carregar = useCallback(async () => {
    if (previa) return
    const { data } = await supabase.rpc('esc_admin_coracao_lista')
    const l = (data ?? []) as PedidoCoracao[]
    setLista(l)
    const f: Record<number, string> = {}
    for (const r of l.filter(r => r.status === 'pedido' && r.foto_path)) {
      const { data: u } = await supabase.storage.from('coracao-provas').createSignedUrl(r.foto_path!, 300)
      if (u?.signedUrl) f[r.id] = u.signedUrl
    }
    setFotos(f)
    const { data: m } = await supabase.rpc('esc_admin_luca_mural')
    setMural((m ?? []) as LinhaMuralAdmin[])
  }, [previa])
  useEffect(() => { void carregar() }, [carregar])
  const decidir = async (r: PedidoCoracao, acao: 'aprovar' | 'recusar' | 'apagar') => {
    if (acao !== 'apagar' && !window.confirm(`${acao === 'aprovar' ? 'APROVAR' : 'RECUSAR'} o pedido nº${r.id} (${r.email})? A foto é apagada na hora.`)) return
    setOcupado(r.id); setMsg('')
    const { data, error } = await supabase.functions.invoke('coracao-decidir', { body: { id: r.id, acao } })
    setOcupado(null)
    const d = data as { ok?: boolean; foto_apagada?: boolean } | null
    setMsg(error || !d?.ok ? `❌ nº${r.id}: não deu (${error?.message ?? 'erro'})` : d.foto_apagada ? `✅ nº${r.id} ${acao === 'apagar' ? '' : acao === 'aprovar' ? 'aprovado' : 'recusado'} · 🗑️ foto apagada` : `⚠️ nº${r.id} decidido, mas a foto NÃO foi apagada — aperte "apagar foto" de novo`)
    void carregar()
  }
  const esconder = async (email: string, esc: boolean) => { await supabase.rpc('esc_admin_luca_mural_esconder', { p_email: email, p_esconder: esc }); void carregar() }
  const esperando = lista.filter(r => r.status === 'pedido'), decididos = lista.filter(r => r.status !== 'pedido')
  const aprovados = decididos.filter(r => r.status === 'aprovado').length
  const dataBr = (iso: string | null) => iso ? new Date(iso).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }) : ''
  const ha = (iso: string) => { const h = Math.max(0, Math.round((Date.now() - Date.parse(iso)) / 36e5)); return h < 24 ? `há ${h} h` : `há ${Math.round(h / 24)} d` }
  const chip: React.CSSProperties = { display: 'inline-block', border: '2px solid #F2E8CF', borderRadius: 999, padding: '0 8px', fontWeight: 800, fontSize: 11, marginTop: 4 }
  const btn = (bg: string): React.CSSProperties => ({ ...OSWALD, fontWeight: 900, fontSize: 15, textTransform: 'uppercase', border: '3px solid #000', borderRadius: 10, padding: '8px 6px', background: bg, color: '#fff', boxShadow: '3px 3px 0 #000', cursor: 'pointer' })
  return (
    <div style={{ border: '2px solid #8DB8FF', borderRadius: 16, padding: 14, marginTop: 16 }}>
      <p style={{ ...OSWALD, fontWeight: 900, fontSize: 15, color: '#8DB8FF', textTransform: 'uppercase', margin: '0 0 6px' }}>💙 Pedidos do Plano Coração</p>
      <div style={{ display: 'flex', gap: 8, marginBottom: 8, flexWrap: 'wrap' }}>
        <span style={{ ...chip, background: '#FFC400', color: '#000', borderColor: '#000', fontSize: 12.5 }}>⏳ {esperando.length} esperando</span>
        <span style={{ ...chip, color: '#F2E8CF', fontSize: 12.5 }}>✅ {aprovados} {aprovados === 1 ? 'aprovado' : 'aprovados'}</span>
      </div>
      <p style={{ fontSize: 11, fontWeight: 800, color: '#ffb3a3', margin: '0 0 10px' }}>🗑️ Ao apertar Aprovar ou Recusar, a <u>foto é APAGADA na hora</u>. Fica só: conta · aprovado/recusado · data.</p>
      {msg && <p style={{ fontSize: 11.5, fontWeight: 800, color: msg.startsWith('✅') ? '#6fdb8f' : '#ff8a75', margin: '0 0 8px' }}>{msg}</p>}
      {esperando.map(r => <div key={r.id} style={{ display: 'grid', gridTemplateColumns: '110px 1fr', gap: 10, background: 'rgba(242,232,207,.06)', border: '2px solid rgba(242,232,207,.25)', borderRadius: 12, padding: 10, marginBottom: 10 }}>
        <button onClick={() => fotos[r.id] && setGrande(fotos[r.id])} style={{ position: 'relative', height: 80, borderRadius: 8, border: '2px solid #F2E8CF', background: fotos[r.id] ? `center/cover url(${fotos[r.id]})` : 'repeating-linear-gradient(45deg,#3a3528,#3a3528 6px,#2c281f 6px,#2c281f 12px)', cursor: 'zoom-in', padding: 0 }}>
          <span style={{ position: 'absolute', left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,.75)', color: '#fff', fontSize: 10, fontWeight: 800, padding: '2px 0' }}>{fotos[r.id] ? '🔍 tocar = ampliar' : 'sem foto'}</span>
        </button>
        <div style={{ minWidth: 0, color: '#F2E8CF', fontSize: 12 }}>
          <b style={{ ...OSWALD, fontSize: 16 }}>PEDIDO #{r.id}</b><br />
          <span style={{ wordBreak: 'break-all' }}>{r.email}</span>{r.clube ? ` · ${r.clube}` : ''}<br />
          <span style={chip}>{r.quem === 'pcd' ? '♿ PcD' : '👨‍👧 pai/mãe/responsável'}</span><br />
          <span style={{ opacity: .7 }}>{r.prova === 'laudo' ? '📄 laudo' : '🪪 carteirinha'} · {ha(r.criado_em)}</span>
        </div>
        <button disabled={ocupado === r.id} onClick={() => decidir(r, 'aprovar')} style={btn('#1B7A3D')}>✅ Aprovar</button>
        <button disabled={ocupado === r.id} onClick={() => decidir(r, 'recusar')} style={btn('#C2452F')}>❌ Recusar</button>
      </div>)}
      {esperando.length === 0 && <p style={{ fontSize: 11.5, color: 'rgba(242,232,207,.6)', margin: '0 0 8px' }}>nenhum pedido esperando</p>}
      {decididos.length > 0 && <div style={{ marginTop: 6 }}>
        <p style={{ ...OSWALD, fontWeight: 900, fontSize: 12, color: 'rgba(242,232,207,.6)', textTransform: 'uppercase', margin: '0 0 4px' }}>Já decididos</p>
        {decididos.slice(0, 40).map(r => <div key={r.id} style={{ display: 'flex', gap: 6, fontSize: 11.5, color: '#F2E8CF', padding: '3px 0', borderTop: '1px solid rgba(242,232,207,.12)' }}>
          <span>{r.status === 'aprovado' ? '✅' : '❌'}</span>
          <span style={{ flex: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{r.email}</span>
          <span style={{ opacity: .7 }}>{dataBr(r.decidido_em)} · </span>
          {r.foto_path ? <button onClick={() => decidir(r, 'apagar')} style={{ background: 'none', border: 'none', color: '#ff8a75', fontWeight: 900, cursor: 'pointer', padding: 0 }}>⚠️ apagar foto</button> : <span style={{ opacity: .7 }}>🗑️ foto apagada</span>}
        </div>)}
      </div>}
      <p style={{ ...OSWALD, fontWeight: 900, fontSize: 13, color: '#8DB8FF', textTransform: 'uppercase', margin: '14px 0 4px' }}>🧱 Mural do Luca (só nome, nunca valor)</p>
      {mural.length === 0 ? <p style={{ fontSize: 11.5, color: 'rgba(242,232,207,.6)', margin: 0 }}>ninguém no mural ainda (o mural fica escondido no jogo até ter 1 nome)</p>
        : mural.map(m => <div key={m.email} style={{ display: 'flex', gap: 6, fontSize: 11.5, color: '#F2E8CF', padding: '3px 0', borderTop: '1px solid rgba(242,232,207,.12)', opacity: m.escondido ? .45 : 1 }}>
          <b style={{ flex: 1 }}>{m.nome}</b><span style={{ opacity: .6 }}>{dataBr(m.criado_em)}</span>
          <button onClick={() => esconder(m.email, !m.escondido)} style={{ background: 'none', border: 'none', color: m.escondido ? '#6fdb8f' : '#ff8a75', fontWeight: 900, cursor: 'pointer', padding: 0 }}>{m.escondido ? 'mostrar' : 'esconder'}</button>
        </div>)}
      {grande && <div onClick={() => setGrande(null)} style={{ position: 'fixed', inset: 0, zIndex: 100000, background: 'rgba(0,0,0,.9)', display: 'grid', placeItems: 'center', padding: 16, cursor: 'zoom-out' }}><img src={grande} alt="documento" style={{ maxWidth: '100%', maxHeight: '100%', borderRadius: 8 }} /></div>}
    </div>
  )
}

type Presente = { id: number; de_email: string; para_email: string; plano: string; recado: string | null; status: string; criado_em: string }
function PresentesAdmin() {
  const [lista, setLista] = useState<Presente[]>([])
  const [msg, setMsg] = useState('')
  const carregar = async () => { const { data } = await supabase.rpc('esc_admin_presentes'); setLista((data ?? []) as Presente[]) }
  useEffect(() => { carregar() }, [])
  const entregar = async (r: Presente) => {
    if (!window.confirm(`Pagamento do presente nº${r.id} conferido? Entregar ${r.plano.toUpperCase()} pra ${r.para_email}?`)) return
    const { data, error } = await supabase.rpc('esc_admin_presente_entregar', { p_id: r.id })
    setMsg(error ? `❌ ${error.message}` : `✅ nº${r.id} entregue — ${data}`); carregar()
  }
  const recusar = async (r: Presente) => { if (!window.confirm(`Recusar o presente nº${r.id}?`)) return; await supabase.rpc('esc_admin_presente_recusar', { p_id: r.id }); carregar() }
  const td: React.CSSProperties = { padding: '4px 6px', borderTop: '1px solid rgba(242,232,207,.15)', verticalAlign: 'top' }
  return (
    <div style={{ border: '2px solid #FFC400', borderRadius: 16, padding: 14, marginTop: 16 }}>
      <p style={{ ...OSWALD, fontWeight: 900, fontSize: 15, color: '#FFC400', textTransform: 'uppercase', margin: '0 0 4px' }}>🎁 Presentes de plano</p>
      <p style={{ fontSize: 10.5, fontWeight: 700, color: 'rgba(242,232,207,.6)', margin: '0 0 10px' }}>Só entregue depois de ver o Pix com o nº do presente. Craque/Lenda ligam sozinhos; Batismo/Fundador: monte o clube pelo roteiro.</p>
      {msg && <p style={{ fontSize: 11.5, fontWeight: 800, color: msg.startsWith('✅') ? '#6fdb8f' : '#ff8a75', margin: '0 0 8px' }}>{msg}</p>}
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 11, color: '#F2E8CF' }}>
        <tbody>
          {lista.map(r => <tr key={r.id} style={{ opacity: r.status === 'pedido' ? 1 : .5 }}>
            <td style={td}><b>nº{r.id}</b><br />{new Date(r.criado_em).toLocaleDateString('pt-BR')}</td>
            <td style={td}><b>{r.plano.toUpperCase()}</b><br />de {r.de_email}<br />pra <b>{r.para_email}</b>{r.recado ? <><br /><i>"{r.recado}"</i></> : null}</td>
            <td style={td}>{r.status === 'pedido'
              ? <><button onClick={() => entregar(r)} style={{ border: 'none', borderRadius: 8, padding: '4px 8px', background: '#6fdb8f', fontWeight: 900, cursor: 'pointer' }}>ENTREGAR</button><br /><button onClick={() => recusar(r)} style={{ background: 'none', border: 'none', color: '#ff8a75', fontWeight: 800, cursor: 'pointer', marginTop: 4 }}>recusar</button></>
              : r.status}</td>
          </tr>)}
          {lista.length === 0 && <tr><td style={td}>nenhum presente pedido ainda</td></tr>}
        </tbody>
      </table>
    </div>
  )
}

// ⭐ CRAQUE MENSAL · pedidos e pagamentos (planos v2, 08/10). A pessoa deixa o WhatsApp na tela do
// Craque → aparece aqui → você manda o link pelo WhatsApp → pagou, cola o ID do pagamento e confirma.
// O MESMO ID duas vezes não soma nada (proteção contra confirmar repetido). O mês novo começa no fim
// do mês que ainda vale. Cancelar NÃO corta: vale até o fim do que foi pago. Nada é apagado.
// Batismo novo (Lenda/Plus): registra aqui também, com o ID do Pix — o resto do roteiro segue igual.
type PedidoCraque = { id: number; email: string; whatsapp: string; status: string; criado_em: string; craque_ate: string | null; craque_cancelada: boolean }
function CraqueMensalAdmin() {
  const [lista, setLista] = useState<PedidoCraque[]>([])
  const [email, setEmail] = useState('')
  const [pid, setPid] = useState('')
  const [bEmail, setBEmail] = useState(''); const [bPid, setBPid] = useState(''); const [bPlano, setBPlano] = useState<'lenda' | 'plus'>('lenda')
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState(false)
  const carregar = async () => { const { data } = await supabase.rpc('esc_admin_pedidos_craque'); setLista((data ?? []) as PedidoCraque[]) }
  useEffect(() => { carregar() }, [])
  const dia = (v: string | null) => v ? new Date(v).toLocaleDateString('pt-BR') : '—'
  const zapLink = (n: string) => `https://wa.me/${n.length <= 11 ? '55' + n : n}?text=${encodeURIComponent('Fala! Aqui é o Diego do Leilão Legends 💛 Segue o link pra assinar o ⭐ Craque completo (R$ 9,90/mês): ')}`
  const status = async (id: number, st: string) => { await supabase.rpc('esc_admin_pedido_status', { p_id: id, p_status: st }); carregar() }
  const confirmar = async () => {
    const em = email.trim().toLowerCase()
    if (!em.includes('@') || pid.trim().length < 3) { setMsg('❌ falta o e-mail da conta ou o ID do pagamento'); return }
    setBusy(true); setMsg('')
    const { data, error } = await supabase.rpc('esc_admin_craque_pagamento', { p_email: em, p_pagamento_id: pid.trim(), p_valor: PRECOS.craqueMensal })
    const r = data as { repetido?: boolean; valido_ate?: string } | null
    setMsg(error ? `❌ ${error.message}` : r?.repetido ? `⚠️ esse pagamento JÁ tinha sido confirmado — nada mudou (vale até ${dia(r.valido_ate ?? null)})` : `✅ ${em} é Craque até ${dia(r?.valido_ate ?? null)}`)
    if (!error && !r?.repetido) { setEmail(''); setPid('') }
    setBusy(false); carregar()
  }
  const cancelar = async (em: string) => {
    if (!window.confirm(`Marcar o Craque de ${em} como CANCELADO? Ele continua valendo até o fim do mês pago.`)) return
    await supabase.rpc('esc_admin_craque_cancelar', { p_email: em }); carregar()
  }
  const batismo = async () => {
    const em = bEmail.trim().toLowerCase()
    if (!em.includes('@') || bPid.trim().length < 3) { setMsg('❌ falta o e-mail ou o ID do Pix do batismo'); return }
    setBusy(true); setMsg('')
    const { data, error } = await supabase.rpc('esc_admin_batismo_compra', { p_email: em, p_plano: bPlano, p_pagamento_id: bPid.trim(), p_valor: bPlano === 'plus' ? PRECOS.batismoPlus : PRECOS.batismoLenda })
    const r = data as { repetido?: boolean; plano?: string } | null
    setMsg(error ? `❌ ${error.message}` : r?.repetido ? '⚠️ esse pagamento já estava registrado — nada mudou' : `✅ ${em} registrado como Batismo ${r?.plano === 'plus' ? 'Plus' : 'Lenda'} (o roteiro do batismo segue como sempre)`)
    if (!error && !r?.repetido) { setBEmail(''); setBPid('') }
    setBusy(false)
  }
  const inp = { width: '100%', border: '2px solid #FFC400', borderRadius: 10, padding: '9px 10px', background: 'transparent', color: '#F2E8CF', fontWeight: 700, fontSize: 13, marginBottom: 8 } as const
  const td = { padding: '4px 6px', borderTop: '1px solid rgba(242,232,207,.15)', verticalAlign: 'top' } as const
  return (
    <div style={{ border: '2px solid #FFC400', borderRadius: 16, padding: 14, marginTop: 16 }}>
      <p style={{ ...OSWALD, fontWeight: 900, fontSize: 15, color: '#FFC400', textTransform: 'uppercase', margin: '0 0 4px' }}>⭐ Craque completo · mensal R$ 9,90</p>
      <p style={{ fontSize: 10.5, fontWeight: 700, color: 'rgba(242,232,207,.6)', margin: '0 0 10px' }}>Pedido chega aqui com o WhatsApp → toca no 📲 e manda o link → pagou: e-mail + ID do pagamento → CONFIRMAR. Mesmo ID duas vezes não conta. Cancelar só marca: vale até o fim do mês pago.</p>
      <input value={email} onChange={e => setEmail(e.target.value)} placeholder="email da conta" style={inp} />
      <input value={pid} onChange={e => setPid(e.target.value)} placeholder="ID do pagamento (código do Pix / Mercado Pago)" style={inp} />
      <button onClick={confirmar} disabled={busy} style={{ width: '100%', border: 'none', borderRadius: 12, padding: 10, ...OSWALD, fontWeight: 900, fontSize: 13, textTransform: 'uppercase', background: '#FFC400', color: '#0C0C0C', cursor: 'pointer' }}>{busy ? '…' : '✅ CONFIRMAR PAGAMENTO · +1 MÊS'}</button>
      {msg && <p style={{ fontSize: 11.5, fontWeight: 800, color: msg.startsWith('✅') ? '#6fdb8f' : msg.startsWith('⚠️') ? '#FFC400' : '#ff8a75', margin: '7px 0 0', textAlign: 'center' }}>{msg}</p>}
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 11, fontWeight: 700, marginTop: 10 }}>
        <thead><tr>{['Pedido', 'Email', 'WhatsApp', 'Craque até', ''].map(h => <th key={h} style={{ padding: '4px 6px', textAlign: 'left', color: 'rgba(242,232,207,.55)', fontSize: 9.5, letterSpacing: 1, textTransform: 'uppercase' }}>{h}</th>)}</tr></thead>
        <tbody>
          {lista.map(r => (
            <tr key={r.id} style={{ opacity: r.status === 'novo' || r.status === 'link_enviado' ? 1 : 0.5 }}>
              <td style={td}>{dia(r.criado_em)}<br /><span style={{ fontSize: 9.5, color: '#FFC400' }}>{r.status === 'novo' ? '🆕 novo' : r.status === 'link_enviado' ? '📤 link enviado' : r.status === 'pago' ? '✅ pago' : '✕ desistiu'}</span></td>
              <td style={{ ...td, wordBreak: 'break-all' }}>{r.email}</td>
              <td style={td}><a href={zapLink(r.whatsapp)} target="_blank" rel="noopener noreferrer" onClick={() => r.status === 'novo' && status(r.id, 'link_enviado')} style={{ color: '#6fdb8f' }}>📲 {r.whatsapp}</a></td>
              <td style={td}>{r.craque_ate ? `${new Date(r.craque_ate) > new Date() ? '🟢' : '🔴'} ${dia(r.craque_ate)}${r.craque_cancelada ? ' (cancelado)' : ''}` : '—'}</td>
              <td style={td}>
                <button onClick={() => { setEmail(r.email); setPid('') }} title="preencher o e-mail pra confirmar" style={{ background: 'none', border: 'none', color: '#FFC400', fontWeight: 900, cursor: 'pointer' }}>💰</button>
                {r.craque_ate && !r.craque_cancelada && <button onClick={() => cancelar(r.email)} title="marcar cancelado" style={{ background: 'none', border: 'none', color: '#ff8a75', fontWeight: 900, cursor: 'pointer' }}>✋</button>}
                {(r.status === 'novo' || r.status === 'link_enviado') && <button onClick={() => status(r.id, 'desistiu')} title="desistiu" style={{ background: 'none', border: 'none', color: 'rgba(242,232,207,.5)', fontWeight: 900, cursor: 'pointer' }}>✕</button>}
              </td>
            </tr>
          ))}
          {lista.length === 0 && <tr><td colSpan={5} style={{ padding: 8, color: 'rgba(242,232,207,.5)' }}>nenhum pedido ainda</td></tr>}
        </tbody>
      </table>
      <details style={{ marginTop: 10 }}>
        <summary style={{ ...OSWALD, fontWeight: 900, fontSize: 11.5, color: '#FFC400', cursor: 'pointer', textTransform: 'uppercase' }}>🖋 Registrar batismo novo (Lenda R$ 79,90 / Plus R$ 89,90)</summary>
        <div style={{ display: 'flex', gap: 6, margin: '8px 0' }}>
          {(['lenda', 'plus'] as const).map(k => <button key={k} onClick={() => setBPlano(k)} style={{ flex: 1, border: '2px solid #FFC400', borderRadius: 8, padding: 6, ...OSWALD, fontWeight: 900, fontSize: 11.5, background: bPlano === k ? '#FFC400' : 'transparent', color: bPlano === k ? '#0C0C0C' : '#FFC400', cursor: 'pointer' }}>{k === 'plus' ? '🖋✨ PLUS' : '🖋 LENDA'}</button>)}
        </div>
        <input value={bEmail} onChange={e => setBEmail(e.target.value)} placeholder="email do dono (a conta tem que existir)" style={inp} />
        <input value={bPid} onChange={e => setBPid(e.target.value)} placeholder="ID do Pix do batismo" style={inp} />
        <button onClick={batismo} disabled={busy} style={{ width: '100%', border: '2px solid #FFC400', borderRadius: 10, padding: 8, ...OSWALD, fontWeight: 900, fontSize: 11.5, textTransform: 'uppercase', background: 'transparent', color: '#FFC400', cursor: 'pointer' }}>💾 registrar batismo</button>
      </details>
    </div>
  )
}

// 🎫 SÓCIO LEGENDS · entrega manual (09/08): pagamento caiu no Mercado Pago →
// digita o e-mail → LIBERAR 30 DIAS. Renovar soma +30 na validade. Encerrar
// NÃO apaga: só expira — nº de sócio e tempo de casa ficam guardados (regra
// do Diego: tempo de casa nunca zera).
function SocioAdmin() {
  const [email, setEmail] = useState('')
  const [pEmail, setPEmail] = useState(''); const [pC1, setPC1] = useState(''); const [pC2, setPC2] = useState(''); const [pEst, setPEst] = useState(''); const [pMasc, setPMasc] = useState(''); const [pTime, setPTime] = useState('')
  const [lista, setLista] = useState<{ email: string; socio_n: number; desde: string; valido_ate: string }[]>([])
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState(false)
  const carregar = async () => {
    const { data } = await supabase.rpc('esc_admin_socio_list')
    setLista((data ?? []) as typeof lista)
  }
  useEffect(() => { carregar() }, [])
  const liberar = async () => {
    const em = email.trim().toLowerCase()
    if (!em || !em.includes('@')) { setMsg('❌ digita o e-mail da conta do jogador'); return }
    setBusy(true); setMsg('')
    const { error } = await supabase.rpc('esc_admin_socio_set', { p_email: em, p_dias: 33 })
    setMsg(error ? `❌ ${error.message}` : `✅ ${em} é sócio por +33 dias (30 + folga de renovação)`)
    if (!error) { setEmail(''); carregar() }
    setBusy(false)
  }
  const encerrar = async (em: string) => {
    if (!window.confirm(`Encerrar o sócio de ${em}? (o nº e o tempo de casa ficam guardados)`)) return
    await supabase.rpc('esc_admin_socio_set', { p_email: em, p_dias: 0 })
    carregar()
  }
  const ativo = (v: string) => new Date(v + 'T23:59:59') >= new Date()
  return (
    <div style={{ border: '2px solid #A78BFA', borderRadius: 16, padding: 14, marginTop: 16 }}>
      <p style={{ ...OSWALD, fontWeight: 900, fontSize: 15, color: '#A78BFA', textTransform: 'uppercase', margin: '0 0 4px' }}>🎫 Sócio Legends · mensal</p>
      <p style={{ fontSize: 10.5, fontWeight: 700, color: 'rgba(242,232,207,.6)', margin: '0 0 10px' }}>Assinatura caiu no Mercado Pago → digita o e-mail → LIBERAR. Renovar de novo no mês seguinte soma +33 dias. Encerrar só expira: nº e tempo de casa ficam guardados.</p>
      <input value={email} onChange={e => setEmail(e.target.value)} placeholder="email da conta do jogador"
        style={{ width: '100%', border: '2px solid #A78BFA', borderRadius: 10, padding: '9px 10px', background: 'transparent', color: '#F2E8CF', fontWeight: 700, fontSize: 13, marginBottom: 8 }} />
      <button onClick={liberar} disabled={busy} style={{ width: '100%', border: 'none', borderRadius: 12, padding: 10, ...OSWALD, fontWeight: 900, fontSize: 13, textTransform: 'uppercase', background: '#A78BFA', color: '#0C0C0C', cursor: 'pointer' }}>{busy ? '…' : '⚡ LIBERAR / RENOVAR 30 DIAS'}</button>
      {/* 🎨 personalização (após o direct): manto (2 cores), nome do estádio, mascote */}
      <details style={{ marginTop: 10 }}>
        <summary style={{ ...OSWALD, fontWeight: 900, fontSize: 11.5, color: '#A78BFA', cursor: 'pointer', textTransform: 'uppercase' }}>🎨 Personalizar sócio (manto · estádio · mascote)</summary>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 8 }}>
          <input value={pEmail} onChange={e => setPEmail(e.target.value)} placeholder="email do sócio" style={{ flex: '1 1 100%', border: '2px solid #A78BFA', borderRadius: 8, padding: '7px 9px', background: 'transparent', color: '#F2E8CF', fontWeight: 700, fontSize: 12 }} />
          <input value={pC1} onChange={e => setPC1(e.target.value)} placeholder="manto cor 1 (#C2452F)" style={{ flex: '1 1 46%', border: '2px solid #A78BFA', borderRadius: 8, padding: '7px 9px', background: 'transparent', color: '#F2E8CF', fontWeight: 700, fontSize: 12 }} />
          <input value={pC2} onChange={e => setPC2(e.target.value)} placeholder="manto cor 2 (#141414)" style={{ flex: '1 1 46%', border: '2px solid #A78BFA', borderRadius: 8, padding: '7px 9px', background: 'transparent', color: '#F2E8CF', fontWeight: 700, fontSize: 12 }} />
          <input value={pEst} onChange={e => setPEst(e.target.value)} placeholder="nome do estádio (Alfacehh Arena)" style={{ flex: '1 1 100%', border: '2px solid #A78BFA', borderRadius: 8, padding: '7px 9px', background: 'transparent', color: '#F2E8CF', fontWeight: 700, fontSize: 12 }} />
          <input value={pMasc} onChange={e => setPMasc(e.target.value)} placeholder="mascote (chave: alface)" style={{ flex: '1 1 100%', border: '2px solid #A78BFA', borderRadius: 8, padding: '7px 9px', background: 'transparent', color: '#F2E8CF', fontWeight: 700, fontSize: 12 }} />
          <input value={pTime} onChange={e => setPTime(e.target.value)} placeholder="❤️ time de coração (Palmeiras)" style={{ flex: '1 1 100%', border: '2px solid #A78BFA', borderRadius: 8, padding: '7px 9px', background: 'transparent', color: '#F2E8CF', fontWeight: 700, fontSize: 12 }} />
        </div>
        {(pC1.trim() || pC2.trim()) && <div style={{ height: 10, borderRadius: 6, marginTop: 6, border: '1px solid rgba(242,232,207,.4)', background: `repeating-linear-gradient(90deg, ${pC1.trim() || '#999'} 0 9px, ${pC2.trim() || '#333'} 9px 18px)` }} />}
        <button onClick={async () => {
          const em = pEmail.trim().toLowerCase()
          if (!em.includes('@')) { setMsg('❌ digita o e-mail do sócio'); return }
          setBusy(true); setMsg('')
          const { error } = await supabase.rpc('esc_admin_socio_perso', { p_email: em, p_c1: pC1.trim() || null, p_c2: pC2.trim() || null, p_estadio: pEst.trim() || null, p_mascote: pMasc.trim() || null, p_time: pTime.trim() || null })
          setMsg(error ? `❌ ${error.message}` : `✅ personalização de ${em} salva — vale na próxima aberta do jogo`)
          if (!error) { setPEmail(''); setPC1(''); setPC2(''); setPEst(''); setPMasc(''); setPTime('') }
          setBusy(false)
        }} disabled={busy} style={{ width: '100%', border: '2px solid #A78BFA', borderRadius: 10, padding: 8, marginTop: 8, ...OSWALD, fontWeight: 900, fontSize: 11.5, textTransform: 'uppercase', background: 'transparent', color: '#A78BFA', cursor: 'pointer' }}>💾 salvar personalização</button>
      </details>
      {msg && <p style={{ fontSize: 11.5, fontWeight: 800, color: msg.startsWith('✅') ? '#6fdb8f' : '#ff8a75', margin: '7px 0 0', textAlign: 'center' }}>{msg}</p>}
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 11, fontWeight: 700, marginTop: 10 }}>
        <thead><tr>{['Nº', 'Email', 'Desde', 'Válido até', ''].map(h => <th key={h} style={{ padding: '4px 6px', textAlign: 'left', color: 'rgba(242,232,207,.55)', fontSize: 9.5, letterSpacing: 1, textTransform: 'uppercase' }}>{h}</th>)}</tr></thead>
        <tbody>
          {lista.map(r => (
            <tr key={r.email} style={{ opacity: ativo(r.valido_ate) ? 1 : 0.45 }}>
              <td style={{ padding: '4px 6px', borderTop: '1px solid rgba(242,232,207,.15)' }}>{r.socio_n}</td>
              <td style={{ padding: '4px 6px', borderTop: '1px solid rgba(242,232,207,.15)', wordBreak: 'break-all' }}>{r.email}</td>
              <td style={{ padding: '4px 6px', borderTop: '1px solid rgba(242,232,207,.15)' }}>{new Date(r.desde + 'T12:00').toLocaleDateString('pt-BR')}</td>
              <td style={{ padding: '4px 6px', borderTop: '1px solid rgba(242,232,207,.15)' }}>{ativo(r.valido_ate) ? '🟢 ' : '🔴 '}{new Date(r.valido_ate + 'T12:00').toLocaleDateString('pt-BR')}</td>
              <td style={{ padding: '4px 6px', borderTop: '1px solid rgba(242,232,207,.15)' }}><button onClick={() => encerrar(r.email)} style={{ background: 'none', border: 'none', color: '#ff8a75', fontWeight: 900, cursor: 'pointer' }}>✕</button></td>
            </tr>
          ))}
          {lista.length === 0 && <tr><td colSpan={5} style={{ padding: 8, color: 'rgba(242,232,207,.5)' }}>nenhum sócio ainda</td></tr>}
        </tbody>
      </table>
    </div>
  )
}

// 🗳️ VOTAÇÕES DOS SÓCIOS: criar (pergunta + opções), ver parciais e fechar.
// Backend: esc_admin_votacao_criar/fechar + esc_votacao_atual (parciais).
function VotacaoAdmin() {
  const [perg, setPerg] = useState('')
  const [ops, setOps] = useState('')
  const [atual, setAtual] = useState<{ id: number; pergunta: string; opcoes: string[]; votos: number[] } | null>(null)
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState(false)
  const carregar = async () => {
    const { data } = await supabase.rpc('esc_votacao_atual')
    const r = (Array.isArray(data) ? data[0] : data) as { id: number; pergunta: string; opcoes: string[]; votos: number[] } | undefined
    setAtual(r && r.pergunta ? r : null)
  }
  useEffect(() => { carregar() }, [])
  const criar = async () => {
    const pq = perg.trim(); const oo = ops.split('\n').map(x => x.trim()).filter(Boolean)
    if (!pq || oo.length < 2) { setMsg('❌ pergunta + pelo menos 2 opções (uma por linha)'); return }
    setBusy(true); setMsg('')
    const { error } = await supabase.rpc('esc_admin_votacao_criar', { p_pergunta: pq, p_opcoes: oo })
    setMsg(error ? `❌ ${error.message}` : '✅ votação no ar — os sócios já podem votar')
    if (!error) { setPerg(''); setOps(''); carregar() }
    setBusy(false)
  }
  const fechar = async () => {
    if (!window.confirm('Fechar a votação atual? O resultado congela e some da área do sócio.')) return
    await supabase.rpc('esc_admin_votacao_fechar'); setMsg('🏁 votação fechada'); carregar()
  }
  const total = atual ? atual.votos.reduce((a, b) => a + b, 0) : 0
  return (
    <div style={{ border: '2px solid #E8503A', borderRadius: 16, padding: 14, marginTop: 16 }}>
      <p style={{ ...OSWALD, fontWeight: 900, fontSize: 15, color: '#E8503A', textTransform: 'uppercase', margin: '0 0 4px' }}>🗳️ Votação dos sócios</p>
      {atual ? (
        <>
          <p style={{ fontSize: 12.5, fontWeight: 900, color: '#F2E8CF', margin: '0 0 6px' }}>ABERTA: {atual.pergunta} <span style={{ color: 'rgba(242,232,207,.55)', fontWeight: 700 }}>· {total} voto{total === 1 ? '' : 's'}</span></p>
          {atual.opcoes.map((op, i) => {
            const pct = total > 0 ? Math.round((atual.votos[i] ?? 0) * 100 / total) : 0
            return (
              <div key={i} style={{ position: 'relative', border: '1px solid rgba(242,232,207,.35)', borderRadius: 8, marginBottom: 4, overflow: 'hidden' }}>
                <div style={{ position: 'absolute', inset: 0, width: `${pct}%`, background: 'rgba(232,80,58,.35)' }} />
                <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', padding: '5px 9px', fontSize: 11.5, fontWeight: 800, color: '#F2E8CF' }}><span>{op}</span><b>{atual.votos[i] ?? 0} · {pct}%</b></div>
              </div>
            )
          })}
          <button onClick={fechar} style={{ width: '100%', border: '2px solid #E8503A', borderRadius: 10, padding: 8, marginTop: 6, ...OSWALD, fontWeight: 900, fontSize: 12, textTransform: 'uppercase', background: 'transparent', color: '#E8503A', cursor: 'pointer' }}>🏁 FECHAR VOTAÇÃO</button>
        </>
      ) : (
        <>
          <p style={{ fontSize: 10.5, fontWeight: 700, color: 'rgba(242,232,207,.6)', margin: '0 0 8px' }}>Nenhuma aberta. Cria uma: os sócios votam na área deles (resultado só aparece pra quem já votou).</p>
          <input value={perg} onChange={e => setPerg(e.target.value)} placeholder="pergunta (ex.: qual modo chega primeiro?)"
            style={{ width: '100%', border: '2px solid #E8503A', borderRadius: 10, padding: '9px 10px', background: 'transparent', color: '#F2E8CF', fontWeight: 700, fontSize: 13, marginBottom: 6 }} />
          <textarea value={ops} onChange={e => setOps(e.target.value)} placeholder={'uma opção por linha\nex.: Carreira Online\nLiga fechada'} rows={3}
            style={{ width: '100%', border: '2px solid #E8503A', borderRadius: 10, padding: '9px 10px', background: 'transparent', color: '#F2E8CF', fontWeight: 700, fontSize: 13, marginBottom: 6, resize: 'vertical' }} />
          <button onClick={criar} disabled={busy} style={{ width: '100%', border: 'none', borderRadius: 12, padding: 10, ...OSWALD, fontWeight: 900, fontSize: 13, textTransform: 'uppercase', background: '#E8503A', color: '#0C0C0C', cursor: 'pointer' }}>{busy ? '…' : '➕ ABRIR VOTAÇÃO'}</button>
        </>
      )}
      {msg && <p style={{ fontSize: 11.5, fontWeight: 800, color: msg.startsWith('❌') ? '#ff8a75' : '#6fdb8f', margin: '7px 0 0', textAlign: 'center' }}>{msg}</p>}
    </div>
  )
}

function BancoFichasAdmin() {
  // 💱 regra do Diego (04/08): cada R$ 1 do Pix vira 3 🪙 (sempre o triplo).
  // `valor` = REAIS que o jogador pagou; a ficha nasce com valor × 3 em moedas.
  const TRIPLO = 3
  const [valor, setValor] = useState(100)
  const [gerada, setGerada] = useState('')
  const [lista, setLista] = useState<{ code: string; coins: number; created_at: string; used_email: string | null; used_at: string | null }[]>([])
  const [busy, setBusy] = useState(false)
  const carregar = async () => {
    const { data } = await supabase.from('bl_fichas').select('code, coins, created_at, used_email, used_at').order('created_at', { ascending: false }).limit(30)
    setLista(data ?? [])
  }
  useEffect(() => { carregar() }, [])
  const gerar = async () => {
    if (busy) return
    setBusy(true)
    // código legível sem caractere ambíguo (sem 0/O/1/I)
    const CH = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
    const r = (n: number) => Array.from({ length: n }, () => CH[Math.floor(Math.random() * CH.length)]).join('')
    const code = `BL-${r(4)}-${r(2)}`
    const { error } = await supabase.from('bl_fichas').insert({ code, coins: valor * TRIPLO })
    if (!error) { setGerada(code); carregar() }
    setBusy(false)
  }
  return (
    <div style={{ border: '2px solid ' + GOLD, borderRadius: 16, padding: 14, marginTop: 16 }}>
      <p style={{ ...OSWALD, fontWeight: 900, fontSize: 15, color: GOLD, textTransform: 'uppercase', margin: '0 0 10px' }}>🏦 Banco Legends · Caixa do Gerente</p>
      <div style={{ display: 'flex', gap: 6, marginBottom: 8 }}>
        {[10, 50, 100, 500, 1000].map(v => (
          <button key={v} onClick={() => setValor(v)} style={{ flex: 1, border: `2.5px solid ${GOLD}`, borderRadius: 10, padding: '7px 2px', ...OSWALD, fontWeight: 900, fontSize: 13, cursor: 'pointer', background: valor === v ? GOLD : 'transparent', color: valor === v ? '#0C0C0C' : GOLD }}>R${v}</button>
        ))}
      </div>
      <button onClick={gerar} disabled={busy} style={{ width: '100%', border: 'none', borderRadius: 12, padding: 10, ...OSWALD, fontWeight: 900, fontSize: 13, textTransform: 'uppercase', background: GOLD, color: '#0C0C0C', cursor: 'pointer' }}>{busy ? '…' : `🎟️ Pix de R$ ${valor} → ficha de ${(valor * TRIPLO).toLocaleString('pt-BR')} 🪙`}</button>
      {gerada && <p onClick={() => { try { navigator.clipboard.writeText(gerada) } catch { /* ignora */ } }} style={{ background: '#000', border: `2px dashed ${GOLD}`, borderRadius: 10, padding: 9, textAlign: 'center', ...OSWALD, fontWeight: 900, fontSize: 19, letterSpacing: 4, color: GOLD, margin: '8px 0 0', cursor: 'pointer' }} title="toca pra copiar">{gerada}</p>}
      {gerada && <p style={{ fontSize: 10, fontWeight: 700, color: 'rgba(242,232,207,.6)', textAlign: 'center', margin: '4px 0 0' }}>toca no código pra copiar · manda no zap do jogador</p>}
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 11, fontWeight: 700, marginTop: 10 }}>
        <thead><tr>{['Ficha', 'Valor', 'Status', 'Quem usou'].map(h => <th key={h} style={{ padding: '4px 6px', textAlign: 'left', color: 'rgba(242,232,207,.55)', fontSize: 9.5, letterSpacing: 1, textTransform: 'uppercase' }}>{h}</th>)}</tr></thead>
        <tbody>
          {lista.map(f => (
            <tr key={f.code}>
              <td style={{ padding: '4px 6px', borderTop: '1px solid rgba(242,232,207,.15)' }}>{f.code}</td>
              <td style={{ padding: '4px 6px', borderTop: '1px solid rgba(242,232,207,.15)' }}>{f.coins}</td>
              <td style={{ padding: '4px 6px', borderTop: '1px solid rgba(242,232,207,.15)', color: f.used_at ? '#6fdb8f' : '#ffd763' }}>{f.used_at ? `✅ usada ${new Date(f.used_at).toLocaleDateString('pt-BR')}` : '⏳ gerada'}</td>
              <td style={{ padding: '4px 6px', borderTop: '1px solid rgba(242,232,207,.15)' }}>{f.used_email ?? '—'}</td>
            </tr>
          ))}
          {lista.length === 0 && <tr><td colSpan={4} style={{ padding: 8, color: 'rgba(242,232,207,.5)' }}>nenhuma ficha ainda — gera a primeira aí em cima 👆</td></tr>}
        </tbody>
      </table>
    </div>
  )
}

// ── 🎟️ CUPONS DE INFLUENCIADOR (só admin) ───────────────────────────────────
// Diego 07/09: *"o influenciador terá um cupom com o nome dele… 10% de desconto
// somente no plano de batismo… preciso de relatório pro influenciador; limite de
// uso e validade aí decido"*. Aqui ele CRIA o cupom (sem deploy: é uma linha no
// banco), vê o RELATÓRIO por influenciador (quantos usaram · quantos ele marcou
// como PAGOS · quanto entrou) e marca cada uso como pago/cancelado quando o
// comprovante chega na DM. "Usou" = apertou "chamar no @" com o cupom; "pago" é
// decisão dele, olhando o Pix — o jogo não sabe se o dinheiro caiu.
function CuponsAdmin() {
  type Cupom = { codigo: string; influenciador: string; desconto_pct: number; ativo: boolean; limite_usos: number | null; valido_ate: string | null; criado_em: string }
  type Uso = { id: number; codigo: string; email: string | null; clube: string | null; serie: string | null; valor_cheio: number; valor_pago: number; status: 'usou' | 'pago' | 'cancelado'; criado_em: string }
  const [cupons, setCupons] = useState<Cupom[]>([])
  const [usos, setUsos] = useState<Uso[]>([])
  const [form, setForm] = useState({ codigo: '', influenciador: '', pct: 10, limite: '', validade: '' })
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState('')
  const [aberto, setAberto] = useState<string | null>(null) // cupom com a lista de usos aberta
  const carregar = async () => {
    const [{ data: c }, { data: u }] = await Promise.all([
      supabase.from('esc_cupons').select('codigo, influenciador, desconto_pct, ativo, limite_usos, valido_ate, criado_em').order('criado_em', { ascending: false }),
      supabase.from('esc_cupom_usos').select('id, codigo, email, clube, serie, valor_cheio, valor_pago, status, criado_em').order('id', { ascending: false }).limit(300),
    ])
    setCupons((c ?? []) as Cupom[]); setUsos((u ?? []) as Uso[])
  }
  useEffect(() => { carregar() }, [])
  const criar = async () => {
    const codigo = form.codigo.trim().toUpperCase().replace(/[^A-Z0-9]/g, '')
    if (!codigo || !form.influenciador.trim() || busy) return
    setBusy(true); setMsg('')
    const { error } = await supabase.from('esc_cupons').insert({
      codigo, influenciador: form.influenciador.trim(), desconto_pct: form.pct,
      limite_usos: form.limite.trim() ? Number(form.limite) : null,
      valido_ate: form.validade.trim() ? form.validade : null,
    })
    setMsg(error ? `❌ ${error.message.includes('duplicate') ? 'já existe um cupom com esse código' : error.message}` : `✅ cupom ${codigo} criado — já vale no jogo, sem deploy`)
    if (!error) { setForm({ codigo: '', influenciador: '', pct: 10, limite: '', validade: '' }); carregar() }
    setBusy(false)
  }
  const ligar = async (codigo: string, ativo: boolean) => { await supabase.from('esc_cupons').update({ ativo }).eq('codigo', codigo); carregar() }
  const marcar = async (id: number, status: Uso['status']) => { await supabase.from('esc_cupom_usos').update({ status }).eq('id', id); carregar() }
  const brl = (n: number) => `R$ ${Number(n).toFixed(2).replace('.', ',')}`
  const resumo = (codigo: string) => {
    const us = usos.filter(u => u.codigo === codigo)
    const pagos = us.filter(u => u.status === 'pago')
    return { usou: us.filter(u => u.status !== 'cancelado').length, pagos: pagos.length, total: pagos.reduce((s, u) => s + Number(u.valor_pago), 0), desconto: pagos.reduce((s, u) => s + (Number(u.valor_cheio) - Number(u.valor_pago)), 0) }
  }
  const inp = (extra?: React.CSSProperties): React.CSSProperties => ({ border: `2px solid ${GOLD}`, borderRadius: 10, padding: '8px 10px', background: 'transparent', color: '#F2E8CF', fontWeight: 700, fontSize: 13, minWidth: 0, ...extra })
  const ST: Record<Uso['status'], [string, string]> = { usou: ['⏳ usou (esperando Pix)', '#ffd763'], pago: ['✅ pago', '#6fdb8f'], cancelado: ['❌ cancelado', '#ff8a75'] }
  return (
    <div style={{ border: '2px solid ' + GOLD, borderRadius: 16, padding: 14, marginTop: 16 }}>
      <p style={{ ...OSWALD, fontWeight: 900, fontSize: 15, color: GOLD, textTransform: 'uppercase', margin: '0 0 4px' }}>🎟️ Cupons de influenciador · só no Batismo</p>
      <p style={{ fontSize: 10.5, fontWeight: 700, color: 'rgba(242,232,207,.6)', margin: '0 0 10px' }}>Cria o cupom aqui e ele já vale no jogo (sem deploy). Quem usa aparece embaixo; quando o Pix cair, marca como PAGO — o relatório do influenciador conta só os pagos.</p>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
        <input value={form.codigo} onChange={e => setForm({ ...form, codigo: e.target.value.toUpperCase() })} placeholder="CÓDIGO (ex.: PANTERA)" style={inp({ letterSpacing: 1 })} />
        <input value={form.influenciador} onChange={e => setForm({ ...form, influenciador: e.target.value })} placeholder="nome do influenciador" style={inp()} />
        <label style={{ fontSize: 11, fontWeight: 700, color: 'rgba(242,232,207,.7)', display: 'flex', alignItems: 'center', gap: 6 }}>desconto
          <input type="number" min={1} max={90} value={form.pct} onChange={e => setForm({ ...form, pct: Math.max(1, Math.min(90, Number(e.target.value) || 0)) })} style={inp({ width: 64 })} />%</label>
        <input value={form.limite} onChange={e => setForm({ ...form, limite: e.target.value.replace(/\D/g, '') })} placeholder="limite de usos (vazio = sem)" style={inp()} />
        <input type="date" value={form.validade} onChange={e => setForm({ ...form, validade: e.target.value })} title="válido até (vazio = sem validade)" style={inp({ gridColumn: '1 / -1', colorScheme: 'dark' })} />
      </div>
      <button onClick={criar} disabled={busy} style={{ width: '100%', border: 'none', borderRadius: 12, padding: 10, marginTop: 8, ...OSWALD, fontWeight: 900, fontSize: 13, textTransform: 'uppercase', background: GOLD, color: '#0C0C0C', cursor: 'pointer' }}>{busy ? '…' : '➕ CRIAR CUPOM'}</button>
      {msg && <p style={{ fontSize: 11.5, fontWeight: 800, color: msg.startsWith('❌') ? '#ff8a75' : '#6fdb8f', margin: '7px 0 0', textAlign: 'center' }}>{msg}</p>}

      <p style={{ ...OSWALD, fontWeight: 900, fontSize: 12.5, color: GOLD, textTransform: 'uppercase', margin: '14px 0 6px' }}>📊 Relatório por influenciador</p>
      {cupons.length === 0 && <p style={{ fontSize: 11.5, fontWeight: 700, color: 'rgba(242,232,207,.5)' }}>nenhum cupom ainda — cria o primeiro aí em cima 👆</p>}
      {cupons.map(c => {
        const r = resumo(c.codigo)
        const vencido = !!c.valido_ate && c.valido_ate < new Date().toISOString().slice(0, 10)
        const esgotado = c.limite_usos != null && r.usou >= c.limite_usos
        const abertoAqui = aberto === c.codigo
        return (
          <div key={c.codigo} style={{ border: '1px solid rgba(242,232,207,.25)', borderRadius: 12, padding: '9px 11px', marginBottom: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', fontSize: 12, fontWeight: 700 }}>
              <span style={{ ...OSWALD, fontSize: 15, letterSpacing: 2, color: GOLD }}>{c.codigo}</span>
              <span>{c.influenciador}</span>
              <span style={{ opacity: .7 }}>{c.desconto_pct}% off</span>
              <span style={{ marginLeft: 'auto', fontSize: 10.5, fontWeight: 800, color: !c.ativo ? '#ff8a75' : vencido || esgotado ? '#ffd763' : '#6fdb8f' }}>{!c.ativo ? '⏸️ desligado' : vencido ? '⌛ vencido' : esgotado ? '🈵 esgotado' : '🟢 ativo'}</span>
            </div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', fontSize: 11, fontWeight: 700, margin: '5px 0 0', color: 'rgba(242,232,207,.8)' }}>
              <span>👥 usaram: <b>{r.usou}</b>{c.limite_usos != null ? ` / ${c.limite_usos}` : ''}</span>
              <span>✅ pagos: <b style={{ color: '#6fdb8f' }}>{r.pagos}</b></span>
              <span>💰 entrou: <b>{brl(r.total)}</b></span>
              <span>🎁 desconto dado: <b>{brl(r.desconto)}</b></span>
              {c.valido_ate && <span>📅 até {new Date(c.valido_ate + 'T12:00:00').toLocaleDateString('pt-BR')}</span>}
            </div>
            <div style={{ display: 'flex', gap: 7, marginTop: 7 }}>
              <button onClick={() => setAberto(abertoAqui ? null : c.codigo)} style={{ flex: 1, border: `1.5px solid ${GOLD}`, borderRadius: 10, padding: 7, ...OSWALD, fontWeight: 900, fontSize: 11.5, textTransform: 'uppercase', background: abertoAqui ? GOLD : 'transparent', color: abertoAqui ? '#0C0C0C' : GOLD, cursor: 'pointer' }}>{abertoAqui ? 'fechar usos' : `ver usos (${r.usou})`}</button>
              <button onClick={() => ligar(c.codigo, !c.ativo)} style={{ flex: 1, border: `1.5px solid ${c.ativo ? '#ff8a75' : '#6fdb8f'}`, borderRadius: 10, padding: 7, ...OSWALD, fontWeight: 900, fontSize: 11.5, textTransform: 'uppercase', background: 'transparent', color: c.ativo ? '#ff8a75' : '#6fdb8f', cursor: 'pointer' }}>{c.ativo ? '⏸️ desligar' : '▶️ ligar'}</button>
            </div>
            {abertoAqui && (
              <div style={{ marginTop: 8 }}>
                {usos.filter(u => u.codigo === c.codigo).length === 0 && <p style={{ fontSize: 11, fontWeight: 700, color: 'rgba(242,232,207,.5)' }}>ninguém usou ainda</p>}
                {usos.filter(u => u.codigo === c.codigo).map(u => (
                  <div key={u.id} style={{ borderTop: '1px solid rgba(242,232,207,.15)', padding: '6px 0', fontSize: 11, fontWeight: 700 }}>
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
                      <span style={{ color: GOLD }}>{u.clube || '(sem nome)'}</span>
                      <span style={{ opacity: .7 }}>Série {u.serie === 'A' ? 'A' : 'B/C/D'}</span>
                      <span style={{ opacity: .55, fontSize: 10.5 }}>{u.email ?? 'não logado'}</span>
                      <span style={{ marginLeft: 'auto', opacity: .55, fontSize: 10 }}>{new Date(u.criado_em).toLocaleDateString('pt-BR')}</span>
                    </div>
                    <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginTop: 3, flexWrap: 'wrap' }}>
                      <span><s style={{ opacity: .5 }}>{brl(u.valor_cheio)}</s> → <b>{brl(u.valor_pago)}</b></span>
                      <span style={{ color: ST[u.status][1] }}>{ST[u.status][0]}</span>
                      {u.status !== 'pago' && <button onClick={() => marcar(u.id, 'pago')} style={{ marginLeft: 'auto', border: 'none', borderRadius: 8, padding: '4px 9px', background: '#2f9e57', color: '#fff', ...OSWALD, fontWeight: 900, fontSize: 10.5, cursor: 'pointer' }}>✅ Pix caiu</button>}
                      {u.status === 'usou' && <button onClick={() => marcar(u.id, 'cancelado')} style={{ border: '1px solid #ff8a75', borderRadius: 8, padding: '4px 9px', background: 'transparent', color: '#ff8a75', ...OSWALD, fontWeight: 900, fontSize: 10.5, cursor: 'pointer' }}>❌ não pagou</button>}
                      {u.status === 'pago' && <button onClick={() => marcar(u.id, 'usou')} style={{ marginLeft: 'auto', background: 'none', border: 'none', color: 'rgba(242,232,207,.5)', fontSize: 10, fontWeight: 700, textDecoration: 'underline', cursor: 'pointer' }}>desfazer</button>}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}

// ── 📺 COTA EXTRA DE TV · mesa de aprovação (só admin) ───────────────────────
// O jogador filma a tela, posta no Instagram/TikTok/YouTube marcando @leilaolegendscom
// e cola o link no jogo (Clube › Patrocínio). Aqui o Diego confere QUANDO DER
// (a fila espera, não expira) e decide: ✅ aprova (+10 🪙 caem no clube na
// próxima vez que o jogador abrir a carreira) ou ❌ recusa com motivo (aparece
// pro jogador, e ele pode tentar de novo na MESMA temporada).
const TV_MOTIVOS = ['é foto / não é vídeo do jogo', 'menos de 15s', 'não marcou @leilaolegendscom', 'vídeo repetido', 'não dá pra ver o jogo no vídeo']
function TVCotaAdmin() {
  type Envio = { id: number; email: string; clube: string; temporada: number; link: string; status: string; motivo: string | null; criado_em: string }
  const [lista, setLista] = useState<Envio[]>([])
  const [recusando, setRecusando] = useState<number | null>(null) // id com o menu de motivos aberto
  const [busy, setBusy] = useState(false)
  const [erro, setErro] = useState<string | null>(null)
  // 📥 A MESA CARREGA SÓ O QUE ESTÁ ESPERANDO — decidiu, sumiu (ordem dele, 23/09).
  // ⚠️ Antes era UMA busca só, `order(id desc).limit(40)` pra tudo — e o `pend`
  // saía de dentro desses 40. Em 23/09 a tabela tinha EXATAMENTE 40 linhas: mais
  // um vídeo decidido e o pendente mais antigo CAÍA da lista e nunca mais podia
  // ser decidido. Agora não tem teto nenhum: a fila espera, é regra dele.
  const carregar = async () => {
    const { data, error } = await supabase.from('tv_envios')
      .select('id, email, clube, temporada, link, status, motivo, criado_em')
      .eq('status', 'pendente').order('id', { ascending: false })
    if (error) { setErro(error.message); return }
    setErro(null)
    setLista(data ?? [])
  }
  useEffect(() => { carregar() }, [])
  // ✅❌ DECIDIR — com rede de segurança, que era o que faltava.
  // 🐛 Diego (23/09): *"não consigo remover vários que rejeitei o link aqui"*. E o
  // motivo estava aqui: o `busy` subia pra true ANTES do await e só voltava pra
  // false na última linha. Se o update falhasse ou a rede piscasse, a função
  // morria no meio e o `busy` ficava true PRA SEMPRE — e como TODO botão da mesa
  // é `disabled={busy}`, a mesa inteira congelava até recarregar a página. Batia
  // com o banco: as recusas existem, mas a mais nova era de 28/08, enquanto os
  // pendentes eram de 11 a 22/09.
  // Agora: `finally` sempre destrava, e erro vira RECADO na tela em vez de nada.
  const decidir = async (id: number, status: 'aprovado' | 'recusado', motivo?: string) => {
    if (busy) return
    setBusy(true)
    try {
      const { error } = await supabase.from('tv_envios')
        .update({ status, motivo: motivo ?? null, decidido_em: new Date().toISOString() })
        .eq('id', id).eq('status', 'pendente')
      if (error) { setErro(`não deu pra decidir: ${error.message}`); return }
      setErro(null)
      setRecusando(null)
      await carregar()
    } catch (e) {
      setErro(`não deu pra decidir: ${e instanceof Error ? e.message : 'rede'}`)
    } finally {
      setBusy(false) // 🔓 SEMPRE — é isto que impede a mesa de travar de novo
    }
  }
  const pend = lista.filter(e => e.status === 'pendente')
  const ROTULO: Record<string, string> = { aprovado: '✅ aprovado', creditado: '💰 creditado', recusado: '❌ recusado' }
  const linha = (e: Envio, pendente: boolean) => (
    <div key={e.id} style={{ border: '1px solid rgba(242,232,207,.25)', borderRadius: 12, padding: '9px 11px', marginBottom: 8 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', fontSize: 12, fontWeight: 700 }}>
        <span style={{ color: GOLD }}>{e.clube || '(sem clube)'}</span>
        <span style={{ opacity: .7 }}>T{e.temporada}</span>
        <span style={{ opacity: .55, fontSize: 10.5 }}>{e.email}</span>
        <span style={{ marginLeft: 'auto', opacity: .55, fontSize: 10 }}>{new Date(e.criado_em).toLocaleDateString('pt-BR')}</span>
      </div>
      <a href={e.link} target="_blank" rel="noreferrer" style={{ display: 'block', color: '#7fc4ff', fontSize: 11, fontWeight: 700, margin: '4px 0 0', wordBreak: 'break-all' }}>🎬 {e.link}</a>
      {pendente ? (
        recusando === e.id ? (
          <div style={{ marginTop: 7 }}>
            {TV_MOTIVOS.map(m => (
              <button key={m} onClick={() => decidir(e.id, 'recusado', m)} disabled={busy} style={{ display: 'block', width: '100%', textAlign: 'left', background: 'transparent', border: '1px solid rgba(255,138,117,.5)', color: '#ff8a75', borderRadius: 9, padding: '6px 9px', marginBottom: 5, fontSize: 11, fontWeight: 700, cursor: 'pointer' }}>❌ {m}</button>
            ))}
            <button onClick={() => setRecusando(null)} style={{ background: 'none', border: 'none', color: 'rgba(242,232,207,.6)', fontSize: 10.5, fontWeight: 700, textDecoration: 'underline', cursor: 'pointer' }}>cancelar</button>
          </div>
        ) : (
          <div style={{ display: 'flex', gap: 7, marginTop: 7 }}>
            <button onClick={() => decidir(e.id, 'aprovado')} disabled={busy} style={{ flex: 1, border: 'none', borderRadius: 10, padding: 8, ...OSWALD, fontWeight: 900, fontSize: 12, textTransform: 'uppercase', background: '#2f9e57', color: '#fff', cursor: 'pointer' }}>✅ Aprovar (+10 🪙)</button>
            <button onClick={() => setRecusando(e.id)} disabled={busy} style={{ flex: 1, border: '1.5px solid #ff8a75', borderRadius: 10, padding: 8, ...OSWALD, fontWeight: 900, fontSize: 12, textTransform: 'uppercase', background: 'transparent', color: '#ff8a75', cursor: 'pointer' }}>❌ Recusar…</button>
          </div>
        )
      ) : (
        <div style={{ marginTop: 4, fontSize: 11, fontWeight: 800, color: e.status === 'recusado' ? '#ff8a75' : '#6fdb8f' }}>{ROTULO[e.status] ?? e.status}{e.motivo ? ` · ${e.motivo}` : ''}{e.status === 'aprovado' ? ' · cai quando o jogador abrir a carreira' : ''}</div>
      )}
    </div>
  )
  return (
    <div style={{ border: '2px solid ' + GOLD, borderRadius: 16, padding: 14, marginTop: 16 }}>
      <p style={{ ...OSWALD, fontWeight: 900, fontSize: 15, color: GOLD, textTransform: 'uppercase', margin: '0 0 4px' }}>📺 Cota extra de TV · mesa de aprovação</p>
      <p style={{ fontSize: 10.5, fontWeight: 700, color: 'rgba(242,232,207,.6)', margin: '0 0 10px' }}>Regras: vídeo 15s+ · Instagram/TikTok/YouTube marcando @leilaolegendscom · foto não vale · 1 por temporada. Aprova quando der — a fila espera.</p>
      {/* 🗣️ O RECADO DO ERRO. Sem ele, um aprovar/recusar que falhava não fazia
          nada e não dizia nada — a regra dele é que toda trava explique o porquê. */}
      {erro && (
        <p style={{ fontSize: 11.5, fontWeight: 800, color: '#ff8a75', background: 'rgba(255,138,117,.12)', border: '1px solid rgba(255,138,117,.5)', borderRadius: 10, padding: '7px 9px', margin: '0 0 10px' }}>
          ⚠️ {erro} — tenta de novo; nada foi mudado.
        </p>
      )}
      {/* 🧹 SÓ PENDENTE NA MESA (Diego, 23/09): *"não quero lista lotada. Ou fica
          só pendente e aprovo ou reprovo. Quando aprovo some, e quando reprovo
          some também"*. Então a lista dos "últimos decididos" SAIU — decidiu,
          sumiu. O histórico continua guardado no banco (`tv_envios`), é só a mesa
          que não carrega mais o que já foi resolvido. Não repor sem ele pedir. */}
      {pend.length === 0 && <p style={{ fontSize: 11.5, fontWeight: 700, color: 'rgba(242,232,207,.5)', margin: '0 0 8px' }}>nenhum vídeo esperando — tudo em dia 😴</p>}
      {pend.map(e => linha(e, true))}
    </div>
  )
}

// ── 📧 CAMPANHA DE E-MAIL · o placar (só admin) ──────────────────────────────
// Pergunta do Diego (01/09): "consigo ter um controle das pessoas q mandamos
// email e se surtiu resultado?". Os números vêm prontos do banco
// (`esc_email_placar`), que já é trancado no e-mail do dono — aqui é só desenho.
//
// ⚠️ O NÚMERO QUE VALE É "VOLTOU A JOGAR", e ele vem partido em dois de
// propósito: quem já jogava todo dia voltaria de qualquer jeito, então quem
// estava SUMIDO há +14 dias é o resultado limpo da campanha. Não juntar os dois
// num número só — vira propaganda enganosa pra ele mesmo.
type PlacarEmail = {
  ligado: boolean; por_dia: number; total_na_lista: number
  mandados: number; na_fila: number; com_erro: number
  chegou: number; abriu: number; clicou: number
  voltou: number; voltou_sumido: number; so_espiou: number
  pediu_pra_sair: number; ultimo_disparo: string | null
}
type DiaEmail = {
  dia: string; mandados: number; chegou: number; abriu: number
  clicou: number; voltou: number; voltou_sumido: number
}

function CampanhaEmailAdmin() {
  const [p, setP] = useState<PlacarEmail | null>(null)
  const [dias, setDias] = useState<DiaEmail[]>([])
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState(false)

  const carregar = async () => {
    const { data, error } = await supabase.rpc('esc_email_placar')
    if (error) { setMsg(`❌ ${error.message}`); return }
    setP(data as PlacarEmail)
    const { data: d } = await supabase.rpc('esc_email_placar_dias')
    setDias(Array.isArray(d) ? (d as DiaEmail[]) : [])
  }
  useEffect(() => { carregar() }, [])

  const virar = async () => {
    if (!p) return
    const ligando = !p.ligado
    if (!ligando && !window.confirm('Pausar o disparo? O que já foi mandado fica; o resto da fila espera onde parou. Dá pra religar quando quiser.')) return
    setBusy(true); setMsg('')
    const { data, error } = await supabase.rpc('esc_email_interruptor', { p_ligado: ligando })
    if (error) setMsg(`❌ ${error.message}`)
    else { setP(data as PlacarEmail); setMsg(ligando ? '▶️ disparo religado — volta de onde parou' : '⏸️ disparo pausado') }
    setBusy(false)
  }

  if (!p) {
    return (
      <div style={{ border: `2px solid ${GOLD}`, borderRadius: 16, padding: 14, marginTop: 16 }}>
        <p style={{ ...OSWALD, fontWeight: 900, fontSize: 15, color: GOLD, textTransform: 'uppercase', margin: 0 }}>📧 Campanha de e-mail</p>
        <p style={{ fontSize: 11.5, fontWeight: 700, color: 'rgba(242,232,207,.5)', margin: '6px 0 0' }}>{msg || 'carregando…'}</p>
      </div>
    )
  }

  const pct = (n: number) => (p.mandados > 0 ? Math.round(n * 100 / p.mandados) : 0)
  const quandoUlt = p.ultimo_disparo
    ? new Date(p.ultimo_disparo).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })
    : null
  // com 8,5 mil na fila e 95 por dia, dá pra dizer quanto falta em dias
  const diasQueFaltam = p.por_dia > 0 ? Math.ceil(p.na_fila / p.por_dia) : 0

  const cel = (n: number, r: string) => (
    <div style={{ border: '1px solid rgba(242,232,207,.14)', borderRadius: 10, padding: '8px 10px' }}>
      <div style={{ ...OSWALD, fontWeight: 900, fontSize: 24, lineHeight: 1.05, color: '#F2E8CF', fontVariantNumeric: 'tabular-nums' }}>{nf(n)}</div>
      <div style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: .7, color: 'rgba(242,232,207,.55)', marginTop: 1 }}>{r}</div>
    </div>
  )
  const funil = (rot: string, n: number) => (
    <div style={{ position: 'relative', border: '1px solid rgba(242,232,207,.14)', borderRadius: 8, marginBottom: 4, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, width: `${pct(n)}%`, background: 'rgba(245,179,1,.22)' }} />
      <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', gap: 10, padding: '6px 9px', fontSize: 11.5, fontWeight: 800 }}>
        <span style={{ color: '#F2E8CF' }}>{rot}</span>
        <b style={{ color: '#F2E8CF', fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' }}>{nf(n)} <i style={{ fontStyle: 'normal', color: 'rgba(242,232,207,.55)', fontWeight: 700 }}>· {pct(n)}%</i></b>
      </div>
    </div>
  )

  return (
    <div style={{ border: `2px solid ${GOLD}`, borderRadius: 16, padding: 14, marginTop: 16 }}>
      <p style={{ ...OSWALD, fontWeight: 900, fontSize: 15, color: GOLD, textTransform: 'uppercase', margin: '0 0 4px' }}>📧 Campanha de e-mail</p>
      <p style={{ fontSize: 10.5, fontWeight: 700, color: 'rgba(242,232,207,.55)', margin: '0 0 11px' }}>
        <span style={{ color: p.ligado ? '#6fdb8f' : '#ff8a75' }}>● {p.ligado ? 'LIGADA' : 'PAUSADA'}</span>
        {' · '}{p.por_dia} por dia{' · '}
        {quandoUlt ? `último disparo ${quandoUlt}` : 'sai às 10h da manhã'}
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 10 }}>
        {cel(p.mandados, 'mandados')}
        {cel(p.na_fila, 'na fila')}
      </div>

      {p.mandados === 0 ? (
        <p style={{ fontSize: 11, fontWeight: 700, color: 'rgba(242,232,207,.55)', margin: 0 }}>
          Ainda não saiu nenhum. O primeiro lote de {p.por_dia} sai às 10h da manhã, começando por quem jogou mais recentemente.
        </p>
      ) : (
        <>
          {funil('Chegou na caixa', p.chegou)}
          {funil('Abriu', p.abriu)}
          {funil('Clicou e veio pro site', p.clicou)}

          <div style={{ border: '2px solid #6fdb8f', borderRadius: 12, padding: '9px 10px', marginTop: 10, background: 'rgba(111,219,143,.08)' }}>
            <div style={{ ...OSWALD, fontWeight: 900, fontSize: 26, lineHeight: 1, color: '#6fdb8f', fontVariantNumeric: 'tabular-nums' }}>{nf(p.voltou)}</div>
            <div style={{ fontSize: 10.5, fontWeight: 800, textTransform: 'uppercase', letterSpacing: .7, color: '#6fdb8f', marginTop: 2 }}>voltaram a jogar</div>
            <div style={{ fontSize: 10.5, fontWeight: 700, color: 'rgba(242,232,207,.55)', marginTop: 5 }}>
              <b style={{ color: '#F2E8CF' }}>{nf(p.voltou_sumido)}</b> deles estavam sumidos há mais de 14 dias — esses são os que o e-mail trouxe de volta.
            </div>
          </div>

          {dias.length > 0 && (
            <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: 11, fontSize: 11, fontWeight: 700 }}>
              <thead>
                <tr>
                  {['Dia', 'Mand.', 'Abriu', 'Voltou'].map((h, i) => (
                    <th key={h} style={{ ...OSWALD, fontWeight: 700, textTransform: 'uppercase', letterSpacing: .6, fontSize: 9.5, color: 'rgba(242,232,207,.55)', textAlign: i === 0 ? 'left' : 'right', padding: '0 0 4px', borderBottom: '1px solid rgba(242,232,207,.14)' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {dias.slice(0, 10).map(d => (
                  <tr key={d.dia}>
                    <td style={{ padding: '5px 0', color: 'rgba(242,232,207,.55)', borderBottom: '1px solid rgba(242,232,207,.07)' }}>
                      {new Date(d.dia + 'T12:00:00').toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })}
                    </td>
                    <td style={{ padding: '5px 0', textAlign: 'right', color: '#F2E8CF', fontVariantNumeric: 'tabular-nums', borderBottom: '1px solid rgba(242,232,207,.07)' }}>{nf(d.mandados)}</td>
                    <td style={{ padding: '5px 0', textAlign: 'right', color: '#F2E8CF', fontVariantNumeric: 'tabular-nums', borderBottom: '1px solid rgba(242,232,207,.07)' }}>{nf(d.abriu)}</td>
                    <td style={{ padding: '5px 0', textAlign: 'right', color: '#6fdb8f', fontWeight: 900, fontVariantNumeric: 'tabular-nums', borderBottom: '1px solid rgba(242,232,207,.07)' }}>{nf(d.voltou)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </>
      )}

      <p style={{ fontSize: 10.5, fontWeight: 700, color: 'rgba(242,232,207,.5)', margin: '9px 0 0' }}>
        {nf(p.pediu_pra_sair)} pediram pra sair da lista · {nf(p.com_erro)} deram erro
        {p.na_fila > 0 && ` · faltam ${nf(diasQueFaltam)} dia${diasQueFaltam === 1 ? '' : 's'} pra lista acabar`}
      </p>

      <button onClick={virar} disabled={busy} style={{
        width: '100%', boxSizing: 'border-box', marginTop: 11, background: 'transparent',
        border: `2px solid ${p.ligado ? '#ff8a75' : '#6fdb8f'}`, borderRadius: 10, padding: 9, cursor: 'pointer',
        ...OSWALD, fontWeight: 900, fontSize: 12, textTransform: 'uppercase', letterSpacing: .6,
        color: p.ligado ? '#ff8a75' : '#6fdb8f',
      }}>{busy ? '…' : p.ligado ? '⏸️ Pausar o disparo' : '▶️ Religar o disparo'}</button>

      {msg && <p style={{ fontSize: 11.5, fontWeight: 800, color: msg.startsWith('❌') ? '#ff8a75' : '#6fdb8f', margin: '7px 0 0', textAlign: 'center' }}>{msg}</p>}
    </div>
  )
}

function AdminOverlay() {
  const [email, setEmail] = useState<string | null | undefined>(undefined) // undefined = carregando
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  const [form, setForm] = useState({ email: '', pass: '' })

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setEmail(data?.user?.email ?? null))
    const { data: sub } = supabase.auth.onAuthStateChange((_, s) => setEmail(s?.user?.email ?? null))
    return () => sub.subscription.unsubscribe()
  }, [])

  const close = () => { window.location.hash = '' }

  const login = async () => {
    setErr(''); setBusy(true)
    const { error } = await supabase.auth.signInWithPassword({ email: form.email.trim(), password: form.pass })
    setBusy(false)
    if (error) setErr('E-mail ou senha incorretos.')
  }

  const isAdmin = email === ADMIN_EMAIL

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 200, background: '#111', color: '#fff',
      overflowY: 'auto', ...OSWALD,
    }}>
      <div style={{ maxWidth: 760, margin: '0 auto', padding: '18px 16px 60px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
          <h1 style={{ fontSize: 26, fontWeight: 800, margin: 0, letterSpacing: 0.5 }}>
            📊 Painel do Criador
          </h1>
          <button onClick={close} style={btn('#333', '#fff')}>Voltar ao jogo ✕</button>
        </div>

        {email === undefined && <p style={{ opacity: 0.6 }}>Carregando…</p>}

        {email === null && (
          <div style={card()}>
            <p style={{ fontWeight: 700, marginBottom: 12 }}>Entre com a conta do criador</p>
            <input placeholder="E-mail" value={form.email} autoCapitalize="none"
              onChange={e => setForm({ ...form, email: e.target.value })} style={input()} />
            <input placeholder="Senha" type="password" value={form.pass}
              onChange={e => setForm({ ...form, pass: e.target.value })}
              onKeyDown={e => e.key === 'Enter' && login()} style={input()} />
            {err && <p style={{ color: '#FF6B5A', fontSize: 13, margin: '4px 0 10px' }}>{err}</p>}
            <button onClick={login} disabled={busy} style={btn(GOLD, INK)}>
              {busy ? 'Entrando…' : 'Entrar'}
            </button>
          </div>
        )}

        {email && !isAdmin && (
          <div style={card()}>
            <p style={{ fontWeight: 700, fontSize: 18, marginBottom: 6 }}>🔒 Acesso restrito</p>
            <p style={{ opacity: 0.7, marginBottom: 14 }}>
              A conta <b>{email}</b> não é a do criador. Este painel é privado.
            </p>
            <button onClick={() => logout()} style={btn('#333', '#fff')}>Trocar de conta</button>
          </div>
        )}

        {isAdmin && <><Dashboard email={email!} /><StorageAdmin /><CampanhaEmailAdmin /><ApoioAdmin /><PixMpAdmin /><AnuncioAdmin tipo="marca" /><AnunciosFixosAdmin /><AnuncioAdmin tipo="giro" /><AnuncioAdmin tipo="recado" /><CliquesAnunciosAdmin /><TemasAdmin /><FunilPlanosAdmin /><QuaseComprouAdmin /><PresentesAdmin /><CoracaoAdmin /><SalasExtrasAdmin /><TuiterResenhaAdmin /><EspectadoresAdmin /><CraqueMensalAdmin /><SocioAdmin /><VotacaoAdmin /><BancoFichasAdmin /><CuponsAdmin /><TVCotaAdmin /></>}
      </div>
    </div>
  )
}

function Dashboard({ email }: { email: string }) {
  const [d, setD] = useState<Dash | null>(null)
  const [err, setErr] = useState('')
  const [updatedAt, setUpdatedAt] = useState<number>(0)
  // 🔽 ordenar a lista ao vivo por métrica da carreira (offline). 'default' = ordem
  // do "no site agora". Clicar de novo na mesma métrica inverte (mais → menos).
  const [sortKey, setSortKey] = useState<'default' | 'coins' | 'titles' | 'seasons' | 'suspect'>('default')
  const [sortDir, setSortDir] = useState<'desc' | 'asc'>('desc')
  // 🚩 pulos detectados (uid → salto), guardados no aparelho do admin
  const [jumps, setJumps] = useState<Record<string, JumpInfo>>(() => readMap<JumpInfo>(JUMPS_KEY))
  const clearJumps = () => { writeMap(JUMPS_KEY, {}); setJumps({}) }
  const pickSort = (k: 'coins' | 'titles' | 'seasons' | 'suspect') => {
    if (sortKey === k) setSortDir(d => d === 'desc' ? 'asc' : 'desc')
    else { setSortKey(k); setSortDir('desc') }
  }
  // 👀 espiar o ELENCO da carreira de quem tem conta (save na nuvem, só admin)
  const [squad, setSquad] = useState<{ name: string; loading: boolean; data?: SquadView | null } | null>(null)
  const openSquad = async (p: LiveRow) => {
    if (!p.uid) return
    setSquad({ name: p.name, loading: true })
    try {
      const { data, error } = await supabase.rpc('esc_admin_career_squad', { p_user: p.uid })
      setSquad({ name: p.name, loading: false, data: error ? null : (data as SquadView | null) })
    } catch { setSquad({ name: p.name, loading: false, data: null }) }
  }

  // 🎨 intenções de apoio (modal APOIE): quem tocou em quê — pra cruzar com o Pix
  const [intents, setIntents] = useState<{ id: number; created_at: string; email: string | null; nick: string | null; choice: string }[]>([])
  // 🔒 saves que o LACRE pegou editados na mão (esc_cheat_flags) — só marca, nada é feito
  const [cheats, setCheats] = useState<Record<string, { name: string; detail: string; at: string }>>({})
  // `forcar` = o botão "🔄 Atualizar dados" foi apertado. Abrir o painel / voltar pra
  // ele aceita o histórico em cache (120s, instantâneo); o botão manda recalcular na
  // hora. Ver a nota sobre o cache logo abaixo, na chamada do `esc_admin_dashboard`.
  const load = useCallback(async (forcar = false) => {
    try {
      supabase.from('apoio_intents').select('*').order('id', { ascending: false }).limit(40)
        .then(({ data: it }) => { if (it) setIntents(it as typeof intents) }, () => {})
      // 🔒 lista dos saves marcados pelo lacre (se a tabela ainda não existe, ignora)
      supabase.from('esc_cheat_flags').select('user_id, display_name, detail, last_at').order('last_at', { ascending: false }).limit(200)
        .then(({ data: cf }) => {
          if (!cf) return
          const m: Record<string, { name: string; detail: string; at: string }> = {}
          for (const r of cf as { user_id: string; display_name: string | null; detail: string | null; last_at: string }[]) m[r.user_id] = { name: r.display_name || 'Técnico', detail: r.detail || '', at: r.last_at }
          setCheats(m)
        }, () => {})
      // 🗄️ CACHE DO HISTÓRICO (14/09). O `esc_admin_dashboard` agora vem em duas
      // partes: o AO VIVO (quem está online, jogando, pico e a lista) é sempre
      // calculado na hora, e o HISTÓRICO pesado (jogos, visitas, retorno, ranking de
      // usuários) sai de um cache de 120s no banco. Motivo: o histórico varria a
      // `game_plays` inteira várias vezes e levava 9,3s — mais que o limite de 8s do
      // banco. Era ISSO que fazia o painel cair pras janelas menores aqui embaixo.
      // Agora a abertura custa ~36ms e o recálculo, quando precisa, ~2,5s.
      // `p_fresh` = o botão 🔄 mandou recalcular agora, ignorando o cache.
      //
      // 🛟 se ainda assim a janela cheia (30d/200) estourar o tempo do banco, tenta de
      // novo com janelas menores em vez de mostrar erro — e SEM forçar, pra poder
      // aproveitar o cache; o painel carrega com o que der.
      const scopes = [{ d: 30, u: 200 }, { d: 14, u: 120 }, { d: 7, u: 80 }]
      let lastErr = ''
      for (let i = 0; i < scopes.length; i++) {
        const s = scopes[i]
        const { data, error } = await supabase.rpc('esc_admin_dashboard', { p_days: s.d, p_users: s.u, p_fresh: forcar && i === 0 })
        if (!error) { setErr(''); setD(data as Dash); setUpdatedAt(Date.now()); setJumps(detectJumps((data as Dash).live_list ?? [])); return }
        lastErr = error.message
        if (!/timeout|canceling statement/i.test(error.message)) break // erro que não é lentidão: reduzir não adianta
      }
      setErr(lastErr || 'erro ao carregar')
    } catch {
      // backend fora (instabilidade Supabase): mostra aviso em vez de travar em "Carregando…"
      setErr('Servidor fora do ar (instabilidade). Re-tentando sozinho a cada 30s…')
    }
  }, [])

  // ⚙️ ECONOMIA DE SERVIDOR (máx.): antes o painel consultava o banco a cada 12s
  // SEMPRE (inclusive a consulta pesada de 30 dias). Agora NÃO tem mais consulta
  // automática de fundo — só bate no banco quando: (1) você ABRE o painel; (2) você
  // VOLTA pra ele (troca de aba/app e retorna); (3) você toca no botão "🔄 Atualizar".
  // "Quem está online agora" continua ao vivo pelo realtime (não depende disto).
  useEffect(() => {
    load()
    const onVis = () => { if (document.visibilityState === 'visible') load() } // voltou a olhar → atualiza uma vez
    document.addEventListener('visibilitychange', onVis)
    return () => document.removeEventListener('visibilitychange', onVis)
  }, [load])

  if (err) return <div style={card()}><p style={{ color: '#FF6B5A' }}>Erro ao carregar: {err}</p></div>
  if (!d) return <p style={{ opacity: 0.6 }}>Carregando dados…</p>

  const maxDay = Math.max(1, ...d.daily.map(x => Math.max(x.plays, x.visits)))

  // títulos por técnico (só quem tem CONTA aparece em d.careers — carreira anônima
  // não grava). Cruzamos com a lista "ao vivo" pelo nome pra mostrar o 🏆 na linha
  // de quem está jogando carreira agora. Se o nome do time diferir do nome da conta,
  // o troféu pode não casar — é o melhor cruzamento possível sem tocar no banco.
  const titlesByName = new Map<string, number>()
  for (const c of d.careers) if (c.titles > 0) titlesByName.set(c.name.trim().toLowerCase(), c.titles)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* 👀 modal do ELENCO (carreira de usuário cadastrado, lido da nuvem) */}
      {squad && (
        <div onClick={() => setSquad(null)} style={{ position: 'fixed', inset: 0, zIndex: 9999, background: 'rgba(0,0,0,.75)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 14 }}>
          <div onClick={e => e.stopPropagation()} style={{ background: '#161616', border: `2px solid ${GOLD}`, borderRadius: 14, padding: 16, width: '100%', maxWidth: 440, maxHeight: '82vh', overflowY: 'auto', color: '#eee' }}>
            {squad.loading ? <p style={{ opacity: .7 }}>Buscando o elenco de <b>{squad.name}</b>…</p>
            : !squad.data ? <p style={{ opacity: .7 }}>Sem save na nuvem pra <b>{squad.name}</b> (a carreira pode ser de antes do login, ou o SQL ainda não foi rodado).</p>
            : (() => {
              const v = squad.data
              const ORD = ['GOL', 'LAT', 'ZAG', 'MEI', 'ATA']
              const list = [...(v.squad ?? [])].sort((a, b) => (ORD.indexOf(a.pos) - ORD.indexOf(b.pos)) || (((b.lo ?? 0) + (b.hi ?? 0)) - ((a.lo ?? 0) + (a.hi ?? 0))))
              // 🚩 elenco forte demais pra divisão: craques (mid ≥ 85) num time de série baixa
              const craques = list.filter(c => !c.fake && ((c.lo ?? 0) + (c.hi ?? 0)) / 2 >= 85).length
              const tooStrong = (v.division === 'D' || v.division === 'C') && craques >= 4
              return (
                <>
                  <p style={{ fontWeight: 800, fontSize: 17, margin: '0 0 2px', ...OSWALD }}>🪜 {v.team || squad.name}</p>
                  <p style={{ fontSize: 12, opacity: .7, margin: '0 0 10px' }}>
                    {v.division ? `${DIV_LABEL[v.division] ?? v.division} · ` : ''}T{v.season ?? '?'}{v.coins != null ? ` · 💰 ${v.coins}` : ''}{v.formation ? ` · ${v.formation}` : ''} · {list.length} jogadores
                  </p>
                  {tooStrong && (
                    <p style={{ background: 'rgba(255,77,77,.15)', border: '1px solid rgba(255,77,77,.5)', borderRadius: 8, padding: '7px 9px', margin: '0 0 10px', fontSize: 12, fontWeight: 700, color: '#FF6B6B' }}>
                      🚩 Elenco muito acima da Série {v.division}: {craques} craques (nível ≥ 85). Provável save editado no DevTools — a carreira é client-side. Só um alerta.
                    </p>
                  )}
                  {list.map((c, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'baseline', gap: 8, fontSize: 13, padding: '4px 0', borderTop: '1px solid rgba(255,255,255,.08)', opacity: c.fake ? .45 : 1 }}>
                      <span style={{ flex: 'none', width: 34, fontWeight: 800, fontSize: 10.5, color: GOLD }}>{c.pos}</span>
                      <span style={{ fontWeight: 700, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{c.name}{c.reforco ? ' 🆕' : ''}{c.fake ? ' (zé)' : ''}</span>
                      <span style={{ marginLeft: 'auto', flex: 'none', fontSize: 11.5, opacity: .75 }}>nv {c.lo ?? '?'}–{c.hi ?? '?'}</span>
                      {(c.paid ?? 0) > 0 && <span style={{ flex: 'none', fontSize: 11.5, color: '#7FE3A0', fontWeight: 700 }}>💰{c.paid}</span>}
                    </div>
                  ))}
                  <button onClick={() => setSquad(null)} style={{ marginTop: 12, width: '100%', background: GOLD, color: INK, border: 'none', borderRadius: 9, padding: 10, fontWeight: 800, fontSize: 13, cursor: 'pointer', ...OSWALD }}>Fechar</button>
                </>
              )
            })()}
          </div>
        </div>
      )}
      {/* AO VIVO NO SITE */}
      <div style={{ ...card(), borderColor: d.online_now > 0 ? '#2E9E5B' : '#333' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{
            width: 12, height: 12, borderRadius: 99,
            background: d.online_now > 0 ? '#37D067' : '#555',
            boxShadow: d.online_now > 0 ? '0 0 10px #37D067' : 'none', display: 'inline-block',
          }} />
          <span style={{ fontSize: 20, fontWeight: 800 }}>
            {d.online_now > 0 ? `${d.online_now} no site agora` : 'Ninguém no site agora'}
          </span>
          {d.online_now > 0 && (
            <span style={{ marginLeft: 'auto', fontSize: 13, opacity: 0.7 }}>
              🎮 {d.playing_now} jogando · 👀 {d.online_now - d.playing_now} só olhando
            </span>
          )}
        </div>
        <div style={{ marginTop: 8, fontSize: 13, fontWeight: 700, color: d.online_now >= d.peak && d.online_now > 0 ? '#37D067' : '#F5B301' }}>
          {d.online_now >= d.peak && d.online_now > 0 ? '🔥 NOVO RECORDE ao vivo!' : `🏆 Recorde ao vivo: ${d.peak}`}
        </div>
        {d.live_list.length > 0 && (() => {
          // ordena por métrica de carreira; não-carreira (e sem o dado) sempre embaixo.
          const metric = (p: LiveRow): number | null => {
            if (p.mode !== 'career') return null
            if (sortKey === 'coins') return p.careerCoins ?? null
            if (sortKey === 'titles') return p.careerTitles ?? null
            if (sortKey === 'seasons') return p.careerSeason ?? null
            if (sortKey === 'suspect') return (suspectReasons(p).length > 0 || (p.uid ? (jumpReasons(jumps[p.uid]).length > 0 || !!cheats[p.uid]) : false)) ? 1 : 0
            return null
          }
          const rows = sortKey === 'default' ? d.live_list : [...d.live_list].sort((a, b) => {
            const ma = metric(a), mb = metric(b)
            if (ma == null && mb == null) return 0
            if (ma == null) return 1   // quem não é carreira/sem dado fica abaixo
            if (mb == null) return -1
            return sortDir === 'desc' ? (mb - ma) : (ma - mb)
          })
          const arrow = sortDir === 'desc' ? ' ↓' : ' ↑'
          const SORTS: ['coins' | 'titles' | 'seasons' | 'suspect', string][] = [['coins', '💰 Caixa'], ['titles', '🏆 Títulos'], ['seasons', '📅 Temporadas'], ['suspect', '🚩 Suspeitos']]
          return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 12 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 4 }}>
              <span style={{ fontSize: 11, opacity: .55, alignSelf: 'center', fontWeight: 700 }}>Ordenar (carreira):</span>
              {SORTS.map(([k, label]) => (
                <button key={k} onClick={() => pickSort(k)} style={{ fontSize: 11.5, fontWeight: 800, padding: '4px 9px', borderRadius: 8, cursor: 'pointer', border: `1px solid ${sortKey === k ? GOLD : 'rgba(255,255,255,.2)'}`, background: sortKey === k ? 'rgba(245,179,1,.18)' : 'transparent', color: sortKey === k ? GOLD : '#ccc' }}>
                  {label}{sortKey === k ? arrow : ''}
                </button>
              ))}
              {sortKey !== 'default' && (
                <button onClick={() => setSortKey('default')} style={{ fontSize: 11.5, fontWeight: 700, padding: '4px 9px', borderRadius: 8, cursor: 'pointer', border: '1px solid rgba(255,255,255,.2)', background: 'transparent', color: '#999' }}>✕ limpar</button>
              )}
              {Object.keys(jumps).length > 0 && (
                <button onClick={clearJumps} title="Esquece os pulos já marcados (recomeça a observar do valor atual). Não mexe em nada da conta do jogador." style={{ fontSize: 11.5, fontWeight: 800, padding: '4px 9px', borderRadius: 8, cursor: 'pointer', border: '1px solid rgba(255,77,77,.5)', background: 'rgba(255,77,77,.12)', color: '#FF7A7A' }}>🧹 limpar pulos ({Object.keys(jumps).length})</button>
              )}
            </div>
            {rows.map((p, i) => {
              // 🚩 junta o PULO (salto no tempo) + a plausibilidade (impossível pro
              // tanto de temporada) numa lista só — mostrada em vermelho na linha.
              const reasons = [...(p.uid ? jumpReasons(jumps[p.uid]) : []), ...suspectReasons(p)]
              return (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, opacity: 0.92 }}>
                <span>
                  {p.playing ? (MODE_ICON[p.mode] || '🤖') : '👀'}{' '}
                  {p.mode === 'career' && p.registered && p.uid
                    ? <b onClick={() => openSquad(p)} title="ver elenco (só admin)" style={{ cursor: 'pointer', textDecoration: 'underline', textDecorationColor: 'rgba(245,179,1,.6)' }}>{p.name}</b>
                    : <b>{p.name}</b>}
                  {p.registered === true ? <span title="tem conta"> 🔑</span> : p.registered === false ? <span title="anônimo (sem conta)" style={{ opacity: 0.7 }}> 👤</span> : null}
                  <span style={{ opacity: 0.6 }}> · {SCREEN_LABEL[p.screen] || p.screen}</span>
                  {p.playing && <span style={{ opacity: 0.6 }}> · {MODE_LABEL[p.mode] || p.mode}</span>}
                  {p.mode === 'career' && p.careerDivision && (
                    <span style={{ opacity: 0.85, color: p.careerModo === 'oficial' ? '#7FE3A0' : '#C9A9FF', fontWeight: 700 }}> · {p.careerModo === 'oficial' ? '🇧🇷 Brasil Oficial' : p.careerModo === 'carreira' ? '🪜 Carreira' : ''}{p.careerModo ? ' · ' : ''}{DIV_LABEL[p.careerDivision] || p.careerDivision} · T{p.careerSeason ?? 1}</span>
                  )}
                  {p.uid && cheats[p.uid] && (
                    <span title={`🔒 LACRE não bateu: esse save foi EDITADO NA MÃO (${cheats[p.uid].detail}). Convicção alta — o carimbo secreto não fecha com os números. Nada é feito com a conta; você decide.`} style={{ color: '#FF2D2D', fontWeight: 900 }}> · 🔒 mexeu na mão</span>
                  )}
                  {reasons.length > 0 && (
                    <span title="🚩 Alerta pra você OBSERVAR — a carreira roda no navegador do jogador (dá pra editar no DevTools). Nada é feito com a conta." style={{ color: '#FF4D4D', fontWeight: 900 }}> · 🚩 {reasons.join(' · ')}</span>
                  )}
                  {/* 💰 caixa atual + 🏆 títulos (qualquer série) — vêm do próprio
                      batimento, então funciona pra anônimo e pra pirâmide também.
                      Sem o dado novo (app antigo), cai no fallback por nome. */}
                  {p.mode === 'career' && typeof p.careerCoins === 'number' && (
                    p.careerCoins < 0
                      ? <span title="Caixa no vermelho — a folha ficou maior que o caixa (dívida)." style={{ color: '#FF6B57', fontWeight: 900 }}> · 💰 −{Math.abs(p.careerCoins)}</span>
                      : p.careerCoins >= COINS_ALERT
                        ? <span title={`⚠️ Caixa suspeita: ${p.careerCoins} moedas (limite ${COINS_ALERT}). O valor é auto-reportado pelo navegador do jogador e o servidor não valida — pode ter sido adulterado. Só um alerta pra você observar; nada é feito com a conta.`} style={{ color: '#FF6B57', fontWeight: 900 }}> · ⚠️ 💰 {p.careerCoins}</span>
                        : <span style={{ color: '#7FE3A0', fontWeight: 800 }}> · 💰 {p.careerCoins}</span>
                  )}
                  {p.mode === 'career' && ((p.careerTitles ?? -1) > 0
                    ? <span style={{ color: GOLD, fontWeight: 800 }}> · 🏆 {p.careerTitles}</span>
                    : p.careerTitles == null && (titlesByName.get(p.name.trim().toLowerCase()) ?? 0) > 0
                      ? <span style={{ color: GOLD, fontWeight: 800 }}> · 🏆 {titlesByName.get(p.name.trim().toLowerCase())}</span>
                      : null)}
                  {p.playing && p.mode !== 'online' && p.deckLeague && (
                    <span style={{ opacity: 0.9, color: p.deckLeague === 'eu' ? '#7FD1FF' : p.deckLeague === 'both' ? '#C9A9FF' : '#FFD24D', fontWeight: 800 }}> · {p.deckLeague === 'eu' ? 'EU' : p.deckLeague === 'both' ? 'B/E' : 'BR'}</span>
                  )}
                </span>
                <span style={{ opacity: 0.5 }}>{p.ago < 60 ? 'agora' : `${Math.floor(p.ago / 60)}min`}</span>
              </div>
              )
            })}
          </div>
          )
        })()}
      </div>

      {/* 🔒 SAVES EDITADOS NA MÃO (lacre): lista completa, mesmo de quem não está online.
          Nada é feito com a conta — é só pra você olhar e decidir na mão. */}
      {Object.keys(cheats).length > 0 && (
        <div style={{ ...card(), borderColor: '#FF2D2D' }}>
          <p style={{ fontWeight: 700, marginBottom: 4 }}>🔒 Saves editados na mão <span style={{ opacity: .5, fontWeight: 400, fontSize: 12 }}>(o lacre não bateu · convicção alta · só você vê · nada é feito com a conta)</span></p>
          <div style={{ maxHeight: 260, overflowY: 'auto' }}>
            {Object.entries(cheats).sort((a, b) => (a[1].at < b[1].at ? 1 : -1)).map(([uid, c]) => {
              const dt = new Date(c.at)
              const when = `${String(dt.getDate()).padStart(2, '0')}/${String(dt.getMonth() + 1).padStart(2, '0')} ${String(dt.getHours()).padStart(2, '0')}:${String(dt.getMinutes()).padStart(2, '0')}`
              return (
                <div key={uid} style={{ display: 'flex', gap: 8, alignItems: 'baseline', padding: '3px 0', borderBottom: '1px solid rgba(255,255,255,.06)', fontSize: 12.5 }}>
                  <span style={{ opacity: .45, flexShrink: 0, fontVariantNumeric: 'tabular-nums' }}>{when}</span>
                  <span style={{ fontWeight: 800, color: '#FF6B57', flexShrink: 0, maxWidth: 150, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{c.name}</span>
                  <span style={{ opacity: .85 }}>{c.detail}</span>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* 🎨 INTENÇÕES DE APOIO: toques no modal APOIE — cruza com o Pix que chegou */}
      {intents.length > 0 && (
        <div style={{ ...card(), borderColor: '#8B5CF6' }}>
          <p style={{ fontWeight: 700, marginBottom: 4 }}>🎨 Intenções de apoio <span style={{ opacity: .5, fontWeight: 400, fontSize: 12 }}>(toques no APOIE · só você vê)</span></p>
          <div style={{ maxHeight: 260, overflowY: 'auto' }}>
            {intents.map(it => {
              const dt = new Date(it.created_at)
              const when = `${String(dt.getDate()).padStart(2, '0')}/${String(dt.getMonth() + 1).padStart(2, '0')} ${String(dt.getHours()).padStart(2, '0')}:${String(dt.getMinutes()).padStart(2, '0')}`
              const who = it.nick || it.email || 'anônimo'
              return (
                <div key={it.id} style={{ display: 'flex', gap: 8, alignItems: 'baseline', padding: '3px 0', borderBottom: '1px solid rgba(255,255,255,.06)', fontSize: 12.5 }}>
                  <span style={{ opacity: .45, flexShrink: 0, fontVariantNumeric: 'tabular-nums' }}>{when}</span>
                  <span style={{ fontWeight: 700, flexShrink: 0, maxWidth: 130, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{who}</span>
                  <span style={{ opacity: .85 }}>{it.choice}</span>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* PARTIDAS por período (com corte CPU × online) */}
      <div style={card()}>
        <p style={{ fontWeight: 700, marginBottom: 10 }}>🔨 Partidas jogadas</p>
        <Matrix rows={[
          { k: 'Hoje',    total: d.today, cpu: d.today_cpu,  online: d.today_online,  hot: true },
          { k: '7 dias',  total: d.week,  cpu: d.week_cpu,   online: d.week_online },
          { k: '30 dias', total: d.month, cpu: d.month_cpu,  online: d.month_online },
          { k: 'Total',   total: d.total, cpu: d.total_cpu,  online: d.total_online },
        ]} />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 10, marginTop: 12 }}>
          <Stat label="Jogadores hoje" value={d.players_today} sub="aparelhos distintos" />
          <Stat label="Jogadores no total" value={d.players_total} sub="aparelhos distintos" />
        </div>
      </div>

      {/* RETORNO — quem volta = tá gostando */}
      <div style={card()}>
        <p style={{ fontWeight: 700, marginBottom: 4 }}>🔁 Retorno</p>
        <p style={{ fontSize: 12, opacity: 0.5, marginBottom: 12 }}>Quem volta a jogar em outro dia = tá gostando. É o melhor termômetro.</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 10 }}>
          <Stat label="Voltaram (2+ dias)" value={d.returning_players} sub={`${d.players_total ? Math.round(d.returning_players / d.players_total * 100) : 0}% dos jogadores`} accent={GOLD} />
          <Stat label="Ativos que voltam (7d)" value={d.returning_7d} sub="jogaram de novo essa semana" />
        </div>
      </div>

      {/* VISITAS ao site */}
      <div style={card()}>
        <p style={{ fontWeight: 700, marginBottom: 10 }}>👁️ Visitas ao site (abriram o link)</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
          <Stat label="Hoje" value={d.visits_today} accent={GOLD} />
          <Stat label="7 dias" value={d.visits_week} />
          <Stat label="30 dias" value={d.visits_month} />
          <Stat label="Total" value={d.visits_total} />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 10, marginTop: 10 }}>
          <Stat label="Visitantes hoje" value={d.visitors_today} sub="aparelhos distintos" />
          <Stat label="Visitantes no total" value={d.visitors_total} sub="aparelhos distintos" />
        </div>
      </div>

      {/* GRÁFICO 30 DIAS — visitas (fundo) + partidas (frente) */}
      <div style={card()}>
        <p style={{ fontWeight: 700, marginBottom: 4 }}>📈 Últimos 30 dias</p>
        <p style={{ fontSize: 12, opacity: 0.5, marginBottom: 12 }}>
          <span style={{ color: '#4A4A4A' }}>▮</span> visitas &nbsp;·&nbsp; <span style={{ color: GOLD }}>▮</span> partidas
        </p>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 3, height: 90 }}>
          {d.daily.map((x, i) => (
            <div key={i} title={`${fmtDay(x.day)} — ${x.visits} visita(s), ${x.plays} partida(s) (🤖 ${x.cpu} · 👥 ${x.online})`}
              style={{ flex: 1, height: '100%', display: 'flex', alignItems: 'flex-end', position: 'relative' }}>
              <div style={{
                position: 'absolute', left: 0, right: 0, bottom: 0,
                height: `${(x.visits / maxDay) * 100}%`, minHeight: x.visits ? 3 : 1,
                background: '#3a3a3a', borderRadius: '3px 3px 0 0',
              }} />
              <div style={{
                position: 'absolute', left: 0, right: 0, bottom: 0,
                height: `${(x.plays / maxDay) * 100}%`, minHeight: x.plays ? 3 : 0,
                background: GOLD, borderRadius: '3px 3px 0 0',
              }} />
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, opacity: 0.4, marginTop: 6 }}>
          <span>{fmtDay(d.daily[0]?.day)}</span>
          <span>hoje</span>
        </div>
      </div>

      {/* POR JOGADOR */}
      <div style={card()}>
        <p style={{ fontWeight: 700, marginBottom: 12 }}>👥 Por jogador ({d.users.length})</p>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={rowHead()}>
            <span style={{ flex: 1 }}>Jogador</span>
            <span style={{ width: 54, textAlign: 'right' }}>Hoje</span>
            <span style={{ width: 54, textAlign: 'right' }}>Total</span>
            <span style={{ width: 78, textAlign: 'right' }}>Último</span>
          </div>
          {d.users.length === 0 && <p style={{ opacity: 0.5, fontSize: 14, padding: '8px 0' }}>Ninguém jogou ainda.</p>}
          {d.users.map((u, i) => (
            <div key={u.sid} style={row(i)}>
              <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {u.registered ? '🔑' : '👤'} {u.name}
              </span>
              <span style={{ width: 54, textAlign: 'right', color: u.today ? GOLD : '#fff' }}>{u.today}</span>
              <span style={{ width: 54, textAlign: 'right', fontWeight: 700 }}>{u.total}</span>
              <span style={{ width: 78, textAlign: 'right', opacity: 0.5, fontSize: 12 }}>{ago(u.last_play)}</span>
            </div>
          ))}
        </div>
      </div>

      <button onClick={() => load(true)} style={{ ...btn('#1B7A3D', '#fff') }}>🔄 Atualizar dados</button>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', opacity: 0.5, fontSize: 12 }}>
        <span>Logado: {email}</span>
        <span>Atualizado às {updatedAt ? new Date(updatedAt).toLocaleTimeString('pt-BR') : '—'}</span>
      </div>
      <button onClick={() => logout()} style={{ ...btn('#2a2a2a', '#fff'), opacity: 0.7 }}>Sair da conta</button>
    </div>
  )
}

function Matrix({ rows }: { rows: { k: string; total: number; cpu: number; online: number; hot?: boolean }[] }) {
  return (
    <div>
      <div style={{ display: 'flex', fontSize: 11, textTransform: 'uppercase', letterSpacing: 0.5, opacity: 0.4, padding: '0 0 6px', borderBottom: '1px solid #333' }}>
        <span style={{ flex: 1 }}>Período</span>
        <span style={{ width: 70, textAlign: 'right' }}>Total</span>
        <span style={{ width: 70, textAlign: 'right' }}>🤖 CPU</span>
        <span style={{ width: 74, textAlign: 'right' }}>👥 Online</span>
      </div>
      {rows.map(r => (
        <div key={r.k} style={{ display: 'flex', alignItems: 'center', fontSize: 15, padding: '9px 0', borderBottom: '1px solid #262626' }}>
          <span style={{ flex: 1, opacity: 0.8 }}>{r.k}</span>
          <span style={{ width: 70, textAlign: 'right', fontWeight: 800, color: r.hot ? GOLD : '#fff' }}>{r.total}</span>
          <span style={{ width: 70, textAlign: 'right', opacity: 0.75 }}>{r.cpu}</span>
          <span style={{ width: 74, textAlign: 'right', opacity: 0.75 }}>{r.online}</span>
        </div>
      ))}
    </div>
  )
}

function Stat({ label, value, sub, accent }: { label: string; value: number; sub?: string; accent?: string }) {
  return (
    <div style={card(10)}>
      <p style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: 1, opacity: 0.55, margin: 0 }}>{label}</p>
      <p style={{ fontSize: 30, fontWeight: 800, margin: '2px 0 0', color: accent || '#fff' }}>{value}</p>
      {sub && <p style={{ fontSize: 11, opacity: 0.45, margin: 0 }}>{sub}</p>}
    </div>
  )
}

// ── helpers de estilo ──
function card(pad = 16): React.CSSProperties {
  return { background: '#1b1b1b', border: '1px solid #333', borderRadius: 14, padding: pad }
}
function btn(bg: string, ink: string): React.CSSProperties {
  return { background: bg, color: ink, border: 'none', borderRadius: 10, padding: '10px 16px', fontWeight: 800, fontSize: 14, cursor: 'pointer', ...OSWALD }
}
function input(): React.CSSProperties {
  return { width: '100%', boxSizing: 'border-box', background: '#111', border: '1px solid #444', borderRadius: 10, padding: '11px 13px', color: '#fff', fontSize: 15, marginBottom: 10, ...OSWALD }
}
function rowHead(): React.CSSProperties {
  return { display: 'flex', fontSize: 11, textTransform: 'uppercase', letterSpacing: 0.5, opacity: 0.4, padding: '0 0 6px', borderBottom: '1px solid #333' }
}
function row(i: number): React.CSSProperties {
  return { display: 'flex', alignItems: 'center', fontSize: 14, padding: '8px 0', borderBottom: '1px solid #262626', background: i % 2 ? 'transparent' : 'transparent' }
}

function fmtDay(iso?: string) {
  if (!iso) return ''
  const [, m, d] = iso.split('-')
  return `${d}/${m}`
}
function ago(iso?: string) {
  if (!iso) return '—'
  const s = Math.floor((Date.now() - new Date(iso).getTime()) / 1000)
  if (s < 60) return 'agora'
  if (s < 3600) return `${Math.floor(s / 60)}min`
  if (s < 86400) return `${Math.floor(s / 3600)}h`
  return `${Math.floor(s / 86400)}d`
}
