// Testclip "innen" (25.12.2026): derselbe Moment wie in ps2/, aber aus der Luftblase. Baukasten: studio/stile/ps2.js
import{T3,W,H,X,V,gl,cam,L,col,add,box,cyl,bone,Hand,Head,pt,tx,pan,post,rust,tex,wallT,whiteT,sandT,woodT}from'../../../../studio/stile/ps2.js';
window.DUR=18;
const HIT=[9.78,12.05,12.47,12.89],C1=3.1,C2=6.95,C3=9.66,C4=13.1,C5=15.95,LI=14.75;
const bM=new T3.MeshBasicMaterial({color:'#bfeef0',transparent:true,opacity:.38}),bG=new T3.IcosahedronGeometry(1,1);
const DRK=col('#23282c'),MET=col('#8d979b'),hullT=tex(128,rust('#b04236','#5c2a1c',11),3,1),YEL=col('#d9a01f');
const v=(...a)=>new V(...a);
// ---------- Buehne 1: Kabine kopfueber, Tisch und Stuhl haengen an der Decke (dem frueheren Boden)
const S=new T3.Scene();S.background=new T3.Color('#04090d');S.fog=new T3.Fog('#06131a',2.6,6.5);
const hemi=new T3.HemisphereLight('#7fa6c0','#123038',1.0);S.add(hemi);const key=new T3.PointLight('#a9cfe6',7,7,1.4);key.position.set(-1.1,1.25,1.5);S.add(key);
const lo=new T3.PointLight('#ffe2a0',0,6,1.2);S.add(lo);
const wl=(w,h,p,r,m,rx,ry)=>{const t=m.clone();t.needsUpdate=true;t.repeat.set(rx,ry);return add(S,new T3.PlaneGeometry(w,h,6,6),L(t,{side:2}),p,r)};
wl(5,3.4,[0,.4,-1.5],[0,0,0],wallT,3,2);wl(4,3.4,[-1.9,.4,0],[0,Math.PI/2,0],wallT,3,2);wl(4,3.4,[1.9,.4,0],[0,-Math.PI/2,0],wallT,3,2);wl(5,5,[0,1.62,0],[Math.PI/2,0,0],woodT,2,2);
{const T=new T3.Group();T.position.set(-.95,1.62,-.75);S.add(T);add(T,box(1.05,.06,.62),L(woodT),[0,-.62,0]);for(const a of[-.45,.45])for(const b of[-.24,.24])add(T,box(.06,.62,.06),DRK,[a,-.31,b]);
 const C=new T3.Group();C.position.set(1.0,1.62,-.85);C.rotation.y=.5;S.add(C);add(C,box(.42,.05,.42),L(woodT),[0,-.42,0]);add(C,box(.42,.42,.05),L(woodT),[0,-.68,-.2]);for(const a of[-.18,.18])for(const b of[-.18,.18])add(C,box(.045,.42,.045),DRK,[a,-.21,b]);
 add(S,cyl(.05,.05,4,6),L(hullT),[0,1.45,-1.35],[0,0,Math.PI/2])}
