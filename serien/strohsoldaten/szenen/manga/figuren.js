// Figuren mit echter Verkuerzung: Gelenke im Raum, Glieder als Huellen, Gesichter als Flaechen im Raum
const nr=v=>{const l=Math.hypot(...v)||1;return v.map(x=>x/l)},kz=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],pl=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k],sk=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],mi=(a,b,u)=>a.map((x,i)=>lerp(x,b[i],u));
// Kopf: c Mitte, s Groesse, E Achsen im Bild (r rechts, d unten, f nach vorn), a Art, m Mimik {o Auge, z Zorn, mund, l Laecheln, auf Kiefer, bx,by Blick}
function kopf(c,s,E,a,m={},t=0,wind=1){const pp=(x,y,z)=>{const k=s/(1-(x*E.r[2]+y*E.d[2]+z*E.f[2])*.17);return[c[0]+k*(x*E.r[0]+y*E.d[0]+z*E.f[0]),c[1]+k*(x*E.r[1]+y*E.d[1]+z*E.f[1])]};
 const auf=m.auf||0,jy=y=>y>.42?y+auf*.2*clamp((y-.42)/.2):y,zf=(x,y)=>.47-1.05*x*x-(y>.35?.12*(y-.35):0)+(y<-.12?-.35*(y+.12)**2:0),q=(x,y,d=0)=>pp(x,jy(y),zf(x,y)+d),lw=clamp(Math.pow(s,.62)*.15,.9,8),vorn=E.f[2],de=s>45,A=l=>l.map(p=>q(...p)),R3=l=>l.map(p=>pp(...p));
 const li=(l,w,col,pf)=>ink(A(l),w*s,col||fl_.l,pf),fl_=a=='schwarz'?M.sw:M.haut,seite=E.r[2]>0?1:-1; // seite: naehere Wange
 // Schaedel
 const scha=kreis(...pp(0,-.24,-.07),s*.52);
 if(a=='puppe'){return sack()}
 const helm=a=='feind',haar=M.sw;
 if(a=='gen'||a=='hemd'){ // Zopf und Straehnen hinter dem Kopf
  const w=wind,kn=pp(0,-.72,-.3);for(let i=0;i<5;i++){const h=(i-2)*.13,L=[kn];for(let k=1;k<5;k++)L.push([kn[0]-w*s*(.28*k+.05*i)+Math.sin(t*7-k*.9+i)*s*.05*k,kn[1]+s*(.02*k*k+h*k*.35+.03*k)+Math.sin(t*9-k+i*2)*s*.04*k]);ink(L,s*.17,haar.f,1)}
  if(a=='gen')for(const g of[0,1]){const L=[kn];for(let k=1;k<5;k++)L.push([kn[0]-w*s*(.33*k)+Math.sin(t*8-k+g*2)*s*.06*k,kn[1]-s*(.12*k-.1*g*k-.02*k*k)]);ink(L,s*.13,SW,1);ink(L,s*.08,RT,1)}
  const kp=pp(0,-.83,-.16);if(a=='gen')form(uni([[[kp[0]-s*.15,kp[1]+s*.1],[kp[0]-s*.17,kp[1]-s*.1],[kp[0],kp[1]-s*.26],[kp[0]+s*.17,kp[1]-s*.1],[kp[0]+s*.15,kp[1]+s*.1]]]),haar,lw)}
 form(scha,helm?M.hell:haar,lw,helm?s*.16:0);
 if(vorn<-.3){if(de&&!helm)for(let i=0;i<5;i++)ink(R3([[(i-2)*.16,.1,-.42],[(i-2)*.12,-.3,-.56],[0,-.68,-.4]]),s*.02,haar.l);if(a!='gen'&&helm)helmB();else if(a=='gen'){const g=R3([[-.13,-.66,-.3],[0,-.62,-.36],[.13,-.66,-.3]]);ink(g,s*.1,RT,2)}return}
 // Gesicht: Maske, Seiten, Profil als eine Kontur
 const J=l=>l.map(([x,y,z])=>pp(x,jy(y),z)),sp=o=>[[.36,-.38,.26],[.47,-.3,-.08],[.49,0,-.1],[.43,.36,-.03],[.34,.52,.1],[.1,.72,.36],[.25,.3,.34]].map(p=>[p[0]*o,p[1],p[2]]);
 const mask=[[0,-.5,.38],[.24,-.46,.33],[.38,-.32,.26],[.42,-.1,.27],[.445,.1,.24],[.385,.33,.23],[.27,.55,.26],[.11,.71,.36],[0,.735,.4]],mk=J(mask.concat(mask.slice(1,-1).reverse().map(p=>[-p[0],p[1],p[2]])));
 const prof=J([[0,-.5,.4],[0,-.18,.475],[0,-.03,.45],[0,.1,.53],[0,.215,.625],[0,.262,.6],[0,.285,.5],[0,.345,.5],[0,.385,.535],[0,.43,.505],[0,.475,.53],[0,.53,.475],[0,.64,.5],[0,.72,.45],[0,.75,.33],[0,.5,.1],[0,-.3,.1]]);
 const G=uni([mk,J(sp(1)),J(sp(-1)),prof]),fm=fl_;
 for(const o of[-1,1])if(o*E.r[2]>-.35&&!helm&&a!='schwarz'){const e=R3([[.47*o,-.08,-.1],[.55*o,-.12,-.16],[.56*o,.02,-.17],[.5*o,.15,-.1]]);form(kv(e),fm,lw);if(de)ink(R3([[.5*o,-.06,-.1],[.53*o,-.03,-.13],[.5*o,.08,-.1]]),s*.025,fm.l)}
 form(G,fm,lw);X.save();X.clip(G);
 if(a=='schwarz'){const b=A([[-.46,-.13],[-.2,-.17],[0,-.13],[.2,-.17],[.46,-.13],[.46,.1],[.2,.13],[0,.1],[-.2,.13],[-.46,.1]]);form(kv(b),M.haut,lw*.6);X.save();X.clip(kv(b))}
 else if(de){ // harte Schatten: abgewandte Seite, Augenhoehle, Wange, Kinn
  const o=m.li||-1,sh=M.haut.t||ton(.36,SW),d=M.haut.s||SW;fuell(kv(A([[.17*o,-.5],[.3*o,-.2],[.25*o,.1],[.31*o,.3],[.16*o,.5],[.1*o,.75],[.6*o,.75],[.7*o,-.4]])),sh);
  if(m.hart)fuell(kv(A([[.33*o,-.5],[.37*o,-.14],[.345*o,.1],[.36*o,.3],[.24*o,.5],[.17*o,.8],[.7*o,.75],[.7*o,-.4]])),d);
  fuell(kv(A([[0,-.1],[.035*o,.05],[.1*o,.24],[.02*o,.27,.1],[0,.1,.05]])),m.hart?d:sh);
  for(const k of[-1,1])fuell(ek(A([[.045*k,-.13],[.17*k,-.05],[.1*k,.04],[.05*k,.08]])),d)}
 const augen=()=>{for(const k of[-1,1]){if(vorn<.72&&k*E.r[2]<-.42)continue;const o=m.o??.8,z=m.z??.6,cl=o<.12,al=(x,y)=>[x*k,y+(x-.2)*-.28*z];
  const ob=[al(.075,.045),al(.13,-.012-.045*o),al(.21,-.03-.055*o),al(.29,-.02-.03*o),al(.345,.02)],un=[al(.31,.045+.01*o),al(.22,.052+.035*o),al(.13,.06+.01*o)];
  if(!cl){const w=kv(A(ob.concat(un)));fuell(w,WS);X.save();X.clip(w);const[ix,iy]=al(.205+(m.bx||0)*k*.05,.015+(m.by||0)*.03),p=q(ix,iy),r=s*(m.iris||.056);if(m.rot){fuell(kreis(p[0],p[1],r*1.25),RT);fuell(kreis(p[0],p[1],r*.45),SW)}else{fuell(kreis(p[0],p[1],r),SW);if(r>5)fuell(kreis(p[0]-r*.35,p[1]-r*.4,r*.3),WS)}X.restore()}
  const kol=a=='schwarz'?SW:fm.l;ink(A(ob),s*(.06+.012*z),kol,2);ink(A(un.concat([un[2]]).slice(0,3)),s*.018,kol);
  if(de){ink(A(ob.slice(1).map(p=>[p[0],p[1]-.045])),s*.014,kol);ink(A([[.12*k,.115],[.2*k,.135],[.28*k,.11]]),s*.014,kol)}
  const b=[[.045,-.075+.05*z],[.15,-.15+.01*z],[.27,-.2-.03*z],[.38,-.15-.09*z]].map(p=>[p[0]*k,p[1]-(m.h||0)*.08]);ink(A(b),s*(a=='gen'?.1:.075),kol,2)}
  if(de&&(m.z??.6)>.4)for(const k of[-1,1])ink(A([[.025*k,-.16],[.03*k,-.1],[.015*k,-.05]]),s*.02,a=='schwarz'?SW:fm.l)};
 augen();
 if(a=='schwarz'){X.restore();if(de){for(const y of[.24,.36,.5])ink(A([[-.4,y-.05],[-.1,y+.03],[.15,y-.02],[.42,y-.08]]),s*.018,M.sw.l);ink(A([[0,.12],[.02,.3,.08],[0,.4]]),s*.02,M.sw.l)}X.restore();
  if(de){for(const y of[-.3,-.42])ink(A([[-.4,y+.08],[0,y],[.4,y+.08]]),s*.02,M.sw.l)}return}
 // Nase und Mund
 const L=fm.l;if(vorn>.8)ink(A([[-.02,.1,.06],[-.045,.2,.09],[-.075,.245,.02]]),s*.02,L);ink(A([[-.075,.25],[-.03,.27,.07],[0,.282,.1],[.03,.27,.07],[.075,.25]]),s*.03,L);
 if(de)for(const k of[-1,1])ink(A([[.1*k,.24],[.17*k,.34],[.19*k,.45+.05*auf]]),s*(.014+.012*(m.l||0)),L);
 const lx=m.l||0,mu=m.mund||'zu',br=mu=='grins'||mu=='lach'?.2:.15,ec=.43-.06*lx,P=(x,y)=>pp(x,y,zf(x,Math.min(y,.6)));
 if(mu=='zu'){li([[-br,ec+.01],[-.05,.43],[.05,.43],[br,ec]],.03);li([[-.06,.52],[0,.53],[.06,.52]],.02)}
 else{const h=mu=='zahn'?.07:mu=='grins'?.075+.05*auf:.05+.2*auf,O=[[-br,ec],[-.07,.4-.01*lx],[0,.405],[.07,.4-.01*lx],[br,ec],[br*.72,ec+.03+h*.75],[0,.42+h*1.15],[-br*.72,ec+.03+h*.75]].map(p=>P(...p)),mf=kv(O);fuell(mf,mu=='zahn'||mu=='grins'?WS:SW);X.save();X.clip(mf);
  if(mu=='zahn'||mu=='grins'){for(let i=-4;i<5;i++)ink([P(i*.04,.36),P(i*.043,.6)],s*.01,SW,2);ink([P(-br,ec+.035),P(0,.41+h*.55),P(br,ec+.035)],s*.018,SW,2)}else{fuell(kv([P(-br,ec-.03),P(0,.37),P(br,ec-.03),P(br*.8,ec+.03),P(0,.445+.02*auf),P(-br*.8,ec+.03)]),WS);fuell(kv([P(-.09,.6+.06*auf),P(0,.5+.11*auf),P(.09,.6+.06*auf),P(0,.75)]),ton(.5,WS))}X.restore();ink(O.concat([O[0]]),s*.026,L,2)}
 if(a=='gen'&&vorn>-.1){for(const k of[-1,1])ink(A([[.015*k,.335],[.1*k,.35],[.19*k,.44],[.215*k,.57]]),s*.05,SW,1)}
 X.restore();
 if(a=='gen'){const j=.2*auf,b=J([[-.13,.585,.44],[-.05,.555,.49],[0,.6,.5],[.05,.555,.49],[.13,.585,.44],[.12,.75,.38],[.05,.93+.03*Math.sin(t*6),.36],[-.03,.98,.37],[-.1,.78,.38]]);fuell(kv(b),SW);if(N==1)ink(b.slice(5),s*.012,WS)}
 if(a!='feind'){ // Haaransatz
  const v=m.wild?.1:0,b=R3([[-.5,.02,-.08],[-.44,.1,.03],[-.42,-.12,.17],[-.34,-.3,.28],[-.17,-.4,.36],[-.06,-.42,.4],[0,-.34+v,.42],[.06,-.42,.4],[.17,-.4,.36],[.34,-.3,.28],[.42,-.12,.17],[.44,.1,.03],[.5,.02,-.08],[.46,-.45,-.08],[.28,-.68,-.02],[0,-.77,0],[-.28,-.68,-.02],[-.46,-.45,-.08]]);fuell(kv(b),haar.f);
  if(de)for(let i=0;i<7;i++){const x=(i-3)*.13;ink(R3([[x,-.44,.38-Math.abs(x)*.4],[x*.8,-.62,.2],[x*.3,-.76,-.05]]),s*.022,haar.l)}
  const w=wind;for(const[x,l,g]of[[-.1,.5,0],[.06,.62,1],[-.36,.55,2],[.38,.5,3]]){const o=pp(x,-.42,.36-Math.abs(x)*.5);ink([o,[o[0]-w*s*l*.25+s*x*.3,o[1]+s*.1],[o[0]-w*s*l*.75+Math.sin(t*8+g)*s*.06+s*x*.5,o[1]+s*(.24+.05*Math.sin(t*9+g))]],s*.06,haar.f,1)}
  if(a=='gen'){const g=pp(0,-.7,-.12);X.save();X.translate(...g);X.rotate(Math.atan2(E.r[1],E.r[0]));fuell(ek([[-s*.2,-s*.06],[s*.2,-s*.06],[s*.17,s*.06],[-s*.17,s*.06]]),RT);X.restore()}}
 else helmB();
 function helmB(){const f=vorn>-.3,k=R3([[-.54,-.12,.05],[-.55,-.5,0],[-.33,-.82,0],[0,-.95,0],[.33,-.82,0],[.55,-.5,0],[.54,-.12,.05],[.3,-.2,.4],[0,-.24,.5],[-.3,-.2,.4]]),h=kv(k);form(h,M.hell,lw,s*.2);
  if(de){ink(R3([[0,-.24,.53],[0,-.6,.42],[0,-.95,0]]),s*.03,SW,2);ink(R3([[-.54,-.25,.07],[-.3,-.33,.42],[0,-.37,.52],[.3,-.33,.42],[.54,-.25,.07]]),s*.03,SW,2);for(let i=-2;i<3;i++)fuell(kreis(...pp(i*.18,-.3+.01*i*i,.5-.03*i*i),s*.02),SW)}
  for(const o of[-1,1])if(o*E.r[2]>-.5||!f){const b=R3([[.5*o,-.2,.1],[.55*o,-.2,-.3],[.6*o,.45,-.3],[.52*o,.5,.08]]);form(ek(b),M.grau,lw);if(de)for(const y of[0,.15,.3])ink(R3([[.51*o,y,.1],[.58*o,y+.02,-.3]]),s*.02,M.grau.l,2)}
  const z=pp(0,-.95,0);ink([z,[z[0]-wind*s*.15,z[1]-s*.3],[z[0]-wind*s*.5,z[1]-s*.25+Math.sin(t*8)*s*.05]],s*.16,SW,1);fuell(kreis(z[0],z[1],s*.07),SW)}
 function sack(){const u=m.oeff??0,mt=M.stroh,st=(o,n,l,w)=>{for(let i=0;i<n;i++){const a=(i/(n-1)-.5),p=pp(o[0]+a*o[3],o[1],o[2]),e=[p[0]+(a*l*1.5+(hash(i*3+7)-.5)*.2)*s*E.r[0]+(o[4]*l*(.7+.5*hash(i)))*s*E.d[0],p[1]+(a*l*1.2)*s*E.r[1]+(o[4]*l*(.7+.5*hash(i)))*s*E.d[1]],z=[(p[0]+e[0])/2+s*.05*(hash(i*5)-.5),(p[1]+e[1])/2];ink([p,z,e],s*w*1.9,SW,1);ink([p,z,e],s*w,WS,1)}};
  st([0,.62,.1,.5,1],13,.42,.045);st([0,-.68,0,.24,-1],11,.42,.045);
  const f=kv(R3([[-.2,.68,.1],[-.42,.52,.06],[-.55,.15,0],[-.53,-.25,0],[-.36,-.58,0],[-.14,-.7,0],[.14,-.7,0],[.36,-.58,0],[.53,-.25,0],[.55,.15,0],[.42,.52,.06],[.2,.68,.1],[0,.72,.2]]));form(f,mt,lw,s*.2);X.save();X.clip(f);
  if(s>30){const z=(x,y)=>Math.sqrt(Math.max(.02,.3-x*x*.9-y*y*.35)),n=s>150?9:5;for(let i=-n;i<=n;i++){const g=i/n*.56;ink([-.7,-.35,0,.35,.7].map(y=>pp(g*(1-.35*y*y),y,z(g,y))),s*.009+.6,mt.l,2);ink([-.55,-.28,0,.28,.55].map(x=>pp(x,g*1.25+.05*x*x,z(x,g*1.2))),s*.009+.6,mt.l,2)}
   fuell(kv(R3([[.2,-.7,.1],[.4,-.2,.3],[.3,.3,.35],[.1,.7,.2],[.7,.7,0],[.7,-.6,0]])),ton(.42,SW));
   ink(R3([[-.05,-.7,.2],[-.02,-.45,.48],[-.06,-.2,.53]]),s*.03,SW,2);for(let i=0;i<4;i++)ink(R3([[-.1,-.62+i*.12,.42],[.04,-.6+i*.12,.42]]),s*.03,SW,2)}
  X.restore();if(vorn<.1)return;const zz=(x,y)=>.55-x*x*.8-y*y*.3,Q=(x,y)=>pp(x,y,zz(x,y));
  for(const k of[-1,1]){const x0=.24*k,y0=-.02;if(u>0){const o=u,z=.55,ob=[],un=[];for(let i=0;i<=6;i++){const a=i/6*2-1,x=x0+a*.17*k,h=Math.sqrt(1-a*a*.98),y=y0+a*-.075*z*2+(i%2?.012:-.008);ob.push(Q(x,y-h*.085*o));un.push(Q(x,y+h*.08*o))}const w=ek(ob.concat(un.slice().reverse()));X.strokeStyle=SW;X.lineJoin='miter';X.lineWidth=s*.09;X.stroke(w);fuell(w,WS);X.save();X.clip(w);const p=Q(x0+(m.bx||0)*.04,y0+.005),r=s*.072;fuell(kreis(p[0],p[1],r),RT);fuell(kreis(p[0],p[1],r*.5),SW);fuell(kreis(p[0]-r*.4,p[1]-r*.4,r*.22),WS);X.restore();ink(ob,s*.075,SW,2);
    for(let i=1;i<6;i+=2){const a=i/6*2-1,x=x0+a*.17*k,y=y0-a*.08;ink([Q(x-.01,y-.1*o-.02),Q(x+.02,y-.1*o-.09)],s*.02,SW,1)}
    ink([Q(x0-.17*k,y0-.02),Q(x0,y0-.16*o-.03),Q(x0+.2*k,y0-.2*o-.1)],s*.07,SW,2)}
   else for(const g of[1,-1])ink([Q(x0-.09,y0-.075*g),Q(x0,y0+.005),Q(x0+.09,y0+.075*g)],s*.055,SW,2)}
  ink([Q(-.27,.34),Q(-.1,.385),Q(.1,.38),Q(.27,.32)],s*.035,SW,2);for(let i=-3;i<4;i++)ink([Q(i*.078-.008,.3+(i%2?.01:0)),Q(i*.08+.01,.445)],s*.035,SW,2)}
}
// Hand im Raum: w Gelenk, D Richtung Unterarm, G Griffachse, S Seite zur die Finger sich schliessen, k Groesse
function hand(w,D,G,S,k,m,lw,offen=0){const T=[],A=nr(pl(G,D,-sk(G,D))),B0=nr(kz(D,A)),B=sk(B0,S)<0?B0.map(x=>-x):B0,at=(d,a,b)=>pl(pl(pl(w,D,d*k),A,a*k),B,b*k),kp=(...P)=>{const C=P.map(([p,r])=>{const q=pr(p);return[q[0],q[1],r*k*q[3],q[2]]}),o=[];for(let i=0;i<C.length-1;i++)o.push(huell([C[i],C[i+1]]));T.push({d:C.reduce((a,c)=>a+c[3],0)/C.length,o,C})};
 kp([at(.012,0,0),.022],[at(.05,.018,0),.022]);kp([at(.012,0,0),.022],[at(.05,-.02,0),.02]);
 for(let i=0;i<4;i++){const a=.03-.0195*i,l=[.95,1.05,1,.82][i],r=.0118;if(offen){const z=(a-.0)*.5*offen;kp([at(.062,a,0),r],[at(.062+.034*l,a+z*.6,.006),r*.95],[at(.062+.066*l,a+z*1.2,.016),r*.8])}else{kp([at(.066,a,.0),r*1.08],[at(.077,a,.03),r],[at(.05,a,.046),r*.95])}}
 if(offen)kp([at(.02,.02,.006),.013],[at(.045,.05,.014),.0125],[at(.062,.068,.018),.01]);else kp([at(.022,.024,.01),.0135],[at(.05,.034,.045),.0125],[at(.054,.008,.06),.0112]);
 T.sort((a,b)=>b.d-a.d);for(const q of T){const u=uni([],q.o),c=q.C[q.C.length-1];form(u,m,lw*.8,c[2]*.55);if(lw>3&&q.C.length>2)ink([[q.C[1][0]-c[2]*.6,q.C[1][1]-c[2]*.2],[q.C[1][0],q.C[1][1]+c[2]*.15],[q.C[1][0]+c[2]*.6,q.C[1][1]-c[2]*.2]],lw*.8,m.l)}}
