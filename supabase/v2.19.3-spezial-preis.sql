-- v2.19.3 (Alp 04.12.2026): Spezialattacke kostet pro Einsatz nichts mehr – einmalig 400 Dublonen (etwas mehr als Fernkampf 300).
-- Noch niemand hatte sie gekauft (0 Käufe, 0 Einsätze) – keine Erstattung nötig.
-- shop_pay_spezial zieht nichts mehr ab, schreibt nur noch ins Protokoll (für die Demütiger-Liste).
-- Rückweg: supabase/v2.19.1-halle.sql (shop_pay_spezial) + Preis mit replace zurück auf 600.
do $do$
declare d text := pg_get_functiondef('public.shop_buy(text)'::regprocedure);
begin
  if position($q$when 'emote-spezial' then 600$q$ in d) > 0 then
    execute replace(d, $q$when 'emote-spezial' then 600$q$, $q$when 'emote-spezial' then 400$q$);
  end if;
end $do$;

create or replace function public.shop_pay_spezial() returns integer
language plpgsql security definer set search_path = public as $$
declare v_uid uuid := auth.uid(); v_bal integer;
begin
  if v_uid is null then raise exception 'Bitte anmelden'; end if;
  if not exists (select 1 from public.shop_purchases where user_id = v_uid and item_id = 'emote-spezial') and not public.is_admin() then raise exception 'Spezialattacke nicht gekauft'; end if;
  if exists (select 1 from public.shop_spezial_log where user_id = v_uid and created_at > now() - interval '20 seconds') then
    select balance into v_bal from public.shop_wallets where user_id = v_uid; return coalesce(v_bal, 0); -- gegen Hochzählen per Dauerfeuer
  end if;
  insert into public.shop_spezial_log (user_id) values (v_uid);
  select balance into v_bal from public.shop_wallets where user_id = v_uid;
  return coalesce(v_bal, 0);
end $$;
revoke all on function public.shop_pay_spezial() from public, anon;
grant execute on function public.shop_pay_spezial() to authenticated;