const port=add(S,cyl(.27,.27,.08,10),MET,[.95,.62,-1.46],[Math.PI/2,0,0]);add(S,cyl(.2,.2,.09,10),col('#0b2b3a'),[.95,.62,-1.44],[Math.PI/2,0,0]);
const F={g:{eye:7.4,lx:0,ly:.15,br:1,m:'f'},b:{blink:1,br:1,m:'f'},up:{eye:10,lx:.3,ly:-1.3,br:1,m:'o',pu:.8},dn:{eye:9.4,lx:0,ly:1.5,br:1,m:'o'},l:{eye:8,lx:-1.1,ly:.1,br:1,m:'f'}};
const K=new T3.Group();S.add(K);const HD=Head('#8f5836',F,true);HD.position.y=.33;K.add(HD);const SK=col('#8d5734');
add(K,cyl(.115,.14,.24,7),SK,[0,.03,-.02]);add(K,cyl(.16,.35,.17,9),SK,[0,-.12,-.03],[0,0,0],[1,1,.72]);add(K,cyl(.35,.29,.62,9),SK,[0,-.51,-.03],[0,0,0],[1,1,.72]);
const ar=[-1,1].map(k=>({k,s:add(K,new T3.SphereGeometry(.105,7,5),SK,[k*.33,-.24,-.02]),u:bone(S,SK,.098,.078),l:bone(S,SK,.074,.052),h:Hand(SK,k)}));ar.forEach(a=>S.add(a.h));
const wG=new T3.PlaneGeometry(5,5,30,26),wM=new T3.MeshPhongMaterial({color:'#0f4654',transparent:true,opacity:.84,shininess:30,specular:'#33505a',flatShading:true,emissive:'#000'}),wa=add(S,wG,wM,[0,0,.3],[-Math.PI/2,0,0]);
// Schein von unten: weicher Fleck knapp unter der Oberflaeche
const glT=tex(64,(x,n)=>{const g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,246,205,1)');g.addColorStop(.3,'rgba(190,235,205,.6)');g.addColorStop(1,'rgba(40,140,140,0)');x.fillStyle=g;x.fillRect(0,0,n,n)});
const gM=new T3.MeshBasicMaterial({map:glT,transparent:true,opacity:0,blending:T3.AdditiveBlending,depthWrite:false,fog:false}),gP=add(S,new T3.PlaneGeometry(2.6,2.6),gM,[0,.05,.8],[-Math.PI/2,0,0]);
const cM=gM.clone(),cP=add(S,new T3.PlaneGeometry(3,3),cM,[0,1.6,.3],[Math.PI/2,0,0]);
const dr=[...Array(46).keys()].map(()=>add(S,new T3.IcosahedronGeometry(.016,0),new T3.MeshBasicMaterial({color:'#bfe4ee'})));
function wasser(t,amp){const p=wG.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),d=Math.hypot(x,y-.3);p.setZ(i,amp*Math.sin(d*9-t*9)+.016*Math.sin(x*5+t*1.8)+.014*Math.sin(y*6-t*1.6))}wG.computeVertexNormals();p.needsUpdate=true}
const stoss=t=>HIT.reduce((m,h)=>Math.max(m,t>=h?Math.exp(-(t-h)*7):0),0);
function arm(a,el,ha,rot,c){const s=K.localToWorld(v(a.k*.33,-.24,-.02));a.u.set(s,el);a.l.set(el,ha);a.h.position.copy(ha);a.h.rotation.set(...rot);a.h.curl(c)}
function innen(t){const q=stoss(t),z=.006*Math.sin(t*31)*(t<LI?1:.3);const lt=ss(seg(t,LI,LI+.5));
 K.position.set(z,.30+.012*Math.sin(t*2.1),0);K.rotation.set(t>C4?.10:0,0,0);
 let f=t%2.3<.11?'b':'g';if(t>C2&&t<C3)f=t%1.9<.1?'b':'l';if(t>C3+.12)f='up';if(t>C4+.5)f='dn';HD.set(f);
 const up=ss(seg(t,HIT[0]+.08,HIT[0]+.4))*(1-ss(seg(t,C4+.25,C4+.7))),dn=ss(seg(t,C4+.3,C4+.75));
 HD.rotation.set(-.34*up+.36*dn+.02*Math.sin(t*1.6),t<C2?.14*Math.sin(t*.9):t<C3?-.32:.10*Math.sin(t*1.1),z*2+.03*Math.sin(t*1.2));
 K.updateMatrixWorld();
 // Arme um den Koerper geschlagen; beim Licht loest sich die rechte Hand
 const re=ss(seg(t,LI+.35,C5));ar.forEach(a=>{const g=a.k>0?re:0;arm(a,v(a.k*.47,lerp(-.2,-.02,g),lerp(.1,.24,g)),v(a.k*lerp(.3,.2,g),lerp(-.3,.13,g),lerp(.34,.56,g)),[lerp(-.5,-1.05,g),Math.PI,0],.12)});
 const am=.008+.05*q+.022*lt;wasser(t,am);wM.emissive.setRGB(.05*lt,.20*lt,.17*lt);wM.opacity=lerp(.84,.70,lt);
 gM.opacity=lt*(.55+.08*Math.sin(t*7));gP.position.set(.34-.26*ss(seg(t,LI,16)),.045,.95-.12*Math.sin(t*1.3));gP.scale.setScalar(lerp(.4,.85,ss(seg(t,LI,16))));cM.opacity=.34*lt;cP.position.x=.25*Math.sin(t*1.1);cP.rotation.z=t*.5;
 lo.position.set(gP.position.x,.16,.85);lo.intensity=3.4*lt;hemi.intensity=t<.3?lerp(.7,1.35,t/.3):1.35;key.intensity=lerp(7,3,lt)*(q>.55?1.35:1);
 dr.forEach((d,i)=>{const h=HIT[i%4],u=t-h-hash(i)*.16,y=1.58-3.6*u*u;d.visible=u>0&&y>0;d.position.set((hash(i+3)-.5)*2.6,y,-.25-hash(i+8)*.9);d.scale.set(1,1+u*2.5,1)});
 let c,l;if(t<C1){const k=seg(t,0,C1);c=[lerp(-.20,.10,k),.60,lerp(1.52,1.72,k)];l=[.0,.50,0];cam.fov=44}
 else if(t<C3){const k=seg(t,C2,C3);c=[lerp(1.25,.75,ss(k)),1.05,lerp(2.5,2.62,k)];l=[-.12,.50,-.2];cam.fov=54}
 else if(t<C4){const k=seg(t,C3,C4);c=[-.42,.17,lerp(1.75,1.5,k)];l=[.02,.72,-.05];cam.fov=54}
 else{const k=ss(seg(t,C4,C5));c=[lerp(.62,.42,k),lerp(1.12,1.24,k),lerp(1.95,1.85,k)];l=[.05,lerp(.30,.18,k),.35];cam.fov=52}
 const s=.004+.075*q;cam.position.set(c[0]+s*vn(t*30),c[1]+s*vn(t*30+50),c[2]);cam.up.set(.02*Math.sin(t*.8)+.08*q*vn(t*24),1,0);cam.lookAt(...l);cam.updateProjectionMatrix();gl.render(S,cam)}
