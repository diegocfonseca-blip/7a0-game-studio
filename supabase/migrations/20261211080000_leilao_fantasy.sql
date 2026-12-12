-- 🔨 LEILÃO FANTASY (11/12, Diego: "até 20 e jogador único… podemos começar a fazer já tudo só p mim e futpoint").
-- Mockup aprovado: scripts/mockups/leilao-fantasy.png. Liga de amigos (até 20), jogadores REAIS da Série A 2027, cada jogador
-- único na liga; leilão às cegas de largada (100 🪙); rodada todo dia às 21h (Brasília); mercado entre rodadas: vende na hora,
-- compra com lance às cegas até 20h50, com Plano B; vaga vazia = o livre mais barato da posição (ninguém joga com buraco).
-- O MUNDO é um só pra todas as ligas: os jogos, pontos e preços de cada dia são calculados UMA vez pela função do servidor
-- `fantasy-rodada` (mesmo motor de src/escalacao/fantasy/motor.ts) e gravados aqui. Cada liga só guarda quem é dono de quem.
-- 🔒 Só as contas de `esc_fantasy_pode()` usam (Diego + Futpoint). Nada daqui entra em sala, Partida Rápida, carreira ou álbum.
-- Tudo preguiçoso (sem cron): quem abre a tela depois das 20h50 dispara o fechamento do mercado e o cálculo da rodada.

create or replace function public.esc_fantasy_pode()
 returns boolean language sql stable security definer set search_path to 'public'
as $$ select exists (select 1 from auth.users u where u.id = auth.uid()
  and lower(u.email) in ('diego.c.fonseca@gmail.com', 'gfpicolo13@gmail.com')) $$;

-- 📅 o dia do Fantasy (o mesmo do motor: dias desde 14/12/2026, calendário de Brasília)
create or replace function public.esc_fantasy_dia(p_ts timestamptz default now())
 returns int language sql stable set search_path to 'public'
as $$ select ((p_ts at time zone 'America/Sao_Paulo')::date - date '2026-12-14')::int $$;
create or replace function public.esc_fantasy_fecha(p_dia int)
 returns timestamptz language sql stable set search_path to 'public'
as $$ select ((date '2026-12-14' + p_dia)::timestamp + time '20:50') at time zone 'America/Sao_Paulo' $$;
create or replace function public.esc_fantasy_inicio(p_dia int)
 returns timestamptz language sql stable set search_path to 'public'
as $$ select ((date '2026-12-14' + p_dia)::timestamp + time '21:00') at time zone 'America/Sao_Paulo' $$;

-- 🃏 o baralho (gerado de docs/fantasy/elenco-*.md por scripts/gera-fantasy.mjs)
create table if not exists public.esc_fantasy_cartas (
  id text primary key, nome text not null, clube text not null, pos text not null check (pos in ('GOL','LAT','ZAG','MEI','ATA')),
  titular boolean not null, fame smallint not null, lo smallint not null, hi smallint not null
);
-- 🌍 o mundo (escrito só pela função do servidor)
create table if not exists public.esc_fantasy_precos (dia int not null, carta text not null, preco int not null, primary key (dia, carta));
create index if not exists esc_fantasy_precos_carta on public.esc_fantasy_precos (carta, dia);
create table if not exists public.esc_fantasy_pontos (dia int not null, carta text not null, pts int not null, ev text[] not null default '{}', primary key (dia, carta));
create table if not exists public.esc_fantasy_rodadas (dia int primary key, jogos jsonb not null, calc_em timestamptz not null default now());

