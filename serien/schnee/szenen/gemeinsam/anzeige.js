// Anzeige der Reihe im Comic: Panels, Rahmensprengung, Zeitschild, Zahlen, Masslinie, Untertitel. Rechts 12 % und unten 20 % bleiben frei.
const PAP='#fbf6e6',EISB='#bfe0ff';
const papier=()=>{recht(0,0,W,HO,PAP);malm(()=>recht(0,0,W,HO,ton(.22,'#d9cfae',16)),.5)};
// Vollbild-Panel mit Rahmen; fn zeichnet das Bild
const voll=fn=>{X.save();fn();X.restore();X.setTransform(1,0,0,1,0,0);X.globalAlpha=1;rahmen()};
// Zwei Panels uebereinander, schraeger Steg bei Y; u2 = Sekunden seit das untere einschlaegt
const zwei=(Y,f1,f2,u2,o={})=>{papier();const d=o.d??30,g=8,e=u2<0?0:u2>.3?1:eo(clamp(u2/.16)),Yk=lerp(HO+60,Y,e);panel([[g+22,g+22],[W-30,g+22],[W-30,Yk-d],[g+22,Yk+d]],1,[0,0],f1,{w:8,rand:PAP});if(u2>=0)panel([[30,Yk+d+26],[W-30,Yk-d+26],[W-30,HO-30],[30,HO-30]],u2,[0,760],f2,{w:8,rand:PAP})};
// Rahmen zerspringt: Splitter fliegen nach aussen
const splitter=(u,o={})=>{if(u<0||u>.8)return;const r0=o.r||760;for(let i=0;i<18;i++){const a=i/18*TAU+.2,r=r0+2100*u,x=540+cos(a)*r*.62,y=(o.y||960)+sin(a)*r+900*u*u,w=i*1.3+u*(i%2?8:-7),l=120+170*hash(i*3);bei(x,y,1,w,()=>{const q=ek([[-l,-24],[l*.8,-32],[l,20],[-l*.9,28]]);X.strokeStyle=SW;X.lineWidth=14;X.stroke(q);fuell(q,PAP)})}};
const stoss=(t,s,k=26)=>{const[a,b]=bebe(t,s,k);X.translate(a,b)};
// Schild oben links: z1 gross, z2 klein darunter; s = Einschlagzeit
const schild=(t,s,z1,z2,o={})=>{if(t<s)return;const u=o.still?1:t-s,g=o.g||78,y=o.y||160;tafel(z1,62,y,g,o.f||SW,o.bg||WS,u,{max:o.max||800,r:-.014});if(z2&&t>=(o.s2??s))tafel(z2,62,y+g*.5+(o.g2||54)*.98,o.g2||54,WS,'#16205a',o.still?1:t-(o.s2??s),{max:800,r:-.014})};
const zahl=(s,x,y,g,u,o={})=>{if(u<0)return;const e=u>.34?1:elastic(u*3.4+.02,1,1,7);X.save();X.translate(x,y);X.rotate(o.r??-.03);X.scale(lerp(1.7,1,clamp(u/.1))*(.9+.1*e),lerp(1.7,1,clamp(u/.1))*(.9+.1*e));X.font=`${g}px Klar`;X.textAlign=o.al||'left';X.textBaseline='alphabetic';X.lineJoin='round';X.strokeStyle=SW;X.lineWidth=g*.20;X.strokeText(s,6,8);X.strokeText(s,0,0);X.fillStyle=o.f||WS;X.fillText(s,0,0);X.restore()};
// Uhr im Schild, laeuft (Minuten seit 0 Uhr)
const uhrtext=m=>{m=((floor(m)%1440)+1440)%1440;return floor(m/60)+':'+String(m%60).padStart(2,'0')};
const massstab=(x,y0,y1,u,o={})=>{if(u<=0)return;const y=lerp(y0,y1,eo(clamp(u)));for(const[c,w]of[[SW,26],[o.f||WS,12]]){X.strokeStyle=c;X.lineWidth=w;X.lineCap='butt';X.beginPath();X.moveTo(x,y0);X.lineTo(x,y);for(const q of[y0,y]){X.moveTo(x-34,q);X.lineTo(x+34,q)}X.stroke()}};
// Untertitel aus zeiten.js: eine Zeile je Gruppe, Mitte y 1392. Schluesselwort dunkel mit Eisblau, kein Orange (Farbregel)
const untertitel=t=>{let c=null;for(const u of UT)if(t>=u[0]&&t<u[2])c=u;if(!c)return;const g0=c[3]?112:102;X.save();X.font=`${g0}px Klar`;const g=min(g0,g0*800/X.measureText(c[1]).width),b=X.measureText(c[1]).width*g/g0,u=c[0]<.1?1:t-c[0],e=1+.09*pow(1-clamp(u/.12),2),p=g*.28;X.translate(505,1392);X.rotate(-.012);X.scale(e,e);const q=ek([[-b/2-p,g*.62],[-b/2-p,-g*.62],[b/2+p,-g*.62],[b/2+p,g*.62]]);X.lineJoin='miter';X.save();X.translate(9,11);X.strokeStyle=SW;X.lineWidth=14;X.stroke(q);X.restore();if(c[3]){X.strokeStyle=SW;X.lineWidth=24;X.stroke(q);X.strokeStyle=WS;X.lineWidth=12;X.stroke(q);fuell(q,'#101a4a')}else{X.strokeStyle=SW;X.lineWidth=14;X.stroke(q);fuell(q,WS)}X.font=`${g}px Klar`;X.textAlign='center';X.textBaseline='alphabetic';X.fillStyle=c[3]?'#ffe9a8':SW;X.fillText(c[1],0,g*.36);X.restore()};
// Ablauf: SZ=[[start,fn(t,u,dauer)],…], danach oben(t)
const folge=(SZ,oben)=>{window.render=t=>{t=clamp(t,0,ENDE-1e-4);let i=0;while(i<SZ.length-1&&t>=SZ[i+1][0]-1e-4)i++;X.setTransform(1,0,0,1,0,0);X.globalAlpha=1;X.globalCompositeOperation='source-over';recht(0,0,W,HO,SW);X.save();SZ[i][1](t,t-SZ[i][0],(SZ[i+1]?SZ[i+1][0]:ENDE)-SZ[i][0]);X.restore();X.setTransform(1,0,0,1,0,0);X.globalAlpha=1;X.globalCompositeOperation='source-over';if(oben)oben(t,i);untertitel(t)};document.fonts.load('40px Klar','AÄ').then(()=>window.READY=true)};
