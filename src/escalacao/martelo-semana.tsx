// ─── 📰 O MARTELO · EDIÇÃO DE SEGUNDA (10/12) ──────────────────────────────────────────────────────────────────────────
// A aba 🐤 Tuiter da Comunidade vira um JORNAL (só Diego + Futpoint, mesma trava `useTuiterComunidade`).
// Diego (10/12): "qd tiver campeão fale os campeões… fale tb todos q subiram e todos q caíram… a capa só disso". Depois do 1º
// teste (10/12, 01h43): "Sua divisão não tem necessidade de ter a tabela e essa sub aba… a capa queria com cara de notícias… faltou
// falar da Fila, que também conta como se fosse uma divisão… e as cores estão apagadas". Então são 3 páginas:
//   1 · Capa    — jornal de papel (o MESMO visual do O Martelo do fim de sala, `jornal-sala.tsx`): manchete, campeões de cada
//                 divisão E da Fila, todos que sobem (inclusive Fila → Várzea) e todos que caem (inclusive Várzea → Fila)
//   2 · Colunas — 4 colunistas (personagens, sempre marcados) comentando só os dados da edição
//   3 · Tuiter  — o feed de sempre (`TuiterComunidade`)
// ⚠️ A Comunidade apaga o fundo do 1º <div> de cada aba (`.ll-hub-community-panel>div`, online-lobby-layout.css): por isso o
// jornal fica DENTRO de um <div> sem estilo — senão o papel some e o texto fica sem contraste (foi o "cores apagadas").
// Banco: `esc_martelo_edicao()` (docs/sql/martelo-edicao-20261210.sql). Antes da 1ª virada (14/12) é PRÉVIA, escrito na tela.
import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import { supabase } from '../lib/supabase'
import { tr } from './lang'
import { Escudo } from './escudos'
import { stripEmoji } from './apoio'
import { abrePerfilSolto, contaValida } from './amigos'
import { TuiterComunidade } from './tuiter-legends'

const INK = '#0C0C0C', PAPEL = '#FBF6E9', VERM = '#B23A2A', GOLD = '#FFC400', GREEN = '#1B7A3D', ROXO = '#7C3AED', RED = '#C2452F'
const SERIF: CSSProperties = { fontFamily: "Georgia, 'Times New Roman', serif" }
const COND: CSSProperties = { fontFamily: 'Oswald, sans-serif', fontWeight: 700 }
const DIVS = ['', 'Série A', 'Série B', 'Série C', 'Série D', 'Várzea', 'Fila']
const nomeDiv = (n: number) => n === 5 ? tr('Várzea', 'Amateur') : n === 6 ? tr('Fila', 'Queue') : DIVS[n] ?? ''
const COR_DIV = ['', INK, ROXO, GREEN, RED, '#8a816b', '#5a5240']

type Time = { div: number; pos?: number; uid: string; nome: string | null; time: string | null; pts: number; t?: number; mov?: string }
type Edicao = { previa: boolean; semana: string; campeoes: Time[]; subiram: Time[]; cairam: Time[]
  eu: { div: number; pos: number; pts: number; t: number; mov: string | null; time: string | null } | null
  euFila: { pos: number; pts: number; t: number } | null }

const nomeTime = (x: { time: string | null; nome: string | null }) => stripEmoji(x.time || x.nome || '').trim() || '—'
const dataBR = (iso: string, mais = 0) => { const d = new Date(`${iso}T12:00:00`); d.setDate(d.getDate() + mais); return d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }) }
/** pra onde o time vai: SOBE da div 2 → 1; ENTRA = da Fila (6) pra Várzea (5); CAI da 1 → 2; SAI = da Várzea pra Fila */
const destino = (x: Time) => x.mov === 'sobe' ? x.div - 1 : x.mov === 'entra' ? 5 : x.mov === 'cai' ? x.div + 1 : 6
function semente(k: string) { let h = 2166136261; for (let i = 0; i < k.length; i++) { h ^= k.charCodeAt(i); h = Math.imul(h, 16777619) } return () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return ((h >>> 0) % 10000) / 10000 } }
const pega = <T,>(r: () => number, l: T[]) => l[Math.floor(r() * l.length) % l.length]

