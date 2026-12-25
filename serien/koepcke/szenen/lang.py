"""Langfassung in 16:9 aus den Folgen-Szenen. folgelang/plan.txt: "@Folge.Szene Text" oder "@nN Text" (neue Szene in folgelang/neu.js).
python3 lang.py  -> folgelang/text.txt, ../skript/short_lang.txt und (wenn zeiten.js da ist) folgelang/szenen.js"""
import json,os,re
H=os.path.dirname(os.path.abspath(__file__)); D=H+'/folgelang'; Z=[l.strip() for l in open(D+'/plan.txt',encoding='utf-8') if l.strip()]
W=[re.match(r'@(\S+) (.*)',z).groups() for z in Z]
open(D+'/text.txt','w',encoding='utf-8').write('\n'.join(w[1] for w in W)+'\n')
open(H+'/../skript/short_lang.txt','w',encoding='utf-8').write('\n'.join(re.sub(r'\s+#.*','',w[1]).replace('*','').replace(' | ',' ') for w in W)+'\n')
def quer(s):
    s=re.sub(r"hash\(([^()]*)\)\*(1080|1300|W)\b",r"qx(hash(\1)*\2,\2)",s)
    s=s.replace('c.rect(0,0,W,H)','c.rect(-900,-600,2900,2900)').replace('X.translate(540,1190)','QT(540,1190)')
    s=s.replace('hash(i)*1500','hash(i)*2600').replace('%1500)+1500)%1500-200','%2600)+2600)%2600-760').replace('%1700+1700)%1700-300','%2700+2700)%2700-800').replace(',1600)-260',',2700)-800')
    s=s.replace('i<46;','i<130;').replace('hash(i+3)*620','hash(i+3)*1250')   # Blaetterdach reicht bis in die Ecken
    # Einzelne Bildteile, die im Hochformat ausserhalb des Bildes endeten oder zu schmal standen
    for a,b in (('[420,850],[560,850],','[420,600],[560,600],'),('[620,1600],[360,1600]','[620,2300],[360,2300]'),('[[470,820],[600,820]','[[470,500],[600,500]'),(',1700],[-20,1700]]',',2300],[-20,2300]]'),
      ("'M-60,330 C","'M-1500,300 L-60,330 C"),('100,640 -60,640 Z','100,640 -60,640 L-1500,660 Z'),('[[600,760],[1400,740],[1400,900],[700,860]]','[[600,760],[2700,730],[2700,1000],[700,860]]'),
      ('x=110+(i%10)*96,y=250+(i/10|0)*112','x=-637+(i%23)*107,y=440+(i/23|0)*215'),('h=i==47','h=i==57'),('c.scale(q*(h&&t>m+.9?','c.scale(1.35,1.35);c.scale(q*(h&&t>m+.9?'),
      ('x=190+(i%4)*233,y=420+(i/4|0)*300','x=-560+i*220,y=780'),("'KRÄÄH',760,330,170","'KRÄÄH',790,215,125")): s=s.replace(a,b)
    s2='';i=0
    for m in re.finditer(r'for\(let i=0;i<(\d+);i\+\+\)(P\(c,\[\[i\*150-120|ell\(c,i\*1[567]0-40|stamm\(c,i\*210-60|P\(c,\[\[i\*280-60)',s):
        s2+=s[i:m.start()]+f'for(let i=-6;i<{int(m[1])+6};i++)'+m[2]; e=s.index(';',m.end()) if ';' in s[m.end():] else m.end(); s2+=re.sub(r'\[i%(\d)\]',r'[(i+6)%\1]',s[m.end():e]); i=e
    s=s2+s[i:]
    s=re.sub(r'fenster\(c,860,560,1\.15,t,([01])\)',r'kabx(c,t,\1,sitz);fenster(c,860,560,1.15,t,\1)',s)
    s=re.sub(r"if\(t<m&&t>a\+\.25\)\{laut\(X,'17'.*?\}\}",'}',s)
    return re.sub(r'\bstarte\(','return(',s)
if os.path.exists(D+'/zeiten.js'):
    out=['// erzeugt von lang.py, nicht von Hand aendern']
    # je Folge eigene Sicht auf L und GR: Index der Folge -> Zeile im Langskript
    out.append('const LANG_L=L,LANG_GR=GR,TEIL={};')
    for f in range(1,7):
        k={}
        for j,(w,_) in enumerate(W):
            m=re.match(rf'{f}\.(\d+)(?:\+(\d))?$',w)
            if m: k[int(m[1])]=(j,int(m[2] or 0))
        out.append(f'TEIL[{f}]=(()=>{{const MA={json.dumps(k)},L=[],GR=[];for(let i=0,l=0;i<20;i++){{const m=MA[i];if(m){{l=m[0];L[i]=LANG_L[l];GR[i]=[LANG_GR[l][0],...LANG_GR[l].slice(1+m[1])]}}else{{L[i]=LANG_L[l+1]??ENDE;GR[i]=[1e6]}}}}const ENDE_=ENDE;')
        out.append(quer(open(f'{H}/folge0{f}/scene.js',encoding='utf-8').read())+'\n})();')
    out.append('const NI='+json.dumps([next((j for j,(w,_) in enumerate(W) if w==f'n{k}'),0) for k in range(8)])+';   // Zeile je neuer Szene')
    out.append(quer(open(D+'/neu.js',encoding='utf-8').read()))
    r=[]
    for j,(w,_) in enumerate(W):
        if w[0]=='n': r.append(f'(t)=>NEU[{w[1:]}](t,t-L[{j}],j=>GR[{j}][Math.min(j,GR[{j}].length-1)])')
        else:
            f,i=w.split('+')[0].split('.'); s=int((w.split('+')+['0'])[1])
            r.append(f'(t)=>TEIL[{f}][{i}](t,t-L[{j}],j=>GR[{j}][Math.min(j?j+{s}:0,GR[{j}].length-1)])')
    kap={}
    for j,(w,_) in enumerate(W):
        for a,n in (('n1','LIMA, 1971'),('1.2','DER FLUG'),('1.13','DER ERSTE TAG'),('3.3+1','DER VIERTE TAG'),('4.9','DER FLUSS'),('5.2','DIE HÜTTE'),('6.0','DIE RETTUNG'),('6.6','DANACH')):
            if w==a: kap[j]=n
    out.append('starteQuer(['+',\n'.join(r)+'],'+json.dumps(kap,ensure_ascii=False)+');')
    open(D+'/szenen.js','w',encoding='utf-8').write('\n'.join(out)); print('szenen.js',len(r),'Szenen, Kapitel',kap)
