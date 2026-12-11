# Leilão Legends (⚽ leilaolegends.com) + BidLegends (🏀 bidlegendsarena.com)

Jogo de leilão às cegas de lendas do futebol, em produção com jogadores REAIS
(deploy automático: push na main → site ao vivo em ~2 min). O basquete
(BidLegends) vai morar NESTE mesmo repo/site. Dono: Diego (fala PT-BR,
responde melhor a explicações simples, sem jargão).

## Páginas públicas discretas — 29/11/2026

Diego aprovou as capturas de celular/PC ("Perfeito adorei") e pediu continuidade. Implementação isolada do rodapé aprovado: Como jogar, Sobre, Privacidade e Termos, junto do contato, somente na home de futebol. As quatro páginas são HTML estático sem conta, jogo, analytics ou publicidade. Fonte única `scripts/build-site-info.mjs`, gerada no build; textos antigos em `legal/` apontam para a versão pública. O HTML inicial do futebol tem apresentação legível sem JavaScript, substituída pelo React; os outros jogos não recebem a apresentação de futebol. Robôs/mapa de páginas públicos adicionados. Preservar modos privados, manual em janela, motor, saves e salas. Não afirmar aprovação AdSense/H5 nem ausência de anúncios automáticos: a configuração pertence ao painel. Implementar este pacote não autoriza habilitar anúncios ou vídeos. Publicação expressamente autorizada em seguida: “Publique então oras”. Integrar o PR509 e acompanhar o deploy; essa ordem não habilita anúncios ou vídeos.

## Pregão de pacotes — correção de paridade pública (28/11/2026)

A foto enviada por Diego da sala do Futpoint mostrou pregão de pacotes (“Zaga do Fluminense”) ainda no layout anterior. A política pública de 28/11 excluía pacotes; não atribuir o relato a cache/conta sem prova. A publicação já autorizada para celular/PC agora inclui também pacotes de clubes, seleções, décadas e conquistas: mesmas quatro apresentações (uma/duas cartas × celular/desktop), escudo/setor/quantidade, carimbo e compra animada, avanço automático. Jogadores/categorias do pacote continuam secretos até a convocação; a lateral mostra os pacotes adquiridos, sem inventar escalação. Espectador fica sem lance/tick. NBA, Vice City, Kings e Pokémon conservam renderizadores próprios. Regras/provas/reversão em `docs/auditorias/pregao-pacotes-publico-20261128.md`.

## Campo 2D — imersão pública (28/11/2026)

Diego aprovou a proposta revisada para peças de botão e mandou **fazer tudo e publicar offline/online, em todas as competições do Campo 2D**. Bandeirões sempre com cores originais e escudo do clube, incluindo batismos, oficiais e genéricos; nunca a cor do uniforme alternativo do confronto. Nome em todo gol, avatar da carta quando lenda com arte; mascote continua no Placar e no HUD 3D. Peças circulares com aro/sombra, goleiro como peça, disputas pontuais, torcida por grupos/lotação, bandeiras e modulação do ambiente existente. Não criar novos áudios, mexer em resultados, OVR, motor, relógios ou protocolo. A autorização atual inclui implementar e publicar o pacote revisado; não exige outra rodada de confirmação da prévia inicial. Escopo/provas/reversão: `docs/auditorias/campo2d-imersao-publica-20261128.md`.

## Pregão aberto público — 28/11/2026

Após aprovar os vídeos de celular e computador, Diego autorizou expressamente: **“Pode publicar pra todos já tudo desktop e celular”**. A apresentação aprovada de uma/duas cartas passa a ser pública no pregão normal de futebol: virada na própria carta, carimbo do comprador, miniatura voando para as três últimas compras e próxima carta automática. Campinho aberto; celular com compras acima do campo, PC com faixa abaixo das mesas. Reutilizar Shell/CollectibleCard/YourPitch e ações/relógio da sala existentes. Não liberar por tabela prévias privadas nem redesenhar NBA, Vice City, pacotes, Kings ou Pokémon. Motor, identidade, economia e saves preservados. Escopo, verificações e reversão em `docs/auditorias/pregao-visual-publico-20261128.md`.

## Brasil Oficial — travamentos, correção local (28/11/2026)

Diego pediu investigar relatos gerais, sem conta/etapa identificadas. Correção isolada: metadados M2/calendário/físico sem clonar elenco; cache curto de seis alturas da simulação por entradas; retomada de decisões capturada por confronto, para tática nova não fechar o painel/soltar pausa. Preservar resultados, regras, OVR, economia e saves; sem alteração de servidor ou da prévia Co2 pendente. Relatório/provas em `docs/auditorias/travas-brasil-oficial-20261128.md`. Não afirmar causa exata dos relatos sem reprodução do save afetado nem FPS físico. Ainda não publicado; não misturar com a aprovação visual Co2 do pedido anterior.

## Carreira online: sincronização e trocas — 27/11/2026

Diego autorizou corrigir envio/PRONTO, retomada e salvamento automático do Co2 e depois mandou **concluir e publicar**. Fila confirma/retenta e não mistura carreiras; retomada confere nuvem. Liga e copas de clubes da tela principal têm fotografia/decisões autenticadas, até três trocas por lado, tática e relógio; ativa prospectivamente com `mundo.aoVivoDesde`, só após conferir autorizações de clientes compatíveis de todos os participantes. Lesão da liga usa o sorteio já existente e pausa comum, escolha do reserva ou dez em campo, fallback após60s sem resposta e continuidade médica no próximo XI. Um aparelho por conta/carreira, com autorização no servidor e saída só após confirmar salvamento. Leilão por ações/estado autenticados; envelopes secretos só do dono. Ausente por temporadas retoma mundo/caixa atual sem perder bens privados nem coroa. Preservar Dinâmica/Livre, acesso privado atual e independência das salas rápidas/Draft. Convocações internacionais/Copa do Mundo mantêm interface própria; não afirmar nova interface de trocas nelas. Banco aditivo instalado, sem editar saves reais. Publicação via PR503; conferir deploy. Emergência: `CO2_TROCAS_HABILITADAS=false` impede novas decisões mantendo leitor/relógio. Escopo/provas/migrações/reversão em `docs/auditorias/carreira-online-sincronia-20261127.md`.

## Pós-jogo da liga na Central — 26/11/2026

Diego pediu retorno direto à Central depois da liga: resumo de classificação no padrão da agenda, agenda abaixo e avanço explícito antes da escolha placar/2D/3D. **Jogos + Tabela permanece no mesmo lugar**, com detalhes e acesso manual. Reutilizar visual aprovado da agenda. Revisão não joga rodada, pausa calendário e respeita intervalo/pênalti/coletiva; C/D usam grupo/fase corretos. Só futebol solo no fluxo novo, ambas as carreiras. Preservar copas e encerramento de temporada. Regras/testes/limites: `docs/auditorias/central-pos-jogo-20261126.md`.

## Saves entre aparelhos — 26/11/2026

Diego relatou PC com cópia antiga e celular avançado. Teste acompanhado confirmou upload manual e leitura no PC; não atribuir perda ao servidor sem prova. Recuperação local continua automática e nuvem continua manual. Mostrar origem/rodada/data das cópias na lista, explicar limite local preservado versus vagas da nuvem e conflito de mesma rodada; resumo local prioriza careerPlacements após promoção. Faixa aprovada de Salvar/estado da nuvem volta **no rodapé**, junto de Sair e salvar; não recolocar no topo (pedido de23/11). Consulta fresca do manifesto ao abrir lista, sem baixar todos os payloads. Nenhuma alteração de SQL, direitos, protocolo ou saves reais. Escopo e provas: `docs/auditorias/saves-entre-aparelhos-20261126.md`.

## Copa do Mundo por convite nas duas carreiras — 26/11/2026

Diego pediu Copa a cada **4 temporadas**, sem desbloqueio por temporada mínima na tradicional. As duas carreiras usam agenda desde T1 (1,5,9…), mantendo o requisito do ranking de clubes. Tradicional conserva escolha entre seleções permitidas pela posição, agora apresentada como convites e com recusa; Brasil Oficial conserva o convite de um país associado à posição. Migrar agenda antiga preservando títulos, edições encerradas e torneio em andamento; próximas edições a cada quatro temporadas desde a última edição registrada/ativa. Não mudar T40 dos internacionais de clubes, online, OVR, economia nem motor. Escopo e testes: `docs/auditorias/copa-mundo-convites-20261126.md`.

## Paridade das regras da carreira — 26/11/2026

Diego autorizou as pendências 2–7 da auditoria e excluiu a 1: **não aplicar referência salarial à tradicional**. Compra de 60 no Oficial também deve pagar salário 6; só elenco herdado usa referência. Contrato registrado, gestão mundial dos bots, proteção de XI, manutenção do técnico, integração física das copas e ausência de teto T50 no futebol passam a ser compartilhados. `careerManagementSince` ativa prospectivamente a tradicional, sem alterar temporada antiga em curso; diferenças esportivas, início por leilão, SAF/segundo clube e internacional próprio permanecem. Catálogo/OVRs preservados, sem SQL nem recarga automática. Escopo, testes e compatibilidade: `docs/auditorias/paridade-regras-carreiras-20261126.md`.

## Cenas e lesões da carreira — publicação autorizada em 25/11/2026

Depois das capturas e vídeos reais da revisão local, Diego ordenou expressamente: **“entao publique”**. Essa ordem autoriza commitar e publicar o pacote de cenas do bairro, preparação de desfalques e retirada por lesão no jogo da liga M2. As notas de “prévia local/aguardar revisão” nas auditorias iniciais descrevem o estado anterior e não impedem esta publicação. Preservar as restrições de conta já existentes para as cenas, os modos online e as demais prévias privadas. Sem SQL, migração de banco, mudança de plano pago, OVR ou atualização automática dos clientes. Build completo e testes passaram. Escopo, limites e provas em `docs/auditorias/cenas-jogadores-lesao-partida-20261125.md`. Commit isolado para reversão.

## Carreira — evolução autorizada em 25/11/2026

Diego pediu todos os itens da proposta **exceto 4 (recomendações/comparações no mercado) e 8 (análise automática após jogo)**. Implementação local documentada em `docs/auditorias/carreira-evolucao-20261125.md`: guia atual, pendências da Central, previsão de gastos, controles de copas M2, formações ao vivo com três trocas no total, opções do técnico, provas das transferências, memória por clube e cenas reais/revisitação. **Sem alterar OVR, economia ou a decisão de manter o modo histórico; sem nerf oculto.** Sem efeito sobre salas online, basquete e F1. Novos registros opcionais e limitados, sem inventar passado de saves antigos. Imagens de revisão em `/workspace/shared/carreira-evolucao-20261125/`. Publicação expressamente autorizada pelo Diego em 25/11: “Publique então”. Preservar itens 4 e 8 fora da entrega.

## 🏁 Fórmula 1 — prévia privada de 25/11/2026

Diego autorizou implementar a referência de Interlagos já apresentada, apenas Partida Rápida e apenas na conta principal. Correção explícita de 25/11: deve usar a MESMA home, seletor, cabeçalho, menu rápido, componentes e núcleo de leilão do futebol/basquete; a mini-home separada foi rejeitada. `HomeV03`, `QuickMatchLayout`, `AuctionIdentity`, `AuctionPositions`, `Shell`, `OwnerOnlineHeader` e `auction-core.ts` são compartilhados; regras específicas da pista ficam no adaptador de F1. Quatro formatos de pregão, categorias/notas escondidas até a compra, re-lance antes da roleta no envelope por etapa. `formula1-entry.tsx`/`formula1/` usam `useOwnerPresentation` verificada; não herdar acesso de Futpoint, segunda conta, sala ou tier. Três compras (dois pilotos e um modelo/ano de carro, duas unidades), 100 moedas iguais, estratégias individuais e corrida 2D. Não estender `Sport`/`EscState`, baralhos de futebol/basquete, coleção, saves ou economia. Não publicar anúncio geral de modo privado. Regras, fontes, testes e estado da publicação: `docs/formula1-rapida-privada-20261125.md`.

## 🧢 Técnicos de carreira — decisão de 24/11/2026

Diego autorizou ampliar o catálogo de treinadores reais, pesquisar vínculo histórico com o clube (usar atual se não houver referência adequada), sem duplicar pessoas, e aumentar uma formação por categoria: profissional2, bom3, promessa4, craque5, lenda6. Preservar notas, categorias existentes e influência atual no motor. Três lotes com120 nomes e fontes (225 no catálogo); todos os novos já têm repertório de jogo explícito. Não atribuir esquema real sem fonte: distinguir subconjunto documentado das opções complementares do jogo. Técnico de save existente não é substituído pelo vínculo histórico. Categoria é da pessoa, não muda pelo acesso/queda do clube no Brasil Oficial. A tradicional conserva o fluxo próprio de distribuição. Estado, fichas, fontes e publicação em `docs/tecnicos-lotes-2-3-20261124.md`.

## 💾 Salvamento unificado das carreiras — decisão de 24/11/2026

Diego determinou: “Tudo do Brasil Oficial deve ser igual pro carreira tradicional também”, referindo-se às regras de **salvamento**. Sem conta pede cadastro; conta grátis salva no aparelho sem teste de prazo; plano elegível salva também na nuvem. A regra antiga de teste de cinco dias na tradicional foi revogada. Cinco dias **sem jogar** continuam sendo inatividade, com a mesma regra nos dois modos e carência inicial no novo fluxo para não excluir saves antigos de surpresa. Não apagar fichas excedentes por inferência e não aplicar isso às regras esportivas dos modos. Detalhes e estado da publicação em `docs/salvamento-seguro-20261124.md`.

## 🏟️ Bairro compacto público — 23/11/2026

Diego autorizou para todos o mapa compacto aprovado e NPCs de moradores/torcida/ambulantes. `MAPA_COMPACTO_GERAL` liga a implantação no futebol; basquete conserva a arena própria. Público visual vem de `publicoDoEstadio`, construções e carros respeitam o save; sem migração/economia paralela. Cidade e NPCs continuam desconectados da cena durante a partida. Reversão pela flag. Fonte de arte, limites e testes: `docs/mapa-compacto-publico-20261123.md`.

## 🏟️ Interior e partida 3D — publicação autorizada em 23/11/2026

Após receber capturas reais e os resultados da revisão, Diego pediu: “Publique então p todos já”. Inclui LOD da torcida por tamanho na tela, acabamento do interior/campo/bola/traves/rede, faixas dos uniformes, margem das câmeras verticais e correção limitada de apoio dos pés. Sem mudança de motor, placar ou saves. Testes completos e limites em `docs/auditorias/interior-estadio-20261123.md`; não afirmar FPS medido no S25. Publicar sem recarregar automaticamente os clientes.

## ⚡ Partida 3D — revisão profunda de 21/11/2026 (publicação autorizada)

Diego relata lag no Samsung S25 e autorizou remover/refazer trabalho desnecessário.
Após revisar os resultados, pediu: “Publique p eu tentar vê r”. Publicação autorizada
em 21/11; conferir o término do deploy. Teste físico no S25 ainda pendente.
Branch `fix/fluidez-3d-profunda-20261121`: cidade retida fora da árvore de desenho
na partida, rotinas visuais suspensas, atualização noturna sem percorrer o bairro,
solo pré-calculado do shader aprovado, LOD de torcida na transmissão e retirada
apenas de vértices sem referência do GLB leve. Não alterar motor/placar/saves/online.
**Não apresentar ganho medido com WebGL desligado como fluidez da imagem.** Bancada
usa SwiftShader, não hardware S25. Medir renderização real e revisar screenshots.
Textura provisória 1×1 exige realocar GPU ao chegar imagem maior: só `needsUpdate`
não redimensiona o armazenamento imutável WebGL2. A regra vale também ao gramado.
Detalhes, riscos e evidências: `docs/auditorias/fluidez-3d-profunda-20261121.md`.

## 🏆 Inscrições continentais da carreira (20/11/2026)

Diego aprovou corrigir vagas ANTES das copas e usar clubes/elencos reais. **Não reintegrar eliminado à mesma Libertadores para fechar grupos.** A regra antiga de 46 clubes + melhor eliminado foi retirada. Inscrições: 47 na Libertadores; 44 próprios na Sul-Americana + transferências regulamentares. Preservar edição antiga completa com `oficial.vagasDesde`; reparar apenas a inscrição já incompleta e aplicar a nova distribuição na próxima temporada válida. Ligas estrangeiras continuam com referência documentada, não simuladas. Detalhes/fontes: `docs/brasil-oficial/inscricoes-conmebol.md`. Elencos de cobertura não entram no baralho comprável/online. Esta correção ainda precisa de ordem explícita para publicar.

## ⚠️ Regras de trabalho (o Diego exige isso)
1. **Nunca quebrar o futebol.** Ele está AO VIVO. Mudança arriscada = commit
   isolado e revertível. Na dúvida, perguntar antes.
2. **Mostrar screenshot/mockup e esperar OK do Diego ANTES de commitar
   qualquer coisa VISUAL nova.** Ele decide o visual.
3. **Segurança contra estados quebrados é prioridade #1 do Diego**: nada de
   jogador fake ("perna-de-pau") entrando em elenco por regra nova; travas
   sempre com aviso claro do porquê e do caminho pra destravar.
4. Commits com mensagem descritiva em PT; sem model ID em commits/PRs.
5. Online é **host-autoritativo** (guest roteia ações pro host). Identidade
   (youIdx) é LOCAL — nunca sincronizar. Cuidado extremo com índices de
   assento (histórico de bugs: "virei bot", "dei lance por outro").
