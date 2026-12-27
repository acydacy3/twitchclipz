# Ton Folge 7. G(i,j) = Anfang von Zeile i, Gruppe j. Stahl unter Zug traegt die Folge; genau eine Stille, bevor das Schiff das letzte Stueck dreht. Zeile zu den Vermissten und die Tafel ohne Effekte
MUSIK=.58
W64=sum(len(x) for x in GRP[:6])+4; AUF=UT[W64][2]-.45; LEISE=max(AUF+.03,L[7]-.62); STILLE=[(LEISE,L[7]-.03)]
def see(a,b,g=1): d=b-a+.2; t=T(d); f(norm(flt(nz(d),'band',[120,1500])*(1+.5*np.sin(2*np.pi*.33*t+1)+.3*np.sin(2*np.pi*.9*t)))*hu(d,.15,.2),a,.10*g)
def arbeit(a,b,g=1): see(a,b,.7*g); f(motor(b-a+.2,44),a,.08*g); [f(flt(metal(.5,r(280,420)),'low',2600),a+x,.05*g,r()) for x in np.arange(.4,max(.5,b-a-.3),1.1)]
def zugkraft(a,b,g=1): d=b-a+.1; see(a,b,.6*g); f(motor(d,33),a,.11*g); f(flt(creak(d,17),'low',520),a,.17*g,-.3)
def raum_(a,b,g=1): d=b-a+.1; t=T(d); f(norm(np.sin(2*np.pi*50*t)+.4*np.sin(2*np.pi*100*t)+.5*flt(nz(d),'low',400))*hu(d,.1,.1),a,.05*g); [f(sq(88+7*(i%2),.04,.5,40),a+x,.014,r()) for i,x in enumerate(np.arange(.3,max(.4,d-.2),.7))]
def flur(a,b,g=1): d=b-a+.1; f(norm(flt(nz(d),'low',240))*hu(d,.2,.2),a,.05*g)
def meerruhig(a,b,g=1): d=b-a+.1; t=T(d); f(norm(flt(nz(d),'band',[90,1100])*(1+.6*np.sin(2*np.pi*.22*t+2)))*hu(d,.5,.9),a,.11*g)
def technik(a): f(sq(84,.05,.5,30),a,.035); f(whoosh(.3,500,3000,True),a-.05,.08); f(sq(91,.05,.5,30),a+.08,.03)
def seilton(t,g=.3,p=92): f(metal(2.0,p),t,g*.6,r(-.4,.4)); f(flt(creak(1.2,28),'low',900),t,g*.6)
LSA=G(2,3)-.10; LTA=G(4,3)-.10
szenen([(0,see),(G(0,1),zugkraft),(L[1],see),(G(1,2),see,.8),(L[2],see,.6),(LSA,still),(L[3],arbeit),(G(3,2),raum_),(G(3,5),raum_),(L[4],zugkraft,1.1),(LTA,still),(L[5],zugkraft,.8),(G(5,2),zugkraft,.7),(L[6],see),(G(6,2),zugkraft,.9),(LEISE,still),(L[7],zugkraft,1.3),(G(7,1),see,.7),(L[8],flur),(L[9],see),(G(9,2),see,.8),(L[10],meerruhig)])
# 1
f(boom(2.4,33,2.2),0,.50); anzeige(.1); seilton(G(0,1)-.03,.40); zaehl(G(0,1)+.05,9,.11); f(boom(1.6,38,2.6),G(0,1)+1.0,.34)
# 2, 3
f(whoosh(.5,200,1500,False),L[1],.10); zaehl(L[1]+.1,9,.11); f(whoosh(.9,120,900,False),G(1,2),.12); [f(snap(),G(2,1)-.05+i*.08,.07) for i in range(8)]; f(boom(1.4,42,2.8),G(2,1)+.6,.25)
technik(LSA); f(flt(creak(1.8,22),'low',700),LSA+.35,.28); f(flt(metal(1.6,70),'low',1800),LSA+.8,.20,.3); fehl(LSA+1.3)
# 4
f(boom(1.6,36,2.4),L[3],.30); zaehl(L[3]+.1,11,.11); f(paper(),G(3,2),.10); technik(G(3,5)); f(boom(2.2,31,2),G(3,6)-.02,.36)
# 5 Seile
f(riser(1.1,60,140),L[4],.13); seilton(L[4]+.75,.55,84); seilton(L[4]+1.25,.35,118); [f(tropfen(),L[4]+.35+i*.27,.045,r()) for i in range(6)]; technik(LTA); f(flt(creak(max(.8,L[5]-LTA),15),'low',420),LTA,.20); [f(snap(),LTA+.4+i*.5,.05) for i in range(int(max(1,(L[5]-LTA-.4)/.5)))]
# 6 Streifen
f(whoosh(.8,150,900,False),L[5],.12); anzeige(G(5,1)); seilton(G(5,2),.25,76); [f(tropfen(),L[5]+.3+i*.31,.045,r()) for i in range(8)]
# 7 Uhr laeuft, Nacht
[f(snap(),L[6]+.1+i*max(.12,(G(6,2)-L[6]-.2)/12),.07,.4) for i in range(12)]; anzeige(G(6,1)); f(boom(2.2,31,2),G(6,2),.40); [f(flt(slap(),'low',2400),G(6,2)+.55+x,.20,s) for x,s in((0,-.5),(.10,0),(.20,.5))]; fehl(G(6,3)); seilton(G(6,4)-.05,.22,70)
# 8 letztes Stueck
d=max(.8,G(7,1)-L[7]); f(boom(2.6,28,1.6),L[7],.62); f(rumpeln(d),L[7],.26); f(flt(creak(d,19),'low',700),L[7],.34); f(metal(2.0,66),L[7]+.2,.26); rumms(G(7,1)-.05,.42); f(flt(metal(2.4,55),'low',1500),G(7,1),.30); anzeige(G(7,1)+.35)
# 9 Vermisste: nur Schritte, leise
geher(L[8]+.2,L[9]-.5,.62,.045)
# 10 Schlepper
f(motor(L[10]-L[9],41),L[9],.13); f(whoosh(.9,120,900,False),L[9],.10)
# Musik
folgeM(0,L[1],ENG[:1],.52); folgeM(L[1],L[2],[MOLL[0],MOLL[1]],.38,1200); folgeM(L[2],L[3],[MOLL[2],ENG[1]],.42); folgeM(L[3],L[4],[HELL[0],MOLL[3],MOLL[0]],.40,1200); puls(G(3,5),L[4],26,.26,.18)
folgeM(L[4],L[5],[ENG[0],ENG[1]],.50); puls(L[4]+.8,L[5],25,.24,.24); folgeM(L[5],L[6],[MOLL[0],MOLL[1]],.42); puls(L[5],L[6],26,.24,.20); folgeM(L[6],LEISE,[MOLL[2],MOLL[3],ENG[0]],.46); puls(L[6],LEISE,26,.23,.26)
M(L[7],G(7,1),ENG[2],.55,700); M(G(7,1),L[8]-.2,HELL[3],.55,1800,.2); motiv(G(7,1)+.25,.14,(62,66,69,74),.32)
M(L[8]+.1,L[9]-.1,[38,45],.20,500,1.0); folgeM(L[9],L[10]-.3,[HELL[0],HELL[1]],.36,1400); M(L[10]+.1,D-.3,[38,45,50],.22,700,1.2)
