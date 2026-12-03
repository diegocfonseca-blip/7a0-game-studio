// ─── 🐤 TUITER LEGENDS (03/12) ─────────────────────────────────────────────────────────────────────────────────────────
// Ideia do Diego (usuários criando Instagram dos clubes, tipo o Sowest City): uma rede GERAL do jogo, dentro do 📱 celular do
// presidente. Mockups aprovados: `scripts/mockups/tuiter-legends.png` + `tuiter-onde-fica.png` (B, o celular).
// Decisões dele: SEM aba de rivais (o rival ganha 🔥 do lado do nome) · amigos = os de hoje (aba 👥 Amigos) · quem tem conta
// escreve o próprio post · posts automáticos variados (títulos, lanterna, plano novo, escudo/mascote/tema, clã novo, pódio
// da semana de técnicos e de clãs). Os comentários da torcida (FÃ/HATER) são BOTS, sempre marcados, montados AQUI no aparelho
// (preso na chave do post: todo mundo vê os mesmos) — não custam nada no banco.
// Banco: `docs/sql/tuiter-legends-20261203.sql` (esc_tuiter_feed / esc_tuitar_legends / esc_tuiter_reagir). Leitura SÓ com o
// celular aberto (a cada 60 s) e uma conferida de novidades a cada 5 min com a aba visível — nada de canal (regra do tráfego).
// 🔒 Nasce só na conta do Diego: `TUITER_LEGENDS_GERAL = true` libera pra todos.
import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import { createPortal } from 'react-dom'
import { supabase } from '../lib/supabase'
import { tr } from './lang'
import { Escudo } from './escudos'
import { useMeuRival, abrePerfilSolto } from './amigos'

export const TUITER_LEGENDS_GERAL = false
const TUITER_TESTERS = new Set(['diego.c.fonseca@gmail.com'])

const INK = '#0C0C0C', GOLD = '#FFC400', GREEN = '#1B7A3D', RED = '#C2452F'
const OSW: CSSProperties = { fontFamily: 'Oswald, sans-serif', fontWeight: 800, textTransform: 'uppercase' }
const VISTO = 'esc-tuiter-visto' // até quando eu já li (pra bolinha vermelha) — por aparelho

export type TuiterItem = {
  k: string; tipo: 'manual' | 'titulo' | 'mico' | 'compra' | 'cla_novo' | 'podio' | 'cla_podio'
  uid: string | null; nome: string; texto: string | null; dados: Record<string, unknown>; em: string
  reacoes: Record<string, number>; minhas: string[]
}

// ── quem pode ver (por enquanto só o Diego) ──
function useTuiterLiberado(): { on: boolean; uid: string | null } {
  const [st, setSt] = useState<{ on: boolean; uid: string | null }>({ on: TUITER_LEGENDS_GERAL, uid: null })
  useEffect(() => {
    if (devBancada()) { setSt({ on: true, uid: 'bancada' }); return }
    const aplica = (email?: string | null, uid?: string | null) => setSt({ on: !!uid && (TUITER_LEGENDS_GERAL || (!!email && TUITER_TESTERS.has(email.toLowerCase()))), uid: uid ?? null })
    supabase.auth.getSession().then(({ data }) => aplica(data.session?.user?.email, data.session?.user?.id), () => {})
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => aplica(s?.user?.email, s?.user?.id))
    return () => sub.subscription.unsubscribe()
  }, [])
  return st
}

// ── sorteio preso na chave do post (todo aparelho vê a mesma torcida) ──
function semente(k: string): () => number {
  let h = 2166136261
  for (let i = 0; i < k.length; i++) { h ^= k.charCodeAt(i); h = Math.imul(h, 16777619) }
  return () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return ((h >>> 0) % 100000) / 100000 }
}
const pega = <T,>(r: () => number, l: T[]): T => l[Math.floor(r() * l.length) % l.length]

const n = (v: unknown) => (typeof v === 'number' ? v : Number(v) || 0)
const s = (v: unknown) => (typeof v === 'string' ? v : '')

