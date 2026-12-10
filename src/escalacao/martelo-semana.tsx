// ─── 📰 O MARTELO · EDIÇÃO DE SEGUNDA (10/12) ──────────────────────────────────────────────────────────────────────────
// A aba 🐤 Tuiter da Comunidade vira um JORNAL com 4 páginas (mockup aprovado: scripts/mockups/martelo-diario.png).
// Diego (10/12): "faça td p mim e futpoint apenas… qd tiver campeão fale os campeões… fale tb todos q subiram e todos q
// caíram… e faça a capa só disso… junte a sua divisão c/ sua semana". Então:
//   1 · Capa        — campeões de cada divisão + TODOS que subiram + TODOS que caíram (fechamento de segunda do ranking)
//   2 · Sua divisão — a sua semana (posição, pontos, títulos, subiu/caiu) + a tabela da divisão em que você está agora
//   3 · Colunas     — 4 colunistas (bots, sempre marcados) comentando OS DADOS da edição — nada inventado
//   4 · Tuiter      — o feed de sempre (`TuiterComunidade`)
// Banco: `esc_martelo_edicao()` (docs/sql/martelo-edicao-20261210.sql) lê `esc_div_hist` (a última segunda fechada). Antes
// da 1ª virada (14/12) devolve uma PRÉVIA ("se a semana fechasse agora") a partir do `esc_div_cache`, marcada na tela.
// Leitura só com a aba na tela, uma vez (a edição muda 1×/semana). Só Diego + Futpoint (mesma trava do Tuiter da Comunidade).
import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import { supabase } from '../lib/supabase'
import { tr } from './lang'
import { Escudo } from './escudos'
import { stripEmoji } from './apoio'
import { abrePerfilSolto, contaValida } from './amigos'
import { TuiterComunidade } from './tuiter-legends'

const INK = '#0C0C0C', GOLD = '#FFC400', CREME = '#F4ECD6', GREEN = '#1B7A3D', RED = '#C2452F', ROXO = '#7C3AED', FUNDO = '#191a16'
const OSW: CSSProperties = { fontFamily: 'Oswald, sans-serif', fontWeight: 700, textTransform: 'uppercase' }
const DIVS = ['', 'Série A', 'Série B', 'Série C', 'Série D', 'Várzea', 'Fila']
const nomeDiv = (n: number) => n === 5 ? tr('Várzea', 'Amateur') : n === 6 ? tr('Fila', 'Queue') : DIVS[n] ?? ''
const COR_DIV = ['', INK, ROXO, GREEN, RED, '#9b927c', '#fff']

type Time = { div: number; pos?: number; uid: string; nome: string | null; time: string | null; pts: number; t?: number; mov?: string }
type Edicao = { previa: boolean; semana: string; campeoes: Time[]; subiram: Time[]; cairam: Time[]
  eu: { div: number; pos: number; pts: number; t: number; mov: string | null; time: string | null } | null
  euFila: { pos: number; pts: number; t: number } | null }
type Linha = { pos: number; uid: string; nome: string | null; time: string | null; pts: number; t: number }
type Painel = { div: number; eu: { div: number; pos: number; pts: number; t: number } | null; linhas: Linha[] }

const nomeTime = (x: { time: string | null; nome: string | null }) => stripEmoji(x.time || x.nome || '').trim() || '—'
const dataBR = (iso: string, mais = 0) => { const d = new Date(`${iso}T12:00:00`); d.setDate(d.getDate() + mais); return d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }) }
/** pra onde o time foi: quem SOBE da div 2 vai pra 1; quem ENTRA veio da Fila (6) pra Várzea (5) */
const destino = (x: Time) => x.mov === 'sobe' ? x.div - 1 : x.mov === 'entra' ? 5 : x.mov === 'cai' ? x.div + 1 : 6
function semente(k: string) { let h = 2166136261; for (let i = 0; i < k.length; i++) { h ^= k.charCodeAt(i); h = Math.imul(h, 16777619) } return () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return ((h >>> 0) % 10000) / 10000 } }
const pega = <T,>(r: () => number, l: T[]) => l[Math.floor(r() * l.length) % l.length]

