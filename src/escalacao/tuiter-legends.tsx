// ─── 🐤 TUITER LEGENDS (03/12) ─────────────────────────────────────────────────────────────────────────────────────────
// Ideia do Diego (usuários criando Instagram dos clubes, tipo o Sowest City): uma rede GERAL do jogo, dentro do 📱 celular do
// presidente. Mockups aprovados: `scripts/mockups/tuiter-legends.png` + `tuiter-onde-fica.png` (B, o celular).
// Decisões dele: SEM aba de rivais (o rival ganha 🔥 do lado do nome) · amigos = os de hoje (aba 👥 Amigos) · quem tem conta
// escreve o próprio post · posts automáticos variados (títulos, lanterna, plano novo, escudo/mascote/tema, clã novo, pódio
// da semana de técnicos e de clãs). Os comentários da torcida (FÃ/HATER) são BOTS, sempre marcados, montados AQUI no aparelho
// (preso na chave do post: todo mundo vê os mesmos) — não custam nada no banco.
// Banco: `docs/sql/tuiter-legends-20261203.sql` (esc_tuiter_feed / esc_tuitar_legends / esc_tuiter_reagir). Leitura SÓ com o
// celular aberto (a cada 60 s) e uma conferida de novidades a cada 5 min com a aba visível — nada de canal (regra do tráfego).
// 🔒 Nasce só na conta do Diego: `TUITER_LEGENDS_GERAL = true` libera pra todos.
import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import { createPortal } from 'react-dom'
import { supabase } from '../lib/supabase'
import { tr } from './lang'
import { Escudo } from './escudos'
import { useMeuRival, abrePerfilSolto } from './amigos'
import { torcidaDoPost, PERSONA_VISUAL, type Comentario, type GrupoPost } from './tuiter-torcida'

export const TUITER_LEGENDS_GERAL = false
const TUITER_TESTERS = new Set<string>([]) // 🚫 03/12: Diego não gostou ("tire da minha conta também") — desligado pra todos

const INK = '#0C0C0C', GOLD = '#FFC400', RED = '#C2452F'
const OSW: CSSProperties = { fontFamily: 'Oswald, sans-serif', fontWeight: 800, textTransform: 'uppercase' }
const VISTO = 'esc-tuiter-visto' // até quando eu já li (pra bolinha vermelha) — por aparelho

// 🐤 08/12: notícias do O Martelo (esc_tuiter_noticia): ranking por divisões, time embalado, batismo novo e a resenha do Diego
type NoticiaTipo = 'rivalidade' | 'quase_sobe' | 'perigo_queda' | 'campeao_div' | 'lanterna_div' | 'subiram' | 'cairam' | 'embalado' | 'batismo_novo' | 'doping' | 'resenha' | 'lider_novo' | 'entrou_g4' | 'saiu_queda'
const DIVS = ['', 'Série A', 'Série B', 'Série C', 'Série D', 'Várzea', 'Fila']
const divNome = (v: unknown) => DIVS[Number(v) || 0] || tr('divisão', 'division')
/** nome de time sem os selos/medalhas que viajam colados no nome */
const limpo = (t: string) => t.replace(/[\p{Extended_Pictographic}\u{1F3FB}-\u{1F3FF}\u200D\uFE0F\uFE0E\u2061-\u2064]/gu, '').replace(/\s+\d+º$/, '').trim()

export type TuiterItem = {
  k: string; tipo: 'manual' | 'titulo' | 'mico' | 'compra' | 'cla_novo' | 'podio' | 'cla_podio' | NoticiaTipo
  uid: string | null; nome: string; texto: string | null; dados: Record<string, unknown>; em: string
  reacoes: Record<string, number>; minhas: string[]
  /** 🎨 08/12: o tier de quem postou (dourado/prata/bege na Comunidade) */
  tier?: string | null
}

// ── quem pode ver (por enquanto só o Diego) ──
function useTuiterLiberado(): { on: boolean; uid: string | null; nome: string | null } {
  const [st, setSt] = useState<{ on: boolean; uid: string | null; nome: string | null }>({ on: TUITER_LEGENDS_GERAL, uid: null, nome: null })
  useEffect(() => {
    if (devBancada()) { setSt({ on: true, uid: 'bancada', nome: 'Neymarzetti' }); return }
    type U = { email?: string | null; id?: string; user_metadata?: { display_name?: string } } | null | undefined
    const aplica = (u: U) => setSt({ on: !!u?.id && (TUITER_LEGENDS_GERAL || (!!u.email && TUITER_TESTERS.has(u.email.toLowerCase()))), uid: u?.id ?? null, nome: u?.user_metadata?.display_name?.trim() || null })
    supabase.auth.getSession().then(({ data }) => aplica(data.session?.user), () => {})
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => aplica(s?.user))
    return () => sub.subscription.unsubscribe()
  }, [])
  return st
}

// ── sorteio preso na chave do post (todo aparelho vê a mesma torcida) ──
function semente(k: string): () => number {
  let h = 2166136261
  for (let i = 0; i < k.length; i++) { h ^= k.charCodeAt(i); h = Math.imul(h, 16777619) }
  return () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return ((h >>> 0) % 100000) / 100000 }
}
const pega = <T,>(r: () => number, l: T[]): T => l[Math.floor(r() * l.length) % l.length]

const n = (v: unknown) => (typeof v === 'number' ? v : Number(v) || 0)
const s = (v: unknown) => (typeof v === 'string' ? v : '')

const PRODUTO: Record<string, { pt: string; en: string; ico: string; cor: string }> = {
  craque: { pt: 'Agora somos ⭐ CRAQUE! Bora subir de nível.', en: 'We are ⭐ CRAQUE now! Leveling up.', ico: '⭐', cor: '#E9ECF2' },
  lenda: { pt: 'Viramos 👑 LENDA. O clube tá em outro patamar.', en: 'We became 👑 LENDA. A whole new level.', ico: '👑', cor: '#FFE27A' },
  batismo: { pt: 'Clube BATIZADO! 🖋 Escudo, mascote e manto oficiais.', en: 'Club CHRISTENED! 🖋 Official crest, mascot and kit.', ico: '🖋', cor: '#FFE27A' },
  fundador: { pt: 'Somos FUNDADORES do Leilão Legends. 🖋 História.', en: 'We are FOUNDERS of Leilão Legends. 🖋 History.', ico: '🖋', cor: '#FFD24A' },
  escudo_clube: { pt: 'Escudo novo no peito! 🛡️ Que tal?', en: 'New crest on the chest! 🛡️ Thoughts?', ico: '🛡️', cor: '#DDF2E3' },
  tema_coracao: { pt: 'Sala com a cara do time do coração ❤️', en: 'Room now in our heart club colors ❤️', ico: '❤️', cor: '#FDE3DE' },
  tema_clube: { pt: 'Tema novo na sala, com as nossas cores 🎨', en: 'New room theme in our colors 🎨', ico: '🎨', cor: '#EDE3FF' },
  manto_camisa: { pt: 'Camisa nova saindo do forno 🎽', en: 'Fresh new kit 🎽', ico: '🎽', cor: '#DDF2E3' },
  peca_presidente: { pt: 'Presidente de visual novo 🧑‍💼 Chique demais.', en: 'President got a new look 🧑‍💼', ico: '🧑‍💼', cor: '#EDE3FF' },
}

