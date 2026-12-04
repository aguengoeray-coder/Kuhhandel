-- v2.10 (Alp 04.12.2026 „Ja go“): Emote „Waffen-Schaden“ (200 Dublonen) + K.o.-Meldung im Laufband (+6-Angriff)
-- Rückweg: shop_buy aus supabase/v2.1.4-designs.sql erneut einspielen; drop function public.shop_news_ko(uuid, text);
--          news_recent aus supabase/v2.6-news.sql (Rückgabe ohne target: erst drop function public.news_recent()); alter table public.news drop column target;

-- 1) Preisliste: neues Emote
create or replace function public.shop_buy(p_item_id text)
returns table(new_balance integer, item_id text)
language plpgsql security definer set search_path to 'public'
as $function$
declare v_price integer; v_balance integer;
begin
  if auth.uid() is null then raise exception 'Bitte anmelden'; end if;
  v_price := case p_item_id
    when 'noergler' then 60
    when 'opa-ratte' then 60
    when 'business-huhn' then 60
    when 'spar-schwein' then 60
    when 'boersen-gauner' then 90
    when 'disco-kuh' then 90
    when 'raketen-esel' then 90
    when 'piraten-papagei' then 90
    when 'daemonenritter' then 150
    when 'cyborg-hahn' then 150
    when 'kuh-kaiser' then 150
    when 'bennet-verletzt' then 120
    when 'nico-schreit' then 120
    when 'alp-quasselt' then 120
    when 'mr-passt-schon' then 120
    when 'mama-sports' then 60
    when 'dumme-kuh' then 150
    when 'dickes-huhn' then 60
    when 'bontje-lebkuchen' then 60
    when 'schmatz-zwillinge' then 60
    when 'nacht-gohan' then 60
    when 'mogli-schielt' then 60
    when 'dicker-gojo' then 60
    when 'klimmzug-mina' then 120
    when 'turn-linda' then 120
    when 'quengel-nila' then 120
    when 'spruch-daumen' then 10
    when 'spruch-passt-schon' then 10
    when 'spruch-blablabla' then 10
    when 'spruch-nico' then 10
    when 'spruch-gute-idee' then 10
    when 'spruch-ihh' then 10
    when 'spruch-bastard' then 10
    when 'spruch-gute-ideen' then 20
    when 'spruch-dickes-huhn' then 10
    when 'spruch-dumme-kuh' then 10
    when 'spruch-hunger' then 10
    when 'spruch-bau-mal' then 10
    when 'spruch-kurzer' then 10
    when 'spruch-schmatz' then 10
    when 'spruch-how-old' then 10
    when 'emote-pruegel' then 100
    when 'spruch-eigener' then 50
    when 'emote-auslachen' then 60
    when 'emote-schleimen' then 60
    when 'emote-torte' then 80
    when 'emote-verschwoerung' then 100
    when 'emote-baum' then 120
    when 'emote-waffe' then 200
    when 'design-kuhfell' then 100
    when 'design-heuboden' then 120
    when 'design-boerse' then 150
    when 'design-weide' then 200
    else null end;
  if v_price is null then raise exception 'Unbekannter Shop-Artikel'; end if;

  insert into public.shop_wallets (user_id, balance)
  values (auth.uid(), 0) on conflict (user_id) do nothing;
  select w.balance into v_balance from public.shop_wallets w
   where w.user_id = auth.uid() for update;
  if exists (select 1 from public.shop_purchases p
             where p.user_id = auth.uid() and p.item_id = p_item_id) then
    raise exception 'Diesen Artikel hast du bereits';
  end if;
  if v_balance < v_price then raise exception 'Nicht genügend Dublonen'; end if;

  insert into public.shop_purchases (user_id, item_id, price)
  values (auth.uid(), p_item_id, v_price);
  update public.shop_wallets
     set balance = balance - v_price, updated_at = now()
   where user_id = auth.uid() returning balance into v_balance;
  return query select v_balance, p_item_id;
end $function$;

-- 2) Laufband: „X hat Y mit … +6 ausgeknockt“ – nur wer das Emote besitzt, eine +6-Waffe trägt, mit Y in derselben Partie sitzt; höchstens alle 3 Minuten
alter table public.news add column if not exists target text;
create or replace function public.shop_news_ko(p_game uuid, p_target text) returns void
language plpgsql security definer set search_path = public as $$
declare v_uid uuid := auth.uid(); g public.games; v_ding text; v_plus int; v_tname text;
begin
  if v_uid is null then return; end if;
  if not exists (select 1 from public.shop_purchases where user_id = v_uid and item_id = 'emote-waffe') and not public.is_admin() then return; end if;
  select outfit ->> 'ding' into v_ding from public.shop_wallets where user_id = v_uid;
  select plus into v_plus from public.shop_inventory where user_id = v_uid and item_id = v_ding;
  if v_ding is null or coalesce(v_plus, 0) < 6 then return; end if;
  select * into g from public.games where id = p_game;
  if g.id is null or g.status = 'ended' then return; end if;
  if not exists (select 1 from jsonb_array_elements(g.players) p where p->>'id' = v_uid::text) then return; end if;
  select p->>'name' into v_tname from jsonb_array_elements(g.players) p where coalesce(p->>'seat', p->>'id') = p_target or p->>'id' = p_target limit 1;
  if v_tname is null then return; end if;
  if exists (select 1 from public.news where kind = 'ko' and user_id = v_uid and created_at > now() - interval '3 minutes') then return; end if;
  insert into public.news (kind, user_id, name, item, plus, target)
  values ('ko', v_uid, coalesce((select name from public.profiles where id = v_uid limit 1), 'Jemand'), v_ding, 6, left(v_tname, 40));
end $$;
revoke all on function public.shop_news_ko(uuid, text) from public, anon;
grant execute on function public.shop_news_ko(uuid, text) to authenticated;

drop function if exists public.news_recent();
create function public.news_recent() returns table (created_at timestamptz, kind text, name text, item text, plus int, score int, target text)
language sql stable security definer set search_path = public as $$
  select created_at, kind, name, item, plus, score, target from public.news where created_at > now() - interval '7 days' order by created_at desc limit 20;
$$;
revoke all on function public.news_recent() from public, anon;
grant execute on function public.news_recent() to authenticated;