const PRODUTO: Record<string, { pt: string; en: string; ico: string; cor: string }> = {
  craque: { pt: 'Agora somos ⭐ CRAQUE! Bora subir de nível.', en: 'We are ⭐ CRAQUE now! Leveling up.', ico: '⭐', cor: '#E9ECF2' },
  lenda: { pt: 'Viramos 👑 LENDA. O clube tá em outro patamar.', en: 'We became 👑 LENDA. A whole new level.', ico: '👑', cor: '#FFE27A' },
  batismo: { pt: 'Clube BATIZADO! 🖋 Escudo, mascote e manto oficiais.', en: 'Club CHRISTENED! 🖋 Official crest, mascot and kit.', ico: '🖋', cor: '#FFE27A' },
  fundador: { pt: 'Somos FUNDADORES do Leilão Legends. 🖋 História.', en: 'We are FOUNDERS of Leilão Legends. 🖋 History.', ico: '🖋', cor: '#FFD24A' },
  escudo_clube: { pt: 'Escudo novo no peito! 🛡️ Que tal?', en: 'New crest on the chest! 🛡️ Thoughts?', ico: '🛡️', cor: '#DDF2E3' },
  tema_coracao: { pt: 'Sala com a cara do time do coração ❤️', en: 'Room now in our heart club colors ❤️', ico: '❤️', cor: '#FDE3DE' },
  tema_clube: { pt: 'Tema novo na sala, com as nossas cores 🎨', en: 'New room theme in our colors 🎨', ico: '🎨', cor: '#EDE3FF' },
  manto_camisa: { pt: 'Camisa nova saindo do forno 🎽', en: 'Fresh new kit 🎽', ico: '🎽', cor: '#DDF2E3' },
  peca_presidente: { pt: 'Presidente de visual novo 🧑‍💼 Chique demais.', en: 'President got a new look 🧑‍💼', ico: '🧑‍💼', cor: '#EDE3FF' },
}

