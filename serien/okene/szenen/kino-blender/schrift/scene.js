const W=1080,H=1920,X=document.getElementById('c').getContext('2d'),G=11.08;
const CAP=[[0,'EINE HAND',1],[.58,'IM WRACK.'],[1.62,'DER TAUCHER'],[2.16,'HÄLT SIE FÜR DIE'],[2.76,'EINES TOTEN.',1],[4.25,''],[5.3,'LIEGT DAS SCHIFF'],[6.12,'KOPFÜBER',1],[6.54,'AUF DEM MEERESGRUND.'],[7.95,''],[8.5,'ER GREIFT'],[9.02,'NACH IHR.'],[10.0,''],[11.68,'UND DIE HAND'],[12.36,'GREIFT ZURÜCK.',1],[13.5,''],[14.34,'DER SCHIFFSKOCH'],[15.0,'LEBT.',2]];
const amber='#ffb84a',teal='#8fe6e6';
function txt(s,x,y,z,f,col,al='center'){X.font=z+'px '+f;X.textAlign=al;X.lineJoin='round';X.shadowColor='rgba(0,8,12,.85)';X.shadowBlur=26;X.fillStyle=col;X.fillText(s,x,y);X.shadowBlur=8;X.fillText(s,x,y);X.shadowBlur=0}
function cap(t){let i=-1;CAP.forEach((c,k)=>{if(t>=c[0])i=k});if(i<0||!CAP[i][1])return;const[a,s,h]=CAP[i],u=eo(seg(t,a,a+.18));X.save();X.globalAlpha=u;X.translate(W/2,h==2?1500:1455+18*(1-u));
 let z=h==2?250:112;X.font=z+'px A';while(X.measureText(s).width>900){z-=3;X.font=z+'px A'}if(h==2)X.scale(1.25-.25*u,1.25-.25*u);X.beginPath();X.rect(-560,-z*1.15,1120*(h==2?1:u*1.2),z*1.6);X.clip();txt(s,0,0,z,'A',h?amber:'#f4f8f7');X.restore()}
function uhr(t){const a=4.3,b=7.9;if(t<a||t>b)return;const f=ss(seg(t,a,a+.25))*(1-ss(seg(t,b-.3,b)));X.save();X.globalAlpha=f;
 const n=Math.round(60*eo(seg(t,4.4,5.25))),pu=1+.10*Math.exp(-Math.max(0,t-5.25)*9)*(t>5.25);X.save();X.translate(W/2,520);X.scale(pu,pu);txt(n,0,0,330,'A',t>5.25?amber:'#f4f8f7');txt('STUNDEN',0,92,84,'F','#f4f8f7');X.restore();
 // Tiefenlineal faehrt mit dem Wort "Meeresgrund" bis 30 m
 const d=30*eio(seg(t,5.5,6.95)),x=92,y0=720,y1=1235;X.strokeStyle='rgba(143,230,230,.85)';X.lineWidth=5;X.beginPath();X.moveTo(x,y0);X.lineTo(x,lerp(y0,y1,d/30));X.stroke();for(let k=0;k<=30;k+=5)if(k<=d+.01){const y=lerp(y0,y1,k/30);X.beginPath();X.moveTo(x,y);X.lineTo(x+(k%10?24:46),y);X.stroke()}
 if(t>5.5)txt(Math.round(d)+' m',x+62,lerp(y0,y1,d/30)+22,68,'F',teal,'left');X.restore()}
function hit(t){const k=t-G;if(k<0||k>.55)return;if(k<.07){X.fillStyle=`rgba(255,244,220,${.8*(1-k/.07)})`;X.fillRect(0,0,W,H)}const st=Math.floor(k*12),u=eo(clamp(k/.4));X.save();X.translate(500,1010);X.globalAlpha=1-ss(seg(k,.22,.55));for(let i=0;i<30;i++){const an=i/30*TAU+hash(i+st*7)*.16,r0=lerp(330,680,u)+hash(i*3+st)*120,L=(150+hash(i*5)*330)*(1-u*.5),w=.012+.012*hash(i*9);X.fillStyle=i%3?'#fff6e2':amber;X.beginPath();X.moveTo(Math.cos(an-w)*(r0+L),Math.sin(an-w)*(r0+L));X.lineTo(Math.cos(an)*r0,Math.sin(an)*r0);X.lineTo(Math.cos(an+w)*(r0+L),Math.sin(an+w)*(r0+L));X.fill()}X.restore()}
function render(t){X.clearRect(0,0,W,H);
 const g=X.createLinearGradient(0,1180,0,1920);g.addColorStop(0,'rgba(0,10,14,0)');g.addColorStop(1,'rgba(0,10,14,.6)');X.fillStyle=g;X.fillRect(0,1180,W,740);
 uhr(t);hit(t);cap(t);
 // letzter Moment blendet ins Dunkel des ersten Bildes: Schleife
 if(t>16.45){X.fillStyle=`rgba(1,8,11,${ss(seg(t,16.45,16.8))*.9})`;X.fillRect(0,0,W,H)}}
window.render=render;Promise.all([document.fonts.load('80px F'),document.fonts.load('80px A')]).then(()=>{render(0);window.READY=true});
