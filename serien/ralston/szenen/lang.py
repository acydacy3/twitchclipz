"""Langfassung 16:9 aus den Folgen-Szenen. folgelang/plan.txt: "@Folge.Satz[.Gruppe] Text"; "== Ln" beginnt ein Sprechstueck.
python3 lang.py texte            -> folgeLn/text.txt und skript/short_Ln.txt fuer klonen.py und fuegen.py
python3 lang.py plan             -> aus voiceover/short_Ln.mp3 + words: short_lang.mp3/json/txt, folgelang/zeiten.js (LP = Abspielplan)
Abspielplan: [ab, bis, Folge, [[Zeit lang, Zeit Folge],..]]. Gleich viele Gruppen wie im Original: gruppenweise, sonst gleichmaessig."""
import json,os,re,subprocess,sys
H=os.path.dirname(os.path.abspath(__file__)); R=H+'/..'; S={}; k=None
for z in open(H+'/folgelang/plan.txt',encoding='utf-8'):
    z=z.strip()
    if z.startswith('=='): k=z[3:]; S[k]=[]
    elif z: S[k].append(re.match(r'@(\S+) (.*)',z).groups())
klar=lambda s:re.sub(r'\s+#.*','',s).replace('*','').replace(' | ',' ')
if sys.argv[1]=='texte':
    for k,Z in S.items():
        os.makedirs(f'{H}/folge{k}',exist_ok=True); open(f'{H}/folge{k}/text.txt','w').write('\n'.join(z[1] for z in Z)+'\n'); open(f'{R}/skript/short_{k}.txt','w').write('\n'.join(klar(z[1]) for z in Z)+'\n')
    print(sum(len(klar(z[1]).split()) for Z in S.values() for z in Z),'Woerter')
else:
    if sys.argv[1]=='plan':
        dauer=lambda f:float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]))
        P=.75; t=0; W=[]; ein=[]; filt=''
        for i,k in enumerate(S):
            f=f'{R}/voiceover/short_{k}.mp3'; w=json.load(open(f'{R}/words/short_{k}.json')); w=w.get('words',w) if isinstance(w,dict) else w
            W+=[{**x,'start':round(x['start']+t,3),'end':round(x['end']+t,3)} for x in w]; ein+=['-i',f]; filt+=f'[{i}]aresample=48000,apad=pad_dur={P}[a{i}];'; t+=dauer(f)+P
        subprocess.run(['ffmpeg','-v','error','-y',*ein,'-filter_complex',filt+''.join(f'[a{i}]' for i in range(len(S)))+f'concat=n={len(S)}:v=0:a=1','-b:a','192k',f'{R}/voiceover/short_lang.mp3'],check=True)
        json.dump(W,open(f'{R}/words/short_lang.json','w'),ensure_ascii=False)
    Z=[z for k in S for z in S[k]]; open(f'{H}/folgelang/text.txt','w').write('\n'.join(z[1] for z in Z)+'\n'); open(f'{R}/skript/short_lang.txt','w').write('\n'.join(klar(z[1]) for z in Z)+'\n')
    subprocess.run(['env','SZENEN='+H,'python3',H+'/../../../studio/stile/folgen.py','zeiten','lang',f'{R}/words/short_lang.json'] if sys.argv[1]=='plan' else ['python3',H+'/schaetz.py','lang'],check=True)   # 'probe' = geschaetzte Zeiten
    q=open(H+'/folgelang/zeiten.js').read(); GR=json.loads(re.search(r'GR=(\[\[.*?\]\])',q)[1]); L=json.loads(re.search(r'L=(\[.*?\]),GR',q)[1]); E=float(re.search(r'ENDE=([\d.]+)',q)[1]); LP=[]
    for i,(r,_) in enumerate(Z):
        f,s,*j=r.split('.'); s=int(s); j=int(j[0]) if j else 0; g=open(f'{H}/folge{f}/zeiten.js').read(); g2=json.loads(re.search(r'GR=(\[\[.*?\]\])',g)[1]); e=float(re.search(r'ENDE=([\d.]+)',g)[1])
        a,b=L[i],L[i+1] if i+1<len(L) else E; q0=g2[s][j:] ; q1=g2[s+1][0]-.06 if s+1<len(g2) else e-.4
        # Beim Wechsel auf Gruppe 0 kurz nach dem Schnitt der Folge beginnen
        p=[[a,q0[0]+.06]]+([[x,y+.06] for x,y in zip(GR[i][1:],q0[1:])] if len(q0)==len(GR[i]) else [])+[[b,q1]]
        LP.append([a,b,f,[[round(x,2),round(y,2)] for x,y in p]])
        v=(q1-q0[0])/(b-a); print(r,round(b-a,1),'s','Tempo %.2f'%v,'' if .55<v<1.7 else '<<<')
    UT=json.loads(re.search(r'UT=(\[\[.*\]\]),ENDE',q)[1]); open(H+'/folgelang/lang.js','w').write('window.LANG='+json.dumps(dict(LP=LP,UT=UT,E=E),ensure_ascii=False)+';')
