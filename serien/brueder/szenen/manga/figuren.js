// Figuren mit echter Verkuerzung: Gelenke im Raum, Glieder als Huellen, Gesichter als Flaechen im Raum.
// Die drei Brueder sind ueber Tonwert UND Form getrennt: eins = schwarze Jacke, dunkles Haar, weisser Aermelstreifen;
// zwei = weisse Jacke mit schwarzem Brustband, helles langes Haar; drei = graue Jacke, Strickmuetze. Freund = Kapuze, kein Gesicht.
const nr=v=>{const l=hypot(...v)||1;return v.map(x=>x/l)},kz=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],pl=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k],sk=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],mi=(a,b,u)=>a.map((x,i)=>lerp(x,b[i],u));
const FIG={eins:{jacke:'sw',hose:'sw',haar:'dunkel',streif:1,braue:.1},zwei:{jacke:'hell',hose:'sw',haar:'hell',band:1,braue:.06},drei:{jacke:'grau',hose:'sw',haar:'muetze',braue:.07},freund:{jacke:'sw',hose:'sw',haar:'kapuze',braue:.07},posten:{jacke:'sw',hose:'sw',haar:'stahlhelm',braue:.075},eins2:{jacke:'grau',hose:'sw',haar:'dunkel',braue:.08},zwei2:{jacke:'hell',hose:'sw',haar:'hell',braue:.06},drei2:{jacke:'sw',hose:'sw',haar:'dunkel',braue:.08}};
// Haarstraehnen als eine Masse: erst alle Konturen, dann alle Fuellungen
const straehnen=(L,w,f,l,lw,pf=1)=>{for(const[p,k]of L)ink(p,w*k+lw*2.2,l,pf);for(const[p,k]of L)ink(p,w*k,f,pf)};
// Kopf: c Mitte, s Groesse, E Achsen im Bild (r rechts, d unten, f nach vorn), a Figur, m Mimik {o Auge, z Zorn, mund, l Laecheln, auf Kiefer, bx,by Blick, stern Spiegelung}
function kopf(c,s,E,a,m={},t=0,wind=1,helm=0){
 const pp=(x,y,z)=>{const k=s/(1-(x*E.r[2]+y*E.d[2]+z*E.f[2])*.17);return[c[0]+k*(x*E.r[0]+y*E.d[0]+z*E.f[0]),c[1]+k*(x*E.r[1]+y*E.d[1]+z*E.f[1])]};
 const F=FIG[a],H=F.haar,auf=m.auf||0,jy=y=>y>.42?y+auf*.2*clamp((y-.42)/.2):y,zf=(x,y)=>.47-1.05*x*x-(y>.35?.12*(y-.35):0)+(y<-.12?-.35*(y+.12)**2:0),q=(x,y,d=0)=>pp(x,jy(y),zf(x,y)+d),lw=clamp(pow(s,.62)*.15,.9,8),vorn=E.f[2],de=s>45,A=l=>l.map(p=>q(...p)),R3=l=>l.map(p=>pp(...p));
 const fm=m.kalt?mit({},M.haut,{f:GR,t:ton(.5,SW)}):M.haut,li=(l,w,col,pf)=>ink(A(l),w*s,col||fm.l,pf),hf=H=='hell'?WS:SW,hl=H=='hell'?SW:N?WS:SW,flat=sin(t*8);
 if(H=='kapuze'){ // Rueckenfigur: nur Stoff, Gesicht bleibt im Schatten
  const k=R3([[-.5,.62,-.1],[-.62,.1,-.08],[-.56,-.42,-.1],[-.28,-.82,-.12],[.04,-.92,-.16],[.32,-.8,-.12],[.58,-.4,-.1],[.62,.1,-.08],[.5,.62,-.1],[.2,.82,.12],[-.2,.82,.12]]);form(kv(k),M.sw,lw,s*.2);
  if(vorn>-.15){const R=R3([[-.36,.42,.4],[-.42,0,.42],[-.3,-.42,.42],[0,-.56,.44],[.3,-.42,.42],[.42,0,.42],[.36,.42,.4]]);fuell(kv(R.concat([pp(0,.66,.46)])),SW);if(de)ink(R,s*.035,M.sw.l,2)}
  if(de)for(const x of[-.3,0,.28])ink(R3([[x*.3,-.86,-.2],[x*1.3,-.3,vorn<0?-.62:-.1],[x*1.2,.5,vorn<0?-.5:-.05]]),s*.03,M.sw.l,1);return}
 // Haar hinter dem Kopf
 const w=wind;
 if(H=='hell'){const S=[];for(let i=0;i<9;i++){const x=(i-4)*.125,f=.05*sin(t*6+i*1.3);S.push([R3([[x*.9,-.35,-.42],[x*1.25,.25,-.46],[x*1.35+f-w*.16,.68,-.4],[x*1.4+f*2-w*.36,.98+.1*hash(i*3),-.36]]),1])}straehnen(S,s*.24,hf,hl,lw)}
 form(kreis(...pp(0,-.24,-.07),s*(H=='dunkel'?.555:.53)),H=='hell'?M.hell:M.sw,lw);
 const decke=()=>{ // Haar oder Muetze ueber Stirn und Seiten
  if(H=='stahlhelm'){form(kv(R3([[-.72,-.02,-.05],[-.62,-.36,-.04],[-.42,-.82,-.08],[-.14,-1.02,-.1],[.14,-1.02,-.1],[.42,-.82,-.08],[.62,-.36,-.04],[.72,-.02,-.05],[.5,-.16,.36],[.2,-.24,.6],[-.2,-.24,.6],[-.5,-.16,.36]])),M.grau,lw*1.2,s*.22);ink(R3([[-.66,-.12,.02],[-.46,-.27,.36],[-.18,-.35,.58],[.18,-.35,.58],[.46,-.27,.36],[.66,-.12,.02]]),s*.03,SW,2);for(const o of[-1,1])ink(R3([[.5*o,-.05,.12],[.44*o,.5,.16],[.16*o,.8,.32]]),s*.045,SW,2);return}
  const v=vorn>-.35;
  if(H=='muetze'){const B=R3([[-.545,-.16,.02],[-.56,-.5,-.02],[-.4,-.8,-.04],[-.12,-.94,-.06],[.14,-.94,-.06],[.4,-.8,-.04],[.56,-.5,-.02],[.545,-.16,.02],[.3,-.28,.4],[0,-.32,.49],[-.3,-.28,.4]]);form(kv(B),M.grau,lw,s*.2);
   if(de)for(let i=-3;i<4;i++)ink(R3([[i*.15,-.46,.42-abs(i)*.07],[i*.13,-.7,.26],[i*.05,-.9,.02]]),s*.02,SW,1);
   if(v){const KA=R3([[-.56,-.12,.04],[-.34,-.17,.4],[0,-.2,.54],[.34,-.17,.4],[.56,-.12,.04],[.57,-.36,.03],[.35,-.43,.4],[0,-.47,.53],[-.35,-.43,.4],[-.57,-.36,.03]]);form(kv(KA),M.grau,lw);if(de)for(let i=-6;i<7;i++){const x=i*.085,z=.54-1.3*x*x;ink(R3([[x,-.21+.006*abs(i),z],[x,-.45+.006*abs(i),z]]),s*.026,SW,2)}}
   else ink(R3([[-.55,-.2,-.1],[-.3,-.24,-.5],[0,-.25,-.6],[.3,-.24,-.5],[.55,-.2,-.1]]),s*.2,SW,2);return}
  const n=11,S=[];
  if(H=='dunkel'){for(let i=0;i<n;i++){const u=i/(n-1)*2-1,x=u*.5,z=.44-.95*x*x,h=hash(i*7+3);S.push([R3([[x*.35,-.86,-.08],[x*.9,-.72,z*.7],[x*1.08-.03*w,-.5,z+.06],[x*1.08-.07*w+.02*flat*h,-.27+.1*h-.09*(abs(u)<.3),z+.03]]),1])}
   for(const o of[-1,1])S.push([R3([[.34*o,-.7,0],[.53*o,-.4,.05],[.55*o,-.05,.05],[.49*o,.2,.08]]),1.15],[R3([[.3*o,-.8,-.1],[.58*o,-.5,-.1],[.6*o,-.05,-.12],[.55*o,.22,-.1]]),1.2]);
   for(let i=0;i<7;i++){const x=(i-3)*.15;S.push([R3([[x*.6,-.6,-.1],[x,-.82,-.1],[x*1.25-.1*w,-.96-.05*hash(i),-.14]]),.8])}
   if(!v)for(let i=0;i<7;i++){const x=(i-3)*.15;S.push([R3([[x*.4,-.8,-.3],[x*1.1,-.3,-.58],[x*1.1,.25,-.5]]),1.2])}
   straehnen(S,s*.2,SW,hl,lw*.8);if(de)for(let i=0;i<6;i++){const x=(i-2.5)*.15;ink(R3([[x*.5,-.84,.02],[x*.9,-.7,.3],[x*1.05,-.52,.42-x*x]]),s*.022,WS,1)}}
  else{for(let i=0;i<n;i++){const u=i/(n-1)*2-1,x=u*.46,z=.46-.95*x*x,h=hash(i*5+1);S.push([R3([[-.1,-.88,-.04],[x*.8-.05,-.72,z*.7],[x*1.1,-.46,z+.06],[x*1.15+.04*(u>0?1:-1)-.05*w+.02*flat*h,-.22-.12*(abs(u+.2)<.35)+.1*abs(u),z+.02]]),1])}
   for(const o of[-1,1])S.push([R3([[.2*o,-.84,-.05],[.53*o,-.45,.06],[.57*o,.05,.04],[.55*o-.07*w,.42,.02],[.6*o-.18*w+.04*flat,.72,-.04]]),1.15],[R3([[.2*o,-.86,-.12],[.58*o,-.5,-.12],[.61*o,.05,-.16],[.6*o-.12*w,.5,-.18],[.64*o-.28*w+.05*flat,.88,-.2]]),1.2]);
   if(!v)for(let i=0;i<8;i++){const x=(i-3.5)*.15;S.push([R3([[x*.3,-.85,-.25],[x*1.1,-.3,-.58],[x*1.15,.3,-.52],[x*1.2-.15*w,.85,-.46]]),1.2])}
   straehnen(S,s*.17,WS,SW,lw*.8);if(de)for(let i=0;i<8;i++){const x=(i-3.5)*.13;ink(R3([[-.1+x*.3,-.86,.02],[x*.9-.03,-.7,.3],[x*1.1,-.48,.44-x*x]]),s*.018,SW,1)}}};
 const helmB=()=>{const he=max(0,(helm||1)-1),R0=R3,R3h=l=>R0(l.map(p=>[p[0],p[1]-he,p[2]])),f=vorn>-.3,mh=a=='zwei'?M.hell:M.sw,k=R3h([[-.6,.3,-.1],[-.64,-.1,-.05],[-.6,-.55,-.06],[-.36,-.9,-.08],[0,-1.02,-.1],[.36,-.9,-.08],[.6,-.55,-.06],[.64,-.1,-.05],[.6,.3,-.1],[.5,.2,.12],[.47,-.16,.3],[.3,-.31,.46],[0,-.35,.56],[-.3,-.31,.46],[-.47,-.16,.3],[-.5,.2,.12]]);form(kv(k),mh,lw*1.2,s*.2);
  if(H=='muetze'&&f&&!he){const Y=[[-.52,-.02,.1],[-.33,-.1,.42],[0,-.13,.55],[.33,-.1,.42],[.52,-.02,.1],[.52,-.2,.12],[.33,-.31,.44],[0,-.36,.57],[-.33,-.31,.44],[-.52,-.2,.12]];form(kv(R3(Y)),M.grau,lw*.7);if(de)for(let i=-5;i<6;i++){const x=i*.09,z=.55-1.3*x*x;ink(R3([[x,-.14+.02*abs(i)*.5,z],[x,-.34+.012*abs(i),z]]),s*.024,SW,2)}}
   if(f){ink(R3h([[-.5,.2,.14],[-.48,-.16,.32],[-.3,-.31,.48],[0,-.35,.58],[.3,-.31,.48],[.48,-.16,.32],[.5,.2,.14]]),s*.06,mh.l,2);const st=ek([...Array(10)].map((_,i)=>{const w=i/10*TAU-PI/2,r=i%2?.095:.235;return pp(r*cos(w),-.66-he+r*sin(w),.42+.25*r*sin(w))}));X.lineJoin='miter';X.strokeStyle=mh.l;X.lineWidth=s*.05;X.stroke(st);fuell(st,RT);
   if(de&&!he)for(const o of[-1,1])ink(R3h([[.5*o,.2,.1],[.42*o,.52,.16],[.14*o,.78,.34]]),s*.04,SW,2)}};
 if(vorn<-.3){if(helm!=1)decke();if(helm)helmB();return}
 // Gesicht: Maske, Seiten, Profil als eine Kontur
 const J=l=>l.map(([x,y,z])=>pp(x,jy(y),z)),sp=o=>[[.36,-.38,.26],[.47,-.3,-.08],[.49,0,-.1],[.43,.36,-.03],[.34,.52,.1],[.1,.72,.36],[.25,.3,.34]].map(p=>[p[0]*o,p[1],p[2]]);
 const mask=[[0,-.5,.38],[.24,-.46,.33],[.38,-.32,.26],[.42,-.1,.27],[.445,.1,.24],[.4,.33,.23],[.29,.55,.26],[.13,.7,.36],[0,.735,.4]],mk=J(mask.concat(mask.slice(1,-1).reverse().map(p=>[-p[0],p[1],p[2]])));
 const prof=J([[0,-.5,.4],[0,-.18,.475],[0,-.03,.45],[0,.1,.53],[0,.215,.625],[0,.262,.6],[0,.285,.5],[0,.345,.5],[0,.385,.535],[0,.43,.505],[0,.475,.53],[0,.53,.475],[0,.64,.5],[0,.72,.45],[0,.75,.33],[0,.5,.1],[0,-.3,.1]]);
 const G=uni([mk,J(sp(1)),J(sp(-1)),prof]);
 if(!helm)for(const o of[-1,1])if(o*E.r[2]>-.35){const e=R3([[.47*o,-.08,-.1],[.55*o,-.12,-.16],[.56*o,.02,-.17],[.5*o,.15,-.1]]);form(kv(e),fm,lw);if(de)ink(R3([[.5*o,-.06,-.1],[.53*o,-.03,-.13],[.5*o,.08,-.1]]),s*.025,fm.l)}
 form(G,fm,lw);X.save();X.clip(G);
 if(de){const o=m.li||-1,sh=s>190?fm.t:m.kalt?'#7d7c7b':'#c9c7c2',d=SW;fuell(kv(A([[.2*o,-.5],[.32*o,-.2],[.28*o,.1],[.33*o,.3],[.18*o,.5],[.1*o,.75],[.6*o,.75],[.7*o,-.4]])),sh);
  if(m.hart)fuell(kv(A([[.36*o,-.5],[.39*o,-.14],[.365*o,.1],[.38*o,.3],[.27*o,.5],[.2*o,.8],[.7*o,.75],[.7*o,-.4]])),d);
  fuell(kv(A([[0,-.1],[.035*o,.05],[.1*o,.24],[.02*o,.27,.1],[0,.1,.05]])),sh);
  if(m.hart)for(const k of[-1,1])fuell(ek(A([[.045*k,-.13],[.17*k,-.05],[.1*k,.04],[.05*k,.08]])),d);
  if(H=='muetze'&&!helm)fuell(kv(A([[-.5,-.4],[.5,-.4],[.46,-.13],[.2,-.17],[0,-.19],[-.2,-.17],[-.46,-.13]])),d)}
 // Augen
 const trae=k=>{const v=m.traene,y0=.1,y1=lerp(.12,.44,clamp(v)),Q=[[.235*k,y0],[.262*k,lerp(y0,y1,.5)],[.262*k,y1]];ink(A(Q),s*.05,fm.l,2);ink(A(Q),s*.024,WS,2);const p=q(.262*k,y1),r=s*.034;form(kv([[p[0],p[1]-r*1.7],[p[0]+r,p[1]],[p[0],p[1]+r],[p[0]-r,p[1]]]),{f:WS,l:fm.l},s*.014)};
 for(const k of[-1,1]){if(vorn<.72&&k*E.r[2]<-.42)continue;const o=m.o??.8,z=m.z??.4,cl=o<.12,al=(x,y)=>[x*k,y+(x-.2)*-.28*z];
  const ob=[al(.07,.045),al(.13,-.016-.05*o),al(.21,-.036-.062*o),al(.29,-.025-.035*o),al(.345,.02)],un=[al(.31,.05+.014*o),al(.22,.056+.044*o),al(.13,.062+.014*o)];
  if(m.freude){ink(A([[.08,.075],[.13,.0],[.205,-.035],[.28,.0],[.335,.08]].map(p=>[p[0]*k,p[1]])),s*.06,fm.l,2);ink(A([[.35,.0],[.42,-.03]].map(p=>[p[0]*k,p[1]])),s*.02,fm.l);const b=[[.05,-.16],[.16,-.24],[.28,-.24],[.38,-.16]].map(p=>[p[0]*k,p[1]]);ink(A(b),s*F.braue,SW,2);if(m.traene&&de)trae(k);continue}
  if(!cl){const w=kv(A(ob.concat(un)));fuell(w,WS);X.save();X.clip(w);const[ix0,iy]=al(.205,.012+(m.by||0)*.04),p=q(ix0+(m.bx||0)*.05,iy),r=s*(m.iris||.062);if(m.stern){fuell(kreis(p[0],p[1],r*1.18),SW);const v=m.stern,L=(a,b,c,d,w)=>ink([[p[0]+a*r*v,p[1]+b*r*v],[p[0]+c*r*v,p[1]+d*r*v]],r*w*v,WS,2);L(-.95,-.1,.95,-.3,.26);L(0,-.2,0,.42,.13);L(-.45,-.14,0,.4,.07);L(.45,-.24,0,.4,.07);fuell(kreis(p[0],p[1]+r*.2*v,r*.2*v),WS);for(const o of[-.3,.3])fuell(kreis(p[0]+o*r*v,p[1]+r*.52*v,r*.12*v),WS);fuell(kreis(p[0]-r*.62,p[1]-r*.66,r*.2),WS)}else{fuell(kreis(p[0],p[1],r),SW);if(r>4)fuell(kreis(p[0]-r*.35,p[1]-r*.4,r*.32),WS)}X.restore()}
  ink(A(ob),s*(.055+.012*z),fm.l,2);ink(A(un),s*.018,fm.l);
  if(de){ink(A(ob.slice(1).map(p=>[p[0],p[1]-.045])),s*.014,fm.l);ink(A([[.12*k,.125],[.2*k,.145],[.28*k,.12]]),s*.014,fm.l)}
  const b=[[.045,-.075+.05*z],[.15,-.15+.01*z],[.27,-.2-.03*z],[.38,-.15-.09*z]].map(p=>[p[0]*k,p[1]-(m.h||0)*.08]);ink(A(b),s*F.braue,SW,2);if(m.traene&&de)trae(k)}
 if(de&&(m.z??.4)>.4)for(const k of[-1,1])ink(A([[.025*k,-.16],[.03*k,-.1],[.015*k,-.05]]),s*.02,fm.l);
 // Nase, Mund
 const L=fm.l;if(vorn>.8)ink(A([[-.02,.1,.06],[-.045,.2,.09],[-.075,.245,.02]]),s*.02,L);ink(A([[-.075,.25],[-.03,.27,.07],[0,.282,.1],[.03,.27,.07],[.075,.25]]),s*.03,L);
 if(de)for(const k of[-1,1])ink(A([[.1*k,.24],[.17*k,.34],[.19*k,.45+.05*auf]]),s*(.012+.012*(m.l||0)),L);
 const lx=m.l||0,mu=m.mund||'zu',br=mu=='grins'?.2:.15,ec=.43-.06*lx,P=(x,y)=>pp(x,y,zf(x,min(y,.6)));
 if(mu=='zu'){li([[-br,ec+.01],[-.05,.43],[.05,.43],[br,ec]],.032);li([[-.06,.52],[0,.53],[.06,.52]],.02)}
 else{const z=mu=='zahn'||mu=='grins',h=mu=='zahn'?.075:mu=='grins'?.075+.05*auf:.05+.2*auf,O=[[-br,ec],[-.07,.4-.01*lx],[0,.405],[.07,.4-.01*lx],[br,ec],[br*.72,ec+.03+h*.75],[0,.42+h*1.15],[-br*.72,ec+.03+h*.75]].map(p=>P(...p)),mf=kv(O);fuell(mf,z?WS:SW);X.save();X.clip(mf);
  if(z){for(let i=-4;i<5;i++)ink([P(i*.04,.36),P(i*.043,.6)],s*.01,SW,2);ink([P(-br,ec+.035),P(0,.41+h*.55),P(br,ec+.035)],s*.018,SW,2)}else{fuell(kv([P(-br,ec-.03),P(0,.37),P(br,ec-.03),P(br*.8,ec+.03),P(0,.445+.02*auf),P(-br*.8,ec+.03)]),WS);fuell(kv([P(-.09,.6+.06*auf),P(0,.5+.11*auf),P(.09,.6+.06*auf),P(0,.75)]),GR)}X.restore();ink(O.concat([O[0]]),s*.026,L,2)}
 X.restore();if(helm!=1)decke();if(helm)helmB();
}
// Hand im Raum: w Gelenk, D Richtung Unterarm, G Griffachse, S Seite zur die Finger sich schliessen, k Groesse
function hand(w,D,G,S,k,m,lw,offen=0){const T=[],A=nr(pl(G,D,-sk(G,D))),B0=nr(kz(D,A)),B=sk(B0,S)<0?B0.map(x=>-x):B0,at=(d,a,b)=>pl(pl(pl(w,D,d*k),A,a*k),B,b*k),kp=(...P)=>{const C=P.map(([p,r])=>{const q=pr(p);return[q[0],q[1],r*k*q[3],q[2]]}),o=[];for(let i=0;i<C.length-1;i++)o.push(huell([C[i],C[i+1]]));T.push({d:C.reduce((a,c)=>a+c[3],0)/C.length,o,C})};
 kp([at(.012,0,0),.022],[at(.05,.018,0),.022]);kp([at(.012,0,0),.022],[at(.05,-.02,0),.02]);
 for(let i=0;i<4;i++){const a=.03-.0195*i,l=[.95,1.05,1,.82][i],r=.0118;if(offen){const z=a*.5*offen;kp([at(.062,a,0),r],[at(.062+.034*l,a+z*.6,.006),r*.95],[at(.062+.066*l,a+z*1.2,.016),r*.8])}else kp([at(.066,a,.0),r*1.08],[at(.077,a,.03),r],[at(.05,a,.046),r*.95])}
 if(offen)kp([at(.02,.02,.006),.013],[at(.045,.05,.014),.0125],[at(.062,.068,.018),.01]);else kp([at(.022,.024,.01),.0135],[at(.05,.034,.045),.0125],[at(.054,.008,.06),.0112]);
 T.sort((a,b)=>b.d-a.d);for(const q of T){const u=uni([],q.o),c=q.C[q.C.length-1];form(u,m,lw*.8,c[2]*.55);if(lw>3&&q.C.length>2)ink([[q.C[1][0]-c[2]*.6,q.C[1][1]-c[2]*.2],[q.C[1][0],q.C[1][1]+c[2]*.15],[q.C[1][0]+c[2]*.6,q.C[1][1]-c[2]*.2]],lw*.8,m.l)}}
