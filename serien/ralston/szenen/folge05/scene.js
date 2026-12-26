// Folge 5: Der Abschied. Camcorder, Inschrift, die Nacht zum 1. Mai. Zeiten nur ueber G(satz,gruppe).
import*as K from'../welt.js';
import{T3,gl,cam,tex,noise,L as LM,col,add,box,cyl}from'../../../../studio/stile/ps2.js';
const{Q,G,W,H,BR,R,schlucht,wueste,feld,balken,marke,dunkel,misch,atem,zitter,v,lab,tx,pan,kam,sucher,X,GO,RO,PI}=K;
const basic=(c,o={})=>new T3.MeshBasicMaterial({color:c,...o}),DRK=col('#23282c'),MET=col('#a9b2b6'),R0=R.LICHTP;
// Zusatzteile: im Haken "vor" ins Bild stellen, danach alle wieder verstecken
const TE=[],teil=g=>{g.visible=false;TE.push(g);return g},zeig=(B,...m)=>{for(const g of m){if(g.parent!==B.S)B.S.add(g);g.visible=true}};
// Haar am Hinterkopf (sonst scheint dort das gemalte Gesicht durch)
const HINT=new T3.Mesh(new T3.SphereGeometry(.245,10,7),col('#4a2f1c'));HINT.scale.set(.89,.92,.86);HINT.position.set(0,.025,-.052);
const szene=(t,o)=>{const B=schlucht(t,{...o,vor:(B,h)=>{B.KO.visible=!o.ohneKopf;if(!HINT.parent)B.KO.add(HINT);o.vor&&o.vor(B,h)}});for(const g of TE)g.visible=false;return B};
// ---------- Haltungen: Camcorder in der linken Hand
const FILM={...Q.red,lH:[770,985],lz:.56,eP:[772,1080],ez:.30,n:[-1,.1,0],g:'faust',b:[.35,.25],k:.0},SELF={...Q.red,lH:[815,1130],lz:.62,eP:[800,1150],ez:.30,n:[-1,.1,0],g:'faust',b:[.12,-.05]};
// ---------- Camcorder mit Klappbildschirm: zeigt live, was die Linse sieht
const LCDc=document.createElement('canvas');LCDc.width=128;LCDc.height=96;const LCDt=new T3.CanvasTexture(LCDc);LCDt.colorSpace=T3.SRGBColorSpace;
const LCD=teil(new T3.Group());add(LCD,box(.128,.098,.012),DRK);add(LCD,new T3.PlaneGeometry(.112,.084),new T3.MeshBasicMaterial({map:LCDt,fog:false}),[0,0,.0075]);
const live=(t,o)=>{szene(t,o);const x=LCDc.getContext('2d'),g=gl.domElement,w=g.width*(BR?.55:1),h=w*.75;x.drawImage(g,(g.width-w)/2,g.height*.46-h/2,w,h,0,0,128,96);if(t%1<.62){x.fillStyle='#ff3a2a';x.beginPath();x.arc(12,12,5,0,TAU);x.fill()}LCDt.needsUpdate=true};
const camco=(B,h,lcd)=>{const k=B.kam,p=B.KO.getWorldPosition(v());k.visible=true;k.position.copy(h);k.lookAt(p.x,p.y-.02,p.z+.1);k.updateMatrixWorld(true);if(lcd){zeig(B,LCD);LCD.position.copy(k.localToWorld(v(-.115,.01,.06)));LCD.quaternion.copy(k.quaternion)}};
// ---------- Inschrift: Striche, die das Messer der Reihe nach zieht
const GL={A:[[[0,1.4],[.45,0],[.9,1.4]],[[.2,.92],[.7,.92]]],R:[[[0,1.4],[0,0],[.62,.05],[.8,.36],[.6,.7],[0,.76]],[[.35,.76],[.85,1.4]]],O:[[[.45,0],[.1,.28],[.05,1.0],[.4,1.4],[.8,1.12],[.85,.4],[.45,0]]],N:[[[0,1.4],[.02,0],[.8,1.4],[.82,0]]],C:[[[.8,.22],[.45,0],[.08,.35],[.08,1.05],[.45,1.4],[.82,1.2]]],T:[[[0,0],[.9,.02]],[[.45,0],[.45,1.4]]],7:[[[0,.02],[.8,0],[.3,1.4]]],5:[[[.76,0],[.12,.02],[.08,.62],[.55,.55],[.82,.95],[.5,1.4],[.05,1.25]]],P:[[[0,1.4],[.02,0],[.65,.05],[.8,.4],[.6,.76],[0,.82]]],0:[[[.42,0],[.08,.35],[.08,1.05],[.42,1.4],[.76,1.05],[.76,.35],[.42,0]]],3:[[[.08,.12],[.5,0],[.8,.3],[.4,.66],[.82,1.0],[.5,1.4],[.05,1.25]]]};
const zeile=(s,y,k)=>{let x=0;const P=[];for(const c of s){if(c==' '){x+=.55;continue}for(const q of GL[c])P.push(q.map(p=>[x+p[0],p[1]]));x+=1.17}const x0=256-(x-.3)*k/2;return P.map(q=>q.map(p=>[x0+p[0]*k,y+p[1]*k]))};
const ZL=[zeile('ARON',194,82),zeile('OCT 75',58,66),zeile('APR 03',356,66)],LEN=ZL.map(P=>P.reduce((s,q)=>s+q.slice(1).reduce((a,p,i)=>a+Math.hypot(p[0]-q[i][0],p[1]-q[i][1]),0),0));
const RZ=()=>[[G(7)+.05,G(7,1)-.12],[G(7,1)+.12,G(7,5)-.22],[G(7,5)+.10,G(8)-.6]];
const wT=tex(512,x=>x.clearRect(0,0,512,512)),IN=teil(new T3.Mesh(new T3.PlaneGeometry(.60,.60),new T3.MeshLambertMaterial({map:wT,transparent:true,depthWrite:false})));
IN.position.set(.955,1.635,.33);IN.rotation.set(0,-PI/2,0);IN.updateMatrixWorld(true);let wS='';
// malt bis Zeit t und gibt die Messerspitze (Bildpunkt) oder null
const ritze=t=>{let spitze=null;const u=RZ().map(([a,b])=>clamp((t-a)/(b-a))),s=u.map(q=>q.toFixed(3)).join();const x=wT.image.getContext('2d'),neu=s!==wS;if(neu){wS=s;x.clearRect(0,0,512,512);const g=x.createRadialGradient(256,250,60,256,250,256);g.addColorStop(0,'rgba(222,150,96,.72)');g.addColorStop(.75,'rgba(214,138,86,.55)');g.addColorStop(1,'rgba(214,138,86,0)');x.fillStyle=g;x.fillRect(0,0,512,512);x.lineJoin=x.lineCap='round'}
 ZL.forEach((P,i)=>{let r=u[i]*LEN[i];if(!r)return;for(const q of P){const S=[q[0]];for(let j=1;j<q.length&&r>0;j++){const d=Math.hypot(q[j][0]-q[j-1][0],q[j][1]-q[j-1][1]),f=Math.min(1,r/d);S.push([lerp(q[j-1][0],q[j][0],f),lerp(q[j-1][1],q[j][1],f)]);r-=d}if(S.length>1){if(neu)for(const[c,w,o]of[['rgba(255,226,180,.75)',15,3],['#2a0f08',12,0]]){x.strokeStyle=c;x.lineWidth=w;x.beginPath();S.forEach((p,j)=>x[j?'lineTo':'moveTo'](p[0]+o,p[1]+o));x.stroke()}if(u[i]<1)spitze=S[S.length-1]}if(r<=0)break}});if(neu)wT.needsUpdate=true;return spitze};
