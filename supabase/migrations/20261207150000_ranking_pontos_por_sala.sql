-- 🏆 RANKING POR PONTOS (07/12, Diego): "36 usuários na sala e o campeão dele N pode ganhar msm ponto de uma sala com duas pessoas"
-- + "MT gente reclama de dois jogando sozinhos na sala q vira e mexe tem fakes".
-- Régua aprovada por ele (a "última sua"):
--   • cada título (liga ou cada copa) vale pelo tamanho da sala (pessoas de verdade):
--       2–3 = 1 · 4–8 = 2 · 9–13 = 3 · 14+ = 4
--   • contra as MESMAS pessoas, só as 3 primeiras salas com título no dia (Brasília) contam — a 4ª em diante vale 0
--   • o clã soma os pontos dos membros (mesma conta)
--   • prêmio de CARTA no fim da semana: 1º individual = pacote com LENDA garantida · 2º e 3º = pacote normal ·
--     1º clã = pacote normal pra TODOS os membros (moedas 20/10/5 do individual continuam)
-- Começa na SEMANA DE 07/12 (a de hoje, recalculada com os títulos já jogados). As semanas anteriores ficam como fecharam (títulos).
-- 🃏 Com plano (`esc_direitos_de(email)->>'pago'` na hora em que a semana fecha) o prêmio vem em DOBRO: 1º = 2 lendas · 2º/3º = 2 cartas · 1º clã = 2 cartas.
-- Reverter: trocar a data de esc_pontos_desde() pra um ano longe ('2099-01-01') — tudo volta a contar título.

create or replace function public.esc_pontos_desde()
 returns timestamptz language sql immutable set search_path to 'public'
as $$ select timestamptz '2026-12-07 00:00:00-03' $$; -- 🔁 07/12 (Diego: "atualizar o ranking atual… de títulos p pts"): já vale na semana de HOJE (recalcula o que já foi jogado)

-- 📋 uma linha por pessoa de cada sala encerrada: títulos (n) e pontos (pts, já com a trava das mesmas pessoas)
create or replace function public.esc_titulos_linhas(p_de timestamptz, p_ate timestamptz)
 returns table(id uuid, created_at timestamptz, uid text, nome text, time text, n integer, pts integer)
 language sql stable security definer set search_path to 'public'
as $function$
  with g as (
    select id, created_at, human_results from game_champions where created_at >= p_de and created_at < p_ate
    union all
    select id, created_at, human_results from game_champions_arquivo where created_at >= p_de and created_at < p_ate
  ), gente as (
    select g.id, g.created_at, g.human_results, x,
      greatest(jsonb_array_length(coalesce(g.human_results, '[]'::jsonb)), 1) as h
    from g, jsonb_array_elements(coalesce(g.human_results, '[]'::jsonb)) x
    where (x->>'user_id' is null or x->>'user_id' not in (select conta::text from esc_contas_ligadas)
           or esc_titulo_vale(g.human_results, x->>'user_id', g.created_at))
  ), taca as (
    select id, created_at, human_results, x, h,
      (case when coalesce((x->>'league_champion')::boolean, false) then 1 else 0 end)
        + coalesce(jsonb_array_length(case when jsonb_typeof(x->'cup_titles') = 'array' then x->'cup_titles' end), 0) as n
    from gente
  ), comp as (
    -- quem estava na sala além de mim (conta, ou nome pra quem joga sem conta), em ordem: é a "turma" daquele título
    select t.*,
      coalesce((select string_agg(coalesce(o->>'user_id', 'n:' || coalesce(o->>'display_name', '?')), ',' order by coalesce(o->>'user_id', 'n:' || coalesce(o->>'display_name', '?')))
                from jsonb_array_elements(t.human_results) o
                where coalesce(o->>'user_id', 'n:' || coalesce(o->>'display_name', '?')) is distinct from coalesce(t.x->>'user_id', 'n:' || coalesce(t.x->>'display_name', '?'))), '') as turma
    from taca t where t.n > 0
  ), ordem as (
    select c.*, row_number() over (
      partition by coalesce(c.x->>'user_id', 'n:' || coalesce(c.x->>'display_name', '?')),
                   (c.created_at at time zone 'America/Sao_Paulo')::date, c.turma
      order by c.created_at, c.id) as rn
    from comp c
  )
  select o.id, o.created_at, o.x->>'user_id', o.x->>'display_name', o.x->>'team_name', o.n::int,
    case when o.rn > 3 then 0
         else o.n * (case when o.h <= 3 then 1 when o.h <= 8 then 2 when o.h <= 13 then 3 else 4 end) end::int
  from ordem o
