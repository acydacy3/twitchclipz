// Pixel-Art: 270x480 Bildpunkte, jeder Punkt vierfach vergroessert, keine Kantenglaettung. Animation auf 12 B/s.
const cv=document.getElementById('c'),X=cv.getContext('2d'),w=270,h=480,G=11.08;window.DUR=16.8;
const lo=document.createElement('canvas');lo.width=w;lo.height=h;const Lc=lo.getContext('2d',{willReadFrequently:true}),img=Lc.createImageData(w,h),B=new Uint32Array(img.data.buffer),E=new Float32Array(w*h);
const hx=s=>{const n=parseInt(s,16);return(255<<24|(n&255)<<16|(n>>8&255)<<8|n>>16)>>>0};
const P={k:'0b0d1a',n0:'10162b',n1:'172444',n2:'1d3a5f',n3:'27587a',n4:'3b8595',n5:'6fbdb0',n6:'c4ecd0',w:'f7f5e4',r0:'2f1424',r1:'5c2230',r2:'98362f',r3:'cf5b34',r4:'ee9a46',y0:'a8651f',y1:'e0a22c',y2:'ffd54a',y3:'fff2a8',s0:'3b1f1f',s1:'6a3a2a',s2:'94573a',s3:'bd7d50',f1:'c98a68',f2:'f0be94',g1:'4d5568',g2:'8790a0',g3:'c6cdd2',o0:'7c2620',o1:'c8432a',o2:'f07238',v:'1f7a5a',b1:'7a5230',b2:'b98a4c',b3:'e2bd78',b0:'4b3126',m:'7a1f2c'};for(const k in P)P[k]=hx(P[k]);
const BY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(v=>(v+.5)/16),by=(x,y)=>BY[(y&3)*4+(x&3)];
const F=Math.floor,px=(x,y,c)=>{x=F(x);y=F(y);if(x>=0&&y>=0&&x<w&&y<h)B[y*w+x]=c};
const R=(x,y,a,b,c)=>{x=F(x);y=F(y);const x1=Math.min(w,x+F(a)),y1=Math.min(h,y+F(b));for(let j=Math.max(0,y);j<y1;j++)for(let i=Math.max(0,x);i<x1;i++)B[j*w+i]=c};
// schattierte Ellipse: drei bis vier Toene, gerasterte Uebergaenge
const el=(cx,cy,rx,ry,C,{lx=-.5,ly=-.7,k=P.k,ol=1}={})=>{const A=Array.isArray(C)?C:[C];cx=F(cx);cy=F(cy);const a=rx+ol,b=ry+ol;for(let y=-Math.ceil(b);y<=b;y++)for(let x=-Math.ceil(a);x<=a;x++){const q=x*x/(rx*rx)+y*y/(ry*ry);if(q<=1){const nz=Math.sqrt(1-q),d=clamp((x/rx*lx+y/ry*ly+nz*.75)*.62+.36);px(cx+x,cy+y,A.length>1?A[Math.min(A.length-1,F(d*(A.length-.01)+(by(cx+x,cy+y)-.5)*.55)<0?0:F(d*(A.length-.01)+(by(cx+x,cy+y)-.5)*.55))]:A[0])}else if(ol&&x*x/(a*a)+y*y/(b*b)<=1)px(cx+x,cy+y,k)}};
const pg=(p,c)=>{let y0=1e9,y1=-1e9;p.forEach(q=>{y0=Math.min(y0,q[1]);y1=Math.max(y1,q[1])});for(let y=Math.max(0,F(y0));y<=Math.min(h-1,y1);y++){const xs=[];for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length];if((a[1]<=y+.5)!=(b[1]<=y+.5))xs.push(a[0]+(y+.5-a[1])/(b[1]-a[1])*(b[0]-a[0]))}xs.sort((a,b)=>a-b);for(let i=0;i+1<xs.length;i+=2)for(let x=Math.max(0,Math.round(xs[i]));x<Math.min(w,Math.round(xs[i+1]));x++)B[y*w+x]=c}};
const cap=(a,b,r,f)=>{const dx=b[0]-a[0],dy=b[1]-a[1],L=dx*dx+dy*dy||1;for(let y=F(Math.min(a[1],b[1])-r-1);y<=Math.max(a[1],b[1])+r+1;y++)for(let x=F(Math.min(a[0],b[0])-r-1);x<=Math.max(a[0],b[0])+r+1;x++){const u=clamp(((x+.5-a[0])*dx+(y+.5-a[1])*dy)/L),qx=x+.5-a[0]-u*dx,qy=y+.5-a[1]-u*dy,d=Math.hypot(qx,qy);if(d<=r)px(x,y,typeof f=='function'?f(qx/r,qy/r,x,y):f)}};
const tone=A=>(nx,ny,x,y)=>{const d=clamp(.62-ny*.38-nx*.22),i=F(d*(A.length-.01)+(by(x,y)-.5)*.5);return A[clamp(i,0,A.length-1)]};
const limb=(pts,r,A,ol=1.2)=>{for(let i=1;i<pts.length;i++)cap(pts[i-1],pts[i],r+ol,P.k);for(let i=1;i<pts.length;i++)cap(pts[i-1],pts[i],r,A.length?tone(A):A)};
const bz=(a,b,c,n=9)=>[...Array(n+1).keys()].map(i=>{const t=i/n,u=1-t;return[u*u*a[0]+2*u*t*b[0]+t*t*c[0],u*u*a[1]+2*u*t*b[1]+t*t*c[1]]});
const SK=[P.s0,P.s1,P.s2,P.s3],YE=[P.y0,P.y1,P.y2,P.y3],SU=[P.o0,P.o1,P.o2],GR=[P.g1,P.g2,P.g3];
function hand(x,y,dir,s,A,curl=.1,flip=1,part=3){const c=Math.cos(dir),n=Math.sin(dir),T=(u,v)=>[x+(u*c-v*flip*n)*s,y+(u*n+v*flip*c)*s];
 const seg3=(bx,b0,L,a,cu)=>{const q=[[bx,b0]];let ang=a;for(const l of[.42,.33,.27]){ang+=cu;const p=q[q.length-1];q.push([p[0]+Math.cos(ang)*L*l,p[1]+Math.sin(ang)*L*l])}return q.map(p=>T(...p))};
 const fi=[[24,-15,40,-.24],[28,-5,46,-.07],[27,6,42,.10],[23,15,33,.28]].map(([a,b,l,g],i)=>seg3(a,b,l,g*(1-curl*.7),curl*(1.05+.05*i))),th=seg3(4,-15,34,-.95+curl*.5,curl*.55+.12),r=5.2*s;
 const ol=Math.max(1,1.3*Math.min(1,s));for(const f of[...fi,th])for(let i=1;i<f.length;i++)cap(f[i-1],f[i],r+ol,P.k);cap(T(2,0),T(20,0),17*s+ol,P.k);
 cap(T(2,0),T(20,0),17*s,tone(A));fi.forEach((f,j)=>{for(let i=1;i<f.length;i++)cap(f[i-1],f[i],r+(s>.9?.9:.4),A[0]);for(let i=1;i<f.length;i++)cap(f[i-1],f[i],r,tone(A.slice(1)))});for(let i=1;i<th.length;i++)cap(th[i-1],th[i],r+.4,A[0]);for(let i=1;i<th.length;i++)cap(th[i-1],th[i],r,tone(A.slice(1)))}
