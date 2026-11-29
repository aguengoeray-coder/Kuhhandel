-- v2.1.4 Spielfeld-Designs im Shop (Alp 29.11.2026 20:58): Kuhfell 100, Heuboden 120, Tierbörse 150, Abendweide 200 Dublonen
-- Besitz wie bisher über shop_purchases („design-<id>“) – die App zeigt sie unter Shop → Designs und ☰ → Aussehen.
-- Rückweg: supabase/v2.1.1-kiste-preise.sql (nur der shop_buy-Teil) erneut ausführen.
create or replace function public.shop_buy(p_item_id text)
returns table(new_balance integer, item_id text)
language plpgsql security definer set search_path = public
as $$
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
end $$;
revoke all on function public.shop_buy(text) from public, anon;
grant execute on function public.shop_buy(text) to authenticated;