// o que o post DIZ e quem fala (o clube ou O Martelo)
function montaPost(it: TuiterItem): { autor: string; voz: 'clube' | 'martelo'; texto: string; card?: { ico: string; titulo: string; linha?: string; fundo: string; cor?: string; escudo?: string } } {
  const d = it.dados
  switch (it.tipo) {
    case 'manual': return { autor: it.nome, voz: 'clube', texto: it.texto ?? '' }
    case 'titulo': {
      const r = semente(it.k)
      const t = pega(r, [tr('É CAMPEÃO! 🏆 Obrigado, torcida!', 'CHAMPIONS! 🏆 Thank you, fans!'), tr('Taça na galeria. 🏆 Respeita!', 'Trophy in the cabinet. 🏆 Respect!'),
        tr('Ninguém segurou a gente. CAMPEÃO! 🏆', 'Nobody could stop us. CHAMPIONS! 🏆'), tr('Mais uma liga pra conta. 🏆😎', 'One more league for the books. 🏆😎')])
      const art = s(d.artilheiro) ? tr(`artilheiro: ${s(d.artilheiro)} (${n(d.gols)} ⚽)`, `top scorer: ${s(d.artilheiro)} (${n(d.gols)} ⚽)`) : ''
      return { autor: it.nome, voz: 'clube', texto: t, card: { ico: '🏆', titulo: tr(`Campeão da liga · T${n(d.temporada) || 1}`, `League champion · S${n(d.temporada) || 1}`), linha: [art, s(d.vice) ? tr(`vice: ${s(d.vice)}`, `runner-up: ${s(d.vice)}`) : ''].filter(Boolean).join(' · '), fundo: 'linear-gradient(135deg,#FFE27A,#FFC400)' } }
    }
    case 'mico': {
      const r = semente(it.k)
      return { autor: 'O Martelo', voz: 'martelo', texto: pega(r, [
        tr(`${it.nome} fechou a liga na LANTERNA. 🤡 Campeão foi o ${s(d.campeao)}.`, `${it.nome} finished LAST. 🤡 ${s(d.campeao)} took the title.`),
        tr(`Alguém avisa o ${it.nome} que a temporada acabou? Último lugar. 🔦`, `Someone tell ${it.nome} the season is over? Dead last. 🔦`),
        tr(`Lanterna da rodada: ${it.nome}. A torcida pede explicações. 🤡`, `Bottom of the table: ${it.nome}. Fans want answers. 🤡`)]),
        card: { ico: '🔦', titulo: tr('Lanterna da liga', 'Last place'), linha: tr(`campeão: ${s(d.campeao)}`, `champion: ${s(d.campeao)}`), fundo: '#FDE3DE' } }
    }
    case 'compra': {
      const p = PRODUTO[s(d.produto)] ?? { pt: 'Novidade no clube!', en: 'Club news!', ico: '✨', cor: '#fff' }
      return { autor: it.nome, voz: 'clube', texto: tr(p.pt, p.en), card: { ico: p.ico, titulo: tr('Novidade no clube', 'Club news'), linha: it.nome, fundo: p.cor } }
    }
    case 'cla_novo': return { autor: it.nome, voz: 'clube', texto: tr(`Nasce o clã ${s(d.cla)}! ⚔️ Quem vem junto?`, `Clan ${s(d.cla)} is born! ⚔️ Who's in?`), card: { ico: s(d.emblema) || '⚔️', titulo: tr('Clã novo', 'New clan'), linha: s(d.cla), fundo: '#EDE3FF' } }
    case 'podio': {
      const pos = n(d.pos), med = pos === 1 ? '🥇' : pos === 2 ? '🥈' : '🥉'
      return { autor: 'O Martelo', voz: 'martelo', texto: tr(`${med} ${it.nome} fechou a semana em ${pos}º no ranking dos técnicos, com ${n(d.titulos)} títulos.`, `${med} ${it.nome} closed the week #${pos} among managers, with ${n(d.titulos)} titles.`), card: { ico: med, titulo: tr(`Pódio da semana · ${pos}º`, `Weekly podium · #${pos}`), linha: it.nome, fundo: '#FFF7D6' } }
    }
    case 'rivalidade': {
      const r = semente(it.k), dif = n(d.ap) - n(d.bp)
      return { autor: 'O Martelo', voz: 'martelo', texto: pega(r, [tr(`Clima quente na ${divNome(d.div)}! 🔥`, `Things are heating up in the ${divNome(d.div)}! 🔥`), tr(`Briga boa pela ponta da ${divNome(d.div)}.`, `A real fight at the top of the ${divNome(d.div)}.`), tr(`Ninguém dorme na ${divNome(d.div)} essa semana.`, `Nobody sleeps in the ${divNome(d.div)} this week.`)]),
        card: { ico: '🔥', titulo: tr('Rivalidade na ponta', 'Fight for the top'), linha: `${limpo(s(d.a))} (${n(d.ap)} pts) × ${limpo(s(d.b))} (${n(d.bp)} pts) · ${dif === 0 ? tr('empatados', 'level') : tr('1 ponto de diferença', '1 point apart')}`, fundo: '#FDE2DE' } }
    }
    case 'quase_sobe': return { autor: 'O Martelo', voz: 'martelo', texto: tr(`Reta final na ${divNome(d.div)}! ⏳`, `Home stretch in the ${divNome(d.div)}! ⏳`),
      card: { ico: '⬆️', titulo: tr('Briga pra subir', 'Fight for promotion'), linha: tr(`${limpo(s(d.b))} (${n(d.bp)} pts) está colado no G4. ${limpo(s(d.a))} (${n(d.ap)} pts) segura a última vaga.`, `${limpo(s(d.b))} (${n(d.bp)} pts) is right behind the top 4. ${limpo(s(d.a))} (${n(d.ap)} pts) holds the last spot.`), fundo: '#FFF3C4' } }
    case 'perigo_queda': return { autor: 'O Martelo', voz: 'martelo', texto: tr(`Sufoco lá embaixo na ${divNome(d.div)} 😰`, `Trouble at the bottom of the ${divNome(d.div)} 😰`),
      card: { ico: '⬇️', titulo: tr('Perigo de queda', 'Relegation danger'), linha: tr(`${limpo(s(d.b))} (${n(d.bp)} pts) está na zona de queda, a ${n(d.ap) - n(d.bp)} do ${limpo(s(d.a))}.`, `${limpo(s(d.b))} (${n(d.bp)} pts) is in the drop zone, ${n(d.ap) - n(d.bp)} behind ${limpo(s(d.a))}.`), fundo: '#FDE2DE' } }
    // 🔥 09/12 (Diego: "rivalidades, entrando na zona, passando outro time… coisas emocionantes"): disputas do ranking por divisões
    case 'lider_novo': {
      const r = semente(it.k), a = limpo(s(d.a)), b = limpo(s(d.b))
      return { autor: 'O Martelo', voz: 'martelo', texto: pega(r, [
        tr(`TEMOS NOVO LÍDER! 👑 ${a} passou o ${b} e assumiu a ponta da ${divNome(d.div)}.`, `NEW LEADER! 👑 ${a} overtook ${b} at the top of the ${divNome(d.div)}.`),
        tr(`Troca de comando na ${divNome(d.div)}! 🔄 ${b} dormiu líder e acordou em 2º. Quem manda agora é o ${a}.`, `Change at the top of the ${divNome(d.div)}! 🔄 ${b} went to bed first and woke up second. ${a} rules now.`),
        tr(`${a} chegou chegando 😤 Tomou a liderança da ${divNome(d.div)} do ${b}. Vai ter resposta?`, `${a} came in hot 😤 Took the ${divNome(d.div)} lead from ${b}. Any answer?`)]),
        card: { ico: '👑', titulo: tr(`Novo líder da ${divNome(d.div)}`, `New ${divNome(d.div)} leader`), linha: `${a} (${n(d.ap)} pts) × ${b} (${n(d.bp)} pts)`, fundo: 'linear-gradient(135deg,#FFE27A,#FFC400)' } }
    }
    case 'entrou_g4': {
      const r = semente(it.k), a = limpo(s(d.a)), b = limpo(s(d.b)), serieA = n(d.div) === 1, fila = n(d.div) === 6
      const zona = serieA ? tr('zona dos prêmios', 'prize zone') : fila ? tr('vaga pra Várzea', 'Amateur spot') : tr('zona de acesso', 'promotion zone')
      return { autor: 'O Martelo', voz: 'martelo', texto: pega(r, [
        tr(`${a} entrou na ${zona} da ${divNome(d.div)}! ⬆️ E o ${b} ficou de fora…`, `${a} broke into the ${divNome(d.div)} ${zona}! ⬆️ And ${b} got pushed out…`),
        tr(`Ultrapassagem! 🏎️ ${a} passou o ${b} e agora está no G4 da ${divNome(d.div)}.`, `Overtake! 🏎️ ${a} passed ${b} and is now top 4 in the ${divNome(d.div)}.`),
        tr(`O ${b} vacilou e o ${a} não perdoou: G4 da ${divNome(d.div)} mudou! 👀`, `${b} slipped and ${a} pounced: the ${divNome(d.div)} top 4 changed! 👀`)]),
        card: { ico: '⬆️', titulo: serieA ? tr('Entrou na zona dos prêmios', 'Into the prize zone') : fila ? tr('Na vaga pra Várzea', 'Into an Amateur spot') : tr('Entrou na zona de acesso', 'Into the promotion zone'), linha: tr(`${a} (${n(d.ap)} pts) passou ${b} (${n(d.bp)} pts)`, `${a} (${n(d.ap)} pts) passed ${b} (${n(d.bp)} pts)`), fundo: '#E1F1E5' } }
    }
    case 'saiu_queda': {
      const r = semente(it.k), a = limpo(s(d.a)), b = limpo(s(d.b))
      return { autor: 'O Martelo', voz: 'martelo', texto: pega(r, [
        tr(`Respira, torcida do ${a}! 😮‍💨 Saiu da zona de queda da ${divNome(d.div)} e quem entrou foi o ${b}.`, `Breathe, ${a} fans! 😮‍💨 Out of the ${divNome(d.div)} drop zone, and ${b} went in.`),
        tr(`Batata quente na ${divNome(d.div)}! 🥔🔥 ${a} escapou e jogou o ${b} na zona de queda.`, `Hot potato in the ${divNome(d.div)}! 🥔🔥 ${a} escaped and dropped ${b} into the drop zone.`),
        tr(`${b}, acende a luz vermelha 🚨 O ${a} passou e agora é você quem está na zona de queda da ${divNome(d.div)}.`, `${b}, red light on 🚨 ${a} got past you and now you're in the ${divNome(d.div)} drop zone.`)]),
        card: { ico: '🚨', titulo: tr('Zona de queda mudou', 'Drop zone shake-up'), linha: tr(`${a} (${n(d.ap)} pts) escapou · ${b} (${n(d.bp)} pts) entrou`, `${a} (${n(d.ap)} pts) escaped · ${b} (${n(d.bp)} pts) went in`), fundo: '#FDE3DE' } }
    }
    case 'campeao_div': return { autor: 'O Martelo', voz: 'martelo', texto: tr(`É CAMPEÃO! 🏆 ${limpo(it.nome)} fechou a semana no topo.`, `CHAMPIONS! 🏆 ${limpo(it.nome)} closed the week on top.`),
      card: { ico: '🏆', titulo: tr(`Campeão da ${divNome(d.div)}`, `${divNome(d.div)} champion`), linha: tr(`${limpo(it.nome)} · ${n(d.pts)} pts`, `${limpo(it.nome)} · ${n(d.pts)} pts`), fundo: 'linear-gradient(135deg,#FFE27A,#FFC400)' } }
    case 'lanterna_div': return { autor: 'O Martelo', voz: 'martelo', texto: tr(`${limpo(it.nome)} fechou a semana na lanterna. A torcida pede paciência 🔦`, `${limpo(it.nome)} finished the week dead last. Fans ask for patience 🔦`),
      card: { ico: '🔦', titulo: tr(`Lanterna da ${divNome(d.div)}`, `${divNome(d.div)} last place`), linha: `${limpo(it.nome)} · ${n(d.pts)} pts`, fundo: '#EBE3FF' } }
    case 'subiram': case 'cairam': {
      const times = (Array.isArray(d.times) ? d.times as unknown[] : []).map(x => limpo(String(x))).join(', ')
      const sobe = it.tipo === 'subiram'
      return { autor: 'O Martelo', voz: 'martelo', texto: sobe ? tr('Semana fechada: tem time novo subindo! 🎉', 'Week closed: new teams going up! 🎉') : tr('Semana fechada, e não foi boa pra todo mundo 😬', 'Week closed, and not everyone is happy 😬'),
        card: { ico: sobe ? '⬆️' : '⬇️', titulo: sobe ? tr(`Subiram da ${divNome(d.div)}`, `Promoted from the ${divNome(d.div)}`) : tr(`Caíram da ${divNome(d.div)}`, `Relegated from the ${divNome(d.div)}`), linha: times, fundo: sobe ? '#E1F1E5' : '#FDE2DE' } }
    }
    case 'embalado': return { autor: 'O Martelo', voz: 'martelo', texto: tr('Alguém segura esse time! 🔥', 'Someone stop this team! 🔥'),
      card: { ico: '🔥', titulo: tr('Embalado', 'On fire'), linha: tr(`${limpo(it.nome)} já ganhou ${n(d.titulos)} títulos hoje`, `${limpo(it.nome)} has won ${n(d.titulos)} titles today`), fundo: '#E1F1E5' } }
    case 'batismo_novo': return { autor: 'O Martelo', voz: 'martelo', texto: tr('Chegou clube batizado no Leilão Legends! 🖋️', 'A new named club just arrived in Leilão Legends! 🖋️'),
      card: { ico: '🖋️', titulo: tr('Batismo novo', 'New named club'), linha: limpo(it.nome), fundo: '#FFF3C4', escudo: it.nome } }
    case 'doping': return { autor: 'O Martelo', voz: 'martelo', texto: tr('Escândalo nos bastidores! 🧪', 'Backstage scandal! 🧪'),
      card: { ico: '🧪', titulo: tr('Pego no doping', 'Caught doping'), linha: (s(d.texto) ? s(d.texto) + ' ' : '') + tr(`Um jogador de um clube da ${divNome(d.div)} foi pego no exame.${n(d.pontos) ? ` O clube perdeu ${n(d.pontos)} pontos.` : ''} O Martelo não revela o nome… por enquanto 🤐`, `A player from a ${divNome(d.div)} club failed the test.${n(d.pontos) ? ` The club lost ${n(d.pontos)} points.` : ''} O Martelo won’t say who… yet 🤐`), fundo: '#2b2b2b', cor: '#F4ECD6' } }
    case 'resenha': return { autor: 'O Martelo', voz: 'martelo', texto: tr('Resenha de bastidor 🤫', 'Backstage gossip 🤫'),
      card: { ico: '🤫', titulo: tr('Bastidores', 'Backstage'), linha: (s(d.texto) || '') + (n(d.pontos) ? tr(` O clube perdeu ${n(d.pontos)} pontos.`, ` The club lost ${n(d.pontos)} points.`) : '') + (d.div ? tr(` (${divNome(d.div)})`, ` (${divNome(d.div)})`) : ''), fundo: '#2b2b2b', cor: '#F4ECD6' } }
    case 'cla_podio': {
      const pos = n(d.pos), med = pos === 1 ? '🥇' : pos === 2 ? '🥈' : '🥉'
      return { autor: 'O Martelo', voz: 'martelo', texto: tr(`${med} O clã ${it.nome} terminou a semana em ${pos}º (${n(d.titulos)} títulos). ⚔️`, `${med} Clan ${it.nome} finished the week #${pos} (${n(d.titulos)} titles). ⚔️`), card: { ico: s(d.emblema) || '⚔️', titulo: tr(`Clãs da semana · ${pos}º`, `Clans of the week · #${pos}`), linha: it.nome, fundo: '#EDE3FF' } }
    }
  }
}