// Text
const TX=document.createElement('canvas');TX.width=w;TX.height=40;const tc=TX.getContext('2d',{willReadFrequently:true});
function text(s,x,y,z,c,{al='l',sh=P.k}={}){tc.clearRect(0,0,w,40);tc.font=z+'px F';tc.textBaseline='top';tc.fillStyle='#fff';const W=Math.round(tc.measureText(s).width);if(al=='c')x-=W>>1;if(al=='r')x-=W;const pl=s.replace(/Ü/g,'U').replace(/Ä/g,'A').replace(/Ö/g,'O');tc.fillText(pl,0,4);[...s].forEach((q,i)=>{if('ÄÖÜ'.includes(q)){const u=z/8,a=tc.measureText(pl.slice(0,i)).width;tc.fillRect(Math.round(a+u*1.2),0,Math.ceil(u*1.6),2);tc.fillRect(Math.round(a+u*4.4),0,Math.ceil(u*1.6),2)}});const d=tc.getImageData(0,0,Math.min(w,W+2),40).data,ww=Math.min(w,W+2);for(let j=0;j<40;j++)for(let i=0;i<ww;i++)if(d[(j*ww+i)*4+3]>120){if(sh!==null){px(x+i+z/8,y+j-4+z/8,sh)}}for(let j=0;j<40;j++)for(let i=0;i<ww;i++)if(d[(j*ww+i)*4+3]>120)px(x+i,y+j-4,c)}
// Dialogkasten wie im Rollenspiel, Schreibmaschine folgt der Stimme
const BOX=[[0,1.55,['EINE HAND','IM WRACK.'],[[0,9],[.58,1.0]],0],[1.55,4.2,['DER TAUCHER HÄLT','SIE FÜR DIE','EINES TOTEN.'],[[1.62,2.3],[2.3,2.75],[2.78,3.3]],2],[4.25,8.3,['SEIT 60 STUNDEN','LIEGT DAS SCHIFF','KOPFÜBER AUF DEM','MEERESGRUND.'],[[4.3,5.1],[5.3,6.05],[6.14,6.8],[6.9,7.3]],9],[8.45,10.3,['ER GREIFT','NACH IHR.'],[[8.52,8.95],[9.02,9.45]],9],[11.68,13.45,['UND DIE HAND','GREIFT ZURÜCK!'],[[11.7,12.3],[12.38,13.0]],1],[14.3,16.9,['DER SCHIFFSKOCH','LEBT.'],[[14.4,14.95],[15.02,15.3]],1]];
function box(t){const b=BOX.find(q=>t>=q[0]&&t<q[1]);if(!b)return;const n=b[2].length,pair=n>3?(t<6.1?[0,1]:[2,3]):n==3?[0,1,2]:[0,1],H=18+pair.length*20,o=F(14*(1-eo(seg(t,b[0]-.02,b[0]+.12)))),y=384-H+o,x=12,W=218;R(x-1,y-1,W+2,H+2,P.k);R(x,y,W,H,P.w);R(x+2,y+2,W-4,H-4,P.n0);R(x+3,y+3,W-6,1,P.n2);for(const[a,c]of[[x,y],[x+W-1,y],[x,y+H-1],[x+W-1,y+H-1]])px(a,c,P.k);
 pair.forEach((li,i)=>{const[a,e]=b[3][li],s=b[2][li],k=a==0?s.length:Math.ceil(clamp((t-a)/(e-a))*s.length);if(t>=a||a==0)text(s.slice(0,k),x+10,y+12+i*20,s.length>14?12.6-.6:14.4-.4,li==b[4]?P.y2:P.w)});if(F(t*3)%2)pg([[x+W-14,y+H-9],[x+W-6,y+H-9],[x+W-10,y+H-4]],P.y2)}
