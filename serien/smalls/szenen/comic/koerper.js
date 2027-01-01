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
 for(const[k,q]of[['V',1],['H',-1]]){const s0=[su[0]+tw*q*.1*cos(p.r),su[1]-.025-tw*q*.1*sin(p.r)+(p.sch||0),.108*q*(FA.w||o.kf?.86:.95)],e=st(s0,.165,p['a'+k][0],S['a'+k][0]*q),w=st(e,.15,p['a'+k][1],S['a'+k][1]*q),b0=[hu[0]-tw*q*.04,hu[1],.055*q],kn=st(b0,.235,p['b'+k][0],S['b'+k][0]*q),fu=st(kn,.225,p['b'+k][1],S['b'+k][1]*q),f=p.f[k=='V'?0:1];J['a'+k]=[s0,e,w].map(lok);J['b'+k]=[b0,kn,fu,[fu[0]+.075*cos(f),fu[1]+.075*sin(f)-.012,fu[2]+.012*q],[fu[0]-.018,fu[1]-.012,fu[2]]].map(lok)}
 const Hu=lok(hu),Su=lok(su),kr=p.r*.6+p.k,ha=lok([su[0]+.045*sin(kr),su[1]+.045*cos(kr),0]),ko=lok([su[0]+.103*sin(kr)+.014,su[1]+.103*cos(kr),0]),q0=pr(Su);if(q0[2]<.12)return null;const px=h*q0[3],de=px>330?2:px>110?1:0,lw=clamp(pow(px,.6)*.062,.8,8),T=[],c=(q,r)=>{const e=pr(q);return[e[0],e[1],r*h*e[3],e[2]]};
 const jk=M[FA.jacke],ho=M[FA.hose],zu=(d,f)=>T.push({d,f});
 // Keilfalten vom Rand her, wie mit der Feder gezogen
 const falten=(A,B,m,n,sd)=>{const l=hypot(B[0]-A[0],B[1]-A[1])||1,e=[(B[0]-A[0])/l,(B[1]-A[1])/l],nn=[-e[1],e[0]];for(let k=0;k<n;k++){const s=(k+sd)%2?1:-1,v=(k+.35+.3*hash(k+sd*5))/n,r=lerp(A[2],B[2],v),x=lerp(A[0],B[0],v),y=lerp(A[1],B[1],v),la=.9+.7*hash(k*3+sd);ink([[x+nn[0]*r*1.05*s,y+nn[1]*r*1.05*s],[x+nn[0]*r*.35*s+e[0]*r*.22,y+nn[1]*r*.35*s+e[1]*r*.22],[x-nn[0]*r*(la-.9)*s+e[0]*r*.62,y-nn[1]*r*(la-.9)*s+e[1]*r*.62]],max(lw*1.2,r*.17),m.l,1)}};
 const glied=(Q,m,bias=0,falt=0)=>{const C=Q.map(([q,r])=>c(q,r));if(C.some(q=>q[3]<.1))return;const R=[];for(let i=0;i<C.length-1;i++)R.push(huell([C[i],C[i+1]]));const d=C.reduce((a,q)=>a+q[3],0)/C.length+bias*h;zu(d,()=>{const u=uni([],R),r=C[0][2];form(u,m,lw,de?r*.5:0);if(de&&falt){X.save();X.clip(u);for(let i=0;i<C.length-1;i++)falten(C[i],C[i+1],m,falt,i);X.restore()}});return C};
 // Aermel mit Stoff: Kontur beult an Schulter, Ellbogen und Buendchen aus, Falten laufen in die Beuge
 const aermel=(s0,e,w,m,bias)=>{const af=FA.w||o.kf?.76:.86,P=[[s0,.054],[mi(s0,e,.5),.05],[e,.045],[mi(e,w,.45),.044],[mi(e,w,.82),.037]].map(q=>[q[0],q[1]*af]),C=P.map(([q,r])=>c(q,r));if(C.some(q=>q[3]<.1))return;const Cw=c(w,.029*af+.002),Cb=c(mi(e,w,.8),.033*af),d=C.reduce((a,q)=>a+q[3],0)/C.length+bias*h;zu(d,()=>{const R=[],sg=[];
  form(uni([],[huell([Cb,Cw])]),M[FA.bund||'hemd'],lw);
  for(let i=0;i<C.length-1;i++){const A=C[i],B=C[i+1],l=hypot(B[0]-A[0],B[1]-A[1]);if(l<max(A[2],B[2])*.55||!de){R.push(huell([A,B]));continue}
   const n=[-(B[1]-A[1])/l,(B[0]-A[0])/l],la=[],re=[];for(let k=0;k<=4;k++){const u=k/4,x=lerp(A[0],B[0],u),y=lerp(A[1],B[1],u),r=lerp(A[2],B[2],u),b=z=>1+.03*sin(u*PI*(i==0?2:3)+z*2.6+i*1.7)*(i==1||i==2?1.35:1)*(k==0||k==4?.3:1);la.push([x+n[0]*r*b(1),y+n[1]*r*b(1)]);re.push([x-n[0]*r*b(2.2),y-n[1]*r*b(2.2)])}sg.push(la.concat(re.reverse()))}
  for(const q of C)R.push([...Array(14)].map((_,i)=>[q[0]+q[2]*.97*cos(i*.4488),q[1]+q[2]*.97*sin(i*.4488)]));
  const u=uni(sg,R);form(u,m,lw,de?C[0][2]*.5:0);if(!de){if(FA.streif)ink([C[0],C[2],C[4]],C[0][2]*.5,WS,2);return}
  X.save();X.clip(u);if(FA.streif){const o=C.map((q,i)=>{const a=C[max(0,i-1)],b=C[min(4,i+1)],l=hypot(b[0]-a[0],b[1]-a[1])||1;return[q[0]+(b[1]-a[1])/l*q[2]*.3,q[1]-(b[0]-a[0])/l*q[2]*.3]});ink(o,C[1][2]*.52,WS,2)}
  falten(C[0],C[2],m,2,1);falten(C[2],C[4],m,1,4);const E1=C[2],a1=[C[1][0]+C[3][0]-2*E1[0],C[1][1]+C[3][1]-2*E1[1]],l1=hypot(...a1);if(l1>E1[2]*.3){const b=[a1[0]/l1,a1[1]/l1],n=[-b[1],b[0]];for(const k of[-.9,.9])ink([[E1[0]+b[0]*E1[2]*1.05,E1[1]+b[1]*E1[2]*1.05],[E1[0]+b[0]*E1[2]*.3+n[0]*k*E1[2]*.45,E1[1]+b[1]*E1[2]*.3+n[1]*k*E1[2]*.45],[E1[0]-b[0]*E1[2]*.1+n[0]*k*E1[2]*.8,E1[1]-b[1]*E1[2]*.1+n[1]*k*E1[2]*.8]],E1[2]*.1,m.l,1)}
  X.restore()})};
 // Beine
 if(!o.oben&&!FA.rock)for(const k of['V','H']){const[b0,kn,fu,ze,fe]=J['b'+k];glied([[ze,.024],[fe,.029],[fu,.032]],M.schuh,.004);
  glied([[b0,.075],[mi(b0,kn,.55),.072],[kn,.058]],ho,0,1);glied([[kn,.057],[mi(kn,fu,.45),.054],[fu,.044]],ho,.001,1)}
 // Rumpf
 const cr=cos(p.r),sr=sin(p.r),tp=(s,f,k=1)=>{const x=(.09+.03*s)*k,z=(.076+.024*sin(s*2.4))*k,w=tw*s*.9,d=cos(f)*z+sin(f)*w*.1;return lok([lerp(hu[0],su[0],s)+cr*d,lerp(hu[1],su[1],s)-sr*d,sin(f)*x])},auge=nr([KA.o[0]-Su[0],KA.o[1]-Su[1],KA.o[2]-Su[2]]),vf=vr(cr,-sr,0),vl=vr(0,0,1),si=f=>sk(auge,[0,1,2].map(i=>vf[i]*cos(f)+vl[i]*sin(f)))>.08;
 const sV=mi(J.aV[0],Su,.12),sH=mi(J.aH[0],Su,.12),U=(FA.w||o.kf?[[tp(.72,0,.0),.088],[tp(.25,0,0),.07],[Hu,.084]]:[[tp(.72,0,.0),.102],[tp(.35,0,0),.09],[Hu,.09]]).map(q=>c(...q)),sf=FA.w||o.kf?.8:.94,sc=[c(sV,.054*sf),c(sH,.054*sf)];
 zu(pr(mi(Hu,Su,.55))[2],()=>{if(sc.concat(U).some(q=>q[3]<.08))return;const u=uni([],[huell([sc[0],sc[1],U[0]]),huell([c(mi(Su,ha,.75),.05),sc[0],sc[1]].map((q,i)=>i?[q[0],q[1]+q[2]*.35,q[2]*.65]:q)),huell([U[0],U[1]]),huell([U[1],U[2]])]);form(u,jk,lw,de?U[0][2]*.4:0);X.save();X.clip(u);
  const vo=si(0)?0:PI,bog=(s,w,col)=>{let l=[];for(let i=0;i<=12;i++){const f=lerp(-1.5,1.5,i/12)+vo;if(si(f))l.push(pr(tp(s,f)))}if(l.length>1)ink(l,w,col,2)};
  if(FA.band){bog(.68,.075*px+lw*2,SW);bog(.68,.03*px,WS)}
  if(FA.streif)bog(.8,.03*px,WS);
  if(de){for(let i=0;i<6;i++){const f=(i-2.5)*.42+vo;if(si(f))ink([tp(.06,f),tp(.2,f),tp(.36+.1*hash(i),f+.12*(i%2?1:-1))].map(pr),lw*2,jk.l,1)}
   for(const k of[1,-1])for(let i=0;i<2;i++){const f=vo+k*(1.05-.1*i);if(si(f))ink([tp(.9-.08*i,f),tp(.78-.1*i,f-k*.25),tp(.6-.1*i,f-k*.42)].map(pr),lw*2.2,jk.l,1)}
   if(si(0)){ink([tp(1.05,0),tp(.55,0),tp(0,0)].map(pr),lw*1.6,jk.l,2);if(de>1)ink([tp(1.05,.07),tp(.55,.07),tp(0,.07)].map(pr),lw*.8,jk.l,2)}
   if(FA.gurt)bog(.10,.02*px,jk.s)}
  X.restore()});
 // Kragen: Revers bei der Kapitaensjacke, sonst schmaler Hemdkragen; Halstuch liegt darueber
 zu(pr(Su)[2]-.115*h,()=>{if(!de||!si(0)||o.kragen===0)return;const R=FA.revers;for(const k of[1,-1]){const v=(R?[tp(1.17,.8*k,.72),tp(1.06,.55*k,1.0),tp(.84,.30*k,1.10),tp(.60,.05*k,1.12),tp(.86,.02*k,1.1),tp(1.1,.3*k,.82)]:[tp(1.19,.9*k,.66),tp(1.08,.52*k,.92),tp(.98,.16*k,1.04),tp(1.12,.05*k,.8)]).map(pr);if(!v.some(q=>q[2]<.1))form(ek(v),R?jk:M[FA.kragen||FA.jacke],lw*.9,de>1?v[0][3]*h*.008:0)}
  if(FA.halstuch){const u=.012*sin(t*5),T1=[tp(1.17,1.2,.46),tp(1.08,.7,.70),tp(1.01,.1,.95),tp(1.01,-.1,.95),tp(1.08,-.7,.70),tp(1.17,-1.2,.46),tp(1.10,0,.80)].map(pr),T2=[tp(1.0,.06,1.02),tp(.84,.22+u,1.16),tp(.79,.08,1.18),tp(.92,.0,1.1),tp(.81,-.14+u,1.18),tp(.87,-.26,1.14),tp(1.0,-.06,1.02)].map(pr);if([...T1,...T2].some(q=>q[2]<.1))return;form(ek(T2),M.rot,lw*.9,T2[0][3]*h*.01);form(kv(T1),M.rot,lw,T1[0][3]*h*.014);const kn=c(tp(1.0,0,1.06),.015);form(kreis(kn[0],kn[1],kn[2]),M.rot,lw*.8,kn[2]*.4)}});
 // Knoepfe in zwei Reihen
 if(FA.knopf)zu(pr(Su)[2]-.11*h,()=>{if(!de||!si(0))return;for(const k of[.34,-.34])for(const s0 of[.16,.36,.56])if(si(k)){const e=c(tp(s0,k,1.04),.0085);form(kreis(e[0],e[1],e[2]),M.messing,lw*.55,e[2]*.5)}});
 // Schoss, Rock
 if(FA.rock){const rk=M[FA.rock],sb=.5*((J.bV[2][0]+J.bH[2][0])/2-Hu[0]),sz=.5*((J.bV[2][2]+J.bH[2][2])/2-Hu[2]),f1=[Hu[0]+sb*1.6,o.y+.03*h,Hu[2]+sz*1.6],A=c(Hu,.1),B=c(f1,.2);if(A[3]>.1&&B[3]>.1)zu(A[3]-.012*h,()=>{const dx=B[0]-A[0],w=q=>.05*sin((o.t||0)*3+q*2.3)*B[2]*(o.wehen||.4),P=[[A[0]-A[2]*.86,A[1]-A[2]*.5],[A[0]-A[2]*1.15,A[1]+A[2]*.6],[lerp(A[0],B[0],.55)-B[2]*.78+w(1),lerp(A[1],B[1],.55)],[B[0]-B[2]*1.02+w(2),B[1]-B[2]*.05]];for(let i=0;i<=6;i++)P.push([B[0]+(i/3-1)*B[2]*.94+w(i),B[1]+B[2]*(.12+.07*(i%2))]);P.push([B[0]+B[2]*1.02+w(5),B[1]-B[2]*.05],[lerp(A[0],B[0],.55)+B[2]*.78+w(4),lerp(A[1],B[1],.55)],[A[0]+A[2]*1.15,A[1]+A[2]*.6],[A[0]+A[2]*.86,A[1]-A[2]*.5]);const q=kv(P);form(q,rk,lw,B[2]*.22);X.save();X.clip(q);for(let i=0;i<6;i++){const u=i/2.5-1;ink([[A[0]+u*A[2]*.7,A[1]+A[2]*.3],[lerp(A[0]+u*A[2]*.8,B[0]+u*B[2]*.8,.5)+w(i),lerp(A[1],B[1],.5)],[B[0]+u*B[2]*.86+w(i),B[1]+B[2]*.1]],max(lw*1.2,A[2]*.06),i%2?rk.s:rk.l,1)}X.restore();if(M[FA.schuerze]){const z=kv([[A[0]-A[2]*.6,A[1]-A[2]*.3],[lerp(A[0],B[0],.6)-B[2]*.45+w(1),lerp(A[1],B[1],.6)],[B[0]-B[2]*.42,B[1]-B[2]*.5],[B[0]+B[2]*.42,B[1]-B[2]*.5],[lerp(A[0],B[0],.6)+B[2]*.45+w(4),lerp(A[1],B[1],.6)],[A[0]+A[2]*.6,A[1]-A[2]*.3]]);form(z,M[FA.schuerze],lw*.7,A[2]*.3)}})}
 if(!o.oben&&!FA.rock){const Kn=['V','H'].map(k=>c(mi(J['b'+k][0],J['b'+k][1],.35),.076)),C=[c(Hu,.09),...Kn];if(!C.some(q=>q[3]<.1))zu(C[0][3]+.01*h,()=>form(uni([],[huell(C)]),ho,lw,de?C[0][2]*.4:0))}
 // Hals und Kopf
 const E={r:kd(...vr(0,0,-1)),d:kd(...vr(-sin(kr),-cos(kr),0)),f:kd(...vr(cos(kr),-sin(kr),0))};if(o.kd){const A=o.kd,cy=cos(A[0]),sy=sin(A[0]),r=E.r.map((x,i)=>x*cy-E.f[i]*sy),f=E.f.map((x,i)=>x*cy+E.r[i]*sy),cp=cos(A[1]||0),sp=sin(A[1]||0);E.r=r;E.f=f.map((x,i)=>x*cp+E.d[i]*sp);E.d=E.d.map((x,i)=>x*cp-f[i]*sp)}for(const k of['r','d','f'])E[k]=[E[k][0],-E[k][1],-E[k][2]];
 const hm=M[FA.haut],kc=c(ko,.094*(o.kf||1.06));glied([[mi(Su,ha,.1),FA.rock||o.kf?.038:.047],[ha,FA.rock||o.kf?.034:.042]],mit({},hm,{f:hm.s,s:0}),.05);
 zu(kc[3]-(E.f[2]>0?(o.kopfv??.05):-.02)*h,()=>{if(kc[3]<.1)return;if(kc[2]>7)kopf(kc,kc[2],E,a,o.m,t,o.hut);else form(kreis(kc[0],kc[1],kc[2]*.9),hm,lw)});
 // Arme, Haende
 for(const[k,q]of[['V',1],['H',-1]]){const[s0,e,w]=J['a'+k],D=nr(pl(w,e,-1)),hd=pl(w,D,.045*h);aermel(s0,e,w,jk,-.012);
  const of=(o.offen||'').includes(k),hs=h*(of?.69:.78),wa=o.w&&o.w[k],G=wa?nr(vr(...wa.r)):vr(0,1,0),S2=wa&&wa.s?vr(...wa.s):vr(.35,0,-q*.9);J['g'+k]=pl(pl(w,D,.052*hs),nr(S2),.024*hs);
  if(px>120)zu(pr(hd)[2]-((typeof o.hv=='object'?o.hv[k]:o.hv)??.06)*h,()=>hand(w,D,G,S2,hs,hm,lw*.75,of?1:0));else glied([[w,.024],[hd,.03]],hm,-.02)}
 if(o.extra)o.extra(J,zu,{h,hx:su[0],hy:su[1]-.2,lok,px,lw,vr,tp,c,pr,Su,Hu,ko});
 if(o.nur)return{J,vr,lok};T.sort((a,b)=>b.d-a.d);for(const q of T)q.f();return{J,px,lw,ko:kc,lok,Hu,Su,vr}}