// Mensch: o {x,y,z Fusspunkt, g Drehung (0 nach rechts, PI/2 zur Kamera), h Groesse, p Pose, a Art, s seitliche Winkel, nick, m Mimik, w Waffe, t}
function mann(o){const p=o.p,h=o.h||1,g=o.g??PI/2,a=o.a||'schwarz',t=o.t||0,F=[Math.cos(g),0,-Math.sin(g)],L=[-Math.sin(g),0,-Math.cos(g)],cn=Math.cos(o.nick||0),sn=Math.sin(o.nick||0),cq=Math.cos(o.kipp||0),sq=Math.sin(o.kipp||0),hp=p.h;
 const vr=(f,u,l)=>{const A=f*cn+u*sn,B=u*cn-f*sn,C=B*cq-l*sq,D=B*sq+l*cq;return[A*F[0]+D*L[0],C,A*F[2]+D*L[2]]},lok=q=>pl([o.x+hp[0]*h*F[0],o.y+hp[1]*h,o.z+hp[0]*h*F[2]],vr(q[0]-hp[0],q[1]-hp[1],q[2]),h);
 const st=(q,l,w,s)=>[q[0]+l*Math.sin(w)*Math.cos(s),q[1]-l*Math.cos(w)*Math.cos(s),q[2]+l*Math.sin(s)],S=Object.assign({aV:[.22,.05],aH:[.22,.05],bV:[.09,.02],bH:[.09,.02]},o.s),J={},hu=[hp[0],hp[1],0],su=[hp[0]+.30*Math.sin(p.r),hp[1]+.30*Math.cos(p.r),0],tw=o.d??clamp((p.aV[0]-p.aH[0])*.12,-.3,.3);
 for(const[k,q]of[['V',1],['H',-1]]){const s0=[su[0]+tw*q*.1*Math.cos(p.r),su[1]-.025-tw*q*.1*Math.sin(p.r),.108*q],e=st(s0,.165,p['a'+k][0],S['a'+k][0]*q),w=st(e,.15,p['a'+k][1],S['a'+k][1]*q),b0=[hu[0]-tw*q*.04,hu[1],.055*q],kn=st(b0,.235,p['b'+k][0],S['b'+k][0]*q),fu=st(kn,.225,p['b'+k][1],S['b'+k][1]*q),f=p.f[k=='V'?0:1];J['a'+k]=[s0,e,w].map(lok);J['b'+k]=[b0,kn,fu,[fu[0]+.075*Math.cos(f),fu[1]+.075*Math.sin(f)-.012,fu[2]+.012*q],[fu[0]-.018,fu[1]-.012,fu[2]]].map(lok)}
 const Hu=lok(hu),Su=lok(su),kr=p.r*.6+p.k,ha=lok([su[0]+.045*Math.sin(kr),su[1]+.045*Math.cos(kr),0]),ko=lok([su[0]+.103*Math.sin(kr)+.014,su[1]+.103*Math.cos(kr),0]),q0=pr(Hu);if(q0[2]<.15&&!o.nah)return null;const px=h*q0[3],de=px>330?2:px>110?1:0,lw=clamp(Math.pow(px,.6)*.062,.8,8),T=[],c=(q,r)=>{const e=pr(q);return[e[0],e[1],r*h*e[3],e[2]]};
 const stof=o.stoff||{gen:M.sw,schwarz:M.sw,puppe:M.sw,feind:M.grau,hemd:M.hell}[a],zu=(d,f)=>T.push({d,f});
 const glied=(Q,m,bias=0,falt=0)=>{const C=Q.map(([q,r])=>c(q,r));if(C.some(q=>q[3]<.1))return;const R=[];for(let i=0;i<C.length-1;i++)R.push(huell([C[i],C[i+1]]));const d=C.reduce((a,q)=>a+q[3],0)/C.length+bias*h;zu(d,()=>{const u=uni([],R),r=C[0][2];form(u,m,lw,de?r*.5:0);if(de&&falt){X.save();X.clip(u);for(let i=0;i<C.length-1;i++){const A=C[i],B=C[i+1],l=Math.hypot(B[0]-A[0],B[1]-A[1])||1,n=[-(B[1]-A[1])/l,(B[0]-A[0])/l];for(let k=0;k<falt;k++){const s=(hash(k*3+i+falt)-.5)*1.5,v=.15+.5*hash(k*7+i);ink([[A[0]+n[0]*A[2]*s,A[1]+n[1]*A[2]*s],[lerp(A[0],B[0],v)+n[0]*A[2]*s*.6,lerp(A[1],B[1],v)+n[1]*A[2]*s*.6],[lerp(A[0],B[0],v+.35)+n[0]*B[2]*s*1.2,lerp(A[1],B[1],v+.35)+n[1]*B[2]*s*1.2]],lw*(de>1?1.3:1),m.l)}}X.restore()}});return C};
 // Beine
 for(const k of['V','H']){const[b0,kn,fu,ze,fe]=J['b'+k],st2=a=='gen'||a=='schwarz'?M.sw:a=='puppe'?M.sw:stof;const barf=a=='hemd';glied([[ze,.022],[fe,.027],[fu,.03]],barf?M.haut:M.sw,.004);if(barf)glied([[mi(kn,fu,.45),.036],[fu,.024]],M.haut,.002);
  if(a=='puppe'){glied([[b0,.068],[kn,.064],[fu,.05]],stof,0,2);if(!o.kopf)zu(pr(fu)[2]-.01,()=>{const e=c(fu,.05);for(let i=0;i<7;i++)ink([[e[0]+(i-3)*e[2]*.3,e[1]-e[2]*.3],[e[0]+(i-3)*e[2]*.5,e[1]+e[2]*(1+.6*hash(i))]],e[2]*.3,WS,1)})}
  else{glied([[mi(kn,fu,-.02),.052],[mi(kn,fu,.4),.05],[fu,.031]],barf?stof:st2,.001,1);if(de&&!barf){const A=c(mi(kn,fu,.25),.05),B=c(fu,.032);zu((A[3]+B[3])/2-.002*h-.03*h,()=>{for(let i=0;i<4;i++){const u=i/4+.1,x=lerp(A[0],B[0],u),y=lerp(A[1],B[1],u),r=lerp(A[2],B[2],u)*.92,l=Math.hypot(B[0]-A[0],B[1]-A[1])||1,n=[-(B[1]-A[1])/l,(B[0]-A[0])/l];if(l>r*1.2)ink([[x+n[0]*r,y+n[1]*r],[x-n[0]*r,y-n[1]*r+r*.35*(i%2?1:-1)]],lw*1.1,st2.l,2)}})}
   glied([[b0,.075],[mi(b0,kn,.55),.074],[kn,.06]],stof,0,3)}}
 // Rumpf
 const cr=Math.cos(p.r),sr=Math.sin(p.r),tp=(s,f,k=1)=>{const x=(.084+.03*s)*k,z=(.072+.024*Math.sin(s*2.4))*k,w=tw*s*.9,d=Math.cos(f)*z+Math.sin(f)*w*.1;return lok([lerp(hu[0],su[0],s)+cr*d,lerp(hu[1],su[1],s)-sr*d,Math.sin(f)*x])},auge=nr([K.o[0]-Su[0],K.o[1]-Su[1],K.o[2]-Su[2]]),vf=vr(cr,-sr,0),vl=vr(0,0,1),si=f=>sk(auge,[0,1,2].map(i=>vf[i]*Math.cos(f)+vl[i]*Math.sin(f)))>.08;
 const sV=mi(J.aV[0],Su,.12),sH=mi(J.aH[0],Su,.12),pz=a=='gen'||a=='feind',tm=pz?M.hell:stof,U=[[tp(.72,0,.0),.098],[tp(.35,0,0),.082],[Hu,.085]].map(q=>c(...q)),sc=[c(sV,.05),c(sH,.05)];
 zu(pr(mi(Hu,Su,.55))[2],()=>{if(sc.concat(U).some(q=>q[3]<.08))return;const u=uni([],[huell([sc[0],sc[1],U[0]]),huell([c(mi(Su,ha,.75),.05),sc[0],sc[1]].map((q,i)=>i?[q[0],q[1]+q[2]*.35,q[2]*.65]:q)),huell([U[0],U[1]]),huell([U[1],U[2]])]);form(u,tm,lw,de?U[0][2]*.4:0);if(!de)return;X.save();X.clip(u);
  const bog=(s,w,col,f0=-1.5,f1=1.5)=>{let l=[];for(let i=0;i<=12;i++){const f=lerp(f0,f1,i/12)+(si(0)?0:PI);if(si(f))l.push(pr(tp(s,f)))}if(l.length>1)ink(l,w,col,2)};
  if(pz){for(let i=0;i<9;i++)bog(.12+i*.1,lw*1.1,tm.l);for(let i=0;i<8;i++)for(let j=-7;j<8;j++){const f=(j+(i%2)*.5)*.2+(si(0)?0:PI);if(si(f)){const A=pr(tp(.12+i*.1,f)),B=pr(tp(.2+i*.1,f));ink([A,B],lw*.7,tm.l,2)}}}
  if(si(0)&&a!='hemd'){const V=a=='schwarz'||a=='puppe';if(V||a=='gen')for(const k of[1,-1]){const l=[tp(1.05,.75*k),tp(.8,.35*k),tp(.45,-.25*k)].map(pr);ink(l,lw*(V?2.2:7),V?stof.l:SW,2);if(a=='gen')ink(l,lw*3,RT,2)}}
  if(si(0)&&a=='hemd'){ink([tp(1,.5),tp(.7,.1),tp(.1,-.1)].map(pr),lw*2,tm.l,2);ink([tp(1,-.5),tp(.7,.1)].map(pr),lw*2,tm.l,2)}
  if(si(0)&&!pz&&a!='puppe'&&a!='schwarz'||si(0)&&a=='gen'){const v=[tp(1.12,.75),tp(1.0,.4),tp(.84,0),tp(1.0,-.4),tp(1.12,-.75)].map(pr);fuell(ek(v),M.haut.s||SW);ink(v,lw*2,SW,2)}{for(let i=0;i<5;i++){const f=(i-2)*.5+(si(0)?0:PI);if(si(f)&&!pz)ink([tp(.08,f),tp(.3,f*.9),tp(.42,f*1.1)].map(pr),lw*1.2,tm.l)}}
  X.restore()});
 // Schoss und Guertel
 {const kk=a=='hemd'?1.25:a=='gen'?.95:.7,Kn=['V','H'].map(k=>{const b=J['b'+k],q=kk>1?mi(b[1],b[2],kk-1):mi(b[0],b[1],kk);return c(q,a=='hemd'?.075:.078)}),C=[c(Hu,.09),...Kn];if(!C.some(q=>q[3]<.1))zu(C[0][3]-.03*h,()=>{const u=uni([],[huell(C)]);form(u,a=='gen'||a=='feind'?M.grau:stof,lw,de?C[0][2]*.45:0);if(de){X.save();X.clip(u);const me=a=='gen'||a=='feind'?M.grau:stof;for(let i=0;i<(de>1?7:4);i++){const s=(i+.5)/(de>1?7:4)*2-1,A=C[0],e=lerp(0,1,(s+1)/2),Bx=lerp(Kn[0][0],Kn[1][0],(1-Math.sign(Kn[1][0]-Kn[0][0])*-s)/2),By=(Kn[0][1]+Kn[1][1])/2+A[2];ink([[A[0]+A[2]*s*.9,A[1]-A[2]*.4],[lerp(A[0]+A[2]*s,Bx,.5),lerp(A[1],By,.5)],[Bx+s*A[2]*.5,By+A[2]]],lw*1.4,me.l,1)}X.restore()}});
  const G=[tp(.1,-1.57,1.06),tp(.1,1.57,1.06)];zu(pr(Hu)[2]-.075*h,()=>{const B=[];for(let i=0;i<=8;i++){const f=-1.6+i*.4+(si(0)?0:PI);if(sk(auge,[0,1,2].map(j=>vf[j]*Math.cos(f)+vl[j]*Math.sin(f)))>-.12)B.push(pr(tp(.13,f,1.12)))}if(B.length>1){const w=.042*px;ink(B,w+lw*1.6,a=='schwarz'||a=='puppe'?SW:SW,2);ink(B,w,a=='gen'?RT:a=='schwarz'?WS:a=='puppe'?WS:N==1?WS:SW,2)}})}
 // Hals und Kopf
 const E={r:kd(...vr(0,0,-1)),d:kd(...vr(-Math.sin(kr),-Math.cos(kr),0)),f:kd(...vr(Math.cos(kr),-Math.sin(kr),0))};if(o.kd){const A=o.kd,cy=Math.cos(A[0]),sy=Math.sin(A[0]),r=E.r.map((x,i)=>x*cy-E.f[i]*sy),f=E.f.map((x,i)=>x*cy+E.r[i]*sy),cp=Math.cos(A[1]||0),sp=Math.sin(A[1]||0);E.r=r;E.f=f.map((x,i)=>x*cp+E.d[i]*sp);E.d=E.d.map((x,i)=>x*cp-f[i]*sp)}for(const k of['r','d','f'])E[k]=[E[k][0],-E[k][1],-E[k][2]];
 const kc=c(ko,.094);glied([[mi(Su,ha,.1),.047],[ha,.041]],a=='schwarz'?M.sw:a=='puppe'?M.stroh:Object.assign({},M.haut,{g:M.haut.t,t:0}),.05);
 zu(kc[3]-(E.f[2]>0?.05:-.02)*h,()=>{if(kc[3]<.1)return;if(kc[2]>7)kopf(kc,kc[2],E,o.kopf||a,o.m,t,o.wind??1);else{form(kreis(kc[0],kc[1],kc[2]*.75),a=='feind'?M.hell:a=='puppe'?M.stroh:M.sw,lw);if(a=='gen')fuell(kreis(kc[0],kc[1]-kc[2]*.95,kc[2]*.3),RT);if(a=='schwarz'&&E.f[2]>0)ink([[kc[0]-kc[2]*.5,kc[1]],[kc[0]+kc[2]*.5,kc[1]]],kc[2]*.4,WS,2)}});
 // Arme, Haende
 for(const[k,q]of[['V',1],['H',-1]]){const[s0,e,w]=J['a'+k],D=nr(pl(w,e,-1)),hd=pl(w,D,.045*h);const sm=a=='gen'?M.sw:stof;
  if(a=='puppe'){glied([[s0,.05],[e,.052],[w,.045]],sm,-.01,2);zu(pr(w)[2]-.02,()=>{const A=pr(w),B=pr(pl(w,D,.1*h)),r=.05*h*A[3];for(let i=0;i<9;i++){const s=(i-4)*.25,n=nr([-(B[1]-A[1]),B[0]-A[0],0]),v=.7+.5*hash(i*3);const Z=[[A[0]+n[0]*r*s,A[1]+n[1]*r*s],[lerp(A[0],B[0],v)+n[0]*r*s*1.8,lerp(A[1],B[1],v)+n[1]*r*s*1.8]];ink(Z,r*.42,SW,1);ink(Z,r*.24,WS,1)}});continue}
  glied([[s0,.052],[mi(s0,e,.5),.05],[e,.042]],sm,-.005,2);
  if(a=='hemd')glied([[e,.044],[mi(e,w,.7),.062]],sm,-.012,2),glied([[mi(e,w,.6),.028],[w,.022]],M.haut,-.006);else{glied([[e,.042],[mi(e,w,.35),.044],[w,.028]],a=='gen'?M.grau:sm,-.012,1);if(de){const A=c(mi(e,w,.3),.043),B=c(w,.03);zu((A[3]+B[3])/2-.055*h,()=>{const l=Math.hypot(B[0]-A[0],B[1]-A[1])||1,n=[-(B[1]-A[1])/l,(B[0]-A[0])/l];if(l>A[2]*.5)for(let i=0;i<4;i++){const u=i/3.4,r=lerp(A[2],B[2],u);ink([[lerp(A[0],B[0],u)+n[0]*r,lerp(A[1],B[1],u)+n[1]*r],[lerp(A[0],B[0],u)-n[0]*r,lerp(A[1],B[1],u)-n[1]*r]],lw*1.2,a=='gen'?SW:sm.l,2)}})}}
  if(pz)glied([[pl(s0,vr(0,.006,0),h),.055],[mi(s0,e,.6),.058]],M.hell,-.03),de&&zu(pr(mi(s0,e,.4))[2]-.095*h,()=>{const A=c(s0,.06),B=c(mi(s0,e,.75),.062),l=Math.hypot(B[0]-A[0],B[1]-A[1])||1,n=[-(B[1]-A[1])/l,(B[0]-A[0])/l];if(l>A[2]*.4)for(let i=0;i<5;i++){const u=i/4.4;ink([[lerp(A[0],B[0],u)+n[0]*A[2]*.96,lerp(A[1],B[1],u)+n[1]*A[2]*.96],[lerp(A[0],B[0],u+.08),lerp(A[1],B[1],u+.08)],[lerp(A[0],B[0],u)-n[0]*A[2]*.96,lerp(A[1],B[1],u)-n[1]*A[2]*.96]],lw*1.5,SW,2)}});
  const of=(o.offen||'').includes(k),wa=o.w&&o.w[k],G=wa?nr(vr(...wa.r)):vr(0,1,0),S2=vr(.35,0,-q*.9);J['g'+k]=pl(pl(w,D,.052*h),nr(S2),.024*h);
  if(wa&&wa.a=='schwert'){const s=pl(J['g'+k],G,-.075*h),b=pl(J['g'+k],G,.055*h),e2=pl(b,G,(wa.l||.62)*h),A=pr(b),B=pr(e2),Z=pr(s);if(A[2]>.09&&B[2]>.09)zu((A[2]+B[2])/2-.01,()=>{const l=Math.hypot(B[0]-A[0],B[1]-A[1])||1,n=[-(B[1]-A[1])/l,(B[0]-A[0])/l],wd=.021*h,at=(u,s)=>{const c3=1/lerp(1/A[3],1/B[3],u),P2=pr(pl(b,G,(wa.l||.62)*h*u));return[P2[0]+n[0]*wd*P2[3]*s,P2[1]+n[1]*wd*P2[3]*s]};lw&&form(uni([],[[[Z[0]+n[0]*wd*.6*Z[3],Z[1]+n[1]*wd*.6*Z[3]],[A[0]+n[0]*wd*.6*A[3],A[1]+n[1]*wd*.6*A[3]],[A[0]-n[0]*wd*.6*A[3],A[1]-n[1]*wd*.6*A[3]],[Z[0]-n[0]*wd*.6*Z[3],Z[1]-n[1]*wd*.6*Z[3]]]]),M.sw,lw);
   const bl=ek([at(0,1),at(.5,1),at(.86,1),at(1,-.6),at(.8,-1),at(.4,-1),at(0,-1)]);form(bl,{f:WS,l:SW},lw);fuell(ek([at(0,1),at(.5,1),at(.86,1),at(1,-.6),at(.8,.15),at(0,.15)]),N==1?RT:ton(.5,SW));ink([at(.02,.1),at(.5,.12),at(.84,.15)],lw,SW,2);
   form(kv([at(-.02,2.1),at(.03,2.3),at(.03,-2.3),at(-.02,-2.1)]),M.sw,lw*.8)})}
  if(px>150)zu(pr(hd)[2]-.06*h,()=>hand(w,D,G,S2,h,a=='schwarz'&&!o.haut?M.haut:M.haut,lw*.75,of?1:0));else glied([[w,.024],[hd,.03]],M.haut,-.02)}
 // Umhang als bewegtes Tuch
 if(a=='gen'&&o.umh!==0){const w=o.umw||[-.75,-.45],le=o.uml||.95,n=9,G=[];for(let j=0;j<=8;j++){const l=[];for(let i=0;i<=n;i++){const s=i/n,b=(j/8-.5)*2,wl=Math.sin(s*7-t*9+j*.75)*.075*s+Math.sin(s*3-t*5+j*.4)*.06*s;l.push(pr(lok([su[0]-.075-.02*Math.cos(b*1.5)+w[0]*s*le+wl*.6,su[1]+.015-.05*Math.abs(b)+w[1]*s*le+(1-Math.exp(-s*3))*-.12+wl,b*(.12+(o.umb??.3)*s)+(w[2]||0)*s+wl*.4])))}G.push(l)}
  const d=G.reduce((a,l)=>a+l[3][2],0)/9;if(!G.some(l=>l.some(q=>q[2]<.1)))zu(sk(auge,vf)>0?d+.05*h:Math.min(d,pr(Su)[2]-.13*h),()=>{const zi=(j,i)=>G[j][i],R=[];for(let j=0;j<8;j++)R.push([...G[j],...G[j+1].slice().reverse()]);const u=uni([],R);form(u,M.rot,lw*1.15);X.save();X.clip(u);
   for(let j=0;j<8;j++){const s0=.12+.25*hash(j+3),br=.25+.6*hash(j*5);if(hash(j*2.7)>.22){const A=[],B=[];for(let i=0;i<=n;i++){const s=i/n;if(s<s0)continue;const g=clamp((s-s0)/(1-s0));A.push(mi(zi(j,i),zi(j+1,i),.1));B.push(mi(zi(j,i),zi(j+1,i),.1+br*Math.pow(g,.8)))}if(A.length>2)fuell(ek(A.concat(B.reverse())),j%3==1&&de?ton(.6,SW):SW)}}
   for(let j=1;j<8;j++)ink(G[j].slice(0,n).map(q=>[q[0],q[1]]),lw*1.5,SW,1);X.restore()})}
 if(o.extra)o.extra(J,zu,{h,hx:su[0],hy:su[1]-.2,lok,px,lw,vr,tp,c,pr,Su,Hu});
 T.sort((a,b)=>b.d-a.d);for(const q of T)q.f();return{J,px,lw,ko:kc,lok,Hu,Su,vr}}
