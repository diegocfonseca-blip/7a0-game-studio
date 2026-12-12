// 🏆📊 RANKING POR DIVISÕES (07/12, Diego — por enquanto só na conta dele, `useDivisoesLiberado`).
// Série A, B, C, D e Várzea com 20 cada + a Fila de espera. Toda segunda 0h (Brasília): 4 sobem e 4 caem;
// da Várzea, os 4 últimos voltam pra Fila e entram os 4 que mais pontuaram na Fila. Ordem: PTS → T → quem chegou antes.
// Tudo vem pronto do banco (`esc_div_painel`, migration 20261207200000_ranking_divisoes.sql). Mockups aprovados:
// scripts/mockups/ranking-divisoes-tela.png (tabela) · ranking-divisoes-top4-planos.png (prêmios).
// Sem plano = prêmio da divisão · ⭐ Craque = o dobro · 👑 Lenda+ = o do Craque + 1 carta surpresa. Sem selo de plano na tabela.
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { supabase } from '../lib/supabase'
import { tr } from './lang'
import { Escudo } from './escudos'
import { stripEmoji } from './apoio'
import { ApoieButton } from './screens'
import { abrePerfilSolto, contaValida } from './amigos'
import { SeloDivDaConta } from './div-segunda'
import { useDivSegunda } from './sport'
import { DIV_MOEDAS } from './div-moedas'

const INK = '#0C0C0C', GOLD = '#FFC400', CREME = '#F4ECD6', GREEN = '#1B7A3D', RED = '#C2452F', ROXO = '#7C3AED'
const OSW = { fontFamily: 'Oswald, sans-serif', fontWeight: 700 } as const

type Linha = { pos: number; uid: string; nome: string | null; time: string | null; pts: number; t: number }
type Painel = { semana: string; div: number; eu: { div: number; pos: number; pts: number; t: number; nome?: string | null; time?: string | null } | null; corte: number | null; premios: boolean; linhas: Linha[] }

const DIVS = [
  { n: 1, curto: 'A', nome: tr('Série A', 'Série A'), cor: INK, fg: GOLD },
  { n: 2, curto: 'B', nome: tr('Série B', 'Série B'), cor: ROXO, fg: '#fff' },
  { n: 3, curto: 'C', nome: tr('Série C', 'Série C'), cor: GREEN, fg: '#fff' },
  { n: 4, curto: 'D', nome: tr('Série D', 'Série D'), cor: RED, fg: '#fff' },
  { n: 5, curto: tr('VÁRZ.', 'AMAT.'), nome: tr('Várzea', 'Amateur'), cor: '#9b927c', fg: '#fff' },
  { n: 6, curto: tr('🎟️ FILA', '🎟️ QUEUE'), nome: tr('Fila de espera', 'Waiting queue'), cor: '#fff', fg: INK },
]
export const IR_DIVISOES = 'esc-ir-divisoes'
const nomeDiv = (n: number) => DIVS.find(d => d.n === n)?.nome ?? ''

// 🎁 prêmio dos 4 primeiros (sem plano / ⭐ Craque / 👑 Lenda+ = Craque + 1 surpresa)
const L = tr('lenda', 'legend'), K = tr('craque', 'star'), S = tr('surpresa', 'surprise')
// 🏆📊 11/12 (segunda nova, testers): as casas que eram moeda viraram 1 surpresa, porque as moedas agora vêm à parte (DIV_MOEDAS)
const PREMIO2: Record<number, [string, string][]> = {
  1: [[`1 ${L}`, `2 ${L}s`], [`1 ${K}`, `2 ${K}s`], [`1 ${K}`, `2 ${K}s`], [`1 ${S}`, `2 ${S}s`]],
  2: [[`1 ${K}`, `2 ${K}s`], [`1 ${S}`, `2 ${S}s`], [`1 ${S}`, `2 ${S}s`], [`1 ${S}`, `2 ${S}s`]],
  3: [[`1 ${S}`, `2 ${S}s`], [`1 ${S}`, `2 ${S}s`], [`1 ${S}`, `2 ${S}s`], [`1 ${S}`, `2 ${S}s`]],
  4: [[`1 ${S}`, `2 ${S}s`], [`1 ${S}`, `2 ${S}s`], [`1 ${S}`, `2 ${S}s`], [`1 ${S}`, `2 ${S}s`]],
  5: [[`1 ${S}`, `2 ${S}s`], [`1 ${S}`, `2 ${S}s`], [`1 ${S}`, `2 ${S}s`], [`1 ${S}`, `2 ${S}s`]],
}
const PREMIO: Record<number, [string, string][]> = {
  1: [[`1 ${L}`, `2 ${L}s`], [`1 ${K}`, `2 ${K}s`], [`1 ${K}`, `2 ${K}s`], [`1 ${S}`, `2 ${S}s`]],
  2: [[`1 ${K}`, `2 ${K}s`], [`1 ${S}`, `2 ${S}s`], [`1 ${S}`, `2 ${S}s`], [`1 ${S}`, `2 ${S}s`]],
  3: [[`1 ${S}`, `2 ${S}s`], ['20 🪙', `1 ${S}`], ['20 🪙', `1 ${S}`], ['20 🪙', `1 ${S}`]],
  4: [[`1 ${S}`, `2 ${S}s`], ['15 🪙', `1 ${S}`], ['15 🪙', `1 ${S}`], ['15 🪙', `1 ${S}`]],
  5: [['15 🪙', `1 ${S}`], ['10 🪙', '20 🪙'], ['10 🪙', '20 🪙'], ['10 🪙', '20 🪙']],
}

