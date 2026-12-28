# ARCHIV — Grundsanierung 25.12.2026

Vollständiger alter Stand: Commit **`bfc209e`**. Einzelnes zurückholen: `git show bfc209e:<pfad> > <ziel>`, alles auflisten: `git ls-tree -r --name-only bfc209e`.

## 1. Was war vorhanden?
3.060 Dateien: ein Wissens-Vault mit 88 Notizen, 2.112 Dateien Fremdcode (OpenMontage), 4 Skills, 2 Befehle, 3 Hook-Skripte, 61 eigene Python-Dateien, sechs Serienordner. Keine Agentendefinitionen.

## 2. Was war redundant?
- Vier Start- und Einrichtungsskripte; zwei davon verwiesen auf den nicht vorhandenen Ordner `werkzeuge/`.
- Bau- und Upload-Skripte je Serie kopiert, zwei Skriptordner für Prosperi, eine alte Projektkopie als ZIP.
- Der Start installierte jedes Mal schwere Pakete im Hintergrund, eines davon scheiterte immer.
- Vier „aktive“ Experimente, die nie gestartet wurden.

## 3. Was wurde geändert?
- Ein Kern (`CLAUDE.md`), sechs Wissensdateien, elf Agenten, zwei Skills (`/video`, `/n1`), ein Werkzeugordner `studio/`.
- Prüfung misst jetzt das fertige Video. Upload nur über `studio/upload.py`, das ohne grüne Prüfung abbricht.
- Vor Veröffentlichungen und Credit-Ausgaben fragt ein Riegel nach.
- Die E-Mail-Adresse des Nutzers ging bei jeder Commons-Bildsuche mit hinaus. Entfernt.
- Stimme und Spracherkennung waren durch Fremd-Updates defekt. Repariert, Versionen festgenagelt.

## 4. Was wurde archiviert?
| Entfernt | Warum | Alter Pfad |
|---|---|---|
| Wissens-Vault | widersprüchlich, Pflichtlektüre vor jeder Arbeit; Kern steht in `wissen/` | `YouTube-Knowledge/` |
| OpenMontage | Fremdcode, durch Engines bei Bedarf ersetzt | `tools/vendor/` |
| Skills video-shotcraft, video-use, watch, altes video; Befehle merken, neubeginn | Fremdcode oder alter Diashow-Ablauf | `.claude/skills/`, `.claude/commands/` |
| Regel-Register, Gate, Ablaufsteuerung | prüften Einstellungen statt das Video | `tools/kp*.py` |
| Bau-, Analyse- und Upload-Skripte | ersetzt durch `studio/` | `*.py`, `<serie>/nb_*.py` |
| Bilder, Konfigurationen, Animationen alter Serien | bereits veröffentlicht | `prosperi/`, `ralston/`, `lengede/`, `nuttyputty/`, `okene/`, `sanjose/` |
| Reste | ohne Funktion | `katastrophenprotokollupdate (1).zip`, `short_02.txt`, `audit-videos.csv` |

Am 28.12.2026 entfernt: Agent `viralitaet`, Aufgaben in `playbook` (zurück: `git show 09e312f:.claude/agents/viralitaet.md`).

## 5. Was wurde bewusst beibehalten?
- Skripte und Sprachaufnahmen von Nutty Putty, Prosperi und Ralston; für die übrigen Serien lagen keine im Repo.
- Metadaten, vorhandene Upload-Protokolle und alle Messpunkte.
- Bewährte Bausteine: Wortabgleich, Untertitel, Musik, Manim-Szenen, Bildsuche mit Lizenznachweis, Drive-Import.
- Cloud-Umgebung samt Zugangsdaten: unverändert.
- `index.html`: fremde Seite „Clip Drops“ mit Werbeplatzhalter, Zweck ungeklärt, Entscheidung beim Nutzer.

## 6. Neue Startumgebung
Beim Start lädt nur `CLAUDE.md`, dazu je eine Zeile pro Agent und Skill sowie ein einzeiliger Lagebericht. Kein Netz, keine Installation, kein Hintergrundprozess. Engines holt `studio/setup.sh` bei Bedarf.

## 7. Weniger Startaufwand
| | vorher | jetzt |
|---|---|---|
| Text beim Start (Kern und Lagebericht) | 19 KB | 2,4 KB |
| Pflichtlektüre vor jeder Arbeit | über 100 KB | keine; je Aufgabe 1–3 Dateien mit 1–4 KB |
| Dateien im Repo | 3.060 | 124 |
| Installationen beim Start | 5 Pakete | keine |

Nicht im Repo steuerbar: verbundene Konnektoren und Plugins des Nutzerkontos laden ihre Namenslisten weiterhin mit.

## Offene Altlasten
- 10 Prosperi-Shorts sind mit falschen Untertiteln online.
- Die Entfernung verkleinert den Arbeitsordner, nicht die Git-Historie (rund 400 MB). Sie bleibt als Sicherung.
