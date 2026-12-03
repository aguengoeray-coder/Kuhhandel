-- v2.5 (Alp 03.12.2026): Shop „Taverne“ – neue Schmiede-Regeln, Verwerten, Effekt wählen, Angebot des Tages
-- Verstärken: Chance 75/55/50/40/25/15 % (+10 % Glückstrank), Kosten Essenz (= Spalte staub) 2/3/5/8/12/20 + Dublonen 10/15/20/30/40/60.
--   Fehlschlag mit Trank: fällt 1–3 Stufen (nie unter +0). Ohne Trank: Bruchgefahr 0/5/10/20/30/50 % (je Ausgangsstufe +0 … +5), sonst bleibt die Stufe.
--   Bruch = ein Exemplar ist weg (letztes Exemplar: Gegenstand weg, wird ausgezogen). Schmiedeglut entfällt.
-- Rückweg: shop_enhance + shop_public_outfits aus supabase/v2.3-schmiede.sql, shop_buy_set aus supabase/v2.1.1-kiste-preise.sql wieder einspielen;
--          drop function shop_salvage(text), shop_set_fx(text, int), shop_daily_offer(); alter table shop_inventory drop column fx;

alter table public.shop_inventory add column if not exists fx int; -- gezeigte Leuchtstufe (null = höchste erreichte, 0 = aus)

-- 1) Verstärken
create or replace function public.shop_enhance(p_item text, p_luck boolean default false) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  v_uid uuid := auth.uid(); inv public.shop_inventory; w public.shop_wallets;
  costs int[] := '{2,3,5,8,12,20}'; dubs int[] := '{10,15,20,30,40,60}'; chances int[] := '{75,55,50,40,25,15}'; breaks int[] := '{0,5,10,20,30,50}';
  v_cost int; v_dub int; v_ch int; v_new int; v_res text; v_left int;
begin
  if v_uid is null then raise exception 'Bitte anmelden'; end if;
  if p_item is null or p_item not like 'ding:%' then raise exception 'Nur Gegenstände lassen sich verstärken'; end if;
  select * into inv from public.shop_inventory where user_id = v_uid and item_id = p_item for update;
  if inv.user_id is null then raise exception 'Diesen Gegenstand hast du nicht.'; end if;
  if inv.plus >= 6 then raise exception 'Schon auf +6 – mehr geht nicht.'; end if;
  select * into w from public.shop_wallets where user_id = v_uid for update;
  v_cost := costs[inv.plus + 1]; v_dub := dubs[inv.plus + 1];
  if coalesce(w.staub, 0) < v_cost then raise exception 'Zu wenig Essenz (% nötig)', v_cost; end if;
  if coalesce(w.balance, 0) < v_dub then raise exception 'Zu wenig Dublonen (% nötig)', v_dub; end if;
  if p_luck and coalesce(w.luck, 0) < 1 then raise exception 'Du hast keinen Glückstrank.'; end if;
  v_ch := chances[inv.plus + 1] + case when p_luck then 10 else 0 end;
  if random() * 100 < v_ch then v_new := inv.plus + 1; v_res := 'ok';
  elsif p_luck then v_new := greatest(0, inv.plus - (1 + floor(random() * 3))::int); v_res := case when v_new < inv.plus then 'down' else 'fail' end;
  elsif random() * 100 < breaks[inv.plus + 1] then v_new := 0; v_res := 'break';
  else v_new := inv.plus; v_res := 'fail'; end if;
  if v_res = 'break' then
    update public.shop_inventory set n = n - 1, plus = 0, fx = null, glut = 0 where user_id = v_uid and item_id = p_item returning n into v_left;
    if v_left <= 0 then
      delete from public.shop_inventory where user_id = v_uid and item_id = p_item;
      update public.shop_wallets set outfit = outfit - 'ding' where user_id = v_uid and outfit ->> 'ding' = p_item;
    end if;
  else
    update public.shop_inventory set plus = v_new, glut = 0, fx = case when fx is not null and fx > v_new then null else fx end
     where user_id = v_uid and item_id = p_item;
  end if;
  update public.shop_wallets set staub = staub - v_cost, balance = balance - v_dub, luck = luck - case when p_luck then 1 else 0 end, updated_at = now()
   where user_id = v_uid returning staub, luck, balance into w.staub, w.luck, w.balance;
  return jsonb_build_object('result', v_res, 'plus', v_new, 'chance', v_ch, 'staub', w.staub, 'luck', w.luck, 'balance', w.balance, 'left', coalesce(v_left, inv.n));
end $$;

