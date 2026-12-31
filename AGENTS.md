# Kuhhandel – Anleitung für KI-Assistenten (Codex, Claude & Co.)

Diese Datei gilt für jede KI, die an diesem Repo arbeitet. `AGENTS.md` hat denselben Inhalt (für Codex).
Besitzer: Alp. Mitentwickler: Nico. Sprache im Spiel und in Absprachen: **Deutsch**.

## Wichtigste Regeln für die Zusammenarbeit

1. **Nie direkt auf `main` hochladen.** Alles auf `main` geht über Cloudflare sofort live.
   Jede Änderung kommt auf einen eigenen Zweig (z. B. `nico/gebote-anzeige`) bzw. als Pull Request.
2. **Erst zeigen, dann live:** Screenshots der Änderung schicken. Ob vor oder nach dem Merge, regelt die **Ampel**
   (siehe unten): 🟢 Feinschliff/Bugfix/Animationen/Layout/Balance → KI mergt bei grünen Tests und zeigt danach; 🟡 neue Regeln/Spielarten/Shop → erst Alps Go; SQL führt Claude über den Supabase-Connector aus (Regel 7); 🔴 Löschen/Secrets → nur Alp.
3. **Bei Fragen erst prüfen und berichten**, nicht sofort umbauen.
4. **Kleine, abgeschlossene Schritte.** Vorher absprechen, wer woran arbeitet – nicht gleichzeitig dieselbe Datei umbauen.
5. **Änderungsprotokoll pflegen:** Jede Version bekommt einen Eintrag in `CHANGELOG.md` (Checkliste, kurz und verständlich).
   Versionsnummer in `js/app.js` (`APP_VERSION`) **und** in `version.json` mit hochzählen (ein Test prüft, dass beide gleich sind;
   die App zeigt allen „Neue Version da – neu laden“, sobald `version.json` neuer ist).
6. **Tests müssen grün sein:** `npm test` vor jedem Pull Request.
7. **Datenbank-Änderungen** (seit 13.11.2026, von Alp freigegeben): Claude führt SQL selbst über den **Supabase-Connector** aus –
   immer als SQL-Datei unter `supabase/` im Repo, vorher lokal getestet, nach dem Merge der passenden App-Version, danach Prüfabfrage
   + Supabase-Advisors und Bericht an Alp. KIs ohne Connector (z. B. Codex) bereiten SQL nur vor. Daten oder Konten löschen bleibt bei Alp.
8. Keine Geheimnisse ins Repo (der Supabase *Publishable Key* in `js/config.js` ist öffentlich und okay,
   ein *Secret/Service-Role Key* gehört niemals hierher).

## Aufbau

- **Hosting:** Cloudflare Worker `kuhhandel` (statische Dateien, `wrangler.jsonc` + `.assetsignore`).
  Live: https://kuhhandel.a-guengoeray.workers.dev – jeder Push auf `main` baut automatisch neu.
