"""Ton Koepcke. python3 klang.py b|c|d|e|f bild.mp4 ziel.mp4  Gleiche Ereignisse, je Stil andere Musik und Akzente."""
import os,sys; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../../studio/stile'))
from tonlib import *
W=os.path.dirname(os.path.abspath(__file__)); v,bild,ziel=sys.argv[1:]; MU,FX=Bus(),Bus(); I=12.9
def sturm(d,lo,hi): t=T(d); return norm(flt(nz(d),'band',[lo,hi])*(1+.45*np.sin(2*np.pi*.7*t)+.3*np.sin(2*np.pi*2.3*t+1))*np.clip(t*8,0,1)*np.clip((d-t)*6,0,1))
def donner(): t=T(2.6); return norm(flt(nz(2.6),'low',900)*np.exp(-t*1.8)*(1+.6*np.sin(2*np.pi*7*t))+1.2*flt(nz(2.6),'band',[1500,9000])*np.exp(-t*22))
def vogel(f,d=.35): t=T(d); return norm(np.sin(2*np.pi*np.cumsum(f*(1+.18*np.sin(2*np.pi*9*t)))/SR)*np.sin(np.pi*t/d)**2)
# Fall: Wind schwillt an, setzt kurz aus, bevor es kracht
if v!='d': FX.add(sturm(7.1,300,2400),0,.30); FX.add(sturm(1.75,120,900),7.15,.34); FX.add(sturm(3.8,400,4200)*np.linspace(.35,1,int(3.8*SR)),8.9,.42)
else: 
    for a,b,g in((0,7.1,.07),(8.9,12.7,.10)): x=nb(b-a,9,0); FX.add(flt(x,'low',3500)*np.linspace(.5,1,len(x)),a,g)
for k,t0 in enumerate((.1,1.4,3.0,9.6,10.6,11.5)): FX.add(whoosh(.6,250,3000,k%2==0),t0,.20,(-1)**k*.5)
FX.add(whoosh(.35),3.72,.3)
if v!='d': FX.add(snap(),3.26,.5); FX.add(metal(.5,900),3.27,.12)
else: FX.add(sq(90,.05,.5,30),3.25,.16); FX.add(sq(95,.08,.5,25),3.31,.16)
FX.add(whoosh(.5,200,6000),6.02,.45); FX.add(boom(1.6,40,4),6.12,.45)
FX.add(donner() if v!='d' else nb(1.4,14,3),7.4,.62 if v!='d' else .34); FX.add(boom(1.8,38,3),7.42,.6); FX.add(metal(1.4,120),7.9,.30); FX.add(creak(1.0,60),7.86,.28)
for t0,g in((8.95,.22),(9.7,.30),(10.3,.34),(10.85,.40),(11.35,.46),(11.8,.52),(12.2,.58)): FX.add(heart(),t0,g)
FX.add(riser(2.2,90,420),10.45,.20)
FX.add(boom(2.4,34,2.4),I,1.1); FX.add(slap(),I,.6)
for i in range(16): FX.add(paper(.25),I+.02+i*.045,.34*(1-i/18),(-1)**i*.6)
for i in range(6): FX.add(snap(),I+.05+i*.09,.35,(-1)**i*.4)
for i in range(5): FX.add(paper(.3),13.55+i*.16,.05,(-1)**i*.5)
if v=='d':
    for k,t0 in enumerate((14.2,14.9,15.5,16.4)): FX.add(sq(91+k%3*2,.09,.5,18),t0,.05); FX.add(sq(95+k%2*3,.08,.5,18),t0+.1,.05)
else:
    for k,(t0,f) in enumerate(((14.15,2300),(14.6,2900),(15.1,2500),(15.55,3200),(16.3,2600),(16.75,3000))): FX.add(vogel(f),t0,.07,(-1)**k*.7)
    FX.add(sturm(3.0,3500,9000),14.1,.025)
# Musik: tief, ernst, Loch vor dem Aufprall, danach ein einziger warmer Klang
if v=='b':
    for k,(m,t0) in enumerate((([38,45,50],0),([36,43,51],2.6),([34,41,50],5.2),([33,40,49],8.9))): MU.add(pad(m,2.9 if k<3 else 3.6,.5,900),t0,.55)
    for k in range(34):
        if k*.36<12.4 and not 7.1<k*.36<8.9: MU.add(bass(26 if k%4 else 33,.3),k*.36,.24)
if v=='c':
    for k in range(27):
        t0=k*.46
        if t0<12.3 and not 7.2<t0<8.8: MU.add(boom(.5,52,9),t0,.42); MU.add(brush(),t0+.23,.22); MU.add(bass([26,26,29,25][k//2%4],.4),t0,.38)
    for m,t0 in(([50,53,57],2.35),([49,53,56],5.2),([50,53,58],8.95)): MU.add(brass(m,.4),t0,.22)
if v=='d':
    for k in range(35):
        t0=k*.355
        if t0>12.4 or 7.2<t0<8.8: continue
        MU.add(tri([26,29,25,28][(k//4)%4],.34,4),t0,.42); MU.add(sq([50,53,57,53,49,53,56,53][k%8],.28,.125,9),t0+.177,.05,.35 if k%2 else -.35)
        if k%2: MU.add(nb(.05,3,70),t0,.05)
    for a,b,n in((0,1.9,24),(2.52,4.7,36),(5.28,6.5,20),(7.2,8.4,22),(8.94,9.9,14),(10.34,11.9,28),(14.12,16.3,32)):
        for k in range(n): FX.add(sq(74+k%2,.022,.5,40),a+(b-a)*k/n,.05)
    for k in range(18): FX.add(sq(88-k*1.5,.08,.25,14),10.4+k*.13,.05)
if v in'ef':
    for m,d,t0 in(([26,38,45],7.2,0),([25,37,44],1.8,7.2),([26,38,46],3.6,8.9)): MU.add(pad(m,d,.6,700),t0,.62)
    for k in range(48):
        t0=k*.26
        if t0<12.4 and not 7.1<t0<8.9: MU.add(bass(38 if k%8 in(0,3,6) else 26,.2),t0,.16)
if v=='f':
    for t0 in(0,2.35,3.2,3.8,5.2,7.15,7.8,8.9,10.25,14.1,15.2): FX.add(paper(),t0,.24); FX.add(slap(),t0+.04,.24)
if v=='e':
    for t0 in(2.4,8.95,14.15): FX.add(sq(81,.07,.5,25),t0,.06); FX.add(sq(88,.09,.5,20),t0+.07,.06)
if v=='d':
    for k,m in enumerate((62,66,69,74)): FX.add(sq(m,.4,.25,6),15.78+k*.09,.11)
    for m in(38,57,62): MU.add(tri(m,2.2,1),14.9,.16)
else: MU.add(pad([38,50,57,62,66],2.9,.9,1600),14.2,.5); FX.add(marim(74,1.2),15.85,.14); FX.add(marim(81,1.2),15.97,.10)
FX.add(whoosh(.55,200,5000),16.65,.35)
hall(MU,2.0,.22); hall(FX,1.4,.16)
mische(MU,FX,os.environ.get('STIMME',W+'/vo/vo.wav'),bild,ziel,{'b':.36,'c':.34,'d':.30,'e':.38,'f':.38}[v])
