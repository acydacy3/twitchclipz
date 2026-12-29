// Rechnen, Grafikeinheit, Katzenskelett. Laenge 1 = etwa 45 cm, x vorn, y oben, z rechts der Katze.
const V=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k],sub=(a,b)=>V(a,b,-1),dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],kr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],nm=a=>{const l=Math.hypot(...a)||1;return[a[0]/l,a[1]/l,a[2]/l]};
const mv=(M,v)=>[M[0]*v[0]+M[3]*v[1]+M[6]*v[2],M[1]*v[0]+M[4]*v[1]+M[7]*v[2],M[2]*v[0]+M[5]*v[1]+M[8]*v[2]],mm=(A,B)=>[...mv(A,B.slice(0,3)),...mv(A,B.slice(3,6)),...mv(A,B.slice(6,9))];
// Spalten vorn/oben/rechts. gier: 0 = nach rechts im Bild (+x), 90 = zur Kamera (+z)
const G2=Math.PI/180,ry=a=>{const c=Math.cos(a*G2),s=Math.sin(a*G2);return[c,0,s,0,1,0,-s,0,c]},rz=a=>{const c=Math.cos(a*G2),s=Math.sin(a*G2);return[c,s,0,-s,c,0,0,0,1]},rx=a=>{const c=Math.cos(a*G2),s=Math.sin(a*G2);return[1,0,0,0,c,s,0,-s,c]};
const lage=(gier,nick=0,roll=0)=>mm(mm(ry(gier),rz(nick)),rx(roll));
const W=216,H=384,gc=document.createElement('canvas');gc.width=W;gc.height=H;const gl=gc.getContext('webgl2',{antialias:false,preserveDrawingBuffer:true});gl.getExtension('EXT_color_buffer_float');
const prog=(v,f)=>{const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));gl.attachShader(p,o)}gl.bindAttribLocation(p,0,'a');gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))console.error(gl.getProgramInfoLog(p));
 const U={};for(let i=0;i<gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i++){const u=gl.getActiveUniform(p,i);U[u.name.replace('[0]','')]={l:gl.getUniformLocation(p,u.name),t:u.type}}return{p,U}};
