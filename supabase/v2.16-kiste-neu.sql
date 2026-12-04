-- v2.16 (Alp 04.12.2026 10:14 „Ja klingt gut mach das so“): Kuh-Kiste lohnender + Waffen-Kiste + doppelte Waffe → +1
-- Kuh-Kiste (40): 59 % Gegenstand (wie bisher, mit Garantie Episch/Legendär), 20 % 1 Glückstrank, 10 % 2 Glückstränke,
--                 10 % 30–80 Dublonen, 1 % legendäre Waffe. Fällig gewordene Garantie zieht immer einen Gegenstand.
-- Waffen-Kiste (80): nur Waffen – 76 % Episch, 23 % Legendär, 1 % Mythisch. Keine Gratis-Kisten.
-- Doppelte Waffe einschmelzen: n ≥ 2 → ein Exemplar weg, Waffe +1 (sicher, höchstens bis +3 – Alp 10:23).
-- Wrack (Alp 10:21 „Ja mach das“): zerbrochene Waffe bleibt als Wrack (shop_wrecks) und lässt sich reparieren: 20/40/80/150/300 Dublonen → wieder +0.
-- Rückweg: drop function public.shop_repair(text); drop table public.shop_wrecks; shop_enhance aus supabase/v2.14-geheime-stufen.sql;
--          drop function public.shop_open_box(text); shop_open_box aus supabase/v2.7-wirtschaft.sql einspielen; drop function public.shop_upgrade_dupe(text);

drop function if exists public.shop_open_box();
create or replace function public.shop_open_box(p_kind text default 'kuh') returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  v_uid uuid := auth.uid(); v_bal int; v_free int; st public.shop_box_state; r float8; v_rar text; v_item text; v_dupe boolean := false; v_ref int := 0;
  v_set text; v_parts text[]; p text; v_cost int := 40; v_daily boolean := false; v_today date := (now() at time zone 'Europe/Berlin')::date;
  v_bonus text; v_amt int := 0; v_luck int; v_waffe boolean := coalesce(p_kind, 'kuh') = 'waffe'; v_pity boolean;
  v_mythic text[] := array['ding:regenbogenklinge','ding:kosmoshammer','ding:einhornlanze']; -- = Mythisch in js/outfits.js (Test prüft)
begin
  if v_uid is null then raise exception 'Bitte anmelden'; end if;
  if coalesce(p_kind, 'kuh') not in ('kuh', 'waffe') then raise exception 'Unbekannte Kiste'; end if;
  insert into public.shop_wallets (user_id, balance) values (v_uid, 0) on conflict (user_id) do nothing;
  select balance, free_boxes into v_bal, v_free from public.shop_wallets where user_id = v_uid for update;
  insert into public.shop_box_state (user_id) values (v_uid) on conflict (user_id) do nothing;
  select * into st from public.shop_box_state where user_id = v_uid for update;
  if v_waffe then v_cost := 80; if v_bal < 80 then raise exception 'Zu wenig Dublonen (80 nötig)'; end if;
  elsif st.last_free is distinct from v_today then v_cost := 0; v_daily := true;
  elsif coalesce(v_free, 0) > 0 then v_cost := 0;
  elsif v_bal < 40 then raise exception 'Zu wenig Dublonen (40 nötig)'; end if;

  if v_waffe then
    r := random();
    v_rar := case when r < 0.01 then 'mythisch' when r < 0.24 then 'legendaer' else 'episch' end;
    if v_rar = 'mythisch' then v_item := v_mythic[1 + floor(random() * array_length(v_mythic, 1))::int];
    else select item_id into v_item from public.shop_box_pool where rarity = v_rar and item_id like 'ding:%'
      and (nur_monat is null or nur_monat = extract(month from now() at time zone 'Europe/Berlin')::int) order by random() limit 1; end if;
  else
    v_pity := st.since_legend + 1 >= 25 or st.since_epic + 1 >= 8;
    r := random();
    if not v_pity and r < 0.20 then v_bonus := 'trank'; v_amt := 1;
    elsif not v_pity and r < 0.30 then v_bonus := 'trank'; v_amt := 2;
    elsif not v_pity and r < 0.40 then v_bonus := 'dub'; v_amt := 30 + floor(random() * 51)::int;
    elsif not v_pity and r < 0.41 then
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
    luck = luck + case when v_bonus = 'trank' then v_amt else 0 end,
    free_boxes = free_boxes - case when v_cost = 0 and not v_daily then 1 else 0 end, updated_at = now()
    where user_id = v_uid returning balance, free_boxes, luck into v_bal, v_free, v_luck;
  update public.shop_box_state set opened = opened + 1, last_free = case when v_daily then v_today else last_free end,
    since_legend = case when v_waffe then since_legend when v_rar in ('legendaer', 'mythisch') then 0 else since_legend + 1 end,
    since_epic = case when v_waffe then since_epic when v_rar in ('episch', 'legendaer', 'mythisch') then 0 else since_epic + 1 end
   where user_id = v_uid;
  return jsonb_build_object('item', v_item, 'rarity', v_rar, 'dupe', v_dupe, 'refund', v_ref, 'balance', v_bal, 'free_boxes', v_free, 'luck', v_luck,
    'bonus', v_bonus, 'amount', v_amt, 'kind', coalesce(p_kind, 'kuh'),
    'set', v_set, 'parts', to_jsonb(v_parts), 'daily', v_daily, 'daily_next', case when v_daily or st.last_free = v_today then false else true end);
end $$;
revoke all on function public.shop_open_box(text) from public, anon;
grant execute on function public.shop_open_box(text) to authenticated;

