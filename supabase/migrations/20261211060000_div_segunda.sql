-- 🏆📣 RANKING POR DIVISÕES — A SEGUNDA-FEIRA (11/12, Diego: "Ok pode fazer tudo isso", mockup scripts/mockups/ranking-divisoes-segunda-v2.png)
-- O que a virada de segunda passa a fazer, além de subir/cair (esc_div_fecha, que NÃO muda):
--   🎁 top 4 de cada série (A–Várzea) ganha CARTAS (L lenda · K craque · S surpresa; com plano o dobro; Lenda+ +1 surpresa)
--   🪙 e MOEDAS pra carreira (valor no código, `DIV_MOEDAS` em store.tsx; aqui só guarda div/pos/dobro). Os 4 que saem da Fila: 5 🪙.
--   📣 aviso de quem caiu / entrou na Várzea / voltou pra Fila  ·  🏷️ selo do campeão de cada série (1 semana)
--   😂 zoeira entre amigos (frase pronta, 1 por amigo por semana)  ·  🏆 taças "Ranking · Série X" no perfil
-- (esc_div_entrega pode ser chamada à toa: só copia o esc_div_hist, e tudo é `on conflict do nothing`.)
-- 🔒 Enquanto `esc_div_premios_ligado()` = false, só as contas de `esc_div_testers()` recebem cartas/moedas (as linhas dos outros
--    nascem com `premio = false`, então ligar depois NUNCA paga semana velha). A tela nova também só aparece pros testers.
-- Gatilho: roda quando `esc_div_fecha` grava a semana em `esc_div_semanas` (mesma transação, depois do `esc_div_hist`).
-- Reverter: apagar o gatilho esc_div_semanas_entrega de esc_div_semanas (o resto fica parado, ninguém mais lê).

create or replace function public.esc_div_testers()
 returns text[] language sql immutable set search_path to 'public'
as $$ select array['diego.c.fonseca@gmail.com'] $$;

-- 🟢 11/12 (Diego: "pode ativar e publicar mas p todos… se não quem ganhar não leva"): prêmio ligado pra todo mundo
create or replace function public.esc_div_premios_ligado()
 returns boolean language sql immutable set search_path to 'public'
as $$ select true $$;

create table if not exists public.esc_div_premio (
  semana date not null, user_id uuid not null,
  div smallint not null, pos int not null, mov text,
  premio boolean not null default false,  -- tem cartas/moedas (top 4, ou entrou da Fila)
  dobro boolean not null default false,   -- tinha plano na virada
  mais boolean not null default false,    -- Lenda+ (ouro/fundador): +1 surpresa
  cartas text,                            -- 'LL', 'KKS', 'S'…
  visto_em timestamptz,                   -- viu a tela/aviso da segunda
  resgatado_em timestamptz, resgatado_seed bigint,
  primary key (semana, user_id)
);
alter table public.esc_div_premio enable row level security;

create table if not exists public.esc_div_zoeira (
  semana date not null, de uuid not null, para uuid not null,
  tipo text not null check (tipo in ('zoar', 'parabens', 'respeito')),
  frase smallint not null, criado_em timestamptz not null default now(), visto_em timestamptz,
  primary key (semana, de, para)
);
alter table public.esc_div_zoeira enable row level security;

-- a carta-base de cada lugar (a tabela que o Diego aprovou em 07/12; as casas que eram moeda viraram 1 surpresa, porque
-- agora as moedas vêm na tabela própria)
create or replace function public.esc_div_carta(p_div int, p_pos int)
 returns text language sql immutable set search_path to 'public'
as $$ select case when p_div = 1 then (array['L','K','K','S'])[p_pos] when p_div = 2 then (array['K','S','S','S'])[p_pos] else 'S' end $$;

create or replace function public.esc_div_entrega(p_semana date)
 returns void language plpgsql security definer set search_path to 'public'
