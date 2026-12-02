-- v2.3 (Alp 02.12.2026): Schmiede – Schmiedestaub, Plus +1…+6 mit Risiko, Glückstrank, Schmiedeglut
-- Rückweg: alter table shop_wallets drop column staub, drop column luck; alter table shop_inventory drop column plus, drop column glut;
--          drop function shop_enhance(text, boolean), shop_buy_luck(); drop table shop_staub_log;
--          shop_open_box + shop_credit_game + shop_public_outfits aus supabase/v2.1-kiste-neue-sets.sql / v0.55 / v0.91 wieder einspielen.

alter table public.shop_wallets add column if not exists staub int not null default 0;
alter table public.shop_wallets add column if not exists luck int not null default 0;
alter table public.shop_inventory add column if not exists plus int not null default 0;
alter table public.shop_inventory add column if not exists glut int not null default 0;

create table if not exists public.shop_staub_log (
  game_id uuid not null, player_id uuid not null, amount int not null, created_at timestamptz not null default now(),
  primary key (game_id, player_id));
alter table public.shop_staub_log enable row level security;
drop policy if exists shop_staub_log_own on public.shop_staub_log;
create policy shop_staub_log_own on public.shop_staub_log for select to authenticated using (player_id = auth.uid());
revoke all on public.shop_staub_log from anon, authenticated;
grant select on public.shop_staub_log to authenticated;

-- 1) Kiste: Doppelte geben Schmiedestaub (grau 1, blau 2, lila 5, gold 15) statt Dublonen
create or replace function public.shop_open_box() returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  v_uid uuid := auth.uid(); v_bal int; v_free int; st public.shop_box_state; r float8; v_rar text; v_item text; v_dupe boolean; v_staub int := 0; v_st int;
  v_set text; v_parts text[]; p text; v_cost int := 40; v_daily boolean := false; v_today date := (now() at time zone 'Europe/Berlin')::date;
begin
  if v_uid is null then raise exception 'Bitte anmelden'; end if;
  insert into public.shop_wallets (user_id, balance) values (v_uid, 0) on conflict (user_id) do nothing;
  select balance, free_boxes into v_bal, v_free from public.shop_wallets where user_id = v_uid for update;
  insert into public.shop_box_state (user_id) values (v_uid) on conflict (user_id) do nothing;
  select * into st from public.shop_box_state where user_id = v_uid for update;
  if st.last_free is distinct from v_today then v_cost := 0; v_daily := true;
  elsif coalesce(v_free, 0) > 0 then v_cost := 0;
  elsif v_bal < 40 then raise exception 'Zu wenig Dublonen (40 nötig)'; end if;
  if random() < 0.005 then
    select set_id, parts into v_set, v_parts from public.shop_box_sets
      where nur_monat is null or nur_monat = extract(month from now() at time zone 'Europe/Berlin')::int order by random() limit 1;
  end if;
  if v_set is not null then
    v_rar := 'legendaer'; v_item := v_parts[1]; v_dupe := false;
    foreach p in array v_parts loop
      insert into public.shop_inventory (user_id, item_id) values (v_uid, p) on conflict (user_id, item_id) do update set n = public.shop_inventory.n + 1;
      insert into public.shop_box_log (user_id, item_id, rarity, dupe, refund) values (v_uid, p, 'legendaer', false, 0);
    end loop;
  else
    r := random();
    v_rar := case when r < 0.03 then 'legendaer' when r < 0.13 then 'episch' when r < 0.40 then 'selten' else 'gewoehnlich' end;
    if st.since_legend + 1 >= 25 then v_rar := 'legendaer';
    elsif st.since_epic + 1 >= 8 and v_rar in ('gewoehnlich','selten') then v_rar := 'episch'; end if;
    select item_id into v_item from public.shop_box_pool where rarity = v_rar
      and (nur_monat is null or nur_monat = extract(month from now() at time zone 'Europe/Berlin')::int) order by random() limit 1;
    v_dupe := exists (select 1 from public.shop_inventory where user_id = v_uid and item_id = v_item);
    if v_dupe then
      v_staub := case v_rar when 'gewoehnlich' then 1 when 'selten' then 2 when 'episch' then 5 else 15 end;
      update public.shop_inventory set n = n + 1 where user_id = v_uid and item_id = v_item;
    else
      insert into public.shop_inventory (user_id, item_id) values (v_uid, v_item);
    end if;
    insert into public.shop_box_log (user_id, item_id, rarity, dupe, refund) values (v_uid, v_item, v_rar, v_dupe, 0);
  end if;
  update public.shop_wallets set balance = balance - v_cost, staub = staub + v_staub,
    free_boxes = free_boxes - case when v_cost = 0 and not v_daily then 1 else 0 end, updated_at = now()
    where user_id = v_uid returning balance, free_boxes, staub into v_bal, v_free, v_st;
  update public.shop_box_state set opened = opened + 1, last_free = case when v_daily then v_today else last_free end,
    since_legend = case when v_rar = 'legendaer' then 0 else since_legend + 1 end,
    since_epic = case when v_rar in ('episch','legendaer') then 0 else since_epic + 1 end
   where user_id = v_uid;
  return jsonb_build_object('item', v_item, 'rarity', v_rar, 'dupe', v_dupe, 'refund', 0, 'staub', v_staub, 'staub_total', v_st, 'balance', v_bal, 'free_boxes', v_free,
    'set', v_set, 'parts', to_jsonb(v_parts), 'daily', v_daily, 'daily_next', case when v_daily or st.last_free = v_today then false else true end);
