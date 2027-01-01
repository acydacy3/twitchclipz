"""Fuer alle Reihen, SZENEN=serien/<reihe>/szenen setzen. Eine Datei je Folge: folgeNN/text.txt. | trennt Untertitel, * = Schluesselwort (gelb), Zeilenende "#Pause Tempo".
python3 folgen.py sprich NN ziel.txt        Sprechfassung fuer tts.py
python3 folgen.py pruef NN                  gleich dem Skript?
python3 folgen.py zeiten NN words.json      schreibt folgeNN/zeiten.js"""
import json,os,re,sys
H=os.environ.get('SZENEN') or sys.exit('SZENEN fehlt: Ordner serien/<reihe>/szenen angeben'); was,nn=sys.argv[1:3]; Z=[l.strip() for l in open(f'{H}/folge{nn}/text.txt',encoding='utf-8') if l.strip()]
ab=[re.split(r'\s+#',z) for z in Z]; grp=[[g.strip() for g in a[0].split('|')] for a in ab]
ZIF={'NEUNZEHNHUNDERT FÜNFUNDSIEBZIG':'1975','NEUNZEHNHUNDERT ACHTUNDSIEBZIG':'1978','NEUNZEHNHUNDERT NEUNUNDSIEBZIG':'1979','DREIHUNDERTFÜNFZIG':'350','DREIUNDFÜNFZIG':'53','NEUNUNDZWANZIGSTEN':'29.','NEUNZEHNHUNDERT DREIUNDACHTZIG':'1983','NEUNZEHNHUNDERT NEUNUNDACHTZIG':'1989','DREIHUNDERTSECHZIG':'360','ZWEITAUSENDDREI':'2003','ZWEITAUSENDZEHN':'2010','SIEBENUNDZWANZIG':'27','EINUNDDREISSIG':'31','FÜNFUNDSIEBZIG':'75','DREIUNDZWANZIGSTEN':'23.','NEUNHUNDERT':'900','EINUNDDREIßIG':'31'}
zif=lambda s:re.sub(r'\b('+'|'.join(ZIF)+r')\b',lambda m:ZIF[m[0]],s)      # nur ganze Woerter: aus ZWEITAUSENDDREIZEHN wurde sonst 2003ZEHN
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
