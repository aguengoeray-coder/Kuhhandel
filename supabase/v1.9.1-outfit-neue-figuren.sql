-- v1.9.1 (Alp 28.11.2026 23:34): Kopf/Brust/Beine der neuen Figuren (Mina, Linda, Nila) ließen sich nicht anziehen –
-- shop_set_outfit hatte eine feste Avatar-Liste. Jetzt: jeder gekaufte Avatar (keine Sprüche/Emotes) zählt.
-- Rückweg: die shop_set_outfit-Fassung aus v1.1-geschenke-setjackpot.sql erneut ausführen
create or replace function public.shop_set_outfit(p_outfit jsonb)
returns jsonb
language plpgsql security definer set search_path = public
as $$
declare v_uid uuid := auth.uid(); k text; v text; v_av text; v_out jsonb := '{}'::jsonb; v_parts text[];
begin
  if v_uid is null then raise exception 'Bitte anmelden'; end if;
  for k in select unnest(array['kopf','brust','beine','ding']) loop
    v := nullif(p_outfit->>k, '');
    if v is null then continue; end if;
    if position(':' in v) = 0 or split_part(v, ':', 1) <> k then raise exception 'Falsches Fach: %', v; end if;
    v_av := split_part(v, ':', 2);
    if k <> 'ding' and v_av !~ '^(spruch|emote|design)-'
       and exists (select 1 from public.shop_purchases where user_id = v_uid and item_id = v_av) then
      v_out := v_out || jsonb_build_object(k, v); continue;
    end if;
    if exists (select 1 from public.shop_inventory where user_id = v_uid and item_id = v) then
      v_out := v_out || jsonb_build_object(k, v); continue;
    end if;
    raise exception 'Dieses Teil hast du nicht: %', v;
  end loop;
  v := nullif(p_outfit->>'fx', '');
  if v is not null then
    select parts into v_parts from public.shop_box_sets where set_id = v;
    if v_parts is not null then
      if (select count(*) from public.shop_inventory where user_id = v_uid and item_id = any(v_parts)) < 3 then raise exception 'Dafür brauchst du das ganze Set'; end if;
    elsif not exists (select 1 from public.shop_purchases where user_id = v_uid and item_id = v) then raise exception 'Dafür brauchst du das ganze Set';
    end if;
    v_out := v_out || jsonb_build_object('fx', v);
  end if;
  update public.shop_wallets set outfit = v_out, updated_at = now() where user_id = v_uid;
  return v_out;
end $$;
revoke all on function public.shop_set_outfit(jsonb) from public, anon;
grant execute on function public.shop_set_outfit(jsonb) to authenticated;
