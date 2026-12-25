# Stiltest Okene (25.12.2026): eine Szene, drei Stile, je 16,8 s

Text und Stimme sind gleich (`../skript/stiltest.txt`, Piper Thorsten high). Der Griff sitzt überall bei 11,08 s.

| Ordner | Stil | Bauen |
|---|---|---|
| `kino-blender/` | 3D-Figuren im Kinolicht | `python3 shots.py <s1…s5> fr all 75 4`, Reihenfolge s1 s1b s2 s3 s4 s5 mit 24 B/s; `schrift/` mit `alpha` rendern und darüberlegen |
| `zeichentrick/` | Querschnitt-Cartoon | `node ../render.mjs index.html video b.mp4 16.8 30 2` |
| `scherenschnitt/` | Papier-Plakat in drei Farben | wie oben, 24 B/s |

- Ton: `klang.py a|b|c bild.mp4 ziel.mp4`. Alles erzeugt, nichts geladen. Erwartet Stimme unter `vo/vo.wav`.
- `lib.js` liegt eine Ebene über den Seiten, bei `kino-blender/schrift/` zwei.
- Texturen (`TEXTUREN=…`): Poly Haven, CC0: coast_sand_01, rusty_metal_02, rusty_metal_sheet, rusty_painted_metal (je diff, nor_gl, rough). Nicht im Repo.
- Schriften: Lilita One, Anton, Barlow Condensed (OFL).

Belege: ABC News, Today, Inquirer/AP, gCaptain (Dezember 2013): Schiffskoch, rund 60 Stunden, rund 30 m Tiefe.
