// Folge 06: Zwei rufen noch (14.01., 6 Uhr, bis 15.01.). Alle Zeitpunkte aus L, GR, UT, ENDE. Bausteine ../serie.js, Orte ./ort.js.
import*as K from'../serie.js';import*as O from'./ort.js';
const{T3,G,wort,W,H,X,v3,PI,GO,RO,BL,GRAD,mix,kam,auf,vig,ganglicht,gang,spricht,leute,ringe,zeit,schild,male,LS,blende,folge,add,box,cyl,col,bas,Rueck,Griffhand}=K;
const{NACHT,MORGEN,TAG,ABEND,himmel,wrack,boote,nurBoote,amRumpf,kabine,kabinenbild,kippe,gp,paar2,lampen,wehren,greif,tuer,haltbild,haende,kai,KAI,quer,FG,Hand,LM,noise,puff,S}=O;
const AUF=wort(8,4)[2]-.45,LEISE=Math.max(AUF+.03,L[9]-.62),LSa=G(2,3)-.10,LSb=L[3];
const TK=G(8,2),TQ=(LEISE-TK)/3;                                       // drei Tueren, je drei Schlaege (auch in ton.py)
var pf,kp,h1;
// leise Schallringe, ruhiger als am Lautsprecher
const rufe=(t,p,r,a=1,c='#fff0c0')=>{for(let i=0;i<3;i++){const q=(t*.9+i/3)%1;X.globalAlpha=.65*(1-q)*a;X.strokeStyle=c;X.lineWidth=3+7*(1-q);X.beginPath();X.arc(p[0],p[1],r*(.35+q*1.5),0,TAU);X.stroke()}X.globalAlpha=1};
const VW={kurs:PI-.42,insel:null};                                                    // Decks zeigen zur Kamera (Blick von der Insel aufs Meer)
folge([
 // 1 Die Boote fahren weg, im Wrack ruft jemand
 [0,(t,u,k)=>{himmel(NACHT,MORGEN,.38);kam(t,mix([-19.5,2.0,10.8],[-19.9,2.3,11.6],k),mix([-7,1.3,.4],[-7.4,1.4,.4],k),56);boote(t,[[lerp(-13.6,-16.9,k),lerp(5.3,7.3,k),.55,1.05],[lerp(-9.0,-11.6,k),lerp(5.6,6.8,k),.42,1.0],[lerp(-4.6,-6.6,k),lerp(5.2,6.0,k),.36,1.0]]);wrack(t,{fn:30,ff:110,insel:{p:[6,0,-30],r:0,h:1.2}});vig(.5);zeit('06:00','14. JANUAR 2012')}],
 [G(0,1),(t,u,k)=>{himmel(NACHT,MORGEN,.38);nurBoote();const e=ss(k);kam(t,mix([4.6,5.4,7.6],[3.2,4.3,4.2],e),mix([1.8,1.7,-1.2],[1.8,1.9,-1.3],e),46);wrack(t,{insel:{p:[0,0,-27],r:0,h:1.3},fn:22,ff:90});vig(.6);const p=auf(amRumpf(1.8,2.30,1.86).toArray());rufe(t,p,lerp(70,150,e),clamp(u/.25))}],
 // 2 Samstagmorgen im Hafen, die Boote sind leer
 [L[1],(t,u,k)=>{himmel(NACHT,MORGEN,.9);kam(t,mix([.30,1.12,15.8],[-.10,1.30,15.2],k),mix([.05,1.15,4],[-.05,1.25,4],k),56);boote(t,[[lerp(2.6,.6,k),8.6,.1,.95,0]]);kai(t,{kai:[0,0,12],see:{...VW,pos:[-2,-9]}});nurBoote();vig(.4);zeit('06:17','14. JANUAR 2012')}],
 [G(1,2),(t,u,k)=>{himmel(NACHT,MORGEN,.95);kam(t,mix([-2.6,1.5,12.2],[-1.7,1.35,11.6],k),mix([-.3,.35,8.2],[.3,.45,7.8],k),50);boote(t,[[-.9,9.3,.12,1.5,0],[1.0,8.1,-.08,1.5,0],[2.9,7.0,.16,1.5,0]],0);wrack(t,{...VW,pos:[5,-9],fn:26,ff:90});nurBoote();vig(.4);schild([540,560],'EVAKUIERUNG BEENDET','#cfe6ff',54,clamp((t-G(1,3))/.2))}],
 // 3 Flug am liegenden Schiff entlang, dann der Querschnitt mit den beiden
 [L[2],(t,u,k)=>{himmel(NACHT,MORGEN,1);const e=eio(k);kam(t,mix([23,5.2,11.5],[9,5.6,15],e),mix([7.5,1.0,.8],[-2.0,1.2,.6],e),52);wrack(t,{kurs:PI});vig(.4)}],
 [LSa,(t,u,k)=>{const a=blende(t,LSa,LSb+.02);if(a<1){himmel(NACHT,MORGEN,1);kam(t,[9,5.6,15],[-2,1.2,.6],52);wrack(t,{kurs:PI})}LS.zeige(t,a,lsZwei)},1],
 // 4 Schlaf, Schraeglage, der Gang als Rutsche
 [L[3],(t,u,k)=>{const n=lerp(2,13,ss(k));kabinenbild(t,{neig:n,schlaf:1,warm:.55,blau:.9,loch:0,koffer:lerp(0,.12,ss(clamp(k*2-1)))});kam(t,mix([-.35,.55,3.5],[-.10,.45,3.1],k),mix([.25,-.35,-.6],[.45,-.45,-.7],k),54);male(t,kabine());vig(.55)}],
 [G(3,3),(t,u,k)=>{const n=lerp(15,34,ss(k));kabinenbild(t,{neig:n,warm:.0,blau:1.15,loch:0,koffer:ei(clamp(k*1.15))});kam(t,mix([-.10,.25,3.3],[.05,.05,3.0],k),mix([.05,-.35,-.5],[.0,-.45,-.5],k),58,k>.8?.2:0);male(t,kabine());vig(.55);K.feld('NEIGUNG',Math.round(n)+'°',60,300)}],
 [G(3,6),(t,u,k)=>{const n=lerp(33,38,k),g=rutsch(t,n,k);kam(t,mix([.62,1.75,2.75],[.55,1.62,2.5],k),mix([-.22,1.0,-.9],[-.12,.9,-.9],k),60);male(t,g);vig(.55)}],
 // 5 Warten in der dunklen Kabine
 [L[4],(t,u,k)=>{kabinenbild(t,{neig:65,paar:1,vorrat:1,strahl:.42,weg:.12,blau:.95});kam(t,mix([.75,-.35,3.5],[.55,-.62,2.9],ss(k)),mix([.20,-.75,0],[.22,-.95,0],k),54);male(t,kabine());vig(.6)}],
 [G(4,2),(t,u,k)=>{kabinenbild(t,{neig:65,paar:1,vorrat:1,strahl:.55,weg:.16,blau:1.2});kam(t,mix([1.35,-.62,2.45],[1.22,-.78,2.1],k),mix([.92,-1.30,.6],[.96,-1.32,.6],k),40);male(t,kabine());vig(.5)}],
 // 6 Rufen, pfeifen, niemand im Gang
 [L[5],(t,u,k)=>{const h=t<G(5,1)?1:lerp(1,.35,k);kabinenbild(t,{neig:65,paar:1,strahl:.5,weg:.22,blau:1.1,rufen:h,arme:(f,i,q)=>{f.arm(0,[-.33,1.26,-.16],[-.13,1.50,-.24]);f.arm(1,[.33,1.26,-.16],[.13,1.50,-.24])}});kam(t,mix([1.05,-.55,2.35],[.95,-.60,2.05],k),mix([.10,-.88,0],[.12,-.90,0],k),46);male(t,kabine());vig(.55);const p=auf([.30,-.86,.1]);rufe(t*1.3,p,230,h*.9)}],
 [G(5,2),(t,u,k)=>{pfeife(t,ss(seg(u,.10,.62)));kam(t,mix([.10,.16,1.65],[.05,.30,1.55],k),mix([0,.12,-.1],[0,.27,-.1],k),46);male(t,PF());vig(.5);if(u>.62)rufe(t*1.6,auf(PF().w.position.toArray()),300,1,'#ffe07a')}],
 [G(5,4),(t,u,k)=>{const g=kippe(65);still_();ganglicht(0,0,1.5);spricht(t,0,-2.25,.7);leute(t,null);kam(t,mix([-.05,1.35,2.5],[-.10,1.30,1.7],k),[.05,1.05,-3],60);male(t,g);vig(.65);const p=auf(gp(-1.0,1.0,-3.0).toArray());rufe(t,p,150,1-.8*k)}],
 // 7 Der Lichtstrahl ist die einzige Uhr
 [L[6],(t,u,k)=>{const e=clamp(k);kabinenbild(t,{neig:65,paar:1,vorrat:1,strahl:1,weg:lerp(.15,.62,e),blau:.8,abend:.2*e});kam(t,mix([.35,-.10,3.55],[.50,-.15,3.25],k),mix([.25,-.35,0],[.30,-.40,0],k),62);male(t,kabine());vig(.5)}],
 [G(6,3),(t,u,k)=>{kabinenbild(t,{neig:65,paar:1,strahl:1,weg:lerp(.62,.74,k),blau:.8,abend:.35});kam(t,mix([.55,-.35,1.75],[.35,.05,1.45],ss(k)),mix([-.35,1.15,.1],[-.50,1.45,.1],ss(k)),52);male(t,kabine());vig(.45)}],
 // 8 Es wird zum zweiten Mal dunkel
 [L[7],(t,u,k)=>{const d=ss(seg(t,L[7]+.15,Math.max(L[7]+.9,G(7,1)+.55)));kabinenbild(t,{neig:65,paar:1,vorrat:1,strahl:1-d,weg:lerp(.78,.95,k),blau:lerp(.8,.42,d),abend:lerp(.6,1,k)});kam(t,mix([.50,-.40,3.2],[.45,-.55,2.9],k),mix([.25,-.65,0],[.22,-.80,0],k),56);male(t,kabine());vig(.65)}],
 // 9 Tuer fuer Tuer
 [L[8],(t,u,k)=>{const g=kippe(65);still_();ganglicht(0,0,.55);spricht(t,0,-2.25,.7);leute(t,null);const w=i=>.03*Math.abs(Math.sin(t*4.2+i));lampen(t,[[-.34,-.24+w(0),lerp(.35,-.75,k),.10,.10,.45*Math.sin(t*1.3),1],[-.10,-.14+w(1),lerp(-1.0,-2.2,k),-.12,.04,-.40*Math.sin(t*1.1+1),1]]);kam(t,mix([-.10,1.45,2.7],[-.08,1.40,2.2],k),mix([-.05,.95,-1.6],[-.05,.95,-2.2],k),60);male(t,g);vig(.55)}],
 [TK,(t,u,k)=>{const q=(t-TK)/TQ,i=Math.min(2,Math.floor(q)),f=q-i,x=1.7*(i+(f<.30&&i?ss(f/.30)-1:0));klopf(t,x,.30,[.42,.60,.78].map(a=>f-a),f<.30?1:0);kam(t,[x+.10,.16,2.05],[x+.10,.02,0],50,0,.40);male(t,tuer());vig(.5)}],
 [LEISE,(t,u,k)=>{horcht(t,ss(clamp(u/.5)));vig(.6)}],
 // 10 Antwort hinter der Tuer
 [L[9],(t,u,k)=>{horcht(t,1,k);vig(.6)},1],
 [G(9,1),(t,u,k)=>{klopf(t,3.4,.0,null,1.4);kam(t,mix([3.95,.15,2.0],[3.70,.12,1.55],ss(k)),[3.42,.06,0],50,0,.40);male(t,tuer());vig(.5);rufe(t*1.2,auf([3.40,.10,.05]),250,clamp(u/.2))}],
 // 11 Zwei Haende im Licht, dann der Kai
 [L[10],(t,u,k)=>{haltbild(t,{licht:ss(clamp(u/1.1)),fest:.85+.15*ss(clamp(u/.8))});kam(t,mix([.06,.70,1.12],[.0,.62,1.0],k),[.02,.0,.02],42);male(t,haende());vig(.5)}],
 [G(10,2),(t,u,k)=>{himmel(NACHT,MORGEN,.10);am_kai(t,k);kam(t,mix([.35,1.02,14.6],[.15,1.00,14.3],k),mix([-.18,.52,12],[-.36,.56,12],k),46);kai(t,{fischer:0,kai:[0,0,12],see:{...VW,pos:[-4,-10]}});KP().visible=false;vig(.45);zeit('NACHT','15. JANUAR 2012')}],
 // 12 Ruhiges Meer, nichts sonst
 [L[11],(t,u,k)=>{himmel(NACHT,MORGEN,lerp(.62,.95,ss(k)));nurBoote();kam(t,mix([0,1.5,14],[0,1.75,14],ss(k)),[0,1.62,-20],50);K.see(t,{ohne:1,glanz:1.4,fn:40,ff:130});vig(.35)}]],.9);
