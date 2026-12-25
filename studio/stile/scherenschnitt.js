const cv=document.getElementById('c'),X=cv.getContext('2d',{willReadFrequently:false}),W=1080,H=1920;
const K='#15171a',C='#f0e5ca',R='#d6321d',R2='#a92214',C2='#d5c7a4',K2='#2a2e33';
let rs=7;Math.random2=()=>{rs=(rs*1103515245+12345)&0x7fffffff;return rs/0x7fffffff};const mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return[c,c.getContext('2d')]};const[LC,L]=mk();
let tw=0,seedN=0;
// Papierlage: Formen werden zu EINEM Schnittstueck vereint, dann Schere + Schatten
function paper(fn,{sh=1,cut=true}={}){seedN++;L.setTransform(1,0,0,1,0,0);L.globalCompositeOperation='source-over';L.clearRect(0,0,W,H);L.save();fn(L);L.restore();X.save();X.setTransform(1,0,0,1,0,0);
 const b=(hash(seedN*3.3+tw*1.7)-.5);X.translate(b*3,(hash(seedN+tw*2.3)-.5)*3);
 X.translate(540,960);X.scale(1.03,1.03);X.translate(-540,-960);X.filter=(cut?'url(#cut) ':'')+(sh?`drop-shadow(${7*sh}px ${10*sh}px ${6*sh}px rgba(0,0,0,.38))`:'')||'none';X.drawImage(LC,0,0);X.restore()}
const P=(c,p,f)=>{c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.closePath();c.fillStyle=f;c.fill()};
const ci=(c,x,y,r,f,n=26)=>P(c,[...Array(n).keys()].map(i=>{const a=i/n*TAU,q=r*(1+.012*(hash(i+r)-.5)*2);return[x+Math.cos(a)*q,y+Math.sin(a)*q]}),f);
const bg=f=>{X.setTransform(1,0,0,1,0,0);X.fillStyle=f;X.fillRect(0,0,W,H)};
// kantige Scherenschnitt-Hand. Handgelenk = 0,0, zeigt nach +x. curl[4], thumb 0..1
function hand(c,x,y,rot,s,f,{curl=[0,0,0,0],spread=.13,thumb=.2,flip=1,arm=900,cuff=null,slit=null}={}){c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s*flip);
 P(c,[[-arm,-62],[-20,-50],[-20,50],[-arm,74]],f);
 P(c,[[-34,-52],[40,-86],[186,-92],[206,-40],[204,44],[180,96],[60,92],[-34,52]],f);
 const F=[[190,-68,150,46],[204,-24,176,48],[200,24,166,46],[178,68,128,42]];
 F.forEach(([bx,by,len,w],i)=>{let a=(i-1.5)*spread,px=bx-24,py=by,ww=w;const cu=curl[i],seg=[len*.5,len*.34,len*.3],k=[.25,1.25,1.05];
  for(let j=0;j<3;j++){a+=cu*k[j]*1.05;const nx=px+Math.cos(a)*(seg[j]+(j?0:24)),ny=py+Math.sin(a)*(seg[j]+(j?0:24)),n=[-Math.sin(a),Math.cos(a)],w2=ww*(j==2?.62:.9);P(c,[[px+n[0]*ww/2,py+n[1]*ww/2],[px-n[0]*ww/2,py-n[1]*ww/2],[nx-n[0]*w2/2+Math.cos(a)*(j==2?0:3),ny-n[1]*w2/2],[nx+Math.cos(a)*(j==2?16:6),ny+Math.sin(a)*(j==2?16:6)],[nx+n[0]*w2/2,ny+n[1]*w2/2]],f);if(j)ci(c,px,py,ww*.5,f,10);px=nx;py=ny;ww=w2}
  });
 const ta=-1.15+thumb*1.0;let px=52,py=-62;for(let j=0;j<2;j++){const a=ta+j*(.35+thumb*.8),l=j?74:92,w=j?46:58,n=[-Math.sin(a),Math.cos(a)],nx=px+Math.cos(a)*l,ny=py+Math.sin(a)*l,w2=w*(j?.6:.86);P(c,[[px+n[0]*w/2,py+n[1]*w/2],[px-n[0]*w/2,py-n[1]*w/2],[nx-n[0]*w2/2,ny-n[1]*w2/2],[nx+Math.cos(a)*(j?14:4),ny+Math.sin(a)*(j?14:4)],[nx+n[0]*w2/2,ny+n[1]*w2/2]],f);if(j)ci(c,px,py,w*.52,f,10);px=nx;py=ny}
 if(slit){c.strokeStyle=slit;c.lineWidth=5;for(let i=0;i<3;i++){c.beginPath();c.moveTo(150+6*i,-46+46*i);c.lineTo(196,-46+46*i);c.stroke()}}
 if(cuff){P(c,[[-150,-84],[-64,-76],[-64,80],[-150,92]],cuff);P(c,[[-arm,-88],[-176,-88],[-176,94],[-arm,102]],cuff)}c.restore()}