const P1=prog(VS,FS1),P2=prog(VS,FS2);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
const FB=gl.createFramebuffer(),TXR=[0,1,2].map(i=>{const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t);gl.texStorage2D(gl.TEXTURE_2D,1,gl.RGBA32F,W,H);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);return t});
gl.bindFramebuffer(gl.FRAMEBUFFER,FB);TXR.forEach((t,i)=>gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0+i,gl.TEXTURE_2D,t,0));gl.drawBuffers([0,1,2].map(i=>gl.COLOR_ATTACHMENT0+i));
const setU=(q,o)=>{gl.useProgram(q.p);for(const k in o){const u=q.U[k];if(!u||o[k]==null)continue;const v=[].concat(o[k]).flat(2);if(!v.length)continue;switch(u.t){case gl.FLOAT:gl.uniform1fv(u.l,v);break;case gl.FLOAT_VEC2:gl.uniform2fv(u.l,v);break;case gl.FLOAT_VEC3:gl.uniform3fv(u.l,v);break;case gl.FLOAT_VEC4:gl.uniform4fv(u.l,v);break;case gl.FLOAT_MAT3:gl.uniformMatrix3fv(u.l,false,v);break;case gl.INT:case gl.SAMPLER_2D:gl.uniform1i(u.l,v[0])}}};
const ik=(a,c,l1,l2,s)=>{let dx=c[0]-a[0],dy=c[1]-a[1],d=Math.min(Math.hypot(dx,dy),(l1+l2)*.998),q=Math.atan2(dy,dx),k=Math.acos(clamp((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1));return[a[0]+Math.cos(q+s*k)*l1,a[1]+Math.sin(q+s*k)*l1]};
const bahn=(p,K)=>{p=((p%1)+1)%1;return kf(p,K)},li=x=>x;
// Galopp: Pfotenbahnen je Umlauf (x, y, Winkel des Mittelfusses). Boden = y 0, waehrend des Bodenkontakts gleichmaessig nach hinten
const HB=[[0,[.10,0,100],li],[.28,[-.72,0,40],li],[.38,[-.88,.20,5],li],[.55,[-.66,.34,30],li],[.75,[-.20,.27,95],li],[.90,[.12,.12,125],li],[1,[.10,0,100],li]];
const VB=[[0,[.10,.26,-60],li],[.12,[.36,.36,-35],li],[.28,[.86,.33,60],li],[.40,[.92,.14,85],li],[.46,[.80,0,95],li],[.72,[.02,0,55],li],[.80,[-.16,.13,-10],li],[1,[.10,.26,-60],li]];
const TB=h=>[[0,[.20,0,h?95:92],li],[.5,[-.24,0,h?55:62],li],[.62,[-.27,.09,h?40:0],li],[.80,[0,.15,h?80:-25],li],[.93,[.22,.06,80],li],[1,[.20,0,h?95:92],li]];
const GALOPP=2.93,TRAB=.88;// Vortrieb je Umlauf
function katze(o){const g=o.g||'steh',ph=o.ph||0,L=[],A=[],Bb=[];let hy=.53,sy=.49,hx=-.38,sx=.33,arch=0,nick=o.nick||0,hub=o.hub||0;
 if(g=='galopp'){const st=Math.cos(TAU*(ph-.36));hx=-.345-.065*st;sx=.305+.075*st;arch=.075*(-st)*.9+.01;nick+=9*Math.cos(TAU*(ph-.24));hub+=.06*Math.cos(2*TAU*(ph-.37))+.03}
 if(g=='trab'){hub+=.018*Math.cos(2*TAU*(ph+.05));arch=.012}
 if(o.duck){hy-=.13*o.duck;sy-=.20*o.duck;arch+=.03*o.duck}
 const M=lage(o.gier||0,0,0),N=mm(M,rz(nick)),c0=[0,.5,0],loc=v=>{const r=mv(rz(nick),sub(v,c0));return V(V(r,c0),[0,hub,0])},w=v=>V(mv(M,v),o.pos||[0,0,0]);
 const wag=o.wag||0,P0=[hx,hy,0],P1=[lerp(hx,sx,.34),(hy+sy)/2+.03+arch,wag],P2=[lerp(hx,sx,.70),(hy+sy)/2+.0+arch*.8,wag],P3=[sx,sy+.01,0];
 const hd=o.kopf||[.30,.26],K=loc([sx+hd[0],sy+hd[1],o.kz||0]),kp=(a,ra,b,rb)=>{A.push([...w(a),ra]);Bb.push([...w(b),rb])},l0=loc(P0),l1=loc(P1),l2=loc(P2),l3=loc(P3);
 kp(l0,.118,l1,.112);kp(l1,.112,l2,.132);kp(l2,.132,l3,.118);kp(l3,.108,V(K,[-.05,-.05,0]),.092);
 for(let i=0;i<4;i++){const h=i<2,s=i%2?1:-1,z=s*(h?.085:.080);let q;
  if(g=='galopp')q=h?bahn(ph-(i?.07:0),HB):bahn(ph-(i==3?.10:0),VB);
  else if(g=='trab')q=bahn(ph+((i==0||i==3)?0:.5),TB(h));
  else if(g=='sprung')q=(o.bein||[[-.80,.02,5],[-.86,.10,0],[.80,.34,40],[.88,.22,50]])[i];
  else q=[(h?-.02:.03)+(i%2?.05:-.05),0,h?95:90];
  let px=(h?-.38:.33)+(g=='galopp'||g=='sprung'?(h?.38:-.33)*0:0)+q[0]*(g=='galopp'?.86:1),P=[px,q[1]+.032,z*(h?1.05:.95)];if(g=='galopp')P[0]=(h?-.10:-.02)+q[0]*.82;if(g=='sprung')P[0]=q[0];
  if(g=='sprung'||(g=='galopp'&&q[1]>.02))P=loc(P);
  const a=q[2]*G2,ml=h?.16:.085,m=[P[0]-Math.cos(a)*(h?ml:ml*.6)*(h?1:1),P[1]+Math.abs(Math.sin(a))*ml*(q[2]<0&&!h?1:1)+.01,z];
  const S=loc([h?hx+.02:sx-.0,h?hy-.02:sy-.05,z]);let e;const l=h?[.225,.235]:[.205,.215],dd=Math.hypot(m[0]-S[0],m[1]-S[1]),mx=(l[0]+l[1])*.995;if(dd>mx){const f=mx/dd;m[0]=S[0]+(m[0]-S[0])*f;m[1]=S[1]+(m[1]-S[1])*f;const pl=Math.hypot(P[0]-m[0],P[1]-m[1]),pm=ml*1.12;if(pl>pm){P[0]=m[0]+(P[0]-m[0])*pm/pl;P[1]=m[1]+(P[1]-m[1])*pm/pl}}
  const j=ik(S,m,l[0],l[1],h?1:-1);e=[j[0],j[1],z*(h?1.15:1.0)];
  if(h){kp(S,.112,e,.066);kp(e,.062,m,.036);kp(m,.036,P,.036)}else{kp(S,.080,e,.052);kp(e,.050,m,.036);kp(m,.036,P,.036)}
  Bb[Bb.length-1][3]=.043;L.push(w(P))}
 const sw=o.schwanz||[150,130,110,95,80],R=[.036,.035,.034,.033,.031,.026];let q=loc([hx-.08,hy+.03,0]),zz=0;for(let i=0;i<5;i++){const a=(sw[i]+nick)*G2,b=(o.sz||0)*(i+1)*.35*G2,n=[q[0]+Math.cos(a)*Math.cos(b)*.135,q[1]+Math.sin(a)*.135,q[2]+Math.sin(b)*.135];kp(q,R[i],n,R[i+1]);q=n}
 const HM=mm(M,lage(o.kg||0,o.kn||0,o.kr||0)),HP=w(K),hs=o.hs||.172;
 return{uCat:1,uA:A,uB:Bb,uBF:[N.slice(0,3),N.slice(3,6),N.slice(6,9)],uBC:w(loc([.06,.5,0])),uHM:HM,uHP:HP,uHS:hs,uMo:o.maul||-1,uEye:o.auge||[1,.45,0,0],uEx:[o.ohr||0,o.russ||0,o.ag||1,o.spiegel||0],pf:L,maul:V(HP,mv(HM,[.93*hs,-.52*hs,0])),pos:o.pos||[0,0,0]}}
// Junges: f Farbe 0 orange 1 grau 2 schwarz 3 weiss-orange 4 gescheckt, art 0 sitzt 1 haengt
const junges=o=>({p:[...(o.pos),o.s||.30],mo:o.maul||-1,c:[o.f||0,o.art||0,o.auf??1,o.ag||1],x:[o.ohr||0,o.pup??.62,o.bz||0,o.by||0],m:lage(o.gier||0,o.nick||0,o.roll||0),h:mm(lage(o.gier||0,o.nick||0,o.roll||0),lage(o.kg||0,o.kn||0,o.kr||0))});
const getragen=(k,o)=>junges({s:.30,art:1,...o,pos:k.maul,gier:(o.gier||0)});
function kam(pos,ziel,f,cx=108,cy=150,roll=0){const v=nm(sub(ziel,pos)),r0=nm(kr(v,[0,1,0])),u0=kr(r0,v),c=Math.cos(roll*G2),s=Math.sin(roll*G2),r=V(r0.map(x=>x*c),u0,s),u=V(u0.map(x=>x*c),r0,-s);const K={pos,f,cx,cy,M:[...r,...u,...v]};K.pr=p=>{const d=sub(p,pos),z=dot(d,v);return[K.cx+dot(d,r)/z*K.f,K.cy-dot(d,u)/z*K.f,z]};return K}
function bild(S){const c=S.kam,J=S.jungen||[],X=S.kisten||[],g=S.katze||{uCat:0},pd=(a,n,z)=>{a=a.slice(0,n);while(a.length<n)a.push(z);return a},T=S.T;
 const G={T,uFoc:c.f,uRo:c.pos,uCam:c.M,uCen:[c.cx,c.cy]},n4=[0,0,0,0],I=[1,0,0,0,1,0,0,0,1];
 const fe=(S.feuer||[]).slice().sort((a,b)=>Math.abs(a.z-c.pos[2])-Math.abs(b.z-c.pos[2]));
 setU(P1,{...G,...g,uKn:J.length,uKo:pd(J.map(k=>k.mo),5,0),uKp:pd(J.map(k=>k.p),5,n4),uKc:pd(J.map(k=>k.c),5,n4),uKx:pd(J.map(k=>k.x),5,n4),uKm:pd(J.map(k=>k.m),5,I),uKh:pd(J.map(k=>k.h),5,I),uXn:X.length,uXp:pd(X.map(k=>[...k.pos,0]),4,n4),uXs:pd(X.map(k=>[...k.s,k.art||0]),4,n4),uXm:pd(X.map(k=>k.m||I),4,I)});
 gl.viewport(0,0,W,H);gl.bindFramebuffer(gl.FRAMEBUFFER,FB);gl.drawArrays(gl.TRIANGLES,0,3);gl.bindFramebuffer(gl.FRAMEBUFFER,null);
 const L=S.licht||{};setU(P2,{...G,G0:0,G1:1,G2:2,uL:pd((L.p||[]),3,n4),uF:pd(fe.map(f=>[f.z,f.h,f.luecke||0,f.s||0]),7,n4),uFb:pd(fe.map(f=>[f.x||0,f.y||0,f.breit||0,f.v||1]),7,n4),uFn:fe.length,uS:pd((S.rauch||[]),3,n4),uSn:(S.rauch||[]).length,
  uKey:nm(L.key||[0,.5,1]),uRimD:nm(L.rand||[0,.3,-1]),uLv:[L.grund??.2,L.schl??.3,L.kante??.5,L.hell??1],uRoom:S.raum||[3.6,4.8,2.3,9],uSh:pd(S.schatten||[],6,n4),uFl:S.fl??1,uWhite:S.weiss||0,uSmk:S.dunst||0,uVig:S.vig??.8,uHot:S.hot||0,uPal:S.pal||0,uSpot:S.kreis||n4});
 gl.drawArrays(gl.TRIANGLES,0,3)}
