# Regel-Begründungen – warum es jede Hausregel gibt

Diese Datei beantwortet bei jeder Hausregel die Frage **„Wozu?“**. Was genau gilt, steht in `CLAUDE.md` unter „Spielregeln“.
Bevor jemand (Mensch oder KI) eine Regel ändert oder streicht, liest er hier den Grund. Passt der Grund nicht mehr, wird er hier mit Datum angepasst.
Steht bei einer Regel „Grund offen“, ist er nie festgehalten worden. Dann vor dem Ändern bei Alp nachfragen.

## Prüfliste vor jeder Regeländerung

Eingeführt nach dem Fehler vom 21.12.2026: Bei der Sofort-Revanche wurde mit „ohne Geld“ gerechnet, ohne das zu sagen.

1. **Annahmen nennen:** Spielerzahl (meist 3), Spielphase, wie viel Geld die Spieler haben, Spielart.
2. **Spiel-Ökonomie mitdenken:** Beim Kuhhandel verschwindet nie Geld, es wechselt nur den Besitzer (am Ende ca. 3000 im Spiel). Gehandelt wird, um Geld herauszuholen. Jeder Handel kostet.
3. **Erst Logik oder Mathe, dann Simulation.** Simuliert wird mit realistischen Werten, nicht nur mit dem schlimmsten Fall.
4. **„Theoretisch möglich“ und „passiert in echt“ trennen**, beides benennen.
5. **Ruhephase:** Eine neue Regel wird 2–3 Abende gespielt, bevor sie wieder geändert wird. Ausnahme: Sie macht das Spiel kaputt.
6. **Alte Partien schützen:** Neue Regeln gelten nur für neue Partien (`state.rules`, `RULES_NOW`).

## Grundspiel

| Regel | Grund | Stand |
|---|---|---|
| Kein Wechselgeld, überzahlt ist weg | Wie im Original-Kuhhandel: Wer bietet, muss mit seinen Scheinen rechnen. | Original |
| Kann nicht zahlen → alle Scheine offen, neu versteigern | Wie im Original. Wer zu hoch blufft, wird bestraft und muss sein Geld zeigen. | Original, v2.1.7 Obergrenze = eigenes Geld |
| Ohne Gebot nach „kann nicht zahlen“ gibt es das Tier nicht umsonst | Sonst lohnt es sich, absichtlich nicht zahlen zu können. Nach 2 Runden bekommt es der Auktionator, damit nichts hängt. | v0.87 |
| Passen beendet die Versteigerung nicht | Grund offen. v2.66 (Alp): Wer führt, kann nicht passen; wer überboten wird, ist wieder im Rennen – sonst beendete ein Gegengebot sofort die Versteigerung. | v0.89, v2.66 |
| „Warte, warte, warte!“ einmal pro Versteigerung | Grund offen. Vermutlich: Bedenkzeit am Handy, ohne dass jemand die Versteigerung blockiert. | v0.79 |
| Kuhhandel: Gleichstand → Herausforderer gewinnt | Wie im Original. | Original |
| Kuhhandel: 2 gegen 2 → um beide, sonst um 1 | Wie im Original. Mathematisch wichtig: Bei 4 Karten verhindert das jedes endlose Hin und Her (3:1 → 4:0 oder 2:2 → fertig). | Original |
| Sofort-Revanche erlaubt, nur Notbremse | Die Sperre (v2.29) sollte endloses Hin und Her verhindern. Das kann es aber nur geben, wenn **gar kein Geld fließt** (beide bieten 0), und selbst dann nur bei ungerader Kartenzahl (5er-Quartett, 3er nach Aktienrückkauf). Die Sperre ließ Spieler am Ende unfair aussetzen. Jetzt greift nur noch eine Notbremse: dasselbe Tier wechselt 3× hintereinander zwischen denselben beiden ganz ohne Geld. | v2.65 (Alp 21.12.) |
| Kein Spielverlauf, nur „Letzte Runde“ | Merken gehört zum Spiel. | früh |
| Schnick-Schnack-Schnuck: wer fängt an? | Fairer Start, macht Spaß. | v2.0 |

## Ratten und Spezialkarte

