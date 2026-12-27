# Ton Folge 2. G(i,j) = Anfang von Zeile i, Gruppe j. Draussen Ufer, unter Wasser dumpf, in der Kammer Bach. Genau eine Stille vor „lebt“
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
KL=G(0,1)+.42; LEBT=G(4,1)
ZE=[b for a,x,b,c in UT if x=='DIE SUCHE AB.'][0]
STILLE=[(ZE,LEBT-.03)]                                                     # Musik und Geraeusche weg, nur die Stimme steht da
szenen([(0,tief),(L[1],ufer),(G(1,2),tief),(G(1,4),ufer),(G(1,6),tief),(L[2],ufer),(G(2,3),tief),(L[3],ufer,1.2),(L[4],bach,.35),(L[5],bach,.9),(L[7],strasse),(G(7,1),bach,.7),(L[8],ufer),(L[9],strasse,.7),(L[10],bach,1.0)])
# 1 Kegel, Fund, leer
f(boom(2.0,34,2.2),0,.42); f(whoosh(.7,150,1300,False),.05,.26); regler(.1,L[1]-.2,.12,1.5); klack(KL,.62); f(whoosh(.8,1200,160,False),G(0,2)-.1,.18); f(boom(1.8,30,2.0),G(0,2)+.1,.34)
# 2 Spruenge, Suche, Zettel, Rueckblick
schlag(L[1]-.03,.15); [platsch(L[1]+.58+q,.34) for q in(0,.44,.90)]; schlag(G(1,2)-.03); regler(G(1,2)+.05,G(1,4),.14,1.0); schlag(G(1,4)-.03,.2); f(snap(),G(1,4)+.10,.18); schlag(G(1,6)-.03); f(whoosh(.7,200,1700,True),G(1,6)+.1,.2,.5); f(whoosh(.8,160,1200,False),G(1,6)+.85,.18); f(bubbles(1.0,12,300,1000),G(1,7)+.05,.18)
# 3 Kopf aus dem Wasser, daneben nichts
schlag(L[2]-.03); platsch(L[2]+.10,.30); f(breath(True,.5),L[2]+.35,.18); schlag(G(2,3)-.03,.16); regler(G(2,3)+.05,L[3]-.2,.12,1.2); f(boom(1.8,32,2.0),G(2,4)+.05,.32)
# 4 Blaetter, Kisten
schlag(L[3]-.03,.16); [f(paper(),L[3]+.12+i*.15,.22,-.4+.12*i) for i in range(7)]; schlag(G(3,2)-.03,.14)
for q in(.10,.38,.66): f(flt(slap(),'low',1500),G(3,2)+q+.10,.42); f(snap(),G(3,2)+q+.13,.16); f(boom(.9,60,3),G(3,2)+q+.11,.26)
# 5 Tropfen, Stille, Augen
f(boom(2.6,31,1.7),LEBT-.02,.55); f(heart(),LEBT+.25,.34)
# 6 Kammer
[tropf(L[5]+x,.12) for x in(.5,1.4,2.3,3.4,4.6)]; f(boom(2.4,31,1.6),G(5,2)-.1,.28); f(breath(True,.7),G(5,3),.12); f(boom(2.4,28,1.6),G(5,4)+.1,.34); f(flt(paper(),'low',2200),G(5,5)-.05,.12); herz(G(5,4)+.2,L[6]-.2,1.0,.22)
# 7 Haende, Wasser, Gebet
f(flt(slap(),'low',1100),L[6]+.35,.14); platsch(G(6,2)+.12,.22); [tropf(G(6,2)+x,.13) for x in(.4,.65,.95,1.2)]; f(flt(slap(),'low',900),G(6,4)+.42,.18); f(breath(False,.8),G(6,4)+.5,.10)
# 8 Wagen faehrt ab, acht Felder
schlag(L[7]-.03,.16); f(whoosh(1.6,90,520,True),L[7]+.55,.26,.5); schlag(G(7,1)-.03,.12); zaehl(G(7,2),8,.105); tropf(G(7,1)+.3,.13)
# 9 Lampen, Telefon, Helme
schlag(L[8]-.03,.15); [f(flt(slap(),'low',700),L[8]+.1+i*.34,.13,(-.3,.3)[i%2]) for i in range(5)]; schlag(G(8,2)-.03,.16)
for q in(.10,.95):
    for h,g in((880,.075),(1108,.05)): f(sq(h,.34,.3,3)*(.5+.5*np.sign(np.sin(2*np.pi*22*T(.34)))),G(8,2)+q,g)
schlag(G(8,4)-.03,.15); [(f(flt(slap(),'low',1800),G(8,4)+q,.34),f(boom(1.0,56,3),G(8,4)+q,.28)) for q in(.21,.63)]
# 10 Dach, Trage
schlag(L[9]-.03,.15); [(f(flt(slap(),'low',1300),L[9]+q,.36),f(snap(),L[9]+q+.22,.14)) for q in(.20,.50)]; schlag(G(9,1)-.03,.16); f(boom(2.0,34,2.0),G(9,1)+.18,.50); f(creak(.35,90),G(9,1)+.20,.10); f(whoosh(1.0,90,480,True),G(9,1)+.7,.16)
# 11 er trinkt
platsch(L[10]+.05,.20); [tropf(L[10]+x,.14) for x in(.5,.8,1.15,1.6,2.1)]; f(flt(pop(240,150,.12),'low',900),G(10,1)+.55,.22); f(flt(pop(230,140,.12),'low',900),G(10,1)+.98,.18); f(breath(False,.8),G(10,1)+1.3,.14); f(boom(2.6,31,1.5),G(10,1),.30)
# Musik
folgeM(0,L[1],ENG[:1],.48); folgeM(L[1],G(1,2),HELL[:1],.32,1500); folgeM(G(1,2),L[2],MOLL,.42); folgeM(L[2],G(2,3),HELL[:2],.30,1500); folgeM(G(2,3),L[4],[MOLL[1],MOLL[3]],.42); puls(L[1],L[4]-.1,26,.12,.42)
M(LEBT,L[5],[26,38],.36,520,.2); folgeM(L[5],L[7],[MOLL[0],MOLL[2]],.34); motiv(G(5,4)+.2,.08,(57,60,56,53),.7); motiv(G(6,4)+.3,.10,(62,65,69),.5)
folgeM(L[7],L[8],MOLL[1:3],.36); folgeM(L[8],L[9],HELL[:2],.34,1500); puls(L[8],L[10]-.1,26,.15,.34); folgeM(L[9],L[10],MOLL[2:4],.40); M(L[10],D,ENG[0]+[56],.38,900,.3); motiv(G(10,1)+.9,.11,(62,65,69),.4)
