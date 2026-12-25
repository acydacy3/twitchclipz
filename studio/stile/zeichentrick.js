const cv=document.getElementById('c'),X=cv.getContext('2d'),W=1080,H=1920;const dk=new OffscreenCanvas(W,H),D=dk.getContext('2d');
const INK='#0b1a22'; let T=0,tw=0; 
// ---------- Tuschelinie mit leichtem "Leben" (auf Zweien)
let sid=0; const J=(i,a)=>(hash(i*7.3+sid*31.7+tw*3.1)-.5)*2*a;
function poly(p,{f,s=INK,w=9,c=true,j=1.6,sm=true}={}){sid++;X.beginPath();const q=p.map((v,i)=>[v[0]+J(i,j),v[1]+J(i+50,j)]);
 if(sm&&q.length>2){const n=q.length;if(c){X.moveTo((q[n-1][0]+q[0][0])/2,(q[n-1][1]+q[0][1])/2);for(let i=0;i<n;i++){const b=q[(i+1)%n];X.quadraticCurveTo(q[i][0],q[i][1],(q[i][0]+b[0])/2,(q[i][1]+b[1])/2)}X.closePath()}else{X.moveTo(...q[0]);for(let i=1;i<n-1;i++)X.quadraticCurveTo(q[i][0],q[i][1],(q[i][0]+q[i+1][0])/2,(q[i][1]+q[i+1][1])/2);X.lineTo(...q[n-1])}}
 else{X.moveTo(...q[0]);q.slice(1).forEach(v=>X.lineTo(...v));if(c)X.closePath()}
 X.lineJoin=X.lineCap='round';if(f){X.fillStyle=f;X.fill()}if(s&&w){X.strokeStyle=s;X.lineWidth=w;X.stroke()}}
const rect=(x,y,w,h,o)=>poly([[x,y],[x+w/2,y],[x+w,y],[x+w,y+h/2],[x+w,y+h],[x+w/2,y+h],[x,y+h],[x,y+h/2]],{sm:false,...o});
const ell=(x,y,rx,ry=rx,o={},rot=0)=>poly([...Array(18).keys()].map(i=>{const a=i/18*TAU,u=Math.cos(a)*rx*1.012,v=Math.sin(a)*ry*1.012;return[x+u*Math.cos(rot)-v*Math.sin(rot),y+u*Math.sin(rot)+v*Math.cos(rot)]}),{j:1.1,...o});
// Gliedmasse: dicke Farblinie mit Tuscherand
function limb(p,col,w=26){poly(p,{s:INK,w:w+14,c:false,j:.8});sid--;poly(p,{s:col,w,c:false,j:.8})}
function bez(a,b,c,n=10){return[...Array(n+1).keys()].map(i=>{const t=i/n,u=1-t;return[u*u*a[0]+2*u*t*b[0]+t*t*c[0],u*u*a[1]+2*u*t*b[1]+t*t*c[1]]})}
// Hand: 4 Finger+Daumen; dir=Richtung, curl 0..1
function hand(x,y,dir,s,col,curl=.1,flip=1,spread=.32){X.save();X.translate(x,y);X.rotate(dir);X.scale(s,s*flip);
 const fs=[[-1.5,62],[-.5,74],[.5,70],[1.5,54]];
 const fin=(o)=>fs.forEach(([k,L],i)=>{const a=k*spread*(1-curl*.7),bx=34*Math.cos(a*.6),by=k*15,c=curl*2.3,m=[bx+L*.55*Math.cos(a+c*.35),by+L*.55*Math.sin(a+c*.35)],e=[m[0]+L*.5*Math.cos(a+c),m[1]+L*.5*Math.sin(a+c)];poly([[bx-10,by],m,e],{c:false,...o,j:.5})});
 const th=(o)=>poly([[4,-20],[22,-46-6*(1-curl)],[46+10*curl,-58+34*curl]],{c:false,...o,j:.5});
 const s0=sid;fin({s:INK,w:31});th({s:INK,w:31});ell(16,0,37,33,{f:INK,s:INK,w:12});sid=s0;fin({s:col,w:18});th({s:col,w:18});ell(16,0,33,30,{f:col,s:null});X.restore()}
// ---------- Gesichter
function eyes(x,y,gap,r,look,open,pup=.42,brow=0,bc=INK){for(const k of[-1,1]){const ex=x+k*gap;if(open<.12){poly([[ex-r,y],[ex,y+r*.35],[ex+r,y]],{c:false,w:8});}
 else{ell(ex,y,r,r*open,{f:'#fff',w:7});ell(ex+look[0]*r*.45,y+look[1]*r*.45*open,r*pup,r*pup,{f:INK,s:null});ell(ex+look[0]*r*.45-r*.13,y+look[1]*r*.45*open-r*.15,r*.12,r*.12,{f:'#fff',s:null})}
 poly([[ex-r*1.0,y-r*1.45-k*brow*r*.5],[ex,y-r*1.7],[ex+r*1.0,y-r*1.45+k*brow*r*.5]],{c:false,w:11,s:bc})}}
