import { supabase } from '../lib/supabase'
import { modoEspectador } from './espectador'
// ─── SOM DO JOGO (sintetizado, sem baixar arquivo) ────────────────────────
// Motor de áudio via Web Audio API: cliques, moeda, martelada, lacre,
// tique-taque, chime de LENDA e apito — tudo sintetizado, 0 KB.
// 🎧 A ÚNICA exceção é o som de PARTIDA (ambiente de estádio + gol): são os dois
//    arquivos que o Diego escolheu em 19/09, em `public/sfx/`, fora do bundle.
//    Ver o bloco "O SOM DA PARTIDA" lá embaixo.
//
// 🔓 JÁ LIBERADO PRA TODO MUNDO (`setSoundAllowed(true)` no `index.tsx`). Este
//    comentário dizia "só pro login do Diego" e estava velho — corrigido em 18/09,
//    quando ele perguntou *"e aí, cadê?"* e eu vim conferir de verdade.
// 🔊 19/11 (Diego: *"o jogo não pode começar no mudo… só se a pessoa desativou antes"*): o som começa LIGADO; só fica mudo
//    quem apertou 🔇 antes (a escolha fica lembrada no aparelho). Antes começava mudo pra todo mundo.
// 🌐 AUTOPLAY: o navegador só deixa tocar DEPOIS do 1º toque — então nada
//    surpreende quem só abriu o jogo. O AudioContext acorda no 1º gesto.
//
// Tudo é embrulhado em try/catch e vira no-op se algo falhar: som NUNCA
// pode quebrar o jogo.

let allowed = false
let muted = false
try { muted = localStorage.getItem('esc-sound-muted') === '1' } catch { /* padrão: com som */ }

let ctx: AudioContext | null = null
let master: GainNode | null = null
const listeners = new Set<() => void>()

export function onSoundChange(fn: () => void) { listeners.add(fn); return () => { listeners.delete(fn) } }
function notify() { listeners.forEach(fn => { try { fn() } catch { /* ignora */ } }) }

// 🐛 19/09 (Diego: *"não tá parecendo o som ambiente mais durante os jogos, só tô
// ouvindo o do gol"*). O ambiente era ligado UMA vez, quando a tela do jogo abria — e
// se naquele instante o som estava MUDO (é o padrão) ou ainda não estava liberado
// (o `setSoundAllowed(true)` do pai roda DEPOIS do efeito da tela filha), ele nunca
// começava; ligar o 🔊 depois não tentava de novo. O gol funcionava porque ele é
// criado na hora do gol. Agora a tela só diz que QUER o ambiente (`crowdWanted`) e
// ligar o som / liberar o áudio acende a torcida sozinho. Desligar o 🔊 apaga sem
// esquecer que a tela quer — religou, volta.
export function setSoundAllowed(v: boolean) { if (allowed === v) return; allowed = v; if (!allowed) apagaCrowd(); else if (crowdWanted) acendeCrowd(); notify() }
export function isSoundAllowed() { return allowed }
export function isMuted() { return muted }
export function toggleMuted() { setMuted(!muted) }
export function setMuted(v: boolean) {
  muted = v
  try { localStorage.setItem('esc-sound-muted', v ? '1' : '0') } catch { /* ignora */ }
  if (muted) apagaCrowd(); else if (crowdWanted) acendeCrowd()
  notify()
}

// 🔓 AUTOPLAY: o navegador deixa o AudioContext SUSPENSO até um gesto. Se o contexto
// nasceu suspenso (som já ligado de outra visita, tela abriu sem toque), o primeiro
// toque em qualquer lugar acorda ele — senão o ambiente que já foi "ligado" fica
// esperando um som sintetizado qualquer chamar `resume()`.
let acordando = false
function acordaNoGesto(c: AudioContext) {
  if (acordando || typeof document === 'undefined') return
  acordando = true
  const acorda = () => {
    c.resume().catch(() => { /* ignora */ })
    document.removeEventListener('pointerdown', acorda, true)
    document.removeEventListener('keydown', acorda, true)
    acordando = false
  }
  document.addEventListener('pointerdown', acorda, true)
  document.addEventListener('keydown', acorda, true)
}

// só cria/acorda o contexto quando REALMENTE vai tocar (após um gesto)
function ac(): AudioContext | null {
  if (!allowed || muted) return null
  try {
    if (!ctx) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
      if (!AC) return null
      ctx = new AC()
      master = ctx.createGain()
      master.gain.value = 0.32 // mix geral BAIXO de propósito (não atrapalhar)
      master.connect(ctx.destination)
    }
    if (ctx.state === 'suspended') { ctx.resume().catch(() => { /* ignora */ }); acordaNoGesto(ctx) }
    return ctx
  } catch { return null }
}

// tom simples com envelope (ataque rápido + decaimento)
function tone(freq: number, dur: number, type: OscillatorType, gain: number, delay = 0, glideTo?: number) {
  const c = ac(); if (!c || !master) return
  try {
    const t = c.currentTime + delay
    const o = c.createOscillator(); const g = c.createGain()
    o.type = type; o.frequency.setValueAtTime(freq, t)
    if (glideTo) o.frequency.exponentialRampToValueAtTime(Math.max(1, glideTo), t + dur)
    g.gain.setValueAtTime(0.0001, t)
    g.gain.exponentialRampToValueAtTime(gain, t + 0.008)
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
    o.connect(g); g.connect(master)
    o.start(t); o.stop(t + dur + 0.02)
  } catch { /* ignora */ }
}

/** Percussão curta do pagode do bairro. Usa o mesmo mute e contexto do jogo;
 * sem arquivo, timer, melodia gravada ou conexão externa. */
export function batidaPagodeBairro(passo:number,volume:number){
 if(!Number.isFinite(volume)||volume<=0||!allowed||muted)return
 const v=Math.min(.22,volume)
 if(passo%4===0)tone(120,.12,'sine',v,0,60)
 if(passo%4===2)tone(185,.075,'triangle',v*.65,0,95)
 if(passo%2===1)noise(.035,v*.3,3500,1)
}

