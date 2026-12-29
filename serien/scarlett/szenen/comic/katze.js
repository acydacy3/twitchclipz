// Glueckskatze als kleines 3D-Geruest aus Kugeln, gezeichnet als Tusche + Flaeche. Dadurch stimmt sie aus jeder Richtung.
// Achsen: X nach vorn, Y nach unten (Boden 0), Z zur rechten Seite der Katze. Blick psi: 0 = von rechts (laeuft nach rechts), 90 Grad = kommt auf uns zu, 180 = laeuft nach links, -90 = von hinten.
const GR_=Math.PI/180,WS='#fffaf0',WD='#aeb9e2',OG='#f58a1f',OG2='#c65a12',DG='#4a4a60',DG2='#33334a',RS='#ffa9a0';
const mm=(A,B)=>A.map(r=>[0,1,2].map(j=>r[0]*B[0][j]+r[1]*B[1][j]+r[2]*B[2][j])),mv=(A,v)=>A.map(r=>r[0]*v[0]+r[1]*v[1]+r[2]*v[2]);
const nrm=v=>{const l=Math.hypot(...v)||1;return v.map(q=>q/l)},ad=(a,b,k=1)=>a.map((q,i)=>q+b[i]*k),mix=(a,b,k)=>a.map((q,i)=>lerp(q,b[i],k));
// Ansicht: Zeilen = Bild x, Bild y, Tiefe zum Betrachter
const sicht=(psi,th=0,ro=0)=>{const c=Math.cos(psi),s=Math.sin(psi),C=Math.cos(th),S_=Math.sin(th),R=[[c,0,-s],[s*S_,C,c*S_],[s*C,-S_,c*C]];return mm([[Math.cos(ro),-Math.sin(ro),0],[Math.sin(ro),Math.cos(ro),0],[0,0,1]],R)};
const kdreh=(a,b,g=0)=>mm([[Math.cos(a),0,-Math.sin(a)],[0,1,0],[Math.sin(a),0,Math.cos(a)]],mm([[Math.cos(b),-Math.sin(b),0],[Math.sin(b),Math.cos(b),0],[0,0,1]],[[1,0,0],[0,Math.cos(g),-Math.sin(g)],[0,Math.sin(g),Math.cos(g)]]));
const cr=(p,t)=>{const n=p.length-1,i=Math.min(n-1,Math.floor(t*n)),f=t*n-i,a=p[Math.max(0,i-1)],b=p[i],c=p[i+1],d=p[Math.min(n,i+2)];return b.map((_,j)=>.5*(2*b[j]+(c[j]-a[j])*f+(2*a[j]-5*b[j]+4*c[j]-d[j])*f*f+(3*b[j]-a[j]-3*c[j]+d[j])*f*f*f))};
const bz3=(a,b,c,n=12)=>[...Array(n+1).keys()].map(i=>{const t=i/n,u=1-t;return a.map((_,j)=>u*u*a[j]+2*u*t*b[j]+t*t*c[j])});
const kette=(p,n)=>[...Array(n+1).keys()].map(i=>cr(p,i/n));
// Kamera: Projektion mit leichter Perspektive
const kam=(V,F=900)=>{const pr=v=>{const q=mv(V,v),k=F/Math.max(120,F-q[2]);return[q[0]*k,q[1]*k,k,q[2]]};
 // Ellipsoid mit Achsen M (Spalten) und Radien r -> Umrissellipse
 const el=(c,p,r,M,g,ox=0,oy=0,nur=0)=>{const B=M?mm(V,M):V,a=[0,1].map(i=>B[i].map((q,j)=>q*r[j])),Qa=a[0].reduce((s,q)=>s+q*q,0),Qb=a[0].reduce((s,q,j)=>s+q*a[1][j],0),Qd=a[1].reduce((s,q)=>s+q*q,0),m=(Qa+Qd)/2,D=Math.hypot((Qa-Qd)/2,Qb),w=Math.abs(Qb)<1e-6&&Qa>=Qd?0:Math.atan2(m+D-Qa,Qb),P0=pr(p);if(!nur)c.beginPath();else c.moveTo(P0[0]+Math.cos(w)*Math.sqrt(m+D)*P0[2],P0[1]+Math.sin(w)*Math.sqrt(m+D)*P0[2]);c.ellipse(P0[0]+ox,P0[1]+oy,Math.sqrt(m+D)*P0[2]+g,Math.sqrt(Math.max(0,m-D))*P0[2]+g,w,0,TAU);if(!nur)c.fill()};
 return{V,pr,el}};
