// Dachboden mit Luke. Im Osten sitzt er fertig im Haus von mauer.js (Ursprung DB = Boden senkrecht unter der Luke). Fuer das Haus im Westen: Dachboden({warm:1}), gedreht um PI.
// g.deckel.oe(0..1) oeffnet die Luke, g.fleck = Lichtschacht, kisten g.ki. Dazu Kabelbund, Taschenlampe, Spule und die Gehhilfe schritt().
import{T3,add,box,cyl,PI,v3,hdr,mat,bas,setze,bildT,noise,Schein,Kegel}from'./technik.js';
import{MA}from'./mauer.js';
const{sin,cos,max,min,abs,floor}=Math;
export const DB=[0,18.2,48],NE=.62,bu=(x,u,h=0)=>v3(x,u*sin(NE)+h*cos(NE),-2.4+u*cos(NE)-h*sin(NE));   // Punkt auf der vorderen Dachschraege, lokal
const holzT=(c,d,rx,ry,s=1)=>bildT(256,256,(x,w,h)=>{x.fillStyle=c;x.fillRect(0,0,w,h);for(let i=0;i<8;i++){const q=hash(i+s);x.fillStyle=`rgba(${q>.5?'255,220,170':'20,10,4'},${.05+.13*hash(i+s+3)})`;x.fillRect(i*32,0,31,h);x.fillStyle=d;x.fillRect(i*32+30,0,2.5,h);x.strokeStyle='rgba(40,22,10,.28)';x.lineWidth=1.4;for(let k=0;k<4;k++){const a=i*32+5+k*6;x.beginPath();x.moveTo(a,0);x.bezierCurveTo(a+4*vn(i+k),h*.3,a-4*vn(i*2+k),h*.7,a,h);x.stroke()}x.fillStyle='rgba(20,10,4,.7)';x.fillRect(i*32+4,hash(i*7+s)*h,24,2.5)}noise(x,w,.14,s,2)},rx,ry);
const ziegelT=(rx,ry)=>bildT(128,128,(x,w,h)=>{x.fillStyle='#8f8478';x.fillRect(0,0,w,h);for(let j=0;j<8;j++)for(let i=-1;i<5;i++){const q=hash(i*3+j*7);x.fillStyle=`hsl(${12+q*10},${30+q*12}%,${36+q*14}%)`;x.fillRect(i*32+(j%2)*16+1.5,j*16+1.5,29,13)}noise(x,w,.16,3,2)},rx,ry);
export function Dachboden(o={}){const g=new T3.Group(),br=mat(holzT('#a97a4e','#3a2414',3,2.2,3),.5),bo=mat(holzT('#b18555','#33200f',4,3,9),.5),ba=mat(holzT('#8a5c36','#2e1b0d',.6,2,5),.9),zi=mat(ziegelT(2.2,4),.7),X0=4.2;
 const sch=(x0,x1,u0,u1)=>setze(g,box(x1-x0,.05,u1-u0),br,bu((x0+x1)/2,(u0+u1)/2,-.13).toArray(),[-NE,0,0]),f=.66,a0=2.16,a1=3.74;sch(-X0,-f,0,7);sch(f,X0,0,7);sch(-f,f,0,a0);sch(-f,f,a1,7);
 const r=bu(0,7);g.rueck=setze(g,box(2*X0,.05,7),br,[0,r.y/2,r.z+3.5*cos(NE)],[NE,0,0]);
 g.bo=setze(g,box(2*X0,.05,11.5),bo,[0,0,3.2]);
 // Giebel
 const gs=new T3.Shape();[[-2.4,0],[r.z,r.y],[r.z*2+2.4,0]].forEach((q,i)=>gs[i?'lineTo':'moveTo'](...q));for(const s of[-1,1]){const gg=new T3.ExtrudeGeometry(gs,{depth:.10,bevelEnabled:false}),uv=gg.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*.35,uv.getY(i)*.25);setze(g,gg,zi,[s*X0+(s>0?.10:0),0,0],[0,-PI/2,0])}
 // Sparren, Pfette, Stuetzen, Kehlbalken
 for(const x of[-3.2,-1.95,-.76,.76,1.95,3.2]){setze(g,box(.11,.16,6.9),ba,bu(x,3.5,-.24).toArray(),[-NE,0,0]);setze(g,box(.11,.16,6.9),ba,[x,r.y/2-.10,r.z+3.5*cos(NE)],[NE,0,0])}
 for(const[u,k]of[[a0-.05,1],[a1+.05,1]])setze(g,box(1.42,.16,.10),ba,bu(0,u,-.22).toArray(),[-NE,0,0]);setze(g,box(2*X0,.17,.17),ba,[0,2.62,1.75]);for(const x of[-2.25,2.25]){setze(g,box(.16,2.6,.16),ba,[x,1.3,1.75]);for(const k of[-1,1])setze(g,box(.10,.9,.10),ba,[x+k*.30,2.28,1.75],[0,0,-k*.72])}
 // Schornstein, Treppenluke, Geruempel
 setze(g,box(.95,4.2,.80),zi,[2.9,2.0,3.3]);setze(g,box(1.05,.08,.90),ba,[2.9,.40,3.3]);
 g.tr=add(g,box(.95,.02,1.5),bas(hdr('#ffb050',1.0)),[-2.9,.032,2.9]);setze(g,box(1.0,.06,1.55),br,[-3.45,.75,2.9],[0,0,1.25]);g.trs=Schein(g,hdr('#ffa040',.8),[-2.9,.45,2.9],2.4,.55);
 g.ki=[setze(g,box(1.35,.40,.72),mat(holzT('#9a7448','#2c1a0c',1.2,.5,21),.8),[0,.215,.06]),setze(g,box(1.25,.40,.66),mat(holzT('#a9804f','#2c1a0c',1,.5,31),.8),[0,.62,.06])];
 const ko=new T3.Group();ko.position.set(-2.1,0,-.35);ko.rotation.y=.35;g.add(ko);setze(ko,box(.95,.42,.55),mat('#6a4a5c',.9),[0,.24,0]);setze(ko,cyl(.275,.275,.95,14,1),mat('#7a5668',.9),[0,.44,0],[0,0,PI/2],[1,1,1]);for(const x of[-.3,.3])setze(ko,box(.07,.56,.58),mat('#c9a25e',1.2),[x,.27,0]);
 const sr=new T3.Group();sr.position.set(2.55,0,.1);sr.rotation.y=-.5;g.add(sr);for(const x of[-.18,.18])for(const z of[-.18,.18])setze(sr,box(.04,z>0?.95:.45,.04),ba,[x,z>0?.475:.225,z]);setze(sr,box(.44,.04,.44),ba,[0,.46,0]);for(const y of[.68,.86])setze(sr,box(.40,.08,.03),ba,[0,y,.18]);
 setze(g,box(.8,1.05,.06),mat('#b7894e',1),[-1.65,.55,-1.18],[-.35,.25,0]);setze(g,box(.62,.84,.065),mat('#3f5a74',.8),[-1.65,.55,-1.15],[-.35,.25,0]);
 // Werkzeugtasche und Seilrolle (Stahlseil)
 const wt=g.tasche=new T3.Group();wt.position.set(1.25,0,.55);wt.rotation.y=-.4;g.add(wt);setze(wt,box(.46,.26,.22),mat('#5f6b4c',1),[0,.15,0]);setze(wt,box(.48,.05,.24),mat('#3f3324',1),[0,.28,0]);const he=new T3.TorusGeometry(.11,.014,6,14,PI);setze(wt,he,mat('#3f3324',1),[0,.30,0]);
 const sl=g.trommel=new T3.Group();sl.position.set(.95,0,1.55);g.add(sl);for(const z of[-.12,.12])setze(sl,cyl(.27,.27,.03,20),mat('#8f5b32',1),[0,.28,z],[PI/2,0,0]);for(let i=0;i<5;i++)setze(sl,new T3.TorusGeometry(.19,.022,6,22),mat('#aeb8c6',1.6),[0,.28,(i-2)*.042]);
 // Luke: Scharnier an der Oberkante
 const d=g.deckel=new T3.Group();d.position.copy(bu(0,3.78,.20));g.add(d);setze(d,box(1.46,.06,1.72),mat('#76849a',1.2),[0,0,-.86]);setze(d,box(1.30,.05,1.56),br,[0,-.05,-.86]);setze(d,cyl(.016,.016,.30,7),mat('#c6ced8',1.5),[0,-.10,-1.55],[0,0,PI/2]);d.oe=k=>{d.rotation.x=lerp(-NE,1.95,k)};d.oe(1);
 g.fleck=Kegel(g,'#cfe0ff',.16);g.fleck.visible=false;
 const p=[];for(let i=0;i<110;i++)p.push((hash(i)-.5)*5,.2+2.6*hash(i+3),(hash(i+7)-.3)*4.5);const sg=new T3.BufferGeometry();sg.setAttribute('position',new T3.Float32BufferAttribute(p,3));g.staub=add(g,sg,new T3.PointsMaterial({color:'#ffe9c4',size:.018,transparent:true,opacity:.55,depthWrite:false}));g.staub.__p=1;g.add(g.staub);
 return g}