-- 👥 as ligas
create table if not exists public.esc_fantasy_ligas (
  id uuid primary key default gen_random_uuid(), code text unique not null, nome text not null, dono uuid not null,
  senha text, status text not null default 'espera' check (status in ('espera','leilao','rodando','fim')),
  dia_inicio int, rodadas int not null default 7, criado_em timestamptz not null default now()
);
create table if not exists public.esc_fantasy_membros (
  liga uuid not null references public.esc_fantasy_ligas(id) on delete cascade, user_id uuid not null,
  time_nome text not null, formacao text not null default '4-3-3', capitao text, bolso int not null default 100,
  entrou_em timestamptz not null default now(), primary key (liga, user_id)
);
create table if not exists public.esc_fantasy_elenco (
  liga uuid not null references public.esc_fantasy_ligas(id) on delete cascade, carta text not null, user_id uuid not null,
  pago int not null default 0, desde timestamptz not null default now(), primary key (liga, carta)
);
-- ✉️ lances (dia = o dia em que o envelope abre; -1000 = leilão de largada)
create table if not exists public.esc_fantasy_lances (
  liga uuid not null references public.esc_fantasy_ligas(id) on delete cascade, user_id uuid not null, dia int not null,
  carta text not null, valor int not null check (valor > 0), planob text, planob_valor int,
  status text not null default 'aberto' check (status in ('aberto','levou','perdeu','planob','nada')),
  criado_em timestamptz not null default now(), primary key (liga, user_id, dia, carta)
);
-- 🧾 o que entrou em campo por cada um em cada rodada (foto tirada no fechamento do mercado)
create table if not exists public.esc_fantasy_escalacao (
  liga uuid not null references public.esc_fantasy_ligas(id) on delete cascade, user_id uuid not null, dia int not null,
  cartas text[] not null, capitao text, auto text[] not null default '{}', primary key (liga, user_id, dia)
);
create table if not exists public.esc_fantasy_fechados (liga uuid not null, dia int not null, em timestamptz not null default now(), primary key (liga, dia));
alter table public.esc_fantasy_cartas enable row level security;
alter table public.esc_fantasy_precos enable row level security;
alter table public.esc_fantasy_pontos enable row level security;
alter table public.esc_fantasy_rodadas enable row level security;
alter table public.esc_fantasy_ligas enable row level security;
alter table public.esc_fantasy_membros enable row level security;
alter table public.esc_fantasy_elenco enable row level security;
alter table public.esc_fantasy_lances enable row level security;
alter table public.esc_fantasy_escalacao enable row level security;
alter table public.esc_fantasy_fechados enable row level security;

-- preço de uma carta num dia (o último que existir até ele)
create or replace function public.esc_fantasy_preco(p_carta text, p_dia int)
 returns int language sql stable security definer set search_path to 'public'
as $$ select coalesce((select preco from esc_fantasy_precos where carta = p_carta and dia <= p_dia order by dia desc limit 1),
  (select greatest(1, round(((lo + hi) / 2.0 - 52) / 2 * case when titular then 1 else 0.6 end))::int from esc_fantasy_cartas where id = p_carta)) $$;

-- o dia cujo envelope está aberto agora numa liga (largada = -1000) e o dia do preço que vale pra ele
create or replace function public.esc_fantasy_dia_preco(p_dia int)
 returns int language sql stable set search_path to 'public'
as $$ select case when p_dia = -1000 then esc_fantasy_dia() else p_dia end $$;
create or replace function public.esc_fantasy_dia_mercado(p_liga uuid)
 returns int language sql stable security definer set search_path to 'public'
as $$ select case when l.status = 'leilao' then -1000
  when now() < esc_fantasy_fecha(esc_fantasy_dia()) then esc_fantasy_dia() else esc_fantasy_dia() + 1 end
  from esc_fantasy_ligas l where l.id = p_liga $$;

-- 🧩 a escalação de um membro pela formação: os mais caros de cada posição (o resto fica no banco)
create or replace function public.esc_fantasy_onze(p_liga uuid, p_user uuid, p_dia int)
 returns text[] language plpgsql stable security definer set search_path to 'public'
as $$
declare f text; v jsonb; r text[] := '{}';
begin
  select formacao into f from esc_fantasy_membros where liga = p_liga and user_id = p_user;
  v := case f when '4-4-2' then '{"GOL":1,"LAT":2,"ZAG":2,"MEI":4,"ATA":2}' when '4-5-1' then '{"GOL":1,"LAT":2,"ZAG":2,"MEI":5,"ATA":1}'
    when '3-5-2' then '{"GOL":1,"LAT":0,"ZAG":3,"MEI":5,"ATA":2}' when '3-4-3' then '{"GOL":1,"LAT":0,"ZAG":3,"MEI":4,"ATA":3}'
    else '{"GOL":1,"LAT":2,"ZAG":2,"MEI":3,"ATA":3}' end::jsonb;
  select coalesce(array_agg(id), '{}') into r from (
    select c.id, c.pos, row_number() over (partition by c.pos order by esc_fantasy_preco(c.id, p_dia) desc, c.hi desc) n
    from esc_fantasy_elenco e join esc_fantasy_cartas c on c.id = e.carta where e.liga = p_liga and e.user_id = p_user) x
  where n <= (v->>pos)::int;
  return r;
