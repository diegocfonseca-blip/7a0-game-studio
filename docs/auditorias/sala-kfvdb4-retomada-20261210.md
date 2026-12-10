# Sala KFVDB4 — regressão de estado e callbacks encerrados

Base examinada: `55d14cc2` (main em 10/12/2026). Implementação isolada na branch
`fix/sala-kfvdb4-retomada-20261210`; nenhuma alteração do banco real.
Após a revisão, Diego autorizou a publicação: “Pibkique ué”. Antes de publicar,
a correção foi integrada sobre `7398434b`, preservando as mudanças recentes de
chat e Comunidade. O texto abaixo registra a investigação e seus limites.

## Relato e limites da investigação

Relato: lag, retorno ao menu e ao envelope cego depois do fim do leilão,
interrompendo a escalação; o Osasco foi citado pelo dono do jogo.

Consultas somente de leitura encontraram telemetria da sala entre aproximadamente
03h20 e 03h31 UTC (00h20–00h31 de Brasília), incluindo tentativas de recuperação
em Convocação e Monte. A linha da partida já não estava em `game_rooms` nem no
registro de limpeza consultado, inclusive ao procurar pelo identificador anotado
na telemetria. Não foi possível reproduzir a partida histórica ou o aparelho do
Osasco. Não atribuir a ele um erro específico nem afirmar a causa exata do lag.

Os quatro registros de saída encontrados usam o caminho `saiu_por_conta_propria`;
isso identifica a função executada, não explica a motivação do jogador. Neles,
`screen=season` e `phase=reveal`: o campo `phase` pode continuar com o valor do
leilão após começar o campeonato, portanto essa combinação não prova regressão.
Não havia crashes de React registrados na janela agregada 03h15–03h40 UTC.

Uma consulta que relacionaria perfis individuais e telemetria foi rejeitada pela
revisão automática por envolver dados pessoais. A investigação prosseguiu apenas
com estatísticas agregadas, código e transporte simulado; sem contornar a rejeição.

## Falhas reproduzidas e correção

1. O receptor conferia a sequência de uma fotografia completa apenas quando ela
   tinha a mesma base da anterior. Ao receber A/leilão, B/campeonato e novamente A,
   aceitava A e devolvia a tela ao leilão. O teste novo falhou antes da correção.
   Agora cada instância de emissor informa `e` opcional, com sequência crescente
   entre bases. O receptor guarda as últimas sequências por emissor, limitadas
   a 64; versões antigas continuam aceitas e bases legadas já substituídas são
   lembradas em um conjunto também limitado. Duplicatas antigas não pedem outra
   fotografia desnecessariamente. A identidade de emissor não decide coroa nem
   bloqueia atualizações novas de outro aparelho por ordem de chegada/relógio.
2. Fotografias de navegação local podiam ser recebidas como partida. Agora envio
   e recebimento recusam Home, Lobby, Setup, Álbum e Ranking, estados sem elenco,
   estados explicitamente solo e fotografias de outra sala. Volta legítima à
   espera/saída continuam nos comandos e consultas de status existentes.
3. Callbacks já enfileirados de um canal encerrado podiam aplicar estado, ação,
   expulsão, presença ou passagem manual de comando em outra sala. Esses caminhos
   conferem se o canal ainda pertence à sessão ativa; a limpeza não apaga a
   referência de um canal mais novo. A caixa do dono também descarta ações após
   sua limpeza. Inscrição só anuncia presença após `SUBSCRIBED`, reconferindo a
   sessão depois da consulta assíncrona de identidade.

Sem mudar resultado, OVR, catálogo, prazos, regras de lance, permissões de banco,
salvamento ou eleição de dono. Não acrescenta heartbeat/polling. Sem alteração
visual. O pequeno campo opcional de transporte é ignorado por clientes antigos.
F5 legítimo continua aceito, inclusive começando um leilão novo com sequência 1.
Pacotes corrompidos não aposentam a última base válida.

## Verificação

- `scripts/testa-radio-sem-retrocesso.mts`: regressão demonstrada antes e
  corrigida depois; 20 receptores, bases não vistas fora de ordem, versão legada,
  reinício do emissor, emissores alternados, perda de pedaço, corrupção e recuperação.
- `scripts/teste-radio-retomada/rodar.mjs`: Chromium em 390 e 1440 px, com
  **EscProvider real** e Supabase substituído por transporte em memória. Pacote
  atrasado não volta à fase anterior; navegação local não vira menu remoto;
  identidade local preservada; tática enviada ao dono, aplicada pelo reducer e
  recebida de volta; canal antigo não muda a nova sala nem sua coroa; expulsão
  explícita no canal atual continua funcionando. Nenhum erro de página nos testes.
  Requisições externas abortadas; nenhuma conta ou sala de produção utilizada.
- Simulador existente com `--pedacos --cenario envelope-liga --seeds 3`:
  nenhuma falha. `--cenario clubes --seeds 2`: nenhuma falha.
- `node scripts/testa-canal.mjs`, `node scripts/checa-vigias-online.mjs` e
  `node scripts/testa-congela.mjs`: passaram.
- `DEPLOY_BASE=/ VITE_ONLY_GAME=escalacao npm run build`: passou, incluindo
  TypeScript. Avisos existentes de tamanho de chunks/imports dinâmicos.

### Falhas preexistentes verificadas também no código original

Uma segunda worktree sem esta correção, exatamente em `55d14cc2`, confirmou:

- `testa-sala-online.mjs`: duas expectativas de código visual/navegação antigas
  não correspondem às telas atuais (quantidade de chamadas de `chamarMaisGente`
  e classe `ll31-bottom-nav`). Os mesmos dois erros ocorrem antes e depois.
- Simulador `liga-draft`, sementes 1 e 2: acusa `DRAFT-NOME-REPETIDO` (exemplo:
  Gonzalo Montiel em dois times). O mesmo erro já ocorre no baseline. É uma
  pendência separada de catálogo/regra da simulação, não causada pelo transporte;
  não foi corrigida neste pacote nem atribuída à sala KFVDB4.

Não afirmar que a suíte inteira está verde, que todos os problemas da sala foram
reproduzidos, nem ganho de FPS em telefone físico.

## Reproduzir e reverter

Teste puro: `npm run radio-sem-retrocesso`.
Para o navegador, iniciar Vite em `127.0.0.1:4337` com `DEPLOY_BASE=/` e executar
`node scripts/teste-radio-retomada/rodar.mjs`; porta alternativa via `TEST_ORIGIN`.

Reversão: reverter apenas o commit desta branch. Sem migração, reparo de saves,
recarregamento forçado de clientes ou ação administrativa na sala real.