// ---- Gang: beide halten sich am Handlauf der hohen Seite, die Fuesse rutschen weg
function rutsch(t,n,k,nah,z=0){const g=kippe(n);still_();ganglicht(0,.75+.25*(hash(Math.floor(t*11))>.25),.75);spricht(t,0,-2.25,.7);leute(t,null);const P=paar2();P.forEach((f,i)=>{f.visible=!nah;const r=gp(-1.0,.98,i?-1.25:-.05),e=ss(clamp(k*1.5-.2*i));const fu=gp(lerp(-.45,.62,e),.0,i?-1.15:.05);f.position.copy(fu);const d=r.clone().sub(fu),a=Math.atan2(-(d.x+.16),1.35);f.rotation.set(0,0,clamp(a,-.2,1.0)*(.8+.2*e)+.02*Math.sin(t*5+i));f.o.rotation.set(0,0,0);f.kopf.rotation.set(-.1,.45,-.1);f.kopf.rotation.x=-.1+.25*e;greif(f,0,r);greif(f,1,r.clone().add(v3(.03,.02,-.20)),[.0,-.14,-.12])});
 const h=H1();h.visible=!!nah;if(nah){h.position.copy(gp(-1.03,.98,.28-.10*z));h.rotation.set(0,PI/2,0);h.rotateX(-.35);h.zu(.96+.04*Math.sin(t*9));h.arm([.05-.05*z,-.10,.62])}return g}
