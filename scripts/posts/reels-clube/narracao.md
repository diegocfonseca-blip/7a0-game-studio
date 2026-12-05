# 🎙️ Reels "SEU CLUBE DO SEU JEITO" (04/12) — mesmo padrão explicativo dos reels de 30/11

Novidade: personalização do clube (só com plano, fica na conta e a sala inteira vê). Peças REAIS do jogo fotografadas da
bancada (`pecas.tsx` + `fotos.mjs` → `p-*.png`, clube inventado "Trovão Azul FC" sentado na sala com personalização).

- Vídeo: `node render.mjs 1 --audio narra.mp3` → `reels-1.mp4` (42 s, com a narração do Diego de 04/12 já sincronizada). Com a narração: medir as pausas
  (`ffmpeg -i narra.mp3 -af silencedetect=n=-35dB:d=0.25 -f null -`), pôr os tempos em `dur` no `v1.js` e `node render.mjs 1 --audio narra.mp3`.
- Stories: `node render.mjs 2 --so 3.5` → `story-seu-clube.png`.

| Cena | Tempo | Fala |
|---|---|---|
| 1 | 5,2 s | E se o seu clube tivesse a sua cara? Agora dá. |
| 2 | 5,4 s | Passo um: monta o escudo. Formato, cores e o símbolo que você quiser. |
| 3 | 5,6 s | Passo dois: escolhe o manto. É com ele que o seu time entra em campo. |
| 4 | 5,4 s | Passo três: pinta o ônibus da final, com o seu escudo nas laterais e no teto. |
| 5 | 5,0 s | Passo quatro: levanta o bandeirão com as suas cores na torcida. |
| 6 | 5,2 s | Passo cinco: e a sua sala de espera com o seu escudo. |
| 7 | 5,6 s | E o melhor: todo mundo na sala vê. Fica salvo na sua conta, em qualquer aparelho. |
| 8 | 5,0 s | Onde? Na Loja do Clube, em Seu clube. Com qualquer plano. |
| 9 | 6,5 s | Leilão Legends, o primeiro jogo de leilão do futebol. É grátis e é no celular. Personalize o seu! |
