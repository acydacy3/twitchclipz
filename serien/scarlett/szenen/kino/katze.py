# Katze aus Formeln: SDF -> Netz, Knochen, Fell aus einzelnen Haaren. Alles reine Funktion der Pose, Zufall nur mit Startwert.
import numpy as np, os
from skimage.measure import marching_cubes
A=np.array; N=lambda v:v/np.maximum(np.linalg.norm(v,axis=-1,keepdims=True),1e-9)
def ry(a): c,s=np.cos(a),np.sin(a); return A([[c,0,-s],[0,1,0],[s,0,c]])   # a>0: Nase hoch
def rz(a): c,s=np.cos(a),np.sin(a); return A([[c,-s,0],[s,c,0],[0,0,1]])   # a>0: nach links
def rx(a): c,s=np.cos(a),np.sin(a); return A([[1,0,0],[0,c,-s],[0,s,c]])
def rausch(p,f,seed):
    """glattes 3D-Rauschen -1..1"""
    g=np.random.default_rng(seed).uniform(-1,1,(16,16,16)); q=p*f; i=np.floor(q).astype(int); u=q-i; u=u*u*(3-2*u); r=0
    for a in (0,1):
        for b in (0,1):
            for c in (0,1): r=r+g[(i[:,0]+a)%16,(i[:,1]+b)%16,(i[:,2]+c)%16]*(u[:,0] if a else 1-u[:,0])*(u[:,1] if b else 1-u[:,1])*(u[:,2] if c else 1-u[:,2])
    return r
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
WEISS,ORANGE,GRAU,SCHWARZ=A([.80,.74,.66]),A([.66,.215,.035]),A([.050,.046,.052]),A([.022,.020,.024]); MGRAU=A([.20,.20,.225])
BONES=['pelvis','sp1','sp2','chest','neck','head','jaw']+[a+b+s for s in 'LR' for a,b in (('f','u'),('f','l'),('f','p'),('h','u'),('h','l'),('h','m'),('h','p'))]+['t%d'%i for i in range(8)]
BI={b:i for i,b in enumerate(BONES)}

