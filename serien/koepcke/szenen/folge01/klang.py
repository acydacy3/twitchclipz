"""Ton Folge 1, Comic. DAUER=<s> python3 klang.py stimme.wav bild.mp4 ziel.mp4  Zeiten aus zeiten.js"""
import os,sys,re,json
sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../../../studio/stile'))
from tonlib import *
s=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'zeiten.js')).read()
L=json.loads(re.search(r'L=(\[.*?\]),UT',s)[1]); U={u[1]:u[0] for u in json.loads(re.search(r'UT=(\[\[.*\]\]),ENDE',s)[1])}
vo,bild,ziel=sys.argv[1:]; MU,FX=Bus(),Bus()
def wind(d,lo,hi): t=T(d); return norm(flt(nz(d),'band',[lo,hi])*(1+.4*np.sin(2*np.pi*.6*t)+.25*np.sin(2*np.pi*2.1*t+1))*np.clip(t*5,0,1)*np.clip((d-t)*4,0,1))
def donner(): t=T(2.6); return norm(flt(nz(2.6),'low',900)*np.exp(-t*1.8)*(1+.6*np.sin(2*np.pi*7*t))+1.2*flt(nz(2.6),'band',[1500,9000])*np.exp(-t*22))
def motor(d,a=1,b=1): t=T(d); f=92*np.linspace(a,b,len(t)); ph=np.cumsum(f)/SR; return norm(flt(sum(np.sin(2*np.pi*h*ph)/h for h in(1,2,3,4,6)),'low',900)*(1+.35*np.sin(2*np.pi*17*t))*np.clip(t*3,0,1)*np.clip((d-t)*6,0,1))
def karte(t,g=.24): FX.add(paper(),t,g); FX.add(slap(),t+.04,g)
h=U['TRIFFT DIE TRAGFLÄCHE.']; kr=U['UND ZERBRICHT.']; du=U['SCHWARZ.']; ja=U['„JETZT IST ALLES AUS.“']; hd=U['DIE BEIDEN']
# Fall
FX.add(wind(L[2]+.1,300,2600),0,.32); FX.add(whoosh(.7,250,4000),0,.35); FX.add(snap(),U['ANGESCHNALLT']+.18,.5); FX.add(metal(.5,900),U['ANGESCHNALLT']+.19,.14); karte(U['ANGESCHNALLT']-.02); FX.add(whoosh(.5,200,6000),U['IST WEG.']-.12,.42); FX.add(boom(1.6,40,4),U['IST WEG.'],.45)
# Rueckblick: warm, Motoren
FX.add(motor(L[6]-L[2]),L[2],.075); karte(L[2]); karte(U['HEILIGABEND 1971']); karte(L[3]); FX.add(whoosh(.35),U['NEBEN IHR']-.2,.18)
FX.add(boom(2.0,36,2.6),du,.7); FX.add(wind(L[7]-du,900,7000),du,.12)
for i in range(7):
    FX.add(slap(),L[5]+.15+i*.47,.20,(-1)**i*.7); FX.add(creak(.5,60+i*6),L[5]+.3+i*.5,.10,(-1)**i*.5)
karte(hd,.3); FX.add(heart(),hd+.35,.4); FX.add(heart(),hd+1.2,.45)
FX.add(donner(),h,.85); FX.add(boom(2.0,36,2.6),h,.8); FX.add(metal(1.6,130),h+.05,.25)
# Die Mutter: fast still
for k in range(4): FX.add(heart(),L[7]+.25+k*.95,.42)
FX.add(motor(kr-L[8],1.0,1.9),L[8],.22); FX.add(riser(kr-L[8],110,620),L[8],.22)
FX.add(boom(2.4,34,2.2),kr,1.1); FX.add(donner(),kr,.6); FX.add(metal(2.0,120),kr+.03,.45); FX.add(creak(1.0,55),kr+.2,.35)
for i in range(9): FX.add(slap(),kr+.08+i*.10,.35*(1-i/11),(-1)**i*.7)
FX.add(wind(D-L[9]+.1,500,1800),L[9],.13)
# Musik: Puls und Viertonmotiv; Rueckblick waermer, Mutter ohne Musik, Stille am Ende
def puls(a,b,gr,step=.30):
    k=0
    while a+k*step<b: MU.add(bass(gr+(12 if k%8 in(3,6) else 0),.26),a+k*step,.26); k+=1
def motiv(a,ms,g=.16,st=.6):
    for k,m in enumerate(ms): MU.add(pluck(m,1.6,.25),a+k*st,g)
MU.add(pad([26,38,45],L[1]+.3,.4,700),0,.55); MU.add(pad([26,38,46],L[2]-L[1]+.3,.5,800),L[1],.55); puls(0,L[2]-.4,26); motiv(.3,[62,69,70,65]); motiv(L[1]+.2,[62,69,72,70])
MU.add(pad([38,50,57,62,65],du-L[2]+.2,.7,1500),L[2],.42); motiv(L[2]+.3,[74,69,65,62],.11,.75); motiv(L[3]+.4,[74,72,69,65],.11,.75)
MU.add(pad([25,37,44],h-du,.3,700),du,.6); puls(L[5],h-.35,25,.24); MU.add(pad([26,38,41],L[7]-h+.2,.1,800),h,.55)
puls(L[8],kr-.12,27,.17); MU.add(pad([62,69],D-L[9],1.4,1400),L[9]+.4,.13)
hall(MU,2.0,.22); hall(FX,1.4,.16); mische(MU,FX,vo,bild,ziel,.42)
