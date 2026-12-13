-- v2.48 (Alp 13.12.): Attacken im Spiel kosten Dublonen – gegen Spam.
-- Nahkampf (waffe) 1, Fernkampf (waffe2) 2, Spezial 3, Fläche 5. Nur über diese Funktion; die App bucht vor dem Abspielen ab.
-- Rückweg: drop function if exists public.shop_pay_attack(text);
create or replace function public.shop_pay_attack(p_kind text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare v_uid uuid := auth.uid(); v_cost int; v_bal int;
begin
  if v_uid is null then raise exception 'Bitte anmelden'; end if;
  v_cost := case p_kind when 'waffe' then 1 when 'waffe2' then 2 when 'spezial' then 3 when 'flaeche' then 5 else null end;
  if v_cost is null then raise exception 'Unbekannte Attacke'; end if;
  update public.shop_wallets set balance = balance - v_cost, updated_at = now()
   where user_id = v_uid and balance >= v_cost returning balance into v_bal;
  if v_bal is null then raise exception 'Zu wenig Dublonen (% nötig)', v_cost; end if;
  return jsonb_build_object('balance', v_bal, 'cost', v_cost);
end $$;
revoke all on function public.shop_pay_attack(text) from public, anon;
grant execute on function public.shop_pay_attack(text) to authenticated;
