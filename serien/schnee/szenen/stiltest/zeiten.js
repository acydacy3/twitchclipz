// Gemeinsame Zeiten und Texte der drei Stiltests (../../STILTEST.md). Schlag = 0,6 s, 8,2 s liegt auf einem Schlag; ton.py liest dieselben Zahlen.
const ENDE=10,SC=[0,2,3.6,5.2,7,8.2],STILLE=7,DROP=8.2,AN=2.8; // AN: erste Fackel
const FACK=[3.6,4.0,4.3,4.6,4.75,4.9,5.0,5.1];                  // je Schlag eine Fackel mehr, oben dann schneller
const WEG=[5.8,6.0,6.2,6.35,6.5,6.6,6.75,6.85];                 // Lichter verschwinden nacheinander
const TXT=[[0,2,['30 METER SICHT.']],[2,3.6,['KEIN STROM.']],[3.6,5.2,['ALSO FACKELN.']],[5.2,7,['DIE LETZTEN','10 METER ...']],[7,8.2,['... SIEHT ER NICHTS.']]];