// o que o post DIZ e quem fala (o clube ou O Martelo)
function montaPost(it: TuiterItem): { autor: string; voz: 'clube' | 'martelo'; texto: string; card?: { ico: string; titulo: string; linha?: string; fundo: string } } {
  const d = it.dados
  switch (it.tipo) {
    case 'manual': return { autor: it.nome, voz: 'clube', texto: it.texto ?? '' }
    case 'titulo': {
      const r = semente(it.k)
      const t = pega(r, [tr('É CAMPEÃO! 🏆 Obrigado, torcida!', 'CHAMPIONS! 🏆 Thank you, fans!'), tr('Taça na galeria. 🏆 Respeita!', 'Trophy in the cabinet. 🏆 Respect!'),
        tr('Ninguém segurou a gente. CAMPEÃO! 🏆', 'Nobody could stop us. CHAMPIONS! 🏆'), tr('Mais uma liga pra conta. 🏆😎', 'One more league for the books. 🏆😎')])
      const art = s(d.artilheiro) ? tr(`artilheiro: ${s(d.artilheiro)} (${n(d.gols)} ⚽)`, `top scorer: ${s(d.artilheiro)} (${n(d.gols)} ⚽)`) : ''
      return { autor: it.nome, voz: 'clube', texto: t, card: { ico: '🏆', titulo: tr(`Campeão da liga · T${n(d.temporada) || 1}`, `League champion · S${n(d.temporada) || 1}`), linha: [art, s(d.vice) ? tr(`vice: ${s(d.vice)}`, `runner-up: ${s(d.vice)}`) : ''].filter(Boolean).join(' · '), fundo: 'linear-gradient(135deg,#FFE27A,#FFC400)' } }
    }
    case 'mico': {
      const r = semente(it.k)
      return { autor: 'O Martelo', voz: 'martelo', texto: pega(r, [
        tr(`${it.nome} fechou a liga na LANTERNA. 🤡 Campeão foi o ${s(d.campeao)}.`, `${it.nome} finished LAST. 🤡 ${s(d.campeao)} took the title.`),
        tr(`Alguém avisa o ${it.nome} que a temporada acabou? Último lugar. 🔦`, `Someone tell ${it.nome} the season is over? Dead last. 🔦`),
        tr(`Lanterna da rodada: ${it.nome}. A torcida pede explicações. 🤡`, `Bottom of the table: ${it.nome}. Fans want answers. 🤡`)]),
        card: { ico: '🔦', titulo: tr('Lanterna da liga', 'Last place'), linha: tr(`campeão: ${s(d.campeao)}`, `champion: ${s(d.campeao)}`), fundo: '#FDE3DE' } }
    }
    case 'compra': {
      const p = PRODUTO[s(d.produto)] ?? { pt: 'Novidade no clube!', en: 'Club news!', ico: '✨', cor: '#fff' }
      return { autor: it.nome, voz: 'clube', texto: tr(p.pt, p.en), card: { ico: p.ico, titulo: tr('Novidade no clube', 'Club news'), linha: it.nome, fundo: p.cor } }
    }
    case 'cla_novo': return { autor: it.nome, voz: 'clube', texto: tr(`Nasce o clã ${s(d.cla)}! ⚔️ Quem vem junto?`, `Clan ${s(d.cla)} is born! ⚔️ Who's in?`), card: { ico: s(d.emblema) || '⚔️', titulo: tr('Clã novo', 'New clan'), linha: s(d.cla), fundo: '#EDE3FF' } }
    case 'podio': {
      const pos = n(d.pos), med = pos === 1 ? '🥇' : pos === 2 ? '🥈' : '🥉'
      return { autor: 'O Martelo', voz: 'martelo', texto: tr(`${med} ${it.nome} fechou a semana em ${pos}º no ranking dos técnicos, com ${n(d.titulos)} títulos.`, `${med} ${it.nome} closed the week #${pos} among managers, with ${n(d.titulos)} titles.`), card: { ico: med, titulo: tr(`Pódio da semana · ${pos}º`, `Weekly podium · #${pos}`), linha: it.nome, fundo: '#FFF7D6' } }
    }
    case 'cla_podio': {
      const pos = n(d.pos), med = pos === 1 ? '🥇' : pos === 2 ? '🥈' : '🥉'
      return { autor: 'O Martelo', voz: 'martelo', texto: tr(`${med} O clã ${it.nome} terminou a semana em ${pos}º (${n(d.titulos)} títulos). ⚔️`, `${med} Clan ${it.nome} finished the week #${pos} (${n(d.titulos)} titles). ⚔️`), card: { ico: s(d.emblema) || '⚔️', titulo: tr(`Clãs da semana · ${pos}º`, `Clans of the week · #${pos}`), linha: it.nome, fundo: '#EDE3FF' } }
    }
  }
}

