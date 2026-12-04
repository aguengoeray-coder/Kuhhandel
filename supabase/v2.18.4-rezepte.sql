-- v2.18.4 (Alp 04.12.2026 „3. ganz genau optimieren und umsetzen“): feste Schmiede-Rezepte statt Zufall ab Episch.
--   Episch → Legendär: 4× DASSELBE epische Teil → festes legendäres (vorher 2 beliebige Epische → zufällig).
--   Legendär → Mythisch: 2× DASSELBE legendäre Teil → festes mythisches (vorher zufällig).
--   Gewöhnlich → Selten → Episch: unverändert (2 gleicher Seltenheit → zufällig).
-- Liste = RECIPES in js/outfits.js (Test prüft).
-- Rückweg: shop_combine aus supabase/v1.4-kiste-gegenstaende.sql neu einspielen; drop function public.kh_recipe(text);

create or replace function public.kh_recipe(p_item text) returns text language sql immutable set search_path = public as $$
  select case p_item
    when 'ding:goldhammer' then 'ding:donnerhammer'
    when 'ding:geldkoffer' then 'ding:koenigszepter'
    when 'ding:gurkensaebel' then 'ding:sense'
    when 'ding:dreizack' then 'ding:drachenaxt'
    when 'ding:egitarre' then 'ding:kristallglocke'
    when 'ding:kristallschwert' then 'ding:kristallglocke'
    when 'ding:lasersaebel' then 'ding:flammenschwert'
    when 'ding:katana' then 'ding:flammenschwert'
    when 'ding:laser-rot' then 'ding:laser-lila'
    when 'ding:laser-gruen' then 'ding:laser-gold'
    when 'ding:bumerang' then 'ding:sternenbogen'
    when 'ding:donnerhammer' then 'ding:kosmoshammer'
    when 'ding:koenigszepter' then 'ding:kosmoshammer'
    when 'ding:flammenschwert' then 'ding:regenbogenklinge'
    when 'ding:sense' then 'ding:regenbogenklinge'
    when 'ding:drachenaxt' then 'ding:regenbogenklinge'
    when 'ding:sternenbogen' then 'ding:einhornlanze'
    when 'ding:kristallglocke' then 'ding:einhornlanze'
    when 'ding:laser-lila' then 'ding:regenbogenklinge'
    when 'ding:laser-gold' then 'ding:regenbogenklinge'
    else null end; -- kh_recipe = RECIPES
$$;
revoke all on function public.kh_recipe(text) from public, anon, authenticated;

create or replace function public.shop_combine(p_a text, p_b text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  v_uid uuid := auth.uid(); ra text; rb text; v_next text; v_item text; v_dupe boolean; v_left int; x text; v_need int := 1; v_have int;
begin
  if v_uid is null then raise exception 'Bitte anmelden'; end if;
  if p_a is null or p_b is null or p_a not like 'ding:%' or p_b not like 'ding:%' then raise exception 'Nur Gegenstände lassen sich schmieden'; end if;
  select rarity into ra from public.shop_box_pool where item_id = p_a;
  select rarity into rb from public.shop_box_pool where item_id = p_b;
  if ra is null or rb is null or ra <> rb then raise exception 'Beide Gegenstände brauchen dieselbe Seltenheit'; end if;
  v_next := case ra when 'gewoehnlich' then 'selten' when 'selten' then 'episch' when 'episch' then 'legendaer' when 'legendaer' then 'mythisch' else null end;
  if v_next is null then raise exception 'Höher geht es nicht'; end if;
  perform 1 from public.shop_inventory where user_id = v_uid and item_id in (p_a, p_b) for update;
  if ra in ('episch', 'legendaer') then
    if p_a <> p_b then raise exception 'Dafür brauchst du mehrmals DENSELBEN Gegenstand'; end if;
    v_need := case ra when 'episch' then 4 else 2 end;
    v_item := public.kh_recipe(p_a);
    if v_item is null then raise exception 'Für diesen Gegenstand gibt es kein Rezept'; end if;
    select coalesce(n, 0) into v_have from public.shop_inventory where user_id = v_uid and item_id = p_a;
    if coalesce(v_have, 0) < v_need then raise exception 'Dafür brauchst du das Teil %×', v_need; end if;
    update public.shop_inventory set n = n - v_need where user_id = v_uid and item_id = p_a returning n into v_left;
    if v_left <= 0 then
      delete from public.shop_inventory where user_id = v_uid and item_id = p_a;
      update public.shop_wallets set outfit = outfit - 'ding' where user_id = v_uid and outfit ->> 'ding' = p_a;
    end if;
  else
    if p_a = p_b then
      if coalesce((select n from public.shop_inventory where user_id = v_uid and item_id = p_a), 0) < 2 then raise exception 'Dafür brauchst du das Teil zweimal'; end if;
    elsif not exists (select 1 from public.shop_inventory where user_id = v_uid and item_id = p_a) or not exists (select 1 from public.shop_inventory where user_id = v_uid and item_id = p_b) then
      raise exception 'Das Teil hast du nicht';
    end if;
    foreach x in array array[p_a, p_b] loop
      update public.shop_inventory set n = n - 1 where user_id = v_uid and item_id = x returning n into v_left;
      if v_left <= 0 then
        delete from public.shop_inventory where user_id = v_uid and item_id = x;
        update public.shop_wallets set outfit = outfit - 'ding' where user_id = v_uid and outfit ->> 'ding' = x;
      end if;
    end loop;
    select item_id into v_item from public.shop_box_pool where rarity = v_next and item_id like 'ding:%'
      and (nur_monat is null or nur_monat = extract(month from now() at time zone 'Europe/Berlin')::int) order by random() limit 1;
  end if;
  v_dupe := exists (select 1 from public.shop_inventory where user_id = v_uid and item_id = v_item);
  insert into public.shop_inventory (user_id, item_id) values (v_uid, v_item)
    on conflict (user_id, item_id) do update set n = public.shop_inventory.n + 1;
  insert into public.shop_box_log (user_id, item_id, rarity, dupe, refund) values (v_uid, v_item, case when v_next = 'mythisch' then 'legendaer' else v_next end, v_dupe, 0);
  return jsonb_build_object('item', v_item, 'rarity', v_next, 'dupe', v_dupe, 'used', case when v_need > 1 then to_jsonb(array_fill(p_a, array[v_need])) else jsonb_build_array(p_a, p_b) end, 'need', v_need);
end $$;
revoke all on function public.shop_combine(text, text) from public, anon;
grant execute on function public.shop_combine(text, text) to authenticated;
