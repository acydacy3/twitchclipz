// Feuer, Glut, Rauch und Orte. Alles reine Funktionen der Zeit.
const NB='#0a1030',N1='#141d4c',N2='#1d2b6b',N3='#2c3f8f',CREM='#f6ecd2',F0='#6e1208',F1='#e8391a',F2_='#ff7d14',F3_='#ffc42e',F4_='#fff3b8';
const fl_=t=>.86+.09*Math.sin(t*17)+.05*Math.sin(t*31+1); // Flackern der Helligkeit
const muster=(()=>{const m={};return(f,r,s)=>m[f+r+s]||(m[f+r+s]=dots(f,r,s))})();
function zunge(c,x,yb,b,h,t,sd,k){const hh=h*(.70+.34*vn(t*2.3+sd*7.1)+.12*Math.sin(t*8+sd))*k,n=14,Li=[],Re=[],bb=b*(.45+.55*k);for(let i=0;i<=n;i++){const v=i/n,m=x+b*.42*v*(Math.sin(v*4.4-t*7.5+sd*2.3)+.5*Math.sin(v*8-t*12+sd)),w=bb*.5*Math.pow(1-v,.72)*(1+.30*Math.sin(v*8.5-t*11+sd*3)*(v>.05?1:0));Li.push([m-w,yb-hh*v]);Re.unshift([m+w,yb-hh*v])}[...Li,...Re].forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath()}
// Flammenreihe: n Zungen zwischen x0 und x1, Fusslinie yb, Hoehe h. profil(u) formt die Hoehe
function flammen(c,x0,x1,yb,h,t,{n=9,sd=0,prof=null,ueb=1.9,rand=9,tief=0,pal=null}={}){const B=(x1-x0)/n*ueb,Z=[...Array(n).keys()].map(i=>{const u=(i+.5)/n;return[lerp(x0,x1,u)+(hash(i+sd)-.5)*B*.5,B*(.7+.6*hash(i*3+sd)),h*(prof?prof(u):1)*(.62+.6*hash(i*7+sd)),i*1.7+sd]});
 const P_=pal||[F0,F1,F2_,F3_,F4_];for(const[f,k]of[[P_[1],1],[P_[2],.76],[P_[3],.50],[P_[4],.26]]){c.beginPath();for(const z of Z)zunge(c,z[0],yb+2,z[1],z[2],t,z[3],k);if(k==1&&rand){c.strokeStyle=P_[0];c.lineWidth=rand*2;c.lineJoin='round';c.stroke()}c.fillStyle=f;c.fill();if(k==1&&!tief){c.fillStyle=muster('rgba(255,160,40,.55)',4,18);c.fill()}}
 // abgerissene Flammenfetzen
 for(let i=0;i<n;i++){const z=Z[i],a=(t*1.5+hash(i*5+sd))%1,s=B*.20*Math.sin(a*Math.PI)*(1-a*.4),x=z[0]+B*.4*Math.sin(a*5+i),y=yb-z[2]*(.8+a*.6);if(s<3)continue;P(c,[[x-s*.5,y],[x-s*.1,y-s*1.8],[x+s*.6,y-s*.2],[x+s*.1,y+s*.7]],F2_,F0,rand*.7);P(c,[[x-s*.2,y],[x,y-s*.9],[x+s*.3,y]],F3_)}}