export function PremiosDivJanela({ div, onClose, onPlanos }: { div: number; onClose: () => void; onPlanos: () => void }) {
  const [d, setD] = useState(div >= 1 && div <= 5 ? div : 1)
  const nova = useDivSegunda() // 🏆📊 11/12: cartas + moedas pra carreira (testers)
  const cel = (txt: string, bg?: string, extra = false) => (
    <div style={{ padding: '5px 5px', borderTop: '1.5px solid #0C0C0C22', textAlign: 'center', background: bg, fontWeight: 800, fontSize: 12 }}>
      {txt}{extra && <span style={{ color: ROXO }}> + 1 {S}</span>}
    </div>
  )
  const hd = (txt: string) => <div style={{ padding: '4px 5px', background: INK, color: GOLD, ...OSW, fontSize: 11.5, textAlign: 'center' }}>{txt}</div>
  const bloco: React.CSSProperties = { background: '#fff', border: `2px solid ${INK}`, borderRadius: 10, padding: '7px 9px' }
  const tit: React.CSSProperties = { display: 'block', ...OSW, fontSize: 13, textTransform: 'uppercase' }
  const txt: React.CSSProperties = { display: 'block', fontSize: 12, fontWeight: 700, lineHeight: 1.4, marginTop: 2 }
  const lab = (t: string) => <p style={{ ...OSW, margin: '10px 0 4px', fontSize: 11, letterSpacing: '.14em', color: ROXO }}>{t}</p>
  return createPortal(
    <div role="dialog" aria-modal="true" onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 100020, background: 'rgba(8,6,3,.6)', display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }}>
      <div onClick={e => e.stopPropagation()} style={{ width: '100%', maxWidth: 460, maxHeight: '88vh', overflowY: 'auto', background: '#FBF6E8', color: INK, border: `3px solid ${INK}`, borderRadius: '18px 18px 0 0', padding: '14px 14px 18px', boxSizing: 'border-box' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ ...OSW, fontSize: 19, textTransform: 'uppercase' }}>🎁 {tr('Prêmios e pontos', 'Prizes and points')}</span>
          <button onClick={onClose} aria-label="Fechar" style={{ ...OSW, width: 34, height: 34, borderRadius: 999, border: `3px solid ${INK}`, background: '#fff', cursor: 'pointer' }}>✕</button>
        </div>
        {lab(tr('📏 COMO GANHAR PONTOS', '📏 HOW TO SCORE POINTS'))}
        {/* 09/12 (Diego: "tá faltando a info de 1 pt por dia… explique melhor… organize melhor as escritas em cima das séries"): cada regra
            num bloco próprio, em vez de um parágrafo só. O +1 por dia mora em `esc_div_pontos` (dia de Brasília, 1 por dia). */}
        <div style={{ display: 'grid', gap: 6 }}>
          <div style={bloco}>
            <b style={tit}>🏆 {tr('Ganhou um título (liga ou copa)', 'Won a title (league or cup)')}</b>
            <span style={txt}>{tr('Vale pelo tamanho da sala:', 'Worth the room size:')}</span>
            <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', marginTop: 4 }}>
              {[['2–3', 1], ['4–8', 2], ['9–13', 3], ['14+', 4]].map(([g, pt]) => (
                <span key={String(g)} style={{ ...OSW, fontSize: 11, border: `2px solid ${INK}`, borderRadius: 7, padding: '2px 7px', background: '#fff' }}>{g} {tr('pessoas', 'people')} = <span style={{ color: GREEN }}>{pt} pt{Number(pt) > 1 ? 's' : ''}</span></span>
              ))}
            </div>
          </div>
          <div style={bloco}>
            <b style={tit}>📅 {tr('Jogou no dia = +1 pt', 'Played that day = +1 pt')}</b>
            <span style={txt}>{tr('Terminou pelo menos uma liga ou copa no dia (ganhando ou não)? Leva +1 ponto. É no máximo 1 por dia e vira à meia-noite.', 'Finished at least one league or cup that day (win or lose)? You get +1 point. At most 1 per day, resets at midnight.')}</span>
          </div>
          <div style={bloco}>
            <b style={tit}>⬆️⬇️ {tr('Toda segunda, à 0h', 'Every Monday at midnight')}</b>
            <span style={txt}>{tr('Você disputa com os 20 da sua divisão: ', 'You compete with the 20 in your division: ')}<span style={{ color: GREEN }}>{tr('os 4 primeiros sobem', 'the top 4 go up')}</span>, <span style={{ color: RED }}>{tr('os 4 últimos caem', 'the bottom 4 go down')}</span>.{tr(' Da Fila, os 4 que mais pontuarem entram na Várzea.', ' From the queue, the 4 best scorers join the Amateur division.')}</span>
          </div>
        </div>
        <p style={{ margin: '5px 0 0', fontSize: 11.5, fontWeight: 700, color: '#5a5240' }}>{tr('Empate: mais títulos (T) fica na frente; persistindo, quem chegou primeiro.', 'Tie: more titles (T) goes first; still tied, whoever got there first.')}</p>
        {lab(tr('🏆 PRÊMIO DOS 4 PRIMEIROS', '🏆 TOP 4 PRIZES'))}
        <div style={{ display: 'flex', gap: 4, marginBottom: 6 }}>
          {DIVS.filter(x => x.n <= 5).map(x => (
            <button key={x.n} onClick={() => setD(x.n)} style={{ ...OSW, flex: 1, fontSize: 11, border: `2px solid ${INK}`, borderRadius: 7, padding: '3px 0', cursor: 'pointer', background: d === x.n ? x.cor : '#fff', color: d === x.n ? x.fg : INK }}>{x.curto}</button>
          ))}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '34px 1fr 1fr 1.35fr', border: `2px solid ${INK}`, borderRadius: 9, overflow: 'hidden' }}>
          {hd('')}{hd(tr('Sem plano', 'No plan'))}{hd('⭐ Craque')}{hd('👑 Lenda+')}
          {(nova ? PREMIO2 : PREMIO)[d].map(([sem, dob], i) => (
            <div key={i} style={{ display: 'contents' }}>
              {cel(`${i + 1}º`)}{cel(nova ? `${sem} + ${DIV_MOEDAS[d][i]} 🪙` : sem)}{cel(nova ? `${dob} + ${DIV_MOEDAS[d][i] * 2} 🪙` : dob, '#ECEEF2')}{cel(nova ? `${dob} + ${DIV_MOEDAS[d][i] * 2} 🪙` : dob, '#FFF4CC', true)}
            </div>
          ))}
        </div>
        <p style={{ margin: '6px 0 0', fontSize: 11, fontWeight: 700, color: '#5a5240' }}>{tr('Surpresa = carta aleatória do baralho · craque e lenda vêm garantidos. Lenda+ vale também pra Batismo e Fundador.', 'Surprise = random card from the deck · star and legend are guaranteed. Legend+ also covers Batismo and Founder.')}</p>
        {nova && <p style={{ margin: '4px 0 0', fontSize: 11, fontWeight: 700, color: GREEN }}>{tr('🪙 As moedas caem na próxima carreira que você abrir. Os 4 que saem da Fila levam 5 🪙 (10 com plano). 🏷️ O 1º de cada série ganha o selo por 1 semana.', '🪙 Coins land in the next career you open. The 4 who leave the queue get 5 🪙 (10 with a plan). 🏷️ Each division winner gets the badge for 1 week.')}</p>}
        <button onClick={onPlanos} style={{ ...OSW, display: 'block', width: '100%', marginTop: 12, fontSize: 15, background: GOLD, color: INK, border: `3px solid ${INK}`, borderRadius: 12, boxShadow: `3px 3px 0 ${INK}`, padding: '10px', cursor: 'pointer' }}>⭐ {tr('VER OS PLANOS', 'SEE THE PLANS')}</button>
      </div>
    </div>,
    document.body,
  )
}