const FN=(()=>{const c=document.createElement('canvas');c.width=BW;c.height=BH;return c.getContext('2d')})();
// Farbflaeche auf eigener Lage, Flecken darauf bleiben im Umriss
const lage=(c,fl,dr)=>{const m=c.getTransform();FN.setTransform(1,0,0,1,0,0);FN.globalCompositeOperation='source-over';FN.clearRect(0,0,BW,BH);FN.setTransform(m);fl(FN);FN.globalCompositeOperation='source-atop';dr(FN);FN.globalCompositeOperation='source-over';c.save();c.setTransform(1,0,0,1,0,0);c.drawImage(FN.canvas,0,0);c.restore()};
const glatt=(c,p,f,s,w)=>{const n=p.length,m=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];c.beginPath();c.moveTo(...m(p[n-1],p[0]));p.forEach((q,i)=>c.quadraticCurveTo(q[0],q[1],...m(q,p[(i+1)%n])));c.closePath();if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=w;c.lineJoin='round';c.stroke()}};
// ---------- Kopf. Mitte bei 0, etwa 200 breit. H = Drehung im Koerper, K0 = Kamera, O = Kopfmitte im Koerperraum, hs = Groesse
// o: auf (Augen 0..1), pup (0 Schlitz..1 rund), blick [seitlich, hoch], maul 0..1, feuer 0..1 Spiegelung, russ 0..1, ohr 0..1 angelegt, lw Strichstaerke, sorge
const MU={fl:WS,links:OG,rechts:DG,iris:'#c9dc3c',iris2:'#5d8f1c',baby:0},BUNT=[{fl:OG,links:'#ffb04a',rechts:'#ffb04a',streif:OG2},{fl:'#9aa3bb',links:'#7b84a0',rechts:'#7b84a0',streif:'#5f6885'},{fl:'#3b3b50',links:'#2c2c40',rechts:'#2c2c40'},{fl:WS,links:OG,rechts:OG},{fl:WS,links:DG,rechts:OG}].map(q=>({iris:'#8fd0f2',iris2:'#2f6fb0',baby:1,...q}));
function kopf(c,K0,H,O,hs,t,o={},teil=0){const f=o.f||MU,bb=f.baby,L=o.lw||8,q3=p=>ad(O,mv(H,p),hs),pr=p=>K0.pr(q3(p)),HV=mm(K0.V,H),tief=n=>mv(HV,n)[2],dx=o.li||1.5,E=(p,r)=>[p,r],auf=o.auf??.95,ohr=o.ohr||0;
 const sk=bb?[92,90,98]:[88,80,92],mz=bb?[66,36,16,23]:[80,40,21,27],ez=bb?0:-13;
 const T=[E([0,0,0],sk),E([-20,6,0],[80,80,88]),E([22,30,-46],[46,44,46]),E([22,30,46],[46,44,46]),E([mz[0]-8,20,0],[34,26,28]),E([mz[0],mz[1],-mz[2]],[mz[3],mz[3]*.86,mz[3]]),E([mz[0],mz[1],mz[2]],[mz[3],mz[3]*.86,mz[3]]),E([mz[0]-10,mz[1]+24+14*(o.maul||0),0],[22,20,22])];
 // Ohren: Kegel aus Fusskreis und Spitze
 const ohrf=s=>{const h=bb?-132:-158,B=[-8-10*ohr,-50,s*52],sp=[-10-46*ohr,h+58*ohr,s*(bb?80:80)+s*30*ohr],n=[...Array(14).keys()].map(i=>{const a=i/14*TAU;return pr([B[0]+18*Math.sin(a),B[1]+Math.cos(a)*s*10*1.1-Math.cos(a)*0,B[2]+Math.cos(a)*36+0])}).map((q,i)=>{const a=i/14*TAU;return pr([B[0]+20*Math.sin(a),B[1]+s*Math.cos(a)*22,B[2]+Math.cos(a)*36])}),z=pr(sp);let hu=[...n,z].sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const kr=(a,b,d)=>(b[0]-a[0])*(d[1]-a[1])-(b[1]-a[1])*(d[0]-a[0]),hf=l=>{const r=[];for(const p of l){while(r.length>1&&kr(r[r.length-2],r[r.length-1],p)<=0)r.pop();r.push(p)}r.pop();return r};return{h:[...hf(hu),...hf(hu.reverse())],z,s,inn:[[B[0]+15,B[1]+s*-14+0,s*32],[sp[0]+6,sp[1]+26,sp[2]-s*4],[B[0]+8,B[1]+16,s*80]].map(pr),d:tief([.9,-.1,s*.3])}};
 const oh=[-1,1].map(ohrf).sort((a,b)=>tief([0,0,a.s])-tief([0,0,b.s]));
 // Backenfell: drei Spitzen je Seite
 const zot=[];for(const s of[-1,1])for(const[y,l,b]of bb?[[38,16,18]]:[[22,24,20],[46,26,20]])zot.push([[8,y-b,s*78],[-14,y+l*.75,s*(82+l*.9)],[4,y+b*.9,s*62]].map(pr));
 const pol=(c,p,g,f_)=>{c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();c.fillStyle=f_;c.fill();if(g){c.strokeStyle=f_;c.lineWidth=g*2;c.lineJoin='round';c.stroke()}};
 const masse=(c,g,f_,ox=0,oy=0)=>{c.save();c.translate(ox,oy);for(const a of oh)pol(c,a.h,g,f_);for(const z of zot)pol(c,z,g,f_);c.fillStyle=f_;for(const[p,r]of T)K0.el(c,q3(p),r.map(q=>q*hs),H,g);c.restore()};
 const schn=(c,g,f_)=>{c.fillStyle=f_;for(const i of[5,6])K0.el(c,q3(T[i][0]),T[i][1].map(q=>q*hs),H,g)};
 // Punkt auf dem Schaedel aus Winkeln (az zur rechten Seite, el hoch); Rueckseite an den Rand geklemmt
 const S0=pr([0,0,0]),auf_=(az,el,k=1.01)=>{const d=[Math.cos(el*GR_)*Math.cos(az*GR_),-Math.sin(el*GR_),Math.cos(el*GR_)*Math.sin(az*GR_)];const p=pr(d.map((q,i)=>q*sk[i]*k));if(tief(d)<-.02){const u=[p[0]-S0[0],p[1]-S0[1]],l=Math.hypot(...u)||1;return[S0[0]+u[0]/l*130*hs,S0[1]+u[1]/l*130*hs]}return p};
 const ln3=(p,w,col=K)=>ink(c,p.map(pr),w,col),vor=tief([1,0,0]);
 const ohren=c=>{for(const a of oh){if(a.d>-.1){pol(c,a.inn,0,bb?'#ffc4b4':RS);const[b0,z0,b1]=a.inn;ink(c,bz(b0,mix(b0,z0,.5),z0,6),L*.8);ink(c,bz(z0,mix(b1,z0,.45),b1,6),L*.7);for(const k of[.25,.5,.75]){const p=mix(b0,b1,k);ink(c,[p,mix(p,z0,.28),mix(p,z0,.5)],L*1.2,f.fl==WS?'#fff':f.fl)}}}
 if(vor>-.2&&!bb)for(const[a,e,b,e2]of[[-3,52,-4,72],[3,50,4,68]])ink(c,bz(auf_(a,e),auf_((a+b)/2,(e+e2)/2),auf_(b,e2),5),L*.5,'#5d6a9c')};
 const augen=c=>{ for(const s of[-1,1]){const n=nrm([.90,-.03,s*.44]);if(tief(n)<.10)continue;const e=bb?[76,6,s*43]:[74,ez,s*43],w=s*(o.schraeg??(bb?-.04:.13)),lat=nrm([-n[2]*s,0,n[0]*s]),dn=[0,1,0],u=nrm(ad(lat.map(q=>q*Math.cos(w*s)),dn,-Math.sin(w*s))),v=nrm(ad(lat.map(q=>q*Math.sin(w*s)),dn,Math.cos(w*s))),a=mv(HV,u),b=mv(HV,v),p=pr(e),k=hs*p[2]*(bb?1.0:.92);
  c.save();c.transform(a[0]*k,a[1]*k,b[0]*k,b[1]*k,p[0],p[1]);const l=L/k,op=auf*(s<0?(o.aufL??1):(o.aufR??1));
  if(op<.16&&o.kniff){for(const[f_,w]of[[f.fl==WS?'#fff3df':'rgba(255,255,255,.35)',l*3.4],[0,0]])if(w){c.lineCap=c.lineJoin='round';c.strokeStyle=f_;c.lineWidth=w;c.beginPath();c.moveTo(32,-13);c.quadraticCurveTo(0,-8,-26,5);c.quadraticCurveTo(4,10,32,20);c.stroke()}ink(c,bz([39,-17],[0,-10],[-30,6],10),l*2.6);ink(c,bz([-30,5],[4,9],[36,22],10),l*2.0);ink(c,bz([-34,-12],[-8,-22],[22,-34],8),l*1.5);ink(c,bz([-34,14],[-26,24],[-8,30],6),l*.9);ink(c,bz([44,-2],[50,2],[56,2],5),l*.9);c.restore();continue}
  if(op<.16){c.lineCap='round';c.strokeStyle=f.fl==WS?'#fff3df':'rgba(255,255,255,.35)';c.lineWidth=l*2.3;c.beginPath();c.moveTo(-28,8);c.quadraticCurveTo(0,20,31,-4);c.stroke();ink(c,bz([-32,9],[0,22],[36,-9],10),l*2);for(const[x,y,x2,y2]of[[34,-4,48,2],[33,-10,46,-16],[-30,2,-38,-6]])ink(c,bz([x,y],[(x+x2)/2,(y+y2)/2-2],[x2,y2],5),l*.95);ink(c,bz([-20,-14],[2,-14],[24,-24],7),l*.8);ink(c,bz([-14,26],[4,30],[20,20],7),l*.7);c.restore();continue}
  const oh_=bb?29:27,un=bb?25:21,A=op,al=new Path2D(o.sanft?`M-31,3 C-22,${lerp(9,-28,A)} 20,${lerp(8,-29,A)} 32,1 C24,${lerp(12,25,A)} -18,${lerp(12,25,A)} -31,3 Z`:bb?`M-30,3 C-28,${lerp(8,-34,A)} 26,${lerp(6,-36,A)} 31,-1 C28,${lerp(6,33,A)} -24,${lerp(8,33,A)} -30,3 Z`:`M-32,9 C-22,${lerp(8,-oh_,A)} 14,${lerp(4,-oh_-7,A)} 33,-9 C28,${lerp(4,un-3,A)} -10,${lerp(9,un+6,A)} -32,9 Z`);
  c.lineJoin='round';c.strokeStyle=f.fl==WS?'#fff3df':'rgba(255,255,255,.25)';c.lineWidth=l*2+7;c.stroke(al);c.strokeStyle=K;c.lineWidth=l*1.3;c.stroke(al);c.save();c.clip(al);
  const B=o.blick||[0,0],ix=B[0]*9*s,iy=B[1]*6-2,g=c.createRadialGradient(ix,iy+4,3,ix,iy,34);g.addColorStop(0,'#f4f59a');g.addColorStop(.45,f.iris);g.addColorStop(1,f.iris2);c.fillStyle=bb?'#e9f4ff':f.iris2;c.fillRect(-60,-60,120,120);ell(c,ix,iy,bb?27:31,bb?28:31,g);
  if(o.feuer){c.globalAlpha=o.feuer;const F2=c.createLinearGradient(0,-20,0,26);F2.addColorStop(0,'rgba(255,120,20,0)');F2.addColorStop(1,'rgba(255,90,10,.95)');c.fillStyle=F2;c.fillRect(-60,-60,120,120);for(const[col,h]of[['#ff7a1a',1],['#ffd23f',.62],['#fff6c8',.3]]){c.fillStyle=col;c.beginPath();c.moveTo(-40,40);for(let i=0;i<=16;i++){const x=-36+i*4.5;c.lineTo(x,20-h*(i%2?9:24+10*Math.sin(t*11+i*1.7))*(1-Math.abs(x)/60))}c.lineTo(40,40);c.fill()}c.globalAlpha=1}
  const pw=lerp(3.2,17,o.pup??.45);if(bb)ell(c,ix,iy+1,17,19,K);else S(c,`M${ix},${iy-23} C${ix+pw*1.15},${iy-14} ${ix+pw*1.15},${iy+14} ${ix},${iy+23} C${ix-pw*1.15},${iy+14} ${ix-pw*1.15},${iy-14} ${ix},${iy-23} Z`,K);
  c.fillStyle='rgba(13,15,34,.38)';c.beginPath();c.ellipse(0,lerp(6,-oh_-4,A),46,13,-.12,0,TAU);c.fill();ell(c,-9+ix*.3,-10,6.5,7.5,'#fff');ell(c,11+ix*.3,9,3.4,3.4,'rgba(255,255,255,.9)');c.restore();
  if(o.sanft&&!bb)ink(c,bz([-36,6],[0,lerp(12,-58,A)],[39,1],14),l*2);else if(bb)ink(c,bz([-31,0],[0,lerp(6,-56,A)],[33,-4],14),l*1.7);else{ink(c,bz([-33,8],[lerp(-6,-4,A),lerp(-2,-oh_*2+2,A)],[41,-13],14),l*2.1);ink(c,bz([-31,9],[-36,13],[-38,19],5),l*1.2)};
  if(o.sorge)ink(c,bz([-24,-oh_-10],[-6,-oh_-15],[14,-oh_-10],6),l*1.1);c.restore()}};
 if(!teil){masse(c,L,K);masse(c,L*.6,K,L*.35*dx,L*.55*dx);
 lage(c,l=>masse(l,0,f.fl),l=>{for(const a of oh)pol(l,a.h,0,a.s<0?f.links:f.rechts);
  if(f.fl!=f.links||f.streif){const FL=bb?.9:1;for(const[s,col]of[[-1,f.links],[1,f.rechts]])if(tief([.3,-.2,s*.9])>-.35)glatt(l,(s<0?[[5,88],[7,50],[13,26],[20,2],[36,-16],[62,-20],[90,-10],[120,4],[130,50]]:[[6,88],[10,56],[16,30],[17,8],[30,-8],[52,-12],[80,-2],[118,6],[130,50]]).map(([a,e])=>auf_(s*a*FL,e)),col)}
  if(f.streif)for(const[a,e,b,e2]of[[0,46,0,78],[-14,44,-20,74],[14,44,20,74],[-66,4,-96,14],[66,4,96,14],[-66,-12,-92,-6],[66,-12,92,-6]])if(tief([Math.cos(a*GR_),0,Math.sin(a*GR_)])>.05)ink(l,bz(auf_(a,e),auf_((a+b)/2,(e+e2)/2),auf_(b,e2),6),13*hs,f.streif);
  if(o.russ)for(const[a,e,R0]of[[-46,-24,20],[-62,-12,15],[44,-28,17],[4,40,17],[-12,52,11],[66,10,16],[-40,34,13],[24,-34,12]])if(tief([Math.cos(a*GR_),0,Math.sin(a*GR_)])>.1){const p=auf_(a,e),pu=k=>[...Array(14).keys()].map(i=>{const w=i/14*TAU,R=R0*k*hs*(1+.3*Math.sin(w*3+a)+.2*Math.sin(w*5+e));return[p[0]+Math.cos(w)*R*1.35,p[1]+Math.sin(w)*R*.85]});l.globalAlpha=.28*o.russ;glatt(l,pu(1.25),'#33334d');l.globalAlpha=.42*o.russ;glatt(l,pu(.75),'#22223a');l.globalAlpha=.5*o.russ;for(let i=0;i<4;i++)ink(l,[[p[0]+(i*.5-1.1)*R0*hs,p[1]+R0*.6*hs],[p[0]+(i*.5-.7)*R0*hs,p[1]],[p[0]+(i*.5-.3)*R0*hs,p[1]-R0*.6*hs]],L*.5,'#1b1b2c');l.globalAlpha=1}
  // Schatten unter Kinn und Wange
  l.globalAlpha=.34;l.fillStyle='#5d74c8';K0.el(l,q3([10,92,0]),[80*hs,36*hs,80*hs],H,0);l.globalAlpha=1;ohren(l);augen(l)});
 }
 // Schnauze
 if(vor>-.35){const yN=bb?26:24,xN=mz[0]+mz[3]-(bb?4:2),mo=o.maul||0,yM=mz[1]+20;
  if(teil){c.save();schn(c,L*.8,K);schn(c,0,f.fl==WS||bb?(f.fl==WS?WS:f.fl):WS);K0.el(c,q3(T[4][0]),T[4][1].map(q=>q*hs),H,0);c.restore()}
  if(vor>-.1){if(mo>.03&&!teil){const m=[[xN-10,yM-6,-20],[xN-4,yM-10,0],[xN-10,yM-6,20],[xN-16,yM+14*mo,18],[xN-18,yM+34*mo,0],[xN-16,yM+14*mo,-18]].map(pr);glatt(c,m,'#5a1526',K,L*.8);glatt(c,[[xN-12,yM+16*mo,-10],[xN-10,yM+10*mo,0],[xN-12,yM+16*mo,10],[xN-16,yM+30*mo,0]].map(pr),'#ff8f8f')}
  ln3([[xN,yN+10,0],[xN-1,yN+17,0],[xN-3,mz[1]+12,0]],L*.7);for(const s of[-1,1])if(tief([.8,0,s*.5])>-.1)ln3(bz3([xN-3,mz[1]+10,0],[xN-6,yM+(bb&&!o.froh?-4:4)+mo*2,s*13],[xN-22,yM+(bb&&!o.froh?9:o.froh?-3:1),s*(bb?26:32)],8),L*.95);
  const na=[[xN-3,yN-9,-13],[xN+1,yN-10,0],[xN-3,yN-9,13],[xN,yN+3,8],[xN+2,yN+10,0],[xN,yN+3,-8]].map(pr);glatt(c,na,f.fl==WS?'#ff8c86':'#d9737c',K,L*.75);const gl=pr([xN+3,yN-6,-4]);c.fillStyle='#fff';c.beginPath();c.ellipse(gl[0],gl[1],4*hs,2.2*hs,0,0,TAU);c.fill();
  for(const s of[-1,1])for(const[y,z]of[[-4,14],[4,20],[-2,26]])if(tief([.7,0,s*.7])>.05){const p=pr([mz[0]+mz[3]*.86-z*.35,mz[1]+y,s*(z+4)]);c.fillStyle=K;c.beginPath();c.arc(p[0],p[1],L*.32,0,TAU);c.fill()}}
  for(const s of[-1,1])if(tief([.35,0,s*.93])>-.45)for(const[y,y2,l]of[[-6,-22,1],[2,6,1.1],[9,34,.95]]){const wi=3*Math.sin(t*9+y+s),p=bz3([mz[0]+8,mz[1]+y,s*32],[mz[0]+4,mz[1]+y2*.4-8,s*86*l],[mz[0]-26,mz[1]+y2+10+wi,s*(bb?112:150)*l],10).map(pr);ink(c,p,L*.95,'rgba(13,15,34,.75)');ink(c,p.map(q=>[q[0],q[1]-L*.2]),L*.5,'#fff')}}
 if(teil)return;}