as $$
begin
  insert into esc_div_premio (semana, user_id, div, pos, mov, premio, dobro, mais, cartas)
  select h.semana, h.user_id, h.div, h.pos, h.mov, ok, ok and pago, ok and mais,
    case when ok and h.div <= 5 then repeat(esc_div_carta(h.div, h.pos), case when pago then 2 else 1 end) || case when mais then 'S' else '' end end
  from esc_div_hist h
  left join auth.users u on u.id = h.user_id
  cross join lateral (select esc_direitos_de(u.email) d) dd
  cross join lateral (select
      ((h.div <= 5 and h.pos <= 4) or h.mov = 'entra') and (esc_div_premios_ligado() or lower(u.email) = any(esc_div_testers())) as ok,
      coalesce((dd.d->>'pago')::boolean, false) as pago,
      coalesce(dd.d->>'tier' = 'ouro' or (dd.d->>'fundador')::boolean, false) as mais) x
  where h.semana = p_semana and ((h.div <= 5 and h.pos <= 4) or h.mov is not null)
  on conflict do nothing;
  -- as cartas viram pacotes na tela inicial (mesmo caminho dos pacotes do ranking da semana, `PacotesPremioSemana`)
  insert into esc_premio_cartas (user_id, season_key, semana, tipo, lenda)
  select p.user_id, 'premio-div-' || p.semana || '-' || i, p.semana,
    'div' || substr(p.cartas, i, 1) || p.div || '-' || p.pos, substr(p.cartas, i, 1) = 'L'
  from esc_div_premio p cross join lateral generate_series(1, length(p.cartas)) i
  where p.semana = p_semana and p.premio and p.cartas is not null
  on conflict do nothing;
end $$;

create or replace function public.esc_div_semanas_entrega_tg()
 returns trigger language plpgsql security definer set search_path to 'public'
as $$ begin perform esc_div_entrega(new.semana); return new; end $$;
create or replace trigger esc_div_semanas_entrega after insert on public.esc_div_semanas
  for each row execute function public.esc_div_semanas_entrega_tg();

-- 📺 tudo que a tela da segunda precisa, numa chamada só (o aparelho pergunta 1× a cada 6 h)
create or replace function public.esc_div_segunda()
 returns jsonb language plpgsql security definer set search_path to 'public'
as $$
declare eu uuid := auth.uid(); s date;
begin
  if eu is null then return null; end if;
  perform esc_div_fecha();
  select max(semana) into s from esc_div_hist;
  if s is null then return jsonb_build_object('semana', null); end if;
  return jsonb_build_object(
    'semana', s,
    'eu', (select jsonb_build_object('div', p.div, 'pos', p.pos, 'mov', p.mov, 'premio', p.premio, 'dobro', p.dobro, 'mais', p.mais,
                                     'cartas', p.cartas, 'visto', p.visto_em is not null)
           from esc_div_premio p where p.semana = s and p.user_id = eu),
    'campeoes', coalesce((select jsonb_agg(jsonb_build_object('uid', h.user_id, 'div', h.div)) from esc_div_hist h
                          where h.semana = s and h.pos = 1 and (h.div <= 5 or h.mov = 'entra')), '[]'::jsonb),
    'amigos', coalesce((select jsonb_agg(jsonb_build_object('uid', h.user_id, 'nome', l.nome, 'div', h.div, 'pos', h.pos, 'mov', h.mov,
                                          'mandei', exists (select 1 from esc_div_zoeira z where z.semana = s and z.de = eu and z.para = h.user_id)))
                        from esc_amigos_lista() l join esc_div_hist h on h.user_id = l.outro and h.semana = s
                        where l.relacao = 'aceito' and (h.mov is not null or (h.div = 1 and h.pos = 1))), '[]'::jsonb),
    'zoeiras', coalesce((select jsonb_agg(jsonb_build_object('de', z.de, 'nome', coalesce((select l.nome from esc_amigos_lista() l where l.outro = z.de), m.nome, '?'), 'tipo', z.tipo, 'frase', z.frase) order by z.criado_em)
                         from esc_div_zoeira z left join esc_div_membros m on m.user_id = z.de
                         where z.para = eu and z.visto_em is null and z.criado_em > now() - interval '14 days'), '[]'::jsonb)
  );
