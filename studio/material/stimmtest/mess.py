import sys,re,difflib,numpy as np,subprocess
from faster_whisper import WhisperModel
from scipy.signal import welch
m=WhisperModel('small',device='cpu',compute_type='int8',cpu_threads=4)
Z=re.findall(r'\w+',open('text.txt').read().lower())
def f0(x,sr):
    n=int(.04*sr);o=[]
    for i in range(0,len(x)-n*2,int(.02*sr)):
        f=x[i:i+2*n]; 
        if np.sqrt((f**2).mean())<.02: continue
        f=f-f.mean();a=np.fft.irfft(abs(np.fft.rfft(f,4*n))**2)[:2*n];a/=a[0];lo,hi=sr//260,sr//60;k=lo+a[lo:hi].argmax()
        if a[k]>.5:o.append(sr/k)
    return np.array(o)
print('datei sek wortw/s fehler f0 streuung_HT pausen>.25s brillanz_dB')
for p in sys.argv[1:]:
    r=subprocess.run(['ffmpeg','-v','error','-i',p,'-af','loudnorm=I=-18','-ar','24000','-ac','1','-f','f32le','-'],capture_output=True).stdout;x=np.frombuffer(r,'f4');sr=24000
    s=list(m.transcribe(p,language='de',word_timestamps=True)[0]);w=[a for t in s for a in t.words];h=re.findall(r'\w+',' '.join(a.word for a in w).lower())
    fe=[(Z[a:b],h[c:d]) for t,a,b,c,d in difflib.SequenceMatcher(None,Z,h).get_opcodes() if t!='equal']
    o=f0(x,sr);md=np.median(o);st=np.std(np.clip(12*np.log2(o/md),-9,9))
    g=[round(b.start-a.end,2) for a,b in zip(w,w[1:]) if b.start-a.end>.25]
    fq,P=welch(x,sr,nperseg=2048);br=10*np.log10(P[(fq>3000)&(fq<9000)].sum()/P[fq<3000].sum())
    print(p,round(len(x)/sr,1),round(len(h)/(w[-1].end-w[0].start),2),sum(max(len(a),len(b)) for a,b in fe),round(md),round(st,1),g,round(br,1),fe[:4],flush=True)
