// Ort und Dinge des Moments (Landung auf dem Sportplatz), unabhaengig vom Stil: Farben kommen aus C, Strich und Kamera aus dem Kern.
// Hubschrauber nach Mi-8 (Marinehubschraubergeschwader 18, Umruestung laut Chronik vor dem Winter 1978 abgeschlossen): Raeder, fuenf Blaetter, runde Fenster. Keine Aufschrift.
const B3=(a,b,c,k=1)=>[a[0]+b[0]*k+c[0],a[1]+b[1]*k+c[1],a[2]+b[2]*k+c[2]],ebene=(x0,z0,x1,z1,y=0)=>[[x0,y,z0],[x1,y,z0],[x1,y,z1],[x0,y,z1]],qd=(x0,y0,x1,y1,z)=>[[x0,y0,z],[x1,y0,z],[x1,y1,z],[x0,y1,z]];
const voll=f=>fuell(ek([[-300,-300],[1380,-300],[1380,2220],[-300,2220]]),f);
const RING=[...Array(8)].map((_,i)=>{const a=-PI/2+.42+i/8*TAU;return[12.6*cos(a),12.6*sin(a)]}),FOLGE=[0,3,4,2,5,1,7,6]; // Reihenfolge des Anzuendens
// Schneeflocken als Striche im Raum: Wind v, Kasten b um die Kamera
const flocken=(t,n,v,b,sd,w,col,len=.05)=>{const q=(x,m)=>((x%m)+m)%m;for(let i=0;i<n;i++){const p=[0,1,2].map(j=>b[j][0]+q(hash(i*(3.1+j*2.3)+sd)*(b[j][1]-b[j][0])+v[j]*t*(.8+.4*hash(i*1.7+sd)),b[j][1]-b[j][0])),e=p.map((x,j)=>x-v[j]*len*(.6+.8*hash(i+sd)));const a=pr(p);if(a[2]<.35)continue;const c=pr(e);if(c[2]<.3)continue;ink([[a[0],a[1]],[c[0],c[1]]],clamp(w*a[3]*(.6+.8*hash(i*7+sd)),1.6,26),col,0)}};
// Schneewolke: drei Lagen, je Lage eine gemeinsame Kontur, dazu wenige Federboegen. L: [x,y,r,tiefe]
const ballen=(L,lw=9,k=0)=>{const n=L.length,G=[L.slice(0,n/3|0),L.slice(n/3|0,2*n/3|0),L.slice(2*n/3|0)];G.forEach((g,gi)=>{const q=new Path2D,V=g.filter(b=>b[2]>=3);if(!V.length)return;for(const[x,y,r]of V)for(let i=0;i<5;i++){const a=i*1.2566+x*.01,d=r*.42,e=r*(.55+.22*hash(i*3+floor(r)*0+n+gi*7));q.moveTo(x+cos(a)*d*1.25+e,y+sin(a)*d*.8);q.arc(x+cos(a)*d*1.25,y+sin(a)*d*.8,e,0,7)}
 if(k<1){X.globalAlpha=1-k;X.lineJoin='round';X.strokeStyle=C.wl;X.lineWidth=lw*1.6;X.stroke(q)}X.globalAlpha=1;fuell(q,C.w0);if(k<1){X.save();X.clip(q);X.globalAlpha=1-k;V.forEach(([x,y,r],i)=>{if(r<12)return;X.save();X.translate(x,y);X.scale(1.3,.85);if(i%2==0)ink([...Array(7)].map((_,j)=>{const a=PI*(.12+.5*j/6);return[cos(a)*r*.7,sin(a)*r*.7]}),r*.3,C.wr,0);if(i%3==0)ink([...Array(6)].map((_,j)=>{const a=PI*(1.15+.45*j/5);return[cos(a)*r*.6,sin(a)*r*.6]}),max(2,lw*.55),C.wl,0);X.restore()});X.restore();X.globalAlpha=1}})};
