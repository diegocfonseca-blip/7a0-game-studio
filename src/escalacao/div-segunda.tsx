// 🏆📣 A SEGUNDA DO RANKING POR DIVISÕES (11/12, Diego: "Ok pode fazer tudo isso" — mockup scripts/mockups/ranking-divisoes-segunda-v2.png)
// · 🎁 tela do prêmio (top 4 de cada série: cartas + moedas pra carreira; quem subiu vê "⬆️ Você subiu" aqui dentro)
// · 📣 aviso de quem caiu / entrou na Várzea / voltou pra Fila (quem ficou na mesma série não vê nada)
// · 🏷️ selo do campeão de cada série (1 semana) · 😂 zoeira entre amigos (frase pronta) · 🏆 taças "Ranking · Série X" no perfil
// Por enquanto só nas contas de `useDivSegunda` (sport.ts). Banco: migration 20261211060000_div_segunda.sql.
// ✕ fechou, não volta (regra 29/10): `fechaAviso` no aparelho + `esc_div_visto` no banco (vale pros outros aparelhos).
// Tráfego: o aparelho pergunta `esc_div_segunda` no máximo 1× a cada 6 h (cache no aparelho), igual aos pacotes do ranking.
import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { supabase } from '../lib/supabase'
import { tr } from './lang'
import { avisoFechado, fechaAviso } from './avisos-fechados'
import { useDivSegunda, divSegundaLiberada } from './sport'
import { moedasDaDiv } from './div-moedas'

const INK = '#0C0C0C', GOLD = '#FFC400', CREME = '#F4ECD6', GREEN = '#1B7A3D', RED = '#C2452F', ROXO = '#7C3AED'
const OSW = { fontFamily: 'Oswald, sans-serif', fontWeight: 800 } as const

export type DivSegunda = {
  semana: string | null
  eu?: { div: number; pos: number; mov: string | null; premio: boolean; dobro: boolean; mais: boolean; cartas: string | null; visto: boolean } | null
  campeoes?: { uid: string; div: number }[]
  amigos?: { uid: string; nome: string; div: number; pos: number; mov: string | null; mandei: boolean }[]
  zoeiras?: { de: string; nome: string; tipo: 'zoar' | 'parabens' | 'respeito'; frase: number }[]
}

// 🎨 cor do selo de cada série (ouro · prata · bronze · verde · terra · cinza)
export const SELO_DIV: Record<number, { bg: string; nome: [string, string]; curto: string }> = {
  1: { bg: GOLD, nome: ['SÉRIE A', 'SÉRIE A'], curto: 'A' },
  2: { bg: '#D9DEE6', nome: ['SÉRIE B', 'SÉRIE B'], curto: 'B' },
  3: { bg: '#E4A46B', nome: ['SÉRIE C', 'SÉRIE C'], curto: 'C' },
  4: { bg: '#8FD3A1', nome: ['SÉRIE D', 'SÉRIE D'], curto: 'D' },
  5: { bg: '#C9A77C', nome: ['VÁRZEA', 'AMATEUR'], curto: 'V' },
  6: { bg: '#D9D9D9', nome: ['FILA', 'QUEUE'], curto: 'F' },
}
const nomeSerie = (div: number) => div === 6 ? tr('Fila', 'Queue') : div === 5 ? tr('Várzea', 'Amateur') : `Série ${'ABCD'[div - 1]}`

