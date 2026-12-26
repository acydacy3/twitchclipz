// Ralston: gemeinsame Welt fuer alle Stile. 350 Einheiten = 1 Meter, Boden y=1500, Rand der Schlucht y=-9000 (30 m).
// Adapter A: poly(p,farbe) ell(x,y,rx,ry,farbe) limb(p,farbe,breite) ink(p,breite,farbe) push(x,y,rot,s) pop(). Z = Zeitmarken aus zeiten.js
const kn=(T,y)=>{if(y<=T[0][0])return T[0][1];for(let i=1;i<T.length;i++)if(y<T[i][0])return lerp(T[i-1][1],T[i][1],ss((y-T[i-1][0])/(T[i][0]-T[i-1][0])));return T[T.length-1][1]};
const TL_=[[-300,250],[100,265],[330,318],[520,250],[700,172],[900,166],[1000,250],[1068,420],[1180,428],[1350,330],[1500,262],[1700,262]],TR_=[[-300,770],[100,725],[330,692],[520,770],[800,890],[1200,915],[1500,850],[1700,850]];
const hoch=y=>clamp((-300-y)/500),LW=y=>kn(TL_,y)+hoch(y)*(110*Math.sin(y/610)+50*Math.sin(y/233+1)-40),RW=y=>kn(TR_,y)+hoch(y)*(120*Math.sin(y/530+2)+45*Math.sin(y/271)+40);
const WR=[438,1070],ST=[372,852],FALL=.62;                              // eingeklemmtes Handgelenk, Endlage des Steins
const schlag=t=>{const u=t-Z.krach;return u>0&&u<1.1?Math.exp(-u*5.5):0},kapp=(t,a=44)=>{const k=schlag(t);return[a*k*vn(t*34),a*k*vn(t*34+40)]};
function stein(t){const a=Z.krach-FALL;if(t<a){const w=ss(seg(t,.05,a));return{x:505+9*w*Math.sin(t*31),y:300+7*w*Math.abs(Math.sin(t*23)),r:-.5+.06*w*Math.sin(t*27)}}const u=clamp((t-a)/FALL),q=t-Z.krach;return{x:lerp(505,ST[0],ss(u)),y:lerp(300,ST[1],u*u)+(q>0?-16*Math.exp(-q*9)*Math.abs(Math.sin(q*22)):0),r:-.5*(1-u)}}
// Haltung: h Huefte, l Neigung, rH/lH Haende, rF/lF Fuesse, k Kopfneigung, b Blick, m Mund, o Augen, g Griffart der freien Hand
const RUHE={h:[655,1204],l:.03,rH:WR,lH:[790,1190],rF:[600,1500],lF:[722,1500],k:0,b:[0,0],m:'f',o:1,br:1,g:'los'};
const mix=(a,b,u)=>{const q={...b};for(const k of['h','rH','lH','rF','lF','b'])q[k]=a[k].map((v,i)=>lerp(v,b[k][i],u));q.l=lerp(a.l,b.l,u);q.k=lerp(a.k,b.k,u);q.o=lerp(a.o,b.o,u);return q};
function haltung(t){const zug=Math.sin(t*17),R=RUHE,
 warten={...R,h:[668,1204],rH:[560,985],lH:[792,1090],b:[-.5,-1],k:-.10,m:'o',br:1.4,g:'auf'},wehr={...R,h:[675,1222],l:.12,rH:[498,800],lH:[640,770],b:[-.6,-1],k:-.2,m:'o',br:1.6,o:1.2,g:'auf'},
 schmerz={...R,h:[668,1226],l:.16,lH:[575,1034],k:.12,m:'schrei',o:.0,br:-.8,g:'griff',b:[-.5,.3]},blick={...schmerz,h:[655,1210],l:.06,o:1.2,b:[-1,.9],m:'o',br:1.5,k:-.08},
 zieh={...R,h:[688+7*zug,1212],l:.27+.03*zug,lH:[564+3*zug,1036],lF:[790,1500],rF:[640,1500],k:.16+.03*zug,m:'zahn',o:.45,br:-1,g:'griff',b:[-.6,.4]},
 drueck={...R,h:[706,1216],l:-.30+.02*zug,lH:[566,868],rF:[668,1500],lF:[822,1500],k:-.14,m:'zahn',o:.4,br:-1,g:'platt',b:[-.8,0]},
 ku=t-Z.tritt,kick=ku<0?0:ku<.12?ei(ku/.12):ku<.42?1:ku<.62?1-ss((ku-.42)/.2):ku<.74?ei((ku-.62)/.12):1,
 tritt={...R,h:[694,1196],l:.24,lH:[566,1034],rF:[lerp(560,455,kick),lerp(1290,1232,kick)],lF:[752,1500],k:.1,m:'zahn',o:.4,br:-1,g:'griff',b:[-.6,.5],fuss:1},
 at=Math.sin(t*5.2),matt={...R,h:[660,1222+4*at],l:.05,lH:[748,1244+5*at],k:.10+.02*at,m:'m',o:.8,br:1.3,b:[-.2,.7],g:'los'},starr={...matt,o:1.15,b:[-1,.6],k:-.1,m:'f'},hoch_={...matt,b:[.1,-1],k:-.16,o:1.1,m:'f'};
 const K=[[0,warten],[Z.krach-FALL-.05,warten],[Z.krach-FALL+.16,wehr],[Z.krach-.02,wehr],[Z.krach+.07,schmerz],[Z.arm+.1,schmerz],[Z.arm+.35,blick],[Z.aron,blick],[Z.zieht-.12,zieh],[Z.drueckt-.22,zieh],[Z.drueckt-.02,drueck],[Z.tritt-.24,drueck],[Z.tritt-.05,tritt],[Z.nichts-.35,tritt],[Z.nichts,matt],[Z.sich,matt],[Z.sich+.3,starr],[Z.ueber-.2,starr],[Z.ueber+.15,hoch_],[99,hoch_]];
 for(let i=1;i<K.length;i++)if(t<K[i][0]){const u=clamp((t-K[i-1][0])/(K[i][0]-K[i-1][0]));return mix(K[i-1][1],K[i][1],eio(u))}return hoch_}
