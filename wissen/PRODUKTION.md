# PRODUKTION
Hier steht nur, was für jede Geschichte taugt. Was ein einzelnes Video betraf, steht im `PLAN.md` der Serie. Einordnung: Skill `/n1`, Schritt 4. Feste Regeln stehen nur in `CLAUDE.md`; der Rest sind Arbeitsannahmen mit Anlass.

## Aufbau einer Serie: `serien/<name>/`
`skript/short_XX.txt` (nur gesprochener Text) · `voiceover/short_XX.mp3` · `words/short_XX.json` · `szenen/` (mit `folgeNN/text.txt`, `scene.js`, `ton.py`) · `metadata.json` · `aufrufe.json` · `upload_log.json`. Fertige Videos in `output/` (nicht in Git): vor dem Upload zusätzlich sichern, der Container ist flüchtig.

## Befehle
| Schritt | Befehl |
|---|---|
| Einrichten, je Container | `bash studio/setup.sh ps2`, `bash studio/setup.sh erzaehler` (rund 6 GB; `alle` enthält beide nicht) |
| Neue Reihe | `cp -r studio/stile/vorlage serien/NAME/szenen` |
| Stimme | `klonen.py` → `wortlaut.py` → `stimme.sh` in `studio/material/stimmtest/okene05_stimme3/`; schreibt `voiceover/`, `words/`, `zeiten.js` |
| Kontaktbogen | `bash studio/stile/bogen.sh SERIE NN ziel.jpg` |
| Folge bauen, vertonen, prüfen | `bash studio/stile/folgen.sh SERIE NN [ton]` |
| Langvideo | `lang.sh` der Reihe, Muster `serien/concordia/szenen/` |
| Ansehen, Anhören | `studio/videoblick.py`, `studio/hoeren.py` |
| Hochladen | `python3 studio/upload.py serien/<name> <id>`; `--wirklich` nur nach Freigabe |
| Nur Einzelclips | `studio/worte.py`, `karaoke.py`, `ton.py`, `gate.py` |

## Standards
- **Umfang einer Reihe (Vorgabe des Nutzers):** nicht zwingend zehn Folgen, aber mehr als 2–3. Jede Folge hat eine logische Mindestlänge, die Abschnitte passen zusammen. Die ganze Geschichte kommt als normales Video auf den Kanal, **Ziel 2–4 Minuten** (5:41 war ihm zu lang, 8–10 hat er abgelehnt).
- 1080×1920, 30 B/s, yuv420p, Shorts nach Test E6 etwa 40–60 s (YouTube erlaubt 180 s). Ton −14 LUFS, Spitze unter −1 dBTP.
- Untertitel im unteren Drittel, Größe 104 (Hochformat) oder 76 (16:9), aktives Wort gold.
- Dramaturgie: bewegte Gefahr 0–2 s · Ort und Zeit bis 5 s · Verschärfung mit räumlichem Schnittbild · Wendung · Auflösung. Etwa alle 1–2 s ändert sich etwas Sichtbares.
- KI-Bilder nur für Schlüsselszenen, sonst Quellen mit Lizenz (`HERKUNFT.json`).
- Stimme: Stimme 3 und 4 (`VORGABEN.md`), nur `serie:folge:stimme` angeben. **Die Einstellung sitzt fest in `klonen.py`**, Referenzen in `runde3/`. Falsche Wörter aussortieren, im Zweifel Hörprobe. Piper (`tts.py`) nur als Rückfall.
- Jahreszahlen: 1971 wird „neunzehnhundert einundsiebzig“ gesprochen, im Text ausschreiben, sonst bricht `klonen.py` ab. Aussprache von Zahlen und Namen vor dem Render selbst nachhören, Whisper verdeckt Fehler.
- Musik: tragend, passend zur Szene, nie albern, Pflicht auch mit Stimme (`VORGABEN.md`). Unter Sätzen weicht sie aus (Koepcke: 12 dB darunter zu laut, 17–20 gut, ein Fall), in Pausen und beim größten Moment kommt sie nach vorn.
- Arme und Hände in normaler Größe: „eine Hand ist nur eine Hand“. Hände, die sich halten, müssen wirklich greifen: Finger um die andere Hand, nie Handrücken an Handrücken.
- **Kleine grafische Elemente, vom Nutzer gelobt, gern in Vielfalt statt als feste Regel:** Ausrufezeichen kurz vor der Berührung (kein Muss), tippender Textkasten (Pixel), einschlagende Panels mit Lautwort (Comic), Spielanzeige und Balken (PS2).
- Schilder und Zähler nie über Augen; bei Nahaufnahmen ausblenden. Untertitel am Schnitt leeren.
- **Comic-Rezept, vom Nutzer „perfekt“ genannt:** Koepcke, weiterentwickelt in `serien/erasto/szenen/serie.js`.
- **PS2-Rezept, vom Nutzer „sehr gut geworden“:** Okene, weiterentwickelt in `serien/concordia/szenen/serie.js` (Figuren, Orte, Licht). Zeitpunkte immer aus `zeiten.js`.
- **Langvideo aus den Folgen:** `folgelang/plan.js` nennt, welche Szene welcher Folge wann läuft, `neu.js` neue Szenen, `quer.js` legt Hochformat breit auf 1920×1080. Kürzen: Sätze streichen, der Rest passt sich an. 1 min Film = rund 1¼ min Render mit 4 Prozessen. `bauen.sh` nur für Koepcke und Okene.

