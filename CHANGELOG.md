# Änderungsprotokoll

## v2.74.0 – Quartett-Show kürzer (Alp 31.12.)

- [x] Quartett-Show 4 s statt 5,5 s (Szene läuft einmal statt zweimal).

## v2.73.0 – Feinschliff: Esel, Spielende, Kann nicht zahlen (Alp 31.12.)

- [x] Esel aufgedeckt: Die Bietzeit startet erst nach der Esel-Show (+4,8 s) – vorher lief die Uhr schon, während der Esel Scheine warf.
- [x] Spielende-Highlights: Karten kommen alle 1,5 s (vorher 2,6 s, dazu 1,3 s leer) und stehen mittig im Fenster.
- [x] „Kann nicht zahlen“: Scheine nur 3 s groß neben der Karte, danach kleine Zeile „Mo: max. 190“ und wieder die Gebotsanzeige.
- [x] Tipp „Finger halten und wischen“ unten auf den Scheinen statt über den Tier-Zählern.

## v2.72.0 – Kuhhandel-Mitte lesbarer (Alp 22.12.)

- [x] Größere Schrift im Kuhhandel: „3 Karten verdeckt geboten“, „dein Gegenangebot“, „1 gegen 1“, Namen (vorher auf dem iPhone 7–8 Pixel).
- [x] Kürzer: „Gewinner: alle 2“ statt „Gewinner bekommt alle 2“; „gewinnt → …“ steht nur noch bei dir.

## v2.71.0 – Spielerfarben (Alp 22.12.)

- [x] Banner in der Farbe der Hauptperson: wer versteigert, aufdeckt, pfändet, herausfordert oder dran ist; gelb nur ohne Hauptperson (z. B. Spielende).
- [x] Uhr-Ring um die Versteigerungskarte und Rahmen der Spezialkarte in der Farbe des Auktionators/Aufdeckers (letzte 3 s weiter rot).
- [x] „Letzte Runde“: Namen als Farbpillen; „Haben schon“/„Kuh haben“ mit Rand in Spielerfarbe; „Lea buzzert bei 8“ mit Leas Farbe; Ergebnisfenster mit Rand in der Farbe des Gewinners.
- [x] Knöpfe bleiben unverändert (rot/grün/orange/dunkel/gelb).

## v2.70.0 – Einheitliche Farben, nichts doppelt, Ansagen langsamer (Alp 22.12.)

- [x] Banner: in der Farbe dessen, auf den gewartet wird (Zug, Ratte, Kuhhandel-Antwort, Bezahlen, Entscheiden); gelb, wenn alle gleichzeitig dran sind.
- [x] Nicht mehr doppelt: „Überboten!“ nur groß in der Mitte; kein „Du führst“-Knopf; Gebots-Pille zeigt nur noch das Gebot davor.
- [x] Esel-Bonus als dunkles Infofeld mit goldener Zahl (gelb = nur Knöpfe); „zu viel“ an Gebotsknöpfen lesbar; Auto-Buzz im Stil von Auto-0; „Tier nehmen“ lesbar wie „Scheine nehmen“.
- [x] Ansagen Gerücht/Einspruch/Pfändung 3,5 s (vorher 2,2–2,4 s), Versicherung 3 s, Notverkauf 3,2 s; Einspruch-Frage 13,5 s (10 s nach der Ansage).

## v2.69.0 – Nichts mehr verdeckt in der Mitte (Alp 22.12.)

- [x] Spezialkarte: „Lea buzzert bei 8“, „… hat keine 9 Karten“, Schnick-Schnack-Schnuck-Ergebnis stehen rechts neben der Karte (vorher unter der Karte, von deinen Tieren verdeckt).
- [x] Versteigerung: „Zeit abgelaufen“ steht rechts über dem Gebot statt unter der Karte.
- [x] Rattenkönig: „Welches Quartett fällt weg?“ liegt vor deinen Tieren.
- [x] Rattenrunde: wer dran ist, steht im Banner („Rattenrunde – Lea ist dran“); links ist Platz für „Letzte Runde“.
- [x] „Haben schon“/„Kuh haben“ im selben Fenster-Look wie „Letzte Runde“; Stapel-Anzeige neben dem Banner nur noch Symbol + Zahl.

## v2.68.0 – Ruhigere Mitte: zwei Fenster neben dem Stapel (Alp 22.12.)

- [x] Dein Zug: links „Letzte Runde“, rechts gleich groß die Zahlen (Kurse zweispaltig, Hektik/Blind, Topf, „Nur noch 5 im Stapel“) – spiegelbildlich, nichts ragt mehr ins „… ist dran“.
- [x] Stapelzahl als Plakette auf dem Stapel; „23 im Stapel“, „Tippen“, „📈 Börse“ und „⚡ Turbo“ entfallen am Stapel.
- [x] Kuhhandel: Summe deines Gegenangebots steht unter deinen Scheinen (vorher nur im Knopf); dein Kästchen hat einen goldenen Rahmen.

## v2.67.0 – Auto-Buzz, Schnick-Schnack-Schnuck mit Uhr, Pfändung in „Letzte Runde“ (Alp 22.12.)

- [x] Spezialkarte: 🤖 Auto-Buzz – Zahl vorher einstellen (−/+/✕), das Spiel buzzert genau bei dieser Zahl, egal welcher Ping. Live buzzern geht weiter (`rules >= 266`).
- [x] Gleiche Zahl (live oder eingestellt) → Schnick-Schnack-Schnuck; nur eine höhere Zahl ist schneller.
- [x] Schnick-Schnack-Schnuck bei der Spezialkarte: 10 s je Runde mit Anzeige, danach Zufallswahl (vorher konnte es hängen); Text steht neben der Karte statt unter den Tieren.
- [x] „Letzte Runde“ zeigt Pfändung (wer gepfändet hat, wer ersteigert oder zurückgekauft hat) und Notverkauf; Einspruch nennt, gegen wen.

## v2.66.0 – Passen repariert, lesbarere Texte (Alp 22.12.)

- [x] Versteigerung: Wer führt, kann nicht mehr passen (Knopf zeigt „Du führst“). Wirst du überboten, bist du wieder im Rennen – früher beendete ein Gebot nach deinem Passen sofort die Versteigerung.
- [x] Kleine Info-Texte größer (gemessen auf dem iPhone, alle über 10 px): Kuhhandel-Mitte („Gewinner bekommt alle …“, „+1 behält“, „1 gegen 1“), Auszeichnungen am Ende, „Tippen“ am Stapel, Scheine-Anzahl.
- [x] Grammatik: „Nico gegen dich“ statt „Nico gegen Du“ (Kuhhandel-Banner, Spezialkarten-Gleichstand, Schnick-Schnack-Schnuck).

## v2.65.0 – Große Ansagen, Revanche-Sperre raus, Reparaturen (Alp 21.12.)

- [x] 🎬 Ansagen im Kuhhandel-VS-Stil (`encounterHtml` mit `theme`): Zwangsversteigerung (rot, Hammer + Stempel), Notverkauf (grün), Einspruch (blau, Hand „STOP!“), Gerücht (pink, Megafon + Sprechblase, danach Glücksrad), Versicherung (grün, Stempel). Abschaltbar wie die Duell-Intros.
- [x] Sofort-Revanche-Sperre entfällt (`rules >= 265`) – nur Notbremse nach 3× Hin und Her ganz ohne Geld; Kapitalerhöhung/Aktienrückkauf bleiben.
- [x] Fix: Ping-&-FPS-Anzeige wurde im Wartezustand zum großen dunklen „iPhone-Schatten“ (Klasse `.wait`).
- [x] Fix: Kuhhandel mit Quartett – „QUARTETT!“ kam vor dem Ergebnis-Fenster (Vorlauf der Einsätze nicht eingerechnet).
- [x] Kurszettel bei vielen Kursen zweispaltig (ragte auf dem iPhone oben/unten raus).
- [x] Große Ansagen werden nicht mehr von vielen gleichzeitigen Effekten verdrängt.

## v2.64.0 – Pfändung kostet wieder Zug, Spezialkarten pfändbar, Esel-Dividende (Alp 21.12.)

- [x] Pfändung, Notverkauf und Duell kosten wieder den Zug (Bennet war am Ende per Gratis-Pfändung + Kuhhandel doppelt dran); Gerücht/Versicherung bleiben gratis. Neue Partien (`RULES_NOW = 264`).
- [x] ⭐ Spezialkarten pfändbar: wie ein Tier versteigert (Besitzer bekommt Geld oder kauft zurück, ohne Gebot behält er sie), versichertes Quartett schützt die passende Spezialkarte, Notverkauf auch der eigenen.
- [x] 💰 Esel-Dividende: nach der Dividenden-Karte zahlt jeder Esel zusätzlich +50 je Quartett (Anzeige beim Esel-Bonus).
- [x] Texte (Erklärfenster, Regeln, Pfändungs-Auswahl) angepasst.

## v2.63.0 – Alle Handkarten gratis, offen gezogen (Alp 19.12.)

- [x] **Regel (Alp):** Zwangsversteigerung/Pfändung, Notverkauf und Duell kosten keinen Zug mehr – höchstens 1 Handkarte pro Zug, nur vor dem Aufdecken/Kuhhandel; danach ist der Spieler wieder dran (`state.returnTo`). Nur neue Partien (`RULES_NOW = 263`).
- [x] Gezogene Handkarte sehen alle: große Karte „… bekommt ✋ Einspruch“, fliegt zum Platz; danach nur die Anzahl.
- [x] Fehler behoben: Online sah man bei Mitspielern die Zahl ihrer Handkarten nicht (Anzeige erwartete eine Liste).
- [x] Eigene Handkarten gestapelt mit Anzahl (eine Kachel je Sorte, ab 4 Sorten zweispaltig) – nichts rutscht mehr aus dem Bild.
- [x] Texte (Erklärfenster, Regeln, Ziehen-Tipp) auf „kostet keinen Zug“.
- [x] Knöpfe Pfänden/Duell/Versichern/Gerücht als kleine 2×2-Kacheln (Symbol + Name) unter Kuhhandel – die Spalte rutscht nicht mehr unter den rechten Mitspieler.

## v2.62.0 – Handkarten antippbar + Aufräumen (Alp 19.12.)

- [x] Handkarten links neben deiner Figur größer, eigenes Symbol je Karte (📢 ✋ ⚖️ 🛡️ ✊); Antippen öffnet Erklärfenster (`HAND_INFO`, `handPop`) mit Gratis/Kostet Zug und „Ausspielen“ bzw. Grund, warum es gerade nicht geht.
- [x] Tipp beim Ziehen einer Handkarte korrigiert (Versicherung/Gerücht zeigten den Einspruch-Text, Pfändung „muss verkaufen“, Duell „Best-of-3“).
- [x] Altes Einspruch-Schwellen-Fenster (v2.0.3, seit v2.25 ohne Wirkung) entfernt.
- [x] Einspruch überall ✋ statt 🛡️; „Zwangsversteigerung“ in der App einheitlich „Pfändung“.
- [x] Dock-Lupe: einmaliger Hinweis „Finger halten und wischen“ ab 8 Scheinen beim Auswählen (`kh_docktip`).

## v2.61.0 – Start-Hand und Zugkosten (Alp 19.12.)

- [x] Start-Hand Börsen-Chaos: 1 Einspruch + 1 Gerücht (Pfändung 0, alles 0–3 einstellbar, Warteraum mit drei Reglern).
- [x] Stapel: Pfändung 2, Einspruch 1, Duell 1, Versicherung 2, Gerücht 1 (18 News, 72 Karten).
- [x] 🛡️ Versicherung kostet keinen Zug mehr (zählt als die eine Handkarte); Pfändung, Notverkauf und Duell kosten weiter den Zug. Neue Partien (`RULES_NOW = 261`).

## v2.60.1 – Kartenmengen Börsen-Chaos (Alp 19.12.)

- [x] Standard im Stapel: Pfändung 2 → 1, Einspruch 1 → 2, Versicherung 1 → 2 (19 News, 73 Karten). Starthand bleibt 1 Pfändung + 1 Einspruch; im Warteraum weiter je 0–3 einstellbar.

## v2.60.0 – Pause bedienbar, Menü aufgeräumt, Debug-Werkzeuge (Alp 19.12.)

- [x] ⏸ Pause-Abdeckung unter den Fenstern: Ton, Aussehen, Regeln für alle; Admins (und im Testspiel) zusätzlich Fortsetzen, Zug zurück (zweimal tippen), Leistungsanzeige, Messen.
- [x] ☰ Spielmenü: Admin · Ton · Aussehen · ✨ Effekte (alle 5 Stufen: Waffen bewegt / + meine Figur / Alles bewegt / Still / Aus) · Ping & FPS · Duell-Intros · Regeln · Fehler melden · Benachrichtigung · Wiedereinstieg · App · Verlassen. Statistik/Bestenliste nur noch auf der Startseite; alter „Set-Effekte an/aus“ ersetzt.
- [x] 🧪 Debug-Fenster (Börsen-Chaos): Handkarte geben (Pfändung, Einspruch, Duell, Versicherung, Gerücht) für den angesehenen Spieler, bestimmte News oben auf den Stapel (Tier wählbar), Kurs eines Tiers auf 0 / ÷2 / ×2 / Grundwert.

## v2.59.0 – 🛠️ Admin im Spiel + Messabend (Alp 19.12.)

- [x] 🛠️ Menü ☰ ganz oben „Admin“ (Admins; im Testspiel für alle): ⏪ Zug zurück, ⏸ Spiel pausieren / ▶ Fortsetzen, 📊 Leistungsanzeige, 📈 Messen (alle Handys). Pause-Abdeckung hat für Admins „▶ Fortsetzen“.
- [x] 🧪 Testspiel: Zug zurück (Verlauf der letzten 40 Stände) und Pause (alle Zeiten werden beim Fortsetzen verschoben, Test-Spieler warten).
- [x] 📈 Messabend: Admin-Schalter (Spiel-Menü und Admin → Debug) für alle Geräte (`app_flags`, `admin_set_flag`); jedes Handy schickt in Partien jede Minute „Messung: …“ (FPS Ø/min, Ruckler, Zeichnen, Server, Sync, Gerät, Phase, Effekte) in die Fehlerliste.
- [x] SQL `supabase/v2.59-app-flags.sql` (Rückweg im Kopf der Datei).

## v2.58.3 – Waffen-Effekte wieder bewegt (Alp)

- [x] ✨ Am Tisch bewegen sich wieder Aura-Bildstreifen, Leuchtrand und Funken der Waffe (Standard „Waffen bewegt“); Set-Effekte und Atmen bleiben still. Messung (CPU ×4, 4× +10): alles still ≈ 47 fps, Waffen bewegt ≈ 35–43 fps, alles bewegt ≈ 35 fps – auf dem iPhone lief „still“ konstant mit 60.
- [x] ⚙️ Aussehen → ✨ Effekte: Waffen bewegt · + meine Figur · Alles bewegt · Still · Aus (`data-fx`, `calmSmil` lässt SVG-Animationen bei „Alles“/„meine“ laufen).

## v2.58.2 – Flüssig spielen (Alp: „mindestens 30 fps, Waffe/Stufe im Spiel geht nicht“)

Messung im Testlauf (Chrome, CPU ×4 gedrosselt, 4 Figuren mit Set + Waffe +10, `?demo=turn&allav=1&heavy=10`): vorher 2 fps, nachher 40–55 fps; Waffen-Reiter mit 65 Waffen 18 → 45 fps.
- [x] 🐞 Waffe/Stufe im 💬-Fenster nicht tippbar: das Blitz-Licht des VS-Hintergrunds (`.wb1::before`/`.wb8::before`, v2.46) hing auch an den Stufen-Knöpfen +1/+8 und lag unsichtbar über dem ganzen Fenster → nur noch im VS-Band (`.eiband`).
- [x] 🐞 Aura-Bildstreifen wurde nicht beschnitten (alle Einzelbilder als schwarze Flammen quer über den Tisch, sehr teuer) → zusätzlicher `clipPath`.
- [x] 🚀 Aura-Bildstreifen wird einmal in ein PNG umgerechnet (`rasterSprite`) statt als SVG mit Filtern bei jedem Bild neu gezeichnet.
- [x] 🚀 Figuren-Deko (Aura, Set-Effekte, Atmen, SVG-Animationen) steht am Tisch immer still, nicht nur in hektischen Phasen; keine Leucht-Filter am Tisch. Bei Angriffen (Szene) läuft alles voll.
- [x] 🚀 Waffen-Liste im 💬-Fenster ohne Bewegung/Filter.
- [x] Demo-Parameter `heavy=<Stufe>` (alle mit Set + Waffe) und `wpn=alle` (alle Waffen) für Leistungstests.

## v2.58.1 – Waffe/Stufe im Spiel (Alp: „passiert gar nichts“)

- [x] ⚔️ Waffe und Stufe wechseln im 💬-Fenster: Auswahl erscheint sofort, Speichern läuft danach (höchstens 8 s); Fehler → zurückdrehen, Meldung mit Grund und automatischer Fehlerbericht (`withTimeout`, `logError`).
- [x] Demo `?wpn=1`: eigene Waffen für Screenshots/Tests.

## v2.58.0 – Test-Spieler mit Charakter (Alp 18.12.)

- [x] 🤖 Test-Spieler (nur Testspiel im Debug-Modus) haben einen Charakter: **Draufgänger** (pfändet, duelliert, bietet hoch), **Vorsichtig** (versichert, legt Einspruch ein), **Zocker** (streut Gerüchte, blufft). Sie spielen jetzt alle Handkarten: Pfändung/Notverkauf, Duell, Versicherung, Gerücht und Einspruch (auch gegen Gerüchte) – `PERSONAS`, `botHandCard` in `js/bots.js`.
- [x] 🐢 Tempo im Debug-Panel: Echt (2–5 s Bedenkzeit, Standard), Normal, Schnell (wie früher) – `botDelay`, gespeichert in `kh_bot_tempo`.
- [x] Testspiel startet direkt mit spielenden Test-Spielern; Admin-Autostart kann Börsen-Chaos (`3:boerse`).
- [x] Test: 12 simulierte Börsen-Chaos-Partien mit Test-Spielern laufen bis zum Ende, Pfändung/Gerücht/Versicherung kommen vor. e2e-Partien laufen im Schnell-Tempo.

## v2.57.0 – Einspruch gegen Gerücht, Kurs 0 lebt wieder (Grill mit Alp 18.12.)

- [x] 🛡️ Einspruch gegen ein Gerücht (↑ oder ↓): alle Mitspieler mit Einspruch (nicht der eigene Partner) werden 10 s gefragt, bevor sich das Rad dreht; wer zuerst Ja sagt, blockt. Beide Karten weg, keine Erstattung, der Spieler bleibt dran (ohne weitere Handkarte). Sagen alle Nein oder die Zeit ist um → Glücksrad (`veto.kind = 'geruecht'`, `askers`/`declined`).
- [x] ♻️ Liegt ein Tier auf 0, rechnet eine Steigerung vom Grundwert (+100 % → Grundwert, +50 % → halber Grundwert); sonst wie bisher vom aktuellen Kurs (`applyKurs(…, revive)`).
- [x] Versicherung bleibt: schützt nur vor Pfändung und Duell (Alp).

## v2.56.0 – Börsen-Balance (Grill mit Alp 18.12.)

Gilt für neue Partien (`state.rules >= 256`); laufende Partien spielen nach den alten Regeln zu Ende.
- [x] 📢 Gerücht: kostet keinen Zug (zählt aber als die eine Handkarte), Richtung automatisch (eigenes/Team-Tier ↑, sonst ↓), Glücksrad für alle: 5 % Jackpot (×2 bzw. auf 0) · 55 % klappt 20/30/40 % · 35 % daneben · 5 % Rückschlag.
- [x] 📉 Kurssturz spiegelbildlich zur Rallye (÷(1+p), also −23 … −50 %, meist klein); 3× Rallye + 3× Sturz; keine Obergrenze mehr (früher ×4).
- [x] 🗑️ Hype und Blase gestrichen (alte Karten wirken in laufenden Partien weiter); Marktpanik Standard 0.
- [x] 💰 Dividende: +50 je eigenem Quartett (Team: je Team-Quartett an den Partner mit den meisten Karten).
- [x] ✊ Duell immer nur um 1 Tier. ☝️ Höchstens eine Handkarte pro eigenem Zug (`state.handUsed`, auch nach abgewehrtem Einspruch).
- [x] 🛡️ Versicherung auch für Team-Quartette, schützt beide Partner.
- [x] Börsen-Chaos-Stapel: 18 News (72 Karten).
- [x] Blindmarkt-Hinweis bei der Versteigerung schmaler (ragte in den linken Platz).

## v2.55.0 – Versicherung, Gerücht & Börsen-Karten erklärt (Grill mit Alp 18.12.)

- [x] 🛡️ **Versicherung** (Handkarte, 1× im Stapel, 0–3 einstellbar): statt des Zuges auf ein **volles** Quartett (so viele Karten, wie es gerade braucht) – bis Spielende vor Pfändung und Duell geschützt, Kuhhandel bleibt; 🛡️ am Tisch. Notverkauf des eigenen Tiers bleibt erlaubt (`state.insured`, `playVersicherung`).
- [x] 📢 **Gerücht** (Handkarte, 2×, 0–3): statt des Zuges ein Tier wählen – Kurs zufällig −30 … +30 % in 10er-Schritten, nie 0; wird wie eine Börsen-News für alle gezeigt (`playGeruecht`).
- [x] ⓘ Erklärungen: im Warteraum neben jeder Börsen-Karte; in den Regeln (ℹ️) neuer Reiter „🃏 Börsen-Karten“ mit allen Karten inkl. Pfändung, Einspruch, Duell, Notverkauf.
- [x] Börsen-Chaos-Stapel jetzt standardmäßig 19 News (73 Karten).

## v2.54.0 – Knöpfe am Daumen + Ping für alle (Nico/Alp 18.12.)

- [x] Versteigerung (auch Pfändung/Notverkauf): „+10“ ganz unten in der Ecke, +20/+50/+100 als Reihe darüber (`data-bid10`).
- [x] Rattenrunde: „0er legen“ (bzw. gewählter Schein) unten in der Ecke, „Ratte nehmen“ neben der Ratte in der Mitte, „Auto-0“ darüber (`ctx.rat0Low`).
- [x] Aussehen: zwei neue Schalter „Versteigerung: +10 unten/oben“ und „Rattenrunde: 0er legen unten/oben“ (pro Gerät, `theme.bid10`/`theme.rat0`).
- [x] Ping & FPS als kleine Pille oben rechts im Spiel für alle (`js/pingpill.js`, Health-Check an Supabase alle 4 s), Menü → „📶 Ping & FPS“ schaltet sie ab (`kh_ping`).

## v2.53.0 – Notverkauf (Alp 18.12., Grill-Runde)

- [x] **Regel (Alp-Go):** Mit einer Pfändungskarte darfst du statt deines Zuges auch ein **eigenes** Tier versteigern lassen („💸 Notverkauf“ unten im Pfänden-Fenster) – auch aus fertigen Quartetten, keine Ratten.
- [x] Der Höchstbietende zahlt dir und bekommt das Tier; zurückkaufen geht nicht. Bietet niemand, behältst du das Tier (die Karte ist trotzdem weg).
- [x] Kein Einspruch möglich (niemand wird angegriffen); in Teams bietet dein Partner nicht mit.

## v2.52.0 – Zug zurück für den Admin (Alp 18.12.)

- [x] Vor jeder Aktion in einer laufenden Online-Partie sichert Supabase den alten Spielstand (letzte 20 je Partie, `game_undo`, Trigger `kh_undo_save`).
- [x] Admin: im Spiel ☰ → „⏪ Zug zurück (Admin)“ (zweimal tippen) oder Admin-Bereich → Spiele → „⏪ Zug zurück“. Jeder Tipp nimmt genau eine Aktion zurück (auch einzelne Gebote), `admin_undo`.
- [x] Uhren stehen danach wieder dort, wo sie vor dem Fehlklick standen; bei Pause gilt die Zeit bis zum Pausenbeginn.
- [x] Alle Mitspieler sehen kurz „⏪ Admin hat einen Zug zurückgenommen“; Eintrag im Admin-Protokoll.
- [x] Nur während die Partie läuft – nach dem Ende (Kasse/Dublonen abgerechnet) werden die Sicherungen gelöscht.
- [x] SQL: `supabase/v2.52-zug-zurueck.sql`.

## v2.51.0 – Duell flüssiger, Kurs-News verteilt, Ratte-Knöpfe (Alp 17.12.)

- [x] Duell: nach jeder Runde 2,5 s die Hände zeigen, erst dann ist die nächste Runde offen (vorher konnte man schon während der Anzeige wählen, die Uhr lief schon) – die Uhr startet erst danach, auch die Test-Spieler warten.
- [x] Börsen-Chaos: Kursrallye, Kurssturz, Hype und Blase treffen beim Mischen möglichst verschiedene Tiere (vorher Zufall – oft zweimal dasselbe Tier).
- [x] **Regel (Alp):** Wird eine Pfändung oder ein Duell per Einspruch abgewehrt, ist der Angreifer **nochmal dran** (normaler Zug – auch erneut pfänden/duellieren, falls er noch so eine Karte hat). Vorher war sein Zug verloren.
- [x] **Regel (Alp):** Auch Spieler ohne Geld können gepfändet werden (vorher geschützt) – sie können ihr Tier dann eben nicht zurückkaufen.
- [x] Rattenrunde: „Ratte nehmen“ liegt jetzt wie „Tier behalten“ auf deiner Knopfseite unten rechts, „Verdeckt legen“ in der Mitte (der Tausch-Schalter dreht es wieder um).

## v2.50.1 – Ducken: Stimmen gut verständlich (Alp 17.12.)

- [x] Spricht gerade eine Ansage oder ein Spruch, starten andere Sounds leiser: Ereignisse (Hammer, Kaching, Jingles, Tierlaute) mit 40 %, Klicks mit 60 %. Attacken bleiben voll laut, die Musik wie bisher.
- [x] Gilt nur mit „Stimmen haben Vorrang“ (Ton & Sounds) – aus = alles wie vorher.

## v2.50.0 – Stimmen haben Vorrang, Schritt 1 (Alp 17.12.)

- [x] Nur noch eine Stimme gleichzeitig: Spiel-Ansagen (Zahlen, „Verkauft!“, Countdown, Einspruch …) kommen immer sofort und blenden eine laufende Stimme in 0,15 s aus – kommen mehrere Gebots-Zahlen schnell hintereinander, hört man so nur die neueste.
- [x] Sprüche warten höchstens 0,8 s auf eine laufende Stimme, sonst entfallen sie. Tierlaute und eingesprochene Geräusche laufen wie bisher.
- [x] Klick-Bremse: derselbe Klick (Gebot, Münzen, Aufdecken, Ticken …) höchstens alle 0,1 s.
- [x] Ton & Sounds: Schalter „Stimmen haben Vorrang“ (an) – aus = alles wie vorher.

## v2.49.1 – Weniger 🎙️ bei Versteigerung & Geld (Alp 17.12.)

- [x] Nicht mehr einsprechbar: Hammer, Verkauft-Hammer, Passen (dafür gibt es schon die Ansagen „Verkauft!“ und „Passen“), Geld ziehen und Schritte (kommen zu oft). Im Spiel spielt dort immer das Original; anhören, leiser stellen und ausschalten geht weiter.
- [x] Einsprechbar bleiben in dieser Gruppe: Kaching, Letzte Karten, Zeig Batzen.

## v2.49.0 – Alle Sounds einzeln (Alp 17.12.)

- [x] Ton & Sounds → „🎚️ Alle Sounds einzeln“: alle 93 Geräusche in 8 Gruppen (Tiere, Versteigerung & Geld, Kuhhandel & Aktionen, Jingles, Uhr & Hinweise, Reaktionen, Attacken, Kampfschreie) – Gruppe antippen klappt sie auf.
- [x] Jeder Sound: ▶ anhören (immer das Original), Lautstärke nur für diesen Sound (aus · leise · normal · laut, pro Gerät), 🎙️ springt direkt zum passenden Satz im Sprach-Studio – nur wo Einsprechen Sinn macht (nicht bei Aufdecken, Schnippen, Gebot, Überboten, Münzen, Glocke u. ä.).

## v2.48.2 – Tier-Schritte synchron (Alp 13.12., umgesetzt 17.12.)

- [x] Wenn ein Tier zu einem Spieler läuft, tippeln die Schritte jetzt ab dem ersten Schritt und über den ganzen Weg (vorher ein einzelnes kurzes Tipp-Tipp, das erst nach dem Loslaufen kam und vor dem Ankommen aufhörte).
- [x] Bezahl-Kasse hält sicher Abstand zu deinen Knöpfen (gemessen ohne ihre Plopp-Animation).

## v2.48.1 – Sound-Timing, weniger Stimmen bei Klick-Geräuschen (Alp 13.12.)

- [x] Sprach-Studio: Karte aufdecken, Karte schnippen, Gebot, Überboten, Münzen und Glocke sind raus – bei so häufigen Geräuschen war eine Stimme zu viel; dort spielt immer das Original (auch schon Aufgenommenes wird nicht mehr abgespielt).
- [x] Timing: Stille am Anfang einer Sound-Datei wird übersprungen – z. B. Muh kam 0,85 s, Kikeriki 0,43 s, Iah 0,32 s, Sieg/Seltener Fund 0,2 s zu spät.
- [x] Kaching: das „Ching“ fällt jetzt genau auf den KA-CHING-Schriftzug (vorher fast eine halbe Sekunde zu spät).
- [x] Bezahl-Kasse rückt auch dann von deinen Knöpfen weg, wenn diese erst kurz nach dem Zeichnen wachsen.

## v2.48.0 – Kein Emote-Spam, Attacken kosten Dublonen, Dock-Lupe (Alp 13.12.)

- [x] Sprüche: bis zu 3 hintereinander, danach Pause bis 10 s nach dem ersten – das 💬-Fenster zeigt den Countdown. Emojis: höchstens alle 2 s.
- [x] **Shop/Dublonen (Alp-Go):** Attacken kosten Dublonen – Nahkampf 1, Fernkampf 2, Spezial 3, Fläche 5 (Preis steht auf der Karte). Abbuchung serverseitig (`shop_pay_attack`, SQL `supabase/v2.48-attacken-kosten.sql`); zu wenig Dublonen → Hinweis, keine Attacke.
- [x] Dock-Lupe im Geld-Fächer: Finger auf die Scheine legen (oder drüberwischen) → der Schein unter dem Finger wird groß und hebt sich, die Nachbarn etwas; wischen blättert (leichtes Vibrieren je Schein), Loslassen wählt. Normales Antippen bleibt wie bisher.

## v2.47.2 – Gespeicherte Aufnahmen wieder hörbar (Alp 13.12.)

- [x] Seit v2.43 werden Aufnahmen platzsparend mit 16 kHz gespeichert – Safari auf dem iPhone kann solche Ton-Puffer aber nicht abspielen, sie blieben still (im Studio und im Spiel). Jetzt werden sie beim Abspielen auf 32 kHz hochgerechnet.

## v2.47.1 – Sprach-Studio repariert (Alp 13.12.)

- [x] Nach jeder Aufnahme gibt das Studio das Mikrofon sofort frei: vorher spielte das iPhone danach leise über die Hörmuschel – gespeicherte Aufnahmen waren kaum zu hören.
- [x] Ein vom iPhone beendetes Mikrofon wird nicht mehr wiederverwendet – jede Aufnahme holt es frisch (vorher ging nach vielen Aufnahmen, z. B. bei den hohen Geboten, nichts mehr).
- [x] Anhören weckt den Ton im Moment des Tippens (auch wenn die Aufnahme erst geladen werden muss).
- [x] Bis zu 3 Aufnahmen bei allem – jetzt auch bei Zahlen/Geboten und dem Countdown.

## v2.47.0 – Alle Geräusche selbst einsprechen, keine Doppel-Gebote (Alp 13.12.)

- [x] Sprach-Studio: neue Bereiche „Spiel-Sounds“ (39), „Spaß-Sounds“ (11) und „Attacken-Sounds“ (23) – jedes Geräusch des Spiels mit bis zu 3 eigenen Aufnahmen; im Spiel wird zwischen euren Aufnahmen und dem Original gelost. „▶ Original“ spielt das bisherige Geräusch zum Vergleich. Zählt nicht zum Fortschritt und kommt nicht im „Am Stück“-Durchlauf.
- [x] Bieten: nach deinem eigenen Gebot sind die Gebotsknöpfe 0,7 s gesperrt – kein versehentliches Doppel-Gebot mehr, der andere hat die Chance zuerst.
- [x] Start-Hand (Pfändung/Einspruch −/+) mit größeren Knöpfen und größerer Trefferfläche.

## v2.46.0 – VS je Waffe, große Kuhhandel-Auswahl, kein Gong beim Tier, Studio-Aufnahme, Duell bis 3 (Alp 13.12.)

- [x] Sprach-Studio: Aufnahme ging auf dem iPhone seit v2.45.2 nicht mehr (der „Mischen“-Tonmodus sperrt das Mikrofon) – beim Aufnehmen schaltet das Spiel jetzt kurz auf „Aufnehmen“ um, danach wieder zurück.
- [x] **Regel (Alp):** Duell (Schnick-Schnack-Schnuck) geht jetzt, bis einer 3 Runden gewonnen hat (vorher Best-of-3); nach 11 Runden entscheidet die Führung.
- [x] Knopf-Prüfung: alle Spiel-Ansichten durchgeklickt – jeder Knopf hat eine Aktion.
- [x] VS-Auftritt: der Hintergrund jedes Spielers passt zu seiner Waffenstufe – 11 bewegte Welten (Staubwolke mit „BÄM!“, Gewitter, Schnee, Feuer, Giftblasen, blaues Feuer, Erdbeben, Seuchennebel, Plasma-Ringe, Hölle mit Lava, Supernova). Gleiche Stufe → der zweite in verwandter Farbe. Ohne Waffe bleibt es die Platzfarbe.
- [x] Kuhhandel-Auswahl (Gegner und Tier) als großes Fenster in der Mitte, Tisch abgedunkelt; Gegner als Figuren, Tiere größer und mit Namen, bis 12 Tiere in zwei Reihen.
- [x] Kein Gong mehr, wenn ein Tier zu dir (oder jemand anderem) läuft: jetzt hört man Schritte. Der alte „Kuhhandel“-Gong ist ganz raus.

## v2.45.3 – Börsenbericht erklärt, kein Gong mehr im Spiel (Alp 13.12.)

- [x] „Du bist dran“-Push: ist das Spiel gerade offen, kommt die Meldung lautlos und verschwindet sofort (vorher machte das iPhone bei jedem Zug einen Gong).
- [x] Bezahl-Kasse hält mehr Abstand zu deinen Knöpfen.
- [x] Börsenbericht: neben jeder Auszeichnung ein ⓘ – antippen zeigt, wie der Wert ermittelt wird (z. B. Schnäppchenjäger: Tierwert minus Preis, ab 250 und mind. 100 gespart).

## v2.45.2 – Töne mischen, kein Doppel-Gebot am iPad, viele Scheine, Quartette pfändbar (Alp 12.12.)

- [x] Viele Scheine (z. B. 29): der Geld-Fächer wird jetzt auch beim Auswählen (Kuhhandel, Bieten mit Scheinen) so zusammengeschoben, dass alle links von deinen Knöpfen liegen und antippbar sind; der Bogen wird bei sehr vielen Scheinen flacher.
- [x] **Regel (Alp):** Zwangsversteigerung/Pfändung darf jetzt auch Karten aus fertigen Quartetten nehmen (auch Team-Quartette). Geschützt bleiben Ratten und Spieler ohne Geld.
- [x] Fehler behoben: Am iPad zählte ein Tipp auf „+10“ manchmal doppelt – nach dem Gebot stand auf dem Knopf schon der nächste Betrag, und der nachkommende Klick wurde als zweites Gebot gewertet.
- [x] iPhone/iPad: die App meldet ihre Töne als „Umgebungs-Sound“ (`navigator.audioSession.type = 'ambient'`, iOS 16.4+) – sie sollen WhatsApp-Anrufe, Musik usw. nicht mehr pausieren und sich damit mischen. Auch nach dem Mikrofon im Sprach-Studio wieder so.
- [ ] Auf dem iPhone mit WhatsApp-Anruf testen (Alp).

