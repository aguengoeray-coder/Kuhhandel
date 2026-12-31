# AI_HANDOFF.md – offene Übergaben

Nur **offene** Übergaben stehen hier, die neueste oben. Erledigtes wandert nach `AI_HANDOFF_ARCHIV.md`.
Vor jeder Arbeit: `AGENTS.md` (Ampel!), `PROJECT_STATUS.md`, dann diesen Eintrag lesen und `git log origin/main` prüfen.

### Vorlage für neue Einträge
```
## TT.MM.JJJJ HH:MM – <von> → <an>: <Thema>
Branch: …  ·  Commit: …  ·  PR: #…  ·  Stufe: 🟢/🟡/🔴
Dateien: …
Tests: npm test ✓/✗ · check.mjs ✓/✗ · e2e (views/sizes/fullgame) ✓/✗ · CI-Lauf: <Link>
Offen: …
Nächster Schritt / wer: …
```

## 31.12.2026 13:15 – Claude → Alp: v2.74.0 Quartett-Show 4 s
- Branch `claude/quartett-kuerzer`. `js/quartets.js` (`QSHOW_MS`).

## 31.12.2026 12:30 – Claude → Alp: v2.73.0 Feinschliff
- Branch `claude/feinschliff-ende`. `src/engine.js` (`ESEL_SHOW_MS`, `auction.eselX`), `js/game.js` (Esel-Show-Start, `AW_*`, `cantBig`), `css/style.css`, Test, Doku.
- Offen: Quartett-Show-Länge (Alp entscheidet), Spickzettel-Update.

## 22.12.2026 13:30 – Claude → Alp: v2.72.0 Kuhhandel-Schrift
- Branch `claude/kuhhandel-schrift`. `js/game.js` (Text „Gewinner: alle n“), `css/style.css` (`.stage .tduel` Schriftgrößen).

## 22.12.2026 13:15 – Claude → Alp: v2.71.0 Spielerfarben
- Branch `claude/spielerfarben`. `js/game.js` (`actorId` Hauptperson, `--pc`/`--wc`, `who2`, `.own`, `.pn`), `css/style.css`.
- Offen: Kuhhandel-Mitte Schrift.

## 22.12.2026 12:30 – Claude → Alp: v2.70.0 Farben
- Branch `claude/farben`. `js/game.js` (`actorId` → Banner-Farbe, Überboten klein weg, Passen ausgeblendet beim Führen, Gebot „davor“, Intro-Zeiten), `src/engine.js` (`VETO_ASK_MS` 13500), `css/style.css`, CLAUDE/AGENTS.
- Offen: Kuhhandel-Mitte Schrift.

## 22.12.2026 11:30 – Claude → Alp: v2.69.0 Mitte
- Branch `claude/mitte-fixes`. `js/game.js` (Spezialkarte/Versteigerung Info in `aside.r`, Ratten-Banner, `<!--LASTROUND-->`, `shelfFit` + `.blockopt/.sidep`), `css/style.css`.
- Offen: Banner-Farben, Kuhhandel-Schrift (separates Update).

## 22.12.2026 03:00 – Claude → Alp: v2.68.0 Seitenfenster
- Branch `claude/seiten-layout`. `js/game.js` (`sidePanels`, `.deckn`, `twho.me`, Gegenangebot-Summe), `css/style.css`, `e2e/lib/checks.mjs` (`.sidep` in Gruppe center).
- Offen: Schritt 2 (Versteigerung/Spezialkarte/Ratte) – Screenshots vorlegen, Alp wählt.

## 22.12.2026 02:00 – Claude → Alp: v2.67.0 Auto-Buzz
- Branch `claude/auto-buzz`. `src/engine.js` (`setBuzzPreset`, `rpsTimeout`, `specialTop`, `specialBuzzes`, `SP_RPS_MS`, Events `fby`/`fself`), `js/game.js`, `js/bots.js`, `js/app.js`, `js/demo.js` (`?demo=specialauto`, `specialtie`), CSS, Tests, Doku.
- Geprüft: Engine-Tests, Browser-Ablauf (Tipp, Zeitablauf, Auto-Buzz feuert), Start-Schnick-Schnack-Schnuck 6/6.

