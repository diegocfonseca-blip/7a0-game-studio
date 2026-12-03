-- 03/12/2026, Diego: só Completo vira Lenda; preço novo não altera contratos.
-- CREATE OR REPLACE mantém ACLs. Nenhum UPDATE/DELETE de conta ou assinatura.
create temporary table _lenda_direitos_antes on commit drop as
select e.email, public.esc_direitos_de(e.email) as direitos from (
  select email from public.esc_assinatura_mensal union select email from public.user_colors
  union select email from public.esc_compras_batismo
) e;
create temporary table _lenda_contratos_antes on commit drop as
select 'mensal' as tipo, to_jsonb(t) as linha from public.esc_assinatura_mensal t
union all select 'batismo',to_jsonb(t) from public.esc_compras_batismo t
union all select 'cor',to_jsonb(t) from public.user_colors t;
create temporary table _lenda_acl_antes on commit drop as
select oid,proacl from pg_proc where pronamespace='public'::regnamespace
and proname in ('esc_direitos_de','esc_vendria_aplica','esc_mp_criar_pedido','esc_pedir_presente');
CREATE OR REPLACE FUNCTION public.esc_direitos_de(p_email text)
 RETURNS jsonb
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  with e as (select lower(trim(coalesce(p_email, ''))) as email),
  x as (
    select
      coalesce((select c.tier from user_colors c, e where lower(c.email) = e.email limit 1),
               (select l.tier from esc_legado_codigo l, e where l.email = e.email)) as tier_legado,
      exists (select 1 from user_colors c, e where lower(c.email) = e.email and c.manual) as manual_col,
      exists (select 1 from esc_fundadores f, e where lower(f.email) = e.email) as fundador,
      exists (select 1 from esc_socios s, e where lower(s.email) = e.email and coalesce(s.valido_ate, current_date) >= current_date) as socio_ativo,
      exists (select 1 from esc_socios s, e where lower(s.email) = e.email and s.origem = 'batismo' and coalesce(s.valido_ate, current_date) >= current_date) as batismo_antigo,
      exists (select 1 from esc_craque_antigo k, e where k.email = e.email) as craque_antigo,
      (select b.plano from esc_compras_batismo b, e where b.email = e.email) as batismo_plano,
      (select a.valido_ate from esc_assinaturas a, e where a.email = e.email) as craque_ate,
      (select a.cancelada_em from esc_assinaturas a, e where a.email = e.email) as craque_cancelada_em,
      (select m.plano from esc_assinatura_mensal m, e where m.email = e.email and m.conta_ok and m.valido_ate > now()) as mensal_plano,
      (select m.valido_ate from esc_assinatura_mensal m, e where m.email = e.email and m.conta_ok) as mensal_ate,
      (select m.cancelada_em from esc_assinatura_mensal m, e where m.email = e.email and m.conta_ok) as mensal_cancelada_em,
      (select max(p.pago_em) + interval '24 hours' from esc_mp_pedidos p, e where lower(p.email) = e.email and p.produto = 'manual_24h' and p.status in ('pago', 'liberado')) as manual24_ate
  ),
  y as (
    select x.*,
      (craque_ate is not null and craque_ate > now()) as craque_ativo,
      (batismo_plano is not null or batismo_antigo) as batismo,
      (mensal_plano is not null) as mensal_ativo,
      coalesce(manual24_ate > now(), false) as manual24_ativo
    from x
  )
  select jsonb_build_object(
    'tier_legado', tier_legado,
    'fundador', fundador,
    'socio_ativo', socio_ativo,
    'batismo', batismo,
    'batismo_plano', coalesce(batismo_plano, case when batismo_antigo then 'antigo' end),
    'plus', coalesce(batismo_plano = 'plus', false),
    'craque_ativo', craque_ativo,
    'craque_ate', craque_ate,
    'craque_cancelada', craque_cancelada_em is not null,
    'mensal_plano', mensal_plano,
    'mensal_ate', mensal_ate,
    'mensal_cancelada', mensal_cancelada_em is not null,
    'manual24_ate', case when manual24_ativo then manual24_ate end,
    'tier', case when craque_ativo or batismo or mensal_plano = 'craque_completo' then 'ouro' when mensal_ativo and coalesce(tier_legado, '') <> 'ouro' then 'prata' else tier_legado end,
    'manual', manual_col or craque_ativo or batismo or coalesce(tier_legado in ('prata','ouro'), false) or coalesce(mensal_plano = 'craque_completo', false) or manual24_ativo,
    'salas_pagas', craque_ativo or batismo or fundador or socio_ativo or coalesce(tier_legado = 'ouro', false) or (coalesce(tier_legado = 'prata', false) and craque_antigo) or mensal_ativo,
    'pago', craque_ativo or batismo_plano is not null or fundador or socio_ativo or coalesce(tier_legado in ('prata','ouro'), false) or mensal_ativo
  )
  from y
