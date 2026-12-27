# Ton Folge 3. Nach dem Licht traegt kein Motor mehr. Genau eine Stille, bevor die Hand das Mikrofon nimmt
MUSIK=.58
W=[k for k,u in enumerate(UT) if abs(u[0]-G(6,4))<.01][0]; AUF=UT[W][2]-.45; STILLE=[(max(AUF+.05,L[7]-.66),L[7]-.03)]
DU=G(0,1)+.12; HAB=G(2,5)+.15; HAA=max(G(2,2)-.05,HAB-3); LSA=G(7,3)+.05; LSB=min(LSA+2.9,L[8]); BO=G(8,2)+.15
def see(a,b,g=1): d=b-a+.2; t=T(d); f(norm(flt(nz(d),'band',[120,1500])*(1+.5*np.sin(2*np.pi*.33*t+1)+.3*np.sin(2*np.pi*.9*t)))*hu(d,.15,.2),a,.105*g)
def bruck(a,b,g=1): d=b-a+.1; t=T(d); f(norm(np.sin(2*np.pi*50*t)+.5*flt(nz(d),'low',400))*hu(d,.1,.1),a,.045*g); [f(sq(93,.05,.5,40),a+x,.016,.4) for x in np.arange(.4,d-.2,1.4)]
def flur(a,b,g=1): d=b-a+.1; f(norm(flt(nz(d),'low',260))*hu(d,.1,.1),a,.05*g)
def wasser(a,b,g=1): d=b-a+.15; t=T(d); f(norm(flt(nz(d),'band',[90,3200])*(1+.25*np.sin(2*np.pi*1.9*t)))*hu(d,.06,.15),a,.19*g,-.25); f(bubbles(d,int(16*d),220,900),a,.09*g,.2)
def technik(a): f(sq(84,.05,.5,30),a,.035); f(whoosh(.3,500,3000,True),a-.05,.08); f(sq(91,.05,.5,30),a+.08,.03)
def horn(t,d,g=.2): x=T(d); f(norm(flt(np.sign(np.sin(2*np.pi*196*x))+np.sign(np.sin(2*np.pi*247*x)),'low',1300))*hu(d,.03,.08),t,g)
szenen([(0,flur),(L[1],wasser,.8),(G(1,3),wasser),(L[2],see),(HAA,still),(HAB,see),(L[3],see,.7),(G(3,4),see),(L[4],flur),(L[5],bruck),(G(5,5),see),(L[6],bruck),(L[7],bruck),(LSA,still),(LSB,see)])
# 1 Licht
f(motor(DU+.1,38),0,.2); [f(sq(33,.05,.2,8)*.8,x,.06) for x in(.02,.14,.27,.41,DU-.3,DU-.18,DU-.08)]; geher(.1,DU,.36,.12); f(pop(170,34,1.1),DU,.26); f(boom(2.6,29,1.6),DU,.7); f(flt(slap(),'low',1500),DU,.3); [f(sq(33,.05,.2,8)*.8,DU+1+x,.05) for x in(.0,.14,.31,.5)]
# 2 Riss, Wasser
f(boom(2.2,32,2),L[1],.42); f(flt(metal(1.8,96),'low',2200),L[1],.16); f(flt(creak(1.2,34),'low',900),L[1]+.4,.16); f(boom(2.0,33,2),G(1,3),.36)
# 3 Neigung
f(flt(creak(1.8,24),'low',620),L[2]+.2,.28,-.5); technik(HAA); f(flt(creak(max(.8,HAB-HAA),28),'low',700),HAA+.15,.30,.1); f(riser(max(.8,HAB-HAA-.2),50,110),HAA+.1,.14); f(boom(2.6,28,1.6),HAB,.60); f(flt(creak(1.4,20),'low',560),HAB+.1,.28,.5); [f(pluck(m,.18,.9),HAB+x,.03,.5) for x,m in((.2,96),(.33,99),(.6,94))]
# 4 Plane, Einsteigen
f(flt(slap(),'low',1700),L[3]+.36,.24); f(paper(.5),L[3]+.5,.22); f(whoosh(.7,300,3200,True),L[3]+.5,.16); geher(G(3,1)+.8,G(3,4),.40,.13); [f(flt(slap(),'low',800),G(3,1)+1.2+i*.62,.14,r()) for i in range(3) if G(3,1)+1.2+i*.62<G(3,4)]; fehl(G(3,5))
# 5 Alarm: siebenmal kurz, einmal lang, gedaempft
[horn(G(4,1)+i*.27,.17,.17) for i in range(7)]; horn(G(4,1)+7*.27,1.0,.15); anzeige(G(4,3)); f(boom(2.2,31,2),G(4,2),.34); zaehl(G(4,5),5,.07); f(boom(1.8,33,2.2),G(4,6),.40)
# 6 Bruecke
geher(L[5]+.05,G(5,2),.42,.14); f(boom(2.2,32,2),L[5],.34); f(boom(1.6,36,2.4),G(5,4),.30); [f(flt(hack(.45),'low',1500),G(5,5)+x,.12,.3) for x in(.05,.42,.9)]; f(flt(creak(1.0,30),'low',900),G(5,5)+.2,.16)
# 7 Nicken, abwinken
f(boom(2.0,31,2),L[6],.38); f(paper(.25),L[6]+.25,.10); [f(whoosh(.28,300,1800,i%2==0),G(6,1)+.2+i*.5,.09,(-.3,.3)[i%2]) for i in range(3)]; fehl(G(6,3))
# 8 Mikrofon, Durchsage
f(flt(slap(),'low',1900),G(7,1)+.05,.26); f(snap(),G(7,1)+.36,.2); f(snap(),G(7,2)+.2,.34); f(flt(nz(.4),'band',[900,3000])*hu(.4,.02,.1)*.25,G(7,2)+.22,.07); technik(LSA); f(marim(76,1.2),LSA+.02,.13); f(marim(72,1.4),LSA+.30,.13); f(whoosh(1.2,140,1600,True),LSA+.1,.2); f(boom(2.8,29,1.5),G(7,4),.62)
# 9 Uhr, Boote
[f(snap(),LSB+.15+i*.11,.06,(-.4,.4)[i%2]) for i in range(int(max(0,(BO-LSB)/.11)))]; f(boom(2.6,28,1.5),BO,.62); f(flt(creak(1.3,44),'low',1500),BO,.14,.2); [f(norm(flt(nz(.6),'band',[300,5000])*np.exp(-T(.6)*7)),BO+1.15+i*.30,.17,r()) for i in range(3)]
# Musik
M(0,DU,HELL[0],.34,1300,.1); M(DU+.1,L[1],[26,33],.40,420,.2); folgeM(L[1],L[2],ENG[:2],.48); puls(L[1],L[2],25,.22,.24); folgeM(L[2],HAA,[MOLL[0]],.42); folgeM(HAA,L[3],[ENG[0],ENG[2]],.5); folgeM(L[3],L[4],[MOLL[2],MOLL[1],MOLL[3]],.40); motiv(G(3,1)+.8,.10); folgeM(L[4],L[5],[ENG[1],ENG[0]],.44); puls(L[4],G(4,2),25,.2,.24)
folgeM(L[5],L[6],[MOLL[0],MOLL[2],MOLL[3]],.40); puls(G(5,3),L[6],26,.3,.2); folgeM(L[6],AUF+.05,[ENG[0]],.42,700); M(L[7]+.05,LSA,[26,38],.34,500,.3); M(LSA,LSB,HELL[1],.46,1500,.2); folgeM(LSB,BO,[MOLL[1]],.42); puls(LSB,BO,29,.22,.22); M(BO,D,[26,38,45,53],.52,1100,.15); motiv(BO+.4,.13,(62,65,69,65),.45)
