// Folge 2: Werkzeug und Seil. Alle Zeiten ueber G(satz,gruppe).
import*as K from'../welt.js';import{add,box,cyl,col,tex}from'../../../../studio/stile/ps2.js';
const{Q,G,W,H,BR,T3,X,schlucht,menue,feld,balken,zahl,taste,marke,dunkel,misch,atem,zitter,stoss,ort,v,lab,tx,pan,Seil,GO,RO,GR_,PI,HAKEN}=K;
const NA={zeit:'nacht',lampe:.32,hell:1.25},FR={zeit:'frueh',hell:1.25};
const OY=BR?70:215,HP=.52;
// ---------- eigene Gegenstaende in der Schlucht
let O;const glanz=tex(32,(x,n)=>{const g=x.createRadialGradient(16,16,0,16,16,16);g.addColorStop(0,'#fff');g.addColorStop(.3,'rgba(255,210,110,.7)');g.addColorStop(1,'rgba(255,140,40,0)');x.fillStyle=g;x.fillRect(0,0,n,n)});
function bau(B){if(O)return O;const S=B.S,g=new T3.Group();S.add(g);O={g};const f=new T3.MeshBasicMaterial({color:'#ffd860',fog:false}),gr=col('#a89684'),dr=col('#23282c'),me=col('#a9b2b6');
 O.fu=[...Array(26).keys()].map(i=>add(g,box(.007,.030,.007),f));O.sp=[...Array(14).keys()].map(i=>add(g,new T3.IcosahedronGeometry(.006+.010*hash(i),0),gr));O.bl=new T3.Sprite(new T3.SpriteMaterial({map:glanz,transparent:true,blending:T3.AdditiveBlending,depthWrite:false,fog:false}));g.add(O.bl);
 O.ke=new T3.Group();g.add(O.ke);for(let i=0;i<5;i++)add(O.ke,box(.006,.05+.03*hash(i),.012),col('#d8c8b0'),[(hash(i+3)-.5)*.07,(hash(i+6)-.5)*.05,0],[0,0,-.6+hash(i+9)*1.2]);
 O.du=[...Array(70).keys()].map(i=>add(g,new T3.IcosahedronGeometry(.003+.005*hash(i),0),i%3?col('#d8c4a4'):gr));
 O.se=[...Array(9)].map((_,i)=>Seil(g,i>6?6:14,i>6?'#d8a03a':'#5aa0d8',i>6?.018:.013));O.kn=new T3.Group();g.add(O.kn);add(O.kn,new T3.SphereGeometry(.034,7,5),col('#3f86c0'));add(O.kn,new T3.TorusGeometry(.036,.008,5,10),me,[0,-.055,0]);
 O.ro=[0,1].map(()=>{const r=new T3.Group();g.add(r);for(const s of[-1,1])add(r,new T3.TorusGeometry(.055,.010,6,12),me,[s*.06,0,0]);add(r,box(.24,.026,.03),dr,[0,.05,0]);return r});O.sl=add(g,new T3.TorusGeometry(.64,.016,5,26),col('#e8c040'));O.hk=add(g,new T3.IcosahedronGeometry(.26,0),B.FE.material,[.02,3.52,-.02],[0,.5,.3],[1.9,.75,1]);
 O.le=add(g,new T3.IcosahedronGeometry(.30,1),B.ki[0].material,[0,0,0],[.1,.4,0],[1.5,.34,.9]);O.le.material=new T3.MeshLambertMaterial({map:B.A.children.length?B.FE.material.map:null,color:'#d89868'});return O}
