// ─── 👑🍷 ENTRADA ÚNICA DO FEMININOS FC: "A CEIA DO REI" ──────────────────────────────────────────────────────────────
//
// Pedido do Diego (02/12, batismo FUNDADOR do matheusferrettia, feito à mão): *"faça tudo q tem direito… e crie entrada de gala Tb"*.
// A arte do dono: escudo preto e dourado com coroa, a mesa da ceia com o craque de cabelo platinado no meio (auréola), e o mascote
// "O Pensador" (nome dado por mim — CONFIRMAR): mão no queixo, manto vermelho, sentado no barril com o pé na bola.
// 1) salão escuro à luz de velas, a mesa posta; legenda "🍷 A MESA ESTÁ POSTA · FEMININOS FC"
// 2) o Pensador desce com a auréola dourada atrás e fica pensando — balões "🤔 hmm…" sobem (plim)
// 3) a ideia: a coroa 👑 cai do alto, carimbo "PENSOU… GANHOU! 👑", flash dourado, a tela treme
// 4) as listras PRETAS e DOURADAS do manto varrem a tela
// 5) o escudo acende com os raios dourados girando atrás; o Pensador vai pro canto
// 6) "O REI / CHEGOU! 👑" e a faixa "CHEGOU NA SALA · O PENSADOR"
// Mesmo esquema das outras galas únicas: palco 420×760 escalado, camada fixa sem clique, fora do reducer, sem localStorage.
// Som: ainda SEM canto próprio (precisa do áudio do Diego) — plim nos balões e o carrilhão na coroa, respeitando o mudo.
import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { Escudo } from './escudos'
import { tr } from './lang'
import { playChime, playEstrela } from './sound'
import pensadorImg from './img/femininos-mascote.webp' // 275×440, o Pensador no barril com o pé na bola

export const FEMININOS_MS = 8800
const T = FEMININOS_MS
const pct = (ms: number) => (ms / T * 100).toFixed(1) + '%'
const PRETO = '#140F0B', OURO = '#F8B703', OURO_C = '#FFE27A', VERMELHO = '#C2452F'
const GW = 230, GH = Math.round(GW * 440 / 275), GX = 95, GY = 650 - GH
const COROA = 3900