- **Datenbank/Echtzeit:** Supabase (Frankfurt). Tabellen `games`, `profiles`, `game_results` (mit `extras` für die eigene Statistik), `seat_pins`, `error_reports` (automatische Fehlerberichte), `admins` (nur Alp),
  `kasse` (v0.84 Schuldenbuch für Einsätze: nur über `kasse_settle`/`kasse_paid_pair`, die App bewegt kein Geld), `shop_inventory`/`shop_box_state`/`shop_box_log`/`shop_box_pool` (v0.91 Kuh-Kiste: nur über `shop_open_box`, `shop_set_outfit`; v1.0 Schmiede `shop_combine`; v1.1 `admin_gift`, `shop_box_status`, Sets `shop_box_sets`; v1.7 Sammelbuch `shop_claim_book`, v2.1 Set kaufen `shop_buy_set`, Verschenken `shop_gift_item` (v1.7.1 Nachricht `shop_gifts`/`shop_gifts_seen`); v0.95 Outfit-Plätze `shop_set_presets`; v2.3 Schmiede: `shop_wallets.staub`/`luck`, `shop_inventory.plus`/`glut`, Verstärken `shop_enhance`, Glückstrank `shop_buy_luck`, Staub je Partie `shop_staub_log`; v2.5 Taverne: Verwerten `shop_salvage`, Leuchteffekt `shop_set_fx` (`shop_inventory.fx`), Angebot des Tages `shop_daily_offer`, Glut entfällt), `shop_hall` (v2.18 Ruhmeshalle, nur lesen), `app_flags` (v2.59 App-Schalter für alle Geräte, z. B. `perf` = Messabend: alle lesen, ändern nur `admin_set_flag`), `voice_clips` + Speicher `stimmen` (v2.38 Sprach-Studio: alle lesen, jeder schreibt nur seine eigenen Aufnahmen; v2.42 bis zu 3 je Satz, Spalte `take`; v2.43 Bewertungen `voice_votes`), `shop_pay_attack` (v2.48: Attacken kosten 1/2/3/5 Dublonen; Sprüche max. 3 je 10 s, Emojis alle 2 s – nur in der App), `news` (v2.6 Laufband: lesen über `news_recent`, schreiben nur Trigger/`shop_enhance`), `feedback` (v1.3 Fehlerliste: lesen alle Angemeldeten, schreiben nur über `feedback_add`/`feedback_vote`/`admin_feedback_done`), `push_subscriptions` + `push_settings` (Push „Du bist dran“: Trigger `kh_push` auf `games` meldet per pg_net an den Worker `/push`; v2.2 Kisten-Erinnerung: Worker-Zeitplan 7:33 UTC → `kh_daily_push`, Serie `shop_box_state.streak` mit 5 Bonus-Kisten je 7 Tage; v2.44 Tagesbonus `shop_daily_bonus`: 30/40/50/60/70/80/100 Dublonen, Serie in `shop_box_state.bonus_day`/`bonus_streak`).
  Admin-Bereich: Startseite → „⚙ Admin“ (nur für Admins; jede Admin-Funktion `admin_*` prüft in Supabase, ob der Aufrufer Admin ist).
  Konten: Name + Passwort (intern als `name@kuhhandel.app`, E-Mail-Bestätigung ist aus).
  SQL-Stand: `supabase/schema.sql` + spätere Dateien in `supabase/`.
- **Kein Build-Schritt**, reines HTML/CSS/JavaScript (ES-Module).

| Datei | Inhalt |
|---|---|
| `src/engine.js` | Komplette Spiellogik (Regeln), ohne Oberfläche – jede Aktion gibt einen neuen Spielstand zurück |
| `test/engine.test.js` | Tests aller Regeln + simulierte Komplettspiele (`npm test`) |
| `js/app.js` | Startseite, Warteraum, Verbindung zu Supabase, Debug-Modus |
| `js/game.js` | Spieltisch im Querformat (alle Phasen) |
| `js/animals.js` | Eigene Tierbilder (SVG) |
| `js/bots.js` | Test-Spieler für den Debug-Modus (v2.58: Charaktere Draufgänger/Vorsichtig/Zocker `PERSONAS`, spielen alle Handkarten; Tempo Echt/Normal/Schnell `botDelay`, `kh_bot_tempo`) |
| `js/sounds.js`, `js/voices.js` | v2.49 `SOUND_LIST` = alle Sounds für „Ton & Sounds → Alle Sounds einzeln“ (Lautstärke je Sound `kh_snd1_<sound>`) · Geräusche: erzeugte Töne + echte Aufnahmen aus `sounds/` (v2.33, Freesound CC0; `voices.js` hat Vorrang) |
| `js/stimmen.js`, `js/studio.js` | v2.50 Vorfahrt: eine Stimme gleichzeitig (`voicePrio`: Ansage sofort, Spruch wartet ≤ 0,8 s, Tier/fx frei; Schalter `kh_snd_prio`) · v2.47: auch jedes Spiel-Geräusch (`fx_<sound>`, `playFx`) einsprechbar · v2.38 Sprach-Studio: eigene Stimmen aufnehmen (`studio.js`, Mikrofon → WAV) und im Spiel gemischt abspielen (`stimmen.js`, Ansage `'v:n100+n30#Samen|Ersatz'` in `playSound`) |
| `js/attacksfx.js` | v2.35.1 Angriffs-Geräusche: Element je Waffenstufe, gleiche Sounds für Nahkampf/Fernkampf/Spezial/Fläche |
| `js/music.js` | v2.33 Hintergrundmusik aus `music/` (ruhig ↔ Beat bei spannenden Momenten, wie Balatro) |
| `js/theme.js` | Aussehen: Farben/Muster für Spielfeld, Hintergrund, Kartenrücken (CSS-Variablen, pro Gerät gespeichert) |
| `js/demo.js` | Beispiel-Spielstände für Screenshots (`?demo=turn`, `auction`, `tradesetup` …) |
| `css/style.css` | Gestaltung |
| `js/shop.js`, `css/shop.css` | Shop (Reiter Avatare/Sprüche, Kaufen/Auswählen) |
| `js/shopavatars.js` | 26 Shop-Avatare als SVG: runder Kopf (Tisch) + Ganzkörper `shopAvatarFull(id, cls, outfit)` (Shop, Startseite, Tisch) |
| `js/outfits.js` | v0.91 Outfits (Kopf/Brust/Beine/Gegenstand), Kuh-Kiste-Katalog (`BOX_ITEMS` = `shop_box_pool` in `supabase/v0.91-kuhkiste.sql`, Test prüft), Set-Effekte |
| `js/quartets.js` | Quartett-Show: eigene Szene je Tier für alle (`quartetShow`, `QSHOW_MS`); Rattenkönig-Show + Rattenmütze (`ratKingShow`, `ratHat`) |
| `js/modes.js` | Startbildschirm: Spielmodus-Kacheln (Klassisch, Turbo, Börsen-Chaos, Beitreten) mit eigenen Bildern |
| `js/tutorial.js` | v2.8 Tutorial „Wie werde ich der Beste?“ mit Börsen-Berta (`tutorialBody`, `TUT_STEPS`) – nur Belohnungen/Schmiede/Ranglisten, keine Spielregeln |
| `js/whatsnew.js` | „Was ist neu?“ für Spieler – oberster Eintrag = `APP_VERSION` (Check prüft das) |
| `e2e/` | Browser-Tests (Playwright): alle Ansichten × 2 Größen (iPhone Pro 852×393, iPad 1180×820 – gespielt wird nur darauf), einheitliche Größen, 4 Partien |
| `scripts/check.mjs` | Syntax, Versionen, „Was ist neu“, AGENTS = CLAUDE |
| `worker/index.js` | Cloudflare Worker: liefert die Dateien aus, weckt Supabase täglich (Zeitplan in `wrangler.jsonc`), verschickt Push (`POST /push`, Secrets `PUSH_SECRET` + `VAPID_PRIVATE_JWK` nur im Cloudflare-Dashboard) |
| `sw.js` | Service Worker: zeigt die Push-Benachrichtigung (speichert nichts zwischen) |
| `.github/workflows/` | `tests.yml` (Tests bei jedem Pull Request), `supabase-wach.yml` (zweite Absicherung gegen Pausieren) |
| `supabase/passwort-zuruecksetzen.md` | Anleitung: Passwort eines Spielers neu setzen |

