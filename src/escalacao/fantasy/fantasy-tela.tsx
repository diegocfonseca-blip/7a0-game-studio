// 🔨 LEILÃO FANTASY — as telas (11/12, mockup aprovado scripts/mockups/leilao-fantasy.png; só Diego + Futpoint por enquanto).
// Uma página cheia por cima do lobby (como as outras páginas próprias): lista de ligas → sala de espera → leilão de largada →
// a liga (Meu time · Mercado · Tabela · Ao vivo · Pontos) + a revelação dos envelopes quando a pessoa entra depois das 20h50.
// Tudo vem do banco (migration 20261211080000_leilao_fantasy.sql); a rodada do dia é calculada 1× pela função `fantasy-rodada`.
// Tráfego: o painel é lido ao abrir e a cada 60 s com a tela aberta; o ao vivo lê a rodada 1× e anda pelo relógio no aparelho.
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { supabase } from '../../lib/supabase'
import { tr } from '../lang'
import { useFantasy } from '../sport'
import { avisoFechado, fechaAviso } from '../avisos-fechados'
import { PONTOS, RODADA_DURA_MS, contagem, formacaoDe, posicoesQueCabem, type Jogo, type Sec } from './motor'
import { ESCUDOS_OFICIAIS } from '../escudos-oficiais'

const INK = '#0C0C0C', GOLD = '#FFC400', CREME = '#F4ECD6', GREEN = '#1B7A3D', RED = '#C2452F', ROXO = '#7C3AED'
const OSW = { fontFamily: 'Oswald, sans-serif', fontWeight: 800 } as const
const SECS: Sec[] = ['GOL', 'LAT', 'ZAG', 'MEI', 'ATA']
const NOME_POS: Record<Sec, [string, string]> = { GOL: ['Goleiros', 'Goalkeepers'], LAT: ['Laterais', 'Full-backs'], ZAG: ['Zagueiros', 'Centre-backs'], MEI: ['Meias', 'Midfielders'], ATA: ['Atacantes', 'Forwards'] }

type Membro = { uid: string; time: string; eu: boolean; total: number; ultima: number | null; qtd: number }
type CartaEl = { id: string; nome: string; clube: string; pos: Sec; titular: boolean; preco: number; antes: number; pago: number }
type LanceEu = { carta: string; nome: string; pos: Sec; clube: string; valor: number; planob: string | null; planob_nome: string | null; planob_valor: number | null }
type Revel = { dia: number; cartas: { carta: string; nome: string; pos: Sec; lances: { time: string; eu: boolean; valor: number; status: string; planob_nome: string | null }[] }[]; auto: string[] | null }
type Painel = {
  erro?: string
  liga: { id: string; code: string; nome: string; status: 'espera' | 'leilao' | 'rodando' | 'fim'; dono: boolean; dia_inicio: number | null; rodadas: number }
  agora: { dia: number; dia_mercado: number; fecha: string; inicio: string }
  feitas: number[]; membros: Membro[]
  eu: { bolso: number; formacao: string; capitao: string | null }
  elenco: CartaEl[]; lances: LanceEu[]; revelacao: Revel | null
}
type Livre = { id: string; nome: string; clube: string; pos: Sec; titular: boolean; preco: number; ult: number | null }