$function$
;

CREATE OR REPLACE FUNCTION public.esc_mp_criar_pedido(p_email text, p_produto text)
 RETURNS TABLE(pedido_id uuid, valor numeric)
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare v numeric; e text := lower(trim(p_email));
begin
  if not exists (select 1 from auth.users u where lower(u.email) = e) then raise exception 'SEM_CONTA'; end if;
  -- Apenas novos pedidos. Pagamentos antigos e resgates continuam válidos.
  if p_produto = 'lenda' then raise exception 'OFERTA_ENCERRADA_LENDA_MENSAL'; end if;

  v := public.esc_mp_preco(e, p_produto);
  if v is null then raise exception 'JA_TEM_OU_INVALIDO'; end if;
  return query insert into public.esc_mp_pedidos (email, produto, valor) values (e, p_produto, v) returning id, esc_mp_pedidos.valor;
end $function$
;

CREATE OR REPLACE FUNCTION public.esc_mp_criar_pedido(p_email text, p_produto text, p_telefone text)
 RETURNS TABLE(pedido_id uuid, valor numeric)
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare v numeric; e text := lower(trim(p_email)); tel text := nullif(regexp_replace(coalesce(p_telefone, ''), '\D', '', 'g'), '');
begin
  if not exists (select 1 from auth.users u where lower(u.email) = e) then raise exception 'SEM_CONTA'; end if;
  -- Apenas novos pedidos. Pagamentos antigos e resgates continuam válidos.
  if p_produto = 'lenda' then raise exception 'OFERTA_ENCERRADA_LENDA_MENSAL'; end if;

  v := public.esc_mp_preco(e, p_produto);
  if v is null then raise exception 'JA_TEM_OU_INVALIDO'; end if;
  if tel is not null and (length(tel) < 10 or length(tel) > 13) then tel := null; end if;
  return query insert into public.esc_mp_pedidos (email, produto, valor, telefone) values (e, p_produto, v, tel) returning id, esc_mp_pedidos.valor;
end $function$
;

CREATE OR REPLACE FUNCTION public.esc_mp_criar_pedido(p_email text, p_produto text, p_telefone text, p_ref text)
 RETURNS TABLE(pedido_id uuid, valor numeric)
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare v numeric; e text := lower(trim(p_email)); tel text := nullif(regexp_replace(coalesce(p_telefone, ''), '\D', '', 'g'), ''); pct int;
begin
  if not exists (select 1 from auth.users u where lower(u.email) = e) then raise exception 'SEM_CONTA'; end if;
  -- Apenas novos pedidos. Pagamentos antigos e resgates continuam válidos.
  if p_produto = 'lenda' then raise exception 'OFERTA_ENCERRADA_LENDA_MENSAL'; end if;
  if p_produto = 'presente' and exists (
    select 1 from public.esc_presentes g
    where g.id = case when coalesce(p_ref, '') ~ '^(d-)?[0-9]{1,12}$' then replace(p_ref, 'd-', '')::bigint end
      and g.de_email = e and g.plano = 'lenda'
  ) then raise exception 'OFERTA_ENCERRADA_LENDA_MENSAL'; end if;

  if p_produto in ('batismo', 'fundador') and coalesce(p_ref, '') ~ '^cupom-[A-Za-z0-9]{2,30}$' then
    v := public.esc_mp_preco(e, p_produto);
    select c.desconto_pct into pct from public.esc_cupom_validar(substring(p_ref from 7), 'batismo') c;
    if v is null or pct is null then raise exception 'JA_TEM_OU_INVALIDO'; end if;
    v := round(v * (100 - pct) / 100.0, 2);
  else
    v := public.esc_mp_preco_ref(e, p_produto, p_ref);
  end if;
  if v is null then raise exception 'JA_TEM_OU_INVALIDO'; end if;
  if tel is not null and (length(tel) < 10 or length(tel) > 13) then tel := null; end if;
  return query insert into public.esc_mp_pedidos (email, produto, valor, telefone, ref) values (e, p_produto, v, tel, nullif(p_ref, '')) returning id, esc_mp_pedidos.valor;
end $function$
;

CREATE OR REPLACE FUNCTION public.esc_vendria_aplica(p_ev jsonb)
 RETURNS text
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare s jsonb := p_ev->'data'->'subscription'; it jsonb := p_ev->'data'->'items'->0;
  v_email text; v_cent int; v_plano text; v_ate timestamptz; v_cancel timestamptz; v_conta boolean;
