// 🎬 REELS + STORY do FUTSAL (07/12, Diego: *"faça um vídeo pro reels mostrando também o campinho rolando… formações… e foto pra story"*).
// O campinho é o COMPONENTE DE VERDADE (`Campo2D`) rodando ao vivo; as formações são o `CampinhoFutsal` de verdade. Página de 400×711
// gravada em 1080×1920 por `grava.mjs`. ?story=1 = a foto do story (parada).
import '../../../src/index.css'
import { createRoot } from 'react-dom/client'
import { useEffect, useState, type ReactNode } from 'react'
import { Campo2D } from '../../../src/escalacao/campo2d'
import { DUR_2D_MS } from '../../../src/escalacao/campo2d-motor'
import { carimboDoTime } from '../../../src/escalacao/mascotes'
import { Escudo } from '../../../src/escalacao/escudos'
import { CampinhoFutsal } from '../../../src/escalacao/futsal-campinho'
const q = new URLSearchParams(location.search)
/** 🎞️ ?lento=2: tudo anda na metade da velocidade — o gravador tira os quadros e o vídeo final volta ao normal, liso */
const LENTO = Number(q.get('lento') ?? 1)
const INK = '#0C0C0C', GOLD = '#FFC400', AZUL = '#1769c2', CREME = '#F4ECD6', GREEN = '#1B7A3D'
const OSW = { fontFamily: 'Oswald, sans-serif', fontWeight: 900, textTransform: 'uppercase' as const }
const NC = 'Fabulous EC', NF = 'Chelsão'
const casa = [
  { name: 'Taffarel', club: 'Internacional', year: 1989, pos: 'GOL', fame: 5 }, { name: 'Cafu', club: 'Milan', year: 2004, pos: 'ZAG', fame: 5 }, { name: 'Roberto Carlos', club: 'Real Madrid', year: 2002, pos: 'ZAG', fame: 5 },
  { name: 'Zico', club: 'Flamengo', year: 1981, pos: 'ATA', fame: 5 }, { name: 'Romário', club: 'Vasco', year: 2000, pos: 'ATA', fame: 5 },
]
const fora = [
  { name: 'Alex Muralha', club: 'Flamengo', year: 2017, pos: 'GOL', fame: 1 }, { name: 'John Terry', club: 'Chelsea', year: 2007, pos: 'ZAG', fame: 5 }, { name: 'Ashley Cole', club: 'Chelsea', year: 2008, pos: 'ZAG', fame: 5 },
  { name: 'Frank Lampard', club: 'Chelsea', year: 2010, pos: 'ATA', fame: 5 }, { name: 'Lionel Messi', club: 'Barcelona', year: 2012, pos: 'ATA', fame: 5 },
]
const gols = [{ name: 'Romário', min: 23, home: true, assist: 'Zico' }, { name: 'Lionel Messi', min: 54, home: false }, { name: 'Zico', min: 71, home: true, assist: 'Cafu' }]
const tier = () => ({ grad: 'linear-gradient(150deg,#FFE79A,#FFC400 55%,#E8A200)', ink: INK })
const pill = (txt: ReactNode, bg = GOLD, cor = INK, fs = 15) => <span style={{ ...OSW, display: 'inline-block', background: bg, color: cor, border: `3px solid ${INK}`, borderRadius: 999, boxShadow: `3px 3px 0 ${INK}`, padding: '4px 14px', fontSize: fs, letterSpacing: '.04em' }}>{txt}</span>
const Titulo = ({ children, fs = 44, cor = INK }: { children: ReactNode; fs?: number; cor?: string }) => <div style={{ ...OSW, fontSize: fs, lineHeight: .98, color: cor }}>{children}</div>
const CSS = `.pop,.sobe{animation-duration:${0.5 * LENTO}s!important}@keyframes pop{0%{transform:scale(.3);opacity:0}70%{transform:scale(1.1)}100%{transform:scale(1);opacity:1}}@keyframes sobe{0%{transform:translateY(40px);opacity:0}100%{transform:translateY(0);opacity:1}}.pop{animation:pop .5s cubic-bezier(.2,1.6,.4,1) both}.sobe{animation:sobe .45s both}`