// ── peças visuais (as mesmas do jogo: creme, borda preta grossa, sombra dura, Oswald) ─────────────────────────────
const caixa: React.CSSProperties = { background: '#fff', color: INK, border: `3px solid ${INK}`, borderRadius: 16, boxShadow: `3px 3px 0 ${INK}`, padding: 10, marginBottom: 10 }
const tit: React.CSSProperties = { ...OSW, fontSize: 15, textTransform: 'uppercase', margin: '0 0 6px' }
function Btn({ cor = GREEN, fg = '#fff', onClick, children, desab, peq }: { cor?: string; fg?: string; onClick?: () => void; children: React.ReactNode; desab?: boolean; peq?: boolean }) {
  return <button disabled={desab} onClick={onClick} style={{ ...OSW, display: peq ? 'inline-block' : 'block', width: peq ? undefined : '100%', fontSize: peq ? 12 : 17, textTransform: 'uppercase', background: desab ? '#bbb' : cor, color: fg, border: `${peq ? 2.5 : 3}px solid ${INK}`, borderRadius: peq ? 9 : 14, boxShadow: `${peq ? 2 : 3}px ${peq ? 2 : 3}px 0 ${INK}`, padding: peq ? '4px 8px' : 11, cursor: desab ? 'default' : 'pointer', marginTop: peq ? 0 : 8, whiteSpace: 'nowrap' }}>{children}</button>
}
// 🛡️ 11/12 (Diego: "além dos escudos dos times que faltam"): os 20 clubes da Série A são REAIS, então aqui vai sempre o escudo OFICIAL
// (o mesmo arquivo do Leilão de Clubes/Brasil Oficial, em public/), nunca o escudo desenhado pelo nome.
function EscudoF({ c, size = 24 }: { c: string; size?: number }) {
  const of = ESCUDOS_OFICIAIS[c]
  if (!of) return <span style={{ width: size, height: size, flex: 'none' }} />
  return <img src={`${import.meta.env.BASE_URL}${of.src}`} alt={c} title={c} width={Math.round(size * of.w / of.h)} height={size} loading="lazy" style={{ flex: 'none', display: 'block', objectFit: 'contain' }} />
}
const Tag = ({ p }: { p: string }) => <span style={{ ...OSW, fontSize: 10, border: `2px solid ${INK}`, borderRadius: 5, padding: '0 4px', background: GOLD, marginRight: 4 }}>{p}</span>
function Cab({ t, d, onVoltar }: { t: string; d?: React.ReactNode; onVoltar?: () => void }) {
  return <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: INK, color: CREME, borderRadius: 16, padding: '10px 12px', marginBottom: 10 }}>
    {onVoltar && <button onClick={onVoltar} aria-label={tr('Voltar', 'Back')} style={{ background: 'none', border: 'none', color: GOLD, ...OSW, fontSize: 18, cursor: 'pointer', padding: 0 }}>←</button>}
    <b style={{ ...OSW, fontSize: 19, color: GOLD, textTransform: 'uppercase', flex: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{t}</b>
    {d && <span style={{ fontSize: 12, fontWeight: 800, textAlign: 'right' }}>{d}</span>}
  </div>
}
const hhmm = (iso: string) => new Date(iso).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', timeZone: 'America/Sao_Paulo' })
const falta = (iso: string) => { const s = Math.max(0, Math.floor((Date.parse(iso) - Date.now()) / 1000)); const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, x = s % 60; return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(x).padStart(2, '0')}` }
const ERROS: Record<string, [string, string]> = {
  trava: ['O Leilão Fantasy ainda está em teste.', 'Fantasy Auction is still in testing.'], nao_existe: ['Código não encontrado.', 'Code not found.'],
  comecou: ['Essa liga já começou: não entra mais ninguém.', 'This league already started.'], senha: ['Senha errada.', 'Wrong password.'],
  cheia: ['Liga cheia (20).', 'League full (20).'], poucos: ['Precisa de pelo menos 2 pessoas.', 'Needs at least 2 people.'],
  minimo: ['O lance precisa ser pelo menos o preço do jogador.', 'The bid must be at least the player price.'], bolso: ['Não tem moeda pra esse lance (some os seus lances).', 'Not enough coins for this bid.'],
  vagas: ['Você já tem lance pra todas as vagas do time.', 'You already have bids for every open slot.'], tem_dono: ['Esse jogador já tem dono na liga.', 'That player already has an owner.'],
  planob_pos: ['O Plano B tem que ser da mesma posição.', 'Plan B must be the same position.'],
  posicao: ['Não cabe mais ninguém dessa posição no seu time (1 goleiro, até 2 laterais, 3 zagueiros, 5 meias e 4 atacantes; mínimo 3 na defesa e 2 no meio).', 'No more room in that position (1 GK, up to 2 FB, 3 CB, 5 MF, 4 FW; at least 3 defenders and 2 mids).'], fechado: ['O mercado está fechado agora.', 'The market is closed now.'],
}
const msgErro = (e?: string) => e ? tr(...(ERROS[e] ?? ['Não deu agora. Tenta de novo.', 'Could not do it now. Try again.'])) : ''

// ── 🔨 o cartão de entrada (no lobby online, só testers) ───────────────────────────────────────────────────────
export function FantasyCartao() {
  const on = useFantasy()
  const [aberto, setAberto] = useState(false)
  if (!on) return null
  return <>
    <div style={{ ...caixa, background: CREME }}>
      <p style={tit}>🔨 Leilão Fantasy <span style={{ ...OSW, fontSize: 11, background: ROXO, color: '#fff', borderRadius: 6, padding: '1px 6px' }}>{tr('TESTE', 'TEST')}</span></p>
      <p style={{ fontSize: 12.5, fontWeight: 700, margin: 0 }}>{tr('Liga dos amigos com os jogadores da Série A 2027: leilão às cegas, rodada todo dia às 21h e mercado entre as rodadas.', 'A friends league with the 2027 Série A players: blind auction, a round every day at 9pm and a market between rounds.')}</p>
      <Btn onClick={() => setAberto(true)}>{tr('Abrir o Leilão Fantasy', 'Open Fantasy Auction')}</Btn>
    </div>
    {aberto && <FantasyApp onFechar={() => setAberto(false)} />}
  </>
}

export function FantasyApp({ onFechar }: { onFechar: () => void }) {
  const [liga, setLiga] = useState<string | null>(null)
  return createPortal(
    <div style={{ position: 'fixed', inset: 0, zIndex: 100010, background: CREME, overflowY: 'auto' }}>
      <div style={{ maxWidth: 520, margin: '0 auto', padding: '14px 14px 40px', color: INK }}>
        {liga ? <LigaTela id={liga} onVoltar={() => setLiga(null)} /> : <Lista onAbre={setLiga} onFechar={onFechar} />}
      </div>
    </div>, document.body)
}

// ── 1 · lista / criar / entrar ────────────────────────────────────────────────────────────────────────────────
function Lista({ onAbre, onFechar }: { onAbre: (id: string) => void; onFechar: () => void }) {
  const [minhas, setMinhas] = useState<{ id: string; code: string; nome: string; status: string; dono: boolean; membros: number }[] | null>(null)
  const [modo, setModo] = useState<'nada' | 'criar' | 'entrar'>('nada')
  const [nome, setNome] = useState(''), [time, setTime] = useState(''), [senha, setSenha] = useState(''), [code, setCode] = useState('')
  const [msg, setMsg] = useState(''), [ocupado, setOcupado] = useState(false)
  useEffect(() => { void supabase.rpc('esc_fantasy_minhas').then(({ data }) => setMinhas((data ?? []) as typeof minhas), () => setMinhas([])) }, [])
  const envia = async () => {
    setOcupado(true); setMsg('')
    const { data } = modo === 'criar' ? await supabase.rpc('esc_fantasy_criar', { p_nome: nome, p_time: time, p_senha: senha || null })
      : await supabase.rpc('esc_fantasy_entrar', { p_code: code, p_time: time, p_senha: senha || null })
    setOcupado(false)
    const r = (data ?? {}) as { ok?: boolean; id?: string; erro?: string }
    if (r.ok && r.id) onAbre(r.id); else setMsg(msgErro(r.erro))
  }
  const campo = (v: string, set: (s: string) => void, ph: string, max = 30) => <input value={v} onChange={e => set(e.target.value.slice(0, max))} placeholder={ph}
    style={{ width: '100%', boxSizing: 'border-box', border: `3px solid ${INK}`, borderRadius: 12, padding: '9px 10px', fontWeight: 700, fontSize: 15, marginTop: 6 }} />
  const passos: [string, string][] = [
    ['Leilão de largada às cegas, 100 🪙 pra cada. Monta os seus 11.', 'Blind opening auction, 100 🪙 each. Build your XI.'],
    ['Rodada todo dia às 21h. Seu time joga sozinho, nem precisa estar online.', 'A round every day at 9pm. Your team plays on its own.'],
    ['Cada jogador faz pontos: gol, assistência, jogo sem sofrer gol, vitória.', 'Each player scores: goal, assist, clean sheet, win.'],
    ['Mercado entre as rodadas: vende na hora e compra com lance às cegas até 20h50. Cada jogador é único na liga.', 'Market between rounds: sell instantly, buy with blind bids until 8:50pm. Each player is unique in the league.'],
    ['Quem somar mais pontos nas 7 rodadas é campeão.', 'Most points after 7 rounds wins.'],
  ]
  return <>
    <Cab t="🔨 Leilão Fantasy" d={<button onClick={onFechar} style={{ background: 'none', border: 'none', color: CREME, ...OSW, fontSize: 18, cursor: 'pointer' }}>✕</button>} />
    <div style={caixa}><p style={tit}>{tr('Como funciona', 'How it works')}</p>
      {passos.map((p, i) => <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', margin: '7px 0', fontWeight: 700, fontSize: 13.5, lineHeight: 1.35 }}>
        <span style={{ flex: 'none', width: 26, height: 26, borderRadius: '50%', background: GOLD, border: `2.5px solid ${INK}`, ...OSW, fontSize: 14, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{i + 1}</span><span>{tr(p[0], p[1])}</span></div>)}
    </div>
    {minhas && minhas.length > 0 && <div style={caixa}><p style={tit}>{tr('Suas ligas', 'Your leagues')}</p>
      {minhas.map(l => <button key={l.id} onClick={() => onAbre(l.id)} style={{ display: 'flex', width: '100%', alignItems: 'center', gap: 8, background: CREME, border: `2.5px solid ${INK}`, borderRadius: 12, padding: '8px 10px', marginTop: 6, cursor: 'pointer', color: INK, textAlign: 'left' }}>
        <b style={{ ...OSW, flex: 1, fontSize: 15 }}>{l.nome}</b>
        <span style={{ fontSize: 11.5, fontWeight: 800 }}>{l.membros}/20 · {l.status === 'espera' ? tr('esperando', 'waiting') : l.status === 'leilao' ? tr('leilão', 'auction') : l.status === 'rodando' ? tr('rolando', 'live') : tr('acabou', 'ended')}</span>
      </button>)}
    </div>}
    {modo === 'nada' && <><Btn onClick={() => setModo('criar')}>{tr('Criar Leilão Fantasy', 'Create Fantasy Auction')}</Btn><Btn cor="#fff" fg={INK} onClick={() => setModo('entrar')}>{tr('Entrar com código', 'Join with code')}</Btn></>}
    {modo !== 'nada' && <div style={caixa}>
      <p style={tit}>{modo === 'criar' ? tr('Criar liga', 'Create league') : tr('Entrar numa liga', 'Join a league')}</p>
      {modo === 'criar' ? campo(nome, setNome, tr('Nome da liga (ex.: Liga dos Parças)', 'League name'), 40) : campo(code, v => setCode(v.toUpperCase()), tr('Código da liga', 'League code'), 6)}
      {campo(time, setTime, tr('Nome do seu time', 'Your team name'))}
      {campo(senha, setSenha, modo === 'criar' ? tr('Senha (opcional)', 'Password (optional)') : tr('Senha (se tiver)', 'Password (if any)'), 20)}
      {msg && <p style={{ color: RED, fontWeight: 800, fontSize: 13, margin: '6px 0 0' }}>{msg}</p>}
      <Btn desab={ocupado || !time.trim() || (modo === 'entrar' && code.length < 6)} onClick={() => void envia()}>{modo === 'criar' ? tr('Criar', 'Create') : tr('Entrar', 'Join')}</Btn>
      <Btn cor="#fff" fg={INK} onClick={() => { setModo('nada'); setMsg('') }}>{tr('Cancelar', 'Cancel')}</Btn>
    </div>}
  </>
}

// ── a liga ────────────────────────────────────────────────────────────────────────────────────────────────────
type Aba = 'time' | 'mercado' | 'tabela' | 'aovivo' | 'pontos'
function LigaTela({ id, onVoltar }: { id: string; onVoltar: () => void }) {
  const [p, setP] = useState<Painel | null>(null)
  const [aba, setAba] = useState<Aba>('time')
  const [verRevel, setVerRevel] = useState(false)
  const [, tique] = useState(0)
  const carrega = useCallback(async () => {
    // 🌍 a rodada de hoje ainda não foi calculada (já passou das 20h50)? pede pro servidor calcular (1× pra todas as ligas)
    const { data: f } = await supabase.rpc('esc_fantasy_falta_calcular')
    if (typeof f === 'number') await supabase.functions.invoke('fantasy-rodada', { body: {} }).catch(() => {})
    const { data } = await supabase.rpc('esc_fantasy_painel', { p_liga: id })
    if (data) setP(data as Painel)
  }, [id])
  useEffect(() => { void carrega(); const t = setInterval(() => void carrega(), 60_000); const s = setInterval(() => tique(n => n + 1), 1000); return () => { clearInterval(t); clearInterval(s) } }, [carrega])
  // ✉️ entrou depois do fechamento: abre direto na revelação (1× por dia)
  useEffect(() => { if (p?.revelacao && p.revelacao.cartas.length + (p.revelacao.auto?.length ?? 0) > 0 && !avisoFechado(`fantasy-revel-${id}-${p.revelacao.dia}`)) setVerRevel(true) }, [p?.revelacao, id])
  // 📺 na hora da rodada, a aba ao vivo vem na frente
  const diaRodada = p ? p.agora.dia : 0
  const iniHoje = p ? Date.parse(p.agora.inicio) - (p.agora.dia_mercado > p.agora.dia ? 86_400_000 : 0) : 0
  const aoVivoAgora = !!p && p.liga.status === 'rodando' && Date.now() >= iniHoje && Date.now() < iniHoje + RODADA_DURA_MS
  useEffect(() => { if (aoVivoAgora) setAba('aovivo') }, [aoVivoAgora])
  if (!p) return <><Cab t="🔨 Leilão Fantasy" onVoltar={onVoltar} /><p style={{ fontWeight: 700 }}>{tr('Carregando…', 'Loading…')}</p></>
  if (p.erro) return <><Cab t="🔨 Leilão Fantasy" onVoltar={onVoltar} /><p style={{ fontWeight: 700 }}>{msgErro(p.erro)}</p></>
  const L = p.liga
  if (verRevel && p.revelacao) return <Revelacao r={p.revelacao} onOk={() => { fechaAviso(`fantasy-revel-${id}-${p.revelacao!.dia}`); setVerRevel(false) }} />
  if (L.status === 'espera') return <Espera p={p} onVoltar={onVoltar} recarrega={carrega} />
  if (L.status === 'leilao') return <>
    <Cab t={`🔨 ${tr('Leilão de largada', 'Opening auction')}`} d={L.code} onVoltar={onVoltar} />
    <Mercado p={p} largada recarrega={carrega} />
    {L.dono && <div style={{ ...caixa, background: CREME }}>
      <p style={{ fontSize: 12.5, fontWeight: 700, margin: 0 }}>{tr('Quando todo mundo tiver dado os lances, abra os envelopes. Quem ficar com vaga vazia recebe o livre mais barato da posição.', 'When everyone has bid, open the envelopes. Empty slots get the cheapest free player.')}</p>
      <Btn cor={ROXO} onClick={() => { if (window.confirm(tr('Abrir os envelopes agora? Depois disso não dá mais lance na largada.', 'Open the envelopes now?'))) void supabase.rpc('esc_fantasy_revelar', { p_liga: L.id }).then(() => carrega()) }}>🔓 {tr('Abrir os envelopes', 'Open the envelopes')}</Btn>
    </div>}
  </>
  const abas: [Aba, string][] = [['time', tr('Meu time', 'My team')], ['mercado', tr('Mercado', 'Market')], ['tabela', tr('Tabela', 'Table')], ['aovivo', aoVivoAgora ? '🔴 ' + tr('Ao vivo', 'Live') : tr('Ao vivo', 'Live')], ['pontos', tr('Pontos', 'Points')]]
  const rodadaN = (d: number) => L.dia_inicio == null ? 0 : d - L.dia_inicio + 1
  const proxima = Math.min(L.rodadas, rodadaN(p.agora.dia_mercado))
  return <>
    <Cab t={L.nome} d={L.status === 'fim' ? tr('Temporada encerrada', 'Season over') : <>{tr('Rodada', 'Round')} {proxima} {tr('de', 'of')} {L.rodadas}<br />{tr('mercado fecha em', 'market closes in')} {falta(p.agora.fecha)}</>} onVoltar={onVoltar} />
    <div style={{ display: 'flex', gap: 4, marginBottom: 10 }}>
      {abas.map(([k, t]) => <button key={k} onClick={() => setAba(k)} style={{ ...OSW, flex: 1, fontSize: 11.5, border: `2.5px solid ${INK}`, borderRadius: 9, padding: '6px 0', cursor: 'pointer', background: aba === k ? INK : '#fff', color: aba === k ? GOLD : INK, textTransform: 'uppercase', whiteSpace: 'nowrap' }}>{t}</button>)}
    </div>
    {aba === 'time' && <MeuTime p={p} recarrega={carrega} />}
    {aba === 'mercado' && (L.status === 'fim' ? <p style={{ fontWeight: 700 }}>{tr('A temporada acabou: o mercado fechou.', 'The season is over: the market is closed.')}</p> : <Mercado p={p} recarrega={carrega} />)}
    {aba === 'tabela' && <Tabela p={p} />}
    {aba === 'aovivo' && <AoVivo liga={L.id} dia={aoVivoAgora ? diaRodada : (p.feitas[p.feitas.length - 1] ?? null)} inicio={aoVivoAgora ? iniHoje : null} />}
    {aba === 'pontos' && <Pontos />}
    {p.revelacao && <Btn cor="#fff" fg={INK} onClick={() => setVerRevel(true)}>✉️ {tr('Ver a última revelação', 'See the last reveal')}</Btn>}
  </>
}

function Espera({ p, onVoltar, recarrega }: { p: Painel; onVoltar: () => void; recarrega: () => Promise<void> }) {
  const [msg, setMsg] = useState('')
  return <>
    <Cab t={p.liga.nome} d={<>{tr('código', 'code')} <b style={{ color: GOLD, fontSize: 15 }}>{p.liga.code}</b></>} onVoltar={onVoltar} />
    <div style={caixa}><p style={tit}>{tr('Quem já entrou', 'Who joined')} ({p.membros.length}/20)</p>
      {p.membros.map(m => <div key={m.uid} style={{ fontWeight: 800, fontSize: 14, padding: '4px 0', borderTop: '1px solid #0001' }}>⚽ {m.time}{m.eu ? ` · ${tr('você', 'you')}` : ''}</div>)}
      <p style={{ fontSize: 12, fontWeight: 700, color: '#5a5240', margin: '8px 0 0' }}>{tr('Manda o código no grupo. Cabem até 20.', 'Share the code with your group. Up to 20.')}</p>
    </div>
    {p.liga.dono ? <>
      {msg && <p style={{ color: RED, fontWeight: 800 }}>{msg}</p>}
      <Btn desab={p.membros.length < 2} onClick={() => void supabase.rpc('esc_fantasy_comecar', { p_liga: p.liga.id }).then(({ data }) => { const r = data as { ok?: boolean; erro?: string }; if (r?.ok) void recarrega(); else setMsg(msgErro(r?.erro)) })}>🔨 {tr('Começar o leilão de largada', 'Start the opening auction')}</Btn>
    </> : <p style={{ fontWeight: 700, fontSize: 13 }}>{tr('Esperando o dono começar o leilão.', 'Waiting for the owner to start the auction.')}</p>}
  </>
}

// ── 2 · meu time ──────────────────────────────────────────────────────────────────────────────────────────────
function MeuTime({ p, recarrega }: { p: Painel; recarrega: () => Promise<void> }) {
  // 📐 11/12: a formação sai das posições compradas e os 11 jogam todos (não tem banco) — aqui só se escolhe o capitão
  const [cap, setCap] = useState(p.eu.capitao)
  const salva = (c: string | null) => { setCap(c); void supabase.rpc('esc_fantasy_escalar', { p_liga: p.liga.id, p_formacao: p.eu.formacao, p_capitao: c }).then(() => recarrega()) }
  const q = contagem(p.elenco.map(c => c.pos))
  const eu = p.membros.find(m => m.eu)
  const pos = p.membros.findIndex(m => m.eu) + 1
  const valor = p.elenco.reduce((s, c) => s + c.preco, 0)
  return <>
    <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
      {[[String(eu?.total ?? 0), tr('pts total', 'total pts')], [eu?.ultima == null ? '—' : `${eu.ultima >= 0 ? '+' : ''}${eu.ultima}`, tr('última rodada', 'last round')], [`${pos}º`, tr('na liga', 'in league')], [`${p.eu.bolso} 🪙`, tr('no bolso', 'in pocket')]].map(([v, l]) =>
        <div key={l} style={{ flex: 1, background: '#fff', border: `3px solid ${INK}`, borderRadius: 12, textAlign: 'center', padding: '6px 2px', boxShadow: `2px 2px 0 ${INK}` }}><b style={{ ...OSW, display: 'block', fontSize: 20 }}>{v}</b><span style={{ fontSize: 10, fontWeight: 800, color: '#5a5240', textTransform: 'uppercase' }}>{l}</span></div>)}
    </div>
    <div style={caixa}><p style={tit}>{tr('Formação', 'Formation')}: <span style={{ background: GOLD, border: `2px solid ${INK}`, borderRadius: 7, padding: '0 6px' }}>{formacaoDe(q)}</span>{p.elenco.length < 11 && <span style={{ fontSize: 11, color: RED }}> · {tr(`faltam ${11 - p.elenco.length}`, `${11 - p.elenco.length} missing`)}</span>}</p>
      <p style={{ fontSize: 11.5, fontWeight: 700, color: '#5a5240', margin: 0 }}>{tr('A formação sai das posições que você comprou (ex.: 2 laterais, 2 zagueiros, 2 meias e 4 atacantes = 4-2-4). Os 11 jogam todos. Toque em C pra escolher o capitão (pontos em dobro).', 'Your formation comes from the positions you bought (e.g. 2 full-backs, 2 centre-backs, 2 midfielders, 4 forwards = 4-2-4). All 11 play. Tap C to pick the captain (double points).')}</p>
    </div>
    {SECS.map(s => {
      const lista = p.elenco.filter(c => c.pos === s).sort((a, b) => b.preco - a.preco)
      if (!lista.length && s !== 'GOL') return null
      return <div key={s} style={caixa}><p style={tit}>{tr(...NOME_POS[s])} <span style={{ fontSize: 11, color: '#5a5240' }}>{lista.length}</span></p>
        {lista.length === 0 && <p style={{ fontSize: 12, fontWeight: 700, color: RED, margin: 0 }}>{tr('Sem goleiro: compre no mercado (senão entra o livre mais barato).', 'No keeper: buy one (or the cheapest free one goes in).')}</p>}
        {lista.map(c => { const d = c.preco - c.antes; const joga = true
          return <div key={c.id} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '5px 0', borderTop: '1px solid #0001', opacity: joga ? 1 : 0.5, fontSize: 13.5, fontWeight: 700 }}>
            <EscudoF c={c.clube} size={22} />
            <span style={{ flex: 1, minWidth: 0 }}><b>{c.nome}</b> <span style={{ fontSize: 11, color: '#5a5240' }}>{c.clube}{joga ? '' : ` · ${tr('banco', 'bench')}`}</span></span>
            <span style={{ ...OSW, fontSize: 13 }}>{c.preco}🪙</span>
            <span style={{ ...OSW, fontSize: 12, width: 30, color: d > 0 ? GREEN : d < 0 ? RED : '#888' }}>{d > 0 ? `▲${d}` : d < 0 ? `▼${-d}` : '='}</span>
            <button disabled={!joga} onClick={() => salva(cap === c.id ? null : c.id)} style={{ ...OSW, width: 26, height: 26, borderRadius: '50%', border: `2px solid ${INK}`, background: cap === c.id ? ROXO : '#fff', color: cap === c.id ? '#fff' : INK, cursor: joga ? 'pointer' : 'default', fontSize: 12 }}>C</button>
          </div> })}
      </div>
    })}
    <p style={{ fontSize: 11.5, fontWeight: 700, color: '#5a5240' }}>{tr(`Valor do time: ${valor} 🪙`, `Team value: ${valor} 🪙`)}</p>
  </>
}

// ── ⚽ campinho do mercado (11/12, Diego: "falta o campinho também quando for escolhendo") ─────────────────────────────
// Mesmo jeito do campinho do leilão: gramado listrado, fichinhas com borda preta. Quem já é seu entra cheio (os mais caros da
// posição, igual a escalação), o lance às cegas aparece em roxo ✉️ na vaga, e vaga vazia é tracejada — tocar nela filtra a posição.
const LINHAS_CAMPO: Sec[] = ['ATA', 'MEI', 'ZAG', 'GOL']
type Vaga = { pos: Sec; c?: CartaEl; l?: LanceEu }
function CampoFantasy({ p, onVaga }: { p: Painel; onVaga: (s: Sec) => void }) {
  // 📐 11/12: o campinho desenha o que você TEM (comprados + lances), e a formação sai disso; as vagas que faltam ficam embaixo
  const vagasDe = (s: Sec): Vaga[] => [
    ...p.elenco.filter(c => c.pos === s).sort((a, b) => b.preco - a.preco).map(c => ({ pos: s, c })),
    ...p.lances.filter(l => l.pos === s).map(l => ({ pos: s, l })),
  ]
  const q = contagem([...p.elenco.map(c => c.pos), ...p.lances.map(l => l.pos)])
  const faltam = 11 - p.elenco.length - p.lances.length
  const cabem = posicoesQueCabem(q)
  const linha = (s: Sec): Vaga[] => s === 'ZAG' ? (() => { const lat = vagasDe('LAT'); const h = Math.ceil(lat.length / 2); return [...lat.slice(0, h), ...vagasDe('ZAG'), ...lat.slice(h)] })() : vagasDe(s)
  const ficha = (v: Vaga, k: number) => {
    const w = 64
    if (v.c) return <div key={k} style={{ width: w, textAlign: 'center' }}>
      <div style={{ margin: '0 auto', width: 40, height: 40, borderRadius: 10, background: '#fff', border: `2.5px solid ${INK}`, boxShadow: `2px 2px 0 ${INK}`, display: 'grid', placeItems: 'center', position: 'relative' }}>
        <EscudoF c={v.c.clube} size={28} />
        {p.eu.capitao === v.c.id && <span style={{ ...OSW, position: 'absolute', top: -7, right: -8, fontSize: 10, background: ROXO, color: '#fff', borderRadius: '50%', width: 17, height: 17, display: 'grid', placeItems: 'center', border: `2px solid ${INK}` }}>C</span>}
      </div>
      <div style={{ ...OSW, fontSize: 10.5, color: '#fff', background: INK, borderRadius: 5, marginTop: 3, padding: '1px 3px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{v.c.nome}</div>
      <div style={{ ...OSW, fontSize: 10, color: GOLD, textShadow: `1px 1px 0 ${INK}` }}>{v.c.preco}🪙</div>
    </div>
    if (v.l) return <div key={k} style={{ width: w, textAlign: 'center' }}>
      <div style={{ margin: '0 auto', width: 40, height: 40, borderRadius: 10, background: '#F3ECFF', border: `2.5px solid ${ROXO}`, boxShadow: `2px 2px 0 ${INK}`, display: 'grid', placeItems: 'center', fontSize: 20 }}>✉️</div>
      <div style={{ ...OSW, fontSize: 10.5, color: '#fff', background: ROXO, borderRadius: 5, marginTop: 3, padding: '1px 3px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{v.l.nome}</div>
      <div style={{ ...OSW, fontSize: 10, color: '#fff', textShadow: `1px 1px 0 ${INK}` }}>{tr('lance', 'bid')} {v.l.valor}🪙</div>
    </div>
    return <button key={k} onClick={() => onVaga(v.pos)} style={{ all: 'unset', cursor: 'pointer', width: w, textAlign: 'center' }}>
      <div style={{ margin: '0 auto', width: 40, height: 40, borderRadius: 10, border: '2.5px dashed #fff', display: 'grid', placeItems: 'center', ...OSW, color: '#fff', fontSize: 20, background: '#ffffff22' }}>+</div>
      <div style={{ ...OSW, fontSize: 10.5, color: INK, background: GOLD, borderRadius: 5, marginTop: 3, padding: '1px 3px', border: `1.5px solid ${INK}` }}>{v.pos}</div>
    </button>
  }
  return <div style={{ ...caixa, padding: 8 }}>
    <div style={{ display: 'flex', alignItems: 'center', marginBottom: 6 }}>
      <span style={{ ...tit, margin: 0, flex: 1 }}>⚽ {tr('Seu time', 'Your team')} · <span style={{ background: GOLD, border: `2px solid ${INK}`, borderRadius: 7, padding: '0 6px' }}>{formacaoDe(q)}</span></span>
      <span style={{ fontSize: 10.5, fontWeight: 800, color: faltam > 0 ? RED : GREEN }}>{faltam > 0 ? tr(`faltam ${faltam}`, `${faltam} missing`) : tr('time completo', 'full team')}</span>
    </div>
    <div style={{ position: 'relative', borderRadius: 12, border: `3px solid ${INK}`, overflow: 'hidden', padding: '10px 4px',
      background: `repeating-linear-gradient(180deg, ${GREEN} 0 34px, #166332 34px 68px)` }}>
      <div style={{ position: 'absolute', inset: 8, border: '2px solid #ffffff66', borderRadius: 4, pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', left: 8, right: 8, top: '50%', borderTop: '2px solid #ffffff66', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', left: '50%', top: '50%', width: 70, height: 70, marginLeft: -35, marginTop: -35, border: '2px solid #ffffff66', borderRadius: '50%', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', left: '28%', right: '28%', bottom: 8, height: 38, border: '2px solid #ffffff66', borderBottom: 'none', pointerEvents: 'none' }} />
      {LINHAS_CAMPO.map(s => { const vs = linha(s); if (!vs.length) return null
        return <div key={s} style={{ position: 'relative', display: 'flex', justifyContent: 'space-evenly', margin: '6px 0' }}>{vs.map(ficha)}</div> })}
    </div>
    {faltam > 0 && <div style={{ marginTop: 8 }}>
      <p style={{ fontSize: 11.5, fontWeight: 800, margin: '0 0 5px' }}>{tr('Procurar pra qual posição? A formação vai saindo do que você compra.', 'Which position next? Your formation follows what you buy.')}</p>
      <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>{SECS.map(s => { const ok = cabem.includes(s)
        return <button key={s} disabled={!ok} onClick={() => onVaga(s)} style={{ ...OSW, fontSize: 12, border: `2.5px ${ok ? 'solid' : 'dashed'} ${ok ? INK : '#aaa'}`, borderRadius: 9, padding: '4px 10px', cursor: ok ? 'pointer' : 'default', background: ok ? GOLD : '#eee', color: ok ? INK : '#999' }}>+ {s}</button> })}</div>
      <p style={{ fontSize: 10.5, fontWeight: 700, color: '#5a5240', margin: '5px 0 0' }}>{tr('Régua: 1 goleiro · até 2 laterais · até 3 zagueiros · até 5 meias · até 4 atacantes · mínimo 3 na defesa e 2 no meio.', 'Rule: 1 keeper · up to 2 full-backs · 3 centre-backs · 5 mids · 4 forwards · at least 3 defenders and 2 mids.')}</p>
    </div>}
  </div>
}

// ── 4 · mercado (lance às cegas + Plano B) — também é o leilão de largada ─────────────────────────────────────
type Ordem = 'caro' | 'barato' | 'pontos' | 'nome'
function Mercado({ p, largada = false, recarrega }: { p: Painel; largada?: boolean; recarrega: () => Promise<void> }) {
  // 🔎 11/12 (Diego: "filtros melhores e mais organizados de busca de jogadores por time, posição… valor de mercado"):
  // a lista inteira dos livres vem de uma vez (≈600 linhas, 1 leitura) e os filtros rodam no aparelho
  const [todos, setTodos] = useState<Livre[] | null>(null)
  const [pos, setPos] = useState<Sec | 'TODAS'>('TODAS')
  const [clube, setClube] = useState('')
  const [busca, setBusca] = useState('')
  const [ordem, setOrdem] = useState<Ordem>('caro')
  const [soTit, setSoTit] = useState(false)
  const [teto, setTeto] = useState(0) // 0 = sem limite
  const [mostra, setMostra] = useState(40)
  const [alvo, setAlvo] = useState<Livre | null>(null)
  const [valor, setValor] = useState(0)
  const [planoB, setPlanoB] = useState<Livre | null>(null)
  const [msg, setMsg] = useState('')
  const [abreMeus, setAbreMeus] = useState(false)
  const procura = useRef<HTMLDivElement>(null)
  useEffect(() => { void supabase.rpc('esc_fantasy_livres', { p_liga: p.liga.id, p_pos: null }).then(({ data }) => setTodos((data ?? []) as Livre[]), () => setTodos([])) }, [p.liga.id, p.elenco.length])
  const clubes = useMemo(() => [...new Set((todos ?? []).map(c => c.clube))].sort((a, b) => a.localeCompare(b)), [todos])
  const sem = (t: string) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
  const livres = useMemo(() => {
    if (!todos) return null
    const q = sem(busca.trim())
    const l = todos.filter(c => (pos === 'TODAS' || c.pos === pos) && (!clube || c.clube === clube) && (!soTit || c.titular) && (!teto || c.preco <= teto) && (!q || sem(c.nome).includes(q)))
    const o: Record<Ordem, (a: Livre, b: Livre) => number> = { caro: (a, b) => b.preco - a.preco, barato: (a, b) => a.preco - b.preco, pontos: (a, b) => (b.ult ?? -99) - (a.ult ?? -99), nome: (a, b) => a.nome.localeCompare(b.nome) }
    return l.sort((a, b) => o[ordem](a, b) || a.nome.localeCompare(b.nome))
  }, [todos, pos, clube, soTit, teto, busca, ordem])
  useEffect(() => setMostra(40), [pos, clube, soTit, teto, busca, ordem])
  const emLances = p.lances.reduce((s, l) => s + l.valor, 0)
  const vagas = 11 - p.elenco.length
  const lanceDe = (id: string) => p.lances.find(l => l.carta === id)
  const cabem = posicoesQueCabem(contagem([...p.elenco.map(c => c.pos), ...p.lances.map(l => l.pos)]))
  const dar = async () => {
    if (!alvo) return
    setMsg('')
    const { data } = await supabase.rpc('esc_fantasy_lance', { p_liga: p.liga.id, p_carta: alvo.id, p_valor: valor, p_planob: planoB?.id ?? null, p_planob_valor: planoB?.preco ?? null })
    const r = (data ?? {}) as { ok?: boolean; erro?: string }
    if (r.ok) { setAlvo(null); setPlanoB(null); void recarrega() } else setMsg(msgErro(r.erro))
  }
  return <>
    <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
      {[[`${p.eu.bolso - emLances} 🪙`, tr('livre no bolso', 'free coins')], [`${emLances} 🪙`, tr('em lances', 'in bids')], [`${vagas}`, tr('vagas no time', 'open slots')]].map(([v, l]) =>
        <div key={l} style={{ flex: 1, background: '#fff', border: `3px solid ${INK}`, borderRadius: 12, textAlign: 'center', padding: '6px 2px', boxShadow: `2px 2px 0 ${INK}` }}><b style={{ ...OSW, display: 'block', fontSize: 20 }}>{v}</b><span style={{ fontSize: 10, fontWeight: 800, color: '#5a5240', textTransform: 'uppercase' }}>{l}</span></div>)}
    </div>
    {!largada && p.elenco.length > 0 && <div style={caixa}>
      <button onClick={() => setAbreMeus(v => !v)} style={{ all: 'unset', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, width: '100%' }}>
        <span style={{ ...tit, margin: 0, flex: 1 }}>💼 {tr('Vender jogador', 'Sell a player')} <span style={{ fontSize: 11, color: '#5a5240' }}>· {p.elenco.length} {tr('no elenco', 'in squad')} · {p.elenco.reduce((t, c) => t + c.preco, 0)} 🪙</span></span>
        <span style={{ ...OSW, fontSize: 12, border: `2px solid ${INK}`, borderRadius: 8, padding: '2px 8px', background: abreMeus ? '#fff' : GOLD }}>{abreMeus ? tr('Fechar', 'Close') : tr('Abrir', 'Open')}</span>
      </button>
      {abreMeus && <p style={{ fontSize: 11.5, fontWeight: 700, color: '#5a5240', margin: '6px 0 2px' }}>{tr('Vende na hora pelo preço de hoje, e a moeda volta pro bolso.', 'Sells instantly at today\'s price; the coins go back to your pocket.')}</p>}
      {abreMeus && p.elenco.slice().sort((a, b) => SECS.indexOf(a.pos) - SECS.indexOf(b.pos)).map(c => { const d = c.preco - c.antes
        return <div key={c.id} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '4px 0', borderTop: '1px solid #0001', fontSize: 13, fontWeight: 700 }}>
          <EscudoF c={c.clube} size={22} />
          <span style={{ flex: 1, minWidth: 0 }}><Tag p={c.pos} />{c.nome}</span>
          <span style={{ ...OSW, width: 30, fontSize: 12, color: d > 0 ? GREEN : d < 0 ? RED : '#888' }}>{d > 0 ? `▲${d}` : d < 0 ? `▼${-d}` : '='}</span>
          <Btn peq cor={RED} onClick={() => { if (window.confirm(tr(`Vender ${c.nome} por ${c.preco} 🪙 agora?`, `Sell ${c.nome} for ${c.preco} 🪙 now?`))) void supabase.rpc('esc_fantasy_vender', { p_liga: p.liga.id, p_carta: c.id }).then(() => recarrega()) }}>{tr('Vender', 'Sell')} {c.preco}🪙</Btn>
        </div> })}
    </div>}
    {p.lances.length > 0 && <div style={{ ...caixa, background: '#F3ECFF' }}><p style={{ ...tit, color: ROXO }}>✉️ {tr('Seus lances (ninguém vê)', 'Your bids (secret)')}</p>
      {p.lances.map(l => <div key={l.carta} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '4px 0', borderTop: '1px solid #0001', fontSize: 13, fontWeight: 700 }}>
        <EscudoF c={l.clube} size={22} />
        <span style={{ flex: 1, minWidth: 0 }}><Tag p={l.pos} />{l.nome} <b style={{ color: ROXO }}>✉️ {l.valor}</b>{l.planob_nome ? <span style={{ fontSize: 11, color: ROXO }}> · 🅱️ {l.planob_nome} {l.planob_valor}</span> : null}</span>
        <Btn peq cor="#fff" fg={INK} onClick={() => void supabase.rpc('esc_fantasy_tira_lance', { p_liga: p.liga.id, p_carta: l.carta }).then(() => recarrega())}>{tr('Tirar', 'Remove')}</Btn>
      </div>)}
    </div>}
    <CampoFantasy p={p} onVaga={s => { setPos(s); setAlvo(null); setPlanoB(null); procura.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }} />
    <div style={caixa} ref={procura}>
      <p style={tit}>🔎 {tr('Procurar jogador livre', 'Find a free player')}</p>
      <input value={busca} onChange={e => setBusca(e.target.value.slice(0, 30))} placeholder={tr('Nome do jogador…', 'Player name…')}
        style={{ width: '100%', boxSizing: 'border-box', border: `2.5px solid ${INK}`, borderRadius: 10, padding: '7px 9px', fontWeight: 700, fontSize: 14, marginBottom: 6 }} />
      <div style={{ display: 'flex', gap: 4, marginBottom: 6 }}>{(['TODAS', ...SECS] as const).map(x => <button key={x} onClick={() => { setPos(x); setAlvo(null); setPlanoB(null) }} style={{ ...OSW, flex: 1, fontSize: 11, border: `2.5px solid ${INK}`, borderRadius: 8, padding: '4px 0', cursor: 'pointer', background: pos === x ? GOLD : '#fff' }}>{x === 'TODAS' ? tr('TODAS', 'ALL') : x}</button>)}</div>
      <div style={{ display: 'flex', gap: 5, overflowX: 'auto', padding: '2px 2px 6px', marginBottom: 4 }}>
        <button onClick={() => setClube('')} style={{ ...OSW, flex: 'none', fontSize: 11, height: 38, border: `2.5px solid ${INK}`, borderRadius: 10, padding: '0 9px', cursor: 'pointer', background: !clube ? GOLD : '#fff' }}>{tr('TODOS OS CLUBES', 'ALL CLUBS')}</button>
        {clubes.map(c => <button key={c} onClick={() => setClube(clube === c ? '' : c)} title={c} aria-label={c} style={{ flex: 'none', width: 40, height: 38, display: 'grid', placeItems: 'center', border: `2.5px solid ${INK}`, borderRadius: 10, cursor: 'pointer', background: clube === c ? GOLD : '#fff', boxShadow: clube === c ? `2px 2px 0 ${INK}` : 'none', padding: 0 }}><EscudoF c={c} size={26} /></button>)}
      </div>
      {clube && <p style={{ ...OSW, fontSize: 13, margin: '0 0 6px', display: 'flex', alignItems: 'center', gap: 6 }}><EscudoF c={clube} size={20} />{clube} <button onClick={() => setClube('')} style={{ ...OSW, fontSize: 11, border: `2px solid ${INK}`, borderRadius: 7, background: '#fff', cursor: 'pointer', padding: '0 6px' }}>✕</button></p>}
      <div style={{ display: 'flex', gap: 6, marginBottom: 6 }}>
        <select value={ordem} onChange={e => setOrdem(e.target.value as Ordem)} style={{ flex: 1, minWidth: 0, border: `2.5px solid ${INK}`, borderRadius: 10, padding: '6px', fontWeight: 800, fontSize: 13, background: '#fff' }}>
          <option value="caro">{tr('Mais caros', 'Priciest')}</option><option value="barato">{tr('Mais baratos', 'Cheapest')}</option>
          <option value="pontos">{tr('Mais pontos (últ.)', 'Most points (last)')}</option><option value="nome">{tr('Nome A–Z', 'Name A–Z')}</option></select>
      </div>
      <div style={{ display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap', marginBottom: 4 }}>
        <button onClick={() => setSoTit(v => !v)} style={{ ...OSW, fontSize: 12, border: `2.5px solid ${INK}`, borderRadius: 9, padding: '4px 8px', cursor: 'pointer', background: soTit ? GREEN : '#fff', color: soTit ? '#fff' : INK }}>{soTit ? '✓ ' : ''}{tr('Só titulares', 'Starters only')}</button>
        <span style={{ fontSize: 12, fontWeight: 800 }}>{tr('Até', 'Up to')}</span>
        {[0, 5, 10, 15].map(v => <button key={v} onClick={() => setTeto(v)} style={{ ...OSW, fontSize: 12, border: `2.5px solid ${INK}`, borderRadius: 9, padding: '4px 8px', cursor: 'pointer', background: teto === v ? GOLD : '#fff' }}>{v ? `${v} 🪙` : tr('qualquer', 'any')}</button>)}
      </div>
      {!livres && <p style={{ fontWeight: 700 }}>{tr('Carregando…', 'Loading…')}</p>}
      {livres && <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 10.5, fontWeight: 800, color: '#5a5240', margin: '8px 0 2px', textTransform: 'uppercase' }}>
        <span style={{ flex: 1 }}>{livres.length} {tr('livres', 'free')}</span><span style={{ width: 44, textAlign: 'right' }}>{tr('preço', 'price')}</span><span style={{ width: 34, textAlign: 'center' }}>{tr('últ.', 'last')}</span><span style={{ width: 84 }} /></div>}
      {livres && livres.length === 0 && <p style={{ fontWeight: 700, fontSize: 13 }}>{tr('Ninguém livre com esses filtros.', 'Nobody free with these filters.')}</p>}
      {livres?.slice(0, mostra).map(c => { const meu = lanceDe(c.id); const ehAlvo = alvo?.id === c.id; const ehB = planoB?.id === c.id; const podeB = !!alvo && !ehAlvo && c.pos === alvo.pos
        return <div key={c.id} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '5px 0', borderTop: '1px solid #0001', fontSize: 13, fontWeight: 700, background: ehAlvo || ehB ? '#F3ECFF' : undefined }}>
          <EscudoF c={c.clube} size={28} />
          <span style={{ flex: 1, minWidth: 0, lineHeight: 1.25 }}><Tag p={c.pos} /><span style={{ overflowWrap: 'anywhere' }}>{c.nome}</span><br />
            <span style={{ fontSize: 10.5, fontWeight: 800, color: c.titular ? GREEN : '#8a8170', textTransform: 'uppercase' }}>{c.titular ? `● ${tr('titular', 'starter')}` : tr('reserva', 'sub')}</span></span>
          <span style={{ ...OSW, fontSize: 15, width: 44, textAlign: 'right' }}>{c.preco}🪙</span>
          <span style={{ ...OSW, width: 34, fontSize: 11.5, textAlign: 'center', borderRadius: 7, padding: '1px 0', background: c.ult == null ? 'transparent' : c.ult > 0 ? '#d7f0dc' : c.ult < 0 ? '#f7d9d3' : '#eee', color: c.ult == null ? '#888' : c.ult > 0 ? GREEN : c.ult < 0 ? RED : '#666' }}>{c.ult == null ? '—' : `${c.ult > 0 ? '+' : ''}${c.ult}`}</span>
          {meu ? <span style={{ ...OSW, fontSize: 12, color: ROXO, width: 84, textAlign: 'right' }}>✉️ {meu.valor}</span>
            : podeB ? <Btn peq cor={ehB ? ROXO : '#fff'} fg={ehB ? '#fff' : INK} onClick={() => setPlanoB(ehB ? null : c)}>🅱️ {tr('Plano B', 'Plan B')}</Btn>
            : alvo && !ehAlvo ? <span style={{ width: 84 }} />
            : !ehAlvo && !cabem.includes(c.pos) ? <span style={{ width: 84, fontSize: 10.5, fontWeight: 800, color: '#8a8170', textAlign: 'center', lineHeight: 1.15 }}>{tr('posição cheia', 'position full')}</span>
            : <Btn peq onClick={() => { setAlvo(ehAlvo ? null : c); setValor(c.preco); setPlanoB(null); if (!ehAlvo) setPos(c.pos) }}>{ehAlvo ? tr('Cancelar', 'Cancel') : tr('Dar lance', 'Bid')}</Btn>}
        </div> })}
      {livres && livres.length > mostra && <Btn cor="#fff" fg={INK} onClick={() => setMostra(m => m + 40)}>{tr(`Mostrar mais (${livres.length - mostra})`, `Show more (${livres.length - mostra})`)}</Btn>}
    </div>
    {alvo && <div style={{ ...caixa, background: '#F3ECFF', position: 'sticky', bottom: 10 }}>
      <p style={{ ...tit, color: ROXO }}>✉️ {tr('Lance às cegas em', 'Blind bid on')} {alvo.nome}</p>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <Btn peq cor="#fff" fg={INK} onClick={() => setValor(v => Math.max(alvo.preco, v - 1))}>−1</Btn>
        <b style={{ ...OSW, fontSize: 26, minWidth: 60, textAlign: 'center' }}>{valor} 🪙</b>
        <Btn peq cor="#fff" fg={INK} onClick={() => setValor(v => v + 1)}>+1</Btn>
        <Btn peq cor="#fff" fg={INK} onClick={() => setValor(v => v + 5)}>+5</Btn>
      </div>
      <p style={{ fontSize: 12, fontWeight: 700, margin: '6px 0 0' }}>{planoB ? <>🅱️ {tr('Plano B', 'Plan B')}: <b>{planoB.nome}</b> ({planoB.preco} 🪙)</> : tr('Toque em 🅱️ num outro da lista pra marcar o Plano B (opcional).', 'Tap 🅱️ on another player to set a Plan B (optional).')}</p>
      {msg && <p style={{ color: RED, fontWeight: 800, fontSize: 13, margin: '4px 0 0' }}>{msg}</p>}
      <Btn cor={ROXO} onClick={() => void dar()}>✉️ {tr('Mandar o lance', 'Send the bid')}</Btn>
      <p style={{ fontSize: 11, fontWeight: 700, color: '#5a5240', margin: '6px 0 0' }}>{largada ? tr('Os envelopes abrem quando o dono mandar.', 'Envelopes open when the owner says so.') : tr(`Os envelopes abrem às ${hhmm(p.agora.fecha)}. Perdeu? O dinheiro volta e entra o Plano B.`, `Envelopes open at ${hhmm(p.agora.fecha)}. Lost? Money comes back and Plan B kicks in.`)}</p>
    </div>}
  </>
}