const strich=(a,b,w,col)=>{const A=pr(a),B=pr(b);if(A[2]<.09||B[2]<.09)return;const l=Math.hypot(B[0]-A[0],B[1]-A[1])||1,n=[-(B[1]-A[1])/l,(B[0]-A[0])/l],x=Math.max(w*A[3],1)/2,y=Math.max(w*B[3],1)/2;fuell(ek([[A[0]+n[0]*x,A[1]+n[1]*x],[B[0]+n[0]*y,B[1]+n[1]*y],[B[0]-n[0]*y,B[1]-n[1]*y],[A[0]-n[0]*x,A[1]-n[1]*x]]),col)};
// Seil mit Drall
const seil=(a,b,w)=>{strich(a,b,w*1.7,SW);strich(a,b,w,WS);const A=pr(a),B=pr(b);if(A[2]<.1||B[2]<.1||w*B[3]<5)return;const n=Math.min(90,Math.hypot(B[0]-A[0],B[1]-A[1])/(w*B[3]*1.1)|0);for(let i=1;i<n;i++){const u=i/n,x=lerp(A[0],B[0],u),y=lerp(A[1],B[1],u),r=w*lerp(A[3],B[3],u)*.5;ink([[x-r,y-r*.7],[x+r,y+r*.7]],r*.45,SW,2)}};
// Pfeil: Spitze an b (sp=0: steckt), Federn an a
const pfeil=(a,b,k=1,sp=1)=>{const D=pl(b,a,-1),w=.012*k;strich(a,b,w*2.3,WS);strich(a,b,w,SW);const A=pr(a),B=pr(b);if(A[2]<.09||B[2]<.09)return;const u=pr(pl(a,D,.2)),dx=u[0]-A[0],dy=u[1]-A[1],l=Math.hypot(dx,dy)||1,r=.035*k*A[3],n=[-dy/l*r,dx/l*r];if(sp<2)for(const s of[1,-1]){const f=ek([[A[0],A[1]],[A[0]-dx*.2+n[0]*s,A[1]-dy*.2+n[1]*s],[u[0]-dx*.2+n[0]*s,u[1]-dy*.2+n[1]*s],[u[0],u[1]]]);X.strokeStyle=SW;X.lineWidth=Math.max(1.5,r*.18);X.lineJoin='miter';X.stroke(f);fuell(f,RT)}
 if(sp){const v=pr(pl(b,D,-.13)),r2=.04*k,e=l?[-dy/l,dx/l]:[1,0],f=ek([[B[0],B[1]],[v[0]+e[0]*r2*v[3],v[1]+e[1]*r2*v[3]],[v[0]+dx*.12,v[1]+dy*.12],[v[0]-e[0]*r2*v[3],v[1]-e[1]*r2*v[3]]]);X.strokeStyle=SW;X.lineWidth=Math.max(2,r2*v[3]*.3);X.stroke(f);fuell(f,WS);fuell(ek([[B[0],B[1]],[v[0]+e[0]*r2*v[3],v[1]+e[1]*r2*v[3]],[v[0]+dx*.12,v[1]+dy*.12]]),SW)}};
