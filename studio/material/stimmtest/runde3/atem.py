# Atem in Wortluecken messen (Vergleich zur Sprache) und absenken
import sys,re,numpy as np;sys.path.insert(0,'lib');import soundfile as sf
def huelle(x,sr):
    n=int(.02*sr);k=len(x)//n;return n,np.sqrt((x[:k*n].reshape(k,n)**2).mean(1)+1e-12)
def stimmhaft(x,sr,n,k):
    r=np.zeros(k);w=int(.04*sr)
    for i in range(k):
        s=x[i*n:i*n+w]
        if len(s)<w:break
        s=s-s.mean();a=np.correlate(s,s,'full')[w-1:];r[i]=a[int(sr/400):int(sr/60)].max()/(a[0]+1e-9)
    return r
def luecken(x,sr):
    n,e=huelle(x,sr);ref=np.percentile(e,90);v=stimmhaft(x,sr,n,len(e))
    leise=(e<ref*.12)&(v<.55);aus=[];i=0
    while i<len(e):
        if leise[i]:
            j=i
            while j<len(e) and leise[j]:j+=1
            if (j-i)*.02>=.22:aus.append((i,j))
            i=j
        else:i+=1
    return n,e,ref,aus
if __name__=='__main__':
    for p in sys.argv[1:]:
        x,sr=sf.read(p);n,e,ref,L=luecken(x,sr)
        vor=[round(20*np.log10(e[i:j].max()/ref)) for i,j in L]
        g=np.ones(len(x))
        for i,j in L:
            a,b=i*n+int(.05*sr),j*n-int(.05*sr)
            if b>a:g[a:b]=.03
        f=int(.03*sr);g=np.convolve(np.pad(g,f//2,mode='edge'),np.ones(f)/f,'same')[f//2:f//2+len(x)]
        sf.write(p.replace('_s.wav','_r.wav'),x*g,sr);print(p,'Atem in Pausen dB unter Sprache',vor)
