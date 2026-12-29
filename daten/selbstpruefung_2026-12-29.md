# Selbstprüfung des Konstrukts, 29.12.2026 (Arbeitsstand, nach Umsetzung löschen)
Freigabeliste für den Nutzer: https://claude.ai/artifact/SAssW3iCs29g3sMW4Y5jMt (privat). **Ohne sein Ja nichts davon umsetzen.** Durch `contrary` geprüft.

**1 Beschreibungen** (`serien/*/aufrufe.json`, 19 Folgen) eintragen, Live-Titel unverändert zurückgeben.
**2 Riegel** (`.claude/hooks/riegel.py`): Rückfrage fehlt bei Schleife, `timeout`, `time`, `nohup`, `if`, `bash -c`, Anführungszeichen um `--wirklich`, API-Schreibzugriff in `python3 -`/`-c`, `curl`. Diese Fälle in den Selbsttest. Rest-Lücke: eigene Skriptdateien, fester wäre eine Sperre in `metrik.zugang()`.
**3 Shorts-Serie:** Studio, Inhalte, Playlists, Optionen, „Add show features“ (https://support.google.com/youtube/answer/16590581). Nur Shorts, hochkant oder quadratisch, höchstens 180 s; Langvideo quer vorher aus der Playlist nehmen, „Serial“ wählen. Ob das Partnerprogramm nötig ist, ist strittig (Blog nein, TechCrunch ja).
**4 Lücke 02.01. 20:00 bis 12.01.:** Empfehlung bis 05.01. warten (Erasto nach 72 h), Ausnahme von „täglich drei“, entscheidet der Nutzer.
**5 Messen:** neue Tests am Median der Aufrufe je Folge nach 72 h (98 % von Tag 7, schwächstes Zehntel 87 %, n = 84; live per Data API), daneben Anteil ab 150 nach 48 h. E8 beenden, E7/E10/E11/E12/E14 nur beobachten; laufende Schwellen sonst unverändert.
**6 Kleinkram:**
- `story` und Skill `video`: `folgeNN/text.txt` hat keinen Zuständigen, `fuegen.py`/`stimme.sh` brauchen es vor der Stimme; Zahlen ausschreiben (`klonen.py` kennt nur vier).
- `sound.md:9` nennt `klang.py` des Stiltests, gebraucht wird `folgeNN/ton.py`; `folgen.sh` soll das vor dem Rendern prüfen und `laenge_max` an `gate.py --max` geben.
- Skill `video`: Einrichtung (`setup.sh ps2`, `erzaehler`), `stiltest.sh`, Befehl für den Testclip, `lang.sh`, Eintrag `NEU` in `metrik.py`, Quellen in den PLAN. PRODUKTION 12–13 und 31–32, WERKZEUGE 19 beschreiben den alten Bauweg. Vorlage `studio/stile/vorlage/`.
- `/n1`: jede Prüfer-Warnung bekommt angenommen/abgelehnt mit Grund (offen: Einwände 1–5 in `PLAYBOOK.md`). Vorhersage je Folge notieren. `qualitaet`: Fehlerliste aus echten Fällen.
- `metrik.py`: zwei Okene-Shorts (24.08.) zählen zu Koepcke, ein Lengede (27.08.) zu Okene. `HOOKS.md`: Schablonensatz berichtigen (https://support.google.com/youtube/thread/470890423), Monetarisierungswarnung behalten. `PERFORMANCE.md` auf heute, Messdateien kompakt.

## Befunde
- Feed 92 % der Aufrufe, alter Bestand bekommt dort fast nichts. 19 von 84 blieben unter 150; planbare Merkmale sagen das nicht voraus, das Niveau der vorigen Shorts schon (R² 0,46; 0,08–0,67).
- 06.09.: 2.612 auf 491 Aufrufe am Tag, Ursache offen. Okene neu 03–05 ähnlich schwach (173/68/64), drei in Folge kommen zufällig in rund 19 % vor.
- Instagram gegen YouTube, Okene 01–04: 1.466/2.101/1.938/1.586 gegen 793/2.267/173/68. Hinweis auf Verteilung statt Folgenqualität, Zählweise verschieden.
- Blindtest, 82 alte Shorts, je zwei Durchgänge: Playbook 63/62 %, ohne Regeln 52/57 %, Differenz +8 (−1 bis 17), kein Beleg. *geblieben* sagt niemand voraus (51–52 %).
- Kleine Tests beim Haltewert: 18–23 % Fehlalarm ohne Effekt.
- Verworfen: mehrfaches Hochladen als Ursache (Okene 02 und 04 je viermal: 2.267 und 68), heikler Titel, Agenten zusammenlegen, Werkzeuge löschen, Neuauflagen stoppen.
- Im Kanal liegen zehn private Reste ohne Termin (neun Okene, ein Koepcke-Langvideo).