$function$;

-- 🔢 o que conta no ranking: pontos a partir da semana de 14/12, títulos antes
create or replace function public.esc_titulos_por_uid(p_de timestamp with time zone, p_ate timestamp with time zone)
 returns table(uid uuid, titulos integer)
 language sql stable security definer set search_path to 'public'
as $function$
  select l.uid::uuid, sum(case when p_de >= esc_pontos_desde() then l.pts else l.n end)::int
  from esc_titulos_linhas(p_de, p_ate) l
  where l.uid ~ '^[0-9a-f-]{36}$'
  group by 1
$function$;

create or replace function public.esc_rank_online(p_desde timestamp with time zone)
 returns table(uid text, titulos integer, pos integer)
 language sql stable security definer set search_path to 'public'
as $function$
  with t as (
    select l.uid, sum(case when p_desde >= esc_pontos_desde() then l.pts else l.n end)::int as n
    from esc_titulos_linhas(p_desde, now() + interval '1 day') l where l.uid is not null group by 1
  )
  select uid, n, (rank() over (order by n desc))::int from t where n > 0
$function$;

-- 🃏 pacotes de PRÊMIO da semana (1 linha = 1 pacote; season_key é a chave do pacote no álbum: nunca paga 2×)
create table if not exists public.esc_premio_cartas (
  user_id uuid not null,
  season_key text not null,
  semana date not null,
  tipo text not null,            -- 'ind1' (lenda garantida) · 'ind23' · 'cla1'
  lenda boolean not null default false,
  criado_em timestamptz not null default now(),
  primary key (user_id, season_key)
);
alter table public.esc_premio_cartas enable row level security;
create policy esc_premio_cartas_ler on public.esc_premio_cartas for select using (user_id = auth.uid());

create or replace function public.esc_fecha_semanas()
 returns void language plpgsql security definer set search_path to 'public'
as $function$
declare atual date := (date_trunc('week', now() at time zone 'America/Sao_Paulo'))::date; s date := date '2026-10-12';
  ini timestamptz; fim timestamptz; pontos boolean;
begin
  while s < atual loop
    if not exists (select 1 from esc_semana_fechada where semana = s) then
      perform pg_advisory_xact_lock(hashtext('esc_fecha_semana_' || s));
      if not exists (select 1 from esc_semana_fechada where semana = s) then
        ini := (s::timestamp) at time zone 'America/Sao_Paulo';
        fim := ((s + 7)::timestamp) at time zone 'America/Sao_Paulo';
        pontos := ini >= esc_pontos_desde();
        insert into esc_premio_semana (semana, user_id, pos, moedas, nome, titulos)
        with l as (select * from esc_titulos_linhas(ini, fim) where uid is not null),
        ultimo as (select distinct on (uid) uid, nome from l order by uid, created_at desc),
        rk as (select uid, sum(case when pontos then pts else n end)::int as titulos from l group by 1),
        pos as (select r.uid, u.nome, r.titulos, rank() over (order by r.titulos desc) as p from rk r left join ultimo u on u.uid = r.uid where r.titulos > 0)
        select s, uid::uuid, p, case p when 1 then 20 when 2 then 10 else 5 end, nome, titulos
        from pos where p <= 3 and uid ~ '^[0-9a-f-]{36}$'
        on conflict do nothing;
        -- 🃏 cartas do prêmio (só na régua nova)
        if pontos then
          insert into esc_premio_cartas (user_id, season_key, semana, tipo, lenda)
          select p.user_id, 'premio-semana-' || s || '-' || case when p.pos = 1 then 'ind1' else 'ind23' end || case when k.n = 2 then '-2' else '' end, s,
                 case when p.pos = 1 then 'ind1' else 'ind23' end, p.pos = 1
          from esc_premio_semana p
          join auth.users u on u.id = p.user_id
          cross join lateral (select generate_series(1, case when coalesce((esc_direitos_de(u.email)->>'pago')::boolean, false) then 2 else 1 end) as n) k
          where p.semana = s and p.pos <= 3
          on conflict do nothing;
        end if;
        insert into esc_semana_fechada (semana) values (s) on conflict do nothing;
      end if;
    end if;
    s := s + 7;
  end loop;