// Fackel: Fuss des Stiels, Richtung, Flamme mit Wind (Bildraum), an 0..1
const fackel=(a,d,an,t,o={})=>{const l=o.l||.62,D=nr(d),k=pl(a,D,l),A=pr(a),K=pr(k),s=max(K[3],o.ms||0),lw=clamp(s*.012,1.5,8);if(A[2]<.2)return;lin3(a,k,.05,C.stl);lin3(a,k,.03,C.st);const kn=pl(k,D,-.16);lin3(kn,pl(k,D,.02),.105,C.stl);lin3(kn,pl(k,D,.01),.08,C.kopf);
 if(an<=.02)return;const fl=.10*vn(t*9+(o.sd||0)*7),w=(o.wind??.25)+fl,h=s*(o.g||.36)*an*(1+.14*vn(t*13+(o.sd||0)*3)),b=s*.10*(.6+.4*an)*(o.b||1),F=(m,c,ln)=>{const P=[[-.9,.15],[-1.05,-.25],[-.62,-.95],[-.3,-1.35],[.12,-2.0],[.3,-1.35],[.75,-.95],[1.02,-.2],[.75,.2],[0,.42]].map(([x,y],i)=>{const u=max(0,-y)/2;return[K[0]+(x*b+.35*b*vn(t*11+i*2.1+(o.sd||0))*u*2)*m+w*h*u*u*1.5*m+.12*b,K[1]+y*h*.5*m*(1-.45*min(1,abs(w))*u)]});const q=kv(P);if(ln){X.lineJoin='round';X.strokeStyle=ln;X.lineWidth=lw*2.4;X.stroke(q)}fuell(q,c)};F(1,C.f0,C.fl);F(.68,C.f1);F(.36,C.f2)};
