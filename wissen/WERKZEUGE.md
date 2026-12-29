# WERKZEUGE — geprüft 29.12.2026

Nichts davon läuft beim Start. `bash studio/setup.sh <name>` holt es nach `~/studio-engines`, Commits festgenagelt. Alle Engines rendern lokal, ohne Konto und ohne Schlüssel.

## Engines
| Name | Quelle (Lizenz) | Stark bei | Stand |
|---|---|---|---|
| `3d` | claude-animation-skills (MIT) | 15 Stile; `zach-d-films`: 3D-Figuren, Aufprall, Kräfte; auch Karte, Low-Poly | Einzelbilder gerendert |
| `stile` | explainer-video (MIT) | 132 Stile; Tatort-3D, Dossier, Schnittmodell, Kartenflug, Radar | Stilprüfung bestanden |
| `lemo` | lemo-opuscar (Code MIT) | 99 Stile; Titelkarten, Typografie | Einzelbilder gerendert |
| `hyperframes` | hyperframes 0.8.34 (Apache-2.0) | HTML zu MP4, Übergänge, Montage | Probe 1080×1920 gerendert |
| `blender` | bpy 5.3.1 (GPL, für Filme frei) | Licht, Wasser, Tiefe, eigene 3D-Figuren; keine echten Menschen | Stiltest Okene gerendert |
| `manim` | manim 0.22.1 (MIT) | exakte Karten, Querschnitte, Zahlen; Vorlagen `studio/manim_szenen.py` | installiert |

**Nicht übernommen:** openmotion (setzt auf hyperframes auf, zielt auf einen Cloud-Dienst mit Anmeldung). remotion-dev/skills (nur Anleitungen, keine Engine, Repo ohne Lizenzdatei; Remotion selbst ist bis 3 Personen kostenlos).
**Lizenzgrenze:** Stil-Dokumente von lemo-opuscar (CC BY-NC) lesen und für eigene Filme nutzen, nicht in dieses Repo kopieren.

## Gemeinsamer Ablauf
**Reihen laufen in den eigenen Stilen über `folgen.sh` (`PRODUKTION.md`).** Nur für Einzelclips fremder Engines: je Szene **eine** Engine → stumme Clips gleicher Größe → ffmpeg → `ton.py` → `gate.py`.
Faustregel: Mensch und Gefahr `3d` · Ort, Akte, Technik `stile` · Karte, Maß, Zahl `manim` · Schrift und Übergang `hyperframes` oder `lemo`. Höchstens zwei Engines je Short, sonst zerfällt der Look.

## Rendern im Container
- 4 Kerne, keine Grafikkarte. Browser: `/opt/pw-browsers/chromium`, nie Playwright nachinstallieren.
- `3d`: `GL=swiftshader`, `executablePath` auf den Browser setzen; 3–4 s je Einzelbild.
- `stile`: `CHROME_PATH=/opt/pw-browsers/chromium`; Prüfung `readcheck.mjs <stil> --aspect 9:16`.
- `lemo`: `PLAYWRIGHT_CHROME` auf den Browser, `LEMO_ANGLE=swiftshader`.
- `lemo`: `node core/render/still.mjs <demo> 2 6`; Schriften holt erst `build.sh` des Stils.
- `blender`: Cycles auf der CPU, 540×960, 4 Proben, Entrauscher auf FAST: etwa 10 s je Bild und Prozess. Zuerst messen: Der gründliche Entrauscher brauchte allein rund 25 s. 17 s Film = 400 Bilder, also im Hintergrund.
- **Eigene Stile** `studio/stile/` (`zeichentrick`, `scherenschnitt`, `pixel`, `comic`, `ps2`): 17 s Film in 2–5 Minuten. `node studio/stile/render.mjs index.html still 1,5 ordner` oder `video out.mp4 17 24 1`. Gemeinsame Figuren: `serien/koepcke/szenen/figuren.js`; Klänge: `tonlib.py`. PS2 braucht einmal `setup.sh ps2` (Three.js, MIT). Schriften alle OFL.
- `hyperframes`: `HYPERFRAMES_BROWSER_PATH=/opt/pw-browsers/chromium npx hyperframes render <projekt>`; 10 s Leerszene in 13 s. Nutzungsdaten sind abgeschaltet. `cloud`, `lambda`, `cloudrun`, `publish` nie ohne Zustimmung.
- Grafikkarte des Nutzers: Er hat sie für alles freigegeben, was hilft. Nutzbar, sobald sein Rechner verbunden ist.