export function RankingDivisoes({ logado }: { logado: boolean }) {
  const [p, setP] = useState<Painel | null>(null)
  const [div, setDiv] = useState<number | null>(null)
  const [erro, setErro] = useState(false)
  const [aberta, setAberta] = useState(false)
  const abrePlanos = useRef<() => void>(() => {})
  useEffect(() => {
    let vivo = true
    supabase.rpc('esc_div_painel', { p_div: div }).then(({ data, error }) => {
      if (!vivo) return
      if (error || !data) { setErro(true); return }
      setErro(false); setP(data as Painel)
    })
    return () => { vivo = false }
  }, [div])
  // 🖋 08/12 (Diego: "escudo de batismo é pelo e-mail, não pelo nome"): o escudo de cada linha vem do batismo da CONTA
  // (`esc_batismos_das_contas`); sem batismo, segue pelo nome do time. A minha linha usa a minha conta.
  const [bat, setBat] = useState<Record<string, string>>({})
  const [meuUid, setMeuUid] = useState<string | null>(null)
  useEffect(() => { void supabase.auth.getUser().then(({ data }) => setMeuUid(data?.user?.id ?? null), () => {}) }, [])
  useEffect(() => {
    if (!p) return
    const uids = [...p.linhas.map(l => l.uid), ...(meuUid ? [meuUid] : [])].filter(u => /^[0-9a-f-]{36}$/.test(u))
    if (!uids.length) return
    let vivo = true
    void supabase.rpc('esc_batismos_das_contas', { p_uids: uids }).then(({ data }) => { if (vivo && data && typeof data === 'object') setBat(b => ({ ...b, ...(data as Record<string, string>) })) }, () => {})
    return () => { vivo = false }
  }, [p, meuUid])
  // 📊 07/12: quem veio pelo banner da home ("Ver minha divisão") cai direto aqui
  useEffect(() => {
    if (!p) return
    try { if (sessionStorage.getItem(IR_DIVISOES) !== '1') return; sessionStorage.removeItem(IR_DIVISOES) } catch { return }
    setTimeout(() => document.getElementById('ranking-divisoes')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 300)
  }, [p])
  if (erro && !p) return <p style={{ fontSize: 12, fontWeight: 700 }}>{tr('Não deu pra carregar as divisões agora.', 'Could not load the divisions right now.')}</p>
  if (!p) return <p style={{ fontSize: 12, fontWeight: 700, color: '#5a5240' }}>{tr('Carregando as divisões…', 'Loading divisions…')}</p>
  const d = p.div
  const eu = p.eu
  const fila = d === 6
  const situacao = !logado ? tr('Entre na sua conta pra ver a sua divisão.', 'Log in to see your division.')
    : !eu ? tr('Você está na Fila: pontue na semana pra entrar na Várzea.', 'You are in the queue: score this week to join the Amateur division.')
    : eu.div === 6 ? tr(`Você é o ${eu.pos}º da Fila · os 4 primeiros entram na Várzea.`, `You are #${eu.pos} in the queue · the top 4 join the Amateur division.`)
    : eu.pos <= 4 ? (eu.div === 1 ? tr('Você está no pódio da Série A!', 'You are on the Série A podium!') : tr('Você está na zona de subida!', 'You are in the promotion zone!'))
    : p.corte != null ? tr(`Faltam ${Math.max(1, p.corte - eu.pts + 1)} pts pra zona de ${eu.div === 1 ? 'pódio' : 'subida'}.`, `${Math.max(1, p.corte - eu.pts + 1)} pts to the ${eu.div === 1 ? 'podium' : 'promotion'} zone.`) : ''
  const minhaDiv = eu ? (eu.div === 6 ? tr('FILA', 'QUEUE') : nomeDiv(eu.div).toUpperCase()) : null
  return (
    <div id="ranking-divisoes" style={{ scrollMarginTop: 80 }}>
      <p style={{ margin: '0 0 6px', fontSize: 10.5, fontWeight: 700, color: '#5a5240' }}>{tr('Você disputa com os 20 da sua divisão · zera segunda às 0h', 'You compete with the 20 in your division · resets Monday at midnight')}</p>
      <div style={{ display: 'flex', gap: 4, margin: '0 0 8px' }}>
        {DIVS.map(x => (
          <button key={x.n} onClick={() => setDiv(x.n)} style={{ ...OSW, flex: 1, fontSize: 11, border: `2px solid ${INK}`, borderRadius: 7, padding: '4px 0', cursor: 'pointer', whiteSpace: 'nowrap', background: d === x.n ? (x.n === 6 ? GOLD : x.cor) : '#fff', color: d === x.n ? (x.n === 6 ? INK : x.fg) : INK, boxShadow: d === x.n ? `2px 2px 0 ${INK}` : undefined }}>{x.curto}</button>
        ))}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: INK, color: CREME, borderRadius: 12, boxShadow: `3px 3px 0 ${ROXO}`, padding: '7px 9px', margin: '0 0 8px' }}>
        <span style={{ fontSize: 18 }}>🏆</span>
        <span style={{ flex: 1, fontSize: 11, fontWeight: 700, lineHeight: 1.35 }}>
          {minhaDiv && <>{tr('Você está na ', 'You are in ')}<b style={{ color: GOLD }}>{minhaDiv}</b>{eu && eu.div !== 6 ? ` · ${eu.pos}º` : ''}<br /></>}
          {situacao}
        </span>
        <button onClick={() => setAberta(true)} style={{ ...OSW, fontSize: 11, background: GOLD, color: INK, border: '2px solid #fff', borderRadius: 999, padding: '3px 8px', whiteSpace: 'nowrap', cursor: 'pointer' }}>🎁 {tr('PRÊMIOS E PONTOS', 'PRIZES & POINTS')}</button>
      </div>
      <div style={{ display: 'flex', gap: 6, alignItems: 'center', padding: '0 5px 3px', ...OSW, fontSize: 9.5, color: '#5a5240', letterSpacing: '.08em' }}>
        <span style={{ width: 24 }}>#</span><span style={{ width: 22 }} /><span style={{ flex: 1 }}>{tr('TIME', 'TEAM')}</span><span style={{ width: 28, textAlign: 'center' }}>PTS</span><span style={{ width: 18, textAlign: 'center' }}>T</span>
      </div>
      {p.linhas.length === 0 && <p style={{ fontSize: 12, fontWeight: 700, padding: '4px 5px' }}>{fila ? tr('Ninguém de fora das divisões pontuou ainda nesta semana.', 'Nobody outside the divisions has scored this week yet.') : tr('Divisão vazia.', 'Empty division.')}</p>}
      {p.linhas.map(l => {
        const sobe = !fila && l.pos <= 4
        const cai = !fila && d <= 4 && l.pos > 16
        const sai = d === 5 && l.pos > 16
        const entra = fila && l.pos <= 4 && l.pts > 0
        const ehEu = !!eu && eu.div === d && eu.pos === l.pos
        const bg = ehEu ? '#fff' : (sobe || entra) ? (d === 1 ? '#FFE9A8' : '#d7f0dc') : (cai || sai) ? '#f7d9d3' : undefined
        const time = stripEmoji(l.time || l.nome || '').trim()
        return (
          <div key={l.pos}>
            <div onClick={() => { if (contaValida(l.uid)) abrePerfilSolto(l.uid) }} style={{ cursor: contaValida(l.uid) ? 'pointer' : 'default', display: 'flex', alignItems: 'center', gap: 6, padding: '4px 5px', borderTop: '1px solid #0001', background: bg, ...(ehEu ? { border: `2px dashed ${INK}`, borderRadius: 7 } : {}) }}>
              <span style={{ ...OSW, fontSize: 11.5, width: 24 }}>{l.pos}º</span>
              <span style={{ width: 22, display: 'flex', justifyContent: 'center' }}>{time || bat[l.uid] ? <Escudo nome={bat[l.uid] || time} size={20} /> : null}</span>
              <b style={{ ...OSW, flex: 1, fontSize: 12.5, minWidth: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{time || '—'} <SeloDivDaConta uid={l.uid} curto size={9.5} /></b>
              <span style={{ ...OSW, fontSize: 12.5, width: 28, textAlign: 'center' }}>{l.pts}</span>
              <span style={{ ...OSW, fontSize: 12, width: 18, textAlign: 'center', color: '#5a5240' }}>{l.t}</span>
            </div>
            {!fila && l.pos === 4 && <div style={{ ...OSW, fontSize: 9, letterSpacing: '.12em', textAlign: 'center', padding: 2, color: d === 1 ? '#9a6b00' : GREEN }}>{d === 1 ? tr('▲ PÓDIO DA SÉRIE A', '▲ SÉRIE A PODIUM') : tr(`▲ SOBEM PRA ${nomeDiv(d - 1).toUpperCase()}`, `▲ PROMOTED TO ${nomeDiv(d - 1).toUpperCase()}`)}</div>}
            {fila && l.pos === 4 && <div style={{ ...OSW, fontSize: 9, letterSpacing: '.12em', textAlign: 'center', padding: 2, color: GREEN }}>{tr('▲ ENTRAM NA VÁRZEA', '▲ JOIN THE AMATEUR DIVISION')}</div>}
            {!fila && l.pos === 16 && p.linhas.length > 16 && <div style={{ ...OSW, fontSize: 9, letterSpacing: '.12em', textAlign: 'center', padding: 2, color: RED }}>{d === 5 ? tr('▼ VOLTAM PRA FILA', '▼ BACK TO THE QUEUE') : tr(`▼ CAEM PRA ${nomeDiv(d + 1).toUpperCase()}`, `▼ RELEGATED TO ${nomeDiv(d + 1).toUpperCase()}`)}</div>}
          </div>
        )
      })}
      {/* 📍 08/12 (Diego: "poderia aparecer minha posição separado embaixo do último… serve pra qualquer usuário que não aparece"):
          quem está fora dos 20 da lista (ou ainda sem ponto, na Fila) vê a PRÓPRIA linha embaixo, separada por "···" */}
      {(() => {
        const foraDaLista = eu && eu.div === d && eu.pos > 20
        const semPonto = !eu && fila
        if (!foraDaLista && !semPonto) return null
        const time = stripEmoji(eu?.time || eu?.nome || '').trim()
        return <div data-minha-linha>
          <div style={{ ...OSW, textAlign: 'center', fontSize: 14, letterSpacing: '.3em', color: '#9a907a', padding: '2px 0', borderTop: '1px solid #0001' }}>···</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '4px 5px', background: '#fff', border: `2px dashed ${INK}`, borderRadius: 7 }}>
            <span style={{ ...OSW, fontSize: 11.5, width: 24 }}>{eu ? `${eu.pos}º` : '—'}</span>
            <span style={{ width: 22, display: 'flex', justifyContent: 'center' }}>{time || (meuUid && bat[meuUid]) ? <Escudo nome={(meuUid && bat[meuUid]) || time} size={20} /> : null}</span>
            <b style={{ ...OSW, flex: 1, fontSize: 12.5, minWidth: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{time ? `${time} · ${tr('VOCÊ', 'YOU')}` : tr('VOCÊ · ainda sem título nesta semana', 'YOU · no title yet this week')}</b>
            <span style={{ ...OSW, fontSize: 12.5, width: 28, textAlign: 'center' }}>{eu?.pts ?? 0}</span>
            <span style={{ ...OSW, fontSize: 12, width: 18, textAlign: 'center', color: '#5a5240' }}>{eu?.t ?? 0}</span>
          </div>
        </div>
      })()}
      <p style={{ margin: '8px 0 0', fontSize: 9.5, fontWeight: 600, color: '#7a7160', lineHeight: 1.4 }}>
        <b style={{ color: INK }}>PTS</b> = {tr('pontos (cada título vale pelo tamanho da sala · +1 por dia em que jogou uma partida até o fim)', 'points (each title is worth the room size · +1 per day you finish a game)')} · <b style={{ color: INK }}>T</b> = {tr('títulos na semana (desempate)', 'titles this week (tiebreaker)')}
        {!p.premios && <><br />🎁 {tr('O prêmio de cartas das divisões começa em breve; até lá vale o prêmio de sempre do ranking da semana.', 'Division card prizes start soon; until then the usual weekly ranking prize applies.')}</>}
      </p>
      <ApoieButton trigger={open => { abrePlanos.current = open; return null }} />
      {aberta && <PremiosDivJanela div={eu?.div ?? d} onClose={() => setAberta(false)} onPlanos={() => { setAberta(false); abrePlanos.current() }} />}
    </div>
  )
}