const ik=(a,b,l1,l2,s)=>{const dx=b[0]-a[0],dy=b[1]-a[1],d=Math.max(1,Math.hypot(dx,dy));if(d>=l1+l2)return[a[0]+dx*l1/(l1+l2),a[1]+dy*l1/(l1+l2)];const c=(d*d+l1*l1-l2*l2)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-c*c));return[a[0]+dx/d*c-dy/d*h*s,a[1]+dy/d*c+dx/d*h*s]};
function gelenke(q){const c=Math.cos(q.l),s=Math.sin(q.l),C=[q.h[0]+s*205,q.h[1]-c*205],rS=[C[0]-64*c,C[1]-64*s+8],lS=[C[0]+64*c,C[1]+64*s+8],rh=[q.h[0]-30,q.h[1]+14],lh=[q.h[0]+30,q.h[1]+14];
 return{C,rS,lS,rh,lh,rE:ik(rS,q.rH,132,124,q.rH[1]<rS[1]?-1:-1),lE:ik(lS,q.lH,132,124,q.es??(q.lH[0]<lS[0]-30?-1:1)),rK:ik(rh,q.rF,148,150,q.fuss?1:.9),lK:ik(lh,q.lF,148,150,-1),kopf:[C[0]+s*88+q.k*46,C[1]-c*88]}}