// Bildpunkt -> Ort auf dem Boden (null ueber dem Horizont)
const grundpunkt=(x,y)=>{const A=(x-KA.cx)/KA.f,B=-(y-KA.cy)/KA.f,a=A*KA.cr+B*KA.sr,b=-A*KA.sr+B*KA.cr,v=b*KA.cn+KA.sn,c=-b*KA.sn+KA.cn;if(v>-.004)return null;const k=-KA.o[1]/v;return[KA.o[0]+k*(a*KA.cg+c*KA.sg),KA.o[2]+k*(-a*KA.sg+c*KA.cg)]};
// Lichtkreis auf dem Schnee
const kreis3=(x,z,r,y=.01,n=26)=>[...Array(n)].map((_,i)=>[x+r*cos(i/n*TAU),y,z+r*sin(i/n*TAU)]);
const lichtung=(x,z,r,an)=>{if(an>.02)C.pool(x,z,r*(.4+.6*an),an)};
// Hubschrauber: p Bodenpunkt unter den Raedern, g Kurs, roll, nick, t
const RUMPF=[[3.55,1.62,.98],[2.5,1.78,1.24],[0,1.84,1.27],[-2.8,1.92,1.2],[-4.6,2.3,.78],[-7.2,2.66,.42],[-10.6,2.98,.24]];
const heli=o=>{const g=o.g,cn=cos(o.nick||0),sn=sin(o.nick||0),cr=cos(o.roll||0),sr=sin(o.roll||0),F0=[cos(g),0,-sin(g)],R0=[-sin(g),0,-cos(g)],U0=[0,1,0],I=[0,1,2],F=I.map(i=>F0[i]*cn+U0[i]*sn),U1=I.map(i=>U0[i]*cn-F0[i]*sn),Ri=I.map(i=>R0[i]*cr+U1[i]*sr),U=I.map(i=>U1[i]*cr-R0[i]*sr),T=(f,u,r)=>I.map(i=>o.p[i]+F[i]*f+U[i]*u+Ri[i]*r),t=o.t;
 const c=(f,u,r,rad)=>{const e=pr(T(f,u,r));return[e[0],e[1],rad*e[3],e[2]]},lw=clamp(pr(T(0,1.8,0))[3]*.035,2.5,11),vs=(n,p)=>sk(n,pl(KA.o,p,-1))>0;
 // Huelle an Stelle f, Winkel a (0 oben, +PI/2 rechts)
 const an=f=>{for(let i=0;i<RUMPF.length-1;i++){const A=RUMPF[i],B=RUMPF[i+1];if(f<=A[0]&&f>=B[0]){const u=(A[0]-f)/(A[0]-B[0]);return[lerp(A[1],B[1],u),lerp(A[2],B[2],u)]}}return f>0?RUMPF[0].slice(1):[2.98,.24]},au=(f,a,k=1)=>{const[u,r]=an(f);return T(f,u+r*cos(a)*k,r*sin(a)*k)},na=a=>I.map(i=>U[i]*cos(a)+Ri[i]*sin(a)),bug=(th,ph,k=1)=>{const[f0,u0,r]=RUMPF[0];return T(f0+r*cos(th)*k,u0+r*sin(th)*cos(ph)*k,r*sin(th)*sin(ph)*k)},nb=(th,ph)=>I.map(i=>F[i]*cos(th)+(U[i]*cos(ph)+Ri[i]*sin(ph))*sin(th));
 const fl=(P,f,w=lw*.7,l=C.hl)=>{const Q=P.map(p=>pr(p));if(Q.some(q=>q[2]<.2))return;const e=ek(Q);X.lineJoin='round';X.strokeStyle=l;X.lineWidth=w*2;X.stroke(e);fuell(e,f)};
 const blatt=(a,w,al)=>{const d=pl(F.map(x=>x*cos(a)),Ri,sin(a)),q=pl(F.map(x=>-x*sin(a)),Ri,cos(a)),N0=T(.1,4.05,0),P=(l,s)=>pl(pl(pl(N0,d,l),q,s*.25),U,.0042*l*l-.1);if([1,5,9.6].some(l=>pr(P(l,0))[2]<.4)){for(let i=0;i<8;i++)lin3(P(1+i*1.08,0),P(1+(i+1)*1.08,0),.3*w,C.ro);return}X.globalAlpha=al;fl([P(.5,-.5),P(5,-1),P(9.6,-1),P(9.7,1),P(5,1),P(.5,.5)],C.ro,lw*.55,C.rl);X.globalAlpha=1};
 const rotor=()=>{const N0=T(.1,4.05,0);X.save();X.globalAlpha=C.ra;const sch=[...Array(40)].map((_,i)=>{const a=i/40*TAU;return pl(pl(N0,F,9.5*cos(a)),Ri,9.5*sin(a))});fr(sch,C.rs);X.restore();const w0=t*(o.v??7.4);for(let i=0;i<5;i++){const a=w0+i/5*TAU;blatt(a-.16,1,.28);blatt(a,1,1)}form(uni([],[huell([c(.1,3.1,0,.2),c(.1,4.1,0,.24)])]),C.h2,lw*.7)};
 const rad=(f,r,ra,br)=>{const A=c(f,ra,r-br,ra),B=c(f,ra,r+br,ra),q=uni([],[huell([A,B])]);form(q,C.reif,lw*.8);const v=vs(Ri,T(f,ra,r))?B:A;fuell(kreis(v[0],v[1],v[2]*.5),C.nabe);fuell(kreis(v[0],v[1],v[2]*.2),C.hl)};
 const bein=s=>{for(const[a,b,w]of[[T(-1,1.5,s*1.05),T(-1,.5,s*1.75),.13],[T(.1,1.0,s*.95),T(-1,.46,s*1.75),.11],[T(-1,1.9,s*1.2),T(-1,.6,s*1.78),.12]]){lin3(a,b,w*1.7,C.hl);lin3(a,b,w,C.h2.f)}rad(-1,s*1.93,.44,.13)},nah=vs(Ri,T(0,1,0))?1:-1;
 if(!o.oben)rotor();
 bein(-nah);
 // Leitwerk
 const hr=()=>{const a=t*29,M_=T(-11.1,4.5,nah*.25);X.globalAlpha=.3;fr([...Array(20)].map((_,i)=>{const w=i/20*TAU;return pl(pl(M_,F,1.5*cos(w)),U,1.5*sin(w))}),C.rs);X.globalAlpha=1;for(let i=0;i<3;i++){const w=a+i/3*TAU,e=pl(pl(M_,F,1.5*cos(w)),U,1.5*sin(w));lin3(M_,e,.24,C.rl);lin3(M_,e,.13,C.ro)}};
 const hull=uni([],RUMPF.slice(1).map((q,i)=>huell([c(RUMPF[i][0],RUMPF[i][1],0,RUMPF[i][2]),c(q[0],q[1],0,q[2])])));
 fl([T(-9.9,3.0,0),T(-10.9,4.9,0),T(-11.6,4.9,0),T(-11.1,2.9,0)],C.h2.f,lw);fl([T(-8.9,2.85,-1.3),T(-8.9,2.85,1.3),T(-9.6,2.85,1.2),T(-9.6,2.85,-1.2)],C.h2.f,lw*.8);
 const tw=uni([],[huell([c(2.5,2.95,0,.46),c(1.6,3.12,0,.56)]),huell([c(1.6,3.12,0,.56),c(-1.6,3.1,0,.55)]),huell([c(-1.6,3.1,0,.55),c(-3.2,2.75,0,.34)])]);form(tw,C.hull,lw,c(0,3,0,.5)[2]*.5);for(const r of[-.3,.3]){const q=c(2.85,3.02,r,.24);if(vs(F,T(2.9,3,r)))form(kreis(q[0],q[1],q[2]),{f:C.hl,l:C.hl},lw*.5)}
 form(hull,C.hull,lw,c(0,1.8,0,1.2)[2]*.55);
 X.save();X.clip(hull);
 // helle Bauchkante, Naehte, Tuer, runde Fenster
 for(const f of[2.55,-3.6,-5.4])ink([...Array(15)].map((_,i)=>nah*(.1+i/14*2.9)).filter(a=>vs(na(a),au(f,a))).map(a=>pr(au(f,a))),lw*.9,C.hn,2);
 for(const s of[1,-1])if(s==nah){ink([2.5,0,-2.8,-4.6].map(f=>pr(au(f,s*2.05))),lw*1.0,C.hn,2);const P=[[2.2,1.15],[1.25,1.15],[1.25,2.35],[2.2,2.35]].map(([f,a])=>au(f,s*a,1.002));fl(P,C.hull.f,lw*.45,C.hn);for(let i=0;i<4;i++){const f=.55-i*1.02,[u,r]=an(f),a0=s*1.38;const K=[...Array(18)].map((_,j)=>{const w=j/18*TAU;return au(f+.27*cos(w),a0+.27*sin(w)/r,1.002)});fl(K,C.glas,lw*.6)}
  const K=[...Array(18)].map((_,j)=>{const w=j/18*TAU;return au(1.72+.25*cos(w),s*1.42+.25*sin(w)/1.25,1.004)});fl(K,C.glas,lw*.5)}
 // Kanzel
 for(const s of[1,-1])for(const[a,b,p,q]of[[.42,1.28,.06,.86],[.55,1.5,.95,1.72],[.62,1.25,2.0,2.95],[.12,.36,.1,1.5]]){const P=[];for(let i=0;i<=4;i++)P.push([a,lerp(p,q,i/4)]);for(let i=0;i<=4;i++)P.push([b,lerp(q,p,i/4)]);const m=[(a+b)/2,(p+q)/2*s];if(vs(nb(...m),bug(...m)))fl(P.map(([x,y])=>bug(x,y*s,1.004)),C.kanz,lw*.6)}
 X.restore();
 for(const s of[-1,1]){const a=T(3.3,.9,0),b=T(3.3,.32,s*.15);lin3(a,b,.16,C.hl);lin3(a,b,.1,C.h2.f);rad(3.3,s*.24,.3,.08)}
 bein(nah);hr();if(o.oben)rotor();
 return{T,F,U,R:Ri}};