// ---------- Buehne 2: Schiff kopfueber auf dem Grund
const M=new T3.Scene();M.background=new T3.Color('#0a323e');M.fog=new T3.Fog('#0a323e',18,58);M.add(new T3.HemisphereLight('#9fe0dc','#2a3a30',1.5));const su=new T3.DirectionalLight('#d9fff4',1.5);su.position.set(4,10,6);M.add(su);
{const g=new T3.PlaneGeometry(120,120,40,40),p=g.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,.5*vn(p.getX(i)*.17+9)*vn(p.getY(i)*.19)+.12*hash(i));g.computeVertexNormals();add(M,g,L(sandT),[0,0,0],[-Math.PI/2,0,0])}
const R=new T3.Group();M.add(R);{const sh=new T3.Shape();[[-7,0],[-7.4,2],[-6.6,3.2],[5.4,3.2],[7.6,2],[8.6,0]].forEach((q,i)=>i?sh.lineTo(...q):sh.moveTo(...q));const g=new T3.ExtrudeGeometry(sh,{depth:3.6,bevelEnabled:true,bevelSize:.35,bevelThickness:.5,bevelSegments:1}),u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*.12,u.getY(i)*.3);add(R,g,L(hullT),[0,2.4,-1.8]);add(R,box(15.8,.35,4.7),L(whiteT),[.4,2.55,0]);add(R,box(7,1.7,3.4),L(whiteT),[-1,1.5,0]);add(R,box(4,1.2,2.8),L(whiteT),[-1.4,.2,0]);for(let i=0;i<6;i++)add(R,box(.5,.5,.1),DRK,[-3.8+i*1.1,1.6,1.72]);for(let i=0;i<9;i++)if(i!=4)add(R,cyl(.2,.2,.1,8),DRK,[-5.6+i*1.35,4,2.32],[Math.PI/2,0,0]);
 add(R,box(.2,1.4,1),DRK,[-7.6,4.6,0]);for(let i=0;i<4;i++)add(R,box(.08,1.1,.35),YEL,[-8,4.6+.55*Math.cos(i*1.571),.55*Math.sin(i*1.571)],[i*1.571,.4,0]);add(R,box(10,.4,.3),DRK,[-.6,5.75,0]);R.rotation.z=-.05}