end $$;

-- 🔓 abre os envelopes de um dia numa liga: maior lance leva (empate: quem deu primeiro), quem perdeu vai pro Plano B,
-- e vaga vazia da formação recebe o livre mais barato da posição (cobra se tiver dinheiro; senão, de graça)
create or replace function public.esc_fantasy_resolve(p_liga uuid, p_dia int)
 returns void language plpgsql security definer set search_path to 'public'
as $$
declare l record; m record; v jsonb; falta int; pos text; c record; preco int;
begin
  perform pg_advisory_xact_lock(hashtext('esc_fantasy_resolve_' || p_liga || '_' || p_dia));
  if exists (select 1 from esc_fantasy_fechados where liga = p_liga and dia = p_dia) then return; end if;
  -- 1) cada carta disputada: do maior lance pro menor (empate: quem deu primeiro)
  for l in select x.* from esc_fantasy_lances x where x.liga = p_liga and x.dia = p_dia and x.status = 'aberto'
           order by x.valor desc, x.criado_em loop
    if exists (select 1 from esc_fantasy_lances y where y.liga = p_liga and y.dia = p_dia and y.carta = l.carta and y.status = 'levou') then
      update esc_fantasy_lances set status = 'perdeu' where liga = p_liga and user_id = l.user_id and dia = p_dia and carta = l.carta;
    elsif not exists (select 1 from esc_fantasy_elenco where liga = p_liga and carta = l.carta)
      and (select bolso from esc_fantasy_membros where liga = p_liga and user_id = l.user_id) >= l.valor then
      insert into esc_fantasy_elenco (liga, carta, user_id, pago) values (p_liga, l.carta, l.user_id, l.valor);
      update esc_fantasy_membros set bolso = bolso - l.valor where liga = p_liga and user_id = l.user_id;
      update esc_fantasy_lances set status = 'levou' where liga = p_liga and user_id = l.user_id and dia = p_dia and carta = l.carta;
    else
      update esc_fantasy_lances set status = 'perdeu' where liga = p_liga and user_id = l.user_id and dia = p_dia and carta = l.carta;
    end if;
  end loop;
  -- 2) 🅱️ Plano B de quem perdeu (maior valor primeiro)
  for l in select x.* from esc_fantasy_lances x where x.liga = p_liga and x.dia = p_dia and x.status = 'perdeu' and x.planob is not null
           order by coalesce(x.planob_valor, 0) desc, x.criado_em loop
    if not exists (select 1 from esc_fantasy_elenco where liga = p_liga and carta = l.planob)
      and coalesce(l.planob_valor, 0) >= esc_fantasy_preco(l.planob, esc_fantasy_dia_preco(p_dia))
      and (select bolso from esc_fantasy_membros where liga = p_liga and user_id = l.user_id) >= coalesce(l.planob_valor, 0) then
      insert into esc_fantasy_elenco (liga, carta, user_id, pago) values (p_liga, l.planob, l.user_id, l.planob_valor);
      update esc_fantasy_membros set bolso = bolso - l.planob_valor where liga = p_liga and user_id = l.user_id;
      update esc_fantasy_lances set status = 'planob' where liga = p_liga and user_id = l.user_id and dia = p_dia and carta = l.carta;
    end if;
  end loop;
  -- 3) ninguém joga com buraco: completa a formação com o livre mais barato da posição
  for m in select * from esc_fantasy_membros where liga = p_liga loop
    v := case m.formacao when '4-4-2' then '{"GOL":1,"LAT":2,"ZAG":2,"MEI":4,"ATA":2}' when '4-5-1' then '{"GOL":1,"LAT":2,"ZAG":2,"MEI":5,"ATA":1}'
      when '3-5-2' then '{"GOL":1,"LAT":0,"ZAG":3,"MEI":5,"ATA":2}' when '3-4-3' then '{"GOL":1,"LAT":0,"ZAG":3,"MEI":4,"ATA":3}'
      else '{"GOL":1,"LAT":2,"ZAG":2,"MEI":3,"ATA":3}' end::jsonb;
    for pos in select jsonb_object_keys(v) loop
      falta := (v->>pos)::int - (select count(*) from esc_fantasy_elenco e join esc_fantasy_cartas k on k.id = e.carta
                                 where e.liga = p_liga and e.user_id = m.user_id and k.pos = pos);
      while falta > 0 loop
        select k.* into c from esc_fantasy_cartas k
          where k.pos = pos and not exists (select 1 from esc_fantasy_elenco e where e.liga = p_liga and e.carta = k.id)
          order by esc_fantasy_preco(k.id, esc_fantasy_dia_preco(p_dia)), k.hi desc, k.id limit 1;
        exit when c.id is null;
        preco := esc_fantasy_preco(c.id, esc_fantasy_dia_preco(p_dia));
        if (select bolso from esc_fantasy_membros where liga = p_liga and user_id = m.user_id) < preco then preco := 0; end if;
        insert into esc_fantasy_elenco (liga, carta, user_id, pago) values (p_liga, c.id, m.user_id, preco);
        update esc_fantasy_membros set bolso = bolso - preco where liga = p_liga and user_id = m.user_id;
        insert into esc_fantasy_escalacao (liga, user_id, dia, cartas, auto) values (p_liga, m.user_id, p_dia, '{}', array[c.id])
          on conflict (liga, user_id, dia) do update set auto = esc_fantasy_escalacao.auto || excluded.auto;
        falta := falta - 1;
      end loop;
    end loop;
  end loop;
  update esc_fantasy_lances set status = 'nada' where liga = p_liga and dia = p_dia and status = 'aberto';
  -- 4) a foto do time que entra em campo (largada não tem rodada)
  if p_dia <> -1000 then
    for m in select * from esc_fantasy_membros where liga = p_liga loop
      insert into esc_fantasy_escalacao (liga, user_id, dia, cartas, capitao)
      values (p_liga, m.user_id, p_dia, esc_fantasy_onze(p_liga, m.user_id, p_dia), m.capitao)
      on conflict (liga, user_id, dia) do update set cartas = excluded.cartas, capitao = excluded.capitao;
      update esc_fantasy_escalacao set capitao = null where liga = p_liga and user_id = m.user_id and dia = p_dia and not (capitao = any(cartas));
    end loop;
  end if;
  insert into esc_fantasy_fechados (liga, dia) values (p_liga, p_dia);
