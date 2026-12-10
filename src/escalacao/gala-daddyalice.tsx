// ─── 🎩🐇 ENTRADA ÚNICA DO DADDY & ALICE IN BORDERLAND: "O JOGO DAS CARTAS" ─────────────────────────────────────────────
//
// Pedido do Diego (10/12, Fundador nº33 do mickael.mearepresentacoes, ex-Dérick FC): *"faça vídeo com base no filme… faça a gala
// personalizada deles também"*. A arte do dono: o pai de cartola roxa (Chapeleiro) com a filha Alice de laço azul, o Gato de Cheshire,
// cartas e relógio. O tema é o do filme "Alice in Borderland" (o jogo das cartas numa cidade vazia) — sem logo nem personagem do filme:
// 1) a cidade vazia à noite, o cronômetro vermelho correndo e "♠ GAME START" piscando; lasers vermelhos varrem o céu
// 2) as cartas caem girando (♠ ♥ ♦ ♣, plim em cada uma); a grande vira no meio: K ♠ — carimbo "GAME CLEAR!", flash, a tela treme
// 3) a Alice salta de baixo apontando e piscando; naipes sobem como balões
// 4) os LOSANGOS roxo e preto do manto varrem a tela
// 5) o escudo acende com os raios roxo e dourado girando atrás; a Alice vai pro canto
// 6) "BEM-VINDOS À / BORDERLAND! ♠" e a faixa "CHEGOU NA SALA · <time>" com "ALICE ♠"
// Mesmo esquema das outras galas únicas: palco 420×760 escalado, camada fixa sem clique, fora do reducer, sem localStorage.
// Som: SEM canto próprio por enquanto — plim nas cartas e o carrilhão no GAME CLEAR, respeitando o mudo.
import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { Escudo } from './escudos'
import { tr } from './lang'
import { playChime, playEstrela } from './sound'
import aliceImg from './img/daddyalice-mascote.webp' // 234×440, a Alice com o pé na bola

export const DADDYALICE_MS = 9600
const T = DADDYALICE_MS
const pct = (ms: number) => (ms / T * 100).toFixed(1) + '%'
const ROXO = '#750B73', PRETO = '#1C0A19', OURO = '#F9AF15', VERM = '#E8263A', LILAS = '#CF49C5'
const AW = 210, AH = Math.round(AW * 440 / 234), AX = 105, AY = 650 - AH
const CLEAR = 3700 // a carta grande vira: GAME CLEAR