## v2.45.1 – Anhören im Studio repariert (Alp 12.12.)

- [x] ▶ bei eigenen (und fremden) Aufnahmen spielt wieder: war die Aufnahme noch nicht geladen (seit dem sparsamen Laden in v2.43 kommen sie nach und nach), passierte nichts. Jetzt wird sie beim Antippen sofort geholt („Aufnahme wird geladen …“) und dann abgespielt.

## v2.45.0 – Ratten-Stimmen (Alp 12.12.)

- [x] Sprach-Studio: Ratte bei den Tierlauten (eigenes Quieken, zufällig mit dem echten), „Ich nehm die Ratte!“ (wenn jemand die Ratte nimmt) und „Rattenkönig!“ (zur Rattenkönig-Show) unter Ereignisse.
- [x] Leere oder kaputte Aufnahme im Studio: nur noch „bitte nochmal“, kein zusätzlicher Fehlerbericht mehr.

## v2.44.0 – Tagesbonus (Alp 12.12., Variante B)

- [x] Beim ersten Öffnen am Tag gibt es Dublonen – steigend mit der Serie: Tag 1: 30 · 2: 40 · 3: 50 · 4: 60 · 5: 70 · 6: 80 · 7: 100, danach wieder von vorn. Einen Tag ausgelassen → wieder Tag 1.
- [x] Steht im Tages-Fenster über der Gratis-Truhe (mit den 7 Tagen); Auszahlung nur serverseitig (`shop_daily_bonus`, SQL `supabase/v2.44-tagesbonus.sql`).

## v2.43.0 – Sprach-Studio Plus: am Stück, Namen, Siegerspruch, Bewerten, sparsames Laden (Alp 12.12.)

- [x] **Sparsam laden (Alp: „das Spiel darf nicht beeinträchtigt werden“):** Aufnahmen bleiben als kleine 16-Bit-Daten im Speicher (eigener WAV-Leser statt 48-kHz-Umrechnung, bis zu 3× weniger Speicher), höchstens 2 Downloads gleichzeitig mit kleiner Pause, wichtige Sätze zuerst, Gebote über 300 erst bei Bedarf (die nächsten werden beim Bieten vorgeladen). Einmal geladen, bleibt alles im Handy-Cache. Neue Aufnahmen in 16 kHz (~30 % kleiner).
- [x] **Am Stück durchsprechen:** Knopf im Studio – Satz groß, aufnehmen, Stopp → gespeichert und weiter; „↺ nochmal“ für den letzten, „Überspringen“.
- [x] **Namensschild:** solange eine eigene Stimme läuft, steht oben kurz „🎙️ Nico“.
- [x] **Stimmen am Tisch zuerst:** es sprechen vor allem die, die gerade mitspielen.
- [x] **Namen einsprechen:** neue Gruppe „📛 Namen“ (alle, die schon mitgespielt haben) + „… gegen …“ und „… wird gepfändet!“ – Ansagen wie „Alp … gegen … Nico!“ bei Kuhhandel und Duell.
- [x] **Siegerspruch:** jeder nimmt seinen eigenen Jubel auf – kommt nur, wenn genau er gewinnt.
- [x] **Bewerten:** 👍/👎 bei Aufnahmen der anderen; mehr 👎 als 👍 → kommt nur noch selten. SQL `supabase/v2.43-stimmen-bewerten.sql` (Tabelle `voice_votes`).

## v2.42.0 – Mehrere Aufnahmen pro Satz (Alp 12.12.)

- [x] Sprach-Studio: bis zu 3 eigene Aufnahmen pro Satz („＋ Noch eine“), jede einzeln anhören, neu aufnehmen oder löschen. Nicht bei Zahlen und Countdown.
- [x] Im Spiel wird erst gelost, wer spricht (jeder gleich oft, der normale Ton lost mit), dann welche seiner Aufnahmen.
- [x] SQL `supabase/v2.42-mehrere-aufnahmen.sql`: Spalte `take` (1–3) in `voice_clips`, bisherige Aufnahmen = Aufnahme 1.

## v2.41.0 – Sprüche mit euren Stimmen (Alp 12.12.)

- [x] Sprach-Studio: neue Gruppe „💬 Sprüche“ ganz oben – alle Sprüche aus dem 💬-Fenster, auch eigene und gekaufte.
- [x] Schickt jemand einen Spruch, kommt zum Plopp eine eurer Aufnahmen (zufällig wer). Bei „Ehrliches/Unehrliches Angebot“ lost der alte Ton mit.
- [x] Lautstärke über „Eure Stimmen“ in Ton & Sounds.

## v2.40.0 – 💬-Fenster einhändig, Sprüche sortieren, Ruhmeshalle nach Spielart (Alp 12.12.)

- [x] 💬-Fenster (Sprüche, Aktionen, Waffe, Emojis, Karten): Reiter jetzt senkrecht links, alles auf einen Blick ohne Scrollen (Alp: Variante C).
- [x] Sprüche → Aufräumen: mit ◀ ▶ verschieben und selbst anordnen (pro Gerät), ✕ blendet weiter aus.
- [x] Ruhmeshalle: Spielart wählen – Alle, Klassisch, Turbo, Börse, Zu zweit. Ältere Partien ohne gespeicherte Spielart zählen nur unter „Alle“ (zu zweit: unter „Zu zweit“).

## v2.39.0 – Ton & Sounds selbst einstellen (Alp 12.12., Variante B)

- [x] Neues Fenster „🔊 Ton & Sounds“ (im Spiel ☰ → Ton & Sounds, auf der Startseite in den Einstellungen): jede Gruppe einzeln **aus / leise / laut** – Eure Stimmen, Tierlaute, Spielgeräusche, Jingles, Reaktionen, Attacken, Ticken & Buzzer.
- [x] Dazu Ton gesamt, Musik und Vibration an einer Stelle; Antippen spielt gleich eine Hörprobe. Gilt pro Gerät.
- [x] Stimmen aus → statt eurer Aufnahme kommt der normale Ton (z. B. echter Tierlaut).
- [x] Zufall mit dem normalen Ton (Alp): Wo es vorher schon einen Ton gab (Tierlaut, Verkauft, Passen, Gebot …), lost der normale Ton als eigener „Sprecher“ mit – z. B. Nico, Alp oder der echte Esel, je ein Drittel. Nimmt Bennett auch auf, dann aus vieren.

## v2.38.1 – Tierlaute, Menü, weniger Lärm (Alp 12.12.)

- [x] Kein Ton mehr, wenn man dran ist (nur noch Vibration) und kein Trommelwirbel mehr – „zu anstrengend“.
- [x] Zu zweit: beim Aufteilen kommen jetzt auch die Tierlaute (eure eigenen, sonst die echten).
- [x] Fehler behoben: Das Menü im Spiel ging von selbst zu, sobald die anderen etwas machten.
- [x] Nach einem Telefonat (iPhone) kommt der Ton von selbst wieder, ohne dass man erst tippen muss. Während des Anrufs selbst schaltet iOS den Spielton stumm.
- [x] Gibt es für ein Tier Aufnahmen aus dem Sprach-Studio, kommt beim Aufdecken immer eine davon (zufällig wer) – der echte Tierlaut nur noch, wenn niemand eine aufgenommen hat.
- [x] Ausgelost wird nur unter schon geladenen Aufnahmen (vorher kam beim ersten Mal manchmal noch der alte Sound); fehlende werden sofort nachgeladen.

## v2.38.0 – Sprach-Studio: eure eigenen Stimmen im Spiel (Alp 12.12.)

- [x] Neu unter ⚙️ Einstellungen → 🎙️ Sprach-Studio: 139 Sätze (alle Gebote 10 … 1000 in Zehnern, Countdown, Passen, Verkauft, Kuhhandel, Ratte, Einspruch, Pfändung, Duell, Quartett, Zeig Batzen, Gewonnen, Loser, Auslachen, 4 Kampfschreie) selbst aufnehmen, anhören, neu aufnehmen oder löschen.
- [x] Aufnahmen werden automatisch gekürzt (Stille weg) und gleich laut gemacht; ~40 KB je Satz, gespeichert in Supabase (privater Speicher „stimmen“, Tabelle `voice_clips`, jeder darf nur seine eigenen ändern).
- [x] Im Spiel durchgemischt (Alp): jede Ansage von einem zufälligen Sprecher, möglichst nie zweimal derselbe hintereinander; jede Gebots-Summe ganz eingesprochen (Alp: nicht zusammensetzen), je höher das Gebot, desto lauter; über 1000 kommt der normale Ton.
- [x] Tierlaute selbst nachmachen (Alp): beim Aufdecken jedes zweite Mal (zufällig) eure Version statt des echten Tierlauts; „Überboten!“ hört, wer überboten wurde.
- [x] Raketen-Countdown bei der Spezialkarte: 10 → 1 gesprochen, nach 1–3 Zahlen übernimmt der Nächste.
- [x] Fehlt eine Aufnahme, kommt der bisherige Sound. Schalter „Stimmen im Spiel“ im Studio.

## v2.37.1 – Trommelwirbel und gekürzte Sounds hörbar, „Du bist dran“ später (Alp 12.12.)

- [x] Ursache Trommelwirbel stumm: Das Ende des Tons wurde vor dem Start geplant – der Browser warf einen Fehler, der Ton blieb still. Das traf auch die gekürzten Attacken-Sounds aus v2.36 (Strahlen, Atombombe, Knalle). Jetzt wird erst gestartet, dann das Ende geplant.
- [x] „Du bist dran“ kommt erst, wenn das Ergebnis davor ausgespielt ist (Geld und Tier angekommen), nicht mehr mittendrin.

## v2.37.0 – Neue Spiel-Sounds (Alps Auswahl 12.12.)

- [x] „Du bist dran“: neues Glöckchen.
- [x] Neu: Passen (leises Wusch), Kuhhandel und Duell gewonnen/verloren (nur die Beteiligten hören es), Alarm wenn dein Tier gepfändet wird, Glocke beim Einspruch, Piepsen wenn du die Ratte nimmst.
- [x] Spielende: Fanfare für den Sieger, „Loser!“ für den Letzten (statt Buh).
- [x] Shop: echte Sounds beim Schmieden (Amboss bei Erfolg, traurig bei Fehlschlag), Fanfare bei legendärem/mythischem Fund. Truhe knarzt wie bisher.
- [x] „Warte, warte, warte!“ bekommt ein Glöckchen dazu.
- [x] Trommelwirbel lauter, die Musik wird währenddessen leiser.

## v2.36.1 – Waffen-Reiter neu (Variante A), Schreie je Stufe (Alp 11.12.)

- [x] Waffen-Reiter (💬 → Waffe): Stufen stehen jetzt oben in einer Reihe, jede in der Farbe ihrer Attacke mit Symbol und Element (⚡ +1 Blitz, ❄️ +2 Eis …) – schneller wechseln; Waffen-Kacheln kleiner darunter.
- [x] Fläche: Der Schrei wird mit der Stufe größer – 0–2 heller Wut-Schrei, 3–5 Wut-Schrei, 6–8 tief, 9–10 Wut-Schrei mit Drachen-Brüllen.

## v2.36.0 – Neue Attacken-Sounds: Abschuss + Aufprall je Element (Alps Auswahl 11.12.)

- [x] Jedes Element hat jetzt einen Abschuss/Strahl-Sound und einen Aufprall-Sound (Alp hat alle aus Hörproben ausgesucht, alle CC0 von OpenGameArt/Freesound).
- [x] Gift: schleimiges Kriechen → Dicke Explosion · Eis: Eis-Zauber → Treffer → Knacken erst beim Einfrieren · Feuer: Fauchen → Puffen · Blitz/Plasma: Aufladen → Strom-Treffer · Laser-Summen bei +6/+8/+9/+10 · Supernova: Anschwellen → Atombombe.
- [x] Lücken gefüllt: Schwert-Schwung (Stufe 0), höheres Fauchen fürs blaue Feuer (+5), Erdbeben (+6), Aufladen (Spezial), Schritte (Nahkampf), Wut-Schrei (Fläche).
- [x] Alte Lieblinge bleiben: Gift-Sound bei der Seuche (+7), Eis-Sound beim Treffer, Blitz-Sound beim zweiten Treffer, Explosion ab +6, K.o.
- [x] Länge und Wiederholung: Strahl-Sound so lang wie der Strahl (nahtlos verlängert), große Knalle nur einmal pro Angriff und gekürzt (Atombombe 3,5 s), weitere Treffer kurz (0,7 s).
- [x] Steigerung: +1…+3 etwas leiser, ab +7 lauter; +8 klingt doppelt (zwei Strahlen); ab +8 rollt ein Nachbeben nach.

## v2.35.5 – Trommelwirbel bis zum Aufdecken, Hinweis verschwindet (Alp/Nico 11.12.)

- [x] Trommelwirbel (Alps Wahl A): läuft, solange die Karte verdeckt ist – ohne die alte 12-s-Grenze, bis sie sich umdreht.
- [x] Nico: Nach dem Öffnen und Schließen eines Raums blieb „Das Spiel wurde geschlossen.“ auf der Startseite stehen – verschwindet jetzt nach 3 s.

## v2.35.4 – Abdunkeln bis an den Bildschirmrand, kein Rechteck mehr (Alp 11.12.)

- [x] Ursache: Abdunkel-Ebenen waren nur so groß wie das Spielfeld, und das Spielfeld schnitt alles an seinem Rand ab. Auf Handys mit Notch-Rand und auf dem iPad ist der Bildschirm größer → in der Mitte dunkel, außen hell.
- [x] Betroffen und behoben: Kuhhandel-/Rattenhandel-Auftritt, große Auftritte (Geschenkt, Gleichstand, Bluff …), „Letzte Karte!“, roter „Überboten“-Rand, Schatten hinter Menüs/Auswahlfenstern, Sets-Fenster.
- [x] Das Spielfeld schneidet nichts mehr ab; der Abstand bis zum Bildschirmrand wird gemessen (`--ovl/--ovt/--ovr/--ovb` in `fitStage`).
- [x] Geprüft: alle Demo-Ansichten + ganze Partien mit Test-Spielern mit Notch-Rand automatisch auf Kanten am Spielfeldrand untersucht – nur noch die VS-Intros (gewollt, eigenes Bild).

## v2.35.3 – Alle restlichen Geräusche echt (Alp 11.12.)

- [x] 34 neue echte Sounds (von Alp ausgesucht, Freesound CC0, IDs in `js/voices.js`): Geld ziehen, Börsen-News, Duell-/Kuhhandel-Intro, Wow, Ticken, „Warte!“, kurzer Hammer, Glitzern, Abgelehnt, Kuhhandel-Gong, „Ehrlich?“, Buh, eigener Quartett-Jingle, Glocke, Letzte Karte, Anstupsen, Reaktion, Schnick-Schnack-Schnuck (Klatschen), Schritte, Lachen, Kuss, Puff, Feuerzeug, Karten schnippen, Papier knüllen, Ratte.
- [x] Der alte Kartenton ist aufgeteilt: Ratte/Spezialkarte/Aufteilen nutzen jetzt das Karten-Umdrehen, Börsen-News, Geld ziehen und Intros haben eigene Sounds.
- [x] Esel-Papierball und Torte haben eigene Sounds statt des Faust-Treffers.
- [x] Neu mit Sound: Spieler tritt dem Warteraum bei, Spielstart, Pfändung (Klopfen an der Tür), Shop-Truhe öffnen, Schmiede (Amboss).
- [x] „Zeig Batzen!“ und „Überboten“ bleiben wie gewählt beim alten Ton.

## v2.35.2 – Kein Rechteck mehr bei den Angriffen ab +6 (Alp 11.12.)

- [x] Ursache: das neue Randglühen (v2.35) war nur so groß wie der Bildschirm *in Spielfeld-Maßen* – auf Handys mit Notch-Rand ist das Spielfeld kleiner als der Bildschirm, dadurch zeichnete sich ein helleres Rechteck in der Mitte ab.
- [x] Jetzt 4000 px groß wie das Abdunkeln: das Glühen wird zum Rand hin stärker und läuft außerhalb des Spielfelds gleichmäßig weiter.
- [x] Geprüft: alle Angriffe (Nahkampf, Fernkampf, Spezial, Fläche) Stufe 0–10 mit Notch-Rand automatisch auf Kanten am Spielfeldrand untersucht – keine mehr.
## v2.35.1 – Eigener Sound fürs Aufdecken, Attacken-Sounds bei allen vier Angriffen (Alp 11.12.)

- [x] **Attacken**: Jede Waffenstufe hat ein Element (0 Treffer, 1 Blitz, 2 Eis, 3 Feuer, 4 Gift, 5 blaues Feuer, 6 Beben, 7 Seuche, 8 Plasma, 9 Hölle, 10 Supernova) – Nahkampf, Fernkampf, Spezial und Fläche klingen jetzt alle danach (Spezial und Fläche waren vorher stumm, Fernkampf/Nahkampf teils gemischt). Ab +6 zusätzlich großer Knall + K.o.-Schrei. `js/attacksfx.js`.
- [x] Spezialkarte: beim Buzzern kam alter und neuer Buzzer gleichzeitig – jetzt nur noch der neue.
- [x] Tierkarte aufdecken: echtes Karten-Umdrehen (Freesound 84322, CC0) statt des Rausch-Tons, der auch an 7 anderen Stellen kommt; bei teuren Tieren passend erst, wenn sich die Karte nach dem Wackeln dreht. Gepfändete Karten (drehen sich nicht) behalten den alten Ton.

## v2.35.0 – Angriffe steigern sich sichtbar von +1 bis +10 (Alp 11.12.)

- [x] Nur Zusätze – alle bisherigen Strahlen, Geschosse und Treffer bleiben. Neue Stufen-Schicht für Fernkampf, Nahkampf und Siegerehrung:
- [x] **Stufen-Stempel** „+1“ … „+10“ über dem Angreifer, in der Farbe der Stufe, wird mit jeder Stufe größer und heller.
- [x] **Funken** fliegen mit: so viele wie die Stufe (1 bis 10), werden größer.
- [x] **Druckwellen** am Ziel: 1 Ring (+1…+3), 2 (+4…+6), 3 (+7…+9), 4 (+10), jede Stufe weiter und dicker.
- [x] **Ab +6** glüht der Bildschirmrand in der Stufenfarbe, **ab +8** Nachbeben mit zwei großen Druckwellen.
- [x] Effekte aus (Aussehen) schaltet Funken, Ringe und Randglühen ab.
## v2.34.4 – Attacken-Sounds, Trommelwirbel vor dem Aufdecken, lautere Tiere (Alp 11.12.)

- [x] **Attacken** mit echten Sounds (von Alp ausgesucht, Freesound CC0): Treffer, Blitz, Eis, Feuer(ball), Retro-Laser, Gift-Splat, große Explosion, K.o.-Schrei – gilt für alle Waffen und Stufen mit diesem Effekt.
- [x] **Trommelwirbel**: läuft jetzt bei jeder Karte, solange sie verdeckt auf dem Stapel liegt und aufgedeckt werden kann, und hört auf, sobald sie sich beim Aufdecken umdreht (sofort, wenn stattdessen Kuhhandel o. Ä. kommt; höchstens 12 s). Kein Trommelwirbel mehr nach dem Aufdecken („Nur noch 5 Karten“ klingelt stattdessen).
- [x] **Tierlaute lauter als die Musik**: Tiere etwas lauter, Musik etwas leiser und kurz gedämpft, solange ein Tier ruft.

## v2.34.3 – Musik auch auf dem Startbildschirm (Alp 11.12.)

- [x] Die ruhige Hintergrundmusik läuft jetzt auch auf Startbildschirm und im Warteraum (nach dem ersten Tippen); am Tisch geht es wie gehabt mit ruhig ↔ Beat weiter.
- [x] ⚙️ Einstellungen → „🎵 Musik: aus/leise/mittel“ (dieselbe Einstellung wie im Spiel-Menü).

## v2.34.2 – Trommelwirbel und „Sold!“ richtig getimt, neue Sounds fürs Bieten und den Buzzer (Alp 11.12.)

- [x] Bieten: Pokerchips statt Piepton (Freesound 540368). Spezialkarte: echter Gameshow-Buzzer, sobald jemand im Countdown buzzert – beim eigenen Drücken sofort (Freesound 259290).
- [x] Trommelwirbel hört auf, sobald sich die Karte umdreht und das Tier sichtbar wird (teure Tiere, letzte Karte); beim Kuhhandel nur solange das KUHHANDEL-Bild steht, beim Finale bis zur Fanfare. Zwei Trommelwirbel laufen nie mehr übereinander (Wertung Zeile für Zeile).
- [x] „Sold!“ kommt nur noch bei einem echten Verkauf (Versteigerung oder Spezialkarte mit Bezahlung). Beim „Wer zahlt?“-Moment, bei Pfändung, Duell-Intro und wenn der Auktionator ein Tier umsonst bekommt, klopft wieder der kurze Hammer.

## v2.34.1 – Siegerehrung-Attacke wieder sicher, +9 Höllenlaser (Alp 11.12.)

- [x] Ursache: Die Waffe samt Stufe der Mitspieler wurde bis v2.30 nur einmal pro Sitzung geladen – wer danach geuppt oder die Stufe gewechselt hatte, stand bei den anderen mit alter/ohne Stufe da → bei der Siegerehrung keine Attacke (die letzten Partien liefen noch auf v2.28).
- [x] Seit v2.31 wird frisch geladen; jetzt zusätzlich: zum Spielende immer neu laden (ohne 20-s-Sperre) und die eigene Ausrüstung erst verschicken, wenn der eigene Shop geladen ist (vorher konnte kurz „nichts an“ rausgehen und die Waffe beim anderen löschen).
- [x] **+9 Höllenlaser** (Fernkampf und Siegerehrung): weißglühender Laser-Kern mitten im Höllen-Flammenstrahl, zwei Explosionen, „HÖLLENLASER!“ (statt drei Feuerbällen).

## v2.34.0 – Echte Geräusche und Hintergrundmusik (Alp 11.12.)

- [x] **Echte Tiergeräusche** für alle 10 Tiere beim Aufdecken (vorher nur Kuh, Esel, Hahn als erzeugte Töne): Muh, Iah, Kikeriki, Grunzen, Wuff, Miau, Mäh, Meck, Schnattern, Wiehern.
- [x] Echte Sounds für Zuschlag (Hammer), Münzen, Ka-ching, „Du bist dran“, Quartett/Sieg (Fanfare) und Trommelwirbel. Alle anderen Geräusche bleiben erzeugt.
- [x] Geräusche werden beim ersten Tippen vorgeladen (~350 KB) und über den AudioContext abgespielt – ohne Verzögerung und mit dem 🔊-Lautstärke-Knopf (auch iPhone). Fehlt eine Datei, kommt der alte Platzhalter-Ton.
- [x] **🎵 Hintergrundmusik wie bei Balatro** (Menü → „🎵 Musik: aus/leise/mittel“, Standard leise, pro Gerät): pro Partie ein ruhiger und ein Beat-Loop (je 3 zur Auswahl, ausgelost); bei Kuhhandel, Duell, Spezialkarte, Einspruch und Versteigerung von Schwein/Kuh/Pferd wird zum Beat übergeblendet. Nur am Tisch, pausiert, wenn die App im Hintergrund ist. `js/music.js`, Dateien in `music/`.
- [x] Quellen: alles von freesound.org mit Lizenz CC0 (frei, ohne Namensnennung); Freesound-IDs stehen in `js/voices.js` und `js/music.js`.

## v2.33.2 – +10 mit schwarzen Flammen (Alp 11.12.)

- [x] +10-Aura: Die harten schwarzen Zacken sind weg – stattdessen lodern **schwarze Flammen mit violettem Rand** eng an der Waffe (jede Waffe bleibt erkennbar), 12 Bilder statt 8 für weicheres Lodern.
- [x] Die Flammen **blitzen kräftig auf** (kurzes helles Zucken), die weißen Blitze kommen öfter und heller.
- [x] **Mythische Waffen: Lava statt Farbkreisel** – in der Waffe steigen glühende Blasen (gold → orange → magenta) in dunklem Violett auf, mischen sich und verglühen; warmes Glühen pulsiert. Laser-Klingen (auch die zweite Hand) werden selbst zur Lava.
- [x] Angriffe: **+5 Fernkampf als blauer Flammenwerfer** (Kegel wird zum Ziel breiter, lodernde Ränder, Glut), Siegerehrung +5/+9 ebenso; Nahkampf **+5 blauer Feuerball, +9 Höllen-Feuerball** statt Laser-Strich.
- [x] **+8 Plasma: zwei Strahlen nebeneinander, beide mit grünen Gegenfarben-Blitzen.**
- [x] Aura-Bildstreifen: jedes Einzelbild für sich beschnitten (hohe Flammen bluten nicht mehr ins Nachbarbild).

## v2.33.1 – Waffen in Bewegung (Alp 11.12.)

- [x] Figuren schwingen etwa alle 11 s kurz ihre Waffe aus dem Handgelenk (Zweihand: beide Waffen leicht versetzt).
- [x] Roter Laser-Stab (Doppel-Lichtschwert): hin und her schwingen, dann zweimal um die eigene Mitte wirbeln (alle 13 s).
- [x] Schmiede, Ergebnis nach dem Uppen: Waffe groß links im Lichtkegel (schwebt leicht), rechts schmal Ergebnis, **beide Tränke** (🧪 klein + ⚗️ groß – an/aus oder kaufen) und „Nochmal“.
- [x] Jubel, Siegerehrung und Quartett-Show behalten ihren eigenen Schwung; am Tisch gilt weiter „Set-Effekte: ruhig“ (dann bewegt sich nur deine Figur) und der Ruhe-Modus in Auktionen.

## v2.33.0 – Börsen-Chaos: Duell (Alp 11.12.)

- [x] Neue Handkarte **✊ Duell** (Börsen-Chaos, Standard 1×, im Warteraum 0–3): statt deines Zuges forderst du einen Mitspieler um ein Tier heraus, das ihr beide habt (wie beim Kuhhandel; 2 gegen 2 → um 2).
- [x] **Best-of-3 Schnick-Schnack-Schnuck**: 10 s je Runde (sonst Zufallswahl), Gleichstand zählt nicht, jede Runde mit Hände-Show; nach 7 Runden entscheidet, wer vorne liegt (sonst Los).
- [x] Der Sieger bekommt die eingesetzten Tiere des anderen – ohne Geld.
- [x] **🛡️ Einspruch** blockt ein Duell: der Herausgeforderte wird gefragt (10 s), beide Karten sind dann weg.
- [x] Test-Spieler spielen Duelle mit; 100 Zufallspartien enden weiterhin sauber.

## v2.32.1 – Ruhmeshalle ⓘ, Schnick-Schnack-Schnuck-Tipps (Alp 11.12.)

- [x] Ruhmeshalle: ⓘ rechts neben dem Zeitraum erklärt je Liste, was zählt (Siege, Quote, Rekord, Handel, Demütiger, Pechvogel, Waffen, Buch).
- [x] Schnick-Schnack-Schnuck (Start und Spezialkarte): Ein zweiter, schneller Tipp wurde bisher gemerkt und bei Gleichstand automatisch in der **nächsten** Runde gewählt. Jetzt zählt ein Tipp nur für die Runde, in der er gedrückt wurde.
- [x] Ruhe-Modus (v2.31) gilt nicht, solange ein Angriff läuft – getroffene Figuren reagieren immer voll.

## v2.32.0 – Leistungsanzeige, stabile Tests, CSS aufgeräumt (Alp 10./11.12.)

- [x] **📊 Leistungsanzeige** (nur Admins, Menü → „📊 Leistung“, bleibt gespeichert): Bilder pro Sekunde, Ruckler (>0,1 s), Zeichenzeit Ø/max, Server-Antwort für den eigenen Zug Ø/max (+ wie oft jemand schneller war), Verzögerung der Züge der anderen. „📤“ speichert die Werte als Bericht (`error_reports`, „Leistung: …“). `js/perfhud.js`, `?perf=1` für Tests.
- [x] Wackel-Tests behoben: „Haben schon“ mit 4 Einträgen kleiner (ragte in den linken Platz), Kasse bei 10 Karten flacher (ragte auf deine Tiere), „Zeig Batzen“ wird kleiner, wenn es dein Geld berühren würde (`fitBatzen`).
- [x] CSS aufgeräumt: Regeln für Klassen, die es im Code nicht mehr gibt, entfernt – `style.css` 615 → 588 KB (255 Regeln), `shop.css` 88 → 71 KB (199 Regeln). Geprüft: alle 68 Ansichten × 2 Größen mit angehaltener Uhr vorher/nachher verglichen (Position, Größe, Farbe, Sichtbarkeit) – keine Unterschiede.

## v2.31.0 – Flüssiger spielen, richtige Waffen (Alp 10.12.)

- [x] Tisch: Bei einem neuen Spielstand wird nicht mehr alles abgerissen und neu aufgebaut – Gleiches bleibt stehen, nur Geändertes wird angepasst (`renderStage`/`patchNode`/`patchKids`). Gemessen (CPU ×4 gedrosselt, 60 echte Spielstände): Zeichnen Ø 198 → 130 ms, längster Hänger 470 → 268 ms.
- [x] Effekte vorspulen: alle Animationen auf einmal abfragen statt Element für Element (war bei vielen Effekten der größte Brocken).
- [x] Tischgröße wird nur neu berechnet, wenn sich der Bildschirm ändert.
- [x] Eigener Zug erscheint sofort (vorher erst nach der Antwort vom Server); war jemand schneller, kommt der echte Stand und der Zug wird darauf neu versucht.
- [x] Versteigerung, Spezialkarte, Kuhhandel, Ratte, Aufteilen, Einspruch, Bezahlen: Deko-Animationen der Figuren (Atmen, Wolken, Fliegen, Aura) stehen kurz still – im Test 31 % → 12 % Rechenzeit für Animationen.
- [x] Waffen der Mitspieler: werden beim Betreten des Tisches und beim Spielstart frisch geladen; eigene Ausrüstung geht nach dem Verbinden, wenn jemand dazukommt, und nach jeder Änderung (auch im Warteraum) an alle.
- [x] Messhilfe `window.__khPerf` (wie oft/wie lange gezeichnet wird).

## v2.30.0 – Stufe beim Verschmelzen übertragen (Alp 10.12.)

- [x] Waffen verschmelzen (Zufall, 📜 Rezept, Laser-Paare): Die höchste +Stufe der verbrauchten Waffen geht mit −1 auf das neue Teil über (2× Donnerhammer +10 → Kosmos-Hammer +9). Hast du das neue Teil schon, bleibt die höhere Stufe.
- [x] Übrig gebliebene Exemplare behalten ihre Stufe.
- [x] Im Ergebnis-Fenster steht „+N übernommen“.
- [x] Kleidung bleibt wie gehabt: nur Teile vom selben Platz (Hut mit Hut, Hose mit Hose).
- [x] SQL `supabase/v2.30-plus-uebertragen.sql` (`shop_combine`, `shop_combine2`).

## v2.29.1 – Schmiede-Knöpfe, keine Geister-Umrisse (Alp 10.12.)

- [x] Schmiede: „Uppen“ und „Verschmelzen“ als zwei große Knöpfe, „Zerbrochen“ klein darunter (Variante B).
- [x] Schmiede: Die blauen/gelben Umrisse links, rechts und unter der Waffe sind weg (der Aura-Bildstreifen zeigte alle Einzelbilder auf einmal – bei „Danach“ und im „Geuppt!“-Fenster).
- [x] „Doppelte einschmelzen“ wird nicht mehr abgeschnitten (zweizeilig).
- [x] Zwei Blaue (Rückhand): Griff wieder vorne in der Hand, Klinge hinter dem Körper.

## v2.29.0 – Börsen-Chaos: Kapitalmaßnahme (Alp 10.12.)

- [x] 📊 Aus der Kapitalerhöhung wird die **Kapitalmaßnahme** – erst beim Aufdecken wird ausgelost:
  - 35 % **Kapitalerhöhung**: das Tier bekommt eine weitere Karte im Stapel, fürs Quartett braucht man alle.
  - 35 % **Aktienrückkauf**: eine Karte des Tiers verschwindet aus dem Stapel, fürs Quartett reicht eine weniger (z. B. 3).
  - 15 % **Rattenplage**: eine weitere Ratte kommt in den Stapel (5 Ratten).
  - 15 % **Kammerjäger**: eine Ratte verschwindet aus dem Stapel (3 Ratten).
- [x] 🚫 **Keine Sofort-Revanche** (nur bei leerem Stapel): Wer einen Kuhhandel verloren hat, darf im nächsten eigenen Zug nicht direkt denselben Spieler um dasselbe Tier zurückfordern – so endet das Spiel auch bei ungerader Kartenzahl (5 Pferde, 3 Schafe …) sicher.
- [x] Rattenkönig wird, wer alle Ratten im Spiel hat. Rattenhandel: haben beide gleich viele Ratten, geht es um alle (wie bisher 2 gegen 2), sonst um eine.
- [x] Rückkauf und Kammerjäger nehmen nur Karten aus dem Stapel, nie von einem Spieler.

## v2.28.0 – Börsen-News selbst zusammenstellen (Alp 10.12.)

- [x] 📰 Im Warteraum (Börsen-Chaos) unter „Start-Hand“: „News · 15“ öffnet eine Liste – für jede Börsen-News 0 bis 3 Karten wählbar (wie beim Geld im Stapel), „↺ Standard“ setzt alles zurück.
- [x] Mehrere Kapitalerhöhungen möglich: dasselbe Tier kann dann auch 6 oder 7 Karten fürs Quartett brauchen.

## v2.27.0 – Sicherer bieten, klarere Schmiede (Alp 10.12.)

- [x] Bieten: Nach einem fremden Gebot sind deine Gebotsknöpfe 0,6 s gesperrt (grau) und blinken mit dem neuen Preis – kein ungewolltes „110 statt +10“ mehr.
- [x] Bieten: Endpreis groß auf jedem Knopf, „+10“ gut lesbar, etwas mehr Abstand zwischen den Knöpfen.
- [x] Bieten: Die letzten Gebote stehen über den Knöpfen („Lea 120 ← Du 100“) in Spielerfarben.
- [x] Schmiede: Erfolgschance als großer Ring, Kosten daneben.
- [x] Schmiede: Vorschau „Danach“ zeigt die nächste Stufe neben deiner Waffe (geheime Stufen als „?“).
- [x] Schmiede: Nach dem Uppen direkt „Nochmal“ – mit Trank an/aus oder Trank kaufen im selben Fenster; Animation lässt sich wie bisher wegtippen.

## v2.26.0 – Börsen-Chaos: Kapitalerhöhung (Alp 10.12.)

- [x] 🏦 Neue Börsen-News „Kapitalerhöhung“: Ein ausgelostes Tier bekommt eine 5. Karte, die in den Stapel gemischt wird. Das „Quartett“ dieses Tiers braucht dann **alle 5** Karten.
- [x] Der Kurszettel zeigt das Tier als „5er“; Wertung, Pfändungsschutz, Rattenkönig, Aufträge und Spielende rechnen mit der neuen Anzahl.

## v2.25.1 – Knöpfe auf deiner Seite auch bei Ratte und Kuhhandel (Alp 10.12.)

- [x] Rattenrunde: Mit „Geld nehmen tauschen“ liegt „Ratte nehmen“ auf deiner Knopfseite, „Verdeckt legen“ in der Mitte.
- [x] Kuhhandel antworten: „Gegenangebot“ und „Annehmen“ stehen jetzt auf deiner Knopfseite (folgen links/rechts; mit Tausch-Schalter steht „Annehmen“ oben).