const GRIFF={V:{r:[0,1,0]},H:{r:[0,1,0]}},QUER={V:{r:[0,0,1]},H:{r:[0,0,1]}};
// Mensch: o {x,y,z Fusspunkt, g Drehung (0 nach rechts, PI/2 zur Kamera), h Groesse, p Pose, a Figur, s seitliche Winkel, nick, kipp, m Mimik, w Griffe, helm, oben (nur Oberkoerper)}
function mann(o){const p=o.p,h=o.h||1,g=o.g??PI/2,a=o.a||'eins',FA=FIG[a],t=o.t||0,F=[cos(g),0,-sin(g)],L=[-sin(g),0,-cos(g)],cn=cos(o.nick||0),sn=sin(o.nick||0),cq=cos(o.kipp||0),sq=sin(o.kipp||0),hp=p.h;
 const vr=(f,u,l)=>{const A=f*cn+u*sn,B=u*cn-f*sn,C=B*cq-l*sq,D=B*sq+l*cq;return[A*F[0]+D*L[0],C,A*F[2]+D*L[2]]},lok=q=>pl([o.x+hp[0]*h*F[0],o.y+hp[1]*h,o.z+hp[0]*h*F[2]],vr(q[0]-hp[0],q[1]-hp[1],q[2]),h);
 const st=(q,l,w,s)=>[q[0]+l*sin(w)*cos(s),q[1]-l*cos(w)*cos(s),q[2]+l*sin(s)],S=mit({aV:[.22,.05],aH:[.22,.05],bV:[.09,.02],bH:[.09,.02]},o.s),J={},hu=[hp[0],hp[1],0],su=[hp[0]+.30*sin(p.r),hp[1]+.30*cos(p.r),0],tw=o.d??clamp((p.aV[0]-p.aH[0])*.12,-.3,.3);
 for(const[k,q]of[['V',1],['H',-1]]){const s0=[su[0]+tw*q*.1*cos(p.r),su[1]-.025-tw*q*.1*sin(p.r)+(p.sch||0),.108*q],e=st(s0,.165,p['a'+k][0],S['a'+k][0]*q),w=st(e,.15,p['a'+k][1],S['a'+k][1]*q),b0=[hu[0]-tw*q*.04,hu[1],.055*q],kn=st(b0,.235,p['b'+k][0],S['b'+k][0]*q),fu=st(kn,.225,p['b'+k][1],S['b'+k][1]*q),f=p.f[k=='V'?0:1];J['a'+k]=[s0,e,w].map(lok);J['b'+k]=[b0,kn,fu,[fu[0]+.075*cos(f),fu[1]+.075*sin(f)-.012,fu[2]+.012*q],[fu[0]-.018,fu[1]-.012,fu[2]]].map(lok)}
 const Hu=lok(hu),Su=lok(su),kr=p.r*.6+p.k,ha=lok([su[0]+.045*sin(kr),su[1]+.045*cos(kr),0]),ko=lok([su[0]+.103*sin(kr)+.014,su[1]+.103*cos(kr),0]),q0=pr(Su);if(q0[2]<.12)return null;const px=h*q0[3],de=px>330?2:px>110?1:0,lw=clamp(pow(px,.6)*.062,.8,8),T=[],c=(q,r)=>{const e=pr(q);return[e[0],e[1],r*h*e[3],e[2]]};
 const jk=M[FA.jacke],ho=M[FA.hose],zu=(d,f)=>T.push({d,f});
 // Keilfalten vom Rand her, wie mit der Feder gezogen
 const falten=(A,B,m,n,sd)=>{const l=hypot(B[0]-A[0],B[1]-A[1])||1,e=[(B[0]-A[0])/l,(B[1]-A[1])/l],nn=[-e[1],e[0]];for(let k=0;k<n;k++){const s=(k+sd)%2?1:-1,v=(k+.35+.3*hash(k+sd*5))/n,r=lerp(A[2],B[2],v),x=lerp(A[0],B[0],v),y=lerp(A[1],B[1],v),la=.9+.7*hash(k*3+sd);ink([[x+nn[0]*r*1.05*s,y+nn[1]*r*1.05*s],[x+nn[0]*r*.35*s+e[0]*r*.22,y+nn[1]*r*.35*s+e[1]*r*.22],[x-nn[0]*r*(la-.9)*s+e[0]*r*.62,y-nn[1]*r*(la-.9)*s+e[1]*r*.62]],max(lw*1.2,r*.17),m.l,1)}};
 const glied=(Q,m,bias=0,falt=0)=>{const C=Q.map(([q,r])=>c(q,r));if(C.some(q=>q[3]<.1))return;const R=[];for(let i=0;i<C.length-1;i++)R.push(huell([C[i],C[i+1]]));const d=C.reduce((a,q)=>a+q[3],0)/C.length+bias*h;zu(d,()=>{const u=uni([],R),r=C[0][2];form(u,m,lw,de?r*.5:0);if(de&&falt){X.save();X.clip(u);for(let i=0;i<C.length-1;i++)falten(C[i],C[i+1],m,falt,i);X.restore()}});return C};
 // Aermel mit Stoff: Kontur beult an Schulter, Ellbogen und Buendchen aus, Falten laufen in die Beuge
 const aermel=(s0,e,w,m,bias)=>{const P=[[s0,.056],[mi(s0,e,.5),.052],[e,.05],[mi(e,w,.45),.05],[mi(e,w,.82),.041]],C=P.map(([q,r])=>c(q,r));if(C.some(q=>q[3]<.1))return;const Cw=c(w,.031),Cb=c(mi(e,w,.8),.034),d=C.reduce((a,q)=>a+q[3],0)/C.length+bias*h;zu(d,()=>{const R=[],sg=[];
  form(uni([],[huell([Cb,Cw])]),M.sw,lw);
  for(let i=0;i<C.length-1;i++){const A=C[i],B=C[i+1],l=hypot(B[0]-A[0],B[1]-A[1]);if(l<max(A[2],B[2])*.55||!de){R.push(huell([A,B]));continue}
   const n=[-(B[1]-A[1])/l,(B[0]-A[0])/l],la=[],re=[];for(let k=0;k<=4;k++){const u=k/4,x=lerp(A[0],B[0],u),y=lerp(A[1],B[1],u),r=lerp(A[2],B[2],u),b=z=>1+.075*sin(u*PI*(i==0?2:3)+z*2.6+i*1.7)*(i==1||i==2?1.35:1)*(k==0||k==4?.3:1);la.push([x+n[0]*r*b(1),y+n[1]*r*b(1)]);re.push([x-n[0]*r*b(2.2),y-n[1]*r*b(2.2)])}sg.push(la.concat(re.reverse()))}
  for(const q of C)R.push([...Array(14)].map((_,i)=>[q[0]+q[2]*.97*cos(i*.4488),q[1]+q[2]*.97*sin(i*.4488)]));
  const u=uni(sg,R);form(u,m,lw,de?C[0][2]*.5:0);if(!de){if(FA.streif)ink([C[0],C[2],C[4]],C[0][2]*.5,WS,2);return}
  X.save();X.clip(u);if(FA.streif){const o=C.map((q,i)=>{const a=C[max(0,i-1)],b=C[min(4,i+1)],l=hypot(b[0]-a[0],b[1]-a[1])||1;return[q[0]+(b[1]-a[1])/l*q[2]*.3,q[1]-(b[0]-a[0])/l*q[2]*.3]});ink(o,C[1][2]*.52,WS,2)}
  falten(C[0],C[2],m,2,1);falten(C[2],C[4],m,1,4);const E1=C[2],a1=[C[1][0]+C[3][0]-2*E1[0],C[1][1]+C[3][1]-2*E1[1]],l1=hypot(...a1);if(l1>E1[2]*.3){const b=[a1[0]/l1,a1[1]/l1],n=[-b[1],b[0]];for(const k of[-.9,.9])ink([[E1[0]+b[0]*E1[2]*1.05,E1[1]+b[1]*E1[2]*1.05],[E1[0]+b[0]*E1[2]*.3+n[0]*k*E1[2]*.45,E1[1]+b[1]*E1[2]*.3+n[1]*k*E1[2]*.45],[E1[0]-b[0]*E1[2]*.1+n[0]*k*E1[2]*.8,E1[1]-b[1]*E1[2]*.1+n[1]*k*E1[2]*.8]],E1[2]*.1,m.l,1)}
  X.restore()})};
 // Beine
 if(!o.oben)for(const k of['V','H']){const[b0,kn,fu,ze,fe]=J['b'+k];glied([[ze,.024],[fe,.029],[fu,.032]],{f:N?WS:SW,l:N?SW:WS},.004);if(de)glied([[pl(ze,vr(0,-.016,0),h),.013],[pl(fe,vr(0,-.02,0),h),.013]],{f:N?SW:WS,l:SW},-.002);
  glied([[b0,.075],[mi(b0,kn,.55),.072],[kn,.058]],ho,0,1);glied([[kn,.057],[mi(kn,fu,.45),.054],[fu,.044]],ho,.001,1)}
 // Rumpf
 const cr=cos(p.r),sr=sin(p.r),tp=(s,f,k=1)=>{const x=(.09+.03*s)*k,z=(.076+.024*sin(s*2.4))*k,w=tw*s*.9,d=cos(f)*z+sin(f)*w*.1;return lok([lerp(hu[0],su[0],s)+cr*d,lerp(hu[1],su[1],s)-sr*d,sin(f)*x])},auge=nr([KA.o[0]-Su[0],KA.o[1]-Su[1],KA.o[2]-Su[2]]),vf=vr(cr,-sr,0),vl=vr(0,0,1),si=f=>sk(auge,[0,1,2].map(i=>vf[i]*cos(f)+vl[i]*sin(f)))>.08;
 const sV=mi(J.aV[0],Su,.12),sH=mi(J.aH[0],Su,.12),U=[[tp(.72,0,.0),.104],[tp(.35,0,0),.092],[Hu,.092]].map(q=>c(...q)),sc=[c(sV,.054),c(sH,.054)];
 zu(pr(mi(Hu,Su,.55))[2],()=>{if(sc.concat(U).some(q=>q[3]<.08))return;const u=uni([],[huell([sc[0],sc[1],U[0]]),huell([c(mi(Su,ha,.75),.05),sc[0],sc[1]].map((q,i)=>i?[q[0],q[1]+q[2]*.35,q[2]*.65]:q)),huell([U[0],U[1]]),huell([U[1],U[2]])]);form(u,jk,lw,de?U[0][2]*.4:0);X.save();X.clip(u);
  const vo=si(0)?0:PI,bog=(s,w,col)=>{let l=[];for(let i=0;i<=12;i++){const f=lerp(-1.5,1.5,i/12)+vo;if(si(f))l.push(pr(tp(s,f)))}if(l.length>1)ink(l,w,col,2)};
  if(FA.band){bog(.68,.075*px+lw*2,SW);bog(.68,.03*px,WS)}
  if(FA.streif)bog(.8,.03*px,WS);
  if(de){for(let i=0;i<6;i++){const f=(i-2.5)*.42+vo;if(si(f))ink([tp(.06,f),tp(.2,f),tp(.36+.1*hash(i),f+.12*(i%2?1:-1))].map(pr),lw*2,jk.l,1)}
   for(const k of[1,-1])for(let i=0;i<2;i++){const f=vo+k*(1.05-.1*i);if(si(f))ink([tp(.9-.08*i,f),tp(.78-.1*i,f-k*.25),tp(.6-.1*i,f-k*.42)].map(pr),lw*2.2,jk.l,1)}
   if(si(0)){ink([tp(1.05,0),tp(.55,0),tp(0,0)].map(pr),lw*1.6,jk.l,2);if(de>1)ink([tp(1.05,.07),tp(.55,.07),tp(0,.07)].map(pr),lw*.8,jk.l,2)}
   bog(.04,.05*px+lw*1.5,jk.l);bog(.04,.05*px,FA.jacke=='grau'?SW:jk.f)}
  X.restore()});
 // Kragen: zwei Klappen liegen vor dem Hals
 zu(pr(Su)[2]-.12*h,()=>{if(!de||!si(0)||o.kragen===0)return;for(const k of[1,-1]){const v=[tp(1.2,.95*k,.75),tp(1.1,.35*k,1.02),tp(.93,.12*k,1.08),tp(.9,.62*k,1.06),tp(1.06,1.15*k,1)].map(pr);if(!v.some(q=>q[2]<.1))form(kv(v),jk,lw)}});
 // Schoss
 if(!o.oben){const Kn=['V','H'].map(k=>c(mi(J['b'+k][0],J['b'+k][1],.35),.076)),C=[c(Hu,.09),...Kn];if(!C.some(q=>q[3]<.1))zu(C[0][3]+.01*h,()=>form(uni([],[huell(C)]),ho,lw,de?C[0][2]*.4:0))}
 // Hals und Kopf
 const E={r:kd(...vr(0,0,-1)),d:kd(...vr(-sin(kr),-cos(kr),0)),f:kd(...vr(cos(kr),-sin(kr),0))};if(o.kd){const A=o.kd,cy=cos(A[0]),sy=sin(A[0]),r=E.r.map((x,i)=>x*cy-E.f[i]*sy),f=E.f.map((x,i)=>x*cy+E.r[i]*sy),cp=cos(A[1]||0),sp=sin(A[1]||0);E.r=r;E.f=f.map((x,i)=>x*cp+E.d[i]*sp);E.d=E.d.map((x,i)=>x*cp-f[i]*sp)}for(const k of['r','d','f'])E[k]=[E[k][0],-E[k][1],-E[k][2]];
 const kc=c(ko,.094);glied([[mi(Su,ha,.1),.047],[ha,.041]],a=='freund'?M.sw:mit({},M.haut,{s:0}),.05);
 zu(kc[3]-(E.f[2]>0?(o.kopfv??.05):-.02)*h,()=>{if(kc[3]<.1)return;if(kc[2]>7)kopf(kc,kc[2],E,a,o.m,t,o.wind??1,o.helm);else form(kreis(kc[0],kc[1],kc[2]*.9),a=='zwei'?M.hell:a=='drei'?M.grau:M.sw,lw)});
 // Arme, Haende
 for(const[k,q]of[['V',1],['H',-1]]){const[s0,e,w]=J['a'+k],D=nr(pl(w,e,-1)),hd=pl(w,D,.045*h);aermel(s0,e,w,jk,-.012);
  const of=(o.offen||'').includes(k),hs=h*(of?.74:.8),wa=o.w&&o.w[k],G=wa?nr(vr(...wa.r)):vr(0,1,0),S2=wa&&wa.s?vr(...wa.s):vr(.35,0,-q*.9);J['g'+k]=pl(pl(w,D,.052*hs),nr(S2),.024*hs);
  if(px>120)zu(pr(hd)[2]-(o.hv??.06)*h,()=>hand(w,D,G,S2,hs,M.haut,lw*.75,of?1:0));else glied([[w,.024],[hd,.03]],M.haut,-.02)}
 if(o.extra)o.extra(J,zu,{h,hx:su[0],hy:su[1]-.2,lok,px,lw,vr,tp,c,pr,Su,Hu,ko});
 if(o.nur)return{J,vr};T.sort((a,b)=>b.d-a.d);for(const q of T)q.f();return{J,px,lw,ko:kc,lok,Hu,Su,vr}}
