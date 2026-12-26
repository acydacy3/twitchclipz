# Ton Folge 7: abseilen, Wasser, Hitze, Menschen, Hubschrauber, Gipfel, Sohn
UN=G(2)-.30
szenen([(0,weite),(G(2,2)-.05,schlucht),(G(3),weite),(G(6,3),still),(G(7),weite),(G(9,1),nacht),(G(9,3),still),(G(11),weite)])
seil=lambda d: norm(flt(nz(d),'band',[1400,5200])*(.6+.4*np.sin(2*np.pi*7*T(d)))*hu(d,.08,.15))
plitsch=lambda: norm(flt(nz(.3),'band',[700,4200])*np.exp(-T(.3)*14)+.5*np.sin(2*np.pi*np.cumsum(500+900*T(.3))/SR)*np.exp(-T(.3)*16))
# 0-1 Seil und Fuesse
x=.1;i=0
while x<UN-.3: f(seil(.42),x,.15,.1); f(stein(.8+.1*(i%3)),x+.30,.17,(-.3,.3)[i%2]); x+=.52;i+=1
f(rausch(.7,200,1500),0,.24); zug(G(0,1),.24,.6); atem(G(1),G(2)-.4,.12,1.1); anzeige(G(1)); f(schritt(),UN,.45); f(flt(slap(),'low',900),UN,.3)
# 2 zurueckgelassen, Zeitraffer
atem(G(2),G(2,2)-.2,.12,1.4); f(boom(2.2,33,2.4),G(2,2)-.05,.5); anzeige(G(2,3)); n=5; d=(G(3)-G(2,3))/4.8; [(f(snap(),G(2,3)+i*d,.14),f(wind(d*.8,300,1800),G(2,3)+i*d,.06)) for i in range(n)]
# 3 Wasser
geher(G(3),G(3,2)-.4,.45,.13); anzeige(G(3,2)-.3); f(plitsch(),G(3,2)-.15,.24); [f(tropfen(),G(3,2)+.4+i*.22,.10,r()) for i in range(6)]; f(schluck(),G(3,2)+.75,.3); f(schluck(),G(3,3)+.35,.3)
# 4 Hitze
geher(G(4),G(5)-.1,.68,.18); atem(G(4),G(5)-.1,.14,1.0); zaehl(G(4),10,(G(5)-G(4)-.3)/10); alarm(G(4,2)+.6)
t=T(max(.5,G(5)-G(4,1))); f(norm(np.sin(2*np.pi*5200*t)*(.6+.4*np.sin(2*np.pi*13*t)))*hu(len(t)/SR,.3,.3),G(4,1),.010,.4)
# 5-6 Menschen
[f(sq(m,.10,.5,16),G(5,2)+i*.09,.05) for i,m in enumerate((74,81))]; geher(G(5),G(5,2),.3,.12); zug(G(5,3)-.1,.3,.4); geher(G(6),G(6,1),.28,.16); geher(G(6)+.1,G(6,1),.31,.10); anzeige(G(6,1))
f(pluck(74,.5,.3),G(6,2)+.62,.14); f(pluck(81,.5,.3),G(6,2)+.70,.12); f(schluck(),G(6,2)+1.1,.3); [f(pluck(m,.5,.3),G(6,3)+.05+i*.32,.14) for i,m in enumerate((74,79))]
# 7 Hubschrauber
f(heli(G(7,2)-G(7)+.1,.15,.5),G(7),.34,-.3); f(heli(G(7,3)-G(7,2)+.1,.5,.8),G(7,2),.36); f(heli(G(7,4)-G(7,3)+.1,.8,1.),G(7,3),.40,.1); f(heli(G(8)-G(7,4),.8,.35),G(7,4),.32); f(rausch(1.6,120,2600),G(7,3),.22); geher(G(7,4),G(8)-.3,.26,.16); anzeige(G(7,5))
# 8 Gipfel
f(wind(G(9,1)-G(8),500,3600),G(8),.13); geher(G(8),G(8,2)-.1,.75,.20); [f(hack(.8),G(8)+.3+i*.75,.10,-.3) for i in range(2)]; atem(G(8),G(8,2),.12,1.0); f(boom(2.0,40,2.2),G(8,2)+.15,.4); anzeige(G(8,2))
for a in (G(8,4)+.1,G(8,5)+.1,G(8,6)+.12): f(snap(),a,.18); f(pluck(81,.6,.3),a+.03,.12)
# 9-10 Rueckblick
f(np.flip(rausch(.9)),G(9,1)-.9,.14); f(boom(1.8,34,2.4),G(9,1),.35); atem(G(9,1),G(9,3)-.1,.12,1.3); f(wind(G(11)-G(9,3),900,4200),G(9,3),.05); geher(G(9,3),G(10)-.1,.24,.13); [f(pluck(m,1.6,.25),G(9,3)+i*.09,.10) for i,m in enumerate((74,78,81))]; anzeige(G(10,1)); f(rausch(.9,900,5000),G(10,3),.13); fehl(G(10,5))
# 11-12 Vater
zaehl(G(11),6,.11); f(pluck(86,1.2,.25),G(11)+.7,.12); geher(G(12),D-.4,.76,.12); [f(norm(np.sin(2*np.pi*np.cumsum(2600+500*np.sin(2*np.pi*(9+i)*T(.22)))/SR)*hu(.22,.03,.1)),G(11)+.6+i*1.1,.03,r()) for i in range(4) if G(11)+.6+i*1.1<D-.5]
puls(0,UN,26,.2,.26); folgeM(0,G(2),ENG[:2],.45); folgeM(G(2),G(4),MOLL[:2],.45); folgeM(G(4),G(5,2),[MOLL[2],ENG[0]],.45); folgeM(G(5,2),G(7),[HELL[0],HELL[1]],.42,1600); puls(G(7),G(7,4),26,.2,.22); folgeM(G(7),G(8),[MOLL[1],HELL[2]],.42,1300)
folgeM(G(8),G(9),[HELL[1],HELL[3]],.45,1700); folgeM(G(9),G(9,3),[MOLL[0]],.42); folgeM(G(9,3),G(10,3),[HELL[0],HELL[1]],.42,1700); M(G(10,3),G(11),MOLL[2],.40); folgeM(G(11),D,[HELL[1],HELL[2],HELL[3]],.5,2000); motiv(G(11)+.2,.12,(74,78,81,78),.5); motiv(G(12),.16,(74,78,81,86),.4)
