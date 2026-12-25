---
name: n1
description: Auswertung nach Veröffentlichung und Sichern von Erkenntnissen (früher /merken). Nutzen bei "merken", "auswerten", "wie läuft der Kanal" oder am Ende einer Arbeitssitzung.
---

1. `python3 studio/metrik.py --snapshot`, wenn der letzte Messpunkt älter als 7 Tage ist.
2. Neue Videos ab Tag 5 oder ein laufendes Experiment: `analytics` beauftragen. Sonst überspringen.
3. **Audit nutzen (Vorgabe des Nutzers):** Aus jedem Audit nächste Schritte, Thesen, Experimente und Learnings ableiten, getrennt nach belegt, vermutet und im Test. Thesen und Tests in `wissen/EXPERIMENTE.md`, Kanalstand dem Nutzer als lesbare Seite zeigen.
4. **Learning ist noch keine Regel** (Vorgabe des Nutzers): immer mit Anlass, Zahl der Fälle und Belegstärke eintragen. Zur Regel erst nach `contrary` und Wiederholung in einer zweiten Serie.
5. Ergebnis in die passende Datei unter `wissen/` eintragen: **vorhandene Zeile ändern statt anhängen**, Widerlegtes streichen, Belegstärke nennen. Keine Tagesberichte.
6. Jede Wissensdatei bleibt unter 6 KB. Wird sie größer, zuerst kürzen.
7. **Übergabe, so dass ein leerer Container weitermachen kann:** Freigegebene Videos in der vidIQ-Ablage, Stimmen in `voiceover/` (siehe PRODUKTION, Fehler 9). Dann `wissen/STAND.md` überschreiben (höchstens 15 Zeilen, der Start zeigt sie): was fertig und geprüft ist, was genau als Nächstes kommt, offene Wünsche, erledigte Zeilen raus.
8. Committen, nach `main` bringen, pushen. Neue Container klonen nur `main`: Danach prüfen, dass `git log origin/main..HEAD` leer ist. Die Startwarnung erkennt nur gepushte `claude/*`-Zweige.

Nichts Neues gelernt? Dann nichts schreiben und das sagen.