// Bogen in Hand V, Sehne in Hand H (zug 0..1 gespannt)
const bogen=(pull,mitPfeil,k=1)=>(J,zu,q)=>{const v=J.gV,h=J.gH,D=nr(pl(v,J.aV[0],-1)),up=nr(pl(q.vr(0,1,0),D,-sk(q.vr(0,1,0),D))),hh=(q.h||1)*k,b=[];for(let i=-6;i<=6;i++){const s=i/6;b.push(pl(pl(v,up,s*.42*hh),D,-(s*s)*(.13+.1*pull)*hh+(Math.abs(s)>.85?.03*hh:0)))}const mz=pull>.05?h:mi(b[0],b[12],.5);zu(pr(v)[2]-.01,()=>{for(const[w,c]of[[.034,N?WS:SW],[.02,SW]])for(let i=0;i<12;i++)strich(b[i],b[i+1],w*hh*(1-.5*Math.abs(i-5.5)/6),c);strich(b[0],mz,.005*hh,lin());strich(b[12],mz,.005*hh,lin());if(mitPfeil)pfeil(pl(mz,D,-.02),pl(v,D,.12*hh),hh)})};
// Traggurt: zwei parallele Seile neben dem Kopf, Gurt um die Brust
const gurt=(oben,hoch=3)=>(J,zu,q)=>{for(const k of[1,-1]){const a=oben?J['g'+(k>0?'V':'H')]:q.lok([q.hx+.1,q.hy+.2,k*.135]),b=[a[0],a[1]+hoch,a[2]];zu(pr(a)[2]-(oben?.03:.1),()=>seil(a,b,.017));if(oben)zu(pr(a)[2]-.02,()=>seil(q.tp(.55,k*.9),a,.017))}zu(pr(q.Su)[2]-.14,()=>{for(const s of[.62,.5]){const l=[];for(let i=0;i<=8;i++)l.push(pr(q.tp(s,-1.4+i*.35,1.02)));ink(l,.03*q.px,SW,2);ink(l,.018*q.px,WS,2)}})};
// Strohpuppe: Kopf gerade, Arme haengen schraeg weg, damit sie wie eine Vogelscheuche wirkt
const PS={aV:[.62,.75],aH:[.7,.6],bV:[.1,.03],bH:[.1,.03]},PUP=(t,i=0)=>{const p=POSE.puppe(t,i),s=p.r;p.k=.03;p.aV=[.15+s,.2+s*2];p.aH=[.1+s,.15+s*2];return p};