// Pferd und Schlitten, Seitenansicht, blickt nach rechts; p Standpunkt des Pferdes
const schlitten=(p,t,o={})=>{const e=pr(p),s=e[3],m=(x,y)=>[e[0]+x*s,e[1]-y*s],q=P=>P.map(a=>m(...a)),lw=clamp(s*.03,2,9),nick=.05*sin(t*2.1),w=(o.wind??1)*(.8+.3*vn(t*5));X.save();
 const bein=(P,c)=>form(uni([],P.slice(1).map((b,i)=>huell([[...m(P[i][0],P[i][1]),P[i][2]*s],[...m(b[0],b[1]),b[2]*s]]))),c,lw*.8);const st=.05*sin(t*3.2);
 // Schlitten
 ink(q([[-4.6,.12],[-3.2,.06],[-2.1,.1],[-1.75,.42],[-1.9,.62]]),lw*2.6,C.hl,2);ink(q([[-4.6,.12],[-3.2,.06],[-2.1,.1],[-1.75,.42],[-1.9,.62]]),lw*1.2,C.holz.f,2);for(const x of[-4.1,-3.2,-2.4])ink(q([[x,.1],[x,.5]]),lw*1.8,C.holz.f,2);
 form(kv(q([[-4.75,.5],[-4.9,1.35],[-4.55,1.4],[-4.3,.95],[-2.2,.85],[-2.0,.98],[-1.95,.5]])),C.holz,lw,lw*2);
 // die Frau, warm in Decken, ruhig zurueckgelehnt
 {const K=m(-4.02,1.72);form(kreis(K[0],K[1],.235*s),C.tuch,lw,.08*s);form(kv([[K[0]+.02*s,K[1]-.13*s],[K[0]+.17*s,K[1]-.06*s],[K[0]+.18*s,K[1]+.1*s],[K[0]+.05*s,K[1]+.16*s],[K[0]-.03*s,K[1]+.02*s]]),C.haut,lw*.5);form(kv(q([[-4.45,.9],[-4.35,1.4],[-4.0,1.52],[-3.6,1.38],[-3.1,1.22],[-2.6,1.12],[-2.35,.9]])),C.deck,lw,.12*s);ink(q([[-4.1,1.45],[-3.9,1.2],[-4.0,.95]]),lw*1.1,C.hl,1);ink(q([[-3.5,1.33],[-3.3,1.1],[-3.35,.94]]),lw*1.1,C.hl,1)}
 // Kutscher steht vorn
 form(uni([],[huell([[...m(-2.35,.95),.16*s],[...m(-2.3,1.75),.21*s]])]),C.mantel,lw,.1*s);{const K=m(-2.25,2.13);form(kreis(K[0],K[1],.16*s),C.haut,lw*.8);form(kv(q([[-2.45,2.14],[-2.4,2.33],[-2.2,2.37],[-2.06,2.26],[-2.04,2.15]])),C.mantel,lw*.8)}
 const hd=m(-1.78,1.55);form(uni([],[huell([[...m(-2.28,1.82),.1*s],[...m(-1.98,1.5),.08*s]]),huell([[...m(-1.98,1.5),.08*s],[hd[0],hd[1],.065*s]])]),C.mantel,lw*.8);ink([hd,m(-.6,1.62),m(.75,1.9+nick),m(1.3,1.86+nick)],lw*1.1,C.hl,2);form(kreis(hd[0],hd[1],.075*s),C.haut,lw*.6);
 ink(q([[-1.85,.55],[-.6,.95],[.6,1.1]]),lw*2.2,C.hl,2);ink(q([[-1.85,.55],[-.6,.95],[.6,1.1]]),lw,C.holz.f,2);
 // Pferd
 bein([[.5,1.1,.16],[.40,.64,.08],[.24,.36+st,.055],[.3,.16+st,.07]],C.pf2);bein([[-.6,1.1,.2],[-.5,.66,.1],[-.72,.5,.07],[-.64,.08,.075]],C.pf2);
 ink(q([[-.98,1.4],[-1.25-.1*w,1.15],[-1.3-.3*w,.75]]),.2*s+lw*2,C.hl,1);ink(q([[-.98,1.4],[-1.25-.1*w,1.15],[-1.3-.3*w,.75]]),.2*s,C.maehne,1);
 const n=nick;form(kv(q([[-1.0,1.1],[-.98,1.46],[-.6,1.64],[0,1.53],[.45,1.66],[.72,1.96+n],[.93,2.26+n],[.98,2.46+n],[1.1,2.3+n],[1.3,2.08+n],[1.56,1.76+n],[1.55,1.62+n],[1.4,1.6+n],[1.18,1.84+n],[1.06,1.74+n],[.9,1.36],[.82,1.08],[.5,.86],[0,.78],[-.5,.88]])),C.pf,lw,.14*s);
 bein([[.66,1.1,.17],[.68,.58,.085],[.66,.12,.078]],C.pf);bein([[-.78,1.16,.23],[-.64,.68,.11],[-.88,.52,.075],[-.82,.08,.08]],C.pf);
 form(kv(q([[-.85,1.62],[-.2,1.6],[.3,1.62],[.34,1.2],[.25,.98],[-.3,.92],[-.8,1.0],[-.9,1.3]])),C.deck2,lw*.8,.1*s);
 for(let i=0;i<6;i++){const u=i/5,x=lerp(.5,.98,u),y=lerp(1.72,2.38,u)+n*u;ink(q([[x,y],[x-.16-.1*w,y-.02],[x-.26-.2*w,y-.2]]),.11*s,C.maehne,1)}
 {const a=m(1.2,2.02+n);fuell(kreis(a[0],a[1],max(2,.032*s)),C.auge)}ink(q([[1.28,1.95+n],[1.22,1.84+n],[1.3,1.72+n]]),lw,C.hl,2);
 X.restore()};
