# Ton Folge 6: warme Vision (HELL) gegen kalte Nacht. Befreiung: nur Wind, Uhr, Rabe
T8=G(8,4)+.18; WG=G(6,3)+.18
szenen([(0,still),(G(1),nacht),(G(3,1),still),(G(7,2),nacht),(G(8),schlucht),(G(9,3),weite),(G(10,2),schlucht)])
wehen=lambda a,b,g=.05: f(wind(b-a+.2,900,4200),a,g)
def lachen(t,g=.10):
    for i,q in enumerate((620,700,660,760,690)):
        x=T(.11); s=np.sin(2*np.pi*np.cumsum(q*(1+.18*np.sin(np.pi*x/.11)))/SR)+.35*np.sin(4*np.pi*np.cumsum(q*(1+.18*np.sin(np.pi*x/.11)))/SR); f(norm(s*np.sin(np.pi*x/.11)**1.3+.12*flt(nz(.11),'band',[1500,5000])*np.sin(np.pi*x/.11)),t+i*.15,g*(1-.12*i),.15)
# 0-1 Kind rennt, dann harter Schnitt
wehen(0,G(1)); geher(.05,G(1)-.1,.24,.15); lachen(.55); f(boom(2.2,33,2.4),G(1),.6); anzeige(G(1)+.1)
atem(G(1,3),G(2)-.2,.13,1.5); herz(G(2),G(3)-.3,.95,.24); anzeige(G(2,1)); f(mahlen(.5),G(2,1)+.1,.12,-.3); alarm(G(2,3)); atem(G(2,3),G(3)-.2,.14,1.3); [fehl(G(2,5)+i*.9) for i in range(2)]
# 3 Schein, Kind
zug(G(3)+.1,.3,.5); f(np.flip(rausch(.9)),max(0,G(3,1)-.9),.16); [f(pluck(m,1.6,.25),G(3,1)+i*.09,.10) for i,m in enumerate((74,78,81))]
wehen(G(3,1),G(7,2)); geher(G(3,1),G(3,1)+.7,.24,.13); lachen(G(3,2)); anzeige(G(3,3)); lachen(G(3,5),.08)
# 4-6 heben, tragen, allein
f(flt(slap(),'low',1400),G(4)+.45,.14); f(rausch(.7,200,1600),G(4,1),.16); lachen(G(4,1)+.55); anzeige(G(4,2)); f(boom(1.4,38,2.2),G(5,1)+.35,.3); anzeige(G(5,1)+.35)
geher(G(6),G(6,1)-.1,.75,.10); anzeige(G(6,2)); f(rausch(.9,900,5000),WG,.16); fehl(G(6,4)+.2)
# 7 Licht aus
f(rausch(1.6,60,700,1.0),G(7),.24); f(boom(2.4,31,2.6),G(7,2),.45); zug(G(7,3)+.2,.34,.6); atem(G(7,3)+.9,G(8)-.2,.13,1.3); herz(G(7,2),G(8)-.2,.8,.26); zaehl(G(7,4)+.1,9,.2)
# 8 Wut
anzeige(G(8)+.05); alarm(G(8,2))
for a in (G(8)+.1,G(8,1)+.05,G(8,2)+.1,G(8,3)+.1): f(pressen(.7),a,.26); f(mahlen(.5),a+.1,.22,-.3)
for x in (T8,T8+.62): f(stein(.6),x,.5,-.2); f(flt(slap(),'low',900),x,.34); [f(stein(rng.uniform(.6,1.3)),x+.1+i*.12,.10,r()) for i in range(4)]
# 9 Stille, Blick, hinauf
zug(G(9)+.1,.3,.5); [f(sq(m,.10,.5,16),G(9,1)-.05+i*.09,.05) for i,m in enumerate((74,81))]; herz(G(9,1),G(9,3),.9,.24); f(rausch(2.2,120,1400,.8),G(9,3)+.2,.16)
# 10 eine Stunde: Uhr, Wind, Rabe
zaehl(G(10),int(max(4,(G(10,2)-G(10)-.2)/.16)),.16); f(rabe(),G(10)+.5,.10,.4); f(rabe(),G(10)+1.35,.06,-.3)
# 10-12 Schritt ins Licht
f(schritt(),G(10,2)+.42,.34,-.15); f(schritt(),G(10,2)+.92,.30,.15); geher(G(11),G(12)-.2,.75,.16); anzeige(G(11,1)); atem(G(11),G(12)-.2,.10,1.5); zug(G(12)-.1,.28,.8); f(boom(2.6,40,2.0),G(12)-.12,.4)
folgeM(0,G(1),HELL[:1],.42,1700); folgeM(G(1),G(3,1),[MOLL[0],MOLL[1],MOLL[3]],.48); folgeM(G(3,1),G(6,3),[HELL[0],HELL[1],HELL[3],HELL[2]],.42,1700); folgeM(G(6,3),G(7,2),[MOLL[2]],.42)
folgeM(G(7,2),G(8),[MOLL[0],MOLL[1]],.42); puls(G(8),G(9)-.05,26,.18,.3); folgeM(G(8),G(9),ENG[:2],.5); M(G(9,1),G(10),MOLL[1],.36); folgeM(G(10),G(11),[HELL[2]],.34,1300); folgeM(G(11),D,[HELL[1],HELL[3]],.5,1900)
motiv(G(5)+.1,.12,(74,78,81,78),.5); motiv(G(12)-.1,.15,(74,78,81,86),.4)
