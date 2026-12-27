# Ton Folge 3. G(i,j) = Anfang von Zeile i, Gruppe j. Fahrt und Fluss hell, ab dem Sprung alles dumpf. Genau eine Stille nach „ausging“
MUSIK=.62
def tief(a,b,g=1): d=b-a+.2; f(norm(flt(nz(d),'band',[45,260]))*hu(d,.08,.2),a,.26*g)
def bach(a,b,g=1): d=b-a+.2; t=T(d); f(norm(flt(nz(d),'band',[350,2600])*(1+.35*np.sin(2*np.pi*1.3*t)+.25*np.sin(2*np.pi*3.7*t+1)))*hu(d,.25,.25),a,.075*g,.3); f(bubbles(d,int(9*d),420,1100),a,.05*g,-.3)
def ufer(a,b,g=1): d=b-a+.2; t=T(d); f(norm(flt(nz(d),'band',[300,1700])*(1+.7*np.sin(2*np.pi*.55*t)))*hu(d,.2,.25),a,.08*g); [f(pluck(m,.18,.9),a+x,.03,p) for x,m,p in((.35,98,.6),(.47,101,.6),(1.5,96,-.5))if x<b-a]
def strasse(a,b,g=1): d=b-a+.2; f(norm(flt(nz(d),'band',[60,420]))*hu(d,.15,.3),a,.20*g); f(norm(flt(nz(d),'band',[900,2600]))*hu(d,.15,.3),a,.03*g)
def platsch(t,g=.4): f(norm(flt(nz(.8),'band',[300,6000])*np.exp(-T(.8)*6)),t,g); f(bubbles(.7,26,380,1700),t+.06,.2*g/.4)
def tropf(t,g=.16): f(tropfen(),t,g,r()); f(tropfen(),t+.13,g*.35,r())
def regler(a,b,g=.16,s=1.35,n=16):
    x=a
    while x<b-.4: f(flt(breath(True,.5),'band',[300,1800]),x,g); f(bubbles(.6,n,260,1150),x+.5,g*.85,r(-.4,.4)); x+=s
