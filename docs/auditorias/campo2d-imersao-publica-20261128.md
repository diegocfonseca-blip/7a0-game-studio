# Campo 2D: imersão pública — 28/11/2026

Diego aprovou a proposta revisada (futebol de peças/botões) e autorizou fazer e publicar offline/online em todas as competições que usam Campo2D. Determinou bandeirões com cores e escudo do clube, inclusive de batismo e genéricos. A autorização sucede a prévia de autor/avatar do gol.

## Entrega

- Nome, minuto e assistência em todo gol; avatar somente para lenda, com identidade nome/clube/ano da carta e arte existente. Fotografia do jogador em campo cobre substituições e replay; sem inventar rosto para identidade incompleta. Mascote retirado só da festa do campinho; Placar e apresentação padrão do HUD do estádio preservados.
- Peças circulares: base/relevo, sombra e aro direcional suavizado, número/rosto sem girar. Sem pés nem gestos de personagem. Goleiro desliza como peça, com rastro curto no lugar de braço/luva esticados. Comemoração discreta das peças; contato breve em desarmes realmente apresentados. Contatos desativados em pênaltis/replay, respeitando os efeitos existentes.
- Bola com contorno mais legível; rastro, quique, trave e rede existentes preservados.
- Torcida com sprites pequenos, setores ocupados em blocos e vagas reais, mesma proporção de capacidade casa/visitante de 70/30. Quantidade representada acompanha exatamente a lotação por lado, inclusive estádio vazio. Reações diferentes para perigo, quase e gol, sempre do lado correto.
- Bandeirões/faixas na arquibancada, fora do gramado, sem reduzir a área jogável. Escudo fornecido pela partida ou componente Escudo existente (incluindo genéricos). Paleta original do manto, referências reais aprovadas ou paleta do escudo genérico; não herda troca de uniforme por semelhança de cores. Pano leve via CSS e pausa/redução de movimento.
- Ambiente sonoro existente acompanha pressão/quase/gol e lotação, com suavização e limite. Não abre outro áudio/canto, não altera master, mudo, apito ou duck do gol. Pedidos concorrentes usam o maior nível, sem somar volumes. Pausar, ocultar, sair/replay ou desmontar libera o pedido. Fora do 2D, nível neutro 1.

## Escopo e desempenho

A implantação está no Campo2D compartilhado pelo LiveScoreCard (pyramidseason) e pelos dois motores. Carreira tradicional, Brasil Oficial, partida rápida e copas/ligas online que já abrem o Campo2D recebem a apresentação comum, sem condicionamento de conta/plano. Permissões de competições e do modo Manual continuam as anteriores. Quadra 2D/NBA e F1 não foram redesenhadas.

Não há mudança em store, motor, OVR, regras, calendário, resultado, autoridade/identidade online, saves ou SQL. Nenhum dado de torcida/animação é enviado ao servidor. Fonte oculta do 3D não cria a nova torcida nem bandeirões; o HUD 3D continua com a festa do clube.

Lugares/sprites/blocos são calculados uma vez por geometria/paleta. Só duas faixas pequenas são cacheadas; blocos prontos atualizam no máximo a 12 Hz de tempo real, sem novo RAF/intervalo e sem acelerar a torcida junto da marcha do jogo. Pausa e redução de movimento não repintam pessoas imóveis. O áudio só altera o ganho quando o nível quantizado muda. Duas bandeiras CSS, sem GLB/textura/arquivo de áudio novo.

## Verificação

- TypeScript e build de produção; novo build após ajustes finais.
- Testes existentes do motor, tela/fluidez e resumo do Campo2D, camisas, pênaltis e shootout Kings, som e publicação sem recarga automática.
- Teste de som antigo esperava nascer mudo (19/09), contrariando decisão já implementada de 19/11. A asserção foi atualizada para som ligado por padrão, mantendo o mudo salvo e a proibição de acordar áudio quando mudo. Nenhuma mudança de preferência/autoplay no produto.
- Novos testes de lotação exata por lado, 70/30, determinismo, lado atacante/quase/gol, cores reais/genéricas, escudo e pausa; identidade/categoria do autor e apresentação padrão preservada.
- Chromium com componente real: 320/360/432 px e desktop 1280, clubes oficiais (inclusive uniformes parecidos), batismos e genéricos; pausa, marcha e movimento reduzido; partida inteira do motor2. Escudos presentes/carregados, sem overflow e sem erros JavaScript.
- Mix de áudio real em navegador: níveis de dois pedidos/disposição, master intacto e mudo. Medição de 60 desenhos da torcida em cenário desktop cheio/DPR2, incluindo gol. Cache por blocos reduziu a mediana observada de 5 ms para cerca de 1,9 ms nesta bancada; não é FPS nem medição física em celular.

Provas locais em `/workspace/shared/gol-2d-autor-20261128/` e `/workspace/shared/campo2d-imersao-20261128/`; scripts em `scripts/teste-gol-2d/`. Bancadas sem acessar contas ou editar saves reais. Não houve teste com 20 aparelhos físicos conectados; o protocolo online permaneceu intacto.

## Reversão

Reverter o commit isolado deste pacote. Não há migração de dados a desfazer. Publicar pelo fluxo existente, preservando bundles antigos e sem recarregar automaticamente quem já joga.
