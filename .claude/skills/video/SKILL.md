---
name: video
description: Kompletter Ablauf für ein Katastrophenprotokoll-Video, vom Thema bis zur Freigabe. Nur bei ausdrücklichem Produktionsauftrag.
---

**Alle Schritte laufen ohne Erinnerung des Nutzers.** Er wird nur gefragt bei Skript und Stil (5), finalem Testclip (5b), fertigem Video (11), Kosten oder Credits, Löschen. Zwischenergebnisse in den Scratch-Ordner; im Repo je Serie nur `PLAN.md`, `skript/`, `metadata.json`, Szenen.

Du orchestrierst. Agent nur einsetzen, wenn der Schritt es verlangt; vorhandene Ergebnisse nicht neu erzeugen.

| # | Schritt | Wer | Weiter, wenn |
|---|---|---|---|
| 1 | Thema, Blickwinkel, aktuelle Gewinner und Flops | `research`; `konkurrenz` prüft vor **jeder** Produktion Trends, Gewinner und Flops und gibt das Muster an Hook (2) und Titel (10) weiter | Fakten belegt, Muster notiert |
| 2 | Folgenbogen und Hook-Varianten | `playbook`, forscht selbst nach, womit die Viralsten halten | eine gewählt, begründet |
| 3 | Storyline, Skript, Szenen | `story`, dann `playbook` (hält es?), dann `contrary` (Fakten, Versprechen) | jeder Satz hat Funktion und Bild, Befunde eingearbeitet |
| 4 | N+1 festlegen | `playbook` schlägt vor, du entscheidest | N+1-Standard in `wissen/EXPERIMENTE.md` erfüllt |
| 5 | Stil und Storyboard | `regie`, `playbook` prüft | Vor jeder neuen Reihe: kurze Stiltest-Szenen (10–20 s, 2–3 Stile, keine ganzen Reels). **Nutzer gibt Skript und Stil frei** |
| 5b | Finaler Testclip, 15–45 s, zusammenhängend, mit endgültiger Stimme, Musik und Optik | du, `playbook` prüft das Versprechen | **Nutzer prüft Logik, Stimme, Musik, Optik.** Vorher keine volle Produktion |
| 6 | Stimme und Wortzeiten | du (Stimme 3 oder 4, `PRODUKTION.md`) | Wortlaut mit `wortlaut.py` geprüft, Untertitel gleich Skript |
| 7 | Szenen bauen und schneiden | `animation` | Einzelbilder angesehen |
| 8 | Ton | `sound` | gemessen |
| 9 | Kontrolle | `qualitaet` | freigabereif |
| 10 | Titel, Bildtext, Beschreibung, Tags | `seo` mit `wissen/HOOKS.md`, eigenen besten Titeln (`daten/snapshots/`), Gewinnern aus Schritt 1, Skill `youtube`; `playbook` prüft Titel gegen Video und schreibt die Aufrufe (`HOOKS.md` Regel 6) | `titel.py` gelaufen, `metadata.json` und `aufrufe.json` vollständig, Aufrufzeile steht in der Beschreibung |
| 11 | Vorlage an den Nutzer | du | **Nutzer gibt frei**, dann `upload.py … --wirklich` |
| 12 | Auswertung an Tag 7 | Skill `/n1`, Ergebnis über `contrary` an `playbook` (Feld `auswertung`) | |

- **Dauerhaft lernen:** Lob, Kritik und gemessene Ergebnisse sofort festhalten, zuerst im `PLAN.md` der Serie. Nach `wissen/` kommt nur, was die Einordnung in `/n1`, Schritt 4 besteht; Überholtes ersetzen, nichts anhäufen. Der Orchestrator liest sie vor jeder Produktion, prüft jeden Schritt und greift von sich aus ein.
- Fehlschlag: höchstens zwei Korrekturrunden je Schritt, dann mit Befund zum Nutzer.
- Bei einer Serie zuerst **ein** Short bis Schritt 11, danach die übrigen.
- **So lief es zuletzt (Concordia, als Kopiervorlage):** `klonen.py` → `wortlaut.py` → `stimme.sh` (alle in `studio/material/stimmtest/okene05_stimme3/`), dann `studio/stile/folgen.sh SERIE NN` (gemeinsam für alle Reihen, rendert, vertont, prüft), Kontaktbogen ansehen, `upload.py`. Erst alles sprechen, dann rendern.
- **Instagram über vidIQ, 0 Credits:** `vidiq_video_upload` (localFile, Befehl ausführen, uploadId bis „ready“) → `vidiq_social_post_draft_create` mit `publishAt` → `vidiq_social_post_publish`. Texte in `instagram_texte.json`, IDs in `instagram_log.json` der Reihe.
- Die Abläufe im Einzelnen stehen in `wissen/PRODUKTION.md`.
