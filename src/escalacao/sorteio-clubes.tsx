// 🎲 SORTEIO AO VIVO DOS CLUBES (28/11, Diego: *"um sorteio com suspense… de um a um… que todo mundo visse… o host inicia"*).
// Mockup aprovado: `scripts/mockups/sorteio-convocacao/sorteio-ao-vivo.png` (*"gostei do sorteio"*).
//
// Vale nas salas CONVOCADAS de clube (Liga + Libertadores · Champions · Super Mundial · copas regionais), quando o dono escolheu
// "🎲 Sorteio ao vivo" na criação (marca `sorteioClubes` no game_state). No lugar da escolha um a um na ordem da tabela:
//   · o DONO aperta "Iniciar o sorteio" → ele mesmo sorteia (Math.random, uma vez só) e grava o resultado inteiro em
//     `esc_copa_salas.times` com a fase 'sorteio' e o carimbo `desde`. Todo aparelho mostra o MESMO sorteio, no MESMO tempo.
//   · 🤖 BOT NÃO APARECE (Diego: *"os bots não aparecem no sorteio, só os usuários"*): na urna só entram os técnicos de gente,
//     e na outra urna os N clubes mais fortes (N = quantos técnicos de gente). O bot continua levando o melhor que sobrou na
//     ficha, como sempre.
//   · terminou o tempo do sorteio, o dono carimba o clube de cada um (`room_players.copa`, o mesmo campo da escolha) e a sala
//     segue igual de antes: banner → convocação → torneio.
// Nada de banco novo: `fase` é texto livre e `times` só vira ficha na fase 'torneio'.
import { useEffect, useState, type ReactNode } from 'react'
import { tr, getLang } from './lang'
import { agoraSala } from './relogio'
import { SeloClube } from './selo-clube'
import { poolDoClube } from './copa-regional'

const INK = '#0C0C0C', GOLD = '#FFC400'

// 🏳️ as siglas de país das listas de clubes (Liberta e Champions) → bandeira + nome, pras pistas
const SIGLAS: Record<string, [string, string, string]> = {
  ARG: ['🇦🇷', 'Argentina', 'Argentina'], BRA: ['🇧🇷', 'Brasil', 'Brazil'], CHI: ['🇨🇱', 'Chile', 'Chile'], COL: ['🇨🇴', 'Colômbia', 'Colombia'],
  ECU: ['🇪🇨', 'Equador', 'Ecuador'], PAR: ['🇵🇾', 'Paraguai', 'Paraguay'], PER: ['🇵🇪', 'Peru', 'Peru'], URU: ['🇺🇾', 'Uruguai', 'Uruguay'],
  ALE: ['🇩🇪', 'Alemanha', 'Germany'], AZE: ['🇦🇿', 'Azerbaijão', 'Azerbaijan'], BEL: ['🇧🇪', 'Bélgica', 'Belgium'], CAZ: ['🇰🇿', 'Cazaquistão', 'Kazakhstan'],
  CHP: ['🇨🇾', 'Chipre', 'Cyprus'], DIN: ['🇩🇰', 'Dinamarca', 'Denmark'], ESP: ['🇪🇸', 'Espanha', 'Spain'], FRA: ['🇫🇷', 'França', 'France'],
  GRE: ['🇬🇷', 'Grécia', 'Greece'], HOL: ['🇳🇱', 'Holanda', 'Netherlands'], ING: ['🏴󠁧󠁢󠁥󠁮󠁧󠁿', 'Inglaterra', 'England'], ITA: ['🇮🇹', 'Itália', 'Italy'],
  NOR: ['🇳🇴', 'Noruega', 'Norway'], POR: ['🇵🇹', 'Portugal', 'Portugal'], TCH: ['🇨🇿', 'Tchéquia', 'Czechia'], TUR: ['🇹🇷', 'Turquia', 'Türkiye'],
}
/** 1ª pista: o país pela sigla (ARG, ESP…) */
export function pistaDoPais(sigla: string): string {
  const x = SIGLAS[sigla]
  return x ? `${x[0]} ${getLang() === 'en' ? x[2] : x[1]}` : `🌍 ${sigla}`
}
/** 2ª pista: o craque do clube (a carta mais forte que ele tem) */
export function pistaDoCraque(clube: string): string | null {
  const pool = poolDoClube(clube)
  let melhor: { name: string; v: number } | null = null
  for (const sec of Object.values(pool)) for (const c of sec) { const v = (c.lo + c.hi) / 2; if (!melhor || v > melhor.v) melhor = { name: c.name, v } }
  return melhor ? `⭐ ${melhor.name}` : null
}
const OSWALD = { fontFamily: "'Oswald','Arial Narrow',system-ui,sans-serif" } as const