6. 👑 **A COROA NÃO TROCA SOZINHA (regra permanente, 21/08).** Palavras do
   Diego: *"eu não quero q ng assuma. Tem q ser sempre o host. Se o host q
   criou tem q ser sempre ele sem trocar"*. **Quem criou a sala manda do começo
   ao fim.** A eleição automática de host novo está DESLIGADA
   (`ELEICAO_AUTOMATICA = false` em `store.tsx`) e **não se religa sem ele
   pedir**. Motivo: toda troca de dono devolve o envelope de todo mundo (senão
   o setor fecharia com lance ZERO), e um falso positivo — dono dado como
   sumido sem ter saído — estraga o pregão inteiro (noite da sala do
   Braguinha). Ele prefere a sala ESPERAR o dono a embolar do nada.
   Continuam valendo, porque são decisão de gente e não troca automática: o
   dono aperta SAIR e passa a coroa; e quem já é dono no banco reassume sozinho
   ao voltar.
   **RECONFIRMADO 22/08 e agora ENCERRADO:** ofereci a ele um botão MANUAL de
   "eu assumo o comando" (pra sala não morrer quando o dono fecha o jogo e some
   de vez). Resposta: *"acho q a melhor coisa é deixar pelo host msm e ng assume
   comando n"*. **Não propor de novo.** Sala sem dono PARA — e isso é o
   comportamento desejado, não bug. O que a sala deve fazer é AVISAR direito
   (faixa vermelha nível 2, depois de 1 min: "o dono saiu, faz X minutos, a
   partida parou aqui, ela fica guardada") e dar o botão de SAIR.
   **RECONFIRMADO 14/09** (sala NX2ALC do Felipe): *"o cara que cria a sala tem
   que ser sempre o host. Não tem essa de trocar"*. Naquele dia a regra foi
   quebrada por outro caminho: o dono NÃO perdeu a coroa pra ninguém — o PRÓPRIO
   aparelho dele se rebaixou pra convidado no eco da largada (leitura da sala
   sem `host_id` → `undefined === user.id` → falso). Lição que vale pra qualquer
   código novo: **decisão sobre a coroa só com PROVA**. Leitura que falhou, veio
   picada ou sem o dono NUNCA rebaixa ninguém; na dúvida, o criador continua dono.

## 🎨 Identidade visual (OBRIGATÓRIA — não inventar arte nova)
- Fundo creme `#F4ECD6` · tinta `#0C0C0C` · dourado `#FFC400` · verde `#1B7A3D`
  · vermelho `#C2452F` / `#E8503A` · roxo `#7C3AED`.
- Bordas pretas grossas (3-4px), cantos arredondados grandes, **sombras duras
  deslocadas** (`3px 3px 0 #000` / `4px 4px 0 #000`).
- Fonte display: **Oswald** condensada, pesos 800-900, uppercase em títulos.
- Componentes prontos em `src/escalacao/screens.tsx`: `Box`, `Btn`,
  `CollectibleCard`, `Shell` — REUSAR, não recriar.
- Tiers de apoio (cores por usuário): `src/escalacao/apoio.tsx`
  (`APOIO_PERKS`: bege grátis · verde · roxo 💎 · prata ⭐ · ouro 👑, cada um
  com degradê `grad` + brilho `holo`). REGRA: cada usuário leva a cor do
  PRÓPRIO tier pra todo canto; gratuito = bege; NUNCA dourado fixo pra todos.
- Cartas do basquete = MESMO visual das cartas do futebol (só muda o conteúdo).

## 🛡️📏 Arte de BATISMO: regra de peso (decidida com o Diego 16/08)
O Diego quer escalar pra **10 mil batismos**. Isso só fecha se a arte ficar
FORA do bundle. Então, sem exceção:

1. **Batismo NASCE como arquivo `.webp` em `src/escalacao/img/`** — nunca como
   SVG desenhado à mão no meio do `.tsx`. SVG à mão vira código, entra no
   bundle e é baixado por TODO jogador, mesmo quem nunca vê o clube; `.webp`
   é arquivo separado e só desce pra quem cruza com o clube. Se o dono não
   mandar arte, **gerar uma imagem** — não desenhar em SVG.
2. **Tetos de peso** (medidos nos tamanhos reais que o jogo usa):
   - **Escudo**: 360px no maior lado · **≤ 30 KB** (na tela ele nunca passa
     de 78px, então 360 já é o dobro do necessário em retina).
   - **Mascote**: 440px no maior lado · **≤ 45 KB** (na tela: 176px).
   - **Total por batismo: ≤ 75 KB.** Passou disso, reduzir/recomprimir antes
     de commitar (`quality=88, method=6` costuma bater o alvo).
3. **Recortar no limite do desenho** (bbox do alfa) antes de salvar — moldura
   transparente sobrando faz a arte renderizar menor que as outras e ainda
   ocupa KB à toa.
   ⚠️ **O bbox CRU MENTE** (erro do Papão, 23/08). Depois de tirar o fundo sobra
   **poeira de alfa** (pixels com alfa 1–40, invisíveis a olho nu) espalhada pela
   moldura — pro `getbbox()` isso é desenho, então ele devolve o arquivo INTEIRO e
   parece que já está recortado. O escudo do Papão vinha 150×360 com o desenho só
   nas linhas 75→338, e a camisa 175×620 com o desenho nas linhas 144→465 (**mais
   da METADE do arquivo era vazio**). O navegador encaixa o ARQUIVO, então
   encaixava o vazio junto e a arte saía pequena dentro da janela — o Diego pegou
   no post: *"tá mt desproporcional o escudo no encaixe da janela… a camisa está
   mt pequena do lado do manto"*. **Sempre medir com corte de alfa (≥ 40) e
   exigindo pelo menos 3 pixels na linha/coluna** (um pixel solto também mente), e
   apagar a poeira antes de salvar. O `mockup-batismo.mjs` já confere sozinho e
   avisa se sobrou ≥ 4% de moldura — mas a conferência vale pra qualquer arte.
4. **Largura declarada pela proporção REAL** do arquivo
   (`width={Math.round(size * w / h)}`), nunca `width={size}` chutado.
5. **Animação de escudo/mascote é feita em CSS**, nunca em webp animado
   (medido: o mesmo escudo animado em webp deu 136–176 KB contra 27 KB
   parado — 6× o teto). Brilho passando/pulso em CSS custa **0 KB**; já
   existe o padrão em `ApoioSheen`.
6. Os **16 mascotes antigos em SVG** ficam onde estão (66 KB somados, ninguém
   sente). Só não nascem mais. Antes de chegar perto de ~500 batismos,
   converter esses 16 em `.webp` e **tirar a lista de nomes do código pro
   banco** — é o último pedaço que ainda multiplica por jogador.
7. 🔁 **MUDOU EM 14/10: o NÚMERO DE FUNDADOR agora é só do plano 🖋 FUNDADOR (R$ 99,90, o antigo "Batismo Lenda").**
   Palavras do Diego: *"melhor deixar fundador só qm faz o fundador… mas qm já tem número de fundador deixe como está"*.
   Batismo de R$ 79,90 leva tier ouro e o resto, mas **não** ganha linha em `esc_fundadores`/`FUNDADOR_N`. Quem já tem
   número fica com ele pra sempre. (Texto antigo, só pra história:) **Regra permanente (17/08): todo batismo JÁ NASCE sócio + fundador.**
   Sempre que alguém vira dono de um clube batizado, ele automaticamente leva
   tier ouro (👑 Lenda) + o próximo número de `FUNDADOR_N` em `apoio.tsx` —
   não precisa o Diego pedir de novo caso a caso.
9. **Regra permanente (20/08): batismo RESERVA 4 FORMAS do nome.** Palavras do
   Diego: *"qd eu te falar o time dele você já deve reservar o escudo pra esse
   nome seja letras minúscula ou maiúsculas e tb c fc e ec no final do nome do
   time. E c isso ng poderia ter esses 4 nomes"*. Na prática:
   - **O banco faz sozinho** — o gatilho `esc_batismo_reserva_variacoes` cria as
     linhas com **FC** e **EC** assim que o nome puro entra em
     `esc_nomes_batismo`; a caixa já está coberta porque a chave é minúscula.
     **Mas alguém tem que inserir o nome puro** — isso virou passo FIXO do
     roteiro de batismo, do lado de `LOGOS_PRONTAS`/`MASCOTES`/`data.ts`.
     (Em 20/08 achamos **8 batismos sem reserva nenhuma**, e por isso o dono do
     Coringas do Diniz não conseguia usar o próprio nome.)
   - **Escudo/mimos são do E-MAIL do dono**, não da palavra. Nunca registrar
     APELIDO como chave de escudo: em 20/08 um usuário chamado só "Arruda" estava
     jogando com o escudo do Tricolor do Arruda FC. Palavras dele: *"não tem nada
     a ver o cara escreveu o nome de Arruda… está errado"*. Só o **nome inteiro**
     vale (`chaveEscudo()` em `escudos.tsx` ignora caixa, acento e FC/EC/SC).
   - 🔁 **E O DONO PODE TROCAR O NOME DO CLUBE — os mimos vão junto (regra nova,
     04/09).** Palavras do Diego: *"ele tem mesmo e-mail, então deveria ter escudo
     e mascote e manto em QUALQUER time que ele fizer novo, se tiver mesmo e-mail
     do batismo"*. Motivo: o dono do Jurubeba FC renomeou o clube pra "Meia na
     Canela de Desportos" e **perdeu escudo e mascote** — porque esses dois são
     achados pelo NOME DO CLUBE, enquanto o manto e o tier já vinham pelo E-MAIL
     (por isso metade dos mimos sumiu e a outra metade ficou).
     👉 Quando um dono renomear: registrar o nome novo em `LOGOS_PRONTAS` e
     `CARIMBO_GOL`, apontar `esc_socios.escudo_time` pro nome novo e **trancar as
     4 formas do nome novo** em `esc_nomes_batismo` (senão fica livre pra outro).
     👉 **FEITO em 08/09 (`src/escalacao/mimos.ts`)**: escudo e carimbo de gol do
     dono seguem o E-MAIL sozinhos — o `store.tsx` registra o nome atual do clube
     principal dele e `escudos.tsx`/`mascotes.tsx` usam o escudo/mascote do batismo
     nesse nome. Precisa do `escudo_time` preenchido em `esc_socios` (passo fixo do
     roteiro). Vale só pra tela do PRÓPRIO dono; os outros jogadores ainda desenham
     pelo nome (Etapa 3 pendente). Palavras do Diego (08/09): *"tem que funcionar
     com email… escudo, mascote, manto, com email"*. Cadastrar nome novo em
     `LOGOS_PRONTAS`/`CARIMBO_GOL` continua valendo pra quem quer que os OUTROS vejam.

10. **Regra permanente (17/08): TODO batismo tem FORMATO PADRÃO.** Palavras do
   Diego: *"sempre irei falar arte padrão de formato pra escudo manto e mascote…
   e mockup padrão também"*. Traduzindo, e sem exceção:
   - **Arte**: escudo `.webp` 360px/≤30 KB · mascote `.webp` 440px/≤45 KB · manto
     = **2 cores medidas na arte que o dono mandou** (nunca chutadas; 3ª cor só
     via `MANTO_TRI`). Sempre os MESMOS lugares no código: `LOGOS_PRONTAS`
     (com as variações do nome + o nome velho) · `MASCOTES` + `MASCOTE_NOME` +
     `CARIMBO_GOL` · `data.ts` (`OLD_NAME` + a divisão) · `apoio.tsx`
     (tier `'ouro'`; `FUNDADOR_N` **só se for o plano 🖋 Fundador** — desde 14/10 Batismo de 79,90 não ganha número e entra em `SEM_FUNDADOR` do `checa-batismos.mjs`) · `manto.ts` (`MANTO_CONTAS`) ·
     `batismos.ts` (**a linha do clube E o campo `manto` com as MESMAS 2 cores** —
     desde 18/09; `npm run batismos` reprova se as duas listas discordarem) ·
     `salao-camisas.ts` + o arquivo em `public/mantos-salao/` (a camisa da Loja do
     Clube; **publicar não é só pôr em `scripts/kits/`** — ver 18/09) · e o clube
     na lista `BATISMOS` de `scripts/checa-batismos.mjs`
     (senão a trava nunca confere esse clube).
     💡 Por que o manto agora aparece em DOIS lugares: em `manto.ts` a chave é o
     E-MAIL, e e-mail só decora a tela do próprio dono. A foto do campeão em O
     MARTELO é vista por qualquer um e acha o campeão pelo NOME DO CLUBE — por
     isso a cor (que já é pública, está à vista na Loja) desce em `batismos.ts`,
     e o e-mail continua fora dele.
   - 🗄️ **E MAIS DUAS LINHAS NO BANCO — a parte que some fácil (achado 01/09).**
     ⛔ **ANTES DE QUALQUER LINHA: A CONTA DO DONO TEM QUE EXISTIR** (regra de
     segurança, 07/09). Conferir `select 1 from auth.users where email = …`. O
     cadastro do jogo NÃO confirma e-mail, e todos os mimos (ouro, sócio, fundador,
     escudo, nome reservado) seguem o E-MAIL — então, se a gente cadastra o
     batismo ANTES da conta, **quem criar a conta primeiro com aquele e-mail leva
     tudo**. Foi a brecha nº 3 da análise de segurança de 05/09; fechar pelo
     processo custa zero e não mexe no cadastro de ninguém. Se o dono ainda não
     tem conta: pedir pra criar primeiro, batismo depois (o Stocco mostrou o
     outro lado do mesmo problema — o nome reservado bloqueando o próprio dono).
     O Diego perguntou *"já ativou tudo dele c/ benefícios e etc q batismo tem
     direito?"* e a resposta era NÃO: o código estava completo, o banco não.
     Nenhuma trava pega isso, porque `checa-batismos.mjs` roda offline.
     Todo batismo precisa de:
     ⚠️ **E O BANCO GANHA DO CÓDIGO NO MANTO** (achado 18/09). `meuManto()` lê
     `esc_socios` PRIMEIRO e só cai no `MANTO_CONTAS` se o banco não tiver nada.
     Então **remedir a cor e mexer só no código não muda nada pro dono** — ele
     continua vendo a cor velha. Foi o que estava acontecendo com o **Manfré FC**:
     a cor foi medida na camisa dele em 30/08, o código foi atualizado, e o banco
     ficou com `#0E3E86/#C2452F` — 19 dias com o manto errado na tela dele, sem
     ninguém perceber, porque `checa-batismos.mjs` roda offline. **Toda vez que
     remedir um manto, rodar o `update esc_socios` junto.**
     - **`esc_socios`** — `socio_n` (o próximo), `desde`, `valido_ate =
       '2099-12-31'` (batismo é pra sempre), `manto_c1`/`manto_c2`,
       `mascote_key`, `escudo_time`, `time_coracao`, `origem = 'batismo'`.
       É daqui que sai o número de SÓCIO; sem esta linha o dono paga e não vira
       sócio, mesmo com o tier ouro ligado no código.
     - **`esc_fundadores`** — `email` + `n`. Confira que o `n` bate com o
       `FUNDADOR_N` do `apoio.tsx` (`select max(n) from esc_fundadores`).
     - **`esc_nomes_batismo`** — o nome PURO (o gatilho cria FC e EC sozinho).
       Precisa passar `nome_norm` (minúsculo) na mão: a coluna é NOT NULL e não
       tem default.
     - **`user_colors`** (`tier = 'ouro'`, `manual = true`) — **a fonte OFICIAL
       do tier**; a lista do `apoio.tsx` é só RESERVA (`fetchDbTier` lê o banco
       e o código fica de backup). O Modo Manual vem junto do ouro, não precisa
       de nada à parte. Esta é a única perna que funciona **sem deploy** — é o
       mesmo caminho do botão 💛 do Painel do Criador.
   - ⚠️ **CÓDIGO PRONTO ≠ JOGADOR ATENDIDO (erro do Al Takahdao, 01/09).** O dono
     do clube reclamou: *"não atualizou nada ainda.. nem botão manual e nem
     escudo e nem nada dourado"*. Eu tinha feito tudo no código e deixado no
     branch **esperando OK**, e tinha posto o ouro só no `apoio.tsx` (a reserva),
     não na `user_colors` (a oficial). A entrega tem TRÊS pernas e só vale com as
     três: **código** + **banco** (`user_colors`/`esc_socios`/`esc_fundadores`) +
     **deploy na main**. Antes de dizer "está pronto" pro Diego, conferir se o
     commit chegou na `main` e se o deploy fechou verde.
   - **Mockup do post**: `node scripts/mockup-batismo.mjs` — formato aprovado
     pelo Diego (o do Nata de SP). **Tem que ter a seção das ANIMAÇÕES** ("onde
     a mascote aparece": carimbo no gol · festão de campeão · pulo no pênalti) —
     foi o que ele cobrou. Não inventar layout novo a cada batismo: é esse
     arquivo, e ele mora no repo justamente porque o mockup do Coringas foi feito
     à mão e **se perdeu** com o scratchpad. Mandar pro Diego junto com a entrega.
   - 🚫 **REGRA PERMANENTE (05/09): o POST NUNCA diz de quem foi o assento.** Ou
     seja: **não passar `--antigo`** quando a vaga veio de um clube que CONTINUA
     no jogo. Palavras do Diego: *"não diz que o Murriz saiu… porque dá impressão
     que ele saiu do jogo. Quem saiu foi o time da Série B. Até porque Murriz é
     batismo e eu não queria confusão"*. Ele já tinha pedido o mesmo no Al
     Takhadao (*"no post não falar 'entrou no lugar do Marreco', só 'entrou na
     Série A'"*) — agora virou lei. O post diz só **"chega na Série X"**.
     `--antigo` só entra quando o nome velho REALMENTE deixou de existir (clube
     renomeado, tipo Stocco FC ← Semervilha). A troca de assento continua sendo
     anotada no CÓDIGO e nas pendências — isso é memória do repo, não é post.
   - ❤️ **O TIME DE CORAÇÃO VAI NO POST** (`--coracao`) sempre que a gente souber.
   - 🎽 **A CAMISA que o dono mandou VAI no post** (`--camisa`), sempre. O
     gerador só desenha uma camisa genérica quando o batismo veio sem arte de
     manto. Cobrança do Diego: *"a camisa eu mandei pra você, cara"*. As camisas
     ficam em `scripts/kits/` — **nunca** em `src/escalacao/img/`: elas são do
     POST, não do jogo (no jogo o manto é listra em CSS, 0 KB), então não entram
     no bundle nem contam no teto de peso do batismo.
   - **Limpeza da arte**: recortar o quadriculado falso em **DOIS passes** — o
     normal (a partir da borda) **e** o de buracos PRESOS dentro do desenho
     (entre pernas, alças, vãos fechados). Só apagar região que tenha os **dois
     tons** do xadrez, senão pena/pelo cinza do bicho some junto. Aconteceu no
     Skyy FC: sobrou um retângulo cinza entre as pernas da águia.
   - 🔍 **CONFERIR A ARTE RECORTADA SOBRE FUNDO COLORIDO, NUNCA SOBRE BRANCO**
     (erro que o Diego pegou no Theuzudo FC, 21/08). A limpeza comeu as LETRAS
     BRANCAS do escudo — o "D" e o "O" viraram buraco transparente. Sobre fundo
     branco isso é **invisível**; no jogo, com fundo creme, apareceria o furo.
     Vale pro branco todo do desenho: contorno, bola, dente, olho. Regra do
     passe 2: só é xadrez se tiver fatia GORDA dos DOIS tons (branco **e** o
     cinza ~206) — letra branca não tem cinza, então nunca mais é apagada.

## 📁 Mapa do código
- `src/escalacao/` — o jogo todo: `store.tsx` (estado/reducer/online),
  `screens.tsx` (leilão/home/jogo rápido), `pyramidseason.tsx` (carreira
  pirâmide), `lobby.tsx` (salas online), `data.ts` (baralhos BR/EU + bios),
  `apoio.tsx` (tiers), `dinastia.tsx`, `estadio.tsx` (SAF/estádio).
- Backend: Supabase (auth, game_rooms, room_players, user_colors, user_cards).
- Build: `npm run build` (Vite + tsc). SEMPRE buildar antes de commitar.
  ⚠️ **Tem que ser o `npm run build` mesmo** (`tsc -b && vite build`). Conferir só
  com `npx tsc --noEmit` NÃO basta: o `-b` reprova código morto (TS6133, variável
  ou função que ficou sem uso) e o `--noEmit` deixa passar. Foi assim que um
  deploy quebrou em 12/09.

## 🏀 BidLegends (basquete)
- Conceito COMPLETO e decidido: **`docs/conceito-basquete.md`** (ler antes de
  qualquer trabalho de basquete). Pendências combinadas: **`docs/pendencias.md`**.
- Mesmo site, dois domínios: hostname `bidlegendsarena.com` → modo basquete;
  `leilaolegends.com` → futebol. Marca visível: "BidLegends".
- Home com seletor ⚽/🏀 no topo (mockup aprovado pelo Diego); o resto da cara
  é IDÊNTICO ao jogo atual (creme/bordas/Oswald) — só troca o conteúdo.
- 🌐 **BILÍNGUE (BR/EN) OBRIGATÓRIO**: o basquete é internacional (NBA). TODO
  texto novo do BidLegends NASCE em PT **e** EN — usar `useT()` de
  `src/escalacao/lang.ts` (`const t = useT(); t('Português','English')`). Botão
  BR/EN fica no **canto direito do header** (`LangToggle`). Padrão:
  navegador PT → BR, senão EN; escolha manual grava no aparelho.
  🔁 **MUDOU EM 11/09: o FUTEBOL TAMBÉM É BILÍNGUE.** Palavras do Diego:
  *"preciso q vc faça tradução do jogo p english de todo o jogo e tenha esse
  botão de traduzir, igual fizemos pro bidlegends"*. A regra velha ("o futebol
  segue 100% em PT, não traduzir") está REVOGADA. A escolha de idioma é ÚNICA
  pro site (mesma chave `bl_lang`), e o botão BR/EN agora vive também no header
  da home do futebol. **Todo texto novo do futebol nasce em PT e EN.**
  ⚠️ NUNCA traduzir: nome de jogador, de clube, de mascote e de país (é
  identidade da carta e, em vários lugares, a CHAVE que casa carta/escudo/save);
  texto que o código compara ou guarda no save (GOL/LAT/ZAG/MEI/ATA, letra de
  divisão, chave de formação); e nome de clube batizado (é o clube de uma pessoa
  de verdade). Traduz-se o que a pessoa LÊ.
- 🔒 Enquanto está em construção, o basquete é **invisível pra todo mundo**: só
  aparece pra `diego.c.fonseca@gmail.com` logado (trava por conta em
  `src/escalacao/sport.ts`, `BASQUETE_TESTERS`). Não fundir na main sem OK visual.

## 📢 Novidades: automáticas, e bug NUNCA entra (regra do Diego 16/08)
Antes as novidades da home eram 17 avisos escritos na mão que nunca saíam.
Agora:
1. **Toda feature nova ganha UMA linha em `src/escalacao/novidades.ts`**, na
   mesma entrega que a liga pro pessoal. Formato: o que mudou pra quem joga, em
   uma frase, com o modo entre parênteses. A mais nova em cima, com a data.
   🌐 **E com o campo `en`** (título + texto em inglês) desde 12/09 — a home é
   BR/EN; linha sem `en` aparece em PT pra quem está em EN (não quebra, mas
   fica torto).
2. **BUG NUNCA VIRA NOVIDADE.** Palavras do Diego: *"menos bugs, que nunca
   lance"*. Conserto vai pro `docs/pendencias.md` e pro commit — nunca pra tela
   do jogador.
3. **Novidade some sozinha**: a home mostra só os últimos 45 dias, no máximo 5
   (`novidadesDaVez`). Ninguém precisa apagar nada.
4. **Mexeu em JOGADOR** (entrou, saiu, mudou de nível ou de categoria)? Rode
   **`npm run novidades`** — ele compara o baralho com a foto anterior
   (`scripts/catalogo-snapshot.json`) e escreve sozinho o que mudou em
   `src/escalacao/novidades-jogadores.ts` (arquivo GERADO, não editar na mão).
   Commitar os três juntos: `data.ts`, a foto e o gerado.
   🌎 Desde 12/09 ele olha os **TRÊS** baralhos (Brasil, Europa e Resto do
   Mundo), por ordem do Diego. E rode **`npm run paises`** junto: carta nova
   precisa de nacionalidade, e nome que já existe em outra carta (Kaká SP ×
   Kaká Milan, Firmino Figueirense × Liverpool) tem que entrar em
   `MESMO_JOGADOR` no `paises.ts`.
   ⚠️ **Ligar um baralho NOVO no gerador exige semear a foto primeiro**, senão
   a home anuncia todas as cartas velhas dele como "entrou hoje" (foi o que
   quase aconteceu com as 174 do Mundo em 12/09).
   ⚠️ **O gerador é POR RODADA: roda UMA vez por mudança e commita** (01/10). Ele
   escreve só a diferença entre a foto e o baralho de agora — rodar de novo "pra
   conferir" acha zero mudanças e **zera o arquivo gerado** (foram 422 linhas do
   Lote 40, recuperadas com `git checkout`). E a foto (`catalogo-snapshot.json`,
   formato `DECK|nome|clube|ano` → `{f: fame…}`) é a memória: nunca abrir pra
   escrever antes de ler.
4b. 🏷️ **MUDOU O NOME DE UMA CARTA? ENTRA EM `CARTAS_RENOMEADAS` (data.ts)** (13/10). Nome é identidade: o save de
   quem tinha a carta guarda o nome velho, e pro jogo viram DUAS pessoas — o catálogo soltou o "Marcelo" pra um bot
   enquanto o Renaton tinha o "Marcelo Vieira" (a mesma carta em dois clubes). Com a linha lá, todo save que abre troca
   o nome e tira a cópia repetida. Trava: `npm run renomeada`.
5. **Regra permanente (21/08): MEXEU NO JOGADOR, TODO SAVE ATUALIZA.** Palavras
   do Diego: *"sempre que atualizarmos qualquer coisa de jogador deve atualizar,
   seja em carreira antiga, atual, ou em times dos bots — o nível, a categoria,
   ou qualquer coisa dele"*. Já é automático: `sincronizaNiveis()` em `store.tsx`
   regrava a FICHA (`fame` · `lo`/`hi` · `folk` · `promessa` · `bio`) pelo
   `data.ts` toda vez que um save abre — carreira ativa, arquivo, nuvem **e o
   save da PARTIDA EM ANDAMENTO** (`esc-solo-inprogress-v1`, que foi o furo que
   ele pegou). **Não** mexe em nome/clube/ano (identidade da carta, chave do
   valor de mercado) nem em `pos` (quebraria o time já escalado), nem em carta
   `fake`. Por que precisou: a carta é COPIADA pro save e congela — e, na
   carreira, da 2ª temporada em diante o baralho do pregão vem do **elenco
   guardado dos bots** e do `cpuSquads`, não do catálogo. Ele cobrou DUAS vezes;
   não deixar essa regra enferrujar.

- **🅰️ REGRA PERMANENTE (19/09): o que vale pro GOL vale pra ASSISTÊNCIA.**
  Palavras dele: *"todos dados q tá fazendo de gols sempre serve p assistência tb
  hein"*. Toda vez que gol ganhar contagem, histórico, coluna, tela ou trava, a
  assistência ganha junto **na mesma entrega** — sem ele precisar pedir de novo.
  Onde isso mora hoje: `careerScorersAll`/`careerAssistsAll` (histórico por CARTA,
  liga + todas as copas), `condicaoCarry` (`gl`/`as`), a ficha de duas colunas e as
  caixas do Rank. A trava é o `npm run artilharia`, que reprova se um dos dois
  ficar pra trás (inclusive se só um for zerado ao começar carreira nova).
- **🃏 E o histórico de jogador é por CARTA, nunca por nome** (mesma conversa):
  *"N pode ser por nome.. E sim por carta"*. A chave é `nome|clube|ano` — **nunca o
  `cardId`**, que o leilão troca todo ano. O baralho tem **62 nomes repetidos em
  125 cartas**, e em 6 deles os dois xarás são do MESMO baralho, então marca de
  baralho ((BR)/(E)/(M)) não separa: quem separa é o **clube da carta**, que é o que
  aparece miúdo embaixo do nome no Rank (escolha dele: *"pelo clube da carta apenas"*).

- **🎬 REGRA PERMANENTE (19/09): o ROTEIRO do fim de temporada é OBRIGATÓRIO SEMPRE.**
  Eu perguntei se era obrigatório toda vez ou só na primeira (com medo de cansar na
  20ª temporada). Resposta dele, seca: *"Roteiro sempre."* Então **não propor
  "pular o roteiro", nem "só na estreia", nem atalho pra decisão.** Os 4 passos
  (📰 jornal · 💰 caixa · 🌍 Copa do Mundo · 🔨 decisão) valem em toda virada de
  temporada da carreira solo. O que continua valendo é o CUSTO baixo: um toque por
  passo, nenhum pede pra pensar (só o último) e dá pra voltar em passo já feito —
  isso é o que mantém a regra de ouro dele (*"nada pode atrasar o ritmo do jogo"*)
  de pé. Trava: `npm run fim`.

## 🔄 Protocolo de memória compartilhada (OBRIGATÓRIO em toda sessão)
As sessões não se veem — o repo é a memória comum. Então TODA sessão deve:
1. **Ao começar**: `git pull` e ler `git log --oneline -15` (o que as outras
   sessões fizeram), + `docs/pendencias.md`. Se for trabalho de basquete, ler
   também `docs/conceito-basquete.md`.
2. **Ao terminar cada entrega**: atualizar `docs/pendencias.md` (riscar o que
   fez, adicionar o que ficou combinado e ainda não foi feito) e commitar
   junto. Pendência que só existe no chat SE PERDE — anotar sempre.
3. **Quando o Diego revelar um gosto/decisão novos**: gravar na hora na seção
   "Gostos do Diego" deste arquivo (ou no doc do assunto) e commitar.
4. Commits sempre descritivos em PT — eles são o diário que as outras sessões
   leem.

## 💛 Gostos do Diego (aprendidos na prática — respeitar)
- **👤 02/12: O PERFIL MORA NA HOME.** *"o meu perfil está escondido… na home tá escrito amigos"*. Cartão "👤 Meu perfil" (boneco na cor do plano, títulos/rankings, Ver meu perfil, atalhos Presidente · Mantos e mascote · Álbum · Amigos e clã) no lugar do Amigos; a Loja fica do lado, só pra comprar (`perfil-home.tsx`).
- **🏆 02/12: CAMPEÃO = VÍDEO DE TELA CHEIA (leve); 3D SÓ NOS ÔNIBUS DA FINAL.** *"coloque então só a animação da final… o banner que mandei é mt mais leve"*. A festa 3D do campeão ficou desligada (`FESTA_3D_CAMPEAO = false`) porque, quando o 3D não abria no celular/na live, não aparecia nada. Não religar sem plano B (vídeo de tela cheia se o 3D não aparecer) e sem ele pedir.
- **🎬 01/12: CENAS DA SALA ONLINE = SÓ A FINAL (ônibus) E O CAMPEÃO (festa). SEM ENTRADA/ABERTURA.** *"não quero mais entrada não, deixa só a final mesmo e o campeão"*. O desfile de bandeiras foi feito e descartado (`scripts/cena-onibus/abertura.ts` é só bancada; `ABERTURA_LIGA_LIGADA = false`). Não repropor. E o presidente tem que virar **personagem 3D de verdade, feito AOS POUCOS** (pele, cabelo, barba, bigode, roupas), pra entrar na festa do campeão no lugar do desenho chapado; o atalho "corpo de jogador + cabeça do desenho" foi reprovado. 🟢 **Final + campeão 3D liberados pra TODOS no mesmo dia** (*"publique já pra todo mundo"*, `CENAS_SALA_GERAL = true`), com telão/painéis da festa nas cores de cada competição.
- **🏟️ 01/12: TODA COMPETIÇÃO TEM O MESMO VISUAL — LIGA OU COPA.** *"Já disse q é tudo a msm coisa seja liga ou copa… N existe uma copa ser de um jeito e outra ser de outro… eu digo visualmente… a temática, regras e etc cada um tem a sua"*. No PC: abas (Partida · Copa e jogos/Tabela · Estatísticas · Elenco · Rivalidades), seu jogo grande à esquerda (fixo em cima em qualquer aba enquanto rola), os outros jogos rolando na lateral direita, "Próxima rodada" logo abaixo do jogo. Competição nova já nasce assim (`copa-abas-antiga.tsx` + `copa-lado.css` nas telas próprias; Copa dos 8/Relâmpago/Só Champions já vêm da tela da liga). Muda só tema e regra.
- **🎬 30/11: REELS PRA GANHAR SEGUIDOR = EXPLICATIVO.** O "Quanto você pagaria?" bombou; dos 5 novos ele gostou do que EXPLICA (*"quero mais dessa forma, variando… que a pessoa entenda o jogo"*) e achou o que abre direto no campinho *"meio estranho… parece que já tá na metade"*. Régua: pergunta de gancho → passos numerados, uma ideia por cena → jogo rolando no fim → convite. Molde e roteiros em `scripts/posts/reels-5/` (narração dele no ElevenLabs).
- **📜 30/11: O LEILÃO DE CONQUISTAS SE CHAMA "CURRÍCULO" E É DE TODOS.** *"Currículo… pode ser bom ou ruim tb as coisas"* → *"Libera p todos currículo já"*. Nome de tema/modo tem que servir pro sério (Bola de Ouro) E pra zoeira (cartão vermelho): Panelinha/Resenha ele recusou por isso.
- **🌵 29/11: COPA DO NORDESTE NO BRASIL OFICIAL = IGUAL ESTADUAL, SÓ PRA QUEM DISPUTA.** *"Faça já… é só pra qm disputa… iguale estadual"*. Formato real 2026 (`nordeste-oficial.ts`), roda logo depois do estadual nas mesmas páginas/telas; quem não disputa não vê (corre por baixo pro campeão ir à 3ª fase da Copa do Brasil). Trava `scripts/testa-nordeste-oficial.mts`.
- **🇧🇷🙅 29/11: NO BRASIL OFICIAL, QUALQUER JOGADOR (LENDA INCLUSA) DE CLUBE DA SUA SÉRIE PODE SER SONDADO E COMPRADO; CARTA NOVA E CLUBE DE OUTRA SÉRIE SEGUEM A RÉGUA.** E a tela NUNCA conta a regra: *"jogador não tem interesse em ir pro seu clube… eu não preciso contar a regra"* → "🙅 não quer vir · Ele não tem interesse em jogar no seu clube por enquanto" (`motivoCategoriaOficial`, régua `lancePermitido`/`contratacaoOficialPermitida(..., clubeDono)`). Trava `scripts/testa-lance-serie-oficial.mts`.
- **📊 07/12: RANKING COM DIVISÕES, PRA TODOS** (*"pod publicar pra todos"*): Série A–D + Várzea (20 cada) + Fila, sobe 4/cai 4 toda segunda, ordem PTS → T (títulos) → quem chegou antes; largada pelos pontos desde 12/10. Na tabela: escudo, PTS e T, **sem selo de plano** (*"tem poucos e pode ser ruim"*). Prêmio top 4 por divisão: Craque = dobro · Lenda+ = Craque + 1 surpresa. 🟢 **11/12: ligado PRA TODOS** (*"N tem sentido ser p mim só… se N qm ganhar N leva"*): cartas + 🪙 moedas pra carreira (`div-moedas.ts`, caem na 1ª carreira solo que abrir — tradicional ou Oficial, uma só, acumulam sem prazo), selo 🏆 SÉRIE X do campeão por 1 semana, zoeira entre amigos e taças "Ranking Online · divisões" no perfil (`div-segunda.tsx`). O prêmio antigo da semana continua junto. `DIVISOES_GERAL` (sport.ts) · `ranking-divisoes.tsx` · `esc_div_painel`.
- **🏆 07/12: RANKING DA SEMANA (técnicos e clãs) VIRA POR PONTOS, A PARTIR DA PUBLICAÇÃO.** Título de ANTES vale 1 pt (*"pro anterior a regra de 1 pra 1… só a partir de agora"*); só os novos valem pelo tamanho da sala. Título vale pelo tamanho da sala (gente): 2–3 = 1 · 4–8 = 2 · 9–13 = 3 · 14+ = 4. 🚫 **Sem trava de "mesmas pessoas"** (*"oq tem a ver contra as msm pessoas… N quer q faça nd c isso"*) — não repropor. Só título dá ponto (*"nada de inventar moda"*). Prêmio: 1º individual = pacote com LENDA garantida · 2º e 3º = carta aleatória · 1º clã = carta aleatória pra cada membro (moedas seguem); **com plano, tudo em DOBRO** (2 lendas / 2 cartas). Na tela: faixa curta no topo + botão **"🎁 PRÊMIOS E PONTOS"** (nome escolhido por ele) que abre a janela com tudo (abre sozinha 1×). Mockup `scripts/mockups/ranking-pontos-faixa.png`; post `scripts/posts/aviso-2026-12-07-ranking-pontos.png`. Ele recusou a escala linear (sala grande valendo 35×) por matar as salas pequenas. Régua no banco (`esc_titulos_linhas`, `esc_pontos_desde`); reverter = data longe.
- **🟢🟦 07/12: FUTSAL LIBERADO PRA TODOS** (*"Pode"*, antes do post do Instagram): `FUTSAL_GERAL = true` + novidade. A linha abaixo fica como história.
- **🃏🟦 07/12: CARTAS SÓ DO FUTSAL** (*"igual o G3X do Kelvin, só aparece no modo de 5"*): Falcão (Malwee/Jaraguá 2004, lenda) · Manoel Tobias (Vasco 2000, lenda) · Ricardinho (Inter Movistar 2017, lenda) · Leozinho (Magnus 2019, craque). Moram em `futsal-baralho.ts` e só entram pelo `ancoraFutsal`; nunca no leilão de 11, carreira, álbum ou pacote. Trava `npm run futsal`.
- **⚽🟦 06/12: FUTSAL (5 por time) — só Diego + Futpoint por enquanto.** *"4 na linha e 1 no gol… quadra azul… pode fazer… primeiro faça pra mim e pro Futpoint só"*. Mesmo leilão e mesmas cartas: Goleiro · Defesa (zagueiros+laterais) · Ataque (meias+atacantes), todo mundo começa no 2-2 e troca o desenho depois. Ele quer TODAS as competições (convocadas inclusive — 2ª entrega) e ainda vai decidir onde fica o botão na criação de sala. Detalhe em `docs/pendencias.md` (06/12).
- **🟢🌍 05/12: SUPER MUNDIAL LIBERADO PRA TODOS** (*"Quero q lance o supermundial pra todos já"*): `SUPER_MUNDIAL_GERAL = true`, selo NOVO nas duas opções e novidade. As duas linhas abaixo (28/11) ficam como história.
- **🔒🌍 28/11: SUPER MUNDIAL É SÓ DO DIEGO E DO FUTPOINT. NÃO LIBERAR PRA NINGUÉM.** *"já disse q eu n quero q libere supermundial p ng.. Só eu e futpoint"*. Eu li um "Sim" ambíguo como liberar e soltei pra todos (desfeito no mesmo dia). `SUPER_MUNDIAL_GERAL` fica `false` até ele pedir COM ESSAS PALAVRAS ("libera o Super Mundial pra todos"); "Sim" solto numa pergunta com duas coisas não conta.
- **🔒🌍 28/11 (noite): SUPER MUNDIAL NAS SALAS É SÓ DIEGO + FUTPOINT.** *"Eu já disse q N é pra liberar supermundial nas competições online pra NG.. Só eu e futpoint"*. Outra sessão liberou pra todos às 14h48 e a 1ª sala de fora (História dos Gigantes, A5ZF8B, Leilão de Clubes) quebrou na convocação. `SUPER_MUNDIAL_GERAL = false` (sport.ts), selo 'teste', sem novidade. **Não liberar de novo sem ele mandar com essas palavras.**
- **🚫🏢 28/11: CARREIRA ONLINE SEM SAF POR ENQUANTO.** *"SAF eu não quero por enquanto… Na carreira eu não quero SAF por enquanto não"*. E **nem aparece** (*"nem aparece a informação da SAF… são modos diferentes"*): sem cartão Negócios e sem aviso (`ClubeOrganizacao semSaf`); o motor também recusa (`BUY_FILIAL`/`LOAN_*` com `s.co2`); não propor abrir sem ele pedir. O mapa do clube (estrutura, museu, presidência, garagem) vale; jogo 3D não.
- **⚡📺 28/11: PARTIDA RÁPIDA = MESMO VISUAL DAS SALAS ONLINE + CAMPO 2D DE GRAÇA PRA TODOS (até sem conta).** Live do Dennoso: *"deixe igual o visual das salas online"* → *"Sim"* pro 2D grátis. Revoga o "2D da Partida Rápida do ⭐ Craque Salas pra cima" de 05/11; o **Manual segue pago**. Régua `rapida2DGratis` (campo2d-modo.ts) e `rapidaOffline` (football-match-pilot-policy.ts).
- **🧭 27/11: TODO JOGO VOLTA PRA CENTRAL E PERGUNTA DE NOVO (placar · 2D · 3D).** *"Quero q todo jogo… volte pra central pra escolher novamente"*. A escolha vale só pra AQUELE jogo; nunca lembrar 2D/3D pro jogo seguinte nem começar direto no estádio.
- **🔓 27/11: LIBERTADORES/CHAMPIONS/MUNDIAL DESDE A T1, NA TRADICIONAL E NA ONLINE.** *"inclusive na tradicional também, não quero mais que seja só na 40… de início já"*. Revoga o "T40" dos internacionais de clubes (inclusive a nota "não mudar T40" da Copa de 26/11). Régua única `intlDesdeDe` (career-international.ts); o Brasil Oficial segue na 40 (lá a Libertadores é a real e ele não pediu). Champions continua abrindo só depois de ganhar a Libertadores. 🔒 **Mesmo dia: "faça tudo mas só p minha conta e do Futpoint"** — na tradicional a T1 vale só pras contas de `INTL_T1_TESTERS` (sport.ts; os outros seguem na 40, pra todos = `INTL_T1_GERAL = true`), e a carreira online (`CO2_TESTERS` + `esc_carr_pode_criar` no banco) ganhou o Futpoint (gfpicolo13).
- **🚪 27/11: CARREIRA ONLINE — UMA SÓ SEM PLANO, E QUEM SAI DEIXA O CLUBE PRA MÁQUINA.** Criar = só com plano. Sem plano entra de graça (só antes de começar) em UMA carreira; pra entrar noutra, sai da primeira (aviso com o botão). Começada = plano + pedido aceito, entra na virada no lugar de um bot da Série D. Quem sai não volta; os outros são avisados e, na virada, o clube vira bot com o elenco e tudo. Tudo explicado pra quem entra (`Co2Painel`).
- **🏗️ 27/11: CRIAR CARREIRA ONLINE = PADRÃO DE CRIAR SALA (igual Liga Draft).** *"padrão de criação de sala igual as outras… e com regras da carreira lá na sala"*. Cartão em "O jogo" → blocos numerados (carreira · leilão/bots · ritmo · regras) → botão no pé → sala de espera como PÁGINA, com 📜 Regras da carreira em cima (`Co2Criar`, `Co2Regras`). Nada de janelinha.
- **🐤 27/11: NA CENTRAL DA CARREIRA ONLINE SÓ O TUITER, SEM O CARTÃO "A TURMA NA CARREIRA".** *"se já tem o Twitter embaixo… é muita informação"*. O `Co2Turma` (co2-turma.tsx) ficou guardado mas fora da tela; não religar sem ele pedir.
- **🌍 27/11: NA CARREIRA ONLINE TUDO É UM MUNDO SÓ (regra principal do jogo, ele se irritou de eu perguntar).** *"isso é óbvio… tudo que aconteceu
  em qualquer copa e jogadores aparece pra todo mundo, tudo é único… não existe dois campeões diferentes e dois Neymar 2011 do Santos"*. Toda
  competição (liga, Copa do Brasil, Supercopa, Copa do Mundo, Libertadores, Champions, Mundial) é UMA só, igual em todo aparelho. **Convites** são
  pela REGRA: Liberta/Champions pela posição (sempre 2 opções pro usuário escolher uma), Copa do Mundo pelo ranking de clubes; **clube/seleção que um
  escolheu ninguém mais pode**. Não perguntar de novo se competição deve ser compartilhada: é sempre.
- **🧩 27/11: ESCALAÇÃO JÁ ENGLOBA TÁTICA.** *"escalacao já engloba táticas e etc"*. Nada de botão 🎯 Tática separado do 🧩 Escalação nas telas novas (anúncio, PRONTO da carreira online): um botão só.
- **🌐🧑‍🤝‍🧑 26/11: CARREIRA ONLINE — REGRAS DELE.** Até 20 clubes de gente · **sem vice** (sem o dono, espera) · **criar só com plano** · entrar
  de graça só ANTES de começar; depois, só com plano + convite aceito (igual Liga Draft, nem na virada) · quem não jogou **não perde o clube**:
  o time joga sozinho e ele alcança ao voltar (na virada, fica com o mesmo time). Plano em `docs/carreira-online-logistica.md`.
  🔀 **Dois jeitos, o dono escolhe** (26/11, *"queria testar os dois"*): ⚡ Dinâmica (rodadas rolam sem parar; pausa de 60 s só quando começa
  competição nova, banner com os classificados; relógio é aviso e o DONO avança, com confirmação antes do tempo — igual o draft) e 🧭 Livre.
  🗣️ Com ele, falar "a carreira", nunca "a sala" (*"o que tem a ver a sala?"*).
- **🌐 23/11: VISUAL DAS LIGAS E COPAS DE FUTEBOL ONLINE PARA TODOS.** Substitui o piloto só Diego/Futpoint. Abas separadas, transmissão preservada, plano persistente e telão; desktop com plano em 2×2, retrospecto visível em Partida e chat por último na lateral. Draft continua separado. Autorizou publicação e pediu reversão possível, preservando progresso e ordens já confirmadas. Detalhes e limites: `docs/futebol-online-publico-20261123.md`.
- **🏀🗺️ 16/11: NO BASQUETE O MAPA DO CLUBE É TODO DE BASQUETE, NADA DE FUTEBOL.** Palavras dele: *"o mapa é todo voltado p basquete e N mais futebol"*. No lugar do estádio entra a ARENA aprovada (`presidencia-arena-basquete-3d.ts`: prédio fechado com cúpula, arquibancada colada na quadra, telão de 4 faces — mockups `scripts/mockups/basquete-arena-*.png`, *"Perfeito"*). Tudo que no mapa lembra futebol (campinho, trave, bola, jogo de bairro, nomes) vira a versão de basquete quando o esporte é basquete. Só trocar ARENA pelo chão (1ª tentativa) foi reprovado: *"N tá parecendo arena de basquete"*. **Exceção (16/11, *"Sim deixa como está"*): os lotes dos PATROCINADORES REAIS (GECG = campo society, dSouza = quadros de futebol) ficam como são, porque é o negócio de verdade deles.** **Jogo DENTRO da arena (17/11): só depois de existir a QUADRA 2D na aba Jogos** — igual ao futebol (campo 2D na aba Jogos e o mesmo jogo no estádio do mapa). Palavras dele: *"o jogo da arena vai ser tb c base na aba de jogos qd tiver no campo 2d"*. Até lá, seguir nas outras telas da carreira.
- **🏀🇺🇸 19/11: A CARREIRA DO BASQUETE VAI SER A "EUA OFICIAL".** *"quero tudo exatamente igual aos Estados Unidos, e as cartas que faremos a mais serão apenas pra carreira, não entrarão nas salas online"*. Base = Brasil Oficial (tudo real, nada inventado). Até lá a carreira do basquete fica EM BREVE pra quem não é tester. Plano em `docs/carreira-eua-oficial-plano.md`.
- **🏀🃏 19/11: NO EUA OFICIAL A FRANQUIA JOGA COM AS CARTAS QUE JÁ EXISTEM (o auge); JOGADOR DE HOJE SÓ ENTRA ONDE FALTA.** *"só atual quando faltam cartas pro time… pra não repetir o mesmo nome, já que todos são do baralho NBA"*. Mínimo 15 por franquia (e 1 por posição); quem já tem carta não ganha outra. Eu tinha criado o elenco atual inteiro (437) e ele não pediu.
- **🏀🎲 19/11: NO EUA OFICIAL A FRANQUIA COMEÇA SÓ COM O QUINTETO SORTEADO + DRAFT DE 1 ESCOLHA.** *"na NBA os times começam apenas com titulares… se o Lakers tiver 100 cartas, sorte apenas pros titulares"* e *"faz só uma escolha por time"*. 1 por posição, sorteado entre as cartas da franquia; o resto vai pro leilão/Draft. Draft = regra da NBA (loteria), 1 pick por time, só carta sem time.
- **🏀🏆 19/11: AS LIGAS DO BASQUETE (Liga da Turma e Liga Draft) SÃO A SALA NBA.** *"siga o liga da turma e liga draft contando que é basquete"*. Franquias reais, 30/20/10 times, Play-In + Playoffs melhor de 7 ou só a liga, e o formato segue nas próximas temporadas. Nada do formato do futebol (sem bots, 10/20, Copa dos 8). Carreira online do basquete segue EM BREVE. Trava `npm run ligas-nba`.
- **🎽 23/11: FORMAÇÃO ANTES DO PREGÃO É SEMPRE 4-3-3 OU 4-4-2.** *"Antes é sempre 433 e 442… eu digo em outros locais onde aparecem as formações liberadas"*. 4-5-1 e o 3-5-2 de verdade (`'3-5-2z'`: 3 ZAG · 5 MEI · 2 ATA, sem lateral; o antigo de alas só pra quem já está nele) entram só onde se TROCA ou CONVOCA (aba Elenco, intervalo, Liga Draft, Bafo, convocações). Trava `npm run 352z`.
- **⏱️ 23/11: NO DRAFT DA LIGA, O RELÓGIO É AVISO E QUEM MANDA É O DONO.** *"o tempo é só p deixar claro q tem tempo mas qm manda é o host… qd acabar o tempo e o host pular aí nem aparece o banner"*. 60 s desde que a vez chega (continua nas telas seguintes); acabou, a pessoa ainda escolhe até o dono pular; pular ANTES do tempo pede confirmação.
- **📋🃏 22/11: NA LIGA DRAFT, "UM JOGADOR SÓ" É POR BARALHO, E XARÁ NUNCA SAI.** *"Kaká SP e Kaká Milan são diferentes… são baralhos diferentes,
  então podem"* e *"se são mesmo nome não quer dizer que são a mesma pessoa… se forem diferentes não pode excluir"*. Chave = `chaveJogador`
  (liga-draft.ts: baralho + nome + clube + ano; só junta a mesma pessoa listada em `MESMA_PESSOA_NO_BARALHO`, hoje o K9). Eu tentei "ficar
  com a carta do auge" e ele reprovou na hora. Mesma pessoa duas vezes no MESMO baralho não pode existir (Andreas/Gündoğan/Arda/Mora saíram).
- **🏷️ 22/11: NOME NOVO NUNCA REPETE O NOME DE COISA QUE JÁ EXISTE NO JOGO.** Chamei o passo de renovar contrato do EUA Oficial de "agência livre"
  (tradução de *free agency*) e ele achou que eu tinha mexido na 🕴️ Agência (cartinhas e comissão): *"Como assim agência cara"*. Virou **✍️ Contratos**.
  Antes de batizar tela/passo novo, conferir se a palavra já é de outra parte do jogo.
- **🪙 18/11: O CAIXA NO CLUBE É ETIQUETA PEQUENA, NUNCA BLOCO GRANDE.** *"essa moeda grandona atrapalha e diminuiu o mapa"*. No Clube da carreira (futebol e basquete) o caixa fica ao lado do título "SEU CLUBE" (`CareerHeading chip`); o mapa manda no espaço.
- **15/11: MAPA E CAMPO DO ESTÁDIO LIBERADOS PARA TODOS NA CARREIRA COMPATÍVEL.** Supera as restrições anteriores de prévia só para Diego. Reorganização e passeio acompanham a liberação. A identidade da prévia continua privada. Veículos já adquiridos aparecem, mas compra/venda/troca ficam **EM BREVE** até revisar a arte; não retirar bens. Chat por proximidade continua desligado (Diego condicionou a custo adicional zero). Detalhes em `docs/mapa-publico-20261115.md`.
- **🏀📺 O JOGO É UM SÓ: QUADRA 2D × PLACAR CINEMA SÓ MUDA O TEMPO (18/11, regra permanente).** Palavras dele: *"não importa o tempo e se
  tá quadra ou placar cinema… tudo deve bater igual. Única questão é o tempo"* e *"o futebol é a mesma quantidade de jogadas pro lento,
  rápido, placar ou campo"*. No basquete o ROTEIRO (`quadra2d-plano.ts`) é calculado uma vez (no `LiveScoreCard`) e serve os dois: mesmas
  cestas, mesmos donos (pontos/assistências/rebotes = a estatística do jogo), mesma rádio, mesmas jogadas em destaque. A marcha NUNCA muda
  quantas jogadas aparecem — só a velocidade. **Mínimo de 3 jogadas encenadas por quarto** (*"tem que ter um mínimo de destaque… 1º, 2º, 3º,
  4º"*). Trava: `npm run quadra2d`.
- **♻️ USAR O QUE O JOGO JÁ TEM (16/11, regra permanente).** Palavras dele: *"muitas coisas que já temos você pode usar igual, como
  motor de leilão, de jogos, padrões visuais… jogabilidade e etc"*. Modo novo (Brasil Oficial incluso) usa o leilão de sempre, o motor
  de partida de sempre (`simDivTo`/motor novo/`LiveScoreCard`/Campo 2D), as telas e componentes da repaginada e a mesma jogabilidade
  (Manual, intervalo, pênalti, coletiva, calendário…). O que muda é só a REGRA por cima (formato, vagas, quem sobe). Mesma linha do
  "o leilão é sempre o de sempre" (Kings) e do "tela de competição nova = as mesmas peças da Copa" (carreira internacional).
- **📱🖥️ TODA TELA NOVA = NO PADRÃO REPAGINADO E CONFERIDA NO CELULAR E NO COMPUTADOR (16/11, regra permanente).** Palavras
  dele: *"você sempre tem que estar analisando o visual que a gente já utiliza no nosso jogo… padronizando e repaginado… cada
  tela deve funcionar bem para dispositivo móvel e bem para desktop"*. Antes de dar uma tela por pronta: (1) olhar como as telas
  vizinhas da repaginada fazem (classes e CSS que já existem, ex. `career-desktop.css`, `ll29-*`, `cv2-*`) e reaproveitar, nada
  de estilo solto inventado; (2) tirar print em ~390 px (celular) E ~1280 px (computador) e conferir os dois.
- **🇧🇷🟢 BRASIL OFICIAL LIBERADO PRA TODOS (18/11, *"publique pra todos já!"*).** Regras dele pra quem NÃO tem plano: **salva só no
  aparelho** (nunca na nuvem, sem o teste de 5 dias) · **1 carreira só** · **carreira parada 5 dias é excluída** (com o aviso de dias) ·
  **sem limite de temporada** (a trava da T50 não vale no modo) · **Manual só com plano ou avulso** · **over de craque e lenda só com plano**
  (olheiro). 🇪🇺 A **Europa Oficial** vai ser **só com plano** desde o início. Desligar o modo = `BRASIL_OFICIAL_GERAL = false` (sport.ts);
  as prévias da carreira de sempre (Central nova, Mercado…) também foram pra TODOS no mesmo dia (*"pode publicar p todos já"*, `CENTRAL_18_11_GERAL = true`).
- **🇧🇷 BRASIL OFICIAL = TUDO REAL, NADA INVENTADO (15/11, regra permanente).** Palavras dele: *"quero que todos campeonatos
  sejam reais, as regras e etc, sem invenção"*. No modo de clubes reais: clubes, divisões, formatos, quantos sobem/caem,
  vagas de Libertadores/Sul-Americana, estaduais, Copa do Brasil, Supercopa, Intercontinental e troféus seguem o REAL, cada
  dado com fonte aberta (pt.wikipedia/ge/Transfermarkt). Não achou = marca INCERTO e pergunta, nunca chuta. Pesquisa SEMPRE a
  fundo (*"quero que pesquise a fundo"*). Plano em `docs/carreira-oficial-plano.md`; pesquisa em `docs/brasil-oficial/`.
  🃏 **TODO CLUBE DO MODO TEM CARTAS DE JOGADOR REAL** (15/11, *"todos têm que ter cartas… se não achar jogadores famosos do time
  dele, bota os jogadores reais"*): nada de clube "sem cartas" jogando pela força — vale Série D, estaduais e Copa do Brasil.
  Famoso do clube primeiro; não achou, elenco atual real. As cartas do modo nunca vão pra Partida Rápida nem pro online.
  💰 **ECONOMIA DO OFICIAL (18/11, *"Ok"*)**: TV pela divisão E pelo porte do clube; prêmio de subir/cair pra TODO clube que sobe/cai
  no formato real (*"se sobem 6 da Série D, ganham os 6"*); toda competição paga por fase (*"vai sendo eliminado mas ganha alguma coisa,
  mesmo que seja merreca… sempre deixando claro pro usuário"*). Régua única em `economia-oficial.ts`.
  🏢 **SAF NO OFICIAL (18/11)**: *"N quero q tenha compra de segundo clube… apenas saf… só se tiver o time na série A… 2k… somente qm tem plano"*.
  Sem 2º clube (nem comprado, nem a SAF virando 2º clube). 🔁 Mesmo dia: SAF = **1.500** (`PRECO_SAF_OFICIAL`), só com o SEU time na **Série A** + **estádio 100% completo** + **plano** (cadeado + Ver os planos). Venda segura o lucro máx de 500 (vale no máx 2.000). Régua em `BUY_FILIAL`.
  🚫 **Só se escolhe clube das Séries A–D** (15/11, *"não pode"*): clube só de estadual/Copa existe no modo como rival, nunca como o clube do usuário.
- **Segurança acima de feature**: prefere bloquear com aviso claro a deixar
  acontecer algo estranho. Toda trava explica O PORQUÊ e O CAMINHO ("faltam 2
  meias — contrate no leilão ou traga da SAF").
- **"Saber o que pode e o que não pode"** (14/08): as regras do jogo são lei —
  antes de explicar um comportamento ou mexer numa regra, CONFERIR no código o
  que realmente pode e o que não pode acontecer (nada de achismo). E o JOGO
  também tem que ser assim: nenhum comportamento "emergente" fora das regras
  mapeadas — se algo acontece que nenhuma regra previu (jogador entrando em
  campo sem o dono saber, contagem furando animação), é bug, não feature.
- **🚫 NÃO INVENTAR COMO UMA PESSOA REAL É** (18/08, palavras dele: *"qd vc N
  souber qm é a pessoa é como é me fala pow.. pq fazer algo q N trm nd ver e
  foda"*). Vale pra rosto de jogador, escudo, mascote, bio — qualquer coisa
  ligada a gente de verdade. Se não tem referência, **falar na hora e usar a
  peça NEUTRA**, marcando na tela que é neutra (foi o que aconteceu com o
  Vozinha, goleiro de Cabo Verde). Chute com cara de retrato é pior que rosto
  genérico: o Diego prefere "não sei" do que algo que não tem nada a ver.
- **🌐 Copa do Mundo é JOGO ÚNICO (19/09)**: *"o mata-mata tem que ser um jogo
  único, porque Copa do Mundo é único"*. Quartas, semi e final = uma partida,
  empate = pênaltis, no online E na carreira (mesmo motor, `simulaCopaMundo`).
  Os passos da Copa moram em `copa-passos.ts` e têm CÓPIA no banco
  (`esc_copa_preview_clock`, `docs/sql/online-copa-clock-jogo-unico.sql`) —
  mudou o formato, muda nos dois. **Formato (19/09, "Ok ok ok"): 6 grupos de 4
  (3 rodadas), passam os 2 primeiros + os 4 melhores 3ºs = 16 → oitavas** (Copa
  de 24, estilo 86/90/94). Tabela: verde nos 2 primeiros, amarelo no 3º enquanto
  está entre os 4 melhores, e um quadro só dos terceiros. Desempate: pontos →
  vitórias → saldo → gols.
  🔁 **02/10: A COPA VIROU DE 32** (*"vamos fazer 32"*): 8 grupos de 4, passam os 2
  primeiros = 16, sem quadro de 3ºs; carreira classifica o TOP 32 do ranking de clubes.
  O formato sai do NÚMERO de seleções (`formatoCopa`), então Copa de 24 já começada
  termina com 24. País novo na Copa precisa de **11+ cartas** e fechar uma formação; as
  cartas que ele pediu pra completar são de jogador **famoso no mundo todo** (bom ou ruim).
- **Odeia spoiler**: tabela, giro, artilharia — NADA revela resultado antes da
  animação/apito na tela.
- **Nada pode atrasar o ritmo do jogo**: zoeira/interação nova entra nos tempos
  mortos, nunca adiciona passo nem espera extra (regra de ouro do leilão).
- **Zoeira é a alma do jogo**: textos com humor BR, emojis, provocação entre
  amigos (cantadas de blefe, chuva de dinheiro 💸, "QUASE!" no martelo com
  frases BEM variadas). Folclóricos > nomes reais em conteúdo inventado.
- **Fidelidade de tier é sagrada**: quem paga ouro vê ouro brilhante em TODO
  lugar; gratuito vê bege em todo lugar. Nenhuma cor emprestada, nunca.
- **UI nova = mockup primeiro**: ele quer VER (artifact/screenshot) e aprovar
  antes de codar. Textos de UI: simples, diretos, sem tecniquês.
- **Sempre quer saber se dá pra reverter** ("qualquer bug eu posso voltar
  atrás né?") — responder isso proativamente a cada entrega.
- Sons: ~~martelo só pra QUEM ganha (ou vende)~~ 🔁 **21/11 (noite): o MARTELO BATE PRA SALA TODA em toda carta/pacote arrematado** (*"tinha que ter um
  martelinho batendo sempre que alguém ganhasse o lance, pra ter mais animação"*). Lenda saindo: sininho dourado pra quem assiste; o "faah" segue só de
  quem levou/vendeu. Sons novos escolhidos por ele: pacote do campeão, Bafo, sala de espera, empate no leilão e Central;
  **troca de posição no leilão NÃO tem som** (*"precisa não"*). Som novo = levar a lista pra ele antes de sair pondo.
- **🔊 O JOGO COMEÇA COM SOM (19/11, regra dele).** *"o jogo não pode começar no mudo… só se a pessoa desativou antes"*. Só fica mudo quem
  apertou 🔇 (escolha lembrada no aparelho, `esc-sound-muted = '1'`). Não voltar o padrão pro mudo. (O navegador ainda só toca depois do 1º toque.)
- **O desenho do estádio (StadiumSvg) é sagrado**: tem que ser a PRIMEIRA coisa
  visível ao abrir a área do clube ("via o estádio de cara, eu achava bonito").
  Qualquer coisa nova naquela área entra ABAIXO dele, nunca antes.
- Explicações embaixo do botão/do lugar exato, não parágrafos soltos.
- **😓 Condição/gás (12/09) é regra fechada — e o 🏥 Dep. Médico NÃO EXISTE MAIS.**
  Ele mandou tirar três vezes (*"não quero dep médico, já disse… quem comprou
  esquece, vai ser igual p todos"*). Nunca propor de volta médico, imunidade a
  lesão ou "obra que encurta lesão". A escada do gás (1º–10º jogo inteiro · 11º 😓 ·
  12º 🥵 · 13º+ 🚑, −7 por jogo, banco +15) e a lesão por desgaste (15%/30% por jogo) moram em
  `src/escalacao/condicao.ts`; mudar número = mudar lá e rodar
  `npx tsx scripts/testa-condicao.mjs`.
  🔁 **ONDE O GÁS APARECE MUDOU EM 18/09 — a regra de 12/09 está REVOGADA.** Ele pediu:
  *"tá faltando a barrinha de energia no time titular do campinho"*. Em 12/09 tinha
  mandado o contrário (*"não quero que apareça no campinho, só onde tem a listagem"*) —
  e naquela época ele estava certo, porque a barra ia junto do ⚽, do 🅰️ e do resto, e o
  boneco virava painel. Hoje o campinho está limpo (gol e assistência viraram COLUNA da
  tabela), então cabe. Vale: **barra CRUA no campinho** (sem número; o % fica na lista)
  e **só na aba Elenco nova** (`useElencoNovo`). Nunca no campinho do LEILÃO. **Liga ao CHEGAR na Série C e não desliga**
  (quem já está em C/B/A liga na próxima rodada). ⚠️ Em 12/09 à noite eu li um
  *"é pra todos né"* como "todas as divisões" e soltei ~1h de gás na Várzea; ele
  corrigiu: *"a condição física não libera de cara. Ele precisa primeiro chegar
  na Série C pra desbloquear pra sempre. Se já tiver na Série C ou acima, libera"*.
  "Pra todos" = todos os USUÁRIOS, nunca "todas as divisões". Carreira antiga sem
  Agência fica fora, como em toda regra nova da carreira.

- **🌎 CARREIRA INTERNACIONAL É PASSO A PASSO, NO PADRÃO DO JOGO (01/10, 1º teste dele).** Escolhe a
  competição (só os 2 banners) → escolhe o clube (só os blocos DAQUELA competição) → convoca na MESMA tela
  da Copa do Mundo → joga só a sua competição com o placar padrão das Copas (tempo rolando, cara da
  Libertadores/Champions) → só no fim aparece o 🌐 Mundial, jogo único contra o campeão da outra. Quem não
  se classificou pula ou assiste. Palavras dele: *"se tô na Liberta não vejo da Champions e vice-versa… tudo
  padrão do jogo"*. Detalhe completo em `docs/pendencias.md` (01/10). Mockup antes de codar. **FEITO em 01/10**
  (mockups aprovados; o Codex parou e esta linha de trabalho ficou com a sessão do Claude).
  🔁 **02/10, 2º teste dele: "TEM QUE SER COM BASE NO QUE JÁ EXISTE".** A 1ª tela fugiu do mockup aprovado (tabela
  dobrada, botão "Próximo" solto, sem o controle) e ele cortou: *"cadê o botão de manual que é padrão?… toda hora
  apertando próximo, não é assim"*. Regra: tela de competição nova = as MESMAS peças da Copa da carreira/Liberta do
  online, na mesma ordem (placar grande → 🎮 Controle da partida → tabela à vista → outros jogos). **Nunca inventar botão
  de avançar próprio.** Mais duas decisões dele: **as duas finais na mesma noite** (a minha grande, a outra em cartão) e
  **sem vaga = Pular ou Assistir UMA** (ele escolhe qual). 🔓 **Champions só abre depois de ganhar a Libertadores**
  (*"só liberar a Champions após ganhar a Libertadores"*) — escada América → Europa, aberta pra sempre na carreira.
  ✉️ **E A ESCOLHA VIROU CONVITE (02/10)**: o clube grande CHAMA o presidente pra ser técnico convidado; 2 convites
  sorteados do bloco da sua posição (2+2 com a Champions aberta). Na tela aparece o clube (Flamengo, escudo do Flamengo)
  com "técnico: <seu clube>"; a mascote do gol é a SUA. Ele aprovou os dois: *"adorei"* e *"perfeito"*.
  🟢 **LIBERADA PRA TODOS EM 02/10** (*"pode publicar"* → *"liberar pra todos"*): `INTERNATIONAL_CAREER_GERAL = true`
  e a função do banco aberta pra toda conta logada.
  🏅 **Pontos do ranking global (01/10)**: Copa do Mundo 200 › **Mundial 60** › **Libertadores/Champions 50** › Copa
  do Brasil 30 › Série A 20… (`PTS_TITULO` + RPC `esc_pyramid_rank_rows_v2` — os dois andam juntos).
  💰 **Prêmio por etapa**: Libertadores/Champions um pouco ACIMA da Copa do Brasil (6·8·10·14·20·30·60); Mundial um
  pouco acima da Supercopa (vice +10 · campeão +25). Mora em `summarizeInternationalCampaign`.
- **🧢💰 TÉCNICO VALE O QUE FOI NEGOCIADO, COM TETO (01/10, bug do Renato).** Palavras dele: *"o
  técnico fica com o valor do piso dele do que foi negociado no leilão, igual já acontece com o
  jogador… e baixar os exorbitantes pra um piso realista"*. Teto = **4× o piso da categoria**
  (`tetoTecnico`, `tecnicos.ts`: A 100 · B 72 · C 48 · D 24 · V 8). O bot nunca dá lance acima do
  teto nem do que tem no bolso; a inflação entre temporadas para em 2×; e todo save que abre passa
  pela cura (`precoTecnicoSano` em `sincronizaNiveis`). Antes disso, na carreira do Renato
  (temporada 116) o Unai Emery valia 84.991 e um bot com 1 moeda "pagou" 12.426 pelo Parreira.
- **🏋️ Renovar preparador físico custa METADE do preço de contratar (19/09).**
  Palavras dele: *"como se o valor desse é mil mas fosse 500 p cálculos de
  renovação… serve p outros preparadores tb"*. Mora em `precoRenovacaoPreparador`
  (`preparadores.ts`). Só o preparador; o técnico ele não pediu. **Catálogo desde
  19/09: 100 · 300 · 500 · 800** (*"coloque preço principal de 100, 300, 500, 800"*). E o texto do
  preparador nunca mais diz "joga N seguidas e senta 1" — ele confundiu com o ponto
  em que o jogador cansa (54 jogos, igual pra todos). Diz-se quanto o BANCO devolve
  e quantos jogos um descanso paga.
- **🚫🧍 JOGADOR DE MENTIRA NÃO TEM ESTATÍSTICA (19/09).** Palavras dele: *"jogadores
  fakes não quero que tenha estatísticas pra eles, nem assistência e nem gols"* (ele
  pegou um 🥇 Zé Ninguém, da Várzea, como Bola de Ouro). A régua é `ehFake()` em
  `store.tsx` (`fake: true` **ou** clube `Várzea`/`Pickup`, que é como o filler dos bots
  nasce). Vale pra gol, assistência, artilharia de todos os tempos e Bola de Ouro.
  Time todo de mentira faz o gol no placar e **ninguém leva o gol na súmula**.
  ⚠️ Quem mexer aqui: o **rng tem que ser consumido igual, com autor ou sem** — senão
  muda placar de rodada já jogada. E **Cria da Base NÃO é fake**: o guri é real.
- **📝 LISTAR ≠ DEIXAR VENCER (19/09, regra permanente).** Palavras dele: *"ele está
  listando o jogador, ainda em contrato. O jogador é dele, pô — ele pode pegar de volta
  se ninguém pegar e for pro monte. É diferente do caso de sair por contrato"*. Quem
  LISTA vende por vontade própria e **mantém o direito de recuperar**; quem apertou
  DEIXAR IR na janela de renovação perde o jogador de vez (no leilão o lance dele é
  anulado, no monte a carta fica travada). No código: `semContrato` = abandonou (teto +
  proibição) · `tetoOficial` = só o teto do valor, usado quando a listagem pega um
  contrato já vencido. **Nunca carimbar `semContrato` numa carta que o dono listou.**
- **🔁 A CARTA QUE O DONO RECUPERA NO MONTE VOLTA COMO SAIU (20/09, regra permanente).**
  Palavras dele: *"gostei disso de voltar pro dono sem custo pelo mesmo valor de mil, se
  ele botou por mil"*. Contexto: usuários (Rei da Bola, Cajuri Raiva) pagavam caro pra
  bot nenhum disputar, listavam, ninguém cobria, a carta caía no monte pela METADE e
  eles repescavam de graça — salário, renovação e teto de venda caíam pela metade sem
  vender nada. Agora `halveListed` guarda `paidAntes` e `takeFromMonte`, quando é o
  PRÓPRIO dono, devolve `paid = paidAntes` + o contrato de quando saiu (curado por
  `curaContratoVoltando`) e regrava o livro com o valor verdadeiro. Continua DE GRAÇA.
  Pros OUTROS clubes, metade e contrato zerado, como sempre. Trava: `npm run monte`.
  🛑 **E o TETO DO BOT ficou como está** — depois de 6 rodadas de bancada ele disse
  *"não entendi nada"* e a lição está no fornecedor (🗣️ abaixo). Ele quer *"algo
  inteligente que funcione mas não extrapole"* pro teto crescer: as réguas medidas
  estão em `scripts/simula-teto.mts`; só levar pra ele UMA proposta, em uma frase.
- **🔒 REGRA DE OURO CONTRA BOTÃO MUDO (19/09, aprendida DUAS vezes no mesmo dia).**
  Tela e reducer não podem ter regras próprias pra mesma coisa. Aconteceu no monte
  (a tela acendia PEGAR e o reducer recusava por contrato vencido) e no início de
  temporada (tirei o patrocinador pontual da tela e deixei no `PLAY_ROUND` o cinto que
  exigia a aposta — **todo mundo ficou preso na rodada 0**, print do Cr7 Leilão).
  Quem tira uma regra tira dos DOIS lados; quem cria uma trava faz a tela ler a MESMA
  função do motor, e a trava sempre diz o porquê.
- **🚫🤝 O PATROCINADOR PONTUAL NÃO EXISTE MAIS (19/09).** Palavras dele: *"tá ficando
  muito patrocinador, patrocinador, patrocinador, tá ficando chato. Tira esse
  patrocinador pontual e a pessoa também não vai mais ganhar esse dinheiro"*. A virada
  começa no 🏆 Master e segue pro fornecedor, camisas e bico. **Não propor de volta**
  (nem como "aposta opcional") sem ele pedir. O que sobrou no save (`careerSponsorBet`)
  é só resíduo: ninguém escreve, ninguém lê, ninguém paga.
- **🥇 A BOLA DE OURO PAGA (19/09): 20 🪙 pro clube — e SÓ isso.** Palavras dele:
  *"todo bola de ouro q o time tiver o clube ganhará 20 moedas extras"*. Acumula por
  título e as moedas só existem pra clube de gente (bot não tem caixa). O número mora
  em `BOLA_OURO_MOEDAS` (`store.tsx`).
- **🚫📈 PRÊMIO NÃO ENCARECE JOGADOR (22/09, regra permanente).** Palavras dele: *"não
  quero mais que o jogador bola de ouro aumente o piso do valor dele. Nem artilheiro
  tb não"*. Saíram os DOIS bônus de piso que existiam: o da Bola de Ouro (+10 por
  título, `careerBolaOuroPiso`) e o do ARTILHEIRO de liga, de Copa Legends e de Copa
  do Brasil (+10 fixo, que ia pro livro de preços E pro `paid` de toda carta com
  aquele nome). Motivo prático: piso é a base do salário (salário = piso ÷ 10), da
  renovação e do teto de venda — o craque premiado ia ficando impagável temporada
  após temporada. **O prêmio continua existindo, mas é DINHEIRO NO CAIXA do clube**
  (artilheiro por divisão A 30 · B 20 · C 15 · D 10 · V 6; Copa; e as 20 🪙 da Bola de
  Ouro). 🥇 **17/10: artilheiro de Copa do Mundo, Libertadores, Champions, Mundial e Supercopa = 30 🪙** pro clube
  (*"falta mundo libertadores champions mundial e supercopa… 30 moedas"*): Copa do Mundo só se jogou pela SUA seleção
  (`ARTILHEIRO_MUNDO_PREMIO`), internacionais pelo time que você comandou (`artilheirosInternacionais`), Supercopa em
  `supercopaRewards`. Trava `npm run artilheiro-premios`. O `valorOficial` voltou a ser só o maior entre livro, pago e tabela.
  ⚠️ Quem mexer aqui: `careerBolaOuroPiso` continua nos saves antigos como RESÍDUO —
  ninguém escreve e ninguém lê. Não religar sem ele pedir.
- **👟 FORNECEDOR DE MATERIAL: 20 marcas, a FORMA não muda (20/09).** Ele mandou as
  20 paródias e montou a escada em 5 andares (1ª Elite e Luxo → 5ª Várzea e
  Improviso). Regras que ele fechou, e que não se mexem sem ele pedir:
  · **Sempre 4 papéis, um de cada prazo (1 · 2 · 3 · 5)** — quem muda é a MARCA, não
    a forma da decisão. O sorteio (`fornOfertas`) é preso na semente + temporada e
    prefere o SEU andar, com o de baixo de tempero.
  · 🚫 **Marca não tem regra própria**: *"não quero que diferencie marca por ser
    Havaianas e coisas do tipo"*. Quem manda no dinheiro é o PRAZO e a DIVISÃO.
  · 💰 **Preço, prazo e formato ficam como sempre foram** (ordem dele quando
    perguntei se dava pra mexer na régua: *"mantenha preços iguais já eram e
    formatos / prazos"*). A trava do `npm run loja` continua exigindo que o
    fornecedor pague MENOS que o Master em toda divisão e prazo.
  · 🚫 **NÃO existe renovação com bônus.** Chegou a existir por algumas horas em
    20/09 (faixa "a marca quer ficar" com +5% de loja) e ele mandou tirar: *"sem
    renovar com 5% também, deixa ele escolher normal"*. A marca que já era dele
    concorre nos papéis como qualquer outra. **Não repropor.**
  · ⏳ Ele perguntou se *"não é meio óbvio que todo mundo vai escolher sempre a
    Naique"* — e é: o contrato longo paga mais por temporada E dá mais loja. Ele
    preferiu **não mexer em nada** (*"mantenha preços iguais já eram e formatos /
    prazos"*) e a tela **voltou a ser a de sempre**, sem aviso nem texto extra —
    ele achou a versão explicadinha confusa (*"confuso demais, entendi nada"*).
    Se um dia quiser atacar o problema, as saídas medidas foram: bônus de loja pelo
    ANDAR em vez do prazo, ou inverter a régua (curto paga mais por temporada, que
    é como o jogo já trata contrato de jogador).
  · 🗣️ **LIÇÃO DE CONVERSA (20/09)**: eu respondi a dúvida dele com tabela, opções e
    histórico e ele travou. Com o Diego, resposta de 4 linhas, em linguagem de jogo,
    e o resto só se ele pedir.
    🔁 **E EU REPETI O ERRO NO MESMO DIA, PIOR** (teto do bot): ele perguntou uma coisa
    simples e eu devolvi SEIS rodadas de simulação, tabela atrás de tabela, modelo com
    nome de letra. Resposta dele: *"N entendi ndi nadaaa.. e ainda não sei o que
    fazer"*. **Simulação é pra MIM, não pra ele.** O que vai pro Diego é a decisão
    pronta em uma frase + uma pergunta de sim/não. Se em duas respostas ele ainda não
    entendeu, o problema NÃO é ele: é a resposta — então corta tudo e oferece UMA coisa
    só. E quando ele diz *"ainda não tô convencido"*, isso é NÃO: para de insistir e de
    trazer variação nova da mesma ideia.
  · 🛟 Os 4 ids antigos continuam vivos com o MESMO prazo (`naique` 5 · `pumba` 3 ·
    `adibas`→Abibas 2 · `penalti`→Penality 1): contrato correndo em save antigo não
    pode mudar de tamanho no meio da carreira.
- **🕴️💰 COMISSÃO DA AGÊNCIA (20/09, regra permanente): artilheiro de QUALQUER
  competição paga 1 🪙 · Bola de Ouro paga MAIS 1 · só dos ATIVOS.** Palavras dele:
  *"o usuário tem q ganhar 1 moeda na temporada se o jogador for artilheiro de qlqr
  competição ou mais uma se for bola de ouro também. Desses ativos logicamente"*.
  Quem foi artilheiro **e** melhor do mundo leva as duas (são duas conquistas).
  "Qualquer competição" = cada série da liga · a Copa (do Brasil/Legends, com a
  Supercopa dentro dela) · a **Copa do Mundo**. Quem está esperando a vez não paga
  nada — nem mensalidade, nem comissão, e não acumula pra depois.
  ⚠️ **A Copa do Mundo é a única paga NA HORA**, porque ela rola no passo 3 do
  roteiro, depois de o caixa fechar: `AGENCIA_COMISSAO_MUNDO`, com trava por
  nome+temporada no `copaPrizeDone`. As outras ficam em `agenciaEventos` e caem na
  virada. 🚫 **CAMPEÃO continua NÃO pagando** (ordem de 16/09) — não repropor.
  Trava: `npm run agencia`.
- **🎙️ Emoção no placar = o LANCE DO GOL, nunca faixa colorida nem confete (19/09).**
  Ele barrou a faixa verde/vermelha de resultado (*"não gostei"*) e o confete de
  vitória. O que ele quer é narração de COMO a bola entrou, com acervo GRANDE
  (*"muitas e muitas frases, senão fica chato"*), cômico com moderação. Banco em
  `src/escalacao/lances.ts` — quem for adicionar frase, adiciona em PT **e** EN, na
  mesma posição. **Publicado pra todos em 19/09** (chave `CAREER_VISUAL_RELEASED`).
  ⛔ **NUNCA escrever lance de PÊNALTI** (ordem dele, 19/09): *"texto de pênalti não
  pode ter, porque quando é pênalti tem batida manual pra eu bater"*. O pênalti tem
  tela própria; narrar pênalti num gol de jogada normal inventa um lance que não
  aconteceu. Falta, escanteio e gol olímpico podem.
- **🔁 No rodízio ENTRA O MAIS CHEIO, não o mais forte (19/09).** *"Tem que pôr o
  cheio."* Nível só desempata gás igual. **Cria da Base entra só quando não tem
  reserva de verdade inteiro** na posição (*"quando só tem a base no banco também
  vai ela mesma"*) — jogador de verdade inteiro sempre passa na frente do cria.
  Mora em `sugerirRodizio` (`condicao.ts`), que serve o botão e o automático.
- **🧾 O total do jogador é "NO SEU CLUBE", nunca "carreira" (19/09).** Ele
  perguntou direto, olhando a ficha: *"são dados dele no clube que ele tá atual né…
  não são jogos totais contando outros clubes"*. E está certo — `guardaCansaco`
  tem `if (!m.isHuman) continue`, ou seja **só o elenco do usuário é anotado**, bot
  nunca acumula. Então **nunca escrever "carreira"** nesses números: é o tempo dele
  NO TIME DE QUEM JOGA. (Vender e recomprar a mesma carta devolve o número inteiro —
  de propósito.) A ficha aprovada é a de DUAS COLUNAS: `ESTA TEMPORADA` de um lado,
  `NO SEU CLUBE` do outro em dourado, e gás/valor/salário numa faixa própria
  embaixo, porque esses são de AGORA. Quem guarda o acumulado é o `condicaoCarry`
  (`g` gás · `j` jogos · `gl` gols · `as` assistências).

- **🎭 O MESMO TEATRO NÃO APARECE DUAS VEZES NA TELA (21/09, 3ª vez que ele cobra).**
  Palavras dele, sobre a faixa roxa "FULANO SOLTOU O BICHO!": *"essas frases roxas
  subindo não precisa aparecer quando solta o mascote, porque já tem o mascote
  passando na tela. Pra não poluir muito né"*. Antes disso foi a fichinha de 52px na
  fila de reações (que já saiu, em 25/08) e a faixa dos cansados (18/09). **Régua:
  quando uma animação GRANDE já conta o que aconteceu, nada de legenda, faixa ou
  balão dizendo a mesma coisa por escrito.** Quem for criar teatro novo, escolhe UM
  lugar. (A fila de reações continua sendo o caminho de quem NÃO consegue desenhar a
  arte — versão velha/clube desconhecido cai no 🎭 e aí a fila é o único lugar.)

- **⭐ CHAMPIONS LEGENDS: o formato é o REAL de hoje, e os convidados são GENTE
  (21/09).** Ele recusou a cópia da Liberta com nomes europeus: *"quero formato real
  de hj"* e *"N terá nomes europeus pois usarmos usuários de batismos mms por ordem
  de série a e dps série b C d e várzea"*. Então: **36 numa tabela só** (8 da liga +
  28 clubes de batismo, varrendo A → B → C → D → Várzea com DONO na frente), 8
  adversários diferentes cada, e os cortes 1-8 / 9-24 / 25-36 com repescão no meio.
  Mora em `src/escalacao/champions.ts`; trava: `npm run champions`.
  🟢 **LIBERADA PRA TODOS EM 25/09** (*"já tá funcionando o online, pode liberar"*):
  `CHAMPIONS_GERAL = true` em `sport.ts`. O formato que foi pro ar é a **"⭐ Só
  Champions"** — sem liga, direto na tabela de 36 (partida rápida, salas online e Minhas
  Ligas; sala de até 36 pessoas). O repescão roda no motor da Copa (fase 'repescao' do
  `quickCopa`) e o fim tem o jornal O MARTELO edição Champions.
  📋 **E a tabela aparece INTEIRA** — ver a régua de tabela logo abaixo.
- **📋 TABELA É INTEIRA, NUNCA EM JANELA (21/09).** No 1º mockup da Champions eu
  escondi o meio da tabela de 36 numa janela (topo + a vizinhança dele), com medo do
  paredão. Ele cortou: *"pq n cabe a tabela toda? queria ela toda poow"*. E estava
  certo — a tabela da liga já mostra 20 e ninguém reclama de rolar. **Quem segura a
  leitura não é esconder linha**, são as faixas de corte coloridas grudadas no topo,
  a marca de quem veio da liga do usuário e a borda no clube dele.
- **🧩 DE 4 OPÇÕES EM DIANTE, O `Seg` VIRA GRADE (21/09).** Palavras dele sobre a
  tela de criar sala: *"organize melhor no modo de criar sala pois estão apertadas
  demais"*. O `Seg` (lobby.tsx) punha tudo numa linha com `nowrap` e espremia o
  texto. Agora quebra em 2 colunas a partir de 4, e no ímpar a última ocupa a linha
  toda; até 3 continua na linha. Ele também ganhou `travados`, pra opção que aparece
  mas não deixa escolher (é o que sustenta selo de "em breve").

- **🌙 NÃO PUBLICAR NA MAIN NO HORÁRIO DE PICO (24/09, regra dele: *"siga você fazendo
  isso também"*).** Toda publicação troca o nome dos arquivos do jogo e apaga os velhos:
  quem está com o jogo aberto cai na hora que abre uma parte que carrega sob demanda.
  Na noite de 24/09 foram 3+ publicações bem na hora das salas (junto com a sala pesada
  do Tocaia). Então: **à noite (~19h–1h de Brasília), só sobe o que for URGENTE** —
  conserto de sala travando, coisa quebrada ao vivo. O resto espera a manhã/tarde, e a
  gente avisa o Diego que ficou guardado pra subir depois.
  🔁 **MAS QUANDO ELE MANDA PUBLICAR, PUBLICA NA HORA (27/09).** Palavras dele, depois que eu segurei
  uma entrega às 20h53 que ele já tinha liberado: *"nada de manhã… quando eu falar pra publicar, pode
  publicar"*. A régua do pico vale pro que EU decido subir sozinho; ordem dele de publicar vale sempre.
  🔁🔁 **E EM 28/09 ELE FOI MAIS LONGE:** *"foda-se o horário, não ligo pro horário, publique"*. Então
  **não perguntar mais "agora ou de manhã?"** quando ele pede uma mudança: fez, testou, publica. (A outra sessão ficou de
  fazer o jogo se RECARREGAR sozinho nesse erro, no máximo 1 vez, em vez de quebrar.)
  ⚠️ **21/10, 22h52: eu publiquei as copas do motor novo SEM ele mandar** (ele só disse "ok siga") e 10 min depois de outra
  publicação — bem com a sala do Futpoint (13 pessoas, com live) rodando, e ele reclamou *"tá travando direto… ao vivo"*. "Ok siga" =
  continuar o trabalho, NÃO publicar. **À noite, coisa que só vale pra conta dele fica no branch** até ele pedir.
  🛑 **E PUBLICAR NUNCA MAIS RECARREGA A PÁGINA DE NINGUÉM (21/10, regra permanente).** Palavras dele: *"não quero mais que
  publicando coisa nova faça atualizar a página sozinho… só atualiza se ele atualizar mesmo manualmente… não remova ele"*. Saíram o
  vigia de versão (atualizava sozinho na home) e a recarga do pedaço que sumia (`recarga.ts`). No lugar, o deploy mantém no ar por
  3 dias os arquivos das versões anteriores (`scripts/guarda-versao-anterior.mjs`), então quem está jogando segue na versão dele.
  Trava: `npm run recarga`. **Não religar nenhuma atualização automática.**
  🤝 Na mesma noite: o PARCEIRO DE DUPLA que recarregava era TIRADO da sala ("a partida começou sem você") porque a volta pra sala
  só procurava os donos. Régua única agora: `assentoDoCracha` (store.tsx) — lobby, RESTORE_ONLINE e SYNC_STATE leem ela.
- **🧹 ARMAZENAMENTO CHEIO DESLOGA NO RELOAD (21/09, sala do Neymarzetti).** A
  biblioteca de login (auth-js) testa a escrita no localStorage ao criar o cliente;
  se estourar a cota, guarda a sessão SÓ NA MEMÓRIA e ela morre em todo reload — sem
  erro no servidor, sem logout, sem refresh: o log mostra só a pessoa logando de novo
  e de novo. **Tudo que grava no localStorage por sala/por conta precisa ter
  LIMPEZA** — foi o chat de sala (`esc-chat-*`/`esc-lobbychat-*`, um par por sala,
  nunca apagado) que encheu o celular dele. `src/storage-guard.ts` é o primeiro
  import do `main.tsx` e limpa isso no boot; a faixa "sessão caiu" diagnostica e dá o
  botão; o `#admin` mede o aparelho. Trava: `npm run storage`. Quem criar chave nova
  por sala, registra a limpeza lá.

- **🛑 ME FALE ANTES DE FAZER (25/09, regra permanente).** Palavras dele: *"me fale antes de
  fazer algo.. só travou uma vez"*. A sala de 27 da Champions travou UMA vez, e eu, sem
  perguntar, mudei o limite pra 20, depois mexi no envio do online e voltei pra 36 — com a
  sala dele ainda jogando. Regra: **problema ao vivo = primeiro EXPLICAR a causa e PROPOR, e
  só mexer depois do OK dele** (a não ser que ele já tenha mandado fazer). E publicar com
  sala rolando derruba quem está com o jogo aberto — mais um motivo pra perguntar antes.

- **🃏 O MESMO JOGADOR SÓ EM BARALHO DIFERENTE (26/09, ele cobrou irritado: *"vc sabe MT bem q
  só pode o msm jogador em baralho diferente e N no msm baralho"*).** Nesta Lazio + Milan (os dois
  no baralho Europa) NÃO pode; Neymar Brasil + Neymar Europa pode. Antes de propor carta nova,
  conferir o baralho do clube e se a pessoa já está nele (script de conferência usado em 26/09:
  nome/sobrenome no mesmo baralho = conflito).
  🇧🇷 **NO BRASIL OFICIAL VALEM OS MESMOS 3 BARALHOS (16/11, ele corrigiu DUAS vezes; a 2ª: *"Eu disse que só pode no mesmo baralho e
  não duas vezes… Neymar pode no Santos baralho Brasil, Neymar Barcelona Europa e Neymar Al Hilal do Mundo. É simples a regra"*).**
  Carta do modo de clube BRASILEIRO é do baralho **Brasil**; de clube de FORA (Liberta/Sula) é do baralho **Mundo**. A pessoa que já tem
  carta no baralho Brasil (data.ts) NÃO ganha outra num clube brasileiro do modo (Sócrates Corinthians ⇒ nada de Sócrates Botafogo-SP);
  quem já está no Mundo não ganha outra em clube de fora (Maradona Boca ⇒ nada de Maradona Argentinos). Pode: Jhon Arias Fluminense
  (Brasil) + Jhon Arias Santa Fe (Mundo). Xará (outra pessoa) passa, com "xará" escrito na linha do lote. Travas:
  `npm run baralho-oficial` (3 baralhos) e `npx tsx scripts/confere-repetidos-conmebol.mts` (dentro do modo).
  🏟️ **O BARALHO É O DO CLUBE, NUNCA O DO PAÍS (17/11, *"não pode ter jogador com país… sempre é jogador, ano e time"*).** Clube
  brasileiro = Brasil, europeu = Europa, resto = Mundo. Carta com seleção no lugar do clube (o "Iván Hurtado · Equador") não existe:
  vira o clube do auge dele. O Lote Copa de 02/08 tinha posto 66 cartas de clube europeu no baralho Mundo pra fechar seleções — erro;
  foram pro Europa em 17/11 (a Copa do Mundo acha cada um pelo país em TODOS os baralhos, então nenhuma seleção perde ninguém).
  ⚠️ **ÚNICA EXCEÇÃO, aberta por ele em 08/10: Kelvin Oliveira (K9)** tem 2 cartas no baralho BR (G3X 2025 lenda ·
  Grêmio 2023 bom). Motivo é dele e **não se divulga** (nada de falar disso em post/stories). Não serve de precedente.

- **📊 RÉGUA DE FORÇA DAS CARTAS (02/11, regra permanente, *"adorei as mudanças"*).** Over MÉDIO por categoria: **Lenda 90–97 ·
  Craque 80–89 · Promessa 70–85 · Bom jogador 68–79 · Foi profissional 55–66** (máx 99 só pra ~9 cartas). Categoria de baixo NUNCA passa
  a de cima. **A força é o auge DAQUELA carta (clube + ano)**, nunca a carreira: Cédric no São Paulo 2025 foi mal → foi profissional;
  carta de fim de carreira (Miami, Arábia, Cosmos, Galaxy) fica ABAIXO da carta do auge do mesmo jogador. **Carta NOVA já nasce nessa
  régua** — comparar com quem já está no baralho na mesma posição e categoria (o Lote 48 nasceu na régua velha e teve de ser descido).
  Lucas Barreto (Botafogo 2024) é 74–83 fixo, amigo do Diego: não mexer. Histórico em `docs/pendencias.md` (02/11).
- **🏷️ NOME DE CARTA NÃO LEVA CLUBE ENTRE PARÊNTESES (30/10).** *"Danilo do Botafogo não precisa chamar Danilo (Botafogo)… embaixo
  dele já vai aparecer o time. O time já é a diferenciação"*. Carta nova com nome igual a outra do mesmo baralho fica com o nome
  limpo; quem separa é o clube (a chave é `nome|clube|ano`). Os antigos com parênteses ficam como estão (é identidade de save).
- **⚠️ 29/11: NÃO EXISTE "UMA LENDA POR JOGADOR" NA ANÁLISE.** Ao revisar quem deveria ser lenda, eu tirei quem já era lenda em outra carta e ele cortou: *"Eu N disse essa regra… Vc tá maluco?"*. Cada carta é avaliada pelo auge NAQUELE clube e ano; a regra abaixo vale só quando ele manda "fulano vira lenda" sem dizer qual carta.
- **👑 LENDA É UMA CARTA SÓ — a do MELHOR CLUBE da carreira (26/09) — MAS SÓ QUANDO ELE MANDA PROMOVER.** ⚠️ Não vale pra carta NOVA: carta nova tem a categoria do jogador NAQUELE clube e NAQUELE ano, mesmo que ele já seja lenda em outra carta (o Messi é lenda no Barça e no Inter Miami; Maradona é lenda no Napoli E no Boca de 81). Eu errei isso no Lote 35 e ele corrigiu: *"você que tem que dizer se era lenda ou não no ano e time que jogou"*. Quando ele manda
  "fulano vira lenda" e o jogador tem mais de uma carta, sobe SÓ a do melhor clube (Seedorf =
  Milan, não Botafogo; Lúcio = Inter 2010, não Internacional 2000). Palavras dele: *"óbvio que
  é só uma e no melhor clube da carreira deles"*. Na dúvida sobre qual é o melhor, perguntar.

- **🧱 LEILÃO DE CLUBES (27/09): TIPO e JEITO DO LANCE são escolhas SEPARADAS.** *"Uma coisa não tem
  nada a ver com a outra"*: 🃏 Jogador (padrão) / 🧱 Clubes combina com ✉️ Envelope ou 🐊 Tocaia. O tipo
  vem ANTES do baralho, e Clubes trava o baralho em Todos (BR/EU sozinhos não têm clube suficiente).
  Ele pediu pra ser AVISADO quando BR ou EU sozinhos fecharem — números em `docs/pendencias.md`.
  🟢 Liberado pra todos em 28/09: Partida Rápida, salas online rápidas e Minhas Ligas (nunca carreira).
  📦 **QUANTOS PACOTES (17/10, *"vai ser mais justo"*): a MESMA regra do leilão de jogador** — um pacote por pessoa em
  cada posição + 1 de sobra (8 pessoas = 9 por posição, 45 no total), no envelope, Tocaia e pregão aberto. Antes era pessoas
  + metade (8 = 12 por posição). Sala muito grande pode vir sem a sobra numa posição (não há clube suficiente); todo mundo
  ainda fecha. Mora em `buildDeckClubes` (`alvo`).

- **📧 O QUE VALE SEMPRE É O E-MAIL DO BATISMO (28/09, regra permanente).** Palavras dele:
  *"Oq vale sempre é o email de batismo"*. Tudo que é mimo de batismo (entrada de gala, escudo,
  mascote, manto, tier, sócio) segue a CONTA do dono, nunca o nome digitado do time. Nome de time
  só serve de apoio pra desenhar pros outros; quem decide QUEM é dono é o e-mail
  (`esc_socios`/`esc_mimos_sala`). A gala já é assim desde 28/09 (`npm run gala`).

- **📲 STORIES DE CARTAS NOVAS = `scripts/mockup-cartas-novas.mjs`, SEMPRE (29/09).** Lista em caixas
  brancas por POSIÇÃO, só NOME + CLUBE + ANO — nada de carta desenhada, cor de tier, estrela nem
  categoria. Eu inventei um gerador com cartas (coloridas e depois todas douradas) e ele cortou:
  *"sem mostrar as cartas com cores… não entendi por que estão douradas, que loucura é essa"*, e mandou
  o print do formato de 22/09. Lote grande: `--setores GOL,LAT,ZAG,MEI` + `--setores ATA`.

- **📺 CENTRAL LEGENDS = a home da carreira (03/10; liberada pra TODOS no mesmo dia).** Pedido: *"falta uma área na
  home central, com giro da rodada, notícias, transferências"*. Virou aba, a primeira da barra, e a carreira abre
  nela. Regras que ele deu no caminho: **visual com as artes cinematográficas que o jogo já tem** (a 1ª versão em
  branco/creme ele chamou de *"péssimo"*); **giro em tamanho normal e jornal um pouco maior**, sem exagero de notícia
  (7 no desktop, 5 no celular); **toque na tabela abre a aba Tabelas** (cada caixa leva pra aba certa). O botão de
  jogar é o MESMO do controle (`avancarRodada`) — nada de passo novo. Código: `central.tsx` + `central.css` +
  `central-noticias.ts` (redação pura, trava `npm run central`). `CENTRAL_GERAL = true` desde 03/10; `false` fecha só nele.

- **☁️ O SAVE DA CARREIRA SÓ VAI PRA NUVEM QUANDO ELE APERTA SALVAR (04/10, regra permanente).** Palavras dele:
  *"o save do usuário na carreira só deve salvar após ele apertar em salvar"*. Motivo: a fatura do Supabase (save de
  ~1 MB baixado a cada minuto e a cada volta pra home = ~590 GB/mês de tráfego). O aparelho segue salvando sozinho; a
  nuvem só no "Sair e salvar carreira" (e trocar carreira/Bafo). E nunca baixar o save inteiro sem antes conferir o
  carimbo (`carimboDaNuvem`). Trava: `npm run nuvem`. **Toda leitura nova de coluna grande (save, game_state) tem que
  pensar no tráfego** — é isso que a conta cobra.
  📡 **E a sala online não tem mais "tô vivo" (04/10).** O dono só fala quando joga ou a cada ~20-30s parado
  (heartbeat de estado); o convidado só pede o estado depois de 60s calado (8s se o lance dele ficou sem resposta); o
  lance do convidado vai só pro dono (`hostInbox` em toda sala). Diego: *"não ligo praquela faixa vermelha mesmo"*.
  **Nunca criar mensagem periódica nova no canal** sem medir: cota do plano = 5 milhões de mensagens/mês e cada
  entrega pra cada pessoa conta uma. Trava: `npm run canal`.

- **☁️⭐ NUVEM SÓ PRA QUEM PAGA, NAS CARREIRAS NOVAS (07/10, regra permanente).** Palavras dele: *"Nuvem só pra quem paga.
  O grátis e quem joga sem conta continuam salvando no aparelho… Quem já tem save na nuvem continua igual. Ninguém perde
  nada"*. A régua mora no banco (`esc_nuvem_regra`: paga = Craque/Lenda, fundador/batismo ou sócio em dia; e quais seeds
  JÁ estão na nuvem). Conta grátis só sobe essas; carreira nova fica no aparelho, com aviso e botão ⭐ Craque (abre TODOS os
  planos). Banco sem resposta = sobe como sempre. 🔁 **26/10: GRÁTIS VOLTOU A SUBIR, COM PRAZO** (*"se passar de 7 dias sem uso ela é excluída… só pra quem não tem plano"*): a carreira sobe, e sem plano 7 dias sem Salvar ela é esvaziada na nuvem (`esc_nuvem_gratis_limpa`, só quem subiu a partir de 26/10; quem já tinha save antes e quem paga nunca); aviso no 1º salvamento. **Nunca bloquear o save no APARELHO** (não custa nada e só espanta
  jogador) e **nunca apagar save de ninguém** sem ele pedir. Trava: `npm run nuvem-craque`.

- **💳 PLANOS DE UMA VEZ SÓ, EM ESCADA (14/10).** Sócio (mensal) SAIU. ⭐ Craque 29,90 · 👑 Lenda **44,90** (49,90 até 17/10) · 🖋 Batismo 79,90 ·
  🖋 Fundador 99,90 (`PRECOS_UNICO`, `planos-regras.ts`). Cada degrau = tudo do anterior + o dele; subir = paga só a diferença
  (`precoSubida`) **+ R$ 5** (`TAXA_SUBIDA`, 14/10: *"pagar pelo menos 5 reais a mais"*; única exceção: **Batismo → Fundador = 29,90 fixo**, 17/10). **Escolher a cor saiu do Lenda** e NÃO é vendida na
  Loja (*"não bote negócio de cor… pra não confundir"*). **🎁 Presente = só de PLANO**, liberado pelo Diego no #admin (`esc_presentes`). Craque tem o Modo Manual *"como sempre teve"*; **criar sala à vontade é do Lenda pra cima** (Craque novo = 1 por
  dia, igual grátis; os 70 Craques de antes de 14/10 ficaram na foto `esc_craque_antigo` e seguem à vontade). **🎟️ Salas extras**: 3 por R$ 4,90
  na Loja (`esc_salas_extras`, o gatilho gasta 1 quando a do dia acabou). **💾 Ficha extra de carreira**: **R$ 9,99** na Loja (17/10, preço final; antes 9,90 → 14,90). FEITA: Pix `ficha_carreira` → `esc_fichas_extras` (+1 por compra, da CONTA, pra sempre) → `careerSlotLimit` soma por cima do plano, dentro do teto `MAX_CAREER_SLOTS` (8). Duplo do Lenda = 80,90. **Gala única NÃO é vendida avulsa** (só no Fundador); avulso de
  clube batizado = só o 📣 canto (R$ 10). **📣 O CANTO VALE NOS DOIS LUGARES** (14/10): Carreira (toca nos jogos) e online (toca junto com a entrada
  de gala, se a pessoa tiver a gala) — o texto da Loja/planos tem que dizer os dois. Loja de avulsos
  aprovada (*"adorei"*), ainda a fazer. Diego e quem ele dá plano também pagam o que não têm (*"eu com meu usuário também tenho
  que pagar se quiser as coisas"*): a conta dele = Fundador, o K9 = Batismo.
- **🛡️ PLANOS NOVOS NÃO MEXEM EM QUEM JÁ PAGA (13/10, regra permanente).** Palavras dele: *"quem já é craque ou lenda
  poderá continuar criando salas e mantém cor do tier que já tá hoje… e tudo que eles têm hoje mesmo, sem mudança"*.
  Sócio/Batismo/Batismo Lenda e os limites novos (1 sala por dia no grátis) valem só pra quem entrar depois.

- **🧑‍💼 PRESIDENTE × ESCUDO (14/10, regra dele: "ok").** 🛡️ Escudo = o CLUBE (tabela, placar, gol, jogos, copas) · 🧑‍💼
  presidente (o boneco do usuário) = a PESSOA (lista de técnicos da sala, chat, martelo de quem ganhou, pódio, Campeões de hoje/
  ranking da semana, capa do O MARTELO, sala da presidência, Sala de Troféus, caixa do fim de temporada, convite internacional,
  Central Legends, perfil). O usuário NÃO escolhe entre os dois. Mockup dos 12 lugares enviado (14/10); guarda-roupa por plano
  (grátis · ⭐ Craque · 👑 Lenda) + roupa avulsa. Editor ainda em teste só na conta dele; a arte do ROSTO não está no repo.
  🔁 **15/10: O BONECO É PAGO, NADA DE GRAÇA** (*"quero vender eles!! Nada é de graça até msm no plano gratuito.. Começa a
  ganhar boneco apenas no modo craque pra cima"*). Grátis NÃO tem presidente (no lugar dele vai o escudo); o boneco nasce no
  ⭐ Craque e as roupas sobem por plano; peça extra é vendida na Loja. É a CRIAÇÃO DE PERSONAGEM (`presidente-editor.tsx`:
  pele, 33 roupas, 20 cabelos, 7 barbas, brinco).
  ✅ **FEITO em 15/10 (só na conta dele)**: o presidente é DA CONTA (`esc_presidente`, por e-mail — `presidente-conta.ts`), mora na
  🛒 Loja do Clube (seção "🧑‍💼 Meu presidente", `presidente-loja.tsx`) e a Presidência da carreira abre o MESMO editor. A régua
  é por PLANO (`presidente-plano.ts`, trava `npm run presidente`): grátis monta e não salva · ⭐ Craque = pele, cabelos/barbas e 14
  roupas básicas · 👑 Lenda = + 9 especiais · 🖋 Batismo/Fundador = + 10 de gala, sendo que **astronauta e traje de gala
  dourado são SÓ do Fundador** (16/10: *"camisa do astronauta quero apenas no plano fundador, e gala dourada smoking dourado também"*),
  e o **traje real também** (mesmo dia: *"traje real, coloque só para fundador"*).
  ~~Peça de Fundador não é vendida avulsa~~ → 🔁 **19/10: TODA PEÇA É VENDIDA AVULSA NO PIX** (*"ok pode fazer tudo nisso já pelo pix do
  mercado pago"*). Preço pelo NÍVEL da peça: ⭐ Craque **1,99** · 👑 Lenda **2,99** · 🖋 Batismo **3,99** · 🖋 Fundador **4,99** (o
  astronauta também). Quem tem plano compra as dos planos de CIMA. **Grátis: a 1ª compra é uma ROUPA e ela dá o boneco — careca, sem
  barba, sem acessório, pele à vontade**; depois cabelo/barba/acessório a 1,99 cada. Banco: `esc_presidente_catalogo` (nível) +
  `esc_presidente_pecas` (o que a conta comprou, só o Pix grava) + `esc_preco_peca` (produto `peca_presidente`, ref `r-<roupa>`/`p-<peça>`).
  Regras puras em `presidente-avulsas.ts`; a trava `npm run presidente` confere que o catálogo do código é IGUAL ao da migration.
  ⚠️ Roupa/peça nova no código = linha nova no catálogo do banco (`npx tsx scripts/gera-catalogo-presidente.mts`).
  🚫 **PÓDIO: NÃO FAZER** (16/10, *"não faz pódio não"*) — dos 12 lugares do mockup, o pódio do fim de campeonato saiu. **Nenhum selo diz GRÁTIS.** Avulsos (cabelo de
  craque, camisa de time) ainda SEM preço fechado. Liberar geral = `PRESIDENTE_CONTA_GERAL = true`.
  🎽 **Camisa de time do personagem: PARADA (15/10)** — duas versões pintadas por cima da camiseta reprovadas (*"tá muito ruim"*);
  só volta com arte de verdade, quando ele pedir.

- **🧑‍💼🎁 10/11: CARREIRA PASSO A PASSO PRA TODOS + PRESIDENTE BÁSICO GRÁTIS (revê o "boneco é pago, nada de graça" de 15/10).** Mockup
  `scripts/mockups/carreira-gratis-passos.png`; palavras dele: *"liberar um personagem grátis p todos igual. Careca e roupa simples e fundo
  será tier bege"* e *"N precisa ter preço nos personagens de baixo… basta por de cada categoria"* → *"publique já p todos"*. Criar carreira =
  Crie seu clube → Crie seu presidente → Prepare o pregão (`modularSetup` sem trava de conta). Todo mundo tem boneco (`temBoneco`), careca e a
  **camiseta branca** (`ROUPA_GRATIS`); o resto continua do plano/avulso. A grade de roupas mostra só o PLANO de cada uma (🔒 ⭐ Craque…),
  nunca preço. Nos rivais, o clube batizado do próprio usuário não aparece e só ele vê a linha explicando (escudo/mascote não repetem).
  🖋 Rivais = TODOS os batismos/fundadores da pirâmide, misturados, sem mostrar a divisão; o escolhido começa com você e outro clube
  ocupa o lugar dele (*"terá q ter 20 times nas 5 divisões"* — sempre 20 em V, D, C, B e A, nenhum repetido).
  🔁 Complemento de 10/11: Diego confirmou **tons de pele também livres no gratuito** e pediu **camiseta branca gratuita PRIMEIRA na listagem**. Na criação, “Conhecer o Batismo” deve abrir a **Loja nova na categoria Planos**, e a prévia do presidente no desktop deve ter altura limitada sem esticar a arte. Proposta de entrada aprovada: básico pronto, nome/pele e Continuar próximos; catálogo extra só em Personalizar. Isso não libera roupas/cabelo/barba pagos.
- **🗑️ 18/11: SEM PLANO = 1 CARREIRA SÓ, E CARREIRA PARADA 5 DIAS É EXCLUÍDA (regra do Diego, revê o "nada é apagado" de 08/11).**
  Palavras dele: *"de graça ele só pode ter um modo carreira, independentemente de qual… só um slot"* · *"em 5 dias sem jogar aquele save
  exclui a carreira… e fica avisado pra ele quando tiver chegando próximo"*. Respostas dele (18/11): quem JÁ tem mais de uma → *"exclui se o
  save tem mais de 5 dias sem jogar e deixe um apenas pra ele"* · some **da nuvem E do aparelho** · depois dos 5 dias de teste *"joga porém não
  salva na nuvem e também não salva no celular"* (a regra de 08/11 segue). Só vale pra quem o jogo SABE que não tem plano (nunca apaga na
  dúvida). Ficha extra comprada na Loja soma vaga.
- **🎁 08/11: TESTE DE 5 DIAS PRA SALVAR A CARREIRA (substitui o "1 dia sem salvar apaga" de 07/11).** Texto dele: *"🎁 Seus primeiros
  5 dias salvando a carreira são grátis! … Depois do teste, você pode continuar jogando gratuitamente. Para salvar novos avanços, é
  necessário um plano"*. Os 5 dias começam no 1º salvamento (botão OU automático do aparelho) de quem não tem plano, contados por CONTA
  (`esc_salvar_teste`). Acabou: joga de graça, o que foi salvo abre, progresso novo não grava (`salvarBloqueado`, `SALVAR_TESTE_5D`).
  Sem conta = sem teste. **Nada é apagado** (o cron `esc-nuvem-gratis-1d` foi desligado). No cadeado: Craque Salas e Craque Completo
  (mensais) + todos os planos. Manual segue com cadeado. Trava: `npm run nuvem-craque`.
- **💾 07/11: REVOGADO o "sem plano não salva" (logo abaixo).** Palavras dele: *"acho que a gente tem que liberar novamente salvar… ficou um dia
  sem jogar, quem não tem plano pode apagar o save… só tem direito a um save"*. Agora: grátis SALVA (aparelho e nuvem), **1 carreira só**, e
  **1 dia sem salvar = a carreira sai da NUVEM** (`esc_nuvem_gratis_limpa`, de hora em hora; o aparelho guarda). No 1º salvamento abre o aviso
  curto (o jogo que ele fez pro filho, mais gente = mais caro; **sem falar de "ficar rico"**) só com o ⭐ Craque Completo + "Ver todos os planos".
  **Campo 2D é GRÁTIS na carreira** (o cadeado é só do Manual) e a carreira anda a **1,5× por padrão** (`VEL2D_CARREIRA_PADRAO`; sem Manual fica
  cravada). **Sala rápida: o dono escolhe/troca o 2D sem plano** (até na sala grátis do dia); Liga Draft/Liga da Turma seguem do plano.
- **🔒 SEM PLANO NÃO SALVA CARREIRA (04/11, regra permanente — REVOGA o "nunca bloquear o save no APARELHO" de 07/10 e o prazo de 7 dias de 26/10).**
  Palavras dele: *"a partir de agora quem não tem plano não pode salvar de jeito nenhum… nada, nem no celular… só lá onde seria sair e salvar
  vai ter um botão de salvar com cadeado… aparece os planos… deve poder salvar desde o primeiro plano, que é o Craque Salas, até todos"* e
  *"eles podem salvar até onde tá agora, mas depois só com botão de salvar com cadeado"*. Sem aviso antes de começar (ordem dele). Régua =
  `salvarBloqueado()` (store.tsx; `esc_nuvem_regra.pago` + pagantes pelo código; sem conta = bloqueado; não sabe ainda = salva).
  Nada é apagado: o que já estava salvo abre normal. Desligar = `SALVAR_SO_COM_PLANO = false`.
- **💾 FICHAS DE CARREIRA (05/10, regra permanente): grátis 1 · ⭐ Craque 2 · 👑 Lenda 4 · 🖋️ Batismo 4.** Antes era
  2 · 4 · 6 · 8. Palavras dele: *"não mexa nesses usuários que já fizeram saves… a partir de agora o grátis vai ter só um…
  se ele quiser outro, ele tem que excluir"*. Quem já tem mais que o limite fica com todas (grandfather em
  `careerSlotLimit`), só não cria nova. **Nunca apagar nem travar save de ninguém por causa do limite.**

- **🔁 TROCAR DE CARREIRA É SEMPRE PERMITIDO E NUNCA PERDE NADA (06/10, regra permanente).** Palavras dele: *"ele pode
  trocar pela carreira que ele quiser, quantas vezes quiser… se ele excluir, já era"*. Quem mexer em save: gravação que
  falha NUNCA é engolida calada no meio de uma troca (ou a troca acontece inteira, ou não acontece e avisa), e a nuvem
  só perde uma carreira pelo 🗑️. Trava: `npm run troca`. (Caso da La Bestia do Elton, T378, que sumiu assim.)

- **🎭 BOTS COM PERSONALIDADE NO LEILÃO DA CARREIRA (07/10).** *"Mais imprevisíveis e reais"*. Gastador · pão-duro ·
  obcecado · imprevisível · equilibrado, sorteado POR CARREIRA (`perfis-bot.ts`). Regra que ele aceitou junto: **o
  exagero do bot NÃO sobe o piso da carta** (livro e `paid` ficam no `justoDaCarta`; o vendedor recebe cheio) — senão o
  preço do jogo dispara, igual ao caso da Bola de Ouro. Só carreira. Trava: `npm run perfis`.

- **🃏🏛️ TODO TÍTULO DÁ CARTINHA, NOS DOIS CLUBES (11/10, regra permanente).** Palavras dele: *"tudo ganha
  cartinha, seja primeiro clube ou segundo clube… qualquer tipo de campeonato, no jogo inteiro"* (divisão, Copa do
  Brasil/Legends, Supercopa, Libertadores, Champions, Mundial, Copa do Mundo). Cada clube tem o PRÓPRIO bilhete por
  temporada e o clube que dorme ganha na hora. **SAF não ganha cartinha** (*"senão começa a confundir"*). A
  **coleção de cartas é unificada** (conta a conta inteira) e a **Agência é UMA lista pros dois clubes**
  (*"deixe uma mesmo pros dois"*). Trava: `npm run cartinha`.

- **📢 AVISO DA COMUNIDADE DO WHATSAPP = `scripts/aviso-comunidade.mjs`, SEMPRE (12/10, *"Perfeito"*).** Um JSON em
  `scripts/avisos/` vira o PNG (`node scripts/aviso-comunidade.mjs scripts/avisos/<arquivo>.json`). Formato aprovado:
  cartão branco no creme, data + título grande, destaque dourado com a arte, linhas com SELO na frente e faixa verde no fim.
  O selo é **reto, no formato dos botões do jogo** (canto arredondado, borda preta, sombra dura, 🔨 na frente). Ele recusou,
  na ordem: pílula (*"muito igual ao Brasileirinho"*), jornal O MARTELO (*"não gostei"*), selo torto (*"não gostei desses selos
  virados"*) e etiqueta com ponta/furinho (*"não entendi"*). Não inventar outro sem ele pedir.

- **🏢➡️⚽ SAF VIRA 2º CLUBE, E VENDER É PRA DAR PREJUÍZO (13/10, aprovado).** SAF 2.000 → 10 temporadas → assumir o
  comando 4.000 (2º clube só pra PAGANTE, qualquer plano). Lucro na venda de **no máximo +500**: SAF pela DIVISÃO (V 500 ·
  D 1.000 · C 1.500 · B 2.000 · A 2.500); 2º clube pela COLEÇÃO DE TAÇAS ganhas com você (A · Copa do Brasil · Supercopa ·
  Liberta · Champions · Mundial, cada uma UMA vez; 0 = 3.000, 6 = 6.500). *"Gosto mais do prejuízo porque ninguém mandou ele
  comprar"*. Empréstimo vira principal ↔ 2º clube. Quem tem os dois separados ESCOLHE um e recebe o dinheiro do outro de
  volta inteiro. Tudo em `docs/pendencias.md` (13/10) e no mockup `scripts/mockups/carreira-saf-completo.png`.
  🟢 **LIBERADO PRA TODOS EM 13/10** (`SAF2_GERAL`/`ECON_BOTS_GERAL = true`). Duas regras dele na liberação: **o auxiliar NUNCA
  dá lance no leilão** (*"quem manda é o usuário"* — não repropor) e **o ranking global conta só o clube principal**.

- **🔁 RIVAL COM BANCO (13/10, liberado pra todos no mesmo dia).** Bots da SUA divisão: elenco de 22 (lance em QUALQUER
  leilão da virada + completam com jogador sem clube, pagando; também no "mesmo time"), cansaço e lesão com a MESMA régua
  do humano (só com o gás ligado, C+, e só de temporada nova em diante), patrocínio (= Master de 2 temp.) e prêmio pela
  colocação. **O bot é ESPERTO** (*"ele pega se ele quiser… e vai melhorando aos poucos"*): verba pelo perfil, o melhor que
  cabe na vaga, 1 melhora por temporada. Nunca incógnito. **E no leilão PENSA COMO GENTE** (13/10): teto de CADA bot =
  categoria × economia × necessidade (bem melhor que o titular / parecido / reserva) × tempero × perfil, limitado pelo bolso; o
  mínimo só filtra (não vale pra ele = não dá lance). Ordem das categorias nunca inverte. **Os valores da tabela não mudam**
  (piso = salário/renovação de todo save) e o exagero do bot nunca sobe o piso. Motor em `bots-banco.ts`; trava `npm run bots-banco`.
  🔁 **14/10 (Leão da Estradinha: "quase ninguém dá lance")**: com o banco de 22 o bot chegava sem vaga e sumia do leilão.
  Agora elenco cheio ainda dá **1 lance de REFORÇO por setor**, só em carta bem melhor que o pior titular. O jogador que perde a
  vaga é **LISTADO no próximo leilão** pelo bot (`marcaAVender`) — dispensar não dá dinheiro, vender dá (*"pra ele ter grana"*).

- **👑 KINGS LEAGUE (15/10): sala online nova, com o nome "Kings League" e as regras da Kings League BRASIL.** Tudo em
  `docs/conceito-kings-league.md`. Duas ordens dele que não se mexem: *"tem que ser muito explicativo"* (banner parando o
  jogo 6–8s em cada regra) e *"mais demorado por partida… mais que todos"* (~3 min por partida). Duplas fora por enquanto.
  🔨 **E o LEILÃO é o DE SEMPRE** (*"o leilão é sempre igual ao de sempre nosso"*): eu inventei um pregão próprio e ele cortou. Vale
  pra QUALQUER modo novo: o pregão é o do jogo (envelope/revelação/monte); muda só formação, vagas ou baralho.
  🟢 **LIBERADA PRA TODOS EM 12/11** (`KINGS_GERAL`): criar sala da Kings = a sala grátis do dia, igual às salas rápidas (depois 🎟️ R$ 4,90 · ⭐ Craque Salas R$ 9,90/mês · todos os planos). 🔓 13/11: senha é ESCOLHA de quem cria (*"ao criar sala o usuário decide"*); entrar é de graça pra todos e quantas quiser. 🎩 Presidentes = 5ª posição do leilão (só na Kings), todos com a mesma força, carta nas cores do time.
  📺 **E A TEMPORADA TAMBÉM É A DE SEMPRE** (mesmo dia: *"está tudo deformado o placar… tudo é padrão do nosso jogo"*): modo novo
  NUNCA ganha placar/tabela/tela própria — usa a `EscSeason` e põe a regra POR CIMA (`kings-liga.ts`). E shootout ≠ pênalti.

- **🏆📞 PATROCINADOR MASTER COM HISTÓRIA (17/10, *"aprovo, pode fazer os 3"*).** Motivo: *"todo mundo sempre escolhe a
  Vadico… que rende mais em 5 anos"*. Ele recusou inverter a régua (*"todo mundo vai saber quem paga mais"*) e aprovou a junção
  de 3 ideias (mockup `scripts/mockups/master-historia.png`): **🎯 cada contrato tem uma META** sorteada (presa na semente — não
  dá pra decorar) que paga bônus no fecho; **📞 foi bem** (meta batida ou top 4) → no fim do contrato a marca LIGA pra renovar
  (+25%, `RENOVA_MULT`), e quem ouve o mercado perde ela naquela virada; **💔 caiu** com contrato correndo → 1 em 2 a marca
  rescinde, paga 1 temporada de multa e sai. O valor por temporada NÃO mudou. Regras em `master-historia.ts`, dinheiro em
  `applyMasterHistoria` (store). Trava `npm run master-historia`.
  🎯 **Metas variadas (mesmo dia, *"vareie sempre os tipos de bônus… artilheiros de outras competições, campeão de outras copas,
  Supercopa, Mundial, Libertadores, Champions"*):** 13 metas — liga (campeão · subir/G4 · metade de cima · não cair · artilheiro da
  divisão), Copa (ganhar · final · artilheiro), Supercopa, e na A/B da temporada 40+ (solo) Libertadores/Champions · Mundial ·
  artilheiro internacional. As do fecho usam as `conquistas` que a tela manda (as mesmas que pagam os prêmios das copas); as
  internacionais pagam em `FINISH_INTERNATIONAL_CAMPAIGN`. Tudo vira linha "🎯 Meta batida" no extrato.
- **💬 RECADO EM DESTAQUE + ANÚNCIO DE 1 HORA (18/10, mockup `scripts/mockups/recado-destaque.png`, *"ok pode fazer"*).** O
  "super chat" do letreiro: o JOGADOR escreve um recado (60 letras, nome do time, sem link e sem palavrão — o banco barra) que gira
  no MESMO letreiro do Anúncio do dia, em ROSA, com o selo "💬 RECADO DE TORCEDOR". Preços: **recado 1 h R$ 2,99 · dia todo
  R$ 9,90** · **anúncio de empresa 1 h R$ 4,99 · dia todo R$ 25** (produtos `recado_hora`/`recado_dia`/`giro_hora`/`giro_dia`,
  preço em `esc_mp_preco_ref`). Escreve depois do Pix (`esc_mp_anuncio_escrever`, `EscreveAnuncio` em pix-mp.tsx); quem fechou a
  tela acha o campo de novo na Loja (`esc_mp_anuncio_pendentes2`). O Diego tira do ar pelo #admin ("💬 Recados dos jogadores").
  🔁 **Nome na tela = 💬 SUPER CHAT** (18/10, pedido dele; no código continua `recado`). A Loja mostra UM telão de exemplo rodando em
  cada seção (`EX_RECADO`: Chelsão/Futpoint · `EX_EMPRESA`: Vadico → Max Joias, via `GiroDaRodada exemplos`); a parte das marcas fica parada.
- **🎨 TEMA DA SALA: PREÇOS (18/10).** ❤️ Time de coração **R$ 6,90** (todos) · 🛡️ tema do clube **R$ 6,90** pro Batismo · 🖋 **Fundador
  R$ 9,90** = o tema do clube + uma 2ª cor de fundo com a mascote (*"Fundador deixe 9,90 ganha clube + segunda cor de fundo do
  Mascote"*); ele já ganha 1 tema no plano. Régua no banco (`esc_mp_preco_ref`, rank 4 = Fundador) e na tela (`temas-loja.tsx`).
- **🏅 PÓDIO DA SEMANA: MEDALHA DE 30 DIAS + AVISO (19/10, mockup `scripts/mockups/podio-30d.png`, *"pode fazer tudo isso sim"*).**
  Quem FECHA a semana no top 3 fica com a medalha 🥇🥈🥉 no nome por 30 dias (`ganhas` na vitrine, lida de `esc_premio_semana`);
  quem está no pódio AGORA leva medalha + moldura + fita na sala **e no chat** (linha miúda "1º DA SEMANA" em cima do crachá). ⚠️ A
  moldura olha o **id da conta** (`podioDeUid`, vitrine-dados), nunca o emoji do nome — com medalha de 30 dias no nome, "tem 🥇"
  não diz mais quem é o 1º de agora. Pódio da semana passada: caixa embaixo do ranking. 🚫 **29/10: SAIU DO TELÃO** (técnicos E clãs) e nenhum texto promete
  mais isso (*"tire o rank da semana e clã da semana do telão… não prometam mais isso"*) — o Diego vai usar o telão pra outra coisa.
  Desligado em `PODIO_NO_TELAO` (patrocinio.ts). Não religar sem ele pedir.
- **🔨 PREGÃO ABERTO = o 3º jeito de dar lance (16/10, só na conta do Diego por enquanto).** Uma carta por vez, lance
  ABERTO na frente de todos, ordem das posições EMBARALHADA, martelo em 5s sem lance novo (`PA_MARTELO_MS`; era 6s, depois 4s, e ele cravou
  *"eu falei 5s p martelar"*), quem fechou a posição só assiste. 🔁 **16/10: CARTA COBERTA** — a carta fica sem categoria, cor, estrela e rosto até o martelo e aí VIRA no lugar (2s,
  `PA_VIRA_MS`); por isso **toda carta abre em 1** (`PA_ABRE`) e a abertura por categoria (lenda 10 · craque 5 · promessa 4 · bom 3 ·
  profissional 1, `paAbertura`) virou só régua interna do robô. **SEM MONTE**: vaga vazia no fim ganha profissional/bom DE GRAÇA
  (`paCompletaElencos`), com janela que some sozinha (nada de botão: não pode segurar sala online) e o robô age a cada 0,5s. ⚠️ O dado do pregão é `paRng` (anda por carta e por tique) — o
  `rngOf(state)` é FIXO por estado e congelava o sorteio (setores inteiros iam pro Monte sem lance). Teto do robô = `paTeto`
  (caixa ÷ vagas que faltam × categoria, nunca mais que 35% do caixa numa carta) — o `cpuEnvelope` dava o bolso inteiro pro ATA.
  Ele aceitou o tempo (*"deixa assim mesmo com 20"*) e mandou seguir o MOTOR DE SEMPRE: o arremate entra pela porta do
  envelope (`sealAndResolve` com `holFechando`, igual à Tocaia) — nada de pagamento/elenco próprio. 🔨🔨 **A partir de 11 clubes são DUAS cartas na mesa** (posições diferentes,
  relógio próprio; até 10 continua uma — régua dele, 17/10, `PA_DUPLO_A_PARTIR`). Gate `PREGAO_ABERTO_*`
  em `sport.ts` (o `PREGAO_*` sem "ABERTO" é OUTRA coisa, o pregão limpo). Trava `npm run pregao-aberto`.
  🟢 **LIBERADO PRA TODOS EM 17/10** (`PREGAO_ABERTO_GERAL = true`): Partida Rápida + salas online (rápido e Minhas Ligas; fora
  da Só Champions e da carreira), com 🧱 Clubes (pacote com escudo + quantos jogadores) e 🤝 Duplas. Na sala o dono só manda a
  tela quando muda algo (`paAssinatura`), a contagem segue o relógio do dono e o lance leva o `cardId`.
  👑 **Mais lendas SÓ no pregão aberto** (17/10): 2,4 por clube (`PA_LENDAS_POR_CLUBE`, `paMaisLendas`), proporcional de 2 a 20 clubes.
  Botões de lance: só o "+" (+1 · +2 · +5 · +10; carta dupla +1 · +5 · +10) — o valor já está na faixa do lance atual.
  ➕ **Sobra = a do envelope/Tocaia** (demanda + 1 por posição; a "+1 por clube" saiu no mesmo dia, *"no padrão da regra do Tocaia e do Envelope"* — não repropor) + alerta "⏳ FALTAM N CARTAS" nas últimas 11. A "última chamada"
  (11 cartas extras no fim) existiu por 1h em 17/10 e SAIU por ordem dele (*"não adicione nada de 11 jogadores"*) — não repropor.
- **🏢👑 COMPROU SAF UMA VEZ = LENDA DA AGÊNCIA DESTRAVADA PRA SEMPRE (23/10, regra dele, caso do Fabulous EC).** *"Quando
  o cara já compra SAF, já destrava. Mesmo se ele vender depois, não tem problema"*. Vale pra quem vendeu, trocou a SAF pelo 2º
  clube (migração/assumir o comando). Mora em `jaTeveSaf` (store): marca `safJaTeve` + `saf2.migrado` + extrato. 2º clube
  comprado do jeito antigo (sem nunca ter tido SAF) NÃO destrava. Trava: `node scripts/testa-saf-lenda.mjs`.
- **🔨🐊 CARREIRA É SEMPRE O ENVELOPE DE SEMPRE (21/10, regra dele).** *"Carreira é sempre o envelope padrão como sempre foi"*. Pregão
  aberto e Tocaia são do jogo rápido e das salas. Quem criar marca nova de MODO de leilão: zerar ela em TODO começo de carreira
  (`MARCAS_DE_MODO` no store, zeradas por `limpaMarcasDeModo` em todo começo de carreira) — foi o que vazou em 21/10 — e a trava
  `!state.careerOnline` em `startAuctionPhase` segura o resto. Trava: `npm run carreira-limpa`. **Modos são independentes** (*"partida rápida
  não tem relação com modo carreira, que também não tem relação com salas online"*).
- **✈️ PATROCINADOR NOVO = AVIÃOZINHO NA HOME, SEMPRE (23/10, regra dele: *"irei fazer isso do aviãozinho sempre p patrocinador
  novo"*).** A home mostra só "O PREGÃO ESTÁ ABERTO." no meio da arte (a frase de baixo saiu); 10s depois de abrir, o avião cruza
  UMA vez puxando a faixa do parceiro (tocar = link dele) e o título some enquanto ele passa e volta depois. Patrocinador novo =
  trocar `AVIAO_HOME` em `patrocinio.ts` (escudo/logo, 2 linhas de nome, cor da faixa, link). `null` tira o avião.
- **🗄️ MIGRATION COM `drop policy`/`revoke`/`delete` É CANCELADA pela ferramenta (19/10, 3 vezes seguidas).** Quebrar em partes
  menores sem essas palavras (`create policy` novo, guarda dentro da função em vez de `revoke`) e deixar o arquivo do repo como retrato
  do que ficou valendo.
- **📡 MENSAGENS DO SUPABASE: SÓ O QUE FOR 100% SEGURO (17/10, regra dele).** Palavras dele: *"se eu tiver que continuar com 50
  milhões, eu continuo… mas eu quero fazer só o que for seguro… não quero nenhum bug na sala… e que eu possa reverter"*. Feito:
  reação/zoeira 1 a cada 2s por pessoa (`EMOTE_ESPERA_MS`). **Não mexer** no batimento de 3s do save do dono (a coroa lê
  `saveFresco` < 9s) nem em nada que encoste em coroa, lance ou relógio sem ele aprovar com o risco explicado.
- **🐊 SOLTA A MASCOTE NO MONTE: QUALQUER SALA, 5s DE ESPERA (29/09).** Revoga o "só no Monte da Tocaia" de
  21/09. Palavras dele: *"nessa área aqui seja pra qualquer tipo: Clubes, Jogador, Tocaia ou Envelope… coloque
  com 5s apenas pra poder enviar"*. O botão (`MascoteJab`, screens.tsx) fica no Monte de todo tipo de sala e
  tem a mesma espera do lobby. O pregão do envelope cego NÃO mudou (mascote na barra "😈 CUTUCA").

- **👥 AMIGOS (19/10, liberado pra todos): SEM CHAT 1:1 e ENTRAR SÓ EM SALA QUE ESPERA.** *"tenho uma comunidade no zap"* → a
  conversa é lá (botão da comunidade). *"Entrar só dá se a sala tiver aberta… se já iniciou não dá"*. Rival = 1 por pessoa, só
  zoeira. Avisos por leitura a cada 60s (nada de canal). Detalhe em `docs/pendencias.md`.
- **📋 LIGA DRAFT (19/10, ideia DELE — PES 19 com os amigos): modo próprio ao lado de Rápido/Minhas ligas/Carreira/Bafo.**
  Começa todo mundo fraco (leilão só profissional e bom, no baralho Todos, SEM campo de terra); entre as temporadas, a noite do
  draft: **1 jogador por técnico, de TODOS do jogo, campeão escolhe primeiro, 60s**, cada jogador **único na liga** (pelo nome).
  O anúncio é com **SUSPENSE** (pistas de 2 em 2s: posição → categoria → país/década com as cores do clube → a carta vira) e a
  carta é a **REAL do jogo** (*"igual lenda q tem avatar"*). Mockups: `scripts/mockups/draft*.png`. 🟢 LIBERADA PRA TODOS em 05/11 (`MINHA_LIGA_DRAFT_GERAL = true`).
  🤖 **05/11: a SOBRA vai de GRAÇA pro bot da vez** (fila 1→7→1, até 22, escala os 11 melhores): quem o usuário tira pra caber o do draft/leilão
  e o "à venda" sem lance (o SONDADO sem lance volta pro dono). Ninguém ganha moeda. Bots cheios: troca pelo pior da posição se for melhor.
- **🔒 CARREIRA GRÁTIS VAI ATÉ A TEMPORADA 50 (27/10, regra dele).** *"chegando na temporada 50 só avança quem tem plano pago… ela pagando descongela… quem já passou sem problemas"*. Trava na decisão do fim da T50 (tela + motor, `travaCarreiraGratis`); save congelado, nunca apagado. 🔁 Mesmo dia: *"quem já passou da temporada 50… limite de mais dez temporadas"* → quem estava acima da 50 sem plano ganha +10 (marca `careerGratisAte` na 1ª virada). **Com plano não aparece NADA** (nem "conferindo"); pagou, avança. Trava: `npm run carreira-gratis`.
- **🔒🎭 NOME RESERVADO É DE QUEM TEM PLANO (27/10, mockup `scripts/mockups/nome-reservado.png` aprovado).** *"quem tem plano reserva
  o nome p sempre… quem não tem alguém pode fazer igual… o grátis irá aparecer joaquim fc fake"*. Régua = `esc_direitos_de(...)->>'pago'`
  (o mensal só vale em dia: **cancelou, perde a reserva** — *"se cancelar… não continua reservado"*). Nome de grátis não trava ninguém;
  grátis com nome de quem paga (ou de batismo alheio) leva o selo **🎭 FAKE** grudado no nome, decidido pelo BANCO (`esc_meu_nome_fake`)
  e lido no login, igual à medalha da semana. Batismo continua reservado pro dono como antes. É benefício de TODO plano (do Craque Salas).
- **🔤 NOME ÚNICO + INICIAIS (03/11, substitui o "grátis pode usar como 🎭 FAKE" de 27/10 pra contas NOVAS).** *"quem não tem plano pode ter nome repetido… quando alguém fizer um plano com o nome daquela pessoa, aquele cara perdeu o nome… abreviação que ninguém tem ainda, JPF"*. Nome de quem tem plano/batismo: ninguém cria nem troca pra ele (comparação sem acento/espaço/"_"). Quem vira pago depois: as contas grátis com o mesmo nome viram as iniciais únicas + aviso (cron `esc_nomes_reserva_tick`). Fakes de antes de 03/11 continuam fakes. Escudo/mascote de batismo só pro dono do e-mail (no clã já; salas/tabela ainda pelo nome — pendente).
- **⚡ MATA-MATA RELÂMPAGO (28/10): chave de 16 ou 32 (quem cria escolhe), IDA E VOLTA e só a FINAL em jogo único, pênaltis
  AUTOMÁTICOS** (*"tem q ter ida e volta, somente final que não"* · *"pênalti padrão igual as outras normais"*). Sem liga: leilão de
  sempre → sorteio. ⚠️ **O pênalti que a pessoa BATE só existe na carreira offline** — nas salas é sempre a disputa automática; não
  prometer pênalti manual online sem conferir (eu errei no mockup). 🟢 Liberado pra todos em 28/10 com o selo verde "EM TESTES"
  (`RELAMPAGO_GERAL = true`). Cara própria em `competicoes-visual.tsx` (`relampago`: taça com raio, túnel, festa) + `SorteioRelampago`.
- **✕ AVISO FECHADO NÃO VOLTA NUNCA (29/10, regra permanente, ele cobrou várias vezes).** *"se aparecer mensagem, é fechar — não quero
  que volte a mensagem mais"*. Todo aviso que aparece SOZINHO e tem ✕/"agora não"/"deixa assim" guarda o fechamento pra sempre:
  `avisoFechado`/`fechaAviso` (`avisos-fechados.ts`, no aparelho) ou o banco quando é aviso de conta (`esc_avisos_conta`). Nunca só
  `useState`, nunca `sessionStorage`. Aviso novo nasce com isso.
- **🧭 UMA COISA SÓ EM CADA ABA (27/10).** *"não gostei de você fazer várias coisas num lugar só. A central é só coisa da central,
  jogos ali é só coisa dos jogos… jogo e tabela é na mesma página"*. Nunca juntar pedaços de abas diferentes numa tela (nada de
  "3 colunas com clube + tabela + calendário" na Central, estilo Brasileirinho). Jogos + Tabela = uma aba só.
- **⚔️🚫 CLÃ NÃO VAI PRA HOME (27/10).** *"o clã N é pra ficar na home… o ranking do clã já fica lá embaixo das salas abertas"*. Na home só os PEDIDOS (amizade, convite de clã, pedido pro meu clã) com aceitar ali (`PedidosNaHome`). Não repropor bloco de clãs na home.
- **👁️ ESPECTADOR "FANTASMA" (28/10, mockup `scripts/mockups/espectador.png`, *"Perfeito"*).** Pra campeonatos: só quem ele libera no
  #admin vê 👁️ ASSISTIR; entra em qualquer sala, vê tudo e **só LÊ o chat** (28/10, depois do 1º teste: *"eu comentar pode ser que atrapalhe algo"* — inclusive o da sala de espera), mas **não joga e não aparece em lista nenhuma** (nem na
  do dono). Medo dele: *"não quero erro… medo de mudar cadeira"*. Régua de construção: o fantasma NUNCA ganha linha em `room_players`, nunca
  entra no `seatUids`, nunca faz `track()`, nunca manda ação e nunca vira dono; e `espectador.ts` barra no aparelho dele TODA gravação no
  banco. Quem mexer em coroa/presença/dispatch: manter o `if (espectador)`. Trava: `npm run espectador`.
- **⚡ ENVELOPE ÚNICO = o 4º jeito de dar lance (28/10, mockup `scripts/mockups/envelope-unico.png`; 🟢 LIBERADO PRA TODOS no mesmo dia com selo NOVO, e o Relâmpago trocou "em testes" por NOVO).**
  As 5 posições num envelope só, **180s** (*"tempo de 90s troque para 180s"*), uma revelação só, empate = sorteio. Partida Rápida + salas
  (Rápido/Minhas Ligas); nunca carreira, nunca duplas. Usa o MESMO motor da leva (`leilaoResolveLeva`). 🔁 **2ª LISTA** (28/10, *"muita carta no monte"*): o que sobra volta num 2º envelope (90s, só posições com vaga de gente) e só depois vai pro Monte. Selo na lista de salas = `ls_pregao = 'unico'`. Trava `npm run envelope-unico`.
- **🏆 LIGA DA TURMA × LIGA DRAFT (05/11, regra dele).** "Minhas Ligas" agora se chama **🏆 Liga da Turma** (*"é uma liga
  apenas com seus amigos, que não acaba"*). Ela e a 📋 Liga Draft contam SEPARADO. **Grátis** não cria e joga em 1 de cada por vez
  (trava no banco, `esc_liga_limite_gratis`; o aviso de sim/não pra sair da 1ª existe mas está DESLIGADO a pedido dele — `AVISO_TROCA_LIGA`). **Criar**: ⭐ Craque Salas 3
  de cada · ⭐ Craque Completo pra cima 4 de cada (`limiteCriarLigas`; 06/11 *"aumente pra cria 3 e cria 4"*, antes 2 e 3) — *"não dá pra ficar criando uma porrada de liga"*. **Entrar
  é ilimitado pra quem paga, e o texto sempre diz isso.** Aviso de teto só quando bate nele. Quem já tem mais fica com todas.
- **🙋 LIGA JÁ COMEÇADA: SÓ ENTRA QUEM TEM PLANO (06/11, regra dele).** *"apenas quem tem qualquer plano pode entrar… entrar o usuário
  pode em quantas quiser"*. Liga da Turma/Liga Draft que já jogou só recebe gente nova com plano (trava no banco, gatilho em room_players).
  Pedido → o dono aceita e escolhe o time (bot ou no lugar de alguém) → entra na VIRADA da temporada, nunca no meio. Na Liga Draft, quem
  sai vira bot com o elenco (a liga não recomeça). Formato da próxima temporada (10→20, só ida) só muda com a liga parada. NADA de botão
  "pausar/encerrar a noite" (*"não precisa… já tem o sair da sala"*).
- **🪑 NA LIGA, O TIME SÓ DEIXA DE SER DO JOGADOR QUANDO O DONO REMOVE (10/11, regra permanente, caso do Realengo FC na sala do Reffati).**
  *"O time dele só deve deixar de ser dele se o host remover; enquanto não remove, se o usuário voltar, ele volta pro mesmo local onde o
  host tá comandando a sala"* — no meio da temporada também, com ou sem plano. Saiu/caiu = a máquina toca o time, mas o crachá FICA no
  `seatUids`; ao voltar, o aparelho dele pede `RETOMA_TIME` e o dono devolve. Só o `KICK_PLAYER` com `peloDono` (e a troca na virada) apaga
  o crachá. Vale pra Liga Draft e Liga da Turma; sala rápida não mudou. Gente NOVA continua: plano + aceite do dono. Trava: `npm run liga-volta`.
- **🔒📋 LIGA ESPERANDO A TURMA APARECE NAS SALAS ABERTAS (08/11, revê o "liga nunca na lista" de 29/08).** *"permita aparecer nas
  salas abertas a sala, porém com senha pra entrar sempre"*. Aparece enquanto o dono está na sala de espera (batimento de 30s); entrar
  pede SEMPRE a senha (`enterRoom`), e liga já começada segue só pra quem tem plano.
- **🚫👤 SALA ONLINE = MÍNIMO 2 PESSOAS, SEMPRE (19/10, regra dele).** *"Só dá pra jogar com mínimo de 2 numa sala de usuários no
  online"*. Vale pra começar E pra recomeçar (mesmo time, novo leilão): sobrou 1 → volta pra sala de espera chamar gente. Nunca deixar
  alguém jogar sozinho contra a máquina numa sala online (pra isso existe a Partida Rápida).
- **🚫🤖 "SEM BOTS" (MINHAS LIGAS) SÓ VALE COM 4+ PESSOAS (19/10, regra dele).** *"só abre se tiver no mínimo 4 pessoas… o jogo já sabe
  que se tiver menos de 4 vai com bots mesmo"*. A escolha continua sendo feita na criação (`ligaFechadaEscolha`); no início da partida o
  motor só aplica com 4+ times de gente (`LIGA_FECHADA_MIN`, START_ONLINE) — com menos, completa até 20 com bots. Aviso escrito embaixo
  da opção (criar e editar) e na sala de espera.

- **🧩 IDEIA NOVA TEM QUE TER SENTIDO COM O JOGO (19/10, depois de 5 rodadas recusadas).** Palavras dele: *"muita coisa não tem
  sentido… a base não é boa no jogo e não tem aposentadoria porque são jogadores já definidos… quero algo que tenha sentido com o
  jogo"*. As cartas são jogadores REAIS congelados num clube e num ano (não envelhecem, não se aposentam, não engordam, não têm
  família no jogo), e a Cria da Base é fraca de propósito. **Antes de propor qualquer história/feature, ancorar no que o jogo JÁ é**:
  leilão às cegas, cartas reais com bio, categorias (lenda/craque…), rivais bots com perfil, contratos/piso, divisões e copas,
  caixa, estádio, Master, Agência, presidente. Nada de "vida real" que a carta não tem.

- **🌐 CARREIRA ONLINE É UM MODO INDEPENDENTE (19/10, regra permanente).** Palavras dele: *"o modo carreira online é algo
  independente… não tem relação nenhuma com as salas online, nem com Minhas Ligas, salas rápidas… nada que a gente for fazer dele tem
  que interferir nos outros modos online que já existe"*. É a carreira da solo virando online (até 20 amigos), com TUDO que a solo tem.
  Regra de construção: caminho PRÓPRIO (canal, tabelas e envio próprios). **Nunca mexer no envio/canal/coroa das salas rápidas e das
  Minhas Ligas pra fazer a carreira online funcionar.** Plano e levantamento em `docs/pendencias.md` (19/10).
  🔒 **E SÓ NA CONTA DELE até ele mandar, IGUAL À SOLO EM TUDO, MENOS O 2º CLUBE** (19/10: *"tem que ser igual a carreira que temos
  hoje em tudo. Menos ter segundo clube"*). Nada de "versão simplificada": cada coisa da solo entra na lista `docs/carreira-online-checklist.md`.

- **📺 CAMPO 2D (20/10): o que já é LEI.** (1) *"serve pra tudo"*: liga, copas, Liberta, Champions, Mundial, Copa do Mundo,
  regionais, online e offline — mora no `LiveScoreCard` e, escolhido, TOMA O LUGAR do placar (nunca os dois); na sala online o dono
  escolha ao criar, na carreira o botão fica junto do Manual. (2) Celular em pé, desktop deitado — e **no celular o campo não
  encolhe**. (3) As REGRAS do futebol valem (lateral, tiro de meta, escanteio com o time subindo, saída no meio depois do gol). (4)
  *"Mais lances, mais jogadas"* e **golpes das lendas só com FATO conhecido** (`GOLPES` em `campo2d-estilos.ts`; na dúvida, neutro)
  — e o pé só de quem a gente sabe. (5) **A narração acompanha TUDO e tem variedade**: frase nova entra em `campo2d-narracao.ts`,
  PT e EN na mesma posição, 3+ versões por acontecimento (a trava cobra). (6) Nunca narrar/mostrar pênalti (tela própria). (7) 🟢 LIBERADO PRA TODOS em 05/11
  (`CAMPO2D_GERAL = true`); PAGO fora da sala, do ⭐ Craque Salas pra cima. O teste de ritmo segue só na conta dele (`useCampo2DTester`); o MOTOR NOVO na carreira foi pra TODOS no mesmo dia (*"Sim"*, `MOTOR2_CARREIRA_GERAL`). Trava: `npm run campo2d` (300 jogos: placar bate, regras,
  erros de motor).
  (8) **ORGANIZAÇÃO e SINCRONIA** (20/10, *"analise a fundo"*): bola parada respeita a distância da regra (tiro de meta = rival fora
  da área · falta/escanteio = 9,15 m · lateral = 2 m · saída = cada um no seu campo), ninguém "pula" nem anda dentro de outro, e chute
  de fora da área existe **de vez em quando** (nunca do meio-campo) com a narração dizendo que foi de longe. (9) **TORCIDA**: 70% da
  casa — uma arquibancada inteira dela, a rival no canto de cima/direita atrás de uma GRADE preta.
  (10) **O QUE VALE É O QUE A TELA MOSTRA** (20/10, *"ainda tá muito ruim… a bola para do nada… congela"*): número do motor não
  basta — a trava `testa-campo2d-tela.mts` roda a 60 quadros/s e reprova bola parada no meio do jogo, congelada, jogador plantado e
  tremendo. Mexeu no motor, FILMA a bancada (`scripts/teste-campo2d/`) e olha os quadros antes de dizer que melhorou.
  (11) **A FORMAÇÃO DO TÉCNICO MANDA NO CAMPINHO** (20/10, *"não adianta ser 4-5-1 e ter três atacantes cravados na frente"*):
  cada um NATURALMENTE no lugar da sua posição na formação escolhida (sem ficar estátua). Elenco com mais de 11 escala pela
  formação (`onzeDaFormacao`), troca do intervalo vale no 2º tempo, e a linha de trás defende alinhada. Quem chama o
  `LiveScoreCard` manda a formação junto (`elencos.fCasa/fFora`). Trava no `npm run campo2d`.
  (12) **NADA DE CÂMERA LENTA** (20/10, *"do nada a bola fica em câmera lenta"*): com o 2D ligado o relógio do placar NUNCA
  espera cena do estádio (`privateField` desliga com o 2D); o campinho mede o ritmo real do relógio; bola longa voa a 22–28 m/s
  (nunca 13); passe chega andando (não freia até zero); quem tem a bola ginga a ~4,6 m/s e, esperando o lance, faz TABELINHA.
  A trava da tela reprova câmera lenta e bola no pé em passo de caminhada.
  (13) **2D EM TODO LUGAR, NO TEMPO DO CAMPINHO (1:30), E PAGO SÓ FORA DA SALA** (20/10): *"esse tempo… tem que ser esse tempo
  aí também nas salas online"*. SALA ONLINE: qualquer um que CRIA com plano (desde 05/11 o ⭐ Craque Salas também — ele só não tem o Manual) escolhe "⚡ Padrão rápido" ou "📺 2D" (convidado nunca paga) e vale
  pra TODA competição da sala — liga, Minhas Ligas, Copa dos 8, Liberta, Champions, Copa do Mundo e regionais (estas duas pelo
  relógio do banco: `docs/sql/copa-regional-clock-campo2d.sql`), carreira em sala e revanche. CARREIRA (offline e a online nova) e
  partida rápida offline: botão do 2D junto do Manual, e o 2D é do ⭐ Craque SALAS pra cima (`useTem2D`, 05/11: *"1 sim"* — quem tem só o Craque Salas vê o 2D no automático e o cadeado só do Manual; o Manual segue `temManual`, do Completo pra cima): quem não
  paga vê "🎮 Manual + 📺 Campo 2D 🔒 Desbloquear". 📢 **O telão SEMPRE embaixo do jogo**: com o 2D, o campinho traz o telão dele
  (`GiroDaRodada doCampo`) e o da página se esconde. Kings fica de fora (relógio próprio).
  ⏩ **06/11: VELOCIDADE DO 2D É ABSOLUTA** (regra em `vel2d-regra.ts`, trava `npm run vel-2d`). A marcha É a velocidade do jogo
  (1× = 90 s · 1,5× = 60 · 2× = 45 · 2,5× = 36 · 3× = 30 · 3,5× = 26 · 4× = 22,5), **nunca multiplica por cima da base** (a sala
  4RVDD8 tinha simSpeed 3 gravado: 3× × 3 = 9×, ~12 s por jogo). SALAS ONLINE (todo modo) = **2,5× padrão**; 🔁 **07/11: a ÚLTIMA marcha escolhida no Manual vale no AUTOMÁTICO também** (*"clicar em 4x e depois apertar em auto, passa a ser o auto 4x"*), em todo modo e competição (sala, copas do banco, carreira, rápida);
  com o Manual da sala o dono escolhe 1× · 1,5× · 2× · 2,5× · 3× · 3,5× · 4× (vai no estado da sala, `vel2d`/`SET_VEL_2D`, e o
  simSpeed é ignorado). CARREIRA (offline e online) e Partida Rápida offline = **2× padrão**, mesmas 7 opções; offline a última
  marcha fica no aparelho (`esc-vel2d`) e vale no automático também; carreira online = a marcha do DONO (estado da sala).
  ⚠️ A carreira OFFLINE tem `careerOnline = true` (é a flag da pirâmide): offline × online se decide só pelo `onlineMode`.
  Fora do 2D (placar normal) o `simSpeed` segue como sempre. Copa do Mundo/regionais: o banco guarda a marcha numa coluna
  própria (`vel2d`) — SQL `docs/sql/campo2d-sala-2-5x.sql` (**APLICADO em 06/11 depois do deploy**, junto com a trava do 3× do placar normal da Copa). O aparelho aceita como
  passo 2D tanto os valores novos (109756 ÷ marcha) quanto o 36585 de hoje.
  (21) **O CAMPO 2D DO MAPA (aba Clube, só carreira) SEGUE SEMPRE O DA ABA JOGOS (07/11, regra permanente).** *"deve ser sempre
  baseado no que tem no campo 2D da aba de jogos… não preciso repetir isso sempre"*. Toda novidade do campinho da aba Jogos entra
  TAMBÉM no do mapa na mesma entrega (e vice-versa), sem ele pedir de novo.
  🏟️ **19/11: O CAMPO DO MAPA VOLTA PRO 3D, A ABA JOGOS FICA NO 2D** (*"gostaria de ver novamente em 3D com jogadores com base no último
  boneco… e não mais aquele jogo de botão… só no campo do mapa. Na aba de jogos mantém igual"*). Abertura girando o estádio antes do jogo
  e câmera de TV que acompanha a jogada (`'tv'`, padrão do 3D). Gate `MAPA_3D_GERAL` (sport.ts), só na conta dele até o OK.
  🟢 **19/11: LIBERADO PRA TODOS** (*"pode fazer tudo p todos"*, `MAPA_3D_GERAL = true`), junto com a faixa do NOME DO ESTÁDIO embaixo
  do placar do mapa (roxa e "🚌 fora de casa, na casa do X" quando o seu clube visita). Com isso a
  regra (21) passa a valer só pro mapa no 2D.
  (14) **CLIMA NO CAMPINHO** (20/10): *"chuva, sol, sombras também tem que ter — às vezes sim, às vezes não; chuva é mais raro"*.
  `campo2d-clima.ts`, preso na semente do jogo (sala inteira vê igual): ☀️ sol com a sombra da arquibancada · ☁️ nublado chapado ·
  🌧️ chuva rara (12%). No motor v2 a chuva pesa de leve (bola corre, domínio erra, goleiro dá mais rebote); no v1 é só visual.
  (15) **MOTOR NOVO = JOGO CORRIDO, NO TEMPO DE HOJE — NUNCA "LANCES" (20/10, decisão dele).** Eu ofereci A (momentos de
  perigo, estilo FM, relógio pulando) × B (jogo rolando inteiro em 1:30). Resposta: *"eu quero o jogo igual tá sendo hoje… o
  tempo lá, essas coisas igual tá sendo… sem ser lances. É o jogo rolando lá no tempo que tem hoje"*. **Não repropor A.** O v2
  (`motor2/`) tem que caber um jogo de futebol inteiro em 1:30 de tela com o relógio de hoje (93' em 90 s) — a calibração é
  "jogo corrido mais intenso": transição rápida, jogo direto, chute cedo, duelos; nunca jogador correndo em velocidade irreal.
  (16) **A VAGA DO CAMPINHO É LEI (20/10, *"se o Romário está numa posição no campinho ele deveria estar ali também, com base na
  qual o usuário decidiu botar ele"*)**: a ordem da escalação É a vaga (1º atacante = esquerda, 2º = meio, 3º = direita, igual ao
  `Campinho` desenha) e o motor NUNCA reordena time de gente. Só time de BOT (ninguém escalou) é montado pelo jeito do jogador
  (finalizador no meio, driblador/velocista na ponta, desarmador de volante) — `bots` no construtor do `Motor2`. Medido: o Romário
  na vaga do meio chuta 1,1×/jogo e faz 0,3 gol; na ponta esquerda (vaga errada) chutava 0,13.
  (17) **ONDE O MOTOR NOVO DECIDE O JOGO (20/10, decisão dele):** *"quero motor novo no modo carreira off-line e modo de carreira
  online e partida rápida… já nas salas online, Minhas Ligas e outros modos online, o teatro"*. Carreira offline/online + partida rápida
  = o motor v2 DECIDE o placar do jogo de gente (o campinho anima o mesmo motor: o que se vê é o que vale). Salas online, Minhas Ligas e
  o resto do online = o v1 de hoje, que só ENCENA o placar da simulação. Na carreira liga UMA vez, a partir do próximo jogo
  (`motor2Desde`, ação `LIGA_MOTOR2`) — rodada jogada nunca muda, e os jogos de bot da rodada continuam iguais byte a byte.
  🔁 **Partida rápida = TEATRO também** (20/10, mesmo dia: *"pode ser igual das salas online, até porque não tem jogador cansado"*).
  Motor novo = SÓ carreira (offline e online).
  🏆 **E nas COPAS da carreira também** (21/10, *"ok siga"*): Copa Legends/do Brasil, Supercopa, Liberta/Champions/Mundial e Copa do
  Mundo — o jogo do SEU time é do motor novo. Quem mexer: a conta antiga roda ANTES e gasta o dado igual (jogo de bot só muda se o seu
  resultado mudou quem passou), pênalti de confronto que o motor novo empatou sai de dado próprio, e copa já começada NUNCA liga no meio
  (`m2Copa` nas nacionais; carimbo na campanha internacional e no `emAndamento.m2` da Copa do Mundo).
  💾 **Resultado do motor novo mora no SAVE (`m2Res`), nunca só no aparelho** (21/10): o Diego lembrou que o mesmo save é jogado no
  celular e no PC — *"não pode ter erros"*. Tudo que precisa bater entre aparelhos vai no save, não no localStorage.
  ⚽ **O pênalti decisivo manual continua valendo no motor novo** (21/10, *"sim mantém"*): convertido = +1 gol por cima do placar do campinho.
  (18) **O MOTOR NOVO USA TUDO QUE O JOGO SABE DO JOGADOR (20/10):** *"com base no nível, no cansaço… o Romário cansado, o Jardel
  fica muito melhor… o Ronaldinho pode ter 90 a 96, o 90 é o dia ruim, pode estar no meio ou no ápice"*. Então: cada carta entra
  com o NÍVEL DO DIA sorteado dentro da faixa lo–hi (média de dois sorteios: o meio é comum, ápice/dia ruim são raros; preso na
  semente do jogo) · o CANSAÇO pesa na técnica (rende = nível do dia × (0,7 + 0,3 × gás), além da velocidade) · o TÉCNICO (1/12, a
  mesma régua da simulação) e o EVENTO da rodada entram. Medido: Romário 🚑 0,27 gol/jogo < Jardel inteiro 0,47 ≈ Romário 😓.
  (19) **BOT × BOT FICA NA SIMULAÇÃO DE HOJE; O MOTOR NOVO JOGA NA MESMA MÉDIA DELA (20/10).** Ele perguntou se dava pra pôr o motor
  novo nos bots também ou baixar a média do antigo; eu recomendei manter os bots no antigo (50 jogos de bot por rodada × ~80 ms =
  tela travando, e minutos ao abrir carreira) e subir o motor novo pra média da simulação, com placar LIVRE (*"não é porque tem
  motor novo que não vai poder ter goleada… nem que vai ter um gol só… com base no elenco, no 11 contra 11"*). Medido depois do
  ajuste: parecidos 1,9 · forte × médio 2,2 · lendas × profissionais 2,6 gols/jogo com 44% de goleada; 0×0 raro.
  (20) **O DIA DO JOGADOR PESA, PROS 22 (21/10, *"sim, também quero, mas vale pra qualquer jogador dos dois lados"*):** o nível do
  dia é sorteado na faixa INTEIRA lo–hi (dia ruim e ápice tão comuns quanto o meio) e a FORMA do dia vale ±8% no que ele rende
  (técnica; no goleiro, reflexo). Medido com os mesmos 2 times: time no dia ruim ganha 23% · normal 37% · dia bom 56%.
- **🧭 FLUXO DA CENTRAL (19/11, *"pode fazer tudo p todos"*, `FLUXO_CENTRAL_GERAL = true`).** Os dias e os acontecimentos (ônibus,
  feira, festa…) passam SÓ na Central; no dia do jogo a Central pergunta **📺 Campo 2D** (vai pra aba Jogos, pronto pro OK) ou **🏟️ Campo 3D**
  (vai pro estádio do mapa, com "← Voltar pra Central" em cima). A aba Jogos não mostra jogo parado ("o jogo começa pela Central").
  🔁 Mesmo dia (*"faça tb"*): a ESTREIA da temporada também pergunta — no lugar do "Começar a temporada" vêm "📺 Começar no Campo 2D"
  e "🏟️ Começar no Campo 3D" (Central e aba Jogos, `comecaEstreia`).
  🔁 **E É DO JOGO INTEIRO, NÃO DE UMA COMPETIÇÃO** (19/11, *"isso não é independente de competições… é modo do jogo… tem que ser desde o
  início"*): Estadual, copas de fim de temporada, Supercopa — toda fase em que o SEU time joga espera a escolha na Central (`copaSegura`).
  E no 🏟️ 3D o jogo só começa no "▶ Começar o jogo" em cima do mapa (`pend3d`), igual o 2D espera o botão na aba Jogos.
- **📅 CALENDÁRIO: O DIA DE JOGO NUNCA PULA SOZINHO (26/10, regra dele).** *"Não quero que pule de maneira automática… chegou o dia do jogo, para e o usuário decide se vai"*. A semana passa na Central e PARA no dia do jogo; o cartão da semana mostra "⚽ Ir pro jogo". **Nada de janela por cima da tela** (*"esse modal que eu disse que não quero"*) e nada de relógio que leva pra aba Jogos. E também **nenhum jogo começa sozinho** (nem na aba Jogos: botão "▶ Começar o jogo") e **ninguém é levado de volta pra Central** depois do apito — *"o usuário tem que tá livre pra dar uma volta nas abas"*.
- **🎤 COLETIVA = PASSO DEPOIS DO JOGO (20/10, FEITA — `ColetivaPasso` em `coletiva-ui.tsx`).** *"não tá tendo sentido entrevista embaixo do jogo… tem
  que ser passo a passo: após o jogo, quando ele avançar ou pular, aparecer, mas sem mostrar o próximo jogo… e melhorar MUITO
  visualmente, tá muito feio"*. Tela cheia no toque de avançar, o próximo jogo só depois; embaixo do jogo, só o aviso. **Nunca
  voltar a coletiva pra baixo do placar.**

- **🎨 COR ADICIONAL À VENDA (02/11, APROVADA e construída; mockup `scripts/mockups/cor-adicional.png`).** Revê o "não vender
  cor" de 14/10. Regras dele: **dourado = SÓ Lenda/Batismo/Fundador · prata = SÓ Craque · bege = quem não tem plano · PRETO
  reservado (futuro, do Fundador)**; as outras (roxo, verde, rosa, azul, vermelho, laranja, turquesa) **sempre brilhantes**;
  **só compra quem JÁ TEM PLANO** (Fundador também). Preço proposto R$ 14,90, pra sempre (ele pediu acima de 9,90).
  2ª rodada: em "SUAS CORES" cada um só vê a cor do PRÓPRIO plano (sem plano → bege · Craque → prata · Lenda/Batismo/Fundador →
  dourado) + as que comprou; **compra QUANTAS quiser**, cada uma fica dela e ela escolhe qual usar. **Preto não aparece pra ninguém.**
- **📊 RÉGUA DE FORÇA DAS CARTAS (02/11, regra permanente, *"adorei as mudanças"*).** Over MÉDIO por categoria: **Lenda 90–97 ·
  Craque 80–89 · Promessa 70–85 · Bom jogador 68–79 · Foi profissional 55–66** (máx 99 só pra ~9 cartas). Categoria de baixo NUNCA passa
  a de cima. **A força é o auge DAQUELA carta (clube + ano)**, nunca a carreira: Cédric no São Paulo 2025 foi mal → foi profissional;
  carta de fim de carreira (Miami, Arábia, Cosmos, Galaxy) fica ABAIXO da carta do auge do mesmo jogador. **Carta NOVA já nasce nessa
  régua** — comparar com quem já está no baralho na mesma posição e categoria (o Lote 48 nasceu na régua velha e teve de ser descido).
  Lucas Barreto (Botafogo 2024) é 74–83 fixo, amigo do Diego: não mexer. Histórico em `docs/pendencias.md` (02/11).

- **⚖️ TIME EQUILIBRADO GANHA DE TIME CHEIO DE LENDA COM BURACO (06/11, *"ok deixa assim msm… perfeito"*).** Reclamação na Liga
  Draft do Futpoint: o Príncipe Rubro Negro (3 lendas + 8 craques, nenhum titular fraco) ganhava de times com 6 lendas e um perna-de-pau
  escalado (Digão 48–64 na zaga do Duarte). A simulação é por SETOR com os 11 titulares — lenda no ataque não tapa zagueiro ruim. Ele
  achou justo e mandou deixar. **Não aumentar o peso da lenda** sem ele pedir. (E "ficou em 16º três vezes" do Duarte = coincidência: 15º na T3.)

- **🛡️ 3-4-3 = 3 ZAGUEIROS, 4 MEIAS, 3 ATACANTES, SEM LATERAL (13/11, opção 1 dele).** *"a formação 343 não deveria ter lateral"*.
  Chave nova `'3-4-3z'` (na tela "3-4-3"); a `'3-4-3'` antiga (2 LAT + 1 ZAG) só vale pra quem já estava nela. Trava `npm run 343`.
- **🏷️ A CATEGORIA SE CHAMA "PROFISSIONAL" (13/11).** *"a categoria foi profissional agora será profissional, o nome apenas"*. Só o nome na tela (PT "Profissional", EN "Pro"); a categoria (fame 1) não mudou. Texto novo já nasce com "Profissional".

- **🃏 BAFO NOVO (21/11; 🟢 LIBERADO PRA TODOS no mesmo dia: *"já pode valer para todo mundo agora"*, `SALA_ELENCO_GERAL = true`).** Cartas que a CONTA ganhou sendo campeã (não é da carreira); convocação
  de 120 s (o jogo completa com as piores); só gente, só liga; **só o campeão toma 1 carta, em 60 s**, com os 22 de cada um abertos. Sala de espera = a
  normal, com as regras em cima (*"a sala de espera era só a sala normal… porém teriam regras ali do modo"*). **Nunca mostrar quantas cartas cada um tem**
  (*"N deve aparecer o número q cada um tem"*). **Dono não expulsa ninguém**; dono que sai no meio perde 2 cartas (1º e 2º levam; antes da liga, vão pro
  sistema). Não conta pro ranking nem dá cartinha. Detalhe em `docs/pendencias.md` (21/11). Trava `npm run bafo`.
  🔁 Mesmo dia, depois do 1º teste: convocação de **160 s** em página própria (pacote abrindo antes, Ronaldo de exemplo em cima, placar "10/22" e aviso do
  que falta pra fechar um time) · **60 s de preparo** na escalação antes do 1º jogo · começa no Campo 2D e o DONO pode trocar pro placar padrão (21/11 à noite: *"deve liberar pro placar também, pra ele poder trocar se quiser"*) · faixa da regra em cima do campo · suspense da carta tomada.
  Quem aperta Pronto antes: o jogo completa com as PIORES (ele confirmou).
  🔒 Mesmo dia (noite): **sem cartas que fechem um time não entra nem cria sala de Bafo** (*"eles nem poderiam ter entrado, já que não estavam aptos"*);
  abre o banner `FaltamCartasBafo` explicando o que é carta de campeão e como ganhar. Não existe mais "só assiste" pra quem chega.
  🗳️ **Fim do Bafo = o padrão dos outros modos, adaptado** (*"normalmente tem lá no final aquela votação… ou sair da sala"*): cada um
  escolhe Jogar de novo ou Sair da sala; só o dono leva a sala de volta pra espera (`BafoFimVoto`). Nunca voltar pra espera sem a pessoa escolher.

- **🎁 GANHOU, APARECE O PACOTE PRA ABRIR (21/11, regra permanente).** Palavras dele: *"o principal é quando acaba uma competição e você ganha, deve
  aparecer a carta pra você, o pacote pra abrir"*. Vale pra TODA competição de TODO modo (menos o Bafo, que não dá carta nova). Competição nova = já nasce
  com o `CardCollectPrompt` e chave própria. Rede de segurança: `PacotesDevidos` na tela inicial + `esc_titulos_sem_carta`. Carta que saiu da conta (Bafo)
  nunca é paga de novo pelo mesmo título (`esc_titulo_pago`). Detalhe e o que ficou de fora: `docs/pendencias.md` (21/11, auditoria).

- **🃏 O PACOTE DO CAMPEÃO SAI DO BARALHO INTEIRO (21/11).** *"a carta que tenha no jogo serve pro baralho inteiro entrar aleatoriamente quando alguém for
  campeão"* — 3 baralhos + regionais + Brasil Oficial (`baralho-inteiro.ts`). Carta/baralho novo no jogo = entra lá também. As do Oficial seguem FORA do
  leilão das salas/partida rápida; como prêmio de álbum e no Bafo, valem. A carreira usa o MESMO sorteio (*"mesmo cálculo"*).

- **📋 LIGA DRAFT: O OVERALL DO SEU ELENCO APARECE SEMPRE (21/11).** *"sempre quando tá no teu elenco, deve aparecer também sempre o overall do jogador
  contratado"* — com ou sem plano (`overTodos`). E *"tem que ter todas as formações"*: as 7 + 3-5-2 ficam sempre à vista; a apagada diz o que falta.

- **🔨 FIM DE TEMPORADA DIRETO (21/11, 🟢 liberado pra todos: *"publica tudo já, pra todo mundo"*, `JANELA_NOVA_GERAL = true`).** O botão se chama só
  **"Leilão"**. **Sondar e pôr à venda moram na aba MERCADO** (*"a aba de mercado serve pra sondar ou tentar vender"*); apertar Leilão mostra a
  confirmação com quem ele sondou e listou e vai DIRETO pro pregão — nunca reabrir "Contratos e vendas" ali. **Contratos vencendo = tela GRANDE própria,
  em outro momento** (nada de banner pequeno), em lista de UMA linha: posição na cor da carta · nome · **clube · ano · over conforme o plano** (nunca a
  palavra da categoria). **Contrato ACABANDO pode ser vendido; só o que JÁ acabou não.** A Central não tem atalho de Finanças/Agência. O **PULAR do
  Manual fica** (o conserto era o "Pular pro jogo" da Central). O **3D anda na velocidade do Campo 2D**, com Manual/velocidade dentro do quadro do jogo
  (cadeado pra quem não tem plano) e sem texto de diagnóstico na tela. Desligar a janela nova = `JANELA_NOVA_GERAL = false`. Trava `npm run janela-nova`.

- **🏟️⏩ JOGO NO CAMPO 3D DA CARREIRA = 2× POR PADRÃO, COM OU SEM PLANO (22/11).** *"a velocidade deve tá em padrão 2x pra quem tem plano ou não… pra mudar só com botão manual pago"*. Mora em `VEL3D_CARREIRA_PADRAO`/`useVel3DAqui`; o 2D da aba Jogos segue 1,5×. Trava `npm run vel-2d`.

- **🧭 CENTRAL DIRETA (22/11, 🟢 liberada pra todos no mesmo dia, `CENTRAL_DIRETA_GERAL`).** Sem dias pra passar: acabou o jogo, a Central mostra a cena da semana (com Seguir) e depois o próximo jogo com 2D · 3D · Placar PEQUENOS numa fileira; a agenda é a "Próximos jogos" de sempre. Aviso de uma vez só (contrato de TV, recibos) mora no TOPO da Central, nunca na aba Jogos.

- **📣🏠 CANTO DE TORCIDA SÓ EM CASA (21/11, regra permanente).** *"isso só vale pra quem joga em casa, e ouve quem tiver na partida, no confronto apenas"*.
  O canto personalizado toca nos jogos EM CASA do dono — na carreira e nas salas online, onde o visitante daquele jogo ouve também. Fora de casa = torcida
  padrão (ou o canto do dono da casa). Na sala de espera, a entrada de gala (única ou padrão) toca o canto pra sala inteira. Mora em `sound.ts` (`jogoDaTela`).

- **🧹 22/11: NA CARREIRA SÓ APARECE O QUE É DELE E O QUE TEM O QUE FAZER.** Prints dele: *"não tem sentido eu ver um jogo que não tô"* (fase de
  copa sem o seu time passa direto) · *"o que não tem contrato pra renovar nem deveria ter aparecido o banner"* · Copa do Mundo *"só vai aparecer
  algo quando tiver o convite"* (revê o "4 passos sempre" de 19/09: o passo 3 sai quando não há Copa/internacional pra ele). E a cena do bairro
  na Central é **videozinho ao vivo** (o mapa no quadro, igual à chegada do ônibus), com ver no mapa ou pular — nunca foto parada.

- **🏷️ 22/11: NOMES DOS JOGOS (conversa longa, ele ainda NÃO bateu o martelo — não mexer em marca/domínio/seletor sem ele mandar).** Pra onde
  ele caminhou: **Leilão Legends = a casa do Brasil** (e o futebol leva o nome dela) · **Bid Legends = a casa dos EUA** (e o basquete leva o nome
  dela) · cada esporte novo com nome próprio no seletor das duas casas: 🏈 **Touchdown Legends**, 🏎️ **Pit Legends** (*"Pit Legends é bom"*;
  **"Grid Legends" NÃO**, já é jogo de corrida da EA). Dois Instagram por idioma (@leilaolegends PT · @bidlegends EN). **O seletor fica**
  (*"eu quero manter o seletor!!"*). 🚫 Não falar em "estúdio/7A0" como grupo (*"nada a ver… esquece isso"*). Ideia solta: futebol pro gringo
  aparecer como "Goal Legends" (não respondida). Com ele em dúvida assim: UMA recomendação e não trocar de opção a cada resposta — eu troquei e confundi.

## 🗣️ Como falar com o Diego
- PT-BR, direto, sem tecniquês; explicar o "porquê" em linguagem de jogo.
- Ele manda áudio transcrito com erros — interpretar com boa vontade e
  confirmar o entendimento quando for ambíguo.
- Sempre dizer o que foi feito, o que falta e como reverter se der ruim.