## Testen

- `npm test` – Regeln, Shop, Automatisierung.
- `node scripts/check.mjs` – Syntax, Versionen, Doku-Gleichheit.
- Browser-Tests: `NODE_PATH=$(npm root -g) node --test e2e/views.spec.mjs e2e/sizes.spec.mjs e2e/fullgame.spec.mjs` (der Test startet seinen eigenen kleinen Server).
- Lokal starten: `python3 -m http.server 8765` im Repo, dann `http://localhost:8765/?demo=turn`
  (Demo-Ansichten brauchen keine Datenbank – gut für Screenshots im Querformat 844×390).
- Debug-Modus im Browser: `?debug=1` → auf der Startseite „Testspiel“ (läuft nur auf dem Gerät, mit Test-Spielern).

## Spielregeln (Hausregeln, so umgesetzt)

- 3–4 Spieler, 54 Karten: 40 Tierkarten (10 Arten × 4), 10 Spezialkarten (eine je Tierart), 4 Ratten. Werte: Hahn 10, Gans 40, Katze 90, Hund 160, Schaf 250,
  Ziege 350, Esel 500, Schwein 650, Kuh 800, Pferd 1000.
- Startgeld: 2× 0, 3× 10, 1× 20, 1× 50 = 100 Taler. Fremdes Geld ist verdeckt (nur Kartenanzahl sichtbar).
- Esel-Bonus beim Aufdecken für alle: 50 / 100 / 200 / 500.
- Versteigerung auf Zeit: 3 s Karte ansehen (Esel mit Bonus: + 4,8 s Esel-Show, `ESEL_SHOW_MS`, v2.73), dann 10 s, nach jedem Gebot wieder 10 s (Tempo der Runde im Warteraum: Denkzeiten – Versteigerung, Aufteilen, Kuhhandel-Zeit – ×1,5 / ×1 / ×0,7; Info-Fenster – Ansehen, Ergebnisse, VS, News, Quartett-Show – ×1,3 / ×1 / ×0,85, „Kann nicht zahlen“ nie unter 5 s; Spezialkarte und Bewegungen immer gleich). Gebotsknöpfe +10/+20/+50/+100 (mehr bieten = mehrmals tippen).
  **„Warte, warte, warte!“:** jeder Bieter einmal pro Versteigerung → Uhr + Versteigerungszeit der Runde (ab dem zweiten Drücken halbe Zeit); ebenso einmal pro Kuhhandel (Herausgeforderter, nur mit Kuhhandel-Zeit) und einmal pro Karte beim Aufteilen zu zweit.
  Erst nach Ablauf entscheidet der Auktionator: Zuschlag an den Höchstbietenden oder selbst zum Höchstgebot kaufen.