// estouro de ruído (batida/carimbo/apito)
function noise(dur: number, gain: number, filter: number, q = 1, delay = 0) {
  const c = ac(); if (!c || !master) return
  try {
    const t = c.currentTime + delay
    const n = Math.floor(c.sampleRate * dur)
    const buf = c.createBuffer(1, n, c.sampleRate)
    const d = buf.getChannelData(0)
    for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1
    const src = c.createBufferSource(); src.buffer = buf
    const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = filter; bp.Q.value = q
    const g = c.createGain()
    g.gain.setValueAtTime(gain, t)
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
    src.connect(bp); bp.connect(g); g.connect(master)
    src.start(t); src.stop(t + dur + 0.02)
  } catch { /* ignora */ }
}

// 🥅 07/11 (Campo 2D): bola na TRAVE — o "TÓIN" metálico do poste e, logo depois, o "uhhh" da torcida (voz grave caindo)
export function playTrave() {
  tone(1480, 0.42, 'triangle', 0.32); tone(2210, 0.3, 'sine', 0.16, 0.005); tone(990, 0.55, 'sine', 0.18, 0.01, 940)
  noise(0.05, 0.35, 3200, 2)
  for (const [f, d] of [[205, 0], [182, 0.03], [231, 0.05], [168, 0.08]] as const) tone(f, 1.25, 'sawtooth', 0.035, 0.22 + d, f * 0.72)
  noise(1.1, 0.12, 420, 0.7, 0.22)
}