end $$;

-- 2) Pro Partie +1 Schmiedestaub, Sieger +3 (zusätzlich zu den Dublonen)
create or replace function public.shop_credit_game(p_game uuid) returns void
language plpgsql security definer set search_path = public as $$
declare
  g public.games; pl jsonb; sp jsonb; v_uid uuid; v_seat text; v_q int; k record; v_win boolean;
begin
  select * into g from public.games where id = p_game;
  if g.id is null or not public.shop_game_counts(g) then return; end if;
  for pl in select * from jsonb_array_elements(g.players) loop
    v_uid := (pl->>'id')::uuid;
    v_seat := coalesce(pl->>'seat', pl->>'id');
    if not exists (select 1 from auth.users where id = v_uid) then continue; end if;
    select s into sp from jsonb_array_elements(g.state->'players') s where s->>'id' = v_seat limit 1;
    select count(*) into v_q from jsonb_each_text(coalesce(sp->'animals', '{}'::jsonb)) a
     where a.key <> 'ratte' and a.value ~ '^[0-9]+$' and a.value::int >= 4;
    v_win := coalesce(g.state->'winner', '[]'::jsonb) ? v_seat;
    for k in select * from (values
        ('partie', 2),
        ('quartett', 5 * least(v_q, 5)),
        ('sieg', case when v_win then 10 else 0 end)
      ) as t(kind, amount)
    loop
      if k.amount <= 0 then continue; end if;
      with ins as (
        insert into public.shop_rewards (game_id, player_id, kind, amount)
        values (p_game, v_uid, k.kind, k.amount)
        on conflict (game_id, player_id, kind) do nothing
        returning amount
      )
      insert into public.shop_wallets (user_id, balance)
      select v_uid, amount from ins
      on conflict (user_id) do update set balance = public.shop_wallets.balance + excluded.balance, updated_at = now();
    end loop;
    with ins as (
      insert into public.shop_staub_log (game_id, player_id, amount) values (p_game, v_uid, case when v_win then 3 else 1 end)
      on conflict (game_id, player_id) do nothing returning amount
    )
    insert into public.shop_wallets (user_id, balance, staub) select v_uid, 0, amount from ins
    on conflict (user_id) do update set staub = public.shop_wallets.staub + excluded.staub, updated_at = now();
  end loop;
end $$;

