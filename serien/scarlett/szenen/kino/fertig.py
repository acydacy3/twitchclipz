# Hochskalieren, Bloom, Farbe, Korn, Schrift in voller Aufloesung. fertig.py BILDER SCHRIFT bogen t1,t2.. ziel.jpg [spalten] | video ziel.mp4 [von bis]
import sys,os,re,json,subprocess,numpy as np,cv2
from PIL import Image,ImageDraw,ImageFont,ImageFilter
H=os.path.dirname(os.path.abspath(__file__)); Z=re.sub(r'//.*','',open(H+'/../zeiten.js').read()); js=lambda n:json.loads(re.search(n+r"=(\[.*?\]);",Z,re.S).group(1).replace("'",'"')); TXT,ORT,ZL,CUT=js('TXT'),js('ORT'),js('ZAEHLER'),js('SCHNITT')
GELB=(255,190,38); ein=lambda t,a:max(0,min(1,(t-a+1e-6)/.13)); F32=lambda v:np.array(v,np.float32)
fnt=lambda s:ImageFont.truetype(sys.argv[2],int(s))
def passt(s,g,b): w=fnt(g).getlength(s); return fnt(g*b/w) if w>b else fnt(g)
def zeile(im,s,cy,f,farbe,a=1.,pop=0.,cx=525):
    if a<=0: return
    f=fnt(f.size*(1+.16*pop)); p=(cx-f.getlength(s)/2,cy); L=Image.new('RGBA',im.size,(0,0,0,0)); ImageDraw.Draw(L).text((p[0],p[1]+7),s,font=f,anchor='lm',fill=(0,0,0,235),stroke_width=int(f.size*.10),stroke_fill=(0,0,0,235)); L=L.filter(ImageFilter.GaussianBlur(5))
    ImageDraw.Draw(L).text(p,s,font=f,anchor='lm',fill=farbe,stroke_width=max(4,int(f.size*.065)),stroke_fill=(6,5,8))
    if a<1: L.putalpha(L.getchannel('A').point(lambda v:int(v*a)))
    im.alpha_composite(L)
def pfote(d,x,y,r,f): d.ellipse((x-r*.62,y-r*.05,x+r*.62,y+r*.85),fill=f); [d.ellipse((x+a*r-r*.24,y+b*r-r*.30,x+a*r+r*.24,y+b*r+r*.30),fill=f) for a,b in((-.72,-.10),(-.27,-.52),(.27,-.52),(.72,-.10))]
def text(im,t):
    if t<ORT[1]-1e-6: zeile(im,ORT[2],1090,passt(ORT[2],50,800),(226,232,245))
    for a,b,z1,z2,t2,gr in TXT:
        if not(a-1e-6<=t<b-1e-6): continue
        m=1190 if not z2 or a==2.6 else 1215; g1,g2=(118,168) if gr else (106,112)
        if a>12: g1,g2=(104,132)
        zeile(im,z1,m-((74 if gr else 58) if z2 else 0),passt(z1,g1,840),(255,255,255),1.,1-ein(t,a) if a>.1 else 0)
        if z2 and t>=t2-1e-6: zeile(im,z2,m+(66 if gr else 58),passt(z2,g2,840),GELB,1.,1-ein(t,t2))
    st=[(a,n) for a,n in ZL if t>=a-1e-6]
    if st and t<12.98-1e-6:
        ta,n=st[-1]; pop=1-ein(t,ta); L=Image.new('RGBA',im.size,(0,0,0,0)); d=ImageDraw.Draw(L); d.rounded_rectangle((212,150,868,262),56,fill=(6,8,14,178))
        for i in range(5): pfote(d,278+82*i,206,(30 if i<n else 25)*(1+.5*pop*(i==n-1)),GELB if i<n else (120,130,150,150))
        im.alpha_composite(L); zeile(im,f'{n}/5',206,fnt(88),(255,255,255),1.,pop,cx=752)
def entw(o_,n):
    t=n/24; i=max(k for k,c in enumerate(CUT) if t>=c-1e-6); B=np.zeros((1920,1080,3),np.float32)
    for o,h in ([(0,1065),(1315,605)] if i==1 else [(0,1920)]):
        g=cv2.imread(f'{o_}/{n:04d}_{o}.png')
        if g is None: raise SystemExit(f'fehlt: {n} {o}')
        l=(g/255.).astype(np.float32)**2.2; hell=l*np.clip((l.max(2,keepdims=True)-.42)/.4,0,1); gl=sum(cv2.GaussianBlur(hell,(0,0),q)*.29 for q in(6,22,60)); g=(1-(1-np.clip(l,0,1))*(1-np.clip(gl,0,1)))**(1/2.2)
        g=cv2.resize(g,(1080,h),interpolation=cv2.INTER_LANCZOS4); B[o:o+h]=np.clip(g+(g-cv2.GaussianBlur(g,(0,0),1.6))*.55,0,1)
    y,x=np.mgrid[-1:1:1920j,-1:1:1080j]; B*=(1-.34*np.clip((x*x*.55+y*y*.75)-.35,0,1))[...,None].astype(np.float32)
    if t<8.1-1e-6: B=B*(1+(1-B.mean(2,keepdims=True))*F32([.07,.0,-.02]))
    if -1e-6<=t-8.125<1.5/24: B=np.clip(B*1.4+F32([.10,.20,.27]),0,1)
    B=np.clip(B+np.random.default_rng(n).normal(0,.011,(1920,1080,1)).astype(np.float32),0,1)
    if i==1: B[1065:1315]=0
    im=Image.fromarray((B[...,::-1]*255).astype(np.uint8)).convert('RGBA'); text(im,t); return im.convert('RGB')
if __name__=='__main__':
    o_,art,a=sys.argv[1],sys.argv[3],sys.argv[4:]
    if art=='bogen':
        I=[entw(o_,int(round(float(x)*24))).resize((300,533)) for x in a[0].split(',')]; sp=int((a+[6])[2]); K=Image.new('RGB',(300*sp,533*-(-len(I)//sp))); [K.paste(im,(300*(i%sp),533*(i//sp))) for i,im in enumerate(I)]; K.save(a[1],quality=90)
    else:
        v,b=(int(a[1]),int(a[2])) if len(a)>2 else (0,370)
        p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s','1080x1920','-r','24','-i','-','-c:v','libx264','-preset','medium','-crf','15','-pix_fmt','yuv420p','-movflags','+faststart',a[0]],stdin=subprocess.PIPE)
        for n in range(v,b): p.stdin.write(entw(o_,n).tobytes())
        p.stdin.close(); p.wait(); print('ok',a[0],b-v)
