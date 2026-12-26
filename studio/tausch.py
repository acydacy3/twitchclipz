# tausch.py NN : neue Okene-Fassung hochladen (Titel, Text, Tags, Termin von der alten), Playlist umhaengen, alte aus der Planung (privat, nicht geloescht)
import sys,json,subprocess
from metrik import zugang
from googleapiclient.http import MediaFileUpload
G=__import__('os').path.dirname(__import__('os').path.dirname(__import__('os').path.abspath(__file__)))+'/';n=sys.argv[1];yt=zugang()[0];p=G+'serien/okene/upload_log.json';L=json.load(open(p));alt=L[n]['video_id']
if L[n].get('stimme')==3:sys.exit('schon getauscht')
O=G+'serien/okene/'
if subprocess.run(['python3',G+'studio/gate.py',G+f'output/okene/okene_{n}.mp4','--stimme',O+f'voiceover/short_{n}.mp3','--words',O+f'words/short_{n}.json','--skript',O+f'skript/short_{n}.txt']).returncode:sys.exit('Gate rot')
a=yt.videos().list(part='snippet,status',id=alt).execute()['items'][0];s=a['snippet'];t=a['status'].get('publishAt')
assert t and a['status']['privacyStatus']=='private',a['status']
r=yt.videos().insert(part='snippet,status',media_body=MediaFileUpload(G+f'output/okene/okene_{n}.mp4',resumable=True),body={'snippet':{k:s[k] for k in('title','description','tags','categoryId','defaultLanguage','defaultAudioLanguage') if k in s},'status':{'privacyStatus':'private','publishAt':t,'selfDeclaredMadeForKids':False}}).execute();neu=r['id']
L[n]={'video_id':neu,'publish_at':t,'stimme':3,'ersetzt':alt};json.dump(L,open(p,'w'),ensure_ascii=False,indent=1);print(n,'neu',neu,t,s['title'],flush=True)
yt.videos().update(part='status',body={'id':alt,'status':{'privacyStatus':'private','selfDeclaredMadeForKids':False}}).execute()
P='PLTK8wu63dmls'
for i in yt.playlistItems().list(part='snippet,contentDetails',playlistId=P,maxResults=50).execute()['items']:
    if i['contentDetails']['videoId']==alt:
        pos=i['snippet']['position'];yt.playlistItems().delete(id=i['id']).execute()
        try:yt.playlistItems().insert(part='snippet',body={'snippet':{'playlistId':P,'position':pos,'resourceId':{'kind':'youtube#video','videoId':neu}}}).execute()
        except Exception as e:yt.playlistItems().insert(part='snippet',body={'snippet':{'playlistId':P,'resourceId':{'kind':'youtube#video','videoId':neu}}}).execute();print('ohne Position',str(e)[:120])
for v in yt.videos().list(part='status,snippet',id=f'{neu},{alt}').execute()['items']:print(v['id'],v['status'],v['snippet']['title'])