function H1(){if(!h1){h1=Griffhand({aermel:LM(K.bild(32,32,(x,w,h)=>{x.fillStyle='#5c7fa8';x.fillRect(0,0,w,h);noise(x,w,.2,4)}))});h1.st.forEach(q=>q.visible=false);h1.scale.setScalar(1.25);FG.add(h1);h1.visible=false}return h1}
function still_(){paar2().forEach(f=>f.visible=false);H1().visible=false;lampen(0,[])}
// ---- Trillerpfeife an der Weste: Hand hebt sie zum oberen Bildrand
function PF(){if(pf)return pf;const s=pf=new T3.Scene();s.background=new T3.Color('#05070c');s.add(new T3.HemisphereLight('#9fb6e0','#2a2018',.75));const l=new T3.PointLight('#ffe4b0',5,4,1.2);l.position.set(.9,1.0,1.1);s.add(l);const OR=LM(K.bild(64,64,(x,w,h)=>{x.fillStyle='#ee6a1e';x.fillRect(0,0,w,h);noise(x,w,.16,4);x.fillStyle='rgba(90,30,0,.35)';for(let i=0;i<4;i++)x.fillRect(0,i*16,w,1.5)},2,2));add(s,cyl(.62,.56,1.6,20),OR,[0,-.42,-.62],[0,0,0],[1,1,.62]);for(const k of[-1,1]){add(s,box(.20,.95,.12),OR,[k*.24,.10,-.26],[-.08,0,k*.16]);add(s,box(.205,.10,.125),bas('#dfe4d2'),[k*.225,-.02,-.245],[-.08,0,k*.16])}add(s,cyl(.625,.61,.10,20),bas('#dfe4d2'),[0,-.62,-.62],[0,0,0],[1,1,.63]);add(s,box(.95,.07,.05),col('#20242c'),[0,-.42,-.22]);add(s,box(.16,.12,.07),col('#11141a'),[0,-.42,-.20]);
 {const N=LM(K.bild(32,32,(x,a,b)=>{x.fillStyle='#d8a884';x.fillRect(0,0,a,b);noise(x,a,.10,4)}));add(s,cyl(.15,.18,.5,12),N,[0,.50,-.55]);add(s,new T3.SphereGeometry(.30,14,10),N,[0,.90,-.42],[0,0,0],[.86,1.05,.95])}
 const w=s.w=new T3.Group();s.add(w);const GE=col('#ffd21f',{emissive:'#6a4a00',emissiveIntensity:.5});add(w,cyl(.062,.062,.085,14),GE,[.0,0,0],[PI/2,0,0]);add(w,box(.13,.045,.075),GE,[-.075,.040,0]);add(w,box(.03,.02,.08),col('#3a2a00'),[-.045,.064,0]);add(w,cyl(.022,.022,.088,8),col('#a87a00'),[0,0,0],[PI/2,0,0]);add(w,new T3.TorusGeometry(.022,.006,5,10),col('#c7ccd2'),[.078,-.02,0]);
 const SK=LM(K.bild(32,32,(x,a,b)=>{x.fillStyle='#d8a884';x.fillRect(0,0,a,b);noise(x,a,.10,4)})),h=s.h=Hand(SK,1);h.scale.setScalar(.72);s.add(h);s.ae=add(s,cyl(.062,.10,1,9),LM(K.bild(32,32,(x,a,b)=>{x.fillStyle='#5c7fa8';x.fillRect(0,0,a,b);noise(x,a,.2,4)})));s.sn=[...Array(10)].map(()=>add(s,cyl(.008,.008,1,5),col('#e8ecf0')));return s}