// ── dados (1 chamada a cada 6 h por aparelho) ──────────────────────────────────────────────────────────────────
const K_CACHE = 'esc-div-segunda-v1'
let dado: DivSegunda | null = null
let pedido: Promise<DivSegunda | null> | null = null
const ouvintes = new Set<() => void>()
function avisa() { ouvintes.forEach(f => { try { f() } catch { /* ignora */ } }) }
function lerCache(): { em: number; d: DivSegunda; uid: string } | null {
  try { const c = JSON.parse(localStorage.getItem(K_CACHE) || 'null'); return c && typeof c.em === 'number' ? c : null } catch { return null }
}
export function buscaDivSegunda(forcar = false): Promise<DivSegunda | null> {
  if (!divSegundaLiberada()) return Promise.resolve(null)
  if (pedido && !forcar) return pedido
  pedido = (async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession()
      const uid = session?.user?.id
      if (!uid) return null
      const c = lerCache()
      // a virada é segunda 0h: o cache não atravessa a segunda (nem troca de conta)
      const seg = new Date(); seg.setHours(0, 0, 0, 0); seg.setDate(seg.getDate() - ((seg.getDay() + 6) % 7))
      if (!forcar && c && c.uid === uid && Date.now() - c.em < 6 * 3600_000 && c.em > seg.getTime()) { dado = c.d; avisa(); return dado }
      const { data, error } = await supabase.rpc('esc_div_segunda')
      if (error || !data) return dado
      dado = data as DivSegunda
      try { localStorage.setItem(K_CACHE, JSON.stringify({ em: Date.now(), d: dado, uid })) } catch { /* cheio */ }
      avisa()
      return dado
    } catch { return dado }
  })()
  return pedido
}
export function useDivSegundaDado(): DivSegunda | null {
  const on = useDivSegunda()
  const [, force] = useState(0)
  useEffect(() => {
    if (!on) return
    const f = () => force(n => n + 1)
    ouvintes.add(f)
    void buscaDivSegunda()
    return () => { ouvintes.delete(f) }
  }, [on])
  return on ? dado : null
}
/** 🏷️ campeão de qual série (1–6) esta conta foi na última semana fechada; 0 = nenhuma */
export function seloDivDeUid(uid?: string | null): number {
  if (!uid || !dado?.campeoes) return 0
  return dado.campeoes.find(c => c.uid === uid)?.div ?? 0
}

// ── 🏷️ o selo ──────────────────────────────────────────────────────────────────────────────────────────────
export function SeloDiv({ div, curto = false, size = 11 }: { div: number; curto?: boolean; size?: number }) {
  const s = SELO_DIV[div]
  if (!s) return null
  return (
    <span title={tr(`Campeão da ${nomeSerie(div)} no Ranking da semana passada`, `Last week's ${nomeSerie(div)} champion in the Ranking`)}
      style={{ ...OSW, display: 'inline-flex', alignItems: 'center', gap: 3, fontSize: size, lineHeight: 1.15, background: s.bg, color: INK, border: `2px solid ${INK}`, borderRadius: 6, padding: '0 5px', boxShadow: `1.5px 1.5px 0 ${INK}`, whiteSpace: 'nowrap', verticalAlign: 'middle', textTransform: 'uppercase' }}>
      🏆 {curto ? s.curto : tr(s.nome[0], s.nome[1])}
    </span>
  )
}
/** o selo de uma conta (lê o cache; só aparece com a trava ligada) */
export function SeloDivDaConta({ uid, curto, size }: { uid?: string | null; curto?: boolean; size?: number }) {
  const d = useDivSegundaDado()
  const div = d ? seloDivDeUid(uid) : 0
  return div ? <SeloDiv div={div} curto={curto} size={size} /> : null
}

