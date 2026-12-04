-- v2.18 (Alp 04.12.2026): Zweihand-Waffen – 5 neue legendäre (Kisten + Schmiede) und 2 neue mythische (Schmiede + Waffen-Kiste).
-- Die Liste der Mythischen steht jetzt an EINER Stelle: public.kh_mythic() (vorher in 5 Funktionen kopiert).
-- Rückweg: delete from public.shop_box_pool where item_id in ('ding:ritterwacht','ding:zwillingsklingen','ding:zwillingsaexte','ding:schattendolche','ding:bauernkrieger');
--          kh_mythic() auf die alten 3 zurücksetzen (die Funktionen unten lesen sie nur).

insert into public.shop_box_pool (item_id, rarity) values
  ('ding:ritterwacht', 'legendaer'),
  ('ding:zwillingsklingen', 'legendaer'),
  ('ding:zwillingsaexte', 'legendaer'),
  ('ding:schattendolche', 'legendaer'),
  ('ding:bauernkrieger', 'legendaer')
on conflict (item_id) do update set rarity = excluded.rarity;

create or replace function public.kh_mythic() returns text[] language sql immutable set search_path = public as $$
  select array['ding:regenbogenklinge','ding:kosmoshammer','ding:einhornlanze','ding:sternenklingen','ding:drachenwacht']; -- kh_mythic = Mythisch in js/outfits.js (Test prüft)
$$;
revoke all on function public.kh_mythic() from public, anon, authenticated;

create or replace function public.kh_news_myth() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if new.item_id = any(public.kh_mythic()) then perform public.kh_news_add('myth', new.user_id, new.item_id, null, null); end if;
  return new;
end $$;
revoke all on function public.kh_news_myth() from public, anon, authenticated;

