// Reel "Robert Smalls, 1862", 52,05 s (1.249 Bilder bei 24 B/s). Schlag k: 0,16+k*0,6105 s. Bilder dazu: ../DREHBUCH.md
const SEK=k=>+(0.16+0.6105*k).toFixed(3), ENDE=52.05, DROP=SEK(21), DROP2=SEK(58); // 12,981 und 35,569
const K=[0,5,10,15,21,26,31,36,41,46,50,58,64,69,76]; // Schlag, auf dem jede Einstellung beginnt
const SCHNITT=K.map(k=>k?SEK(k):0);
const PFIFF=[[SEK(37),SEK(38.2)],[SEK(38.6),SEK(39.8)],[SEK(40.2),SEK(40.6)]]; // lang, lang, kurz: Dampf im Bild und Pfeife im Ton
const TX=[ // Zeile1, Zeile2 (Akzent), Schlag der Zeile 2, gross, optional Schlag, ab dem der Text weg ist
 ['DAS IST NICHT DER KAPITÄN.','DIESER MANN IST VERSKLAVT.',1,0],
 ['DER ECHTE KAPITÄN','IST HEUTE NACHT AN LAND.',6,0],
 ['DER VERSKLAVTE STEUERMANN','NIMMT HUT UND SCHIFF.',11,0],
 ['ER WEISS: FLIEGT ER AUF,','WIRD ER ERSCHOSSEN.',17,0],
 ['TROTZDEM HOLT ER','ZUERST SEINE FAMILIE.',22,1],
 ['FRAU UND KINDER','VERSTECKEN SICH UNTER DECK.',27,0],
 ['DER WEG IN DIE FREIHEIT','FÜHRT AN KANONEN VORBEI.',32,0],
 ['DAS RICHTIGE SIGNAL:','ZWEIMAL LANG, EINMAL KURZ.',37,0],
 ['DER WACHPOSTEN HÄLT IHN','FÜR DEN KAPITÄN.',43,0],
 ['SIE SIND DURCH.','DA VORN: DIE FREIHEIT.',47,0],
 ['DOCH DORT HÄLT MAN SIE','FÜR DEN FEIND.',52,0,56],
 ['EIN WEISSES BETTLAKEN','RETTET SIE ALLE.',60,1],
 ['SEINE FRAU','HATTE ES MITGEBRACHT.',65,0],
 ['SIE SIND FREI.','ER NIMMT DEN HUT AB.',72,0],
 ['SPÄTER KAUFT ER DAS HAUS,','HINTER DEM ER SKLAVE WAR.',78,1]];
const TXT=TX.map(([a,b,k,g,e],i)=>[SCHNITT[i],e?SEK(e):SCHNITT[i+1]||ENDE,a,b,SEK(k),g]);
const ORT=[SEK(5),SEK(10),'US-BÜRGERKRIEG, 1862'];
