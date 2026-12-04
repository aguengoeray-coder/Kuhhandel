-- v2.20 (Alp 04.12.2026 „Ja Go und Merge Flächenschaden“): Emote „Flächenschaden“ für einmalig 500 Dublonen.
-- Ergänzt die shop_buy-Preisliste um eine Zeile (Rest bleibt wie live):  when 'emote-flaeche' then 500
-- Rückweg: dieselbe Ersetzung umgekehrt (Zeile wieder entfernen).
do $do$
declare d text := pg_get_functiondef('public.shop_buy(text)'::regprocedure);
begin
  if position('emote-flaeche' in d) = 0 then
    execute replace(d, $q$when 'emote-waffe-plus' then 300$q$, $q$when 'emote-waffe-plus' then 300
    when 'emote-flaeche' then 500$q$);
  end if;
end $do$;
