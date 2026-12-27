# Ton Folge 5. G(i,j) = Anfang von Zeile i, Gruppe j (Zeile 5 des Skripts ist geteilt). Kaltes Wasser und Stahl gegen den warmen Klang der Kirche. Genau eine Stille: die Welle kommt nicht
MUSIK=.58
W53=next(k for k,u in enumerate(UT) if abs(u[0]-G(5,3))<.01); AUS=UT[W53][2]-.45; STILLE=[(AUS+.08,L[6]-.03)]
def see(a,b,g=1): d=b-a+.2; t=T(d); f(norm(flt(nz(d),'band',[120,1500])*(1+.5*np.sin(2*np.pi*.33*t+1)+.3*np.sin(2*np.pi*.9*t)))*hu(d,.15,.2),a,.105*g)
def wrack(a,b,g=1): see(a,b,g); f(flt(creak(1.3,26),'low',620),a+.25,.16*g,r(-.4,.4))
def hafen(a,b,g=1): see(a,b,.7*g); [f(bubbles(.3,3,500,1100),a+x,.06,r()) for x in(.2,.7,1.1)if x<b-a]; f(creak(.6,46),a+.25,.05,.4)
def bootm(a,b,g=1): see(a,b,g); f(motor(b-a+.2,58),a,.13*g,.2)
def leiter(a,b,g=1): see(a,b,.6*g); [f(flt(slap(),'low',900+120*(i%3)),a+.05+i*.42,.16*g,(-.3,.3)[i%2]) for i in range(int(max(1,(b-a-.1)/.42)))]; f(creak(.5,60),a+.3,.09*g,.3); atem(a+.1,b-.1,.07*g,1.1)
def innen(a,b,g=1): d=b-a+.1; f(rumpeln(d),a,.16*g); f(flt(creak(d,30),'low',1100),a,.22*g,-.3)
def schacht(a,b,g=1): d=b-a+.1; f(norm(flt(nz(d),'low',300))*hu(d,.1,.1),a,.07*g); [f(flt(creak(.45,64+6*(i%3)),'low',1500),a+.1+i*.8,.12*g,(-.3,.3)[i%2]) for i in range(int(max(1,(b-a)/.8)))]; [f(tropfen(),a+x,.05*g,r()) for x in np.arange(.3,d-.2,.7)]
def kirche(a,b,g=1): d=b-a+.1; f(norm(flt(nz(d),'low',420))*hu(d,.1,.2),a,.045*g); [f(schritt(),a+x,.05*g,r()) for x in np.arange(.25,d-.2,.55)]
def technik(a): f(sq(84,.05,.5,30),a,.035); f(whoosh(.3,500,3000,True),a-.05,.08); f(sq(91,.05,.5,30),a+.08,.03)
def glocke(t,g=.10,m=57): x=T(3.2); q=mid(m); f(norm(sum(np.sin(2*np.pi*q*k*x)*np.exp(-x*z)*w for k,z,w in((.5,.9,.6),(1,1.2,1),(1.2,1.8,.6),(1.5,2.2,.4),(2,2.6,.5),(2.7,4,.25)))),t,g)
szenen([(0,wrack),(G(0,1),leiter),(L[1],hafen),(G(1,3),wrack),(L[2],bootm),(G(2,2),hafen),(G(2,4),bootm),(L[3],see),(G(3,3),leiter),(L[4],wrack,1.3),(G(4,1),innen),(L[5],see,1.2),(L[6],see,.35),(G(6,1),wrack,.7),(L[7],still),(G(7,2),schacht),(L[8],see,.4),(G(8,3),kirche),(G(8,6),hafen,.7),(L[9],see,.7),(G(9,2),leiter,.7)])
# 1 hinunter, hinauf
f(boom(2.4,32,2),0,.55); f(riser(.8,60,125),.05,.11); f(boom(2.0,30,2),G(0,1),.42); f(whoosh(.4,200,2200,True),G(0,1)-.12,.14)
# 2 Hafen, Schiff
f(whoosh(.4,250,1800,False),L[1]-.05,.10); anzeige(L[1]+.12); f(boom(2.8,28,1.6),G(1,3),.52); f(flt(metal(1.8,92),'low',1700),G(1,3)+.2,.12,.3); fehl(G(1,6)); f(flt(slap(),'low',900),G(1,6),.22)
# 3 Boote
geher(G(2,2)+.05,G(2,4)-.35,.34,.13); f(flt(slap(),'low',1100),G(2,4)-.22,.24); f(boom(1.8,34,2.2),G(2,4),.28)
# 4 Leiter
f(sq(60,.05,.5,20),L[3]+.08,.05); f(flt(slap(),'low',2600),L[3]+.1,.14); f(whoosh(.35,300,2600,True),G(3,3)-.12,.13); f(whoosh(.5,180,1500,True),G(3,5)-.1,.12); f(boom(1.8,33,2.2),G(3,5),.28)
# 5 Kippen
f(boom(3.0,27,1.3),L[4],.80); f(flt(creak(max(.6,G(4,1)-L[4]),24),'low',900),L[4]+.05,.32); f(metal(2.0,84),G(4,1),.24); [f(flt(slap(),'low',1500-150*i),G(4,1)+.55+i*.14,.30,.5) for i in range(4)]; f(rumpeln(max(.6,L[5]-G(4,1))),G(4,1),.26,.3)
# 6 Seil, Welle
[f(flt(creak(.32,80+8*i),'low',2400),L[5]+.25+i*max(.2,(G(5,2)-L[5]-.4)/5),.13,.2) for i in range(5)]; f(snap(),G(5,2)-.15,.10); f(riser(max(.8,AUS-G(5,2)),45,140),G(5,2),.30); herz(G(5,2),AUS-.1,.62,.24); f(norm(flt(nz(max(.8,AUS-G(5,2))),'band',[60,900])*np.linspace(.05,1,len(T(max(.8,AUS-G(5,2)))))**2),G(5,2),.24)
f(tropfen(),L[6]+.35,.07,.3); f(boom(2.6,28,1.7),G(6,1),.48); f(flt(creak(1.4,22),'low',520),G(6,1)+.3,.18,-.3)
# 7 Gang, Schacht
technik(L[7]-.1); f(riser(max(.6,G(7,1)-L[7]),60,130),L[7]+.4,.15); f(flt(creak(1.2,28),'low',900),L[7]+.6,.22); f(boom(2.2,30,1.8),G(7,1)+.6,.42); f(whoosh(.5,2400,250,False),G(7,2)-.12,.15); f(breath(True,.7),G(7,3)+.1,.16); f(breath(False,.7),G(7,4)+.1,.14)
# 8 Kirche
glocke(L[8]+.05,.12); f(flt(creak(1.1,40),'low',1500),L[8]+.2,.20); f(flt(slap(),'low',900),G(8,2)+.45,.18); glocke(G(8,2)+.2,.08,64); f(paper(),G(8,3)+.35,.14); f(whoosh(.45,300,1400,False),G(8,3)+.3,.07); f(paper(),G(8,5)+.25,.13); f(whoosh(.45,300,1400,False),G(8,5)+.2,.07)
# 9 Morgen
f(boom(2.0,33,2),L[9],.24)
# Musik
folgeM(0,L[1],ENG[:1],.55); folgeM(L[1],G(1,3),[HELL[0]],.36,1300); motiv(L[1]+.3,.11,(62,66,69,74),.5); folgeM(G(1,3),L[2],MOLL[:2],.44); folgeM(L[2],L[3],[MOLL[0],MOLL[2]],.42); puls(G(2,2),L[3],26,.27,.18); folgeM(L[3],L[4],[MOLL[1],MOLL[3]],.44); puls(L[3],L[4],26,.25,.22)
folgeM(L[4],L[5],ENG[:2],.58); puls(L[4],L[5],25,.22,.34); folgeM(L[5],AUS,ENG,.50); puls(G(5,2),AUS,25,.23,.24); folgeM(L[6],L[7],[MOLL[0]],.30,600); folgeM(L[7],L[8],[MOLL[0],MOLL[2],MOLL[3]],.46); puls(G(7,2),L[8],26,.25,.26)
folgeM(L[8],L[9],[HELL[0],HELL[1],HELL[2],HELL[3]],.48,1500); motiv(G(8,2)+.5,.12,(66,69,74,78),.55); motiv(G(8,5)+.2,.10,(62,66,69,74),.5); folgeM(L[9],D,[HELL[1],HELL[3]],.52,1500); motiv(G(9,2)+.1,.14,(69,66,64,62),.6)