end $$;

-- ⏱️ fecha o que já passou da hora (preguiçoso: roda quando alguém abre a tela)
create or replace function public.esc_fantasy_em_dia(p_liga uuid)
 returns void language plpgsql security definer set search_path to 'public'
as $$
declare lg record; d int;
begin
  select * into lg from esc_fantasy_ligas where id = p_liga;
  if lg.status <> 'rodando' or lg.dia_inicio is null then return; end if;
  for d in lg.dia_inicio .. least(lg.dia_inicio + lg.rodadas - 1, esc_fantasy_dia()) loop
    if now() >= esc_fantasy_fecha(d) then perform esc_fantasy_resolve(p_liga, d); end if;
  end loop;
  if now() >= esc_fantasy_inicio(lg.dia_inicio + lg.rodadas - 1) + interval '10 minutes'
     and exists (select 1 from esc_fantasy_rodadas where dia = lg.dia_inicio + lg.rodadas - 1) then
    update esc_fantasy_ligas set status = 'fim' where id = p_liga;
  end if;
end $$;

-- ── portas da tela ──────────────────────────────────────────────────────────────────────────────────────────
create or replace function public.esc_fantasy_criar(p_nome text, p_time text, p_senha text default null)
 returns jsonb language plpgsql security definer set search_path to 'public'
as $$
declare cod text; id uuid;
begin
  if not esc_fantasy_pode() then return jsonb_build_object('erro', 'trava'); end if;
  loop
    cod := upper(substr(md5(random()::text), 1, 6));
    exit when not exists (select 1 from esc_fantasy_ligas where code = cod);
  end loop;
  insert into esc_fantasy_ligas (code, nome, dono, senha) values (cod, left(coalesce(nullif(trim(p_nome), ''), 'Leilão Fantasy'), 40), auth.uid(), nullif(trim(p_senha), ''))
    returning esc_fantasy_ligas.id into id;
  insert into esc_fantasy_membros (liga, user_id, time_nome) values (id, auth.uid(), left(coalesce(nullif(trim(p_time), ''), 'Meu time'), 30));
  return jsonb_build_object('ok', true, 'id', id, 'code', cod);
end $$;

