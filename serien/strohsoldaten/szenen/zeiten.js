// gemeinsames Raster (Schlag k: 0,16+k*0,6105 s). Nur Zeiten und Texte, kein Stil.
const SEK=k=>+(0.16+0.6105*k).toFixed(3), ENDE=15.42, DROP=8.10;
const SCHNITT=[0,1.38,2.60,3.82,5.04,6.27,7.49,8.10,8.71,9.32,9.93,10.54,11.15,11.76,12.37,12.98,14.20];
const TXT=[ // von, bis, Zeile1, Zeile2 (Akzentfarbe), Zeit Zeile2, gross
 [0,2.60,'2.000 GEGEN 40.000.','UND KEINE PFEILE MEHR.',1.38,0],
 [2.60,5.04,'ER LÄSST 1.000 MANN','VON DER MAUER.',3.21,0],
 [6.27,7.49,'ES SIND PUPPEN','AUS STROH.',6.57,0],
 [8.10,10.54,'NÄCHSTES MAL','SIND SIE ECHT!',8.71,1],
 [10.54,12.98,'500 MANN','STÜRMEN DAS LAGER.',11.15,1],
 [12.98,15.42,'DAS GANZE HEER','ERGREIFT DIE FLUCHT.',14.20,1]];
const ORT=[0,2.60,'NACH ALTER CHRONIK · CHINA, 756'];
