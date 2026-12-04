-- v2.18 (Alp 04.12.2026, Ruhmeshalle Variante A): höchste Waffen-Stufe und Sammelbuch-Stand aller Spieler (nur lesen).
-- Sammelbuch = Teile aus der Kisten-Liste (wie in der App: ohne Mythische).
-- Rückweg: drop function if exists public.shop_hall(uuid[]);
create or replace function public.shop_hall(p_ids uuid[])
returns table(user_id uuid, best_plus int, best_item text, book int)
language sql stable security definer set search_path = public as $$
  select u.id, coalesce(b.plus, 0)::int, b.item_id,
    (select count(*) from public.shop_inventory i join public.shop_box_pool p on p.item_id = i.item_id where i.user_id = u.id)::int
  from unnest(p_ids[1:50]) as u(id)
  left join lateral (select i.item_id, i.plus from public.shop_inventory i where i.user_id = u.id and i.item_id like 'ding:%' and i.plus > 0
                     order by i.plus desc, i.item_id limit 1) b on true;
$$;
revoke all on function public.shop_hall(uuid[]) from public, anon;
grant execute on function public.shop_hall(uuid[]) to authenticated;
