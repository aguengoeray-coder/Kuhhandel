-- v2.59 (Alp 19.12.2026): App-Schalter für alle Geräte – zuerst „Leistung messen (alle Handys)“ für einen Messabend.
-- Alle Angemeldeten dürfen die Schalter LESEN, ändern nur Admins über admin_set_flag (mit Protokoll).
-- Rückweg: drop function if exists public.admin_set_flag(text, jsonb); drop table if exists public.app_flags;

create table if not exists public.app_flags (
  key text primary key,
  value jsonb not null default 'false'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.app_flags enable row level security;
drop policy if exists app_flags_read on public.app_flags;
create policy app_flags_read on public.app_flags for select to authenticated using (true);
revoke all on public.app_flags from anon;
grant select on public.app_flags to authenticated;

create or replace function public.admin_set_flag(p_key text, p_value jsonb)
returns jsonb
language plpgsql
security definer
set search_path to 'public'
as $$
begin
  if auth.uid() is null or not exists (select 1 from public.admins where user_id = auth.uid()) then
    raise exception 'Nur für Admins';
  end if;
  if p_key !~ '^[a-z_]{2,30}$' then raise exception 'Ungültiger Schalter'; end if;
  insert into public.app_flags (key, value, updated_at) values (p_key, coalesce(p_value, 'false'::jsonb), now())
    on conflict (key) do update set value = excluded.value, updated_at = now();
  insert into public.admin_log (admin_id, action, target, detail) values (auth.uid(), 'flag', null, jsonb_build_object('key', p_key, 'value', p_value));
  return coalesce(p_value, 'false'::jsonb);
end $$;
revoke execute on function public.admin_set_flag(text, jsonb) from public, anon;
grant execute on function public.admin_set_flag(text, jsonb) to authenticated;
