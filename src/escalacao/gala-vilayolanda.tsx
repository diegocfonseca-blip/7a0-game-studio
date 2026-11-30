// ─── 🐷💚 ENTRADA ÚNICA DO VILA YOLANDA FC: "O PORCO TÁ SOLTO" ─────────────────────────────────────────────────────────
//
// Pedido do Diego (30/11, batismo FUNDADOR do vf291204): *"faça Tb gala personalizada. Já viu q ele é torcedor demais do palmeiras né"*.
// A mascote (arte do dono) é o Gobato: o porco verde bombado de punho erguido, camisa verde do Palmeiras Vila Yolanda, pé na bola.
// 1) arquibancada à noite com os sinalizadores VERDES acesos e a fumaça subindo; legenda "AO VIVO · DIRETO DA VILA YOLANDA"
// 2) o Gobato salta de baixo do gramado e fica socando o ar; papel picado verde e branco caindo, 🐷💚⚽ subindo da torcida
// 3) o soco final — carimbo "OINC! 🐷", flash verde, a tela treme
// 4) as listras VERDES e BRANCAS do manto varrem a tela
// 5) o escudo acende com os raios verdes girando atrás (a estrela vermelha em cima é do próprio escudo); o Gobato vai pro canto
// 6) o grito da torcida do Palmeiras — AVANTI / PALESTRA! 💚 — e a faixa "CHEGOU NA SALA · O GOBATO"
// Mesmo esquema das outras galas únicas: palco 420×760 escalado, camada fixa sem clique, fora do reducer, sem localStorage.
// Som: por enquanto a torcida do estádio (`sfx/torcida-estadio-v1.mp3`); o Diego vai mandar o canto do dono — aí troca aqui E no sound.ts.
import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { Escudo } from './escudos'
import { tr } from './lang'
import { playMp3Gala } from './sound'
import gobatoImg from './img/vilayolanda-mascote.webp' // 275×440, o Gobato de punho erguido e pé na bola

export const VILAYOLANDA_MS = 8800
const T = VILAYOLANDA_MS
const pct = (ms: number) => (ms / T * 100).toFixed(1) + '%'
const VERDE = '#025221', VERDE_V = '#1B7A3D', BRANCO = '#F2F2F1', OURO = '#FFC400', ESTRELA = '#E8302A'
const GW = 230, GH = Math.round(GW * 440 / 275), GX = 95, GY = 650 - GH // o Gobato no gramado (pé na grama)
const SOCO = 3900

