-- v2.19 (Alp 04.12.2026 „Ja soll rein“): Emote „Spezialattacke“ für 600 Dublonen in die Preisliste.
-- Ergänzt die bestehende shop_buy-Preisliste um eine Zeile (alles andere bleibt, wie es live ist):
--   when 'emote-spezial' then 600
-- Rückweg: dieselbe Ersetzung umgekehrt (Zeile wieder entfernen), siehe unten.
do $do$
declare d text := pg_get_functiondef('public.shop_buy(text)'::regprocedure);
begin
  if position('emote-spezial' in d) = 0 then
    execute replace(d, $q$when 'emote-waffe-plus' then 300$q$, $q$when 'emote-waffe-plus' then 300
    when 'emote-spezial' then 600$q$);
  end if;
end $do$;
-- Rückweg:
-- do $do$ declare d text := pg_get_functiondef('public.shop_buy(text)'::regprocedure);
-- begin execute replace(d, E'\n    when ''emote-spezial'' then 600', ''); end $do$;

-- 2) (Alp 04.12. „kostet jedes Mal bisschen Dublonen – wie eine Demütigung, man zahlt, weil es einem wert ist“):
--    jede Spezialattacke kostet 10 Dublonen. Nur Käufer des Emotes; Admins zahlen auch (fair).
-- Rückweg: drop function public.shop_pay_spezial();
create or replace function public.shop_pay_spezial() returns integer
language plpgsql security definer set search_path = public as $$
declare v_uid uuid := auth.uid(); v_bal integer;
begin
  if v_uid is null then raise exception 'Bitte anmelden'; end if;
  if not exists (select 1 from public.shop_purchases where user_id = v_uid and item_id = 'emote-spezial') and not public.is_admin() then raise exception 'Spezialattacke nicht gekauft'; end if;
  update public.shop_wallets set balance = balance - 10 where user_id = v_uid and balance >= 10 returning balance into v_bal;
  if v_bal is null then raise exception 'Zu wenig Dublonen für die Demütigung (10)'; end if;
  return v_bal;
end $$;
revoke all on function public.shop_pay_spezial() from public, anon;
grant execute on function public.shop_pay_spezial() to authenticated;
