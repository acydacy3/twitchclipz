# 14 Einstellungen als reine Funktion der Zeit. Schnitte und Schlaege aus ../zeiten.js.
import re, os, json
from welt import *
Z=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','zeiten.js')).read()
SCHNITT=json.loads(re.search(r'SCHNITT=(\[.*?\]);',Z).group(1)); DROP=float(re.search(r'DROP=([\d.]+)',Z).group(1)); pi=np.pi
def beat(t,a=.17):
    """sanfter Puls auf jedem Schlag; die wenigen grossen Lichtmomente (1,38 / 3,82 / 8,10 / 14,81) stehen in den Szenen"""
    k=int(np.floor((t-.16)/.6105+1e-6))
    return 0. if k<0 or 7.48<t<8.09 else (.6 if k>=13 or k in(2,4,6) else .3)*ex(t-S(k),a)
def lerp(a,b,k):
    if callable(a): return lambda i:tuple(x+(y-x)*k for x,y in zip(a(i),b(i)))
    if isinstance(a,(tuple,list)): return tuple(lerp(x,y,k) for x,y in zip(a,b))
    return a+(b-a)*k
def misch(p,q,k): return {n:lerp(p[n],q[n],k) if n in p and n in q else p.get(n,q.get(n)) for n in {**p,**q}}
sw=lambda a,b,t:float(ss(a,b,np.float64(t)))
flick=lambda t,s=0:.86+.08*np.sin(t*23+s)+.06*np.sin(t*37+s*3)
# ---------- Gangarten: Fuss steht am Boden, solange er traegt (Tempo = Schritt/(Traganteil*Dauer)) ----------
def fuss(p,L,duty,h,vor=0.,beuge=.9):
    p=p%1
    if p<duty: q=p/duty; return (vor+L*(.5-q),0.,.55*sw(.72,1,q))
    q=(p-duty)/(1-duty); return (vor-L*.5+L*(q*q*(3-2*q)),h*np.sin(pi*q)**.9*(1.15-.5*q),.55*(1-sw(0,.12,q))+beuge*np.sin(pi*min(q*1.25,1))*(1 if q<.8 else 0)-.22*sw(.75,1,q))
def trab(ph,L=1.7,h=.42,hoch=0.):
    c=np.cos(4*pi*ph); return dict(fL=fuss(ph,L,.5,h,.12),hR=fuss(ph+.04,L,.5,h*.85,.18),fR=fuss(ph+.5,L,.5,h,.12),hL=fuss(ph+.54,L,.5,h*.85,.18),z=-.10+.05*c,sp=(.02*c,-.03*c,.02),sy=(.05*np.sin(2*pi*ph),.05*np.sin(2*pi*ph),0),yaw0=-.06*np.sin(2*pi*ph),hp=-.10-.03*c,kopf=(0,.04+hoch,0),schulterL=.14*np.cos(2*pi*ph),schulterR=-.14*np.cos(2*pi*ph),schwanz=lambda i:((-.30 if i==0 else .10),.10*np.sin(2*pi*ph-i*.55)),ohr=(.18,.18),zu=(.2,.2),pup=.6)
V_TRAB=lambda L,T:L/(.5*T)
def galopp(ph,L=2.3,h=.75):
    d=.27; e=np.cos(2*pi*(ph-.40)); q=np.cos(4*pi*(ph-.40)); g=1-(e+1)/2
    return dict(hL=fuss(ph,L,d,h*.8,.55,1.1),hR=fuss(ph-.09,L,d,h*.8,.55,1.1),fL=fuss(ph-.48,L,d,h,.05,1.3),fR=fuss(ph-.60,L,d,h,.05,1.3),z=-.10+.15*q,pitch=.02+.30*g-.05*e,sp=(-.20*g+.07*e,-.24*g+.05*e,-.10*g+.03),hp=-.22+.16*g,kopf=(0,.02,0),schulterL=.20*np.cos(2*pi*(ph-.4)),schulterR=.20*np.cos(2*pi*(ph-.4)),schwanz=lambda i:((-.10-.12*e if i==0 else .05+.05*np.sin(2*pi*ph-i*.6)),.05*np.sin(2*pi*ph-i*.5)),ohr=(.55,.55),zu=(.22,.22),pup=.45)