create or replace function public.esc_fantasy_entrar(p_code text, p_time text, p_senha text default null)
 returns jsonb language plpgsql security definer set search_path to 'public'
as $$
declare lg record;
begin
  if not esc_fantasy_pode() then return jsonb_build_object('erro', 'trava'); end if;
  select * into lg from esc_fantasy_ligas where code = upper(trim(p_code));
  if lg.id is null then return jsonb_build_object('erro', 'nao_existe'); end if;
  if exists (select 1 from esc_fantasy_membros where liga = lg.id and user_id = auth.uid()) then return jsonb_build_object('ok', true, 'id', lg.id); end if;
  if lg.status <> 'espera' then return jsonb_build_object('erro', 'comecou'); end if;
  if lg.senha is not null and lg.senha <> coalesce(p_senha, '') then return jsonb_build_object('erro', 'senha'); end if;
  if (select count(*) from esc_fantasy_membros where liga = lg.id) >= 20 then return jsonb_build_object('erro', 'cheia'); end if;
  insert into esc_fantasy_membros (liga, user_id, time_nome) values (lg.id, auth.uid(), left(coalesce(nullif(trim(p_time), ''), 'Meu time'), 30));
  return jsonb_build_object('ok', true, 'id', lg.id);
end $$;

create or replace function public.esc_fantasy_minhas()
 returns jsonb language sql stable security definer set search_path to 'public'
as $$ select coalesce(jsonb_agg(jsonb_build_object('id', l.id, 'code', l.code, 'nome', l.nome, 'status', l.status,
   'dono', l.dono = auth.uid(), 'membros', (select count(*) from esc_fantasy_membros x where x.liga = l.id)) order by l.criado_em desc), '[]')
  from esc_fantasy_ligas l join esc_fantasy_membros m on m.liga = l.id and m.user_id = auth.uid() $$;

-- 🔨 o dono abre o leilão de largada (precisa de 2+)
create or replace function public.esc_fantasy_comecar(p_liga uuid)
 returns jsonb language plpgsql security definer set search_path to 'public'
as $$
begin
  if not exists (select 1 from esc_fantasy_ligas where id = p_liga and dono = auth.uid() and status = 'espera') then return jsonb_build_object('erro', 'dono'); end if;
  if (select count(*) from esc_fantasy_membros where liga = p_liga) < 2 then return jsonb_build_object('erro', 'poucos'); end if;
  update esc_fantasy_ligas set status = 'leilao' where id = p_liga;
  return jsonb_build_object('ok', true);
end $$;

-- 🔓 o dono abre os envelopes da largada; a 1ª rodada é a das 21h de hoje (se ainda não deu 20h50) ou a de amanhã
create or replace function public.esc_fantasy_revelar(p_liga uuid)
 returns jsonb language plpgsql security definer set search_path to 'public'
as $$
declare d int;
begin
  if not exists (select 1 from esc_fantasy_ligas where id = p_liga and dono = auth.uid() and status = 'leilao') then return jsonb_build_object('erro', 'dono'); end if;
  perform esc_fantasy_resolve(p_liga, -1000);
  d := case when now() < esc_fantasy_fecha(esc_fantasy_dia()) then esc_fantasy_dia() else esc_fantasy_dia() + 1 end;
  update esc_fantasy_ligas set status = 'rodando', dia_inicio = d where id = p_liga;
  return jsonb_build_object('ok', true, 'dia', d);
end $$;

-- ✉️ dar/trocar um lance (às cegas). Regras: mínimo = preço do dia · soma dos lances ≤ bolso · lances ≤ vagas
create or replace function public.esc_fantasy_lance(p_liga uuid, p_carta text, p_valor int, p_planob text default null, p_planob_valor int default null)
 returns jsonb language plpgsql security definer set search_path to 'public'