export const OB=Dachboden();OB.position.set(...DB);MA.dach.add(OB);
// ---- Kabelbund: Ringe in der x-y-Ebene, Ursprung = Mitte
export function Kabelbund(r=.24){const g=new T3.Group(),F=['#1c1f26','#8d949e','#20242c','#c9532e','#1c1f26','#dfe3e8','#2a2e38'];F.forEach((c,i)=>{const t=new T3.TorusGeometry(r+.022*vn(i*2.3),.0155,7,30),p=t.attributes.position;for(let k=0;k<p.count;k++){const a=Math.atan2(p.getY(k),p.getX(k));p.setZ(k,p.getZ(k)+.018*sin(a*2+i));p.setY(k,p.getY(k)*1.12)}t.computeVertexNormals();setze(g,t,mat(c,1.3),[.008*vn(i),.010*vn(i+5),(i-3)*.021],[.07*vn(i*1.7),.10*vn(i*3.1),i])});for(const a of[.6,3.9])setze(g,box(.05,.06,.17),mat('#e8e0cc',1),[cos(a)*r,sin(a)*r*1.12,0],[0,0,a]);return g}
// ---- Taschenlampe: Griff in z, leuchtet nach +z. Ursprung = Griffmitte
export function Taschenlampe(S){const g=new T3.Group();setze(g,cyl(.020,.020,.17,10),mat('#2c3038',1.4),[0,0,0],[PI/2,0,0]);setze(g,cyl(.036,.022,.06,12),mat('#b9c2cc',1.6),[0,0,.11],[PI/2,0,0]);add(g,new T3.SphereGeometry(.030,10,8),bas(hdr('#fff3c8',6)),[0,0,.135],[0,0,0],[1,1,.35]);g.sch=Schein(g,hdr('#ffe9b0',1.5),[0,0,.16],.55,.9);g.ke=Kegel(S,'#ffeebc',.42);g.pl=new T3.PointLight('#fff0c8',0,7,1.2);S.add(g.pl);g.auf=(ziel,r=.9,k=1)=>{g.updateMatrixWorld(true);const a=g.localToWorld(v3(0,0,.14));g.ke.visible=k>0;g.ke.set(a,v3(ziel),.035,r);g.ke.k.value=.42*k;g.pl.position.copy(v3(ziel).lerp(a,.22));g.pl.intensity=6*k};g.aus=()=>{g.ke.visible=false;g.pl.intensity=0};return g}
// ---- Spule fuer die Angelschnur
export function Spule(){const g=new T3.Group();setze(g,cyl(.034,.034,.09,14),mat('#e6edf6',1.4),[0,0,0],[0,0,PI/2]);for(const x of[-.05,.05])setze(g,cyl(.062,.062,.012,18),mat('#c8402e',1.2),[x,0,0],[0,0,PI/2]);setze(g,cyl(.010,.010,.22,7),mat('#c6ced8',1.4),[0,0,0],[0,0,PI/2]);setze(g,box(.26,.03,.12),mat('#6b4a2c',1),[0,-.085,0]);for(const x of[-.10,.10])setze(g,box(.014,.11,.05),mat('#6b4a2c',1),[x,-.035,0]);return g}
// Gehen: Fuss i (0/1) zur Schrittzeit tau, liefert [vor,hoch] in m. Koerper = (tau-.3)*run
export const schritt=(tau,i,run,rise=0,hub=.10)=>{const n=(tau-i)/2,k=i+2*floor(n),f=n-floor(n),s=ss(clamp((f-.5)/.5));return[(k+2*s)*run,(k+2*(rise?1-(1-s)**2:s))*rise+hub*sin(PI*s)]};
