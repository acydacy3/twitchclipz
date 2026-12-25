"""Ton aller Folgen, vollstaendig erzeugt. DAUER=<s> python3 klang.py 01 stimme48.wav bild.mp4 ziel.mp4
Panels und Lautwoerter kommen aus signale.json, Satzzeiten aus zeiten.js. Bei Toten und Mutter: kein Schlag, keine Lautwoerter."""
import os,sys,re,json
H=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,os.path.join(H,'../../../studio/stile'))
from tonlib import *
NR,vo,bild,ziel=sys.argv[1:]; NR0=NR; s=open(f'{H}/folge{NR}/zeiten.js').read(); SG=json.load(open(f'{H}/folge{NR}/signale.json'))
L=json.loads(re.search(r'L=(\[.*?\]),GR',s)[1])+[D]; GR=json.loads(re.search(r'GR=(\[\[.*?\]\]),UT',s)[1]); g=lambda i,j=0:GR[i][min(j,len(GR[i])-1)]
MU,FX=Bus(),Bus(); 
class Weg(float):   # Beginn eines weggelassenen Satzes: Klaenge dort fallen aus
    def __add__(s,o): return Weg(float(s)+o)
    __radd__=__add__
add0=Bus.add; Bus.add=lambda s,x,t,g=1,p=0: None if isinstance(t,Weg) else add0(s,x,t,g,p)
huelle=lambda d,a=.4,b=.5:np.clip(T(d)/a,0,1)*np.clip((d-T(d))/b,0,1)
# --- Geraeusche
def wind(d,lo,hi): t=T(d); return norm(flt(nz(d),'band',[lo,hi])*(1+.4*np.sin(2*np.pi*.6*t)+.25*np.sin(2*np.pi*2.1*t+1))*huelle(d,.2,.3))
def donner(): t=T(2.6); return norm(flt(nz(2.6),'low',900)*np.exp(-t*1.8)*(1+.6*np.sin(2*np.pi*7*t))+1.2*flt(nz(2.6),'band',[1500,9000])*np.exp(-t*22))
def motor(d,a=1,b=1,f0=92): t=T(d); f=f0*np.linspace(a,b,len(t)); ph=np.cumsum(f)/SR; return norm(flt(sum(np.sin(2*np.pi*h*ph)/h for h in(1,2,3,4,6)),'low',900)*(1+.35*np.sin(2*np.pi*17*t))*huelle(d,.4,.3))
def grillen(d,f=4300): t=T(d); return norm(np.sin(2*np.pi*f*t)*(np.sin(2*np.pi*27*t)>0)*np.clip(np.sin(2*np.pi*.8*t),0,1)+.6*np.sin(2*np.pi*(f*1.13)*t)*(np.sin(2*np.pi*31*t)>0)*np.clip(np.sin(2*np.pi*.6*t+2),0,1))*huelle(d)
def ruf(a=2400,b=1600,d=.22): t=T(d); f=np.linspace(a,b,len(t))*(1+.05*np.sin(2*np.pi*22*t)); return norm(np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*t/d)**.7)
def fluss_(d): t=T(d); return norm(flt(nz(d),'band',[250,1500])*(1+.35*np.sin(2*np.pi*.37*t)+.2*np.sin(2*np.pi*1.3*t)))*huelle(d)
def regen(d): return norm(flt(nz(d),'band',[1800,9000]))*huelle(d)
def platsch(): t=T(.7); return norm(flt(nz(.7),'band',[400,6000])*np.exp(-t*9)+.8*np.sin(2*np.pi*np.cumsum(180-120*t)/SR)*np.exp(-t*14))
def fluegel(): t=T(.16); return norm(flt(nz(.16),'band',[180,1600])*np.sin(np.pi*t/.16)**2)
def krach(d=.5): t=T(d); f=700+260*np.sin(2*np.pi*4*t); return norm(flt(np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*(1+.8*np.sign(np.sin(2*np.pi*58*t))),'band',[500,4200])*np.sin(np.pi*t/d)**.6)
def knurr(d=1.2): t=T(d); return norm(flt(np.sign(np.sin(2*np.pi*np.cumsum(46+6*np.sin(2*np.pi*3*t))/SR))*(1+.7*np.sin(2*np.pi*23*t)),'low',420)*np.sin(np.pi*t/d)**.7)
def giessen(d): t=T(d); return norm(flt(nz(d),'band',[700,3200])*huelle(d,.1,.2)+.8*bubbles(d,int(d*26))[:len(t)])
def schmatz(d=.4): return bubbles(d,9,120,420)
# --- Teppiche
def bett(a,b,art,gg=1):
    a=float(a); b=float(b)
    if b<=a or b>1e5: return
    d=max(.6,b-a+.35)
    if art=='wald':
        FX.add(grillen(d,4700),a,.035*gg); FX.add(wind(d,200,900),a,.05*gg); t=a+.6
        while t<b-.4: FX.add(ruf(rng.uniform(1700,3200),rng.uniform(1300,2600),rng.uniform(.1,.25)),t,.055*gg,rng.uniform(-.8,.8)); t+=rng.uniform(.9,2.2)
    if art=='nacht': FX.add(grillen(d),a,.07*gg); FX.add(wind(d,120,500),a,.08*gg)
    if art=='fluss': FX.add(fluss_(d),a,.10*gg)
    if art=='regen': FX.add(regen(d),a,.10*gg)
    if art=='wind': FX.add(wind(d,400,1800),a,.13*gg)
