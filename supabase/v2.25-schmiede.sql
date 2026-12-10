-- v2.25 Schmiede 2.0 (Alp Go 10.12.2026): Verwerten fällt in der App weg – dafür hat jedes Doppelte ein Ziel.
--   1) kh_recipes: + doppelte Zwei-Laser (2 gleiche epische → legendärer Zwei-Laser, 2 gleiche legendäre → mythischer Galaxie-Doppellaser) = recipeList()
--   2) shop_combine_wear: Kleidung verschmelzen – gleicher Platz + gleiche Seltenheit: Gewöhnlich/Selten 2 Teile, Episch/Legendär 3 Teile
--      → zufälliges Teil desselben Platzes eine Stufe höher; aus Legendär wird die mythische Kleidung des Platzes
--   3) shop_myth_merge: doppelte mythische Waffe → +1 Stufe (sicher, kein Bruch), höchstens +10
--   4) News: neue mythische Teile erscheinen im Laufband
-- MYTHISCH_NEU2: 'ding:galaxielaser','kopf:kosmoskrone','brust:sternenmantel','beine:kometenstiefel'
-- Rückweg: drop function if exists public.shop_combine_wear(text[]); drop function if exists public.shop_myth_merge(text);
--          kh_recipes() aus supabase/v2.21-rezepte.sql erneut ausführen; kh_news_myth aus der alten Liste wiederherstellen.