// 🪙 moeda: dois blips agudos rapidinhos
export function playCoin() { tone(1180, 0.09, 'triangle', 0.5, 0); tone(1560, 0.10, 'triangle', 0.4, 0.05) }
// ⏱️ tique do cronômetro (últimos segundos)
export function playTick() { tone(1000, 0.04, 'square', 0.28) }
// 🔒 lacre: carimbo (batida seca de ruído + graves)
export function playSeal() { noise(0.12, 0.5, 700, 0.7); tone(150, 0.14, 'sine', 0.5, 0.01, 80) }
// 🔨 martelada: pancada de madeira + graves
// 👁️ o martelo é só de QUEM ganha (regra do Diego): o fantasma vê pelos olhos do dono, então nunca ouve o martelo dele
export function playHammer() { if (modoEspectador()) return; noise(0.09, 0.6, 320, 0.6); tone(120, 0.18, 'sine', 0.6, 0, 60); tone(90, 0.22, 'sine', 0.4, 0.02, 45) }
// ✨ chime dourado (LENDA): arpejo subindo com brilho
export function playChime() { [660, 880, 1100, 1320].forEach((f, i) => tone(f, 0.5, 'sine', 0.32, i * 0.08)); tone(1980, 0.6, 'sine', 0.14, 0.28) }
// 🎙️ toca um ARQUIVO de áudio (memes .mp3 do public/sfx) respeitando mudo/permissão
export function playMp3(url: string) {
  if (!allowed || muted) return
  try { const a = new Audio(url); a.play().catch(() => { /* autoplay bloqueado: silêncio */ }) } catch { /* ignora */ }
}
// 🎺 o canto do clube durante uma GALA ÚNICA: toca do começo, abaixa no fim e para quando a gala some
// (devolve a função que corta — a gala chama ao desmontar). Respeita mudo/permissão como o resto.
export function playMp3Gala(url: string, ms: number): () => void {
  if (!allowed || muted) return () => {}
  let a: HTMLAudioElement | null = null; const ts: ReturnType<typeof setTimeout>[] = []
  try {
    a = new Audio(url); a.volume = 0.9; a.play().catch(() => { /* autoplay bloqueado: silêncio */ })
    for (let i = 1; i <= 6; i++) ts.push(setTimeout(() => { if (a) a.volume = Math.max(0, 0.9 * (1 - i / 6)) }, ms - 700 + i * 110))
    ts.push(setTimeout(() => { a?.pause() }, ms))
  } catch { /* ignora */ }
  return () => { ts.forEach(clearTimeout); try { a?.pause() } catch { /* ignora */ } a = null }
}
// 🚁 HÉLICE DO HELICÓPTERO (23/11, Diego: *"deixa barulho de hélice chegando do helicóptero"*) — gala do Neymarzetti.
// Sintetizado (0 KB): ruído grave batido pelas pás (~13 batidas/s) + um "tum" de rotor. O volume segue a cena: chega de
// longe (sobe), fica forte parado em cima, se afasta e passa de novo puxando a faixa. `marcas` = [ms, volume 0–1].
export function playHelicoptero(ms: number, marcas: [number, number][]): () => void {
  const c = ac(); if (!c || !master) return () => {}
  const nos: AudioScheduledSourceNode[] = []
  try {
    const t = c.currentTime + 0.02, dur = ms / 1000
    const buf = c.createBuffer(1, Math.floor(c.sampleRate * 2), c.sampleRate), d = buf.getChannelData(0)
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1
    const ru = c.createBufferSource(); ru.buffer = buf; ru.loop = true
    const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 420; lp.Q.value = 0.7
    const pa = c.createGain(); pa.gain.value = 0.35 // batida das pás: o LFO soma em cima de 0,35
    const lfo = c.createOscillator(); lfo.type = 'square'; lfo.frequency.setValueAtTime(11, t); lfo.frequency.linearRampToValueAtTime(14, t + 2)
    const lg = c.createGain(); lg.gain.value = 0.65; lfo.connect(lg); lg.connect(pa.gain)
    const tum = c.createOscillator(); tum.type = 'sine'; tum.frequency.value = 58
    const tg = c.createGain(); tg.gain.value = 0.25; tum.connect(tg); tg.connect(pa)
    const env = c.createGain(); env.gain.setValueAtTime(0.0001, t)
    for (const [m, v] of marcas) env.gain.linearRampToValueAtTime(Math.max(0.0001, v * 0.9), t + m / 1000)
    env.gain.linearRampToValueAtTime(0.0001, t + dur)
    ru.connect(lp); lp.connect(pa); pa.connect(env); env.connect(master)
    for (const n of [ru, lfo, tum]) { n.start(t); n.stop(t + dur + 0.05); nos.push(n) }
  } catch { /* ignora */ }
  return () => { for (const n of nos) { try { n.stop() } catch { /* já parou */ } } }
}
// ─── 🔊 SONS NOVOS (19/11, Diego: *"analise tudo… pode fazer tudo"*) ───────────────────────────────────
// Todos sintetizados (0 KB), no MESMO mudo/volume dos outros. Quem chama decide PRA QUEM toca (regra: martelo só pra
// quem ganha; sirene só pra quem levou o golpe…). Lista e onde cada um toca: docs/pendencias.md (19/11, sons).
/** 🔔 "dou-lhe uma… duas…": batida de madeira mais forte nos últimos segundos antes do martelo (n = 3, 2, 1) */
export function playDouLhe(n: number) { const f = n <= 1 ? 1320 : n === 2 ? 1100 : 920; noise(0.05, 0.45, 1900, 4); tone(f, 0.16, 'triangle', 0.42); tone(f / 2, 0.12, 'sine', 0.3, 0.01) }
/** 😱 cobriram o seu lance: dois tons caindo ("uh-oh") */
export function playCoberto() { tone(620, 0.14, 'square', 0.16); tone(440, 0.26, 'square', 0.16, 0.13, 400) }
/** ⏰ o tempo acabou: buzina curta grave */
export function playTempoEsgotado() { tone(180, 0.45, 'sawtooth', 0.22); tone(186, 0.45, 'sawtooth', 0.16, 0.005) }
/** 😅 QUASE! perdeu por pouco: deslizada triste */
export function playQuase() { tone(523, 0.22, 'triangle', 0.3, 0, 494); tone(440, 0.5, 'triangle', 0.3, 0.2, 330) }
/** 🃏 pegou carta do Monte: virada de carta */
export function playMonte() { noise(0.07, 0.45, 2600, 1.2); tone(760, 0.08, 'triangle', 0.22, 0.04); tone(1140, 0.1, 'triangle', 0.2, 0.09) }
/** 🚨 sirene CURTA de polícia (golpe que você levou — ganhou estrela). A sirene longa do BUSTED é a `playSirene` lá embaixo. */
export function playSireneCurta(seg = 1.4) {
  const c = ac(); if (!c || !master) return
  try {
    const t = c.currentTime, o = c.createOscillator(), g = c.createGain(), lfo = c.createOscillator(), lg = c.createGain()
    o.type = 'sawtooth'; o.frequency.value = 850; lfo.type = 'triangle'; lfo.frequency.value = 2.2; lg.gain.value = 260
    lfo.connect(lg); lg.connect(o.frequency)
    const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1000; bp.Q.value = 0.8
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.16, t + 0.05)
    g.gain.setValueAtTime(0.16, t + seg - 0.2); g.gain.exponentialRampToValueAtTime(0.0001, t + seg)
    o.connect(bp); bp.connect(g); g.connect(master)
    o.start(t); lfo.start(t); o.stop(t + seg + 0.02); lfo.stop(t + seg + 0.02)
  } catch { /* ignora */ }
}
/** ⭐ ganhou uma estrela de procurado: "plim" */
export function playEstrela() { tone(1568, 0.25, 'sine', 0.3); tone(2093, 0.35, 'sine', 0.22, 0.07) }
/** 🚔 BUSTED: pancada grave + sirene longa */
export function playBusted() { tone(70, 0.5, 'sine', 0.6, 0, 40); noise(0.25, 0.5, 260, 0.6); playSireneCurta(2.6) }
/** 💥 você usou uma carta de golpe: "fuuush" + pancada */
export function playGolpe() { noise(0.28, 0.35, 900, 0.5); tone(300, 0.25, 'sawtooth', 0.16, 0, 90); tone(95, 0.22, 'sine', 0.45, 0.2, 55) }
/** 👆 é a sua vez de escolher: "dim-dom" */
export function playSuaVez() { tone(988, 0.3, 'sine', 0.34); tone(740, 0.45, 'sine', 0.34, 0.2) }
/** ⚽ pênalti: o chute (pancada seca na bola) */
export function playChute() { noise(0.06, 0.6, 520, 0.9); tone(150, 0.1, 'sine', 0.5, 0, 70) }
/** 🧤 pênalti: o goleiro defendeu (tapa na bola + "ôôô" curto) */
export function playDefesa() { noise(0.08, 0.5, 1500, 1); tone(330, 0.5, 'sawtooth', 0.04, 0.12, 250); noise(0.6, 0.1, 500, 0.7, 0.12) }
/** 😢 eliminado / vice: o "uóóó" do trombone triste */
export function playEliminado() { [392, 370, 349].forEach((f, i) => tone(f, 0.32, 'sawtooth', 0.12, i * 0.3)); tone(330, 0.9, 'sawtooth', 0.12, 0.9, 300) }
/** ⬆️ subiu de divisão: fanfarra curta subindo */
export function playSubiu() { [523, 659, 784].forEach((f, i) => tone(f, 0.18, 'square', 0.14, i * 0.13)); tone(1047, 0.6, 'square', 0.16, 0.39); playChime() }
/** ⬇️ caiu de divisão: descida grave */
export function playCaiu() { [392, 311, 262].forEach((f, i) => tone(f, 0.3, 'triangle', 0.3, i * 0.24)); tone(196, 0.8, 'triangle', 0.3, 0.72, 150) }
/** 💰 dinheiro entrando no caixa: cascata de moedas */
export function playCaixa() { for (let i = 0; i < 6; i++) { tone(1180 + i * 60, 0.09, 'triangle', 0.32, i * 0.07); tone(1560 + i * 60, 0.1, 'triangle', 0.24, i * 0.07 + 0.04) } }