## v2.25.0 – Schmiede 2.0 + Einspruch auf Nachfrage (Alp 10.12.)

- [x] ♻️ Verwerten entfällt – dafür hat jedes Doppelte beim Verschmelzen ein Ziel.
- [x] 👕 Kleidung verschmelzen: gleicher Platz + gleiche Seltenheit – Gewöhnlich/Selten 2 Teile, Episch/Legendär 3 Teile → zufälliges Teil eine Stufe höher.
- [x] 🌌 Neue mythische Kleidung (nur aus 3 legendären Teilen): Kosmos-Krone, Sternenmantel, Kometenstiefel.
- [x] ⚔️ Zwei-Laser: 2 gleiche epische → ein legendärer Zwei-Laser; 2 gleiche legendäre → neuer mythischer Galaxie-Doppellaser.
- [x] 🌌 Doppelte mythische Waffe → sicher +1 Stufe (kein Bruch, höchstens +10).
- [x] 🛡️ Einspruch: Wirst du gepfändet, fragt das Spiel, ob du ihn für dieses Tier einsetzt (10 s, sonst kein Einspruch). Die feste Schwelle vorab entfällt.

## v2.24.1 – Buzzer: wer zuerst drückt, zählt (Alp 10.12.)

- [x] Spezialkarte: Sobald jemand gebuzzert hat, kann niemand mehr nachdrücken (vorher ging das bei gleicher Zahl noch und führte zu Schnick-Schnack-Schnuck). Wer zu spät kommt, sieht „Zu spät – … war schneller“.

## v2.24.0 – +10 als Krönung, Eissturm & Neongift, neue Regeln, Statistik je Spielart (Alp 10.12.)

- [x] 💥 Spezial +10: riesiger Kosmos-Laser, gigantische Explosion, danach bleibt ein schwarzes Loch – Sterne bleiben näher an der Mitte.
- [x] 🌋 Fläche +10: Laser auf alle Gegner, gigantische Explosionen, schwarzes Loch in der Tischmitte (Supernova bleibt).
- [x] 🌨️ Eissturm (Fläche +2): echter Sturm, der einmal über die ganze Karte zieht (statt Strahl).
- [x] ☠️ Seuchensturm (Fläche +7): Neongift regnet über die ganze Karte, mit leuchtenden Pfützen.
- [x] Große Effekte werden nicht mehr an den Tischrand geschoben/abgeschnitten.
- [x] 🙈 Neue Einstellung im Warteraum: „Kuhhandel-Differenz geheim“ – Unbeteiligte sehen nicht, wie viel effektiv bezahlt wurde.
- [x] ⚖️ Pfändung: Der Besitzer darf sein Tier zum Höchstgebot zurückkaufen (zahlt dem Höchstbietenden) – wie das Vorkaufsrecht.
- [x] 📊 Statistik je Spielart umschaltbar (Alle, Klassisch, Turbo, Börsen-Chaos, Zu zweit).
- [x] ⚔️ Waffen-Vitrine zeigt nur noch die Top 3.

## v2.23.0 – Fehler-Paket: Angriffe bei allen sichtbar, Einsatz bestätigen, Schmiede (Alp 10.12.)

- [x] Angriffe mit Waffen wie „Zwei Blaue“ (Name mit Bindestrich/Ziffer) kamen bei den Mitspielern nicht an – jetzt sehen alle jede Attacke.
- [x] Echtgeld-Einsatz: „Dabei?“ reagiert zuverlässig (auch wenn der Warteraum gerade neu zeichnet), dazu ein großer Knopf „💶 Ich bin dabei“ unten; scheitert das Speichern, gibt es eine Meldung.
- [x] Vollbild: kein dunkles Rechteck mehr links/rechts bei Angriffen.
- [x] Schmiede: Schwert + Schild (und andere Zweihand-Waffen) zeigen beim Uppen/Verwerten beide Teile.
- [x] Verschmelzen ohne Rezept: Liste bleibt sichtbar, man kann ein anderes Teil wählen (vorher riesige Knöpfe).
- [x] Sammelbuch: Antippen zeigt das Teil an der Figur, man bleibt im Buch an derselben Stelle; ruhigeres Scrollen.

## v2.22.2 – Vollbild-Effekte, Weiterspielen bei K.o. (Alp 05.12.)

- [x] Angriffs-Effekte (Abdunkeln, Blitze, Explosionen, Schriftzüge) gehen jetzt bis an den Bildschirmrand – kein helles Rechteck mehr außen herum, nichts wird am Tischrand abgeschnitten.
- [x] K.o.: Angreifer und Getroffener sind direkt nach dem Treffer wieder am Platz (der Getroffene liegt dort) – eigene Figur, 💬 und alles andere sind sofort wieder antippbar, das Spiel läuft normal weiter.
- [x] Figuren kamen manchmal erst Sekunden zu spät an ihren Platz zurück (fehlendes Neuzeichnen) – behoben.
- [x] Zwei Blaue (Rückhand): auch der Griff sitzt jetzt hinter dem Körper.

## v2.22.1 – Zwei Blaue wirklich hinter dem Rücken (Alp 05.12.)

- [x] Vor der Hand ist nur noch der Griff zu sehen – die Klinge verschwindet direkt dahinter hinter dem Körper (vorher lag ein Stück Klinge über Brust/Mantel und sah aus wie normal vorne gehalten).

## v2.22.0 – Jeder Angriff hat seinen eigenen Stil (Alp 05.12.)

- [x] ⚔️ Nahkampf behält die bisherigen geheimen Treffer (Gift, Plasma, Höllenfeuer, Kosmos).
- [x] 🎯 Fernkampf ab +7 neu: Giftpfeil-Salve, Plasma-Kanone (dicker Strahl), Feuerball-Hagel, Kometenhagel aus dem Nachthimmel.
- [x] 💥 Spezial: +7 Atompilz, +8 Plasma-Bombe (Kugel wächst und platzt), +10 Urknall (Farbringe und Sterne) – Höllentor bei +9 bleibt.
- [x] 🌋 Fläche: +7 Säureregen, +8 Kettenblitz von Spieler zu Spieler, +9 Lavaregen, +10 Supernova in der Tischmitte – Blizzard (Eis) bleibt.
- [x] Explosionen haben die Farbe der Stufe (Eis blau-weiß, Gift grün, Plasma pink, Kosmos violett).
- [x] Kamehameha-Strahlen bei Gift, Plasma und Kosmos: dickerer Strahl, scharfe Blitze in der Gegenfarbe laufen am Strahl entlang und schießen ab und zu heraus (auch Kettenblitz/Säure bei Fläche).
- [x] Zwei Blaue (Rückhand): Klingen fast gerade nach oben hinter dem Rücken, leicht nach außen – Griff und Klingenansatz in der Hand, dann verschwindet die Klinge hinter Schulter und Rücken; +10-Zacken folgen den Klingen.

## v2.21.0 – Schmiede: mehrere Rezepte, Doppel-Laser, Zweihand erschmieden (Alp Go 04.12.)

- [x] Schmiede → Verschmelzen: tippt man eine Waffe an, stehen rechts ALLE Rezepte für sie (✓ = genug da) – eins wählen, schmieden.
- [x] Laser kombinieren: 2× Blau → zwei blaue im Rückhandgriff, 2× Rot → roter Laser-Stab, 2× Grün/Lila/Gold → zwei gleiche, zwei verschiedene Farben → in jeder Hand einer (15 neue Laser, nur aus der Schmiede).
- [x] Zweihand erschmieden: 4× Katana → Zwillingsklingen, 4× Kristallschwert → Schwert & Schild, 4× Gurken-Säbel → Schattendolche, 2× Drachenaxt → Zwillingsäxte, 2× Sense → Dreschflegel & Schild.
- [x] Vorschaubilder von Zweihand-Waffen zeigen beide Teile.
- [x] SQL `supabase/v2.21-rezepte.sql` (`kh_recipes`, `shop_combine2`).

## v2.20.0 – Flächenschaden, Zweihand-Feinschliff (Alp 04.12.)

- [x] Neues Emote 🌋 Flächenschaden (einmalig 500 Dublonen): die Figur schreit, alles bebt dreimal immer stärker, dann ein Ring über den Tisch und Strahlen auf ALLE Mitspieler – jeder explodiert und fliegt; Art nach Waffenstufe (Feuer, Gift, Blitz, Kosmos …). Bei Eis erst ein Blizzard, dann Eis-Kometen auf jeden.
- [x] Zweihand-Waffen: kein blaues Flackern/Strich mehr unter Schild und Waffe (Leuchteffekt wurde abgeschnitten, Bodenfunken entfernt).
- [x] +10 am Schild: schwarze Zacken rundum am Schild statt nur an der Waffe.
- [x] SQL `supabase/v2.20-flaechenschaden.sql`.

## v2.19.5 – Spezialattacke: Feuer auf der Figur, ganz dunkel, kein K.o.-Warten (Alp 04.12.)

- [x] Flammen, Explosionen und Eis sitzen jetzt auf der getroffenen Figur (wurden bei Plätzen oben nach unten geschoben).
- [x] Beim Aufladen wird der ganze Bildschirm dunkel, auch die Ränder neben dem Spielfeld.
- [x] Während ein Gegner K.o. ist, läuft das Spiel weiter – die Uhr steht nur bis kurz nach dem Einschlag.

## v2.19.4 – Angriffs-Karten (Alp: Variante B, 04.12.)

- [x] 💬 → Aktionen: Angriffe (Verprügeln, Nahkampf, Fernkampf, Spezial) als große Karten im Rahmen der Farbe deiner Waffenstufe, Spezial pulsiert; darunter die Spaß-Aktionen.
- [x] Countdown direkt auf der Karte: Leiste leert sich bis zum nächsten Angriff, Sekunden oben rechts.

## v2.19.3 – Spezialattacke gewaltiger, ohne Kosten pro Einsatz (Alp 04.12.)

- [x] Spezialattacke kostet nur noch einmalig 400 Dublonen (etwas mehr als Fernkampf), kein Abzug mehr pro Einsatz.
- [x] Alle Spezialattacken überarbeitet: Einschläge 1,7× so groß, Blitz über das ganze Feld, Druckwelle mit drei Ringen, glühender Krater, Gesteinsbrocken; Feuer/Höllenfeuer brennen auch am Einschlagsort (Flammenwand), Eis mit Eiszapfen-Kranz, Donner mit 9 Blitzen, Gift mit Giftwolke.
- [x] Keine Fehlschläge mehr.
- [x] Jeder Waffen-Treffer (Nahkampf, Fernkampf, Spezial) explodiert jetzt – je Stufe größer –, dazu kräftigeres Beben und Vibration (Android; das iPhone erlaubt Webseiten kein Vibrieren).
- [x] Fix: Während eine Figur unterwegs ist (Verprügeln, Angriffe …), bleibt ihr Platz jetzt sicher leer – keine zweite stehende Figur mehr.
- [x] SQL `supabase/v2.19.3-spezial-preis.sql`.

## v2.19.2 – Zweihand-Waffen (Alp „Merge go“ #144, 04.12.)

- [x] 5 neue legendäre Zweihand-Waffen in der Truhe: Schwert & Schild, Zwillingsklingen, Zwillingsäxte, Schattendolche, Dreschflegel & Schild – die Figur hält in jeder Hand ein Teil, beide leuchten mit der Stufe.
- [x] 2 neue mythische (nur Schmiede, 2× dasselbe legendäre): Drachenschwert & Schild (aus Schwert & Schild, Dreschflegel & Schild, Zwillingsäxten) und Sternenklingen (aus Zwillingsklingen, Schattendolchen).
- [x] SQL `supabase/v2.19.2-kiste-zweihand.sql`.

## v2.19.1 – Ruhmeshalle: neue Listen, Monat/Allzeit, Waffen-Vitrine (Alp 04.12.)

- [x] Ruhmeshalle-Reiter und Figuren reagieren beim ersten Tippen (vorher manchmal erst beim zweiten – das Fenster wurde genau beim Tippen neu gezeichnet).
- [x] Neue Listen: 🐄 Handel (meiste gewonnene Kuhhandel), 💥 Demütiger (meiste Spezialattacken), 🌧️ Pechvogel (am öftesten Letzter, zum Lachen).
- [x] Schalter „Allzeit / Diesen Monat“ – auch Neue haben jeden Monat eine Chance.
- [x] Spielerkarte: ⚔️ Waffen-Vitrine mit allen Waffen des Spielers und ihrer Stufe.
- [x] SQL `supabase/v2.19.1-halle.sql` (`shop_spezial_log`, `shop_hall2`, `shop_vitrine`).

## v2.19.0 – Spezialattacke, Beben, Stufe im Spiel wechseln (Alp 04.12.)

- [x] Neues Emote 💥 Spezialattacke (600 Dublonen): die Figur lädt sich auf und leuchtet in der Farbe ihrer Waffenstufe, über dem Kopf erscheint der Angriffsname – dann je Stufe ein übertriebener Angriff (Sprung mit Eis/Feuer/Donner/Höllentor, Anschleichen mit Giftstich, Blitz-Sprint/Wirbel, Schweben mit Plasma/Kosmos).
- [x] Spezialattacke kostet bei jedem Einsatz 10 Dublonen („die Demütigung ist es wert“) – Tisch wird beim Aufladen dunkel, Angriffsname als großes Banner, Zeitlupe beim Einschlag, der Getroffene wird durch die Luft geschleudert und schwört Rache; ab und zu geht's nach hinten los (PUFF!).
- [x] Kuhhandel für effektiv höchstens 50 gewonnen → der Gewinner (mit Waffe) demütigt den Verlierer automatisch mit seiner Spezialattacke – gratis („SCHNÄPPCHEN!“).
- [x] Siegerehrung: keine zweite Waffe mehr – der Sieger schwingt seine eigene, der Strahl kommt aus ihr.
- [x] Beim Einschlag bebt das ganze Spielfeld – je höher die Stufe, desto stärker; ab +8 zusätzlich ein heller Blitz.
- [x] Im Spiel unter 💬 → ⚔️ Waffe: Stufe wählen (Aus, +1 …) – bestimmt Leuchteffekt und Angriff.
- [x] SQL `supabase/v2.19-spezialattacke.sql` (Preisliste + `shop_pay_spezial`).

## v2.18.5 – Mystische Truhe, Waffe im Spiel wechseln (Alp 04.12.)

- [x] Aus Kuh-Kiste und Waffen-Kiste wird eine 🔮 Mystische Truhe (60 Dublonen): 6 % Glückstrank (vorher 30 %), 1 % großer Trank, 8 % Dublonen, sonst ein Gegenstand (55/30/12/3 %), fast jeder zweite eine Waffe. Garantie Episch/Legendär bleibt. Neues Aussehen mit leuchtenden Runen.
- [x] Im Spiel: eigene Figur antippen → „⚔️ Waffe“ → Waffe wechseln, alle sehen es sofort.
- [x] Spieler-Profil + Statistik zusammen: links die Figur mit ihrer ausgerüsteten, leuchtenden Waffe, rechts die wichtigsten Zahlen.
- [x] SQL `supabase/v2.18.5-truhe.sql`.

## v2.18.4 – Siegerehrung mit echtem Treffer, gerades Laserschwert (Alp 04.12.)

- [x] Siegerehrung (~5 s): der Sieger holt mit seiner Waffe aus, schlägt zu, dann der Treffer – je nach Stufe Eisblock, angezündet und verkohlt (gezeichnete Flammen statt Emoji), schwindelig, giftgrün, unter Strom, K.o. oder vom Kosmos-Strudel verschluckt.
- [x] Neu in den Kisten: Laser-Säbel Rot und Grün (Episch), Lila und Gold (Legendär). Rezepte: 4× Rot → Lila, 4× Grün → Gold. SQL `supabase/v2.18.4-kiste-laser.sql`.
- [x] Laser-Säbel: gerade, saubere Laserklinge mit weißem Kern – kein Wabern mehr, auch nicht mit Plus-Stufe.
- [x] Mythische Waffen: die Waffe bleibt im Regenbogen, ihre Plus-Effekte +1 … +9 leuchten in den gewohnten Farben – nur Mythisch +10 blinkt komplett bunt.
- [x] Fair: Während eines Angriffs (Waffe, Prügel, Aktionen) stehen alle Spieluhren still – Versteigerung, Aufteilen, Spezialkarte, Kuhhandel-Uhr, Startrunde. Oben erscheint kurz „⏸ Uhr steht“. Höchstens 6 s am Stück, je Spieler höchstens alle 15 s.
- [x] Schmiede: feste 📜 Rezepte ab Episch – 4× dieselbe epische Waffe → eine bestimmte legendäre (z. B. 4× Katana → Flammenschwert), 2× dieselbe legendäre → eine bestimmte mythische (z. B. 2× Donnerhammer → Kosmos-Hammer). Gewöhnlich/Selten wie bisher. SQL `supabase/v2.18.4-rezepte.sql`.
- [x] Waffen-Effekte (Funken, Frost, Glut …) hängen jetzt an der Waffe selbst und bewegen sich bei jedem Schwung mit.
- [x] Nahkampf: die eigene Figur verschwindet unten links zuverlässig, solange sie unterwegs ist.

## v2.18.3 – Krone, Ruhmeshallen-Reiter, Verschenken sicher, Uppen zuerst (Alp 04.12.)

- [x] Ruhmeshalle: Platz 1 trägt eine gezeichnete goldene Krone mit Perlen, Edelsteinen und Glanz – sitzt auf dem Kopf.
- [x] Ruhmeshalle: die Reiter reagieren zuverlässig (vorher fingen die Podest-Figuren den Tipp ab und öffneten die Statistik).
- [x] Ausrüstung: „🎁 Verschenken“ steht rechts außen, weit weg von der Effekt-Leiste, und fragt „wirklich an … schenken?“.
- [x] Ausrüstung: bei einer Waffe heißt der Hauptknopf jetzt „⚒️ Uppen +…“, Verschmelzen ist ein kleiner Knopf daneben.

## v2.18.2 – Waffen-Angriffe gehen wieder, Tier-Sets überlappen nicht mehr (Alp 04.12.)

- [x] Nah- und Fernkampf-Angriff funktionieren wieder (ein Kommentar hatte eine Code-Zeile verschluckt).
- [x] Viele Tier-Sets bei Mitspielern oben: höchstens 6 pro Reihe, dann zweite Reihe – nichts läuft mehr ineinander. Seitlich bleiben die Sets gleich groß.

## v2.18.1 – Waffen-Stufen wachsen sichtbar, höchste Stufe noch präziser (Alp 04.12.)

- [x] Jede Plus-Stufe ist jetzt sichtbar etwas größer als die davor (vorher wirkten +6, +8 und +9 kleiner als die Stufe darunter).
- [x] Höchste Stufe: die schwarzen Dornen wachsen auf beiden Seiten direkt aus der Waffe und pulsieren nach außen, die schwarze Wolke liegt enger an.

## v2.18.0 – Ruhmeshalle und neue Spieler-Profile am Tisch (Alp 04.12., Variante A)

- [x] Profile am Tisch: die Figur steht außen neben dem Rahmen (links sitzende links, rechts sitzende rechts), der Rahmen umschließt Namen und alle Tier-Sets – nichts überdeckt sich mehr. Sets überall gleich groß, 4 pro Reihe.
- [x] Neu: 🏛️ Ruhmeshalle statt Bestenliste – Reiter Siege, Quote, Rekord, Waffen +, Sammelbuch; die Top 3 stehen als ganze Figuren auf dem Podest, darunter die Liste. Antippen öffnet die Statistik des Spielers.
- [x] SQL `supabase/v2.18-ruhmeshalle.sql` (`shop_hall`, nur lesen).

## v2.17.1 – +10 sieht böse aus (Alp 04.12.)

- [x] +10: harte schwarze Kante mit lila Rand statt weichem Gekritzel, dazu schwarze Klingen, die entlang der Waffe herausbrechen und flackern.

## v2.17.0 – Großer Glückstrank, Waffen-Kiste angepasst, Stufen-Leiste passt (Alp 04.12.)

- [x] Neu: ⚗️ Großer Glückstrank (150 Dublonen, selten auch in Kisten): +40 % Erfolg und die Waffe fällt bei Fehlschlag nie zurück und zerbricht nie. Mit kleinem Trank stapelbar.
- [x] Kuh-Kiste: 2 % großer Trank.
- [x] Waffen-Kiste kostet 120: 10 % Legendär, 1 % Mythisch, 3 % großer Trank; spätestens jede 15. Kiste legendär.
- [x] Schmiede: die Stufen-Leiste (+1 … +10) passt wieder komplett auf den Bildschirm.
- [x] SQL `supabase/v2.17-grosser-trank.sql`.

## v2.16.1 – Mythisch-Farbverlauf auf dem iPhone, Reiter „Zerbrochen“ (Alp 04.12.)

- [x] Mythische Waffen zeigen den Farbverlauf jetzt überall (jede Waffe hat ihren eigenen Verlauf – Safari griff vorher auf einen versteckten zu).
- [x] Schmiede: „🔧 Zerbrochen“ ist ein eigener Reiter neben „Verwerten“ (mit Preisliste).

## v2.16.0 – Kuh-Kiste lohnt sich, Waffen-Kiste, Wracks reparieren, Doppelte einschmelzen (Alp 04.12.)

- [x] Kuh-Kiste (40): 20 % ein Glückstrank, 10 % zwei Glückstränke, 10 % 30–80 Dublonen, 1 % legendäre Waffe, sonst ein Gegenstand wie bisher (Garantie Episch/Legendär bleibt).
- [x] Neu: ⚔️ Waffen-Kiste (80) – nur Waffen ab Episch (23 % Legendär, 1 % Mythisch).
- [x] Zerbrochene Waffen bleiben als Wrack und lassen sich in der Schmiede reparieren (20 / 40 / 80 / 150 / 300 Dublonen) – danach wieder +0.
- [x] Doppelte Waffe einschmelzen: ein Exemplar weg, die Waffe sicher +1 (bis +3).
- [x] SQL `supabase/v2.16-kiste-neu.sql`.

## v2.15.0 – Flüssige Waffen-Effekte, +9/+10 heben sich am Tisch ab (Alp 04.12.)

- [x] Waffen-Auren werden einmal vorgerechnet und dann nur noch abgespielt – gleiches Aussehen, aber flüssig (Schmiede +10: vorher ca. 19, jetzt 60 Bilder pro Sekunde).
- [x] +9 Höllenfeuer: brennender Rahmen ums Profil am Tisch. +10 Kosmos: Farbband-Rahmen, schimmernder Name, Leuchten unter der eigenen Figur.

## v2.14.4 – Sense hängt nicht mehr übers Gesicht (Alp 04.12.)

- [x] Goldene Sense: Stiel zeigt wieder nach außen, nur die Klinge zeigt nach rechts – nichts verdeckt mehr das Gesicht.

## v2.14.3 – Blitze direkt an der Waffe (Alp 04.12.)

- [x] Kleine Blitze (+6 lila, +7 grün, +10 weiß-lila) zucken jetzt direkt an der Waffe statt daneben. +10 hat jetzt auch Blitze.
- [x] +10: das kreisende Dreieck ist weg. +9: die wandernden roten Striche sind weg.

## v2.14.2 – Schmiede fragt nach: „Sicher ohne Trank uppen?“ (Alp 04.12.)

- [x] Ab +3 fragt die Schmiede vor dem Uppen ohne Glückstrank nach (mit Chance und Bruchgefahr) – „Ja, ohne Trank“, „Lieber mit Trank“ / „Trank kaufen“ oder „Abbrechen“.

## v2.14.1 – Tippen ohne Doppelklick, Schnick-Schnack-Schnuck als Aktion (Alp 04.12.)

- [x] 💬-Fenster und alle Knöpfe am Tisch reagieren schon beim Loslassen des Fingers – kein zweites Tippen mehr nötig.
- [x] Schnick-Schnack-Schnuck ploppt nicht mehr nach 20 s auf. Man startet es unter 💬 → Aktionen gegen einen Mitspieler, der antwortet (oder „Keine Lust“).

## v2.14.0 – Geheime Stufen, neue Waffen-Looks, Nahkampf/Fernkampf (Alp 04.12.)

- [x] Geheime Waffen-Stufen +7 bis +10 (nirgends angekündigt): +7 Giftgrün-Laser, +8 Plasma, +9 Höllenfeuer, +10 Kosmos. Kosten, Chance und Bruchgefahr wie bei +6. Die Schmiede zeigt ab +6 nur „+?“; im Laufband steht „hat eine geheime Stufe erreicht“.
- [x] Jede geheime Stufe hat eigene Angriffe (Nahkampf und Fernkampf, mit K.O.) und eine eigene Siegerehrung (+10: Kosmos-Portal und „BIG BANG!“).
- [x] Emotes umbenannt: „Waffen-Schaden“ heißt jetzt Nahkampf-Angriff, „Waffen-Schaden +“ heißt Fernkampf-Angriff.
- [x] +5: enge, kräftige blaue Flammen statt Gekritzel. +6: statt weißer Funken ab und zu kleine lila Entladungen.
- [x] Mythisch: edler Farbverlauf Blau → Rot → Lila wandert durch die Waffe, dazu ab und zu ein Glanzstreifen.
- [x] Fix: Der in der Ausrüstung gewählte Waffen-Effekt bestimmt jetzt auch den Angriff (vorher immer die echte Stufe).
- [x] Fix: Schmiede – zwei Einstellungen (Duplikate verwerten) waren versehentlich nicht angelegt.
- [x] SQL `supabase/v2.14-geheime-stufen.sql` (Uppen bis +10, Admin-Stufe bis +10).

## v2.13.0 – Quartett-Show mit dir selbst, Siegerehrung mit Waffen-Effekt (Alp 04.12.)

- [x] Quartett-Show: Die Figur des Spielers spielt mit – je Tier eine eigene Szene: auf dem Schwein durch den Stall reiten (die anderen Schweine hinterher), Pferde-Derby mit Sprüngen, von den Kühen auf Händen getragen und hochgeworfen, Hahnen-Chor dirigieren, Gänse im Gleichschritt anführen, Katzen schmusen um ihn und krönen ihn, Stöckchen werfen und von den Hunden umgerannt werden, einschlafen während die Schafe über ihn springen, von den Ziegen auf den Gipfel geschubst (Fahne in seiner Farbe), von den Eseln in die Luft geworfen.
- [x] Siegerehrung: Der Sieger hebt seine getragene Waffe, je nach Stufe trifft es Platz 2 und 3 – +1 Blitz, +2 abwechselnd mit dem Eisstrahl eingefroren, +3 Feuerstrahl, +4 Lila-Laser (schwindelig), +5 blauer Laser mit Tornados, +6 zwei gewaltige Donner. Nur bei einem klaren Sieger (nicht bei Teams/Gleichstand); „Effekte aus“ blendet es aus.

## v2.12.1 – Feinschliff: +6 Schwarz-Gelb-Schwarz, Regenbogen A, echte Kuh-Arme, Ratte zwinkert selbst (Alp 04.12.)

- [x] +6-Waffe: innen schwarzer Rand, schmaleres Gelb, außen breiter schwarzer Blitzrand, dazu weiße Funken – weniger Gelb, klarer +6.
- [x] Mythisch: statt buntem Regenbogen wandert ein edles Farbband (Pink → Lila → Cyan) durch die Waffe (Alps Variante A).
- [x] Kuh reißt beim Aufdecken ihre eigenen gezeichneten Arme hoch (kein Emoji mehr), Pferd-Glitzer gezeichnet.
- [x] Ratte zwinkert mit ihrem eigenen Auge aus der Karte (Lid + Funkeln), Sprechblase links.
- [x] Waffen-Angriffe alle 5 Sekunden.

## v2.12.0 – Zielen mit der Waffe, Tier-Gags beim Aufdecken, besseres 💬-Fenster (Alp 04.12.)

- [x] Waffen-Schaden +: Die Figur hält ihre echte Waffe in der Hand und zielt auf den Gegner, ruft einen Spruch („Feuer frei!“, „Sag Tschüss!“ …), dann kommt der Strahl aus der Waffenspitze und hält 2–3 s.
- [x] Seltenheit wirkt stärker: grau klein, mythisch riesig (Strahl dicker und länger, größere Treffer) – bei beiden Waffen-Angriffen.
- [x] Waffen-Angriffe alle 20 Sekunden statt 1× pro Minute.
- [x] Jedes Tier macht beim Aufdecken kurz seinen Move direkt auf der Karte (kostet keine Zeit): Hahn kräht, Gans watschelt, Katze faucht mit Kratzern, Hund wedelt, Schaf plustert sich, Ziege stupst, Schwein grunzt, Kuh jubelt mit beiden Armen, Pferd mit Zahnpasta-Grinsen. Esel behält seinen Bonus-Auftritt.
- [x] Ratte: flitzt einmal quer über den Tisch statt zu jedem zu laufen und zwinkert danach aus der Karte („Psst… viel Glück!“).
- [x] 💬-Fenster: startet immer mit Sprüchen, Reiter Sprüche → Aktionen → Emojis → Karten, größere Knöpfe (vor allem die Spielerwahl).
- [x] Gegner-Profil: egal wo man draufdrückt, es öffnet sich sein Tier-Fenster.
- [x] Effekte über Plätzen ganz oben rutschen nach unten statt abgeschnitten zu werden.

## v2.11.0 – „Waffen-Schaden +“ (Fernkampf) und schönere +5-Flammen (Alp 04.12.)

- [x] Shop → Emotes: „🎯 Waffen-Schaden +“ für 300 Dublonen. Deine Figur bleibt am Platz, lädt die Waffe auf und schießt einen durchgehenden Strahl quer über den Tisch: +0 Bumerang · +1 Blitzstrahl · +2 Froststrahl · +3 Flammenwerfer · +4 Lila-Dauerlaser · +5 blauer Riesenlaser mit Tornados · +6 Donnerstrahl mit Blitzhagel und 10 s K.O. Länger und stärker als „Waffen-Schaden“, gleiche Abklingzeit (1× pro Minute), eigene Töne.
- [x] +5-Waffe: die drei Flammen oben an der Spitze sind weg – dafür züngelt die blaue Aura selbst wie Feuer, mit aufsteigender blauer Glut. Gleich flüssig wie vorher (gemessen).
- [x] Plätze ganz oben: Blitze, Tornados und Flammen der Waffen-Angriffe werden nicht mehr am oberen Rand abgeschnitten.
- [x] SQL `supabase/v2.11-waffenschaden-plus.sql` (Preis 300, K.o.-Meldung im Laufband auch für das neue Emote).

## v2.10.0 – Neues Emote „Waffen-Schaden“ (Alp 04.12.)

- [x] Shop → Emotes: „⚔️ Waffen-Schaden“ für 200 Dublonen. Angriff mit deiner getragenen Waffe, je nach Stufe: +0 Wurf · +1 Blitz · +2 Eis (friert ein) · +3 Feuersturm · +4 Lila-Laser (verwirrt, kotzt) · +5 blaues Feuer mit Tornados · +6 Donnerblitze – heult und liegt 10 s K.O.
- [x] Seltenheit macht den Angriff größer. Nur Show (der Getroffene spielt normal weiter), 1× pro Minute, eigene Töne je Stufe.
- [x] +6-K.O. kommt ins Laufband („Alp hat Nico mit … +6 ausgeknockt“, höchstens alle 3 Minuten).
- [x] SQL `supabase/v2.10-waffenschaden.sql` (Preis, K.o.-Meldung, Laufband mit Ziel).

## v2.9.6 – Uppen ab +3: auch mit Trank kann es eine Stufe runtergehen (Alp 04.12.)

- [x] Mit Glückstrank bricht weiterhin nichts. Ab +3 fällt die Waffe bei Fehlschlag aber mit 25 % eine Stufe (sonst bleibt sie). Hinweis in der Schmiede, im Tutorial und in „So verdienst du“.
- [x] SQL `supabase/v2.9.6-uppen-trank.sql`.
- [x] Mythische Gegenstände tragen einen Regenbogen-Farbverlauf. Rotes Glühen bei +6 wieder entfernt; +6 so groß wie +5, +4 etwas stärker.

## v2.9.5 – Seltenheit bestimmt die Wucht der Aura (Alp 04.12.)

- [x] Gleicher Effekt je Stufe, aber Größe, Wildheit und Tempo nach Seltenheit: Gewöhnlich klein und ruhig → Mythisch riesig. Ein graues +6 sieht nicht mehr aus wie ein mythisches +6. Keine zusätzlichen Effekte.

## v2.9.4 – +6 glüht rot, Waffen nicht mehr über dem Kopf, Podest sauber (Alp 04.12.)

- [x] +6: Die Waffe selbst glüht rot, darum Gold-Aura und schwarze Blitze – das Maximum.
- [x] Kein runder Bodenschein mehr unter der Waffe (+5/+6).
- [x] Sense gespiegelt (Klinge zeigt nach rechts), Donnerhammer und Drachenaxt etwas vom Gesicht weg; Flammen-Spitzen neu gemessen.
- [x] Siegerpodest: Figuren immer mittig auf ihrem Sockel, Rattenkönig nur noch als kleiner Hut.

## v2.9.3 – Schmiede-Vorschau, Reiter mit Namen (Alp 04.12.)

- [x] Schmiede: Stufen +1 … +6 unten antippen = Vorschau, wie die Waffe auf dieser Stufe aussieht (auch noch nicht erreichte). Nochmal tippen = zurück.
- [x] Shop: alle Reiter mit Namen (Ausrüstung, Kuh-Kiste, Schmiede, Laden) – auch auf dem iPhone.
- [x] Effekte-Schalter wieder nur unter 🎨 Aussehen („✨ Effekte“: Aus gilt überall).

## v2.9.2 – Jede Waffenstufe mit eigenem Charakter (Alp 03./04.12.)

- [x] +1: ab und zu springen Funken heraus. +2: Eiskristalle und Frost glitzern, Aura etwas breiter.
- [x] +3: brennt stärker (breitere, wildere Flammen-Aura + aufsteigende Glut).
- [x] +5: zusätzlich ein weiter hellblauer Außenschein – hebt sich klar ab.
- [x] +6: schwarze, zackige Blitz-Umrandung um die goldene Aura – +6 erkennt man sofort.
- [x] Leistung: Rechenfläche der Auren verkleinert (gemessen +1–+4 ~60, +5/+6 ~38 Bilder/s).
- [x] Ausrüstung: Effekt-Stufen (Aus, +1 … +6) stehen immer da und lassen sich direkt durchtippen – kein Aufklappen mehr.

## v2.9.1 – Knallige Waffen-Auren zurück, Stufe für Stufe stärker – auch auf dem iPhone (Alp 03.12.)

- [x] +1 bis +3 waren auf dem iPhone unsichtbar (Safari kann den CSS-Schein in Grafiken nicht) – jetzt Leuchtrand, der überall funktioniert.
- [x] Die bewegten, knalligen Auren sind zurück – aber gestaffelt: +1 schmal und ruhig, jede Stufe breiter und wilder, ab +3 mit heißem Kern.
- [x] +5: blaue Flammen sitzen an der Spitze der Waffe (für jede Waffe gemessen) + Bodenlicht. +6 golden mit aufsteigenden Funken statt Kreisen/Strahlen; +4 funkelt statt Kreisbahn; Abzeichen +6 golden.
- [x] Gemessen: +1–+3 60 Bilder/s, +5/+6 ~44 (vorher 39). Wem es ruckelt: „✨ Effekte aus“ in der Ausrüstung.
- [x] Schalter „✨ Effekte“ sitzt jetzt oben in der Kopfleiste (überdeckt die Figur nicht mehr).
- [x] 5 statt 3 Outfit-Plätze (SQL `supabase/v2.9.1-outfits5.sql`).

## v2.9.0 – Waffen-Leuchten Stufe für Stufe, flüssig; Effekte-Schalter (Alp 03.12.)