// Pfeil: Spitze an b, Federn an a (keine roten Federn: Rot gehoert dem Faden)
const pfeil=(a,b,k=1)=>{const D=nr(pl(b,a,-1)),w=.012*k;lin3(a,b,w*2.4,N?WS:SW);lin3(a,b,w,N?SW:WS);const A=pr(a),B=pr(b);if(A[2]<.09||B[2]<.09)return;const L=hypot(...pl(b,a,-1)),u=pr(pl(a,D,L*.22)),dx=u[0]-A[0],dy=u[1]-A[1],l=hypot(dx,dy)||1,r=.04*k*A[3],n=[-dy/l*r,dx/l*r];for(const s of[1,-1]){const f=ek([[A[0],A[1]],[A[0]-dx*.25+n[0]*s,A[1]-dy*.25+n[1]*s],[u[0]-dx*.25+n[0]*s,u[1]-dy*.25+n[1]*s],[u[0],u[1]]]);X.strokeStyle=SW;X.lineWidth=max(2,r*.2);X.lineJoin='miter';X.stroke(f);fuell(f,s>0?WS:GR);if(r>14)for(let i=1;i<5;i++){const v=i/5,x=lerp(A[0],u[0],v),y=lerp(A[1],u[1],v);ink([[x,y],[x-dx*.25+n[0]*s,y-dy*.25+n[1]*s]],max(1.5,r*.07),SW,1)}}
 const v=pr(pl(b,D,-.12*k)),dd=[B[0]-v[0],B[1]-v[1]],ll=hypot(...dd)||1,e=[-dd[1]/ll,dd[0]/ll],r2=max(.035*k*v[3],1),f=ek([[B[0],B[1]],[v[0]+e[0]*r2,v[1]+e[1]*r2],[v[0]+dd[0]*.2,v[1]+dd[1]*.2],[v[0]-e[0]*r2,v[1]-e[1]*r2]]);X.strokeStyle=SW;X.lineWidth=max(2,r2*.35);X.stroke(f);fuell(f,WS);fuell(ek([[B[0],B[1]],[v[0]+e[0]*r2,v[1]+e[1]*r2],[v[0]+dd[0]*.2,v[1]+dd[1]*.2]]),SW)};
