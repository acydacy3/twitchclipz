"""Eine Datei je Folge: folgeNN/text.txt. | trennt Untertitel, * = Schluesselwort (gelb), Zeilenende "#Pause Tempo".
python3 zeiten.py sprich NN ziel.txt        Sprechfassung fuer tts.py
python3 zeiten.py pruef NN                  gleich dem Skript?
python3 zeiten.py zeiten NN words.json      schreibt folgeNN/zeiten.js"""
import json,os,re,sys
H=os.environ.get('SZENEN') or os.path.dirname(os.path.abspath(__file__)); was,nn=sys.argv[1:3]; Z=[l.strip() for l in open(f'{H}/folge{nn}/text.txt',encoding='utf-8') if l.strip()]
ab=[re.split(r'\s+#',z) for z in Z]; grp=[[g.strip() for g in a[0].split('|')] for a in ab]
zif=lambda s:s.replace('DREIHUNDERTSECHZIG','360').replace('ZWEITAUSENDDREI','2003').replace('ZWEITAUSENDZEHN','2010').replace('SIEBENUNDZWANZIG','27').replace('EINUNDDREISSIG','31').replace('FÜNFUNDSIEBZIG','75').replace('DREIUNDZWANZIGSTEN','23.').replace('NEUNHUNDERT','900').replace('EINUNDDREIßIG','31')
rein=lambda g:re.sub(r'\*$','',g)
if was=='sprich':
    aus=[]
    for a,g in zip(ab,grp):
        p=(a[1].split()+['1'])[:2]; aus.append(re.sub('[„“]','',' '.join(map(rein,g)))+f'|{p[0]}|{p[1]}')
    open(sys.argv[3],'w',encoding='utf-8').write('\n'.join(aus))
elif was=='pruef':
    n=lambda s:re.findall(r'\w+',s); a=n(' '.join(rein(x) for g in grp for x in g)); b=n(open(f'{H}/../skript/short_{nn}.txt',encoding='utf-8').read()); print(nn,'gleich' if a==b else [(i,x,y) for i,(x,y) in enumerate(zip(a,b)) if x!=y][:3])
else:
    W=json.load(open(sys.argv[3])); W=W.get('words',W) if isinstance(W,dict) else W; k=0; L=[]; U=[]; G=[]
    for g in grp:
        r=[]
        for x in g:
            s=x.endswith('*'); x=rein(x); n=len(x.split()); a,b=W[k]['start'],W[k+n-1]['end']; r.append(round(a,2)); U.append([round(a,2),zif(x.upper()),round(b,2),int(s)]); k+=n
        G.append(r); L.append(r[0])
    assert k==len(W),(k,len(W))
    for i,u in enumerate(U): u[2]=round(min(u[2]+.45,U[i+1][0]) if i+1<len(U) else u[2]+1,2)
    L[0]=0; e=round(W[-1]['end']+1.5,2); open(f'{H}/folge{nn}/zeiten.js','w').write('const L=%s,GR=%s,UT=%s,ENDE=%s;'%(json.dumps(L),json.dumps(G),json.dumps(U,ensure_ascii=False),e)); print(nn,e,'s')
