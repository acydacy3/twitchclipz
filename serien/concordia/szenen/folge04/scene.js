// Folge 04: Der Anruf (00:28 bis 01:46). Alle Zeitpunkte aus L, GR, UT, ENDE. Bausteine in ../serie.js, neue Orte in bau.js.
import*as K from'../serie.js';import*as B from'./bau.js';
const{G,wort,X,PI,GO,RO,BL,mix,kam,auf,vig,see,karte,zeit,feld,funk,schild,pfad,LS,blende,folge}=K,{kamG,leer,liegt,warte,ufer,leit,gericht}=B;
const redet=t=>UT.some(u=>t>=u[0]&&t<u[2]-.12)?1:0;
const AUS=wort(7,7)[2]-.45,LSa=G(6,1)+.35,LSb=L[7];                                    // Ende des Funkspruchs: danach die eine Stille bis L[8]
const bo=B.boot(),le=B.leiter(-3.2),LN=36,ERST=()=>zeit('00:28','14. JANUAR 2012');
// Mensch auf dem Felsen: Kamera in Metern hinter ihm
const fels=(t,p,l,f=50)=>{leer();ufer(t);warte(t,60,B.LAGE);kamG(t,B.UF,p,l,f,0,.0015);see(t,liegt({t,insel:null,neig:44,licht:q=>B.LICHT(t)(q)+.12}))};
const wand=(t,p,l,f)=>{leer();warte(t,72,B.LAGE);kam(t,p,l,f,.02);see(t,liegt({t}))};
folge([
 // 1 Er steht auf dem Felsen, das Schiff liegt da
 [0,(t,u,k)=>{fels(t,mix([.45,1.85,2.9],[.38,1.80,2.4],k),[.35,1.45,-6],52);vig(.45)}],
 [G(0,1),(t,u,k)=>{fels(t,mix([.7,2.6,5.0],[1.1,3.8,8.4],ss(k)),mix([.6,1.6,-10],[.9,1.4,-14],ss(k)),52);vig(.45);ERST()}],
 // 2 Leitstelle in Livorno
 [L[1],(t,u,k)=>{kamG(t,null,mix([1.15,1.75,2.3],[.75,1.72,1.7],ss(k)),mix([-.1,1.45,-2],[-.05,1.48,-2],k),54);leit(t,'steht',{zwei:1});vig(.5);feld('KÜSTENWACHE','LIVORNO',60,470)}],
 [G(1,2),(t,u,k)=>{kamG(t,null,mix([-.25,1.95,-.6],[-.05,1.90,-1.0],ss(k)),[.10,1.72,-2.9],50);leit(t,'weg');vig(.5);const p=auf([-.35+2.85*(140/256-.5),2.0+1.72*(.5-124/160),-2.88]);schild([p[0],p[1]+120],'GIGLIO',BL,50,clamp((u-.25)/.2))}],
 [G(1,3),(t,u,k)=>{const d=G(1,5)-G(1,3);kamG(t,null,mix([-.05,1.36,-.50],[.02,1.38,-.55],k),[.50,.94,-1.18],48);leit(t,'griff',{g:clamp(u/(d*.62)),h:clamp((u-d*.72)/(d*.5))});vig(.5);ERST()}],
 [G(1,5),(t,u,k)=>{kamG(t,null,mix([.95,1.72,.95],[.80,1.70,.65],k),[.0,1.46,-2],50);leit(t,'ohr',{zwei:1});vig(.5);funk(t,redet,'TELEFON')}],
 // 3 Was wirklich da liegt, und was er sagt
 [L[2],(t,u,k)=>{leer();warte(t,60,B.LAGE);kam(t,mix([-25,1.4,9],[-22,3.4,13],eio(k)),mix([-5,1.2,0],[-3,1.0,0],eio(k)),46);see(t,liegt({t}));vig(.45);ERST()}],
 [G(2,3),(t,u,k)=>{kamG(t,null,mix([.62,1.70,.32],[.56,1.68,.18],k),[.08,1.56,-1],48);leit(t,'ohr');vig(.55);funk(t,redet,'KAPITÄN AM TELEFON')}],
 [G(2,4),(t,u,k)=>{wand(t,mix([-3.6,3.0,6.2],[-1.8,2.9,5.7],k),mix([-2.4,2.0,.4],[-.8,2.0,.4],k),46);vig(.45);funk(t,redet,'KAPITÄN AM TELEFON')}],
 [G(2,6),(t,u,k)=>{leer();B.setz(bo,t,lerp(.2,-.12,k),9.5,.12);kam(t,mix([-.9,.75,12.9],[-.7,.70,12.5],k),[0,.36,9],50);see(t,liegt({t}));vig(.5);schild([540,560],'SEINE ANGABE',BL,50,clamp((t-G(2,7)+.1)/.2))}],
 // 4 Das Gericht stellt fest: Uferfelsen
 [L[3],(t,u,k)=>{kamG(t,null,mix([.42,1.62,.35],[.30,1.50,.10],ss(k)),[.05,.90,-.55],48);gericht(t,1,clamp((u-.25)/.7));vig(.5);feld('GERICHT','URTEIL 2015',60,430)}],
 [G(3,2),(t,u,k)=>{const a=lerp(-.62,.16,eio(k)),r=lerp(4.2,2.6,ss(k));fels(t,[Math.sin(a)*r,1.75,Math.cos(a)*r],[lerp(.0,.30,k),1.42,-4],52);vig(.45);schild([540,430],'FELSEN AM UFER',RO,54,clamp((t-G(3,3))/.2))}],
 // 5 Das Boot leuchtet die Bordwand ab
 [L[4],(t,u,k)=>{leer();warte(t,72,B.LAGE);const x=lerp(-5.6,-4.6,k);B.setz(B.PB,t,x,8.6,-1.35);const q=lerp(5.5,3.2,ss(k));B.lampe([x+.05,.36,8.4],[q,1.7,.9],1,.10);kam(t,mix([-8.6,1.35,12.4],[-7.4,1.25,11.8],k),[-1.6,1.25,2],50);see(t,liegt({t}));vig(.5)}],
 [G(4,2),(t,u,k)=>{leer();warte(t,72,B.LAGE);const q=lerp(4.6,-.6,ss(clamp(k*1.25)));B.lampe([-4.6,.36,8.4],[q,2.05,.9],1.15,.12);kam(t,mix([1.8,2.6,7.2],[-1.6,2.8,6.6],ss(k)),mix([2.6,1.9,.4],[-.6,2.0,.4],ss(k)),46);see(t,liegt({t}));vig(.5)}],
 [G(4,3),(t,u,k)=>{leer();warte(t,72,B.LAGE);B.lampe([-4.6,.36,8.4],[-.9+.3*Math.sin(u*1.2),2.05,.9],1.2,.13);kam(t,mix([-2.6,2.75,4.3],[-2.2,2.7,3.7],k),mix([-1.1,2.15,.6],[-1.0,2.18,.6],k),46);see(t,liegt({t}));vig(.45);schild([540,470],'MINDESTENS 70',RO,64,clamp((t-G(4,3)-.1)/.2))}],
 // 6 Zweiter Anruf: zurueck an Bord
 [L[5],(t,u,k)=>{const d=G(5,2)-L[5];kamG(t,null,mix([.98,1.40,-.42],[.92,1.44,-.48],k),[.42,.98,-1.18],48);leit(t,'griff',{g:clamp(u/(d*.5)),h:clamp((u-d*.55)/(d*.45))});vig(.5);zeit('00:42','ZWEITER ANRUF')}],
 [G(5,2),(t,u,k)=>{fels(t,mix([.9,3.0,6.6],[1.3,3.9,8.2],ss(k)),mix([1.2,1.2,-14],[1.6,1.3,-14],k),52);vig(.45);const a=v=>{B.UF.updateMatrixWorld(true);const p=K.v3(lerp(.5,16,v),lerp(1.3,13,v)+14*Math.sin(PI*v),lerp(-.6,-150,v)).applyMatrix4(B.UF.matrixWorld);return auf([p.x,p.y,p.z])},e=eo(clamp((t-G(5,3)+.3)/.8));if(e>0){const P=[...Array(30)].map((_,i)=>a(e*i/29));pfad(P,GO,13,[]);const q=P[29],p=P[26],w=Math.atan2(q[1]-p[1],q[0]-p[0]);X.fillStyle=GO;X.beginPath();X.moveTo(q[0]+Math.cos(w)*44,q[1]+Math.sin(w)*44);for(const s of[2.45,-2.45])X.lineTo(q[0]+Math.cos(w+s)*36,q[1]+Math.sin(w+s)*36);X.fill()}}],
 [G(5,4),(t,u,k)=>{wand(t,mix([1.6,2.7,4.4],[.9,2.65,3.8],k),mix([.3,2.15,.6],[.1,2.15,.6],k),46);vig(.45)}],
 // 7 Ein Geretteter an Land, dann [LS] aus siebzig werden vierhundert
 [L[6],(t,u,k)=>{hafenRett(t,k);if(t>LSa)LS.zeige(t,blende(t,LSa,LSb+.5),ls400)}],
 // 8 Der Funkspruch
 [L[7],(t,u,k)=>{kamG(t,null,mix([-.95,1.35,1.55],[-.70,1.42,1.15],ss(k)),mix([.62,1.42,-2],[.50,1.48,-2],k),52);leit(t,'ohr',{zwei:0,vor:-.05*ss(k)});vig(.5);zeit('01:46','14. JANUAR 2012')}],
 [G(7,3),(t,u,k)=>{kamG(t,null,mix([.80,1.66,.42],[.68,1.66,.20],k),[.08,1.55,-1],46);leit(t,'ohr');vig(.55);funk(t,redet,'KÜSTENWACHE')}],
 [G(7,4),(t,u,k)=>{kamG(t,null,mix([.4,7.6,4.0],[.7,9.4,5.0],ss(k)),mix([.6,0,-1.6],[1.1,0,-1.5],ss(k)),50);K.Kart().sh.visible=false;K.Kart().gl.forEach(q=>q.visible=false);karte(t,0,0,.44);K.Kart().sh.visible=true;const p=auf([.55,.2,-2.6]);for(let i=0;i<5;i++){const q=(u*.55+i/5)%1;if(u<i*.12)continue;X.globalAlpha=.8*(1-q);X.strokeStyle=GO;X.lineWidth=12*(1-q)+3;X.beginPath();X.ellipse(p[0],p[1],40+q*760,34+q*640,0,0,TAU);X.stroke()}X.globalAlpha=1;schild([p[0]-120,p[1]-70],'LIVORNO',GO,48,1);vig(.4)}],
 [G(7,6),(t,u,k)=>{kamG(t,null,mix([.60,1.60,.40],[.50,1.60,.22],eo(clamp(u/(AUS-G(7,6))))),[.10,1.56,-.6],t>=G(7,7)?42:44);leit(t,'ohr',{vor:-.03});X.fillStyle='rgba(0,2,8,.30)';X.fillRect(0,0,1080,1920);vig(.95);if(t<AUS)funk(t,redet,'KÜSTENWACHE')}],
 // 9 Er bewegt sich nicht
 [L[8],(t,u,k)=>{fels(t,mix([1.1,1.72,3.6],[.55,1.66,3.2],k),[.30,1.45,-6],50);vig(.55)}],
 // 10 Urteil
 [L[9],(t,u,k)=>{kamG(t,null,mix([.75,1.72,2.3],[.35,1.70,1.6],ss(k)),mix([0,1.35,-2],[0,1.15,-1.6],k),54);gericht(t,0,0);vig(.5)}],
 [G(9,1),(t,u,k)=>{kamG(t,null,mix([.36,1.60,.22],[.28,1.50,.08],k),[.04,.86,-.50],46);gericht(t,clamp(u/.28),clamp((t-G(9,2)+.1)/.5));vig(.5);schild([540,520],'16 JAHRE HAFT',RO,72,clamp((t-G(9,2)-.05)/.15))}],
 [G(9,3),(t,u,k)=>{leer();warte(t,72,B.LAGE);kam(t,mix([4.6,5.6,6.4],[1.6,4.6,5.6],eio(k)),mix([-1,1.7,-.2],[-.9,1.9,.2],eio(k)),48);see(t,liegt({t}));vig(.45)}],
 // 11 Einer steigt auf
 [L[10],(t,u,k)=>{leer();B.setz(bo,t,-4.2,3.7,.1);le.visible=true;le.M.forEach((_,i)=>le.set(i,i?null:lerp(.12,.42,k)));kam(t,mix([-5.4,.8,8.4],[-4.9,1.0,7.6],k),mix([-3.0,1.5,1.4],[-3.1,1.4,1.4],k),48);see(t,{...liegt({t}),neig:LN});vig(.5)}],
 [G(10,1),(t,u,k)=>{const y=5+.62*u;B.wandZeig(t,y,{lampe:1,kam:()=>kamG(t,null,mix([1.25,y-.6,2.5],[.75,y+.1,2.25],ss(k)),mix([0,y+1.45,-.4],[0,y+1.6,-.4],k),52)});vig(.55)}]],.5);
