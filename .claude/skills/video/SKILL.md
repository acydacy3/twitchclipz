---
name: video
description: Kompletter Ablauf für ein Katastrophenprotokoll-Video, vom Thema bis zur Freigabe. Nur bei ausdrücklichem Produktionsauftrag.
---

Du orchestrierst. Agent nur einsetzen, wenn der Schritt es verlangt; vorhandene Ergebnisse nicht neu erzeugen.

| # | Schritt | Wer | Weiter, wenn |
|---|---|---|---|
| 1 | Thema und Blickwinkel | `research`, bei Bedarf `konkurrenz` | Fakten belegt |
| 2 | Hook-Varianten | `viralitaet` | eine gewählt, begründet |
| 3 | Storyline, Skript, Szenen | `story` | jeder Satz hat Funktion und Bild |
| 4 | N+1 festlegen | du | N+1-Standard in `wissen/EXPERIMENTE.md` erfüllt |
| 5 | Stil und Storyboard | `regie` | Vor jeder neuen Reihe: kurze Stiltest-Szenen (10–20 s, 2–3 Stile, keine ganzen Reels). **Nutzer gibt Skript und Stil frei** |
| 6 | Stimme und Wortzeiten | du (`tts.py`, `worte.py`) | Untertitel gleich Skript |
| 7 | Szenen bauen und schneiden | `animation` | Einzelbilder angesehen |
| 8 | Ton | `sound` | gemessen |
| 9 | Kontrolle | `qualitaet` | freigabereif |
| 10 | Titel, Bildtext, Beschreibung, Tags | `seo` mit den letzten Befunden von `analytics` | `titel.py` gelaufen, `metadata.json` vollständig |
| 11 | Vorlage an den Nutzer | du | **Nutzer gibt frei**, dann `upload.py … --wirklich` |
| 12 | Auswertung ab Tag 5 | Skill `/n1` | |

- Fehlschlag: höchstens zwei Korrekturrunden je Schritt, dann mit Befund zum Nutzer.
- Bei einer Serie zuerst **ein** Short bis Schritt 11, danach die übrigen.
- Die Abläufe im Einzelnen stehen in `wissen/PRODUKTION.md`.
