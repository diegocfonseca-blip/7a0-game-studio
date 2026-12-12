-- 🚫 10/12 (Diego, depois do "Mussolini FC" escrevendo "pretão" e "macaco" no chat e de ~100 times com nome de estupro): *"onde fala ofensivo
-- troque pela inicial. Palavrão pode, mas preconceito não, e abusos… coisas como estupro e etc. não pode também… não deixe criar outro nome
-- com Mussolini"*. Amplia a régua de 21/10 com: estrup… (o jeito errado de escrever), stupr…, mussolin…, pedof[ie]l…, e — só no começo de
-- palavra — viad… e travec… (homofobia/transfobia). E o nome ofensivo agora vira as INICIAIS ÚNICAS (`esc_nome_sigla`), com aviso na conta.
-- Exceções de falso positivo: "Internazionale" e "…gamestrup…" (All Games Trupa). Mesma régua no app: `src/escalacao/nome-ofensivo.ts`.
create or replace function public.esc_nome_ofensivo(t text) returns boolean language sql immutable as $$
  select replace(replace(public.esc_nome_norm(t), 'internazional', ''), 'gamestrup', '') ~ '(nazis|crioul|h+[iy1]+t+[ae]?l+[e3]+r|suastic|swastik|fuhrer|fuehrer|siegheil|estupr|estrup|stupr|molest|mussolin|pedof[ie]l|卍|卐|࿕|࿖|࿗|࿘)'
      or translate(lower(coalesce(t, '')), 'áàâãäéèêëíìîïóòôõöúùûüç01345@$!', 'aaaaaeeeeiiiiooooouuuucoieasasi') ~ '(^|[^a-z])nazi([^a-z]|$)'
      or (' ' || regexp_replace(translate(lower(coalesce(t, '')), 'áàâãäéèêëíìîïóòôõöúùûüç01345@$!', 'aaaaaeeeeiiiiooooouuuucoieasasi'), '[^a-z]+', ' ', 'g') || ' ') ~ ' (viad|travec)'
$$;

-- nome de sala/jogador ofensivo → as iniciais (antes: apagava o trecho ou virava "Sala")
create or replace function public.esc_nome_limpo(t text) returns text language plpgsql stable security definer set search_path = public as $$
begin
  if public.esc_nome_ofensivo(t) then return public.esc_nome_sigla(t); end if;
  return t;
end $$;

-- o perfil: nome ofensivo vira as iniciais + aviso na conta (uma vez por troca)
create or replace function public.esc_perfil_nome_ofensivo() returns trigger language plpgsql security definer set search_path = public as $$
declare dn text := new.raw_user_meta_data->>'display_name'; novo text;
begin
  if dn is not null and public.esc_nome_ofensivo(dn) then
    novo := public.esc_nome_sigla(dn);
    new.raw_user_meta_data := jsonb_set(coalesce(new.raw_user_meta_data, '{}'::jsonb), '{display_name}', to_jsonb(novo));
    if tg_op = 'UPDATE' then
      insert into esc_avisos_conta (user_id, titulo, texto) values (new.id, '🚫 Seu nome mudou ||| 🚫 Your name changed',
        'Seu nome agora é ' || novo || '. No Leilão Legends não vale nome com preconceito, estupro, abuso ou nazismo. Palavrão tudo bem, ofensa não. Sua carreira, seus títulos e seu clã continuam iguais. ||| Your name is now ' || novo || '. Leilão Legends does not allow names with prejudice, rape, abuse or Nazism. Swearing is fine, hate is not. Your career, titles and clan stay the same.');
    end if;
  end if;
  return new;
end $$;
-- (os triggers zz_esc_perfil_nome_ofensivo / zz_esc_jogador_nome_ofensivo / zz_esc_sala_nome_ofensivo de 21/10 continuam os mesmos)

-- quem já tinha nome ofensivo: encosta no cadastro pra o gatilho trocar pelas iniciais
-- (uma conta por vez, pra as iniciais saírem únicas)
-- ⏸️ NÃO APLICADO (10/12): o Diego pediu a lista antes de trocar nomes que já existem. Só as funções acima estão valendo.
-- do $$ declare r record; begin
--   for r in select id from auth.users where public.esc_nome_ofensivo(raw_user_meta_data->>'display_name') loop
--     update auth.users set raw_user_meta_data = raw_user_meta_data where id = r.id;
--   end loop;
-- end $$;

-- ✅ 10/12 (depois da lista): o Diego mandou trocar Estupro/Molestar/Nazismo e DEIXAR a zoeira de amigo ("Jorge Gay", "Brenão Viado").
-- Aplicado: esc_nome_ofensivo SEM o teste de viad/travec (migration nome_ofensivo_sem_viado), e o loop acima rodado
-- pulando os 7 da dúvida: '(stu prados) FC','Stu prados fc','Estru Pardos','Istupritus','estrupustropolis','Maestro estrupitos','Esqueletomoleste FC'.
create or replace function public.esc_nome_ofensivo(t text) returns boolean language sql immutable as $$
  select replace(replace(public.esc_nome_norm(t), 'internazional', ''), 'gamestrup', '') ~ '(nazis|crioul|h+[iy1]+t+[ae]?l+[e3]+r|suastic|swastik|fuhrer|fuehrer|siegheil|estupr|estrup|stupr|molest|mussolin|pedof[ie]l|卍|卐|࿕|࿖|࿗|࿘)'
      or translate(lower(coalesce(t, '')), 'áàâãäéèêëíìîïóòôõöúùûüç01345@$!', 'aaaaaeeeeiiiiooooouuuucoieasasi') ~ '(^|[^a-z])nazi([^a-z]|$)'
$$;