const schein=(c,x,y,r,f,a=1)=>{c.save();c.globalCompositeOperation='screen';c.globalAlpha=a;const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,f);g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);c.restore()};
// Glut: fliegende Funken in Ebenen. gr = Groesse, v = Steiggeschwindigkeit, wx = Wind
function glut(c,t,n,sd,{gr=7,v=420,wx=60,a=1,y0=2000}={}){for(let i=0;i<n;i++){const h1=hash(i+sd*31),h2=hash(i*3+sd),sp=v*(.5+h2),y=y0-((h1*2100+sp*t)%2100),x=((hash(i*7+sd)*1300+wx*t*(.5+h2)+40*Math.sin(t*2.2+i))%1300+1300)%1300-110,s=gr*(.4+1.1*hash(i*11+sd))*(.75+.25*Math.sin(t*20+i*2)),w=Math.atan2(-sp,wx+60*Math.cos(t*2.2+i));c.save();c.translate(x,y);c.rotate(w);c.globalAlpha=.30*a;ell(c,0,0,s*3.2,s*2,'#ff6a14');c.globalAlpha=a;P(c,[[-s*1.9,0],[0,-s*.7],[s*1.5,0],[0,s*.7]],h2>.45?F3_:F2_);P(c,[[-s*.8,0],[0,-s*.35],[s*.8,0],[0,s*.35]],F4_);c.restore()}c.globalAlpha=1}
// Rauch: Ballen aus Kreisen mit Tuschekante, Glutlicht von unten
function rauch(c,x,y,t,{h=900,b=200,r0=50,r1=190,n=12,v=.28,sd=0,f='#1a2350',hell='#33417e',warm='#a8481f',dx=60,rand=7,a=1}={}){const Q=[...Array(n).keys()].map(i=>{const q=(t*v+i/n+hash(i+sd)*.05)%1;return[x+(hash(i*3+sd)-.5)*b*(1+q)+dx*q*q+22*Math.sin(t*1.7+i),y-h*q,lerp(r0,r1,Math.sqrt(q))*(q>.8?Math.sqrt((1-q)/.2):1)*(.8+.4*hash(i*5+sd)),q]}).sort((p,q)=>q[3]-p[3]);c.save();c.globalAlpha=a;for(const q of Q)ell(c,q[0],q[1],q[2]+rand,q[2]*.92+rand,K);for(const q of Q)ell(c,q[0],q[1],q[2],q[2]*.92,f);for(const q of Q){ell(c,q[0]-q[2]*.20,q[1]-q[2]*.22,q[2]*.62,q[2]*.55,hell);if(warm&&q[3]<.6){c.globalAlpha=a*(.75-q[3]);ell(c,q[0]+q[2]*.1,q[1]+q[2]*.50,q[2]*.66,q[2]*.34,warm);c.globalAlpha=a}}c.fillStyle=muster('rgba(8,10,34,.42)',4,18);for(const q of Q){c.beginPath();c.ellipse(q[0]+q[2]*.25,q[1]+q[2]*.1,q[2]*.7,q[2]*.7,0,0,TAU);c.fill()}c.restore()}
const grad=(c,y0,y1,...f)=>{const g=c.createLinearGradient(0,y0,0,y1);f.forEach((q,i)=>g.addColorStop(i/(f.length-1),q));return g};
const flae=(c,f)=>{c.fillStyle=f;c.fillRect(-300,-300,W+600,H+600)};
// Ziegel
function ziegel(c,x,y,b,h,f,f2,ln,s=1){c.fillStyle=f;c.fillRect(x,y,b,h);const zh=34*s,zb=92*s;for(let j=0;j*zh<h;j++)for(let i=-1;i*zb<b;i++){const q=hash(i*13+j*7.7),xx=x+i*zb+(j%2)*zb/2;if(q>.62){c.fillStyle=f2;const a=Math.max(x,xx),e=Math.min(x+b,xx+zb);if(e>a)c.fillRect(a,y+j*zh,e-a,Math.min(zh,h-j*zh))}if(q<.55)ink(c,[[Math.max(x,xx),y+j*zh],[clamp(xx+zb/2,x,x+b),y+j*zh+1],[Math.min(x+b,xx+zb),y+j*zh]],5*s,ln);if(q>.3&&xx>x&&xx<x+b)ink(c,[[xx,y+j*zh],[xx+1,y+(j+.5)*zh],[xx,y+(j+1)*zh]],4.5*s,ln)}}
// Nachthimmel mit Stadt: Haeuser, Wasserturm, Fenster
function nacht(c,t,y=1180){flae(c,grad(c,0,y,'#080c28','#16215a','#3a3a86'));c.fillStyle=muster('rgba(90,120,220,.28)',3.4,20);c.fillRect(-300,-300,W+600,y+300);
 for(const[x,b,h,f]of[[-60,240,640,'#0f1742'],[170,170,820,'#121b4c'],[330,210,720,'#0e163e'],[700,190,860,'#121b4c'],[880,280,700,'#0f1742']]){P(c,[[x,y],[x,y-h],[x+b,y-h],[x+b,y]],f,K,8);for(let i=0;i<3;i++)for(let j=0;j<6;j++){const q=hash(i+j*5+x);if(q>.55){c.fillStyle=q>.86?'#ffc42e':'#25357e';c.fillRect(x+26+i*b*.29,y-h+44+j*84,b*.15,44)}}}
 c.save();c.translate(800,y-860);for(const k of[-44,44])ink(c,[[k,0],[k*.9,-50],[k*.8,-90]],13);P(c,[[-58,-90],[58,-90],[52,-190],[-52,-190]],'#1d2b6b',K,8);P(c,[[-66,-190],[66,-190],[0,-246]],'#141d4c',K,8);c.restore()}