// ── 🤖 TORCIDA BOT: 3 a 5 comentários por post, FÃ ou HATER, sempre marcados ──
const BOT_FA = ['torcedor_raiz', 'vovo_arquibancada', 'fiel_desde_88', 'arquibancada_viva', 'menino_da_geral', 'socio_de_coracao', 'bandeirao_oficial', 'tia_do_cachorro_quente']
const BOT_HATER = ['secador_oficial', 'zueira_fc', 'corneteiro_mor', 'rei_da_resenha', 'bola_murcha', 'chato_da_firma', 'tiozao_do_zap']
const FALA: Record<string, { fa: [string, string][]; hater: [string, string][] }> = {
  titulo: {
    fa: [['Que time! Ano que vem tem mais 🏆', 'What a team! More next year 🏆'], ['Chorei aqui na arquibancada 😭💛', 'Crying in the stands 😭💛'], ['Esse elenco foi montado com carinho', 'This squad was built with love'], ['Respeita a camisa! 🔥', 'Respect the shirt! 🔥'], ['O presidente acertou em tudo no leilão', 'The president nailed every bid']],
    hater: [['Campeão contra bot também né 🤡', 'Champion against bots, sure 🤡'], ['Comprou o título no leilão, sem graça', 'Bought the title at auction, boring'], ['Quero ver repetir a dose', 'Let’s see them do it again'], ['Sorte de principiante', 'Beginner’s luck'], ['Até meu avô ganhava com esse time', 'Even my grandpa would win with this team']],
  },
  mico: {
    fa: [['Fase ruim, mas a gente não abandona 💪', 'Tough spell, but we never quit 💪'], ['Ano que vem é outro campeonato', 'Next year is another story']],
    hater: [['Lanterna com estilo 🔦😂', 'Last place in style 🔦😂'], ['Gastou tudo no goleiro e esqueceu o resto', 'Spent it all on the keeper and forgot the rest'], ['Rebaixamento pra várzea JÁ', 'Relegation to the pickup league NOW'], ['O leilão desse aí foi um crime', 'That auction was a crime']],
  },
  compra: {
    fa: [['Ficou lindo demais! 😍', 'Looks amazing! 😍'], ['Clube grande é outra coisa', 'A big club is something else'], ['Investimento de quem quer taça', 'That’s how you chase trophies']],
    hater: [['Dinheiro não compra título 💸', 'Money can’t buy titles 💸'], ['Muito visual, pouco futebol', 'All looks, no football'], ['Agora tem que ganhar, hein', 'Now you have to win, huh']],
  },
  cla: {
    fa: [['Tô dentro! ⚔️', 'I’m in! ⚔️'], ['Clã forte, vai dar trabalho', 'Strong clan, watch out']],
    hater: [['Mais um clã que vai sumir em uma semana', 'Another clan gone in a week'], ['Clã de um homem só 😂', 'One-man clan 😂']],
  },
  podio: {
    fa: [['Monstro da semana! 🔥', 'Beast of the week! 🔥'], ['Esse técnico não para', 'This manager never stops']],
    hater: [['Não tem vida social, só pode', 'No social life, clearly'], ['Semana que vem cai', 'He’ll drop next week']],
  },
  manual: {
    fa: [['Falou tudo! 👏', 'Well said! 👏'], ['Vamo que vamo 💪', 'Let’s go 💪'], ['Esse presidente fala o que a torcida pensa', 'This president speaks for the fans']],
    hater: [['Fala muito e ganha pouco 🤡', 'Talks a lot, wins little 🤡'], ['Print pra cobrar depois 📸', 'Screenshotting this for later 📸'], ['Ninguém perguntou', 'Nobody asked']],
  },
}
type Comentario = { bot: string; lado: 'fa' | 'hater'; texto: string }
function torcidaDoPost(it: TuiterItem): Comentario[] {
  const r = semente(it.k + '#torcida')
  const grupo = it.tipo === 'titulo' ? 'titulo' : it.tipo === 'mico' ? 'mico' : it.tipo === 'compra' ? 'compra' : it.tipo === 'cla_novo' || it.tipo === 'cla_podio' ? 'cla' : it.tipo === 'podio' ? 'podio' : 'manual'
  const f = FALA[grupo], qtd = 3 + Math.floor(r() * 3), out: Comentario[] = [], usados = new Set<string>()
  for (let i = 0; i < qtd * 3 && out.length < qtd; i++) {
    const lado: 'fa' | 'hater' = (grupo === 'mico' ? r() < 0.35 : r() < 0.6) ? 'fa' : 'hater'
    const [pt, en] = pega(r, f[lado])
    if (usados.has(pt)) continue
    usados.add(pt)
    out.push({ bot: pega(r, lado === 'fa' ? BOT_FA : BOT_HATER), lado, texto: tr(pt, en) })
  }
  return out
}

function quando(iso: string): string {
  const min = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 60000))
  if (min < 1) return tr('agora', 'now')
  if (min < 60) return `${min}min`
  const h = Math.round(min / 60)
  return h < 24 ? `${h}h` : `${Math.round(h / 24)}d`
}