const wand3=p=>IN.localToWorld(v((p[0]/512-.5)*.60,(.5-p[1]/512)*.60,.004));
// Haltung, bei der die Faust knapp vor der Messerspitze liegt
const ritzQ=z=>{const h=v(z.x-.11,z.y-.075,z.z-.035),e=v(.74,1.17,.20),d=h.clone().sub(e).normalize(),p=h.clone().addScaledVector(d,-.10);p.z-=.03;return{...Q.ritz,lH:[p.x*350+540,1500-p.y*350],lz:p.z,eP:[e.x*350+540,1500-e.y*350],ez:e.z,n:[0,-.2,1]}};
const FUNK=[...Array(9)].map((_,i)=>teil(new T3.Mesh(new T3.IcosahedronGeometry(.006+.005*hash(i),0),col('#d89a68'))));
const ritzen=(t,o)=>{const sp=ritze(t),z=sp?wand3(sp):null,ruhe={...Q.ritz,lH:[815,1130],lz:.26,eP:[800,1130],ez:.10};return szene(t,{q:z?ritzQ(z):ruhe,messer:[0,0,0],...o,vor:(B,h)=>{zeig(B,IN);B.mes.position.copy(h);const d=z?z.clone().sub(h):v(.3,.6,.5),l=d.length();d.normalize();B.mes.quaternion.setFromUnitVectors(v(0,1,0),d);if(z){B.mes.position.copy(z).addScaledVector(d,-.127);FUNK.forEach((m,i)=>{const w=(t*2.7+hash(i))%1;zeig(B,m);m.position.set(z.x-.10*w*hash(i+4)-.01,z.y+.05*w-.55*w*w,z.z+.09*(hash(i+8)-.4)*w)})}}})};
// ---------- Atem in der Kaelte
const haT=tex(64,(x,n)=>{x.clearRect(0,0,n,n);const g=x.createRadialGradient(32,32,2,32,32,31);g.addColorStop(0,'rgba(235,242,255,.85)');g.addColorStop(1,'rgba(235,242,255,0)');x.fillStyle=g;x.fillRect(0,0,n,n)}),HA=[...Array(12)].map(()=>teil(new T3.Sprite(new T3.SpriteMaterial({map:haT,transparent:true,depthWrite:false,fog:false}))));
const hauch=(B,t,g=1)=>{const p=B.KO.localToWorld(v(0,-.15,.25)),d=B.KO.localToWorld(v(0,-.20,1.2)).sub(p);HA.forEach((m,i)=>{const w=((t+i*.05)%2.1)/1.25;if(w>1)return;zeig(B,m);m.position.copy(p).addScaledVector(d,.42*w).add(v(.05*w*(hash(i)-.5),.10*w*w+.05*w*(hash(i+5)-.5),0));m.scale.setScalar((.05+.26*w)*(0.7+.6*hash(i+3)));m.material.opacity=.17*g*Math.sin(PI*Math.min(1,w*1.05+.02))})};
// ---------- Bandkassette und Kalender im dunklen Raum
const KS=new T3.Scene();KS.background=new T3.Color('#0a1c22');KS.add(new T3.HemisphereLight('#e8f6f0','#20343a',1.4));const kl=new T3.DirectionalLight('#fff0d0',2);kl.position.set(1.2,2.4,3);KS.add(kl);const NZ=new T3.Group();KS.add(NZ);for(let i=0;i<24;i++){add(NZ,box(16,.006,.006),basic('#22494f'),[0,-4.6+i*.4,-1.2]);add(NZ,box(.006,16,.006),basic('#22494f'),[-4.6+i*.4,0,-1.2])}
const KT=new T3.Group();KS.add(KT);add(KT,box(1.0,.66,.14),col('#2c3238'));add(KT,box(.86,.17,.146),LM(tex(64,(x,n)=>{x.fillStyle='#efe6cc';x.fillRect(0,0,n,n);x.fillStyle='#b8452f';x.fillRect(0,0,n,14);x.fillStyle='#8a8474';x.fillRect(5,30,48,3);x.fillRect(5,46,34,3)})),[0,.19,0]);add(KT,box(.74,.27,.142),col('#0d1216'),[0,-.09,.003]);
const SPU=[-1,1].map(s=>{const g=new T3.Group();g.position.set(s*.19,-.09,.078);KT.add(g);g.b=add(g,cyl(.1,.1,.012,18),col('#4a2e22'),[0,0,0],[PI/2,0,0]);add(g,cyl(.045,.045,.03,10),col('#e8e0cc'),[0,0,.006],[PI/2,0,0]);for(let i=0;i<3;i++)add(g,box(.016,.10,.014),col('#8a8474'),[0,0,.022],[0,0,i*PI/3]);return g});
const KA=new T3.Group();KS.add(KA);const blatt=(a,b)=>(x,n)=>{x.fillStyle='#f2ead6';x.fillRect(0,0,n,n);noise(x,n,.07,3);x.fillStyle='#b8452f';x.fillRect(0,0,n,62);x.fillStyle='#fff';x.font='46px F';x.textAlign='center';x.fillText(b,n/2,48);x.fillStyle='#2a1c14';x.font='170px F';x.fillText(a,n/2,216)},b30=tex(256,()=>{}),b1=tex(256,()=>{});
add(KA,box(1.08,1.12,.08),col('#4a3426'),[0,0,-.06]);const BL1=add(KA,new T3.PlaneGeometry(1,1),new T3.MeshLambertMaterial({map:b1}),[0,-.02,-.012]),FL=new T3.Group();FL.position.set(0,.48,.004);KA.add(FL);const flG=new T3.PlaneGeometry(1,1,1,8);flG.translate(0,-.5,0);const fP=flG.attributes.position,BL30=add(FL,flG,new T3.MeshLambertMaterial({map:b30,side:2}));for(const s of[-.3,.3])add(KA,new T3.TorusGeometry(.05,.012,5,12),MET,[s,.52,.0],[0,PI/2,0]);
let kF=0;const kalender=(t,T,c)=>{if(!kF){kF=1;blatt('30','APRIL')(b30.image.getContext('2d'),256);blatt('1','MAI')(b1.image.getContext('2d'),256);b30.needsUpdate=b1.needsUpdate=true}KA.visible=true;KT.visible=NZ.visible=false;KS.background.set('#0b1226');const w=clamp((t-T)/.55),a=ei(w)*.35+w*.65;for(let i=0;i<fP.count;i++){const y=-1*Math.floor(i/2)/8;fP.setY(i,y*(1-.10*Math.sin(PI*a)*-y));fP.setZ(i,.34*Math.sin(PI*w)*y*y+.02*Math.max(0,Math.sin(t*3))*y*y*(w<=0))}fP.needsUpdate=true;flG.computeVertexNormals();FL.rotation.x=-a*2.75;BL30.visible=w<1;KA.rotation.set(-.08,.22*Math.sin(t*.8),0);kam(c[0],c[1],c[2],0);gl.render(KS,cam)};
const kassette=(t,u,c)=>{KA.visible=false;KT.visible=NZ.visible=true;KS.background.set('#0a1c22');SPU.forEach((g,i)=>{g.rotation.z=-t*2.6*(i?1.25:.9);const r=i?lerp(.75,1.15,clamp(u/5)):lerp(1.6,1.25,clamp(u/5));g.b.scale.set(r,1,r)});KT.rotation.set(-.16+.05*Math.sin(t*1.1),lerp(-.75,.30,eo(clamp(u/1.8))),.05);KT.position.y=.05;kam(c[0],c[1],c[2],0);gl.render(KS,cam)};
// ---------- Anzeigen dieser Folge
const tc=(t,x,y)=>{const s=43+Math.floor(t);lab('00:'+String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0'),x,y,42,'#fff')};
const akku=(x,y,n)=>{X.strokeStyle='rgba(255,255,255,.85)';X.lineWidth=6;X.strokeRect(x,y,92,42);X.fillStyle='rgba(255,255,255,.85)';X.fillRect(x+95,y+12,9,18);for(let i=0;i<n;i++){X.fillStyle=n<2?'#ff5a3c':'#fff';X.fillRect(x+9+i*26,y+9,21,24)}};
const suB=(t,n=1)=>{sucher(t);const y=BR?H-275:1262;tc(t,BR?W-300:W-300,y);if(n>1||t%1<.6)akku(BR?100:112,y-36,n)};
const digi=(s,x,y,z,c=GO,a=1)=>{X.save();X.globalAlpha=a;X.font=z+'px F';const w=X.measureText('00:00').width+90;pan(x-w/2,y-z*.98,w,z*1.36);X.globalAlpha=a*.13;tx('88:88',x,y,z,c);X.globalAlpha=a;tx(s,x,y,z,c);X.restore()};
const uhrG=(p,x,y,r)=>{X.save();X.translate(x,y);X.fillStyle='rgba(6,12,24,.72)';X.beginPath();X.arc(0,0,r,0,TAU);X.fill();X.lineWidth=9;X.strokeStyle='rgba(255,255,255,.22)';X.stroke();X.strokeStyle=GO;X.beginPath();X.arc(0,0,r,-PI/2,-PI/2+TAU*Math.max(.001,Math.min(.9999,p)));X.stroke();for(let i=0;i<12;i++){X.rotate(TAU/12);X.fillStyle='#ffe2b0';X.fillRect(-4,-r+22,8,i%3==2?34:18)}const z=(a,l,b,c)=>{X.strokeStyle=c;X.lineWidth=b;X.lineCap='round';X.beginPath();X.moveTo(-l*.12*Math.sin(a),l*.12*Math.cos(a));X.lineTo(l*Math.sin(a),-l*Math.cos(a));X.stroke()};z((11+p)/12*TAU,r*.5,15,'#fff');z(p*TAU,r*.76,9,GO);X.restore()};
const zaehler=(n,e,x=70)=>{const y=BR?70:215;for(let i=0;i<4;i++){const an=i<n,q=i==n-1?back(clamp(e)):1,X0=x+i*112;X.save();X.translate(X0+50,y+62);X.scale(an?Math.max(.01,q):1,an?Math.max(.01,q):1);pan(-50,-62,100,124);X.globalAlpha=an?1:.25;tx(String(i+1),4,30,84,i==3?RO:GO);X.restore()}lab('TAGE',x+4*112+16,y+80,46,'#ffe2b0')};
const AB={p:[24,14]};
const FLOCK=[...Array(34)].map((_,i)=>teil(new T3.Mesh(new T3.IcosahedronGeometry(.007+.008*hash(i),0),basic('#ffe2b0',{transparent:true,fog:false}))));
K.folge([
 // 0 Aufnahme laeuft: er schaut in die Linse
 [0,(t,u,k)=>szene(t,{q:atem({...SELF,k:.05-.05*k},t,.8),f:u<.5?'dn':'n',cam:[[.52-.03*k,1.60,1.10-.06*k],[.36,1.54,0],54],roll:.03*Math.sin(t*1.1),q_:.05}),(t,u)=>{suB(t);if(u<.12)dunkel(1-u/.12)}],
 // 1 von der Seite: Kamera auf ihn gerichtet, daneben der Fels
 [G(1),(t,u,k)=>szene(t,{q:atem(FILM,t,.8),f:'r',vor:(B,h)=>camco(B,h),cam:[[-.10+.12*k,1.50,2.10],[.48,1.44,.30],50]}),()=>feld('KAMERA','LÄUFT',300,0,RO)],
 [G(1,2),(t,u,k)=>szene(t,{q:atem({...FILM,b:[-.8,.5]},t),f:'l',vor:(B,h)=>camco(B,h),cam:[[.62-.12*k,1.05+.06*k,2.05-.12*k],[-.06,1.50,0],54]}),t=>{if(t>G(1,3))feld('RECHTE HAND','EINGEKLEMMT',420)}],
 // 2 er spricht, ruhig
 [G(2),(t,u,k)=>szene(t,{q:atem({...SELF,b:[.10,.02]},t,.6),f:Math.sin(t*11)+Math.sin(t*6.3)>-.1?'red':'n',cam:[[.50,1.62,1.0-.05*k],[.34,1.55,0],52],roll:-.025*Math.sin(t*.9)}),t=>suB(t)],
 [G(2,3),(t,u,k)=>{live(t,{q:atem({...SELF,b:[.10,.0]},t,.6),f:'n',cam:[[.48,1.62,.80],[.34,1.62,0],50]});return szene(t,{q:atem({...FILM,b:[.6,.3]},t,.6),f:'n',vor:(B,h)=>camco(B,h,1),cam:[[.50-.06*k,1.96,-.95],[.52,1.54,.45],56],fuell:[.9,2.1,-1.1],him:'#87482a',keinstrahl:1})},()=>feld('NACHRICHT','AN DIE FAMILIE',380)],
 // 3 Blick auf den Klappbildschirm, dann das Band
 [G(3),(t,u,k)=>{live(t,{q:atem({...SELF,b:[.10,.0]},t,.6),f:Math.sin(t*10)>-.2?'red':'n',cam:[[.48,1.62,.80],[.34,1.62,0],50]});return szene(t,{q:atem(FILM,t,.6),f:'n',vor:(B,h)=>camco(B,h,1),cam:[[.42,1.68,.02+.03*k],[.66,1.52,.62],50],fuell:[.3,2.6,-.9],keinstrahl:1,ohneKopf:1})}],
 [G(3,2),(t,u,k)=>kassette(t,u,[[0,0,(BR?2.5:2.95)-.25*k],[0,-.02,0],44]),(t,u)=>{feld('BAND','GESICHERT'.slice(0,Math.floor(u*14)),340);akku(BR?W-190:W-190,BR?95:240,1)},{hell:1}],
 // 4 der letzte Wille: Blick zum Himmelsstreifen
 [G(4),(t,u,k)=>szene(t,{q:atem(misch(Q.steh,Q.hoch,(u-.35)/.8),t,.7),f:u<.8?'still':'hoch',cam:[[.02+.06*k,1.40,1.45],[.32,1.64,0],50]})],
 [G(4,2),(t,u,k)=>szene(t,{q:Q.hoch,f:'hoch',him:'#a9d0dc',weit:70,nah:14,vor:B=>FLOCK.forEach((m,i)=>{zeig(B,m);const w=(t*.10+hash(i))%1;m.position.set(.06+(hash(i+3)-.5)*.5+.05*Math.sin(t*.9+i),2.1+5.5*w,-.1-.5*hash(i+7));m.material.opacity=.75*Math.sin(PI*w)}),cam:[[.20,1.1,.9],[.06,lerp(6.5,9.5,ss(k)),-.35],62],roll:.05*k})],
 // 5 vier Tage: Licht wandert, Tage zaehlen hoch
 [G(5),(t,u,k)=>{const T=G(5,2)-G(5),p=clamp(u/(T*.8))*3,z=(p%1)<.55||p>=3?'tag':'nacht';return szene(t,{q:atem(p<1?Q.steh:p<2?{...Q.steh,b:[.6,-.2]}:Q.muede,t),f:p<1?'still':'matt',zeit:z,sonne:z=='tag'?.15+.8*(p%1)/.55*(p<3)+.4*(p>=3):null,lampe:z=='nacht'?.8:0,cam:[[.25,2.0,3.5-.3*k],[.05,1.45,0],54]})},(t,u)=>{const T=G(5,2)-G(5),p=clamp(u/(T*.8))*3,n=Math.min(4,1+Math.floor(p+.001));zaehler(n,(p-(n-1))*T*.27/.18+.3)}],
 [G(5,2),(t,u,k)=>{const y=lerp(5.2,7.4,ss(k));return szene(t,{q:atem(Q.muede,t),f:'matt',weit:30,nah:7,cam:[[.13,y,.95],[.12,1.2,.05],50]})},()=>zaehler(4,1)],
 [G(5,3),(t,u,k)=>{const n=Math.max(0,Math.sin(PI*clamp(k*1.25)));return szene(t,{q:atem({...Q.muede,k:.14+.20*n,b:[-.1,.7+.9*n]},t),f:n>.45?'zu':'matt',cam:[[.62-.06*k,1.52,1.42],[.36,1.56,0],48]})},(t,u,k)=>balken('SCHLAF',.10)],
 [G(5,4),(t,u,k)=>szene(t,{q:atem(Q.halt,t),f:'dn',flasche:1,voll:0,flr:[0,0,lerp(.1,2.75,ss(clamp(u/.55)))+.10*Math.sin(t*14)*(u>.55&&u<1.1)],cam:[[.62-.06*k,1.52,1.68],[.34,1.44,.1],50]}),(t,u)=>{if(u>.5)feld('FLASCHE','LEER',300,1,RO)}],
 // 6 Mittwochabend, das Messer
 [G(6),(t,u,k)=>szene(t,{q:atem(misch({...Q.halt,lH:[775,1130],lz:.30,eP:[822,1118],ez:.10},{...Q.halt,lH:[738,1035],lz:.38,eP:[822,1112],ez:.14},u/.6),t),f:'dn',zeit:'abend',hell:1.7,messer:1,mer:[.25,.2*Math.sin(t*1.4),.35],cam:[[.14+.08*k,1.62,1.75-.15*k],[.32,1.44,.05],50]}),()=>feld('MITTWOCHABEND','30. APRIL 2003',400)],
 [G(6,3),(t,u,k)=>{const z=wand3([lerp(70,120,(Math.sin(t*9)+1)/2),lerp(330,190,(Math.sin(t*9)+1)/2)]);return szene(t,{q:{...ritzQ(z),b:[1.1,-.1]},f:'r',zeit:'abend',hell:1.7,messer:[0,0,0],vor:(B,h)=>{const d=z.clone().sub(h).normalize();B.mes.quaternion.setFromUnitVectors(v(0,1,0),d);B.mes.position.copy(z).addScaledVector(d,-.127);FUNK.forEach((m,i)=>{const w=(t*2.7+hash(i))%1;zeig(B,m);m.position.set(z.x-.12*w*hash(i+4)-.01,z.y+.05*w-.55*w*w,z.z+.1*(hash(i+8)-.4)*w)})},cam:[[-.12+.1*k,1.50,1.85],[.55,1.52,.1],52]})}],
 // 7 die Inschrift entsteht: erst ARON, darueber OCT 75, darunter APR 03
 [G(7),(t,u,k)=>ritzen(t,{f:'r',zeit:'abend',hell:1.25,fuell:[.1,1.9,1.0],cam:[[.02,1.70,.74-.04*k],[.95,1.62,.34],54]})],
 [G(7,1),(t,u,k)=>ritzen(t,{f:'r',zeit:'abend',hell:1.25,fuell:[.1,1.9,1.0],cam:[[-.06+.08*k,1.50,.86],[.95,1.66,.32],54]})],
 [G(7,5),(t,u,k)=>ritzen(t,{f:'r',zeit:'abend',hell:1.25,fuell:[.1,1.9,1.0],cam:[[.00-.10*k,1.80,.70],[.95,1.60,.33],54]})],
 // 8 Gesicht im Lampenlicht, dann er vor der Schrift
 [G(8),(t,u,k)=>szene(t,{q:atem({...Q.steh,b:[.55,.15]},t,.8),f:'r',zeit:'nacht',lampe:.42,cam:[[.58-.05*k,1.60,1.22-.08*k],[.35,1.61,0],48]})],
 [G(8,2),(t,u,k)=>szene(t,{q:atem({...Q.steh,b:[1.1,.0]},t,.8),f:u>.9?'zu':'r',zeit:'nacht',lampe:.42,vor:B=>{ritze(1e4);zeig(B,IN);B.l.position.set(.62,1.75,.55)},cam:[[-.34-.08*k,1.64,1.38+.08*k],[.66,1.56,.18],64]})],
 // 9 dreiundzwanzig Uhr
 [G(9),(t,u,k)=>szene(t,{q:Q.hoch,f:'hoch',zeit:'nacht',him:'#0d1638',weit:70,nah:12,cam:[[.22,1.1,1.0],[.06,8.5+.6*k,-.35],60]}),(t,u)=>digi(t%1<.5?'23:00':'23 00',W/2,H*.47,190,GO,clamp(u/.15))],
 [G(9,1),(t,u,k)=>szene(t,{q:atem({...Q.muede,b:[-.2,.3]},t,1.2),f:'matt',zeit:'nacht',lampe:.5,weit:16,vor:B=>{ritze(1e4);zeig(B,IN)},cam:[[.1,1.9+.2*k,3.6+.4*k],[.08,1.35,0],54]}),()=>feld('30. APRIL','23:00 UHR',320)],
 // 10 Kaelte, eine Stunde vergeht
 [G(10),(t,u,k)=>szene(t,{q:zitter(atem({...Q.muede,k:.12,b:[-.1,.4],lH:[640,1066],lz:.26,ez:.26,g:'faust',n:[0,.2,-1]},t),t,1.1),f:t%1.7<.25?'zu':'matt',zeit:'nacht',lampe:.36,vor:B=>hauch(B,t),cam:[[.12+.05*k,1.50,1.42-.1*k],[.30,1.55,0],50]}),(t,u)=>{K.rand(.25+.35*clamp(u*.5),'150,185,240');feld('NACHT','KÄLTE',260,0,'#bcd6ff')}],
 [G(10,2),(t,u,k)=>{const e=eio(clamp((t-G(10,2))/(G(11)-G(10,2)-.35)));return wueste(t,{zeit:'nacht',licht:.45,cam:[[R0.x+3*Math.sin(e*.8),10+2*e,R0.z+20-4*e],[R0.x,5+e,R0.z-20],56]})},(t,u)=>{const e=eio(clamp((t-G(10,2))/(G(11)-G(10,2)-.35)));uhrG(e,W/2,BR?H*.40:H*.36,BR?210:250);const m=Math.floor(e*60+.001);digi(m>=60?'00:00':'23:'+String(m).padStart(2,'0'),W/2,BR?H*.76:H*.60,120,m>=60?'#fff':GO)}],
 // 11 der April ist vorbei
 [G(11),(t,u,k)=>kalender(t,G(11,1),[[.10,.05,2.35-.15*k],[0,BR?-.02:-.13,0],BR?48:54]),0,{hell:1}],
 // 12 er oeffnet die Augen, erstes Licht
 [G(12),(t,u,k)=>{const T=G(12,1),h=lerp(.45,1.9,ss(clamp((t-G(12)+.1)/(T-G(12)+1.2))));return szene(t,{q:atem({...Q.steh,k:lerp(.16,.0,ss(clamp((t-T+.25)/.8))),b:[-.05,lerp(.9,-.15,ss(clamp((t-T+.25)/.8)))]},t,1.3),f:t<T+.05?'zu':t<T+.25?'matt':'n',starr:1,zeit:'frueh',hell:h,sonne:.6*ss(clamp((t-T)/.9)),fuell:[.9,2.0,1.2],vor:B=>hauch(B,t,.45),cam:[[.44-.06*k,1.58,1.34-.20*k],[.33,1.61,0],47]})}]]);
