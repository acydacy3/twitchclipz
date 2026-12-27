# Ton Folge 4. G(i,j) = Anfang von Zeile i, Gruppe j. Kaltes Meer gegen den warmen Raum der Leitstelle. Genau eine Stille, nach dem Funkspruch
MUSIK=.58
W77=next(k for k,u in enumerate(UT) if abs(u[0]-G(7,7))<.01); AUS=UT[W77][2]-.45; STILLE=[(AUS+.12,L[8]-.03)]; LSa=G(6,1)+.35
def see(a,b,g=1): d=b-a+.2; t=T(d); f(norm(flt(nz(d),'band',[120,1500])*(1+.5*np.sin(2*np.pi*.33*t+1)+.3*np.sin(2*np.pi*.9*t)))*hu(d,.15,.2),a,.105*g)
def ufer(a,b,g=1): see(a,b,g); [f(norm(flt(nz(.9),'band',[300,5000])*np.sin(np.pi*T(.9)/.9)**2),a+x,.07*g,r()) for x in np.arange(.2,max(.3,b-a-.4),1.7)]
def wrack(a,b,g=1): see(a,b,g); f(flt(creak(1.3,26),'low',620),a+.25,.16*g,r(-.4,.4))
def buero(a,b,g=1): d=b-a+.1; t=T(d); f(norm(np.sin(2*np.pi*50*t)+.35*np.sin(2*np.pi*100*t)+.6*flt(nz(d),'low',500))*hu(d,.08,.08),a,.045*g); [f(sq(96,.03,.5,60),a+x,.010,-.5) for x in np.arange(.5,d-.2,1.3)]
def saal(a,b,g=1): d=b-a+.1; f(norm(flt(nz(d),'low',240))*hu(d,.1,.1),a,.05*g)
def bootm(a,b,g=1): see(a,b,g); f(motor(b-a+.2,58),a,.10*g,.3)
def leitung(a,b,g=.045): d=max(.2,b-a); f(flt(nz(d),'band',[900,3000])*hu(d,.03,.05)*.25,a,g)
def technik(a): f(sq(84,.05,.5,30),a,.035); f(whoosh(.3,500,3000,True),a-.05,.08); f(sq(91,.05,.5,30),a+.08,.03)
def frei(t): f(norm(np.sin(2*np.pi*425*T(.5)))*hu(.5,.02,.03),t,.045)
def griff(t): f(flt(slap(),'low',2400),t,.20); f(snap(),t+.03,.13)
szenen([(0,ufer),(L[1],buero),(L[2],wrack),(G(2,3),buero),(G(2,4),wrack),(G(2,6),see),(L[3],saal),(G(3,2),ufer),(L[4],bootm),(G(4,2),wrack),(L[5],buero),(G(5,2),ufer),(G(5,4),wrack,.8),(L[6],see,.8),(LSa,still),(L[7],buero),(G(7,4),still),(G(7,6),buero,.6),(L[8],ufer,.9),(L[9],saal),(G(9,3),wrack),(L[10],see)])
# 1 Fels
f(boom(2.6,31,2),0,.55); f(riser(.8,60,120),.05,.10); f(boom(2.0,29,2),G(0,1),.42); anzeige(G(0,1)+.1); f(whoosh(.5,150,1200,True),G(0,1)-.1,.12)
# 2 Leitstelle
f(whoosh(.35,300,2400,True),L[1]-.12,.12); anzeige(L[1]+.1); [f(sq(88,.05,.5,30),G(1,2)+x,.03) for x in(.25,.85)]
d=G(1,5)-G(1,3); griff(G(1,3)+d*.55); f(snap(),G(1,3)+d*.74,.10); frei(G(1,3)+d*.80); f(snap(),G(1,5),.10); leitung(G(1,5),L[2]-.05)
# 3 Schiff auf der Seite, seine Angabe
f(boom(2.8,28,1.6),L[2],.60); f(flt(metal(1.8,96),'low',1800),L[2]+.2,.12,.3); anzeige(L[2]+.15); leitung(G(2,3),G(2,6)-.05); f(boom(2.0,32,2),G(2,4),.30); f(whoosh(.4,200,1600,False),G(2,6)-.05,.11); fehl(G(2,7))
# 4 Gericht, Felsen
f(paper(),L[3]+.25,.20); f(paper(),L[3]+.6,.14); f(whoosh(.5,150,1800,True),G(3,2)-.2,.15); f(boom(2.4,30,1.8),G(3,2),.50); f(boom(1.8,34,2.4),G(3,3),.35); fehl(G(3,3)+.05)
# 5 Scheinwerfer
f(sq(60,.05,.5,20),L[4]+.1,.05); f(flt(slap(),'low',2600),L[4]+.12,.16); f(riser(max(.6,G(4,3)-G(4,2)),70,150),G(4,2),.14); f(boom(2.2,31,1.8),G(4,3),.48); alarm(G(4,3)+.15)
# 6 Zweiter Anruf
d=G(5,2)-L[5]; griff(L[5]+d*.45); frei(L[5]+d*.62); anzeige(L[5]+.1); f(whoosh(.8,150,2200,True),G(5,3)-.35,.16); f(marim(69,.8),G(5,3)+.4,.08); f(boom(1.8,32,2),G(5,4),.28)
# 7 Zahl
f(paper(),L[6]+.1,.08); technik(LSa); zaehl(G(6,3)-.05,12,.07); f(riser(.9,65,140),G(6,3)-.1,.13); f(boom(2.2,30,1.8),G(6,3)+.8,.45)
# 8 Funkspruch
griff(L[7]+.05); anzeige(L[7]+.15); f(boom(2.0,30,2),G(7,1),.32); leitung(G(7,3),G(7,4)-.05); f(whoosh(.5,200,2400,True),G(7,4)-.1,.12); [f(marim(m,1.0),G(7,4)+.1+i*.22,.07) for i,m in enumerate((57,62,69,74))]
f(riser(max(.4,G(7,7)-G(7,6)),60,150),G(7,6),.20); leitung(G(7,6),AUS,.06); f(boom(2.6,28,1.5),G(7,7),.85); f(flt(slap(),'low',1500),G(7,7),.25)
# 9 Er bleibt stehen
f(boom(2.6,27,1.6),L[8],.42)
# 10 Urteil
f(flt(slap(),'low',1600),G(9,1)+.27,.42); f(paper(),G(9,2)+.05,.16); f(boom(2.4,29,1.7),G(9,2)+.02,.60); f(boom(2.0,31,2),G(9,3),.35); f(flt(metal(1.6,90),'low',1500),G(9,3)+.4,.10,-.4)
# 11 Leiter
f(boom(2.0,33,2),L[10],.35); [f(flt(slap(),'low',900+120*(i%3)),G(10,1)+.05+i*.42,.15,(-.3,.3)[i%2]) for i in range(int((D-G(10,1)-.3)/.42))]; f(creak(.5,60),G(10,1)+.3,.10,.3); f(creak(.5,54),G(10,1)+1.3,.09,-.3); atem(G(10,1)+.2,D-.4,.07,1.1)
# Musik
folgeM(0,L[1],ENG[:1],.55); folgeM(L[1],L[2],[MOLL[0],MOLL[2]],.42); puls(G(1,3),L[2],26,.28,.16); folgeM(L[2],L[3],[MOLL[1],MOLL[3]],.44); folgeM(L[3],L[4],ENG[:2],.50); folgeM(L[4],L[5],MOLL[:2],.44); puls(G(4,2),G(4,3),25,.23,.24)
folgeM(L[5],L[6],[MOLL[2],HELL[2]],.40,1200); folgeM(L[6],L[7],ENG,.50); puls(LSa,L[7],25,.23,.26); folgeM(L[7],G(7,6),[MOLL[0],MOLL[3]],.44); puls(L[7],G(7,4),26,.25,.22); puls(G(7,4),G(7,6),26,.23,.30); M(G(7,6),AUS,ENG[0],.62,700,.15)
M(L[8],L[9],[25,37],.40,420,.3); folgeM(L[9],L[10],[MOLL[0],MOLL[2],MOLL[3]],.44); motiv(G(9,3)+.2,.10); folgeM(L[10],D,[HELL[1],HELL[3]],.52,1500); motiv(L[10]+.3,.14,(62,66,69,74),.5)
