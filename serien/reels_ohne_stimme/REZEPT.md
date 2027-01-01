# Reels ohne Stimme: was wir bei Katze und Tusche gelernt haben
**Arbeitsstand aus zwei Videos (29./30.12.2026), Wirkung nicht belegt.** Seit 30.12.2026 mit Freigabe des Nutzers Teil von `/video`; die Gestaltung bleibt frei. Eine ganze wahre Geschichte in 52 s: Animation, Text im Bild, Musik, kein Sprecher. Einzelheiten, alle Fehler und Lösungen: `../scarlett/STILTEST.md` (Comic, Lichtfigur, Pixel, PS2, 3D-Kino) und `../strohsoldaten/STILTEST.md` (Tusche, Schulheft, 3D-Schlacht, Schattentheater, Manga). Vor dem Bau den Abschnitt des gewählten Stils lesen.

## Was der Nutzer dazu gesagt hat
- Messen „ohne meine einschätzung“: Ursachen aus Zahlen ableiten, nicht aus seinem Eindruck.
- **Produktion vereinfachen, gemeinsames Gerüst** (30.12., Idee zum Ausprobieren): 52 s, 15 Szenen, Takt, Bogen (Gefahr, Notlage, Plan, Ruhe, großer Moment, Auflösung), Kästen und Prüfung bleiben gleich; neu sind nur 15 Sätze, Hauptfigur und Orte. Gemeinsames beim nächsten Reel herausziehen, nicht vorab bauen. Vorschlag ohne Antwort: erst die Satzliste mit ihm durchgehen, dann bauen.
- Musik macht für ihn 80 % des Erfolgs aus; diesen Sound nehmen, das ist abgeklärt. „Sound und alles passt perfekt zusammen.“
- Stile sollen sich „wirklich austoben“: auf den Beat, Aufflackern, Licht. Gern selbst starke virale Gewinner suchen und sich inspirieren lassen, keine Kopien, keine Kopien-Accounts.
- Richtung: packend, erschreckend, heroisch. Krieger, Könige und Tierrettung sind Beispiele, keine Vorgabe.
- Lob: Tusche und 3D-Schlacht „großartig“, Manga „extrem gut, merken“, Lichtfigur „gut geworden“, Schattentheater „eher für ein anderes Thema“. Schulheft: Look überzeugte nicht.
- Kritik: „es passieren einfach dinge“ (Schnitt zu schnell für die Geschichte), „bisschen schlecht lesbar“ (Pinselschrift), Katze im ersten Test „langweilig“.

## Vor dem Bau: so entstand der Clip, den er „extrem gut“ fand (Brüder, Manga, 30.12.)
Er: „am besten merken was beachtet wurde vor produktion“. Gilt als Vorbereitung für Reels **und** Reihen; Stil, Farben und Bilder sind Sache der jeweiligen Geschichte. Sein Urteil, noch keine Zuschauerzahlen.
1. **Geschichte mit Beleg wählen:** Gewinner und Flops der Konkurrenz ansehen. Dann nur belegte Einzelheiten auflisten, Widersprüchliches weglassen, bei Lebenden keine Nachnamen und keine Porträtähnlichkeit.
2. **Letzte Kritik zuerst einarbeiten:** Aus „es passieren einfach dinge“ wurden 6 Einstellungen zu rund 3 s, jede mit einem Satz und einem Zweck.
3. **Zeiten vor Bildern:** Schnitte auf den Taktschlägen, die größte Tat genau auf dem Musikeinsatz, alles in einer Datei (`zeiten.js`) für jeden Stil.
4. **`playbook` prüft das Drehbuch vor dem ersten Bild,** und seine Punkte werden eingearbeitet. Hier fünf: Einstieg mit Widerspruch („in die falsche Richtung“) · Zeitsprung ausgesprochen · jeder Satz folgt aus dem vorigen („Dem Pfeil folgt ein Seil. Dem Seil folgt er.“) · Text verrät die Tat nicht vorher · Schluss öffnet die nächste Frage und führt zum Anfang zurück.
5. **Wer ist wer, ohne Erklärung:** je Person ein festes Merkmal ab Bild 1, Nebenfiguren nur als Schatten, dazu ein Zeichen, das den Fortschritt zeigt (drei Gesichter, zwei leuchten).
6. **Eine Akzentfarbe** nur für das Wichtigste (hier Rot für Stern, Seil, Schlüsselzeile).
7. **Liste alter Bildfehler vor dem Rendern** an den Bau-Agenten (`qualitaet.md` Punkt 5).
8. **Selbst in voller Größe nachsehen, zuerst die Hände:** Die leeren Fäuste am Schluss hatte der Agent nicht gemeldet.

