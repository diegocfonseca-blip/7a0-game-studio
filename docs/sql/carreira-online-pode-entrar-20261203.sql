-- ✅ 03/12 (Diego, prints da sala "teste": o Gol do bh7 entrou na sala de espera e só no "começar" foi avisado que ficou de fora).
-- A MESMA regra do `esc_carr_da_sala` (sem plano + já tem clube em OUTRA carreira online = fica de fora), agora perguntada NA ENTRADA:
-- a tela barra antes, com o aviso e os botões pra sair/excluir a outra. Só leitura, só sobre a própria conta.
create or replace function public.esc_carr_pode_entrar(p_sala uuid) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare eu uuid := auth.uid();
begin
  if eu is null then return jsonb_build_object('ok', false, 'erro', 'sem_login'); end if;
  if exists (select 1 from public.esc_carr_clube where sala = p_sala and user_id = eu) then return jsonb_build_object('ok', true); end if;
  if public.esc_pago_uid(eu) then return jsonb_build_object('ok', true); end if;
  return jsonb_build_object('ok', not exists (select 1 from public.esc_carr_clube c where c.user_id = eu and c.sala <> p_sala),
    'outras', coalesce((select jsonb_agg(jsonb_build_object('id', s.id, 'nome', s.nome, 'dono', s.dono = eu))
      from public.esc_carr_clube c join public.esc_carr_sala s on s.id = c.sala where c.user_id = eu and c.sala <> p_sala), '[]'::jsonb));
end $$;
grant execute on function public.esc_carr_pode_entrar(uuid) to authenticated;