// ── 5 · tabela ────────────────────────────────────────────────────────────────────────────────────────────────
function Tabela({ p }: { p: Painel }) {
  return <div style={caixa}>
    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13.5, fontWeight: 700 }}>
      <thead><tr style={{ ...OSW, fontSize: 11, color: '#5a5240' }}><th style={{ textAlign: 'left' }}>#</th><th style={{ textAlign: 'left' }}>{tr('TIME', 'TEAM')}</th><th style={{ textAlign: 'right' }}>{tr('ÚLTIMA', 'LAST')}</th><th style={{ textAlign: 'right' }}>TOTAL</th></tr></thead>
      <tbody>{p.membros.map((m, i) => <tr key={m.uid} style={{ background: m.eu ? '#FFF4CC' : i === 0 ? '#FFE9A8' : undefined, borderTop: '1px solid #0001' }}>
        <td style={{ padding: '6px 4px' }}>{i + 1}º</td><td>{m.time}{m.eu ? ` · ${tr('você', 'you')}` : ''}</td>
        <td style={{ textAlign: 'right', color: GREEN }}>{m.ultima == null ? '—' : `${m.ultima >= 0 ? '+' : ''}${m.ultima}`}</td><td style={{ textAlign: 'right' }}><b>{m.total}</b></td></tr>)}</tbody>
    </table>
    <p style={{ fontSize: 11.5, fontWeight: 700, color: '#5a5240', margin: '8px 0 0' }}>{tr(`${p.feitas.length} de ${p.liga.rodadas} rodadas jogadas. A rodada só conta depois que acaba (21h10).`, `${p.feitas.length} of ${p.liga.rodadas} rounds played. A round only counts once it ends (9:10pm).`)}</p>
  </div>
}