// Helfer mit Fackel: steht auf dem Ring, haelt den Stiel wirklich fest
const HELF={};const helfer=(x,z,t,an,sd,o={})=>{const g=o.g??atan2(z,-x)+.0,h=1.75,F=[cos(g),0,-sin(g)],R=[-sin(g),0,-cos(g)],zi=pl(pl([x,1.3,z],F,.42),R,.13),d=[.12*F[0],1,.12*F[2]];let b=HELF[x+'_'+z+'_'+g];if(!b){const K0=KA;kam([x,1.5,z-6],[x,1,z]);b=HELF[x+'_'+z+'_'+g]=greif({x,y:0,z,g,h,a:'helfer',p:PO({r:.05,k:-.18}),s:{},w:{V:{r:d}}},'V',zi,[-.3,-1,.3]);KA=K0}
 const J=pr([x,1,z]);if(J[2]<.6)return;if(J[3]*h<70){const q=mann(mit({},b,{t,w:{V:{r:d}},m:{o:.5}}));fackel(pl(zi,d,-.18),d,an,t,{sd,wind:o.wind,g:o.fg||.5,b:1.6,ms:o.ms});return}mann(mit({},b,{t,wind:o.wi??.6,w:{V:{r:d}},hv:.06,m:{o:.5,z:.3,by:-.4},extra:(J,zu)=>zu(pr(J.gV)[2]+.02,()=>fackel(pl(J.gV,d,-.2),d,an,t,{sd,wind:o.wind,g:o.fg||.5}))}))};