// Hof: brennende Garage von vorn. g = Gewalt des Feuers 0..1.6
const TOR=[232,848,640,1190];
function hof(c,t,g=1,{y=1190}={}){const f=fl_(t);nacht(c,t,y);rauch(c,470,540,t,{h:760,b:560,r0:90,r1:230,n:18,sd:3,dx:130});rauch(c,760,560,t+3,{h:700,b:300,r0:70,r1:190,n:10,sd:8,dx:150});
 flammen(c,130,950,470,260*g,t,{n:9,sd:11});
 ziegel(c,90,440,900,y-440,'#2a2f74','#343b8a','#0d1238');c.fillStyle=muster('rgba(8,10,34,.5)',4,18);c.fillRect(90,440,900,110);P(c,[[60,404],[1020,404],[1020,452],[60,452]],'#3b4397',K,10);
 // Glut auf den Ziegeln
 c.save();c.globalAlpha=.55*f;const G=c.createRadialGradient(540,900,300,540,900,620);G.addColorStop(0,'#ff7d14');G.addColorStop(1,'rgba(255,90,20,0)');c.fillStyle=G;c.fillRect(90,452,900,y-452);c.restore();
 const[a,b,o,u]=TOR;c.save();c.beginPath();c.rect(a,o,b-a,y-o);c.clip();c.fillStyle=grad(c,o,y,'#8a1c0c','#ff7d14','#ffd23f');c.fillRect(a,o,b-a,y-o);c.fillStyle=muster('rgba(110,18,8,.55)',5,20);c.fillRect(a,o,b-a,240);
 for(const q of[330,540,750])P(c,[[q-16,o],[q+16,o],[q+14,y],[q-14,y]],'#5a1408');P(c,[[a,o+120],[b,o+90],[b,o+122],[a,o+154]],'#5a1408');flammen(c,a-60,b+60,y,430*g,t,{n:7,sd:2});c.restore();
 // Rolltor, halb oben, und Rahmen
 for(let i=0;i<4;i++)P(c,[[a-6,o-74+i*30],[b+6,o-74+i*30],[b+6,o-46+i*30],[a-6,o-46+i*30]],i%2?'#46508f':'#39427f',K,6);for(const q of[a,b])P(c,[[q-22,o-90],[q+22,o-90],[q+22,y],[q-22,y]],'#1a2258',K,9);
 for(const[q,s]of[[a+22,1],[b-22,-1]])ink(c,[[q,o+30],[q-s*3,900],[q,y-4]],16,'#ffc42e');flammen(c,a+10,b-10,o+40,240*g,t,{n:5,sd:21,rand:7});
 // Asphalt mit Widerschein
 c.fillStyle=grad(c,y,1920,'#232a66','#0c1236');c.fillRect(-300,y,W+600,1100);P(c,[[a-30,y],[b+30,y],[b+420,2200],[a-420,2200]],'rgba(255,110,20,.42)');P(c,[[a+90,y],[b-90,y],[b+110,2200],[a-110,2200]],'rgba(255,190,50,.42)');c.fillStyle=muster('rgba(10,14,48,.55)',4.5,20);c.fillRect(-300,y,W+600,1100);
 for(let i=0;i<26;i++){const q=hash(i+.3),yy=y+20+q*700,xx=hash(i*3)*1200-60,w=30+q*150;ink(c,[[xx,yy],[xx+w*.5,yy+4],[xx+w,yy]],4+q*6,Math.abs(xx+w/2-540)<300+q*300?`rgba(255,226,120,${.35+.35*Math.sin(t*9+i)})`:'#0a0f30')}ink(c,[[-20,y],[300,y+3],[540,y],[800,y+3],[1100,y]],14);schein(c,540,960,820,'rgba(255,110,20,.55)',f)}
