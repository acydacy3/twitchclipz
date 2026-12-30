# Reels ohne Stimme: was wir bei Katze und Tusche gelernt haben
**Arbeitsstand aus zwei Videos (29./30.12.2026), Wirkung nicht belegt, keine Regel fürs Konstrukt.** Eine ganze wahre Geschichte in 52 s: Animation, Text im Bild, Musik, kein Sprecher. Einzelheiten, alle Fehler und Lösungen: `../scarlett/STILTEST.md` (Comic, Lichtfigur, Pixel, PS2, 3D-Kino) und `../strohsoldaten/STILTEST.md` (Tusche, Schulheft, 3D-Schlacht, Schattentheater, Manga). Vor dem Bau den Abschnitt des gewählten Stils lesen.

## Was der Nutzer dazu gesagt hat
- Musik macht für ihn 80 % des Erfolgs aus; diesen Sound nehmen, das ist abgeklärt. „Sound und alles passt perfekt zusammen.“
- Stile sollen sich „wirklich austoben“: auf den Beat, Aufflackern, Licht. Gern selbst starke virale Gewinner suchen und sich inspirieren lassen, keine Kopien, keine Kopien-Accounts.
- Richtung: packend, erschreckend, heroisch. Krieger, Könige und Tierrettung sind Beispiele, keine Vorgabe.
- Lob: Tusche und 3D-Schlacht „großartig“, Manga „extrem gut, merken“, Lichtfigur „gut geworden“, Schattentheater „eher für ein anderes Thema“. Schulheft: Look überzeugte nicht.
- Kritik: „es passieren einfach dinge“ (Schnitt zu schnell für die Geschichte), „bisschen schlecht lesbar“ (Pinselschrift), Katze im ersten Test „langweilig“.

## Aufbau, der bei beiden funktioniert hat
1. **Eine Figur, die etwas tun muss,** und eine offene Frage bis zum Schluss. Jede Szene ist die Folge der vorigen, ein Satz je Szene, etwa 3 bis 4 s, 15 Szenen.
2. **Bild 1 zeigt schon die Gefahr,** in Bewegung, Text ab Sekunde 0 lesbar.
3. **Vor dem großen Einsatz Ruhe,** Gesicht nah, dann die Tat genau auf den Schlag und ein Umschlag der ganzen Bildwelt. Wenige große Lichtmomente statt Dauerblitzen, höchstens drei helle Blitze je Sekunde.
4. **Jede Wiederholung sieht anders und schlimmer aus.** Nach einem Höhepunkt sofort die nächste Frage zeigen.
5. **Entscheidung sichtbar machen:** „SIE KÖNNTE BLEIBEN.“, dann „ABER SIE DREHT UM.“
6. Text in klaren Kästen, zwei Zeilen, nie über Augen oder Pfoten; unten 20 % und rechts 12 % frei.
7. Familienfreundlich: Seile nie so, dass es nach Erhängen aussieht (Brustgurt, zwei Seile neben dem Kopf), Pfeile nur in Stroh, Funken und rote Federn nie wie Wunden.

