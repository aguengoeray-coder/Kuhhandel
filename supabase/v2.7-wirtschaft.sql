-- v2.7 (Alp 03.12.2026): neue Wirtschaft – nur noch Dublonen + Glückstränke (Essenz entfällt)
-- Partie +10, je Quartett +5 (max 5), Platz 2 +10, Sieg +25 und +1 Trank, erste Partie des Tages +25.
-- Doppelte aus der Kiste 2/5/10/25, Verwerten 2/5/10/25/60 (+ Trank-Chance), Trank 40, Sammelbuch 50 % +3 Tränke, 7-Tage-Serie +1 Trank.
-- Uppen: Kosten 10/20/40/60/100/150, Chance 90/65/50/40/25/15 %, mit Trank +20 % und bei Fehlschlag bleibt die Stufe,
--        ohne Trank Bruchgefahr 0/0/10/20/30/50 %. Willkommenspaket für neue Konten: 100 Dublonen, 3 Kisten, 2 Tränke.
-- Datenpatch: Kleidung hat keine +Stufe mehr.
-- Rückweg: shop_credit_game aus v1.1 + v2.3, shop_open_box/shop_buy_luck aus v2.3, shop_enhance aus v2.6-news, shop_salvage aus v2.5,
--          shop_claim_book aus v1.7, kh_box_streak aus v2.2.1 einspielen; drop function shop_salvage_dupes(boolean); drop trigger kh_welcome on profiles; drop function kh_welcome();
--          alter table shop_rewards drop constraint shop_rewards_kind_check; add check (kind in ('partie','quartett','sieg'));

-- 0) Neue Belohnungsarten erlauben (platz2, tag, trank)
alter table public.shop_rewards drop constraint if exists shop_rewards_kind_check;
alter table public.shop_rewards add constraint shop_rewards_kind_check check (kind in ('partie','quartett','sieg','platz2','tag','trank'));
create index if not exists shop_rewards_tag_idx on public.shop_rewards (player_id, created_at) where kind = 'tag';

-- 1) Partie-Belohnungen
create or replace function public.shop_credit_game(p_game uuid) returns void
language plpgsql security definer set search_path = public as $$
declare
  g public.games; pl jsonb; sp jsonb; v_uid uuid; v_seat text; v_q int; k record; v_win boolean; v_score int; v_second int; v_today date := (now() at time zone 'Europe/Berlin')::date; v_first boolean;
begin
  select * into g from public.games where id = p_game;
  if g.id is null or not public.shop_game_counts(g) then return; end if;
  select max((f->>'score')::int) into v_second from jsonb_array_elements(coalesce(g.state->'final', '[]'::jsonb)) f
   where not (coalesce(g.state->'winner', '[]'::jsonb) ? (f->>'id'))
     and jsonb_array_length(coalesce(g.state->'final', '[]'::jsonb)) >= 3;
  for pl in select * from jsonb_array_elements(g.players) loop
    v_uid := (pl->>'id')::uuid;
    v_seat := coalesce(pl->>'seat', pl->>'id');
    if not exists (select 1 from auth.users where id = v_uid) then continue; end if;
    select s into sp from jsonb_array_elements(g.state->'players') s where s->>'id' = v_seat limit 1;
    select count(*) into v_q from jsonb_each_text(coalesce(sp->'animals', '{}'::jsonb)) a
     where a.key <> 'ratte' and a.value ~ '^[0-9]+$' and a.value::int >= 4;
    v_win := coalesce(g.state->'winner', '[]'::jsonb) ? v_seat;
    select (f->>'score')::int into v_score from jsonb_array_elements(coalesce(g.state->'final', '[]'::jsonb)) f where f->>'id' = v_seat limit 1;
    v_first := not exists (select 1 from public.shop_rewards r where r.player_id = v_uid and r.kind = 'tag'
                            and (r.created_at at time zone 'Europe/Berlin')::date = v_today);
    for k in select * from (values
        ('partie', 10),
        ('quartett', 5 * least(v_q, 5)),
        ('platz2', case when not v_win and v_second is not null and v_score = v_second then 10 else 0 end),
        ('sieg', case when v_win then 25 else 0 end),
        ('tag', case when v_first then 25 else 0 end)
      ) as t(kind, amount)
    loop
      if k.amount <= 0 then continue; end if;
      with ins as (
        insert into public.shop_rewards (game_id, player_id, kind, amount) values (p_game, v_uid, k.kind, k.amount)
        on conflict (game_id, player_id, kind) do nothing returning amount)
      insert into public.shop_wallets (user_id, balance) select v_uid, amount from ins
      on conflict (user_id) do update set balance = public.shop_wallets.balance + excluded.balance, updated_at = now();
    end loop;
    if v_win then
      with ins as (
        insert into public.shop_rewards (game_id, player_id, kind, amount) values (p_game, v_uid, 'trank', 1)
        on conflict (game_id, player_id, kind) do nothing returning amount)
      insert into public.shop_wallets (user_id, balance, luck) select v_uid, 0, amount from ins
      on conflict (user_id) do update set luck = public.shop_wallets.luck + excluded.luck, updated_at = now();
    end if;
  end loop;