// 📣 apito do juiz: tom agudo com trinado + sopro
/** 🚨 19/11 (Diego: "banner piscando com sirene da polícia"): sirene de viatura sintetizada, sobe e desce 4 vezes (~3 s, 0 KB) */
export function playSirene() {
  for (let i = 0; i < 4; i++) { tone(620, 0.38, 'sawtooth', 0.16, i * 0.76, 1180); tone(1180, 0.38, 'sawtooth', 0.16, i * 0.76 + 0.38, 620) }
}
export function playWhistle() {
  const c = ac(); if (!c || !master) return
  try {
    const t = c.currentTime
    const o = c.createOscillator(); const g = c.createGain(); const lfo = c.createOscillator(); const lg = c.createGain()
    o.type = 'square'; o.frequency.value = 2350
    lfo.type = 'sine'; lfo.frequency.value = 22; lg.gain.value = 120 // trinado
    lfo.connect(lg); lg.connect(o.frequency)
    g.gain.setValueAtTime(0.0001, t)
    g.gain.exponentialRampToValueAtTime(0.3, t + 0.02)
    g.gain.setValueAtTime(0.3, t + 0.30)
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.42)
    o.connect(g); g.connect(master)
    o.start(t); lfo.start(t); o.stop(t + 0.44); lfo.stop(t + 0.44)
    noise(0.42, 0.06, 2400, 3) // sopro de ar
  } catch { /* ignora */ }
}

// ─── 🎧 O SOM DA PARTIDA: SÓ OS ÁUDIOS QUE ELE ESCOLHEU (Diego 19/09) ───────
// Palavras dele, fechando o assunto: *"quero só os áudios que eu mandei, do
// ambiente, gol, e o apito que você já tinha mesmo"*.
// Traduzindo, e é a lista COMPLETA do som de partida — nada além disto toca:
//   🏟️ AMBIENTE  → `torcida-estadio-v1.mp3`, o arquivo que ele mandou, em loop
//   🥅 GOL       → `gol-torcida-v1.mp3`, o arquivo que ele mandou (opção B)
//   📣 APITO     → o sintetizado de sempre (`playWhistle`), que ele aprovou
// 🗑️ APOSENTADOS na mesma ordem: o murmúrio de ruído rosa que fazia de ambiente,
//    o URRO sintetizado do gol e o CANTO de palmas + "ôôô". O ambiente que ele
//    mandou já tem torcida cantando ao longe — os dois juntos embolavam.
//
// 🪶 PESO: os dois arquivos somam 158 KB e moram em `public/sfx/`, FORA do
//    bundle. Só descem pra quem liga o 🔊 e entra numa partida — quem joga mudo
//    não baixa nada. Mesma lógica da regra de peso da arte de batismo.
//
// 🔌 Por que passam pelo Web Audio (e não por `new Audio()`): é o único jeito de
//    (a) obedecer o mudo/permissão pelo MESMO `master`, (b) ABAIXAR o ambiente no
//    gol (ducking) e (c) CORTAR o gol quando a rodada é mais curta que ele.
export const TORCIDA_NOVA = true   // 🔁 ligada em 19/09, quando ele escolheu os áudios

const SFX_AMBIENTE = 'sfx/torcida-estadio-v1.mp3'
const SFX_GOL = 'sfx/gol-torcida-v1.mp3'

