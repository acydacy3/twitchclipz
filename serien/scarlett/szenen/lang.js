// Lange Fassung (52,05 s, 24 B/s = 1249 Bilder). K(k) = Schlag k. Aufbau „Sie war schon draußen“ + Licht stirbt mit jedem Gang.
const K=k=>+(0.16+0.6105*k).toFixed(3), ENDE=52.05, DROP1=K(21), DROP=K(58);
// Szene: [Schlag von, bis, Zeile 1, Zeile 2 (Akzent), Schlag Zeile 2, gross]
const SZ=[
 [0,5,'SIE IST SCHON DRAUSSEN.','VIER IHRER JUNGEN NICHT.',1,0],
 [5,10,'DAS FEUER KOMMT NÄHER.','ALLEIN SCHAFFEN SIE ES NICHT.',7,0],
 [10,15,'SIE LEGT DAS ERSTE AB.','',99,0],
 [15,21,'SIE KÖNNTE BLEIBEN.','ABER SIE DREHT UM.',18,0],
 [21,26,'SIE RENNT','WIEDER REIN!',23,1],
 [26,31,'NUMMER ZWEI.','UND SOFORT ZURÜCK.',28,0],
 [31,38,'NUMMER DREI.','DIE HITZE VERSENGT IHR FELL.',34,0],
 [38,45,'NUMMER VIER.','DER RAUCH BRENNT IN DEN AUGEN.',41,0],
 [45,49,'EINS FEHLT NOCH.','',99,0],
 [49,54,'IM RAUCH SIEHT SIE','KAUM NOCH ETWAS.',51,0],
 [54,58,'SIE GEHT TROTZDEM.','',99,0],
 [58,64,'NUMMER','FÜNF!',59,1],
 [64,71,'SIE BERÜHRT JEDES MIT DER NASE.','ALLE FÜNF SIND DA. ABER SIE …',68,0],
 [71,77,'… BRICHT ZUSAMMEN.','EIN FEUERWEHRMANN HEBT SIE AUF.',74,0],
 [77,86,'SIE HAT ÜBERLEBT.','MAN NANNTE SIE SCARLETT.',80,0]];
const ORT=[5,10,'WAHRE GESCHICHTE · NEW YORK, 1996'];
const ZAEHLER=[[5,1],[26,2],[31,3],[38,4],[58,5]]; // ab Schlag, gerettete Junge; ab Schlag 71 ausblenden