import { SORTEIO_INTRO_MS, SORTEIO_POR_MS, type DadosSorteio } from './sorteio-clubes-regra'
export * from './sorteio-clubes-regra'
// dentro da vez de cada técnico: bolinha do técnico → bolinha do clube com a 1ª pista → 2ª pista → o escudo vira
const T_CLUBE = 1300, T_PISTA2 = 2600, T_ESCUDO = 3900

const CSS = `
@keyframes sorteio-treme{0%,100%{transform:rotate(0)}20%{transform:rotate(-7deg)}40%{transform:rotate(6deg)}60%{transform:rotate(-4deg)}80%{transform:rotate(3deg)}}
@keyframes sorteio-vira{0%{transform:rotateY(90deg) scale(.6);opacity:0}60%{transform:rotateY(-12deg) scale(1.08);opacity:1}100%{transform:rotateY(0) scale(1)}}
@keyframes sorteio-sobe{0%{transform:translateY(14px);opacity:0}100%{transform:none;opacity:1}}
@keyframes sorteio-brilho{0%,100%{box-shadow:0 0 0 6px #FFC40044,0 0 30px #FFC40088}50%{box-shadow:0 0 0 9px #FFC40066,0 0 46px #FFC400cc}}
.sorteio-palco{background:radial-gradient(ellipse at 50% 30%,#2a3f8f,#0b1030 72%);color:#fff;border:3px solid ${INK};border-radius:14px;box-shadow:4px 4px 0 ${INK};padding:14px 12px 16px;text-align:center;overflow:hidden}
.sorteio-urna{width:112px;height:100px;border:3px solid ${GOLD};border-radius:50% 50% 18px 18px;background:radial-gradient(circle at 40% 30%,#ffffff33,#ffffff08);position:relative;margin:0 auto}
.sorteio-bolinha{position:absolute;width:22px;height:22px;border-radius:50%;border:2px solid ${INK}}
.sorteio-bola{width:150px;height:150px;border-radius:50%;margin:8px auto 6px;border:4px solid ${INK};background:radial-gradient(circle at 35% 30%,#fff,#d6d6d6 60%,#8a8a8a);display:flex;align-items:center;justify-content:center;animation:sorteio-treme .5s ease-in-out infinite,sorteio-brilho 1.2s ease-in-out infinite;color:${INK}}
.sorteio-pista{display:inline-block;border:2px solid ${INK};border-radius:8px;padding:2px 8px;font:800 12.5px 'Oswald',system-ui;text-transform:uppercase;animation:sorteio-sobe .35s ease-out}
.sorteio-li{display:flex;align-items:center;gap:8px;border:2.5px solid ${INK};border-radius:10px;background:#fff;padding:5px 8px;margin-top:6px;font-weight:700;font-size:13px;color:${INK};animation:sorteio-sobe .3s ease-out}
.sorteio-q{width:28px;height:28px;border-radius:50%;border:2px dashed #0006;display:inline-flex;align-items:center;justify-content:center;font:800 14px 'Oswald',system-ui;color:#0006;flex:none}
.sorteio-grade{display:grid;gap:10px}
@media(min-width:900px){.sorteio-grade{grid-template-columns:1fr 340px;align-items:start}}
`

const escudoClube = (c: string, size: number) => <SeloClube clube={c} size={size} />
const palavras = (selecao: boolean) => selecao
  ? { pt: 'seleções', en: 'nations', os: 'as seleções', urna: tr('🏳️ Seleções', '🏳️ Nations') }
  : { pt: 'clubes', en: 'clubs', os: 'os clubes', urna: tr('🛡️ Clubes', '🛡️ Clubs') }

function Urna({ n, ouro, rotulo }: { n: number; ouro?: boolean; rotulo: string }) {
  const pos = [[18, 58], [46, 66], [74, 56], [30, 36], [60, 38], [44, 16], [10, 30], [80, 30]]
  return (
    <div>
      <div className="sorteio-urna">
        {pos.slice(0, Math.min(n, pos.length)).map(([x, y], i) => (
          <div key={i} className="sorteio-bolinha" style={{ left: x, top: y, background: ouro ? 'radial-gradient(circle at 35% 30%,#FFF3B0,#FFC400)' : 'radial-gradient(circle at 35% 30%,#fff,#bbb)' }} />
        ))}
      </div>
      <div style={{ ...OSWALD, fontWeight: 800, fontSize: 12.5, marginTop: 6, textTransform: 'uppercase' }}>{rotulo} · {n}</div>
    </div>
  )
}

