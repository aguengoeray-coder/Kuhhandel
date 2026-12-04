-- v2.9.6 (Alp 04.12.2026 01:12 „25% uppen go“): Uppen mit Glückstrank ab +3 – bei Fehlschlag fällt die Waffe mit 25 % eine Stufe (sonst bleibt sie). Ohne Trank unverändert.
-- Rückweg: shop_enhance aus supabase/v2.7-wirtschaft.sql erneut einspielen.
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
  elsif p_luck and inv.plus >= 3 and random() * 100 < 25 then v_new := inv.plus - 1; v_res := 'down'; -- v2.9.6: ab +3 fällt sie trotz Trank mit 25 % eine Stufe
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