// Bogen in Hand V, Sehne in Hand H (pull 0..1 gespannt); nach(a,e) zeichnet den Faden am Pfeil
const bogen=(pull,mitPfeil,k=1,nach)=>(J,zu,q)=>{const v=J.gV,h=J.gH,D=nr(pl(v,J.aV[0],-1)),up=nr(pl(q.vr(0,1,0),D,-sk(q.vr(0,1,0),D))),hh=(q.h||1)*k,b=[];for(let i=-6;i<=6;i++){const s=i/6;b.push(pl(pl(v,up,s*.42*hh),D,-(s*s)*(.13+.1*pull)*hh+(abs(s)>.85?.03*hh:0)))}const mz=mi(mi(b[0],b[12],.5),h,min(1,pull));zu(pr(v)[2]-.01,()=>{for(const[w,c]of[[.04,N?WS:SW],[.022,N?SW:GR]])for(let i=0;i<12;i++)lin3(b[i],b[i+1],w*hh*(1-.5*abs(i-5.5)/6),c);lin3(b[0],mz,.006*hh,lin());lin3(b[12],mz,.006*hh,lin());if(mitPfeil){const a=pl(mz,D,-.02),e=pl(v,D,.12*hh);pfeil(a,e,hh);if(nach)nach(a,e)}})};
const PO=(x={})=>mit({h:[0,.48],r:.03,k:.02,aV:[.12,.28],aH:[-.1,.1],bV:[.07,-.02],bH:[-.1,-.14],f:[0,0]},x);