- [x] Leuchten nach Variante C: +1 bis +3 ruhiger Schein in der Stufenfarbe, ab +4 Aura, +5 Bodenlicht und blaue Flammen, +6 helle Aura mit drehenden Lichtstrahlen – jede Stufe sichtbar stärker.
- [x] Flüssig: kein bewegtes Rauschen und keine animierten Filter mehr (gemessen 60 Bilder/s bei +1 und +6, vorher 44 und 39).
- [x] Schalter „✨ Effekte an/aus“ oben in der Ausrüstung – schaltet überall Aura, Partikel und Set-Effekte ab (Stufenfarbe bleibt).
- [x] Platz „Figur“ in der Ausrüstung gestrichen. Profilbild und Grundtier wählst du im Profil (Reiter „🖼️ Profilbild“); das runde Profilbild bleibt so, auch wenn du einen Helm trägst.

## v2.8.0 – Tutorial mit Börsen-Berta (Alp 03.12.)

- [x] Beim nächsten Öffnen erklärt Börsen-Berta in 8 Pergament-Karten: Dublonen verdienen, Kuh-Kiste, Schmiede und +6, Glückstrank, Prestige, Bestenliste/Statistik. (Kein Spielregel-Teil.)
- [x] Einmal je Konto und Gerät; jederzeit wieder unter ⚙️ Einstellungen → „Tutorial: Wie werde ich der Beste?“.
- [x] Dublonen aller Spieler einmal auf 0 gesetzt (Start der neuen Wirtschaft, Sicherung in `shop_wallets_backup_v27`, SQL `supabase/v2.7.1-dublonen-reset.sql`).

## v2.7.0 – Neue Wirtschaft: nur noch Dublonen + Glückstränke (Alp 03.12.)

- [x] Essenz ist weg – Uppen kostet nur noch Dublonen (10 / 20 / 40 / 60 / 100 / 150 je Versuch).
- [x] Uppen-Chancen 90 / 65 / 50 / 40 / 25 / 15 %; ohne Trank Bruchgefahr erst ab +3 (10 / 20 / 30 / 50 %).
- [x] 🧪 Glückstrank: +20 % und bei Fehlschlag bleibt die Stufe sicher. Kostet 40 Dublonen.
- [x] Mehr Dublonen je Partie: Mitspielen +10, je Quartett +5 (bis +25), Platz 2 +10 (ab 3 Spielern), Sieg +25 und 1 Glückstrank, erste Partie des Tages +25.
- [x] Doppelte aus der Kiste geben 2 / 5 / 10 / 25 Dublonen, Verwerten 2 / 5 / 10 / 25 / 60 (+ Trank-Chance wie bisher).
- [x] ♻️ „Alle Doppelten verwerten“ mit Vorschau; Legendäre auf Wunsch doppelt behalten; Waffen mit +Stufe bleiben unberührt.
- [x] 7-Tage-Serie: 5 Kisten + 1 Glückstrank. Sammelbuch 50 %: zusätzlich 3 Glückstränke.
- [x] Willkommenspaket für neue Spieler: 100 Dublonen, 3 Kisten, 2 Glückstränke.
- [x] Kleidung hat keine +Stufe mehr (alte Werte entfernt). Hintergrund-Effekt nur noch mit vollständigem Set („Nur Effekt“ entfällt).
- [x] Siegerpodest zeigt alle Belohnungen inkl. Tagesbonus und Glückstrank. Shop oben nur noch 🪙 und 🧪.
- [x] SQL: `supabase/v2.7-wirtschaft.sql`.

## v2.6.5 – Querformat: nichts mehr abgeschnitten, schönerer Hinweis (Alp 03.12.)

- [x] Nach dem Drehen wird der Tisch mehrmals neu vermessen (iPhone meldet die neue Höhe verspätet) – kein abgeschnittener Rand unten mehr, kein Hin- und Herdrehen nötig.
- [x] Hochformat-Hinweis im Pergament-Look mit drehendem Handy und Tipp „Zum Home-Bildschirm“ für Vollbild.

## v2.6.4 – Sammelbuch im Taverne-Stil, Kisten-Serie in der Kiste (Alp 03.12.)

- [x] Sammelbuch (Ausrüstung → 📖): Belohnungen und alle Teile im Taverne-Stil, fehlende Teile dunkel mit 🔒.
- [x] Kuh-Kiste zeigt deine 🔥 Serie und wie viele Tage noch bis zu den 5 Bonus-Kisten.

## v2.6.3 – Kuhhandel-Ergebnis und Bezahlen sauber dargestellt (Alp 03.12.)

- [x] Kuhhandel-Ergebnis: Beim Tausch wechselt jetzt auch der Text („fordert heraus“/„Gegenangebot“ → „bekommt“); die Scheine verrutschen nicht mehr (vorher feste Pixel, auf dem iPad daneben).
- [x] „Effektiv bezahlt“ mittig.
- [x] Bezahlen mit vielen Scheinen (Spezialkarte bis 10): zwei saubere Reihen statt übereinander geschoben, ab 5 Scheinen nichts mehr verdeckt; Überschrift nicht mehr abgeschnitten.

## v2.6.2 – Pergament auch am Spieltisch (Alp 03.12.)

- [x] Menü ☰, 💬-Fenster (Emojis/Sprüche/Aktionen/Karten), Ergebnis-Fenster (Versteigerung, Kuhhandel, Spezialkarte), „Kann nicht zahlen“ und Geheimauftrag im Pergament-Look mit Goldkante.
- [x] Farbiger Rand bleibt, wo er etwas bedeutet (grün = gewonnen, rot = kann nicht zahlen). Das Spielfeld bleibt dein gewähltes Design.

## v2.6.1 – Pergament auch beim Anmelden, im Warteraum und am Spielende (Alp 03.12.)

- [x] Anmelden/Konto erstellen im Pergament-Rahmen, Reiter in Holz.
- [x] Warteraum: Einstellungen auf Pergament, Spielart-Wahl in Holz, Knöpfe und Spiel-Code in Holz und Gold.
- [x] Spielende: Siegerpodest, 4. Platz und Highlight-Karten auf Pergament, Knöpfe (Bericht, Rückblick, Start) in Holz.

## v2.6.0 – Pergament-Fenster + News-Laufband (Alp 03.12.)

- [x] Neue Design-Sprache „Pergament im Holzrahmen“ für alle Fenster der Startseite: Einstellungen, Aussehen, Bestenliste, Statistik, Kasse, Regeln, Profil, Was ist neu, Admin …
- [x] Leiste unten in Holz und Gold, **🎨 Aussehen** als eigener Knopf.
- [x] **News im Laufband** oben: Uppen auf +4/+5/+6, zerbrochene Waffen ab +4, geschmiedete mythische Waffen, Spielsieger mit Punkten (letzte 7 Tage).
- [x] SQL `supabase/v2.6-news.sql`.

## v2.5.1 – Taverne-Shop: nichts mehr verdeckt (Alp 03.12.)

- [x] Kopfzeile: Dublonen werden nicht mehr vom Laden-Reiter verdeckt (auf dem Handy zeigt nur der aktive Reiter Text).
- [x] Kuh-Kiste: Ergebnis passt komplett in die Mitte, „Nochmal · 40“ ist ganz zu sehen; „Schmiedestaub“ heißt jetzt Essenz.
- [x] Shop im Vollbild bis an den Rand (kein lila Rand mehr).
- [x] Schmiede: „Weiter“ nach dem Uppen reagiert wieder (ein Leuchten lag darüber), Waffe nur noch einmal zu sehen, Animation ruckelt weniger.
- [x] „Verstärken“ heißt jetzt **Uppen**.

## v2.5.0 – Neuer Shop „Taverne“ (Alp 03.12.)

- [x] Vier Bereiche: **Ausrüstung** (Figur antippen), **Kuh-Kiste** (Shop-Knopf), **Schmiede**, **Laden** – einheitlich im Taverne-Stil (Holz, Leder, Gold).
- [x] Ausrüstung: Figur groß links, Plätze Figur/Kopf/Brust/Beine/Waffe/Sets, Liste nach Seltenheit mit NEU-, ×N-, +N- und „trägt“-Schild; 📖 Sammelbuch als Knopf.
- [x] Leuchteffekt wählen (Aus/+1 … erreichte Stufe) – sehen auch die Mitspieler.
- [x] Schmiede mit drei Bereichen: Verstärken, Verschmelzen, Verwerten. Neue Chancen 75/55/50/40/25/15 %, Glückstrank +10 % und kein Bruch (fällt 1–3 Stufen), ohne Trank Bruchgefahr 5–50 % (Gegenstand weg). Kosten Dublonen + Essenz. Glut entfällt.
- [x] Schmiede-Animation mit Hammerschlägen, Funken, Ton und Vibration (Android; iPhone: Wackeln).
- [x] Verwerten: Teile → ✨ Essenz (1/2/5/15/40), mit Glück ein 🧪 Glückstrank.
- [x] Laden: Sets mit Anprobe an der eigenen Figur, Figuren, Designs, Sprüche, Emotes. **Angebot des Tages** direkt auf dem Set (−20/30/40 %).
- [x] Neue Kuh-Kiste (Kuhfell-Deckel, Hörner), Garantie-Anzeige, zuletzt gezogen.
- [x] SQL `supabase/v2.5-shop-taverne.sql`.

## v2.4.1 – Waffen-Leuchten überall (Alp 03.12.)

- [x] Fix: Deine Figur auf der Startseite und im Profil zeigt jetzt das Leuchten deiner Waffen-Stufe (vorher fehlten die Stufen).
- [x] SQL-Härtung `supabase/v2.4.1-haertung.sql` (Trigger-Funktion nicht per RPC aufrufbar).

## v2.4.0 – Admin-Bereich ausgebaut (Alp 02.12.)

- [x] **Spiel pausieren/fortsetzen** (Admin → Spiele): alle sehen „⏸ Pause“, Züge sind gesperrt, beim Fortsetzen werden alle Zeiten (Versteigerung, Uhren) um die Pausendauer verschoben.
- [x] **Spieler** mit allen Beständen (Dublonen, Staub, Tränke, Kisten, Serie, Teile, höchste Plus-Stufe); Schenken/Abziehen von Dublonen, Staub, Tränken und Kisten.
- [x] **Übersicht** (wer spielt, Partien, Fehler, Umlauf) und **Protokoll** aller Admin-Aktionen.
- [x] SQL `supabase/v2.4-admin.sql`.

## v2.3.5 – Waffen-Aura direkt an der Waffe (Alp 02.12., Vorbild 4Story)

- [x] Waffen-Stufen +1 … +6: Aura folgt dem Umriss der Waffe, zerrissene Kanten wie Blitze/Flammen/Frost, kräftiger Glühsaum; keine Blitz-Emojis mehr daneben.

## v2.3.4 – Shop: Start-Seite & Schmiede (Alp 02.12.)

- [x] Shop startet auf einer **Start-Seite** mit großen Kacheln (Kiste, Anziehen, Schmiede, Avatare, Sprüche, Designs) und deiner Figur.
- [x] Eigene **Schmiede-Ansicht**: Gegenstand groß, Stufen-Leiter +0 … +6, großer Verstärken-Knopf, Besitz zum Antippen.
- [x] Tisch-Menü: **✨ Set-Effekte an/aus** mit einem Tipp (Waffen-Stufen bleiben).

## v2.3.3 – Waffenstufen mit eigenem Effekt (Alp 02.12.)

- [x] Waffe leuchtet je Stufe: +1 Blitz, +2 Eis, +3 Lava, +4 Plasma, +5 blaues Feuer mit Blitzen, +6 schwarze Blitze und Funken, Leuchten wechselt durch alle Designs.
- [x] Plus-Abzeichen in den Farben der Stufen.
- [x] Glückstrank wird als 🧪 gezeigt.

## v2.3.2 – Leuchtende Waffe, ruhigere Effekte, Design bis zum Rand (Alp 02.12.)

- [x] Plus-Leuchten nur noch an der Waffe – Set-Effekte bleiben sichtbar.
- [x] Set-Effekte: Hintergrund-Kreise entfernt, insgesamt dezenter, Sakura/Münzen/Flamme ruhiger.
- [x] Bild-Designs (z. B. Abendweide) reichen bis zum Rand (iPad: kein Balken unten) und sind auch auf der Startseite sichtbar.

## v2.3.1 – Sitze & Schnee (Alp 02.12.)

- [x] Tisch: Spieler oben links sitzt jetzt auf gleicher Höhe wie oben rechts (Figur komplett im Bild).
- [x] Weihnachtsmann-Schnee: kleine runde Flocken, langsam (7 s), sanftes Schwanken, kein Drehen, dezenter.

## v2.3.0 – Schmiede: Verstärken +1 … +6 (Alp 02.12.)

- [x] ✨ **Schmiedestaub:** Doppelte aus der Kiste geben Staub statt Dublonen (grau 1, blau 2, lila 5, gold 15); jede Partie +1, Sieg +3.
- [x] ⚒️ **Verstärken** (Teil im Kleiderschrank antippen): +1 … +6, Kosten 2/3/5/8/12/20 Staub, Chance 100/90/75/55/40/25 %. Fehlschlag: bis +3 bleibt es, für +4/+5 eine Stufe zurück, für +6 zerbricht es auf +0 (der Gegenstand bleibt).
- [x] 🍀 **Glückstrank** (50 Dublonen): +20 % und beim Fehlschlag passiert nichts.
- [x] 🔥 **Schmiedeglut:** jeder Fehlschlag am selben Teil +5 % für den nächsten Versuch.
- [x] Leuchten je Stufe (weiß, grün, blau, lila, gold, Regenbogen) – die Figur leuchtet nach ihrem stärksten Teil, auch am Tisch; „+N“-Abzeichen im Kleiderschrank; Hammer-Animation, Zerbrechen mit Rissen.
- [x] Fix: Kuhhandel-Ergebnis-Fenster war in die Länge gezogen (Stil der Statistik-Balken überschrieb die Ergebnis-Zeile) – wieder korrekt.
- [x] SQL `supabase/v2.3-schmiede.sql` (`shop_enhance`, `shop_buy_luck`, `shop_staub_log`, Staub in `shop_open_box`/`shop_credit_game`, Plus in `shop_public_outfits`).

## v2.2.2 – Börsen-Chaos: offener Schein im Kuhhandel (Alp 01.12.)

- [x] Im Börsen-Chaos darf der Herausforderer beim Kuhhandel freiwillig **einen** Schein offen zeigen (Knopf „👁 Schein zeigen“, antippen = nächster Wert, dann aus). Alle sehen ihn golden umrandet, der Rest bleibt verdeckt.
- [x] Test in `test/engine.test.js`, Demo `?demo=traderespond&shown=1`.

## v2.2.1 – Kiste: Morgens-Erinnerung, 5 Bonus-Kisten, 5× öffnen (Alp 01.12.)

- [x] Erinnerung kommt morgens um 8:33 (Sommer 9:33): „☀️ Guten Morgen! Vergiss nicht, deine kostenlose Kuh-Kiste zu öffnen“.
- [x] 7 Tage am Stück → 5 Bonus-Kisten statt 1 (SQL `supabase/v2.2.1-kiste-bonus5.sql`).
- [x] „🎁 5× öffnen“ im Kiste-Reiter, sobald man mindestens 5 Gratis-Kisten hat; alle 5 Funde nebeneinander, der seltenste leuchtet.
- [x] Kiste-Fenster nennt keine Sets mehr, die man nicht bekommen kann (Goldene Kuh).

## v2.2.0 – Kuh-Kiste: Erinnerung, Serie, Pop-up (Alp 01.12.)

- [x] Täglich 18:03 (Winter) Push „Deine Gratis-Kuh-Kiste wartet!“ an alle mit Benachrichtigungen, die ihre Kiste heute noch nicht geöffnet haben (Worker-Zeitplan `3 17 * * *` → `kh_daily_push`).
- [x] Beim Öffnen der App einmal am Tag Fenster „Deine Gratis-Kiste ist bereit!“ mit „Jetzt öffnen“.
- [x] 🔥 Serie: jeden Tag Kiste öffnen zählt hoch, an jedem 7. Tag eine Bonus-Kiste (`shop_box_state.streak`, Trigger `kh_box_streak`).
- [x] „Nur noch 1 Teil zum …-Set“ im Fenster.
- [x] Benachrichtigungen standardmäßig an: beim ersten Tippen fragt das Handy einmal (iPhone nur als Home-Bildschirm-App); ausschalten wie bisher im Menü.
- [x] SQL `supabase/v2.2-kiste-push.sql`.

## v2.1.9 – Fenster ohne Flackern (Alp 30.11. 12:47)

- [x] Offene Fenster auf dem Tisch (Tier-Sets der Gegner, 💬, Einspruch, Pfändung samt Hintergrund) bleiben beim Neuzeichnen im Dokument stehen; nur Geändertes wird darin ausgetauscht (`renderStage` + `patchNode` in `js/game.js`). Vorher: 11× neu aufgebaut und 44 Animationen neu gestartet in 10 s → jetzt 0.
- [x] Menü und Geheimauftrag werden wie bisher umgesetzt (keine Einblend-Animation, Scrollposition bleibt).

## v2.1.8 – Tisch aufgeräumt (Alp 30.11. 11:56 „Alle“)

- [x] **Eigenes Geld:** Summe + „N Scheine“ fest links vom Geld-Fächer (zwischen Figur und Scheinen) statt rechts neben den Tieren, wo sie bei vielen Tieren verdeckt wurde. Linkshänder-Modus: rechts.
- [x] **Viele Scheine:** der Fächer wird nach dem Zeichnen nachgemessen und rückt zusammen, damit er nie unter „Karte aufdecken / Kuhhandel“ rutscht (beim Auswählen bleiben die Scheine einzeln antippbar).
- [x] **Gegner:** fast fertiges Quartett (3 von 4) orange statt gold; ⇄-Marke an Sets, um die du gerade handeln kannst; Name und Scheine-Anzahl etwas größer.
- [x] **iPad:** Gegner-Sets ~15–20 % größer, eigene Tiere und die Karte in der Mitte größer. iPhone: Karte in der Mitte etwas kleiner (mehr Luft).
- [x] Debug-Knopf: seit v2.1.5 dezent unten links (bestätigt).

## v2.1.7 – Gebotsgrenze nach „kann nicht zahlen“ (Alp 30.11. 00:32 „Go“)

- [x] **Regel:** Wer bei einer Versteigerung nicht zahlen kann, darf in dieser Versteigerung danach höchstens so viel bieten, wie er auf der Hand hat (Summe seiner offen gezeigten Scheine) – vorher altes Gebot − 10, das oft immer noch zu viel war. Kein zweites „kann nicht zahlen“ mehr durch denselben Spieler.
- [x] Knöpfe darüber sind gesperrt, am Platz steht „max. X“, im Fenster „darf jetzt höchstens X bieten (so viel, wie er hat)“. Regeln/README/CLAUDE.md angepasst.

## v2.1.6 – Rückblick ausgebaut (Alp 29.11. 23:25 „setze alles um“)

- [x] **Wichtige Momente** je Spiel (teuerster Kauf, größter Kuhhandel, Rattentopf, Pfändung, Spezialkarte) als Zeitleiste „früh / Mitte / spät“. Die Spiellogik merkt sich dafür nur die größten Momente je Art (`state.moments`).
- [x] **Endstand** je Spiel: alle Tiere (auch unvollständige), Spezialkarten, Geld am Ende.
- [x] **Duell-Bilanz:** Rivalen antippen → mehr Punkte, Siege, Ø Punkte, Kuhhandel gegeneinander (neu gezählt: `stats.vs`), deutlichstes/knappstes Spiel, gemeinsame Spiele.
- [x] **Form & Rekorde:** letzte 10 Plätze (antippbar), Trend, höchste Punktzahl, meiste Quartette, meistes Geld, Lieblings-Spielart, erfolgreichste Spielart, beste Tageszeit.
- [x] **Endbildschirm:** Knopf „🎲 Rückblick“ öffnet direkt dieses Spiel (wartet kurz, bis das Ergebnis gespeichert ist).
- [x] Fix: der Hinweis „Manche Werte … seit v1.8“ war unsichtbar und lag über den Rivalen (CSS-Klasse doppelt belegt).
- Kein SQL nötig: die neuen Werte stecken in `game_results.extras`; ältere Spiele zeigen sie nicht.

## v2.1.5 – Kopf im Spielerbild + Sprüche aufräumen (Alp 29.11. 21:24 / 21:25)

- [x] **Rundes Spielerbild = getragener Kopf** (Tisch, Startseite, Warteraum, Listen): trägt man einen Kisten-Kopf mit Tierkopf (z. B. Rennfahrer-Maus) oder den Kopf eines anderen Avatars, zeigt das Bild diesen Kopf (`headIdOf` in `js/shopavatars.js`, gleiche Logik wie die Ganzkörper-Figur).
- [x] **💬 → Sprüche → „✏️ Aufräumen“:** ✕ blendet einen Spruch aus, unten „Ausgeblendet“ holt ihn zurück. Gilt nur auf deinem Gerät, gekaufte Sprüche bleiben gekauft.
- [x] **Fix Baum-Runde** (Alp 21:54): „🌳 Alle“ im 💬 → Aktionen sprang sofort wieder auf den ersten Gegner zurück (seit v2.0.3), dadurch war die Baum-Runde nicht mehr auswählbar.
- [x] **Debug-Knöpfe (nur Admin/Test)** dezent unten links in der Ecke (🛠 + „⟳ Sicht“, halb durchsichtig) statt über dem Mitspieler oben links (Alp 21:52).

## v2.1.4 – Spielfeld-Designs + Spiel-Rückblick (Alp 29.11. 20:58 / 21:00)

- [x] **4 neue Bild-Spielfelder** (eigene SVG-Illustrationen unter `img/designs/`, abgedunkelt, damit alles lesbar bleibt): 🐄 Kuhfell 100, 🌾 Heuboden 120, 📈 Tierbörse 150, 🌅 Abendweide 200 Dublonen. Passende Kartenrücken und Farben je Design.
- [x] **Shop → neuer Reiter „🎨 Designs“:** Vorschau, Kaufen, „Benutzen“, aktives Spielfeld markiert; Kisten-Designs mit „Nur aus der Kuh-Kiste“. Nach dem Kauf wird das Design gleich angewendet. „Aussehen“ → gesperrtes Design öffnet direkt diesen Reiter.
- [x] **Statistik → Spiel-Rückblick:** Balken „Letzte Spiele“ und neue Liste „Alle Spiele“ (Datum, Platz, Spielart, Mitspieler, Quartette, Punkte) antippbar → Rangliste mit Quartetten, Highlights (Teuerster Kauf, Schnäppchen, Kuhhandel-König, Spezialkarten, Rattenfänger, Brieftasche, Bieter, Bluff, Glückspilz, Pechvogel), Vergleichstabelle, eigener Platz vs. Schnitt/Rekord, ‹ › zum vorigen/nächsten Spiel.
- [x] SQL `supabase/v2.1.4-designs.sql` (Design-Preise in `shop_buy`).

## v2.1.3 – Eindeutige Knöpfe (Alp 29.11. 18:32)

- [x] **Spezialkarte:** „💵 SCHEINE NEHMEN“ (du bekommst X Geldscheine, der andere das Tier) ↔ „TIER NEHMEN“ (mit Tierbild, du zahlst X Geldscheine) statt „Karten nehmen / Karte behalten“. Beide Knöpfe sind die ersten 0,9 s gesperrt (Ladebalken), damit man sich im Buzzer-Gedränge nicht vertippt. „Niemand hat gebuzzert“ → „Tier nehmen (gratis)“.
- [x] **Kuhhandel – mit wem?** Bei mehreren möglichen Gegnern wird niemand mehr vorgewählt: erst „Mit wem willst du handeln?“ (große Knöpfe mit Figur, Name und möglichen Tieren, oder Platz antippen). Auch beim Antippen eines eigenen Sets, wenn mehrere dieses Tier haben (vorher wurde einfach der erste genommen). Der gewählte Gegner leuchtet am Platz, der Knopf heißt „Angebot an NAME“.
- [x] **Stapel-Anzeige** hängt jetzt rechts am Banner in der Mitte (vorher oben rechts, teils unter einem Mitspieler).

## v2.1.2 – Shop übersichtlicher (Alp 29.11. 15:37)

- [x] **Sammelbuch in der Kuh-Kiste** (Knopf mit Fortschritt, „Belohnung bereit!“); Teil im Sammelbuch antippen → direkt anprobieren. Unter „Anziehen“ und das extra Raster in der Kiste entfallen.
- [x] **Avatare kompakter** (mehr auf einen Blick) + Filter „Alle / Noch nicht gekauft / Meine“.
- [x] **Sets in drei Gruppen:** Komplett · Angefangen · Noch offen, neue Sets mit „NEU“.
- [x] **Sprüche als kompakte Liste**, „Eigener Spruch“ nur noch eine Zeile.
- [x] Anziehen: statt grauem Knopf steht „✓ Trägst du“.
- [x] **Dublonen-Zähler antippen** → So verdienst du Dublonen (Partie +2, Quartett +5, Sieg +10, Gratis-Kiste, Sammelbuch, Doppelte).

## v2.1.1 – Shop-Preise geordnet (Alp 29.11. 15:01)

- [x] **Jedes Kisten-Set kaufbar** (Anziehen → Sets): bezahlt werden nur die fehlenden Teile – gewöhnlich 50, selten 100, episch 200, legendär 350 je Teil.
  Ganzes Set: Ritter/Bergziege 300, Samurai/Rennmaus 600, Astronaut 750, Pharao/DJ-Frosch 1050. Goldene Kuh bleibt Kisten-Trophäe, Weihnachtsmann nur im Dezember.
- [x] **Avatare neu bepreist:** selten 60, episch 90, Kult 120, legendär 150 (vorher 30–60). Wer schon gekauft hat, behält alles.
- [x] **Mehr gewöhnliche Kopf-/Brustteile:** Partyhut und Holzfäller-Hemd sind jetzt gewöhnlich (vorher selten).
- [x] Kiste (40, täglich gratis), Sprüche und Emotes unverändert.

## v2.1.0 – Neue Figuren, Fahrzeuge, letzte 5 Karten (Alp 29.11. 13:52)

- [x] **Drei neue Kisten-Sets** (Kopf + Brust + Beine, jedes Teil einzeln sichtbar und anziehbar):
  🏁 Rennfahrer-Maus (Helm mit Visier, Rennanzug mit Startnummer, Rennauto als Beine; Effekt Zielflagge + Reifenspuren, episch),
  🏔️ Ziege Bergsteigerin (Wollmütze, Kletterweste mit Seil, Bergschuhe; Effekt Schneeflocken + Gipfelkreuz, selten),
  🎧 Frosch-DJ (Kopfhörer, Hawaiihemd, Plateauschuhe; Effekt Equalizer + Noten, legendär).
- [x] **Set kaufen:** unter Anziehen → Sets fehlende Teile direkt kaufen – Bergziege 250, Rennmaus 400, DJ-Frosch 600 Dublonen (Server-Funktion `shop_buy_set`).
- [x] **Neue Fahrzeuge als Beine:** Bobbycar (selten), Einrad (gewöhnlich).
- [x] **„Nur noch 5 Karten!“** für alle, sobald der Stapel auf 5 fällt; danach springt die Stapel-Zahl bei jeder Karte sichtbar runter.
- [x] **Kuh-Kiste überspringen:** Antippen während des Wackelns oder der Enthüllung zeigt sofort das Ergebnis.

## v2.0.4 – Köpfe sind eigene Tiere (Alp 29.11. 12:15)

- [x] Start-Schnick-Schnack-Schnuck: spätestens nach 3 Gleichstand-Runden entscheidet das Los.
- [x] **Jeder Kisten-Kopf bringt sein eigenes Tier mit** (wie die Goldene Kuh): Heiligenschein = Papagei, Teufelshörner = Fuchs, Krone = Flamingo, Cowboyhut = Pferd, Kochmütze = Schwein, Taucherbrille = Schildkröte, Partyhut = Kuh, Wikingerhelm = Hund, Ritterhelm = Esel, Samurai-Helm = Pferd, Raumhelm = Uhu, Pharaonen-Haube = Katze, Weihnachtsmütze = Ratte. Keine Hühner mehr.

## v2.0.3 – Einspruch einstellbar, Mitspieler antippen = Tiere, weniger Hühner (Alp 29.11. 11:17–11:21)

- [x] **Einspruch einstellbar:** 🛡️-Handkarte antippen → „immer / ab 250 / ab 500 / ab 800“. Gepfändet wird ein billigeres Tier ganz normal, der Einspruch bleibt für teure Tiere (zählt der aktuelle Börsen-Kurs).
- [x] **Mitspieler antippen zeigt nur seine Tiere** (sofort, daneben tippen schließt). Alle Emojis, Sprüche und Aktionen laufen über deine eigene Figur – unter „Aktionen“ wählst du, gegen wen.
- [x] **Kuhhandel-VS:** Namen knallig gelb mit dunklem Rand (vorher weiß, ging unter).
- [x] **Shop-Vorschaubilder:** Teile werden auf wechselnden Tieren gezeigt (Uhu, Ratte, Schwein, Fuchs, Kuh, Esel, Papagei, Hund, Pferd, Katze, Flamingo, Schildkröte …) statt immer auf deiner Figur.

## v2.0.2 – Goldrausch raus, Stapel immer sichtbar (Alp 29.11. 11:13)

- [x] **Goldrausch entfernt** (goldene Aura/Blitze und Banner bei Siegesserien) – weniger Gewusel, Set-Effekte werden nicht mehr überdeckt.
- [x] **Stapel-Anzahl immer sichtbar:** Ist die Mitte belegt (Versteigerung, Spezialkarte, Kuhhandel …), steht oben „🂠 22 im Stapel“ (rot ab 5).

## v2.0.1 – Kuhhandel klarer, Geld oder Tier eindeutig (Alp 29.11. 03:16–03:35)

- [x] **Geld nehmen ↔ Tier behalten** (Auktionator, Spezialkarte): grün „💰 GELD NEHMEN · +130 · Pferd geht an Nico“ und orange „PFERD BEHALTEN · du zahlst 130“ – mit Tierbild, nichts mehr verwechselbar. Unter Aussehen tauschbar, wo „Geld nehmen“ steht.
- [x] **Kuhhandel:** deine Auslage (Handkarten mit Tier-Sets davor) bleibt genau wie sonst – keine eigene Leiste mehr; das Duell-Feld ist dafür kompakter.
- [x] **Kuhhandel-Auftritt:** Tier und Anzahl groß in der Mitte („1× HUND“).
- [x] **Kuhhandel-Ergebnis:** großes Urteil oben – 🏆 GEWONNEN (grün) / ❌ VERLOREN (rot) / 💰 VERKAUFT (blau) mit „effektiv bezahlt“ bzw. „du bekommst“.

## v2.0.0 – Wer fängt an?, Knöpfe links/rechts, größere Knöpfe, mehr Statistik (Alp 29.11. 02:44)

- [x] **Schnick-Schnack-Schnuck zu Spielbeginn** (immer, alle Spielarten): alle wählen gleichzeitig, 10 s Zeit (sonst automatisch), Gleichstand → nur die Gleichen nochmal; der Sieger fängt an.
- [x] **Knöpfe links oder rechts** (Aussehen → „Knöpfe am Tisch“): Bieten, Buzzer, Aufdecken, Kuhhandel auf deiner Lieblingsseite, deine Figur wechselt auf die andere – geprüft in allen Phasen ohne Überlappung.
- [x] **Größere Gebotsknöpfe**, auf dem iPad deutlich höher (mehr Platz).
- [x] **Schmiede auf dem iPhone:** kompakte Leiste, keine Filterzeile – mehr Platz zum Auswählen.
- [x] **Mehr Statistik:** Ø Kuhhandel-Differenz (pro gewonnenem Kuhhandel, wie oft für 0), wie oft unter Wert/umsonst bekommen, zu viel bezahlt (kein Wechselgeld), knapp verloren, Gebote.

## v1.9.2 – Spezialkarte ruhiger, Kartenzahl immer sichtbar (Alp 29.11. 02:09)

- [x] **Spezialkarte startet langsamer:** „Zeig Batzen!“ 3 → 4,5 s, „Achtung“ vor dem Countdown 2 → 3 s.
- [x] **Kiste: „Gleich anziehen“** zieht das Teil im Hintergrund an – du bleibst in der Kuh-Kiste und kannst weiter öffnen.
- [x] **Kartenzahl am Platz immer sichtbar:** Zustand (📣 versteigert, ⭐ Aufdecker, ⚡ Buzz, 🔨 Gebot, ✋ gepasst …) steht klein daneben statt an ihrer Stelle.

## v1.9.1 – Tempo, Knöpfe, Fenster (Alp 28.11. 23:27–23:34)

- [x] **Schneller:** Messung im gebremsten Browser zeigte: Nicht die Animationen, sondern CSS-Regeln mit `:has()` ließen bei jeder kleinen Änderung den ganzen Tisch neu berechnen. Ersetzt durch Klassen am Tisch → Stil-Berechnung etwa halbiert.
- [x] „Ruhig“-Modus wirkt jetzt wirklich: angehaltene Figuren wurden bei jedem Neuzeichnen versehentlich wieder gestartet.
- [x] **Debug:** Knöpfe „Sicht“/„Debug“ größer und neben ☰/i (nicht mehr am obersten Rand); Debug-Fenster schließt beim Danebentippen; Knöpfe wurden bei jedem Neuzeichnen doppelt angehängt (Tisch wurde voller und langsamer) – behoben.
- [x] **Fenster:** ✕ bleibt beim Scrollen sichtbar, ist größer; Fenster halten Abstand zum oberen Rand (iPhone: oben tippen holt sonst die Safari-Leiste). Menü, 💬, Sets und Auftrag schließen beim Tippen aufs Spielfeld.
- [x] **Bieten:** Nach deinem Gebot steht unter deiner Geldsumme ein gleich großes Kästchen mit dem Geld, das dir nach dem Bezahlen bleibt (rot, wenn das Gebot dein Geld übersteigt). Nichts mehr an den Gebotsknöpfen.
- [x] **Neue Figuren anziehen:** Kopf/Brust/Beine von Mina, Linda und Nila ließen sich nicht anziehen (Server kannte sie nicht) – SQL `supabase/v1.9.1-outfit-neue-figuren.sql`.

## v1.9.0 – Drei neue Figuren (Alp 28.11. 21:33)

- [x] **Klimmzug Mina** (Pferd, hängt an der Klimmzugstange, zieht sich hoch) – Effekt „Wiederholungen“: Kreidestaub, 12 … 13 … 14!
- [x] **Die turnende Linda** (Flamingo im Turnanzug, Bein hoch, Turnband) – Effekt „Turnband“: schwingende Bänder, Glitzer, 10,0.
- [x] **Die quengelnde Nila** (Schildkröte mit Panzer, Tränen, Schmollmund) – Effekt „Quengelwolke“: Regenwolke, „Menno!“, „Will aber!“, „Nööö!“.
- [x] Alle drei als Kult-Figuren für 50 Dublonen; SQL `supabase/v1.9-neue-figuren.sql` (Preis + Auswahl).
- [x] **Flüssiger am Tisch:** neuer Standard „Ruhig“ – Mitspieler-Figuren und ihre Effekte stehen still (bleiben sichtbar), nur deine Figur bewegt sich; Jubel/Gags laufen weiter. Umstellbar unter Aussehen → Effekte am Tisch (Ruhig / Alle bewegt / Nur meine / Aus).
- [x] **Kuhhandel:** deine Sets stehen beim Antworten wieder mittig über der Hand (nicht rechts im Kasten).
- [x] **💬-Fenster:** breiter, Sprüche in 3 Spalten, Aktionen in einer Reihe – alles ohne Scrollen.
- [x] **Bieten:** über deinem Geld steht, was nach dem Bezahlen übrig bliebe („bei 130: 100 übrig“, ohne Wechselgeld gerechnet) bzw. „reicht nicht“.
- [x] **Siegertreppchen:** Höhe nur nach Punkten – Platz 3 ist nie mehr höher als Platz 2.
- [x] **Fehler melden:** Beim Tippen wird das Fenster nicht mehr neu gezeichnet (auf dem iPhone sprang die Tastatur weg und es wirkte abgestürzt).

