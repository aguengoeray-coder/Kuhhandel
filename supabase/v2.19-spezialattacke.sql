-- v2.19 (Alp 04.12.2026 „Ja soll rein“): Emote „Spezialattacke“ für 600 Dublonen in die Preisliste.
-- Ergänzt die bestehende shop_buy-Preisliste um eine Zeile (alles andere bleibt, wie es live ist):
--   when 'emote-spezial' then 600
-- Rückweg: dieselbe Ersetzung umgekehrt (Zeile wieder entfernen), siehe unten.
do $do$
declare d text := pg_get_functiondef('public.shop_buy(text)'::regprocedure);
begin
  if position('emote-spezial' in d) = 0 then
    execute replace(d, $q$when 'emote-waffe-plus' then 300$q$, $q$when 'emote-waffe-plus' then 300
    when 'emote-spezial' then 600$q$);
  end if;
end $do$;
-- Rückweg:
-- do $do$ declare d text := pg_get_functiondef('public.shop_buy(text)'::regprocedure);
-- begin execute replace(d, E'\n    when ''emote-spezial'' then 600', ''); end $do$;