// 🎶 CANTO DA TORCIDA PERSONALIZADO, POR CONTA (05/10, Diego: *"troque o áudio do canto da torcida
// durante os jogos simulados da carreira do Geovany… mas mantenha o áudio do gol"*). Só troca o
// AMBIENTE, só na CARREIRA e só na tela de quem é dono do e-mail. O gol continua o de todo mundo.
// 🔁 21/11: a regra de ONDE toca mudou — só nos jogos EM CASA do dono, na carreira e nas salas (ver `jogoDaTela`, mais abaixo).
// O arquivo vai pro mesmo padrão do original (mono 32 kHz 56 kbps, mesmo volume médio −20,6 dB).
// Nova conta = uma linha aqui + o arquivo em `public/sfx/`.
const AMBIENTE_CARREIRA_POR_EMAIL: Record<string, string> = {
  'vf291204@gmail.com': 'sfx/torcida-vilayolanda-v1.mp3', // 🐷💚 Vila Yolanda FC (30/11, Fundador): "Mancha Verde" do 55s ao 1:10 do áudio que o Diego mandou (carreira em casa + sala + gala única)
  'caiomooca2013@gmail.com': 'sfx/torcida-gavioes-v1.mp3', // 🎸👑 Sport Clube Betasso (23/11, Fundador): o MESMO canto do Corinthians do Gaviões SCCP (pedido do Diego)
  'pedrosilveira0810@gmail.com': 'sfx/torcida-gavioes-v1.mp3', // 🐸👑 Pirituba SF (23/11, Fundador): o MESMO canto do Corinthians do Gaviões SCCP (pedido do Diego — ele é corintiano)
  'luizfelipeduarte212@gmail.com': 'sfx/torcida-galo-duarte-v1.mp3', // 🧤🐓 Duarte FC (22/11, Fundador): os 14 primeiros segundos do canto do Galo que o Diego mandou (carreira em casa + sala + gala única)
  'rafaelazevedo455@gmail.com': 'sfx/torcida-cabuloso-v1.mp3', // 🦊👑 Cabuloso JP (22/11, Fundador): os 14 primeiros segundos do vídeo que o Diego mandou (carreira em casa + gala única)
  'ccaonta@gmail.com': 'sfx/torcida-chelsao-v1.mp3', // 🦁🔵 Chelsão da Massa FC (21/11, Batismo): os 14 primeiros segundos do canto do Chelsea que o Diego mandou (carreira + gala padrão)
  'felipefazzio@gmail.com': 'sfx/torcida-obelisko-v1.mp3', // 👁️👑 Obelisko FC (18/11, Fundador): os 14 primeiros segundos da abertura instrumental que o Diego mandou (carreira + gala)
  'danieltorresreus@gmail.com': 'sfx/torcida-spfc-wen-v1.mp3', // 👑⚪🔴⚫ Monarca Tricolor (05/11, Fundador): o MESMO canto do São Paulo do Wen Milan B (pedido do Diego)
  'sheeryarie772@gmail.com': 'sfx/torcida-spfc-wen-v1.mp3', // 🐐👑 Neymar_FC (29/10, virou Fundador): o MESMO canto do São Paulo do Wen Milan B (pedido do Diego)
  'bruno.cunha2007@gmail.com': 'sfx/torcida-lulubaba-v1.mp3', // 🐟🏛️ Piranhão FC (29/10, Fundador): o MESMO canto do Lulubaba FC (torcida do Botafogo), pedido do Diego
  'lucasfonseca363@gmail.com': 'sfx/torcida-lulubaba-v1.mp3', // 🧤🖤 Lulubaba FC (29/10, virou Fundador): 9 s da torcida do Botafogo no Nilton Santos, do vídeo que o Diego mandou (gala + carreira)
  'jadriovani@gmail.com': 'sfx/torcida-guimaraes-v1.mp3', // 🌪️🔴 Guimarães SCI (23/10, virou Fundador): o canto que o Diego mandou (10 s), gala + carreira
  'souzact12@gmail.com': 'sfx/torcida-geovany-v1.mp3', // Geovany
  'koeppfabio@gmail.com': 'sfx/torcida-fabulous-v1.mp3', // 🦅 Fabão, Fabulous EC (15/10, Fundador): 11 s do vídeo que ele mandou, mesmo padrão do Geovany
  'glaucomiranda@outlook.com': 'sfx/torcida-gavioes-v1.mp3', // 🍀 Seven City (17/10): o mesmo canto do Gaviões SCCP (pedido do Diego)
  'matheussoaresg2018@gmail.com': 'sfx/torcida-gavioes-v1.mp3', // 🤠🔵 Cuiudos FC (17/10, Fundador): o MESMO canto do Corinthians do Gaviões SCCP (pedido do Diego)
  'marcus.viniciuslopessantos79@gmail.com': 'sfx/torcida-spfc-wen-v1.mp3', // 🥊⚫⚪ Inter Vale FC (21/10, virou Fundador): o MESMO canto do Wen Milan B (ordem do Diego)
  'vittor@tidex.com.br': 'sfx/torcida-spfc-wen-v1.mp3', // 😈🔴⚫ Wen Milan B (17/10, Fundador): "Vai lá de coração", torcida do São Paulo (o time de coração dele), 11 s — áudio que o Diego mandou
  'kelvinoliveiraandradeenunes@gmail.com': 'sfx/torcida-k9-v1.mp3', // 🧊👑 K9 FC (23/10): 12 s do vídeo que o Diego mandou, mesmo padrão do Fabulous (toca na carreira e na gala)
  'kauealves584@gmail.com': 'sfx/torcida-gavioes-v1.mp3', // 🦅⚫⚪ Gaviões SCCP (16/10, Fundador): 12 s de "Todo Poderoso Timão" que o Diego mandou, mesmo volume (−20,6 dB) do Fabulous
}
// 🏠 o MESMO canto, pela mascote do batismo (é o que o servidor devolve de cada assento da sala, `esc_mimos_sala`) — pro VISITANTE
// ouvir o canto do dono da casa. ⚠️ Canto novo = uma linha em cima (e-mail) E uma aqui (mascote), com o MESMO arquivo.
const CANTO_POR_MASCOTE: Record<string, string> = {
  vilayolanda_gobato: 'sfx/torcida-vilayolanda-v1.mp3', betasso_beto: 'sfx/torcida-gavioes-v1.mp3', pirituba_pererecao: 'sfx/torcida-gavioes-v1.mp3', duarte_paredao: 'sfx/torcida-galo-duarte-v1.mp3', cabuloso_raposa: 'sfx/torcida-cabuloso-v1.mp3', chelsao_leao: 'sfx/torcida-chelsao-v1.mp3', obelisko_atormentador: 'sfx/torcida-obelisko-v1.mp3',
  monarca_rei: 'sfx/torcida-spfc-wen-v1.mp3', neymarfc_bode: 'sfx/torcida-spfc-wen-v1.mp3', intervale_lutador: 'sfx/torcida-spfc-wen-v1.mp3', wenmilan_diaba: 'sfx/torcida-spfc-wen-v1.mp3',
  piranhao_presidente: 'sfx/torcida-lulubaba-v1.mp3', lulubaba_goleiro: 'sfx/torcida-lulubaba-v1.mp3',
  guimaraes_saci: 'sfx/torcida-guimaraes-v1.mp3', cobra_arruda: 'sfx/torcida-geovany-v1.mp3', fabulous_aguia: 'sfx/torcida-fabulous-v1.mp3',
  trevo_seven: 'sfx/torcida-gavioes-v1.mp3', cuiudos: 'sfx/torcida-gavioes-v1.mp3', gavioes_gaviao: 'sfx/torcida-gavioes-v1.mp3', k9_rei: 'sfx/torcida-k9-v1.mp3',
}
/** 🏆 FESTA DO CAMPEÃO das salas (23/10): toca o CANTO do clube pra quem é o campeão e tem canto próprio; pros outros
 *  (e pra quem não tem canto), o grito de gol da torcida. Respeita o mudo (playMp3). */
