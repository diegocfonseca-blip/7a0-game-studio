-- 👀 05/12 (Diego, sala dos Gigantes: "a dupla não consegue ver a convocação"): quem convoca pela dupla grava o RASCUNHO (as cartas
-- marcadas até agora) nesta coluna, e o parceiro só LÊ e desenha o campinho ao vivo. Nada mais lê esta coluna: a ficha da Copa continua
-- saindo só de `copa` (xiKeys). Reverter: ignorar a coluna (ou `alter table room_players drop column copa_rascunho`).
alter table public.room_players add column if not exists copa_rascunho jsonb;
