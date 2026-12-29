// Mensch als 2D-Gelenke, Seitenansicht (x vorn, y oben, Fuesse bei 0, Koerperhoehe 1). Nur Bewegung, kein Stil. Winkel 0 = nach unten, + = nach vorn.
(function(R){const P2=Math.PI*2,L={ru:.30,ha:.06,ko:.10,oa:.17,ua:.17,ha2:.04,os:.235,us:.235,fu:.07};
const mix=(a,b,u)=>Array.isArray(a)?a.map((x,i)=>mix(x,b[i],u)):a+(b-a)*u;R.MISCH=(a,b,u)=>{const o={};for(const k in a)o[k]=k in b?mix(a[k],b[k],u):a[k];return o};
// Pose: h=[x,y] Huefte, r=Rumpfneigung, k=Kopfneigung, aV/aH=[Oberarm,Unterarm] bV/bH=[Oberschenkel,Unterschenkel] (absolute Winkel), f=[Fuss vorn, hinten]
R.KOERPER=p=>{const w=(a,l,g)=>[a[0]+l*Math.sin(g),a[1]-l*Math.cos(g)],J={huefte:p.h};J.schulter=[p.h[0]+L.ru*Math.sin(p.r),p.h[1]+L.ru*Math.cos(p.r)];const kr=p.r*.6+p.k;J.hals=[J.schulter[0]+L.ha*Math.sin(kr),J.schulter[1]+L.ha*Math.cos(kr)];J.kopf=[J.hals[0]+L.ko*.55*Math.sin(kr),J.hals[1]+L.ko*.55*Math.cos(kr)];J.kopfR=L.ko*.62;J.kopfW=kr;
 for(const s of['V','H']){const e=w(J.schulter,L.oa,p['a'+s][0]),h=w(e,L.ua,p['a'+s][1]);J['arm'+s]=[J.schulter,e,h];const k=w(p.h,L.os,p['b'+s][0]),f=w(k,L.us,p['b'+s][1]),q=p.f[s=='V'?0:1];J['bein'+s]=[p.h,k,f,[f[0]+L.fu*Math.cos(q),f[1]+L.fu*Math.sin(q)]]}return J};
const boden=p=>{const J=R.KOERPER(p),m=Math.min(J.beinV[2][1],J.beinH[2][1]);p.h=[p.h[0],p.h[1]-m+.012];return p};
R.POSE={
 steh:(t=0)=>boden({h:[0,.48],r:.03+.012*Math.sin(t*2),k:.02,aV:[.12,.28],aH:[-.10,.10],bV:[.07,-.02],bH:[-.10,-.14],f:[0,0]}),
 lauf:(ph,o={})=>{const w=P2*ph,b=s=>{const a=w+s,os=.15+.82*Math.sin(a),kn=.25+1.25*Math.pow(Math.max(0,Math.sin(a+1.75)),1.1)*(1);return[os,os-kn]},a=s=>{const q=.05+.85*Math.sin(w+s);return[q,q+1.35]},bV=b(0),bH=b(Math.PI),p=boden({h:[0,.45],r:.24+(o.lehn||0)+.03*Math.sin(2*w),k:-.05,aV:o.arm||a(Math.PI),aH:a(0),bV,bH,f:[Math.max(-1.1,bV[1]*.8),Math.max(-1.1,bH[1]*.8)]});p.h=[0,p.h[1]+.055*Math.abs(Math.sin(w+.35))];return p},
 schleich:(ph)=>{const w=P2*ph,b=s=>{const os=.55+.45*Math.sin(w+s);return[os,os-.75-.45*Math.max(0,Math.cos(w+s))]},bV=b(0),bH=b(Math.PI);return boden({h:[0,.4],r:.55,k:-.35,aV:[.5+.2*Math.sin(w),1.5],aH:[-.2-.2*Math.sin(w),.7],bV,bH,f:[0,0]})},
 puppe:(t,i=0)=>{const s=Math.sin(t*1.7+i*1.3)*.07;return{h:[0,.48],r:s,k:.38+s,aV:[1.25+s,1.2],aH:[-1.25+s,-1.2],bV:[.10+s*1.6,.05+s*2],bH:[-.12+s*1.6,-.16+s*2],f:[-.9,-.9]}}, // haengt am Seil, steife Arme quer
 abseil:(ph)=>{const w=P2*ph,q=.12*Math.sin(w);return{h:[0,.48],r:-.42,k:.30,aV:[2.75-q,2.95],aH:[2.35+q,2.9],bV:[1.25+q,.75+q],bH:[1.0-q,.35-q],f:[.7,.6]}},                      // Rueckwaerts an der Wand, Seil in beiden Haenden, Wand liegt vorn
 schiess:(u)=>{const z=u<.6?Math.pow(u/.6,.7):Math.max(0,1-(u-.6)/.07),n=u>.6?Math.exp(-(u-.6)*9):0;return boden({h:[0,.47],r:-.05-.10*z+.05*n,k:-.12*z,aV:[1.95,1.98+.04*n],aH:[mix(1.85,-1.75,z),mix(1.95,1.72,z)],bV:[.38,.18],bH:[-.35,-.42],f:[0,0]})}, // Bogen in armV, Sehne in armH; Schuss bei u=.6; steil nach oben
 lache:(t)=>{const q=Math.sin(t*17)*.05;return boden({h:[0,.47],r:-.16+q,k:-.32+q*2,aV:[.65+q,1.75],aH:[-.35,.9],bV:[.16,.02],bH:[-.2,-.28],f:[0,0]})},
 hieb:(u)=>{const z=u<.4?u/.4:1-Math.min(1,(u-.4)/.18),a=mix(1.1,3.5,z);return boden({h:[0,.44],r:.32-.35*z,k:-.05,aV:[a,a+.35],aH:[-.6,.5],bV:[.75,.05],bH:[-.45,-.85],f:[0,-.5]})},
 schreck:(t)=>{const q=Math.sin(t*23)*.04;return boden({h:[0,.44],r:-.32,k:-.1,aV:[2.2+q,2.75],aH:[1.7-q,2.5],bV:[.6,-.1],bH:[.1,-.55],f:[.15,0]})},
 sturz:(u)=>({h:[.25*u,.46-.36*Math.min(1,u*u*1.2)],r:mix(.3,1.45,Math.min(1,u)),k:-.3,aV:[mix(1.2,2.4,u),mix(2,2.6,u)],aH:[mix(.6,2,u),mix(1.6,2.4,u)],bV:[mix(.3,-1.2,u),mix(-.6,-1.5,u)],bH:[mix(-.5,-1.35,u),mix(-1.2,-1.1,u)],f:[-1.2,-1.2]})
}})(typeof window!='undefined'?window:globalThis);
