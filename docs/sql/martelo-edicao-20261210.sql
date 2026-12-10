-- 📰 O MARTELO · edição de segunda (10/12) — APLICADO no banco em 10/12.
-- Lê o fechamento do ranking por divisões (esc_div_hist, a última segunda fechada): campeões (1º de A–Várzea),
-- todos que subiram (sobe + entra da Fila) e todos que caíram (cai + sai da Várzea), e a linha do próprio usuário.
-- Sem nenhuma segunda fechada ainda: PRÉVIA a partir do esc_div_cache (a classificação da semana em andamento).
-- Só leitura. Reverter: deixar a função (ninguém fora do teste chama) ou voltar a aba pro Tuiter no código.
create or replace function public.esc_martelo_edicao()
returns jsonb language plpgsql stable security definer set search_path to 'public' as $function$
declare s date; previa boolean := false; r jsonb; meu uuid := auth.uid();
begin
  if meu is null then return jsonb_build_object('erro','sem_login'); end if;
  select max(semana) into s from esc_div_hist;
  if s is null then
    previa := true;
    with c as (select user_id, div, pos, pts, t, nome, time_nome,
        case when div between 2 and 5 and pos <= 4 then 'sobe' when div between 1 and 4 and pos > 16 then 'cai'
          when div = 5 and pos > 20 - (select least(4, count(*)) from esc_div_cache where div = 6 and pos <= 4 and pts > 0) then 'sai'
          when div = 6 then 'entra' end as mov
      from esc_div_cache where div <= 5 or (div = 6 and pos <= 4 and pts > 0))
    select jsonb_build_object('previa', true, 'semana', (date_trunc('week', now() at time zone 'America/Sao_Paulo'))::date,
      'campeoes', coalesce((select jsonb_agg(jsonb_build_object('div',div,'uid',user_id,'nome',nome,'time',time_nome,'pts',pts,'t',t) order by div) from c where pos = 1 and div <= 5), '[]'),
      'subiram', coalesce((select jsonb_agg(jsonb_build_object('div',div,'pos',pos,'uid',user_id,'nome',nome,'time',time_nome,'pts',pts,'mov',mov) order by div,pos) from c where mov in ('sobe','entra')), '[]'),
      'cairam', coalesce((select jsonb_agg(jsonb_build_object('div',div,'pos',pos,'uid',user_id,'nome',nome,'time',time_nome,'pts',pts,'mov',mov) order by div,pos) from c where mov in ('cai','sai')), '[]'),
      'eu', (select jsonb_build_object('div',div,'pos',pos,'pts',pts,'t',t,'mov',mov,'time',time_nome) from c where user_id = meu and div <= 5),
      'euFila', (select jsonb_build_object('pos',pos,'pts',pts,'t',t) from esc_div_cache where user_id = meu and div = 6))
    into r;
    return r;
  end if;
  select jsonb_build_object('previa', false, 'semana', s,
    'campeoes', coalesce((select jsonb_agg(jsonb_build_object('div',div,'uid',user_id,'nome',nome,'time',time_nome,'pts',pts,'t',t) order by div) from esc_div_hist where semana = s and pos = 1 and div <= 5), '[]'),
    'subiram', coalesce((select jsonb_agg(jsonb_build_object('div',div,'pos',pos,'uid',user_id,'nome',nome,'time',time_nome,'pts',pts,'mov',mov) order by div,pos) from esc_div_hist where semana = s and mov in ('sobe','entra')), '[]'),
    'cairam', coalesce((select jsonb_agg(jsonb_build_object('div',div,'pos',pos,'uid',user_id,'nome',nome,'time',time_nome,'pts',pts,'mov',mov) order by div,pos) from esc_div_hist where semana = s and mov in ('cai','sai')), '[]'),
    'eu', (select jsonb_build_object('div',div,'pos',pos,'pts',pts,'t',t,'mov',mov,'time',time_nome) from esc_div_hist where semana = s and user_id = meu),
    'euFila', null)
  into r;
  return r;
end $function$;
grant execute on function public.esc_martelo_edicao() to authenticated;
