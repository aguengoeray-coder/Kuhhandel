-- v2.19.2 (Alp 04.12.2026 „Merge go“ für #144): Zweihand-Waffen – 5 neue legendäre (Truhe), 2 neue mythische (nur Schmiede).
--   Legendär → Mythisch per Rezept (2× dasselbe): Schwert & Schild / Dreschflegel & Schild / Zwillingsäxte → Drachenschwert & Schild,
--   Zwillingsklingen / Schattendolche → Sternenklingen. Die Mythisch-Liste in 4 Funktionen wird um die 2 neuen ergänzt (Rest bleibt wie live).
-- Rückweg: delete from public.shop_box_pool where item_id in ('ding:ritterwacht','ding:zwillingsklingen','ding:zwillingsaexte','ding:schattendolche','ding:bauernkrieger');
--          kh_recipe aus supabase/v2.18.4-rezepte.sql neu einspielen; in kh_news_myth, kh_salvage_one, shop_open_box, shop_repair
--          ,'ding:sternenklingen','ding:drachenwacht' wieder entfernen (gleicher replace-Block, umgekehrt).

insert into public.shop_box_pool (item_id, rarity) values
  ('ding:ritterwacht', 'legendaer'),
  ('ding:zwillingsklingen', 'legendaer'),
  ('ding:zwillingsaexte', 'legendaer'),
  ('ding:schattendolche', 'legendaer'),
  ('ding:bauernkrieger', 'legendaer')
on conflict (item_id) do update set rarity = excluded.rarity;

do $do$
declare f regprocedure; d text;
begin
  foreach f in array array['public.kh_news_myth()'::regprocedure, 'public.kh_salvage_one(uuid,text)'::regprocedure, 'public.shop_open_box(text)'::regprocedure, 'public.shop_repair(text)'::regprocedure] loop
    d := pg_get_functiondef(f);
    if position('ding:sternenklingen' in d) = 0 then
      execute replace(d, $q$'ding:einhornlanze'$q$, $q$'ding:einhornlanze','ding:sternenklingen','ding:drachenwacht'$q$); -- MYTHISCH_NEU
    end if;
  end loop;
end $do$;

create or replace function public.kh_recipe(p_item text) returns text language sql immutable set search_path = public as $$
  select case p_item
    when 'ding:goldhammer' then 'ding:donnerhammer'
    when 'ding:geldkoffer' then 'ding:koenigszepter'
    when 'ding:gurkensaebel' then 'ding:sense'
    when 'ding:dreizack' then 'ding:drachenaxt'
    when 'ding:egitarre' then 'ding:kristallglocke'
    when 'ding:kristallschwert' then 'ding:kristallglocke'
    when 'ding:lasersaebel' then 'ding:flammenschwert'
    when 'ding:katana' then 'ding:flammenschwert'
    when 'ding:laser-rot' then 'ding:laser-lila'
    when 'ding:laser-gruen' then 'ding:laser-gold'
    when 'ding:bumerang' then 'ding:sternenbogen'
    when 'ding:donnerhammer' then 'ding:kosmoshammer'
    when 'ding:koenigszepter' then 'ding:kosmoshammer'
    when 'ding:flammenschwert' then 'ding:regenbogenklinge'
    when 'ding:sense' then 'ding:regenbogenklinge'
    when 'ding:drachenaxt' then 'ding:regenbogenklinge'
    when 'ding:sternenbogen' then 'ding:einhornlanze'
    when 'ding:kristallglocke' then 'ding:einhornlanze'
    when 'ding:laser-lila' then 'ding:regenbogenklinge'
    when 'ding:laser-gold' then 'ding:regenbogenklinge'
    when 'ding:ritterwacht' then 'ding:drachenwacht'
    when 'ding:bauernkrieger' then 'ding:drachenwacht'
    when 'ding:zwillingsaexte' then 'ding:drachenwacht'
    when 'ding:zwillingsklingen' then 'ding:sternenklingen'
    when 'ding:schattendolche' then 'ding:sternenklingen'
    else null end; -- kh_recipe = RECIPES
$$;
revoke all on function public.kh_recipe(text) from public, anon, authenticated;