const CSS = `
.gvy{position:fixed;inset:0;z-index:99990;pointer-events:none;overflow:hidden;animation:gvyVis ${T}ms ease forwards}
@keyframes gvyVis{0%{opacity:0}3%{opacity:1}95%{opacity:1}100%{opacity:0}}
.gvy-ceu{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 25%,#0f3a1f 0%,#06190d 60%,#020803 100%)}
.gvy-palco{position:absolute;left:50%;top:50%;width:420px;height:760px;overflow:hidden}
.gvy-treme{position:absolute;inset:0;animation:gvyTreme ${T}ms linear forwards}
@keyframes gvyTreme{0%,${pct(SOCO)}{transform:none}${pct(SOCO + 40)}{transform:translate(8px,6px)}${pct(SOCO + 110)}{transform:translate(-7px,-4px)}${pct(SOCO + 190)}{transform:translate(4px,3px)}${pct(SOCO + 280)}{transform:none}100%{transform:none}}
/* arquibancada: degraus escuros com a torcida em silhueta pulando */
.gvy-arq{position:absolute;left:0;right:0;top:230px;height:420px;z-index:1;background:repeating-linear-gradient(180deg,#0a2414 0 34px,#071a0e 34px 40px)}
.gvy-tor{position:absolute;bottom:0;width:26px;height:44px;border-radius:13px 13px 4px 4px;background:#031008;animation:gvyPula 700ms ease-in-out infinite alternate}
@keyframes gvyPula{0%{transform:translateY(0)}100%{transform:translateY(-9px)}}
/* sinalizadores verdes e a fumaça */
.gvy-sin{position:absolute;z-index:2;width:10px;height:10px;border-radius:50%;background:#b6ffb9;box-shadow:0 0 18px 10px rgba(60,255,110,.75),0 0 60px 26px rgba(30,200,80,.4);animation:gvySin 260ms steps(2) infinite}
@keyframes gvySin{0%{opacity:1}100%{opacity:.7}}
.gvy-fum{position:absolute;z-index:2;width:150px;height:150px;border-radius:50%;background:radial-gradient(circle,rgba(70,200,110,.45),rgba(30,120,60,0) 70%);animation:gvyFum 3200ms ease-out infinite}
@keyframes gvyFum{0%{opacity:0;transform:translateY(0) scale(.4)}20%{opacity:1}100%{opacity:0;transform:translateY(-260px) scale(1.6)}}
.gvy-grama{position:absolute;left:0;right:0;top:650px;bottom:0;z-index:3;background:repeating-linear-gradient(90deg,#1f7a39 0 46px,#196b31 46px 92px);border-top:5px solid #0C0C0C}
.gvy-legenda{position:absolute;left:0;right:0;top:120px;z-index:8;text-align:center;font:700 16px Oswald,sans-serif;letter-spacing:.3em;color:${OURO};text-shadow:2px 2px 0 #000;opacity:0;animation:gvyLeg ${T}ms ease forwards}
@keyframes gvyLeg{0%,${pct(400)}{opacity:0;transform:translateY(10px)}${pct(900)}{opacity:1;transform:none}${pct(2000)}{opacity:1}${pct(2300)}{opacity:0}100%{opacity:0}}
.gvy-legenda b{display:block;font:700 44px/1 Oswald,sans-serif;letter-spacing:.04em;color:#fff;margin-top:6px}
.gvy-legenda i{display:inline-block;font-style:normal;background:#E8503A;color:#fff;border-radius:6px;padding:1px 8px;margin-right:6px;letter-spacing:.12em;animation:gvyPisca 900ms steps(2) infinite}
@keyframes gvyPisca{0%{opacity:1}100%{opacity:.35}}
/* o GOBATO: salta de baixo da grama e fica socando o ar */
.gvy-gob{position:absolute;left:${GX}px;top:${GY}px;width:${GW}px;height:${GH}px;z-index:10;opacity:0;transform-origin:50% 100%;
  filter:drop-shadow(5px 7px 0 rgba(0,0,0,.55)) drop-shadow(0 0 18px rgba(60,255,110,.35));animation:gvyGob ${T}ms cubic-bezier(.25,1.25,.45,1) forwards}
@keyframes gvyGob{0%,${pct(1000)}{opacity:0;transform:translateY(420px) scale(.8)}${pct(1350)}{opacity:1;transform:translateY(-40px) scale(1.04)}${pct(1600)}{transform:none}${pct(4800)}{opacity:1;transform:none}${pct(5300)}{opacity:1;transform:translate(150px,80px) scale(.5)}100%{opacity:1;transform:translate(150px,80px) scale(.5)}}
.gvy-gob img{width:100%;height:100%;display:block;transform-origin:50% 100%;animation:gvySoco 520ms cubic-bezier(.3,1.6,.5,1) infinite alternate}
@keyframes gvySoco{0%{transform:translateY(0) rotate(-1deg)}100%{transform:translateY(-10px) rotate(1.5deg)}}
/* papel picado verde e branco caindo */
.gvy-pic{position:absolute;top:-20px;z-index:12;width:9px;height:14px;border:1px solid rgba(0,0,0,.35);animation:gvyCai 2400ms linear infinite}
@keyframes gvyCai{0%{transform:translateY(0) rotate(0)}100%{transform:translateY(800px) rotate(540deg)}}
.gvy-chuva{position:absolute;inset:0;z-index:12;opacity:0;animation:gvyChuva ${T}ms linear forwards}
@keyframes gvyChuva{0%,${pct(1500)}{opacity:0}${pct(1800)}{opacity:1}${pct(8200)}{opacity:1}100%{opacity:0}}
/* 🐷💚⚽ subindo da torcida */
.gvy-bal{position:absolute;z-index:11;line-height:1;opacity:0;display:flex;align-items:center;justify-content:center;border-radius:50%;background:#fff;border:3px solid #0C0C0C;box-shadow:3px 3px 0 #000,0 0 14px rgba(60,255,110,.6);animation:gvyBal 1700ms ease-out infinite}
@keyframes gvyBal{0%{opacity:0;transform:translate(0,0) rotate(0) scale(.5)}12%{opacity:1}70%{opacity:1}100%{opacity:0;transform:translate(var(--dx),-240px) rotate(var(--rot)) scale(1.2)}}
.gvy-bals{position:absolute;inset:0;z-index:11;opacity:0;animation:gvyBals ${T}ms linear forwards}
@keyframes gvyBals{0%,${pct(1900)}{opacity:0}${pct(2100)}{opacity:1}${pct(4700)}{opacity:1}${pct(5000)}{opacity:0}100%{opacity:0}}
.gvy-flash{position:absolute;inset:0;z-index:20;background:#d9ffe2;opacity:0;animation:gvyFlash ${T}ms linear forwards}
@keyframes gvyFlash{0%,${pct(SOCO)}{opacity:0}${pct(SOCO + 40)}{opacity:.6}${pct(SOCO + 260)}{opacity:0}100%{opacity:0}}
.gvy-carimbo{position:absolute;left:50%;top:150px;z-index:15;font:700 64px/1 Oswald,sans-serif;color:#fff;background:${VERDE};border:5px solid #0C0C0C;border-radius:16px;padding:6px 20px;
  box-shadow:5px 5px 0 #000;white-space:nowrap;opacity:0;animation:gvyCar ${T}ms cubic-bezier(.2,1.5,.4,1) forwards}
@keyframes gvyCar{0%,${pct(SOCO + 60)}{opacity:0;transform:translateX(-50%) scale(2.4) rotate(-8deg)}${pct(SOCO + 260)}{opacity:1;transform:translateX(-50%) scale(1) rotate(-6deg)}${pct(4700)}{opacity:1;transform:translateX(-50%) scale(1) rotate(-6deg)}${pct(4900)}{opacity:0}100%{opacity:0}}
/* a cortina de listras verde e branca */
.gvy-cort{position:absolute;inset:0;z-index:13;display:flex;pointer-events:none}
.gvy-cort i{flex:1;height:100%;transform:translateY(-102%);animation:gvyFaixa ${T}ms cubic-bezier(.6,0,.3,1) forwards}
@keyframes gvyFaixa{0%,${pct(4700)}{transform:translateY(-102%)}${pct(5200)}{transform:translateY(0)}${pct(5400)}{transform:translateY(0)}${pct(5900)}{transform:translateY(102%)}100%{transform:translateY(102%)}}
/* o escudo */
.gvy-esc{position:absolute;left:50%;top:150px;width:240px;height:300px;margin-left:-120px;z-index:9;display:flex;align-items:center;justify-content:center;opacity:0;
  filter:drop-shadow(0 0 24px rgba(60,255,110,.5)) drop-shadow(5px 6px 0 rgba(0,0,0,.55));animation:gvyEsc ${T}ms cubic-bezier(.2,1.3,.4,1) forwards}
@keyframes gvyEsc{0%,${pct(5450)}{opacity:0;transform:scale(.2) translateY(-60px)}${pct(5850)}{opacity:1;transform:scale(1.12)}${pct(6100)}{transform:scale(1)}100%{opacity:1;transform:scale(1)}}
.gvy-raios{position:absolute;left:50%;top:300px;width:480px;height:480px;margin:-240px 0 0 -240px;z-index:8;border-radius:50%;
  background:repeating-conic-gradient(rgba(27,122,61,.8) 0 8deg,rgba(255,255,255,.16) 8deg 22deg);-webkit-mask:radial-gradient(circle,#000 28%,transparent 68%);mask:radial-gradient(circle,#000 28%,transparent 68%);opacity:0;animation:gvyRaios ${T}ms linear forwards}
@keyframes gvyRaios{0%,${pct(5450)}{opacity:0;transform:rotate(0) scale(.5)}${pct(5850)}{opacity:1;transform:rotate(30deg) scale(1)}100%{opacity:1;transform:rotate(150deg) scale(1)}}
/* a frase e a faixa */
.gvy-frase{position:absolute;left:0;right:0;top:28px;z-index:14;text-align:center;font:700 28px/1.05 Oswald,sans-serif;color:#fff;text-shadow:3px 3px 0 #000;letter-spacing:.02em}
.gvy-frase span{display:block;opacity:0;animation:gvyPalavra ${T}ms cubic-bezier(.2,1.5,.4,1) forwards}
@keyframes gvyPalavra{0%{opacity:0;transform:translateY(-40px)}6%{opacity:1;transform:translateY(4px)}9%{transform:none}96%{opacity:1}100%{opacity:1}}
.gvy-faixa{position:absolute;left:24px;right:24px;top:640px;z-index:14;background:${VERDE};border:4px solid #0C0C0C;border-radius:16px;box-shadow:4px 4px 0 #000;padding:8px 8px 9px;text-align:center;opacity:0;animation:gvyFaixaS ${T}ms cubic-bezier(.2,1.3,.4,1) forwards}
@keyframes gvyFaixaS{0%,${pct(6600)}{opacity:0;transform:scale(.4)}${pct(6950)}{opacity:1;transform:scale(1.06)}${pct(7150)}{transform:scale(1)}${pct(8400)}{opacity:1}100%{opacity:0}}
.gvy-faixa small{display:block;font:700 13px Oswald,sans-serif;letter-spacing:.22em;color:${BRANCO}}
.gvy-faixa b{display:block;font:700 27px/1.05 Oswald,sans-serif;color:#fff;text-shadow:2px 2px 0 #000;margin-top:2px}
.gvy-faixa em{display:inline-block;font-style:normal;font:700 13px Oswald,sans-serif;color:${VERDE};background:${BRANCO};border:2px solid #0C0C0C;border-radius:7px;padding:2px 9px;margin-top:5px;letter-spacing:.14em}
@media (prefers-reduced-motion:reduce){.gvy-tor,.gvy-sin,.gvy-fum,.gvy-legenda,.gvy-chuva,.gvy-bals,.gvy-flash,.gvy-carimbo,.gvy-cort,.gvy-raios{display:none}.gvy-treme,.gvy-gob img{animation:none}.gvy-esc,.gvy-gob,.gvy-faixa,.gvy-frase span{animation:none;opacity:1}}
`