// ── 🤖 TORCIDA BOT: as frases e as personas moram em `tuiter-torcida.ts` ──
function grupoDe(it: TuiterItem): GrupoPost {
  switch (it.tipo) {
    case 'titulo': case 'campeao_div': case 'embalado': return 'titulo'
    case 'mico': case 'lanterna_div': return 'mico'
    case 'compra': case 'batismo_novo': return 'compra'
    case 'cla_novo': case 'cla_podio': return 'cla'
    case 'podio': return 'podio'
    case 'rivalidade': case 'quase_sobe': case 'perigo_queda': case 'subiram': case 'cairam': case 'lider_novo': case 'entrou_g4': case 'saiu_queda': return 'tabela'
    case 'doping': case 'resenha': return 'doping'
    default: return 'manual'
  }
}
function dadosDe(it: TuiterItem): Record<string, string> {
  const d = it.dados, txt = (v: unknown) => (v === null || v === undefined || v === '' ? '' : String(v))
  const times = Array.isArray(d.times) ? (d.times as unknown[]).map(String) : []
  const clube = limpo(it.tipo === 'quase_sobe' || it.tipo === 'perigo_queda' ? txt(d.b) : it.tipo === 'rivalidade' || it.tipo === 'lider_novo' || it.tipo === 'entrou_g4' || it.tipo === 'saiu_queda' ? txt(d.a) : times[0] || it.nome)
  return { clube, div: d.div ? divNome(d.div) : '', art: txt(d.artilheiro), gols: txt(d.gols), vice: txt(d.vice), campeao: txt(d.campeao), temp: txt(d.temporada), cla: txt(d.cla) || (it.tipo === 'cla_podio' ? it.nome : ''), pos: txt(d.pos), tit: txt(d.titulos) }
}
function comentariosDe(it: TuiterItem, rivalUid: string | null, meuClube: string | null, ateTres = false): Comentario[] {
  return torcidaDoPost({ k: it.k, grupo: grupoDe(it), dados: dadosDe(it), ehDoMeuRival: !!rivalUid && it.uid === rivalUid, meuClube, tr, ateTres })
}

