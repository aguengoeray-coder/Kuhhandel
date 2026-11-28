-- v1.7.1 (Alp 28.11.2026 20:05): Wer etwas geschenkt bekommt, sieht es beim nächsten Öffnen („🎁 Nico hat dir … geschenkt“)
-- Rückweg: drop function if exists public.shop_gifts_seen(); drop table if exists public.shop_gifts;
--   danach v1.7-kiste-sammlung.sql erneut ausführen (shop_gift_item ohne Eintrag)
create table if not exists public.shop_gifts (
  id bigint generated always as identity primary key,
  from_user uuid not null,
  to_user uuid not null,
  item_id text not null,
  seen boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists shop_gifts_to_idx on public.shop_gifts (to_user) where not seen;
alter table public.shop_gifts enable row level security;
drop policy if exists shop_gifts_own on public.shop_gifts;
create policy shop_gifts_own on public.shop_gifts for select to authenticated using (to_user = (select auth.uid()));
revoke all on public.shop_gifts from anon;
grant select on public.shop_gifts to authenticated;

create or replace function public.shop_gift_item(p_to uuid, p_item text)
returns jsonb
language plpgsql security definer set search_path = public
as $$
declare v_uid uuid := auth.uid(); v_n int; v_name text;
begin
  if v_uid is null then raise exception 'Bitte anmelden'; end if;
  if p_to is null or p_to = v_uid then raise exception 'Such dir einen Mitspieler aus'; end if;
  select name into v_name from public.profiles where id = p_to;
  if v_name is null then raise exception 'Spieler nicht gefunden'; end if;
  select n into v_n from public.shop_inventory where user_id = v_uid and item_id = p_item for update;
  if coalesce(v_n, 0) < 2 then raise exception 'Verschenken geht nur mit Doppelten'; end if;
  update public.shop_inventory set n = n - 1 where user_id = v_uid and item_id = p_item;
  insert into public.shop_inventory (user_id, item_id) values (p_to, p_item) on conflict (user_id, item_id) do update set n = public.shop_inventory.n + 1;
  insert into public.shop_gifts (from_user, to_user, item_id) values (v_uid, p_to, p_item);
  return jsonb_build_object('to', v_name, 'item', p_item, 'left', v_n - 1);
end $$;

create or replace function public.shop_gifts_seen()
returns void
language sql security definer set search_path = public
as $$ update public.shop_gifts set seen = true where to_user = auth.uid() and not seen; $$;

revoke all on function public.shop_gift_item(uuid, text), public.shop_gifts_seen() from public, anon;
grant execute on function public.shop_gift_item(uuid, text), public.shop_gifts_seen() to authenticated;
