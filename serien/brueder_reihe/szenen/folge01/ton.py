# Ton Folge 01 „Minenfeld“. Klopfzeiten wie in scene.js (Takt haengt an Satz 7). E2: erster Einsatz bei 28 %. Stille bei Satz 18, EINSCHLAG auf „Nichts.“
exec(open(H+'/gemeinsam/klang.py').read())
A1=L[6]; E=L[18]; TK=lambda t:A1+np.round((t-A1)/b)*b; P=lambda k:A1+k*b
# ---------- Musik A
stueck(0,5,P(-26),1.25); stueck(0,8,P(-21)); stueck(0,8,P(-13),.9); herzen(P(-10),P(-5),.14); stueck(8,13,P(-5)); ticken(P(-10),P(-5),.05)
stueck(13,20,A1); schlag(A1,.10); lege(anlauf(1.2),A1-1.25,.08)
stueck(20,23,P(7),1,tp(480)); stueck(0,2.5,P(10)); stueck(2.5,6.4,P(12.5),1,hoch(300)); herzen(P(16.5),L[11],.30); ticken(P(16.5),L[11],.10)
stueck(11,13,P(20.5)); stueck(0,4.5,P(22.5)); stueck(13,21,P(27),1,tp(430)); ticken(P(27),P(40),.07); stueck(8,13,P(35)); lege(anlauf(1.5),L[17]-1.45,.09)
stueck(13,25,E); schlag(E,.13); stueck(25,29,E+12*b,1,tp(620)); stueck(0,4.2,E+16*b,1.1); herzen(E+16*b,D-.6,.16)
PEGEL=[(0,P(-21),-6),(P(-21),P(-13),-7),(P(-13),P(-5),-7),(P(-5),A1-.02,-4),(A1,P(7),-1),(P(7),P(10),-6),(P(10),P(12.5),-8),(P(12.5),P(16.5),-12),(P(16.5),L[11],-11),(L[11],P(22.5),-6),(P(22.5),P(27),-8),(P(27),P(35),-6),(P(35),L[17],-3.2),(E,E+12*b,1),(E+12*b,E+16*b,-5),(E+16*b,D,-6)]
NAH={A1:9,E:6}; RUHE=[(A1-.14,A1),(L[17]+.02,E)]
# ---------- Raum
def feld(a,c,g=1): f(wind(c-a+.3,250,1600),a,.07*g); d=c-a+.2; t=T(d); f(norm(np.sin(2*np.pi*4300*t)*(np.sin(2*np.pi*2.3*t)>.55)*(.5+.5*np.sign(np.sin(2*np.pi*38*t))))*hu(d,.2,.2),a,.012,.5)
def fluss(a,c,g=1): d=c-a+.3; t=T(d); f(norm(flt(nz(d),'band',[150,1400])*(1+.5*np.sin(2*np.pi*.45*t)+.3*np.sin(2*np.pi*1.1*t)))*hu(d,.3,.1),a,.12*g); f(motor(d,31),a+.5,.13*g)
szenen([(0,feld),(A1,feld,.5),(G(7,2),feld),(L[9],feld,.6),(L[10],feld),(L[17],still),(E,feld),(L[23],fluss)])
# ---------- Klopfen: Holz auf Erde
def klopfer(t,g=.5): q=T(.3); f(norm(np.sin(2*np.pi*150*q)*np.exp(-q*30)+.6*np.sin(2*np.pi*415*q)*np.exp(-q*48)+.35*flt(nz(.3),'band',[300,2400])*np.exp(-q*55)+.5*np.sin(2*np.pi*72*q)*np.exp(-q*22)),t,g); f(rausch(.35,400,2600,7),t+.03,g*.12)
[klopfer(t,.95) for t in(TK(.2),TK(.84),TK(1.45))]
[klopfer(TK(x),.45) for x in(5.25,6.45,7.6,8.75)]; [klopfer(t,.62) for t in(TK(G(5,1)+.25),TK(G(5,3)+.45),TK(G(5,3)+1.05),TK(G(5,4)+.5))]
[klopfer(t,.80) for t in(TK(L[13]+.35),TK(L[13]+.95),TK(G(14,1)+.1),TK(G(14,1)+.7),TK(G(15,1)+.05),TK(G(15,1)+.65))]
klopfer(TK(G(10,2)+.45),.10); klopfer(G(17,1)+.83,.50)
# ---------- Bilder
f(boom(1.6,42,3),L[2],.35); anzeige(L[2]+.05); f(whoosh(.9,200,1400),L[2],.10)
schleif=lambda t,d=.6,g=.12:f(norm(flt(nz(d),'band',[300,2600])*np.sin(np.pi*T(d)/d)**2),t,g)          # Stoff im Gras
[schleif(a+.2) for a in(4.3,5.4,6.7,7.8,9.0)]; schleif(L[8]+.1,.6,.18); schleif(L[8]+.95,.5,.15); schleif(G(14,2)+.1,.55,.18)
for i in range(4): f(sq(45+i,.14,.5,12),G(4,1)+i*.22,.05,-.3+.2*i)                                       # Minen leuchten auf
f(whoosh(.4,300,3000,False),L[4]-.1,.10); f(snap(),G(6,1)+.05,.10); f(whoosh(.6,200,1800,False),G(7,2)-.2,.16)
f(whoosh(1.3,120,900),G(7,3)-.2,.30); f(pressen(.5)*.5,G(7,3)+.2,.05); zug(G(7,3)+.5,.16,.5)              # Suchlicht, Luft anhalten
def murmeln(a,c,g): d=c-a; t=T(d); q=118*(1+.18*np.sin(2*np.pi*.9*t)+.10*np.sin(2*np.pi*2.7*t)); s=np.sign(np.sin(2*np.pi*np.cumsum(q)/SR)); f(norm(flt(s,'band',[260,820])*(.2+.8*np.clip(np.sin(2*np.pi*4.1*t+1.5*np.sin(2*np.pi*.7*t)),0,1)))*hu(d,.1,.1),a,g,-.35)
murmeln(L[9]+.05,G(9,2)-.05,.10)
for j,(f0,p,o) in enumerate(((150,-.4,0),(118,.4,.07))):                                                  # Lachen: kurze Stoesse, leise, mit Hall
    for i in range(8): q=T(.11); f(norm(flt(np.sign(np.sin(2*np.pi*f0*(1-.02*i)*q)),'band',[420,1300])+.5*flt(nz(.11),'band',[700,2600]))*np.sin(np.pi*q/.11)**.8,G(9,2)+o+i*.163,.085*(1-.07*i),p)