## Kosten
| Klasse | Was |
|---|---|
| Kostenlos, lokal | Engines oben, ffmpeg, Piper, faster-whisper, eigene Musik und Effekte |
| Kostenlos mit Grenzen | YouTube-API, Commons, Openverse, Hugging-Face-Bilder (Tageskontingent), Buffer |
| Hardwareabhängig | KI-Video lokal: ohne Grafikkarte nicht sinnvoll |
| Credits, nur nach Zustimmung | ElevenLabs, Higgsfield, vidIQ |

## Material
`studio/konkurrenz.py`: fremde Kanäle über die YouTube-API, kostenlos.
`studio/material/`: `commons.py` · `openverse.py` · `drive.py` · `upscale.py` · `suggest.py` (Suchvorschläge) · `trends.py` · `tts.py`.

## Früher geprüft und abgelehnt
- **youtube-agent-skill** (MIT, 25.12.2026): sauber, ohne Schlüssel. Für echte Reihen in `seo` und `analytics` eingebaut (Schritt 10 und 12 in `/video`): Titelprüfung `studio/titel.py`, Suchprobe, Einordnung der Absprünge. Absprung mit gesprochenem Satz (`metrik.py --kurve … --words`), Titelregeln in `seo`, zwei Hook-Muster in `playbook`. Der Hook-Zähler liest nur Englisch und trennt laut eigener Messung Hits kaum von Flops. Am 28.12.2026 Coaching und Kommentar-Entwürfe sinngemäß nach `reichweite` übernommen, ebenso die Community-Routine aus **social-media-skills** (MIT). Abgelehnt: ScrapeCreators und yutu (Nutzer).
- **Chatterbox-Stimme** (MIT, 25.12.2026): vom Nutzer nach dem Testclip abgelehnt („sehr unmenschlich, gedämpft“). Nicht erneut vorschlagen; Code im Git-Verlauf (`studio/material/stimme/`).
- **MoneyPrinterTurbo** (MIT, 25.12.2026): nicht übernommen. Setzt Stockclips, Stimme und Untertitel zusammen, also die Machart, von der wir weg wollen; braucht für Skript und Clips fremde Dienste mit Schlüssel; die mitgelieferte Musik stammt laut Anleitung aus YouTube-Videos (Sperrgefahr).
- **graphify** (Apache-2.0, 25.12.2026, an einer Kopie getestet): nicht übernommen. Unser Wissen ist 29 KB groß, der Graph 955 KB, sein Bericht 12 KB. Von drei Testfragen (Musikpegel, Uhrzeiten, Jahreszahlen) kam keine Antwort aus `wissen/`, die erste kostete rund 2.000 Token. Neu prüfen, falls `wissen/` über 200 KB wächst.
- ruflo, omniroute, claude-mem, claude-seo, Browser-Uploader.
- **Stimmtest 26.12.2026** (`studio/material/stimmtest/`, gewählt sind Qwen, Runde 3, Stimme 3 und 4, siehe `PRODUKTION.md`): Qwen3-TTS VoiceDesign und VoxCPM2 (beide Apache-2.0), Tontaube V1.1 (eigene Lizenz: kommerziell frei unter 200.000 € Umsatz, Hinweis „Powered by TontaubeV1“ nötig). Laufen ohne Grafikkarte, 20 s Ton brauchen etwa 40–110 s. Text am Stück sprechen lassen, nicht satzweise. ElevenLabs Gratis: laut Anbieter keine kommerzielle Nutzung.