def schlag(t,g=.2): f(paper(),t,g*.9); f(slap(),t+.04,g)
def klack(t,g=.5): f(snap(),t,g*.7); f(flt(slap(),'low',2400),t+.01,g); f(boom(1.2,52,2.6),t,g*.8)
def ENDW(s): return [b for a,x,b,c in UT if x==s][0]
FL=G(4,6)+.42; BE=G(5,0)+.40; ST=[G(5,2)+q for q in(.08,.42,.76)]; TA=G(2,2)-.04; AUS=ENDW('AUSGING.')
STILLE=[(AUS+.02,G(7,5)-.05)]
szenen([(0,ufer),(L[1],strasse,.35),(G(1,3),strasse,1.2),(G(1,5),strasse,.6),(L[2],ufer,1.3),(TA,ufer),(G(2,4),tief,1.1),(L[7],tief,.8),(L[8],tief),(L[9],ufer),(L[10],tief,1.1)])
# 1 Trage schlaegt auf, leer
f(boom(1.8,36,2.2),0,.40); f(whoosh(.4,200,1500,True),G(0,1)-.08,.22); f(flt(slap(),'low',1500),G(0,1)+.12,.46); f(creak(.35,90),G(0,1)+.18,.12); f(boom(1.8,34,2.2),G(0,1)+.12,.55); f(whoosh(.7,900,200,False),G(0,2)-.05,.14); f(boom(1.8,30,2.0),G(0,2)+.1,.34)
# 2 Gust, Fahrt, Hoehle, Zettel
schlag(L[1]-.03,.18); f(breath(True,.5),L[1]+.2,.12); f(slap(),G(1,1),.24); schlag(G(1,3)-.03,.16); f(whoosh(1.1,90,520,True),G(1,3)+.05,.20); [f(whoosh(.45,200,900,False),G(1,3)+.6+i*.95,.07,(-.5,.5)[i%2]) for i in range(6)]; schlag(G(1,5)-.03,.14); f(boom(2.0,32,1.9),G(1,6),.26); schlag(G(1,8)-.03,.2); f(snap(),G(1,8)+.14,.2)
# 3 Kanu, Stiefel, Sprung, Schwarz
schlag(L[2]-.03,.15); [platsch(L[2]+x,.09) for x in(.35,1.1)]; f(creak(.4,70),L[2]+.6,.09); schlag(G(2,1)-.03,.14); [(f(flt(slap(),'low',900),G(2,1)+.12+i*.507,.24,(-.25,.25)[i%2]),f(flt(paper(),'band',[500,3000]),G(2,1)+.14+i*.507,.08)) for i in range(3)]; schlag(TA,.12); platsch(TA+.72,.46); f(boom(2.6,31,1.7),G(2,4)-.04,.62); f(whoosh(.8,1400,120,False),G(2,4)-.1,.20)
# 4 Hand im Trueben
regler(L[3]+.02,L[4]-.1,.17,1.5); f(flt(paper(),'low',1200),L[3]+.35,.12); herz(L[3]+.1,L[4],.85,.24)
# 5 Mitte, rechts, links, Flasche
schlag(L[4]-.03,.13)
for i,p in((1,0),(2,.6),(3,-.6)): f(paper(),G(4,i)-.04,.2,p); f(flt(slap(),'low',1800),G(4,i),.24,p)
f(whoosh(.7,150,1100,False),G(4,4)-.06,.18); regler(G(4,4)+.1,FL-.2,.12,1.2); klack(FL,.62)
# 6 Beutel, Steine
klack(BE,.50); [(klack(q,.40+.08*i),f(stein(.5),q,.30)) for i,q in enumerate(ST)]; f(whoosh(.5,200,1000,True),G(5,1)-.05,.14)
# 7 weiter, zurueck, Gewicht
schlag(L[6]-.03,.12); regler(L[6]+.05,G(6,3)-.1,.12,1.4); f(whoosh(.45,1100,200,False),G(6,3)-.05,.22); f(heart(),G(6,3)+.4,.30); schlag(G(6,5)-.04,.16); [f(stein(.5),G(6,5)+.32+i*.20,.30) for i in range(3)]; f(boom(1.6,38,2.2),G(6,5)+.72,.30); f(bubbles(.8,14,260,900),G(6,5)+.5,.14)
# 8 Fischer verliert die Steine, dann die Linie
regler(L[7]+.05,G(7,2),.11,1.1,9); [f(flt(stein(.7),'low',1500),G(7,2)+x+1.05*.62,.26,p) for x,p in((.10,-.3),(.42,0),(.74,.3))if G(7,2)+x+.65<AUS]; f(breath(False,.7),G(7,3)+.1,.12); f(heart(),G(7,4)-.2,.28)
f(boom(2.4,33,1.8),G(7,5)-.03,.50); [f(pluck(m,.35,.9),G(7,5)+.10+i*.16,.10,-.2+.2*i) for i,m in enumerate((62,65,69))]; f(whoosh(1.4,160,900,False),G(7,5)+.4,.14)
# 9 Uhr, umkehren
schlag(L[8]-.03,.15); zaehl(L[8]+.05,9,.075); alarm(G(8,1)+.38); alarm(G(8,1)+.68); f(boom(1.6,38,2.4),G(8,1)+.38,.40); schlag(G(8,2)-.04,.14); f(whoosh(.6,900,180,False),G(8,2)+.2,.22); regler(G(8,2)+.25,L[9]-.1,.16,.95,20)
# 10 am Becken
schlag(L[9]-.03,.14); [platsch(L[9]+x,.07) for x in(.4,1.3)]; f(breath(False,.7),L[9]+.35,.10)
# 11 zurueck ins Loch, Augen
f(whoosh(.8,140,1600,True),L[10]-.02,.32); f(boom(2.6,30,1.6),L[10]+.55,.42); [f(whoosh(.3,300,1200,False),L[10]+.62+i*.15,.12,(-.5,.5,0)[i]) for i in range(3)]; tropf(G(10,1)-.05,.30); f(boom(2.4,31,1.7),G(10,1)+.10,.46); f(heart(),G(10,1)+.4,.32); f(heart(),G(10,1)+1.25,.24)
# Musik
folgeM(0,L[1],MOLL[:1],.44); folgeM(L[1],G(1,3),HELL[:1],.34,1600); folgeM(G(1,3),L[2],HELL[:3],.36,1600); puls(G(1,3),TA,26,.17,.32); folgeM(L[2],TA,HELL[1:3],.32,1500); M(G(2,4),L[4],ENG[0],.42)
folgeM(L[4],L[6],ENG,.40); puls(L[4],FL-.2,26,.17,.30); folgeM(L[6],L[7],[MOLL[1],MOLL[3]],.36); folgeM(L[7],AUS,[MOLL[2],MOLL[0]],.34)
folgeM(G(7,5),L[8],[HELL[0],MOLL[3]],.42,1300); motiv(G(7,6),.13,(62,65,69),.45); folgeM(L[8],L[9],ENG[:2],.42); puls(L[8],L[9],26,.18,.26); folgeM(L[9],L[10],HELL[:1],.30,1400); M(L[10],D,ENG[0]+[56],.40,900,.3); motiv(G(10,1)+1.0,.11,(62,65,69),.4)
