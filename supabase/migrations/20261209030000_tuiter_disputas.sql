-- 🐤🔥 09/12 (Diego: "campeão só aparecer uma vez no dia por time… gostaria muito de rivalidades, entrando na zona de classificação,
-- passando outro time, time entrando na zona… coisas emocionantes"). Duas mudanças no Tuiter Legends:
--   1) FEED: o post de campeão da liga aparece no máximo 1 vez por dia por time (o título mais recente do dia, dia de Brasília).
--   2) DISPUTAS do ranking por divisões, a cada 15 min, comparando com a foto anterior da tabela (mesma semana):
--      · lider_novo  — tomou a ponta da divisão (e de quem)
--      · entrou_g4   — entrou no top 4 (zona de acesso; na Série A, zona dos prêmios) e quem ficou de fora
--      · saiu_queda  — escapou da zona de queda e empurrou outro pra ela (Séries A–D)
--      Vale nas Séries A–D, Várzea e nos 20 primeiros da Fila (Diego: "a fila dos 20 primeiros também pode falar").
--      Cada time no máx. 1 de cada por dia; no máx. 6 disputas por divisão por dia. Segunda (semana nova) só tira a foto.
-- Reverter: select cron.unschedule('esc-tuiter-disputas'); e recriar o esc_tuiter_feed sem o `distinct on` do título.

create table if not exists public.esc_tuiter_div_foto (
  user_id uuid primary key,
  div smallint not null,
  pos int not null,
  pts int not null,
  semana date not null
);
alter table public.esc_tuiter_div_foto enable row level security;

create or replace function public.esc_tuiter_disputas()
returns int language plpgsql security definer set search_path to 'public' as $$
declare sem date := (date_trunc('week', now() at time zone 'America/Sao_Paulo'))::date;
  dia date := (now() at time zone 'America/Sao_Paulo')::date;
  c record; b record; n int := 0; k int;
  cota int;
begin
  if auth.uid() is not null then return 0; end if; -- só o relógio do banco (cron) roda isto; quem chama pelo app não faz nada
  perform pg_advisory_xact_lock(hashtext('esc_tuiter_disputas'));
  perform public.esc_div_painel(null);
  for c in
    select x.*, f.pos as pos0 from esc_div_cache x join esc_tuiter_div_foto f on f.user_id = x.user_id and f.div = x.div and f.semana = sem
    where x.div between 1 and 6 and x.pos <= 20 and x.user_id is not null and x.pts > 0 and x.pos < f.pos
    order by x.div, x.pos
  loop
    select count(*) into cota from esc_tuiter_noticia where em >= (dia::timestamp at time zone 'America/Sao_Paulo')
      and tipo in ('lider_novo', 'entrou_g4', 'saiu_queda') and (dados->>'div')::int = c.div;
    continue when cota >= 6;
    if c.pos = 1 and c.pos0 > 1 then
      select x.* into b from esc_div_cache x join esc_tuiter_div_foto f on f.user_id = x.user_id and f.semana = sem
        where x.div = c.div and f.div = c.div and f.pos = 1 and x.user_id <> c.user_id and x.pts < c.pts limit 1;
      if b.user_id is not null then
        insert into esc_tuiter_noticia (chave, tipo, uid, nome, dados) values ('ln:' || dia || ':' || c.user_id, 'lider_novo', c.user_id, coalesce(c.time_nome, c.nome),
          jsonb_build_object('div', c.div, 'a', coalesce(c.time_nome, c.nome), 'ap', c.pts, 'b', coalesce(b.time_nome, b.nome), 'bp', b.pts))
          on conflict (chave) do nothing;
        get diagnostics k = row_count; n := n + k;
      end if;
    elsif c.pos <= 4 and c.pos0 >= 5 then
      select x.* into b from esc_div_cache x join esc_tuiter_div_foto f on f.user_id = x.user_id and f.semana = sem
        where x.div = c.div and f.div = c.div and f.pos <= 4 and x.pos >= 5 and x.user_id <> c.user_id and x.pts < c.pts order by x.pos limit 1;
      if b.user_id is not null then
        insert into esc_tuiter_noticia (chave, tipo, uid, nome, dados) values ('g4:' || dia || ':' || c.user_id, 'entrou_g4', c.user_id, coalesce(c.time_nome, c.nome),
          jsonb_build_object('div', c.div, 'a', coalesce(c.time_nome, c.nome), 'ap', c.pts, 'apos', c.pos, 'b', coalesce(b.time_nome, b.nome), 'bp', b.pts))
          on conflict (chave) do nothing;
        get diagnostics k = row_count; n := n + k;
      end if;
    elsif c.div <= 4 and c.pos <= 16 and c.pos0 >= 17 then
      select x.* into b from esc_div_cache x join esc_tuiter_div_foto f on f.user_id = x.user_id and f.semana = sem
        where x.div = c.div and f.div = c.div and f.pos <= 16 and x.pos >= 17 and x.user_id <> c.user_id and x.pts < c.pts order by x.pos limit 1;
      if b.user_id is not null then
        insert into esc_tuiter_noticia (chave, tipo, uid, nome, dados) values ('sq:' || dia || ':' || c.user_id, 'saiu_queda', c.user_id, coalesce(c.time_nome, c.nome),
          jsonb_build_object('div', c.div, 'a', coalesce(c.time_nome, c.nome), 'ap', c.pts, 'b', coalesce(b.time_nome, b.nome), 'bp', b.pts))
          on conflict (chave) do nothing;
        get diagnostics k = row_count; n := n + k;
      end if;
    end if;
  end loop;
  insert into esc_tuiter_div_foto (user_id, div, pos, pts, semana)
    select user_id, div, pos, pts, sem from esc_div_cache where user_id is not null and (div between 1 and 5 or (div = 6 and pos <= 20))
    on conflict (user_id) do update set div = excluded.div, pos = excluded.pos, pts = excluded.pts, semana = excluded.semana;
  return n;
