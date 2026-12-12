-- v2.44 Tagesbonus (Alp 12.12., Variante B): beim ersten Öffnen am Tag Dublonen – steigend mit der Serie
-- Tag 1: 30 · 2: 40 · 3: 50 · 4: 60 · 5: 70 · 6: 80 · 7: 100 – danach wieder von vorn; ein Tag ausgelassen → wieder Tag 1
-- Auszahlung nur hier (Server), einmal pro Kalendertag (Europe/Berlin)
--
-- Rückweg:
--   drop function if exists public.shop_daily_bonus();
--   alter table public.shop_box_state drop column if exists bonus_day, drop column if exists bonus_streak;

alter table public.shop_box_state add column if not exists bonus_day date;
alter table public.shop_box_state add column if not exists bonus_streak smallint not null default 0;

create or replace function public.shop_daily_bonus() returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  v_uid uuid := auth.uid(); v_today date := (now() at time zone 'Europe/Berlin')::date;
  st public.shop_box_state; v_day int; v_amt int; v_bal int;
  v_plan int[] := array[30, 40, 50, 60, 70, 80, 100];
begin
  if v_uid is null then raise exception 'Bitte anmelden'; end if;
  insert into public.shop_wallets (user_id, balance) values (v_uid, 0) on conflict (user_id) do nothing;
  insert into public.shop_box_state (user_id) values (v_uid) on conflict (user_id) do nothing;
  select * into st from public.shop_box_state where user_id = v_uid for update;
  if st.bonus_day = v_today then
    v_day := greatest(1, st.bonus_streak);
    return jsonb_build_object('claimed', false, 'day', v_day, 'next', v_plan[(v_day % 7) + 1], 'plan', to_jsonb(v_plan));
  end if;
  v_day := case when st.bonus_day = v_today - 1 then (coalesce(st.bonus_streak, 0) % 7) + 1 else 1 end;
  v_amt := v_plan[v_day];
  update public.shop_box_state set bonus_day = v_today, bonus_streak = v_day where user_id = v_uid;
  update public.shop_wallets set balance = balance + v_amt, updated_at = now() where user_id = v_uid returning balance into v_bal;
  return jsonb_build_object('claimed', true, 'day', v_day, 'amount', v_amt, 'balance', v_bal, 'next', v_plan[(v_day % 7) + 1], 'plan', to_jsonb(v_plan));
end $$;
revoke all on function public.shop_daily_bonus() from public, anon;
grant execute on function public.shop_daily_bonus() to authenticated;
