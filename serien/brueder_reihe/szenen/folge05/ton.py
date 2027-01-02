# Ton Folge 05 „Versuch“. Erster Einsatz, wenn die Pfeile umdrehen (L[5]); Anlauf im Plan; Stille auf der Fahrt zur Mauer; EINSCHLAG auf „die Polizei“; danach faellt alles ab bis zu einem einzelnen Ton
exec(open(H+'/gemeinsam/klang.py').read())
E,GS,AUS=G(17,1),G(19,1),10.62; P=lambda x,k:x+k*b
# ---------- Musik A
stueck(13,13+L[1]/b,0); schlag(.02,.10)
stueck(0,8,P(L[5],-20.5)); stueck(5,8,P(L[5],-12.5)); stueck(3,8,P(L[5],-10)); stueck(8,13,P(L[5],-5)); lege(anlauf(1.2),L[5]-1.2,.06)
stueck(13,13+(L[7]-L[5])/b,L[5]); schlag(L[5],.15); schlag(L[6],.07)
stueck(0,8,L[7]); stueck(8-(L[10]-P(L[7],8))/b,8,P(L[7],8)); herzen(L[7]+.1,L[8],.20); schlag(L[10],.05); stueck(8-(L[11]-L[10])/b,8,L[10])
stueck(8-(P(L[13],-5)-L[11])/b,8,L[11]); stueck(8,13,P(L[13],-5)); ticken(L[11],L[13],.06); lege(anlauf(1.1),L[13]-1.1,.06)
stueck(13,13+(L[14]-L[13])/b,L[13]); schlag(L[13],.11); stueck(0,(L[15]-L[14])/b,L[14],1,tp(900)); herzen(L[14]+.05,L[15],.26); ticken(L[14],L[15],.05)
stueck(13-(L[16]-L[15])/b,13,L[15]); stueck(0,(G(16,2)+.6-L[16])/b,L[16],1,tp(700)); herzen(L[16]+.05,45.9,.28)
stueck(13,13+(L[19]-E)/b,E); schlag(E,.17); [schlag(P(E,k),.06) for k in(2,4)]; stueck(0,(GS-L[19])/b,L[19],1,tp(900))
schlag(GS,.15); stueck(0,5.5,GS,1,tp(900)); stueck(0,(D-P(GS,5.5))/b,P(GS,5.5),1,tp(650)); herzen(L[21],L[22]+.9,.20); schlag(L[22],.05)
PEGEL=[(0,L[1],-1.5),(L[1],L[3],-7),(L[3],P(L[5],-5),-7.5),(P(L[5],-5),L[5],-4),(L[5],L[7],1),(L[7],L[10],-8),(L[10],L[11],-6),(L[11],P(L[13],-5),-6.5),(P(L[13],-5),L[13],-4),(L[13],L[14],-1),(L[14],L[15],-9),(L[15],L[16],-4),(L[16],45.9,-11),(E,L[19],1),(L[19],GS,-5),(GS,L[20],-5),(L[20],L[21],-10),(L[21],D,-12)]
NAH={L[5]:11,L[17]:10,L[18]:12}; RUHE=[(AUS-.03,AUS+.22),(45.86,E),(GS-.12,GS),(G(22,0)+1.0,D)]
# ---------- Raum
def strasse(a,c,g=1): f(wind(c-a+.3,200,1100),a,.06*g); d=c-a+.2; f(norm(np.sin(2*np.pi*100*T(d))+.4*np.sin(2*np.pi*200*T(d)))*hu(d,.15,.15),a,.010*g)
def kneipe(a,c,g=1): zimmer(a,c); d=c-a+.2; f(norm(np.sin(2*np.pi*50*T(d))+.5*np.sin(2*np.pi*150*T(d)))*hu(d,.10,.10),a,.016*g)
def park(a,c,g=1): f(wind(c-a+.3,240,1500),a,.08*g)
szenen([(0,strasse),(L[1],strasse),(L[3],kneipe),(AUS,kneipe,.3),(L[4],weite,.8),(G(4,2),strasse),(L[5],weite,.8),(L[7],strasse,1.4),(G(7,2),strasse),(L[8],weite,.7),(L[9],park),(L[13],park),(L[14],park,1.3),(L[15],park),(L[16],strasse,1.3),(E,park),(L[20],kneipe,.4),(G(20,1),strasse),(L[21],park,1.3),(L[22],park,1.2),(L[22]+1.0,still)])
def holz(t,g=.3,p=0): q=T(.25); f(norm(np.sin(2*np.pi*118*q)*np.exp(-q*26)+.5*np.sin(2*np.pi*310*q)*np.exp(-q*50)+.3*flt(nz(.25),'band',[300,2200])*np.exp(-q*60)),t,g,p)
def streif(t,d=1.1,g=.20,p=0): f(whoosh(d,130,1300),t,g,p)
def knattern(a,d,h=78,g=.2,p=0): f(motor(d,h),a,g,p)                                          # Zweitakter der kleinen Flugzeuge
def laub(t,d=.7,g=.14,p=0): f(rausch(d,700,6000,9),t,g,p)
def tritte(a,c,dt,g=.10): [f(flt(slap(),'low',1300),x,g,(.25,-.25)[i%2]) for i,x in enumerate(np.arange(a,c-.05,dt))]
# ---------- Bilder
f(metal(1.0,190),.0,.30); f(slap(),.0,.40); f(creak(1.1,70),.02,.20,-.3); f(creak(1.0,92),.10,.16,.3); f(boom(1.8,40,2.2),.02,.34); f(metal(.9,150),1.22,.16,-.4); f(slap(),1.23,.20,.4); streif(.5,2.0,.12); f(marim(74,1.2),G(0,1),.05)
f(whoosh(.7,200,1500),L[1]-.1,.13); holz(L[1]+.10,.18,-.2); holz(L[1]+.22,.16,.2); anzeige(L[1]+.9); streif(G(1,1)-.1,1.4,.15,.3); tritte(G(1,1)+.15,G(1,2),.34,.08); f(metal(.8,420),G(1,2)+.10,.07); f(slap(),G(1,2)+.30,.14)
f(creak(.5,110),L[2]+.25,.14); f(creak(.4,126),L[2]+.62,.11); f(metal(.6,260),L[2]+.15,.09); f(marim(78,.9),G(2,1),.05)
holz(G(3,1)+.06,.42); holz(G(3,1)+.13,.20); f(creak(.5,96),L[3]+.15,.08); f(slap(),AUS,.34,.3); f(metal(.35,900),AUS,.10,.3); f(boom(1.4,46,2.6),AUS+.01,.20); f(breath(False,.7),AUS+.25,.08)
streif(L[4]-.05,1.0,.20,-.4); f(boom(1.3,50,3),L[4]+.95,.20,-.2); streif(G(4,1)-.05,1.0,.20,.4); f(boom(1.3,54,3),G(4,1)+1.05,.20,.2); f(slap(),G(4,2)+.15,.10)
f(whoosh(.6,200,4200),L[5]-.12,.36); f(whoosh(.5,300,2600,False),L[5]+.25,.20); f(boom(2.4,32,1.8),L[5]+.44,.46); streif(L[5]+.75,.7,.22)
f(whoosh(1.1,200,3800),L[6]-.1,.28); f(whoosh(1.2,150,1800,False),L[6]+1.0,.20); f(metal(1.2,160),L[6]+.55,.08)
f(breath(False,1.1),G(7,1)+.25,.10); f(breath(True,.5),G(7,2)+.05,.06)
f(rausch(1.5,200,1600,6),L[8],.20); f(rausch(.6,300,2400,8),L[8]+.25,.14,-.3); f(rausch(.6,300,2400,8),L[8]+.90,.14,.3); f(whoosh(1.6,300,5200),G(8,2)-.05,.30); f(creak(.8,140),G(8,2)+.1,.10); f(metal(1.4,240),G(8,2),.08)
f(breath(True,.6),L[9]+.25,.08); streif(L[9]+.35,1.1,.11)
knattern(L[10]-.15,.6,92,.24); knattern(L[10]+.35,1.9,88,.13); f(whoosh(1.0,180,3200,False),L[10]-.10,.20)
f(marim(81,.9),L[11]+.05,.06); knattern(L[11],1.5,84,.24,-.3); f(boom(1.2,48,3),L[11]+1.24,.26,-.1); f(rausch(.5,300,2600,7),L[11]+1.24,.16); knattern(G(11,2),1.5,70,.18,.3); tritte(L[12]+.05,L[12]+.72,.17,.17); f(slap(),L[12]+1.0,.20); f(creak(.4,104),L[12]+1.02,.12)
knattern(G(12,1)-.05,1.5,104,.20); f(whoosh(1.1,200,5200),G(12,1)+.50,.22)
f(boom(1.8,36,2.2),L[13],.34); tritte(L[13]+.10,L[14],.50,.13); knattern(L[13]+.2,1.6,58,.08)
laub(L[14]+.05,1.2,.14,-.3); laub(L[14]+.9,.6,.08,.3); laub(G(14,2)+.02,.55,.20,.3); f(breath(True,.5),G(14,2)+.55,.08); f(breath(False,.7),L[15]-.55,.06)
tritte(L[15]+.05,G(15,2)-.05,.54,.11); streif(L[15]+.9,1.3,.10); knattern(L[15],4.2,62,.12); f(metal(.6,330),G(15,2)+.12,.09); f(slap(),G(15,2)+.10,.12)
streif(L[16]+.25,1.5,.17,-.2); laub(45.60,.35,.06)
knattern(E-.05,1.0,120,.20,.3); f(whoosh(.5,300,5200),E-.10,.30); f(rausch(.9,260,3000,7),E+.12,.22); f(boom(2.4,32,1.8),E,.52); f(metal(1.0,170),E+.42,.12); f(breath(True,.35),E+.42,.09)
f(slap(),L[18]-.35,.20,.3); tritte(L[18]+.05,G(18,2),.56,.17); f(metal(.5,480),G(18,2)+.10,.05); tritte(G(18,2)+.05,G(18,2)+.3,.5,.12); f(slap(),G(18,2)+.40,.16); f(boom(1.5,42,2.6),G(18,2)+.40,.22)
f(motor(.5,52),L[19]-.15,.16); f(creak(.3,70),GS-.16,.05); f(boom(2.6,28,1.5),GS,.48); f(slap(),GS,.30); f(metal(1.6,110),GS,.14); f(breath(False,1.0),GS+.35,.09)
f(creak(.9,64),L[20]+.15,.10,.3); f(creak(.8,58),L[20]+.85,.07,.3); f(flt(slap(),'low',1500),G(20,1)+.10,.14); streif(G(20,1)+.15,1.4,.12)
laub(L[21]+.1,.5,.05,.3); f(breath(True,.6),L[21]+.55,.07); laub(L[22]+.20,.55,.17,.3); f(breath(False,1.0),L[22]+.55,.11); f(marim(69,1.8),L[22]+1.02,.12); f(boom(1.8,34,2),L[22]+1.02,.14)
