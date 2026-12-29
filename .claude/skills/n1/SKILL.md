---
name: n1
description: Auswertung nach Veröffentlichung und Sichern von Erkenntnissen (früher /merken). Nutzen bei "merken", "auswerten", "wie läuft der Kanal" oder am Ende einer Arbeitssitzung.
---

1. `python3 studio/metrik.py --snapshot`, wenn der letzte Messpunkt älter als 7 Tage ist.
2. Neue Videos ab Tag 7 oder ein laufendes Experiment: `analytics` beauftragen, Ergebnis über `contrary` an `playbook`. Sonst überspringen. **`reichweite`:** Wochenfazit, wenn das letzte älter als 7 Tage ist; Datum, Engpass und Aufgabe als Zeile „Reichweite“ in `STAND.md`. Grundupdates am Konstrukt nur, wenn eine Analyse sie für richtig hält, ohne festen Rhythmus (Vorgabe des Nutzers).
3. **Audit nutzen (Vorgabe des Nutzers):** Aus jedem Audit nächste Schritte, Thesen, Experimente und Learnings ableiten, getrennt nach belegt, vermutet und im Test. Thesen und Tests in `wissen/EXPERIMENTE.md`, Kanalstand dem Nutzer als lesbare Seite zeigen.
4. **Einordnen, ohne den Nutzer zu fragen (seine Vorgabe):** Je Erkenntnis: Würde sie bei anderer Geschichte, anderem Stil und anderer Stimme noch gelten?
   - Nein oder unsicher → `serien/<name>/PLAN.md`, Abschnitt „Nur für diese Reihe“. Das ist der Normalfall.
   - Ja → passende Datei in `wissen/`, mit Anlass und Zahl der Fälle, als Arbeitsannahme.
   - Regel in `CLAUDE.md` erst nach zweitem Auftreten in einer anderen Serie und `contrary`. Ausnahme: ausdrückliche Vorgabe des Nutzers, in seinem Wortlaut und nicht weiter gefasst.
5. Ergebnis in die passende Datei unter `wissen/` eintragen: **vorhandene Zeile ändern statt anhängen**, Widerlegtes streichen, Belegstärke nennen. Keine Tagesberichte. **Jeder Einwand von `contrary`, `playbook` oder `beobachter` bekommt „angenommen“ oder „abgelehnt“ mit Grund**, keiner bleibt offen stehen. Vorhersagen aus dem `PLAN.md` gegen das Ergebnis halten. Fällt eine Idee durch, bleibt das Problem: Ursache in eigenen Zahlen und bei den Besten suchen und einen besseren Vorschlag nennen, statt nur zu verwerfen.
6. **Übergabe, so dass ein leerer Container weitermachen kann:** Freigegebene Videos in der vidIQ-Ablage, Stimmen in `voiceover/` (siehe PRODUKTION, Fehler 9). Dann `wissen/STAND.md` überschreiben (höchstens 15 Zeilen, der Start zeigt sie): was fertig und geprüft ist, was genau als Nächstes kommt, offene Wünsche, erledigte Zeilen raus.
   **Nutzer verstehen:** `wissen/NUTZER.md` um höchstens eine Verbesserung weiterführen, Missverständnisse zählen, dem Nutzer die Änderung in einem Satz nennen.
7. **Blick von außen:** `beobachter` beauftragen, Eingriffe prüfen und dem Nutzer als kurze Liste zeigen, umsetzen erst nach Freigabe (Regel 9). Ergebnis und geprüfter Commit als Zeile „Beobachter“ in `STAND.md`.
8. Committen, pushen, nach `main` bringen. Dann `bash .claude/hooks/session-start.sh ende`: Jede Zeile „OFFEN“ wird behoben, bevor die Sitzung als abgeschlossen gilt.

Nichts Neues gelernt? Dann nichts schreiben und das sagen.