- **Kein Wechselgeld.** Wer nicht zahlen kann, zeigt alle Scheine offen (bleiben bis zum Ende dieser Versteigerung an seinem Platz sichtbar); Auktion startet neu, er darf höchstens so viel bieten, wie er auf der Hand hat (Summe seiner Scheine, v2.1.7). Bietet danach niemand, gibt es das Tier **nicht umsonst** – die Versteigerung beginnt von vorn (höchstens 2× ohne Gebot, dann bekommt der Auktionator es, damit nichts hängt).
  Passen beendet die Versteigerung nicht (v0.89): der Höchstbietende darf sich selbst überbieten; haben alle anderen gepasst, sieht er „Alle anderen haben gepasst“ und kann mit „Beenden“ abschließen (sonst läuft die Uhr ab). Gebotsknöpfe bieten feste Beträge; war jemand schneller, wird das Gebot abgelehnt („… war schneller“) – führt man selbst, legt jeder weitere Tipp seinen Schritt drauf (v0.88); nach dem eigenen Gebot sind die Gebotsknöpfe 0,7 s gesperrt (v2.46.1, gegen Doppel-Gebote). Bieten geht auch wie bei Balatro: Scheine im Fächer antippen und gemeinsam als Gebot abschicken (v2.48 Dock-Lupe: Finger halten/wischen vergrößert den Schein am Finger, Loslassen wählt).
- Kuhhandel: verdecktes Angebot (Schalter `hideDiff`, v2.23: Unbeteiligte sehen die Differenz nicht); annehmen (Geld nehmen, Tier abgeben) oder Gegenangebot.
  Gebote werden **immer getauscht**, höheres gewinnt, **Gleichstand → Herausforderer gewinnt**. Haben beide 2, geht es um 2. **Keine Sofort-Revanche** (v2.29): ist der Stapel leer, darf der Verlierer im nächsten eigenen Zug nicht denselben Spieler um dasselbe Tier zurückfordern (`state.revenge`). **v2.65 (Alp, `rules >= 265`): Sperre entfällt** – Geld bleibt im Spiel, Hin und Her endet von selbst; nur Notbremse, wenn dasselbe Tier zwischen denselben beiden 3× hintereinander ganz ohne Geld wechselte (`revenge.zero`). „Effektiv bezahlt“ (Differenz bzw. bei Annahme das Angebot) sehen alle, die einzelnen Scheine nur die Beteiligten.
- **Schnick-Schnack-Schnuck** (v0.90): (v2.14.1: unter 💬 → Aktionen, kein Aufploppen mehr) man fordert einen Mitspieler heraus, er antwortet – nur über die Live-Verbindung, ändert nichts am Spielstand.
- **Wer fängt an?** (v2.0): Zu Beginn jeder Partie Schnick-Schnack-Schnuck (Phase `start`, `startPick`/`startTimeout`, 10 s, sonst automatisch; Gleichstand → nur die Gleichen nochmal, nach 3 Runden Los); der Sieger beginnt.
- Kein Spielverlauf im Spiel – nur die **letzte Runde** steht klein auf dem Tisch („Letzte Runde“), alles davor muss man sich merken. Kein Zug-Überspringen.
- **Rattenrunde:** Knopf „🤖 Auto-0 legen“ legt für dich reihum eine 0, solange du eine hast (gilt nur für die laufende Rattenrunde).
- **Ratte:** Aufgedeckt → reihum ab links vom Aufdecker (Aufdecker macht mit, mehrere Runden): eine Geldkarte verdeckt legen
  (0er erlaubt) oder Ratte nehmen und alle gelegten Karten bekommen; ohne Karten muss man nehmen. Danach muss der Aufdecker
  nochmal aufdecken (Stapel leer → Kuhhandel). Rattenhandel nur, wenn beide Ratten haben; umgekehrt: wer mehr bietet,
  wird sie los; Gleichstand → Herausforderer; 2 gegen 2 → um beide. Spielende erst, wenn einer alle Ratten hat; er
  wählt ein eigenes Quartett, das nicht zählt (weder Wert noch Anzahl).
