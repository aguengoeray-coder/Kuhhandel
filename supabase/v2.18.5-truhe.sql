-- v2.18.5 (Alp 04.12.2026 „eine Kiste, weniger Tränke – Go“): nur noch eine Truhe (60 Dublonen).
--   6 % Glückstrank (vorher 20 % + 10 % doppelt), 1 % großer Trank, 8 % Dublonen, sonst ein Gegenstand:
--   55 % gewöhnlich, 30 % selten, 12 % episch, 3 % legendär; fast jeder zweite Gegenstand eine Waffe. Garantie bleibt (8 Episch / 25 Legendär).
--   Die Waffen-Kiste (p_kind 'waffe') bleibt für alte App-Stände technisch erhalten, die App zeigt sie nicht mehr.
-- Rückweg: shop_open_box aus supabase/v2.17-grosser-trank.sql neu einspielen.

create or replace function public.shop_open_box(p_kind text default 'kuh') returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  v_uid uuid := auth.uid(); v_bal int; v_free int; st public.shop_box_state; r float8; v_rar text; v_item text; v_dupe boolean := false; v_ref int := 0;
  v_set text; v_parts text[]; p text; v_cost int := 60; v_daily boolean := false; v_today date := (now() at time zone 'Europe/Berlin')::date;
  v_bonus text; v_amt int := 0; v_luck int; v_big int; v_waffe boolean := coalesce(p_kind, 'kuh') = 'waffe'; v_pity boolean;
  v_mythic text[] := array['ding:regenbogenklinge','ding:kosmoshammer','ding:einhornlanze']; -- = Mythisch in js/outfits.js (Test prüft)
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
  elsif v_bal < 60 then raise exception 'Zu wenig Dublonen (60 nötig)'; end if;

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
    if not v_pity and r < 0.06 then v_bonus := 'trank'; v_amt := 1;
    elsif not v_pity and r < 0.07 then v_bonus := 'trankgross'; v_amt := 1;
    elsif not v_pity and r < 0.15 then v_bonus := 'dub'; v_amt := 30 + floor(random() * 51)::int;
    elsif random() < 0.005 then
      select set_id, parts into v_set, v_parts from public.shop_box_sets
        where nur_monat is null or nur_monat = extract(month from now() at time zone 'Europe/Berlin')::int order by random() limit 1;
    end if;
    if v_bonus is null and v_set is null then
      r := random();
      v_rar := case when r < 0.03 then 'legendaer' when r < 0.15 then 'episch' when r < 0.45 then 'selten' else 'gewoehnlich' end;
      if st.since_legend + 1 >= 25 then v_rar := 'legendaer';
      elsif st.since_epic + 1 >= 8 and v_rar in ('gewoehnlich','selten') then v_rar := 'episch'; end if;
      if random() < 0.45 then -- fast jeder zweite Gegenstand ist eine Waffe
        select item_id into v_item from public.shop_box_pool where rarity = v_rar and item_id like 'ding:%'
          and (nur_monat is null or nur_monat = extract(month from now() at time zone 'Europe/Berlin')::int) order by random() limit 1;
      end if;
      if v_item is null then
        select item_id into v_item from public.shop_box_pool where rarity = v_rar
          and (nur_monat is null or nur_monat = extract(month from now() at time zone 'Europe/Berlin')::int) order by random() limit 1;
      end if;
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
