-- v2.2 Kuh-Kiste: tägliche Erinnerung per Push + 7-Tage-Serie (Alp 01.12.2026 „Ja lass machen“)
-- Rückweg: drop trigger kh_box_streak on public.shop_box_state; drop function public.kh_box_streak(); drop function public.kh_daily_push(text);
--          alter table public.shop_box_state drop column streak; shop_box_status aus v1.1 wieder einspielen.

-- 1) Serie: wer seine Gratis-Kiste an aufeinanderfolgenden Tagen öffnet, zählt hoch; jeder 7. Tag = 1 Bonus-Kiste
alter table public.shop_box_state add column if not exists streak int not null default 0;

create or replace function public.kh_box_streak() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if new.last_free is distinct from old.last_free and new.last_free is not null then
    new.streak := case when old.last_free = new.last_free - 1 then old.streak + 1 else 1 end;
    if new.streak % 7 = 0 then
      update public.shop_wallets set free_boxes = coalesce(free_boxes, 0) + 1 where user_id = new.user_id;
    end if;
  end if;
  return new;
end $$;
revoke all on function public.kh_box_streak() from public, anon, authenticated;
drop trigger if exists kh_box_streak on public.shop_box_state;
create trigger kh_box_streak before update on public.shop_box_state for each row execute function public.kh_box_streak();

-- 2) Status für die App: + Serie (zählt nur, wenn gestern oder heute geöffnet)
create or replace function public.shop_box_status() returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object(
    'daily', coalesce(s.last_free, date '2000-01-01') < (now() at time zone 'Europe/Berlin')::date,
    'free_boxes', coalesce((select free_boxes from public.shop_wallets where user_id = auth.uid()), 0),
    'streak', case when s.last_free >= (now() at time zone 'Europe/Berlin')::date - 1 then s.streak else 0 end)
  from (select (select last_free from public.shop_box_state where user_id = auth.uid()) last_free,
               coalesce((select streak from public.shop_box_state where user_id = auth.uid()), 0) streak) s;
$$;
revoke all on function public.shop_box_status() from public, anon;
grant execute on function public.shop_box_status() to authenticated;

-- 3) Tägliche Erinnerung: der Worker ruft das einmal am Tag mit dem Push-Geheimnis auf;
--    alle mit Push, deren Gratis-Kiste heute noch zu ist, bekommen eine Benachrichtigung
create or replace function public.kh_daily_push(p_secret text) returns int
language plpgsql security definer set search_path = public as $$
declare cfg record; r record; n int := 0; today date := (now() at time zone 'Europe/Berlin')::date;
begin
  select * into cfg from public.push_settings where id = 1;
  if cfg.url is null or p_secret is null or p_secret <> cfg.secret then raise exception 'nicht erlaubt'; end if;
  for r in
    select ps.user_id, jsonb_agg(ps.sub) subs from public.push_subscriptions ps
     left join public.shop_box_state st on st.user_id = ps.user_id
     where coalesce(st.last_free, date '2000-01-01') < today
     group by ps.user_id
  loop
    perform net.http_post(url := cfg.url, body := jsonb_build_object('subs', r.subs, 'kind', 'kiste'),
      headers := jsonb_build_object('Content-Type', 'application/json', 'x-push-secret', cfg.secret));
    n := n + 1;
  end loop;
  return n;
end $$;
revoke all on function public.kh_daily_push(text) from public;
grant execute on function public.kh_daily_push(text) to anon, authenticated;