function quando(iso: string): string {
  const min = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 60000))
  if (min < 1) return tr('agora', 'now')
  if (min < 60) return `${min}min`
  const h = Math.round(min / 60)
  return h < 24 ? `${h}h` : `${Math.round(h / 24)}d`
}

// ── leitura (só com o celular aberto) ──
// 🧪 bancada: `localStorage['esc-tuiter-dev']='1'` liga sem conta e lê `window.__tuiterFake` (nunca toca o banco)
const devBancada = (): boolean => { try { return localStorage.getItem('esc-tuiter-dev') === '1' } catch { return false } }
async function lerFeed(): Promise<TuiterItem[] | null> {
  if (devBancada()) return ((window as unknown as { __tuiterFake?: TuiterItem[] }).__tuiterFake) ?? []
  const { data, error } = await supabase.rpc('esc_tuiter_feed')
  return error || !Array.isArray(data) ? null : (data as TuiterItem[])
}

const EMOJIS = ['❤️', '🔁', '🔥', '🤡', '💸'] as const

function Avatar({ it, size }: { it: TuiterItem; size: number }) {
  const p = montaPost(it)
  const base: CSSProperties = { width: size, height: size, flex: 'none', borderRadius: '50%', border: `2.5px solid ${INK}`, background: '#fff', display: 'grid', placeItems: 'center', overflow: 'hidden' }
  if (p.voz === 'martelo') return <span style={{ ...base, fontSize: size * .5 }}>🔨</span>
  return <span style={base}><Escudo nome={it.nome} size={size - 10} /></span>
}