-- 3) Glückstrank kaufen (50 Dublonen): +20 % Chance, beim Fehlschlag passiert nichts
create or replace function public.shop_buy_luck() returns jsonb
language plpgsql security definer set search_path = public as $$
declare v_uid uuid := auth.uid(); v_bal int; v_luck int;
begin
  if v_uid is null then raise exception 'Bitte anmelden'; end if;
  update public.shop_wallets set balance = balance - 50, luck = luck + 1, updated_at = now()
   where user_id = v_uid and balance >= 50 returning balance, luck into v_bal, v_luck;
  if v_bal is null then raise exception 'Zu wenig Dublonen (50 nötig)'; end if;
  return jsonb_build_object('balance', v_bal, 'luck', v_luck);
end $$;

-- 4) Verstärken: +1…+6. Kosten 2/3/5/8/12/20 Staub, Chance 100/90/75/55/40/25 % (+5 % je Glut, +20 % Glückstrank)
--    Fehlschlag: bis +3 bleibt es, für +4/+5 eine Stufe zurück, für +6 zerbricht es auf +0 (Gegenstand bleibt) – mit Trank passiert nichts
create or replace function public.shop_enhance(p_item text, p_luck boolean default false) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  v_uid uuid := auth.uid(); inv public.shop_inventory; w public.shop_wallets;
  costs int[] := '{2,3,5,8,12,20}'; chances int[] := '{100,90,75,55,40,25}';
  v_cost int; v_ch int; v_ok boolean; v_new int; v_res text;
begin
  if v_uid is null then raise exception 'Bitte anmelden'; end if;
  select * into inv from public.shop_inventory where user_id = v_uid and item_id = p_item for update;
  if inv.user_id is null then raise exception 'Diesen Gegenstand hast du nicht.'; end if;
  if inv.plus >= 6 then raise exception 'Schon auf +6 – mehr geht nicht.'; end if;
  select * into w from public.shop_wallets where user_id = v_uid for update;
  v_cost := costs[inv.plus + 1];
  if coalesce(w.staub, 0) < v_cost then raise exception 'Zu wenig Schmiedestaub (% nötig)', v_cost; end if;
  if p_luck and coalesce(w.luck, 0) < 1 then raise exception 'Du hast keinen Glückstrank.'; end if;
  v_ch := least(100, chances[inv.plus + 1] + inv.glut * 5 + case when p_luck then 20 else 0 end);
  v_ok := random() * 100 < v_ch;
  if v_ok then v_new := inv.plus + 1; v_res := 'ok';
  elsif p_luck then v_new := inv.plus; v_res := 'safe';
  elsif inv.plus >= 5 then v_new := 0; v_res := 'break';
  elsif inv.plus >= 3 then v_new := inv.plus - 1; v_res := 'down';
  else v_new := inv.plus; v_res := 'fail'; end if;
  update public.shop_inventory set plus = v_new, glut = case when v_ok then 0 else glut + 1 end
   where user_id = v_uid and item_id = p_item returning glut into inv.glut;
  update public.shop_wallets set staub = staub - v_cost, luck = luck - case when p_luck then 1 else 0 end, updated_at = now()
   where user_id = v_uid returning staub, luck into w.staub, w.luck;
  return jsonb_build_object('result', v_res, 'plus', v_new, 'chance', v_ch, 'glut', inv.glut, 'staub', w.staub, 'luck', w.luck);
end $$;

revoke all on function public.shop_buy_luck() from public, anon;
revoke all on function public.shop_enhance(text, boolean) from public, anon;
grant execute on function public.shop_buy_luck() to authenticated;
grant execute on function public.shop_enhance(text, boolean) to authenticated;

-- 5) Mitspieler sehen das Leuchten: Plus der Teile wandert im Outfit mit ("plus": {item: stufe})
create or replace function public.shop_public_outfits(p_ids uuid[])
returns table(user_id uuid, active_avatar text, outfit jsonb)
language sql stable security definer set search_path = public as $$
  select w.user_id, w.active_avatar,
    case when exists (select 1 from public.shop_inventory i where i.user_id = w.user_id and i.plus > 0)
      then coalesce(w.outfit, '{}'::jsonb) || jsonb_build_object('plus', (select jsonb_object_agg(i.item_id, i.plus) from public.shop_inventory i where i.user_id = w.user_id and i.plus > 0))
      else w.outfit end
  from public.shop_wallets w where w.user_id = any(p_ids) limit 50;
$$;