function Jogo({ de, vel }: { de: number; vel: number }) {
  const [min, setMin] = useState(de)
  useEffect(() => { const iv = setInterval(() => setMin(m => Math.min(93, m + 1)), (DUR_2D_MS * 0.82) / 93 / vel); return () => clearInterval(iv) }, [vel])
  return <Campo2D roundKey={14} minuto={min} roundMs={DUR_2D_MS / vel} gols={gols} fechado={min >= 93} semNarra
    casa={{ nome: NC, cor: '#FFC400', cartas: casa, mascote: carimboDoTime(NC), escudo: <Escudo nome={NC} size={110} />, tecnico: 'Telê Santana', formacao: 'fs-1-2-1' }}
    fora={{ nome: NF, cor: '#2B6CFF', cartas: fora, mascote: carimboDoTime(NF), escudo: <Escudo nome={NF} size={110} />, tecnico: 'Mourinho', formacao: 'fs-2-2' }} />
}
const FORMS = ['fs-2-2', 'fs-1-2-1', 'fs-3-1', 'fs-1-3', 'fs-2-1-1', 'fs-1-1-2']
function Formacoes() {
  const [i, setI] = useState(0)
  useEffect(() => { const iv = setInterval(() => setI(x => (x + 1) % FORMS.length), 1150 * LENTO); return () => clearInterval(iv) }, [])
  return <div style={{ width: 290 }}><CampinhoFutsal elenco={casa as never} formacao={FORMS[i]} tier={tier} onTrocar={() => {}} /></div>
}
const Leva = ({ n, emoji, nome, sub, bg, d }: { n: number; emoji: string; nome: string; sub: string; bg: string; d: number }) => <div className="sobe" style={{ animationDelay: `${d}s`, display: 'flex', alignItems: 'center', gap: 10, width: 340, background: bg, border: `3px solid ${INK}`, borderRadius: 14, boxShadow: `4px 4px 0 ${INK}`, padding: '9px 12px', textAlign: 'left', color: INK }}>
  <span style={{ ...OSW, fontSize: 20, background: INK, color: GOLD, borderRadius: 8, width: 34, height: 34, display: 'grid', placeItems: 'center', flex: 'none' }}>{n}</span>
  <div><div style={{ ...OSW, fontSize: 21, lineHeight: 1 }}>{emoji} {nome}</div><div style={{ fontSize: 12.5, fontWeight: 700 }}>{sub}</div></div></div>
const COMPS = ['🏆 Liga', '🏅 Copa dos 8', '⚡ Relâmpago', '⭐ Champions', '🏆 Libertadores', '🌍 Super Mundial', '🌐 Copa do Mundo', '🇪🇺 Eurocopa', '🌎 Copa América', '🧱 Clubes']

const Cena = ({ children, bg = CREME }: { children: ReactNode; bg?: string }) => <div style={{ position: 'absolute', inset: 0, background: bg, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12, padding: '18px 14px', textAlign: 'center', boxSizing: 'border-box', color: bg === CREME ? INK : '#fff' }}>{children}</div>