## Teure Fehler
1. **Untertitel aus der Spracherkennung:** 10 Shorts gingen mit „Marathon des Apples“ live. Wörter kommen immer aus dem Skript.
2. **Themenfremde Bilder** bestanden alle automatischen Prüfungen. Kontaktabzug immer selbst ansehen.
3. **Musik bei −25 dB** war unhörbar. Mischung messen und anhören.
4. **Werkzeug liefert still nichts** und gilt als erfolgreich. Leeres Ergebnis muss ein Fehler sein. YouTube zeigt Änderungen bis zu einer Minute verspätet: erst dann zurücklesen.
5. **Regel stand geschrieben, der Riegel lief nie:** Jede Sperre einmal absichtlich auslösen. Einstieg, Spannung und Viralität sichert seit 30.12.2026 `wirkung.mjs`, Blender und fremde Engines nicht: dort selbst daran denken.
6. **Riegel mit Fehlalarm** wird abgeschaltet. Lieber wenige, die treffen.
7. **Mehrteiliges abgebrochen**, Rest vergessen: Element für Element protokollieren.
8. YouTube begrenzt Uploads pro Tag; Thumbnails brachen nach etwa 9 Stück mit Fehler 429 ab.
9. **Fertiges ging mit dem Container verloren** (25.12.2026). Nach jedem fertigen Schritt committen und pushen, nicht erst am Ende. Nach der Freigabe: Stimme nach `voiceover/` (Git), Video in die vidIQ-Ablage (`vidiq_video_upload`, 0 Credits), `uploadId` in `instagram_log.json`, Langvideo in `upload_log.json`. Rückholung nach 3 Tagen geprüft (28.12.): `vidiq_video_upload` mit `uploadId`, dann `videoUrl` laden. Neubau nur bei benanntem Fehler oder auf Wunsch.
10. **Update zerbrach Werkzeuge** (Stimme, Spracherkennung, 25.12.2026). Versionen in `studio/setup.sh` festnageln.

## Eichung der Bewegungsprüfung (25.12.2026)
Bildbewegung ohne Kamerabewegung, Schwelle 2,5, Median: Zoom oder Rauschen über Standbild 0,6–1,4 · Diashow 1,4 · animierter Querschnitt 27,8 · fremde Animationen 41–123. Ruhige Momente fallen auch darunter: erlaubt 25 % und höchstens 2,5 s am Stück. Flackern täuscht die Prüfung, das Urteil fällt am Kontaktabzug.