export function playCampeao(souCampeao: boolean, ms: number, cantoDoCampeao?: string): () => void {
  // 🏆 01/12 (Diego + Futpoint, festa 3D): com `cantoDoCampeao`, a SALA TODA ouve o canto do clube campeão (não só o dono)
  const canto = (souCampeao && emailDoSom ? AMBIENTE_CARREIRA_POR_EMAIL[emailDoSom] : undefined) ?? cantoDoCampeao
  return playMp3Gala(`${import.meta.env.BASE_URL}${canto ?? SFX_GOL}`, ms)
}
// 📣 CANTO NA GALA PADRÃO, POR CLUBE (21/11, Chelsão da Massa): a gala ÚNICA de cada Fundador toca o canto dentro do show dela
// (gala-*.tsx). Quem tem só a gala PADRÃO (Batismo) e tem canto entra aqui — chave = o clube de `BATISMOS` (que segue o E-MAIL
// do dono, via `clubeDaConta`). A sala inteira ouve, igual às galas únicas. Novo caso = uma linha.
const CANTO_DA_GALA_PADRAO: Record<string, string> = {
  'Chelsão da Massa FC': 'sfx/torcida-chelsao-v1.mp3',
}
/** 🏆 01/12: o canto do clube pela chave da mascote do batismo (o mesmo arquivo do e-mail) */
export function cantoDaMascote(key: string | undefined | null): string | undefined { return key ? CANTO_POR_MASCOTE[key] : undefined }
export function cantoDaGalaPadrao(clube: string): string | undefined { return CANTO_DA_GALA_PADRAO[clube] }
/** 🛒 a Loja do Clube pergunta isto pra não vender canto a quem já tem (Tricolor do Arruda, 14/10) */
export function temCantoProprio(email: string | null | undefined): boolean { return !!email && email.toLowerCase() in AMBIENTE_CARREIRA_POR_EMAIL }
let emailDoSom: string | null = null
let crowdArquivo: string | null = null // qual arquivo a torcida que está tocando usa
// 🏠 21/11 (Diego: "isso só vale pra quem joga em casa, e ouve quem tiver na partida, no confronto apenas"): o canto deixou de
// tocar em TODO jogo da carreira. Agora ele é o canto DA CASA do jogo que está na tela: toca quando o dono joga em casa — na
// carreira (só ele vê o jogo) e nas salas (ele e o visitante daquele confronto). Fora de casa, ou em jogo de quem não tem
// canto, é a torcida padrão. Quem diz qual é o jogo da tela é o placar ao vivo (`setCantoDoJogo`, chamado pelo `LiveScoreCard`).
let jogoDaTela: { souCasa: boolean; mascoteCasa: string | null } | null = null
/** o canto da CASA daquele jogo, pra quem está vendo: `souCasa` = o meu canto (pela MINHA conta); visitante numa sala = o canto
 *  do dono da casa, achado pela mascote que o SERVIDOR disse ser daquele assento (nunca pelo nome digitado). */
function cantoDaCasa(souCasa: boolean, mascoteCasa: string | null): string | null {
  if (souCasa) return (emailDoSom ? AMBIENTE_CARREIRA_POR_EMAIL[emailDoSom] : undefined) ?? null
  return (mascoteCasa ? CANTO_POR_MASCOTE[mascoteCasa] : undefined) ?? null
}
// (função, não valor guardado: se a conta só é lida DEPOIS de o jogo abrir, `conferePraConta` refaz a pergunta e o canto entra)
const arquivoAmbiente = () => (jogoDaTela ? cantoDaCasa(jogoDaTela.souCasa, jogoDaTela.mascoteCasa) : null) ?? SFX_AMBIENTE
/** o placar ao vivo avisa qual é o jogo da tela (`null` = nenhum/neutro → torcida padrão); a torcida acesa troca na hora */
export function setJogoDaTela(j: { souCasa: boolean; mascoteCasa: string | null } | null): void {
  jogoDaTela = j
  if (crowd && crowdArquivo && crowdArquivo !== arquivoAmbiente()) { apagaCrowd(); acendeCrowd() }
}
// 🐛 05/10 (Geovany: "não tá no meu jogo"): quem abre o jogo direto na carreira com o 🔊 ligado
// fazia a torcida acender ANTES de o login ser lido — entrava o canto padrão e ficava. Agora, quando
// a conta chega, se a torcida acesa é a errada, ela troca na hora.
function conferePraConta(email: string | null | undefined) {
  emailDoSom = email?.toLowerCase() ?? null
  if (crowd && crowdArquivo && crowdArquivo !== arquivoAmbiente()) { apagaCrowd(); acendeCrowd() }
}

// cache de arquivo já baixado e decodificado (um download por sessão, no máximo)
const bufs = new Map<string, AudioBuffer>()
const baixando = new Map<string, Promise<AudioBuffer | null>>()
function carrega(nome: string): Promise<AudioBuffer | null> {
  const pronto = bufs.get(nome)
  if (pronto) return Promise.resolve(pronto)
  const indo = baixando.get(nome)
  if (indo) return indo
  const c = ac()
  if (!c) return Promise.resolve(null)
  const p = fetch(`${import.meta.env.BASE_URL}${nome}`)
    .then(r => (r.ok ? r.arrayBuffer() : Promise.reject(new Error('404'))))
    .then(ab => c.decodeAudioData(ab))
    .then(buf => { bufs.set(nome, buf); return buf })
    .catch(() => null)   // som NUNCA quebra o jogo: falhou, fica mudo e pronto
    .finally(() => { baixando.delete(nome) })
  baixando.set(nome, p)
  return p
}

// 🎚️ Os três números do mix. Medidos nos arquivos DELE (ver o bloco do gol):
// o ambiente fica ~16 dB abaixo do gol, que é onde um estádio de verdade fica.
// Se ele achar o ambiente baixo ou alto demais, é aqui que se mexe — uma linha.
const AMBIENTE_VOL = 0.5    // fica ao FUNDO; o master geral já corta tudo pra 0.32
const GOL_VOL = 0.95
const DUCK = 0.35           // o ambiente cai pra 35% enquanto o gol toca