function Post({ it, rivalUid, meuClube, aberto, onAbrir, onReagir }: { it: TuiterItem; rivalUid: string | null; meuClube: string | null; aberto: boolean; onAbrir: () => void; onReagir: (e: string) => void }) {
  const p = montaPost(it)
  const torcida = useMemo(() => comentariosDe(it, rivalUid, meuClube), [it, rivalUid, meuClube])
  const qtdTorcida = torcida.length
  const rival = !!rivalUid && it.uid === rivalUid && p.voz === 'clube'
  return (
    <div style={{ borderBottom: '2px solid #eee', background: aberto ? '#FFFBEA' : '#fff' }}>
      <div style={{ display: 'flex', gap: 9, padding: '10px 12px' }}>
        <button onClick={() => { if (it.uid && p.voz === 'clube') abrePerfilSolto(it.uid) }} style={{ background: 'none', border: 0, padding: 0, alignSelf: 'flex-start', cursor: it.uid ? 'pointer' : 'default' }}><Avatar it={it} size={40} /></button>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 13.5, lineHeight: 1.2 }}>
            <b>{p.autor}</b>{p.voz === 'martelo' && <span title="oficial" style={{ marginLeft: 4, display: 'inline-block', background: GOLD, border: '1.5px solid #000', borderRadius: '50%', width: 14, height: 14, fontSize: 9, textAlign: 'center', lineHeight: '13px' }}>✓</span>}
            {rival && <span style={{ marginLeft: 5, fontSize: 10.5, fontWeight: 900, color: '#fff', background: '#E8503A', borderRadius: 6, padding: '1px 5px' }}>🔥 {tr('SEU RIVAL', 'YOUR RIVAL')}</span>}
            <span style={{ color: '#888', fontWeight: 600 }}> · {quando(it.em)}</span>
          </div>
          <div onClick={onAbrir} style={{ fontSize: 14, margin: '3px 0 6px', lineHeight: 1.35, cursor: 'pointer', overflowWrap: 'anywhere' }}>{p.texto}</div>
          {p.card && <div onClick={onAbrir} style={{ border: `2.5px solid ${INK}`, borderRadius: 12, padding: '7px 10px', marginBottom: 7, boxShadow: '3px 3px 0 #000', fontSize: 12.5, background: p.card.fundo, cursor: 'pointer' }}>
            <span style={{ ...OSW, fontSize: 14 }}>{p.card.ico} {p.card.titulo}</span>{p.card.linha && <div style={{ fontWeight: 700 }}>{p.card.linha}</div>}
          </div>}
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, fontWeight: 800, color: '#555' }}>
            <button onClick={onAbrir} style={{ background: 'none', border: 0, padding: 0, font: 'inherit', color: 'inherit', cursor: 'pointer' }}>💬 {qtdTorcida}</button>
            {EMOJIS.map(e => {
              const mine = it.minhas.includes(e)
              return <button key={e} onClick={() => onReagir(e)} style={{ background: mine ? '#FFF1B8' : 'none', border: mine ? `1.5px solid ${INK}` : '1.5px solid transparent', borderRadius: 8, padding: '0 4px', font: 'inherit', color: 'inherit', cursor: 'pointer' }}>{e} {it.reacoes[e] ?? 0}</button>
            })}
          </div>
        </div>
      </div>
      {aberto && <div style={{ paddingBottom: 6 }}>
        <div style={{ ...OSW, fontSize: 11.5, color: '#666', padding: '2px 12px 4px 61px' }}>🤖 {tr('Torcida (comentários automáticos)', 'Fans (automatic comments)')}</div>
        {torcida.map((c, i) => { const v = PERSONA_VISUAL[c.persona]; return <div key={i} style={{ display: 'flex', gap: 7, padding: '5px 12px 5px 61px', fontSize: 12.5 }}>
          <span style={{ width: 26, height: 26, flex: 'none', borderRadius: '50%', border: `2px solid ${INK}`, display: 'grid', placeItems: 'center', fontSize: 13, background: '#fff' }}>{v.ico}</span>
          <div><b>@{c.bot}</b> <span style={{ fontSize: 9.5, fontWeight: 900, background: '#eee', borderRadius: 5, padding: '0 4px', color: '#555' }}>BOT</span> <span style={{ fontSize: 10, fontWeight: 900, color: v.cor }}>{tr(v.pt, v.en)}</span><br />{c.texto}</div>
        </div> })}
      </div>}
    </div>
  )
}

function Escrever({ onPostou }: { onPostou: () => void }) {
  const [t, setT] = useState('')
  const [msg, setMsg] = useState<string | null>(null)
  const [ocupado, setOcupado] = useState(false)
  const enviar = async () => {
    if (!t.trim() || ocupado) return
    setOcupado(true); setMsg(null)
    const { data, error } = await supabase.rpc('esc_tuitar_legends', { p_texto: t })
    setOcupado(false)
    const erro = error ? 'rede' : (data as { erro?: string } | null)?.erro
    if (!erro) { setT(''); onPostou(); return }
    setMsg(erro === 'calma' ? tr('Calma! Dá pra postar 1 vez a cada 5 minutos.', 'Easy! One post every 5 minutes.')
      : erro === 'link' ? tr('Sem link no post.', 'No links allowed.')
      : erro === 'palavrao' ? tr('Opa, esse texto não passa. Tira o palavrão.', 'That text isn’t allowed. Remove the swearing.')
      : erro === 'tamanho' ? tr('Até 120 letras.', 'Up to 120 characters.')
      : tr('Não deu pra postar agora. Tenta de novo.', 'Couldn’t post now. Try again.'))
  }
  return (
    <div style={{ padding: '8px 10px', borderBottom: '2px solid #eee' }}>
      <div style={{ display: 'flex', gap: 7, alignItems: 'center' }}>
        <input value={t} maxLength={120} onChange={e => setT(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') void enviar() }}
          placeholder={tr('O que rola no seu clube?', 'What’s up at your club?')}
          style={{ flex: 1, minWidth: 0, border: `2px solid ${INK}`, borderRadius: 10, padding: '7px 9px', fontSize: 13.5, fontFamily: 'inherit' }} />
        <button disabled={ocupado || !t.trim()} onClick={() => void enviar()} style={{ border: `2.5px solid ${INK}`, borderRadius: 10, background: GOLD, boxShadow: '2px 2px 0 #000', fontWeight: 900, fontSize: 12.5, padding: '6px 10px', opacity: ocupado || !t.trim() ? .55 : 1, cursor: 'pointer' }}>{tr('Postar', 'Post')}</button>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10.5, color: '#888', marginTop: 3, fontWeight: 700 }}>
        <span style={{ color: msg ? RED : '#888' }}>{msg ?? tr('Sem link e sem palavrão · 1 post a cada 5 min', 'No links or swearing · 1 post every 5 min')}</span><span>{t.length}/120</span>
      </div>
    </div>
  )
}

