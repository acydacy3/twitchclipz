// Ablauf: Einstellung waehlen, Kaesten darueber. Zeile 2 strohgelb. Kaesten liegen zwischen 60 und 64 % der Hoehe, rechts und unten frei.
const KY=[1240,1240,1236,1240,1240,1240,1240,1240,1240,1240,1240,1240,1240,1240,1240];
const kasten=(t,i)=>{const[a,e,z1,z2,b2,g]=TXT[i];if(t>=e)return;const y=KY[i],s=g?82:70;tafel(z1,62,y,s,SW,WS,i?t-a:1,{max:g?860:850});tafel(z2,62,y+(g?124:112),g?94:74,SW,STROH,t-b2,{max:g?868:858});if(t>=ORT[0]&&t<ORT[1])tafel(ORT[2],62,128,44,WS,SW,t-ORT[0],{r:0,max:600})};
window.render=t=>{t=clamp(t,0,ENDE-1e-4);let i=0;while(i<14&&t>=SCHNITT[i+1]-1e-4)i++;X.setTransform(1,0,0,1,0,0);X.globalAlpha=1;X.globalCompositeOperation='source-over';X.fillStyle=SW;X.fillRect(0,0,W,HO);if(SZ[i])SZ[i](t);X.setTransform(1,0,0,1,0,0);kasten(t,i)};
document.fonts.load('40px Klar').then(()=>{window.render(0);window.READY=true});
