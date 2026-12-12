-- v2.43 Sprach-Studio: Aufnahmen der anderen bewerten (👍/👎) – abgelehnte kommen im Spiel seltener
-- Lesen: alle Angemeldeten · Schreiben/Ändern/Löschen: nur die eigene Stimme (voter = du), eigene Aufnahmen nicht bewertbar
--
-- Rückweg (löscht alle Bewertungen – nur mit Alp!):
--   drop table if exists public.voice_votes;

create table if not exists public.voice_votes (
  voter uuid not null references auth.users (id) on delete cascade,
  owner uuid not null references auth.users (id) on delete cascade,
  line text not null check (line ~ '^[a-z0-9_]{1,24}$'),
  take smallint not null default 1 check (take between 1 and 3),
  vote smallint not null check (vote in (-1, 1)),
  updated_at timestamptz not null default now(),
  primary key (voter, owner, line, take),
  check (voter <> owner)
);
alter table public.voice_votes enable row level security;

drop policy if exists voice_votes_read on public.voice_votes;
create policy voice_votes_read on public.voice_votes for select to authenticated using (true);
drop policy if exists voice_votes_insert on public.voice_votes;
create policy voice_votes_insert on public.voice_votes for insert to authenticated with check (voter = (select auth.uid()));
drop policy if exists voice_votes_update on public.voice_votes;
create policy voice_votes_update on public.voice_votes for update to authenticated using (voter = (select auth.uid())) with check (voter = (select auth.uid()));
drop policy if exists voice_votes_delete on public.voice_votes;
create policy voice_votes_delete on public.voice_votes for delete to authenticated using (voter = (select auth.uid()));
revoke all on public.voice_votes from anon;
grant select, insert, update, delete on public.voice_votes to authenticated;
