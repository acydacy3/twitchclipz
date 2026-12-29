// Eine Funktion je Satz. L[i] = Beginn von Satz i, G(i,j) = Beginn der Untertitelgruppe j in Satz i, u = Sekunden seit Satzbeginn.
folge([
 (t,u)=>{himmel(t);welle(t,1150,u*160);figur(300+u*60,1120,1,t);unter(t)},
 (t,u)=>{himmel(t);welle(t,980+60*Math.sin(t),-u*220);figur(620,1000,1.5,t);unter(t)},
]);