// ── 😂 frases prontas (o banco sorteia o número 0–7; PT e EN na mesma posição) ───────────────────────────────
export const FRASES_ZOEIRA: Record<'zoar' | 'parabens' | 'respeito', [string, string][]> = {
  zoar: [
    ['Caiu de série e ainda vem falar comigo? 😂', 'Relegated and still talking to me? 😂'],
    ['Pode desfazer a mala, você vai ficar um tempinho aí embaixo.', 'Unpack your bags, you’ll be down there a while.'],
    ['Rebaixado! O elenco já pediu outro técnico. 📉', 'Relegated! The squad already asked for a new coach. 📉'],
    ['Essa série combina mais com você, viu?', 'This division suits you better, you know?'],
    ['Eu avisei que era muita areia pro seu caminhãozinho. 🚚', 'I told you it was too much for you. 🚚'],
    ['Liga não, segunda que vem você tenta de novo. 🤭', 'Don’t worry, next Monday you try again. 🤭'],
    ['Caiu igual leilão de perna-de-pau. 😂', 'Dropped like a bad auction. 😂'],
    ['A torcida pediu pra eu te zoar. Missão cumprida.', 'The fans asked me to tease you. Mission complete.'],
  ],
  parabens: [
    ['Subiu, hein! Agora aguenta o tranco. 👏', 'Promoted! Now handle the pressure. 👏'],
    ['Parabéns pelo acesso, técnico! 🚀', 'Congrats on the promotion, coach! 🚀'],
    ['Tá voando! Me espera lá em cima.', 'You’re flying! Wait for me up there.'],
    ['Acesso merecido. Agora não vai cair, hein!', 'Well-deserved promotion. Don’t drop now!'],
    ['Subiu de elevador! 🛗', 'Took the elevator up! 🛗'],
    ['Gostei de ver. A série de cima que se cuide.', 'Nice! The division above better watch out.'],
    ['Leilão bom dá nisso. Parabéns! 🔨', 'Good auctions pay off. Congrats! 🔨'],
    ['Respeita o técnico que subiu! 👏👏', 'Respect the coach who got promoted! 👏👏'],
  ],
  respeito: [
    ['Respeito! Campeão da Série A. 👑', 'Respect! Série A champion. 👑'],
    ['O dono do pedaço. 👑', 'The boss of the block. 👑'],
    ['Campeão é campeão. Tiro o chapéu. 🎩', 'A champion is a champion. Hats off. 🎩'],
    ['Essa semana o trono é seu. Aproveita. 👑', 'This week the throne is yours. Enjoy it. 👑'],
    ['A Série A inteira vai querer te derrubar.', 'The whole Série A will want to take you down.'],
    ['Nem reclamo. Merecido. 🏆', 'Can’t even complain. Deserved. 🏆'],
    ['Me ensina a dar lance assim. 🔨', 'Teach me to bid like that. 🔨'],
    ['Lenda da Série A. 👑', 'Série A legend. 👑'],
  ],
}
const fraseDe = (tipo: keyof typeof FRASES_ZOEIRA, n: number) => { const l = FRASES_ZOEIRA[tipo]; const f = l[((n % l.length) + l.length) % l.length]; return tr(f[0], f[1]) }

// zoeira que a PRÓPRIA tela mostra (sem amigo nenhum: é o jogo zoando)
function zoeiraDaTela(div: number, pos: number, mov: string | null): string {
  if (mov === 'cai') return tr(`📉 Rebaixado! O elenco já está procurando outro técnico… brincadeira. Top 4 da ${nomeSerie(div + 1)} e você volta na segunda que vem! 💪`, `📉 Relegated! The squad is already looking for a new coach… just kidding. Top 4 in ${nomeSerie(div + 1)} and you’re back next Monday! 💪`)
  if (mov === 'sai') return tr('😬 Voltou pra Fila. Os 4 que mais pontuarem na Fila nesta semana entram de volta. Dá tempo! ⏳', '😬 Back to the queue. The 4 best scorers in the queue this week get back in. There’s time! ⏳')
  if (mov === 'entra') return tr('🧹 Saiu da Fila! Agora é Várzea: chuteira furada, mas é pirâmide.', '🧹 Out of the queue! Now it’s the Amateur division: worn-out boots, but you’re in.')
  if (div === 1 && pos === 1) return tr('👑 O dono do pedaço! A Série A inteira vai querer te derrubar.', '👑 The boss of the block! The whole Série A will want to take you down.')
  if (div === 1) return tr('🏅 No pódio da elite. Semana que vem é a taça!', '🏅 On the elite podium. Next week it’s the trophy!')
  return tr(`🚀 Subiu! Avisa a ${nomeSerie(div)} que você não volta tão cedo.`, `🚀 Promoted! Tell ${nomeSerie(div)} you won’t be back any time soon.`)
}