- **Spezialkarte** (Wert 250, nicht handelbar, kein Esel-Bonus): Erst 4,5 s „Zeig Batzen!“ (jeder darf drücken → alle Geldstapel mit Anzahl 3 s auf dem Tisch), dann 3 s „Achtung“ Countdown 10 → 1 (1 s pro Zahl) für alle
  außer dem Aufdecker. Wer zuerst buzzert, bietet so viele verdeckte Karten wie die Zahl. Danach kann niemand mehr buzzern – es zählt nur, wer zuerst gedrückt hat (v2.25; früher: gleiche Zahl → Schnick-Schnack-Schnuck). **v2.66 (Alp, `rules >= 266`):** Auto-Buzz (`setBuzzPreset`, `special.presets`) – Zahl vorher einstellen, zählt genau bei dieser Zahl (unabhängig vom Ping), änderbar bis dahin; gleiche Zahl (live oder eingestellt) → Schnick-Schnack-Schnuck mit 10 s je Runde (`rpsTimeout`, sonst Zufallswahl); nur eine höhere Zahl ist schneller. Aufdecker entscheidet: kaufen (er zahlt dem Buzzer die Karten) oder verkaufen (Buzzer zahlt ihm).
  Der Zahler wählt die Karten selbst. Niemand buzzert → Aufdecker bekommt sie umsonst. Buzzer kann nicht zahlen → Karten offen,
  Countdown neu, er darf erst ab seiner Kartenanzahl drücken. Aufdecker mit zu wenig Karten muss verkaufen.
