// Folge 01: Zu nah (21:34 bis 21:54). Alle Zeitpunkte aus L, GR, UT, ENDE. Bausteine in ../serie.js.
import*as K from'../serie.js';
const{G,wort,W,H,X,v3,PI,GO,RO,BL,GRAD,mix,kam,auf,vig,see,meer,gerade,fallend,NOT,bruecke,hafen,karte,Kart,gang,ganglicht,leute,spricht,ringe,raum,aufzug,zeit,feld,zaehl,funk,strom,schild,pfad,mass,lab,tx,pan,male,LS,blende,folge}=K;
const redet=t=>UT.some(u=>t>=u[0]&&t<u[2]-.12)?1:0;
// ---- Zeitmarken
const AUF=wort(5,2)[2]-.45,LEISE=Math.max(AUF+.03,L[6]-.62);                       // Ende der Zeile 6: danach die eine Stille bis L[6]
const LSa=G(4,4)-.12,LSb=L[5],LTa=G(6,1),LTb=Math.max(G(6,3)-.05,Math.min(G(6,1)+2.05,G(6,3)+.35)),AUFZ=G(9,0)+.55,UNTEN=G(9,2)-.10;
// ---- Orte
const NAH={p:[-6,0,17.2],r:PI,h:1.55},T=5.5;
const vorn={p:[-46,0,17],r:PI/2-.25,h:1.7,l:1};                                                       // Insel links voraus, von der Bruecke aus
// ---- Kurve: Kurs th(s) faellt von .62 auf -.04, Kruemmung je Bahn verschieden
const TH0=.62,bahn=R=>{const P=[],d=.25;let x=17,z=-9.4,s=-30;x+=Math.cos(TH0)*30;z-=Math.sin(TH0)*30;for(;s<46;s+=d){const th=Math.max(-.12,TH0-Math.max(0,s)/R);P.push([x,z,th]);x-=Math.cos(th)*d;z+=Math.sin(th)*d}return s_=>{const i=clamp((s_+30)/d,0,P.length-2),a=Math.floor(i),f=i-a;return P[a].map((q,j)=>lerp(q,P[a+1][j],f))}};
const SOLL=bahn(15),IST=bahn(46),ORTK={p:[-24,0,17.6],r:PI+.06,h:1.35},FELSK={p:[-24,-.15,2.3],s:.95};
const kiel=s=>q=>{const a=IST(s-11-q*32),w=1.5+q*2.6,n=[Math.sin(a[2])*w,Math.cos(a[2])*w];return[a[0]-n[0],a[1]-n[1],a[0]+n[0],a[1]+n[1]]};
const s_=t=>lerp(-3,31,seg(t,G(3,2),L[4]+.2));
folge([
 // 1 Riesiges Schiff, Land viel zu nah
 [0,(t,u,k)=>{kam(t,mix([-20.6,.55,4.3],[-18.9,.50,4.1],k),mix([-8,2.7,1.6],[-8,3.1,1.5],k),55,.10);see(t,{pos:[.8-1.2*u,0],tempo:T,welle:1,kiel:gerade(t,.8-1.2*u),insel:{p:[8-1.2*u,0,18.0-.5*u],r:PI+.62,h:1.9}});vig(.45);zeit('21:34')}],
 [G(0,1),(t,u,k)=>{kam(t,mix([.50,1.72,1.75],[.40,1.70,1.45],k),mix([-.30,1.55,-2],[-.32,1.57,-2],k),56);bruecke(t,{kap:[-.42,-.62,.05],kopf:[.02,.12],arme:K_=>{K_.arm(0,[-.30,1.12,-.10],[-.20,.96,-.40]);K_.arm(1,[.31,1.12,-.10],[.24,.96,-.40])},see:{ohne:0,tempo:T,insel:{...vorn,p:[lerp(-66,-50,k),0,lerp(12,10,k)],h:1.15}}});vig(.5);zeit('21:34')}],
 // 2 Wer und wo
 [L[1],(t,u,k)=>{kam(t,mix([-20,2.2,17],[-14,3.4,20.5],eio(k)),mix([-5.5,2.3,0],[-.5,2.6,0],eio(k)),50);see(t,{tempo:T,welle:.9,kiel:gerade(t)});vig(.45);zeit('21:34')}],
 [G(1,2),(t,u,k)=>{kam(t,[lerp(-6.5,2.2,k),lerp(2.0,3.2,k),6.1],[lerp(-4.4,3.9,k),lerp(2.0,3.0,k),1.4],50);see(t,{tempo:T,leute:(m,i)=>{const r=i%4;m.position.set(-8.5+i*.44+hash(i)*.3,1.30+.29*(1+r)+.29*Math.floor(hash(i+4)*3),1.86);m.rotation.set(0,vn(t*.7+i)*.5,.05*Math.sin(t*2+i))}});vig(.4);zaehl(t,G(1,2)+.2,G(1,3)+1.0)}],
 [G(1,4),(t,u,k)=>{kam(t,mix([20,7.8,-2.2],[16,8.6,-3.0],ss(k)),mix([-14,3.4,2.6],[-22,1.6,3.6],ss(k)),54);see(t,{tempo:T,welle:.9,kiel:gerade(t),fn:45,ff:130,insel:{p:[lerp(-62,-54,k),0,9],r:PI/2-.12,h:1.6}});vig(.45);if(t>G(1,6)){const p=auf([-44,5.6,5]);schild([p[0],Math.max(430,p[1]-150)],'GIGLIO',BL,54,clamp((t-G(1,6))/.2))}else zeit('21:34')}],
 // 3 Der Plan
 [L[2],(t,u,k)=>{const e=ss(k);kam(t,mix([-.1,7.8,7.0],[-.75,5.9,5.9],e),mix([-.1,0,2.7],[-.75,0,2.65],e),48);karte(t,clamp(u/(G(2,1)-L[2])*1.05),seg(t,G(2,1)-.05,G(2,1)+.95),lerp(.06,.44,ss(seg(t,L[2],G(2,2)))));vig(.4);const a=auf([.10,.1,.35]),b=auf([-1.30,.1,.2]);schild([a[0]+165,a[1]],'ÜBLICHER WEG','#cfe6ff',40,clamp((u-.5)/.2));schild([b[0]-90,b[1]-20],'DICHT VORBEI',GO,40,clamp((t-G(2,1)-.6)/.2));const g=auf([-2.4,.6,2.1]);tx('GIGLIO',Math.max(150,g[0]),g[1],52,'#fff')}],
 [G(2,2),(t,u,k)=>{kam(t,mix([.20,1.10,15.6],[.0,1.22,15.0],k),mix([.05,1.05,4],[-.05,1.15,4],k),56);hafen(t,{kai:[0,0,12.0],see:{pos:[lerp(8,1.5,k),-1.0],tempo:0,welle:.8,kiel:gerade(t,lerp(8,1.5,k),-1.0)}});vig(.45)}],
 // 4 Kommando und Kurve
 [L[3],(t,u,k)=>{const g=clamp((t-L[3])/(G(3,1)-L[3]+.1)),d=ss(seg(t,G(3,1)+.12,G(3,2)-.05));kam(t,mix([-.02,1.60,-.74],[.02,1.53,-.82],k),mix([.235,1.10,-1.50],[.225,1.10,-1.52],k),56);bruecke(t,{hebel:lerp(.8,-.8,d),griff:g,ell:[.30,.12,.52],kap:null,see:{tempo:T,insel:{...vorn,p:[lerp(-46,-42,k),0,lerp(14,16+5*d,k)]}}});vig(.5)}],
 [G(3,2),(t,u,k)=>{const s=s_(t),p=IST(s),e=ss(k);kam(t,[p[0]+lerp(21,17,e),lerp(8.5,13,e),p[1]-lerp(7,3,e)],[p[0]-6,.5,p[1]+1.5],50);see(t,{pos:p,kurs:p[2],kiel:kiel(s),welle:1,fn:45,ff:130,insel:ORTK,fels:FELSK});vig(.4)}],
 [G(3,4),(t,u,k)=>{const s=s_(t),p=IST(s),e=ss(k),A=mix([-3,47,-3.4],[-8,45,-3.0],e);kam(t,[A[0]+12,A[1],A[2]],[A[0]+1.5,0,A[2]+.2],48);see(t,{pos:p,kurs:p[2],kiel:kiel(s),welle:1,fn:80,ff:220,insel:ORTK,fels:FELSK});vig(.4);const l=(f,a,b)=>[...Array(40)].map((_,i)=>auf([f(lerp(a,b,i/39))[0],.2,f(lerp(a,b,i/39))[1]]));pfad(l(SOLL,-8,lerp(6,36,ss(clamp(u/.9)))),'#cfe6ff',9);pfad(l(IST,-8,lerp(s+13,37,ss(clamp(u/1.6)))),RO,10,[]);if(u>.45){const q=SOLL(26),w=auf([q[0],.2,q[1]]);schild([w[0]+120,w[1]-40],'GEPLANT','#cfe6ff',44,clamp((u-.45)/.2))}if(t>G(3,5)-.1){const w=auf([IST(34)[0],.2,IST(34)[1]]);schild([w[0]-150,w[1]+80],'GEFAHREN',RO,44,clamp((t-G(3,5)+.1)/.2))}}],
 // 5 Der Fels
 [L[4],(t,u,k)=>{kam(t,mix([-27.6,.62,3.1],[-26.6,.72,2.9],k),mix([-14,1.3,.7],[-14,1.5,.8],k),50,.05);see(t,{pos:[lerp(1.6,-2.4,k),0],tempo:0,welle:1,kiel:gerade(t,lerp(1.6,-2.4,k)),fels:{p:[-22.6,-.15,3.0],s:.8},fn:40,ff:120});vig(.5)}],
 [G(4,2),(t,u,k)=>{const x=lerp(1.6,-.6,k),b=[-13.2+x,1.2,0],f=[-26.4,.3,1.0];kam(t,mix([1.5,9.4,-4.4],[-.5,8.6,-4.0],k),[-19,-.6,.4],52);see(t,{pos:[x,0],welle:1,fels:{p:[-27.6,-.12,1.1],s:1},insel:{p:[-22,0,20.5],r:PI,h:1.4},fn:45,ff:130});vig(.45);const e=eo(clamp((u-.1)/.4)),A=auf(b),Z=auf(mix(b,f,e));mass(A,Z);const m=auf(mix(b,f,.5));schild([m[0]+230,m[1]+10],'UNTER 150 M',RO,56,clamp((u-.35)/.2))}],
 [LSa,(t,u,k)=>{const x=lerp(.0,-.6,k);kam(t,[-.5,8.6,-4.0],[-19,-.6,.4],52);const a=blende(t,LSa,LSb+.02);if(a<1)see(t,{pos:[x-.6,0],welle:1,fels:{p:[-27.6,-.12,1.1],s:1},insel:{p:[-22,0,20.5],r:PI,h:1.4},fn:45,ff:130});LS.zeige(t,a,ls150)},1],
 // 6 Stoss, Riss, Stille
 [L[5],(t,u,k)=>{const x=lerp(7.5,2.6,k);kam(t,mix([-1.6,1.15,9.6],[-1.0,1.0,8.8],k),mix([-1.4,1.0,0],[-.4,.8,0],k),58,.05);see(t,{pos:[x,0],welle:1,riss:0,fels:{p:[.6,-.2,3.1],s:.72},kiel:gerade(t,x)});vig(.5);zeit('21:45')}],
 [G(5,1),(t,u,k)=>{const E_=LEISE-G(5,1),r=clamp((u-.12)/(E_-.25)),q=u>.12?Math.max(.25,Math.exp(-(u-.12)*1.6)):0,fx=lerp(-.4,6.3,clamp(u/(E_-.13)));kam(t,mix([5.8,-.15,13.2],[7.2,-.35,11.6],ss(k)),mix([2.2,-.15,0],[3.7,-.25,0],ss(k)),46,.55*q);see(t,{spalt:1,riss:r,kontakt:r<1?fx:null,fels:{p:[fx+.25,-.42,2.35]},neig:-1.2*q*Math.sin(u*9),k:0},[14*q*vn(t*31),18*q*vn(t*37+9)]);vig(.45);if(r>.5)schild([540,820],'LINKS, UNTER WASSER',RO,46,clamp((r-.5)*5))}],
 [LEISE,(t,u,k)=>{kam(t,mix([.42,1.70,1.35],[.38,1.69,1.25],k),[-.32,1.55,-2],56);bruecke(t,{alarm:13,kap:[-.42,-.62,.05],kopf:[.02,lerp(.12,-.10,ss(k))],arme:K_=>{K_.arm(0,[-.30,1.12,-.10],[-.20,.96,-.40]);K_.arm(1,[.31,1.12,-.10],[.24,.96,-.40])},see:{tempo:T*.6,insel:{...vorn,p:[-26,0,17.5-1.2*k],r:PI-.5}}});vig(.55)}],
 // 7 Dunkel, Wasser
 [L[6],(t,u,k)=>{const d=(G(6,1)-L[6])*.72;kam(t,mix([-20.5,3.6,-17.5],[-19.6,3.5,-17],k),[-2.6,2.6,0],52,u<.12?.4:0);see(t,{licht:fallend(t,L[6],d),welle:.5,glanz:.25,insel:{p:[-4,0,23],r:PI,h:1.5},fn:40,ff:120});vig(.5);strom(t,L[6],d)}],
 [LTa,(t,u,k)=>{const a=blende(t,LTa,LTb,.22);if(a<1){if(t<LTa+.5){kam(t,[-19.6,3.5,-17],[-2.6,2.6,0],52);see(t,{licht:()=>.015,glanz:.25,insel:{p:[-4,0,23],r:PI,h:1.5},fn:40,ff:120})}else maschine(t,.12)}LS.zeige(t,a,lsFlut)},1],
 [LTb,(t,u,k)=>{maschine(t,lerp(.12,.5,k),k)},1],
 // 8 Durchsage
 [L[7],(t,u,k)=>{ganglicht(0,0,1.35);spricht(t,t>G(7,1)-.3?redet(t):0,-2.25,.7);leute(t,LEU);kam(t,mix([.42,1.55,2.55],[.30,1.60,1.75],ss(k)),mix([-.30,1.45,-2],[-.42,1.55,-2.2],ss(k)),56);male(t,gang());vig(.6);zeit('21:54','DURCHSAGE');const p=auf([-.95,1.80,-2.25]);if(t>G(7,1)-.2)ringe(t,p,70,.8)}],
 [G(7,2),(t,u,k)=>{ganglicht(.10,0,1.25);spricht(t,1);leute(t,null);kam(t,mix([.55,1.62,1.75],[.0,1.72,1.15],eio(k)),[-1.05,1.78,.33],50);male(t,gang());ringe(t,auf([-.95,1.80,.35]));vig(.5);funk(t,redet)}],
 [G(7,4),(t,u,k)=>{kam(t,mix([-29,1.2,2.6],[-26.5,1.3,3.2],k),mix([-6,1.7,.2],[-6,1.9,.2],k),40);see(t,{neig:lerp(-2.2,-3.6,k),licht:()=>.03,insel:{p:[24,0,-24],r:-.5,h:1.4},fn:36,ff:120});vig(.5);funk(t,redet)}],
 // 9 Notlicht
 [L[8],(t,u,k)=>{const n=t<L[8]+.10?0:u<.75?(hash(Math.floor(t*17)+3)>.45?1:.08):.92+.08*Math.sin(t*21);ganglicht(0,n,.45*(1-n));spricht(t,0,-2.25,.7);leute(t,LEU.map(p=>[...p.slice(0,4),.42,-.10,p[6]]));kam(t,mix([.10,1.30,2.2],[.04,1.42,1.9],k),mix([.0,1.72,-1.5],[.0,1.66,-1.8],k),60);male(t,gang());vig(.6)}],
 // 10 Vom Lautsprecher durch den Boden zum Wasser
 [L[9],(t,u,k)=>{const s=eio(seg(t,AUFZ,UNTEN)),h=lerp(.55,1.18,seg(t,AUFZ,ENDE));aufzug(t,s,{oben:t=>{const n=.8+.2*(hash(Math.floor(t*13))>.35);ganglicht(0,n,.2);spricht(t,redet(t));leute(t,null);kam(t,[.35,1.62-.5*s,1.55],[-1.05,1.78-.5*s,.33],54)},unten:t=>{kam(t,[1.0,2.35-.55*s,lerp(4.4,3.7,seg(t,UNTEN,ENDE))],[-.95,1.55-.5*s,-.6],62);raum().lauf(t,seg(t,AUFZ,ENDE),h)}});vig(.5);if(s<.5)ringe(t,[540,900-s*3000],210,1-s*2);funk(t,q=>q<G(9,2)-.05&&redet(q))}]]);
