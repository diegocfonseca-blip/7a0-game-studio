-- 🐤 08/12 (Diego, mockup scripts/mockups/tuiter-comunidade.png: "sim"): TUITER LEGENDS na aba da Comunidade das salas online
-- (no lugar do Batismo; por enquanto só Diego + Futpoint). Em cima do feed de 03/12 (docs/sql/tuiter-legends-20261203.sql):
--   · NOTÍCIAS AUTOMÁTICAS do ranking por divisões (O Martelo): rivalidade na ponta, briga pela vaga de subir, perigo de queda,
--     campeão / lanterna / quem subiu / quem caiu quando a semana fecha, time embalado (3+ títulos no dia) e batismo novo.
--   · RESENHA do Diego pelo #admin (doping e afins): SEMPRE sem nome, só a divisão e os pontos perdidos.
--   · cada item do feed leva o `tier` de quem postou (dourado/prata/bege na tela).
-- Notícia nasce UMA vez (chave única). O "tick" roda pelo cron a cada 15 min e é barato (lê o cache do ranking).

create table if not exists public.esc_tuiter_noticia (
  id bigserial primary key,
  chave text not null unique,
  tipo text not null,
  uid uuid,
  nome text,
  dados jsonb not null default '{}'::jsonb,
  em timestamptz not null default now()
);
create index if not exists esc_tuiter_noticia_em on public.esc_tuiter_noticia (em desc);
alter table public.esc_tuiter_noticia enable row level security;

create or replace function public.esc_tuiter_noticias_tick()
returns int language plpgsql security definer set search_path to 'public' as $$
declare sem date := (date_trunc('week', now() at time zone 'America/Sao_Paulo'))::date;
  dia date := (now() at time zone 'America/Sao_Paulo')::date;
  dow int := extract(isodow from (now() at time zone 'America/Sao_Paulo'))::int;
  fechada date; d int; a record; b record; n int := 0; k int;
begin
  perform pg_advisory_xact_lock(hashtext('esc_tuiter_noticias_tick'));
  perform public.esc_div_painel(null); -- mantém o cache do ranking fresco (no máx. 2 min)

  for d in 1..5 loop
    -- 🔥 rivalidade na ponta: 1º e 2º separados por até 1 ponto (1 por divisão por dia)
    select * into a from esc_div_cache where div = d and pos = 1;
    select * into b from esc_div_cache where div = d and pos = 2;
    if a.user_id is not null and b.user_id is not null and a.pts >= 3 and a.pts - b.pts <= 1 then
      insert into esc_tuiter_noticia (chave, tipo, dados) values ('rv:' || dia || ':' || d, 'rivalidade',
        jsonb_build_object('div', d, 'a', coalesce(a.time_nome, a.nome), 'ap', a.pts, 'b', coalesce(b.time_nome, b.nome), 'bp', b.pts))
        on conflict (chave) do nothing;
      get diagnostics k = row_count; n := n + k;
    end if;
    -- ⬆️ briga pela vaga de subir (sexta a domingo): 5º a até 1 ponto do 4º
    if d >= 2 and dow >= 5 then
      select * into a from esc_div_cache where div = d and pos = 4;
      select * into b from esc_div_cache where div = d and pos = 5;
      if a.user_id is not null and b.user_id is not null and b.pts > 0 and a.pts - b.pts <= 1 then
        insert into esc_tuiter_noticia (chave, tipo, dados) values ('qs:' || sem || ':' || d, 'quase_sobe',
          jsonb_build_object('div', d, 'a', coalesce(a.time_nome, a.nome), 'ap', a.pts, 'b', coalesce(b.time_nome, b.nome), 'bp', b.pts))
          on conflict (chave) do nothing;
        get diagnostics k = row_count; n := n + k;
      end if;
    end if;
    -- ⬇️ perigo de queda (sexta a domingo): 17º a até 1 ponto de escapar (16º)
    if d <= 4 and dow >= 5 then
      select * into a from esc_div_cache where div = d and pos = 16;
      select * into b from esc_div_cache where div = d and pos = 17;
      if a.user_id is not null and b.user_id is not null and a.pts - b.pts <= 1 then
        insert into esc_tuiter_noticia (chave, tipo, dados) values ('pq:' || sem || ':' || d, 'perigo_queda',
          jsonb_build_object('div', d, 'a', coalesce(a.time_nome, a.nome), 'ap', a.pts, 'b', coalesce(b.time_nome, b.nome), 'bp', b.pts))
          on conflict (chave) do nothing;
        get diagnostics k = row_count; n := n + k;
      end if;
    end if;
  end loop;

  -- 🏆🔦⬆️⬇️ semana que fechou (esc_div_hist): campeão e lanterna de cada divisão + quem subiu e quem caiu
  select max(semana) into fechada from esc_div_hist;
  if fechada is not null and fechada >= sem - 7 then
    insert into esc_tuiter_noticia (chave, tipo, uid, nome, dados)
    select 'cd:' || fechada || ':' || h.div, 'campeao_div', h.user_id, coalesce(h.time_nome, h.nome), jsonb_build_object('div', h.div, 'pts', h.pts)
      from esc_div_hist h where h.semana = fechada and h.div between 1 and 5 and h.pos = 1 and h.pts > 0
      on conflict (chave) do nothing;
    get diagnostics k = row_count; n := n + k;
    insert into esc_tuiter_noticia (chave, tipo, uid, nome, dados)
    select distinct on (h.div) 'ld:' || fechada || ':' || h.div, 'lanterna_div', h.user_id, coalesce(h.time_nome, h.nome), jsonb_build_object('div', h.div, 'pts', h.pts)
      from esc_div_hist h where h.semana = fechada and h.div between 1 and 5 order by h.div, h.pos desc
      on conflict (chave) do nothing;
    get diagnostics k = row_count; n := n + k;
    insert into esc_tuiter_noticia (chave, tipo, dados)
    select 'mv:' || fechada || ':' || h.div || ':' || h.mov, case when h.mov = 'sobe' then 'subiram' else 'cairam' end,
      jsonb_build_object('div', h.div, 'times', jsonb_agg(coalesce(h.time_nome, h.nome) order by h.pos))
      from esc_div_hist h where h.semana = fechada and h.mov in ('sobe', 'cai') and h.div between 1 and 5
      group by h.div, h.mov
      on conflict (chave) do nothing;
    get diagnostics k = row_count; n := n + k;
  end if;

  -- 🔥 embalado: 5+ títulos de liga hoje, no máx. 3 por dia (com 3+ saíram 20 de uma vez) (gente de verdade, sala com 2+ pessoas)
  insert into esc_tuiter_noticia (chave, tipo, uid, nome, dados)
  select 'em:' || dia || ':' || x.uid, 'embalado', x.uid::uuid, x.time_nome, jsonb_build_object('titulos', x.n)
  from (
    select h->>'user_id' uid, (array_agg(h->>'team_name' order by g.created_at desc))[1] time_nome, count(*) n
    from game_champions g
    cross join lateral (select e from jsonb_array_elements(coalesce(g.human_results, '[]'::jsonb)) e where e->>'team_name' = g.champion_name limit 1) z(h)
    where g.created_at >= (dia::timestamp) at time zone 'America/Sao_Paulo'
      and jsonb_array_length(coalesce(g.humanos, '[]'::jsonb)) >= 2 and (h->>'user_id') ~ '^[0-9a-f-]{36}$'
    group by h->>'user_id' having count(*) >= 5
    order by count(*) desc
    limit greatest(0, 3 - (select count(*) from esc_tuiter_noticia where chave like 'em:' || dia || ':%'))::int
  ) x
  on conflict (chave) do nothing;
  get diagnostics k = row_count; n := n + k;

  -- 🖋️ batismo novo (o "Batismo em destaque" saiu do botão e virou notícia)
  insert into esc_tuiter_noticia (chave, tipo, uid, nome, dados)
  select 'bt:' || s.socio_n, 'batismo_novo', u.id, s.escudo_time, '{}'::jsonb
  from esc_socios s left join auth.users u on lower(u.email) = lower(s.email)
  where s.origem = 'batismo' and s.desde >= current_date - 2 and coalesce(btrim(s.escudo_time), '') <> ''
  on conflict (chave) do nothing;
  get diagnostics k = row_count; n := n + k;
  return n;
