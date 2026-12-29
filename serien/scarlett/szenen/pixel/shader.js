// Pixel-Art aus einem kleinen Raster (216x384): Durchgang 1 zeichnet Katze, Junge und Kisten als weiche Koerper,
// Durchgang 2 Raum, Feuer, Rauch, Licht. Alles wird in wenige Farbstufen gerastert (Bayer 4x4), jeder Bildpunkt ist gleich gross.
const VS=`#version 300 es
in vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`;
const KOPF=`#version 300 es
precision highp float;precision highp int;
uniform float T,uFoc;uniform vec3 uRo;uniform mat3 uCam;uniform vec2 uCen;
const float W=216.,H=384.;
float h1(float n){return fract(sin(n*127.1+3.7)*43758.5453);}
float h2(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float n3(vec3 p){float z=floor(p.z),f=fract(p.z);f=f*f*(3.-2.*f);return mix(n2(p.xy+z*vec2(17.3,9.1)),n2(p.xy+(z+1.)*vec2(17.3,9.1)),f);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*n2(p);p=p*2.03+vec2(7.1,3.3);a*=.5;}return s/.9375;}
vec2 pix(){return vec2(gl_FragCoord.x,H-gl_FragCoord.y);}
vec3 ray(vec2 p){return normalize(uCam*vec3((p-uCen)*vec2(1,-1)/uFoc,1.));}
`;
const FS1=KOPF+`
layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;layout(location=2) out vec4 o2;
const int NC=21;
uniform vec4 uA[NC],uB[NC];uniform vec3 uBF[3],uBC;uniform float uCat;
uniform mat3 uHM;uniform vec3 uHP;uniform float uHS;uniform vec4 uEye,uEx; // auf, Pupille, Blick z, Blick y | Ohr zurueck, Russ, Augengroesse, Spiegelung
uniform float uMo,uKo[5];uniform vec4 uKp[5],uKc[5],uKx[5];uniform mat3 uKm[5],uKh[5];uniform int uKn;
uniform vec4 uXp[4],uXs[4];uniform mat3 uXm[4];uniform int uXn;
float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float cap(vec3 p,vec3 a,vec3 b,float r,float s){vec3 v=p-a,d=b-a;float h=clamp(dot(v,d)/dot(d,d),0.,1.);return length(v-d*h)-mix(r,s,h);}
float ear(vec3 m,float bk,float kit,out float inn){vec3 b=vec3(-.10,.50,.56),t=mix(vec3(-.12,1.62,.92),vec3(-.95,1.0,1.32),bk);t=mix(t,b+(t-b)*.86,kit);vec3 d=t-b;float h=clamp(dot(m-b,d)/dot(d,d),0.,1.);vec3 v=m-b-d*h,u=normalize(d);vec3 f=normalize(vec3(1,0,.30)-u*dot(vec3(1,0,.30),u));float x=dot(v,f);float r=mix(.50,.03,h);
 float s=length(vec3(length(v-f*x),x*2.1,0.));inn=length(vec3(length(v-f*(x)),(x-.20)*1.6,0.))-mix(.36,-.04,h);return max((s-r)*.55,-inn*.6);}
float headD(vec3 q,float kit,float bk){vec3 m=vec3(q.xy,abs(q.z));
 float d=(length(q/vec3(1.,.90,1.02))-1.)*.9;
 d=smin(d,length(m-vec3(.20,-.28,.50))-.52,.25);
 float k=1.-.10*kit;
 d=smin(d,cap(q,vec3(.45,.14,0),vec3(1.0*k,-.20,0),.28,.15),.22);
 d=smin(d,length((m-vec3(.86*k,-.42,.17))/vec3(1.,.82,1.05))-.26,.10);
 d=smin(d,length(q-vec3(.78*k,-.66,0))-.20,.12);
 float i;d=smin(d,ear(m,bk,kit,i),.10);return d;}
float catD(vec3 p){float b=length(p-uBC)-1.15;if(b>.3)return b;float d=1e3;
 for(int i=0;i<4;i++)d=smin(d,cap(p,uA[i].xyz,uB[i].xyz,uA[i].w,uB[i].w),.07);
 for(int i=4;i<16;i++){float c=cap(p,uA[i].xyz,uB[i].xyz,uA[i].w,uB[i].w);d=smin(d,c,(i%3==1)?.06:.02);}
 float tl=1e3;for(int i=16;i<NC;i++)tl=min(tl,cap(p,uA[i].xyz,uB[i].xyz,uA[i].w,uB[i].w));d=smin(d,tl,.03);
 vec3 q=(p-uHP)*uHM/uHS;float hb=length(q)-2.;d=smin(d,hb>.6?hb*uHS:headD(q,0.,uEx.x)*uHS,.05);return d;}
float kitB(vec3 q,float pose){vec3 m=vec3(q.xy,abs(q.z));float d;
 if(pose<.5){d=cap(q,vec3(-.24,.27,0),vec3(.02,.58,0),.29,.21);d=smin(d,length(m-vec3(-.14,.19,.19))-.19,.08);d=smin(d,cap(m,vec3(.08,.48,.11),vec3(.17,.09,.12),.10,.09),.05);d=smin(d,length(m-vec3(.08,.07,.23))-.085,.04);d=min(d,cap(q,vec3(-.48,.10,.05),vec3(-.30,.09,.42),.085,.075));d=min(d,cap(q,vec3(-.30,.09,.42),vec3(.05,.08,.44),.075,.055));}
 else{d=cap(q,vec3(-.06,-.42,0),vec3(-.04,-.80,0),.20,.25);d=smin(d,cap(q,vec3(.0,.05,0),vec3(-.01,-.34,0),.085,.17),.10);d=smin(d,cap(m,vec3(.02,-.96,.13),vec3(.30,-.92,.15),.12,.085),.05);d=smin(d,cap(m,vec3(.08,-.62,.15),vec3(.30,-.72,.13),.085,.07),.04);d=smin(d,cap(q,vec3(-.10,-1.0,0),vec3(.20,-1.14,.05),.075,.05),.04);}
 return d;}
vec3 kitHC(float pose){return pose<.5?vec3(.12,.94,0):vec3(.22,-.40,0);}
float kitD(vec3 p,int i){float s=uKp[i].w,pose=uKc[i].y;vec3 w=p-uKp[i].xyz;vec3 q=w*uKm[i]/s;float b=length(q-(pose<.5?vec3(0,.6,0):vec3(0,-.5,0)))-1.05;if(b>.3)return b*s;
 vec3 h=(w-uKm[i]*kitHC(pose)*s)*uKh[i]/(s*.36);return smin(kitB(q,pose),headD(h,1.,uKx[i].x)*.36,.05)*s;}
float boxD(vec3 p,int i){vec3 q=abs((p-uXp[i].xyz)*uXm[i])-uXs[i].xyz+.02;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-.02;}
int gi;float map(vec3 p){float d=1e3;gi=0;if(uCat>.5){d=catD(p);gi=1;}for(int i=0;i<uKn;i++){float k=kitD(p,i);if(k<d){d=k;gi=2+i;}}for(int i=0;i<uXn;i++){float k=boxD(p,i);if(k<d){d=k;gi=10+i;}}return d;}
const vec3 WS=vec3(.97,.94,.90),OR=vec3(.93,.50,.16),DK=vec3(.27,.25,.33),PK=vec3(.93,.55,.55);
vec3 kcol(float c,vec3 q,float hd){float n=n3(q*4.+c);
 if(c<.5){float s=sin((hd>.5?q.z*9.:q.y*22.)+n*3.);return s>.55?vec3(.74,.33,.10):OR;}
 if(c<1.5){float s=sin((hd>.5?q.z*9.:q.y*22.)+n*3.);return s>.5?vec3(.40,.42,.52):vec3(.60,.63,.72);}
 if(c<2.5)return vec3(.30,.28,.38);
 if(c<3.5)return (hd>.5?(abs(q.z)>.22+n*.2&&q.y>-.1):n>.52)?OR:WS;
 return hd>.5?(q.z<-.1&&q.y>-.1?DK:q.z>.15&&q.y>.0?OR:WS):(n>.62?DK:n<.36?OR:WS);}
// Gesicht: Augen, Nase, Maul auf die Kopfform gemalt
float face(vec3 q,float kit,vec4 e,float es,float rf,float mo,inout vec3 al){float mt=1.;float sg=q.z<0.?-1.:1.,az=q.z-sg*(.43+.02*kit);
 float ew=(.27+.05*kit)*es,eh=(.235+.075*kit)*es,a=az*sg,b=q.y-(.07-.05*kit)-.24*a;
 if(q.x>.15&&abs(a)<ew*1.35&&abs(b)<eh*1.5){float k=1.-a*a/(ew*ew),u=eh*e.x*max(k,0.),l=-u*.85;float ln=(.055-.022*kit)*es;
  if(k>-.45&&b<u+ln&&b>l-ln*.8){al=vec3(.10,.07,.13);mt=3.;}
  if(k>0.&&b<u&&b>l){mt=2.;float r=length(vec2(az-e.z*.12,(b-e.w*.1)*.9))/ew;al=r<.34?vec3(.98,.90,.36):r<.62?vec3(.72,.82,.24):r<.86?vec3(.42,.62,.22):vec3(.20,.36,.20);
   if(kit>.5)al=r<.45?vec3(.62,.86,.98):r<.8?vec3(.36,.62,.90):vec3(.18,.34,.62);
   if(rf>0.){float y=(b+eh)/(2.*eh),fl=n2(vec2(az*22.,T*7.+sg*3.))*.55+.18;if(y<fl*rf)al=y<fl*rf*.35?vec3(1.,.95,.62):y<fl*rf*.68?vec3(1.,.72,.20):vec3(.95,.40,.10);}
   float pw=ew*mix(.08,.80,e.y),pa=(az-e.z*.12)/pw,pb=(b-e.w*.1)/(eh*.92);if(pa*pa+pb*pb<1.)al=vec3(.05,.03,.09);
   if(b>u-ln*1.1)al*=.45;
   vec2 g=vec2(az+.085*es,b-.085*es);if(length(g)<.055*es&&e.x>.4)al=vec3(1.,.99,.94);if(length(g-vec2(.15,-.13)*es)<.028*es&&e.x>.4)al=vec3(1.,.92,.75);}}
 if(q.x>.72){float y=q.y+.20;if(abs(q.z)<.125*smoothstep(-.15,-.03,y)+.005&&y<.02&&y>-.13){al=y>-.03?vec3(1.,.70,.66):PK;mt=1.;}
  float mz=abs(q.z),my=-.49-.055*sin(min(mz/.24,1.)*3.1416)+.03*step(.24,mz);if(mo<0.)my=-.485+.02*smoothstep(.0,.05,mz)-.34*max(0.,mz-.05);if((mz<.018&&q.y<-.32&&q.y>-.49)||(mz<.30&&abs(q.y-my)<.022)){al=vec3(.28,.16,.22);}
  if(mo>0.){float oy=(q.y+.50+.13*mo)/(.17*mo),oz=mz/(.17+.03*mo);if(oz*oz+oy*oy<1.)al=oy<-.15&&oz*oz+(oy+.55)*(oy+.55)<.42?vec3(.95,.50,.50):vec3(.22,.05,.12);}
  if(kit<.5&&es<1.05){for(int i=0;i<3;i++){vec2 o=vec2(.16+.075*float(i),-.36-.04*float(i%2));if(length(vec2(mz,q.y)-o)<.014)al=vec3(.55,.42,.45);}}}
 return mt;}
void catMat(vec3 p,out vec3 al,out float mt,out float part){mt=1.;part=0.;vec3 q=(p-uHP)*uHM/uHS;float hd=headD(q,0.,uEx.x)*uHS,best=1e3;int bi=0;float bh=0.;
 for(int i=0;i<NC;i++){vec3 v=p-uA[i].xyz,d=uB[i].xyz-uA[i].xyz;float h=clamp(dot(v,d)/dot(d,d),0.,1.),e=length(v-d*h)-mix(uA[i].w,uB[i].w,h);if(e<best){best=e;bi=i;bh=h;}}
 al=WS;
 if(hd<best+.012){part=1.;float n=n3(q*3.2+5.)*.30-.15;
  if(q.z<-.13+n*.5&&q.y>-.16+n+.30*max(0.,q.x-.55)+.5*max(0.,-.3-q.z)*.0)al=OR;
  if(q.z>.15+n*.6&&q.y>-.10+n+.3*max(0.,q.x-.55))al=DK;
  if(q.x<-.35&&q.y>-.4)al=q.z<n?OR:DK;
  float in1;ear(vec3(q.xy,abs(q.z)),uEx.x,0.,in1);if(q.y>.62&&in1<.045&&q.x>-.6)al=mix(PK,al,.25)*.92;
  float so=n3(q*2.2+vec3(9,2,4))-1.02+.46*uEx.y;if(uEx.y>0.&&so>0.&&n3(q*8.)>.30)al*=so>.09?vec3(.52,.48,.54):vec3(.74,.70,.75);
  mt=face(q,0.,uEye,uEx.z,uEx.w,uMo,al);
 }else{vec3 c=mix(uA[bi].xyz,uB[bi].xyz,bh),v=p-c;float up=dot(v,uBF[1])/.14,sd=dot(v,uBF[2]);
  if(bi<4){float s=(float(bi)+bh)/4.;vec3 k=vec3(s*5.,up*1.0,sd*7.+2.);float n=n3(k*1.4)*.5-.25;float u=up+n*1.8;
   if(u>-.05){if(s<.27+n*.4)al=DK;else if(s<.34+n*.5)al=WS;else if(s<.60+n*.5)al=sd>0.?OR:DK;else if(s<.67+n*.4)al=WS;else al=sd>0.?DK:OR;}
   if(u>.55&&al==WS)al=OR;}
  else if(bi<16){int L=(bi-4)/3,j=(bi-4)%3;part=2.+float(L);float n=n3(p*0.+vec3(bh*3.,float(L)*3.7,2.))*.6;if(L>1&&j==0&&bh<.62+n*.5)al=L==2?DK:OR;if(L==1&&j==0&&bh<.5)al=OR;}
  else{part=7.;float s=(float(bi-16)+bh)/5.;al=s<.30?DK:s<.46?OR:s<.62?DK:s<.76?OR:DK;}
  float so=n3(p*0.+vec3(float(bi)+bh,up*2.,sd*9.)*2.2)-.92+.30*uEx.y;if(uEx.y>0.&&so>0.)al*=vec3(.62,.58,.64);}
}
void main(){vec2 p=pix();vec3 rd=ray(p),ro=uRo;float t=.05;bool hit=false;float pr=.45/uFoc;
 for(int i=0;i<90;i++){float d=map(ro+rd*t);if(d<max(.0008,pr*t)){hit=true;break;}t+=d*.82;if(t>24.)break;}
 o0=vec4(0);o1=vec4(0,0,0,1e4);o2=vec4(0);if(!hit)return;
 vec3 P=ro+rd*t;int id;map(P);id=gi;vec2 e=vec2(1,-1)*max(.0025,pr*t*.9);vec3 N=normalize(e.xyy*map(P+e.xyy)+e.yyx*map(P+e.yyx)+e.yxy*map(P+e.yxy)+e.xxx*map(P+e.xxx));
 vec3 al=vec3(1);float mt=1.,pa=0.;
 if(id==1)catMat(P,al,mt,pa);
 else if(id<10){int i=id-2;float s=uKp[i].w,po=uKc[i].y;vec3 w=P-uKp[i].xyz,q=w*uKm[i]/s,h=(w-uKm[i]*kitHC(po)*s)*uKh[i]/(s*.36);if(headD(h,1.,uKx[i].x)*.36<kitB(q,po)+.02){pa=1.;al=kcol(uKc[i].x,h,1.);float in1;ear(vec3(h.xy,abs(h.z)),uKx[i].x,1.,in1);if(h.y>.6&&in1<.05&&h.x>-.6)al=PK*.9;if(h.x>.7&&h.y<-.18&&abs(h.z)<.4&&uKc[i].x>.0&&uKc[i].x<2.6)al=mix(al,WS,.55);mt=face(h,1.,vec4(uKc[i].z,uKx[i].yzw),uKc[i].w,.0,uKo[i],al);}else{al=kcol(uKc[i].x,q*2.,0.);if(po<.5&&q.y<.13&&uKc[i].x>.5&&uKc[i].x<1.5)al=WS;}}
 else{int i=id-10;vec3 q=(P-uXp[i].xyz)*uXm[i],s=uXs[i].xyz;vec3 a=abs(q)/s;vec2 u=a.z>max(a.x,a.y)?q.xy:a.x>a.y?q.zy:q.xz;float ty=uXs[i].w;mt=4.;
  if(ty<.5){float pl=floor(u.y/.17);al=vec3(.62,.38,.22)*(.82+.30*h1(pl+3.));if(fract(u.y/.17)<.10)al=vec3(.22,.12,.12);if(n2(vec2(u.x*3.+pl*9.,u.y*40.))>.72)al*=.78;vec2 w=s.xy-abs(q.xy);if(min(w.x,w.y)<.10){al=vec3(.74,.48,.28);if(min(w.x,w.y)>.085)al=vec3(.24,.13,.12);}}
  else{al=vec3(.30,.18,.17);float g=n2(vec2(u.x*5.,u.y*14.+T*.0)),gl=n2(vec2(u.x*3.+T*.6,u.y*8.));if(g>.6)al=vec3(.17,.10,.13);if(gl>.60&&g>.35){mt=5.;al=gl>.72?vec3(1.,.72,.22):vec3(.92,.32,.10);}}}
 o0=vec4(al,mt);o1=vec4(N,t);o2=vec4(float(id),pa,0,1);}`;