const PO=(x={})=>mit({h:[0,.48],r:.03,k:.02,aV:[.12,.28],aH:[-.1,.1],bV:[.07,-.02],bH:[-.1,-.14],f:[0,0]},x);

// Arm so stellen, dass das Handgelenk am Ziel liegt. ziel relativ zur Schulter [vor, hoch, zur Seite], pol = Richtung des Ellbogens
const armIK=(ziel,pol)=>{const a=.165,b=.15,L=min(hypot(...ziel),a+b-.004),D=nr(ziel),q=(a*a+L*L-b*b)/(2*L),h=sqrt(max(0,a*a-q*q)),P=nr(pl(pol,D,-sk(pol,D))),E=pl(D.map(x=>x*q),P,h),Z=D.map(x=>x*L),V=pl(Z,E,-1),w=v=>atan2(v[0],-v[1]),s=(v,l)=>Math.asin(clamp(v[2]/l,-1,1));return{w:[w(E),w(V)],s:[s(E,a),s(V,b)]}};

// Hand k ('V'|'H') wirklich ans Ziel (Weltpunkt der Griffmitte) bringen: rechnet Griffversatz in drei Schritten heraus
const greif=(o,k,ziel,pol)=>{o=mit({d:0},o,{p:mit({},o.p),s:mit({},o.s)});const q=k=='V'?1:-1,h=o.h||1;let z=ziel;for(let i=0;i<4;i++){const r=mann(mit({},o,{nur:1,extra:0}));if(!r)return o;const s=r.J['a'+k][0],v=pl(z,s,-1),A=armIK([sk(v,r.vr(1,0,0))/h,sk(v,r.vr(0,1,0))/h,sk(v,r.vr(0,0,1))*q/h],pol||[-.4,-1,.5]);o.p['a'+k]=A.w;o.s['a'+k]=A.s;const g=mann(mit({},o,{nur:1,extra:0})).J['g'+k];z=pl(z,pl(ziel,g,-1),i?.8:1)}return o};