// ---------- Beine: Kniebeuge in der Ebene X-Y
const ik2=(a,b,l1,l2,k)=>{const dx=b[0]-a[0],dy=b[1]-a[1],d=clamp(Math.hypot(dx,dy),Math.abs(l1-l2)+2,l1+l2-1),w=Math.atan2(dy,dx),q=Math.acos(clamp((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1))*k;return[[a[0]+Math.cos(w+q)*l1,a[1]+Math.sin(w+q)*l1],[a[0]+Math.cos(w)*d,a[1]+Math.sin(w)*d]]};
// Haltung: hu Huefte, sc Schulter, bu Buckel, ko Kopfmitte, f {vL,vR,hL,hR}: [x,y,Fersenwinkel], sw Schwanzpunkte ab Huefte [x,y,z]
const STAND={hu:[-105,-196],sc:[95,-190],bu:4,ko:[176,-272],f:{vR:[104,0,0],vL:[120,0,0],hR:[-122,0,.35],hL:[-98,0,.35]},sw:[[-150,-190,0],[-205,-150,8],[-245,-190,14],[-262,-260,10],[-240,-310,0]]};
// kleines Junges, sitzend
const SITZ_={hu:[-34,-52],sc:[30,-92],bu:6,ko:[62,-168],f:{vR:[50,0,0],vL:[62,0,0],hR:[10,0,1.2],hL:[-4,0,1.2]},sw:[[-86,-20,10],[-120,-10,30],[-140,-22,50],[-150,-40,60]]};
const hm=(a,b,k)=>{const r=x=>Array.isArray(x[0])?x[0].map((_,i)=>r([x[0][i],x[1][i]])):lerp(x[0],x[1],k),o={};for(const i in a)o[i]=i=='f'?Object.fromEntries(Object.keys(a.f).map(j=>[j,r([a.f[j],b.f[j]])])):r([a[i],b[i]]);return o};
// Galopp: ph 0..1. Sammlung (Hinterpfoten greifen unter den Bauch) und Streckung (Flug)
function galopp(ph,w=1){const p=((ph%1)+1)%1,C=Math.cos(p*TAU),str=.5-.5*C, // str 0 gesammelt, 1 gestreckt
 fuss=(off,vo,hi,ho)=>{const u=(((p-off)%1)+1)%1;if(u<.34){const v=u/.34;return[lerp(vo,hi,v),0,lerp(.1,.9,v)]}const v=(u-.34)/.66,e=ss(v);return[lerp(hi,vo,e)+10*Math.sin(v*Math.PI),-ho*Math.pow(Math.sin(v*Math.PI),.8),lerp(1.35,-.25,e)]};
 const fl=26*Math.pow(Math.max(0,Math.sin((p-.27)*TAU)),1.2)*w,hx=lerp(-72,-122,str),sx=lerp(78,112,str),hy=lerp(-176,-186,str)-fl,sy=lerp(-196,-180,str)-fl*.9;
 const f={hR:fuss(.93,75,-215,60),hL:fuss(.02,95,-200,66),vR:fuss(.52,235,-30,74),vL:fuss(.43,250,-10,84)};
 const sz=p*TAU;return{hu:[hx,hy],sc:[sx,sy],bu:lerp(34,-8,str),ko:[sx+lerp(84,104,str),sy-lerp(62,48,str)],f,sw:[[hx-50,hy-6,0],[hx-108,hy-28+14*Math.sin(sz),6],[hx-160,hy-30+26*Math.sin(sz-.8),10],[hx-212,hy-22+34*Math.sin(sz-1.6),8],[hx-256,hy-34+40*Math.sin(sz-2.3),0]]}}
// Schritt: a 0..1 je Doppelschritt
function schritt(a,H=STAND,w=52,h=34){const fu=(off,b)=>{const u=(((a-off)%1)+1)%1;if(u<.62)return[b[0]+lerp(w,-w,u/.62),0,lerp(.1,.7,u/.62)];const v=(u-.62)/.38;return[b[0]+lerp(-w,w,ss(v)),-h*Math.sin(v*Math.PI),lerp(1.1,.1,v)]},q=Math.sin(a*TAU*2);return{...H,hu:[H.hu[0],H.hu[1]+3*q],sc:[H.sc[0],H.sc[1]-3*q],ko:[H.ko[0]+3*q,H.ko[1]+4*q],f:{hR:fu(0,H.f.hR),vR:fu(.25,H.f.vR),hL:fu(.5,H.f.hL),vL:fu(.75,H.f.vL)},sw:H.sw.map((s,i)=>[s[0],s[1]+4*i*Math.sin(a*TAU+i*.6),s[2]+7*i*Math.sin(a*TAU+i*.5)])}}
// Ganze Katze. x,y Bodenpunkt unter der Mitte. o: psi,th,ro, kopf {a,b,g,...Kopfwerte}, traegt (Junges), f Farben
function katze(c,x,y,s,H,t,o={}){c.save();c.translate(x,y);c.scale(s,s);const L=(o.lw||8)/s,V=sicht(o.psi||0,o.th||0,o.ro||0),K0=kam(V,o.F||1100),f=o.f||MU,bb=f.baby,hs=o.hs||(bb?.80:.56),ho=o.kopf||{},k3=(p,z=0)=>[p[0],p[1],z];
 const hu=H.hu,sc=H.sc,mi=[(hu[0]+sc[0])/2,(hu[1]+sc[1])/2-H.bu],ko=[...H.ko,ho.z||0],nk=mix(k3(sc),ko,.55);
 const D=bb?1.18:1,R=[[hu[0]-34,hu[1]+4,0,36*D],[hu[0]+4,hu[1]+4,0,50*D],[lerp(hu[0],mi[0],.7),mi[1]*.75+hu[1]*.25+4,0,43*D],[lerp(mi[0],sc[0],.45),mi[1]*.7+sc[1]*.3+8,0,49*D],[sc[0]+2,sc[1]+6,0,49*D],[nk[0],nk[1]+6,nk[2],37*D],[ko[0]-14,ko[1]+10,ko[2],36*D]],rum=kette(R,34),bl=bb?.62:1;
 const kug=(c,q,g,ox=0,oy=0)=>K0.el(c,[q[0],q[1],q[2]],[q[3],q[3],q[3]*(q[4]||.80)],null,g,ox,oy);
 // Glieder
 const B={};for(const[n,vorn,z]of[['vL',1,-29],['vR',1,29],['hL',0,-27],['hR',0,27]]){const q=H.f[n],F=[q[0],q[1]-11],zz=z*(q[3]||1);let p;const fw=q[2]||0;
  if(vorn){const S0=[sc[0]+4,sc[1]+22],W=[F[0]-Math.sin(fw)*24-4,F[1]-Math.cos(fw)*24-2],[e,w]=ik2(S0,W,72*bl,76*bl,1),F2=[w[0]+Math.sin(fw)*24+4,w[1]+Math.cos(fw)*24+2];p=[[...S0,z*.9,33,.6],[lerp(S0[0],e[0],.6),lerp(S0[1],e[1],.6),z,25,.8],[...e,z,18.5,1],[lerp(e[0],w[0],.5),lerp(e[1],w[1],.5),zz,15.5,1],[...w,zz,12.5,1],[...F2,zz,13,1]];B[n]={p,F:F2,fw}}
  else{const S0=[hu[0]+2,hu[1]+18],h=[F[0]-Math.sin(fw+.25)*60*bl,F[1]-Math.cos(fw+.25)*60*bl],[k,g]=ik2(S0,h,80*bl,80*bl,-1),F2=[g[0]+Math.sin(fw+.25)*60*bl,g[1]+Math.cos(fw+.25)*60*bl];p=[[...S0,z*.8,46,.62],[lerp(S0[0],k[0],.55),lerp(S0[1],k[1],.55),z,37,.66],[...k,z,25,.8],[lerp(k[0],g[0],.55),lerp(k[1],g[1],.55),z,17,.9],[...g,zz,12.5,1],[lerp(g[0],F2[0],.5),lerp(g[1],F2[1],.5),zz,11.5,1],[...F2,zz,12.5,1]];B[n]={p,F:F2,fw}}
  B[n].k=kette(p.map(q=>[...q]),24);B[n].z=z;B[n].v=vorn;B[n].d=mv(V,[vorn?sc[0]:hu[0],-80,z])[2]}
 const pfo=(c,b,g,ox,oy)=>{const w=clamp(b.fw,-.3,1.3),M=[[Math.cos(w*.9),-Math.sin(w*.9),0],[Math.sin(w*.9),Math.cos(w*.9),0],[0,0,1]];K0.el(c,[b.F[0]+9*Math.cos(w),b.F[1]+9*Math.sin(w)+1,b.k[24][2]],[21,12.5,16],M,g,ox,oy)};
 const bein=(c,b,von,g,f_,ox=0,oy=0)=>{c.fillStyle=f_;for(let i=von;i<=24;i++)kug(c,b.k[i],g,ox,oy);pfo(c,b,g,ox,oy)};
 const SW=kette([[hu[0]-26,hu[1]-14,0],...H.sw],40),sr=i=>lerp(15,bb?6:9.5,i/40),sch=(c,g,f_,a=0,ox=0,oy=0)=>{c.fillStyle=f_;for(let i=a;i<=40;i++)K0.el(c,SW[i],[sr(i),sr(i),sr(i)],null,g,ox,oy)};
 const rumpf=(c,g,f_,ox=0,oy=0)=>{c.fillStyle=f_;for(const q of rum)kug(c,q,g,ox,oy);if(V[2][0]>.6&&!bb)K0.el(c,[sc[0]+12,sc[1]+44,0],[36,62,36],null,g,ox,oy)};
 const psy=V[2][0]; // wie sehr sie uns ansieht
 const fern=['vL','vR','hL','hR'].sort((a,b)=>B[a].d-B[b].d),zeig=(n)=>{const b=B[n];bein(c,b,10,L,K);bein(c,b,10,L*.4,K,L*.5,L*.6)};
 const beinfarbe=(l,b,n,dunkel)=>{const col=n=='vL'?f.links:n=='hR'?f.rechts:null;if(!col||f.baby)return;l.fillStyle=col;const e=n=='vL'?11:8;for(let i=0;i<=e;i++)kug(l,b.k[i],2);for(let i=e;i<e+4;i+=1){const q=b.k[i];kug(l,[q[0]+(i%2?8:-8),q[1],q[2],q[3]*.5,1],0)}};
 const TA=()=>{sch(c,L,K);sch(c,L*.4,K,0,L*.5,L*.6);lage(c,l=>sch(l,0,f.baby?f.fl:f.rechts),l=>{if(f.streif||!f.baby){l.fillStyle=f.streif||f.links;for(const[a,b]of f.baby?[[10,13],[20,23],[30,33]]:[[9,17],[27,31]])for(let i=a;i<=b;i++)K0.el(l,SW[i],[sr(i)+1,sr(i)+1,sr(i)+1],null,1)}if(!f.baby){l.fillStyle=WS;for(let i=37;i<=40;i++)K0.el(l,SW[i],[12,12,12],null,1)}})};
 const KO=()=>{const Hm=kdreh(ho.a||0,ho.b||0,ho.g||0);kopf(c,K0,Hm,ko,hs,t,{lw:L*.95,f,...ho});return Hm};
 const kvorn=mv(V,[ko[0]-mi[0],ko[1]-mi[1],0])[2]>-40;let Hm;
 if(psy>-.25)TA();if(!kvorn)Hm=KO();
 const halb=Math.abs(psy)>.75?0:2; // ferne Beine zuerst
 for(const n of fern.slice(0,2)){const b=B[n];bein(c,b,2,L,K);bein(c,b,2,L*.4,K,L*.5,L*.6);lage(c,l=>bein(l,b,2,0,f.fl==WS?WD:f.fl),l=>{beinfarbe(l,b,n);l.globalAlpha=f.fl==WS?.30:.45;l.fillStyle='#3a4a9c';l.fillRect(-900,-900,1800,1800);l.globalAlpha=1})}
 const nah=fern.slice(2);for(const n of nah){const b=B[n];c.fillStyle=K;for(let i=0;i<=11;i++)kug(c,b.k[i],L)}rumpf(c,L,K);rumpf(c,L*.4,K,L*.5,L*.7);for(const n of nah)zeig(n);
 // Flecken auf dem Rumpf: u entlang, w Winkel (0 oben, + rechte Seite)
 const fleck=(l,u,w,ru,rw,col,sd)=>{if(psy>.8||psy<-.8&&u>.5)return;const pt=(u,w)=>{const i=clamp(u)*34,a=rum[Math.floor(i)],b=rum[Math.min(34,Math.floor(i)+1)],q=mix(a,b,i-Math.floor(i));const N=[0,-Math.cos(w),Math.sin(w)];return[[q[0],q[1]+N[1]*q[3],q[2]+N[2]*q[3]*.8],N]};if(mv(V,pt(u,w)[1])[2]+Math.abs(psy)*.35<-.35)return;const p=[...Array(12).keys()].map(i=>{const a=i/12*TAU,r=1+.28*Math.sin(a*3+sd)+.16*Math.sin(a*5+sd*2),[q,n]=pt(u+Math.cos(a)*ru*r,w+Math.sin(a)*rw*r),z=mv(V,n)[2],P0=K0.pr(q);if(z<0){const m=K0.pr([q[0],mi[1],0]);return[P0[0]+(P0[0]-m[0])*.1,P0[1]+(P0[1]<m[1]?-20:20)*Math.min(1,-z*2)]}return P0});glatt(l,p,col)};
 lage(c,l=>{rumpf(l,0,f.fl);for(const n of nah)bein(l,B[n],0,0,f.fl)},l=>{for(const n of nah)beinfarbe(l,B[n],n);
  if(!bb){fleck(l,.28,.55,.13,.75,f.rechts,1);fleck(l,.12,-.7,.13,.8,f.rechts,2);fleck(l,.55,-.65,.12,.75,f.links,3);fleck(l,.56,.75,.10,.62,f.links,4.2);fleck(l,.04,.6,.09,.8,f.links,5);fleck(l,.76,0,.06,.8,f.rechts,2.2)}else if(f.fl==WS||f.hell){fleck(l,.5,.3,.2,1,f.links,1)}
  if(o.russ)for(const[u,w,a_,b_]of[[.18,.5,.09,.5],[.42,.1,.10,.5],[.66,.5,.08,.45],[.34,1.1,.07,.3],[.86,.3,.05,.5],[.42,-.5,.10,.5],[.70,-.6,.08,.45]]){l.globalAlpha=.34*o.russ;fleck(l,u,w,a_*1.3,b_*1.3,'#33334d',u*9);l.globalAlpha=.45*o.russ;fleck(l,u,w,a_*.7,b_*.7,'#1f1f33',u*7);l.globalAlpha=1}
  if(f.streif)for(const u of[.2,.32,.44,.56,.68])fleck(l,u,.1,.022,1.2,f.streif,u*20);
  // Bauchschatten
  l.globalAlpha=psy>.7?0:.32;l.fillStyle='#5a72c8';l.beginPath();for(const q of rum)if(q[0]<sc[0]+34)K0.el(l,[q[0],q[1]+q[3]*1.0,q[2]],[q[3]*.9,q[3]*.42,q[3]*.8],null,0,0,0,1);l.fill();l.globalAlpha=1});
 // Innenlinien: Keule, Schulter, Zehen
 for(const n of nah){const b=B[n],q=i=>K0.pr([b.k[i][0],b.k[i][1],b.k[i][2]+(b.z>0?1:-1)*b.k[i][3]*.3]);if(Math.abs(psy)<.75){const sgn=V[0][0]>0?1:-1;if(!b.v){const p0=q(0),p1=q(6);ink(c,bz([p0[0]+sgn*34,p0[1]-26],[p0[0]+sgn*66,p0[1]+18],[p1[0]+sgn*34,p1[1]+14],10),L*1.0)}else{const p0=q(1),p1=q(7);ink(c,bz([p0[0]-sgn*24,p0[1]-12],[p0[0]-sgn*36,p0[1]+22],[p1[0]-sgn*24,p1[1]+4],10),L*.95)}}
  const F3=b.F,w=clamp(b.fw,-.3,1.3);for(const z of[-5,5]){const a=K0.pr([F3[0]+27*Math.cos(w),F3[1]+27*Math.sin(w)-4,b.k[24][2]+z]),e=K0.pr([F3[0]+27*Math.cos(w)-3,F3[1]+27*Math.sin(w)+8,b.k[24][2]+z]);if(psy>-.4)ink(c,[a,mix(a,e,.5),e],L*.7)}}
 // Brustfell
 if(psy>-.3){const a=K0.pr([sc[0]+46,sc[1]+18,0]);for(let i=0;i<3;i++)ink(c,bz([a[0]-14+i*11,a[1]-16+i*3],[a[0]-10+i*11,a[1]+4],[a[0]-3+i*8,a[1]+18-(i-1)*(i-1)*7],6),L*.75)}
 if(kvorn)Hm=KO();if(psy<=-.25)TA();
 if(o.traegt){const m=ad(ko,mv(Hm,[bb?66:88,50,0]),hs);traglast(c,K0,m,o.traegt,t,L,o);kopf(c,K0,Hm,ko,hs,t,{lw:L*.95,f,...ho},1)}
 c.restore();return{K0,ko,Hm,hs,B}}
// Junges haengt am Nackenfell: Nacken m im Koerperraum der Mutter. Beinchen angezogen, Schwanz eingerollt
function traglast(c,K0,m,tr,t,L,o={}){const f=tr.f||BUNT[0],a=tr.a??.5,sw=tr.sw||0,g=tr.s||.40,Q=kdreh(a,0,sw),P3=p=>ad(m,mv(Q,p),g),el=(c,p,r,gr,ox,oy)=>K0.el(c,P3(p),r.map(q=>q*g),Q,gr,ox,oy);
 const leib=kette([[-18,34,0,34],[-22,92,0,56],[-10,160,0,62],[22,214,0,52],[52,232,0,34]],16),bei_=[[[26,96,-40,20],[62,124,-42,15],[78,150,-38,16]],[[26,96,40,20],[64,120,40,15],[82,144,36,16]],[[36,206,-46,30],[84,206,-46,19],[112,190,-40,19]],[[36,206,46,30],[86,210,44,19],[116,196,40,19]]].map((b,i)=>kette(b.map((q,j)=>[q[0],q[1]+(j?6*Math.sin(t*7+i*1.6):0),q[2],q[3]]),8)),schw=kette([[6,232,0,17],[44,268,8,14],[92,262,16,12],[118,232,14,9]],12);
 const alle=(c,gr,f_,ox=0,oy=0)=>{c.fillStyle=f_;for(const q of[...schw,...leib])el(c,q,[q[3],q[3],q[3]],gr,ox,oy)},be=(c,b,gr,f_)=>{c.fillStyle=f_;for(const q of b)el(c,q,[q[3],q[3],q[3]],gr)};
 // Nackenfalte, die im Maul steckt
 const nk=(c,gr,f_)=>{c.fillStyle=f_;for(let i=0;i<=8;i++){const u=i/8;el(c,[-4-6*u,-6+46*u,0],[lerp(17,34,u),16,lerp(20,42,u)],gr)}};
 for(const i of[0,2]){be(c,bei_[i],L,K);be(c,bei_[i],0,f.fl)}
 alle(c,L,K);alle(c,L*.4,K,L*.4,L*.6);lage(c,l=>alle(l,0,f.fl),l=>{if(f.streif)for(const i of[4,7,10,13]){const q=leib[i];l.fillStyle=f.streif;el(l,[q[0]-20,q[1],q[2]],[q[3],7,q[3]*1.02],0)}else if(f.fl==WS||f.hell){l.fillStyle=f.links;el(l,[-40,110,20],[40,44,50],0)}l.fillStyle='#fff6e6';if(f.streif)el(l,[34,150,0],[34,70,34],0)});
 for(const i of[1,3]){be(c,bei_[i],L,K);be(c,bei_[i],0,f.fl);const e=bei_[i][8];c.fillStyle='#fff6e6';if(f.streif)el(c,e,[13,13,13],0)}
 nk(c,L,K);kopf(c,K0,mm(Q,kdreh(0,tr.b??.12,tr.g||0)),P3([44,62,0]),g*.98,t,{lw:L*.8,f,auf:tr.auf??.9,pup:.8,blick:tr.blick,ohr:.12,maul:tr.maul||0});nk(c,0,f.fl);for(const z of[-9,3,14]){const a=K0.pr(P3([14,0,z])),b=K0.pr(P3([8,34,z*1.9]));ink(c,[a,mix(a,b,.5),b],L*.6,f.streif||K)}}
// Schattenseite und Glutrand: Licht kommt aus Richtung (lx,ly)
function lichtfig(c,fn,{lx=-1,ly=-.5,sch=28,rim=9,rc='#ffb52e',sc='rgba(58,78,178,.40)',pat=DS,ab=10}={}){const m=c.getTransform(),l=Math.hypot(lx,ly)||1,ux=lx/l,uy=ly/l,I=q=>{q.setTransform(1,0,0,1,0,0)};I(A);A.clearRect(0,0,BW,BH);A.setTransform(m);fn(A);
 const maske=(a,b,f)=>{I(M);M.globalCompositeOperation='source-over';M.clearRect(0,0,BW,BH);M.drawImage(A.canvas,a*ux,a*uy);M.globalCompositeOperation='destination-out';M.drawImage(A.canvas,b*ux,b*uy);M.globalCompositeOperation='source-in';M.fillStyle=f;M.fillRect(0,0,BW,BH);M.globalCompositeOperation='source-over';const sx_=b*ux,sy_=b*uy;if(sx_>0)M.clearRect(0,0,sx_+2,BH);else M.clearRect(BW+sx_-2,0,4-sx_,BH);if(sy_>0)M.clearRect(0,0,BW,sy_+2);else M.clearRect(0,BH+sy_-2,BW,4-sy_);I(A);A.globalCompositeOperation='source-atop';A.drawImage(M.canvas,0,0);A.globalCompositeOperation='source-over'};
 // Schatten: Figur minus zum Licht verschobene Figur
 if(sch){maske(0,sch*1.0,pat);maske(0,sch*.55,sc)}if(rim)maske(-ab,-ab-rim,rc);
 c.save();I(c);c.drawImage(A.canvas,0,0);c.restore()}