# --- Musik: ernst, Viertonmotiv als roter Faden der Reihe
def puls(a,b,gr,step=.30):
    a=float(a); k=0
    while a+k*step<b: MU.add(bass(gr+(12 if k%8 in(3,6) else 0),.26),a+k*step,.26); k+=1
def motiv(a,ms,gg=.16,st=.6):
    for k,m in enumerate(ms): MU.add(pluck(m,1.6,.25),a+k*st,gg)
def musik(i,j,art):
    a,b=float(L[i]),float(L[j]); d=b-a+.3
    if art=='spannung':
        MU.add(pad([26,38,45],d,.4,700),a,.55); puls(a,b-.3,26); v=[[62,69,70,65],[62,69,72,70]]; t=a+.3; k=0
        while t<b-2: motiv(t,v[k%2]); t+=4.8; k+=1
    if art=='treiben': MU.add(pad([27,39,46],d,.3,800),a,.5); puls(a,b-.2,27,.22)
    if art=='warm':
        MU.add(pad([38,50,57,62,65],d,.7,1500),a,.42); v=[[74,69,65,62],[74,72,69,65]]; t=a+.3; k=0
        while t<b-2: motiv(t,v[k%2],.11,.75); t+=4.8; k+=1
    if art=='trauer':
        MU.add(pad([38,45,53],d,1.2,900),a,.36); t=a+.6; k=0; v=[69,65,64,62,60,62]
        while t<b-.8: MU.add(pluck(v[k%6],2.2,.15),t,.11); t+=1.35; k+=1
    if art=='hoffnung':
        MU.add(pad([38,50,57,62,66],d,.8,1700),a,.44); v=[[62,66,69,74],[69,74,78,74]]; t=a+.3; k=0
        while t<b-2: motiv(t,v[k%2],.13,.7); t+=4.6; k+=1
    if art=='still': MU.add(pad([62,69],d,1.4,1400),a+.2,.13)
def schlag(t,gg=.8): FX.add(boom(2.0,36,2.6),t,gg)
def herz(t,n=2,st=.95,gg=.42):
    for k in range(n): FX.add(heart(),t+k*st,gg)
def schritte(a,b,st=.42,wasser=1):
    k=0
    while b<1e5 and a+k*st<b: FX.add(platsch() if wasser else flt(slap(),'low',900),a+k*st,.09,(-1)**k*.25); k+=1
