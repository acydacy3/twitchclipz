# python3 zeiten.py worte.json zeiten.js : Zeitmarken und Untertitel des Stiltests aus den Wortzeiten
import json,sys
w=json.load(open(sys.argv[1]));w=w.get('words',w) if isinstance(w,dict) else w
n=['ein','fels','loest','sich0','und1','klemmt','seinen','arm','ein2','aron','ralston','zieht','er1','drueckt','er2','tritt','nichts','bewegt','sich','rund','dreihundert','kilo','halten','ihn','fest','ueber','ihm','dreissig','meter','felsen','und2','niemand','weiss','wo','er3','ist']
assert len(w)==len(n),(len(w),[x.get('word') for x in w])
Z={k:round(x['start'],2) for k,x in zip(n,w)};Z['ende']=round(w[-1]['end']+1.3,2);Z['krach']=round(Z['klemmt']-.02,2)
U=[('ein','EIN FELS',0),('loest','LÖST SICH.',0),('und1','UND KLEMMT',0),('seinen','SEINEN ARM EIN.',1),('aron','ARON RALSTON',0),('zieht','ZIEHT.',1),('er1','ER DRÜCKT.',1),('er2','ER TRITT.',1),('nichts','NICHTS',1),('bewegt','BEWEGT SICH.',0),('rund','RUND',0),('dreihundert','360 KILO',1),('halten','HALTEN IHN FEST.',0),('ueber','ÜBER IHM:',0),('dreissig','30 METER FELS.',1),('und2','UND NIEMAND',1),('weiss','WEISS,',0),('wo','WO ER IST.',1)]
open(sys.argv[2],'w').write('const Z='+json.dumps(Z)+',UT='+json.dumps([[Z[a],b,c] for a,b,c in U],ensure_ascii=False)+';window.DUR=Z.ende;\n');print(Z)
