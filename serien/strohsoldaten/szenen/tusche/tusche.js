// Tusche-Engine: Pinselstrich auf 2D-Leinwand, danach macht ein Shader daraus Tusche auf Reispapier (Rand, Koernung, Verlauf, Glut, Schwarzflut).
const{sin,cos,PI,max,min,abs,floor,ceil,round,exp,pow,hypot,sign,atan2}=Math,hs=hash,lp=lerp,cl=clamp;
const W=1080,H=1920,ZIN='#cf2a14',GLUT='#ff5426',GOLD='#e0a63c',PAP='#f1e6cf';
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d',{willReadFrequently:true})]};
const [cA,gA]=mk(W,H),[cB,gB]=mk(W,H);let G=gA,DK=0; // DK=1: schwarze Welt
const tint=(g,a=1)=>`rgba(${g+4},${g},${g-2<0?0:g-2},${a})`,INK=()=>DK?'#050303':'#14100f',RIM=()=>DK?'#ff6a30':PAP;
const cr=(P,i,u)=>{const a=P[max(0,i-1)],b=P[i],c=P[min(P.length-1,i+1)],d=P[min(P.length-1,i+2)];return[0,1].map(k=>.5*(2*b[k]+(c[k]-a[k])*u+(2*a[k]-5*b[k]+4*c[k]-d[k])*u*u+(3*b[k]-a[k]-3*c[k]+d[k])*u*u*u))};
// Pinselstrich: Punkte p, Breiten w (gleiche Anzahl). o: dry=Anteil, ab dem die Borsten auseinandergehen, u=wie weit gezogen, rim=Rand, seed, j=Zittern
function br(p,w,col,o={}){const m=p.length-1,N=o.n||min(30,6*m+4),u1=o.u??1,S=[],sd=o.seed||1,j=o.j??.07;if(u1<=0)return;
for(let k=0;k<=N;k++){const q=k/N*u1*m,i=min(m-1,floor(q)),f=q-i,c=cr(p,i,f);S.push([c[0],c[1],lp(w[i],w[i+1],ss(f))/2,k/N])}
for(let k=0;k<=N;k++){const a=S[max(0,k-1)],b=S[min(N,k+1)],l=hypot(b[0]-a[0],b[1]-a[1])||1;S[k][4]=-(b[1]-a[1])/l;S[k][5]=(b[0]-a[0])/l}
const dry=o.dry??1,E=dry<1?max(1,round(dry*N)):N,kap=(s,v)=>{for(let q=1;q<4;q++){const a=q/4*PI,r=s[2];G.lineTo(s[0]+(s[4]*cos(a)*v+s[5]*sin(a)*.75*v)*r,s[1]+(s[5]*cos(a)*v-s[4]*sin(a)*.75*v)*r)}};if(!DK&&dry<1&&col[0]=='#'&&col[1]=='1'){const g=G.createLinearGradient(S[0][0],S[0][1],S[N][0],S[N][1]);g.addColorStop(.25,col);g.addColorStop(1,'#4a4542');col=g}G.beginPath();
for(let k=0;k<=E;k++){const s=S[k],r=s[2]*(1+j*vn(k*.9+sd*7));G.lineTo(s[0]+s[4]*r,s[1]+s[5]*r)}
if(dry>=1)kap(S[N],1);for(let k=E;k>=0;k--){const s=S[k],r=s[2]*(1+j*vn(k*.8+sd*13+50));G.lineTo(s[0]-s[4]*r,s[1]-s[5]*r)}
if(N>6)kap(S[0],-1);G.closePath();G.lineJoin=G.lineCap='round';if(o.rim){G.strokeStyle=o.rim;G.lineWidth=(o.rw||3)*2;G.stroke()}G.fillStyle=col;G.fill();
if(dry<1){const mw=S[E][2]*2,B=cl(round(mw/5),3,16);G.strokeStyle=col;G.lineWidth=max(1,mw/B*1.15);G.beginPath();
for(let b=0;b<B;b++){const v=(b+.5)/B*2-1,e=E+ceil((N-E)*(.25+.75*hs(b*3.1+sd))),st=max(0,E-1);for(let k=st;k<=e;k++){const s=S[k],r=(k<=E?s[2]:lp(S[E][2],s[2],.6))*v*(.92+.1*(k-E)/N);k==st?G.moveTo(s[0]+s[4]*r,s[1]+s[5]*r):G.lineTo(s[0]+s[4]*r,s[1]+s[5]*r)}}G.stroke()}
if(o.weiss){G.strokeStyle=o.wc||RIM();G.globalAlpha*=o.weiss;const wm=max(...w);G.lineWidth=max(1,wm*.03);G.beginPath();for(let b=0;b<4;b++){const v=hs(b*7+sd)*1.4-.7,a=floor(N*(.15+.4*hs(b+sd*3))),e=min(N,a+3+floor(N*.4*hs(b*5+sd)));for(let k=a;k<=e&&k<=E;k++){const s=S[k];k==a?G.moveTo(s[0]+s[4]*s[2]*v,s[1]+s[5]*s[2]*v):G.lineTo(s[0]+s[4]*s[2]*v,s[1]+s[5]*s[2]*v)}}G.stroke();G.globalAlpha/=o.weiss}}
const ln=(a,b,w,col,o)=>br([a,[(a[0]+b[0])/2,(a[1]+b[1])/2],b],Array.isArray(w)?w:[w*.6,w,w*.35],col,o);
const poly=(P,col,o={})=>{G.beginPath();P.forEach(p=>G.lineTo(p[0],p[1]));if(!o.open)G.closePath();if(o.rim){G.strokeStyle=o.rim;G.lineWidth=(o.rw||3)*2;G.lineJoin='round';G.stroke()}if(col){G.fillStyle=col;G.fill()}};
const kurve=(P,n=6)=>{const R=[];for(let i=0;i<P.length-1;i++)for(let k=0;k<n;k++)R.push(cr(P,i,k/n));R.push(P[P.length-1]);return R};
const kreis=(x,y,r,col,rim,rw=3)=>{G.beginPath();G.arc(x,y,max(0,r),0,7);if(rim){G.strokeStyle=rim;G.lineWidth=rw*2;G.stroke()}G.fillStyle=col;G.fill()};
// weicher Verlauf (Lavierung / Nebel / Glut)
const wk=(x,y,rx,ry,col,a=1)=>{G.save();G.translate(x,y);G.scale(rx,ry);const g=G.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,`rgba(${col},${a})`);g.addColorStop(.45,`rgba(${col},${a*.55})`);g.addColorStop(1,`rgba(${col},0)`);G.fillStyle=g;G.fillRect(-1,-1,2,2);G.restore()};
// Tuschespritzer: waechst mit u, Zacken und Tropfen
function klecks(x,y,r,u,sd,col,o={}){if(u<=0)return;const k=eo(cl(u)),n=64;G.beginPath();for(let i=0;i<n;i++){const a=i/n*TAU,z=pow(hs(i*1.7+sd),9)*1.3,q=r*k*(.62+.14*vn(a*2.3+sd*5)+.1*vn(a*7+sd)+z*k);G.lineTo(x+cos(a)*q,y+sin(a)*q*(o.sy||1))}G.closePath();G.fillStyle=col;G.fill();G.beginPath();for(let i=0;i<(o.tr??26);i++){const a=hs(i*3+sd)*TAU,d=r*k*(.8+1.1*hs(i*5+sd)),q=r*.055*pow(hs(i*9+sd),2)+1.5,X=x+cos(a)*d,Y=y+sin(a)*d*(o.sy||1);G.moveTo(X+q,Y);G.ellipse(X,Y,q*(1+1.6*hs(i+sd)),q,a,0,7)}G.fill()}
// Bergkette mit Verlauf nach unten in den Nebel
function berge(y,h,sd,g,a,o={}){const P=[];for(let x=-40;x<=W+40;x+=12){const n=vn(x*.0032*(o.f||1)+sd)*.6+vn(x*.009*(o.f||1)+sd*3)*.28+vn(x*.034+sd)*.08;P.push([x+(o.dx||0),y-h*(.45+n)])}const v=G.createLinearGradient(0,y-h*1.2,0,y+h*.35);v.addColorStop(0,tint(g,a));v.addColorStop(.5,tint(g,a*.45));v.addColorStop(1,tint(g,0));G.fillStyle=v;G.beginPath();P.forEach(p=>G.lineTo(...p));G.lineTo(W+60,y+h*.35);G.lineTo(-60,y+h*.35);G.fill();
G.strokeStyle=tint(g,a*.8);for(let i=0;i<P.length-1;i++){const s=abs(P[i+1][1]-P[i][1]);G.lineWidth=.8+s*.4;G.beginPath();G.moveTo(...P[i]);G.lineTo(...P[i+1]);G.stroke();if(hs(i+sd)>.55){G.lineWidth=1.4;G.beginPath();G.moveTo(...P[i]);G.lineTo(P[i][0]+(hs(i*2)-.35)*24,P[i][1]+h*(.1+.24*hs(i*3+sd)));G.stroke()}}return P}
// Flammen als Pinselzungen
function feuer(x,y,w,h,t,sd,k=1){if(k<=0)return;const n=round(5+w/45);wk(x,y-h*.35,w*1.1,h*1.05,'214,48,16',.55*k);for(let pass=0;pass<3;pass++)for(let i=0;i<n;i++){const f=(i+.5)/n,b=1-abs(f*2-1)*.65,c=(t*(1.5+.6*hs(i+sd))+hs(i*7+sd+pass))%1,hh=h*b*k*(.55+.6*hs(i*3+sd))*(.65+.45*sin(c*TAU))*[1,.68,.4][pass],X=x+(f-.5)*w,sw=sin(t*7+i*1.9+sd)*w*.05;br([[X,y+6],[X+sw*.5+w*.02,y-hh*.35],[X-sw,y-hh*.7],[X+sw*1.6,y-hh]],[w/n*1.7,w/n*1.9,w/n*.9,1].map(q=>q*[1,.62,.34][pass]),[ZIN,'#ff7a1e','#ffd977'][pass],{seed:i+sd+pass,n:14})}
for(let i=0;i<14*k;i++){const c=(t*(.7+hs(i+sd))+hs(i*4+sd))%1;kreis(x+(hs(i*2+sd)-.5)*w*1.2+sin(t*4+i)*14,y-c*h*1.9,3.5*(1-c)+1,'#ffb347')}}
// ---------- Shader
const glc=document.createElement('canvas');glc.width=W;glc.height=H;const gl=glc.getContext('webgl2',{preserveDrawingBuffer:true,antialias:false,alpha:false});
const FS=`#version 300 es
precision highp float;uniform sampler2D A,B,N;uniform vec4 T,D,V;in vec2 p;out vec4 o;
vec3 pic(sampler2D s,vec2 p,float d){vec2 px=vec2(1080.,1920.),bo=vec2(fract(D.z*.37),fract(D.z*.71));
vec4 n=texture(N,p),m=texture(N,p*1.9+bo),h=texture(N,p*.7-bo*.3);vec2 w=((texture(N,p*.85+bo).gb-.5)*vec2(4.5,5.)+(m.bg-.5)*vec2(8.,3.)+(h.br-.5)*vec2(8.,5.))/px;
vec4 c=texture(s,p+w),b1=textureLod(s,p+w*2.,2.6),b2=textureLod(s,p+w*3.,4.6);
float k=4.*c.a*(1.-c.a),a2=clamp(c.a+(n.g-.5)*k*.34+(m.b-.5)*k*.42,0.,1.);float e=clamp(c.a-b1.a,0.,1.);c*=a2/max(c.a,.004);
vec3 P=mix(vec3(.975,.925,.815)*(.935+.10*n.r)+(n.b-.5)*vec3(.05,.06,.08),vec3(.050,.036,.034)*(.7+.9*n.r),d);
float vg=length((p-.5)*vec2(.9,1.));P*=1.-(1.-d)*smoothstep(.38,.75,vg)*.20;
P*=1.-(1.-d)*(b1.a*.10+b2.a*.09);
vec3 r=c.rgb+(1.-c.a)*P;r*=1.-e*.45*(1.-d);r*=1.-(n.g-.5)*.16*c.a;
vec3 q=vec3(0.);for(int i=0;i<4;i++){vec3 z=textureLod(s,p,3.+float(i)*1.15).rgb;q+=max(z-z.bbb*.6-.05,0.)*vec3(.62,.46,.35);}
return r+q*mix(.0,.40,d)*V.x;}
void main(){vec2 q=p;float d=length((q-T.zw)*vec2(1.,1.7778));vec4 n=texture(N,q*.55+.13),m=texture(N,q*1.7);float u=T.y;vec3 c;
if(u>=1.)c=pic(A,p,D.x);else{float f,ban;
if(T.x<.5){f=u*2.75-d*(1.+(n.b-.5)*1.3)-(m.b-.5)*.22;ban=.55*(1.-u);}
else{vec2 dir=normalize(vec2(T.x<1.5?1.:-1.,.38));float l=dot(q-vec2(T.x<1.5?0.:1.,0.),dir),s=dot(q,vec2(-dir.y,dir.x));float st=texture(N,vec2(l*.05,s*1.9)).b*.6+texture(N,vec2(l*.03+.4,s*7.)).g*.4;f=u*2.2-l*1.25-(st-.3)*.85;ban=.5*(1.-u);}
float sp=step(.66,m.g*.5+texture(N,q*.8+.3).b*.5)*step(-.16,f);
c=f>ban?pic(A,p,D.x):(f>0.||sp>.5)?mix(vec3(.055,.045,.042),vec3(.03,.018,.016),D.x):pic(B,p,D.y);
if(f>0.&&f<=ban)c*=.75+.6*m.g*m.r;}
c=c*(1.+V.y*2.2)+vec3(.34,.17,.06)*V.y;c*=1.-V.z;o=vec4(c,1.);}`,VS=`#version 300 es
in vec2 a;out vec2 p;void main(){p=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}`;
const pr=gl.createProgram();for(const[k,s]of[[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS]]){const h=gl.createShader(k);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(h));gl.attachShader(pr,h)}gl.linkProgram(pr);gl.useProgram(pr);
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const al=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(al);gl.vertexAttribPointer(al,2,gl.FLOAT,false,0,0);
const uni=n=>gl.getUniformLocation(pr,n),tx=[0,1,2].map(i=>{const x=gl.createTexture();gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,x);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);const w=i==2?gl.MIRRORED_REPEAT:gl.CLAMP_TO_EDGE;gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,w);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,w);gl.uniform1i(uni('ABN'[i]),i);return x});
const lade=(i,src)=>{gl.activeTexture(gl.TEXTURE0+i);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i<2);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);gl.generateMipmap(gl.TEXTURE_2D)};
// Papier: R Fasern, G feines Korn, B grobe Wolken
{const w=540,h=960,I=new ImageData(w,h),g=(s,sd)=>{const cw=ceil(w/s)+2,A=new Float32Array(cw*(ceil(h/s)+2)).map((_,i)=>hs(i*.731+sd));return(x,y)=>{const X=x/s,Y=y/s,i=X|0,j=Y|0,u=ss(X-i),v=ss(Y-j),k=j*cw+i;return lp(lp(A[k],A[k+1],u),lp(A[k+cw],A[k+cw+1],u),v)}},a=[g(120,1),g(52,2),g(23,3),g(10,4),g(4.5,5),g(2,6)],fi=new Float32Array(w*h);
for(let i=0;i<900;i++){let x=hs(i)*w,y=hs(i*2.3)*h,r=hs(i*3.7)*TAU;const l=15+hs(i*5)*50,s=hs(i*7)>.45?.22:-.3;for(let k=0;k<l;k++){x+=cos(r);y+=sin(r);r+=(hs(i+k*.13)-.5)*.16;const q=(y|0)*w+(x|0);if(x>=0&&x<w&&y>=0&&y<h)fi[q]=s*.6}}
for(let y=0;y<h;y++)for(let x=0;x<w;x++){const k=y*w+x,f=[a[0](x,y),a[1](x,y),a[2](x,y),a[3](x,y),a[4](x,y),a[5](x,y)],q=hs(k*.917);I.data[k*4]=255*cl(.32+.4*f[1]*f[3]+.2*f[4]+fi[k]);I.data[k*4+1]=255*cl(.5+(f[5]-.5)*.55+(q-.5)*.45+(f[4]-.5)*.45);I.data[k*4+2]=255*cl((f[0]*.45+f[1]*.27+f[2]*.16+f[3]*.12-.5)*1.7+.5);I.data[k*4+3]=255}
const[c,x]=mk(w,h);x.putImageData(I,0,0);lade(2,c)}
function malen(T,D,V){gl.viewport(0,0,W,H);gl.uniform4fv(uni('T'),T);gl.uniform4fv(uni('D'),D);gl.uniform4fv(uni('V'),V);gl.drawArrays(gl.TRIANGLES,0,3);return glc}