const PAGS = () => [tr('Capa', 'Front page'), tr('Colunas', 'Columns'), 'Tuiter']

export function MarteloSemana({ visivel }: { visivel: boolean }) {
  // 👇 <div> sem estilo de propósito (ver o ⚠️ lá em cima)
  return <div><Jornal visivel={visivel} /></div>
}

function Jornal({ visivel }: { visivel: boolean }) {
  const [pag, setPag] = useState(0)
  const [ed, setEd] = useState<Edicao | null | 'erro'>(null)
  const [bat, setBat] = useState<Record<string, string>>({})
  const [busy, setBusy] = useState(false)
  const topo = useRef<HTMLDivElement>(null)
  const pediu = useRef(false)
  useEffect(() => {
    if (!visivel || pediu.current) return
    pediu.current = true
    void supabase.rpc('esc_martelo_edicao').then(({ data, error }) => setEd(error || !data || (data as { erro?: string }).erro ? 'erro' : data as Edicao), () => setEd('erro'))
  }, [visivel])
  // 🖋 escudo de batismo pela CONTA (igual ao ranking por divisões)
  useEffect(() => {
    if (ed === null || ed === 'erro') return
    const uids = [...new Set([...ed.campeoes, ...ed.subiram, ...ed.cairam].map(x => x.uid).filter(u => /^[0-9a-f-]{36}$/.test(u)))]
    if (!uids.length) return
    void supabase.rpc('esc_batismos_das_contas', { p_uids: uids }).then(({ data }) => { if (data && typeof data === 'object') setBat(data as Record<string, string>) }, () => {})
  }, [ed])
  const vai = (i: number) => { setPag(i); topo.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }) }
  const okEd = ed && ed !== 'erro' ? ed : null
  const colunas = useMemo(() => okEd ? montaColunas(okEd) : [], [okEd])
  const esc = (x: { uid: string; time: string | null; nome: string | null }, size = 22) => <Escudo nome={bat[x.uid] || nomeTime(x)} size={size} />

  async function compartilhar() {
    if (!okEd || busy) return
    setBusy(true)
    try {
      const blob = await storyBlob(okEd)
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
  const edicao = okEd ? (okEd.previa ? tr(`PRÉVIA · 1ª EDIÇÃO ${dataBR(okEd.semana, 7)}`, `PREVIEW · 1st EDITION ${dataBR(okEd.semana, 7)}`) : tr(`EDIÇÃO DE SEGUNDA · ${dataBR(okEd.semana, 7)}`, `MONDAY EDITION · ${dataBR(okEd.semana, 7)}`)) : tr('EDIÇÃO DE SEGUNDA', 'MONDAY EDITION')
  return (
    <div ref={topo} style={{ background: PAPEL, color: INK, border: `4px solid ${INK}`, borderRadius: 14, boxShadow: `5px 5px 0 0 ${INK}`, padding: '14px 14px 12px', scrollMarginTop: 90 }}>
      {/* cabeçalho do jornal (o mesmo do O Martelo de fim de sala) */}
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 8 }}>
        <span style={{ ...SERIF, fontWeight: 700, fontSize: 28, lineHeight: 1 }}>O <span style={{ color: VERM }}>MARTELO</span></span>
        <span style={{ ...COND, fontSize: 9.5, color: 'rgba(0,0,0,.65)', textAlign: 'right', lineHeight: 1.4 }}>{edicao}<br />{tr('RANKING DA SEMANA', 'WEEKLY RANKING')}</span>
      </div>
      <div style={{ borderTop: `3px solid ${INK}`, borderBottom: `1.5px solid ${INK}`, height: 4, margin: '8px 0 0' }} />
      {/* páginas */}
      <div style={{ display: 'flex', gap: 4, margin: '6px 0 4px', borderBottom: `3px solid ${INK}` }}>
        {P.map((p, i) => <button key={p} onClick={() => vai(i)} style={{ ...COND, flex: 1, fontSize: 12, textTransform: 'uppercase', background: pag === i ? INK : 'transparent', color: pag === i ? GOLD : 'rgba(0,0,0,.6)', border: 0, borderRadius: '8px 8px 0 0', padding: '6px 0', cursor: 'pointer' }}>{p}</button>)}
      </div>

      {pag < 2 && ed === null && <p style={{ textAlign: 'center', padding: 16, fontWeight: 700, color: 'rgba(0,0,0,.6)' }}>{tr('Rodando a rotativa…', 'Printing…')}</p>}
      {pag < 2 && ed === 'erro' && <p style={{ textAlign: 'center', padding: 16, fontWeight: 700, color: VERM }}>{tr('Não deu pra carregar a edição agora.', 'Couldn’t load this edition right now.')}</p>}

      {pag === 0 && okEd && <Capa ed={okEd} esc={esc} />}

      {pag === 1 && okEd && <>
        <h2 style={{ ...SERIF, fontWeight: 700, fontSize: 22, lineHeight: 1.12, margin: '12px 0 4px', textTransform: 'uppercase' }}>{tr('A opinião da redação', 'The newsroom’s opinion')}</h2>
        <p style={{ ...SERIF, fontStyle: 'italic', fontSize: 12.5, margin: '0 0 8px', color: 'rgba(0,0,0,.75)' }}>{tr('Quatro vozes, a mesma semana.', 'Four voices, the same week.')}</p>
        <div style={{ border: `3px solid ${INK}`, borderRadius: 8, overflow: 'hidden', background: '#fff' }}>
          {colunas.map((c, i) => (
            <div key={c.quem} style={{ display: 'flex', gap: 9, padding: '10px', borderTop: i ? '1.5px solid rgba(0,0,0,.1)' : 0, borderLeft: `6px solid ${c.cor}` }}>
              <span style={{ ...COND, width: 34, height: 34, flex: 'none', borderRadius: '50%', background: c.cor, border: `2px solid ${INK}`, display: 'grid', placeItems: 'center', fontSize: 12, color: '#fff' }}>{c.ini}</span>
              <div><p style={{ ...COND, fontSize: 11, margin: 0, color: c.cor === INK ? INK : c.cor, textTransform: 'uppercase', letterSpacing: '.03em' }}>{c.quem}</p><p style={{ ...SERIF, margin: '2px 0 0', fontSize: 14, lineHeight: 1.4 }}>{c.texto}</p></div>
            </div>
          ))}
        </div>
        <p style={{ fontSize: 10.5, color: 'rgba(0,0,0,.55)', marginTop: 6 }}>{tr('🤖 Os colunistas são personagens do jogo e comentam só o que aconteceu no ranking.', '🤖 The columnists are game characters and only comment on what happened in the ranking.')}</p>
      </>}

      {pag === 2 && <div style={{ marginTop: 10 }}><TuiterComunidade visivel={visivel && pag === 2} /></div>}

      {/* compartilhar a capa + navegação */}
      {pag === 0 && okEd && <button onClick={() => void compartilhar()} disabled={busy} style={{ marginTop: 12, width: '100%', background: GREEN, color: '#fff', border: `3px solid ${INK}`, borderRadius: 12, boxShadow: `3px 3px 0 0 ${INK}`, padding: '11px 0', ...COND, fontSize: 15, cursor: 'pointer' }}>{busy ? tr('⏳ montando a imagem…', '⏳ building the image…') : tr('📲 Compartilhar a capa (story)', '📲 Share the front page (story)')}</button>}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12 }}>
        <button onClick={() => vai(pag - 1)} disabled={pag === 0} style={{ ...COND, fontSize: 13, textTransform: 'uppercase', background: 'transparent', color: 'rgba(0,0,0,.6)', border: 0, cursor: 'pointer', visibility: pag === 0 ? 'hidden' : 'visible' }}>← {P[pag - 1] ?? ''}</button>
        {pag < 2 && <button onClick={() => vai(pag + 1)} style={{ ...COND, fontSize: 13, textTransform: 'uppercase', background: GOLD, color: INK, border: `2px solid ${INK}`, borderRadius: 9, padding: '7px 13px', boxShadow: `3px 3px 0 ${INK}`, cursor: 'pointer' }}>{P[pag + 1]} →</button>}
      </div>
    </div>
  )
}