## Bauen (24 B/s, 52,05 s = 1.249 Bilder)
Taktraster `K(k)=0,16+0,6105·k`, erster Einsatz Schlag 21, großer Einsatz Schlag 58. Texte und Zeiten nur in `szenen/lang.js`.
1. **Sound holen** (liegt nie im Repo): `vidiq_video_upload` mit `uploadId` `7427f418-ac2a-4bb0-95e2-fefe0b06898f` (0 Credits), `videoUrl` laden, dann `mkdir -p output/reels && ffmpeg -i sound.mov -vn -c:a pcm_s16le output/reels/sound_voll.wav`. 30 s, 98,3 Schläge je Minute.
2. **Ton:** `python3 serien/reels_ohne_stimme/ton.py stroh` verlängert auf 52 s und setzt Effekte. Je neue Geschichte einen Zweig mit eigenen Schlägen anlegen. Anderer Sound: Raster mit `beat.py DATEI` messen.
3. **Bild:** Ordner `serien/NAME/szenen/STIL/` nach dem Muster `scarlett/szenen/comic/lang.html` oder `strohsoldaten/szenen/tusche/lang.html`. Erst Einzelbilder: `node studio/stile/render.mjs …/lang.html still 0,19.5,36 ORDNER`, ansehen, dann `… video output/reels/NAME.bild.mp4 52.05 24 4` im Hintergrund (jeder Lauf ein eigener Zielordner). `folgen.sh` und `/video` ab Schritt 5b brauchen eine Stimme, hier nicht benutzen.
4. **Zusammensetzen:** `ffmpeg -i BILD -i TON -map 0:v -map 1:a -c:v libx264 -crf 20 -preset fast -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart ZIEL`, dann `python3 studio/gate.py ZIEL` und Kontrollbogen selbst ansehen.
5. **Hochladen erst nach seinem Ja:** YouTube `python3 serien/reels_ohne_stimme/hoch.py serien/NAME --wirklich` (`upload.py` verlangt eine Stimme), Instagram wie in `/video`. TikTok lädt er selbst hoch, er bekommt Datei, Titel und Hashtags.

**Fallen:** `schrift_klar.woff2` kennt nur Großbuchstaben, Ziffern und ÄÖÜ, keine „“, kein ß; `schrift_lang.woff2` nur die Zeichen der Tusche-Texte. Fehlende Zeichen erscheinen still in fremder Schrift. Neue Schrift vor READY mit `document.fonts.load` laden, sonst fehlt sie im ersten Bild. 3D (Blender) braucht hier Stunden, nur mit seiner Grafikkarte.

## Zahlen (30.12., jeweils unter einem Tag)
| | YouTube | Instagram | TikTok |
|---|---|---|---|
| Katze, Comic | 1.750 Aufrufe, 3,5 Likes je 100 | 315, 5,1 | 128, 5,5 |
| Tusche, Pinselschrift | 1.312, 2,6 | 137, 0,7; 59,5 % in 3 s weg | nicht bekannt |
Übliche neue Shorts auf YouTube: Median 1,7 Likes je 100. Tusche lief auf YouTube gut und auf Instagram schlecht, mit demselben Einstieg: Ursache offen. Neue Fassung mit Kästen seit 30.12. 11:44 Uhr auf Instagram.

## Belegt, vermutet, widerlegt
- **Gemessen (11 fremde Reels, `daten/trend_2026-12-29.json`):** gleicher Sound bei 1.700 bis 5,8 Mio. Aufrufen, der Sound allein erklärt es also nicht. Starke Reels blitzen selten (0,2 je Sekunde), schwache oft (1,2); die schwachen stammen alle von einem Account.
- **Vermutet:** Figur, die nicht aufhören darf, Wenn-dann-Satz ab Bild 1, abgeschlossene Geschichte in 45 bis 58 s. Titel zu Flucht oder Rückkehr über 1 Mio.: 9 von 25, andere 26 von 247.
- **Nicht belegt:** eine Lücke auf Deutsch (nur in wenigen Suchen nichts gefunden), Nutzen von Taktschnitt, „offenes Ende kostet Likes“.
- **Geschichten:** Ideen mit Quellen in der Trend-Datei (Taylor 1935, Zeppelin 1928) und in `strohsoldaten/STILTEST.md`. Fakten vor dem Bau neu prüfen.
- **Test E16** (`wissen/EXPERIMENTE.md`): zwei der nächsten Reels im selben Stil, eines mit, eines ohne Entscheidung aus Liebe.
- **Offen, noch kein Ja:** kurze „Folgen“-Zeile erst nach der Pointe, TikTok-Fassung mit 20 bis 25 s, falls die Katze dort unter 1.000 bleibt.
