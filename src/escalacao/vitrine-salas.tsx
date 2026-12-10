// ─── 🏆📊🖋️ VITRINE DA LISTA DE SALAS (13/10, mockup aprovado pelo Diego) ────────
// Embaixo do "🔄 Atualizar lista": três caixas pra dar vontade de jogar.
//  · 🏆 Campeões de hoje — na ORDEM DE QUEM VAI GANHANDO (o mais recente em cima). Só gente: sai
//    do `human_results` que a sala grava no fim, então bot nunca aparece. "Hoje" = Brasília.
//  · 📊 Ranking da semana — títulos online desde segunda 0h (Brasília), top 5 + a SUA posição.
//  · 🖋️ Último batismo — só o mais novo (maior nº de sócio de batismo), com escudo e mascote.
// Tudo vem PRONTO do banco numa chamada só (`esc_vitrine_salas`, docs/sql/vitrine-salas.sql):
// a semana tem ~900 linhas de campeão e baixar isso no celular a cada lista seria tráfego à toa.
// Banco sem resposta = a vitrine simplesmente não aparece (nunca trava a lista de salas).
import { EmblemaCla, clasLiberado } from './cla' // ⚔️ 21/10: ranking dos clãs da semana
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { fechaAviso } from './avisos-fechados'
import { OnlineCommunity, OnlineCommunityPanel, useAbaComunidade } from './online-lobby-layout'
import { useTuiterComunidade } from './tuiter-legends'
import { MarteloSemana } from './martelo-semana'
import { supabase } from '../lib/supabase'
import { buscaVitrine, type Vitrine } from './vitrine-dados'
import { tr, getLang } from './lang'
import { PodioMoldura } from './podio-semana'
import { stripEmoji } from './apoio'
import { Escudo } from './escudos'
import { mascoteInteiraDoTime } from './mascotes'
import { MascoteMini } from './mascote-atravessa'
import { ApoieButton } from './screens'
import { RANKING_SEMANA_MOEDAS } from './store'
import { RankingDivisoes } from './ranking-divisoes'
import { useDivisoesLiberado } from './sport'
import { ClaVer } from './cla-ver' // 👆 21/10: tocar no clã abre a janela com os membros e o entrar/pedir
import { abreAmigosSolto, abrePerfilSolto, contaValida } from './amigos' // 👆 21/10: tocar no técnico abre o perfil (amigo, clã)

const INK = '#0C0C0C', GOLD = '#FFC400', CREME = '#F4ECD6', GREEN = '#1B7A3D'
const OSW = { fontFamily: 'Oswald, sans-serif', fontWeight: 700 } as const


