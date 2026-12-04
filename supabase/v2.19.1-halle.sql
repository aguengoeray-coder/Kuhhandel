-- v2.19.1 (Alp 04.12.2026 „Ja genau klingt gut“): Ruhmeshalle mit Demütiger-Liste und Monat/Allzeit, Waffen-Vitrine in der Spielerkarte.
-- Rückweg:
--   drop function if exists public.shop_vitrine(uuid); drop function if exists public.shop_hall2(uuid[], timestamptz);
--   supabase/v2.19-spezialattacke.sql Abschnitt 2 (shop_pay_spezial ohne Protokoll) neu einspielen; drop table if exists public.shop_spezial_log;

-- 1) Protokoll: wer hat wann eine (bezahlte) Spezialattacke ausgeteilt – nur über shop_pay_spezial, niemand liest direkt
create table if not exists public.shop_spezial_log (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
create index if not exists shop_spezial_log_user on public.shop_spezial_log (user_id, created_at);
alter table public.shop_spezial_log enable row level security;

create or replace function public.shop_pay_spezial() returns integer
language plpgsql security definer set search_path = public as $$
declare v_uid uuid := auth.uid(); v_bal integer;
begin
  if v_uid is null then raise exception 'Bitte anmelden'; end if;
  if not exists (select 1 from public.shop_purchases where user_id = v_uid and item_id = 'emote-spezial') and not public.is_admin() then raise exception 'Spezialattacke nicht gekauft'; end if;
  update public.shop_wallets set balance = balance - 10 where user_id = v_uid and balance >= 10 returning balance into v_bal;
  if v_bal is null then raise exception 'Zu wenig Dublonen für die Demütigung (10)'; end if;
  insert into public.shop_spezial_log (user_id) values (v_uid);
  return v_bal;
end $$;
revoke all on function public.shop_pay_spezial() from public, anon;
grant execute on function public.shop_pay_spezial() to authenticated;

-- 2) Ruhmeshalle: wie shop_hall, dazu die Zahl der Demütigungen (ab p_since, null = Allzeit)
create or replace function public.shop_hall2(p_ids uuid[], p_since timestamptz default null)
returns table(user_id uuid, best_plus int, best_item text, book int, demuetig int)
language sql stable security definer set search_path = public as $$
  select u.id, coalesce(b.plus, 0)::int, b.item_id,
    (select count(*) from public.shop_inventory i join public.shop_box_pool p on p.item_id = i.item_id where i.user_id = u.id)::int,
    (select count(*) from public.shop_spezial_log l where l.user_id = u.id and (p_since is null or l.created_at >= p_since))::int
  from unnest(p_ids[1:50]) as u(id)
  left join lateral (select i.item_id, i.plus from public.shop_inventory i where i.user_id = u.id and i.item_id like 'ding:%' and i.plus > 0
                     order by i.plus desc, i.item_id limit 1) b on true;
$$;
revoke all on function public.shop_hall2(uuid[], timestamptz) from public, anon;
grant execute on function public.shop_hall2(uuid[], timestamptz) to authenticated;

-- 3) Waffen-Vitrine eines Spielers (nur Waffen mit Stufe, nur lesen)
create or replace function public.shop_vitrine(p_user uuid)
returns table(item_id text, plus int)
language sql stable security definer set search_path = public as $$
  select i.item_id, coalesce(i.plus, 0)::int from public.shop_inventory i
  where i.user_id = p_user and i.item_id like 'ding:%'
  order by coalesce(i.plus, 0) desc, i.item_id limit 40;
$$;
revoke all on function public.shop_vitrine(uuid) from public, anon;
grant execute on function public.shop_vitrine(uuid) to authenticated;
