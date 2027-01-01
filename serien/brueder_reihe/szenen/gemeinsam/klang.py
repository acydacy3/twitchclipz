# Gemeinsamer Ton der Reihe (Musik A, Wahl des Nutzers). Erste Zeile jeder folgeNN/ton.py:  exec(open(H+'/gemeinsam/klang.py').read())
# Danach stehen bereit (dazu alles aus studio/stile/folgenklang.py und tonlib.py, Effekte mit f(klang,zeit,staerke,seite)):
#   b                         ein Schlag = .6105 s
#   stueck(a,c,zeit,g,filter) Schlag a bis c der Quelle, Schlag a liegt genau auf zeit. Quelle: 0-5 karg, 5-8 mehr, 8-13 Anlauf, 13 EINSATZ, 13-44 voll, 44-48.9 Ausklang
#   tp(hz) hoch(hz) funk      Filter: dumpf, duenn, wie aus dem Funkgeraet
#   schlag(zeit,g)            tiefer Schlag unter einem Einsatz;  anlauf(d) Aufziehen;  ticken(a,c,g) Uhr im Takt;  herzen(a,c,g) Herzschlag im Takt
#   PEGEL=[(a,c,dB),...]      Lautheit je Abschnitt: 0 = grosser Einsatz, -7 ruhig, -12 duenn.  RUHE=[(a,c),...] Stille fuer Musik UND Hall
#   NAH={L[18]:6}             nur fuer den Satz, der dort beginnt: Musik naeher an die Stimme (Einschlag auf einem Wort)
#   ABSTAND=13                dB, so weit liegt die Stimme in jedem Satz ueber der Musik;  Quelle output/reels/sound_voll.wav (nie einchecken; holen: serien/reels_ohne_stimme/REZEPT.md)
from scipy.signal import sosfiltfilt
_K=H+'/../../../output/reels/sound_voll.wav'; assert os.path.exists(_K),'sound_voll.wav fehlt: serien/reels_ohne_stimme/REZEPT.md'
_m=wavfile.read(_K)[1].astype(float)/32768; b=.6105; _z=lambda k:.16+b*k; _X=int(.012*SR); _M=N+SR*6; MUS=np.zeros((_M,2)); PEGEL=[]; RUHE=[]; ABSTAND=13; NAH={}
_db=lambda x:10**(np.asarray(x)/20); _f=lambda x,k,g,n=2:sosfiltfilt(butter(n,g,k,fs=SR,output='sos'),x,axis=0); _sat=lambda x,d:np.tanh(x*d)/np.tanh(d)
tp=lambda g:lambda s:_f(s,'low',g); hoch=lambda g:lambda s:_f(s,'high',g); funk=lambda s:_sat(_f(s.mean(1),'band',[480,2600],3)*3,1.6)[:,None]*np.ones((1,2))
def lege(x,t,g=1):
    if x.ndim==1: x=x[:,None]*np.ones((1,2))
    i=int(round(t*SR)); j=max(0,-i); i=max(0,i); x=x[j:j+_M-i]; MUS[i:i+len(x)]+=x*g
def stueck(a,c,zeit,g=1,filt=None):
    i=max(0,int(_z(a)*SR)-_X); j=min(len(_m),int(_z(c)*SR)+_X); s=_m[i:j].copy(); s=filt(s) if filt else s; q=np.linspace(0,np.pi/2,2*_X)[:,None]; s[:2*_X]*=np.sin(q); s[-2*_X:]*=np.cos(q); lege(s,zeit-(_z(a)-i/SR),g)
