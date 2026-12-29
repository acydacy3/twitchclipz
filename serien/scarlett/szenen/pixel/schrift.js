// Eigene Pixelschrift: gross 10 Punkte hoch (2er-Striche), klein 7 Punkte. Zeilen mit / getrennt, Umlautpunkte liegen darueber.
const FT={};`A .###./#####/##.##/##.##/##.##/#####/#####/##.##/##.##/##.##
B ####./#####/##.##/##.##/####./####./##.##/##.##/#####/####.
C .####/#####/##.../##.../##.../##.../##.../##.../#####/.####
D ####./#####/##.##/##.##/##.##/##.##/##.##/##.##/#####/####.
E #####/#####/##.../##.../####./####./##.../##.../#####/#####
F #####/#####/##.../##.../####./####./##.../##.../##.../##...
G .#####/######/##..../##..../##.###/##.###/##..##/##..##/######/.#####
H ##.##/##.##/##.##/##.##/#####/#####/##.##/##.##/##.##/##.##
I ##/##/##/##/##/##/##/##/##/##
J ...##/...##/...##/...##/...##/...##/...##/##.##/#####/.###.
K ##..##/##..##/##.##./####../###.../###.../####../##.##./##..##/##..##
L ##.../##.../##.../##.../##.../##.../##.../##.../#####/#####
M ##...##/###.###/#######/#######/##.#.##/##...##/##...##/##...##/##...##/##...##
N ##..##/###.##/###.##/######/######/##.###/##.###/##..##/##..##/##..##
O .####./######/##..##/##..##/##..##/##..##/##..##/##..##/######/.####.
P ####./#####/##.##/##.##/#####/####./##.../##.../##.../##...
R ####./#####/##.##/##.##/#####/####./#####/##.##/##.##/##.##
S .####/#####/##.../##.../####./.####/...##/...##/#####/####.
T ######/######/..##../..##../..##../..##../..##../..##../..##../..##..
U ##..##/##..##/##..##/##..##/##..##/##..##/##..##/##..##/######/.####.
V ##..##/##..##/##..##/##..##/##..##/##..##/##..##/.####./.####./..##..
W ##...##/##...##/##...##/##...##/##...##/##.#.##/#######/#######/###.###/##...##
Y ##..##/##..##/##..##/######/.####./..##../..##../..##../..##../..##..
Z #####/#####/...##/..###/..##./.##../###../##.../#####/#####
1 .##/###/###/.##/.##/.##/.##/.##/.##/.##
2 ####./#####/...##/...##/..###/.###./###../##.../#####/#####
3 ####./#####/...##/...##/.####/.####/...##/...##/#####/####.
5 #####/#####/##.../##.../####./#####/...##/...##/#####/####.
/ ...##/...##/..##./..##./..##./.##../.##../.##../##.../##...
. ../../../../../../../../##/##
, ../../../../../../../##/##/#.
! ##/##/##/##/##/##/##/../##/##
a .###./#...#/#...#/#####/#...#/#...#/#...#
c .####/#..../#..../#..../#..../#..../.####
e ####/#.../#.../###./#.../#.../####
g .####/#..../#..../#.###/#...#/#...#/.####
h #...#/#...#/#...#/#####/#...#/#...#/#...#
i #/#/#/#/#/#/#
k #..#/#..#/#.#./##../#.#./#..#/#..#
n #...#/##..#/##..#/#.#.#/#..##/#..##/#...#
o .###./#...#/#...#/#...#/#...#/#...#/.###.
r ####./#...#/#...#/####./#.#../#..#./#...#
s .####/#..../#..../.###./....#/....#/####.
t #####/..#../..#../..#../..#../..#../..#..
w #...#/#...#/#...#/#.#.#/#.#.#/##.##/#...#
y #...#/#...#/.#.#./..#../..#../..#../..#..
k1 .#/##/.#/.#/.#/.#/.#
k9 .###./#...#/#...#/.####/....#/....#/.###.
k6 .###./#..../#..../####./#...#/#...#/.###.
k· ./././#/././.
k, ./././././#/#`.split('\n').forEach(z=>{const i=z.indexOf(' ');FT[z.slice(0,i)]=z.slice(i+1).split('/')});
const lo=document.createElement('canvas');lo.width=W;lo.height=H;const C=lo.getContext('2d'),R=(x,y,b,h,f)=>{C.fillStyle=f;C.fillRect(Math.round(x),Math.round(y),Math.round(b),Math.round(h))};
const UML={Ä:'A',Ö:'O',Ü:'U'},zeichen=(q,kl)=>kl?FT['k'+q]||FT[q.toLowerCase()]:FT[UML[q]||q];
function breite(s,k=1,kl=0){let w=0;for(const q of s)w+=q==' '?(kl?3:4)*k:(zeichen(q,kl)[0].length+1)*k;return w-k}
// n = wie viele Zeichen schon getippt sind
function schrift(s,x,y,f,{k=1,kl=0,n=99,sch='#05030c'}={}){let i=0;for(const q of s){if(i++>=n)break;if(q==' '){x+=(kl?3:4)*k;continue}const G=zeichen(q,kl);for(const d of[1,0])G.forEach((z,j)=>{for(let a=0;a<z.length;a++)if(z[a]=='#')R(x+a*k+(d?k:0),y+j*k+(d?k:0),k,k,d?sch:j<G.length*.35||typeof f=='string'?[].concat(f)[0]:f[1])});
 if(UML[q])for(const u of[1,0]){const b=G[0].length*k,p=u?sch:[].concat(f)[0];R(x+(u?k:0),y-3*k+(u?k:0),2*k,2*k,p);R(x+b-2*k+(u?k:0),y-3*k+(u?k:0),2*k,2*k,p)}x+=(G[0].length+1)*k}}
