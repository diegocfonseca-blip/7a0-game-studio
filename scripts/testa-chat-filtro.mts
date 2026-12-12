// 🧪 npm run chat-filtro — o chat das salas barra link e divulgação de outro jogo, e deixa passar a conversa normal
import { barradoNoChat, limpaOfensa } from '../src/escalacao/chat-filtro'
let f = 0
const ok = (c: boolean, m: string) => { console.log(c ? '✅' : '❌', m); if (!c) f++ }
for (const t of ['joga 100pracada', 'entra no 100 pra cada', '1 0 0 p r a c a d a', 'CemPraCada é melhor', '100pracada.thefenomeno.com', 'the fenomeno', 'cem para cada']) ok(barradoNoChat(t) === 'concorrente', `barra divulgação: "${t}"`)
for (const t of ['https://site.com', 'www.jogo.net', 'entra em jogo.com.br', 'meusite . com', 'meusite ponto com', 'discord.gg/abc', 'jogo(dot)io', 'site. com', 'entra la: jogo ponto com ponto br', 'bit.ly/xyz']) ok(barradoNoChat(t) === 'link', `barra link: "${t}"`)
for (const t of ['Ronaldo Fenômeno é lenda', 'paguei 100 no Romário', 'vou dar 100 pra cada lance kkk'.replace('100 pra cada', '100 em cada'), 'que jogo.', 'gol. com certeza', 'joga em leilaolegends.com', '2.0 de média', 'e.c. bahia', 'boa noite galera', 'vai tomar 5x0', 'ponto pra vc', 'um ponto com certeza', 'perdi. net de merda kkk', 'tô com 3 lendas']) ok(barradoNoChat(t) === null, `deixa passar: "${t}"`)
for (const t of ['seu macaco', 'MACACO kkk', 'pretão', 'pretao', 'm4c4c0', 'crioulo', 'vou te estuprar', 'estrupo', 'molestador', 'nazista', 'Hitler', 'mussolini', 'macacada']) ok(limpaOfensa(t) !== t && !/macac|pret[aã]o|crioul|estupr|estrup|molest|nazi|hitler|mussolin/i.test(limpaOfensa(t)), `esconde ofensa: "${t}" → "${limpaOfensa(t)}"`)
for (const t of ['vai tomar no cu porra', 'caralho que golaço', 'Brenão viado kkk', 'jorge gay', 'preto e branco', 'Ponte Preta', 'Galo', 'Internazionale', 'boa noite galera', 'goleiro é um paredão', 'tô com 3 lendas']) ok(limpaOfensa(t) === t, `deixa passar: "${t}"`)
console.log(f ? `\n❌ ${f} falha(s)` : '\n✅ filtro do chat: link e divulgação barrados, conversa normal passa')
process.exit(f ? 1 : 0)
