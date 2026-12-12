import { NBA_MUNDO_TOTAL } from './data-basquete-mundo'
import { setFutsalModo } from './futsal-modo'
import { LinhaComunidadeChat } from './links-comunidade' // 📲🎮 23/11: WhatsApp + Discord no chat
import {CriacaoSala,ErroPrazoCriacao,leCriacaoPendente,gravaCriacaoPendente,limpaCriacaoPendente,novoIdCriacao} from './criacao-sala'
import {PrivateRoomChat} from './private-room-chat'
import {useOnlineRoomPresentation as useOwnerPresentation} from './presentation-release'
import {OwnerOnlineHeader,OwnerOnlineProvider,OwnerSlot,OwnerWaitingLayout} from './owner-online-visual'
import {useFootballChatDock} from './football-match-navigation'
import { useState, useEffect, useRef, useCallback, createContext, useContext } from 'react'
import { SeloCla } from './cla' // ⚔️ 21/10: clãs
import { nomeOfensivo } from './nome-ofensivo' // 🚫 21/10
import { nomeDeTime } from './nome-time' // 🔤 21/10
import { motion } from 'framer-motion'
import './online-visual.css'
import {DesktopHeader} from './desktop-layout'
import { OnlineCreateContext, OnlineCreateSection, OnlineCreateLayout } from './online-create-layout'
import { OnlineLobbyBrand, OnlineLobbyReturn, OnlineLobbyTools, OnlineRoomMain, OnlineLeagueManage, OnlineLobbyFooter } from './online-lobby-layout'
import {peekOnlineDestination,clearOnlineDestination} from './desktop-online-navigation'
import { ONLINE_VISUAL_RELEASED } from './online-release'
import type { User } from '@supabase/supabase-js'
import { supabase } from '../lib/supabase'
import { EspectadorEspera, type SalaAssistida } from './espectador-ui'
import { instrumenta, medeRecebida } from './medidor-realtime' // 📏 medidor de mensagens ao vivo (13/10)
import { nomeLivre, NOME_MSG, useMeuSocio } from './manto'
import { MASCOTES } from './mascotes'
import { MascoteAtravessa, MascoteMini } from './mascote-atravessa' // 🐊 o bicho atravessa a sala de espera também (25/09)
import { useEntradaGala, EntradaGalaShow, GalaEstilo, GalaEscudoBotao, GalaMascoteMini, clubeDaConta } from './entrada-gala' // 👑 entrada de gala do batismo (28/09)
import { useEsc, MODO_NOME, MODO_EMOJI, type EmoteEvent, EMOTE_ESPERA_MS, assentoDoCracha } from './store'
import type { WonCard } from './types'
import { BafoSala, bafoApto, type BafoLinha, type BafoSquads } from './bafo2-sala'
import { FaltamCartasBafo, carregaColecao, NEED_BAFO } from './bafo2-ui'
import { podeJogarBafo } from './bafo2'
import pacoteCampeaoArt from './img/online-pacote-v20.webp' // 🃏 o pacotinho do campeão, na explicação do Bafo
import { AdminButton, useCanCareerOnline, useIsAdmin } from './admin'
import { JanelaConta } from './conta'
import { erroSenhaNova } from './campo-senha'
import { PodioMoldura, posPodio } from './podio-semana'
import { PresidenteDaConta } from './presidente-avatar'
import { apoioSelo, stripEmoji, APOIO_PERKS, ApoioSheen, myApoioPerk, logout, carregaMedalhaDaSemana, carregaNomeFake, carregaSeloCoracao, carregaNomesSemEscudo, NomeComFake, useHasManual, useDireitos, logApoio, comCorDoNome, meuTierLegado } from './apoio'
import { ehPagante } from './saf2'
import { LimiteSalaVenda } from './limite-sala-venda'
import { assinarMensal } from './vendria-checkout'
import { LojaButton } from './loja-clube'
import { isMuted, playEntrou, playLargada } from './sound'
import { anotaTrava, anotaQueda } from './caixa-preta' // 🧾 caixa-preta da coroa: prova o que a largada decidiu
import type { ApoioPerk } from './apoio'
import type { DeckChoice as DeckCarreira } from './careeronline'
// 🌎 26/10: a sala ganha o baralho MUNDO sozinho ('world'); a carreira online continua com os dela
type DeckChoice = DeckCarreira | 'world'
import { TIMES_ELITE } from './data'
import { lerRegras, resumoRegra, RegrasDaLiga, type LigaRegras } from './ligahub' // ⚖️🏆 regras + sala de troféus moram no LigaHub agora
import { COPAS_REGIONAIS, clubesDaCopa, ehCopaRegional, type CopaRegionalId } from './copa-regional'
import { useFutsal, useKingsLiberada, useConquistasLiberado, usePregaoNovo, useViceCity, BASQUETE_LIGAS_ONLINE, BASQUETE_CARREIRA_ONLINE, useSportUnlocked } from './sport'
// 👑 13/11 (Diego: *"limite a 10… se por da Kings deixe com 10 times apenas… jogadores padrão aí tudo bem"*): a sala com o BARALHO da
// Kings tem no máximo 10 pessoas — com mais, faltava zagueiro de verdade e o jogo completava com jogador de mentira (sala FDBQPN, 16 pessoas).
// Mais nomes da Kings no baralho = sobe este número (pra 20 faltam ~53: +4 GOL, +18 ZAG, +16 MEI, +15 ATA).
const KINGS_SALA_MAX = 10
import { useLigaLiberada, useSalaElencoLiberada, useChampionsLiberada, useRegionalLiberada, useCriarSala2, useCriarPassos, usePreviewComum, useMundoLiberado, useClubesLiberado, planos2Liberado } from './sport'
// 🌍 COPA DO MUNDO ONLINE (31/08): o torneio é o MESMO da carreira — este
// arquivo só resolve várias pessoas escolhendo seleção ao mesmo tempo. A Copa
// NÃO passa pelo motor do leilão: a sala fica em `waiting` e ela é uma tela por
// cima. Tirar daqui = a sala volta a ser uma sala normal.
import { EscolhaSelecao, PainelDaCopa, CopaDaSala, FaixaCopa, EstanteDaCopa, gravaCampeaoDaCopa, montaFicha, copaPickOk, type CopaPick, type CopaFicha } from './copa-mundo-online' // 👔 Sala de Elenco / 🌎 Libertadores: modos novos, só a conta do Diego enxerga
import type { EscState, FormationKey, DuplaSeat, DuplaCat } from './types'
import { DUPLA_CATS, DUPLA_CAT_LABEL, DUPLA_CAT_ICON, duplaToggleCat, desfazParCruzado } from './types'
import { POS_LABELS } from './sportcfg'
// 🏀 19/10: nas Duplas do basquete cada metade escolhe POSIÇÕES DA NBA (o setor do motor GOL..ATA = PG..C)
const DUPLA_BB_ICON: Record<string, string> = { GOL: '🧠', LAT: '🎯', ZAG: '🦅', MEI: '💪', ATA: '🗼', MONTE: '📦' }
import { DUPLA_CONVOCA } from './dupla-copa'
import { createPortal } from 'react-dom'
import { ApoieButton } from './screens'
import { limiteCriarLigas } from './planos-regras'
import { ConfigLigaDraft } from './liga-draft-config'
import type { RegrasDraft } from './liga-draft'
/** 📋 05/11: o aviso de sim/não ("sair da 1ª liga e entrar nesta?") pro grátis. DESLIGADO a pedido do Diego (*"não faz o aviso ainda
 * não"*). A trava do banco (`esc_liga_limite_gratis`) continua: o grátis segue sem entrar numa 2ª liga do mesmo tipo e lê o recado de
 * antes (`LIGA_LIMITE`). Religar = true. */
const AVISO_TROCA_LIGA = false
import { barradoNoChat, avisoBarrado, limpaOfensa } from './chat-filtro' // 🚫 chat sem link e sem divulgação de outro jogo (07/12)
import { tr, getLang } from './lang' // 🌐 BR/EN do futebol (botão no header)
import { ChatCracha, ChatCita, ChatRespondendo, citacao, reValido, type ChatRe } from './chat-sala'
import { getSport, useSport, usePregaoAberto, useEnvelopeUnicoLiberado, useAmigos, useLigaVice, useLigaDraftLiberada, useMinhaLigaDraft, useRelampagoLiberado, useTurnoUnicoLiberado, useEuroLiberada, useAmericaLiberada, useLibertaSalaLiberada, useSuperMundialLiberado, CHAMPIONS_SALA_GERAL, useCarreiraOnline2, useCampo2DLiberado, useTroca2DSala, useSalasVisualNovo, useSalasListaNova, useSalasEsperaNova, useTelaPC, useCasaLucaLiberada } from './sport'
import { FantasyCartao } from './fantasy/fantasy-tela' // 🔨 11/12 Leilão Fantasy (teste)
import { useFantasy } from './sport'
import { Co2Painel, Co2Criar, Co2Espera, Co2Regras, Co2SuasCarreiras, type Co2LayoutProps, type Co2Criada, type Co2Cfg } from './co2-telas'
import { co2Fechar, co2DaSala, co2PodeEntrar, co2Sair, co2Excluir } from './co2'
import { montaCarry, type EntradaLiga } from './liga-draft' // 📋 Liga Draft (19/10)
import { PerfilPublico, contaValida, ComPerfil, MeusAmigos, marcaSalaEspera, useMeuRival, EVENTO_ENTRAR_SALA, EVENTO_PERFIL_ABERTO } from './amigos'
import { TemaEscudoSala, temaEscudoDaSala, temaEscudoDoAnfitriao } from './tema-escudo-sala'
import { TemaFundo, MiniTemaSala, temaValido, useTemasDaConta, releMeusTemas, type TemaSalaId } from './temas-sala' // 🎨 18/10: tema do clube na sala de espera // 👥 18/10: amigos + perfil (só a conta do Diego por enquanto) // 🏀 qual esporte a pessoa está jogando (separa as salas)
import { COMUNIDADE_LINK } from './comunidade' // 📲 comunidade do WhatsApp (11/10)
import { ConfirmaEmail } from './confirma-email' // 📱✉️ 30/10
import { registraAparelho } from './analytics'
import { VitrineSalas } from './vitrine-salas' // 🏆📊🖋️ embaixo do Atualizar lista (13/10)
import { pixel } from './pixel' // 📈 pixel da Meta (06/12)

// A Escalação usa as mesmas tabelas do Draft (game_rooms/room_players).
// Marcamos a sala como nossa via game_state.__game pra não colidir com o Draft.
const GAME_TAG = 'escalacao'
// 🏀 14/09 — SALA DE BASQUETE (BidLegends) no MESMO lobby, com uma etiqueta PRÓPRIA.
// Por que uma etiqueta em vez de um campo novo: o lobby JÁ filtra tudo por esta
// etiqueta (lista de salas abertas, sala salva, convite por link, "essa sala é de
// outro jogo"). Trocando só a etiqueta, futebol e basquete ficam separados em TODA
// parte de uma vez — sem coluna nova no banco, sem migração, e sem UMA linha a mais
// no caminho do futebol (a etiqueta dele continua 'escalacao').
const GAME_TAG_NBA = 'bidlegends'
/** etiqueta das salas do esporte em que a pessoa está agora */
function tagAtual(): string { return getSport() === 'basquete' ? GAME_TAG_NBA : GAME_TAG }
const MAX_PLAYERS = 20 // a tabela sempre tem 20 times; os que faltam viram bots
// ⭐ Só Champions: VOLTOU PRA 20 (25/09, sala 9LSKXI travou com 27 pessoas no "ENVIANDO…").
// O dono reenvia a partida INTEIRA pra cada pessoa a cada lance; com 27 isso passa do
// limite de mensagens por segundo do Realtime e as mensagens se perdem. Com 20 sempre
// funcionou. A tabela de 36 continua cheia: o que faltar entra de clube de batismo.
// 🔁 E VOLTOU PRA 36 no mesmo dia, com o conserto SÓ na sala de Champions (pedido do Diego:
// *"não quero mexer nos outros modos… estamos falando da Champions, só a alternativa"*):
// o lance do convidado vai direto pra caixa de entrada do dono (`hostInbox`) e o dono
// junta os envios de estado (`CHAMPIONS_ENVIO_MS`). Conta: numa sala de 36 isso fica bem
// abaixo do tráfego de uma sala de 20 de hoje. Se travar de novo, é só voltar este número.
const MAX_PLAYERS_CHAMPIONS = 36
// 🏆 quantas LIGAS cada pessoa pode CRIAR. Era 2; virou 5 em 29/08 a pedido do
// Diego (*"acho q pode aumentar p 5 ligas q cada um pode criar de lenda… e jogar
// pode jogar qts quiser"*). O teto existe porque liga fica de pé pra sempre —
// sem ele, uma pessoa sozinha encheria o banco de liga abandonada. Conta só as
// que a pessoa CRIOU; ENTRAR em liga dos outros não tem limite nenhum.
// ⚠️ Este teto é SÓ do Minhas Ligas. Sala rápida tem a conta dela, mais abaixo.

type Phase = 'auth' | 'menu' | 'waiting'
type AuthTab = 'login' | 'register'

interface RoomPlayer { user_id: string; manager_name: string; player_index: number; bafo?: BafoLinha | null; copa?: CopaPick | null; dupla_partner_of?: string | null; dupla_categories?: Record<string, string> | null; dupla_seek?: 'aberta' | 'privada' | null; dupla_name?: string | null; dupla_request_to?: string | null; dupla_request_at?: string | null }
// 💬 mensagem do chat da sala de espera (uid = quem mandou, pra saber o "meu")
interface LobbyMsg { id: string; uid: string; name: string; text: string; re?: ChatRe } // re = ↩ resposta (13/10)
// 🎈 reação que FLUTUA (sobe e some) na sala de espera — NÃO entra no chat.
// Chat é pra escrever; emoji/zoeira flutua por cima de tudo (inclusive do chat aberto).
interface LobbyFloat { id: string; emoji: string; text?: string; name: string; x: number }
// tier de apoio de um jogador da sala, lido pelo SELO que viaja no nome dele
// (👑 ouro · ⭐ prata · 💎 roxo · ⁣ verde — o do verde é INVISÍVEL de
// propósito, pedido do Diego 17/08: cor sem símbolo nenhum aparecendo) —
// assim TODOS veem a bolinha brilhando, não só o dono
const perkFromName = (n: string): ApoioPerk | null =>
  comCorDoNome(n.includes('👑') ? APOIO_PERKS.ouro : n.includes('⭐') ? APOIO_PERKS.prata : n.includes('💎') ? APOIO_PERKS.roxo : n.includes('⁣') ? APOIO_PERKS.verde : null, n) // 🎨 02/11: + cor adicional
type GS = EscState & { __game?: string; pregaoAberto?: boolean; formation?: FormationKey; roomName?: string; locked?: boolean; pwHash?: string; stream?: boolean; manual?: boolean; mode?: 'rapido' | 'carreira' | 'elenco' | 'liga' | 'mundo'; copaMundo?: CopaFicha; mundoNaLiga?: boolean; ligaAt?: string; ligaRegras?: unknown; ligaAdmins?: string[]; bafoSemCarta?: boolean; deck?: DeckChoice; deckSala?: DeckChoice; ligaFechada?: boolean; rivals?: number; rivalTeams?: string[]; holandes?: boolean; clubes?: boolean; liveUrl?: string; nbaTam?: 30 | 20 | 10; nbaFormato?: 'liga' | 'playoffs' }

/** 🧱🏳️📅 o nome do tipo de pacote da sala (31/10): Clubes · Seleções, e "por década" quando for */
function tipoPacote(gs: { clubes?: boolean; pacSelecao?: boolean; pacDecada?: boolean; pacConquistas?: boolean } | undefined, curto = false): string {
  if (gs?.pacConquistas) return tr('📜 Currículo', '📜 Track Record') // 🏅 25/11
  const base = gs?.pacSelecao ? tr('🏳️ Seleções', '🏳️ Nations') : tr('🧱 Clubes', '🧱 Clubs')
  return gs?.pacDecada ? `${base}${curto ? ' 🕰️' : tr(' · por década', ' · by decade')}` : base
}interface RoomInfo { id: string; code: string; host_id: string; max_players: number; status: string; game_state?: GS; updated_at?: string; liga_dono?: string | null; liga_vice?: string | null } // ⭐ liga_dono/liga_vice: vice das Minhas Ligas (19/10)
type OpenRoom = RoomInfo & { count: number }

const INK = '#0C0C0C'
const GOLD = '#FFC400'
const GREEN = '#1B7A3D'
const PURPLE = '#7C3AED'
const PURPLE_DARK = '#5B21B6'
const RED = '#E8503A'
const CREAM = '#F4ECD6'
const OSWALD = { fontFamily: 'Oswald, sans-serif' }
// 🔑 08/11 (live do Reffatti, chat: *"é LETRA O e não zero"*): código novo sem os pares que confundem lendo da tela
// (0/O · 1/I/L). Salas que já existem mantêm o código que têm.
const CODIGO_LETRAS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'
function randCode() { let c = ''; for (let i = 0; i < 6; i++) c += CODIGO_LETRAS[Math.floor(Math.random() * CODIGO_LETRAS.length)]; return c }
// cor por usuário (estável pelo nome) — diferencia as mensagens de cada um.
// tons escuros o suficiente pra ler no balão branco.
const CHAT_COLORS = ['#7C3AED', '#E8503A', '#1B7A3D', '#2E6FB0', '#C77800', '#B23B8E', '#0E8A8A', '#B8860B']
function chatColor(name: string): string {
  let h = 0
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0
  return CHAT_COLORS[h % CHAT_COLORS.length]
}

// ⚖️🏆 AS REGRAS DA LIGA E A SALA DE TROFÉUS MUDARAM DE CASA (23/08).
// Tudo que era `TrofeusDaLiga` (ranking + sala de troféus + editor de regras)
// virou o **LigaHub** em `ligahub.tsx`, que aparece assim que o PREGÃO ACABA, em
// pílulas: 🏆 Rank · 🏅 Estante · 📜 Temporadas · ⚙️ Ajustes.
// Aqui na ESPERA ficou só o ⚖️ do dono (na faixa verde do próximo jogo), porque a
// regra tem que ser decidida ANTES da bola rolar — depois do pregão não tem volta.
function LobbyChatDock({ open, setOpen, unread, msgs, myUid, listRef, onSend, privateChat=false, roomId='', roomName='', people=0 }: {
  privateChat?: boolean; roomId?: string; roomName?: string; people?: number
  open: boolean; setOpen: (o: boolean) => void; unread: number
  msgs: LobbyMsg[]; myUid?: string; listRef: React.RefObject<HTMLDivElement | null>; onSend: (t: string, re?: ChatRe) => void
}) {
  const [text, setText] = useState('')
  const [resp, setResp] = useState<ChatRe | null>(null)
  const dockEspera = useFootballChatDock(roomId, privateChat) // 💬 28/11: no computador o chat entra na coluna da direita da sala de espera (não flutua por cima)
  useEffect(() => { const f = () => setOpen(false); window.addEventListener(EVENTO_PERFIL_ABERTO, f); return () => window.removeEventListener(EVENTO_PERFIL_ABERTO, f) }, [setOpen]) // 👥 abriu perfil pelo chat → fecha o chat
  const send = (t: string) => { if (!t.trim()) return; onSend(t, resp ?? undefined); setText(''); setResp(null) }
  if(privateChat)return <PrivateRoomChat key={roomId} footballDock={dockEspera} roomId={roomId} roomName={roomName||tr('Sala','Room')} people={people} open={open} setOpen={setOpen} unread={unread} messages={msgs} isMine={m=>!!myUid&&m.uid===myUid} onSend={onSend}/>
  return (
    <>
      {!open && (
        <button onClick={() => setOpen(true)} aria-label={tr('Abrir chat da sala', 'Open room chat')}
          style={{ position: 'fixed', left: 12, bottom: 12, zIndex: 99990, width: 46, height: 46, borderRadius: 999, background: GOLD, border: '3px solid #000', display: 'grid', placeItems: 'center', fontSize: 20, boxShadow: '3px 3px 0 0 #000', cursor: 'pointer' }}>
          💬
          {unread > 0 && (
            <span style={{ position: 'absolute', top: -5, right: -4, background: RED, color: '#fff', border: '2px solid #000', borderRadius: 999, ...OSWALD, fontWeight: 900, fontSize: 10, minWidth: 17, height: 17, display: 'grid', placeItems: 'center', padding: '0 3px', lineHeight: 1 }}>{unread}</span>
          )}
        </button>
      )}
      {/* 🔊 vai pro <body> (portal): assim nenhuma caixa da sala prende a gaveta embaixo do botão de som do canto (13/10) */}
      {open && createPortal(
        // 🪟 gaveta baixa, sem escurecer nem tampar a sala (13/10 — mesma do chat do jogo)
        <div style={{ position: 'fixed', inset: 0, zIndex: 99999, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', pointerEvents: 'none' }}>{/* 🔊 acima do botão de som do canto (z 99998), que tampava o ENVIAR — print do Diego 13/10 */}
          <div style={{ position: 'relative', pointerEvents: 'auto', color: INK, background: '#FBF6E7', border: `3px solid ${INK}`, borderBottom: 0, borderRadius: '18px 18px 0 0', maxWidth: 460, width: '100%', margin: '0 auto', maxHeight: '52vh', display: 'flex', flexDirection: 'column', overflow: 'hidden', boxShadow: '0 -6px 0 0 rgba(0,0,0,.15)' }}>
            <div style={{ background: INK, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '9px 12px' }}>
              <span style={{ ...OSWALD, fontWeight: 900, textTransform: 'uppercase', fontSize: 14 }}>{tr('💬 Zoeira da sala', '💬 Room banter')}</span>
              <button onClick={() => setOpen(false)} aria-label={tr('Fechar', 'Close')} style={{ width: 24, height: 24, borderRadius: 999, background: '#fff', color: '#000', border: '2px solid #000', ...OSWALD, fontWeight: 900, cursor: 'pointer' }}>✕</button>
            </div>
            <LinhaComunidadeChat />
            <div ref={listRef} style={{ flex: 1, overflowY: 'auto', padding: 10, display: 'flex', flexDirection: 'column', gap: 7, minHeight: 90 }}>
              {msgs.length === 0
                ? <p style={{ textAlign: 'center', color: '#8a7d59', fontWeight: 700, fontSize: 12, marginTop: 10 }}>{tr('Manda a primeira zoeira 😎', 'Send the first jab 😎')}</p>
                : msgs.map(m => {
                  const mine = !!myUid && m.uid === myUid
                  const re = reValido(m.re)
                  return (
                    <div key={m.id} style={{ display: 'flex', gap: 7, alignItems: 'flex-start', flexDirection: mine ? 'row-reverse' : 'row' }}>
                      <ComPerfil uid={mine ? null : m.uid}><PresidenteDaConta uid={m.uid} size={40} reserva={null} /></ComPerfil>{/* 🧑‍💼 16/10 (28→40px, Diego: "aumentar um pouco mais a fotinho"): quem fala, pelo presidente (só quem tem; grátis fica como era) */}
                      <div onClick={mine ? undefined : () => setResp(citacao(m.name, m.text))}
                        style={{ background: mine ? '#FFF3D6' : '#fff', border: '2px solid #000', borderRadius: 11, padding: '4px 9px', boxShadow: '2px 2px 0 0 #000', maxWidth: '78%', cursor: mine ? 'default' : 'pointer' }}>
                        {mine ? <span style={{ ...OSWALD, fontWeight: 900, fontSize: 10, display: 'block', lineHeight: 1.2 }}>{tr('Você', 'You')}</span> : <ComPerfil uid={m.uid}><ChatCracha name={m.name} uid={m.uid} /></ComPerfil>}
                        {re && <ChatCita re={re} />}
                        <span style={{ fontSize: 12.5, fontWeight: 600, wordBreak: 'break-word', display: 'block' }}>{m.text}</span>
                      </div>
                    </div>
                  )
                })}
            </div>
            {resp && <ChatRespondendo re={resp} onCancel={() => setResp(null)} />}
            <div style={{ display: 'flex', gap: 6, padding: 9, borderTop: '2px solid #000', background: CREAM }}>
              <input value={text} onChange={e => setText(e.target.value)} maxLength={160}
                onKeyDown={e => { if (e.key === 'Enter') send(text) }} placeholder={tr('manda a real…', 'say it…')}
                style={{ flex: 1, minWidth: 0, color: INK, background: '#fff', border: '2px solid #000', borderRadius: 9, padding: '7px 10px', fontSize: 13, fontWeight: 600 }} />
              <button onClick={() => send(text)} disabled={!text.trim()} style={{ ...OSWALD, fontWeight: 900, fontSize: 13, background: text.trim() ? GREEN : '#cfc6ae', color: '#fff', border: '2px solid #000', borderRadius: 9, padding: '0 14px', boxShadow: '2px 2px 0 0 #000', cursor: text.trim() ? 'pointer' : 'default', flexShrink: 0 }}>{tr('Enviar', 'Send')}</button>
            </div>
          </div>
        </div>,
        document.body,
      )}
    </>
  )
}

// Guarda a sala no aparelho: no celular, trocar de app (ex.: abrir o
// WhatsApp pra mandar o código) pode fazer o navegador descartar a aba da
// memória. Ao voltar, a página recarrega do zero e, sem isso, o código
// "some" — não porque saiu da sala, mas porque tudo que só existia em
// memória foi perdido. Com isso salvo, reconectamos sozinhos.
const LS_KEY = 'escalacao-room'
// código de convite guardado quando o amigo abriu a URL ?j=CODE — usado
// pra entrar automaticamente na sala depois de logar/cadastrar (ou já entrar
// direto se ele já estava logado). Some depois de consumido.
const INVITE_KEY = 'esc_invite_code'
function loadInvite(): string | null { try { return sessionStorage.getItem(INVITE_KEY) } catch { return null } }
function clearInvite() { try { sessionStorage.removeItem(INVITE_KEY) } catch { /* ignora */ } }
// hash da senha da sala — puro em JS (cyrb53), pra funcionar em QUALQUER navegador.
// Antes usava crypto.subtle (SHA-256), que não existe em alguns webviews de
// celular e travava a entrada. Não é segurança forte; é só pra fechar a sala.
function hashPw(text: string): string {
  let h1 = 0xdeadbeef, h2 = 0x41c6ce57
  for (let i = 0; i < text.length; i++) {
    const ch = text.charCodeAt(i)
    h1 = Math.imul(h1 ^ ch, 2654435761)
    h2 = Math.imul(h2 ^ ch, 1597334677)
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909)
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909)
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(16)
}
function saveRoom(id: string) { try { localStorage.setItem(LS_KEY, id) } catch { /* ignora */ } }
function clearSavedRoom() { try { localStorage.removeItem(LS_KEY) } catch { /* ignora */ } }
// 🔒 corta o nome da sala/técnico por CARACTERE de verdade (nunca parte um emoji no
// meio) e descarta qualquer "meio-emoji" solto. BUG REAL corrigido: o selo ' 👑🖋️' do
// Lenda/Fundador + o corte antigo em 24 (por code unit) deixava metade de emoji pra
// certos TAMANHOS de nome → o Postgres rejeitava como json inválido (PGRST102) e ALGUNS
// Lendas não conseguiam criar sala (dependia do comprimento do nome; por isso uns davam
// erro e outros não). Agora é à prova disso pra qualquer nome.
function cutName(s: string, n = 24): string {
  const cut = [...s].slice(0, n).join('') // itera por code point: emoji fica inteiro
  let out = ''
  for (let i = 0; i < cut.length; i++) {
    const c = cut.charCodeAt(i)
    if (c >= 0xD800 && c <= 0xDBFF) { // metade de cima de um emoji
      const nx = cut.charCodeAt(i + 1)
      if (nx >= 0xDC00 && nx <= 0xDFFF) { out += cut[i] + cut[i + 1]; i++ } // par completo: mantém
      // senão (surrogate órfão): descarta
    } else if (c >= 0xDC00 && c <= 0xDFFF) { /* metade de baixo órfã: descarta */ }
    else out += cut[i]
  }
  return out
}
function loadSavedRoom(): string | null { try { return localStorage.getItem(LS_KEY) } catch { return null } }
// salas que o técnico dispensou no "Sair da sala e começar uma nova": a faixa da
// home NÃO volta a aparecer pra elas (mesmo que ele ainda seja host/membro no
// banco — o save continua em "Minhas carreiras" pra retomar depois se quiser).
const DISMISS_KEY = 'esc-dismissed-rooms'
function loadDismissed(): string[] { try { return JSON.parse(localStorage.getItem(DISMISS_KEY) || '[]') } catch { return [] } }
function dismissRoom(id: string) { try { const a = loadDismissed(); if (!a.includes(id)) localStorage.setItem(DISMISS_KEY, JSON.stringify([...a, id].slice(-40))) } catch { /* ignora */ } }
function isRoomDismissed(id: string): boolean { return loadDismissed().includes(id) }

// Quando o backend (Supabase) está fora do ar — instabilidade da plataforma
// ou manutenção — o supabase-js devolve/estoura "Failed to fetch". Em vez de
// mostrar esse erro cru pro jogador, mostramos um aviso amigável.
function isBackendDown(msg: string): boolean {
  return /failed to fetch|networkerror|network request failed|load failed|fetch|502|503|504|timeout|unavailable/i.test(msg)
}
function friendlyAuthErr(msg: string): string {
  if (isBackendDown(msg)) return tr('🔧 Estamos atualizando novidades no jogo! O servidor volta já já — dá uma passadinha daqui a pouquinho. 💛', '🔧 We are rolling out news to the game! The server will be right back — drop by again in a little while. 💛')
  if (msg === 'Invalid login credentials') return tr('Email ou senha incorretos.', 'Wrong e-mail or password.')
  if (/email not confirmed/i.test(msg)) return tr('Confirme seu email antes de entrar (olha a caixa de entrada ✉️).', 'Confirm your e-mail before signing in (check your inbox ✉️).')
  return msg
}

// Detecta, já na HOME, se o técnico tem uma partida online em andamento pra
// retomar (sala salva no aparelho + estado ainda vivo no banco). Devolve o
// código da sala e um `resume()` que reconecta na hora — sem precisar entrar
// pelo "JOGAR ONLINE". Se não houver nada válido, devolve null.
export function useResumableRoom() {
  const { dispatch } = useEsc()
  const [info, setInfo] = useState<{ code: string } | null>(null)
  const roomRef = useRef<RoomInfo | null>(null)
  const userRef = useRef<User | null>(null)

  useEffect(() => {
    let alive = true
    ;(async () => {
      const { data: auth } = await supabase.auth.getUser()
      const user = auth?.user
      if (!user || !alive) return
      userRef.current = user
      // 💸 06/10 (conta do Supabase): a faixa "voltar pra sala" baixava o game_state INTEIRO
      // (até ~500 KB por sala, até 21 salas) toda vez que a home abria. Agora só puxa os
      // campos que a conferência usa; o save completo só desce no resume().
      const LEVE = 'id, code, host_id, status, updated_at, gtag:game_state->>__game, gscreen:game_state->>screen, gm0:game_state->managers->0->>id, gmode:game_state->>mode, gcar:game_state->>careerOnline'
      type Leve = { id: string; code: string; host_id: string; status: string; updated_at?: string; gtag?: string | null; gscreen?: string | null; gm0?: unknown; gmode?: string | null; gcar?: string | null }
      const deLeve = (r: Leve | null | undefined): RoomInfo | null => r ? ({
        id: r.id, code: r.code, host_id: r.host_id, status: r.status, updated_at: r.updated_at,
        game_state: { __game: r.gtag ?? undefined, screen: r.gscreen ?? undefined, managers: r.gm0 != null ? [{ id: Number(r.gm0) }] : [], mode: r.gmode ?? undefined, careerOnline: r.gcar === 'true', __leve: true },
      } as unknown as RoomInfo) : null
      const isLive = (rd: RoomInfo | null | undefined): rd is RoomInfo => {
        const gs = rd?.game_state as GS | undefined
        return !!rd && rd.game_state?.__game === tagAtual() && rd.status === 'started'
          && !!gs && Array.isArray(gs.managers) && gs.managers.length > 0
          && !!gs.screen && gs.screen !== 'intro' && gs.screen !== 'lobby'
      }
      let rd: RoomInfo | null = null
      // 1) ponteiro local (rápido, sem consultar o resto do banco)
      const savedId = loadSavedRoom()
      if (savedId) {
        const { data: lv } = await supabase.from('game_rooms').select(LEVE).eq('id', savedId).maybeSingle()
        const data = deLeve(lv as Leve | null)
        if (data && data.game_state?.__game !== tagAtual()) clearSavedRoom()
        else if (isLive(data)) rd = data
      }
      // 2) sem ponteiro local (ex.: limpou o cache) → procura no banco uma sala
      //    'started' onde EU sou host OU membro. Assim o host não perde o "voltar".
      if (!rd) {
        const { data: mine } = await supabase.from('room_players').select('room_id').eq('user_id', user.id)
        const memberIds = [...new Set(((mine ?? []) as { room_id: string }[]).map(r => r.room_id))]
        const [hostedRes, memberRes] = await Promise.all([
          supabase.from('game_rooms').select(LEVE).eq('host_id', user.id).eq('status', 'started').order('updated_at', { ascending: false }).limit(10),
          memberIds.length ? supabase.from('game_rooms').select(LEVE).in('id', memberIds).eq('status', 'started').order('updated_at', { ascending: false }).limit(10) : Promise.resolve({ data: [] as Leve[] }),
        ])
        rd = [...((hostedRes.data ?? []) as unknown as Leve[]), ...((memberRes.data ?? []) as unknown as Leve[])]
          .map(deLeve)
          .filter(isLive)
          .sort((a, b) => (b.updated_at ?? '').localeCompare(a.updated_at ?? ''))[0] ?? null
      }
      if (!rd || !alive) return
      if (isRoomDismissed(rd.id)) return // dispensada no "sair e começar uma nova" — não reaparece
      // confirma que ainda sou um dos técnicos da sala. O HOST é dono do save
      // (host_id) e pode voltar mesmo sem vaga (ex.: apertou "sair da sala").
      const amHostHere = rd.host_id === user.id
      const { data: mySlot } = await supabase.from('room_players').select('user_id').eq('room_id', rd.id).eq('user_id', user.id).maybeSingle()
      if ((!mySlot && !amHostHere) || !alive) return
      saveRoom(rd.id) // reancora o ponteiro local pra próxima vez
      roomRef.current = rd
      setInfo({ code: rd.code })
    })()
    return () => { alive = false }
  }, [])

  const resume = useCallback(async () => {
    const rd = roomRef.current, user = userRef.current
    if (!rd || !user) return
    const { data: freshRoom } = await supabase.from('game_rooms').select('game_state').eq('id', rd.id).maybeSingle()
    // a faixa guarda só o resumo leve: sem o save completo do banco, não restaura (nunca um estado de mentira)
    const gs = freshRoom?.game_state as GS | undefined
    if (!gs) return
    const { data: allPlayers } = await supabase.from('room_players').select('*').eq('room_id', rd.id).order('player_index')
    const sorted = (allPlayers ?? []) as RoomPlayer[]
    const amHost = rd.host_id === user.id
    let myPl = sorted.find(p => p.user_id === user.id)
    if (!myPl && amHost) {
      // host tinha saído (vaga removida) — recria a vaga NO ASSENTO DELE. Antes era
      // sempre a vaga 0: se o host não era o técnico 0, ele voltava controlando o
      // time de OUTRO ("tô dando lance por alguém que não sou eu"). Acha o assento
      // pelo NOME do host nos managers do save; só cai no 0 se não achar.
      const mgrs = (gs?.managers ?? []) as { isHuman?: boolean; name?: string; id?: number }[]
      const dn = stripEmoji((user.user_metadata?.display_name as string | undefined) ?? '').trim()
      const mineMgr = (dn ? mgrs.find(m => m.isHuman && stripEmoji(m.name ?? '').trim() === dn) : undefined) ?? mgrs.find(m => m.isHuman)
      const seatIdx = mineMgr?.id ?? 0
      const nm = mineMgr?.name ?? 'Host'
      await supabase.from('room_players').insert({ room_id: rd.id, user_id: user.id, player_index: seatIdx, manager_name: nm, is_ready: true }).then(() => {}, () => {})
      myPl = { room_id: rd.id, user_id: user.id, player_index: seatIdx, manager_name: nm, is_ready: true } as RoomPlayer
    }
    if (!myPl) return
    saveRoom(rd.id)
    const inProgress = !!gs && Array.isArray(gs.managers) && gs.managers.length > 0
      && !!gs.screen && gs.screen !== 'intro' && gs.screen !== 'lobby'
    // a faixa só aparece pra partida EM ANDAMENTO → aqui sempre restauramos.
    // Nunca recomeçamos do zero (isso reconstruía o leilão e resetava a sala).
    if (inProgress) {
      // nunca restaura numa tela lateral (álbum/ranking) — cai sempre no jogo.
      const safeGs = (gs.screen === 'album' || gs.screen === 'ranking') ? { ...gs, screen: 'season' } : gs
      dispatch({ type: 'RESTORE_ONLINE', state: safeGs as EscState, roomId: rd.id, roomCode: rd.code, isHost: amHost, playerIndex: myPl.player_index, youUid: user.id })
    }
  }, [dispatch])

  // sair da sala salva: esconde a faixa. Em CARREIRA a vaga NÃO é removida (o
  // save é seu e persiste — "sair da sala" ≠ "remover sala"). Só no rápido libera.
  const leave = useCallback(async () => {
    const rd = roomRef.current, user = userRef.current
    const gs = rd?.game_state as GS | undefined
    const isCareer = gs?.mode === 'carreira' || (gs as { careerOnline?: boolean } | undefined)?.careerOnline
    try {
      if (rd && user && !isCareer) await supabase.from('room_players').delete().eq('room_id', rd.id).eq('user_id', user.id)
    } catch { /* silencioso */ }
    if (rd) dismissRoom(rd.id) // não deixa a faixa voltar (o save persiste em Minhas carreiras)
    clearSavedRoom()
    setInfo(null)
  }, [])

  return info ? { code: info.code, resume, leave } : null
}

function Field({ label, ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  const claro = useContext(ClaroCtx)
  return (
    <div>
      <p className={claro ? 'text-[11px] uppercase mb-1.5' : 'text-white/50 text-[11px] font-black uppercase tracking-widest mb-1'} style={claro ? { color: '#6b6250', letterSpacing: '.08em', ...OSWALD } : undefined}>{label}</p>
      <input {...props} className="w-full border-[3px] border-black rounded-lg px-3 py-2 font-black text-black text-sm bg-white" />
    </div>
  )
}
// 🔑 campo de SENHA com botão de mostrar/ocultar (olho) — mesma cara do Field
function PwField({ label, value, onChange, onKeyDown, placeholder }: { label: string; value: string; onChange: React.ChangeEventHandler<HTMLInputElement>; onKeyDown?: React.KeyboardEventHandler<HTMLInputElement>; placeholder?: string }) {
  const [show, setShow] = useState(false)
  return (
    <div>
      <p className="text-white/50 text-[11px] font-black uppercase tracking-widest mb-1">{label}</p>
      <div style={{ position: 'relative' }}>
        <input type={show ? 'text' : 'password'} value={value} onChange={onChange} onKeyDown={onKeyDown} placeholder={placeholder}
          className="w-full border-[3px] border-black rounded-lg px-3 py-2 font-black text-black text-sm bg-white" style={{ paddingRight: 44 }} />
        <button type="button" onClick={() => setShow(s => !s)} aria-label={show ? tr('Ocultar senha', 'Hide password') : tr('Mostrar senha', 'Show password')}
          style={{ position: 'absolute', right: 6, top: '50%', transform: 'translateY(-50%)', width: 32, height: 32, borderRadius: 7, border: '2px solid #000', background: '#fff', fontSize: 15, lineHeight: 1, cursor: 'pointer' }}>
          {show ? '🙈' : '👁️'}
        </button>
      </div>
    </div>
  )
}
function Big({ children, onClick, color = GOLD, disabled = false, fundo }: { children: React.ReactNode; onClick?: () => void; color?: string; disabled?: boolean; fundo?: string }) {
  return (
    <motion.button whileTap={disabled ? undefined : { x: 3, y: 3 }} onClick={disabled ? undefined : onClick} disabled={disabled}
      className={`w-full border-[3px] border-black rounded-xl py-3 font-black uppercase text-sm ${disabled ? 'opacity-50' : ''}`}
      style={{ ...(fundo ? { background: fundo } : { backgroundColor: color }), color: '#000', boxShadow: disabled ? 'none' : `4px 4px 0 ${INK}`, ...OSWALD }}>
      {children}
    </motion.button>
  )
}

// 🧩 26/10 (mockup v5 aprovado, Diego: *"o visual que aprovamos de cor e aparência não tá igual, tá tudo preto"*): a tela de CRIAR
// SALA é clara — fundo creme, blocos brancos de borda preta, botões separados (creme; escolhido = dourado). Só ela liga o `ClaroCtx`;
// os mesmos componentes no resto do lobby continuam como sempre.
const ClaroCtx = createContext(false)
const CRIAR_CLARO_CSS = `
.cs-claro{background:#F4ECD6;border:4px solid #0C0C0C;border-radius:24px;box-shadow:5px 5px 0 #0C0C0C;padding:12px;color:#0C0C0C}
.cs-claro .text-white{color:#0C0C0C!important}
.cs-claro [class*="text-white/"]{color:#5a5040!important}
.cs-claro input{background:#fff}
.cs-claro [style*="color: rgba(255, 255, 255"]{color:#6b6250!important}
`
// ── criar sala reformulado: bloco com cabeçalho numerado ──
// 🗂️ `resumo` (visual novo das salas, 23/10, só na conta do Diego): a seção vira uma LINHA com o que está escolhido e só abre
// quando a pessoa toca em "mudar". Sem `resumo`, é a seção de sempre, aberta.
function Section({ num, title, icon, children, resumo, abertaInicio, sub }: { num: number; title: string; icon: string; children: React.ReactNode; resumo?: string; abertaInicio?: boolean; sub?: string }) {
  const [aberta, setAberta] = useState(!!abertaInicio)
  const claro = useContext(ClaroCtx)
  const createLayout = useContext(OnlineCreateContext)
  if (createLayout.enabled) return <OnlineCreateSection num={num} title={title} icon={icon} sub={sub}>{children}</OnlineCreateSection>
  if (claro && resumo === undefined) return (
    <div className="ll-create-section rounded-2xl" data-section={title} style={{ background: '#fff', border: `3px solid ${INK}`, boxShadow: `3px 3px 0 ${INK}`, padding: '11px 11px 12px', color: INK }}>
      <div className="flex items-center gap-2.5 mb-2.5">
        <span className="grid place-items-center rounded-full shrink-0" style={{ width: 28, height: 28, background: INK, color: GOLD, fontSize: 15, ...OSWALD }}>{num}</span>
        <span className="min-w-0">
          <span className="block uppercase leading-none" style={{ fontSize: 17, ...OSWALD, fontWeight: 700 }}>{icon} {title}</span>
          {sub && <span className="block font-semibold mt-0.5" style={{ fontSize: 11.5, color: '#6b6250' }}>{sub}</span>}
        </span>
      </div>
      <div className="space-y-3">{children}</div>
    </div>
  )
  if (resumo !== undefined) return (
    <div className="rounded-2xl border-[3px] border-black overflow-hidden" style={{ background: aberta ? '#FFF7DB' : '#fff', boxShadow: `3px 3px 0 ${INK}`, color: INK }}>
      <button onClick={() => setAberta(a => !a)} className="w-full flex items-center gap-2.5 px-3 py-2.5 text-left">
        <span className="grid place-items-center rounded-lg font-black shrink-0 border-2 border-black" style={{ width: 26, height: 26, background: GOLD, color: '#000', fontSize: 13, ...OSWALD }}>{num}</span>
        <span className="flex-1 min-w-0">
          <span className="block font-black text-[15px] uppercase leading-tight" style={OSWALD}>{icon} {title}</span>
          <span className="block text-[12px] font-bold leading-snug" style={{ color: '#5a5647' }}>{resumo}</span>
        </span>
        <span className="text-[12px] font-black shrink-0" style={{ color: PURPLE }}>{aberta ? tr('fechar ▴', 'close ▴') : tr('mudar ›', 'change ›')}</span>
      </button>
      {aberta && <div className="space-y-2.5 px-3 pb-3 pt-2.5" style={{ background: "#1c1a16", color: "#fff" }}>{children}</div>}
    </div>
  )
  return (
    <div className="online-config-section rounded-2xl border-2 p-3" style={{ background: '#1c1a16', borderColor: 'rgba(255,255,255,.14)' }}>
      <div className="flex items-center gap-2 mb-2.5">
        <span className="grid place-items-center rounded-md font-black" style={{ width: 20, height: 20, background: GOLD, color: '#000', fontSize: 12, ...OSWALD }}>{num}</span>
        <span className="font-black text-sm uppercase tracking-wide" style={OSWALD}>{title}</span>
        <span className="ml-auto text-[15px] opacity-60">{icon}</span>
      </div>
      <div className="space-y-2.5">{children}</div>
    </div>
  )
}
// rótulo + controle (mesmo estilo do Field)
// 🃏 BAFO NOVO (21/11): a sala de espera e a convocação moram em `bafo2-sala.tsx` (o Bafo antigo, que trazia o time de uma
// carreira, saiu — nunca chegou a ser liberado).
function SegField({ label, children }: { label: string; children: React.ReactNode }) {
  const claro = useContext(ClaroCtx)
  return (
    <div>
      <p className={claro ? 'text-[11px] uppercase mb-1.5' : 'text-white/50 text-[11px] font-black uppercase tracking-widest mb-1'} style={claro ? { color: '#6b6250', letterSpacing: '.08em', ...OSWALD } : undefined}>{label}</p>
      {children}
    </div>
  )
}
// 👑 SALA ABERTA × COM SENHA + O DONO RESPONSÁVEL (31/10, mockup `scripts/mockup-dono-responsavel.mjs`, Diego: *"pode colocar só a 1 e 2"*).
// Muita gente reclamando de dono que cria sala aberta e remove quem entra (ou larga no meio). Nenhuma regra muda: é só
// AVISO na hora de criar e selo na lista. ⚠️ Não citar o SAIR aqui (ordem dele: *"não diga de apertar pra sair… preciso testar"*).
function ExplicaEntrada({ senha }: { senha: boolean }) {
  return (
    <div style={{ marginTop: 8, background: senha ? '#EAF5EE' : '#FFF4D6', border: `2.5px solid ${INK}`, borderRadius: 12, padding: '8px 10px', fontSize: 12.5, lineHeight: 1.35, color: INK }}>
      {senha
        ? <><b>{tr('🔒 Só amigos.', '🔒 Friends only.')}</b> {tr('Só entra quem tem a senha — passe ela no grupo de vocês.', 'Only people with the password get in — share it in your group.')}</>
        : <><b>{tr('🔓 Sala aberta é feita pra qualquer um entrar.', '🔓 An open room is made for anyone to join.')}</b> {tr('Quer exclusividade? Escolha 🔒 Com senha.', 'Want it exclusive? Pick 🔒 Password.')}</>}
    </div>
  )
}
function DonoResponsavel({ aberta }: { aberta: boolean }) {
  return (
    <div style={{ background: CREAM, border: `2.5px solid ${INK}`, borderRadius: 12, padding: '9px 11px', marginBottom: 10, color: INK }}>
      <p className="uppercase" style={{ fontSize: 14, fontWeight: 900, margin: 0, ...OSWALD }}>{tr('👑 Você é o dono da sala', '👑 You own this room')}</p>
      <div style={{ fontSize: 12.5, lineHeight: 1.45, marginTop: 4 }}>
        {tr('Quem cria a sala fica ', 'Whoever creates the room is ')}<b>{tr('responsável pela partida', 'responsible for the match')}</b>.<br />
        🏁 <b>{tr('Vá até o final', 'Play it to the end')}</b> — {tr('largar no meio estraga a chance de todo mundo.', 'quitting midway ruins everyone\u2019s chance.')}<br />
        ❌ <b>{tr('Remover quem está jogando', 'Removing people who are playing')}</b> {tr('estraga a partida dos outros.', 'ruins the match for the others.')}
        {aberta && <><br />🔓 <b>{tr('Sala aberta é feita pra qualquer um entrar.', 'An open room is made for anyone to join.')}</b> {tr('Quer exclusividade? Crie a sala com senha.', 'Want it exclusive? Create the room with a password.')}</>}
      </div>
    </div>
  )
}
// controle segmentado genérico (selecionado = dourado)
// 🏷️ `selos` = uma tarjinha EM CIMA do texto de uma opção ("NOVO"). Ela mora
// DENTRO do botão de propósito: a moldura do Seg é `overflow-hidden`, então
// qualquer coisa pendurada pra fora seria cortada.
// A cor se inverte quando o botão está escolhido: numa opção branca a tarja é
// dourada com letra preta; na dourada ela vira preta com letra dourada. Sem isso
// o amarelo sumiria dentro do amarelo justamente quando a pessoa escolhe.
// 🧩 COM 4 OPÇÕES OU MAIS, QUEBRA EM DUAS COLUNAS (Diego 21/09: *"organize melhor
// no modo de criar sala pois estão apertadas demais"*). Ele tinha razão: tudo
// numa linha só com `nowrap` espremia o texto até ninguém ler — e o "Depois da
// liga" já tinha 4 opções ANTES de a Champions entrar. Até 3, fica na linha
// (nada muda no que já estava bom); de 4 em diante vira grade de 2.
//
// 🔒 `travados` = a opção APARECE mas não dá pra escolher. É o que sustenta o selo
// "EM BREVE" da Champions (ordem dele: *"N libere ainda ela pra todos não, coloque
// um selo de em breve"*) — o recado de que vem aí sem deixar ninguém entrar.
// ✨ `selosBrilho` = a tarja daquela opção vem VERDE e brilhando (18/10, pregão aberto: *"tire a palavra teste e coloque a
// palavra novo brilhando verde"*). O brilho é CSS (`seg-selo-brilho`, online-visual.css), 0 KB.
function Seg<T extends string | number | boolean>({ options, value, onSet, small, dim, selos, selosBrilho, travados }: { options: [T, string][]; value: T; onSet: (v: T) => void; small?: boolean; dim?: boolean; selos?: Partial<Record<string, string>>; selosBrilho?: string[]; travados?: string[] }) {
  const grade = options.length >= 4
  const claro = useContext(ClaroCtx)
  if (claro) return (
    <div className={grade ? 'grid gap-1.5' : 'flex gap-1.5'} style={{ ...(grade ? { gridTemplateColumns: options.length === 6 ? '1fr 1fr 1fr' : '1fr 1fr' } : {}), ...(dim ? { opacity: 0.45 } : {}) }}>
      {options.map(([v, label], i) => {
        const selo = selos?.[String(v)]
        const escolhido = value === v
        const travado = travados?.includes(String(v)) ?? false
        const ultimaSozinha = grade && options.length !== 6 && options.length % 2 === 1 && i === options.length - 1
        return (
          <button key={String(v)} aria-pressed={escolhido} onClick={() => { if (!travado) onSet(v) }} disabled={travado}
            className={`${grade ? (ultimaSozinha ? 'col-span-2' : '') : 'flex-1 min-w-0'} uppercase`}
            style={{ padding: small ? '7px 4px' : '8px 6px', fontSize: small ? 11.5 : 13, background: escolhido ? GOLD : '#F4ECD6', color: INK, border: `2.5px solid ${INK}`, borderRadius: 10, boxShadow: escolhido ? `2px 2px 0 ${INK}` : 'none', lineHeight: 1.15, opacity: travado ? 0.5 : 1, cursor: travado ? 'not-allowed' : 'pointer', ...OSWALD }}>
            {selo && (
              <span className={selosBrilho?.includes(String(v)) ? 'seg-selo-brilho' : undefined} style={{ display: 'block', margin: '0 auto 3px', width: 'fit-content', fontSize: 8.5, lineHeight: 1.35,
                letterSpacing: .6, padding: '1px 6px', borderRadius: 6,
                border: `1.5px solid ${INK}`, ...(selosBrilho?.includes(String(v)) ? { background: GREEN, color: '#fff' } : { background: '#7C3AED', color: '#fff' }) }}>{selo}</span>
            )}
            {label}
          </button>
        )
      })}
    </div>
  )
  return (
    <div className={grade ? 'grid grid-cols-2 border-[2.5px] border-black rounded-xl overflow-hidden' : 'flex border-[2.5px] border-black rounded-xl overflow-hidden'}
      style={dim ? { opacity: 0.45 } : undefined}>
      {options.map(([v, label], i) => {
        const selo = selos?.[String(v)]
        const escolhido = value === v
        const travado = travados?.includes(String(v)) ?? false
        // na grade a borda é de cima (linha nova) e da esquerda (2ª coluna)
        // 🧩 número ÍMPAR de opções: a última ocupa a linha inteira, senão sobra
        // meia célula vazia no canto (fica com cara de coisa faltando).
        const ultimaSozinha = grade && options.length % 2 === 1 && i === options.length - 1
        const borda = grade
          ? `${i % 2 === 1 ? 'border-l-[2.5px]' : ''} ${i >= 2 ? 'border-t-[2.5px]' : ''} border-black`
          : (i > 0 ? 'border-l-[2.5px] border-black' : '')
        return (
          <button key={String(v)} onClick={() => { if (!travado) onSet(v) }} disabled={travado}
            className={`${grade ? (ultimaSozinha ? 'col-span-2' : '') : 'flex-1'} font-black ${borda}`}
            style={{ padding: small ? '8px 2px' : '9px 2px', fontSize: small ? 11 : 12.5, background: escolhido ? GOLD : '#fff', color: '#000', whiteSpace: grade ? 'normal' : 'nowrap', lineHeight: 1.25, opacity: travado ? 0.5 : 1, cursor: travado ? 'not-allowed' : 'pointer', ...OSWALD }}>
            {selo && (
              <span className={selosBrilho?.includes(String(v)) ? 'seg-selo-brilho' : undefined} style={{ display: 'block', margin: '0 auto 3px', width: 'fit-content', fontSize: 8, lineHeight: 1.35,
                letterSpacing: 1, textTransform: 'uppercase', padding: '1px 7px', borderRadius: 999,
                border: `1.5px solid ${INK}`, ...(selosBrilho?.includes(String(v)) ? { background: GREEN, color: '#fff' } : { background: escolhido ? INK : GOLD, color: escolhido ? GOLD : INK }) }}>{selo}</span>
            )}
            {label}
          </button>
        )
      })}
    </div>
  )
}
// 🏷️ até quando a tarja "NOVO" fica na tela. Mesma ideia das novidades da home:
// ninguém precisa lembrar de tirar — ela some sozinha. (A Copa do Mundo online
// nasceu em 01/09; 45 dias depois vira mais um modo de sempre.)
const NOVO_DIAS = 45
/** tarja "NOVO" que some sozinha 45 dias depois de o modo nascer */
const seloNovoDe = (nascimento: string): string | undefined =>
  (Date.now() < new Date(`${nascimento}T00:00:00`).getTime() + NOVO_DIAS * 24 * 3600_000 ? tr('novo', 'new') : undefined)
// 🌍 a Copa do Mundo online nasceu em 01/09
const seloNovo = (): string | undefined => seloNovoDe('2026-09-01')
// chavinha (switch) liga/desliga
function Sw({ on }: { on: boolean }) {
  return (
    <span className="relative flex-none rounded-full" style={{ width: 44, height: 25, border: '2.5px solid #000', background: on ? GREEN : '#d9d2be', transition: '.15s' }}>
      <span className="absolute rounded-full" style={{ top: 1.5, left: on ? 20 : 2, width: 17, height: 17, background: on ? '#fff' : '#000', transition: '.15s' }} />
    </span>
  )
}

// 🛟 o banco desta sessão já tem a coluna `ls_holandes` (o modo do pregão na
// lista de salas)? O primeiro erro desliga a tentativa pelo resto da sessão —
// ver `fetchOpenRooms`. Fora do componente de propósito: é estado do BANCO, não
// da tela, e não pode se perder a cada render.
let semColunaPregao = false
let semColunaClubes = false // 🧱 idem, pro selo do Leilão de Clubes (ls_clubes)
let semColunaLive = false // 🔴 idem, pro link da live (ls_live)
let semColunaPregaoAb = false // 🔨 17/10: ls_pregao (selo do pregão aberto)
let semColunaCopa2 = false // 🏟️ idem, pra copa extra da sala (ls_copa2: estadual ou Copa do Mundo depois da liga)

// 🔴 LINK DA LIVE (05/10, Diego: *"nessa área da sala, pra quem é streamer, com link… tem que ser
// streamer que tá rolando ao vivo mesmo, e com link do ao vivo"*). Só aceita link https de
// plataforma de live conhecida — é um link que a sala inteira vai abrir, então nada de URL solta.
const LIVE_HOSTS: [RegExp, string][] = [
  [/(^|\.)youtube\.com$|(^|\.)youtu\.be$/, 'YouTube'], [/(^|\.)tiktok\.com$/, 'TikTok'],
  [/(^|\.)twitch\.tv$/, 'Twitch'], [/(^|\.)kick\.com$/, 'Kick'], [/(^|\.)instagram\.com$/, 'Instagram'], [/(^|\.)facebook\.com$|(^|\.)fb\.watch$/, 'Facebook'],
]
export function plataformaDaLive(url: string | undefined | null): string | null {
  if (!url) return null
  try {
    const u = new URL(url.trim())
    if (u.protocol !== 'https:') return null
    const h = u.hostname.toLowerCase()
    return LIVE_HOSTS.find(([re]) => re.test(h))?.[1] ?? null
  } catch { return null }
}

export function EscLobby() {
  const ownerAccount=useOwnerPresentation()
  const privateOnline = ONLINE_VISUAL_RELEASED
  const { state: escState, dispatch, addEmote } = useEsc()
  // 👑 retrato do estado do JOGO, lido na hora dentro do `triggerStart` (async):
  // "este aparelho JÁ está tocando esta sala como dono?" — ver o eco da largada.
  const escRef = useRef(escState)
  escRef.current = escState
  const [user, setUser] = useState<User | null>(null)
  // 🥇 medalha da semana (13/10): busca a MINHA posição no ranking quando a conta aparece, pra ela ir
  // grudada no nome (apoioSelo) ao criar/entrar numa sala. Sem banco = sem medalha, nunca trava.
  const casaLuca = useCasaLucaLiberada() // 💙 05/11: o selo do Plano Coração só com a trava da Casa Luca aberta
  useEffect(() => { void carregaNomesSemEscudo(); if (user) { void carregaMedalhaDaSemana(); void carregaNomeFake(); void carregaSeloCoracao(casaLuca) } }, [user?.id, user?.user_metadata?.display_name, casaLuca]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!user) { setSouEspectador(false); return }
    let vivo = true
    supabase.rpc('esc_sou_espectador').then(({ data, error }) => { if (vivo) setSouEspectador(!error && data === true) }, () => { if (vivo) setSouEspectador(false) })
    return () => { vivo = false }
  }, [user?.id]) // eslint-disable-line react-hooks/exhaustive-deps
  // 👀 28/10 (Diego): o ONLINE abre pra QUALQUER UM, mesmo sem conta — a pessoa vê as salas. A conta só é pedida na hora
  // de CRIAR sala ou ENTRAR numa (`pedeConta`, pela trava de clique no `wrap`). Com convite pendente continua abrindo no login.
  const [phase, setPhase] = useState<Phase>(() => loadInvite() ? 'auth' : 'menu')
  const [sessaoLida, setSessaoLida] = useState(false) // só depois de ler a sessão dá pra dizer "é visitante"
  const [contaPedida, setContaPedida] = useState(false)
  // 👁️ ESPECTADOR "FANTASMA" (28/10): só quem o Diego liberou no #admin vê o 👁️ ASSISTIR. Na dúvida (sem rede/sem conta) = não.
  const [souEspectador, setSouEspectador] = useState(false)
  const [assistindo, setAssistindo] = useState<SalaAssistida | null>(null)
  const [authTab] = useState<AuthTab>(() => {
    // veio do aviso "ganhe uma carta" (home/setup)? já abre no Cadastrar
    try { if (localStorage.getItem('esc_open_register')) { localStorage.removeItem('esc_open_register'); return 'register' } } catch { /* ignora */ }
    return 'login'
  })
  const [recovering, setRecovering] = useState(false) // 🔑 voltou pelo link de "esqueci a senha" → tela de nova senha
  // 🔑 trava da redefinição: o link de recuperação dispara TAMBÉM o evento de
  // "logou" (ordem varia), que jogava a pessoa pro MENU por cima da tela de nova
  // senha ("cliquei em redefinir e só voltou pro site"). Enquanto a trava está
  // de pé, NADA muda de tela — só o botão "Salvar nova senha" solta.
  const recoveringRef = useRef(false)
  const startRecovery = useCallback(() => { recoveringRef.current = true; setRecovering(true); setPhase('auth') }, [])
  const [newPw, setNewPw] = useState('')
  const [newPwConfirm, setNewPwConfirm] = useState('')
  const [authError, setAuthError] = useState('')
  const [loading, setLoading] = useState(false)
  const criacaoRef=useRef<CriacaoSala|null>(null)
  useEffect(()=>()=>{if(criacaoRef.current){criacaoRef.current.encerrar();criacaoRef.current=null;setLoading(false)}},[user?.id])

  // 🏀 estou no BidLegends? O lobby é o MESMO do futebol (mesmas telas e botões,
  // regra do Diego); no basquete só some o que ainda não existe lá (carreira online
  // de 4 divisões, Bafo, Copa do Mundo) e o texto fala de quinteto em vez de XI.
  const [esporteSala, trocaEsporteSala] = useSport()
  const nbaSala = esporteSala === 'basquete'
  // 🏀⚽ 22/11 SELETOR NAS SALAS ABERTAS (mockup `scripts/mockups/salas-abertas-seletor.png`, Diego: *"pode fazer"*): quem joga os
  // dois troca de jogo ali mesmo, com quantas salas estão abertas em cada um. Só aparece pra conta liberada no basquete
  // (`useSportUnlocked`) — pra todo o resto a lista é a de sempre, sem consulta a mais.
  const bbSeletor = useSportUnlocked()
  const [salasOutroJogo, setSalasOutroJogo] = useState<number | null>(null)
  // 🌐🏀 carreira online agora existe no basquete também (tester). `nbaSala` é sempre
  // false no futebol, então tirar o `&& !nbaSala` NÃO muda nada pro futebol; só libera
  // a aba 🌐 Carreira na sala de basquete. O conteúdo football-only da config (escolher
  // rivais da Série D, baralho) fica escondido no basquete (gate `!nbaSala` abaixo).
  const canCareer = useCanCareerOnline()
  // 👔🃏 SALA DE ELENCO (17/08): 3º modo — em vez de leiloar, cada um traz o time
  // da PRÓPRIA carreira. EM CONSTRUÇÃO: só a conta do Diego vê o botão (sport.ts).
  const salaElenco = useSalaElencoLiberada()
  const [roomMode, setRoomMode] = useState<'rapido' | 'liga' | 'carreira' | 'elenco' | 'mundo'>('rapido')
  // 🏆 LIGA FECHADA (20/08): a sala que fica de pé. O que ela guarda a mais que
  // uma sala rápida é só ISTO — quando vocês jogam e se tem bot. O resto (leilão,
  // temporada, fim de jogo) é o rápido de sempre, sem uma linha diferente.
  const hoje = new Date()
  // 📅 DIA NO RELÓGIO DO JOGADOR, NÃO EM UTC (bug que o Diego pegou em 29/08 —
  // print às 22:32 do dia 28 no Brasil, e a tela não deixava escolher o dia 28).
  // Era o `toISOString()`, que devolve UTC: no Brasil (UTC-3), a partir das 21h o
  // dia em UTC JÁ VIROU. Então o "hoje" do jogo virava amanhã, o `min` do campo
  // bloqueava o dia de verdade e o padrão saía um dia adiantado. Toda noite, pra
  // todo brasileiro. Agora lê dia/mês/ano LOCAIS — o mesmo que está no celular.
  const emDias = (n: number) => {
    const d = new Date(hoje.getTime() + n * 864e5)
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
  }
  // ⏰ e a HORA nasce na PRÓXIMA MEIA HORA CHEIA, hoje. Antes era "amanhã às
  // 21:00" fixo: quem cria a liga pra chamar a galera no zap AGORA tinha que
  // corrigir os dois campos. Criando 22:32 → vem 23:00 de hoje, pronto pra usar.
  const proxMeiaHora = (() => {
    const d = new Date(hoje.getTime() + 25 * 60_000) // 25 min de folga pra arredondar pra frente
    d.setMinutes(d.getMinutes() > 30 ? 60 : 30, 0, 0)
    return { dia: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`, hora: `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}` }
  })()
  const [ligaData, setLigaData] = useState(proxMeiaHora.dia)
  const [ligaHora, setLigaHora] = useState(proxMeiaHora.hora)
  const [ligaComBots, setLigaComBots] = useState(true) // 🤖 padrão COM bots (Diego 29/08)
  // 📜💰 05/11: regras da turma no draft + prêmio por colocação (null = padrão do tamanho) — escolhidos ao CRIAR a Liga Draft
  const [draftPremiosSel, setDraftPremiosSel] = useState<number[] | null>(null)
  const [draftPiorSel, setDraftPiorSel] = useState(false) // 🔢 09/11: ordem do draft (false = campeão primeiro)
  const premiosTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const [ligaTamanho, setLigaTamanho] = useState<20 | 10>(20)
  // 🏀 18/11 SALA NBA (rápido do basquete): tamanho da liga e formato (Diego: *"30 times reais, 20 e 10… liga apenas por pts, liga + play in + playoffs"*)
  const [nbaTamSel, setNbaTamSel] = useState<30 | 20 | 10>(30)
  const [nbaFormSel, setNbaFormSel] = useState<'liga' | 'playoffs'>('playoffs')
  const [nbaMundoSel, setNbaMundoSel] = useState(false) // 🌍 18/11: baralho "NBA + Mundo"
  useEffect(() => { setDraftPremiosSel(null) }, [ligaTamanho]) // 💰 mudou o tamanho = volta pro padrão daquele tamanho // 📋🏆 Minha Liga Draft (01/11): 20 times (padrão) ou 10, bots completam
  const [ligaPw, setLigaPw] = useState('') // 🔒 senha OBRIGATÓRIA da liga (Diego 29/08)
  // 🃏 BAFO: qual carreira eu trago e como entro. Fica no aparelho por enquanto —
  // mandar os 22 pro host é o passo seguinte.
  const bafoLargouRef = useRef(false) // 🃏 a última largada do Bafo passou pelo banco?
  const bafoSquadsRef = useRef<BafoSquads | null>(null) // 🃏 21/11: os 22 de cada um, fechados pelo dono no fim da convocação
  // 🤝 DUPLAS (beta): 2 pessoas dividindo o comando de UM time. Escolha da SALA,
  // na criação — sala Solo é a de sempre e não muda em nada. Por enquanto só no
  // Rápido: a Carreira online tem caixa/temporada por técnico e merece um passo
  // próprio depois que as duplas rodarem no pregão.
  const [roomDuplas, setRoomDuplas] = useState(false)
  // 🤝 é sala de duplas? Perguntado DIRETO ao banco quando entro na sala de
  // espera. A lista de salas é "magra" (só baixa alguns campos pra não pesar),
  // então confiar só no objeto que veio dela já fez a tela achar que uma sala de
  // duplas era normal — foi o bug do "não aparece o botão".
  const [duplasSala, setDuplasSala] = useState<boolean | null>(null)
  const careerDeck: DeckCarreira = 'both' // carreira: sempre BR + Europa juntos (preenche os 80 times das 4 divisões)
  const [rapidoDeck, setRapidoDeck] = useState<DeckChoice>('br') // rápido online: host escolhe o baralho (BR / Europa / os dois)
  const [rapidoVarzea, setRapidoVarzea] = useState(false) // 🥅 rápido online + BR: categoria "Sem craques" (várzea) — só bom jogador + foi profissional
  // 🔻 PREGÃO HOLANDÊS: escolha do HOST, vale pra sala inteira. Padrão SEMPRE o
  // leilão cego de hoje. Vale no Rápido online e no 🏆 Minhas Ligas; a Carreira
  // online fica de fora (lá o pregão é o de sempre, sem novidade).
  const [rapidoHolandes, setRapidoHolandes] = useState(false)
  // 🔨 PREGÃO ABERTO NA SALA (17/10): 3º jeito de dar lance, só nas contas de teste (`usePregaoAberto`). Fora da Só Champions
  // (36 clubes = pregão de ~40 min; Diego topou o teto de 20 clubes).
  const pregaoAbertoOk = usePregaoAberto()
  const [rapidoPregao, setRapidoPregao] = useState(false)
  // 🃏 26/11 (Diego: *"dê opção ao usuário… quer com uma carta ou duas qd tiver escolhido 20"*): em sala de 20, o pregão aberto
  // abre DUAS cartas na mesa (regra de 17/10); quem cria pode preferir UMA. Padrão = duas, como sempre foi.
  const [paUma, setPaUma] = useState(false)
  const pregaoNovoOk = usePregaoNovo() || true // 🔨 27/11 (Diego: *"sim"*): a escolha de uma/duas cartas na sala grande vale pra TODOS
  const envUnicoOk = useEnvelopeUnicoLiberado() // ⚡ envelope único (28/10): só a conta do Diego por enquanto
  const [rapidoEnvUnico, setRapidoEnvUnico] = useState(false)
  // 🧱 LEILÃO DE CLUBES (27/09, em teste): o lote é um setor de clube e no fim vem a
  // convocação. Só aparece pra CLUBES_TESTERS e só no ⚡ Rápido online.
  const clubesOn = useClubesLiberado()
  const [rapidoClubes, setRapidoClubes] = useState(false)
  // 👑 11/11 (Diego: *"sim"* pra Kings nas salas online): só no Rápido e só pras contas da Kings (`useKingsLiberada`)
  const kingsVe = useKingsLiberada()
  const [kingsSala, setKingsSala] = useState(false)
  // ⚽🟦 06/12: FUTSAL (5 por time) — só Diego + Futpoint criam por enquanto
  const futsalVe = useFutsal()
  const [futsalSala, setFutsalSala] = useState(false)
  const [kingsBarSala, setKingsBarSala] = useState(true) // jogadores DA Kings League (padrão) ou os de sempre
  // 🌴 VICE CITY (19/11): sala rápida de Pregão aberto com cartas de golpe — só na conta do Diego até ele liberar (`useViceCity`)
  const viceVe = useViceCity()
  const [viceSala, setViceSala] = useState(false)
  const [pacSelecao, setPacSelecao] = useState(false) // 🏳️ leilão de Seleções (31/10, em teste): pacote = setor de uma SELEÇÃO
  const [pacConquistas, setPacConquistas] = useState(false) // 🏅 25/11: Leilão de Conquistas (só Diego + Futpoint)
  const conqVe = useConquistasLiberado()
  const [pacDecada, setPacDecada] = useState(false) // 📅 por década (31/10, em teste): pacote = clube/seleção numa década
  // 🃏 BAFO: o host decide se a partida vale carta (padrão) ou se é amistoso.
  // Ausente/antigo = VALENDO — é a identidade do modo; só o "não" é gravado.
  const [bafoValendo, setBafoValendo] = useState(true)
  // 🌍 COPA DO MUNDO ONLINE — em construção, só a conta do Diego enxerga
  const mundoOn = useMundoLiberado()
  const [copaAbrindo, setCopaAbrindo] = useState(false)
  const [copaErro, setCopaErro] = useState('')
  const [copaAberta, setCopaAberta] = useState(false) // 🌍 o torneio está na tela
  const [copaEstanteVer, setCopaEstanteVer] = useState(0) // 🏆 relê a estante quando entra troféu novo

  const [draftCopa, setDraftCopa] = useState<'liga' | 'liga_copa'>('liga') // 📋🏆 14/11 (Diego): Liga Draft pode ter a Copa dos 8 depois da liga — SÓ a Copa dos 8
  const [rapidoCopaMode, setRapidoCopaMode] = useState<'liga' | 'liga_copa' | 'liga_liberta' | 'liga_champions' | 'champions' | 'relampago' | 'liga_mundo' | 'liga_euro' | 'liga_america' | 'liga_libsala' | 'liga_mundialsala' | 'liga_champsala' | 'supermundial' | 'liga_riosp' | 'liga_sulminas' | 'liga_nordeste'>('liga_copa') // 🏆 o que acontece DEPOIS da liga: só a tabela · Copa dos 8 (padrão) · Libertadores · 🌍 Copa do Mundo
  const [sorteioClubesSel, setSorteioClubesSel] = useState(true) // 🎲 09/12 (Diego): sorteio já vem marcado. 28/11: clubes por SORTEIO AO VIVO nas convocadas de clube (o dono escolhe)
  const [relampagoChave, setRelampagoChave] = useState<16 | 32>(16) // ⚡ Relâmpago (28/10): chave de 16 ou 32, o dono escolhe
  const relampagoOn = useRelampagoLiberado() // ⚡ só a conta do Diego cria, por enquanto
  const americaOn = useAmericaLiberada() // 🌎 19/11: Liga + Copa América (só a conta do Diego por enquanto)
  const libSalaOn = useLibertaSalaLiberada() // 🏆 19/11: Liga + Libertadores com clubes reais (só a conta do Diego por enquanto)
  const supMunOn = useSuperMundialLiberado() // 🌍 26/11: Super Mundial + Liga + Champions convocada (só Diego e Futpoint)
  const euroOn = useEuroLiberada() // 🇪🇺 31/10: Liga + Eurocopa (24 seleções) — liberada pra todos com selo NOVO
  // 🌐 CARREIRA ONLINE: o host escolhe os rivais CPU do leilão (igual offline).
  // Quantidade + quais times da Série D (vazio = padrões).
  const [careerRivals, setCareerRivals] = useState(5)
  const [careerRivalPicks, setCareerRivalPicks] = useState<string[]>([])
  const toggleCareerRival = (team: string) => setCareerRivalPicks(prev => {
    if (prev.includes(team)) return prev.filter(t => t !== team)
    const next = [...prev, team]
    return next.length > careerRivals ? next.slice(next.length - careerRivals) : next
  })
  const previewComum = usePreviewComum() // 👁️ ver as telas de quem NÃO é Lenda (só as contas do Diego)
  const criarPassos = useCriarPassos() // 🧭 09/12: criar sala passo a passo (mockup criar-sala-passos.png)
  // 🧭 09/12 (Diego: *"deixar já pré apertado na liga + champions"*): no passo a passo a sala nasce com a ⭐ Liga + Champions (convocando)
  useEffect(() => { if (criarPassos && getSport() !== 'basquete') setRapidoCopaMode(m => m === 'liga_copa' ? 'liga_champsala' : m) }, [criarPassos])
  const criar2 = useCriarSala2() // 🔨 tela de criar sala v2 (só a conta do Diego, 29/08)
  // ⭐ 26/10 (Diego, print: *"aqui não é Lenda… é qualquer plano, quem tem plano mesmo que seja o de 9,90"*): criar Minhas Ligas é de
  // QUALQUER plano pago (a régua `ehPagante`: Craque/Lenda, batismo, fundador, sócio…). Antes era só o Lenda (tier ouro).
  const direitosLiga = useDireitos()
  const canLiga = ehPagante(myApoioPerk()?.tier, direitosLiga)
  // 🚪 QUEM ENTRA NA LIGA — mudou em 22/08, por decisão do Diego. Antes (regra de
  // 19/08) só Lenda/dono de batismo ENTRAVA. Ele reviu: *"vamos supor q só qm pode
  // criar e o lenda"* e, mais cedo, *"qm entra se tiver aberta pode ser qlqr um"*.
  // Faz sentido: quem paga é dono da liga; os amigos dele só precisam ser
  // convidados. Cobrar de quem só quer jogar espantava a turma inteira.
  // Pra voltar ao que era: `true` aqui.
  const LIGA_SO_LENDA_ENTRA = false
  const ligaOn = useLigaLiberada() // 🏆 modo Liga: em construção, só a conta do Diego
  // 📋 LIGA DRAFT (19/10, só a conta do Diego): por baixo é uma liga do Minhas Ligas (`roomMode === 'liga'`) com a marca
  // `ligaDraftSel` — assim a casa da turma (senha, dia/hora, troféus, dono fixo) vem inteira, sem caminho novo.
  const draftOn = useLigaDraftLiberada()
  const [ligaDraftSel, setLigaDraftSel] = useState(false)
  // 📋🏆 MINHA LIGA DRAFT (01/11): só Diego e Futpoint veem/criam. Por baixo é a Liga Draft (mesma tela de draft e anúncio), com
  // a marca `minhaLigaDraft` (1ª temporada com leilão normal, 45 s com ✋ pronto, perde a vez). `ehDraft` vale pras duas.
  const minhaOn = useMinhaLigaDraft()
  const [minhaSel, setMinhaSel] = useState(false)
  const ehMinha = minhaOn && minhaSel
  const ehDraft = (draftOn && ligaDraftSel && !minhaSel) || ehMinha
  // 🏟️ TIMES NA LIGA 10 · 20 (04/11): rápido e Minhas Ligas COM bots, futebol, fora da Liga Draft (a Minha Liga Draft já tem o
  // seletor dela, que usa o MESMO `ligaTamanho`). Relâmpago e Só Champions mostram o 10 travado (não têm liga).
  const tam10Mostra = !nbaSala && (roomMode === 'rapido' || (roomMode === 'liga' && !ehDraft && ligaComBots))
  const tam10Travado = rapidoCopaMode === 'relampago' || rapidoCopaMode === 'champions' || rapidoCopaMode === 'supermundial'
  // 🌴 19/11 (Diego: *"n era 10 pregão e 20 Tocaia?"*): Vice City é Pregão aberto = liga de 10 times, sempre (20 fica travado)
  // 🌴 19/11 (Diego: "inclua a opção de 20 times… mantendo o 10 como padrão já escolhido"): o Vice City não força mais 10 — só nasce em 10
  const viceAqui = roomMode === 'rapido' && viceSala && viceVe && !nbaSala
  const [viceCartasSel, setViceCartasSel] = useState<3 | 4 | 5>(3)
  const tam10Vale = ligaTamanho === 10 && ((tam10Mostra && !tam10Travado) || (roomMode === 'liga' && ehMinha && ligaComBots))
  const chaveSel = roomMode === 'rapido' && viceSala && viceVe ? 'vice' : roomMode === 'rapido' && kingsSala && kingsVe ? 'kings' : roomMode === 'liga' ? (minhaSel ? 'liga-minha' : ligaDraftSel ? 'liga-draft' : 'liga') : roomMode
  const chaveModo = (m: { v: string; draft?: boolean; minha?: boolean; kings?: boolean; vice?: boolean }) => m.vice ? 'vice' : m.kings ? 'kings' : m.v === 'liga' ? (m.minha ? 'liga-minha' : m.draft ? 'liga-draft' : 'liga') : m.v
  const amigosOn = useAmigos() // 👥 18/10: amigos + perfil (pra todos desde 19/10)
  const co2On = useCarreiraOnline2() // 🌐 carreira online v2 (19/10, só Diego)
  const fantasyOn = useFantasy() // 🔨 11/12 Leilão Fantasy (só Diego + Futpoint)
  const [perfilUid, setPerfilUid] = useState<string | null>(null)
  const [verAmigos, setVerAmigos] = useState(false) // 👥 19/10: "Chamar amigos" na sala de espera abre a lista com 📣 CHAMAR
  const meuRival = useMeuRival() // 🔥 o rival ganha uma chama do lado do nome na lista de técnicos
  const championsOn = useChampionsLiberada() // ⭐ Champions: EM BREVE pra geral; só a conta do Diego joga
  // 🏟️ COPAS REGIONAIS (10/10): só a conta do Diego vê, até o OK dele. Copa que o baralho
  // ainda não fecha (menos de 2 clubes por lado) aparece travada com "em breve".
  const regionalOn = useRegionalLiberada()
  const regionalId = (m: string): CopaRegionalId | null => { const id = m.startsWith('liga_') ? m.slice(5) : ''; return ehCopaRegional(id) ? id : null }
  const regionalTravadas = (['riosp', 'sulminas', 'nordeste'] as const).filter(id => clubesDaCopa(id).n < 2).map(id => `liga_${id}` as const)
  const [myLigas, setMyLigas] = useState<OpenRoom[]>([])
  // 📋 05/11 (Diego): quem NÃO tem plano joga em UMA Liga Draft por vez. Tentou entrar numa 2ª → aviso pedindo pra SAIR da
  // primeira (sim/não). Quem tem plano joga em quantas quiser. `trocaDraft` guarda pra onde ele queria ir e de qual liga sairia.
  // 🚪 03/12: sem plano e já em outra carreira online → barra NA ENTRADA da sala de espera (antes só no começar, e a pessoa ficava de fora)
  const [co2Barrado, setCo2Barrado] = useState<{ alvo: RoomInfo; pw?: string; outras: { id: string; nome: string; dono: boolean }[] } | null>(null)
  const [co2Tirando, setCo2Tirando] = useState<string | null>(null)
  const [trocaDraft, setTrocaDraft] = useState<{ alvo: RoomInfo; pw?: string; draft: boolean; sair: { id: string; nome: string } } | null>(null)
  // 🏆 SELETOR "Aberta × Liga Fechada" — DESENHO RECUSADO, NÃO RELIGAR.
  // ⚠️ Recado pras próximas sessões (e pra mim mesmo, que errei nisso em 22/08):
  // isto NÃO é uma feature esquecida esperando ser ligada. É o RESTO do desenho
  // ANTIGO, em que a Liga Fechada era um detalhezinho da sala rápida. O Diego
  // cortou esse desenho em 20/08, com estas palavras: *"tem q ser rápido, liga
  // fechada, carreira e bafo"* — ou seja, **Liga Fechada é MODO DE JOGO**, na
  // mesma fileira do Rápido/Carreira/Bafo, e é isso que está em
  // `scripts/mockup-liga-fechada.mjs` (o mockup que ele aprovou).
  // O modo de verdade JÁ EXISTE e funciona: `roomMode === 'liga'` (trava
  // `useLigaLiberada`), com data/hora marcada, o dono mandando nos troféus e o
  // SEU PRÓPRIO seletor de bots ("🤖 Bots na tabela").
  // Em 22/08 eu liguei este resto por engano e o Diego pegou na hora: *"mostra
  // duas vezes sobre bots ou não ao criar a sala e qd eu crio tá mt diferente do
  // mockup"*. Estava certo — a seção "A partida" aparece TAMBÉM no modo Liga, e
  // as duas perguntas de bot caíam na mesma tela.
  // Fica assim pra sempre. Quem for mexer em Liga Fechada, mexe no MODO.
  const [joinCode, setJoinCode] = useState('')
  const [formation, setFormation] = useState<FormationKey>('4-3-3')
  const [roomName, setRoomName] = useState('')
  const [roomLocked, setRoomLocked] = useState(false)  // sala fechada (com senha)
  const [roomPw, setRoomPw] = useState('')
  const [roomStream, setRoomStream] = useState(false)  // modo stream (esconde valores)
  const [streamModal, setStreamModal] = useState(false) // caixa explicando o modo stream
  const [liveUrl, setLiveUrl] = useState('') // 🔴 link da live (só com o Modo Stream ligado)
  // 📺 CAMPO 2D na sala (20/10, só a conta do Diego por enquanto): o dono escolhe ao criar e vale pra todos da sala
  const campo2dOn = useCampo2DLiberado()
  // 🗂️ visual novo das salas (23/10, só a conta do Diego): filtro da lista e os modos recolhidos no criar
  const salasNovo = useSalasVisualNovo()
  const onlineHub = salasNovo // 🏀 09/11: basquete na mesma lista/criação nova do futebol
  const salasLista = useSalasListaNova() // 🗂️ lista de salas abertas nova: liberada pra todos em 31/10
  // 🖥️ CRIAR SALA NO COMPUTADOR (23/10, liberado pra todos, só ≥1100px): todas as etapas abertas + "Sua sala" ao lado
  const desk = useTelaPC()
  const salasEspera = useSalasEsperaNova() // 🗂️③ só a SALA DE ESPERA nova está liberada pra todos (23/10)
  const [filtroSala, setFiltroSala] = useState<'todas' | 'envelope' | 'tocaia' | 'pregao' | 'unico' | 'clubes' | 'duplas'>('todas')
  const [regrasAbertas, setRegrasAbertas] = useState(false)
  const [room2d, setRoom2d] = useState(false)
  // ⚡ TURNO ÚNICO (06/11, pedido aprovado pelo Diego; só a conta dele até liberar): com LIGA DE 20, quem cria escolhe 38 rodadas
  // (ida e volta, padrão) ou 19 (só ida, todo jogo em campo neutro). Rápido, 🏆 Liga da Turma e 📋 Liga Draft. Fora: liga de 10
  // (já tem as 18 dela), Relâmpago e Só Champions (não têm liga), Kings, Bafo, Copa do Mundo, carreira e basquete.
  const turnoOn = useTurnoUnicoLiberado()
  const [turnoUnicoSel, setTurnoUnicoSel] = useState(false)
  const turnoMostra = turnoOn && !nbaSala && formation !== 'kings' && !tam10Vale
    && (roomMode === 'rapido' || roomMode === 'liga')
    && ((roomMode === 'liga' && ehDraft) || (rapidoCopaMode !== 'relampago' && rapidoCopaMode !== 'champions' && rapidoCopaMode !== 'supermundial'))
  const turnoVale = turnoMostra && turnoUnicoSel
  const [roomManual, setRoomManual] = useState(false)  // 🎮 modo manual: host controla o ritmo (auto = padrão)
  // 🎮 08/11 (Diego: *"no draft pode deixar já ativo o manual direto sem ter que apertar… no Liga da Turma mesma coisa"*): escolher
  // Liga da Turma ou Liga Draft já marca o Manual (quem não tem Manual continua no Auto — o envio só grava com `hasManual`). Dá pra desmarcar.
  useEffect(() => { if (roomMode === 'liga') setRoomManual(true) }, [roomMode])
  const manualSalaOk = true // 🎮 07/12 (Diego): o Manual das SALAS é de todo dono de sala; o do plano é o Manual da CARREIRA
  const hasManual = useHasManual() // ⭐ 26/10: criar sala no Manual (e com o 2D) é do plano — a mesma régua do Modo Manual
  const [manualAviso, setManualAviso] = useState(false), [aviso2d, setAviso2d] = useState(false)
  const troca2dConta = useTroca2DSala() // 📺⚡ 05/11: o dono troca 2D ↔ rápido DEPOIS de criar (por enquanto só a conta do Diego)
  // 📺 o 2D já lançou pra esta conta E ela tem plano. 05/11 (Diego): o ⭐ Craque SALAS (9,90) também cria sala 2D — só o Manual
  // continua sendo do Completo pra cima (*"o botão manual tudo bem não permitir, mas o 2D teria que ter"*)
  // 🎁 07/11 (Diego): a SALA RÁPIDA também dá o 2D de benefício — até a sala grátis do dia (*"ele pode criar uma sala de graça pra
  // ele, pra teste… e já pode ter opção de 2D"*). Liga Draft/Liga da Turma e carreira em sala continuam do plano.
  const pode2d = campo2dOn && (hasManual || direitosLiga?.mensalPlano === 'craque_salas' || roomMode === 'rapido')
  const [roomChat, setRoomChat] = useState(true)  // 💬 chat da sala: o host decide na criação (padrão = ligado)
  const [auctionSecs, setAuctionSecs] = useState(45) // ⏱️ tempo do leilão: 45 (padrão), outro nº, ou 0 = host avança no botão
  const [pwModal, setPwModal] = useState<RoomInfo | null>(null) // pedindo senha pra entrar
  const [co2Aberta, setCo2Aberta] = useState(false) // 🌐 27/11: o cartão CARREIRA ONLINE em "O jogo" está escolhido (os blocos dela aparecem embaixo)
  const [co2Auto, setCo2Auto] = useState(false) // 🏟️ 28/11: o dono apertou Começar na sala de espera → a carreira larga sozinha
  const [co2Indo, setCo2Indo] = useState(false)
  const [co2Erro, setCo2Erro] = useState('')
  const [co2Volta, setCo2Volta] = useState(false) // ↩️ 02/12: veio do Voltar de "Suas carreiras" → cai direto na carreira
  const [co2Espera, setCo2Espera] = useState<string | null>(null) // 🌐 27/11: a sala de espera da carreira online, como página
  useEffect(() => { if (!co2Espera) setCo2Volta(false) }, [co2Espera]) // saiu da carreira por qualquer porta: o próximo Entrar não volta direto
  const [pwEntry, setPwEntry] = useState('')
  const [room, setRoom] = useState<RoomInfo | null>(null)
  // ⚽🟦 06/12: a sala em que a pessoa está decide se as convocações são de futsal (5) ou de campo (11) — vale também na sala de espera
  // e nas copas que rodam fora do motor da partida.
  const formacaoDaSala = (room?.game_state as { formation?: string } | undefined)?.formation
  useEffect(() => { if (room?.id) setFutsalModo(typeof formacaoDaSala === 'string' && formacaoDaSala.startsWith('fs-')) }, [room?.id, formacaoDaSala]) // (sem sala conhecida não mexe: a partida em andamento é quem manda)
  const [players, setPlayers] = useState<RoomPlayer[]>([])
  // 🚪🔊 21/11: plim quando ENTRA alguém na sala de espera (não toca na 1ª leitura nem quando alguém sai)
  const nGente = useRef(0)
  useEffect(() => { const n = players.length; if (phase === 'waiting' && nGente.current > 0 && n > nGente.current) playEntrou(); nGente.current = n }, [players.length]) // eslint-disable-line react-hooks/exhaustive-deps
  const [isHost, setIsHost] = useState(false)
  // 🏟️ 28/11: sala de espera da CARREIRA ONLINE (sala normal do jogo, mode 'carreira2'). Quando o dono começa, a sala ganha
  // `co2Iniciada` e cada convidado é levado pra carreira (vale pra qualquer conta que entrou na sala, não só as de teste).
  const salaCo2Aqui = (room?.game_state?.mode as string | undefined) === 'carreira2'
  // 🌐 05/12: quem entra pela LISTA de salas chega com um resumo da sala (só nome e modo). Na carreira online isso escondia as regras
  // da carreira do convidado (ele via as de sala rápida) e atrasava a ida pra carreira. Uma leitura só, ao chegar na sala de espera.
  useEffect(() => {
    const g = room?.game_state as (GS & { co2Sala?: string }) | undefined
    if (phase !== 'waiting' || !room?.id || !salaCo2Aqui || g?.co2Sala) return
    let vivo = true
    void supabase.from('game_rooms').select('game_state').eq('id', room.id).maybeSingle().then(({ data }) => {
      const gs = (data as { game_state?: GS & { co2Sala?: string } } | null)?.game_state
      if (vivo && gs?.co2Sala) setRoom(r => (r && r.id === room.id ? { ...r, game_state: gs } : r))
    })
    return () => { vivo = false }
  }, [phase, room?.id, salaCo2Aqui]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    const g = room?.game_state as (GS & { co2Sala?: string; co2Iniciada?: boolean }) | undefined
    if (phase !== 'waiting' || (room?.game_state?.mode as string | undefined) !== 'carreira2' || !g?.co2Iniciada || !g.co2Sala) return
    // Vale também para o dono que recarregou depois de registrar a turma, antes da largada.
    setCo2Auto(isHost)
    if (co2Espera !== g.co2Sala) setCo2Espera(g.co2Sala)
  }, [room, phase, isHost, co2Espera])
  const [roomError, setRoomError] = useState('')
  const [bafoBarrado, setBafoBarrado] = useState<'entrar' | 'criar' | null>(null) // 🃏 21/11: sem cartas que fechem um time = não entra nem cria sala de Bafo (abre o banner explicando)
  const [limiteDia, setLimiteDia] = useState(false) // 🏟️ grátis já criou a sala do dia (14/10)
  // 🏟️⏱️ 07/12 (Diego aprovou): avisa ANTES de montar a sala que a sala grátis do dia já foi usada (antes só aparecia no fim, depois de
  // escolher tudo — a mesma pessoa batia ~7 vezes). Só LEITURA (`esc_sala_dia_status`); quem decide ainda é o gatilho do banco. Erro = não avisa.
  const [salaDiaUsada, setSalaDiaUsada] = useState(false)
  const [verCriarMesmoAssim, setVerCriarMesmoAssim] = useState(false)
  // 🕐 03/11: conta nova REPETIDA no mesmo aparelho espera 24 h pra criar sala (o banco decide: `esc_conta_nova_espera`).
  // contaNovaFim = quando libera (ms); null = sem espera. A 1ª conta do aparelho nunca vê isso.
  const [contaNovaFim, setContaNovaFim] = useState<number | null>(null)
  const [contaNovaBox, setContaNovaBox] = useState(false)
  useEffect(() => {
    if (!user) { setContaNovaFim(null); return }
    supabase.rpc('esc_conta_nova_minha_espera').then(({ data }) => { const seg = Number(data) || 0; setContaNovaFim(seg > 0 ? Date.now() + seg * 1000 : null) }, () => {})
  }, [user?.id]) // eslint-disable-line react-hooks/exhaustive-deps
  const [confirmaEmail, setConfirmaEmail] = useState(false) // 📱✉️ 3ª conta do aparelho: confirmar e-mail pra criar sala (30/10)
  // 🚪 códigos das salas que estão travando a criação (ver a trava mais abaixo)
  const [salasPresas, setSalasPresas] = useState<string[]>([])
  const [encerrando, setEncerrando] = useState(false)
  // `criarDepois`: na tela de CRIAR SALA, encerrar e já criar a sala nova no mesmo
  // toque (pedido do Diego, 02/09: *"tem que ter algum botão pra excluir as salas
  // abertas e permitir ele criar"*). Nos pop-ups de senha/carreira só encerra.
  const encerrarSalasPresas = async (criarDepois = false) => {
    if (!salasPresas.length) return
    setEncerrando(true)
    // apaga só as MINHAS (o filtro por host_id é a trava — ninguém encerra sala
    // de outro), e só as que estavam travando.
    const { data: { user } } = await supabase.auth.getUser()
    if (user) {
      await supabase.from('game_rooms').delete().eq('host_id', user.id).in('code', salasPresas).then(() => {}, () => {})
    }
    setSalasPresas([]); setRoomError(''); setLimiteDia(false); setEncerrando(false)
    if (criarDepois) await createRoom()
  }
  const [resumeRoom, setResumeRoom] = useState<RoomInfo | null>(null) // partida em andamento: pergunta voltar/sair
  const [myCareers, setMyCareers] = useState<OpenRoom[]>([]) // saves de carreira online do host (só do criador)
  const [resumingCareer, setResumingCareer] = useState<OpenRoom | null>(null) // painel "continuar carreira" com as 3 opções do amigo faltando
  // salas abertas (lista pública)
  const [desktopDestination] = useState(peekOnlineDestination)
  const [tab, setTab] = useState<'create' | 'open' | 'join'>(()=>desktopDestination==='create'||desktopDestination==='join'?desktopDestination:'open')
  const [showLeagues,setShowLeagues] = useState(desktopDestination==='leagues')
  useEffect(()=>{clearOnlineDestination()},[])
  useEffect(()=>{
    if(!showLeagues||phase!=='menu'||tab!=='open')return
    document.getElementById('ll-minhas-ligas')?.scrollIntoView({behavior:'smooth',block:'start'})
  },[showLeagues,phase,tab,myLigas.length])
  const [openRooms, setOpenRooms] = useState<OpenRoom[]>([])
  // 🚫🔴 só o Diego vê o botão de tirar o destaque de uma live falsa (13/10); o banco confere de novo
  const souCriador = useIsAdmin()
  const tiraDestaque = async (roomId: string) => {
    const { data } = await supabase.rpc('esc_tira_destaque', { p_room: roomId })
    if (data === true) setOpenRooms(prev => prev.map(x => (x.id === roomId && x.game_state ? { ...x, game_state: { ...x.game_state, liveUrl: undefined } } : x)))
  }
  const [listLoading, setListLoading] = useState(false)
  const [search, setSearch] = useState('')
  // edição rápida do nome de técnico (na home)
  const [editingName, setEditingName] = useState(false)
  const [nameDraft, setNameDraft] = useState('')
  const [nameErr, setNameErr] = useState('') // 🔒 nome único: aviso quando o nome já tem dono
  // 💬 CHAT DA SALA DE ESPERA: igual ao chat do leilão — mensagens que FICAM
  // (lista rolável, não somem), caixa pra digitar e as frases prontas. Trafegado
  // por broadcast no MESMO canal realtime da sala (esclobby). Badge de não-lidas
  // por usuário (zera ao abrir a gaveta).
  const [lobbyChat, setLobbyChat] = useState<LobbyMsg[]>([])
  const [lobbyChatOpen, setLobbyChatOpen] = useState(false)
  const [lobbyUnread, setLobbyUnread] = useState(0)
  const [hostLeft, setHostLeft] = useState(false) // 👑 host saiu da sala de espera → banner e volta pro menu
  const lobbyOpenRef = useRef(false)
  const lobbyListRef = useRef<HTMLDivElement>(null)
  const lobbyChanRef = useRef<ReturnType<typeof supabase.channel> | null>(null)
  const addLobbyChat = useCallback((e: LobbyMsg, mine: boolean) => {
    if (!mine && (barradoNoChat(String(e?.text ?? '')) || (e?.re && barradoNoChat(String(e.re.text ?? ''))))) return // 🚫 o que chega de versão antiga com link/divulgação é descartado
    e = { ...e, text: limpaOfensa(String(e?.text ?? '')), ...(e?.re ? { re: { ...e.re, text: limpaOfensa(String(e.re.text ?? '')) } } : {}) } // 🚫 10/12: preconceito/abuso vira ***
    setLobbyChat(prev => prev.some(x => x.id === e.id) ? prev : [...prev.slice(-60), e])
    if (!mine && !lobbyOpenRef.current) setLobbyUnread(u => Math.min(99, u + 1))
  }, [])
  const openLobbyChat = (open: boolean) => {
    lobbyOpenRef.current = open; setLobbyChatOpen(open)
    if (open) setLobbyUnread(0)
  }
  useEffect(() => {
    if (tab !== 'create' || !user?.id || limiteDia) return
    let vivo = true
    supabase.rpc('esc_sala_dia_status').then(({ data, error }) => {
      if (!vivo || error) return
      const usada = !!(data as { usada?: boolean } | null)?.usada
      setSalaDiaUsada(usada)
      if (usada) logApoio('🏟️ sala do dia já usada (aviso antes de montar)')
    }, () => {})
    return () => { vivo = false }
  }, [tab, user?.id, limiteDia])
  const sendLobbyChat = (text: string, re?: ChatRe) => {
    const t = cutName(text.trim(), 160) // corte seguro (não parte emoji → nada de json inválido)
    if (!t) return
    const myName = players.find(p => p.user_id === user?.id)?.manager_name ?? 'Você'
    // 🚫 FILTRO (07/12, Diego): link ou divulgação de outro jogo não sai do aparelho — quem escreveu vê só o aviso
    const barrado = barradoNoChat(t)
    if (barrado) { addLobbyChat({ id: Math.random().toString(36).slice(2), uid: user?.id ?? 'me', name: myName, text: avisoBarrado(barrado, getLang() === 'en') }, true); return }
    const e: LobbyMsg = { id: Math.random().toString(36).slice(2), uid: user?.id ?? 'me', name: myName, text: limpaOfensa(t), ...(re ? { re: { ...re, text: limpaOfensa(re.text) } } : {}) }
    addLobbyChat(e, true) // mostra o meu na hora (o canal não devolve o próprio broadcast)
    // 📉 ECO REMOVIDO (04/08, OK do Diego): mandava em 'chat' E 'emote' (dobro de
    // mensagem Realtime na fatura). Agora só 'chat'; o OUVINTE de 'emote' fica
    // (mensagem de aba antiga ainda aparece pra todo mundo). Aba muito antiga
    // deixa de ver as novas até dar F5 — custo aceito.
    lobbyChanRef.current?.send({ type: 'broadcast', event: 'chat', payload: e })
  }
  // 🎈 zoeira que FLUTUA (não entra no chat): sobe na tela e some, pra todos da sala.
  const [lobbyFloats, setLobbyFloats] = useState<LobbyFloat[]>([])
  const addLobbyFloat = useCallback((f: LobbyFloat) => {
    setLobbyFloats(prev => prev.some(x => x.id === f.id) ? prev : [...prev.slice(-10), f])
    window.setTimeout(() => setLobbyFloats(prev => prev.filter(x => x.id !== f.id)), 3000)
  }, [])
  const ultimoFloatRef = useRef(0)
  const sendLobbyFloat = (emoji: string, text?: string) => {
    // ⏳ 17/10: a mesma espera de 2s das reações da partida (Diego: "aperta uma vez, espera 2 segundos")
    if (Date.now() - ultimoFloatRef.current < EMOTE_ESPERA_MS) return
    ultimoFloatRef.current = Date.now()
    const myName = players.find(p => p.user_id === user?.id)?.manager_name ?? 'Você'
    const f: LobbyFloat = { id: Math.random().toString(36).slice(2), emoji, text, name: myName, x: 14 + Math.random() * 62 }
    addLobbyFloat(f) // mostra o meu na hora (o canal não devolve o próprio broadcast)
    lobbyChanRef.current?.send({ type: 'broadcast', event: 'float', payload: f })
  }
  // 📞 BUZINA DA ZOEIRA (v1, sala de espera): áudio de meme que toca pra SALA
  // INTEIRA. Regras anti-bagunça: (1) UM som por vez na sala — chegou outro no
  // meio, é descartado (sem fila: som atrasado confunde); (2) cooldown de 30s
  // POR PESSOA (o botão mostra a contagem); (3) sempre com assinatura flutuante
  // de quem mandou. Fora do reducer/jogo — zero impacto em qualquer partida.
  const SFX_COOLDOWN_S = 30
  const sfxPlayingRef = useRef(false)
  const sfxLastRef = useRef(0)
  const [sfxCoolLeft, setSfxCoolLeft] = useState(0)
  useEffect(() => {
    if (sfxCoolLeft <= 0) return
    const t = setTimeout(() => setSfxCoolLeft(s => s - 1), 1000)
    return () => clearTimeout(t)
  }, [sfxCoolLeft])
  const playSfx = useCallback((fromName: string, key = 'ligar') => {
    // cardápio da buzina: arquivo, duração (trava) e o balão de assinatura
    const lib: Record<string, { file: string; dur: number; emoji: string; balao: string }> = {
      ligar: { file: 'posso-te-ligar.mp3', dur: 9000, emoji: '📞', balao: 'mandou: "Posso te ligar agora?" 🔊' },
      meme2: { file: 'meme2.mp3', dur: 17000, emoji: '🎙️', balao: 'soltou AQUELE áudio 🔊' },
      siuu: { file: 'siuu.mp3', dur: 3000, emoji: '🗣️', balao: 'gritou SIIIIUUU! 🔊' },
      novo5: { file: 'myinstants5.mp3', dur: 6000, emoji: '🔊', balao: 'soltou um áudio novo 🔊' },
      // 🐊☀️ os dois que o Diego mandou em 25/08. A `dur` é a duração REAL medida no
      // arquivo (ffprobe) — ela é a trava de "um som por vez na sala", então chutar
      // pra menos deixaria dois áudios tocando por cima um do outro.
      // 🎖️ 05/10: o Diego trocou o áudio do jacaré pelo "Dictador" (23 s). A CHAVE continua `jacare` de
      // propósito: quem está com a versão velha aberta recebe a mesma chave e toca o `jacare.mp3`, que
      // agora é o MESMO áudio novo — chave nova cairia no "Posso te ligar" deles (o `?? lib.ligar`).
      jacare: { file: 'ditador.mp3', dur: 23300, emoji: '🎖️', balao: 'soltou o DICTADOR 🎖️🔊' },
      bomdia: { file: 'bom-dia.mp3', dur: 27700, emoji: '☀️', balao: 'mandou um BOM DIA pra sala ☀️🔊' },
    }
    const s = lib[key] ?? lib.ligar
    if (sfxPlayingRef.current) return // um som por vez na sala
    sfxPlayingRef.current = true
    // 🔇 respeita o MUDO do jogo (o alto-falante do canto): quem silenciou vê o
    // balão da zoeira, mas não ouve nada. A trava de "um por vez" segue igual
    // pra manter o ritmo da sala sincronizado.
    if (!isMuted()) {
      try {
        const a = new Audio(`${import.meta.env.BASE_URL}sfx/${s.file}`)
        a.onended = () => { sfxPlayingRef.current = false }
        a.onerror = () => { sfxPlayingRef.current = false }
        a.play().catch(() => { sfxPlayingRef.current = false }) // autoplay bloqueado: falha em silêncio
      } catch { sfxPlayingRef.current = false }
    }
    window.setTimeout(() => { sfxPlayingRef.current = false }, s.dur) // trava de segurança (e janela do mudo)
    addLobbyFloat({ id: Math.random().toString(36).slice(2), emoji: s.emoji, text: s.balao, name: fromName, x: 14 + Math.random() * 62 })
  }, [addLobbyFloat])
  const sendSfx = (key: string) => {
    if (sfxPlayingRef.current || Date.now() - sfxLastRef.current < SFX_COOLDOWN_S * 1000) return
    sfxLastRef.current = Date.now(); setSfxCoolLeft(SFX_COOLDOWN_S)
    const myName = players.find(p => p.user_id === user?.id)?.manager_name ?? 'Você'
    lobbyChanRef.current?.send({ type: 'broadcast', event: 'sfx', payload: { name: myName, key } })
    playSfx(myName, key) // o canal não devolve o próprio broadcast — toca local também
  }
  // 🐊 SOLTA O MASCOTE NA SALA DE ESPERA (25/09). Diego: *"daria pra pôr o solta o
  // mascote ali também? Mas com a mesma regra do áudio, sem poder apertar disparado
  // pra dar chance de outros apertarem também"*. Então:
  //  · o bicho é o MESMO do leilão (`MascoteAtravessa`), viajando pelo canal DA SALA
  //    DE ESPERA (`masc`) — a partida ainda não existe, o canal do jogo está fechado;
  //  · o relógio de 30 s é UM SÓ com os áudios (decisão dele: *"pode ser sim"*):
  //    soltou um áudio, espera pra soltar o bicho, e vice-versa;
  //  · bichos PODEM se cruzar — ele dispensou o "um por vez" (*"o bicho não precisa
  //    ser um por vez não"*); a trava de um por vez continua só nos áudios;
  //  · quem não tem mascote (clube sem batismo) não vê o botão — régua de sempre.
  //  🔁 26/09: o relógio do BICHO virou PRÓPRIO e caiu pra 5 s (Diego: *"coloque pra 5s o tempo
  //  do mascote na sala de espera que tava 30s"*). Os áudios seguem com os 30 s deles.
  const MASC_COOLDOWN_S = 5
  const mascLastRef = useRef(0)
  const [mascCoolLeft, setMascCoolLeft] = useState(0)
  useEffect(() => {
    if (mascCoolLeft <= 0) return
    const t = setTimeout(() => setMascCoolLeft(s => s - 1), 1000)
    return () => clearTimeout(t)
  }, [mascCoolLeft])
  const meuSocio = useMeuSocio()
  const mascKey = meuSocio?.ativo && meuSocio.mascoteKey && MASCOTES[meuSocio.mascoteKey] ? meuSocio.mascoteKey : null
  const sendMasc = () => {
    if (!mascKey || Date.now() - mascLastRef.current < MASC_COOLDOWN_S * 1000) return
    mascLastRef.current = Date.now(); setMascCoolLeft(MASC_COOLDOWN_S)
    const myName = players.find(p => p.user_id === user?.id)?.manager_name ?? 'Você'
    const e: EmoteEvent = { id: Math.random().toString(36).slice(2), from: -1, kind: `masc:${mascKey}`, text: `${myName} soltou o bicho! 🔊`, ts: Date.now() }
    addEmote(e) // o meu aparece na hora (o canal não devolve o próprio broadcast)
    lobbyChanRef.current?.send({ type: 'broadcast', event: 'masc', payload: e })
  }

  useEffect(() => {
    // 🔑 o link do e-mail traz a marca de recuperação na URL (hash no fluxo
    // clássico, query no PKCE) — detecta JÁ no carregamento, antes de qualquer
    // evento, e arma a trava. Sem isso, dependia só do evento (que se perde).
    try {
      const marca = `${window.location.hash} ${window.location.search}`
      if (marca.includes('type=recovery')) startRecovery()
    } catch { /* ignora */ }
    let ativo = true
    let eventoRecebido = false
    void supabase.auth.getSession().then(({ data }) => {
      if (!ativo || eventoRecebido) return
      const u = data.session?.user ?? null
      setUser(u); setSessaoLida(true); if (u && !recoveringRef.current) setPhase(p => p === 'auth' ? 'menu' : p)
    }).catch(() => { setSessaoLida(true) /* JanelaConta mostra o erro e permite tentar novamente. */ })
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (!ativo) return
      eventoRecebido = true
      const u = session?.user ?? null
      // 🔑 voltou pelo link de redefinição: NÃO cai no menu — abre a tela de nova senha
      if (event === 'PASSWORD_RECOVERY') { setUser(u); startRecovery(); return }
      setUser(u); setSessaoLida(true)
      if (!recoveringRef.current) {
        if (u) setPhase(p => p === 'auth' ? 'menu' : p)
        else if (event === 'SIGNED_OUT') setPhase('menu') // 👀 saiu da conta: continua vendo as salas, como visitante
      }
    })
    return () => { ativo = false; subscription.unsubscribe() }
  }, [startRecovery])

  // 👥 19/10: a lista de amigos sabe em que sala de ESPERA eu estou (pra mostrar 📣 CHAMAR)
  useEffect(() => {
    marcaSalaEspera(phase === 'waiting' && room ? room.code : null)
  }, [phase, room?.code]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => marcaSalaEspera(null), [])
  // 🚪 "Entrar na sala" do amigo com o lobby JÁ aberto: mesma porta do link ?j=CODE. Já estou numa sala? Não sai sozinho
  // (sair mexe na coroa) — avisa e deixa a pessoa decidir.
  useEffect(() => {
    const h = (e: Event) => {
      const code = String((e as CustomEvent<string>).detail || '').toUpperCase()
      if (!code || !user || recoveringRef.current) return // sem login: o código fica guardado e entra depois de logar
      clearInvite()
      if (room) { setRoomError(tr(`Você já está na sala ${room.code}. Saia dela primeiro pra entrar na ${code}.`, `You are already in room ${room.code}. Leave it first to join ${code}.`)); return }
      void (async () => {
        const { data: rd } = await supabase.from('game_rooms').select('*').eq('code', code).maybeSingle()
        if (!rd || rd.game_state?.__game !== tagAtual()) { setRoomError(tr('Sala não encontrada.', 'Room not found.')); return }
        if (rd.status !== 'waiting') { setRoomError(tr('Essa sala já começou — não dá mais pra entrar.', 'That room already started — you can’t join anymore.')); return }
        setLoading(true)
        await enterRoom(rd as RoomInfo)
      })()
    }
    window.addEventListener(EVENTO_ENTRAR_SALA, h)
    return () => window.removeEventListener(EVENTO_ENTRAR_SALA, h)
  }, [user, room]) // eslint-disable-line react-hooks/exhaustive-deps

  // Reconecta sozinho se a página recarregou com uma sala salva (ex.: o
  // navegador descartou a aba ao trocar pro WhatsApp e voltar).
  // Também consome o código de convite (?j=CODE) e entra na sala automaticamente
  // — para quem já estava logado (0 clique) e para quem acabou de se cadastrar.
  useEffect(() => {
    if (!user || recoveringRef.current) return // 🔑 redefinindo senha: nada de navegar
    const invite = loadInvite()
    if (invite) {
      ;(async () => {
        const { data: rd } = await supabase.from('game_rooms').select('*').eq('code', invite).maybeSingle()
        if (!rd || rd.game_state?.__game !== tagAtual()) { clearInvite(); return }
        clearInvite()
        setLoading(true)
        await enterRoom(rd as RoomInfo)
      })()
      return
    }
    const savedId = loadSavedRoom()
    if (!savedId) return
    ;(async () => {
      const rd = (await supabase.from('game_rooms').select('*').eq('id', savedId).maybeSingle()).data
      if (!rd || rd.game_state?.__game !== tagAtual()) { clearSavedRoom(); return }
      // 🩹 SALA PRESA: diz que COMEÇOU mas não tem jogo nenhum dentro (nenhum
      // técnico montado). Acontecia quando o aviso do banco se perdia entre marcar
      // "começou" e montar a partida — e deixava a sala num beco sem saída: sem
      // botão de abrir o pregão (a sala já "começou") e sem partida pra voltar.
      // Foi o que travou a liga do Diego em 22/08. Aqui a sala é tratada como se
      // ainda estivesse ESPERANDO, e o dono consegue abrir o pregão de novo.
      // ⏱️ só depois de 20s parada: nos primeiros segundos de um início NORMAL o
      // estado ainda não subiu, e confundir os dois faria alguém remontar por cima
      // de uma partida de verdade.
      const semJogo = (rd.game_state?.managers?.length ?? 0) === 0
        && Date.now() - new Date(rd.updated_at ?? 0).getTime() > 20_000
      if (rd.status === 'started' && !semJogo) {
        // partida em andamento: NÃO entra direto. Confirma que ainda sou da
        // sala e mostra a pergunta "voltar pra partida ou sair" no menu.
        const { data: mySlot } = await supabase.from('room_players').select('user_id').eq('room_id', rd.id).eq('user_id', user.id).maybeSingle()
        if (!mySlot) { clearSavedRoom(); return }
        setResumeRoom(rd)
        return
      }
      if (rd.status === 'started' && semJogo) {
        // desfaz a marca errada pra o botão voltar (e pra sala não ficar "em jogo"
        // na lista de todo mundo, enganando quem tenta entrar).
        await supabase.from('game_rooms').update({ status: 'waiting' }).eq('id', rd.id)
          .eq('status', 'started').then(() => {}, () => {})
        rd.status = 'waiting'
      }
      // 🚪 02/12 (Diego: "pq eu q tenho q decidir aonde entro"): a sala de espera de uma CARREIRA ONLINE que já começou não puxa
      // ninguém sozinha ao abrir as salas — ela levava direto pro leilão da carreira. A carreira se abre por "Suas carreiras".
      const gsW = rd.game_state as (GS & { co2Iniciada?: boolean }) | undefined
      if (rd.status === 'waiting' && (gsW?.mode as string | undefined) === 'carreira2' && gsW?.co2Iniciada) { clearSavedRoom(); return }
      if (rd.status === 'waiting') {
        const { data: mySlot } = await supabase.from('room_players').select('*').eq('room_id', rd.id).eq('user_id', user.id).maybeSingle()
        if (!mySlot) { clearSavedRoom(); return }
        setRoom(rd); setIsHost(rd.host_id === user.id); setPhase('waiting')
        return
      }
      clearSavedRoom()
    })()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user])

  // saves de carreira online do host: carrega ao abrir o menu
  useEffect(() => {
    if (phase !== 'menu' || !user) return
    fetchMyCareers(); fetchMyLigas()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, user])

  // carrega a lista ao abrir "Salas abertas" e ATUALIZA sozinha a cada 8s (era
  // 5s — corte de consumo 04/08, OK do Diego; sala nova aparece ~3s "depois",
  // e o botão 🔄 continua atualizando na hora pra quem tiver pressa).
  useEffect(() => {
    if (phase !== 'menu' || tab !== 'open') return
    fetchOpenRooms()
    // 10s (era 8s): na queda de 08/09 a lista era 1 em cada 5 pedidos ao banco no
    // pico. Sala nova aparece ~5s "depois"; o botão 🔄 continua na hora.
    // 🧯 09/11: com o jogo minimizado ninguém está olhando a lista — não pergunta ao banco; ao voltar, atualiza na hora.
    const iv = setInterval(() => { if (!document.hidden) fetchOpenRooms(true) }, 10000)
    const volta = () => { if (!document.hidden) fetchOpenRooms(true) }
    document.addEventListener('visibilitychange', volta)
    return () => { clearInterval(iv); document.removeEventListener('visibilitychange', volta) }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, tab, esporteSala])

  useEffect(() => {
    if (!room) return
    // 💾 hidrata o histórico salvo NESTE aparelho: o broadcast é só ao vivo, então
    // sem isso trocar de app / recarregar zerava o chat. Guardamos por sala.
    try {
      const raw = localStorage.getItem(`esc-lobbychat-${room.id}`)
      const arr = raw ? JSON.parse(raw) as LobbyMsg[] : []
      setLobbyChat(Array.isArray(arr) ? arr : [])
    } catch { setLobbyChat([]) }
    setLobbyUnread(0)
    fetchPlayers(room.id)
    const ch = instrumenta(supabase.channel(`esclobby:${room.id}`), 'espera', room.id) // 📏 conta o que passa no canal da sala de espera
      .on('postgres_changes', { event: '*', schema: 'public', table: 'room_players', filter: `room_id=eq.${room.id}` }, (p: unknown) => { medeRecebida('espera', room.id, 'db:room_players', p); fetchPlayers(room.id) })
      .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'game_rooms', filter: `id=eq.${room.id}` },
        ({ new: r }: { new: RoomInfo }) => {
          medeRecebida('espera', room.id, 'db:game_rooms', r)
          // 📣 A SALA VOLTOU PRA ESPERA → a PRÓXIMA largada é uma largada NOVA.
          // (18/09, relato do Bruno pro Diego: *"eu tô jogando entre duas pessoas, chega
          // um amigo, eu clico pra voltar pra sala de espera, ele entra, eu abro o pregão
          // de novo e só continua eu e o outro — o novo não entra e o pregão continua de
          // onde parou"*.) Em 15/09 eu consertei UMA das duas travas que engoliam essa
          // largada (o `jaTocoAquiComoDono`) e não vi a outra: o `jaIniciouRef` guarda
          // "já montei ESTA sala" pela VIDA do componente, então a 2ª largada da MESMA
          // sala caía no `return true` e não montava nada — com o elenco velho, sem o
          // amigo novo. Zerar aqui é o lugar certo: o aviso do banco chega em TODO
          // aparelho, então host e convidados voltam a poder largar juntos.
          if (r.status !== 'started') jaIniciouRef.current = null
          if (r.status === 'started') { triggerStart(r); return }
          // 🌍 SALA DE COPA: aqui o `game_state` é minúsculo (não tem elenco de
          // ninguém) e é justamente por ele que a FICHA da Copa chega. Só neste
          // modo o estado inteiro é adotado — nos outros continua entrando só o
          // host_id, como sempre, pra não atropelar nada da sala.
          if ((r.game_state as GS)?.mode === 'mundo') {
            setRoom(prev => prev && prev.id === r.id ? { ...prev, host_id: r.host_id ?? prev.host_id, game_state: r.game_state } : prev)
            return
          }
          // 👑 só atualiza o dono quando o aviso REALMENTE traz o dono. O aviso do
          // banco pode chegar picado (a linha da sala passa de 200 KB com o baralho
          // e o elenco dentro), e `{ ...prev, host_id: undefined }` APAGAVA o dono
          // da cópia local — daí em diante toda comparação com `host_id` responde
          // "não é o dono". Guardar custa nada e fecha a porta.
          // ⭐ e o vice da liga, quando o aviso traz a coluna (aviso picado não apaga nada)
          // 09/11: nada mudou → devolve o MESMO objeto (não redesenha nem reacorda efeito nenhum)
          if (r.host_id) setRoom(prev => {
            if (!prev || prev.id !== r.id) return prev
            const vice = 'liga_vice' in r ? (r.liga_vice ?? null) : prev.liga_vice
            const dono = r.liga_dono ? r.liga_dono : prev.liga_dono
            if (prev.host_id === r.host_id && prev.liga_vice === vice && prev.liga_dono === dono) return prev
            return { ...prev, host_id: r.host_id,
              ...('liga_vice' in r ? { liga_vice: r.liga_vice ?? null } : {}), ...(r.liga_dono ? { liga_dono: r.liga_dono } : {}) }
          })
        })
      // 👑 host saiu → a sala é encerrada: banner + volta pro menu (broadcast é o
      // aviso na hora; a exclusão da sala é a rede de segurança).
      .on('postgres_changes', { event: 'DELETE', schema: 'public', table: 'game_rooms', filter: `id=eq.${room.id}` }, () => { medeRecebida('espera', room.id, 'db:sala_apagada', null); setHostLeft(true) })
      .on('broadcast', { event: 'host_left' }, () => setHostLeft(true))
      // 🏟️ 03/12 (Diego: "igual Liga Draft"): o dono começou a carreira online → todo mundo da sala vai junto NA HORA
      // (antes o convidado só descobria pela leitura do banco, e às vezes nunca — o aviso do banco não traz o game_state)
      .on('broadcast', { event: 'co2_comecou' }, ({ payload }: { payload: { sala?: string } }) => { if (payload?.sala) { setCo2Auto(false); setCo2Espera(payload.sala) } })
      // 🎨 o dono trocou o tema da sala (só o visual da espera)
      .on('broadcast', { event: 'tema' }, ({ payload }: { payload: { tema: string | null } }) => {
        const tema = payload?.tema ?? undefined
        const aplicar = () => setRoom(prev => prev?.id === room.id
          ? { ...prev, game_state: { ...(prev.game_state as GS), tema } as GS }
          : prev)
        if (temaEscudoDaSala(tema)) {
          void supabase.from('game_rooms').select('tema:game_state->>tema').eq('id', room.id).maybeSingle()
            .then(({ data, error }) => { if (!error && data?.tema === tema) aplicar() })
        } else aplicar()
      })
      // 🔁 o dono trocou o modo da liga: só os 4 campos do modo (o resto da sala não muda)
      .on('broadcast', { event: 'liga_modo' }, ({ payload }: { payload: { holandes: boolean; pregaoAberto: boolean; clubes: boolean; deckSala: string; copaMode?: string; mundoNaLiga?: boolean | null; euroNaLiga?: number | null; regionalNaLiga?: string | null; antes: string; depois: string } }) => {
        // 🏆 23/10: o aviso também traz a copa (quem está com o jogo velho manda sem ela — aí a copa fica como estava)
        const copa = payload.copaMode ? { copaMode: payload.copaMode as GS['copaMode'], mundoNaLiga: payload.mundoNaLiga ?? undefined, euroNaLiga: payload.euroNaLiga ?? undefined, regionalNaLiga: payload.regionalNaLiga ?? undefined } : {}
        setRoom(prev => prev && prev.id === room.id ? { ...prev, game_state: { ...(prev.game_state as GS), holandes: payload.holandes, pregaoAberto: payload.pregaoAberto, clubes: payload.clubes, deckSala: payload.deckSala as GS['deckSala'], ...copa } as GS } : prev)
        setModoAviso(`${payload.antes}|${payload.depois}`)
      })
      .on('broadcast', { event: 'chat' }, ({ payload }: { payload: LobbyMsg }) => addLobbyChat(payload, false))
      .on('broadcast', { event: 'emote' }, ({ payload }: { payload: LobbyMsg }) => addLobbyChat(payload, false))
      .on('broadcast', { event: 'float' }, ({ payload }: { payload: LobbyFloat }) => addLobbyFloat(payload))
      // 📞 buzina: toca o meme pra sala toda (um por vez; regra no playSfx)
      .on('broadcast', { event: 'sfx' }, ({ payload }: { payload: { name: string; key?: string } }) => playSfx(payload?.name ?? 'Alguém', payload?.key ?? 'ligar'))
      // 🐊 alguém soltou o mascote: entra na lista de emotes e o bicho atravessa a tela
      .on('broadcast', { event: 'masc' }, ({ payload }: { payload: EmoteEvent }) => { if (payload?.kind?.startsWith('masc:')) addEmote(payload) })
      .subscribe()
    lobbyChanRef.current = ch
    return () => { ch.unsubscribe(); lobbyChanRef.current = null }
  }, [room?.id]) // eslint-disable-line react-hooks/exhaustive-deps

  // rola pro fim quando chega mensagem nova (com a gaveta aberta)
  useEffect(() => {
    if (!(ownerAccount && !nbaSala) && lobbyChatOpen && lobbyListRef.current) lobbyListRef.current.scrollTop = lobbyListRef.current.scrollHeight
  }, [lobbyChat, lobbyChatOpen, ownerAccount, nbaSala])

  // 💾 salva o histórico do chat da sala NESTE aparelho (sobrevive a recarregar)
  useEffect(() => {
    if (!room || lobbyChat.length === 0) return // não sobrescreve o salvo com o vazio inicial
    try { localStorage.setItem(`esc-lobbychat-${room.id}`, JSON.stringify(lobbyChat.slice(-60))) } catch { /* ignora */ }
  }, [lobbyChat, room])

  // 👑 ENTRADA DE GALA (28/09): dono de batismo que CHEGA na sala de espera ganha
  // holofote, telão e mascote na tela de todo mundo (só futebol, só sala de espera).
  // 📧 E É PELA CONTA (e-mail do batismo), NUNCA PELO NOME DO TIME (Diego, 28/09). O servidor
  // (`esc_mimos_sala`) diz o mimo de cada assento; aqui vira conta → clube de batismo.
  const galaOn = phase === 'waiting' && getSport() !== 'basquete' && !!room?.id
  const assentosGala = players.map(p => `${p.player_index}:${p.user_id}`).join('|')
  const [galaDaConta, setGalaDaConta] = useState<{ chave: string; mapa: Map<string, string> } | null>(null)
  useEffect(() => {
    if (!galaOn || !room?.id || !players.length) return
    let vivo = true
    const chave = `${room.id}|${assentosGala}`
    const contaDoAssento = new Map(players.map(p => [p.player_index, p.user_id]))
    supabase.rpc('esc_mimos_sala', { p_room: room.id }).then(({ data }) => {
      if (!vivo) return
      const mapa = new Map<string, string>()
      for (const r of (Array.isArray(data) ? data : []) as { player_index: number; mascote_key: string | null; escudo_time: string | null }[]) {
        const uid = contaDoAssento.get(r.player_index)
        const clube = uid ? clubeDaConta({ mascote: r.mascote_key, escudo: r.escudo_time }) : null
        if (uid && clube) mapa.set(uid, clube)
      }
      setGalaDaConta({ chave, mapa })
    }, () => { if (vivo) setGalaDaConta({ chave, mapa: new Map() }) }) // sem rede: ninguém ganha gala, nada quebra
    return () => { vivo = false }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [galaOn, room?.id, assentosGala])
  const galaPronta = galaDaConta && room?.id && galaDaConta.chave === `${room.id}|${assentosGala}` ? galaDaConta.mapa : null
  const galaAgora = useEntradaGala(galaOn ? room?.id : null, players, user?.id, galaPronta)

  async function fetchPlayers(roomId: string) {
    const { data } = await supabase.from('room_players').select('*').eq('room_id', roomId).order('player_index')
    if (data) setPlayers(data as RoomPlayer[])
  }

  // fui removido pelo host na sala de espera? sumi da lista (mas não sou o host
  // e a lista já carregou) → volto sozinho pro menu com um aviso.
  useEffect(() => {
    if (phase !== 'waiting' || !room || !user || isHost) return
    if (players.length === 0) return // lista ainda não carregou
    if (players.some(p => p.user_id === user.id)) return
    clearSavedRoom()
    setRoom(null); setPlayers([]); setPhase('menu')
    setTimeout(() => { try { alert(tr('O host removeu você da sala.', 'The host removed you from the room.')) } catch { /* ignora */ } }, 0)
  }, [players, phase, room, user, isHost])

  // 🌍 A COPA ABRE SOZINHA NA TELA DE TODO MUNDO (31/08). O gatilho é a SEMENTE
  // da ficha: quando o dono publica uma Copa nova, a semente muda e a tela abre
  // pra sala inteira. Quem fecha pra dar uma olhada na sala não é reaberto à
  // força — só uma Copa NOVA abre de novo (e o botão "🌍 voltar pra Copa" fica
  // ali do lado pra voltar quando quiser).
  const copaSeedAtual = (room?.game_state as GS)?.copaMundo?.seed
  useEffect(() => { if (copaSeedAtual != null) setCopaAberta(true) }, [copaSeedAtual])

  // 🛟 REDE DE SEGURANÇA CONTRA TELA PRETA: se a fase for "waiting" mas a sala
  // sumiu (host encerrou, sala apagada, restauração falhou), o app renderizava
  // NULL — só o rodapé num fundo escuro, travado (o bug relatado). Agora volta
  // sozinho pro menu depois de alguns segundos.
  useEffect(() => {
    if (phase !== 'waiting' || room) return
    const t = setTimeout(() => { clearSavedRoom(); setPhase('menu') }, 3500)
    return () => clearTimeout(t)
  }, [phase, room])

  // 👑 BATIMENTO DO HOST NA SALA DE ESPERA: enquanto o host está no lobby, grava
  // updated_at a cada 30s. É o sinal de "host vivo" — sem ele, um host que CAI
  // (fechou o app / perdeu sinal, sem apertar "sair") deixaria a sala presa pra
  // sempre. Os convidados vigiam esse batimento (efeito abaixo) e a lista de
  // Salas Abertas também usa ele pra sumir com sala sem dono.
  useEffect(() => {
    if (phase !== 'waiting' || !room || !isHost) return
    const beat = () => supabase.from('game_rooms').update({ updated_at: new Date().toISOString() }).eq('id', room.id).then(() => {}, () => {})
    beat()
    const iv = setInterval(beat, 30_000)
    return () => clearInterval(iv)
    // ⚠️ 09/11: depende do ID da sala, nunca do objeto `room` — o próprio batimento volta pelo canal, o ouvinte
    // recria o `room`, e com `room` aqui o efeito rodava de novo e batia NA HORA: laço infinito (até 13 gravações/s).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, room?.id, isHost])

  // 🛟 HOST CAIU SEM AVISAR: o convidado vigia o batimento do host na sala de
  // espera. Se a sala sumiu (host apertou "sair" e apagou) → banner na hora. Se o
  // batimento parou há mais de 3 min (host travou/caiu) → encerra a sala e mostra
  // o banner. 3 min de folga pra NUNCA fechar por uma piscada de conexão. A saída
  // LIMPA do host já dispara host_left instantâneo; isto é a rede pro acidente.
  useEffect(() => {
    if (phase !== 'waiting' || !room || isHost) return
    const check = async () => {
      const { data } = await supabase.from('game_rooms').select('updated_at, co2:game_state->co2Iniciada, co2Sala:game_state->>co2Sala').eq('id', room.id).maybeSingle()
      if (!data) { setHostLeft(true); return } // sala já foi encerrada pelo host
      // 🏟️ 03/12 (convidado "Gol do bh7"): o dono COMEÇOU a carreira online e foi pra ela — o batimento desta sala de espera
      // para de propósito. Antes isso virava "o host saiu" (e ainda apagava a sala); agora o convidado vai junto pra carreira.
      const dc = data as { co2?: unknown; co2Sala?: string | null }
      if ((room.game_state?.mode as string | undefined) === 'carreira2') {
        if (dc.co2 === true && dc.co2Sala) { setCo2Auto(false); setCo2Espera(dc.co2Sala) }
        return // sala de espera da carreira online nunca é apagada nem encerrada por esta vigia
      }
      const beat = data.updated_at ? new Date(data.updated_at).getTime() : 0
      if (beat && Date.now() - beat > 180_000) {
        // 🏆 LIGA NUNCA É APAGADA POR ESTA VIGIA (bug achado em 29/08, na pergunta
        // do Diego sobre agendar e fechar a aba). Esta rotina roda no aparelho dos
        // CONVIDADOS e apagava a sala inteira quando o dono passava 3 min sem dar
        // sinal. Numa sala rápida isso é certo — sala sem dono é lixo. Numa LIGA é
        // catástrofe: o dono agenda pra amanhã, fecha a aba, um amigo fica esperando
        // dentro, e o aparelho DESSE AMIGO apaga a liga com estante, ranking e todas
        // as temporadas. Sem volta, e sem ninguém ter apertado nada.
        // A saída manual do dono já era protegida desde 20/08 (`leaveRoom`); faltava
        // esta, que é pior justamente por ser automática. Liga só some quando o DONO
        // aperta 🗑️ Excluir a liga. Aqui o convidado só mostra o aviso e vai embora.
        const ehLiga = room.game_state?.mode === 'liga'
        if (!ehLiga) {
          await supabase.from('room_players').delete().eq('room_id', room.id).then(() => {}, () => {})
          await supabase.from('game_rooms').delete().eq('id', room.id).then(() => {}, () => {})
        }
        setHostLeft(true)
      }
    }
    // 🏟️ 03/12: na sala de espera da carreira online confere já e a cada 10 s (o convidado acompanha o dono que começou)
    const co2Aqui = (room.game_state?.mode as string | undefined) === 'carreira2'
    if (co2Aqui) void check()
    const iv = setInterval(check, co2Aqui ? 10_000 : 30_000)
    return () => clearInterval(iv)
    // ⚠️ 09/11: pelo ID — com o objeto `room` o relógio recomeçava a cada aviso e a vigia nunca disparava
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, room?.id, isHost])

  // Busca a lista de jogadores DIRETO do banco (não confia em estado local
  // que pode estar vazio/desatualizado, ex.: logo após reconectar) — usar
  // uma lista errada aqui faz o jogo montar o time errado como "você".
  // allowFresh=false (reconexão por recarregar a página): SÓ restaura; nunca
  // recomeça do zero. Recomeçar como host reconstrói o leilão e, por ser
  // autoritativo, arrasta todo mundo pro início — o bug relatado. O início de
  // verdade (waiting→started) vem do evento realtime, com allowFresh=true.
  // Devolve true se conseguiu entrar (restaurou ou começou).
  // 🧯 já montei o jogo desta sala? (guarda contra montar DUAS vezes quando o
  // início direto do host e o eco do banco chegam juntos)
  const jaIniciouRef = useRef<string | null>(null)
  // 🔒 UMA LARGADA POR VEZ (18/09). Na largada o `triggerStart` roda DUAS vezes no
  // aparelho do DONO: uma pelo botão (`startGame` → marca 'started' → relê → chama)
  // e outra pelo ECO do banco (`postgres_changes` → status 'started' → chama). As
  // duas ficam penduradas em `await` de rede, e o `jaIniciouRef` só é marcado no
  // FIM — então as duas passam por ele e as duas montam o jogo. A última a chegar
  // manda, e é a do eco (que trabalha com a cópia do evento, a que "chega picada").
  // Este cadeado serializa: enquanto uma largada desta sala está em voo, a outra
  // devolve na hora. Solta no `finally`, então nunca tranca pra sempre.
  const largadaEmVooRef = useRef<string | null>(null)
  async function triggerStart(roomData: RoomInfo, allowFresh = true): Promise<boolean> {
    if (largadaEmVooRef.current === roomData.id) return true
    largadaEmVooRef.current = roomData.id
    try { return await triggerStartRaw(roomData, allowFresh) }
    finally { largadaEmVooRef.current = null }
  }
  async function triggerStartRaw(roomData: RoomInfo, allowFresh = true): Promise<boolean> {
    if (!user) return false
    // pega o estado salvo MAIS recente (não confia no payload do evento, que
    // pode vir defasado) — é o que permite retomar a partida na reconexão.
    // 👑 lê o DONO junto com o estado: quem manda na sala é a linha do banco, NUNCA
    // a cópia que veio no evento (ver o `amHost` lá embaixo — foi o buraco do
    // "sumiu o COMEÇAR O LEILÃO" na live do marcelow, 05/09).
    // 👑 O DONO NÃO RESTAURA POR CIMA DE SI MESMO (14/09, sala relatada "Meia na
    // Canela", 14 pessoas, modo stream). O que aconteceu, pela caixa-preta: o dono
    // apertou COMEÇAR (montou o jogo aqui, como host), e ~5 s depois chegou o ECO
    // do banco (`game_rooms` → 'started', o `.on('postgres_changes')` lá em cima),
    // que chama esta mesma função. Ela releu a sala, caiu no ramo "partida em
    // andamento" e mandou um RESTORE_ONLINE por cima do host vivo — e quando essa
    // leitura vem sem o dono (o aviso do banco "chega picado" numa linha de 200 KB,
    // e a releitura pode falhar no mesmo piscar de rede), `undefined === user.id`
    // dá FALSE e o dono REBAIXA A SI MESMO pra convidado, sem erro e sem registro.
    // Foi isso que a caixa-preta gravou às 15:43:58: o dono preso no "ENVIANDO…"
    // se achando convidado, "0 lacrados", e a sala inteira "pensando" — porque
    // ninguém era host. Só o F5 dele devolveu a coroa (15:44:30).
    // Regra: se ESTE aparelho já está online NESTA sala como dono, um eco da
    // largada não tem nada a restaurar — o jogo vivo está aqui. Passagem de
    // coroa de verdade (outro dono no banco) continua sendo tratada pelo vigia da
    // coroa no provider, que exige prova e registra o motivo.
    const jogo = escRef.current
    // ⚠️ …MAS SÓ QUANDO EXISTE JOGO VIVO PRA PROTEGER (15/09 — relato do Bruno que
    // chegou pro Diego: *"fica dando um erro quando tu volta pra sala de esperar,
    // aí tu abre um pregão com mais pessoas que antes e ele não contabiliza os
    // novos jogadores"*; e ele confirmou que ANTES não dava — a guarda é de ontem).
    // Depois do 📣 CHAMAR MAIS GENTE o dono CONTINUA `onlineMode: 'online'`, com o
    // mesmo `roomId` e `isHost` — só que na SALA DE ESPERA (`VOLTA_ESPERA` só troca
    // `screen` pra 'lobby'), sem partida nenhuma. A guarda então engolia a largada
    // NOVA do próprio dono: ele apertava "Abrir o Pregão", isto devolvia `true` sem
    // montar nada, e o aparelho dele seguia com a lista ANTIGA de técnicos — enquanto
    // o amigo que acabou de entrar montava a lista NOVA no aparelho dele. Com o jogo
    // host-autoritativo e as duas listas diferentes, o novato não conseguia jogar.
    // (O F5 resolvia porque zerava o estado vivo — foi o que a turma acabou fazendo.)
    // Na sala de espera não há jogo vivo, então não há nada que um eco possa atropelar;
    // o caso que a guarda protege (sala relatada, dono se rebaixando no eco da largada)
    // acontece com o dono DENTRO do pregão, e esse segue coberto.
    const emJogoVivo = jogo.screen !== 'lobby' && jogo.screen !== 'intro'
    const jaTocoAquiComoDono = emJogoVivo && jogo.onlineMode === 'online' && jogo.roomId === roomData.id && !!jogo.isHost
    if (jaTocoAquiComoDono) { saveRoom(roomData.id); return true }
    let { data: freshRoom } = await supabase.from('game_rooms').select('game_state, host_id').eq('id', roomData.id).maybeSingle()
    // 🔁 releitura SEM DONO = leitura que falhou (a linha da sala SEMPRE tem host_id).
    // Uma tentativa a mais antes de qualquer decisão — decidir "não sou o dono" com
    // base numa leitura que não veio é exatamente o que rebaixa o dono legítimo.
    if (!freshRoom?.host_id) {
      await new Promise(r => setTimeout(r, 800))
      const again = await supabase.from('game_rooms').select('game_state, host_id').eq('id', roomData.id).maybeSingle()
      if (again.data?.host_id) freshRoom = again.data
    }
    const gs = (freshRoom?.game_state ?? roomData.game_state) as GS | undefined
    // 🔒 TRAVA (listas magras): se o fetch do estado FRESCO falhou e a linha só tem
    // o mini-estado da lista (sem managers), NÃO segue — seguir cairia no "começa
    // do zero" e resetaria a partida de todo mundo. Melhor falhar e tentar de novo.
    if (!freshRoom?.game_state && !(gs && Array.isArray((gs as GS).managers))) return false
    const { data: allPlayers } = await supabase.from('room_players').select('*').eq('room_id', roomData.id).order('player_index')
    const sorted = desfazParCruzado((allPlayers ?? []) as RoomPlayer[]) // 🤝 19/10: par cruzado vira UMA dupla (types.ts)
    const myPl = sorted.find(p => p.user_id === user.id)
    if (!myPl) return false
    // NÃO limpa a sala salva aqui: ela precisa sobreviver ao jogo inteiro pra
    // que atualizar a página (ou o app descartar a aba) reconecte o técnico —
    // inclusive o host. Só limpamos quando alguém sai de propósito (leaveRoom,
    // "Menu inicial", "Sair da conta"). Antes, limpar aqui fazia o host que
    // recarregava cair na lista de salas e abandonar a partida.
    saveRoom(roomData.id)
    // 👑 QUEM É O DONO SAI DO BANCO, não do evento (bug da live do marcelow,
    // 05/09: o streamer entrou na PRÓPRIA sala como convidado — o botão "COMEÇAR
    // O LEILÃO" não apareceu, e voltou sozinho quando ele atualizou a página).
    // `roomData` chega de vários lugares: a lista magra de salas, o payload do
    // realtime, o `room` guardado na tela. Basta um deles vir sem `host_id`
    // (ou com ele desatualizado) pra `undefined === user.id` dar FALSE e o dono
    // virar convidado na própria sala — sem erro nenhum na tela, só o botão
    // sumindo. A linha fresca é a única verdade; a cópia velha só entra se a
    // leitura falhar.
    const donoDaSala = (freshRoom as { host_id?: string } | null)?.host_id ?? roomData.host_id
    // 👑 REBAIXAR SÓ COM PROVA (Diego 18/09: *"o host que cria a sala nunca pode
    // mudar"* — e a regra permanente do CLAUDE.md: leitura que falhou, veio picada
    // ou sem o dono NUNCA rebaixa ninguém).
    // ⚠️ O QUE ESTAVA ERRADO: `donoDaSala === user.id` trata "não sei quem é o dono"
    // e "o dono é outro" como a MESMA coisa. Se as DUAS leituras falham (a fresca e
    // a cópia velha), `undefined === user.id` dá FALSE — e o dono se rebaixa sozinho
    // sem ninguém ter tomado nada dele. Medido no banco em 18/09: 51 casos no dia,
    // 29 pessoas, ~18% de todas as travas eram o DONO se achando convidado (e com
    // `momento='envelope'`, ou seja, já dentro do pregão, com a sala sem host nenhum).
    // Agora: sem dono na leitura, quem já é dono DESTA sala continua dono.
    // Handoff de verdade (o banco aponta OUTRO uid) continua valendo igual.
    const souDonoDestaSala = jogo.onlineMode === 'online' && jogo.roomId === roomData.id && !!jogo.isHost
    const amHost = donoDaSala ? donoDaSala === user.id : souDonoDestaSala
    // 🧾 deixa registro quando a leitura falhou E a coroa foi PRESERVADA — é o que
    // vai provar (ou desmentir) que este era o buraco, sem depender de relato.
    if (!donoDaSala && souDonoDestaSala) {
      anotaTrava({ room_id: roomData.id, sala: roomData.code ?? null, papel: 'host', momento: 'envelope',
        segundos: 0, reenvios: 0, extra: { quando: 'coroa_preservada', tela: jogo.screen, motivo: 'leitura sem host_id' } }, true)
    }
    // partida já em andamento salva no banco → RESTAURA (evita resetar tudo
    // quando alguém reconecta ou o host recarrega/cai). Caso contrário, é o
    // início de verdade: monta o jogo do zero (determinístico pelo código).
    const inProgress = !!gs && Array.isArray(gs.managers) && gs.managers.length > 0
      && !!gs.screen && gs.screen !== 'intro' && gs.screen !== 'lobby'
    if (inProgress) {
      // TRAVA anti-"vestir bot": só assume a partida se ela tem um técnico
      // HUMANO com o SEU número. Sem isso, quem entrava na sala no exato
      // segundo do início ganhava um índice que não existia no jogo e virava
      // um bot de preenchimento (time completo, 💰 0) — bug do Red Bull Diet.
      // 🪑 crachá antes do assento do banco (12/09): se o estado tem `seatUids`, o meu
      // técnico é o do assento onde está o MEU uid (o player_index pode ter ficado pra
      // trás num "novo leilão" antigo — era o que mandava o Cajuri pra rua como "bot").
      // 🤝 PARCEIRO DE DUPLA (21/10, sala do Futpoint): o `seatUids` só tem os DONOS das duplas. Sem olhar o mapa das duplas, o
      // parceiro que recarregava caía no próprio player_index cru (um bot) e era TIRADO da sala com "a partida começou sem você".
      // Agora o assento dele é o do dono da dupla — o mesmo que o SYNC_STATE já usava durante a partida.
      const seatMeu = assentoDoCracha(gs as EscState, user.id)
      // 🪑 06/11 (Diego: "o Judas acabou entrando na vaga do Príncipe"): com o mapa de crachás (`seatUids`), quem NÃO está nele não
      // tem time nesta partida — o player_index cru do banco apontava pro assento de OUTRA pessoa. Só sem o mapa (sala antiga)
      // ainda vale o número do banco.
      const temMapa = Array.isArray((gs as EscState).seatUids) && ((gs as EscState).seatUids?.length ?? 0) > 0
      const mineMgr = (gs as EscState).managers.find(m => m.id === (seatMeu >= 0 ? seatMeu : temMapa ? -999 : myPl.player_index))
      if (!amHost && temMapa && seatMeu < 0 && gs?.mode === 'liga') {
        // liga rodando e eu não sou dela (ainda): não visto time de ninguém e NÃO saio da fila — entro na próxima virada
        clearSavedRoom()
        setRoom(null); setPlayers([]); setPhase('menu')
        // 🚫 06/11 (Diego): quem o dono TROCOU por outra pessoa vê que foi removido (e sai da lista da liga)
        const { data: removido } = await supabase.rpc('esc_liga_fui_removido', { p_room: roomData.id })
        if (removido === true) {
          await supabase.from('room_players').delete().eq('room_id', roomData.id).eq('user_id', user.id).then(() => {}, () => {})
          anotaQueda(roomData.id, roomData.code, 'volta_removido_pelo_dono')
          setRoomError(tr('🚫 Você foi removido desta liga pelo dono.', '🚫 You were removed from this league by the owner.'))
          return true
        }
        anotaQueda(roomData.id, roomData.code, 'volta_liga_sem_cracha', { assentoBanco: myPl.player_index, tela: (gs as EscState).screen, temporada: (gs as EscState).seasonNo })
        setRoomError(tr('⏳ Essa liga está no meio da temporada. Você entra na próxima virada, no time que o dono escolher (no lugar de um bot).', '⏳ This league is mid-season. You join at the next season change, on the team the owner picks (in place of a bot).'))
        return true
      }
      // 🚨 O DONO NUNCA É EXPULSO DA PRÓPRIA SALA (achado 05/09 no banco: a sala
      // H29VAB ficou PARADA na tela de abertura do stream e a vaga do próprio
      // dono tinha sumido do room_players — sala sem dono não anda, e é o que o
      // Diego decidiu que deve ESPERAR o dono, não embolar). Esta trava existe
      // pra quem entrou no segundo exato do início não "vestir um bot"; o dono
      // não é esse caso — ele é quem toca a sala.
      if (amHost && (!mineMgr || !mineMgr.isHuman)) {
        // deixa passar: ele restaura como dono e continua tocando a partida
      } else if (mineMgr && !mineMgr.isHuman && gs?.mode === 'liga' && seatMeu >= 0 && (gs as EscState).seatUids?.indexOf(user.id) === seatMeu) {
        // 🪑 10/11: liga — o crachá ainda é meu (o dono não me removeu), só que o time ficou com a máquina quando saí/caí.
        // Volto pra partida e o jogo pede pro dono devolver o time (RETOMA_TIME, no store).
      } else if (!mineMgr || !mineMgr.isHuman) {
        await supabase.from('room_players').delete().eq('room_id', roomData.id).eq('user_id', user.id).then(() => {}, () => {})
        clearSavedRoom()
        setRoom(null); setPlayers([]); setPhase('menu')
        anotaQueda(roomData.id, roomData.code, 'volta_time_nao_e_meu', { assentoBanco: myPl.player_index, assentoCracha: seatMeu, temMapa, temTime: !!mineMgr, humano: mineMgr?.isHuman ?? null, modo: gs?.mode ?? null, tela: (gs as EscState).screen })
        setRoomError(tr('⏱️ Essa partida começou sem você (entrou bem na hora do início). Espera o host chamar no "Jogar de novo" ou entra em outra sala.', '⏱️ That match started without you (you joined right at kick-off). Wait for the host to call "Play again" or join another room.'))
        return true // já navegou (pro menu, com aviso) — não fica re-tentando
      }
      dispatch({
        type: 'RESTORE_ONLINE',
        state: gs as EscState,
        roomId: roomData.id, roomCode: roomData.code,
        isHost: amHost, playerIndex: myPl.player_index,
        youUid: user.id, // 🤝 crachá da dupla (local a este aparelho)
      })
      return true
    }
    if (!allowFresh) return false // reconexão sem estado salvo ainda: não recomeça
    if (jaIniciouRef.current === roomData.id) return true // já montei esta sala agora há pouco
    // SEGURANÇA (mesmo se uma vaga duplicada escapou): um assento por usuário.
    // Deduplica de forma DETERMINÍSTICA (mesma ordem em todo cliente) e usa a
    // POSIÇÃO na lista como número do técnico — o time é montado pela posição, não
    // pelo índice cru do banco. Assim ninguém vira dois times nem "veste" o assento
    // errado. No caso normal (host já limpou) isto não muda nada.
    // 🙋 06/11: quem o dono ACEITOU entra no time que ele escolheu (bot, ou no lugar de alguém). Só o dono lê os pedidos; o
    // convidado copia a largada do dono (SYNC_STATE), então não precisa da lista. Falhou a leitura: quem chegou pega o pior bot.
    // "No lugar de alguém": se quem foi aceito está na sala, a pessoa escolhida SAI da liga agora, na virada (nunca no meio).
    let entradas: Record<string, EntradaLiga> = {}
    const ehLigaSala = gs?.mode === 'liga'
    let saem = new Set<string>()
    if (amHost && ehLigaSala) {
      try {
        const { data: peds } = await supabase.rpc('esc_liga_pedidos_dono2', { p_room: roomData.id })
        for (const p of (peds ?? []) as { user_id: string; status: string; alvo_bot: number | null; alvo_uid: string | null }[])
          if (p.status === 'aceito') entradas[p.user_id] = { ...(p.alvo_bot != null ? { bot: p.alvo_bot } : {}), ...(p.alvo_uid ? { uid: p.alvo_uid } : {}) }
      } catch { entradas = {} }
      const presentes = new Set(sorted.map(p => p.user_id))
      const donoLiga = roomData.liga_dono ?? roomData.host_id
      saem = new Set(Object.entries(entradas).filter(([novo, e]) => presentes.has(novo) && e.uid && e.uid !== donoLiga && e.uid !== user.id).map(([, e]) => e.uid!))
      if (saem.size) {
        for (const uid of saem) await supabase.from('room_players').delete().eq('room_id', roomData.id).eq('user_id', uid).then(() => {}, () => {})
        for (let i = sorted.length - 1; i >= 0; i--) if (saem.has(sorted[i].user_id)) sorted.splice(i, 1)
      }
    }
    const seenU = new Set<string>()
    // 🤝 DUPLA: só quem é DONO de assento vira time. A linha do parceiro é carona
    // (ela tem dupla_partner_of) e não pode entrar na contagem de técnicos, senão
    // a lista de nomes desalinha e todo mundo pega o time do vizinho.
    // 🛟 parceiro ÓRFÃO (o dono saiu/foi removido no último segundo) conta como
    // DONO do próprio time — senão ele entraria na partida sem time nenhum.
    const temDono = (uid?: string | null) => !!uid && sorted.some(d => d.user_id === uid && !d.dupla_partner_of)
    const donos = sorted.filter(p => !temDono(p.dupla_partner_of))
    const uniq = donos.filter(p => (seenU.has(p.user_id) ? false : (seenU.add(p.user_id), true)))
    // se EU sou o parceiro, meu assento é o do meu dono (o time é o mesmo).
    // 🛟 rede de segurança: se o meu dono não está mais na sala (saiu/foi
    // removido bem na hora), eu NÃO fico sem time — viro time próprio.
    const meuDonoUid = temDono(myPl.dupla_partner_of) ? myPl.dupla_partner_of! : user.id
    const myPos = uniq.findIndex(p => p.user_id === meuDonoUid)
    // monta o mapa das duplas na chave que o jogo usa: a POSIÇÃO na lista, que é
    // exatamente o id do técnico humano montado pelo motor.
    const duplasMode = !!(gs as GS & { duplasMode?: boolean })?.duplasMode
    const duplas: Record<number, DuplaSeat> = {}
    if (duplasMode) {
      uniq.forEach((dono, i) => {
        const par = sorted.find(p => p.dupla_partner_of === dono.user_id && p.user_id !== dono.user_id)
        duplas[i] = {
          ownerUid: dono.user_id, ownerName: dono.manager_name,
          ...(par ? { partnerUid: par.user_id, partnerName: par.manager_name } : {}),
          ...(dono.dupla_categories ? { cats: dono.dupla_categories as DuplaSeat['cats'] } : {}),
        }
      })
    }
    jaIniciouRef.current = roomData.id
    if (amHost && ehLigaSala) void supabase.rpc('esc_liga_marca_entrou', { p_room: roomData.id, p_uids: uniq.map(p => p.user_id) }).then(() => {}, () => {}) // ✅ pedido aceito → "entrou"
    playLargada() // 🚀🔊 21/11: a largada toca pra sala toda (cada aparelho passa por aqui ao começar)
    dispatch({
      type: 'START_ONLINE',
      regional: (gs as { regionalNaLiga?: string } | undefined)?.regionalNaLiga, // 🏟️ copa regional: o leilão ganha as cartas regionais
      roomId: roomData.id, roomCode: roomData.code,
      roomName: gs?.roomName,
      isHost: amHost,
      playerIndex: myPos >= 0 ? myPos : myPl.player_index,
      // 🏷️ time de dupla entra com o nome dos DOIS (escolhido ou automático);
      //    time de uma pessoa só continua com o nome dela, como sempre.
      playerNames: uniq.map(p => {
        if (!duplasMode) return p.manager_name
        const par = sorted.find(x => x.dupla_partner_of === p.user_id && x.user_id !== p.user_id)
        if (!par) return p.manager_name
        const corta = (n: string) => { const c = n.replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{2B00}-\u{2BFF}]/gu, '').trim(); return c.length > 11 ? c.slice(0, 11).trim() : c }
        return (p.dupla_name || `${corta(p.manager_name)}|${corta(par.manager_name)}`)
      }),
      duplasMode, duplas: duplasMode ? duplas : undefined, youUid: user.id,
      seatUids: uniq.map(p => p.user_id), // 🪑 quem senta em cada assento (mesma lista dos playerNames)
      formation: gs?.formation ?? '4-3-3',
      kingsBaralho: !!(gs as { kingsBaralho?: boolean } | undefined)?.kingsBaralho, // 👑 11/11: sala da Kings com os jogadores dela
      stream: !!gs?.stream,
      manual: !!gs?.manual, // 🎮 sala manual: host controla o ritmo (botão manual/auto no jogo)
      chatOff: !!gs?.chatOff, // 💬 chat ligado/desligado (escolha do host na criação)
      auctionSecs: gs?.auctionSecs, // ⏱️ tempo do leilão (undefined=45s · N=N seg · 0=host avança)
      // 🌎 O BARALHO DA SALA VEM DO `deckSala` (18/09 — bug do Bruno: *"colocou baralho
      // mundo, porém quando jogou de novo apareceu baralho do Brasil… depois de um tempo
      // na sala começa a aparecer só jogador brasileiro"*).
      // A CAUSA: a sala guardava a escolha em `game_state.deck` — e `deck` é TAMBÉM o
      // nome do baralho de CARTAS no estado do jogo (`Record<Sector, Card[]>`). No
      // primeiro save do host (3 s depois de abrir o pregão) as cartas gravavam por cima
      // da escolha, e daí em diante `gs.deck` era um objeto. Como não é 'todos' nem 'eu',
      // caía no padrão: Brasil. Não dava pra só "proteger" o `deck`, porque quem
      // reconecta PRECISA das cartas nesse campo — então a escolha mudou de nome.
      // `deckSala` está na lista protegida do save (ver `salaFixaRef` no store.tsx), e o
      // `deck` velho só entra se ainda for TEXTO (sala criada antes deste conserto).
      deck: (typeof gs?.deckSala === 'string' ? gs.deckSala : typeof gs?.deck === 'string' ? gs.deck : 'br') as GS['deck'],
      varzea: !!gs?.varzea, // 🥅 rápido + BR, categoria "Sem craques" (só bom jogador + foi profissional)
      // 🔻 PREGÃO HOLANDÊS: a escolha é do HOST e vem gravada na sala, igual ao
      // baralho e ao esporte — quem entra depois joga o mesmo pregão, não o que
      // o aparelho dele preferia. Sala antiga não tem o campo → leilão cego.
      holandes: !!gs?.holandes,
      pregaoAberto: !!gs?.pregaoAberto, // 🔨 pregão aberto (17/10): escolha do dono gravada na sala
      paUmaCarta: !!gs?.pregaoAberto && !!(gs as GS & { paUma?: boolean })?.paUma, // 🃏 26/11: uma carta na mesa mesmo em sala grande
      vice: !!gs?.pregaoAberto && !!(gs as GS & { vice?: boolean })?.vice, // 🌴 Vice City (19/11): pregão aberto com cartas de golpe
      viceCartas: (gs as GS & { viceCartas?: number })?.viceCartas, // 🃏 19/11: 3 · 4 · 5 cartas de golpe
      envUnico: !!(gs as GS & { envUnico?: boolean })?.envUnico, // ⚡ envelope único (28/10)
      clubes: !!gs?.clubes, // 🧱 leilão de clubes: escolha do host, gravada na sala
      selecao: !!gs?.clubes && !!(gs as GS & { pacSelecao?: boolean })?.pacSelecao, // 🏳️ 31/10
      decada: !!gs?.clubes && !!(gs as GS & { pacDecada?: boolean })?.pacDecada, // 📅 31/10
      conquistas: !!gs?.clubes && !!(gs as GS & { pacConquistas?: boolean })?.pacConquistas, // 🏅 25/11
      career: gs?.mode === 'carreira',
      // 🏀 o ESPORTE da sala (14/09). Vem gravado no game_state de quem criou — é a
      // sala que manda, não o aparelho de quem entra. Sala de futebol não tem o
      // campo e cai no `undefined` = futebol, como sempre.
      sport: gs?.sport,
      // 🃏 BAFO: os times que cada técnico trouxe da carreira dele. A chave é a
      // POSIÇÃO na lista (uniq), que é exatamente o id do manager humano lá dentro
      // — a mesma amarração que as duplas usam. Errar isso é o bug clássico da
      // casa ("virei bot", "dei lance por outro"), então vai pelo índice da MESMA
      // lista que monta os playerNames, nunca por player_index do banco.
      bafo: gs?.mode === 'elenco' ? (() => {
        // 🃏 21/11: os 22 que o DONO fechou na convocação (gravados na sala, `bafo2Squads`), pelo dono de cada assento
        const sq = (gs as GS & { bafo2Squads?: BafoSquads })?.bafo2Squads ?? {}
        const out: Record<number, WonCard[]> = {}
        uniq.forEach((p, i) => { const t = sq[p.user_id]; if (t && t.cartas.length >= 11) out[i] = t.cartas.map(c => ({ ...c, paid: 0, via: 'leilao' })) as unknown as WonCard[] })
        return out
      })() : undefined,
      bafo2: gs?.mode === 'elenco',
      bafoFormacoes: gs?.mode === 'elenco' ? (() => {
        const sq = (gs as GS & { bafo2Squads?: BafoSquads })?.bafo2Squads ?? {}
        const out: Record<number, FormationKey> = {}
        uniq.forEach((p, i) => { const t = sq[p.user_id]; if (t) out[i] = t.f })
        return out
      })() : undefined,
      // 🃏 valendo carta? Só o "não" viaja gravado — sala antiga/sem o campo é
      //    VALENDO, que é como o modo foi desenhado.
      bafoValendo: gs?.mode === 'elenco' ? !gs?.bafoSemCarta : undefined,
      rivals: gs?.rivals, // 🌐 carreira online: nº de rivais CPU no leilão (escolha do host)
      rivalTeams: gs?.rivalTeams, // 🌐 carreira online: times da Série D escolhidos como rivais
      ligaFechada: !!(gs as GS & { ligaFechada?: boolean })?.ligaFechada, // 🏆 liga só com a galera, sem bots
      locked: gs?.locked, pwHash: gs?.pwHash, // preserva a senha da sala pelo autosave
      copaMode: gs?.copaMode, // 🏆 rápido: liga só ou liga + Copa dos 8 (escolha do host na criação)
      relampagoChave: gs?.relampagoChave, // ⚡ Relâmpago: chave de 16 ou 32
      nbaTam: gs?.nbaTam, nbaFormato: gs?.nbaFormato, nbaMundo: !!gs?.nbaMundo, // 🏀 18/11 sala NBA: tamanho, formato e baralho
      // 🏆 LIGA: a contagem de temporadas CONTINUA quando a turma passa pela sala de
      // espera (13/09 — antes toda volta pela espera recomeçava em "Temporada 1", e a
      // estante já tinha 13). O game_state guarda a ÚLTIMA temporada encerrada (o
      // pregão abandonado devolve o número em VOLTA_ESPERA), então a próxima é +1.
      seasonNo: gs?.mode === 'liga'
        ? (((gs as GS & { seasonNo?: number })?.seasonNo ?? 0) + ((gs as GS & { ligaRepeteTemporada?: boolean })?.ligaRepeteTemporada ? 0 : 1)) || 1
        : undefined,
      liga: gs?.mode === 'liga', // 🏆 o estado passa a saber que é Minhas Ligas (13/09)
      // 📋 LIGA DRAFT: os elencos da partida anterior voltam (o reducer só usa se TODO MUNDO já tinha time)
      ligaDraft: !!(gs as GS & { ligaDraft?: boolean })?.ligaDraft,
      minhaLigaDraft: !!(gs as GS & { minhaLigaDraft?: boolean })?.minhaLigaDraft, // 📋🏆 Minha Liga Draft (01/11)
      draftRegras: (gs as GS & { draftRegras?: RegrasDraft })?.draftRegras, // 📜 05/11
      draftPremios: (gs as GS & { draftPremios?: number[] | null })?.draftPremios ?? undefined, // 💰 05/11
      tamanhoLiga: (gs as GS & { tamanhoLiga?: number })?.tamanhoLiga === 10 ? 10 : undefined, // 📏 20 (padrão) ou 10 times
      turnoUnico: (gs as GS & { turnoUnico?: boolean })?.turnoUnico === true, // ⚡ 06/11: 19 rodadas só ida (o reducer só aplica com a tabela de 20)
      campo2d: !!((gs as GS & { campo2d?: boolean; campo2dProximo?: boolean })?.campo2dProximo ?? (gs as GS & { campo2d?: boolean })?.campo2d), // 📺 sala 2D (escolha do dono na criação; ⚡ a troca marcada no meio da sala vale na próxima largada)
      draftCarry: (gs as GS & { ligaDraft?: boolean })?.ligaDraft ? montaCarry(gs as Parameters<typeof montaCarry>[0], uniq.map(p => p.user_id), entradas) : undefined,
    })
    return true
  }

  // "Voltar pra partida": só restaura (nunca recomeça). Tenta algumas vezes
  // caso o estado do host ainda esteja chegando ao banco.
  async function doResume() {
    if (!resumeRoom) return
    setLoading(true); setRoomError('')
    try {
      let rd = resumeRoom
      for (let i = 0; i < 5; i++) {
        if (await triggerStart(rd, false)) return // navegou pra partida — ok
        await new Promise(r => setTimeout(r, 800))
        const again = (await supabase.from('game_rooms').select('*').eq('id', rd.id).maybeSingle()).data
        if (again) rd = again as RoomInfo
      }
      setRoomError(tr('Não consegui retomar a partida agora. Tente de novo em instantes.', 'Couldn\'t resume the match right now. Try again in a moment.'))
    } catch {
      // erro de rede (backend fora): não trava o loading — libera pra poder sair
      setRoomError(tr('Servidor instável agora. Tente de novo, ou toque em "Sair da sala".', 'Server unstable right now. Try again, or tap "Leave the room".'))
    } finally {
      setLoading(false) // NUNCA deixa o loading preso (senão o botão Sair fica desabilitado)
    }
  }
  // "Sair da sala": libera a vaga e limpa — aí pode começar/entrar noutra.
  async function leaveResume() {
    // sempre libera localmente, mesmo se algo falhar — o técnico nunca fica preso.
    const gs = resumeRoom?.game_state as GS | undefined
    const isCareer = gs?.mode === 'carreira' || (gs as { careerOnline?: boolean } | undefined)?.careerOnline
    try {
      // carreira: NÃO remove a vaga (o save persiste em "Minhas carreiras"); só
      // some a faixa. Rápido libera a vaga.
      if (resumeRoom && user && !isCareer) await supabase.from('room_players').delete().eq('room_id', resumeRoom.id).eq('user_id', user.id)
    } catch { /* mesmo se o backend falhar, libera localmente */ }
    clearSavedRoom()
    setResumeRoom(null)
    setLoading(false) // destrava qualquer loading preso (ex.: um "voltar" que falhou)
  }
  // Compartilha o link de convite (?j=CODE) — abre o menu nativo do celular
  // (WhatsApp/Telegram/etc). Fallback: copia pro clipboard.
  const [shareOk, setShareOk] = useState<'link' | 'code' | null>(null)
  // 🔒 A SENHA QUE VAI DENTRO DO CONVITE — e SÓ isso (31/08). O dono escreve aqui
  // qual é a senha da liga pra ela ir junto na mensagem. **Nada é guardado**: o
  // banco continua tendo só a senha embaralhada (`pwHash`) e ninguém consegue
  // lê-la de volta, nem eu. É um campo de texto que morre quando a tela fecha.
  // Quem esqueceu qual era troca em ✏️ Editar, que já existe desde 29/08.
  const [convitePw, setConvitePw] = useState('')
  async function shareInvite(code: string, roomName?: string, liga?: { at?: string; senha?: string }) {
    const url = `${window.location.origin}${window.location.pathname}?j=${code}`
    // 🏆 O CONVITE DA LIGA PRECISA LEVAR TUDO QUE A PORTA PEDE (Diego 31/08:
    // *"um amigo criou o Minhas Ligas mas n soube aonde manda o convite"*).
    // O texto nasceu mandando só nome + código + link — e a liga EXIGE senha
    // desde 29/08. O amigo clicava, batia na porta trancada e o dono jurava ter
    // mandado o convite certo. Agora vai o dia marcado e a senha junto.
    // ⚠️ Na liga NÃO passa `url` pro share nativo: o texto já termina no link, e
    // o WhatsApp cola a url de novo no fim quando os dois vão juntos.
    const linhas: (string | null)[] = [
      tr('🏆 Te chamei pra minha liga no Leilão Legends!', '🏆 I invited you to my league on Leilão Legends!'),
      '',
      roomName ? `*${roomName}*` : null,
      liga?.at ? `📅 ${quandoLiga(liga.at).txt}` : null,
      `🔑 ${tr('Código', 'Code')}: ${code}`,
      liga?.senha?.trim() ? `🔒 ${tr('Senha', 'Password')}: ${liga.senha.trim()}` : tr('🔒 A liga tem senha — te mando ela aqui embaixo', '🔒 The league has a password — I\'ll send it below'),
      '',
      tr('Entra por aqui 👇', 'Join here 👇'),
      url,
    ]
    const text = liga
      ? linhas.filter((l): l is string => l !== null).join('\n')
      : getLang() === 'en' ? `🔨 I challenge you on Leilão Legends! Join room ${roomName ? `"${roomName}" ` : ''}(${code}):\n${url}` : `🔨 Te desafio no Leilão Legends! Entre na sala ${roomName ? `"${roomName}" ` : ''}(${code}):\n${url}`
    const nav = navigator as Navigator & { share?: (d: ShareData) => Promise<void> }
    // 🖥️ 08/11 (live do Reffatti): no PC o Chrome abre a janela de compartilhar do Windows, que não tem "copiar" —
    // o dono ficava sem o convite. Com mouse (PC) copia direto; o compartilhar nativo fica só no celular.
    const pc = typeof window.matchMedia === 'function' && window.matchMedia('(pointer: fine)').matches
    pixel('ShareRoom') // 📈 tocou em convidar (compartilhar no celular ou copiar no PC)
    if (!pc && typeof nav.share === 'function') {
      try { await nav.share(liga ? { title: 'Leilão Legends', text } : { title: 'Leilão Legends', text, url }); return } catch { /* usuário cancelou ou não suporta */ }
    }
    // sem share nativo (PC): copia. Na liga copia a MENSAGEM INTEIRA — o link
    // sozinho não abre a porta, que é o furo que estamos consertando.
    if (await copiaTexto(liga ? text : url)) { setShareOk('link'); setTimeout(() => setShareOk(null), 2500) }
  }
  // 🔓 REABRIR A LIGA PRA CHAMAR GENTE NOVA (31/08 — relato que chegou pro Diego:
  // *"começou um dia o jogo… e dps em outro dia, se quiser mandar convite pra uma
  // nova pessoa entrar, não deu certo"*).
  //
  // A CAUSA: `status` foi feito pra sala RÁPIDA, que morre quando acaba. A liga
  // vive pra sempre — mas depois da primeira partida ela fica `started` e NUNCA
  // volta pra `waiting`. Aí quem recebe o convite bate na trava do `enterRoom` e
  // lê "essa sala começou agorinha", que ainda por cima mente: começou dias atrás.
  // Conferido no banco em 31/08: a única liga em pé estava assim havia horas, na
  // tela de FIM da temporada 4.
  //
  // O caminho de volta é uma função do banco (`esc_liga_reabre`), não um update
  // daqui, por três motivos: ela confere que quem pede é o DONO (a coroa não
  // troca), ela não encosta na sala se a partida está VIVA ou no MEIO de uma
  // temporada, e ela troca só a telinha em vez de reescrever o estado inteiro.
  // A estante não corre risco: campeão e artilheiro moram em `game_champions`.
  async function reabreLiga(roomId: string): Promise<'ok' | 'rolando' | 'meio' | 'erro'> {
    try {
      const { data, error } = await supabase.rpc('esc_liga_reabre', { p_room: roomId })
      if (error) return 'erro'
      const r = String(data ?? '')
      return r === 'ok' || r === 'rolando' || r === 'meio' ? r : 'erro'
    } catch { return 'erro' }
  }
  const AVISO_REABRE: Record<'rolando' | 'meio' | 'erro', string> = {
    rolando: tr('🔴 A partida dessa liga está rolando agora. Quando a turma terminar, é só entrar — quem chega agora joga a próxima temporada.', '🔴 This league\'s match is running right now. When the crew finishes, just join — whoever arrives now plays the next season.'),
    meio: tr('⏳ Essa liga está no MEIO de uma temporada. Quem entrasse agora ficaria sem time, então só dá pra entrar quando essa temporada acabar. Fala com a turma pra terminar e volta depois.', '⏳ This league is in the MIDDLE of a season. Whoever joined now would have no team, so you can only join when this season ends. Ask the crew to finish and come back later.'),
    erro: tr('Não consegui abrir a sala agora. Tenta de novo em instantes.', 'Couldn\'t open the room right now. Try again in a moment.'),
  }
  async function copyCode(code: string) {
    pixel('ShareRoom')
    if (await copiaTexto(code)) { setShareOk('code'); setTimeout(() => setShareOk(null), 2500) }
  }

  // selo de apoio (👑/⭐/💎) entra colado no nome — aparece pra TODO MUNDO na
  // sala e dentro do jogo, porque o manager_name é o que os outros veem.
  const nameOf = () => stripEmoji(user?.user_metadata?.display_name ?? user?.email?.split('@')[0] ?? tr('Técnico', 'Manager')).trim() + apoioSelo()

  // salva o nome de técnico (display_name) — usado no chip de edição rápida
  async function saveName() {
    const nm = nomeDeTime(stripEmoji(nameDraft)) // 🔤 21/10 (Diego): 1ª letra maiúscula, resto minúscula, FC maiúsculo
    if (!nm) return
    setLoading(true); setNameErr('')
    // 🔒 nome único (tipo @ do Instagram): manter o próprio nome passa; nome de
    // outra conta ou de clube de batismo alheio, não.
    const atual = stripEmoji((user?.user_metadata?.display_name as string | undefined) ?? '').trim()
    if (nm.toLowerCase() !== atual.toLowerCase()) {
      const chk = await nomeLivre(nm)
      if (!chk.livre) { setNameErr(NOME_MSG[chk.motivo ?? 'em_uso']); setLoading(false); return }
    }
    const { data, error } = await supabase.auth.updateUser({ data: { display_name: nm } })
    if (!error && data.user) setUser(data.user)
    setEditingName(false); setLoading(false)
  }

  // 🔑 salva a nova senha (depois de voltar pelo link de redefinição)
  async function handleSaveNewPw() {
    if (loading) return
    const problema = erroSenhaNova(newPw, newPwConfirm)
    if (problema) { setAuthError(problema); return }
    setLoading(true); setAuthError('')
    try {
      const { error } = await supabase.auth.updateUser({ password: newPw })
      if (error) { setAuthError(friendlyAuthErr(error.message)); setLoading(false); return }
      setNewPw(''); setNewPwConfirm(''); setRecovering(false); recoveringRef.current = false; setAuthError(''); setPhase('menu')
    } catch (e) {
      setAuthError(friendlyAuthErr(e instanceof Error ? e.message : String(e)))
    }
    setLoading(false)
  }

  // 🏟️ 28/11 (Diego: "na hora que eu aperto criar, já aparece a sala criada… igual liga draft, igual sala rápido… tem que entrar com
  // senha"): a carreira online espera numa SALA NORMAL do jogo — a mesma sala de espera de sempre (nomes com a cor de cada um,
  // provocações, áudios, chat, tema). A sala leva a marca `mode: 'carreira2'` + o id da carreira; na largada, quem estiver nela vira
  // clube da carreira (`esc_carr_da_sala`) e todo mundo é levado pra carreira. A senha é a MESMA da carreira.
  function temaInicialDaSala() {
    const pronto = meusTemas.find(id => !id.startsWith('c:') && temaValido(id))
    return pronto ?? (getSport() === 'futebol' && canLiga ? temaEscudoDoAnfitriao(nameOf()) : null)
  }

  async function criaSalaCo2(c: Co2Criada) {
    if (!user) return
    setLoading(true); setRoomError('')
    try {
      let code = randCode()
      for (let i = 0; i < 5; i++) { const { data } = await supabase.from('game_rooms').select('id').eq('code', code).maybeSingle(); if (!data) break; code = randCode() }
      const gs = { __game: tagAtual(), mode: 'carreira2', roomName: cutName(c.nome), formation: '4-3-3', locked: true, pwHash: hashPw(c.senha.trim().toLowerCase()), tema: temaInicialDaSala() ?? undefined, co2Sala: c.id, co2Codigo: c.codigo, co2Cfg: c.cfg }
      await registraAparelho().catch(() => {})
      const { data: rd, error } = await supabase.rpc('esc_criar_sala_segura', { p_id: novoIdCriacao(), p_code: code, p_max_players: 20, p_game_state: gs, p_nome: nameOf() })
      if (error || !rd) { setRoomError(tr('A carreira foi criada, mas a sala de espera não abriu. Tente de novo em Testes e ferramentas (código ', 'The career was created, but the waiting room did not open. Try again in Tests and tools (code ') + c.codigo + ').'); setCo2Espera(c.id); return }
      saveRoom((rd as RoomInfo).id); setRoom(rd as RoomInfo); setIsHost(true); setPhase('waiting'); setCo2Aberta(false); pixel('CreateRoom')
    } finally { setLoading(false) }
  }
  async function createRoom() {
    if (!user || criacaoRef.current) return
    const operacao=new CriacaoSala();criacaoRef.current=operacao
    setLoading(true); setRoomError('')
    try {
    const game=tagAtual(),pendente=leCriacaoPendente(user.id,game)
    const confirmar=(rd:RoomInfo)=>{
      if(rd.host_id!==user.id||rd.game_state?.__game!==game)throw new Error('Não foi possível confirmar a identidade da sala.')
      saveRoom(rd.id);limpaCriacaoPendente(user.id,game)
      if(rd.status==='started'){setResumeRoom(rd);return}
      if(rd.status!=='waiting')throw new Error('A tentativa anterior já foi encerrada.')
      setRoom(rd);setIsHost(true);setPhase('waiting');pixel('CreateRoom')
    }
    // Antes de qualquer limite ou POST, recupera só o UUID desta tentativa.
    // Nunca escolhe outra sala do dono ou reinicia uma partida já iniciada.
    if(pendente){
      const {data:existe,error}=await operacao.passo('conferir-tentativa',signal=>supabase.from('game_rooms').select('*').eq('id',pendente.id).abortSignal(signal).maybeSingle())
      if(error)throw error
      if(existe){
        if(existe.host_id!==user.id||existe.game_state?.__game!==game){limpaCriacaoPendente(user.id,game);throw new Error('A tentativa anterior não pertence a esta conta/jogo.')}
        if(existe.status!=='waiting'){confirmar(existe as RoomInfo);return}
        const {data,error}=await operacao.passo('recuperar-dono',signal=>supabase.rpc('esc_criar_sala_segura',{p_id:pendente.id,p_code:existe.code,p_max_players:existe.max_players,p_game_state:existe.game_state,p_nome:nameOf()}).abortSignal(signal))
        if(error)throw error
        if(!data)throw new Error('A criação ainda não foi confirmada.')
        confirmar(data as RoomInfo);return
      }
    }
    // 🧯 TETO DE 2 SALAS RÁPIDAS ABERTAS (Diego 23/08: *"limite pode ser duas sim"*).
    // Por que: criar sala rápida NUNCA teve limite, e o banco mostrou o estrago —
    // 484 salas guardadas, 68% paradas há mais de um dia, uma pessoa só criou 20
    // numa semana e 52% das salas ninguém apareceu. Metade da lista de "Salas
    // Abertas" era sala morta, e quem chegava novo achava que o jogo estava vazio.
    // ⚠️ SÓ CONTA SALA VIVA (mexida nas últimas 3h). Sem isso, a sala que a pessoa
    // abandonou meses atrás travaria a conta dela PRA SEMPRE — uma trava que não
    // tem como destravar é pior que o problema que ela resolve.
    // A liga tem o teto dela (MAX_LIGAS, lá em cima) e não entra nesta conta; a
    // carreira também não, porque ela é um SAVE, não uma sala de encontro.
    if (roomMode === 'rapido' || roomMode === 'elenco') {
      const vivasDesde = new Date(Date.now() - 3 * 3600_000).toISOString()
      const { data: minhas,error: erroMinhas } = await operacao.passo('conferir-salas',signal=>supabase.from('game_rooms')
        .select('code, mode:game_state->>mode, screen:game_state->>screen')
        .eq('host_id', user.id).gt('updated_at', vivasDesde).abortSignal(signal))
      if(erroMinhas)throw erroMinhas
      // 🏁 PARTIDA QUE JÁ ACABOU NÃO CONTA (bug do dono do Jurubeba, 02/09: *"diz
      // que já tem salas abertas mas não tem"*). As duas salas dele estavam na
      // tela FINAL (rodada 38, `screen = 'end'`), mas o `status` fica 'started'
      // pra sempre e a tela final ainda salva — então por 3h a partida encerrada
      // contava como sala viva e ele não conseguia abrir a próxima.
      const abertas = ((minhas ?? []) as { code: string; mode: string | null; screen: string | null }[])
        .filter(r => r.mode !== 'liga' && r.mode !== 'carreira' && r.mode !== 'carreira2' && r.screen !== 'end') // 🏟️ 28/11: sala de espera da carreira online não conta
      if (abertas.length >= 2) {
        // 🚪 O CAMINHO PRA DESTRAVAR, ALI MESMO (bug que o Diego relatou 24/08:
        // *"o usuário não estava mais com sala aberta e apareceu esse erro"*).
        // A CAUSA: ao sair da sala, o último save do host BATE o updated_at — ou
        // seja, abandonar a sala a deixa marcada como VIVA bem na hora em que ela
        // deixa de existir pra pessoa. Pelas 3h seguintes ela conta na trava, e
        // quem fechou a aba não tem como saber disso.
        // Enquanto o batimento não é reescrito (mexer nele é arriscado no meio de
        // partida ao vivo), a trava passa a EXPLICAR e a DESTRAVAR na mesma tela:
        // um toque encerra as salas paradas, sem precisar entrar em cada uma.
        setSalasPresas(abertas.map(r => r.code))
        setRoomError(getLang() === 'en' ? `You already have 2 open rooms (${abertas.map(r => r.code).join(' and ')}) — that's the max per person, so the room list doesn't fill with empty rooms. If you already left them, just close them below.` : `Você já tem 2 salas abertas (${abertas.map(r => r.code).join(' e ')}) — é o máximo por pessoa, pra lista de salas não encher de sala vazia. Se você já saiu delas, é só encerrar aqui embaixo.`)
        setLoading(false); return
      }
    }
    let code = pendente?.code??randCode()
    for (let i = 0; i < 5; i++) {
      const { data,error } = await operacao.passo('conferir-codigo',signal=>supabase.from('game_rooms').select('id').eq('code', code).abortSignal(signal).maybeSingle())
      if(error)throw error
      if (!data || data.id===pendente?.id) break; code = randCode()
    }
    // 🏆 no modo Liga o padrão é "Liga do Fulano" (não "Sala do Fulano"): é o nome
    // que aparece no card de "Minhas ligas" e na sala de troféus, temporada após
    // temporada. O campo fica no quadro da liga, lá na criação.
    const name = cutName(roomName.trim() || (getLang() === 'en' ? `${roomMode === 'liga' ? (ehDraft ? 'Draft League' : 'League') : 'Room'} of ${nameOf()}` : `${roomMode === 'liga' ? (ehDraft ? 'Liga Draft' : 'Liga') : 'Sala'} do ${nameOf()}`))
    // sala fechada: exige uma senha
    if (roomLocked && !roomPw.trim()) { setRoomError(tr('Digite uma senha ou desmarque "sala fechada".', 'Type a password or turn off "locked room".')); setLoading(false); return }
    // 👑🔓 13/11 (Diego: *"a sala da Kings não precisa ser com senha… ao criar sala o usuário decide"*): igual à sala rápida
    // 🔒 na liga o cadeado é obrigatório e usa a senha do quadro dela (o toggle
    // genérico "sala fechada" nem aparece no modo liga).
    const ligaMode = ligaOn && roomMode === 'liga'
    const locked = ligaMode ? true : (roomLocked && !!roomPw.trim())
    const pwHash = locked ? hashPw((ligaMode ? ligaPw : roomPw).trim().toLowerCase()) : undefined // sem diferenciar maiúsculas
    const carreira = canCareer && roomMode === 'carreira'
    // 👔 Sala de Elenco: NÃO tem Copa (decisão do Diego 17/08 — "não terá copa,
    // será apenas divisão de 38 rodadas nesse modo"). Por isso entra com
    // copaMode:'liga' TRAVADO, e o seletor de Copa nem aparece na criação.
    const elenco = salaElenco && roomMode === 'elenco'
    // 🌍 COPA DO MUNDO: sala SEM leilão e sem tabela. Ela não usa copaMode,
    // baralho nem formação — o time de cada um é a convocação da seleção. Por
    // isso entra no `gs` só com o `mode`, e nada mais.
    const mundo = mundoOn && roomMode === 'mundo'
    // 🏆 LIGA FECHADA: por baixo é a MESMA sala rápida — o que ela leva a mais é
    // o horário marcado (`ligaAt`) e o `mode: 'liga'`, que é o que faz ela não
    // sumir da lista e ganhar a sala de troféus na espera. Sem bot = a liga
    // fechada que o jogo já sabia fazer (`ligaFechada`).
    // 🔒 CINTO DE SEGURANÇA: o cartão de um modo em breve dá pra tocar (pra ler o
    // que ele é), e o botão de criar some junto com as configurações. Mas se algum
    // caminho furar, criar uma sala de modo que a conta NÃO tem viraria uma sala
    // rápida disfarçada de carreira. Aqui recusa antes de escrever no banco.
    if ((roomMode === 'carreira' && !canCareer) || (roomMode === 'elenco' && !salaElenco) || (roomMode === 'mundo' && !mundoOn)) {
      setRoomError(tr('Esse modo ainda está em construção — em breve libera pra todo mundo! Por enquanto dá pra jogar no ⚡ Rápido.', 'That mode is still under construction — it opens to everyone soon! For now you can play ⚡ Quick.'))
      setLoading(false); return
    }
    // 🃏 21/11 (Diego: *"eles nem poderiam ter entrado, já que não estavam aptos… aparecer um banner explicando"*): o dono também
    // joga, então sem cartas que fechem um time a sala nunca começaria. Na dúvida (não deu pra ler as cartas) deixa passar.
    if (roomMode === 'elenco' && user?.id) {
      const apto = await carregaColecao(user.id).then(c => podeJogarBafo(c, NEED_BAFO), () => true)
      if (!apto) { setBafoBarrado('criar'); setLoading(false); return }
    }
    const liga = ligaOn && roomMode === 'liga'
    // 👑 CRIAR LIGA É SÓ DO LENDA — e até 22/08 isso NÃO estava travado de verdade:
    // o código só olhava `ligaOn` (quem enxerga o modo), nunca o tier. Como enxergar
    // era privilégio da conta do Diego, ninguém tinha notado; na hora de abrir pra
    // todos, qualquer um criaria liga. Trava explícita, com o porquê e o caminho —
    // e é ela que o Diego quer VER com a 2ª conta dele.
    // 🔒 LIGA É SEMPRE PRIVADA (Diego 29/08): senha obrigatória, e ela NÃO entra
    // na lista de salas abertas. Motivo, decidido com ele: a tabela tem 20 lugares
    // e a estante é PRA SEMPRE — estranho entrando por acaso toma a vaga do amigo
    // no horário marcado e entra no ranking da turma sem volta. Quem quer jogar com
    // desconhecido tem o ⚡ Rápido, que é de graça e faz exatamente isso.
    // 🔒 SENHA OBRIGATÓRIA — decisão final do Diego (29/08, depois de uma tarde
    // inteira girando: *"eu acho então que só vale com senha, é isso"*). A liga é a
    // casa da turma; quem quer jogar com desconhecido tem o ⚡ Rápido, que é feito
    // pra isso. Sem a opção "sem senha" some junto uma pilha de regra que só existia
    // pra tapar o buraco dela (janela de horário, expirar em 30 min, "primeira vez").
    if (liga && !ligaPw.trim()) {
      setRoomError(tr('🔒 A liga precisa de uma SENHA. Ela é a casa da sua turma: só entra quem tem o código E a senha. Se a ideia é jogar com quem aparecer, use o ⚡ Rápido — é feito pra isso e não guarda nada.', '🔒 The league needs a PASSWORD. It is your crew\'s home: only those with the code AND the password get in. If the idea is to play with whoever shows up, use ⚡ Quick — it is made for that and keeps nothing.'))
      setLoading(false); return
    }
    if (liga && !canLiga) {
      setRoomError(tr('🏆 Criar uma Liga é de quem tem plano (qualquer um) — é a liga que fica de pé, com a sala de troféus guardando campeão e artilheiro temporada após temporada. Pra JOGAR numa liga você não precisa pagar nada: peça o código pra quem criou.', '🏆 Creating a League needs a plan (any of them) — it is the league that stays up, with the trophy room keeping champion and top scorer season after season. To PLAY in a league you pay nothing: ask the creator for the code.'))
      setLoading(false); return
    }
    // 📅 DIA E HORA TÊM QUE ESTAR PREENCHIDOS (achado em 29/08, antes do 1º teste
    // real do Diego — o banco confirma: 468 salas e NENHUMA liga jamais criada,
    // então este caminho nunca tinha rodado).
    // O campo vem preenchido (amanhã 21:00), mas dá pra APAGAR num toque. Aí
    // `new Date('T21:00')` vira Data Inválida e o `.toISOString()` **ESTOURA** —
    // e como `createRoom` ainda não tinha try/catch, o estouro matava a função no meio:
    // o `setLoading(false)` nunca rodava e o botão ficava girando PRA SEMPRE, sem
    // mensagem nenhuma. Trava com aviso, do jeito certo: diz o que falta e por quê.
    let ligaAt: string | undefined
    if (liga) {
      const quando = new Date(`${ligaData}T${ligaHora}`)
      if (!ligaData || !ligaHora || Number.isNaN(quando.getTime())) {
        setRoomError(tr('📅 Falta dizer QUANDO vocês jogam. Preencha o dia e a hora — é isso que segura a liga na lista até a galera chegar (sala sem horário some quando esvazia).', '📅 You still need to say WHEN you play. Fill in the day and time — that is what keeps the league on the list until the crew arrives (a room with no time disappears when it empties).'))
        setLoading(false); return
      }
      ligaAt = quando.toISOString()
    }
    // ⭐ SÓ CHAMPIONS (25/09, ideia do Diego): a tabela tem 36 lugares, então a sala abre
    // pra até 36 técnicos (sem duplas — dupla continua nos 20 times). Medido antes: o
    // baralho fecha 36 elencos sem jogador fake em qualquer baralho, no 4-3-3 e no 4-4-2.
    const soChampionsSala = !carreira && !elenco && !mundo && !roomDuplas && rapidoCopaMode === 'champions'
    const soSuperMundialSala = !carreira && !elenco && !mundo && !roomDuplas && rapidoCopaMode === 'supermundial' // 🌍 26/11: até 32 pessoas
    // ⚡ RELÂMPAGO: a sala cabe o tamanho da chave (16 ou 32) — os bots completam o que faltar
    const relampagoSala = !carreira && !elenco && !mundo && !roomDuplas && rapidoCopaMode === 'relampago'
    // 🏟️ 04/11: liga de 10 times (rápido/Minhas Ligas com bots, ou a Minha Liga Draft de 10) — 10 técnicos (20 pessoas em duplas)
    const tam10Sala = !carreira && !elenco && !mundo && tam10Vale
    const turnoSala = !carreira && !elenco && !mundo && turnoVale // ⚡ 06/11: liga de 20 em turno único (19 rodadas, campo neutro)
    const gs = { __game: tagAtual(), ...(getSport() === 'basquete' ? { sport: 'basquete' as const } : {}), formation, roomName: name, ...(locked ? { locked: true, pwHash } : {}), ...(roomStream ? { stream: true } : {}), ...(roomStream && plataformaDaLive(liveUrl) ? { liveUrl: liveUrl.trim() } : {}), ...((roomManual && manualSalaOk && !carreira) ? { manual: true } : {}), ...(pode2d && room2d && getSport() !== 'basquete' ? { campo2d: true } : {}), ...(roomChat ? {} : { chatOff: true }), ...(roomStream && !rapidoHolandes && !rapidoPregao && auctionSecs !== 45 ? { auctionSecs } : {}), ...(carreira ? { mode: 'carreira', deck: careerDeck, deckSala: careerDeck, rivals: careerRivals, rivalTeams: careerRivalPicks } : { deck: rapidoDeck, deckSala: rapidoDeck, ...(mundo ? { mode: 'mundo', copaMode: 'liga' } : elenco ? { mode: 'elenco', copaMode: 'liga', ...(bafoValendo ? {} : { bafoSemCarta: true }) } : (rapidoCopaMode === 'liga_mundo' ? { copaMode: 'liga', mundoNaLiga: true } : rapidoCopaMode === 'liga_euro' ? { copaMode: 'liga', mundoNaLiga: true, euroNaLiga: 24 } : rapidoCopaMode === 'liga_america' ? { copaMode: 'liga', mundoNaLiga: true, euroNaLiga: 16 } : rapidoCopaMode === 'liga_mundialsala' ? { copaMode: 'liga', regionalNaLiga: 'mundial' } /* 🌍 26/11: Liga + Super Mundial (mesma porta da Liberta da sala) */ : rapidoCopaMode === 'liga_champsala' ? { copaMode: 'liga', regionalNaLiga: 'champions' } /* ⭐ 26/11: Liga + Champions convocando */ : rapidoCopaMode === 'liga_libsala' ? { copaMode: 'liga', regionalNaLiga: 'liberta' } /* 🏆 19/11: a porta da regional, com a marca 'liberta' (ver liberta-sala-online.tsx) */ : regionalId(rapidoCopaMode) ? { copaMode: 'liga', regionalNaLiga: regionalId(rapidoCopaMode) } : { copaMode: rapidoCopaMode, ...(rapidoCopaMode === 'relampago' ? { relampagoChave } : {}) })), ...(rapidoDeck === 'br' && rapidoVarzea ? { varzea: true } : {}), ...((roomMode === 'rapido' || liga) && clubesOn && rapidoClubes ? { clubes: true, deck: 'todos', deckSala: 'todos', ...(getSport() !== 'basquete' && pacSelecao ? { pacSelecao: true } : {}), ...(getSport() !== 'basquete' && pacDecada && !pacConquistas ? { pacDecada: true } : {}), ...(getSport() !== 'basquete' && pacConquistas && conqVe ? { pacConquistas: true } : {}) } : {}), ...((roomMode === 'rapido' || liga) && envUnicoOk && rapidoEnvUnico && !roomDuplas ? { envUnico: true } : (roomMode === 'rapido' || liga) && pregaoAbertoOk && rapidoPregao && rapidoCopaMode !== 'champions' && rapidoCopaMode !== 'supermundial' ? { pregaoAberto: true } : (roomMode === 'rapido' || liga) && rapidoHolandes ? { holandes: true } : {}), ...(liga ? { mode: 'liga', ligaAt, ligaFechada: !ligaComBots } : {}), ...(roomDuplas && !mundo ? { duplasMode: true } : {}), ...(tam10Sala ? { tamanhoLiga: 10 } : {}) }), // 🏟️ 04/11: liga de 10 times
      // 📋 LIGA DRAFT (19/10): o que é fixo no modo (caixa "Já vem pronto" do mockup) — jogador, baralho Todos, só a liga, solo
      ...(liga && ehDraft ? { ligaDraft: true, ...(ehMinha ? { minhaLigaDraft: true, ...(ligaComBots && ligaTamanho === 10 ? { tamanhoLiga: 10 } : {}), ...(draftPremiosSel ? { draftPremios: draftPremiosSel } : {}), ...(draftPiorSel ? { draftRegras: { piorPrimeiro: true } } : {}) } : {}), deck: ehMinha && !rapidoClubes ? rapidoDeck : 'todos', deckSala: ehMinha && !rapidoClubes ? rapidoDeck : 'todos', copaMode: draftCopa, ...(ehMinha ? {} : { clubes: undefined }), // 🧱 06/11: Liga Draft escolhe Jogador/Clubes/Seleções (clubes = baralho Todos)
      mundoNaLiga: undefined, euroNaLiga: undefined, regionalNaLiga: undefined, varzea: undefined, duplasMode: undefined } : {}), // 🇪🇺 10/11: a marca da Euro também sai (sobrava se a pessoa tinha tocado em Liga + Eurocopa antes)
      ...(turnoSala ? { turnoUnico: true } : {}),
      ...(getSport() === 'basquete' && (roomMode === 'rapido' || roomMode === 'liga') && !carreira ? { nbaTam: nbaTamSel, nbaFormato: nbaFormSel, ...(nbaMundoSel && roomMode === 'rapido' ? { nbaMundo: true } : {}) } : {}),
      // 🏀 19/11 (Diego: *"siga o liga da turma e liga draft contando que é basquete"*): as ligas do basquete são a SALA NBA (franquias reais,
      // 30/20/10, Play-In/Playoffs) — o tamanho de 10/20 do futebol e o "sem bots" não valem aqui (a tabela é das franquias)
      ...(getSport() === 'basquete' && roomMode === 'liga' ? { tamanhoLiga: undefined, ligaFechada: false } : {}) } // 🏀 18/11 sala NBA
    // 👑 11/11: sala da Kings — formação 'kings', a competição dela e o baralho escolhido; o que não vale na Kings sai do pacote
    if (kingsVe && kingsSala && roomMode === 'rapido' && getSport() !== 'basquete') Object.assign(gs as Record<string, unknown>, { formation: 'kings', copaMode: 'liga', kingsBaralho: kingsBarSala || undefined, clubes: undefined, pacSelecao: undefined, pacDecada: undefined, tamanhoLiga: undefined, turnoUnico: undefined, duplasMode: undefined, varzea: undefined, mundoNaLiga: undefined, euroNaLiga: undefined, regionalNaLiga: undefined, relampagoChave: undefined, ...(kingsBarSala ? {} : { deck: rapidoDeck, deckSala: rapidoDeck }) })
    // ⚽🟦 06/12: sala de FUTSAL — a formação 'fs-2-2' liga tudo no motor (baralho Defesa/Ataque, 5 por time, quadra azul). Nesta 1ª
    // entrega: leilão de JOGADOR e competições com o time do leilão (convocadas e pacotes de clube/seleção ficam pra 2ª entrega).
    if (futsalVe && futsalSala && (roomMode === 'rapido' || roomMode === 'liga') && getSport() !== 'basquete' && (gs as { formation?: string }).formation !== 'kings' && !(gs as { ligaDraft?: boolean }).ligaDraft) // 🌴 07/12: Vice City também pode ser futsal (Diego: "pode fazer também")
      Object.assign(gs as Record<string, unknown>, { formation: 'fs-2-2', varzea: undefined })
    // 🌴 19/11: sala Vice City — sempre Pregão aberto, sem duplas/clubes/Champions (o golpe acontece com uma carta por vez na mesa)
    if (pregaoNovoOk && (gs as GS).pregaoAberto && paUma && !tam10Sala) Object.assign(gs as Record<string, unknown>, { paUma: true }) // 🃏 26/11: uma carta na mesa mesmo em sala de 20
    if (viceVe && viceSala && roomMode === 'rapido' && getSport() !== 'basquete') Object.assign(gs as Record<string, unknown>, { vice: true, viceCartas: viceCartasSel, pregaoAberto: true, holandes: undefined, envUnico: undefined, clubes: undefined, pacSelecao: undefined, pacDecada: undefined, duplasMode: undefined, ...(rapidoCopaMode === 'champions' || rapidoCopaMode === 'relampago' ? { copaMode: 'liga', relampagoChave: undefined } : {}) })
    // 🏀 19/10: sala de basquete não leva marca de competição de FUTEBOL. Os seletores ficam escondidos no basquete,
    // mas o valor deles fica guardado se a pessoa mexeu numa sala de futebol antes, sem sair da tela.
    // (🧱 Clubes vale no basquete desde 19/10 — o deck 'todos' que ele grava é ignorado: o basquete usa sempre a NBA.)
    if (getSport() === 'basquete') for (const k of ['mundoNaLiga', 'euroNaLiga', 'regionalNaLiga', 'varzea'] as const) delete (gs as Record<string, unknown>)[k]
    // 🎲 28/11 (Diego): Libertadores/Champions/Super Mundial/regional convocadas — o dono escolhe tabela ou SORTEIO AO VIVO dos clubes
    if (sorteioClubesSel && getSport() !== 'basquete' && ((gs as { regionalNaLiga?: string }).regionalNaLiga || (gs as { mundoNaLiga?: boolean }).mundoNaLiga)) Object.assign(gs as Record<string, unknown>, { sorteioClubes: true })
    // 🧯 TETO DE 2 LIGAS POR PESSOA (Diego, 20/08: *"ele só pode criar duas ligas
    // por usuário; pra criar mais tem que excluir outra"*). Liga é sala que fica
    // de pé pra sempre — sem teto, uma pessoa sozinha encheria o banco de ligas
    // abandonadas. O aviso diz o número e o caminho pra destravar.
    // 🏆📋 05/11 (Diego): o teto agora é POR PLANO e POR TIPO — ⭐ Craque Salas cria até 3 Ligas da Turma + 3 Ligas Draft; do
    // 👑 Lenda pra cima, até 4 + 4 (06/11; antes 2+2 e 3+3) (`limiteCriarLigas`). Entrar continua ilimitado pra quem paga. Quem já tem mais fica
    // com todas; só não cria outra. (Antes: 5 ligas no total pra qualquer plano, `MAX_LIGAS`.)
    if (liga) {
      const ehDraftNova = !!ehDraft
      const teto = Math.max(1, limiteCriarLigas(meuTierLegado(), direitosLiga))
      let q = supabase.from('game_rooms').select('id', { count: 'exact', head: true }).eq('host_id', user.id).eq('game_state->>mode', 'liga')
      q = ehDraftNova ? q.eq('game_state->>ligaDraft', 'true') : q.or('game_state->>ligaDraft.is.null,game_state->>ligaDraft.neq.true')
      const { count,error: erroLimite } = await operacao.passo('conferir-ligas',signal=>q.abortSignal(signal))
      if(erroLimite)throw erroLimite
      if ((count ?? 0) >= teto) {
        const tipo = ehDraftNova ? tr('Ligas Draft', 'Draft Leagues') : tr('Ligas da Turma', 'Crew Leagues')
        const sobe = teto < 4 ? tr(' Com o 👑 Lenda você cria até 4.', ' With 👑 Legend you can create up to 4.') : ''
        setRoomError(tr(`Seu plano cria até ${teto} ${tipo} e você já tem ${count}. Pra criar outra, exclua uma em "🏆 Suas ligas" (🗑️ Excluir).${sobe} Entrar na liga dos amigos é ilimitado.`,
          `Your plan creates up to ${teto} ${tipo} and you already have ${count}. To create another, delete one in "🏆 Your leagues" (🗑️ Delete).${sobe} Joining friends' leagues is unlimited.`))
        setLoading(false); return
      }
    }
    // 🚫 21/10: a mesma régua do banco, avisando antes de tentar
    if (nomeOfensivo(name)) { setRoomError(tr('🚫 Esse nome não é permitido: nada que ofenda alguém no Leilão Legends. Troque o nome da sala (ou o seu apelido) e tente de novo.', '🚫 That name is not allowed: nothing offensive in Leilão Legends. Change the room name (or your nickname) and try again.')); setLoading(false); return }
    // 🎨 29/10 (Diego: *"já deixe no automático… todos que já têm tema do fundador mascote, cria sala e já vem com tema"*): quem tem
    // tema de CLUBE/MASCOTE na conta cria a sala já vestida com o 1º dele (o dono troca ou tira na sala de espera). Tema de time de
    // coração não entra sozinho — é escolha do dono.
    const temaInicial = temaInicialDaSala()
    if (temaInicial) (gs as Record<string, unknown>).tema = temaInicial
    await operacao.passo('identificar-aparelho',signal=>registraAparelho(signal))
    const tentativa={v:1 as const,id:pendente?.id??novoIdCriacao(),code,at:pendente?.at??Date.now()}
    if(!gravaCriacaoPendente(user.id,game,tentativa))throw new Error('CRIACAO_SEM_ARMAZENAMENTO')
    const { data: rd, error: re } = await operacao.passo('criar-sala-e-dono',signal=>supabase.rpc('esc_criar_sala_segura',{
      p_id:tentativa.id,p_code:code,p_max_players:(viceVe && viceSala && roomMode === 'rapido' && getSport() !== 'basquete') ? (ligaTamanho === 20 ? 20 : 10) /* 🌴 Vice City: pregão aberto de UMA mesa */ : (kingsVe && kingsSala && kingsBarSala && roomMode === 'rapido' && getSport() !== 'basquete') ? KINGS_SALA_MAX /* 👑 13/11: baralho da Kings = 10 pessoas (o baralho fecha até 11 sem jogador de mentira) */ : tam10Sala ? (roomDuplas ? 20 : 10) : roomDuplas && !mundo ? MAX_PLAYERS * 2 : soChampionsSala ? MAX_PLAYERS_CHAMPIONS : soSuperMundialSala ? 32 : relampagoSala ? relampagoChave : MAX_PLAYERS,
      p_game_state:gs,p_nome:nameOf()
    }).abortSignal(signal))
    if (re || !rd) {
      // 🔎 mostra a CAUSA real (antes era só "Erro ao criar sala." e a gente ficava no
      // escuro). O código do Postgres/PostgREST diz na hora o que houve — 42501 = RLS
      // (sem permissão), PGRST116 = criou mas não deixou ler de volta (RLS de leitura),
      // 23505 = código repetido. Assim dá pra consertar a trava certa sem adivinhar.
      console.error('[createRoom] falhou:', re)
      // 🏟️ 1 SALA POR DIA NO GRÁTIS (Diego 14/10). Quem decide é o BANCO (gatilho `esc_sala_por_dia`, docs/sql/sala-por-dia.sql);
      // a tela só explica o porquê e o caminho: entrar em sala aberta é sempre de graça, e quem apoia cria à vontade.
      // 📱✉️ 30/10: 3ª+ conta no mesmo aparelho — o banco pede o e-mail confirmado ANTES da regra da sala do dia (as duas telas nunca juntas)
      if (re?.message?.includes('CONTA_NOVA_24H')) { const seg = Number(re?.hint) || 86400; logApoio('🕐 conta nova repetida tentou criar sala'); setRoomError(''); setLimiteDia(false); setContaNovaFim(Date.now() + seg * 1000); setContaNovaBox(true); setLoading(false); return }
      if (re?.message?.includes('CONFIRMA_EMAIL')) { setRoomError(''); setLimiteDia(false); setConfirmaEmail(true); setLoading(false); return }
      if (re?.message?.includes('LIMITE_SALA_DIA')) { logApoio('🏟️ bateu no limite de sala do dia'); setRoomError(''); setLimiteDia(true); setLoading(false); return }
      // 🚫 21/10 (Diego): nome com preconceito (nazismo, "crioulo", suástica) não cria sala — quem barra é o BANCO
      // (`esc_sala_nome_ofensivo`); a tela só explica o porquê e o caminho
      if (re?.message?.includes('NOME_PROIBIDO')) { setRoomError(tr('🚫 Esse nome não é permitido: nada que ofenda alguém no Leilão Legends. Troque o nome da sala (ou o seu apelido) e tente de novo.', '🚫 That name is not allowed: nothing offensive in Leilão Legends. Change the room name (or your nickname) and try again.')); setLoading(false); return }
      const code2 = re?.code
      const hint = code2 === '42501' ? tr('sem permissão (RLS). Avise o Diego.', 'no permission (RLS). Let Diego know.')
        : code2 === 'PGRST116' ? tr('a sala foi criada mas o app não pôde lê-la de volta (RLS de leitura). Avise o Diego.', 'the room was created but the app could not read it back (read RLS). Let Diego know.')
        : code2 === '23505' ? tr('código repetido — tente de novo.', 'duplicate code — try again.')
        : (re?.message || tr('tente de novo em instantes.', 'try again in a moment.'))
      setRoomError(`${tr('Erro ao criar sala', 'Error creating room')}: ${hint}${code2 ? ` [${code2}]` : ''}`)
      setLoading(false); return
    }
    confirmar(rd as RoomInfo)
    } catch(erro) {
      if(criacaoRef.current!==operacao)return
      const detalhe=erro as {message?:string;code?:string}
      console.error('[createRoom]',{etapa:operacao.etapa,codigo:detalhe?.code,mensagem:detalhe?.message})
      setRoomError(erro instanceof ErroPrazoCriacao
        ?tr('A conexão demorou para confirmar a sala. Toque em Criar sala para tentar novamente; vamos conferir a mesma tentativa.','The connection took too long to confirm the room. Tap Create room to retry; we will check the same attempt.')
        :detalhe?.message==='CRIACAO_SEM_ARMAZENAMENTO'
          ?tr('Não consegui guardar a confirmação neste aparelho. Verifique o espaço ou a permissão de armazenamento do navegador e tente novamente.','Could not save confirmation on this device. Check space or the browser storage permission and try again.')
          :tr('Não consegui concluir a criação. Verifique sua conexão e tente novamente. Sua tentativa fica guardada para confirmar sem criar outra sala.','Could not complete creation. Check your connection and retry. Your attempt is kept so we can confirm it without creating another room.'))
    } finally {
      operacao.encerrar()
      if(criacaoRef.current===operacao){criacaoRef.current=null;setLoading(false)}
    }
  }

  // lista pública de salas: as esperando gente (waiting) E as com jogo já
  // rolando (started) — pra galera ver que a sala tá viva mesmo depois de
  // começar o pregão. `silent` = atualização automática (não mostra o
  // "Carregando…" pra não piscar a cada 5s).
  async function fetchOpenRooms(silent = false) {
    if (!silent) setListLoading(true)
    const tagDaBusca = tagAtual() // 🏀⚽ trocou de jogo no meio da busca = resposta velha, descarta
    if (bbSeletor) {
      const outra = tagDaBusca === GAME_TAG_NBA ? GAME_TAG : GAME_TAG_NBA
      void supabase.from('game_rooms').select('id', { count: 'exact', head: true }).in('status', ['waiting', 'started']).eq('ls_tag', outra)
        .gte('updated_at', new Date(Date.now() - 180_000).toISOString())
        .then(({ count, error }) => { if (!error && tagAtual() === tagDaBusca) setSalasOutroJogo(count ?? 0) }, () => { /* sem número */ })
    }
    // só salas recentes: uma sala de horas atrás é sala abandonada
    const since = new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString()
    // 🪶 LISTA MAGRA (03/08): NÃO baixa o game_state inteiro (podia ser MBs por
    // sala × 50 salas × refresh de 5s × cada pessoa na aba — era o nº 1 de
    // egress/lentidão). Puxa SÓ os campinhos que a lista mostra, via ->> do
    // JSON, e remonta um mini game_state. Quem ENTRA numa sala busca o estado
    // completo na hora (triggerStart/enterLoadedRoom já refetcham).
    // 🧯 QUEDA DE 08/09 (23:50 UTC): esta consulta extraía os 15 campos do
    // `game_state` com `->>` — e o Postgres descomprime o JSON (50–200 KB por
    // sala) UMA VEZ POR CAMPO. Medido: 3,5 s por consulta. Com a leva de gente
    // das 23:49 (400 consultas/min) o banco parou: timeout em login, sala e save,
    // e ninguém criava sala. Agora os 15 campos moram em colunas `ls_*` da própria
    // tabela, preenchidas por gatilho SÓ quando o game_state muda — a lista não
    // toca mais no JSON. Os apelidos (gname, gdeck…) continuam os mesmos, então o
    // resto da função não mudou.
    // 🐊 O MODO DO PREGÃO NA LISTA (Diego, 20/09: *"ainda não tá aparecendo o selo
    // do modo Tocaia… pode ser um jacaré talvez. E o padrão às cegas coloque outro
    // emoji"*). Ele estava certo e o motivo era este: o selo lia
    // `game_state.holandes`, mas ESTA lista **não baixa o `game_state`** desde
    // 09/09 (ver o comentário acima — 15 campos por `->>` derrubaram o banco).
    // Então `holandes` chegava sempre `undefined` e o selo nunca acendia. O modo
    // do pregão passa a ter coluna magra própria, `ls_holandes`, igual aos outros
    // 15 campos: o gatilho do banco preenche, a lista só lê.
    // 🛟 E LÊ COM REDE: se a coluna ainda não existir (janela entre o deploy e o
    // SQL), o Postgres devolve erro e a lista voltaria VAZIA — ninguém entraria em
    // sala nenhuma. Aqui o primeiro erro faz a consulta cair pro formato antigo
    // pelo resto da sessão: a lista continua de pé, só sem o selo do pregão.
    const COLS = 'id, code, host_id, max_players, status, updated_at, gname:ls_name, gdeck:ls_deck, gvarzea:ls_varzea, gmode:ls_mode, gat:ls_at, gcareer:ls_career, gmanual:ls_manual, gcopa:ls_copa, gliga:ls_liga, glocked:ls_locked, gstream:ls_stream, gpw:ls_pw, gchat:ls_chat, gduplas:ls_duplas'
    const busca = (cols: string) => supabase.from('game_rooms')
      .select(cols)
      .in('status', ['waiting', 'started'])
      .eq('ls_tag', tagAtual())
      .gte('created_at', since)
      .order('created_at', { ascending: false })
      .limit(50)
    let rooms: unknown[] | null = null
    // 🧱 28/09: + `ls_clubes` (selo 🧱 CLUBES), num degrau PRÓPRIO da rede: se só ela
    // faltar no banco, cai pra consulta com a Tocaia — o selo 🐊 não some junto.
    // 🔴 05/10: + `ls_live` (link da live), no degrau mais alto da rede.
    // 🏟️ 12/10: + `ls_copa2` (estadual / Copa do Mundo depois da liga) no degrau mais alto — sem ela a sala
    // aparecia como "só liga" (Diego: *"criei uma sala do Rio SP e apareceu só Liga"*).
    if (!semColunaPregaoAb) {
      const rp = await busca(`${COLS}, gholandes:ls_holandes, gclubes:ls_clubes, glive:ls_live, gcopa2:ls_copa2, gpregao:ls_pregao, gdraft:ls_draft`) // 📋 19/10: + ls_draft (a Liga Draft some da lista)
      if (rp.error) semColunaPregaoAb = true
      else rooms = rp.data as unknown[]
    }
    if (rooms === null && !semColunaCopa2) {
      const rc = await busca(`${COLS}, gholandes:ls_holandes, gclubes:ls_clubes, glive:ls_live, gcopa2:ls_copa2`)
      if (rc.error) semColunaCopa2 = true
      else rooms = rc.data as unknown[]
    }
    if (rooms === null && !semColunaLive) {
      const rl = await busca(`${COLS}, gholandes:ls_holandes, gclubes:ls_clubes, glive:ls_live`)
      if (rl.error) semColunaLive = true
      else rooms = rl.data as unknown[]
    }
    if (rooms === null && !semColunaClubes) {
      const r0 = await busca(`${COLS}, gholandes:ls_holandes, gclubes:ls_clubes`)
      if (r0.error) semColunaClubes = true
      else rooms = r0.data as unknown[]
    }
    if (rooms === null && !semColunaPregao) {
      const r1 = await busca(`${COLS}, gholandes:ls_holandes`)
      if (r1.error) semColunaPregao = true   // banco ainda sem a coluna: não tenta de novo nesta sessão
      else rooms = r1.data as unknown[]
    }
    if (rooms === null) rooms = ((await busca(COLS)).data ?? []) as unknown[]
    // 🏆📋 06/11 (Diego: *"salas que tão jogando liga draft… não tá aparecendo… igual liga da turma"*): a busca acima só pega sala
    // CRIADA nas últimas 6h, e a liga é criada uma vez e jogada por dias — rolando, ela nunca entrava. Aqui vêm só as ligas EM JOGO
    // que bateram o coração no último minuto e meio (o filtro de baixo ainda exige `isFresh`). Falhou = a lista segue como sempre.
    try {
      const desde = new Date(Date.now() - 90_000).toISOString()
      const cols = !semColunaPregaoAb ? `${COLS}, gholandes:ls_holandes, gclubes:ls_clubes, glive:ls_live, gcopa2:ls_copa2, gpregao:ls_pregao, gdraft:ls_draft` : COLS
      const { data: ligasVivas } = await supabase.from('game_rooms').select(cols)
        .eq('status', 'started').eq('ls_mode', 'liga').eq('ls_tag', tagAtual()).gte('updated_at', desde)
        .order('updated_at', { ascending: false }).limit(30)
      // 🔒 08/11 (Diego: *"permita aparecer nas salas abertas a sala, porém com senha pra entrar sempre"*): a liga ESPERANDO a
      // turma também entra na lista (criada há dias, por isso busca à parte); entrar continua pedindo a senha (`enterRoom`).
      const desdeEspera = new Date(Date.now() - 180_000).toISOString() // (o mesmo WAIT_STALE_MS de baixo)
      const { data: ligasEspera } = await supabase.from('game_rooms').select(cols)
        .eq('status', 'waiting').eq('ls_mode', 'liga').eq('ls_tag', tagAtual()).gte('updated_at', desdeEspera)
        .order('updated_at', { ascending: false }).limit(30)
      const ja = new Set((rooms as { id: string }[]).map(x => x.id))
      for (const lv of [...(ligasVivas ?? []), ...(ligasEspera ?? [])] as unknown as { id: string }[]) if (!ja.has(lv.id)) { ja.add(lv.id); (rooms as unknown[]).push(lv) }
    } catch { /* sem resposta: só as salas de sempre */ }
    type SlimRow = { id: string; code: string; host_id: string; max_players: number; status: string; updated_at?: string; gname: string | null; gdeck: string | null; gvarzea: string | null; gmode: string | null; gat: string | null; gcareer: string | null; gmanual: string | null; gcopa: string | null; gliga: string | null; glocked: string | null; gstream: string | null; gpw: string | null; gchat: string | null; gduplas: string | null; gholandes?: string | null; gclubes?: string | null; glive?: string | null; gcopa2?: string | null; gpregao?: string | null; gdraft?: string | null }
    // 📋 LIGA DRAFT (19/10): só a conta do Diego cria e ela NÃO aparece pra ninguém na lista (*"ninguém pode ver"*)
    // 📋 06/11 (Diego): a Liga Draft ROLANDO aparece na lista, com selo próprio (*"quando já estiver rolando, deveria aparecer… com selo Liga Draft"*).
    // Só rolando: o filtro de baixo trata ela igual liga (`ligaRolando`); fora de liga, some como antes.
    const list: RoomInfo[] = ((rooms ?? []) as unknown as SlimRow[]).map(r => ({
      id: r.id, code: r.code, host_id: r.host_id, max_players: r.max_players, status: r.status, updated_at: r.updated_at,
      game_state: { __game: tagAtual(), roomName: r.gname ?? undefined, deck: (['br', 'eu', 'both', 'todos', 'world'].includes(r.gdeck ?? '') ? r.gdeck : undefined) as GS['deck'], varzea: r.gvarzea === 'true' || undefined, mode: (r.gmode ?? undefined) as GS['mode'], ligaAt: r.gat ?? undefined, careerOnline: r.gcareer === 'true' || undefined, manual: r.gmanual === 'true' || undefined, copaMode: (r.gcopa ?? undefined) as GS['copaMode'], ligaFechada: r.gliga === 'true' || undefined, locked: r.glocked === 'true' || undefined, stream: r.gstream === 'true' || undefined, pwHash: r.gpw ?? undefined, chatOff: r.gchat === 'true' || undefined, duplasMode: r.gduplas === 'true' || undefined, holandes: r.gholandes === undefined ? undefined : r.gholandes === 'true', clubes: ['true', 'selecao', 'decada', 'selecao_decada', 'conquistas'].includes(r.gclubes ?? '') || undefined, pacSelecao: (r.gclubes ?? '').startsWith('selecao') || undefined, pacDecada: (r.gclubes ?? '').endsWith('decada') || undefined, pacConquistas: r.gclubes === 'conquistas' || undefined, /* 📜 30/11: selo CURRÍCULO na lista */ // 🏳️🕰️ 01/11: o ls_clubes diz o tipo do pacote
       ligaDraft: r.gdraft === 'true' || undefined, pregaoAberto: r.gpregao === 'true' || r.gpregao === 'vice' || undefined, vice: r.gpregao === 'vice' || undefined /* 🌴 19/11 selo Vice City */, envUnico: r.gpregao === 'unico' || undefined, liveUrl: plataformaDaLive(r.glive) ? (r.glive ?? undefined) : undefined, ...(r.gcopa2 === 'america' ? { mundoNaLiga: true, euroNaLiga: 16 } /* 🌎 19/11 */ : r.gcopa2 === 'euro' ? { mundoNaLiga: true, euroNaLiga: 24 } : r.gcopa2 === 'mundo' ? { mundoNaLiga: true } : r.gcopa2 ? { regionalNaLiga: r.gcopa2 } : {}) } as unknown as GS,
    }))
    const ids = list.map(r => r.id)
    const counts: Record<string, number> = {}
    if (ids.length) {
      const { data: pls } = await supabase.from('room_players').select('room_id').in('room_id', ids)
      for (const p of (pls ?? []) as { room_id: string }[]) counts[p.room_id] = (counts[p.room_id] ?? 0) + 1
    }
    // 🃏🤝 22/11 (Diego: *"como é que o cara vai saber se está valendo carta ou não"*): o selo do Bafo diz VALENDO CARTA ou AMISTOSO.
    // A lista lê só colunas magras; o "amistoso" mora no game_state, então só as salas de Bafo (poucas) leem esse campo, sem mudar o banco.
    const bafoIds = list.filter(r => r.game_state?.mode === 'elenco').map(r => r.id)
    if (bafoIds.length) {
      try {
        const { data: bf } = await supabase.from('game_rooms').select('id, sem:game_state->>bafoSemCarta').in('id', bafoIds)
        const sem = new Set(((bf ?? []) as unknown as { id: string; sem: string | null }[]).filter(x => x.sem === 'true').map(x => x.id))
        for (const r of list) if (sem.has(r.id) && r.game_state) (r.game_state as GS).bafoSemCarta = true
      } catch { /* sem resposta: o selo fica como VALENDO, que é o padrão do modo */ }
    }
    // 🌐 03/12 (teste da carreira online): a sala de espera da carreira que JÁ COMEÇOU seguia na lista como aberta (a turma já está
    // na carreira; quem entrasse ficava sozinho). Mesma leitura barata do Bafo: só as salas 'carreira2' (poucas) leem o campo.
    const co2Ids = list.filter(r => (r.game_state?.mode as string | undefined) === 'carreira2').map(r => r.id)
    if (co2Ids.length) {
      try {
        const { data: cv } = await supabase.from('game_rooms').select('id, ini:game_state->>co2Iniciada').in('id', co2Ids)
        const comecou = new Set(((cv ?? []) as unknown as { id: string; ini: string | null }[]).filter(x => x.ini === 'true').map(x => x.id))
        for (let i = list.length - 1; i >= 0; i--) if (comecou.has(list[i].id)) list.splice(i, 1)
      } catch { /* sem resposta: a lista segue como sempre */ }
    }
    // "jogo rolando" só conta se alguém salvou recentemente: o host grava um
    // heartbeat a cada 3s enquanto a partida tá aberta numa aba de verdade.
    // Sem isso, uma sala cujo host sumiu (fechou a aba, caiu) ficava marcada
    // como "started" pra sempre — às vezes dias — e aparecia como ao vivo.
    // folga generosa: navegador em segundo plano (ex.: host foi mandar o
    // convite por fora) pode atrasar o salvamento por um tempo — não é sinal
    // de sala abandonada de verdade.
    const ROOM_HEARTBEAT_MS = 60_000
    const isFresh = (r: RoomInfo) => !!r.updated_at && Date.now() - new Date(r.updated_at).getTime() < ROOM_HEARTBEAT_MS
    // sala 'waiting' SEM host: o host bate updated_at a cada 30s enquanto está no
    // lobby. Parou de bater há mais de 3 min = host caiu/saiu → some da lista (não
    // deixa entrar numa sala que ninguém vai abrir). Folga maior que a do jogo
    // rolando pra não sumir por engano; a sala em si é encerrada pela vigia acima.
    const WAIT_STALE_MS = 180_000
    const waitingAlive = (r: RoomInfo) => !r.updated_at || Date.now() - new Date(r.updated_at).getTime() < WAIT_STALE_MS
    // só salas vivas: sem ninguém dentro (count 0) é sala fantasma abandonada.
    // esperando gente aparece primeiro (é nelas que dá pra entrar); as com
    // jogo rolando de verdade (heartbeat fresco) ficam depois, só como aviso.
    // carreira online é EM TESTE (só os e-mails liberados): não aparece na lista
    // pública — entra por convite/código ou por "Minhas carreiras" (host).
    const isCareer = (r: RoomInfo) => r.game_state?.mode === 'carreira' || (r.game_state as GS & { careerOnline?: boolean })?.careerOnline
    // 🃏 BAFO também fica FORA da lista pública enquanto está em construção —
    // mesmo tratamento da carreira online. Quem tem o modo liberado vê normal.
    const isBafo = (r: RoomInfo) => r.game_state?.mode === 'elenco' && !salaElenco
    // 🌍 mesma regra pra Copa do Mundo online enquanto está em construção
    const isMundo = (r: RoomInfo) => r.game_state?.mode === 'mundo' && !mundoOn
    // 🏆 A LIGA AGORA APARECE NA LISTA (mudou em 22/08, com o Diego olhando ao vivo:
    // *"o Neymarzetti botou sala aberta e msm se fosse fechada deveria aparecer"*).
    // A regra velha (19/08) escondia a liga de todo mundo, e naquela época fazia
    // sentido: só Lenda ENTRAVA. Hoje a regra é outra — **só CRIAR é do Lenda,
    // entrar é de qualquer um**. Com a entrada aberta, esconder a sala só servia pra
    // ninguém achar a liga do amigo. Ela entra marcada com o selo 🏆 LIGA e o dia
    // marcado, pra não se confundir com sala rápida.
    // (o filtro por "quem enxerga o modo" saiu em 29/08, quando a Liga foi liberada
    // pra todos — hoje `ligaOn` é true pra todo mundo.)
    const ehLigaRow = (r: RoomInfo) => r.game_state?.mode === 'liga'
    // 🏆 A LIGA SÓ APARECE QUANDO A PARTIDA ESTÁ ROLANDO (decisão final do Diego,
    // 29/08: *"acho que poderia aparecer lá junto das salas apenas quando tiver
    // rolando já"*).
    //
    // 🗑️ AQUI MORREU A "JANELA DO ENCONTRO" (1h antes → 6h depois) e, com ela, toda
    // a pilha de regra que a gente empilhou nesta tarde: expirar em 30 min, tratar a
    // "primeira vez" diferente, esconder até a hora marcada. Todas existiam pra
    // resolver o mesmo problema — fazer a liga servir pra ACHAR GENTE, coisa que o
    // ⚡ Rápido já faz melhor. Com a senha obrigatória, o problema simplesmente
    // deixou de existir: quem entra na liga vem pelo código, não pela lista.
    //
    // Então o que sobra na lista é só o RECADO: "tem liga rolando agora". A pessoa
    // vê 🏆 LIGA · 🔒 · Em jogo, não consegue entrar (a lista já desabilita sala em
    // jogo) — e isso é de propósito, é o que dá vontade. Sala de espera da liga NÃO
    // aparece: a turma dela já está lá pelo código.
    const ligaRolando = (r: RoomInfo) => ehLigaRow(r) && r.status === 'started' && isFresh(r)
    // 🗑️ AQUI MORAVA O `ligaNaAgenda` (22/08): a regra que mantinha a liga VAZIA na
    // lista pública enquanto a hora marcada não passava. Ela deixou de existir em
    // 29/08, quando o Diego fechou que **a liga é sempre privada** — não aparece na
    // lista de jeito nenhum, só se acha pelo card "🏆 Minhas ligas" ou pelo código +
    // senha. Apagada de vez em vez de só desligada: código morto engana quem lê.
    // 🚫🔴 DESTAQUE TIRADO PELO DIEGO (13/10): sala com link que não é live de verdade perde a faixa
    // "AO VIVO" — vive numa tabelinha à parte (`esc_live_tirada`), o jogo da sala nunca é tocado.
    const comLive = list.filter(r => (r.game_state as GS)?.liveUrl).map(r => r.id)
    if (comLive.length) {
      try {
        const { data: tir } = await supabase.from('esc_live_tirada').select('room_id').in('room_id', comLive)
        const tirados = new Set((tir ?? []).map(x => (x as { room_id: string }).room_id))
        for (const r of list) if (tirados.has(r.id) && r.game_state) r.game_state = { ...r.game_state, liveUrl: undefined }
      } catch { /* sem resposta: a lista segue como sempre */ }
    }
    // 👑🔒 11/11 (Diego: *"salas da Kings League não podem aparecer pras pessoas. Essa sala é só com senha"*): quem não vê a Kings não
    // vê a sala dela na lista. A lista magra não traz a formação, então pergunta só os ids (resposta minúscula). Sem resposta = esconde nada.
    // 👑🩷 13/11 (Diego: *"nas salas abertas já aparece selo da sala de ser da Kings League? Coloque selo rosa"*): a MESMA pergunta (só os
    // ids, resposta minúscula — a que já rodava pra todo mundo antes de 12/11) agora também MARCA a sala como Kings pro selo rosa.
    if (ids.length) {
      try {
        const { data: kg } = await supabase.from('game_rooms').select('id').in('id', ids).eq('game_state->>formation', 'kings')
        const kings = new Set((kg ?? []).map(x => (x as { id: string }).id))
        if (kings.size) for (let i = list.length - 1; i >= 0; i--) if (kings.has(list[i].id)) {
          if (!kingsVe) list.splice(i, 1)
          else list[i] = { ...list[i], game_state: { ...(list[i].game_state as GS), formation: 'kings' } as GS }
        }
      } catch { /* a lista segue */ }
    }
    // ⚽🟦 07/12 (Diego: "precisa de um selo simples, sem cor, de Futsal"): a lista magra não traz a formação — a mesma pergunta
    // minúscula (só os ids) acha as salas de futsal pro selo. Sem resposta = sem selo, nada mais muda.
    if (ids.length) {
      try {
        const { data: fs } = await supabase.from('game_rooms').select('id, fs:game_state->>formation').in('id', ids).like('game_state->>formation', 'fs-%')
        const futsal = new Map((fs ?? []).map(x => [(x as { id: string }).id, (x as { fs: string }).fs]))
        if (futsal.size) for (let i = 0; i < list.length; i++) { const f = futsal.get(list[i].id); if (f) list[i] = { ...list[i], game_state: { ...(list[i].game_state as GS), formation: f } as GS } }
      } catch { /* a lista segue */ }
    }
    // 🌴 19/11 (Diego: *"as salas abertas que tiver jogando tem que ter um selo de Vice City da cor temática"*): a mesma pergunta
    // minúscula (só os ids) marca a sala Vice City pro selo neon na lista.
    if (ids.length) {
      try {
        const { data: vc } = await supabase.from('game_rooms').select('id').in('id', ids).eq('game_state->>vice', 'true')
        // 🌴 20/11: sala que já começou antes do conserto perdeu a marca no 1º save — o pregão em andamento ainda tem o `pa.vice`
        const { data: vc2 } = await supabase.from('game_rooms').select('id').in('id', ids).not('game_state->pa->vice', 'is', null)
        const vices = new Set([...(vc ?? []), ...(vc2 ?? [])].map(x => (x as { id: string }).id))
        if (vices.size) for (let i = 0; i < list.length; i++) if (vices.has(list[i].id))
          list[i] = { ...list[i], game_state: { ...(list[i].game_state as GS), vice: true } as GS }
      } catch { /* a lista segue */ }
    }
    if (tagAtual() !== tagDaBusca) return
    setOpenRooms(list.map(r => ({ ...r, count: counts[r.id] ?? 0 }))
      // 🏆 LIGA APARECE QUANDO TEM GENTE DENTRO (regra final do Diego, 29/08).
      // Ele derrubou duas ideias minhas, e nas duas estava certo:
      //  1. "só quando o DONO estiver dentro" — *"se ele marcar pra 23h e é de
      //     manhã, como ele vai ficar o dia todo dentro da sala?"*. Regra furada.
      //  2. "liga com senha nunca aparece, porque frustra quem não pode entrar" —
      //     ele quer a frustração de propósito: *"deve aparecer sim, pra todos
      //     terem vontade. Não importa se se frustrarem de ver e não conseguirem
      //     entrar — vai dar vontade de pagar"*. É decisão de negócio dele.
      // Sobrou a regra simples e que resolve o medo do começo (*"ficar aparecendo
      // salas e mais salas sem uso"*): **tem gente dentro, aparece; vazia, some**.
      // Sem relógio, sem exclusão automática, sem ninguém preso na sala esperando.
      // A linha da lista já sabe desenhar liga (selo 🏆 LIGA, 🔒 e a data marcada).
      // ⏰ E A LIGA SÓ A PARTIR DE 1H ANTES DO HORÁRIO MARCADO (Diego 29/08:
      // *"criar a sala hoje pro dia de amanhã e ter que ficar dentro não tem
      // sentido né… o cara vai dormir"*). Sem isto sobrava um furo que eu tinha
      // deixado passar: no minuto da CRIAÇÃO o dono está dentro montando a sala,
      // então ela já aparecia na lista — e, se ele deixou SEM senha, um estranho
      // podia sentar numa cadeira HOJE, e não no dia combinado.
      // Depois que a hora chega, não tem prazo de validade: enquanto tiver gente
      // dentro, aparece. Assim a turma pode esticar a noite ou jogar de novo depois
      // sem precisar remarcar. Liga sem hora marcada (não deve existir) não trava.
      .filter(r => {
        if (isCareer(r) || isBafo(r) || isMundo(r)) return false
        // 🏆 liga: SÓ com a partida rolando. ⚡ rápida: a regra de sempre.
        if (ehLigaRow(r)) return ligaRolando(r) || (r.status === 'waiting' && r.count >= 1 && waitingAlive(r)) // 🔒 08/11: esperando a turma também (entra só com a senha)
        if ((r.game_state as GS & { ligaDraft?: boolean })?.ligaDraft) return false // 📋 draft que não é liga: nunca na lista
        return r.count >= 1 && (r.status === 'started' ? isFresh(r) : waitingAlive(r))
      })
      // 🔴 ORDEM (05/10, Diego): sala ABERTA (esperando gente) sempre em cima — quem acabou de abrir
      // precisa de jogador. Entre as do MESMO estado, a do streamer ao vivo vai primeiro.
      .sort((a, b) => (a.status === b.status ? 0 : a.status === 'waiting' ? -1 : 1) || Number(!!(b.game_state as GS)?.liveUrl) - Number(!!(a.game_state as GS)?.liveUrl)))
    setListLoading(false)
  }

  // saves de CARREIRA ONLINE: salas em andamento onde EU participo — como host
  // (crio/continuo) OU como membro (volto quando o host retomar). A vaga do save
  // persiste mesmo depois de sair, então o amigo também vê e volta.
  // 📅 como a data marcada aparece pra quem joga: dia da semana + hora, e o quanto
  // falta em português de gente ("é HOJE", "amanhã", "faltam 3 dias"). Liga cuja
  // data já passou não some — vira "já passou", porque a sala continua valendo e
  // o dono pode remarcar.
  // ✏️ O DONO MANDA NA LIGA (peça 3.5): mudar o dia/hora, trocar com/sem bots e
  // excluir. Tudo dentro da própria sala, que é onde a pessoa está quando lembra
  // de remarcar.
  const [ligaEdit, setLigaEdit] = useState(false)
  // 🔁 TROCAR O MODO DA LIGA (17/10, Diego: *"o dono possa trocar o modo da sala… e continua com os mesmos
  // troféus"*). Só o dono, só na sala de espera; quem grava é o banco (`esc_liga_modo`), que recusa partida rolando.
  type LanceLiga = 'envelope' | 'tocaia' | 'pregao'
  // 🏆 23/10: + `copa` — o que vem depois da liga (Diego: *"deixar a pessoa poder mudar as ligas também… igual já funciona ao criar salas"*)
  type CopaLiga = 'liga' | 'liga_copa' | 'liga_liberta' | 'champions' | 'liga_mundo' | 'liga_euro' | 'liga_america' | 'liga_libsala' | 'liga_mundialsala' | 'liga_champsala' | 'liga_riosp' | 'liga_sulminas' | 'liga_nordeste'
  const copaDaLiga = (gs: GS | undefined): CopaLiga => {
    const g = gs as (GS & { mundoNaLiga?: boolean; euroNaLiga?: number; regionalNaLiga?: string }) | undefined
    if (g?.mundoNaLiga && Number(g?.euroNaLiga) === 16) return 'liga_america' // 🌎 19/11
    if (g?.mundoNaLiga && g?.euroNaLiga) return 'liga_euro' // 🇪🇺 31/10
    if (g?.mundoNaLiga) return 'liga_mundo'
    if (g?.regionalNaLiga === 'liberta') return 'liga_libsala' // 🏆 19/11
    if (g?.regionalNaLiga === 'mundial') return 'liga_mundialsala' // 🌍 26/11
    if (g?.regionalNaLiga === 'champions') return 'liga_champsala' // ⭐ 26/11
    if (g?.regionalNaLiga === 'riosp' || g?.regionalNaLiga === 'sulminas' || g?.regionalNaLiga === 'nordeste') return `liga_${g.regionalNaLiga}`
    const c = g?.copaMode
    return c === 'liga' || c === 'liga_liberta' || c === 'champions' ? c : 'liga_copa'
  }
  const [modoEdit, setModoEdit] = useState<{ lance: LanceLiga; clubes: boolean; deck: 'br' | 'eu' | 'both' | 'world'; copa: CopaLiga } | null>(null)
  const [modoAviso, setModoAviso] = useState<string | null>(null)
  const [ligaRegrasAberto, setLigaRegrasAberto] = useState(false) // ⚖️ painel de regras do ranking, na espera (só o dono)
  // 👑 só o DONO manda na liga (Diego 23/08: *"só quem manda é o host mesmo, não
  // tem adm não"*). Antes um "adm" da lista `ligaAdmins` também mandava; a lista
  // ficou no banco pra não quebrar liga antiga, mas NÃO dá mais poder nenhum.
  // ⭐ 19/10: o DONO é `liga_dono` (nunca muda); `host_id` é quem COMANDA a partida — o vice, no dia em que o dono não veio.
  const mandaNaLiga = !!user && !!room && (room.liga_dono ?? room.host_id) === user.id
  const ligaViceOn = useLigaVice()
  const [viceErro, setViceErro] = useState('')
  const viceAbrirRef = useRef(false)
  const ehLigaEspera = phase === 'waiting' && room?.game_state?.mode === 'liga'
  // 👑 na espera da LIGA, quem comanda é quem o BANCO diz (host_id), e muda na hora: o vice assume, o dono retoma.
  // O valor vem do aviso do banco (prova) — nunca de palpite do aparelho.
  useEffect(() => {
    if (!ehLigaEspera || !user || !room?.host_id) return
    setIsHost(room.host_id === user.id)
  }, [ehLigaEspera, room?.host_id, user]) // eslint-disable-line react-hooks/exhaustive-deps
  // ⭐ ao entrar na espera da liga: lê dono/vice frescos (a lista de ligas traz a sala "magra")
  useEffect(() => {
    if (!ehLigaEspera || !room?.id) return
    let vivo = true
    supabase.from('game_rooms').select('host_id, liga_dono, liga_vice').eq('id', room.id).maybeSingle()
      .then(({ data }) => {
        const d = data as { host_id?: string; liga_dono?: string | null; liga_vice?: string | null } | null
        if (!vivo || !d?.host_id) return
        setRoom(prev => prev && prev.id === room.id ? { ...prev, host_id: d.host_id!, liga_dono: d.liga_dono ?? null, liga_vice: d.liga_vice ?? null } : prev)
      }, () => {})
    return () => { vivo = false }
  }, [ehLigaEspera, room?.id]) // eslint-disable-line react-hooks/exhaustive-deps
  // 👑 o DONO na espera: avisa o banco que está aqui (a cada 60s, só se a liga tem vice ou outro no comando)
  // e, se o vice estava no comando, o comando VOLTA pra ele — só na espera, nunca no meio do pregão.
  const donoDaLigaAqui = ehLigaEspera && !!user && !!room && (room.liga_dono ?? room.host_id) === user.id && (!!room.liga_vice || room.host_id !== user.id)
  useEffect(() => {
    if (!donoDaLigaAqui || !room?.id || !user) return
    const rid = room.id, eu = user.id
    const bate = () => supabase.rpc('esc_liga_dono_aqui', { p_room: rid, p_aqui: true }).then(({ data }) => {
      if (data === 'voltou') setRoom(prev => prev && prev.id === rid ? { ...prev, host_id: eu } : prev)
    }, () => {})
    bate()
    const iv = setInterval(bate, 60_000)
    return () => clearInterval(iv)
  }, [donoDaLigaAqui, room?.id, user?.id]) // eslint-disable-line react-hooks/exhaustive-deps
  // ⭐ o vice apertou "abrir como vice": o banco passou o comando → abre o pregão pelo caminho de sempre
  useEffect(() => {
    if (isHost && viceAbrirRef.current) { viceAbrirRef.current = false; void startOnline() }
  }, [isHost]) // eslint-disable-line react-hooks/exhaustive-deps
  async function abrirComoVice() {
    if (!room || !user) return
    setViceErro('')
    const { data, error } = await supabase.rpc('esc_liga_vice_abrir', { p_room: room.id })
    if (error || data !== 'ok') {
      setViceErro(data === 'dono_aqui' ? tr('👑 O dono está na sala (ou acabou de sair). Só ele abre — se ele saiu, espera 2 minutinhos.', '👑 The owner is in the room (or just left). Only they open — if they left, wait 2 minutes.')
        : data === 'rolando' ? tr('A partida já começou.', 'The match already started.')
        : data === 'nao_vice' ? tr('Você não é mais o vice desta liga.', 'You are no longer this league\'s vice.')
        : tr('Não deu agora. Tenta de novo.', 'Didn\'t work. Try again.'))
      return
    }
    viceAbrirRef.current = true
    setRoom(prev => prev && prev.id === room.id ? { ...prev, host_id: user.id } : prev)
    if (isHost) { viceAbrirRef.current = false; void startOnline() }
  }
  async function marcarVice(uid: string | null) {
    if (!room) return
    setViceErro('')
    const { data } = await supabase.rpc('esc_liga_vice', { p_room: room.id, p_vice: uid })
    if (data !== 'ok') { setViceErro(data === 'fora' ? tr('Essa pessoa precisa estar na sala.', 'That person needs to be in the room.') : tr('Só o dono escolhe o vice.', 'Only the owner picks the vice.')); return }
    setRoom(prev => prev && prev.id === room.id ? { ...prev, liga_vice: uid } : prev)
  }
  // ✏️ editor do card de "Minhas ligas" (edição POR FORA): guarda o id da liga
  // aberta pra edição e os 4 campos que dá pra mudar sem entrar na sala.
  const [cardEdit, setCardEdit] = useState<string | null>(null)
  // 🙋 06/11 — gente nova em liga já começada (mockup `scripts/mockups/liga-vaga.png`, *"perfeito pode fazer"*)
  type PedLiga = { id: string; user_id: string; nome: string | null; status: string; alvo_bot: number | null; alvo_uid: string | null; pago: boolean }
  type MeuPed = { id: string; room_id: string; code: string; nome_liga: string; status: string; room_status: string }
  type TimeLiga = { id: number; nome: string; humano: boolean; uid: string | null; pts: number }
  const [pedidosDono, setPedidosDono] = useState<Record<string, PedLiga[]>>({})
  const [meusPedidos, setMeusPedidos] = useState<MeuPed[]>([])
  const [pedOpen, setPedOpen] = useState<string | null>(null)
  const [aceitando, setAceitando] = useState<{ room: string; ped: PedLiga; times: TimeLiga[] | null; alvo: { bot?: number; uid?: string } | null } | null>(null)
  const [cardTam, setCardTam] = useState<10 | 20>(20)
  const [cardTurno, setCardTurno] = useState(false)
  const [cardProx20, setCardProx20] = useState(false) // 📏 já marcou 20 times pra próxima temporada
  const [cardPw, setCardPw] = useState('')   // 🔒 senha nova da liga (vazio = mantém)
  const [cardNome, setCardNome] = useState('')
  const [cardData, setCardData] = useState('')
  const [cardHora, setCardHora] = useState('')
  const [cardBots, setCardBots] = useState(false)
  const [ligaEditData, setLigaEditData] = useState('')
  const [ligaEditHora, setLigaEditHora] = useState('')
  // Mexe SÓ nos campos da liga dentro do game_state, sem reescrever o resto: o
  // estado da sala pode ser o JOGO INTEIRO, e sobrescrever seria perder tudo.
  // Por isso lê, junta e grava.
  // Salva pela FUNÇÃO do banco (`liga_patch`), não escrevendo na sala direto.
  // Motivo: o estado da sala é a PARTIDA INTEIRA e o online é host-autoritativo —
  // deixar mais gente escrever ali daria pra sobrescrever o jogo da galera no
  // meio. A função troca só o horário, as regras e a lista de adms, e confere na
  // entrada se quem chamou é o dono ou um adm.
  type LigaCampos = { ligaAt?: string; ligaRegras?: unknown; ligaAdmins?: string[]; ligaFechada?: boolean; roomName?: string; senhaNova?: string }
  // 📝 versão por ID: serve pra editar a liga DE FORA, direto no card de
  // "🏆 Minhas ligas", sem precisar entrar na sala (Diego 22/08: *"dps q ele entra
  // ele pode excluir claramente dentro e fora tb... Editar e etc"*).
  async function patchLigaId(id: string, campos: LigaCampos): Promise<boolean> {
    const { data, error } = await supabase.rpc('liga_patch', {
      p_room: id,
      p_at: campos.ligaAt ?? null,
      p_regras: (campos.ligaRegras ?? null) as never,
      p_admins: (campos.ligaAdmins ?? null) as never,
      p_fechada: campos.ligaFechada ?? null,
      p_nome: campos.roomName ?? null,
      // 🔒 vai o HASH, nunca a senha em texto — o banco não precisa saber a senha
      // de ninguém (mesma conta do `hashPw` usado na criação e na entrada).
      p_pw: campos.senhaNova?.trim() ? hashPw(campos.senhaNova.trim().toLowerCase()) : null,
    })
    if (error || data === false) { setRoomError(tr('Não deu pra salvar agora — tente de novo.', 'Couldn\'t save right now — try again.')); return false }
    return true
  }
  // 🔁 rótulo curto do modo da liga (chips da sala e aviso pros amigos)
  function rotuloModoLiga(gs: GS | undefined): string[] {
    const lance = (gs as GS & { envUnico?: boolean })?.envUnico ? tr('⚡ Envelope único', '⚡ Single envelope') : (gs as GS & { vice?: boolean })?.vice ? '🌴 Vice City' : gs?.pregaoAberto ? tr('🔨 Pregão aberto', '🔨 Open auction') : gs?.holandes ? `${MODO_EMOJI} ${tr(MODO_NOME.pt, MODO_NOME.en)}` : tr('✉️ Envelope', '✉️ Sealed bid')
    const tipo = gs?.clubes ? tipoPacote(gs as GS & { pacSelecao?: boolean; pacDecada?: boolean }) : tr('🃏 Jogador', '🃏 Player')
    const d: string = typeof gs?.deckSala === 'string' ? gs.deckSala : typeof gs?.deck === 'string' ? gs.deck : 'br'
    const deck = d === 'eu' ? tr('🌍 Europa', '🌍 Europe') : d === 'world' ? tr('🌎 Mundo', '🌎 World') : d === 'both' || d === 'todos' ? tr('♾️ Todos', '♾️ All') : tr('🇧🇷 Brasil', '🇧🇷 Brazil')
    return [lance, tipo, deck, nomeCopaLiga(copaDaLiga(gs))]
  }
  // 📺⚡ 05/11 (Diego: *"Liga Draft e Minhas Ligas — o cara também poderá escolher Campo 2D ou trocar pelo placar cinema DEPOIS de
  // criar a sala"*). Na sala de espera da liga o DONO grava o `campo2d` no MESMO lugar da criação (game_state da sala, lido de novo na
  // hora, igual ao tema) — vale na próxima largada. Com a temporada rolando, a troca é pelo botão do jogo (vale do próximo jogo).
  async function salva2DLiga(on: boolean) {
    if (!room || !mandaNaLiga || !troca2dConta) return
    if (on && !pode2d) return
    try {
      const { data } = await supabase.from('game_rooms').select('game_state').eq('id', room.id).maybeSingle()
      const gs = { ...((data?.game_state ?? {}) as Record<string, unknown>) }
      if (on) gs.campo2d = true; else delete gs.campo2d
      delete gs.campo2dProximo // (a escolha da espera é a que vale; marca de troca velha sai)
      const { error } = await supabase.from('game_rooms').update({ game_state: gs }).eq('id', room.id)
      if (error) { setRoomError(tr('Não deu pra trocar agora — tente de novo.', 'Couldn\'t switch right now — try again.')); return }
      setRoom(r => (r ? { ...r, game_state: { ...(r.game_state as GS), campo2d: on || undefined, campo2dProximo: undefined } as GS } : r))
    } catch { setRoomError(tr('Não deu pra trocar agora — tente de novo.', 'Couldn\'t switch right now — try again.')) }
  }
  // ⚡ TURNO ÚNICO (06/11): o DONO troca 38 × 19 rodadas na sala de espera da liga — grava no game_state (lido de novo na hora, igual
  // ao 2D) e vale na PRÓXIMA largada. Temporada já começada nunca muda de tamanho (o calendário dela já está montado).
  async function salvaTurnoLiga(on: boolean) {
    if (!room || !mandaNaLiga || !turnoOn) return
    try {
      const { data } = await supabase.from('game_rooms').select('game_state').eq('id', room.id).maybeSingle()
      const gs = { ...((data?.game_state ?? {}) as Record<string, unknown>) }
      if (on) gs.turnoUnico = true; else delete gs.turnoUnico
      const { error } = await supabase.from('game_rooms').update({ game_state: gs }).eq('id', room.id)
      if (error) { setRoomError(tr('Não deu pra trocar agora — tente de novo.', 'Couldn\'t switch right now — try again.')); return }
      setRoom(r => (r ? { ...r, game_state: { ...(r.game_state as GS), turnoUnico: on || undefined } as GS } : r))
    } catch { setRoomError(tr('Não deu pra trocar agora — tente de novo.', 'Couldn\'t switch right now — try again.')) }
  }
  // 🎨 o dono escolhe o tema da sala (só os da conta dele). Lê o game_state na hora pra não pisar em nada da sala.
  async function salvaTema(id: TemaSalaId | 'escudo-plano' | null) {
    if (!room || !isHost || !user) return
    if (id === 'escudo-plano' && (!canLiga || nbaSala)) return
    const novo = id === 'escudo-plano' ? temaEscudoDoAnfitriao(nameOf()) : id
    if (id && !novo) return
    try {
      const { data, error } = await supabase.rpc('esc_troca_tema_espera', { p_sala: room.id, p_tema: novo })
      if (error || data !== true) {
        setRoomError(tr('Não deu pra trocar o tema agora — tente de novo.', 'Couldn\'t change the theme right now — try again.'))
        return
      }
      setRoom(r => r?.id === room.id ? { ...r, game_state: { ...(r.game_state as GS), tema: novo ?? undefined } as GS } : r)
      lobbyChanRef.current?.send({ type: 'broadcast', event: 'tema', payload: { tema: novo } })
    } catch { setRoomError(tr('Não deu pra trocar o tema agora — tente de novo.', 'Couldn\'t change the theme right now — try again.')) }
  }
  function nomeCopaLiga(c: CopaLiga): string {
    const reg = regionalId(c)
    if (reg) return `${tr('Liga +', 'League +')} ${getLang() === 'en' ? COPAS_REGIONAIS[reg].nomeEn : COPAS_REGIONAIS[reg].nome}`
    return ({ liga_champsala: tr('⭐ Liga + Champions', '⭐ League + Champions'), liga_mundialsala: tr('🌍 Liga + Super Mundial', '🌍 League + Super Club World Cup'), liga_copa: tr('🏆 Liga + Copa dos 8', '🏆 League + Cup of 8'), liga_liberta: tr('🌎 Liga + Liberta', '🌎 League + Liberta'), champions: tr('⭐ Só Champions', '⭐ Champions only'), relampago: tr('⚡ Relâmpago', '⚡ Lightning'), liga_mundo: tr('🌐 Liga + Copa do Mundo', '🌐 League + World Cup'), liga_euro: tr('🇪🇺 Liga + Eurocopa', '🇪🇺 League + Euro'), liga_america: tr('🌎 Liga + Copa América', '🌎 League + Copa América'), liga_libsala: tr('🏆 Liga + Libertadores', '🏆 League + Libertadores'), liga: tr('📊 Só liga', '📊 League only') } as Record<string, string>)[c] ?? ''
  }
  async function salvaModoLiga() {
    if (!room || !modoEdit) return
    const antes = rotuloModoLiga(room.game_state as GS).join(' · ')
    // 🏆 19/11: a função do banco (`esc_liga_modo2`) ainda não conhece a Libertadores de clubes reais — avisa o porquê em vez de
    // mandar e receber um "não deu" mudo. Pendência anotada em docs/pendencias.md (precisa de SQL novo, com o OK do Diego).
    if (modoEdit.copa === 'liga_champsala' || copaDaLiga(room.game_state as GS) === 'liga_champsala') { // ⭐ 26/11: igual ao Super Mundial da sala, o servidor ainda não conhece
      setRoomError(tr('⭐ Com a Liga + Champions, o modo desta liga ainda não troca por aqui. Pra jogar outra competição, crie uma sala nova.', '⭐ With League + Champions, this league\'s mode can\'t be changed here yet. To play another competition, create a new room.'))
      return
    }
    if (modoEdit.copa === 'liga_mundialsala' || copaDaLiga(room.game_state as GS) === 'liga_mundialsala') { // 🌍 26/11: igual à Liberta da sala, o servidor ainda não conhece
      setRoomError(tr('🌍 Com a Liga + Super Mundial, o modo desta liga ainda não troca por aqui. Pra jogar outra competição, crie uma sala nova.', '🌍 With League + Super Club World Cup, this league\'s mode can\'t be changed here yet. To play another competition, create a new room.'))
      return
    }
    if (modoEdit.copa === 'liga_libsala') {
      setRoomError(copaDaLiga(room.game_state as GS) === 'liga_libsala'
        ? tr('🏆 Com a Liga + Libertadores, o modo desta liga ainda não troca por aqui (falta um ajuste no servidor). Pra mudar o resto, escolha antes outra competição em "Depois da liga".', '🏆 With League + Libertadores, this league\'s mode can\'t be changed here yet (a server tweak is pending). To change the rest, first pick another competition under "After the league".')
        : tr('🏆 Liga + Libertadores ainda não troca por aqui (falta um ajuste no servidor). Pra jogar com ela agora, crie uma sala nova escolhendo "🏆 Liga + Libertadores".', '🏆 League + Libertadores can\'t be switched here yet (a server tweak is pending). To play it now, create a new room picking "🏆 League + Libertadores".'))
      return
    }
    setLoading(true); setRoomError('')
    const { data, error } = await supabase.rpc('esc_liga_modo2', { p_room: room.id, p_lance: modoEdit.lance, p_clubes: modoEdit.clubes, p_deck: modoEdit.deck, p_copa: modoEdit.copa })
    setLoading(false)
    const r = error ? 'erro' : String(data ?? 'erro')
    if (r !== 'ok') {
      setRoomError(r === 'rolando' ? tr('⏳ A partida está rolando — o modo só muda na sala de espera, entre uma temporada e outra.', '⏳ The match is running — the mode only changes in the waiting room, between seasons.')
        : r === 'dono' ? tr('Só o dono da liga troca o modo.', 'Only the league owner can change the mode.')
        : tr('Não deu pra salvar agora — tente de novo.', 'Couldn\'t save right now — try again.'))
      return
    }
    const deckSala = modoEdit.clubes ? 'todos' : modoEdit.deck
    const reg = regionalId(modoEdit.copa)
    // o MESMO formato que o banco gravou (Mundo e regionais = copaMode 'liga' + a marca; null = a marca saiu)
    const campos = { holandes: modoEdit.lance === 'tocaia', pregaoAberto: modoEdit.lance === 'pregao', clubes: modoEdit.clubes, deckSala,
      copaMode: modoEdit.copa === 'liga_mundo' || modoEdit.copa === 'liga_euro' || modoEdit.copa === 'liga_america' || reg ? 'liga' : modoEdit.copa, mundoNaLiga: modoEdit.copa === 'liga_mundo' || modoEdit.copa === 'liga_euro' || modoEdit.copa === 'liga_america' ? true : null,
      euroNaLiga: modoEdit.copa === 'liga_euro' ? 24 : modoEdit.copa === 'liga_america' ? 16 : null, regionalNaLiga: reg ?? null }
    const novo = { ...(room.game_state as GS), ...campos, mundoNaLiga: campos.mundoNaLiga ?? undefined, euroNaLiga: campos.euroNaLiga ?? undefined, regionalNaLiga: campos.regionalNaLiga ?? undefined } as GS
    const depois = rotuloModoLiga(novo).join(' · ')
    setRoom(rm => (rm ? { ...rm, game_state: novo } : rm))
    // um aviso só, na hora da troca (nada periódico no canal)
    if (antes !== depois) lobbyChanRef.current?.send({ type: 'broadcast', event: 'liga_modo', payload: { ...campos, antes, depois } })
    setModoEdit(null)
  }
  // 📜💰 05/11: regras/prêmio da Liga Draft (função própria no banco, `liga_patch_draft`; só o dono)
  async function patchDraftLiga(c: { regras?: RegrasDraft; premios?: number[] | null }) {
    if (!room) return
    const args: Record<string, unknown> = { p_room: room.id }
    if (c.regras) args.p_regras = c.regras
    if (c.premios === null) args.p_premios_padrao = true
    else if (c.premios) args.p_premios = c.premios
    const { data, error } = await supabase.rpc('liga_patch_draft', args)
    if (error || data !== true) { setRoomError(tr('Não consegui salvar as regras da liga agora. Tenta de novo.', 'Couldn\'t save the league rules right now. Try again.')); return }
    setRoom(r => (r ? { ...r, game_state: { ...(r.game_state as GS), ...(c.regras ? { draftRegras: c.regras } : {}), ...(c.premios !== undefined ? { draftPremios: c.premios } : {}) } as GS } : r))
  }
  async function patchLiga(campos: LigaCampos) {
    if (!room) return
    if (!await patchLigaId(room.id, campos)) return
    setRoom(r => (r ? { ...r, game_state: { ...(r.game_state as GS), ...campos } as GS } : r))
    fetchMyLigas()
  }
  // 🗑️ excluir a liga — o MESMO caminho por dentro e por fora, pra não existirem
  // duas regras diferentes pra mesma coisa. Só o DONO exclui (adm ajuda a tocar,
  // não desfaz o que é do outro), e sempre com o aviso do que se perde.
  async function excluirLigaId(id: string, nome: string, souDono: boolean): Promise<boolean> {
    if (!souDono) { setRoomError(tr('Só quem criou a liga pode excluir.', 'Only the league creator can delete it.')); return false }
    if (!window.confirm(getLang() === 'en' ? `Delete the league "${nome}"?\n\nThe room and its TROPHY ROOM disappear for everyone. This cannot be undone.` : `Excluir a liga "${nome}"?\n\nA sala e a SALA DE TROFÉUS dela somem pra todo mundo. Não dá pra desfazer.`)) return false
    await supabase.from('room_players').delete().eq('room_id', id).then(() => {}, () => {})
    await supabase.from('game_rooms').delete().eq('id', id).then(() => {}, () => {})
    fetchMyLigas()
    return true
  }
  async function excluirLiga() {
    if (!room || !user) return
    const nome = (room.game_state as GS)?.roomName ?? room.code
    if (!await excluirLigaId(room.id, nome, (room.liga_dono ?? room.host_id) === user.id)) return
    clearSavedRoom(); setRoom(null); setPlayers([]); setPhase('menu')
  }

  const quandoLiga = (iso?: string): { txt: string; cor: string } => {
    if (!iso) return { txt: 'sem horário marcado', cor: 'rgba(12,12,12,.5)' }
    const d = new Date(iso)
    if (isNaN(d.getTime())) return { txt: 'sem horário marcado', cor: 'rgba(12,12,12,.5)' }
    const DIA = ['DOM', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB']
    const hora = d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
    const base = `${DIA[d.getDay()]}, ${d.getDate()}/${d.getMonth() + 1} · ${hora}`
    const hoje = new Date(); hoje.setHours(0, 0, 0, 0)
    const alvo = new Date(d); alvo.setHours(0, 0, 0, 0)
    const dias = Math.round((alvo.getTime() - hoje.getTime()) / 864e5)
    if (dias < 0) return { txt: `${base} · já passou`, cor: '#B23B2E' }
    if (dias === 0) return { txt: `${base} · É HOJE`, cor: '#B23B2E' }
    if (dias === 1) return { txt: `${base} · amanhã`, cor: GREEN }
    return { txt: `${base} · faltam ${dias} dias`, cor: GREEN }
  }

  // 🏆 MINHAS LIGAS: as salas de liga onde EU estou — como dono ou como convidado.
  // Precisa de lista PRÓPRIA porque a lista de salas abertas só mostra sala mexida
  // nas últimas 6 horas: uma liga marcada pra sábado sumiria antes da hora. Aqui a
  // busca é por PARTICIPAÇÃO, não por "sala recente", então ela fica de pé o tempo
  // todo — que é justamente o ponto da liga.
  async function fetchMyLigas() {
    if (!user) { setMyLigas([]); return }
    const sel = 'id, code, host_id, liga_dono, max_players, status, updated_at, gname:game_state->>roomName, gmode:game_state->>mode, gtag:game_state->>__game, gat:game_state->>ligaAt, gliga:game_state->>ligaFechada, gseason:game_state->>seasonNo, gtam:game_state->>tamanhoLiga, gturno:game_state->>turnoUnico, gdraft:game_state->>ligaDraft'
    const { data: mine } = await supabase.from('room_players').select('room_id').eq('user_id', user.id)
    const memberIds = [...new Set(((mine ?? []) as { room_id: string }[]).map(r => r.room_id))]
    const [hosted, member] = await Promise.all([
      supabase.from('game_rooms').select(sel).or(`host_id.eq.${user.id},liga_dono.eq.${user.id}`).eq('game_state->>mode', 'liga').limit(30), // ⭐ com o vice no comando, o dono continua achando a liga dele
      memberIds.length ? supabase.from('game_rooms').select(sel).in('id', memberIds).eq('game_state->>mode', 'liga').limit(30) : Promise.resolve({ data: [] }),
    ])
    type SlimLiga = { id: string; code: string; host_id: string; liga_dono?: string | null; max_players: number; status: string; updated_at?: string; gname: string | null; gmode: string | null; gtag: string | null; gat: string | null; gliga: string | null; gseason?: string | null; gtam?: string | null; gturno?: string | null; gdraft?: string | null }
    const seen = new Set<string>(); const rooms: RoomInfo[] = []
    for (const r of [...((hosted.data ?? []) as unknown as SlimLiga[]), ...((member.data ?? []) as unknown as SlimLiga[])]) {
      if (seen.has(r.id) || r.gtag !== tagAtual()) continue
      seen.add(r.id)
      rooms.push({ id: r.id, code: r.code, host_id: r.host_id, liga_dono: r.liga_dono ?? null, max_players: r.max_players, status: r.status, updated_at: r.updated_at,
        game_state: { __game: tagAtual(), roomName: r.gname ?? undefined, mode: 'liga', ligaAt: r.gat ?? undefined, ligaFechada: r.gliga === 'true' || undefined, ...(r.gseason != null ? { seasonNo: Number(r.gseason) } : {}), ...(r.gtam === '10' ? { tamanhoLiga: 10 } : {}), ...(r.gturno === 'true' ? { turnoUnico: true } : {}), ...(r.gdraft === 'true' ? { ligaDraft: true } : {}) } as GS })
    }
    // a próxima da agenda primeiro (liga sem horário vai pro fim)
    rooms.sort((a, b) => ((a.game_state as GS).ligaAt ?? '9') .localeCompare((b.game_state as GS).ligaAt ?? '9'))
    const contagem: Record<string, number> = {}
    if (rooms.length) {
      const { data: pls } = await supabase.from('room_players').select('room_id').in('room_id', rooms.map(r => r.id))
      for (const pl of (pls ?? []) as { room_id: string }[]) contagem[pl.room_id] = (contagem[pl.room_id] ?? 0) + 1
    }
    setMyLigas(rooms.map(r => ({ ...r, count: contagem[r.id] ?? 0 })))
    // 🙋 pedidos: os que chegaram nas MINHAS ligas (só o dono lê) e os que EU fiz
    const minhasComoDono = rooms.filter(r => (r.liga_dono ?? r.host_id) === user.id)
    const lidos = await Promise.all(minhasComoDono.map(async r => {
      try { const { data } = await supabase.rpc('esc_liga_pedidos_dono2', { p_room: r.id }); return [r.id, (data ?? []) as PedLiga[]] as const } catch { return [r.id, [] as PedLiga[]] as const }
    }))
    setPedidosDono(Object.fromEntries(lidos))
    try { const { data } = await supabase.rpc('esc_liga_meus_pedidos'); setMeusPedidos(((data ?? []) as MeuPed[]).filter(p => p.status !== 'recusado' && !rooms.some(r => r.id === p.room_id))) } catch { /* sem pedidos */ }
  }
  // 🙋 pedir vaga numa liga já começada (só quem tem plano; o banco confere de novo)
  async function pedirLiga(r: RoomInfo) {
    if (!user) return
    if (direitosLiga != null && !canLiga) { setRoomError(tr('🔒 Essa liga já começou: só quem tem plano pode pedir convite pra entrar (a partir do ⭐ Craque Salas). Antes de a liga começar, na sala de espera, entra todo mundo de graça.', '🔒 This league already started: only players with a plan can request an invite (from ⭐ Craque Salas up). Before a league starts, in the waiting room, anyone joins for free.')); return }
    const { data, error } = await supabase.rpc('esc_liga_pedir', { p_room: r.id, p_nome: nameOf() })
    const res = error ? 'erro' : String(data ?? 'erro')
    if (res === 'plano') { setRoomError(tr('🔒 Essa liga já começou: só quem tem plano pode pedir convite pra entrar (a partir do ⭐ Craque Salas).', '🔒 This league already started: only players with a plan can request an invite (from ⭐ Craque Salas up).')); return }
    if (res === 'ja') { setRoomError(tr('Você já é dessa liga — ela está em "🏆 Suas ligas".', 'You are already in that league — it is in "🏆 Your leagues".')); return }
    if (res === 'aceito') {
      // ✅ 06/11: o dono já aceitou — entra na FILA da sala (o banco deixa: pedido aceito) e o dono te põe no time escolhido na
      // próxima virada da temporada (`LIGA_ENTRADAS`). Até lá, a partida não é sua: o VOLTAR avisa que falta a virada.
      const ocup = new Set(((await supabase.from('room_players').select('player_index').eq('room_id', r.id)).data ?? []).map(x => (x as { player_index: number }).player_index))
      let idx = 40; while (ocup.has(idx)) idx++
      const { error: e2 } = await supabase.from('room_players').insert({ room_id: r.id, user_id: user.id, player_index: idx, manager_name: nameOf(), is_ready: true })
      if (e2 && !/duplicate|unique/i.test(e2.message)) { setRoomError(tr('Não consegui entrar na fila agora. Tenta de novo.', 'Couldn\'t join the queue right now. Try again.')); return }
      setRoomError(tr('✅ Você foi aceito! Entra na virada da temporada, com o seu nome, no time que o dono escolheu. A liga já está em "🏆 Suas ligas".', '✅ You were accepted! You join at the season change, with your name, on the team the owner picked. The league is in "🏆 Your leagues".'))
      void fetchMyLigas(); return
    }
    if (res !== 'ok') { setRoomError(tr('Não consegui mandar o pedido agora. Tenta de novo.', 'Couldn\'t send the request right now. Try again.')); return }
    setRoomError(tr('🙋 Pedido enviado! Quando o dono aceitar, a liga aparece em "🏆 Suas ligas" e você entra na próxima temporada.', '🙋 Request sent! Once the owner accepts, the league shows up in "🏆 Your leagues" and you join next season.'))
    void fetchMyLigas()
  }
  async function abreAceite(room: string, ped: PedLiga) {
    setAceitando({ room, ped, times: null, alvo: null })
    try {
      const { data } = await supabase.rpc('esc_liga_times', { p_room: room })
      // 🚫 26/11 (Diego): removido que volta por convite entra num time NOVO — o que era dele some da lista (o banco também barra)
      const rem = (await supabase.rpc('esc_liga_removidos_dono', { p_room: room }).then(r => r.data, () => null)) as Record<string, number> | null
      const ant = rem?.[ped.user_id]
      const times = ((data ?? []) as TimeLiga[]).filter(x => typeof ant !== 'number' || x.id !== ant)
      setAceitando(a => (a && a.ped.id === ped.id ? { ...a, times } : a))
    } catch { setAceitando(a => (a ? { ...a, times: [] } : a)) }
  }
  async function respondePedido(ped: PedLiga, aceitar: boolean, alvo?: { bot?: number; uid?: string }) {
    const { data, error } = await supabase.rpc('esc_liga_responder', { p_id: ped.id, p_aceitar: aceitar, p_bot: alvo?.bot ?? null, p_uid: alvo?.uid ?? null })
    const res = error ? 'erro' : String(data ?? 'erro')
    if (res === 'plano') { setRoomError(tr('Essa pessoa não tem plano: ela não pode entrar numa liga que já começou.', 'This person has no plan: they cannot join a league that already started.')); return }
    if (res === 'antigo') { setRoomError(tr('🚫 Esse era o time dele antes de ser removido — quem volta entra num time NOVO. Escolha outro.', '🚫 That was their team before being removed — whoever comes back joins a NEW team. Pick another.')); return }
    if (res !== 'ok') { setRoomError(tr('Não consegui salvar agora. Tenta de novo.', 'Couldn\'t save right now. Try again.')); return }
    setAceitando(null); setRoomError('')
    void fetchMyLigas()
  }
  // 📏📅 formato da PRÓXIMA temporada (o banco só aceita com a liga parada; se ela está na tela do fim, reabre a espera antes)
  async function salvaFormato(r: RoomInfo, tam: 10 | 20, turno: boolean): Promise<boolean> {
    const gsR = r.game_state as GS & { tamanhoLiga?: number; turnoUnico?: boolean }
    if ((gsR?.tamanhoLiga === 10 ? 10 : 20) === tam && !!gsR?.turnoUnico === (turno && tam === 20)) return true
    // 📏📅 06/11: liga começada não reabre — o banco guarda o formato e o dono aplica na VIRADA de dentro do jogo
    const { data, error } = await supabase.rpc('esc_liga_formato', { p_room: r.id, p_tamanho: tam, p_turno_unico: turno })
    const res = error ? 'erro' : String(data ?? 'erro')
    if (res === 'encolhe') { setRoomError(tr('De 20 times não dá pra voltar pra 10 (teria que tirar times da liga).', 'A 20-team league cannot go back to 10 (teams would have to be removed).')); return false }
    if (res === 'rolando') { setRoomError(tr('⏳ Times e rodadas só mudam entre uma temporada e outra.', '⏳ Teams and rounds only change between seasons.')); return false }
    if (res !== 'ok') { setRoomError(tr('Não consegui salvar agora. Tenta de novo.', 'Couldn\'t save right now. Try again.')); return false }
    if (r.status === 'started') setRoomError(tr(`✅ Salvo! Vale a partir da PRÓXIMA temporada: ${tam} times · ${turno && tam === 20 ? '19 rodadas (só ida)' : `${(tam - 1) * 2} rodadas`}.`, `✅ Saved! Applies from NEXT season: ${tam} teams · ${turno && tam === 20 ? '19 rounds (single)' : `${(tam - 1) * 2} rounds`}.`))
    return true
  }

  async function fetchMyCareers() {
    if (!user) return
    const isCareer = (r: RoomInfo) => r.game_state?.__game === tagAtual() && (r.game_state?.mode === 'carreira' || (r.game_state as GS & { careerOnline?: boolean })?.careerOnline)
    // 🪶 LISTA MAGRA (03/08): carreiras têm o MAIOR game_state do jogo — a lista
    // só precisa de nome/temporada/tipo. O estado completo é buscado na hora de
    // retomar (triggerStart refetcha), com trava pra nunca começar do zero.
    const sel = 'id, code, host_id, max_players, status, updated_at, gname:game_state->>roomName, gmode:game_state->>mode, gcareer:game_state->>careerOnline, gseason:game_state->>seasonNo, gtag:game_state->>__game'
    const { data: mine } = await supabase.from('room_players').select('room_id').eq('user_id', user.id)
    const memberIds = [...new Set(((mine ?? []) as { room_id: string }[]).map(r => r.room_id))]
    // inclui também a sala salva NO APARELHO (por id) — é assim que o banner do
    // topo acha a sala do HOST mesmo quando ele não tem vaga em room_players.
    const savedId = loadSavedRoom()
    const [hostedRes, memberRes, savedRes] = await Promise.all([
      supabase.from('game_rooms').select(sel).eq('host_id', user.id).eq('status', 'started').limit(30),
      memberIds.length ? supabase.from('game_rooms').select(sel).in('id', memberIds).eq('status', 'started').limit(30) : Promise.resolve({ data: [] as RoomInfo[] }),
      savedId ? supabase.from('game_rooms').select(sel).eq('id', savedId).eq('status', 'started').limit(1) : Promise.resolve({ data: [] as RoomInfo[] }),
    ])
    type SlimCareer = { id: string; code: string; host_id: string; max_players: number; status: string; updated_at?: string; gname: string | null; gmode: string | null; gcareer: string | null; gseason: string | null; gtag: string | null }
    const inflate = (r: SlimCareer): RoomInfo => ({ id: r.id, code: r.code, host_id: r.host_id, max_players: r.max_players, status: r.status, updated_at: r.updated_at,
      game_state: { __game: r.gtag ?? undefined, roomName: r.gname ?? undefined, mode: (r.gmode ?? undefined) as GS['mode'], careerOnline: r.gcareer === 'true' || undefined, seasonNo: r.gseason != null ? Number(r.gseason) : undefined } as GS })
    const seen = new Set<string>(); const rooms: RoomInfo[] = []
    for (const raw of [...((hostedRes.data ?? []) as unknown as SlimCareer[]), ...((memberRes.data ?? []) as unknown as SlimCareer[]), ...((savedRes.data ?? []) as unknown as SlimCareer[])]) {
      const r = inflate(raw)
      if (seen.has(r.id) || !isCareer(r)) continue
      seen.add(r.id); rooms.push(r)
    }
    rooms.sort((a, b) => (b.updated_at ?? '').localeCompare(a.updated_at ?? ''))
    // quantos técnicos tem em cada save — o aviso de apagar precisa dizer se
    // você vai levar a carreira de mais alguém junto.
    const contagem: Record<string, number> = {}
    if (rooms.length) {
      const { data: pls } = await supabase.from('room_players').select('room_id').in('room_id', rooms.map(r => r.id))
      for (const p of (pls ?? []) as { room_id: string }[]) contagem[p.room_id] = (contagem[p.room_id] ?? 0) + 1
    }
    setMyCareers(rooms.map(r => ({ ...r, count: contagem[r.id] ?? 0 })))
  }
  // 🗑️ APAGAR uma carreira da lista "Minhas carreiras". Só o HOST apaga de
  // verdade (a carreira é a sala dele); quem é convidado apenas SAI da sala e o
  // save continua vivo pros outros. Some coisa do banco, então o aviso é claro e
  // diz quantos técnicos vão perder o save junto.
  async function apagarCarreira(r: OpenRoom) {
    if (!user) return
    const nome = (r.game_state as GS)?.roomName ?? r.code
    const souHost = r.host_id === user.id
    if (!souHost) {
      if (!window.confirm(getLang() === 'en' ? `Leave the career "${nome}"?\n\nIt disappears from your list, but stays valid for the other managers.` : `Sair da carreira "${nome}"?\n\nEla some da sua lista, mas continua valendo pros outros técnicos.`)) return
      await supabase.from('room_players').delete().eq('room_id', r.id).eq('user_id', user.id)
      dismissRoom(r.id); if (loadSavedRoom() === r.id) clearSavedRoom()
      fetchMyCareers(); return
    }
    const outros = Math.max(0, (r.count ?? 1) - 1)
    const aviso = getLang() === 'en'
      ? `Delete the career "${nome}" (season ${(r.game_state as GS & { seasonNo?: number })?.seasonNo ?? 1}) FOREVER?\n\n`
        + (outros > 0 ? `⚠️ There ${outros === 1 ? 'is' : 'are'} ${outros} more ${outros === 1 ? 'manager' : 'managers'} in this career — ${outros === 1 ? 'they lose' : 'they lose'} the save too.\n\n` : '')
        + 'This CANNOT be undone.'
      : `Apagar a carreira "${nome}" (temporada ${(r.game_state as GS & { seasonNo?: number })?.seasonNo ?? 1}) PRA SEMPRE?\n\n`
        + (outros > 0 ? `⚠️ Tem mais ${outros} ${outros === 1 ? 'técnico' : 'técnicos'} nessa carreira — ${outros === 1 ? 'ele perde' : 'eles perdem'} o save junto.\n\n` : '')
        + 'Isso NÃO tem volta.'
    if (!window.confirm(aviso)) return
    const e1 = (await supabase.from('room_players').delete().eq('room_id', r.id)).error
    const e2 = (await supabase.from('game_rooms').delete().eq('id', r.id)).error
    if (e1 || e2) { setRoomError(`${tr('Não consegui apagar', 'Couldn\'t delete')}: ${(e2 ?? e1)?.message}`); return }
    dismissRoom(r.id); if (loadSavedRoom() === r.id) clearSavedRoom()
    fetchMyCareers(); fetchMyLigas()
  }

  // abrir um save: HOST vê o painel de retomada (3 opções); PARTICIPANTE volta
  // direto pra sala (só o host inicia/conduz — ele espera o host retomar).
  function resumeCareer(rd: OpenRoom) {
    setRoomError('')
    if (rd.host_id === user?.id) { setResumingCareer(rd); return }
    ;(async () => {
      setLoading(true)
      saveRoom(rd.id)
      const ok = await triggerStart(rd)
      if (!ok) { setLoading(false); setRoomError(tr('A carreira ainda não foi retomada pelo host. Peça pra ele continuar o save.', 'The host hasn\'t resumed the career yet. Ask them to continue the save.')) }
    })()
  }
  // continuar de verdade: reentra na sala (o host já está no room_players) e retoma.
  // quem não voltou joga como CPU (a temporada é simulada) e pode voltar depois.
  async function doContinueCareer() {
    const rd = resumingCareer
    if (!user || !rd) return
    setLoading(true); setRoomError('')
    saveRoom(rd.id)
    const ok = await triggerStart(rd)
    if (!ok) { setLoading(false); setRoomError(tr('Não consegui abrir a carreira agora. Tente de novo.', 'Couldn\'t open the career right now. Try again.')); return }
    setResumingCareer(null)
  }
  // EXCLUIR de vez: o time do amigo vira CPU comum (não pode mais reassumir).
  async function excludeFromCareer(rd: OpenRoom, teamName: string) {
    if (!user) return
    if (!window.confirm(getLang() === 'en' ? `Remove ${teamName} for good? The team becomes CPU and your friend won't be able to take it back.` : `Excluir ${teamName} de vez? O time vira CPU e o amigo não poderá reassumir.`)) return
    const gs = rd.game_state as GS
    const mgrs = (gs.managers ?? []).map(m => m.teamName === teamName ? { ...m, isHuman: false } : m)
    await supabase.from('game_rooms').update({ game_state: { ...gs, managers: mgrs } }).eq('id', rd.id)
    await supabase.from('room_players').delete().eq('room_id', rd.id).eq('manager_name', teamName)
    const next = { ...rd, game_state: { ...gs, managers: mgrs } }
    setResumingCareer(next)
    setMyCareers(cs => cs.map(c => c.id === rd.id ? next : c))
  }

  // entra numa sala já carregada (por código ou pela lista de salas abertas)
  async function enterRoom(rd: RoomInfo, pw?: string, aceito = false) {
    if (!user) return
    // 📋 1 LIGA POR VEZ PRA QUEM NÃO TEM PLANO (05/11, Diego). São DUAS contas separadas: 1 Liga Draft + 1 liga do Minhas Ligas
    // (*"ele pode estar no Minhas Ligas de alguém e no Liga Draft de alguém, de graça"*). Tentou entrar numa 2ª do MESMO tipo → aviso
    // pedindo pra sair da primeira (sim/não). Só vale com os direitos JÁ lidos do banco (na dúvida, deixa entrar), só pra liga
    // NOVA (quem já tem vaga, ou é o dono, volta normal). A liga da qual ele sairia é uma em que ele é CONVIDADO, e sair é o mesmo
    // "sair" de sempre do convidado: apaga só a vaga dele em `room_players`.
    if (AVISO_TROCA_LIGA && rd.game_state?.mode === 'liga' && direitosLiga != null && !canLiga && (rd.liga_dono ?? rd.host_id) !== user.id) {
      const gsA = rd.game_state as GS & { minhaLigaDraft?: boolean; ligaDraft?: boolean }
      const ehDraftAlvo = !!(gsA?.minhaLigaDraft || gsA?.ligaDraft)
      const { data: minhas } = await supabase.from('room_players').select('room_id').eq('user_id', user.id)
      const ids = [...new Set(((minhas ?? []) as { room_id: string }[]).map(r => r.room_id))]
      if (!ids.includes(rd.id) && ids.length) {
        const { data: outras } = await supabase.from('game_rooms').select('id, code, host_id, liga_dono, nome:game_state->>roomName, draft:game_state->>minhaLigaDraft, draft2:game_state->>ligaDraft, modo:game_state->>mode').in('id', ids)
        const outra = ((outras ?? []) as { id: string; code: string; host_id: string; liga_dono?: string | null; nome: string | null; draft: string | null; draft2: string | null; modo: string | null }[])
          .find(o => o.id !== rd.id && o.modo === 'liga' && (o.draft === 'true' || o.draft2 === 'true') === ehDraftAlvo && (o.liga_dono ?? o.host_id) !== user.id)
        if (outra) { setLoading(false); setTrocaDraft({ alvo: rd, pw, draft: ehDraftAlvo, sair: { id: outra.id, nome: outra.nome || outra.code } }); return }
      }
    }
    const co2SalaAlvo = (rd.game_state?.mode as string | undefined) === 'carreira2' ? (rd.game_state as GS & { co2Sala?: string }).co2Sala : undefined
    if (co2SalaAlvo && rd.host_id !== user.id) {
      const { data: jaAqui } = await supabase.from('room_players').select('room_id').eq('room_id', rd.id).eq('user_id', user.id).maybeSingle()
      if (!jaAqui) {
        const pode = await co2PodeEntrar(co2SalaAlvo)
        if (!pode.ok) { setLoading(false); setPwModal(null); setRoomError(""); setCo2Barrado({ alvo: rd, pw, outras: pode.outras }); return }
      }
    }
    if (rd.game_state?.__game !== tagAtual()) { setRoomError(tr('Essa sala é de outro jogo.', 'That room belongs to another game.')); setLoading(false); return }
    // carreira online em teste: só os e-mails liberados entram
    if ((rd.game_state?.mode === 'carreira' || (rd.game_state as GS & { careerOnline?: boolean })?.careerOnline) && !canCareer) {
      setRoomError(tr('Esse modo (Carreira Online) ainda está em teste fechado.', 'That mode (Online Career) is still in closed testing.')); setLoading(false); return
    }
    // 🃏 BAFO em construção: a trava é aqui, no FUNIL de entrada (enterRoom é por
    // onde passa TUDO — lista, código e link do zap). Esconder da lista não basta:
    // com o código na mão qualquer um entraria numa sala que vale carta de verdade.
    // 🏆 LIGA FECHADA — a trava do Diego, e ela é NA ENTRADA, não só na lista:
    // *"todos têm que ser Lenda ou batismo, ninguém consegue ver a sala se não
    // for"*. Tirar a liga da lista pública não bastava — quem recebesse o código
    // ou o link entrava assim mesmo. Aqui fecha pra valer.
    // (Todo batismo já nasce tier ouro pela regra de 17/08, então a conta é uma
    // só. E CRIAR liga continua preso à conta do Diego, em `sport.ts`.)
    if (LIGA_SO_LENDA_ENTRA && rd.game_state?.mode === 'liga' && myApoioPerk()?.tier !== 'ouro') {
      setRoomError(tr('Essa é uma 🏆 Liga da Turma — só entra quem é 👑 Lenda ou dono de clube batizado.', 'That is a 🏆 Crew League — only 👑 Legends or owners of a named club get in.')); setLoading(false); return
    }
    if (rd.game_state?.mode === 'elenco' && !salaElenco) {
      setRoomError(tr('Essa sala é do 🃏 Bafo, um modo novo ainda em construção — em breve libera pra todo mundo.', 'That is a 🃏 Bafo room, a new mode still under construction — it opens to everyone soon.')); setLoading(false); return
    }
    // 🃏 21/11: sem cartas que fechem um time não ENTRA em sala de Bafo esperando (antes entrava e ficava "só assiste").
    // Sala já começada segue o caminho de sempre (quem é da sala volta). Na dúvida (leitura falhou) deixa passar.
    if (rd.game_state?.mode === 'elenco' && rd.status !== 'started' && user?.id) {
      const apto = await carregaColecao(user.id).then(c => podeJogarBafo(c, NEED_BAFO), () => true)
      if (!apto) { setBafoBarrado('entrar'); setPwModal(null); setLoading(false); return }
    }
    // 🌍 mesma trava do Bafo pra Copa do Mundo online: esconder da lista não
    // basta, porque o código e o link do zap entram por aqui do mesmo jeito.
    if (rd.game_state?.mode === 'mundo' && !mundoOn) {
      setRoomError(tr('Essa sala é da 🌐 Copa do Mundo online, um modo novo ainda em construção — em breve libera pra todo mundo.', 'That is an online 🌐 World Cup room, a new mode still under construction — it opens to everyone soon.')); setLoading(false); return
    }
    if (rd.status === 'started') {
      const { data: mySlot } = await supabase.from('room_players').select('*').eq('room_id', rd.id).eq('user_id', user.id).maybeSingle()
      // 🏆 CONVIDADO NOVO NUMA LIGA TRANCADA (31/08). A liga fica `started` depois
      // da primeira partida e não voltava mais — quem chegava pelo convite lia
      // "você não está nessa sala", sem nenhuma pista do que fazer.
      // ⚠️ A 1ª tentativa mandava o convidado PEDIR pro dono destrancar. Não
      // resolveu, e o Diego voltou no mesmo dia: *"o convite tinha aparecido…
      // porém o pessoal não tava conseguindo entrar"*. O motivo é bobo e é o de
      // sempre: o DONO nunca vê o problema — ele tem vaga na sala, então abrir a
      // liga o joga direto na partida guardada. Quem bate na porta é o amigo, e
      // ele dependia de um botão que o dono não sabia que existia.
      // Agora o próprio convidado destranca (a função do banco só destranca liga
      // PARADA, nunca partida viva nem temporada no meio) e segue pro fluxo
      // normal — onde ainda vai precisar da SENHA pra entrar de verdade.
      // 🪑 QUEM TEM TIME GUARDADO VOLTA PRO PRÓPRIO TIME (04/11, Liga Draft 1VMFFJ do Diego: temporada 5, rodada 7, e a lista de
      // vagas da sala ficou VAZIA — até a do dono. Aí o "voltar" tratava o técnico da liga como convidado NOVO e barrava com
      // "a liga está no MEIO de uma temporada"). Prova exigida: o MEU uid está no crachá (`seatUids`) do save da liga, num
      // assento de técnico humano. Com prova, recria a minha vaga NAQUELE assento e segue pra partida guardada. Sem prova,
      // nada muda (o convidado novo continua passando pela regra de reabrir).
      if (!mySlot && rd.game_state?.mode === 'liga') {
        const { data: salva } = await supabase.from('game_rooms').select('game_state').eq('id', rd.id).maybeSingle()
        const gsSalvo = salva?.game_state as { seatUids?: (string | null)[]; managers?: { id: number; isHuman?: boolean; name?: string }[] } | undefined
        const assento = gsSalvo?.seatUids?.indexOf(user.id) ?? -1
        // 🪑 10/11 (Diego: *"o time dele só deve deixar de ser dele se o host remover"*): vale também quando o time está com a
        // máquina porque eu saí/caí — o crachá só some quando o DONO remove.
        const meuTime = assento >= 0 ? gsSalvo?.managers?.find(m => m.id === assento) : undefined
        if (meuTime) {
          const { error: volta } = await supabase.from('room_players').insert({ room_id: rd.id, user_id: user.id, player_index: assento, manager_name: meuTime.name ?? nameOf(), is_ready: true })
          anotaQueda(rd.id, rd.code, volta ? 'volta_vaga_recusada' : 'volta_ok', { assento, humano: !!meuTime.isHuman, erro: volta?.message ?? null })
          if (!volta) {
            const ok = await triggerStart(rd, false)
            if (ok) { setLoading(false); return }
            setRoomError(tr('Não consegui abrir a partida agora. Tenta de novo em instantes.', 'Couldn\'t open the match right now. Try again in a moment.')); setLoading(false); return
          }
        }
      }
      // 🔒 06/11 (Diego: *"só quem tem qualquer plano pode entrar"*): liga que já jogou só recebe gente nova com plano — confere
      // ANTES de reabrir a sala de espera (senão um grátis abriria a espera da turma à toa). O banco confere de novo na entrada.
      if (!mySlot && rd.game_state?.mode === 'liga' && (rd.liga_dono ?? rd.host_id) !== user.id && direitosLiga != null && !canLiga) {
        setRoomError(tr('🔒 Essa liga já começou: pra entrar numa liga em andamento precisa de um plano (a partir do ⭐ Craque Salas). Com plano você entra em quantas quiser.', '🔒 This league already started: joining a league in progress needs a plan (from ⭐ Craque Salas up). With a plan you can join as many as you want.')); setLoading(false); return
      }
      if (!mySlot && rd.game_state?.mode === 'liga') {
        // 🚫 06/11: o dono me trocou por outra pessoa — fui removido, não vira pedido
        const { data: removido } = await supabase.rpc('esc_liga_fui_removido', { p_room: rd.id })
        if (removido === true) { anotaQueda(rd.id, rd.code, 'entrada_removido_pelo_dono'); setRoomError(tr('🚫 Você foi removido desta liga pelo dono.', '🚫 You were removed from this league by the owner.')); setLoading(false); return }
        const res = await reabreLiga(rd.id)
        // 🙋 06/11 (Diego: *"remove esse pedido p entrar aqui… vai ser lá onde ele põe o código da sala, aí chega o convite pro
        // host"*): liga RODANDO + gente nova que não é do time → o código vira o PEDIDO pro dono (o botão da lista saiu).
        if ((res === 'rolando' || res === 'meio') && (rd.liga_dono ?? rd.host_id) !== user.id) { anotaQueda(rd.id, rd.code, 'entrada_virou_pedido'); setLoading(false); await pedirLiga(rd); return }
        if (res !== 'ok') { setRoomError(AVISO_REABRE[res]); setLoading(false); return }
        rd = { ...rd, status: 'waiting' } // segue o baile: cai no fluxo normal de entrada
      }
      if (rd.status === 'started') {
        if (!mySlot) { anotaQueda(rd.id, rd.code, 'entrada_sem_vaga', { modo: rd.game_state?.mode ?? null }); setRoomError(tr('Você não está nessa sala.', 'You are not in that room.')); setLoading(false); return }
        // 🔧 17/10 (Diego: "muitas vezes não consegue continuar a liga"): antes o resultado
        // era ignorado — se a partida guardada não abria, o botão ficava MUDO. Agora, numa
        // liga, tenta reabrir a sala de espera (mesma função do banco, que nunca mexe em
        // partida viva nem temporada no meio); fora da liga, avisa.
        const ok = await triggerStart(rd)
        if (ok) { setLoading(false); return }
        if (rd.game_state?.mode !== 'liga') { setRoomError(tr('Não consegui abrir a partida agora. Tenta de novo em instantes.', 'Couldn\'t open the match right now. Try again in a moment.')); setLoading(false); return }
        const res = await reabreLiga(rd.id)
        if (res !== 'ok') { setRoomError(AVISO_REABRE[res]); setLoading(false); return }
        rd = { ...rd, status: 'waiting' } // cai na sala de espera da liga (minha vaga já existe)
      }
    }
    if (rd.status !== 'waiting') { setRoomError(tr('Sala indisponível.', 'Room unavailable.')); setLoading(false); return }
    const { data: existing } = await supabase.from('room_players').select('user_id, player_index').eq('room_id', rd.id)
    const rows = (existing ?? []) as { user_id: string; player_index: number }[]
    // já estou nessa sala? volta pro slot que já é meu (evita duplicar)
    const mine = rows.find(p => p.user_id === user.id)
    if (mine) { saveRoom(rd.id); setRoom(rd); setIsHost(rd.host_id === user.id); setPhase('waiting'); setLoading(false); return }
    // sala FECHADA: quem ainda não está dentro precisa da senha (o host entra direto)
    const locked = !!rd.game_state?.locked && !!rd.game_state?.pwHash
    const amHost = rd.host_id === user.id || rd.liga_dono === user.id // ⭐ o dono da liga entra sem senha mesmo com o vice no comando
    if (locked && !amHost && !aceito) { // 🙋 06/11: quem o dono aceitou entra sem a senha
      const pwT = (pw ?? '').trim()
      if (!pwT) { setPwModal(rd); setPwEntry(''); setLoading(false); return } // abre o pedido de senha
      setLoading(true); setRoomError('') // feedback: o clique registrou
      let h = ''
      try { h = hashPw(pwT.toLowerCase()) } // trim + minúsculas igual à criação
      catch { setRoomError(tr('Não consegui checar a senha neste navegador. Atualize a página ou tente outro.', 'Couldn\'t check the password in this browser. Refresh the page or try another one.')); setLoading(false); return }
      if (h !== rd.game_state!.pwHash) { setRoomError(tr('❌ Senha incorreta (repara maiúsculas/minúsculas).', '❌ Wrong password (check upper/lower case).')); setLoading(false); return }
    }
    // re-checa o status FRESCO logo antes de entrar: a lista/o código podem
    // estar defasados e o host pode ter COMEÇADO neste meio-tempo — entrar
    // agora criaria um jogador sem time na partida (o bug do "virei bot").
    const { data: freshSt } = await supabase.from('game_rooms').select('status').eq('id', rd.id).maybeSingle()
    if (freshSt?.status !== 'waiting') { setRoomError(tr('⏱️ Essa sala começou agorinha — não deu tempo de entrar. Espera o "Jogar de novo" ou escolhe outra.', '⏱️ That room just started — no time to get in. Wait for "Play again" or pick another.')); setLoading(false); return }
    // pega uma vaga com RETRY: se dois entram no mesmo segundo e disputam o
    // mesmo slot, a trava única do banco derruba o segundo — que relê as vagas
    // e tenta a próxima, até 3 vezes, sem o usuário ver erro nenhum.
    let insOk = false, lastErr = ''
    for (let tent = 0; tent < 3 && !insOk; tent++) {
      const { data: cur } = tent === 0 ? { data: rows } : await supabase.from('room_players').select('user_id, player_index').eq('room_id', rd.id)
      const curRows = (cur ?? []) as { user_id: string; player_index: number }[]
      if (curRows.some(p => p.user_id === user.id)) { insOk = true; break } // já entrei noutra aba
      const used = new Set(curRows.map(p => p.player_index))
      let idx = 1; while (used.has(idx)) idx++
      if (idx >= rd.max_players) { setRoomError(tr('Sala cheia!', 'Room full!')); setLoading(false); return }
      const { error: insErr } = await supabase.from('room_players').insert({ room_id: rd.id, user_id: user.id, player_index: idx, manager_name: nameOf(), is_ready: true })
      if (!insErr) { insOk = true; break }
      lastErr = insErr.message
      if (!/duplicate|unique|23505/i.test(insErr.message)) break // erro real (não é corrida): desiste
    }
    // 🔒 02/11 (Diego): quem não tem plano fica em no máximo 1 Minhas Ligas + 1 Liga Draft ao mesmo tempo. A trava é do BANCO
    // (gatilho `esc_liga_limite_gratis` em room_players) — aqui só traduz o recado: qual liga já ocupa a vaga e o caminho.
    const lim = /LIGA_LIMITE\|(draft|liga)\|([^\n]*)/.exec(lastErr)
    if (!insOk && lim) {
      const tipo = lim[1] === 'draft' ? tr('Liga Draft', 'Draft League') : tr('Liga da Turma', 'Crew League')
      setRoomError(tr(`🔒 Sem plano, dá pra estar em 1 ${tipo} por vez — você já está na "${lim[2].trim()}". Saia dela (botão Sair da sala, dentro da liga) ou tenha qualquer plano ⭐ pra jogar em quantas quiser.`, `🔒 Without a plan you can be in 1 ${tipo} at a time — you are already in "${lim[2].trim()}". Leave it (Leave room, inside the league) or go ⭐ Craque to play in as many as you want.`))
      setLoading(false); return
    }
    // 🌐 03/12: "uma carreira online por vez" agora é trava do BANCO (gatilho `esc_carr_entrada_trava`) — aqui abre o mesmo aviso
    if (!insOk && /CO2_OUTRA_CARREIRA|outra carreira online/i.test(lastErr) && co2SalaAlvo) {
      const pode = await co2PodeEntrar(co2SalaAlvo)
      setLoading(false); setPwModal(null); setRoomError(""); setCo2Barrado({ alvo: rd, pw, outras: pode.outras }); return
    }
    if (!insOk && /LIGA_REMOVIDO/.test(lastErr)) { // 🚫 24/11: o dono removeu esta pessoa da liga — só volta com pedido novo aceito por ele
      // 🙋 26/11 (Diego): pode pedir convite "como qualquer outra pessoa" — liga começada = só com plano — e volta num time NOVO
      setLoading(false)
      if (direitosLiga != null && !canLiga) { setRoomError(tr('🚫 Você foi removido desta liga pelo dono. Pra voltar, só pedindo convite — e como a liga já começou, só quem tem plano pode pedir (a partir do ⭐ Craque Salas). Se o dono aceitar, você entra num time novo.', '🚫 You were removed from this league by the owner. To come back you must request an invite — and since the league already started, only players with a plan can ask (from ⭐ Craque Salas up). If the owner accepts, you join a new team.')); return }
      if (!window.confirm(tr('🚫 Você foi removido desta liga pelo dono.\n\nQuer pedir um convite pra voltar? Se ele aceitar, você entra num time NOVO na próxima temporada (não volta pro seu time antigo).', '🚫 You were removed from this league by the owner.\n\nRequest an invite to come back? If they accept, you join a NEW team next season (not your old team).'))) {
        setRoomError(tr('🚫 Você foi removido desta liga pelo dono.', '🚫 You were removed from this league by the owner.')); return
      }
      await pedirLiga(rd); return
    }
    if (!insOk && /LIGA_SO_PLANO/.test(lastErr)) { // 🔒 06/11: o banco barrou — liga que já jogou só recebe gente nova com plano
      setRoomError(tr('🔒 Essa liga já começou: pra entrar numa liga em andamento precisa de um plano (a partir do ⭐ Craque Salas). Com plano você entra em quantas quiser.', '🔒 This league already started: joining a league in progress needs a plan (from ⭐ Craque Salas up). With a plan you can join as many as you want.'))
      setLoading(false); return
    }
    if (!insOk && /LIGA_SO_ACEITO/.test(lastErr)) { anotaQueda(rd.id, rd.code, 'entrada_virou_pedido'); setLoading(false); await pedirLiga(rd); return } // 🙋 06/11: liga já começada = só com o pedido ACEITO pelo dono — vira o pedido
    if (!insOk) { setRoomError(tr('Não consegui entrar: ', 'Couldn\'t join: ') + lastErr); setLoading(false); return }
    saveRoom(rd.id)
    setPwModal(null); setRoomError('')
    setRoom(rd); setIsHost(false); setPhase('waiting'); setLoading(false); pixel('JoinRoom')
  }

  async function joinRoom() {
    if (!user || !joinCode.trim()) return
    setLoading(true); setRoomError('')
    const code = joinCode.trim().toUpperCase()
    let { data: rd, error: re } = await supabase.from('game_rooms').select('*').eq('code', code).maybeSingle()
    // 🌐 05/12: a carreira online mostra, depois de começar, o código DELA (não o da sala de espera) — e esse código dava
    // "Sala não encontrada". Agora os dois códigos entram: procura também a sala cuja carreira tem esse código.
    if (!re && !rd) { const alt = await supabase.from('game_rooms').select('*').eq('game_state->>co2Codigo', code).limit(1).maybeSingle(); rd = alt.data; re = alt.error }
    if (re || !rd) { setRoomError(tr('Sala não encontrada.', 'Room not found.')); setLoading(false); return }
    if (rd.game_state?.__game !== tagAtual()) { setRoomError(tr('Esse código é de outro jogo.', 'That code belongs to another game.')); setLoading(false); return }
    await enterRoom(rd)
  }

  async function joinFromList(rd: OpenRoom) {
    if (!user) return
    setLoading(true); setRoomError('')
    await enterRoom(rd)
  }

  // 🌍 O DONO ABRE A COPA. Ele não "manda o resultado": publica a FICHA (a
  // semente + as 24 seleções com as 11 chaves de cada um) em `game_state`. Cada
  // aparelho recalcula o torneio inteiro sozinho a partir dela — `simulaCopaMundo`
  // é função pura e semeada, então todo mundo vê a MESMA Copa, gol por gol, sem
  // sincronizar uma partida sequer.
  // ⚠️ A SALA NÃO VIRA `started`: a Copa não passa pelo motor do leilão (nada de
  // assento, nada de reducer). É uma tela POR CIMA da sala de espera.
  async function abrirCopa() {
    if (!room || !isHost || copaAbrindo) return
    setCopaAbrindo(true); setCopaErro('')
    try {
      const { data } = await supabase.from('room_players').select('user_id, manager_name, copa').eq('room_id', room.id)
      const linhas = (data ?? []) as { user_id: string; manager_name: string; copa: CopaPick | null }[]
      const gente = linhas.filter(r => copaPickOk(r.copa)).map(r => ({ uid: r.user_id, nome: stripEmoji(r.manager_name).trim() || tr('Técnico', 'Manager'), pick: r.copa as CopaPick }))
      if (gente.length < 2) {
        setCopaErro(tr('A Copa precisa de pelo menos 2 seleções de gente. Quem ainda não escolheu está no aviso aí em cima.', 'The Cup needs at least 2 nations picked by people. Whoever hasn\'t picked yet is in the notice above.'))
        setCopaAbrindo(false); return
      }
      // relê o estado FRESCO: o número da edição vem do que já foi jogado nesta
      // sala, então duas Copas seguidas não se confundem no histórico.
      const { data: fresco } = await supabase.from('game_rooms').select('game_state').eq('id', room.id).maybeSingle()
      const gsAtual = (fresco?.game_state ?? room.game_state) as GS
      const edicao = ((gsAtual?.copaMundo?.edicao ?? 0) + 1)
      const ficha = montaFicha(gente, Math.floor(Math.random() * 1e9), edicao)
      const { error } = await supabase.from('game_rooms')
        .update({ game_state: { ...gsAtual, copaMundo: ficha }, updated_at: new Date().toISOString() })
        .eq('id', room.id)
      if (error) { setCopaErro(tr('Não consegui abrir a Copa agora. Tenta de novo em instantes.', 'Couldn\'t open the Cup right now. Try again in a moment.')); setCopaAbrindo(false); return }
      // o dono não espera o eco do banco (mesma lição do "não consigo abrir o
      // pregão", 22/08): abre na própria tela na hora.
      setRoom(prev => prev && prev.id === room.id ? { ...prev, game_state: { ...gsAtual, copaMundo: ficha } as GS } : prev)
      setCopaAberta(true)
    } finally { setCopaAbrindo(false) }
  }

  async function startOnline() {
    if (!room || !isHost) return
    // trava do início: sala normal = 2 técnicos; sala de duplas = a regra do
    // bloco de cima (nenhuma vaga esperando parceiro + 1 dupla completa).
    // mesmo cinto de segurança da tela: o flag confiável é o do banco
    const ehDuplas = duplasSala ?? !!(room.game_state as GS & { duplasMode?: boolean })?.duplasMode
    if (!ehDuplas && players.length < 2) return
    if (ehDuplas) {
      // cinto e suspensório: o botão já fica apagado, mas a regra é re-checada
      // aqui — mínimo de DUAS duplas fechadas pra abrir o pregão.
      const dn = players.filter(p => !p.dupla_partner_of)
      const temPar = (uid: string) => players.some(p => p.dupla_partner_of === uid)
      if (dn.filter(d => temPar(d.user_id)).length < 2) return
    }
    // 🃏 BAFO: só entra em campo quem MONTOU o time (11+). Quem não montou fica
    // de fora de verdade — a vaga sai da sala ANTES da renumeração, então ele
    // nunca vira "time fantasma" nem entra com elenco sorteado (a regra da casa:
    // nada de perna-de-pau entrando em campo por regra nova). O host já foi
    // avisado no banner de quem ia ficar de fora antes de chegar aqui.
    const bafoSq = room.game_state?.mode === 'elenco' ? bafoSquadsRef.current : null
    if (room.game_state?.mode === 'elenco') {
      // 🃏 21/11: só larga com os elencos que o dono fechou na convocação. Quem não tem time fechado sai da sala ANTES da
      // renumeração (não vira time fantasma) — o banner de regras já avisou que ele só assistia.
      if (!bafoSq || Object.keys(bafoSq).length < 2) return
      for (const p of players) {
        if (bafoSq[p.user_id]) continue
        await supabase.from('room_players').delete().eq('room_id', room.id).eq('user_id', p.user_id).then(() => {}, () => {})
      }
    }
    // LIMPA as vagas ANTES de começar (o jogo monta os times pela POSIÇÃO na lista):
    // (1) DEDUPLICA por usuário. Se o mesmo técnico ficou com DUAS vagas (leitura
    //     atrasada na entrada deixou passar), ele viraria DOIS times — um "fantasma"
    //     com o nome dele que trava o leilão esperando lacrar (o bug do "meu nome
    //     aparece e também diz 'eu'"). Mantém a vaga de menor índice e apaga o resto.
    // (2) RENUMERA pra 0..n-1. Buraco na numeração (0,1,3,4) fazia jogador procurar
    //     um time que não existe e ser devolvido pra tela inicial.
    const { data: pls } = await supabase.from('room_players').select('user_id, player_index, dupla_partner_of').eq('room_id', room.id).order('player_index')
    const allRows = (pls ?? []) as { user_id: string; player_index: number; dupla_partner_of?: string | null }[]
    // 🤝 DUPLA: a linha do PARCEIRO é carona no assento do dono — não é time.
    // Ela fica FORA da deduplicação e da renumeração; se entrasse, viraria um
    // time fantasma (exatamente o bug do "virei bot" que já aconteceu antes).
    // 🤝 20/10 (sala ZESM9K): par CRUZADO (os dois apontando um pro outro) vira UMA dupla na largada — aqui também,
    // senão os dois ficavam fora da renumeração e o número do banco desencontrava do time de verdade
    const rows = desfazParCruzado(allRows).filter(r => !r.dupla_partner_of)
    const seen = new Set<string>()
    const keep: { user_id: string; player_index: number }[] = []
    for (const r of rows) {
      if (seen.has(r.user_id)) {
        // vaga repetida do MESMO técnico → apaga (pelo índice, que é único na sala)
        await supabase.from('room_players').delete().eq('room_id', room.id).eq('user_id', r.user_id).then(() => {}, () => {})
      } else { seen.add(r.user_id); keep.push(r) }
    }
    for (let i = 0; i < keep.length; i++) {
      if (keep[i].player_index !== i) {
        // mira o USER_ID (único de verdade): com parceiro carona, dois registros
        // podem compartilhar o mesmo player_index e o update pegaria o errado.
        await supabase.from('room_players').update({ player_index: i }).eq('room_id', room.id).eq('user_id', keep[i].user_id).then(() => {}, () => {})
      }
    }
    if (bafoSq) {
      // 🃏 21/11: ANTES de a sala virar "começou", o banco confere que cada carta é de quem diz ser e guarda as 22 de cada um
      // (é dessa foto que o campeão toma a carta no fim). Recusou → nada começa e nenhuma carta foi mexida.
      const assentos: Record<string, string> = {}; const ids: Record<string, string[]> = {}; const nomes: Record<string, string> = {}
      keep.forEach((k, i) => { const t = bafoSq[k.user_id]; if (t) { assentos[String(i)] = k.user_id; ids[k.user_id] = t.cartas.map(c => c.id); nomes[k.user_id] = stripEmoji(players.find(p => p.user_id === k.user_id)?.manager_name ?? '') } })
      const { error: eBafo } = await supabase.rpc('bafo2_fecha', { p_room: room.id, p_squads: ids, p_assentos: assentos, p_nomes: nomes, p_valendo: !(room.game_state as GS)?.bafoSemCarta })
      if (eBafo) { console.warn('[bafo2_fecha]', eBafo.message); bafoLargouRef.current = false; return }
      const { data: gsAgora } = await supabase.from('game_rooms').select('game_state').eq('id', room.id).maybeSingle()
      await supabase.from('game_rooms').update({ game_state: { ...((gsAgora?.game_state ?? room.game_state) as object), bafo2Squads: bafoSq } }).eq('id', room.id)
      bafoLargouRef.current = true
    }
    await supabase.from('game_rooms').update({ status: 'started' }).eq('id', room.id)
    // 🐛 O HOST NÃO ESPERA MAIS O ECO DO BANCO (Diego 22/08, na liga dele: *"o
    // usuário que criou, Neymarzetti, eu não tô conseguindo abrir o pregão"*).
    // Até aqui, quem apertava o botão só marcava a sala como "começou" e ficava
    // esperando o aviso do banco VOLTAR pra, aí sim, montar o jogo. Se esse aviso
    // se perdesse (rede, canal do lobby piscando), a sala ficava no PIOR estado
    // possível: `started` no banco e SEM jogo dentro. O botão sumia (a sala já
    // "começou"), e "voltar pra sala" não fazia nada — porque não havia partida
    // pra voltar. Foi exatamente o que travou a liga relatada.
    // Agora o dono monta o jogo NA HORA, com a linha fresca do banco. Se o eco
    // chegar depois, a guarda `jaIniciouRef` impede montar de novo.
    const { data: agora } = await supabase.from('game_rooms').select('*').eq('id', room.id).maybeSingle()
    if (agora) await triggerStart(agora as RoomInfo)
  }
  async function leaveRoom() {
    if (!room || !user) return
    // 🏆 LIGA: o dono sair NÃO apaga nada. A liga é feita pra ficar de pé — ele
    // sai, volta semana que vem e está tudo lá. (Bug achado em 20/08 pelo Diego:
    // como sala comum some quando o dono sai, a liga inteira — troféus incluídos —
    // ia junto. Uma saída da sala apagava meses de história da turma.)
    if (room.game_state?.mode === 'liga' && room.liga_vice && (room.liga_dono ?? room.host_id) === user.id) {
      await supabase.rpc('esc_liga_dono_aqui', { p_room: room.id, p_aqui: false }).then(() => {}, () => {}) // ⭐ o vice já pode abrir
    }
    if (room.host_id === user.id && room.game_state?.mode === 'liga') {
      await supabase.from('room_players').delete().eq('room_id', room.id).eq('user_id', user.id).then(() => {}, () => {})
      clearSavedRoom(); setRoom(null); setPlayers([]); setPhase('menu'); fetchMyLigas()
      return
    }
    // HOST saiu da sala de espera: NÃO passa a coroa — a sala não faz sentido sem o
    // dono (só ele abre o pregão). Avisa a galera (banner) e encerra a sala.
    if (room.host_id === user.id) {
      lobbyChanRef.current?.send({ type: 'broadcast', event: 'host_left', payload: {} })
      await supabase.from('room_players').delete().eq('room_id', room.id).then(() => {}, () => {})
      await supabase.from('game_rooms').delete().eq('id', room.id).then(() => {}, () => {})
    } else {
      await supabase.from('room_players').delete().eq('room_id', room.id).eq('user_id', user.id)
    }
    clearSavedRoom()
    setRoom(null); setPlayers([]); setPhase('menu')
  }
  useEffect(() => {
    const rid = room?.id
    if (!rid || phase !== 'waiting') { setDuplasSala(null); return }
    let vivo = true
    supabase.from('game_rooms').select('gd:game_state->>duplasMode').eq('id', rid).maybeSingle()
      .then(({ data }) => { if (vivo) setDuplasSala(((data as { gd?: string | null } | null)?.gd ?? null) === 'true') }, () => {})
    return () => { vivo = false }
  }, [room?.id, phase])

  // ── 🤝 DUPLAS: formar/desfazer dupla na sala de espera ──────────────────
  // Tudo aqui mexe SÓ nas 3 colunas novas de room_players (opcionais). Sala que
  // não é de duplas nunca chama nenhuma destas funções.
  // "Procuro parceiro": deixa a minha vaga visível pra sala (aberta) ou
  // reservada pra um amigo que já vem (privada).
  // 🏷️ nome automático do time da dupla: "Fulano | Beltrano". Sem emoji (o selo
  // de apoio é da PESSOA, não do time) e com cada metade curta pra caber no
  // placar, na tabela e no escudo sem virar uma linha gigante.
  function nomeAutoDupla(a: string, b: string) {
    const corta = (n: string) => { const c = stripEmoji(n).trim(); return c.length > 11 ? c.slice(0, 11).trim() : c }
    return `${corta(a)}|${corta(b)}`
  }
  // grava o nome que a dupla escolheu (vazio = volta pro automático)
  async function salvarNomeDupla(donoUid: string, nome: string) {
    if (!room || !user) return
    const limpo = stripEmoji(nome).trim().slice(0, 24)
    const { error } = await supabase.rpc('dupla_definir', { p_room: room.id, p_dono: donoUid, p_nome: limpo || null, p_set_nome: true })
    if (error) setRoomError(`${tr('Não consegui salvar o nome', 'Couldn\'t save the name')}: ${error.message}`)
    fetchPlayers(room.id)
  }

  // 🔒 põe/tira o cadeado da minha vaga. `null` = aberta pra qualquer um da sala
  // (é o padrão). Não existe "jogar sozinho": em sala de duplas todo time é dupla.
  async function procurarParceiro(seek: 'privada' | null) {
    if (!room || !user) return
    await supabase.from('room_players').update({ dupla_seek: seek }).eq('room_id', room.id).eq('user_id', user.id)
    fetchPlayers(room.id)
  }
  // 🤝 PEDIDO DE DUPLA (09/08, pedido do Diego: "tem que aparecer um banner
  // perguntando se ela quer jogar com a outra"): tocar numa vaga não entra
  // mais na hora — manda um PEDIDO pra pessoa, que aceita ou recusa (ou deixa
  // expirar). Fica gravado na MINHA própria linha (RLS só deixa mexer na
  // própria) — o dono vê o pedido chegando e responde pela função
  // `dupla_responder` (só ela pode gravar na linha de quem pediu).
  const DUPLA_REQUEST_TIMEOUT_S = 30
  async function pedirDupla(dono: RoomPlayer) {
    if (!room || !user || dono.user_id === user.id) return
    // 🔒 confere no banco AGORA: vaga já fechou, já tem pedido de outra pessoa
    // chegando nela, ou eu já pedi/já sou de uma dupla — nada disso pode duplicar.
    const { data: fresh } = await supabase.from('room_players').select('user_id, dupla_partner_of, dupla_seek, dupla_request_to').eq('room_id', room.id)
    const rows = (fresh ?? []) as { user_id: string; dupla_partner_of?: string | null; dupla_seek?: string | null; dupla_request_to?: string | null }[]
    const alvo = rows.find(r => r.user_id === dono.user_id)
    if (!alvo || alvo.dupla_partner_of || alvo.dupla_seek === 'privada') { setRoomError(tr('😅 Essa vaga não tá mais disponível.', '😅 That spot is no longer available.')); fetchPlayers(room.id); return }
    if (rows.some(r => r.dupla_request_to === dono.user_id)) { setRoomError(tr('😅 Alguém já mandou um pedido pra essa pessoa — espera ela responder.', '😅 Someone already sent a request to that person — wait for them to answer.')); fetchPlayers(room.id); return }
    const eu = rows.find(r => r.user_id === user.id)
    if (eu?.dupla_partner_of || eu?.dupla_request_to) return // já sou de uma dupla, ou já tenho um pedido em aberto
    const { error } = await supabase.from('room_players').update({ dupla_request_to: dono.user_id, dupla_request_at: new Date().toISOString() }).eq('room_id', room.id).eq('user_id', user.id)
    if (error) setRoomError(`${tr('Não consegui mandar o pedido', 'Couldn\'t send the request')}: ${error.message}`)
    fetchPlayers(room.id)
  }
  // cancela o MEU pedido em aberto (desisti, ou o tempo acabou — self-clear,
  // não precisa de função porque é a minha própria linha).
  async function cancelarPedido() {
    if (!room || !user) return
    await supabase.from('room_players').update({ dupla_request_to: null, dupla_request_at: null }).eq('room_id', room.id).eq('user_id', user.id)
    fetchPlayers(room.id)
  }
  // responde um pedido que chegou pra MIM (sou o dono da vaga pedida). A troca
  // de verdade (dupla_partner_of na linha de QUEM PEDIU) só a função do banco
  // pode fazer — ela confere no servidor que o pedido é mesmo meu antes.
  async function responderPedido(requesterUid: string, aceitar: boolean) {
    if (!room || !user) return
    const { data, error } = await supabase.rpc('dupla_responder', { p_room: room.id, p_requester: requesterUid, p_aceitar: aceitar })
    if (error) setRoomError(`${tr('Não consegui responder', 'Couldn\'t answer')}: ${error.message}`)
    else if (data === false) setRoomError(tr('😅 Esse pedido não existe mais (a pessoa deve ter cancelado).', '😅 That request no longer exists (the person must have cancelled).'))
    fetchPlayers(room.id)
  }
  // ⏳ expira pedidos MEUS sozinho, sem precisar de ninguém responder — regra
  // de ouro do Diego: nada trava esperando a pessoa decidir pra sempre.
  useEffect(() => {
    if (phase !== 'waiting' || !room || !user) return
    const meuRow = players.find(p => p.user_id === user.id)
    if (!meuRow?.dupla_request_to || !meuRow.dupla_request_at) return
    const restante = DUPLA_REQUEST_TIMEOUT_S * 1000 - (Date.now() - new Date(meuRow.dupla_request_at).getTime())
    if (restante <= 0) { cancelarPedido(); return }
    const t = setTimeout(cancelarPedido, restante)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, room, user, players])
  // Desfazer a dupla. Vale pros DOIS lados: o parceiro pode "sair da dupla" e o
  // dono do time pode "jogar sozinho" — ninguém fica preso numa dupla que não
  // quer mais. Quem era parceiro volta a ter o time dele (o assento nunca foi
  // dado a ninguém: a linha continuou dele o tempo todo, só marcada como carona).
  async function desfazerDupla(donoUid: string, parceiroUid: string) {
    if (!room || !user) return
    if (user.id !== donoUid && user.id !== parceiroUid) return // só quem é da dupla desfaz
    await supabase.from('room_players').update({ dupla_partner_of: null }).eq('room_id', room.id).eq('user_id', parceiroUid)
    // a divisão das posições morava na linha do dono: sem dupla, ela não vale mais
    await supabase.from('room_players').update({ dupla_categories: null }).eq('room_id', room.id).eq('user_id', donoUid)
    fetchPlayers(room.id)
  }

  // ✋ Dividir as 6 posições (3 pra cada). Grava na linha do DONO do assento —
  // é ela que o início da partida lê pra montar a dupla. Usa a MESMA função do
  // jogo (duplaToggleCat), então tela e motor nunca discordam.
  async function tocarCategoria(dono: RoomPlayer, cat: DuplaCat) {
    if (!room || !user) return
    const par = players.find(p => p.dupla_partner_of === dono.user_id)
    if (!par) return
    if (user.id !== dono.user_id && user.id !== par.user_id) return // não é da dupla
    const outro = user.id === dono.user_id ? par.user_id : dono.user_id
    // relê do banco antes de gravar: os dois podem tocar quase junto e quem
    // chegou primeiro tem que ganhar de verdade, não só na tela.
    const { data: fresh } = await supabase.from('room_players').select('dupla_categories').eq('room_id', room.id).eq('user_id', dono.user_id).maybeSingle()
    const atual = (fresh?.dupla_categories ?? undefined) as Partial<Record<DuplaCat, string>> | undefined
    const novo = duplaToggleCat(atual, cat, user.id, outro)
    if (!novo) { fetchPlayers(room.id); return } // toque não valeu
    // a linha é do DONO do assento — quem escreve nela é a função do banco, que
    // confere se quem pediu é mesmo dessa dupla (o parceiro não pode editar a
    // linha do dono direto, senão daria pra mexer no assento dos outros).
    const { error } = await supabase.rpc('dupla_definir', { p_room: room.id, p_dono: dono.user_id, p_cats: novo })
    if (error) setRoomError(`${tr('Não consegui salvar a divisão', 'Couldn\'t save the split')}: ${error.message}`)
    fetchPlayers(room.id)
  }

  // 🏳️ QUEM ESCOLHE O CLUBE E CONVOCA nas copas com convocação (Copa do Mundo / regional) — 15/10. Fica na MESMA
  // divisão das posições (`dupla_categories.CONV`, linha do dono, gravada pela função do banco que confere a dupla).
  // Tocar no que já está marcado desmarca (volta ao padrão: o dono convoca). Regra lida em `dupla-copa.ts`.
  async function tocarConvoca(dono: RoomPlayer, quem: string) {
    if (!room || !user) return
    const par = players.find(p => p.dupla_partner_of === dono.user_id)
    if (!par || (user.id !== dono.user_id && user.id !== par.user_id)) return
    if (quem !== dono.user_id && quem !== par.user_id) return
    const { data: fresh } = await supabase.from('room_players').select('dupla_categories').eq('room_id', room.id).eq('user_id', dono.user_id).maybeSingle()
    const novo: Record<string, string> = { ...((fresh?.dupla_categories ?? {}) as Record<string, string>) }
    if (novo[DUPLA_CONVOCA] === quem) delete novo[DUPLA_CONVOCA]; else novo[DUPLA_CONVOCA] = quem
    const { error } = await supabase.rpc('dupla_definir', { p_room: room.id, p_dono: dono.user_id, p_cats: novo })
    if (error) setRoomError(`${tr('Não consegui salvar quem convoca', 'Couldn\'t save who calls up')}: ${error.message}`)
    fetchPlayers(room.id)
  }

  // host remove um técnico da sala de espera (antes de abrir o pregão): apaga
  // a vaga dele. O cliente removido percebe pela realtime que sumiu da lista e
  // volta sozinho pro menu (efeito abaixo).
  async function kickFromRoom(p: RoomPlayer) {
    if (!room || !isHost || p.user_id === user?.id) return
    // 🤝 DUPLA: se eu tirar o DONO de um time que tem parceiro, o parceiro ficaria
    // pendurado num time que não existe mais — sem aparecer na lista e, na hora de
    // começar, sem time nenhum (é a família de bug do "virei bot"). Então o
    // parceiro é solto ANTES e volta a ter o time dele.
    const par = players.find(x => x.dupla_partner_of === p.user_id)
    const aviso = par
      ? (getLang() === 'en' ? `Remove ${p.manager_name} from the room?\n\n${par.manager_name} was paired with them and will get a team of their own.` : `Remover ${p.manager_name} da sala?\n\n${par.manager_name} estava em dupla com ele e vai ficar com um time só pra ele.`)
      : `${tr('Remover', 'Remove')} ${p.manager_name} ${tr('da sala?', 'from the room?')}`
    if (!window.confirm(aviso)) return
    if (par) {
      await supabase.from('room_players').update({ dupla_partner_of: null }).eq('room_id', room.id).eq('user_id', par.user_id)
    }
    await supabase.from('room_players').delete().eq('room_id', room.id).eq('user_id', p.user_id)
    fetchPlayers(room.id)
  }

  // 📐 `estreito` = tela de FORMULÁRIO (entrar, cadastrar, senha nova). O resto
  // do online (lista de salas, criar sala, sala de espera) usa a coluna larga:
  // no monitor ela abre pra 900px junto com o jogo todo. Formulário NÃO: campo
  // de senha com 900px de largura fica ridículo e ainda dificulta a leitura.
  // 🎨 tema do clube (18/10): só na sala de espera, escolhido pelo dono — ver temas-sala.tsx
  const temaSalvo = phase === 'waiting' ? (room?.game_state as (GS & { tema?: string }) | undefined)?.tema : undefined
  const temaSala = temaSalvo ? temaValido(temaSalvo) : null
  const temaEscudoAtivo = temaEscudoDaSala(temaSalvo)
  const temaEscudoDisponivel = isHost && canLiga && !nbaSala && phase === 'waiting'
    ? temaEscudoDaSala(temaEscudoDoAnfitriao(nameOf())) : null
  const meusTemas = useTemasDaConta(user?.email) // 🎨 os temas que ESTA conta pode pôr na sala (código + Loja)
  useEffect(() => { if (phase === 'waiting' && user?.email) releMeusTemas(user.email) }, [phase, user?.email]) // comprou agora na Loja → já aparece
  // 👀 VISITANTE (28/10): olhar pode; qualquer botão que não seja só de OLHAR (aba Salas abertas/Entrar, filtros,
  // atualizar — marcados com `data-livre`) abre a conta, com o porquê escrito.
  const visitante = phase === 'menu' && sessaoLida && !user
  const pedeConta = () => { setContaPedida(true); setPhase('auth') }
  const travaVisitante = (e: React.MouseEvent) => {
    if (!visitante) return
    const alvo = e.target as HTMLElement
    // Portaled dialogs enforce their own account rules, as they do on Home.
    if (!e.currentTarget.contains(alvo)) return
    if (!alvo.closest('button') || alvo.closest('[data-livre]')) return
    e.preventDefault(); e.stopPropagation(); pedeConta()
  }
  const wrap = (children: React.ReactNode, onBack?: () => void, estreito = false) => (
    <OwnerOnlineProvider enabled={ownerAccount&&!nbaSala&&phase==='waiting'} state={escState} accountName={nameOf()}><div className={`${ownerAccount&&!nbaSala&&phase==='waiting'?'ov3 ov3-waiting ':''}tela-cheia flex flex-col justify-center px-5 py-10 relative ${!estreito && !recovering && (phase === 'menu' || phase === 'waiting') ? `online-room-art${!nbaSala?' ll-desktop-approved':''}` : ''}${onlineHub && phase === 'menu' && !estreito && !recovering ? ' ll-online-hub' : ''}${temaSala ? ` tema-sala tema-${temaSala.coracao ? 'coracao' : temaSala.id}` : ''}`} data-online-phase={phase} data-online-tab={tab} data-room-mode={room?.game_state?.mode} data-desk-criar={desk && phase === 'menu' && tab === 'create' ? '1' : undefined} style={{ backgroundColor: INK }}>
      {ownerAccount&&!nbaSala&&phase==='waiting'&&<OwnerOnlineHeader name={nameOf()} online onHome={onBack??(()=>dispatch({type:'GO_LOBBY'}))} onRooms={()=>{setTab('open');setPhase('menu')}}/>}
      {temaSala && <TemaFundo tema={temaSala} />}
      {temaEscudoAtivo && <TemaEscudoSala tema={temaEscudoAtivo} />}
      {!(ownerAccount&&phase==='waiting')&&!nbaSala&&!estreito&&!recovering&&!(onlineHub&&phase==='menu')&&(phase==='menu'||phase==='waiting')&&<DesktopHeader onClickCapture={travaVisitante} name={user?.user_metadata?.display_name||undefined} links={phase==='menu'?[
        {label:tr('Salas abertas','Open rooms'),active:tab==='open'&&!showLeagues,onClick:()=>{setRoomError('');setShowLeagues(false);setTab('open')}},
        {label:tr('Criar sala','Create room'),free:false,active:tab==='create',onClick:()=>{setRoomError('');setShowLeagues(false);setTab('create')}},
        ...(ligaOn?[{label:tr('Suas ligas','Your leagues'),active:tab==='open'&&showLeagues,onClick:()=>{setTab('open');setShowLeagues(true)}}]:[]),
        {label:tr('Entrar por código','Join by code'),active:tab==='join',onClick:()=>{setRoomError('');setShowLeagues(false);setTab('join')}},
      ]:[]}/>}
      {onBack && !(ownerAccount&&!nbaSala&&phase==='waiting') && !(onlineHub && phase === 'menu' && !estreito && !recovering) && (
        <button onClick={onBack} aria-label={tr('Voltar pra home', 'Back to home')}
          className="absolute top-4 left-4 z-10 flex items-center gap-1 text-white/70 font-black text-sm active:opacity-60" style={OSWALD}>
          <span className="text-xl leading-none">←</span> Home
        </button>
      )}
      <div className={`${estreito ? 'col-tela col-form' : 'col-tela'} space-y-5`} onClickCapture={travaVisitante}>{ownerAccount&&!nbaSala&&phase==='waiting'?<><OwnerWaitingLayout hasRules={room?.game_state?.mode!=='mundo'&&room?.game_state?.mode!=='elenco'} canTheme={isHost && (meusTemas.length > 0 || !!temaEscudoDisponivel)} chatEnabled={!room?.game_state?.chatOff} room={room?.id}>{children}</OwnerWaitingLayout><div className="ow-shop"><OnlineLobbyFooter enabled><button type="button" onClick={()=>dispatch({type:'GO_LOBBY'})}>{tr('← Menu inicial','← Main menu')}</button></OnlineLobbyFooter></div></>:children}</div>
    </div></OwnerOnlineProvider>
  )

  // 👁️ escolheu assistir uma sala: a espera do fantasma (entra sozinho quando a partida estiver rolando)
  if (assistindo) return <EspectadorEspera sala={assistindo} onSair={() => { setAssistindo(null); void fetchOpenRooms(true) }} />
  if (recovering) {
    return wrap(<>
    <div className="text-center">
      <div className="text-6xl mb-2">🔑</div>
      <h1 className="font-black text-3xl text-white" style={OSWALD}>{tr('NOVA SENHA', 'NEW PASSWORD')}</h1>
      <p className="text-white/60 text-sm font-bold mt-1">{tr('Crie uma senha nova pra sua conta.', 'Create a new password for your account.')}</p>
    </div>
    <div className="space-y-3">
      <PwField label={tr('Nova senha', 'New password')} value={newPw} onChange={e => setNewPw(e.target.value)} placeholder={tr('mínimo 6 caracteres', 'at least 6 characters')}
        onKeyDown={e => e.key === 'Enter' && handleSaveNewPw()} />
      <PwField label={tr('Confirmar nova senha', 'Confirm new password')} value={newPwConfirm} onChange={e => setNewPwConfirm(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleSaveNewPw()} />
      {authError && <p className={`text-sm font-bold ${authError.startsWith('✉️') ? 'text-green-400' : 'text-red-400'}`}>{authError}</p>}
    </div>
    <Big onClick={handleSaveNewPw}>{loading ? '...' : tr('Salvar nova senha →', 'Save new password →')}</Big>
    <button onClick={() => { setRecovering(false); recoveringRef.current = false; setNewPw(''); setNewPwConfirm(''); setPhase(user ? 'menu' : 'auth') }} className="text-white/40 text-sm underline w-full text-center">{tr('Pular', 'Skip')}</button>
  </>, undefined, true)
  }

  if (phase === 'auth') {
    const pendingInvite = loadInvite()
    return <JanelaConta
      titulo={tr('Minha conta · Online', 'My account · Online')}
      contexto={pendingInvite
        ? tr('Entre para continuar na sala ', 'Sign in to continue to room ') + pendingInvite
        : contaPedida
          ? tr('Pra criar sala ou entrar numa sala, você precisa de uma conta. É grátis e leva 1 minuto.', 'To create or join a room you need an account. It is free and takes 1 minute.')
          : tr('Uma conta só para o Online e a Carreira.', 'One account for Online and Career.')}
      comecarEmCriar={authTab === 'register'}
      onPronto={() => {
        void supabase.auth.getSession().then(({ data }) => {
          if (data.session && !recoveringRef.current) { setUser(data.session.user); setPhase(p => p === 'auth' ? 'menu' : p) }
        }).catch(() => setAuthError(tr('Não consegui consultar sua conta. Tente novamente.', 'Could not check your account. Try again.')))
      }}
      onFechar={() => { if (pendingInvite) { dispatch({ type: 'GO_LOBBY' }); return } setContaPedida(false); setPhase('menu') }}
    />
  }

  // 01/12: a ponte também precisa montar vindo da sala de espera (relatada).
  // Antes ficava DENTRO de phase === menu; começar só registrava os clubes no banco.
  if (co2Espera && (co2On || salaCo2Aqui)) return (
    // 🏟️ 28/11 (Diego: "deve criar a sala normal… mesmo fundo, mesmo padrão visual"): a carreira espera na MESMA sala de espera
    // das salas online (fundo, cabeçalho, convite, técnicos, regras ao lado e o botão de começar)
    <div className="fixed inset-0 z-[9998] overflow-y-auto" style={{ background: '#0b120e' }}>
      <OwnerOnlineProvider enabled state={{ managers: [], youIdx: 0, quickCopa: null, onlineMode: 'online', screen: 'lobby' } as unknown as Parameters<typeof OwnerOnlineProvider>[0]['state']} accountName={nameOf()}>
        <div className="ov3 ov3-waiting tela-cheia flex flex-col px-5 py-10 relative online-room-art ll-desktop-approved">
          <OwnerOnlineHeader name={nameOf()} online onHome={() => { co2Fechar(); setCo2Espera(null); setCo2Auto(false); setPhase('menu') }} onRooms={() => { co2Fechar(); setCo2Espera(null); setCo2Auto(false); setTab('open'); setPhase('menu') }} />
          <div className="col-tela space-y-5">
            <OwnerWaitingLayout hasRules canTheme={false} chatEnabled={false}>
              <Co2Espera salaId={co2Espera} autoIniciar={co2Auto} voltarDireto={co2Volta} onSair={() => { co2Fechar(); setCo2Espera(null); setCo2Auto(false); setCo2Volta(false); setPhase('menu') }} />
            </OwnerWaitingLayout>
          </div>
        </div>
      </OwnerOnlineProvider>
    </div>
  )


  if (phase === 'menu') {
    const TABS: { id: 'create' | 'open' | 'join'; label: string }[] = [
      { id: 'create', label: tr('Criar sala', 'Create room') }, { id: 'open', label: tr('Salas abertas', 'Open rooms') }, { id: 'join', label: tr('Entrar', 'Join') },
    ]
    const hasName = !!user?.user_metadata?.display_name
    const filtered = openRooms.filter(r => {
      const nm = r.game_state?.roomName ?? r.code
      if (!`${nm}${onlineHub ? ` ${r.code}` : ''}`.toLowerCase().includes(search.trim().toLowerCase())) return false
      if (!salasLista || filtroSala === 'todas') return true
      const g = r.game_state as GS & { holandes?: boolean; duplasMode?: boolean }
      if (filtroSala === 'pregao') return !!g?.pregaoAberto
      if (filtroSala === 'tocaia') return g?.holandes === true && !g?.pregaoAberto
      if (filtroSala === 'unico') return !!(g as GS & { envUnico?: boolean })?.envUnico
      if (filtroSala === 'envelope') return g?.holandes === false && !g?.pregaoAberto && !(g as GS & { envUnico?: boolean })?.envUnico && g?.mode !== 'mundo' && g?.mode !== 'elenco'
      if (filtroSala === 'clubes') return !!g?.clubes
      return !!g?.duplasMode
    })
    const painelCarreiraTeste = co2On ? <Co2Painel nomeClube={stripEmoji(nameOf()).trim()} onAbre={id => setCo2Espera(id)} /> : null
    const blocoCarreiras = (<>
      {/* 🌐 CARREIRA ONLINE v2 (19/10) — só nas contas do Diego; caminho PRÓPRIO, nada das salas daqui */}
      {!onlineHub && painelCarreiraTeste}
      {/* Minhas carreiras (saves do host) — só aparece pra quem tem carreira em andamento */}
      {canCareer && myCareers.length > 0 && (
        <div className="ll-hub-career-saves rounded-2xl border-[3px] border-black p-3 space-y-2" style={{ background: '#EDE3FF', boxShadow: `4px 4px 0 ${INK}` }}>
          <p className="font-black text-sm" style={{ ...OSWALD, color: '#4C1D95' }}>{onlineHub ? tr('🪜 Suas carreiras online', '🪜 Your online careers') : tr('🪜 Minhas carreiras', '🪜 My careers')}</p>
          {myCareers.map(r => {
            const gs = r.game_state as GS & { seasonNo?: number; careerOnline?: boolean }
            const nm = gs?.roomName ?? r.code
            const iAmHost = r.host_id === user?.id
            return (
              <div key={r.id} className="flex items-center gap-2 border-2 border-black rounded-xl px-3 py-2 bg-white">
                <div className="flex-1 min-w-0">
                  <p className="font-black text-black text-sm truncate" style={OSWALD}>{nm}</p>
                  <p className="text-black/60 text-[11px] font-bold">{tr('Temporada', 'Season')} {gs?.seasonNo ?? 1} · {tr('sala', 'room')} {r.code}{iAmHost ? '' : tr(' · você é convidado', ' · you are a guest')}</p>
                </div>
                <button onClick={() => resumeCareer(r)} disabled={loading}
                  className="border-2 border-black rounded-lg px-3 py-2 font-black text-xs uppercase shrink-0"
                  style={{ background: iAmHost ? GREEN : PURPLE, color: '#fff', ...OSWALD }}>
                  {iAmHost ? tr('▶️ Continuar', '▶️ Continue') : tr('↩️ Voltar', '↩️ Back')}
                </button>
                {/* 🗑️ tirar da lista: host apaga a carreira; convidado só sai dela */}
                <button onClick={() => apagarCarreira(r)} disabled={loading}
                  aria-label={iAmHost ? `${tr('Apagar a carreira', 'Delete career')} ${nm}` : `${tr('Sair da carreira', 'Leave career')} ${nm}`}
                  title={iAmHost ? tr('Apagar essa carreira', 'Delete this career') : tr('Sair dessa carreira', 'Leave this career')}
                  className="shrink-0 w-8 h-8 rounded-lg border-2 border-black font-black text-sm leading-none active:translate-y-0.5"
                  style={{ background: '#fff', color: '#B23B2E' }}>🗑️</button>
              </div>
            )
          })}
        </div>
      )}

    </>)
    return wrap(<>
      {/* 📲 COMUNIDADE DO WHATSAPP no TOPO da página de salas (13/10, Diego: "ao invés de ter no final… coloque no topo") */}
      {/* 🗂️ visual novo: um aviso só, numa faixa fina — as salas sobem pra primeira tela */}
      {COMUNIDADE_LINK && salasNovo && (onlineHub || (() => { try { return localStorage.getItem('esc-comunidade-zap-jogo-vista') === '1' } catch { return true } })()) && (
        <a href={COMUNIDADE_LINK} target="_blank" rel="noopener noreferrer" className="ll-hub-whatsapp flex items-center gap-2 rounded-xl px-3 py-2 active:translate-y-0.5"
          style={{ background: GREEN, border: `2px solid ${INK}`, color: '#fff', textDecoration: 'none' }}>
          <span className="font-bold text-[12.5px] leading-tight flex-1 min-w-0">{tr('📲 Comunidade no WhatsApp: ache gente pra jogar', '📲 WhatsApp community: find people to play')}</span>
          <span className="shrink-0 rounded-lg px-2.5 py-0.5 font-black uppercase text-[12px]" style={{ ...OSWALD, background: GOLD, color: INK, border: `2px solid ${INK}` }}>{tr('Entrar', 'Join')}</span>
        </a>
      )}
      {COMUNIDADE_LINK && !salasNovo && (
        <a href={COMUNIDADE_LINK} target="_blank" rel="noopener noreferrer" className="block rounded-2xl px-3.5 py-3 active:translate-y-0.5"
          style={{ background: '#1B7A3D', border: `3px solid ${INK}`, boxShadow: `4px 4px 0 ${INK}`, color: '#fff', textDecoration: 'none' }}>
          <p className="font-black uppercase text-[16px] leading-tight" style={OSWALD}>{tr('📲 Procurando mais gente pra jogar online?', '📲 Looking for more people to play online?')}</p>
          <p className="text-[12px] font-bold leading-snug mt-1" style={{ color: 'rgba(255,255,255,.88)' }}>{getLang() === 'en'
            ? <>We just launched the long-awaited <b style={{ color: '#fff' }}>Leilão Legends community on WhatsApp</b>. Come join us too!</>
            : <>Acabamos de criar a tão pedida <b style={{ color: '#fff' }}>Comunidade do Leilão Legends no WhatsApp</b>. Entre aqui também!</>}</p>
          <span className="inline-block mt-2 rounded-full px-3.5 py-1 font-black uppercase text-[13px]" style={{ ...OSWALD, background: '#FFC400', color: INK, border: `2px solid ${INK}`, boxShadow: `2px 2px 0 ${INK}` }}>{tr('Entrar na comunidade →', 'Join the community →')}</span>
        </a>
      )}
      {/* Arte de fundo; identidade e ações continuam sendo controles reais. */}
      <div data-editing-name={editingName} className="online-welcome rounded-2xl border-[3px] border-black overflow-hidden" style={{ boxShadow: `5px 5px 0 ${INK}` }}>
        {onlineHub && <OnlineLobbyBrand onBack={() => { clearSavedRoom(); dispatch({ type: 'GO_LOBBY' }) }} />}
        {!salasNovo && <div className="online-welcome-heading px-4 py-4 relative" style={{ background: `linear-gradient(135deg, ${PURPLE} 0%, ${PURPLE_DARK} 100%)` }}>
          <div className="absolute top-2 right-3 flex items-center gap-1.5">
            <span className="inline-block w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-white/80 text-[10px] font-black uppercase tracking-widest">Multiplayer</span>
          </div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-2xl">🔨</span>
            <p className="text-white/70 text-[10px] font-black uppercase tracking-[0.2em]">Leilão Legends</p>
          </div>
          <h1 className="font-black text-white text-[26px] leading-[1] mb-1.5" style={OSWALD}>
            {tr('CHAME A GALERA', 'CALL YOUR CREW')}
          </h1>
          <p className="text-white/90 text-[13px] leading-snug font-medium">
            {getLang() === 'en' ? <>All the adrenaline of the auction, now <b>against your friends</b>. Create the room, send the code on WhatsApp and fight for the legends.</> : <>Toda a adrenalina do leilão, agora <b>contra seus amigos</b>. Cria a sala, manda o código no zap e briguem pelas lendas.</>}
          </p>
        </div>}
        <div className="online-identity px-4 py-2 flex items-center gap-2 justify-between" style={{ background: '#1a1220' }}>
          <span className="text-white/50 text-[10px] font-black uppercase tracking-widest">{visitante ? tr('Você está só olhando', 'Just browsing') : tr('Logado como', 'Signed in as')}</span>
          {visitante ? (
            <button onClick={pedeConta} className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 border-2 font-black text-xs"
              style={{ background: GOLD, borderColor: '#000', color: '#000', ...OSWALD }}>{tr('👤 Entrar / criar conta', '👤 Sign in / create account')}</button>
          ) : editingName ? (
            <div className="flex gap-1.5 items-stretch flex-1 ml-2">
              <input autoFocus value={nameDraft} onChange={e => setNameDraft(stripEmoji(e.target.value))} maxLength={20}
                placeholder={tr('Nome do seu time', 'Your team name')} onKeyDown={e => e.key === 'Enter' && saveName()}
                className="flex-1 min-w-0 border-2 border-black rounded-md px-2 py-1 font-black text-black text-xs bg-white" />
              <button onClick={saveName} disabled={loading || !nameDraft.trim()}
                className="border-2 border-black rounded-md px-2 font-black text-xs" style={{ background: GREEN, color: '#fff', ...OSWALD }}>OK</button>
              <button onClick={() => { setEditingName(false); setNameErr('') }}
                className="border-2 border-black rounded-md px-2 font-black text-xs bg-white text-black">✕</button>
              {nameErr && <p className="w-full font-bold text-[11px] leading-tight mt-1" style={{ color: '#FFD9A0' }}>{nameErr}</p>}
            </div>
          ) : (
            <button onClick={() => { setNameDraft(user?.user_metadata?.display_name ?? ''); setEditingName(true) }}
              className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 border-2"
              style={{ background: onlineHub ? (myApoioPerk() ?? APOIO_PERKS.bege).grad : hasName ? 'rgba(255,255,255,.1)' : GOLD, borderColor: onlineHub ? '#b7ad8f' : hasName ? 'rgba(255,255,255,.3)' : '#000' }}>
              <span className="font-black text-xs" style={{ color: onlineHub ? INK : hasName ? '#fff' : '#000' }}>
                {hasName ? nameOf() : tr('Toque pra pôr o nome do time', 'Tap to set your team name')}
              </span>
              <span style={{ fontSize: 11 }}>✏️</span>
            </button>
          )}
          {/* 🔤 03/11 (Diego): aviso sutil pra quem NÃO tem plano — o nome dele não é reservado; se alguém com plano pegar, vira as iniciais */}
          {!visitante && hasName && !editingName && !canLiga && <p className="w-full m-0 text-[10.5px] font-bold leading-snug" style={{ color: 'rgba(255,255,255,.55)', flexBasis: '100%' }}>
            {tr('🔓 Seu nome ainda não é reservado: se alguém com plano usar ele, o seu vira as iniciais. ', '🔓 Your name isn’t reserved yet: if someone with a plan takes it, yours becomes the initials. ')}
            <ApoieButton startScreen="choice" trigger={open => <button onClick={() => { logApoio('🔤 nome → ver os planos'); open() }} className="underline font-black" style={{ color: GOLD, background: 'none', border: 'none', padding: 0, minHeight: 0 }}>{tr('Travar meu nome ⭐', 'Lock my name ⭐')}</button>} />
          </p>}
        </div>
      </div>

      {onlineHub && <OnlineLobbyReturn onBack={() => { clearSavedRoom(); dispatch({ type: 'GO_LOBBY' }) }} />}
      {onlineHub && <section className={nbaSala ? 'll-hub-hero ll-hub-hero-bb' : 'll-hub-hero'}><div><p>{tr('LEILÃO AO VIVO COM A GALERA', 'LIVE AUCTIONS WITH YOUR CREW')}</p><h1>{tab === 'create' ? tr('CRIE ', 'CREATE ') : 'ONLINE. '}<em>{tab === 'create' ? tr('A SUA SALA.', 'YOUR ROOM.') : tr('O LANCE É SEU.', 'YOUR BID. YOUR GAME.')}</em></h1><span>{nbaSala ? tr('Entre numa sala, monte seu quinteto e dispute o anel.', 'Join a room, build your five and chase the ring.') : tr('Entre numa sala, monte seu time e dispute a taça.', 'Join a room, build your team and compete for the trophy.')}</span></div></section>}
      {/* partida em andamento: pergunta se quer voltar ou sair */}
      {/* 🏆 06/11 (Diego): se a partida é de uma LIGA que já está em "🏆 Suas ligas", a faixa verde some — o VOLTAR mora no card da liga */}
      {resumeRoom && !(ligaOn && myLigas.some(l => l.id === resumeRoom.id)) && (
        <div className="rounded-2xl border-[3px] border-black p-3 space-y-2.5" style={{ background: GREEN, boxShadow: `4px 4px 0 ${INK}` }}>
          <p className="font-black text-white text-sm leading-tight" style={OSWALD}>{tr('⏳ Você tem uma partida em andamento', '⏳ You have a match in progress')}<br /><span className="opacity-80 text-xs">{tr('Sala', 'Room')} {resumeRoom.code}</span></p>
          <div className="flex gap-2">
            <button onClick={doResume} disabled={loading}
              className="flex-1 rounded-xl border-2 border-black bg-white text-black font-black text-sm py-2.5 active:translate-y-0.5" style={OSWALD}>
              {loading ? '...' : tr('▶️ Voltar pra partida', '▶️ Back to the match')}
            </button>
            <button onClick={leaveResume}
              className="flex-1 rounded-xl border-2 border-black font-black text-sm py-2.5 active:translate-y-0.5" style={{ background: '#E8503A', color: '#fff', ...OSWALD }}>
              {tr('🚪 Sair da sala', '🚪 Leave the room')}
            </button>
          </div>
        </div>
      )}

      {/* 📋 05/11: grátis já está numa Liga Draft e tentou entrar em outra → sai da 1ª (sim) ou fica (não) */}
      {co2Barrado && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4" style={{ background: 'rgba(0,0,0,.55)' }} onClick={() => setCo2Barrado(null)}>
          <div className="w-full max-w-[440px] rounded-2xl border-[3px] border-black p-4 space-y-3" style={{ background: '#F4ECD6', boxShadow: `4px 4px 0 ${INK}` }} onClick={e => e.stopPropagation()}>
            <p className="font-black text-[19px] uppercase leading-tight" style={{ ...OSWALD, color: INK }}>{tr('🌐 Uma carreira online por vez', '🌐 One online career at a time')}</p>
            <p className="text-[13.5px] font-bold leading-snug text-black/80">{tr('Sem plano você joga em 1 carreira online por vez. Você já está nesta aqui embaixo. Pra entrar na nova, saia dela (ou exclua, se for sua).', 'Without a plan you play 1 online career at a time. You are already in the one below. To join the new one, leave it (or delete it, if it is yours).')}</p>
            <div className="space-y-2">
              {co2Barrado.outras.map(o => (
                <div key={o.id} className="flex items-center gap-2 rounded-xl border-2 border-black bg-white px-3 py-2">
                  <span className="flex-1 min-w-0 font-black text-[14px] truncate" style={{ ...OSWALD, color: INK }}>🌐 {o.nome}{o.dono ? tr(' · você é o dono', ' · you own it') : ''}</span>
                  <button disabled={!!co2Tirando} onClick={() => { void (async () => {
                    const ok = window.confirm(o.dono ? tr(`Excluir a carreira "${o.nome}"? Ela some pra todo mundo que está nela e não dá pra desfazer.`, `Delete the career "${o.nome}"? It disappears for everyone in it and cannot be undone.`) : tr(`Sair da carreira "${o.nome}"? Seu clube fica com a máquina e você não volta mais pra ela.`, `Leave the career "${o.nome}"? Your club goes to the computer and you cannot come back.`))
                    if (!ok) return
                    setCo2Tirando(o.id)
                    const r = o.dono ? await co2Excluir(o.id) : await co2Sair(o.id)
                    setCo2Tirando(null)
                    if (r !== 'ok') { setRoomError(tr('Não deu certo agora. Tente de novo em instantes.', 'It did not work now. Try again in a moment.')); return }
                    const resto = co2Barrado.outras.filter(x => x.id !== o.id)
                    if (resto.length) { setCo2Barrado({ ...co2Barrado, outras: resto }); return }
                    const alvo = co2Barrado; setCo2Barrado(null)
                    await enterRoom(alvo.alvo, alvo.pw)
                  })() }} className="border-2 border-black rounded-lg px-2.5 py-1.5 font-black text-[12px] uppercase" style={{ ...OSWALD, background: o.dono ? '#C2452F' : '#FFC400', color: o.dono ? '#fff' : INK, boxShadow: `2px 2px 0 ${INK}` }}>
                    {co2Tirando === o.id ? '…' : o.dono ? tr('🗑️ Excluir', '🗑️ Delete') : tr('🚪 Sair', '🚪 Leave')}
                  </button>
                </div>
              ))}
            </div>
            <ApoieButton startScreen="choice" trigger={open => <button onClick={() => { logApoio('🌐 carreira online (2ª carreira) → ver os planos'); open() }} className="w-full border-2 border-black rounded-xl px-3 py-2.5 font-black text-sm uppercase" style={{ ...OSWALD, background: '#7C3AED', color: '#fff', boxShadow: `2px 2px 0 ${INK}` }}>{tr('⭐ Com plano, jogue várias ao mesmo tempo', '⭐ With a plan, play several at once')}</button>} />
            <button onClick={() => setCo2Barrado(null)} className="w-full border-2 border-black rounded-xl px-3 py-2 font-black text-sm uppercase bg-white" style={{ ...OSWALD, color: INK, boxShadow: `2px 2px 0 ${INK}` }}>{tr('Voltar', 'Back')}</button>
          </div>
        </div>
      )}
      {trocaDraft && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4" style={{ background: 'rgba(0,0,0,.55)' }} onClick={() => setTrocaDraft(null)}>
          <div className="w-full max-w-[420px] rounded-2xl border-[3px] border-black p-4 space-y-3" style={{ background: '#F4ECD6', boxShadow: `4px 4px 0 ${INK}` }} onClick={e => e.stopPropagation()}>
            <p className="font-black text-[19px] uppercase leading-tight" style={{ ...OSWALD, color: INK }}>{trocaDraft.draft ? tr('📋 Uma Liga Draft por vez', '📋 One Draft League at a time') : tr('🏆 Uma Liga da Turma por vez', '🏆 One Crew League at a time')}</p>
            <p className="text-[13.5px] font-bold leading-snug text-black/80">{tr(
              `No plano grátis você joga em ${trocaDraft.draft ? '1 Liga Draft' : '1 Liga da Turma'} por vez. Você já joga em “${trocaDraft.sair.nome}”. Pra entrar nesta, precisa sair dela.`,
              `On the free plan you play in ${trocaDraft.draft ? '1 Draft League' : '1 Crew League'} at a time. You already play in “${trocaDraft.sair.nome}”. To join this one, you need to leave it.`)}</p>
            <p className="text-[12.5px] font-black" style={{ color: '#C2452F' }}>{tr(`Quer sair de “${trocaDraft.sair.nome}” e entrar nesta?`, `Leave “${trocaDraft.sair.nome}” and join this one?`)}</p>
            <div className="grid grid-cols-2 gap-2">
              <button disabled={loading} onClick={() => { void (async () => {
                const t = trocaDraft; if (!t || !user) return
                setLoading(true); setRoomError('')
                const { error } = await supabase.from('room_players').delete().eq('room_id', t.sair.id).eq('user_id', user.id)
                if (error) { setLoading(false); setTrocaDraft(null); setRoomError(tr('Não consegui te tirar da outra liga agora. Tenta de novo.', 'Couldn\'t remove you from the other league right now. Try again.')); return }
                logApoio(`📋 saiu da ${t.draft ? 'Liga Draft' : 'liga'} ${t.sair.nome} pra entrar em outra (grátis)`)
                setTrocaDraft(null); fetchMyLigas()
                await enterRoom(t.alvo, t.pw)
              })() }} className="border-2 border-black rounded-xl px-3 py-2.5 font-black text-sm uppercase" style={{ ...OSWALD, background: GREEN, color: '#fff', boxShadow: `2px 2px 0 ${INK}` }}>
                {tr('✅ Sim, sair e entrar', '✅ Yes, leave and join')}
              </button>
              <button onClick={() => setTrocaDraft(null)} className="border-2 border-black rounded-xl px-3 py-2.5 font-black text-sm uppercase bg-white" style={{ ...OSWALD, color: INK, boxShadow: `2px 2px 0 ${INK}` }}>
                {tr('✋ Não, ficar', '✋ No, stay')}
              </button>
            </div>
            <ApoieButton startScreen="choice" trigger={open => <button onClick={() => { logApoio(`📋 ${trocaDraft.draft ? 'liga draft' : 'minhas ligas'} (2ª liga) → ver os planos`); open() }} className="w-full border-2 border-black rounded-xl px-3 py-2 font-black text-[13px] uppercase" style={{ ...OSWALD, background: GOLD, color: INK }}>{tr('⭐ Com qualquer plano: joga nas duas e cria as suas ligas', '⭐ Any plan: play in both and create your own leagues')}</button>} />
          </div>
        </div>
      )}

      {/* 🏆 MINHAS LIGAS — a sala que fica de pé. Vem ANTES das carreiras porque
          é a que tem hora marcada: é o que a pessoa abre o jogo pra ver. */}
      {ligaOn && !(onlineHub && tab === 'create') && (myLigas.length > 0 || showLeagues || meusPedidos.length > 0) && (
        <div id="ll-minhas-ligas" className="ll-hub-leagues rounded-2xl border-[3px] border-black p-3 space-y-2" style={{ background: '#FFF4CF', boxShadow: `4px 4px 0 ${INK}` }}>
          <p className="font-black text-sm" style={{ ...OSWALD, color: '#7a4d00' }}>{tr('🏆 Suas ligas', '🏆 Your leagues')}</p>
          {/* 🙋 06/11: os MEUS pedidos de vaga (liga já começada). Aceito = entra na virada da temporada */}
          {meusPedidos.map(p => (
            <div key={p.id} className="border-2 border-black rounded-xl px-3 py-2 bg-white">
              <p className="font-black text-black text-sm truncate" style={OSWALD}>{p.nome_liga}</p>
              {p.status === 'aceito' ? <>
                <p className="text-[12px] font-bold mt-1 rounded-lg border-2 border-dashed border-[#a87b00] px-2 py-1" style={{ background: '#FFF4CF' }}>{tr('✅ Você foi aceito! Entra na próxima temporada, no time que o dono escolheu. Quando a temporada acabar e a sala de espera abrir, toque em ENTRAR.', '✅ You were accepted! You join next season, in the team the owner picked. When the season ends and the waiting room opens, tap JOIN.')}</p>
                <button onClick={() => { void (async () => {
                  const { data: rd } = await supabase.from('game_rooms').select('*').eq('id', p.room_id).maybeSingle()
                  if (!rd) { setRoomError(tr('Essa liga não existe mais.', 'That league no longer exists.')); return }
                  setLoading(true); setRoomError('')
                  await enterRoom(rd as RoomInfo, undefined, true)
                  setLoading(false)
                })() }} disabled={loading} className="w-full mt-1.5 border-2 border-black rounded-lg py-1.5 font-black text-[12px] text-white" style={{ background: GREEN, ...OSWALD }}>{tr('▶️ Entrar', '▶️ Join')}</button>
              </> : <p className="text-[11.5px] font-bold text-black/60 mt-0.5">{tr('⏳ Pedido enviado — esperando o dono responder.', '⏳ Request sent — waiting for the owner.')}</p>}
            </div>
          ))}
          {myLigas.length===0&&<p className="text-sm font-semibold text-black/70">{tr('Suas ligas aparecem aqui quando você criar uma ou entrar por convite. Liga Draft também fica nesta lista.','Your leagues appear here after you create one or join by invitation. Draft leagues also appear here.')}</p>}
          {myLigas.map(r => {
            const gs = r.game_state as GS
            const nm = gs?.roomName ?? r.code
            const q = quandoLiga(gs?.ligaAt)
            const souDono = (r.liga_dono ?? r.host_id) === user?.id
            return (
              <div key={r.id} className="ll-hub-league border-2 border-black rounded-xl px-3 py-2 bg-white">
                <div className="ll-hub-league-summary flex items-center gap-2">
                  <div className="ll-hub-league-main flex-1 min-w-0">
                    <p className="font-black text-black text-sm truncate" style={OSWALD}>{nm}</p>
                    {/* 🗂️ visual novo: a liga como um clube — temporada, técnicos e o dia, em caixinhas */}
                    {salasNovo && !onlineHub && (
                      <div className="grid grid-cols-3 gap-1.5 my-1.5">
                        {([[`T${(gs as GS & { seasonNo?: number })?.seasonNo ?? 1}`, tr('temp.', 'season')], [String(r.count), tr('técnicos', 'managers')], [gs?.ligaFechada ? tr('sem bots', 'no bots') : tr('com bots', 'with bots'), tr('tabela', 'table')]] as [string, string][]).map(([v, lb]) => (
                          <div key={lb} className="border-2 border-black rounded-lg px-1 py-1 text-center bg-[#FFF8E1]">
                            <b className="block text-[14px] leading-none text-black" style={OSWALD}>{v}</b>
                            <span className="block text-[8.5px] font-black uppercase truncate" style={{ color: '#5a5647' }}>{lb}</span>
                          </div>
                        ))}
                      </div>
                    )}
                    <p className="text-black/60 text-[11px] font-bold">{onlineHub && <b>{tr('TEMPORADA', 'SEASON')} {(gs as GS & { seasonNo?: number })?.seasonNo ?? 1} · </b>}👥 {r.count} · {r.code} · {gs?.ligaFechada ? tr('sem bots', 'no bots') : tr('com bots', 'with bots')}{souDono ? '' : tr(' · você é convidado', ' · you are a guest')}</p>
                    <p className="font-black text-[11.5px]" style={{ ...OSWALD, color: q.cor }}>📅 {q.txt}</p>
                  </div>
                  <button onClick={() => joinFromList(r)} disabled={loading}
                    className="border-2 border-black rounded-lg px-3 py-2 font-black text-xs uppercase shrink-0"
                    style={{ background: GREEN, color: '#fff', ...OSWALD }}>
                    {r.status === 'started' ? tr('↩️ Voltar', '↩️ Back') : tr('▶️ Entrar', '▶️ Join')}
                  </button>
                </div>
                {/* ✏️🗑️ MEXER NA LIGA SEM ENTRAR NELA (Diego 22/08). Só pro DONO:
                    convidado nem vê os botões, pra não dar a entender que ele pode
                    apagar a liga dos outros. */}
                {souDono && cardEdit !== r.id && (
                  <div className="ll-hub-league-actions flex gap-2 mt-2">
                    {/* 📤 CONVIDAR NA PORTA DA FRENTE (31/08). O convite existia só
                        DENTRO da sala, e lá no fim de tudo — depois do dia marcado,
                        do remarcar e da regra do ranking. Um amigo do Diego criou a
                        liga e não achou como chamar a turma: *"criou o Minhas Ligas
                        mas n soube aonde manda o convite pros amigos dele"*. Este é
                        o primeiro lugar que o dono olha depois de criar, então é
                        aqui que o botão tem que estar. Só pro DONO, igual Editar e
                        Excluir — convidado não vê. */}
                    {/* 🔓 apertar CONVIDAR já quer dizer "quero gente nova aqui" —
                        então, se a liga ficou trancada em "started" depois de uma
                        noite de jogo, ela reabre AQUI, na mesma batida. Não é
                        automático: é o dono apertando. Se a partida está viva ou
                        no meio de uma temporada, ele lê o porquê e nada muda. */}
                    <button onClick={() => { void (async () => {
                      // 📤 06/11 (Diego: "aperta e não acontece nada"): o Convidar só MANDA o convite (código + senha + link). Ele não
                      // mexe mais na sala — quem chega numa liga já começada cai no 🙋 pedido e o dono aceita aqui no quadro.
                      await shareInvite(r.code, nm, { at: gs?.ligaAt })
                    })() }}
                      className="flex-1 border-2 border-black rounded-lg py-1.5 font-black text-[11.5px] text-white active:translate-y-0.5" style={{ background: PURPLE, ...OSWALD }}>
                      {tr('📤 Convidar', '📤 Invite')}
                    </button>
                    <OnlineLeagueManage enabled={onlineHub}>
                    <button onClick={() => {
                      const d = gs?.ligaAt ? new Date(gs.ligaAt) : new Date()
                      const pad = (n: number) => String(n).padStart(2, '0')
                      setCardNome(nm)
                      setCardData(`${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`)
                      setCardHora(`${pad(d.getHours())}:${pad(d.getMinutes())}`)
                      setCardBots(!gs?.ligaFechada)
                      setCardTam((gs as GS & { tamanhoLiga?: number })?.tamanhoLiga === 10 ? 10 : 20)
                      setCardTurno(!!(gs as GS & { turnoUnico?: boolean })?.turnoUnico)
                      setCardProx20(false)
                      // 📏📅 o que já está marcado pra PRÓXIMA temporada (liga começada guarda à parte)
                      void supabase.rpc('esc_liga_formato_prox_ler', { p_room: r.id }).then(({ data }) => {
                        const f = data as { tamanho?: number; turno_unico?: boolean } | null
                        if (f && (f.tamanho === 10 || f.tamanho === 20)) { setCardTam(f.tamanho); setCardTurno(!!f.turno_unico); setCardProx20(f.tamanho === 20) }
                      }, () => {})
                      setCardPw('') // nunca herda o que foi digitado numa outra liga
                      setCardEdit(r.id)
                    }} className="flex-1 border-2 border-black rounded-lg py-1.5 font-black text-[11.5px] bg-white text-black active:translate-y-0.5" style={OSWALD}>
                      {tr('✏️ Editar', '✏️ Edit')}
                    </button>
                    <button onClick={() => { void excluirLigaId(r.id, nm, souDono) }}
                      className="flex-1 border-2 border-black rounded-lg py-1.5 font-black text-[11.5px] active:translate-y-0.5"
                      style={{ background: '#E8503A', color: '#fff', ...OSWALD }}>
                      {tr('🗑️ Excluir', '🗑️ Delete')}
                    </button>
                    </OnlineLeagueManage>
                  </div>
                )}
                {/* 🙋 06/11: PEDIDOS PRA ENTRAR (só o dono vê). Aceitar = escolher em qual time a pessoa entra (bot, ou no lugar de alguém);
                    ela entra na VIRADA da temporada, nunca no meio. */}
                {souDono && cardEdit !== r.id && (pedidosDono[r.id]?.length ?? 0) > 0 && (() => {
                  const peds = pedidosDono[r.id] ?? []
                  const novos = peds.filter(p => p.status === 'pendente').length
                  return <div className="mt-2">
                    <button onClick={() => setPedOpen(o => o === r.id ? null : r.id)} className="w-full border-2 border-black rounded-lg py-1.5 font-black text-[12px] active:translate-y-0.5"
                      style={{ background: GOLD, color: INK, boxShadow: `2px 2px 0 ${INK}`, ...OSWALD }}>
                      {tr('🙋 Pedidos pra entrar', '🙋 Join requests')} {novos > 0 && <span className="ml-1 rounded-full border-2 border-black px-1.5 text-white" style={{ background: '#E8503A' }}>{novos}</span>}
                    </button>
                    {pedOpen === r.id && <div className="mt-1.5 border-t-2 border-dashed border-black/20 pt-1">
                      {peds.map(p => (
                        <div key={p.id} className="py-1.5 border-b border-black/10">
                          <div className="flex items-center gap-1.5">
                            <span className={`flex-1 min-w-0 truncate font-black text-[13px] ${p.pago ? 'text-black' : 'text-black/40'}`}>{p.nome || tr('Técnico', 'Manager')}</span>
                            {!p.pago ? <span className="text-[10.5px] font-bold text-black/50">{tr('🔒 precisa de plano', '🔒 needs a plan')}</span>
                              : p.status === 'aceito' ? <span className="text-[10.5px] font-black" style={{ color: GREEN }}>{tr('✅ entra na virada', '✅ joins next season')}</span>
                              : <button onClick={() => void abreAceite(r.id, p)} className="${BTN} px-2 py-0.5 text-[11px] text-white" style={{ background: GREEN, ...OSWALD }}>{tr('✅ Aceitar', '✅ Accept')}</button>}
                            <button onClick={() => void respondePedido(p, false)} aria-label={tr('Recusar', 'Decline')} className="${BTN} px-1.5 py-0.5 text-[11px] bg-white text-black" style={OSWALD}>✕</button>
                          </div>
                          {aceitando?.ped.id === p.id && (
                            <div className="mt-1.5 rounded-xl border-2 border-black p-2" style={{ background: '#FFF4CF' }}>
                              <p className="font-black text-[13px]" style={OSWALD}>{tr(`${p.nome || 'Ele'} entra no lugar de…`, `${p.nome || 'They'} take the place of…`)}</p>
                              <p className="text-[10.5px] font-bold text-black/60">{tr('Ele assume o time como está: elenco, caixa e lugar no draft.', 'They take over the team as it is: squad, cash and draft spot.')}</p>
                              {aceitando.times === null ? <p className="text-[11px] font-bold mt-1">⏳</p> : (() => {
                                const ts = aceitando.times
                                const bots = ts.filter(t => !t.humano).sort((a, b) => b.pts - a.pts)
                                const gente = ts.filter(t => t.humano && t.uid && t.uid !== (r.liga_dono ?? r.host_id))
                                const op = (k: string, sel: boolean, lb: string, sub: string, f: () => void) => (
                                  <button key={k} onClick={f} className="w-full flex justify-between items-center mt-1 border-2 border-black rounded-lg px-2 py-1 text-[12px] font-black text-left"
                                    style={{ background: sel ? GOLD : '#fff', boxShadow: sel ? `2px 2px 0 ${INK}` : 'none' }}><span className="truncate">{lb}</span><span className="text-[10.5px] text-black/55 shrink-0 ml-2">{sub}</span></button>)
                                return <>
                                  {bots.length > 0 && <p className="font-black text-[10px] uppercase tracking-wider text-black/50 mt-1.5" style={OSWALD}>{tr('🤖 Times de bot', '🤖 Bot teams')}</p>}
                                  {bots.map(t => op(`b${t.id}`, aceitando.alvo?.bot === t.id, `🤖 ${t.nome}`, `${t.pts} pts`, () => setAceitando(a => (a ? { ...a, alvo: { bot: t.id } } : a))))}
                                  {gente.length > 0 && <p className="font-black text-[10px] uppercase tracking-wider text-black/50 mt-1.5" style={OSWALD}>{tr('👤 Ou no lugar de alguém (ele sai da liga)', '👤 Or replacing someone (they leave the league)')}</p>}
                                  {gente.map(t => op(`h${t.id}`, aceitando.alvo?.uid === t.uid, t.nome, `${t.pts} pts`, () => setAceitando(a => (a ? { ...a, alvo: { uid: t.uid! } } : a))))}
                                  {/* 🏟️ 06/11 (Diego): liga CHEIA de gente (nenhum bot) — o aviso ajuda o dono: ou alguém sai, ou ele marca 20 times */}
                                  {ts.length > 0 && bots.length === 0 && <>
                                    <p className="text-[10.5px] font-bold mt-1.5 rounded-lg border-2 border-black px-2 py-1" style={{ background: '#FFE3DC' }}>{tr('🏟️ Sua liga está cheia de gente (nenhum bot). Pra pôr mais alguém sem tirar ninguém: ✏️ Editar → 20 times. Na próxima temporada entram 10 bots e ele fica com um deles.', '🏟️ Your league is full of people (no bots). To add someone without removing anyone: ✏️ Edit → 20 teams. Next season 10 bots join and they take one of them.')}</p>
                                    {op('bnovo', aceitando.alvo?.bot === -1, tr('🤖 Um dos bots novos (liga de 20)', '🤖 One of the new bots (20-team league)'), tr('próx. temporada', 'next season'), () => setAceitando(a => (a ? { ...a, alvo: { bot: -1 } } : a)))}
                                  </>}
                                  {!ts.length && <p className="text-[11px] font-bold mt-1">{tr('A liga ainda não jogou: aceita e ele entra como mais um time.', 'The league has not played yet: accept and they join as one more team.')}</p>}
                                </>
                              })()}
                              <p className="text-[10.5px] font-bold mt-1.5 rounded-lg border-2 border-dashed border-[#a87b00] px-2 py-1">{tr('⏳ Ele entra na virada da temporada, nunca no meio. Se você escolheu alguém, ele sai da liga nessa hora.', '⏳ They join at the turn of the season, never mid-season. If you picked someone, that person leaves the league then.')}</p>
                              <div className="flex gap-1.5 mt-1.5">
                                <button disabled={!!aceitando.times?.length && !aceitando.alvo} onClick={() => void respondePedido(p, true, aceitando.alvo ?? { bot: -1 })}
                                  className="flex-1 ${BTN} py-1.5 text-[12px] text-white disabled:opacity-40" style={{ background: GREEN, ...OSWALD }}>{tr('✅ Confirmar', '✅ Confirm')}</button>
                                <button onClick={() => setAceitando(null)} className="flex-1 ${BTN} py-1.5 text-[12px] bg-white text-black" style={OSWALD}>{tr('Cancelar', 'Cancel')}</button>
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>}
                  </div>
                })()}
                {souDono && cardEdit === r.id && (
                  <div className="mt-2 rounded-xl border-2 border-black p-2.5" style={{ background: '#FFF4CF' }}>
                    <p className="font-black text-[10.5px] uppercase tracking-wider text-black/50 mb-1" style={OSWALD}>{tr('🖋️ Nome da liga', '🖋️ League name')}</p>
                    <input value={cardNome} maxLength={24} onChange={e => setCardNome(stripEmoji(e.target.value))}
                      className="w-full border-2 border-black rounded-lg px-2.5 py-1.5 font-black text-black text-sm bg-white" style={OSWALD} />
                    {/* 🔒 TROCAR A SENHA SEM ENTRAR NA SALA (29/08). A senha virou
                        obrigatória hoje, e isso criava uma armadilha: quem esquecesse
                        a própria senha nunca mais poria um amigo novo — o dono ENTRA
                        sem senha, mas a liga ficaria trancada pros outros pra sempre,
                        e a única saída seria excluir tudo. Ninguém consegue LER a
                        senha (o banco só guarda o embaralhado), então o certo é poder
                        TROCAR: em branco = mantém a que está. */}
                    <p className="font-black text-[10.5px] uppercase tracking-wider text-black/50 mt-2.5 mb-1" style={OSWALD}>{tr('🔒 Trocar a senha', '🔒 Change the password')}</p>
                    <input value={cardPw} maxLength={24} onChange={e => setCardPw(e.target.value)}
                      placeholder={tr('Deixe em branco pra manter a atual', 'Leave blank to keep the current one')}
                      className="w-full border-2 border-black rounded-lg px-2.5 py-1.5 font-black text-black text-sm bg-white" style={OSWALD} />
                    <p className="font-black text-[10.5px] uppercase tracking-wider text-black/50 mt-2.5 mb-1" style={OSWALD}>{tr('📅 Quando vocês jogam', '📅 When you play')}</p>
                    <div className="flex gap-2">
                      <input type="date" value={cardData} onChange={e => setCardData(e.target.value)}
                        className="flex-1 min-w-0 border-2 border-black rounded-lg px-2 py-1.5 font-black text-black text-sm bg-white" style={OSWALD} />
                      <input type="time" value={cardHora} onChange={e => setCardHora(e.target.value)}
                        className="w-[96px] border-2 border-black rounded-lg px-2 py-1.5 font-black text-black text-sm bg-white" style={OSWALD} />
                    </div>
                    <p className="font-black text-[10.5px] uppercase tracking-wider text-black/50 mt-2.5 mb-1" style={OSWALD}>{tr('🤖 Bots na tabela', '🤖 Bots in the table')}</p>
                    <div className="flex border-2 border-black rounded-lg overflow-hidden">
                      {([[false, tr('Sem bots', 'No bots')], [true, tr('Com bots até 20', 'With bots up to 20')]] as [boolean, string][]).map(([v, lb], i) => (
                        <button key={lb} onClick={() => setCardBots(v)}
                          className={`flex-1 font-black ${i ? 'border-l-2 border-black' : ''}`}
                          style={{ padding: '7px 2px', fontSize: 11, background: cardBots === v ? GOLD : '#fff', color: '#000', ...OSWALD }}>
                          {lb}
                        </button>
                      ))}
                    </div>
                    {/* 📏📅 06/11: PRÓXIMA TEMPORADA — vale na virada (o banco só muda com a liga parada); 20 não volta pra 10 */}
                    {(() => {
                      const tamAtual = (gs as GS & { tamanhoLiga?: number })?.tamanhoLiga === 10 && !cardProx20 ? 10 : 20 // (já marcou 20 pra próxima: não volta)
                      const jaJogou = ((gs as GS & { seasonNo?: number })?.seasonNo ?? 0) >= 1
                      return <>
                        <p className="font-black text-[10.5px] uppercase tracking-wider text-black/50 mt-2.5 mb-1" style={OSWALD}>{tr('🏟️ Times na liga (próxima temporada)', '🏟️ Teams in the league (next season)')}</p>
                        <div className="flex border-2 border-black rounded-lg overflow-hidden">
                          {([10, 20] as const).map((v, i) => {
                            const trava = v === 10 && tamAtual === 20 && jaJogou
                            return <button key={v} disabled={trava} onClick={() => setCardTam(v)} className={`flex-1 font-black ${i ? 'border-l-2 border-black' : ''} disabled:opacity-40`}
                              style={{ padding: '7px 2px', fontSize: 11, background: cardTam === v ? GOLD : '#fff', color: '#000', ...OSWALD }}>{v}{trava ? ' 🔒' : ''}</button>
                          })}
                        </div>
                        {tamAtual === 20 && jaJogou && <p className="text-black/55 text-[10.5px] font-bold mt-1 leading-snug">{tr('De 20 não volta pra 10 (teria que tirar times). De 10 pra 20 pode: entram bots.', 'From 20 it cannot go back to 10 (teams would have to leave). From 10 to 20 is fine: bots join.')}</p>}
                        {cardTam === 20 && <>{/* ⚡ só ida = 19 rodadas, só na liga de 20 (mesma régua da sala: turnoUnicoVale) */}
                        <p className="font-black text-[10.5px] uppercase tracking-wider text-black/50 mt-2.5 mb-1" style={OSWALD}>{tr('📅 Rodadas', '📅 Rounds')}</p>
                        <div className="flex border-2 border-black rounded-lg overflow-hidden">
                          {([[false, tr('38 · ida e volta', '38 · home and away')], [true, tr('19 · só ida', '19 · single round')]] as [boolean, string][]).map(([v, lb], i) => (
                            <button key={String(v)} onClick={() => setCardTurno(v)} className={`flex-1 font-black ${i ? 'border-l-2 border-black' : ''}`}
                              style={{ padding: '7px 2px', fontSize: 11, background: cardTurno === v ? GOLD : '#fff', color: '#000', ...OSWALD }}>{lb}</button>
                          ))}
                        </div></>}
                        <p className="text-black/55 text-[10.5px] font-bold mt-1 leading-snug">{tr('Times e rodadas valem a partir da próxima temporada.', 'Teams and rounds apply from next season.')}</p>
                      </>
                    })()}
                    {!cardBots && <p className="text-black/55 text-[10.5px] font-bold mt-1 leading-snug">{tr('⚠️ Sem bots só vale com 4 ou mais pessoas. Com menos, a liga completa com bots.', '⚠️ No bots only applies with 4 or more people. With fewer, the league fills up with bots.')}</p>}
                    <div className="flex gap-2 mt-2.5">
                      <button onClick={async () => {
                        const nome = cardNome.trim()
                        if (!nome) { setRoomError(tr('A liga precisa de um nome.', 'The league needs a name.')); return }
                        const quando = new Date(`${cardData}T${cardHora}`)
                        if (isNaN(quando.getTime())) { setRoomError(tr('Confira o dia e a hora.', 'Check the day and time.')); return }
                        const ok = await patchLigaId(r.id, { roomName: nome, ligaAt: quando.toISOString(), ligaFechada: !cardBots, ...(cardPw.trim() ? { senhaNova: cardPw.trim() } : {}) })
                        if (!ok) return
                        if (!await salvaFormato(r, cardTam, cardTurno)) { fetchMyLigas(); return } // 📏📅 06/11
                        setCardPw(''); setCardEdit(null); fetchMyLigas()
                      }} className="flex-1 border-2 border-black rounded-lg py-2 font-black text-[11.5px]"
                        style={{ background: GREEN, color: '#fff', ...OSWALD }}>
                        {tr('✅ Salvar', '✅ Save')}
                      </button>
                      <button onClick={() => setCardEdit(null)}
                        className="flex-1 border-2 border-black rounded-lg py-2 font-black text-[11.5px] bg-white text-black" style={OSWALD}>
                        {tr('Cancelar', 'Cancel')}
                      </button>
                    </div>
                    <p className="text-black/45 text-[10px] font-bold mt-2 leading-snug">
                      {getLang() === 'en' ? <>Change all of this whenever you like, in the same league — <b>no trophy is lost</b>.</> : <>Muda tudo isso quando quiser, na mesma liga — <b>nenhum troféu se perde</b>.</>}
                    </p>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}

      {/* 🌐 01/12: as carreiras online logo depois de "Suas ligas" — ▶ Continuar igual à Liga Draft (só quem tem a carreira online) */}
      {co2On && !(onlineHub && tab === 'create') && <Co2SuasCarreiras onlineHub={onlineHub} onAbre={(id, volta) => { setCo2Volta(!!volta); setCo2Espera(id) }} />}
      {/* 🗂️ visual novo: carreiras descem pro pé da página, pra as salas aparecerem primeiro */}
      {!salasNovo && blocoCarreiras}
      {/* Navegação visual: usa os destinos e a trava de visitantes existentes. */}
      {bbSeletor && phase === 'menu' && (
        <div className="ll-hub-esporte"><div className="ll-hub-esporte-pill" role="group" aria-label={tr('Qual jogo', 'Which game')}>
          {(['futebol', 'basquete'] as const).map(e => {
            const ativo = esporteSala === e
            const n = ativo ? openRooms.length : salasOutroJogo
            return <button key={e} type="button" data-livre="1" aria-pressed={ativo} className={ativo ? (e === 'futebol' ? 'on-fut' : 'on-bb') : undefined}
              onClick={() => { if (ativo) return; setOpenRooms([]); setSalasOutroJogo(openRooms.length); setTab('open'); setShowLeagues(false); setRoomError(''); trocaEsporteSala(e) }}>
              {e === 'futebol' ? tr('⚽ Futebol', '⚽ Football') : tr('🏀 Basquete', '🏀 Basketball')}{n != null && <i>{n}</i>}
            </button>
          })}</div>
          <p>{tr('O número é quantas salas estão abertas agora em cada jogo. Tocou, troca na hora.', 'The number is how many rooms are open right now in each game. Tap to switch.')}</p>
        </div>
      )}
      <nav className="online-tabs flex border-[3px] border-black rounded-xl overflow-hidden" aria-label={tr('Navegação do Online', 'Online navigation')}>
        {(onlineHub ? [{id:'open' as const,label:tr('Salas abertas','Open rooms')}, {id:'create' as const,label:tr('Criar sala','Create room')}, {id:'join' as const,label:tr('Entrar por código','Join by code')}] : TABS).map(t => (
          <button key={t.id} data-livre={t.id !== 'create' ? '1' : undefined} aria-current={tab === t.id && !showLeagues ? 'page' : undefined} onClick={() => { setTab(t.id); setShowLeagues(false); setRoomError('') }}
            className="flex-1 py-2.5 font-black text-xs uppercase" style={{ backgroundColor: tab === t.id && !showLeagues ? PURPLE : '#fff', color: tab === t.id && !showLeagues ? '#fff' : '#000', ...OSWALD }}>
            {t.label}{salasLista && t.id === 'open' && openRooms.length > 0 ? (onlineHub ? <span className="ll-hub-nav-count"> {openRooms.length}</span> : ` (${openRooms.length})`) : ''}
          </button>
        ))}
        {onlineHub && ligaOn && <button type="button" data-livre="1" aria-current={showLeagues ? 'page' : undefined} onClick={() => {setTab('open');setShowLeagues(true);setRoomError('')}} style={{background:showLeagues?PURPLE:'#fff',color:showLeagues?'#fff':INK,...OSWALD}}>{tr('Suas ligas','Your leagues')}<span className="ll-hub-nav-count"> {myLigas.length}</span></button>}
      </nav>

      {tab === 'create' && contaNovaFim && contaNovaFim > Date.now() && <ContaNovaLegenda fim={contaNovaFim} />}
      {tab === 'create' && salaDiaUsada && !verCriarMesmoAssim && !limiteDia && <>
        <LimiteSalaVenda onPagou={() => { setSalaDiaUsada(false); setVerCriarMesmoAssim(true) }} />
        <button type="button" onClick={() => setVerCriarMesmoAssim(true)} style={{ display: 'block', margin: '4px auto 10px', background: 'none', border: 'none', color: 'rgba(255,255,255,.7)', fontSize: 12.5, fontWeight: 800, textDecoration: 'underline', cursor: 'pointer' }}>{tr('ver as opções de sala mesmo assim', 'see the room options anyway')}</button>
      </>}
      {tab === 'create' && !(salaDiaUsada && !verCriarMesmoAssim && !limiteDia) && (() => {
        const createV01 = onlineHub && criar2
        const passosOn = criarPassos && createV01 // 🧭 09/12: uma decisão por tela
        const isCareer = canCareer && roomMode === 'carreira'
        const isElenco = salaElenco && roomMode === 'elenco'
        // 🔨 CRIAR SALA v2 (29/08) — "1 decisão + o botão". Ver o comentário do
        // `CRIAR2_GERAL` em sport.ts. A tela ANTIGA continua inteira logo abaixo:
        // a v2 só põe os cartões e o botão NA FRENTE e recolhe as seções num
        // ⚙️ Ajustes. Nenhuma opção foi removida nem reescrita — por isso desligar
        // a trava devolve a tela de sempre, sem cicatriz.
        // `on` = dá pra escolher · `emTeste` = o PÚBLICO ainda não tem (leva o selo
        // EM BREVE e a linha explicando que criar libera depois).
        // 🌍 A COPA DO MUNDO NÃO É UM MODO — e isso é ordem do Diego (01/09), depois
        // de ver a tela: *"o que você fez, cara. Não pode ter a Copa do Mundo aí
        // junto de rápido, bafo e etc"*. Ele tem razão: esta lista responde "o que
        // vocês vão JOGAR", e a Copa não é um jeito de jogar — é o que acontece
        // DEPOIS da liga, igual à Copa dos 8 e à Libertadores. O lugar dela é o
        // seletor "Depois da liga" (🌍 Liga + Mundo), e é só lá. NÃO REPOR AQUI.
        // 🗂️ 26/10 (mockup v5 aprovado: *"agora pode publicar pra todos"*): ⭐ = precisa de plano pra CRIAR (quem tem plano usa
        // normal; jogar é sempre grátis) · `meta` = ainda não lançado: abre quando o Instagram bater N mil seguidores (faixa roxa)
        const TODOS_MODOS: { v: typeof roomMode; draft?: boolean; minha?: boolean; kings?: boolean; vice?: boolean; /** faixa em cima do cartão (👑 Kings: quem pode ver) */ topo?: string; ic: string; nome: string; frase: string; on: boolean; selo?: string; seloVerde?: boolean; emTeste?: boolean; estrela?: boolean; meta?: number }[] = [
          { v: 'rapido', ic: '⚡', nome: tr('Rápido', 'Quick'), frase: tr('Uma temporada. Começa agora.', 'One season. Starts now.'), on: true },
          { v: 'liga', ic: '🏆', nome: tr('Liga da Turma', 'Crew League'), frase: tr('O mesmo leilão das salas rápidas, mas numa liga só com os seus amigos, que não acaba.', 'The same auction as the quick rooms, but in a league just with your friends that never ends.'), on: ligaOn, estrela: true },
          // 📋 LIGA DRAFT (02/11, Diego: *"não quero mais aquela liga draft… agora o minhas ligas draft vai ser o liga draft… coloque ele lá
          // pra todos mas não libere… meta de 2k seguidores"*). A antiga (1ª temporada fraca, 60 s) não se cria mais — salas antigas seguem.
          // Aparece pra todos com a faixa da meta; só quem está em MINHA_LIGA_DRAFT_TESTERS (sport.ts) cria.
          { v: 'liga' as const, draft: true, minha: true, ic: '📋', nome: 'Liga Draft', frase: tr('1ª temporada no leilão. Depois, draft a cada temporada.', 'Season 1 at auction. Then a draft every season.'), on: ligaOn && minhaOn, emTeste: !minhaOn, estrela: true, ...(minhaOn ? {} : { meta: 2 }) } /* 🏷️ 19/11: sem o NOVO (Diego) */, // 🟢 05/11: liberada pra todos (MINHA_LIGA_DRAFT_GERAL) — a faixa da meta some e entra o selo NOVO
          // 👑 11/11 (Diego: *"Kings League tem que estar em cima, junto com Liga Draft e outros"*): um MODO da sala, só pras contas da Kings
          ...(kingsVe && !nbaSala ? [{ v: 'rapido' as const, kings: true, ic: '👑', nome: 'Kings League', frase: tr('7 contra 7, 10 times e as regras da Kings League Brasil.', '7 v 7, 10 teams and the Kings League Brasil rules.'), on: true, selo: tr('NOVO', 'NEW'), seloVerde: true }] : []),
          // 🌴 19/11 (Diego: *"pode fazer adorei"*): Vice City, o pregão aberto com cartas de golpe — só pra quem `useViceCity` libera
          // 🔜 19/11 (Diego: *"coloque p todos só q rosa o fundo e em breve. N deixe apertarem"*): todo mundo VÊ o cartão (fundo rosa,
          // EM BREVE) mas não aperta; só quem `useViceCity` libera joga.
          ...(!nbaSala ? [{ v: 'rapido' as const, vice: true, ic: '🌴', nome: 'Vice City', frase: tr('Pregão aberto com cartas de golpe: roube, trave e ferre os rivais.', 'Open auction with heist cards: steal, block and wreck your rivals.'), on: viceVe, ...(viceVe ? { selo: tr('NOVO', 'NEW'), seloVerde: true } : {}) /* 🏷️ 21/11 (Diego: "vice City deixe como novo tb") */ }] : []),
          { v: 'elenco', ic: '🃏', nome: 'Bafo', frase: tr('Suas cartas de campeão em jogo: o campeão toma 1 de alguém.', 'Your champion cards at stake: the champion takes 1 from someone.'), on: salaElenco, selo: tr('NOVO', 'NEW'), seloVerde: true }, // 🏷️ 21/11 (Diego: "o bafo remova o selo roxo e coloque novo")
          { v: 'carreira', ic: '🌐', nome: nbaSala ? tr('Carreira', 'Career') : tr('Carreira online', 'Online career'), frase: nbaSala ? tr('Street League → G League → NBA — sobe de andar.', 'Street League → G League → NBA — climb the tiers.') : tr('A carreira com os amigos: cada um com o seu clube.', 'Career with your friends: everyone runs a club.'), on: nbaSala ? canCareer : false, emTeste: true, estrela: true, meta: nbaSala ? 7 : 5 }, // 🌐 11/12 (Diego: "tem q aparecer p todos já o carreira online sem poder criar nada… botão de seguir no Instagram… meta de 5k"): no futebol é a VITRINE travada da carreira online (quem testa vê o cartão de verdade, abaixo)
        ]
        // 🏀 no BidLegends existem Rápido, Minhas ligas e a 🌐 Carreira (online do basquete).
        // O Bafo é do futebol — some da lista aqui pra não mostrar cartão que não abre.
        const MODOS = TODOS_MODOS.filter(m => (m.v !== 'elenco' || salaElenco) && (m.v !== 'carreira' || nbaSala || !co2On) /* 🌐 11/12: quem não testa a carreira online vê a vitrine travada dela */ /* 🙈 21/11 (Diego: "oculte esse carreira daí, não precisa deixar aparecendo"): só no futebol */ && (!nbaSala || ((m.v === 'rapido' || m.v === 'liga' || m.v === 'carreira') && !(m.draft && !m.minha))))
          // 🏀 18/11 (Diego: *"qd eu liberar p rapaziada vai ser rotineiro só p modo rápido.. liga da turma e liga draft ficará com selo em
          // breve, carreira online também"*): no basquete só o ⚡ Rápido cria sala; os outros aparecem com EM BREVE (sem configurar, sem criar).
          .map(m => nbaSala && ((m.v === 'liga' && !BASQUETE_LIGAS_ONLINE) || (m.v === 'carreira' && !BASQUETE_CARREIRA_ONLINE)) ? { ...m, on: false, emTeste: true, selo: undefined } : m) // 🃏 26/10 (Diego: "o bafo deixa oculto, pra não confundir"): o Bafo só aparece pra conta que já pode criar // 📋🏀 10/11: a Liga Draft de hoje (minha) também no basquete, com o baralho da NBA; a antiga continua só no futebol
        // 🏆 O quadro da liga (nome, dia/hora, senha, bots) vira uma peça só, usada
        // em DOIS lugares: na v2 ela sobe pra junto dos cartões — porque é a
        // configuração DAQUELE modo, não "o básico" da sala (bronca do Diego 29/08:
        // *"quem comanda cada time está junto das explicações"*) — e na tela antiga
        // continua exatamente onde sempre esteve.
        const quadroLiga = (<>
              {/* 🏆 LIGA FECHADA — o que ela guarda a mais que a sala rápida.
                  Fica aqui em cima, colado no modo, porque é o que a pessoa
                  precisa decidir ANTES de pensar em baralho e formação.
                  🏆 ARRUMADO EM 22/08 pra bater com o mockup que o Diego aprovou
                  (scripts/mockup-liga-fechada.mjs, quadro "O QUE ABRE AO ESCOLHER
                  🏆 LIGA"). Ele cobrou: *"ainda n tá legal… n parece igual qd se
                  cria a sala"*. As TRÊS coisas da liga ficam JUNTAS aqui — nome,
                  dia/hora e bots — em vez de o nome estar lá embaixo, solto e
                  chamado de "Nome da sala" como numa sala qualquer. */}
              {/* 👑 QUEM NÃO É LENDA VÊ ISTO NO LUGAR DO FORMULÁRIO (Diego 29/08:
                  *"quem não é lenda fica com botão de apoie em cima… e aí quando
                  aperta informa que lenda pra cima pode criar mas você pode jogar"*).
                  Antes a pessoa preenchia nome, dia, hora e bots e SÓ NO FINAL,
                  ao apertar Criar, levava o não — trabalho jogado fora e cara de
                  erro. Agora a conversa é honesta de cara: o que é a liga, o
                  botão pra virar Lenda, e — logo embaixo, do jeito que ele gosta,
                  colado no botão — a parte que mais importa pra quem chegou aqui:
                  **jogar não custa nada**. */}
              {/* 👁️ com a PRÉVIA ligada (só as contas do Diego) este bloco aparece
                  TAMBÉM pra quem é Lenda — porque é ele quem aprova o desenho e,
                  sendo ouro, nunca conseguiria vê-lo. O formulário de verdade
                  continua logo abaixo, então ele vê a tela do jogador comum sem
                  perder a de criar. Ver `usePreviewComum` em sport.ts. */}
              {roomMode === 'liga' && (!canLiga || previewComum) && (
                <div className="mt-3 rounded-xl border-[3px] border-black p-3.5" style={{ background: 'rgba(255,196,0,.16)', boxShadow: `3px 3px 0 ${INK}` }}>
                  {canLiga && previewComum && (
                    <p className="inline-flex text-[9.5px] font-black uppercase tracking-wider border-2 border-black rounded-full px-2 py-0.5 mb-2" style={{ background: '#FFC400', color: INK, ...OSWALD }}>
                      {tr('👁️ prévia — é isto que quem não tem plano vê aqui', '👁️ preview — this is what people without a plan see here')}
                    </p>
                  )}
                  <p className="font-black text-[15px] uppercase leading-none text-white mb-2" style={OSWALD}>{tr('⭐ Criar uma liga é de quem tem plano', '⭐ Creating a league needs a plan')}</p>
                  <p className="text-white/70 text-[11.5px] font-bold leading-snug mb-3">
                    {getLang() === 'en' ? <>The league is the room that <b className="text-white">stays up</b>: always the same one, with a set day and time, and the shelf keeping champion and top scorer <b className="text-white">season after season</b>.</> : <>A liga é a sala que <b className="text-white">fica de pé</b>: sempre a mesma, com dia e hora marcados, e a estante guardando campeão e {nbaSala ? 'cestinha' : 'artilheiro'} <b className="text-white">temporada após temporada</b>.</>}
                  </p>
                  <button onClick={() => { window.location.href = `${window.location.origin}${window.location.pathname}?apoie=planos` }}
                    className="w-full rounded-xl border-[3px] border-black font-black text-[15px] py-3 active:translate-y-0.5"
                    style={{ background: 'linear-gradient(180deg,#FFE07A,#F5B301)', color: INK, boxShadow: `4px 4px 0 0 ${INK}`, ...OSWALD }}>
                    {tr('⭐ VER OS PLANOS', '⭐ SEE THE PLANS')}
                  </button>
                  <p className="text-white/55 text-[11px] font-bold leading-snug mt-2.5">
                    {planos2Liberado() ? (getLang() === 'en' ? <>✅ <b className="text-white">To PLAY you need nothing.</b> If someone creates the league and gives you the code, you join and play like everyone else — trophies and all.</> : <>✅ <b className="text-white">Pra JOGAR você não precisa de nada.</b> Se alguém criar a liga e te passar o código, você entra e joga igual a todo mundo — com troféu e tudo.</>) : (getLang() === 'en' ? <>✅ <b className="text-white">To PLAY you need nothing.</b> If someone with a plan creates the league and gives you the code, you join and play like everyone else — trophies and all.</> : <>✅ <b className="text-white">Pra JOGAR você não precisa de nada.</b> Se alguém com plano criar a liga e te passar o código, você entra e joga igual a todo mundo — com troféu e tudo.</>)}
                  </p>
                  <p className="text-white/35 text-[10px] font-bold leading-snug mt-2">
                    {getLang() === 'en' ? <>Just want to play now? Use <b className="text-white/60">⚡ Quick</b> up there — it's free and always was.</> : <>Quer só jogar agora? Use o <b className="text-white/60">⚡ Rápido</b> aqui em cima — é de graça e sempre foi.</>}
                  </p>
                </div>
              )}
              {roomMode === 'liga' && canLiga && (
                <div className="mt-3 rounded-xl border-[3px] border-black p-3" style={{ background: 'rgba(255,196,0,.16)', boxShadow: `3px 3px 0 ${INK}` }}>
                  <p className="font-black text-[11px] uppercase tracking-wider text-white/70 mb-2" style={OSWALD}>{tr('🏆 A sua liga', '🏆 Your league')}</p>
                  <p className="font-black text-[11px] uppercase tracking-wider text-white/55 mb-1.5" style={OSWALD}>{tr('🖋️ Nome da liga', '🖋️ League name')}</p>
                  <input value={roomName} maxLength={24} onChange={e => setRoomName(stripEmoji(e.target.value))}
                    placeholder={`${tr('Liga do', 'League of')} ${nameOf()}`}
                    className="w-full border-[2.5px] border-black rounded-lg px-2.5 py-2 font-black text-black text-sm bg-white" style={OSWALD} />
                  <p className="font-black text-[11px] uppercase tracking-wider text-white/55 mt-3 mb-1.5" style={OSWALD}>{tr('📅 Quando vocês jogam', '📅 When you play')}</p>
                  <div className="flex gap-2">
                    <input type="date" value={ligaData} min={emDias(0)} onChange={e => setLigaData(e.target.value)}
                      className="flex-1 min-w-0 border-[2.5px] border-black rounded-lg px-2.5 py-2 font-black text-black text-sm bg-white" style={OSWALD} />
                    <input type="time" value={ligaHora} onChange={e => setLigaHora(e.target.value)}
                      className="w-[104px] border-[2.5px] border-black rounded-lg px-2.5 py-2 font-black text-black text-sm bg-white" style={OSWALD} />
                  </div>
                  {!nbaSala && <><p className="font-black text-[11px] uppercase tracking-wider text-white/55 mt-3 mb-1.5" style={OSWALD}>{tr('🤖 Bots na tabela', '🤖 Bots in the table')}</p>
                  {/* 🤖 ORDEM PEDIDA PELO DIEGO (29/08): *"coloque na frente com
                      bots (padrão) e só ao lado direito o sem bots"*. Com bots
                      passa a ser o PADRÃO — é o jeito que o pessoal já conhece do
                      rápido; sem bots vira a escolha de quem quer só a turma. */}
                  <Seg options={(ehMinha ? [[true, tr('🤖 Com bots', '🤖 With bots')], [false, tr('🚫 Sem bots (mín. 4 pessoas)', '🚫 No bots (min. 4 people)')]] : [[true, tr('Com bots até 20', 'With bots up to 20')], [false, tr('Sem bots — só vocês', 'No bots — just you')]]) as [boolean, string][]} value={ligaComBots} onSet={v => setLigaComBots(v)} />
                  {!ehMinha && <p className="text-white/40 text-[10.5px] font-bold mt-1.5 leading-snug">
                    {ligaComBots
                      ? tr('🤖 Padrão. Tabela de 20 times — os que faltam entram como CPU, como no rápido de sempre.', '🤖 Default. 20-team table — the missing ones join as CPU, like the usual quick match.')
                      : tr('🏆 Só a galera na tabela. A liga tem o tamanho de vocês (ida e volta). Copa destrava com 8+ jogadores. ⚠️ Sem bots só vale com 4 ou mais pessoas: se começarem com menos, a liga completa com bots.', '🏆 Only your crew in the table. The league is as big as you are (home and away). Cup unlocks with 8+ players. ⚠️ No bots only applies with 4 or more people: start with fewer and the league fills up with bots.')}
                  </p>}
                  {ehMinha && !ligaComBots && (
                    <div className="mt-2 rounded-xl border-2 border-black px-2.5 py-2" style={{ background: '#FFE7A3' }}>
                      <p className="font-black text-[12.5px] text-black" style={OSWALD}>{tr('⚠️ Sem bots só vale com 4 pessoas ou mais', '⚠️ No bots only works with 4+ people')}</p>
                      <p className="text-black/70 text-[10.5px] font-bold leading-snug mt-0.5">{tr('A tabela fica só com vocês. Se começarem com menos de 4, a liga entra com bots sozinha (até 20 times).', 'The table is just you. If you start with fewer than 4, the league adds bots by itself (up to 20 teams).')}</p>
                    </div>
                  )}
                  {ehMinha && ligaComBots && (<>
                    {/* 📋🏆 Minha Liga Draft (01/11, Diego: "padrão 20 totais ou 10 totais contando usuários… o que sobra com bots") */}
                    <p className="font-black text-[11px] uppercase tracking-wider text-white/55 mt-3 mb-1.5" style={OSWALD}>{tr('📏 Tamanho da liga', '📏 League size')}</p>
                    <Seg options={[[20, tr('20 times (padrão)', '20 teams (default)')], [10, tr('10 times', '10 teams')]] as [20 | 10, string][]} value={ligaTamanho} onSet={v => setLigaTamanho(v)} />
                    <div className="mt-2 rounded-xl border-2 border-black px-2.5 py-2" style={{ background: 'rgba(255,255,255,.08)' }}>
                      <p className="text-white font-black text-[12.5px]" style={OSWALD}>{tr(`👤 Usuários + 🤖 bots = ${ligaTamanho} times`, `👤 Users + 🤖 bots = ${ligaTamanho} teams`)}</p>
                      <p className="text-white/60 text-[10.5px] font-bold leading-snug mt-0.5">{ligaTamanho === 10
                        ? tr('Ex.: 3 de vocês + 7 bots. Cabem até 10 pessoas. Temporada de 18 rodadas.', 'E.g. 3 of you + 7 bots. Up to 10 people. 18-round season.')
                        : tr(`Ex.: 3 de vocês + 17 bots. Cabem até 20 pessoas. Temporada de ${turnoVale ? 19 : 38} rodadas.`, `E.g. 3 of you + 17 bots. Up to 20 people. ${turnoVale ? 19 : 38}-round season.`)}</p>
                    </div>
                  </>)}
                  </>}
                  {/* 💡💰 05/11 (Diego): ideias de regras (só texto) + prêmio por colocação (padrão pelo tamanho; o criador edita) */}
                  {ehMinha && (
                    <div className="mt-3">
                      <ConfigLigaDraft premios={draftPremiosSel} nTimes={ligaComBots ? ligaTamanho : 20} onPremios={setDraftPremiosSel} piorPrimeiro={draftPiorSel} onOrdem={setDraftPiorSel} />
                    </div>
                  )}
                  {/* 🔒 SENHA OBRIGATÓRIA + AS REGRAS ESCRITAS (Diego 29/08: *"somente
                      com senha, mas deixe avisado que essa sala é somente com senha.
                      Também avise as regras da sala, deixe claro: pode ter agendamento,
                      a sala pode continuar aberta todos os dias"*). Sem isto escrito, o
                      dono criaria achando que é sala normal e só descobriria a regra na
                      hora de chamar a galera — e ia achar que o jogo escondeu a liga. */}
{!passosOn && (<>
                  <p className="font-black text-[11px] uppercase tracking-wider text-white/55 mt-3 mb-1.5" style={OSWALD}>{tr('🔒 Senha da liga', '🔒 League password')} <span style={{ color: '#E8503A' }}>{tr('(obrigatória)', '(required)')}</span></p>
                  <input value={ligaPw} maxLength={24} onChange={e => setLigaPw(e.target.value)}
                    placeholder={tr('Escolha uma senha', 'Choose a password')}
                    className="w-full border-[2.5px] border-black rounded-lg px-2.5 py-2 font-black text-black text-sm bg-white" style={OSWALD} />
                  </>)} {/* 🧭 12/12: no passo a passo a senha se escreve no passo da Sala, junto do Criar */}
                  <div className="mt-3 rounded-lg border-2 border-black p-2.5" style={{ background: 'rgba(0,0,0,.28)' }}>
                    <p className="font-black text-[11px] uppercase tracking-wider text-white/70 mb-1.5" style={OSWALD}>{tr('📋 Como a sua liga funciona', '📋 How your league works')}</p>
                    <p className="text-white/60 text-[10.5px] font-bold leading-relaxed">
                      {getLang() === 'en' ? <>
                      🔒 <b className="text-white">Only the code + the password get you in.</b> It's your crew's home — nobody wanders in by accident.<br />
                      👀 <b className="text-white">In the room list it only shows while a match is running</b>, and even then nobody from outside can join. It's just to show the league exists.<br />
                      📅 <b className="text-white">The day and time are an agreement</b>, not a lock — it's so the crew knows when to meet.<br />
                      🏠 <b className="text-white">The room stays up every day.</b> It's always the SAME one: play today, tomorrow and next month, and the trophies keep adding up on the shelf.<br />
                      👑 <b className="text-white">Only you open the auction</b> (2 people minimum), and <b className="text-white">the league never deletes itself</b> — it only goes if you press 🗑️ Delete.
                      </> : <>
                      🔒 <b className="text-white">Só entra com o código + a senha.</b> Ela é a casa da sua turma — ninguém entra por acaso.<br />
                      👀 <b className="text-white">Na lista de salas ela só aparece com a partida rolando</b>, e mesmo assim ninguém de fora consegue entrar. É só pra mostrar que a liga existe.<br />
                      📅 <b className="text-white">O dia e a hora são um combinado</b>, não uma trava — serve pra turma saber quando se encontrar.<br />
                      🏠 <b className="text-white">A sala fica de pé todos os dias.</b> É sempre a MESMA: joga hoje, amanhã e no mês que vem, e os troféus vão somando na estante.<br />
                      👑 <b className="text-white">Só você abre o pregão</b> (mínimo 2 pessoas), e <b className="text-white">a liga nunca se apaga sozinha</b> — some só se você apertar 🗑️ Excluir.
                      </>}
                    </p>
                  </div>
                  <p className="text-white/35 text-[10px] font-bold mt-2 leading-snug">
                    {tr('Dá pra trocar o nome, o dia, a hora e os bots depois — na mesma sala, sem perder troféu nenhum.', 'You can change the name, day, time and bots later — same room, without losing any trophy.')}
                  </p>
                </div>
              )}
        </>)
        // 💬 CADA MODO EXPLICA O QUE É, ao ser escolhido (Diego 29/08: *"quando
        // aperta em Lenda tem uma explicação do modo de jogo; já no rápido, bafo e
        // carreira não"*). Antes só a liga tinha, porque a frase morava colada no
        // seletor velho.
        // 🔒 O MODO ESCOLHIDO ESTÁ LIBERADO PRA MIM? (Diego 29/08: *"as configurações
        // você não vai mostrar né, porque ainda não está liberado carreira nem bafo
        // pra ninguém"*). Quem não tem o modo pode ESCOLHER o cartão pra ler o que
        // ele é — mas aí a tela para ali: nada de configurar nem de criar. Mostrar
        // formulário de algo que não dá pra criar é promessa falsa.
        // (📋 26/10: a Liga Draft aparece pra todos, travada; o cartão ESCOLHIDO é o que vale — as duas são 'liga')
        const modoEscolhido = MODOS.find(m => chaveModo(m) === chaveSel)
        const modoLiberado = modoEscolhido?.on ?? true
        // 🗂️ visual novo (só na conta do Diego): cada seção vira uma linha com o que está escolhido + o resumo antes do botão.
        // Só LÊ o que já foi escolhido (os mesmos estados de sempre) — nada aqui muda regra nem o que vai pro banco.
        // 🇧🇷🌍 02/11: o mesmo nome do seletor (🌎 Todos), e na Liga Draft o baralho é o que foi escolhido (ela nunca é de Clubes)
        const rDeck = rapidoClubes && !ehMinha ? tr('🌎 Todos', '🌎 All') : rapidoDeck === 'eu' ? tr('🌍 Europa', '🌍 Europe') : rapidoDeck === 'world' ? tr('🌎 Mundo', '🌎 World') : rapidoDeck === 'both' ? tr('🌎 Todos', '🌎 All') : tr('🇧🇷 Brasil', '🇧🇷 Brazil')
        const rLeilao = rapidoEnvUnico && envUnicoOk && !roomDuplas ? tr('⚡ Envelope único', '⚡ Single envelope') : rapidoPregao && pregaoAbertoOk && rapidoCopaMode !== 'champions' ? tr('🔨 Pregão aberto', '🔨 Open auction') : rapidoHolandes ? `${MODO_EMOJI} ${tr(MODO_NOME.pt, MODO_NOME.en)}` : tr('✉️ Envelope cego', '✉️ Sealed bid')
        const rCopa: Record<string, string> = { liga_champsala: tr('Liga + Champions', 'League + Champions'), supermundial: tr('Só Super Mundial', 'Super Club World Cup only'), liga_mundialsala: tr('Liga + Super Mundial', 'League + Super Club World Cup'), liga: tr('Só a liga', 'League only'), liga_copa: tr('Liga + Copa dos 8', 'League + Cup of 8'), liga_liberta: tr('Liga + Liberta', 'League + Liberta'), liga_champions: tr('Liga + Champions', 'League + Champions'), champions: tr('Só Champions', 'Champions only'), relampago: tr('Mata-mata Relâmpago', 'Lightning Knockout'), liga_mundo: tr('Liga + Copa do Mundo', 'League + World Cup'), liga_riosp: tr('Liga + Rio × São Paulo', 'League + Rio × São Paulo'), liga_sulminas: tr('Liga + Sul × Minas-Paraná', 'League + South × Minas-Paraná'), liga_nordeste: tr('Liga + Copa do Nordeste', 'League + Northeast Cup'), liga_libsala: tr('Liga + Libertadores', 'League + Libertadores') }
        // 👑 11/11: sala da Kings — os resumos dizem Kings (10 times, 2-2-2, a competição dela), não o padrão de 20 × 38 rodadas
        const kingsCriar = kingsVe && kingsSala && roomMode === 'rapido' && !nbaSala
        const resumoTime = kingsCriar ? [tr('👤 Solo', '👤 Solo'), kingsBarSala ? tr('👑 Jogadores da Kings', '👑 Kings players') : rDeck, '2-2-2'].join(' · ') : (ehDraft && roomMode === 'liga') ? [tr('👤 Solo', '👤 Solo'), ehMinha && rapidoClubes ? tipoPacote({ clubes: true, pacSelecao: pacSelecao && !nbaSala, pacDecada: pacDecada && !nbaSala }) : tr('🃏 Jogador', '🃏 Player'), nbaSala ? '🏀 NBA' : ehMinha && !rapidoClubes ? rDeck : tr('🌎 Todos', '🌎 All'), ...(nbaSala ? [] : [formation])].join(' · ') : [roomDuplas ? tr('🤝 Duplas', '🤝 Duos') : tr('👤 Solo', '👤 Solo'), rapidoClubes ? tipoPacote({ clubes: true, pacSelecao: pacSelecao && !nbaSala, pacDecada: pacDecada && !nbaSala }) : tr('🃏 Jogador', '🃏 Player'), nbaSala ? (roomMode === 'rapido' && nbaMundoSel ? tr('🌍 NBA + Mundo', '🌍 NBA + World') : '🏀 NBA') : rDeck, ...(nbaSala ? [] : [formation])].join(' · ') /* 🏀 basquete: baralho é sempre a NBA, e quinteto não tem formação */
        const resumoPartida = [rLeilao, (ehDraft && roomMode === 'liga') ? tr('📊 Liga + 📋 draft', '📊 League + 📋 draft') : rCopa[rapidoCopaMode] ?? '', roomManual && manualSalaOk ? tr('🎮 manual', '🎮 manual') : tr('⚡ auto', '⚡ auto')].filter(Boolean).join(' · ')
        const resumoSala = [roomLocked ? tr('🔒 com senha', '🔒 password') : tr('🔓 aberta', '🔓 open'), roomChat ? tr('💬 chat ligado', '💬 chat on') : tr('🔕 sem chat', '🔕 no chat'), roomStream ? tr('🎥 stream', '🎥 stream') : ''].filter(Boolean).join(' · ')
        const nomeModo = MODOS.find(m => chaveModo(m) === chaveSel)?.nome ?? ''
        const EXPLICA: Record<string, string> = {
          rapido: tr('🔨 O leilão de sempre — uma temporada avulsa. Acabou o campeonato, acabou a sala.', '🔨 The usual auction — a one-off season. Championship over, room over.'),
          liga: tr('🏆 A liga da sua turma: você marca o dia e a hora, é sempre a MESMA sala, e os troféus ficam guardados nela — temporada após temporada.', '🏆 Your crew\'s league: you set the day and time, it\'s always the SAME room, and the trophies stay stored in it — season after season.'),
          carreira: tr('🌐 Pirâmide de 4 divisões + a Várzea — cada técnico sobe e cai por conta própria, no mesmo mundo pra todos.', '🌐 A pyramid of 4 divisions + Várzea — each manager goes up and down on their own, in the same world for everyone.'),
          elenco: tr('🃏 SEM LEILÃO — cada um entra com o time da PRÓPRIA carreira. Liga de 38 rodadas, sem Copa. E vale carta: no fim, quem ficou atrás entrega uma carta pro de cima.', '🃏 NO AUCTION — everyone enters with the team from their OWN career. A 38-round league, no Cup. And cards are at stake: at the end, whoever finished behind hands a card to the one above.'),
        }
        // 🖥️ a coluna "Sua sala" do computador: o mesmo resumo da linha de baixo, só que em linhas e com o botão junto
        const linhasSala: [string, string][] = [
          [tr('Modo', 'Mode'), nomeModo],
          ...(roomMode !== 'elenco' ? [[tr('Time e baralho', 'Team and deck'), resumoTime] as [string, string]] : []),
          ...(roomMode === 'rapido' || roomMode === 'liga' ? [[tr('Partida', 'Match'), resumoPartida] as [string, string]] : []),
          [tr('Sala', 'Room'), resumoSala],
        ]
        const createRows: [string, string][] = (roomMode === 'rapido' || roomMode === 'liga') ? [
          [tr('Modo', 'Mode'), nomeModo],
          [tr('Leilão', 'Auction'), `${kingsCriar ? '👑 Kings League' : rapidoClubes ? tipoPacote({ clubes: true, pacSelecao, pacDecada, pacConquistas: pacConquistas && conqVe }) : tr('Jogador', 'Player')} · ${rLeilao}`],
          [tr('Time', 'Team'), nbaSala ? `${roomDuplas ? tr('Duplas', 'Duos') : tr('Solo', 'Solo')} · ${roomMode === 'rapido' && nbaMundoSel ? tr('🌍 NBA + Mundo', '🌍 NBA + World') : '🏀 NBA'}` : `${roomDuplas ? tr('Duplas', 'Duos') : tr('Solo', 'Solo')} · ${rDeck}${!rapidoClubes && rapidoDeck === 'br' ? ` · ${rapidoVarzea ? tr('Várzea', 'Grassroots') : tr('Todos', 'All')}` : ''}`],
          ...(nbaSala ? [] : [[tr('Formação', 'Formation'), kingsCriar ? '2-2-2' : formation] as [string, string]]), // 🏀 quinteto: sem formação
          [tr('Campeonato', 'Championship'), kingsCriar ? tr('10 times · 9 rodadas', '10 teams · 9 rounds') : nbaSala ? (roomMode === 'rapido' || roomMode === 'liga' ? tr(`${nbaTamSel} times · ${nbaTamSel === 30 ? 82 : nbaTamSel === 20 ? 38 : 36} jogos`, `${nbaTamSel} teams · ${nbaTamSel === 30 ? 82 : nbaTamSel === 20 ? 38 : 36} games`) : tr('Temporada da NBA', 'NBA season')) : rapidoCopaMode === 'relampago' ? tr(`${relampagoChave} times · Relâmpago`, `${relampagoChave} teams · Knockout`) : tr(`${tam10Vale ? 10 : 20} times · ${tam10Vale ? 18 : turnoVale ? 19 : 38} rodadas`, `${tam10Vale ? 10 : 20} teams · ${tam10Vale ? 18 : turnoVale ? 19 : 38} rounds`)],
          [tr('Depois da liga', 'After the league'), kingsCriar ? tr('Mata-mata da Kings', 'Kings knockouts') : nbaSala && (roomMode === 'rapido' || roomMode === 'liga') ? (nbaFormSel === 'liga' ? tr(`📊 Só a liga${ehDraft ? ' + draft' : ''}`, `📊 League only${ehDraft ? ' + draft' : ''}`) : tr(`🎟️ Play-In + Playoffs${ehDraft ? ' + draft' : ''}`, `🎟️ Play-In + Playoffs${ehDraft ? ' + draft' : ''}`)) : ehDraft ? tr('Liga + draft', 'League + draft') : nbaSala ? tr('🏀 Playoffs', '🏀 Playoffs') : rapidoCopaMode === 'liga_euro' ? tr('Liga + Eurocopa', 'League + Euro') : rCopa[rapidoCopaMode] ?? ''],
          [tr('Partida', 'Match'), `${roomManual && manualSalaOk ? tr('Manual', 'Manual') : tr('Automático', 'Automatic')} · ${room2d && pode2d ? (getSport() === 'basquete' ? tr('Quadra 2D', '2D court') : tr('Campo 2D', '2D pitch')) : tr('Placar padrão', 'Standard scoreboard')}`],
          [tr('Entrada', 'Entry'), roomMode === 'liga' || roomLocked ? tr('Com senha', 'Password') : tr('Aberta', 'Open')],
          [tr('Conversa', 'Chat'), roomChat ? tr('Chat ligado', 'Chat on') : tr('Sem chat', 'No chat')],
          ...(roomStream ? [[tr('Transmissão', 'Stream'), tr('Modo Stream', 'Stream mode')] as [string, string]] : []),
        ] : linhasSala
        const createSummaries: Record<string, string> = {
          [tr('O leilão', 'The auction')]: rLeilao,
          [tr('O time', 'The team')]: resumoTime,
          [tr('O campeonato', 'The championship')]: (createRows.find(([label]) => label === tr('Campeonato', 'Championship'))?.[1] ?? '') + ` · ${nbaSala && (roomMode === 'rapido' || roomMode === 'liga') ? (nbaFormSel === 'liga' ? tr('📊 Só a liga', '📊 League only') : tr('🎟️ Play-In + Playoffs', '🎟️ Play-In + Playoffs')) + (ehDraft ? ' · 📋 Draft' : '') : ehDraft ? tr('📋 Draft', '📋 Draft') : nbaSala ? tr('🏀 Playoffs', '🏀 Playoffs') : rCopa[rapidoCopaMode] ?? ''}`,
          [tr('A partida', 'The match')]: `${roomManual && manualSalaOk ? tr('Manual', 'Manual') : tr('Automático', 'Automatic')} · ${room2d && pode2d ? (getSport() === 'basquete' ? tr('Quadra 2D', '2D court') : tr('Campo 2D', '2D pitch')) : tr('Placar padrão', 'Standard scoreboard')}`,
          [tr('A sala', 'The room')]: resumoSala,
          [tr('Os rivais', 'The rivals')]: tr('Ajuste quem joga com vocês', 'Choose who plays with you'),
        }
        const modeChooser = (<>
          {criar2 && (
            <div className="online-mode-section rounded-2xl p-3" style={{ background: '#fff', border: `3px solid ${INK}`, boxShadow: `3px 3px 0 ${INK}`, color: INK }}>
              <div className="flex items-center gap-2.5 mb-2.5">
                <span className="grid place-items-center rounded-full shrink-0" style={{ width: 28, height: 28, background: INK, color: GOLD, fontSize: 15, ...OSWALD }}>1</span>
                <span className="min-w-0">
                  <span className="block uppercase leading-none" style={{ fontSize: 17, ...OSWALD, fontWeight: 700 }}>🎮 {tr('O jogo', 'The game')}</span>
                  <span className="block font-semibold mt-0.5" style={{ fontSize: 11.5, color: '#6b6250' }}>{tr('O que vocês vão jogar hoje', 'What you are playing today')}</span>
                </span>
              </div>
              {/* 🗂️ os modos ficam TODOS à vista pra todo mundo (23/10, Diego: "quero o novo que você fez pra todos no meu também") — acabou o recolher */}
              {/* 🖥️ no computador os modos ficam TODOS à vista, lado a lado (Diego: "ficam tudo abertas, sem recolher") */}
              <div className="ll-mode-grid" style={{ display: 'grid', gridTemplateColumns: desk ? (nbaSala?'repeat(auto-fill, minmax(200px, 1fr))':'repeat(2, minmax(0, 1fr))') : '1fr 1fr', gap: 8 }}>
              {(passosOn ? [...MODOS].sort((a, b) => (chaveModo(a) === 'rapido' ? 0 : a.draft ? 1 : 2) - (chaveModo(b) === 'rapido' ? 0 : b.draft ? 1 : 2)) : MODOS).flatMap((m, iModo) => {
                const sel = chaveModo(m) === chaveSel && !co2Aberta // 📋 a Liga Draft e o Minhas Ligas são as duas 'liga'
                // 🔜 EM BREVE: modo que o PÚBLICO ainda não tem. O Diego tem acesso de
                // teste, então pra ele o cartão continua clicável — mas leva o selo,
                // porque ele pediu pra ver a tela como quem não pode jogar
                // (*"deixa eu ver também como uma pessoa que não pode jogar"*).
                const emBreve = !m.on || (previewComum && m.emTeste)
                const meta = !nbaSala ? m.meta : undefined // 📸 a meta é do Instagram do futebol
                const viceCard = !!(m as { vice?: boolean }).vice
                const viceTravado = viceCard && !viceVe // 🌴 EM BREVE pra todos: aparece, mas não aperta
                // 🧭 09/12 (passo a passo): a Sala Rápida vem grande com a faixa "recomendado"; os outros viram uma lista embaixo
                if (passosOn && chaveModo(m) === 'rapido') m = { ...m, nome: tr('Sala Rápida', 'Quick Room'), topo: tr('👍 Recomendado pra começar', '👍 Recommended to start'), frase: tr('Leilão + campeonato numa noite só.', 'Auction + championship in one night.') }
                const ouModo = passosOn && iModo === 1 ? [<p key="ou" className="ll-wiz-ou">{tr('OU UM MODO ESPECIAL', 'OR A SPECIAL MODE')}</p>] : []
                return [...ouModo, (
                  // 👆 dá pra tocar mesmo no que ainda não abriu — é assim que a
                  // pessoa LÊ o que o modo é e fica sabendo que vem por aí. O que
                  // não aparece é a configuração (abaixo), porque configurar algo
                  // que não dá pra criar seria promessa falsa.
                  <button aria-pressed={sel} key={chaveModo(m)} disabled={viceTravado} onClick={() => { if (viceTravado) return; setCo2Aberta(false); setRoomMode(m.v); setLigaDraftSel(!!m.draft); setMinhaSel(!!m.minha); if (m.minha && !minhaSel) setRapidoDeck('both') /* 📋 27/11 (Diego: *"deixe sempre marcado padrão c todos"*): a Liga Draft nasce no baralho Todos; dá pra trocar pra Brasil/Europa e o draft segue o escolhido */; setKingsSala(!!m.kings); setViceSala(!!(m as { vice?: boolean }).vice); if ((m as { vice?: boolean }).vice && !viceSala) { setLigaTamanho(10); setTurnoUnicoSel(true); setViceCartasSel(3) } if (m.kings) { setRapidoClubes(false); setPacSelecao(false); setRoomDuplas(false) } if ((m as { vice?: boolean }).vice) { setRapidoClubes(false); setPacSelecao(false); setPacDecada(false); setRoomDuplas(false); setRapidoPregao(true); setRapidoHolandes(false); setRapidoEnvUnico(false); if (rapidoCopaMode === 'champions' || rapidoCopaMode === 'relampago' || rapidoCopaMode === 'liga_champsala' || rapidoCopaMode === 'liga_mundialsala') setRapidoCopaMode('liga') } }}
                    data-mode={m.v} data-chave={chaveModo(m)} data-draft={!!m.draft} className="ll-mode-card relative w-full flex flex-col items-center justify-center text-center rounded-xl px-2 py-2 active:translate-y-0.5 overflow-hidden"
                    style={{ background: viceCard ? (sel ? 'linear-gradient(135deg,#FF2E93,#FFC400)' : 'linear-gradient(135deg,#FF2E93,#FF7CC8)') : sel ? GOLD : CREAM, border: `2.5px solid ${INK}`, boxShadow: sel ? `2px 2px 0 ${INK}` : 'none', opacity: m.on || meta || viceCard ? 1 : 0.55, cursor: viceTravado ? 'not-allowed' : undefined, paddingTop: meta || m.topo ? 26 : undefined, minHeight: 64 }}>
                    {m.topo && !meta && <span className="absolute left-0 right-0 top-0 flex items-center justify-center gap-1" style={{ background: INK, color: GOLD, borderBottom: `2.5px solid ${INK}`, height: 19, fontSize: 10.5, letterSpacing: '.06em', textTransform: 'uppercase', ...OSWALD }}>{m.topo}</span>}
                    {meta && <span className="absolute left-0 right-0 top-0 flex items-center justify-center gap-1 text-white" style={{ background: '#7C3AED', borderBottom: `2.5px solid ${INK}`, height: 19, fontSize: 10.5, letterSpacing: '.06em', ...OSWALD }}>{tr(`LANÇA COM ${meta}K`, `LAUNCHES AT ${meta}K`)}<span style={{ fontSize: 11, lineHeight: 1 }}>👤</span>{tr('NO INSTA', 'ON INSTA')}</span>}
                    <span className="min-w-0">
                      <span className="flex items-center justify-center gap-1.5 flex-wrap">
                        <span className="text-black text-[14px] uppercase" style={OSWALD}>{m.estrela ? '⭐ ' : ''}{m.ic} {m.nome}</span>
                        {m.selo && <span className={`text-[8.5px] font-black border-2 border-black rounded px-1.5 leading-none py-0.5${m.seloVerde ? ' seg-selo-brilho' : ''}`} style={{ ...(m.seloVerde ? { background: GREEN, color: '#fff' } : { background: sel ? '#fff' : GOLD, color: '#000' }), ...OSWALD }}>{m.selo}</span>}
                        {emBreve && !meta && <span className="text-[8.5px] font-black border-2 border-black rounded px-1.5 leading-none py-0.5" style={{ background: '#7C3AED', color: '#fff', ...OSWALD }}>{tr('EM BREVE', 'COMING SOON')}</span>}
                      </span>
                      <span className="block text-[10.5px] font-semibold leading-tight mt-0.5" style={{ color: viceCard ? '#2a0016' : sel ? '#3b3000' : '#6b6250' }}>{m.frase}</span>
                    </span>
                  </button>
                )]
              })}
              {/* 🌐 27/11 (Diego: *"já faz logo… pra mim e Futpoint aparecer"*): a CARREIRA ONLINE vira um cartão em "O jogo", ao lado dos
                  outros modos. Ela tem caminho próprio (regra de 19/10: não mexe nas salas daqui) — o cartão só abre o painel dela. */}
              {co2On && !nbaSala && (
                <button type="button" aria-pressed={co2Aberta} onClick={() => setCo2Aberta(true)} data-mode="carreira-online"
                  className="ll-mode-card relative w-full flex flex-col items-center justify-center text-center rounded-xl px-2 py-2 active:translate-y-0.5 overflow-hidden"
                  style={{ background: co2Aberta ? GOLD : CREAM, border: `2.5px solid ${INK}`, cursor: 'pointer', boxShadow: co2Aberta ? `3px 3px 0 ${INK}` : undefined }}>
                  <span className="min-w-0">
                    <span className="flex items-center justify-center gap-1.5 flex-wrap">
                      <span className="text-black text-[14px] uppercase" style={OSWALD}>🌐 {tr('Carreira online', 'Online career')}</span>
                      <span className="text-[8.5px] font-black border-2 border-black rounded px-1.5 leading-none py-0.5" style={{ background: GOLD, color: '#000', ...OSWALD }}>{tr('TESTE', 'TEST')}</span>
                    </span>
                    <span className="block text-[10.5px] font-semibold leading-tight mt-0.5" style={{ color: '#6b6250' }}>{tr('A carreira com os amigos: cada um com o seu clube, temporada após temporada.', 'Career with your friends: everyone runs a club, season after season.')}</span>
                  </span>
                </button>
              )}
              </div>
              {/* 💬 a explicação do modo ESCOLHIDO, colada nele. Antes só a liga tinha. */}
              <div className="ll-mode-explica rounded-xl border-2 border-black px-3 py-2.5 mt-2.5" style={{ background: CREAM }}>
                {roomMode === 'elenco' && modoLiberado && !nbaSala ? (
                  // 🃏 21/11 (mockup aprovado: "Pode"): o Bafo explicado com o pacotinho do campeão + a regra de criar/entrar
                  <div className="flex items-center gap-3" style={{ color: INK }}>
                    <img src={pacoteCampeaoArt} alt="" width={desk ? 104 : 78} height={desk ? 156 : 117} style={{ flexShrink: 0, transform: 'rotate(-5deg)', filter: 'drop-shadow(3px 3px 0 rgba(0,0,0,.35))' }} />
                    <div className="min-w-0">
                      <p className="uppercase leading-tight" style={{ ...OSWALD, fontSize: 16, margin: '0 0 4px' }}>{tr('🃏 Bafo: suas cartinhas de campeão em jogo', '🃏 Bafo: your champion cards at stake')}</p>
                      <p className="text-[12px] font-semibold leading-snug">{getLang() === 'en' ? <>You know the pack you open when you win a title? In Bafo you play with <b>those cards</b>.</> : <>Sabe o pacotinho que você abre quando é campeão? No Bafo você joga com <b>essas cartas</b>.</>}</p>
                      <p className="text-[12px] font-semibold leading-snug mt-1">{getLang() === 'en' ? <>Everyone calls up 22. No auction, no bots, league only. <b>The champion takes 1 card from someone.</b></> : <>Cada um convoca 22. Sem leilão, sem bots, só liga. <b>O campeão toma 1 carta de alguém.</b></>}</p>
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        <span className="text-[10.5px] font-extrabold border-2 border-black rounded-lg px-1.5 py-0.5" style={{ background: GREEN, color: '#fff' }}>{tr('🆓 1ª sala do dia é grátis', '🆓 1st room of the day is free')}</span>
                        <span className="text-[10.5px] font-extrabold border-2 border-black rounded-lg px-1.5 py-0.5" style={{ background: '#fff' }}>{tr('🚪 Entrar é livre, quantas quiser', '🚪 Joining is free, as many as you like')}</span>
                        <span className="text-[10.5px] font-extrabold border-2 border-black rounded-lg px-1.5 py-0.5" style={{ background: '#FFE3DC' }}>{tr('🃏 Precisa de 11+ cartinhas de campeão', '🃏 Needs 11+ champion cards')}</span>
                      </div>
                    </div>
                  </div>
                ) : <p className="text-white/65 text-[11px] font-bold leading-snug">{co2Aberta ? tr('🌐 A carreira de sempre, com a turma: cada um com o seu clube, temporada após temporada, no mesmo mundo pra todos.', '🌐 The usual career, with your crew: everyone with their own club, season after season, in the same world for all.') : viceVe && viceSala && roomMode === 'rapido' && !nbaSala ? tr('🌴 O Pregão aberto de sempre, com CARTAS DE GOLPE: cada um recebe as dele no sorteio, pra roubar, travar e ferrar os rivais. Todo golpe aparece pra sala. Quem leva golpe ganha ⭐ escondida; o 1º a chegar em 5 é pego pela polícia e no fim do pregão os 5 melhores dele viram Profissionais.', '🌴 The usual open auction, with HEIST CARDS: everyone gets theirs in the draw, to steal, block and wreck their rivals. Every hit is shown to the room. Whoever is hit gets a hidden ⭐; the first to reach 5 is caught by the police and, when the auction ends, their 5 best become Pros.') : minhaSel && roomMode === 'liga' ? tr('📋 A 1ª temporada é o leilão de sempre (todas as categorias). Depois de cada temporada vem o DRAFT: na ordem da tabela (o campeão primeiro), cada técnico aperta ✋ PRONTO e tem 45 s pra pegar 1 jogador livre de todo o jogo. Quem não der pronto ou deixar o tempo acabar PERDE A VEZ. Cada jogador é único na liga.', '📋 Season 1 is the usual auction (every category). After each season comes the DRAFT: in table order (champion first), each manager taps ✋ READY and has 45 s to take 1 free player from the whole game. Whoever is not ready or runs out of time LOSES THE TURN. Each player is unique in the league.') : ligaDraftSel && roomMode === 'liga' ? tr('📋 A 1ª temporada é o leilão de sempre, só com profissional e bom. Depois de cada temporada vem a NOITE DO DRAFT: cada técnico pega 1 jogador de todos do jogo, o campeão escolhe primeiro e cada escolha é anunciada pra sala inteira. Cada jogador é único na liga.', '📋 Season 1 is the usual auction, only with ex-pros and good players. After every season comes DRAFT NIGHT: each manager picks 1 player from the whole game, the champion picks first and every pick is announced to the whole room. Each player is unique in the league.') : kingsVe && kingsSala && roomMode === 'rapido' && !nbaSala ? tr('👑 A Kings League: o leilão de sempre com 7 por time (goleiro + 6), 10 times, e depois as regras da Kings — 1×1 até 7×7, dado, cartas, pênalti do presidente, match ball e shootout. 9 rodadas e o mata-mata.', '👑 The Kings League: the usual auction with 7 per team (keeper + 6), 10 teams, then the Kings rules — 1v1 up to 7v7, dice, cards, president penalty, match ball and shootout. 9 rounds and the knockouts.') : EXPLICA[roomMode]}</p>}
                {roomMode === 'elenco' && modoLiberado && !nbaSala && <FaltamCartasBafo uid={user?.id} semPacote />}
                {modoEscolhido?.emTeste && !(modoEscolhido.meta && !nbaSala && !modoLiberado) && (
                  <p className="text-[10.5px] font-bold leading-snug mt-1.5" style={{ color: '#C9A7FF' }}>
                    {getLang() === 'en' ? <>🔜 Still under construction — <b>creating</b> this mode unlocks soon. Keep an eye on the news!</> : <>🔜 Ainda em construção — <b>criar</b> este modo libera em breve. Fica de olho nas novidades!</>}
                  </p>
                )}
              </div>
              {/* 📸 26/10 (Diego): modo que ainda não lançou NÃO abre nada embaixo — só este quadro: a meta de seguidores no
                  Instagram, que JOGAR é grátis e (menos o Bafo) que CRIAR é do plano. A Carreira ganha propaganda própria. */}
              {modoEscolhido?.meta && !nbaSala && !modoLiberado && (
                <div className="rounded-xl border-[3px] p-3 mt-2" style={{ background: '#F3EDFF', borderColor: '#7C3AED', color: INK }}>
                  <p className="font-black text-[15px] uppercase leading-tight" style={{ ...OSWALD, color: '#5B21B6' }}>
                    {roomMode === 'carreira' ? tr(`🌐 A Carreira online chega com ${modoEscolhido.meta} mil seguidores`, `🌐 Online Career arrives at ${modoEscolhido.meta}K followers`)
                      : roomMode === 'elenco' ? tr('🃏 O Bafo chega com 3 mil seguidores', '🃏 Bafo arrives at 3K followers')
                      : tr('📋 A Liga Draft chega com 5 mil seguidores', '📋 Draft League arrives at 5K followers')}
                  </p>
                  {roomMode === 'carreira' ? (
                    <p className="text-[12.5px] font-bold leading-snug mt-1.5">
                      {getLang() === 'en'
                        ? <>Ever imagined starting in the <b>Várzea</b> with your friend and climbing <b>together all the way to Serie A</b>? Hiring a coach, selling players, facing the <b>press conference</b>, growing your club season after season — all with your crew, in the same world. 🔥</>
                        : <>Já imaginou começar na <b>Várzea</b> com o seu amigo e subir <b>juntos até a Série A</b>? Contratar técnico, vender jogador, encarar a <b>entrevista coletiva</b>, ver o seu clube crescer temporada após temporada — tudo com a galera, no mesmo mundo. 🔥</>}
                    </p>
                  ) : (
                    <p className="text-[12px] font-bold leading-snug mt-1.5">
                      {roomMode === 'elenco' ? tr('Cada um joga com 22 cartas que já ganhou sendo campeão, e o campeão toma uma carta de alguém da sala.', 'Everyone plays with 22 cards they already won as champion, and the champion takes a card from someone in the room.') : tr('Todo mundo começa fraco e, a cada temporada, cada técnico pega 1 jogador no draft.', 'Everyone starts weak and, every season, each manager picks 1 player in the draft.')}
                    </p>
                  )}
                  <p className="text-[12px] font-bold leading-snug mt-2" style={{ color: '#5B21B6' }}>
                    {getLang() === 'en'
                      ? <>📸 <b>Help us get there:</b> follow <a href="https://instagram.com/leilaolegendscom" target="_blank" rel="noreferrer" className="underline font-black">@leilaolegendscom</a> on Instagram and bring your friends. Hit {modoEscolhido.meta}K followers and it opens for everyone!</>
                      : <>📸 <b>Ajuda a gente a chegar lá:</b> siga o <a href="https://instagram.com/leilaolegendscom" target="_blank" rel="noreferrer" className="underline font-black">@leilaolegendscom</a> no Instagram e chame os amigos. Bateu {modoEscolhido.meta} mil seguidores, abre pra todo mundo!</>}
                  </p>
                  {/* 📸 11/12 (Diego): botão GRANDE de seguir + "lá contamos todos os lançamentos" */}
                  <a href="https://instagram.com/leilaolegendscom" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 mt-2.5 rounded-xl border-[3px] border-black px-3 py-2.5 text-white uppercase no-underline active:translate-y-0.5"
                    style={{ background: 'linear-gradient(45deg,#FEDA75,#FA7E1E,#D62976,#962FBF,#4F5BD5)', boxShadow: `3px 3px 0 ${INK}`, ...OSWALD, fontSize: 16, textShadow: '1px 1px 0 rgba(0,0,0,.35)' }}>
                    📸 {tr('Seguir @leilaolegendscom', 'Follow @leilaolegendscom')}
                  </a>
                  <p className="text-[11.5px] font-bold leading-snug mt-2 text-center" style={{ color: '#5B21B6' }}>
                    {tr('📣 Lá a gente conta primeiro todos os lançamentos, cartas novas e modos que estão chegando.', '📣 That is where we announce every launch first: new cards and the modes on the way.')}
                  </p>
                  <p className="text-[12px] font-bold leading-snug mt-2">
                    {getLang() === 'en' ? <>✅ <b>Playing is FREE for everyone.</b> If a friend creates the room and gives you the code, you join and play like everyone else.</> : <>✅ <b>Jogar é GRÁTIS pra todo mundo.</b> Se um amigo criar a sala e te passar o código, você entra e joga igual a todos.</>}
                  </p>
                  <p className="text-[12px] font-bold leading-snug mt-1.5">
                    {roomMode === 'elenco' ? tr('🆓 E pra criar a sala do Bafo também não precisa de plano.', '🆓 And creating a Bafo room needs no plan either.') : getLang() === 'en' ? <>⭐ <b>To CREATE the room</b>, you need a plan.</> : <>⭐ <b>Pra CRIAR a sala</b>, só com plano.</>}
                  </p>
                </div>
              )}
              {/* 🏆 a configuração da liga vem AQUI, colada no modo — ela é do modo,
                  não é "o básico" da sala. */}
              {modoLiberado && !passosOn && quadroLiga} {/* 🧭 12/12: no passo a passo o quadro da liga é um PASSO próprio ("A liga"), não um paredão embaixo dos cartões */}
            </div>
          )}
        </>)
        const botaoCriar = (!criar2 || modoLiberado) && (
          <Big onClick={createRoom} disabled={loading} color={criar2 ? GREEN : isCareer ? PURPLE : GOLD}>
            <span style={{ color: criar2 || isCareer ? '#fff' : '#000' }}>{loading ? tr('Criando...', 'Creating...') : createV01 ? tr('Criar sala →', 'Create room →') : criar2 ? tr('🔨 Criar e chamar a galera', '🔨 Create and call the crew') : isCareer ? tr('🌐 Criar Carreira', '🌐 Create Career') : tr('🏠 Criar Sala', '🏠 Create Room')}</span>
          </Big>
        )
        let secN = criar2 ? 1 : 0
        const proxSec = () => ++secN // 🔢 os blocos numeram na ordem em que aparecem (cada modo mostra os seus)
        // 🌐 27/11 (Diego: *"padrão de criação de sala igual as outras… igual liga draft"*): a carreira online escolhida em "O jogo"
        // mostra os blocos DELA (mesmo Section das salas) e o botão no pé — nada das salas daqui muda.
        if (co2Aberta && co2On && !nbaSala) {
          // o MESMO esqueleto da Sala Rápida (blocos que abrem/fecham + faixa "SUA CARREIRA" presa embaixo) quando ele está ligado
          const co2Layout = createV01 ? (p: Co2LayoutProps) => (
            <OnlineCreateLayout enabled modes={modeChooser} rows={p.rows} summaries={p.summaries} name={p.name} button={p.button} rotulo={tr('SUA CARREIRA', 'YOUR CAREER')}
              responsibility={null} errorKey={p.erro} error={p.erro && <p>{p.erro}</p>} notice={p.notice}>
              <div className="cs-claro space-y-3">{p.children}</div>
            </OnlineCreateLayout>
          ) : undefined
          return (
          <ClaroCtx.Provider value>
          <style>{CRIAR_CLARO_CSS}</style>
          <div className="cs-claro space-y-3" style={!createV01 && desk ? { maxWidth: 760, margin: '0 auto' } : undefined}>
            {!createV01 && modeChooser}
            <Co2Criar nomeClube={stripEmoji(nameOf()).trim()} Secao={Section} Opcoes={Seg as unknown as Parameters<typeof Co2Criar>[0]['Opcoes']} Layout={co2Layout} primeiro={criar2 ? 2 : 1} onAbre={id => setCo2Espera(id)} onCriada={c => void criaSalaCo2(c)} />
          </div>
          </ClaroCtx.Provider>
          )
        }
        return (
        <ClaroCtx.Provider value>
        <style>{CRIAR_CLARO_CSS}</style>
        <OnlineCreateLayout enabled={createV01} passos={passosOn} modes={modeChooser} rows={createRows} summaries={createSummaries}
          name={roomName.trim() || `${roomMode === 'liga' ? tr('Liga do', 'League of') : tr('Sala do', 'Room of')} ${nameOf()}`}
          button={botaoCriar} responsibility={<DonoResponsavel aberta={roomMode !== 'liga' && !roomLocked} />} errorKey={roomError}
          error={roomError && <><p>{roomError}</p>{/⭐|\bplano\b|\ba plan\b/i.test(roomError) && <button onClick={() => { window.location.href = `${window.location.origin}${window.location.pathname}?apoie=planos` }} className="underline font-black">{tr('⭐ VER OS PLANOS', '⭐ SEE THE PLANS')}</button>}</>}
          notice={tr('Este modo ainda não abriu para criar sala.', 'This mode is not open for new rooms yet.')}>
        <div className={`cs-claro ${desk ? '' : 'space-y-3'}`} style={desk && !createV01 ? { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 330px', gap: 20, alignItems: 'start' } : undefined}>
        <div className="ll-create-main space-y-3">
          {!createV01 && modeChooser}
          {/* ① O BÁSICO — modo, nome, baralho, formação */}
          {(!criar2 || modoLiberado) && (<>
          {/* 🧭 12/12 (Diego: "quando aperta liga draft aparece o próximo… ninguém desce… lá no final tá a senha"): no passo a passo a
              configuração da liga (nome, dia/hora, bots, tamanho, prêmios, regras) vira o passo 2, "A liga" — a senha fica no passo da Sala. */}
          {passosOn && roomMode === 'liga' && modoLiberado && (
            <Section num={proxSec()} title={tr('A liga', 'The league')} icon="🏆" sub={tr('Nome, dia e hora, bots e prêmios', 'Name, day and time, bots and prizes')}>
              {quadroLiga}
            </Section>
          )}
          {/* 🔨 O LEILÃO (26/10, criar sala em blocos): o jeito do lance e o que vai a leilão, juntos */}
          {(roomMode === 'rapido' || roomMode === 'liga') && !isCareer && (
            <Section num={proxSec()} title={tr('O leilão', 'The auction')} icon="🔨" sub={tr('Como os jogadores vão ser comprados', 'How the players get bought')}>
              {/* 🧱 LEILÃO DE CLUBES — liberado no online em 28/09 (Diego: "pro online também, modos
                  rápidos e minhas ligas"). O padrão é sempre Jogador. `CLUBES_GERAL` segue sendo o
                  interruptor: desligado, a opção aparece com NOVO mas travada.
                  Mora ANTES do baralho (Diego 27/09): é o tipo que decide se o baralho pode ser escolhido.
                  🏀 19/10 (Diego: "quero da NBA"): no basquete o pacote é a POSIÇÃO de uma franquia ("Armadores dos Lakers"). */}
              {/* ⚽🟦 06/12: FUTSAL (só Diego + Futpoint) — o mesmo leilão e as mesmas cartas, com 5 por time na quadra azul */}
              {futsalVe && (roomMode === 'rapido' || roomMode === 'liga') && !nbaSala && !(kingsVe && kingsSala && roomMode === 'rapido') && !(ehDraft && roomMode === 'liga') && (
                <SegField label={tr('Tamanho do time', 'Team size')}>
                  <Seg options={[[false, tr('⚽ Campo · 11', '⚽ Football · 11')], [true, tr('🟦 Futsal · 5', '🟦 Futsal · 5')]] as [boolean, string][]} value={futsalSala} onSet={v => setFutsalSala(v)}
                    selos={{ true: seloNovoDe('2026-12-07') }} selosBrilho={['true']} /> {/* 🟢 08/12 (Diego: "coloca selo de novo no futsal"): NOVO verde, some sozinho em 45 dias */}
                  {futsalSala && <p className="text-[11px] font-semibold mt-1.5 leading-snug" style={{ color: '#6b6250' }}>
                    {tr('🟦 Goleiro + 2 da Defesa (zagueiros e laterais juntos) + 2 do Ataque (meias e atacantes juntos). Todo mundo começa no 2-2 e troca a formação depois, na partida. Vale em toda competição: nas que convocam, você convoca 5.', '🟦 Keeper + 2 Defence (centre-backs and full-backs together) + 2 Attack (midfielders and forwards together). Everyone starts 2-2 and changes the shape later, in the match. Works in every competition: where you call up, you call up 5.')}
                  </p>}
                </SegField>
              )}
              {/* 👑 11/11: na Kings, no lugar de Jogador/Clubes/Seleções, a escolha dos jogadores (da Kings ou os de sempre) */}
              {kingsVe && kingsSala && roomMode === 'rapido' && !nbaSala && (
                <SegField label={tr('Jogadores', 'Players')}>
                  <Seg options={[[true, tr('👑 Jogadores da Kings League', '👑 Kings League players')], [false, tr('🃏 Jogadores padrão', '🃏 Standard players')]] as [boolean, string][]} value={kingsBarSala} onSet={v => setKingsBarSala(v)} />
                  <p className="text-[11px] font-semibold mt-1.5 leading-snug" style={{ color: '#6b6250' }}>
                    {tr('👑 O leilão de sempre com 7 vagas por time (goleiro + 6), 10 times e 100 moedas. Depois, a competição da Kings: 9 rodadas e o mata-mata.', '👑 The usual auction with 7 slots per team (keeper + 6), 10 teams and 100 coins. Then the Kings competition: 9 rounds and the knockouts.')}{kingsBarSala ? tr(` Com os jogadores da Kings, a sala vai até ${KINGS_SALA_MAX} pessoas.`, ` With the Kings players, the room holds up to ${KINGS_SALA_MAX} people.`) : ''}
                  </p>
                </SegField>
              )}
              {(roomMode === 'rapido' || roomMode === 'liga') && !(ehDraft && roomMode === 'liga' && !ehMinha) && !(kingsVe && kingsSala && roomMode === 'rapido' && !nbaSala) && !(viceVe && viceSala && roomMode === 'rapido' && !nbaSala) /* 🌴 Vice City: só jogador */ && ( /* 🧱 06/11: a Liga Draft também escolhe */
                <SegField label={tr('O que vai a leilão', 'What goes to auction')}>
                  {/* 🏳️ 31/10: o 3º tipo, Seleções, é o MESMO motor do Clubes (pacote = setor de uma seleção). No basquete não existe. */}
                  <Seg options={(nbaSala
                      ? [['jogador', tr('🃏 Jogador (padrão)', '🃏 Player (standard)')], ['clubes', tr('🧱 Clubes', '🧱 Clubs')]]
                      : [['jogador', tr('🃏 Jogador', '🃏 Player')], ['clubes', tr('🧱 Clubes', '🧱 Clubs')], ['selecoes', tr('🏳️ Seleções', '🏳️ Nations')], ...(conqVe ? [['conquistas', tr('📜 Currículo · NOVO', '📜 Track Record · NEW')]] : [])]) as ['jogador' | 'clubes' | 'selecoes' | 'conquistas', string][]}
                    value={!rapidoClubes ? 'jogador' : pacConquistas && conqVe && !nbaSala ? 'conquistas' : pacSelecao && !nbaSala ? 'selecoes' : 'clubes'}
                    onSet={v => { if (v === 'jogador') { setRapidoClubes(false); setPacSelecao(false); setPacConquistas(false) } else if (clubesOn) { setRapidoClubes(true); setPacSelecao(v === 'selecoes'); setPacConquistas(v === 'conquistas') } }}
                    travados={clubesOn ? [] : ['clubes', 'selecoes', 'conquistas']} /> {/* 🏷️ 05/11: sai o selo "em teste" das Seleções (Diego) */} {/* 🏷️ 12/10: selo NOVO tirado do Clubes (ordem do Diego) */}
                  {/* 📅 ÉPOCA (31/10, em teste): todas as épocas misturadas ou o pacote preso numa década ("Meio do Milan · anos 90") */}
                  {rapidoClubes && clubesOn && !nbaSala && !(pacConquistas && conqVe) && (
                    <div className="mt-2">
                      <p className="text-[11px] uppercase mb-1.5" style={{ color: '#6b6250', letterSpacing: '.08em', ...OSWALD }}>{tr('Época', 'Era')}</p>
                      <Seg options={[[false, tr('🌍 Todas as épocas', '🌍 All eras')], [true, tr('🕰️ Por década', '🕰️ By decade')]] as [boolean, string][]} value={pacDecada} onSet={v => setPacDecada(v)} /> {/* 🏷️ 05/11: sai o selo "em teste" da Década (Diego) */}
                      {/* ℹ️ 02/11 (Diego): cada jogador é UMA carta (um clube, um ano) — o pacote só tem quem existe no baralho */}
                      <p className="text-[11px] font-semibold mt-1.5 leading-snug" style={{ color: '#6b6250' }}>
                        {pacSelecao
                          ? tr('ℹ️ Os pacotes usam as cartas que existem no jogo, e cada jogador é UMA carta (um clube e um ano). Ex.: o Zidane do jogo é Juventus 1998 — por década, ele sai no Meio da França · anos 90, nunca na França dos anos 2000.',
                            "ℹ️ Packs use the cards in the game, and each player is ONE card (one club, one year). E.g. the game's Zidane is Juventus 1998 — by decade, he shows up in Midfield of França · the '90s, never in França of the 2000s.")
                          : tr('ℹ️ Os pacotes usam as cartas que existem no jogo, e cada jogador é UMA carta (um clube e um ano). Ex.: o Zidane do jogo é Juventus 1998 — ele sai no Meio da Juventus · anos 90, nunca no Real Madrid dos anos 2000.',
                            "ℹ️ Packs use the cards in the game, and each player is ONE card (one club, one year). E.g. the game's Zidane is Juventus 1998 — he shows up in Midfield of Juventus · the '90s, never in Real Madrid of the 2000s.")}
                      </p>
                    </div>
                  )}
                  <p className="text-white/45 text-[10.5px] font-bold mt-1.5 leading-snug">
                    {rapidoClubes && nbaSala
                      ? tr('🧱 Cada lote é uma POSIÇÃO de uma franquia (ex.: Armadores dos Lakers). Cada um leva um pacote por posição e, no fim, CONVOCA quem joga — 1 por posição, o seu quinteto (90s). Quem sobrar vai pros bots. Vale com envelope cego, Tocaia ou pregão aberto.', '🧱 Each lot is a franchise POSITION (e.g. Lakers Point Guards). Everyone takes one pack per position and, at the end, CALLS UP who plays — 1 per position, your starting five (90s). Leftovers go to the bots. Works with sealed bid, Ambush or open auction.')
                      : rapidoClubes && pacConquistas && conqVe && !nbaSala
                      ? tr('🏅 Cada lote é um pacote de CONQUISTA (ex.: Bola de Ouro, Campeão da Libertadores, Foi pra Arábia). Só aparece o tema e quantos vêm dentro — lenda ou bagre, só no martelo, e aí as cartas aparecem pra todos. No fim, cada um CONVOCA quem joga (90s). Vale com envelope cego, Tocaia ou pregão aberto.', '🏅 Each lot is an ACHIEVEMENT pack (e.g. Ballon d\'Or, Libertadores winner, Went to Saudi Arabia). Only the theme and how many are inside show — legend or flop, only at the hammer, when the cards are shown to everyone. At the end, everyone CALLS UP who plays (90s). Works with sealed bid, Ambush or open auction.')
                      : rapidoClubes && pacSelecao
                      ? (pacDecada
                        ? tr('🏳️🕰️ Cada lote é um SETOR de uma SELEÇÃO numa década (ex.: Ataque do Brasil · anos 90). Cada um leva um pacote por setor e, no fim, CONVOCA quem joga (90s). Usa os 3 baralhos juntos. Vale com envelope cego, Tocaia ou pregão aberto.', '🏳️🕰️ Each lot is a SECTOR of a NATIONAL TEAM in one decade (e.g. Attack of Brasil · the \'90s). Everyone takes one pack per sector and, at the end, CALLS UP who plays (90s). Uses all 3 decks. Works with sealed bid, Ambush or open auction.')
                        : tr('🏳️ Cada lote é um SETOR de uma SELEÇÃO (ex.: Ataque da Argentina), com jogadores de todas as épocas. Cada um leva um pacote por setor e, no fim, CONVOCA quem joga (90s). Usa os 3 baralhos juntos. Vale com envelope cego, Tocaia ou pregão aberto.', '🏳️ Each lot is a SECTOR of a NATIONAL TEAM (e.g. Attack of Argentina), with players from every era. Everyone takes one pack per sector and, at the end, CALLS UP who plays (90s). Uses all 3 decks. Works with sealed bid, Ambush or open auction.'))
                      : rapidoClubes && pacDecada && !nbaSala
                      ? tr('🧱🕰️ Cada lote é um SETOR de um clube numa década (ex.: Meio do Milan · anos 90). Cada um leva um pacote por setor e, no fim, CONVOCA quem joga (90s). Usa os 3 baralhos juntos. Vale com envelope cego, Tocaia ou pregão aberto.', '🧱🕰️ Each lot is a SECTOR of a club in one decade (e.g. Midfield of Milan · the \'90s). Everyone takes one pack per sector and, at the end, CALLS UP who plays (90s). Uses all 3 decks. Works with sealed bid, Ambush or open auction.')
                      : rapidoClubes
                      ? tr('🧱 Cada lote é um SETOR de um clube (ex.: Goleiros do Palmeiras). Cada um leva um pacote por setor e, no fim, CONVOCA quem joga (90s). Quem sobrar vai pros bots. Usa os 3 baralhos juntos. Vale com envelope cego ou Tocaia.', '🧱 Each lot is a club SECTOR (e.g. Palmeiras goalkeepers). Everyone takes one pack per sector and, at the end, CALLS UP who plays (90s). Leftovers go to the bots. Uses all 3 decks, with sealed bid or Ambush.')
                      : kingsVe && kingsSala && roomMode === 'rapido' && !nbaSala ? '' // 👑 a Kings já explica em cima
                      : clubesOn
                        ? tr('🃏 O leilão de sempre: um jogador por lote.', '🃏 The usual auction: one player per lot.')
                        : tr('🃏 O leilão de sempre: um jogador por lote. 🧱 Clubes chega em breve no online — já dá pra jogar na Partida Rápida contra a CPU.', '🃏 The usual auction: one player per lot. 🧱 Clubs is coming soon online — you can already play it in Quick Match vs CPU.')}
                  </p>
                </SegField>
              )}
              {/* 🔻 COMO É O LEILÃO — a escolha mais importante da sala, então mora
                  na seção À VISTA (a tela v2 recolhe as outras num ⚙️ Ajustes, e
                  escolher o tipo de pregão não pode ficar escondido atrás de
                  engrenagem). Só nos DOIS modos que o Diego liberou em 20/09:
                  ⚡ Rápido online e 🏆 Minhas Ligas. Fora deles nem aparece —
                  🃏 Bafo e 🌍 Copa do Mundo **não têm leilão nenhum**, e a
                  Carreira online fica no pregão de sempre por decisão. */}
              {viceVe && viceSala && roomMode === 'rapido' && !nbaSala ? (
                <SegField label={tr('Jeito do lance', 'How you bid')}>
                  <p className="text-white/70 text-[11.5px] font-bold leading-snug">{tr('🔨 Pregão aberto: uma carta por vez, lance à vista e martelo em 5 s. No Vice City o lance é sempre assim.', '🔨 Open auction: one card at a time, open bids and the hammer in 5 s. In Vice City it is always like this.')}</p>
                </SegField>
              ) : (roomMode === 'rapido' || roomMode === 'liga') && (
                <SegField label={tr('Jeito do lance', 'How you bid')}>
                  {pregaoAbertoOk && rapidoCopaMode !== 'champions'
                    ? <Seg options={[['envelope', tr('✉️ Envelope cego', '✉️ Sealed bid')], ['tocaia', `${MODO_EMOJI} ${tr(MODO_NOME.pt, MODO_NOME.en)}`], ['pregao', tr('🔨 Pregão aberto', '🔨 Open auction')], ...(envUnicoOk && !roomDuplas ? [['unico', tr('⚡ Envelope único', '⚡ Single envelope')]] : [])] as ['envelope' | 'tocaia' | 'pregao' | 'unico', string][]}
                        /* 🏷️ 19/11: sai o NOVO do Pregão aberto e do Envelope único (Diego) */
                        value={rapidoEnvUnico && envUnicoOk && !roomDuplas ? 'unico' : rapidoPregao ? 'pregao' : rapidoHolandes ? 'tocaia' : 'envelope'} onSet={v => { setRapidoPregao(v === 'pregao'); setRapidoHolandes(v === 'tocaia'); setRapidoEnvUnico(v === 'unico') }} />
                    : <Seg options={[[false, tr('✉️ Envelope cego', '✉️ Sealed bid')], [true, `${MODO_EMOJI} ${tr(MODO_NOME.pt, MODO_NOME.en)}`]] as [boolean, string][]} value={rapidoHolandes} onSet={v => setRapidoHolandes(v)} />} {/* 🏷️ 12/10: selo NOVO da Tocaia tirado (ordem do Diego) */}
                  <p className="text-white/45 text-[10.5px] font-bold mt-1.5 leading-snug">
                    {rapidoEnvUnico && envUnicoOk && !roomDuplas
                      ? tr('⚡ As 5 posições numa tela só: cada um dá todos os lances em 180s, aperta LACRAR TUDO e vem uma revelação só. Empate = sorteio na hora. O que ninguém levou vai pro Monte de sempre.', '⚡ All 5 positions on one screen: everyone bids on everything in 180s, hits SEAL ALL and there is one reveal. Tie = draw. Whatever nobody won goes to the usual Monte.')
                      : pregaoAbertoOk && rapidoPregao && rapidoCopaMode !== 'champions'
                      ? tr('🔨 Uma carta por vez, com o lance À VISTA de todos. Cada lance novo zera o relógio; 5s sem lance = vendido. A ordem das posições é embaralhada e não tem Monte: vaga vazia no fim ganha jogador de graça.', '🔨 One card at a time, with bids IN THE OPEN. Every new bid resets the clock; 5s without a bid = sold. Positions come in shuffled order and there is no pile: empty slots at the end get a free player.')
                      : rapidoHolandes
                      ? tr(`🐊 A leva inteira na tela com UM preço só, abrindo em ${nbaSala ? 50 : 100} e CAINDO na frente de todos. Quem apertar primeiro leva o jogador pelo preço que estiver na tela. Ninguém apertou até zerar? Vai pras sobras, como sempre.`, `🐊 The whole batch on screen with ONE price, opening at ${nbaSala ? 50 : 100} and DROPPING in front of everyone. First to tap takes the player at the price on screen. Nobody tapped before zero? Off to the leftovers, as always.`)
                      : tr('✉️ O leilão de sempre: cada um escreve seu lance escondido e o maior leva no martelo.', '✉️ The usual auction: everyone writes a secret bid and the highest wins at the hammer.')}
                  </p>
                  {pregaoNovoOk && pregaoAbertoOk && rapidoPregao && rapidoCopaMode !== 'champions' && !tam10Vale && !(rapidoEnvUnico && envUnicoOk && !roomDuplas) && (
                    <div className="mt-2.5">
                      <p className="text-white/80 text-[11px] font-black uppercase tracking-wide mb-1" style={OSWALD}>{tr('Cartas na mesa (sala de 20)', 'Cards on the table (20-club room)')}</p>
                      <Seg options={[[false, tr('🃏🃏 Duas juntas', '🃏🃏 Two at once')], [true, tr('🃏 Uma por vez', '🃏 One at a time')]] as [boolean, string][]} value={paUma} onSet={v => setPaUma(v)} />
                      <p className="text-white/45 text-[10.5px] font-bold mt-1.5 leading-snug">{paUma
                        ? tr('Uma carta por vez, mesmo com 20 clubes: todo mundo briga pela mesma carta (o pregão demora mais).', 'One card at a time, even with 20 clubs: everyone fights for the same card (the auction takes longer).')
                        : tr('Com 11 clubes ou mais, saem DUAS cartas de posições diferentes, cada uma com o seu relógio (o pregão anda mais rápido).', 'With 11 clubs or more, TWO cards from different positions go up, each with its own clock (the auction moves faster).')}</p>
                    </div>
                  )}
                </SegField>
              )}
            </Section>
          )}
          <Section num={proxSec()} title={criar2 ? tr('O time', 'The team') : tr('O básico', 'The basics')} icon="🃏" sub={tr('De onde vêm as cartas e como o time joga', 'Where the cards come from and how the team plays')}>
            <div>
              {/* 🔁 NA v2 O MODO NÃO SE REPETE (Diego 29/08, olhando a tela:
                  *"lá em cima do modo já é o 1, não precisa repetir embaixo também.
                  O básico já seria o 2, mas sem repetir os modos do online"*).
                  Os cartões lá em cima JÁ são a escolha do modo — este seletor
                  (e a frase que explica o modo escolhido) fica só na tela antiga. */}
              {!criar2 && (<>
              <SegField label={canCareer ? tr('Modo de jogo (teste)', 'Game mode (test)') : tr('Modo de jogo', 'Game mode')}>
                {/* 🎛️ OS TRÊS MODOS SEMPRE À VISTA (Diego 17/08: "pode deixar esse
                    modo aparecendo e também o do carreira, e os dois coloque em
                    breve — mas pode usar somente eu com meu usuário").
                    Quem não está liberado VÊ os dois, apagados e sem clique: desperta
                    o interesse sem prometer o que ainda não dá pra entregar, e sem
                    NUNCA deixar entrar num modo que não está pronto (a trava real é
                    por conta, em sport.ts — o botão apagado é só a cara dela). */}
                {(() => {
                  // 🏆 LIGA FECHADA (20/08): o Diego cortou que ela é MODO DE JOGO, não
                  // detalhe da partida — *"tem q ser rápido, liga fechada, carreira e
                  // bafo"*. Entra aqui na fileira, por enquanto APAGADA e sem clique:
                  // o resto da liga (horário marcado, troféus na sala de espera, o dono
                  // arrumando troféu e escrevendo a regra do ranking) ainda está sendo
                  // feito. `v: null` = aba de vitrine, não vira modo nem por acidente.
                  const abasTodas: { v: typeof roomMode | null; label: string; liberado: boolean }[] = [
                    { v: 'rapido', label: tr('⚡ Rápido', '⚡ Quick'), liberado: true },
                    { v: 'liga', label: tr('🏆 Liga da Turma', '🏆 Crew League'), liberado: ligaOn }, // 🏷️ o modo se chama MINHAS LIGAS desde 23/08; a aba tinha ficado 'Liga' (Diego cobrou 29/08)
                    { v: 'carreira', label: tr('🌐 Carreira', '🌐 Career'), liberado: canCareer },
                    { v: 'elenco', label: '🃏 Bafo', liberado: salaElenco },
                  ]
                  // 🏀 no basquete: Rápido, Minhas ligas e a 🌐 Carreira (online do basquete). Bafo fica fora.
                  const abas = abasTodas.filter(a => !nbaSala || a.v === 'rapido' || a.v === 'liga' || a.v === 'carreira')
                  return (
                    <div className="flex border-[2.5px] border-black rounded-xl overflow-hidden">
                      {abas.map((a, i) => (a.liberado && a.v) ? (
                        <button key={a.label} onClick={() => setRoomMode(a.v!)}
                          className={`flex-1 font-black ${i > 0 ? 'border-l-[2.5px] border-black' : ''}`}
                          style={{ padding: '9px 1px', fontSize: 11, minWidth: 0, background: roomMode === a.v ? GOLD : '#fff', color: '#000', whiteSpace: 'nowrap', ...OSWALD }}>
                          {a.label}
                        </button>
                      ) : (
                        <button key={a.label} disabled
                          className={`flex-1 font-black ${i > 0 ? 'border-l-[2.5px] border-black' : ''}`}
                          style={{ padding: '9px 1px', fontSize: 9, minWidth: 0, background: '#fff', color: '#000', opacity: 0.4, cursor: 'default', lineHeight: 1.15, ...OSWALD }}>
                          {a.label}<br /><span style={{ fontSize: 8 }}>{tr('em breve', 'soon')}</span>
                        </button>
                      ))}
                    </div>
                  )
                })()}
              </SegField>
              <p className="text-white/40 text-[10px] font-bold mt-1 leading-snug">
                {roomMode === 'liga' ? EXPLICA.liga : isElenco ? tr('🃏 SEM LEILÃO e SEM BOTS — cada um convoca 22 cartas que já ganhou sendo campeão (na carreira ou nas salas). Só liga. No fim, o campeão toma 1 carta das 22 de alguém. Não conta pro ranking.', '🃏 NO AUCTION and NO BOTS — everyone calls up 22 cards they already won as champion (career or rooms). League only. At the end, the champion takes 1 card from someone\'s 22. Doesn\'t count for the ranking.') : !canCareer && !salaElenco ? tr('🌐 Carreira (4 divisões) e 🃏 Bafo (traga o time da sua carreira, valendo carta) estão chegando — em breve no online!', '🌐 Career (4 divisions) and 🃏 Bafo (bring your career team, cards at stake) are coming — soon online!') : !canCareer ? tr('🌐 Carreira (pirâmide de 4 divisões) tá chegando — em breve no online!', '🌐 Career (4-division pyramid) is coming — soon online!') : isCareer && nbaSala ? tr('🏀 Carreira do basquete: a turma começa na Street League e SOBE junta até a NBA. Economia igual à do futebol.', '🏀 Basketball career: the crew starts in the Street League and CLIMBS together up to the NBA. Economy just like football.') : isCareer ? tr('🏆 4 divisões — cada técnico sobe/cai por conta própria. Mesmo mundo pra todos.', '🏆 4 divisions — each manager goes up/down on their own. Same world for everyone.') : tr('🔨 O leilão de sempre — uma temporada avulsa.', '🔨 The usual auction — a one-off season.')}
              </p>
              </>)}
              {!criar2 && quadroLiga}
            </div>
            {/* 🤝 DUPLAS (beta) — só no Rápido por enquanto. 🚫 Nem na sala "🌐 Copa do Mundo" direta (Diego 15/10):
                lá não tem leilão, e a escolha de seleção não sabe de dupla (cada um escolheria a sua). */}
            {!isCareer && roomMode !== 'mundo' && !(ehDraft && roomMode === 'liga') && !(kingsVe && kingsSala && roomMode === 'rapido') && !(viceVe && viceSala && roomMode === 'rapido' && !nbaSala) /* 🌴 Vice City: sem duplas */ && (
              <div>
                <SegField label={tr('Quem comanda cada time', 'Who runs each team')}>
                  <Seg options={[[false, '👤 Solo'], [true, tr('🤝 Duplas (beta)', '🤝 Duos (beta)')]] as [boolean, string][]} value={roomDuplas} onSet={v => { setRoomDuplas(v); if (v && (rapidoCopaMode === 'champions' || rapidoCopaMode === 'supermundial' || rapidoCopaMode === 'relampago')) setRapidoCopaMode('liga_copa') /* 🤝 01/12: a competição escolhida não aceita dupla — volta pra Liga + Copa em vez de ficar escolhida escondida */ }} />
                </SegField>
                <p className="text-white/40 text-[10px] font-bold mt-1 leading-snug">
                  {roomDuplas
                    ? tr('🤝 Dá pra jogar de dois no MESMO time: um cuida de 3 posições, o outro das outras 3. Cabem 20 times, ou seja até 40 pessoas.', '🤝 Two people can play the SAME team: one handles 3 positions, the other the other 3. 20 teams fit, i.e. up to 40 people.')
                    : tr('👤 Cada pessoa comanda o próprio time — do jeito de sempre.', '👤 Each person runs their own team — the usual way.')}
                </p>
              </div>
            )}
            {isCareer && nbaSala ? (
              // 🏀 carreira ONLINE do basquete: começa na Street League (crews), sobe pra
              // G League e NBA. Sem escolher baralho nem rivais (a liga enche de crews sozinha).
              <div className="border-[2.5px] border-black rounded-xl p-2.5" style={{ background: 'rgba(255,255,255,0.06)' }}>
                <p className="text-white font-black text-[12.5px]" style={OSWALD}>{tr('🛝 Começa na Street League', '🛝 Starts in the Street League')}</p>
                <p className="text-white/55 text-[10.5px] font-bold mt-0.5 leading-snug">{tr('Liga cheia de 20 crews, pontos corridos. Indo bem, a turma SOBE junta: Street → G League → NBA (o anel). A economia é a mesma do futebol — arena, agência e caixa.', 'A full 20-crew league, round-robin. Do well and the crew climbs together: Street → G League → NBA (the ring). Same economy as football — arena, agency and cash.')}</p>
              </div>
            ) : isCareer ? (
              <div className="border-[2.5px] border-black rounded-xl p-2.5" style={{ background: 'rgba(255,255,255,0.06)' }}>
                <p className="text-white font-black text-[12.5px]" style={OSWALD}>{tr('🌎 Baralho fixo: Brasil + Europa', '🌎 Fixed deck: Brazil + Europe')}</p>
                <p className="text-white/55 text-[10.5px] font-bold mt-0.5 leading-snug">{tr('A Carreira usa os dois juntos (~700 nomes) pra preencher os 80 times das 4 divisões.', 'Career uses both together (~700 names) to fill the 80 teams of the 4 divisions.')}</p>
              </div>
            ) : (ehDraft && roomMode === 'liga') ? (
              // 📋 LIGA DRAFT: tipo, baralho e categoria já vêm prontos (mockup aprovado, caixa "Já vem pronto")
              <div className="border-[2.5px] border-black rounded-xl p-2.5 space-y-1" style={{ background: 'rgba(255,255,255,0.06)' }}>
                <p className="text-white font-black text-[12.5px]" style={OSWALD}>{tr('📋 Já vem pronto', '📋 Already set')}</p>
                <p className="text-white/70 text-[10.5px] font-bold leading-snug">🃏 {tr('Leilão de jogador (sem Clubes)', 'Player auction (no Clubs)')}</p>
                {nbaSala ? (
                  <p className="text-white/70 text-[10.5px] font-bold leading-snug">🏀 {tr('Baralho da NBA (o draft também é só da NBA)', 'NBA deck (the draft is NBA-only too)')}</p>
                ) : ehMinha ? (<>
                  {/* 🇧🇷🌍 02/11 (Diego): a Liga Draft escolhe o baralho — e o draft também só oferece aquele baralho */}
                  <p className="text-white/70 text-[10.5px] font-black uppercase tracking-wider mt-1">{tr('Baralho', 'Deck')}</p>
                  <Seg options={[['br', tr('🇧🇷 Brasil', '🇧🇷 Brazil')], ['eu', tr('🌍 Europa', '🌍 Europe')], ['both', tr('🌎 Todos (BR+EU+Mundo)', '🌎 All (BR+EU+World)')]] as [DeckChoice, string][]} value={rapidoDeck} onSet={v => setRapidoDeck(v)} />
                  <p className="text-[10.5px] font-black leading-snug" style={{ color: '#FFC400' }}>{rapidoClubes ? tr('🧱 Com Clubes o baralho é sempre Todos (Brasil ou Europa sozinhos não fecham os pacotes).', '🧱 With Clubs the deck is always All (Brazil or Europe alone can\'t fill the packs).') : rapidoDeck === 'br' ? tr('🇧🇷 Brasil: no leilão E no draft só aparecem cartas do Brasil.', '🇧🇷 Brazil: the auction AND the draft only show Brazil cards.') : rapidoDeck === 'eu' ? tr('🌍 Europa: no leilão E no draft só aparecem cartas da Europa.', '🌍 Europe: the auction AND the draft only show Europe cards.') : tr('🌎 Todos: no leilão e no draft entram cartas do Brasil, da Europa e do Mundo.', '🌎 All: the auction and the draft use Brazil, Europe and World cards.')}</p>
                </>) : <p className="text-white/70 text-[10.5px] font-bold leading-snug">🌎 {tr('Baralho Todos (Brasil + Europa + Mundo)', 'All decks (Brazil + Europe + World)')}</p>}
                {ehMinha ? (<>
                  <p className="text-white/70 text-[10.5px] font-bold leading-snug">🔨 {tr('1ª temporada: o leilão de sempre, com todas as categorias', 'Season 1: the usual auction, every category')}</p>
                  <p className="text-white/70 text-[10.5px] font-bold leading-snug">📋 {tr('Entre as temporadas: draft na ordem da tabela · 45s · pegar 1 jogador livre OU sondar o de um amigo', 'Between seasons: draft in table order · 45s · take 1 free player OR scout a friend\'s')}</p>
                  <p className="text-white/70 text-[10.5px] font-bold leading-snug">🕵️ {tr('Sondados e jogadores à venda vão pra um leilão (quem sondou pode igualar)', 'Scouted and for-sale players go to an auction (the scout can match)')}</p>
                  <p className="text-white/70 text-[10.5px] font-bold leading-snug">👕 {nbaSala ? tr('Elenco de até 15 (quinteto + banco) · 💰 moedas pela colocação', 'Roster of up to 15 (starting five + bench) · 💰 coins for your finish') : tr('Elenco de até 22 · 💰 moedas pela colocação', 'Squad of up to 22 · 💰 coins for your finish')}</p>
                </>) : (<>
                <p className="text-white/70 text-[10.5px] font-bold leading-snug">🪵 {tr('1ª temporada só com profissional e bom — ninguém começa com craque', 'Season 1 only with ex-pros and good players — nobody starts with a star')}</p>
                <p className="text-white/70 text-[10.5px] font-bold leading-snug">📋 {tr('Entre as temporadas: draft, 1 jogador por técnico, de todo o jogo · 60s pra escolher · ordem da tabela', 'Between seasons: draft, 1 player per manager, from the whole game · 60s to pick · table order')}</p>
                </>)}
                <p className="text-white/70 text-[10.5px] font-bold leading-snug">☝️ {tr('Cada jogador é único na liga', 'Each player is unique in the league')}</p>
              </div>
            ) : (kingsVe && kingsSala && kingsBarSala && roomMode === 'rapido' && !nbaSala) ? (
              <div className="border-[2.5px] border-black rounded-xl p-2.5" style={{ background: 'rgba(255,255,255,0.06)' }}>
                <p className="text-white font-black text-[12.5px]" style={OSWALD}>{tr('👑 Baralho: jogadores da Kings League Brasil', '👑 Deck: Kings League Brasil players')}</p>
                <p className="text-white/55 text-[10.5px] font-bold mt-0.5 leading-snug">{tr('91 jogadores (17 goleiros, 23 defensores, 25 meias e 26 atacantes).', '91 players (17 keepers, 23 defenders, 25 midfielders and 26 forwards).')}</p>
              </div>
            ) : ((roomMode === 'rapido' || roomMode === 'liga') && clubesOn && rapidoClubes && !nbaSala) ? (
              <div className="border-[2.5px] border-black rounded-xl p-2.5" style={{ background: 'rgba(255,255,255,0.06)' }}>
                <p className="text-white font-black text-[12.5px]" style={OSWALD}>{tr('🌎 Baralho: Todos (BR+EU+Mundo)', '🌎 Deck: All (BR+EU+World)')}</p>
                <p className="text-white/55 text-[10.5px] font-bold mt-0.5 leading-snug">{tr('No leilão de clubes precisa dos 3 baralhos: é o que dá clube suficiente pra cada setor ter pacotes diferentes.', 'The club auction needs all 3 decks: that is what gives each sector enough different clubs.')}</p>
              </div>
            ) : nbaSala && roomMode === 'rapido' ? (<>
                {/* 🌍 18/11 (Diego): dois baralhos — NBA sozinho, ou NBA + Mundo (clubes de fora da NBA, Europa inclusa). O Mundo nunca joga sozinho. */}
                <SegField label={tr('🃏 Baralho', '🃏 Deck')}>
                  <Seg options={[['nba', tr('🏀 NBA', '🏀 NBA')], ['mundo', tr('🌍 NBA + Mundo', '🌍 NBA + World')]] as ['nba' | 'mundo', string][]}
                    value={nbaMundoSel ? 'mundo' : 'nba'} onSet={v => setNbaMundoSel(v === 'mundo')} />
                  <p className="text-white/45 text-[10.5px] font-bold mt-1.5 leading-snug">{nbaMundoSel
                    ? tr(`As cartas da NBA + ${NBA_MUNDO_TOTAL} de fora dela: Europa, Brasil, Argentina, China… (Oscar, Galis, Sabonis no Real Madrid).`, `The NBA cards + ${NBA_MUNDO_TOTAL} from outside it: Europe, Brazil, Argentina, China… (Oscar, Galis, Sabonis at Real Madrid).`)
                    : tr('Só jogador com carta da NBA — do craque ao mico de draft.', 'Only players with NBA cards — from superstars to draft busts.')}</p>
                </SegField>
            </>
            ) : isElenco ? (
              // 🃏 21/11 (Diego: "exclua essa informação, sempre vai ser todos… é o baralho do jogador"): no Bafo não se escolhe baralho
              <div className="border-[2.5px] border-black rounded-xl p-2.5" style={{ background: 'rgba(255,255,255,0.06)' }}>
                <p className="text-white font-black text-[12.5px]" style={OSWALD}>{tr('🃏 Baralho: as suas cartas de campeão', '🃏 Deck: your champion cards')}</p>
                <p className="text-white/55 text-[10.5px] font-bold mt-0.5 leading-snug">{tr('Cada um joga com as cartas que já ganhou, de qualquer baralho (Brasil, Europa e Mundo). Carta repetida fica na coleção, mas no time entra uma só de cada.', 'Everyone plays with the cards they already won, from any deck (Brazil, Europe and World). A repeated card stays in your collection, but only one of each goes in the team.')}</p>
              </div>
            ) : nbaSala ? (
              // 🏀 basquete: o baralho é SEMPRE a NBA (franquias reais) — nada de escolher BR/Europa/Várzea.
              <div className="border-[2.5px] border-black rounded-xl p-2.5" style={{ background: 'rgba(255,255,255,0.06)' }}>
                <p className="text-white font-black text-[12.5px]" style={OSWALD}>{tr('🏀 Baralho da NBA', '🏀 NBA deck')}</p>
                <p className="text-white/55 text-[10.5px] font-bold mt-0.5 leading-snug">{tr('As lendas da NBA, de verdade — do craque ao mico de draft. O quinteto (5) sai no leilão.', 'The real NBA legends — from superstars to draft busts. Your starting five (5) comes out of the auction.')}</p>
              </div>
            ) : (
              <SegField label={tr('Baralho', 'Deck')}>
                <Seg options={[['br', tr('🇧🇷 Brasil', '🇧🇷 Brazil')], ['eu', tr('🌍 Europa', '🌍 Europe')], ['both', tr('🌎 Todos (BR+EU+Mundo)', '🌎 All (BR+EU+World)')]] as [DeckChoice, string][]} value={rapidoDeck} onSet={v => setRapidoDeck(v)} />
                                {/* 🥅 categoria SÓ do baralho Brasil: Todos (padrão) ou Várzea (sem craques) */}
                {rapidoDeck === 'br' && (
                  <div className="mt-2.5">
                    <p className="text-white/55 text-[10.5px] font-black uppercase tracking-wide mb-1" style={OSWALD}>{tr('Categoria', 'Category')}</p>
                    <Seg options={[[false, tr('Todos', 'All')], [true, '🥅 Várzea']] as [boolean, string][]} value={rapidoVarzea} onSet={v => setRapidoVarzea(v)} />
                    <p className="text-white/45 text-[10.5px] font-bold mt-1.5 leading-snug">{rapidoVarzea ? tr('🥅 Sem craques: só bom jogador e profissional — todo mundo no mesmo nível, peladão puro.', '🥅 No stars: only good players and ex-pros — everyone at the same level, pure pick-up football.') : tr('🇧🇷 Baralho BR inteiro, do craque ao perna-de-pau.', '🇧🇷 The whole BR deck, from the star to the donkey.')}</p>
                  </div>
                )}
              </SegField>
            )}
            {/* 🏀 formação 4-3-3/4-4-2 é do futebol; o basquete é quinteto (5), sem formação. */}
            {!isCareer && !nbaSala && !(kingsVe && kingsSala && roomMode === 'rapido') && (
              <SegField label={tr('Formação (vale pra todos)', 'Formation (for everyone)')}>
                <Seg options={[['4-3-3', '4-3-3'], ['4-4-2', '4-4-2']] as [FormationKey, string][]} value={formation} onSet={v => setFormation(v)} />
              </SegField>
            )}
          </Section>

          {/* ② OS RIVAIS — só na carreira do FUTEBOL (igual offline: host escolhe os CPUs do
              leilão). 🏀 No basquete a liga enche de crews sozinha (sem escolher rivais). */}
          {isCareer && !nbaSala && (
            <Section num={proxSec()} title={tr('Os rivais', 'The rivals')} icon="🔥" sub={tr('Os bots que entram no leilão com vocês', 'The bots that join the auction with you')}>
              <div>
                <p className="text-white/70 text-[11px] font-black uppercase mb-1.5" style={{ letterSpacing: '.1em' }}>{tr('Rivais no leilão (CPUs)', 'Rivals at the auction (CPUs)')}</p>
                <div className="grid grid-cols-4 gap-2">
                  {[3, 5, 7, 9].map(n => (
                    <button key={n} onClick={() => setCareerRivals(n)}
                      className="border-[2.5px] border-black rounded-xl py-2 font-black text-sm"
                      style={{ background: careerRivals === n ? PURPLE : '#fff', color: careerRivals === n ? '#fff' : '#000', ...OSWALD }}>
                      {n}
                    </button>
                  ))}
                </div>
                <p className="text-white/40 text-[10.5px] font-bold mt-1.5 leading-snug">{tr('Eles dão lance no pregão e disputam a temporada com vocês — igual ao offline. Na tabela aparecem como time comum (sem selo); só vocês e as SAFs ficam marcados.', 'They bid at the auction and play the season with you — just like offline. In the table they show as regular teams (no badge); only you and the SAFs are marked.')}</p>
              </div>
              <div>
                <p className="text-white text-[11px] font-black uppercase mb-1">{tr('🔥 Escolha os rivais', '🔥 Pick the rivals')} <span className="text-white/50">({careerRivalPicks.length}/{careerRivals})</span></p>
                <div className="flex flex-wrap gap-1.5">
                  {TIMES_ELITE.map(t => {
                    const on = careerRivalPicks.includes(t.team)
                    return (
                      <button key={t.team} onClick={() => toggleCareerRival(t.team)}
                        className="border-2 border-black rounded-lg px-2 py-1 font-black text-[11px] active:translate-y-0.5"
                        style={{ background: on ? '#E8503A' : '#fff', color: on ? '#fff' : '#000' }}>
                        {on ? '🔥 ' : ''}{t.team}
                      </button>
                    )
                  })}
                </div>
                <button onClick={() => setCareerRivalPicks([])} className="mt-2 border-2 border-black rounded-lg px-2.5 py-1 font-black text-[11px] bg-white text-black active:translate-y-0.5" style={OSWALD}>
                  {tr('🎲 Não escolher — usar rivais padrão', '🎲 Don\'t choose — use default rivals')}
                </button>
              </div>
            </Section>
          )}

          {/* 🏆 O CAMPEONATO (26/10): o que vem depois da liga — só no rápido/ligas/bafo (a carreira tem regras próprias) */}
          {!isCareer && !(kingsVe && kingsSala && roomMode === 'rapido') && (
            <Section num={proxSec()} title={tr('O campeonato', 'The championship')} icon="🏆" sub={tam10Vale ? tr('O que vem depois das 18 rodadas', 'What comes after the 18 rounds') : turnoVale ? tr('O que vem depois das 19 rodadas', 'What comes after the 19 rounds') : tr('O que vem depois das 38 rodadas', 'What comes after the 38 rounds')}>
              {/* 🚫 "SEM BOTS" É SÓ DA LIGA FECHADA (Diego 23/08, decisão fechada).
                  Palavras dele: *"sem bots n deve ter na sala aberta, apenas em liga
                  fechada"*. Aqui existia um seletor 🌍 Aberta × 🏆 Liga Fechada na
                  criação da sala RÁPIDA — o desenho que ele já tinha recusado em
                  22/08 (*"mostra duas vezes sobre bots"*), que vivia apagado atrás de
                  LIGA_FECHADA_LIBERADA = false. Agora saiu de vez, pra ninguém
                  religar achando que era feature esquecida.
                  A tabela sem bots continua existindo — mas SÓ no modo Liga, onde ela
                  é o ponto: `mode:'liga'` grava `ligaFechada: !ligaComBots`.
                  Sala rápida = sempre 20 times, os que faltam entram como CPU. */}
              {/* 🏆 A COPA NÃO EXISTE NA SALA DE ELENCO (Diego 17/08: "não terá copa,
                  será apenas divisão de 38 rodadas nesse modo"). Em vez de deixar o
                  seletor ligado e ignorar a escolha depois — que é o tipo de estado
                  torto que a casa não aceita — o seletor SAI da tela e o motivo fica
                  escrito. A sala já nasce com copaMode:'liga' travado. */}
              {/* ⚡ TURNO ÚNICO (06/11): só aparece com liga de 20 — liga de 10 já tem as 18 rodadas dela */}
              {turnoMostra && !isElenco && ehDraft && roomMode === 'liga' && (
                <SegField label={tr('📅 Rodadas da liga', '📅 League rounds')}>
                  <Seg options={[[false, tr('🏟️ 38 rodadas · ida e volta (padrão)', '🏟️ 38 rounds · home and away (default)')], [true, tr('⚡ 19 rodadas · só ida', '⚡ 19 rounds · one leg')]] as [boolean, string][]}
                    value={turnoUnicoSel} onSet={v => setTurnoUnicoSel(v)} />
                  <p className="text-white/45 text-[10.5px] font-bold mt-1.5 leading-snug">
                    {turnoUnicoSel
                      ? tr('⚡ Só ida: 19 jogos, todos em campo neutro — ninguém joga mais em casa que o outro.', '⚡ One leg: 19 games, all on neutral ground — nobody plays more at home than anyone else.')
                      : tr('🏟️ Ida e volta: 38 jogos, metade em casa e metade fora (o de sempre).', '🏟️ Home and away: 38 games, half at home and half away (the usual).')}
                    {roomMode === 'liga' && !ligaComBots ? tr(' Sem bots, só vale se a tabela fechar 20 times.', ' With no bots, it only applies if the table reaches 20 teams.') : ''}
                  </p>
                </SegField>
              )}
              {isElenco ? (
                <>
                <SegField label={tr('Depois da liga', 'After the league')}>
                  <div className="border-[2.5px] border-black rounded-xl px-3 py-2" style={{ background: 'rgba(255,255,255,.06)' }}>
                    <p className="font-black" style={{ fontSize: 12, color: GOLD, ...OSWALD }}>{tr('📊 Só a liga, só gente', '📊 League only, people only')}</p>
                    <p className="text-white/45 text-[10.5px] font-bold mt-1 leading-snug">{tr('2 pessoas = 5 jogos entre os dois · 3 ou 4 = todos contra todos 4 vezes · 5 a 20 = ida e volta. O 1º da tabela é o campeão.', '2 people = 5 games between the two · 3 or 4 = everyone plays everyone 4 times · 5 to 20 = home and away. Top of the table is the champion.')}</p>
                  </div>
                </SegField>
                {/* 🃏 O host decide se a partida vale carta de verdade. Amistoso
                    existe pra galera experimentar o modo sem medo de perder carta
                    — e é o Diego quem sempre pede o caminho de volta. */}
                <SegField label={tr('No fim da liga', 'At the end of the league')}>
                  <Seg options={[[true, tr('🃏 Valendo carta', '🃏 Cards at stake')], [false, tr('🤝 Amistoso', '🤝 Friendly')]] as [boolean, string][]} value={bafoValendo} onSet={v => setBafoValendo(v)} />
                  <p className="text-white/45 text-[10.5px] font-bold mt-1.5 leading-snug">
                    {bafoValendo
                      ? tr('O campeão escolhe 1 carta das 22 convocadas de quem ele quiser — e ela muda de dono de verdade. Dono que encerra antes do fim perde 2 cartas.', 'The champion picks 1 card from anyone\'s 22 — and it really changes owner. An owner who ends it early loses 2 cards.')
                      : tr('Ninguém perde nem ganha carta. Só a tabela, pra brincar sem risco.', 'Nobody loses or wins cards. Just the table, to play with no risk.')}
                  </p>
                </SegField>
                </>
              ) : (ehDraft && roomMode === 'liga' && !nbaSala) ? (
                <SegField label={tr('Depois da liga', 'After the league')}>
                  {/* 📋🏆 14/11 (Diego: *"dê opção de ter copa após a liga… só com a Copa dos 8"*): vale pra TODA temporada; muda só no 🔁 Trocar o modo */}
                  <Seg options={[['liga', tr('📊 Só a liga', '📊 League only')], ['liga_copa', tr('🏆 Liga + Copa dos 8', '🏆 League + Cup of 8')]] as ['liga' | 'liga_copa', string][]} value={draftCopa} onSet={setDraftCopa} />
                  <p className="text-white/45 text-[10.5px] font-bold mt-1 leading-snug">{draftCopa === 'liga_copa'
                    ? tr('Acabou a tabela, os 8 primeiros jogam a Copa dos 8 · depois vem o draft. Vale toda temporada.', 'When the table ends, the top 8 play the Cup of 8 · then the draft. Every season.')
                    : tr('Acabou a tabela, vem o draft e a próxima temporada. Vale toda temporada.', 'When the table ends, the draft and the next season. Every season.')}</p>
                  {draftCopa === 'liga_copa' && <p className="text-[11px] font-black mt-1.5 leading-snug rounded-lg px-2 py-1.5" style={{ color: '#fff', background: 'rgba(255,196,0,.14)', border: '2px solid ' + GOLD }}>{tr('📋 A ordem do draft é sempre pela TABELA DA LIGA. A Copa não muda o draft: ela só vale moedas e troféu.', '📋 Draft order always follows the LEAGUE TABLE. The Cup doesn\'t change the draft: it only gives coins and a trophy.')}</p>}
                  {draftCopa === 'liga_copa' && ehMinha && <p className="text-[10.5px] font-black mt-1 leading-snug" style={{ color: GOLD }}>{tr('💰 Copa: campeão leva as moedas do campeão da liga + troféu · vice, as do vice · semi 12 · quartas 6', '💰 Cup: champion gets the league champion\'s coins + trophy · runner-up, the runner-up\'s · semi 12 · quarters 6')}</p>}
                </SegField>
              ) : nbaSala && (roomMode === 'rapido' || roomMode === 'liga') ? (<>
                {/* 🏀 18/11 SALA NBA: tamanho e formato (mockup aprovado; NBA Cup fora por enquanto). Explicação embaixo de cada escolha. */}
                <SegField label={tr('🏀 Times na liga', '🏀 Teams in the league')}>
                  <Seg options={[[30, tr('30 · NBA real', '30 · real NBA')], [20, tr('20 times', '20 teams')], [10, tr('10 times', '10 teams')]] as [30 | 20 | 10, string][]}
                    value={nbaTamSel} onSet={v => setNbaTamSel(v)} />
                  <p className="text-white/45 text-[10.5px] font-bold mt-1.5 leading-snug">{nbaTamSel === 30
                    ? tr('As 30 franquias reais: Leste 15 · Oeste 15. Cada um da sala entra no lugar de uma franquia. 82 jogos pra cada time.', 'The 30 real franchises: East 15 · West 15. Everyone in the room takes a franchise\'s place. 82 games each.')
                    : nbaTamSel === 20
                      ? tr('Leste 10 · Oeste 10. Cada um enfrenta todos 2 vezes: 38 jogos.', 'East 10 · West 10. Everyone plays everyone twice: 38 games.')
                      : tr('Leste 5 · Oeste 5. Cada um enfrenta todos 4 vezes: 36 jogos.', 'East 5 · West 5. Everyone plays everyone 4 times: 36 games.')}</p>
                </SegField>
                <SegField label={tr('Formato', 'Format')}>
                  <Seg options={[['playoffs', tr('🎟️ Liga + Play-In + Playoffs', '🎟️ League + Play-In + Playoffs')], ['liga', tr('📊 Só a liga', '📊 League only')]] as ['liga' | 'playoffs', string][]}
                    value={nbaFormSel} onSet={v => setNbaFormSel(v)} />
                  <p className="text-white/45 text-[10.5px] font-bold mt-1.5 leading-snug">{nbaFormSel === 'liga'
                    ? tr('Campeão = melhor campanha. Acabou a tabela, acabou a temporada.', 'Champion = best record. When the table ends, the season ends.')
                    : nbaTamSel === 30
                      ? tr('1º ao 6º de cada conferência vão direto. 7º ao 10º disputam o Play-In pelas 2 últimas vagas. Playoffs com 16 times, toda série melhor de 7.', '1st to 6th of each conference go straight in. 7th to 10th play the Play-In for the last 2 spots. 16-team playoffs, every series best of 7.')
                      : nbaTamSel === 20
                        ? tr('1º e 2º de cada conferência vão direto. 3º ao 6º disputam o Play-In pelas 2 últimas vagas. Playoffs com 8 times, toda série melhor de 7.', '1st and 2nd of each conference go straight in. 3rd to 6th play the Play-In for the last 2 spots. 8-team playoffs, every series best of 7.')
                        : tr('O 1º de cada conferência vai direto. 2º×3º e 4º×5º, e os vencedores brigam pela 2ª vaga. Final de conferência e Finals, toda série melhor de 7.', 'The 1st of each conference goes straight in. 2nd×3rd and 4th×5th, and the winners fight for the 2nd spot. Conference finals and Finals, every series best of 7.')}</p>
                </SegField>
              </>) : nbaSala ? (
                // 🏀 basquete: nada de competição de futebol. Street League = só a tabela;
                // G League/NBA = PLAYOFFS por conferência (automático). Sem seletor.
                <SegField label={tr('Depois da liga', 'After the league')}>
                  <div className="border-[2.5px] border-black rounded-xl px-3 py-2" style={{ background: 'rgba(255,255,255,.06)' }}>
                    <p className="font-black" style={{ fontSize: 12, color: GOLD, ...OSWALD }}>{tr('🏀 Playoffs (nos andares de cima)', '🏀 Playoffs (upper tiers)')}</p>
                    <p className="text-white/45 text-[10.5px] font-bold mt-1 leading-snug">{tr('Na Street League é só a tabela. Na G League e na NBA os melhores vão aos PLAYOFFS por conferência e brigam pelo anel 💍 — automático, igual à NBA de verdade.', 'In the Street League it is just the table. In the G League and the NBA the best go to the conference PLAYOFFS and fight for the ring 💍 — automatic, like the real NBA.')}</p>
                  </div>
                </SegField>
              ) : (<>
                {/* 🏟️ TIMES NA LIGA (04/11, Diego: *"a pessoa agora escolhe 10 times ou 20 times na tabela da liga… com 10, se tiver 2
                    usuários entram 8 bots"*). A única mudança de jogo é completar com bots até 10 em vez de 20 (18 rodadas). O que vem
                    depois da liga já fecha com 10 (Copa dos 8 = os 8 primeiros de 10; Liberta = os 8 primeiros; Copa do Mundo/Euro/
                    regionais = a máquina completa as vagas). Relâmpago e Só Champions NÃO têm liga: o 10 fica travado. */}
                {tam10Mostra && (
                  <SegField label={tr('🏟️ Times na liga', '🏟️ Teams in the league')}>
                    <Seg options={(viceAqui ? [[10, tr('⚡ 10 times (padrão, mais curto)', '⚡ 10 teams (default, shorter)')], [20, tr('🐢 20 times (demora mais)', '🐢 20 teams (takes longer)')]] : [[20, tr('20 times (padrão)', '20 teams (default)')], [10, tr('10 times', '10 teams')]]) as [20 | 10, string][]}
                      value={tam10Travado ? 20 : ligaTamanho} onSet={v => setLigaTamanho(v)} travados={tam10Travado ? ['10'] : []} />
                    <p className="text-white/45 text-[10.5px] font-bold mt-1.5 leading-snug">
                      {viceAqui && !tam10Travado ? (ligaTamanho === 10
                        ? tr('🌴 10 times = o Vice City mais curto: pregão menor e liga de 18 rodadas. Quer partida rápida? Fica no 10.', '🌴 10 teams = the shortest Vice City: smaller auction and an 18-round league. Want a quick game? Stay on 10.')
                        : tr('🐢 20 times DEMORA MAIS: o pregão tem o dobro de cartas (sempre uma por vez na mesa) e a liga é maior. Cabem até 20 técnicos de gente; os bots completam o que faltar.', '🐢 20 teams TAKES LONGER: the auction has twice the cards (still one at a time on the table) and the league is bigger. Up to 20 human managers; bots fill the rest.')) : tam10Travado
                        ? (rapidoCopaMode === 'relampago'
                          ? tr('🔒 10 times não vale aqui: o ⚡ Relâmpago não tem liga — o tamanho é o da chave (16 ou 32).', '🔒 10 teams doesn\'t apply here: ⚡ Lightning has no league — the size is the draw (16 or 32).')
                          : tr('🔒 10 times não vale aqui: a ⭐ Só Champions não tem liga — é a tabela de 36.', '🔒 10 teams doesn\'t apply here: ⭐ Champions only has no league — it is the table of 36.'))
                        : ligaTamanho === 10
                          ? tr('⚡ Liga de 10 = mais rápida (18 rodadas). Cabem até 10 times; os bots completam.', '⚡ 10-team league = quicker (18 rounds). Up to 10 teams; bots fill the rest.')
                          : (turnoVale ? tr('🏟️ Liga de 20 em turno único (19 rodadas).', '🏟️ 20-team league in a single round-robin (19 rounds).') : tr('🏟️ Liga de 20 = a de sempre (38 rodadas).', '🏟️ 20-team league = the usual one (38 rounds).'))}
                    </p>
                  </SegField>
                )}
                {/* ⚡ TURNO ÚNICO (06/11): logo abaixo dos times na liga — só com 20 (a de 10 já tem as 18 dela) */}
                {turnoMostra && !(ehDraft && roomMode === 'liga') && (
                  <SegField label={tr('📅 Rodadas da liga', '📅 League rounds')}>
                    <Seg options={(viceAqui ? [[true, tr('⚡ 19 rodadas · só ida (padrão, mais curto)', '⚡ 19 rounds · one leg (default, shorter)')], [false, tr('🐢 38 rodadas · ida e volta (demora mais)', '🐢 38 rounds · home and away (takes longer)')]] : [[false, tr('🏟️ 38 rodadas · ida e volta (padrão)', '🏟️ 38 rounds · home and away (default)')], [true, tr('⚡ 19 rodadas · só ida', '⚡ 19 rounds · one leg')]]) as [boolean, string][]}
                      value={turnoUnicoSel} onSet={v => setTurnoUnicoSel(v)} />
                    <p className="text-white/45 text-[10.5px] font-bold mt-1.5 leading-snug">
                      {turnoUnicoSel
                        ? tr('⚡ Só ida: 19 jogos, todos em campo neutro — ninguém joga mais em casa que o outro.', '⚡ One leg: 19 games, all on neutral ground — nobody plays more at home than anyone else.')
                        : tr('🏟️ Ida e volta: 38 jogos, metade em casa e metade fora (o de sempre).', '🏟️ Home and away: 38 games, half at home and half away (the usual).')}
                      {roomMode === 'liga' && !ligaComBots ? tr(' Sem bots, só vale se a tabela fechar 20 times.', ' With no bots, it only applies if the table reaches 20 teams.') : ''}
                    </p>
                  </SegField>
                )}
                {/* 🃏 19/11 (Diego: "deixar padrão 3 cartas de golpe, ou você ter 4 ou 5… para decidir") */}
                {viceAqui && (
                  <SegField label={tr('🃏 Cartas de golpe por técnico', '🃏 Heist cards per manager')}>
                    <Seg options={[[3, tr('3 (padrão)', '3 (default)')], [4, '4'], [5, '5']] as [3 | 4 | 5, string][]} value={viceCartasSel} onSet={v => setViceCartasSel(v)} />
                    <p className="text-white/45 text-[10.5px] font-bold mt-1.5 leading-snug">{tr('Todo mundo recebe as cartas no sorteio do começo. Mais cartas = mais golpe, mais confusão.', 'Everyone gets their cards in the opening draw. More cards = more heists, more chaos.')}</p>
                  </SegField>
                )}
                <SegField label={tr('Depois da liga', 'After the league')}>
                  {/* 🌎 A Libertadores é a TERCEIRA opção — e nunca vem junto com a
                      Copa dos 8: é uma OU a outra, porque as duas ocupam o mesmo
                      lugar (o que acontece quando a liga acaba). Como é um botão
                      só, não tem estado torto possível. 🔒 Enquanto está em
                      construção, só a conta do Diego enxerga a opção. */}
                  {/* 🌐 O GLOBO DA COPA DO MUNDO É O DE GRADINHA, e é de propósito:
                      aqui ela fica LADO A LADO com a Libertadores (🌎), e o Diego
                      pegou na tela — *"tem que ter uma diferenciação do emoji de
                      mundo e liberta"*. 🌍 e 🌎 são o mesmo desenho girado; no
                      tamanho do botão viram a mesma bolinha azul. NÃO trocar de
                      volta sem trocar o da Liberta junto. */}
                  {/* 🌐 "Liga + Copa do Mundo" (01/09, pedido do Diego): a liga
                      roda normal e, quando ela acaba, os 20 times viram seleções e
                      rola a Copa do Mundo. Por baixo ela é `copaMode: 'liga'` (sem
                      Copa dos 8, sem Libertadores) + a marca `mundoNaLiga` — assim
                      o motor do leilão não muda em NADA, e a Copa entra por cima na
                      tela de fim de temporada. */}
                  {/* ⭐ A CHAMPIONS ENTRA AQUI, junto das outras ligas (ordem dele:
                      *"já pode colocar lá juntos das ligas"*) — com a tarja **EM BREVE**,
                      **meio apagada** e **sem deixar marcar**. Palavras dele (21/09):
                      *"é selo de em breve mas ninguém pode jogar ele ainda"*. Ou seja:
                      a vitrine aparece pra todo mundo (é o recado de que vem aí) e o
                      botão não acende. Só `CHAMPIONS_TESTERS` (a conta dele) abre, pra
                      ele poder testar antes de soltar.
                      🧩 Com 5 opções o `Seg` vira grade de 2 colunas sozinho — era
                      isso que estava espremido. */}
                  {/* 🧩 Duas prateleiras, como no mockup aprovado (10/10): o que se joga COM O
                      SEU TIME do leilão e o que se joga CONVOCANDO (o time vem do país/clube). */}
                  {(() => {
                    type ModoCopa = 'liga_copa' | 'liga_liberta' | 'champions' | 'supermundial' | 'relampago' | 'liga_mundo' | 'liga_euro' | 'liga_america' | 'liga_libsala' | 'liga_mundialsala' | 'liga_champsala' | 'liga' | 'liga_riosp' | 'liga_sulminas' | 'liga_nordeste'
                    // 🏆 19/11 (Diego: "não tem mais a libertadores na parte de cima… agora será só essa de convocar"): a Liberta antiga (time do leilão) saiu da prateleira
                    // 🔁 19/11, mais tarde (Diego: "volte a libertadores q tinha antes Tb sem convocar pra ter os dois"): voltou, na prateleira do SEU TIME
                    const todas: [ModoCopa, string][] = [...(([['liga_copa', tr('🏆 Liga + Copa dos 8', '🏆 League + Cup of 8')], ['liga_liberta', tr('🌎 Liga + Liberta', '🌎 League + Liberta')], ['champions', tr('⭐ Só Champions', '⭐ Champions only')], ['liga_mundo', tr('🌐 Liga + Copa do Mundo', '🌐 League + World Cup')], ['liga', tr('📊 Só liga', '📊 League only')]]) as ['liga_copa' | 'liga_liberta' | 'champions' | 'liga_mundo' | 'liga', string][]).filter(([v]) => !(v === 'champions' && roomDuplas)), // 🤝 01/12 (Diego): a ⭐ Só Champions (tabela de 36) não foi feita pra dupla — some com Duplas, igual Só Super Mundial e Relâmpago. A ⭐ Liga + Champions (convocar) continua.
                      // 🏟️ as copas regionais (liberadas pra todos em 11/10)
                      // ⚡ Relâmpago (28/10): só sala rápida, sem duplas, e por enquanto só a conta do Diego cria
                      // 🇪🇺 Liga + Eurocopa (31/10): na prateleira de CONVOCAR, selo NOVO
                      ...(euroOn ? [['liga_euro', tr('🇪🇺 Liga + Eurocopa', '🇪🇺 League + Euro')] as ['liga_euro', string]] : []),
                      // 🌎 Liga + Copa América (19/11): a mesma porta da Euro, 16 seleções do formato real. Só na conta do Diego até liberar.
                      // 🔒 19/11 (Diego: "publique p todos… deixe oculto sem poder apertar e coloque em breve pros dois"): aparece pra todos com
                      // EM BREVE e travada; só destrava na conta dele (`americaOn`/`libSalaOn`) pra ele testar.
                      ...(getSport() !== 'basquete' ? [['liga_america', tr('🌎 Liga + Copa América', '🌎 League + Copa América')] as ['liga_america', string]] : []),
                      // 🏆 Liga + Libertadores (19/11): clubes REAIS, escolhidos na ordem da tabela, formato real. Só na conta do Diego até liberar.
                      ...(getSport() !== 'basquete' ? [['liga_libsala', tr('🏆 Liga + Libertadores', '🏆 League + Libertadores')] as ['liga_libsala', string]] : []),
                      // 🌍 26/11: Liga + Super Mundial — os 32 clubes do Mundial de 2025, convocados. Só Diego e Futpoint por enquanto.
                      ...(supMunOn && getSport() !== 'basquete' && !(viceVe && viceSala && roomMode === 'rapido') ? [['liga_mundialsala', tr('🌍 Liga + Super Mundial', '🌍 League + Super Club World Cup')] as ['liga_mundialsala', string]] : []),
                      // ⭐ 26/11: Liga + Champions convocando — os 36 da Champions 2025–26 (fase de liga). Só Diego e Futpoint.
                      ...((supMunOn || CHAMPIONS_SALA_GERAL) && getSport() !== 'basquete' && !(viceVe && viceSala && roomMode === 'rapido') ? [['liga_champsala', tr('⭐ Liga + Champions', '⭐ League + Champions')] as ['liga_champsala', string]] : []),
                      // 🌍 26/11: Só Super Mundial — sem liga, o time do leilão no Mundial de Clubes de 2025 (até 32). Só Diego e Futpoint.
                      ...(supMunOn && roomMode === 'rapido' && !roomDuplas && getSport() !== 'basquete' && !(viceVe && viceSala) ? [['supermundial', tr('🌍 Só Super Mundial', '🌍 Super Club World Cup only')] as ['supermundial', string]] : []),
                      ...(relampagoOn && roomMode === 'rapido' && !roomDuplas ? [['relampago', tr('⚡ Mata-mata Relâmpago', '⚡ Lightning Knockout')] as ['relampago', string]] : []),
                      ...(regionalOn ? (['riosp', 'sulminas', 'nordeste'] as const).map(id => [`liga_${id}`, `${tr('Liga +', 'League +')} ${getLang() === 'en' ? COPAS_REGIONAIS[id].nomeEn : COPAS_REGIONAIS[id].nome}`] as ['liga_riosp' | 'liga_sulminas' | 'liga_nordeste', string]) : [])]
                    if ((viceVe && viceSala && roomMode === 'rapido' && !nbaSala)) { for (let i = todas.length - 1; i >= 0; i--) if (todas[i][0] === 'champions' || todas[i][0] === 'relampago') todas.splice(i, 1) } // 🌴 Vice City: sem Champions e sem Relâmpago
                    const convoca = (v: ModoCopa) => v === 'liga_mundo' || v === 'liga_euro' || v === 'liga_america' || v === 'liga_libsala' || v === 'liga_mundialsala' || v === 'liga_champsala' || regionalId(v) !== null
                    const prateleira = (titulo: string, lista: [ModoCopa, string][]) => lista.length === 0 ? null : (
                      <>
                        {titulo && <p className="font-black mt-2 mb-1" style={{ fontSize: 10.5, letterSpacing: 1, color: 'rgba(255,255,255,.55)', ...OSWALD }}>{titulo}</p>}
                        <Seg options={lista}
                          value={rapidoCopaMode} onSet={v => setRapidoCopaMode(v)}
                          travados={[...(championsOn && !(pregaoAbertoOk && rapidoPregao) ? [] : ['champions' as const]), ...(pregaoAbertoOk && rapidoPregao ? ['supermundial' as const] : []), ...regionalTravadas, ...(americaOn ? [] : ['liga_america' as const]), ...(libSalaOn ? [] : ['liga_libsala' as const])]}
                          selos={{ liga_champsala: tr('novo', 'new'), liga_mundialsala: tr('novo', 'new'), supermundial: pregaoAbertoOk && rapidoPregao ? tr('fora do pregão', 'not in open') : tr('novo', 'new'), liga_mundo: seloNovo(), liga_euro: tr('novo', 'new'), liga_america: americaOn ? tr('novo', 'new') : tr('em breve', 'soon'), liga_libsala: libSalaOn ? tr('novo', 'new') : tr('em breve', 'soon'), /* 🏷️ 28/10: saiu de 'em testes' (Diego) */ ...(!championsOn ? { champions: tr('em breve', 'soon') } : pregaoAbertoOk && rapidoPregao ? { champions: tr('fora do pregão', 'not in open') } : {}), ...(regionalOn ? Object.fromEntries((['riosp', 'sulminas', 'nordeste'] as const).map(id => [`liga_${id}`, clubesDaCopa(id).n < 2 ? tr('em breve', 'soon') : undefined])) : {}) }} /> {/* 🏷️ 18/10: sai o selo TESTE dos estaduais (ordem do Diego); "em breve" fica onde ainda não tem clube */}
                      </>
                    )
                    // 🧭 09/12 (passo a passo, Diego: *"dá um destaque maior no convocando"*): o CONVOCANDO vem primeiro, no quadro com a faixa
                    if (passosOn && todas.some(([v]) => convoca(v))) return <>
                      <div className="ll-wiz-convoca"><b>{tr('🔥 O MAIS ESCOLHIDO · CONVOCANDO', '🔥 MOST PICKED · CALL-UP')}</b>
                        <p>{tr('Depois da liga, cada um assume um clube ou seleção de verdade e convoca o time.', 'After the league, everyone takes a real club or national team and calls up the squad.')}</p>
                        <div>{prateleira('', todas.filter(([v]) => convoca(v)))}</div></div>
                      {prateleira(tr('⚽ COM O SEU TIME', '⚽ WITH YOUR TEAM'), todas.filter(([v]) => !convoca(v)))}
                    </>
                    return <>
                      {prateleira(tr('⚽ COM O SEU TIME', '⚽ WITH YOUR TEAM'), todas.filter(([v]) => !convoca(v)))}
                      {prateleira(tr('📋 CONVOCANDO', '📋 CALL-UP'), todas.filter(([v]) => convoca(v)))}
                    </>
                  })()}
                  {/* 🎲 28/11 (Diego: *"tem streamer ou gente que prefere sorteio"*): nas convocadas de CLUBE, o dono escolhe como cada um pega o clube */}
                  {(rapidoCopaMode === 'liga_libsala' || rapidoCopaMode === 'liga_mundialsala' || rapidoCopaMode === 'liga_champsala' || rapidoCopaMode === 'liga_mundo' || rapidoCopaMode === 'liga_euro' || rapidoCopaMode === 'liga_america' || regionalId(rapidoCopaMode) !== null) && getSport() !== 'basquete' && (
                    <div className="mt-2">
                      <p className="font-black mb-1" style={{ fontSize: 10.5, letterSpacing: 1, color: 'rgba(255,255,255,.55)', ...OSWALD }}>{rapidoCopaMode === 'liga_mundo' || rapidoCopaMode === 'liga_euro' || rapidoCopaMode === 'liga_america' ? tr('🎲 COMO CADA UM PEGA A SELEÇÃO', '🎲 HOW EACH ONE GETS A NATION') : tr('🎲 COMO CADA UM PEGA O CLUBE', '🎲 HOW EACH ONE GETS A CLUB')}</p>
                      <Seg options={[[false, tr('🏆 Pelo ranking da liga', '🏆 By league ranking')], [true, tr('🎲 Sorteio ao vivo', '🎲 Live draw')]] as [boolean, string][]}
                        value={sorteioClubesSel} onSet={v => setSorteioClubesSel(v)} />
                      <p className="text-white/45 text-[10.5px] font-bold mt-1 leading-snug">{sorteioClubesSel
                        ? tr('Acabou a liga, você aperta INICIAR e a sala inteira vê o sorteio, um a um, com suspense. Só os técnicos de gente entram; os bots ficam com o que sobrar.', 'When the league ends you tap START and the whole room watches the draw, one by one, with suspense. Only human managers are in it; bots get what is left over.')
                        : tr('O campeão da liga escolhe primeiro, e assim por diante (40 s cada).', 'The league champion picks first, and so on (40 s each).')}</p>
                    </div>
                  )}
                  {/* ⚡ Relâmpago: o dono escolhe o tamanho da chave (Diego 28/10: *"faz c 16 então msm e 32 a pessoa escolhe ao criar"*) */}
                  {rapidoCopaMode === 'relampago' && (
                    <div className="mt-2">
                      <p className="font-black mb-1" style={{ fontSize: 10.5, letterSpacing: 1, color: 'rgba(255,255,255,.55)', ...OSWALD }}>{tr('⚡ TAMANHO DA CHAVE', '⚡ DRAW SIZE')}</p>
                      <Seg options={[[16, tr('16 times · começa nas oitavas', '16 teams · starts at R16')], [32, tr('32 times · começa na rodada de 32', '32 teams · starts at R32')]] as [16 | 32, string][]}
                        value={relampagoChave} onSet={v => setRelampagoChave(v)} />
                    </div>
                  )}
                  <p className="text-white/45 text-[10.5px] font-bold mt-1.5 leading-snug">
                    {rapidoCopaMode === 'relampago' ? (getLang() === 'en'
                      ? <>⚡ <b>No league</b>: after the auction it goes straight to the draw. <b>Two legs</b> in every round and a <b>single-match final</b>; level on aggregate goes to penalties. The room fits up to <b>{relampagoChave} people</b> — bots fill the rest of the draw.</>
                      : <>⚡ <b>Sem liga</b>: acabou o leilão, sai o sorteio da chave. <b>Ida e volta</b> em toda fase e <b>final em jogo único</b>; empate no placar somado vai pros pênaltis. A sala cabe até <b>{relampagoChave} pessoas</b> — os bots completam a chave.</>)
                    : regionalId(rapidoCopaMode) ? (() => {
                      const id = regionalId(rapidoCopaMode)!, c = COPAS_REGIONAIS[id], v = clubesDaCopa(id).todos.length
                      return getLang() === 'en'
                        ? <>{c.emoji} League over, the <b>top {v}</b> pick a club from the region in table order (<b>45s each</b> — miss it and you get the <b>worst club left</b>) and call up their 11 in <b>90s</b>. Two sides of {v / 2}: each club plays the {v / 2} of the <b>other side</b>, then crossed knockouts. The rest of the league sits this one out.</>
                        : <>{c.emoji} Acabou a liga, os <b>{v} primeiros</b> escolhem um clube da região na ordem da tabela (<b>45s cada</b> — quem não escolher fica com o <b>pior que sobrou</b>) e convocam os 11 em <b>90s</b>. Dois lados de {v / 2}: cada clube joga contra os {v / 2} do <b>outro lado</b>, depois mata-mata cruzado. O resto da liga fica de fora.</>
                    })() : rapidoCopaMode === 'supermundial' ? (getLang() === 'en'
                      ? <>🌍 <b>No league</b>: after the auction it goes straight to the <b>Super Club World Cup</b> in the 2025 format, with <b>your auction team</b>. The room fits up to <b>32 people</b>; the real clubs of that tournament fill the rest (Real Madrid, Chelsea, Flamengo, Auckland City…), each with its own cards. 8 groups of 4 in a single round, top 2 go through, and every knockout game is one-off.</>
                      : <>🌍 <b>Sem liga</b>: acabou o leilão, vai direto pro <b>Super Mundial</b> no formato de 2025, com <b>o seu time do leilão</b>. A sala cabe até <b>32 pessoas</b>; os clubes de verdade daquele Mundial completam o resto (Real Madrid, Chelsea, Flamengo, Auckland City…), cada um com as cartas dele. 8 grupos de 4 em turno único, passam os 2 primeiros e todo o mata-mata é jogo único.</>)
                    : rapidoCopaMode === 'liga_champsala' ? (getLang() === 'en'
                      ? <>⭐ League over, <b>every team picks a real club from the 2025–26 Champions League</b> in table order (1st picks first; bots take the best one left) and calls up 11 from <b>that club's cards</b> — your auction squad sits this one out. <b>36 clubs</b> (the machine fills the rest), real format: a <b>single 36-club league phase</b> with 8 games each; 1st–8th go to the round of 16, 9th–24th play the <b>play-offs</b>, two legs up to the semis and a <b>one-off final</b>.</>
                      : <>⭐ Acabou a liga, <b>cada time escolhe um clube de verdade da Champions 2025–26</b> na ordem da tabela (o 1º escolhe primeiro; o bot leva o melhor que sobrou) e convoca 11 das <b>cartas desse clube</b> — o time do leilão fica de fora. <b>36 clubes</b> (a máquina completa), formato real: <b>fase de liga numa tabela só</b> com 8 jogos cada; do 1º ao 8º vai pras oitavas, do 9º ao 24º joga o <b>playoff</b>, ida e volta até a semi e <b>final em jogo único</b>.</>)
                    : rapidoCopaMode === 'liga_mundialsala' ? (getLang() === 'en'
                      ? <>🌍 League over, <b>every team picks a real club from the 2025 Club World Cup</b> in table order (1st picks first; bots take the best one left) and calls up 11 from <b>that club's cards</b> — your auction squad sits this one out. <b>32 clubs</b> (the machine fills the rest), real format: 8 groups of 4 in a <b>single round</b>, top 2 go through, and <b>every knockout game is one-off</b> up to the final.</>
                      : <>🌍 Acabou a liga, <b>cada time escolhe um clube de verdade do Mundial de Clubes de 2025</b> na ordem da tabela (o 1º escolhe primeiro; o bot leva o melhor que sobrou) e convoca 11 das <b>cartas desse clube</b> — o time do leilão fica de fora. <b>32 clubes</b> (a máquina completa), formato real: 8 grupos de 4 em <b>turno único</b>, passam os 2 primeiros e <b>todo o mata-mata é jogo único</b> até a final.</>)
                    : rapidoCopaMode === 'liga_libsala' ? (getLang() === 'en'
                      ? <>🏆 League over, <b>every team picks a real South American club</b> in table order (1st picks first; bots take the best one left) and calls up 11 from <b>that club's cards</b> — your auction squad sits this one out. <b>32 clubs</b> (the machine fills the rest), real format: 8 groups home and away, top 2 go through, <b>two legs</b> in the round of 16, quarters and semis, and a <b>one-off final</b>.</>
                      : <>🏆 Acabou a liga, <b>cada time escolhe um clube sul-americano de verdade</b> na ordem da tabela (o 1º escolhe primeiro; o bot leva o melhor que sobrou) e convoca 11 das <b>cartas desse clube</b> — o time do leilão fica de fora. <b>32 clubes</b> (a máquina completa), formato real: 8 grupos em turno e returno, passam os 2 primeiros, <b>ida e volta</b> nas oitavas, quartas e semi, e <b>final em jogo único</b>.</>)
                    : rapidoCopaMode === 'liga_america' ? (getLang() === 'en'
                      ? <>🌎 League over, the <b>top 16 become national teams of the Americas</b> and the <b>Copa América</b> happens, in the real 2024 format: <b>16 nations</b> (the 10 from South America + 6 CONCACAF guests), 4 groups of 4, the top 2 go through to the quarter-finals and every knockout tie is one-off. Whoever finished the league <b>1st picks first</b>. Your auction squad sits this one out: you call up 11 from the nation you pick.</>
                      : <>🌎 Acabou a liga, os <b>16 primeiros viram seleções das Américas</b> e rola a <b>Copa América</b> no formato real de 2024: <b>16 seleções</b> (as 10 da América do Sul + 6 convidadas da Concacaf), 4 grupos de 4, passam os 2 primeiros pras quartas e todo o mata-mata é jogo único. Quem terminou a liga <b>em 1º escolhe primeiro</b>. O time do leilão fica de fora: você convoca 11 da seleção que escolher.</>)
                    : rapidoCopaMode === 'liga_euro' ? (getLang() === 'en'
                      ? <>🇪🇺 League over, the <b>top 20 become European national teams</b> and the <b>Euro</b> happens: <b>24 nations</b>, 6 groups of 4, 16 go through (top 2 + the 4 best 3rd-placed) and one-off knockout ties from the round of 16 to the final. Whoever finished the league <b>1st picks first</b>; the spots left over are machine teams.</>
                      : <>🇪🇺 Acabou a liga, os <b>times viram seleções da Europa</b> e rola a <b>Eurocopa</b>: <b>24 seleções</b>, 6 grupos de 4, passam 16 (os 2 primeiros + os 4 melhores 3ºs) e mata-mata em jogo único, das oitavas à final. Quem terminou a liga <b>em 1º escolhe primeiro</b>; as vagas que sobram ficam com a máquina.</>)
                    : getLang() === 'en' ? (rapidoCopaMode === 'liga_mundo'
                      ? <>🌐 League over, the <b>{tam10Vale ? 10 : 20} teams become national teams</b> and the <b>World Cup</b> happens: 6 groups of 4, 16 go through (top 2 + the 4 best 3rd-placed) and one-off knockout ties from the round of 16 to the final. Whoever finished the league <b>1st picks their nation first</b>, and so on — the bots get the leftovers. <b>No Cup of 8</b> in this room.</>
                      : rapidoCopaMode === 'champions'
                      ? <>⭐ <b>No league</b>: after the auction it goes straight to ONE table of 36 — <b>everyone in the room</b> (up to <b>36 people</b>) and, to fill it, clubs owned by real people. 8 games against 8 different opponents. 1st-8th go straight to the round of 16, 9th-24th play a two-legged playoff, 25th-36th are out.</>
                      : rapidoCopaMode === 'liga_liberta'
                      ? <>🌎 League over, the <b>top 8</b> enter the Libertadores with <b>24 clubs from the continent</b> (32 in total): 8 groups of 4, 2 go through, and the knockouts run to a single final. <b>No Cup of 8</b> in this room.</>
                      : rapidoCopaMode === 'liga_copa'
                        ? <>🏆 League over, the top 8 play the Cup of 8 — home and away up to a single final.</>
                        : <>📊 Just the table, start to finish. The champion is whoever gets the most points.</>) : rapidoCopaMode === 'liga_mundo'
                      ? <>🌐 Acabou a liga, os <b>{tam10Vale ? 10 : 20} times viram seleções</b> e rola a <b>Copa do Mundo</b>: 6 grupos de 4, passam 16 (os 2 primeiros + os 4 melhores 3ºs) e mata-mata em jogo único, das oitavas à final. Quem terminou a liga <b>em 1º escolhe a seleção primeiro</b>, e assim por diante — os bots ficam com as sobras. <b>Não tem Copa dos 8</b> nesta sala.</>
                      : rapidoCopaMode === 'champions'
                      ? <>⭐ <b>Sem liga</b>: acabou o leilão, vai direto pra tabela ÚNICA de 36 — <b>todo mundo da sala</b> (até <b>36 pessoas</b>) e, completando, clubes de gente de verdade. 8 jogos contra 8 adversários diferentes. Do 1º ao 8º vão direto pras oitavas, do 9º ao 24º jogam um repescão de ida e volta, e do 25º pra baixo estão fora.</>
                      : rapidoCopaMode === 'liga_liberta'
                      ? <>🌎 Acabou a liga, os <b>8 primeiros</b> entram na Libertadores com <b>24 clubes do continente</b> (32 no total): 8 grupos de 4, passam 2, e o mata-mata vai até a final única. <b>Não tem Copa dos 8</b> nesta sala.</>
                      : rapidoCopaMode === 'liga_copa'
                        ? <>🏆 Acabou a liga, os 8 primeiros disputam a Copa dos 8 — ida e volta até a final única.</>
                        : <>📊 Só a tabela, do começo ao fim. Campeão é quem fizer mais pontos.</>}
                  </p>
                </SegField>
              </>)}
            </Section>
          )}

          {/* 📺 A PARTIDA — como o jogo passa na tela (ritmo e placar/2D) */}
          {!isCareer && (!roomStream || getSport() !== 'basquete') && (
            <Section num={proxSec()} title={tr('A partida', 'The match')} icon="📺" sub={tr('Como o jogo passa na tela', 'How the match shows on screen')}>
              {/* ⭐ 26/10 (Diego): criar sala no MANUAL é do plano (a régua do Modo Manual de sempre, `useHasManual`). Quem não tem
                  vê a opção com a ⭐ e o porquê; jogar numa sala manual de outra pessoa continua grátis. */}
              {!roomStream && (
                <SegField label={tr('Ritmo', 'Pace')}>
                  <Seg options={[[false, '⚡ Auto'], [true, '🎮 Manual']] as [boolean, string][]} value={roomManual && manualSalaOk} onSet={v => { if (!v || manualSalaOk) setRoomManual(v); else setManualAviso(true) }} />
                  {roomManual && manualSalaOk ? (
                    <p className="text-[11px] font-bold mt-1.5 leading-snug rounded-lg border-2 px-2.5 py-2" style={{ background: '#FDE8E3', borderColor: '#C2452F', color: INK }}>
                      {getLang() === 'en' ? <>⚠️ <b>Only use it with people you know.</b> In Manual, whoever created the room decides when each round starts. If they disappear, the room stops. With strangers, go with Auto.</> : <>⚠️ <b>Só use com gente que você conhece.</b> No Manual, quem criou a sala decide quando cada rodada começa. Se ele sumir, a sala para. Com desconhecidos, prefira o Auto.</>}
                    </p>
                  ) : manualAviso && !manualSalaOk ? (
                    <p className="text-[11px] font-bold mt-1.5 leading-snug rounded-lg border-2 px-2.5 py-2" style={{ background: '#F3EDFF', borderColor: '#7C3AED', color: INK }}>
                      {getLang() === 'en' ? <>⭐ <b>Creating a Manual room needs a plan.</b> Playing in someone else's Manual room is free.</> : <>⭐ <b>Criar sala no Manual é do plano.</b> Jogar na sala Manual de outra pessoa é grátis.</>}
                    </p>
                  ) : (
                    <p className="text-white/40 text-[10.5px] font-bold mt-1.5 leading-snug">{tr('⚡ Anda sozinho, na velocidade normal do online.', '⚡ Runs on its own, at the normal online speed.')}</p>
                  )}
                </SegField>
              )}
              {/* 📺 26/10: o Campo 2D aparece pra todos — quem ainda não tem, vê a meta do Instagram (3 mil) e que criar é do plano */}
              {(getSport() !== 'basquete' || roomMode === 'rapido') && ( /* 📺 em TODO tipo de sala, carreira também (Diego 20/10) · 🏀 18/11: a Quadra 2D no rápido do basquete */
                <SegField label={tr('Jogo', 'Match view')}>
                  <Seg options={[[false, tr('📊 Placar padrão', '📊 Standard scoreboard')], [true, getSport() === 'basquete' ? tr('⭐ 📺 Quadra 2D', '⭐ 📺 2D court') : tr('⭐ 📺 Campo 2D', '⭐ 📺 2D pitch')]] as [boolean, string][]} value={room2d && pode2d} onSet={v => { if (!v || pode2d) setRoom2d(v); else setAviso2d(true) }}
                    selos={{ true: tr('NOVO', 'NEW') }} selosBrilho={['true']} /> {/* 🟢 05/11: liberado — sai a faixa da meta do Insta, entra o NOVO verde (Diego) */}
                  {aviso2d && !pode2d ? (
                    <p className="text-[11px] font-bold mt-1.5 leading-snug rounded-lg border-2 px-2.5 py-2" style={{ background: '#F3EDFF', borderColor: '#7C3AED', color: INK }}>
                      {!campo2dOn
                        ? (getLang() === 'en' ? <>📺 <b>The 2D pitch arrives at 3K followers</b> on <a href="https://instagram.com/leilaolegendscom" target="_blank" rel="noreferrer" className="underline font-black">@leilaolegendscom</a> — follow and bring your friends! Playing is free for everyone; creating a 2D room needs a plan.</> : <>📺 <b>O Campo 2D chega com 3 mil seguidores</b> no <a href="https://instagram.com/leilaolegendscom" target="_blank" rel="noreferrer" className="underline font-black">@leilaolegendscom</a> — siga e chame os amigos! Jogar é grátis pra todo mundo; criar a sala com o 2D é do plano.</>)
                        : (getLang() === 'en' ? <>⭐ <b>Creating a 2D room needs a plan.</b> Playing in someone else's 2D room is free.</> : <>⭐ <b>Criar sala com o 2D é do plano.</b> Jogar na sala 2D de outra pessoa é grátis.</>)}
                    </p>
                  ) : (
                    <p className="text-white/40 text-[10.5px] font-bold mt-1.5 leading-snug">{room2d && pode2d ? (getSport() === 'basquete' ? tr('📺 Todo jogo da sala aparece na quadra 2D — liga, Play-In e Playoffs. 1 minuto por jogo. Todo mundo vê igual.', '📺 Every game in the room is shown on the 2D court — league, Play-In and Playoffs. 1 minute per game. Everyone sees the same.') : tr('📺 Todo jogo da sala aparece no campinho 2D — liga, copas, tudo. Todo mundo vê igual.', '📺 Every match in the room is shown on the 2D pitch — league, cups, everything. Everyone sees the same.')) : tr('📊 O placar de sempre, no ritmo normal do online.', '📊 The usual scoreboard, at the normal online pace.')}</p>
                  )}
                </SegField>
              )}
            </Section>
          )}

          {/* ③ A SALA — privacidade, chat, stream (+ tempo do leilão) */}
          <Section num={proxSec()} title={tr('A sala', 'The room')} icon="🚪" sub={tr('Quem entra e como fica', 'Who gets in and how it works')}>
            {/* 🚫 no modo Liga o nome já foi pedido no quadro da liga, lá em cima.
                Deixar este campo aqui perguntaria a MESMA coisa duas vezes — foi
                exatamente a bronca que o Diego deu sobre os bots em 22/08. */}
            {roomMode !== 'liga' && (
              <Field label={tr('Nome da sala', 'Room name')} value={roomName} onChange={e => setRoomName(stripEmoji(e.target.value))} placeholder={`${tr('Sala do', 'Room of')} ${nameOf()}`} maxLength={24} />
            )}
            <div>
              {/* 🔒 no modo LIGA este toggle some: a liga é SEMPRE fechada e a senha
                  dela já foi pedida lá em cima, no quadro da liga. Deixar os dois
                  perguntaria a senha DUAS VEZES — a mesma bronca que o Diego já deu
                  quando o nome da liga aparecia em dois lugares. No lugar, uma linha
                  dizendo a regra, pra ninguém achar que o jogo esqueceu a opção. */}
              {roomMode === 'liga' && criarPassos && onlineHub && criar2
                ? /* 🧭 12/12 (amigo do Diego não conseguia criar Liga Draft): no passo a passo o quadro da liga fica no passo 1 e aqui
                     só dizia "a senha fica lá em cima" — quem passou direto chegava no fim sem senha e a criação parava. Agora a MESMA
                     senha (ligaPw) se escreve aqui, no passo da sala. */
                  <div className="rounded-xl border-2 border-black px-3 py-2.5" style={{ background: 'rgba(0,0,0,.28)' }}>
                    <p className="font-black text-[12.5px] text-white" style={OSWALD}>{tr('🔒 Senha da liga', '🔒 League password')} <span style={{ color: '#E8503A' }}>{tr('(obrigatória)', '(required)')}</span></p>
                    <input value={ligaPw} maxLength={24} onChange={e => setLigaPw(e.target.value)} placeholder={tr('Escolha uma senha', 'Choose a password')}
                      className="w-full mt-1.5 border-[2.5px] border-black rounded-lg px-2.5 py-2 font-black text-black text-sm bg-white" style={OSWALD} />
                    <p className="text-white/50 text-[10.5px] font-bold mt-1">{tr('Liga é sempre com senha: passe o código e a senha pra sua turma.', 'A league always has a password: give your crew the code and the password.')}</p>
                  </div>
                : roomMode === 'liga'
                ? <div className="rounded-xl border-2 border-black px-3 py-2.5" style={{ background: 'rgba(0,0,0,.28)' }}>
                    <p className="font-black text-[12.5px] text-white" style={OSWALD}>{tr('🏆 A senha da liga fica lá em cima', '🏆 The league password is up there')}</p>
                    <p className="text-white/50 text-[10.5px] font-bold mt-0.5">{tr('No quadro da liga, junto com o dia e a hora. Liga é sempre com senha.', 'In the league box, next to the day and time. A league always has a password.')}</p>
                  </div>
                : <SegField label={tr('Entrada', 'Entry')}><Seg options={[[false, tr('🔓 Aberta', '🔓 Open')], [true, tr('🔒 Com senha', '🔒 Password')]] as [boolean, string][]} value={roomLocked} onSet={v => setRoomLocked(v)} /><ExplicaEntrada senha={roomLocked} /></SegField>}
              {roomLocked && roomMode !== 'liga' && (
                <input type="text" value={roomPw} onChange={e => setRoomPw(e.target.value)} maxLength={20}
                  placeholder={tr('Senha da sala (avise a galera)', 'Room password (tell your crew)')}
                  className="w-full mt-2 border-[2.5px] border-black rounded-xl px-3 py-2 font-black text-black bg-white" />
              )}
            </div>
            <SegField label={tr('Chat', 'Chat')}><Seg options={[[true, tr('💬 Chat ligado', '💬 Chat on')], [false, tr('🔕 Sem chat', '🔕 No chat')]] as [boolean, string][]} value={roomChat} onSet={v => setRoomChat(v)} /></SegField>
            {/* 🎮 RITMO: na carreira NÃO se escolhe na criação — nasce em auto e o
                HOST liga/desliga o manual DENTRO do jogo (nas partidas). */}
            {!isCareer && (
              <div>
                <SegField label={tr('Vai transmitir ao vivo?', 'Going live?')}><Seg options={[[false, tr('Não', 'No')], [true, tr('🔴 Modo Stream', '🔴 Stream mode')]] as [boolean, string][]} value={roomStream} onSet={v => { if (!v) setRoomStream(false); else if (!roomStream) setStreamModal(true) }} /></SegField>
                {roomStream && <p className="text-[10.5px] font-bold mt-1 leading-snug" style={{ color: '#6b6250' }}>{tr('🎥 Os valores dos lances ficam escondidos, pra live.', '🎥 Bid values stay hidden, for the stream.')}</p>}
                {/* 🔴 LINK DA LIVE (05/10): a sala de quem está transmitindo aparece em DESTAQUE na lista,
                    com o botão de assistir. O link mora na sala: acabou a sala, some junto. */}
                {roomStream && (
                  <div className="mt-2 rounded-xl border-[2.5px] border-black p-2.5" style={{ background: 'rgba(232,80,58,.16)' }}>
                    <p className="text-white/85 text-[12px] font-black" style={OSWALD}>{tr('🔴 Vai transmitir ao vivo? Cole o link da live', '🔴 Going live? Paste the live link')}</p>
                    <input value={liveUrl} onChange={e => setLiveUrl(e.target.value)} inputMode="url" autoCapitalize="off" autoCorrect="off" spellCheck={false}
                      placeholder={tr('https://youtube.com/live/… · tiktok.com/@…/live · twitch.tv/…', 'https://youtube.com/live/… · tiktok.com/@…/live · twitch.tv/…')}
                      className="w-full border-[2.5px] border-black rounded-lg px-3 py-2 mt-1.5 text-sm font-bold" style={{ background: '#fff', color: '#000' }} />
                    <p className="text-[10.5px] font-bold mt-1" style={{ color: liveUrl.trim() && !plataformaDaLive(liveUrl) ? '#FFB4A8' : 'rgba(255,255,255,.6)' }}>
                      {liveUrl.trim() ? (plataformaDaLive(liveUrl) ? tr(`✅ ${plataformaDaLive(liveUrl)} — sua sala vai aparecer em destaque na lista, com o botão "Assistir live"`, `✅ ${plataformaDaLive(liveUrl)} — your room will be highlighted in the list, with a "Watch live" button`) : tr('Link não reconhecido: cole o endereço completo da live (YouTube, TikTok, Twitch, Kick, Instagram ou Facebook).', 'Link not recognized: paste the full live address (YouTube, TikTok, Twitch, Kick, Instagram or Facebook).')) : tr('Sem link, a sala aparece normal. Acabou a sala, o link some junto.', 'Without a link the room looks normal. When the room ends, the link goes with it.')}
                    </p>
                  </div>
                )}
                {/* ⏱️ TEMPO DO LEILÃO — sub-opção do streamer (só com o Stream ligado).
                    🔻 E SÓ NO PREGÃO CEGO (ordem dele, 20/09): *"no stream não quero
                    que tenha tempo pra escolher não, quando ele selecionar holandês e
                    stream remova a opção de escolher esse tempo. Só se for no padrão
                    que ele pode, senão vai dar merda — porque tem que ser com base na
                    regra que fizemos pro modo rápido"*.
                    Ele está certo e é mais simples: no holandês quem manda o relógio é
                    a ESCADA DE PREÇOS, e ela é a MESMA em todo lugar. Deixar o host
                    pedir 20s aqui criaria um pregão holandês diferente do da partida
                    rápida — duas regras pro mesmo modo, que é fábrica de bug. */}
                {roomStream && rapidoHolandes && (
                  <div className="mt-2 rounded-xl border-[2.5px] border-black p-2.5" style={{ background: 'rgba(194,69,47,.18)' }}>
                    <p className="text-white/85 text-[11.5px] font-bold leading-snug">
                      {MODO_EMOJI} {tr('Na Tocaia não tem tempo pra escolher: quem manda o relógio é o PREÇO caindo, e a descida é a mesma em toda sala — igual à da Partida Rápida. O Modo Stream continua valendo (os valores ficam escondidos e você dá o start).', 'In Ambush there is no timer to pick: the falling PRICE runs the clock, and the drop is the same in every room — just like in Quick Match. Stream mode still applies (values stay hidden and you give the start).')}
                    </p>
                  </div>
                )}
                {roomStream && !rapidoHolandes && !(pregaoAbertoOk && rapidoPregao) && (
                  <div className="mt-2 rounded-xl border-[2.5px] border-black p-2.5" style={{ background: 'rgba(46,111,176,.16)' }}>
                    <p className="text-white/60 text-[10px] font-black uppercase mb-1.5" style={{ letterSpacing: '.12em' }}>{tr('⏱️ Tempo de cada envelope · só no Modo Stream', '⏱️ Time per envelope · Stream mode only')}</p>
                    <Seg small dim={auctionSecs === 0}
                      options={[[20, '20s'], [30, '30s'], [45, tr('45s · padrão', '45s · default')], [60, '60s'], [90, '90s']] as [number, string][]}
                      value={auctionSecs === 0 ? -1 : auctionSecs} onSet={v => setAuctionSecs(v)} />
                    <button onClick={() => setAuctionSecs(s => (s === 0 ? 45 : 0))}
                      className="flex items-center gap-2.5 w-full border-[2.5px] border-black rounded-xl px-3 py-2.5 mt-2 text-left"
                      style={{ background: auctionSecs === 0 ? '#2E6FB0' : '#fff', color: auctionSecs === 0 ? '#fff' : '#000' }}>
                      <span className="text-lg leading-none">🎮</span>
                      <span className="flex-1 min-w-0">
                        <b className="block font-black leading-tight" style={{ fontSize: 13, ...OSWALD }}>{auctionSecs === 0 ? tr('Sem tempo — você avança', 'No timer — you advance') : tr('Sem tempo (host avança)', 'No timer (host advances)')}</b>
                        <small className="font-bold" style={{ fontSize: 10, color: auctionSecs === 0 ? 'rgba(255,255,255,.7)' : 'rgba(0,0,0,.5)' }}>{tr('Você fecha cada envelope no botão', 'You close each envelope with the button')}</small>
                      </span>
                      <Sw on={auctionSecs === 0} />
                    </button>
                    <p className="text-white/50 text-[10.5px] font-bold mt-1.5 leading-snug">{tr('Já vem nos 45s, o tempo de sempre. No "Sem tempo", você fecha cada envelope no botão, na hora que quiser.', 'It starts at 45s, the usual time. With "No timer", you close each envelope with the button, whenever you want.')}</p>
                  </div>
                )}
              </div>
            )}
          </Section>

          </>)}
          {/* 🔨 O botão de criar. Some junto com as configurações quando o modo
              escolhido ainda não abriu — o cartão em breve termina na explicação. */}
          {/* 📋 SUA SALA + o botão, no pé (mockup v5): o resumo em selinhos, igual ao do computador */}
          {!desk && !createV01 && botaoCriar && (
            <div className="rounded-2xl p-3" style={{ background: INK }}>
              <p className="uppercase mb-2" style={{ fontSize: 12, letterSpacing: '.08em', color: GOLD, ...OSWALD }}>📋 {tr('Sua sala', 'Your room')}</p>
              <div className="flex flex-wrap gap-1.5 mb-3">
                {[nomeModo, ...(roomMode === 'rapido' || roomMode === 'liga' ? [rLeilao] : []), ...(roomMode !== 'elenco' && !isCareer ? [(ehDraft && roomMode === 'liga' && !ehMinha) ? tr('🌎 Todos', '🌎 All') : rDeck, formation] : []), ...(!isCareer ? [(ehDraft && roomMode === 'liga') ? tr('📊 Liga + 📋 draft', '📊 League + 📋 draft') : rCopa[rapidoCopaMode] ?? ''] : []), ...(!isCareer ? [roomManual && manualSalaOk ? tr('🎮 Manual', '🎮 Manual') : tr('⚡ Auto', '⚡ Auto')] : []), roomStream ? tr('🔴 Stream', '🔴 Stream') : '', roomMode === 'liga' || roomLocked ? tr('🔒 Com senha', '🔒 Password') : tr('🔓 Aberta', '🔓 Open')].filter(Boolean).map((t, i) => (
                  <span key={i} className="uppercase" style={{ fontSize: 11, background: '#2b241a', color: CREAM, borderRadius: 7, padding: '3px 7px', ...OSWALD }}>{t}</span>
                ))}
              </div>
              <DonoResponsavel aberta={roomMode !== 'liga' && !roomLocked} />
              {botaoCriar}
            </div>
          )}
        </div>
        {desk && !createV01 && (
          <aside className="space-y-3" style={{ position: 'sticky', top: 16 }}>
            <div className="rounded-2xl border-[3px] border-black p-4" style={{ background: CREAM, color: INK, boxShadow: `5px 5px 0 ${INK}` }}>
              <p className="font-black text-[12px] uppercase tracking-widest mb-2" style={{ ...OSWALD, color: 'rgba(0,0,0,.55)' }}>📋 {tr('Sua sala', 'Your room')}</p>
              {linhasSala.map(([k, v]) => (
                <div key={k} className="flex items-start justify-between gap-3 py-1.5" style={{ borderBottom: '1px dashed rgba(0,0,0,.2)' }}>
                  <span className="font-black text-[13px] shrink-0" style={OSWALD}>{k}</span>
                  <span className="text-[12.5px] font-bold text-right leading-snug">{v}</span>
                </div>
              ))}
              {botaoCriar && <div className="mt-3"><DonoResponsavel aberta={roomMode !== 'liga' && !roomLocked} /></div>}
              <div className="mt-3">{botaoCriar || (
                <p className="text-[12px] font-bold leading-snug" style={{ color: '#5a5647' }}>{tr('🔜 Este modo ainda não abriu pra criar sala.', '🔜 This mode is not open for new rooms yet.')}</p>
              )}</div>
              {roomError && <><p className="text-[12px] font-bold mt-2" style={{ color: '#B23B2E' }}>{roomError}</p>{/⭐|\bplano\b|\ba plan\b/i.test(roomError) && <button onClick={() => { window.location.href = `${window.location.origin}${window.location.pathname}?apoie=planos` }} className="mt-1.5 w-full rounded-xl border-[3px] border-black font-black text-[14px] py-2.5 active:translate-y-0.5" style={{ background: 'linear-gradient(180deg,#FFE07A,#F5B301)', color: INK, boxShadow: `3px 3px 0 0 ${INK}`, ...OSWALD }}>{tr('⭐ VER OS PLANOS', '⭐ SEE THE PLANS')}</button>}</>}
              <p className="text-[11px] font-bold text-center mt-2" style={{ color: 'rgba(0,0,0,.5)' }}>{tr('o resumo acompanha o que você marca à esquerda', 'the summary follows what you pick on the left')}</p>
            </div>
          </aside>
        )}
        </div>
        </OnlineCreateLayout>
        </ClaroCtx.Provider>
        )
      })()}

      {tab === 'open' && <div className="ll-room-browser space-y-3">
        <OnlineRoomMain enabled={onlineHub}>
        {onlineHub && <header className="ll-hub-room-heading"><div><h2>{tr('SALAS ABERTAS', 'OPEN ROOMS')} <b>/ {openRooms.length}</b></h2><p>{tr('Escolha uma sala e veja o que está rolando.', 'Choose a room and see what is happening.')}</p></div><button type="button" data-livre="1" onClick={() => fetchOpenRooms()} disabled={listLoading}>{tr('↻ ATUALIZAR', '↻ REFRESH')}</button></header>}
        <aside className="ll-room-shortcuts ll-desktop-panel" aria-label={tr('Atalhos do Online','Online shortcuts')}>
          <h2>{tr('Jogue com a galera','Play with friends')}</h2><div>
          <button type="button" data-livre="1" onClick={()=>setTab('join')}>{tr('Entrar com código','Join with a code')}</button>
          <button type="button" onClick={()=>setTab('create')}>{tr('Criar sala','Create room')}</button>
          <p>{tr('Suas ligas reúne as suas Ligas da Turma e Ligas Draft.','Your leagues lists your Crew Leagues and Draft Leagues.')}</p>
          <p>🟢 {tr('Esperando gente: pode entrar.','Waiting: you can join.')}<br/>🔒 {tr('Com senha: pede o convite.','Password: invitation required.')}<br/>🔴 {tr('Em jogo: partida em andamento.','Playing: match in progress.')}</p>
          </div>
        </aside>
        <div className="ll-hub-room-search"><Field label={tr('Buscar sala', 'Search room')} value={search} onChange={e => setSearch(e.target.value)} placeholder={onlineHub ? tr('Buscar sala pelo nome ou código…', 'Search room by name or code…') : tr('Buscar sala…', 'Search room…')} /></div>
        {salasLista && (
          <div className="ll-hub-room-filters flex flex-wrap gap-1.5">
            {([['todas', tr('Todas', 'All')], ['envelope', tr('✉️ Envelope', '✉️ Sealed')], ['tocaia', `${MODO_EMOJI} ${tr(MODO_NOME.pt, MODO_NOME.en)}`], ['pregao', tr('🔨 Pregão', '🔨 Open')], ['unico', tr('⚡ Único', '⚡ Single')], ['clubes', tr('🧱 Clubes', '🧱 Clubs')], ['duplas', tr('🤝 Duplas', '🤝 Duos')]] as [typeof filtroSala, string][]).map(([v, lb]) => (
              <button key={v} data-livre="1" aria-pressed={filtroSala === v} onClick={() => setFiltroSala(v)} className="rounded-full px-2.5 py-1 text-[11.5px] font-black border-2 active:translate-y-0.5"
                style={{ borderColor: filtroSala === v ? INK : 'rgba(255,255,255,.7)', background: filtroSala === v ? '#fff' : 'transparent', color: filtroSala === v ? INK : '#fff' }}>{lb}</button>
            ))}
          </div>
        )}
        {/* 🖥️ `salas-grade`: no PC as salas ficam DUAS por linha (regra em
            index.css, só a partir de 768px). No celular a classe não tem regra
            nenhuma — continua uma embaixo da outra, igualzinho. */}
        <div className="salas-grade space-y-2">
          {listLoading && <p className="text-white/50 text-sm font-bold text-center py-3">{tr('Carregando salas…', 'Loading rooms…')}</p>}
          {!listLoading && filtered.length === 0 && <p className="text-white/50 text-sm font-bold text-center py-3">{salasLista && filtroSala !== 'todas' && openRooms.length > 0 ? tr('Nenhuma sala desse tipo agora. Toque em "Todas" ou crie a sua! 🔨', 'No rooms of this kind right now. Tap "All" or create yours! 🔨') : tr('Nenhuma sala aberta agora. Crie a sua! 🔨', 'No open rooms right now. Create yours! 🔨')}</p>}
          {filtered.map(r => {
            const nm = r.game_state?.roomName ?? r.code
            const full = r.count >= r.max_players
            const live = r.status === 'started'
            // baralho escolhido na criação: BR · EU · B/E (os dois). Sala antiga sem deck = BR.
            // 👑 11/11: sala da Kings se anuncia na lista (quem entra sabe que é outra regra)
            const deckLbl = (r.game_state as { formation?: string } | undefined)?.formation === 'kings' ? ((r.game_state as { kingsBaralho?: boolean }).kingsBaralho ? '👑 KINGS · jogadores da Kings' : '👑 KINGS') : (r.game_state?.deck === 'eu' ? 'EU' : r.game_state?.deck === 'world' ? tr('MUNDO', 'WORLD') : r.game_state?.deck === 'both' ? 'B/E/M' : 'BR') + ((r.game_state as GS)?.varzea ? ' 🥅' : '')
            // carreira tem ritmo/copa próprios — auto/manual e liga/copa valem só no rápido
            const co2Room = (r.game_state?.mode as string | undefined) === 'carreira2' // 🌐 03/12: sala de espera da carreira online se anuncia como carreira
            const isCareerRoom = r.game_state?.mode === 'carreira' || co2Room || (r.game_state as GS & { careerOnline?: boolean })?.careerOnline
            const ritmoLbl = r.game_state?.manual ? '🎮 manual' : '⚡ auto' // padrão = auto (igual nos dois idiomas)
            const regLbl = (r.game_state as GS & { regionalNaLiga?: string })?.regionalNaLiga
            const copaLbl = (regLbl === 'champions' ? tr('⭐ liga+champions', '⭐ league+champions') : regLbl === 'mundial' ? tr('🌍 liga+super mundial', '🌍 league+super club world cup') : regLbl === 'liberta' ? tr('🏆 liga+libertadores', '🏆 league+libertadores') : ehCopaRegional(regLbl) ? `${COPAS_REGIONAIS[regLbl].emoji} ${tr('liga+', 'league+')}${(getLang() === 'en' ? COPAS_REGIONAIS[regLbl].nomeEn : COPAS_REGIONAIS[regLbl].nome).toLowerCase()}` : Number((r.game_state as GS & { euroNaLiga?: number })?.euroNaLiga) === 16 ? tr('🌎 liga+copa américa', '🌎 league+copa américa') : (r.game_state as GS & { mundoNaLiga?: boolean; euroNaLiga?: number })?.euroNaLiga ? tr('🇪🇺 liga+eurocopa', '🇪🇺 league+euro') : (r.game_state as GS & { mundoNaLiga?: boolean })?.mundoNaLiga ? tr('🌐 liga+copa do mundo', '🌐 league+world cup') : r.game_state?.copaMode === 'liga' ? tr('📊 só liga', '📊 league only') : r.game_state?.copaMode === 'liga_liberta' ? tr('🌎 liga+libertadores', '🌎 league+libertadores') : r.game_state?.copaMode === 'champions' ? tr('⭐ só champions', '⭐ champions only') : r.game_state?.copaMode === 'supermundial' ? tr('🌍 só super mundial', '🌍 super club world cup only') : r.game_state?.copaMode === 'relampago' ? tr(`⚡ mata-mata relâmpago · ${(r.game_state as GS & { relampagoChave?: number })?.relampagoChave ?? 16}`, `⚡ lightning knockout · ${(r.game_state as GS & { relampagoChave?: number })?.relampagoChave ?? 16}`) : r.game_state?.copaMode === 'liga_champions' ? tr('⭐ liga+champions', '⭐ league+champions') : tr('🏆 liga+copa dos 8', '🏆 league+cup of 8')) + ((r.game_state as GS & { tamanhoLiga?: number })?.tamanhoLiga === 10 ? tr(' · 🏟️ 10 times', ' · 🏟️ 10 teams') : '') + ((r.game_state as GS & { turnoUnico?: boolean; tamanhoLiga?: number })?.turnoUnico && (r.game_state as GS & { tamanhoLiga?: number })?.tamanhoLiga !== 10 ? tr(' · ⚡ 19 rodadas', ' · ⚡ 19 rounds') : '') // padrão = liga+copa · 🏟️ 04/11: selo da liga de 10
            // 🏷️ 05/12 (Diego: *"tá super mundial em cima e embaixo liga mais super mundial repetindo… organizar os selos"*, mockup aprovado):
            // os selos de cima dizem como é o LEILÃO; a competição aparece UMA vez, nesta etiqueta da linha de baixo. Super Mundial e
            // Champions levam a cor delas aqui (era um selo dourado a mais lá em cima); as outras ficam brancas.
            const copaCor = regLbl === 'mundial' || r.game_state?.copaMode === 'supermundial' ? { background: 'linear-gradient(90deg,#FFE27A,#D4A017)', color: '#000' }
              : regLbl === 'champions' || r.game_state?.copaMode === 'champions' || r.game_state?.copaMode === 'liga_champions' ? { background: '#1E3A8A', color: '#fff' }
              // 🎨 05/12 (Diego: *"Copa dos 8 coloque verde… Copa do Mundo coloque cor, Eurocopa também e Copa América também"*): as cores
              // vêm do tema de cada competição (competicoes-visual.tsx)
              : Number((r.game_state as GS & { euroNaLiga?: number })?.euroNaLiga) === 16 ? { background: '#1f7fc9', color: '#fff' } // 🌎 Copa América
              : (r.game_state as GS & { euroNaLiga?: number })?.euroNaLiga ? { background: '#061a52', color: '#FFE14D' } // 🇪🇺 Eurocopa
              : (r.game_state as GS & { mundoNaLiga?: boolean })?.mundoNaLiga ? { background: 'linear-gradient(90deg,#0E5B2A,#1B7A3D 55%,#c9a000)', color: '#fff' } // 🌐 Copa do Mundo
              : !regLbl && (!r.game_state?.copaMode || r.game_state.copaMode === 'liga_copa') ? { background: '#1B7A3D', color: '#fff' } // 🏆 Copa dos 8
              // 🎨 05/12 (Diego: *"já disse que quero todas as competições"*): toda competição com a cor do tema dela, nenhuma branca
              : regLbl === 'liberta' || r.game_state?.copaMode === 'liga_liberta' ? { background: '#0B0B0B', color: '#C9A227' } // 🏆 Libertadores
              : regLbl === 'riosp' ? { background: 'linear-gradient(90deg,#1E88E5,#64B5F6 48%,#5c5c5c 52%,#2B2B2B)', color: '#fff' } // 🏖️🏙️ Rio × São Paulo
              : regLbl === 'sulminas' ? { background: '#2e7d32', color: '#FFC400' } // 🧉 Sul × Minas-Paraná
              : regLbl === 'nordeste' ? { background: '#F08A2E', color: '#3a1a06' } // 🌵 Copa do Nordeste
              : r.game_state?.copaMode === 'relampago' ? { background: '#5b34d6', color: '#FFE14D' } // ⚡ Mata-mata Relâmpago
              : r.game_state?.copaMode === 'liga' ? { background: '#3a3220', color: '#F4ECD6' } // 📊 Só liga
              : { background: '#F4ECD6', color: '#000' }
            const copaEtq = <span className="inline-block uppercase align-middle" style={{ ...OSWALD, ...copaCor, fontSize: 10.5, fontWeight: 900, border: '2px solid #000', borderRadius: 7, padding: '1px 7px', lineHeight: 1.25 }}>{copaLbl.replace(/\bliga\+/i, m => m[0] === 'L' ? 'Liga + ' : 'liga + ').replace(/\bleague\+/i, 'league + ')}</span>
            const ligaFechadaRoom = !!(r.game_state as GS & { ligaFechada?: boolean })?.ligaFechada // 🏆 liga só com a galera
            const duplasRoom = !!(r.game_state as GS & { duplasMode?: boolean })?.duplasMode // 🤝 sala de duplas
            const ligaRoom = r.game_state?.mode === 'liga' // 🏆 liga: sala que fica de pé, com dia marcado
            const mundoRoom = r.game_state?.mode === 'mundo' // 🌍 Copa do Mundo: sala de seleções, sem leilão
            // 🐊 O MODO DO PREGÃO, SEMPRE À VISTA. Pedido dele (20/09): *"as salas
            // abertas, colocar ali holandês sei lá, pra diferenciar"* e, vendo que
            // não aparecia: *"ainda não tá aparecendo o selo do modo Tocaia… pode
            // ser um jacaré talvez. E o padrão às cegas coloque outro emoji"*.
            // Vai como SELO no nome (não na linha de baixo) porque é a diferença
            // mais grossa entre duas salas: quem entra sem saber cai num jogo com
            // outra regra de lance. E agora os DOIS modos têm selo — sem selo
            // ninguém sabe se a sala é a de sempre ou a nova.
            // ⚖️ TRÊS ESTADOS, não dois: `true` = Tocaia · `false` = envelope cego ·
            // `undefined` = a lista NÃO conseguiu ler o modo (banco ainda sem a
            // coluna). Só carimba quando leu de verdade — senão um banco velho
            // faria TODA sala, inclusive as de Tocaia, se anunciar como "às
            // cegas", que é mentir pra quem vai entrar. Sem leitura, nenhum selo.
            const pregaoDaSala = (r.game_state as GS & { holandes?: boolean })?.holandes
            const holandesRoom = pregaoDaSala === true
            const pregaoLido = pregaoDaSala !== undefined
            // 🌍 Copa do Mundo e 🃏 Bafo não têm pregão nenhum: nada de selo de modo
            const temPregao = !mundoRoom && r.game_state?.mode !== 'elenco'
            // 🔴 SALA AO VIVO (05/10): o dono colou o link da live. Faixa vermelha, botão de assistir
            // e ela já vem ordenada pro topo. Some sozinha quando a sala sai da lista.
            const liveUrlSala = (r.game_state as GS)?.liveUrl
            const plataforma = plataformaDaLive(liveUrlSala)
            const aoVivo = !!liveUrlSala && !!plataforma
            return (
              <div key={r.id} className="online-room-row border-[3px] border-black rounded-xl overflow-hidden" style={{ background: live ? '#EFE6C8' : '#F4ECD6', boxShadow: `3px 3px 0 ${INK}`, outline: aoVivo ? '3px solid #E8503A' : undefined, outlineOffset: aoVivo ? 2 : undefined }}>
              {aoVivo && (
                <div className="flex items-center gap-2 px-3 py-1.5 border-b-[3px] border-black" style={{ background: '#E8503A', color: '#fff' }}>
                  <span className="inline-block w-2.5 h-2.5 rounded-full bg-white animate-pulse shrink-0" />
                  <span className="text-[12px] font-black tracking-wider" style={OSWALD}>{tr(`AO VIVO AGORA NO ${plataforma!.toUpperCase()} · ASSISTA E ENTRE`, `LIVE NOW ON ${plataforma!.toUpperCase()} · WATCH AND JOIN`)}</span>
                </div>
              )}
              {onlineHub && <div className="ll-hub-room-top"><span data-status={live ? 'playing' : full ? 'full' : 'waiting'}>{live ? tr('● EM JOGO', '● IN GAME') : full ? tr('CHEIA', 'FULL') : tr('● ESPERANDO', '● WAITING')}</span><code>{r.code}</code></div>}
              <div className="ll-hub-room-content flex items-center gap-2 p-3">
                <div className="flex-1 min-w-0">
                  <p className="ll-hub-room-name font-black text-black text-sm flex items-center gap-1.5" style={OSWALD}>
                    {live && <span className="inline-block w-2 h-2 rounded-full bg-red-500 animate-pulse shrink-0" />}
                    <span className="truncate">{!onlineHub && r.game_state?.locked ? '🔒 ' : ''}{r.game_state?.stream ? '🎥 ' : ''}{nm}</span>
                    {/* 🃏 21/11 (Diego: *"tem que ter o selinho de bafo… uma cor meio verde, musgo, com marrom"*): sala do Bafo ganha o selo dela no lugar do baralho (o baralho é o de cada um) */}
                    {r.game_state?.mode === 'elenco'
                      ? <span className="shrink-0 text-[9px] font-black px-1.5 py-0.5 rounded border-2 border-black leading-none" style={{ background: 'linear-gradient(90deg,#5E6B2B,#5A3E22)', color: '#F4ECD6', boxShadow: '2px 2px 0 #000', ...OSWALD }} title={(r.game_state as GS)?.bafoSemCarta ? tr('Bafo amistoso: ninguém ganha nem perde carta', 'Friendly Bafo: nobody wins or loses a card') : tr('Bafo valendo carta: o campeão toma 1 carta de alguém da sala', 'Bafo for real: the champion takes 1 card from someone in the room')}>{(r.game_state as GS)?.bafoSemCarta ? tr('🤝 BAFO AMISTOSO', '🤝 FRIENDLY BAFO') : tr('🃏 BAFO VALENDO CARTA', '🃏 BAFO · CARDS AT STAKE')}</span>
                      : (r.game_state as { formation?: string } | undefined)?.formation === 'kings'
                      ? <span className="shrink-0 text-[9px] font-black px-1.5 py-0.5 rounded border-2 border-black leading-none" style={{ background: '#FF2E93', color: '#fff', boxShadow: '2px 2px 0 #000', ...OSWALD }} title="Kings League">👑 KINGS LEAGUE</span>
                      : <span className="shrink-0 text-[9px] font-black px-1.5 py-0.5 rounded border-2 border-black leading-none" style={{ background: GOLD, color: '#000', ...OSWALD }} title={tr('Baralho da sala', 'Room deck')}>{deckLbl}</span>}
                    {((r.game_state as { vice?: boolean; viceCity?: boolean } | undefined)?.vice || (r.game_state as { viceCity?: boolean } | undefined)?.viceCity) && (
                      <span className="shrink-0 text-[9px] font-black px-1.5 py-0.5 rounded border-2 border-black leading-none" style={{ background: 'linear-gradient(90deg,#ff4fd8,#7a1d7e)', color: '#fff', boxShadow: '0 0 6px #ff4fd8, 2px 2px 0 #000', textShadow: '0 0 4px #4ff3ff', ...OSWALD }} title="Vice City">🌴 VICE CITY</span>
                    )}
                    {/* 🌍 05/12 (Diego: "selinho nas salas abertas com nome de super mundial… dourado"): Liga + Super Mundial ou Só Super Mundial */}
                    {String((r.game_state as { formation?: string } | undefined)?.formation ?? '').startsWith('fs-') && <span className="shrink-0 text-[9px] font-black px-1.5 py-0.5 rounded border-2 border-black leading-none" style={{ background: '#fff', color: '#000', ...OSWALD }} title="Futsal">FUTSAL</span>}
                    {/* 🏷️ 05/12: o selo dourado do Super Mundial saiu daqui — a competição mora na etiqueta da linha de baixo (copaEtq) */}
                    {duplasRoom && (
                      <span className="shrink-0 text-[9px] font-black px-1.5 py-0.5 rounded border-2 border-black leading-none" style={{ background: PURPLE, color: '#fff', ...OSWALD }} title={tr('Sala de duplas: cada time é comandado por 2 pessoas', 'Duos room: each team is run by 2 people')}>{tr('🤝 DUPLAS', '🤝 DUOS')}</span>
                    )}
                    {ligaRoom && (r.game_state as GS & { ligaDraft?: boolean })?.ligaDraft ? (
                      <span className="shrink-0 text-[9px] font-black px-1.5 py-0.5 rounded border-2 border-black leading-none" style={{ background: PURPLE, color: '#fff', ...OSWALD }} title={tr('Liga Draft rolando: entra só quem é da liga', 'Draft League in progress: only its members can join')}>{tr('📋 LIGA DRAFT', '📋 DRAFT LEAGUE')}</span>
                    ) : ligaRoom && (
                      <span className="shrink-0 text-[9px] font-black px-1.5 py-0.5 rounded border-2 border-black leading-none" style={{ background: GREEN, color: '#fff', ...OSWALD }} title={tr('Liga: a sala fica de pé, com dia marcado e sala de troféus', 'League: the room stays up, with a set day and a trophy room')}>{tr('🏆 LIGA', '🏆 LEAGUE')}</span>
                    )}
                    {/* 🌍 a sala de Copa é OUTRA COISA (seleções, sem leilão): quem
                        bate o olho na lista tem que saber antes de entrar. */}
                    {mundoRoom && (
                      <span className="shrink-0 text-[9px] font-black px-1.5 py-0.5 rounded border-2 border-black leading-none" style={{ background: GOLD, color: '#000', ...OSWALD }} title={tr('Copa do Mundo: cada um pega uma seleção e convoca 11 — sem leilão', 'World Cup: everyone picks a nation and calls up 11 — no auction')}>{tr('🌐 COPA', '🌐 CUP')}</span>
                    )}
                    {/* 🧱 LEILÃO DE CLUBES (28/09, Diego: "tem selo pra quem joga escolher a sala?").
                        Só a sala de Clubes ganha selo; Jogador é o padrão e fica como sempre. */}
                    {temPregao && r.game_state?.clubes && (
                      <span className="shrink-0 text-[9px] font-black px-1.5 py-0.5 rounded border-2 border-black leading-none" style={{ background: INK, color: GOLD, ...OSWALD }} title={tr('Leilão de Clubes: cada lote é um setor de um clube, e no fim cada um convoca quem joga', 'Club Auction: each lot is a club sector, and at the end everyone calls up who plays')}>{tipoPacote(r.game_state as GS & { pacSelecao?: boolean; pacDecada?: boolean }, true).toUpperCase()}</span>
                    )}
                    {temPregao && (r.game_state as GS & { envUnico?: boolean })?.envUnico ? (
                      <span className="shrink-0 text-[9px] font-black px-1.5 py-0.5 rounded border-2 border-black leading-none" style={{ background: GOLD, color: '#000', ...OSWALD }} title={tr('Envelope único: as 5 posições num envelope só; o que sobra volta numa 2ª lista antes do Monte.', 'Single envelope: all 5 positions in one envelope; leftovers come back in a 2nd list before the Pile.')}>{tr('⚡ ENVELOPE ÚNICO', '⚡ SINGLE ENVELOPE')}</span>
                    ) : ((r.game_state as { vice?: boolean } | undefined)?.vice || (r.game_state as { viceCity?: boolean } | undefined)?.viceCity) ? null /* 🌴 Vice City já tem o selo neon, sem selo de lance */ : temPregao && (r.game_state as GS)?.pregaoAberto ? (
                      <span className="shrink-0 text-[9px] font-black px-1.5 py-0.5 rounded border-2 border-black leading-none" style={{ background: GREEN, color: '#fff', ...OSWALD }} title={tr('Pregão aberto: uma carta por vez, lance à vista de todos, martelo em 5s sem lance novo.', 'Open auction: one card at a time, bids in front of everyone, hammer after 5s without a new bid.')}>{tr('🔨 PREGÃO ABERTO', '🔨 OPEN AUCTION')}</span>
                    ) : temPregao && pregaoLido && (holandesRoom ? (
                      <span className="shrink-0 text-[9px] font-black px-1.5 py-0.5 rounded border-2 border-black leading-none" style={{ background: '#C2452F', color: '#fff', ...OSWALD }} title={tr('Tocaia: o preço abre em 100 e CAI na frente de todos — quem apertar primeiro leva. Não é o envelope cego.', 'Ambush: the price opens at 100 and DROPS in front of everyone — first to tap wins. Not the sealed bid.')}>{`${MODO_EMOJI} ${tr(MODO_NOME.pt, MODO_NOME.en).toUpperCase()}`}</span>
                    ) : (
                      <span className="shrink-0 text-[9px] font-black px-1.5 py-0.5 rounded border-2 border-black leading-none" style={{ background: '#fff', color: '#000', ...OSWALD }} title={tr('Às cegas: cada um escreve o lance no envelope e só abre no martelo. É o pregão de sempre.', 'Sealed bid: everyone writes their bid in an envelope and it only opens at the hammer. The usual auction.')}>{tr('✉️ ÀS CEGAS', '✉️ SEALED')}</span>
                    ))}
                  </p>
                  <p className="ll-hub-room-info text-black/60 text-xs font-bold mt-0.5">{onlineHub ? <>{duplasRoom ? <>{r.count} {r.count === 1 ? tr('pessoa', 'person') : tr('pessoas', 'people')} · </> : !salasLista ? <>{r.count}/{r.max_players} · </> : null}{ligaFechadaRoom && <>{tr('Sem bots', 'No bots')} · </>}{!isCareerRoom && !mundoRoom && <>{copaEtq} · {ritmoLbl}</>}{co2Room && tr('🌐 carreira online', '🌐 online career')}{r.game_state?.stream ? ' · stream' : ''}</> : <>{salasLista && !duplasRoom ? '' : <>👥 {r.count}{duplasRoom ? ` ${r.count === 1 ? tr('pessoa', 'person') : tr('pessoas', 'people')}` : `/${r.max_players}`} · </>}{r.code}{ligaFechadaRoom ? tr(' · 🚫 sem bots', ' · 🚫 no bots') : ''}{!isCareerRoom && !mundoRoom ? <> · {copaEtq} · {ritmoLbl}</> : ''}{r.game_state?.locked ? tr(' · fechada', ' · locked') : ''}{r.game_state?.stream ? ' · stream' : ''}{live ? tr(' · 🔴 jogo rolando', ' · 🔴 game on') : ''}</>}</p>
                  {/* 👑 31/10: quem pode entrar, sem precisar adivinhar pelo cadeado */}
                  <span className="inline-block mt-1 uppercase" style={{ fontSize: 10.5, fontWeight: 900, borderRadius: 7, padding: '2px 7px', ...OSWALD, ...(r.game_state?.locked ? { background: INK, color: GOLD } : { background: GREEN, color: '#fff' }) }}>{r.game_state?.locked ? tr('🔒 Só amigos · precisa da senha', '🔒 Friends only · password needed') : tr('🔓 Aberta · qualquer um entra', '🔓 Open · anyone can join')}</span>
                  {ligaRoom && (
                    <p className="font-black text-[11.5px] mt-0.5" style={{ ...OSWALD, color: quandoLiga((r.game_state as GS)?.ligaAt).cor }}>
                      📅 {quandoLiga((r.game_state as GS)?.ligaAt).txt}
                    </p>
                  )}
                </div>
                {salasLista && !duplasRoom && (
                  <div className="ll-hub-room-members shrink-0 text-center leading-none">
                    <b className="block text-[22px] text-black" style={OSWALD}>{r.count}/{r.max_players}</b>
                    <span className="block text-[9.5px] font-black uppercase" style={{ color: '#5a5647' }}>{tr('técnicos', 'managers')}</span>
                  </div>
                )}
                {live ? (
                  <span className="ll-hub-legacy-status border-[2px] border-black rounded-lg px-3 py-2 font-black text-xs uppercase shrink-0" style={{ backgroundColor: '#ccc', color: '#000', ...OSWALD }}>
                    {tr('Em jogo', 'In game')}
                  </span>
                ) : (
                  <button onClick={() => joinFromList(r)} disabled={loading || full}
                    className="border-[2px] border-black rounded-lg px-3 py-2 font-black text-xs uppercase shrink-0"
                    style={{ backgroundColor: full ? '#ccc' : GOLD, color: '#000', ...OSWALD }}>
                    {full ? tr('Cheia', 'Full') : tr('Entrar', 'Join')}
                  </button>
                )}
              </div>
              {/* 🙋 06/11: o botão "Pedir pra entrar" da LISTA saiu (Diego: *"N quero aqui"*) — o pedido sai pelo CÓDIGO da sala
                  (enterRoom). Aqui fica só o recado de quem JÁ pediu. */}
              {ligaRoom && live && user && (r.liga_dono ?? r.host_id) !== user.id && !myLigas.some(l => l.id === r.id) && (() => {
                const meu = meusPedidos.find(p => p.room_id === r.id)
                return meu ? <p className="mx-3 mb-3 text-center text-[11.5px] font-black" style={{ ...OSWALD, color: meu.status === 'aceito' ? GREEN : '#7a5b00' }}>{meu.status === 'aceito' ? tr('✅ Você foi aceito: entra na próxima temporada', '✅ Accepted: you join next season') : tr('⏳ Pedido enviado ao dono', '⏳ Request sent to the owner')}</p>
                  : null
              })()}
              {/* 👁️ ASSISTIR (28/10): só pra quem o Diego liberou; em sala esperando OU jogando, cheia ou não. Fora: Copa do
                  Mundo, Bafo e carreira (outro motor) e a própria sala de quem clica. */}
              {souEspectador && user && r.host_id !== user.id && !mundoRoom && r.game_state?.mode !== 'elenco' && !isCareerRoom && (
                <button onClick={() => setAssistindo({ id: r.id, code: r.code, nome: nm })}
                  className="ll-hub-room-watch block mx-3 mb-3 w-[calc(100%-1.5rem)] text-center border-[3px] border-black rounded-xl py-2 font-black text-sm uppercase"
                  style={{ background: '#3b2a6b', color: '#fff', boxShadow: `3px 3px 0 ${INK}`, ...OSWALD }}>
                  {tr('👁️ Assistir', '👁️ Watch')}
                </button>
              )}
              {aoVivo && (
                <a href={liveUrlSala} target="_blank" rel="noopener noreferrer" className="block mx-3 mb-3 text-center border-[3px] border-black rounded-xl py-2.5 font-black text-sm uppercase no-underline" style={{ background: '#E8503A', color: '#fff', boxShadow: `3px 3px 0 ${INK}`, ...OSWALD }}>
                  {tr(`▶ Assistir a live no ${plataforma}`, `▶ Watch the live on ${plataforma}`)}
                </a>
              )}
              {aoVivo && souCriador && (
                <button onClick={() => { void tiraDestaque(r.id) }} className="block mx-3 mb-3 w-[calc(100%-1.5rem)] text-center border-[2px] border-black rounded-lg py-1.5 font-black text-[11px] uppercase"
                  style={{ background: '#fff', color: INK, ...OSWALD }}>
                  {tr('🚫 Tirar destaque (não é live) · só você vê', '🚫 Remove highlight (not live) · only you see this')}
                </button>
              )}
              </div>
            )
          })}
        </div>
        <AvisoBafoFicouFora />
        <div className="ll-hub-legacy-refresh" data-livre="1"><Big onClick={() => fetchOpenRooms()} color="#fff">{tr('🔄 Atualizar lista', '🔄 Refresh list')}</Big></div>
        {/* 🏆📊🖋️ vitrine: campeões de hoje · ranking da semana · último batismo (13/10, mockup aprovado) */}
        </OnlineRoomMain>
        <VitrineSalas logado={!!user} compact={onlineHub} />
        {/* 📱 O GRUPO DE QUEM JOGA ONLINE — mudou de lugar em 29/08, no mesmo dia em
            que nasceu. Palavras do Diego, olhando a tela: *"sobre o WhatsApp, é pra
            aparecer aqui embaixo de atualizar lista, e de forma mais sutil. E não
            após acabar os jogos"*. Ele está certo por dois motivos: o fim da
            partida é hora de comemorar e votar o próximo jogo, não de ler oferta —
            e quem NÃO tem com quem jogar está exatamente AQUI, olhando a lista.
            🤫 SUTIL de propósito: sem caixa colorida, sem botão grande. É uma linha
            no tom do rodapé, com o link sublinhado — quem precisa acha, quem não
            precisa nem repara.
            ⭐ 07/09: o grupo passou a ser DO CRAQUE PRA CIMA (ordem do Diego:
            *"quero q libere a partir do craque agora"*) — o Craque é o degrau mais
            barato que abre a porta, e é pra ele que o texto e o link apontam.
            👀 09/09 — AGORA TODO MUNDO VÊ. Antes a linha era escondida de quem já
            é Craque/Lenda ("Só sem ser lenda q vê", 30/08). O Diego mudou de ideia
            olhando a tela: *"essa linha ali q fala de whatsapp quero q mostre p
            todos já, isso no mesmo local"*. Motivo prático: desde 07/09 o Craque
            também tem direito ao grupo e MUITO Craque não sabe disso — escondendo
            a linha dele, ele nunca ia pedir o convite.
            ⚠️ O FINAL DA FRASE MUDA por tier, porque "Saiba mais" leva pro Apoie e
            isso é inútil pra quem JÁ pagou: quem tem direito vê "você já tem vaga"
            e o link vai pro @ do Instagram, que é por onde o Diego passa o convite
            (não existe link de convite do grupo no código — é ele quem adiciona). */}
        {/* ✨ 25/09 — A PALAVRA "WHATSAPP" ACENDE. Pedido do Diego: *"coloque algum
            tipo de brilho na parte escrita WhatsApp, pra quem tá procurando galera
            pra jogar junto… pra pessoa ler que entra no grupo do WhatsApp se
            quiser"*. Duas coisas mudaram: (1) a frase agora ESCREVE "WhatsApp" —
            antes dizia só "um grupo de quem joga online", e quem batia o olho nem
            sabia que era grupo de zap; (2) só essa palavra acende, num respiro
            lento de 2,4s. O resto da linha continua no cinza de rodapé, porque a
            ordem de 29/08 (*"de forma mais sutil"*) continua valendo.
            💾 Brilho em CSS = 0 KB (mesma regra do escudo animado: animação é CSS,
            nunca arquivo). Reverter = tirar a classe `zap-brilha`. */}
        {/* 👑 06/10: virou "grupo VIP junto com o dono do jogo" (pedido do Diego).
            🔁 11/10: a linha do grupo VIP SAIU daqui e no lugar entrou o quadro verde da COMUNIDADE do WhatsApp
            (pedido dele: *"no lugar desse negócio do WhatsApp… procurando mais pessoas pra jogar online?"*).
            Quadro na página, não modal: não interrompe ninguém. Link em `comunidade.ts`. */}
        {/* 📲 13/10: o quadro da comunidade subiu pro TOPO da página (pedido do Diego, print da lista de salas) */}
      </div>}

      {tab === 'join' && <div className={!nbaSala?'ll-join-layout':undefined}><div className={`${!nbaSala?'ll-join-code ':''}space-y-2`}>{!nbaSala&&<h2 className="ll-join-title">{tr('Entrar com código da sala','Join with a room code')}</h2>}
        <Field label={tr('Código da sala', 'Room code')} value={joinCode} onChange={e => setJoinCode(e.target.value.toUpperCase())} placeholder={tr('EX: ABCD12', 'E.G.: ABCD12')} maxLength={6}
          onKeyDown={e => e.key === 'Enter' && joinRoom()} />
        <Big onClick={joinRoom} color="#fff">{loading ? tr('Entrando...', 'Joining...') : tr('🔑 Entrar com Código', '🔑 Join with Code')}</Big>
      </div>
        {!nbaSala&&<aside className="ll-join-shortcuts ll-desktop-panel">
          <h2>{tr('Outros caminhos','Other options')}</h2><div>
          <button type="button" data-livre="1" onClick={()=>{setRoomError('');setShowLeagues(false);setTab('open')}}>{tr('Ver salas abertas','View open rooms')}</button>
          <button type="button" onClick={()=>{setRoomError('');setShowLeagues(false);setTab('create')}}>{tr('Criar uma sala','Create a room')}</button>
          {ligaOn&&<button type="button" onClick={()=>{setRoomError('');setTab('open');setShowLeagues(true)}}>{tr('Suas ligas','Your leagues')}</button>}
          <p>{tr('Use o código da sala no campo ao lado. Convites da Carreira Online têm uma entrada própria abaixo.','Use the room code in the field beside this panel. Online Career invitations have a separate entry below.')}</p>
          </div>
        </aside>}
      </div>}

      {!pwModal && roomError && !(onlineHub && criar2 && tab === 'create') && <><p className="text-red-400 text-sm font-bold">{roomError}</p>{/⭐|\bplano\b|\ba plan\b/i.test(roomError) && <button onClick={() => { window.location.href = `${window.location.origin}${window.location.pathname}?apoie=planos` }} className="mt-1.5 w-full rounded-xl border-[3px] border-black font-black text-[14px] py-2.5 active:translate-y-0.5" style={{ background: 'linear-gradient(180deg,#FFE07A,#F5B301)', color: INK, boxShadow: `3px 3px 0 0 ${INK}`, ...OSWALD }}>{tr('⭐ VER OS PLANOS', '⭐ SEE THE PLANS')}</button>}</>}
      {confirmaEmail && <ConfirmaEmail onLiberado={() => { setConfirmaEmail(false); void createRoom() }} onVerSalas={() => { setConfirmaEmail(false); setTab('open') }} />}
      {contaNovaBox && contaNovaFim && <ContaNova24h fim={contaNovaFim} onVerSalas={() => { setContaNovaBox(false); setTab('open') }} />}
      {/* 🏟️💳 03/11 (mockup scripts/mockups/limite-sala-venda.png, Diego: "Sim pode fazer e publicar"): o limite da sala virou tela de
          venda. Topo = o MESMO texto de antes; embaixo os dois lado a lado (🎟️ 3 salas extras no Pix do jogo · ⭐ Craque Salas no Vendria,
          Pix automático todo mês) e a pessoa compara sozinha — sem frase de comparação, sem "cancela quando quiser" (ordens dele). */}
      {limiteDia && <LimiteSalaVenda onPagou={() => setLimiteDia(false)} />}
      {/* 🚪 o botão de ENCERRAR as salas presas AQUI, na tela de criar sala — a
          mensagem dizia "é só encerrar aqui embaixo", mas o botão só existia
          dentro de dois pop-ups (senha e continuar carreira). Quem batia na trava
          criando sala lia a promessa e não achava o botão (02/09). */}
      {!pwModal && !resumingCareer && salasPresas.length > 0 && (
        <button onClick={() => encerrarSalasPresas(true)} disabled={encerrando || loading}
          className="w-full border-[3px] border-black rounded-xl py-2.5 font-black text-xs uppercase"
          style={{ background: '#C2452F', color: '#fff', boxShadow: '3px 3px 0 #0C0C0C', ...OSWALD }}>
          {encerrando ? tr('Encerrando…', 'Closing…') : getLang() === 'en' ? `🚪 Close ${salasPresas.length === 1 ? 'the idle room' : 'the idle rooms'} (${salasPresas.join(', ')}) and create the new one` : `🚪 Encerrar ${salasPresas.length === 1 ? 'a sala parada' : 'as salas paradas'} (${salasPresas.join(', ')}) e criar a nova`}
        </button>
      )}

      {resumingCareer && (() => {
        const gs = resumingCareer.game_state as GS & { seasonNo?: number }
        const humans = (gs.managers ?? []).filter(m => m.isHuman)
        return (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-5" style={{ background: 'rgba(0,0,0,.7)' }}>
            <div className="w-full max-w-sm border-[3px] border-black rounded-2xl p-4 bg-[#F4ECD6] max-h-[85vh] overflow-y-auto" style={{ boxShadow: `5px 5px 0 ${INK}` }}>
              <p className="font-black text-black text-lg" style={OSWALD}>{tr('🪜 Continuar carreira', '🪜 Continue career')}</p>
              <p className="text-black/60 text-xs font-bold mb-1">{gs.roomName ?? resumingCareer.code} · {tr('Temporada', 'Season')} {gs.seasonNo ?? 1}</p>
              <p className="text-black/70 text-[12px] font-bold mb-2 leading-snug">{getLang() === 'en' ? <>Call the crew back with the code. Whoever joins takes their team back; <b>whoever is missing plays as CPU</b> and can return later (at the breaks between seasons).</> : <>Chame a galera de volta pelo código. Quem entrar reassume o time; <b>quem faltar joga como CPU</b> e pode voltar depois (nas paradas entre temporadas).</>}</p>
              <div className="flex gap-2 mb-3">
                <button onClick={() => shareInvite(resumingCareer.code, gs.roomName)} className="flex-1 border-2 border-black rounded-xl py-2 font-black text-xs uppercase bg-white text-black" style={OSWALD}>{tr('📤 Chamar', '📤 Invite')} ({tr('código', 'code')} {resumingCareer.code})</button>
              </div>
              <p className="text-black/50 text-[10px] font-black uppercase tracking-widest mb-1">{tr('Técnicos da carreira', 'Career managers')}</p>
              <div className="space-y-1.5 mb-3">
                {humans.map((m, i) => (
                  <div key={m.id ?? i} className="flex items-center gap-2 border-2 border-black rounded-lg px-2.5 py-1.5 bg-white">
                    <div className="w-6 h-6 rounded-full border-2 border-black bg-gray-300 flex items-center justify-center text-[11px] font-black">{m.teamName?.[0]?.toUpperCase()}</div>
                    <span className="font-black text-black text-xs flex-1 truncate">{m.teamName}</span>
                    <button onClick={() => excludeFromCareer(resumingCareer, m.teamName)} aria-label={`${tr('Excluir', 'Remove')} ${m.teamName}`}
                      className="shrink-0 text-[10px] font-black uppercase text-red-500 border border-red-300 rounded px-1.5 py-0.5 active:opacity-60" style={OSWALD}>{tr('Excluir', 'Remove')}</button>
                  </div>
                ))}
                {humans.length === 0 && <p className="text-black/40 text-xs italic">{tr('Sem técnicos humanos salvos.', 'No human managers saved.')}</p>}
              </div>
              {roomError && <><p className="text-red-500 text-xs font-bold mb-2">{roomError}</p>{/⭐|\bplano\b|\ba plan\b/i.test(roomError) && <button onClick={() => { window.location.href = `${window.location.origin}${window.location.pathname}?apoie=planos` }} className="mt-1.5 w-full rounded-xl border-[3px] border-black font-black text-[14px] py-2.5 active:translate-y-0.5" style={{ background: 'linear-gradient(180deg,#FFE07A,#F5B301)', color: INK, boxShadow: `3px 3px 0 0 ${INK}`, ...OSWALD }}>{tr('⭐ VER OS PLANOS', '⭐ SEE THE PLANS')}</button>}</>}
              {salasPresas.length > 0 && (
                <button onClick={() => encerrarSalasPresas()} disabled={encerrando}
                  className="w-full border-[3px] border-black rounded-xl py-2.5 font-black text-xs uppercase mt-2"
                  style={{ background: '#C2452F', color: '#fff', boxShadow: '3px 3px 0 #0C0C0C', ...OSWALD }}>
                  {encerrando ? tr('Encerrando…', 'Closing…') : getLang() === 'en' ? `🚪 Close ${salasPresas.length === 1 ? 'the idle room' : 'the idle rooms'} (${salasPresas.join(', ')})` : `🚪 Encerrar ${salasPresas.length === 1 ? 'a sala parada' : 'as salas paradas'} (${salasPresas.join(', ')})`}
                </button>
              )}
              <button onClick={doContinueCareer} disabled={loading}
                className="w-full border-[3px] border-black rounded-xl py-3 font-black text-sm uppercase mb-2" style={{ background: GREEN, color: '#fff', boxShadow: `3px 3px 0 ${INK}`, ...OSWALD }}>
                {loading ? tr('Abrindo…', 'Opening…') : tr('▶️ Continuar (quem faltar = CPU)', '▶️ Continue (missing = CPU)')}
              </button>
              <button onClick={() => { setResumingCareer(null); setRoomError('') }} className="w-full text-black/50 text-xs font-bold underline" style={OSWALD}>{tr('⏳ Aguardar mais um pouco (voltar)', '⏳ Wait a bit longer (back)')}</button>
            </div>
          </div>
        )
      })()}

      {streamModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6" style={{ background: 'rgba(0,0,0,.7)' }}>
          <div className="w-full max-w-xs border-[3px] border-black rounded-2xl p-4 bg-[#F4ECD6]" style={{ boxShadow: `5px 5px 0 ${INK}` }}>
            <p className="font-black text-black text-lg" style={OSWALD}>{tr('🎥 Modo Stream', '🎥 Stream Mode')}</p>
            <p className="text-black/70 text-sm font-bold mt-1 leading-snug">
              {getLang() === 'en' ? <>It's for those who will <b>stream live</b> (YouTube/Twitch). Since the auction is blind, showing the screen on stream would give away your bids.</> : <>É pra quem vai <b>transmitir ao vivo</b> (YouTube/Twitch). Como o leilão é cego, mostrar a tela na live entregaria seus lances.</>}
            </p>
            <p className="text-black/70 text-sm font-bold mt-2 leading-snug">
              {getLang() === 'en' ? <>With it on, the <b>bid values are hidden on your own screen</b> (you bid by feel, without seeing the number) — so you can show everything on stream without anyone cheating. Values only appear at the hammer.</> : <>Com ele ligado, os <b>valores dos lances ficam escondidos na sua própria tela</b> (você aposta no dedo, sem ver o número) — aí pode mostrar tudo na live sem ninguém roubar. Os valores só aparecem no martelo.</>}
            </p>
            <p className="text-black/50 text-xs font-bold mt-2">{tr('Se você não vai transmitir, deixe desligado.', 'If you are not streaming, leave it off.')}</p>
            <div className="flex gap-2 mt-3">
              <button onClick={() => setStreamModal(false)}
                className="flex-1 border-[3px] border-black rounded-xl py-2 font-black text-sm bg-white text-black" style={OSWALD}>{tr('Cancelar', 'Cancel')}</button>
              <button onClick={() => { setRoomStream(true); setStreamModal(false) }}
                className="flex-1 border-[3px] border-black rounded-xl py-2 font-black text-sm" style={{ background: '#111', color: '#fff', ...OSWALD }}>{tr('Ligar mesmo assim', 'Turn on anyway')}</button>
            </div>
          </div>
        </div>
      )}

      {bafoBarrado && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: 'rgba(0,0,0,.72)' }} onClick={() => setBafoBarrado(null)}>
          <div className="w-full max-w-md" onClick={e => e.stopPropagation()}>
            <p className="text-center font-black uppercase" style={{ ...OSWALD, color: '#fff', fontSize: 17 }}>{bafoBarrado === 'criar' ? tr('🔒 Ainda não dá pra criar sala de Bafo', '🔒 You can\'t create a Bafo room yet') : tr('🔒 Ainda não dá pra entrar nessa sala de Bafo', '🔒 You can\'t join this Bafo room yet')}</p>
            <FaltamCartasBafo uid={user?.id} />
            <button onClick={() => setBafoBarrado(null)} className="w-full mt-3 border-[3px] border-black rounded-xl py-2.5 font-black uppercase" style={{ ...OSWALD, background: GOLD, color: '#000', boxShadow: `3px 3px 0 ${INK}` }}>{tr('Entendi', 'Got it')}</button>
          </div>
        </div>
      )}

      {pwModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6" style={{ background: 'rgba(0,0,0,.65)' }}>
          <div className="w-full max-w-xs border-[3px] border-black rounded-2xl p-4 bg-[#F4ECD6]" style={{ boxShadow: `5px 5px 0 ${INK}` }}>
            {/* 🏆 LIGA: a porta trancada tem que EXPLICAR, não só barrar. O Diego
                quis a liga na lista de propósito, sabendo que quem não tem a senha
                se frustra: *"não importa que se frustrem de ver e não conseguirem
                entrar — vai dar vontade"*. Então aqui a frustração precisa virar
                caminho, senão é só uma porta na cara: o que é aquela sala, como se
                entra nela, e como ter a sua. Numa sala rápida trancada nada disso
                faz sentido, então o texto continua o de sempre. */}
            <p className="font-black text-black text-lg" style={OSWALD}>{pwModal.game_state?.mode === 'liga' ? tr('🏆 Liga da turma', '🏆 Crew league') : tr('🔒 Sala fechada', '🔒 Locked room')}</p>
            {pwModal.game_state?.mode === 'liga' ? (
              <>
                <p className="text-black/70 text-xs font-bold leading-snug mb-1.5">
                  <b>“{pwModal.game_state?.roomName ?? pwModal.code}”</b> {tr((nbaSala ? 'é uma liga: a mesma sala sempre, com a estante guardando campeão e cestinha temporada após temporada.' : 'é uma liga: a mesma sala sempre, com a estante guardando campeão e artilheiro temporada após temporada.'), 'is a league: always the same room, with the shelf keeping champion and top scorer season after season.')}
                </p>
                <p className="text-black/50 text-[11px] font-bold leading-snug mb-2">
                  {getLang() === 'en' ? <>🔑 It belongs to its crew only — <b>ask whoever invited you for the password</b>. No password? You can play now in a ⚡ Quick room, or have your own league as a 👑 Legend.</> : <>🔑 Ela é só da turma dela — <b>peça a senha pra quem te chamou</b>. Não tem a senha? Dá pra jogar agora numa sala ⚡ Rápida, ou ter a sua própria liga sendo 👑 Lenda.</>}
                </p>
              </>
            ) : (
              <p className="text-black/60 text-xs font-bold mb-2">{tr('Digite a senha pra entrar em', 'Type the password to join')} “{pwModal.game_state?.roomName ?? pwModal.code}”.</p>
            )}
            <input autoFocus type="text" value={pwEntry} onChange={e => setPwEntry(e.target.value)} maxLength={20}
              placeholder={tr('Senha', 'Password')} onKeyDown={e => e.key === 'Enter' && enterRoom(pwModal, pwEntry)}
              className="w-full border-[3px] border-black rounded-xl px-3 py-2 font-black text-black bg-white" />
            {roomError && <><p className="text-red-500 text-xs font-bold mt-1">{roomError}</p>{/⭐|\bplano\b|\ba plan\b/i.test(roomError) && <button onClick={() => { window.location.href = `${window.location.origin}${window.location.pathname}?apoie=planos` }} className="mt-1.5 w-full rounded-xl border-[3px] border-black font-black text-[14px] py-2.5 active:translate-y-0.5" style={{ background: 'linear-gradient(180deg,#FFE07A,#F5B301)', color: INK, boxShadow: `3px 3px 0 0 ${INK}`, ...OSWALD }}>{tr('⭐ VER OS PLANOS', '⭐ SEE THE PLANS')}</button>}</>}
            {salasPresas.length > 0 && (
                <button onClick={() => encerrarSalasPresas()} disabled={encerrando}
                  className="w-full border-[3px] border-black rounded-xl py-2.5 font-black text-xs uppercase mt-2"
                  style={{ background: '#C2452F', color: '#fff', boxShadow: '3px 3px 0 #0C0C0C', ...OSWALD }}>
                  {encerrando ? tr('Encerrando…', 'Closing…') : getLang() === 'en' ? `🚪 Close ${salasPresas.length === 1 ? 'the idle room' : 'the idle rooms'} (${salasPresas.join(', ')})` : `🚪 Encerrar ${salasPresas.length === 1 ? 'a sala parada' : 'as salas paradas'} (${salasPresas.join(', ')})`}
                </button>
              )}
            <div className="flex gap-2 mt-3">
              <button onClick={() => { setPwModal(null); setRoomError('') }}
                className="flex-1 border-[3px] border-black rounded-xl py-2 font-black text-sm bg-white text-black" style={OSWALD}>{tr('Cancelar', 'Cancel')}</button>
              <button onClick={() => enterRoom(pwModal, pwEntry)} disabled={loading}
                className="flex-1 border-[3px] border-black rounded-xl py-2 font-black text-sm" style={{ background: loading ? '#8aa892' : GREEN, color: '#fff', ...OSWALD }}>{loading ? tr('Entrando…', 'Joining…') : tr('Entrar', 'Join')}</button>
            </div>
          </div>
        </div>
      )}
      {salasNovo && <div className="space-y-5">{blocoCarreiras}</div>}
      {onlineHub ? (co2On || souCriador || fantasyOn) && <OnlineLobbyTools>{painelCarreiraTeste}<FantasyCartao /><AdminButton /></OnlineLobbyTools> : <><FantasyCartao /><AdminButton /></>}
      <OnlineLobbyFooter enabled={onlineHub}>
      {!visitante && <button onClick={() => { if (!window.confirm(tr('Sair da conta? Você vai precisar entrar de novo (e-mail/senha ou Google) da próxima vez.', 'Sign out? You will need to sign in again (e-mail/password or Google) next time.'))) return; clearSavedRoom(); logout() }} className="text-white/30 text-xs underline w-full text-center">{tr('Sair da conta', 'Sign out')}</button>}
      {!onlineHub && <button onClick={() => { clearSavedRoom(); dispatch({ type: 'GO_LOBBY' }) }} className="text-white/40 text-sm underline w-full text-center">{tr('← Menu inicial', '← Main menu')}</button>}
      </OnlineLobbyFooter>
    </>, () => { clearSavedRoom(); dispatch({ type: 'GO_LOBBY' }) })
  }

  if (phase === 'waiting' && room) {
    // 🤝 DUPLAS — quem é DONO de assento é time; quem tem dupla_partner_of é
    // carona no time do dono. Tudo isto só existe em sala criada no modo Duplas.
    const duplasOn = duplasSala ?? !!(room.game_state as GS & { duplasMode?: boolean })?.duplasMode
    const donos = duplasOn ? players.filter(p => !p.dupla_partner_of) : players
    const parceiroDe = (uid: string) => players.find(p => p.dupla_partner_of === uid)
    const meuRow = players.find(p => p.user_id === user?.id)
    const souParceiro = !!meuRow?.dupla_partner_of
    // 🤝 REGRA DA SALA DE DUPLAS (decisão do Diego, 08/08): a ÚNICA trava é ter
    // pelo menos DUAS duplas fechadas. Mais nada segura o host — quem ficou sem
    // parceiro não trava a sala (senão, com gente ímpar, ninguém jogaria nunca).
    const duplasCompletas = duplasOn ? donos.filter(d => !!parceiroDe(d.user_id)).length : 0
    // 🃏 BAFO: a sala anda com 2 times MONTADOS (11+). Quem não montou não conta.
    const elencoOn = room.game_state?.mode === 'elenco'
    const bafoAptos = elencoOn ? players.filter(bafoApto) : []
    const bafoFaltam = elencoOn ? players.filter(p => !bafoApto(p)) : []
    const bafoConvocando = elencoOn && !!players.find(p => p.user_id === room.host_id)?.bafo?.conv
    const ready = elencoOn ? bafoAptos.length >= 2 && bafoApto(players.find(p => p.user_id === room.host_id) ?? {}) && !bafoConvocando : duplasOn ? duplasCompletas >= 2 : players.length >= 2
    // 🏆 A ESPERA DA LIGA PRECISA FALAR (Diego 29/08: *"ele marcou hoje pra amanhã…
    // e quando chegar no horário, se ninguém entrar?"*). Até agora o dono sozinho
    // via só um botão cinza "Aguardando… (1/2 mín)" e nada mais — nenhuma pista do
    // que fazer, nem de que a liga dele JÁ está visível pra galera. É o minuto exato
    // em que ele fica na dúvida, então é aqui que a resposta tem que estar.
    // (Nasceu com dois textos — um pra liga sem senha, outro pra com. A liga sem
    // senha morreu na decisão final de 29/08, então sobrou um só.)
    const ligaEspera = room.game_state?.mode === 'liga' && !ready
      ? (getLang() === 'en' ? `🔒 Your league is up waiting for the crew. Only those with code ${room.code} + the password get in — send it to your people (you need 2 to start). If it doesn't happen today, just 'Save and leave': nothing is lost and you can reschedule.` : `🔒 Sua liga está de pé esperando a turma. Só entra quem tem o código ${room.code} + a senha — manda pros seus no zap (precisa de 2 pra começar). Se hoje não rolar, é só 'Guardar e sair': nada se perde e dá pra remarcar.`)
      : ''
    const travaMsg = elencoOn
      ? (bafoConvocando ? '' : !ready ? tr(`🃏 O Bafo começa com 2 pessoas aptas (11+ cartas que fechem um time). ${bafoAptos.length === 0 ? 'Ninguém apto ainda' : 'Só 1 apto até agora'}.`, `🃏 Bafo starts with 2 eligible people (11+ cards that make a team). ${bafoAptos.length === 0 ? 'Nobody eligible yet' : 'Only 1 eligible so far'}.`)
        : !bafoApto(players.find(p => p.user_id === room.host_id) ?? {}) ? tr('🃏 O dono da sala também joga: ele precisa de 11+ cartas que fechem um time pra começar.', '🃏 The room owner plays too: they need 11+ cards that make a team to start.') : '')
      : ligaEspera ? ligaEspera
      : !duplasOn || ready ? '' :
      getLang() === 'en' ? `🤝 The auction opens with 2 complete duos (two teams with 2 people each). ${duplasCompletas === 0 ? 'None yet' : '1 so far'} — just have everyone join each other's teams.` : `🤝 O pregão abre com 2 duplas fechadas (dois times com 2 pessoas cada). ${duplasCompletas === 0 ? 'Ainda não tem nenhuma' : 'Tem 1 até agora'} — é só a galera ir entrando nos times uns dos outros.`
    const chatOff = !!room.game_state?.chatOff // host desligou o chat na criação
    // 🌍 SALA DE COPA DO MUNDO — a espera aqui não é "esperar o pregão abrir":
    // é cada um escolher a seleção e convocar os 11. Por isso ela tem painel
    // próprio e NÃO mostra o botão de começar o leilão.
    const ehMundoSala = room.game_state?.mode === 'mundo'
    const ehCo2Sala = (room.game_state?.mode as string | undefined) === 'carreira2' && !!(room.game_state as GS & { co2Sala?: string }).co2Sala // 🏟️ 28/11: sala de espera da carreira online
    const comecaCo2Sala = async () => {
      const gsC = room.game_state as GS & { co2Sala?: string }
      if (!gsC.co2Sala || co2Indo) return
      setCo2Indo(true); setCo2Erro('')
      try {
        const r = await co2DaSala(gsC.co2Sala, room.id)
        if (r.erro || !r.ok) { setCo2Erro(r.erro === 'comecou' ? tr('Essa carreira já começou.', 'This career already started.') : tr('Não deu pra começar agora. Tenta de novo.', 'Could not start right now. Try again.')); return }
        if (r.pulados?.length) window.alert(tr(`Ficaram de fora (sem plano e já estão em outra carreira online): ${r.pulados.join(', ')}.`, `Left out (no plan and already in another online career): ${r.pulados.join(', ')}.`))
        // 🚪 03/12: se ninguém além do dono entrou, NÃO abre a carreira (era a "2ª sala de espera" com 'chame pelo menos 1 amigo'): fica aqui
        if (!r.adicionados && r.pulados?.length && players.length <= (r.pulados.length + 1)) { setCo2Erro(tr('Ninguém pôde entrar ainda. Chame quem tem vaga e comece de novo.', 'Nobody could join yet. Invite someone eligible and start again.')); return }
        // avisa a sala inteira: todo mundo vai pra carreira (a sala de espera fica de lado)
        const { error } = await supabase.from('game_rooms').update({ game_state: { ...room.game_state, co2Iniciada: true } }).eq('id', room.id)
        if (error) { setCo2Erro(tr('Os clubes foram registrados, mas não consegui abrir a carreira agora. Tenta de novo nesta sala.', 'The clubs were registered, but the career could not open. Try again in this room.')); return }
        lobbyChanRef.current?.send({ type: 'broadcast', event: 'co2_comecou', payload: { sala: gsC.co2Sala } })
        setCo2Auto(true); setCo2Espera(gsC.co2Sala)
      } catch {
        setCo2Erro(tr('A conexão falhou ao começar. Seus clubes continuam nesta sala; tente novamente.', 'The connection failed while starting. Your clubs remain in this room; try again.'))
      } finally { setCo2Indo(false) }
    }
    const copaFicha = (room.game_state as GS)?.copaMundo ?? null
    const minhaCopa = (players.find(p => p.user_id === user?.id)?.copa ?? null) as CopaPick | null
    const copaProntos = players.filter(p => copaPickOk(p.copa)).map(p => ({ nome: stripEmoji(p.manager_name).trim() || tr('Técnico', 'Manager'), pais: (p.copa as CopaPick).pais }))
    const copaPegasPorOutros = players
      .filter(p => p.user_id !== user?.id && copaPickOk(p.copa))
      .map(p => ({ pais: (p.copa as CopaPick).pais, nome: stripEmoji(p.manager_name).trim() || tr('Técnico', 'Manager') }))
    // 📣 A CAIXA DO CONVITE — uma só, montada aqui e desenhada em UM dos dois
    // lugares (31/08, o furo que o amigo do Diego pegou: *"criou o Minhas Ligas
    // mas n soube aonde manda o convite"*).
    //   · LIGA  → logo DEBAIXO DO CÓDIGO. Chamar a galera é a primeira coisa a
    //     fazer numa sala que acabou de nascer, e antes disso ela ficava depois
    //     do bloco inteiro da liga (dia marcado + remarcar + regra do ranking) —
    //     no celular, mais de uma tela de rolagem. Quem não rolou, não achou.
    //   · RÁPIDA → onde sempre esteve. Lá o código já basta e a tela é curta.
    const ehLigaSala = room.game_state?.mode === 'liga'
    const conviteCompacto = ownerAccount && !nbaSala
    const conviteSenha = ehLigaSala && isHost ? (
          <div className="rounded-xl border-2 border-black px-2.5 py-2" style={{ background: 'rgba(255,255,255,.14)' }}>
            <p className="text-white/70 text-[9px] font-black uppercase tracking-wider" style={OSWALD}>{tr('🔒 senha da liga (vai junto no convite)', '🔒 league password (goes with the invite)')}</p>
            <input value={convitePw} maxLength={24} onChange={e => setConvitePw(e.target.value)}
              placeholder={tr('escreva a senha que você criou', 'type the password you created')}
              className="w-full border-2 border-black rounded-lg px-2 py-1.5 mt-1 font-black text-black text-[13px] bg-white" style={OSWALD} />
            <p className="text-white/60 text-[10px] font-bold leading-snug mt-1">
              {getLang() === 'en' ? <>Without the password your friend hits a locked door. Forgot it? Change it in <b>🏆 My leagues › ✏️ Edit</b>.</> : <>Sem a senha o amigo bate na porta trancada. Esqueceu qual é? Troque em <b>🏆 Minhas ligas › ✏️ Editar</b>.</>}
            </p>
          </div>
        ) : null
    const caixaConvite = (
      <OwnerSlot name="wait-invite"><div className={`online-invite rounded-2xl border-[3px] border-black p-3 space-y-2${conviteCompacto ? ' ow-invite-inline' : ''}`} style={{ background: `linear-gradient(135deg, ${PURPLE} 0%, ${PURPLE_DARK} 100%)`, boxShadow: `4px 4px 0 ${INK}` }}>
        {!conviteCompacto && <p className="text-white font-black text-[13px] leading-tight" style={OSWALD}>{tr('📣 Chame a galera', '📣 Call the crew')}</p>}
        {/* Na prévia privada o código e a ação de copiar ficam só no cabeçalho. */}
        {/* 🔑 08/11 (live do Reffatti): o CÓDIGO grande, à vista — quem está do outro lado da live digita lendo da tela */}
        {(!ownerAccount || nbaSala) && <button onClick={() => copyCode(room.code)} className="w-full rounded-xl border-[3px] border-black bg-white text-black px-2 py-1.5 active:translate-y-0.5" style={{ boxShadow: `3px 3px 0 ${INK}` }}
          aria-label={tr('Copiar código', 'Copy code')}>
          <span className="block text-[9px] font-black uppercase tracking-wider text-black/55" style={OSWALD}>{tr('Código da sala · toque pra copiar', 'Room code · tap to copy')}</span>
          <span className="block font-black text-[30px] leading-none tracking-[4px]" style={OSWALD}>{room.code}</span>
        </button>}
        {!conviteCompacto && <p className="text-white/80 text-[11px] font-medium leading-snug">
          {tr('Manda o link — quem já tem conta cai direto na sala; quem não tem, cadastra e vem parar aqui.', 'Send the link — whoever has an account lands straight in the room; whoever doesn\'t signs up and ends up here.')}
        </p>}
        {/* 🔒 a senha entra NO CONVITE, e só. Ninguém consegue LER a senha da liga
            (o banco guarda ela embaralhada), então o dono escreve aqui qual é pra
            ela viajar junto com o código. Nada fica guardado: fechou a tela,
            sumiu. Esqueceu qual era? Troca em "🏆 Minhas ligas › ✏️ Editar". */}
        {conviteSenha && (conviteCompacto ? <details className="ow-invite-password"><summary>{tr('🔒 Incluir senha no convite', '🔒 Include password in invite')}</summary>{conviteSenha}</details> : conviteSenha)}
        <div className="ow-invite-actions flex gap-2">
          <button onClick={() => shareInvite(room.code, room.game_state?.roomName, ehLigaSala ? { at: (room.game_state as GS)?.ligaAt, senha: convitePw } : undefined)}
            className="flex-1 border-[2px] border-black rounded-xl py-2.5 font-black text-xs uppercase bg-white text-black active:translate-y-0.5" style={OSWALD}>
            {tr('📤 Compartilhar convite', '📤 Share invite')}
          </button>
          {!conviteCompacto && <button onClick={() => copyCode(room.code)}
            className="border-[2px] border-black rounded-xl px-3 py-2.5 font-black text-xs uppercase bg-[#FFC400] text-black active:translate-y-0.5" style={OSWALD}
            aria-label={tr('Copiar código', 'Copy code')}>
            📋
          </button>}
        </div>
        {amigosOn && (
          <button onClick={() => setVerAmigos(true)}
            className="w-full border-[2px] border-black rounded-xl py-2.5 font-black text-xs uppercase bg-[#FFC400] text-black active:translate-y-0.5" style={OSWALD}>
            {tr('👥 Chamar amigos online', '👥 Invite online friends')}
          </button>
        )}
        {verAmigos && <MeusAmigos onClose={() => setVerAmigos(false)} />}
        {shareOk && (
          <p className="ow-invite-status text-white text-[11px] font-black text-center" style={OSWALD}>
            ✓ {shareOk === 'code' ? tr('Código copiado', 'Code copied') : ehLigaSala ? tr('Convite copiado — cola no zap', 'Invite copied — paste it in the chat') : tr('Link copiado — cola no zap', 'Link copied — paste it in the chat')}
          </p>
        )}
      </div></OwnerSlot>
    )
    // 🗂️ visual novo (só na conta do Diego): os selos das regras da sala numa linha só, lidos do game_state que já está na mão
    const gsSala = (room.game_state as GS & { holandes?: boolean; duplasMode?: boolean; mundoNaLiga?: boolean; regionalNaLiga?: string })
    const regLbl = gsSala?.regionalNaLiga
    const selosSala: string[] = salasEspera && !ehMundoSala && !elencoOn && !ehCo2Sala ? [
      (gsSala as GS & { envUnico?: boolean })?.envUnico ? tr('⚡ Envelope único', '⚡ Single envelope') : (gsSala as GS & { vice?: boolean })?.vice ? '🌴 Vice City' : gsSala?.pregaoAberto ? tr('🔨 Pregão aberto', '🔨 Open auction') : gsSala?.holandes ? `${MODO_EMOJI} ${tr(MODO_NOME.pt, MODO_NOME.en)}` : tr('✉️ Envelope cego', '✉️ Sealed bid'),
      regLbl === 'champions' ? tr('⭐ Liga + Champions', '⭐ League + Champions') : regLbl === 'mundial' ? tr('🌍 Liga + Super Mundial', '🌍 League + Super Club World Cup')
        : regLbl === 'liberta' ? tr('🏆 Liga + Libertadores', '🏆 League + Libertadores')
        : ehCopaRegional(regLbl) ? `${tr('Liga + ', 'League + ')}${getLang() === 'en' ? COPAS_REGIONAIS[regLbl].nomeEn : COPAS_REGIONAIS[regLbl].nome}`
        : gsSala?.mundoNaLiga && Number((gsSala as GS & { euroNaLiga?: number }).euroNaLiga) === 16 ? tr('🌎 Liga + Copa América', '🌎 League + Copa América')
        : gsSala?.mundoNaLiga && (gsSala as GS & { euroNaLiga?: number }).euroNaLiga ? tr('🇪🇺 Liga + Eurocopa', '🇪🇺 League + Euro')
        : gsSala?.mundoNaLiga ? tr('🌍 Liga + Copa do Mundo', '🌍 League + World Cup')
        : gsSala?.copaMode === 'liga' ? tr('🏆 Só a liga', '🏆 League only') : gsSala?.copaMode === 'champions' ? tr('⭐ Só Champions', '⭐ Champions only') : gsSala?.copaMode === 'supermundial' ? tr('🌍 Só Super Mundial', '🌍 Super Club World Cup only') : gsSala?.copaMode === 'relampago' ? tr(`⚡ Mata-mata Relâmpago · chave de ${gsSala?.relampagoChave ?? 16}`, `⚡ Lightning Knockout · ${gsSala?.relampagoChave ?? 16}-team draw`)
        : gsSala?.copaMode === 'liga_liberta' ? tr('🏆 Liga + Libertadores', '🏆 League + Libertadores') : gsSala?.copaMode === 'liga_champions' ? tr('🏆 Liga + Champions', '🏆 League + Champions') : tr('🏆 Liga + Copa dos 8', '🏆 League + Cup of 8'),
      gsSala?.manual ? tr('🎮 Manual', '🎮 Manual') : tr('⚡ Auto', '⚡ Auto'),
      gsSala?.clubes ? tipoPacote(gsSala as GS & { pacSelecao?: boolean; pacDecada?: boolean }) : String(gsSala?.deck) === 'eu' ? 'EU' : String(gsSala?.deck) === 'world' ? tr('🌎 Mundo', '🌎 World') : String(gsSala?.deck) === 'both' || String(gsSala?.deck) === 'todos' ? 'B/E/M' : '🇧🇷 BR',
      ...(gsSala?.duplasMode ? [tr('🤝 Duplas', '🤝 Duos')] : []),
      ...((gsSala as GS & { sorteioClubes?: boolean })?.sorteioClubes ? [tr('🎲 Sorteio ao vivo', '🎲 Live draw')] : []), // 🎲 28/11
      ...((gsSala as GS & { tamanhoLiga?: number })?.tamanhoLiga === 10 ? [tr('🏟️ 10 times', '🏟️ 10 teams')] : []), // 🏟️ 04/11
      ...((gsSala as GS & { turnoUnico?: boolean; tamanhoLiga?: number })?.turnoUnico && (gsSala as GS & { tamanhoLiga?: number })?.tamanhoLiga !== 10 ? [tr('⚡ 19 rodadas · só ida', '⚡ 19 rounds · one leg')] : []), // ⚡ 06/11
    ] : []
    const regraLonga = (gsSala as GS & { envUnico?: boolean })?.envUnico ? tr('⚡ Envelope único: as 5 posições num envelope só (180s); o que sobra volta numa 2ª lista antes do Monte.', '⚡ Single envelope: all 5 positions in one envelope (180s); leftovers come back in a 2nd list before the Pile.')
      : gsSala?.pregaoAberto ? tr('🔨 Pregão aberto: lance à vista, martelo em 5s sem lance novo.', '🔨 Open auction: bids in the open, hammer after 5s without a new bid.')
      : gsSala?.holandes ? `${MODO_EMOJI} ${tr(MODO_NOME.pt, MODO_NOME.en)}: ${tr('o preço CAI e quem apertar primeiro leva.', 'the price DROPS and first to tap wins.')}`
      : tr('✉️ Às cegas: cada um lacra o lance no envelope e o maior leva no martelo.', '✉️ Sealed bid: everyone seals their bid and the highest wins at the hammer.')
    return wrap(<>
      {salasEspera && (<>
        <OwnerSlot name="wait-heading"><div className="ll-wait-heading flex items-center gap-2.5 pt-1">
          <div className="flex-1 min-w-0">
            <p className="text-white font-black text-[19px] leading-tight truncate" style={OSWALD}>{room.game_state?.roomName ?? tr('Sala', 'Room')}</p>
            <p className="text-white/60 text-[12px] font-bold">{isHost ? tr('você é o dono 👑', 'you are the owner 👑') : tr('você é convidado', 'you are a guest')}</p>
          </div>
          <button onClick={() => copyCode(room.code)} aria-label={tr('Copiar código', 'Copy code')}
            className="shrink-0 rounded-xl border-[3px] border-black bg-white px-2.5 py-1 text-center active:translate-y-0.5" style={{ boxShadow: `3px 3px 0 ${INK}` }}>
            <span className="block font-black text-[24px] leading-none text-black" style={{ ...OSWALD, letterSpacing: '.1em' }}>{room.code}</span>
            <span className="block text-[9px] font-black uppercase text-black/50">{tr('toque pra copiar', 'tap to copy')}</span>
          </button>
        </div></OwnerSlot>
        {ehCo2Sala && <OwnerSlot name="wait-rules"><div className="ll-wait-rules rounded-xl border-2 px-3 py-3" style={{ background: '#FFF7DB', borderColor: INK, color: INK }}>
          <Co2Regras cfg={(room.game_state as GS & { co2Cfg?: Co2Cfg }).co2Cfg ?? null} />
        </div></OwnerSlot>}
        {selosSala.length > 0 && (
          <OwnerSlot name="wait-rules"><div className="ll-wait-rules rounded-xl border-2 px-2 py-2" style={{ background: 'rgba(255,255,255,.08)', borderColor: 'rgba(255,255,255,.25)' }}>
            <div className="flex flex-wrap items-center gap-1.5">
              {selosSala.map(x => <span key={x} className="text-[11px] font-black uppercase border-2 border-black rounded-md px-1.5 py-0.5 leading-none" style={{ ...OSWALD, background: '#fff', color: INK }}>{x}</span>)}
              {ownerAccount&&<span className="text-[11px] font-black border-2 border-black rounded-md px-1.5 py-0.5" style={{...OSWALD,background:'#fff',color:INK}}>{tr('Formação','Formation')}: {gsSala.formation??'4-3-3'}</span>}
              <button onClick={() => setRegrasAbertas(v => !v)} className="ml-auto text-[11.5px] font-black" style={{ color: GOLD, minHeight: 0 }}>{regrasAbertas ? tr('regras ▴', 'rules ▴') : tr('regras ▾', 'rules ▾')}</button>
            </div>
            {regrasAbertas && <p className="text-white/75 text-[12px] font-bold leading-snug mt-2">{regraLonga}</p>}
          </div></OwnerSlot>
        )}
      </>)}
      {!salasEspera && <div className="online-room-code text-center">
        {room.game_state?.roomName && <p className="text-white font-black text-xl mb-1" style={OSWALD}>{room.game_state.roomName}</p>}
        <p className="text-white/50 text-[11px] font-black uppercase tracking-widest">{tr('Código da Sala', 'Room Code')}</p>
        <p className="online-room-code-num font-black text-5xl text-white tracking-[0.2em] mt-1">{room.code}</p>
        {/* 🐊 O MODO DO PREGÃO, DENTRO DA SALA (Diego 20/09). Aqui NÃO depende de
            banco nenhum: a sala de espera já tem o `game_state` inteiro na mão.
            Quem entrou pelo código precisa saber em que jogo está se metendo —
            Tocaia e envelope cego são regras de lance diferentes. Some nas salas
            que não têm pregão (Copa do Mundo e Bafo). */}
        {!ehMundoSala && !elencoOn && (room.game_state as GS & { envUnico?: boolean })?.envUnico ? (
          <p className="mt-2">
            <span className="inline-block text-[10px] font-black px-2 py-1 rounded-full border-2 border-black leading-none" style={{ ...OSWALD, background: GOLD, color: '#000' }}>
              {tr('⚡ ENVELOPE ÚNICO · as 5 posições num envelope só, depois a 2ª lista com as sobras', '⚡ SINGLE ENVELOPE · all 5 positions in one envelope, then a 2nd list with the leftovers')}
            </span>
          </p>
        ) : !ehMundoSala && !elencoOn && (room.game_state as GS)?.pregaoAberto ? (
          <p className="mt-2">
            <span className="inline-block text-[10px] font-black px-2 py-1 rounded-full border-2 border-black leading-none" style={{ ...OSWALD, background: GREEN, color: '#fff' }}>
              {tr('🔨 PREGÃO ABERTO · lance à vista, martelo em 5s sem lance novo', '🔨 OPEN AUCTION · bids in the open, hammer after 5s without a new bid')}
            </span>
          </p>
        ) : !ehMundoSala && !elencoOn && (
          <p className="mt-2">
            <span className="inline-block text-[10px] font-black px-2 py-1 rounded-full border-2 border-black leading-none"
              style={{ ...OSWALD, background: (room.game_state as GS & { holandes?: boolean })?.holandes ? '#C2452F' : '#fff', color: (room.game_state as GS & { holandes?: boolean })?.holandes ? '#fff' : '#000' }}>
              {(room.game_state as GS & { holandes?: boolean })?.holandes
                ? `${MODO_EMOJI} ${tr(MODO_NOME.pt, MODO_NOME.en).toUpperCase()} · ${tr('o preço CAI e quem apertar primeiro leva', 'the price DROPS and first to tap wins')}`
                : tr('✉️ ÀS CEGAS · cada um lacra o lance no envelope', '✉️ SEALED BID · everyone seals their bid')}
            </span>
          </p>
        )}
      </div>}

      {/* 🎨 TEMA DO CLUBE (18/10): só o dono, e só se a conta dele tiver tema (batismo).
          🖼️ 29/10 (mockup `tema-sala-achar.png`): em DOURADO, com a miniatura de cada tema e o "✓ NA SALA" — o dono não percebia que
          tinha tema. Até 3 temas cabem numa linha; com mais, quebra (o "Sem tema" vai por último). */}
      {isHost && (meusTemas.length > 0 || temaEscudoDisponivel) && (
        <OwnerSlot name="wait-themes"><div className="ll-room-themes rounded-2xl border-[3px] border-black p-2.5" style={{ background: 'linear-gradient(135deg,#FFE79A,#FFC400)', boxShadow: `4px 4px 0 ${INK}`, color: INK }}>
          <p className="font-black text-[14px] uppercase leading-tight" style={OSWALD}>{tr('🎨 Tema da sala', '🎨 Room theme')}</p>
          <p className="text-[11px] font-bold mb-2" style={{ color: 'rgba(12,12,12,.75)' }}>{tr('Toque num tema. Todo mundo que entrar vê a sala com ele.', 'Tap a theme. Everyone who joins sees the room with it.')}</p>
          <div className="flex flex-wrap gap-1.5">
            {temaEscudoDisponivel && <TemaEscudoSala tema={temaEscudoDisponivel} ativo={!!temaEscudoAtivo} aoEscolher={() => void salvaTema('escudo-plano')} />}
            {meusTemas.map(id => <div key={id} style={{ flex: '1 1 30%', minWidth: 96, display: 'flex' }}><MiniTemaSala tema={temaValido(id)} ativo={temaSala?.id === id} onClick={() => void salvaTema(id)} /></div>)}
            <div style={{ flex: '1 1 30%', minWidth: 96, display: 'flex' }}><MiniTemaSala tema={null} ativo={!temaSala && !temaEscudoAtivo} onClick={() => void salvaTema(null)} /></div>
          </div>
        </div></OwnerSlot>
      )}

      {/* 📣 na LIGA o convite vem colado no código (ver `caixaConvite` acima); no visual novo, em toda sala */}
      {(ehLigaSala || salasEspera) && caixaConvite}

      {/* 🏆 A LIGA TEM HORA MARCADA — e é a primeira coisa que a pessoa precisa ver
          ao abrir a sala. Sem isto o combinado só vivia na cabeça da turma. */}
      {room.game_state?.mode === 'liga' && (() => {
        const gs = room.game_state as GS
        const q = quandoLiga(gs?.ligaAt)
        return (
          <div className="rounded-2xl border-[3px] border-black bg-white overflow-hidden" style={{ boxShadow: `4px 4px 0 ${INK}` }}>
            {/* 🏆 02/11 (mockup `scripts/mockups/minhas-ligas-espera.png`): 1º cartão — PRÓXIMO JOGO */}
            <p className="px-3 py-1.5 text-[11px] uppercase tracking-widest text-white" style={{ ...OSWALD, background: GREEN }}>{(gs as GS & { minhaLigaDraft?: boolean })?.minhaLigaDraft ? tr('📋 Liga Draft · próximo jogo', '📋 Draft League · next game') : tr('📅 Próximo jogo', '📅 Next game')}</p>
            <div className="p-3">
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-black font-black text-[24px] leading-tight uppercase" style={OSWALD}>{q.txt}</p>
                {((gs as GS & { minhaLigaDraft?: boolean })?.minhaLigaDraft || (gs as GS & { tamanhoLiga?: number })?.tamanhoLiga === 10) && <p className="text-[11.5px] font-bold mt-0.5" style={{ color: GREEN }}>{gs?.ligaFechada ? (players.length < 4 ? tr(`🚫 sem bots (vale com 4+ pessoas) — agora são ${players.length}, então começa com bots`, `🚫 no bots (needs 4+ people) — there are ${players.length} now, so it starts with bots`) : tr('🚫 sem bots — só a galera na tabela', '🚫 no bots — only the crew in the table')) : (() => { const tam = (gs as GS & { tamanhoLiga?: number })?.tamanhoLiga === 10 ? 10 : 20; return (gs as GS & { minhaLigaDraft?: boolean })?.minhaLigaDraft ? tr(`👤 usuários + 🤖 bots = ${tam} times`, `👤 users + 🤖 bots = ${tam} teams`) : tr(`🤖 com bots até ${tam} times`, `🤖 with bots up to ${tam} teams`) })()}</p>}
              </div>
            </div>
            {mandaNaLiga && (
              <div className={`grid ${(gs as GS & { minhaLigaDraft?: boolean })?.minhaLigaDraft ? 'grid-cols-2' : 'grid-cols-1'} gap-2 mt-3`}>
                <button onClick={() => {
                  const d = gs?.ligaAt ? new Date(gs.ligaAt) : new Date()
                  const pad = (n: number) => String(n).padStart(2, '0')
                  setLigaEditData(`${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`)
                  setLigaEditHora(`${pad(d.getHours())}:${pad(d.getMinutes())}`)
                  setLigaEdit(true)
                }} className="border-2 border-black rounded-xl py-2 font-black text-[12px] uppercase bg-white text-black active:translate-y-0.5" style={{ ...OSWALD, boxShadow: `2px 2px 0 ${INK}` }}>
                  {tr('📅 Remarcar dia e hora', '📅 Change day and time')}
                </button>
                {(gs as GS & { minhaLigaDraft?: boolean })?.minhaLigaDraft && <button onClick={() => patchLiga({ ligaFechada: !gs?.ligaFechada })}
                  className="border-2 border-black rounded-xl py-2 font-black text-[11.5px] bg-white text-black active:translate-y-0.5" style={OSWALD}>
                  🤖 {gs?.ligaFechada ? tr('Pôr bots', 'Add bots') : tr('Tirar bots', 'Remove bots')}
                </button>}
              </div>
            )}
            {/* 📜💰 05/11: regras da turma + prêmio da Liga Draft — o dono edita aqui; os outros só veem */}
            {(gs as GS & { minhaLigaDraft?: boolean })?.minhaLigaDraft && (
              <div className="mt-3">
                <ConfigLigaDraft soLeitura={!mandaNaLiga}
                  piorPrimeiro={!!(gs as GS & { draftRegras?: RegrasDraft })?.draftRegras?.piorPrimeiro}
                  onOrdem={pior => { void patchDraftLiga({ regras: { ...((gs as GS & { draftRegras?: RegrasDraft })?.draftRegras ?? {}), piorPrimeiro: pior } }) }}
                  premios={(gs as GS & { draftPremios?: number[] | null })?.draftPremios ?? null}
                  nTimes={(gs as GS & { tamanhoLiga?: number })?.tamanhoLiga === 10 ? 10 : 20}
                  onPremios={pm => {
                    setRoom(rr => (rr ? { ...rr, game_state: { ...(rr.game_state as GS), draftPremios: pm } as GS } : rr))
                    if (premiosTimer.current) clearTimeout(premiosTimer.current)
                    premiosTimer.current = setTimeout(() => { void patchDraftLiga({ premios: pm }) }, 700)
                  }} />
              </div>
            )}
            {/* 📅 REMARCAR EM UM TOQUE. O Diego: *"deve poder remarcar fácil pra
                qualquer dia e hora, seja dia seguinte, uma semana, tanto faz"*.
                Os atalhos empurram a MESMA hora pra frente; pra trocar a hora é
                o "mudar dia e hora" logo acima. E se ninguém remarcar, a data
                velha FICA — o jogo não inventa data por conta própria. */}
            {mandaNaLiga && !ligaEdit && (
              <div className="flex gap-2 mt-2">
                {([[tr('+1 dia', '+1 day'), 1], [tr('+1 semana', '+1 week'), 7], [tr('+15 dias', '+15 days'), 15]] as [string, number][]).map(([rot, dias]) => (
                  <button key={rot} onClick={() => {
                    const base = gs?.ligaAt ? new Date(gs.ligaAt) : new Date()
                    const d = new Date(base.getTime() + dias * 864e5)
                    void patchLiga({ ligaAt: d.toISOString() })
                  }} className="flex-1 border-2 border-black rounded-lg py-1.5 font-black text-[11px] bg-white text-black active:translate-y-0.5" style={OSWALD}>
                    📅 {rot}
                  </button>
                ))}
              </div>
            )}
            {/* ⚖️ A regra do ranking mudou de lugar (02/11): selinho + botão ⚖️ Regras no cartão "Como é a liga" (abre por cima). */}
            {/* 👑 NÃO EXISTE ADM NA LIGA (Diego 23/08, decisão permanente).
                Palavras dele: *"não tem negócio de quem manda junto.. só quem manda
                é o host mesmo. Não tem adm não"*. Tinha aqui um botão "⭐ Quem mais
                pode mexer" que dava a outro jogador o poder de remarcar, arrumar
                troféu e mexer nas regras — SAIU. É a mesma régua da coroa
                (`ELEICAO_AUTOMATICA = false`): quem criou a sala manda do começo ao
                fim, e ninguém divide o comando. NÃO REPROPOR.
                O campo `ligaAdmins` continua existindo no banco só pra não quebrar
                liga antiga que já tenha alguém na lista — mas ele não dá poder
                nenhum e não tem mais tela pra mexer nele. */}
            {mandaNaLiga && ligaEdit && (
              <div className="mt-3 rounded-xl border-2 border-black bg-white p-3">
                <p className="font-black text-[11px] uppercase tracking-wider text-black/50 mb-1.5" style={OSWALD}>{tr('📅 Quando vocês jogam', '📅 When you play')}</p>
                <div className="flex gap-2">
                  <input type="date" value={ligaEditData} onChange={e => setLigaEditData(e.target.value)}
                    className="flex-1 min-w-0 border-2 border-black rounded-lg px-2 py-1.5 font-black text-black text-[13px] bg-white" style={OSWALD} />
                  <input type="time" value={ligaEditHora} onChange={e => setLigaEditHora(e.target.value)}
                    className="w-[96px] border-2 border-black rounded-lg px-2 py-1.5 font-black text-black text-[13px] bg-white" style={OSWALD} />
                </div>
                <div className="flex gap-2 mt-2">
                  <button onClick={async () => {
                    const d = new Date(`${ligaEditData}T${ligaEditHora}`)
                    // 🤐 antes isto era um `return` MUDO: com o campo vazio, apertar
                    // Salvar não fazia nada e não explicava nada. Botão que não
                    // responde é o pior tipo de trava — agora diz o que falta.
                    if (isNaN(d.getTime())) { setRoomError(tr('Confira o dia e a hora — os dois precisam estar preenchidos.', 'Check the day and time — both need to be filled in.')); return }
                    await patchLiga({ ligaAt: d.toISOString() }); setLigaEdit(false)
                  }} className="flex-1 border-2 border-black rounded-lg py-2 font-black text-xs text-white" style={{ background: GREEN, ...OSWALD }}>{tr('Salvar', 'Save')}</button>
                  <button onClick={() => setLigaEdit(false)}
                    className="flex-1 border-2 border-black rounded-lg py-2 font-black text-xs bg-white text-black" style={OSWALD}>{tr('Cancelar', 'Cancel')}</button>
                </div>
                <p className="text-black/45 text-[10.5px] font-bold leading-snug mt-2">
                  {getLang() === 'en' ? <>Changing the date <b>loses no trophy</b> — the league is the same room as always.</> : <>Mudar a data <b>não perde troféu nenhum</b> — a liga é a mesma sala de sempre.</>}
                </p>
              </div>
            )}
            </div>
          </div>
        )
      })()}

      {/* 🔁 MODO DA PRÓXIMA TEMPORADA (17/10, mockup `scripts/mockups/liga-trocar-modo.png` aprovado).
          Todo mundo vê o modo; só o DONO troca. Troféus e ranking não mudam (moram em game_champions). */}
      {ehLigaSala && !ehMundoSala && !elencoOn && !(room.game_state as GS & { minhaLigaDraft?: boolean })?.minhaLigaDraft && (() => {
        const gs = room.game_state as GS
        const champ = gs?.copaMode === 'champions'
        const [antesTxt, depoisTxt] = (modoAviso ?? '').split('|')
        return (
          <div className="rounded-2xl border-[3px] border-black bg-white overflow-hidden" style={{ boxShadow: `4px 4px 0 ${INK}` }}>
            {/* 🏆 02/11 (mockup `scripts/mockups/minhas-ligas-espera.png`, Diego: "beleza"): 2º cartão — COMO É A LIGA */}
            <p className="px-3 py-1.5 text-[11px] uppercase tracking-widest" style={{ ...OSWALD, background: INK, color: GOLD }}>{tr('🎮 Como é a liga', '🎮 How the league works')}</p>
            <div className="p-3">
            {modoAviso && !mandaNaLiga && (
              <div className="rounded-xl border-2 border-black px-2.5 py-2 mb-2 text-[12px] font-bold leading-snug" style={{ background: '#EDE4FF' }}>
                <b>{tr('🔁 O dono trocou o modo da liga!', '🔁 The owner changed the league mode!')}</b><br />
                <span className="line-through text-black/40">{antesTxt}</span><br />
                ➡️ <b>{depoisTxt}</b><br />
                {tr('Troféus e ranking continuam.', 'Trophies and ranking stay.')}
              </div>
            )}
            <div className="flex flex-wrap gap-1.5">
              {rotuloModoLiga(gs).map(t => (
                <span key={t} className="text-[11px] font-black uppercase border-2 border-black rounded-lg px-2 py-0.5" style={OSWALD}>{t}</span>
              ))}
              <span className="text-[11px] font-black uppercase border-2 border-black rounded-lg px-2 py-0.5" style={OSWALD}>{gs?.ligaFechada ? (players.length < 4 ? tr('🚫 sem bots (4+ pessoas)', '🚫 no bots (4+ people)') : tr('🚫 sem bots', '🚫 no bots')) : tr('🤖 com bots · 20 times', '🤖 with bots · 20 teams')}</span>
              <span className="text-[11px] font-black uppercase border-2 border-black rounded-lg px-2 py-0.5" style={{ ...OSWALD, background: '#FFF1B8' }}>⚖️ {resumoRegra(lerRegras(gs?.ligaRegras)).split('·')[0].trim()}</span>
            </div>
            {mandaNaLiga && !modoEdit && (
              <div className="grid grid-cols-3 gap-1.5 mt-2.5">
                <button onClick={() => {
                  const d = typeof gs?.deckSala === 'string' ? gs.deckSala : 'br'
                  setModoEdit({ lance: gs?.pregaoAberto && !champ ? 'pregao' : gs?.holandes ? 'tocaia' : 'envelope', clubes: !!gs?.clubes, deck: d === 'eu' ? 'eu' : d === 'br' ? 'br' : d === 'world' ? 'world' : 'both', copa: copaDaLiga(gs) })
                }} className="border-2 border-black rounded-xl py-2 font-black text-[11.5px] uppercase bg-white text-black active:translate-y-0.5" style={{ ...OSWALD, boxShadow: `2px 2px 0 ${INK}` }}>
                  {tr('🔁 Trocar o modo', '🔁 Change mode')}
                </button>
                <button onClick={() => patchLiga({ ligaFechada: !gs?.ligaFechada })} className="border-2 border-black rounded-xl py-2 font-black text-[11.5px] uppercase bg-white text-black active:translate-y-0.5" style={{ ...OSWALD, boxShadow: `2px 2px 0 ${INK}` }}>
                  🤖 {gs?.ligaFechada ? tr('Pôr bots', 'Add bots') : tr('Tirar bots', 'Remove bots')}
                </button>
                <button onClick={() => setLigaRegrasAberto(true)} className="border-2 border-black rounded-xl py-2 font-black text-[11.5px] uppercase bg-white text-black active:translate-y-0.5" style={{ ...OSWALD, boxShadow: `2px 2px 0 ${INK}` }}>
                  {tr('⚖️ Regras', '⚖️ Rules')}
                </button>
              </div>
            )}
            {mandaNaLiga && !modoEdit && troca2dConta && getSport() !== 'basquete' && (() => {
              // 📺⚡ placar rápido × Campo 2D da liga (só o dono; ligar o 2D exige o 2D liberado, como na criação)
              const g2 = gs as GS & { campo2d?: boolean; campo2dProximo?: boolean }
              const agora2d = !!(g2?.campo2dProximo ?? g2?.campo2d)
              return (
                <div className="mt-2">
                  <p className="text-black/60 text-[10.5px] font-black uppercase mb-1" style={OSWALD}>{tr('Como os jogos aparecem', 'How matches are shown')}</p>
                  <Seg small options={[['rapido', tr('⚡ Placar rápido', '⚡ Quick scoreboard')], ['2d', tr('📺 Campo 2D', '📺 2D pitch')]] as ['rapido' | '2d', string][]}
                    value={agora2d ? '2d' : 'rapido'} onSet={v => { if ((v === '2d') !== agora2d) void salva2DLiga(v === '2d') }} travados={pode2d || agora2d ? undefined : ['2d']} />
                  <p className="text-black/50 text-[10.5px] font-bold mt-1">{tr('Vale na próxima largada da liga. Com a temporada rolando, troque pelo botão do jogo (vale do próximo jogo).', 'Applies from the league\'s next kick-off. While a season is running, switch with the in-game button (applies from the next match).')}</p>
                </div>
              )
            })()}
            {mandaNaLiga && !modoEdit && turnoOn && getSport() !== 'basquete' && (() => {
              // ⚡ 38 × 19 rodadas (06/11): só com liga de 20 (liga de 10 já tem as 18 dela; Relâmpago/Só Champions não têm liga)
              const gt = gs as GS & { turnoUnico?: boolean; tamanhoLiga?: number }
              if (gt?.tamanhoLiga === 10 || gt?.copaMode === 'champions' || gt?.copaMode === 'relampago' || gt?.copaMode === 'supermundial' || gt?.formation === 'kings') return null
              const agora = gt?.turnoUnico === true
              return (
                <div className="mt-2">
                  <p className="text-black/60 text-[10.5px] font-black uppercase mb-1" style={OSWALD}>{tr('📅 Rodadas da liga', '📅 League rounds')}</p>
                  <Seg small options={[[false, tr('🏟️ 38 · ida e volta', '🏟️ 38 · home and away')], [true, tr('⚡ 19 · só ida', '⚡ 19 · one leg')]] as [boolean, string][]}
                    value={agora} onSet={v => { if (v !== agora) void salvaTurnoLiga(v) }} />
                  <p className="text-black/50 text-[10.5px] font-bold mt-1">{agora
                    ? tr('Só ida: 19 jogos, todos em campo neutro. Vale a partir da próxima temporada.', 'One leg: 19 games, all on neutral ground. Applies from the next season.')
                    : tr('Ida e volta: 38 jogos (o de sempre). Vale a partir da próxima temporada.', 'Home and away: 38 games (the usual). Applies from the next season.')}</p>
                </div>
              )
            })()}
            {mandaNaLiga && !modoEdit && <p className="text-black/50 text-[10.5px] font-bold mt-2">{tr('Só você (dono) vê os botões. Troféus e ranking continuam ao trocar.', 'Only you (owner) see the buttons. Trophies and ranking stay when you change.')}</p>}
            {/* ⚖️ as regras do ranking abrem POR CIMA, só no toque (antes ocupavam a tela inteira da espera) */}
            {mandaNaLiga && ligaRegrasAberto && (
              <div className="fixed inset-0 z-50 grid place-items-center p-4" style={{ background: 'rgba(0,0,0,.6)' }} onClick={() => setLigaRegrasAberto(false)}>
                <div className="w-full max-w-md rounded-2xl border-[3px] border-black overflow-hidden" style={{ background: '#fff', boxShadow: `4px 4px 0 ${INK}`, maxHeight: '85vh', overflowY: 'auto' }} onClick={e => e.stopPropagation()}>
                  <p className="px-3 py-1.5 text-[11px] uppercase tracking-widest" style={{ ...OSWALD, background: INK, color: GOLD }}>{tr('⚖️ O que conta nesta liga', '⚖️ What counts in this league')}</p>
                  <div className="p-3 space-y-2">
                    <RegrasDaLiga regras={lerRegras(gs?.ligaRegras)} salvar={(r: LigaRegras) => { void patchLiga({ ligaRegras: r }) }} />
                    <button onClick={() => setLigaRegrasAberto(false)} className="w-full border-2 border-black rounded-xl py-2.5 font-black text-[13px] uppercase text-white" style={{ ...OSWALD, background: GREEN, boxShadow: `2px 2px 0 ${INK}` }}>{tr('✅ Pronto', '✅ Done')}</button>
                  </div>
                </div>
              </div>
            )}
            {mandaNaLiga && modoEdit && (
              <div className="mt-2 space-y-2">
                <div>
                  <p className="text-black/60 text-[10.5px] font-black uppercase mb-1" style={OSWALD}>{tr('Jeito do lance', 'Bidding style')}</p>
                  <Seg small options={[['envelope', tr('✉️ Envelope', '✉️ Sealed bid')], ['tocaia', `${MODO_EMOJI} ${tr(MODO_NOME.pt, MODO_NOME.en)}`], ['pregao', tr('🔨 Pregão aberto', '🔨 Open auction')]] as [LanceLiga, string][]}
                    value={modoEdit.lance} onSet={v => setModoEdit(m => m && { ...m, lance: v })} travados={modoEdit.copa === 'champions' || !pregaoAbertoOk ? ['pregao'] : undefined} />
                </div>
                {clubesOn && (
                  <div>
                    <p className="text-black/60 text-[10.5px] font-black uppercase mb-1" style={OSWALD}>{tr('O que vai a leilão', 'What goes up for auction')}</p>
                    <Seg small options={[[false, tr('🃏 Jogador', '🃏 Player')], [true, tr('🧱 Clubes', '🧱 Clubs')]] as [boolean, string][]}
                      value={modoEdit.clubes} onSet={v => setModoEdit(m => m && { ...m, clubes: v })} />
                  </div>
                )}
                {/* 🏀 baralho Brasil/Europa é do futebol — liga de basquete usa o baralho da NBA */}
                {!nbaSala && <div>
                  <p className="text-black/60 text-[10.5px] font-black uppercase mb-1" style={OSWALD}>{tr('Baralho', 'Deck')}</p>
                  <Seg small options={[['br', tr('🇧🇷 Brasil', '🇧🇷 Brazil')], ['eu', tr('🌍 Europa', '🌍 Europe')], ['both', tr('🌎 Todos (BR+EU+Mundo)', '🌎 All (BR+EU+World)')]] as ['br' | 'eu' | 'both' | 'world', string][]}
                    value={modoEdit.clubes ? 'both' : modoEdit.deck} onSet={v => setModoEdit(m => m && { ...m, deck: v })} travados={modoEdit.clubes ? ['br', 'eu'] : undefined} />
                  {modoEdit.clubes && <p className="text-black/55 text-[10.5px] font-bold mt-1">{tr('🔒 Leilão de Clubes usa o baralho Todos (Brasil ou Europa sozinhos não têm clube suficiente).', '🔒 Club auction uses the All deck (Brazil or Europe alone don\'t have enough clubs).')}</p>}
                  {modoEdit.copa === 'champions' && <p className="text-black/55 text-[10.5px] font-bold mt-1">{tr('🔒 Pregão aberto não vale na Só Champions.', '🔒 Open auction isn\'t available in Champions Only.')}</p>}
                </div>}
                {/* 📋🏆 14/11: a Liga Draft troca só entre "só a liga" e "Liga + Copa dos 8" (ordem do Diego: só a Copa dos 8) */}
                {!nbaSala && !!(gs as GS & { ligaDraft?: boolean })?.ligaDraft && <div>
                  <p className="text-black/60 text-[10.5px] font-black uppercase mb-0.5" style={OSWALD}>{tr('Depois da liga', 'After the league')}</p>
                  <Seg small options={[['liga', tr('📊 Só a liga', '📊 League only')], ['liga_copa', tr('🏆 Liga + Copa dos 8', '🏆 League + Cup of 8')]] as [CopaLiga, string][]} value={modoEdit.copa === 'liga_copa' ? 'liga_copa' : 'liga'} onSet={v => setModoEdit(m => m && { ...m, copa: v })} />
                  {modoEdit.copa === 'liga_copa' && <p className="text-black/70 text-[10.5px] font-black mt-1 leading-snug">{tr('📋 A ordem do draft é sempre pela tabela da LIGA. A Copa só vale moedas e troféu.', '📋 Draft order always follows the LEAGUE table. The Cup only gives coins and a trophy.')}</p>}
                </div>}
                {/* 🏆 DEPOIS DA LIGA (23/10): as mesmas opções do criar sala, nas mesmas duas prateleiras. */}
                {!nbaSala && !(gs as GS & { ligaDraft?: boolean })?.ligaDraft && (() => {
                  const duplas = !!(gs as GS & { duplasMode?: boolean })?.duplasMode
                  const valores: CopaLiga[] = ['liga_copa', 'liga_liberta', 'champions', 'liga_mundo', ...(euroOn || copaDaLiga(gs) === 'liga_euro' ? ['liga_euro' as const] : []), ...(americaOn || copaDaLiga(gs) === 'liga_america' ? ['liga_america' as const] : []), ...(libSalaOn || copaDaLiga(gs) === 'liga_libsala' ? ['liga_libsala' as const] : []), 'liga', ...(regionalOn ? ['liga_riosp' as const, 'liga_sulminas' as const, 'liga_nordeste' as const] : [])]
                  const todas = valores.map(v => [v, nomeCopaLiga(v)] as [CopaLiga, string])
                  const convoca = (v: CopaLiga) => v === 'liga_mundo' || v === 'liga_euro' || v === 'liga_america' || v === 'liga_libsala' || regionalId(v) !== null
                  const travadas: CopaLiga[] = [...(championsOn && modoEdit.lance !== 'pregao' && !duplas ? [] : ['champions' as const]), ...regionalTravadas]
                  const prat = (titulo: string, lista: [CopaLiga, string][]) => lista.length === 0 ? null : (
                    <>
                      <p className="text-black/60 text-[10.5px] font-black uppercase mt-1.5 mb-1" style={OSWALD}>{titulo}</p>
                      <Seg small options={lista} value={modoEdit.copa} onSet={v => setModoEdit(m => m && { ...m, copa: v })} travados={travadas} />
                    </>
                  )
                  return <div>
                    <p className="text-black/60 text-[10.5px] font-black uppercase mb-0.5" style={OSWALD}>{tr('Depois da liga', 'After the league')}</p>
                    {prat(tr('⚽ Com o seu time', '⚽ With your team'), todas.filter(([v]) => !convoca(v)))}
                    {prat(tr('📋 Convocando', '📋 Call-up'), todas.filter(([v]) => convoca(v)))}
                    {modoEdit.copa === 'champions' && <p className="text-black/55 text-[10.5px] font-bold mt-1">{tr('⭐ Só Champions: sem a liga — todo mundo cai direto na tabela de 36.', '⭐ Champions only: no league — everyone goes straight into the table of 36.')}</p>}
                    {duplas && <p className="text-black/55 text-[10.5px] font-bold mt-1">{tr('🔒 Só Champions não vale em liga de duplas.', '🔒 Champions only isn\'t available in a duos league.')}</p>}
                  </div>
                })()}
                <div className="rounded-xl border-2 border-black px-2.5 py-2 text-[11.5px] font-bold leading-snug" style={{ background: '#FFF3C4' }}>
                  {tr((nbaSala ? '🏆 Fica tudo: troféus, ranking, campeões e cestinhas da liga. Vale a partir da próxima temporada.' : '🏆 Fica tudo: troféus, ranking, campeões e artilheiros da liga. Vale a partir da próxima temporada.'), '🏆 Everything stays: trophies, ranking, champions and top scorers. It applies from the next season.')}
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button onClick={() => setModoEdit(null)} className="border-2 border-black rounded-xl py-2 font-black text-[12px] uppercase bg-white text-black" style={OSWALD}>{tr('Cancelar', 'Cancel')}</button>
                  <button onClick={() => void salvaModoLiga()} disabled={loading} className="border-2 border-black rounded-xl py-2 font-black text-[12px] uppercase text-black" style={{ ...OSWALD, background: GOLD, boxShadow: `2px 2px 0 ${INK}` }}>{tr('✅ Salvar', '✅ Save')}</button>
                </div>
              </div>
            )}
            {!mandaNaLiga && <p className="text-black/55 text-[10.5px] font-bold mt-1.5">{tr('Quem escolhe o modo é o dono da liga.', 'The league owner picks the mode.')}</p>}
            </div>
          </div>
        )
      })()}

      {/* na sala ⚡ RÁPIDA o convite continua exatamente onde sempre esteve — lá o
          código já basta e a tela é curta. Só a LIGA move a caixa pro topo. */}
      {!ehLigaSala && !salasEspera && caixaConvite}

      {/* 🌍 COPA DO MUNDO ONLINE: a faixa, a escolha da seleção e o painel de
          quem já convocou. Nada disto encosta no leilão — a sala segue parada
          em `waiting` e a Copa é uma tela por cima. */}
      {ehMundoSala && <FaixaCopa />}
      {ehMundoSala && user && (
        <EscolhaSelecao roomId={room.id} meuUid={user.id} minha={minhaCopa}
          pegasPorOutros={copaPegasPorOutros} aoEscolher={() => { void fetchPlayers(room.id) }} />
      )}
      {ehMundoSala && (
        <PainelDaCopa prontos={copaProntos} total={players.length} souDono={isHost}
          abrindo={copaAbrindo} aoAbrir={() => { void abrirCopa() }} />
      )}
      {ehMundoSala && <EstanteDaCopa roomId={room.id} versao={copaEstanteVer} />}
      {ehMundoSala && !!copaErro && (
        <p className="text-[11.5px] font-black text-center leading-snug mb-2" style={{ color: '#FFD9D2' }}>{copaErro}</p>
      )}
      {ehMundoSala && copaFicha && !copaAberta && (
        <button onClick={() => setCopaAberta(true)}
          className="w-full border-[3px] border-black rounded-xl py-2.5 font-black text-sm mb-2.5 active:translate-y-0.5"
          style={{ background: GOLD, color: INK, boxShadow: `4px 4px 0 ${INK}`, ...OSWALD }}>
          {tr('🌍 VOLTAR PRA COPA', '🌍 BACK TO THE CUP')}
        </button>
      )}
      {ehMundoSala && copaFicha && (copaAberta || privateOnline) && (
        <CopaDaSala ficha={copaFicha} roomId={room.id} meuUid={user?.id} souDono={isHost} visible={copaAberta} salaPropria
          aoCampeao={(nome, pais) => {
            // 🏆 um grava, todos leem: o DONO escreve o troféu na estante da sala
            // (é ele que o banco deixa editar depois) e a lista relê pra todo mundo.
            if (isHost) void gravaCampeaoDaCopa(room.id, copaFicha, nome, pais, copaProntos.map(p => p.nome)).then(() => setCopaEstanteVer(v => v + 1))
            else setTimeout(() => setCopaEstanteVer(v => v + 1), 2500)
          }}
          aoFechar={() => setCopaAberta(false)} />
      )}

      {/* 🃏 BAFO NOVO (21/11): as REGRAS em cima; quando o dono começa, vira a convocação de 120 s na tela de todo mundo */}
      {room.game_state?.mode === 'elenco' && user && room.host_id !== user.id && <BafoFicaForaQuemNaoVotou roomId={room.id} onSair={() => void leaveRoom()} />}
      {room.game_state?.mode === 'elenco' && user && (
        <div className="mb-3">
          <BafoSala roomId={room.id} meuUid={user.id} donoUid={room.host_id} players={players} valendo={!room.game_state?.bafoSemCarta}
            onLargar={async sq => { bafoSquadsRef.current = sq; bafoLargouRef.current = false; await startOnline(); return bafoLargouRef.current }} />
        </div>
      )}

      <OwnerSlot name="wait-people"><div className="online-attendance border-[3px] border-black rounded-2xl p-4 bg-[#F4ECD6]" style={{ boxShadow: `4px 4px 0 ${INK}` }}>
        <p className="text-black/60 text-[11px] font-black uppercase tracking-widest mb-3">
          {duplasOn ? `${tr('Times', 'Teams')} (${donos.length}/20) · ${players.length} ${players.length === 1 ? tr('pessoa', 'person') : tr('pessoas', 'people')}` : `${tr('Técnicos', 'Managers')} (${players.length}/${room.max_players})`}
        </p>
        {perfilUid && <PerfilPublico uid={perfilUid} onClose={() => setPerfilUid(null)} />}
        {/* 🗂️ visual novo: técnicos em DUAS colunas (fora de duplas e do Bafo, que têm linha própria) */}
        <div className={salasEspera && !duplasOn && !elencoOn ? 'grid grid-cols-2 gap-x-2 gap-y-2.5 salas-tec-grade' : 'space-y-2'}>
          {donos.map(p => {
            const par = duplasOn ? parceiroDe(p.user_id) : undefined
            const souEu = p.user_id === user?.id
            // 🤝 PEDIDO (09/08): quem, se alguém, mandou pedido pra ENTRAR na vaga
            // de `p`. `dupla_request_to` mora na linha de QUEM PEDIU, então acho
            // procurando quem aponta pra `p.user_id`.
            const pedidoPara = players.find(x => x.dupla_request_to === p.user_id)
            const euPediParaEla = pedidoPara?.user_id === user?.id
            // 🌍 PADRÃO ABERTO (pedido do Diego): a vaga nasce livre pra qualquer
            // um da sala — só o 🔒 cadeado fecha, ou já ter um pedido chegando nela
            // (não deixa dois pedidos brigando pela mesma pessoa). Posso pedir se eu
            // mesmo ainda não estou em dupla nem tenho outro pedido em aberto.
            const livreProMim = duplasOn && !par && !souEu && p.dupla_seek !== 'privada' && (!pedidoPara || euPediParaEla)
            const posso = livreProMim && !souParceiro && !parceiroDe(user?.id ?? '') && !meuRow?.dupla_request_to
            // 🎨 cor do NOME (não só a bolinha do avatar — pedido do Diego 17/08):
            // só pinta o texto quando tem um selo de verdade no nome (👑⭐💎🟢);
            // sem selo, o nome continua preto igual sempre foi — não muda a cara
            // de ninguém que não tem tier.
            const pk = perkFromName(p.manager_name)
            // 👑 dono de batismo: linha DOURADA, escudo no lugar da bolinha e a mascote
            // pulando na ponta (fora do modo duplas, que tem a linha própria dele)
            const gala = !duplasOn && getSport() !== 'basquete' ? (galaDaConta?.mapa.get(p.user_id) ?? null) : null // 📧 pela CONTA, nunca pelo nome
            return (<PodioMoldura key={p.user_id} pos={posPodio(p.user_id)}>{/* 🏆 top 3 da semana: moldura de metal POR FORA (15/10) — pela CONTA desde 19/10 */}
            <div className={duplasOn ? 'rounded-xl border-2 border-black/15 p-2' : gala ? 'gala-linha' : salasEspera && !elencoOn ? 'rounded-xl border-2 border-black px-1.5 py-1.5 bg-white h-full' : ''} style={duplasOn ? { background: '#fff' } : undefined}>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1" style={gala ? { position: 'relative', zIndex: 1 } : undefined}>
                {gala ? <GalaEscudoBotao clube={gala} souEu={souEu} /> : (() => { const pkAv = pk ?? APOIO_PERKS.bege; const bolinha = (
                  <div className="w-8 h-8 rounded-full border-2 border-black flex items-center justify-center text-sm font-black"
                    style={{ background: pkAv.grad, position: 'relative', overflow: 'hidden', color: '#0C0C0C' }}>
                    <span style={{ position: 'relative', zIndex: 2 }}>{stripEmoji(p.manager_name).trim()[0]?.toUpperCase()}</span>
                    {pkAv.holo > 0 && <ApoioSheen holo={pkAv.holo} dur={2.6} />}
                  </div>
                ); return getSport() === 'basquete' ? bolinha : <PresidenteDaConta uid={p.user_id} size={40} reserva={bolinha} /> /* 🧑‍💼 16/10: a PESSOA = o presidente dela (Craque+); sem boneco, a bolinha de sempre */ })()}
                <div className="flex-1 min-w-[72px] flex flex-col items-start">{/* 📱 05/12: largura mínima + linha que quebra — no celular o selo DONO caía em cima do nome */}{/* ⚔️ 21/10: o selo do clã vai na linha de BAIXO do nome (sem tirar nada do lugar) */}
                {amigosOn && !duplasOn && contaValida(p.user_id)
                  ? <button onClick={() => setPerfilUid(p.user_id)} className="font-black text-black text-sm text-left underline decoration-dotted underline-offset-2" style={pk && !gala ? { color: ownerAccount ? ({ouro:'#85620d',prata:'#58616f',roxo:'#6b30a0',verde:'#236e40',bege:'#6b6048'} as const)[pk.tier] : pk.solid } : undefined}>{meuRival?.uid === p.user_id && <span title={tr('Seu rival', 'Your rival')} className="no-underline">🔥 </span>}<NomeComFake nome={p.manager_name} /></button>/* 👥 toque no nome = perfil (adicionar amigo) */
                  : <span className="font-black text-black text-sm" style={pk && !gala ? { color: ownerAccount ? ({ouro:'#85620d',prata:'#58616f',roxo:'#6b30a0',verde:'#236e40',bege:'#6b6048'} as const)[pk.tier] : pk.solid } : undefined}>{duplasOn && par ? (p.dupla_name || nomeAutoDupla(p.manager_name, par.manager_name)) : <NomeComFake nome={p.manager_name} />}</span>}
                  <SeloCla uid={p.user_id} />
                </div>
                {gala && <GalaMascoteMini clube={gala} />}
                {duplasOn && <span className="text-[10px] font-black uppercase border border-black px-2 py-0.5 rounded-full" style={{ background: par ? GREEN : '#e6dcbf', color: par ? '#fff' : 'rgba(0,0,0,.6)' }}>{par ? '2/2 ✅' : '1/2'}</span>}
                {/* 🃏 BAFO: o estado de cada um, na lista — o host bate o olho e sabe
                    quem é demora e quem é problema. Três estados só, sem meio-termo. */}
                {room.game_state?.mode === 'elenco' && (
                  <span className="text-[9.5px] font-black uppercase border-2 border-black rounded-full px-2 py-0.5 whitespace-nowrap"
                    style={bafoApto(p) ? { background: GREEN, color: '#fff' } : { background: '#FFD9CE', color: '#8E2A1B' }}>
                    {/* 🙈 21/11 (Diego): NUNCA o número de cartas de cada um — quem vê que o outro tem muita (ou pouca) sai da sala */}
                    {p.bafo ? (bafoApto(p) ? (p.bafo.pronto && bafoConvocando ? tr('✅ pronto', '✅ ready') : tr('✅ apto', '✅ eligible')) : tr('🔒 só assiste', '🔒 watching')) : tr('⏳ conferindo', '⏳ checking')}
                  </span>
                )}
                {ligaViceOn && room.game_state?.mode === 'liga' && room.liga_dono ? (<>
                  {/* ⭐ vice da liga (19/10): 👑 DONO e ⭐ VICE no lugar do HOST; só o dono marca/tira */}
                  {p.user_id === room.liga_dono && <span className="text-[10px] font-black uppercase bg-yellow-400 border border-black px-2 py-0.5 rounded-full">👑 {tr('DONO', 'OWNER')}</span>}
                  {p.user_id === room.liga_vice && <span className="text-[10px] font-black uppercase border border-black px-2 py-0.5 rounded-full text-white" style={{ background: '#7C3AED' }}>⭐ VICE</span>}
                  {mandaNaLiga && p.user_id !== room.liga_dono && (p.user_id === room.liga_vice
                    ? <button onClick={() => void marcarVice(null)} className="shrink-0 text-[10px] font-black uppercase border-2 border-black rounded-lg px-2 py-0.5 bg-white active:translate-y-0.5" style={OSWALD}>{tr('Tirar vice', 'Remove vice')}</button>
                    : <button onClick={() => void marcarVice(p.user_id)} className="shrink-0 text-[10px] font-black uppercase border-2 border-black rounded-lg px-2 py-0.5 text-white active:translate-y-0.5" style={{ background: '#7C3AED', boxShadow: '2px 2px 0 #000', ...OSWALD }}>⭐ {tr('Fazer vice', 'Make vice')}</button>)}
                </>) : p.user_id === room.host_id && <span className="text-[10px] font-black uppercase bg-yellow-400 border border-black px-2 py-0.5 rounded-full shrink-0">{(room.game_state?.mode as string | undefined) === 'carreira2' ? tr('👑 DONO', '👑 OWNER') : salasEspera && !duplasOn ? '👑' : 'HOST'}</span>}
                {isHost && p.user_id !== user?.id && p.user_id !== room.liga_dono && (
                  <button onClick={() => kickFromRoom(p)} aria-label={`${tr('Remover', 'Remove')} ${p.manager_name}`}
                    className="shrink-0 w-6 h-6 rounded-full border border-black/20 text-black/40 font-black text-xs leading-none active:opacity-60"
                    style={{ background: '#fff' }}>✕</button>
                )}
              </div>
              {/* 🤝 linha do PARCEIRO — mesmo time, embaixo do dono */}
              {par && (
                <div className="flex items-center gap-3 mt-1.5 pl-3" style={{ borderLeft: `3px solid ${GREEN}` }}>
                  <span className="text-sm">🤝</span>
                  <span className="font-black text-black/75 text-[13px] flex-1">{stripEmoji(p.manager_name).trim()} <span className="text-black/35">+</span> {par.manager_name}</span>
                  {(par.user_id === user?.id || p.user_id === user?.id) && (
                    <button onClick={() => desfazerDupla(p.user_id, par.user_id)} className="text-[10px] font-black uppercase underline text-black/45 active:opacity-60">
                      {par.user_id === user?.id ? tr('Sair da dupla', 'Leave the duo') : tr('Desfazer a dupla', 'Undo the duo')}
                    </button>
                  )}
                </div>
              )}
              {/* 🏷️ NOME DO TIME DA DUPLA — o time é dos dois, então precisa de um
                  nome dos dois. Vazio = "Fulano | Beltrano" automático. */}
              {par && (p.user_id === user?.id || par.user_id === user?.id) && (
                <div className="mt-2 pt-2" style={{ borderTop: '2px solid rgba(0,0,0,.1)' }}>
                  <p className="text-black/60 text-[10.5px] font-black uppercase tracking-wide mb-1" style={OSWALD}>{tr('🏷️ Nome do time de vocês', '🏷️ Your team\'s name')}</p>
                  <input
                    defaultValue={p.dupla_name ?? ''}
                    placeholder={nomeAutoDupla(p.manager_name, par.manager_name)}
                    maxLength={24}
                    onBlur={e => { if ((e.target.value ?? '') !== (p.dupla_name ?? '')) salvarNomeDupla(p.user_id, e.target.value) }}
                    onKeyDown={e => { if (e.key === 'Enter') (e.target as HTMLInputElement).blur() }}
                    className="w-full border-2 border-black rounded-xl px-2.5 py-1.5 font-black text-[13px] bg-white text-black"
                    style={OSWALD} />
                  <p className="text-black/45 text-[10.5px] font-bold leading-snug mt-1">
                    {p.dupla_name
                      ? tr('É esse nome que vai aparecer na tabela e no placar. Qualquer um dos dois pode mudar.', 'This is the name that shows in the table and on the scoreboard. Either of you can change it.')
                      : getLang() === 'en' ? `Left blank, the team is called "${nomeAutoDupla(p.manager_name, par.manager_name)}". Either of you can pick another.` : `Deixando em branco, o time se chama "${nomeAutoDupla(p.manager_name, par.manager_name)}". Qualquer um dos dois pode escolher outro.`}
                  </p>
                </div>
              )}
              {/* ✋ DIVIDIR AS POSIÇÕES — só aparece pra quem É da dupla */}
              {par && (p.user_id === user?.id || par.user_id === user?.id) && (() => {
                const cats = (p.dupla_categories ?? {}) as Partial<Record<DuplaCat, string>>
                const meu = (c: DuplaCat) => cats[c] === user?.id
                const doOutro = (c: DuplaCat) => !!cats[c] && cats[c] !== user?.id
                const minhas = DUPLA_CATS.filter(meu).length
                const nomeDoOutro = stripEmoji(user?.id === p.user_id ? par.manager_name : p.manager_name).trim()
                const fechou = DUPLA_CATS.every(c => !!cats[c])
                return (
                  <div className="mt-2 pt-2" style={{ borderTop: '2px solid rgba(0,0,0,.1)' }}>
                    <p className="text-black/60 text-[10.5px] font-black uppercase tracking-wide mb-1.5" style={OSWALD}>
                      {tr('✋ Quem cuida de quê', '✋ Who handles what')} {fechou ? tr('· dividido ✅', '· split ✅') : `· ${tr('suas', 'yours')} ${minhas}/3`}
                    </p>
                    <div className="grid grid-cols-3 gap-1.5">
                      {DUPLA_CATS.map(c => (
                        <button key={c} onClick={() => tocarCategoria(p, c)} disabled={doOutro(c)}
                          className="border-2 border-black rounded-lg py-1.5 px-1 font-black text-[10.5px] leading-tight active:translate-y-0.5"
                          style={{
                            ...OSWALD,
                            background: meu(c) ? GREEN : doOutro(c) ? '#e6dcbf' : '#fff',
                            color: meu(c) ? '#fff' : doOutro(c) ? 'rgba(0,0,0,.45)' : '#000',
                            cursor: doOutro(c) ? 'default' : 'pointer',
                          }}>
                          <span style={{ fontSize: 13 }}>{nbaSala ? DUPLA_BB_ICON[c] : DUPLA_CAT_ICON[c]}</span><br />{!nbaSala ? DUPLA_CAT_LABEL[c] : c === 'MONTE' ? tr('Monte (sobras)', 'Pile (leftovers)') : `${POS_LABELS.basquete[c].tag} · ${tr(POS_LABELS.basquete[c].singular.pt, POS_LABELS.basquete[c].singular.en)}`}
                        </button>
                      ))}
                    </div>
                    <p className="text-black/45 text-[10.5px] font-bold leading-snug mt-1.5">
                      {fechou
                        ? (getLang() === 'en' ? `All split: green is yours, the rest is ${nomeDoOutro}'s. At the auction, only whoever runs the position bids.` : `Tudo dividido: o verde é seu, o resto é do ${nomeDoOutro}. Na hora do leilão, só quem manda na posição dá o lance.`)
                        : (getLang() === 'en' ? `Tap 3 positions. The other 3 go automatically to ${nomeDoOutro} — and if you don't choose, the game splits them on its own at kick-off.` : `Toque em 3 posições. As outras 3 ficam automático com o ${nomeDoOutro} — e se vocês não escolherem, o jogo divide sozinho na hora de começar.`)}
                    </p>
                    {/* 🏳️ QUEM CONVOCA — só em sala com convocação (Copa do Mundo ou copa regional depois da liga) */}
                    {(() => {
                      const gsC = room?.game_state as (GS & { regionalNaLiga?: string }) | undefined
                      if (!gsC?.mundoNaLiga && !gsC?.regionalNaLiga) return null
                      const conv = (p.dupla_categories as Record<string, string> | null | undefined)?.[DUPLA_CONVOCA] ?? p.user_id
                      const nomeDe = (r: RoomPlayer) => stripEmoji(r.manager_name).trim()
                      return (
                        <div className="mt-2.5 pt-2" style={{ borderTop: '2px dashed rgba(0,0,0,.12)' }}>
                          <p className="text-black/60 text-[10.5px] font-black uppercase tracking-wide mb-1.5" style={OSWALD}>{tr('🏳️ Quem escolhe o clube e convoca', '🏳️ Who picks the club and calls up')}</p>
                          <div className="grid grid-cols-2 gap-1.5">
                            {[p, par].map(r => {
                              const marcado = conv === r.user_id
                              return (
                                <button key={r.user_id} onClick={() => tocarConvoca(p, r.user_id)}
                                  className="border-2 border-black rounded-lg py-1.5 px-1 font-black text-[11.5px] leading-tight active:translate-y-0.5"
                                  style={{ ...OSWALD, background: marcado ? GREEN : '#fff', color: marcado ? '#fff' : '#000' }}>
                                  {r.user_id === user?.id ? tr('🙋 EU', '🙋 ME') : tr('🤝 PARCEIRO', '🤝 PARTNER')}<br /><span style={{ fontSize: 10, opacity: 0.8 }}>{nomeDe(r)}</span>
                                </button>
                              )
                            })}
                          </div>
                          <p className="text-black/45 text-[10.5px] font-bold leading-snug mt-1.5">
                            {getLang() === 'en' ? `In the World Cup / regional cup only ONE picks the club and calls up the 11 — the other watches live. Nobody chose = ${nomeDe(p)} calls up.` : `Na Copa do Mundo / copa regional só UM escolhe o clube e convoca os 11 — o outro assiste. Ninguém marcou = ${nomeDe(p)} convoca.`}
                          </p>
                        </div>
                      )
                    })()}
                  </div>
                )
              })()}
              {/* 🤝 TIME SEM PARCEIRO — o que EU vejo depende de ser meu ou não,
                  e de ter (ou não) um pedido rolando nessa vaga */}
              {duplasOn && !par && (
                <div className="mt-1.5 pl-3" style={{ borderLeft: '3px dashed rgba(0,0,0,.25)' }}>
                  {/* time de OUTRA pessoa */}
                  {!souEu && (
                    euPediParaEla ? (
                      <div className="flex items-center justify-between gap-2 py-1">
                        <p className="text-black/55 text-[11.5px] font-black" style={OSWALD}>{tr('⏳ Pedido enviado — esperando', '⏳ Request sent — waiting for')} {stripEmoji(p.manager_name).trim()} {tr('responder…', 'to answer…')}</p>
                        <button onClick={cancelarPedido} className="text-[10px] font-black uppercase underline text-black/45 active:opacity-60 shrink-0">{tr('Cancelar', 'Cancel')}</button>
                      </div>
                    ) : posso ? (
                      <button onClick={() => pedirDupla(p)}
                        className="w-full border-2 border-black rounded-xl py-2 font-black text-[12px] active:translate-y-0.5"
                        style={{ background: GOLD, color: '#000', ...OSWALD }}>
                        {tr('🤝 Pedir pra jogar junto com', '🤝 Ask to team up with')} {stripEmoji(p.manager_name).trim()}
                      </button>
                    ) : (
                      <p className="text-black/45 text-[11.5px] font-bold py-1">
                        {p.dupla_seek === 'privada' ? tr('🔒 Guardando a vaga pra um amigo', '🔒 Saving the spot for a friend')
                          : pedidoPara ? `⏳ ${stripEmoji(pedidoPara.manager_name).trim()} ${tr('já mandou um pedido — aguardando resposta', 'already sent a request — waiting for an answer')}`
                          : meuRow?.dupla_request_to ? tr('⏳ Você já tem um pedido em aberto com outra pessoa', '⏳ You already have a pending request with someone else')
                          : tr('🤝 Já está em dupla', '🤝 Already in a duo')}
                      </p>
                    )
                  )}
                  {/* MEU time: se chegou pedido de alguém, primeiro isso — senão o
                      cadeado de sempre. Jogar sozinho não existe: a sala é de duplas. */}
                  {souEu && (pedidoPara ? (
                    <div className="rounded-xl border-2 border-black p-2.5" style={{ background: '#FFF7DE' }}>
                      <p className="font-black text-[12.5px] text-black" style={OSWALD}>🤝 {stripEmoji(pedidoPara.manager_name).trim()} {tr('quer jogar de dupla com você!', 'wants to team up with you!')}</p>
                      <div className="flex gap-2 mt-2">
                        <button onClick={() => responderPedido(pedidoPara.user_id, true)}
                          className="flex-1 border-2 border-black rounded-lg py-1.5 font-black text-[11.5px] active:translate-y-0.5" style={{ background: GREEN, color: '#fff', ...OSWALD }}>{tr('✅ Aceitar', '✅ Accept')}</button>
                        <button onClick={() => responderPedido(pedidoPara.user_id, false)}
                          className="flex-1 border-2 border-black rounded-lg py-1.5 font-black text-[11.5px] active:translate-y-0.5" style={{ background: '#fff', color: '#000', ...OSWALD }}>{tr('✕ Recusar', '✕ Decline')}</button>
                      </div>
                    </div>
                  ) : (<>
                    <p className="text-black/55 text-[11.5px] font-black py-0.5" style={OSWALD}>
                      {p.dupla_seek === 'privada' ? tr('🔒 CADEADO — guardando a vaga pro seu amigo', '🔒 LOCKED — saving the spot for your friend') : tr('🌍 QUALQUER UM PODE TE PEDIR PRA JOGAR JUNTO', '🌍 ANYONE CAN ASK TO TEAM UP WITH YOU')}
                    </p>
                    <p className="text-black/40 text-[10.5px] font-bold leading-snug mb-1">
                      {p.dupla_seek === 'privada'
                        ? tr('Ninguém de fora consegue te pedir. Mande o link pro seu amigo — quando ele chegar, tire o cadeado pra ele poder pedir.', 'Nobody from outside can ask you. Send the link to your friend — when they arrive, unlock so they can ask.')
                        : tr('Quem estiver na sala pode te chamar — você decide aceitar ou não. Corre atrás de um parceiro: o pregão abre assim que 2 duplas fecharem.', 'Anyone in the room can call you — you decide whether to accept. Go find a partner: the auction opens as soon as 2 duos are complete.')}
                    </p>
                    <button onClick={() => procurarParceiro(p.dupla_seek === 'privada' ? null : 'privada')}
                      className="w-full border-2 border-black rounded-xl py-1.5 font-black text-[11px] active:translate-y-0.5"
                      style={{ background: '#fff', color: '#000', ...OSWALD }}>
                      {p.dupla_seek === 'privada' ? tr('🌍 Tirar o cadeado (deixar qualquer um te pedir)', '🌍 Unlock (let anyone ask you)') : tr('🔒 Pôr cadeado (guardar pro meu amigo)', '🔒 Lock (save it for my friend)')}
                    </button>
                  </>))}
                </div>
              )}
            </div></PodioMoldura>
            )
          })}
          {salasEspera && !duplasOn && !elencoOn && players.length < room.max_players && (
            <div className="rounded-xl border-2 border-dashed flex items-center justify-center text-[12px] font-black py-2" style={{ borderColor: 'rgba(0,0,0,.3)', color: 'rgba(0,0,0,.45)' }}>
              + {room.max_players - players.length} {room.max_players - players.length === 1 ? tr('vaga livre', 'free spot') : tr('vagas livres', 'free spots')}
            </div>
          )}
          {players.length < 2 && <p className="col-span-2 text-black/40 text-xs italic mt-1">{tr('Aguardando mais técnicos…', 'Waiting for more managers…')}</p>}
          {ligaViceOn && room.game_state?.mode === 'liga' && mandaNaLiga && (
            <p className="col-span-2 text-black/55 text-[11px] font-bold leading-snug mt-2 pt-2" style={{ borderTop: '2px solid rgba(0,0,0,.1)' }}>
              {tr('⭐ Vice = quem toca a liga no dia em que você não vier. Só UM por vez. Quando você voltar, o comando é seu de novo.', '⭐ Vice = who runs the league on a day you don\'t show up. Only ONE at a time. When you\'re back, command is yours again.')}
            </p>
          )}
          {viceErro && <p className="text-[11.5px] font-black mt-2" style={{ color: '#B23B2E' }}>{viceErro}</p>}
          {duplasOn && (
            <p className="text-black/45 text-[11px] font-bold leading-snug mt-2 pt-2" style={{ borderTop: '2px solid rgba(0,0,0,.1)' }}>
              {tr('🤝 Aqui se joga de dois: um cuida de 3 posições, o outro das outras 3. Qualquer um da sala pode entrar no seu time; se quiser guardar a vaga pro seu amigo, é só pôr o 🔒 cadeado. O pregão abre com 2 duplas fechadas — então corre atrás do seu parceiro antes.', '🤝 Here you play in pairs: one handles 3 positions, the other the other 3. Anyone in the room can join your team; to save the spot for your friend, just put the 🔒 lock on. The auction opens with 2 complete duos — so find your partner first.')}
            </p>
          )}
        </div>
      </div></OwnerSlot>

      {/* 🔕 QUANDO O CHAT ESTÁ DESLIGADO, A SALA TEM QUE DIZER (29/08). O próprio
          Diego caiu nisto: entrou numa sala com o chat desligado pelo host e achou
          que o jogo tinha quebrado — *"sumiu chat, sumiu emojis, áudio e etc,
          entendi nada"*. É que a zoeira e o chat são a MESMA coisa, então desligar
          um leva os dois, e a tela não explicava nada. Silêncio sem motivo parece
          bug; com a linha, é escolha do host e todo mundo entende. */}
      {chatOff && (
        <p className="text-white/35 text-[11px] font-bold text-center leading-snug">
          {getLang() === 'en' ? <>🔕 The host created this room <b className="text-white/55">without chat</b> — that's why there is no conversation or banter reactions here.</> : <>🔕 O host criou esta sala <b className="text-white/55">sem chat</b> — por isso não tem conversa nem as reações de zoeira aqui.</>}
        </p>
      )}
      {/* Zoeira da sala de espera: frases prontas que caem no CHAT da sala (o
          mesmo do leilão — as mensagens ficam, não somem). Tocar numa frase já
          abre a gaveta do chat pra você ver ela cair. */}
      {!chatOff && (() => {
        const carreira = room.game_state?.mode === 'carreira'
        const hostName = players.find(p => p.player_index === 0)?.manager_name ?? 'host'
        const abrir = carreira || ehCo2Sala ? tr('começa logo a carreira!', 'start the career already!') : tr('abre o pregão!', 'open the auction!')
        const jabs = isHost
          ? [
              { ic: '😏', tx: tr('Calma que já vai começar…', 'Easy, it\'s about to start…') },
              { ic: '📣', tx: tr('Chamando mais gente, segura!', 'Calling more people, hold on!') },
              { ic: '😈', tx: tr('Preparados pra perder?', 'Ready to lose?') },
              { ic: '🍿', tx: tr('Senta que o show vai começar!', 'Sit down, the show is about to start!') },
            ]
          : [
              { ic: '🐢', tx: `${tr('Anda', 'Come on')}, ${hostName}, ${abrir}` },
              { ic: '🔨', tx: `${tr('Solta o martelo', 'Drop the hammer')}, ${hostName}!` },
              { ic: '😴', tx: `${tr('Dormiu', 'Fell asleep')}, ${hostName}?` },
              { ic: '🔥', tx: tr('Tô pronto pra ganhar de todo mundo!', 'I\'m ready to beat everyone!') },
            ]
        return (
          <OwnerSlot name="wait-banter"><div className="online-banter rounded-2xl border-[3px] border-black p-3 bg-[#F4ECD6]" style={{ boxShadow: `4px 4px 0 ${INK}` }}>
            <p className="text-black/60 text-[11px] font-black uppercase tracking-widest mb-2">{tr('😜 Enquanto espera… zoa a galera', '😜 While you wait… tease the crew')}</p>
            <div className={salasEspera ? 'flex gap-2 overflow-x-auto pb-1 [&>button]:shrink-0 [&>button]:whitespace-nowrap' : 'grid grid-cols-2 gap-2'}>
              {jabs.map((j, i) => (
                <button key={i} onClick={() => sendLobbyFloat(j.ic, j.tx)}
                  className="border-2 border-black rounded-xl px-2 py-2 font-black text-[11px] text-left bg-white text-black active:translate-y-0.5" style={OSWALD}>
                  {j.ic} {j.tx}
                </button>
              ))}
            </div>
            {/* 📞🎙️ BUZINA: áudios de meme pra sala TODA. 1 por pessoa a cada 30s
                (contagem compartilhada) e um som por vez na sala. */}
            <div className={salasEspera ? 'mt-2 flex gap-2 overflow-x-auto pb-1 [&>button]:shrink-0 [&>button]:whitespace-nowrap' : 'mt-2 grid grid-cols-2 gap-2'}>
              {([['ligar', '📞', tr('"Posso te ligar agora?"', '"Can I call you now?"')], ['meme2', '🎙️', tr('AQUELE áudio', 'THAT audio')], ['siuu', '🗣️', 'SIIIIUU!'], ['novo5', '🔊', tr('Áudio novo', 'New audio')], ['jacare', '🎖️', 'Dictador'], ['bomdia', '☀️', tr('Bom dia', 'Good morning')]] as [string, string, string][]).map(([k, ic, tx]) => (
                <button key={k} onClick={() => sendSfx(k)} disabled={sfxCoolLeft > 0}
                  className="border-2 border-black rounded-xl px-2 py-2 font-black text-[11px] active:translate-y-0.5"
                  style={{ ...OSWALD, background: sfxCoolLeft > 0 ? '#e4ddc9' : GOLD, color: sfxCoolLeft > 0 ? 'rgba(0,0,0,.45)' : '#000' }}>
                  {sfxCoolLeft > 0 ? `${ic} ${sfxCoolLeft}s…` : `${ic} ${tx} 🔊`}
                </button>
              ))}
            </div>
            {/* 🐊 SOLTA O MASCOTE: só pra quem tem clube batizado; divide o relógio de
                30 s com os áudios (regra do Diego, 25/09). O bicho é o mesmo do leilão. */}
            {mascKey && (
              <button onClick={sendMasc} disabled={mascCoolLeft > 0}
                className="ll-mascot-inline mt-2 w-full border-2 rounded-xl pl-1.5 pr-3 py-1 font-black text-[11px] active:translate-y-0.5 flex items-center justify-center gap-2"
                style={{ ...OSWALD, borderColor: mascCoolLeft > 0 ? '#000' : PURPLE, background: mascCoolLeft > 0 ? '#e4ddc9' : '#fff', color: mascCoolLeft > 0 ? 'rgba(0,0,0,.45)' : '#000', boxShadow: mascCoolLeft > 0 ? 'none' : `2px 2px 0 0 ${INK}` }}>
                <span style={{ opacity: mascCoolLeft > 0 ? .45 : 1 }}><MascoteMini art={MASCOTES[mascKey]} alt={40} /></span>
                {mascCoolLeft > 0 ? `🐾 ${mascCoolLeft}s…` : tr('SOLTA A SUA MASCOTE NA SALA', 'LET YOUR MASCOT LOOSE')}
              </button>
            )}
            <button onClick={() => openLobbyChat(true)}
              className="mt-2 w-full border-2 border-black rounded-xl px-2 py-2 font-black text-[11px] bg-white text-black active:translate-y-0.5 flex items-center justify-center gap-1.5" style={OSWALD}>
              {tr('💬 Abrir chat da sala', '💬 Open room chat')} {lobbyChat.length > 0 && <span className="opacity-60">({lobbyChat.length})</span>}
            </button>
          </div></OwnerSlot>
        )
      })()}
      {/* 🃏 BAFO: o host mandou começar com gente ainda montando. Mesmo padrão da
          votação do fim de jogo: diz QUEM falta e deixa ele escolher esperar ou
          seguir. Quem fica de fora sai da sala — não vira time sorteado. */}
      {/* 🐊 o bicho que alguém soltou atravessa a sala de espera (camada fixa, não atrapalha nada) */}
      {room && <MascoteAtravessa />}
      <GalaEstilo />
      {galaAgora && <EntradaGalaShow key={galaAgora.uid} chave={galaAgora.uid} clube={galaAgora.clube} nome={galaAgora.nome} />}
      {/* 🏆 O PAREDÃO DE TROFÉUS SAIU DAQUI (Diego 23/08). Palavras dele: *"talvez
          então n tenha nada na sala de espera... tb é uma ideia p n confundir"*.
          A mesma informação aparecia em dois lugares com dois nomes e duas caras
          (aqui e no fim do jogo), e nada batia. Agora é UM lugar só, em pílulas
          (🏆 Rank · 🏅 Estante · 📜 Temporadas · ⚙️ Ajustes), e ele aparece assim
          que o PREGÃO ACABA — ver `ligahub.tsx`. Na espera fica só o ⚖️ do dono
          (lá em cima, na faixa verde), porque a regra tem que ser decidida ANTES
          da bola rolar. */}
      {/* 🗂️ visual novo: o botão do dono (e o aviso de quem espera) fica FIXO no pé da tela, sempre à vista */}
      <OwnerSlot name="wait-start"><div className={salasEspera ? 'salas-rodape-fixo' : undefined} style={salasEspera ? { position: 'sticky', bottom: 0, zIndex: 30, background: 'linear-gradient(180deg, rgba(10,8,6,0) 0%, rgba(10,8,6,.92) 22%, #0a0806 100%)', padding: '14px 0 10px', marginTop: -6 } : undefined}>
      {mascKey&&<button type="button" className="ll-mascot-start" onClick={sendMasc} disabled={mascCoolLeft>0}><MascoteMini art={MASCOTES[mascKey]} alt={38}/>{mascCoolLeft>0?`🐾 ${mascCoolLeft}s…`:tr('Soltar o mascote','Release mascot')}</button>}
      {(() => {
        const carreira = room.game_state?.mode === 'carreira'
        const startLabel = carreira ? tr('🌐 Começar Carreira!', '🌐 Start Career!') : elencoOn ? tr('🃏 Começar a convocação!', '🃏 Start the call-up!') : tr('🔨 Abrir o Pregão!', '🔨 Open the Auction!')
        // 🏆 LIGA — decisão do Diego (20/08, opção A): *só o DONO abre o pregão*,
        // igual às salas de hoje. Simples, sem passar coroa pra ninguém. Pra isso
        // não virar novela quando ele atrasa, a tela DIZ o que está acontecendo:
        // se o dono ainda não chegou, todo mundo vê — em vez de ficar olhando um
        // "aguardando…" sem saber o quê.
        const ligaOnSala = room.game_state?.mode === 'liga'
        const donoNaSala = players.some(p => p.user_id === room.host_id)
        const waitMsg = carreira || ehCo2Sala ? tr('Aguardando o dono começar a carreira…', 'Waiting for the owner to start the career…') : elencoOn ? tr('Aguardando o host começar o Bafo…', 'Waiting for the host to start Bafo…')
          : ligaOnSala ? (donoNaSala ? tr('👑 O dono da liga já está aqui — ele abre o pregão quando quiser.', '👑 The league owner is here — they open the auction whenever they want.') : tr('👑 O dono da liga ainda não chegou. Só ele abre o pregão — chame no zap!', '👑 The league owner hasn\'t arrived yet. Only they open the auction — give them a call!'))
          : tr('Aguardando o host abrir o pregão…', 'Waiting for the host to open the auction…')
        const esperaLabel = elencoOn ? (bafoConvocando ? tr('🃏 Convocação rolando…', '🃏 Call-up in progress…') : `${tr('Aguardando…', 'Waiting…')} (${bafoAptos.length}/2 ${tr('aptos', 'eligible')})`) : duplasOn ? tr('Aguardando…', 'Waiting…') : `${tr('Aguardando…', 'Waiting…')} (${players.length}/2 ${tr('mín', 'min')})`
        // 🃏 21/11: no Bafo o botão abre a CONVOCAÇÃO (120 s na tela de todo mundo); quem larga a liga é o fim dela
        const onStart = () => {
          if (!elencoOn) { void startOnline(); return }
          if (!user || bafoConvocando) return
          if (bafoFaltam.length > 0 && !window.confirm(tr(`${bafoFaltam.map(p => stripEmoji(p.manager_name)).join(', ')} ainda não tem cartas pra fechar um time e fica de fora desta partida. Começar assim mesmo?`, `${bafoFaltam.map(p => stripEmoji(p.manager_name)).join(', ')} can't field a team yet and sits this one out. Start anyway?`))) return
          const eu = players.find(p => p.user_id === user.id)?.bafo ?? { v: 2 as const, n: 0, ok: false }
          void supabase.from('room_players').update({ bafo: { ...eu, pronto: false, conv: { t0: Date.now() } } }).eq('room_id', room.id).eq('user_id', user.id).then(() => {}, () => {})
        }
        if (ehMundoSala) return null // 🌍 a Copa tem o botão dela no painel de cima
        // 🏟️ 28/11: sala de espera da CARREIRA ONLINE — o botão é o de começar a carreira (quem está na sala vira clube dela)
        if (ehCo2Sala) {
          if (!isHost) return <p className="text-white/60 text-sm font-bold text-center py-3">{tr('🌐 Aguardando o dono começar a carreira…', '🌐 Waiting for the owner to start the career…')}</p>
          const doisOuMais = players.length >= 2
          return <>
            <Big onClick={() => void comecaCo2Sala()} disabled={!doisOuMais || co2Indo} color={doisOuMais ? GREEN : '#ccc'} fundo={doisOuMais && temaSala ? temaSala.botao : undefined}><span style={{ color: doisOuMais ? (temaSala ? temaSala.botaoTxt : '#fff') : '#000' }}>{!doisOuMais ? tr('⏳ Chame pelo menos 1 amigo', '⏳ Invite at least 1 friend') : co2Indo ? tr('Começando…', 'Starting…') : tr('🌐 Começar a carreira!', '🌐 Start the career!')}</span></Big>
            <p className="text-white/60 text-[11.5px] font-bold text-center leading-snug mt-1.5 px-2">{tr('Quem estiver na sala quando você apertar entra na carreira, com o nome do seu clube. Depois de começar, só com plano e pedido aceito.', 'Whoever is in the room when you press joins the career with their club name. After it starts, only with a plan and an accepted request.')}</p>
            {co2Erro && <p className="text-[11.5px] font-black text-center mt-1" style={{ color: '#FF9A88' }}>{co2Erro}</p>}
          </>
        }
        // ⭐ VICE DA LIGA (19/10): mockup `scripts/mockups/liga-vice.png`
        if (ligaViceOn && ligaOnSala && room.liga_vice && user) {
          const souVice = room.liga_vice === user.id
          const donoPresente = players.some(p => p.user_id === (room.liga_dono ?? room.host_id))
          const vicePresente = players.some(p => p.user_id === room.liga_vice)
          const nomeVice = stripEmoji(players.find(p => p.user_id === room.liga_vice)?.manager_name ?? '').trim() || tr('o vice', 'the vice')
          const viceManda = room.host_id === room.liga_vice
          const faixa = (fundo: string, txt: React.ReactNode) => <div className="rounded-xl border-[3px] border-black px-3 py-2.5 mb-2 text-[13px] font-bold text-black leading-snug" style={{ background: fundo }}>{txt}</div>
          if (souVice && !isHost) {
            if (donoPresente) return <p className="text-white/60 text-sm font-bold text-center py-3">{tr('👑 O dono da liga está aqui — ele abre o pregão. Você é o ⭐ vice: só comanda quando ele não vem.', '👑 The league owner is here — they open the auction. You\'re the ⭐ vice: you only run it when they don\'t show.')}</p>
            return <>
              {faixa('#EDE4FF', tr('⭐ O dono não está na sala. Você é o VICE — pode abrir o pregão e tocar a liga hoje.', '⭐ The owner isn\'t in the room. You\'re the VICE — you can open the auction and run the league today.'))}
              <Big onClick={() => void abrirComoVice()} disabled={!ready} color={ready ? GOLD : '#ccc'}><span style={{ color: '#000' }}>{ready ? tr('⭐ Abrir o pregão como vice', '⭐ Open the auction as vice') : esperaLabel}</span></Big>
              <p className="text-white/55 text-[11.5px] font-bold text-center leading-snug mt-1.5 px-2">{tr('Tudo fica salvo na liga, igual sempre. Se o dono entrar antes do pregão começar, o botão volta pra ele.', 'Everything stays saved in the league, as always. If the owner arrives before the auction starts, the button goes back to them.')}</p>
              {viceErro && <p className="text-[11.5px] font-black text-center mt-1" style={{ color: '#FF9A88' }}>{viceErro}</p>}
            </>
          }
          if (isHost && souVice) return <>
            {faixa('#EDE4FF', tr('⭐ Você está no comando hoje, como vice. Se o dono entrar antes do pregão, o comando volta pra ele.', '⭐ You\'re in command today, as vice. If the owner arrives before the auction, command goes back to them.'))}
            <Big onClick={onStart} disabled={!ready} color={ready ? GREEN : '#ccc'} fundo={ready && temaSala ? temaSala.botao : undefined}><span style={{ color: ready ? (temaSala ? temaSala.botaoTxt : '#fff') : '#000' }}>{ready ? startLabel : esperaLabel}</span></Big>
            {!ready && !!travaMsg && <p className="text-white/60 text-[11.5px] font-bold text-center leading-snug mt-1.5 px-2">{travaMsg}</p>}
          </>
          if (!isHost && !donoPresente) {
            return <>
              {faixa('#FFF3C4', viceManda || vicePresente
                ? (getLang() === 'en' ? <>👑 The owner isn't here today. The ⭐ vice <b>{nomeVice}</b> is in command — wait for them to open the auction.</> : <>👑 O dono não está hoje. Quem comanda é o ⭐ vice <b>{nomeVice}</b> — espera ele abrir o pregão.</>)
                : tr('Sem dono e sem vice na sala: ninguém pode abrir hoje — chama o dono ou o vice no zap.', 'No owner and no vice in the room: nobody can open today — call the owner or the vice.'))}
              <div className="rounded-xl border-[3px] border-black py-3 text-center font-black text-black/50 uppercase" style={{ background: '#D9D0B4', ...OSWALD }}>{tr('⏳ Esperando o vice abrir', '⏳ Waiting for the vice to open')}</div>
            </>
          }
        }
        return isHost
          ? <>
              <Big onClick={onStart} disabled={!ready} color={ready ? GREEN : '#ccc'} fundo={ready && temaSala ? temaSala.botao : undefined}><span style={{ color: ready ? (temaSala ? temaSala.botaoTxt : '#fff') : '#000' }}>{ready ? startLabel : esperaLabel}</span></Big>
              {/* explicação EMBAIXO do botão, no lugar exato — dizendo o porquê e o caminho pra destravar */}
              {!ready && !!travaMsg && <p className="text-white/60 text-[11.5px] font-bold text-center leading-snug mt-1.5 px-2">{travaMsg}</p>}
            </>
          : <p className="text-white/60 text-sm font-bold text-center py-3">{waitMsg}</p>
      })()}
      </div></OwnerSlot>
      {/* 🚪🗑️ SAIR e EXCLUIR juntos, no PÉ DA TELA (Diego 22/08: *"eu acho q além de
          sair da sala deve ter um botão dentro da sala de excluir sala tb não?"*).
          O excluir da liga EXISTIA, mas morava lá em cima, dentro da faixa verde do
          próximo jogo — ninguém procura "apagar" no topo. Os pesos são diferentes de
          propósito: sair é um link discreto (você volta quando quiser), excluir é
          vermelho e chapado (some com tudo, pra todo mundo).
          🚨 E o SAIR passa a dizer a verdade na sala rápida: quando quem sai é o
          DONO, o jogo APAGA a sala inteira — sempre apagou, só que sem avisar
          ninguém. Sala rápida não existe sem dono. Na liga é o contrário: sair não
          apaga nada, por isso o texto muda. */}
      {(() => {
        const ehLiga = room.game_state?.mode === 'liga'
        const souDonoAqui = room.host_id === user?.id
        // ✅ "GUARDAR E SAIR" NA LIGA (Diego 29/08, aprovado: *"guardar e sair tá
        // bom"*). Ele reclamou com razão de o MESMO botão ter dois significados:
        // *"o botão de sair da sala confunde, porque na sala rápida quando qualquer
        // um sai, ele sai de vez"*. Na rápida sair encerra; na liga não acontece
        // nada. Mesmo desenho pra coisas opostas assusta quem tem meses de estante
        // pra perder — e medo de apertar botão é o que faz a pessoa deixar a aba
        // aberta a noite toda.
        const rotuloSair = ehLiga ? tr('✅ Guardar e sair', '✅ Save and leave') : ehCo2Sala ? (souDonoAqui ? tr('🚪 Sair (a carreira fica guardada)', '🚪 Leave (the career is kept)') : tr('🚪 Sair da carreira', '🚪 Leave the career')) : !souDonoAqui ? tr('🚪 Sair da sala', '🚪 Leave the room') : tr('🚪 Sair e encerrar a sala', '🚪 Leave and close the room')
        return (
          <div className={ownerAccount?'ow-native-exit space-y-1.5':'space-y-1.5'}>
            {ehLiga && (isHost || mandaNaLiga) ? (
              <div className="flex gap-2">
                <button onClick={leaveRoom}
                  className="flex-1 rounded-xl py-2 font-black text-[12px] text-white/70 border-2 border-dashed border-white/30 active:opacity-60" style={OSWALD}>
                  {tr('✅ Guardar e sair', '✅ Save and leave')}
                </button>
                {mandaNaLiga && <button onClick={excluirLiga}
                  className="flex-1 rounded-xl py-2 font-black text-[12px] text-white border-2 border-black active:translate-y-0.5" style={{ background: '#C2452F', ...OSWALD }}>
                  {tr('🗑️ Excluir a liga', '🗑️ Delete the league')}
                </button>}
              </div>
            ) : (
              <button onClick={leaveRoom} className="text-white/75 text-[13px] font-black underline w-full text-center active:opacity-60">{rotuloSair}</button>
            )}
            <p className="text-white/40 text-[10.5px] font-bold text-center leading-snug">
              {ehLiga
                ? (isHost
                  ? (getLang() === 'en' ? <>Close the app whenever you like: <b>your league is saved</b>, trophies included, and comes back in 🏆 My leagues. Only <b>🗑️ Delete</b> erases the league and the shelf — for everyone, no way back.</> : <>Pode fechar o app à vontade: <b>sua liga fica guardada</b>, com os troféus, e volta em 🏆 Minhas ligas. Só <b>🗑️ Excluir</b> apaga a liga e a estante — pra todo mundo, sem volta.</>)
                  : <>{tr('Você volta quando quiser — é só o código.', 'Come back whenever you like — all it takes is the code.')}</>)
                : (room.game_state?.mode as string | undefined) === 'carreira2'
                  ? <>{tr('A carreira fica guardada: dá pra voltar por 🌐 Suas carreiras.', 'The career stays saved: come back via 🌐 Your careers.')}</>
                : (souDonoAqui
                  ? (getLang() === 'en' ? <>A quick room <b>doesn't exist without its owner</b>: when you leave, it closes for everyone.</> : <>Sala rápida <b>não existe sem o dono</b>: ao sair, ela é encerrada pra todo mundo.</>)
                  : <>{tr('Você volta quando quiser — é só o código.', 'Come back whenever you like — all it takes is the code.')}</>)}
            </p>
          </div>
        )
      })()}

      {/* 💬 CHAT DA SALA DE ESPERA — igual ao do leilão: botãozinho flutuante que
          abre uma gaveta com as mensagens (que FICAM), a caixa de digitar e o
          crachá de não-lidas. Só aparece se o host deixou o chat ligado. */}
      {!chatOff && <LobbyChatDock
        open={lobbyChatOpen} setOpen={openLobbyChat} unread={lobbyUnread}
        msgs={lobbyChat} myUid={user?.id} listRef={lobbyListRef} onSend={sendLobbyChat}
        privateChat={ownerAccount} roomId={room.id} roomName={room.game_state?.roomName} people={players.length} />}

      {/* 🎈 CAMADA FLUTUANTE: as reações da zoeira sobem e somem POR CIMA de tudo —
          inclusive do chat aberto (z acima da gaveta). Não entra no chat. */}
      {lobbyFloats.length > 0 && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 100000, pointerEvents: 'none', overflow: 'hidden' }}>
          <style>{'@keyframes lobbyRise{0%{opacity:0;transform:translate(-50%,20px) scale(.7)}14%{opacity:1;transform:translate(-50%,0) scale(1)}72%{opacity:1}100%{opacity:0;transform:translate(-50%,-190px) scale(1)}}'}</style>
          {lobbyFloats.map(f => (
            <div key={f.id} style={{ position: 'absolute', left: `${f.x}%`, bottom: '24%', transform: 'translateX(-50%)', animation: 'lobbyRise 3s ease-out forwards', display: 'flex', alignItems: 'center', gap: 6, background: '#fff', border: `2px solid ${INK}`, borderRadius: 999, padding: '5px 11px', boxShadow: `2px 2px 0 0 ${INK}`, maxWidth: '82vw' }}>
              <span style={{ fontSize: 20, lineHeight: 1, flexShrink: 0 }}>{f.emoji}</span>
              <span style={{ ...OSWALD, fontWeight: 900, fontSize: 12, color: INK, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}><span style={{ color: chatColor(f.name) }}>{f.name}:</span> {f.text}</span>
            </div>
          ))}
        </div>
      )}

      {/* 👑 BANNER: o host saiu → a sala acabou. Aperta OK e volta pro menu das salas. */}
      {hostLeft && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 100001, background: 'rgba(0,0,0,.62)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 18 }}>
          <div style={{ background: '#F4ECD6', border: `3px solid ${INK}`, borderRadius: 18, boxShadow: `6px 6px 0 0 ${INK}`, maxWidth: 380, width: '100%', padding: 20, textAlign: 'center' }}>
            <div style={{ fontSize: 42, lineHeight: 1 }}>👑🚪</div>
            <p style={{ ...OSWALD, fontWeight: 900, fontSize: 20, color: INK, marginTop: 8 }}>{tr('O host saiu da sala', 'The host left the room')}</p>
            <p style={{ fontWeight: 700, fontSize: 13, color: 'rgba(0,0,0,.65)', marginTop: 6, lineHeight: 1.4 }}>{tr('A sala foi encerrada — sem o host ninguém abre o pregão. Você volta pro menu das salas.', 'The room was closed — without the host nobody opens the auction. You go back to the rooms menu.')}</p>
            <button onClick={() => { setHostLeft(false); clearSavedRoom(); setRoom(null); setPlayers([]); setTab('open'); setPhase('menu') }}
              style={{ ...OSWALD, fontWeight: 900, fontSize: 15, background: GREEN, color: '#fff', border: `3px solid ${INK}`, borderRadius: 12, boxShadow: `3px 3px 0 0 ${INK}`, padding: '11px 0', width: '100%', marginTop: 16, cursor: 'pointer' }}>
              {tr('OK, voltar pras salas', 'OK, back to rooms')}
            </button>
          </div>
        </div>
      )}
    </>)
  }
  // 🛟 fallback (nunca mais tela preta): "waiting" sem sala, ou qualquer estado
  // inesperado. Mostra saída em vez de renderizar vazio.
  return wrap(<>
    <div className="text-center space-y-3">
      <div className="text-5xl">⏳</div>
      <p className="font-black text-lg text-white" style={OSWALD}>{tr('Carregando a sala…', 'Loading the room…')}</p>
      <p className="text-white/60 text-sm font-bold">{tr('Se demorar, a sala pode ter sido encerrada pelo host.', 'If it takes long, the host may have closed the room.')}</p>
      <button onClick={() => { clearSavedRoom(); setPhase('menu') }} className="w-full rounded-xl border-[3px] border-black py-3 font-black" style={{ background: GOLD, color: '#000', ...OSWALD }}>{tr('🏠 Voltar pras salas', '🏠 Back to rooms')}</button>
      <button onClick={() => dispatch({ type: 'GO_LOBBY' })} className="text-white/40 text-sm underline w-full">{tr('Sair pro início', 'Back to start')}</button>
    </div>
  </>)
}


// 🕐 03/11 (mockup scripts/mockups/conta-nova-24h.png; Diego: "só pra quem joga no mesmo celular e faz nova conta"). Conta nova
// REPETIDA no mesmo aparelho espera 24 h pra criar sala grátis; entrar em sala é sempre livre; dá pra antecipar com 3 salas extras
// (R$ 4,90) ou ⭐ Craque Salas (R$ 9,90/mês). Quem decide é o banco (gatilho `esc_sala_por_dia` → erro CONTA_NOVA_24H).
function faltaTexto(ms: number): string {
  const s = Math.max(0, Math.floor(ms / 1000)), h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), ss = s % 60
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(ss).padStart(2, '0')}`
}
function useAgora(): number { const [t, setT] = useState(Date.now()); useEffect(() => { const i = window.setInterval(() => setT(Date.now()), 1000); return () => window.clearInterval(i) }, []); return t }
function ContaNovaLegenda({ fim }: { fim: number }) {
  const agora = useAgora()
  if (fim <= agora) return null
  const ms = fim - agora, h = Math.floor(ms / 3600000), m = Math.floor((ms % 3600000) / 60000)
  return <p style={{ margin: '0 0 8px', textAlign: 'center', fontSize: 12.5, fontWeight: 800, color: '#5a5240' }}>{tr(`🕐 Conta nova neste aparelho: criar sala libera em ${h}h${String(m).padStart(2, '0')} · entrar em sala é grátis`, `🕐 New account on this device: creating rooms unlocks in ${h}h${String(m).padStart(2, '0')} · joining rooms is free`)}</p>
}
function ContaNova24h({ fim, onVerSalas }: { fim: number; onVerSalas: () => void }) {
  const agora = useAgora()
  const bt = { width: '100%', border: '3px solid #0C0C0C', borderRadius: 12, padding: '9px 10px', fontWeight: 900, fontSize: 15, fontFamily: 'Oswald, sans-serif', cursor: 'pointer', boxShadow: '3px 3px 0 #0C0C0C' } as const
  return (
    <div style={{ background: '#F4ECD6', color: '#0C0C0C', border: '3px solid #0C0C0C', borderRadius: 14, boxShadow: '3px 3px 0 #0C0C0C', padding: '12px', margin: '8px 0' }}>
      <p style={{ margin: 0, fontWeight: 900, fontSize: 17, fontFamily: 'Oswald, sans-serif' }}>{tr('🕐 CONTA NOVA', '🕐 NEW ACCOUNT')}</p>
      <p style={{ margin: '4px 0 0', fontSize: 13, fontWeight: 700, lineHeight: 1.4 }}>{tr('Este aparelho já tem outra conta. Pra criar sala de graça, a conta nova precisa ter 24 horas. A sua libera em:', 'This device already has another account. To create rooms for free, a new account needs to be 24 hours old. Yours unlocks in:')}</p>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, background: 'linear-gradient(150deg,#262626,#0c0c0c)', color: '#fff', borderRadius: 12, padding: '8px 12px', margin: '8px 0' }}>
        <span style={{ fontSize: 24 }}>⏳</span><b style={{ fontFamily: 'Oswald, sans-serif', fontSize: 26, color: '#FFC400', letterSpacing: 1 }}>{faltaTexto(fim - agora)}</b>
        <small style={{ fontWeight: 800, opacity: .85, fontSize: 11.5 }}>{tr('depois disso: 1 sala grátis por dia', 'after that: 1 free room per day')}</small>
      </div>
      <p style={{ margin: '0 0 8px', background: '#DDF2E3', border: '2px solid #0C0C0C', borderRadius: 10, padding: '7px 9px', fontSize: 13, fontWeight: 700 }}>✅ {tr('Enquanto isso, entrar em qualquer sala é grátis e à vontade.', 'Meanwhile, joining any room is free, as much as you like.')}</p>
      <p style={{ margin: '0 0 6px', fontWeight: 900, fontSize: 14, fontFamily: 'Oswald, sans-serif' }}>{tr('QUER CRIAR AGORA?', 'WANT TO CREATE NOW?')}</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <LojaButton ancora="loja-salas" style={{ ...bt, background: '#fff', color: '#0C0C0C' }}>{tr('🎟️ 3 SALAS · R$ 4,90', '🎟️ 3 ROOMS · R$ 4.90')}</LojaButton>
        <button onClick={() => { logApoio('🕐 conta nova → Craque Salas (Vendria)'); void assinarMensal('craque_salas', tr) }} style={{ ...bt, background: 'linear-gradient(160deg,#FFE79A,#FFC400 40%,#E8A200 70%,#FFDD70)', color: '#0C0C0C' }}>{tr('⭐ SALAS À VONTADE · R$ 9,90/MÊS', '⭐ UNLIMITED ROOMS · R$ 9.90/MONTH')}</button>
        <button onClick={onVerSalas} style={{ ...bt, background: '#1B7A3D', color: '#fff' }}>{tr('🔎 ENTRAR NUMA SALA DE GRAÇA', '🔎 JOIN A ROOM FOR FREE')}</button>
      </div>
    </div>
  )
}

// 📋 copia com reserva: a área de transferência moderna falha em alguns navegadores/abas sem foco — aí vai pelo jeito antigo
async function copiaTexto(txt: string): Promise<boolean> {
  try { await navigator.clipboard.writeText(txt); return true } catch { /* tenta o jeito antigo */ }
  try {
    const ta = document.createElement('textarea'); ta.value = txt; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0'
    document.body.appendChild(ta); ta.select(); const ok = document.execCommand('copy'); document.body.removeChild(ta); return ok
  } catch { return false }
}

/** 🃏🚪 22/11 (Diego: *"se o cara não votou, ele não vai… vai só quem votou"*): o dono apertou "Novo Bafo" e quem NÃO tinha apertado
 *  "Jogar de novo" na votação do fim não fica na sala nova — sai sozinho pelo MESMO caminho do botão Sair (só apaga a própria linha em
 *  room_players; nunca mexe em assento de ninguém) e vê, na lista de salas, o aviso do porquê. A marca vem do `BafoFimVoto` (screens.tsx). */
function BafoFicaForaQuemNaoVotou({ roomId, onSair }: { roomId: string; onSair: () => void }) {
  useEffect(() => {
    const chave = `bafo-fim-${roomId}`
    let marca: string | null = null
    try { marca = sessionStorage.getItem(chave); sessionStorage.removeItem(chave) } catch { /* sem armazenamento: fica */ }
    if (marca !== 'nao') return
    try { sessionStorage.setItem('bafo-ficou-fora', '1') } catch { /* ok */ }
    onSair()
  }, [roomId]) // eslint-disable-line react-hooks/exhaustive-deps
  return null
}

/** O aviso na lista de salas pra quem ficou de fora do novo Bafo. Fechou = não volta. */
function AvisoBafoFicouFora() {
  const [on, setOn] = useState(() => { try { return sessionStorage.getItem('bafo-ficou-fora') === '1' } catch { return false } })
  if (!on) return null
  const fecha = () => { try { sessionStorage.removeItem('bafo-ficou-fora') } catch { /* ok */ } setOn(false) }
  return (
    <div role="status" className="mb-3 border-[3px] border-black rounded-2xl p-3" style={{ background: '#FFF6D6', boxShadow: `3px 3px 0 ${INK}`, color: INK, display: 'flex', gap: 10, alignItems: 'flex-start' }}>
      <div style={{ flex: 1 }}>
        <p style={{ ...OSWALD, fontWeight: 900, fontSize: 15, margin: 0 }}>{tr('🃏 O dono começou um novo Bafo', '🃏 The owner started a new Bafo')}</p>
        <p style={{ fontSize: 12.5, fontWeight: 700, margin: '4px 0 0' }}>{tr('Você não apertou "Jogar de novo", então ficou de fora. Quer jogar? Entre de novo pela lista de salas.', 'You did not tap "Play again", so you were left out. Want to play? Join again from the room list.')}</p>
      </div>
      <button type="button" aria-label={tr('Fechar', 'Close')} onClick={fecha} style={{ border: `2px solid ${INK}`, borderRadius: 8, background: '#fff', fontWeight: 900, padding: '2px 8px' }}>✕</button>
    </div>
  )
}