function roehre(q,a,b){const d=v3().subVectors(b,a);q.position.copy(a).addScaledVector(d,.5);q.scale.set(1,Math.max(.001,d.length()),1);q.quaternion.setFromUnitVectors(v3(0,1,0),d.normalize())}
function pfeife(t,e){const s=PF(),bl=e>.98?.006*Math.sin(t*70):0,p=v3(lerp(.03,-.02,e)+bl,lerp(-.12,.70,e),lerp(.02,-.02,e));s.w.position.copy(p);s.w.rotation.set(0,lerp(-.5,-.95,e),lerp(-.3,.05,e));
 // Hand von rechts unten: Daumen und Finger fassen das Gehaeuse
 const h=s.h,d=v3(-.80,.52,-.10).normalize(),z=v3(-.15,-.35,-.92),x=v3().crossVectors(d.clone().negate(),z).normalize(),zz=v3().crossVectors(x,d.clone().negate()).normalize();h.quaternion.setFromRotationMatrix(new T3.Matrix4().makeBasis(x,d.clone().negate(),zz));h.position.copy(p).addScaledVector(d,-.205).addScaledVector(zz,-.062);h.f.forEach(([a,b,c],i)=>{a.rotation.x=-.45-.05*i;b.rotation.x=-1.15-.1*i;c.rotation.x=-.75;a.rotation.z=(i-1.5)*.03});h.t[0].rotation.set(-1.05,0,-.55);h.t[1].rotation.x=-.55;roehre(s.ae,h.position.clone().addScaledVector(d,.03),h.position.clone().addScaledVector(d,-.95).add(v3(.1,-.25,.1)));
 const a=p.clone().add(v3(.06,-.03,0)),b=v3(.20,.02,-.16);let l=a;s.sn.forEach((q,i)=>{const f=(i+1)/10,m=v3().lerpVectors(a,b,f).add(v3(.05*Math.sin(PI*f),-.16*Math.sin(PI*f)*(1.1-.6*e),.03));roehre(q,l,m);l=m})}