## v1.8.0 – Statistik für alle, mehr Highlights, eigene Effekte (Alp 28.11. 21:28)

- [x] **Statistik für jeden Spieler:** In der Bestenliste einen Namen antippen oder oben in der Statistik wählen. Neu: Siegesserie (aktuell/Rekord), Kuhhandel-Quote, bestes Schnäppchen, Ø Preis pro Tier, Ratten pro Spiel, Spezialkarten, Bluff-Nullen, Siege je Spielart, **Rivalen** (wer hatte mehr Punkte) mit Angstgegner/Lieblingsopfer, Rekord-Abzeichen (👑 🐀 💸).
- [x] **Spielende:** bis zu 5 Highlight-Karten, neu „Schnäppchenjäger“ und „Großeinkäufer“; gespeichert werden jetzt auch Käufe, Ausgaben, Bluffs, Spielart.
- [x] **Krone/Rattenschwanz nicht mehr am Tisch** (Verwechslung mit der Kopf-Krone, weniger Gewusel) – sie stehen jetzt als Abzeichen in der Statistik.
- [x] **Eigene Hintergrund-Effekte statt geteilter:** Goldene Kuh (Goldaura, Goldbarren, Münzen), Business-Huhn (Aktienkurs), Börsen-Gauner (Spotlight, $-Koffer), Raketen-Esel (Speed, Rauchwolken), Nacht-Gohan (Kampfaura, Steine), Mama Sports (Power-Ringe, Hantel, 💪), Dumme Kuh (schlagendes Herz), Bontje (Lolli, Streusel), Schmatz-Zwillinge (Kekse, Krümel), Dicker Gojo (blaue/rote Kugeln), Opa-Ratte (Käse, Fliegen), Alp quasselt (BLA-Sprechblasen).

## v1.7.1 – Geschenk-Nachricht, eigene Set-Effekte, Gag-Fix (Alp 28.11. 20:05)

- [x] **🎁 Geschenk-Nachricht:** Wer etwas geschenkt bekommt, sieht beim nächsten Öffnen „Nico hat dir … geschenkt“ – mit seiner Figur, die das Teil gleich anhat (Tabelle `shop_gifts`, `shop_gifts_seen`).
- [x] **Eigene Hintergrund-Effekte** statt des gemeinsamen Strahlenkranzes: Pharao (Flügelsonne, Pyramiden, Wüstensand, Ankh), Bennet (Sternchen kreisen um den Kopf, Pflaster, Vögelchen), Nico (Schallwellen + „AAH!“), Mr. Passt schon (Palme, ruhige Wellenringe, 👍😎), Dickes Huhn (Planschbecken, Quietscheente, Blubberblasen), Mogli (Hypno-Spirale, ? @), Papagei (Meereswellen, Piratenschiff, Gischt).
- [x] **Fix:** Die Gegenstands-Gags beim Jubel liefen unsichtbar zu früh ab – jetzt starten sie mit dem Jubel.
- [x] Sammelbuch zählt wie der Server (Mythisches = Bonus, zählt nicht zu 100 %).
- [x] Seltenheitsrahmen am Tisch deutlicher (leuchtender Rand, auch auf gleichfarbigem Platz).
- [x] SQL `supabase/v1.7.1-geschenk-nachricht.sql`.

## v1.7.0 – Sammelbuch, Verschenken, neue Köpfe, Gags (Alp 28.11. 18:45)

- [x] **📖 Sammelbuch** (Anziehen → Sammelbuch): alle Kisten-Gegenstände nach Seltenheit, fehlende gesperrt; Belohnungen einmalig bei 25 % (3 Gratis-Kisten), 50 % (250 Dublonen), 75 % (10 Gratis-Kisten), 100 % (1000 Dublonen) – serverseitig `shop_claim_book`.
- [x] **🎁 Doppeltes verschenken:** Gegenstand antippen → ab 2 Stück an einen Mitspieler schenken (`shop_gift_item`, eins bleibt immer bei dir).
- [x] **8 neue Köpfe:** Cowboyhut, Kochmütze (gewöhnlich), Taucherbrille, Partyhut (selten), Wikingerhelm, Krone (episch), Heiligenschein, Teufelshörner (legendär).
- [x] **Gags am Tisch:** Wer ein Tier bekommt, dessen Gegenstand macht was (E-Gitarre 🎶, Trompete 🎺, Zauberstab ✨, Fliegenklatsche 💥 …) statt nur 🎉.
- [x] **Seltenheit am Tisch:** Namensschild mit Rahmen ab Episch (lila), Legendär (gold, leuchtet), Mythisch (bunt).
- [x] SQL `supabase/v1.7-kiste-sammlung.sql`.

## v1.6.0 – Beine aufgewertet + 6 neue (Alp 28.11. 17:06)

- [x] **Aufgewertet:** Rollschuhe (Rollen drehen), Stelzen (Federn, wippen), Skateboard (Flammen-Deck, Leuchtrollen, Ollie beim Jubeln), Mini-Traktor (Räder drehen, Rauch, Rundumleuchte), Wolke 7 (fluffiger, Regenbogen, Tropfen), Goldene Hufe (Goldsaum, Funken), Ritter-Beinschienen (echte Platten mit Glanz), Jogging-/Latzhose (Streifen, Bündchen, Tasche).
- [x] **Neu in der Kiste:** Gummistiefel (gewöhnlich), Cowboystiefel mit Sporen (selten), Hoverboard und Moonboots (episch, schweben/hüpfen), Jetpack-Hose und Lava-Stiefel (legendär). SQL `supabase/v1.6-kiste-beine.sql`.

## v1.5.0 – Größere Gegenstände, Raketenstiefel (Alp 28.11. 16:20)

- [x] Gegenstände in der Hand 30 % größer (überall: Tisch, Shop, Startseite).
- [x] Raketenstiefel: Metallstiefel mit Düse, dreilagige flackernde Flamme, Rauchwölkchen, Figur schwebt leicht.

## v1.4.0 – Neue Gegenstände, Mythisch, aufgeräumte Mitspieler-Sets (Alp 28.11. 13:57–14:03)

- [x] **16 neue Gegenstände** (je 4 pro Seltenheit): Fliegenklatsche, Kochlöffel, Regenschirm, Baguette · Trompete, Zauberstab, Steinschleuder, Fernrohr · Dreizack, E-Gitarre, Laser-Säbel, Bumerang · Königszepter, Drachenaxt, Sternenbogen, Goldene Sense.
- [x] **Stufe Mythisch (bunt):** nur aus der Schmiede mit 2× DEMSELBEN legendären Gegenstand → Regenbogen-Klinge, Kosmos-Hammer oder Einhorn-Lanze (Regenbogen-Aura). Nicht in der Kiste.
- [x] **Mitspieler-Sets:** ein Schild unten mittig – „2×“, „2×★“ (mit Spezialkarte), „✓★“, nur „★“ (Spezialkarte ohne Tier); Karten mit Spezialkarte golden umrandet. Nichts überdeckt sich mehr.
- [x] **Shop:** Fußzeile („Jeder Sieg = 10 …“) und „📦 = nur in der Kuh-Kiste“ entfernt.
- [x] SQL `supabase/v1.4-kiste-gegenstaende.sql` (Pool + `shop_combine` mit Mythisch).

## v1.3.0 – Fehlerliste, Set-Knöpfe repariert, kürzere Tests (Alp 28.11. 13:13–13:29)

- [x] **🐞 Fehler melden** (Menü am Tisch + Einstellungen): Text + automatisch Version, Gerät, Bildgröße, Spielsituation; alle sehen die Liste, „👍 auch bei mir“; Admin: „✅ erledigt“ und „📋 Alle offenen kopieren“ (fertiger Text für Claude). SQL `supabase/v1.3-fehlerliste.sql` (`feedback`, `feedback_add`, `feedback_vote`, `admin_feedback_done`).
- [x] **Fix Sets:** „Anziehen“/„Anprobieren“ im Reiter Sets taten nichts (kaputtes Attribut seit v1.1); jetzt: vorhandene Sets werden angezogen, fehlende angeprobt (mit Hinweis, wo es die Teile gibt).
- [x] **Set-Effekt wählen** deutlicher: Knopf „✨ Nur Effekt“ / „✨ Effekt an“ bei jedem kompletten Set.
- [x] **Fix „gekaufte Sprüche/Emotes weg“:** Wer direkt im Spiel neu geladen hat (z. B. nach „Neue Version da“), bekam die gekauften Sachen erst nach einem Besuch der Startseite – jetzt werden sie auch am Tisch sofort geladen (Käufe waren nie verloren, alle noch in der Datenbank). Netzfehler → automatisch neuer Versuch.
- [x] **Fix Admin-Geschenk an sich selbst:** Kontostand wird danach neu geladen (kam an, wurde nur nicht angezeigt).
- [x] **iPad:** Spielende-Fenster wächst mit, Knöpfe nicht mehr abgeschnitten.
- [x] **Goldrausch nur für einen** (Alp 28.11. 14:47): immer nur der Spieler mit der längsten Glückssträhne ist im Goldrausch; überholt ihn jemand, wandert er; die Aura ersetzt den Set-Effekt.
- [x] Legendäre Gegenstände ohne goldenen Kreis (nur Leuchten + Funkeln).
- [x] Startseite: unter der Figur steht der Spielername; der Set-Name nur bei komplettem Set.
- [x] Mitspieler-Sets links/rechts: bis 5 Karten eine Reihe, sonst kompakter; wachsen nie in deine Figur oder deine Knöpfe (wird nach dem Zeichnen gemessen).
- [x] **Tests kürzer:** Browser-Tests nur noch iPhone Pro (852×393) und iPad (1180×820), 4 statt 6 Partien (~15 statt ~45 min).

## v1.2.0 – Goldrausch (Alp 28.11. 11:30)

- [x] **Glückssträhne pro Spieler** (`state.streak`, nur Optik – keine Regeländerung): Kuhhandel gewonnen +2, verloren −3, Versteigerung zum Schnäppchen (≤ Tierwert) +1.
- [x] **Goldrausch I** ab 3 (goldene Flammen-Aura um die Figur, ⚡ am Namen), **Goldrausch II** ab 6 (größere Aura, Blitze, ⚡⚡). Sinkt die Strähne, verwandelt man sich zurück.
- [x] **Verwandlungs-Moment** für alle sichtbar: Lichtblitz an der Figur + Banner „⚡ Mo ist im GOLDRAUSCH II!“ bzw. „💨 … verliert den Goldrausch“.
- [x] Effekte-Schalter „Aus“ blendet die Aura aus; Demo `&gr=2,1,0,2`.
- [x] **Shop aufgeräumt (Alp 28.11. 12:47):** Reiter einheitlich (Kuh-Kiste nicht mehr dauerhaft gelb), Anziehen: Schmiede als kleiner Knopf statt breiter Leiste, kompakte Teil-Info (eine Zeile), Set-Liste nur noch im Reiter Sets, Fußzeile nur bei Avataren/Sprüchen → deutlich mehr Platz für die Teile.
- [x] **Knöpfe im Shop zuverlässig:** ein Tipp löst sofort beim Loslassen aus – auch wenn iOS den Klick verschluckt (z. B. direkt nach dem Scrollen); doppelte Auslösung ausgeschlossen.

## v1.1.0 – Gratis-Kiste, Set-Jackpot, Effekt frei wählbar, Admin schenkt (Alp 22.11. 21:19/21:21, 28.11. 11:31)

- [x] **Tägliche Gratis-Kiste** (ab Mitternacht deutscher Zeit neu), danach geschenkte Gratis-Kisten, dann 40 Dublonen.
- [x] **Set-Jackpot:** 0,5 % pro Kiste → ein ganzes Kisten-Set auf einmal (eigene Enthüllung „🎰 SET-JACKPOT!“).
- [x] **Set-Effekt frei wählbar:** wer ein Set komplett hat, kann dessen Effekt (✨ im Reiter Sets) zu jedem Outfit tragen (`fx`, serverseitig geprüft).
- [x] **Legendäre Gegenstände** mit goldener Aura und Funkeln, legendäre Enthüllung größer.
- [x] **Admin → Spieler → 🎁 Schenken:** Dublonen und Gratis-Kisten verschenken (`admin_gift`).
- [x] **Dublonen ohne Tageslimit** und auch für kurze Partien: jede beendete Partie mit mind. 2 angemeldeten Spielern zählt (+2 Partie, +5 je Quartett, +10 Sieg).
- [x] Pech-Schutz-Zähler der Kiste wurde seit v0.95 nicht geladen (Kommentar-Fehler) – behoben.
- [x] SQL `supabase/v1.1-geschenke-setjackpot.sql` (Tabelle `shop_box_sets`, Spalten `free_boxes`, `last_free`, `shop_box_status`).

## v1.0.1 – Zwei legendäre Sets (Alp 22.11. 21:00)

- [x] **Goldene Kuh:** Goldene Kuh (Kopf) + Goldrüstung + neu Goldene Hufe → Set-Effekt Goldregen.
- [x] **Pharao:** Pharaonen-Haube, -Kragen, -Schurz (alle legendär) → Set-Effekt Sonnenkönig.
- [x] Kisten-Sets können jetzt Teile mit anderen Namen bündeln (`BOX_SETS[…].parts`); SQL `supabase/v1.0.1-kiste-goldsets.sql`.
- [x] **Schmiede-Show:** Teile fliegen auf den Amboss, Hammer schlägt mit Funken, danach großes Ergebnis-Fenster (wie bei der Kiste) mit „Gleich anziehen“.
- [x] **Shop-Knöpfe auf dem Handy:** größere Tippflächen, sichtbares Drücken, kein Hover-Effekt mehr auf Touch-Geräten (iOS brauchte sonst teils zwei Tipps), Hinweise verschwinden nach 3 s und verdecken die Reiter nicht mehr.

## v1.0.0 – Schmiede (Alp 22.11. 20:17)

- [x] **Schmiede** im Fach Gegenstand: 2 Gegenstände derselben Seltenheit (auch dasselbe Teil doppelt) → 1 zufälliger Gegenstand der nächsten Seltenheit: Gewöhnlich (grau) → Selten (blau) → Episch (lila) → Legendär (gold). Beide werden verbraucht; ein verbrauchter getragener Gegenstand wird ausgezogen.
- [x] Serverseitig in `shop_combine` (`supabase/v1.0-schmiede.sql`), Anzahl doppelter Gegenstände an den Kacheln (×2 …).

## v0.99.0 – Shop aufgeräumt (Alp 22.11. 20:14)

- [x] Reiter: 📦 Kuh-Kiste · 🐮 Avatare · 👕 Anziehen · 💬 Sprüche & Emotes (Sprüche/Emotes als Unter-Reiter).
- [x] Avatar-Karten zeigen die Figur mit Set-Effekt (ruhig, bewegt sich beim Antippen) und den Effekt-Namen.
- [x] Anziehen: linke Spalte passt immer ohne Scrollen (Figur passt sich an, Infos kompakt).
- [x] **Scroll-Stand bleibt:** In Shop, Fenstern und Listen springt nichts mehr nach oben, wenn man etwas antippt (`js/keepscroll.js`).

## v0.98.0 – Garderobe nach Sets (Alp 22.11. 19:26)

- [x] Neuer erster Reiter **Sets**: jedes Avatar- und Kisten-Set eine Zeile (Figur im Set, ●●○ Fortschritt, Effekt, Herkunft Shop/Kiste) mit einem Knopf: Anziehen / Anprobieren / ✓ Trägst du. Komplette Sets oben.
- [x] Einzelteile (Kopf, Brust, Beine, Gegenstand) mit Filter **Nur meine / Alle (+n 🔒)**, Standard „Nur meine“.
- [x] Anprobe mit gesperrten Teilen zeigt „Anprobe“ statt „Set komplett“.

## v0.97.0 – Bild steht fest (Alp 22.11. 18:52)

- [x] Startseite und Spieltisch lassen sich nicht mehr verschieben: Seite ohne Scrollen/Gummiband (`overflow: hidden`, `overscroll-behavior: none`), Wischen bewegt nur echte Scroll-Bereiche (Listen, Fenster).

## v0.96.0 – Teile antippen & anprobieren, Teil-Infos, kein Zoom (Alp 22.11. 16:12)

- [x] **Anprobe überall:** In der Garderobe sind auch gesperrte Teile antippbar (Vorschau an der Figur, „🔒 Nur Anprobe – erst ziehen“); die Vitrine in der Kuh-Kiste führt per Tipp direkt zur Anprobe.
- [x] **Teil-Infos** unter der Figur: Name, Seltenheit, Fach, Set + Set-Effekt, Chance pro Kiste, Besitz (inkl. Anzahl Doppelte).
- [x] **Kein Zoomen:** Viewport fest (maximum-scale=1, user-scalable=no), `touch-action: manipulation`, iOS-Gesten und Doppeltipp abgefangen.

## v0.95.0 – Kisten-Show, Outfits im Konto (Alps Go 22.11. 14:28)

- [x] **Kuh-Kiste:** Lichtblitz in Seltenheitsfarbe, Teil springt heraus, Konfetti ab Episch, Legendär wackelt.
- [x] **Outfit-Speicher im Konto** (`supabase/v0.95-outfit-presets.sql`, `shop_set_presets`) – auf jedem Gerät gleich; ohne Verbindung weiter auf dem Gerät.
- [x] Laufsteg beim Spielstart gab es schon: die Start-Show zeigt alle Figuren im Outfit mit Set-Effekt.

## v0.94.0 – Anziehen, Outfits, Effekte-Schalter (Alps Go 22.11. 13:38)

- [x] **Figur antippen** (Startseite, Profil) öffnet ein eigenes Anzieh-Fenster (nur Garderobe, „🛒 Zum Shop“ führt weiter).
- [x] **Outfit-Speicher:** 3 Plätze (auf diesem Gerät) – leerer Platz speichert, voller Platz zieht an, 💾 überschreibt.
- [x] **Waffen:** schwingen auch in der Rattenkönig-Show (Kuhhandel-Sieg schwang schon); das Eisenschwert blitzt regelmäßig auf.
- [x] **Effekte am Tisch** unter „Aussehen“: Alle · Nur meine · Aus.
- [x] **Kleine Handys:** Mitspieler-Sets 25×34 statt 24×33, 4 pro Reihe (viele Sets bleiben in alter Größe).
- [x] Bezahlen spät im Spiel: Kasse rührt die Zeile „Du bist dran“ nicht mehr an (Browser-Test meldete 3 px).

## v0.93.0 – Garderobe übersichtlicher, Set-Fortschritt, größere eigene Sets (Alps Go 22.11. 12:56)

- [x] **Garderobe-Kacheln zeigen das Teil:** Kopf, Brust, Beine als Ausschnitt, Gegenstände allein und auf ihre Größe zugeschnitten; gesperrte Teile gut erkennbar statt dunkler Figur.
- [x] **Set-Fortschritt** unter der Figur (z. B. „🛡️ Ritter ●●○ fehlt: Beine“), Set-Zeichen an den Kacheln, Saison-Teile mit „📦 Dez.“.
- [x] **Kuh-Kiste:** beim Ziehen „🛡️ Ritter-Set · 2 von 3“ bzw. „komplett! ✨ Ritterglanz“.
- [x] **Eigene Tier-Sets ca. 15 % größer:** die Auslage verkleinert sich nur, wenn „Warte, warte, warte!“ oder die Zeile „Letzte Runde“ sonst draufragen würde.

## v0.92.0 – Effekte, Rüstungen, Waffen, Shop (Alps Go 22.11. 10:19)

- [x] **Set-Effekte neu gezeichnet** statt Emojis: Höllenfeuer als große Flammenwand hinter der Figur, Stinkwolke mit Fliegen, Discokugel mit Lichtkegeln, Blitzbögen, Geldregen mit Münzhaufen, Glanz-Strahlen – in der Farbe des Avatars.
- [x] **Füße passend zum Tier** (Hufe, Kuhhufe, Krallen, Pfoten, Plateau, Holzbein, Düsen, Sneaker …).
- [x] **Untergründe** im Fach Beine (Kiste): Rollschuhe, Sprungstelzen, Skateboard, Mini-Traktor, Wolke 7.
- [x] **Waffen-Stufen** (Kiste): Holzschwert, Eisenschwert, Turnierlanze, Kristallschwert, Katana, Flammenschwert. Beim Zuschlag schwingt deine Figur ihre Waffe.
- [x] **Rüstungs-Sets** (Kiste, Helm + Brust + Beine → Set-Effekt): Ritter (Ritterglanz), Samurai (Kirschblüten), Astronaut mit Raumhelm (Sternenstaub), Weihnachtsmann (Schneegestöber, nur im Dezember in der Kiste).
- [x] **Shop übersichtlicher:** Figur links im Scheinwerfer, Avatare in Reihen nach Seltenheit, Anprobieren vor dem Kauf, ruhiger Holz-Hintergrund statt Dauerschimmer.
- [x] **Anziehen über die eigene Figur:** auf der Startseite und im Profil die Figur antippen → Garderobe.
- [x] **Tier-Sets größer:** Karten der Mitspieler deutlich größer (Reihen brechen um), eigene Auslage etwas größer.
- [x] Datenbank: `supabase/v0.92-kiste-untergruende.sql`, `supabase/v0.92-kiste-ruestung.sql` (Saison-Spalte `nur_monat`).

## v0.91.0 – Kuh-Kiste, Outfits, Erfolgs-Zubehör (Alps Go 22.11. 03:07)

- [x] **📦 Kuh-Kiste** im Shop (40 Dublonen): Gewöhnlich 60 % · Selten 27 % · Episch 10 % · Legendär 3 %; Pech-Schutz (spätestens jede 25. legendär, jede 8. mindestens episch); Doppelte geben 5/10/20/50 Dublonen zurück. Gezogen wird auf dem Server.
- [x] **👕 Garderobe** mit 4 Fächern: Kopf, Brust, Beine, Gegenstand – frei kombinierbar. Ein gekaufter Avatar bringt Kopf, Brust und Beine mit; Gegenstände (Donnerhammer, Gurken-Säbel, Kristall-Kuhglocke …) und sehr seltene Teile (Goldrüstung, Raketenstiefel, Goldene Kuh …) gibt es nur in der Kiste.
- [x] **Set-Effekt:** alle 3 Teile eines Avatars an → passender Effekt (Stinkwolke, Höllenfeuer, Disco-Glitzer, Münzregen, Stromschlag …).
- [x] **Spezial-Spielfelder** (Casino, Bauernhof, Ozean, Strand, Winter) als Kisten-Inhalt.
- [x] **Erfolgs-Zubehör:** 👑 Kuhhandel-Krone (meiste gewonnene Kuhhandel), 🐀 Rattenschwanz (am häufigsten die Ratte), 💸 Geldregen (am häufigsten am Ende das meiste Geld) – trägt immer nur der aktuelle Rekordhalter.
- [x] Datenbank: `supabase/v0.91-kuhkiste.sql`.

## v0.90.0 – Einstellungen, Aussehen, Schnick-Schnack-Schnuck

- [x] **Börsen-Chaos: Start-Hand** – jeder beginnt mit 1 Pfändung und 1 Einspruch auf der Hand, vor dem Spiel 0–3 je Karte einstellbar (zusätzlich zu den Karten im Stapel).
- [x] **Spiel-Einstellungen auf einem Bild:** Warteraum in Gruppen (Spielart · Tempo · Start-Hand · Extras), Startfenster ohne Scrollen.
- [x] **Aussehen abgespeckt:** 6 abgestimmte Vorlagen, „Selbst mischen“ nur noch Spielfeld, Muster, Kartenrücken (Hintergrund passt automatisch). Spezial-Designs (Casino, Bauernhof, Ozean, Strand, Winter) gibt es künftig im Shop/in der Kuh-Kiste.
- [x] **Langweilig? Schnick-Schnack-Schnuck!** Tut sich 20 s nichts, kannst du einen Mitspieler herausfordern – alle sehen das Ergebnis (ändert nichts am Spiel).

## v0.89.0 – Rückmeldungen 22.11. nachts

- [x] **Schimmer „du bist dran“** leuchtet hinter deiner Figur unten links (nicht mehr hinter den Knöpfen).
- [x] **Passen beendet die Versteigerung nicht mehr** – der Höchstbietende darf sich noch selbst überbieten; haben alle anderen gepasst, beendet er mit „Beenden“ (oder die Uhr läuft ab).
- [x] **Bieten immer unten rechts**, „Passen“ oben und deutlich weg von den Gebotsknöpfen.
- [x] **Kuhhandel:** „effektiv bezahlt“ (= Differenz, bei Annahme das Angebot) sehen jetzt alle – im Ergebnis-Fenster und in „Letzte Runde“.
- [x] **Spezialkarte immer gleich:** goldener Stern unten am Tier-Set (bei dir und bei allen Mitspielern), ohne Tier ein eigenes Kärtchen mit Stern unten.
- [x] **Rattenkönig nur einmal** pro Partie, danach schneller zur Abrechnung.
- [x] **Sets der Mitspieler nie mehr eingeklappt** (kein „+3“), **eigene Sets größer** mit mehr Abstand, **„Deine Sets“ im Kuhhandel** im selben Kärtchen-Look.
- [x] **Statistik und Bestenliste im Spielmenü**, Menü zweispaltig ohne Abschneiden.

## v0.88.1 – Kleinkram

- [x] „Letzte Runde“ etwas schmaler (stieß an den Stapel).
- [x] Debug-Knöpfe (nur Testmodus) liegen nicht mehr über dem Geld-Fächer; „Deine Sets“ beim Kuhhandel-Antworten weiter oben.

## v0.88.0 – Bieten und Knöpfe flüssiger (Rückmeldung vom Testabend, 23:27)

- [x] **Keine Gebotssperre mehr.** Schutz vor Fehlgeboten jetzt so: Jeder Knopf bietet einen festen Betrag – war jemand schneller, kommt „Lea war schneller (130)“ statt eines höheren Gebots. Neue Beträge blinken kurz auf.
- [x] **Selbst überbieten:** Führst du schon, legt jeder weitere Tipp seinen Schritt einfach drauf (2× „+10“ = 20 mehr). Tipps während des Speicherns gehen nicht mehr verloren, sondern werden danach ausgeführt.
- [x] **Knöpfe reagieren zuverlässig:** Tippen zählt schon beim Loslassen, auch wenn der Tisch genau dann neu gezeichnet wird. Hat sich am Bild nichts geändert, wird gar nicht neu gezeichnet – weniger Flackern bei Fenstern und Animationen.
- [x] **💬-Fenster neu:** Antippen deiner Figur öffnet Reiter – Emojis (16 Stück, ein Tipp = gesendet), Sprüche, Aktionen, Karten. Die Schnell-Emojis am Rand sind wieder weg.
- [x] **Deine Emojis/Sprüche** erscheinen wieder direkt über deiner Figur.
- [x] **Letzte Runde** weiter links und dezenter, beim Kuhhandel mit der Differenz der Gebote.
- [x] **Handgeld wieder vollständig:** jeder Schein einzeln statt „×3“-Stapel.

## v0.87.0 – Wünsche vom Testabend (Alps Go 21.11. 21:17)

- [x] **Plätze getauscht:** deine Figur unten links (Schnell-Emojis daneben), deine Knöpfe unten rechts.
- [x] **„+10“ groß und rot**, +20/+50/+100 klein darunter.
- [x] **Bieten wie bei Balatro:** Scheine im Fächer antippen (springen hoch), dann „… bieten“ – alle zusammen als Gebot.
- [x] **Schutz vor Fehlgeboten:** Bietet ein anderer, sind die Gebotsknöpfe 0,8 s gesperrt und blinken.
- [x] **Überboten!** jetzt groß: roter Rand-Blitz und Schild mit Wer und Wie viel.
- [x] **Kann nicht zahlen:** Scheine bleiben bis zum Ende der Versteigerung am Platz offen. Bietet danach keiner, gibt es das Tier nicht umsonst – die Versteigerung beginnt von vorn.
- [x] **Alle anderen haben gepasst:** der letzte Bieter sieht das und kann mit „Beenden“ abschließen.
- [x] **Letzte Runde** steht klein auf dem Tisch (nur die letzte, kein Verlauf).
- [x] **Rattenrunde:** Knopf „🤖 Auto-0 legen“.
- [x] **Kuhhandel Schritt 1:** zeigt alle Tiere des gewählten Gegners („Lea hat 14 Tiere: …“).
- [x] **Geld der Mitspieler als kleiner Fächer** verdeckter Scheine.
- [x] **Podest wächst** nach Punkten – der Letzte zuerst, der Sieger zuletzt.

## v0.86.0 – Wichtige Fehler aus dem Testabend + Feinschliff

- [x] **Ergebnis-Fenster und Animationen fehlten später im Spiel:** Das Protokoll ist auf 200 Einträge begrenzt – ab da hat die App keine Neuigkeiten mehr erkannt (keine Fenster nach Versteigerung/Kuhhandel/Spezialkarte, keine fliegenden Tiere und Scheine). Jetzt zählt ein fortlaufender Zähler (`logNo`). Gilt auch für laufende Partien.
- [x] **Buzzer:** Wer buzzert, wird sofort allen über die Live-Verbindung gezeigt – der Countdown bleibt bei allen gleichzeitig stehen.
- [x] **Sprechblasen/Emojis und Geheimauftrag ruckeln nicht mehr**, wenn im Hintergrund etwas passiert (Animation läuft beim Neuzeichnen weiter statt neu zu starten).
- [x] **iPad:** kein weißer Balken mehr unten.
- [x] **Rattenrunde:** Am Platz steht wieder die Kartenzahl, wie viel gelegt wurde, zeigt der Stapel daneben.

- [x] **Einheitliches Layout:** alle Hauptknöpfe in Großbuchstaben, jede Fenster-Überschrift mit ihrem Emoji (📖 Spielregeln, 📊 Meine Statistik, 🏆 Bestenliste, 🧍 Mein Profil …).
- [x] **„Sehr günstig!“:** Wer einen Kuhhandel für höchstens 50 gewinnt, bekommt den großen Auftritt (sehen nur die beiden Beteiligten) – der Gewinner jubelt 😄, der Verlierer ist traurig 😢.
- [x] **Rattenhandel:** Im VS-Auftritt steht jetzt „… will die Ratte an … loswerden“ statt „will die Ratte“.
- [x] **Schnell-Emojis rechts:** In spannenden Momenten (Versteigerung, Kuhhandel, Spezialkarte, Ratte, Bezahlen, Aufteilen) stehen rechts am Rand 😱 🔥 🤑 😂 – ein Tipp, und alle sehen es über deiner Figur.

## v0.85.0 – Spannung am Ende, Sets immer im Blick

- [x] **Spielende mit Highlights:** Nach dem letzten Zug (und ggf. dem Rattenkönig) kommen erst die Highlights der Partie, Karte für Karte – z. B. Kuhhandel-König, Teuerster Kauf, Rattenfänger, Sternsammler –, danach die Abrechnung, „Und der Sieger ist …“ und das Treppchen.
- [x] **Kuhhandel:** Deine eigenen Sets bleiben sichtbar – als Leiste „Deine Sets“ mit Tier und Anzahl (✓ bei fertigem Quartett), das Kuhhandel-Fenster bleibt darüber.
- [x] **Sets der Mitspieler ansehen:** Tiere eines Mitspielers antippen → Fenster mit all seinen Tieren (Anzahl, aktueller Wert, fertige Quartette, Spezialkarten, Ratten). Seine Figur antippen öffnet weiterhin die Reaktionen.
- [x] **Zu zweit:** Beim Aufteilen steht kurz da, wer was bekommt – auch welcher Geldschein. Der Esel bringt jetzt auch zu zweit beiden den Esel-Bonus (50 / 100 / 200 / 500).
- [x] **Teams/alle:** Die aufgedeckte Karte „zappelt“ nicht mehr – die Dreh-Animation startete bei jedem Neuzeichnen neu.
- [x] Datenbank: `supabase/v0.85-kasse-rechte.sql` – die Kasse ist für Spieler nur noch lesbar (Schreiben nur über die Abrechnung).

## v0.84.0 – Einsatz & Kasse

- [x] **💶 Einsatz** (in jeder Spielart, Warteraum „💶 Einsatz“ oder Modus-Fenster): 1 / 2 / 5 / 10 / 20 € pro Kopf. Jeder bestätigt am eigenen Platz mit „💶 Dabei?“ – gestartet wird erst, wenn alle ✓ haben. Am Tisch steht „💶 Topf 20 €“.
- [x] **Platz 1 bekommt den ganzen Topf** (bei Gleichstand oder im Team geteilt), angezeigt beim Treppchen.
- [x] **Neue 💶 Kasse** (Startseite unten): Bilanz pro Person, „Wer schuldet wem“ (paarweise verrechnet), „Bezahlt ✓“ – nur wer das Geld bekommt, darf abhaken –, und die letzten Runden mit Einsatz.
- [x] Die App bewegt **kein** Geld, sie ist nur euer Schuldenbuch.
- [x] Datenbank: `supabase/v0.84-kasse.sql` (Tabelle `kasse`, Funktionen `kasse_settle`, `kasse_paid_pair`).

## v0.83.0 – Teams 2 gegen 2

- [x] **🤝 Teams 2 gegen 2** (Schalter im Warteraum und im Modus-Fenster, nur zu viert, nicht zu zweit): Partner sitzen sich gegenüber. Im Warteraum steht „Team A/B ⇄“ über den Figuren – der Gastgeber tippt an, wer in welchem Team ist (Start erst bei 2 gegen 2).
- [x] Eure Tiere zählen zusammen (2 + 2 = Quartett des Teams), Wertung pro Team wie ein Spieler, dazu erfüllte Geheimaufträge beider Partner. Beide Partner stehen gemeinsam auf dem Treppchen: „Team Nico & Mo gewinnt!“.
- [x] Das Geld deines Partners siehst du offen (🤝 und Summe am Platz), Kuhhandel und Zwangsversteigerung im eigenen Team gibt es nicht; ein fertiges Team-Quartett ist vor Pfändung geschützt. Rattenkönig: blockiert ein Quartett seines Teams.

## v0.82.0 – Geheimaufträge

- [x] **🎯 Geheimaufträge** (Schalter im Warteraum und im Modus-Fenster, mit allen Spielarten): Jeder bekommt zu Beginn verdeckt einen eigenen Auftrag – z. B. „Sammle das Esel-Quartett“ (+400), „Habe am Ende mindestens 3 Quartette“ (+500), „Gewinne mindestens 3 Kuhhandel“ (+400), „Ersteigere mindestens 4 Tiere“, „Kaufe ein Tier für mindestens 300“, „Habe am Ende mindestens 300 Taler“, „Hole dir eine Spezialkarte“, „Nimm 2× die Ratte“ (je +300/+400). Zu zweit gibt es nur passende Aufträge.
- [x] Am Anfang zeigt ein Zettel deinen Auftrag, danach jederzeit über 🎯 oben links – mit Fortschrittsbalken. Die anderen siehst du nicht.
- [x] Am Ende: Bonus in der Wertung (🎯 in der Abrechnung), beim Treppchen steht bei jedem Spieler sein Auftrag und ob er ihn geschafft hat.

## v0.81.0 – Börsen-Chaos: Kurse sofort + Blindmarkt

- [x] **Kurse wirken sofort:** Auf allen Tierkarten im Börsen-Chaos (Versteigerung, Auslage, Kuhhandel, Mitspieler) steht der aktuelle Kurs – alter Wert durchgestrichen, neuer Wert grün (gestiegen) oder rot (gefallen).
- [x] **Neue Börsen-News „🙈 Blindmarkt“** (1×, jetzt 14 News): Die nächsten 3 Versteigerungen laufen verdeckt – niemand sieht das Tier, auch der Auktionator nicht. Beim Zuschlag dreht sich die Karte für alle um; ein Esel bringt seinen Bonus erst dann. Neben dem Stapel steht „🙈 Blind 3“.
- [x] Spielregeln (Reiter Börsen-Chaos) und Modus-Kachel angepasst.

## v0.80.0 – Mein Profil

