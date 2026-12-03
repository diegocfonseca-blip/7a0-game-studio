# Identidade do clube — prévia principal, 02/12/2026

Diego pediu executar só para sua conta principal, manteve o presidente atual e reiterou que nenhum time deve receber mudanças automáticas. Personalizações são benefícios de plano; não alterar o Craque Completo sem decisão adicional.

- Gate `useOwnerPresentation`/`ownerPresentationEnabled`, usuário validado por `getUser`, somente conta principal. Conta secundária, convidados, plano e dono de sala não herdam acesso.
- Escudo existente permanece padrão, inclusive arte paga. `escudoDe` e seus dicionários, paletas e distribuição não mudam. Editor começa do desenho gerado existente: símbolo do nome ou inicial padrão 74, sem texto manual; 18 cores do manto, cor livre, até três cores, formas/padrões e emojis opcionais. “Meu original” remove a preferência; “Automático” permite usar explicitamente o desenho do gerador. Nada grava até Aplicar.
- Provador usa `desenharMarcadorCampo2D`, o mesmo renderizador das partidas. Cores/liso/listras/diagonal/horizontais afetam somente a apresentação do próprio clube na conta principal. Regras de choque de uniforme preservadas. Campo/peças/bandeirão têm a mesma identidade ao aplicar.
- Tema Escudo incluído em plano nesta prévia; Mascote de Fundador e temas já adquiridos continuam disponíveis. Time de coração usa catálogo e compra já existentes. Compras adicionais continuam no fluxo Pix existente, sem entrega artificial nem alteração de preço. Links por item e textos Comprar/Já é seu/Em produção apontam para a seção real.
- Na sala de espera do host principal, seletor e fundo são locais; não escrevem `game_state.tema`, banco nem broadcast. Outros participantes mantêm o tema normal. Mudança da identidade ativa é reutilizada na prévia da sala.
- Preferências de teste ficam no navegador em `ll-clube-previa-diego-v1:<clube>`, separadas dos saves. Não prometem sincronização entre aparelhos. Não existe migração dos times, alteração de conta, compra, economia, motor, relógio ou protocolo.
- Presidente, aparência e seus direitos são preservados integralmente; nenhuma mudança em `presidente-*`.

Validação: `node scripts/testa-clube-identidade.mjs` (normalização, gate, não alterar outros clubes, restaurar sem perder manto); teste existente camisas-2d pelo loader tsx; TypeScript/build. Bancada visual local real em 320/390 px, troca de abas/cores/listras horizontais/tema; sem login de produção na bancada. Novas preferências são exercitadas em testes com armazenamento isolado, nunca em dados reais.

Reversão: reverter o commit desta prévia. Sem migração ou desfazer pagamentos. Chaves locais ficam inertes sem o leitor.

Publicação autorizada explicitamente por Diego em 02/12/2026: “OK PODE AFZER TUDO P ,MINHA CONTA JA”. Liberação continua limitada à conta principal validada. Camisa SVG e peças do campo compartilham as sete faixas horizontais; escolhas antigas de laterais na prévia são normalizadas para horizontais.