const PAGS = () => [tr('Capa', 'Front page'), tr('Sua divisão', 'Your division'), tr('Colunas', 'Columns'), 'Tuiter']

export function MarteloSemana({ visivel }: { visivel: boolean }) {
  const [pag, setPag] = useState(0)
  const [ed, setEd] = useState<Edicao | null | 'erro'>(null)
  const [painel, setPainel] = useState<Painel | null>(null)
  const [bat, setBat] = useState<Record<string, string>>({})
  const [busy, setBusy] = useState(false)
  const topo = useRef<HTMLDivElement>(null)
  const pediu = useRef(false)
  useEffect(() => {
    if (!visivel || pediu.current) return
    pediu.current = true
    void supabase.rpc('esc_martelo_edicao').then(({ data, error }) => setEd(error || !data || (data as { erro?: string }).erro ? 'erro' : data as Edicao), () => setEd('erro'))
    void supabase.rpc('esc_div_painel', { p_div: null }).then(({ data }) => { if (data) setPainel(data as Painel) }, () => {})
  }, [visivel])
  // 🖋 escudo de batismo pela CONTA (igual ao ranking por divisões)
  useEffect(() => {
    if (ed === null || ed === 'erro') return
    const uids = [...new Set([...ed.campeoes, ...ed.subiram, ...ed.cairam, ...(painel?.linhas ?? [])].map(x => x.uid).filter(u => /^[0-9a-f-]{36}$/.test(u)))]
    if (!uids.length) return
    void supabase.rpc('esc_batismos_das_contas', { p_uids: uids }).then(({ data }) => { if (data && typeof data === 'object') setBat(data as Record<string, string>) }, () => {})
  }, [ed, painel])
  const vai = (i: number) => { setPag(i); topo.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }) }
  const okEd = ed && ed !== 'erro' ? ed : null
  const colunas = useMemo(() => okEd ? montaColunas(okEd) : [], [okEd])
  const esc = (x: { uid: string; time: string | null; nome: string | null }, size = 22) => <Escudo nome={bat[x.uid] || nomeTime(x)} size={size} />

  async function compartilhar() {
    if (!okEd || busy) return
    setBusy(true)
    try {
      const blob = await storyBlob(okEd, pag === 1 ? 'divisao' : 'capa', painel)
      if (!blob) return
      const file = new File([blob], 'o-martelo.png', { type: 'image/png' })
      const sd = { files: [file], title: 'O MARTELO', text: tr('📰 O Martelo da semana — leilaolegends.com', '📰 This week’s O Martelo — leilaolegends.com') }
      if (navigator.canShare?.(sd)) { try { await navigator.share(sd) } catch { /* cancelou */ } return }
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a'); a.href = url; a.download = 'o-martelo.png'; a.click()
      setTimeout(() => URL.revokeObjectURL(url), 4000)
    } catch { /* imagem falhou — não trava a tela */ } finally { setBusy(false) }
  }

  const P = PAGS()
  return (
    <div ref={topo} style={{ background: FUNDO, borderRadius: 14, padding: 12, color: CREME, scrollMarginTop: 90 }}>
      {/* cabeçalho do jornal */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, paddingBottom: 8, borderBottom: `3px double ${GOLD}` }}>
        <span style={{ width: 42, height: 42, borderRadius: '50%', background: GOLD, border: '3px solid #000', display: 'grid', placeItems: 'center', fontSize: 20, flex: 'none' }}>🔨</span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <b style={{ ...OSW, fontSize: 24, display: 'block', lineHeight: 1 }}>O Martelo</b>
          <span style={{ ...OSW, fontSize: 10.5, color: GOLD, letterSpacing: '.06em' }}>{okEd ? (okEd.previa ? tr(`Prévia da semana · 1ª edição ${dataBR(okEd.semana, 7)}`, `Week preview · 1st edition ${dataBR(okEd.semana, 7)}`) : tr(`Edição de segunda · ${dataBR(okEd.semana, 7)}`, `Monday edition · ${dataBR(okEd.semana, 7)}`)) : tr('Edição de segunda', 'Monday edition')}</span>
        </div>
        {pag < 2 && okEd && <button onClick={() => void compartilhar()} disabled={busy} title={tr('Gerar imagem pra story', 'Make a story image')} style={{ ...OSW, fontSize: 11, background: GREEN, color: '#fff', border: '2px solid #000', borderRadius: 9, padding: '6px 9px', boxShadow: '2px 2px 0 #000', cursor: 'pointer', opacity: busy ? .6 : 1 }}>📲 {tr('Story', 'Story')}</button>}
      </div>
      {/* páginas */}
      <div style={{ display: 'flex', gap: 4, margin: '8px 0 10px' }}>
        {P.map((p, i) => <button key={p} onClick={() => vai(i)} style={{ ...OSW, flex: 1, fontSize: 11, background: 'transparent', color: pag === i ? GOLD : '#b8b7a6', border: 0, borderBottom: `3px solid ${pag === i ? GOLD : '#3a3426'}`, padding: '5px 0', cursor: 'pointer' }}>{p}</button>)}
      </div>

      {pag < 3 && ed === null && <p style={{ textAlign: 'center', padding: 16, color: '#b8b7a6', fontWeight: 700 }}>{tr('Rodando a rotativa…', 'Printing…')}</p>}
      {pag < 3 && ed === 'erro' && <p style={{ textAlign: 'center', padding: 16, color: '#ff9c8c', fontWeight: 700 }}>{tr('Não deu pra carregar a edição agora.', 'Couldn’t load this edition right now.')}</p>}

      {pag === 0 && okEd && <>
        <Kicker>{okEd.previa ? tr('Se a semana fechasse agora', 'If the week closed now') : tr('Ranking da semana · virada de divisões', 'Weekly ranking · division turnover')}</Kicker>
        <h2 style={{ ...OSW, fontSize: 44, lineHeight: .95, margin: '2px 0 8px' }}>{tr('Sobe e ', 'Up and ')}<span style={{ color: GOLD }}>{tr('desce', 'down')}</span></h2>
        {okEd.previa && <p style={{ fontSize: 12, color: '#d8cfb4', margin: '0 0 8px' }}>{tr('A primeira virada é na segunda à meia-noite. Até lá, o Martelo mostra como ficaria com os pontos de agora.', 'The first turnover is Monday at midnight. Until then, O Martelo shows how it would look with the current points.')}</p>}
        <Bloco titulo={tr('🏆 Campeões da semana', '🏆 Champions of the week')} cor={GOLD}>
          {okEd.campeoes.length === 0 && <Vazio>{tr('Ninguém pontuou ainda.', 'Nobody scored yet.')}</Vazio>}
          {okEd.campeoes.map(c => (
            <Linha key={c.div} uid={c.uid}>
              <Selo div={c.div} />{esc(c, 24)}
              <b style={{ ...OSW, flex: 1, fontSize: 14, minWidth: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{nomeTime(c)}</b>
              <span style={{ fontSize: 11.5, color: '#d8cfb4', whiteSpace: 'nowrap' }}>{c.pts} pts · {c.t ?? 0} 🏆</span>
            </Linha>
          ))}
        </Bloco>
        <Movimento titulo={tr('⬆️ Todos que subiram', '⬆️ Everyone promoted')} cor="#5fd38a" lista={okEd.subiram} esc={esc} sobe />
        <Movimento titulo={tr('⬇️ Todos que caíram', '⬇️ Everyone relegated')} cor="#ff8a75" lista={okEd.cairam} esc={esc} />
      </>}

      {pag === 1 && okEd && <SuaDivisao ed={okEd} painel={painel} esc={esc} />}

      {pag === 2 && okEd && <>
        <Kicker>{tr('Opinião · os colunistas do Martelo', 'Opinion · O Martelo’s columnists')}</Kicker>
        <h2 style={{ ...OSW, fontSize: 44, lineHeight: .95, margin: '2px 0 8px' }}>{tr('Colu', 'Colu')}<span style={{ color: GOLD }}>{tr('nas', 'mns')}</span></h2>
        {colunas.map(c => (
          <div key={c.quem} style={{ display: 'flex', gap: 9, padding: '9px 0', borderTop: '1px dashed #4a4330' }}>
            <span style={{ ...OSW, width: 34, height: 34, flex: 'none', borderRadius: '50%', background: c.cor, border: '2px solid #000', display: 'grid', placeItems: 'center', fontSize: 12, color: '#fff' }}>{c.ini}</span>
            <div><b style={{ ...OSW, fontSize: 13, color: GOLD }}>{c.quem}</b><p style={{ margin: '2px 0 0', fontSize: 13, lineHeight: 1.35 }}>{c.texto}</p></div>
          </div>
        ))}
        <p style={{ fontSize: 10.5, color: '#8f8a76', marginTop: 6 }}>{tr('🤖 Os colunistas são personagens do jogo e comentam só o que aconteceu no ranking.', '🤖 The columnists are game characters and only comment on what happened in the ranking.')}</p>
      </>}

      {pag === 3 && <TuiterComunidade visivel={visivel && pag === 3} />}

      {/* navegação */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12 }}>
        <button onClick={() => vai(pag - 1)} disabled={pag === 0} style={{ ...OSW, fontSize: 13, background: 'transparent', color: '#b8b7a6', border: 0, cursor: 'pointer', visibility: pag === 0 ? 'hidden' : 'visible' }}>← {P[pag - 1] ?? ''}</button>
        {pag < 3 && <button onClick={() => vai(pag + 1)} style={{ ...OSW, fontSize: 13, background: GOLD, color: INK, border: '2px solid #000', borderRadius: 9, padding: '7px 13px', boxShadow: '3px 3px 0 #000', cursor: 'pointer' }}>{P[pag + 1]} →</button>}
      </div>
    </div>
  )
}

