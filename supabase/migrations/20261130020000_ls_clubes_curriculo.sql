-- 📜 30/11 (Diego: "falta colocar o selinho qd é criado a sala… nas salas abertas o selinho do currículo"):
-- o ls_clubes passa a dizer 'conquistas' quando a sala é Leilão de Clubes no modo 📜 Currículo (pacConquistas).
-- Aparelho velho lê 'conquistas' como "sem selo de clubes" (não quebra nada); o novo mostra 📜 CURRÍCULO.
create or replace function public.game_rooms_colunas_magras()
 returns trigger
 language plpgsql
as $function$
begin
  if tg_op = 'UPDATE' and new.game_state is not distinct from old.game_state then
    return new;
  end if;
  new.ls_tag    := new.game_state->>'__game';
  new.ls_name   := new.game_state->>'roomName';
  new.ls_deck   := new.game_state->>'deck';
  new.ls_varzea := new.game_state->>'varzea';
  new.ls_mode   := new.game_state->>'mode';
  new.ls_at     := new.game_state->>'ligaAt';
  new.ls_career := new.game_state->>'careerOnline';
  new.ls_manual := new.game_state->>'manual';
  new.ls_copa   := new.game_state->>'copaMode';
  new.ls_liga   := new.game_state->>'ligaFechada';
  new.ls_locked := new.game_state->>'locked';
  new.ls_stream := new.game_state->>'stream';
  new.ls_pw     := new.game_state->>'pwHash';
  new.ls_chat   := new.game_state->>'chatOff';
  new.ls_duplas := new.game_state->>'duplasMode';
  new.ls_holandes := new.game_state->>'holandes';
  new.ls_pregao   := case when 'true' in (new.game_state->>'vice', new.game_state->>'viceCity') then 'vice'
                          when new.game_state->>'envUnico' = 'true' then 'unico' else new.game_state->>'pregaoAberto' end;
  new.ls_clubes   := case when coalesce(new.game_state->>'clubes', new.game_state->>'leilaoClubes') = 'true' then
                       case when new.game_state->>'pacConquistas' = 'true' then 'conquistas'
                            when new.game_state->>'pacSelecao' = 'true' and new.game_state->>'pacDecada' = 'true' then 'selecao_decada'
                            when new.game_state->>'pacSelecao' = 'true' then 'selecao'
                            when new.game_state->>'pacDecada' = 'true' then 'decada'
                            else 'true' end
                     else coalesce(new.game_state->>'clubes', new.game_state->>'leilaoClubes') end;
  new.ls_live     := new.game_state->>'liveUrl';
  new.ls_copa2    := coalesce(new.game_state->>'regionalNaLiga', case
                       when new.game_state->>'mundoNaLiga' = 'true' and new.game_state->>'euroNaLiga' = '16' then 'america'
                       when new.game_state->>'mundoNaLiga' = 'true' and coalesce(new.game_state->>'euroNaLiga', '') not in ('', 'null') then 'euro'
                       when new.game_state->>'mundoNaLiga' = 'true' then 'mundo' end);
  new.ls_draft    := new.game_state->>'ligaDraft';
  return new;
end $function$;
