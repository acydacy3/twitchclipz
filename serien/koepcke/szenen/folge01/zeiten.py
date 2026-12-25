"""Untertitel in Sinngruppen, Zeiten aus words.json. python3 zeiten.py words.json ende > zeiten.js   (* = Schluesselwort, gelb)"""
import json,re,sys
G="""Sie fällt.* | Und sitzt dabei noch | angeschnallt* | in ihrem Sitz.
Drei Kilometer* | unter ihr: | Regenwald.* | Das Flugzeug | um sie herum | ist weg.*
Kurz vorher. | Heiligabend 1971* | über Peru.
Juliane Koepcke | ist siebzehn.* | Neben ihr | sitzt ihre Mutter.*
Dann wird es draußen | schwarz.*
Geschenke | und Weihnachtskuchen* | fliegen durch | die Kabine. | Die beiden | halten sich | an den Händen.*
Ein Blitz* | trifft die Tragfläche.
Ihre Mutter sagt, | ganz ruhig: | „Jetzt ist alles aus.“*
Das Flugzeug kippt | nach vorn. | Und zerbricht.*
Plötzlich ist es still.* | Nur noch Wind."""
W=json.load(open(sys.argv[1])); W=W.get('words',W) if isinstance(W,dict) else W
z=lambda w:(w.get('start',w.get('s')),w.get('end',w.get('e'))) if isinstance(w,dict) else (w[1],w[2])
k=0; L=[]; U=[]
for zeile in G.split('\n'):
    L.append(round(z(W[k])[0],2))
    for g in zeile.split('|'):
        g=g.strip(); s=g.endswith('*'); g=g.rstrip('*'); n=len(g.split()); a,b=z(W[k])[0],z(W[k+n-1])[1]; U.append([round(a,2),g.upper().replace('SS','SS'),round(b,2),int(s)]); k+=n
for i,u in enumerate(U): u[2]=round(min(u[2]+.45,U[i+1][0]) if i+1<len(U) else u[2]+.6,2)
L[0]=0
print('const L=%s,UT=%s,ENDE=%s;'%(json.dumps(L),json.dumps(U,ensure_ascii=False),sys.argv[2]))