// Sportplatz bei Nacht: Haeuser ohne Licht, tote Flutlichtmasten, Tor
const platz=(t,an,o={})=>{const Q=[],zu=(p,f,b=0)=>Q.push([kd(p[0]-KA.o[0],p[1]-KA.o[1],p[2]-KA.o[2])[2]+b,f]);C.himmel(pr([KA.o[0]+1e3*sin(0),KA.o[1],KA.o[2]+1e3])[1]);fr(ebene(-220,-60,220,260),C.boden);C.bodenton();
 for(let i=0;i<8;i++){const x=-62+i*17+4*hash(i),z=46+10*hash(i*3),h=5+3*hash(i*5),b=10+4*hash(i*7);zu([x,0,z],()=>{fr(qd(x,0,x+b,h,z),C.haus,C.hw,C.hk);fr([[x-.5,h,z],[x+b+.5,h,z],[x+b-1,h+3.4,z+3],[x+1,h+3.4,z+3]],C.dach,C.hw,C.hk);for(let k=0;k<3;k++)fr(qd(x+1.4+k*b/3.3,1.7,x+2.7+k*b/3.3,3.3,z-.05),C.fe0,C.hw*.6,C.hk)})}
 for(let i=0;i<4;i++){const x=i%2?19:-19,z=i<2?-6:20;zu([x,0,z],()=>{lin3([x,0,z],[x,15,z],.3,C.hk);lin3([x,0,z],[x,15,z],.16,C.mast);const r=x>0?-1:1;fr([[x-1.3,14.6,z],[x+1.3,14.6,z],[x+1.3,16.4,z],[x-1.3,16.4,z]],C.mast,C.hw,C.hk);for(let k=0;k<6;k++)fr(qd(x-1.1+(k%3)*.78,14.8+floor(k/3)*.8,x-.55+(k%3)*.78,15.35+floor(k/3)*.8,z-.06),C.tot,0)})}
 zu([0,0,27],()=>{for(const[a,b]of[[[-3.66,0,27],[-3.66,2.44,27]],[[3.66,0,27],[3.66,2.44,27]],[[-3.66,2.44,27],[3.66,2.44,27]],[[-3.66,2.44,27],[-3.66,0,29]],[[3.66,2.44,27],[3.66,0,29]]])lin3(a,b,.16,C.tor)});
 RING.forEach(([x,z],i)=>{const k=FOLGE.indexOf(i);lichtung(x*.95,z*.95,o.pr||4.4,an[k])});if(o.wasBoden)o.wasBoden();
 if(!o.ohneLeute)RING.forEach(([x,z],i)=>{const k=FOLGE.indexOf(i);if(!o.nur||o.nur(i))zu([x,0,z],()=>helfer(x,z,t,an[k],i,{wind:o.wind??.35,fg:o.fg,ms:o.ms}))});
 if(o.dazu)o.dazu(zu);Q.sort((a,b)=>b[0]-a[0]);for(const q of Q)q[1]()};
