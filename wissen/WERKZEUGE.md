# WERKZEUGE — geprüft 25.12.2026

Nichts davon läuft beim Start. `bash studio/setup.sh <name>` holt es nach `~/studio-engines`, Commits festgenagelt. Alle Engines rendern lokal, ohne Konto und ohne Schlüssel.

## Engines
| Name | Quelle (Lizenz) | Stark bei | Stand |
|---|---|---|---|
| `3d` | claude-animation-skills (MIT) | 15 Stile; `zach-d-films`: 3D-Figuren, Aufprall, Kräfte; auch Karte, Low-Poly | Einzelbilder gerendert |
| `stile` | explainer-video (MIT) | 132 Stile; Tatort-3D, Dossier, Schnittmodell, Kartenflug, Radar | Stilprüfung bestanden |
| `lemo` | lemo-opuscar (Code MIT) | 99 Stile; Titelkarten, Typografie | Einzelbilder gerendert |
| `hyperframes` | hyperframes 0.8.34 (Apache-2.0) | HTML zu MP4, Übergänge, Montage | Probe 1080×1920 gerendert |
| `manim` | manim 0.22.1 (MIT) | exakte Karten, Querschnitte, Zahlen; Vorlagen `studio/manim_szenen.py` | installiert |

**Nicht übernommen:** openmotion (setzt auf hyperframes auf, zielt auf einen Cloud-Dienst mit Anmeldung). remotion-dev/skills (nur Anleitungen, keine Engine, Repo ohne Lizenzdatei; Remotion selbst ist bis 3 Personen kostenlos).
**Lizenzgrenze:** Stil-Dokumente von lemo-opuscar (CC BY-NC) lesen und für eigene Filme nutzen, nicht in dieses Repo kopieren.

## Gemeinsamer Ablauf
Storyboard wählt je Szene **eine** Engine → stumme Clips mit gleicher Größe und Bildrate → Schnitt auf Wortgrenzen mit ffmpeg → `ton.py` → `gate.py`.
Faustregel: Mensch und Gefahr `3d` · Ort, Akte, Technik `stile` · Karte, Maß, Zahl `manim` · Schrift und Übergang `hyperframes` oder `lemo`. Höchstens zwei Engines je Short, sonst zerfällt der Look.

## Rendern im Container
- 4 Kerne, keine Grafikkarte. Browser: `/opt/pw-browsers/chromium`, nie Playwright nachinstallieren.
- `3d`: `GL=swiftshader`, `executablePath` auf den Browser setzen; 3–4 s je Einzelbild.
- `stile`: `CHROME_PATH=/opt/pw-browsers/chromium`; Prüfung `readcheck.mjs <stil> --aspect 9:16`.
- `lemo`: `PLAYWRIGHT_CHROME` auf den Browser, `LEMO_ANGLE=swiftshader`.
- `lemo`: `node core/render/still.mjs <demo> 2 6`; Schriften holt erst `build.sh` des Stils.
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
`studio/material/`: `commons.py` · `openverse.py` · `drive.py` · `upscale.py` · `suggest.py` (Suchvorschläge) · `trends.py` · `tts.py`.

## Früher geprüft und abgelehnt
ruflo, omniroute, claude-mem, claude-seo, Browser-Uploader.
