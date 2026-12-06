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

## 🎬 Reels 6 — "Não precisa baixar nada" (foco: VISITAS NO SITE) · ~39 s

| Cena | Tempo | Narração |
|---|---|---|
| 1. Gancho | 0–4,6 s | Quer jogar com os amigos? Não precisa baixar nada. |
| 2. Passo 1 | 4,6–9,8 s | Um: abre o navegador e digita leilão legends ponto com. Celular, computador ou tablet. |
| 3. Passo 2 | 9,8–15 s | Dois: cria uma sala e manda o código pra turma. É só abrir o link. |
| 4. Passo 3 | 15–20,6 s | Três: cabe até trinta e seis pessoas na mesma sala. |
| 5. Passo 4 | 20,6–26 s | Quatro: leilão de lendas às cegas. Quem dá mais, leva. |
| 6. Campinho | 26–32,2 s | E o seu time entra em campo, ao vivo, na sua tela. |
| 7. Fecho | 32,2–39,2 s | Leilão Legends. De graça, no navegador. Entra agora: leilão legends ponto com. |

Legenda do post: "Sem baixar nada 📲❌ Abre o navegador, entra em leilaolegends.com, cria a sala e chama até 35 amigos 🔨⚽ Link na bio!"

## 🎬 Reels 7 — "Você contra 35 amigos" (foco: SEGUIDORES) · ~38 s

| Cena | Tempo | Narração |
|---|---|---|
| 1. Gancho | 0–5 s | Você e mais trinta e cinco amigos. Cem moedas pra cada. Só um campeão. |
| 2. Passo 1 | 5–10,4 s | Um: cada um dá o lance no envelope. Ninguém vê o lance do outro. |
| 3. Passo 2 | 10,4–15 s | Dois: abre os envelopes... e você perdeu por uma moeda. |
| 4. Passo 3 | 15–19,4 s | Três: monta o seu time com quem você comprou. |
| 5. Passo 4 | 19,4–25,8 s | Quatro: e vê ele jogar no campinho, lance por lance. |
| 6. Zoeira | 25,8–30,8 s | E a zoeira no chat não tem fim. |
| 7. Fecho | 30,8–37,8 s | Segue a gente pra não perder nada. Joga no navegador, sem baixar: leilão legends ponto com. |

Legenda do post: "Quem ganha o leilão na sua turma? 😈 Segue @leilaolegendscom e marca o amigo que perde por 1 moeda 🪙"