function App({ onFechar, meuUid, meuClube }: { onFechar: () => void; meuUid: string; meuClube: string | null }) {
  const [aba, setAba] = useState<'todos' | 'amigos'>('todos')
  const [itens, setItens] = useState<TuiterItem[] | null | 'erro'>(null)
  const [aberto, setAberto] = useState<string | null>(null)
  const [amigos, setAmigos] = useState<Set<string> | null>(null)
  const rival = useMeuRival()
  const carrega = useCallback(() => { lerFeed().then(f => { setItens(f ?? 'erro'); if (f?.[0]) { try { localStorage.setItem(VISTO, f[0].em) } catch { /* sem aparelho */ } } }, () => setItens('erro')) }, [])
  useEffect(() => {
    carrega()
    const id = window.setInterval(() => { if (!document.hidden) carrega() }, 60_000)
    return () => window.clearInterval(id)
  }, [carrega])
  useEffect(() => {
    if (aba !== 'amigos' || amigos) return
    supabase.rpc('esc_amigos_lista').then(({ data }) => setAmigos(new Set(((data ?? []) as { outro: string; relacao: string }[]).filter(x => x.relacao === 'aceito').map(x => x.outro))), () => setAmigos(new Set()))
  }, [aba, amigos])
  const reagir = async (it: TuiterItem, e: string) => {
    // otimista: muda na hora; o banco confirma
    setItens(l => Array.isArray(l) ? l.map(x => x.k !== it.k ? x : { ...x, minhas: x.minhas.includes(e) ? x.minhas.filter(m => m !== e) : [...x.minhas, e], reacoes: { ...x.reacoes, [e]: Math.max(0, (x.reacoes[e] ?? 0) + (x.minhas.includes(e) ? -1 : 1)) } }) : l)
    await supabase.rpc('esc_tuiter_reagir', { p_post: it.k, p_emoji: e }).then(() => {}, () => {})
  }
  const lista = Array.isArray(itens) ? (aba === 'todos' ? itens : itens.filter(x => x.uid && (x.uid === meuUid || amigos?.has(x.uid)))) : []
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#fff', color: INK, fontFamily: 'Nunito, system-ui, sans-serif' }}>
      <div style={{ background: INK, padding: '26px 12px 9px', display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{ fontSize: 20 }}>🐤</span><span style={{ ...OSW, color: GOLD, fontSize: 18 }}>Tuiter Legends</span>
        <button onClick={onFechar} aria-label={tr('Fechar', 'Close')} style={{ marginLeft: 'auto', background: '#fff', border: `2px solid ${GOLD}`, borderRadius: '50%', width: 28, height: 28, fontWeight: 900, cursor: 'pointer' }}>✕</button>
      </div>
      <div style={{ display: 'flex', borderBottom: '2px solid #eee' }}>
        {(['todos', 'amigos'] as const).map(a => <button key={a} onClick={() => setAba(a)} style={{ flex: 1, background: 'none', border: 0, borderBottom: aba === a ? `3px solid ${GOLD}` : '3px solid transparent', padding: '8px 0', fontWeight: 900, fontSize: 13, color: aba === a ? INK : '#888', cursor: 'pointer' }}>{a === 'todos' ? tr('Todos', 'All') : `👥 ${tr('Amigos', 'Friends')}`}</button>)}
      </div>
      <Escrever onPostou={carrega} />
      <div style={{ flex: 1, overflowY: 'auto' }}>
        {itens === null && <p style={{ textAlign: 'center', padding: 20, color: '#888', fontWeight: 700 }}>{tr('Carregando…', 'Loading…')}</p>}
        {itens === 'erro' && <p style={{ textAlign: 'center', padding: 20, color: RED, fontWeight: 700 }}>{tr('Não deu pra carregar agora.', 'Couldn’t load right now.')} <button onClick={carrega} style={{ fontWeight: 900 }}>{tr('Tentar de novo', 'Try again')}</button></p>}
        {Array.isArray(itens) && !lista.length && <p style={{ textAlign: 'center', padding: 20, color: '#888', fontWeight: 700 }}>{aba === 'amigos' ? tr('Seus amigos ainda não postaram nada por aqui.', 'Your friends haven’t posted yet.') : tr('Nada por aqui ainda.', 'Nothing here yet.')}</p>}
        {lista.map(it => <Post key={it.k} it={it} rivalUid={rival?.uid ?? null} meuClube={meuClube} aberto={aberto === it.k} onAbrir={() => setAberto(a => a === it.k ? null : it.k)} onReagir={e => void reagir(it, e)} />)}
      </div>
    </div>
  )
}

// ── 📱 o celular do presidente: botão no canto + celular que sobe com o app ──
const TELAS_COM_CELULAR = new Set(['intro', 'lobby', 'setup', 'end', 'album', 'ranking'])
export function CelularTuiter({ tela }: { tela: string }) {
  const { on, uid, nome } = useTuiterLiberado()
  const [aberto, setAberto] = useState(false)
  const [novos, setNovos] = useState(0)
  const largo = useLargura() >= 900
  const ultimo = useRef(0)
  // 🔴 bolinha: confere a cada 5 min (só com a aba visível e o celular fechado)
  useEffect(() => {
    if (!on || aberto) return
    const confere = () => {
      if (document.hidden || Date.now() - ultimo.current < 4 * 60_000) return
      ultimo.current = Date.now()
      let visto = ''; try { visto = localStorage.getItem(VISTO) || '' } catch { /* sem aparelho */ }
      if (devBancada()) { lerFeed().then(f => setNovos((f ?? []).filter(x => Date.parse(x.em) > (Date.parse(visto) || 0)).length), () => {}); return }
      // só o NÚMERO (poucos bytes) — o feed inteiro só desce com o celular aberto
      supabase.rpc('esc_tuiter_novos', { p_desde: visto || new Date(Date.now() - 12 * 3600_000).toISOString() }).then(({ data, error }) => { if (!error && typeof data === 'number') setNovos(data) }, () => {})
    }
    confere()
    const id = window.setInterval(confere, 5 * 60_000)
    return () => window.clearInterval(id)
  }, [on, aberto])
  if (!on || !uid || !TELAS_COM_CELULAR.has(tela)) return null
  const tamPhone: CSSProperties = largo ? { right: 24, bottom: 20, width: 340, height: 'min(680px, calc(100vh - 40px))' } : { left: '50%', transform: 'translateX(-50%)', bottom: 10, width: 'min(360px, calc(100vw - 24px))', height: 'min(700px, calc(100vh - 24px))' }
  return createPortal(<>
    {!aberto && <button onClick={() => { setAberto(true); setNovos(0) }} aria-label="Tuiter Legends"
      style={{ position: 'fixed', right: 14, bottom: 18, zIndex: 9000, width: 58, height: 58, borderRadius: 17, background: INK, border: `3px solid ${GOLD}`, boxShadow: '4px 4px 0 #000', fontSize: 27, cursor: 'pointer', display: 'grid', placeItems: 'center' }}>
      📱{novos > 0 && <span style={{ position: 'absolute', top: -8, right: -8, background: '#E8503A', color: '#fff', borderRadius: 999, fontSize: 11.5, fontWeight: 900, padding: '1px 6px', border: '2px solid #000' }}>{novos > 9 ? '9+' : novos}</span>}
    </button>}
    {aberto && <>
      {!largo && <div onClick={() => setAberto(false)} style={{ position: 'fixed', inset: 0, background: 'rgba(12,12,12,.55)', zIndex: 9000 }} />}
      <div style={{ position: 'fixed', zIndex: 9001, background: INK, borderRadius: 34, padding: 9, boxShadow: '6px 6px 0 #000', border: '3px solid #333', ...tamPhone }}>
        <div style={{ position: 'absolute', left: '50%', transform: 'translateX(-50%)', top: 9, width: 84, height: 16, background: INK, borderRadius: '0 0 11px 11px', zIndex: 2 }} />
        <div style={{ borderRadius: 26, overflow: 'hidden', height: '100%' }}><App onFechar={() => setAberto(false)} meuUid={uid} meuClube={nome} /></div>
      </div>
    </>}
  </>, document.body)
}

function useLargura(): number {
  const [w, setW] = useState(() => (typeof window === 'undefined' ? 400 : window.innerWidth))
  useEffect(() => { const h = () => setW(window.innerWidth); window.addEventListener('resize', h); return () => window.removeEventListener('resize', h) }, [])
  return w
}