| Regel | Grund | Stand |
|---|---|---|
| Rattenrunde (Karten verdeckt legen oder Ratte nehmen) | Hausregel. Genauer Grund offen. | früh |
| Rattenkönig blockiert ein eigenes Quartett | Hausregel. Genauer Grund offen. | v0.79 |
| Spezialkarte: Buzzer-Countdown, wer zuerst drückt | Wer zuerst drückt, gewinnt. Vorher entschied bei gleicher Zahl Schnick-Schnack-Schnuck, das war zu langsam. | v2.25 |
| Auto-Buzz + gleiche Zahl → Schnick-Schnack-Schnuck | Live-Buzzern hing vom Ping ab. Eingestellte Zahl zählt exakt; wer live bei derselben Zahl drückt, zieht gleich (kein Vorteil durch Voreinstellen). 10 s je Runde, sonst Zufall – vorher konnte es dort hängen. | v2.66 (Alp 22.12.) |

## Börsen-Chaos

| Regel | Grund | Stand |
|---|---|---|
| Höchstens 1 Handkarte pro Zug | Sonst kann man Kombos ballern, z. B. mehrere Angriffe in einem Zug. | v2.56 |
| Pfändung, Notverkauf und Duell kosten den Zug | Gratis führte zu Pfänden + sofort Kuhhandel, Spieler waren am Ende mehrmals hintereinander dran. Angriffe sollen etwas kosten. | v2.64 (v2.63 war gratis) |
| Gerücht und Versicherung gratis | Sie sind kein direkter Angriff. Gratis, damit sie überhaupt gespielt werden statt einfach ein Tier aufzudecken. | v2.56 / v2.61 |
| Start-Hand 1 Einspruch + 1 Gerücht | Jeder kann sich von Anfang an wehren und hat etwas zum Zocken. Angriffe sollen erst in der Spielmitte kommen. | v2.61 |
| Stapel: Pfändung 2, Versicherung 2, Duell 1, Einspruch 1, Gerücht 1 | Pfändung und ihr Konter gleich oft. Duell ist reines Glück, darum nur 1×. Einspruch und Gerücht hat jeder schon auf der Hand. | v2.61 |
| Gezogene Handkarte sehen alle kurz, danach nur die Anzahl | Wie beim Geld: Merken ist Taktik. | v2.63 |
| Zwangsversteigerung: Besitzer kann zurückkaufen | Er soll sein Tier verteidigen können, statt enteignet zu werden. | v2.23 |
| Fertige Quartette und Spezialkarten pfändbar | Sonst ist man ab dem fertigen Quartett unangreifbar. Schutz gibt es nur über die Versicherung. | v2.45.2 / v2.64 |
| Auch Spieler ohne Geld pfändbar | Sonst lohnt es sich, sein Geld loszuwerden. | v2.51 |
| Einspruch abgewehrt → Angreifer ist nochmal dran | Die Karte ist weg, dafür nicht auch noch der Zug. | v2.51 |
| Einspruch auch gegen Gerücht | Das Gerücht soll nicht unantastbar sein. | v2.57 |
| Duell immer um 1, bis 3 Siege | Um 2 war zu brutal für reines Glück. Bis 3 Siege macht es spannender als Best-of-3. | v2.46 / v2.56 |
| Gerücht: Richtung automatisch, Glücksrad 60/40 | Niemand macht sein eigenes Tier billiger. Es soll ein Zocken bleiben (5 % Jackpot / 5 % Rückschlag). | v2.56 |
| Kurssturz spiegelbildlich zur Rallye (÷ statt −) | +100 % und danach −50 % heben sich genau auf, wie an der Börse. | v2.56 |
| Keine Kurs-Obergrenze, nie unter 0, ab 0 wieder vom Grundwert | Wie an der Börse. Ein Tier auf 0 bleibt nicht für immer tot. | v2.56 / v2.57 |
| Dividende +50 je Quartett, danach bei jedem Esel nochmal | Belohnt Quartette. Die Esel-Wiederholung macht die Karte über das ganze Spiel spürbar. | v2.56 / v2.64 |
| Marktpanik standardmäßig aus | Zu zufällig, man kann nichts dagegen tun. | v2.56 |
| Kapitalmaßnahme (5er- oder 3er-Quartett) bleibt | Mathe: Ungerade Kartenzahl erlaubt ein Hin und Her nur ohne Geld. In echten Partien fließt immer Geld, dafür gibt es die Notbremse. | v2.29, geprüft 21.12. |
| Versicherung schützt vor Pfändung und Duell, nicht vor Kursen | Sie soll ein Quartett sichern, aber nicht unangreifbar machen. | v2.55 |