create or replace function public.kh_recipes() returns table(a text, b text, n int, out_item text, out_rar text)
language sql immutable set search_path = public as $$
  select * from (values
    ('ding:goldhammer', 'ding:goldhammer', 4, 'ding:donnerhammer', 'legendaer'),
    ('ding:geldkoffer', 'ding:geldkoffer', 4, 'ding:koenigszepter', 'legendaer'),
    ('ding:gurkensaebel', 'ding:gurkensaebel', 4, 'ding:sense', 'legendaer'),
    ('ding:dreizack', 'ding:dreizack', 4, 'ding:drachenaxt', 'legendaer'),
    ('ding:egitarre', 'ding:egitarre', 4, 'ding:kristallglocke', 'legendaer'),
    ('ding:kristallschwert', 'ding:kristallschwert', 4, 'ding:kristallglocke', 'legendaer'),
    ('ding:lasersaebel', 'ding:lasersaebel', 4, 'ding:flammenschwert', 'legendaer'),
    ('ding:katana', 'ding:katana', 4, 'ding:flammenschwert', 'legendaer'),
    ('ding:laser-rot', 'ding:laser-rot', 4, 'ding:laser-lila', 'legendaer'),
    ('ding:laser-gruen', 'ding:laser-gruen', 4, 'ding:laser-gold', 'legendaer'),
    ('ding:bumerang', 'ding:bumerang', 4, 'ding:sternenbogen', 'legendaer'),
    ('ding:donnerhammer', 'ding:donnerhammer', 2, 'ding:kosmoshammer', 'mythisch'),
    ('ding:koenigszepter', 'ding:koenigszepter', 2, 'ding:kosmoshammer', 'mythisch'),
    ('ding:flammenschwert', 'ding:flammenschwert', 2, 'ding:regenbogenklinge', 'mythisch'),
    ('ding:sense', 'ding:sense', 2, 'ding:regenbogenklinge', 'mythisch'),
    ('ding:drachenaxt', 'ding:drachenaxt', 2, 'ding:regenbogenklinge', 'mythisch'),
    ('ding:sternenbogen', 'ding:sternenbogen', 2, 'ding:einhornlanze', 'mythisch'),
    ('ding:kristallglocke', 'ding:kristallglocke', 2, 'ding:einhornlanze', 'mythisch'),
    ('ding:laser-lila', 'ding:laser-lila', 2, 'ding:regenbogenklinge', 'mythisch'),
    ('ding:laser-gold', 'ding:laser-gold', 2, 'ding:regenbogenklinge', 'mythisch'),
    ('ding:ritterwacht', 'ding:ritterwacht', 2, 'ding:drachenwacht', 'mythisch'),
    ('ding:bauernkrieger', 'ding:bauernkrieger', 2, 'ding:drachenwacht', 'mythisch'),
    ('ding:zwillingsaexte', 'ding:zwillingsaexte', 2, 'ding:drachenwacht', 'mythisch'),
    ('ding:zwillingsklingen', 'ding:zwillingsklingen', 2, 'ding:sternenklingen', 'mythisch'),
    ('ding:schattendolche', 'ding:schattendolche', 2, 'ding:sternenklingen', 'mythisch'),
    ('ding:katana', 'ding:katana', 4, 'ding:zwillingsklingen', 'legendaer'),
    ('ding:kristallschwert', 'ding:kristallschwert', 4, 'ding:ritterwacht', 'legendaer'),
    ('ding:gurkensaebel', 'ding:gurkensaebel', 4, 'ding:schattendolche', 'legendaer'),
    ('ding:drachenaxt', 'ding:drachenaxt', 2, 'ding:zwillingsaexte', 'legendaer'),
    ('ding:sense', 'ding:sense', 2, 'ding:bauernkrieger', 'legendaer'),
    ('ding:lasersaebel', 'ding:lasersaebel', 2, 'ding:laser2-blau', 'episch'),
    ('ding:lasersaebel', 'ding:laser-rot', 1, 'ding:laser2-blau-rot', 'episch'),
    ('ding:lasersaebel', 'ding:laser-gruen', 1, 'ding:laser2-blau-gruen', 'episch'),
    ('ding:lasersaebel', 'ding:laser-lila', 1, 'ding:laser2-blau-lila', 'legendaer'),
    ('ding:lasersaebel', 'ding:laser-gold', 1, 'ding:laser2-blau-gold', 'legendaer'),
    ('ding:laser-rot', 'ding:laser-rot', 2, 'ding:laser2-rot', 'episch'),
    ('ding:laser-rot', 'ding:laser-gruen', 1, 'ding:laser2-rot-gruen', 'episch'),
    ('ding:laser-rot', 'ding:laser-lila', 1, 'ding:laser2-rot-lila', 'legendaer'),
    ('ding:laser-rot', 'ding:laser-gold', 1, 'ding:laser2-rot-gold', 'legendaer'),
    ('ding:laser-gruen', 'ding:laser-gruen', 2, 'ding:laser2-gruen', 'episch'),
    ('ding:laser-gruen', 'ding:laser-lila', 1, 'ding:laser2-gruen-lila', 'legendaer'),
    ('ding:laser-gruen', 'ding:laser-gold', 1, 'ding:laser2-gruen-gold', 'legendaer'),
    ('ding:laser-lila', 'ding:laser-lila', 2, 'ding:laser2-lila', 'legendaer'),
    ('ding:laser-lila', 'ding:laser-gold', 1, 'ding:laser2-lila-gold', 'legendaer'),
    ('ding:laser-gold', 'ding:laser-gold', 2, 'ding:laser2-gold', 'legendaer'),
    ('ding:laser2-blau', 'ding:laser2-blau', 2, 'ding:laser2-blau-lila', 'legendaer'),
    ('ding:laser2-blau-rot', 'ding:laser2-blau-rot', 2, 'ding:laser2-rot-lila', 'legendaer'),
    ('ding:laser2-blau-gruen', 'ding:laser2-blau-gruen', 2, 'ding:laser2-gruen-lila', 'legendaer'),
    ('ding:laser2-rot', 'ding:laser2-rot', 2, 'ding:laser2-rot-gold', 'legendaer'),
    ('ding:laser2-rot-gruen', 'ding:laser2-rot-gruen', 2, 'ding:laser2-gruen-gold', 'legendaer'),
    ('ding:laser2-gruen', 'ding:laser2-gruen', 2, 'ding:laser2-blau-gold', 'legendaer'),
    ('ding:laser2-blau-lila', 'ding:laser2-blau-lila', 2, 'ding:galaxielaser', 'mythisch'),
    ('ding:laser2-blau-gold', 'ding:laser2-blau-gold', 2, 'ding:galaxielaser', 'mythisch'),
    ('ding:laser2-rot-lila', 'ding:laser2-rot-lila', 2, 'ding:galaxielaser', 'mythisch'),
    ('ding:laser2-rot-gold', 'ding:laser2-rot-gold', 2, 'ding:galaxielaser', 'mythisch'),
    ('ding:laser2-gruen-lila', 'ding:laser2-gruen-lila', 2, 'ding:galaxielaser', 'mythisch'),
    ('ding:laser2-gruen-gold', 'ding:laser2-gruen-gold', 2, 'ding:galaxielaser', 'mythisch'),
    ('ding:laser2-lila', 'ding:laser2-lila', 2, 'ding:galaxielaser', 'mythisch'),
    ('ding:laser2-lila-gold', 'ding:laser2-lila-gold', 2, 'ding:galaxielaser', 'mythisch'),
    ('ding:laser2-gold', 'ding:laser2-gold', 2, 'ding:galaxielaser', 'mythisch')
  ) as r(a, b, n, out_item, out_rar); -- kh_recipes = recipeList()
$$;
revoke all on function public.kh_recipes() from public, anon, authenticated;