// Schnittfenster: Loch im Rumpf zeigt Luft oben, Wasser unten, Koch dazwischen
{const c=document.createElement('canvas');c.width=c.height=96;const x=c.getContext('2d');x.fillStyle='#c98a3c';x.fillRect(0,0,96,52);x.fillStyle='#0f5a68';x.fillRect(0,52,96,44);x.fillStyle='#6b3f24';x.beginPath();x.arc(48,38,9,0,7);x.fill();x.fillRect(36,48,24,30);x.fillStyle='rgba(15,90,104,.62)';x.fillRect(0,54,96,42);x.strokeStyle='#f4e6bd';x.lineWidth=6;x.strokeRect(3,3,90,90);const m=new T3.CanvasTexture(c);m.colorSpace=T3.SRGBColorSpace;m.magFilter=T3.NearestFilter;R.w=add(R,new T3.PlaneGeometry(2.1,2.1),new T3.MeshBasicMaterial({map:m,fog:false}),[-.2,4.15,2.45])}
for(let i=0;i<16;i++)add(M,new T3.IcosahedronGeometry(.4+hash(i)*.9,0),L(sandT),[(hash(i+3)-.5)*34,.1,4+hash(i+9)*12-6*(i%3)],[hash(i)*3,1,0]);
const m2=pt(M,500,[36,20,34],'#d6fff4',.06),ray=[...Array(5).keys()].map(i=>add(M,new T3.PlaneGeometry(1.6,26),new T3.MeshBasicMaterial({color:'#bff7ea',transparent:true,opacity:.08,side:2,depthWrite:false,fog:false}),[-9+i*4.6,14,-5-i%2*3],[0,0,-.32]));
const b2=[...Array(18).keys()].map(()=>add(M,bG,bM));
function meer(t){const k=seg(t,C1,C2),d=eio(seg(t,C1,C1+2.1)),a=lerp(.62,.12,ss(k)),r=lerp(25,15.5,ss(k));cam.fov=60;cam.position.set(Math.sin(a)*r,lerp(24,4.6,d),Math.cos(a)*r);cam.up.set(0,1,0);cam.lookAt(-.2,lerp(12,4.0,d),0);cam.updateProjectionMatrix();m2.position.y=8-t*.12;ray.forEach((q,i)=>q.material.opacity=.05+.05*Math.sin(t*1.1+i*2)**2);b2.forEach((b,i)=>{const p=(t*.2+hash(i))%1;b.position.set(3+hash(i+4)*1.2+.3*Math.sin(p*9+i),6+p*9,1.4);b.scale.setScalar(.05+.11*hash(i+8)*(.5+p))});gl.render(M,cam);return Math.round(30*d)}
// ---------- Buehne 3: unter der Luke. Seine Hand kommt ins Licht.
const U=new T3.Scene();U.background=new T3.Color('#04161b');U.fog=new T3.FogExp2('#07303a',.20);const uh=new T3.HemisphereLight('#a7c9c4','#1c3034',1.25);U.add(uh);const us=new T3.SpotLight('#fff0c4',34,12,.5,.6,1.1);us.position.set(.5,.2,1.5);U.add(us,us.target);
const uw=(w,h,p,r,x,y)=>{const t=wallT.clone();t.needsUpdate=true;t.repeat.set(x,y);add(U,new T3.PlaneGeometry(w,h,6,6),L(t,{side:2}),p,r)};uw(9,2.6,[-1.3,1.2,-3],[0,Math.PI/2,0],5,1.5);uw(9,2.6,[1.3,1.2,-3],[0,-Math.PI/2,0],5,1.5);uw(2.7,2.6,[0,1.2,-5],[0,0,0],2,1.5);uw(1.05,9,[-.85,2.4,-3],[Math.PI/2,0,0],1,5);uw(1.05,9,[.85,2.4,-3],[Math.PI/2,0,0],1,5);uw(.8,4,[0,2.4,-2.6],[Math.PI/2,0,0],1,2);
for(const[a,b,c,d]of[[.9,.1,0,-.05],[.9,.1,0,-.75],[.1,.8,-.4,-.4],[.1,.8,.4,-.4]])add(U,box(a,.12,b),YEL,[c,2.38,d]);
const uA=bone(U,SK,.085,.066),uH=Hand(SK,1);U.add(uH);const um=pt(U,300,[2.6,2.4,7]);um.position.set(0,1.2,-2);const cone=add(U,new T3.ConeGeometry(.62,2.6,14,1,true),new T3.MeshBasicMaterial({color:'#fff2c8',transparent:true,opacity:0,side:2,depthWrite:false,blending:T3.AdditiveBlending}));
const ub=[...Array(26).keys()].map(()=>add(U,bG,bM));
function unten(t){const u=t-C5,k=eo(seg(u,.05,1.15)),y=lerp(2.62,1.60,k),h=v(.03*Math.sin(t*2),y,-.36);uA.set(v(.05,3.3,-.55),h.clone().add(v(0,.02,0)));uH.position.copy(h);uH.rotation.set(-.10,.3+.12*Math.sin(t*1.5),.05);uH.curl(lerp(.55,.02,ss(seg(u,.6,1.3)))+.04*Math.sin(t*3));
 us.position.set(.55+.05*Math.sin(t*2),.15,1.3);us.target.position.copy(h).add(v(0,-.15,0));us.target.updateMatrixWorld();const d=v().subVectors(us.position,us.target.position);cone.position.copy(us.position).addScaledVector(d,-.62);cone.quaternion.setFromUnitVectors(v(0,1,0),d.normalize());
 ub.forEach((b,i)=>{const q=u-hash(i)*.35;b.visible=q>0;b.position.set(h.x+(hash(i+2)-.5)*.5,2.2-.35*hash(i+5)*q+q*q*.25,h.z+(hash(i+7)-.5)*.5);b.scale.setScalar((.008+.02*hash(i+9))*clamp(1.6-q,0,1))});um.position.y=1.2-u*.05;
 cam.fov=lerp(58,50,ss(seg(u,0,2)));cam.position.set(-.28,1.02,lerp(1.05,.85,seg(u,0,2)));cam.up.set(.03,1,0);cam.lookAt(.03,1.66,-.4);cam.updateProjectionMatrix();gl.render(U,cam)}
