// Gemeinsames Raster des Stiltests (Schlag k: 0,16+k*0,6105 s). Nur Zeiten und Texte, kein Stil. Ist zugleich der Anfang der langen Fassung.
const SEK=k=>+(0.16+0.6105*k).toFixed(3), ENDE=18.6, DROP=SEK(21); // 12,981
const SCHNITT=[0,SEK(5),SEK(10),SEK(15),SEK(21),SEK(26)]; // 0 | 3,213 | 6,265 | 9,318 | 12,981 | 16,033
const LOS=SEK(18); // 11,149: Pfeil verlaesst die Sehne
const TXT=[ // von, bis, Zeile1, Zeile2 (Akzent), Zeit Zeile2, gross. Nach Pruefung durch playbook geaendert (30.12.)
 [0,3.213,'SIE FLIEGEN ÜBER DIE MAUER.','IN DIE FALSCHE RICHTUNG.',SEK(1),0],
 [3.213,6.265,'DENN DRÜBEN','WARTET IHR BRUDER.',SEK(6),0],
 [6.265,9.318,'14 JAHRE FRÜHER FLIEHT EINER','AUF EINER LUFTMATRATZE.',SEK(11),0],
 [9.318,12.981,'DER ZWEITE SCHIESST','EINEN PFEIL HINÜBER.',LOS,0],
 [12.981,16.033,'DEM PFEIL FOLGT EIN SEIL.','DEM SEIL FOLGT ER.',SEK(22),1],
 [16.033,18.6,'ZWEI SIND FREI.','JETZT HOLEN SIE DEN DRITTEN.',SEK(27),1]];
const ORT=[3.213,6.265,'WAHRE GESCHICHTE · BERLIN, 1989'];
const JAHR=[[6.265,9.318,'1975'],[9.318,16.033,'1983'],[16.033,18.6,'1989']]; // grosse Jahreszahl, schlaegt mit dem Schnitt ein
