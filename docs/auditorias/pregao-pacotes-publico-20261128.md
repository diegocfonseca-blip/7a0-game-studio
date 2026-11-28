# Pregão de pacotes: paridade do visual público — 28/11/2026

Diego relatou Futpoint no celular, numa sala, com visual diferente do aprovado. A captura mostra um pacote de clube (“Zaga do Fluminense”) e a faixa de espectador. A consulta ao código publicado confirmou a causa: `usaPregaoVisualPublico` excluía `leilaoClubes` e cartas com `pacote`. Portanto mesmo uma página recém-carregada escolhia o renderizador anterior nesse formato. Os deploys anteriores foram concluídos; não era falta de publicação do pregão normal. Nenhuma consulta/alteração de conta ou da sala foi necessária.

## Correção

A política pública inclui o pregão futebol de jogadores e de pacotes, em uma/duas mesas no celular e desktop. NBA, Vice City, Kings e Pokémon mantêm as apresentações próprias. Não altera o envelope ou outros motores.

Pacotes reutilizam SeloPacote/nomePacote: escudo do clube/seleção ou tema, setor, década quando existir e quantidade. Não usa CollectibleCard de jogador, não revela nomes, categorias, faixas de OVR ou retratos antes da convocação, nem toca sino de lenda pela categoria interna do pacote. Carta neutra vira no mesmo lugar; comprador/preço, miniatura de compra e próxima carta automática seguem o padrão aprovado. Thumbnails de pacotes usam selo/setor, sem avatar fictício.

A lateral/área abaixo das compras reutiliza YourPitch: enquanto há pacotes, mostra os cinco setores comprados/em aberto. O campo com jogadores pertence à convocação, quando eles são escolhidos. Textos de regras, quantidade e fim do pregão respeitam um pacote por setor e os presentes existentes.

Espectador é reconhecido pelo estado local ou pela trava existente: não emite tick, não lança por botão/tecla/input, conserva a perspectiva de quem está assistindo. Participantes continuam com o mesmo dispatch autenticado por mgrId/by/mesa/cardId. Nenhuma mudança em store, rede, autoridade, identidade, dinheiro, clock, dados, SQL, plano ou sessão real. Não recarrega a sala nem força atualização de quem está jogando. Quem já está com o código antigo aberto carrega o visual ao abrir/atualizar a página; salas existentes permanecem compatíveis.

## Verificação

- TypeScript e build completos; política pública testada para pacotes de uma/duas cartas sem depender de conta especial.
- Motor de pregão completo, incluindo pacotes até convocação, lance inválido, caixas/vagas e mesas independentes; testes de espectador e suas travas existentes.
- Chromium com a entrada real PregaoAberto/reducer: pacotes em 360/432 e 1280/1440, uma/duas cartas. Carta/selo, sem avatar/categoria de jogador, lance inválido recusado, compra/valor, carimbo sem cobrir clube, próxima carta automática, compras e pacotes visíveis, sem overflow ou erro JS.
- Rechecagem móvel com lance na segunda mesa durante a virada da primeira; espectador móvel sem qualquer ação ou tick, input/botões bloqueados. Sem acesso à sala real ou banco.
- Regressão do pregão normal em celular/desktop, uma/duas cartas: mesmos controles, nome preservado, compra, voo da miniatura e próxima carta automática.

Capturas/resultados em `/workspace/shared/pregao-pacotes-20261128/`; bancada `scripts/teste-pregao-visual/pacotes.mjs`. Não equivale a teste físico no aparelho do Futpoint. A foto fornecida foi usada para identificar o formato, sem afirmar a versão do navegador dele.

## Reversão

Reverter o commit/PR isolado desta correção; não há migração a desfazer. A política volta à seleção anterior. Preservar o deploy sem atualização automática dos clientes em partida.
