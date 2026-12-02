-- v2.4 Admin: Spiel pausieren/fortsetzen, Spielerliste mit Beständen, Verschenken (Dublonen/Staub/Tränke/Kisten/Teile), Plus setzen, Protokoll, Übersicht
-- Rückweg: drop function admin_pause_game(uuid), admin_resume_game(uuid), admin_players(), admin_give(uuid,text,int), admin_give_item(uuid,text),
--          admin_set_plus(uuid,text,int), admin_log_list(), admin_overview(), kh_shift_times(jsonb,bigint); drop trigger kh_block_paused on games;
--          drop table admin_log; alter table games drop column paused_at; (admin_games danach aus v0.14 neu anlegen)

alter table public.games add column if not exists paused_at timestamptz;

create table if not exists public.admin_log (
  id bigserial primary key, at timestamptz not null default now(), admin_id uuid, action text not null, target uuid, detail jsonb);
alter table public.admin_log enable row level security;
revoke all on public.admin_log from anon, authenticated;

-- alle Zeitstempel (Epoch-Millisekunden) im Spielstand um d verschieben
create or replace function public.kh_shift_times(j jsonb, d bigint) returns jsonb
language plpgsql immutable set search_path = public as $$
declare k text; v jsonb; r jsonb; n numeric;
begin
  if jsonb_typeof(j) = 'number' then
    n := (j #>> '{}')::numeric;
    if n between 1500000000000 and 4000000000000 then return to_jsonb(n::bigint + d); end if;
    return j;
  elsif jsonb_typeof(j) = 'object' then
    r := '{}'::jsonb;
    for k, v in select key, value from jsonb_each(j) loop r := r || jsonb_build_object(k, public.kh_shift_times(v, d)); end loop;
    return r;
  elsif jsonb_typeof(j) = 'array' then
    r := '[]'::jsonb;
    for v in select value from jsonb_array_elements(j) loop r := r || jsonb_build_array(public.kh_shift_times(v, d)); end loop;
    return r;
  end if;
  return j;
end $$;

-- pausiertes Spiel: Spielzüge (Änderung von state) nur noch für Admins
create or replace function public.kh_block_paused() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if old.paused_at is not null and new.paused_at is not null and new.state is distinct from old.state
     and not exists (select 1 from public.admins where user_id = auth.uid()) then
    raise exception 'Das Spiel ist pausiert.';
  end if;
  return new;
end $$;
drop trigger if exists kh_block_paused on public.games;
create trigger kh_block_paused before update on public.games for each row execute function public.kh_block_paused();

create or replace function public.admin_pause_game(p_game uuid) returns void
language plpgsql security definer set search_path = public as $$
begin
  perform public.require_admin();
  update public.games set paused_at = now() where id = p_game and status = 'playing' and paused_at is null;
  insert into public.admin_log (admin_id, action, detail) values (auth.uid(), 'pause', jsonb_build_object('game', p_game));
end $$;

create or replace function public.admin_resume_game(p_game uuid) returns void
language plpgsql security definer set search_path = public as $$
declare g public.games; d bigint;
begin
  perform public.require_admin();
  select * into g from public.games where id = p_game for update;
  if g.id is null or g.paused_at is null then return; end if;
  d := (extract(epoch from (now() - g.paused_at)) * 1000)::bigint;
  update public.games set state = public.kh_shift_times(state, d), paused_at = null, version = version + 1, updated_at = now() where id = p_game;
  insert into public.admin_log (admin_id, action, detail) values (auth.uid(), 'resume', jsonb_build_object('game', p_game, 'ms', d));
end $$;

drop function if exists public.admin_games();
create or replace function public.admin_games()
returns table (id uuid, code text, status text, phase text, players jsonb, created_at timestamptz, updated_at timestamptz, paused_at timestamptz)
language plpgsql stable security definer set search_path = public as $$
begin
  perform public.require_admin();
  return query select g.id, g.code, g.status, (g.state->>'phase')::text, g.players, g.created_at, g.updated_at, g.paused_at
    from public.games g order by g.updated_at desc limit 50;
end $$;

create or replace function public.admin_players()
returns table (id uuid, name text, last_sign_in_at timestamptz, games bigint, wins bigint, is_admin boolean,
               balance int, staub int, luck int, free_boxes int, streak int, items bigint, best_plus int)
language plpgsql stable security definer set search_path = public as $$
begin
  perform public.require_admin();
  return query
    select u.id, coalesce(p.name, u.raw_user_meta_data->>'name', u.email)::text, u.last_sign_in_at,
           (select count(*) from public.game_results r where r.player_id = u.id),
           (select count(*) from public.game_results r where r.player_id = u.id and r.won),
           exists (select 1 from public.admins a where a.user_id = u.id),
           coalesce(w.balance, 0), coalesce(w.staub, 0), coalesce(w.luck, 0), coalesce(w.free_boxes, 0), coalesce(bs.streak, 0),
           (select count(*) from public.shop_inventory i where i.user_id = u.id),
           coalesce((select max(i.plus) from public.shop_inventory i where i.user_id = u.id), 0)
      from auth.users u
      left join public.profiles p on p.id = u.id
      left join public.shop_wallets w on w.user_id = u.id
      left join public.shop_box_state bs on bs.user_id = u.id
     where u.email is not null and u.email like '%@kuhhandel.app'
     order by u.last_sign_in_at desc nulls last;
end $$;

-- p_kind: dublonen | staub | luck | boxes ; negativ = abziehen (nie unter 0)
create or replace function public.admin_give(p_user uuid, p_kind text, p_amount int) returns jsonb
language plpgsql security definer set search_path = public as $$
declare w public.shop_wallets;
begin
  perform public.require_admin();
  if p_kind not in ('dublonen', 'staub', 'luck', 'boxes') then raise exception 'Unbekannte Art'; end if;
  if coalesce(p_amount, 0) = 0 or abs(p_amount) > 100000 then raise exception 'Menge zwischen -100000 und 100000 (nicht 0)'; end if;
  insert into public.shop_wallets (user_id, balance) values (p_user, 0) on conflict (user_id) do nothing;
  update public.shop_wallets set
      balance = greatest(0, balance + case when p_kind = 'dublonen' then p_amount else 0 end),
      staub = greatest(0, staub + case when p_kind = 'staub' then p_amount else 0 end),
      luck = greatest(0, luck + case when p_kind = 'luck' then p_amount else 0 end),
      free_boxes = greatest(0, free_boxes + case when p_kind = 'boxes' then p_amount else 0 end), updated_at = now()
    where user_id = p_user returning * into w;
  insert into public.admin_log (admin_id, action, target, detail) values (auth.uid(), 'give', p_user, jsonb_build_object('kind', p_kind, 'amount', p_amount));
  return jsonb_build_object('balance', w.balance, 'staub', w.staub, 'luck', w.luck, 'free_boxes', w.free_boxes);
end $$;

create or replace function public.admin_give_item(p_user uuid, p_item text) returns void
language plpgsql security definer set search_path = public as $$
begin
  perform public.require_admin();
  if not exists (select 1 from public.shop_box_pool where item_id = p_item) then raise exception 'Unbekannter Gegenstand'; end if;
  insert into public.shop_inventory (user_id, item_id) values (p_user, p_item) on conflict (user_id, item_id) do update set n = public.shop_inventory.n + 1;
  insert into public.admin_log (admin_id, action, target, detail) values (auth.uid(), 'item', p_user, jsonb_build_object('item', p_item));
end $$;

create or replace function public.admin_set_plus(p_user uuid, p_item text, p_plus int) returns void
language plpgsql security definer set search_path = public as $$
begin
  perform public.require_admin();
  if p_plus < 0 or p_plus > 6 then raise exception 'Stufe 0 bis 6'; end if;
  update public.shop_inventory set plus = p_plus, glut = 0 where user_id = p_user and item_id = p_item;
  insert into public.admin_log (admin_id, action, target, detail) values (auth.uid(), 'plus', p_user, jsonb_build_object('item', p_item, 'plus', p_plus));
end $$;

create or replace function public.admin_log_list() returns table (at timestamptz, admin_name text, action text, target_name text, detail jsonb)
language plpgsql stable security definer set search_path = public as $$
begin
  perform public.require_admin();
  return query select l.at, coalesce(pa.name, '?')::text, l.action, pt.name::text, l.detail
    from public.admin_log l left join public.profiles pa on pa.id = l.admin_id left join public.profiles pt on pt.id = l.target
    order by l.at desc limit 100;
end $$;

create or replace function public.admin_overview() returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  perform public.require_admin();
  return jsonb_build_object(
    'players', (select count(*) from auth.users where email like '%@kuhhandel.app'),
    'playing', (select count(*) from public.games where status = 'playing' and updated_at > now() - interval '10 minutes'),
    'paused', (select count(*) from public.games where paused_at is not null),
    'games_today', (select count(*) from public.games where created_at > now() - interval '1 day'),
    'errors', (select count(*) from public.error_reports where created_at > now() - interval '1 day'),
    'dublonen', (select coalesce(sum(balance), 0) from public.shop_wallets),
    'staub', (select coalesce(sum(staub), 0) from public.shop_wallets));
end $$;

do $$ declare f text; begin
  foreach f in array array['admin_pause_game(uuid)', 'admin_resume_game(uuid)', 'admin_games()', 'admin_players()', 'admin_give(uuid,text,int)', 'admin_give_item(uuid,text)',
    'admin_set_plus(uuid,text,int)', 'admin_log_list()', 'admin_overview()'] loop
    execute format('revoke all on function public.%s from public, anon', f);
    execute format('grant execute on function public.%s to authenticated', f);
  end loop;
end $$;
revoke all on function public.kh_shift_times(jsonb, bigint) from public, anon, authenticated;