## 22.12.2026 00:50 – Claude → Alp: v2.66.0 Passen + Texte
- Branch `claude/passen-fuehrt`. Dateien: `src/engine.js` (bid: Überbotener raus aus `passed`; passAuction: Führender = no-op), `js/game.js` (Knopf „Du führst“, `nameAcc` für „gegen dich“), `css/style.css` (Schriftgrößen), Tests, Doku.
- Tests: `npm test`, `check.mjs`, e2e. Offen: Bietknöpfe-Idee (Alp entscheidet).

## 18.12.2026 00:40 – Claude → Alp: v2.52 Zug zurück
Branch: claude/v2.52-zug-zurueck  ·  Stufe: 🟡 SQL (Alp: Go für Umsetzung, Screenshot vor Livegang)
Dateien: js/app.js, js/game.js, supabase/v2.52-zug-zurueck.sql, Versionen/Doku
Tests: npm test ✓ · check.mjs ✓ · SQL lokal (Postgres 16) ✓
Offen: Merge-Go von Alp, danach SQL über Connector ausführen + Advisors. Nico ist bereits kein Admin mehr (nur Alp in `admins`).


---

## 11.12.2026 01:50 – Claude → Alp/Codex: v2.34.0 Geräusche + Musik
Branch: `claude/v2.33-sounds-musik` · Stufe: 🟢 (Sounds), Alp sieht vorher Screenshot
Dateien: `js/voices.js` (alle Einträge + `ANIMAL_VOICE`), `js/sounds.js` (Aufnahmen über AudioContext, Vorladen, `hasVoice`), `js/music.js` (neu), `js/game.js` (Tierlaut für alle 10, `ctx.music(intense)`, Menü 🎵), `js/app.js` (`kh_music`, „Du bist dran“-Ton), `sounds/*.mp3`, `music/*.mp3`.
Hinweise: Quellen alle Freesound CC0 (IDs in den Dateien). Musik nur am Tisch; Standard „leise“. In `?demo=` stumm.
Offen: Klang auf iPhone/iPad prüfen (Lautstärke-Verhältnis Musik/Geräusche, Loop-Übergang).

## 04.12.2026 06:30 – Claude → Alp/Codex: v2.9.3–v2.11 (Waffen-Schaden, Fernkampf)

- Live: v2.9.3–v2.9.6 (Schmiede-Vorschau, Seltenheit skaliert Aura, Regenbogen Mythisch, Trank-Rückfall ab +3 per SQL), #131 v2.10.0 Emote „Waffen-Schaden“ (`js/theater.js` Szene `waffe`, SQL `v2.10-waffenschaden.sql` ausgeführt + geprüft).
- Live #132 (v2.11, SQL ausgeführt + geprüft). Branch `claude/v2.12-gags`: Zielen mit Waffe (`waim`, `data-tlead` = Strahl ab Spitze), Tier-Gags `revealGag()` in `js/game.js`, Ratten-Sprint + `ratwink`, 💬-Reiter, `.prow` ganz antippbar, Waffen-Abklingzeit 20 s.
- Früher Branch `claude/v2.11-fernkampf`: Szene `waffe2` (Strahl vom Platz: `free(..., { beam: ziel })`, Länge/Winkel misst `theaterFx` → `--bl`/`--ba`), Emote `emote-waffe-plus` 300, +5 ohne Spitzen-Flammen (Aura mit senkrechtem Rauschen + blaue Glut), Effekte über Plätzen ganz oben nach unten geschoben. SQL `v2.11-waffenschaden-plus.sql` nach Merge ausführen.
- v2.13 (Branch `claude/v2.13-shows`): `quartetShow(…, fig)` mit `HERO` je Tier in `js/quartets.js`; Siegerehrung `podWeapon/podTarget` + `podBeamFx()` in `js/game.js`. Demo: `?demo=won&pop=1&q4=1&qa=kuh&allav=1`, `?demo=ended&allav=1&podium=1&podw=u4:donnerhammer:6`.
- v2.14 (`claude/v2.14-geheime`): `ENH.shown`=6/`ENH.max`=10, `hiddenFx()` + `flameFilter()` in `js/outfits.js`, `secretHit()` in `js/theater.js`; Stufen +7…+10 bewusst nirgends erklären (Alp).
- v2.15–v2.17: Sprite-Cache Auren (`auraSprite`), Kuh-/Waffen-Kiste `shop_open_box(p_kind)`, Wracks `shop_repair`, Doppelte `shop_upgrade_dupe`; v2.17 großer Trank `luck_big`, `shop_enhance(p_item,p_luck,p_big)`, `shop_buy_luck_big`, Waffen-Kiste 120 + Garantie `since_wlegend` 15. SQL `v2.17-grosser-trank.sql` direkt nach Merge ausführen (App ruft schon `p_big`).
- v2.14.1: `root.onpointerup` löst jetzt immer aus (Klick danach wird über `tapState.fired` verworfen). K.O.-Liegen (`.prow.ko`/`.meplate.ko`) in Chromium geprüft ok – Alp meldet, es liegt nicht: Gerät/Stufe klären.
- v2.15: Sprite-Cache `auraSprite()`/`freezeAt()` in `js/outfits.js` (Filter-Aura → Bildstreifen als SVG-Data-URL, `.wsheet` steps(N)); `setSprites(false)` = alte Live-Filter. `heroCls()` in `js/game.js` (+9/+10 Rahmen).
- v2.16 (`claude/v2.16-kiste`): `shop_open_box(p_kind)` (kuh/waffe), `shop_wrecks` + `shop_repair`, `shop_upgrade_dupe` (bis +3), Konstanten `WAFFE_BOX_PRICE/BOX_BONUS/DUPE_MAX/REPAIR` in `js/outfits.js` (Test prüft gegen SQL). SQL nach Merge ausführen.
- Offen (Alp-Wünsche): legendäre Waffen-Designs (erst zeigen), Ruhmeshalle A, Tisch-Profile A, Geschenk-Knopf, neue Items (Skateboard, Fahrzeuge von vorn), Shop-Vorschau der Angriffe.