// Kanzel von innen, der Pilot von hinten, rechte Hand am Steuerknueppel, linke am Hebel. w = 0 Nacht .. 1 alles weiss
const PILZ=[.17,.99,.47],PILL=[-.34,.72,.28];
const pilot=(t,o={})=>{const z=o.zitter||0,zi=[PILZ[0]+.012*sin(t*3.1)+z*.006*sin(t*47),PILZ[1],PILZ[2]+.014*sin(t*2.3+1)],b0={x:0,y:-.32,z:0,g:-PI/2,h:1.75,a:'pilot',oben:1,p:PO({r:.05,k:.04+.03*sin(t*1.7)}),s:{},kd:[o.dreh||0,0],w:{V:{r:[.1,1,0],s:[0,0,-1]},H:{r:[1,.35,0],s:[0,-1,0]}}};let b=greif(b0,'V',zi,[-.35,-.8,.9]);b=greif(b,'H',PILL,[-.5,-1,.5]);
 // Knueppel laeuft durch die Faust
 const Kn=[.12,.18,.62],st=(a,b,w)=>{lin3(a,b,w*1.6,C.kl);lin3(a,b,w,C.kn)};b.hv=.1;b.t=t;b.helm=1;b.wind=0;b.extra=(J,zu,q)=>{zu(pr(q.Su)[2]-.22,()=>{const a=pr(pl(q.Su,[-.085,.05,-.03])),e=pr(pl(q.Su,[.085,.05,-.03])),r=.075*a[3];form(uni([],[huell([[a[0],a[1],r],[(a[0]+e[0])/2,(a[1]+e[1])/2+r*.35,r*1.1],[e[0],e[1],r]])]),C.kragen,C.kw*1.4,r*.5)});const g=J.gV,d=nr(pl(g,Kn,-1)),e=pr(g)[2];zu(e+.03,()=>{st(Kn,pl(g,d,.085),.045);const k=pr(pl(g,d,.085));form(kreis(k[0],k[1],.034*k[3]),{f:C.kn,l:C.kl},C.kw*.7)});const l=J.gH;zu(pr(l)[2]+.03,()=>st([-.34,.42,-.02],pl(l,nr(pl(l,[-.34,.42,-.02],-1)),.1),.045))};
 return{b,sitz:()=>{const P=[[-.25,.2,-.2],[.25,.2,-.2],[.235,1.0,-.27],[.15,1.1,-.28],[-.15,1.1,-.28],[-.235,1.0,-.27]];fr(P,C.sitz,C.kw*1.6,C.kl);const I=[[-.19,.28,-.205],[.19,.28,-.205],[.175,.96,-.272],[-.175,.96,-.272]];fr(I,C.sitz2||C.sitz,C.kw*.6,C.kl)}}};