as $$
declare d int; m record; vagas int; soma int; pos text;
begin
  select * into m from esc_fantasy_membros where liga = p_liga and user_id = auth.uid();
  if m.user_id is null then return jsonb_build_object('erro', 'membro'); end if;
  if (select status from esc_fantasy_ligas where id = p_liga) not in ('leilao', 'rodando') then return jsonb_build_object('erro', 'fechado'); end if;
  d := esc_fantasy_dia_mercado(p_liga);
  select k.pos into pos from esc_fantasy_cartas k where k.id = p_carta;
  if pos is null then return jsonb_build_object('erro', 'carta'); end if;
  if exists (select 1 from esc_fantasy_elenco where liga = p_liga and carta = p_carta) then return jsonb_build_object('erro', 'tem_dono'); end if;
  if p_valor < esc_fantasy_preco(p_carta, esc_fantasy_dia_preco(d)) then return jsonb_build_object('erro', 'minimo', 'preco', esc_fantasy_preco(p_carta, esc_fantasy_dia_preco(d))); end if;
  if p_planob is not null and ((select k.pos from esc_fantasy_cartas k where k.id = p_planob) is distinct from pos or p_planob = p_carta) then
    return jsonb_build_object('erro', 'planob_pos'); end if;
  vagas := 11 - (select count(*) from esc_fantasy_elenco where liga = p_liga and user_id = auth.uid());
  if not exists (select 1 from esc_fantasy_lances where liga = p_liga and user_id = auth.uid() and dia = d and carta = p_carta)
     and (select count(*) from esc_fantasy_lances where liga = p_liga and user_id = auth.uid() and dia = d and status = 'aberto') >= vagas then
    return jsonb_build_object('erro', 'vagas'); end if;
  soma := coalesce((select sum(valor) from esc_fantasy_lances where liga = p_liga and user_id = auth.uid() and dia = d and status = 'aberto' and carta <> p_carta), 0);
  if soma + p_valor > m.bolso then return jsonb_build_object('erro', 'bolso'); end if;
  insert into esc_fantasy_lances (liga, user_id, dia, carta, valor, planob, planob_valor)
  values (p_liga, auth.uid(), d, p_carta, p_valor, p_planob, case when p_planob is null then null else greatest(coalesce(p_planob_valor, 1), esc_fantasy_preco(p_planob, esc_fantasy_dia_preco(d))) end)
  on conflict (liga, user_id, dia, carta) do update set valor = excluded.valor, planob = excluded.planob, planob_valor = excluded.planob_valor, criado_em = now();
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.esc_fantasy_tira_lance(p_liga uuid, p_carta text)
 returns void language sql security definer set search_path to 'public'
as $$ update esc_fantasy_lances set status = 'nada' where liga = p_liga and user_id = auth.uid() and dia = esc_fantasy_dia_mercado(p_liga)
  and carta = p_carta and status = 'aberto' $$;

-- 💸 vender na hora, pelo preço do dia (só com o mercado aberto)
create or replace function public.esc_fantasy_vender(p_liga uuid, p_carta text)
 returns jsonb language plpgsql security definer set search_path to 'public'
as $$
declare d int; p int;
begin
  if (select status from esc_fantasy_ligas where id = p_liga) <> 'rodando' then return jsonb_build_object('erro', 'fechado'); end if;
  d := esc_fantasy_dia_mercado(p_liga);
  if not exists (select 1 from esc_fantasy_elenco where liga = p_liga and carta = p_carta and user_id = auth.uid()) then return jsonb_build_object('erro', 'nao_e_seu'); end if;
  p := esc_fantasy_preco(p_carta, esc_fantasy_dia_preco(d));
  delete from esc_fantasy_elenco where liga = p_liga and carta = p_carta and user_id = auth.uid();
  update esc_fantasy_membros set bolso = bolso + p where liga = p_liga and user_id = auth.uid();
  return jsonb_build_object('ok', true, 'valor', p);
end $$;

create or replace function public.esc_fantasy_escalar(p_liga uuid, p_formacao text, p_capitao text)
 returns void language sql security definer set search_path to 'public'
as $$ update esc_fantasy_membros set formacao = case when p_formacao in ('4-3-3','4-4-2','4-5-1','3-5-2','3-4-3') then p_formacao else formacao end,
  capitao = p_capitao where liga = p_liga and user_id = auth.uid() $$;

-- 📺 tudo que a tela da liga precisa (sem spoiler: rodada só conta depois das 21h10)
create or replace function public.esc_fantasy_painel(p_liga uuid)
 returns jsonb language plpgsql security definer set search_path to 'public'
