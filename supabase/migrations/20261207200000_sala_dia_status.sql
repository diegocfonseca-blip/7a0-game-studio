-- 07/12/2026, Diego: avisar o limite da sala do dia ANTES de a pessoa montar a sala inteira.
-- Só LEITURA: a mesma régua do gatilho esc_sala_por_dia (plano com salas pagas libera; sala do dia já usada e sem sala extra = usada).
-- Quem continua decidindo de verdade é o gatilho; isto só avisa. Não grava nada.
create or replace function public.esc_sala_dia_status()
returns jsonb
language sql
stable
security definer
set search_path to 'public'
as $function$
  with me as (select u.id, lower(u.email) as email from auth.users u where u.id = auth.uid())
  select case when not exists (select 1 from me) then jsonb_build_object('usada', false)
  else jsonb_build_object('usada',
    not coalesce((public.esc_direitos_de((select email from me))->>'salas_pagas')::boolean, false)
    and exists (select 1 from public.esc_salas_dia d where d.user_id = (select id from me) and d.dia = (now() at time zone 'America/Sao_Paulo')::date)
    and not exists (select 1 from public.esc_salas_extras x where x.email = (select email from me) and x.saldo > 0))
  end
$function$;
grant execute on function public.esc_sala_dia_status() to authenticated;