// ── leitura (só com o celular aberto) ──
// 🧪 bancada: `localStorage['esc-tuiter-dev']='1'` liga sem conta e lê `window.__tuiterFake` (nunca toca o banco)
const devBancada = (): boolean => { try { return localStorage.getItem('esc-tuiter-dev') === '1' } catch { return false } }
async function lerFeed(): Promise<TuiterItem[] | null> {
  if (devBancada()) return ((window as unknown as { __tuiterFake?: TuiterItem[] }).__tuiterFake) ?? []
  const { data, error } = await supabase.rpc('esc_tuiter_feed')
  return error || !Array.isArray(data) ? null : (data as TuiterItem[])
}

const EMOJIS = ['❤️', '🔁', '🔥', '🤡', '💸'] as const

function Avatar({ it, size }: { it: TuiterItem; size: number }) {
  const p = montaPost(it)
  const base: CSSProperties = { width: size, height: size, flex: 'none', borderRadius: '50%', border: `2.5px solid ${INK}`, background: '#fff', display: 'grid', placeItems: 'center', overflow: 'hidden' }
  if (p.voz === 'martelo') return <span style={{ ...base, fontSize: size * .5 }}>🔨</span>
  return <span style={base}><Escudo nome={it.nome} size={size - 10} /></span>
}

function Post({ it, rivalUid, aberto, onAbrir, onReagir }: { it: TuiterItem; rivalUid: string | null; aberto: boolean; onAbrir: () => void; onReagir: (e: string) => void }) {
  const p = montaPost(it)
  const torcida = useMemo(() => (aberto ? torcidaDoPost(it) : []), [aberto, it])
  const qtdTorcida = useMemo(() => torcidaDoPost(it).length, [it])
  const rival = !!rivalUid && it.uid === rivalUid && p.voz === 'clube'
  return (
    <div style={{ borderBottom: '2px solid #eee', background: aberto ? '#FFFBEA' : '#fff' }}>
      <div style={{ display: 'flex', gap: 9, padding: '10px 12px' }}>
        <button onClick={() => { if (it.uid && p.voz === 'clube') abrePerfilSolto(it.uid) }} style={{ background: 'none', border: 0, padding: 0, alignSelf: 'flex-start', cursor: it.uid ? 'pointer' : 'default' }}><Avatar it={it} size={40} /></button>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 13.5, lineHeight: 1.2 }}>
            <b>{p.autor}</b>{p.voz === 'martelo' && <span title="oficial" style={{ marginLeft: 4, display: 'inline-block', background: GOLD, border: '1.5px solid #000', borderRadius: '50%', width: 14, height: 14, fontSize: 9, textAlign: 'center', lineHeight: '13px' }}>✓</span>}
            {rival && <span style={{ marginLeft: 5, fontSize: 10.5, fontWeight: 900, color: '#fff', background: '#E8503A', borderRadius: 6, padding: '1px 5px' }}>🔥 {tr('SEU RIVAL', 'YOUR RIVAL')}</span>}
            <span style={{ color: '#888', fontWeight: 600 }}> · {quando(it.em)}</span>
          </div>
          <div onClick={onAbrir} style={{ fontSize: 14, margin: '3px 0 6px', lineHeight: 1.35, cursor: 'pointer', overflowWrap: 'anywhere' }}>{p.texto}</div>
          {p.card && <div onClick={onAbrir} style={{ border: `2.5px solid ${INK}`, borderRadius: 12, padding: '7px 10px', marginBottom: 7, boxShadow: '3px 3px 0 #000', fontSize: 12.5, background: p.card.fundo, cursor: 'pointer' }}>
            <span style={{ ...OSW, fontSize: 14 }}>{p.card.ico} {p.card.titulo}</span>{p.card.linha && <div style={{ fontWeight: 700 }}>{p.card.linha}</div>}
          </div>}
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, fontWeight: 800, color: '#555' }}>
            <button onClick={onAbrir} style={{ background: 'none', border: 0, padding: 0, font: 'inherit', color: 'inherit', cursor: 'pointer' }}>💬 {qtdTorcida}</button>
            {EMOJIS.map(e => {
              const mine = it.minhas.includes(e)
              return <button key={e} onClick={() => onReagir(e)} style={{ background: mine ? '#FFF1B8' : 'none', border: mine ? `1.5px solid ${INK}` : '1.5px solid transparent', borderRadius: 8, padding: '0 4px', font: 'inherit', color: 'inherit', cursor: 'pointer' }}>{e} {it.reacoes[e] ?? 0}</button>
            })}
          </div>
        </div>
      </div>
      {aberto && <div style={{ paddingBottom: 6 }}>
        <div style={{ ...OSW, fontSize: 11.5, color: '#666', padding: '2px 12px 4px 61px' }}>🤖 {tr('Torcida (comentários automáticos)', 'Fans (automatic comments)')}</div>
        {torcida.map((c, i) => <div key={i} style={{ display: 'flex', gap: 7, padding: '5px 12px 5px 61px', fontSize: 12.5 }}>
          <span style={{ width: 26, height: 26, flex: 'none', borderRadius: '50%', border: `2px solid ${INK}`, display: 'grid', placeItems: 'center', fontSize: 13, background: '#fff' }}>{c.lado === 'fa' ? '💛' : '😈'}</span>
          <div><b>@{c.bot}</b> <span style={{ fontSize: 9.5, fontWeight: 900, background: '#eee', borderRadius: 5, padding: '0 4px', color: '#555' }}>BOT</span> <span style={{ fontSize: 10, fontWeight: 900, color: c.lado === 'fa' ? GREEN : RED }}>{c.lado === 'fa' ? tr('FÃ', 'FAN') : 'HATER'}</span><br />{c.texto}</div>
        </div>)}
      </div>}
    </div>
  )
}

