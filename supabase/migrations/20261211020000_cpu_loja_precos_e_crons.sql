-- ⚡ 11/12 (Diego: o aviso de "high CPU" continuava). Medido numa janela de 142 s: o eco das salas (Realtime) é o maior e NÃO foi mexido;
-- logo depois vinha a tabela de preços da Loja (esc_mp_meus_precos, ~0,9 s por abertura) porque calculava o plano da pessoa 3 vezes.
-- Agora calcula 1 vez (esc_mp_preco_r = a mesma conta do esc_mp_preco recebendo o plano pronto). Conferido em 50 contas, 5 tipos de plano:
-- 0 preços diferentes. Reverter: voltar o esc_mp_meus_precos de antes (chamava esc_mp_preco 3 vezes).
create or replace function public.esc_mp_preco_r(p_email text, p_produto text, p_atual int)
 returns numeric language plpgsql stable security definer set search_path to 'public' as $function$
declare precos numeric[] := array[29.90, 59.90, 79.90, 99.90]; alvo int; atual int := coalesce(p_atual, 0); esp numeric;
begin
  alvo := case p_produto when 'craque' then 1 when 'lenda' then 2 when 'batismo' then 3 when 'fundador' then 4 else null end;
  if alvo is null then return null; end if;
  if alvo = 1 then return null; end if;
  if alvo <= atual then return null; end if;
  select e.valor into esp from public.esc_preco_especial e where e.email = lower(p_email) and e.produto = p_produto;
  if esp is not null then return esp; end if;
  if atual = 0 then return precos[alvo]; end if;
  if atual = 3 and alvo = 4 then return 29.90; end if;
  if atual = 2 and not exists (select 1 from esc_mp_pedidos m where lower(m.email) = lower(p_email) and m.produto = 'lenda' and m.pago_em is not null and m.valor >= 59.90) then
    return precos[alvo] - 44.90 + 5;
  end if;
  return precos[alvo] - precos[atual] + 5;
end $function$;
revoke all on function public.esc_mp_preco_r(text, text, int) from public, anon, authenticated;

create or replace function public.esc_mp_meus_precos()
 returns jsonb language plpgsql stable security definer set search_path to 'public' as $function$
declare e text := lower(coalesce(auth.jwt() ->> 'email', '')); a int;
begin
  if e = '' then return '{}'::jsonb; end if;
  a := coalesce(public.esc_plano_rank_fixo(e), 0);
  return jsonb_build_object('lenda', public.esc_mp_preco_r(e, 'lenda', a), 'batismo', public.esc_mp_preco_r(e, 'batismo', a), 'fundador', public.esc_mp_preco_r(e, 'fundador', a));
end $function$;

-- Crons mais espaçados (aplicado com cron.alter_job):
--   esc-admin-hist (Painel do Criador, ~18 s cada): 5 → 10 min. O painel aceita a cópia até 15 min, então segue sem cálculo na hora.
--   esc-nomes-reserva (nome de quem virou pagante, ~12 s cada): 10 → 20 min. O grátis com o mesmo nome vira iniciais até 20 min depois.
-- Reverter: select cron.alter_job(16, schedule := '*/5 * * * *'); select cron.alter_job(10, schedule := '*/10 * * * *');