end $$;

select cron.schedule('esc-tuiter-disputas', '*/15 * * * *', 'select public.esc_tuiter_disputas()');

-- 1) feed: título da liga no máximo 1 por dia por time (o mais recente). O resto é o feed de 08/12, igual.
CREATE OR REPLACE FUNCTION public.esc_tuiter_feed()
 RETURNS jsonb
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  with itens as (
    select 'm:' || p.id as k, 'manual' as tipo, p.user_id as uid, p.nome, p.texto, '{}'::jsonb as dados, p.em
    from public.esc_tuiter_post p where not p.oculto and p.em > now() - interval '7 days'
    union all
    select 'n:' || x.id, x.tipo, x.uid, x.nome, null, x.dados, x.em
    from public.esc_tuiter_noticia x where x.em > now() - interval '7 days'
    union all
    (select tt.k, tt.tipo, tt.uid, tt.nome, tt.texto, tt.dados, tt.em from (
      select distinct on ((h->>'user_id'), (g.created_at at time zone 'America/Sao_Paulo')::date)
        't:' || g.id as k, 'titulo' as tipo, (h->>'user_id')::uuid as uid, g.champion_name as nome, null::text as texto,
        jsonb_build_object('temporada', g.season_no, 'artilheiro', g.top_scorer_name, 'gols', g.top_scorer_goals, 'art_time', g.top_scorer_team,
          'vice', g.runner_up_name, 'copa', g.copa_champion_name, 'gente', jsonb_array_length(coalesce(g.humanos, '[]'::jsonb))) as dados, g.created_at as em
      from public.game_champions g
      cross join lateral (select e from jsonb_array_elements(coalesce(g.human_results, '[]'::jsonb)) e where e->>'team_name' = g.champion_name limit 1) x(h)
      where g.created_at > now() - interval '12 hours' and jsonb_array_length(coalesce(g.humanos, '[]'::jsonb)) >= 2 and (h->>'user_id') ~ '^[0-9a-f-]{36}$'
      order by (h->>'user_id'), (g.created_at at time zone 'America/Sao_Paulo')::date, g.created_at desc
    ) tt order by tt.em desc limit 10)
    union all
    (select 'l:' || g.id, 'mico', (h->>'user_id')::uuid, g.mico_name, null, jsonb_build_object('campeao', g.champion_name, 'temporada', g.season_no), g.created_at
    from public.game_champions g
    cross join lateral (select e from jsonb_array_elements(coalesce(g.human_results, '[]'::jsonb)) e where e->>'team_name' = g.mico_name limit 1) x(h)
    where g.created_at > now() - interval '12 hours' and g.mico_name is not null and jsonb_array_length(coalesce(g.humanos, '[]'::jsonb)) >= 3 and (h->>'user_id') ~ '^[0-9a-f-]{36}$'
    order by g.created_at desc limit 5)
    union all
    select 'p:' || m.id, 'compra', u.id, public.esc_tuiter_nome(u.id), null, jsonb_build_object('produto', m.produto), coalesce(m.pago_em, m.liberado_em)
    from public.esc_mp_pedidos m join auth.users u on lower(u.email) = lower(m.email)
    where coalesce(m.pago_em, m.liberado_em) > now() - interval '7 days'
      and m.produto in ('craque', 'lenda', 'batismo', 'fundador', 'escudo_clube', 'tema_coracao', 'tema_clube', 'manto_camisa', 'peca_presidente')
    union all
    select 'c:' || c.id, 'cla_novo', c.lider, public.esc_tuiter_nome(c.lider), null, jsonb_build_object('cla', c.nome, 'emblema', c.emblema), c.criado_em
    from public.esc_clas c where c.ativo and c.criado_em > now() - interval '7 days'
    union all
    select 's:' || s.semana || ':' || s.user_id, 'podio', s.user_id, s.nome, null, jsonb_build_object('pos', s.pos, 'titulos', s.titulos), s.criado_em
    from public.esc_premio_semana s where s.pos between 1 and 3 and s.criado_em > now() - interval '7 days'
    union all
    select 'q:' || s.semana || ':' || s.cla_id, 'cla_podio', null, c.nome, null, jsonb_build_object('pos', s.pos, 'titulos', s.titulos, 'emblema', c.emblema), f.em
    from public.esc_podio_cla_semana s join public.esc_clas c on c.id = s.cla_id join public.esc_semana_cla_fechada f on f.semana = s.semana
    where s.pos between 1 and 3 and f.em > now() - interval '7 days'
  ), top as (select * from itens where auth.uid() is not null order by em desc limit 60),
  tiers as (
    select u.id, public.esc_direitos_de(lower(u.email)) ->> 'tier' as tier
    from auth.users u where u.id in (select distinct t.uid from top t where t.uid is not null and t.tipo in ('manual', 'titulo', 'compra', 'cla_novo'))
  )
  select coalesce(jsonb_agg(jsonb_build_object('k', t.k, 'tipo', t.tipo, 'uid', t.uid, 'nome', t.nome, 'texto', t.texto, 'dados', t.dados, 'em', t.em,
      'tier', (select ti.tier from tiers ti where ti.id = t.uid),
      'reacoes', (select coalesce(jsonb_object_agg(r.emoji, r.n), '{}'::jsonb) from (select emoji, count(*) n from public.esc_tuiter_reacao where post = t.k group by emoji) r),
      'minhas', (select coalesce(jsonb_agg(emoji), '[]'::jsonb) from public.esc_tuiter_reacao where post = t.k and user_id = auth.uid())) order by t.em desc), '[]'::jsonb)
  from top t
$function$;
