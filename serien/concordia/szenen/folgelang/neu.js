// Neue Szenen des Langvideos. Bausteine aus ../serie.js (ueber quer.js), ../folge04/bau.js und ../folge02/extra.js. Zeit t = Zeit des Langvideos, k = 0..1 im Abschnitt
import*as K from'../serie.js';import*as B from'../folge04/bau.js';import{tex,noise,L as LM}from'../../../../studio/stile/ps2.js';
const{T3,X,v3,PI,GO,RO,BL,GRAD,add,box,cyl,col,bas,bild,mix,kam,auf,vig,see,gang,ganglicht,leute,spricht,ringe,male,pfad}=K,{S,RG,kamG,schein,stoff,Person}=B;
const redet=t=>UT.some(u=>t>=u[0]&&t<u[2]-.12)?1:0,JA=t=>k=>(k%2?.5:.14)*(.95+.05*Math.sin(t*6+k));
const LA={insel:{p:[3,0,-23],r:0,h:1.45},fn:45,ff:130,glanz:.55};
// Boote mit Licht
const BO=[0,1,2,3].map(()=>B.boot(1));BO.forEach((b,i)=>B.insassen(b,[17,14,18,12][i],i*5));
// Boot, das schraeg an der hohen Seite haengt (Gruppe am Schiff)
const HB=B.Rettungsboot();RG.add(HB);const SE=[-1,1].map(()=>add(RG,cyl(.012,.012,1,5),col('#dfe5ec'))),seil=(m,a,b)=>{const d=b.clone().sub(a);m.position.copy(a).addScaledVector(d,.5);m.scale.set(1,d.length(),1);m.quaternion.setFromUnitVectors(v3(0,1,0),d.normalize())};
const hoch=a=>{HB.visible=a;SE.forEach(s=>s.visible=a)};hoch(false);
// Gang mit stummem oder sprechendem Lautsprecher
const lautsprecher=(t,n,a,p,l,f)=>{ganglicht(0,n,.55);spricht(t,a);leute(t,null);kam(t,p,l,f);male(t,gang())};
// ---- Kindergarten: helle Hausfront, zwei Ordensschwestern oeffnen die Tuer
let KG;const garten=()=>{if(KG)return KG;const s=KG=new T3.Scene();s.background=new T3.Color('#0a1430');s.fog=new T3.Fog('#0a1430',9,24);s.add(new T3.HemisphereLight('#8a9ccc','#3a2c24',.85));const l=s.l=new T3.PointLight('#ffc070',0,9,1);l.position.set(.2,1.6,-.5);s.add(l);const w=new T3.PointLight('#ffb860',3.6,6,1.2);w.position.set(-1.9,2.7,1.2);s.add(w);
 const PU=LM(bild(128,128,(x,a,b)=>{x.fillStyle='#d9a86a';x.fillRect(0,0,a,b);noise(x,a,.2,4);for(let i=0;i<14;i++){x.fillStyle='rgba(120,70,30,.16)';x.fillRect(hash(i)*a,hash(i+4)*b,3+hash(i)*16,2)}},.4,.4)),sh=new T3.Shape();sh.moveTo(-6,0);sh.lineTo(6,0);sh.lineTo(6,4);sh.lineTo(-6,4);sh.closePath();const loch=(a,b,c,d)=>{const h=new T3.Path();h.moveTo(a,b);h.lineTo(a,d);h.lineTo(c,d);h.lineTo(c,b);h.closePath();sh.holes.push(h)};loch(-.62,0,.62,2.25);loch(-3.3,1.0,-1.5,2.2);loch(1.5,1.0,3.3,2.2);add(s,new T3.ShapeGeometry(sh),PU,[0,.2,0]);
 add(s,new T3.PlaneGeometry(24,14),LM(bild(64,64,(x,a,b)=>{x.fillStyle='#7a6a5c';x.fillRect(0,0,a,b);noise(x,a,.25,3);x.strokeStyle='rgba(30,20,14,.5)';x.strokeRect(0,0,a,b)},16,9)),[0,0,5],[-PI/2,0,0]);add(s,box(2.2,.2,1.1),col('#b09674'),[0,.1,.5]);
 add(s,box(12.4,.16,.7),col('#a8503a'),[0,4.25,.2],[.35,0,0]);
 // Raum dahinter: warm, Bilder an der Wand, kleine Stuehle, gestapelte Decken
 s.r=add(s,new T3.PlaneGeometry(9,4),new T3.MeshBasicMaterial({map:bild(256,112,(x,a,b)=>{const g=x.createLinearGradient(0,0,0,b);g.addColorStop(0,'#ffdf9a');g.addColorStop(1,'#d98a40');x.fillStyle=g;x.fillRect(0,0,a,b);const bl=[['#4a90c0','#f2d048'],['#e2604a','#fff4dc'],['#5aa060','#ffe07a'],['#8a6ac0','#ffd0b0'],['#e09a30','#fff']];for(let i=0;i<20;i++){const q=8+i*23,c=bl[i%5],y=24+7*(i%2);x.fillStyle='#fff8e6';x.fillRect(q,y,17,20);x.fillStyle=c[0];x.fillRect(q+2,y+11,13,7);x.fillStyle=c[1];x.beginPath();x.arc(q+8.5,y+7,4,0,TAU);x.fill()}},1,1,0)}),[0,2.0,-2.2]);
 add(s,new T3.PlaneGeometry(9,3),col('#b87a44'),[0,.21,-1.2],[-PI/2,0,0]);for(let i=0;i<3;i++){const c=['#e2604a','#4a90c0','#5aa060'][i],g=new T3.Group();g.position.set([-.9,.95,-2.5][i],.2,-1.5);g.rotation.y=.5-i*.5;s.add(g);add(g,box(.34,.05,.34),bas(c),[0,.34,0]);add(g,box(.34,.34,.05),bas(c),[0,.52,-.15]);for(const a of[-1,1])for(const b of[-1,1])add(g,box(.04,.34,.04),col('#e8d2a8'),[a*.14,.17,b*.14])}
 for(let j=0;j<2;j++)for(let i=0;i<4;i++)add(s,box(.62,.11,.42),col(['#8a7a62','#e9e6dc','#5f7488','#a85a48'][(i+j)%4]),[(j?2.6:.25)+.03*hash(i),.27+i*.115,-1.7]);
 // Fenster: Kreuz und bunte Papierblumen, Laeden
 for(const q of[-2.4,2.4]){add(s,box(1.9,.08,.12),col('#f3ead2'),[q,1.16,.04]);add(s,box(1.9,.08,.10),col('#f3ead2'),[q,2.44,.04]);for(const x of[-.92,0,.92])add(s,box(.07,1.25,.08),col('#f3ead2'),[q+x,1.8,.03]);for(let i=0;i<4;i++){const c=bas(['#e2604a','#f2d048','#4a90c0','#5aa060'][i]);for(let j=0;j<5;j++)add(s,new T3.CircleGeometry(.055,8),c,[q-.66+i*.44+.075*Math.cos(j*1.257),1.62+.22*(i%2)+.075*Math.sin(j*1.257),.05]);add(s,new T3.CircleGeometry(.045,8),bas('#fff4d8'),[q-.66+i*.44,1.62+.22*(i%2),.056])}for(const k of[-1,1])add(s,box(.44,1.34,.06),col('#2f6a54'),[q+k*1.18,1.8,.05])}
 for(const q of[-1,1])add(s,box(.12,2.36,.16),col('#f3ead2'),[q*.68,1.36,.03]);add(s,box(1.5,.14,.16),col('#f3ead2'),[0,2.52,.03]);
 // Wimpel ueber der Tuer
 for(let i=0;i<15;i++){const u=i/14,x=lerp(-3.4,3.4,u),g=new T3.Shape();g.moveTo(-.13,0);g.lineTo(.13,0);g.lineTo(0,-.27);g.closePath();add(s,new T3.ShapeGeometry(g),bas(['#e2604a','#f2d048','#4a90c0','#5aa060','#fff4d8'][i%5],{side:2}),[x,3.12-.34*Math.sin(PI*u),.12])}
 s.T=[-1,1].map(q=>{const g=new T3.Group();g.position.set(q*.62,.2,-.02);s.add(g);add(g,box(.61,2.24,.05),stoff('#3f7f8f',.2),[-q*.305,1.12,0]);add(g,box(.40,.62,.06),bas('#ffdf9a'),[-q*.305,1.62,0]);add(g,new T3.SphereGeometry(.04,7,6),col('#d8b060'),[-q*.54,1.02,.05]);return g});
 const nonne=()=>{const p=Person({jacke:'#20242e',hose:'#20242e',haar:'#20242e'});add(p,cyl(.20,.33,1.05,10),col('#20242e'),[0,.55,0],[0,0,0],[1,1,.8]);const m=col('#1a1e28',{side:2});add(p.kopf,new T3.SphereGeometry(.135,12,8),m,[0,.11,.022],[0,0,0],[.98,1.14,1]);add(p.kopf,new T3.CylinderGeometry(.13,.21,.36,12,1,true),m,[0,-.06,.03]);add(p.kopf,new T3.TorusGeometry(.128,.016,5,18),col('#f4f1e6'),[0,.11,-.045],[.1,0,0],[.98,1.14,1]);s.add(p);return p};s.N=[nonne(),nonne()];
 s.G=[['#4a5c72',-.35,3.3,0],['#7a4a44',.45,3.9,1],['#5a6a4a',1.1,3.2,.5]].map(([c,x,z,l],i)=>{const p=Person({jacke:c,haar:['#3a2a1c','#6a4a2a','#8a8078'][i],lang:l});p.u=[x,z];s.add(p);return p});s.st=schein(s,'#ffc878',4.2,0);s.st.position.set(0,1.5,.12);return s};