as $$
declare lg record; d int; dm int; r jsonb;
begin
  if not exists (select 1 from esc_fantasy_membros where liga = p_liga and user_id = auth.uid()) then return jsonb_build_object('erro', 'membro'); end if;
  perform esc_fantasy_em_dia(p_liga);
  select * into lg from esc_fantasy_ligas where id = p_liga;
  d := esc_fantasy_dia(); dm := esc_fantasy_dia_mercado(p_liga);
  with feitas as (
    select x.dia from generate_series(coalesce(lg.dia_inicio, 0), coalesce(lg.dia_inicio + lg.rodadas - 1, -1)) x(dia)
    where now() >= esc_fantasy_inicio(x.dia) + interval '10 minutes' and exists (select 1 from esc_fantasy_rodadas r where r.dia = x.dia)
  ), pts as (
    select e.user_id, e.dia, sum(coalesce(p.pts, 0) * case when c = e.capitao then 2 else 1 end)::int pts
    from esc_fantasy_escalacao e join feitas f on f.dia = e.dia cross join unnest(e.cartas) c
    left join esc_fantasy_pontos p on p.dia = e.dia and p.carta = c where e.liga = p_liga group by 1, 2
  )
  select jsonb_build_object(
    'liga', jsonb_build_object('id', lg.id, 'code', lg.code, 'nome', lg.nome, 'status', lg.status, 'dono', lg.dono = auth.uid(),
       'dia_inicio', lg.dia_inicio, 'rodadas', lg.rodadas),
    'agora', jsonb_build_object('dia', d, 'dia_mercado', dm, 'fecha', esc_fantasy_fecha(esc_fantasy_dia_preco(dm)), 'inicio', esc_fantasy_inicio(esc_fantasy_dia_preco(dm))),
    'feitas', (select coalesce(jsonb_agg(dia order by dia), '[]') from feitas),
    'membros', (select coalesce(jsonb_agg(jsonb_build_object('uid', m.user_id, 'time', m.time_nome, 'eu', m.user_id = auth.uid(),
        'total', coalesce((select sum(pts) from pts where pts.user_id = m.user_id), 0),
        'ultima', (select pts from pts where pts.user_id = m.user_id order by dia desc limit 1),
        'qtd', (select count(*) from esc_fantasy_elenco e where e.liga = p_liga and e.user_id = m.user_id))
        order by coalesce((select sum(pts) from pts where pts.user_id = m.user_id), 0) desc, m.entrou_em), '[]') from esc_fantasy_membros m where m.liga = p_liga),
    'eu', (select jsonb_build_object('bolso', m.bolso, 'formacao', m.formacao, 'capitao', m.capitao) from esc_fantasy_membros m where m.liga = p_liga and m.user_id = auth.uid()),
    'elenco', (select coalesce(jsonb_agg(jsonb_build_object('id', k.id, 'nome', k.nome, 'clube', k.clube, 'pos', k.pos, 'titular', k.titular,
        'preco', esc_fantasy_preco(k.id, esc_fantasy_dia_preco(dm)), 'antes', esc_fantasy_preco(k.id, esc_fantasy_dia_preco(dm) - 1), 'pago', e.pago)), '[]')
        from esc_fantasy_elenco e join esc_fantasy_cartas k on k.id = e.carta where e.liga = p_liga and e.user_id = auth.uid()),
    'lances', (select coalesce(jsonb_agg(jsonb_build_object('carta', x.carta, 'nome', k.nome, 'pos', k.pos, 'clube', k.clube, 'valor', x.valor,
        'planob', x.planob, 'planob_nome', (select nome from esc_fantasy_cartas where id = x.planob), 'planob_valor', x.planob_valor)), '[]')
        from esc_fantasy_lances x join esc_fantasy_cartas k on k.id = x.carta where x.liga = p_liga and x.user_id = auth.uid() and x.dia = dm and x.status = 'aberto'),
    -- ✉️ a última revelação: todos os envelopes do último dia fechado (quem deu quanto em cada carta disputada)
    'revelacao', (select jsonb_build_object('dia', f.dia, 'cartas', coalesce((select jsonb_agg(jsonb_build_object('carta', k.id, 'nome', k.nome, 'pos', k.pos,
         'lances', (select jsonb_agg(jsonb_build_object('time', mm.time_nome, 'eu', y.user_id = auth.uid(), 'valor', y.valor, 'status', y.status,
                      'planob_nome', (select nome from esc_fantasy_cartas where id = y.planob)) order by y.valor desc)
                    from esc_fantasy_lances y join esc_fantasy_membros mm on mm.liga = y.liga and mm.user_id = y.user_id
                    where y.liga = p_liga and y.dia = f.dia and y.carta = k.id and y.status <> 'nada')))
         from esc_fantasy_cartas k where k.id in (select carta from esc_fantasy_lances z where z.liga = p_liga and z.dia = f.dia and z.status <> 'nada')), '[]'),
         'auto', (select auto from esc_fantasy_escalacao where liga = p_liga and user_id = auth.uid() and dia = f.dia))
        from esc_fantasy_fechados f where f.liga = p_liga order by f.dia desc limit 1)
  ) into r;
  return r;