f(whoosh(.7,150,1200),G(11,1)-.15,.34); f(slap(),L[11]+.66,.30); schleif(L[11]+.64,.4,.3); alarm(G(11,1)+.02); zug(G(11,1)+.15,.14,.5)
for i in range(7): f(norm(np.sin(2*np.pi*(1900+230*i)*T(.5))*np.exp(-T(.5)*9)),G(12,2)+.1+i*.23,.035,(-.4,.4)[i%2])            # Draht schwingt
f(creak(.9,48),G(12,2)+.2,.07,.4); fehl(G(16)+.05); herz(L[16],L[17],.45,.30); zug(L[17]+.15,.20,.9); f(heart(),G(17,1)+1.15,.30); f(heart(),G(17,1)+1.75,.34)
f(rausch(2.4,300,9000,1.4),E,.16); f(whoosh(1.2,300,5000),E+.02,.16); [f(marim(74+(0,2,4,7,9)[i%5]+12*(i//10),.5),E+.25+i*.05,.030,r()) for i in range(20)]
f(breath(False,1.1),L[20]+.15,.16); f(breath(False,1.0),L[20]+1.2,.12,.5); klopfer(L[21]+.02,.22); schleif(L[22]+.1,.6,.16); schleif(L[22]+.8,.6,.14)
for t in(G(23,1)+.35,G(24,1)-.05): f(snap(),t,.22); f(flt(slap(),'low',1800),t,.28); f(motor(1.6,54),t,.10)
f(boom(2.4,31,1.8),G(23,1)+.35,.34); f(boom(2.4,29,1.6),G(24,1)-.05,.42)