// ---- Faust an der Tuer: K_ = Zeit seit jedem Schlag (in Anteilen einer Tuer), weg = Faust zurueck
function klopf(t,x,dx,K_,weg){const s=tuer();let c=0,b=0;if(K_)K_.forEach(a=>{const w=a*TQ;c=Math.max(c,Math.exp(-Math.pow(w/.055,2)));if(w>=0)b=Math.max(b,Math.exp(-w*9))});s.T.forEach((h,i)=>h.position.x=i*1.7-.47+(K_?.0035*b*Math.sin(t*160):0));
 const d=v3(-.62,.30,-.62).normalize(),zz=v3(-.15,-.95,-.25),X_=v3().crossVectors(d.clone().negate(),zz).normalize(),Z_=v3().crossVectors(X_,d.clone().negate()).normalize();s.A.visible=weg<1.2;s.A.quaternion.setFromRotationMatrix(new T3.Matrix4().makeBasis(X_,d.clone().negate(),Z_));s.A.position.set(x+.20+.13*(1-c)+.10*weg,-.02-.06*(1-c),.20+.15*(1-c)+.10*weg);
 s.li.position.set(x+.35,.75,1.15);s.li.intensity=4.6+.4*Math.sin(t*2.1);s.ke.set(v3(x+1.05,1.05,1.7),v3(x+.03,.06,.02),.52,.16);s.fk.position.set(x+.03,.08,.10);s.fk.scale.set(1.25,1.25,1);s.fk.material.opacity=.30;s.sp.forEach((q,i)=>{q.visible=b>.05;q.position.set(x+.08+(i-1)*.05*(2-b),.05+.03*i,.10);q.scale.setScalar(.10+.14*(1-b));q.material.opacity=.45*b})}
