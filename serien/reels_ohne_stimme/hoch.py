# hoch.py serien/<name> [--wirklich]: Einzelvideo OHNE Stimme (upload.py verlangt eine Stimme). Pruefung und Tags wie upload.py
import json,os,subprocess,sys
R=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../..')
if os.path.realpath(os.getcwd())!=os.path.realpath(R): sys.exit('nur aus dem Hauptordner starten, sonst greift der Freigabeschutz nicht')
sys.path.insert(0,R+'/studio')
from upload import tags; from metrik import zugang
s=sys.argv[1]; m=json.load(open(s+'/metadata.json')); e=m['shorts'][0]; f=os.path.normpath(s+'/'+e['file']); lp=s+'/upload_log.json'
if os.path.exists(lp): sys.exit('schon hochgeladen')
T=tags(e,m); print(e['title'],e['publish_at'],f,', '.join(T),sep='\n')
if '--wirklich' in sys.argv:
    if subprocess.run([sys.executable,'studio/gate.py',f]).returncode: sys.exit('Gate rot')
    from googleapiclient.http import MediaFileUpload
    r=zugang()[0].videos().insert(part='snippet,status',media_body=MediaFileUpload(f,resumable=True),body={'snippet':{'title':e['title'],'description':e['description'],'tags':T,'categoryId':'22','defaultLanguage':'de','defaultAudioLanguage':'de'},'status':{'privacyStatus':'private','selfDeclaredMadeForKids':False,'publishAt':e['publish_at']}}).execute()
    json.dump({'01':{'video_id':r['id'],'publish_at':e['publish_at']}},open(lp,'w'),indent=1); print('hochgeladen',r['id'])
