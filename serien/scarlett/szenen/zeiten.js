// Gemeinsames Raster des Stiltests, gemessen am Sound (0,6105 s je Schlag). S(k) = Schlag k in Sekunden.
const S=k=>+(0.16+0.6105*k).toFixed(3), ENDE=15.42, DROP=8.10;
// Schnitte: harte Bildwechsel liegen NUR hier
const SCHNITT=[0,2.60,5.04,6.27,8.10,8.71,9.32,9.93,10.54,11.15,11.76,12.37,12.98,14.20];
// Text: von, bis, Zeile 1 (weiss), Zeile 2 (Schluesselwort, Akzentfarbe), Zeitpunkt Zeile 2, gross?
const TXT=[
 [0,2.60,'WENN SIE JETZT AUFHÖRT,','BLEIBEN IHRE JUNGEN IM FEUER.',1.38,0],
 [2.60,5.04,'EINS IST DRAUSSEN.','VIER SIND NOCH DRIN.',3.82,0],
 [6.27,7.49,'SIE DREHT UM.','',9,0],
 [8.10,10.54,'UND RENNT','WIEDER REIN!',8.71,1],
 [10.54,12.98,'NOCH EINMAL.','UND NOCH EINMAL.',11.76,0],
 [12.98,15.42,'RAUCH IN DEN AUGEN.','SIE GEHT TROTZDEM.',14.20,1]];
const ORT=[0,2.60,'WAHRE GESCHICHTE · NEW YORK, 1996'];
// Zaehler gerettete Junge: ab Zeit, Stand. Ab 12.98 ausgeblendet (Reihenfolge danach ist nicht belegt)
const ZAEHLER=[[2.60,1],[10.54,2],[11.76,3]];