// ── 📰 A CAPA: manchete + campeões + quem sobe + quem cai (Fila inclusa) ──
function Capa({ ed, esc }: { ed: Edicao; esc: (x: Time, s?: number) => React.ReactNode }) {
  const campA = ed.campeoes.find(c => c.div === 1)
  const r = semente(ed.semana + 'capa')
  const manchete = campA ? pega(r, [
    tr(`${nomeTime(campA)} é o dono da Série A`, `${nomeTime(campA)} owns Série A`),
    tr(`Deu ${nomeTime(campA)} na Série A`, `${nomeTime(campA)} takes Série A`),
    tr(`${nomeTime(campA)} fecha a semana no topo do país`, `${nomeTime(campA)} closes the week on top of the country`)]) : tr('A semana fechou', 'The week is closed')
  const linhaFina = tr(`${ed.subiram.length} times sobem, ${ed.cairam.length} caem. ${ed.previa ? 'É como ficaria se a semana fechasse agora: a primeira virada é segunda à meia-noite.' : 'Segunda à meia-noite a tabela virou e tudo zerou.'}`,
    `${ed.subiram.length} teams go up, ${ed.cairam.length} go down. ${ed.previa ? 'This is how it would look if the week closed now: the first turnover is Monday at midnight.' : 'At midnight on Monday the table turned and everything reset.'}`)
  return <>
    <h2 style={{ ...SERIF, fontWeight: 700, fontSize: 24, lineHeight: 1.1, margin: '12px 0 0', textTransform: 'uppercase' }}>{manchete}</h2>
    <p style={{ ...SERIF, fontStyle: 'italic', fontSize: 13, lineHeight: 1.4, margin: '8px 0 12px', color: 'rgba(0,0,0,.78)' }}>{linhaFina}</p>

    <Caixa titulo={tr('🏆 OS CAMPEÕES DA SEMANA', '🏆 CHAMPIONS OF THE WEEK')} fundo={INK} cor={GOLD}>
      {ed.campeoes.length === 0 && <Vazio>{tr('Ninguém pontuou ainda.', 'Nobody scored yet.')}</Vazio>}
      {ed.campeoes.map(c => (
        <Linha key={c.div} uid={c.uid} cor={COR_DIV[c.div]}>
          {esc(c, 26)}
          <div style={{ flex: 1, minWidth: 0 }}>
            <p style={{ ...COND, fontSize: 9.5, margin: 0, color: COR_DIV[c.div], letterSpacing: '.05em', textTransform: 'uppercase' }}>{c.div === 6 ? tr('Campeão da Fila', 'Queue champion') : tr(`Campeão da ${nomeDiv(c.div)}`, `${nomeDiv(c.div)} champion`)}</p>
            <p style={{ ...SERIF, fontWeight: 700, fontSize: 15, margin: 0, lineHeight: 1.15, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{nomeTime(c)}</p>
          </div>
          <span style={{ ...SERIF, fontStyle: 'italic', fontSize: 12, color: 'rgba(0,0,0,.65)', whiteSpace: 'nowrap' }}>{c.pts} pts · {c.t ?? 0} {tr('títulos', 'titles')}</span>
        </Linha>
      ))}
    </Caixa>
    <Movimento titulo={tr('⬆️ QUEM SOBE', '⬆️ GOING UP')} fundo={GREEN} lista={ed.subiram} esc={esc} sobe />
    <Movimento titulo={tr('⬇️ QUEM CAI', '⬇️ GOING DOWN')} fundo={VERM} lista={ed.cairam} esc={esc} />
  </>
}

function Caixa({ titulo, fundo, cor = '#fff', children }: { titulo: string; fundo: string; cor?: string; children: React.ReactNode }) {
  return <div style={{ border: `3px solid ${INK}`, borderRadius: 8, overflow: 'hidden', marginBottom: 12 }}>
    <p style={{ ...COND, fontSize: 12, background: fundo, color: cor, padding: '7px 10px', margin: 0, letterSpacing: '.05em' }}>{titulo}</p>
    <div style={{ background: '#fff' }}>{children}</div>
  </div>
}
function Vazio({ children }: { children: React.ReactNode }) { return <p style={{ ...SERIF, fontStyle: 'italic', fontSize: 12.5, color: 'rgba(0,0,0,.6)', margin: 0, padding: '8px 10px' }}>{children}</p> }
function Linha({ uid, cor, children }: { uid: string; cor?: string; children: React.ReactNode }) {
  const ok = contaValida(uid)
  return <div onClick={() => { if (ok) abrePerfilSolto(uid) }} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '7px 10px', borderTop: '1.5px solid rgba(0,0,0,.08)', borderLeft: cor ? `6px solid ${cor}` : undefined, cursor: ok ? 'pointer' : 'default' }}>{children}</div>
}
function Movimento({ titulo, fundo, lista, esc, sobe = false }: { titulo: string; fundo: string; lista: Time[]; esc: (x: Time, s?: number) => React.ReactNode; sobe?: boolean }) {
  // agrupado pelo destino, como notícia: "Da Série B pra Série A", "Da Fila pra Várzea", "Da Várzea de volta pra Fila"
  const grupos = new Map<number, Time[]>()
  for (const x of lista) { const d = destino(x); grupos.set(d, [...(grupos.get(d) ?? []), x]) }
  return (
    <Caixa titulo={titulo} fundo={fundo}>
      {lista.length === 0 && <Vazio>{tr('Ninguém nesta semana.', 'Nobody this week.')}</Vazio>}
      {[...grupos.entries()].sort((a, b) => a[0] - b[0]).map(([d, l]) => {
        const de = l[0].div
        const titulo = sobe ? tr(`Da ${nomeDiv(de)} pra ${nomeDiv(d)}`, `From ${nomeDiv(de)} to ${nomeDiv(d)}`) : d === 6 ? tr('Da Várzea de volta pra Fila', 'From Amateur back to the Queue') : tr(`Da ${nomeDiv(de)} pra ${nomeDiv(d)}`, `From ${nomeDiv(de)} to ${nomeDiv(d)}`)
        return (
          <div key={d} style={{ borderTop: '1.5px solid rgba(0,0,0,.1)' }}>
            <p style={{ ...SERIF, fontWeight: 700, fontSize: 13.5, margin: 0, padding: '8px 10px 2px' }}>{titulo}</p>
            {l.map(x => (
              <div key={x.uid} onClick={() => { if (contaValida(x.uid)) abrePerfilSolto(x.uid) }} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '4px 10px 4px 16px', cursor: contaValida(x.uid) ? 'pointer' : 'default' }}>
                {esc(x)}
                <span style={{ ...SERIF, flex: 1, fontSize: 14, minWidth: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{nomeTime(x)}</span>
                <span style={{ ...SERIF, fontStyle: 'italic', fontSize: 11.5, color: 'rgba(0,0,0,.6)', whiteSpace: 'nowrap' }}>{x.pos}º · {x.pts} pts</span>
              </div>
            ))}
            <div style={{ height: 6 }} />
          </div>
        )
      })}
    </Caixa>
  )
}

