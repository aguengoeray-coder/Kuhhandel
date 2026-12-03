-- v2.6 (Alp 03.12.2026): News-Laufband auf der Startseite
-- Meldungen: Uppen auf +4/+5/+6, Bruch einer Waffe ab +4, mythische Waffe geschmiedet, Spielsieg mit Punkten.
-- Lesen: alle Angemeldeten (nur die letzten 7 Tage über news_recent). Schreiben nur über Funktionen/Trigger.
-- Rückweg: drop trigger kh_news_win on game_results; drop trigger kh_news_myth on shop_box_log;
--          drop function kh_news_win(), kh_news_myth(), news_recent(), kh_news_add(text, uuid, text, int, int); drop table news;
--          shop_enhance aus supabase/v2.5-shop-taverne.sql wieder einspielen.

create table if not exists public.news (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  kind text not null,            -- up | break | myth | win
  user_id uuid,
  name text not null,
  item text, plus int, score int
);
create index if not exists news_created on public.news (created_at desc);
alter table public.news enable row level security;
revoke all on public.news from anon, authenticated;

create or replace function public.kh_news_add(p_kind text, p_uid uuid, p_item text, p_plus int, p_score int) returns void
language sql security definer set search_path = public as $$
  insert into public.news (kind, user_id, name, item, plus, score)
  select p_kind, p_uid, coalesce((select name from public.profiles where id = p_uid limit 1), 'Jemand'), p_item, p_plus, p_score;
$$;
revoke all on function public.kh_news_add(text, uuid, text, int, int) from public, anon, authenticated;

create or replace function public.news_recent() returns table (created_at timestamptz, kind text, name text, item text, plus int, score int)
language sql stable security definer set search_path = public as $$
  select created_at, kind, name, item, plus, score from public.news where created_at > now() - interval '7 days' order by created_at desc limit 20;
$$;
revoke all on function public.news_recent() from public, anon;
grant execute on function public.news_recent() to authenticated;

-- Spielsieg
create or replace function public.kh_news_win() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if new.won then insert into public.news (kind, user_id, name, score) values ('win', new.player_id, new.name, new.score); end if;
  return new;
end $$;
revoke all on function public.kh_news_win() from public, anon, authenticated;
drop trigger if exists kh_news_win on public.game_results;
create trigger kh_news_win after insert on public.game_results for each row execute function public.kh_news_win();

-- Mythische Waffe geschmiedet (shop_combine schreibt sie ins Kisten-Protokoll)
create or replace function public.kh_news_myth() returns trigger language plpgsql security definer set search_path = public as $$
begin
  if new.item_id = any(array['ding:regenbogenklinge','ding:kosmoshammer','ding:einhornlanze']) then perform public.kh_news_add('myth', new.user_id, new.item_id, null, null); end if;
  return new;
end $$;
revoke all on function public.kh_news_myth() from public, anon, authenticated;
drop trigger if exists kh_news_myth on public.shop_box_log;
create trigger kh_news_myth after insert on public.shop_box_log for each row execute function public.kh_news_myth();

-- Uppen (wie v2.5, zusätzlich News ab +4 und bei Bruch ab +4)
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
  update public.shop_wallets set staub = staub - v_cost, balance = balance - v_dub, luck = luck - case when p_luck then 1 else 0 end, updated_at = now()
   where user_id = v_uid returning staub, luck, balance into w.staub, w.luck, w.balance;
  return jsonb_build_object('result', v_res, 'plus', v_new, 'chance', v_ch, 'staub', w.staub, 'luck', w.luck, 'balance', w.balance, 'left', coalesce(v_left, inv.n));
end $$;