end $$;

-- 2) Kiste: Doppelte geben Dublonen 2/5/10/25
create or replace function public.shop_open_box() returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  v_uid uuid := auth.uid(); v_bal int; v_free int; st public.shop_box_state; r float8; v_rar text; v_item text; v_dupe boolean; v_ref int := 0;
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
      v_ref := case v_rar when 'gewoehnlich' then 2 when 'selten' then 5 when 'episch' then 10 else 25 end;
      update public.shop_inventory set n = n + 1 where user_id = v_uid and item_id = v_item;
    else
      insert into public.shop_inventory (user_id, item_id) values (v_uid, v_item);
    end if;
    insert into public.shop_box_log (user_id, item_id, rarity, dupe, refund) values (v_uid, v_item, v_rar, v_dupe, v_ref);
  end if;
  update public.shop_wallets set balance = balance - v_cost + v_ref,
    free_boxes = free_boxes - case when v_cost = 0 and not v_daily then 1 else 0 end, updated_at = now()
    where user_id = v_uid returning balance, free_boxes into v_bal, v_free;
  update public.shop_box_state set opened = opened + 1, last_free = case when v_daily then v_today else last_free end,
    since_legend = case when v_rar = 'legendaer' then 0 else since_legend + 1 end,
    since_epic = case when v_rar in ('episch','legendaer') then 0 else since_epic + 1 end
   where user_id = v_uid;
  return jsonb_build_object('item', v_item, 'rarity', v_rar, 'dupe', v_dupe, 'refund', v_ref, 'balance', v_bal, 'free_boxes', v_free,
    'set', v_set, 'parts', to_jsonb(v_parts), 'daily', v_daily, 'daily_next', case when v_daily or st.last_free = v_today then false else true end);
end $$;

-- 3) Uppen nur mit Dublonen; Trank: +20 % und bei Fehlschlag bleibt die Stufe
create or replace function public.shop_enhance(p_item text, p_luck boolean default false) returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  v_uid uuid := auth.uid(); inv public.shop_inventory; w public.shop_wallets;
  dubs int[] := '{10,20,40,60,100,150}'; chances int[] := '{90,65,50,40,25,15}'; breaks int[] := '{0,0,10,20,30,50}';
  v_dub int; v_ch int; v_new int; v_res text; v_left int;