// ---- Feuerwehrmann von hinten: Kopf hebt sich, Lampe schwenkt zur Tuer
function horcht(t,e,z=0){const g=kippe(65);still_();ganglicht(0,0,.55);spricht(t,0,-2.25,.7);leute(t,null);lampen(t,[[-.36,-.24,.30,-.10,lerp(-.50,.10,e),lerp(.15,-.95,e),1,null,1.9]]);kam(t,mix([-.62,1.55,2.05],[-.72,1.52,1.65],z),mix([-.10,1.22,-.4],[.05,1.10,-.4],z),50);male(t,g)}
// ---- Am Kai: zwei in Decken, Hand in Hand, von hinten; ein Feuerwehrmann daneben
function KP(){if(kp)return kp;const g=kp=new T3.Group();KAI.add(g);const D=c=>LM(K.bild(64,64,(x,w,h)=>{x.fillStyle=c;x.fillRect(0,0,w,h);noise(x,w,.22,4);x.strokeStyle='rgba(255,255,255,.28)';x.lineWidth=1.5;for(let i=0;i<9;i++){x.beginPath();x.moveTo(hash(i)*w,0);x.lineTo(hash(i+5)*w,h);x.stroke()}},1,1),{emissive:'#2a2210'});
 g.p=[['#d8b45a','#14100e',0],['#cfd4da','#17100e',.75]].map(([c,h,l])=>{const f=Rueck({jacke:c,hose:'#2c3444',haar:h,lang:l});add(f.o,cyl(.225,.300,.72,10),D(c),[0,1.08,0],[0,0,0],[1,1,.72]);add(f.o,new T3.SphereGeometry(.228,10,6),D(c),[0,1.42,0],[0,0,0],[1.08,.42,.74]);g.add(f);return f});g.w=O.wehr();g.add(g.w);return g}