## 04.12.2026 00:20 – Claude → Alp/Codex: v2.8–v2.9.2 (Tutorial, Waffen-Leuchten, Outfits)

- Live: #123 Tutorial (js/tutorial.js), #124 v2.9.0 (Effekte-Schalter `theme.fx`, Platz „Figur“ weg, Profilbild = gewählte Figur unabhängig vom Helm), #125 v2.9.1 (Leuchtrand ohne CSS-Filter – Safari kann drop-shadow in SVG nicht; Auren gestaffelt; Flammen an der Spitze über `WTOP`; 5 Outfits + SQL `v2.9.1-outfits5.sql` eingespielt).
- Wichtig für Effekte: Jede CSS-Animation in einer Figur-SVG zwingt alle SVG-Filter darin, jedes Bild neu zu rechnen. Filterfläche klein halten, neue Effekte lieber ohne Filter bauen. Messen mit rAF-Zähler in Chromium (Ausrüstung, `?demo=start&klick=1&plus=N&wear=ding:donnerhammer&shoptab=garderobe`).
- Branch `claude/v2.9.2-stufen`: Stufen-Charakter (+1 Funken, +2 Frost, +3 Glut, +5 Außenschein, +6 schwarze Blitze).

## 03.12.2026 20:45 – Claude → Alp/Codex: v2.7 live, Dublonen-Reset, v2.8 Tutorial (PR)

- PR #122 gemergt (7cfd29f), SQL `v2.7-wirtschaft.sql` + `v2.7.1-dublonen-reset.sql` per Connector eingespielt (Alp „Go“). Prüfung: neue Belohnungsarten, `shop_salvage_dupes`, `kh_welcome`, neue Uppen-Chancen aktiv; 11 Konten auf 0 Dublonen, alte Stände (Summe 1704) in `shop_wallets_backup_v27`.
- Branch `claude/v2.8-tutorial`: `js/tutorial.js` (neu), `js/app.js` (Modal `tutorial`, Einstellungen-Zeile, Auto-Start einmal je Konto/Gerät `kh_tut_<id>`), CSS, Test. Demo: `?demo=start&tut=1…8`.

## 03.12.2026 20:15 – Claude → Alp/Codex: v2.7.0 Wirtschaft (PR offen, 🟡)