function Kicker({ children }: { children: React.ReactNode }) { return <em style={{ ...OSW, fontStyle: 'normal', fontSize: 11, color: GOLD, letterSpacing: '.05em' }}>{children}</em> }
function Vazio({ children }: { children: React.ReactNode }) { return <p style={{ fontSize: 12, color: '#b8b7a6', margin: '4px 0' }}>{children}</p> }
function Selo({ div }: { div: number }) {
  const curto = div === 5 ? tr('VÁRZ', 'AMAT') : div === 6 ? tr('FILA', 'QUEUE') : DIVS[div].replace('Série ', '')
  return <span style={{ ...OSW, minWidth: 30, textAlign: 'center', fontSize: 10.5, padding: '2px 4px', borderRadius: 6, background: COR_DIV[div], color: div === 1 ? GOLD : div === 6 ? INK : '#fff', border: '1.5px solid #000' }}>{curto}</span>
}
function Bloco({ titulo, cor, children }: { titulo: string; cor: string; children: React.ReactNode }) {
  return <div style={{ background: '#211e15', border: '1.5px solid #4a4330', borderRadius: 12, padding: '8px 10px', marginTop: 8 }}><b style={{ ...OSW, fontSize: 13, color: cor }}>{titulo}</b>{children}</div>
}
function Linha({ uid, children }: { uid: string; children: React.ReactNode }) {
  const ok = contaValida(uid)
  return <div onClick={() => { if (ok) abrePerfilSolto(uid) }} style={{ display: 'flex', alignItems: 'center', gap: 7, padding: '5px 0', borderTop: '1px solid #2f2a1f', cursor: ok ? 'pointer' : 'default' }}>{children}</div>
}
function Movimento({ titulo, cor, lista, esc, sobe = false }: { titulo: string; cor: string; lista: Time[]; esc: (x: Time, s?: number) => React.ReactNode; sobe?: boolean }) {
  // agrupado pelo destino: "pra Série A", "pra Série B"… (quem sai da Várzea volta pra Fila)
  const grupos = new Map<number, Time[]>()
  for (const x of lista) { const d = destino(x); grupos.set(d, [...(grupos.get(d) ?? []), x]) }
  return (
    <Bloco titulo={titulo} cor={cor}>
      {lista.length === 0 && <Vazio>{tr('Ninguém nesta semana.', 'Nobody this week.')}</Vazio>}
      {[...grupos.entries()].sort((a, b) => a[0] - b[0]).map(([d, l]) => (
        <div key={d} style={{ marginTop: 6 }}>
          <span style={{ ...OSW, fontSize: 10.5, color: '#b8b7a6' }}>{sobe ? tr(`pra ${nomeDiv(d)}`, `to ${nomeDiv(d)}`) : d === 6 ? tr('voltam pra Fila', 'back to the queue') : tr(`pra ${nomeDiv(d)}`, `to ${nomeDiv(d)}`)}</span>
          {l.map(x => <Linha key={x.uid} uid={x.uid}>{esc(x)}<span style={{ flex: 1, fontSize: 13, fontWeight: 700, minWidth: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{nomeTime(x)}</span><span style={{ fontSize: 11, color: '#b8b7a6', whiteSpace: 'nowrap' }}>{x.pos}º · {x.pts} pts</span></Linha>)}
        </div>
      ))}
    </Bloco>
  )
}

function SuaDivisao({ ed, painel, esc }: { ed: Edicao; painel: Painel | null; esc: (x: { uid: string; time: string | null; nome: string | null }, s?: number) => React.ReactNode }) {
  const eu = ed.eu
  const destinoEu = eu ? (eu.mov === 'entra' ? 5 : eu.mov === 'sobe' ? eu.div - 1 : eu.mov === 'cai' ? eu.div + 1 : eu.mov === 'sai' ? 6 : eu.div) : null
  const titulo = ed.previa
    ? (!eu ? tr('Você na Fila', 'You in the queue') : eu.mov === 'sobe' || eu.mov === 'entra' ? tr(`Você subiria pra ${nomeDiv(destinoEu!)}`, `You’d go up to ${nomeDiv(destinoEu!)}`) : eu.mov === 'cai' || eu.mov === 'sai' ? tr(`Você cairia pra ${nomeDiv(destinoEu!)}`, `You’d drop to ${nomeDiv(destinoEu!)}`) : tr(`Você na ${nomeDiv(eu.div)}`, `You in ${nomeDiv(eu.div)}`))
    : (!eu ? tr('Sua divisão', 'Your division') : eu.mov === 'sobe' || eu.mov === 'entra' ? tr(`Você chegou na ${nomeDiv(destinoEu!)}`, `You made it to ${nomeDiv(destinoEu!)}`) : eu.mov === 'cai' || eu.mov === 'sai' ? tr(`Você caiu pra ${nomeDiv(destinoEu!)}`, `You dropped to ${nomeDiv(destinoEu!)}`) : tr(`Você segue na ${nomeDiv(eu.div)}`, `You stay in ${nomeDiv(eu.div)}`))
  const fila = ed.euFila
  const d = painel?.div ?? 6
  return <>
    <Kicker>{ed.previa ? tr('Sua semana até agora', 'Your week so far') : tr('Sua semana · como fechou', 'Your week · how it closed')}</Kicker>
    <h2 style={{ ...OSW, fontSize: 36, lineHeight: .98, margin: '2px 0 8px' }}>{titulo}</h2>
    {/* sua semana */}
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 6 }}>
      {(eu ? [[`${eu.pos}º`, tr(`na ${nomeDiv(eu.div)}`, `in ${nomeDiv(eu.div)}`)], [String(eu.pts), tr('pontos', 'points')], [String(eu.t), tr('títulos', 'titles')]]
        : fila ? [[`${fila.pos}º`, tr('na Fila', 'in queue')], [String(fila.pts), tr('pontos', 'points')], [String(fila.t), tr('títulos', 'titles')]]
        : [['—', tr('sem pontos', 'no points')], ['0', tr('pontos', 'points')], ['0', tr('títulos', 'titles')]]).map(([v, l]) => (
        <div key={l} style={{ background: '#211e15', border: '1.5px solid #4a4330', borderRadius: 10, padding: '6px 8px' }}><b style={{ ...OSW, fontSize: 26, color: GOLD, display: 'block', lineHeight: 1.05 }}>{v}</b><small style={{ fontSize: 11, color: '#d8cfb4' }}>{l}</small></div>
      ))}
    </div>
    {!eu && <p style={{ fontSize: 12, color: '#d8cfb4', margin: '8px 0 0' }}>{tr('Os 4 primeiros da Fila entram na Várzea na segunda. Título em sala online vale ponto.', 'The top 4 in the queue join the Amateur division on Monday. Online room titles score points.')}</p>}
    {/* a tabela da divisão em que você está agora */}
    <div style={{ background: CREME, color: INK, border: '3px solid #000', borderRadius: 14, padding: 10, marginTop: 10, boxShadow: '3px 3px 0 #000' }}>
      <em style={{ ...OSW, fontStyle: 'normal', fontSize: 11, color: ROXO }}>{tr(`${nomeDiv(d)} · como está agora`, `${nomeDiv(d)} · right now`)}</em>
      {!painel && <p style={{ fontSize: 12, fontWeight: 700 }}>{tr('Carregando…', 'Loading…')}</p>}
      {painel && painel.linhas.length === 0 && <p style={{ fontSize: 12, fontWeight: 700 }}>{tr('Ninguém pontuou ainda nesta semana.', 'Nobody has scored this week yet.')}</p>}
      {painel && painel.linhas.length > 0 && <>
        <div style={{ display: 'flex', gap: 6, padding: '6px 4px 2px', ...OSW, fontSize: 9.5, color: '#5a5240' }}><span style={{ width: 24 }}>#</span><span style={{ flex: 1 }}>{tr('Clube', 'Club')}</span><span style={{ width: 28, textAlign: 'center' }}>PTS</span><span style={{ width: 18, textAlign: 'center' }}>T</span></div>
        {painel.linhas.map(l => {
          const me = !!painel.eu && painel.eu.div === d && painel.eu.pos === l.pos
          const zonaSobe = d !== 6 && l.pos <= 4, zonaCai = d !== 6 && l.pos > 16
          return <div key={l.pos} onClick={() => { if (contaValida(l.uid)) abrePerfilSolto(l.uid) }} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '4px', borderTop: '1px solid #d8ccab', background: me ? GOLD : zonaSobe ? '#d7f0dc' : zonaCai ? '#f7d9d3' : undefined, borderRadius: me ? 7 : 0, fontWeight: me ? 800 : 600, cursor: contaValida(l.uid) ? 'pointer' : 'default' }}>
            <span style={{ ...OSW, width: 24, fontSize: 12 }}>{l.pos}</span>
            {esc(l, 20)}
            <span style={{ flex: 1, fontSize: 12.5, minWidth: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{nomeTime(l)}</span>
            <span style={{ ...OSW, width: 28, textAlign: 'center', fontSize: 12.5 }}>{l.pts}</span><span style={{ ...OSW, width: 18, textAlign: 'center', fontSize: 12, color: '#5a5240' }}>{l.t}</span>
          </div>
        })}
      </>}
      {painel?.eu && painel.eu.div !== 6 && (
        <div style={{ background: '#fff', border: '2.5px solid #000', borderRadius: 10, padding: '7px 9px', marginTop: 8, fontSize: 12.5 }}>
          <b style={{ ...OSW, fontSize: 12 }}>🎯 {d === 1 ? tr('Pro pódio', 'For the podium') : tr('Pra subir', 'To go up')}</b><br />
          {painel.eu.pos <= 4 ? tr(`Você está no G4. Segura até domingo à noite!`, `You are top 4. Hold it until Sunday night!`) : tr(`Ficar entre os 4 primeiros da ${nomeDiv(d)} até domingo à noite.`, `Finish top 4 in ${nomeDiv(d)} by Sunday night.`)}
        </div>
      )}
    </div>
  </>
}