function am_kai(t,k){const g=KP();g.visible=true;const r=.62,x=lerp(.10,-.34,k);g.p.concat(g.w).forEach((f,i)=>{f.scale.setScalar(.36);const dx=[0,.20,.46][i];f.position.set(x+dx*Math.cos(.45),.13+.006*Math.abs(Math.sin(t*4.6+i)),.62+dx*.42-.22*k);f.rotation.y=r;f.o.rotation.z=.025*Math.sin(t*4.6+i*.6);f.kopf.rotation.set(-.12,[-.35,.30,.35][i],0);const q=Math.sin(t*4.6+i*.5)*.20;f.children.filter(c=>c!==f.o).forEach((c,j)=>{c.rotation.x=(j<2?1:-1)*q})});g.updateMatrixWorld(true);
 const a=g.p[0].o.localToWorld(v3(.225,1.37,0)),b=g.p[1].o.localToWorld(v3(-.225,1.37,0)),m=a.add(b).multiplyScalar(.5);m.y-=.17;greif(g.p[0],1,m,[.05,-.03,.05]);greif(g.p[1],0,m,[-.05,-.03,.05])}
// ---- [LS] Querschnitt: 65 Grad, zwei Lichtpunkte tief im dunklen Rumpf
function lsZwei(c,t){const u=t-LSa,e=eio(seg(u,.85,1.75)),{ln,tx,rgba,AM,AH,TL}=LS,z=lerp(8.4,40,e),co=Math.cos(65*GRAD),si=Math.sin(65*GRAD),P=[15.4,17.5],q0=[P[0]*co+P[1]*si,-P[0]*si+P[1]*co-4.3],o={z,x:540,y:lerp(960,900,e),cx:lerp(12,q0[0],e),cy:lerp(-4,q0[1],e)};const{p}=quer(c,t,65,o),m=p(...P),g=.5+.5*Math.sin(t*5);
 // Kabine
 const q=[[12.6,16],[18,16],[18,19.2],[12.6,19.2]].map(k=>p(...k));ln(c,q,rgba(AH,.35+.6*e),3+5*e,1);const G_=c.createRadialGradient(m[0],m[1],0,m[0],m[1],60+190*e);G_.addColorStop(0,rgba(AM,.55+.2*g));G_.addColorStop(1,rgba(AM,0));c.fillStyle=G_;c.fillRect(m[0]-260,m[1]-260,520,520);
 const h=lerp(15,78,e);for(const k of[-1,1]){const x=m[0]+k*h*.30,y=m[1]+h*.30;c.fillStyle=AH;c.beginPath();c.arc(x,y-h*.72,h*.17,0,TAU);c.fill();c.beginPath();c.roundRect(x-h*.20,y-h*.52,h*.40,h*.58,h*.14);c.fill()}
 const a=clamp((u-.35)/.3)*(1-e);c.globalAlpha=a;tx(c,'65° NEIGUNG',540,430,70,TL,'center');c.globalAlpha=clamp((e-.75)*4);tx(c,'NOCH ZWEI AN BORD',540,430,78,AH,'center');c.globalAlpha=1}