const gehen=(P,p)=>{for(const i of[0,1]){const a=p+i*PI;P.bein(i,[(i?1:-1)*.10,Math.max(0,.13*Math.cos(a)),-.26*Math.sin(a)])}P.arm(0,[-.27,1.10,.03+.08*Math.sin(p)],[-.25,.87,-.06+.2*Math.sin(p)]);P.arm(1,[.27,1.10,.03-.08*Math.sin(p)],[.25,.87,-.06-.2*Math.sin(p)])};
const treib=t=>({neig:-1.5+3*Math.sin(t*.5),licht:JA(t),glanz:.5,fn:40,ff:130});
K.folge([
 // 0 Der stumme Lautsprecher im leeren Gang
 [0,(t,u,k)=>{lautsprecher(t,.70+.25*(hash(Math.floor(t*12))>.3),0,mix([.42,1.55,2.5],[-.10,1.74,1.18],ss(k)),mix([-.75,1.66,-.4],[-1.05,1.79,.33],ss(k)),50);vig(.6)}],
 // 1 Ohne Antrieb: das dunkle Schiff schiebt sich quer durchs Bild
 [1,(t,u,k)=>{B.leer();const x=lerp(3.5,-1.5,k),z=lerp(1.5,-2.5,k);kam(t,mix([-23,1.1,15],[-21.5,1.5,14],k),mix([-4,1.9,0],[-4.5,1.8,-1],k),34,.02);see(t,{...treib(t),pos:[x,z],kurs:.12*Math.sin(t*.35),insel:{p:[26,0,-26],r:-.35,h:1.3}});vig(.5)}],
 // 2 Von oben: Wind und Stroemung schieben es zur Insel
 [2,(t,u,k)=>{B.leer();const z=lerp(8.5,2.0,ss(k)),kt=lerp(-.32,.10,k);kam(t,mix([1.5,30,25],[.5,27,19.5],k),mix([0,0,1.5],[0,0,-2],k),46);see(t,{...treib(t),pos:[0,z],kurs:kt,insel:{p:[0,0,-15.5],r:0,h:1.3},fn:80,ff:220});vig(.4);
  for(let i=0;i<20;i++){const w=(t*.42+hash(i))%1,x=-23+i*2.4+1.2*hash(i+4),z0=lerp(15,5,w)+2.4*hash(i+7)+(Math.abs(x)<13?z*.5:-3),a=Math.sin(PI*w),q=[0,1,2,3,4,5].map(j=>auf([x+.35*Math.sin(j*.9+t*2+i),.25,z0-j*.8]));X.globalAlpha=.8*a;pfad(q,'#cfe9ff',8,[]);const e=q[5],d=q[4],g=Math.atan2(e[1]-d[1],e[0]-d[0]);X.strokeStyle='#cfe9ff';X.lineWidth=9;X.beginPath();for(const s of[2.5,-2.5]){X.moveTo(e[0],e[1]);X.lineTo(e[0]+Math.cos(g+s)*24,e[1]+Math.sin(g+s)*24)}X.stroke();X.globalAlpha=1}}],
 // 3 Auf Grund, dicht am Hafen
 [3,(t,u,k)=>{B.leer();kam(t,mix([1.9,1.45,15.9],[.6,1.05,14.9],ss(k)),mix([.2,.75,8],[.1,.85,8],k),44);K.hafen(t,{kai:[0,0,12],see:{pos:[1,-3.0],kurs:PI-.25,neig:lerp(15,20,ss(k)),licht:JA(t),glanz:.6,fn:36,ff:120}});vig(.45)}],
 // 4 Boot um Boot zum Hafen
 [4,(t,u,k)=>{B.leer();BO.forEach((b,i)=>{const s=[1,1.06,.95,1.03][i],z=[10.2,8.1,5.6,2.6][i]-u*.42*s,x=[-.9,1.0,-.5,1.1][i]+.12*Math.sin(t*.7+i);B.setz(b,t,x,z,-PI/2+.10*Math.sin(t*.5+i*2))});kam(t,mix([-.5,.92,11.9],[.2,.84,10.9],k),mix([.2,.55,-4],[.2,.60,-5],k),44);see(t,{ohne:1,insel:{p:[-3,0,-24.5],r:0,h:1.15,l:1.5},fn:34,ff:120,glanz:1.1});BO.forEach(b=>b.visible=false);vig(.45)}],
 // 5 Der Kindergarten geht auf
 [5,(t,u,k,d)=>{const s=garten(),o=ss(clamp(u/Math.min(1.3,d*.55)));s.T.forEach((g,i)=>g.rotation.y=(i?-1:1)*1.8*o);s.l.intensity=8*o;s.st.material.opacity=.40*o;s.r.material.color.setScalar(.30+.70*o);s.N.forEach((p,i)=>{const q=i?1:-1;p.position.set(q*lerp(.24,.98,o),.2,lerp(-.35,.42,o));p.rotation.y=PI+q*lerp(.1,-.85,o)*-1;p.kopf.rotation.set(0,.12*Math.sin(t*.9+i),0);p.arm(i?0:1,[(i?-1:1)*.33,1.18,-.12],[(i?-1:1)*.38,1.12,-.40])});
  s.G.forEach((p,i)=>{const[x,z]=p.u,q=ss(clamp((k-.18-i*.05)/.8));p.position.set(lerp(x,x*.35,q),.2*ss(clamp((1.5-lerp(z,z-2.4,q))/.5)),lerp(z,z-2.4,q));p.rotation.y=.12*(x>0?1:-1);q>0&&q<1?gehen(p,q*13+i):p.steh()});kam(t,mix([2.3,1.75,7.4],[1.2,1.62,6.0],ss(k)),mix([.1,1.62,0],[0,1.45,0],k),46);male(t,s);vig(.45)}],
 // 6 Hohe Seite: das Boot haengt schraeg an der Bordwand, die Menschen warten
 [6,(t,u,k)=>{B.leer();const n=lerp(37,41,ss(k));B.warte(t,40,n);B.WA.children.forEach((m,i)=>m.position.set(-3.6+i*.135+.05*hash(i),1.37+.015*Math.sin(t*2+i),1.93));hoch(true);const r=.05*Math.sin(t*1.1),y=1.02-.05*k;HB.position.set(-1.0,y,2.02);HB.rotation.set(n*GRAD*.72,0,-.20+r);HB.updateMatrix();SE.forEach((s,i)=>seil(s,v3((i?.42:-.42),.26,0).applyMatrix4(HB.matrix),v3(-1.0+(i?.5:-.5),1.95,1.88)));kam(t,mix([-4.3,2.5,6.9],[-2.9,2.8,5.7],ss(k)),mix([-1.0,1.6,1.4],[-.9,1.72,1.4],k),38);see(t,{neig:n,licht:B.LICHT(t),...LA});hoch(false);vig(.45)}],
 // 7 Zwei steigen nebeneinander auf, Lampen am Kopf
 [7,(t,u,k)=>{const y=5.2+.62*u;B.wandZeig(t,y,{lampe:1,li:3.2,y2:y-2.35,kam:s=>{s.P2.visible=true;kam(t,mix([2.5,y-2.6,3.4],[2.0,y-1.2,3.7],ss(k)),mix([.1,y-.2,-.4],[.1,y+.3,-.4],k),46)}});vig(.5)}],
 // 8 Derselbe Lautsprecher, jetzt spricht er
 [8,(t,u,k)=>{const a=t>G4?redet(t):0;lautsprecher(t,.62,a,mix([-.18,1.75,1.30],[-.02,1.72,1.52],ss(k)),[-1.05,1.79,.33],50);if(a)ringe(t,auf([-.95,1.80,.35]),250,.9);vig(.6)}],
 // 9 Vorschaubild (index.html?thumb): das geneigte Schiff vom Bug her
 [9,t=>{B.leer();kam(t,[-26,1.5,8.5],[-3.2,2.3,-.2],25);see(t,{neig:24,licht:k=>k%4==3?.35:.95,glanz:1.1,fn:45,ff:140,insel:{p:[24,0,-20],r:-.5,h:1.2,l:1}});vig(.35)}],
 // 10 Anfang: 69 Minuten im Zeitraffer, das Schiff kippt ueber links nach rechts, die Lichter fallen aus
 [10,(t,u,k,d)=>{B.leer();const q=ss(clamp((u-.15)/(d-.35))),n=q<.25?lerp(0,-4,ss(q/.25)):lerp(-4,15,ss((q-.25)/.75)),L_=K.fallend(t,.35,d*.45);kam(t,mix([-27,1.3,9.5],[-24,1.7,8.2],q),mix([-3.4,2.0,0],[-3.4,2.2,0],q),30,.04);see(t,{neig:n+.25*Math.sin(t*2.2),licht:l=>Math.max(L_(l)*.95,l%3==1?.42:.03),glanz:.8,fn:45,ff:140,insel:{p:[lerp(34,20,q),0,-21],r:-.45,h:1.2,l:.9}});vig(.45)}]]);
const G4=GR[31][4]-.05;