begin
  if coalesce(auth.role(), '') <> 'service_role' then raise exception 'SO_SERVIDOR'; end if;
  if s is null then return 'sem_assinatura'; end if;
  v_email := lower(trim(coalesce(s->'customer'->>'email', '')));
  if v_email = '' then return 'sem_email'; end if;
  v_cent := coalesce((it->'values'->'subtotal'->>'amountInCents')::int, (it->'values'->'total'->>'amountInCents')::int,
                     (s->'billing'->'values'->'subtotal'->>'amountInCents')::int, (s->'billing'->'values'->'total'->>'amountInCents')::int, 0);
  v_plano := case v_cent when 990 then 'craque_salas' when 1189 then 'craque_salas' when 1490 then 'craque_completo' when 1689 then 'craque_completo' when 495 then 'craque_salas' when 694 then 'craque_salas' when 745 then 'craque_completo' when 944 then 'craque_completo' when 1690 then 'craque_completo' when 1889 then 'craque_completo' when 845 then 'craque_completo' when 1044 then 'craque_completo' end;
  if v_plano is null then return 'produto_desconhecido:' || v_cent; end if;
  v_ate := coalesce((s->>'accessEndsAt')::timestamptz, (s->'currentPeriod'->>'end')::timestamptz);
  if v_ate is null then return 'sem_prazo'; end if;
  v_cancel := (s->>'cancelledAt')::timestamptz;
  v_conta := exists (select 1 from auth.users u where lower(u.email) = v_email);
  insert into esc_assinatura_mensal (email, plano, valido_ate, cancelada_em, vendria_sub, conta_ok)
    values (v_email, v_plano, v_ate, v_cancel, s->>'id', v_conta)
  on conflict (email) do update set
    plano = excluded.plano,
    valido_ate = greatest(esc_assinatura_mensal.valido_ate, excluded.valido_ate),
    cancelada_em = excluded.cancelada_em,
    vendria_sub = excluded.vendria_sub,
    conta_ok = esc_assinatura_mensal.conta_ok or excluded.conta_ok,
    atualizado_em = now();
  return case when v_conta then 'ok' else 'sem_conta' end;
end $function$
;

CREATE OR REPLACE FUNCTION public.esc_pedir_presente(p_para text, p_plano text, p_recado text, p_de_nome text)
 RETURNS bigint
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare v_de text := lower(coalesce(auth.jwt()->>'email','')); v_para text := lower(trim(coalesce(p_para,''))); v_id bigint;
  v_alvo int := case p_plano when 'craque' then 1 when 'lenda' then 2 when 'batismo' then 3 when 'fundador' then 4 else 0 end;
begin
  if v_de = '' then raise exception 'SEM_LOGIN'; end if;
  if p_plano = 'lenda' then raise exception 'OFERTA_ENCERRADA_LENDA_MENSAL'; end if;
  if v_alvo = 0 then raise exception 'PLANO_INVALIDO'; end if;
  if v_para !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' then raise exception 'EMAIL_INVALIDO'; end if;
  if v_para = v_de then raise exception 'PRA_SI_MESMO'; end if;
  if not exists (select 1 from auth.users u where lower(u.email) = v_para) then raise exception 'SEM_CONTA'; end if;
  if public.esc_plano_rank(v_para) >= v_alvo then raise exception 'JA_TEM'; end if;
  if (select count(*) from esc_presentes where de_email = v_de and status = 'pedido') >= 5 then raise exception 'MUITOS_PEDIDOS'; end if;
  insert into esc_presentes(de_email, de_nome, para_email, plano, recado)
    values (v_de, left(nullif(trim(p_de_nome),''), 40), v_para, p_plano, left(nullif(trim(p_recado),''), 140))
    returning id into v_id;
  return v_id;
end $function$
;

-- Provas transacionais: qualquer divergência aborta o pacote inteiro.
do $test$
begin
 if exists (
  select 1 from _lenda_direitos_antes b
  where public.esc_direitos_de(b.email) is distinct from
    case when b.direitos->>'mensal_plano' = 'craque_completo'
    then jsonb_set(b.direitos,'{tier}','"ouro"'::jsonb) else b.direitos end
 ) then raise exception 'REGRESSAO_DIREITOS'; end if;
 if exists (select 1 from _lenda_acl_antes a join pg_proc p on p.oid=a.oid where a.proacl is distinct from p.proacl)
 then raise exception 'REGRESSAO_ACL'; end if;
 if exists (
 (select * from _lenda_contratos_antes except all
  (select 'mensal',to_jsonb(t) from public.esc_assinatura_mensal t
   union all select 'batismo',to_jsonb(t) from public.esc_compras_batismo t
   union all select 'cor',to_jsonb(t) from public.user_colors t))
 union all
 ((select 'mensal',to_jsonb(t) from public.esc_assinatura_mensal t
   union all select 'batismo',to_jsonb(t) from public.esc_compras_batismo t
   union all select 'cor',to_jsonb(t) from public.user_colors t)
 except all select * from _lenda_contratos_antes)
 ) then raise exception 'REGRESSAO_CONTRATOS'; end if;
end $test$;