// ---------- Zeichnen
function handA(A,p,x,y,r,art,k=1){A.push(x,y,r,1);const f=art=='platt'?[[-.55,40],[-.2,48],[.15,46],[.5,38]]:art=='auf'?[[-.6,42],[-.2,50],[.18,48],[.55,38]]:[[-.3,30],[-.1,34],[.1,33],[.3,28]];
 if(art=='griff'){A.ell(4,0,25,23,p.skin);for(let i=0;i<4;i++)A.limb([[-13+i*11,-20],[-11+i*11,4],[-8+i*11,20]],p.skin,11);A.pop();return}
 A.limb([[2,-14*k],[16,-34*k],[30,-38*k]],p.skin,13);for(const[a,l]of f)A.limb([[14,a*30],[14+Math.cos(a)*l,a*26+Math.sin(a)*l]],p.skin,12);A.ell(8,0,24,22,p.skin);A.pop()}
function kopfA(A,p,q,t){const bl=t%2.7<.1?0:q.o;A.ell(-57,6,11,16,p.skin);A.ell(57,6,11,16,p.skin);A.poly([[-54,-28],[-40,-58],[0,-66],[40,-58],[54,-28],[54,18],[38,54],[16,70],[-16,70],[-38,54],[-54,18]],p.skin);A.poly([[-60,8],[-60,-34],[-44,-40],[-48,-8]],p.hair);A.poly([[60,8],[60,-34],[44,-40],[48,-8]],p.hair);
 A.poly([[-62,-26],[-56,-62],[-30,-84],[0,-90],[30,-84],[56,-62],[62,-26],[0,-36]],p.cap);A.poly([[-64,-28],[-30,-40],[0,-43],[30,-40],[64,-28],[70+q.b[0]*6,-12],[0,-24],[-70+q.b[0]*6,-12]],p.cap2);A.ell(0,-56,11,9,p.lampe);
 const ex=q.b[0]*5,ey=q.b[1]*5;for(const k of[-1,1]){const x=k*23+ex*.6;if(bl<.2)A.ink([[x-12,2],[x,q.br<0?-3:7],[x+12,2]],6);else{A.ell(x,2,13,14*Math.min(1.15,bl),p.white);A.ell(x+ex,2+ey*Math.min(1,bl),6,6,p.ink)}A.ink([[x-k*13,-16+(q.br<0?9:-3*q.br)],[x,-18],[x+k*14,-15+(q.br<0?-3:3)]],7,p.hair)}
 A.ink([[ex+1,8],[ex-6,26],[ex+4,28]],5,p.fold);
 if(q.m=='zahn'){A.poly([[-22,38],[22,38],[19,56],[-19,56]],p.white);A.ink([[-20,47],[20,47]],3);for(const x of[-9,2,12])A.ink([[x,39],[x,55]],3)}else if(q.m=='schrei'){A.ell(0,47,17,17,p.mund);A.poly([[-12,34],[12,34],[10,41],[-10,41]],p.white)}else if(q.m=='o')A.ell(0,46,10,12,p.mund);else if(q.m=='m')A.ell(0,46,13,6+3*Math.sin(t*5.2),p.mund);else A.ink([[-13,48],[0,45],[13,48]],6);
 if(t>Z.zieht)for(let i=0;i<3;i++){const u=(t*.55+i*.37)%1;A.ell([-44,40,-30][i],lerp(-8,58,u),4,7,p.schweiss)}}
