# Folgenplan Ralston (Neuauflage im PS2-Stil)

**Auftrag 26.12.2026:** ganze Short-Reihe und Langvideo (16:9, 2–4 min), Stil **PS2** („ps2 is wirklich gut geworden“), Stimme 3. Vom Nutzer am 27.12. freigegeben, YouTube und Instagram eingeplant (`wissen/STAND.md`). Die zehn alten Texte liegen in `alt/` (Gore, Sachfehler), die neuen in `skript/`.

| Folge | Inhalt | Frage | Auflösung |
|---|---|---|---|
| 01 | Der Fels fällt, die Hand klemmt | Wer sucht ihn? | Er hat niemandem gesagt, wohin er geht |
| 02 | Messer, Kletterseil, Flaschenzug | Kommt er so frei? | Nein, und die Stimmen waren eine Ratte |
| 03 | Ein Liter Wasser, vier Tage | Wie lange reicht es? | Leer, aber in Colorado fehlt jemand bei der Arbeit |
| 04 | Die Suche: Mutter, Kreditkarte, Auto, Hubschrauber | Finden sie ihn? | Das Auto ja, ihn nicht |
| 05 | Abschiedsvideo und Inschrift | Überlebt er den April? | Der April ist vorbei, er lebt |
| 06 | Das Kind in der Nacht | Wer ist es? | Sein Sohn, und er kommt frei |
| 07 | Abseilen, Familie, Hubschrauber, danach | Und das Kind? | 2010 wird er Vater eines Jungen |

**N+1:** E12, Stundenanzeige in 02, 03, 04, 06 (`wissen/EXPERIMENTE.md`).

## Grenze im Bild (Nutzer, 26.12.2026)
„Niemals Gore“, alles familienfreundlich. Das Abschneiden wird nie gezeigt. In Folge 6 läuft an dieser Stelle nur die Uhr zum Himmelsstreifen, danach tritt er mit sauberem Tuch zurück. Offene Cartoon-Wunde wäre erlaubt (Maßstab Koepcke Folge 5), wird hier nicht gebraucht.

## Fakten, geprüft 26.12.2026
| Punkt | Stand |
|---|---|
| Unfall | Sa 26.4.2003, zwischen 14:45 und 15:00, Bluejohn Canyon. Der Block dreht sich, als er daran hängt, trifft links, klemmt rechts. Rund 360 kg |
| Tiefe | Quellen sagen 20 bis 30 m, deshalb „über 20 Meter“. Der Stiltest sagte 30 m |
| Eingeklemmt | rund 117 Stunden („fast fünf Tage“, frei am Do 1.5. gegen 11:30). „127 Stunden“ zählt bis zur Rettung, eigene Rechnung |
| Vorräte | rund 1 Liter, ein Drittel sofort getrunken, zwei Burritos, Krümel von Schokoriegeln, keine Jacke. Messer: laut ihm wohl Gratisbeigabe einer Taschenlampe |
| Ablauf | Nacht 1 Sitz im Gurt, So Flaschenzug und Ratte, Di Flasche kippt, Mi 23 Uhr Inschrift ARON / OCT 75 / APR 03, Nacht zu Do Vision, Do frei |
| Suche | Laden meldet ihn am Di, Mutter mit Hilfe im Postfach (ohne Ergebnis), Kreditkarte in Moab, Wagen gefunden, Do rund zwei Stunden Flug |
| Weg hinaus | einhändig rund 20 m abgeseilt, Pfütze, rund 10 km zu Fuß, Familie Meijer aus den Niederlanden, zwei Kekse, 15 Uhr Hubschrauber |
| Danach | 13 Männer mit Winde am Stein, alle Vierzehntausender (Fuß) Colorados im Winter allein bis März 2005, Sohn 2010 |

**Nicht sagen:** „erster Gedanke“ und andere erfundene Gedanken, Nächte unter null, „niemand suchte ihn“, Vision „exakt“ erfüllt, 127 Stunden als Einklemmzeit. **Nicht zeigen:** Urin, Knochenbruch, Klinge am Arm.

Quellen: NBC wbna5954087, 5956900, 8409508 · outsideonline.com „Trapped“ · CNN-Transkripte 02., 05. und 08.05.2003 · npshistory.com/morningreport/2003/05-05.htm · climb-utah.com/Roost/bluejohn2.htm · Deseret News 09.05. und 07.11.2003 · Guardian 15.12.2010

## Nur für diese Reihe
Keine Erklärblöcke, Erklärung an laufende Handlung hängen, Jahr und Ort klein ins Bild, nach der Auflösung nicht sofort Schluss.

## Bauen
Je Folge `szenen/folgeNN/` mit `text.txt`, `scene.js`, `ton.py`, dazu `szenen/welt.js` (Bühnen). `SZENEN=serien/ralston/szenen python3 studio/stile/folgen.py zeiten NN serien/ralston/words/short_NN.json`, `bash studio/stile/bogen.sh ralston NN ziel.jpg` (Kontaktbogen), `C=20 bash studio/stile/folgen.sh ralston NN` (die Reihe lief mit CRF 20). Langvideo: `szenen/lang.py`, `szenen/folgelang/plan.txt`, `bash szenen/lang.sh`.
Stiltest (sechs Stile): `bash szenen/bauen.sh zielordner [stil]`, Zeiten `szenen/zeiten.py`.