V_GAL=lambda L,T:L/(.27*T)
SPRUNG=dict(fL=(2.05,2.35,-.5),fR=(1.75,2.05,-.3),hL=(-1.45,.95,1.5),hR=(-1.75,1.15,1.6),z=.75,pitch=.30,sp=(.02,-.02,-.02),hp=-.10,kopf=(0,.10,0),schulterL=.24,schulterR=.24,schwanz=lambda i:((.10 if i==0 else -.05),.04),ohr=(.35,.35),zu=(.02,.02),pup=.35)
STEH=dict(fL=(0,0,0),fR=(.10,0,0),hL=(.05,0,0),hR=(-.15,0,0),z=-.06,sp=(0,0,0),hp=0.,kopf=(0,0,0),pitch=0.,schwanz=lambda i:((-.75 if i==0 else .14),.10),ohr=(0,0),zu=(.16,.16),pup=.6,schulterL=0,schulterR=0,maul=0.)
HAENG=dict(fL=(.30,.30,1.2),fR=(.38,.22,1.3),hL=(.80,.42,.5),hR=(.68,.50,.6),z=0.,pitch=.40,sp=(-.26,-.24,-.10),hp=-.42,kopf=(0,-1.02,0),schwanz=lambda i:((1.0 if i==0 else .42),.05),ohr=(.35,.35),zu=(.25,.25),pup=.8)
HOCK=dict(fL=(-.05,0,0),fR=(.05,0,0),hL=(.45,0,0),hR=(.38,0,0),z=-.33,pitch=.35,sp=(-.10,-.06,0),hp=.12,kopf=(0,.12,0),schwanz=lambda i:((.15 if i==0 else .05),.32),ohr=(.35,.35),zu=(.08,.08),pup=.85)
KS=.40; F1=(1,.38,.10); BL=(.33,.54,1.); AM=(1.,.62,.34)
class Film:
    def __init__(s,cache):
        s.w=Welt(cache); g=lambda n,a,k,h,sd:Puppe(Katze(n,a,k,h,cache,sd))
        s.mut=g('scarlett','scarlett',False,(85000,75000),1); s.j={a:g('j'+a,a,True,(30000,24000),2+i) for i,a in enumerate(('orange','grau','schwarz','weissorange','gescheckt'))}
        r=np.random.default_rng(3); K=s.mut.k; h=K.d['hr'][:,0]; f=K.d['fr'][:,0]; loc=h-K.hc; m=np.zeros(s.mut.nh); nb=len(f)
        fl=ss(-.25,.35,rausch(loc,3.2,77)+.35*rausch(loc,8.,78)); m[nb:nb+len(h)]=np.clip(fl*.75+.22,0,.88)*r.uniform(.7,1.1,len(h)); m[:nb]=np.clip(ss(-.1,.5,rausch(f,1.4,79))*.6+.12,0,.8); m[nb+len(h):]=.5; s.rm=np.clip(m,0,.9); s.rs=-1; s.r_={}
    def russ(s,k):
        if k!=s.rs: s.mut.russ(s.rm*k); s.rs=k
    def trage(s,o,art,yaw,pend=0.,pose=HAENG,kipp=.95,tief=.20):
        """haengt ein Junges mit dem Nackenfell ins Maul"""
        p=s.j[art]; p.zeig(True); m=o['maulp']; R=rz(yaw)@rx(pend)@ry(kipp); k=p.k.stellen(pose,R,np.zeros(3),KS); return p.stelle({**pose,'zug':(m,1.)},R,m-A([0,0,tief])-k['nack'],KS)
    def bild(s,t):
        """Teilbilder von Bild t: [(Funktion, Oberkante, Hoehe)]"""
        i=max(k for k,c in enumerate(SCHNITT) if t>=c-1e-6)
        return [(s.s2oben,0,1065),(s.s2unten,1315,605)] if i==1 else [(getattr(s,'s%d'%(i+1)),0,1920)]
    def grund(s,t,innen,aussen,russ,himmel=1.,seite=0):
        w=s.w; w.neu(t,innen,aussen); [setattr(o,'hide_render',True) for o in w.kisten if o.location.y*seite>0]; s.mut.zeig(True); [p.zeig(False) for p in s.j.values()]; s.russ(russ); w.himmel.inputs[1].default_value=himmel; w.glueh(t>=DROP-1e-6); w.m['glutholz'].node_tree.nodes['glut'].outputs[0].default_value=4+7*beat(t); return w
    def torfeuer(s,w,t,st=1.,hoch=1.,frei=0.):
        r=np.random.default_rng(8)
        for k in range(9):
            y=-8+2.*k; x=-3.5-7*r.random(); a,b,c,d=r.random(4)
            if abs(y)>=frei: w.feuer((x,y+a*1.4-.7,-.3),8+4*b,(12+7*c)*hoch,st*(.8+.5*d),k%3,k%2)
        for k in range(4): w.feuer((-17,-7+4.6*k,-.3),11,19*hoch,st*.8,k%3,k%2)
    # 1: sie kommt aus Rauch und Glut auf uns zu, auf 1,38 schlaegt das Feuer aus dem Tor
    def s1(s,t):
        w=s.grund(t,True,True,.35); b=beat(t); T=.52; L=1.55; v=V_TRAB(L,T); x=9.+v*t*.92; auf=sw(1.36,1.46,t)*(1-.35*sw(1.5,2.3,t)); p=trab(t/T,L*.92,hoch=.05); p.update(pup=.55,blick=(0,.02))
        w.kam((23.2+8.6*t/2.6,1.9-1.3*sw(0,2.6,t),1.0),(5,.2,2.4+.25*sw(1.2,2.6,t)),27,(x+1.9,0,2.5),.30,ruck=.8*ex(t-1.38,.22)); st=(.8+.15*b+.8*auf)*flick(t)
        o=s.mut.stelle(p,np.eye(3),(x,0,0)); s.trage(o,'orange',.95,.16*np.sin(2*pi*t/T),tief=.30); s.torfeuer(w,t,st,.85+.4*auf)
        if auf>.02: [w.feuer((1.2,-7.5+5*k,14.5-3.5*(1-auf)),7.5,13*auf,1.5*auf,k%3,k%2,min(1,auf*2)) for k in range(4)]
        r=np.random.default_rng(2)
        for k in range(8): w.rauch((1+2.*k,(-1)**k*(3+r.uniform(0,6)),2+r.uniform(0,7)),13+5*r.random(),(.05+.30*auf,.035+.07*auf,.050-.02*auf),.62*(1-sw(0,2.2,t)*.55)*(1 if k<5 else .5),r.random()*6)
        for k in range(3): w.rauch((9,(-9,9,0)[k],16+2*k),17,(.018,.030,.065),.8,k)
        w.strahl((-1.5,0,8),52,(1.,.30,.06),.10+.1*b+.45*auf)
        w.lampe((x-9,1,8),(x,0,2.2),7500*st,F1,6); w.lampe((x+3,-9,9),(x,0,2),3400,BL,6); w.lampe((x+7,4,5),(x,0,2.6),800,(.75,.82,1.),4); w.lampe((12,-26,22),(0,-4,14),9000,BL,8); w.lampe((-2,0,9),(14,0,0),9000*st,F1,9)
        w.glut(190,(-3,-9,0),(20,9,1),8,1.7,1,.05,wind=(4,0)); w.glut(40,(x-1,-3,0),(x+4,4,2),6,1.8,2,.04); w.stoss(1.38,(0,0,16),150,20,6,.07); w.stoss(1.38,(-1,0,3),90,20,7,.06,richt=(1,0,.4)); w.fertig()
    # 2 oben: vier Junge drinnen, auf 3,82 kracht der Balken; unten: draussen laeuft sie mit dem ersten
    def s2oben(s,t):
        w=s.grund(t,True,False,.35,.05,1); s.mut.zeig(False); b=beat(t); u=t-2.6; f=S(6); nah=sw(2.6,5.0,t); sch=ex(t-f,.35)
        w.kam((-49.6-.35*u,.5+.45*u,2.5),(-56.8,1.95,1.25),38,(-56.5,1.9,1.1),.28,hoch=-.02,ruck=.75*ex(t-f,.2)); st=(.9+.4*b+.9*sch)*flick(t)
        for k,(n,x,y,yaw) in enumerate((('grau',-56.4,.55,.10),('weissorange',-57.1,1.45,-.05),('schwarz',-56.5,2.45,-.12),('gescheckt',-57.2,3.35,-.35))):
            z=.03*np.sin(t*38+k*2); p={**HOCK,'z':HOCK['z']-.18*sch,'kopf':(.25*np.sin(t*2.2+k*1.9)*(1-sch)+.05,.22+.10*np.sin(t*3+k)-.35*sch,z),'sy':(0,0,z*.4),'zu':(.05+.6*sch,)*2,'ohr':(.25+.6*sch,)*2,'maul':.22*max(0,np.sin(t*4.2+k*2.3))**3,'blick':(0,.12)}
            s.j[n].zeig(True); s.j[n].stelle(p,rz(yaw),(x,y,.25),KS)
        r=np.random.default_rng(12)
        for k in range(6): w.feuer((-63.5+r.random(),-8+3.2*k,-.2),7,10+5*r.random()+4*nah,st*1.1,k%3,k%2)
        for k in range(3): w.feuer((-60+1.6*nah,-5.5+1.8*k+1.2*nah,0),4.4,5.5+4.5*nah,st,(k+1)%3,k%2); w.feuer((-59+1.4*nah,9-1.7*k-1.*nah,0),4.4,5+5*nah,st,k,k%2)
        q=t-f; fall=min(max((q+.42)/.42,0),1)**2; w.balken((-59.6,1.2,11*(1-fall)+3.1),(1.1,15,1.1),(.42+.28*(1-fall),0,.12))
        if q>0: w.feuer((-59.2,2.5,3.1),5.5,3.5+3*sw(0,.5,q),st*1.2,1); w.feuer((-59.2,-1,2.1),5,4,st,2)
        for k in range(5): w.rauch((-55+r.uniform(-4,2),-5+3.4*k,5.2+r.random()*3-1.7*nah),8.5,(.16+.08*b,.055+.03*b,.022),.55+.35*nah,k*1.3)
        w.lampe((-61,(-4 if q<0 else 7),6),(-56.5,2,1),2600*st*(1+1.*sch),F1,4); w.lampe((-49.5,-2,5),(-56.5,2,1),330*st,(1,.55,.28),4); w.lampe((-48,5,4),(-56.5,2,1),130,BL,5)
        w.glut(120,(-62,-7,0),(-51,9,1),5,1.6,3,.035); w.stoss(f,(-59,1.5,3.2),170,13,9,.045,leben=1.0); w.fertig()
    def s2unten(s,t):
        w=s.grund(t,True,True,.35); b=beat(t); T=.50; L=1.6; v=V_TRAB(L,T); y=5.5-v*(t-2.6)*.72; p=trab(t/T,L*.72); p['kopf']=(-.42*sw(3.75,4.05,t),.05,0)
        o=s.mut.stelle(p,rz(-pi/2),(11,y,0)); s.trage(o,'orange',.35,.14*np.sin(2*pi*t/T)); w.kam((23.5,y-1.6,1.7),(11,y-1.3,2.0),50,(11,y,2.4),.25,hoch=0.,ruck=.4*ex(t-S(6),.2)); st=(.95+.3*b)*flick(t)
        s.torfeuer(w,t,st,1.1); w.strahl((-1.5,0,8),46,(1.,.36,.09),.25+.3*b); w.lampe((-1,y*.4,7),(11,y,2),9500*st,F1,7); w.lampe((22,y-7,8),(11,y,2),3000,BL,6); w.lampe((21,y+6,4),(11,y,2),600,(.75,.82,1),5)
        for k in range(3): w.rauch((4,-9+9*k,7),15,(.08,.045,.045),.5,k)
        w.glut(110,(-2,-10,0),(15,10,2),7,1.6,4,.05); w.fertig()
    # 3: sie legt das Junge ab, hebt den Kopf; kalte Strasse, der Schlag 5,65 wirft ihren Schatten herum
    def s3(s,t):
        w=s.grund(t,True,True,.4); u=t-5.04; b=beat(t)+.6*ex(t-S(9),.2); ab=sw(-.30,.36,u); hoch=sw(.52,1.02,u); los=sw(.36,.46,u); tief=ab*(1-hoch); R=rz(-pi/2-.35); wo=(17.,2.6,0)
        unten=dict(STEH,pitch=-.14,z=-.30,sp=(-.04,-.06,-.06),hp=-1.08,kopf=(.10,-.62,0),fL=(.35,0,0),fR=(.15,0,0)); p=misch(dict(STEH,hp=-.15),unten,tief); p.update(maul=.30*los*(1-hoch)+.17*(1-los),zu=(.5*tief+.16*(1-tief),)*2,kopf=lerp(p['kopf'],(.55,.16,0),hoch*sw(.8,1.2,u)),ohr=(.1,.1))
        o=s.mut.stelle(p,R,wo); k=sw(-.05,.34,u); lieg={**HOCK,'z':-.30,'pitch':.12,'kopf':(.5,.25,0),'zu':(.1,.1)}
        if u<.42: s.trage(o,'orange',.25-.1*k,0,misch(HAENG,lieg,k),1.0*(1-k))
        else: q=s.ablage(3,{**unten,'maul':.17,'zu':(.5,.5)},R,wo,'orange',lieg,rz(.15)); s.j['orange'].zeig(True); s.j['orange'].stelle({**lieg,'kopf':(.5+.5*hoch,.25+.25*hoch,.03*np.sin(t*3))},rz(.15),q,KS)
        w.kam((25.2-.7*sw(5.04,6.27,t),-2.6+.7*sw(5.04,6.27,t),1.25+.35*hoch),(17,1.35,1.35+.55*hoch),35,(17.3,.2,1.8),.22,ruck=.25*ex(t-S(9),.2)); st=(.85+.5*b)*flick(t)
        s.torfeuer(w,t,st,1.1); w.strahl((-1.5,0,8),46,(1.,.36,.09),.2+.3*b); w.lampe((3,(8 if t<S(9) else -7),9),(17,1,1),6000*st,F1,4.5); w.lampe((27,-9,8),(17,1,1),3300,BL,6); w.lampe((26,3,4),(17,0,1.5),420,(.8,.88,1),5)
        for q in range(3): w.rauch((5,-8+8*q,8),15,(.06,.045,.055),.45,q)
        w.glut(90,(-2,-10,0),(20,10,3),5,2.,5,.05); w.fertig()
    def ablage(s,nr,mp,R,wo,art,jp,Rj,tief=.20):
        """Ort, an dem das Junge genau im Maul liegt (Absetzen und Greifen ohne Sprung)"""
        if nr not in s.r_: o=s.mut.k.stellen(mp,R,A(wo,float)); k=s.j[art].k.stellen(jp,Rj,np.zeros(3),KS); s.r_[nr]=o['maulp']-A([0,0,tief])-k['nack']
        return s.r_[nr]
    # 4: Gesicht; Glut in den Augen, ab 7,49 fast dunkel und still
    def s4(s,t):
        w=s.grund(t,False,True,.55); u=t-6.27; d=sw(.12,.62,u); still=sw(7.42,7.62,t); b=beat(t)*(1-still); at=.012*np.sin(t*5)*(1-still); k=1-.88*still; w.himmel.inputs[1].default_value=1-.75*still
        p=dict(STEH,hp=-.02,kopf=(-.62+.70*d,.02+.05*d+at,-.07+.05*d),ohr=(.35-.35*d+.12*still,)*2,zu=(.26-.18*d+.10*still,)*2,pup=.85-.72*sw(.55,1.15,u),blick=(-.20*(1-d),.03),glimm=.10+.10*still)
        o=s.mut.stelle(p,np.eye(3),(17,0,0)); h=o['kopf'][1]; w.kam((h[0]+4.5-.75*sw(6.27,8.1,t),h[1]+.5,h[2]+.10),(h[0]+.1,h[1],h[2]-.12),46,(h[0]+.45,h[1]+.1,h[2]),.19,ruck=.10*b)
        for q in range(7): w.feuer((h[0]+15,-9+3*q,-1),7,12+q%3*2,(2.2+1.6*b)*k,q%3,q%2)
        w.lampe((h[0]+6,h[1]+6.5,2.6),h,1500*(.45+.9*d+.9*b)*k*flick(t),(1,.40,.11),2.6); w.lampe((h[0]-3,h[1]-5,h[2]+4),h,2300*(1-.70*still),BL,3); w.lampe((h[0]+4,h[1]-5,h[2]+1),h,240*k,(.5,.65,1),4)
        for q in range(4): w.rauch((h[0]-7,-6+4*q,3.5),10,(.022,.034,.066),.6,q)
        w.glut(70,(h[0]-8,-6,-1),(h[0]+2.6,6,3),3.2*(1-.6*still),2.4,6,.032,hell=16*(1-.8*still)); w.fertig()
    # 5 DROP: Sprung durch die Feuerwand, die Welt schlaegt von kalt auf gluehend um
    def s5(s,t):
        w=s.grund(t,True,True,.55); u=t-DROP; x=3.4-13.5*u; p=dict(SPRUNG); g=np.sin(pi*min(u/.61+.18,1)); p.update(z=.35+1.15*g,pitch=.38-.75*u,kopf=(-.18,-.05,0)); o=s.mut.stelle(p,rz(pi),(x,0,.3)); st=(.95+1.3*ex(u,.10))*flick(t)
        w.kam((x-7.9+1.6*u,3.6-1.2*u,1.0),(x-.4,.1,2.7),24,(x-1.6,0,3.3),.35,roll=.10-.12*u,ruck=1.4*ex(u,.18)); r=np.random.default_rng(31)
        for k in range(12): w.feuer((3.2+2.5*r.random()-6*u*(k%2),-10+1.85*k,-.5),6.5,11+7*r.random(),st*.9,k%3,k%2)
        for k in range(3): w.feuer((x-2.2-.8*k,(-3.6,4.6,-5.4)[k],-.6),3.6,(3.4+2*r.random()),st*.8,k,k%2,.9)
        w.strahl((3,0,4.5),60,(1.,.36,.08),.30+.8*ex(u,.12)); [w.rauch((x+4,-7+5*k,9),12,(.16,.05,.015),.45,k) for k in range(4)]
        w.lampe((x+4.5,-2,5),(x,0,2.5),7500*st,(1,.40,.11),5); w.lampe((x-6,5,5),(x-1,0,2.8),1500+2500*ex(u,.12),AM,4); w.lampe((x-7,-6,6),(x,0,3),700,BL,4)
        w.glut(160,(x-8,-7,0),(x+5,8,4),7,1.2,7,.05,wind=(-9,0)); w.stoss(DROP-.05,(2,0,3.5),300,30,8,.055,hell=20,richt=(-.25,0,.3),leben=1.1); w.ring(DROP-.03,(1.,0,.25),26,8); w.fertig()
    # 6: Pfoten; jeder Aufsatz wirft Funken und einen Ring, hinter ihr schlaegt Glutholz ein
    def s6(s,t):
        w=s.grund(t,True,False,.6,.05,1); u=t-8.71; T=.40; L=2.2; v=V_GAL(L,T); x=-8-v*u; p=galopp(u/T+.50,L,.8); o=s.mut.stelle(p,rz(pi),(x,0,0)); st=(1.1+.6*beat(t))*flick(t)
        w.kam((x-2.6-1.0*u,6.9,.75),(x-.35,0,.95),28,(x-.4,.3,.9),.30,hoch=.10,roll=-.07,ruck=.75*beat(t)+.2)
        for k in range(8): w.feuer((-10-4.5*k,-7.2+(k%3)*.7,-.2),6,8+3*(k%3),st*1.1,k%3,k%2)
        for k in range(3): w.feuer((x+4+2.4*k,1.8-1.8*k,-.2),3.6,5.2,st,k,k%2)
        q=min(max((u+.05)/.36,0),1)**2; w.balken((-11.5,-1.8,.6+8*(1-q)),(6,.9,.9),(0,.25*(1-q)+.06,.7)); w.stoss(8.71+.31,(-11.5,-1.8,.6),150,14,11,.05); w.ring(8.71+.31,(-11.5,-1.8,.1),15,14)
        w.lampe((x+3,-5,3.5),(x,0,1),2600*st,F1,3.5); w.lampe((x-4,6,4),(x,0,1),420,AM,4); w.lampe((x+2,6,1.5),(x,0,.8),380*st,(1,.5,.2),3); [w.rauch((x+5,-5+4*k,4),8,(.2,.07,.025),.5,k) for k in range(3)]
        w.glut(120,(x-8,-6,0),(x+8,5,.6),4,1.,12,.035,wind=(6,0)); w.stoss(8.71,(-8-1.2,.4,.1),70,10,12,.035); w.ring(8.71,(-9.2,.4,.1),11,15); w.stoss(8.71+.19,(-8-v*.19+.6,-.3,.1),60,9,13,.035); w.fertig()
    # 7: Lauf durch den brennenden Gang, die Decke stuerzt Stueck um Stueck hinter ihr ein
    def s7(s,t):
        w=s.grund(t,True,False,.65,.05); u=t-9.32; T=.40; L=2.3; v=V_GAL(L,T); x=-22-v*u; p=galopp(u/T+.30,L); p['kopf']=(0,.10,0); o=s.mut.stelle(p,rz(pi),(x,0,0)); st=(1.1+.7*beat(t))*flick(t)
        w.kam((x-8.2+2.2*u,-1.2+1.2*u,1.4),(x+2,.1,2.7),25,(x-1.8,0,2.6),.34,roll=.05,ruck=.9*beat(t)+.2)
        for k in range(6): w.feuer((x+8+4.5*k,-7.4,-.2),7,12,st,k%3,k%2); w.feuer((x+5+4.5*k,7.4,-.2),7,12,st,(k+1)%3,k%2)
        for k in range(4): w.feuer((x+20,-6+4*k,-.2),8,17,st*1.2,k%3,k%2)
        for k in range(5):
            h0=u+.49-.13*k; z=max(1.0+.5*(k%2),17-62*max(h0,0)**2); bx=-13-3.6*k; w.balken((bx,(-1.8,2.2,-2.6,1.4,-1)[k],z),(1.2,13,1.2),((.35,-.3,.42,-.25,.3)[k],0,.15*(-1)**k)); w.stoss(t-h0+.51,(bx,0,1.5),70,13,20+k,.05)
        for k in range(5): w.rauch((x+7+3*k,(-5,4,0,-3,5)[k],11-1.2*k),13,(.24,.085,.03),.75,k)
        w.strahl((x+16,0,7),46,(1.,.36,.09),.4+.4*beat(t)); w.lampe((x+7,1,7),(x,0,2),8000*st,F1,5); w.lampe((x-8,4,5),(x-1,0,2.5),900*st,AM,4); w.lampe((x-8,-5,5),(x,0,2.5),420,BL,4)
        w.glut(170,(x-8,-7,0),(x+14,7,3),6,1.3,14,.05,wind=(-6,0)); w.fertig()
    # 8: der Biss ins Nackenfell sitzt auf dem Schlag, dann hebt sie es hoch
    def s8(s,t):
        w=s.grund(t,True,False,.7,.05,1); u=t-9.93; b=beat(t); zu=sw(.03,.11,u); hoch=sw(.17,.55,u); tief=(.86+.14*sw(-.05,.08,u))*(1-hoch*.62); R=rz(pi); wo=(-52.2,0,0); Rj=rz(pi+.5)
        unten=dict(STEH,pitch=-.16,z=-.34,sp=(-.05,-.06,-.06),hp=-.92,kopf=(0,-.72,0),fL=(.45,0,0),fR=(.05,0,0)); p=misch(dict(STEH,hp=-.3,kopf=(0,-.3,0)),unten,tief); p.update(maul=.45*(1-zu)+.17*zu,zu=(.28+.25*zu*(1-hoch),)*2,ohr=(.35,.35),pup=.4)
        for o in w.versteck: o.hide_render=True
        o=s.mut.stelle(p,R,wo); sitz={**HOCK,'kopf':(-.3,.10-.25*zu,.04*np.sin(t*30)*(1-zu)),'zu':(.1+.5*zu*(1-hoch),)*2}
        if u<.11: q=s.ablage(8,{**unten,'maul':.17},R,wo,'grau',{**HOCK,'kopf':(-.3,-.15,0)},Rj); s.j['grau'].zeig(True); s.j['grau'].stelle(sitz,Rj,q,KS)
        else: s.trage(o,'grau',pi+.5-.25*hoch,.1*hoch,misch(sitz,HAENG,hoch),1.0*hoch)
        m=o['maulp']; w.kam((-56.6,7.4,1.5),(-54.9+.25*hoch,0,1.30+.30*hoch),35,(m[0],.2,m[2]),.22,hoch=.10,roll=-.04,ruck=.75*b); st=(1.05+.7*b)*flick(t)
        for k in range(7): w.feuer((-62+3.2*k,-7.4,-.2),6,8+4*(k%3)+3*u,st,k%3,k%2)
        w.feuer((-60.5,3.4,-.2),4,5.5,st*.9,1,True); fa=min(max((u+.05)/.42,0),1)**2; w.balken((-57.2,-4.6,12*(1-fa)+2.2),(9,1.,1.),(0,.35*fa+.1,.1)); w.stoss(9.93+.37,(-57,-4.6,2),130,12,31,.045); w.stoss(9.93,(m[0],.3,.2),40,7,32,.03)
        for k in range(4): w.rauch((-60+3*k,-3.5,6.5),8,(.22,.08,.03),.6,k)
        w.lampe((-58,-5,4.5),(-54.5,0,1.6),2600*st,F1,3.5); w.lampe((-53,7,4.5),(-54.8,0,1.5),360*st,AM,3); w.lampe((-60,6,3),(-55,0,1.3),220,BL,3.5); w.glut(110,(-62,-6,0),(-49,5,1),4,1.4,15,.035); w.fertig()
    # 9: raus mit dem zweiten, schraeg an uns vorbei, das Tor brennt jetzt auch aussen
    def s9(s,t):
        w=s.grund(t,True,True,.7); u=t-10.54; b=beat(t); T=.42; L=2.0; v=V_GAL(L,T); x=1.5+v*u*.8; p=galopp(u/T+.35,L*.8,.6); p['kopf']=(0,.12,0); yaw=-.55; pos=A([x*np.cos(yaw)+2.5,x*np.sin(yaw)+1.6,0]); o=s.mut.stelle(p,rz(yaw),pos); s.trage(o,'grau',yaw+.95,.25*np.sin(2*pi*u/T))
        w.kam((pos[0]+8.0-1.5*u,pos[1]-5.6+1.2*u,.9),(pos[0]-.2,pos[1]+.2,2.4),27,o['kopf'][1],.32,roll=.07,ruck=1.0*b+.15); st=(1.2+.8*b)*flick(t); s.torfeuer(w,t,st,1.2)
        for k in range(4): w.feuer((1.3,-7.5+5*k,14.8),7,11,st,k%3,k%2); w.rauch((3-k,-5+4*k,6),13,(.26,.10,.035),.65*(1-.5*u),k)
        w.strahl((-1.5,0,8),52,(1.,.36,.09),.4+.5*b); w.lampe((-1,2,8),(pos[0],pos[1],2),11000*st,F1,7); w.lampe((15,-9,6),(pos[0],pos[1],2),1000,BL,5); w.lampe((14,1,3),(pos[0],pos[1],2),900*st,AM,4)
        w.glut(170,(-3,-9,0),(12,9,3),7,1.4,16,.05,wind=(5,0)); w.stoss(10.54,(0,0,13),150,16,17,.05,richt=(1,-.3,.1)); w.ring(10.54,(pos[0],pos[1],.1),14,17); w.fertig()
    # 10: wieder rein, von hinten: der Torbalken stuerzt und verklemmt sich, sie taucht drunter durch
    def s10(s,t):
        w=s.grund(t,True,True,.78); u=t-11.15; b=beat(t); T=.40; L=2.3; v=V_GAL(L,T); x=9.-v*u*.95; p=galopp(u/T+.1,L*.95); p['z']-=.18*sw(.2,.4,u); o=s.mut.stelle(p,rz(pi),(x,0,0)); fa=min(max((u+.05)/.35,0),1)**2; kr=ex(u-.30,.15); st=(1.2+.5*b+.9*kr)*flick(t)
        w.kam((x+7.2+2.2*u,2.2-1.2*u,1.2+.4*u),(x-6,.1,3.0),25,(x-.5,0,2),.4,roll=-.06,ruck=.6*b+1.2*kr+.15); s.torfeuer(w,t,st,1.25,3.)
        w.balken((.8,1.2,18-12.4*fa),(1.2,17,1.3),(.30*fa,0,.05)); w.feuer((1.2,3,17.5-12.*fa),6,5,st*1.2,0); w.feuer((1.2,-3,17-13.4*fa),6,5,st*1.2,2,True); w.stoss(11.45,(1,0,5.4),190,17,18,.06)
        w.strahl((-3,0,6.5),58,(1.,.38,.10),.45+.4*b+.6*kr); w.lampe((-3,0,7),(x,0,2),12000*st,F1,7); w.lampe((x+8,-7,8),(x,0,2),1300,BL,6); w.lampe((x+7,5,3),(x,0,2),800,AM,4)
        for k in range(5): w.rauch((2,-7+3.5*k,11-6*u),11,(.17,.065,.028),.75,k)
        w.glut(170,(-4,-9,0),(x+6,9,2),7,1.5,19,.05,wind=(4,0)); w.fertig()
    # 11: Rauch schluckt alles, sie ist weg, dann bricht sie mit dem dritten hervor
    def s11(s,t):
        w=s.grund(t,True,True,.88); u=t-11.76; b=beat(t); da=sw(.10,.30,u); T=.42; L=2.1; v=V_GAL(L,T); x=4.6+v*u*.72; p=galopp(u/T+.45,L*.72,.6); p.update(kopf=(0,.06,0),zu=(.35,.35)); o=s.mut.stelle(p,np.eye(3),(x,0,0)); s.trage(o,'gescheckt',-1.15,.25*np.sin(2*pi*u/T),tief=.28)
        w.kam((x+8.6-1.6*u,-1.4+.8*u,.95),(x,.0,2.5),29,(x+2,0,2.4),.32,roll=.04,ruck=.9*b+.15); st=(1.0+.7*b+.6*ex(u-.12,.15))*flick(t); s.torfeuer(w,t,st,1.25)
        for k in range(9): w.rauch((x+3.5+.45*k-3*da,(-1)**k*(.5+.66*k+7*da),2.6+(k%3)*1.5+2*da),8.5+2*da,(.20+.15*b,.075+.05*b,.032),.97*(1-.80*da),k*1.1)
        for k in range(4): w.rauch((-1,-7+4.6*k,12),14,(.16,.06,.03),.85,k)
        w.strahl((-1.5,0,7),52,(1.,.36,.09),.35+.4*b); w.lampe((x-6,1,7),(x+2,0,2),7500*st,F1,6); w.lampe((x+5,-7,7),(x,0,2),1200,BL,5); w.lampe((x+7,4,3),(x,0,2.4),800*st,AM,4)
        w.glut(190,(-3,-9,0),(16,9,2),7,1.4,22,.05,wind=(7,0)); w.stoss(11.88,(2,0,6),150,18,23,.05,richt=(1,0,.1)); w.ring(11.88,(x,0,.1),18,23); w.fertig()
    # 12: wieder rein, der Weg ist zu: Sprung ueber brennende Balken, waehrend die Decke kommt
    def s12(s,t):
        w=s.grund(t,True,False,.92,.04,1); u=t-12.37; b=beat(t); x=-26.5-17*u; g=np.clip((u+.04)/.56,0,1); p=dict(SPRUNG,z=.05+2.1*np.sin(pi*g),pitch=.42-.95*g,kopf=(0,.06,0))
        if g>.6: q=(g-.6)/.4; p.update(fL=lerp(SPRUNG['fL'],(1.3,1.0,.1),q),fR=lerp(SPRUNG['fR'],(1.0,.7,.1),q))
        o=s.mut.stelle(p,rz(pi),(x,0,0)); st=(1.1+.8*b)*flick(t); w.kam((-31.5,8.4,1.7),(-31.3-1.5*u,0,3.3),24,(x,0,2.8),.36,hoch=.09,roll=-.06,ruck=1.1*b+.2)
        w.balken((-31.2,-1.5,1.3),(1.3,8.5,1.3),(.10,0,.12)); w.balken((-30.4,-1,.6),(1.2,11,1.1),(-.06,.2,-.4)); [w.feuer((-31.4,-3.4+2.2*k,1.5),3.6,3.3+1.2*(k%2),st*1.1,k,k%2) for k in range(3)]
        for k in range(8): w.feuer((-19-3.5*k,-7.6,-.2),6.5,12+3*(k%3),st*1.1,k%3,k%2)
        for k in range(3): w.balken((-27.5-3.6*k,-1.5,17-46*max(u-.02,0)**2+1.6*k),(1.3,15,1.4),(.2-.18*k,0,.2*k-.2))
        for k in range(5): w.rauch((-38+3.6*k,-3+.5*k,12-9*u),11,(.22,.08,.03),.85,k)
        w.strahl((-31,-6,6),44,(1.,.36,.09),.4+.5*b); w.lampe((-31,-6,7),(x,0,2.8),7000*st,F1,5); w.lampe((-36,7.5,6),(x,0,2.8),450,BL,3.5); w.lampe((-25,7.5,3),(x,0,2.8),650*st,AM,3)
        w.glut(170,(-42,-7,0),(-20,6,3),6,1.3,24,.045); w.stoss(12.37,(-31,0,2.5),150,15,25,.05); w.fertig()
    # 13: Dunkel, Rauch; russiges Gesicht, Augen zugekniffen, sie hustet
    def s13(s,t):
        w=s.grund(t,False,True,1.,.5); u=t-12.98; b=beat(t); h1,h2=[ex(u-q,.12)*sw(q-.04,q+.03,u) for q in(.26,.61)]; hu=max(h1,.85*h2); auf=sw(.88,1.14,u); s.r_.setdefault(13,s.mut.k.stellen(dict(STEH,hp=-.18),np.eye(3),A([17,0,0]))['kopf'][1]); h=s.r_[13]
        p=dict(STEH,hp=-.18-.10*hu,kopf=(.10-.10*auf,-.12-.24*hu+.14*auf,.05*(1-auf)),maul=.42*hu,ohr=(.75-.45*auf,)*2,zu=(.90+.10*hu-.52*auf,.96+.04*hu-.50*auf),pup=.35,glimm=.12,z=-.10-.05*hu); o=s.mut.stelle(p,np.eye(3),(17,0,0))
        w.kam((h[0]+4.9-.35*u,h[1]-1.0+.35*u,h[2]-.35),(h[0]+.1,h[1]+.02,h[2]-.50),46,(h[0]+.45,h[1],h[2]),.20,ruck=.18*hu+.05*b); st=(.75+.6*b)*flick(t)
        for q in range(6): w.feuer((h[0]-15,-9+3.4*q,-1),7,11+3*(q%3),st*1.2,q%3,q%2)
        w.lampe((h[0]-3.5,h[1]+4.8,h[2]+2.5),h,2300*st,F1,2.6); w.lampe((h[0]+4,h[1]-4.5,h[2]+2.5),h,560,BL,3); w.lampe((h[0]+5,h[1]+3,h[2]),h,380*st,AM,3)
        for q in range(5): w.rauch((h[0]-4,-4.5+2.4*q,3.4),7,(.13+.06*b,.055+.02*b,.035),.8,q)
        for q in range(3): w.rauch((h[0]+2.2,(-2.,1.9,.4)[q]-.9*u,h[2]-1.35+.5*(q%2)),3.2,(.09,.055,.05),.55,q+2)
        for q in(.26,.61):
            if 0<u-q<.6: k=u-q; m=o['maulp']; w.rauch((m[0]+.3+1.2*k,m[1],m[2]-.1),.6+2.2*k,(.16,.13,.12),.6*np.exp(-k/.18),1)
        w.glut(80,(h[0]-8,-5,-1),(h[0]+2.8,5,3),3.5,2.,26,.03); w.fertig()
    # 14: kleine Silhouette vor der Feuerwand, auf 14,81 kracht das Tor zusammen, sie geht; letztes Bild greift das erste auf
    def s14(s,t):
        w=s.grund(t,True,True,1.); u=t-14.20; b=beat(t); f=S(24); kr=ex(t-f,.2); T=.62; L=1.35; v=V_TRAB(L,T); x=12.6-v*u*.9; p=trab(u/T,L*.9,.35); p['kopf']=(0,.10,0); s.mut.stelle(p,rz(pi),(x,0,0)); st=(1.2+.4*b+1.3*kr)*flick(t)
        w.kam((24.-1.5*sw(14.2,15.42,t),1.4,1.05),(4,.2,2.9),27,(x,0,2),.6,ruck=1.1*kr); s.torfeuer(w,t,st,1.3,2.)
        for k in range(5): w.feuer((1.3,-8+4*k,15.),8,13+5*kr,st,k%3,k%2)
        for k in range(4): w.feuer((1.,(-14,-11,11.5,14.5)[k],-.2),5,8+2*k%3,st*.9,k%3,k%2)
        w.strahl((-1.5,0,8),60,(1.,.36,.09),.4+.3*b+.9*kr); w.lampe((-2,0,9),(12,0,1),17000*st,F1,9); w.lampe((20,-10,9),(x,0,2),900,BL,6)
        q=max(t-f+.38,0); w.balken((.9,-4.4,max(18-125*q*q,1.)),(1.1,8,1.1),(.45,0,.1)); w.balken((1.2,5.2,max(18-115*q*q,.8)),(1.1,7,1.1),(-.35,0,-.1)); w.stoss(f,(1,0,3),230,20,27,.07,richt=(.7,0,.6)); w.ring(f,(1.5,0,.15),22,28)
        for k in range(5): w.rauch((2,-9+4.5*k,14),17,(.15,.055,.026),.7,k)
        w.glut(230,(-3,-12,0),(17,12,1),8,1.7,28,.055,wind=(2.5,0)); w.fertig()