function bein(A,p,h,k,f,r){A.limb([h,k,[f[0],f[1]-26]],p.skin,38);A.limb([h,[lerp(h[0],k[0],.92),lerp(h[1],k[1],.92)]],p.hose,58);if(r)A.poly([[f[0]-14,f[1]-46],[f[0]+18,f[1]-40],[f[0]+18,f[1]+36],[f[0]-16,f[1]+40]],p.schuh);else{A.poly([[f[0]-26,f[1]-34],[f[0]+18,f[1]-34],[f[0]+22,f[1]],[f[0]-46,f[1]],[f[0]-44,f[1]-14]],p.schuh);A.ink([[f[0]-44,f[1]-6],[f[0]+20,f[1]-6]],6,p.sohle)}}
function koerper(A,p,q,t){const g=gelenke(q),c=Math.cos(q.l),s=Math.sin(q.l),R=(x,y)=>[q.h[0]+x*c-y*s,q.h[1]+x*s+y*c];
 A.poly([R(-66,-222),R(-20,-250),R(60,-240),R(92,-200),R(96,-40),R(60,-14),R(-50,-14)],p.pack);A.ink([R(70,-190),R(76,-60)],6);
 bein(A,p,g.lh,g.lK,q.lF);if(!q.fuss)bein(A,p,g.rh,g.rK,q.rF);
 A.poly([R(-46,-20),R(46,-20),R(52,34),R(-52,34)],p.hose);A.limb([g.C,[lerp(g.C[0],g.kopf[0],.6),lerp(g.C[1],g.kopf[1],.6)]],p.skin,36);
 A.poly([R(-76,-200),R(-34,-214),R(0,-204),R(34,-214),R(76,-200),R(64,-110),R(50,-4),R(-50,-4),R(-64,-110)],p.shirt);A.ink([R(-10,-120),R(4,-70),R(-4,-24)],5);for(const k of[-1,1])A.limb([R(k*44,-206),R(k*40,-120),R(k*50,-50)],p.gurt,13);A.poly([R(-52,-16),R(52,-16),R(52,2),R(-52,2)],p.gurt);A.ell(...R(0,-7),9,8,p.lampe);
 A.push(g.kopf[0],g.kopf[1],q.l*.5+q.k,1.06);kopfA(A,p,q,t);A.pop();
 if(q.fuss)bein(A,p,g.rh,g.rK,q.rF,1);
 A.limb([g.rS,g.rE,q.rH],p.skin,31);A.limb([g.rS,[lerp(g.rS[0],g.rE[0],.6),lerp(g.rS[1],g.rE[1],.6)]],p.shirt,46);if(t<Z.krach-.01)handA(A,p,q.rH[0],q.rH[1],Math.atan2(q.rH[1]-g.rE[1],q.rH[0]-g.rE[0]),'auf',-1);return g}
function freierArm(A,p,q,g){A.limb([g.lS,g.lE,q.lH],p.skin,31);A.limb([g.lS,[lerp(g.lS[0],g.lE[0],.6),lerp(g.lS[1],g.lE[1],.6)]],p.shirt,46);const w=Math.atan2(q.lH[1]-g.lE[1],q.lH[0]-g.lE[0]);handA(A,p,q.lH[0],q.lH[1],q.g=='griff'?-.25:q.g=='platt'?-Math.PI/2-.25:w,q.g)}
const FELS=[[-205,-60],[-172,-150],[-80,-206],[40,-200],[150,-160],[204,-60],[196,60],[140,150],[60,196],[-50,204],[-150,158],[-200,60]];
function block(A,p,s){A.push(s.x,s.y,s.r,1);A.poly(FELS,p.st1);A.poly([[-172,-150],[-80,-206],[40,-200],[150,-160],[96,-86],[-40,-74],[-130,-92]],p.st2);A.poly([[-200,60],[-120,50],[-20,96],[110,72],[196,60],[140,150],[60,196],[-50,204],[-150,158]],p.st0);A.ink([[-40,-74],[-10,10],[-20,96]],7);A.ink([[96,-86],[126,-10],[110,72]],6);A.ink([[-130,-92],[-150,-10],[-120,50]],5);A.ink([[20,-30],[50,-6],[44,24]],5);A.pop()}
// Schichtgestein. V = sichtbarer Bereich {x0,x1,y0,y1}
const BAND=[0,1,2,1,3,2,0,3,1,2];
function waende(A,p,V,t,seite){const h=V.y1-V.y0>3500?420:150,a=Math.floor(Math.max(V.y0,-9000)/h),b=Math.ceil(Math.min(V.y1,1500)/h),W_=seite<0?LW:RW,X0=seite<0?V.x0:V.x1,wl=(x,i)=>26*Math.sin(x/170+i*1.7)+12*Math.sin(x/61+i);
 for(let i=a;i<=b;i++){const y0=Math.max(-9000,i*h),y1=Math.min(1560,(i+1)*h);if(y1<=y0)continue;const top=[],bot=[],kante=[];for(let k=0;k<=5;k++){const e=W_(y0),x=lerp(X0,e,k/5);top.push([x,y0<=-9000?-9000+6*Math.sin(x/90):y0+wl(x,i)*(1-Math.pow(k/5,3))])}for(let k=1;k<4;k++)kante.push([W_(lerp(y0,y1,k/4))+(seite<0?1:-1)*7*(k%2),lerp(y0,y1,k/4)]);for(let k=5;k>=0;k--){const e=W_(y1),x=lerp(X0,e,k/5);bot.push([x,y1+wl(x,i+1)*(1-Math.pow(k/5,3))+3])}A.poly([...top,...kante,...bot],p.wand[BAND[((i%10)+10)%10]])}}
