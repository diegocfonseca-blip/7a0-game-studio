-- ⚡ 10/12 (Diego viu "high CPU" no Supabase: "pode fazer agora"). O cartão 👤 Meu perfil da HOME chama esc_perfil_publico2 a cada
-- abertura, e ela recalculava do zero o ranking de TODOS OS TEMPOS (~1,3 s, ~7 mil técnicos) + semana e mês 2× cada (~2,7 s por home).
-- Agora os 3 rankings ficam PRONTOS numa tabela, refeitos a cada 5 min pelo cron; o perfil só lê. Mesmos números (até 5 min de atraso).
-- Se a foto estiver velha (virou a semana/mês e o cron ainda não passou) ou vazia, cai no cálculo de antes — nunca mostra errado.
-- Reverter: rodar de novo a esc_perfil_publico2 de 20261019240000_perfil_online_todos_os_tempos.sql e apagar o cron esc-perfil-rank-cache.
create table if not exists public.esc_rank_cache (
  periodo text not null,          -- 'semana' | 'mes' | 'sempre'
  desde timestamptz not null,     -- o início usado no cálculo (pra saber se a foto ainda vale)
  uid text not null,
  titulos int not null,
  pos int not null,
  primary key (periodo, uid)
);
alter table public.esc_rank_cache enable row level security; -- ninguém lê direto; só as funções (security definer)
create table if not exists public.esc_rank_cache_info (periodo text primary key, desde timestamptz not null, total int not null, feito timestamptz not null default now());
alter table public.esc_rank_cache_info enable row level security;

create or replace function public.esc_rank_cache_atualiza() returns void language plpgsql security definer set search_path = public as $$
declare sem timestamptz; mes timestamptz; p record;
begin
  if auth.uid() is not null then return; end if; -- só o cron/servidor
  sem := date_trunc('week', now() at time zone 'America/Sao_Paulo') at time zone 'America/Sao_Paulo';
  mes := date_trunc('month', now() at time zone 'America/Sao_Paulo') at time zone 'America/Sao_Paulo';
  for p in select * from (values ('semana', sem), ('mes', mes), ('sempre', '2026-09-01'::timestamptz)) v(periodo, desde) loop
    create temp table if not exists _rk (uid text, titulos int, pos int) on commit drop;
    truncate _rk;
    insert into _rk select * from esc_rank_online(p.desde);
    delete from esc_rank_cache where periodo = p.periodo;
    insert into esc_rank_cache (periodo, desde, uid, titulos, pos) select p.periodo, p.desde, uid, titulos, pos from _rk;
    insert into esc_rank_cache_info (periodo, desde, total, feito) values (p.periodo, p.desde, (select count(*) from _rk), now())
      on conflict (periodo) do update set desde = excluded.desde, total = excluded.total, feito = excluded.feito;
  end loop;
end $$;

create or replace function public.esc_perfil_publico2(p_uid uuid)
 returns jsonb language plpgsql stable security definer set search_path to 'public' as $function$
-- 🌐 19/10 (Diego: "Ok"): + 'sempre' = ranking online de TODOS OS TEMPOS, desde 02/09 (quando o jogo começou a guardar os títulos das salas)
-- ⚡ 10/12: lê a foto pronta (esc_rank_cache); sem foto válida, calcula como antes
declare eu uuid := auth.uid(); base jsonb; sem timestamptz; mes timestamptz; r record; extra jsonb := '{}'::jsonb;
  j_sem jsonb; j_mes jsonb; j_sempre jsonb; ok_sem boolean; ok_mes boolean; ok_sempre boolean;