begin
  if v_uid is null then raise exception 'Bitte anmelden'; end if;
  if p_item is null or p_item not like 'ding:%' then raise exception 'Nur Gegenstände lassen sich uppen'; end if;
  select * into inv from public.shop_inventory where user_id = v_uid and item_id = p_item for update;
  if inv.user_id is null then raise exception 'Diesen Gegenstand hast du nicht.'; end if;
  if inv.plus >= 6 then raise exception 'Schon auf +6 – mehr geht nicht.'; end if;
  select * into w from public.shop_wallets where user_id = v_uid for update;
  v_dub := dubs[inv.plus + 1];
  if coalesce(w.balance, 0) < v_dub then raise exception 'Zu wenig Dublonen (% nötig)', v_dub; end if;
  if p_luck and coalesce(w.luck, 0) < 1 then raise exception 'Du hast keinen Glückstrank.'; end if;
  v_ch := least(100, chances[inv.plus + 1] + case when p_luck then 20 else 0 end);
  if random() * 100 < v_ch then v_new := inv.plus + 1; v_res := 'ok';
  elsif p_luck then v_new := inv.plus; v_res := 'safe';
  elsif random() * 100 < breaks[inv.plus + 1] then v_new := 0; v_res := 'break';
  else v_new := inv.plus; v_res := 'fail'; end if;
  if (v_res = 'ok' and v_new >= 4) or (v_res = 'break' and inv.plus >= 4) then
    perform public.kh_news_add(case when v_res = 'ok' then 'up' else 'break' end, v_uid, p_item, case when v_res = 'ok' then v_new else inv.plus end, null);
  end if;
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
  update public.shop_wallets set balance = balance - v_dub, luck = luck - case when p_luck then 1 else 0 end, updated_at = now()
   where user_id = v_uid returning luck, balance into w.luck, w.balance;
  return jsonb_build_object('result', v_res, 'plus', v_new, 'chance', v_ch, 'luck', w.luck, 'balance', w.balance, 'left', coalesce(v_left, inv.n));
end $$;

-- 4) Verwerten → Dublonen 2/5/10/25/60, Trank-Chance 5/5/10/20/35 %
create or replace function public.kh_salvage_one(p_uid uuid, p_item text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare inv public.shop_inventory; v_rar text; v_dub int; v_pot boolean; v_left int; w public.shop_wallets;
  v_mythic text[] := array['ding:regenbogenklinge','ding:kosmoshammer','ding:einhornlanze'];
begin
  select * into inv from public.shop_inventory where user_id = p_uid and item_id = p_item for update;
  if inv.user_id is null then raise exception 'Das Teil hast du nicht'; end if;
  select * into w from public.shop_wallets where user_id = p_uid for update;
  if inv.n <= 1 and (coalesce(w.outfit, '{}'::jsonb) ->> split_part(p_item, ':', 1)) = p_item then raise exception 'Was du trägst, kannst du nicht verwerten'; end if;
  select rarity into v_rar from public.shop_box_pool where item_id = p_item;
  if v_rar is null and p_item = any(v_mythic) then v_rar := 'mythisch'; end if;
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

create or replace function public.shop_salvage(p_item text) returns jsonb
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'Bitte anmelden'; end if;
  return public.kh_salvage_one(auth.uid(), p_item);
end $$;

-- 5) Alle Doppelten verwerten: von jedem Teil bleibt 1 (Legendäre auf Wunsch 2), Waffen mit +Stufe bleiben ganz
create or replace function public.shop_salvage_dupes(p_keep_legendary boolean default true) returns jsonb
language plpgsql security definer set search_path = public as $$
declare v_uid uuid := auth.uid(); i record; r jsonb; v_n int := 0; v_dub int := 0; v_pot int := 0; v_keep int; k int;
begin
  if v_uid is null then raise exception 'Bitte anmelden'; end if;
  for i in select inv.item_id, inv.n, inv.plus, b.rarity from public.shop_inventory inv
             left join public.shop_box_pool b on b.item_id = inv.item_id
            where inv.user_id = v_uid and inv.n > 1 and coalesce(inv.plus, 0) = 0 and inv.item_id not like 'design%' loop
    v_keep := case when p_keep_legendary and i.rarity = 'legendaer' then 2 else 1 end;
    for k in 1 .. greatest(0, i.n - v_keep) loop
      r := public.kh_salvage_one(v_uid, i.item_id);
      v_n := v_n + 1; v_dub := v_dub + (r->>'dublonen')::int; v_pot := v_pot + case when (r->>'potion')::boolean then 1 else 0 end;
    end loop;
  end loop;
  return jsonb_build_object('count', v_n, 'dublonen', v_dub, 'potions', v_pot,
    'balance', (select balance from public.shop_wallets where user_id = v_uid), 'luck', (select luck from public.shop_wallets where user_id = v_uid));
end $$;

