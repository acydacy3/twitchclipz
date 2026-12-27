// Querschnitt von achtern aus leitstand/scene.js (unveraendert uebernommen): links = Backbord mit Riss
import{LS}from'../serie.js';
const{ln,fl,kr,rgba,AM,AH,TL,RT}=LS;
const mensch=(c,x,y,h)=>{c.moveTo(x+h*.13,y-h*.86);c.arc(x,y-h*.86,h*.13,0,TAU);c.rect(x-h*.17,y-h*.68,h*.34,h*.38);c.rect(x-h*.13,y-h*.32,h*.11,h*.32);c.rect(x+h*.02,y-h*.32,h*.11,h*.32)};
const QR=[[-205,-118],[-208,40],[-196,84],[-150,108],[150,108],[196,84],[208,40],[205,-118]];
const breite=r=>r<9?186:r<12?168-(r-9)*8:120;
function heck(c,t,wi,fuel){const w=wi*Math.PI/180;c.save();c.rotate(w);
 const D=14,dh=29;const p=[];for(let r=0;r<D;r++){p.push([-breite(r),-118-r*dh],[-breite(r),-118-(r+1)*dh])}for(let r=D-1;r>=0;r--)p.push([breite(r),-118-(r+1)*dh],[breite(r),-118-r*dh]);
 fl(c,p,'#061514');fl(c,QR,'#051a1a');
 for(let r=0;r<D;r++){const b=breite(r),y=-118-r*dh;ln(c,[[-b,y],[b,y]],rgba(TL,.42),2.4);const n=Math.floor(b*2/21);for(const h of[0,1]){c.beginPath();for(let i=0;i<n;i++){const q=hash(i*3.7+r*31);if((q>.86?1:0)!=h||q<.08)continue;mensch(c,-b+(i+.5)*2*b/n,y-1+.5*Math.sin(t*2.5+q*30),21+3*q)}c.fillStyle=h?AH:rgba(AM,.30);c.fill()}}
 ln(c,p,rgba(TL,.9),4,1);
 fl(c,[[-52,-524],[-44,-606],[44,-606],[52,-524]],rgba(AM,.4));ln(c,[[-52,-524],[-44,-606],[44,-606],[52,-524]],AM,5,1);
 // Wasser im Rumpf bleibt waagerecht und sammelt sich rechts
 c.save();c.beginPath();QR.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.closePath();c.clip();c.rotate(-w);const y=lerp(70,-34,fuel),o=[[-500,400]];for(let x=-500;x<=500;x+=25)o.push([x,y+5*Math.sin(x*.03+t*4)]);o.push([500,400]);fl(c,o,rgba(TL,.55));ln(c,o.slice(1,-1),'#c9fff6',4);c.restore();
 ln(c,[[-205,-34],[205,-34]],rgba(TL,.5),3);ln(c,QR,TL,6,1);
 const pu=.75+.25*Math.sin(t*9);ln(c,[[-207,14],[-216,26],[-200,38],[-214,50],[-198,64]],rgba(RT,pu),13);
 c.restore();
 // Strahl vom Riss nach innen
 const R=(x,y)=>[x*Math.cos(w)-y*Math.sin(w),x*Math.sin(w)+y*Math.cos(w)],g=R(-198,40);if(g[1]>-14)for(let k=0;k<18;k++){const u=(t*1.6+hash(k))%1,x=g[0]+u*110,y=g[1]+u*u*50+(hash(k+3)-.5)*22;ln(c,[[x,y],[x+15,y+5*u]],rgba('#d6fff8',1-u*.6),3.4)}}
const GIP=[[-700,0],[-560,-40],[-480,-120],[-400,-150],[-330,-236],[-250,-262],[-180,-330],[-90,-372],[-10,-346],[60,-392],[150,-350],[230,-300],[300,-306],[390,-216],[470,-170],[540,-90],[640,-60],[700,0]];
const insel5=(c,t,a=1)=>{fl(c,GIP,rgba('#0a3331',.9*a));ln(c,GIP,rgba(TL,.8*a),4);for(let j=1;j<4;j++)ln(c,GIP.map(([x,y])=>[x*(1-j*.1)+j*6,y*(1-j*.24)]),rgba(TL,.17*a),3);for(let i=0;i<26;i++){const x=270+hash(i)*250,y=-8-hash(i+9)*62*(1-Math.abs(x-380)/300);kr(c,x,y,3.4+2*hash(i+4),rgba(AM,(.65+.35*Math.sin(t*3+i))*a))}};
export{heck,insel5};