- **Zu zweit** (Spielart `duo`, nur Klassisch, nach Kuhhandel Master): genau 2 Spieler; Aufteilen statt Versteigern – oberste Karte heimlich ansehen, behalten (der andere bekommt die nächste) oder abgeben (man bekommt selbst die nächste), 10 s Bedenkzeit, dann automatisch behalten; Geldscheine ohne 0er im Stapel (aus „Geld im Stapel“, sonst Standard-Satz), aufgeteiltes Geld sehen beide; Esel-Bonus wie sonst für beide; Ratten/Spezialkarten werden mit aufgeteilt; statt aufzuteilen Kuhhandel möglich; Stapel leer → nur Kuhhandel, verzichten beide nacheinander → Spielende.
- **Börsen-Chaos** (Spielart, nie mit Turbo): + 18 Börsen-News im Stapel (v2.61: Pfändung 2, Einspruch 1, Duell 1, Versicherung 2, Gerücht 1; Start-Hand je 1 Einspruch + 1 Gerücht; Versicherung kostet keinen Zug, `state.rules >= 261`; v2.63: alle Handkarten gratis (`state.returnTo`, nur `rules === 263`); **v2.64 (`rules >= 264`):** Pfändung/Notverkauf/Duell kosten wieder den Zug, Gerücht/Versicherung gratis, max. 1 Handkarte pro Zug vor dem Aufdecken; **Spezialkarten pfändbar** (`canPfaend(…, special)`, `auction.sp`, versichertes Quartett schützt die Spezialkarte, Notverkauf auch eigene); **Esel-Dividende** (nach der Dividenden-Karte `state.divOn` → jeder Esel zahlt +50 je Quartett, `lastEvent.div`); gezogene Handkarte sehen alle kurz, danach nur die Anzahl) (v2.28: Anzahl jeder Art 0–3 im Warteraum einstellbar, `settings.news`) (Kurs steht sofort auf allen Tierkarten: alt durchgestrichen, neu grün/rot); aufgedeckt → Wirkung sofort, Aufdecker deckt nochmal auf.
  **v2.56 Börsen-Balance** gilt nur für neue Partien (`state.rules >= 256`, `isNewRules`), alte laufen nach alten Regeln zu Ende. Kursrallye 3× (zufällig +30 … +100 %, meist klein), Kurssturz 3× (spiegelbildlich: ÷(1 + p), also −23 … −50 %, meist klein); Hype/Blase gestrichen (v2.56), Kurse werden multipliziert (wie an der Börse), ohne Obergrenze (v2.56, früher ×4), nie unter 0; Tier beim Mischen ausgelost (v2.51: möglichst verschiedene Tiere), Dividende (v2.56: +50 je eigenem Quartett, Team: je Team-Quartett), **Kapitalmaßnahme** (v2.29, früher Kapitalerhöhung; beim Aufdecken ausgelost: 35 % Kapitalerhöhung – Tier bekommt eine weitere Karte in den Stapel, Quartett braucht dann alle (`state.need`); 35 % Aktienrückkauf – eine Karte des Tiers verschwindet aus dem Stapel, Quartett braucht eine weniger; 15 % Rattenplage – 1 weitere Ratte in den Stapel; 15 % Kammerjäger – 1 Ratte verschwindet aus dem Stapel (mindestens 2 bleiben); Rattenkönig braucht alle Ratten im Spiel; Rattenhandel: gleich viele Ratten → um alle, sonst um 1),
  Steuerprüfung (jeder gibt seinen höchsten Schein ab, nur eigener sichtbar), Marktpanik (jeder schiebt einen zufälligen Schein verdeckt nach links),
  Hektik (nächste 3 Versteigerungen halbe Zeit, bei Normal 5 s), **Blindmarkt** (nächste 3 Versteigerungen verdeckt, auch für den Auktionator; Aufdecken beim Zuschlag, Esel-Bonus erst dann), **Zwangsversteigerung** (2×, Handkarte, verdeckt; aufgedeckt → auf die Hand + nochmal aufdecken; später *statt* des Zuges ausspielen: Tier eines Mitspielers wird versteigert, Besitzer bekommt das Geld oder kauft es zum Höchstgebot zurück (v2.23, zahlt dem Höchstbietenden), ohne Gebot behält er es; geschützt: nur Ratten (v2.45.2: fertige Quartette sind pfändbar; v2.51: auch Spieler ohne Geld); kein Mindestgebot; mehrfach pfändbar; v2.52 **Notverkauf**: eigenes Tier (keine Ratte) statt des Zuges versteigern, Höchstbietender zahlt dir, kein Zurückkaufen, ohne Gebot behältst du es, kein Einspruch, Team-Partner bietet nicht – `auction.forced.self`), **Einspruch** (Handkarte; v2.25: wird man gepfändet, fragt das Spiel – Phase `veto`, 10 s (v2.70: 13,5 s inkl. 3,5 s Ansage) – ob man ihn für dieses Tier einsetzt; Zeit abgelaufen = kein Einspruch; die alte feste Schwelle `vetoMin` entfällt; v2.33: blockt auch ein Duell; v2.51: abgewehrt → der Angreifer ist nochmal dran). **Duell** (v2.33, Handkarte wie die Pfändung, Standard 1×): statt des Zuges einen Mitspieler um ein Tier herausfordern, das beide haben (v2.56: immer um 1); Schnick-Schnack-Schnuck bis 3 gewonnene Runden (v2.46; Phase `duel`, 10 s je Runde, sonst Zufallswahl, Gleichstand zählt nicht, nach 11 Runden entscheidet Führung/Los; v2.51: nach jeder Runde 2,5 s Anzeige `openAt`, erst dann wählen); der Sieger bekommt die eingesetzten Tiere des anderen ohne Geld. **Versicherung** (v2.55, Handkarte, Standard 1×): statt des Zuges ein volles Quartett (`state.need`) versichern → bis Spielende vor Pfändung und Duell geschützt (`state.insured`), Kuhhandel und eigener Notverkauf bleiben möglich. **Gerücht** (v2.55, Handkarte, Standard 2×; v2.56: kostet keinen Zug, Richtung automatisch – eigenes/Team-Tier ↑, sonst ↓ –, Glücksrad `GERUECHT_WHEEL`: 5 % Jackpot ×2 bzw. auf 0, 55 % klappt 20/30/40 %, 35 % daneben, 5 % Rückschlag; Anzeige wie Börsen-News mit `lastEvent.geruecht`/`wheel`). **Eine Handkarte pro eigenem Zug** (v2.56, `state.handUsed`). **v2.57:** Einspruch auch gegen Gerücht (↑ und ↓, alle Mitspieler mit Einspruch außer dem Partner werden vor dem Rad gefragt, `veto.kind = 'geruecht'`, erster Ja blockt, keine Erstattung, Spieler bleibt dran); ein Tier auf Kurs 0 steigt wieder vom Grundwert (`applyKurs` mit `revive`). Marktpanik v2.56 Standard 0. Versicherung v2.56 auch für Team-Quartette. **Offener Schein** (v2.2.2): beim Kuhhandel darf der Herausforderer freiwillig einen Schein seines Angebots offen zeigen (`trade.shown`). Wertung mit aktuellen Kursen; Spezialkarte (250) und Esel-Bonus unverändert. **Start-Hand** (v0.90, `startHand`; v2.61: 1 Einspruch + 1 Gerücht, Pfändung 0): jeder beginnt mit Handkarten (je 0–3 einstellbar), zusätzlich zu den Karten im Stapel.