## Aufbau, mit dem wir weiterarbeiten (Wirkung nur vermutet)
1. **Eine Figur, die etwas tun muss,** und eine offene Frage bis zum Schluss. Jede Szene ist die Folge der vorigen, ein Satz je Szene, etwa 3 bis 4 s, 15 Szenen.
2. **Bild 1 zeigt schon die Gefahr,** in Bewegung, Text ab Sekunde 0 lesbar (bei Tusche erst in der neuen Fassung).
3. **Vor dem großen Einsatz Ruhe,** Gesicht nah, dann die Tat genau auf den Schlag und ein Umschlag der ganzen Bildwelt. Wenige große Lichtmomente statt Dauerblitzen, höchstens drei helle Blitze je Sekunde.
4. **Jede Wiederholung sieht anders und schlimmer aus.** Nach einem Höhepunkt sofort die nächste Frage zeigen.
5. **Entscheidung sichtbar machen:** „SIE KÖNNTE BLEIBEN.“, dann „ABER SIE DREHT UM.“ (nur Katze)
6. Text in klaren Kästen (bei Tusche erst in der neuen Fassung), zwei Zeilen, nie über Augen oder Pfoten; unten 20 % und rechts 12 % frei.
7. Familienfreundlich: Seile nie so, dass es nach Erhängen aussieht (Brustgurt, zwei Seile neben dem Kopf), Pfeile nur in Stroh, Funken und rote Federn nie wie Wunden.

## Bauen (24 B/s, 52,05 s = 1.249 Bilder)
Taktraster `K(k)=0,16+0,6105·k`, erster Einsatz Schlag 21, großer Einsatz Schlag 58. Texte und Zeiten nur in `szenen/lang.js`.
0. **Einrichten:** `bash studio/setup.sh basis`; für 3D-Schlacht und PS2 zusätzlich `ps2`. **Vorher aus `/video`:** Schritte 1, 2, 4, 9 und 10 gelten; 3 und 5 ohne `text.txt` und `stiltest.sh` (Fakten mit Quellen, `playbook`, `contrary`, `seo`). Ohne `wirkung.md` von `playbook` rendert nichts, ohne `geprueft` in `metadata.json` (Fakten, Qualität, SEO) lädt nichts hoch, auf Instagram dieselbe Reihenfolge einhalten: erst Prüfung, dann beide Plattformen.
1. **Sound holen** (liegt nie im Repo): `vidiq_video_upload` mit `uploadId` `7427f418-ac2a-4bb0-95e2-fefe0b06898f` (0 Credits), `videoUrl` laden, dann `mkdir -p output/reels && ffmpeg -i sound.mov -vn -c:a pcm_s16le output/reels/sound_voll.wav`. 30 s, 98,3 Schläge je Minute.
2. **Ton:** `python3 serien/reels_ohne_stimme/ton.py stroh` verlängert auf 52 s und setzt Effekte. Neue Geschichte: Name in der Liste **und** eigener Zweig mit ihren Schlägen. `ton.py` gilt nur für diesen Sound; bei anderem Raster mit `beat.py DATEI` messen (sucht 88 bis 109 Schläge je Minute) und den Musikbau neu anlegen.
3. **Bild:** Jedes Reel bekommt einen eigenen Ordner, auch wenn es zum selben Stoff eine Reihe gibt (sonst blockieren sich Upload-Logs und Prüfung). Ordner `serien/NAME/szenen/STIL/` nach dem Muster `scarlett/szenen/comic/lang.html` oder `strohsoldaten/szenen/tusche/lang.html`. Erst Einzelbilder: `node studio/stile/render.mjs …/lang.html still 0,19.5,36 ORDNER`, ansehen, dann `… video output/reels/NAME.bild.mp4 52.05 24 4` im Hintergrund (jeder Lauf ein eigener Zielordner). `folgen.sh` und `/video` ab Schritt 5b brauchen eine Stimme, hier nicht benutzen.
4. **Zusammensetzen:** `ffmpeg -i BILD -i TON -map 0:v -map 1:a -c:v libx264 -crf 20 -preset fast -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart ZIEL`, dann `python3 studio/gate.py ZIEL` und `python3 studio/videoblick.py ZIEL --jede 2`, Bogen selbst ansehen.
5. **Hochladen erst nach seinem Ja:** `metadata.json` nach `serien/scarlett/metadata.json` (`tags_ohne` ist Pflicht, `file` zeigt auf `../../output/reels/NAME.mp4`). YouTube `python3 serien/reels_ohne_stimme/hoch.py serien/NAME --wirklich` (`upload.py` verlangt eine Stimme); das Video bleibt bis zum Termin privat, vorher im Studio auf Ansprüche an der Musik prüfen. Instagram wie in `/video`. TikTok lädt er selbst hoch, er bekommt Datei, Titel und Hashtags.
6. **Danach:** Video in die vidIQ-Ablage, `uploadId` in `instagram_log.json`, Eintrag bei `NEU` in `studio/metrik.py`.