// ── os colunistas: personagens fixos, comentando SÓ o que está na edição ──
type Coluna = { quem: string; ini: string; cor: string; texto: string }
function montaColunas(ed: Edicao): Coluna[] {
  const r = semente(ed.semana + (ed.previa ? 'p' : ''))
  const campA = ed.campeoes.find(c => c.div === 1)
  const campFila = ed.campeoes.find(c => c.div === 6)
  const caiuA = ed.cairam.filter(c => c.div === 1)
  const subiuA = ed.subiram.filter(c => c.div === 2)
  const nomes = (l: Time[]) => l.slice(0, 3).map(nomeTime).join(', ')
  const out: Coluna[] = []
  if (campA) out.push({ quem: tr('Zé Martelada · editor', 'Zé Martelada · editor'), ini: 'ZM', cor: ROXO, texto: pega(r, [
    tr(`${nomeTime(campA)} manda na Série A: ${campA.pts} pontos e ${campA.t ?? 0} títulos na semana. Quem quiser derrubar, que se mexa.`, `${nomeTime(campA)} rules Série A: ${campA.pts} points and ${campA.t ?? 0} titles this week. Anyone who wants them out, get moving.`),
    tr(`Semana de dono: ${nomeTime(campA)} no topo da A com ${campA.pts} pontos. O resto ficou olhando.`, `A week with an owner: ${nomeTime(campA)} on top of A with ${campA.pts} points. Everyone else just watched.`)]) })
  if (caiuA.length) out.push({ quem: tr('Seu Contrário · o do contra', 'Mr. Contrary · always against'), ini: 'SC', cor: INK, texto: pega(r, [
    tr(`Todo mundo vai rir de quem caiu da A (${nomes(caiuA)}). Eu não: segunda que vem estão de volta. Ou não.`, `Everyone will laugh at who dropped from A (${nomes(caiuA)}). Not me: they’ll be back next Monday. Or not.`),
    tr(`Caiu da A? ${nomes(caiuA)}. Eu avisei. Ninguém me ouve.`, `Dropped from A? ${nomes(caiuA)}. I warned you. Nobody listens.`)]) })
  if (subiuA.length) out.push({ quem: tr('Vovô do Rádio · memória', 'Grandpa Radio · memories'), ini: 'VR', cor: GREEN, texto: pega(r, [
    tr(`No meu tempo, subir pra Série A era festa de rua. ${nomes(subiuA)}: aproveitem, que lá em cima o ar é rarefeito.`, `In my day, going up to Série A meant a street party. ${nomes(subiuA)}: enjoy it, the air is thin up there.`),
    tr(`Chegaram na A: ${nomes(subiuA)}. Já vi muito time subir e descer no mesmo mês. Veremos.`, `Made it to A: ${nomes(subiuA)}. I’ve seen many teams go up and down in the same month. We’ll see.`)]) })
  const eu = ed.eu
  out.push({ quem: tr('Dona Cida · arquibancada', 'Dona Cida · the stands'), ini: 'DC', cor: RED, texto: !eu
    ? (campFila ? tr(`"Meu filho, o ${nomeTime(campFila)} saiu da Fila com ${campFila.pts} pontos. Joga uma sala e tira a gente daqui também!"`, `"Son, ${nomeTime(campFila)} left the Queue with ${campFila.pts} points. Play a room and get us out of here too!"`)
      : tr(`"Meu filho, cadê os pontos? Joga uma sala e me tira dessa Fila!"`, `"Son, where are the points? Play a room and get us out of this queue!"`))
    : eu.mov === 'sobe' || eu.mov === 'entra' ? tr(`"Subimos! Agora é ${nomeDiv(eu.mov === 'entra' ? 5 : eu.div - 1)}, mãe!"`, `"We’re going up! ${nomeDiv(eu.mov === 'entra' ? 5 : eu.div - 1)} now, mom!"`)
    : eu.mov === 'cai' || eu.mov === 'sai' ? tr(`"Caímos… mas eu não largo esse time. Semana que vem a gente volta."`, `"We dropped… but I’m not leaving this team. We’ll be back next week."`)
    : tr(`"${eu.pos}º na ${nomeDiv(eu.div)}. Dá pra mais, mas tô orgulhosa."`, `"${eu.pos}th in ${nomeDiv(eu.div)}. We can do better, but I’m proud."`) })
  return out
}

