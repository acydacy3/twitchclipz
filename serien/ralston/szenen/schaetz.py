"""Vorlaeufige Zeiten aus text.txt, solange die Stimme fehlt: python3 schaetz.py NN"""
import re,json,sys,os,subprocess
n=sys.argv[1]; H=os.path.dirname(os.path.abspath(__file__)); t=0.05; W=[]
for z in open(f'{H}/folge{n}/text.txt'):
    if not z.strip(): continue
    a,*p=re.split(r'\s+#',z.strip()); p=float((p or ['.4'])[0].split()[0])
    for w in a.replace('|',' ').replace('*','').split():
        d=.13+.052*len(w.strip('.,?'))
        W.append(dict(word=w,start=round(t,2),end=round(t+d-.03,2))); t+=d+(.22 if w[-1] in '.?:,' else 0)
    t+=p*.6
f=f'/tmp/schaetz{n}.json'; json.dump(W,open(f,'w')); subprocess.run(['env','SZENEN='+H,'python3',f'{H}/../../../studio/stile/folgen.py','zeiten',n,f]); os.remove(f)