// Gesichter
function eye(x,y,r,lx,ly,o,pu=.45){if(o<.15){R(x-r,y,r*2+1,Math.max(1,r*.3),P.k);return}el(x,y,r,r*o,P.w);el(x+lx*r*.5,y+ly*r*.45,r*pu,r*pu*Math.min(1,o*1.3),P.k,{ol:0});R(x+lx*r*.5-r*.25,y+ly*r*.45-r*.3,Math.max(1,r*.25),Math.max(1,r*.25),P.w)}
function diver(x,y,t,o={}){const{look=[.6,0],open=1,mouth=0,kick=5}=o,k=Math.sin(t*kick),k2=Math.sin(t*kick+2.6);
 for(let i=0;i<26;i++){const u=i/25;px(x-16-u*50+3*Math.sin(u*7+t),y-14-u*90,P.y1);px(x-15-u*50+3*Math.sin(u*7+t),y-14-u*90,P.y0)}
 for(const q of[k,k2]){const kn=[x-66,y+26+q*5],ft=[x-86,y+24+q*12];limb([[x-46,y+24],kn,ft],4,SU);pg([[ft[0]+2,ft[1]-4],[ft[0]-20,ft[1]-7+q*7],[ft[0]-22,ft[1]+4+q*7],[ft[0]+2,ft[1]+4]],P.n4);pg([[ft[0],ft[1]],[ft[0]-20,ft[1]-1+q*7],[ft[0]-21,ft[1]+3+q*7],[ft[0]+2,ft[1]+4]],P.n3)}
 limb([[x-12,y+15],[x-30,y+20],[x-47,y+24]],9,SU);limb([[x-18,y+3],[x-44,y+9]],7,GR);R(x-31,y+1,3,14,P.k);
 el(x,y,22,21,YE);el(x+6,y,16,15,P.n2);el(x+6,y+1,13,13,[P.f1,P.f2],{ol:0});eye(x+2,y-2,4.4,look[0],look[1],open);eye(x+13,y-2,4.4,look[0],look[1],open);R(x-1,y-9,6,2,P.b0);R(x+11,y-9,6,2,P.b0);
 if(mouth>1)el(x+8,y+8,4,4,P.m);else if(mouth>0)el(x+8,y+8,2,3,P.m);else R(x+5,y+8,6,1,P.k);
 R(x-2,y-13,4,1,P.w);R(x-4,y-12,2,3,P.w);el(x-20,y+3,4,5,YE);R(x-2,y-30,15,8,P.k);R(x-1,y-29,13,6,P.g1);R(x-1,y-29,13,2,P.g2);R(x+12,y-29,3,6,P.y3)}