-- 2) Verwerten: ein Exemplar → Essenz 1/2/5/15/40 (nach Seltenheit), mit Glück ein Glückstrank (5/5/10/20/35 %)
create or replace function public.shop_salvage(p_item text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  v_uid uuid := auth.uid(); inv public.shop_inventory; v_rar text; v_ess int; v_pot boolean; v_left int; w public.shop_wallets;
  v_mythic text[] := array['ding:regenbogenklinge','ding:kosmoshammer','ding:einhornlanze'];
begin
  if v_uid is null then raise exception 'Bitte anmelden'; end if;
  select * into inv from public.shop_inventory where user_id = v_uid and item_id = p_item for update;
  if inv.user_id is null then raise exception 'Das Teil hast du nicht'; end if;
  select * into w from public.shop_wallets where user_id = v_uid for update;
  if inv.n <= 1 and (coalesce(w.outfit, '{}'::jsonb) ->> split_part(p_item, ':', 1)) = p_item then raise exception 'Was du trägst, kannst du nicht verwerten'; end if;
  select rarity into v_rar from public.shop_box_pool where item_id = p_item;
  if v_rar is null and p_item = any(v_mythic) then v_rar := 'mythisch'; end if;
  if v_rar is null then raise exception 'Dieses Teil lässt sich nicht verwerten'; end if;
  v_ess := case v_rar when 'gewoehnlich' then 1 when 'selten' then 2 when 'episch' then 5 when 'legendaer' then 15 else 40 end;
  v_pot := random() * 100 < case v_rar when 'gewoehnlich' then 5 when 'selten' then 5 when 'episch' then 10 when 'legendaer' then 20 else 35 end;
  update public.shop_inventory set n = n - 1 where user_id = v_uid and item_id = p_item returning n into v_left;
  if v_left <= 0 then delete from public.shop_inventory where user_id = v_uid and item_id = p_item; end if;
  update public.shop_wallets set staub = staub + v_ess, luck = luck + case when v_pot then 1 else 0 end, updated_at = now()
   where user_id = v_uid returning staub, luck into w.staub, w.luck;
  return jsonb_build_object('item', p_item, 'rarity', v_rar, 'essenz', v_ess, 'potion', v_pot, 'left', v_left, 'staub', w.staub, 'luck', w.luck);
end $$;

-- 3) Leuchteffekt wählen: 0 = aus, 1 … erreichte Stufe; null = immer die höchste
create or replace function public.shop_set_fx(p_item text, p_level int) returns jsonb
language plpgsql security definer set search_path = public as $$
declare v_uid uuid := auth.uid(); v_plus int;
begin
  if v_uid is null then raise exception 'Bitte anmelden'; end if;
  select plus into v_plus from public.shop_inventory where user_id = v_uid and item_id = p_item for update;
  if v_plus is null then raise exception 'Das Teil hast du nicht'; end if;
  if p_level is not null and (p_level < 0 or p_level > v_plus) then raise exception 'Diese Stufe hast du noch nicht'; end if;
  update public.shop_inventory set fx = case when p_level = v_plus then null else p_level end where user_id = v_uid and item_id = p_item;
  return jsonb_build_object('item', p_item, 'fx', coalesce(p_level, v_plus));
end $$;

-- 4) Mitspieler sehen den gewählten Effekt
create or replace function public.shop_public_outfits(p_ids uuid[])
returns table(user_id uuid, active_avatar text, outfit jsonb)
language sql stable security definer set search_path = public as $$
  select w.user_id, w.active_avatar,
    case when exists (select 1 from public.shop_inventory i where i.user_id = w.user_id and coalesce(i.fx, i.plus) > 0)
      then coalesce(w.outfit, '{}'::jsonb) || jsonb_build_object('plus', (select jsonb_object_agg(i.item_id, coalesce(i.fx, i.plus)) from public.shop_inventory i where i.user_id = w.user_id and coalesce(i.fx, i.plus) > 0))
      else w.outfit end
  from public.shop_wallets w where w.user_id = any(p_ids) limit 50;
$$;

-- 5) Angebot des Tages: ein kaufbares Set, 20/30/40 % billiger, wechselt um Mitternacht (Berlin)
create or replace function public.shop_daily_offer() returns jsonb
language sql stable security definer set search_path = public as $$
  with d as (select (now() at time zone 'Europe/Berlin')::date as t),
  s as (select set_id, row_number() over (order by set_id) - 1 as k, count(*) over () as c from public.shop_box_sets
        where set_id <> 'goldkuh' and (nur_monat is null or nur_monat = extract(month from now() at time zone 'Europe/Berlin')::int))
  select jsonb_build_object('set', s.set_id, 'pct', 20 + 10 * (abs(hashtext((select t from d)::text || 'p')) % 3), 'day', (select t from d))
    from s where s.k = abs(hashtext((select t from d)::text)) % s.c;
$$;

create or replace function public.shop_buy_set(p_set text)
returns jsonb
language plpgsql security definer set search_path = public
as $$
declare v_uid uuid := auth.uid(); v_parts text[]; v_month int; v_bal int; v_price int; v_offer jsonb := public.shop_daily_offer(); v_pct int := 0;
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
  if v_offer ->> 'set' = p_set then v_pct := (v_offer ->> 'pct')::int; v_price := round(v_price * (100 - v_pct) / 100.0)::int; end if;
  insert into public.shop_wallets (user_id, balance) values (v_uid, 0) on conflict (user_id) do nothing;
  select balance into v_bal from public.shop_wallets where user_id = v_uid for update;
  if v_bal < v_price then raise exception 'Nicht genügend Dublonen'; end if;
  update public.shop_wallets set balance = balance - v_price, updated_at = now() where user_id = v_uid returning balance into v_bal;
  insert into public.shop_inventory (user_id, item_id) select v_uid, x from unnest(v_parts) x on conflict (user_id, item_id) do nothing;
  return jsonb_build_object('set', p_set, 'price', v_price, 'pct', v_pct, 'balance', v_bal);
end $$;

revoke all on function public.shop_salvage(text) from public, anon;
revoke all on function public.shop_set_fx(text, int) from public, anon;
revoke all on function public.shop_daily_offer() from public, anon;
grant execute on function public.shop_salvage(text) to authenticated;
grant execute on function public.shop_set_fx(text, int) to authenticated;
grant execute on function public.shop_daily_offer() to authenticated;
