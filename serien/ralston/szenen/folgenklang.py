"""Ton der Ralston-Folgen, vollstaendig erzeugt. DAUER=46.8 python3 folgenklang.py 01 stimme48.wav bild.mp4 ziel.mp4
Je Folge folgeNN/ton.py: nutzt L (Satzanfaenge), U('UNTERTITEL'), Raumklaenge, Musik M/folgeM/puls und f(klang,zeit,staerke,seite). Kein Laut fuer die Befreiung."""
import os,sys,re,json
H=os.environ.get('SZENEN') or os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,os.path.join(H,'../../../studio/stile'))   # SZENEN: andere Reihe, z. B. erasto
from tonlib import *
NR=sys.argv[1]; Q=open(f'{H}/folge{NR}/zeiten.js').read(); L=json.loads(re.search(r'L=(\[.*?\]),GR',Q)[1])+[D]; UT=json.loads(re.search(r'UT=(\[\[.*\]\]),ENDE',Q)[1])
GRP=json.loads(re.search(r'GR=(\[\[.*?\]\])',Q)[1]); G=lambda i,j=0:GRP[i][j]
MU,FX=Bus(),Bus(); f=FX.add; r=lambda a=-.7,b=.7:rng.uniform(a,b)
def U(s,n=0): return [a for a,x,b,c in UT if x==s][n]
hu=lambda d,x=.4,y=.5:np.clip(T(d)/x,0,1)*np.clip((d-T(d))/y,0,1)
def wind(d,lo=250,hi=1500): t=T(d); return norm(flt(nz(d),'band',[lo,hi])*(1+.4*np.sin(2*np.pi*.6*t+r(0,6))+.25*np.sin(2*np.pi*1.7*t+1))*hu(d))
def rumpeln(d): t=T(d); return norm(flt(nz(d),'low',160)*(1+.7*np.sin(2*np.pi*11*t))+.5*flt(nz(d),'band',[300,1400])*(rng.random(len(t))>.55))*hu(d,.25,.08)
def stein(p=1.): t=T(.14); return norm(flt(nz(.14),'band',[900*p,3800*p])*np.exp(-t*60)+.7*np.sin(2*np.pi*620*p*t)*np.exp(-t*70))
def hack(p=1.): t=T(.22); return norm(sum(np.sin(2*np.pi*x*p*t)*np.exp(-t*(26+6*i)) for i,x in enumerate((2150,3380,4710)))*.7+flt(nz(.22),'band',[1200,5000])*np.exp(-t*70))
def mahlen(d): t=T(d); return norm(flt(creak(d,38),'low',900)+.6*flt(nz(d),'band',[180,900])*(1+.8*np.sin(2*np.pi*19*t)))*hu(d,.06,.15)
def pressen(d=.7): t=T(d); q=112*(1-.12*t/d)*(1+.02*np.sin(2*np.pi*9*t)); s=np.sign(np.sin(2*np.pi*np.cumsum(q)/SR)); return norm(flt(s,'band',[260,1100])*.7+.7*flt(nz(d),'band',[400,2200]))*np.sin(np.pi*t/d)**.8
def tropfen(): t=T(.16); return norm(np.sin(2*np.pi*np.cumsum(900+1500*t/.16)/SR)*np.exp(-t*30))
def rausch(d,lo=90,hi=1800,k=1.6): t=T(d); return norm(flt(nz(d),'band',[lo,hi])*np.minimum(1,t*3)*np.exp(-np.maximum(0,t-d*.35)*k))
def schluck(): t=T(.24); return norm(np.sin(2*np.pi*np.cumsum(190+260*np.exp(-t*18))/SR)*np.exp(-t*16)+.35*flt(nz(.24),'low',900)*np.exp(-t*22))
def kritzel(d): t=T(d); return norm(flt(nz(d),'band',[1800,6500])*(.25+np.abs(np.sin(2*np.pi*3.1*t))**2)*hu(d,.05,.1))
def rabe(): 
    t=T(.42); q=560*(1-.22*t/.42); s=np.sign(np.sin(2*np.pi*np.cumsum(q*(1+.05*np.sin(2*np.pi*63*t)))/SR)); return norm(flt(s,'band',[700,3200])*(.55+.45*np.sign(np.sin(2*np.pi*74*t)))*hu(.42,.03,.12))
