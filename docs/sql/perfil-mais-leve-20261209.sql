-- 👤 09/12 PERFIL MAIS LEVE (Diego: "Pode p 1"). Medido em 09/12 (conta com muitos títulos): esc_perfil_publico2 = 5,5 s
--   · esc_perfil_rank (até 8 carreiras, ranking global de cada) ≈ 3,9 s
--   · títulos das salas (varre os 35 mil game_champions lendo o JSON) ≈ 1,0 s
--   · ranking online "de sempre" ≈ 1,5 s
-- Nada do que aparece na tela muda: mesmos números, só calculados mais depressa.
-- ⚠️ Criar índice / trocar função recarrega o cache da API (1–3 min de lentidão): aplicar em HORA CALMA.

-- 1) índice pra achar as taças de uma conta sem ler a tabela toda (testado: 341 ms → poucos ms)
create index if not exists game_champions_human_gin on public.game_champions using gin (human_results jsonb_path_ops);
create index if not exists game_champions_arquivo_human_gin on public.game_champions_arquivo using gin (human_results jsonb_path_ops);

-- 2) em esc_perfil_publico, o filtro da subconsulta 'salas' passa a usar o índice:
--    ... from (select human_results from game_champions where human_results @> jsonb_build_array(jsonb_build_object('user_id', p_uid::text))
--              union all select human_results from game_champions_arquivo where human_results @> jsonb_build_array(jsonb_build_object('user_id', p_uid::text))) c ...
--    (o resto da função igual; aplicar com CREATE OR REPLACE a partir do pg_get_functiondef atual)
-- 3) esc_perfil_rank: investigar esc_pyramid_career_rank (é o maior peso) antes de mexer — não muda regra.

-- ✅ APLICADO 09/12 ~13h45 (Diego: "Agora já"): itens 1 e 2. Conferido: mesma contagem de taças (284 na conta de teste);
--    API sem trava (só um pico de p95 ~470 ms por 2 min). Perfil 5,5 s → 4,8 s nessa conta.
-- ⏳ Falta o item 3 (ranking das carreiras, ~4 s): esc_perfil_rank chama esc_pyramid_career_rank até 8 vezes e cada uma
--    monta o ranking global inteiro (122 mil linhas). Pede proposta própria.