const TACA: Record<string, [string, string]> = {
  liga: ['🏆 Liga', '🏆 League'], copa: ['🏆 Copa', '🏆 Cup'], libertadores: ['🌎 Liberta', '🌎 Liberta'],
  mundial: ['🌍 Mundial', '🌍 World Cup'], regional: ['🏟️ Regional', '🏟️ Regional'], champions: ['⭐ Champions', '⭐ Champions'],
}
const nomeTaca = (t: string) => { const v = TACA[t]; return v ? (getLang() === 'en' ? v[1] : v[0]) : `🏆 ${t}` }
const haQuanto = (iso: string) => {
  const min = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 60000))
  if (min < 2) return tr('agora há pouco', 'just now')
  if (min < 60) return tr(`há ${min} min`, `${min} min ago`)
  const h = Math.round(min / 60)
  return tr(`há ${h} h`, `${h} h ago`)
}
// 🖋️ BATISMO EM DESTAQUE (13/10, Diego: "troque o último batismo do Rossini pelo do K9 e não quero mais que seja último
// batismo… vou fazer uns rodízios"). Quem escolhe o clube é o Diego: pra trocar, é só mudar esta linha (clube + data
// em que ele chegou no jogo). Não depende mais do banco.
const DESTAQUE = { clube: 'Neymarzetti', desde: '2026-08-09' } // 🔁 09/12: Neymarzetti (Diego: "troque pelo batismo do Neymarzetti") · antes: dSouza FC (30/10) (Diego: "troque o batismo da semana e bote do dsouza fc") · antes: Labubu FC (21/10) · K9 FC (16/10)
// 🏆 07/12 (Diego): o ranking (técnicos e clãs) conta PONTOS. Título de ANTES da publicação vale 1 pt (1 = 1); só os de depois valem pelo tamanho da sala. A régua mora no
// banco (`esc_titulos_linhas`): título vale 2–3 pessoas 1 · 4–8 2 · 9–13 3 · 14+ 4 (sem trava de "mesmas pessoas": Diego não quis). Na tela: uma FAIXA curta no topo + o botão "🎁 PRÊMIOS E PONTOS", que abre a janela com tudo (mockup
// `scripts/mockups/ranking-pontos-faixa.png`). A janela só abre no botão (07/12: abrir sozinha foi reprovado).
export const PONTOS_DESDE = Date.parse('2026-12-07T03:00:00Z')
const emPontos = () => Date.now() >= PONTOS_DESDE
const unidade = (n: number, pontos: boolean) => pontos ? (n === 1 ? 'pt' : 'pts') : (n === 1 ? tr('título', 'title') : tr('títulos', 'titles'))
const AVISO_PONTOS = 'ranking-pontos-20261207'
function PremiosPontosJanela({ onClose, onPlanos }: { onClose: () => void; onPlanos: () => void }) {
  const cel = (txt: string, plano = false, bold = false) => <div style={{ padding: '4px 7px', borderTop: '1.5px solid #0C0C0C22', textAlign: 'center', background: plano ? '#FFF4CC' : undefined, fontWeight: bold ? 800 : 700 }}>{txt}</div>
  const hd = (txt: string) => <div style={{ padding: '4px 7px', background: INK, color: GOLD, ...OSW, textAlign: 'center' }}>{txt}</div>
  const chip = (a: string, b: string) => <span key={a} style={{ ...OSW, fontSize: 12, border: `2px solid ${INK}`, borderRadius: 8, padding: '2px 7px', background: CREME }}>{a} <span style={{ color: '#7C3AED' }}>{b}</span></span>
  const lab = (t: string) => <p style={{ ...OSW, margin: '10px 0 4px', fontSize: 11, letterSpacing: '.14em', color: '#7C3AED' }}>{t}</p>
  return createPortal(
    <div role="dialog" aria-modal="true" onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 100020, background: 'rgba(8,6,3,.6)', display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }}>
      <div onClick={e => e.stopPropagation()} style={{ width: '100%', maxWidth: 440, maxHeight: '88vh', overflowY: 'auto', background: '#FBF6E8', color: INK, border: `3px solid ${INK}`, borderRadius: '18px 18px 0 0', padding: '14px 14px 18px', boxSizing: 'border-box' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ ...OSW, fontSize: 19, textTransform: 'uppercase' }}>🎁 {tr('Prêmios e pontos', 'Prizes and points')}</span>
          <button onClick={onClose} aria-label="Fechar" style={{ ...OSW, width: 34, height: 34, borderRadius: 999, border: `3px solid ${INK}`, background: '#fff', cursor: 'pointer' }}>✕</button>
        </div>
        {lab(tr('📏 COMO GANHA PONTO', '📏 HOW YOU SCORE'))}
        <p style={{ margin: '0 0 5px', fontSize: 12.5, fontWeight: 700 }}>{tr('Cada título (liga ou copa) vale pelo tamanho da sala:', 'Each title (league or cup) is worth the room size:')}</p>
        <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>{chip(tr('2–3 pessoas', '2–3 people'), '1 pt')}{chip('4–8', '2 pts')}{chip('9–13', '3 pts')}{chip('14+', '4 pts')}</div>
        <p style={{ margin: '6px 0 0', fontSize: 12.5, fontWeight: 700 }}>{tr('⚔️ O clã soma os pontos dos membros.', '⚔️ A clan adds up its members’ points.')}</p>
        {lab(tr('🎁 PRÊMIO QUANDO A SEMANA FECHA', '🎁 PRIZE WHEN THE WEEK CLOSES'))}
        <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr 1fr', border: `2px solid ${INK}`, borderRadius: 9, overflow: 'hidden', fontSize: 12.5 }}>
          {hd('')}{hd(tr('Sem plano', 'No plan'))}{hd(tr('Com plano ⭐', 'With plan ⭐'))}
          {cel('🥇 1º')}{cel(tr('1 lenda', '1 legend'))}{cel(tr('2 lendas', '2 legends'), true, true)}
          {cel('🥈 2º')}{cel(tr('1 carta', '1 card'))}{cel(tr('2 cartas', '2 cards'), true, true)}
          {cel('🥉 3º')}{cel(tr('1 carta', '1 card'))}{cel(tr('2 cartas', '2 cards'), true, true)}
          {cel(tr('⚔️ 1º clã', '⚔️ #1 clan'))}{cel(tr('1 carta', '1 card'))}{cel(tr('2 cartas', '2 cards'), true, true)}
        </div>
        <p style={{ margin: '6px 0 0', fontSize: 11.5, fontWeight: 700, color: '#5a5240' }}>{tr('No clã, a carta é pra cada membro. Zera toda segunda às 0h.', 'In a clan, every member gets the card. Resets every Monday at midnight.')}</p>
        {lab(tr('🏅 E O PÓDIO AINDA LEVA', '🏅 THE PODIUM ALSO GETS'))}
        {/* 🏅 07/12 (Diego: "pouco destaque pras medalhas, moedas pra carreira e o contorno que os campeões têm"): a MESMA moldura do ranking/sala. */}
        {([1, 2, 3] as const).map(pos => (
          <PodioMoldura key={pos} pos={pos}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 6px', borderRadius: 9, ...(pos === 1 ? { background: `linear-gradient(90deg,#FFE79A,${GOLD})`, border: `2px solid ${INK}` } : {}) }}>
              <span style={{ ...OSW, fontSize: 15, width: 26, textAlign: 'center' }}>{medalha(pos)}</span>
              <b style={{ ...OSW, flex: 1, fontSize: 14 }}>{tr('Seu time', 'Your team')}</b>
              <span style={{ ...OSW, fontSize: 14, background: INK, color: GOLD, borderRadius: 8, padding: '2px 8px' }}>+{RANKING_SEMANA_MOEDAS[pos]} 🪙</span>
            </div>
          </PodioMoldura>
        ))}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 6, marginTop: 8 }}>
          {[
            ['🖼️', tr('Moldura de metal', 'Metal frame'), tr('nas salas e no chat, a semana toda', 'in rooms and chat, all week')],
            ['🏅', tr('Medalha no nome', 'Medal on your name'), tr('fica 30 dias', 'stays 30 days')],
            ['🪙', tr('Moedas', 'Coins'), tr('caem na sua carreira', 'go to your career')],
          ].map(([ic, t1, t2]) => (
            <div key={t1} style={{ border: `2px solid ${INK}`, borderRadius: 10, background: '#fff', boxShadow: `2px 2px 0 ${INK}`, padding: '6px 4px', textAlign: 'center' }}>
              <div style={{ fontSize: 20 }}>{ic}</div>
              <b style={{ ...OSW, display: 'block', fontSize: 12, textTransform: 'uppercase', lineHeight: 1.1 }}>{t1}</b>
              <span style={{ display: 'block', fontSize: 10, fontWeight: 700, color: '#5a5240', marginTop: 2 }}>{t2}</span>
            </div>
          ))}
        </div>
        <button onClick={onPlanos} style={{ ...OSW, display: 'block', width: '100%', marginTop: 12, fontSize: 15, background: GOLD, color: INK, border: `3px solid ${INK}`, borderRadius: 12, boxShadow: `3px 3px 0 ${INK}`, padding: '10px', cursor: 'pointer' }}>⭐ {tr('VER OS PLANOS', 'SEE THE PLANS')}</button>
      </div>
    </div>,
    document.body,
  )
}
function FaixaPontos({ cla = false }: { cla?: boolean }) {
  // 🚫 07/12 (Diego: "ao apertar em salas abertas automaticamente já abriu esse banner"): a janela NÃO abre sozinha; só no botão.
  const [aberta, setAberta] = useState(false)
  if (!emPontos()) return null
  const fecha = () => { fechaAviso(AVISO_PONTOS); setAberta(false) }
  // 🛒 07/12 (Diego: "aperto X pra fechar e ver os planos fecha tudo"): os planos moram FORA da janela — o VER OS PLANOS fecha a janela e abre os planos.
  const abrePlanos = useRef<() => void>(() => {})
  return (
    <>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: INK, color: CREME, border: `2.5px solid ${INK}`, borderRadius: 12, boxShadow: '3px 3px 0 #7C3AED', padding: '7px 9px', margin: '2px 0 8px' }}>
        <span style={{ fontSize: 19 }}>{cla ? '⚔️' : '🏆'}</span>
        <span style={{ flex: 1, fontSize: 11.5, fontWeight: 700, lineHeight: 1.35 }}>
          {cla
            ? <>{tr('O clã soma os pontos dos membros. ', 'A clan adds up its members’ points. ')}<b style={{ color: GOLD }}>{tr('1º clã: carta pra cada um', '#1 clan: a card for each member')}</b>{tr(' · com plano 2.', ' · with a plan, 2.')}</>
            : <>{tr('Sala maior vale mais ponto.', 'Bigger rooms are worth more points.')}<br /><b style={{ color: GOLD }}>{tr('1º ganha LENDA', '#1 gets a LEGEND')}</b>{tr(' · com plano ganha 2.', ' · with a plan, 2.')}</>}
        </span>
        <button onClick={() => setAberta(true)} style={{ ...OSW, fontSize: 11.5, background: GOLD, color: INK, border: '2px solid #fff', borderRadius: 999, padding: '3px 9px', whiteSpace: 'nowrap', cursor: 'pointer' }}>🎁 {tr('PRÊMIOS E PONTOS', 'PRIZES & POINTS')}</button>
      </div>
      <ApoieButton trigger={open => { abrePlanos.current = open; return null }} />
      {aberta && <PremiosPontosJanela onClose={fecha} onPlanos={() => { fecha(); abrePlanos.current() }} />}
    </>
  )
}
const medalha = (p: number) => (p === 1 ? '🥇' : p === 2 ? '🥈' : p === 3 ? '🥉' : `${p}º`)