- Branch `claude/v2.7-wirtschaft`. Dateien: `supabase/v2.7-wirtschaft.sql` (neu), `src/engine.js` (`state.final` für Platz 2), `js/outfits.js` (ENH/SALVAGE/LUCK_PRICE/EARN, Kisten-Rückgabe), `js/shop.js`, `js/app.js`, `js/game.js`, `js/shopavatars.js`, CSS, Test `v2.7 Wirtschaft`.
- SQL lokal getestet (Belohnungen, Tagesbonus einmal, Uppen-Statistik, Doppelte, Kiste, Sammelbuch, Serie, Willkommenspaket). Erst NACH dem App-Merge per Connector einspielen; Rückweg steht oben in der Datei.
- Offen: Tutorial (Stil-Wahl von Alp), Reset der Kontostände (🔴, nur auf „Reset“).

## 03.12.2026 18:10 – Claude → Alp/Codex: v2.6.0–v2.6.4 live (Pergament-Design, News)
- PRs #116–#120. Design-Sprache: Fenster = „Pergament im Holzrahmen“ (CSS-Variablen `--pg-*` in `css/style.css`, Block „v2.6“), Shop = „Taverne“ (`.tav` in `css/shop.css`). Spielfeld/Spielkarten/Aktionsknöpfe bleiben bewusst unverändert.
- News: Tabelle `news`, lesen `news_recent()`, schreiben nur Trigger (`game_results` Sieg, `shop_box_log` mythisch) + `shop_enhance` (ab +4, Bruch ab +4). Laufband in `js/app.js` (`newsItem`).
- Kuhhandel-Ergebnis (`js/game.js`, `swapSide`): Tausch ohne feste Pixel, Beschriftung wechselt auf „bekommt“.
- Tests: npm test, check.mjs, e2e views+sizes grün.
- Offen: Geheimauftrag-Fenster im echten Spiel ansehen; Ton/Wackeln beim Uppen auf echtem Gerät prüfen.

## 03.12.2026 15:00 – Claude → Alp/Codex: v2.4–v2.5.1 live (Admin, Taverne-Shop)
- Branches/PRs: #111 (v2.4.0 Admin), #113 (v2.4.1 Leuchten überall), #114 (v2.5.0 Taverne-Shop), v2.5.1 Kopfzeilen-/Kisten-Fix.
- Dateien: `js/shop.js` (neue Bereiche garderobe/kiste/schmiede/laden, Schmiede-Animation, Verwerten, Effekt-Wahl), `css/shop.css` (Block „.tav“), `js/app.js` (ctx: salvage, setFx, dailyOffer, audio, fxMap), `js/outfits.js` (`ENH`, `SALVAGE`, `RAR_ORDER`), `supabase/v2.5-shop-taverne.sql` (ausgeführt).
- Tests: npm test, check.mjs, e2e (views, sizes) grün; Test prüft App-Regeln = SQL.
- Offen: Ton/Wackeln auf echtem Gerät prüfen; Kisten-Serie in der Kiste anzeigen; Sammelbuch im Taverne-Stil; einheitliche Gestaltung für die restliche App (wartet auf Alps Auswahl).

## 22.11.2026 12:40 – Claude → Alp/Codex: v0.92 live
- Branch `claude/v092-effekte`, PR #68 gemergt (Merge 037191c). Dateien: js/outfits.js, js/shopavatars.js, js/shop.js, js/app.js, js/game.js, css/style.css, css/shop.css, supabase/v0.92-*.sql, test.
- Tests: npm test 84/84, check, GitHub test + e2e (alle Partien) + Workers grün.
- SQL über Connector ausgeführt (Migrationen v092_kiste_untergruende, v092_kiste_ruestung); Prüfabfrage: Pool 49, nur_monat=12 für 3 Teile, anon darf shop_open_box nicht. Advisors: keine neuen Befunde.
- Offen: nichts.

## 21.11.2026 15:30 – Claude → Alp/ChatGPT/Codex: v0.72–v0.84 live, Layout-Befund

