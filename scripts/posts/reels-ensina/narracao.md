# 🎓 6 reels ENSINANDO o jogo (10/12) — 3 das salas online · 3 da carreira

Pedido do Diego: *"com base nesse vídeo que fizemos faça mais vídeos agora ensinando sobre o jogo… histórias com boneco…
mostrando cartas, mostrando o celular com a tela do jogo ou o campo 2D… vídeo das salas online ensinando… fale que jogam até
20 na mesma sala com seus amigos… fale que não baixa nada e digite o site… vídeo da carreira também, campo 3D, o mapa…
6 vídeos, 3 online e 3 da carreira, e já mande texto também pra narração de cada vídeo"*.

- Arte: o motor dos `reels-5` (céu, refletores, gramado, Oswald, ouro, borda preta) + o BONECO do `video-boneco` como
  apresentador (`base.js`). Telas REAIS do jogo dentro do celular; campo 2D = os quadros gravados em `../reels-5/campo*`.
- Roteiros: `e1.js` … `e6.js`. Gerar: `node render.mjs <n>` → `ensina-<n>.mp4` (sem áudio).
- Com a narração pronta (ElevenLabs): medir as pausas (`ffmpeg -i narra.mp3 -af silencedetect=n=-35dB:d=0.25 -f null -`),
  ajustar o `dur` de cada cena no `e<n>.js` e `node render.mjs <n> --audio narra.mp3`.
- Os vídeos não prendem em número de sala grande: **até 20 na mesma sala** (Diego, 10/12).

---

## 🌐 ONLINE 1 · "JOGA COM ATÉ 20 AMIGOS" (~43 s)
| Cena | Tempo | Narração |
|---|---|---|
| História | 0–5 | Sexta à noite, a turma no grupo: "bora jogar alguma coisa?" Eu tenho a resposta. |
| 1 | 5–10 | Passo um: abre o navegador e digita leilão legends ponto com. Não precisa baixar nada. |
| 2 | 10–15 | Passo dois: toca em "Criar sala" e escolhe o jogo. |
| 3 | 15–21 | Passo três: manda o código no grupo. Cabem até vinte amigos na mesma sala. |
| 4 | 21–27 | Passo quatro: o leilão das lendas, ao vivo, contra os seus amigos. Vendido! |
| 5 | 27–33 | Passo cinco: com o time montado, começa a liga. Todo mundo contra todo mundo, no campo 2D. |
| Zoeira | 33–37 | E o melhor: a zoeira no chat não para. |
| Fecho | 37–43 | Leilão Legends. De graça e sem baixar nada. Digita leilão legends ponto com e chama a turma! |

Legenda: "Sexta à noite com a turma? 🔨⚽ Cria a sala e chama até 20 amigos. Sem baixar nada: digita leilaolegends.com"

## 🌐 ONLINE 2 · "COMO FUNCIONA O LEILÃO ÀS CEGAS" (~48 s)
| Cena | Tempo | Narração |
|---|---|---|
| História | 0–5 | Meu amigo levou o Pelé por uma moeda. Uma! Deixa eu te explicar como isso acontece. |
| 1 | 5–10 | Um: cada um começa com cem moedas. O mesmo dinheiro pra todo mundo. |
| 2 | 10–16 | Dois: aparecem as cartas. Você dá o seu lance em segredo, e ninguém vê o lance do outro. |
| 3 | 16–22 | Três: abriu os envelopes, quem deu mais leva. Eu dei quarenta… ele deu quarenta e um. |
| 4 | 22–27 | Quatro: posição por posição, até fechar os onze. Gastou tudo no atacante? Vai faltar pro goleiro. |
| 5 | 27–33 | Cinco: e aí o seu time joga de verdade, no campo 2D. |
| Onde | 33–38 | E pra jogar? Não precisa baixar nada. |
| Onde | 38–42 | Abre o navegador e digita leilão legends ponto com. No celular ou no computador. |
| Fecho | 42–48 | Leilão Legends. O primeiro jogo de leilão do futebol. Entra e dá o seu lance! |

Legenda: "Perdeu o Pelé por 1 moeda? 😭 Assim funciona o leilão às cegas. Joga grátis em leilaolegends.com"

