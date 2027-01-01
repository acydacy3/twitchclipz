// Hubschrauber nach Mi-8 aus dem Stiltest (vom Nutzer gewaehlt): heli({p:[x,y,z] unter den Raedern, g Kurs, roll, nick, t}), Kamera vorher mit kam, Einheit 1 = 1 m. Keine Aufschrift.
const C={hl:SW,hull:ma('#8a9fd6','#3f5297'),h2:ma('#5d73b4','#2c3a78'),glas:'#1a2550',kanz:'#223067',ro:'#b9cbf2',rl:SW,ra:.22,rs:'#a8c2f5',reif:{f:'#1b2143',l:SW},nabe:'#8796c4',hn:SW};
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