create or replace function public.shop_combine_wear(p_items text[]) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  v_uid uuid := auth.uid(); v_slot text; v_rar text; v_next text; v_need int; v_item text; x text; v_cnt int; v_have int; v_left int; v_dupe boolean;
begin
  if v_uid is null then raise exception 'Bitte anmelden'; end if;
  if p_items is null or coalesce(array_length(p_items, 1), 0) = 0 then raise exception 'Wähle Teile aus'; end if;
  v_slot := split_part(p_items[1], ':', 1);
  if v_slot not in ('kopf', 'brust', 'beine') then raise exception 'Hier wird nur Kleidung verschmolzen'; end if;
  select rarity into v_rar from public.shop_box_pool where item_id = p_items[1];
  if v_rar is null then raise exception 'Dieses Teil lässt sich nicht verschmelzen'; end if;
  foreach x in array p_items loop
    if split_part(x, ':', 1) <> v_slot then raise exception 'Alle Teile müssen vom selben Platz sein'; end if;
    if (select rarity from public.shop_box_pool where item_id = x) is distinct from v_rar then raise exception 'Alle Teile brauchen dieselbe Seltenheit'; end if;
  end loop;
  v_need := case v_rar when 'gewoehnlich' then 2 when 'selten' then 2 when 'episch' then 3 when 'legendaer' then 3 else null end;
  if v_need is null then raise exception 'Höher geht es nicht'; end if;
  if array_length(p_items, 1) <> v_need then raise exception 'Dafür brauchst du % Teile', v_need; end if;
  v_next := case v_rar when 'gewoehnlich' then 'selten' when 'selten' then 'episch' when 'episch' then 'legendaer' else 'mythisch' end;
  perform 1 from public.shop_inventory where user_id = v_uid and item_id = any(p_items) for update;
  for x, v_cnt in select u, count(*)::int from unnest(p_items) u group by u loop
    select i.n into v_have from public.shop_inventory i where i.user_id = v_uid and i.item_id = x;
    if coalesce(v_have, 0) < v_cnt then raise exception 'Das Teil hast du nicht oft genug'; end if;
  end loop;
  for x, v_cnt in select u, count(*)::int from unnest(p_items) u group by u loop
    update public.shop_inventory set n = n - v_cnt where user_id = v_uid and item_id = x returning n into v_left;
    if v_left <= 0 then
      delete from public.shop_inventory where user_id = v_uid and item_id = x;
      update public.shop_wallets set outfit = outfit - v_slot where user_id = v_uid and outfit ->> v_slot = x;
    end if;
  end loop;
  if v_next = 'mythisch' then
    v_item := case v_slot when 'kopf' then 'kopf:kosmoskrone' when 'brust' then 'brust:sternenmantel' else 'beine:kometenstiefel' end;
  else
    select item_id into v_item from public.shop_box_pool where rarity = v_next and item_id like v_slot || ':%'
      and (nur_monat is null or nur_monat = extract(month from now() at time zone 'Europe/Berlin')::int) order by random() limit 1;
    if v_item is null then raise exception 'Kein passendes Teil gefunden'; end if;
  end if;
  v_dupe := exists (select 1 from public.shop_inventory where user_id = v_uid and item_id = v_item);
  insert into public.shop_inventory (user_id, item_id) values (v_uid, v_item)
    on conflict (user_id, item_id) do update set n = public.shop_inventory.n + 1;
  insert into public.shop_box_log (user_id, item_id, rarity, dupe, refund) values (v_uid, v_item, case when v_next = 'mythisch' then 'legendaer' else v_next end, v_dupe, 0);
  return jsonb_build_object('item', v_item, 'rarity', v_next, 'dupe', v_dupe, 'need', v_need, 'used', to_jsonb(p_items));
end $$;
revoke all on function public.shop_combine_wear(text[]) from public, anon;
grant execute on function public.shop_combine_wear(text[]) to authenticated;

create or replace function public.shop_myth_merge(p_item text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare v_uid uuid := auth.uid(); inv public.shop_inventory;
  v_myth text[] := array['ding:regenbogenklinge','ding:kosmoshammer','ding:einhornlanze','ding:sternenklingen','ding:drachenwacht','ding:galaxielaser'];
begin
  if v_uid is null then raise exception 'Bitte anmelden'; end if;
  if not (p_item = any(v_myth)) then raise exception 'Nur doppelte mythische Waffen'; end if;
  select * into inv from public.shop_inventory where user_id = v_uid and item_id = p_item for update;
  if inv.item_id is null or inv.n < 2 then raise exception 'Dafür brauchst du die Waffe zweimal'; end if;
  if coalesce(inv.plus, 0) >= 10 then raise exception 'Höher geht es nicht'; end if;
  update public.shop_inventory set n = n - 1, plus = coalesce(plus, 0) + 1 where user_id = v_uid and item_id = p_item returning * into inv;
  return jsonb_build_object('item', p_item, 'plus', inv.plus, 'n', inv.n);
end $$;
revoke all on function public.shop_myth_merge(text) from public, anon;
grant execute on function public.shop_myth_merge(text) to authenticated;

-- News: neue mythische Teile ins Laufband (gleiche Funktion, längere Liste)
do $do$
declare d text := pg_get_functiondef('public.kh_news_myth()'::regprocedure);
begin
  if position('galaxielaser' in d) = 0 then
    execute replace(d, $q$'ding:drachenwacht']$q$, $q$'ding:drachenwacht','ding:galaxielaser','kopf:kosmoskrone','brust:sternenmantel','beine:kometenstiefel']$q$);
  end if;
end $do$;