const S=(t,o,fn)=>schlucht(t,{...o,vor:(B,h)=>{const O=bau(B);for(const m of[...O.fu,...O.sp,...O.du,O.bl,O.ke,O.kn,...O.ro,O.sl,O.hk,O.le])m.visible=false;O.se.forEach(s=>s(null));if(fn)fn(O,h,B)}});
// ---------- Hacken: Treffer alle HP Sekunden ab a. Funken an der Messerspitze
const KP=v(-.045,1.625,.40),hp=(t,a)=>{const x=Math.max(0,t-a)/HP,n=Math.floor(x),u=x-n;return{n,s:u*HP,d:u<.5?ss(u/.5):1-ei((u-.5)/.5)}};
const funken=(O,s,n,k=1)=>{O.fu.forEach((m,i)=>{const a=hash(i+n*31)*TAU,w=.5+1.3*hash(i*3+n*7),L=.20+.22*hash(i+5);m.visible=s<L;if(!m.visible)return;const d=v(.45+.5*Math.cos(a),.25+.75*Math.sin(a),.35+.5*hash(i+n)).multiplyScalar(w*k);m.position.copy(KP).addScaledVector(d,s);m.position.y-=2.6*s*s;const r=d.clone();r.y-=5.2*s;m.quaternion.setFromUnitVectors(v(0,1,0),r.normalize());m.scale.setScalar(1-.6*s/L)});
 O.sp.forEach((m,i)=>{const w=.4+.7*hash(i+n*13);m.visible=s<.5;m.position.copy(KP).add(v((hash(i+n)-.2)*w*s*1.4,(hash(i+n*3)*1.1)*s*w*1.4-3.6*s*s,(.2+hash(i+4))*s*.6));m.rotation.set(s*9,i,s*7)});O.bl.visible=s<.12;O.bl.position.copy(KP).add(v(.02,0,.04));O.bl.scale.setScalar(.34*(1-s/.14)*k)};
const hack=(t,a,o,k=1)=>{const p=hp(t,a),d=p.d;return S(t,{q:{...Q.meissel,h:[668+5*d,1216],l:.10-.05*d,lH:[562+46*d,964+30*d],lz:.40+.06*d},f:'zahn',messer:1,mer:[0,0,1.06],q_:.16*Math.exp(-p.s*14)*(p.s<.3),...o},(O,h,B)=>{funken(O,p.s,p.n,k);O.ke.visible=true;O.ke.position.copy(KP).add(v(-.03,.01,-.02));O.ke.rotation.set(0,.5,0);if(o.fn)o.fn(O,h,B)})};
const staub=(O,t,p,n=70,b=.05)=>O.du.forEach((m,i)=>{const w=(t*.9+hash(i))%1;m.visible=i<n;m.position.set(p[0]+(hash(i+3)-.5)*b*(1+2*w)+.03*w,p[1]-1.35*w*w-.05*w,p[2]+.02+(hash(i+8)-.5)*b*(1+w))});
// ---------- Seilwurf: u 0..1. Ausholen, hoch, faellt
const wq=u=>u<.22?misch({...Q.wurf,lH:[812,1080],k:-.02,b:[.1,-.9]},{...Q.wurf,lH:[738,782]},(u-.06)/.14):misch({...Q.wurf,lH:[738,782]},{...Q.wurf,lH:[770,960],b:[.1,-.6]},(u-.62)/.3);
const wurf=(t,u,o)=>S(t,{q:wq(u),f:u>.75?'zu':'zahn',...o},(O,h)=>{const w=clamp((u-.2)/.8),e=u<.2?[h.x+.02,h.y-.22+.1*Math.sin(u*20),h.z+.05]:[lerp(h.x,.16,ss(w)),h.y-.15+4.3*w-5.5*w*w,lerp(h.z,.42,w)],y=Math.max(.12,e[1]),m=[(h.x+e[0])/2+.12*Math.sin(w*4),Math.max(.1,Math.min(h.y,y)+(w<.45?.62*(Math.abs(y-h.y)):-.35*w)),(h.z+e[2])/2+.08];O.kn.visible=true;O.kn.position.set(e[0],y,e[2]);O.kn.rotation.z=w*7;O.se[0]([[h.x,h.y,h.z],m,[e[0],y,e[2]]],t,.03*w);O.se[1]([[h.x,h.y,h.z],[h.x+.10,h.y-.7,h.z+.05],[h.x+.02,.10,h.z+.10],[h.x-.25,.05,h.z+.25]],t,.02)});
// ---------- Flaschenzug: k = Zahl der Straenge (wachsend), z = Zug 0..1
const OB=[-.02,3.18,.24],UN=[-.46,2.62,.16];
const zugw=(t,o,k,z=0)=>S(t,o,(O,h,B)=>{const j=.012*z*Math.sin(t*37);O.hk.visible=true;O.ro[0].visible=true;O.ro[0].position.set(...OB);O.ro[1].visible=O.sl.visible=k>.5;O.ro[1].position.set(UN[0]+j,UN[1],UN[2]);O.ro[1].rotation.z=PI;O.sl.position.copy(B.FE.position);O.sl.rotation.set(0,.35,0);const x=[-.085,-.035,.035,.085];
 x.forEach((d,i)=>{const e=clamp(k-1-i*.8);if(e>0)O.se[i]([[OB[0]+d,OB[1],OB[2]+.02*i],[lerp(OB[0]+d,UN[0]+d+j,e),lerp(OB[1],UN[1],e),UN[2]+.02*i]],t,.004+.006*z)});if(k>4.4&&h)O.se[4]([[OB[0]+.115,OB[1],OB[2]+.05],[h.x,h.y,h.z]],t,.005+.006*z);if(k>4.4&&h)O.se[5]([[h.x,h.y,h.z],[h.x+.05,h.y-.45,h.z+.03],[h.x-.02,.08,h.z+.1]],t,.02);if(k>.5)for(const s of[-1,1])O.se[s<0?7:8]([[UN[0]+j,UN[1]-.02,UN[2]],[-.48+s*.30,2.38,.20],[-.48+s*.52,2.02,.26]],t,0);O.se[6]([[OB[0],OB[1]+.05,OB[2]],[.02,3.40,.12]],t,0)});
