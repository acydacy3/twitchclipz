---
name: n1
description: Auswertung nach Veröffentlichung und Sichern von Erkenntnissen (früher /merken). Nutzen bei "merken", "auswerten", "wie läuft der Kanal" oder am Ende einer Arbeitssitzung.
---

1. `python3 studio/metrik.py --snapshot`, wenn der letzte Messpunkt älter als 7 Tage ist.
2. Neue Videos ab Tag 5 oder ein laufendes Experiment: `analytics` beauftragen. Sonst überspringen.
3. Neue Regel oder Erfolgsbehauptung: `contrary` prüfen lassen.
4. Ergebnis in die passende Datei unter `wissen/` eintragen: **vorhandene Zeile ändern statt anhängen**, Widerlegtes streichen, Belegstärke nennen. Keine Tagesberichte.
5. Jede Wissensdatei bleibt unter 6 KB. Wird sie größer, zuerst kürzen.
6. Committen, nach `main` bringen, pushen.

Nichts Neues gelernt? Dann nichts schreiben und das sagen.