function tiefe(A,p,V,t){const n=30,y0=Math.max(V.y0,-9000),y1=Math.min(V.y1,1560);p.tief.forEach((c,k)=>{const u=k*.17,P=[];for(let i=0;i<=n;i++){const y=lerp(y0,y1,i/n);P.push([lerp(LW(y-90*k),530+50*Math.sin(y/300),u)-8,y])}for(let i=n;i>=0;i--){const y=lerp(y0,y1,i/n);P.push([lerp(RW(y+70*k),530+50*Math.sin(y/300),u)+8,y])}(A.weich||A.poly)(P,c)})}
function boden(A,p,V){A.poly([[V.x0,1490],[300,1478],[560,1494],[820,1480],[V.x1,1492],[V.x1,V.y1+40],[V.x0,V.y1+40]],p.sand);for(let i=0;i<7;i++)A.ell(330+i*78,1508+14*hash(i),16+20*hash(i+4),9+6*hash(i+2),p.st1)}
function staub(A,p,t){const u=t-Z.krach;if(u>0&&u<1.3)for(let i=0;i<20;i++){const a=hash(i)*TAU,d=(1-Math.exp(-u*4))*(170+hash(i+3)*280),r=(26+hash(i+6)*46)*(1-u/1.3);if(r>4)(A.wolke||A.flat||A.ell)(400+Math.cos(a)*d,960+Math.sin(a)*d*.6+u*30,r,r*.8,p.staub)}
 const v=t<Z.krach;for(let i=0;i<(v?16:9);i++){const w=v?seg(t,.1,Z.krach-FALL):.5,q=(t*(v?1.5:.9)+hash(i))%1;if(hash(i+9)<w)A.ell((v?340:300)+hash(i+2)*(v?340:420),(v?460:300)+q*q*1000,4+6*hash(i+5),4+5*hash(i+7),p.st2)}}