function maschine(t,h,k=0){const I=raum();kam(t,mix([1.05,1.75,4.3],[.95,1.62,3.6],k),[-.95,1.05,-.6],62,.12);I.lauf(t,k,h);male(t,I);vig(.55)}
// Fahrgaeste im Gang, von hinten: [x,z,dreh,mass,kopf hoch,kopf dreh]
const LEU=[[-.36,.35,.12,1,.20,.35],[.34,.05,.25,1.04,.18,.40],[-.05,-.95,.20,1.0,.16,.35],[.55,-1.15,.3,1.02,.14,.4]];
// ---- [LS] 290 m Schiff gegen 150 m Abstand: ein Massstab, beides nebeneinander
function ls150(c,t){const{ln,fl,tx,rgba,kr,AM,AH,TL,RT,WE}=LS,z=.575,y=950,x0=430,px=z*1000/290.2,ab=150*px,u=t-LSa,e=eo(seg(u,.25,.8)),f=eo(seg(u,.75,1.35));LS.meer(c,t,y);
 c.save();LS.kam(c,0,0,z,x0,y);LS.schiff(c,t,z,{riss:0});c.restore();
 const fx=x0-ab;fl(c,[[fx-150,y+230],[fx-96,y+60],[fx-70,y-26],[fx-44,y-48],[fx-20,y-8],[fx,y+34],[fx+26,y+230]],'#2a0d0a');ln(c,[[fx-150,y+230],[fx-96,y+60],[fx-70,y-26],[fx-44,y-48],[fx-20,y-8],[fx,y+34],[fx+26,y+230]],RT,6);tx(c,'FELS',fx-30,y-78,50,RT,'center');
 const m=(a,b,yy,q,s,col)=>{if(q<=0)return;const w=lerp(a,b,q);ln(c,[[a,yy],[w,yy]],col,9);ln(c,[[a,yy-26],[a,yy+26]],col,7);ln(c,[[w,yy-26],[w,yy+26]],col,7);if(q>.6)tx(c,s,(a+b)/2,yy-34,72,col,'center')};
 m(x0,x0+z*1000,y-330,e,'SCHIFF 290 M',AM);m(x0,fx,y+165,f,'150 M',RT);
 // dieselbe Strecke am Schiff angelegt: reicht nur bis zur Mitte
 const g=ss(seg(u,1.45,1.9));if(g>0){const a=lerp(fx,x0,g);c.globalAlpha=.9;ln(c,[[a,y+165],[a+ab,y+165]],AH,9);ln(c,[[a,y+139],[a,y+191]],AH,7);ln(c,[[a+ab,y+139],[a+ab,y+191]],AH,7);fl(c,[[a,y-250*g],[a+ab,y-250*g],[a+ab,y+165],[a,y+165]],rgba(RT,.13*g));c.globalAlpha=1}}
// ---- [LS] Laengsschnitt: Wasser laeuft in die hinteren Abteilungen, Fahrt hinein bis zum Maschinenraum
function lsFlut(c,t){const u=seg(t,LTa,LTb),e=ss(clamp((u-.15)/.85)),z=lerp(1.0,3.1,e),cx=lerp(504,690,e),cy=lerp(-90,50,e),sy=lerp(900,860,e);LS.meer(c,t,sy-cy*z);c.save();LS.kam(c,cx,cy,z,540,sy);LS.schiff(c,t,z,{an:()=>.12,flut:lerp(.05,.85,u),sicht:LS.sichtf(cx,cy,z,540,sy)});c.restore();const a=1-seg(u,.55,.75);if(a>0){c.globalAlpha=a;LS.tx(c,'WASSER IM RUMPF',540,430,64,LS.TL,'center');c.globalAlpha=1}}