// ─── 🐤 TUITER NA COMUNIDADE (08/12) ───────────────────────────────────────────────────────────────────────────────
// Diego, mockup `scripts/mockups/tuiter-comunidade.png` ("sim"): a aba Batismo da Comunidade das salas online vira o Tuiter.
// Cor do tuíte = a do PLANO de quem escreveu (👑 Lenda/🖋 Batismo/Fundador dourado · ⭐ Craque prata · sem plano creme) e a notícia
// do O Martelo vem em branco. Cada post leva de 0 a 3 comentários da torcida (sorteados pela chave: todos veem os mesmos).
// 🔒 Só Diego + Futpoint por enquanto (`TUITER_COMUNIDADE_GERAL = true` libera). O feed só desce com a aba NA TELA (a cada 60 s).
export const TUITER_COMUNIDADE_GERAL = false
const TUITER_COMUNIDADE_TESTERS = new Set(['diego.c.fonseca@gmail.com', 'gfpicolo13@gmail.com'])
export function useTuiterComunidade(): boolean {
  const [on, setOn] = useState(TUITER_COMUNIDADE_GERAL)
  useEffect(() => {
    if (TUITER_COMUNIDADE_GERAL) return
    if (devBancada()) { setOn(true); return }
    const aplica = (email?: string | null) => setOn(!!email && TUITER_COMUNIDADE_TESTERS.has(email.toLowerCase()))
    supabase.auth.getSession().then(({ data }) => aplica(data.session?.user?.email), () => {})
    const { data: sub } = supabase.auth.onAuthStateChange((_e, ses) => aplica(ses?.user?.email))
    return () => sub.subscription.unsubscribe()
  }, [])
  return on
}

const FUNDO_TIER: Record<string, string> = {
  ouro: 'linear-gradient(135deg,#FFE27A,#FFC400 60%,#F2B200)',
  prata: 'linear-gradient(135deg,#F2F2F2,#C9CED6 60%,#AEB4BE)',
  roxo: 'linear-gradient(135deg,#E4D6FB,#C9A9FF 60%,#A98BE0)',
  verde: 'linear-gradient(135deg,#D6F5DE,#8FE0A8 60%,#5FC583)',
}
const SELO_TIER: Record<string, { pt: string; en: string; bg: string }> = {
  ouro: { pt: '👑 Lenda', en: '👑 Legend', bg: '#FFC400' }, prata: { pt: '⭐ Craque', en: '⭐ Star', bg: '#DDE1E7' },
}

function PostCom({ it, aberto, onAbrir, onReagir, meuClube, rivalUid }: { it: TuiterItem; aberto: boolean; onAbrir: () => void; onReagir: (e: string) => void; meuClube: string | null; rivalUid: string | null }) {
  const p = montaPost(it)
  const torcida = useMemo(() => comentariosDe(it, rivalUid, meuClube, true), [it, rivalUid, meuClube])
  const tier = p.voz === 'clube' ? (it.tier ?? '') : ''
  const fundo = p.voz === 'martelo' ? '#fff' : FUNDO_TIER[tier] ?? '#F4ECD6'
  const selo = SELO_TIER[tier]
  return (
    <div style={{ background: fundo, color: INK, border: `3px solid ${INK}`, borderRadius: 12, boxShadow: '3px 3px 0 #000', padding: '10px 11px', marginBottom: 9 }}>
      <div style={{ display: 'flex', gap: 9 }}>
        <button onClick={() => { if (it.uid && p.voz === 'clube') abrePerfilSolto(it.uid) }} style={{ background: 'none', border: 0, padding: 0, alignSelf: 'flex-start', cursor: it.uid && p.voz === 'clube' ? 'pointer' : 'default' }}>
          {p.voz === 'martelo' ? <span style={{ width: 40, height: 40, borderRadius: '50%', border: `3px solid ${INK}`, background: GOLD, display: 'grid', placeItems: 'center', fontSize: 19 }}>🔨</span> : <Avatar it={it} size={40} />}
        </button>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 13.5, lineHeight: 1.25 }}>
            <b>{p.voz === 'clube' ? limpo(p.autor) : p.autor}</b>
            {p.voz === 'martelo' && <span style={{ ...OSW, fontSize: 10, background: INK, color: GOLD, border: '2px solid #000', borderRadius: 6, padding: '1px 6px', marginLeft: 5 }}>{tr('Automático', 'Auto')}</span>}
            {selo && <span style={{ ...OSW, fontSize: 10, background: selo.bg, border: '2px solid #000', borderRadius: 6, padding: '1px 6px', marginLeft: 5 }}>{tr(selo.pt, selo.en)}</span>}
            <span style={{ color: '#55594c', fontWeight: 600, fontSize: 12 }}> · {quando(it.em)}</span>
          </div>
          {p.texto && <div onClick={onAbrir} style={{ fontSize: 13.5, margin: '3px 0 4px', lineHeight: 1.4, overflowWrap: 'anywhere', cursor: 'pointer' }}>{p.texto}</div>}
          {p.card && <div onClick={onAbrir} style={{ border: `2px solid ${INK}`, borderRadius: 9, padding: '6px 9px', margin: '4px 0', fontSize: 12.5, background: p.card.fundo, color: p.card.cor ?? INK, cursor: 'pointer', display: 'flex', gap: 8, alignItems: 'center' }}>
            {p.card.escudo && <Escudo nome={p.card.escudo} size={38} />}
            <div style={{ minWidth: 0 }}><b style={{ ...OSW, fontSize: 14, display: 'block' }}>{p.card.ico} {p.card.titulo}</b>{p.card.linha && <span style={{ fontWeight: 600, overflowWrap: 'anywhere' }}>{p.card.linha}</span>}</div>
          </div>}
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', fontSize: 12, fontWeight: 800, color: '#333', marginTop: 4 }}>
            {torcida.length > 0 && <button onClick={onAbrir} style={{ background: 'none', border: 0, padding: 0, font: 'inherit', color: 'inherit', cursor: 'pointer' }}>💬 {torcida.length}</button>}
            {(['❤️', '🔁', '🤡'] as const).map(e => {
              const mine = it.minhas.includes(e)
              return <button key={e} onClick={() => onReagir(e)} style={{ background: mine ? '#FFF1B8' : 'none', border: mine ? `1.5px solid ${INK}` : '1.5px solid transparent', borderRadius: 8, padding: '0 4px', font: 'inherit', color: 'inherit', cursor: 'pointer' }}>{e} {it.reacoes[e] ?? 0}</button>
            })}
          </div>
          {aberto && torcida.length > 0 && <div style={{ marginTop: 6, borderTop: '2px dashed rgba(0,0,0,.25)', paddingTop: 5 }}>
            {torcida.map((c, i) => { const v = PERSONA_VISUAL[c.persona]; return <div key={i} style={{ display: 'flex', gap: 7, padding: '4px 0', fontSize: 12.5 }}>
              <span style={{ width: 26, height: 26, flex: 'none', borderRadius: '50%', border: `2px solid ${INK}`, display: 'grid', placeItems: 'center', fontSize: 13, background: '#fff' }}>{v.ico}</span>
              <div><b>@{c.bot}</b> <span style={{ fontSize: 9.5, fontWeight: 900, background: '#eee', borderRadius: 5, padding: '0 4px', color: '#555' }}>BOT</span> <span style={{ fontSize: 10, fontWeight: 900, color: v.cor }}>{tr(v.pt, v.en)}</span><br />{c.texto}</div>
            </div> })}
          </div>}
        </div>
      </div>
    </div>
  )
}