end $$;

-- 🧪 RESENHA do Diego (doping e afins): sem nome, só a divisão e quantos pontos o time perdeu. Só a conta dele.
create or replace function public.esc_tuiter_resenha(p_tipo text, p_div int, p_pontos int, p_texto text)
returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare novo bigint;
begin
  if coalesce(auth.jwt() ->> 'email', '') <> 'diego.c.fonseca@gmail.com' then raise exception 'not authorized'; end if;
  if p_tipo not in ('doping', 'resenha') then return jsonb_build_object('erro', 'tipo'); end if;
  insert into esc_tuiter_noticia (chave, tipo, dados)
  values ('rs:' || extract(epoch from clock_timestamp())::bigint || ':' || floor(random() * 1e6)::int, p_tipo,
    jsonb_build_object('div', p_div, 'pontos', greatest(coalesce(p_pontos, 0), 0), 'texto', left(btrim(coalesce(p_texto, '')), 200)))
  returning id into novo;
  return jsonb_build_object('id', novo);
end $$;
grant execute on function public.esc_tuiter_resenha(text, int, int, text) to authenticated;

-- o FEED (mesma função de 03/12) agora junta as notícias e o tier de quem postou. Títulos de sala: só os 10 mais novos
-- (eram 30 — o feed da Comunidade é pra notícia de tabela, não pra encher de "é campeão").
create or replace function public.esc_tuiter_feed()
returns jsonb language sql stable security definer set search_path to 'public' as $$
  with itens as (
    select 'm:' || p.id as k, 'manual' as tipo, p.user_id as uid, p.nome, p.texto, '{}'::jsonb as dados, p.em
    from public.esc_tuiter_post p where not p.oculto and p.em > now() - interval '7 days'
    union all
    select 'n:' || x.id, x.tipo, x.uid, x.nome, null, x.dados, x.em
    from public.esc_tuiter_noticia x where x.em > now() - interval '7 days'
    union all
    (select 't:' || g.id, 'titulo', (h->>'user_id')::uuid, g.champion_name, null,
      jsonb_build_object('temporada', g.season_no, 'artilheiro', g.top_scorer_name, 'gols', g.top_scorer_goals, 'art_time', g.top_scorer_team,
        'vice', g.runner_up_name, 'copa', g.copa_champion_name, 'gente', jsonb_array_length(coalesce(g.humanos, '[]'::jsonb))), g.created_at
    from public.game_champions g
    cross join lateral (select e from jsonb_array_elements(coalesce(g.human_results, '[]'::jsonb)) e where e->>'team_name' = g.champion_name limit 1) x(h)
    where g.created_at > now() - interval '12 hours' and jsonb_array_length(coalesce(g.humanos, '[]'::jsonb)) >= 2 and (h->>'user_id') ~ '^[0-9a-f-]{36}$'
    order by g.created_at desc limit 10)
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
$$;

select cron.schedule('esc-tuiter-noticias', '*/15 * * * *', 'select public.esc_tuiter_noticias_tick()');
