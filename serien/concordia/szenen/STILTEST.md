# Stiltest Costa Concordia: vier Stile, gleiche Szene, gleiche Stimme
Rund 20 s, Hochformat 1080×1920. Zeiten nur aus `folge00/zeiten.js` (`L`, `GR`, `UT`, `ENDE`).

| Zeile | Text | Bild |
|---|---|---|
| 0 | Ein Kreuzfahrtschiff läuft voll Wasser. | Nacht, ruhiges Meer, hell erleuchtetes Schiff; unter der Wasserlinie links ein langer Riss, Wasser strömt ein |
| 1 | An Bord sind über viertausend Menschen. | viele Lichter und kleine Silhouetten, Zähler auf 4.229 |
| 2 | Durch die Lautsprecher heißt es: Stromausfall. Alles unter Kontrolle. | alle Lichter fallen Deck für Deck aus, Lautsprecher an der Wand, Notlicht flackert |
| 3 | Da ruft eine Frau die Polizei. | anderer Ort, warmes Licht: Hand hält Telefon, Rücken- oder Halbprofil, kein erkennbares Gesicht |
| 4 | Sie ist nicht an Bord. Sie ist an Land. | Karte: Festland und Schiff vor der Insel, Verbindungslinie |
| 5 | Das Schiff neigt sich. | ruhige, wuchtige Neigung nach rechts (Steuerbord), Insel Giglio dicht dahinter, Lichter des Hafens |
| 6 | Und der Befehl zum Verlassen kommt erst nach fast siebzig Minuten. | Uhr läuft von 21:45 auf 22:54, erste Boote gehen zu Wasser |

**Grenzen:** 32 Menschen starben. Keine Toten, keine Verletzten, keine stürzenden Körper, keine Panikfratzen. Kein Porträt des Kapitäns, kein Reedereilogo, kein Schriftzug der Reederei. Der Riss ist links (Backbord), das Schiff legt sich nach rechts (Steuerbord).
**Schiff, wiedererkennbar:** weißer Rumpf, viele Balkonreihen, ein gelber Schornstein ohne Buchstabe.
**Untertitel:** aus `UT`, im unteren Drittel, Schlüsselwort farbig.

## Ergebnis (27.12.2026), der Nutzer wählt
Clips gerendert: PS2, Leitstand, Comic, Modell. Neu bauen: `bash studio/stile/stiltest.sh concordia STIL ZIELORDNER`.
**Für die Produktion merken, Tests nicht neu rendern:** Neigung am Untersuchungsbericht ausrichten (22:30 etwa 10°, 23:00 etwa 20°). Leitstand: Boot liegt schon vor dem Befehl am Wasser. Comic: Wählscheibentelefon passt nicht zu 2012; laute Lautwörter bei 32 Toten sparsam. PS2: Boote am Ende klein. Leitstand: Standort der Frau (nördliche Toskana) und die Linie vom Schiff zu ihr sind gesetzt, nicht belegt: für die Produktion am Plan prüfen (Prato). Modell: Hinweis „Rekonstruktion“ fehlt, Leck klein, Bau dauert 1,4 bis 2,9 s je Bild.

## Urteil des Nutzers (27.12.2026)
PS2 „sehr gut“, Leitstand „auch interessant gut“, Comic „auch sehr gut aber diesmal durch abwechslungsgründe nicht favorit“, Modell „eher so mittel“. **Gewählt: PS2, dazu kurze Leitstand-Einblendungen** fürs Schiffsinnere (Orchestrator, dem Nutzer gesagt).
Stimme 4 in allen vier Clips „grottig, abgehackt, falsch betont, monoton, ki“. Diese Aufnahme hatte unter drei die größte Tonspanne (8,3): Die Vermutung „große Tonspanne klingt betonter“ (`PRODUKTION.md`) ist hier widerlegt, ein Fall. Vermutete Ursachen: sieben Sätze mit meist vier bis sieben Wörtern, in drei getrennten Teilen gesprochen, dazu eingefügte Pausen. Versuch: fließender Text am Stück, Hörproben an den Nutzer.

**Frauenstimme (Nutzer, 27.12.2026):** „frauenstimme c ist das geringste übel, eventuell mit übung besser werdend“. Am selben Abend nach dem Testclip berichtigt: „concordia animation im test war sehr gut, aber nimm doch bitte einfach die weibliche stimme aus bspw koepcke 3 und 4 auf insta“. **Also Stimme 4 für die ganze Reihe, C nicht mehr verwenden.** Referenz: `material_stimme/C_referenz.wav`.

**Warum Stimme 4 im Stiltest schlechter klang (Einstellung an Koepcke 04 nachgewiesen, Ursache vermutet, 27.12.):** Koepcke wurde mit dem Zusatz `klang` gesprochen (nur Klangfarbe, nicht Sprechweise der Referenz, ruhiger). Koepcke 04 nachgesprochen mit `koepcke:04:4:2:klang` ergibt dieselbe Aufnahme (Übereinstimmung 0,96 bis 1,0 in allen drei Teilen), Startwert 1 nicht. Stiltest und erste Aufnahme von 03 liefen ohne `klang`. Nutzer zu 03 ohne `klang`: „klingt flüssiger aber nicht so gut wie in der koepke reihe, trotzdem oke“. **Concordia also komplett mit `concordia:NN:4:2:klang`.** Tonhöhe, Tonspanne und Pausen zeigen den Unterschied nicht. Beim Sprechen nichts nebenher rendern (2 statt 6 bis 8 Minuten je Folge).