// ⚔️ RANKING DOS CLÃS DA SEMANA (21/10, Diego: "o ranking da semana também terá de clãs agora"): os 5 clãs com mais títulos
// online na semana (a MESMA conta do ranking dos técnicos, somada por clã). Uma leitura quando a lista de salas abre.
type ClaRank = { id: number; nome: string; emblema: string; membros: number; titulos: number; pos: number }
export function RankingClasCaixa() {
  const [l, setL] = useState<ClaRank[] | null>(null)
  const [ver, setVer] = useState<number | null>(null)
  useEffect(() => { let vivo = true; supabase.rpc('esc_cla_ranking').then(({ data }) => { if (vivo) setL(((data ?? []) as ClaRank[]).slice(0, 20)) }, () => {}); return () => { vivo = false } }, [])
  if (!l) return null // 🔁 21/10 (Diego): a caixa aparece SEMPRE, mesmo sem clã nenhum — vazia, ela chama a galera pra criar o primeiro
  return (
    <Caixa cincoMin titulo={tr('⚔️ Clãs da semana', '⚔️ Clans of the week')} sub={emPontos() ? tr('Todo ponto online de cada membro soma pro clã. Zera segunda.', 'Every member’s online point adds to the clan. Resets Monday.') : tr('Todo título online de cada membro soma pro clã. Zera segunda.', 'Every member’s online title adds to the clan. Resets Monday.')}>
      <FaixaPontos cla />
      {/* ⭐ 02/11 (Diego: "no ranking da semana coloque algum texto dourado sobre isso de usuário com plano dobra as vagas") */}
      <p style={{ ...OSW, margin: '0 0 8px', fontSize: 12.5, letterSpacing: '.03em', color: GOLD, background: 'linear-gradient(150deg,#262626,#0c0c0c)', border: `2px solid ${INK}`, borderRadius: 10, padding: '5px 9px', lineHeight: 1.25 }}>
        ⭐ {tr('Todo clã tem 22 vagas. Depois disso, cada membro com plano abre +1 vaga!', 'Every clan has 22 slots. After that, each member with a plan opens +1 slot!')}
      </p>
      {l.length === 0 && <div style={{ textAlign: 'center', padding: '8px 4px', border: `2px dashed ${INK}`, borderRadius: 10, background: '#fff' }}>
        <p style={{ ...OSW, margin: 0, fontSize: 15 }}>⚔️ {tr('Nenhum clã ainda', 'No clans yet')}</p>
        <p style={{ margin: '3px 0 0', fontSize: 11.5, fontWeight: 700, color: '#5a5240' }}>{tr('Seja o primeiro: 👥 Amigos → ⚔️ Clã. Entrar é de graça; criar é de quem tem plano.', 'Be the first: 👥 Friends → ⚔️ Clan. Joining is free; creating needs a plan.')}</p>
      </div>}
      {l.map((c, i) => (
        <div key={c.id} role="button" tabIndex={0} onClick={() => setVer(c.id)} onKeyDown={e => { if (e.key === 'Enter') setVer(c.id) }} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8, padding: '6px 6px', borderRadius: 9, ...(i === 0 && c.titulos > 0 ? { background: `linear-gradient(90deg,#FFE79A,${GOLD})`, border: `2px solid ${INK}` } : i ? { borderTop: '1.5px solid #0001' } : {}) }}>
          <span style={{ ...OSW, fontSize: 15, width: 26, textAlign: 'center' }}>{c.titulos > 0 ? medalha(c.pos) : `${c.pos}º`}</span>
          <EmblemaCla emblema={c.emblema} size={24} />
          <b style={{ ...OSW, flex: 1, fontSize: 14, minWidth: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{c.nome}</b>
          <span style={{ ...OSW, fontSize: 15 }}>{c.titulos} <span style={{ fontSize: 10, fontWeight: 600 }}>{unidade(c.titulos, emPontos())}</span></span>
          <span style={{ ...OSW, fontSize: 16, color: '#0006' }}>›</span>
        </div>
      ))}
      {/* ⚔️ 29/10 (Diego: "coloque enfileirados ali embaixo dos nomes… até agora ninguém fez o 4º clã"): as posições sem clã viram VAGA ABERTA.
          🔁 29/10 à noite (Diego: "aumente pra poder criar mais dois listado embaixo e bote os clãs que não aparecem"): a lista mostra TODOS os
          clãs que o ranking devolve (até 20, não mais 5) e embaixo vão SEMPRE 2 vagas abertas com o botão de criar ali mesmo, e embaixo os dois caminhos lado a lado (entrar · criar).
          Os dois levam pra aba ⚔️ Clã dos Amigos (lá tem a busca e o criar). */}
      {l.length > 0 && Array.from({ length: 2 }, (_, k) => l.length + k + 1).map(p => (
        <div key={`vaga${p}`} role="button" tabIndex={0} onClick={() => abreAmigosSolto('cla', true)} onKeyDown={e => { if (e.key === 'Enter') abreAmigosSolto('cla', true) }}
          style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8, padding: '5px 6px', marginTop: 4, borderRadius: 9, border: `2px dashed #0C0C0C55`, background: '#ffffff80' }}>
          <span style={{ ...OSW, fontSize: 15, width: 26, textAlign: 'center', color: '#0007' }}>{p}º</span>
          <span style={{ width: 24, height: 24, borderRadius: 7, border: `2px dashed #0C0C0C55`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13 }}>⚔️</span>
          <b style={{ ...OSW, flex: 1, fontSize: 13.5, color: '#0009', minWidth: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{tr('Vaga aberta — seu clã aqui', 'Open spot — your clan here')}</b>
          <span style={{ ...OSW, fontSize: 11, background: GOLD, color: INK, border: `2px solid ${INK}`, borderRadius: 999, padding: '1px 9px', boxShadow: `2px 2px 0 ${INK}` }}>+ {tr('CRIAR', 'CREATE')}</span>
        </div>
      ))}
      <div style={{ display: 'flex', gap: 8, marginTop: 9 }}>
        <button onClick={() => abreAmigosSolto('cla')} style={{ ...OSW, flex: 1, fontSize: 13, background: '#fff', color: INK, border: `2.5px solid ${INK}`, borderRadius: 12, padding: '8px 6px', boxShadow: `3px 3px 0 ${INK}`, cursor: 'pointer' }}>🔎 {tr('Entrar num clã', 'Join a clan')}</button>
        <button onClick={() => abreAmigosSolto('cla', true)} style={{ ...OSW, flex: 1, fontSize: 13, background: GOLD, color: INK, border: `2.5px solid ${INK}`, borderRadius: 12, padding: '8px 6px', boxShadow: `3px 3px 0 ${INK}`, cursor: 'pointer' }}>⚔️ {tr('Criar meu clã', 'Create my clan')}</button>
      </div>
      {l.length > 0 && <p style={{ margin: '5px 0 0', fontSize: 10.5, fontWeight: 800, color: '#7C3AED', textAlign: 'center' }}>👆 {tr('Toque num clã da lista pra ver os membros.', 'Tap a clan in the list to see its members.')}</p>}
      {ver !== null && <ClaVer id={ver} onClose={() => setVer(null)} />}
      <p style={{ margin: '7px 0 0', fontSize: 11, fontWeight: 800, color: INK }}>{tr('🎁 Prêmio pra CADA membro que está no clã desde segunda: 🥇 30 · 🥈 20 · 🥉 10 🪙 pra carreira.', '🎁 Prize for EVERY member in the clan since Monday: 🥇 30 · 🥈 20 · 🥉 10 🪙 for career.')}</p>
      <p style={{ margin: '4px 0 0', fontSize: 10.5, fontWeight: 700, color: '#5a5240' }}>{tr('O clã campeão joga a semana seguinte com 🏆 no selo de cada membro. Entre num clã em 👥 Amigos → ⚔️ Clã.', 'The champion clan plays the next week with 🏆 on every member’s badge. Join a clan in 👥 Friends → ⚔️ Clan.')}</p>
    </Caixa>
  )
}

