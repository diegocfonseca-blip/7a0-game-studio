# Carreira online: largada da sala relatada

## Evidência e causa

Diego relatou que os dois participantes permaneciam na sala ao apertar Começar, no modo Dinâmica. As duas fotos mostram o botão normal e em carregamento.

Consulta somente de leitura ao projeto do jogo confirmou:

- Sala normal `relatada`: modo `carreira2`, `co2Iniciada=true`, ligada ao registro da carreira.
- Carreira: temporada 1, rodada 0, fase espera, `mundo={}`.
- Dois clubes registrados, assentos 0 e 1. Sem presença da carreira e sem gavetas de elenco inicializadas naquele momento.
- Não houve mensagem de erro de `esc_carr` nos logs Postgres consultados entre 17h50 e 18h10 UTC em 01/12. A ausência de log não é, sozinha, prova de ausência de falhas.

O caminho real era `comecaCo2Sala` → registrar participantes → marcar `co2Iniciada` → `setCo2Espera`. Porém o componente `Co2Espera`, responsável por abrir a conexão própria e disparar a largada, estava dentro do ramo `phase === 'menu'`. O clique acontece em `phase === 'waiting'`. Assim, a operação inicial podia dar certo no servidor sem montar a próxima tela. O convidado recebia a mesma marca, mas também continuava no ramo errado.

Teste de regressão aplicado ao código original reproduziu a falha: a ponte não era alcançável a partir da sala de espera. O mesmo teste passou depois da correção.

## Correção isolada preparada

- A página já existente de espera/entrada da carreira passa a ter uma saída própria do lobby, alcançável tanto do menu quanto da sala normal. Preservado o layout aprovado.
- Dono e convidado seguem a marca de início; o dono que recarrega entre registrar os clubes e iniciar o mundo pode retomar essa passagem. Isso não transfere a coroa.
- Voltar fecha a conexão e leva ao menu sem reabrir a passagem imediatamente ou carregar o auto-início para outra abertura.
- Erro ao marcar a largada e exceção de conexão aparecem junto ao botão. `finally` libera o carregamento.

Nenhuma sala ou save real foi iniciado ou editado manualmente. O reparo preserva Dinâmica/Livre e as permissões de acesso. A nova preparação usa uma função aditiva, descrita abaixo.

## O que o começo já faz hoje

O `START_CAREER_SOLO` é reutilizado pelo online com os nomes da turma na ordem dos assentos. O teste do motor real confirmou os dois clubes humanos na Várzea, 100 moedas e elenco novo para cada um, mais 18 CPUs na divisão. O número de bots escolhido na criação controla quantos disputam o leilão; não representa o total de clubes da liga.

Cada aparelho tem seu próprio `youIdx`: 0 para o dono e 1 para o convidado nesta sala. O convidado acompanha o leilão compartilhado e depois assume a gestão do próprio clube. O nome do clube é reaproveitado da sala, mas títulos, estádio e elenco de outra carreira não são importados.

Dinâmica e Livre usam a mesma estreia. A diferença está no andamento posterior: Dinâmica segue as rodadas e faz as pausas configuradas; Livre espera o PRONTO/prazo. Sem o dono, a carreira espera.

## Preparação pessoal autorizada em 01/12

Diego pediu 30 segundos para escolher personagem, com avanço antecipado do host mediante aviso e confirmação, como na Liga Draft, seguido do leilão inicial.

- O início congela os participantes por assento e abre uma única preparação de 30 s no relógio do servidor. Recarregar não reinicia o prazo.
- Cada jogador usa o formulário tradicional para revisar o próprio personagem salvo na conta e confirmar. A lista mostra quem confirmou; o host não altera o convidado.
- O relógio é de aviso, igual à Draft: só o dono avança. Antes de zero, Seguir abre o aviso; cancelar não faz gravação de avanço; confirmar encerra. Depois de zero, Seguir dispensa aviso extra. Não há promoção de convidado a dono.
- Quem não confirmar conserva seu personagem da conta. Sem cadastro válido, recebe o personagem básico gratuito, com o nome do próprio clube. Nenhum clube sai por falta de confirmação.
- Ao encerrar, os personagens são congelados por UID. O motor tradicional cria a carreira nova com os clubes humanos na Várzea, 100 moedas e elenco vazio, e abre o leilão compartilhado. A perspectiva e o personagem são próprios no leilão e na Central.
- A função aditiva `esc_carr_inicio_personagem` exige autenticação, participação e token do aparelho. Abrir/fechar/iniciar exigem ser dono; escolher só lê e confirma a própria conta. Não aceita personagem arbitrário enviado pelo cliente. Execute revogado de PUBLIC/anon.
- Foto inicial recuperável e abertura do mundo são gravadas na mesma transação. Repetir iniciar não troca a foto nem sorteia outro leilão. Falha após encerrar pode ser retomada sem reiniciar o prazo ou as escolhas.
- O prazo roda localmente na tela, sem mensagens de rede a cada segundo. Comunicação ocorre apenas nas ações e consultas de retomada.

Fonte SQL: `docs/sql/carreira-online-inicio-personagem-20261201.sql`. Reversão: reverter o commit da interface; a função aditiva pode permanecer sem chamadas. Não apagar `mundo.inicio`, fotografias ou saves de uma carreira já aberta.

## Validação e limites

- `node scripts/carreira-online/testa-largada-lobby.mjs`: caminho real dos ramos do lobby, dono/convidado, retomada, Voltar, falha de registro, erro de gravação, exceção de rede, ambas as modalidades e retomada sem recriar mundo.
- `node scripts/carreira-online/testa-largada-motor.mjs`: motor real, dois humanos na Várzea, nomes/assentos, caixa, elenco novo e duas perspectivas sem troca de comando. Toda a rede é bloqueada antes de importar o motor.
- `node scripts/carreira-online/testa-inicio-personagem-sql.mjs`: Postgres isolado (PGlite 0.6.1), host/convidado/terceiro/aparelho, prazo e confirmação, identidade própria e fallback, abertura atômica, idempotência e privilégios.
- `CHROMIUM_PATH=/tmp/chromium node scripts/carreira-online/testa-inicio-personagem-ui.mjs`: Chromium, tela mobile com arte real, confirmação individual, host antecipa só com segundo clique, cancelar não fecha, zero dispensa aviso e convidado sem comando e transição real do componente para um leilão único com dois clubes. Rede externa bloqueada; Supabase simulado.
- `DEPLOY_BASE=/ VITE_ONLY_GAME=escalacao npm run build`: passou.
- Verificação de whitespace passou. Nenhum teste iniciou uma carreira real ou alterou dados de jogadores.

Função aditiva instalada no Supabase em 01/12; permissões verificadas (anon sem execute, authenticated com execute; search_path fixo). Código incluído na publicação pela main; acompanhar o workflow. Não foi feito teste acompanhado nos dois celulares reais; o diagnóstico da sala e os testes locais sustentam a correção da passagem, não uma declaração de teste multiplayer físico completo.