// ---------- Untertitel (Zeiten aus worte.py) und Anzeigen
const CAP=[[.02,'ER SITZT'],[.38,'IN EINER *LUFTBLASE.'],[1.88,'AM *MEERESGRUND.'],[3.1,''],[3.34,'ÜBER IHM'],[3.8,'*30 *METER *WASSER.'],[5.33,'DAS SCHIFF LIEGT'],[5.94,'*KOPFÜBER.'],[6.95,''],[7.17,'SEIT *60 *STUNDEN'],[8.12,'WARTET ER'],[8.8,'IM *DUNKELN.'],[9.66,''],[10.43,'DANN *HÄMMERT ETWAS'],[11.12,'GEGEN DEN RUMPF.'],[12.4,''],[13.21,'UND UNTER IHM'],[13.78,'IM WASSER'],[14.7,'GEHT EIN *LICHT AN.'],[15.95,'']];
function cap(s,y,z0){const w=s.split(' ');let z=z0;const br=()=>{X.font=`${z}px F`;return X.measureText(s.replace(/\*/g,'')).width};while(br()>880)z-=2;let x=540-br()/2;X.textAlign='left';X.lineJoin='round';const sp=X.measureText(' ').width;for(const p of[0,1]){let a=x;for(const q of w){const g=q[0]=='*',r=g?q.slice(1):q;if(!p){X.strokeStyle='rgba(0,0,0,.9)';X.lineWidth=z*.17;X.strokeText(r,a,y)}else{X.fillStyle=g?'#ffc24a':'#fff';X.fillText(r,a,y)}a+=X.measureText(r).width+sp}}}
function hud(t,m){pan(60,200,330,112);tx('LUFT',84,262,48,'#cfe9e4','left');const a=.36-.006*t;for(let i=0;i<10;i++){const n=i/10<a;X.fillStyle=n?(i==Math.floor(a*10)&&t%.8<.4?'rgba(240,120,40,.35)':'#f0862e'):'rgba(255,255,255,.14)';X.fillRect(84+i*28,276,22,20)}
 if(t>C1){pan(690,200,330,112);tx('TIEFE',718,250,38,'#cfe9e4','left');tx((t<C2?m:30)+' M',718,302,56,'#fff','left')}
 if(t>C2+.12&&t<C3){const n=Math.round(60*eo(seg(t,C2+.15,7.75)));tx(n+' STUNDEN',540,520,150,n==60?'#ffc24a':'#fff')}
 for(const h of HIT){const u=t-h;if(u>=0&&u<.34&&t<C4-.02){X.save();X.translate(540+(h==HIT[0]?0:[-230,170,-40][HIT.indexOf(h)-1]),h==HIT[0]?520:[500,560,470][HIT.indexOf(h)-1]);X.rotate([-.08,-.12,.1,-.04][HIT.indexOf(h)]);const s=1+.5*Math.exp(-u*22);X.scale(s,s);X.globalAlpha=clamp((.34-u)*9,0,1);tx('KLONK!',0,0,h==HIT[0]?190:150,'#ffc24a');X.restore()}}
 let i=-1;CAP.forEach((c,k)=>{if(t>=c[0])i=k});if(i>=0&&CAP[i][1])cap(CAP[i][1],1470,108)}
window.render=t=>{let m=30;t<C1?innen(t):t<C2?m=meer(t):t<C5?innen(t):unten(t);post(t);
 if(t>C1+2.4&&t<C2){const p=R.w.getWorldPosition(v()).project(cam),x=(p.x+1)*540,y=(1-p.y)*960,k=eo(seg(t,C1+2.4,C1+2.8)),r=175+10*Math.sin(t*7);X.lineWidth=12;X.strokeStyle='#ffc24a';X.beginPath();X.arc(x,y,r*lerp(1.8,1,k),0,TAU);X.globalAlpha=k;X.stroke();tx('ER',x,y-r-36,96,'#ffc24a');X.globalAlpha=1}
 hud(t,m);for(const q of[C1,C2,C4,C5]){const f=1-Math.abs(t-q)/.07;if(f>0){X.fillStyle=`rgba(0,0,0,${f})`;X.fillRect(0,0,W,H)}}if(t>17.65){X.fillStyle=`rgba(0,0,0,${ss(seg(t,17.65,17.98))})`;X.fillRect(0,0,W,H)}};
document.fonts.load('40px F').then(()=>{window.render(0);window.READY=true});