function Escrever({ onPostou }: { onPostou: () => void }) {
  const [t, setT] = useState('')
  const [msg, setMsg] = useState<string | null>(null)
  const [ocupado, setOcupado] = useState(false)
  const enviar = async () => {
    if (!t.trim() || ocupado) return
    setOcupado(true); setMsg(null)
    const { data, error } = await supabase.rpc('esc_tuitar_legends', { p_texto: t })
    setOcupado(false)
    const erro = error ? 'rede' : (data as { erro?: string } | null)?.erro
    if (!erro) { setT(''); onPostou(); return }
    setMsg(erro === 'calma' ? tr('Calma! Dá pra postar 1 vez a cada 5 minutos.', 'Easy! One post every 5 minutes.')
      : erro === 'link' ? tr('Sem link no post.', 'No links allowed.')
      : erro === 'palavrao' ? tr('Opa, esse texto não passa. Tira o palavrão.', 'That text isn’t allowed. Remove the swearing.')
      : erro === 'tamanho' ? tr('Até 120 letras.', 'Up to 120 characters.')
      : tr('Não deu pra postar agora. Tenta de novo.', 'Couldn’t post now. Try again.'))
  }
  return (
    <div style={{ padding: '8px 10px', borderBottom: '2px solid #eee' }}>
      <div style={{ display: 'flex', gap: 7, alignItems: 'center' }}>
        <input value={t} maxLength={120} onChange={e => setT(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') void enviar() }}
          placeholder={tr('O que rola no seu clube?', 'What’s up at your club?')}
          style={{ flex: 1, minWidth: 0, border: `2px solid ${INK}`, borderRadius: 10, padding: '7px 9px', fontSize: 13.5, fontFamily: 'inherit' }} />
        <button disabled={ocupado || !t.trim()} onClick={() => void enviar()} style={{ border: `2.5px solid ${INK}`, borderRadius: 10, background: GOLD, boxShadow: '2px 2px 0 #000', fontWeight: 900, fontSize: 12.5, padding: '6px 10px', opacity: ocupado || !t.trim() ? .55 : 1, cursor: 'pointer' }}>{tr('Postar', 'Post')}</button>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10.5, color: '#888', marginTop: 3, fontWeight: 700 }}>
        <span style={{ color: msg ? RED : '#888' }}>{msg ?? tr('Sem link e sem palavrão · 1 post a cada 5 min', 'No links or swearing · 1 post every 5 min')}</span><span>{t.length}/120</span>
      </div>
    </div>
  )
}

