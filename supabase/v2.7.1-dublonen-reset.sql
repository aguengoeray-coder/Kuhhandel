-- v2.7.1 (Alp 03.12.2026, ausdrücklich: „setze die Dublonen von allen einmal auf 0“): Start der neuen Wirtschaft.
-- Nur Dublonen (balance) – Tränke, Kisten, Gegenstände und Stufen bleiben.
-- Vorher Sicherung in shop_wallets_backup_v27 (nur für Admins/Service, RLS an, keine Policies).
-- Rückweg: update public.shop_wallets w set balance = b.balance from public.shop_wallets_backup_v27 b where b.user_id = w.user_id;
create table if not exists public.shop_wallets_backup_v27 as
  select user_id, balance, staub, luck, free_boxes, now() as saved_at from public.shop_wallets;
alter table public.shop_wallets_backup_v27 enable row level security;
revoke all on public.shop_wallets_backup_v27 from anon, authenticated;
update public.shop_wallets set balance = 0, updated_at = now() where balance <> 0;