const kanzel=(t,w,o={})=>{voll(C.innen);X.save();
 // draussen
 const S=[[-1.5,2.55,.55],[-1.2,1.02,1.35],[-1.05,-.12,1.5],[1.95,-.12,1.5],[2.1,1.02,1.35],[2.4,2.55,.55]],aus=fl3([[-1.55,2.75,.1],[-1.35,1.02,1.3],[-1.15,-.3,1.5],[1.95,-.3,1.5],[2.15,1.02,1.3],[2.4,2.75,.1]]);if(aus)X.clip(ek(aus));C.draussen(t,w,o);X.restore();
 // Rotorblaetter streichen oben durch die Scheibe
 if(w<.75){const u=(t*3.4)%1;X.save();X.globalAlpha=1-w*1.3;for(const v of[u,(u+.5)%1]){const a=lerp(-.95,.95,v);fr([[-.1+6*sin(a-.05),3.5,1.2+6*cos(a-.05)],[-.1+6*sin(a+.05),3.5,1.2+6*cos(a+.05)],[.1,2.9,.3],[-.1,2.9,.3]],C.blattK,C.kw,C.kl)}X.restore()}
 // Rahmen
 const k=C.rahm,l=C.kl,wi=C.kw,ba=(P,b)=>{for(let i=0;i<P.length-1;i++)lin3(P[i],P[i+1],b+.035,l);for(let i=0;i<P.length-1;i++)lin3(P[i],P[i+1],b,k)};
 const SX=[-1.28,-.42,.62,1.62];for(const x of SX){const y=x*1.0;ba([[x*1.12,2.8,.15],[x*1.05,1.92,1.0],[x,1.02,1.32],[x*.95,.3,1.5],[x*.9,-.3,1.5]],abs(x)>1?.15:.085)}
 ba([[-1.75,1.92,.72],[-.42,1.92,1.02],[.62,1.92,1.02],[2.1,1.92,.72]],.1);ba([[-1.6,1.02,1.1],[-.42,1.02,1.34],[.62,1.02,1.34],[2.1,1.02,1.1]],.1);
 // Instrumente
 fr([[-.62,.98,1.22],[1.15,.98,1.22],[1.08,.5,1.12],[-.55,.5,1.12]],C.pult,wi*1.6,l);fr([[-.66,1.05,1.05],[1.2,1.05,1.05],[1.15,.98,1.22],[-.62,.98,1.22]],C.rahm,wi*1.3,l);
 for(let i=0;i<8;i++){const x=-.42+(i%4)*.3+(i%4>1?.22:0),y=i<4?.84:.62,z=lerp(1.12,1.22,(y-.5)/.48)-.02,e=pr([x,y,z]),r=.085*e[3],a=.8+i*.9+.3*sin(t*(3+i%3)+i)+(o.zitter||0)*.5*sin(t*31+i);form(kreis(e[0],e[1],r),{f:C.uhr,l},wi*.7);ink([[e[0]-cos(a)*r*.2,e[1]-sin(a)*r*.2],[e[0]+cos(a)*r*.78,e[1]+sin(a)*r*.78]],r*.2,C.zeig,1);for(let j=0;j<7;j++){const q=PI*.75+j/6*PI*1.5;ink([[e[0]+cos(q)*r*.72,e[1]+sin(q)*r*.72],[e[0]+cos(q)*r*.9,e[1]+sin(q)*r*.9]],r*.09,C.zeig,2)}}
 const P=pilot(t,o);mann(P.b);P.sitz()};
