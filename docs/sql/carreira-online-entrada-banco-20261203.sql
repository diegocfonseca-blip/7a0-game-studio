-- 🌐 03/12 (Diego: "Pq tá C msm erro deixando entrar"): a conferência de "uma carreira online por vez" morava só no
-- aparelho (enterRoom). Celular com a versão antiga aberta (publicar não recarrega ninguém) entrava direto. Agora o
-- BANCO barra a vaga na sala de espera da carreira online, qualquer que seja a versão ou o caminho de entrada.
-- Mesma régua do esc_carr_pode_entrar: dono da sala, quem já tem clube NESSA carreira e quem tem plano passam.
create or replace function public.esc_carr_entrada_trava() returns trigger
language plpgsql security definer set search_path to 'public' as $$
declare v_sala uuid; v_host uuid; v_modo text; v_nomes text;
begin
  select host_id, game_state->>'mode', nullif(game_state->>'co2Sala','')::uuid into v_host, v_modo, v_sala
    from public.game_rooms where id = new.room_id;
  if v_modo is distinct from 'carreira2' or v_sala is null or new.user_id = v_host then return new; end if;
  if exists (select 1 from public.esc_carr_clube where sala = v_sala and user_id = new.user_id) then return new; end if;
  if public.esc_pago_uid(new.user_id) then return new; end if;
  select string_agg(s.nome, ' · ') into v_nomes from public.esc_carr_clube c join public.esc_carr_sala s on s.id = c.sala
    where c.user_id = new.user_id and c.sala <> v_sala;
  if v_nomes is null then return new; end if;
  raise exception 'CO2_OUTRA_CARREIRA|%', v_nomes;
exception when invalid_text_representation then return new;
end $$;
create trigger esc_carr_entrada_trava_trg before insert on public.room_players
  for each row execute function public.esc_carr_entrada_trava();