- [x] **„Mein Profil“ statt „Dein Spielerbild“** (Startseite → auf deinen Namen tippen): links deine Figur groß, Name, Titel (z. B. „Kuh-Kaiser“), Dublonen und Kurz-Statistik (Spiele, Siege, Rekord) mit Abkürzung zu Statistik und Shop.
- [x] **Reiter „Figur“:** alle gekauften Shop-Figuren zum Anziehen per Antippen, dazu die 10 Gratis-Tiere. Ein Gratis-Tier antippen legt die Shop-Figur ab – die Farbe gibt es nur noch, wenn ein Gratis-Tier gewählt ist (vorher wirkte sie mit Shop-Figur gar nicht).
- [x] **Reiter „Sprüche & Emotes“:** alles, was du im Shop gekauft hast, inkl. eigenem Spruch.
- [x] **Reiter „Konto“:** Passwort ändern.
- [x] **Spielregeln überarbeitet:** Reiter je Spielart (Grundregeln, Turbo, Börsen-Chaos, Zu zweit), aktuell mit Tempo, „Warte, warte, warte!“, „Zeig Batzen!“ und Rattenkönig. Börsen-Chaos zeigt alle News als eigene Karten (Symbol, Anzahl, Wirkung). Fehler behoben: oben standen große Balken „Orange“ und „Lila“ (die Farb-Legende der Knöpfe war verrutscht).
- [x] **ⓘ für die Spielart:** im Spiel oben links neben dem Menü und im Modus-Fenster neben dem Namen – öffnet die Regeln direkt beim passenden Reiter.
- [x] Datenbank: `supabase/v0.80-avatar-ablegen.sql` – Shop-Figur ablegen (`shop_set_avatar(null)`).

## v0.79.0 – Warte, warte, warte!

- [x] **„✋ Warte, warte, warte!“ bei der Versteigerung:** Jeder Bieter (nicht der Auktionator) darf einmal pro Versteigerung drücken – die Uhr bekommt die Versteigerungszeit der Runde dazu (Gemütlich +15 s, Normal +10 s, Schnell +7 s, Turbo +6 s, bei Hektik die halbe Zeit). Ab dem zweiten Drücken in derselben Versteigerung gibt es nur noch die halbe Zeit. Der Knopf sitzt unter dem Gebots-Schild; alle sehen „WARTE, WARTE, WARTE!“ mit Namen und hören ein dreifaches „Wa-wa-wa“.
- [x] **Auch beim Kuhhandel (mit Kuhhandel-Zeit):** Der Herausgeforderte darf einmal pro Kuhhandel verlängern (+30 / +20 / +14 s).
- [x] **Auch beim Aufteilen zu zweit:** Wer die Karte ansieht, darf einmal pro Karte verlängern (+15 / +10 / +7 s).
- [x] **Rattenkönig:** Hat jemand am Ende alle Ratten, sehen alle eine eigene Show – Kanalisation, vier Ratten springen aus den Gullys, flitzen um die Figur, springen ihr auf den Kopf, *PUFF!* – und die Figur trägt eine Rattenmütze mit Krone. Die Mütze bleibt am Tisch und auf dem Siegertreppchen. Erst danach wird das Quartett geopfert bzw. abgerechnet.

## v0.78.0 – Mehr Ruhe

- [x] **Ergebnisse länger sichtbar:** Ohne Spielverlauf ist das Ergebnis-Fenster die einzige Stelle, an der man sieht, wer was bekommt und zahlt – es bleibt jetzt 4,5 s (Kuhhandel 5,8 s, „umsonst“ 3 s) statt 3 s. Für dich selbst weiter wegtippbar.
- [x] **Karte in Ruhe ansehen:** Nach dem Aufdecken bleiben 3 s (statt 1,5 s), bevor die Versteigerungsuhr läuft.
- [x] **Tempo pro Runde:** Im Warteraum „Tempo: 🐢 Gemütlich / Normal / ⚡ Schnell“. Drei Gruppen:
  - **Denkzeiten folgen voll** (×1,5 / ×1 / ×0,7): Versteigerung 15 / 10 / 7 s, Aufteilen zu zweit 15 / 10 / 7 s, Kuhhandel-Zeit 30 / 20 / 14 s.
  - **Info-Fenster folgen nur leicht** (×1,3 / ×1 / ×0,85), damit man sie auch bei „Schnell“ lesen kann: Karte ansehen 3,9 / 3 / 2,6 s, Ergebnisse, VS-Auftritte, Börsen-News-Karte, Quartett-Show, Gerichtsvollzieher. „Kann nicht zahlen“ 6,5 / 5 / 5 s – nie kürzer.
  - **Bleibt immer gleich:** Spezialkarte (Zeig Batzen 3 s, Achtung, Countdown 1 s pro Zahl, Schnick-Schnack-Schnuck) und alle Bewegungen (Tiere laufen, Geld fliegt).
  - **Hektik** (Börsen-Chaos) halbiert die Versteigerungszeit der Runde: 7,5 / 5 / 3,5 s statt immer 5 s.
- [x] **Quartett-Show länger:** 5,5 s statt 3,8 s – Tiere, Requisiten und Ruf spielen ihre Szene zweimal.
- [x] **VS-Auftritte länger:** Kuhhandel-VS 3,2 s (Wiederholung 2,4 s statt 0,9 s), Spielstart 3,2 s – man sieht in Ruhe, wer gegen wen um welches Tier spielt. Läuft mit dem Tempo der Runde mit.
- [x] **Neues Modus-Fenster:** Oben Name, Untertitel und Eckdaten (z. B. „10 Tierarten · Versteigerung 10 s · Kuhhandel“), darunter die Einstellungen als Kacheln mit Symbol, kurzer Erklärung und Schiebeschalter (an = grün), Tempo als Leiste. Bei „Geld im Stapel“ führt „Scheine anpassen ›“ zu den Scheinen (0 bis 500 einzeln mit − / +).
- [x] **Ratte:** Kein Rattenrudel mehr über den Tisch – nur noch die eine Ratte aus der Karte, die reihum am Geld knabbert.

## v0.77.0 – Zu zweit

- [x] **Neuer Modus „Zu zweit“** (nach der offiziellen 2-Spieler-Variante von Kuhhandel Master): im Klassisch-Fenster „👥 Zu zweit“ anhaken oder im Warteraum einschalten – genau 2 Spieler.
- [x] **Aufteilen statt Versteigern:** Wer dran ist, tippt „Karte ansehen“ und sieht die oberste Karte als Einziger. Behalten → der andere bekommt die nächste; Abgeben → man bekommt selbst die nächste. Die Rückseite der nächsten Karte zeigt, ob ein Tier oder 💰 Geld kommt. 10 s Bedenkzeit, dann wird automatisch behalten. Der andere sieht „… schaut sich die Karte an“ mit wackelnder Karte.
- [x] **Danach:** Tiere laufen zu ihrem Stapel, Geld fliegt (fremdes verdeckt) ins Geld.
- [x] **Regeln zu zweit:** Geldscheine (ohne 0er) liegen im Stapel – aus „Geld im Stapel“, sonst der Standard-Satz; kein Esel-Bonus; Ratten und Spezialkarten werden einfach mit aufgeteilt; statt aufzuteilen darf man kuhhandeln. Ist der Stapel leer, gibt es nur noch Kuhhandel – verzichten beide nacheinander („Verzichten“), ist das Spiel vorbei. Wertung wie immer.
- [x] **Quartett-Show für alle:** Ist ein Quartett voll, sehen alle Spieler eine eigene, lustige Szene passend zum Tier – Hähne krähen bei Sonnenaufgang, Gänse fliegen in Formation, Katzen springen im Mondschein, Hunde jagen ihren Schwanz, Schafe zählen sich über den Zaun in den Schlaf, Ziegen erklimmen den Gipfel, Esel treten den Geldsack auf, Schweine springen in die Suhle, Kühe springen über den Mond, Pferde gewinnen das Derby. Dazu wer es geschafft hat, Ruf und Geräusch. Sie startet, wenn Tier und Geld angekommen sind, lässt sich nicht wegtippen, und erst danach geht das Spiel weiter. Die alte Ehrenrunde über den Tisch ist weg.
- [x] **Viele Scheine im Angebot:** Bietet jemand im Kuhhandel sehr viele Karten (z. B. 10), liegen sie jetzt überlappend in einer Reihe – vorher wuchs das Feld in zwei Reihen bis in dein Geld.
- [x] **💬-Fenster scrollt flüssig:** Passiert im Hintergrund etwas, wird das Fenster nicht mehr neu aufgebaut – Wischen und Scrollen brechen nicht mehr ab, nur geänderte Abschnitte werden still ausgetauscht.
- [x] Startseite: Der Knopf „Spielen“ unten ist weg – gespielt wird über die Modus-Kacheln.
- [x] Nur Klassisch (kein Turbo/Börsen-Chaos zu zweit). Spielstart-Auftritt „DUELL ZU ZWEIT!“. Debug: Testspiel zu zweit über das Klassisch-Fenster.

## v0.76.0 – Erst in die Mitte, dann zum Gewinner

- [x] **Schneller Kuhhandel, richtig:** Wird der Handel entschieden, während die Einsätze noch in die Mitte laufen, laufen sie jetzt fertig – das Ergebnis-Fenster wartet, bis sie in der Mitte stehen. Danach laufen alle nur noch aus der Mitte zum Gewinner. Kein Hin und Her mehr.
- [x] **VS nicht mehr wegtippbar:** Die VS-Auftritte (Kuhhandel, Spezialkarte, Spielstart …) laufen immer ganz durch – Antippen überspringt sie nicht mehr.

## v0.75.0 – Flüssiger

- [x] **Schneller Kuhhandel ohne Hin und Her:** Ist der Handel entschieden, während die Einsätze noch in die Mitte laufen, bleiben sie in der Mitte – von dort laufen alle zum Gewinner. Kein Zurücklaufen mehr zum Spieler und wieder in die Mitte.
- [x] **Esel:** Die Papierbälle erscheinen erst, wenn der Esel wirft – nicht schon vorher in seiner Hand.
- [x] **Geld landet sauber in deiner Hand:** Dein Schein fliegt in einem weichen Bogen genau auf seinen Platz im Fächer – gleiche Drehung, gleiche Größe – und leuchtet dort kurz auf, ohne Nachhüpfen. Gilt auch für Dividende und Marktpanik; abgegebene Scheine (Steuer, Panik) bleiben im Fächer, bis sie losfliegen.

## v0.74.0 – Start aufgeräumt

- [x] **Dein Spiel klein im Kopf:** „Du bist dran! ▶ Weiter“ bzw. „Spiel von … Platz nehmen“ steht jetzt als schmale Leiste zwischen „Tier Börse“ und deinem Namen – die vier Modus-Kacheln werden dadurch deutlich größer.
- [x] **Beitreten-Kachel:** zeigt, wie viele Räume offen sind; im Fenster steht dein laufendes Spiel ganz oben („▶ Weiter spielen“), darunter Code und offene Räume.
- [x] **Debug wie bei allen:** Das Testspiel steht nicht mehr auf der Startseite, sondern als Zeile „🧪 Testspiel 3/4 Spieler“ in jedem Modus-Fenster – mit genau diesem Modus und den gewählten Einstellungen. Deine Startseite sieht jetzt aus wie bei allen anderen.
- [x] Kachel-Bilder werden nicht mehr abgeschnitten.

## v0.73.0 – Modus wählen

- [x] **Neuer Startbildschirm:** Vier große Kacheln mit eigenem Bild – Klassisch, Turbo, Börsen-Chaos und Beitreten. Erst nach dem Antippen öffnet sich das Fenster mit den Einstellungen der Runde (Geldscheine im Stapel, Kuhhandel-Zeit, Geld zählt am Ende) und „Raum erstellen“. Alles lässt sich im Warteraum weiter ändern.
- [x] **Dein Spiel bleibt oben:** Laufende und offene Spiele stehen als schmale Leiste über den Kacheln („Weiter spielen“ / „Platz nehmen“).
- [x] **Beitreten per Code repariert:** Der alte Knopf „🔑 Mit Code“ war eigentlich der *Wiedereinstieg* (Code **und PIN** vom alten Gerät) – wer nur den Raum-Code hatte, bekam „Code oder PIN stimmt nicht“. Jetzt: Kachel „Beitreten“ → nur den 4-Buchstaben-Code eingeben (klein geschrieben geht auch). Klare Meldungen: Tippfehler, Spiel läuft schon, Raum voll. Offene Räume stehen direkt darunter. Der Wiedereinstieg mit PIN ist ein Link im selben Fenster.
- [x] Einladungs-Link nutzt dieselbe Prüfung und sagt genau, warum es nicht klappt.

## v0.72.0 – Jeder Schein fliegt

- [x] **Börsen-News bewegen Geld sichtbar:** Dividende – aus der Bank fliegt jedem ein Schein ins Geld (deiner offen). Steuerprüfung – von jedem Geld fliegt ein Schein in die Bank (nur deiner offen). Marktpanik – jeder Schein fliegt verdeckt zum linken Nachbarn (deinen gegebenen und bekommenen siehst du).
- [x] **Kuhhandel-Geld landet beim Spieler:** Nachdem die Tiere gelaufen sind, fliegt das Angebot aus der Mitte zum Herausgeforderten und das Gegenangebot zum Herausforderer.
- [x] **Flotter:** Wird ein Tier umsonst vergeben, bleibt das Ergebnis nur 2 s stehen (statt 3 s); das Tier läuft schon los, während das Fenster ausblendet; kürzere Ruhe vor dem nächsten Zug. Spart rund 1,5 s pro Versteigerung.
- [x] **News-Titel passen in eine Zeile:** „Hype!“ / „Blase platzt!“ – Tier und neuer Wert stehen darunter.

## v0.71.0 – Merken statt anzeigen

- [x] **Kein Zwischenstand mehr:** Der Schalter „📊 Zwischenstand“ im Warteraum und der Knopf im Menü sind weg – wer vorne liegt, muss man sich merken (wie bei Krone und 💸).
- [x] **Verlierer-Pose:** Wer am Ende allein ganz hinten liegt, lässt auf dem Podest den Kopf hängen, über ihm hängt eine Regenwolke 🌧️ (bei 4 Spielern in seiner Zeile).
- [x] Warteraum zeigt „Börsen-Chaos (13 News)“; Projektstand und Übergabe aktualisiert.

## v0.70.0 – Alles läuft dorthin, wo es liegt

- [x] **Tiere laufen zu dir:** Wer ein Tier bekommt (Versteigerung, Spezialkarte, Ratte, Kuhhandel), zu dem läuft das ganze Tier aus der Tischmitte bis auf seinen Stapel und wird dort zur Karte. Die runde Tierkarte, die vorher zusätzlich flog, ist weg.
- [x] **Kuhhandel in zwei Schritten:** Nach dem VS laufen die Einsätze beider Spieler von ihren Stapeln in die Mitte – der Topf füllt sich, wenn sie ankommen. Nach dem Ergebnis laufen alle Tiere (mit Koffer) aus der Mitte zum Gewinner.
- [x] **Nie mehr zum Avatar:** Geld fliegt immer vom Geld des Zahlers zum Geld des Empfängers (bei dir: dein Fächer, bei Mitspielern: ihre Kartenanzahl), Tiere zu den Tierstapeln. Auch der gezogene Geldschein, der Rattentopf, das Kuhhandel-Angebot und die Rattenrunde. Der Esel-Bonus trifft weiter am Kopf – danach landet der Schein im Geld.
- [x] **Getaktet:** Erst das Tier, dann das Geld, dann wandert der Zug weiter – der Ablauf rechnet mit der neuen Laufzeit.

## v0.69.0 – Börsen-Hype

- [x] **Neue Börsen-News 🚀 „Hype!“:** Der Wert eines Tiers verdoppelt sich (×2). Das Tier wird beim Mischen ausgelost.
- [x] **Neue Börsen-News 🫧 „Blase platzt!“:** Der Wert eines Tiers halbiert sich (÷2). Börsen-Chaos hat damit 13 News.
- [x] **Kurse rechnen wie an der Börse:** Rallye, Sturz, Hype und Blase werden jetzt multipliziert statt addiert (×2 und dann ÷2 = wieder normal; +50 % und −50 % = ×0,75). Höchstens ×4, nie unter 0. Laufende Partien rechnen mit ihrem bisherigen Kurs weiter.
- [x] **Rückseiten verraten die nächste Karte:** Liegt oben im Stapel eine Börsen-News, ist die Rückseite schwarz-gold mit Kurskurve und „BÖRSE“; ein Geldschein ist grün mit 💰. Tierkarten bleiben wie gewohnt.
- [x] **Mehr merken, weniger verraten:** Keine Spitzenreiter-Krone und kein „… führt!“ mehr, kein 💸 über pleite Spielern – wer führt oder kein Geld hat, muss man sich selbst merken.
- [x] **Kurssprung-Animation:** Nach einer Kurs-News blinken alle Karten dieses Tiers (eigene Auslage, Mitspieler, Kurszettel) grün ▲ oder rot ▼, dazu eine Börsenglocke.

## v0.68.0 – Figuren mit Leben

- [x] **Ganze Tiere:** Beim Kuhhandel läuft das gewonnene Tier als ganzes Tier zum neuen Besitzer (Kuh als Kuh, Huhn als Huhn …) – mit Beinen, Schwanz, Flügeln und Koffer; auch Ratte und Quartett-Polonaise. Das Tier schaut in Laufrichtung.
- [x] **„Ka-ching!“:** Wer Geld bekommt (Verkauf in der Versteigerung, Geldschein aus dem Stapel, Rattentopf, Spezialkarte verkauft, Kuhhandel-Geld), dem regnen Münzen in den Kopf – Goldglanz, Betrag und Kassen-Klingeln.
- [x] **Starter-Figuren:** Wer keinen Shop-Avatar hat, steht jetzt als sein Profil-Tier da – großer Kopf, Pulli in Platzfarbe – statt Kopf im Kreis.
- [x] **Figuren leben:** leichtes Atmen und Kopfneigen am Platz; Mimik über dem Kopf: 💦 wer lange am Zug ist, 💢 wenn dir jemand dein Sammeltier wegschnappt oder du einen Kuhhandel verlierst, 😍 beim eigenen Quartett, 💸 ohne einen einzigen Schein.
- [x] **Debug-Modus aufgeräumt:** Das Infofenster springt beim Scrollen nicht mehr nach oben, Abschnitte lassen sich auf- und zuklappen. Auch andere Fenster (Menü, 💬, Einstellungen) behalten beim Neuzeichnen ihren Scroll-Stand.

## v0.67.0 – Emotes im Shop

- [x] Figuren-Theater-Emotes gibt es jetzt im Shop (Reiter „Emotes“): 😂 Auslachen 60, 🍯 Schleimen 60, 🥧 Torte ins Gesicht 80, 🤫 Verschwörung 100, 🌿 Baum-Runde 120 – teurer als Sprüche. Admins können alle.
- [x] Aufgeräumter Emote-Bereich: Mitspieler antippen → „Aktion mit …“ als Kacheln (Verprügeln, Auslachen, Schleimen, Torte, Verschwörung); eigene Figur → „Für alle“ (Baum-Runde). Gekaufte bunt, nicht gekaufte gesperrt mit Preis. Verprügeln jetzt direkt beim Mitspieler statt über die eigene Figur. (SQL `supabase/v0.67-emotes.sql`)
- [x] Nur Alp ist Admin (kann alle Emotes); alle anderen kaufen regulär.
- [x] Kein Abdunkeln mehr während einer Szene – die Figuren heben sich mit Lichtkante und Schatten ab.

## v0.66.0 – Knöpfe, die man versteht

- [x] Feste Farben für alle Knöpfe: **grün = du bekommst** (Zuschlag, Geld nehmen, Ratte nehmen, Spezialkarte verkaufen), **orange = du zahlst** (Bieten, Bezahlen, Selbst kaufen, Angebot/Gegenangebot, Verdeckt legen), **rot = Karte aufdecken**, **lila = Kuhhandel**, **gold = Pfänden**, **weiß = neutral**.
- [x] Beträge mit Vorzeichen und Pfeil: „+130 ⬇ bekommst du“ / „−130 ⬆“.
- [x] Gesperrte Knöpfe blass und gestrichelt – klar anders als aktive.
- [x] Der erwartete Knopf (Karte aufdecken, Zuschlag, Bezahlen) leuchtet nach 3 s sanft; nach 8 s pulsiert er wie bisher.
- [x] Legende in den Regeln.

## v0.65.0 – Zwangsversteigerung

- [x] Börsen-Chaos: neue **Handkarten** im Stapel – 2× Zwangsversteigerung, 1× Einspruch (jetzt 11 News). Aufgedeckt → verdeckt auf die Hand, du deckst gleich nochmal auf. Mitspieler sehen nur, *dass* du eine Karte hast (Bluff).
- [x] **⚖️ Zwangsversteigerung:** statt deines Zuges ausspielen („Pfänden“), Tier eines Mitspielers wählen → es wird versteigert, der Besitzer **muss verkaufen** und bekommt das Geld; bietet niemand, behält er es. Geschützt: fertige Quartette, Ratten, Spieler ohne Geld. Kein Mindestgebot – wer klug wartet, schießt Schnäppchen.
- [x] **🛡️ Einspruch:** wehrt eine Pfändung gegen dich automatisch ab (beide Karten sind dann weg).
- [x] Das Siegel „GEPFÄNDET“ klebt während der Versteigerung auf der Tierkarte; beim ersten Mal erklärt ein Hinweis die Handkarte.
- [x] Auftritt im Figuren-Theater: Gerichtsvollzieher mit Hut, Kuckuck-Siegel „GEPFÄNDET“, KLONK – bzw. Schild „EINSPRUCH!“.

## v0.64.0 – Figuren-Theater

- [x] **Ganze Figuren an jedem Platz:** Mitspieler stehen als ganze Figur auf ihrem Namensschild (ohne Shop-Avatar: Körper in Platzfarbe, Bild als Kopf) – du auch.
- [x] **Figuren-Theater:** Figuren verlassen ihren Platz (der ist dann leer), watscheln wie Pappfiguren hin und her, spielen die Szene und gehen zurück. In der Mitte sind alle gleich groß, beim Gegner hat man dessen Größe. Der Tisch wird dabei kurz abgedunkelt.
- [x] Neue Szenen für alle (Mitspieler antippen → „Aktion mit …“): 😂 **Auslachen**, 🍯 **Schleimen**, 🤫 **Verschwörung** (mit zufälligem Komplizen gegen den Angetippten), 🥧 **Torte ins Gesicht**. Deine Figur antippen → 🌿 **Baum-Runde** für alle (Schale, Gras, Drehen, Joint geht reihum, ~8 s).
- [x] Prügeln, Jubel und Pleite laufen jetzt auch mit der ganzen Figur. Pause zwischen zwei Szenen: 9 s.
- [x] Szenen gehen an alle im Raum; jedes Gerät spielt sie aus der eigenen Sitzposition.

## v0.63.2 – Geldschein-Rückseite

- [x] Liegt oben auf dem Stapel ein Geldschein, hat die Karte eine **grüne Rückseite mit Taler-Münze** statt der Kuh – man sieht vorher, ob ein Schein oder eine Tierkarte kommt (nur mit „Geldscheine im Stapel“).

## v0.63.1 – Feinschliff Intros & Esel

- [x] Duell-Intros länger: Kuhhandel/Rattenhandel 2 s, Spielstart 3 s (Schnick-Schnack-Schnuck bleibt kurz).
- [x] Im Kuhhandel-Intro steht direkt, worum es geht: „Nico will deinen Hund“ / „Test 1 will die Kuh von Test 2“ / „Du willst 2 Kühe von Mo“.
- [x] Esel-Bonus: Erst liegt nur die Karte da, dann klettert der Esel raus (Start erst, wenn die Karte offen ist – vorher konnte er schon während des Umdrehens draußen sein).
- [x] Beim Treffer steht statt „BAM!“ der Betrag (+50/+100/+200/+500); der Getroffene hält sich kurz den Kopf (Hände, Sternchen, Wackeln). Betrag bleibt immer im Bild.
- [x] Laufwege (Verprügeln, Gags) werden erst beim Zeichnen aus Sicht des Geräts bestimmt – stimmt jetzt auch nach „Sicht“-Wechsel im Debug-Modus.

## v0.63.0 – Duell-Intros & eigener Spruch

- [x] **Duell-Intro** (eigenes Design, Bewegungsprinzip wie bei klassischen Handheld-Duellen): schräge Farbflächen in Platzfarbe, Figuren sliden aus verschiedenen Richtungen rein, „VS“ mit Blitz – bei Kuhhandel, Rattenhandel, Schnick-Schnack-Schnuck und Spielstart (3 und 4 Spieler).
- [x] Antippen überspringt; ab dem 3. Duell desselben Paares nur noch kurz; im Menü „Intros aus“. Unter jeder Figur ihr Spruch, Duell-Zähler, Erzrivalen bekommen Flammen. Der Kuhhandel-Timer startet erst nach dem Intro.
- [x] „Letzte Karte!“ – Spotlight, wenn der Stapel leer wird · „Neuer Spitzenreiter!“ – Krone fliegt zum neuen Führenden.
- [x] Spielende läuft für alle gemeinsam ab und lässt sich nicht mehr überspringen: Punkte zählen, Trommelwirbel „Und der Sieger ist …“, dann Siegertreppchen.
- [x] Börsen-Chaos: **Kursrallye** zufällig +30 … +100 % (meist klein), **Kurssturz** zufällig −30 … −100 % (meist kräftig) – die Börse schadet eher, als dass sie hilft.
- [x] Verprügeln: das Profilbild des Prüglers ist leer, solange seine Figur unterwegs ist (bei allen Mitspielern).
- [x] Shop: **Eigener Spruch** (50 Dublonen) – selbst ausdenken, max. 40 Zeichen, jederzeit änderbar (SQL `supabase/v0.63-eigener-spruch.sql`).

## v0.62.0 – Alles wird lebendig

- [x] **Profilbild wird lebendig:** Figuren springen aus ihrem runden Profilbild (Kopf = Profilbildgröße) und stehen neben ihrem Platz; das Profilbild ist so lange leer. Shop-Avatare mit eigenem Körper, alle anderen bekommen einen Standard-Körper in ihrer Platzfarbe.
- [x] Avatar-Gags: **Versteigerung gewonnen** → Gewinner jubelt („Meins!“, Konfetti) · **Pleite!** → Taschen raus, Motten · **Verprügeln** → die Figur selbst läuft hin. Bei „Überboten“ bewusst keine Animation.
- [x] Tierkarten-Gags: **Ratte** klettert aus ihrer Karte und schnüffelt an jedem Geldstapel · **Quartett** → die 4 Tiere tanzen Polonaise · **Kuhhandel** → das Tier läuft beleidigt mit Koffer zum neuen Besitzer.

## v0.61.1 – Muskel-Esel & Pleite

- [x] Esel-Bonus: Ein muskulöser Esel (Sixpack, Bizeps, rote Shorts) klettert aus der Karte – sein Kopf startet genau im Kartenbild –, knüllt die Scheine und wirft jedem mit Wucht einen Papierball an den Kopf, dann plumpst er zurück in die Karte.
- [x] Neuer Gag „Pleite!“: Wer nicht zahlen kann, stülpt die leeren Hosentaschen nach außen, Motten flattern heraus.
- [x] Emote „Verprügeln“: nur noch 5 s Pause zwischen zwei Prügeleien.

## v0.61.0 – Emote „Verprügeln“

- [x] Neuer Shop-Reiter **Emotes**: „🥊 Verprügeln“ für 100 Dublonen – Admins haben es immer (SQL `supabase/v0.61-emote-pruegel.sql`).
- [x] Im Spiel: eigene Figur antippen → 💬-Fenster → „🥊 Verprügeln“ → Mitspieler wählen.
- [x] Deine Figur läuft zum Mitspieler, Comic-Prügelwolke mit POW! BAM! KLATSCH!, Sternen und Aufprall-Geräuschen, dann läuft sie zurück – alle sehen es live.
- [x] 20 s Pause zwischen zwei Prügeleien.

## v0.60.1 – Respektloser Esel

- [x] Esel-Bonus neu: Statt Geldregen schnappt sich der Esel die Scheine, knüllt sie zusammen und pfeffert jedem einzeln einen Papierball an den Kopf – BAM! ZACK! PATSCH! (mit Knüll- und Aufprall-Geräusch).

## v0.60.0 – Börsen-Chaos

- [x] Neue Spielart **📈 Börsen-Chaos** (im Warteraum einschaltbar, nie zusammen mit Turbo): 8 Börsen-News im Stapel (62 Karten).
- [x] News: Kursrallye 2× (+50 %), Kurssturz 2× (−50 %, stapelbar, nie unter 0), Dividende (+50 für alle), Steuerprüfung (höchster Schein weg), Marktpanik (zufälliger Schein verdeckt nach links), Hektik (3 Versteigerungen nur 5 s).
- [x] Aufgedeckte News erscheint groß in der Mitte – bei Steuer/Marktpanik mit deinem persönlichen Teil („Du gibst 500 ab“); danach deckt der Aufdecker nochmal auf.
- [x] Kurszettel neben dem Stapel, Tierkarten zeigen den aktuellen Wert, Wertung rechnet mit Kursen; Test-Spieler bieten nach Kurs.
- [x] Testspiel/Debug: Schalter „Börsen-Chaos“ und Abkürzung „Börsen-News als nächste Karte“; 6 neue Regeltests + 100 simulierte Komplettspiele.

## v0.59.1 – Größere Tiere

- [x] Karte und Stapel in der Mitte etwas kleiner, dafür sind deine Tiere im Regal deutlich größer (bis 118 %, vorher 82 %).

## v0.59.0 – Dein Platz wie bei den Mitspielern, nur groß

- [x] Deine Tiere stehen als Regal in **einer Reihe** direkt über deinem Geld – über die ganze Breite zwischen Knöpfen und Figur (am Ende deutlich größer als vorher); Anzahl-Plakette „2×“ liegt wie bei den Mitspielern auf der Karte; Ratten bleiben Karten.
- [x] Geld als **Hand von unten mit festen Fächern**: 0, 10, 20, 50, 100, 200, 500 haben immer denselben Platz (fehlende Werte als blasser Platzhalter) – beim Zahlen verrutscht nichts.
- [x] Deine **Figur rechts groß und immer sichtbar** (auch beim Kuhhandel und „Zeig Batzen“ – für 💬); wenn du dran bist, leuchtet es weich gelb hinter deiner Figur (kein Rahmen mehr).
- [x] Die Summe deines Geldes steht direkt rechts neben deiner Hand (Namensschild zeigt nur noch „Du“).
- [x] Sprechblasen kommen **aus dem Mund**: bei dir links aus deiner Figur, bei den Mitspielern direkt unter ihrem Bild (Zipfel zum Mund).
- [x] Karte in der Mitte etwa 8 % kleiner, damit Regal und Hand darunter Platz haben.

## v0.58.1 – Platz zwischen Karte und Figur

- [x] Deine Figur unten ist etwas kleiner, damit die große Karte bei 3 Spielern bzw. mit Hinweiszeilen nicht an ihren Kopf stößt.
- [x] Projektstand und Übergabe-Doku auf v0.58 gebracht.

## v0.58.0 – Neue Charaktere und Sprüche

- [x] 9 neue Avatare (Kopf + ganzer Körper, mit Bewegung): Kult **Mr. Passt Schon** (50), Legendär **Die dumme Kuh** (60), Selten (30): Mama Sports, Dickes Huhn, Bontje Lebkuchen, Die schmatzenden Zwillinge, Nacht-Gohan, Der schielende Mogli, Der dicke Gojo.
- [x] 7 neue Sprüche (je 10): „Ich bin das dicke Huhn und gehe heute schwimmen“, „Hey, du bist eine dumme Kuh!“, „Ich habe Hunger“, „Bau mal einen“, „Lass uns auf einen Kurzen zu den ukrainischen Nachbarn“, „Schmatz nicht!!“, „Can I ask you by any chance how old you are? 📱“.
- [x] **Zwei Sprüche gratis:** jeder kann sich im Shop zwei Sprüche kostenlos aussuchen („🎁 Gratis nehmen“).
- [x] 💬-Fenster zeigt nur noch Sprüche (die Emojis sind raus).
- [x] Dein Rahmen unten ist symmetrisch: Figur genau in der Mitte, Geld links und Tiere rechts je mittig; Debug-Knöpfe oben rechts.
- [x] „Überboten!“ erscheint direkt über dem Gebots-Schild des neuen Höchstbietenden (statt über der Karte).
- [x] SQL `supabase/v0.58-neue-charaktere.sql` (Preisliste aus dem Katalog erzeugt, Test prüft Gleichheit) – führt Alp im SQL-Editor aus (Connector getrennt).

## v0.57.1 – Preis in der Überschrift

- [x] Ergebnis-Fenster: Überschrift mit Preis („Test 2 kauft das Schaf für 140 [Schein]“, „… Spezialkarte für 3 Karten“, „… ertauscht 2× Ziege für 3 Karten“, „Du nimmst die Ratte + 3 Karten“); darunter nur noch „Test 2 → 4 Karten → Test 1“.
- [x] Neues kleines Geldschein-Zeichen für Taler (die goldene Münze bleibt den Dublonen vorbehalten).

## v0.57.0 – Wie am echten Tisch (Konzept 3)

- [x] **Dein Platz:** deine Figur sitzt unten in der Mitte – genau gegenüber dem Platz oben. Geld links (linke Hand), Tiere rechts (rechte Hand), alles im goldenen Rahmen.
- [x] Gleiche Geldscheine liegen als Stapel (×2, ×3), die Summe steht über dem Fächer.
- [x] Testspiel: Test-Spieler bekommen zufällige Shop-Avatare, dein eigener Avatar wird angezeigt.
- [x] Die 💬-Sprechblase über deiner Figur ist weg: **Tippen auf deine Figur** öffnet das Emoji-/Sprüche-Fenster.
- [x] Deine Sets zeigen die Anzahl wie bei den Mitspielern („2×“, „3×“, Quartett grün) statt „noch 1“.
- [x] **Debug (Testspiel)** – neue Abkürzungen: viel Geld, viele Tiere, Kuhhandel 2 gegen 2 vorbereiten, alle Quartette verteilen, Spiel sofort beenden (Abrechnung + Siegertreppchen). Neuer Regel-Test für „sofort beenden“.

## v0.56.1 – Testspiel zeigt deinen Avatar

- [x] Fehler behoben: Im Testspiel (Debug) wurde dein eigenes Profilbild bzw. dein Shop-Avatar nicht angezeigt, weil dein Platz dort intern „me“ heißt. Test-Spieler haben weiterhin kein Bild (sie haben kein Konto).

## v0.56.0 – Dein Platz am Tisch (Variante C)

- [x] **Deine Figur unten rechts:** dein Shop-Avatar in ganzer Figur (ohne Shop-Avatar: dein rundes Bild) mit Namensschild. Gewinnst du ein Tier, hüpft sie und das 🎉 kommt von ihr.
- [x] **💬 als Sprechblase über deiner Figur**; deine eigenen Sprüche erscheinen dort.
- [x] **Goldener Rahmen** („du bist dran“) umschließt jetzt Geld, Tiere und Figur vollständig – die Scheine sitzen höher und sind ganz sichtbar.
- [x] Fächer staucht sich passend; ab 10 Scheinen werden gleiche Werte gestapelt (×2). Viele Tiere: 2 Reihen, etwas kleiner.
- [x] Supabase: SQL führt ab jetzt Claude über den Supabase-Connector aus (Regel in AGENTS.md/CLAUDE.md, von Alp freigegeben).

## v0.55.0 – Dublonen für alle (+ Schutz der Spielstände)