def fall(i): FX.add(wind(L[i+1]-L[i],300,2600),L[i],.20); FX.add(whoosh(.6,250,4000),L[i],.28)
STILL=[]   # Zeilen ohne Panel-Schlag
def folge(NR):
    global STILL
    if NR=='01':
        SG['panel']+=[g(0,2)-.02,L[2],g(2,1),L[3],hd_:=g(5,4)]
        h,kr,du,hd=g(6,1),g(8,2),g(4,1),g(5,4)
        FX.add(wind(L[2]+.1,300,2600),0,.32); FX.add(whoosh(.7,250,4000),0,.35); FX.add(snap(),g(0,2)+.18,.5); FX.add(metal(.5,900),g(0,2)+.19,.14); FX.add(whoosh(.5,200,6000),g(1,5)-.12,.42); FX.add(boom(1.6,40,4),g(1,5),.45)
        FX.add(motor(L[6]-L[2]),L[2],.075); FX.add(whoosh(.35),g(3,2)-.2,.18); FX.add(boom(2.0,36,2.6),du,.7); FX.add(wind(L[7]-du,900,7000),du,.12)
        for i in range(7): FX.add(slap(),L[5]+.15+i*.47,.20,(-1)**i*.7); FX.add(creak(.5,60+i*6),L[5]+.3+i*.5,.10,(-1)**i*.5)
        herz(hd+.35,2,.85); FX.add(donner(),h,.85); schlag(h); FX.add(metal(1.6,130),h+.05,.25); herz(L[7]+.25,4)
        FX.add(motor(kr-L[8],1.0,1.9),L[8],.22); FX.add(riser(kr-L[8],110,620),L[8],.22); FX.add(boom(2.4,34,2.2),kr,1.1); FX.add(donner(),kr,.6); FX.add(metal(2.0,120),kr+.03,.45); FX.add(creak(1.0,55),kr+.2,.35)
        for i in range(9): FX.add(slap(),kr+.08+i*.10,.35*(1-i/11),(-1)**i*.7)
        FX.add(wind(L[10]-L[9]+.1,500,1800),L[9],.13); FX.add(wind(L[12]-L[10],300,2600),L[10],.24)
        for k in range(4): FX.add(whoosh(.5,300,2500,k%2),g(10,3)+k*.55,.2,(-1)**k*.6)
        FX.add(riser(L[12]-L[11],90,520),L[11],.24)
        for k in range(18): FX.add(snap(),L[12]+k*.055,.10)
        FX.add(paper(.35),L[12]+1.0,.5); schlag(L[12]+1.02,.6); bett(L[13],D,'wald'); FX.add(pop(500,900),g(13,4),.2); herz(L[14]+.3,3,1.0,.35)
        musik(0,2,'spannung'); musik(2,4,'warm') if len(L)<17 and NR0!='lang' else musik(2,3,'warm'); MU.add(pad([25,37,44],h-du,.3,700),du,.6); puls(L[5],h-.35,25,.24); MU.add(pad([26,38,41],L[7]-h+.2,.1,800),h,.55); puls(L[8],kr-.12,27,.17); musik(9,10,'still'); musik(10,12,'treiben'); musik(13,14,'still'); musik(14,15,'trauer')
    if NR=='02':
        FX.add(motor(L[1]-L[0]),L[0]+0,.17,-.4); FX.add(motor(2.2,1,.85),L[0]+1.6,.10,.6); bett(0,L[5],'wald'); fall(1); schlag(g(1,3),.6)
        FX.add(creak(.4,120),g(2,1),.3); FX.add(snap(),g(2,4)+.1,.4); FX.add(metal(.4,1900),g(2,4)+.12,.12); FX.add(whoosh(.6,200,1500),L[3],.18); herz(g(3,2),2,1.0,.3)
        FX.add(motor(L[5]-L[4],1,.8),L[4],.17); bett(L[5],L[6],'nacht',1.3); herz(L[5]+.4,3,.95,.35); bett(L[6],D,'wald')
        for k in range(4): FX.add(pop(420+k*70,900+k*90),g(6,2)+.12*k,.28)
        FX.add(pop(300,900),L[7]+.1,.3); FX.add(krach(.25),g(7,1)+.15,.10,-.5); FX.add(ruf(2600,1800,.3),g(7,2)+.1,.2,.5); FX.add(ruf(2900,2000,.25),g(7,2)+.5,.16,.5)
        FX.add(riser(1.2,200,500),g(8,5)-.2,.08)
        for k in range(5): FX.add(bubbles(.12,1,700,1300),L[9]+.05+k*.62,.35)
        bett(g(9,1),L[12],'fluss',.9); FX.add(pop(300,1000),L[10],.2); schritte(L[11]+.2,L[12],.45); 
        for k in range(5): FX.add(fluegel(),g(12,1)+k*.2,.35,.7-k*.25)
        schlag(g(12,2),1.0); FX.add(krach(.45),g(12,2)+.08,.10)
        musik(0,3,'spannung'); musik(3,4,'still'); musik(4,6,'spannung'); musik(6,7,'still'); musik(7,9,'warm'); musik(9,11,'hoffnung'); musik(11,12,'spannung'); musik(12,13,'treiben')
    if NR=='03':
        STILL=[5,6,7,8,9]
        for k in range(6): FX.add(fluegel(),g(0)+k*.17,.40*(1-k/9),.5)
        FX.add(slap(),g(0,2)+.5,.3); bett(0,L[6],'wald'); schlag(g(0,3),.7); fall(1); schritte(L[2]+.1,g(2,2),.5); bett(L[2],L[3],'fluss'); FX.add(whoosh(.4,200,1500),g(2,5)-.1,.2); FX.add(boom(1.2,48,5),g(2,5),.4)
        for k in range(6): FX.add(fluegel(),g(3,1)-.3+k*.22,.42,-.6+k*.24)
        schlag(g(3,2),.9); FX.add(krach(.4),g(3,2)+.1,.09); FX.add(boom(2.4,32,2),g(5,2),.35); bett(L[6],L[10],'wind',.45); herz(L[7]+.2,3,1.05,.36); herz(L[8]+.1,3,1.15,.45); FX.add(creak(.7,40),g(9,2),.08)
        FX.add(breath(False,1.4),L[11],.10); bett(L[11],D,'wald',.9); bett(L[12],L[13],'fluss'); schritte(L[12]+.2,L[13],.45)
        for k in range(3): FX.add(pop(500-k*80,800-k*90),g(13,3)+.2+k*.16,.25)
        musik(0,2,'spannung'); musik(2,3,'treiben'); musik(3,5,'spannung'); MU.add(pad([26,33],L[8]-L[5],1.5,500),L[5],.36); musik(9,11,'still'); musik(11,12,'trauer'); musik(12,13,'hoffnung'); musik(13,14,'trauer')
    if NR=='04':
        bett(0,L[2],'fluss'); FX.add(platsch(),g(0,1)+.1,.5,-.4); FX.add(platsch(),g(0,1)+.6,.32,-.7); FX.add(knurr(1.4),g(0,3),.3); schlag(g(0,3),.8); bett(L[1],D,'wald',.8)
        FX.add(ruf(900,1500,.18),L[1]+.2,.2,-.5); FX.add(ruf(1000,1600,.18),L[1]+.45,.2,-.5)
        for k in(0,.12): FX.add(slap(),g(1,2)+.35+k,.32)
        fall(2); FX.add(ruf(1500,900,.4),L[3]+.2,.10,.8); FX.add(krach(.6),g(3,3)+.15,.22,.2); FX.add(krach(.4),g(3,3)+.85,.13,.4); bett(L[3],L[6],'fluss'); FX.add(motor(1.8,1,1,70),L[4]+.3,.06,.3)
        for k in range(4): FX.add(ruf(800,1500,.14),g(5,0)+.1+k*.17,.2,-.4)
        FX.add(slap(),g(5,1)+.15,.2); FX.add(knurr(1.0),g(5,2),.3); FX.add(boom(1.8,34,2.6),g(5,3),.4)
        FX.add(pop(500,240,.2),g(6,1),.3); bett(g(6,2),L[7],'regen',1.3); bett(L[7],D,'fluss',1.1); FX.add(giessen(1.6),L[7]+.3,.13); FX.add(riser(1.6,900,1200),L[8],.03); bett(g(8,2),L[9],'nacht',1.3)
        for k in range(14): FX.add(snap(),g(8,3)+k*.07,.09)
        herz(L[9]+.1,3,1.0,.42); FX.add(platsch(),g(10,1)-.05,.5); FX.add(bubbles(1.4,14),g(10,1)+.1,.16); FX.add(knurr(1.6),g(10,3),.14); FX.add(boom(2.2,34,2),g(11,3),.45); schlag(L[12],.9); MU.add(pad([38,50,57,62,66],L[13]-L[12],.05,2200),L[12],.7)
        for k in range(9): FX.add(pop(700,1300,.05),g(13,2)+k/3,.10,(-1)**k*.4)
        musik(0,2,'spannung'); musik(2,3,'treiben'); musik(3,5,'hoffnung'); musik(5,8,'spannung'); musik(8,10,'trauer'); musik(10,12,'still'); musik(13,14,'spannung')
    if NR=='05':
        FX.add(whoosh(.45,300,3000),L[0]+.02,.25); FX.add(flt(slap(),'low',1600),L[0]+.5,.5); schlag(g(0,1),.7); FX.add(flt(slap(),'low',1600),g(0,1)+.02,.7); bett(0,L[2],'fluss'); bett(0,D,'wald',.7)
        schritte(L[1]+.1,g(1,4),.42); fall_=g(1,5); FX.add(wind(g(1,6)-fall_,300,2600),fall_,.24); FX.add(whoosh(.4,200,1500),L[2],.12); FX.add(metal(.8,240),g(2,4)+.05,.2); FX.add(metal(.6,330),g(2,5)+.05,.24); FX.add(giessen(.5),g(2,5)+.2,.09)
        herz(L[3]+.3,2,.9,.35); FX.add(boom(2,32,2),L[4],.45)
        for k in range(6): FX.add(schmatz(),L[4]+.5+k*.42,.20,(-1)**k*.4)
        schlag(L[5],.7)
        for k in range(6): FX.add(schmatz(.3),L[5]+.1+k*.4,.16,(-1)**k*.5)
        FX.add(giessen(1.3),g(6,4)-.1,.16); FX.add(ruf(700,420,.35),g(6,2),.12); schlag(g(7,2),.55); FX.add(metal(.7,300),g(7,2)+.03,.28); FX.add(breath(True,1.1),L[8]+.1,.22); FX.add(giessen(L[9]-g(8,1)-.2),g(8,2)-.2,.2); FX.add(riser(L[9]-g(8,1),120,700),g(8,1),.16)
        schlag(L[9],1.1); FX.add(metal(2.2,170),L[9]+.02,.32); herz(L[9]+.5,3,.5,.5)
        for k in range(6): FX.add(schmatz(.3),g(9,2)+.2+k*.3,.2,(-1)**k*.4)
        t=L[10]
        while t<g(10,2)<1e5: FX.add(pop(380,820,.06),t+.2,.22); FX.add(schmatz(.15),t,.12); t+=1/3
        t=g(10,2)
        while t<g(10,3): FX.add(pop(420,900,.05),t,.18,rng.uniform(-.5,.5)); t+=.085
        bett(L[11],g(11,1),'nacht',1.4); FX.add(creak(.8,50),g(11,2),.16); FX.add(breath(False,1.2),g(11,3)-.2,.14)
        m=g(12,1)
        for k in range(9): f=rng.uniform(110,150); t=T(.16); FX.add(norm(flt(np.sign(np.sin(2*np.pi*f*t)),'band',[250,900])*np.sin(np.pi*t/.16)),m+.05+k*.17,.10,.5)
        schlag(m,.7)
        musik(0,1,'spannung'); musik(1,3,'treiben'); musik(3,6,'spannung'); musik(6,7,'warm'); musik(7,9,'treiben'); MU.add(pad([26,38,41],L[10]-L[9]+.3,.05,900),L[9],.6); musik(10,11,'hoffnung'); musik(11,12,'still'); musik(12,13,'spannung')
    if NR=='06':
        STILL=[6,7,8]
        schlag(.02,.7); FX.add(breath(True,.6),.05,.2); bett(0,L[1],'wald',.6); FX.add(whoosh(.6,200,1800),g(0,1),.2); FX.add(boom(2,34,2),g(0,2),.5); bett(L[1],L[2],'fluss',1.2); FX.add(platsch(),L[1]+.3,.32)
        for k,m in enumerate((86,83,81,78,74)): FX.add(marim(m,1.2),L[1]+.5+k*.22,.08,(-1)**k*.5)
        for k in range(11): FX.add(snap(),g(2,2)+k*.045,.18)
        fall_=g(2,3); FX.add(wind(L[3]-fall_,300,2600),fall_,.24); FX.add(paper(.4),g(4,0)+.3,.2); FX.add(paper(.4),g(4,0)+.7,.2); FX.add(bubbles(.8,8),g(4,2)+.1,.1); FX.add(motor(L[5]-g(4,4),1,1,70),g(4,4),.17); bett(g(4,4),L[5],'fluss',1.2); FX.add(boom(1.6,40,4),L[5],.25); herz(g(5,4)+.1,3,.9,.4)
        n=g(6,2)
        for k in range(18): FX.add(flt(snap(),'low',1800),n+k*.05,.10,rng.uniform(-.6,.6))
        FX.add(boom(3,30,1.6),n,.45); bett(L[7],L[8],'wind',.35); bett(L[8],L[9],'wind',.4)
        for k,m in enumerate((62,66,69,74,78)): FX.add(marim(m,1.0),g(9,2)+.05+k*.13,.14)
        FX.add(creak(.7,130),g(9,2),.06); bett(L[10],D,'wald',1.2); schritte(L[10]+.2,L[11],.6,0); bett(L[12],D,'fluss',.5)
        musik(0,2,'spannung'); musik(2,4,'spannung'); musik(4,5,'hoffnung'); musik(5,6,'warm'); MU.add(pad([26,33],L[7]-L[6],.8,500),L[6],.4); musik(7,9,'trauer'); musik(9,13,'hoffnung'); MU.add(pad([26,38,50,57,62,66,69],3.2,.3,1900),D-3.0,.3)