def heli(d,a=1.,b=1.): t=T(d); p=(t*11.5)%1; return norm(flt(nz(d),'band',[60,900])*np.exp(-p*7)+.8*np.sin(2*np.pi*46*t)*np.exp(-p*4)+.15*flt(nz(d),'band',[1500,4000]))*np.linspace(a,b,len(t))
def schritt(): t=T(.16); return norm(flt(nz(.16),'band',[500,4200])*np.exp(-t*34)+.5*np.sin(2*np.pi*85*t)*np.exp(-t*40))
def telefon(): t=T(1.0); return norm((np.sin(2*np.pi*440*t)+np.sin(2*np.pi*480*t))*(.5+.5*np.sign(np.sin(2*np.pi*20*t)))*hu(1.0,.02,.05))
def motor(d,fq=46): t=T(d); return norm(flt(np.sign(np.sin(2*np.pi*fq*t))+.5*np.sin(2*np.pi*fq*2.02*t),'low',240)*hu(d,.25,.25))
def rumms(t,g=1): f(boom(2.2,33,2.4),t,.9*g); f(flt(slap(),'low',1500),t,.6*g); [f(stein(rng.uniform(.6,1.4)),t+.1+rng.exponential(.3),.13*g*rng.uniform(.4,1),r()) for _ in range(9)]
def anzeige(t): f(sq(81,.07,.5,25),t,.045); f(sq(88,.09,.5,20),t+.07,.045)
def alarm(t): f(sq(76,.10,.5,14),t,.05); f(sq(70,.14,.5,12),t+.11,.05)
def fehl(t): f(sq(45,.16,.5,9),t,.09); f(sq(40,.22,.5,8),t+.10,.09)
def zaehl(a,n,s=.12): [f(snap(),a+i*s,.07,.5) for i in range(n)]
def zug(t,g=.24,d=.8): f(breath(True,d),t,g)
def atem(a,b,g=.12,s=1.2):
    x=a;i=0
    while x<b-s*.6: f(breath(i%2==0,s*.85),x,g,.2); x+=s;i+=1
def herz(a,b,s=.8,g=.28):
    x=a
    while x<b: f(heart(),x,g); x+=s
def geher(a,b,s=.42,g=.13):
    x=a;i=0
    while x<b: f(schritt(),x,g,(-.25,.25)[i%2]); x+=s;i+=1
# Raumklaenge
def schlucht(a,b,g=1): f(wind(b-a+.2,120,700),a,.09*g); f(stein(rng.uniform(.8,1.3)),a+r(.2,max(.3,b-a)),.05*g,r())
def nacht(a,b,g=1): f(wind(b-a+.2,300,2200),a,.13*g); d=b-a+.2; t=T(d); f(norm(np.sin(2*np.pi*4300*t)*(np.sin(2*np.pi*2.3*t)>.55)*(.5+.5*np.sign(np.sin(2*np.pi*38*t))))*hu(d,.2,.2),a,.012,.5)
def weite(a,b,g=1): f(wind(b-a+.2,300,2400),a,.15*g)
def zimmer(a,b): d=b-a+.1; t=T(d); f(norm(np.sin(2*np.pi*60*t)+.4*flt(nz(d),'low',300)),a,.03); x=a+.2
def still(a,b): pass
def szenen(liste):
    for i,(a,k,*o) in enumerate(liste): k(a,liste[i+1][0] if i+1<len(liste) else D,*o)
# Musik
def M(a,b,ak,g=.5,cut=900,an=.7): MU.add(pad(ak,b-a+.5,min(an,(b-a)/2),cut),a,g)
def folgeM(a,b,aks,g=.5,cut=900):
    s=(b-a)/len(aks)
    for i,x in enumerate(aks): M(a+i*s,a+(i+1)*s,x,g,cut)
def puls(a,b,m=26,s=.23,g=.28):
    x=a;k=0
    while x<b: MU.add(bass(m+(12 if k%8 in(3,6) else 0),.26),x,g*(.6+.4*(x-a)/(b-a))); x+=s;k+=1
def motiv(t,g=.15,ms=(62,69,70,65),s=.6): [MU.add(pluck(m,1.7,.25),t+i*s,g) for i,m in enumerate(ms)]
MOLL=[[26,38,41,50],[34,41,50,53],[31,38,46,50],[33,40,45,49]]; ENG=[[25,37,44],[24,36,43],[25,37,44,50]]; HELL=[[26,38,45,50,54],[31,43,50,59],[33,45,52,61],[26,38,50,57,62,66]]
exec(compile(open(f'{H}/folge{NR}/ton.py').read(),f'folge{NR}/ton.py','exec'))
hall(MU,2.2,.24); hall(FX,1.7,.22)
for a,b in globals().get('STILLE',[]):                                                         # auch der Nachhall schweigt
    t=np.arange(len(MU.l))/SR; k=1-np.clip((t-a)/.06,0,1)*np.clip((b-t)/.04,0,1)
    for B in(MU,FX): B.l*=k; B.r*=k
mische(MU,FX,sys.argv[2],sys.argv[3],sys.argv[4],float(os.environ.get('MUSIK',globals().get('MUSIK',.56))))