// ── 📲 a capa em pé pra story (1080×1920), no papel do jornal ──
async function storyBlob(ed: Edicao): Promise<Blob | null> {
  try { await document.fonts.load('700 40px Oswald') } catch { /* segue com a fonte que tiver */ }
  const W = 1080, H = 1920, L = 70, R = W - 70
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H
  const x = cv.getContext('2d'); if (!x) return null
  const OS = 'Oswald, sans-serif', SE = "Georgia, 'Times New Roman', serif"
  x.fillStyle = PAPEL; x.fillRect(0, 0, W, H)
  x.strokeStyle = INK; x.lineWidth = 10; x.strokeRect(20, 20, W - 40, H - 40)
  x.textAlign = 'left'; x.fillStyle = INK; x.font = `700 96px ${SE}`; x.fillText('O ', L, 160)
  x.fillStyle = VERM; x.fillText('MARTELO', L + x.measureText('O ').width, 160)
  x.fillStyle = 'rgba(0,0,0,.65)'; x.font = `700 28px ${OS}`
  x.fillText(ed.previa ? tr('PRÉVIA DA SEMANA', 'WEEK PREVIEW') : tr(`EDIÇÃO DE SEGUNDA · ${dataBR(ed.semana, 7)}`, `MONDAY EDITION · ${dataBR(ed.semana, 7)}`), L, 210)
  x.fillStyle = INK; x.fillRect(L, 232, R - L, 8); x.fillRect(L, 248, R - L, 3)
  let y = 330
  const corta = (t: string, max: number) => { if (x.measureText(t).width <= max) return t; while (t.length > 1 && x.measureText(t + '…').width > max) t = t.slice(0, -1); return t + '…' }
  const faixa = (t: string, fundo: string, cor: string) => { x.fillStyle = fundo; x.fillRect(L, y - 44, R - L, 62); x.fillStyle = cor; x.font = `700 36px ${OS}`; x.fillText(t, L + 18, y); y += 70 }
  const linha = (t: string, sub: string) => { x.fillStyle = INK; x.font = `700 36px ${SE}`; const tt = corta(t, R - L - 220); x.fillText(tt, L + 18, y); x.textAlign = 'right'; x.font = `italic 28px ${SE}`; x.fillStyle = 'rgba(0,0,0,.6)'; x.fillText(sub, R - 12, y); x.textAlign = 'left'; y += 52 }
  faixa(tr('🏆 OS CAMPEÕES DA SEMANA', '🏆 CHAMPIONS OF THE WEEK'), INK, GOLD)
  for (const c of ed.campeoes) linha(`${nomeDiv(c.div)} · ${nomeTime(c)}`, `${c.pts} pts`)
  y += 30; faixa(tr(`⬆️ QUEM SOBE · ${ed.subiram.length}`, `⬆️ GOING UP · ${ed.subiram.length}`), GREEN, '#fff')
  for (const c of ed.subiram.filter(s => s.div === 2)) linha(tr(`pra Série A · ${nomeTime(c)}`, `to Série A · ${nomeTime(c)}`), `${c.pts} pts`)
  for (const c of ed.subiram.filter(s => s.div === 6)) linha(tr(`pra Várzea · ${nomeTime(c)}`, `to Amateur · ${nomeTime(c)}`), `${c.pts} pts`)
  y += 30; faixa(tr(`⬇️ QUEM CAI · ${ed.cairam.length}`, `⬇️ GOING DOWN · ${ed.cairam.length}`), VERM, '#fff')
  for (const c of ed.cairam.filter(s => s.div === 1)) linha(tr(`pra Série B · ${nomeTime(c)}`, `to Série B · ${nomeTime(c)}`), `${c.pts} pts`)
  x.fillStyle = GOLD; x.fillRect(L, H - 170, R - L, 100); x.strokeStyle = INK; x.lineWidth = 6; x.strokeRect(L, H - 170, R - L, 100)
  x.textAlign = 'center'; x.fillStyle = INK; x.font = `700 48px ${OS}`; x.fillText('🔨 leilaolegends.com', W / 2, H - 103)
  return new Promise(res => cv.toBlob(b => res(b), 'image/png'))
}
