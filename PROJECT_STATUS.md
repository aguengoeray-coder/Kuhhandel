# PROJECT_STATUS.md – gemeinsamer Projektstand

Stand: 13.12.2026, 09:55 Uhr · Repository `aguengoeray-coder/Kuhhandel` · Live: https://kuhhandel.a-guengoeray.workers.dev

> Maßgeblich sind GitHub (`main`, PRs, Workflow-Ergebnisse). Diese Datei wird nach jeder Arbeitseinheit aktualisiert.
> Freigaben laufen nach der **Ampel** in `AGENTS.md` (🟢 KI mergt bei grünen Tests · 🟡 Alps Go · 🔴 nur Alp).

## 1. Was ist live?

> 31.12.: v2.74.0 (Branch `claude/quartett-kuerzer`): `QSHOW_MS` 5500 → 4000.

> 31.12.: v2.73.0 (Branch `claude/feinschliff-ende`): `ESEL_SHOW_MS` verlängert das Ansehen beim Esel (`auction.eselX`), Highlights 1,5 s je Karte, Kann-nicht-zahlen nach 3 s klein, Dock-Tipp unten.

> 22.12.: v2.72.0 (Branch `claude/kuhhandel-schrift`): Kuhhandel-Mitte größere Schrift (`.stage .tduel …`), „Gewinner: alle n“.

> 22.12.: v2.71.0 (Branch `claude/spielerfarben`): Banner = Farbe der Hauptperson (`actorId`), `--pc` an der Bühne für Ring/Kartenrahmen, Namen-Pillen, Ergebnisfenster `--wc`. Spielerfarben nie auf Knöpfen.

> 22.12.: v2.70.0 (Branch `claude/farben`): Farbregel Banner (Spielerfarbe = auf wen gewartet wird, gelb = alle), Knöpfe rot=Haupt, grün=bekommen, orange=zahlen, dunkel=Neben, gelb=Sonder; Infos dunkel mit Goldzahl. Ansagen 3,5 s, `VETO_ASK_MS` 13,5 s.

> 22.12.: v2.69.0 (Branch `claude/mitte-fixes`): verdeckte Texte unter der Karte nach rechts, Rattenkönig vorn, Ratten-Banner, Fenster-Look links. Danach geplant: Banner-Farben (Spielerfarbe = wer dran, gelb = Ereignis), Kuhhandel-Schrift.

> 22.12.: v2.68.0 (Branch `claude/seiten-layout`): Seitenfenster beim Zug (`.sidep.l/.r`), Stapelzahl auf dem Stapel (`.deckn`), Kuhhandel-Summe beim Antworten. Schritt 2 (Gebot/Countdown an die Karte, „Haben“ rechts) erst mit Screenshots + Alp-Auswahl.

> 22.12.: v2.67.0 (Branch `claude/auto-buzz`): Auto-Buzz + gleiche Zahl → Schnick-Schnack-Schnuck (10 s, Zufall), Pfändung/Notverkauf/Einspruch in „Letzte Runde“ (Alp-Go).

> 22.12.: v2.66.0 (Branch `claude/passen-fuehrt`): Führender kann nicht passen, Überbotener wieder im Rennen (Alp-Go), lesbarere Info-Texte (gemessen, alle sichtbaren Texte am iPhone ≥ 10 px), Grammatik „gegen dich“. Entscheidung Alp: kein großer Layout-Umbau (Risiko > Nutzen); Bietknöpfe in Diskussion.

