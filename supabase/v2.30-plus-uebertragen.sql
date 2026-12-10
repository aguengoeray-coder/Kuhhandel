-- v2.30 (Alp 10.12.): Beim Verschmelzen von Waffen geht die höchste +Stufe der verbrauchten Teile mit −1 auf das neue Teil über
-- (z. B. 2× Donnerhammer +10 → Kosmos-Hammer +9). Hat man das neue Teil schon, bleibt die höhere Stufe.
-- Übrig gebliebene Exemplare der verbrauchten Waffe behalten ihre Stufe (die Stufe gehört zur Waffe, nicht zum Exemplar).
-- Rückweg: supabase/v2.18.4-rezepte.sql (shop_combine) und supabase/v2.21-rezepte.sql (shop_combine2) erneut ausführen.

create or replace function public.shop_combine(p_a text, p_b text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  v_uid uuid := auth.uid(); ra text; rb text; v_next text; v_item text; v_dupe boolean; v_left int; x text; v_need int := 1; v_have int; v_carry int; v_plus int;
begin
  if v_uid is null then raise exception 'Bitte anmelden'; end if;
  if p_a is null or p_b is null or p_a not like 'ding:%' or p_b not like 'ding:%' then raise exception 'Nur Gegenstände lassen sich schmieden'; end if;
  select rarity into ra from public.shop_box_pool where item_id = p_a;
  select rarity into rb from public.shop_box_pool where item_id = p_b;
  if ra is null or rb is null or ra <> rb then raise exception 'Beide Gegenstände brauchen dieselbe Seltenheit'; end if;
  v_next := case ra when 'gewoehnlich' then 'selten' when 'selten' then 'episch' when 'episch' then 'legendaer' when 'legendaer' then 'mythisch' else null end;
  if v_next is null then raise exception 'Höher geht es nicht'; end if;
  perform 1 from public.shop_inventory where user_id = v_uid and item_id in (p_a, p_b) for update;
  select greatest(0, coalesce(max(plus), 0) - 1) into v_carry from public.shop_inventory where user_id = v_uid and item_id in (p_a, p_b);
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
  insert into public.shop_inventory (user_id, item_id, plus) values (v_uid, v_item, v_carry)
    on conflict (user_id, item_id) do update set n = public.shop_inventory.n + 1, plus = greatest(coalesce(public.shop_inventory.plus, 0), excluded.plus)
    returning plus into v_plus;
  insert into public.shop_box_log (user_id, item_id, rarity, dupe, refund) values (v_uid, v_item, case when v_next = 'mythisch' then 'legendaer' else v_next end, v_dupe, 0);
  return jsonb_build_object('item', v_item, 'rarity', v_next, 'dupe', v_dupe, 'used', case when v_need > 1 then to_jsonb(array_fill(p_a, array[v_need])) else jsonb_build_array(p_a, p_b) end, 'need', v_need, 'plus', coalesce(v_plus, 0), 'carry', v_carry);
end $$;
revoke all on function public.shop_combine(text, text) from public, anon;
grant execute on function public.shop_combine(text, text) to authenticated;

create or replace function public.shop_combine2(p_a text, p_b text, p_out text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare v_uid uuid := auth.uid(); r record; v_have int; v_left int; x text; v_dupe boolean; v_carry int; v_plus int;
begin
  if v_uid is null then raise exception 'Bitte anmelden'; end if;
  select * into r from public.kh_recipes() k where k.out_item = p_out and ((k.a = p_a and k.b = p_b) or (k.a = p_b and k.b = p_a)) limit 1;
  if r.out_item is null then raise exception 'Dieses Rezept gibt es nicht'; end if;
  perform 1 from public.shop_inventory where user_id = v_uid and item_id in (r.a, r.b) for update;
  select greatest(0, coalesce(max(plus), 0) - 1) into v_carry from public.shop_inventory where user_id = v_uid and item_id in (r.a, r.b);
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
  insert into public.shop_inventory (user_id, item_id, plus) values (v_uid, r.out_item, v_carry)
    on conflict (user_id, item_id) do update set n = public.shop_inventory.n + 1, plus = greatest(coalesce(public.shop_inventory.plus, 0), excluded.plus)
    returning plus into v_plus;
  insert into public.shop_box_log (user_id, item_id, rarity, dupe, refund) values (v_uid, r.out_item, case when r.out_rar = 'mythisch' then 'legendaer' else r.out_rar end, v_dupe, 0);
  return jsonb_build_object('item', r.out_item, 'rarity', r.out_rar, 'dupe', v_dupe, 'need', r.n, 'a', r.a, 'b', r.b, 'plus', coalesce(v_plus, 0), 'carry', v_carry);
end $$;
revoke all on function public.shop_combine2(text, text, text) from public, anon;
grant execute on function public.shop_combine2(text, text, text) to authenticated;
