-- v2.21 (Alp 04.12.2026 „Go für die weiteren Sachen“): mehrere Rezepte je Waffe + Laser kombinieren + Zweihand aus Epischen.
--   Rezepte = recipeList() in js/outfits.js (Test prüft). a = b → n× dasselbe Teil; a ≠ b → je 1× (Laser-Paare).
--   Neue Funktion shop_combine2(a, b, out) – die alte shop_combine bleibt für Zufalls-Verschmelzen (Gewöhnlich/Selten) und alte App-Stände.
-- Rückweg: drop function if exists public.shop_combine2(text, text, text); drop function if exists public.kh_recipes();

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
    ('ding:laser-gold', 'ding:laser-gold', 2, 'ding:laser2-gold', 'legendaer')
  ) as r(a, b, n, out_item, out_rar); -- kh_recipes = recipeList()
$$;
revoke all on function public.kh_recipes() from public, anon, authenticated;

create or replace function public.shop_combine2(p_a text, p_b text, p_out text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare v_uid uuid := auth.uid(); r record; v_have int; v_left int; x text; v_dupe boolean;
begin
  if v_uid is null then raise exception 'Bitte anmelden'; end if;
  select * into r from public.kh_recipes() k where k.out_item = p_out and ((k.a = p_a and k.b = p_b) or (k.a = p_b and k.b = p_a)) limit 1;
  if r.out_item is null then raise exception 'Dieses Rezept gibt es nicht'; end if;
  perform 1 from public.shop_inventory where user_id = v_uid and item_id in (r.a, r.b) for update;
  if r.a = r.b then
    select coalesce(i.n, 0) into v_have from public.shop_inventory i where i.user_id = v_uid and i.item_id = r.a;
    if coalesce(v_have, 0) < r.n then raise exception 'Dafür brauchst du das Teil %×', r.n; end if;
    update public.shop_inventory set n = n - r.n where user_id = v_uid and item_id = r.a returning n into v_left;
    if v_left <= 0 then delete from public.shop_inventory where user_id = v_uid and item_id = r.a;
      update public.shop_wallets set outfit = outfit - 'ding' where user_id = v_uid and outfit ->> 'ding' = r.a; end if;
  else
    foreach x in array array[r.a, r.b] loop
      update public.shop_inventory set n = n - 1 where user_id = v_uid and item_id = x and n >= 1 returning n into v_left;
      if v_left is null then raise exception 'Dafür brauchst du beide Teile'; end if;
      if v_left <= 0 then delete from public.shop_inventory where user_id = v_uid and item_id = x;
        update public.shop_wallets set outfit = outfit - 'ding' where user_id = v_uid and outfit ->> 'ding' = x; end if;
      v_left := null;
    end loop;
  end if;
  v_dupe := exists (select 1 from public.shop_inventory where user_id = v_uid and item_id = r.out_item);
  insert into public.shop_inventory (user_id, item_id) values (v_uid, r.out_item)
    on conflict (user_id, item_id) do update set n = public.shop_inventory.n + 1;
  insert into public.shop_box_log (user_id, item_id, rarity, dupe, refund) values (v_uid, r.out_item, case when r.out_rar = 'mythisch' then 'legendaer' else r.out_rar end, v_dupe, 0);
  return jsonb_build_object('item', r.out_item, 'rarity', r.out_rar, 'dupe', v_dupe, 'need', r.n, 'a', r.a, 'b', r.b);
end $$;
revoke all on function public.shop_combine2(text, text, text) from public, anon;
grant execute on function public.shop_combine2(text, text, text) to authenticated;

-- Doppel-Laser stehen nicht in der Truhen-Liste: Verwerten/Reparieren holen die Seltenheit dann aus den Rezepten
do $do$
declare f regprocedure; d text;
begin
  foreach f in array array['public.kh_salvage_one(uuid,text)'::regprocedure, 'public.shop_repair(text)'::regprocedure] loop
    d := pg_get_functiondef(f);
    if position('kh_recipes()' in d) = 0 then
      execute replace(d, $q$select rarity into v_rar from public.shop_box_pool where item_id = p_item;$q$,
        $q$select rarity into v_rar from public.shop_box_pool where item_id = p_item;
  if v_rar is null then select k.out_rar into v_rar from public.kh_recipes() k where k.out_item = p_item limit 1; end if;$q$);
    end if;
  end loop;
end $do$;