function light(fn){for(let y=0;y<h;y++)for(let x=0;x<w;x++)E[y*w+x]=fn(x,y)}
// Dunkelheit in Stufen mit Raster: Farbe Richtung Nachtblau
function shade(steps=5){for(let i=0;i<w*h;i++){const y=i/w|0,x=i-y*w,q=clamp(Math.floor(clamp(E[i])*steps+by(x,y)*.95)/steps),c=B[i],r=c&255,g=c>>8&255,b=c>>16&255;B[i]=(255<<24|(12+(b-12)*q+14*(1-q)&255)<<16|(8+(g-8)*q+4*(1-q)&255)<<8|(6+(r-6)*q&255))>>>0}}
const cone=(x,y,ax,ay,a,wd=.33,len=230)=>{const f=Math.atan2(ay,ax),d=Math.atan2(y,x)-f,r=Math.hypot(x,y),da=Math.abs(Math.atan2(Math.sin(d),Math.cos(d)));return da<wd?a*clamp(1.5-1.1*da/wd)*clamp(1.35-r/len):0};
function plates(x0,y0,x1,y1,sx=0){R(x0,y0,x1-x0,y1-y0,P.n3);for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){const u=((x+F(sx))%54+54)%54,v=(y-y0)%46;if(u==0||v==0)px(x,y,P.n2);else if(u==1||v==1)px(x,y,P.n4);else if((u==5||u==50)&&(v==5||v==41))px(x,y,P.n1);else{const q=hash(F((x+sx)/3)*7.1+F(y/3)*13.7);if(q>.93)px(x,y,P.r2);else if(q>.88)px(x,y,P.n2)}}}
const pipe=(y,r=6)=>{R(0,y-1,w,r+2,P.k);R(0,y,w,r,P.r3);R(0,y,w,1,P.r4);R(0,y+r-2,w,2,P.r1);for(let x=22;x<w;x+=70){R(x,y-2,7,r+4,P.k);R(x+1,y-1,5,r+2,P.r2)}};
const motes=(t,n=40,y0=0,y1=h)=>{for(let i=0;i<n;i++){const x=(hash(i)*w+t*(3+hash(i+9)*7))%w,y=y0+(hash(i+3)*(y1-y0)+t*(2+4*hash(i+5)))%(y1-y0);px(x,y,hash(i+7)>.6?P.n6:P.n5)}};
const bub=(x,y,r)=>{if(r<1.2){px(x,y,P.n6);return}for(let a=0;a<26;a++){const q=a/26*TAU;px(x+Math.cos(q)*r,y+Math.sin(q)*r,P.n6)}px(x-r*.4,y-r*.4,P.w)};
let SH=[0,0];
// 1: Nahaufnahme der Hand
function s1(t){plates(0,0,w,h,t*3);pipe(66,9);R(132,0,64,66,P.n1);R(128,0,5,72,P.k);R(195,0,5,72,P.k);const sw=5*Math.sin(t*2.6),hx0=163+sw,hy=178+3*Math.sin(t*1.7);limb(bz([166,-10],[170,70],[hx0,hy-22]),17,SK,1.6);hand(hx0,hy-6,1.62-sw*.012,1.75,SK,.13+.05*Math.sin(t*2.2),-1);motes(t,60);
 const a=lerp(.35,1,eo(seg(t,0,.25)));light((x,y)=>.10+cone(x+70,y-250+30*Math.sin(t*1.2),1,-.12,1.25*a,.44,380));shade()}