if NR!='lang':
    folge(NR); still=[(L[i]-.1,L[i+1]-.1) for i in STILL]
else:   # Langfassung: jede Folge mit eigener Sicht auf L und g, Zeiten relativ zu ihrem ersten Satz (Bus.off)
    LL,GG,E,still=L,GR,D,[]; W=[re.match(r'@(\S+)',z)[1] for z in open(f'{H}/folgelang/plan.txt',encoding='utf-8') if z.strip()]
    musik0=musik
    def musik(i,j,art):
        if (F,i)!=(4,0) and L[j]-L[i]>.5: musik0(i,j,art)
    for F in range(1,7):
        MA={int(m[1]):(k,int(m[2] or 0)) for k,w in enumerate(W) if (m:=re.match(rf'{F}\.(\d+)(?:\+(\d))?$',w))}; n=max(MA)+1; l=min(v[0] for v in MA.values())-1; L=[]; GR=[]
        for i in range(max(n,15)):
            if i in MA: l,v=MA[i]; L.append(LL[l]); GR.append([GG[l][0]]+GG[l][1+v:])
            else: L.append(Weg(LL[l+1])); GR.append([1e6])
        E0=LL[max(v[0] for v in MA.values())+1]; Bus.off=A0=float(L[0]); L=[type(x)(x-A0) for x in L]+[E0-A0]; GR=[[x if x==1e6 else x-A0 for x in q] for q in GR]; D=E0-A0; STILL=[]; folge(f'0{F}')
        still+=[(LL[MA[i][0]]-.1,LL[MA[i][0]+1]-.1) for i in STILL if i in MA]
    Bus.off=0; L,GR,D,musik=LL,GG,E,musik0
    # neue Szenen n0-n7
    stempel=lambda t:(FX.add(slap(),t,.5),FX.add(boom(1.0,52,6),t,.4))
    nz_=lambda k:W.index(f'n{k}') if f'n{k}' in W else None
    if (z:=nz_(0)) is not None:
        musik(z,z+1,'spannung'); bett(L[z],L[z+1],'wald'); schritte(L[z]+.2,L[z+1],.45)
        for k in range(11): FX.add(pop(380+k*45,800+k*60,.06),L[z]+.35+k*.16,.16)
    if (z:=nz_(1)) is not None:
        musik(z,z+1,'warm'); FX.add(whoosh(.6,400,5000),L[z],.2)
        for k,m in enumerate((74,78,81,86)): FX.add(marim(m,1.1),g(z,1)+k*.11,.12)
    if (z:=nz_(2)) is not None:
        musik(z,z+1,'warm')
        for t in(g(z,2),g(z,2)+.3,g(z,3)): FX.add(paper(.3),t,.25)
    if (z:=nz_(3)) is not None:
        musik(z,z+1,'spannung'); FX.add(paper(.35),g(z,1),.3)
        for k in range(3): FX.add(flt(slap(),'low',2400),g(z,3)+k*.3,.32,(-1)**k*.3)
        for k,m in enumerate((74,81)): FX.add(marim(m,1.2),g(z,4)+.1+k*.14,.14)
    if (z:=nz_(4)) is not None: musik(z,z+1,'spannung'); FX.add(donner(),g(z,2)+.3,.16,.5); stempel(g(z,5)+.8); herz(L[z]+.5,2,1.0,.25)
    if (z:=nz_(5)) is not None: musik(z,z+1,'spannung'); FX.add(donner(),g(z,1)+.2,.30,.6); FX.add(riser(L[z+1]-g(z,3),90,360),g(z,3),.16); FX.add(donner(),g(z,4),.55); schlag(g(z,4),.7); bett(g(z,3),L[z+1],'regen',.9)
    if (z:=nz_(6)) is not None:
        FX.add(pop(300,900),g(z,0)+.4,.2); FX.add(pop(340,980),g(z,1)+.2,.2); FX.add(wind(max(.5,g(z,6)-g(z,3)),300,2200),g(z,3),.22); FX.add(whoosh(.7,250,2500,False),g(z,4),.25)
        for k in range(16): FX.add(snap(),g(z,6)+k*.07,.12,rng.uniform(-.6,.6))
        FX.add(boom(1.6,44,4),g(z,7),.35)
    if (z:=nz_(7)) is not None: bett(L[z],L[z+1],'wald',.9); FX.add(boom(1.8,38,3),g(z,3),.3); FX.add(whoosh(.5,300,2500),g(z,5)-.2,.15); stempel(g(z,7))
    # Musikluecken fuellen, die durch weggelassene Saetze entstehen
    n=int(.25*SR); leer=[i for i in range(len(W)) if np.sqrt((MU.l[int((L[i]+.3)*SR):int((L[i+1]-.2)*SR)]**2).mean())<.012]; print('ohne Musik:',[W[i] for i in leer])
    for i in leer: musik(i,i+1,{'1.3':'warm','1.12':'still'}.get(W[i],'still' if W[i][:4] in ('3.6','3.7','3.8','3.9') else 'spannung'))
if NR=='lang': SG['wort']['!?']=L[W.index('6.0')]+.35   # Zeit in Folge 06 absolut
leise=lambda t:any(a<=t<b for a,b in still)
for t in SG['panel']:
    if not leise(t): FX.add(paper(),t,.24); FX.add(slap(),t+.04,.24)
for w,t in SG['wort'].items():
    if not leise(t): FX.add(slap(),t,.22); FX.add(whoosh(.22),max(0,t-.14),.12)
hall(MU,2.0,.22); hall(FX,1.4,.16); mische(MU,FX,vo,bild,ziel,.48 if NR=='lang' else .42)
