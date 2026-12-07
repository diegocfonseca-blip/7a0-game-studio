-- 🏆 RANKING POR DIVISÕES (07/12, Diego: "consegue fazer tudo mas só p minha conta por enquanto")
-- Série A, B, C, D e Várzea com 20 cada + Fila de espera (todo o resto). Toda segunda 0h (Brasília):
-- 4 primeiros sobem, 4 últimos caem; os 4 últimos da Várzea voltam pra Fila e entram os 4 que mais
-- pontuaram na Fila (precisa ter ponto). Ordem: PTS → T (títulos) → quem chegou primeiro naquela pontuação.
-- Pontos = os mesmos do ranking da semana (`esc_titulos_linhas`). Mockups: scripts/mockups/ranking-divisoes-*.png
-- 🔒 Por enquanto só a tela da conta do Diego lê isto, e os PRÊMIOS NÃO SÃO ENTREGUES (`esc_div_premios_ligado` = false):
-- a virada só anota em `esc_div_hist` o que cada um ganharia. Reverter = apagar as tabelas/funções (nada mais lê).

create table if not exists public.esc_div_membros (
  user_id uuid primary key,
  div smallint not null check (div between 1 and 5),
  nome text, time_nome text,
  desde date not null
);
create table if not exists public.esc_div_semanas (
  semana date primary key,
  fechada_em timestamptz not null default now()
);
create table if not exists public.esc_div_hist (
  semana date not null, user_id uuid not null, div smallint, pos int, pts int, t int,
  mov text, premio text, nome text, time_nome text,
  primary key (semana, user_id)
);
alter table public.esc_div_membros enable row level security;
alter table public.esc_div_semanas enable row level security;
alter table public.esc_div_hist enable row level security;

create or replace function public.esc_div_premios_ligado()
 returns boolean language sql immutable set search_path to 'public'
as $$ select false $$;

-- 📋 pontos da semana por conta (todo mundo que pontuou), com o desempate
create or replace function public.esc_div_pontos(p_ini timestamptz, p_fim timestamptz)
 returns table(user_id uuid, pts int, t int, ultimo timestamptz, nome text, time_nome text)
 language sql stable security definer set search_path to 'public'
as $$
  with l as (select * from esc_titulos_linhas(p_ini, p_fim) where uid ~ '^[0-9a-f-]{36}$')
  select uid::uuid, sum(pts)::int, sum(n)::int, max(created_at),
    (array_agg(nome order by created_at desc))[1], (array_agg(time_nome order by created_at desc))[1]
  from l group by uid
$$;

-- 🌱 largada: os 100 primeiros pelos pontos desde 12/10 (início do ranking semanal) até a hora da largada (título antigo = 1 pt)
create or replace function public.esc_div_semeia()
 returns void language plpgsql security definer set search_path to 'public'
as $$
declare sem date := (date_trunc('week', now() at time zone 'America/Sao_Paulo'))::date;
  ini timestamptz := (timestamp '2026-10-12 00:00') at time zone 'America/Sao_Paulo'; -- 07/12 (Diego): desde que o ranking semanal começou
begin
  perform pg_advisory_xact_lock(hashtext('esc_div_semeia'));
  if exists (select 1 from esc_div_membros) then return; end if;
  insert into esc_div_membros (user_id, div, nome, time_nome, desde)
  select user_id, ((rn - 1) / 20 + 1)::smallint, nome, time_nome, sem
  from (select p.*, row_number() over (order by p.pts desc, p.t desc, p.ultimo asc, p.user_id) rn
        from esc_div_pontos(ini, now()) p) x
  where rn <= 100;
  -- a semana da largada é a primeira que vai fechar; as anteriores ficam marcadas como fechadas
  insert into esc_div_semanas (semana) values (sem - 7) on conflict do nothing;
end $$;

-- 🧮 a tabela de uma semana: membros de cada divisão (com 0 ponto também) + a Fila (só quem pontuou)
create or replace function public.esc_div_classif(p_ini timestamptz, p_fim timestamptz)
 returns table(user_id uuid, div smallint, pos int, pts int, t int, nome text, time_nome text)
 language sql stable security definer set search_path to 'public'
as $$
  with p as (select * from esc_div_pontos(p_ini, p_fim)),
  todos as (
    select m.user_id, m.div, coalesce(p.pts, 0) pts, coalesce(p.t, 0) t, p.ultimo,
      coalesce(p.nome, m.nome) nome, coalesce(p.time_nome, m.time_nome) time_nome
    from esc_div_membros m left join p on p.user_id = m.user_id
    union all
    select p.user_id, 6::smallint, p.pts, p.t, p.ultimo, p.nome, p.time_nome
    from p where not exists (select 1 from esc_div_membros m where m.user_id = p.user_id) and p.pts > 0
  )
  select user_id, div, (row_number() over (partition by div order by pts desc, t desc, ultimo asc nulls last, user_id))::int,
    pts, t, nome, time_nome
  from todos
$$;

-- 🔁 a virada de segunda (preguiçosa: roda quando alguém abre o painel; trava pra rodar uma vez só)
create or replace function public.esc_div_fecha()
 returns void language plpgsql security definer set search_path to 'public'