// Hafen: ein Geretteter mit Decke, von hinten, zeigt hinaus
let GR_;function hafenRett(t,k){if(!GR_){GR_=B.decke(B.Person({jacke:'#6a6e78',hose:'#2a2e38',haar:'#6a5a48'}),'#9a8a70');GR_.scale.setScalar(.1);B.S.add(GR_)}leer();GR_.visible=true;GR_.position.set(.12,.13,12.35);GR_.rotation.y=.12;GR_.kopf.rotation.y=.1*Math.sin(t);kamG(t,null,mix([.26,.33,12.80],[.22,.32,12.70],k),mix([.08,.27,11],[.05,.28,11],k),52,0,.0015);K.hafen(t,{kai:[0,0,12.0],see:{pos:[1,-3],kurs:PI-.25,neig:B.LAGE,licht:B.LICHT(t),glanz:.5}});GR_.visible=false;vig(.5)}
// ---- [LS] Menschen als Punkte: 70 gemeldet, dann 400 nach Angabe eines Geretteten
function ls400(c,t){const{tx,rgba,AM,AH,TL}=LS,z=.93,y=1010,x0=76,f=ss(seg(t,G(6,3)-.05,G(6,3)+.8)),n=lerp(70,400,f)/4229;LS.meer(c,t,y);c.save();LS.kam(c,0,0,z,x0,y);LS.schiff(c,t,z,{riss:0,an:(d,x,r)=>r<70/4229?1:r<n?.72+.2*Math.sin(t*5+r*900):0});c.restore();
 const v=Math.round(lerp(70,400,f));tx(c,'NOCH AN BORD',540,330,56,TL,'center');tx(c,f>0?`${v}?`:'70',540,500,170,f>0?rgba(AH,.85):AM,'center');if(f>.5){c.globalAlpha=(f-.5)*2;tx(c,'ANGABE EINES GERETTETEN',540,1270,48,AH,'center');c.globalAlpha=1}}