// Innen: Gang in die Tiefe, brennende Waende. (cx,cy) Fluchtpunkt
function gang(c,t,cx=540,cy=760,lauf=0){flae(c,'#3a0d12');const r=(z,x,y)=>[cx+(x-cx)/z,cy+(y-cy)/z];P(c,[r(12,-500,-700),r(12,1580,-700),r(12,1580,1750),r(12,-500,1750)],F4_);
 P(c,[r(1,-500,1750),r(1,1580,1750),r(12,1580,1750),r(12,-500,1750)],grad(c,cy,1920,'#ff9a2a','#7a2414','#2a0d1c'),K,8);P(c,[r(1,-500,-700),r(1,1580,-700),r(12,1580,-700),r(12,-500,-700)],grad(c,-100,cy,'#1c0a1e','#6b1810','#ff7d14'),K,8);
 const S_=[...Array(9).keys()].map(i=>1/(((i+lauf)%9)/9*.95+.06)).sort((a,b)=>b-a);
 for(const z of S_){const d=clamp(1.2-z/12,0,1),q=1/z;if(z>13)continue;P(c,[r(z,-500,-560),r(z,1580,-560),r(z,1580,-430),r(z,-500,-430)],`rgb(${lerp(230,44,d)},${lerp(100,14,d)},${lerp(30,30,d)})`,K,7*q+1);for(const s of[-1,1]){const x=540+s*640;P(c,[r(z,x-60,-560),r(z,x+60,-560),r(z,x+60,1750),r(z,x-60,1750)],`rgb(${lerp(230,54,d)},${lerp(100,18,d)},${lerp(30,34,d)})`,K,7*q+1);const p=r(z*.97,x,1750);flammen(c,p[0]-330*q,p[0]+330*q,p[1],1150*q,t+z,{n:4,sd:Math.floor(z*0)+s+4,rand:8*q+1,tief:1})}}
 c.save();c.globalAlpha=.5;c.fillStyle=muster('rgba(60,8,16,.7)',4.5,20);c.fillRect(-300,1300,W+600,1000);c.fillRect(-300,-300,W+600,560);c.restore();schein(c,cx,cy,620,'rgba(255,190,70,.75)',fl_(t))}
// Garage innen, Rueckwand mit Regal
function innen(c,t,g=1){flae(c,grad(c,0,1500,'#260b20','#7a1c14','#e85a18'));for(let i=0;i<8;i++)P(c,[[i*160-60,-100],[i*160+84,-100],[i*160+84,1500],[i*160-60,1500]],i%2?'rgba(60,12,24,.45)':'rgba(30,6,20,.45)',K,7);
 c.fillStyle=muster('rgba(30,6,20,.6)',4.6,20);c.fillRect(-300,-300,W+600,800);P(c,[[-40,330],[1120,300],[1120,350],[-40,380]],'#4a1420',K,9);
 for(const[x,h,b]of[[120,90,64],[210,60,80],[820,110,60],[900,70,84]])P(c,[[x,335-h],[x+b,335-h],[x+b,335],[x,338]],'#2a0d24',K,7);ell(c,700,250,74,74,'#1d0a1e',K,8);ell(c,700,250,34,34,'#6b1810',K,7);
 flammen(c,-120,1200,1180,560*g,t,{n:9,sd:5,prof:u=>.35+1.5*Math.pow(Math.abs(u-.5)*2,1.3)});schein(c,120,900,700,'rgba(255,120,20,.55)',fl_(t));schein(c,980,900,700,'rgba(255,120,20,.55)',fl_(t+.4))}
function balken(c,x,y,r,l=1100,b=92){c.save();c.translate(x,y);c.rotate(r);P(c,[[-l/2,-b/2],[l/2,-b/2+6],[l/2+20,b/2],[-l/2,b/2]],'#3a1420',K,12);P(c,[[-l/2,b*.18],[l/2,b*.2],[l/2+20,b/2],[-l/2,b/2]],'#ff7d14');for(let i=0;i<9;i++)ink(c,[[-l/2+i*l/9,-b*.2+hash(i)*20],[-l/2+(i+.5)*l/9,-b*.1],[-l/2+(i+1)*l/9,-b*.25+hash(i+4)*20]],7);c.restore()}
