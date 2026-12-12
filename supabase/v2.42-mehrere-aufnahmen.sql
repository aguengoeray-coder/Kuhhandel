-- v2.42 Sprach-Studio: bis zu 3 Aufnahmen pro Satz und Person (Alp: „zweimal das Schwein einsprechen“)
-- Bisherige Aufnahmen werden „Aufnahme 1“ (take = 1), Dateien bleiben wo sie sind: <uid>/<satz>.wav; weitere: <uid>/<satz>_t2.wav, _t3.wav
-- Speicher-Regeln (stimmen_*) gelten schon für den ganzen eigenen Ordner – nichts zu ändern.
--
-- Rückweg (löscht die Zusatz-Aufnahmen 2 und 3 aus der Liste – nur mit Alp!):
--   delete from public.voice_clips where take > 1;
--   alter table public.voice_clips drop constraint voice_clips_pkey;
--   alter table public.voice_clips add primary key (user_id, line);
--   alter table public.voice_clips drop column take;

alter table public.voice_clips add column if not exists take smallint not null default 1;
do $$ begin
  if not exists (select 1 from pg_constraint where conname = 'voice_clips_take_check') then
    alter table public.voice_clips add constraint voice_clips_take_check check (take between 1 and 3);
  end if;
end $$;
alter table public.voice_clips drop constraint if exists voice_clips_pkey;
alter table public.voice_clips add constraint voice_clips_pkey primary key (user_id, line, take);
