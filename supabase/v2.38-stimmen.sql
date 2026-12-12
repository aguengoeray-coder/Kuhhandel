-- v2.38 Sprach-Studio: eigene Stimmen der Spieler (js/studio.js nimmt auf, js/stimmen.js spielt sie gemischt ab)
-- Dateien: Speicher-Bereich „stimmen“ (privat, nur WAV, max. 256 KB je Datei), Pfad <uid>/<satz>.wav
-- Liste: public.voice_clips (wer hat welchen Satz in welcher Fassung)
-- Lesen: alle Angemeldeten · Schreiben/Löschen: nur die eigenen Aufnahmen
--
-- Rückweg (nur mit Alp, löscht die Aufnahmen!):
--   drop policy if exists stimmen_read on storage.objects; drop policy if exists stimmen_insert on storage.objects;
--   drop policy if exists stimmen_update on storage.objects; drop policy if exists stimmen_delete on storage.objects;
--   drop table if exists public.voice_clips;
--   -- Bucket „stimmen“ danach im Supabase-Dashboard leeren und löschen (Storage → stimmen).

create table if not exists public.voice_clips (
  user_id uuid not null references auth.users (id) on delete cascade,
  line text not null check (line ~ '^[a-z0-9_]{1,24}$'),
  name text check (name is null or length(name) <= 40),
  ver integer not null default 1 check (ver between 1 and 100000),
  ms integer not null default 0 check (ms between 0 and 6000),
  updated_at timestamptz not null default now(),
  primary key (user_id, line)
);
alter table public.voice_clips enable row level security;

drop policy if exists voice_clips_read on public.voice_clips;
create policy voice_clips_read on public.voice_clips for select to authenticated using (true);
drop policy if exists voice_clips_insert on public.voice_clips;
create policy voice_clips_insert on public.voice_clips for insert to authenticated with check (user_id = (select auth.uid()));
drop policy if exists voice_clips_update on public.voice_clips;
create policy voice_clips_update on public.voice_clips for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
drop policy if exists voice_clips_delete on public.voice_clips;
create policy voice_clips_delete on public.voice_clips for delete to authenticated using (user_id = (select auth.uid()));
revoke all on public.voice_clips from anon;
grant select, insert, update, delete on public.voice_clips to authenticated;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('stimmen', 'stimmen', false, 262144, array['audio/wav'])
on conflict (id) do update set public = false, file_size_limit = 262144, allowed_mime_types = array['audio/wav'];

drop policy if exists stimmen_read on storage.objects;
create policy stimmen_read on storage.objects for select to authenticated using (bucket_id = 'stimmen');
drop policy if exists stimmen_insert on storage.objects;
create policy stimmen_insert on storage.objects for insert to authenticated
  with check (bucket_id = 'stimmen' and (storage.foldername(name))[1] = (select auth.uid())::text);
drop policy if exists stimmen_update on storage.objects;
create policy stimmen_update on storage.objects for update to authenticated
  using (bucket_id = 'stimmen' and (storage.foldername(name))[1] = (select auth.uid())::text)
  with check (bucket_id = 'stimmen' and (storage.foldername(name))[1] = (select auth.uid())::text);
drop policy if exists stimmen_delete on storage.objects;
create policy stimmen_delete on storage.objects for delete to authenticated
  using (bucket_id = 'stimmen' and (storage.foldername(name))[1] = (select auth.uid())::text);