function Reels() {
  const [t, setT] = useState(0)
  useEffect(() => { const t0 = performance.now(); const iv = setInterval(() => setT((performance.now() - t0) / 1000 / LENTO), 100); return () => clearInterval(iv) }, [])
  ;(window as unknown as { __t: number }).__t = t
  const cena = t < 3.6 ? 0 : t < 15.2 ? 1 : t < 22.6 ? 2 : t < 27.6 ? 3 : t < 32.6 ? 4 : 5
  return <div style={{ position: 'relative', width: 400, height: 711, overflow: 'hidden' }}><style>{CSS}</style>
    {cena === 0 && <Cena bg={AZUL}>
      <div className="pop">{pill('NOVIDADE', GOLD, INK, 17)}</div>
      <div className="pop" style={{ animationDelay: '.25s' }}><Titulo fs={74} cor="#fff">🟦 FUTSAL</Titulo></div>
      <div className="sobe" style={{ animationDelay: '.7s' }}><Titulo fs={30} cor={GOLD}>5 contra 5 no Leilão Legends</Titulo></div>
      <div className="sobe" style={{ animationDelay: '1.2s', color: '#fff', fontWeight: 800, fontSize: 16 }}>Goleiro + 4 na linha. Quadra azul. Suas lendas.</div>
    </Cena>}
    {/* o jogo roda desde o começo (escondido atrás da abertura) pra já estar quente quando aparece */}
    <div style={{ position: 'absolute', inset: 0, background: '#07080f', display: cena === 1 ? 'flex' : 'none', flexDirection: 'column', alignItems: 'center', gap: 6, padding: '10px 0 0' }}>
      <div>{pill('🟦 A QUADRA · 5 CONTRA 5', GOLD, INK, 16)}</div>
      <div style={{ width: 372 }}><Jogo de={9} vel={2.2 / LENTO} /></div>
    </div>
    {cena === 2 && <Cena>
      <div className="pop"><Titulo fs={34}>🧩 Troque a formação<br />na hora</Titulo></div>
      <div className="sobe" style={{ animationDelay: '.2s' }}><Formacoes /></div>
      <div className="sobe" style={{ animationDelay: '.5s', fontWeight: 800, fontSize: 14 }}>Fechado segura mais · pra cima ataca mais</div>
    </Cena>}
    {cena === 3 && <Cena>
      <div className="pop"><Titulo fs={34}>🔨 O mesmo leilão,<br />em 3 levas</Titulo></div>
      <Leva n={1} emoji="🧤" nome="Goleiro" sub="1 vaga" bg="#FFF3C4" d={.25} />
      <Leva n={2} emoji="🛡️" nome="Defesa" sub="2 vagas · zagueiros e laterais juntos" bg="#DDEBFF" d={.6} />
      <Leva n={3} emoji="🔥" nome="Ataque" sub="2 vagas · meias e atacantes juntos" bg="#FFE0DA" d={.95} />
      <div className="sobe" style={{ animationDelay: '1.4s', fontWeight: 800, fontSize: 14 }}>As mesmas lendas do jogo. Lance secreto, como sempre.</div>
    </Cena>}
    {cena === 4 && <Cena>
      <div className="pop"><Titulo fs={34}>🏆 Vale em toda<br />competição</Titulo></div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center', maxWidth: 370 }}>{COMPS.map((c, i) => <span key={c} className="pop" style={{ animationDelay: `${.2 + i * .13}s` }}>{pill(c, i % 2 ? '#fff' : GOLD, INK, 15)}</span>)}</div>
      <div className="sobe" style={{ animationDelay: '1.7s', fontWeight: 800, fontSize: 14 }}>Convocando ou com o time do leilão: você joga com 5.</div>
    </Cena>}
    {cena === 5 && <Cena bg={AZUL}>
      <div className="pop"><Titulo fs={56} cor="#fff">🟦 FUTSAL</Titulo></div>
      <div className="sobe" style={{ animationDelay: '.3s' }}><Titulo fs={26} cor={GOLD}>Crie a sala e escolha<br />"Futsal · 5"</Titulo></div>
      <div className="pop" style={{ animationDelay: '.8s' }}>{pill('leilaolegends.com', '#fff', INK, 22)}</div>
      <div className="sobe" style={{ animationDelay: '1.2s' }}>{pill('JOGUE DE GRAÇA', GREEN, '#fff', 17)}</div>
    </Cena>}
  </div>
}
function Story() {
  return <div style={{ position: 'relative', width: 400, height: 711, overflow: 'hidden', background: AZUL, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 7, padding: '16px 12px 0', boxSizing: 'border-box', textAlign: 'center' }}>
    <div>{pill('NOVIDADE NO LEILÃO LEGENDS', GOLD, INK, 14)}</div>
    <Titulo fs={58} cor="#fff">🟦 FUTSAL</Titulo>
    <Titulo fs={22} cor={GOLD}>5 contra 5 · goleiro + 4 na linha</Titulo>
    <div style={{ width: 250, border: `4px solid ${INK}`, borderRadius: 18, boxShadow: `5px 5px 0 ${INK}`, overflow: 'hidden', background: '#07080f', padding: '4px 0 0' }}><div style={{ width: 372, transform: 'scale(.672)', transformOrigin: '0 0', height: 372 * .672 * 1.72 }}><Jogo de={30} vel={1} /></div></div>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>{[['🔨 Mesmo leilão, 3 levas', '#fff'], ['🧩 6 formações', GOLD], ['🏆 Toda competição', '#fff']].map(([c, bg]) => <span key={c}>{pill(c, bg, INK, 13)}</span>)}</div>
    <div>{pill('leilaolegends.com', GREEN, '#fff', 17)}</div>
  </div>
}
createRoot(document.getElementById('root')!).render(q.get('story') ? <Story /> : <Reels />)