const CSS = `
.gda{position:fixed;inset:0;z-index:99990;pointer-events:none;overflow:hidden;animation:gdaVis ${T}ms ease forwards}
@keyframes gdaVis{0%{opacity:0}3%{opacity:1}95%{opacity:1}100%{opacity:0}}
.gda-ceu{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 20%,#2a0b2e 0%,#12040f 60%,#050205 100%)}
.gda-palco{position:absolute;left:50%;top:50%;width:420px;height:760px;overflow:hidden}
.gda-treme{position:absolute;inset:0;animation:gdaTreme ${T}ms linear forwards}
@keyframes gdaTreme{0%,${pct(CLEAR)}{transform:none}${pct(CLEAR + 40)}{transform:translate(8px,6px)}${pct(CLEAR + 110)}{transform:translate(-7px,-4px)}${pct(CLEAR + 190)}{transform:translate(4px,3px)}${pct(CLEAR + 280)}{transform:none}100%{transform:none}}
/* a cidade vazia: prédios em silhueta com janelas apagadas (uma ou outra acesa) */
.gda-pred{position:absolute;bottom:110px;z-index:1;background:#0b0309;border:3px solid #000;border-bottom:0;
  background-image:repeating-linear-gradient(90deg,transparent 0 10px,rgba(255,226,122,.06) 10px 16px),repeating-linear-gradient(180deg,transparent 0 14px,rgba(0,0,0,.6) 14px 20px)}
.gda-jan{position:absolute;width:6px;height:8px;background:#ffd36a;box-shadow:0 0 8px rgba(255,200,80,.8);animation:gdaJan 1800ms steps(2) infinite}
@keyframes gdaJan{0%{opacity:1}100%{opacity:.25}}
.gda-rua{position:absolute;left:0;right:0;top:650px;bottom:0;z-index:3;background:#151015;border-top:5px solid #0C0C0C;
  background-image:repeating-linear-gradient(90deg,#f4ecd6 0 26px,transparent 26px 52px);background-size:100% 10px;background-repeat:no-repeat;background-position:0 46px}
/* os lasers vermelhos varrendo o céu */
.gda-laser{position:absolute;top:-40px;z-index:2;width:4px;height:760px;background:linear-gradient(${VERM},rgba(232,38,58,0));box-shadow:0 0 12px 3px rgba(232,38,58,.7);transform-origin:50% 0;animation:gdaLaser 2600ms ease-in-out infinite alternate}
@keyframes gdaLaser{0%{transform:rotate(-28deg)}100%{transform:rotate(28deg)}}
.gda-lasers{position:absolute;inset:0;z-index:2;opacity:0;animation:gdaLasers ${T}ms linear forwards}
@keyframes gdaLasers{0%,${pct(300)}{opacity:0}${pct(700)}{opacity:.9}${pct(CLEAR)}{opacity:.9}${pct(CLEAR + 300)}{opacity:0}100%{opacity:0}}
/* o cronômetro e o GAME START */
.gda-legenda{position:absolute;left:0;right:0;top:96px;z-index:8;text-align:center;opacity:0;animation:gdaLeg ${T}ms ease forwards}
@keyframes gdaLeg{0%,${pct(300)}{opacity:0;transform:translateY(10px)}${pct(800)}{opacity:1;transform:none}${pct(CLEAR - 200)}{opacity:1}${pct(CLEAR + 100)}{opacity:0}100%{opacity:0}}
.gda-legenda i{display:inline-block;font:700 15px Oswald,sans-serif;font-style:normal;letter-spacing:.28em;background:${VERM};color:#fff;border:2px solid #000;border-radius:6px;padding:2px 10px;animation:gdaPisca 700ms steps(2) infinite}
@keyframes gdaPisca{0%{opacity:1}100%{opacity:.35}}
.gda-legenda b{display:block;font:700 56px/1 'Courier New',monospace;color:${VERM};text-shadow:0 0 14px rgba(232,38,58,.9),3px 3px 0 #000;margin-top:8px;letter-spacing:.06em}
.gda-legenda b:after{content:'00:59';animation:gdaRelogio 3000ms steps(1) forwards}
@keyframes gdaRelogio{0%{content:'00:59'}20%{content:'00:44'}40%{content:'00:29'}60%{content:'00:14'}80%{content:'00:03'}100%{content:'00:01'}}
.gda-legenda u{display:block;text-decoration:none;font:700 22px Oswald,sans-serif;color:#fff;letter-spacing:.05em;text-shadow:2px 2px 0 #000;margin-top:6px}
/* as cartas caindo girando */
.gda-carta{position:absolute;top:-120px;z-index:6;width:58px;height:82px;border-radius:7px;background:#fffdf6;border:3px solid #0C0C0C;box-shadow:3px 3px 0 #000;
  display:flex;align-items:center;justify-content:center;font:700 34px/1 Georgia,serif;opacity:0;animation:gdaCai 1700ms cubic-bezier(.4,.1,.6,1) forwards}
@keyframes gdaCai{0%{opacity:1;transform:translateY(0) rotate(var(--r0))}100%{opacity:1;transform:translateY(var(--dy)) rotate(var(--r1))}}
/* a carta GRANDE vira no meio */
.gda-grande{position:absolute;left:50%;top:230px;width:150px;height:212px;margin-left:-75px;z-index:14;perspective:700px;opacity:0;animation:gdaGrande ${T}ms cubic-bezier(.2,1.3,.4,1) forwards}
@keyframes gdaGrande{0%,${pct(2500)}{opacity:0;transform:scale(.3) translateY(-120px)}${pct(2900)}{opacity:1;transform:scale(1)}${pct(4800)}{opacity:1;transform:scale(1)}${pct(5100)}{opacity:0;transform:scale(.6)}100%{opacity:0}}
.gda-vira{position:absolute;inset:0;transform-style:preserve-3d;animation:gdaVira ${T}ms ease forwards}
@keyframes gdaVira{0%,${pct(CLEAR - 450)}{transform:rotateY(0)}${pct(CLEAR)}{transform:rotateY(180deg)}100%{transform:rotateY(180deg)}}
.gda-face{position:absolute;inset:0;border-radius:12px;border:4px solid #0C0C0C;box-shadow:5px 5px 0 #000;backface-visibility:hidden;-webkit-backface-visibility:hidden;display:flex;align-items:center;justify-content:center}
.gda-verso{background:repeating-linear-gradient(45deg,${ROXO} 0 14px,${PRETO} 14px 28px);}
.gda-verso:after{content:'?';font:700 80px/1 Oswald,sans-serif;color:${OURO};text-shadow:3px 3px 0 #000}
.gda-frente{background:#fffdf6;transform:rotateY(180deg);flex-direction:column;font:700 96px/1 Georgia,serif;color:#0C0C0C}
.gda-frente small{position:absolute;left:10px;top:8px;font:700 26px/1 Georgia,serif}
.gda-frente small:last-child{left:auto;top:auto;right:10px;bottom:8px;transform:rotate(180deg)}
.gda-carimbo{position:absolute;left:50%;top:180px;z-index:16;font:700 46px/1 Oswald,sans-serif;color:#fff;background:${VERM};border:5px solid #0C0C0C;border-radius:14px;padding:6px 20px;
  box-shadow:5px 5px 0 #000;white-space:nowrap;opacity:0;animation:gdaCar ${T}ms cubic-bezier(.2,1.5,.4,1) forwards}
@keyframes gdaCar{0%,${pct(CLEAR + 60)}{opacity:0;transform:translateX(-50%) scale(2.4) rotate(-8deg)}${pct(CLEAR + 260)}{opacity:1;transform:translateX(-50%) scale(1) rotate(-6deg)}${pct(4800)}{opacity:1;transform:translateX(-50%) scale(1) rotate(-6deg)}${pct(5000)}{opacity:0}100%{opacity:0}}
.gda-flash{position:absolute;inset:0;z-index:20;background:#ffe3f6;opacity:0;animation:gdaFlash ${T}ms linear forwards}
@keyframes gdaFlash{0%,${pct(CLEAR)}{opacity:0}${pct(CLEAR + 40)}{opacity:.65}${pct(CLEAR + 260)}{opacity:0}100%{opacity:0}}
/* a ALICE: salta de baixo apontando */
.gda-alice{position:absolute;left:${AX}px;top:${AY}px;width:${AW}px;height:${AH}px;z-index:12;opacity:0;transform-origin:50% 100%;
  filter:drop-shadow(5px 7px 0 rgba(0,0,0,.55)) drop-shadow(0 0 18px rgba(207,73,197,.5));animation:gdaAlice ${T}ms cubic-bezier(.25,1.25,.45,1) forwards}
@keyframes gdaAlice{0%,${pct(5000)}{opacity:0;transform:translateY(440px) scale(.8)}${pct(5350)}{opacity:1;transform:translateY(-40px) scale(1.04)}${pct(5600)}{transform:none}${pct(6300)}{opacity:1;transform:none}${pct(6800)}{opacity:1;transform:translate(155px,90px) scale(.5)}100%{opacity:1;transform:translate(155px,90px) scale(.5)}}
.gda-alice img{width:100%;height:100%;display:block;transform-origin:50% 100%;animation:gdaBalanca 520ms cubic-bezier(.3,1.6,.5,1) infinite alternate}
@keyframes gdaBalanca{0%{transform:translateY(0) rotate(-1deg)}100%{transform:translateY(-8px) rotate(1.5deg)}}
/* naipes subindo */
.gda-bal{position:absolute;z-index:11;line-height:1;opacity:0;display:flex;align-items:center;justify-content:center;border-radius:50%;background:#fffdf6;border:3px solid #0C0C0C;box-shadow:3px 3px 0 #000;
  font-family:Georgia,serif;font-weight:700;animation:gdaBal 1700ms ease-out infinite}
@keyframes gdaBal{0%{opacity:0;transform:translate(0,0) rotate(0) scale(.5)}12%{opacity:1}70%{opacity:1}100%{opacity:0;transform:translate(var(--dx),-240px) rotate(var(--rot)) scale(1.2)}}
.gda-bals{position:absolute;inset:0;z-index:11;opacity:0;animation:gdaBals ${T}ms linear forwards}
@keyframes gdaBals{0%,${pct(5200)}{opacity:0}${pct(5400)}{opacity:1}${pct(6400)}{opacity:1}${pct(6700)}{opacity:0}100%{opacity:0}}
/* a cortina de LOSANGOS roxo e preto */
.gda-cort{position:absolute;inset:0;z-index:13;display:flex;pointer-events:none}
.gda-cort i{flex:1;height:100%;transform:translateY(-102%);background:repeating-linear-gradient(45deg,${ROXO} 0 24px,${PRETO} 24px 48px),repeating-linear-gradient(-45deg,${ROXO} 0 24px,${PRETO} 24px 48px);background-blend-mode:multiply;border-left:3px solid ${OURO};animation:gdaFaixa ${T}ms cubic-bezier(.6,0,.3,1) forwards}
@keyframes gdaFaixa{0%,${pct(6400)}{transform:translateY(-102%)}${pct(6850)}{transform:translateY(0)}${pct(7050)}{transform:translateY(0)}${pct(7500)}{transform:translateY(102%)}100%{transform:translateY(102%)}}
/* o escudo */
.gda-esc{position:absolute;left:50%;top:150px;width:240px;height:320px;margin-left:-120px;z-index:9;display:flex;align-items:center;justify-content:center;opacity:0;
  filter:drop-shadow(0 0 24px rgba(207,73,197,.6)) drop-shadow(5px 6px 0 rgba(0,0,0,.55));animation:gdaEsc ${T}ms cubic-bezier(.2,1.3,.4,1) forwards}
@keyframes gdaEsc{0%,${pct(7050)}{opacity:0;transform:scale(.2) translateY(-60px)}${pct(7450)}{opacity:1;transform:scale(1.12)}${pct(7700)}{transform:scale(1)}100%{opacity:1;transform:scale(1)}}
.gda-raios{position:absolute;left:50%;top:310px;width:480px;height:480px;margin:-240px 0 0 -240px;z-index:8;border-radius:50%;
  background:repeating-conic-gradient(rgba(249,175,21,.7) 0 8deg,rgba(117,11,115,.5) 8deg 22deg);-webkit-mask:radial-gradient(circle,#000 28%,transparent 68%);mask:radial-gradient(circle,#000 28%,transparent 68%);opacity:0;animation:gdaRaios ${T}ms linear forwards}
@keyframes gdaRaios{0%,${pct(7050)}{opacity:0;transform:rotate(0) scale(.5)}${pct(7450)}{opacity:1;transform:rotate(30deg) scale(1)}100%{opacity:1;transform:rotate(150deg) scale(1)}}
/* a frase e a faixa */
.gda-frase{position:absolute;left:0;right:0;top:28px;z-index:14;text-align:center;font:700 28px/1.05 Oswald,sans-serif;color:#fff;text-shadow:3px 3px 0 #000;letter-spacing:.02em}
.gda-frase span{display:block;opacity:0;animation:gdaPalavra ${T}ms cubic-bezier(.2,1.5,.4,1) forwards}
@keyframes gdaPalavra{0%{opacity:0;transform:translateY(-40px)}6%{opacity:1;transform:translateY(4px)}9%{transform:none}96%{opacity:1}100%{opacity:1}}
.gda-faixa{position:absolute;left:24px;right:24px;top:640px;z-index:14;background:${PRETO};border:4px solid #0C0C0C;border-radius:16px;box-shadow:4px 4px 0 #000;padding:8px 8px 9px;text-align:center;opacity:0;animation:gdaFaixaS ${T}ms cubic-bezier(.2,1.3,.4,1) forwards}
@keyframes gdaFaixaS{0%,${pct(7900)}{opacity:0;transform:scale(.4)}${pct(8250)}{opacity:1;transform:scale(1.06)}${pct(8450)}{transform:scale(1)}${pct(9200)}{opacity:1}100%{opacity:0}}
.gda-faixa small{display:block;font:700 13px Oswald,sans-serif;letter-spacing:.22em;color:${OURO}}
.gda-faixa b{display:block;font:700 25px/1.05 Oswald,sans-serif;color:#fff;text-shadow:2px 2px 0 #000;margin-top:2px}
.gda-faixa em{display:inline-block;font-style:normal;font:700 13px Oswald,sans-serif;color:#fff;background:${ROXO};border:2px solid #0C0C0C;border-radius:7px;padding:2px 9px;margin-top:5px;letter-spacing:.14em}
@media (prefers-reduced-motion:reduce){.gda-jan,.gda-lasers,.gda-legenda,.gda-carta,.gda-bals,.gda-flash,.gda-carimbo,.gda-cort,.gda-raios,.gda-grande{display:none}.gda-treme,.gda-alice img{animation:none}.gda-esc,.gda-alice,.gda-faixa,.gda-frase span{animation:none;opacity:1}}
`

