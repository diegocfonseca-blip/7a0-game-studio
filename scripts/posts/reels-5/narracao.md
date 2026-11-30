# 🎙️ 5 reels novos (30/11) — mesmo padrão do "Quanto você pagaria?"

Pedido do Diego: *"faça mais 5 vídeos diferentes mas mantendo msm padrão de arte e estilo… conteúdos diferentes do nosso
jogo pra ganhar novos seguidores… mostre em alguns vídeos o campo 2d rolando jogo… 5 vídeos mais textos p narração"*.

- Arte: `reels.html?v=1..5` (o motor/fundo do `video-pregao-aberto/video.html`) + roteiro em `v1.js`…`v5.js` + fecho em `fim.js`.
- Cartas = `CollectibleCard` de verdade (`fotos-cartas.mjs`); Campo 2D = a bancada de verdade gravada quadro a quadro
  (`grava-campo.mjs`: `campo/` = jogo de dia com o gol do Romário · `campoB/` = noite com chuva, gols do Lampard e do Ronaldo).
  Os quadros do campinho NÃO vão pro repo (pesados): regerar com `node grava-campo.mjs <pasta> 18 14` e `NOITE=1 AQUECE=300 node grava-campo.mjs <pasta>/campoB 50 8 chuva`.
- Gerar: `node render.mjs <n>` → `reels-<n>.mp4` (sem áudio). Com a narração do ElevenLabs: medir as pausas
  (`ffmpeg -i narra.mp3 -af silencedetect=n=-35dB:d=0.25 -f null -`), pôr os tempos de cada cena em `dur` no `v<n>.js` e
  `node render.mjs <n> --audio narra.mp3`.

## 1 · "VOCÊ TEM 100 MOEDAS" (~38 s)
| Cena | Fala |
|---|---|
| 1 | Você tem cem moedas. Pelé, Messi ou Ronaldinho: em quem você gasta? |
| 2 | No Leilão Legends o lance é às cegas: ninguém vê quanto o outro ofereceu. |
| 3 | Você mete quarenta no Pelé… e o seu amigo leva por quarenta e um. Quase! |
| 4 | Gastou tudo no ataque? Vai faltar dinheiro pro goleiro. |
| 5 | O segredo é montar os onze com o dinheiro que você tem. |
| 6 | E depois do leilão, o seu time entra em campo de verdade. |
| 7 | Leilão Legends, o primeiro jogo de leilão do futebol. É grátis e é no celular. Monta o seu time e chama os amigos! |

## 2 · "VOCÊ MONTOU… AGORA ASSISTE" — Campo 2D (~41 s)
| Cena | Fala |
|---|---|
| 1 | Você montou o seu time no leilão… agora assiste ele jogar. |
| 2 | Lance a lance, no campinho: o Romário tenta a cavadinha… e é gol! |
| 3 | Tem narração de cada jogada, torcida e placar ao vivo. |
| 4 | A formação que você escolhe é a que vai pro campo: cada jogador na vaga que você mandou. |
| 5 | Chuva, sol, jogo à noite… e as lendas jogando do jeito delas. |
| 6 | Liga, Copa do Brasil, Libertadores, Champions e Copa do Mundo: tudo no campo 2D. |
| 7 | Leilão Legends. É grátis e é no celular. Vem ver o seu time jogar! |

## 3 · "DA SÉRIE D À LIBERTADORES" — Brasil Oficial (~41 s)
| Cena | Fala |
|---|---|
| 1 | Pegar o seu time do coração na Série D… e levar até a Libertadores? |
| 2 | No modo Brasil Oficial são os clubes reais, com as quatro divisões de verdade. |
| 3 | Estadual, Copa do Nordeste, Copa do Brasil… cada campeonato no formato real. |
| 4 | Você contrata no leilão, paga salário e cuida do caixa do clube. |
| 5 | E joga cada rodada no campo 2D. |
| 6 | Subiu? Série C, Série B, Série A… e a Libertadores te esperando. |
| 7 | Leilão Legends, modo Brasil Oficial. Grátis, no celular. Qual time você vai pegar? Comenta aí! |

## 4 · "ADIVINHA A LENDA" — quiz (~42 s)
| Cena | Fala |
|---|---|
| 1 | Adivinha quem é essa lenda. Você tem três pistas. |
| 2 | Pista um: atacante. Pista dois: Brasil, anos noventa. Pista três: baixinho, camisa onze, campeão do mundo em noventa e quatro. Comenta antes de virar! |
| 3 | Romário! |
| 4 | Agora a difícil. Meia… Argentina, anos oitenta… e um gol com a mão. |
| 5 | Maradona! |
| 6 | No pregão do Leilão Legends a carta vem coberta. Quem entende de futebol leva vantagem. |
| 7 | Leilão Legends. Grátis, no celular. Quantas você acertou? Comenta aí! |

## 5 · "PERDEU POR 1 MOEDA PRO AMIGO" — leilão com a turma (~40 s)
| Cena | Fala |
|---|---|
| 1 | Já perdeu um craque por uma moeda… pro seu melhor amigo? |
| 2 | No Leilão Legends você joga com até trinta e seis amigos na mesma sala. |
| 3 | Envelope cego, Tocaia, leilão de clubes, pregão aberto… dou-lhe uma, dou-lhe duas! |
| 4 | E a zoeira rola solta no chat, com a mascote do seu time invadindo a tela. |
| 5 | Depois, a liga: o seu time contra o time deles, no campo 2D. |
| 6 | Quem for campeão leva a taça… e a resenha a semana inteira. |
| 7 | Leilão Legends. Grátis, no celular. Cria a sala e chama a turma! |
