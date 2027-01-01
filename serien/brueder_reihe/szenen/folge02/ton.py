# Ton Folge 02 „Elbe“. Ohne E2: erster starker Einsatz erst auf „Nebel“ (55 %). Stille bei Satz 10 und 11, EINSCHLAG auf „Nebel“. Der Badesee klingt wie aus einem Kofferradio.
exec(open(H+'/gemeinsam/klang.py').read())
W=json.load(open(f'{H}/../words/short_{NR}.json')); W=W.get('words',W) if isinstance(W,dict) else W; E=next(w['start'] for w in W if str(w.get('word',w.get('text',''))).strip('.')=='Nebel'); P=lambda k:E+k*b
SEE=G(6,3); ENDS=G(9,0)-.02
# ---------- Musik A
stueck(0,5,P(-49),1.2); stueck(0,8,P(-44)); stueck(13,21,P(-36),1,tp(430)); herzen(P(-36),P(-28),.12); stueck(21,27,P(-28),1,tp(300)); stueck(5,8,P(-22),1,tp(900))
stueck(13,16,P(-19),1,funk); stueck(16,18,P(-16),1,tp(480)); herzen(P(-16),P(-14),.14); stueck(8,13,P(-14)); ticken(P(-14),ENDS,.06); lege(anlauf(1.3),ENDS-1.3,.07)
stueck(13,25,E); schlag(E,.13); stueck(25,31,P(12)); ticken(L[15],P(18),.07); stueck(8,11,P(18)); stueck(34,36,P(21)); stueck(0,5,P(23),1,tp(1200)); stueck(0,5,P(28),1,tp(1200)); stueck(0,5,L[19],1.1); stueck(13,18,L[19],.5,tp(260)); schlag(L[19],.10); herzen(L[20],D-.5,.12)
PEGEL=[(0,P(-44),-6),(P(-44),P(-36),-7),(P(-36),P(-28),-6),(P(-28),P(-22),-7),(P(-22),SEE,-8),(SEE,P(-16),-6),(P(-16),P(-14),-8),(P(-14),ENDS,-3.5),(E,P(7),1),(P(7),P(12),-2),(P(12),P(18),-3.1),(P(18),P(21),-5),(P(21),P(23),-3.1),(P(23),L[18],-11),(L[18],L[19]-.25,-13),(L[19],D,-4)]
NAH={L[11]:5}; RUHE=[(ENDS,E),(SEE-.05,SEE),(G(18,2)+1.05,L[19])]
# ---------- Raum
def fluss(a,c,g=1): d=c-a+.25; t=T(d); f(norm(flt(nz(d),'band',[150,1500])*(1+.5*np.sin(2*np.pi*.45*t)+.3*np.sin(2*np.pi*1.1*t)))*hu(d,.08,.12),a,.10*g); [f(rausch(.5,300,1900,7),a+x,.055*g,r()) for x in np.arange(.3,max(.31,d-.5),.85)]
def boot(a,c,g=1): fluss(a,c,.8); f(motor(c-a+.2,33),a,.20*g); f(motor(c-a+.2,49.5),a,.06*g)
def tief(a,c,g=1): d=c-a+.15; t=T(d); f(norm(flt(nz(d),'low',280)*(1+.4*np.sin(2*np.pi*.7*t)))*hu(d,.05,.1),a,.26*g); f(bubbles(d,int(13*d),240,900),a,.11*g,.2); f(flt(motor(d,31),'low',160),a,.14*g)
def strand(a,c,g=1): fluss(a,c,.55); d=c-a+.2; t=T(d); f(norm(np.sin(2*np.pi*4300*t)*(np.sin(2*np.pi*2.3*t)>.55)*(.5+.5*np.sign(np.sin(2*np.pi*38*t))))*hu(d,.2,.2),a,.011,.5)
def sonne(a,c,g=1): d=c-a+.1; f(rausch(d,500,5000,1.2),a,.10); [f(marim(m,.5),a+x,.035,p) for x,m,p in((.25,91,-.5),(.42,95,-.5),(.95,93,.5),(1.1,96,.5))]; f(bubbles(d,7,500,1400),a,.05)
def grau(a,c,g=1): d=c-a+.25; t=T(d); f(norm(flt(nz(d),'band',[200,900])*(1+.3*np.sin(2*np.pi*.4*t)))*hu(d,.1,.15),a,.09*g); f(flt(motor(d,33),'low',150),a,.16*g)
szenen([(0,boot,.7),(L[1],boot,.8),(L[2],boot,.7),(G(2,2),fluss),(L[3],boot,1.2),(L[4],fluss),(L[5],tief),(G(5,2),fluss,1.8),(L[6],tief,.7),(SEE,sonne),(L[7],fluss),(L[8],boot),(L[9],fluss,.55),(L[11],boot,.5),(E,grau),(L[13],grau,1.5),(L[14],grau),(G(14,2),fluss,1.2),(L[16],strand),(L[20],strand,.8)])
# ---------- Licht, Anzeige
def klack(t,g=.3): f(snap(),t,g); f(flt(slap(),'low',1800),t,g*1.1); f(motor(1.1,54),t,.06)
def streif(t,d=1.2,g=.22,p=0): f(whoosh(d,130,1300),t,g,p)                                             # der Lichtkegel zieht vorbei
klack(.03,.20); f(boom(2.4,31,1.8),.03,.40); streif(.05,1.4,.30,-.5); zug(.50,.14,.5); streif(L[1]-.1,1.6,.24,-.4); anzeige(.12); alarm(L[1]+.02); f(boom(1.8,36,2.4),L[1],.26)
f(boom(2.2,33,2),L[2],.34); anzeige(L[2]+.05); streif(L[2]+.2,2.0,.14,.3); [f(rausch(.45,350,2600,7),G(2,2)+x,.17,(-.3,.3)[i%2]) for i,x in enumerate((.1,.55,1.0))]; f(pop(300,900),G(2,4),.07)
f(whoosh(1.0,120,1800),G(3,1)-.45,.38,.2); f(boom(1.8,34,2.2),L[3],.30); f(creak(.7,60),G(3,2)+.15,.10,.5); f(creak(.6,52),G(3,3)+.35,.08,.5)                             # Lampe dreht sich in der Halterung
f(whoosh(.4,300,2000),L[4]+.1,.10); f(whoosh(.7,90,700),L[5]-.1,.34); f(bubbles(.8,26,300,1200),L[5],.26); f(rausch(.9,150,2400,3),G(5,2),.34); f(creak(.8,44),G(5,2)+.25,.14,.4)
f(rausch(.6,200,3000,5),L[6],.20); f(creak(.5,70),L[6]+.5,.08); f(bubbles(.5,14,300,1100),G(6,2)-.05,.18); f(boom(1.2,48,3.5),G(6,2),.20)
f(whoosh(.35,400,4000),SEE-.3,.16); f(whoosh(.5,200,2400,False),L[7]-.15,.22); f(boom(2.6,29,1.6),L[7],.42); f(snap(),G(7,0)+.05,.08); f(pop(260,800),G(7,1),.06)
f(creak(1.4,46),L[8]+.05,.13,.4); streif(L[8]+.1,1.9,.34,.2); alarm(G(8,2))
# ---------- Stille: nur Wasser, Herz, Motor von fern
f(motor(E-L[9],31),L[9],.10,-.4); streif(L[9]+.1,1.5,.13); fehl(G(10,0)+.16); fehl(G(10,1)+.16); herz(G(9,1)+.3,G(10,2),.72,.20); herz(G(10,2)+.02,E-.55,.56,.42); zug(G(10,2)+.50,.20,.8); alarm(G(10,2)+.35); f(whoosh(.9,140,1200),E-.92,.24)
# ---------- Nebel
f(rausch(2.6,160,5200,1.3),E,.34); f(whoosh(1.3,180,4200),E-.05,.30); f(breath(False,1.1),E+1.05,.12); f(flt(boom(2.6,28,1.4),'low',300),E,.45)
f(flt(whoosh(1.5,120,800,False),'low',900),L[12]+.05,.26,-.4); f(flt(creak(1.2,30),'low',700),L[13]+.3,.14,.3); breath_=f(breath(False,.9),G(13,1)+.5,.10)
klack(G(14,1)-.10,.30); f(boom(2.0,32,2),G(14,1)-.08,.40); streif(G(14,1),1.2,.26,.5); alarm(G(14,1)+.04)
[f(rausch(.40,350,3000,7),G(14,2)+x,.22,(-.3,.3)[i%2]) for i,x in enumerate(np.arange(.1,2.2,.49))]; anzeige(G(14,3)); atem(G(14,2)+.3,L[15],.08,.9)
# ---------- Zeitraffer, Ufer
[f(snap(),L[15]+.1+i*.085,.05*(.6+.4*(i%2)),(-.3,.3)[i%2]) for i in range(int((G(15,2)+.5-L[15]-.1)/.085))]; [streif(L[15]+.1+i*.5,.6,.16,(-.6,.6)[i%2]) for i in range(3)]; f(marim(81,.9),G(15,2)+.55,.12); f(marim(88,1.0),G(15,2)+.63,.10)
for i,x in enumerate(np.arange(L[16]+.1,L[17]-.15,.36)): f(rausch(.42,280,2800,7),x,.22-.012*i,(-.35,.35)[i%2]); f(flt(schritt(),'low',1200),x+.02,.08+.015*i,(-.35,.35)[i%2])
f(norm(flt(nz(1.2),'band',[200,1400])*hu(1.2,.2,.4)),G(16,2)+.1,.12,.5); breath_=f(breath(False,1.0),G(16,3)+.35,.12)
f(snap(),L[17]+.03,.34); f(boom(1.6,40,2.6),L[17]+.30,.24); geher(L[17]+.3,L[17]+1.3,.5,.07); atem(L[18]+.1,G(18,1),.06,.8)
f(breath(False,1.0),L[19]+.30,.13); [f(pluck(m,1.6,.5),L[19]+.02+i*.07,.06,-.3+.3*i) for i,m in enumerate((74,78,81))]; anzeige(L[19]+.01)
f(boom(2.8,28,1.4),L[20],.46); f(wind(D-L[20],200,1100),L[20],.10); f(flt(creak(1.3,38),'band',[500,3000]),L[20]+.5,.07,.5)
