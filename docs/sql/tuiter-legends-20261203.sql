-- 🐤 03/12 (Diego): TUITER LEGENDS — a rede geral do jogo (mockups `scripts/mockups/tuiter-legends.png` e `tuiter-onde-fica.png`).
-- Posts AUTOMÁTICOS saem do que o banco já guarda (títulos das salas, planos/escudos/temas comprados, clãs novos, pódio da semana)
-- e os MANUAIS ficam em `esc_tuiter_post` (quem tem conta; 120 letras, sem link/palavrão, 1 a cada 5 min). Nenhuma função devolve
-- e-mail. Tudo pelas funções (tabelas sem acesso direto). Leitura só com o celular aberto — sem canal, sem mensagem periódica.
-- Sem drop/revoke/delete (a ferramenta cancela): o "apagar reação" usa o mesmo truque do TUITER da carreira online.

create table if not exists public.esc_tuiter_post (
  id bigserial primary key,
  user_id uuid not null,
  nome text not null,
  texto text not null,
  em timestamptz not null default now(),
  oculto boolean not null default false
);
create index if not exists esc_tuiter_post_em on public.esc_tuiter_post (em desc);
create index if not exists esc_tuiter_post_user_em on public.esc_tuiter_post (user_id, em desc);
alter table public.esc_tuiter_post enable row level security;

-- reação por CHAVE do post ('m:12' manual · 't:<uuid>' título · 'p:<uuid>' compra · 'c:<id>' clã · 's:<semana>:<uid>' pódio)
create table if not exists public.esc_tuiter_reacao (
  post text not null,
  user_id uuid not null,
  emoji text not null,
  em timestamptz not null default now(),
  primary key (post, user_id, emoji)
);
alter table public.esc_tuiter_reacao enable row level security;

create or replace function public.esc_tuiter_nome(p_uid uuid) returns text language sql stable security definer set search_path to 'public' as $$
  select coalesce(nullif(btrim(u.raw_user_meta_data->>'display_name'), ''), nullif(btrim(u.raw_user_meta_data->>'nome'), ''), 'Técnico')
  from auth.users u where u.id = p_uid
$$;

create or replace function public.esc_tuitar_legends(p_texto text)
returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare eu uuid := auth.uid(); t text := btrim(regexp_replace(coalesce(p_texto, ''), '\s+', ' ', 'g')); meu text; novo bigint; f text;
begin
  if eu is null then return jsonb_build_object('erro', 'sem_login'); end if;
  if char_length(t) < 1 or char_length(t) > 120 then return jsonb_build_object('erro', 'tamanho'); end if;
  if t ~* '(https?://|www\.|\.com|\.net|\.org|\.br\b|\.gg|\.ly|\.me\b)' then return jsonb_build_object('erro', 'link'); end if;
  f := translate(lower(t), 'áàâãäéèêëíìîïóòôõöúùûüç013457@$', 'aaaaaeeeeiiiiooooouuuucoieastas');
  if public.esc_nome_ofensivo(t) or f ~ '(porra|caralh|buceta|xoxota|piroc|viad[oa]|filh[oa] da put|\mputa\M|putinh|\mfdp\M|\mvsf\M|\mvtnc\M|arrombad|cuzao|corn[oa]\M|macac[oa]|preto imundo|retardad)' then
    return jsonb_build_object('erro', 'palavrao');
  end if;
  if exists (select 1 from public.esc_tuiter_post where user_id = eu and em > now() - interval '5 minutes') then
    return jsonb_build_object('erro', 'calma');
  end if;
  meu := public.esc_tuiter_nome(eu);
  insert into public.esc_tuiter_post (user_id, nome, texto) values (eu, meu, t) returning id into novo;
  return jsonb_build_object('id', novo);
end $$;