- Wertung: (Summe der Quartettwerte + 250 je passender Spezialkarte) × Anzahl der Quartette, danach + 250 je Spezialkarte
  ohne zählendes Quartett.
- **Geheimaufträge** (Schalter `missions`, alle Spielarten): jeder bekommt zu Beginn verdeckt einen Auftrag (`MISSIONS` in `src/engine.js`, je Spieler verschieden, zu zweit ohne Versteigerungs-Aufträge); nur der eigene ist sichtbar, am Ende alle; erfüllt → +300 … +500 Punkte zur Wertung.
- **Teams 2 gegen 2** (Schalter `teams`, nur genau 4 Spieler, nicht zu zweit): Gastgeber wählt im Warteraum die Teams (`teamPick`, sonst Platz 1+3 gegen 2+4), Partner sitzen gegenüber; Tiere/Spezialkarten/Geld des Teams zählen zusammen (`teamPool`), Quartett = Team hat alle 4; Wertung pro Team wie ein Spieler + erfüllte Aufträge beider; Partnergeld offen; kein Kuhhandel und keine Pfändung im Team; Rattenkönig blockiert ein Team-Quartett; beide Partner gewinnen gemeinsam.
- **Einsatz** (Schalter `stake` = Euro pro Kopf, alle Spielarten): alle bestätigen im Warteraum (`stakeOk`), sonst kein Start; Platz 1 bekommt den Topf (Gleichstand/Team geteilt); Abrechnung serverseitig in `kasse_settle` (Verlierer schuldet jedem Sieger stake/Anzahl Sieger), Kasse-Ansicht mit Bilanz/Wer-schuldet-wem/„Bezahlt“ (nur Empfänger).

## Design

Querformat, angelehnt an die Bedienung der Monopoly-App (eigene Gestaltung, keine fremden Grafiken/Figuren).
Ein durchgehendes Spielfeld (Standard: Nachtblau mit Filz, frei wählbar unter „Aussehen“). Sitzordnung wie am echten Tisch:
Mitspieler links, oben, rechts (3 Spieler: oben links/oben rechts), du unten (deine Figur unten links, Antippen öffnet 💬 mit Reitern Emojis/Sprüche/Aktionen/Karten), Geld (jeder Schein einzeln) und Tiere in der Mitte; Reihenfolge im Uhrzeigersinn.
Eigenes Geld als Fächer unten, deine Knöpfe unten rechts (v0.87, „+10“ groß und rot), Menü oben links, 💬 durch Antippen deiner Figur. Ergebnisse (Versteigerung, Spezialkarte, Kuhhandel, Kann nicht zahlen) immer im selben Ergebnis-Fenster (`.evcard`); Bezahlen/Angebote direkt im Geld-Fächer. Flugziele (Karten, Geld) werden nach
dem Zeichnen gemessen (`data-aim-to` / `data-aim-from`, `aimFx` in `js/game.js`), nicht fest eingebaut.
Farben nur über die CSS-Variablen aus `js/theme.js` (--tbl-*, --bg, --back …), nicht fest einbauen.

## Verbindlicher KI-Arbeitsablauf

1. Vor jeder Arbeit: diese Datei, `PROJECT_STATUS.md` und offene Einträge in `AI_HANDOFF.md` lesen (bei Regelfragen zusätzlich `REGEL_BEGRUENDUNGEN.md`); danach `main`, eigenen Branch, relevante Fremdbranches und Datei-Owner auf GitHub prüfen.
2. Bei widersprüchlicher Dokumentation anhalten und den tatsächlichen Code-/Git-Stand klären.
3. Pro Aufgabe genau ein schreibender Owner; Reviewer bleiben read-only. Die im neuesten Handoff genannten Dateigrenzen sind verbindlich.
4. Nach jeder Arbeitseinheit passende Tests ausführen, `PROJECT_STATUS.md` aktualisieren und einen datierten Handoff-Eintrag mit Branch, Commit, Dateien, Tests und offenen Punkten ergänzen.
5. Nur auf dem eigenen Branch committen. Merge nach der **Ampel** unten.

## Ampel: wer darf mergen? (von Alp am 13.11.2026 freigegeben, am 14.11.2026 erweitert)