// ── os colunistas: personagens fixos, comentando SÓ o que está na edição ──
type Coluna = { quem: string; ini: string; cor: string; texto: string }
function montaColunas(ed: Edicao): Coluna[] {
  const r = semente(ed.semana + (ed.previa ? 'p' : ''))
  const campA = ed.campeoes.find(c => c.div === 1)
  const caiuA = ed.cairam.filter(c => c.div === 1)
  const subiuA = ed.subiram.filter(c => c.div === 2)
  const nomes = (l: Time[]) => l.slice(0, 3).map(nomeTime).join(', ')
  const out: Coluna[] = []
  if (campA) out.push({ quem: tr('Zé Martelada · editor', 'Zé Martelada · editor'), ini: 'ZM', cor: ROXO, texto: pega(r, [
    tr(`${nomeTime(campA)} manda na Série A: ${campA.pts} pontos e ${campA.t ?? 0} títulos na semana. Quem quiser derrubar, que se mexa.`, `${nomeTime(campA)} rules Série A: ${campA.pts} points and ${campA.t ?? 0} titles this week. Anyone who wants them out, get moving.`),
    tr(`Semana de dono: ${nomeTime(campA)} no topo da A com ${campA.pts} pontos. O resto ficou olhando.`, `A week with an owner: ${nomeTime(campA)} on top of A with ${campA.pts} points. Everyone else just watched.`)]) })
  if (caiuA.length) out.push({ quem: tr('Seu Contrário · o do contra', 'Mr. Contrary · always against'), ini: 'SC', cor: '#333', texto: pega(r, [
    tr(`Todo mundo vai rir de quem caiu da A (${nomes(caiuA)}). Eu não: segunda que vem estão de volta. Ou não.`, `Everyone will laugh at who dropped from A (${nomes(caiuA)}). Not me: they’ll be back next Monday. Or not.`),
    tr(`Caiu da A? ${nomes(caiuA)}. Eu avisei. Ninguém me ouve.`, `Dropped from A? ${nomes(caiuA)}. I warned you. Nobody listens.`)]) })
  if (subiuA.length) out.push({ quem: tr('Vovô do Rádio · memória', 'Grandpa Radio · memories'), ini: 'VR', cor: GREEN, texto: pega(r, [
    tr(`No meu tempo, subir pra Série A era festa de rua. ${nomes(subiuA)}: aproveitem, que lá em cima o ar é rarefeito.`, `In my day, going up to Série A meant a street party. ${nomes(subiuA)}: enjoy it, the air is thin up there.`),
    tr(`Chegaram na A: ${nomes(subiuA)}. Já vi muito time subir e descer no mesmo mês. Veremos.`, `Made it to A: ${nomes(subiuA)}. I’ve seen many teams go up and down in the same month. We’ll see.`)]) })
  const eu = ed.eu
  out.push({ quem: tr('Dona Cida · arquibancada', 'Dona Cida · the stands'), ini: 'DC', cor: RED, texto: !eu
    ? tr(`"Meu filho, cadê os pontos? Joga uma sala e me tira dessa Fila!"`, `"Son, where are the points? Play a room and get us out of this queue!"`)
    : eu.mov === 'sobe' || eu.mov === 'entra' ? tr(`"Subimos! Agora é ${nomeDiv(eu.mov === 'entra' ? 5 : eu.div - 1)}, mãe!"`, `"We’re going up! ${nomeDiv(eu.mov === 'entra' ? 5 : eu.div - 1)} now, mom!"`)
    : eu.mov === 'cai' || eu.mov === 'sai' ? tr(`"Caímos… mas eu não largo esse time. Semana que vem a gente volta."`, `"We dropped… but I’m not leaving this team. We’ll be back next week."`)
    : tr(`"${eu.pos}º na ${nomeDiv(eu.div)}. Dá pra mais, mas tô orgulhosa."`, `"${eu.pos}th in ${nomeDiv(eu.div)}. We can do better, but I’m proud."`) })
  return out
}

