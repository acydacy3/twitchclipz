// Reel "Die drei Brueder", 52,05 s (1.249 Bilder bei 24 B/s). Ersetzt zeiten.js in der langen Fassung (nie beide laden). Schlag k: 0,16+k*0,6105 s.
const SEK=k=>+(0.16+0.6105*k).toFixed(3), ENDE=52.05, DROP=SEK(21), DROP2=SEK(58); // 12,981 und 35,569
const K=[0,5,10,15,21,26,31,36,41,46,50,58,64,69,76]; // Schlag, auf dem jede Einstellung beginnt
const SCHNITT=K.map(k=>k?SEK(k):0), LOS=SEK(18);
const TX=[ // Zeile1, Zeile2 (Akzent), Schlag der Zeile 2, gross, optional Schlag, ab dem der Text weg ist. 7-15 nach playbook 30.12.
 ['SIE FLIEGEN ÜBER DIE MAUER.','IN DIE FALSCHE RICHTUNG.',1,0],
 ['DENN DRÜBEN','WARTET IHR BRUDER.',6,0],
 ['14 JAHRE FRÜHER FLIEHT EINER','AUF EINER LUFTMATRATZE.',11,0],
 ['DER ZWEITE SCHIESST','EINEN PFEIL HINÜBER.',18,0],
 ['DEM PFEIL FOLGT EIN SEIL.','DEM SEIL FOLGT ER.',22,1],
 ['ZWEI SIND FREI.','JETZT HOLEN SIE DEN DRITTEN.',27,1],
 ['SIE MALEN SOWJETSTERNE','AUF IHRE FLUGZEUGE.',32,0],
 ['SIE HOFFEN: AUF SOWJETS','SCHIESST KEINER SOFORT.',37,0],
 ['EINER KREIST.','EINER LANDET IM OSTEN.',42,0],
 ['DER DRITTE RENNT.','JEDE SEKUNDE ZÄHLT.',47,0],
 ['14 JAHRE','NICHT GESEHEN.',52,1,56],
 ['SIE FLIEGEN ÜBER DIE MAUER.','IN DIE RICHTIGE RICHTUNG.',60,1],
 ['KEINER SCHIESST.','KEINER MERKT ES.',66,0],
 ['DREI BRÜDER.','ALLE FREI.',71,1],
 ['KEIN HALBES JAHR SPÄTER','FÄLLT DIE MAUER.',78,1]];
const TXT=TX.map(([a,b,k,g,e],i)=>[SCHNITT[i],e?SEK(e):SCHNITT[i+1]||ENDE,a,b,SEK(k),g]);
const ORT=[3.213,6.265,'WAHRE GESCHICHTE · BERLIN, 1989'];
const JAHR=[[SEK(10),SEK(15),'1975'],[SEK(15),SEK(26),'1983'],[SEK(26),ENDE,'1989']];
