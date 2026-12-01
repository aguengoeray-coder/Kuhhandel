-- v2.2.1 (Alp 01.12.2026): 7 Tage am Stück → 5 Bonus-Kisten statt 1
-- Rückweg: supabase/v2.2-kiste-push.sql Abschnitt 1 (kh_box_streak mit + 1) wieder einspielen.
create or replace function public.kh_box_streak() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if new.last_free is distinct from old.last_free and new.last_free is not null then
    new.streak := case when old.last_free = new.last_free - 1 then old.streak + 1 else 1 end;
    if new.streak % 7 = 0 then
      update public.shop_wallets set free_boxes = coalesce(free_boxes, 0) + 5 where user_id = new.user_id;
    end if;
  end if;
  return new;
end $$;
revoke all on function public.kh_box_streak() from public, anon, authenticated;