create or replace function public.shop_upgrade_dupe(p_item text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare v_uid uuid := auth.uid(); inv public.shop_inventory;
begin
  if v_uid is null then raise exception 'Bitte anmelden'; end if;
  if p_item is null or p_item not like 'ding:%' then raise exception 'Nur Waffen lassen sich so aufwerten'; end if;
  select * into inv from public.shop_inventory where user_id = v_uid and item_id = p_item for update;
  if inv.user_id is null or inv.n < 2 then raise exception 'Dafür brauchst du die Waffe doppelt'; end if;
  if inv.plus >= 3 then raise exception 'Mit Doppelten geht es nur bis +3'; end if;
  update public.shop_inventory set n = n - 1, plus = plus + 1, glut = 0 where user_id = v_uid and item_id = p_item returning * into inv;
  if inv.plus >= 4 then perform public.kh_news_add('up', v_uid, p_item, inv.plus, null); end if;
  return jsonb_build_object('item', p_item, 'plus', inv.plus, 'n', inv.n);
end $$;
revoke all on function public.shop_upgrade_dupe(text) from public, anon;
grant execute on function public.shop_upgrade_dupe(text) to authenticated;

-- Wracks: zerbrochene Waffen, reparierbar
create table if not exists public.shop_wrecks (user_id uuid not null references auth.users(id) on delete cascade, item_id text not null, n int not null default 1, primary key (user_id, item_id));
alter table public.shop_wrecks enable row level security;
drop policy if exists shop_wrecks_own on public.shop_wrecks;
create policy shop_wrecks_own on public.shop_wrecks for select to authenticated using (user_id = auth.uid());
revoke all on public.shop_wrecks from public, anon; grant select on public.shop_wrecks to authenticated;

create or replace function public.shop_enhance(p_item text, p_luck boolean default false) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  v_uid uuid := auth.uid(); inv public.shop_inventory; w public.shop_wallets;
  dubs int[] := '{10,20,40,60,100,150,150,150,150,150}'; chances int[] := '{90,65,50,40,25,15,15,15,15,15}'; breaks int[] := '{0,0,10,20,30,50,50,50,50,50}';
  v_dub int; v_ch int; v_new int; v_res text; v_left int;
begin
  if v_uid is null then raise exception 'Bitte anmelden'; end if;
  if p_item is null or p_item not like 'ding:%' then raise exception 'Nur Gegenstände lassen sich uppen'; end if;
  select * into inv from public.shop_inventory where user_id = v_uid and item_id = p_item for update;
  if inv.user_id is null then raise exception 'Diesen Gegenstand hast du nicht.'; end if;
  if inv.plus >= 10 then raise exception 'Höher geht es wirklich nicht.'; end if; -- v2.14: geheime Stufen bis +10
  select * into w from public.shop_wallets where user_id = v_uid for update;
  v_dub := dubs[inv.plus + 1];
  if coalesce(w.balance, 0) < v_dub then raise exception 'Zu wenig Dublonen (% nötig)', v_dub; end if;
  if p_luck and coalesce(w.luck, 0) < 1 then raise exception 'Du hast keinen Glückstrank.'; end if;
  v_ch := least(100, chances[inv.plus + 1] + case when p_luck then 20 else 0 end);
  if random() * 100 < v_ch then v_new := inv.plus + 1; v_res := 'ok';
  elsif p_luck and inv.plus >= 3 and random() * 100 < 25 then v_new := inv.plus - 1; v_res := 'down'; -- v2.9.6: ab +3 fällt sie trotz Trank mit 25 % eine Stufe
  elsif p_luck then v_new := inv.plus; v_res := 'safe';
  elsif random() * 100 < breaks[inv.plus + 1] then v_new := 0; v_res := 'break';
  else v_new := inv.plus; v_res := 'fail'; end if;
  if (v_res = 'ok' and v_new >= 4) or (v_res = 'break' and inv.plus >= 4) then
    perform public.kh_news_add(case when v_res = 'ok' then 'up' else 'break' end, v_uid, p_item, case when v_res = 'ok' then v_new else inv.plus end, null);
  end if;
  if v_res = 'break' then
    insert into public.shop_wrecks (user_id, item_id, n) values (v_uid, p_item, 1) on conflict (user_id, item_id) do update set n = public.shop_wrecks.n + 1; -- v2.16: Wrack bleibt
    update public.shop_inventory set n = n - 1, plus = 0, fx = null, glut = 0 where user_id = v_uid and item_id = p_item returning n into v_left;
    if v_left <= 0 then
      delete from public.shop_inventory where user_id = v_uid and item_id = p_item;
      update public.shop_wallets set outfit = outfit - 'ding' where user_id = v_uid and outfit ->> 'ding' = p_item;
    end if;
  else
    update public.shop_inventory set plus = v_new, glut = 0, fx = case when fx is not null and fx > v_new then null else fx end
     where user_id = v_uid and item_id = p_item;
  end if;
  update public.shop_wallets set balance = balance - v_dub, luck = luck - case when p_luck then 1 else 0 end, updated_at = now()
   where user_id = v_uid returning luck, balance into w.luck, w.balance;
  return jsonb_build_object('result', v_res, 'plus', v_new, 'chance', v_ch, 'luck', w.luck, 'balance', w.balance, 'left', coalesce(v_left, inv.n));
end $$;

create or replace function public.shop_repair(p_item text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare v_uid uuid := auth.uid(); v_rar text; v_cost int; v_bal int; v_left int;
begin
  if v_uid is null then raise exception 'Bitte anmelden'; end if;
  select rarity into v_rar from public.shop_box_pool where item_id = p_item;
  if v_rar is null and p_item in ('ding:regenbogenklinge','ding:kosmoshammer','ding:einhornlanze') then v_rar := 'mythisch'; end if;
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