as $$
declare atual date := (date_trunc('week', now() at time zone 'America/Sao_Paulo'))::date; s date;
  ini timestamptz; fim timestamptz; ent int;
begin
  if not exists (select 1 from esc_div_membros) then return; end if;
  select max(semana) + 7 into s from esc_div_semanas;
  while s is not null and s < atual loop
    perform pg_advisory_xact_lock(hashtext('esc_div_fecha_' || s));
    if not exists (select 1 from esc_div_semanas where semana = s) then
      ini := (s::timestamp) at time zone 'America/Sao_Paulo';
      fim := ((s + 7)::timestamp) at time zone 'America/Sao_Paulo';
      create temp table if not exists _div_c (user_id uuid, div smallint, pos int, pts int, t int, nome text, time_nome text) on commit drop;
      delete from _div_c where true; -- (pg_safeupdate do PostgREST barra DELETE sem WHERE)
      insert into _div_c select * from esc_div_classif(ini, fim);
      select least(4, count(*)) into ent from _div_c where div = 6 and pos <= 4 and pts > 0;
      insert into esc_div_hist (semana, user_id, div, pos, pts, t, mov, premio, nome, time_nome)
      select s, c.user_id, c.div, c.pos, c.pts, c.t,
        case when c.div between 2 and 5 and c.pos <= 4 and not (c.div = 5 and c.pos > 4) then 'sobe'
             when c.div between 1 and 4 and c.pos > 16 then 'cai'
             when c.div = 5 and c.pos > 20 - ent then 'sai'
             when c.div = 6 and c.pos <= ent then 'entra' end,
        case when c.div <= 5 and c.pos <= 4 then chr(64 + c.div) || c.pos end,
        c.nome, c.time_nome
      from _div_c c where c.div <= 5 or c.pos <= ent
      on conflict do nothing;
      -- aplica: sobe/cai entre as séries, sai da Várzea, entra da Fila
      update esc_div_membros m set div = m.div - 1, desde = s + 7 from esc_div_hist h
        where h.semana = s and h.user_id = m.user_id and h.mov = 'sobe';
      update esc_div_membros m set div = m.div + 1, desde = s + 7 from esc_div_hist h
        where h.semana = s and h.user_id = m.user_id and h.mov = 'cai';
      delete from esc_div_membros m using esc_div_hist h where h.semana = s and h.user_id = m.user_id and h.mov = 'sai';
      insert into esc_div_membros (user_id, div, nome, time_nome, desde)
        select user_id, 5, nome, time_nome, s + 7 from esc_div_hist where semana = s and mov = 'entra'
        on conflict (user_id) do nothing;
      update esc_div_membros m set nome = coalesce(c.nome, m.nome), time_nome = coalesce(c.time_nome, m.time_nome)
        from _div_c c where c.user_id = m.user_id;
      insert into esc_div_semanas (semana) values (s) on conflict do nothing;
    end if;
    s := s + 7;
  end loop;
end $$;

-- 📺 o que a tela lê: a tabela de uma divisão (1–5) ou da Fila (6) + a situação de quem está logado
create or replace function public.esc_div_painel(p_div int default null)
 returns jsonb language plpgsql security definer set search_path to 'public'
as $$
declare sem date := (date_trunc('week', now() at time zone 'America/Sao_Paulo'))::date;
  ini timestamptz := (sem::timestamp) at time zone 'America/Sao_Paulo';
  eu record; d int; r jsonb;
begin
  perform esc_div_semeia();
  perform esc_div_fecha();
  create temp table if not exists _div_p (user_id uuid, div smallint, pos int, pts int, t int, nome text, time_nome text) on commit drop;
  delete from _div_p where true;
  insert into _div_p select * from esc_div_classif(ini, now() + interval '1 minute');
  select * into eu from _div_p where user_id = auth.uid();
  d := coalesce(p_div, eu.div, 6);
  select jsonb_build_object(
    'semana', sem,
    'div', d,
    'eu', case when eu.user_id is null then null else jsonb_build_object('div', eu.div, 'pos', eu.pos, 'pts', eu.pts, 't', eu.t) end,
    'corte', (select pts from _div_p where div = coalesce(eu.div, 6) and pos = 4),
    'premios', esc_div_premios_ligado(),
    'linhas', coalesce((select jsonb_agg(jsonb_build_object('pos', pos, 'uid', user_id, 'nome', nome, 'time', time_nome, 'pts', pts, 't', t) order by pos)
                        from _div_p where div = d and pos <= 20), '[]'::jsonb)
  ) into r;
  return r;
end $$;
grant execute on function public.esc_div_painel(int) to authenticated;

-- 🟢 07/12 (liberado pra todos): a classificação da semana fica num cache de 2 min (`esc_div_cache`), refeito por UMA
-- chamada só (pg_try_advisory_xact_lock); as outras leem o cache. A versão aplicada no banco do `esc_div_painel` é a
-- da migration `ranking_divisoes_cache` (lê `esc_div_cache` em vez da tabela temporária).
create table if not exists public.esc_div_cache (user_id uuid primary key, div smallint, pos int, pts int, t int, nome text, time_nome text);
create table if not exists public.esc_div_cache_meta (id int primary key default 1, calc_em timestamptz not null, semana date not null);
alter table public.esc_div_cache enable row level security;
alter table public.esc_div_cache_meta enable row level security;
