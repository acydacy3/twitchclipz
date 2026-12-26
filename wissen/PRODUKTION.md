# PRODUKTION
Hier steht nur, was für jede Geschichte taugt. Was ein einzelnes Video betraf, steht im `PLAN.md` der Serie. Einordnung: Skill `/n1`, Schritt 4. Feste Regeln stehen nur in `CLAUDE.md`; der Rest sind Arbeitsannahmen mit Anlass.

## Aufbau einer Serie: `serien/<name>/`
`skript/short_XX.txt` (nur gesprochener Text) · `voiceover/short_XX.mp3` · `words/short_XX.json` · `storyboard_XX.md` · `szenen/` · `metadata.json` · `upload_log.json`. Fertige Videos in `output/` (nicht in Git): vor dem Upload zusätzlich sichern, der Container ist flüchtig.

## Befehle
| Schritt | Befehl |
|---|---|
| Stimme lokal | Stimme 3 und 4, siehe unten; Probe: `python3 studio/material/tts.py skript.txt out.mp3` |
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
- Stimme: **Stimme 3 (Mann, düster) und Stimme 4 (Frau, ruhig) behalten und verfeinern** (Nutzer, 26.12.2026; nächster Wunsch: mehr Betonung). Referenzen `studio/material/stimmtest/runde3/`, einrichten mit `bash studio/setup.sh erzaehler`, sprechen mit `okene05_stimme3/klonen.py`, zusammensetzen mit `fuegen.py`, dazwischen Wortlaut prüfen mit `wortlaut.py`. Piper („Thorsten“, `tts.py`) nur noch als Rückfall und für schnelle Proben; `tts.py` spricht Zeile für Zeile; Pausen je Zeile mit `|0.7` am Zeilenende.
- Jahreszahlen: 1971 wird „neunzehnhundert einundsiebzig“ gesprochen, `tts.py` wandelt das selbst um. Aussprache von Zahlen und Namen vor dem Render mit vosk nachhören, Whisper verdeckt Fehler.
- Musik: ernst und leise, nie albern (Rückmeldung zum Zeichentrick). Bei Koepcke waren 12 dB unter der Stimme zu laut, danach 17–20 dB (ein Fall).
- Arme und Hände in normaler Größe: „eine Hand ist nur eine Hand“. Hände, die sich halten, müssen wirklich greifen: Finger um die andere Hand, nie Handrücken an Handrücken.
- **Kleine grafische Elemente, vom Nutzer gelobt, gern in Vielfalt statt als feste Regel:** Ausrufezeichen kurz vor der Berührung (kein Muss), tippender Textkasten (Pixel), einschlagende Panels mit Lautwort (Comic), Spielanzeige und Balken (PS2).
- Schilder und Zähler nie über Augen; bei Nahaufnahmen ausblenden. Untertitel am Schnitt leeren.
- **Comic-Rezept, vom Nutzer als „perfekt“ freigegeben (Testclip Koepcke):** `serien/koepcke/szenen/` als Vorlage. `serie.js` Bausteine, je Folge `text.txt` und `scene.js`, `klang.py` Ton, `bash bauen.sh 01` rendert, vertont und prüft.
- **PS2-Rezept, Testszene vom Nutzer mit „sehr gut geworden“ freigegeben:** `serien/okene/szenen/`. `welt.js` hält Figuren und Orte (kabine, gang, grund, see, raum), je Folge `zeiten.js` und `scene.js`, Zeitpunkte über `ut('UNTERTITEL')`, `klang.py NN`, `bash bauen.sh 01`. Vor dem Rendern Kontaktbogen aller Einstellungen ansehen.
- **Langvideo aus den Folgen:** `folgelang/plan.txt` (Satz plus Verweis auf Folge.Szene, neue Szenen `@nN` in `neu.js`), dann `lang.py` und `bash bauen.sh lang`. `quer.js` legt die Hochformat-Szenen breit auf 1920×1080, `klang.py lang` setzt den Ton der Folgen neu zusammen. Kürzen: Zeilen aus `plan.txt` streichen, der Rest passt sich an. 1 min Film = rund 1¼ min Render mit 4 Prozessen.
- Muster aus zwei Ausreißer-Shorts, bei uns **nicht gemessen**: laufender Zähler oder Maßstab · Querschnitt zeigt beide Seiten · Kälte für Gefahr, Wärme für Rettung.

## Teure Fehler
1. **Untertitel aus der Spracherkennung:** 10 Shorts gingen mit „Marathon des Apples“ live. Wörter kommen immer aus dem Skript.
2. **Themenfremde Bilder** bestanden alle automatischen Prüfungen. Kontaktabzug immer selbst ansehen.
3. **Musik bei −25 dB** war unhörbar. Mischung messen und anhören.
4. **Werkzeug liefert still nichts** und gilt als erfolgreich. Leeres Ergebnis muss ein Fehler sein. YouTube zeigt Änderungen bis zu einer Minute verspätet: erst dann zurücklesen.
5. **Regel stand geschrieben, der Riegel lief nie:** Jede Sperre einmal absichtlich auslösen.
6. **Riegel mit Fehlalarm** wird abgeschaltet. Lieber wenige, die treffen.
7. **Mehrteiliges abgebrochen**, Rest vergessen: Element für Element protokollieren.
8. YouTube begrenzt Uploads pro Tag; Thumbnails brachen nach etwa 9 Stück mit Fehler 429 ab.
9. **Fertiges ging mit dem Container verloren** (25.12.2026). Nach jedem fertigen Schritt committen und pushen, nicht erst am Ende. Nach der Freigabe: Stimme nach `voiceover/` (Git), Video in die vidIQ-Ablage (`vidiq_video_upload`, 0 Credits), `uploadId` in `serien/<serie>/instagram_log.json`. Rückholung nach Tagen noch ungeprüft. Neubau nur bei benanntem Fehler oder auf Wunsch.
10. **Update zerbrach Werkzeuge** (Stimme, Spracherkennung, 25.12.2026). Versionen in `studio/setup.sh` festnageln.

## Eichung der Bewegungsprüfung (25.12.2026)
Bildbewegung ohne Kamerabewegung, Schwelle 2,5, Median: Zoom oder Rauschen über Standbild 0,6–1,4 · Diashow 1,4 · animierter Querschnitt 27,8 · fremde Animationen 41–123. Ruhige Momente fallen auch darunter: erlaubt 25 % und höchstens 2,5 s am Stück. Flackern täuscht die Prüfung, das Urteil fällt am Kontaktabzug.
