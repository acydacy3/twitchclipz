// Miniatur-Kino: ein Beleuchtungs-Shader fuer alles, Massen als Instanzen mit gebackenen Posen (figur.js), Nachbearbeitung im 2D-Canvas.
import * as T from '../../../../studio/stile/three.js';
const W=1080,H=1920,cv=document.getElementById('c'),X=cv.getContext('2d'),V=T.Vector3,v3=(a,b,c)=>new V(a,b,c);
const Q=+(new URLSearchParams(location.search).get('q')||0.75);
const R=new T.WebGLRenderer({antialias:true,alpha:true,stencil:true,preserveDrawingBuffer:true});R.setSize(Math.round(W*Q),Math.round(H*Q),false);R.autoClear=false;R.setClearColor(0,0);
const cam=new T.PerspectiveCamera(50,W/H,.05,2600);
const U={uT:{value:0},uCam:{value:v3()},uMoon:{value:v3(-.35,.62,.5).normalize()},uMoonC:{value:v3()},uSky:{value:v3()},uGnd:{value:v3()},uRim:{value:v3()},uRimD:{value:v3(0,.3,-1).normalize()},uFog:{value:v3()},uFogD:{value:.003},uFogH:{value:0},uExp:{value:1},uLP:{value:[0,1,2,3,4].map(()=>new T.Vector4(0,-99,0,1))},uLC:{value:[0,1,2,3,4].map(()=>v3())},uShY:{value:0},uPx:{value:1},tBone:{value:null}};
// ---- Posen backen: 12 Knochen je Zeile (Ursprung x,y, sin, -cos des Winkels)
const NB=13,rows=[],JO=[],ANI={};
const knochen=p=>{const J=KOERPER(p),b=(o,g)=>[o[0],o[1],Math.sin(g),-Math.cos(g)];return[[0,0,0,-1],b(J.huefte,-p.r),b(J.hals,-J.kopfW),b(J.armV[0],p.aV[0]),b(J.armV[1],p.aV[1]),b(J.armH[0],p.aH[0]),b(J.armH[1],p.aH[1]),b(J.beinV[0],p.bV[0]),b(J.beinV[1],p.bV[1]),b(J.beinV[2],p.f[0]),b(J.beinH[0],p.bH[0]),b(J.beinH[1],p.bH[1]),b(J.beinH[2],p.f[1])]};
const bake=(n,N,fn,loop=1)=>{ANI[n]=[rows.length,N,loop];for(let i=0;i<N;i++){const p=fn(loop?i/N:i/(N-1));rows.push(knochen(p));JO.push(KOERPER(p))}};
rows.push(Array(NB).fill([0,0,0,-1]));JO.push(null);
bake('steh',24,u=>POSE.steh(u*Math.PI));bake('lauf',32,u=>POSE.lauf(u));bake('sturm',32,u=>POSE.lauf(u,{arm:[2.5+.15*Math.sin(TAU*u),3.0]}));bake('puppe',48,u=>{const p=POSE.puppe(u*3.696);p.k=.04;return p});bake('abseil',16,u=>POSE.abseil(u));bake('schiess',40,u=>POSE.schiess(u),0);bake('lache',24,u=>POSE.lache(u*TAU/17));bake('schreck',16,u=>POSE.schreck(u*TAU/23));bake('sturz',24,u=>POSE.sturz(u),0);bake('fall',16,u=>{const p=POSE.abseil(u);p.r=.1;p.aV=[2.3,2.9];p.aH=[-2.2,-2.7];p.bV=[.8,-.3];p.bH=[.1,-.9];return p});
{const d=new Float32Array(NB*rows.length*4);rows.forEach((r,j)=>r.forEach((b,i)=>d.set(b,(j*NB+i)*4)));const t=new T.DataTexture(d,NB,rows.length,T.RGBAFormat,T.FloatType);t.needsUpdate=true;U.tBone.value=t}
const zeile=(n,u)=>{const[a,N,l]=ANI[n];return a+(l?Math.floor((u-Math.floor(u))*N)%N:Math.round(clamp(u)*(N-1)))};
// Weltpunkt eines Gelenks einer Massenfigur
const gelenk=(row,name,i,x,y,z,yaw,s,lat=0)=>{const q=JO[row][name][i],c=Math.cos(yaw),n=Math.sin(yaw);return[x+(q[0]*c+lat*n)*s,y+q[1]*s,z+(-q[0]*n+lat*c)*s]};
// ---- Shader
const VS=`attribute vec3 aC;attribute float aE;varying vec3 vN,vW,vC;varying float vE,vG;uniform vec3 uCam,uMoon;uniform float uT,uShY,uPx;uniform sampler2D tBone;
#ifdef MAP
attribute vec2 uv2;varying vec2 vU;
#endif
#ifdef INST
attribute float aB;attribute vec4 iA,iB;
#endif
#ifdef STICK
attribute vec4 iP,iD;
#endif
void main(){vec3 p=position,n=normal;vC=aC;vE=max(aE,0.);vG=max(-aE,0.);
#ifdef INST
 if(aB>12.5)p.z+=sin(p.x*5.-uT*9.+iA.x)*.16*p.x;vec4 b=texelFetch(tBone,ivec2(aB>12.5?0:int(aB+.5),int(iB.y+.5)),0);p.xy=b.xy+vec2(-b.w,b.z)*p.x-b.zw*p.y;n.xy=vec2(-b.w,b.z)*n.x-b.zw*n.y;
 float c=cos(iA.w),s=sin(iA.w);p*=iB.x;p=vec3(p.x*c+p.z*s,p.y,-p.x*s+p.z*c)+iA.xyz;n=vec3(n.x*c+n.z*s,n.y,-n.x*s+n.z*c);vC*=1.+iB.z;vE+=iB.w;vec4 w=vec4(p,1.);
#elif defined(STICK)
 vec3 d=normalize(iD.xyz),a=normalize(abs(d.y)<.9?cross(d,vec3(0,1,0)):cross(d,vec3(1,0,0))),e=cross(d,a);vec3 o=iP.xyz+iD.xyz*p.y;float th=max(iP.w,distance(uCam,o)*uPx*.7);
 vec4 w=vec4(o+(a*p.x+e*p.z)*th,1.);n=a*n.x+e*n.z+d*n.y;vE+=iD.w;
#else
 vec4 w=modelMatrix*vec4(p,1.);n=mat3(modelMatrix)*n;
#endif
#ifdef SHADOW
 float hh=max(0.,w.y-uShY);w.xz-=uMoon.xz/uMoon.y*hh;w.y=uShY+.012;
#endif
#ifdef MAP
 vU=uv2;
#endif
 vN=n;vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
const FS=`varying vec3 vN,vW,vC;varying float vE,vG;uniform vec3 uCam,uMoon,uMoonC,uSky,uGnd,uRim,uRimD,uFog;uniform float uFogD,uFogH,uExp;uniform vec4 uLP[5];uniform vec3 uLC[5];
#ifdef MAP
uniform sampler2D map;varying vec2 vU;
#endif
void main(){float D=distance(uCam,vW),f=1.-exp(-pow(D*uFogD,1.25));f=max(f,uFogH*exp(-max(vW.y,0.)*.35)*clamp(D*.02,0.,1.));
#ifdef SHADOW
 gl_FragColor=vec4(0.,0.,0.,.55*(1.-f));
#else
 vec3 n=normalize(vN),v=(uCam-vW)/D;if(!gl_FrontFacing)n=-n;vec3 a=vC;
#ifdef MAP
 a*=texture2D(map,vU).rgb*1.25;
#endif
 float m=clamp(dot(n,uMoon)*.8+.2,0.,1.);vec3 l=mix(uGnd,uSky,n.y*.5+.5)+uMoonC*m*m;
 for(int i=0;i<5;i++){vec3 d=uLP[i].xyz-vW;float q=dot(d,d);l+=uLC[i]*(uLP[i].w/(uLP[i].w+q))*clamp(dot(n,d)/sqrt(q)*.75+.25,0.,1.);}
 float r=pow(1.-clamp(dot(n,v),0.,1.),3.)*clamp(dot(n,uRimD)*.7+.5,0.,1.);
 if(vG>0.){vec3 rf=reflect(-v,n);float sp=pow(clamp(dot(rf,uMoon),0.,1.),14.);l+=vG*uMoonC*sp*5.;vec3 dl=normalize(uLP[0].xyz-vW);l+=vG*uLC[0]*pow(clamp(dot(rf,dl),0.,1.),14.)*3.*uLP[0].w/(uLP[0].w+dot(uLP[0].xyz-vW,uLP[0].xyz-vW));}

#ifdef STICK
 r*=.2;
#endif
 vec3 c=a*l+uRim*r*(.25+a)+a*vE;c=mix(c,uFog,f)*uExp;c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);gl_FragColor=vec4(pow(clamp(c,0.,1.),vec3(.4545)),1.);