| Stufe | Was | Ablauf |
|---|---|---|
| 🟢 Grün | Bugfixes, Tests, Doku; **neue Animationen, Gags, Effekte, Sounds**; **Bedienung und Layout** (auch größere Umbauten am Tisch); **Balance-Feinschliff an bestehenden Regeln** (Zeiten, Prozentwerte, Gewichtungen) – **und alles, wofür Alp ausdrücklich „ja“/„Go“ gesagt hat** | KI mergt selbst, sobald `npm test`, `node scripts/check.mjs` und die GitHub-Prüfungen (test, e2e, Workers Build) auf dem PR-Kopf grün sind und niemand spielt. Danach Bericht mit Screenshots an Alp. Kleinkram zu einem Update bündeln statt oft am Tag live zu gehen. |
| 🟡 Gelb | Neue Spielarten, echte Regeländerungen (was man tun darf, wie gewertet wird), alles rund um Shop/Dublonen/Preise | Erst Screenshots + Testergebnisse, dann auf Alps „Merge-Go #PR“ warten. |
| 🟡 SQL | Schema-/Funktions-Änderungen per SQL-Datei | Claude führt sie über den Supabase-Connector aus (Datei im Repo, lokal getestet, Rückweg-Befehl notiert), nachdem die App-Version gemergt ist; danach Prüfabfrage + Advisors + Bericht. |
| 🔴 Rot | Daten oder Konten löschen, Secrets, Branch-Schutz-Einstellungen | Immer mit Alp. |

- Merge immer über den PR (GitHub-API: `gh api -X PUT repos/aguengoeray-coder/Kuhhandel/pulls/<n>/merge -f merge_method=merge`), nie direkt auf `main` committen oder pushen – so funktioniert es auch mit Branch-Schutz.
- Nur live gehen, wenn gerade niemand spielt. Sagt Alp „zurück“: sofort den letzten Merge rückgängig machen (`git revert -m 1 <merge>`), Tests, Push.
- Vor jedem Merge vollständigen Diff gegen aktuellen `main` prüfen.

## Verbindliche Freigabe- und Sicherheitsregeln

- **Kein direkter Commit auf `main`.** Merges nur nach der Ampel oben; ein „Go“ gilt nur für den konkret benannten Schritt.
- Alp ist alleiniger Product Owner und entscheidet über Umfang, Prioritäten und Abnahme. Workflows (GitHub Actions) mergen nie selbst.
- SQL nur über den Supabase-Connector (Claude) und nur aus einer SQL-Datei im Repo; keine spontanen Änderungen direkt in der Datenbank. Lesende Abfragen zur Prüfung sind jederzeit erlaubt.
- Keine Secrets ins Repository. Supabase Secret-/Service-Role-Keys gehören ausschließlich in sichere Umgebungsvariablen/Secret Stores.
- Automatisierte Workflows dürfen prüfen und berichten, aber keine Codeänderungen, Merges oder Pushes ausführen.
- PR-Berichte erhalten nur minimale Berechtigungen: `contents: read` und `pull-requests: write`.
- Branch-Schutz für `main` soll Pull Requests und grüne Pflichtprüfungen verlangen. Einrichtung nur durch Alp; KIs liefern eine Anleitung.
- „Live“ nur behaupten, wenn Merge in `main` und Deployment tatsächlich nachgewiesen sind.

## Dokumentation und Versionsregeln

- `AGENTS.md` und `CLAUDE.md` müssen identisch sein.
- `PROJECT_STATUS.md` ist die kompakte Quelle für aktuellen Projektstand und Roadmap; keine parallelen, redundanten Roadmap-/Teamdateien pflegen.
- `AI_HANDOFF.md` enthält offene Übergaben (mit Vorlage); abgeschlossene Einträge stehen in `AI_HANDOFF_ARCHIV.md`.
- `REGEL_BEGRUENDUNGEN.md`: **Warum** es jede Hausregel gibt + Prüfliste vor jeder Regeländerung (Annahmen nennen, Geld bleibt im Spiel, erst Logik dann Simulation, theoretisch vs. echt, Ruhephase). Vor jeder Regeländerung lesen und danach aktualisieren.
- App-Version: `APP_VERSION` in `js/app.js` = `version.json` = oberster Versionskopf in `CHANGELOG.md`.
- `package.json`-Version ist npm-Paketmetadatum und derzeit bewusst `0.1.0`; nicht mit der App-Version verwechseln.
- `npm test` und `node scripts/check.mjs` müssen vor einem PR grün sein.
