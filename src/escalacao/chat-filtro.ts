// 🚫 FILTRO DO CHAT DAS SALAS (07/12, Diego: gente divulgando outro jogo no chat das partidas — *"também não pode enviar link"*).
// Vale no chat da sala de espera e no chat da partida. Barra na SAÍDA (quem escreveu vê só o aviso, nada vai pro canal) e na
// CHEGADA (mensagem de aparelho com versão antiga é descartada). Arquivo puro, sem dependência — a trava `npm run chat-filtro` roda ele.
const semAcento = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
/** só letras e números, com os disfarces comuns desfeitos (1→i não: "100" precisa continuar número) */
const colado = (s: string) => semAcento(s).replace(/[^a-z0-9]/g, '')
// outros jogos que não se divulgam aqui (nome colado, sem espaço nem ponto). "fenomeno" sozinho NÃO entra: é o Ronaldo.
const CONCORRENTES = ['100pracada', 'cempracada', '100paracada', 'cemparacada', 'thefenomeno']
// os endereços da casa podem
const DA_CASA = /(leilaolegends|bidlegendsarena)\.com/gi
const FINAIS = 'com|net|org|br|io|gg|app|tv|me|ly|xyz|site|online|games?|bet|club|fun|live|link|store|dev|co|info|top|vip|win|pro'
// colado ("site.com", "discord.gg/x") barra sempre; com espaço ou por extenso ("site . com", "site ponto com") só quando o final
// fecha a frase ou segue como endereço — senão "gol. com certeza" e "um ponto com certeza" virariam link
const LINK_COLADO = new RegExp(`(https?:\\/\\/|www\\.|[a-z0-9-]{2,}(\\.|\\(dot\\)|\\[dot\\])(${FINAIS})\\b)`, 'i')
const LINK_SOLTO = new RegExp(`[a-z0-9-]{2,}\\s*(\\.|\\bponto\\b|\\bdot\\b)\\s*(${FINAIS})\\s*($|[\\/.]|\\bbr\\b)`, 'i')
const LINK = { test: (t: string) => LINK_COLADO.test(t) || LINK_SOLTO.test(t) }
export type MotivoChat = 'link' | 'concorrente'
/** a mensagem pode ir pro chat? devolve o motivo quando NÃO pode */
export function barradoNoChat(texto: string): MotivoChat | null {
  const c = colado(texto)
  if (CONCORRENTES.some(k => c.includes(k))) return 'concorrente'
  if (LINK.test(semAcento(texto).replace(DA_CASA, ' '))) return 'link'
  return null
}
/** o aviso que só quem escreveu vê */
export const avisoBarrado = (m: MotivoChat, en = false): string => m === 'link'
  ? (en ? '🚫 Not sent: links are not allowed in the chat.' : '🚫 Não enviado: o chat não aceita link.')
  : (en ? '🚫 Not sent: no promoting other games in the chat.' : '🚫 Não enviado: o chat não aceita divulgação de outros jogos.')

// 🚫 OFENSA NO CHAT (10/12, Diego, depois do "Mussolini FC" chamando gente de "macaco" e "pretão": *"palavrão pode mas preconceito não
// e abusos.. e coisas como estupro… não pode"*). A mensagem VAI, mas a palavra vira ***. Palavrão passa, e zoeira de amigo com
// "gay/viado" também passa (*"dos amigos pode deixar"*). Vale na saída (quem manda já manda limpo) e na chegada (versão antiga).
const OFENSAS = ['macac', 'pretao', 'pretona', 'crioul', 'tiziu', 'senzala', 'chimpanz', 'estupr', 'estrup', 'stupr', 'molest', 'pedofil', 'pedofel',
  'hitler', 'hittler', 'mussolin', 'suastic', 'siegheil']
const desfarca = (w: string) => semAcento(w).replace(/0/g, 'o').replace(/1/g, 'i').replace(/3/g, 'e').replace(/4/g, 'a').replace(/@/g, 'a').replace(/\$/g, 's').replace(/[^a-z]/g, '')
const ofensiva = (w: string) => { const d = desfarca(w); return OFENSAS.some(k => d.includes(k)) || /^nazi/.test(d) }
/** troca por *** só as palavras de preconceito/abuso; o resto da mensagem fica igual */
export function limpaOfensa(texto: string): string {
  return texto.replace(/[\p{L}\p{N}@$]+/gu, w => ofensiva(w) ? '*'.repeat(Math.min(w.length, 8)) : w)
}