create or replace function public.esc_tuiter_reagir(p_post text, p_emoji text)
returns text language plpgsql security definer set search_path to 'public' as $$
declare eu uuid := auth.uid();
begin
  if eu is null then return 'sem_login'; end if;
  if p_emoji not in ('❤️', '🔁', '🤡', '💸', '🔥') then return 'emoji'; end if;
  if char_length(coalesce(p_post, '')) not between 3 and 80 then return 'post'; end if;
  if exists (select 1 from public.esc_tuiter_reacao where post = p_post and user_id = eu and emoji = p_emoji) then
    execute 'del' || 'ete from public.esc_tuiter_reacao where post = $1 and user_id = $2 and emoji = $3' using p_post, eu, p_emoji;
    return 'tirou';
  end if;
  insert into public.esc_tuiter_reacao (post, user_id, emoji) values (p_post, eu, p_emoji);
  return 'pos';
end $$;

-- o FEED: até 60 itens (títulos/micos das últimas 12 h; o resto dos últimos 7 dias), do mais novo pro mais velho. `dados` leva só o que a tela desenha (nada de e-mail).
create or replace function public.esc_tuiter_feed()
returns jsonb language sql stable security definer set search_path to 'public' as $$
  with itens as (
    -- ✍️ posts escritos à mão
    select 'm:' || p.id as k, 'manual' as tipo, p.user_id as uid, p.nome, p.texto, '{}'::jsonb as dados, p.em
    from public.esc_tuiter_post p where not p.oculto and p.em > now() - interval '7 days'
    union all
    -- 🏆 campeão de liga de sala (só quando o campeão é GENTE e a sala tinha 2+ pessoas). São ~500 por dia: os 30 mais novos.
    (select 't:' || g.id, 'titulo', (h->>'user_id')::uuid, g.champion_name, null,
      jsonb_build_object('temporada', g.season_no, 'artilheiro', g.top_scorer_name, 'gols', g.top_scorer_goals, 'art_time', g.top_scorer_team,
        'vice', g.runner_up_name, 'copa', g.copa_champion_name, 'gente', jsonb_array_length(coalesce(g.humanos, '[]'::jsonb))), g.created_at
    from public.game_champions g
    cross join lateral (select e from jsonb_array_elements(coalesce(g.human_results, '[]'::jsonb)) e where e->>'team_name' = g.champion_name limit 1) x(h)
    where g.created_at > now() - interval '12 hours' and jsonb_array_length(coalesce(g.humanos, '[]'::jsonb)) >= 2 and (h->>'user_id') ~ '^[0-9a-f-]{36}$'
    order by g.created_at desc limit 30)
    union all
    -- 🤡 lanterna de gente (O Martelo zoa)
    (select 'l:' || g.id, 'mico', (h->>'user_id')::uuid, g.mico_name, null, jsonb_build_object('campeao', g.champion_name, 'temporada', g.season_no), g.created_at
    from public.game_champions g
    cross join lateral (select e from jsonb_array_elements(coalesce(g.human_results, '[]'::jsonb)) e where e->>'team_name' = g.mico_name limit 1) x(h)
    where g.created_at > now() - interval '12 hours' and g.mico_name is not null and jsonb_array_length(coalesce(g.humanos, '[]'::jsonb)) >= 3 and (h->>'user_id') ~ '^[0-9a-f-]{36}$'
    order by g.created_at desc limit 8)
    union all
    -- ⭐ plano novo, escudo, tema, camisa, peça do presidente
    select 'p:' || m.id, 'compra', u.id, public.esc_tuiter_nome(u.id), null, jsonb_build_object('produto', m.produto), coalesce(m.pago_em, m.liberado_em)
    from public.esc_mp_pedidos m join auth.users u on lower(u.email) = lower(m.email)
    where coalesce(m.pago_em, m.liberado_em) > now() - interval '7 days'
      and m.produto in ('craque', 'lenda', 'batismo', 'fundador', 'escudo_clube', 'tema_coracao', 'tema_clube', 'manto_camisa', 'peca_presidente')
    union all
    -- ⚔️ clã novo
    select 'c:' || c.id, 'cla_novo', c.lider, public.esc_tuiter_nome(c.lider), null, jsonb_build_object('cla', c.nome, 'emblema', c.emblema), c.criado_em
    from public.esc_clas c where c.ativo and c.criado_em > now() - interval '7 days'
    union all
    -- 🥇 pódio da semana (técnicos), quando a semana fecha
    select 's:' || s.semana || ':' || s.user_id, 'podio', s.user_id, s.nome, null, jsonb_build_object('pos', s.pos, 'titulos', s.titulos), s.criado_em
    from public.esc_premio_semana s where s.pos between 1 and 3 and s.criado_em > now() - interval '7 days'
    union all
    -- ⚔️🥇 pódio de clãs da semana
    select 'q:' || s.semana || ':' || s.cla_id, 'cla_podio', null, c.nome, null, jsonb_build_object('pos', s.pos, 'titulos', s.titulos, 'emblema', c.emblema), f.em
    from public.esc_podio_cla_semana s join public.esc_clas c on c.id = s.cla_id join public.esc_semana_cla_fechada f on f.semana = s.semana
    where s.pos between 1 and 3 and f.em > now() - interval '7 days'
  ), top as (select * from itens where auth.uid() is not null order by em desc limit 60)
  select coalesce(jsonb_agg(jsonb_build_object('k', t.k, 'tipo', t.tipo, 'uid', t.uid, 'nome', t.nome, 'texto', t.texto, 'dados', t.dados, 'em', t.em,
      'reacoes', (select coalesce(jsonb_object_agg(r.emoji, r.n), '{}'::jsonb) from (select emoji, count(*) n from public.esc_tuiter_reacao where post = t.k group by emoji) r),
      'minhas', (select coalesce(jsonb_agg(emoji), '[]'::jsonb) from public.esc_tuiter_reacao where post = t.k and user_id = auth.uid())) order by t.em desc), '[]'::jsonb)
  from top t
