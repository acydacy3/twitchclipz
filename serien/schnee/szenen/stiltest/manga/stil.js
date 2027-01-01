// Farben und Flaechen fuer Manga. Orange ist die einzige Farbe und gehoert nur den Flammen.
N=1;M=MAT();const OR='#ff7a12',GE='#ffc62e',GD='#55545a',GDD='#2b2a2f';
mit(FIG,{pilot:{jacke:'grau',hose:'sw',haar:'dunkel',braue:.07},helfer:{jacke:'sw',hose:'sw',haar:'muetze',braue:.08},helfer2:{jacke:'hell',hose:'sw',haar:'muetze',braue:.08}});
const C={w0:WS,wl:SW,wr:ton(.5,SW),stl:SW,st:GR,kopf:GDD,f0:OR,f1:GE,f2:WS,fl:SW,hl:SW,hn:SW,hull:{f:WS,l:SW,s:SW,t:ton(.5,SW),sk:.5},h2:{f:GR,l:SW,s:SW},glas:GDD,kanz:GDD,ro:WS,rl:SW,ra:.16,rs:WS,reif:{f:GDD,l:SW},nabe:GR,
 holz:{f:GR,l:SW,s:SW},deck:{f:WS,l:SW,s:SW,t:ton(.4,SW),sk:.5},deck2:{f:GR,l:SW,s:SW},tuch:{f:GR,l:SW,s:SW},haut:{f:WS,l:SW},mantel:{f:GD,l:SW,s:SW},pf:{f:GDD,l:WS,s:SW},pf2:{f:SW,l:WS},maehne:SW,auge:WS,
 haus:SW,dach:SW,hk:GD,hw:5,fe0:GDD,mast:GD,tot:SW,tor:GR,boden:SW,innen:SW,kragen:{f:GDD,l:WS,s:SW},kl:WS,kn:SW,sitz:SW,sitz2:GDD,rahm:SW,kw:4,pult:SW,uhr:SW,zeig:WS,blattK:SW,
 himmel(h){voll(SW)},
 bodenton(){fr(ebene(-220,-60,220,260),ton(.3,WS,24));for(let i=0;i<46;i++){const x=(hash(i*3)-.5)*56,z=-22+hash(i*7)*50,l=1.5+4*hash(i*5),p=[-1,0,1].map(q=>pr([x+q*l,.06*(1-q*q),z+.3*q*q]));if(p.every(q=>q[2]>.8))ink(p,clamp(p[1][3]*.07,2,10),WS)}},
 pool(x,z,r,an){const R=r*1.5,T4=kreis3(x,z,R).map(p=>pr(p)),vorn=T4.every(p=>p[2]>.5);let B=[-30,-30,1110,1950];if(vorn){const xs=T4.map(p=>p[0]),ys=T4.map(p=>p[1]);B=[max(-30,min(...xs)),max(-30,min(...ys)),min(1110,max(...xs)),min(1950,max(...ys))]}else if(T4.every(p=>p[2]<.5))return;if(B[2]<=B[0]||B[3]<=B[1])return;
  const d=(X_,Y)=>{const g=grundpunkt(X_,Y);return g?hypot(g[0]-x,g[1]-z)/R:9};verlauf(...B,(x,y)=>clamp(1.75*(1-d(x,y))*an),WS,24);verlauf(...B,(x,y)=>{const q=d(x,y);return q<.62?clamp(.9*(1-q/.62)+.12):0},GE,24);verlauf(...B,(x,y)=>{const q=d(x,y);return q<.34?clamp(1.05*(1-q/.34)+.1):0},OR,24)},
 draussen(t,w,o){voll(SW);const v=pr([-16,10.5,60]),k=1+w*3.2;verlauf(-30,-30,1110,1500,(x,y)=>clamp(min(w>0?9:.84,1.15*k-hypot((x-v[0])*.95,(y-v[1])*.72)/560)),WS,30);
  // Tannen tauchen erst kurz vor der Scheibe auf
  if(w<.5)for(let i=0;i<9;i++){const z=34-((t*13+i*4.1)%33),x=(i%2?1:-1)*(3.1+5*hash(i*3))+.4,h=5+3*hash(i*5);if(z<2.2||z>30)continue;const c=z>20?ton(.5,GD,24):z>12?GD:SW,y0=-4.6;if(z>12&&z<=20)X.globalAlpha=1;for(let j=0;j<4;j++){const a=y0+h*(.1+j*.22),b=h*.26*(1-j*.2);fr([[x-b,a,z],[x+b,a,z],[x,a+h*.36,z]],c,z>20?0:5,z>20?SW:WS)}}
  flocken(t,240,[4.6,-3,-19],[[-9,7],[-3,6.5],[1.6,26]],3,.06,WS,.10);if(w<.5)tempo(.5,16,5,t,1900,WS,12);if(w>0)voll(`rgba(248,246,240,${ss(w)})`)}
};
