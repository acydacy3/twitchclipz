# Mit dem Qwen-Python im Ordner der t*.wav: fuegen.py 1 1 3 : Fassung je Teil. Fuegt zusammen, daempft Pausen, setzt Zeilenpausen, schreibt mp3 und words
import sys,re,json,os,subprocess,numpy as np
H=os.path.dirname(os.path.abspath(__file__));G=H+'/../../../..';sys.path.insert(0,H+'/../runde3')
import soundfile as sf
from atem import luecken
R=G+'/serien/okene/';teile=[]
for i,s in enumerate(sys.argv[1:]):
    x,sr=sf.read(f't{i}_{s}.wav');n,e,ref,L=luecken(x,sr);g=np.ones(len(x),'float32')
    for a,b in L:
        a,b=a*n+int(.05*sr),b*n-int(.05*sr)
        if b>a:g[a:b]=.05
    f=int(.03*sr);g=np.convolve(np.pad(g,f//2,mode='edge'),np.ones(f)/f,'same')[f//2:f//2+len(x)]
    x=x*g;k=np.where(abs(x)>.02)[0];x=x[max(0,k[0]-int(.04*sr)):k[-1]+int(.12*sr)]
    x=x/np.sqrt((x[abs(x)>.02]**2).mean())*.12;teile+=[x,np.zeros(int(.55*sr))]
x=np.concatenate(teile[:-1]);sf.write('roh.wav',x,sr)
W=lambda p:subprocess.run(['python3',G+'/studio/worte.py',p,R+'skript/short_05.txt','w.json'],check=True,capture_output=True)
W('roh.wav')
w=json.load(open('w.json'));w=w.get('words',w) if isinstance(w,dict) else w
Z=[l for l in open(R+'szenen/folge05/text.txt').read().split('\n') if l.strip()]
aus=[];k=0;pos=0
for z in Z[:-1]:
    t,p=re.split(r'\s+#',z);k+=len(t.replace('|',' ').replace('*','').split());soll=float(p.split()[0])*.8
    a,b=w[k-1]['end'],w[k]['start'];ist=b-a;m=int((a+b)/2*sr)
    if ist<soll:aus+=[x[pos:m],np.zeros(int((soll-ist)*sr))];pos=m
    elif ist>soll+.25:                       # zu lange Pause kuerzen
        d=int((ist-soll-.15)*sr);aus.append(x[pos:m-d//2]);pos=m+d-d//2
aus.append(x[pos:]);x=np.concatenate(aus);sf.write('fertig.wav',x,sr)
subprocess.run('ffmpeg -v error -y -i fertig.wav -af loudnorm=I=-16:TP=-1.5 -ar 48000 -ac 1 -b:a 192k s3_05.mp3',shell=True,check=True)
W('s3_05.mp3');print(round(len(x)/sr,1),'s')