function App({ onFechar, meuUid }: { onFechar: () => void; meuUid: string }) {
  const [aba, setAba] = useState<'todos' | 'amigos'>('todos')
  const [itens, setItens] = useState<TuiterItem[] | null | 'erro'>(null)
  const [aberto, setAberto] = useState<string | null>(null)
  const [amigos, setAmigos] = useState<Set<string> | null>(null)
  const rival = useMeuRival()
  const carrega = useCallback(() => { lerFeed().then(f => { setItens(f ?? 'erro'); if (f?.[0]) { try { localStorage.setItem(VISTO, f[0].em) } catch { /* sem aparelho */ } } }, () => setItens('erro')) }, [])
  useEffect(() => {
    carrega()
    const id = window.setInterval(() => { if (!document.hidden) carrega() }, 60_000)
    return () => window.clearInterval(id)
  }, [carrega])
  useEffect(() => {
    if (aba !== 'amigos' || amigos) return
    supabase.rpc('esc_amigos_lista').then(({ data }) => setAmigos(new Set(((data ?? []) as { outro: string; relacao: string }[]).filter(x => x.relacao === 'aceito').map(x => x.outro))), () => setAmigos(new Set()))
  }, [aba, amigos])
  const reagir = async (it: TuiterItem, e: string) => {
    // otimista: muda na hora; o banco confirma
    setItens(l => Array.isArray(l) ? l.map(x => x.k !== it.k ? x : { ...x, minhas: x.minhas.includes(e) ? x.minhas.filter(m => m !== e) : [...x.minhas, e], reacoes: { ...x.reacoes, [e]: Math.max(0, (x.reacoes[e] ?? 0) + (x.minhas.includes(e) ? -1 : 1)) } }) : l)
    await supabase.rpc('esc_tuiter_reagir', { p_post: it.k, p_emoji: e }).then(() => {}, () => {})
  }
  const lista = Array.isArray(itens) ? (aba === 'todos' ? itens : itens.filter(x => x.uid && (x.uid === meuUid || amigos?.has(x.uid)))) : []
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#fff', color: INK, fontFamily: 'Nunito, system-ui, sans-serif' }}>
      <div style={{ background: INK, padding: '26px 12px 9px', display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{ fontSize: 20 }}>🐤</span><span style={{ ...OSW, color: GOLD, fontSize: 18 }}>Tuiter Legends</span>
        <button onClick={onFechar} aria-label={tr('Fechar', 'Close')} style={{ marginLeft: 'auto', background: '#fff', border: `2px solid ${GOLD}`, borderRadius: '50%', width: 28, height: 28, fontWeight: 900, cursor: 'pointer' }}>✕</button>
      </div>
      <div style={{ display: 'flex', borderBottom: '2px solid #eee' }}>
        {(['todos', 'amigos'] as const).map(a => <button key={a} onClick={() => setAba(a)} style={{ flex: 1, background: 'none', border: 0, borderBottom: aba === a ? `3px solid ${GOLD}` : '3px solid transparent', padding: '8px 0', fontWeight: 900, fontSize: 13, color: aba === a ? INK : '#888', cursor: 'pointer' }}>{a === 'todos' ? tr('Todos', 'All') : `👥 ${tr('Amigos', 'Friends')}`}</button>)}
      </div>
      <Escrever onPostou={carrega} />
      <div style={{ flex: 1, overflowY: 'auto' }}>
        {itens === null && <p style={{ textAlign: 'center', padding: 20, color: '#888', fontWeight: 700 }}>{tr('Carregando…', 'Loading…')}</p>}
        {itens === 'erro' && <p style={{ textAlign: 'center', padding: 20, color: RED, fontWeight: 700 }}>{tr('Não deu pra carregar agora.', 'Couldn’t load right now.')} <button onClick={carrega} style={{ fontWeight: 900 }}>{tr('Tentar de novo', 'Try again')}</button></p>}
        {Array.isArray(itens) && !lista.length && <p style={{ textAlign: 'center', padding: 20, color: '#888', fontWeight: 700 }}>{aba === 'amigos' ? tr('Seus amigos ainda não postaram nada por aqui.', 'Your friends haven’t posted yet.') : tr('Nada por aqui ainda.', 'Nothing here yet.')}</p>}
        {lista.map(it => <Post key={it.k} it={it} rivalUid={rival?.uid ?? null} aberto={aberto === it.k} onAbrir={() => setAberto(a => a === it.k ? null : it.k)} onReagir={e => void reagir(it, e)} />)}
      </div>
    </div>
  )
}