end $function$;

create or replace function public.esc_fecha_semanas_clas()
 returns void language plpgsql security definer set search_path to 'public'
as $function$
declare atual date := (date_trunc('week', now() at time zone 'America/Sao_Paulo'))::date; s date := date '2026-10-19'; ini timestamptz; fim timestamptz;
begin
  while s < atual loop
    if not exists (select 1 from esc_semana_cla_fechada where semana = s) then
      perform pg_advisory_xact_lock(hashtext('esc_fecha_semana_cla_' || s));
      if not exists (select 1 from esc_semana_cla_fechada where semana = s) then
        ini := (s::timestamp) at time zone 'America/Sao_Paulo';
        fim := ((s + 7)::timestamp) at time zone 'America/Sao_Paulo';
        insert into esc_premio_cla_semana (semana, user_id, cla_id, pos, nome_cla, emblema, titulos)
        with membros as (
          select m.cla_id, m.user_id, m.desde from esc_cla_membros m
          where m.desde < fim and (m.saiu_em is null or m.saiu_em >= fim)
        ), soma as (
          select mb.cla_id, coalesce(sum(t.titulos), 0)::int as titulos
          from membros mb left join esc_titulos_por_uid(ini, fim) t on t.uid = mb.user_id group by mb.cla_id
        ), pos as (
          select cla_id, titulos, rank() over (order by titulos desc) as p from soma where titulos > 0
        )
        select s, mb.user_id, p.cla_id, p.p, c.nome, c.emblema, p.titulos
        from pos p join esc_clas c on c.id = p.cla_id join membros mb on mb.cla_id = p.cla_id
        where p.p <= 3 and (mb.desde <= ini or s = date '2026-10-19')
        order by p.p
        on conflict do nothing;
        -- 🃏 1º clã da semana: pacote normal pra cada membro (só na régua nova)
        if ini >= esc_pontos_desde() then
          insert into esc_premio_cartas (user_id, season_key, semana, tipo, lenda)
          select p.user_id, 'premio-cla-' || s || case when k.n = 2 then '-2' else '' end, s, 'cla1', false
          from (select distinct user_id from esc_premio_cla_semana where semana = s and pos = 1) p
          join auth.users u on u.id = p.user_id
          cross join lateral (select generate_series(1, case when coalesce((esc_direitos_de(u.email)->>'pago')::boolean, false) then 2 else 1 end) as n) k
          on conflict do nothing;
        end if;
        insert into esc_semana_cla_fechada (semana) values (s) on conflict do nothing;
      end if;
    end if;
    s := s + 7;
  end loop;
  perform esc_podio_clas_preenche();
end $function$;

-- 🎁 os pacotes de prêmio que a conta ainda não abriu (a tela inicial mostra pra abrir)
create or replace function public.esc_minhas_cartas_premio()
 returns table(season_key text, semana date, tipo text, lenda boolean)
 language plpgsql security definer set search_path to 'public'
as $function$
begin
  if auth.uid() is null then return; end if;
  perform esc_fecha_semanas();
  perform esc_fecha_semanas_clas();
  return query select c.season_key, c.semana, c.tipo, c.lenda from esc_premio_cartas c
    where c.user_id = auth.uid()
      and not exists (select 1 from user_cards u where u.user_id = c.user_id and u.season_key = c.season_key)
    order by c.semana, c.tipo;
end $function$;
grant execute on function public.esc_minhas_cartas_premio() to authenticated;

-- 📺 a vitrine das salas (ranking da semana na home/lobby): a mesma régua; 'pontos' = true diz pra tela escrever "pts"
create or replace function public.esc_vitrine_calc_()
 returns jsonb language sql stable security definer set search_path to 'public'