let HIT=0;// Schlagstaerke, von scene.js gesetzt: Rahmen glueht auf
function rahmen(x,y,b,h){R(x-1,y-1,b+2,h+2,'#05030c');R(x,y,b,h,HIT>.45?'#ffe07a':'#fff4dc');R(x+1,y+1,b-2,h-2,HIT>.45?'#ff7a1e':HIT>.2?'#c44a34':'#8a5a78');R(x+2,y+2,b-4,h-4,'#120a22');R(x+2,y+h-3,b-4,1,'#231338');for(const[a,c]of[[0,0],[b-1,0],[0,h-1],[b-1,h-1]])R(x+a,y+c,1,1,'#05030c')}
const umbruch=(s,k,max)=>{const Z=[''];for(const w of s.split(' ')){const v=Z[Z.length-1],n=v?v+' '+w:w;if(v&&breite(n,k)>max)Z.push(w);else Z[Z.length-1]=n}return Z};
// Textkasten: feste Groesse je Text, Zeile 1 weiss, Zeile 2 in Glutfarbe, tippt je Zeile in 0,3 s
function kasten(t){const x=[...TXT].reverse().find(q=>t>=q[0]&&t<q[1]);if(!x)return;const[a,e,z1,z2,t2,gr]=x,max=178,Z=umbruch(z1,1,max).map(s=>[s,a,1,0]);if(z2)umbruch(z2,gr?2:1,max).forEach(s=>Z.push([s,t2,gr?2:1,1]));
 const hoch=q=>q.reduce((s,z)=>s+(z[2]>1?27:16),0)+13,voll=hoch(Z),vor=gr?hoch(Z.filter(z=>!z[3]))+4:voll,hh=t2<a+.01||!gr?voll:Math.round(lerp(vor,voll,eo(clamp((t-t2+.045)/.10)))),b=190,X=6,y0=Math.round(252-voll/2)+(HIT>.7?2:HIT>.4?1:0),auf=a?clamp((t-a+.045)/.08):1;rahmen(X,y0+(1-auf)*hh*.3,b,Math.max(8,hh*(.4+.6*auf)));if(auf<1)return;
 let y=y0+10,letz=0;for(const g of[0,1]){const M=Z.filter(z=>z[3]==g);if(!M.length)continue;const ges=M.reduce((s,z)=>s+z[0].length,0),st=M[0][1];let n=t<st-.001?0:Math.ceil((t-st+(st?.05:.18))/(gr?.20:.30)*ges);if(t>=st)letz=st;for(const z of M){if(n>0)schrift(z[0],X+7,y+(z[2]>1?1:0),g?['#ffe07a','#ff9a2e']:['#ffffff','#e9dcf2'],{k:z[2],n});n-=z[0].length;y+=z[2]>1?27:16}}
 if(t>letz+.34&&(!z2||t>t2)&&Math.floor((t-letz)*5)%3){const v=Math.floor(t*5)%2;R(X+b-13,y0+hh-8+v,5,1,'#ffd05a');R(X+b-12,y0+hh-7+v,3,1,'#ffd05a');R(X+b-11,y0+hh-6+v,1,1,'#ffd05a')}}
// Reihenfolge wie im Film: grau, schwarz, orange, weiss-orange, gescheckt
const KF=[1,2,0,3,4],KFA=['#f08a2a','#9aa2b8','#6a6488','#f7efe2','#f7efe2'];
// Zaehler: fuenf Katzenkoepfe, gerettete leuchten farbig
const KOPF_=['#.....#','##...##','#######','#o###o#','#######','.##o##.','..###..'];
function zaehler(t){if(t<2.6||t>=12.98)return;const z=[...ZAEHLER].reverse().find(q=>t>=q[0]),n=z[1],u=t-z[0],p=u<.09?2:u<.18?1:0;const x=12,y=30;rahmen(x,y,100,23);schrift(n+'/5',x+7,y+7-p,n>1&&u<.5?['#ffffff','#ffe07a']:['#ffe07a','#ff9a2e']);
 for(let i=0;i<5;i++)KOPF_.forEach((r,j)=>[...r].forEach((q,a)=>{if(q!='.')R(x+34+i*12+a+2,y+8+j-(i==n-1?p*2:0),1,1,i<n?(q=='o'?'#0c0718':KF[i]==3&&a>4||KF[i]==4&&a<3?'#f08a2a':KF[i]==4&&a>4?'#6a6488':KFA[KF[i]]):q=='o'?'#120a22':'#3a2a50')}))}
function ort(t){if(t>=ORT[1])return;const s=ORT[2],b=breite(s,1,1),n=Math.ceil((t+.1)/.5*s.length);rahmen(6,28,b+13,19);schrift(s,13,34,'#fff4dc',{kl:1,n})}
