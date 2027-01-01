# Ton Folge 04 „Seil“. Surren reißt beim Ruck ab, erster Einsatz am Turm, voller Lauf beim Abstoßen, Stille beim Schlafenden, EINSCHLAG auf dem ersten Griff ans Seil; jeder Griff auf dem Takt (E+k*b wie TK in scene.js)
exec(open(H+'/gemeinsam/klang.py').read())
RU,E,LOS,RA,RE=.92,L[15],G(10,2),G(19,0)+.22,G(19,1)-.05; P=lambda x,k:x+k*b
# ---------- Musik A
stueck(13-RU/b,13,0); schlag(RU,.11); herzen(1.15,L[1],.22)
stueck(0,8,P(L[5],-20.5)); stueck(5,8,P(L[5],-12.5)); stueck(3,8,P(L[5],-10)); stueck(8,13,P(L[5],-5)); ticken(L[3],L[4],.07); herzen(L[3],L[4],.14)
stueck(13,13+(L[6]-L[5])/b,L[5]); schlag(L[5],.13); stueck(0,(L[7]-L[6])/b,L[6],1,tp(800)); herzen(L[6],L[7],.26); ticken(L[6],L[7],.09)
stueck(0,(P(LOS,-8)-L[7])/b,L[7]); stueck(5,8,P(LOS,-8)); stueck(8,13,P(LOS,-5)); lege(anlauf(1.3),LOS-1.3,.07)
stueck(13,13+(L[11]-LOS)/b,LOS); schlag(LOS,.13); stueck(0,(L[13]-L[11])/b,L[11],1,tp(600)); herzen(L[11]+.05,L[13],.26); ticken(G(11,1),L[12],.06)
stueck(13,13+(L[19]-E)/b,E); schlag(E,.16); schlag(P(E,4),.05); schlag(P(E,8),.05)
stueck(34,34+(L[21]-L[19])/b,L[19]); schlag(RA,.07); schlag(L[20],.06)
schlag(L[21],.14); stueck(0,(D-L[21])/b,L[21],1.1); schlag(L[22],.05); herzen(G(22,1),D-.5,.20)
PEGEL=[(0,RU,0),(RU,L[1],-9),(L[1],L[3],-7),(L[3],P(L[5],-5),-8),(P(L[5],-5),L[5],-4),(L[5],L[6],0),(L[6],L[7],-10),(L[7],L[9],-7),(L[9],P(LOS,-5),-5.5),(P(LOS,-5),LOS,-3),(LOS,L[11],1),(L[11],L[12],-9),(L[12],L[13],-12),(E,L[19],1),(L[19],L[21],.5),(L[21],D,-7)]
NAH={L[5]:12,E:12,L[19]:12}; RUHE=[(RU-.02,RU+.04),(L[13],E),(L[21]-.10,L[21])]
# ---------- Raum
def grenz(a,c,g=1): f(wind(c-a+.3,250,1700),a,.11*g); d=c-a+.2; f(norm(np.sin(2*np.pi*100*T(d))+.4*np.sin(2*np.pi*200*T(d)))*hu(d,.15,.15),a,.018*g)
def turm(a,c,g=1): zimmer(a,c); d=c-a+.2; f(norm(np.sin(2*np.pi*50*T(d))+.5*np.sin(2*np.pi*150*T(d)))*hu(d,.15,.15),a,.014*g); f(wind(d,160,900),a,.05*g)
def haus(a,c,g=1): zimmer(a,c); f(wind(c-a+.2,160,800),a,.06*g)
szenen([(0,grenz,1.2),(L[1],weite,.8),(G(1,2),grenz),(L[5],grenz),(L[6],turm),(G(6,1),grenz),(L[7],haus),(L[8],grenz,.7),(L[9],grenz,.6),(L[10],haus),(LOS,grenz,1.4),(L[11],grenz),(L[13],turm),(L[14],turm),(E-.38,grenz),(L[18],turm),(G(18,1),grenz),(L[19]+.6,haus),(L[21],grenz,.7),(L[22],grenz),(G(22,1)+.25,still)])
def holz(t,g=.3): q=T(.25); f(norm(np.sin(2*np.pi*118*q)*np.exp(-q*26)+.5*np.sin(2*np.pi*310*q)*np.exp(-q*50)+.3*flt(nz(.25),'band',[300,2200])*np.exp(-q*60)),t,g)
def surr(a,d,g=.2,lo=180,hi=260): t=T(d); ph=2*np.pi*np.cumsum(lo+(hi-lo)*t/d)/SR; f(norm((np.sin(ph)+.5*np.sin(2.01*ph)+.3*np.sin(3.02*ph))*(.7+.3*np.sin(2*np.pi*21*t))+.5*flt(nz(d),'band',[900,5200]))*hu(d,.03,.02),a,g)
def spannt(a,d,g=.22): f(creak(d,64),a,g); f(creak(d*.8,96),a+d*.15,g*.5)
def federt(t,g=.3,p=0): q=T(.6); f(norm(np.sin(2*np.pi*(74+14*np.exp(-q*9))*q)*np.exp(-q*7)+.4*np.sin(2*np.pi*221*q)*np.exp(-q*14)),t,g,p)
def griff(t,g=.4,p=0): f(slap(),t,g,p); f(flt(slap(),'low',900),t+.004,g*.9,p); federt(t+.01,g*.6,p); f(creak(.35,88),t+.06,g*.28,p)
def streif(t,d=1.1,g=.20,p=0): f(whoosh(d,130,1300),t,g,p)
# ---------- Bilder
surr(0,RU,.34,300,170); f(metal(1.8,140),RU,.26); f(slap(),RU,.42); f(boom(2.2,34,2),RU,.46); federt(RU+.02,.34); spannt(RU+.15,1.0,.20); f(breath(True,.4),RU+.55,.07)
f(whoosh(.9,200,1500),L[1]-.1,.14); anzeige(L[1]+.9); streif(G(1,2)-.1,1.4,.16,.3); [f(creak(.7,x),y,.08,p) for x,y,p in((72,G(1,2)+.5,-.3),(66,G(1,4)+.4,.3),(74,L[2]+.5,0),(68,G(2,2)+.2,-.2))]
f(whoosh(1.0,200,1800),L[2]-.1,.12); f(marim(74,1.2),G(2,3),.05); [f(tick(1.2),L[3]+x,.14) for x in(.33,.58,.83)]
f(metal(.7,310),L[4]+.15,.10); f(metal(.5,290),G(4,1)+.10,.12); f(creak(.5,120),G(4,1)+.25,.12); fehl(G(4,1)+.55)
f(whoosh(.8,150,1800),L[5]-.25,.26); f(boom(2.4,32,1.8),L[5],.42); alarm(G(5,1)+.1); streif(G(5,1)+.3,1.0,.20,-.4)
f(creak(.5,60),L[6]+.2,.07,.4); alarm(L[6]+.45); f(boom(1.5,38,3),G(6,1),.22); f(breath(True,.5),G(6,1)+.25,.08)
f(whoosh(.7,300,3000,False),L[7]-.15,.20); holz(L[7]+.25,.20); f(creak(.8,58),G(7,1)+.1,.10,-.3); holz(G(7,2),.14)
f(creak(1.0,50),L[8]+.1,.10); streif(L[8]+.3,1.6,.12,.3); f(motor(1.0,46),L[9]-.05,.28); f(motor(1.5,60),G(9,2)-.05,.34); f(rausch(.9,300,2600,7),G(9,2)+.1,.14); f(rumpeln(1.3),G(9,2),.08)
spannt(G(9,3)-.05,.6,.24); f(snap(),G(9,4),.24); federt(G(9,4),.50); f(boom(1.6,42,2.6),G(9,4),.30); f(metal(1.4,180),G(9,4)+.02,.08)
f(slap(),L[10]+.34,.34,.2); f(metal(.5,260),L[10]+.34,.07); f(slap(),G(10,1)+.18,.36,-.2); f(breath(True,.45),LOS-.42,.11)
holz(LOS,.40); surr(LOS+.02,L[11]-LOS-.04,.36,170,420); f(whoosh(1.6,300,7000),LOS,.34); f(whoosh(1.0,200,2400,False),LOS+.55,.20)
f(metal(1.3,140),L[11],.13); f(slap(),L[11],.22); federt(L[11],.26); spannt(L[11]+.5,.9,.10); f(breath(True,.5),G(11,1)-.1,.06); f(breath(False,.9),L[12]+.3,.10); f(creak(.7,70),L[12]+.4,.06)
[f(flt(breath(i%2==0,1.3),'low',1100),L[13]+.35+i*1.45,.085,.1) for i in range(2)]; f(flt(slap(),'low',1500),L[14]+.75,.05)
f(creak(.3,84),E-.33,.07)
for k in range(10): griff(P(E,k),.56 if k==0 else .36,(.25,-.25)[k%2])
f(boom(2.2,34,1.9),E,.46); f(whoosh(.4,300,3200),E-.02,.14); [f(breath(i%2==0,.4),P(E,1.5+2*i),.05) for i in range(4)]; [f(marim(m,.5),x,.05) for m,x in((69,L[16]),(74,L[17]))]
f(whoosh(.5,300,2400),RA-.28,.16); holz(RA,.42); f(slap(),RA,.38,.3); f(creak(.6,60),RA+.15,.10,.3); holz(RE+.55,.22); holz(RE+.85,.26); holz(L[20]-.25,.30); f(slap(),L[20]-.2,.16)
f(breath(False,1.0),L[20]+.25,.12); [f(marim(m,1.1),G(20,2)+.06+i*.09,.06) for i,m in enumerate((69,74,78,81))]
f(slap(),L[21]+.10,.20); f(boom(1.8,40,2.4),L[21],.26); [f(metal(1.1,q),L[22]+x,g,p) for q,x,g,p in((205,.06,.09,-.2),(212,.55,.05,.2))]; f(creak(.8,64),L[22]+.1,.09)
f(boom(2.4,30,1.8),G(22,1)+.25,.36); f(wind(2.2,200,1300),G(22,1)+.3,.12)