// 2: Taucher entdeckt die Hand
function s2(t){const u=t-1.55;plates(0,0,w,h,30+u*8);pipe(96,7);R(178,0,52,96,P.n1);R(174,0,5,101,P.k);R(229,0,5,101,P.k);const sw=3*Math.sin(t*2.2),X0=lerp(-30,74,eo(seg(u,0,.6))),Y0=222+3*Math.sin(t*2);limb(bz([204,-6],[207,60],[203+sw,128]),8,SK);hand(203+sw,134,1.62,.85,SK,.15,-1);R(0,292,w,190,P.n1);R(0,292,w,2,P.n4);for(let x=0;x<w;x+=36)R(x,294,2,186,P.n0);
 diver(X0,Y0,t,{look:[.8,-.4],open:t>2.75?.5:t%1.6<.1?0:1});limb(bz([X0-8,Y0+20],[X0+6,Y0+46],[X0+30,Y0+40]),5,SU);hand(X0+34,Y0+39,-.2,.52,YE,.2,1);motes(t);
 for(let i=0;i<4;i++){const p=(t*.6+i*.29)%1.2;bub(X0+22+4*Math.sin(p*9+i),Y0-30-p*80,1+i%3)}
 light((x,y)=>.17+cone(x-X0-14,y-Y0+26,203-X0,140-Y0,1.2,.42,260)+(Math.hypot(x-X0,y-Y0)<42?.6*(1-Math.hypot(x-X0,y-Y0)/70):0));shade();
 const th=seg(t,2.55,2.66);if(th>0&&t<4.1){const o=F(-4*(1-th));const x=106,y=122+o;el(x,y,25,21,P.w);R(x-12,y+20,7,5,P.k);R(x-11,y+20,5,4,P.w);R(x-18,y+27,4,4,P.k);R(x-17,y+28,2,2,P.w);el(x,y-3,12,11,[P.g3,P.w],{ol:1});R(x-7,y+6,14,8,P.k);R(x-6,y+6,12,7,P.w);R(x-3,y+9,1,4,P.k);R(x+1,y+9,1,4,P.k);el(x-5,y-2,3,3,P.k,{ol:0});el(x+5,y-2,3,3,P.k,{ol:0})}}
// 3: Kamera faehrt vom Wasserspiegel auf 30 m
function ship(ox,oy,t){const S=p=>p.map(([a,b])=>[ox+a,oy+b]);pg(S([[-104,34],[-110,4],[-101,-24],[-84,-38],[60,-38],[92,-20],[112,34]]),P.k);pg(S([[-102,33],[-108,4],[-100,-22],[-83,-36],[59,-36],[90,-19],[110,33]]),P.r2);pg(S([[-83,-36],[59,-36],[74,-28],[-93,-28]]),P.r3);pg(S([[-104,20],[-106,10],[100,10],[105,20]]),P.w);R(ox-62,oy-41,96,4,P.r1);
 pg(S([[-58,33],[52,33],[44,62],[16,64],[14,82],[-34,82],[-36,64],[-52,62]]),P.k);pg(S([[-56,33],[50,33],[42,60],[14,62],[12,80],[-32,80],[-34,62],[-50,60]]),P.g3);pg(S([[-50,56],[43,56],[42,60],[14,62],[12,80],[-32,80],[-34,62],[-50,60]]),P.g2);for(const x of[-42,-24,-6,12,30]){R(ox+x,oy+40,9,9,P.k);R(ox+x+1,oy+41,7,7,P.n2)}for(const x of[-24,-8]){R(ox+x,oy+66,11,8,P.k);R(ox+x+1,oy+67,9,6,P.n2)}
 for(let i=0;i<9;i++)R(ox-88+i*20,oy-12,5,5,P.k);R(ox+18,oy-12,5,5,F(t*6)%5?P.y2:P.y0);
 R(ox-122,oy-14,14,3,P.k);const q=F(t*3)%3;R(ox-125,oy-24+q*3,5,22-q*6,P.y1);R(ox-125,oy-24+q*3,1,22-q*6,P.y3)}
