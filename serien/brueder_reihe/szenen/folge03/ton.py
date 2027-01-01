# Ton Folge 03 „Dachboden“. Erster Einsatz auf Schuss 1 (55 %), Schuss 2 trocken, Stille beim Zittern, EINSCHLAG auf dem Loslassen von Pfeil 3 (Zeiten wie SCHUSS in scene.js)
exec(open(H+'/gemeinsam/klang.py').read())
S1,S2,E=L[11]+.10,L[12]+.06,34.55; P=lambda k:E+k*b; ST=G(13,0)+.80
# ---------- Musik A
stueck(0,5,P(-57),1.2); herzen(.05,2.1,.16); stueck(0,8,P(-52)); stueck(5,8,P(-44)); stueck(0,8,P(-41)); ticken(L[3],L[4],.05); stueck(5,8,P(-33))
stueck(0,(L[6]-P(-30))/b,P(-30),1,hoch(260)); ticken(L[5],L[6]-.05,.13); herzen(G(5,1),L[6],.20)
stueck(20,20+(L[8]-L[6])/b,L[6],1,hoch(200)); stueck(0,(L[9]-L[8])/b,L[8],1.1,tp(700)); herzen(L[8],L[9],.24); ticken(L[8],L[9],.08); stueck(2,2+(L[10]-L[9])/b,L[9])
stueck(13-(S1-L[10])/b,13,L[10]); lege(anlauf(1.5),S1-1.5,.08); stueck(13,13+(S2-S1)/b,S1); schlag(S1,.10)
stueck(13,13+(L[13]-S2)/b,S2,1,tp(600)); schlag(S2,.08); herzen(L[13]+.02,ST,.34); ticken(L[13]+.02,ST,.10)
stueck(13,13+(L[15]-E)/b,E); schlag(E,.14); stueck(0,(L[17]-L[15])/b,L[15],1,hoch(260)); ticken(L[16],L[17],.12); herzen(L[16]+.1,L[17],.14)
stueck(5,5+(L[18]-L[17])/b,L[17]); stueck(34,34+(L[19]-L[18])/b,L[18]); stueck(13-(L[20]-L[19])/b,13,L[19]); [schlag(x,.05) for x in(L[19],G(19,1),G(19,2))]
stueck(13,13+(L[21]-L[20])/b,L[20]); schlag(L[20],.12); stueck(0,(D-L[21])/b,L[21],1.1); herzen(L[21],D-.45,.22)
PEGEL=[(0,L[1],-5),(L[1],L[2],-7),(L[2],L[5],-7),(L[5],L[6],-10),(L[6],L[8],-5),(L[8],L[9],-11),(L[9],L[10],-7),(L[10],S1-.02,-4),(S1,S2,0),(S2,L[13],-4),(L[13],ST,-9),(E,L[15],1.5),(L[15],L[17],-12),(L[17],L[18],-7),(L[18],L[19],-4),(L[19],L[20]-.05,-3.2),(L[20],L[21],0),(L[21],D,-6)]
NAH={L[11]:12,L[20]:12}; RUHE=[(ST,E),(L[20]-.12,L[20])]
# ---------- Raum
def haus(a,c,g=1): zimmer(a,c); f(wind(c-a+.2,160,800),a,.07*g)
def grenz(a,c,g=1): f(wind(c-a+.3,250,1700),a,.11*g); d=c-a+.2; f(norm(np.sin(2*np.pi*100*T(d))+.4*np.sin(2*np.pi*200*T(d)))*hu(d,.15,.15),a,.018*g)
def garten(a,c,g=1): f(wind(c-a+.1,500,3200),a,.06); [f(marim(m,.18),a+x,.035,p) for x,m,p in((.25,98,-.6),(.36,101,-.6),(.47,98,-.6),(1.25,96,.6),(1.37,100,.6)) if x<c-a]
szenen([(0,haus),(L[1],grenz),(G(1,3),weite,.7),(L[2],haus),(L[3],grenz),(L[4],haus),(L[6],garten),(L[7],garten),(L[8],grenz),(L[9],weite,.7),(L[10],grenz),(L[13],still),(E,grenz,1.3),(L[15],weite,.8),(L[18],grenz,.8),(L[19],haus),(G(19,1),grenz),(L[20],grenz)])
def holz(t,g=.3): q=T(.25); f(norm(np.sin(2*np.pi*118*q)*np.exp(-q*26)+.5*np.sin(2*np.pi*310*q)*np.exp(-q*50)+.3*flt(nz(.25),'band',[300,2200])*np.exp(-q*60)),t,g)
def laubr(t,d=.5,g=.18,p=0): f(norm(flt(nz(d),'band',[1500,8000])*(.3+np.abs(np.sin(2*np.pi*9*T(d))))*np.sin(np.pi*T(d)/d)),t,g,p)
def sehne(t,g=.5): q=T(.5); f(norm(np.sin(2*np.pi*142*q)*np.exp(-q*11)+.5*np.sin(2*np.pi*289*q)*np.exp(-q*16)+.5*flt(nz(.5),'band',[700,5000])*np.exp(-q*70)),t,g); f(whoosh(.55,700,7000,False),t+.01,g*.55)
def spule(a,d,g=.10): t=T(d); f(norm(flt(nz(d),'band',[2200,7000])*(.4+.6*(np.sin(2*np.pi*34*t)>0)))*hu(d,.02,.15),a,g)
def spannt(a,d,g=.22): f(creak(d,64),a,g); f(creak(d*.8,96),a+d*.15,g*.5)
def streif(t,d=1.1,g=.20,p=0): f(whoosh(d,130,1300),t,g,p)
# ---------- Bilder
[holz(t,.34) for t in(.05,.52,1.0,1.48,1.95)]; f(creak(.7,70),.3,.07,.4); f(snap(),.64,.16)
f(boom(1.9,38,2.4),L[1],.34); f(whoosh(.9,200,1500),L[1]-.1,.14); anzeige(L[1]+.1); streif(L[1]+.7,1.6,.20,-.4); streif(G(1,2)-.2,1.1,.14,.4); f(motor(1.1,48),G(1,3),.14); f(snap(),G(1,4),.08)
holz(L[2]+.25,.32); f(creak(.8,58),L[2]+.5,.13,-.3); f(boom(1.5,40,3),L[2],.20); [holz(t,.22) for t in(L[2]+.9,L[2]+1.4)]; zug(L[2]+1.6,.10,.6)
f(whoosh(1.1,150,2200),L[3]-.1,.24); f(creak(1.0,48),G(3,1)+.02,.22); holz(G(3,2)+.15,.30); streif(G(3,2)+.3,1.2,.14,.3)
f(flt(slap(),'low',1600),G(4,1)+.45,.24); f(creak(.5,80),G(4,1)+.1,.06); f(motor(1.8,42),G(4,2)-.25,.26,.3); streif(G(4,2)+.05,1.1,.30); alarm(G(4,2)+.2); zug(G(4,2)+.35,.16,.6)
f(creak(.7,46),L[5]+.25,.08,.5); f(boom(2.0,35,2),G(5,1)+.04,.34); alarm(G(5,1)+.12); streif(G(5,1)+.25,1.0,.24,.3); [holz(G(5,1)+x,.10) for x in(.55,.80)]
f(pop(300,1000),L[6],.10); f(whoosh(2.0,300,2600),L[6]+.1,.22,-.3); f(rumpeln(3.6),L[6]+.1,.05); f(whoosh(.9,300,3000),G(7,1)-.05,.26); f(slap(),L[8]-.06,.22)
f(boom(2.4,32,1.8),L[8],.40); streif(L[8]+.65,1.0,.28); alarm(L[8]+.95); zug(L[8]+.9,.14,.5)
f(snap(),L[9]+.9,.16); f(norm(flt(nz(.45),'band',[900,2600]))*hu(.45,.02,.05),L[9]+.95,.09,-.3); f(sq(83,.06,.5,20),L[9]+1.42,.05); f(motor(2.2,34),L[9],.06)
spannt(G(10,1)-.03,.95,.26); f(snap(),G(10,2)+.02,.12); spule(G(10,2)+.15,.35,.06); spannt(G(10,3),.9,.10)
sehne(S1,.52); spule(S1+.03,1.0,.09); f(flt(slap(),'low',1500),S1+1.04,.46); f(rausch(.35,300,2400,7),S1+1.05,.20); fehl(S1+1.14)
sehne(S2,.34); spule(S2+.02,.5,.09); AP=S2+.62; f(hack(.7),AP,.22,.2); f(slap(),AP,.22,.2); f(rausch(.3,400,2600,8),AP+.05,.12); fehl(AP+.10)
spannt(L[13]+.05,.75,.26); zug(L[13]+.35,.20,.5); f(breath(True,.45),ST+.02,.07)
sehne(E,.85); spule(E+.03,2.9,.11); f(whoosh(1.5,400,7000),E+.05,.30); f(whoosh(1.2,250,3000,False),L[14]+1.1,.20)
laubr(L[15]+.02,.55,.20); f(boom(1.3,42,3.5),L[15]+.02,.18); laubr(L[16]+.1,.5,.12,.3)
for i,x in enumerate((0,.74,1.48)): laubr(G(16,2)+x+.02,.55,.22,(-.4,.4,-.2)[i]); schrittz=[f(schritt(),G(16,2)+x+y,.14) for y in(.1,.42)]
f(snap(),G(16,2)-.02,.14); laubr(L[17]+.05,.55,.30); [f(marim(m,.5),L[17]+.62+i*.08,.045) for i,m in enumerate((74,78,81,86))]; f(breath(False,.7),L[17]+.95,.12)
spule(L[18]+.05,.5,.07); spule(L[18]+.65,.5,.07); f(creak(1.9,120),G(18,1)+.3,.06,.4); f(metal(2.2,210),G(18,1)+.38,.05); f(whoosh(1.5,150,1600),G(18,1)+.3,.20); streif(G(18,2)+.1,1.0,.12,.3)
f(creak(.5,52),L[19]+.1,.08); sehne(G(19,1)+.02,.34); spule(G(19,2),.7,.08)
f(metal(2.8,120),L[20],.16); f(slap(),L[20],.34); f(boom(2.4,32,1.8),L[20],.44); f(creak(1.1,60),L[20]+.1,.10)
GZ=G(21,1)-.20; f(whoosh(.45,200,1600),GZ-.35,.10); f(slap(),GZ,.40); f(metal(1.4,260),GZ,.07); f(creak(1.0,58),GZ+.15,.16); zug(GZ+.45,.20,.8); streif(GZ+1.0,1.1,.16,.3); f(wind(1.7,250,1700),GZ+.9,.14)