function useEscala() {
  const calc = () => Math.min(window.innerWidth / 420, window.innerHeight / 760)
  const [s, setS] = useState(calc)
  useEffect(() => { const f = () => setS(calc()); window.addEventListener('resize', f); return () => window.removeEventListener('resize', f) }, [])
  return s
}

// prédios da cidade vazia: [x, largura, altura]
const PREDIOS: [number, number, number][] = [[-10, 70, 300], [58, 54, 380], [110, 80, 250], [188, 60, 420], [246, 74, 320], [318, 50, 270], [366, 70, 360]]
const JANELAS: [number, number, number][] = [[24, 380, 0], [80, 330, 400], [130, 430, 900], [205, 300, 300], [268, 380, 1200], [330, 460, 600], [385, 340, 150]]
// cartas que caem: [naipe, x, atraso, giro inicial, giro final, queda]
const CARTAS: [string, number, number, number, number, number][] = [
  ['♠', 30, 1000, -30, 200, 820], ['♥', 330, 1250, 20, -220, 840], ['♦', 120, 1500, -15, 260, 800], ['♣', 250, 1750, 25, -180, 830],
  ['♥', 70, 2000, 10, 240, 810], ['♠', 290, 2250, -25, -260, 850],
]
const PLINS = CARTAS.map(c => c[2])
// [naipe, atraso ms, x de onde sai, deriva, tamanho, giro]
const BALOES: [string, number, number, number, number, number][] = [
  ['♠', 0, 60, 30, 40, 15], ['♥', 300, 340, -30, 38, -20], ['♦', 600, 90, 50, 34, 25], ['♣', 900, 320, -40, 40, -15],
  ['♥', 1150, 210, -50, 32, -20], ['♠', 1350, 370, -40, 36, -25],
]
const corNaipe = (n: string) => (n === '♥' || n === '♦' ? VERM : '#0C0C0C')