function s3(t){const cam=F(lerp(0,640,eio(seg(t,4.35,6.3)))),y0=150-cam;for(let y=0;y<h;y++){const d=clamp((y-y0)/760),C=[P.n5,P.n4,P.n3,P.n2,P.n1];for(let x=0;x<w;x++)B[y*w+x]=y<y0?(y<y0-60+8*Math.sin(x*.05)?P.y3:P.r4):C[clamp(F(d*4.3+(by(x,y)-.5)*.9),0,4)]}
 if(y0>0){el(200,y0-70,22,22,[P.y2,P.y3],{ol:0});for(let x=0;x<w;x++){const k=F(3*Math.sin(x*.09+t*4)+2*Math.sin(x*.23-t*3));R(x,y0+k,1,3,P.w);R(x,y0+k+3,1,3,P.n6)}}
 for(let i=0;i<5;i++)for(let y=Math.max(0,y0+8);y<h;y++){const x=20+i*62-(y-y0)*.35+8*Math.sin(t+i);for(let k=0;k<16;k++)if(by(x+k|0,y)>.62+(y-y0)/1500)px(x+k,y,P.n5)}
 const gy=y0+800;ship(136,gy-74,t);
 for(let x=0;x<w;x++){const k=gy+F(4*Math.sin(x*.04)+2*Math.sin(x*.13));for(let y=Math.max(0,k);y<h;y++)B[y*w+x]=y==k?P.b3:by(x,y)>(y-k)/120+.25?P.b2:P.b1}for(let i=0;i<18;i++)R(hash(i)*w,gy+14+hash(i+4)*110,5+hash(i)*7,1,P.b0);
 for(let i=0;i<7;i++){const d=i%2?1:-1,x=((hash(i)*400+d*t*(14+i*3))%330+330)%330-30,y=y0+230+i*78+4*Math.sin(t*3+i);el(x,y,5,3,[P.n4,P.n6]);pg([[x-d*5,y],[x-d*10,y-3],[x-d*10,y+3]],P.n5);px(x+d*3,y-1,P.k)}
 motes(t,50);for(let i=0;i<8;i++){const p=(t*.35+hash(i))%1;bub(150+hash(i+2)*40+4*Math.sin(p*12),gy-116-p*180,1+hash(i)*3)}
 light((x,y)=>lerp(1,.80,seg(t,4.4,6.3))-.25*Math.max(0,Math.abs(y-250)/480));shade(6);
 // Anzeigen wie im Spiel
 const n=Math.round(60*eo(seg(t,4.4,5.4)));if(t>4.4){R(63,44,144,36,P.k);R(64,45,142,34,P.n0);text(n+' STD',136,54,20,t>5.4&&F(t*8)%2&&t<6?P.w:P.y2,{al:'c'})}
 const m=Math.round(30*eio(seg(t,4.35,6.3)));R(8,100,14,172,P.k);R(10,102,10,168,P.n0);R(10,102,10,168*m/30,P.n5);for(let i=0;i<=6;i++)R(22,102+i*28-(i?1:0),5,2,P.w);text(m+' M',28,F(96+168*m/30),14,P.w)}
// 4: Querschnitt. Raum bleibt schwarz, bis die Hand zugreift
function cook(x,y,t,o={}){const{look=[0,0],open=1,mouth=0,s=1}=o;limb([[x,y+16*s],[x,y+34*s]],9*s,SK);el(x-20*s,y+2*s,4*s,6*s,SK);el(x+20*s,y+2*s,4*s,6*s,SK);el(x,y,20*s,21*s,SK);for(let yy=-22*s;yy<-6*s;yy++)for(let xx=-21*s;xx<=21*s;xx++)if(xx*xx/(21*21*s*s)+yy*yy/(22.5*22.5*s*s)<=1&&yy<-9*s-3*s*Math.cos(xx/(21*s)*2.6))px(x+xx,y+yy,by(F(xx),F(yy))>.86&&yy<-14*s?P.g1:P.k);
 eye(x-8*s,y+1*s,5*s,look[0],look[1],open,.42);eye(x+8*s,y+1*s,5*s,look[0],look[1],open,.42);cap([x-13*s,y-7*s],[x-5*s,y-9*s],1.1*s,P.k);cap([x+13*s,y-7*s],[x+5*s,y-9*s],1.1*s,P.k);el(x,y+7*s,3*s,2*s,[P.s1,P.s2],{ol:0});
 if(mouth==2){const sm=[];for(let i=0;i<=8;i++)sm.push([x-9*s+i*2.25*s,y+(10.5+1.6*Math.sin(i/8*Math.PI))*s]);const lo2=[];for(let i=8;i>=0;i--)lo2.push([x-9*s+i*2.25*s,y+(10.5+7*Math.sin(i/8*Math.PI))*s]);const mp=[...sm,...lo2];for(const[a,b]of[[-1,0],[1,0],[0,-1],[0,1]])pg(mp.map(q=>[q[0]+a*1.4,q[1]+b*1.4]),P.k);pg(mp,P.m);pg([...sm,...lo2.map(q=>[q[0],q[1]-(q[1]-y-10.5*s)*.5])],P.w)}else if(mouth==1)el(x,y+13*s,3.4*s,4*s,P.m);else R(x-4*s,y+13*s,8*s,Math.max(1,s),P.k)}