- [x] **Neue Dublonen** (nach dem SQL von Alp): +2 je echter Partie, +5 je Quartett (höchstens 5), +10 für den Sieg, höchstens 60 pro Tag. Echte Partie = mindestens 3 Konten, 6 Minuten, 25 Züge.
- [x] **Siegertreppchen** zeigt deine Gutschrift dieser Partie („+2 Mitgespielt · +10 Quartette · +10 Sieg = +22“), der Kontostand wird neu geladen.
- [x] **Schutz:** Die Datenbank lässt keine erfundenen Spielstände mehr zu (neues Spiel nur im Warteraum, Mitspieler nur per Beitreten, beendete Spiele fest). Revanche läuft über eine Server-Funktion.
- [x] Ohne das neue SQL läuft alles wie bisher (+10 für den Sieg).
- [x] Anleitung: `supabase/v0.55-anleitung.md`, Hintergrund: `supabase/v0.55-sicherheit-vorschlag.md`. Neuer Test prüft SQL-Beträge gegen die App.

## v0.54.1 – Aufgeräumter Tisch

- [x] **Bezahlen:** Die Tierkarte bleibt nach der Versteigerung genau an ihrem Platz (nur der „Verkauft!“-Stempel kommt dazu). Links bleibt „Haben schon“, rechts erscheint die Kasse „Zahle … → Name“ – dort, wo vorher das Gebot stand.
- [x] **Ergebnis-Fenster:** wieder mittig, aber kompakt mit Bildern statt Text: Tier → wer es bekommt, darunter Geld: wer → wie viel → an wen. Der aufgedeckte Kuhhandel bleibt der große Auftritt.
- [x] **„Zuletzt passiert“** steht nicht mehr auf dem Tisch, sondern oben im 💬-Menü (nur das letzte Ereignis – kein Verlauf).
- [x] **Eine Kartengröße:** Stapel, Karte beim Umdrehen, Versteigerung, Ratte, Spezialkarte – alle gleich groß (vorher wurde die Karte beim Umdrehen erst kleiner, dann größer).
- [x] **Deine Sets** in voller Größe, solange sie passen; der 💬-Knopf sitzt jetzt rechts oberhalb davon, die Versionsnummer unten links.
- [x] **Du bist dran:** statt des abgeschnittenen Lichtkegels ein goldener Rahmen um deinen Platz (Geld + Tiere).
- [x] 3 Spieler: Stapel und Kuhhandel-Feld ragen nicht mehr in die Überschrift (Fund von Alp). Die Browser-Tests prüfen jetzt auch die Überschrift.

## v0.54.0 – Avatare leben + Siegerehrung

- [x] **Jubel:** Wer bei Versteigerung, Spezialkarte oder Kuhhandel das Tier bekommt, dessen Avatar springt kurz mit 🎉 über seinem Platz (Shop-Avatar in ganzer Figur, sonst der runde Kopf).
- [x] **Siegertreppchen:** Shop-Avatare stehen in ganzer Figur auf dem Podest, springen auf, der Sieger hüpft weiter. „+10 Dublonen“ am Sieger (nur in echten Partien, nicht im Testspiel).
- [x] Neue Browser-Tests: Podest mit Avataren (3 und 4 Spieler).

## v0.53.0 – Größere Karten

- [x] Deine Tierreihe steht jetzt rechts neben deinem Geldfächer (zwei Reihen, wenn es viele sind) – antippen für Kuhhandel wie bisher.
- [x] Dadurch wird die Tischmitte frei: Stapel, Tierkarte bei Versteigerung, Ratte und Spezialkarte sind **40 % größer** – in allen Phasen gleich groß.
- [x] Viele Geldscheine: der Fächer staucht sich, damit der erste Schein nicht unter dem „Kuhhandel“-Knopf liegt. Viele Tiere: höchstens 2 Reihen, dann kleiner (beides von den Browser-Testpartien gefunden).
- [x] Geprüft: alle Ansichten in 4 Handygrößen, mit 3 und 4 Spielern, ohne Überdeckungen.

## v0.52.2 – Feinschliff

- [x] **3 Spieler:** Das Kuhhandel-Feld überdeckt nicht mehr den „Abbrechen“-Knopf; beim Rattenhandel-Antworten nicht mehr dein Geld und nicht die Überschrift.
- [x] **Ruhigerer Tisch:** Handelbare Tiere bei den Mitspielern haben einen festen Goldrand statt zu pulsieren. Bewegung bleibt nur für: wer dran ist, Stapel, Hauptknopf, Gebot/Zeit.

## v0.52.1 – Geld wandert über die Mitte

- [x] **Rattenrunde:** Wer eine Karte legt, dessen Schein fliegt verdeckt vom Platz (bzw. aus deinem Fächer) in den Topf in der Mitte.
- [x] **Ratte nehmen:** Der ganze Topf fliegt aus der Mitte zum Nehmer (bei dir offen in den Fächer) – nicht mehr aus den Händen der anderen.
- [x] **Kuhhandel/Rattenhandel:** Nach dem „KUHHANDEL!“-Auftritt fliegt das Angebot vom Platz in die Mitte; erst dann liegen die Scheine dort.
- [x] Geldschein ziehen kam schon aus der Mitte – unverändert.

## v0.52.0 – Avatare mit ganzem Körper

- [x] Alle 14 Shop-Avatare haben jetzt einen ganzen Körper mit eigener Kleidung und Requisite (Aktenkoffer, Zepter, Krücke, Handy …).
- [x] **Shop:** Die Figuren stehen komplett auf einem Podest in der Farbe ihrer Stufe.
- [x] **Startseite:** Dein aktiver Avatar steht groß rechts neben dem Tisch; Tippen öffnet den Shop. Ohne Avatar: „? Avatar holen“.
- [x] Am Spieltisch bleibt der runde Kopf (Platz).
- [x] Neuer Test: jeder Avatar hat Kopf, Körper und Bewegung.

## v0.51.0 – Turbo-Spielart

- [x] **⚡ Turbo** im Warteraum einschaltbar (Gastgeber): nur 7 Tierarten (ohne Hahn, Gans, Katze), Versteigerung 6 s statt 10 s, Kuhhandel-Bedenkzeit 12 s statt 20 s. Eine Partie ist etwa halb so lang.
- [x] Am Stapel steht „⚡ Turbo“, damit alle wissen, welche Spielart läuft.
- [x] Klassisch bleibt unverändert. Neue Regel-Tests: 100 Turbo-Komplettspiele.
- [x] **Esel:** echter Geldregen über den ganzen Tisch. **Ratte:** ein Rudel aus drei Ratten flitzt vorbei.
- [x] **📰 Was ist neu?** in den Einstellungen – nach einem Update erscheint es einmal automatisch.

## v0.50.0 – Neuer „Wer ist dran“-Anzeiger

- [x] **Kein wandernder gelber Kreis mehr.** Der Platz, der dran ist, leuchtet einmal hell auf und glimmt dann ruhig golden weiter.
- [x] **Überschrift klappt um** wie eine Anzeigetafel und trägt die Farbe des Spielers, der dran ist.
- [x] **Du bist dran:** dein Tischrand unten leuchtet golden.

## v0.49.0 – Kult-Avatare, Dublonen-Münze, einheitliche Größen

- [x] **3 neue Kult-Avatare (je 50):** Der verletzte Bennet, Der schreiende Nico, Der quasselnde Alp.
- [x] **Dublonen-Münze** statt „D“ – im Shop und neben deinem Namen.
- [x] **Einheitlicher Tisch:** Stapel und Tierkarte (Versteigerung, Ratte, Spezialkarte) haben jetzt dieselbe Größe, die Überschrift oben ist immer gleich groß – nichts „springt“ mehr zwischen den Phasen.
- [x] Hintergrund: automatischer Größen-Test, Demo-Ansichten auch mit 3 Spielern (`?p=3`).

## v0.48.1 – Shop schöner, 💬-Menü mit Emojis

- [x] **Shop neu:** zwei Reiter „Avatare“ und „Sprüche“, große Avatar-Karten mit Seltenheit, Sprüche als Sprechblasen. Nichts wird mehr abgeschnitten – bei wenig Platz wird gescrollt.
- [x] **💬-Menü:** oben 8 Emojis zum schnellen Reagieren (😂 👍 👎 😱 🤑 🙄 🔥 🐮), darunter deine gekauften Sprüche, dann die Standard-Sprüche, ganz unten die Karten.
- [x] **Sprechblasen am Tisch:** runder, mit Schatten, längere Sprüche brechen um; Emojis erscheinen groß ohne Kasten.

## v0.48.0 – Shop: Dublonen, Börsen-Avatare und Sprüche

- [x] **Shop geöffnet:** Startseite → 🛒 Shop. 11 eigene Börsen-Avatare (Selten 30 D, Episch 40 D, Legendär 60 D) und 8 Sprüche (10 D, „Ich habe nur gute Ideen“ 20 D).
- [x] **Dublonen:** Jeder startet mit 0. Für jeden Sieg gibt es 10 Dublonen (einmal pro Spiel). Der Kontostand steht neben deinem Namen.
- [x] **Gekaufter Avatar** ersetzt dein Profilbild – auf der Startseite, im Warteraum und am Spieltisch, für alle sichtbar.
- [x] **Gekaufte Sprüche** erscheinen im 💬-Menü am Tisch.
- [x] Preise und Käufe werden in der Datenbank geprüft (man kann nichts doppelt oder ohne genug Dublonen kaufen).

## v0.47.2 – Kleine Layout-Fehler (von den neuen Browser-Tests gefunden)

- [x] **Warteraum auf flachen Handys (800×360):** „SPIEL STARTEN“ war unten angeschnitten – passt jetzt ganz ins Bild.
- [x] **Kuhhandel-Auswahl (Schritt 1):** überdeckte auf flachen Handys ein Stück der Plätze links/rechts. Die Tier-Kärtchen sind dort jetzt etwas kompakter (Bild + Wert, ohne Tiernamen).
- [x] **Neu im Hintergrund:** automatische Browser-Tests bei jedem Pull Request – alle Ansichten in 4 Handy-Größen und komplette Test-Partien.

## v0.47.1 – Startseite symmetrisch

- [x] „＋ Neues Spiel“ und „🔑 Mit Code“ stehen jetzt nebeneinander mittig unter dem Tisch statt rechts daneben – der Tisch steht genau in der Mitte.

## v0.47.0 – Neue Startseite „Tisch“

- [x] **Börsenticker** läuft oben über die ganze Breite.
- [x] **Das Spiel liegt auf dem Tisch:** groß in der Mitte auf dem Filz – mit den Spielern und freien Plätzen („Platz nehmen“). Dein laufendes Spiel zuerst („Du bist dran!“ → „Weiter spielen“). Mehrere Spiele: mit ‹ › blättern.
- [x] Daneben „＋ Neues Spiel“ und „🔑 Mit Code“.
- [x] **Leiste unten wie in einer App:** Spielen · Shop (kommt mit dem nächsten Update) · Bestenliste · Statistik · Regeln · Einstellungen.
- [x] **⚙️ Einstellungen** in einem Fenster: Profilbild, Aussehen, Benachrichtigen (Schalter), Als App, Meine Statistik, Admin (nur Admins), Abmelden. Die vielen Knöpfe auf der Startseite sind weg.
- [x] Oben rechts dein Bild und Name – antippen ändert das Profilbild.
- [x] Testspiel (Debug) liegt als letzter Tisch zum Durchblättern.

## v0.46.0 – Kuhhandel: der Einsatz ist sichtbar

- [x] **Topf in der Mitte:** Statt einer Karte mit „um 2“ liegen alle eingesetzten Tierkarten beider Seiten in der Mitte – bei „um 2“ also 4 Karten. Darunter „2 gegen 2 · Gewinner bekommt alle 4“ (Rattenhandel: „Verlierer bekommt alle“).
- [x] **Einsatz je Seite:** Jede Seite zeigt ihre eingesetzten Karten, wie viele sie behält („+1“) und was sie hätte, wenn sie gewinnt („gewinnt → 4× Gans · Quartett!“).
- [x] Gilt beim Angebot machen, beim Antworten, beim Zuschauen und im Ergebnisfenster.
- [x] **Geldtausch im Ergebnisfenster:** Nach dem Aufdecken rutschen die beiden Geldstapel sichtbar auf die andere Seite. Danach fliegt nur noch das Tier – kein doppelter Geldflug mehr, die Pause nach dem Kuhhandel ist rund 1,5 s kürzer. Dein neues Geld erscheint beim Schließen im Fächer und leuchtet kurz.
- [x] „Kann nicht zahlen“ mit sehr vielen Scheinen: die Scheine werden zusammengefasst („10 ×8“), damit das Feld nicht in deine Tierreihe wächst (vom Test gefunden).
- [x] Spezialkarte bezahlen mit vielen Karten (z. B. 10): die Felder liegen in einer Reihe statt in zwei, damit sie nicht in deine Tierreihe ragen (vom Test gefunden, gab es auch schon live). Kuhhandel-Antwortfeld etwas kompakter für flache Handys.
- [x] Neue Demo-Ansichten: `tradeum2` (Kuhhandel um 2), `cantpaymany`, `sppay10`.

## v0.45.0 – Geld in der Hand, große Momente

**Dein Geld kommt und geht sichtbar aus deiner Hand**
- [x] **Bezahlen:** Genau deine Scheine schieben sich kurz hoch und fliegen dann offen aus dem Fächer zum Empfänger. Bis dahin bleiben sie in der Hand, die Summe daneben stimmt jederzeit.
- [x] **Bekommen:** Die Scheine fliegen offen in deinen Fächer, erscheinen erst bei der Landung und leuchten kurz.
- [x] Bei Mitspielern bleiben es Rückseiten (ihr Geld ist verdeckt).
- [x] Flüge starten jetzt sicher mit dem gemessenen Ziel (in manchen Browsern konnte ein Flug sonst am Startplatz hängen bleiben).

**Ratte**
- [x] Dein niedrigster Schein ist vorgewählt – nur noch „Verdeckt legen“ drücken oder einen anderen antippen. „Ratte nehmen“ bleibt getrennt in der Mitte.

**Neue Einstellung im Warteraum**
- [x] **💰 Geld zählt am Ende:** Übriges Geld wird zu den Punkten addiert (nicht multipliziert). Steht in der Abrechnung, auf dem Siegertreppchen („+300“) und in der Rechnung.

**Große Auftritte – nur bei besonderen Ereignissen** (gleicher Stil wie „KUHHANDEL!“, höchstens einer pro Ergebnis)
- [x] **GLEICHSTAND!** – Kuhhandel mit Differenz 0: der Herausforderer holt das Tier umsonst.
- [x] **BLUFF!** – Kuhhandel mit lauter Nullen gewonnen (sehen nur die beiden Beteiligten, die Beträge bleiben sonst geheim).
- [x] **GESCHENKT!** – niemand buzzert, die Spezialkarte gibt es umsonst.
- [x] **QUARTETT!** – das vierte Tier.
- [x] **RATTENKÖNIG!** – einer hat alle Ratten und muss ein Quartett blockieren.

## v0.44.0 – Kuhhandel: klarer auswählen

- [x] **Schritt 1 – ein Fenster:** „Mit wem, um welches Tier?“ – oben die Gegner, darunter große Kärtchen nur mit den Tieren, die ihr beide habt. Jedes Kärtchen zeigt Wert, „um 1/2“ und wie viele ihr habt („Du 3 · Lea 1“).
- [x] **Gegner auch direkt am Platz antippen:** mögliche Gegner sind gestrichelt umrandet („antippen“), der gewählte leuchtet („✓ gewählt“).
- [x] **Schritt 2 – Geld:** Gegner und Tier stehen fest, nur noch Scheine wählen. „Gegner/Tier ändern“ führt zurück.
- [x] Die verwirrende zweite Tierreihe (deine Tiere, nicht antippbar) ist weg.
- [x] Eigenes Set antippen (wenn du dran bist) springt wie bisher direkt zu Schritt 2.

**Fester Ablauf nach jedem Ergebnis** (aus den echten Flügen berechnet, nicht mehr geschätzt)
- [x] Fenster zu → das Tier fliegt → erst wenn es gelandet ist, fliegt das Geld (beim Kuhhandel erst das Angebot hin, wenn es angekommen ist das Gegenangebot zurück) → 0,7 s Ruhe → **dann** wandert der gelbe „dran“-Rahmen → erst danach ist „Karte aufdecken“ frei.
- [x] Fenster früher wegtippen: der ganze Ablauf rückt einfach vor, die Reihenfolge bleibt.
- [x] **Geld fliegt in einem Zug** vom Zahler zum Empfänger – kein Halt mehr in der Mitte.
- [x] Gemessen in Test-Partien: der Rahmen startet jetzt immer frühestens 0,7 s nachdem der letzte Schein gelandet ist (vorher oft, während das Geld noch flog).

**KUHHANDEL!**
- [x] Startet jemand einen Kuhhandel, erscheint bei allen kurz ein großes „KUHHANDEL!“ (bzw. „RATTENHANDEL!“): die beiden Spieler fliegen aufeinander zu, darunter „um 2× Kuh“. Dauert 1,5 s und blockiert nichts.

## v0.43.1 – Ruhigerer Ablauf

- [x] **Kuhhandel-Fenster:** Alle Scheine werden sicher aufgedeckt (vorher blieben auf manchen iPhones einzelne Scheine verdeckt).
- [x] **Gelber „dran“-Rahmen** wandert erst zum nächsten Spieler, wenn Tier und Geld gelandet sind – nicht mehr mittendrin.
- [x] **Richtige Anzahl:** Es fliegen so viele Scheine, wie wirklich bezahlt werden (vorher höchstens 5). Tierkarten: so viele, wie den Besitzer wechseln (beim Kuhhandel um 2 also 2).
- [x] Weniger Gelb auf dem Feld: das kurze Leuchten am Platz des neuen Tierbesitzers ist wieder weg.
- [x] Kuhhandel-Fenster: „Du bekommst 300 · Nico bekommt 560“ (vorher fehlte das zweite „bekommt“).
- [x] Kuhhandel vorbereiten: die Felder erscheinen sanfter und stoßen beim Auftauchen nicht mehr kurz an die Plätze.

## v0.43.0 – Klarere Ergebnisse, schneller bezahlen

**Ergebnis-Fenster nebeneinander**
- [x] **Kuhhandel als Duell:** Links der Herausforderer, rechts der Gegner, das Tier in der Mitte („VS“). Jeder hat ein eigenes Feld mit großen Scheinen und großer Summe.
- [x] Der Gewinner bekommt einen grünen Rahmen und das Schild „gewinnt“ (beim Rattenhandel „ist sie los“), der Verlierer wird leicht ausgegraut – erst nachdem die Scheine umgedreht sind.
- [x] Die **Differenz** steht groß in der Mitte (sehen auch Zuschauer). Bei Gleichstand steht da, wer gewinnt; Beteiligte sehen „Du bekommst 60 · Nico 100“.
- [x] Angenommenes Angebot im selben Stil: „bietet 60“ – ✓ – „nimmt an“.
- [x] **Versteigerung und Spezialkarte** im selben Stil: links wer kauft und zahlt (mit Schild „kauft“ / „kauft selbst“), rechts wer das Geld bekommt.
- [x] **Ratte genommen:** Wer sie nimmt, sieht die gewonnenen Scheine offen mit Summe; die anderen nur die Anzahl.
- [x] In den ersten Runden steht „Tippen zum Schließen“ im Fenster.

**Ablauf**
- [x] **Erst das Tier, dann das Geld:** Das Tier wandert zum neuen Besitzer (sein Platz leuchtet kurz auf), danach fliegt das Geld. Beim Kuhhandel erst das Angebot hin, dann das Gegenangebot zurück.
- [x] **Buzzer:** Sobald jemand buzzert, bleibt die Zahl stehen (mit Namen) und der Countdown tickt nicht weiter. Die kurze Zeit zum Gleichziehen läuft unsichtbar weiter.

**Flotter**
- [x] Ergebnis-Fenster stehen etwas kürzer (Versteigerung 3 s, Spezialkarte/Ratte 3,5 s) – „Karte aufdecken“ wird erst frei, wenn Tier und Geld gelandet sind.
- [x] Spezialkarte: „Zeig Batzen!“ nur noch 3 s, „Achtung“ 2 s (vorher 5 s und 3 s).
- [x] Auktionator lässt sich Zeit: nach 8 s steht bei ihm „Alle warten auf dich“ und die Knöpfe pulsieren; die anderen können ihn schon nach 12 s anstupsen (sonst 20 s).
- [x] „Passend wählen“ erscheint beim Bezahlen nur noch, wenn nichts vorgewählt ist oder du die Auswahl geändert hast.

**Bedienung**
- [x] **Bezahlen:** Passen deine Scheine genau (mit höchstens 5 Scheinen), sind sie schon vorgewählt – nur noch „Bezahlen“ drücken. Bei der Spezialkarte sind die kleinsten Scheine vorgewählt. Passt nichts genau, wählst du selbst. Die Auswahl lässt sich vorher ändern.
- [x] **Ratte:** Schein zweimal schnell antippen legt ihn direkt in die Mitte.
- [x] Viele Scheine im Bezahl- oder Angebotsfeld liegen in einer überlappenden Reihe, statt nach unten in deine Tierreihe zu wachsen. „Zeit abgelaufen“ sitzt am Kartenrand statt auf deiner Tierreihe.
**Spielende**
- [x] **Abrechnung:** Bevor das Siegertreppchen kommt, werden die Punkte einzeln hochgezählt – vom letzten Platz bis zum Sieger, mit Trommelwirbel; beim Sieger Glitzer und Fanfare. Antippen überspringt.
- [x] **Neue Auszeichnungen im Börsenbericht:** 🃏 Bluffer (Nullen in gewonnenen Kuhhandeln), 🌧️ Pechvogel (Kuhhandel knapp verloren), 💶 Trinkgeld-König (am meisten überzahlt), 🤏 Geizhals (oft geboten, nie hoch). Die Liste lässt sich scrollen.

- [x] Neue Demo-Ansichten: `tradeseen`, `tradetie`, `traderatresult`, `specialhit`, `paynew`, `?ev=ratgot`, `?ev=specialself`.

## v0.42.0 – Ganzer Bildschirm

- [x] **Der Tisch füllt jetzt den ganzen Bildschirm:** Bisher war er ein fester Rahmen, der oben/unten (iPhone) bzw. links/rechts (breite Handys) Platz verschenkt hat. Jetzt kleben Plätze, Menü, 💬, deine Knöpfe und dein Geld an den Rändern, die Mitte bekommt die zusätzliche Höhe bzw. Breite. Kamera-Aussparung und Home-Balken bleiben frei.
- [x] Dadurch keine Überlappungen mehr spät im Spiel (viele Tiere, viel Geld): Stapel/Versteigerungskarte an deiner Tierreihe, Kuhhandel-Felder im Geld-Fächer, „Zeig Batzen“-Stapel auf deinem Geld.
- [x] „… bald nur noch Kuhhandel“ neben dem Stapel bricht um und ragt nicht mehr in den Platz rechts.
- [x] Debug: `?spaet=1` startet das Testspiel kurz vor Schluss (alle haben viele Tiere) – zum Prüfen voller Plätze.

## v0.41.0 – Ruhiger aufdecken, einheitliche Knöpfe

- [x] **Aufdecken ohne Springen:** Die Karte wächst direkt aus dem Stapel, dreht sich um und bleibt genau dort liegen, wo sie versteigert wird (vorher rutschte sie erst nach unten und sprang dann nach oben).
- [x] **„Du führst“ steht jetzt im Gebots-Schild** („🔨 Du führst 200“) statt neben dem Geld – der Geld-Fächer bleibt an seinem Platz.
- [x] **Alle Entscheidungs-Knöpfe in derselben Form:** Zuschlag, Verkaufen, Ratte nehmen, Annehmen und Gegenangebot sehen jetzt aus wie „Selbst kaufen“ und „Karte aufdecken“ (weiße bzw. rote Pille, kleine Überschrift, Betrag darunter).

## v0.40.0 – Glitzer

- [x] **Gezogener Geldschein wird wieder groß gezeigt:** Nach „Niemand bietet – … umsonst“ (oder Spezialkarte umsonst) wurde der nächste Geldschein nicht mehr angezeigt. Behoben.
- [x] **Glitzer:** 100er, 200er und 500er funkeln beim Ziehen (Glanzstreifen, Sterne, 500er golden umrandet, helles Funkel-Geräusch).
- [x] Schwein, Kuh und Pferd: nach dem Umdrehen ein Funkenregen, während der Versteigerung glitzern sie ruhig weiter. Die große Karte liegt beim Aufdecken jetzt über deinen Tieren.
- [x] Bei 3 Spielern mit vielen Tieren ragte „… versteigert“ in den Platz oben – die Tischmitte rückt jetzt automatisch nach unten.
- [x] Geld-Summe rutscht nicht mehr unter den schräg liegenden letzten Schein.

## v0.39.0 – Spielgefühl

- [x] **Kuhhandel aufdecken wie am Tisch:** Im Ergebnis-Fenster drehen sich beide Stapel Schein für Schein um, erst dann steht der Gewinner fest (Unbeteiligte sehen nur die Rückseiten).
- [x] Letzte 3 Sekunden der Versteigerung: Tick-Ton und pulsierender Ring.
- [x] „⚡ Letzte Karte im Stapel!“ und „🐮 Stapel leer – ab jetzt nur noch Kuhhandel!“ werden angesagt.
- [x] Dein Gebot führt: Geld-Fächer schimmert golden, „🔨 Du führst“.
- [x] Esel-Bonus: Es regnen Scheine auf alle Plätze, mit Klingeln.
- [x] Tiergeräusche beim Aufdecken (Kuh, Esel, Hahn, Ratte) – Platzhalter, eigene Aufnahmen können in js/voices.js eingetragen werden.
- [x] Teure Karten (Schwein, Kuh, Pferd): Trommelwirbel, Karte zittert erst und leuchtet nach dem Umdrehen.
- [x] Ratte aufgedeckt: Eine kleine Ratte huscht über den Tisch.
- [x] Großes Gebot (+100 oder mehr auf einmal): „Wow!“ am Gebots-Schild.
- [x] Reaktionen fliegen sichtbar vom Absender zum Empfänger.
- [x] Gegner mit 3 von 4 Karten: Das Kärtchen am Platz glimmt.
- [x] Neue Schalter im Warteraum (Gastgeber, standardmäßig aus): **Bedenkzeit im Kuhhandel** (20 s Uhr, keine automatische Entscheidung) und **Zwischenstand im Menü** (nur offene Quartette, Geld zählt nicht).
- [x] Neues Aussehen „Winter“ mit Schnee-Muster.
- [x] Revanche: Wer zuletzt war, fängt an.
- [x] Der goldene „dran“-Rahmen wandert erst weiter, wenn das Ergebnis-Fenster zu ist und Karte und Geld geflogen sind (vorher sprang er zu früh).
- [x] Warteraum mit „Geldscheine im Stapel“ passt wieder ohne Scrollen aufs Handy (Schalter sitzen rechts neben der Überschrift).
- [x] Spürbarer: eigene Vibrations-Muster (überboten, Zuschlag, Herausforderung, Quartett, kann nicht zahlen, du bist dran); auf dem iPhone ein kurzer Impuls über einen Trick (iOS 18+, noch auf echten Geräten zu testen).

## v0.38.0 – Knöpfe dort, worum es geht

- [x] Versteigerung (Auktionator nach Ablauf): „Zuschlag an Nico · 130“ sitzt beim Gebots-Schild rechts neben der Karte, „Selbst kaufen“ bleibt unten links – weit auseinander.
- [x] Spezialkarte (Aufdecker entscheidet): „Verkaufen – Nico zahlt dir 7 Karten“ sitzt neben der Karte, „Selbst kaufen“ unten links.
- [x] Rattenrunde: „Ratte nehmen“ sitzt beim Stapel der gelegten Karten in der Mitte, „Verdeckt legen“ unten links beim Geld.
- [x] Bieten: „Passen“ ist kleiner und deutlich abgesetzt von den Gebotsknöpfen.

## v0.37.1

- [x] Kuhhandel beantworten: „Annehmen – Geld nehmen“ sitzt jetzt beim Geld des Herausforderers, „Gegenangebot“ bei deinem eigenen Geld – weit auseinander, kein Vertippen mehr. Auf dem Knopf steht, was passiert („1× Hund geht an Nico“ bzw. „1 Karte · 50 bieten“). Der Knopf „Ehrlich & männlich!“ im Kuhhandel ist weg – den Spruch gibt es weiter über 💬.
- [x] Rattenhandel: In der Mitte steht wieder „um 1“ (der Text „loswerden“ passte nicht auf das Schild).

## v0.37.0 – Kuhhandel deutlicher und schneller

- [x] Kuhhandel: Das umkämpfte Tier steht groß in der Mitte zwischen beiden Seiten („um 2“, bei Ratten „2× loswerden“) – für Herausforderer, Gegner und Zuschauer gleich. Das gebotene Geld steht groß da („3 Karten · verdeckt geboten“).
- [x] Schneller: Kuhhandel-Ergebnis 4 s statt 6 s; wenn der Stapel leer ist (nur noch Kuhhandel) nur 3 s – Sperre entsprechend kürzer.
- [x] Eigenes Tier-Set antippen, wenn du dran bist: Kuhhandel um dieses Tier öffnet sich direkt; handelbare Sets leuchten. Geht keiner: „Keiner sonst hat Esel“.
- [x] Im Spiel lässt sich kein Text mehr markieren (kein „Kopieren/Nachschlagen“-Menü beim langen Drücken).

## v0.36.0 – Börsen-Look, Börsenbericht, Rattenrunde im Ergebnis-Fenster

- [x] Rattenrunde kommt ins Ergebnis-Fenster („Lea nimmt die Ratte · + 3 Karten“); die gelegten Scheine fliegen beim Schließen zum Nehmer, Aufdecken ist so lange gesperrt.
- [x] Kurstafel zeigt echte Zahlen aus euren Spielen: letzter Sieg, Siege je Spieler (▲ zuletzt gewonnen), Rekord, teuerster Kauf – dazu die Tierpreise.
- [x] Warteraum: Kurstafel neben dem Titel; wer einsteigt, springt auf seinen Platz und „Mo ist an der Börse eingestiegen“ wird kurz eingeblendet.
- [x] Börsen-Rahmen in Gold statt Holz (Startseite, Warteraum, Spielende, Aussehen-Vorschau).
- [x] Spielende: größere Quartett-Symbole, die Rechnung des Gewinners steht direkt da (Antippen zeigt die eines anderen).
- [x] „Rückblick“ heißt jetzt **Börsenbericht** – mit Symbolen, neu „Pleitegeier“ (wer am wenigsten Geld übrig hat) und Knopf **Teilen** (schickt den Bericht als Text, z. B. in die WhatsApp-Gruppe).
- [x] Einladungslink zeigt beim Teilen eine Vorschau („Komm an die Tier Börse! 🐮📈“ mit Kuh-Bild).
- [x] Aufgeräumt: rund 230 ungenutzte Gestaltungsregeln entfernt – Aussehen bleibt gleich (per Bildvergleich geprüft).

## v0.35.0 – Team Rockets Tier Börse

- [x] Das Spiel heißt jetzt **Team Rockets Tier Börse**: neuer Startbildschirm mit Kurstafel mit laufenden Tierpreisen, Spruch „Kaufen. Bluffen. Kuhhandeln.“ – auch Anmeldeseite, Seitentitel, App-Name auf dem Homescreen und Einladungstext.
- [x] „Karte aufdecken“ und Kuhhandel (auch über die Kärtchen am Platz) sind erst frei, wenn das Ergebnis-Fenster abgelaufen ist (Versteigerung 4 s, Spezialkarte 4,5 s, Kuhhandel 6,5 s) – der Balken im Knopf zeigt die Wartezeit. Wegtippen schließt nur das eigene Fenster, die Sperre bleibt, damit alle anderen das Ergebnis sicher sehen. Test-Spieler warten genauso.
- [x] Ergebnis-Fenster dunkeln den Tisch nicht mehr ab – vorher wurde nur das Spielfeld dunkel und oben/unten blieb ein heller Rand stehen.

## v0.34.0 – flüssiger, ein Ergebnis-Fenster, Bezahlen im Fächer

- [x] **Ein Ergebnis-Fenster für alles:** Versteigerung, Spezialkarte und Kuhhandel sehen gleich aus – Karte links, rechts Art, Ergebnis und wer wem zahlt („Du → 120 → Lea“). Grüner Rahmen = gut für dich.
- [x] Quartett steht als Abzeichen direkt im Fenster (kein zweites Fenster mehr).
- [x] Beim Schließen fliegt die Karte aus dem Fenster ins Set, das Geld vom Zahler zum Empfänger. Antippen schließt sofort; deckt jemand die nächste Karte auf, macht das Fenster Platz.
- [x] „Kann nicht zahlen“ im gleichen Rahmen (rot).
- [x] Weg: gelbes Zuschlag-Schild, weißes „Was ist passiert“-Fenster, gelbes Esel-Fenster (steht alles schon in der Infozeile bzw. am Tisch). Beim Bezahlen liegt ein „Verkauft!“-Stempel auf der Karte.
- [x] Infozeile leuchtet kurz auf, wenn etwas Neues drinsteht.
- [x] **Bezahlen, Kuhhandel und Ratte direkt im Geld-Fächer:** Schein antippen → er springt ins Feld, im Feld antippen → zurück. Ratte: Schein antippen (hebt sich), dann „Verdeckt legen“.
- [x] Gebots-Blasen der oberen Plätze erscheinen neben dem Profil statt oben abgeschnitten; bietet jemand gleich nochmal, hüpft seine Blase nur.
- [x] Profile am Tisch einheitlich: Name und Status immer gleich breit, das Band kommt ohne Lücke aus dem Kreis (auch bei „versteigert“, „Aufdecker“ usw.). Wer dran ist, zeigt der goldene Rahmen um den ganzen Platz.
- [x] Standard-Aussehen jetzt Nachtblau mit Filz (wer sein Aussehen schon selbst gewählt hat, behält es; „Zurück auf Empfehlung“ unter Aussehen holt den neuen Standard).
- [x] Flüssiger: Dauer-Animationen (Wackeln am Stapel, Leuchten, Sanduhr) springen beim Neuzeichnen nicht mehr auf Anfang; Konfetti und Leuchten laufen auf dem Grafikchip; einheitliche Bewegungen.

## v0.33.2

- [x] Zeile „Was zuletzt passiert ist“ deutlich kleiner und immer einzeilig – der Ziehstapel rutscht nach oben und überdeckt deine Tier-Sets nicht mehr.
- [x] 💬-Knopf (Reaktionen) sitzt jetzt unten rechts statt oben links neben dem Menü – wirkt nicht mehr wie ein Teil von Nicos/linkem Platz.

## v0.33.1

- [x] Dezente Pfeile ↻ zwischen den Plätzen zeigen dauerhaft die Spielrichtung.
- [x] „+200“ (Geldschein) beim linken Platz verdeckt den 💬-Knopf nicht mehr.
- [x] Kürzere Statuszeilen am Platz, bleiben einzeilig: „Buzz 6“, „kein Buzz“, „🤖 Bot“.
- [x] Unten links kein doppeltes „Du versteigerst …“ mehr (steht schon oben im Schild).
- [x] Sprechblase an dich rutscht beim Bezahlen, Kuhhandel und in der Rattenrunde neben deine Geldauswahl statt darüber.
- [x] Kleine Handys (z. B. iPhone SE): Tier-Kärtchen der Mitspieler etwas größer.

## v0.33.0 – Sitzordnung wie am echten Tisch