const CSS = `
.gfm{position:fixed;inset:0;z-index:99990;pointer-events:none;overflow:hidden;animation:gfmVis ${T}ms ease forwards}
@keyframes gfmVis{0%{opacity:0}3%{opacity:1}95%{opacity:1}100%{opacity:0}}
.gfm-ceu{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 25%,#3a2a08 0%,#140d03 60%,#050302 100%)}
.gfm-palco{position:absolute;left:50%;top:50%;width:420px;height:760px;overflow:hidden}
.gfm-treme{position:absolute;inset:0;animation:gfmTreme ${T}ms linear forwards}
@keyframes gfmTreme{0%,${pct(COROA)}{transform:none}${pct(COROA + 40)}{transform:translate(8px,6px)}${pct(COROA + 110)}{transform:translate(-7px,-4px)}${pct(COROA + 190)}{transform:translate(4px,3px)}${pct(COROA + 280)}{transform:none}100%{transform:none}}
/* arquibancada: degraus escuros com a torcida em silhueta pulando */
.gfm-arq{position:absolute;left:0;right:0;top:230px;height:420px;z-index:1;background:repeating-linear-gradient(180deg,#1d1408 0 34px,#120c05 34px 40px)}
.gfm-tor{position:absolute;bottom:0;width:26px;height:44px;border-radius:13px 13px 4px 4px;background:#070402;animation:gfmPula 700ms ease-in-out infinite alternate}
@keyframes gfmPula{0%{transform:translateY(0)}100%{transform:translateY(-9px)}}
/* sinalizadores verdes e a fumaça */
.gfm-sin{position:absolute;z-index:2;width:10px;height:10px;border-radius:50%;background:#fff3c4;box-shadow:0 0 18px 10px rgba(255,196,0,.75),0 0 60px 26px rgba(255,150,0,.35);animation:gfmSin 260ms steps(2) infinite}
@keyframes gfmSin{0%{opacity:1}100%{opacity:.7}}
.gfm-fum{position:absolute;z-index:2;width:150px;height:150px;border-radius:50%;background:radial-gradient(circle,rgba(255,200,90,.35),rgba(120,80,20,0) 70%);animation:gfmFum 3200ms ease-out infinite}
@keyframes gfmFum{0%{opacity:0;transform:translateY(0) scale(.4)}20%{opacity:1}100%{opacity:0;transform:translateY(-260px) scale(1.6)}}
.gfm-grama{position:absolute;left:0;right:0;top:650px;bottom:0;z-index:3;background:repeating-linear-gradient(90deg,#3b2612 0 46px,#33200f 46px 92px);border-top:5px solid #0C0C0C}
.gfm-legenda{position:absolute;left:0;right:0;top:120px;z-index:8;text-align:center;font:700 16px Oswald,sans-serif;letter-spacing:.3em;color:${OURO};text-shadow:2px 2px 0 #000;opacity:0;animation:gfmLeg ${T}ms ease forwards}
@keyframes gfmLeg{0%,${pct(400)}{opacity:0;transform:translateY(10px)}${pct(900)}{opacity:1;transform:none}${pct(2000)}{opacity:1}${pct(2300)}{opacity:0}100%{opacity:0}}
.gfm-legenda b{display:block;font:700 46px/1 Oswald,sans-serif;letter-spacing:.04em;color:#fff;margin-top:6px}
.gfm-legenda i{display:inline-block;font-style:normal;background:#E8503A;color:#fff;border-radius:6px;padding:1px 8px;margin-right:6px;letter-spacing:.12em;animation:gfmPisca 900ms steps(2) infinite}
@keyframes gfmPisca{0%{opacity:1}100%{opacity:.35}}
/* o GOBATO: salta de baixo da grama e fica socando o ar */
.gfm-gob{position:absolute;left:${GX}px;top:${GY}px;width:${GW}px;height:${GH}px;z-index:10;opacity:0;transform-origin:50% 100%;
  filter:drop-shadow(5px 7px 0 rgba(0,0,0,.55)) drop-shadow(0 0 18px rgba(255,196,0,.45));animation:gfmGob ${T}ms cubic-bezier(.25,1.25,.45,1) forwards}
@keyframes gfmGob{0%,${pct(1000)}{opacity:0;transform:translateY(420px) scale(.8)}${pct(1350)}{opacity:1;transform:translateY(-40px) scale(1.04)}${pct(1600)}{transform:none}${pct(4800)}{opacity:1;transform:none}${pct(5300)}{opacity:1;transform:translate(150px,80px) scale(.5)}100%{opacity:1;transform:translate(150px,80px) scale(.5)}}
.gfm-gob img{width:100%;height:100%;display:block;transform-origin:50% 100%;animation:gfmSoco 520ms cubic-bezier(.3,1.6,.5,1) infinite alternate}
@keyframes gfmSoco{0%{transform:translateY(0) rotate(-1deg)}100%{transform:translateY(-10px) rotate(1.5deg)}}
/* auréola dourada atrás da cabeça (igual à do escudo) */
.gfm-halo{position:absolute;left:${GX + GW / 2 - 70}px;top:${GY - 30}px;width:140px;height:140px;z-index:9;border-radius:50%;background:radial-gradient(circle,rgba(255,226,122,.95),rgba(248,183,3,.5) 45%,rgba(248,183,3,0) 70%);opacity:0;animation:gfmHalo ${T}ms ease forwards}
@keyframes gfmHalo{0%,${pct(1300)}{opacity:0;transform:scale(.4)}${pct(1800)}{opacity:1;transform:scale(1)}${pct(4800)}{opacity:1}${pct(5200)}{opacity:0}100%{opacity:0}}
.gfm-coroa{position:absolute;left:50%;top:40px;z-index:16;font-size:90px;line-height:1;opacity:0;filter:drop-shadow(4px 5px 0 rgba(0,0,0,.6));animation:gfmCoroa ${T}ms cubic-bezier(.5,0,.6,1.4) forwards}
@keyframes gfmCoroa{0%,${pct(COROA - 700)}{opacity:0;transform:translate(-50%,-260px) rotate(-25deg)}${pct(COROA - 500)}{opacity:1}${pct(COROA)}{opacity:1;transform:translate(-50%,0) rotate(0)}${pct(4700)}{opacity:1;transform:translate(-50%,0)}${pct(4900)}{opacity:0}100%{opacity:0}}
.gfm-vela{position:absolute;z-index:4;width:8px;height:34px;background:#f4ecd6;border:2px solid #0C0C0C;border-radius:3px}
.gfm-vela:before{content:'';position:absolute;left:50%;top:-16px;width:10px;height:14px;margin-left:-5px;border-radius:50% 50% 40% 40%;background:${OURO_C};box-shadow:0 0 14px 6px rgba(255,196,0,.7);animation:gfmChama 300ms ease-in-out infinite alternate}
@keyframes gfmChama{0%{transform:scale(1) rotate(-4deg)}100%{transform:scale(.85,1.1) rotate(4deg)}}
.gfm-mesa{position:absolute;left:10px;right:10px;top:600px;height:50px;z-index:5;background:linear-gradient(#5a3a18,#3b2612);border:4px solid #0C0C0C;border-radius:10px;box-shadow:0 6px 0 #000}
.gfm-mesa i{position:absolute;top:-22px;font-style:normal;font-size:24px}
/* papel picado verde e branco caindo */
.gfm-pic{position:absolute;top:-20px;z-index:12;width:9px;height:14px;border:1px solid rgba(0,0,0,.35);animation:gfmCai 2400ms linear infinite}
@keyframes gfmCai{0%{transform:translateY(0) rotate(0)}100%{transform:translateY(800px) rotate(540deg)}}
.gfm-chuva{position:absolute;inset:0;z-index:12;opacity:0;animation:gfmChuva ${T}ms linear forwards}
@keyframes gfmChuva{0%,${pct(1500)}{opacity:0}${pct(1800)}{opacity:1}${pct(8200)}{opacity:1}100%{opacity:0}}
/* 🐷💚⚽ subindo da torcida */
.gfm-bal{position:absolute;z-index:11;line-height:1;opacity:0;display:flex;align-items:center;justify-content:center;border-radius:50%;background:#fff;border:3px solid #0C0C0C;box-shadow:3px 3px 0 #000,0 0 14px rgba(255,196,0,.6);animation:gfmBal 1700ms ease-out infinite}
@keyframes gfmBal{0%{opacity:0;transform:translate(0,0) rotate(0) scale(.5)}12%{opacity:1}70%{opacity:1}100%{opacity:0;transform:translate(var(--dx),-240px) rotate(var(--rot)) scale(1.2)}}
.gfm-bals{position:absolute;inset:0;z-index:11;opacity:0;animation:gfmBals ${T}ms linear forwards}
@keyframes gfmBals{0%,${pct(1900)}{opacity:0}${pct(2100)}{opacity:1}${pct(4700)}{opacity:1}${pct(5000)}{opacity:0}100%{opacity:0}}
.gfm-flash{position:absolute;inset:0;z-index:20;background:#fff4cc;opacity:0;animation:gfmFlash ${T}ms linear forwards}
@keyframes gfmFlash{0%,${pct(COROA)}{opacity:0}${pct(COROA + 40)}{opacity:.6}${pct(COROA + 260)}{opacity:0}100%{opacity:0}}
.gfm-carimbo{position:absolute;left:50%;top:150px;z-index:15;font:700 42px/1 Oswald,sans-serif;color:#fff;background:${PRETO};border:5px solid #0C0C0C;border-radius:16px;padding:6px 20px;
  box-shadow:5px 5px 0 #000;white-space:nowrap;opacity:0;animation:gfmCar ${T}ms cubic-bezier(.2,1.5,.4,1) forwards}
@keyframes gfmCar{0%,${pct(COROA + 60)}{opacity:0;transform:translateX(-50%) scale(2.4) rotate(-8deg)}${pct(COROA + 260)}{opacity:1;transform:translateX(-50%) scale(1) rotate(-6deg)}${pct(4700)}{opacity:1;transform:translateX(-50%) scale(1) rotate(-6deg)}${pct(4900)}{opacity:0}100%{opacity:0}}
/* a cortina de listras verde e branca */
.gfm-cort{position:absolute;inset:0;z-index:13;display:flex;pointer-events:none}
.gfm-cort i{flex:1;height:100%;transform:translateY(-102%);animation:gfmFaixa ${T}ms cubic-bezier(.6,0,.3,1) forwards}
@keyframes gfmFaixa{0%,${pct(4700)}{transform:translateY(-102%)}${pct(5200)}{transform:translateY(0)}${pct(5400)}{transform:translateY(0)}${pct(5900)}{transform:translateY(102%)}100%{transform:translateY(102%)}}
/* o escudo */
.gfm-esc{position:absolute;left:50%;top:150px;width:240px;height:300px;margin-left:-120px;z-index:9;display:flex;align-items:center;justify-content:center;opacity:0;
  filter:drop-shadow(0 0 24px rgba(255,196,0,.55)) drop-shadow(5px 6px 0 rgba(0,0,0,.55));animation:gfmEsc ${T}ms cubic-bezier(.2,1.3,.4,1) forwards}
@keyframes gfmEsc{0%,${pct(5450)}{opacity:0;transform:scale(.2) translateY(-60px)}${pct(5850)}{opacity:1;transform:scale(1.12)}${pct(6100)}{transform:scale(1)}100%{opacity:1;transform:scale(1)}}
.gfm-raios{position:absolute;left:50%;top:300px;width:480px;height:480px;margin:-240px 0 0 -240px;z-index:8;border-radius:50%;
  background:repeating-conic-gradient(rgba(248,183,3,.75) 0 8deg,rgba(255,255,255,.16) 8deg 22deg);-webkit-mask:radial-gradient(circle,#000 28%,transparent 68%);mask:radial-gradient(circle,#000 28%,transparent 68%);opacity:0;animation:gfmRaios ${T}ms linear forwards}
@keyframes gfmRaios{0%,${pct(5450)}{opacity:0;transform:rotate(0) scale(.5)}${pct(5850)}{opacity:1;transform:rotate(30deg) scale(1)}100%{opacity:1;transform:rotate(150deg) scale(1)}}
/* a frase e a faixa */
.gfm-frase{position:absolute;left:0;right:0;top:28px;z-index:14;text-align:center;font:700 28px/1.05 Oswald,sans-serif;color:#fff;text-shadow:3px 3px 0 #000;letter-spacing:.02em}
.gfm-frase span{display:block;opacity:0;animation:gfmPalavra ${T}ms cubic-bezier(.2,1.5,.4,1) forwards}
@keyframes gfmPalavra{0%{opacity:0;transform:translateY(-40px)}6%{opacity:1;transform:translateY(4px)}9%{transform:none}96%{opacity:1}100%{opacity:1}}
.gfm-faixa{position:absolute;left:24px;right:24px;top:640px;z-index:14;background:${PRETO};border:4px solid #0C0C0C;border-radius:16px;box-shadow:4px 4px 0 #000;padding:8px 8px 9px;text-align:center;opacity:0;animation:gfmFaixaS ${T}ms cubic-bezier(.2,1.3,.4,1) forwards}
@keyframes gfmFaixaS{0%,${pct(6600)}{opacity:0;transform:scale(.4)}${pct(6950)}{opacity:1;transform:scale(1.06)}${pct(7150)}{transform:scale(1)}${pct(8400)}{opacity:1}100%{opacity:0}}
.gfm-faixa small{display:block;font:700 13px Oswald,sans-serif;letter-spacing:.22em;color:${OURO}}
.gfm-faixa b{display:block;font:700 27px/1.05 Oswald,sans-serif;color:#fff;text-shadow:2px 2px 0 #000;margin-top:2px}
.gfm-faixa em{display:inline-block;font-style:normal;font:700 13px Oswald,sans-serif;color:${PRETO};background:${OURO};border:2px solid #0C0C0C;border-radius:7px;padding:2px 9px;margin-top:5px;letter-spacing:.14em}
@media (prefers-reduced-motion:reduce){.gfm-tor,.gfm-sin,.gfm-fum,.gfm-legenda,.gfm-chuva,.gfm-bals,.gfm-flash,.gfm-carimbo,.gfm-cort,.gfm-raios{display:none}.gfm-treme,.gfm-gob img{animation:none}.gfm-esc,.gfm-gob,.gfm-faixa,.gfm-frase span{animation:none;opacity:1}}
`