let crowd: { gain: GainNode; spatial:GainNode;activity:GainNode;stop: () => void } | null = null
const climaCampo2D = new Map<symbol, number>()
const nivelClimaCampo2D = () => climaCampo2D.size ? Math.max(...climaCampo2D.values()) : 1
/** Modula só o ambiente existente. Não abre outro áudio nem muda canto, mudo, master ou duck do gol. */
export function criarClimaSonoroCampo2D() {
  const id = Symbol('campo2d-clima')
  let anterior: number | null = null
  const aplicar = () => { try { if (crowd && ctx) crowd.activity.gain.setTargetAtTime(nivelClimaCampo2D(), ctx.currentTime, .35) } catch { /* som nunca interrompe partida */ } }
  return {
    update(valor: number | null) {
      const nivel = valor == null || !Number.isFinite(valor) ? null : Math.round(Math.min(1.16, Math.max(0, valor)) * 25) / 25
      if (nivel === anterior) return
      anterior = nivel
      if (nivel == null) climaCampo2D.delete(id); else climaCampo2D.set(id, nivel)
      aplicar()
    },
    dispose() { climaCampo2D.delete(id); anterior = null; aplicar() },
  }
}
const mapListeners=new Map<symbol,number>()
const listenerLevel=()=>mapListeners.size&&crowdWanted<=mapListeners.size?Math.max(...mapListeners.values()):1
/** Optional map listener uses the SAME cached crowd source. A downstream gain
 * preserves goal ducking and releases only its own request when leaving. */
export function criarOuvinteEstadio(){
 const id=Symbol('stadium-map');let requested=false,level=-1
 const apply=()=>{try{if(crowd&&ctx)crowd.spatial.gain.setTargetAtTime(Math.max(.0001,listenerLevel()),ctx.currentTime,.3)}catch{/* audio never stops a match */}}
 return{update(enabled:boolean,value:number){const next=Math.round(Math.max(0,Math.min(1,value))*100)/100;if(enabled){mapListeners.set(id,next);if(!requested){requested=true;startCrowd({carreira:true})}if(next!==level){level=next;apply()}}else if(requested){requested=false;mapListeners.delete(id);stopCrowd();apply()}},dispose(){if(requested){requested=false;mapListeners.delete(id);stopCrowd();apply()}}}
}
// 🔢 CONTADOR, não booleano: a Copa do Mundo abre DENTRO da carreira e as duas telas
// pedem o ambiente. Quando a Copa fechava, o `stopCrowd` dela matava a torcida da
// carreira, que continuava aberta — outro jeito de "só ouço o gol". Agora cada tela
// soma 1 ao abrir e tira 1 ao fechar; o ambiente vive enquanto alguém quiser.
let crowdWanted = 0
/** a tela de jogo abriu: quer o ambiente (toca agora se puder; senão, quando o 🔊 ligar) */
// `carreira`: a tela é da carreira — aí vale o canto personalizado da conta, se ela tiver um.
let crowdCarreira = false
export function startCrowd(opts?: { carreira?: boolean }) {
  crowdWanted++
  if (opts?.carreira && !crowdCarreira) { crowdCarreira = true; if (crowd && crowdArquivo !== arquivoAmbiente()) apagaCrowd() }
  acendeCrowd()
  if(crowd&&ctx)crowd.spatial.gain.setTargetAtTime(Math.max(.0001,listenerLevel()),ctx.currentTime,.3)
}
/** a tela de jogo fechou: não quer mais (a torcida só apaga quando NENHUMA tela quer) */
export function stopCrowd() { crowdWanted = Math.max(0, crowdWanted - 1); if (!crowdWanted) { crowdCarreira = false; apagaCrowd() } else if(crowd&&ctx)crowd.spatial.gain.setTargetAtTime(Math.max(.0001,listenerLevel()),ctx.currentTime,.3) }
function apagaCrowd() { if (crowd) { crowd.stop(); crowd = null; crowdArquivo = null } }
function acendeCrowd() {
  if (crowd) return
  const c = ac(); if (!c || !master) return
  // marca o lugar JÁ (síncrono), senão dois renders seguidos abrem duas torcidas
  const g = c.createGain()
  g.gain.value = 0.0001
  const spatial=c.createGain();spatial.gain.value=Math.max(.0001,listenerLevel())
  const activity=c.createGain();activity.gain.value=nivelClimaCampo2D();g.connect(activity);activity.connect(spatial);spatial.connect(master)
  let src: AudioBufferSourceNode | null = null
  let morto = false
  crowd = {
    gain: g,spatial,activity,
    stop: () => {
      morto = true
      try {
        const now = c.currentTime
        g.gain.cancelScheduledValues(now)
        g.gain.setValueAtTime(Math.max(0.0001, g.gain.value), now)
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.5)
        if (src) src.stop(now + 0.55)
      } catch { /* ignora */ }
    },
  }
  crowdArquivo = arquivoAmbiente()
  carrega(crowdArquivo).then(buf => {
    if (!buf || morto || !crowd) return
    try {
      src = c.createBufferSource()
      src.buffer = buf
      src.loop = true   // o ambiente roda o jogo inteiro, sem emenda audível
      src.connect(g)
      const t = c.currentTime
      g.gain.setValueAtTime(0.0001, t)
      g.gain.exponentialRampToValueAtTime(AMBIENTE_VOL, t + 0.8)   // entra suave
      src.start()
    } catch { /* ignora */ }
  })
  // 🥅 já deixa o gol baixado enquanto o ambiente sobe: o primeiro gol da partida
  // não pode chegar mudo por estar esperando download.
  carrega(SFX_GOL)
}