// ── 6 · revelação ─────────────────────────────────────────────────────────────────────────────────────────────
function Revelacao({ r, onOk }: { r: Revel; onOk: () => void }) {
  return <>
    <Cab t={`✉️ ${tr('Envelopes abertos', 'Envelopes opened')}`} />
    {r.cartas.length === 0 && <div style={caixa}><p style={{ fontWeight: 700, margin: 0 }}>{tr('Ninguém deu lance desta vez.', 'Nobody bid this time.')}</p></div>}
    {r.cartas.map(c => <div key={c.carta} style={caixa}>
      <p style={tit}>{c.nome} <span style={{ fontSize: 11, color: '#5a5240' }}>({c.pos})</span></p>
      {c.lances.map((l, i) => <div key={i} style={{ display: 'flex', gap: 6, fontSize: 13.5, fontWeight: 700, padding: '3px 0', borderTop: '1px solid #0001' }}>
        <span style={{ flex: 1 }}>{l.status === 'levou' ? '🥇 ' : ''}<b>{l.time}</b>{l.eu ? ` · ${tr('você', 'you')}` : ''}</span><span>{l.valor} 🪙</span>
        <span style={{ width: 70, textAlign: 'right', color: l.status === 'levou' ? GREEN : RED }}>{l.status === 'levou' ? tr('levou', 'won') : l.status === 'planob' ? '🅱️ ' + (l.planob_nome ?? '') : tr('perdeu', 'lost')}</span>
      </div>)}
      {c.lances.some(l => l.eu && l.status !== 'levou') && <p style={{ fontSize: 12, fontWeight: 800, color: GREEN, margin: '6px 0 0' }}>💸 {tr('Suas moedas desse lance voltaram pro bolso.', 'Your coins from this bid came back.')}</p>}
    </div>)}
    {r.auto && r.auto.length > 0 && <div style={caixa}><p style={tit}>{tr('Vaga completada pelo jogo', 'Slot filled by the game')}</p>
      <p style={{ fontSize: 12.5, fontWeight: 700, margin: 0 }}>{tr('Entrou o livre mais barato da posição (cobrado do bolso; sem dinheiro, de graça):', 'The cheapest free player went in:')} <b>{r.auto.map(a => a.split('|')[1]?.replace(/-/g, ' ')).join(', ')}</b></p></div>}
    <Btn onClick={onOk}>{tr('Ver a liga', 'See the league')}</Btn>
  </>
}