/** 🏟️ antes de começar: as duas urnas, os escudos que estão na urna, e o botão (só o dono) */
export function PalcoAntesDoSorteio({ nTecnicos, urna, souDono, comecando, aoIniciar, nomeClube, selecao = false, escudo }: {
  nTecnicos: number; urna: string[]; souDono: boolean; comecando: boolean; aoIniciar: () => void; nomeClube: (c: string) => string
  /** 🌍 Copa do Mundo/Euro/Copa América: na urna vão SELEÇÕES (muda só o texto e o escudo) */
  selecao?: boolean; escudo?: (c: string, size: number) => ReactNode
}) {
  const W = palavras(selecao), esc = escudo ?? escudoClube
  return (
    <div>
      <style>{CSS}</style>
      <div className="sorteio-palco">
        <div style={{ ...OSWALD, fontWeight: 900, fontSize: 24, color: GOLD, textTransform: 'uppercase' }}>{tr('🎲 Noite do sorteio', '🎲 Draw night')}</div>
        <div style={{ fontSize: 12.5, fontWeight: 700, opacity: .8 }}>{getLang() === 'en' ? `${nTecnicos} managers · ${urna.length} ${W.en} in the pot` : `${nTecnicos} técnicos · ${urna.length} ${W.pt} na urna`}</div>
        <div style={{ display: 'flex', justifyContent: 'space-around', marginTop: 10 }}>
          <Urna n={nTecnicos} rotulo={tr('🧑‍💼 Técnicos', '🧑‍💼 Managers')} />
          <Urna n={urna.length} ouro rotulo={W.urna} />
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center', marginTop: 12 }}>
          {urna.map(c => <span key={c} title={nomeClube(c)} style={{ filter: 'drop-shadow(1px 1px 0 #000)' }}>{esc(c, 30)}</span>)}
        </div>
        <p style={{ fontSize: 11.5, fontWeight: 700, opacity: .75, margin: '10px 0 0', lineHeight: 1.4 }}>
          {getLang() === 'en' ? `Only human managers are in the draw. Bots get the ${W.en} left over.` : `Só os técnicos de gente entram no sorteio. Os bots ficam com ${W.os} que sobrarem.`}
        </p>
      </div>
      {souDono
        ? <div style={{ marginTop: 10 }}><button className="ll27-portao-botao" disabled={comecando} onClick={aoIniciar}>{comecando ? tr('⏳ Começando…', '⏳ Starting…') : tr('🎲 INICIAR O SORTEIO', '🎲 START THE DRAW')}</button></div>
        : <p className="ll27-portao-aviso" style={{ marginTop: 10 }}>{tr('⏳ Esperando o dono iniciar o sorteio', '⏳ Waiting for the host to start the draw')}</p>}
    </div>
  )
}