function useEscala() {
  const calc = () => Math.min(window.innerWidth / 420, window.innerHeight / 760)
  const [s, setS] = useState(calc)
  useEffect(() => { const f = () => setS(calc()); window.addEventListener('resize', f); return () => window.removeEventListener('resize', f) }, [])
  return s
}

// [emoji, atraso ms, x de onde sai, deriva, tamanho, giro]
const BALOES: [string, number, number, number, number, number][] = [
  ['🐷', 0, 40, 40, 42, 25], ['💚', 300, 360, -30, 40, -20], ['⚽', 600, 70, 60, 38, 35], ['🐷', 900, 330, -50, 44, -15],
  ['💚', 1200, 30, 30, 36, 30], ['🐷', 1500, 380, -40, 40, -25], ['💚', 150, 210, -60, 34, -20], ['⚽', 1050, 200, 70, 36, 20],
]
const SINAIS: [number, number][] = [[34, 300], [386, 290], [120, 360], [300, 350]]

export function GalaVilaYolanda({ clube, chave, mostra, grito }: { clube: string; chave: string; mostra: string; grito: string }) {
  const s = useEscala()
  void grito
  useEffect(() => playMp3Gala(`${import.meta.env.BASE_URL}sfx/torcida-estadio-v1.mp3`, T), [chave]) // 📣 torcida (a sala inteira ouve; respeita o mudo) — troca pelo canto do dono quando chegar
  const frase = ['AVANTI', 'PALESTRA! 💚']
  return createPortal(
    <div key={chave} className="gvy" aria-hidden>
      <style>{CSS}</style>
      <div className="gvy-ceu" />
      <div className="gvy-palco" style={{ transform: `translate(-50%,-50%) scale(${s})` }}>
       <div className="gvy-treme">
        <div className="gvy-arq">{Array.from({ length: 15 }, (_, i) => <i key={i} className="gvy-tor" style={{ left: 4 + i * 28, bottom: (i % 3) * 18, animationDelay: `${(i * 137) % 700}ms` }} />)}</div>
        {SINAIS.map(([x, y], i) => <i key={'s' + i} className="gvy-sin" style={{ left: x, top: y }} />)}
        {SINAIS.map(([x, y], i) => <i key={'f' + i} className="gvy-fum" style={{ left: x - 70, top: y - 80, animationDelay: `${i * -800}ms` }} />)}
        <div className="gvy-grama" />
        <div className="gvy-legenda"><i>● {tr('AO VIVO', 'LIVE')}</i>{tr('DIRETO DA', 'STRAIGHT FROM')}<b>VILA YOLANDA 🐷</b></div>
        <div className="gvy-gob"><img src={gobatoImg} alt="" /></div>
        <div className="gvy-bals">
          {BALOES.map(([n, d, x, drift, tam, rot], i) => <span key={i} className="gvy-bal" style={{ left: x - (tam + 16) / 2, top: 560, width: tam + 16, height: tam + 16, fontSize: tam * .78, animationDelay: `${d}ms`, ['--dx' as string]: `${drift}px`, ['--rot' as string]: `${rot}deg` }}>{n}</span>)}
        </div>
        <div className="gvy-chuva">
          {Array.from({ length: 22 }, (_, i) => <i key={i} className="gvy-pic" style={{ left: (i * 53) % 410, background: i % 2 ? BRANCO : VERDE_V, animationDelay: `${(i * 311) % 2400 - 2400}ms`, animationDuration: `${2000 + (i * 97) % 900}ms` }} />)}
        </div>
        <div className="gvy-carimbo">OINC! 🐷</div>
        <div className="gvy-raios" />
        <div className="gvy-esc"><Escudo nome={clube} size={280} /></div>
        <div className="gvy-cort">
          {Array.from({ length: 8 }, (_, i) => <i key={i} style={{ background: i % 2 ? BRANCO : VERDE, animationDelay: `${i * 35}ms` }} />)}
        </div>
        <div className="gvy-frase">
          {frase.map((p, i) => <span key={i} style={{ animationDelay: `${6200 + i * 320}ms` }}>{i === 1 ? <em style={{ fontStyle: 'normal', color: OURO, fontSize: 46 }}>{p}</em> : p}</span>)}
        </div>
        <div className="gvy-faixa" style={{ borderColor: '#0C0C0C' }}>
          <small>{tr('🐷 CHEGOU NA SALA', '🐷 JUST ARRIVED')}</small>
          <b>{mostra}</b>
          <em>{tr('O GOBATO', 'THE GOBATO')} <span style={{ color: ESTRELA }}>★</span></em>
        </div>
        <div className="gvy-flash" />
       </div>
      </div>
    </div>,
    document.body,
  )
}