// 🔄 (30/10) o banco recalcula estas caixas a cada 5 min pra todo mundo (cache em `esc_cache_rpc`) — a linha avisa quem ainda não se viu
function Caixa({ titulo, sub, escura = false, cincoMin = false, children }: { titulo: string; sub: string; escura?: boolean; cincoMin?: boolean; children: React.ReactNode }) {
  return (
    <div style={{ background: escura ? 'linear-gradient(150deg,#1f1a14,#0c0c0c)' : CREME, color: escura ? '#fff' : INK, border: `3px solid ${INK}`, borderRadius: 16, boxShadow: `4px 4px 0 ${INK}`, padding: '12px 12px 10px' }}>
      <p style={{ ...OSW, margin: 0, fontSize: 17, textTransform: 'uppercase', color: escura ? GOLD : INK }}>{titulo}</p>
      <p style={{ margin: cincoMin ? '2px 0 1px' : '2px 0 8px', fontSize: 11, fontWeight: 700, color: escura ? '#bbb' : '#5a5240' }}>{sub}</p>
      {cincoMin && <p style={{ margin: '0 0 8px', fontSize: 10, fontWeight: 700, fontStyle: 'italic', color: escura ? '#999' : '#8a8270' }}>{tr('🔄 atualiza a cada 5 min', '🔄 updates every 5 min')}</p>}
      {children}
    </div>
  )
}

