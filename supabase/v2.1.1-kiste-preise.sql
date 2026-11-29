-- v2.1.1 Shop-Preise (Alp 29.11.2026 15:01 „pass das an so wie es am meisten Sinn macht“)
-- 1) Avatare: selten 60, episch 90, Kult 120, legendär 150 (vorher 30/40/50/60). Gekauftes bleibt.
-- 2) Jedes Kisten-Set kaufbar (außer Goldene Kuh; Weihnachtsmann nur im Dezember) – bezahlt werden nur die fehlenden Teile:
--    gewöhnlich 50, selten 100, episch 200, legendär 350 je Teil (= PART_PRICE in js/outfits.js).
-- 3) Mehr gewöhnliche Kopf-/Brustteile: Partyhut und Holzfäller-Hemd von selten → gewöhnlich.
-- Rückweg: supabase/v1.9-neue-figuren.sql (shop_buy) und supabase/v2.1-kiste-neue-sets.sql (shop_buy_set) erneut ausführen;
--   update public.shop_box_pool set rarity = 'selten' where item_id in ('kopf:partyhut','brust:holzfaeller');
insert into public.shop_box_pool (item_id, rarity) values
  ('kopf:partyhut', 'gewoehnlich'),
  ('brust:holzfaeller', 'gewoehnlich')
on conflict (item_id) do update set rarity = excluded.rarity;

create or replace function public.shop_buy(p_item_id text)
returns table(new_balance integer, item_id text)
language plpgsql security definer set search_path = public
as $$
declare v_price integer; v_balance integer;
begin
  if auth.uid() is null then raise exception 'Bitte anmelden'; end if;
  v_price := case p_item_id
    when 'noergler' then 60
    when 'opa-ratte' then 60
    when 'business-huhn' then 60
    when 'spar-schwein' then 60
    when 'boersen-gauner' then 90
    when 'disco-kuh' then 90
    when 'raketen-esel' then 90
    when 'piraten-papagei' then 90
    when 'daemonenritter' then 150
    when 'cyborg-hahn' then 150
    when 'kuh-kaiser' then 150
    when 'bennet-verletzt' then 120
    when 'nico-schreit' then 120
    when 'alp-quasselt' then 120
    when 'mr-passt-schon' then 120
    when 'mama-sports' then 60
    when 'dumme-kuh' then 150
    when 'dickes-huhn' then 60
    when 'bontje-lebkuchen' then 60
    when 'schmatz-zwillinge' then 60
    when 'nacht-gohan' then 60
    when 'mogli-schielt' then 60
    when 'dicker-gojo' then 60
    when 'klimmzug-mina' then 120
    when 'turn-linda' then 120
    when 'quengel-nila' then 120
    when 'spruch-daumen' then 10
    when 'spruch-passt-schon' then 10
    when 'spruch-blablabla' then 10
    when 'spruch-nico' then 10
    when 'spruch-gute-idee' then 10
    when 'spruch-ihh' then 10
    when 'spruch-bastard' then 10
    when 'spruch-gute-ideen' then 20
    when 'spruch-dickes-huhn' then 10
    when 'spruch-dumme-kuh' then 10
    when 'spruch-hunger' then 10
    when 'spruch-bau-mal' then 10
    when 'spruch-kurzer' then 10
    when 'spruch-schmatz' then 10
    when 'spruch-how-old' then 10
    when 'emote-pruegel' then 100
    when 'spruch-eigener' then 50
    when 'emote-auslachen' then 60
    when 'emote-schleimen' then 60
    when 'emote-torte' then 80
    when 'emote-verschwoerung' then 100
    when 'emote-baum' then 120
    else null end;
  if v_price is null then raise exception 'Unbekannter Shop-Artikel'; end if;

  insert into public.shop_wallets (user_id, balance)
  values (auth.uid(), 0) on conflict (user_id) do nothing;
  select w.balance into v_balance from public.shop_wallets w
   where w.user_id = auth.uid() for update;
  if exists (select 1 from public.shop_purchases p
             where p.user_id = auth.uid() and p.item_id = p_item_id) then
    raise exception 'Diesen Artikel hast du bereits';
  end if;
  if v_balance < v_price then raise exception 'Nicht genügend Dublonen'; end if;

  insert into public.shop_purchases (user_id, item_id, price)
  values (auth.uid(), p_item_id, v_price);
  update public.shop_wallets
     set balance = balance - v_price, updated_at = now()
   where user_id = auth.uid() returning balance into v_balance;
  return query select v_balance, p_item_id;
end $$;
revoke all on function public.shop_buy(text) from public, anon;
grant execute on function public.shop_buy(text) to authenticated;

create or replace function public.shop_buy_set(p_set text)
returns jsonb
language plpgsql security definer set search_path = public
as $$
declare v_uid uuid := auth.uid(); v_parts text[]; v_month int; v_bal int; v_price int;
begin
  if v_uid is null then raise exception 'Bitte anmelden'; end if;
  if p_set = 'goldkuh' then raise exception 'Die Goldene Kuh gibt es nur aus der Kiste'; end if;
  select parts, nur_monat into v_parts, v_month from public.shop_box_sets where set_id = p_set;
  if v_parts is null then raise exception 'Unbekanntes Set'; end if;
  if v_month is not null and v_month <> extract(month from now() at time zone 'Europe/Berlin')::int then raise exception 'Dieses Set gibt es gerade nicht'; end if;
  select coalesce(sum(case b.rarity when 'gewoehnlich' then 50 when 'selten' then 100 when 'episch' then 200 when 'legendaer' then 350 else 0 end), 0)
    into v_price from unnest(v_parts) x join public.shop_box_pool b on b.item_id = x
   where not exists (select 1 from public.shop_inventory i where i.user_id = v_uid and i.item_id = x);
  if v_price = 0 then raise exception 'Das Set hast du schon komplett'; end if;
  insert into public.shop_wallets (user_id, balance) values (v_uid, 0) on conflict (user_id) do nothing;
  select balance into v_bal from public.shop_wallets where user_id = v_uid for update;
  if v_bal < v_price then raise exception 'Nicht genügend Dublonen'; end if;
  update public.shop_wallets set balance = balance - v_price, updated_at = now() where user_id = v_uid returning balance into v_bal;
  insert into public.shop_inventory (user_id, item_id) select v_uid, x from unnest(v_parts) x on conflict (user_id, item_id) do nothing;
  return jsonb_build_object('set', p_set, 'price', v_price, 'balance', v_bal);
end $$;
revoke all on function public.shop_buy_set(text) from public, anon;
grant execute on function public.shop_buy_set(text) to authenticated;