def schlag(t,g=.1): x=_sat(boom(2.6,40,2.1),2.2); lege(x,t,g); lege(_f(_sat(boom(1.4,52,4),6),'band',[140,600]),t,g*.5)
def anlauf(d,lo=300,hi=7000): t=T(d); return norm(whoosh(d,lo,hi)*.4+flt(nz(d),'band',[lo*2,hi])*(t/d)**3+.5*flt(nz(d),'low',500)*(t/d)**2)*np.clip((d-t)/.02,0,1)
def tick(h=1): t=T(.09); return norm(sum(np.sin(2*np.pi*q*h*t+i)*np.exp(-t*(70+25*i)) for i,q in enumerate((1180,2470,3920)))+.7*flt(nz(.09),'band',[2200,7000])*np.exp(-t*200))
def ticken(a,c,g=.1,n=2): [lege(tick((1,.82)[i%2]),x,g) for i,x in enumerate(np.arange(a,c-.02,b/n))]
def herzen(a,c,g=.16): [lege(heart(),x,g) for x in np.arange(a,c-.1,b)]
_KB=lambda x:_f(x,'high',60)+.58*_f(x,'high',1500); _pg=lambda x:20*np.log10(np.sqrt((_KB(x)**2).mean())+1e-9)
def _mess(p): s=subprocess.run(['ffmpeg','-hide_banner','-i',p,'-map','0:a','-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr.split('Summary:')[1]; return [float(re.search(k+r':\s+(-?[\d.]+)',s)[1]) for k in('I','LRA','Peak')]
def mische(MU,FX,stimme,bild,ziel,MV=0):                                   # ersetzt die Mischung aus tonlib: Abschnittspegel, je Satz eigene Absenkung, -14 LUFS am fertigen MP4 gemessen
    x=wavfile.read(stimme)[1].astype(float)/32768; vo=np.zeros(_M); n=min(N,len(x)); vo[:n]=x[:n]; vo=norm(vo,.8); t=np.arange(_M)/SR
    W=json.load(open(f'{H}/../words/short_{NR}.json')); W=W.get('words',W) if isinstance(W,dict) else W; S=[]
    for w in W:
        if S and w['start']-S[-1][1]<.22: S[-1][1]=w['end']
        else: S.append([w['start'],w['end']])
    k=_db(-20-np.median([_pg(vo[int(a*SR):int(c*SR)]) for a,c in S])); vo*=k; mu=MUS+np.stack([MU.l[:_M],MU.r[:_M]],1)*.3*k; fx=np.stack([FX.l[:_M],FX.r[:_M]],1)*1.05*k; mu=mu+.5*_f(_sat(_f(mu,'low',130)*3,2.5),'band',[150,420]); P=[]
    for a,c,g in PEGEL: q=-17.5+g-_pg(mu[int(a*SR):int(c*SR)]); q=min(q,30); P+=[(a if g>=-3 else a+.05,q),(c-.01,q)]
    if P: mu*=_db(np.interp(t,[a for a,_ in P],[g for _,g in P]))[:,None]
    ruhe=np.ones(_M)
    for a,c in RUHE: ruhe*=1-np.clip((t-a)/.10,0,1)*(t<c-.003)*.997
    mu*=ruhe[:,None]; lei=mu-.45*_f(mu,'band',[1000,4000]); tief=_f(mu,'low',140); D_=np.zeros(_M)
    for a,c in S:
        i,j=int(a*SR),int(c*SR); soll=_pg(vo[i:j])-next((d for q,d in NAH.items() if abs(q-a)<.1),ABSTAND); u,o=-40.,0.
        for _ in range(12): q=(u+o)/2; u,o=(u,q) if _pg((lei-tief)[i:j]*_db(q)+tief[i:j]*_db(q/2))>soll else (q,o)
        D_=np.minimum(D_,u*np.interp(t,[a-.14,a-.01,c-.02,c+.28],[0,1,1,0]))
    an=np.clip(-D_/6,0,1)[:,None]; m2=(mu*(1-an)+lei*an-tief)*_db(D_)[:,None]+tief*_db(D_/2)[:,None]; f2=fx*_db(np.clip(D_,-5,0))[:,None]
    ab=[round(float(_pg(vo[int(a*SR):int(c*SR)])-_pg(m2[int(a*SR):int(c*SR)])),1) for a,c in S]; fxa=[round(float(_pg(vo[int(a*SR):int(c*SR)])-_pg(f2[int(a*SR):int(c*SR)])),1) for a,c in S]
    y=(m2+f2+vo[:,None])[:N]*np.clip((D-np.arange(N)/SR)/.15,0,1)[:,None]; tmp=ziel+'.wav'; wavfile.write(tmp,SR,(y/np.abs(y).max()).astype(np.float32)); g=-14-_mess(tmp)[0]; roh=ziel+'.bild.mp4'
    vc=['-c:v','copy'] if os.environ.get('BILD')=='fertig' else ['-c:v','libx264','-crf',os.environ.get('CRF','19'),'-preset',os.environ.get('PRESET','medium'),'-pix_fmt','yuv420p']
    subprocess.run(['ffmpeg','-v','error','-y','-i',bild,'-an',*vc,'-t',str(D),roh],check=True)
    for _ in range(4):
        subprocess.run(['ffmpeg','-v','error','-y','-i',roh,'-i',tmp,'-map','0:v','-map','1:a','-c:v','copy','-af',f'volume={g:.2f}dB,aresample=192000,alimiter=limit=0.79:attack=4:release=60:level=false,aresample=48000','-c:a','aac','-b:a','256k','-movflags','+faststart','-t',str(D),ziel],check=True); I,LRA,TP=_mess(ziel)
        if abs(I+14)<.15: break
        g+=-14-I
    os.remove(roh)
    if os.environ.get('SPUREN'): [wavfile.write(f"{os.environ['SPUREN']}_{q}.wav",SR,w[:N].astype(np.float32)) for q,w in(('musik',m2),('fx',f2),('stimme',vo))]
    print(f'{ziel[-22:]}: {I} LUFS, Spitze {TP} dBTP, LRA {LRA}; Stimme ueber Musik je Satz (dB) {ab}; ueber Effekten {fxa}',flush=True)