export function GalaDaddyAlice({ clube, chave, mostra, grito }: { clube: string; chave: string; mostra: string; grito: string }) {
  const s = useEscala()
  void grito
  useEffect(() => {
    const ts = [...PLINS.map(ms => setTimeout(playEstrela, ms + 900)), setTimeout(playChime, CLEAR)]
    return () => ts.forEach(clearTimeout)
  }, [chave])
  const frase = [tr('BEM-VINDOS À', 'WELCOME TO'), 'BORDERLAND! ♠']
  return createPortal(
    <div key={chave} className="gda" aria-hidden>
      <style>{CSS}</style>
      <div className="gda-ceu" />
      <div className="gda-palco" style={{ transform: `translate(-50%,-50%) scale(${s})` }}>
       <div className="gda-treme">
        {PREDIOS.map(([x, w, h], i) => <div key={'p' + i} className="gda-pred" style={{ left: x, width: w, height: h }} />)}
        {JANELAS.map(([x, y, d], i) => <i key={'j' + i} className="gda-jan" style={{ left: x, top: y, zIndex: 2, animationDelay: `${d}ms` }} />)}
        <div className="gda-lasers">{[70, 210, 350].map((x, i) => <i key={i} className="gda-laser" style={{ left: x, animationDelay: `${i * 600}ms` }} />)}</div>
        <div className="gda-rua" />
        <div className="gda-legenda"><i>♠ GAME START</i><b /><u>{mostra}</u></div>
        {CARTAS.map(([n, x, d, r0, r1, dy], i) => (
          <div key={'c' + i} className="gda-carta" style={{ left: x, color: corNaipe(n), animationDelay: `${d}ms`, ['--r0' as string]: `${r0}deg`, ['--r1' as string]: `${r1}deg`, ['--dy' as string]: `${dy}px` }}>{n}</div>
        ))}
        <div className="gda-grande">
          <div className="gda-vira">
            <div className="gda-face gda-verso" />
            <div className="gda-face gda-frente"><small>K♠</small>♠<small>K♠</small></div>
          </div>
        </div>
        <div className="gda-carimbo">GAME CLEAR!</div>
        <div className="gda-alice"><img src={aliceImg} alt="" /></div>
        <div className="gda-bals">
          {BALOES.map(([n, d, x, drift, tam, rot], i) => <span key={i} className="gda-bal" style={{ left: x - (tam + 16) / 2, top: 520, width: tam + 16, height: tam + 16, fontSize: tam * .8, color: corNaipe(n), animationDelay: `${d}ms`, ['--dx' as string]: `${drift}px`, ['--rot' as string]: `${rot}deg` }}>{n}</span>)}
        </div>
        <div className="gda-raios" />
        <div className="gda-esc"><Escudo nome={clube} size={300} /></div>
        <div className="gda-cort">
          {Array.from({ length: 6 }, (_, i) => <i key={i} style={{ animationDelay: `${i * 40}ms` }} />)}
        </div>
        <div className="gda-frase">
          {frase.map((p, i) => <span key={i} style={{ animationDelay: `${7650 + i * 320}ms` }}>{i === 1 ? <em style={{ fontStyle: 'normal', color: LILAS, fontSize: 46 }}>{p}</em> : p}</span>)}
        </div>
        <div className="gda-faixa">
          <small>{tr('♠ CHEGOU NA SALA', '♠ JUST ARRIVED')}</small>
          <b>{mostra}</b>
          <em>ALICE <span style={{ color: OURO }}>♠</span></em>
        </div>
        <div className="gda-flash" />
       </div>
      </div>
    </div>,
    document.body,
  )
}