function water(x0,x1,y,yb,t,A){for(let x=x0;x<x1;x++){const k=F(y+1.5*Math.sin(x*.12+t*3)+A*Math.sin(x*.3-t*14));for(let q=k;q<yb;q++)if(q-k<2)px(x,q,P.n6);else if(by(x,q)>.45||q-k<4)px(x,q,q-k<5?P.n5:P.n4)}}
function s4(t){const u=t-G,af=u>=0,z=0,lit=af?clamp(u<.35?(hash(F(u*30))>.4?1:.3):1):0;plates(0,0,w,h,12);
 R(84,34,166,152,P.k);R(87,37,160,146,P.y1);for(let x=87;x<247;x++)for(let y=37;y<183;y++)if((F((x-87)/12)&1)?by(x,y)>.25:by(x,y)>.8)px(x,y,P.y2);R(104,37,3,16,P.b0);R(136,37,3,16,P.b0);R(98,52,48,4,P.b1);R(98,52,48,1,P.b2);R(206,37,3,26,P.b0);R(196,62,40,4,P.b1);
 const cx=lerp(196,190,af?1:0),cy=112+1.5*Math.sin(t*2.1);cook(cx,cy,t,{look:af?[-.6,.9]:[-.6,.8],open:af?1.15:.6,mouth:af?1:0});
 const hp=kf(t,[[0,[168,236]],[G-.5,[168,238]],[G-.14,[172,230],eio],[G,[156,243],ei],[G+.2,[150,248],eo],[13.6,[153,244]]]),sw=af?0:2.4*Math.sin(t*1.8);hp[0]+=sw;
 limb([[cx-12,cy+32],[cx+14,cy+32]],9,[P.n3,P.n4]);const arm=()=>limb(bz([cx-16,cy+36],[af?174:170,205],[hp[0]+(af?5:0),hp[1]-7]),5.5,SK);
 R(148,183,42,18,P.n2);water(87,247,146,183,t,af?3*Math.exp(-u*2):0);R(144,183,5,18,P.k);R(189,183,5,18,P.k);R(84,183,61,4,P.k);R(193,183,57,4,P.k);R(0,200,144,4,P.k);R(194,200,80,4,P.k);
 pipe(208,5);if(!af)arm();R(0,312,w,170,P.n1);R(0,312,w,2,P.n5);for(let x=10;x<w;x+=36)R(x,314,2,170,P.n0);
 const dx=kf(t,[[8.4,46],[9.2,50],[G-.1,64],[G+.15,50,eo],[G+.7,58,eio],[13.6,58]]),dy=258+2*Math.sin(t*2.3);
 diver(dx,dy,t,{look:af&&u<1.2?[.2,0]:[.85,-.2],open:af?1.15:t%1.7<.1?0:1,mouth:af?2:t>9.8?1:0,kick:af&&u<1.2?20:5});
 const re=kf(t,[[8.4,0],[8.6,0],[9.2,.5,eio],[10.7,.86],[G,1],[13.6,1]]),d=af?[hp[0]-4,hp[1]+2]:[lerp(dx+30,hp[0]-26,re),lerp(dy+38,hp[1]+18,re)],an=af?-.7:lerp(-.1,-.5,re);limb(bz([dx-8,dy+20],[lerp(dx,d[0],.5),dy+34],[d[0]-5,d[1]+3]),5,SU);hand(d[0],d[1],an,.52,YE,af?.5:.12,1);if(af)arm();hand(hp[0],hp[1],af?2.45:1.62,.56,SK,af?.5:.13,-1);
 motes(t);if(af)for(let i=0;i<34;i++){const a=hash(i)*TAU,k=1-Math.exp(-u*3),r=(2+hash(i+4)*5)*clamp(1.8-u,0,1);if(r>1)bub(hp[0]+Math.cos(a)*k*(30+hash(i+9)*80),Math.max(212,hp[1]+Math.sin(a)*k*40-u*u*10),r)}
 const tn=af?0:seg(t,8.8,G);light((x,y)=>{const room=x>86&&x<247&&y>36&&y<184;if(room)return lit?lit*1.05:.05;let e=.16*(1-tn*.6)+.05;if(y>203&&y<312)e+=cone(x-dx-14,y-dy+26,hp[0]-dx-14,hp[1]-dy+26,1.2,.40,220);const r=Math.hypot(x-dx,y-dy);if(r<40)e+=.6*(1-r/60);if(Math.hypot(x-hp[0],y-hp[1])<34)e+=.5;if(lit&&x>146&&x<192&&y>180&&y<240)e+=.5;return e});shade();
 if(af&&u<.5){const e=eo(u/.5);for(let i=0;i<20;i++){const a=i/20*TAU,r0=26+e*70,r1=r0+(26+hash(i)*30)*(1-e);cap([hp[0]+Math.cos(a)*r0,hp[1]+Math.sin(a)*r0],[hp[0]+Math.cos(a)*r1,hp[1]+Math.sin(a)*r1],1.2,i%2?P.y2:P.w)}}
 if(af&&u>.08&&u<1.9){const o=F(-8*Math.abs(Math.sin(Math.min(u-.08,.35)/.35*Math.PI)));for(const[x,y]of[[dx+4,dy-62],[cx,cy-50]]){R(x-7,y-6+o,14,31,P.k);R(x-5,y-4+o,10,17,P.y2);R(x-5,y-4+o,3,17,P.y3);R(x-5,y+16+o,10,7,P.y2)}}
 if(af&&u<.07)B.fill(P.w)}