const zq=(t,z)=>({...Q.wurf,h:[676+4*z*Math.sin(t*19),lerp(1206,1246,z)],l:lerp(.0,.10,z),lH:[lerp(752,790,z),lerp(800,900,z)+4*z*Math.sin(t*23)],lz:.24,ez:.12,k:-.02,b:[-.3,-.6]});
// ---------- Anzeigen dieser Folge
const kampf=(a,b)=>{const w=(W-200)/2>520?520:(W-200)/2;for(const[s,n,p,c]of[[0,'MESSER',a,'#e8a02f'],[1,'FELS',b,'#6fd0a0']]){const x=s?W/2+34:W/2-34-w;pan(x,OY,w,92);lab(n,s?x+w-34:x+34,OY+38,34,'#ffe2b0',s?'right':'left');X.fillStyle='rgba(255,255,255,.14)';X.fillRect(x+30,OY+52,w-60,22);X.fillStyle=c;const l=(w-60)*p;X.fillRect(s?x+30:x+w-30-l,OY+52,l,22)}tx('VS',W/2,OY+72,64,GO)};
const fels=p=>{const b=520,x=BR?70:(W-b)/2;pan(x,OY,b,130);lab('FELS',x+34,OY+48,40);lab(p,x+b-34,OY+50,46,GO,'right');X.fillStyle='rgba(255,255,255,.14)';X.fillRect(x+34,OY+72,b-68,30);X.fillStyle='#a89684';X.fillRect(x+34,OY+72,(b-68)*.99,30);X.fillStyle=RO;X.fillRect(x+34+(b-68)*.99,OY+72,(b-68)*.01+1,30)};
const bogen=p=>{const x=W-330,y=OY+150,r=110,a=PI*(1-p);pan(x-160,OY-10,360,190);X.strokeStyle='rgba(255,226,176,.4)';X.lineWidth=5;X.setLineDash([10,12]);X.beginPath();X.arc(x+20,y,r,PI,TAU);X.stroke();X.setLineDash([]);const n=p>.66,m=x+20+r*Math.cos(a),q=y-r*Math.sin(a);X.fillStyle=n?'#cfdcff':p>.4?'#ff9a50':'#ffd860';X.beginPath();X.arc(m,q,26,0,TAU);X.fill();if(n){X.fillStyle='#0c242a';X.beginPath();X.arc(m+12,q-7,21,0,TAU);X.fill()}else for(let i=0;i<8;i++){X.save();X.translate(m,q);X.rotate(i*PI/4+p*4);X.fillRect(33,-3,12,6);X.restore()}lab(n?'NACHT':p>.4?'ABEND':'TAG',x+20,y+6,34,'#fff','center')};
const schild=(t,a)=>{const u=t-a;if(u<0)return;const e=back(clamp(u/.22)),w=.22*Math.exp(-u*1.6)*Math.sin(u*9)-.10;X.save();const z=BR?.72:1;X.translate(W/2-20,H*(BR?.09:.215));X.rotate(w);X.scale(e*z,e*z);X.strokeStyle='#e8e0cc';X.lineWidth=5;X.beginPath();X.moveTo(0,-20);X.lineTo(0,70);X.stroke();X.fillStyle='#ffcf5a';X.strokeStyle='#5a3208';X.lineWidth=8;X.beginPath();X.moveTo(-250,120);X.lineTo(-60,62);X.lineTo(60,62);X.lineTo(250,120);X.lineTo(250,270);X.lineTo(-250,270);X.closePath();X.fill();X.stroke();X.fillStyle='#0a1c22';X.beginPath();X.arc(0,88,13,0,TAU);X.fill();X.textAlign='center';X.fillStyle='#5a1a08';X.font='70px F';X.fillText('GRATISBEIGABE',0,188);X.font='46px F';X.fillText('0 $',0,246);X.restore();X.textAlign='left'};
const ziel=(t,a,s)=>{const w=470;pan(70,OY,w,92);lab('ZIEL',100,OY+36);lab(s,100,OY+76,36,'#fff');const u=clamp((t-a)/.25),x=70+w-92,y=OY+24;X.strokeStyle='#cfe8e0';X.lineWidth=5;X.strokeRect(x,y,46,46);if(u>0){X.strokeStyle='#6fd0a0';X.lineWidth=11;X.beginPath();X.moveTo(x+7,y+22);X.lineTo(x+20,y+38);if(u>.4)X.lineTo(x+20+34*(u-.4)/.6,y+38-44*(u-.4)/.6);X.stroke()}};
const welle=(t,k,s)=>{const w=BR?620:560,x=BR?70:(W-w)/2;pan(x,OY,w,130);lab(s,x+34,OY+40);X.strokeStyle=k>.5?GO:'#7fc9c4';X.lineWidth=5;X.beginPath();for(let i=0;i<=90;i++){const u=i/90,y=OY+88-32*k*Math.sin(u*PI)*vn(i*.7+t*26)-1.5*vn(i+t*9);X[i?'lineTo':'moveTo'](x+34+(w-68)*u,y)}X.stroke()};
const schall=(t,x,y,r,ab=1,c='255,240,200')=>{X.lineWidth=11;X.lineCap='round';for(let i=0;i<4;i++){const u=(t*1.3+i/4)%1;X.strokeStyle=`rgba(${c},${.8*(1-u)*Math.min(1,u*5)})`;X.beginPath();X.arc(x,y,50+r*u,ab>0?PI*.25:PI*1.2,ab>0?PI*.75:PI*1.8);X.stroke()}X.lineCap='butt'};
const WP=.72,wu=t=>((t-G(7))/WP)%1;
const zaehler=t=>{const e=clamp((t-G(7))/(G(7,3)-G(7))),n=Math.min(12,2+Math.floor(e*10.5));return n<12?''+n:'12+'};
const GI=G(6,3)+.05;
K.folge([
 // 0 Messer gegen Fels, sofort Funken
 [0,(t,u,k)=>hack(t,.02,{cam:[[.46-.05*k,1.52,1.30-.08*k],[.01,1.62,.32],44]},1.25)],
 [G(0,2)-.05,(t,u,k)=>hack(t,G(0,2)-.05,{cam:[[.30,.72,2.75-.25*k],[-.05,1.62,0],58]}),t=>kampf(clamp(1-(t-G(0,2))*.18,.12,1),.99)],
 // 1 klemmende Hand
 [G(1),(t,u,k)=>S(t,{q:{...Q.stein,lH:[600+10*Math.sin(t*2.2),1015+14*Math.sin(t*1.7)]},f:'l',cam:[[.22-.12*k,1.18,1.30],[-.18,1.17,.05],48]}),t=>marke(...(p=>[p[0],p[1]-150])(ort([-.27,1.28,.12])),'!',RO,t,back(clamp(t-G(1)-.1,0,.2)/.2))],
 [G(1,1),(t,u,k)=>S(t,{q:atem({...Q.stein,b:[-.7+.5*k,.4]},t),f:'l',cam:[[.52,1.62,1.95-.2*k],[.18,1.50,0],50]}),()=>feld('ARON RALSTON','EINGEKLEMMT',400)],
 // 2 Inventar mit Preisschild
 [G(2),(t,u)=>menue(t,[{n:'messer',p:[0,-.10],e:clamp((u+.12)/.3),s:4.4,rz:.35}]),t=>{if(t<G(2,2)-.05)balken('QUALITÄT',lerp(1,.17,eo(clamp((t-G(2,1)+.2)/.5))),0)},{hell:1}],
 [G(2,2)-.05,(t,u)=>menue(t,[{n:'messer',p:[lerp(0,BR?-.3:-.17,ss(clamp((t-G(2,3)+.1)/.3))),-.16],e:1,s:3.7,rz:.35},{n:'taschenlampe',p:[BR?.3:.2,-.16],e:clamp((t-G(2,3))/.25),s:3.2,rz:-.3}]),t=>schild(t,G(2,2)),{hell:1}],
 // 3 Tag, Abend, Nacht
 [G(3),(t,u,k)=>hack(t,G(3),{cam:[[.75-.1*k,1.75,1.65],[.08,1.58,.1],50]}),t=>bogen(lerp(.08,.36,clamp((t-G(3))/(G(3,1)-G(3)))))],
 [G(3,1),(t,u,k)=>hack(t,G(3,1),{zeit:'abend',hell:1.3,cam:[[-.02+.05*k,.80,1.75],[.10,1.62,.15],56]}),t=>bogen(lerp(.40,.64,clamp((t-G(3,1))/(G(3,2)-G(3,1)))))],
 [G(3,2),(t,u,k)=>hack(t,G(3,2),{...NA,cam:[[.36-.05*k,1.45,1.75-.15*k],[.10,1.60,0],50]}),t=>bogen(lerp(.68,.94,clamp((t-G(3,2))/(G(4)-G(3,2)))))],
 [G(3,3)+.45,(t,u,k)=>hack(t,G(3,2),{...NA,weit:18,cam:[[.35,3.3+.4*k,2.3],[.05,1.45,0],56]}),t=>bogen(lerp(.68,.94,clamp((t-G(3,2))/(G(4)-G(3,2)))))],
 // 4 nur Staub
 [G(4),(t,u,k)=>S(t,{q:{...Q.meissel,lH:[600,1000],lz:.42},f:'dn',messer:1,mer:[0,0,1.06],...NA,cam:[[.26,1.42,1.18],[-.03,1.50-.10*k,.3],42]},O=>{staub(O,t,[KP.x,KP.y,KP.z]);O.ke.visible=true;O.ke.position.copy(KP).add(v(-.03,.01,-.02));O.ke.rotation.y=.5})],
 [G(4,1)+.3,(t,u,k)=>S(t,{q:atem({...Q.halt,g:'flach',n:[-.2,1,.35],lH:[690,1088],lz:.50,b:[-.05,1.1]},t),f:'dn',...NA,cam:[[.40,1.62,1.92-.1*k],[.30,1.28,0],54]},(O,h)=>staub(O,t,[h.x-.05,h.y+.02,h.z+.06],60,.07)),()=>fels('99 %')],
 // 5 Beine geben nach
 [G(5),(t,u,k)=>{const s=ss(clamp((t-G(5,1)+.1)/.6));return S(t,{q:zitter(misch(Q.muede,{...Q.muede,h:[684,1296],l:.16,lH:[800,1290],rF:[590,1500],lF:[752,1500]},s),t,.6+s),f:'pein',...NA,cam:[[.46,.50,1.95-.15*k],[.26,.55-.16*s,0],46]})},t=>balken('BEINE',lerp(.45,.08,clamp((t-G(5))/(G(5,2)-G(5)))),1)],
 [G(5,2),(t,u,k)=>S(t,{q:atem(misch({...Q.muede,h:[684,1290],l:.16,lH:[800,1290]},{...Q.muede,h:[668,1240],b:[-.1,-.9],k:-.1},(t-G(5,3))/.4),t,1.4),f:t<G(5,3)?'matt':'hoch',...NA,cam:[[.52,1.25,2.0-.25*k],[.25,1.42,0],50]}),t=>ziel(t,1e9,'EIN SITZ')],
 // 6 Seil
 [G(6),(t,u)=>menue(t,[{n:'seil',p:[0,.02],e:clamp((u+.08)/.3),s:2.7}]),()=>feld('INVENTAR','KLETTERSEIL',400),{hell:1}],
 [G(6,2),(t,u,k)=>wurf(t,.13*k,{...NA,f:'hoch',cam:[[.66,1.35,2.35-.15*k],[.46,1.50,0],54]}),t=>taste(t,G(6,2)+.25,'L','NUR LINKS',W*.20,H*.60,{gut:1})],
 [GI,(t,u,k)=>wurf(t,.13+.87*(t-GI)/(G(7)-.35-GI)>1?1:.13+.87*(t-GI)/(G(7)-.35-GI),{...NA,cam:t<G(6,4)+.1?[[.45,.62,2.35],[.25,2.0,0],66]:t<G(6,5)?[[.35,4.3,1.7],[.25,1.6,.1],60]:[[.5,1.3,2.9],[.25,1.35,.1],56]})],
 // 7 Fehlversuche
 [G(7),(t,u,k)=>wurf(t,wu(t),{...NA,cam:[[.30,.60,2.3],[.22,1.95,0],66]}),t=>zahl('FEHLVERSUCHE',zaehler(t),1,RO)],
 [G(7,1),(t,u,k)=>wurf(t,wu(t),{...NA,cam:[[.75,2.2,-1.9],[.22,1.75,.1],62],fuell:[.9,2.1,-1.1],hell:1.6}),t=>zahl('FEHLVERSUCHE',zaehler(t),1,RO)],
 [G(7,2),(t,u,k)=>wurf(t,wu(t),{...NA,cam:[[.25,4.4,1.6],[.25,1.7,.1],60]}),t=>zahl('FEHLVERSUCHE',zaehler(t),1,RO)],
 // 8 haelt
 [G(8),(t,u,k)=>S(t,{q:{...Q.wurf,lH:[748,800+20*Math.abs(Math.sin(t*9))]},f:'hoch',...NA,gurt:2,q_:.3*stoss(t,G(8)+.35),cam:[[.10,2.25,1.45-.15*k],[.52,2.72,.05],52]},(O,h)=>{const z=clamp((u-.05)/.3);O.se[0]([[h.x,h.y,h.z],[lerp(.45,(h.x+.6)/2,z),lerp(2.5,(h.y+2.7)/2,z),.24],HAKEN],t,.05*(1-z));O.se[1]([HAKEN,[.66,2.5,.22],[.66,2.36,.23]],t,.01);O.kn.visible=true;O.kn.position.set(.66,2.34,.23)}),t=>marke(...(p=>[p[0]-(BR?260:230),p[1]])(ort(HAKEN)),'!',GR_,t,back(clamp((t-G(8)-.35)/.2)))],
 [G(8,1),(t,u,k)=>S(t,{q:atem(misch(Q.muede,Q.sitz,(t-G(8,1)-.3)/.8),t),f:t<G(8,3)?'matt':'sanft',...NA,gurt:1,cam:[[.30,1.35-.2*k,3.15-.35*k],[.24,1.28,0],56]}),t=>ziel(t,G(8,3)+.1,'EIN SITZ')],
 [G(8,3)+.35,(t,u,k)=>S(t,{q:atem({...Q.sitz,k:.12,b:[-.2,.2]},t,1.6),f:'sanft',...NA,gurt:1,cam:[[.62-.08*k,1.32,1.65],[.32,1.20,0],50]}),t=>ziel(t,0,'EIN SITZ')],
 // 9 Flaschenzug waechst
 [G(9),(t,u,k)=>zugw(t,{q:atem({...Q.wurf,lH:[752,800],lz:.24,b:[-.4,-.9]},t),f:'hoch',...FR,cam:[[.40,1.05,2.75-.2*k],[.08,2.05,0],64]},.6+1.6*k),()=>feld('TAG 2','NEUER PLAN',330)],
 [G(9,2),(t,u,k)=>zugw(t,{q:{...Q.wurf,lH:[752,800],lz:.24},f:'hoch',...FR,cam:[[.34-.1*k,2.45,1.75],[-.10,2.88,.1],54]},2.2+2.6*clamp(k*1.6)),t=>{if(t>G(9,3))feld('GEBAUT','FLASCHENZUG',400)}],
 // 10 zieht, nichts bewegt sich
 [G(10),(t,u,k)=>{const z=ss(clamp(u/.5));return zugw(t,{q:zq(t,z),f:'zahn',cam:[[.52,1.0,2.7],[.10,1.88,0],62],q_:.04*z},5,z)},t=>balken('KRAFT',clamp((t-G(10))/1.2)*.95)],
 [G(10,2),(t,u,k)=>zugw(t,{q:zq(t,1),f:'zahn',cam:[[.75,1.62,1.75-.12*k],[.38,1.66,.1],50],q_:.06},5,1),t=>balken('KRAFT',Math.max(.1,.95-.5*(t-G(10,2)))) ],
 [G(10,3),(t,u,k)=>zugw(t,{q:misch(zq(t,1),{...Q.muede,g:'faust',lz:.26,lH:[728,1010]},(t-G(10,4)-.5)/.4),f:t>G(10,4)+.6?'matt':'zahn',kiesel:.3,cam:[[-.10+.12*k,1.55,2.25],[-.28,2.10,0],58]},5,t<G(10,4)+.6?1:0),t=>zahl('BEWEGUNG','0 CM',1,RO)],
 // 11 Stimmen
 [G(11),(t,u,k)=>S(t,{q:atem(misch(Q.muede,{...Q.hoch,b:[.3,-1]},u/.25),t),f:u<.15?'matt':'wach',cam:[[.45,1.42,1.65-.2*k],[.30,1.62,0],48]}),t=>welle(t,clamp((t-G(11,1)+.35)/.3),'GERÄUSCH')],
 [G(11,1)+.1,(t,u,k)=>S(t,{q:Q.hoch,f:'wach',him:'#a9d0dc',weit:70,nah:14,cam:[[.22,1.1,1.0],[.06,lerp(5,9.5,eo(k)),-.35],64]}),t=>schall(t,W*.49,BR?-30:H*.10,BR?420:560,1)],
 [G(11,2),(t,u,k)=>S(t,{q:zitter({...Q.wurf,lH:[806,850],g:'auf',b:[0,-1.1],k:-.2},t,.4),f:'ruf',cam:[[.42,3.05-.25*k,1.75-.1*k],[.32,1.60,.05],52]}),t=>{const p=ort([.36,1.95,.2]);schall(t,p[0],p[1]-20,BR?330:460,-1)}],
 // 12 Stille
 [G(12),(t,u,k)=>S(t,{q:{...Q.hoch,b:[0,-1]},f:'hoch',weit:30,nah:8,cam:[[.12,6.6+1.1*k,1.5],[.12,1.2,0],50]}),t=>welle(t,.02,'ANTWORT')],
 [G(12,1),(t,u,k)=>S(t,{q:atem({...Q.steh,b:[t<G(12,2)?-.8*Math.sin((t-G(12,1))*3.6):.9,t<G(12,2)?.1:-.5],k:-.04},t,.5),f:t<G(12,2)?(Math.sin((t-G(12,1))*3.6)>0?'l':'r'):t<G(12,2)+.2?'wach':'r',kiesel:t>G(12,2)?.2:0,cam:[[.38,1.62,1.22-.18*k],[.32,1.60,0],44]}),t=>welle(t,t<G(12,2)?.03:.35+.65*Math.abs(Math.sin((t-G(12,2))*7)),'GERÄUSCH')],
 // 13 Ratte
 [G(13),(t,u,k)=>S(t,{q:{...Q.steh,b:[.75,-.75],k:-.06},f:'r',ratte:[.62,2.10,.46],rattr:[0,-.55,0],ratts:1.25,cam:[[.46,1.80,2.25-.12*k],[.40,1.95,0],52]},O=>{O.le.visible=true;O.le.position.set(.80,2.03,.40)}),t=>marke(...(p=>[p[0]-(BR?200:230),p[1]])(ort([.62,2.2,.46])),'!',GO,t,back(clamp((t-G(13)-.05)/.2)))],
 [G(13,1),(t,u,k)=>S(t,{q:{...Q.steh,b:[.75,-.75]},f:'r',ratte:[.70,2.10,.52],rattr:[0,-.12+.1*Math.sin(t),0],ratts:1.25,fuell:[.5,2.5,1.5],cam:[[.62-.02*k,2.27,1.32-.10*k],[.70,2.20,.5],36]},O=>{O.le.visible=true;O.le.position.set(.78,2.03,.42)}),t=>feld('GERÄUSCH GEFUNDEN','EINE RATTE',430)]]);
