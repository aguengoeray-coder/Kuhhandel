-- v2.1 (Alp 29.11.2026 13:52): drei neue Kisten-Sets (Rennfahrer-Maus, Bergziege, DJ-Frosch) + Bobbycar/Einrad;
-- die drei Sets sind zusätzlich komplett für Dublonen kaufbar (shop_buy_set).
-- Rückweg: drop function if exists public.shop_buy_set(text);
--   delete from public.shop_box_sets where set_id in ('rennmaus','bergziege','djfrosch');
--   delete from public.shop_box_pool where item_id in ('kopf:rennmaus','brust:rennanzug','beine:rennauto','kopf:bergziege','brust:kletterweste','beine:bergschuhe','kopf:djfrosch','brust:hawaiihemd','beine:plateauschuhe','beine:bobbycar','beine:einrad');
insert into public.shop_box_pool (item_id, rarity) values
  ('kopf:rennmaus', 'episch'),
  ('brust:rennanzug', 'episch'),
  ('beine:rennauto', 'episch'),
  ('kopf:bergziege', 'selten'),
  ('brust:kletterweste', 'selten'),
  ('beine:bergschuhe', 'selten'),
  ('kopf:djfrosch', 'legendaer'),
  ('brust:hawaiihemd', 'legendaer'),
  ('beine:plateauschuhe', 'legendaer'),
  ('beine:bobbycar', 'selten'),
  ('beine:einrad', 'gewoehnlich')
on conflict (item_id) do update set rarity = excluded.rarity;

insert into public.shop_box_sets (set_id, parts, nur_monat) values
  ('rennmaus', array['kopf:rennmaus','brust:rennanzug','beine:rennauto'], null),
  ('bergziege', array['kopf:bergziege','brust:kletterweste','beine:bergschuhe'], null),
  ('djfrosch', array['kopf:djfrosch','brust:hawaiihemd','beine:plateauschuhe'], null)
on conflict (set_id) do update set parts = excluded.parts, nur_monat = excluded.nur_monat;

create or replace function public.shop_buy_set(p_set text)
returns jsonb
language plpgsql security definer set search_path = public
as $$
declare v_uid uuid := auth.uid(); v_price int; v_parts text[]; v_bal int; v_missing int;
begin
  if v_uid is null then raise exception 'Bitte anmelden'; end if;
  v_price := case p_set when 'bergziege' then 250 when 'rennmaus' then 400 when 'djfrosch' then 600 else null end;
  if v_price is null then raise exception 'Dieses Set gibt es nicht zu kaufen'; end if;
  select parts into v_parts from public.shop_box_sets where set_id = p_set;
  if v_parts is null then raise exception 'Unbekanntes Set'; end if;
  select count(*) into v_missing from unnest(v_parts) p where not exists (select 1 from public.shop_inventory i where i.user_id = v_uid and i.item_id = p);
  if v_missing = 0 then raise exception 'Das Set hast du schon komplett'; end if;
  insert into public.shop_wallets (user_id, balance) values (v_uid, 0) on conflict (user_id) do nothing;
  select balance into v_bal from public.shop_wallets where user_id = v_uid for update;
  if v_bal < v_price then raise exception 'Nicht genügend Dublonen'; end if;
  update public.shop_wallets set balance = balance - v_price, updated_at = now() where user_id = v_uid returning balance into v_bal;
  insert into public.shop_inventory (user_id, item_id) select v_uid, p from unnest(v_parts) p on conflict (user_id, item_id) do nothing;
  return jsonb_build_object('set', p_set, 'price', v_price, 'balance', v_bal);
end $$;
revoke all on function public.shop_buy_set(text) from public, anon;
grant execute on function public.shop_buy_set(text) to authenticated;
