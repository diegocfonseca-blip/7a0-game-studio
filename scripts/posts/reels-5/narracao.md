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

🔁 **30/11 (2ª rodada)**: o Diego gostou mais do **1** (*"é um vídeo explicativo… quero mais dessa forma, variando… que a pessoa entenda o jogo"*)
e achou que o 2 antigo *"parece que já tá na metade"*. Os vídeos 2–5 viraram EXPLICATIVOS, passo a passo (número grande do passo,
uma ideia por cena), e o campinho só entra DEPOIS que a pessoa entendeu o que é o jogo. Régua pra os próximos: abrir com a pergunta,
explicar em passos, mostrar o jogo rolando no fim, fechar com o convite.

## 2 · "TE EXPLICO EM 4 PASSOS" — como funciona (~38 s)
| Cena | Fala |
|---|---|
| 1 | Nunca jogou Leilão Legends? Te explico em quatro passos. |
| 2 | Passo um: você e os seus amigos começam com cem moedas cada um. O mesmo dinheiro pra todo mundo. |
| 3 | Passo dois: as cartas das lendas vão a leilão. E o lance é às cegas: quem dá mais leva, e ninguém vê o lance do outro. |
| 4 | Passo três: com o que você comprou, monta os seus onze titulares. |
| 5 | Passo quatro: começa a liga, e o seu time joga contra o dos seus amigos no campo 2D. |
| 6 | E quem for campeão ganha uma carta nova pro álbum. |
| 7 | Leilão Legends, o primeiro jogo de leilão do futebol. É grátis e é no celular. Bora pro seu primeiro leilão! |

## 3 · "QUANTO VALE CADA CARTA?" — as cores e a estratégia (~41 s)
| Cena | Fala |
|---|---|
| 1 | Sabe o que significa a cor de cada carta no Leilão Legends? Cada cor é uma categoria. |
| 2 | Dourada é Lenda: os maiores da história, as cartas mais disputadas do leilão. |
| 3 | Prata é Craque. E roxa é Promessa: jogador que brilhou ainda jovem. |
| 4 | Verde é Bom Jogador, e bege é Profissional, a mais barata. São elas que completam o time. |
| 5 | Só que com cem moedas não dá pra ter onze lendas. Time cheio de estrela e com buraco na zaga perde. O segredo é equilibrar. |
| 6 | E no campo 2D você vê se a sua estratégia deu certo. |
| 7 | Leilão Legends. É grátis e é no celular. Monta o seu time! |

## 4 · "E SE VOCÊ FOSSE PRESIDENTE?" — o modo carreira (~42 s)
| Cena | Fala |
|---|---|
| 1 | E se você fosse presidente de um clube de futebol? |
| 2 | Passo um: você cria o seu clube, com nome, escudo e cores… ou pega um time real no modo Brasil Oficial. |
| 3 | Passo dois: começa lá embaixo, e todo ano monta o elenco no leilão. |
| 4 | Passo três: cuida do clube. Caixa, salários, patrocinador, e aumenta o seu estádio. Cada decisão é sua. |
| 5 | Passo quatro: joga a liga e as copas no campo 2D. |
| 6 | Passo cinco: sobe de divisão até a Série A… e a Libertadores. |
| 7 | Leilão Legends, modo carreira. É grátis e é no celular. Cria o seu clube! |

## 5 · "QUER JOGAR COM OS AMIGOS?" — a sala online (~40 s)
| Cena | Fala |
|---|---|
| 1 | Quer jogar Leilão Legends com os seus amigos? É assim. |
| 2 | Passo um: cria uma sala. A primeira do dia é grátis. |
| 3 | Passo dois: manda o código no grupo. Cabe até trinta e seis amigos na mesma sala. |
| 4 | Passo três: escolhe o jeito do leilão. Envelope cego, Tocaia, leilão de clubes ou pregão aberto. |
| 5 | Passo quatro: o leilão ao vivo, com blefe… e muita zoeira no chat. |
| 6 | Passo cinco: começa a liga, todo mundo contra todo mundo no campo 2D. |
| 7 | Leilão Legends. É grátis e é no celular. Cria a sala e chama a turma! |

## 🎬 Reels 6 — "Um time só de lendas" (foco: VISITAS NO SITE) · ~52 s
⚠️ Nunca falar "100 pra cada" (é o nome de um concorrente). Explica primeiro, ONDE jogar só no fim (Diego, 06/12).

| Cena | Tempo | Narração |
|---|---|---|
| Gancho | 0–4,6 | Já pensou montar um time só de lendas? |
| 1 | 4,6–9,6 | Um: as lendas do futebol vão a leilão. |
| 2 | 9,6–14,4 | Dois: o lance é às cegas. Ninguém vê o lance do outro. |
| 3 | 14,4–19,8 | Três: abriu os envelopes, quem deu mais leva. Perdeu por uma moeda? Quase! |
| 4 | 19,8–24,2 | Quatro: com quem você comprou, monta os onze. |
| 5 | 24,2–31,2 | Cinco: e assiste o seu time jogar no campo 2D, lance por lance. |
| Onde | 31,2–35,6 | E pra jogar? Não precisa baixar nada. |
| Onde | 35,6–40,4 | Abre o navegador e digita leilão legends ponto com. No celular ou no computador. |
| Onde | 40,4–45,2 | Cria a sala e chama até trinta e cinco amigos. |
| Fecho | 45,2–51,7 | Leilão Legends. De graça. Entra e joga agora. |

Legenda: "Monte um time só de lendas 🔨⚽ Sem baixar nada: abre o navegador e entra em leilaolegends.com — até 36 amigos na mesma sala!"

## 🎬 Reels 7 — "Quem leva a lenda?" (foco: SEGUIDORES) · ~55 s

| Cena | Tempo | Narração |
|---|---|---|
| Gancho | 0–4,6 | Você e seus amigos brigando pelas maiores lendas do futebol. |
| 1 | 4,6–9,6 | Um: uma lenda aparece... Garrincha! |
| 2 | 9,6–14,4 | Dois: cada um dá o lance escondido, num envelope. |
| 3 | 14,4–19,4 | Três: abre os envelopes... e seu amigo levou por uma moeda. |
| 4 | 19,4–23,8 | Quatro: monta o time com quem você comprou. |
| 5 | 23,8–30,4 | Cinco: e o jogo roda no campo 2D, com chuva, torcida e tudo. |
| Zoeira | 30,4–35 | E a zoeira no chat não tem fim. |
| Onde | 35–39,4 | E pra jogar? Não precisa baixar nada. |
| Onde | 39,4–44,2 | Abre o navegador e digita leilão legends ponto com. |
| Onde | 44,2–49 | Cria a sala e chama até trinta e cinco amigos. |
| Fecho | 49–55,5 | Segue a gente pra não perder nada. Leilão Legends. |

Legenda: "Quem leva a lenda na sua turma? 😈 Segue @leilaolegendscom e marca o amigo que perde por 1 moeda 🪙"