## 🌐 ONLINE 3 · "OS MODOS DA SALA ONLINE" (~47 s)
| Cena | Tempo | Narração |
|---|---|---|
| História | 0–5 | Sala online não é só um jogo. Olha quantos modos tem. |
| 1 | 5–10 | Sala rápida: leilão e campeonato numa noite só. Liga, Champions, Libertadores e até Copa do Mundo. |
| 2 | 10–16 | Liga da Turma: uma liga só com os seus amigos… que não acaba. |
| 3 | 16–21 | Liga Draft: todo mundo começa fraco, e a cada temporada tem a noite do draft. |
| 4 | 21–27 | E vocês escolhem o jeito do lance: envelope às cegas, Tocaia, pregão ao vivo ou leilão de clubes. |
| 5 | 27–32 | Tudo isso com até vinte amigos na mesma sala. |
| Onde | 32–36 | E pra jogar? Não precisa baixar nada. |
| Onde | 36–41 | Abre o navegador e digita leilão legends ponto com. |
| Fecho | 41–47 | Leilão Legends. Escolhe o modo e chama a turma! |

Legenda: "Qual modo é o da sua turma? ⚡ Sala Rápida · 🏆 Liga da Turma · 📋 Liga Draft — até 20 amigos, sem baixar nada: leilaolegends.com"

## 🏆 CARREIRA 1 · "DA VÁRZEA À SÉRIE A" (~53 s)
| Cena | Tempo | Narração |
|---|---|---|
| História | 0–5 | Eu peguei um time de várzea… e levei até a Libertadores. Quer saber como? |
| 1 | 5–11 | Um: você cria o seu clube. Nome, escudo, cores… e o seu presidente. |
| 2 | 11–16 | Dois: a Central da carreira mostra tudo: jogos, contrato de TV, patrocinador. |
| 3 | 16–22 | Três: todo fim de temporada tem leilão. Contrata lendas e vende quem não rende. |
| 4 | 22–28 | Quatro: começa na várzea e vai subindo. Série D, C, B… até a Série A. |
| 5 | 28–34 | Cinco: e tem as copas. Copa do Brasil, Libertadores, Champions e até Copa do Mundo. |
| Oficial | 34–39 | Prefere time de verdade? No Brasil Oficial você pega o seu clube do coração. |
| Onde | 39–43 | E pra jogar? Não precisa baixar nada. |
| Onde | 43–48 | Abre o navegador e digita leilão legends ponto com. |
| Fecho | 48–54 | Leilão Legends, modo carreira. Cria o seu clube! |

Legenda: "Da várzea à Libertadores 🏆 Cria o seu clube no modo carreira. Grátis e sem baixar: leilaolegends.com"

## 🏆 CARREIRA 2 · "O MAPA DO SEU CLUBE" (~43 s)
| Cena | Tempo | Narração |
|---|---|---|
| História | 0–5 | Sabia que no Leilão Legends o seu clube tem um bairro inteiro? Vem ver. |
| 1 | 5–11 | Um: na aba Clube fica o mapa. O campo, a cidade, a agência, a gestão. |
| 2 | 11–16 | Dois: com o dinheiro do clube você melhora o estádio, e ele cresce de verdade no mapa. |
| 3 | 16–22 | Três: dá pra passear pelo bairro, com moradores, torcida e ambulante. |
| 4 | 22–28 | Quatro: e no dia do jogo, a partida acontece dentro do seu estádio, em 3D. |
| Onde | 28–32 | E pra jogar? Não precisa baixar nada. |
| Onde | 32–37 | Abre o navegador e digita leilão legends ponto com. |
| Fecho | 37–43 | Leilão Legends, modo carreira. Cria o seu clube! |

Legenda: "O seu clube com bairro, estádio e torcida 🗺️🏟️ Jogo no 3D dentro do seu estádio. Grátis: leilaolegends.com"

## 🏆 CARREIRA 3 · "DIA DE JOGO: PLACAR, 2D OU 3D" (~48 s)
| Cena | Tempo | Narração |
|---|---|---|
| História | 0–5 | Dia de jogo na carreira. E você escolhe como ver a partida. |
| 1 | 5–10 | Um: a Central pergunta: só o placar, campo 2D ou estádio 3D? |
| 2 | 10–16 | Dois: no campo 2D, o jogo roda lance por lance, com a formação que você escolheu. |
| 3 | 16–22 | Três: no 3D, a câmera de TV acompanha a jogada dentro do seu estádio. |
| 4 | 22–28 | Quatro: no intervalo, você mexe: troca quem cansou, muda a tática e vira o jogo. |
| 5 | 28–33 | Cinco: e se der pênalti decisivo, é você quem bate. Gol! |
| Onde | 33–37 | E pra jogar? Não precisa baixar nada. |
| Onde | 37–42 | Abre o navegador e digita leilão legends ponto com. |
| Fecho | 42–48 | Leilão Legends, modo carreira. Entra em campo! |

Legenda: "Placar, campo 2D ou estádio 3D: você escolhe ⚽📺🏟️ Modo carreira grátis em leilaolegends.com"