// ── 📲 imagem em pé pra story (1080×1920), a mesma página ──
async function storyBlob(ed: Edicao, qual: 'capa' | 'divisao', painel: Painel | null): Promise<Blob | null> {
  try { await document.fonts.load('700 40px Oswald') } catch { /* segue com a fonte que tiver */ }
  const W = 1080, H = 1920, L = 80, R = W - 80
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H
  const x = cv.getContext('2d'); if (!x) return null
  const OS = 'Oswald, sans-serif'
  x.fillStyle = '#14120c'; x.fillRect(0, 0, W, H)
  x.fillStyle = GOLD; x.beginPath(); x.arc(L + 40, 130, 40, 0, 7); x.fill()
  x.font = '44px sans-serif'; x.textAlign = 'center'; x.fillStyle = INK; x.fillText('🔨', L + 40, 146)
  x.textAlign = 'left'; x.fillStyle = CREME; x.font = `700 64px ${OS}`; x.fillText('O MARTELO', L + 100, 150)
  x.fillStyle = GOLD; x.font = `700 26px ${OS}`; x.fillText(ed.previa ? tr('PRÉVIA DA SEMANA', 'WEEK PREVIEW') : tr(`EDIÇÃO DE SEGUNDA · ${dataBR(ed.semana, 7)}`, `MONDAY EDITION · ${dataBR(ed.semana, 7)}`), L + 100, 190)
  x.fillRect(L, 222, R - L, 4); x.fillRect(L, 232, R - L, 2)
  let y = 360
  const linha = (txt: string, cor: string, tam = 34, peso = 700) => { x.fillStyle = cor; x.font = `${peso} ${tam}px ${OS}`; x.fillText(txt.length > 34 ? txt.slice(0, 33) + '…' : txt, L, y); y += tam + 16 }
  if (qual === 'capa') {
    x.fillStyle = CREME; x.font = `700 140px ${OS}`; x.fillText(tr('SOBE E', 'UP AND'), L, y); y += 140
    x.fillStyle = GOLD; x.fillText(tr('DESCE', 'DOWN'), L, y); y += 90
    linha(tr('🏆 CAMPEÕES', '🏆 CHAMPIONS'), GOLD, 36)
    for (const c of ed.campeoes) linha(`${nomeDiv(c.div)} · ${nomeTime(c)}`, CREME, 34, 600)
    y += 20; linha(tr(`⬆️ SUBIRAM: ${ed.subiram.length}`, `⬆️ PROMOTED: ${ed.subiram.length}`), '#5fd38a', 36)
    for (const c of ed.subiram.filter(s => s.div === 2)) linha(tr(`pra Série A · ${nomeTime(c)}`, `to Série A · ${nomeTime(c)}`), CREME, 32, 600)
    y += 20; linha(tr(`⬇️ CAÍRAM: ${ed.cairam.length}`, `⬇️ RELEGATED: ${ed.cairam.length}`), '#ff8a75', 36)
    for (const c of ed.cairam.filter(s => s.div === 1)) linha(tr(`pra Série B · ${nomeTime(c)}`, `to Série B · ${nomeTime(c)}`), CREME, 32, 600)
  } else {
    const eu = ed.eu
    x.fillStyle = CREME; x.font = `700 120px ${OS}`; x.fillText(tr('SUA', 'YOUR'), L, y); y += 120
    x.fillStyle = GOLD; x.fillText(tr('SEMANA', 'WEEK'), L, y); y += 90
    if (eu) { linha(nomeTime({ time: eu.time, nome: null }), CREME, 54); linha(tr(`${eu.pos}º na ${nomeDiv(eu.div)} · ${eu.pts} pts · ${eu.t} títulos`, `#${eu.pos} in ${nomeDiv(eu.div)} · ${eu.pts} pts · ${eu.t} titles`), GOLD, 36) }
    y += 20
    if (painel) for (const l of painel.linhas.slice(0, 12)) linha(`${l.pos}. ${nomeTime(l)} · ${l.pts}`, painel.eu?.pos === l.pos ? GOLD : CREME, 32, 600)
  }
  x.textAlign = 'center'; x.fillStyle = GOLD; x.font = `700 44px ${OS}`; x.fillText('⚽ leilaolegends.com', W / 2, H - 90)
  return new Promise(res => cv.toBlob(b => res(b), 'image/png'))
}