// ausgeschnittene Buchstaben
function word(c,s,x,y,size,f,{t=9,t0=0,st=.035,al='center',from=[0,-160],jit=1.6,track=0,max=820}={}){c.font=size+'px F';let ws=[...s].map(q=>c.measureText(q).width+track),tot=ws.reduce((a,b)=>a+b,0);if(tot>max){size*=max/tot;return word(c,s,x,y,size,f,{t,t0,st,al,from,jit,track:track*max/tot,max:1e9})}
 let px=al=='center'?x-tot/2:x;c.fillStyle=f;c.textAlign='center';c.textBaseline='alphabetic';[...s].forEach((q,i)=>{const u=clamp((t-t0-i*st)/.13);if(u>0){const e=back(u);c.save();c.translate(px+ws[i]/2+from[0]*(1-e),y+from[1]*(1-e));c.rotate(((hash(i*5+size+tw*.0)-.5)*2*jit+(hash(i+tw)-.5)*.5)*Math.PI/180);c.fillText(q,0,(hash(i*9.1+size)-.5)*size*.025);c.restore()}px+=ws[i]})}
const rays=(c,x,y,n,r0,r1,w,f,ph=0)=>{for(let i=0;i<n;i++){const a=i/n*TAU+ph+hash(i)*.08,q=w*(.6+hash(i+3)*.8);P(c,[[x+Math.cos(a-q)*r1,y+Math.sin(a-q)*r1],[x+Math.cos(a+q)*r1,y+Math.sin(a+q)*r1],[x+Math.cos(a)*r0,y+Math.sin(a)*r0]],f)}};
const shards=[...Array(34).keys()].map(i=>({a:hash(i)*TAU,v:500+hash(i+8)*1300,r:20+hash(i+4)*58,s:(hash(i+6)-.5)*14,k:i%3}));
const tex=(()=>{const[c,x]=mk();x.fillStyle='#fff';x.fillRect(0,0,W,H);const d=x.getImageData(0,0,W,H),n=d.data;for(let i=0;i<W*H;i++){const px=i%W,py=i/W|0,v=238+20*(Math.random2()-.5)+7*vn(px*.011+5)*vn(py*.009+2);n[i*4]=n[i*4+1]=n[i*4+2]=v}x.putImageData(d,0,0);x.strokeStyle='rgba(60,40,20,.10)';for(let i=0;i<420;i++){x.lineWidth=.8+hash(i)*1.2;x.beginPath();const a=hash(i+.3)*W,b=hash(i+.6)*H,q=hash(i+.9)*TAU;x.moveTo(a,b);x.quadraticCurveTo(a+Math.cos(q)*20,b+Math.sin(q)*20,a+Math.cos(q+.6)*46,b+Math.sin(q+.6)*46);x.stroke()}return c})();
