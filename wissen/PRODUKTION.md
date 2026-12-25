# PRODUKTION

## Aufbau einer Serie: `serien/<name>/`
`skript/short_XX.txt` (nur gesprochener Text) · `voiceover/short_XX.mp3` · `words/short_XX.json` · `storyboard_XX.md` · `szenen/` · `metadata.json` · `upload_log.json`. Fertige Videos in `output/` (nicht in Git): vor dem Upload zusätzlich sichern, der Container ist flüchtig.

## Befehle
| Schritt | Befehl |
|---|---|
| Stimme lokal | `python3 studio/material/tts.py skript.txt out.mp3` |
| Wortzeiten | `python3 studio/worte.py stimme.mp3 skript.txt words.json` |
| Untertitel | `python3 studio/karaoke.py words.json ut.ass` (`--wide` für 16:9) |
| Ton mischen | `python3 studio/ton.py bild.mp4 stimme.mp3 fertig.mp4 --sfx sfx.json --ass ut.ass` |
| Prüfen | `python3 studio/gate.py fertig.mp4 --stimme … --words … --skript …` |
| Ansehen, Anhören | `studio/videoblick.py`, `studio/hoeren.py` |
| Hochladen | `python3 studio/upload.py serien/<name> <id>`; `--wirklich` nur nach Freigabe |

## Standards
- **Umfang einer Reihe (Vorgabe des Nutzers):** nicht zwingend zehn Folgen, aber mehr als 2–3. Jede Folge hat eine logische Mindestlänge, die Abschnitte passen zusammen. Die ganze Geschichte kommt als normales Video auf den Kanal, **Ziel 2–4 Minuten** (5:41 war ihm zu lang, 8–10 hat er abgelehnt).
- 1080×1920, 30 B/s, yuv420p, Shorts nach Test E6 etwa 40–60 s (YouTube erlaubt 180 s). Ton −14 LUFS, Spitze unter −1 dBTP.
- Untertitel im unteren Drittel, Größe 104 (Hochformat) oder 76 (16:9), aktives Wort gold.
- Dramaturgie: bewegte Gefahr 0–2 s · Ort und Zeit bis 5 s · Verschärfung mit räumlichem Schnittbild · Wendung · Auflösung. Etwa alle 1–2 s ändert sich etwas Sichtbares.
- KI-Bilder nur für Schlüsselszenen, sonst Quellen mit Lizenz (`HERKUNFT.json`).
- Stimme: Piper „Thorsten“, Stufe `high`. Vom Nutzer bestätigt, auch gegen eine neue KI-Stimme. `tts.py` spricht Zeile für Zeile; Pausen je Zeile mit `|0.7` am Zeilenende.
- Jahreszahlen: 1971 wird „neunzehnhundert einundsiebzig“ gesprochen, `tts.py` wandelt das selbst um. Im Koepcke-Short 1 sagt die Stimme noch „eintausendneunhundert…“. Aussprache von Zahlen und Namen vor dem Render mit vosk nachhören, Whisper verdeckt sie.
- Musik: ernst und leise, nie albern (Rückmeldung zum Zeichentrick). Messung über 200 Hz während der Sprache: 12 dB unter der Stimme war zu laut, Ziel 17–20 dB.
- Arme und Hände in normaler Größe: „eine Hand ist nur eine Hand“. Hände, die sich halten, müssen wirklich greifen: Finger um die andere Hand, nie Handrücken an Handrücken.
- **Baustein Berührung** (vom Nutzer ausdrücklich gelobt): kurze Stille davor, dann im selben Bild Kamerastoß, Blasen oder Splitter, Schlag im Ton; die Umgebung reagiert mit..
- **Miniatur-Kino, Korrekturen des Nutzers für die nächste Szene:** Hand kleiner (höchstens Gesichtshöhe) · Arm kommt aus einer sichtbaren Öffnung, nie durch die geschlossene Tür · Ursache vor Wirkung: erst greift der Taucher sichtbar zu, dann schließt sich die andere Hand.
- **Stile lernen mit:** Kritik je Stil hier eintragen und vor der nächsten Szene lesen. Testszenen nicht neu rendern, sondern in der echten Produktion umsetzen.
- Schilder und Zähler nie über Augen; bei Nahaufnahmen ausblenden. Untertitel am Schnitt leeren.
- **Weitere gelobte Bausteine:** tippender Textkasten (Pixel), einschlagende Panels mit Lautwort (Comic), Spielanzeige und Kamera (PS2). Alles in `studio/stile/`, themenneutral.
- **Comic-Rezept, vom Nutzer als „perfekt“ freigegeben (Testclip Koepcke):** `serien/koepcke/szenen/` als Vorlage. `serie.js` Bausteine, je Folge `text.txt` und `scene.js`, `klang.py` Ton, `bash bauen.sh 01` rendert, vertont und prüft. Erstes Panel groß, das zweite schiebt sich hinein; nie eine leere Halbseite. Bei Toten kein Lautwort und kein Schlag.
- **PS2-Look, Urteil des Nutzers:** Der Stiltest war „hundert mal besser animiert“ als die erste Folge 5. Unterschied: Texturen statt glatter Farben, dunkles warmes Licht, Kamera über der Schulter, Zugriff in Nahaufnahme, danach die Reaktion im Gesicht. Einen gelobten Stiltest als Code übernehmen, nicht nachbauen.
- **PS2-Rezept, Testszene vom Nutzer mit „sehr gut geworden“ freigegeben:** `serien/okene/szenen/`. `welt.js` hält Figuren und Orte (kabine, gang, grund, see, raum), je Folge `zeiten.js` und `scene.js`, Zeitpunkte über `ut('UNTERTITEL')`, `klang.py NN`, `bash bauen.sh 01`. Vor dem Rendern Kontaktbogen aller Einstellungen ansehen: Dort fielen verdeckte Welle, Beine durchs Auto und abgeschnittene Figuren auf.
- **Langvideo aus den Folgen:** `folgelang/plan.txt` (Satz plus Verweis auf Folge.Szene, neue Szenen `@nN` in `neu.js`), dann `lang.py` und `bash bauen.sh lang`. `quer.js` legt die Hochformat-Szenen breit auf 1920×1080, `klang.py lang` setzt den Ton der Folgen neu zusammen. Kürzen: Zeilen aus `plan.txt` streichen, der Rest passt sich an. 1 min Film = rund 1¼ min Render mit 4 Prozessen.
- Die Stimme ist dem Nutzer etwas zu **monoton**: Spannung über Pausen, kurze Sätze und Tempo je Zeile holen, nicht über eine andere KI-Stimme.
- Muster aus zwei Ausreißer-Shorts und dem Stiltest: Gefahr im ersten Bild · laufender Zähler oder Maßstab · Querschnitt zeigt beide Seiten · kurze Stille vor dem Schlag · Kälte für Gefahr, Wärme für Rettung. Wirkung auf unserem Kanal noch **nicht gemessen**.