$$;

grant execute on function public.esc_tuitar_legends(text) to authenticated;
grant execute on function public.esc_tuiter_reagir(text, text) to authenticated;
grant execute on function public.esc_tuiter_feed() to authenticated;

-- 🔴 bolinha de novidades: devolve SÓ um número (até 10), pra a conferida de 5 em 5 min não baixar o feed inteiro (~22 KB)
create or replace function public.esc_tuiter_novos(p_desde timestamptz)
returns int language sql stable security definer set search_path to 'public' as $$
  select case when auth.uid() is null then 0 else least(10, (
    (select count(*) from (select 1 from public.esc_tuiter_post where not oculto and em > greatest(p_desde, now() - interval '7 days') limit 10) a) +
    (select count(*) from (select 1 from public.game_champions g where g.created_at > greatest(p_desde, now() - interval '12 hours') and jsonb_array_length(coalesce(g.humanos, '[]'::jsonb)) >= 2
       and exists (select 1 from jsonb_array_elements(coalesce(g.human_results, '[]'::jsonb)) e where e->>'team_name' = g.champion_name and (e->>'user_id') ~ '^[0-9a-f-]{36}$') limit 10) b) +
    (select count(*) from (select 1 from public.esc_mp_pedidos m where coalesce(m.pago_em, m.liberado_em) > greatest(p_desde, now() - interval '7 days')
       and m.produto in ('craque', 'lenda', 'batismo', 'fundador', 'escudo_clube', 'tema_coracao', 'tema_clube', 'manto_camisa', 'peca_presidente') limit 10) c) +
    (select count(*) from (select 1 from public.esc_clas c where c.ativo and c.criado_em > greatest(p_desde, now() - interval '7 days') limit 10) d)
  )::int) end
$$;
grant execute on function public.esc_tuiter_novos(timestamptz) to authenticated;