end $$;
grant execute on function public.esc_div_segunda() to authenticated;

-- ✕ viu a tela/aviso da segunda (o aparelho também guarda; isto vale pros outros aparelhos)
create or replace function public.esc_div_visto(p_semana date)
 returns void language sql security definer set search_path to 'public'
as $$ update esc_div_premio set visto_em = now() where semana = p_semana and user_id = auth.uid() and visto_em is null $$;
grant execute on function public.esc_div_visto(date) to authenticated;

-- 🪙 moedas pra carreira: lista o que falta e resgata 1× por semana (a carreira que abrir primeiro leva)
create or replace function public.esc_div_moedas_pendentes()
 returns table(semana date, div int, pos int, mov text, dobro boolean)
 language plpgsql security definer set search_path to 'public'
as $$
begin
  if auth.uid() is null then return; end if;
  perform esc_div_fecha();
  return query select p.semana, p.div::int, p.pos, p.mov, p.dobro from esc_div_premio p
    where p.user_id = auth.uid() and p.premio and p.resgatado_em is null order by p.semana;
end $$;
grant execute on function public.esc_div_moedas_pendentes() to authenticated;

create or replace function public.esc_div_resgata(p_semana date, p_seed bigint)
 returns jsonb language plpgsql security definer set search_path to 'public'
as $$
declare r esc_div_premio;
begin
  update esc_div_premio set resgatado_em = now(), resgatado_seed = p_seed
    where semana = p_semana and user_id = auth.uid() and premio and resgatado_em is null
    returning * into r;
  if r.user_id is null then return null; end if;
  return jsonb_build_object('div', r.div, 'pos', r.pos, 'mov', r.mov, 'dobro', r.dobro);
end $$;
grant execute on function public.esc_div_resgata(date, bigint) to authenticated;

-- 😂 zoeira entre amigos: só amigo aceito, só quem se mexeu na semana (ou o campeão da A), 1 por amigo por semana
create or replace function public.esc_div_zoar(p_para uuid, p_tipo text)
 returns boolean language plpgsql security definer set search_path to 'public'
as $$
declare eu uuid := auth.uid(); s date;
begin
  if eu is null or p_para = eu or p_tipo not in ('zoar', 'parabens', 'respeito') then return false; end if;
  select max(semana) into s from esc_div_hist;
  if s is null or s < (date_trunc('week', now() at time zone 'America/Sao_Paulo'))::date - 7 then return false; end if;
  if not exists (select 1 from esc_amigos_lista() l where l.outro = p_para and l.relacao = 'aceito') then return false; end if;
  if not exists (select 1 from esc_div_hist h where h.semana = s and h.user_id = p_para and (h.mov is not null or (h.div = 1 and h.pos = 1))) then return false; end if;
  insert into esc_div_zoeira (semana, de, para, tipo, frase) values (s, eu, p_para, p_tipo, floor(random() * 8)::smallint)
    on conflict do nothing;
  return found;
end $$;
grant execute on function public.esc_div_zoar(uuid, text) to authenticated;

create or replace function public.esc_div_zoeira_vista()
 returns void language sql security definer set search_path to 'public'
as $$ update esc_div_zoeira set visto_em = now() where para = auth.uid() and visto_em is null $$;
grant execute on function public.esc_div_zoeira_vista() to authenticated;

-- 🏆 taças do perfil: quantas vezes foi campeão de cada série no Ranking (6 = Fila)
create or replace function public.esc_div_tacas(p_uid uuid)
 returns jsonb language sql stable security definer set search_path to 'public'
as $$
  select coalesce(jsonb_object_agg(div, n), '{}'::jsonb) from (
    select case when h.div <= 5 then h.div else 6 end as div, count(*) n from esc_div_hist h
    where h.user_id = p_uid and h.pos = 1 and (h.div <= 5 or h.mov = 'entra') group by 1) x
$$;
grant execute on function public.esc_div_tacas(uuid) to authenticated;