const FS2=KOPF+`
out vec4 O;uniform sampler2D G0,G1,G2;
uniform vec4 uL[3],uF[7],uFb[7],uS[3];uniform int uFn,uSn;uniform vec3 uKey,uRimD;uniform vec4 uLv;// Grundlicht, Schluessel, Rand, Dunkel
uniform vec4 uRoom;uniform vec4 uSh[6];uniform float uFl,uWhite,uSmk,uVig,uTint;uniform vec4 uSpot;uniform float uHot,uPal,uAsche;
float by(vec2 p){ivec2 q=ivec2(p)&3;int k[16]=int[16](0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5);return (float(k[q.y*4+q.x])+.5)/16.;}
vec3 FR(int i){return i<=0?vec3(.24,.05,.14):i==1?vec3(.50,.08,.13):i==2?vec3(.80,.18,.09):i==3?vec3(.95,.40,.08):i==4?vec3(1.,.64,.14):i==5?vec3(1.,.86,.34):vec3(1.,.97,.76);}
vec3 LV(float l,vec2 p,float da){float f=clamp(l,0.,.999)*8.+(by(p)-.5)*da;int i=int(clamp(floor(f),0.,7.));return i==0?vec3(.075,.05,.15):i==1?vec3(.14,.10,.26):i==2?vec3(.25,.18,.40):i==3?vec3(.42,.31,.54):i==4?vec3(.68,.49,.60):i==5?vec3(.97,.72,.60):i==6?vec3(1.10,.94,.72):vec3(1.22,1.14,.94);}
// Flammenblatt: Zungen, die nach oben schmaler werden
float flame(vec2 p,float hh,float sd){if(p.y>hh*1.5||hh<.05)return 0.;float sc=1.7/pow(max(hh,.3),.55),y=p.y/hh;vec2 q=vec2(p.x*sc+sd*13.,p.y*sc);q.x+=.35*sin(q.y*2.1-T*5.+sd*5.+p.x)*y+.28*(n2(vec2(q.x*2.,q.y*2.-T*5.))-.5);
 float a=n2(vec2(q.x*1.5,q.y*.55-T*1.9)),b=n2(vec2(q.x*3.4+5.,q.y*1.3-T*3.6)),c=n2(vec2(q.x*7.,q.y*2.6-T*6.));
 float w=a*.84+b*.50+c*.22-.19;return clamp(w*1.22+.24-y*1.12,0.,1.3);}
vec4 fire(vec3 ro,vec3 rd,float mx,vec2 p){for(int i=0;i<uFn;i++){vec4 f=uF[i],g=uFb[i];float t=(f.x-ro.z)/rd.z;if(t<.02||t>mx)continue;vec3 q=ro+rd*t;float x=q.x-g.x;float gp=f.z==0.?1.:f.z>0.?smoothstep(f.z*.55,f.z*1.5,abs(x)):1.-smoothstep(-f.z*.6,-f.z,abs(x));if(gp<=0.)continue;
  if(g.z>0.&&(abs(q.x)>g.z))continue;float hh=f.y*gp*(.82+.36*n2(vec2(q.x*.7+f.w*7.,T*1.2)));float v=flame(vec2(q.x,q.y-g.y),hh,f.w);if(q.y<g.y)continue;v*=g.w;
  float k=v*(6.0+uHot*.9)+(by(p)-.5)*.5;if(k<.85)continue;return vec4(FR(int(floor(k-.35))),t);}return vec4(0);}
float brick(vec2 u,float t,out float tone){vec2 b=vec2(.52,.21);float r=floor(u.y/b.y);u.x+=mod(r,2.)*b.x*.5;vec2 c=vec2(floor(u.x/b.x),r),f=fract(u/b)*b;tone=h2(c+3.);float px=t/uFoc;return px>.07?0.:(f.x<max(.035,px)||f.y<max(.035,px))?1.:0.;}
float lit(vec3 P,vec3 N){float s=0.;for(int i=0;i<3;i++){vec3 d=uL[i].xyz-P;float r=dot(d,d);s+=uL[i].w*max(0.,dot(N,normalize(d))*.72+.28)/(1.+r*.16);}return s*uFl;}
void sky(vec3 rd,vec2 p,out vec3 c){float y=rd.y/max(.08,abs(rd.z)),x=rd.x/max(.08,abs(rd.z));float sd=rd.z<0.?1.:-1.;
 float g=.66-.42*y+(sd>0.?.30*exp(-abs(x)*1.2)*exp(-max(y,0.)*1.1)*uFl:.04);c=vec3(.62,.60,.98)*LV(max(g,.14)*.75,p,.8);
 if(h2(floor(rd.xy/abs(rd.z)*90.)+3.)>.994&&y>.35)c=vec3(.70,.72,.95);
 for(int l=1;l>=0;l--){float fl=float(l),sx=x*(l==1?7.:4.2)+fl*3.1+sd*2.,id=floor(sx),fx=fract(sx),hh=(l==1?.34:.20)+.30*h1(id+fl*31.+sd*7.);bool tw=h1(id*3.+fl)>.72&&l==0;float roof=hh;
  if(tw){float dx=abs(fx-.5);if(y>hh&&y<hh+.045&&(abs(dx-.13)<.03))roof=y+.01;if(y>=hh+.045&&y<hh+.13&&dx<.19)roof=y+.01;if(y>=hh+.13&&y<hh+.17&&dx<.19-(y-hh-.13)*4.5)roof=y+.01;}
  if(y<roof){c=l==1?vec3(.15,.11,.30):vec3(.085,.06,.18);if(y<hh){vec2 w=vec2(fx*5.,y*(l==1?26.:20.)),wi=floor(w),wf=fract(w);if(wf.x>.3&&wf.x<.75&&wf.y>.3&&wf.y<.78&&h2(wi+id*7.+fl)>.80)c=h2(wi+id)>.4?vec3(.86,.58,.26):vec3(.38,.40,.66);}}}}
void main(){vec2 p=pix();ivec2 ip=ivec2(gl_FragCoord.xy);vec3 ro=uRo,rd=ray(p);vec4 g0=texelFetch(G0,ip,0),g1=texelFetch(G1,ip,0),g2=texelFetch(G2,ip,0);
 float RX=uRoom.x,RH=uRoom.y,DW=uRoom.z,RB=uRoom.w,DH=4.3,FH=6.6,FW=5.2;
 float t=1e4;vec3 al=vec3(0),N=vec3(0,1,0);float add=0.;int m=0;vec3 c=vec3(0);
 float tf=rd.y<-1e-4?-ro.y/rd.y:1e4,tz=abs(rd.z)>1e-4?-ro.z/rd.z:-1.;vec3 pz=ro+rd*tz;bool in0=ro.z<0.,op=tz>0.&&abs(pz.x)<DW&&pz.y<DH;bool ins=in0?!(tz>0.&&op&&tz<tf):op;
 if(in0||op){float a;a=(sign(rd.x)*RX-ro.x)/rd.x;if(a>0.&&a<t){t=a;m=2;}a=(-RB-ro.z)/rd.z;if(a>0.&&a<t){t=a;m=3;}if(rd.y>0.){a=(RH-ro.y)/rd.y;if(a<t){t=a;m=4;}}if(tf<t){t=tf;m=1;}if(in0&&tz>0.&&tz<t){if(op){t=1e4;m=0;ins=false;if(tf<1e4){t=tf;m=1;}}else{t=tz;m=5;}}}
 else{if(tf<t){t=tf;m=1;}if(tz>0.&&tz<t){if(abs(pz.x)<FW&&pz.y<FH+.0){t=tz;m=6;}else if(abs(pz.x)>=FW){float s=floor((abs(pz.x)-FW)/4.5),bh=7.6+3.*h1(s+sign(pz.x)*5.);if(pz.y<bh){t=tz;m=7;}}}}
 vec3 P=ro+rd*t;float px=t/uFoc,L=0.;
 if(m==0){sky(rd,p,c);t=900.;}
 else{float to=.5;float e=0.;
  if(m==1){N=vec3(0,1,0);bool street=P.z>0.;float s=0.;
   if(street){al=vec3(.36,.36,.46);float n=n2(P.xz*9.);if(px<.05&&n>.74)al*=1.35;if(px<.05&&n<.2)al*=.72;if(P.z<2.6){al=vec3(.45,.42,.50);vec2 f=fract(P.xz/1.3);if(min(f.x,f.y)<max(.03,px*.9))al=vec3(.22,.20,.30);if(P.z>2.45)al=vec3(.70,.66,.68);}
    // Naesse spiegelt das Feuer
    float w=fbm(P.xz*vec2(.8,1.7)+3.);if(P.z>1.2){vec3 rr=normalize(vec3(rd.x+(n2(vec2(P.x*5.,P.z*22.))-.5)*.10,-rd.y,rd.z));vec4 f=fire(P,rr,1e3,p);if(f.w>0.&&w>.36+.25*by(p)){c=f.rgb*vec3(.66,.52,.60);e=1.;}}}
   else{al=vec3(.44,.37,.42);if(px<.05){float n=n2(P.xz*6.);if(n>.72)al*=1.25;if(n<.24)al*=.7;}vec2 f=fract(P.xz/1.9+.3);if(min(f.x,f.y)<max(.016,px*.6))al=vec3(.18,.13,.20);if(n2(P.xz*5.3+40.)>.66&&n2(P.xz*19.+T*.4)>.60&&px<.02&&t>2.2){c=vec3(.95,.42,.10);e=1.;}}
   for(int i=0;i<6;i++){vec4 h=uSh[i];if(h.w<=0.)continue;vec2 d=P.xz-h.xy;d.y-=clamp(d.y,0.,h.z);float r=length(d)/h.w;s=max(s,(1.-smoothstep(.55,1.,r)));}
   if(e>0.&&s>.3)e=0.;L=uLv.x*.8+lit(P,N)-s*.34;L=max(L,.03);
  }else if(m==6||m==7){N=vec3(0,0,1);float b=brick(P.xy,t,to);al=vec3(.50,.23,.24)*(.80+.42*to);if(m==7)al=mix(al,vec3(.32,.26,.40),.6);if(b>.5)al*=.55;
   if(m==6){float dx=abs(P.x);if(P.y>DH&&P.y<DH+.45&&dx<DW+.35){al=vec3(.60,.54,.56);if(abs(P.y-DH-.40)<.05)al*=.6;}if(dx<DW+.22&&dx>=DW&&P.y<=DH)al=vec3(.46,.42,.50)*(fract(P.y/.55)<.09?.6:1.);if(P.y>FH-.5){al=vec3(.50,.44,.50);if(P.y<FH-.42||fract(P.x/.5)<.12)al*=.62;}
    float so=smoothstep(DW+2.4,DW*.4,dx)*smoothstep(DH-.4,DH+.2,P.y)*smoothstep(FH+.8,DH,P.y);if(so*1.3+n2(P.xy*2.6)*.7>1.08)al*=.45;L=uLv.x*.8+lit(P,N)+.55*uFl*exp(-max(0.,length(vec2(max(0.,dx-DW),max(0.,P.y-DH))))*1.2)*(.6+.4*n2(P.xy*1.4+T*2.));}
   else{vec2 u=vec2(mod(abs(P.x)-FW,1.5),mod(P.y-.6,2.1));if(u.x>.35&&u.x<1.1&&u.y>.4&&u.y<1.7){al=vec3(.20,.20,.38);vec2 id=floor(vec2((P.x)/1.5,(P.y-.6)/2.1));if(h2(id+9.)>.62){c=u.y>1.02&&u.y<1.1||abs(u.x-.72)<.04?vec3(.35,.18,.20):vec3(.92,.66,.30);e=1.;}}else if(u.x>.25&&u.x<1.2&&u.y>.28&&u.y<1.8)al=vec3(.40,.36,.48);L=uLv.x*.7+lit(P,N)*.8;}
  }else{N=m==2?vec3(-sign(rd.x),0,0):m==3?vec3(0,0,1):m==4?vec3(0,-1,0):vec3(0,0,-1);vec2 u=m==2?P.zy:m==4?P.xz:P.xy;
   if(m==4){al=vec3(.34,.24,.28);if(fract(u.y/1.6)<.22)al=vec3(.20,.12,.16);}
   else{float k=floor(u.x/.62);al=vec3(.50,.31,.27)*(.70+.5*h1(k+9.));if(fract(u.x/.62)<max(.05,px*.8/.62))al=vec3(.13,.08,.12);if(n2(vec2(u.x*7.,u.y*1.3))>.70)al*=.78;
    float sy=mod(u.y,1.55);if(m!=5&&u.y>1.3&&u.y<4.4){if(sy<.10)al=vec3(.60,.38,.26);else if(sy<.62){float q=floor(u.x/.42);float w=h1(q+floor(u.y/1.55)*17.);if(w>.42&&fract(u.x/.42)>.1&&sy<.10+.5*w)al=w>.8?vec3(.30,.42,.50):w>.6?vec3(.56,.30,.22):vec3(.40,.38,.44);}}}
   L=uLv.x*.7+lit(P,N);L*=1.-.35*smoothstep(1.5,5.,P.y);}
  if(e<.5)c=al*LV(L*uLv.w,p,.6);else c*=mix(.4,1.,uLv.w);}
 bool ch=g2.x>.5&&g1.w<t;float dep=t;
 // Umriss: dunkle Linie um die Figur, Lichtkante auf der Feuerseite
 float oc=0.;bool ol=false;float mn=ch?g1.w:1e3;for(int i=0;i<4;i++){ivec2 o=i==0?ivec2(1,0):i==1?ivec2(-1,0):i==2?ivec2(0,1):ivec2(0,-1);ivec2 s=clamp(ip+o,ivec2(0),ivec2(215,383));vec4 a=texelFetch(G2,s,0),b=texelFetch(G1,s,0);if(a.x>.5&&b.w<t+.0&&(g2.x!=a.x||(a.y!=g2.y&&g1.w-b.w>.05)||g1.w-b.w>.13)&&b.w<mn-.004){ol=true;mn=b.w;oc=g2.x==a.x?1.:0.;}}
 if(ch){dep=g1.w;vec3 Q=ro+rd*dep,n=g1.xyz;float mt=g0.w;float k=uLv.x+uLv.y*max(0.,dot(n,uKey)*.80+.20)+lit(Q,n)*.8;float fr=1.-max(0.,dot(n,-rd));k+=uLv.z*uFl*smoothstep(.42,.80,fr)*max(max(0.,dot(n,uRimD)),.62*smoothstep(-.84,-.88,uRimD.z)*step(-.35,n.y));
  if(mt<1.5&&g2.x<9.5)k+=(n2(vec2(dot(Q,vec3(31.,9.,31.)),Q.y*60.))-.5)*.05*min(1.,uFoc/dep/90.);
  c=g0.rgb*LV(k*uLv.w,p,mt==4.?.9:.62);if(mt==2.)c=g0.rgb*mix(.45,1.,uLv.w);if(mt==5.)c=g0.rgb;if(mt==3.)c=g0.rgb*.9;}
 if(ol){dep=min(dep,mn);c=oc>.5&&ch?c*vec3(.45,.38,.52):vec3(.055,.03,.10);}
 vec4 f=fire(ro,rd,dep,p);if(f.w>0.)c=f.rgb;
 // Rauchschichten, gerastert deckend
 for(int i=0;i<uSn;i++){vec4 s=uS[i];float ts=(s.x-ro.z)/rd.z;if(ts<.02||ts>max(dep,0.))continue;vec3 q=ro+rd*ts;vec2 u=q.xy*.55*vec2(1.,.8)+vec2(s.w*7.,-T*.55);u+=.9*vec2(n2(u*1.3+T*.12),n2(u*1.1+9.));float d=fbm(u*1.25);float v=d*1.5-.62+clamp((q.y-s.y)*.30,-.8,.55)*1.0;v*=s.z;if(v>.16+by(p)*.26){float ed=fbm(u*1.25+vec2(.10,.22));float l=.16+.9*(d-ed)+uFl*.34*exp(-max(0.,q.y-s.y)*.42);c=vec3(.62,.50,.62)*LV(l*uLv.w,p,1.);}}
 if(uSmk>0.){vec2 u=vec2(p.x/92.+T*.12,p.y/60.-T*.22);u+=.8*vec2(n2(u*2.),n2(u*2.+7.));float d=fbm(u);float ed=smoothstep(.30,1.05,abs(p.y/H-.42)*1.7+abs(p.x/W-.5)*.7);if(d*uSmk*(.35+1.1*ed)>.44+by(p)*.26)c=vec3(.60,.50,.64)*LV((.20+.7*(d-.5)+.12*uFl)*uLv.w,p,1.);}
 float vg=uVig*smoothstep(.55,1.15,length((p/vec2(W,H)-vec2(.5,.45))*vec2(1.15,1.)*1.5));if(vg>by(p)*1.0+.05)c*=vec3(.52,.46,.66);
 // Lichtkreis um die Katze: ausserhalb verschluckt Rauch das Licht in Stufen
 if(uSpot.w>0.){float r=length((p-uSpot.xy)*vec2(1.,.92))/uSpot.z,s=smoothstep(.70,1.75,r)*uSpot.w;s=floor(s*5.+by(p)*.7)/5.;c=mix(c,c*vec3(.20,.13,.30)+vec3(.018,.012,.04),clamp(s,0.,1.));}
 // Palettenwechsel auf den Schlag: vier Toene
 if(uPal>.5){float l=dot(c,vec3(.42,.46,.12))*4.4+(by(p)-.5)*.6;int i=int(clamp(floor(l),0.,3.));if(uPal<1.5)c=i==0?vec3(.075,.035,.15):i==1?vec3(.40,.12,.36):i==2?vec3(.95,.46,.16):vec3(1.,.93,.70);else c=i==0?vec3(.045,.05,.17):i==1?vec3(.17,.23,.52):i==2?vec3(.47,.66,.86):vec3(.97,.97,.88);}
 if(uWhite>0.)c=mix(c,vec3(1.,.95,.78),uWhite);
 O=vec4(c,1.);}`;