-- 6) Trank 40 Dublonen
create or replace function public.shop_buy_luck() returns jsonb
language plpgsql security definer set search_path = public as $$
declare v_uid uuid := auth.uid(); v_bal int; v_luck int;
begin
  if v_uid is null then raise exception 'Bitte anmelden'; end if;
  update public.shop_wallets set balance = balance - 40, luck = luck + 1, updated_at = now()
   where user_id = v_uid and balance >= 40 returning balance, luck into v_bal, v_luck;
  if v_bal is null then raise exception 'Zu wenig Dublonen (40 nötig)'; end if;
  return jsonb_build_object('balance', v_bal, 'luck', v_luck);
end $$;

-- 7) Sammelbuch: bei 50 % zusätzlich 3 Tränke
create or replace function public.shop_claim_book(p_level integer) returns jsonb
language plpgsql security definer set search_path = public as $$
declare v_uid uuid := auth.uid(); v_have int; v_all int; v_dub int := 0; v_box int := 0; v_pot int := 0; st public.shop_box_state;
begin
  if v_uid is null then raise exception 'Bitte anmelden'; end if;
  if p_level not in (25, 50, 75, 100) then raise exception 'Unbekannte Stufe'; end if;
  insert into public.shop_box_state (user_id) values (v_uid) on conflict (user_id) do nothing;
  select * into st from public.shop_box_state where user_id = v_uid for update;
  if p_level = any(st.book_claimed) then raise exception 'Schon abgeholt'; end if;
  select count(*) into v_all from public.shop_box_pool;
  select count(*) into v_have from public.shop_inventory i where i.user_id = v_uid and exists (select 1 from public.shop_box_pool b where b.item_id = i.item_id);
  if v_have * 100 < p_level * v_all then raise exception 'Noch nicht genug gesammelt (% von %)', v_have, v_all; end if;
  case p_level when 25 then v_box := 3; when 50 then v_dub := 250; v_pot := 3; when 75 then v_box := 10; else v_dub := 1000; end case;
  update public.shop_box_state set book_claimed = book_claimed || p_level where user_id = v_uid;
  insert into public.shop_wallets (user_id, balance, free_boxes, luck) values (v_uid, v_dub, v_box, v_pot)
    on conflict (user_id) do update set balance = public.shop_wallets.balance + v_dub, free_boxes = public.shop_wallets.free_boxes + v_box,
      luck = public.shop_wallets.luck + v_pot, updated_at = now();
  return jsonb_build_object('level', p_level, 'dublonen', v_dub, 'boxes', v_box, 'potions', v_pot, 'have', v_have, 'all', v_all);
end $$;

-- 8) 7-Tage-Serie: 5 Kisten + 1 Trank
create or replace function public.kh_box_streak() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if new.last_free is distinct from old.last_free and new.last_free is not null then
    new.streak := case when old.last_free = new.last_free - 1 then old.streak + 1 else 1 end;
    if new.streak % 7 = 0 then
      update public.shop_wallets set free_boxes = coalesce(free_boxes, 0) + 5, luck = coalesce(luck, 0) + 1 where user_id = new.user_id;
    end if;
  end if;
  return new;
end $$;

-- 9) Willkommenspaket für neue Konten
create or replace function public.kh_welcome() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.shop_wallets (user_id, balance, free_boxes, luck) values (new.id, 100, 3, 2)
    on conflict (user_id) do update set balance = public.shop_wallets.balance + 100, free_boxes = public.shop_wallets.free_boxes + 3, luck = public.shop_wallets.luck + 2;
  return new;
end $$;
revoke all on function public.kh_welcome() from public, anon, authenticated;
drop trigger if exists kh_welcome on public.profiles;
create trigger kh_welcome after insert on public.profiles for each row execute function public.kh_welcome();

-- 10) Datenpatch: Kleidung ohne +Stufe
update public.shop_inventory set plus = 0, fx = null where item_id not like 'ding:%' and (plus > 0 or fx is not null);

revoke all on function public.shop_salvage_dupes(boolean) from public, anon;
grant execute on function public.shop_salvage_dupes(boolean) to authenticated;