class Katze:
    def __init__(s,name,art='scarlett',kind=False,haare=(70000,45000),cache='.',seed=1):
        s.name,s.art,s.kind,s.seed=name,art,kind,seed
        lx,lz,hs,tl=(.62,.56,1.12,.55) if kind else (1,1,1,1); s.hs=hs; s.lz=lz
        z0=lambda z:z*lz if z<=2.05 else 2.05*lz+(z-2.05)*(.95 if kind else 1)
        J=lambda x,y,z:A([x*lx,y,z0(z)],float)
        s.J=j=dict(pelvis=J(-1.5,0,2.30),sp1=J(-.75,0,2.40),sp2=J(.1,0,2.38),chest=J(.9,0,2.42),neck=J(1.25,0,2.62))
        j['head']=j['neck']+A([.42,0,.50])*(.8 if kind else 1); j['jaw']=j['head']+A([.15,0,-.1])*hs
        for q,y in (('L',1),('R',-1)):
            j['fS'+q],j['fE'+q],j['fW'+q],j['fT'+q]=J(.95,.29*y,2.05),J(.68,.34*y,1.25),J(.86,.33*y,.50),J(.95,.33*y,.13)
            j['hS'+q],j['hK'+q],j['hA'+q],j['hT'+q]=J(-1.42,.29*y,2.05),J(-1.02,.39*y,1.28),J(-1.68,.36*y,.66),J(-1.52,.36*y,.13)
            for t in ('fT','hT'): j[t+q][2]=.13
        t0=j['pelvis']+A([-.42*lx,0,.08]); s.tl=.34*tl
        for i in range(9): j['t%d'%i]=t0+A([-s.tl*i,0,0])
        s.hc=j['head']+A([.22,0,.13])*hs          # Kopfmitte in Ruhe
        s.eR=.172*(1.1 if kind else 1); s.eL={q:A([.365,.232*y,.05]) for q,y in (('L',1),('R',-1))}
        f=f'{cache}/{name}_{art}_{int(kind)}_{haare[0]}_{haare[1]}_v{VER}.npz'
        if os.path.exists(f): s.d={k:v for k,v in np.load(f).items()}
        else: s.d=s.bauen(haare); np.savez(f,**s.d)
        s.nK=len(s.d['kv'])
    # ---------- Form ----------
    def koerperprim(s):
        j=s.J;k=s.kind;P=[]
        add=lambda b,a,c,ra,rb,sy=1.:P.append((BI[b],a,c,ra,rb,sy))
        f=.98 if k else 1; o=lambda n,x,y,z:j[n]+A([x,y,z])
        add('pelvis',o('pelvis',-.14,0,-.04),o('sp1',0,0,-.08),.44*f,.46*f,.84); add('sp1',o('sp1',0,0,-.08),o('sp2',0,0,-.12),.46*f,.50*f,.84)
        add('sp2',o('sp2',0,0,-.12),o('chest',-.2,0,-.10),.50*f,.54*f,.84); add('chest',o('chest',-.25,0,-.34),o('chest',.10,0,-.22),.47*f,.46*f,.84)
        add('chest',o('chest',0,0,-.02),j['neck'],.44,.38,.9); add('neck',j['neck'],j['head'],.37,.34,.95); add('head',j['head'],s.hc,.33,.40)
        for q,y in (('L',1),('R',-1)):
            add('fu'+q,o('fS'+q,.05,-.06*y,.22),j['fE'+q],.27,.165); add('fl'+q,j['fE'+q],j['fW'+q],.155,.112); add('fp'+q,j['fW'+q],o('fT'+q,.02,0,.02),.112,.125)
            add('hu'+q,o('hS'+q,0,-.04*y,.08),j['hK'+q],.40 if not k else .36,.22); add('hl'+q,j['hK'+q],j['hA'+q],.20,.105); add('hm'+q,j['hA'+q],o('hT'+q,-.02,0,.03),.105,.11)
            for b,t in (('fp','fT'),('hp','hT')):
                add(b+q,o(t+q,.0,0,.0),o(t+q,.10,0,-.01),.118,.11)
                for dy in (-.108,-.037,.037,.108): add(b+q,o(t+q,.10,dy*.8,.01),o(t+q,.25-abs(dy)*.45,dy*1.05,-.055),.055,.056)
        for i in range(8): add('t%d'%i,j['t%d'%i],j['t%d'%(i+1)],.135-.006*i,.13-.006*i)
        return P
    @staticmethod
    def dist(p,P):
        D=np.empty((len(P),len(p)),np.float32)
        for i,(b,a,c,ra,rb,sy) in enumerate(P):
            S=A([1,1/sy,1]); q=(p-a)*S; d=(c-a)*S; h=np.clip(q@d/(d@d+1e-9),0,1); D[i]=np.linalg.norm(q-h[:,None]*d,axis=1)-(ra+(rb-ra)*h)
        return D
    @staticmethod
    def smin(D,k): m=D.min(0); return m-np.log(np.exp(-k*(D-m)).sum(0))/k
    def netz(s,fn,lo,hi,h):
        ax=[np.arange(l,u+h,h) for l,u in zip(lo,hi)]; G=np.stack(np.meshgrid(*ax,indexing='ij'),-1).reshape(-1,3)
        F=np.concatenate([fn(G[i:i+200000]) for i in range(0,len(G),200000)]).reshape([len(a) for a in ax])
        v,f,_,_=marching_cubes(F,0,spacing=(h,h,h)); v=v+A(lo); e=.004
        n=N(np.stack([fn(v+e*np.eye(3)[i])-fn(v-e*np.eye(3)[i]) for i in range(3)],-1)); 
        if np.einsum('ij,ij->i',np.cross(v[f[:,1]]-v[f[:,0]],v[f[:,2]]-v[f[:,0]]),n[f[:,0]]).mean()<0: f=f[:,::-1]
        return v,f,n
    def kopffn(s,p,kiefer=True):
        """Kopf im eigenen Mass (Mitte 0, Nase +x)"""
        el=lambda c,r:(lambda k0,k1:k0*(k0-1)/np.maximum(k1,1e-6))(np.linalg.norm((p-A(c))/A(r),axis=1),np.linalg.norm((p-A(c))/A(r)**2,axis=1))
        k=s.kind; Q=[((.28,0,.05),(.56,0,-.10),.20,.115),((.02,0,-.26),(.40,0,-.285),.21,.10)]
        D=[el((0,0,.05),(.52,.55 if not k else .57,.47 if not k else .52)),el((.14,.27,-.15),(.31,.29,.27)),el((.14,-.27,-.15),(.31,.29,.27)),el((.55,.092,-.175),(.135,.125,.105)),el((.55,-.092,-.175),(.135,.125,.105)),el((.505,0,-.29),(.10,.10,.075)),el((.30,.23,.23),(.17,.2,.10)),el((.30,-.23,.23),(.17,.2,.10))]
        for a,b,ra,rb in Q: D.append(s.dist(p,[(0,A(a),A(b),ra,rb,1)])[0])
        D=np.stack(D); d=s.smin(D,26)
        # Maulspalte und Rinne unter der Nase
        spalt=np.abs(p[:,2]+.245+.25*np.abs(p[:,1])*0-.04*np.cos(p[:,1]*26))+ss(.36,.22,p[:,0])*.3; d=d+.035*np.exp(-(spalt/.014)**2)*ss(.30,.45,p[:,0])
        d=d+.022*np.exp(-(p[:,1]/.013)**2)*ss(.55,.62,p[:,0])*ss(-.12,-.15,p[:,2])*ss(-.27,-.24,p[:,2])
        for q in 'LR':                                                                             # Augenhoehle
            a=s.eR*1.02-np.linalg.norm(p-s.eL[q],axis=1); d=np.maximum(d,a)
        return d
    def farbe(s,p,kopf):
        """Zeichnung in Ruhelage; p=Koerperpunkt bzw. Kopfpunkt"""
        a=s.art; n=rausch(p,1.7,11+s.seed)+.45*rausch(p,4.1,12+s.seed); fein=rausch(p,9.,13)
        x,y,z=p.T; c=np.tile(WEISS,(len(p),1)); mix=lambda c,f,m:c*(1-m[:,None])+f*m[:,None]
        streif=ss(.1,.6,np.sin(x*11+n*2.2))*.45
        ora=ORANGE*(1-.55*streif[:,None])
        if a in('orange','grau','schwarz'):
            f={'orange':ora,'grau':MGRAU*(1-.6*streif[:,None]),'schwarz':np.tile(SCHWARZ*1.3,(len(p),1))}[a]; m=np.ones(len(p))
            if a=='orange': m=1-.75*(ss(-.10,-.2,z)*ss(.35,.5,x) if kopf else ss(.35,.2,z+.1*n))
            if a=='grau': m=1-.8*(ss(-.08,-.2,z)*ss(.3,.5,x) if kopf else ss(.45,.25,z+.1*n))
            return c*(1-m[:,None])+f*m[:,None]
        if kopf:
            blesse=.055+.05*fein*.5+ss(.15,-.12,z)*.30+ss(.25,.55,x)*.02
            m1=ss(blesse,blesse+.035,y)*ss(-.20,-.10,z+.08*n+.12*np.abs(y)); m2=ss(blesse,blesse+.035,-y)*ss(-.20,-.10,z+.08*n+.12*np.abs(y))
            c=mix(c,ora,m1); c=mix(c,GRAU if a=='scarlett' or a=='gescheckt' else ora,m2); return c
        zz=z-2.05*s.lz
        o=ss(.05,.16,n+.30*ss(-.1,.4,zz)-.05-.5*ss(-.1,-.7,zz)); g=ss(.05,.15,-n*.9+.42*np.sin(x*1.9+1.3)+.25*ss(-.1,.4,zz)-.30-.8*ss(-.1,-.7,zz))
        if a=='weissorange': return mix(c,ora,np.maximum(o,ss(-1.5,-1.8,x)*.9))
        c=mix(c,ora,o); c=mix(c,GRAU,g); t=ss(s.J['t0'][0]+.05,s.J['t0'][0]-.1,x)
        k=(s.J['t0'][0]-x)/(8*s.tl); return c*(1-t[:,None])+t[:,None]*np.where((np.sin(k*17+.6)>.15)[:,None],GRAU,ORANGE)
    def bauen(s,haare):
        print('baue',s.name); P=s.koerperprim(); fn=lambda p:s.smin(s.dist(p,P),17+38*ss(.34,.22,p[:,2])); h=.05
        lo=[s.J['t8'][0]-.2,-.8,-.06]; hi=[s.hc[0]+.5,.8,s.hc[2]+.5]
        v,f,n=s.netz(fn,lo,hi,h)
        def gew(p):
            D=s.dist(p,P); k=13.; w=np.exp(-k*(D-D.min(0))); W=np.zeros((len(p),len(BONES)),np.float32)
            for i,pr in enumerate(P): W[:,pr[0]]+=w[i]
            W[W<.02]=0; return W/W.sum(1,keepdims=True)
        kv,kf,kn=s.netz(s.kopffn,[-.62,-.66,-.62],[.76,.66,.62],.021)
        rng=np.random.default_rng(100+s.seed); d={}
        def wurzeln(v,f,n,m,dichte):
            a=np.linalg.norm(np.cross(v[f[:,1]]-v[f[:,0]],v[f[:,2]]-v[f[:,0]]),axis=1)*dichte(v[f].mean(1)); i=rng.choice(len(f),m,p=a/a.sum())
            r1,r2=np.sqrt(rng.random(m)),rng.random(m); b=np.stack([1-r1,r1*(1-r2),r1*r2],-1)
            return np.einsum('ij,ijk->ik',b,v[f[i]]),N(np.einsum('ij,ijk->ik',b,n[f[i]]))
        def straehnen(r,n,flow,L,steil,wirr):
            m=len(r); fl=N(flow-np.einsum('ij,ij->i',flow,n)[:,None]*n); bus=np.stack([rausch(r,6.5,s.seed+i+30) for i in range(3)],-1); z=rng.normal(0,1,(m,3))
            d1=N(n*steil[:,None]+fl+bus*wirr*1.6+z*wirr*.5); L=(L*rng.uniform(.65,1.15,m))[:,None]; t=np.linspace(0,1,4)[None,:,None]
            return r[:,None]+L[:,None]*(d1[:,None]*t+(fl*.45-n*.22+bus*.12)[:,None]*t*t)-.004*n[:,None]
        # Koerperfell
        ff=1.45 if s.kind else 1.; bein=lambda p:ss(1.75*s.lz,1.35*s.lz,p[:,2]); pf=lambda p:ss(.34,.16,p[:,2]); schw=lambda p:ss(s.J['t0'][0]+.05,s.J['t0'][0]-.15,p[:,0])
        r,rn=wurzeln(v,f,n,haare[0],lambda p:1+.5*bein(p)+.6*pf(p)); kopfd=s.kopffn((r-s.hc)/s.hs); ok=(kopfd>-.03)&~((r[:,2]<.03)); r,rn=r[ok],rn[ok]
        b,pw,sw=bein(r)*(1-schw(r)),pf(r),schw(r); hals=ss(s.J['chest'][0]-.1,s.J['neck'][0]+.1,r[:,0]); brust=hals*ss(.3,-.2,(r[:,2]-s.J['chest'][2]))
        flow=np.stack([-1+.9*b,0*b,-.35-.9*b+.35*sw],-1); L=(.125+.05*brust+.03*hals+.03*sw)*(1-b)+.075*b; L=(L*(1-pw)+.050*pw)*ff
        S=straehnen(r,rn,flow,L,.42+.1*sw+.12*b,.17); c=s.farbe(r,False); W=gew(r)
        # Kopffell
        dicht=lambda p:1+2.2*ss(.25,.5,p[:,0])
        q,qn=wurzeln(kv,kf,kn,haare[1],dicht); ae=np.min([np.linalg.norm(q-s.eL[k],axis=1) for k in 'LR'],0); nase=np.linalg.norm((q-A([.665,0,-.085]))/A([1,1.15,.9]),axis=1)
        ok=(ae>s.eR*1.12)&(nase>.062)&(s.kopffn(q)>-.02)&~((np.abs(q[:,2]+.24)<.012)&(q[:,0]>.45)); q,qn,ae=q[ok],qn[ok],ae[ok]
        maul=ss(.36,.56,q[:,0]); backe=ss(.2,.45,np.abs(q[:,1]))*ss(.05,-.25,q[:,2])*ss(.4,.1,q[:,0]); L=(.075+.085*backe+.02*ss(.2,-.3,q[:,0]))*(1-maul)+.052*maul; L*=.6+.4*ss(s.eR*1.1,s.eR*1.9,ae)
        fl=q-A([.78,0,-.10]); fl=fl+np.stack([-.4*np.ones(len(q)),0*ae,-.25*backe],-1); aus=np.zeros_like(q)
        for k in 'LR': e=q-s.eL[k]; w=np.exp(-(np.linalg.norm(e,axis=1)/(s.eR*1.5))**2)[:,None]; aus+=N(e)*w*1.2
        T=straehnen(q,qn,N(fl)+aus,L*(1.25 if s.kind else 1),.40+.1*backe+.12*maul,.13); cT=s.farbe(q,True); rand=ss(s.eR*1.32,s.eR*1.14,ae)[:,None]; cT=cT*(1-.8*rand)
        gv=np.random.default_rng(5); toK=lambda x:x*s.hs+s.hc
        kw=np.where(((kv[:,2]<-.245)&(kv[:,0]>.12)),1,0)   # Unterkiefer
        d.update(v=v,f=f,n=n,vc=s.farbe(v,False),W=gew(v),fr=S,fn=rn,fc=c,fW=W,kv=toK(kv),kf=kf,kn=kn,kc=s.farbe(kv,True),kj=kw,hr=toK(T.reshape(-1,3)).reshape(T.shape),hn=qn,hc=cT,hj=((q[:,2]<-.245)&(q[:,0]>.12)).astype(int))
        # Schnurrhaare
        w=[]; 
        for y in (1,-1):
            for i in range(9):
                a=A([.60-.05*(i%3),y*(.13+.03*(i%3)),-.135-.045*(i//3)]); g=N(A([.25-.32*(i%3)*.6,y*1.,.10-.16*(i//3)+gv.uniform(-.05,.05)])); l=(.62+.12*(i%3))*gv.uniform(.85,1.1)*(.75 if s.kind else 1); t=np.linspace(0,1,6)[:,None]
                w.append(a+g*l*t+A([-.16,0,-.13])*l*t*t)
            for i in range(3): a=A([.36+.02*i,y*(.17+.05*i),.24]); t=np.linspace(0,1,6)[:,None]; w.append(a+N(A([.25,y*(.3+.2*i),1.]))*.34*t+A([-.12,y*.05,0])*t*t)
        d['wh']=toK(A(w).reshape(-1,3)).reshape(-1,6,3)
        return d
    # ---------- Ohren, Lider: als Formel je Bild ----------
    def ohr(s,y,falt,u,v,off=0.):
        """Punkt auf dem Ohr im Kopfmass. u -1..1, v 0..1; falt 0 = gespitzt, 1 = angelegt"""
        k=s.kind; H,Wd=(.40,.23) if k else (.45,.275); w=Wd*np.clip(1-v,0,1)**.68*(1+.25*v)+.012; am=1.22; a=u*am
        lat=w*np.sin(a)/np.sin(am); bk=w*.75*(np.cos(a)-np.cos(am))/(1-np.cos(am))+off
        p=np.stack([-bk+.06*v*v,y*lat,v*H-.05*(1-v)*np.abs(u)**2],-1)
        R=rz(y*(.42+.55*falt))@rx(-y*(.30+.55*falt))@ry(.06+.75*falt)
        return p@R.T+A([.02,y*.285,.385])
    def lid(s,q,oben,zu,phi,t,off=0.):
        y=1 if q=='L' else -1; C=s.eL[q]; zu=min(zu*1.14,1.02); f=N(A([1,y*.36,.05])); la=N(A([-.36,y*1,.24])); la=N(la-f*(la@f)); u=np.cross(f,la)*(-y); u=u if u[2]>0 else -u
        a0,a1=(np.radians(50*(1-zu)-9*zu),np.radians(140)) if oben else (np.radians(-44*(1-zu)-11*zu),np.radians(-140)); th=a0+t*(a1-a0); r=s.eR*(1.075 if oben else 1.06)+off
        d=np.cos(phi)[:,None]*la+np.sin(phi)[:,None]*(np.cos(th)[:,None]*f+np.sin(th)[:,None]*u); return C+d*np.asarray(r).reshape(-1,1),d
    # ---------- Pose ----------
    def pose(s,p):
        """p: Worteverzeichnis -> Knochenmatrizen im Katzenraum. Winkel in Bogenmass."""
        j=s.J; M={}; g=lambda k,d:p.get(k,d); R=rz(g('yaw0',0))@ry(g('pitch',0))@rx(g('roll',0)); o=j['pelvis']+A([0,0,g('z',0)])+A(g('ver',(0,0,0)))
        sp=g('sp',(0,0,0)); sy=g('sy',(0,0,0)); ket=['pelvis','sp1','sp2','chest','neck','head']
        rot=[R]; rot.append(rot[-1]@rz(sy[0])@ry(sp[0])); rot.append(rot[-1]@rz(sy[1])@ry(sp[1])); rot.append(rot[-1]@rz(sy[2])@ry(sp[2])); rot.append(rot[-1]@rz(g('hy',0))@ry(g('hp',0)))
        kp=g('kopf',(0,0,0)); rot.append(rz(kp[0])@ry(kp[1])@rx(kp[2]))
        for i,b in enumerate(ket):
            M[b]=(rot[i],o-rot[i]@j[b]); 
            if i<5: o=o+rot[i]@(j[ket[i+1]]-j[b])
        tr=lambda b,x:M[b][0]@x+M[b][1]
        Jr=rot[5]@ry(-g('maul',0)); M['jaw']=(Jr,tr('head',j['jaw'])-Jr@j['jaw'])
        def aus(b,a0,b0,a1,b1):
            e0,e1=N(b0-a0),N(b1-a1); la=A([0,1.,0]); F=lambda e,l:np.stack([e,N(np.cross(l,e)),np.cross(e,N(np.cross(l,e)))],1); Rm=F(e1,la)@F(e0,la).T; M[b]=(Rm,a1-Rm@a0)
        def ik(S,T,l1,l2,vor):
            d=T-S; L=np.linalg.norm(d); Lm=min(max(L,abs(l1-l2)+.02),(l1+l2)*.995); e=d/L; T=S+e*Lm; a=(l1*l1-l2*l2+Lm*Lm)/(2*Lm); h=np.sqrt(max(l1*l1-a*a,0)); n=N(np.cross(A([0,1.,0]),e))*vor; n=n if n[0]*vor>0 else -n; return S+e*a+n*h,T
        for q in 'LR':
            for t in 'fh':
                fx,fz,fp=g(t+q,(0,0,0))[:3]; T=j[t+'T'+q]+A([fx,g('spur',0)*(1 if q=='L' else -1)+(g(t+q,(0,0,0))+(0,))[3] if len(g(t+q,(0,0,0)))>3 else 0,fz]); Rp=ry(-fp)       # fp>0: Zehen zeigen nach unten
                if t=='f':
                    S=tr('chest',j['fS'+q]+A([g('schulter'+q,0),0,0])); W0=T+Rp@(j['fW'+q]-j['fT'+q]); E,Wn=ik(S,W0,np.linalg.norm(j['fE'+q]-j['fS'+q]),np.linalg.norm(j['fW'+q]-j['fE'+q]),-1)
                    aus('fu'+q,j['fS'+q],j['fE'+q],S,E); aus('fl'+q,j['fE'+q],j['fW'+q],E,Wn); M['fp'+q]=(Rp,Wn-Rp@j['fW'+q])
                else:
                    S=tr('pelvis',j['hS'+q]); Rm=ry(-fp*1.1-g('mitt'+q,0)); A0=T+Rm@(j['hA'+q]-j['hT'+q]); K,An=ik(S,A0,np.linalg.norm(j['hK'+q]-j['hS'+q]),np.linalg.norm(j['hA'+q]-j['hK'+q]),1)
                    aus('hu'+q,j['hS'+q],j['hK'+q],S,K); aus('hl'+q,j['hK'+q],j['hA'+q],K,An); M['hm'+q]=(Rm,An-Rm@j['hA'+q]); Tn=An+Rm@(j['hT'+q]-j['hA'+q]); M['hp'+q]=(Rp,Tn-Rp@j['hT'+q])
        o=tr('pelvis',j['t0']); R=rot[0]
        for i in range(8):
            a,b=g('schwanz',lambda i:(0,0))(i); R=R@rz(b)@ry(-a); M['t%d'%i]=(R,o-R@j['t%d'%i]); o=o+R@A([-s.tl,0,0])
        return M
    def stellen(s,p,Rw=np.eye(3),tw=np.zeros(3),sc=1.):
        """alles in Weltkoordinaten"""
        d=s.d; M=s.pose(p); RR=np.stack([M[b][0] for b in BONES]); TT=np.stack([M[b][1] for b in BONES]); Rw=A(Rw); tw=A(tw); We=lambda x:(x@Rw.T)*sc+tw
        def haut(W,x): R=np.tensordot(W,RR,1); t=W@TT; return R,t
        o={}; R,t=haut(d['W'],0); o['v']=We(np.einsum('nij,nj->ni',R,d['v'])+t)
        R,t=haut(d['fW'],0); o['fr']=We(np.einsum('nij,nkj->nki',R,d['fr'])+t[:,None]); o['fn']=N(np.einsum('nij,nj->ni',R,d['fn']))@Rw.T
        H,h=M['head']; K,k=M['jaw']; hd=lambda x:We(x@H.T+h); jw=lambda x:We(x@K.T+k); kf=lambda x:hd(x*s.hs+s.hc)
        o['kv']=np.where(d['kj'][:,None]>0,jw(d['kv']),hd(d['kv'])); o['hr']=np.where(d['hj'][:,None,None]>0,jw(d['hr']),hd(d['hr'])); o['hn']=(d['hn']@H.T)@Rw.T; o['wh']=hd(d['wh'])
        o['kopf']=(Rw@H,kf(A([[0,0,0.]]))[0]); o['maulp']=kf(A([[.50,0,-.27]]))[0]; o['auge']={}
        for q in 'LR':
            y=1 if q=='L' else -1; o['auge'][q]=(kf(s.eL[q][None])[0],s.eR*s.hs*sc)
        o['kf']=kf; o['nack']=We((RR[BI['neck']]@(s.J['neck']+A([.12,0,.42])))+TT[BI['neck']]); o['M']=M; o['We']=We
        return o
VER=4