// ── 🎁📣 a tela da segunda (home) ─────────────────────────────────────────────────────────────────────────────
function Carta({ c }: { c: string }) {
  const lenda = c === 'L', craque = c === 'K'
  return (
    <div style={{ width: 62, height: 86, border: `3px solid ${INK}`, borderRadius: 10, boxShadow: `2px 2px 0 ${INK}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: lenda ? 'linear-gradient(#FFD84D,#D99A00)' : craque ? 'linear-gradient(#E9DDFF,#B9A2F0)' : 'linear-gradient(#fff,#E9E2D0)', ...OSW, fontSize: 11 }}>
      <span style={{ fontSize: 26, color: RED }}>{lenda ? '👑' : craque ? '⭐' : '?'}</span>
      {lenda ? tr('LENDA', 'LEGEND') : craque ? tr('CRAQUE', 'STAR') : tr('SURPRESA', 'SURPRISE')}
    </div>
  )
}
export function DivSegundaHome({ onRanking }: { onRanking?: () => void }) {
  const d = useDivSegundaDado()
  const [, force] = useState(0)
  const eu = d?.eu
  const chave = d?.semana ? `div-segunda-${d.semana}` : ''
  const temTela = !!eu && (eu.premio || eu.mov === 'cai' || eu.mov === 'sai')
  const zoeiras = d?.zoeiras ?? []
  const chaveZ = d?.semana ? `div-zoeira-${d.semana}-${zoeiras.length}` : ''
  if (!d || !d.semana) return null
  const fechar = () => { fechaAviso(chave); void supabase.rpc('esc_div_visto', { p_semana: d.semana }).then(() => {}, () => {}); force(n => n + 1) }
  const fecharZ = () => { fechaAviso(chaveZ); void supabase.rpc('esc_div_zoeira_vista').then(() => {}, () => {}); force(n => n + 1) }
  const mostraTela = temTela && !eu!.visto && !avisoFechado(chave)
  const mostraZ = !mostraTela && zoeiras.length > 0 && !avisoFechado(chaveZ)
  if (!mostraTela && !mostraZ) return null
  const caixa: React.CSSProperties = { width: '100%', maxWidth: 420, background: CREME, color: INK, border: `4px solid ${INK}`, borderRadius: 22, boxShadow: `6px 6px 0 ${INK}`, padding: '20px 16px 16px', textAlign: 'center', position: 'relative', boxSizing: 'border-box', maxHeight: '92vh', overflowY: 'auto' }
  const titulo = (txt: string, bg: string, fg = '#fff') => <div style={{ ...OSW, display: 'inline-block', fontSize: 22, textTransform: 'uppercase', background: bg, color: fg, border: `3px solid ${INK}`, borderRadius: 12, boxShadow: `3px 3px 0 ${INK}`, padding: '4px 14px', margin: '2px 0 8px' }}>{txt}</div>
  const roxo = (txt: string) => <div style={{ background: ROXO, color: '#fff', border: `3px solid ${INK}`, borderRadius: 12, padding: '8px 10px', fontWeight: 800, fontSize: 14, lineHeight: 1.35, margin: '10px 0' }}>{txt}</div>
  const botao = (txt: string, fn: () => void, bg = GREEN) => <button onClick={fn} style={{ ...OSW, display: 'block', width: '100%', fontSize: 17, textTransform: 'uppercase', background: bg, color: bg === GOLD ? INK : '#fff', border: `3px solid ${INK}`, borderRadius: 12, boxShadow: `3px 3px 0 ${INK}`, padding: '10px', cursor: 'pointer', marginTop: 8 }}>{txt}</button>
  const x = (fn: () => void) => <button onClick={fn} aria-label={tr('Fechar', 'Close')} style={{ position: 'absolute', right: 10, top: 8, background: 'none', border: 'none', ...OSW, fontSize: 20, cursor: 'pointer', color: INK }}>✕</button>
  let corpo: React.ReactNode
  if (mostraTela && eu) {
    const { div, pos, mov } = eu
    const moedas = eu.premio ? moedasDaDiv(mov === 'entra' ? 6 : div, pos, eu.dobro) : 0
    const campeao = pos === 1
    const cab = mov === 'cai' ? titulo(`⬇️ ${tr('Você caiu pra', 'You dropped to')} ${nomeSerie(div + 1)}`, RED)
      : mov === 'sai' ? titulo(`😬 ${tr('Você voltou pra Fila', 'Back to the queue')}`, RED)
      : div === 6 || mov === 'entra' ? titulo(`${campeao ? '🏆 ' + tr('Campeão da Fila', 'Queue champion') : `🎟️ ${pos}º ${tr('da Fila', 'in the queue')}`}`, '#6B6B6B')
      : campeao ? titulo(`🏆 ${tr('Campeão da', 'Champion of')} ${nomeSerie(div)}`, div === 1 ? INK : GREEN, div === 1 ? GOLD : '#fff')
      : titulo(`${pos === 2 ? '🥈' : pos === 3 ? '🥉' : '🏅'} ${pos}º ${tr('da', 'in')} ${nomeSerie(div)}`, ROXO)
    const linhaMov = mov === 'sobe' ? `⬆️ ${tr('Você subiu pra', 'You were promoted to')} ${nomeSerie(div - 1)}!`
      : mov === 'entra' ? `🎉 ${tr('Você entrou na Várzea!', 'You joined the Amateur division!')}`
      : mov === 'cai' ? `${nomeSerie(div)} → ${nomeSerie(div + 1)}` : mov === 'sai' ? `${tr('Várzea', 'Amateur')} → ${tr('Fila', 'Queue')}` : ''
    const cartas = (eu.cartas ?? '').split('').filter(Boolean)
    corpo = <div style={caixa}>
      {x(fechar)}
      {cab}
      {linhaMov && <div style={{ ...OSW, fontSize: 17, color: mov === 'cai' || mov === 'sai' ? RED : GREEN }}>{linhaMov}</div>}
      {eu.premio && <>
        <p style={{ ...OSW, fontSize: 11, letterSpacing: '.18em', color: ROXO, margin: '10px 0 6px' }}>{tr('SEU PRÊMIO DA SEMANA', 'YOUR PRIZE THIS WEEK')}</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 6, flexWrap: 'wrap' }}>
          {cartas.map((c, i) => <Carta key={i} c={c} />)}
          {moedas > 0 && <div style={{ width: 62, height: 86, border: `3px solid ${INK}`, borderRadius: 10, boxShadow: `2px 2px 0 ${INK}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(#FFF4CC,#FFC400)', ...OSW, fontSize: 15 }}><span style={{ fontSize: 24 }}>🪙</span>{moedas}</div>}
        </div>
        {moedas > 0 && <p style={{ fontSize: 12, fontWeight: 700, margin: '6px 0 0' }}>{tr(`🪙 As ${moedas} moedas caem sozinhas na próxima carreira que você abrir.`, `🪙 The ${moedas} coins land in the next career you open.`)}</p>}
        {campeao && <div style={{ background: '#fff', border: `3px solid ${INK}`, borderRadius: 12, padding: '7px 8px', fontWeight: 800, fontSize: 13, marginTop: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, flexWrap: 'wrap' }}>🏷️ {tr('Ganhou o selo', 'You earned the badge')} <SeloDiv div={mov === 'entra' ? 6 : div} /> {tr('por 1 semana', 'for 1 week')}</div>}
        {!eu.dobro && <div style={{ background: '#fff', border: `3px solid ${INK}`, borderRadius: 12, padding: '6px 8px', fontWeight: 700, fontSize: 12, marginTop: 8 }}>⭐ {tr('Com plano seriam o dobro de cartas e de moedas', 'With a plan you’d get double cards and coins')}</div>}
        {eu.mais && <div style={{ background: INK, color: GOLD, borderRadius: 12, padding: '6px 8px', fontWeight: 800, fontSize: 12, marginTop: 8 }}>👑 {tr('Dobro + 1 carta extra pelo seu plano', 'Double + 1 extra card from your plan')}</div>}
      </>}
      {roxo(zoeiraDaTela(div, pos, mov))}
      {eu.premio && cartas.length > 0 ? botao(tr('Abrir as cartas', 'Open the cards'), fechar)
        : eu.premio ? botao(tr('Pegar as moedas', 'Get the coins'), fechar)
        : botao(tr('Bora pra uma sala', 'Let’s play a room'), () => { fechar(); onRanking?.() })}
    </div>
  } else {
    corpo = <div style={caixa}>
      {x(fecharZ)}
      {titulo(`😂 ${tr('Zoeira da segunda', 'Monday banter')}`, ROXO)}
      {zoeiras.map((z, i) => (
        <div key={i} style={{ background: '#F3ECFF', border: `3px solid ${INK}`, borderRadius: 12, padding: '8px 10px', textAlign: 'left', fontWeight: 700, fontSize: 13.5, margin: '8px 0' }}>
          {z.tipo === 'zoar' ? '😂' : z.tipo === 'parabens' ? '👏' : '👑'} <b>{z.nome}</b> {z.tipo === 'zoar' ? tr('te zoou:', 'teased you:') : tr('mandou:', 'sent:')}<br />“{fraseDe(z.tipo, z.frase)}”
        </div>
      ))}
      {botao(tr('Fechar', 'Close'), fecharZ)}
    </div>
  }
  return createPortal(
    <div role="dialog" aria-modal="true" style={{ position: 'fixed', inset: 0, zIndex: 100030, background: 'rgba(8,6,3,.62)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>{corpo}</div>,
    document.body,
  )
}

// ── 😂 amigos que se mexeram na segunda (aba Amigos) ───────────────────────────────────────────────────────────
export function DivAmigosSegunda() {
  const d = useDivSegundaDado()
  const [enviado, setEnviado] = useState<Record<string, string>>({})
  const lista = d?.amigos ?? []
  if (!d || lista.length === 0) return null
  const mandar = async (uid: string, tipo: 'zoar' | 'parabens' | 'respeito') => {
    setEnviado(e => ({ ...e, [uid]: '…' }))
    const { data } = await supabase.rpc('esc_div_zoar', { p_para: uid, p_tipo: tipo })
    setEnviado(e => ({ ...e, [uid]: data ? tr('✅ mandado', '✅ sent') : tr('já foi', 'already sent') }))
  }
  return (
    <div style={{ background: '#fff', color: INK, border: `3px solid ${INK}`, borderRadius: 14, boxShadow: `3px 3px 0 ${INK}`, padding: 10, marginBottom: 10 }}>
      <p style={{ ...OSW, margin: '0 0 6px', fontSize: 14, textTransform: 'uppercase' }}>📣 {tr('Seus amigos no Ranking desta segunda', 'Your friends in this Monday’s Ranking')}</p>
      {lista.map(a => {
        const campeaoA = a.div === 1 && a.pos === 1 && !a.mov
        const tipo: 'zoar' | 'parabens' | 'respeito' = a.mov === 'cai' || a.mov === 'sai' ? 'zoar' : campeaoA ? 'respeito' : 'parabens'
        const txt = a.mov === 'sobe' ? tr(`subiu pra ${nomeSerie(a.div - 1)} 🚀`, `was promoted to ${nomeSerie(a.div - 1)} 🚀`)
          : a.mov === 'cai' ? tr(`caiu pra ${nomeSerie(a.div + 1)} 😂`, `dropped to ${nomeSerie(a.div + 1)} 😂`)
          : a.mov === 'sai' ? tr('voltou pra Fila 😂', 'went back to the queue 😂')
          : a.mov === 'entra' ? tr('entrou na Várzea 🎉', 'joined the Amateur division 🎉')
          : tr('é campeão da Série A 👑', 'is the Série A champion 👑')
        const ja = a.mandei || !!enviado[a.uid]
        return (
          <div key={a.uid} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 0', borderTop: '1px dashed #d8ccaa', fontSize: 13, fontWeight: 700 }}>
            <span>{a.mov === 'cai' || a.mov === 'sai' ? '⬇️' : campeaoA ? '🏆' : '⬆️'}</span>
            <span style={{ flex: 1, minWidth: 0 }}><b>{a.nome}</b> {txt}</span>
            {ja ? <span style={{ fontSize: 11, color: '#777', fontWeight: 800, whiteSpace: 'nowrap' }}>{enviado[a.uid] || tr('✅ mandado', '✅ sent')}</span>
              : <button onClick={() => void mandar(a.uid, tipo)} style={{ ...OSW, fontSize: 12, background: GOLD, color: INK, border: `2px solid ${INK}`, borderRadius: 9, padding: '4px 8px', cursor: 'pointer', whiteSpace: 'nowrap' }}>
                {tipo === 'zoar' ? `😂 ${tr('Zoar', 'Tease')}` : tipo === 'respeito' ? `👑 ${tr('Respeito', 'Respect')}` : `👏 ${tr('Parabéns', 'Congrats')}`}
              </button>}
          </div>
        )
      })}
      <p style={{ fontSize: 10.5, fontWeight: 700, color: '#777', margin: '4px 0 0' }}>{tr('O botão manda uma frase pronta (sorteada). 1 por amigo por semana.', 'The button sends a ready-made line (random). 1 per friend per week.')}</p>
    </div>
  )
}

// ── 🏆 taças do Ranking no perfil ───────────────────────────────────────────────────────────────────────────
export function TacasRanking({ uid }: { uid: string }) {
  const on = useDivSegunda()
  const [t, setT] = useState<Record<string, number> | null>(null)
  useEffect(() => {
    if (!on) return
    let vivo = true
    supabase.rpc('esc_div_tacas', { p_uid: uid }).then(({ data }) => { if (vivo) setT((data ?? {}) as Record<string, number>) }, () => {})
    return () => { vivo = false }
  }, [on, uid])
  if (!on || !t) return null
  const itens = [1, 2, 3, 4, 5, 6].filter(n => (t[String(n)] ?? 0) > 0)
  return (
    <div style={{ background: '#fff', color: INK, border: `3px solid ${INK}`, borderRadius: 14, padding: 10, marginTop: 10 }}>
      <p style={{ ...OSW, margin: '0 0 6px', fontSize: 14, textTransform: 'uppercase' }}>🏆 {tr('Ranking Online · divisões', 'Online Ranking · divisions')}</p>
      {itens.length === 0
        ? <p style={{ fontSize: 12, fontWeight: 700, color: '#777', margin: 0 }}>{tr('Ainda sem taça de série no Ranking. Termina a semana em 1º da sua série!', 'No division trophy in the Ranking yet. Finish the week 1st in your division!')}</p>
        : <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {itens.map(n => (
            <span key={n} style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontWeight: 800, fontSize: 12.5, color: INK, background: CREME, border: `2px solid ${INK}`, borderRadius: 9, padding: '4px 8px' }}>
              <SeloDiv div={n} /> {tr('campeão', 'champion')} ×{t[String(n)]}
            </span>
          ))}
        </div>}
      <p style={{ fontSize: 10, color: '#777', fontWeight: 700, margin: '6px 0 0' }}>{tr('Taças do Ranking por divisões das salas online (não é a Série A da carreira).', 'Trophies from the online rooms Ranking divisions (not the career Série A).')}</p>
    </div>
  )
}