end $$;

-- 🏷️ os livres (de uma posição, ou todos com p_pos nulo), com preço e o que fizeram na última rodada já mostrada
create or replace function public.esc_fantasy_livres(p_liga uuid, p_pos text)
 returns jsonb language plpgsql stable security definer set search_path to 'public'
as $$
declare dm int; ult int;
begin
  if not exists (select 1 from esc_fantasy_membros where liga = p_liga and user_id = auth.uid()) then return '[]'; end if;
  dm := esc_fantasy_dia_mercado(p_liga);
  select max(dia) into ult from esc_fantasy_rodadas where now() >= esc_fantasy_inicio(dia) + interval '10 minutes';
  return (select coalesce(jsonb_agg(jsonb_build_object('id', k.id, 'nome', k.nome, 'clube', k.clube, 'pos', k.pos, 'titular', k.titular,
      'preco', esc_fantasy_preco(k.id, esc_fantasy_dia_preco(dm)), 'ult', (select pts from esc_fantasy_pontos p where p.dia = ult and p.carta = k.id))
      order by k.nome), '[]')
    from esc_fantasy_cartas k where (p_pos is null or k.pos = p_pos) and not exists (select 1 from esc_fantasy_elenco e where e.liga = p_liga and e.carta = k.id));
end $$;

-- 📺 a rodada de um dia (jogos + pontos) e as escalações da liga, pra tela ao vivo
create or replace function public.esc_fantasy_aovivo(p_liga uuid, p_dia int)
 returns jsonb language plpgsql stable security definer set search_path to 'public'
as $$
begin
  if not exists (select 1 from esc_fantasy_membros where liga = p_liga and user_id = auth.uid()) then return null; end if;
  if now() < esc_fantasy_inicio(p_dia) then return jsonb_build_object('cedo', true); end if;
  return jsonb_build_object(
    'jogos', (select jogos from esc_fantasy_rodadas where dia = p_dia),
    'times', (select coalesce(jsonb_agg(jsonb_build_object('uid', e.user_id, 'time', m.time_nome, 'eu', e.user_id = auth.uid(), 'cartas', e.cartas, 'capitao', e.capitao)), '[]')
              from esc_fantasy_escalacao e join esc_fantasy_membros m on m.liga = e.liga and m.user_id = e.user_id where e.liga = p_liga and e.dia = p_dia),
    'nomes', (select coalesce(jsonb_object_agg(k.id, jsonb_build_object('n', k.nome, 'c', k.clube, 'p', k.pos)), '{}') from esc_fantasy_cartas k
              where k.id in (select unnest(e.cartas) from esc_fantasy_escalacao e where e.liga = p_liga and e.dia = p_dia)));
end $$;

-- 🌍 a rodada do dia já foi calculada? (a tela chama a função do servidor quando não)
create or replace function public.esc_fantasy_falta_calcular()
 returns int language sql stable security definer set search_path to 'public'
as $$ select case when now() >= esc_fantasy_fecha(esc_fantasy_dia()) and not exists (select 1 from esc_fantasy_rodadas where dia = esc_fantasy_dia())
  then esc_fantasy_dia() end $$;

grant execute on function public.esc_fantasy_pode(), public.esc_fantasy_criar(text, text, text), public.esc_fantasy_entrar(text, text, text),
  public.esc_fantasy_minhas(), public.esc_fantasy_comecar(uuid), public.esc_fantasy_revelar(uuid), public.esc_fantasy_lance(uuid, text, int, text, int),
  public.esc_fantasy_tira_lance(uuid, text), public.esc_fantasy_vender(uuid, text), public.esc_fantasy_escalar(uuid, text, text),
  public.esc_fantasy_painel(uuid), public.esc_fantasy_livres(uuid, text), public.esc_fantasy_aovivo(uuid, int), public.esc_fantasy_falta_calcular() to authenticated;
