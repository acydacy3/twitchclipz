# Ton Folge 2: Werkzeug und Seil. G(i,j) wie im Bild; hiebe/wurf nutzen dieselben Takte wie scene.js (HP=.52, WP=.72)
HP=.52; WP=.72
szenen([(0,schlucht),(G(2),still),(G(3),schlucht),(G(3,2),nacht),(G(6),still),(G(6,2),nacht),(G(9),schlucht),(G(11,1)+.1,weite),(G(11,2),schlucht)])
def hieb(t,g=.34): f(hack(rng.uniform(.9,1.12)),t,g,-.15); f(flt(slap(),'low',1200),t,g*.6,-.15); [f(stein(rng.uniform(1.3,1.9)),t+.12+rng.uniform(0,.22),.05,r()) for _ in range(2)]
def hiebe(a,b,g=.34):
    x=a+HP
    while x<b-.03: hieb(x,g); x+=HP
def wirf(t,d,g=1): f(whoosh(min(.5,d*.55),300,2600),t+d*.12,.26*g,.2); f(flt(slap(),'low',800),t+d*.93,.34*g,.1); f(brush(.14,4000),t+d*.93,.12*g)
def seilknarz(t,d=.7,g=.24): f(flt(creak(d,52),'low',1500),t,g,.2)
# 0-2 Messer, Hand, Inventar
hieb(.02,.5); hiebe(.02,G(0,2)-.05,.46); hieb(G(0,2)-.05,.46); hiebe(G(0,2)-.05,G(1),.38); anzeige(G(0,2)+.05)
alarm(G(1)+.1); f(boom(1.5,38,2.4),G(1),.4); herz(G(1),G(2)-.2); anzeige(G(1,1))
f(pluck(74,.5,.3),G(2),.12); f(hack(),G(2)+.05,.12); fehl(G(2,1)+.2); f(pop(),G(2,2)+.02,.16); f(paper(),G(2,2)+.10,.16); f(pop(260,900),G(2,3),.14)
# 3-5 hacken bis in die Nacht, Staub, Beine
for a,b in ((G(3),G(3,1)),(G(3,1),G(3,2)),(G(3,2),G(4))): hieb(a,.36); hiebe(a,b,.34)
f(rausch(G(5)-G(4),1800,6500,.8),G(4),.07,-.2); anzeige(G(4,1)+.3); fehl(G(4,2)+.1); zug(G(4,2)+.3,.2)
f(brush(.2,3500),G(5,1),.16); f(stein(.8),G(5,1)+.25,.2,.2); atem(G(5),G(6)-.2,.15,1.0); anzeige(G(5,2))
# 6-7 Seil, Fehlwuerfe
f(pluck(69,.6,.3),G(6),.13); f(brush(.25,3500),G(6)+.05,.14); f(sq(76,.08,.5,18),G(6,2)+.3,.05)
wirf(G(6,3)+.05,G(7)-G(6,3)-.4,1.2); fehl(G(6,5)+.45)
n=int((G(8)-.15-G(7))/WP); [wirf(G(7)+i*WP,WP,.9) for i in range(n+1) if G(7)+(i+.9)*WP<G(8)]; [f(sq(57+i%5,.06,.5,22),G(7)+i*(G(7,3)-G(7))/10,.05,.4) for i in range(10)]; alarm(G(7,3))
# 8 haelt, er sitzt
f(snap(),G(8)+.33,.4,.2); f(hack(.7),G(8)+.35,.22,.2); seilknarz(G(8)+.4,.6,.3); f(boom(1.6,40,2.2),G(8)+.35,.4); seilknarz(G(8,1)+.4,1.0,.26); f(breath(False,1.5),G(8,3)+.2,.24); anzeige(G(8,3)+.1)
# 9-10 Flaschenzug
anzeige(G(9)+.05); [f(hack(.8+.08*i),G(9)+.35+i*(G(10)-G(9)-.5)/6,.12,-.2) or f(brush(.16,3500),G(9)+.25+i*(G(10)-G(9)-.5)/6,.10) for i in range(6)]
f(pressen(.9),G(10)+.15,.26); f(pressen(.9),G(10,2),.28); f(pressen(.8),G(10,3)+.1,.24); seilknarz(G(10)+.1,1.3,.32); seilknarz(G(10,2)-.1,1.2,.36); f(mahlen(.8),G(10,3),.16,-.4); fehl(G(10,4)+.55); zug(G(10,4)+.7,.2,.7)
# 11-13 Stimmen, Stille, Ratte
stimme=lambda p,d:norm(flt(np.sign(np.sin(2*np.pi*np.cumsum(p*(1+.12*np.sin(2*np.pi*1.7*T(d))))/SR))*(.5+.5*np.sin(2*np.pi*4.3*T(d))),'band',[350,1100]))*hu(d,.15,.25)
zug(G(11),.3,.4); [f(stimme(p,.8),G(11,1)-.25+i*.45,.07,(-.4,.3,0)[i]) for i,p in enumerate((150,205,170))]
[f(x,G(11,2)+.05,g) for x,g in((whoosh(.6,500,2600),.14),(boom(1.2,46,3),.25))]
f(rausch(1.5,500,2400,1.2),G(11,2)+.5,.05)
herz(G(12)+.1,G(12,2)-.1,1.0,.30); [f(brush(.07,5200),G(12,2)+x,.22,.5) for x in(.05,.17,.24,.48,.55,.72,.80)]; f(stein(1.6),G(12,2)+.62,.16,.5)
[f(brush(.05,6000),G(13)+x,.14,.4) for x in(.05,.14,.3)]; f(pop(700,1500,.07),G(13)+.1,.12)
quiek=lambda:norm(np.sin(2*np.pi*np.cumsum(2900+900*np.sin(np.pi*T(.10)/.10))/SR)*np.sin(np.pi*T(.10)/.10))
f(quiek(),G(13,1)+.35,.07,.1); f(quiek(),G(13,1)+.52,.05,.1)
folgeM(0,G(3),ENG,.5); puls(.02,G(1),26,.26,.26); puls(G(3),G(4),26,HP/2,.22); folgeM(G(3),G(6),MOLL,.45); puls(G(6,2),G(8),28,.18,.24); folgeM(G(6),G(8),ENG,.42); folgeM(G(8),G(9),HELL[:2],.40,1500); folgeM(G(9),G(10),MOLL[2:],.42); puls(G(10),G(10,4),26,.2,.28); folgeM(G(10),G(11),ENG,.45); M(G(11),G(12),HELL[2],.32,1500); M(G(13),D,MOLL[0],.4); motiv(G(13,1)+.5,.12)