**Fallen:** `schrift_klar.woff2` kennt nur Großbuchstaben, Ziffern und ÄÖÜ, keine „“, kein ß; `schrift_lang.woff2` nur die Zeichen der Tusche-Texte. Fehlende Zeichen erscheinen still in fremder Schrift. Neue Schrift vor READY mit `document.fonts.load` laden, sonst fehlt sie im ersten Bild. 3D (Blender) braucht hier Stunden, nur mit seiner Grafikkarte.

## Zahlen (30.12., jeweils unter einem Tag)
| | YouTube | Instagram | TikTok |
|---|---|---|---|
| Katze, Comic | 1.750 Aufrufe, 3,5 Likes je 100 | 315, 5,1 | 128, 5,5 |
| Tusche, Pinselschrift | 1.312, 2,6 | 137, 0,7; 59,5 % in 3 s weg | rund 250 kurz nach dem Start, laut Nutzer „die meisten likes jemals“ (bisher höchstens 12), genaue Zahl ab 31.12. früh über Buffer |
Übliche neue Shorts auf YouTube: Median 1,7 Likes je 100.
**Tusche, neue Fassung auf Instagram (gemessen 01.01. nach 2 Tagen): 13.315 Aufrufe, 165 Likes, 46 gespeichert, 16 geteilt, nur 18,2 % in 3 s weg** (alte Fassung 137 Aufrufe, 59,5 %). Bestwert aller 27 Reels. Geändert waren zwei Dinge: klare Textkästen mit Blockschrift statt Pinselschrift, und das erste Bild (Nacht und Lichtermeer des Feindes sofort sichtbar); dazu Uhrzeit und Tag. Belegt ist der Unterschied, vermutet die Ursache: In den ersten 3 s ist sofort lesbar und sichtbar, worum es geht. Die Katze blieb bei 515 Aufrufen und 51,9 %.
Vorsicht: ein Video, kein Gegentest. **Gegen „es waren die Kästen“:** Die Katze hatte klare Kästen und blieb trotzdem bei 515 Aufrufen. Beide schwachen Reels liefen am 29.12. abends um 20:32 und 21:32 als viertes und sechstes des Tages (dazwischen kam Erasto 02 um 21:02 trotzdem auf 1.619, die Uhrzeit ist also auch nur eine Vermutung), die starke Fassung am 30.12. mittags als erstes. Saubere Probe: die Katze **unverändert** mittags noch einmal (nur nach seinem Ja).

## Belegt, vermutet, widerlegt
- **Gemessen (`daten/trend_2026-12-29.json`):** 14 fremde Reels mit diesem Sound liegen bei 1.700 bis 5,8 Mio. Aufrufen, der Sound allein erklärt es also nicht. An zehn Reels gemessen: Starke blitzen selten (0,2 je Sekunde), schwache oft (1,2); die schwachen stammen alle von einem Account.
- **Vermutet:** Figur, die nicht aufhören darf, Wenn-dann-Satz ab Bild 1, abgeschlossene Geschichte in 45 bis 58 s. Titel zu Flucht oder Rückkehr über 1 Mio.: 9 von 25, andere 26 von 247.
- **Nicht belegt:** eine Lücke auf Deutsch (nur in wenigen Suchen nichts gefunden), Nutzen von Taktschnitt, „offenes Ende kostet Likes“.
- **Geschichten:** Ideen mit Quellen in der Trend-Datei (Taylor 1935, Zeppelin 1928) und in `strohsoldaten/STILTEST.md`. Fakten vor dem Bau neu prüfen.
- **Test E16** (`wissen/EXPERIMENTE.md`): zwei Reels im selben Stil, eines mit, eines ohne Entscheidung aus Liebe. Das Paar vor dem Bau festlegen und dort eintragen.
- **Offen, noch kein Ja:** kurze „Folgen“-Zeile erst nach der Pointe, TikTok-Fassung mit 20 bis 25 s, falls die Katze dort unter 1.000 bleibt.