// ── 7 · ao vivo ───────────────────────────────────────────────────────────────────────────────────────────────
type AoVivoDado = { cedo?: boolean; jogos: Jogo[] | null; times: { uid: string; time: string; eu: boolean; cartas: string[]; capitao: string | null }[]; nomes: Record<string, { n: string; c: string; p: Sec }> }
function AoVivo({ liga, dia, inicio }: { liga: string; dia: number | null; inicio: number | null }) {
  const [d, setD] = useState<AoVivoDado | null>(null)
  const [, tique] = useState(0)
  useEffect(() => { if (dia == null) return; void supabase.rpc('esc_fantasy_aovivo', { p_liga: liga, p_dia: dia }).then(({ data }) => setD(data as AoVivoDado)) }, [liga, dia])
  useEffect(() => { const t = setInterval(() => tique(n => n + 1), 1000); return () => clearInterval(t) }, [])
  if (dia == null) return <div style={caixa}><p style={{ fontWeight: 700, margin: 0 }}>{tr('A primeira rodada ainda não aconteceu. Ela passa aqui ao vivo às 21h.', 'No round yet. It plays here live at 9pm.')}</p></div>
  if (!d || !d.jogos) return <div style={caixa}><p style={{ fontWeight: 700, margin: 0 }}>{d?.cedo ? tr('A rodada começa às 21h.', 'The round starts at 9pm.') : tr('Carregando a rodada…', 'Loading the round…')}</p></div>
  const minuto = inicio == null ? 90 : Math.max(0, Math.min(90, Math.floor((Date.now() - inicio) / RODADA_DURA_MS * 90)))
  const acabou = minuto >= 90
  const dono = new Map<string, { time: string; eu: boolean; cap: boolean }>()
  for (const t of d.times) for (const c of t.cartas) dono.set(c, { time: t.time, eu: t.eu, cap: t.capitao === c })
  // pontos parciais: gol/assistência/lesão no minuto em que acontecem; resultado (vitória, sem sofrer gol) só no apito final
  const pts = new Map<string, number>()
  const add = (id: string, v: number) => pts.set(id, (pts.get(id) ?? 0) + v)
  const feed: { min: number; txt: string; v: number; eu: boolean }[] = []
  for (const j of d.jogos) {
    for (const l of j.lances) {
      if (l.min > minuto) continue
      if (l.tipo === 'gol') {
        const o = dono.get(l.id); if (o) { const v = PONTOS.gol * (o.cap ? 2 : 1); add(l.id, PONTOS.gol); feed.push({ min: l.min, txt: `⚽ ${d.nomes[l.id]?.n ?? l.id} (${o.time}) GOL!${o.cap ? ' 🟣' : ''}`, v, eu: o.eu }) }
        if (l.assist) { const a = dono.get(l.assist); if (a) { const v = PONTOS.assist * (a.cap ? 2 : 1); add(l.assist, PONTOS.assist); feed.push({ min: l.min, txt: `🅰️ ${d.nomes[l.assist]?.n ?? l.assist} (${a.time}) ${tr('assistência', 'assist')}`, v, eu: a.eu }) } }
      } else { const o = dono.get(l.id); if (o) { add(l.id, PONTOS.lesao); feed.push({ min: l.min, txt: `🚑 ${d.nomes[l.id]?.n ?? l.id} (${o.time}) ${tr('saiu machucado', 'injured')}`, v: PONTOS.lesao * (o.cap ? 2 : 1), eu: o.eu }) } }
    }
    if (acabou) for (const [xi, meus, deles] of [[j.xiCasa, j.gc, j.gf], [j.xiFora, j.gf, j.gc]] as const) for (const id of xi) {
      const nm = d.nomes[id]; if (!nm || !dono.has(id)) continue
      if (meus > deles) add(id, PONTOS.vitoria); else if (meus === deles) add(id, PONTOS.empate)
      if (deles === 0 && nm.p === 'GOL') add(id, PONTOS.semSofrerGol)
      if (deles === 0 && (nm.p === 'ZAG' || nm.p === 'LAT')) add(id, PONTOS.semSofrerDef)
      if (deles > 0 && nm.p === 'GOL') add(id, PONTOS.golSofridoGoleiro * deles)
    }
  }
  const parcial = d.times.map(t => ({ ...t, pts: t.cartas.reduce((s, c) => s + (pts.get(c) ?? 0) * (t.capitao === c ? 2 : 1), 0) })).sort((a, b) => b.pts - a.pts)
  const eu = d.times.find(t => t.eu)
  return <>
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
      <b style={{ ...OSW, fontSize: 16, flex: 1 }}>📺 {acabou ? tr('Rodada encerrada', 'Round over') : tr('Ao vivo', 'Live')}</b>
      <span style={{ ...OSW, fontSize: 14, background: acabou ? INK : RED, color: '#fff', borderRadius: 7, padding: '2px 8px' }}>{acabou ? tr('FIM', 'FT') : `● ${minuto}'`}</span>
    </div>
    <div style={caixa}><p style={tit}>{acabou ? tr('Pontos da rodada', 'Round points') : tr('Liga agora (parcial)', 'League now (live)')}</p>
      {parcial.map((t, i) => <div key={t.uid} style={{ display: 'flex', fontSize: 13.5, fontWeight: 700, padding: '4px 2px', borderTop: '1px solid #0001', background: t.eu ? '#d7f0dc' : undefined }}>
        <span style={{ width: 28 }}>{i + 1}º</span><span style={{ flex: 1 }}>{t.time}{t.eu ? ` · ${tr('você', 'you')}` : ''}</span><b style={{ color: t.pts >= 0 ? GREEN : RED }}>{t.pts >= 0 ? '+' : ''}{t.pts}</b></div>)}
    </div>
    <div style={caixa}><p style={tit}>{tr('Lances da liga', 'League highlights')}</p>
      {feed.length === 0 && <p style={{ fontSize: 13, fontWeight: 700, margin: 0 }}>{tr('Nada ainda. Segura o coração.', 'Nothing yet. Hold on.')}</p>}
      {feed.sort((a, b) => b.min - a.min).map((f, i) => <div key={i} style={{ fontSize: 12.5, fontWeight: 700, lineHeight: 1.8, background: f.eu ? '#FFF4CC' : undefined }}>
        <span style={{ ...OSW, fontSize: 10, border: `2px solid ${INK}`, borderRadius: 5, padding: '0 4px', background: GOLD }}>{f.min}'</span> {f.txt} <b style={{ color: f.v >= 0 ? GREEN : RED }}>{f.v >= 0 ? '+' : ''}{f.v}</b></div>)}
    </div>
    {eu && <div style={caixa}><p style={tit}>{tr('Seu time agora', 'Your team now')}</p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>{eu.cartas.map(c => { const v = (pts.get(c) ?? 0) * (eu.capitao === c ? 2 : 1)
        return <span key={c} style={{ ...OSW, fontSize: 12, border: `2.5px solid ${INK}`, borderRadius: 9, padding: '3px 7px', background: v > 0 ? '#d7f0dc' : v < 0 ? '#f7d9d3' : '#fff' }}>{d.nomes[c]?.n ?? c} {v >= 0 ? '+' : ''}{v}{eu.capitao === c ? ' 🟣' : ''}</span> })}</div>
    </div>}
    <p style={{ fontSize: 11.5, fontWeight: 700, color: '#5a5240' }}>{tr('Todos os jogos da rodada rolam juntos (~10 min). Vitória e jogo sem sofrer gol entram no apito final.', 'All matches run together (~10 min). Wins and clean sheets count at the final whistle.')}</p>
  </>
}

// ── 3 · pontos (provisório) ───────────────────────────────────────────────────────────────────────────────────
function Pontos() {
  const linhas: [string, string][] = [
    [tr('⚽ Gol', '⚽ Goal'), `+${PONTOS.gol}`], [tr('🅰️ Assistência', '🅰️ Assist'), `+${PONTOS.assist}`],
    [tr('🧤 Sem sofrer gol · goleiro', '🧤 Clean sheet · keeper'), `+${PONTOS.semSofrerGol}`], [tr('🛡️ Sem sofrer gol · zagueiro/lateral', '🛡️ Clean sheet · defender'), `+${PONTOS.semSofrerDef}`],
    [tr('✅ Vitória do clube (quem jogou)', '✅ Club win (who played)'), `+${PONTOS.vitoria}`], [tr('🤝 Empate', '🤝 Draw'), `+${PONTOS.empate}`],
    [tr('🥅 Gol sofrido · goleiro', '🥅 Goal conceded · keeper'), `${PONTOS.golSofridoGoleiro} ${tr('cada', 'each')}`], [tr('🚑 Saiu machucado', '🚑 Injured'), `${PONTOS.lesao}`],
    [tr('🟣 Capitão', '🟣 Captain'), `× ${PONTOS.capitao}`],
  ]
  return <div style={caixa}><p style={tit}>📏 {tr('Pontos por jogador, por rodada', 'Points per player, per round')}</p>
    {linhas.map(([a, b]) => <div key={a} style={{ display: 'flex', fontSize: 13.5, fontWeight: 700, padding: '5px 0', borderTop: '1px solid #0001' }}><span style={{ flex: 1 }}>{a}</span><b>{b}</b></div>)}
    <p style={{ fontSize: 11.5, fontWeight: 700, color: '#7a2a12', background: '#FFF4CC', border: `2px dashed ${RED}`, borderRadius: 10, padding: '6px 8px', margin: '8px 0 0' }}>⚠️ {tr('Números provisórios, ainda em teste.', 'Provisional numbers, still testing.')}</p>
    <p style={{ fontSize: 11.5, fontWeight: 700, color: '#5a5240', margin: '6px 0 0' }}>{tr('Os jogadores jogam pelo clube de verdade deles na Série A 2027 simulada do jogo. Reserva só pontua quando entra (titular descansando ou machucado). Preço sobe ou desce depois de cada rodada pelo que o jogador fez.', 'Players play for their real club in the game’s simulated 2027 Série A. Subs only score when they play. Prices move after each round.')}</p>
  </div>
}