function RankingRules({ compact, children }: { compact: boolean; children: ReactNode }) {
  return compact ? <details className="ll-hub-ranking-rules" open><summary>{tr('REGRAS E PÓDIO ANTERIOR', 'RULES AND PREVIOUS PODIUM')}</summary>{children}</details> : <>{children}</>
}

// 🐤 o feed só desce quando a aba Tuiter está na tela
// 📰 10/12: a aba virou O Martelo (jornal de segunda), com o Tuiter como 4ª página
function TuiterNaAba() { return <MarteloSemana visivel={useAbaComunidade('tuiter')} /> }

export function VitrineSalas({ logado, compact = false }: { logado: boolean; compact?: boolean }) {
  const divisoes = useDivisoesLiberado() // 🏆📊 07/12: ranking por divisões (só a conta do Diego, por enquanto)
  const tuiterOn = useTuiterComunidade() && logado // 🐤 08/12: Tuiter no lugar do Batismo (Diego + Futpoint)
  const [v, setV] = useState<Vitrine | null>(null)
  useEffect(() => {
    let vivo = true
    void buscaVitrine().then(d => { if (vivo && d) setV(d) })
    return () => { vivo = false }
  }, [])
  if (!v) return null
  const euNoTop = !!v.eu && v.semana.some(s => s.nome === v.eu!.nome && s.titulos === v.eu!.titulos)
  const mascote = mascoteInteiraDoTime(DESTAQUE.clube)
  return (
    <OnlineCommunity enabled={compact} clans={clasLiberado()} tuiter={tuiterOn}>
      {/* 🔨 SELO DE NOVIDADE (Diego 13/10: "um selinho pra pessoa saber que tudo pra baixo é novo"). Some
          sozinho depois de 27/10, ninguém precisa apagar. Mesmo formato dos selos do aviso da comunidade. */}
      {Date.now() < Date.parse('2026-10-28T03:00:00Z') && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: -4 }}>
          <span style={{ ...OSW, display: 'inline-flex', alignItems: 'center', gap: 5, background: '#7C3AED', color: '#fff', border: `3px solid ${INK}`, borderRadius: 10, boxShadow: `3px 3px 0 ${INK}`, padding: '3px 10px', fontSize: 13, letterSpacing: '.08em', textTransform: 'uppercase' }}>🔨 {tr('Novidade', 'New')}</span>
          <span style={{ fontSize: 11.5, fontWeight: 800, color: '#F4ECD6', textShadow: '0 1px 2px rgba(0,0,0,.6)' }}>{tr('tudo aqui embaixo é novo ↓', 'everything below is new ↓')}</span>
        </div>
      )}
      <OnlineCommunityPanel name="campeoes"><Caixa cincoMin titulo={tr('🏆 Campeões de hoje', '🏆 Today’s champions')} sub={tr('Quem levantou taça nas salas online hoje — só gente, nunca bot.', 'Who lifted a trophy in the online rooms today — people only, never bots.')}>
        {v.hoje.length === 0
          ? <p style={{ margin: 0, fontSize: 12, fontWeight: 800 }}>{tr('Ninguém levantou taça hoje ainda. O primeiro pode ser você! 👀', 'Nobody has lifted a trophy today yet. The first one could be you! 👀')}</p>
          : v.hoje.slice(0, 3).map((c, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 2px', borderTop: i ? '1.5px solid #0001' : 'none' }}>
              <span style={{ fontSize: 17 }}>🏆</span>
              <b style={{ ...OSW, flex: 1, fontSize: 14, minWidth: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{c.time || c.nome}</b>
              {c.titulos.slice(0, 2).map(t => <span key={t} style={{ ...OSW, fontSize: 11, background: GOLD, border: `2px solid ${INK}`, borderRadius: 999, padding: '1px 8px', whiteSpace: 'nowrap' }}>{nomeTaca(t)}</span>)}
              <span style={{ fontSize: 10, fontWeight: 700, color: '#7a705a', width: 58, textAlign: 'right', flex: 'none' }}>{haQuanto(c.em)}</span>
            </div>
          ))}
      </Caixa>

      </OnlineCommunityPanel>
      <OnlineCommunityPanel name="ranking">{(compact || v.semana.length > 0 || (v.passada?.length ?? 0) > 0) && (
        <Caixa cincoMin titulo={tr('📊 Ranking da semana', '📊 Ranking of the week')} sub={v.pontos ? tr('Os técnicos com mais pontos online nesta semana.', 'The managers with the most online points this week.') : tr('Os técnicos com mais títulos online nesta semana.', 'The managers with the most online titles this week.')}>
          {divisoes ? <RankingDivisoes logado={logado} /> : <>
          <FaixaPontos />
          {v.semana.length === 0 && <p style={{ margin: '0 0 6px', fontSize: 12, fontWeight: 800 }}>{tr('Semana nova, ranking zerado. O primeiro título é seu? ⚽', 'New week, fresh ranking. Will the first title be yours? ⚽')}</p>}
          {/* 🏆 16/10 (Diego: "no ranking coloque a moldura que falamos"): o top 3 aparece aqui com a MESMA moldura de
              metal + fita que ele já leva na lista de técnicos da sala (`podio-semana.tsx`). A posição vem do ranking. */}
          {v.semana.map((s, i) => (
            <PodioMoldura key={i} pos={(s.pos >= 1 && s.pos <= 3 ? s.pos : 0) as 0 | 1 | 2 | 3}>
              <div role={contaValida(s.uid) ? 'button' : undefined} tabIndex={contaValida(s.uid) ? 0 : undefined} onKeyDown={e => { if (contaValida(s.uid) && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); abrePerfilSolto(s.uid) } }} onClick={() => { if (contaValida(s.uid)) abrePerfilSolto(s.uid) }} style={{ cursor: contaValida(s.uid) ? 'pointer' : 'default', display: 'flex', alignItems: 'center', gap: 8, padding: '6px 6px', borderRadius: 9, ...(i === 0 ? { background: `linear-gradient(90deg,#FFE79A,${GOLD})`, border: `2px solid ${INK}` } : s.pos > 3 ? { borderTop: '1.5px solid #0001' } : {}) }}>
                <span style={{ ...OSW, fontSize: 15, width: 26, textAlign: 'center' }}>{medalha(s.pos)}</span>
                <b style={{ ...OSW, flex: 1, fontSize: 14, minWidth: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{s.nome}</b>
                <span style={{ ...OSW, fontSize: 15 }}>{s.titulos} <span style={{ fontSize: 10, fontWeight: 600 }}>{unidade(s.titulos, !!v.pontos)}</span></span>
                {contaValida(s.uid) && <span style={{ ...OSW, fontSize: 16, color: '#0006' }}>›</span>}
              </div>
            </PodioMoldura>
          ))}
          {v.semana.some(s => contaValida(s.uid)) && <p style={{ margin: '5px 0 0', fontSize: 10.5, fontWeight: 800, color: '#7C3AED' }}>👆 {tr('Toque num técnico pra ver o perfil, chamar de amigo ou pro seu clã.', 'Tap a manager to see the profile, add as a friend or invite to your clan.')}</p>}
          {logado && !euNoTop && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '7px 6px', marginTop: 6, border: `2px dashed ${INK}`, borderRadius: 9, background: '#fff' }}>
              {v.eu
                ? <><span style={{ ...OSW, fontSize: 13, width: 26, textAlign: 'center' }}>{v.eu.pos}º</span><b style={{ ...OSW, flex: 1, fontSize: 13 }}>{tr('Você', 'You')} · {v.eu.nome}</b><span style={{ ...OSW, fontSize: 13 }}>{v.eu.titulos} {unidade(v.eu.titulos, !!v.pontos)}</span></>
                : <b style={{ ...OSW, flex: 1, fontSize: 12.5 }}>{tr('Você ainda não tem título nesta semana — bora pra uma sala! ⚽', 'No title for you this week yet — jump into a room! ⚽')}</b>}
            </div>
          )}
          </>}
          {/* 🏆 19/10 (Diego: "embaixo do ranking fica em uma linha listado os 3 primeiros da semana"): o pódio da última semana FECHADA,
              fixo a semana inteira; na outra segunda troca sozinho. Mockup `scripts/mockups/podio-30d.png`. */}
          <RankingRules compact={compact}>
          {(v.passada?.length ?? 0) > 0 && (
            <div style={{ marginTop: 10, border: `3px solid ${INK}`, borderRadius: 12, background: '#F4ECD6', boxShadow: `3px 3px 0 ${INK}`, padding: '7px 10px' }}>
              <span style={{ ...OSW, display: 'block', fontSize: 10, letterSpacing: '.14em', color: '#7C3AED', marginBottom: 3 }}>{tr('🏆 PÓDIO DA SEMANA PASSADA', '🏆 LAST WEEK’S PODIUM')}</span>
              {v.passada!.map((p, i) => (
                <div key={i} onClick={() => { if (contaValida(p.uid)) abrePerfilSolto(p.uid) }} style={{ cursor: contaValida(p.uid) ? 'pointer' : 'default', display: 'flex', alignItems: 'center', gap: 6, lineHeight: 1.45 }}>
                  <span style={{ fontSize: 13 }}>{medalha(p.pos)}</span>
                  <b style={{ ...OSW, flex: 1, fontSize: 13.5, minWidth: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{stripEmoji(p.nome).trim()}</b>
                  <span style={{ ...OSW, fontSize: 12 }}>{p.titulos} {unidade(p.titulos, !!v.passada_pontos)}</span>
                </div>
              ))}
            </div>
          )}
          <p style={{ margin: '7px 0 0', fontSize: 10.5, fontWeight: 700, color: '#5a5240' }}>{tr('⏳ Zera toda segunda às 0h. Os 3 primeiros jogam a semana com a medalha 🥇🥈🥉 ao lado do nome, a moldura de metal e a fita "1º DA SEMANA" nas salas e no chat. Quem fecha a semana no pódio fica com a medalha no nome por 30 dias.', '⏳ Resets every Monday at midnight. The top 3 play the week with the 🥇🥈🥉 medal next to their name, the metal frame and the "#1 OF THE WEEK" ribbon in the rooms and the chat. Whoever closes the week on the podium keeps the medal on their name for 30 days.')}</p>
          </RankingRules>
          {/* 🪙 17/10 (Diego: "encaixa sutilmente aí… 1º 20 · 2º 10 · 3º 5") — o mesmo número de RANKING_SEMANA_MOEDAS */}
          <p style={{ margin: '4px 0 0', fontSize: 10.5, fontWeight: 800, color: GREEN }}>{tr(`🪙 E leva moedas pra carreira quando a semana fecha: 1º ${RANKING_SEMANA_MOEDAS[1]} · 2º ${RANKING_SEMANA_MOEDAS[2]} · 3º ${RANKING_SEMANA_MOEDAS[3]}.`, `🪙 Plus career coins when the week closes: #1 ${RANKING_SEMANA_MOEDAS[1]} · #2 ${RANKING_SEMANA_MOEDAS[2]} · #3 ${RANKING_SEMANA_MOEDAS[3]}.`)}</p>
        </Caixa>
      )}
      </OnlineCommunityPanel>
      {clasLiberado() && <OnlineCommunityPanel name="clas"><RankingClasCaixa /></OnlineCommunityPanel>}
      {tuiterOn ? <OnlineCommunityPanel name="tuiter"><TuiterNaAba /></OnlineCommunityPanel> : <OnlineCommunityPanel name="batismo">

      {(
        <Caixa escura titulo={tr('🖋️ Batismo em destaque', '🖋️ Featured named club')} sub={tr('Um clube de verdade, de um jogador do Leilão Legends.', 'A real club, from a Leilão Legends player.')}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <Escudo nome={DESTAQUE.clube} size={70} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{ ...OSW, margin: 0, fontSize: 20, textTransform: 'uppercase', lineHeight: 1.05 }}>{DESTAQUE.clube}</p>
              <p style={{ margin: '3px 0 0', fontSize: 11.5, fontWeight: 700, color: '#ddd' }}>{tr('no jogo desde', 'in the game since')} {DESTAQUE.desde.split('-').reverse().slice(0, 2).join('/')}</p>
            </div>
            {mascote && <span style={{ flex: 'none', margin: '-22px -6px -14px 0' }}><MascoteMini art={mascote} alt={140} /></span>}
          </div>
          <ApoieButton startScreen="batismoInfo" trigger={open => (
            <button onClick={open} style={{ ...OSW, width: '100%', marginTop: 10, fontSize: 14, background: GOLD, color: INK, border: `3px solid ${INK}`, borderRadius: 12, boxShadow: `3px 3px 0 ${INK}`, padding: 9, cursor: 'pointer' }}>
              {tr('🖋️ QUERO BATIZAR O MEU CLUBE →', '🖋️ I WANT TO NAME MY CLUB →')}
            </button>
          )} />
        </Caixa>
      )}
      </OnlineCommunityPanel>}
    </OnlineCommunity>
  )
}