// Ganze Szene. L(fn,art) entscheidet je Stil, wie eine Lage gezeichnet wird
function szene(A,p,t,V,L=f=>f(),o={}){const q=haltung(t),s=stein(t);let g;L(()=>tiefe(A,p,V,t),'tief');if(V.y0<-8800&&p.himmelA)0;L(()=>{waende(A,p,V,t,1);boden(A,p,V)},'wand');L(()=>{g=koerper(A,p,q,t)},'figur');L(()=>waende(A,p,V,t,-1),'wand');L(()=>{if(t>=Z.krach)A.limb([[lerp(g.rE[0],q.rH[0],.35),lerp(g.rE[1],q.rH[1],.35)],q.rH,[400,1056]],p.skin,31);},'figur');L(()=>block(A,p,s),'stein');L(()=>freierArm(A,p,q,g),'figur');L(()=>staub(A,p,t),'staub');return{q,s,g}}
// Kamera je Einstellung: [x,y,zoom,drehung], Bildmitte liegt bei (540,800)
const SCHNITT=()=>[0,Z.krach-.08,Z.aron,Z.drueckt-.12,Z.tritt-.12,Z.nichts-.1,Z.rund-.05,Z.ueber-.05,Z.und2-.02];
const einst=t=>{let i=0;SCHNITT().forEach((s,k)=>{if(t>=s)i=k});return i};
function kamera(t){const i=einst(t),S=[...SCHNITT(),Z.ende],k=seg(t,S[i],S[i+1]);return[()=>[545,lerp(790,880,ss(k)),lerp(.88,.98,k),.0],()=>[lerp(480,540,k),lerp(955,930,k),lerp(1.42,1.28,eo(k)),-.03],()=>[575,1010,lerp(1.18,1.3,k),.03],()=>[570,985,lerp(1.35,1.45,k),-.04],()=>[600,1070,lerp(1.2,1.12,k),.05],()=>[lerp(655,640,k),lerp(905,925,k),lerp(2.1,1.9,k),0],()=>[lerp(470,440,k),lerp(1010,985,k),lerp(1.75,2.05,k),-.02],()=>{const e=eio(clamp(k*1.08)),z=Math.exp(lerp(0,Math.log(.11),e));return[540,lerp(1000,-2955,(1/z-1)/(1/.11-1)),z,0]},()=>[540,800,1,0]][i]()}
const sicht=([x,y,z])=>({x0:x-640/z,x1:x+640/z,y0:y-900/z,y1:y+1200/z});
// Schlussbild: Wueste von oben, ein Riss, darin ein Licht. A arbeitet in Bildschirm-Einheiten
const riss=v=>{const y=lerp(1560,742,1-Math.pow(1-v,2.1)),b=lerp(46,1.5,1-Math.pow(1-v,1.6));return[540+lerp(330,30,v)*Math.sin(v*9+.7)*(1-v*.5)-60*v,y,b]};
function wueste(A,p,t){const u=t-Z.und2,n=ss(seg(u,.5,2.6));A.poly([[-60,700],[1140,700],[1140,2000],[-60,2000]],p.w[2]);
 for(const[x,y,b,h,c]of[[60,716,330,150,1],[860,712,420,190,1],[470,712,170,90,0],[300,720,120,60,0]]){A.poly([[x-b/2-50,y],[x-b/2,y-h*.45],[x-b/2+16,y-h],[x+b/2-20,y-h],[x+b/2,y-h*.4],[x+b/2+60,y]],p.w[c]);A.ink([[x-b/2,y-h*.45],[x,y-h*.5],[x+b/2,y-h*.4]],6)}
 for(let i=0;i<9;i++){const y=760+i*i*11,d=30*Math.sin(i*2);A.poly([[-60,y+d*.3],[300,y-12-d*.2],[700,y+10],[1140,y-6+d*.2],[1140,y+20+i*6],[640,y+30+i*5],[-60,y+18+i*6]],p.w[2+i%3])}
 const L_=[],R_=[];for(let i=0;i<=26;i++){const[x,y,b]=riss(i/26),j=(hash(i)-.5)*b*.7;L_.push([x-b+j,y]);R_.unshift([x+b+j,y+b*.25])}A.poly([...L_,...R_],p.spalt);A.ink(L_,7,p.w[5]);
 for(let i=0;i<22;i++){const v=hash(i+3),y=lerp(780,1540,v*v),x=hash(i*3+1)*1080,s=lerp(.3,1.5,v*v);A.ell(x,y,22*s,12*s,p.busch)}
 return n}
const LICHT=()=>{const q=riss(.40);return[q[0],q[1]+4]};
// Untertitel aus zeiten.js: [t,text,wichtig]
const jetzt=t=>{let i=-1;UT.forEach((c,k)=>{if(t>=c[0])i=k});return i<0?null:UT[i]};
