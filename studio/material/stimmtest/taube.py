import json,base64,urllib.request as u,sys,time
t=open('text.txt').read().strip().replace('„','"').replace('“','"')
def go(ref,out,ctl):
    d={"text":t,"language":"german","tag":"audiobook","voice_audio_b64":base64.b64encode(open(ref,'rb').read()).decode(),"controls":ctl,"format":"wav"}
    a=time.time();r=json.load(u.urlopen(u.Request('http://127.0.0.1:8089/predict',json.dumps(d).encode(),{'content-type':'application/json'}),timeout=600));open(out,'wb').write(base64.b64decode(r['audio_b64']));print(out,round(time.time()-a),flush=True)
go(sys.argv[1],sys.argv[2],json.loads(sys.argv[3]))