// ─── 🥅 O GOL ───────────────────────────────────────────────────────────────
// Regras de convivência, pra não virar bagunça (é o que ele reclamou do arquivo
// original: *"acho q tá mt longo pq o gol acontece e a partida continua"*):
//   1. UM GOL POR VEZ — se outro gol sai antes do primeiro acabar, o primeiro
//      sai de fininho em 0,12s. Dois gols empilhados estouram o som.
//   2. O GOL NUNCA PASSA DA RODADA — ele é cortado em 85% do tempo da rodada,
//      com 0,25s de saída. Na rodada de 5,7s toca inteiro; na de 2,9s do ⚡2×
//      toca o auge e sai antes do próximo jogo começar.
//   3. RODADA CURTA DEMAIS (abaixo de 2s, que é o ⚡4×) fica SÓ com o ambiente.
//      Gol nenhum cabe ali, e picotado soa como defeito.
//   4. O AMBIENTE ABAIXA no gol (ducking) e volta em 1,2s — é o que faz o gol
//      SALTAR em vez de se misturar com o zunzum. Medido nos arquivos reais:
//      ambiente sozinho pica em 9,8% · o gol em 32,5% · os dois no gol, com o
//      ducking, em 35,9% (sem ducking daria 42,3%). Nenhum dos dois estoura —
//      o mix da casa já é baixo de propósito —, então isto é DECISÃO DE SOM,
//      não conserto de estouro.
let golAtual: { g: GainNode; src: AudioBufferSourceNode } | null = null

/**
 * 🎉 O gol que ele mandou.
 * @param forca  > 1 = gol SEU (a torcida da casa grita mais alto)
 * @param ritmoMs quanto dura a RODADA na tela — quem chama já sabe (é prop do
 *   placar), então o número vem de lá em vez de virar estado solto aqui.
 */
export function crowdRoar(forca = 1, ritmoMs = 5700) {
  const c = ac(); if (!c || !master) return
  if (ritmoMs < 2000) return   // regra 3: no ultra-rápido fica só o ambiente
  carrega(SFX_GOL).then(buf => {
    if (!buf) return
    try {
      const t = c.currentTime
      // regra 1: o gol anterior sai de fininho
      if (golAtual) {
        const { g: gv, src: sv } = golAtual
        gv.gain.cancelScheduledValues(t)
        gv.gain.setValueAtTime(Math.max(0.0001, gv.gain.value), t)
        gv.gain.exponentialRampToValueAtTime(0.0001, t + 0.12)
        try { sv.stop(t + 0.15) } catch { /* já parou */ }
        golAtual = null
      }
      const teto = Math.max(0.6, (ritmoMs / 1000) * 0.85)   // regra 2
      const dur = Math.min(buf.duration, teto)
      const src = c.createBufferSource(); src.buffer = buf
      const g = c.createGain()
      const pico = Math.min(1, GOL_VOL * forca)
      g.gain.setValueAtTime(pico, t)
      if (dur < buf.duration) {   // cortou: sai com fade, não com tesourada
        g.gain.setValueAtTime(pico, t + Math.max(0.05, dur - 0.25))
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
      }
      src.connect(g); g.connect(master!)
      src.start(t); src.stop(t + dur + 0.02)
      golAtual = { g, src }
      src.onended = () => { if (golAtual && golAtual.src === src) golAtual = null }
      // regra 4: o ambiente se encolhe enquanto o gol toca
      if (crowd) {
        const cg = crowd.gain
        cg.gain.cancelScheduledValues(t)
        cg.gain.setValueAtTime(Math.max(0.0001, cg.gain.value), t)
        cg.gain.exponentialRampToValueAtTime(AMBIENTE_VOL * DUCK, t + 0.15)
        cg.gain.setValueAtTime(AMBIENTE_VOL * DUCK, t + dur)
        cg.gain.exponentialRampToValueAtTime(AMBIENTE_VOL, t + dur + 1.2)
      }
    } catch { /* ignora */ }
  })
}

// 🎶 lê a conta pro canto personalizado (no FIM do arquivo: as variáveis da torcida já existem)
try {
  void supabase.auth.getSession().then(({ data }) => conferePraConta(data?.session?.user?.email), () => {})
  supabase.auth.onAuthStateChange((_e, sess) => conferePraConta(sess?.user?.email))
} catch { /* sem login: fica o canto de sempre */ }

// 🔊 21/11 (noite, Diego: *"várias partes do jogo precisam ter mais sons"* — ele escolheu: pacote do campeão, Bafo, sala de espera,
// empate no leilão e Central). Tudo sintetizado (0 KB), respeita o mudo e NÃO atrasa nada: é som em cima do que a tela já faz.
/** 🎁 pacote rasgando (papel) + subida curta */
export function playPacote() { noise(0.34, 0.5, 2400, 0.6); noise(0.2, 0.4, 5200, 0.8, 0.12); tone(300, 0.5, 'triangle', 0.2, 0.1, 1200) }
/** 🚪 alguém entrou na sala de espera */
export function playEntrou() { tone(784, 0.1, 'sine', 0.26); tone(1175, 0.2, 'sine', 0.24, 0.09) }
/** 🚀 o dono deu a largada */
export function playLargada() { [523, 659, 784].forEach((f, i) => tone(f, 0.12, 'triangle', 0.26, i * 0.1)); tone(1047, 0.45, 'triangle', 0.3, 0.3) }
/** 🥁 rufar de tambor (suspense), acelerando — `seg` de duração */
export function playRufar(seg = 1) { const n = Math.max(6, Math.round(seg * 16)); for (let i = 0; i < n; i++) { const k = i / n; noise(0.05, 0.16 + 0.3 * k, 240, 0.9, seg * (1 - (1 - k) * (1 - k))) } tone(110, 0.3, 'sine', 0.4, seg, 60) }
/** 📅 um dia passando na Central (bem baixinho) */
export function playDia() { noise(0.035, 0.12, 3200, 1.4); tone(660, 0.05, 'sine', 0.08, 0.01) }
/** 📣 chegou o dia do jogo: apito curto */
export function playApitoCurto() { tone(2350, 0.16, 'square', 0.14); tone(2500, 0.2, 'square', 0.12, 0.05) }
/** 📸 fim da coletiva: flashes das câmeras */
export function playFlash() { [0, 0.11, 0.2].forEach(d => noise(0.03, 0.3, 6500, 2, d)) }