begin
  base := esc_perfil_publico(p_uid);
  if base is null then return null; end if;
  sem := date_trunc('week', now() at time zone 'America/Sao_Paulo') at time zone 'America/Sao_Paulo';
  mes := date_trunc('month', now() at time zone 'America/Sao_Paulo') at time zone 'America/Sao_Paulo';
  ok_sem := exists (select 1 from esc_rank_cache_info where periodo = 'semana' and desde = sem and feito > now() - interval '30 minutes');
  ok_mes := exists (select 1 from esc_rank_cache_info where periodo = 'mes' and desde = mes and feito > now() - interval '30 minutes');
  ok_sempre := exists (select 1 from esc_rank_cache_info where periodo = 'sempre' and feito > now() - interval '30 minutes');
  if ok_sem then
    j_sem := (select jsonb_build_object('pos', c.pos, 'titulos', c.titulos, 'total', (select total from esc_rank_cache_info where periodo = 'semana')) from esc_rank_cache c where c.periodo = 'semana' and c.uid = p_uid::text);
  else
    j_sem := (select jsonb_build_object('pos', pos, 'titulos', titulos, 'total', (select count(*) from esc_rank_online(sem))) from esc_rank_online(sem) where uid = p_uid::text);
  end if;
  if ok_mes then
    j_mes := (select jsonb_build_object('pos', c.pos, 'titulos', c.titulos, 'total', (select total from esc_rank_cache_info where periodo = 'mes')) from esc_rank_cache c where c.periodo = 'mes' and c.uid = p_uid::text);
  else
    j_mes := (select jsonb_build_object('pos', pos, 'titulos', titulos, 'total', (select count(*) from esc_rank_online(mes))) from esc_rank_online(mes) where uid = p_uid::text);
  end if;
  if ok_sempre then
    j_sempre := (select jsonb_build_object('pos', c.pos, 'titulos', c.titulos) from esc_rank_cache c where c.periodo = 'sempre' and c.uid = p_uid::text);
  else
    j_sempre := (select jsonb_build_object('pos', pos, 'titulos', titulos) from esc_rank_online('2026-09-01'::timestamptz) where uid = p_uid::text);
  end if;
  extra := jsonb_build_object(
    'semana', j_sem, 'mes', j_mes, 'sempre', j_sempre,
    'medalhas', (select jsonb_build_object('ouro', count(*) filter (where pos = 1), 'prata', count(*) filter (where pos = 2), 'bronze', count(*) filter (where pos = 3)) from esc_premio_semana where user_id = p_uid),
    'meu_rival', coalesce((select rival_id = p_uid from esc_rivais where user_id = eu), false)
  );
  select v.rival_id, v.desde into r from esc_rivais v where v.user_id = p_uid;
  if r.rival_id is not null and r.rival_id <> p_uid then
    extra := extra || (select jsonb_build_object('rival', jsonb_build_object('uid', r.rival_id, 'nome', esc_nome_conta(r.rival_id),
      'eu', coalesce(max(titulos) filter (where uid = p_uid::text), 0),
      'ele', coalesce(max(titulos) filter (where uid = r.rival_id::text), 0)))
      from esc_rank_online(r.desde) where uid in (p_uid::text, r.rival_id::text)); -- 1 cálculo em vez de 2
  end if;
  return base || extra;
end $function$;

select cron.schedule('esc-perfil-rank-cache', '*/5 * * * *', 'select public.esc_rank_cache_atualiza()');
select public.esc_rank_cache_atualiza();

-- ── 2ª parte (aplicada como perfil_rank_cache_por_conta): o ranking DA CARREIRA do perfil (esc_perfil_rank: até 8 saves × ranking
-- global, ~2,3 s) fica guardado 10 min por conta. Medido: 1ª abertura 2,25 s, as seguintes 0,02 s, mesmo resultado.
create table if not exists public.esc_perfil_rank_cache (uid uuid primary key, res jsonb, feito timestamptz not null default now());
alter table public.esc_perfil_rank_cache enable row level security;
alter function public.esc_perfil_rank(uuid) rename to esc_perfil_rank_calc;
create or replace function public.esc_perfil_rank(p_uid uuid) returns jsonb language plpgsql volatile security definer set search_path = public as $$
declare c record; r jsonb;
begin
  select res, feito into c from esc_perfil_rank_cache where uid = p_uid;
  if found and c.feito > now() - interval '10 minutes' then return c.res; end if;
  r := esc_perfil_rank_calc(p_uid);
  begin
    insert into esc_perfil_rank_cache (uid, res, feito) values (p_uid, r, now())
      on conflict (uid) do update set res = excluded.res, feito = excluded.feito;
  exception when others then null;
  end;
  return r;
end $$;
alter function public.esc_perfil_publico(uuid) volatile;
alter function public.esc_perfil_publico2(uuid) volatile;
-- Reverter esta parte: drop function esc_perfil_rank(uuid); alter function esc_perfil_rank_calc(uuid) rename to esc_perfil_rank;
