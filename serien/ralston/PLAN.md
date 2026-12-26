# Folgenplan Ralston (Neuauflage)

**Stand 26.12.2026:** Stiltest fertig und verschickt, noch kein Folgenplan. Der Nutzer wählt aus sechs Stilen (Comic, Cartoon, Pixel, PS2, Bilderbuch, Retro-Lowpoly) einen aus, danach Produktion. Stimme 3.

## Grenze im Bild (Nutzer, 26.12.2026)
„Niemals Gore“, alles familienfreundlich. Das Abschneiden des Arms wird nie gezeigt, nur angedeutet. Eine offene Wunde im Cartoon-Stil ist erlaubt, Maßstab: Koepcke Folge 5 (`serien/koepcke/szenen/folge05`, Benzin in die Wunde, ab 18 s).

## Fakten
| Punkt | Stand | Quelle |
|---|---|---|
| Datum, Ort | 26. April 2003, Bluejohn Canyon, Utah | Wikipedia, NBC |
| Gewicht | rund 800 Pfund, also rund 360 kg | Wikipedia, NBC |
| Hergang | Der verkeilte Block verrutscht unter seinem Gewicht, trifft erst die linke Hand, klemmt dann die **rechte** am Handgelenk ein | Buchauszug bei CBS News |
| Tiefe | rund 30 m (100 Fuß) unter der Oberfläche | Suchauszug, vor der Produktion am Original prüfen |
| Niemand wusste Bescheid | belegt | mehrere |
| Uhrzeit 14:45 | nur als Beginn des Abstiegs in den Schlitz gefunden, nicht als Unfallzeit: die alte Folge 2 sagt es vermutlich falsch | offen |

Quellen: https://en.wikipedia.org/wiki/Aron_Ralston · https://www.cbsnews.com/news/between-a-rock-and-a-hard-place · https://www.nbcnews.com/id/5956900/ns/dateline_nbc/t/desperate-days-blue-john-canyon/

## Stiltest
`szenen/figuren.js` hält Figur, Fels, Schlucht und Kamera für alle Stile, `skript/test_stil.txt` den Text.
Neu bauen: `bash szenen/bauen.sh zielordner [stil]`. Flache Stile zeichnen mit `figuren.js`, PS2 und Lowpoly mit `raum.js` (dieselben Haltungen in 3D). Zeiten: `szenen/zeiten.py`.
Stimme 3: fünf Aufnahmen verglichen, genommen wurde `klang` mit Startwert 1 (größte Tonhöhenspanne, 10,8 gegen 7,4 bis 9,3 Halbtöne; die Wortprüfung passt).
Vor dem Folgenplan offen: 30 m am Original prüfen, eine N+1-Änderung festlegen.
