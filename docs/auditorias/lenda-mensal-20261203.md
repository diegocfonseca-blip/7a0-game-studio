# Lenda mensal — 03/12/2026

Diego autorizou implementar e publicar. Confirmação expressa: **só Craque Completo vira Lenda; Salas continua igual**. Novos contratos Lenda a R$16,90/mês. Valores de contratos já existentes, inclusive descontos, não mudam. Identificador interno `craque_completo` preservado.

## Comportamento

- Completo ativo: tier ouro do Lenda existente, selo de coroa, nível e olheiro até Lenda, 4 carreiras e roupas do Lenda. Manual e limites 4 Ligas da Turma + 4 Draft preservados. Cores avulsas escolhidas continuam opcionais.
- Fundador conserva selo/número e catálogo exclusivo; não nasce fundador novo por assinar Lenda. Ambos já usavam a mesma base ouro.
- Salas mantém prata, R$9,90, acesso e limites atuais. Vencido retorna ao legado; nenhuma compra permanente vira mensalidade.
- Vitrine pública/privada e Loja usam oferta nova. Assinante ativo vê valor atual preservado: a tabela não conhece o valor de cada contrato e não inventa uma próxima cobrança.
- Lenda vitalício sai da venda nova, inclusive presente/duplo. Direitos, preços históricos para cálculo de upgrade, pedidos antigos e resgate de presentes continuam funcionando. Os bloqueios ficam na criação de novos pedidos, não na liberação dos antigos.
- A API cria novos pedidos por valor, sem modificar o produto/contrato do cliente na Vendria. Coração novo: R$8,45. Mapeamento de renovações antigas mantido, acrescido de 1690/1889/845/1044 centavos; taxa do provedor continua a política existente e é indicada no checkout.
- Checkout não cria outro contrato enquanto houver período ativo. Migração automática Salas→Lenda, proporcionalidade, agendamento e cancelamento do contrato antigo **não foram implementados**: mensagem encaminha ao suporte pela Loja. Nenhum cancelamento ou transação real executado.
- Cliente antigo sem versão da oferta recebe `oferta_atualizada`; não pode ser cobrado R$16,90 enquanto sua tela anuncia R$14,90. Removido fallback para link fixo de preço antigo. Sem recarga automática do jogo ou alteração de nomes/estado de salas em andamento; nomes levam a nova cor ao serem montados normalmente.
- As prévias privadas de identidade do clube, segundo manto e demais modos privados não foram liberadas por este pacote.

## Verificação

`npm run planos`, `npm run presidente`, teste Casa Luca via loader Node (o lançador tsx tem restrição de pipe neste ambiente), `node scripts/testa-lenda-checkout.mjs`, build completo `npm run build`. O teste antigo de Casa Luca ainda exigia piloto fechado de novembro; atualizado para a liberação pública já presente desde 07/11, sem alterar o gate.

Migração compara os direitos de assinaturas e permanentes antes/depois: só o tier dos Completo ativos pode mudar; contratos e ACLs idênticos. Teste `docs/sql/testa-lenda-mensal-20261203.sql` passa em transação desfeita: 23 Completo ativos ouro, 60 Salas, mapeamentos novo/antigos reconhecidos, bloqueio vitalício nos três overloads e webhook restrito ao servidor. Nenhuma compra de teste foi feita.

Bancada visual preparada em `scripts/testa-lenda-browser.mjs` (320/390/1280px), sem rede externa nem login real. Não executou neste ambiente: o launcher de Chromium existe, mas o binário está ausente; download bloqueado com HTTP 403. Não afirmar aprovação dessas capturas. Conferir a interface publicada e o deploy antes de anunciar conclusão.

## Publicação e reversão

Código de frontend no deploy normal da main; banco aplicado via migração `20261203155103_lenda_mensal_1690.sql`, funções de checkout publicadas com JWT mantido. Aguardar Actions verde e conferir os arquivos servidos no domínio.

Reversão deve ser coordenada: reverter apenas o frontend devolve a interface anterior, mas o banco continuará promovendo o Completo. Para desfazer direitos, restaurar a versão anterior de `esc_direitos_de`; nunca escrever ouro permanente em `user_colors` para assinantes. Preservar o reconhecimento dos valores 16,90/8,45 nos pagamentos que já tiverem sido criados, mesmo em eventual reversão visual. Não alterar/cancelar contratos existentes por uma reversão do site.
