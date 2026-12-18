-- v2.52 „Zug zurück“ (Alp, 18.12.2026): Admin kann in einer laufenden Partie Schritt für Schritt Aktionen zurücknehmen
-- (z. B. Fehlklick bei Echtgeld-Runden). Vor jeder Änderung des Spielstands wird der alte Stand gesichert (letzte 20 je Partie).
-- Zurücknehmen geht nur, solange die Partie läuft (nach dem Ende sind Kasse/Dublonen schon abgerechnet).
-- Rückweg: drop trigger kh_undo_save on games; drop function admin_undo(uuid), admin_undo_count(uuid), kh_undo_save(); drop table game_undo;

create table if not exists public.game_undo (
  id bigserial primary key,
  game_id uuid not null references public.games(id) on delete cascade,
  version int not null,
  state jsonb not null,
  at timestamptz not null default now()
);
create index if not exists game_undo_game_idx on public.game_undo (game_id, id desc);
alter table public.game_undo enable row level security;
revoke all on public.game_undo from anon, authenticated;

-- nach jedem Zug: alten Stand sichern (nicht beim Zurücknehmen selbst)
create or replace function public.kh_undo_save() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if coalesce(current_setting('kh.undo', true), '') = '1' then return null; end if;
  if new.status <> 'playing' then
    delete from public.game_undo where game_id = new.id; -- Partie vorbei → Sicherungen weg
    return null;
  end if;
  if old.status = 'playing' and new.state is distinct from old.state and old.state is not null then
    insert into public.game_undo (game_id, version, state) values (old.id, old.version, old.state);
    delete from public.game_undo where game_id = old.id
      and id not in (select id from public.game_undo where game_id = old.id order by id desc limit 20);
  end if;
  return null;
end $$;
revoke all on function public.kh_undo_save() from public, anon, authenticated;

drop trigger if exists kh_undo_save on public.games;
create trigger kh_undo_save after update on public.games for each row execute function public.kh_undo_save();

-- wie viele Schritte kann man zurück?
create or replace function public.admin_undo_count(p_game uuid) returns int
language plpgsql stable security definer set search_path = public as $$
begin
  perform public.require_admin();
  return (select count(*)::int from public.game_undo where game_id = p_game);
end $$;

-- einen Schritt zurück; Ergebnis: verbleibende Schritte (-1 = nichts zurückzunehmen)
create or replace function public.admin_undo(p_game uuid) returns int
language plpgsql security definer set search_path = public as $$
declare g public.games; s public.game_undo; d bigint; nst jsonb;
begin
  perform public.require_admin();
  select * into g from public.games where id = p_game for update;
  if g.id is null or g.status <> 'playing' then raise exception 'Nur in einer laufenden Partie möglich.'; end if;
  select * into s from public.game_undo where game_id = p_game order by id desc limit 1;
  if s.id is null then return -1; end if;
  -- Uhren so verschieben, dass sie wieder dort stehen, wo sie vor dem Fehlklick standen (bei Pause bis zum Pausenbeginn)
  d := greatest(0, (extract(epoch from (coalesce(g.paused_at, now()) - s.at)) * 1000)::bigint);
  nst := public.kh_shift_times(s.state, d)
         || jsonb_build_object('undone', jsonb_build_object('at', (extract(epoch from now()) * 1000)::bigint));
  perform set_config('kh.undo', '1', true);
  update public.games set state = nst, version = g.version + 1, updated_at = now() where id = p_game;
  perform set_config('kh.undo', '', true);
  delete from public.game_undo where id = s.id;
  insert into public.admin_log (admin_id, action, detail)
    values (auth.uid(), 'undo', jsonb_build_object('game', g.code, 'zurück_auf', s.version));
  return (select count(*)::int from public.game_undo where game_id = p_game);
end $$;

revoke all on function public.admin_undo(uuid), public.admin_undo_count(uuid) from public, anon;
grant execute on function public.admin_undo(uuid), public.admin_undo_count(uuid) to authenticated;