// ── 📱 o celular do presidente: botão no canto + celular que sobe com o app ──
const TELAS_COM_CELULAR = new Set(['intro', 'lobby', 'setup', 'end', 'album', 'ranking'])
export function CelularTuiter({ tela }: { tela: string }) {
  const { on, uid } = useTuiterLiberado()
  const [aberto, setAberto] = useState(false)
  const [novos, setNovos] = useState(0)
  const largo = useLargura() >= 900
  const ultimo = useRef(0)
  // 🔴 bolinha: confere a cada 5 min (só com a aba visível e o celular fechado)
  useEffect(() => {
    if (!on || aberto) return
    const confere = () => {
      if (document.hidden || Date.now() - ultimo.current < 4 * 60_000) return
      ultimo.current = Date.now()
      lerFeed().then(f => {
        if (!f) return
        let visto = 0; try { visto = Date.parse(localStorage.getItem(VISTO) || '') || 0 } catch { /* sem aparelho */ }
        setNovos(f.filter(x => Date.parse(x.em) > visto).length)
      }, () => {})
    }
    confere()
    const id = window.setInterval(confere, 5 * 60_000)
    return () => window.clearInterval(id)
  }, [on, aberto])
  if (!on || !uid || !TELAS_COM_CELULAR.has(tela)) return null
  const tamPhone: CSSProperties = largo ? { right: 24, bottom: 20, width: 340, height: 'min(680px, calc(100vh - 40px))' } : { left: '50%', transform: 'translateX(-50%)', bottom: 10, width: 'min(360px, calc(100vw - 24px))', height: 'min(700px, calc(100vh - 24px))' }
  return createPortal(<>
    {!aberto && <button onClick={() => { setAberto(true); setNovos(0) }} aria-label="Tuiter Legends"
      style={{ position: 'fixed', right: 14, bottom: 18, zIndex: 9000, width: 58, height: 58, borderRadius: 17, background: INK, border: `3px solid ${GOLD}`, boxShadow: '4px 4px 0 #000', fontSize: 27, cursor: 'pointer', display: 'grid', placeItems: 'center' }}>
      📱{novos > 0 && <span style={{ position: 'absolute', top: -8, right: -8, background: '#E8503A', color: '#fff', borderRadius: 999, fontSize: 11.5, fontWeight: 900, padding: '1px 6px', border: '2px solid #000' }}>{novos > 9 ? '9+' : novos}</span>}
    </button>}
    {aberto && <>
      {!largo && <div onClick={() => setAberto(false)} style={{ position: 'fixed', inset: 0, background: 'rgba(12,12,12,.55)', zIndex: 9000 }} />}
      <div style={{ position: 'fixed', zIndex: 9001, background: INK, borderRadius: 34, padding: 9, boxShadow: '6px 6px 0 #000', border: '3px solid #333', ...tamPhone }}>
        <div style={{ position: 'absolute', left: '50%', transform: 'translateX(-50%)', top: 9, width: 84, height: 16, background: INK, borderRadius: '0 0 11px 11px', zIndex: 2 }} />
        <div style={{ borderRadius: 26, overflow: 'hidden', height: '100%' }}><App onFechar={() => setAberto(false)} meuUid={uid} /></div>
      </div>
    </>}
  </>, document.body)
}

function useLargura(): number {
  const [w, setW] = useState(() => (typeof window === 'undefined' ? 400 : window.innerWidth))
  useEffect(() => { const h = () => setW(window.innerWidth); window.addEventListener('resize', h); return () => window.removeEventListener('resize', h) }, [])
  return w
}
