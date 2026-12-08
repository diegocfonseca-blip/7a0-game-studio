-- 08/12 (Diego): quem termina pelo menos UMA partida no dia (liga ou copa acabou) ganha +1 ponto no ranking
-- por divisões. No máximo 1 por dia (dia de Brasília, vira à meia-noite). Vale desde 07/12. Conta em PTS, não em T.
-- Contas ligadas seguem a mesma régua dos títulos (esc_titulo_vale).
-- Reverter: recriar esc_div_pontos só com o bloco "l" (versão de 20261207200000_ranking_divisoes.sql).
create or replace function public.esc_div_pontos(p_ini timestamptz, p_fim timestamptz)
returns table(user_id uuid, pts integer, t integer, ultimo timestamptz, nome text, time_nome text)
language sql stable security definer set search_path to 'public' as $$
  with l as (
    select uid, pts, n, created_at, nome, time_nome
    from esc_titulos_linhas(p_ini, p_fim) where uid ~ '^[0-9a-f-]{36}$'
  ),
  g as (
    select created_at, human_results hr from game_champions
     where created_at >= greatest(p_ini, (timestamp '2026-12-07 00:00') at time zone 'America/Sao_Paulo') and created_at < p_fim
    union all
    select created_at, human_results from game_champions_arquivo
     where created_at >= greatest(p_ini, (timestamp '2026-12-07 00:00') at time zone 'America/Sao_Paulo') and created_at < p_fim
  ),
  j as (
    select o->>'user_id' uid, g.created_at, (g.created_at at time zone 'America/Sao_Paulo')::date dia,
      o->>'display_name' nome, o->>'team_name' time_nome
    from g, jsonb_array_elements(coalesce(g.hr, '[]'::jsonb)) o
    where o->>'user_id' ~ '^[0-9a-f-]{36}$' and esc_titulo_vale(g.hr, o->>'user_id', g.created_at)
  ),
  d as (
    select distinct on (uid, dia) uid, 1 pts, 0 n, created_at, nome, time_nome
    from j order by uid, dia, created_at
  ),
  tudo as (select * from l union all select * from d)
  select uid::uuid, sum(pts)::int, sum(n)::int, max(created_at),
    (array_agg(nome order by created_at desc) filter (where nome is not null))[1],
    (array_agg(time_nome order by created_at desc) filter (where time_nome is not null))[1]
  from tudo group by uid
$$;
-- força o painel a recalcular na próxima leitura
update esc_div_cache_meta set calc_em = now() - interval '1 hour';