## Teure Fehler
1. **Untertitel aus der Spracherkennung:** 10 Shorts gingen mit „Marathon des Apples“ live. Wörter kommen immer aus dem Skript.
2. **Themenfremde Bilder** bestanden alle automatischen Prüfungen. Kontaktabzug immer selbst ansehen.
3. **Musik bei −25 dB** war unhörbar. Mischung messen und anhören.
4. **Werkzeug liefert still nichts** und gilt als erfolgreich. Leeres Ergebnis muss ein Fehler sein.
5. **Regel stand geschrieben, der Riegel lief nie:** Jede Sperre einmal absichtlich auslösen.
6. **Riegel mit Fehlalarm** wird abgeschaltet. Lieber wenige, die treffen.
7. **Mehrteiliges abgebrochen**, Rest vergessen: Element für Element protokollieren.
8. YouTube begrenzt Uploads pro Tag; Thumbnails brachen nach etwa 9 Stück mit Fehler 429 ab.
9. **Update zerbrach Werkzeuge** (Stimme, Spracherkennung, 25.12.2026). Versionen in `studio/setup.sh` festnageln.

## Eichung der Bewegungsprüfung (25.12.2026)
Gemessen: was sich im Bild bewegt, nachdem die Kamerabewegung herausgerechnet ist. Schwelle 2,5.
| Material | Median |
|---|---|
| Zoom, Schwenk, Rauschen über Standbild (5 Clips) | 0,6–1,4 |
| Alter Diashow-Short | 1,4 |
| Animierter Querschnitt | 27,8 |
| 8 fremde Animationsclips | 41–123 |

Grenze: Ein ruhiger Moment einer echten Animation fällt ebenfalls unter die Schwelle. Erlaubt sind 25 % und höchstens 2,5 s am Stück. Flackern oder ein wandernder Kasten über einem Standbild täuschen die Prüfung. Das Urteil fällt `qualitaet` am Kontaktabzug.
- **Fertige Shorts aufheben:** Der Container vergisst `output/`. Jede fertige Datei mit `vidiq_video_upload` (localFile, 0 Credits) ablegen und die `uploadId` in `serien/<serie>/instagram_log.json` schreiben; damit gibt es jederzeit einen neuen Download-Link. Der Drive-Zugang nimmt nur Dateien bis etwa 7 MB. Wie lange vidIQ Dateien behält, ist nicht geprüft.