export function TuiterComunidade({ visivel }: { visivel: boolean }) {
  const [filtro, setFiltro] = useState<'tudo' | 'galera' | 'martelo' | 'amigos'>('tudo')
  const [itens, setItens] = useState<TuiterItem[] | null | 'erro'>(null)
  const [aberto, setAberto] = useState<string | null>(null)
  const [amigos, setAmigos] = useState<Set<string> | null>(null)
  const [eu, setEu] = useState<{ uid: string | null; nome: string | null }>({ uid: null, nome: null })
  const [t, setT] = useState('')
  const [msg, setMsg] = useState<string | null>(null)
  const [ocupado, setOcupado] = useState(false)
  const rival = useMeuRival()
  useEffect(() => { supabase.auth.getSession().then(({ data }) => { const u = data.session?.user; setEu({ uid: u?.id ?? null, nome: u?.user_metadata?.display_name?.trim() || null }) }, () => {}) }, [])
  const carrega = useCallback(() => { lerFeed().then(f => setItens(f ?? 'erro'), () => setItens('erro')) }, [])
  useEffect(() => {
    if (!visivel) return
    carrega()
    const id = window.setInterval(() => { if (!document.hidden) carrega() }, 60_000)
    return () => window.clearInterval(id)
  }, [visivel, carrega])
  useEffect(() => {
    if (filtro !== 'amigos' || amigos) return
    supabase.rpc('esc_amigos_lista').then(({ data }) => setAmigos(new Set(((data ?? []) as { outro: string; relacao: string }[]).filter(x => x.relacao === 'aceito').map(x => x.outro))), () => setAmigos(new Set()))
  }, [filtro, amigos])
  const reagir = async (it: TuiterItem, e: string) => {
    setItens(l => Array.isArray(l) ? l.map(x => x.k !== it.k ? x : { ...x, minhas: x.minhas.includes(e) ? x.minhas.filter(m => m !== e) : [...x.minhas, e], reacoes: { ...x.reacoes, [e]: Math.max(0, (x.reacoes[e] ?? 0) + (x.minhas.includes(e) ? -1 : 1)) } }) : l)
    await supabase.rpc('esc_tuiter_reagir', { p_post: it.k, p_emoji: e }).then(() => {}, () => {})
  }
  const enviar = async () => {
    if (!t.trim() || ocupado) return
    setOcupado(true); setMsg(null)
    const { data, error } = await supabase.rpc('esc_tuitar_legends', { p_texto: t })
    setOcupado(false)
    const erro = error ? 'rede' : (data as { erro?: string } | null)?.erro
    if (!erro) { setT(''); carrega(); return }
    setMsg(erro === 'calma' ? tr('Calma! Dá pra tuitar 1 vez a cada 5 minutos.', 'Easy! One post every 5 minutes.')
      : erro === 'link' ? tr('Sem link no tuíte.', 'No links allowed.')
      : erro === 'palavrao' ? tr('Opa, esse texto não passa. Tira o palavrão.', 'That text isn’t allowed. Remove the swearing.')
      : erro === 'sem_login' ? tr('Entre na sua conta pra tuitar.', 'Sign in to post.')
      : erro === 'tamanho' ? tr('Até 120 letras.', 'Up to 120 characters.')
      : tr('Não deu pra tuitar agora. Tenta de novo.', 'Couldn’t post now. Try again.'))
  }
  const lista = Array.isArray(itens) ? itens.filter(x => {
    const voz = montaPost(x).voz
    return filtro === 'tudo' ? true : filtro === 'galera' ? x.tipo === 'manual' : filtro === 'martelo' ? voz === 'martelo' : !!x.uid && (x.uid === eu.uid || !!amigos?.has(x.uid))
  }) : []
  const FILTROS: [typeof filtro, string][] = [['tudo', tr('Tudo', 'All')], ['galera', tr('Da galera', 'From players')], ['martelo', '📰 O Martelo'], ['amigos', tr('👥 Amigos', '👥 Friends')]]
  return (
    <div style={{ background: '#191a16', borderRadius: 14, padding: 12, color: '#f4ecd6' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
        <span style={{ width: 42, height: 42, borderRadius: '50%', background: GOLD, border: '3px solid #000', display: 'grid', placeItems: 'center', fontSize: 22, flex: 'none' }}>🐤</span>
        <div><b style={{ ...OSW, fontSize: 21, color: GOLD, display: 'block', lineHeight: 1.05 }}>Tuiter Legends</b><span style={{ fontSize: 12, color: '#b8b7a6' }}>{tr('O que rola no jogo inteiro, agora', 'What’s happening across the game, right now')}</span></div>
      </div>
      <div style={{ background: '#F4ECD6', color: INK, border: '3px solid #000', borderRadius: 12, padding: 9, marginBottom: 10 }}>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <input value={t} maxLength={120} onChange={e => setT(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') void enviar() }}
            placeholder={tr('O que tá rolando no seu clube?', 'What’s up at your club?')}
            style={{ flex: 1, minWidth: 0, background: '#fff', border: `2px solid ${INK}`, borderRadius: 8, padding: '9px 10px', fontSize: 14, fontFamily: 'inherit' }} />
          <button disabled={ocupado || !t.trim()} onClick={() => void enviar()} style={{ ...OSW, fontSize: 13, background: '#1B7A3D', color: '#fff', border: '2px solid #000', borderRadius: 8, padding: '9px 12px', boxShadow: '2px 2px 0 #000', opacity: ocupado || !t.trim() ? .55 : 1, cursor: 'pointer' }}>{tr('Tuitar', 'Post')}</button>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10.5, color: msg ? RED : '#6b6a5c', marginTop: 4, fontWeight: 700 }}>
          <span>{msg ?? tr('Sem link e sem palavrão · 1 tuíte a cada 5 min', 'No links or swearing · 1 post every 5 min')}</span><span>{t.length}/120</span>
        </div>
      </div>
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 10 }}>
        {FILTROS.map(([k, l]) => <button key={k} onClick={() => setFiltro(k)} style={{ ...OSW, fontSize: 11, border: '2px solid #f4ecd6', borderRadius: 999, padding: '3px 10px', background: filtro === k ? '#f4ecd6' : 'transparent', color: filtro === k ? '#000' : '#f4ecd6', cursor: 'pointer' }}>{l}</button>)}
      </div>
      {itens === null && <p style={{ textAlign: 'center', padding: 16, color: '#b8b7a6', fontWeight: 700 }}>{tr('Carregando…', 'Loading…')}</p>}
      {itens === 'erro' && <p style={{ textAlign: 'center', padding: 16, color: '#ff9c8c', fontWeight: 700 }}>{tr('Não deu pra carregar agora.', 'Couldn’t load right now.')} <button onClick={carrega} style={{ fontWeight: 900 }}>{tr('Tentar de novo', 'Try again')}</button></p>}
      {Array.isArray(itens) && !lista.length && <p style={{ textAlign: 'center', padding: 16, color: '#b8b7a6', fontWeight: 700 }}>{filtro === 'amigos' ? tr('Seus amigos ainda não tuitaram.', 'Your friends haven’t posted yet.') : tr('Nada por aqui ainda.', 'Nothing here yet.')}</p>}
      <div style={{ maxHeight: 620, overflowY: 'auto', paddingRight: 2 }}>
        {lista.map(it => <PostCom key={it.k} it={it} aberto={aberto === it.k} onAbrir={() => setAberto(a => a === it.k ? null : it.k)} onReagir={e => void reagir(it, e)} meuClube={eu.nome} rivalUid={rival?.uid ?? null} />)}
      </div>
    </div>
  )
}