> 13.12.: `main` = **v2.47.0** (#207: Spiel-Geräusche im Sprach-Studio `fx_*`, 0,7 s Pause nach eigenem Gebot, größere Start-Hand-Knöpfe). Davor v2.46.0 (#206: VS-Hintergrund je Waffenstufe, große Kuhhandel-Auswahl, Gong raus, Studio-Mikrofon, Duell bis 3 Siege), v2.45.3 (#205: ⓘ im Börsenbericht, Push lautlos bei offenem Spiel), v2.45.2 (#204: fertige Quartette pfändbar, iPad-Doppelklick), v2.44 Tagesbonus (SQL ausgeführt), v2.38–v2.43 Sprach-Studio (SQL ausgeführt).
> Offen (ohne Go): Emote-Spam-Sperre (Sprüche max. 3, Attacken 1–5 Dublonen = 🟡), Dock-Lupe für Geldscheine.

> 11.12.: Branch `claude/v2.33-sounds-musik` (v2.34.0) – echte Geräusche (`sounds/`, `js/voices.js`) + Hintergrundmusik (`music/`, `js/music.js`), nach Alps Go gemergt (PR #177).

| | |
|---|---|
| Live-Version (`main`) | **v2.10.0** (04.12., #131): Emote „Waffen-Schaden“; davor v2.7 Wirtschaft (Dublonen-Reset), v2.8 Tutorial, v2.9.x Waffen-Leuchten +1…+6, 5 Outfit-Plätze, Seltenheit skaliert Aura, Regenbogen für Mythisch, Uppen-Trank-Rückfall ab +3. Live: v2.11.0 (#132) „Waffen-Schaden +“, v2.12.0 (#133) Zielen/Tier-Gags/💬, v2.12.1 (#134) +6-Look/Farbband A/Kuh-Arme/5 s. Live: v2.13.0 (#135) Quartett-Show mit Spielerfigur + Siegerehrung mit Waffe. Live: v2.14.0 (#136) geheime Stufen +7…+10 (SQL v2.14 ausgeführt + geprüft), v2.14.1 (#137) Tippen beim Loslassen, Schnick-Schnack-Schnuck nur über Aktionen. v2.14.2–v2.16.1 (#138–#141): Nachfrage ohne Trank, Blitze, Sense, Sprite-Cache, Kuh-/Waffen-Kiste, Wracks, Doppelte, Mythisch-Verlauf. v2.17.0: großer Glückstrank, Waffen-Kiste 120 mit Garantie, Stufen-Leiste passt (#142). v2.17.1 (#143): +10 scharfkantig + schwarze Klingen. v2.18.0: Profile am Tisch A (Figur außen, CSS-Block „v2.18 Profile“ am Ende von style.css), Ruhmeshalle A (`hallBody` in app.js, SQL `shop_hall`). Geheim halten: in Texten/Tutorial nur bis +6 nennen. |
| Live | v0.92.0 (#68, 22.11. ~12:40): gezeichnete Set-Effekte, Füße/Untergründe, Waffen-Stufen, Rüstungs-Sets (Weihnachtsmann nur Dezember, `nur_monat`), Shop mit Anprobe, Figur antippen → Garderobe, größere Tier-Sets; DB `v0.92-kiste-untergruende.sql` + `v0.92-kiste-ruestung.sql` ausgeführt (Pool 49, 3× Dezember) |
| Davor | v0.91.0 (#66, 22.11. 10:10): Kuh-Kiste, Garderobe, Set-Effekte, Erfolgs-Zubehör; DB `v0.91-kuhkiste.sql` ausgeführt (Pool 28, Rechte nur SELECT, anon ohne Zugriff) |
| Nächste Versionen | Ideen ohne Go: eigenes Tier-Gesicht mit Kopfbedeckung, mehr Hintergrund-Designs, Admin: Teile verschenken/+Stufe setzen (SQL vorhanden) · Erste echte Partien spielen (noch kein einziges Spielergebnis in der DB) · Börsen-Chaos danach nachjustieren · Shop-Ideen (Preise = Alp) · Rückblick nach dem Spiel |
| Datenbank | Supabase; ausgeführt bis einschließlich `supabase/v2.17-grosser-trank.sql` (04.12., Prüfabfrage + Advisors ✓), davor `supabase/v2.14-geheime-stufen.sql` (04.12., Prüfabfrage + Advisors ✓; davor v2.11-waffenschaden-plus, v2.10-waffenschaden, v2.9.6-uppen-trank, v2.9.1-outfits5, v2.7.1-dublonen-reset, v2.7-wirtschaft). |

### Zuletzt live gegangen
| Version | Inhalt | PR |
|---|---|---|
| v0.84.0 | Einsatz (Platz 1 bekommt den Topf) + Kasse/Schuldenbuch | #59 |
| v0.83.0 | Teams 2 gegen 2 mit Team-Wahl im Warteraum | #58 |
| v0.82.0 | Geheimaufträge | #57 |
| v0.81.0 | Börsen-Chaos: Kurse sofort auf den Karten, News Blindmarkt | #56 |
| v0.80.0 | Mein Profil (Figuren wechseln/ablegen), Spielregeln mit Reitern, ⓘ je Spielart | #55 |
| v0.79.0 | „Warte, warte, warte!“, Rattenkönig-Show | #54 |
| v0.78.0 | Tempo (Denkzeiten/Info-Fenster/fest), Modus-Fenster, längere Ergebnisse + Quartett-Show | #53 |
| v0.72–v0.77 | Startbildschirm mit Modus-Kacheln, Choreografie, Zu zweit, Quartett-Show | #48–#52 |
| v0.71.0 | Kein Zwischenstand mehr (merken statt anzeigen), Verlierer-Pose 🌧️ auf dem Podest | – |
| v0.70.0 | Choreografie: Tiere laufen bis auf den Stapel und werden zur Karte, Kuhhandel über die Mitte, Geld/Tiere nie mehr zum Avatar | #46 |
| v0.69.0 | Börsen-News Hype ×2 / Blase ÷2, Kurse multiplikativ (max ×4), Kurssprung-Animation, Rückseiten für News/Geld, keine Krone/💸 | #45 |
| v0.68.0 | Ganze Tiere, Ka-ching, Starter-Figuren, Atmen + Mimik, Debug-Scroll | #44 |
| v0.64–v0.67 | Theater-Emotes (Torte, Baum, Verschwörung …), Zwangsversteigerung + Einspruch, Emote-Shop (nur Alp Admin) | #39–#43 |
| v0.63.0 | Duell-Intros (Kuhhandel/Rattenhandel/SSS/Spielstart), Spitzenreiter-Krone, „Letzte Karte!“, Finale (Ende nicht überspringbar), Shop „Eigener Spruch“, Kursrallye/-sturz zufällig 30–100 % (Sturz meist stärker) | #34 |
| v0.62.0 | Figuren springen aus dem Profilbild (Jubel, Pleite, Prügeln), Ratte, Quartett-Polonaise, Kuhhandel-Koffer | #34 |
| v0.61.x | Emote „Verprügeln“ (Shop, Admin immer, 5 s Pause), Muskel-Esel klettert aus der Karte | #33, #34 |
| v0.60.1 | Esel zerknüllt die Bonus-Scheine und wirft sie jedem zu | #32 |
| v0.60.0 | Börsen-Chaos: neue Spielart mit 8 Börsen-News (Kursrallye/-sturz, Dividende, Steuerprüfung, Marktpanik, Hektik), Kurszettel | #29 |
| v0.59.1 | Mitte −22 %, Tiere im Regal bis 118 % | #28 |
| v0.59.0 | Dein Platz: Tier-Regal über dem Geld, Hand mit festen Fächern + Summe, Figur rechts groß mit Leuchten, Sprechblasen aus dem Mund | #26 |
| v0.58.1 | Figur kleiner, Doku | #25 |
| v0.58.0 | 9 neue Charaktere, 7 Sprüche, 2 Gratis-Sprüche (SQL `shop_claim_free`), 💬 nur Sprüche, symmetrischer Rahmen unten, „Überboten!“ über dem Gebot, Bezahl-Box einreihig | #24 |
| v0.57.1 | Preis in der Ergebnis-Überschrift, Taler-Schein-Zeichen | #23 (in #24) |
| v0.57.0 | Wie am echten Tisch (Figur unten Mitte, Geld links, Tiere rechts) + Debug-Abkürzungen | #22 |
| v0.56.x | Eigene Figur am Tisch, Testspiel mit deinem Avatar | #20, #21 |
| v0.55.0 | Dublonen für alle + Schutz der Spielstände (SQL von Alp ausgeführt) | #19 |
| v0.54.x | Avatare jubeln, Podest; aufgeräumter Tisch, ruhiges Bezahlen | #17, #18 |
| v0.53.0 | Größere Karten | #16 |
| v0.52.x | Ganzkörper-Avatare, Geld über die Mitte, 3-Spieler-Feinschliff | #12–#14 |

## 2. Offene PRs und Branches

| PR / Branch | Owner | Stufe | Status |
|---|---|---|---|
| `claude/v2.54-knoepfe-ping` | Claude | 🟢 | v2.54 +10/0er unten am Daumen (einstellbar) + Ping-Pille für alle. |
| `claude/v2.52-zug-zurueck` | Claude | 🟡 SQL | v2.52 Zug zurück (Admin). Wartet auf Alps Merge-Go; danach SQL `v2.52-zug-zurueck.sql` per Connector. |
| `claude/v2.9.2-stufen` | Claude | 🟢 (Alp-Feedback) | v2.9.2 Stufen-Charakter. Live bis v2.9.1: Wirtschaft v2.7 (+SQL, Reset), Tutorial v2.8, Leuchten/Effekte-Schalter/Profilbild v2.9, 5 Outfits v2.9.1 (+SQL). |
| `claude/doku-v063` | Claude | 🟢 | Diese Doku-Aktualisierung. |
| `ai/auftraege` | Codex/Claude | – | Ersetzt durch Abschnitt 5; löschen nur mit Alps Okay. |
| alte Feature-Branches | – | 🔴 | Alle in `main`. Aufräumen nur mit Alps Okay. |

## 3. Qualitätsprüfungen (alle müssen vor einem Merge grün sein)

| Prüfung | Wo | Was sie findet |
|---|---|---|
| `npm test` (68 Tests) | lokal + Workflow `tests.yml` | Spielregeln (inkl. 100 simulierte Turbo- und klassische Komplettspiele), Shop-Katalog/Preise = SQL-Preise, Ganzkörper-Avatare, Automatisierung |
| `node scripts/check.mjs` | lokal + `tests.yml` | JS-Syntax aller Dateien, `APP_VERSION` = `version.json` = CHANGELOG, „Was ist neu“ kennt die Version, `AGENTS.md` = `CLAUDE.md` |
| e2e Ansichten | `e2e.yml` → `e2e/views.spec.mjs` | alle Demo-Ansichten × 4 Handygrößen + 3-Spieler-Ansichten + Startseite/Shop: JS-Fehler, Überlappungen, abgeschnittener Text, zu kleine Schrift |
| e2e Größen | `e2e/sizes.spec.mjs` | große Karte + Überschrift in allen Phasen gleich groß |
| e2e Partien | `e2e/fullgame.spec.mjs` | 4 komplette Partien mit Test-Spielern im Browser (3 und 4 Spieler) ohne JS-Fehler; „hängt“ = 40 s ohne Änderung an Banner, Stapel, Höchstgebot oder Geld |
| PR-Bericht | `pr-report.yml` | ein Kommentar pro PR: geänderte Dateien, Risiken, Testergebnisse |
| Workers Build | Cloudflare | Vorschau-Build je Branch |

Zusätzlich: e2e prüft Startseite mit Avatar, Shop, Podest mit Avataren (3/4 Spieler) und 3-Spieler-Ansichten.
Bekannte Einschränkung: Einige Demos (`auction`, `cantpay`, `rat`, `rps` …) sind nur für 4 Spieler gebaut und laufen mit `?p=3` nicht – reine Demo-Grenze, kein Spielfehler.

## 4. Offene Fehler / Risiken

- Restrisiko Dublonen: Schummeln innerhalb einer echten Partie (Tagesgrenze 60 begrenzt den Schaden); Stufe 2 = Züge über den Worker (siehe `supabase/v0.55-sicherheit-vorschlag.md`).
- Supabase-Advisors: `admin_*` für anon gesperrt (v0.60-SQL ✓). Noch 9 anon-ausführbare Funktionen (join_game, my_pin, save_push … – teils gewollt, Prüfung angeboten). Schutz vor geleakten Passwörtern = Dashboard-Schalter (Alp).
- Branch-Schutz für `main` noch nicht eingerichtet (🔴, Alp; Anleitung in `AI_HANDOFF_ARCHIV.md`).
- 8 Demos laufen nicht mit `?p=3` (nur Demo-Grenze).

## 5. Roadmap

| Version | Inhalt | Stufe |
|---|---|---|
| v0.52–v0.59 | Avatare, größere Karten, Siegerehrung, Dublonen für alle, Platz am Tisch, neue Charaktere | ✅ live |
| v0.60 | Börsen-Chaos | ✅ live |
| v0.61–v0.63 | Emote Verprügeln, lebendige Figuren + Gags, Duell-Intros, Finale, eigener Spruch | ✅ live |
| v0.64–v0.71 | Theater-Emotes, Pfändung, Emote-Shop, ganze Tiere, Börsen-Hype, Choreografie | ✅ live / im Merge |
| v2.53–v2.55 | Grill-Entscheidungen 18.12. (Alp): 💸 Notverkauf über die Pfändung; 🛡️ Versicherung (1×, nur volles Quartett, schützt bis Spielende vor Pfändung + Duell, Kuhhandel bleibt; Annahme: eigener Notverkauf bleibt erlaubt); 📢 Gerücht (2×, statt Zug, Kurs −30 … +30 % in 10er-Schritten, nie 0); ⓘ je Börsen-Karte im Warteraum + Regel-Reiter „Börsen-Karten“; Start-Hand bleibt 1 Pfändung + 1 Einspruch. Nicht gewählt: Leerverkauf, Kredit, Gegenpfändung, Kaution | ✅ |
| v2.56 | Grill 18.12. (Alp): Gerücht = Glücksrad ohne Zugkosten (60 % zu deinen Gunsten, Richtung automatisch, 5 % Jackpot/Rückschlag bis auf 0); Sturz spiegelbildlich, keine Kurs-Obergrenze; Hype/Blase raus, Marktpanik Standard 0; Dividende je Quartett; Duell um 1; eine Handkarte pro Zug; Versicherung im Team. Nur neue Partien (`state.rules`) | ✅ |
| v2.57 | Grill 18.12. (Alp): Einspruch gegen Gerücht (alle mit Einspruch, vor dem Rad, keine Erstattung); Kurs 0 steigt vom Grundwert; Versicherung schützt weiter nur vor Pfändung + Duell | ✅ |
| v2.58 | Test-Spieler mit Charakter (Draufgänger/Vorsichtig/Zocker) spielen alle Börsen-Karten; Tempo Echt/Normal/Schnell (Standard Echt); nur Testspiel | ✅ |
| v2.58–v2.60 | Test-Spieler mit Charakter + Tempo; FPS-Fix (Aura beschnitten/PNG, Figuren-Deko am Tisch still, Effekte-Stufen); 🛠️ Admin im Spiel (Zug zurück, Pause, Messabend `app_flags`); Pause bedienbar; Debug-Werkzeuge für Börsen-Karten | ✅ |
| v2.60.1–v2.61 | Grill 19.12. (Alp): Start-Hand 1 Einspruch + 1 Gerücht; Stapel Pfändung 2, Einspruch 1, Duell 1, Versicherung 2, Gerücht 1; Zugkosten: Pfändung/Notverkauf/Duell ja, Versicherung/Gerücht nein | ✅ |
| v2.62 | Handkarten antippbar (links bleiben, Erklärfenster + Ausspielen), Einspruch ✋, Aufräumen alter Texte; Dock-Lupe bleibt nur beim Auswählen (Alp 19.12.) | ✅ |
| v2.63 | Grill 19.12. (Alp): alle Handkarten gratis (1 pro Zug, nur vor dem Aufdecken, danach wieder dran; Notverkauf auch); gezogene Handkarte sehen alle kurz, danach nur Anzahl; Namen bleiben (Pfändung, Kapitalmaßnahme) | ✅ |
| v2.64 | Alp 21.12.: Pfändung/Notverkauf/Duell kosten wieder Zug (Gerücht/Versicherung gratis); Spezialkarten pfändbar wie ein Tier, Versicherung schützt sie mit; Esel-Dividende nach der Dividenden-Karte (+50 je Quartett) | ✅ |
| v2.65 | Alp 21.12.: Ansagen für Handkarten (VS-Stil); Sofort-Revanche-Sperre raus (Mathe: 4er immer sauber, Kreise bei ungerader Zahl nur ohne Geld – Geld bleibt im Spiel) + Notbremse 3× ohne Geld; Kurszettel zweispaltig | ✅ |
| nächste | 2-Spieler-Modus (Originalregeln prüfen, Vorschlag an Alp) | 🟡 |
| später | Erfolge + Saison-Rangliste (SQL), Zuschauen, Zug-Zeitlimit mit Bot-Vertretung, Shop: Tischdesigns/Kartenrücken, Avatar-Accessoires/Haustiere/Abzeichen (Preise = Alp), Einstellung „Animationen kurz“ | – |

## 6. Datei-Owner (pro Aufgabe genau ein schreibender Owner)

| Bereich | Dateien | Owner heute |
|---|---|---|
| Spiel-UI | `js/game.js`, `css/style.css` | Claude |
| Startseite, Shop-Anbindung | `js/app.js`, `js/shop.js`, `js/shopavatars.js`, `css/shop.css` | Claude |
| Regeln | `src/engine.js`, `test/engine.test.js` | Claude (bei Regeländerung 🟡) |
| Browser-Tests | `e2e/**`, `.github/workflows/e2e.yml` | Claude |
| Doku/Prozess | `PROJECT_STATUS.md`, `AI_HANDOFF.md`, `AGENTS.md`/`CLAUDE.md`, `scripts/check.mjs`, `tests.yml`, `pr-report.yml` | Claude (Codex übernimmt nach Absprache, siehe Handoff) |
| SQL | `supabase/*.sql` | Claude führt über den Supabase-Connector aus (Regel 7); ohne Connector führt Alp aus |

## 7. Freigaben, die noch von Alp gebraucht werden

- Sicherungstabelle `shop_wallets_backup_v27` (alte Dublonen) später löschen? Nur mit Alp.
- Restliche 9 anon-Funktionen prüfen lassen? Passwort-Leak-Schutz im Dashboard einschalten.
- 2-Spieler-Regeln absegnen (Vorschlag folgt).
- Branch-Schutz für `main` selbst einrichten.
- Alte, gemergte Branches löschen lassen? (Liste auf Wunsch.)
