-- v2.4.1 Härtung: Trigger-Funktion kh_block_paused() soll nicht per RPC aufrufbar sein.
-- Bereits über den Supabase-Connector ausgeführt (02.12.2026), hier zur Nachvollziehbarkeit.
-- Rückweg: grant execute on function public.kh_block_paused() to public;
revoke all on function public.kh_block_paused() from public, anon, authenticated;
