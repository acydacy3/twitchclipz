# Flammen als echte 2D-Stroemung (Auftrieb, Druckloesung, Wirbel), einmal gerechnet, danach nur noch nach Zeit abgelesen.
import numpy as np, sys, os
from scipy.ndimage import map_coordinates, gaussian_filter
from scipy.fft import dctn, idctn
def sim(ziel,W=144,H=256,N=240,blende=36,seed=4,vor=70):
    r=np.random.default_rng(seed); u=np.zeros((H,W));v=np.zeros((H,W));T=np.zeros((H,W)); S=np.zeros((H,W)); Y,X=np.mgrid[0:H,0:W].astype(float); aus=[]
    ky=np.pi*np.arange(H)/H; kx=np.pi*np.arange(W)/W; lam=(2*np.cos(kx)[None]-2)+(2*np.cos(ky)[:,None]-2); lam[0,0]=1
    ph=r.uniform(0,6.28,(14,)); fr=r.uniform(.10,.42,14); po=r.uniform(.10,.90,14)*W; br=r.uniform(3,8,14)
    ad=lambda f,bx,by,m='nearest':map_coordinates(f,[by,bx],order=1,mode=m)
    for n in range(N+blende+vor):
        q=sum(np.clip(.55+.75*np.sin(n*fr[i]+ph[i]),0,1.2)*np.exp(-((X[0]-po[i]-5*np.sin(n*fr[i]*.6+i))/br[i])**2) for i in range(14)); q*=np.clip(np.minimum(X[0]-6,W-7-X[0])/14,0,1)
        T=np.maximum(T,np.clip(q[None],0,1.15)*np.exp(-((Y-4)/5)**2)); S=np.maximum(S,T)
        for _ in range(3):
            dt=1.; bx,by=X-dt*u,Y-dt*(v+3.0*np.clip(Y/14,.25,1)); u,v,T,S=ad(u,bx,by),ad(v,bx,by),ad(T,bx,by,'constant'),ad(S,bx,by,'constant')
            v+=.085*T*dt; w=np.gradient(v,axis=1)-np.gradient(u,axis=0); gy,gx=np.gradient(gaussian_filter(np.abs(w),1)); m=np.hypot(gx,gy)+1e-5; e=.13; u+=e*(gy/m)*w; v-=e*(gx/m)*w
            u+=(.048*np.sin(Y*.045-n*.55+X*.03)+.044*np.sin(Y*.10-n*1.0-X*.06+2)+.03*np.sin(X*.16+n*.5+Y*.05))*T; u*=.985; v*=.965; v[:2]=np.maximum(v[:2],0)
            d=np.zeros_like(u); d[:,1:-1]=(u[:,2:]-u[:,:-2])/2; d[1:-1]+=(v[2:]-v[:-2])/2; p=idctn(dctn(d,type=2)/lam,type=2); gy,gx=np.gradient(p); u-=gx; v-=gy
            T=T*(1-.013*(1.35-T))-.0048; T=np.clip(T,0,2); S*=.994
        if n>=vor: aus.append((T.copy(),S.copy()))
    F=np.array([a[0] for a in aus],np.float32); G=np.array([a[1] for a in aus],np.float32)
    for i in range(blende): k=i/blende; F[i]=F[i]*k+F[N+i]*(1-k); G[i]=G[i]*k+G[N+i]*(1-k)
    np.savez_compressed(ziel,T=(np.clip(F[:N],0,1.3)/1.3*65535).astype(np.uint16),S=(np.clip(G[:N],0,1.3)/1.3*65535).astype(np.uint16))
if __name__=='__main__': sim(sys.argv[1])