/** 🎬 o sorteio rolando: um a um, com pistas, e o escudo virando. Todo aparelho calcula pelo MESMO carimbo `desde`. */
export function SorteioAoVivo({ dados, nomeDe, nomeClube, pistas, meuUid, selecao = false, escudo }: {
  selecao?: boolean
  escudo?: (c: string, size: number) => ReactNode
  dados: DadosSorteio
  nomeDe: (uid: string) => string
  nomeClube: (c: string) => string
  /** as pistas do clube, da mais vaga pra mais clara (ex.: 🇦🇷 Argentina · ⭐ Riquelme) */
  pistas: (c: string) => string[]
  meuUid?: string
}) {
  const [agora, setAgora] = useState(() => agoraSala())
  useEffect(() => { const iv = setInterval(() => setAgora(agoraSala()), 150); return () => clearInterval(iv) }, [])
  const s = dados.sorteio, n = s.length
  const passou = agora - Date.parse(dados.desde)
  const idx = passou < SORTEIO_INTRO_MS ? -1 : Math.min(n, Math.floor((passou - SORTEIO_INTRO_MS) / SORTEIO_POR_MS))
  const t = idx >= 0 && idx < n ? passou - SORTEIO_INTRO_MS - idx * SORTEIO_POR_MS : 0
  const atual = idx >= 0 && idx < n ? s[idx] : null
  const viu = (i: number) => i < idx || (i === idx && t >= T_ESCUDO) // escudo já virou
  const prontos = s.filter((_, i) => viu(i))
  const fim = idx >= n
  const en = getLang() === 'en'
  const W = palavras(selecao), esc = escudo ?? escudoClube

  const palco = !atual ? (
    <div className="sorteio-palco">
      <div style={{ ...OSWALD, fontWeight: 900, fontSize: 24, color: GOLD, textTransform: 'uppercase' }}>{fim ? tr('🎲 Sorteio encerrado!', '🎲 Draw complete!') : tr('🎲 Vai começar o sorteio!', '🎲 The draw is about to start!')}</div>
      <div style={{ display: 'flex', justifyContent: 'space-around', marginTop: 10 }}>
        <Urna n={n - prontos.length} rotulo={tr('🧑‍💼 Técnicos', '🧑‍💼 Managers')} />
        <Urna n={n - prontos.length} ouro rotulo={W.urna} />
      </div>
      <p style={{ fontSize: 12, fontWeight: 700, opacity: .8, margin: '10px 0 0' }}>{fim ? tr('A convocação abre já já.', 'The call-up opens in a moment.') : (selecao ? tr('Técnico por técnico, seleção por seleção.', 'Manager by manager, nation by nation.') : tr('Técnico por técnico, clube por clube.', 'Manager by manager, club by club.'))}</p>
    </div>
  ) : (() => {
    const ps = pistas(atual.clube)
    const virou = t >= T_ESCUDO
    const eu = atual.uid === meuUid
    return (
      <div className="sorteio-palco" key={idx} style={virou ? { background: 'radial-gradient(ellipse at 50% 35%,#7a5a00,#1a1203 72%)' } : undefined}>
        <div style={{ fontSize: 11.5, fontWeight: 700, opacity: .75 }}>{en ? `Draw ${idx + 1} of ${n}` : `Sorteio ${idx + 1} de ${n}`}</div>
        <div style={{ ...OSWALD, fontWeight: 900, fontSize: 28, color: GOLD, lineHeight: 1.1, textTransform: 'uppercase', animation: 'sorteio-sobe .35s ease-out' }}>
          {nomeDe(atual.uid)}{eu ? tr(' (você)', ' (you)') : ''}
        </div>
        {t < T_CLUBE && <div style={{ fontSize: 12, fontWeight: 700, opacity: .75, marginTop: 10 }}>{selecao ? tr('…e agora a bolinha da seleção', '…and now the nation ball') : tr('…e agora a bolinha do clube', '…and now the club ball')}</div>}
        {t >= T_CLUBE && !virou && (
          <>
            <div style={{ fontSize: 12, fontWeight: 700, opacity: .75, marginTop: 6 }}>{selecao ? tr('a bolinha da seleção está abrindo…', 'the nation ball is opening…') : tr('a bolinha do clube está abrindo…', 'the club ball is opening…')}</div>
            <div className="sorteio-bola"><div style={{ ...OSWALD, fontWeight: 900, fontSize: 18, padding: 10, lineHeight: 1.15, textTransform: 'uppercase' }}>{ps[0] ?? '?'}</div></div>
            <div style={{ display: 'flex', gap: 6, justifyContent: 'center', flexWrap: 'wrap' }}>
              {ps.slice(0, t >= T_PISTA2 ? 2 : 1).map((p, i) => <span key={i} className="sorteio-pista" style={{ background: i === 0 ? GOLD : '#fff', color: INK }}>{p}</span>)}
              <span className="sorteio-pista" style={{ background: '#ffffff33', borderStyle: 'dashed', color: '#fff' }}>{selecao ? tr('? bandeira', '? flag') : tr('? escudo', '? crest')}</span>
            </div>
          </>
        )}
        {virou && (
          <>
            <div style={{ fontSize: 13, fontWeight: 700, opacity: .85, marginTop: 4 }}>{tr('vai de', 'gets')}</div>
            <div style={{ display: 'inline-block', margin: '8px 0', animation: 'sorteio-vira .7s ease-out both', filter: 'drop-shadow(4px 4px 0 #000)' }}>{esc(atual.clube, 124)}</div>
            <div style={{ ...OSWALD, fontWeight: 900, fontSize: 28, textTransform: 'uppercase', lineHeight: 1.1, animation: 'sorteio-sobe .35s ease-out' }}>{nomeClube(atual.clube)}</div>
          </>
        )}
      </div>
    )
  })()

  return (
    <div>
      <style>{CSS}</style>
      <div className="sorteio-grade">
        {palco}
        <div>
          <div style={{ ...OSWALD, fontWeight: 900, fontSize: 15, textTransform: 'uppercase', color: INK, background: GOLD, border: `2.5px solid ${INK}`, borderRadius: 10, boxShadow: `2px 2px 0 ${INK}`, padding: '3px 10px', display: 'inline-block' }}>📋 {tr('Quem já saiu', 'Drawn so far')} · {prontos.length}/{n}</div>
          {s.map((p, i) => (
            <div key={p.uid} className="sorteio-li" style={p.uid === meuUid && i <= idx ? { background: '#FFF3C4' } : undefined}>
              {i === idx && !viu(i) && <span style={{ background: GOLD, border: `2px solid ${INK}`, borderRadius: 7, padding: '1px 6px', fontSize: 10.5, ...OSWALD, fontWeight: 900 }}>{tr('AGORA', 'NOW')}</span>}
              <b style={{ flex: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{i <= idx ? nomeDe(p.uid) : tr('na urna', 'in the pot')}</b>
              {viu(i) ? <><span style={{ fontSize: 12 }}>{nomeClube(p.clube)}</span>{esc(p.clube, 28)}</> : <span className="sorteio-q">?</span>}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
