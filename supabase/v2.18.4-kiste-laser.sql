-- v2.18.4 (Alp 04.12.2026 „Laser in 4 Farben Go“): Laser-Säbel Rot/Grün (Episch), Lila/Gold (Legendär) kommen in die Kisten.
-- Rückweg: delete from public.shop_box_pool where item_id in ('ding:laser-rot','ding:laser-gruen','ding:laser-lila','ding:laser-gold');
insert into public.shop_box_pool (item_id, rarity) values
  ('ding:laser-rot', 'episch'),
  ('ding:laser-gruen', 'episch'),
  ('ding:laser-lila', 'legendaer'),
  ('ding:laser-gold', 'legendaer')
on conflict (item_id) do update set rarity = excluded.rarity;
