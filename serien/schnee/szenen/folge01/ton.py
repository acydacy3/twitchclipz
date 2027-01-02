# Ton Folge 01: Musik setzt auf Satz und Schnitt, Stille ab 41,35, Sprengung SP=42,55 auf dem grossen Einsatz (Schlag 13), wie scene.js
exec(open(H+'/gemeinsam/klang.py').read())
SP,ABG,a1,a2,a3,SCHL=42.55,24.10,.64,6.16,G(5,1)+.06,52.58; P=lambda x,k:x+k*b
# ---------- Musik
schlag(.02,.10); stueck(5,5+a1/b,0); stueck(0,(L[2]-a1)/b,a1); schlag(a1,.10); herzen(a1,L[2],.16)
stueck(5,8,P(a3,-7.0)); stueck(8,12,P(a3,-4)); schlag(a2,.10); schlag(a3,.13); stueck(13,13+(L[6]-a3)/b,a3)
stueck(0,8,L[6]); schlag(L[6],.08); stueck(5,5+(L[9]+.32-P(L[6],8))/b,P(L[6],8)); ticken(L[8],L[9]+.30,.10); herzen(L[7],L[9],.18); schlag(L[9]+.32,.12); stueck(0,(L[10]-L[9]-.32)/b,L[9]+.32)
stueck(8,8+(ABG-L[10])/b,L[10]); stueck(13,13+(L[12]-ABG)/b,ABG); schlag(ABG,.14); schlag(G(11,2),.08)
stueck(0,5,L[12]); stueck(8,8+(G(13,1)+.10-P(L[12],5))/b,P(L[12],5)); schlag(G(13,1)+.10,.12); stueck(20,20+(L[14]-G(13,1)-.10)/b,G(13,1)+.10)
stueck(8,8+(G(14,2)-L[14])/b,L[14]); schlag(G(14,2),.13); stueck(3,8,G(14,2)); stueck(0,(L[15]-P(G(14,2),5))/b,P(G(14,2),5)); schlag(G(14,5)+.14,.08); schlag(G(14,5)+.62,.10)
stueck(8,13,P(41.35,-5)); herzen(L[15],41.3,.20)
stueck(13,13+(L[18]-SP)/b,SP,1.1); schlag(SP,.20); schlag(L[17],.06); schlag(G(17,3),.07)
stueck(0,(SCHL-L[18]-.62)/b,L[18]+.62); schlag(L[18]+.62,.10); herzen(G(18,2),SCHL,.22); schlag(SCHL,.11); stueck(44,46,SCHL)
PEGEL=[(0,a1,-2),(a1,L[2],-7),(L[2],a3,-5),(a3,L[6],-1.5),(L[6],L[7],-7),(L[7],L[9]+.32,-6.5),(L[9]+.32,L[10],-8),(L[10],ABG,-5),(ABG,G(11,2),0),(G(11,2),L[12],-5),(L[12],G(13,1)+.10,-6),(G(13,1)+.10,L[14],-2),(L[14],G(14,2),-4),(G(14,2),L[15],-5),(L[15],41.35,-4),(SP,L[18],1),(L[18]+.62,SCHL,-6),(SCHL,D,-4)]
NAH={L[17]:9,L[11]:10}; RUHE=[(41.33,SP),(L[9]+.20,L[9]+.31)]
# ---------- Raum
szenen([(0,sturmwind,1.1),(L[1],sturmwind,.7),(L[2],sturmwind,1),(L[6],sturmwind,.8),(L[7],sturmwind,1.9),(L[8],dumpf,1),(L[10],sturmwind,.7),(L[11],sturmwind,.9),(G(11,2),sturmwind,.6),(L[12],sturmwind,.35),(L[14],sturmwind,1),(G(14,5),sturmwind,.6),(L[15],sturmwind,.5),(41.35,dumpf,.25),(SP,sturmwind,.8),(G(17,1),sturmwind,1.1),(G(17,3),sturmwind,.5),(L[18],sturmwind,.9),(49.56,dumpf,.5),(G(18,3),sturmwind,.6),(SCHL,sturmwind,.9)])
# ---------- Bilder
lokmotor(0,2.1,.12,34); [f(knirsch(.12),x,.10,-.2) for x in(.05,.42)]; schnee(a1-.05,.62); f(boom(1.4,42,3),a1,.40); f(creak(1.0,58),a1+.1,.16); f(breath(True,.45),a1+.35,.09)
f(whoosh(.5,400,4000),L[1]-.15,.26); f(creak(.8,70),L[1]+.7,.07)
horn(L[2]+.05,.7,.13); lokmotor(L[2],1.85,.30,44); f(whoosh(.5,120,1500),a2-.4,.24); schnee(a2,.46); f(boom(1.9,36,2.4),a2,.42); f(metal(1.2,150),a2+.02,.14); lokmotor(a2+.1,.7,.18,58)
f(slap(),L[4]+.03,.30); lokmotor(L[4],a3-L[4],.30,48); horn(L[4]+.1,.5,.10); f(whoosh(.5,120,1500),a3-.4,.24); schnee(a3,.5); f(boom(2.1,34,2.2),a3,.46); f(metal(1.4,135),a3+.02,.15); [schnee(a3+.25+i*.16,.14,r()) for i in range(4)]
f(whoosh(1.4,120,1400,False),L[6],.18); f(slap(),G(6,1),.22); f(slap(),13.3,.18); f(creak(1.2,52),G(6,3)+.3,.08)
[f(whoosh(.9,250,2600),L[7]+x,.22,p) for x,p in((-.1,-.4),(.7,.4),(1.5,-.3))]; f(creak(1.3,60),L[7]+.6,.14,.4)
f(creak(.9,110),L[8]+.1,.06); f(breath(True,.5),L[8]+.15,.05); glocke(L[9]+.32,.30); [glocke(L[9]+.32+i*.5,.12) for i in(1,2)]
lokmotor(L[10],3.0,.20,52); horn(L[10]+.35,.4,.08); f(creak(.5,90),G(10,2)+.05,.10); [f(knirsch(.15),G(10,2)+.1+i*.21,.10,r()) for i in range(8)]
f(whoosh(1.0,150,2200),L[11]-.05,.28); schnee(ABG,.45); f(boom(2.4,33,1.9),ABG,.46); f(snap(),ABG+.02,.3); f(slap(),G(11,2)+.03,.30); [f(marim(69+i*3,.5),G(11,3)+.14+i*.07,.06) for i in range(4)]
[schaufel(L[12]+.05+i*.37,.16,(-.4,.3)[i%2]) for i in range(5)]; lokmotor(G(12,2),1.6,.24,40); f(metal(1.3,190),G(12,3),.22); f(slap(),G(12,3),.34); f(creak(.9,48),G(12,3)+.1,.24)
f(creak(.5,80),L[13]+.05,.26); f(metal(1.6,120),G(13,1)+.10,.30); f(boom(1.9,36,2.2),G(13,1)+.10,.55); f(whoosh(.35,200,1800),G(13,2)-.05,.2); schnee(G(13,2)+.30,.75); f(boom(2.0,34,2.2),G(13,2)+.30,.60); f(metal(1.1,95),G(13,2)+.32,.18)
f(whoosh(1.35,150,3200),L[14]-.02,.36); f(boom(2.4,31,1.8),G(14,2),.44); [f(tick(1.3),G(14,3)+i*.055,.10) for i in range(8)]; f(slap(),G(14,4),.25)
for x,g in((G(14,5)+.14,.34),(G(14,5)+.62,.5)): f(metal(.9,410),x,g*.6); f(slap(),x,g); f(hack(.7),x,g*.5)
[f(knirsch(.16),L[15]+.1+i*.28,.14,(-.3,.3)[i%2]) for i in range(7)]; f(slap(),G(15,1)+.02,.34); f(creak(.6,66),L[15]+.5,.07); schnee(G(15,2)+.45,.26); f(breath(True,.5),41.55,.05)
f(creak(.25,120),42.2,.16); f(snap(),42.45,.30); sprengung(SP)
[f(tick(.8),G(17,1)+i*(G(17,3)-G(17,1))/6.12,.34) for i in range(6)]; lokmotor(G(17,3),L[18]-G(17,3),.30,46); horn(G(17,3)+.25,.7,.16)
[f(flt(slap(),'low',900),G(17,4)+.35+i*.19+(.07 if i%2 else 0),.34) for i in range(6)]; [f(slap(),x,.14) for x in(G(17,3)+.3,)]
f(rausch(.62,90,2600,0)[::-1].copy(),L[18],.36); f(boom(1.8,38,2.4),L[18]+.62,.45); [f(tick(1.6),L[18]+i*.2,.2) for i in range(3)]
f(telefon(),49.56,.13); f(whoosh(.5,200,1600),G(18,3)-.1,.12); [f(snap(),G(18,4)+.1+x,.10,r()) for x in(0,.16,.31,.5,.66,.9)]
[f(sq(40,.05,.5,40),53.06+x,.03) for x in(0,.12,.3)]; f(boom(1.8,34,2),SCHL,.30)