// Arm so stellen, dass das Handgelenk am Ziel liegt. ziel relativ zur Schulter [vor, hoch, zur Seite], pol = Richtung des Ellbogens
const armIK=(ziel,pol)=>{const a=.165,b=.15,L=min(hypot(...ziel),a+b-.004),D=nr(ziel),q=(a*a+L*L-b*b)/(2*L),h=sqrt(max(0,a*a-q*q)),P=nr(pl(pol,D,-sk(pol,D))),E=pl(D.map(x=>x*q),P,h),Z=D.map(x=>x*L),V=pl(Z,E,-1),w=v=>atan2(v[0],-v[1]),s=(v,l)=>Math.asin(clamp(v[2]/l,-1,1));return{w:[w(E),w(V)],s:[s(E,a),s(V,b)]}};

// Hand k ('V'|'H') wirklich ans Ziel (Weltpunkt der Griffmitte) bringen: rechnet Griffversatz in drei Schritten heraus
const greif=(o,k,ziel,pol)=>{o=mit({d:0},o,{p:mit({},o.p),s:mit({},o.s)});const q=k=='V'?1:-1,h=o.h||1;let z=ziel;for(let i=0;i<4;i++){const r=mann(mit({},o,{nur:1,extra:0}));if(!r)return o;const s=r.J['a'+k][0],v=pl(z,s,-1),A=armIK([sk(v,r.vr(1,0,0))/h,sk(v,r.vr(0,1,0))/h,sk(v,r.vr(0,0,1))*q/h],pol||[-.4,-1,.5]);o.p['a'+k]=A.w;o.s['a'+k]=A.s;const g=mann(mit({},o,{nur:1,extra:0})).J['g'+k];z=pl(z,pl(ziel,g,-1),i?.8:1)}return o};
// Einzelner Helm mit Stern: c Mitte im Bild, s Kopfgroesse, w Drehung, a Traeger
const helmding=(c,s,w,m,neig=0)=>{const cw=cos(w),sw=sin(w),cy=cos(neig),sy=sin(neig),pp=(x,y,z)=>{const X1=x*cy+z*sy,k=s/(1-(z*cy-x*sy)*.17);return[c[0]+k*(X1*cw-y*sw),c[1]+k*(X1*sw+y*cw)]},R=l=>l.map(p=>pp(p[0],p[1]+.35,p[2])),lw=clamp(pow(s,.62)*.18,1,9);
 form(kv(R([[-.5,.2,.12],[-.47,-.16,.3],[-.3,-.31,.46],[0,-.35,.56],[.3,-.31,.46],[.47,-.16,.3],[.5,.2,.12],[.42,.32,-.1],[-.42,.32,-.1]])),{f:'#55545a',l:SW},lw);
 form(kv(R([[-.6,.3,-.1],[-.64,-.1,-.05],[-.6,-.55,-.06],[-.36,-.9,-.08],[0,-1.02,-.1],[.36,-.9,-.08],[.6,-.55,-.06],[.64,-.1,-.05],[.6,.3,-.1],[.5,.2,.12],[.47,-.16,.3],[.3,-.31,.46],[0,-.35,.56],[-.3,-.31,.46],[-.47,-.16,.3],[-.5,.2,.12]])),m,lw*1.2,s*.2);
 ink(R([[-.5,.2,.14],[-.48,-.16,.32],[-.3,-.31,.48],[0,-.35,.58],[.3,-.31,.48],[.48,-.16,.32],[.5,.2,.14]]),s*.06,m.l,2);
 const st=ek([...Array(10)].map((_,i)=>{const a=i/10*TAU-PI/2,r=i%2?.095:.235;return R([[r*cos(a),-.66+r*sin(a),.42]])[0]}));X.lineJoin='miter';X.strokeStyle=m.l;X.lineWidth=s*.05;X.stroke(st);fuell(st,RT)};
