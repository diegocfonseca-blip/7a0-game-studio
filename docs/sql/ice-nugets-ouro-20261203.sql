-- 👑 03/12 (Diego): "pro Ice Nuggets coloque dourado e como se fosse Craque Completo". APLICADO.
-- Só a conta "Ice Nugets" (criada 24/08, comprou o ⭐ Craque de pagamento único) virou ouro em user_colors.
-- Antes disso, por alguns minutos, os 73 compradores do Craque único foram pra ouro e VOLTARAM pra prata a pedido dele
-- ("Não.. deixe o deles prata msm"). Cópia de como estavam: tabela esc_backup_craque_unico_20261203 (73 linhas, tier prata).
update public.user_colors c set tier = 'ouro'
  where lower(c.email) in (select lower(u.email) from auth.users u where u.raw_user_meta_data->>'display_name' = 'Ice Nugets' and u.created_at::date = '2026-08-24');
-- Reverter: update user_colors c set tier = b.tier from esc_backup_craque_unico_20261203 b where lower(b.email) = lower(c.email);