#endif
}`;
const mat=(def={},o={})=>{const{map,...r}=o;return new T.ShaderMaterial({vertexShader:VS,fragmentShader:FS,uniforms:map?{...U,map:{value:map}}:U,defines:{...(map?{MAP:1}:{}),...def},side:T.DoubleSide,...r})};
const SHM={transparent:true,depthWrite:false,stencilWrite:true,stencilRef:1,stencilFunc:T.NotEqualStencilFunc,stencilZPass:T.ReplaceStencilOp};
const STD=mat(),INS=mat({INST:1}),STI=mat({STICK:1}),SH=mat({SHADOW:1},SHM),SHI=mat({INST:1,SHADOW:1},SHM),SHS=mat({STICK:1,SHADOW:1},SHM);
// ---- Baukasten: Grundkoerper mit Farbe und Knochen zu einer Geometrie verschmelzen
const hex=c=>{const k=new T.Color(c);return[k.r,k.g,k.b]}; // linear
class Bau{constructor(){this.p=[];this.n=[];this.c=[];this.b=[];this.e=[];this.u=[]}
 add(g,c,pos=[0,0,0],rot=[0,0,0],sc=1,bone=0,em=0){const m=new T.Matrix4().compose(v3(...pos),new T.Quaternion().setFromEuler(new T.Euler(...rot)),Array.isArray(sc)?v3(...sc):v3(sc,sc,sc)),G=(g.index?g.toNonIndexed():g).clone().applyMatrix4(m),k=typeof c=='string'?hex(c):c,P=G.attributes.position,N=G.attributes.normal,UV=G.attributes.uv;for(let i=0;i<P.count;i++){this.p.push(P.getX(i),P.getY(i),P.getZ(i));this.n.push(N.getX(i),N.getY(i),N.getZ(i));this.c.push(...k);this.b.push(bone);this.e.push(em);this.u.push(UV?UV.getX(i):0,UV?UV.getY(i):0)}return this}
 geo(){const g=new T.BufferGeometry(),A=(n,a,k)=>g.setAttribute(n,new T.Float32BufferAttribute(a,k));A('position',this.p,3);A('normal',this.n,3);A('aC',this.c,3);A('aB',this.b,1);A('aE',this.e,1);A('uv2',this.u,2);return g}
 mesh(m=STD){const q=new T.Mesh(this.geo(),m);q.frustumCulled=false;return q}}
const lathe=(pts,n=10)=>new T.LatheGeometry(pts.map(p=>new T.Vector2(...p)),n),box=(a,b,c)=>new T.BoxGeometry(a,b,c),kug=(r,n=10)=>new T.SphereGeometry(r,n,Math.max(4,Math.round(n*.7)));
const kap=(r0,r1,l,n=8)=>{const a=n<6?[[0,r0*.6],[r0,0],[r1,-l],[0,-l-r1*.6]]:[[0,r0],[r0*.72,r0*.7],[r0,0],[r1,-l],[r1*.72,-l-r1*.7],[0,-l-r1]];return lathe(a.reverse(),n)}; // haengt von 0 nach -l
// ---- Instanzen
class Masse{constructor(sc,geo,N,{stick=0,schatten=1}={}){const g=new T.InstancedBufferGeometry();for(const k in geo.attributes)g.setAttribute(k,geo.attributes[k]);this.N=N;this.a=new T.InstancedBufferAttribute(new Float32Array(N*4),4);this.b=new T.InstancedBufferAttribute(new Float32Array(N*4),4);g.setAttribute(stick?'iP':'iA',this.a);g.setAttribute(stick?'iD':'iB',this.b);this.g=g;this.m=new T.Mesh(g,stick?STI:INS);this.s=new T.Mesh(g,stick?SHS:SHI);this.s.renderOrder=2;this.m.frustumCulled=this.s.frustumCulled=false;this.m.renderOrder=3;sc.add(this.m);if(schatten)sc.add(this.s);this.sch=schatten;this.n=0}
 put(a,b,c,d,e,f,g,h){const i=this.n*4;if(this.n>=this.N)return;const A=this.a.array,B=this.b.array;A[i]=a;A[i+1]=b;A[i+2]=c;A[i+3]=d;B[i]=e;B[i+1]=f;B[i+2]=g;B[i+3]=h;this.n++}
 flush(sh=1){this.g.instanceCount=this.n;this.m.visible=this.n>0;this.s.visible=this.n>0&&!!sh;this.a.needsUpdate=this.b.needsUpdate=true;this.n=0}}
// ---- Leuchtpunkte: vormultipliziert, a=0 heisst addieren
class Punkte{constructor(sc,N,extra='',add=1){this.N=N;const g=this.g=new T.BufferGeometry();this.P=new T.BufferAttribute(new Float32Array(N*4),4);this.C=new T.BufferAttribute(new Float32Array(N*4),4);g.setAttribute('position',this.P);g.setAttribute('aQ',this.C);this.u={...U,uS:{value:1},uMin:{value:1.4},uBok:{value:0},uFl:{value:0},uZ:{value:0},uHe:{value:1}};
 this.m=new T.Points(g,new T.ShaderMaterial({uniforms:this.u,transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:add?T.OneMinusSrcColorFactor:T.OneMinusSrcAlphaFactor,blendSrcAlpha:T.OneFactor,blendDstAlpha:T.OneMinusSrcAlphaFactor,
 vertexShader:`attribute vec4 position4;attribute vec4 aQ;varying vec4 vQ;varying float vB;uniform vec3 uCam,uFog;uniform float uS,uMin,uBok,uFogD,uFl,uT,uZ,uHe;void main(){vec3 p=position.xyz;float s=position4.w;vec4 q=aQ;${extra}
 float D=distance(p,uCam);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);float z=max(gl_Position.w,.05),px=s*uS/z,k=max(px,uMin);q*=min(1.,px*px/(uMin*uMin)*.6+.4);float bo=uBok*clamp(1.-3./D,0.,1.);k+=bo;q*=mix(1.,min(1.,px*px*6./(k*k)+.10),step(.5,bo));vB=step(.5,bo);q.rgb*=uHe*exp(-pow(D*uFogD*.32,1.25));vQ=q;gl_PointSize=min(k,900.);}`,
 fragmentShader:`varying vec4 vQ;varying float vB;void main(){float r=length(gl_PointCoord-.5)*2.,a=1.-r;if(a<=0.)discard;a=mix(a*a*(3.-2.*a),smoothstep(0.,.12,a)*(.75+.5*r),vB);gl_FragColor=vQ*a;}`}));g.setAttribute('position4',this.P);this.m.frustumCulled=false;this.m.renderOrder=9;sc.add(this.m);this.n=0}
 put(x,y,z,s,r,g,b,a=0){if(this.n>=this.N)return;const i=this.n*4;this.P.array.set([x,y,z,s],i);this.C.array.set([r,g,b,a],i);this.n++}
 flush(){this.g.setDrawRange(0,this.n);this.m.visible=this.n>0;this.P.needsUpdate=this.C.needsUpdate=true;this.n=0}}
// ---- Kamera, Bildaufbau
function kam(pos,look,fov=50,{roll=0,sh=.25}={}){cam.position.set(...pos);cam.up.set(Math.sin(roll),Math.cos(roll),0);cam.lookAt(...look);cam.fov=fov;cam.updateProjectionMatrix();cam.projectionMatrix.elements[9]=-sh;cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();cam.updateMatrixWorld();U.uCam.value.copy(cam.position);U.uPx.value=2*Math.tan(fov*Math.PI/360)/(H*Q)}
const ps=()=>H*Q/2*cam.projectionMatrix.elements[5];
const welt=(M,o={})=>{for(const k in M)Array.isArray(M[k])?U[k].value.set(...M[k]):U[k].value=M[k];for(const k in o)Array.isArray(o[k])?U[k].value.set(...o[k]):U[k].value=o[k]};
const lampen=(L=[])=>{for(let i=0;i<5;i++){const l=L[i];if(l){U.uLP.value[i].set(l[0],l[1],l[2],l[3]*l[3]);U.uLC.value[i].set(l[4]*.92,l[5]*1.12,l[6]*1.9)}else{U.uLP.value[i].set(0,-999,0,1);U.uLC.value[i].set(0,0,0)}}};
const bild=(sc,blur=0,x=X)=>{R.clear();R.render(sc,cam);if(blur){x.filter=`blur(${blur}px)`;x.drawImage(R.domElement,-blur,-blur,W+2*blur,H+2*blur);x.filter='none'}else x.drawImage(R.domElement,0,0,W,H)};
const K=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]};
const[b1,x1]=K(270,480),[b2,x2]=K(270,480);
const korn=(()=>{const[c,x]=K(540,540),d=x.createImageData(540,540);for(let i=0;i<291600;i++){const n=hash(i*1.37+3)*255;d.data[i*4]=d.data[i*4+1]=d.data[i*4+2]=n;d.data[i*4+3]=13}x.putImageData(d,0,0);return c})();
const vig=(()=>{const[c,x]=K(270,480),g=x.createRadialGradient(135,190,110,135,220,330);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,2,10,.80)');x.fillStyle=g;x.fillRect(0,0,270,480);return c})();
function fertig(t,{bloom=.7,blitz=0,bf='255,190,120',dunkel=0,vi=1,ton=0}={}){x1.globalCompositeOperation='copy';x1.drawImage(cv,0,0,270,480);x1.globalCompositeOperation='multiply';x1.drawImage(b1,0,0);x1.globalCompositeOperation='source-over';x2.globalCompositeOperation='copy';x2.filter='blur(5px)';x2.drawImage(b1,0,0);x2.filter='blur(16px)';x2.globalCompositeOperation='lighter';x2.drawImage(b1,0,0);x2.filter='none';if(ton){x2.globalCompositeOperation='destination-over';x2.fillStyle='#000';x2.fillRect(0,0,270,480);x2.globalCompositeOperation='multiply';x2.fillStyle='#ff8a48';x2.fillRect(0,0,270,480);X.globalCompositeOperation='multiply';X.fillStyle='#ffdccd';X.fillRect(0,0,W,H)}
 X.globalCompositeOperation='lighter';X.globalAlpha=bloom;X.drawImage(b2,0,0,W,H);X.globalAlpha=1;X.globalCompositeOperation='source-over';X.globalAlpha=vi;X.drawImage(vig,0,0,W,H);X.globalAlpha=1;if(dunkel){X.fillStyle=`rgba(0,2,8,${dunkel})`;X.fillRect(0,0,W,H)}if(blitz>.01){X.globalCompositeOperation='lighter';X.fillStyle=`rgba(${bf},${blitz})`;X.fillRect(0,0,W,H);X.globalCompositeOperation='source-over'}
 const o=hash(Math.floor(t*24));for(let i=0;i<3;i++)for(let j=0;j<5;j++)X.drawImage(korn,i*540-o*500,j*540-hash(o*9)*500)}
// ---- Texturen
const tex=(n,fn)=>{const[c,x]=K(n,n);fn(x,n);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=2;return t};
const wn=(x,y,p,s)=>{const i=Math.floor(x),j=Math.floor(y),u=ss(x-i),v=ss(y-j),h=(a,b)=>hash(((a%p)+p)%p*13.7+((b%p)+p)%p*71.3+s);return lerp(lerp(h(i,j),h(i+1,j),u),lerp(h(i,j+1),h(i+1,j+1),u),v)};
const fbm=(x,y,p,s,o=5)=>{let a=0,w=.5,k=0;for(let i=0;i<o;i++){a+=w*wn(x,y,p,s+i*17);k+=w;x*=2;y*=2;p*=2;w*=.5}return a/k};
export{T,W,H,Q,X,V,v3,U,R,cv,cam,kam,ps,welt,lampen,bild,fertig,K,tex,wn,fbm,Bau,Masse,Punkte,STD,INS,SH,mat,lathe,box,kug,kap,hex,zeile,gelenk,JO,ANI};