- Live: v0.84.0 (`main` 88caf99, #59). Gemergt seit dem letzten Eintrag: #48–#59 (siehe `PROJECT_STATUS.md`).
- SQL ausgeführt (Connector): `v0.80-avatar-ablegen.sql`, `v0.84-kasse.sql`; Prüfabfragen + Advisors ohne neue Befunde.
- 21.11. abends: Zu zweit Esel-Bonus + Geld beim Aufteilen sichtbar (engine `receiveCard`/`divideChoose`/`viewFor`, Test angepasst), Aufdeck-Animation mit `--rd` (negative Verzögerung) gegen Neustart beim Neuzeichnen. Tests: npm 80/80, check, e2e views/sizes/duo grün.
- 21.11. 19:30: v0.85 live (#60, Workers-Build ✓), `v0.85-kasse-rechte.sql` ausgeführt (authenticated nur SELECT, Advisors ohne neue Befunde). v0.86 auf `claude/v086-feinschliff` (Alps Go 19:00): Knöpfe groß, Emojis in Überschriften, `cheapWin` „Sehr günstig!“, `wantText` Ratte, `.qemo` Schnell-Emojis (`ctx.quickEmoji`).
- Hinweis: In `game_results` steht noch kein Ergebnis – bei der ersten echten Partie prüfen, ob Ergebnis, Dublonen und Kasse gebucht werden.

## 20.11.2026 00:10 – Claude → Alp/ChatGPT/Codex: v0.68–v0.71
Branch: `claude/v071-feinschliff` (baut auf `claude/v070-choreo` auf)  ·  PR: #44 ✓, #45 ✓ live, #46 (v0.70) in Prüfung  ·  Stufe: 🟢 (Alps Go 19.11.)
Dateien: `js/game.js` (Choreografie: `homeWalk`, Ziele `@cash:`/`@stall:`/`@tpot` in `seatPoint`), `src/engine.js` (Hype/Blase, `applyKurs`), `css/style.css`, `js/demo.js` (`traderesult&pop=1`, `traderespond&pop=1`, `boerse&top=news|money`)
Tests: npm test 68 ✓ · check.mjs ✓ · e2e über GitHub
Offen: echte Partien spielen; danach Balance Börsen-Chaos; Shop-Ideen (Accessoires, Haustiere, Abzeichen) brauchen Preise von Alp.

## 14.11.2026 03:30 – Claude → Alp/ChatGPT/Codex: v0.61.1 + v0.62.0 + v0.63.0 live
Branch: `claude/v063-intros` (enthält `claude/v0611-muskel-esel`, `claude/v062-lebendig`) · PR #34 · Merge `29709f8` · Stufe 🟡 (Alps „Go“ 02:56)
Dateien: `js/game.js` (muscleDonkey, aliveGag, encounterHtml/INTRO_MS, Spitzenreiter/Spotlight, Finale), `css/style.css`, `js/app.js` (Intros aus, eigener Spruch, PUNCH_COOLDOWN 5 s), `js/shop.js`/`css/shop.css` (SHOP_CUSTOM), `src/engine.js` (KURS_PCTS + Gewichte), `js/demo.js`, Tests/e2e, `supabase/v0.63-eigener-spruch.sql`
SQL: v0.63 über Connector ausgeführt; Prüfung ✓ (Preis, 2 Funktionen, RLS an, kein Direktzugriff, anon gesperrt). Rückweg in der Datei.
Tests: npm test 64/64 ✓ · check.mjs ✓ · e2e views + sizes ✓ lokal, fullgame ✓ CI · Workers Build auf `main` ✓ · vor dem Merge 0 laufende Partien
Offen: Alps Antwort zur erweiterten Ampel · Börse nach echten Partien nachjustieren · 2-Spieler-Regelprüfung.

## 13.11.2026 21:25 – Claude → Alp/ChatGPT/Codex: v0.59.1 + v0.60.0 Börsen-Chaos live
Branches: `claude/v0591-groessere-tiere` (#28, 🟢 Alps „Ja mach B“) · `claude/v060-boersen-chaos` (#29, 🟡 Alps „Merge go“ 21:17) · Commit `3153ccf`
Dateien: `src/engine.js` (NEWS_PREFIX, applyNews, kursValue, isBoerse, Hektik, viewFor-Schwärzung), `js/game.js` (newsReveal, kursZettel, KURSE/aval), `js/app.js` (Schalter Warteraum/Testspiel, Debug „news“, Regeltext), `js/bots.js`, `js/debug.js`, `js/demo.js` (`?demo=news&k=…`, `?demo=boerse`), `css/style.css`, Tests/e2e
Regeln (Alp): Steuerprüfung = höchster Schein; Kurse ±50 % je Karte, addieren sich, nie unter 0; nie zusammen mit Turbo.
Tests: npm test 61/61 ✓ · check.mjs ✓ · e2e views + sizes + fullgame (inkl. `boerse4-anfang`) ✓ lokal + CI · Workers Build auf `main` ✓ · vor beiden Merges 0 laufende Partien
Offen: Supabase-Advisors (wartet auf Alp) · 2-Spieler-Regelprüfung · Börsen-Chaos nach ersten echten Partien nachjustieren (Stärke Steuer/Hektik).

## 13.11.2026 19:40 – Claude → Alp/ChatGPT/Codex: v0.59.0 „Dein Platz“ live
Branch: `claude/v059-dein-platz` → `main` · Commit: `7f7ea7a` · PR: #26 · Stufe: 🟡 (Alps „Merge-Go #26“ 19:31)
Dateien: `js/game.js` (Hand mit festen Fächern `SLOTS`, Regal `SHELF_MAX`, `mouthBubbles`), `css/style.css` (Block „v0.59“ am Ende), `e2e/lib/checks.mjs` (Ergebnis-Fenster samt Inhalt obenauf), Version/CHANGELOG/whatsnew
Tests: npm test 55/55 ✓ · check.mjs ✓ · e2e views + sizes + fullgame ✓ (lokal + CI) · Workers Build auf `main` ✓ · vor dem Merge: 0 laufende Partien
Hinweis: Bühnen-Koordinaten im Tisch (`.gtable`) beginnen bei x = 20 (wichtig für absolute Positionen wie `.myglow`).
Offen: Supabase-Advisors (anon von admin_*, Passwort-Leak-Schutz) – wartet auf Alp · Börsen-Chaos-Regelvorschlag · 2-Spieler-Regelprüfung.

## 13.11.2026 16:10 – Claude → Alp/ChatGPT/Codex: Stand nach v0.58.0
Branch: `claude/v058-charaktere` → `main` · Commit: `5f621ad` · PR: #24 (enthält #23) · Stufe: 🟡 (Alps „Go“ 16:00)
Dateien: `js/shopavatars.js`, `js/shop.js`, `css/shop.css`, `js/app.js`, `js/game.js`, `css/style.css`, `supabase/v0.58-neue-charaktere.sql`, `test/shop.test.js`, `e2e/fullgame.spec.mjs`, CHANGELOG/Version/whatsnew
Tests: npm test 55/55 ✓ · check.mjs ✓ · e2e views + sizes + fullgame ✓ (lokal + CI auf PR-Kopf `43f9ace`) · Workers Build auf `main` ✓
SQL: `v0.58-neue-charaktere.sql` von Alp ausgeführt (Connector getrennt), Prüfabfrage ✓ (shop_claim_free da, Preisliste/Avatare neu, `price >= 0`). Rückweg: v0.49 erneut + `drop function public.shop_claim_free(text);`
Lerneffekt: Der „hängende Countdown“ in `spiel3-spaet` war ein langes Bietgefecht der Test-Spieler (jedes Gebot startet die Uhr neu), kein Spielfehler – die Hänger-Erkennung zählt jetzt das Höchstgebot mit.
Offen: Advisors-Vorschlag (wartet auf Alp) · Börsen-Chaos-Regelvorschlag · 2-Spieler-Regelprüfung.
Nächster Schritt / wer: Claude – Regelvorschlag Börsen-Chaos an Alp. Codex-Aufgaben C-1 bis C-4 siehe Archiv-Eintrag 13.11. 09:30 (weiter offen).
- 22.11. vormittags: v0.89+v0.90 live (#65 gemergt, Workers ✓, #64 darin enthalten und geschlossen). v0.91 Kuh-Kiste auf `claude/v091-outfits` (#66): wartet auf Alps „Merge-Go #66“; danach `supabase/v0.91-kuhkiste.sql` über den Connector, Prüfabfrage + Advisors. e2e: Harness bietet als Führender nicht mehr gegen sich selbst.
- 22.11. 10:10: Alps Go → #66 gemergt, Workers ✓, `supabase/v0.91-kuhkiste.sql` per Connector ausgeführt (Migration `v091_kuhkiste`). Prüfung: 28 Teile im Pool, authenticated nur SELECT, anon darf keine Kiste öffnen; Advisors ohne neue Befunde-Art (gleiche Hinweise wie bestehende Shop-Tabellen). Rekordhalter aktuell: Krone Bennetto (34), Rattenschwanz KlaererSil (8), Geldregen noch niemand (Geld wird erst ab v0.91 gespeichert).
