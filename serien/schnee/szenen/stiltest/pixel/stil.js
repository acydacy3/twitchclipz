// Pixel-Farben: wie Comic, kraeftiger getrennt, damit nach dem Abzaehlen auf 24 Farben alles lesbar bleibt.
let N=1,M;const GR='#8796c4',RT='#c9322c',lin=()=>SW,hin=()=>N0,OR='#ff7a12',GE='#ffc62e',RF='#ff9a3c';
const nachtM=()=>({sw:ma('#3c4f96','#1c2759'),hell:ma('#cfe0fb','#7f97cf'),grau:ma('#5f79bd','#33458a'),haut:{f:'#d9a98c',s:'#8a5f6a',t:'#a87a78',l:SW}}),warmM=()=>({sw:ma('#4a5aa0','#1f2a60'),hell:ma('#ffe9c4','#c98f5c'),grau:ma('#8a6f9c','#473c78'),haut:{f:'#ffc79a',s:'#b5664a',t:'#dd9068',l:SW}}),kanzM=()=>({sw:ma('#232c5e','#10163a'),hell:ma('#cfe0fb','#7f97cf'),grau:ma('#6f82b8','#38457f'),haut:{f:'#d8a68a',s:'#8c5f63',t:'#a87a78',l:SW}});
const MAT=()=>nachtM();M=MAT();
mit(FIG,{pilot:{jacke:'grau',hose:'sw',haar:'dunkel',braue:.07},helfer:{jacke:'sw',hose:'sw',haar:'muetze',braue:.08}});
const tempo=(win,n,seed,t,v,col,w=10)=>{const q=new Path2D,c=cos(win),s=sin(win),D=2700;for(let i=0;i<n;i++){const l=350+900*hash(i+seed),o=(hash(i*2.3+seed)-.5)*2300,b=w*(.2+hash(i*5.1+seed)),u=((hash(i*9.7+seed)*D+t*v*(1+hash(i*1.7+seed)))%D+D)%D-D/2,x=540+c*u-s*o,y=900+s*u+c*o;q.moveTo(x-c*l/2,y-s*l/2);q.lineTo(x-s*b/2,y+c*b/2);q.lineTo(x+c*l/2,y+s*l/2);q.lineTo(x+s*b/2,y-c*b/2);q.closePath()}fuell(q,col)};
const EIS0='#dcebff',hexm=(a,b,u)=>{const p=s=>[1,3,5].map(i=>parseInt(s.substr(i,2),16)),A=p(a),B_=p(b);return`rgb(${A.map((x,i)=>Math.round(lerp(x,B_[i],u))).join()})`};
const C={w0:EIS0,wl:SW,wr:ton(.5,'#8fb0e6',14),stl:SW,st:'#9a6a44',kopf:'#4b2b2a',f0:OR,f1:GE,f2:'#fff6d8',fl:SW,hl:SW,hn:SW,hull:ma('#a8cdf2','#5b7fce'),h2:ma('#5d73b4','#2c3a78'),glas:'#1a2550',kanz:'#223067',ro:'#b9cbf2',rl:SW,ra:.22,rs:'#a8c2f5',reif:{f:'#1b2143',l:SW},nabe:'#8796c4',
 holz:ma('#9a6a44','#5c3a34'),deck:ma('#e9dcc8','#a98f86'),deck2:ma('#a24a3e','#5f2a38'),tuch:ma('#b9574a','#742f3c'),haut:{f:'#ffc79a',l:SW},mantel:ma('#4a5aa0','#232e66'),pf:ma('#8a5a44','#4f3236'),pf2:ma('#5f3d38','#3a2530'),maehne:'#2c1d2c',auge:SW,
 haus:'#16204f',dach:'#22306e',hk:SW,hw:4,fe0:'#0c1233',mast:'#2c3b7c',tot:'#101738',tor:'#c6d6f5',boden:'#31489c',innen:'#0c1130',kl:SW,kn:'#2f3b78',sitz:'#1d2b6b',sitz2:'#31489c',rahm:'#31489c',kw:6,pult:'#1c2450',uhr:'#0b1030',zeig:'#bfe0ff',blattK:'#26315f',kragen:ma('#9a6a44','#5c3a34'),
 himmel(h){voll(grad(0,0,0,max(200,h),['#070b26','#0e1640','#26387f']))},
 bodenton(){for(let i=0;i<60;i++){const x=(hash(i*3)-.5)*60,z=-22+hash(i*7)*52,l=1.5+4*hash(i*5),p=[-1,0,1].map(q=>pr([x+q*l,.06*(1-q*q),z+.3*q*q]));if(p.every(q=>q[2]>.8))ink(p,clamp(p[1][3]*.10,2,16),i%3?'#5b78c8':'#8db0ee')}},
 pool(x,z,r,an){const E=(k,c,a)=>{const P=fl3(kreis3(x,z,r*k,.01,40));if(P){X.globalAlpha=a*an;fuell(ek(P),c)}};E(1.5,'#8f6f9c',.5);E(1.2,'#d98a5c',.75);E(.92,'#ffb25a',.95);E(.62,'#ffd886',1);E(.3,'#fff3cf',1);X.globalAlpha=1},
 draussen(t,w,o){const v=pr([-16,10.5,60]);voll(rgrad(v[0],v[1],40,1250,['#cfe2ff','#7f9fe0',[.55,'#2f4592'],[1,'#0d1440']]));
  if(w<.5)for(let i=0;i<9;i++){const z=34-((t*13+i*4.1)%33),x=(i%2?1:-1)*(3.1+5*hash(i*3))+.4,h=5+3*hash(i*5);if(z<2.2||z>30)continue;const c=hexm('#131c49','#8fabe6',clamp((z-6)/22)),y0=-4.6;for(let j=0;j<4;j++){const a=y0+h*(.1+j*.22),b=h*.26*(1-j*.2);fr([[x-b,a,z],[x+b,a,z],[x,a+h*.36,z]],c,z>18?0:6,SW)}}
  flocken(t,260,[4.6,-3,-19],[[-9,7],[-3,6.5],[1.6,26]],3,.06,'#f4f9ff',.10);if(w<.5)tempo(.5,16,5,t,1900,'#f4f9ff',12);if(w>0)voll(`rgba(238,246,255,${ss(w)})`)}
};