as $function$
with marcos as (
  select (date_trunc('day', now() at time zone 'America/Sao_Paulo') at time zone 'America/Sao_Paulo') as hoje,
         (date_trunc('week', now() at time zone 'America/Sao_Paulo') at time zone 'America/Sao_Paulo') as semana
),
gente as (
  select g.id, g.created_at, x
  from (select id, created_at, human_results from game_champions
        union all select id, created_at, human_results from game_champions_arquivo) g,
       marcos m, jsonb_array_elements(coalesce(g.human_results, '[]'::jsonb)) x
  where g.created_at >= m.hoje and (x->>'user_id' is null or x->>'user_id' not in (select conta::text from esc_contas_ligadas) or esc_titulo_vale(g.human_results, x->>'user_id', g.created_at))
),
taca as (
  select id, created_at, x,
    (case when coalesce((x->>'league_champion')::boolean, false) then 1 else 0 end)
      + coalesce(jsonb_array_length(case when jsonb_typeof(x->'cup_titles') = 'array' then x->'cup_titles' end), 0) as n
  from gente
),
hoje as (
  select distinct on (t.id, x->>'team_name')
    t.created_at, x->>'display_name' as nome, x->>'team_name' as time,
    (case when coalesce((x->>'league_champion')::boolean, false) then '["liga"]'::jsonb else '[]'::jsonb end)
      || coalesce(case when jsonb_typeof(x->'cup_titles') = 'array' then x->'cup_titles' end, '[]'::jsonb) as titulos
  from taca t
  where t.n > 0
  order by t.id, x->>'team_name', t.created_at desc
),
lin as (select l.* from marcos m, esc_titulos_linhas(m.semana, now() + interval '1 day') l),
regra as (select (select semana from marcos) >= esc_pontos_desde() as pontos),
ultimo as (
  select distinct on (uid) uid, nome from lin where uid is not null order by uid, created_at desc
),
rk0 as (
  select l.uid, coalesce(l.uid, 'nome:' || l.nome) as k, max(l.nome) as nm,
         sum(case when (select pontos from regra) then l.pts else l.n end)::int as titulos
  from lin l group by 1, 2
),
rk as (select r.k, coalesce(u.nome, r.nm) as nome, r.titulos from rk0 r left join ultimo u on u.uid = r.uid where r.titulos > 0),
pos as (
  select k, nome, titulos, rank() over (order by titulos desc) as pos,
         row_number() over (order by titulos desc, nome) as ord from rk
),
bat as (
  select escudo_time, desde from esc_socios
  where origem = 'batismo' and escudo_time is not null
  order by socio_n desc nulls last limit 1
),
fechada as (select max(semana) as semana from esc_premio_semana)
select jsonb_build_object(
  'pontos', (select pontos from regra),
  'hoje', coalesce((select jsonb_agg(jsonb_build_object('nome', nome, 'time', time, 'titulos', titulos, 'em', created_at) order by created_at desc)
                    from (select * from hoje order by created_at desc limit 3) h), '[]'::jsonb),
  'semana', coalesce((select jsonb_agg(jsonb_build_object('nome', nome, 'titulos', titulos, 'pos', pos, 'uid', case when k like 'nome:%' then null else k end) order by ord)
                      from pos where ord <= 5), '[]'::jsonb),
  'todos', coalesce((select jsonb_object_agg(k, jsonb_build_object('nome', nome, 'titulos', titulos, 'pos', pos)) from pos where k not like 'nome:%'), '{}'::jsonb),
  'batismo', (select jsonb_build_object('clube', escudo_time, 'desde', desde) from bat),
  'podio', coalesce((select jsonb_agg(jsonb_build_object('uid', k, 'pos', pos)) from pos where pos <= 3 and k not like 'nome:%'), '[]'::jsonb),
  'passada', coalesce((select jsonb_agg(jsonb_build_object('nome', p.nome, 'titulos', p.titulos, 'pos', p.pos, 'uid', p.user_id) order by p.pos, p.nome)
                       from esc_premio_semana p, fechada f where p.semana = f.semana and p.pos <= 3), '[]'::jsonb),
  'passada_pontos', (select f.semana >= (esc_pontos_desde() at time zone 'America/Sao_Paulo')::date from fechada f)
);
$function$;