function useEscala() {
  const calc = () => Math.min(window.innerWidth / 420, window.innerHeight / 760)
  const [s, setS] = useState(calc)
  useEffect(() => { const f = () => setS(calc()); window.addEventListener('resize', f); return () => window.removeEventListener('resize', f) }, [])
  return s
}

// [emoji, atraso ms, x de onde sai, deriva, tamanho, giro]
const BALOES: [string, number, number, number, number, number][] = [
  ['🤔', 0, 60, 30, 42, 15], ['💭', 350, 340, -30, 40, -20], ['🍷', 700, 90, 50, 36, 25], ['🤔', 1000, 320, -40, 44, -15],
  ['👑', 1300, 50, 30, 36, 20], ['💭', 1550, 370, -40, 38, -25], ['🍞', 200, 210, -50, 32, -20], ['🤔', 1150, 200, 60, 36, 20],
]
const VELAS = [36, 110, 300, 376]
const PLINS = [2000, 2500, 3000]

export function GalaFemininos({ clube, chave, mostra, grito }: { clube: string; chave: string; mostra: string; grito: string }) {
  const s = useEscala()
  void grito
  useEffect(() => {
    const ts = [...PLINS.map(ms => setTimeout(playEstrela, ms)), setTimeout(playChime, COROA)]
    return () => ts.forEach(clearTimeout)
  }, [chave])
  const frase = ['O REI', tr('CHEGOU! 👑', 'IS HERE! 👑')]
  return createPortal(
    <div key={chave} className="gfm" aria-hidden>
      <style>{CSS}</style>
      <div className="gfm-ceu" />
      <div className="gfm-palco" style={{ transform: `translate(-50%,-50%) scale(${s})` }}>
       <div className="gfm-treme">
        <div className="gfm-arq">{Array.from({ length: 15 }, (_, i) => <i key={i} className="gfm-tor" style={{ left: 4 + i * 28, bottom: (i % 3) * 18, animationDelay: `${(i * 137) % 700}ms` }} />)}</div>
        {VELAS.map((x, i) => <i key={'v' + i} className="gfm-vela" style={{ left: x, top: 566 }} />)}
        <div className="gfm-grama" />
        <div className="gfm-mesa">{['🍷', '🍞', '🍇', '🍞', '🍷'].map((e, i) => <i key={i} style={{ left: 30 + i * 80 }}>{e}</i>)}</div>
        <div className="gfm-legenda"><i>🍷 {tr('A MESA ESTÁ POSTA', 'THE TABLE IS SET')}</i><b>FEMININOS FC 👑</b></div>
        <div className="gfm-halo" />
        <div className="gfm-gob"><img src={pensadorImg} alt="" /></div>
        <div className="gfm-bals">
          {BALOES.map(([n, d, x, drift, tam, rot], i) => <span key={i} className="gfm-bal" style={{ left: x - (tam + 16) / 2, top: 520, width: tam + 16, height: tam + 16, fontSize: tam * .78, animationDelay: `${d}ms`, ['--dx' as string]: `${drift}px`, ['--rot' as string]: `${rot}deg` }}>{n}</span>)}
        </div>
        <div className="gfm-chuva">
          {Array.from({ length: 22 }, (_, i) => <i key={i} className="gfm-pic" style={{ left: (i * 53) % 410, background: i % 3 === 0 ? VERMELHO : i % 2 ? OURO : PRETO, animationDelay: `${(i * 311) % 2400 - 2400}ms`, animationDuration: `${2000 + (i * 97) % 900}ms` }} />)}
        </div>
        <div className="gfm-coroa">👑</div>
        <div className="gfm-carimbo">{tr('PENSOU… GANHOU!', 'THOUGHT… WON!')}</div>
        <div className="gfm-raios" />
        <div className="gfm-esc"><Escudo nome={clube} size={280} /></div>
        <div className="gfm-cort">
          {Array.from({ length: 8 }, (_, i) => <i key={i} style={{ background: i % 2 ? OURO : PRETO, animationDelay: `${i * 35}ms` }} />)}
        </div>
        <div className="gfm-frase">
          {frase.map((p, i) => <span key={i} style={{ animationDelay: `${6200 + i * 320}ms` }}>{i === 1 ? <em style={{ fontStyle: 'normal', color: OURO, fontSize: 46 }}>{p}</em> : p}</span>)}
        </div>
        <div className="gfm-faixa" style={{ borderColor: '#0C0C0C' }}>
          <small>{tr('👑 CHEGOU NA SALA', '👑 JUST ARRIVED')}</small>
          <b>{mostra}</b>
          <em>{tr('O PENSADOR', 'THE THINKER')} <span style={{ color: VERMELHO }}>🤔</span></em>
        </div>
        <div className="gfm-flash" />
       </div>
      </div>
    </div>,
    document.body,
  )
}