// 5: Portraet
function s5(t){R(0,0,w,h,P.y1);for(let y=0;y<h;y++)for(let x=0;x<w;x++)if((F((x+6)/22)&1)?by(x,y)>.2:by(x,y)>.75)px(x,y,P.y2);R(0,0,w,20,P.b0);R(30,20,5,34,P.b0);R(92,20,5,34,P.b0);R(18,52,92,9,P.b1);R(18,52,92,2,P.b3);R(196,20,5,50,P.b0);R(176,68,94,9,P.b1);R(176,68,94,2,P.b3);
 const rise=back(seg(t,13.5,13.95)),x=128,y=lerp(330,178,rise)+2.5*Math.sin(t*2.2),sm=t>14.9;limb([[x-46,y+92],[x+46,y+92]],26,[P.n3,P.n4]);cook(x,y,t,{s:2.6,look:t<14.2?[0,.25]:[0,-.05],open:t%1.5<.1?0:sm?1:1.12,mouth:sm?2:1});
 const wv=seg(t,14.6,14.9);if(wv>0){const wx=226,wy=lerp(330,196,eo(wv)),a=-1.57+(sm?.28*Math.sin(t*12):0);limb(bz([x+60,y+110],[x+96,y+120],[wx-2,wy+14]),11,SK);hand(wx,wy,a,1.05,SK,.06,1)}
 water(0,w,256,h,t,2*(1-seg(t,13.5,14.6)));for(let i=0;i<9;i++)R((hash(i)*w+t*6)%w,270+hash(i+2)*190,10+hash(i)*16,1,P.n6);
 if(t<14.4)for(let i=0;i<22;i++){const u=t-13.6;if(u>0){const a=-Math.PI*hash(i),v=60+hash(i+4)*90;R(x+Math.cos(a)*v*u*1.4,250+Math.sin(a)*v*u+150*u*u,3,3,P.n6)}}
 if(sm)for(const k of[-1,1])R(x+k*32-1,y+18+seg(t,15,16.2)*18,4,6,P.n6);
 light((a,b)=>1.05-.55*Math.max(0,Math.hypot(a-x,b-190)/330-.35));shade(6);
 // Schleife: Bild loest sich in Kacheln ins Dunkel auf
 const e=seg(t,16.35,16.78);if(e>0)for(let j=0;j<h/15;j++)for(let i=0;i<w/15;i++)if(hash(i*3.7+j*11.3)<e*1.05)R(i*15,j*15,15,15,P.n0)}
window.render=t0=>{const t=Math.floor(t0*15+1e-6)/15+(t0>=G&&Math.floor(t0*15)/15<G?.07:0);t<1.55?s1(t):t<4.2?s2(t):t<8.4?s3(t):t<13.5?s4(t):s5(t);box(t0);Lc.putImageData(img,0,0);const u=t0-G,q=u>0&&u<.7?[4*Math.round(9*Math.exp(-u*5)*vn(u*30)),4*Math.round(9*Math.exp(-u*5)*vn(u*30+40))]:[0,0];X.imageSmoothingEnabled=false;X.fillStyle='#0b0d1a';X.fillRect(0,0,1080,1920);X.drawImage(lo,q[0],q[1],1080,1920)};
document.fonts.load('16px F').then(()=>{window.READY=true});