- [x] Mitspieler sitzen jetzt um den Tisch: links, oben, rechts (bei 3 Spielern oben links und oben rechts), du unten. Gespielt wird im Uhrzeigersinn – links von dir ist als Nächstes dran.
- [x] Der Tisch nutzt die volle Breite; dein eigenes Profil ist weg (dein Geld und deine Tiere liegen ja vor dir).
- [x] Der Zug wandert sichtbar: ein goldener Schein gleitet vom alten zum neuen Platz; wer dran ist, dessen Platz leuchtet.
- [x] Gebote springen am Platz des Bieters auf, wer gepasst hat, wird grau.
- [x] Rattenrunde: Die gelegten Karten liegen sichtbar vor jedem Platz; wer die Ratte nimmt, zu dem fliegen alle Stapel.
- [x] Gekaufte Tiere, Geld und Esel-Bonus fliegen genau zum Platz (Ziel wird gemessen, nicht mehr fest eingestellt).
- [x] 💬-Knopf neben dem Menü für „Reaktion an alle“; Sprechblasen an dich erscheinen über deinem Geld, Sprechblasen an andere unter ihrem Platz.
- [x] „Erst ab N“ steht beim Buzzer auch schon während „Gleich …“; nach „keine N Karten“ bei der Spezialkarte kurze Zeile statt großer Scheinreihe (die Scheine zeigt das große Fenster).
- [x] Debug-Knöpfe unten rechts. Einmaliger Hinweis zur neuen Sitzordnung beim ersten Spiel.
- [x] Fehler behoben: „Achtung … 10“ lag als unsichtbare Fläche über dem ganzen Tisch.
- [x] „Anstupsen“ / „Für X übernehmen“ sitzen jetzt direkt unter bzw. neben dem Platz und verdecken keinen Namen; lange Namen werden mit „…“ gekürzt.

## v0.32.2

- [x] Dein Geld in der Hand ist weiter sichtbar (rund 90 % jeder Karte statt gut 60 %). Sonst hat sich nichts verschoben – per Bildvergleich in 36 Spielsituationen geprüft: nur der Geldfächer ist anders.

## v0.32.1

- [x] Spielfeld ist jetzt wirklich ein durchgehendes Bild über den ganzen Bildschirm: kein versetzter Streifen mehr oben/unten (bzw. links/rechts), Muster läuft lückenlos durch, die Spielerleiste reicht bis zum Rand. Auf allen Bildschirmgrößen und beim Drehen/Größe ändern.

## v0.32.0

- [x] Ein durchgehendes Spielfeld (Variante C): kein Holzrahmen und kein roter Rand mehr im Spiel – der ganze Bildschirm ist Tisch, die Mitspieler stehen rechts auf einer leicht abgedunkelten Leiste. Alle Knöpfe, Karten und Fenster bleiben genau an ihrem Platz.
- [x] „Aussehen“ angepasst: Vorschau und Vorlagen zeigen das neue Spielfeld; „Hintergrund“ gilt jetzt für Startseite & Menüs (Punkt in der Vorlage).
- [x] Deutlichere Texte beim Kaufen: Schild „Nico kauft das Schwein von Alp für 60!“ (bzw. „… selbst für 60!“, „Niemand bietet – Alp bekommt die Gans umsonst“). Bildzeile: „Nico hat Schwein [Bild] von Alp für 60 gekauft“, „Alp hat Schwein selbst gekauft – zahlt 60 an Nico“, „Du hast 2× Kuh von Lea ertauscht“, „Nico hat die Kuh-Spezialkarte von Mo für 3 Karten gekauft“ bzw. „Mo behält die Kuh-Spezialkarte und zahlt 3 Karten an Nico“, „… hat die Ratte genommen und 4 Karten bekommen“, „… hat einen Geldschein gezogen“. Bei dir richtig: „Du hast“, „von dir“, „an dich“.
- [x] Fehler behoben: Beim Vorkaufsrecht stand bisher „Verkauft an …“ statt „kauft selbst“.
- [x] Spielregeln unverändert; ein neuer Test prüft, dass Vorkaufsrecht/„behält“ richtig erkannt werden.

## v0.31.0

- [x] Tiere der Mitspieler rechts als kleine Karten statt Kreise (Anzahl als Plakette, Quartett mit goldenem Rand und ✓, Spezialkarte mit Stern). Bis zu 7 Sorten pro Spieler sichtbar statt 4; bei dir selbst 5 (deine Tiere liegen ja groß unten).
- [x] Spielfeld bleibt gleich groß – alles passt in die bisherige Spalte (geprüft auf allen Handygrößen und am Laptop).

## v0.30.5

- [x] Unten links steht nicht mehr doppelt „X ist dran …“ – wer dran ist, zeigen schon das Schild oben und die Sanduhr. Die Fläche bleibt frei, solange du nicht dran bist.
- [x] „Zieht einen Geldschein“ erscheint jetzt wie Kauf und Kuhhandel als Bildzeile (Spieler + kleiner Schein).
- [x] Fehler behoben: Mit sehr vielen Tieren (und großer Schrift) ragte deine Auslage ein paar Pixel unter die Knöpfe links. Sie wird jetzt nachgemessen und passt immer.

## v0.30.4

- [x] Fehler behoben: Das Fenster „Kann nicht zahlen“ kam nach jedem weiteren Gebot erneut. Jetzt kommt es genau einmal, danach läuft die Versteigerung neu. Gleiche Ursache, ebenfalls behoben: Das Kuhhandel-Ergebnis konnte beim nächsten Kuhhandel nochmal auftauchen, der Geldschein beim nächsten Zug, und der Esel-Hinweis verschwand beim ersten Gebot. (Jedes Ereignis hat jetzt eine eigene Nummer.)
- [x] Deine neue Karte fliegt jetzt genau auf den passenden Stapel in deiner Auslage (und wird dabei so klein wie die Karten dort); der Stapel wackelt, wenn sie ankommt.
- [x] Große Schrift ist jetzt Standard. Wer sie unter „Aussehen“ selbst ausgeschaltet hat, behält seine Wahl.

## v0.30.3

- [x] Kann jemand nicht zahlen, sehen jetzt **alle** 5 s lang groß in der Mitte jeden einzelnen seiner Scheine, dazu Anzahl und Summe („7 Scheine · zusammen 80 Taler“) und was jetzt gilt („darf höchstens 80 bieten“ bzw. bei der Spezialkarte „darf erst ab 7 buzzern“). Antippen schließt das Fenster; die kleine Zeile auf dem Tisch bleibt wie bisher.
- [x] Fair für alle: In diesen 5 s kann niemand bieten (auch wer das Fenster wegtippt nicht) – die Gebotsknöpfe sind ausgegraut („gleich geht’s los …“), danach laufen die normalen 10 s. Bei der Spezialkarte startet „Achtung“ und der Countdown erst nach den 5 s.

## v0.30.2

- [x] Verschnaufpause: Nach jedem Ergebnis (Zuschlag, Kuhhandel, Spezialkarte, Ratte genommen, Geldschein gezogen) kann der Nächste 2,5 s lang nicht aufdecken oder handeln – der Knopf ist ausgegraut und füllt sich mit einem goldenen Balken. Test-Spieler warten genauso.
- [x] Die gekaufte Karte fliegt etwas langsamer zum Käufer und immer bis zum Ende.
- [x] Fehler behoben: Zuschlag-Schild („Verkauft an … für 90!“), Quartett-Jubel, gezogener Geldschein, fliegendes Geld und die weiße Info verschwanden, sobald irgendetwas Neues passierte (z. B. schnelles Bezahlen). Jetzt laufen sie immer ganz durch.
- [x] Zeitgesteuerte Fenster richten sich nach der Serverzeit (wichtig, wenn die Uhr am Handy etwas falsch geht).

## v0.30.1

- [x] Reaktionen: 😂 und 😱 sind raus. Neu: „Unehrliches, unmännliches Angebot! 👎“ (große rote Sprechblase mit Buh-Ton) und „Komm schon, da geht noch mehr!“.
- [x] Lange Sprüche gehen im Reaktionsfenster über die ganze Breite, damit sie lesbar bleiben.

## v0.30.0

- [x] Schnick-Schnack-Schnuck: Ergebnis bleibt jetzt 5,5 s stehen (erst Schütteln, dann groß „Du gewinnst!“), mit Zeitbalken; danach steht oben „X gewinnt Schnick-Schnack-Schnuck · bei N“.
- [x] Kuhhandel-Ergebnis sehen jetzt **alle** 6 s lang: „X gewinnt 1× Hund“ + „Unterschied: 40“ (bzw. „nimmt das Angebot an“ / „Gleichstand – Herausforderer gewinnt“). Die genauen Beträge sehen nur die beiden Beteiligten.
- [x] Spezialkarte: Ergebnis („X bekommt die Spezialkarte · Y zahlt Z 4 Karten“) bleibt 4 s stehen.
- [x] Antippen schließt die Ergebnis-Fenster sofort; das alte „Weiter“-Fenster nach dem Kuhhandel ist weg.

## v0.29.3

- [x] Fehler behoben: Beim Kuhhandel gegen jemanden mit vielen Tieren lag die dritte Reihe unter den Geldscheinen und war nicht antippbar. Ab 5 Tieren werden die Kacheln kleiner, alle bleiben sichtbar.
- [x] Größere Tippflächen auf dem Handy für kleine Knöpfe (Tiere der Gegner, Gegner-Auswahl, „Ehrlich & männlich“, Profil-Knöpfe).

## v0.29.2

- [x] Kuhhandel: In deinem Kasten siehst du jetzt deine eigenen Tiere (eine Reihe, Rest als „+N“). Das Tier, um das es geht, steht vorne, groß und golden umrandet – beim Anbieten, Warten und Antworten.

## v0.29.1

- [x] Kuhhandel: Statt der Anzahl beim Gegner („×3“) steht am Tier jetzt, worum es geht („um 1“ bzw. „um 2“); oben „1× Kuh“.
- [x] Reaktionsfenster schließt sich mit einem Tipp aufs Spielfeld; passt jetzt immer ganz auf den Bildschirm; Tiere darin als Mini-Karten.
- [x] Keine doppelten Hinweise mehr: Wenn schon ein Schild (z. B. „Niemand bietet …“) oder die Bildzeile die Aktion zeigt, kommt kein zusätzliches weißes Fenster.

## v0.29.0

- [x] Neue Reaktion „Ehrliches, männliches Angebot! 💪“ – große goldene Sprechblase mit eigenem Ton. Beim Kuhhandel als Schnellknopf „💪 Ehrlich & männlich!“ direkt am Duell.
- [x] „Zeig Batzen!“: Bei jeder Spezialkarte gibt es 5 Sekunden lang einen großen Knopf – jeder darf drücken. Dann liegen alle Geldstapel verdeckt mit Anzahl auf dem Tisch (3 s), danach „Achtung“ und Countdown. Drückt keiner, geht es nach 5 s normal weiter.

## v0.28.0

- [x] Aussehen: Vorschau-Tisch links bleibt stehen, beim Durchprobieren springt nichts mehr nach oben.
- [x] Aussehen: Kuhflecken entfernt; neu: 4 Tischfarben (Ozean, Pflaume, Oliv, Schoko), 6 Hintergründe (Ozean, Wald, Pflaume, Sand, Koralle, Himmel), 4 Kartenrücken (Türkis, Orange, Pink, Weiß), Muster Wellen/Zickzack/Kreise/Fischgrät/Gitter, Vorlagen Ozean/Wald/Pflaume/Strand.
- [x] Aussehen: Schalter „Große Schrift“ für die kleinen Beschriftungen.
- [x] Ton in 4 Stufen: aus / leise / mittel / laut (Menü).
- [x] „Niemand bietet“-Schild sitzt höher und verdeckt den Stapel nicht mehr; die Bildzeile ist solange ausgeblendet.
- [x] Rattenrunde: kurz „Legen:“ neben den Scheinen.
- [x] Aufdecken: Karte wird nicht mehr riesig.
- [x] Neu: „📊 Statistik“ auf der Startseite – Spiele, Siege, Quote, Rekord, Ø Punkte, Ø Quartette, letzte Spiele; ab jetzt auch Lieblingstier, teuerster Kauf und Kuhhandel-Bilanz (SQL v0.28).
- [x] Neu: Push-Benachrichtigung „Du bist dran“, auch wenn die App zu ist (Startseite „🔔 Benachrichtigen“ oder Menü). Braucht SQL v0.28 + zwei Secrets im Cloudflare Worker. iPhone: nur als App vom Homescreen.

## v0.27.0

- [x] Gezogener Geldschein sieht aus wie ein echter Schein (vorher dunkler Fleck in der Mitte).
- [x] Startseite: Bei laufenden Spielen steht „Du bist dran!“ (rot umrandet), wenn jemand auf dich wartet.
- [x] Regeln: alle Tierkarten mit Wert als kleine Karten; Überschriften in Tischfarbe (auch Bestenliste).
- [x] Spielende: Fanfare für alle, „Buh“ für den letzten Platz.
- [x] Gebotsknöpfe vibrieren kurz beim Tippen (wenn Vibration an).
- [x] Fehler behoben: Die Esel-Einblendung „Alle bekommen +N“ verschwand beim Neuzeichnen nach dem Aufdecken, bevor man sie sah. Jetzt läuft sie zu Ende, und an der Karte steht dauerhaft „Esel-Bonus: alle +N“.

## v0.26.0

- [x] Kleine Tierbilder ohne Kreis: Kuhhandel-Auswahl, Ratten-Quartettwahl und Tier-Zeilen nutzen Mini-Karten mit Strahlen.
- [x] Kuhhandel-Ergebnis mit großer Tierkarte und Anzahl.
- [x] Schnick-Schnack-Schnuck als sauberes Fenster in der Tischmitte.
- [x] Geldschein aus dem Stapel: „N im Stapel“ wird solange ausgeblendet.
- [x] Warte-Text kurz: „Mo entscheidet …“.
- [x] Startseite: Logo mit Comic-Kuh.
- [x] Wer dran ist, hat eine kleine Sanduhr am Bild.
- [x] Letzte Aktion als Bildzeile (z. B. Bild „Nico“ kauft für 120 [Kuh-Karte] von Bild „Lea“).
- [x] „Überboten!“-Hinweis mit eigenem Ton, wenn dich jemand überbietet.
- [x] Revanche-Knopf leuchtet „Revanche läuft – mitmachen“, sobald jemand eine gestartet hat.
- [x] Fehler behoben: Spielerfarbe in der Spalte rechts ging verloren (doppelte Stilangabe).

## v0.25.0

- [x] Neues Kartendesign: Tier groß ohne Kreis, Sonnenstrahlen in der Tierfarbe, Wert oben und Name unten auf Weiß. Gilt für alle großen Karten und die eigenen Tierstapel.
- [x] Viele Tierarten: deine Stapel bleiben rechts neben den Knöpfen und werden kleiner, statt unter die Knöpfe zu rutschen. Kartenstapel in der Mitte etwas kleiner.

## v0.24.0

- [x] Warteraum: Tisch in der gewählten Spielfeld-Farbe.
- [x] Spielende auf dem Spieltisch mit Siegerpodest (1./2./3., Krone, Quartette), Platz 4 darunter; antippen zeigt die Rechnung. Rückblick ebenfalls auf dem Tisch.
- [x] Knöpfe, die noch nicht gehen (z. B. „Bezahlen“), sind grau statt blass-rot.
- [x] Letzte Hinweistexte entfernt (Ratte, Kuhhandel).
- [x] Spezialkarte: statt Infokasten „Schwein haben: Mo ×1“ bzw. „Noch keiner hat …“.
- [x] Geldschein aus dem Stapel: Text oben wird solange ausgeblendet.
- [x] „noch 2“ unter den eigenen Tieren größer, „noch 1“ fett.
- [x] Startseite: „Spielerbild“ und „Abmelden“ als Knöpfe.

## v0.23.0

- [x] Neuer Tischaufbau: linke Spalte weg, Tisch breiter, Menü als kleiner Knopf oben links.
- [x] Deine Knöpfe immer unten links (Daumen). Wenn du nichts tun musst, steht dort, worauf ihr wartet.
- [x] Dein Profil rechts unten unter den Gegnern; antippen zeigt deine Punkte mit Rechnung.
- [x] Kuhhandel direkt über die leuchtenden Tiere der Gegner starten; gewähltes Tier groß und golden, Schritte als Leiste.
- [x] Versteigerung: Countdown als Ring um die Karte; daneben, wer das Tier schon hat (Bild × Anzahl) oder „Neu im Spiel“.
- [x] Gegner: Geldkarten-Anzahl als kleines Symbol statt „7 Karten“.
- [x] Banner groß in deiner Farbe, wenn du gefragt bist („Du bist dran“, „Zahle …“, „Nochmal aufdecken!“).
- [x] Geld: Fächer rückt zusammen, ab 12 Scheinen als Stapel je Wert mit „×N“ – Summe immer sichtbar.
- [x] Rattenrunde: Karte legen durch Antippen der eigenen Scheine unten, links nur „Ratte nehmen“.
- [x] Gelber Rand bei Aktionen entfernt.
- [x] Neu: „🎨 Aussehen“ (Startseite und Menü): Spielfeld-Farbe und -Muster, Hintergrund-Farbe und -Muster, Kartenrücken-Farbe und -Muster, fünf Vorlagen. ★ = Empfehlung. Standard: Petrol-Tisch auf Bordeaux. Gilt nur auf dem eigenen Gerät.

## v0.22.0

- [x] Spielerspalte: Tiere nur noch in einer Reihe (Quartette zuerst), Rest als „+N“ – nichts rutscht mehr übereinander. Antippen zeigt alles.
- [x] Rattenrunde: groß „Du bist dran“ bzw. „Nico ist dran“ und „Gelegt: N Karten“.
- [x] Spielende: Konfetti fällt hinter der Wertung, Namen bleiben lesbar.
- [x] Kuhhandel: drei Schritte links (Gegner → Tier → Geld) mit Häkchen.
- [x] Wenn du gefordert bist (dran, herausgefordert, zahlen, Ratte, Entscheidung): Rand leuchtet kurz auf.
- [x] Letzte Aktion erscheint kurz groß in der Mitte, danach klein oben.
- [x] Eigene Tiere: „noch 2“ statt „2/4“, bei „noch 1“ golden.
- [x] Stapel größer und mittig; wenn du dran bist, wackelt er und lässt sich antippen.
- [x] Esel: eine große Einblendung „Esel! Alle bekommen +N“ statt vier kleiner Schilder.
- [x] Startseite: Links als richtige Knöpfe, Spielliste kompakter.
- [x] Alle Tipps und Erklärtexte im Spiel entfernt.

## v0.21.1

- [x] Zuschlag-Schild („Verkauft an … für …!“) repariert: war schwarz mit kleinem weißem Kästchen (alte Regel im Stil überschrieb es) – jetzt goldenes Band mit Hammer, mittig auf dem Tisch.

## v0.1.0 – Spiellogik

- [x] Spielstart mit 3–4 Spielern, gemischter Stapel, Startgeld 90 Taler
- [x] Versteigerung mit Geboten in 10er-Schritten, Zuschlag oder Vorkaufsrecht
- [x] Esel-Bonus 50 / 100 / 200 / 500 für alle
- [x] Bezahlen ohne Wechselgeld
- [x] Zahlungsunfähig: Karten offenlegen, Neustart, Obergrenze altes Gebot minus 10
- [x] Kuhhandel: annehmen oder Gegenangebot, Gebote werden immer getauscht, Gleichstand → Herausforderer gewinnt
- [x] Spielende und Wertung
- [x] Verdeckte Infos pro Spieler (fremdes Geld nur als Kartenanzahl)
- [x] Automatische Tests inkl. 200 zufälliger Komplettspiele

## v0.2.0 – Spieltisch

- [x] Startseite: Name, offene Spiele, Spiel erstellen, beitreten
- [x] Warteraum mit 4 Plätzen, Start ab 3 Spielern
- [x] Spieltisch im Querformat: Tisch mit Stapel, eigene Tiere, Geld als Fächer, Mitspieler rechts
- [x] Versteigerung: Bieten / Hohes Gebot / Passen, Auktionator: Zuschlag oder Vorkaufsrecht
- [x] Bezahlen mit Kartenauswahl, Hinweis bei Überzahlung (kein Wechselgeld)
- [x] Zahlungsunfähig: offene Karten für alle, Obergrenze sichtbar
- [x] Kuhhandel: Gegner, Tier und Karten wählen; Antwort mit Annehmen oder Gegenangebot; Ergebnis für die Beteiligten
- [x] Spielende mit Wertung

## v0.3.0 – Tierbilder und Animationen

- [x] 10 eigene Tierbilder auf allen Karten (groß, Tisch, Kuhhandel)
- [x] Tierkarte fliegt beim Versteigern auf den Tisch
- [x] Neues Gebot: Höchstgebot-Schild und Sprechblase springen kurz auf
- [x] Esel-Bonus: „+Betrag“ steigt bei allen Spielern auf
- [x] Zahlungsunfähig: Kartenkasten wackelt
- [x] Gekauftes oder gehandeltes Tier fliegt zum neuen Besitzer
- [x] „Du bist dran“ pulsiert, Konfetti am Spielende
- [x] Animationen aus, wenn am Handy „Bewegung reduzieren“ eingestellt ist

## v0.4.0 – Countdown, Verbindung, Signal

- [x] Versteigerung läuft auf Zeit: 10 s Start, jedes Gebot setzt auf 6 s zurück; alle gepasst = sofort vorbei
- [x] Auktionator entscheidet erst nach Ablauf: Zuschlag oder selbst zum Höchstgebot kaufen
- [x] Nach Standby / Netzwechsel lädt das Spiel den aktuellen Stand automatisch nach
- [x] Mitspieler ohne Verbindung werden als „offline“ angezeigt
- [x] Laufende eigene Spiele auf der Startseite („Weiter spielen“)
- [x] Ton + Vibration, wenn du dran bist, zahlen musst oder herausgefordert wirst (im Menü abschaltbar)
- [x] Gebotsknöpfe für jeden Scheinwert: +10, +20, +50, +100, +200, +500

## v0.4.1 – Fehlerbehebung

- [x] Spieler wurden rausgeworfen, wenn irgendein anderes Spiel gelöscht wurde – jetzt nur noch beim eigenen Spiel
- [x] Kurzer Verbindungsabbruch wirft nicht mehr raus, sondern versucht es erneut
- [x] Countdown: 20 s nach dem Aufdecken, 15 s nach jedem Gebot

## v0.4.2 – Countdown für alle gleich

- [x] Countdown läuft nach der Server-Uhr statt nach der Uhr jedes Geräts
- [x] Spielstand wird alle 3 Sekunden abgeglichen, auch wenn die Live-Verbindung hakt
- [x] „Offline“ erst nach 15 Sekunden ohne Verbindung, kurze Aussetzer werden ignoriert

## v0.5.0 – Debug-Modus

- [x] Einschalten mit ?debug=1, ausschalten mit ?debug=0 (gilt pro Gerät)
- [x] Testspiel mit 3 oder 4 Spielern nur auf diesem Gerät, ohne Supabase
- [x] Sicht wechseln (oben rechts) oder automatisch zu dem, der gerade handeln muss
- [x] Test-Spieler, die selbst bieten, zahlen, zuschlagen und handeln
- [x] Abkürzungen: Countdown 5 s, Vorspulen, Esel als nächste Karte, Geld leeren
- [x] Infofenster: Version, Live-Verbindung, letzter Abgleich, Uhr-Abweichung, Online, Fehler
- [x] „Fehlerbericht kopieren“ für echte Spiele

## v0.5.1 – Eigenes Geld in der Auktion

- [x] Während der Versteigerung zeigt eine Leiste deine Geldkarten und die Summe (für Bieter und Auktionator)

## v0.6.0 – Versteigerung auf dem Tisch

- [x] Die Auktion verdeckt den Tisch nicht mehr: Tierkarte, Countdown und Höchstgebot liegen mitten auf dem Tisch
- [x] Eigenes Geld bleibt als Fächer in der Hand sichtbar (extra Geld-Leiste entfällt)
- [x] Gebotsknöpfe (+10 bis +500) und „Passen“ in der linken Spalte, Auktionator entscheidet dort

## v0.6.1 – Startgeld

- [x] Startgeld je Spieler: 2× 0, 3× 10, 1× 20, 1× 50 = 100 Taler (vorher 90)

## v0.6.2 – Kuhhandel übersichtlich

- [x] Tiere im Kuhhandel als kleine Kacheln (passt auch bei allen 10 Tierarten)
- [x] Geld als Stapel nach Scheinwert: antippen legt einen Schein ins Angebot, Schein im Angebot antippen nimmt ihn zurück
- [x] Gilt für Kuhhandel, Gegenangebot und Bezahlen

## v0.7.0 – Optimierungen

- [x] War jemand gleichzeitig schneller, wird der Zug automatisch auf dem neuen Stand nochmal versucht
- [x] Als App aufs Handy (Vollbild, Querformat, Kuh-Symbol) mit Anleitung für iPhone und Android
- [x] Revanche am Spielende mit denselben Spielern
- [x] „Passend auswählen“ beim Bezahlen (am wenigsten überzahlen)
- [x] Spielregeln im Menü und auf der Startseite
- [x] Quartett-Moment, wenn jemand alle 4 Karten einer Tierart hat
- [x] Wiedereinstieg auf neuem Gerät mit Spiel-Code + PIN
- [x] Alte Spiele (2 Tage ohne Zug) werden automatisch gelöscht
- [x] SQL `supabase/v0.7-wiedereinstieg.sql` in Supabase ausgeführt

## v0.8.0 – Konten und Extras

- [x] Feste Konten: Anmelden mit Name + Passwort, auf jedem Gerät dasselbe Konto (bisheriges Gerät wird beim Konto-Erstellen übernommen)
- [x] Spielerbild: Tier + Farbe wählen, erscheint im Warteraum, am Tisch und in der Bestenliste
- [x] Einladung per Link aus dem Warteraum (WhatsApp & Co.), Link führt direkt in den Warteraum
- [x] Gastgeber kann Spieler aus dem Warteraum entfernen; geht der Gastgeber, übernimmt der Nächste
- [x] Reaktionen im Spiel: Bluff!, Niemals!, Gut gespielt!, Zu teuer!, 😂, 😱
- [x] Geräusche: Karte aufdecken, Gebot, Hammerschlag, Münzen, Kuhhandel, Quartett (im Menü abschaltbar)
- [x] Geld-Animation: verdeckte Scheine fliegen vom Zahler zum Empfänger
- [x] Bestenliste: Siege, Spiele, Quote, Rekord, Ø Quartette
- [x] Erste-Runde-Hilfe: Hinweise beim ersten Mal (je einmal pro Konto und Gerät)
- [x] Supabase: „Confirm email“ ausgeschaltet
- [x] SQL `supabase/v0.8-konten.sql` in Supabase ausgeführt

## v0.9.0 – Ratten, Spezialkarten und Feinschliff

- [x] 4 Ratten im Stapel: Rattenrunde (verdeckt Karte legen oder Ratte nehmen), danach nochmal aufdecken
- [x] Rattenhandel: nur wenn beide Ratten haben, wer mehr bietet wird sie los
- [x] Spielende: wer alle Ratten hat, wählt ein Quartett, das nicht zählt (mit Punktevorschau)
- [x] 10 Spezialkarten (je 250, nicht handelbar): Buzzer-Countdown 10 → 1, Kaufen oder Verkaufen, Bezahlen mit Kartenanzahl
- [x] Schnick-Schnack-Schnuck bei Gleichstand am Buzzer
- [x] Zahlungsunfähig bei der Spezialkarte: Karten offen, Countdown neu, erst ab eigener Kartenanzahl
- [x] Neue Wertung mit Spezialkarten und blockiertem Quartett
- [x] Reaktionen: eigenen Platz antippen = an alle, anderen Spieler antippen = an ihn
- [x] Version klein unten rechts
- [x] Spielerspalte: Tiere als Symbol mit Anzahl (z. B. 2× Pferd), Ratten und Spezialkarten mit Stern
- [x] Wert auf jeder Tierkarte, auch klein
- [x] Spielregeln im Spiel ergänzt; Debug: Ratte / Spezialkarte als nächste Karte
- [x] Laufende alte Spiele ohne Ratten enden weiterhin normal

## v0.10.0 – Anstupsen, Punkte, Rechnung, Buzzer-Spannung

- [x] Anstupsen: Wartet das Spiel über 20 s auf jemanden, erscheint bei ihm „👉 Anstupsen“ – sein Handy piept und vibriert
- [x] „Punkte jetzt“ links unter dem Geld (nur die eigenen)
- [x] Spielende: Spieler antippen zeigt die Rechnung, z. B. (800+250★ + 1000) × 2 + 250★ = 4350
- [x] Buzzer: Ticken bei 3-2-1, eigener Buzzer-Ton
- [x] Schnick-Schnack-Schnuck: Hände schütteln, dann wird aufgedeckt, mit Ergebnis

## v0.11.0 – Geldscheine im Stapel

- [x] Warteraum: Gastgeber schaltet „Geldscheine im Stapel“ ein und stellt pro Schein (0 bis 500) die Anzahl ein, höchstens 20
- [x] Mitspieler sehen die Einstellung im Warteraum (nur lesen)
- [x] Geldschein aufgedeckt: Aufdecker bekommt ihn, alle sehen den Betrag, Zug ist vorbei
- [x] Revanche übernimmt die Einstellung

## v0.12.0 – Feinschliff

- [x] „Neue Version da – neu laden“: App prüft regelmäßig, ob es ein Update gibt
- [x] Spiel mit neuerer Version: ältere Handys müssen erst neu laden; im Warteraum startet das Spiel erst, wenn alle aktuell sind
- [x] Dateien werden nicht mehr veraltet aus dem Zwischenspeicher geladen
- [x] Bildschirm bleibt im Warteraum und im Spiel an
- [x] Kleine Handys (iPhone SE/Mini): größere Symbole und Texte, Spielnamen auf der Startseite nicht mehr abgeschnitten
- [x] Mitspieler antippen zeigt seine Tiere, Ratten, Spezialkarten und Geldkarten groß
- [x] Kurze Vibration beim Buzzern
- [x] Startseite: offene Spiele zeigen „mit X Geldscheinen“
- [x] Spezialkarte: „Darf nicht buzzern“ statt „Erst ab 0“, kürzere Kartenzeile
- [x] Debug-Testspiel: „Geld im Stapel“ an/aus

## v0.13.0 – Betrieb und Rückblick

- [x] Supabase schläft nicht mehr ein: Cloudflare fragt täglich kurz die Datenbank an (dazu als Reserve GitHub)
- [x] Fällt jemand 2 Minuten aus, kann jeder Mitspieler „🤖 Für X übernehmen“ – ein Test-Spieler spielt für ihn weiter, bis er „Selbst weiterspielen“ tippt
- [x] Passwort ändern im Spielerbild-Fenster; Anleitung für Alp zum Zurücksetzen (`supabase/passwort-zuruecksetzen.md`)
- [x] Tests laufen automatisch bei jedem Pull Request auf GitHub
- [x] Fehler werden automatisch an Supabase gemeldet (Tabelle `error_reports`)
- [x] Rückblick am Spielende: teuerster Kauf, Kuhhandel-König, Rattenfänger, Sternsammler, Glückspilz, Sparfuchs
- [x] Ton und Vibration getrennt im Menü
- [x] SQL `supabase/v0.13-fehlerberichte.sql` in Supabase ausgeführt

## v0.14.0 – Admin-Bereich

- [x] Startseite → „⚙ Admin“ (nur für Admins sichtbar, Rechte werden in Supabase geprüft)
- [x] Spieler: Liste mit letzter Anmeldung, Spielen und Siegen; Passwort neu setzen; Konto löschen; Admin geben/nehmen
- [x] Spiele: laufende und offene Spiele mit Phase ansehen und löschen
- [x] Bestenliste: einzelne Spiele entfernen oder alles zurücksetzen
- [x] Fehlerberichte direkt in der App ansehen und löschen
- [x] SQL `supabase/v0.14-admin.sql` in Supabase ausgeführt (Admin: Alp)

## v0.15.0 – Debug im Admin-Bereich

- [x] Admin-Bereich → Reiter „Debug“: Debug-Modus auf diesem Gerät an/aus, Testspiel mit 3 oder 4 Spielern starten, Geld im Stapel an/aus
- [x] Link `?debug=1` funktioniert weiterhin für alle

## v0.16.0 – Bezahlen am Tisch, Bedienung am iPhone

- [x] Bezahlen öffnet kein eigenes Fenster mehr: Tier und Kassenfeld in der Tischmitte, Scheine unten in der Hand antippen, Knöpfe links
- [x] Gilt auch für die Spezialkarte; die anderen sehen am Tisch, wer gerade zahlt
- [x] iPhone-App vom Home-Bildschirm: Spiel bleibt in der sicheren Fläche (nicht unter Kamera-Aussparung und Home-Balken)
- [x] Kein Doppeltipp-Zoom mehr, Knöpfe reagieren schneller
- [x] Kleine Knöpfe größer: Debug-Leiste („Sicht wechseln“), Debug-Fenster, Emoji-Auswahl, Kuhhandel-Gegner, Warteraum, Admin

## v0.17.0 – Schnellere Versteigerung, Geldschein zeigen

- [x] Versteigerung: 10 s nach dem Aufdecken und nach jedem Gebot wieder 10 s (vorher 20 s / 15 s)
- [x] Geldschein aus dem Stapel: wird allen groß in der Tischmitte gezeigt („Nico zieht 200“) und fliegt dann zum Spieler

## v0.18.0 – Neues Tisch-Design

- [x] Breiterer Tisch, Infos links in einem Kasten, Spielerspalte mit Karten (Symbole unter dem Namen)
- [x] Reaktionen/Spielerdetails nur noch beim Antippen von Bild oder Name
- [x] Wer dran ist, leuchtet; Höchstbietender bekommt „🔨 Betrag“ an seiner Karte
- [x] Neue Tierkarten (Hochformat, Werte oben, Name auf Farbband) und Geldscheine (Zahl in der Mitte)
- [x] Gebote: nur noch 10 / 20 / 50 / 100 – groß das Gebot, mehr bieten = mehrmals tippen; „⚠ zu viel“ über dem eigenen Geld
- [x] Kuhhandel, Gegenangebot, Warten und Ergebnis direkt auf dem Tisch statt in eigenen Fenstern
- [x] Warte-Ansicht beim Bezahlen repariert
- [x] Beträge auf Tier- und Geldkarten nur einmal, mittig
- [x] Ratten-Blockieren am Spielende auf dem Tisch
- [x] Startseite und Warteraum mit Holzrahmen im Tisch-Look

## v0.19.0 – Kräftige Tierfarben

- [x] Jede Tierart hat eine eigene, gut unterscheidbare Farbe: Pferd rot, Kuh dunkelblau, Schwein dunkelrosa, Esel orange, Katze lila, Hund hellblau, Hahn hellgrün, Gans gelb, Schaf türkis, Ziege braun, Ratte grau

## v0.20.0 – Aufdecken mit Animation

- [x] Aufgedeckte Tierkarte dreht sich erst allein groß in der Tischmitte um (1,5 s), dann rutscht sie an ihren Platz
- [x] Danach blendet ein kleiner, dezenter Infokasten ein (Wert, bei anderen, du hast, Esel-Bonus)
- [x] Countdown und Bieten starten erst nach der Animation – alle sehen die Karte zuerst
- [x] Ratte und Spezialkarte drehen sich genauso um

## v0.21.0 – Neue Tiere, Auslage, Gebote sichtbar

- [x] Alle 11 Tiere neu gezeichnet: lustige Comic-Köpfe mit je einem Gag (Kuh mit Kaugummi, Schwein mit Sonnenbrille, Ratte mit Gaunermaske …)
- [x] Eigene Karten liegen fest als Auslage über dem Geld – in jeder Phase sichtbar, pro Tierart ein Stapel (1–4 Karten sichtbar übereinander, Quartett in Gold), Spezialkarte mit Stern im Stapel
- [x] Gewonnene Karten fliegen in den eigenen Stapel, der kurz hüpft
- [x] Aufgedeckte Karten (Tier, Ratte, Spezialkarte) mittig, links kleine Info, rechts Gebot/Countdown/gelegte Karten
- [x] Gebote: groß „Nico bietet 130“ in Spielerfarbe, springt bei jedem neuen Gebot auf und blitzt beim Bieter auf
- [x] Zuschlag-Schild mit Hammer („Verkauft an Nico für 120!“)
- [x] Quartett: vier Karten in Gold für alle
- [x] Stapelrücken mit Kuh, letzte 5 Karten gelb markiert