create or replace function public.kh_salvage_one(p_uid uuid, p_item text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare inv public.shop_inventory; v_rar text; v_dub int; v_pot boolean; v_left int; w public.shop_wallets;
begin
  select * into inv from public.shop_inventory where user_id = p_uid and item_id = p_item for update;
  if inv.user_id is null then raise exception 'Das Teil hast du nicht'; end if;
  select * into w from public.shop_wallets where user_id = p_uid for update;
  if inv.n <= 1 and (coalesce(w.outfit, '{}'::jsonb) ->> split_part(p_item, ':', 1)) = p_item then raise exception 'Was du trägst, kannst du nicht verwerten'; end if;
  select rarity into v_rar from public.shop_box_pool where item_id = p_item;
  if v_rar is null and p_item = any(public.kh_mythic()) then v_rar := 'mythisch'; end if;
  if v_rar is null then raise exception 'Dieses Teil lässt sich nicht verwerten'; end if;
  v_dub := case v_rar when 'gewoehnlich' then 2 when 'selten' then 5 when 'episch' then 10 when 'legendaer' then 25 else 60 end;
  v_pot := random() * 100 < case v_rar when 'gewoehnlich' then 5 when 'selten' then 5 when 'episch' then 10 when 'legendaer' then 20 else 35 end;
  update public.shop_inventory set n = n - 1 where user_id = p_uid and item_id = p_item returning n into v_left;
  if v_left <= 0 then delete from public.shop_inventory where user_id = p_uid and item_id = p_item; end if;
  update public.shop_wallets set balance = balance + v_dub, luck = luck + case when v_pot then 1 else 0 end, updated_at = now()
   where user_id = p_uid returning balance, luck into w.balance, w.luck;
  return jsonb_build_object('item', p_item, 'rarity', v_rar, 'dublonen', v_dub, 'potion', v_pot, 'left', v_left, 'balance', w.balance, 'luck', w.luck);
end $$;
revoke all on function public.kh_salvage_one(uuid, text) from public, anon, authenticated;

create or replace function public.shop_combine(p_a text, p_b text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  v_uid uuid := auth.uid(); ra text; rb text; v_next text; v_item text; v_dupe boolean; v_left int; x text;
  v_mythic text[] := public.kh_mythic();
begin
  if v_uid is null then raise exception 'Bitte anmelden'; end if;
  if p_a is null or p_b is null or p_a not like 'ding:%' or p_b not like 'ding:%' then raise exception 'Nur Gegenstände lassen sich schmieden'; end if;
  select rarity into ra from public.shop_box_pool where item_id = p_a;
  select rarity into rb from public.shop_box_pool where item_id = p_b;
  if ra is null or rb is null or ra <> rb then raise exception 'Beide Gegenstände brauchen dieselbe Seltenheit'; end if;
  v_next := case ra when 'gewoehnlich' then 'selten' when 'selten' then 'episch' when 'episch' then 'legendaer' when 'legendaer' then 'mythisch' else null end;
  if v_next is null then raise exception 'Höher geht es nicht'; end if;
  if v_next = 'mythisch' and p_a <> p_b then raise exception 'Für Mythisch brauchst du zweimal denselben legendären Gegenstand'; end if;
  perform 1 from public.shop_inventory where user_id = v_uid and item_id in (p_a, p_b) for update;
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
  if v_next = 'mythisch' then
    v_item := v_mythic[1 + floor(random() * array_length(v_mythic, 1))::int];
  else
    select item_id into v_item from public.shop_box_pool where rarity = v_next and item_id like 'ding:%'
      and (nur_monat is null or nur_monat = extract(month from now() at time zone 'Europe/Berlin')::int) order by random() limit 1;
  end if;
  v_dupe := exists (select 1 from public.shop_inventory where user_id = v_uid and item_id = v_item);
  insert into public.shop_inventory (user_id, item_id) values (v_uid, v_item)
    on conflict (user_id, item_id) do update set n = public.shop_inventory.n + 1;
  insert into public.shop_box_log (user_id, item_id, rarity, dupe, refund) values (v_uid, v_item, case when v_next = 'mythisch' then 'legendaer' else v_next end, v_dupe, 0);
  return jsonb_build_object('item', v_item, 'rarity', v_next, 'dupe', v_dupe, 'used', jsonb_build_array(p_a, p_b));
end $$;
revoke all on function public.shop_combine(text, text) from public, anon;
grant execute on function public.shop_combine(text, text) to authenticated;

create or replace function public.shop_repair(p_item text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare v_uid uuid := auth.uid(); v_rar text; v_cost int; v_bal int; v_left int;
begin
  if v_uid is null then raise exception 'Bitte anmelden'; end if;
  select rarity into v_rar from public.shop_box_pool where item_id = p_item;
  if v_rar is null and p_item = any(public.kh_mythic()) then v_rar := 'mythisch'; end if;
  if v_rar is null then raise exception 'Unbekannte Waffe'; end if;
  v_cost := case v_rar when 'gewoehnlich' then 20 when 'selten' then 40 when 'episch' then 80 when 'legendaer' then 150 else 300 end;
  update public.shop_wrecks set n = n - 1 where user_id = v_uid and item_id = p_item and n > 0 returning n into v_left;
  if v_left is null then raise exception 'Kein Wrack davon da'; end if;
  if v_left <= 0 then delete from public.shop_wrecks where user_id = v_uid and item_id = p_item; end if;
  select balance into v_bal from public.shop_wallets where user_id = v_uid for update;
  if coalesce(v_bal, 0) < v_cost then raise exception 'Zu wenig Dublonen (% nötig)', v_cost; end if;
  update public.shop_wallets set balance = balance - v_cost, updated_at = now() where user_id = v_uid returning balance into v_bal;
  insert into public.shop_inventory (user_id, item_id) values (v_uid, p_item) on conflict (user_id, item_id) do update set n = public.shop_inventory.n + 1;
  return jsonb_build_object('item', p_item, 'cost', v_cost, 'balance', v_bal, 'wrecks', greatest(v_left, 0));
end $$;
revoke all on function public.shop_repair(text) from public, anon;
grant execute on function public.shop_repair(text) to authenticated;

create or replace function public.shop_open_box(p_kind text default 'kuh') returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  v_uid uuid := auth.uid(); v_bal int; v_free int; st public.shop_box_state; r float8; v_rar text; v_item text; v_dupe boolean := false; v_ref int := 0;
  v_set text; v_parts text[]; p text; v_cost int := 40; v_daily boolean := false; v_today date := (now() at time zone 'Europe/Berlin')::date;
  v_bonus text; v_amt int := 0; v_luck int; v_big int; v_waffe boolean := coalesce(p_kind, 'kuh') = 'waffe'; v_pity boolean;
  v_mythic text[] := public.kh_mythic();
begin
  if v_uid is null then raise exception 'Bitte anmelden'; end if;
  if coalesce(p_kind, 'kuh') not in ('kuh', 'waffe') then raise exception 'Unbekannte Kiste'; end if;
  insert into public.shop_wallets (user_id, balance) values (v_uid, 0) on conflict (user_id) do nothing;
  select balance, free_boxes into v_bal, v_free from public.shop_wallets where user_id = v_uid for update;
  insert into public.shop_box_state (user_id) values (v_uid) on conflict (user_id) do nothing;
  select * into st from public.shop_box_state where user_id = v_uid for update;
  if v_waffe then v_cost := 120; if v_bal < 120 then raise exception 'Zu wenig Dublonen (120 nötig)'; end if;
  elsif st.last_free is distinct from v_today then v_cost := 0; v_daily := true;
  elsif coalesce(v_free, 0) > 0 then v_cost := 0;
  elsif v_bal < 40 then raise exception 'Zu wenig Dublonen (40 nötig)'; end if;

  if v_waffe then
    r := random();
    v_rar := case when r < 0.01 then 'mythisch' when r < 0.11 then 'legendaer' when r < 0.14 then 'gross' else 'episch' end;
    if st.since_wlegend + 1 >= 15 and v_rar not in ('legendaer', 'mythisch') then v_rar := 'legendaer'; end if; -- Garantie
    if v_rar = 'gross' then v_rar := null; v_bonus := 'trankgross'; v_amt := 1;
    elsif v_rar = 'mythisch' then v_item := v_mythic[1 + floor(random() * array_length(v_mythic, 1))::int];
    else select item_id into v_item from public.shop_box_pool where rarity = v_rar and item_id like 'ding:%'
      and (nur_monat is null or nur_monat = extract(month from now() at time zone 'Europe/Berlin')::int) order by random() limit 1; end if;
  else
    v_pity := st.since_legend + 1 >= 25 or st.since_epic + 1 >= 8;
    r := random();
    if not v_pity and r < 0.20 then v_bonus := 'trank'; v_amt := 1;
    elsif not v_pity and r < 0.30 then v_bonus := 'trank'; v_amt := 2;
    elsif not v_pity and r < 0.32 then v_bonus := 'trankgross'; v_amt := 1; -- v2.17: großer Glückstrank 2 %
    elsif not v_pity and r < 0.42 then v_bonus := 'dub'; v_amt := 30 + floor(random() * 51)::int;
    elsif not v_pity and r < 0.43 then
      v_rar := 'legendaer';
      select item_id into v_item from public.shop_box_pool where rarity = 'legendaer' and item_id like 'ding:%'
        and (nur_monat is null or nur_monat = extract(month from now() at time zone 'Europe/Berlin')::int) order by random() limit 1;
    elsif random() < 0.005 then
      select set_id, parts into v_set, v_parts from public.shop_box_sets
        where nur_monat is null or nur_monat = extract(month from now() at time zone 'Europe/Berlin')::int order by random() limit 1;
    end if;
    if v_bonus is null and v_item is null and v_set is null then
      r := random();
      v_rar := case when r < 0.03 then 'legendaer' when r < 0.13 then 'episch' when r < 0.40 then 'selten' else 'gewoehnlich' end;
      if st.since_legend + 1 >= 25 then v_rar := 'legendaer';
      elsif st.since_epic + 1 >= 8 and v_rar in ('gewoehnlich','selten') then v_rar := 'episch'; end if;
      select item_id into v_item from public.shop_box_pool where rarity = v_rar
        and (nur_monat is null or nur_monat = extract(month from now() at time zone 'Europe/Berlin')::int) order by random() limit 1;
    end if;
  end if;

  if v_set is not null then
    v_rar := 'legendaer'; v_item := v_parts[1];
    foreach p in array v_parts loop
      insert into public.shop_inventory (user_id, item_id) values (v_uid, p) on conflict (user_id, item_id) do update set n = public.shop_inventory.n + 1;
      insert into public.shop_box_log (user_id, item_id, rarity, dupe, refund) values (v_uid, p, 'legendaer', false, 0);
    end loop;
  elsif v_item is not null then
    v_dupe := exists (select 1 from public.shop_inventory where user_id = v_uid and item_id = v_item);
    if v_dupe then
      v_ref := case v_rar when 'gewoehnlich' then 2 when 'selten' then 5 when 'episch' then 10 when 'legendaer' then 25 else 60 end;
      update public.shop_inventory set n = n + 1 where user_id = v_uid and item_id = v_item;
    else
      insert into public.shop_inventory (user_id, item_id) values (v_uid, v_item);
    end if;
    insert into public.shop_box_log (user_id, item_id, rarity, dupe, refund) values (v_uid, v_item, case when v_rar = 'mythisch' then 'legendaer' else v_rar end, v_dupe, v_ref);
  end if;

  update public.shop_wallets set balance = balance - v_cost + v_ref + case when v_bonus = 'dub' then v_amt else 0 end,
    luck = luck + case when v_bonus = 'trank' then v_amt else 0 end, luck_big = luck_big + case when v_bonus = 'trankgross' then v_amt else 0 end,
    free_boxes = free_boxes - case when v_cost = 0 and not v_daily then 1 else 0 end, updated_at = now()
    where user_id = v_uid returning balance, free_boxes, luck, luck_big into v_bal, v_free, v_luck, v_big;
  update public.shop_box_state set opened = opened + 1, last_free = case when v_daily then v_today else last_free end,
    since_wlegend = case when not v_waffe then since_wlegend when v_rar in ('legendaer', 'mythisch') then 0 else since_wlegend + 1 end,
    since_legend = case when v_waffe then since_legend when v_rar in ('legendaer', 'mythisch') then 0 else since_legend + 1 end,
    since_epic = case when v_waffe then since_epic when v_rar in ('episch', 'legendaer', 'mythisch') then 0 else since_epic + 1 end
   where user_id = v_uid;
  return jsonb_build_object('item', v_item, 'rarity', v_rar, 'dupe', v_dupe, 'refund', v_ref, 'balance', v_bal, 'free_boxes', v_free, 'luck', v_luck, 'luck_big', v_big,
    'bonus', v_bonus, 'amount', v_amt, 'kind', coalesce(p_kind, 'kuh'),
    'since_wlegend', case when v_waffe then (case when v_rar in ('legendaer', 'mythisch') then 0 else st.since_wlegend + 1 end) else st.since_wlegend end, 'set', v_set, 'parts', to_jsonb(v_parts), 'daily', v_daily, 'daily_next', case when v_daily or st.last_free = v_today then false else true end);
end $$;
revoke all on function public.shop_open_box(text) from public, anon;
grant execute on function public.shop_open_box(text) to authenticated;
