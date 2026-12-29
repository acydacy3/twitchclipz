# Kulisse (Garage aussen/innen), Feuer, Rauch, Funken, Balken, Licht. Masse in Dezimetern; Tor in x=0, innen x<0, Strasse x>0.
import bpy, numpy as np, os
from mathutils import Vector, Matrix, Euler
from puppe import *
S=lambda k:.16+.6105*k
def ex(t,a): return np.exp(-(t)/a) if t>=0 else 0.
def quader(name,c,g,m,rot=(0,0,0)):
    v=A([[x,y,z] for x in(-.5,.5) for y in(-.5,.5) for z in(-.5,.5)])*A(g); f=[[0,1,3,2],[4,6,7,5],[0,4,5,1],[2,3,7,6],[0,2,6,4],[1,5,7,3]]
    o=netzobj(name,v,f,m,smooth=False); o.location=c; o.rotation_euler=rot; return o
def zyl(name,c,r,h,m,n=20,rot=(0,0,0),r2=None):
    r2=r if r2 is None else r2; a=np.linspace(0,2*np.pi,n,endpoint=False); v=np.r_[np.c_[r*np.cos(a),r*np.sin(a),0*a-h/2],np.c_[r2*np.cos(a),r2*np.sin(a),0*a+h/2]]; i=np.arange(n); j=(i+1)%n
    f=np.r_[np.c_[i,j,j+n,i+n],np.c_[0*i[:n-2:2]+n,i[1:n-1:2]+n,i[2:n:2]+n,(i[2:n:2]+1)%n+n]]; o=netzobj(name,v,f,m); o.location=c; o.rotation_euler=rot; return o
def reifen(c,m,rot=(0,0,0)):
    a,b=np.meshgrid(np.linspace(0,2*np.pi,25),np.linspace(0,2*np.pi,13),indexing='ij'); v=np.stack([(2.3+.9*np.cos(b))*np.cos(a),(2.3+.9*np.cos(b))*np.sin(a),.85*np.sin(b)],-1).reshape(-1,3); o=netzobj('reifen',v,gitter(25,13),m); o.location=c; o.rotation_euler=rot; return o
class Welt:
    def __init__(s,cache):
        sc=s.sc=bpy.context.scene; s.cache=cache; z=np.load(cache+'/feuer.npz'); s.T,s.R=z['T'],z['S']; s.nF=len(s.T); H,W=s.T.shape[1:]
        s.img=bpy.data.images.new('feuer',W,H,alpha=True,float_buffer=True); s.img.colorspace_settings.name='Non-Color'; s.img.alpha_mode='CHANNEL_PACKED'
        G=256; q=np.random.default_rng(6).normal(size=(G,G)); fx,fy=np.meshgrid(np.fft.fftfreq(G)*G,np.fft.fftfreq(G)*G); f=np.hypot(fx,fy); f[0,0]=1; q=np.fft.ifft2(np.fft.fft2(q)*f**-1.75*(f>1.2)).real; q=np.clip(.5+q/q.std()*.19,0,1)     # kachelbare Wolken
        s.wolke=bpy.data.images.new('wolke',G,G,float_buffer=True); s.wolke.colorspace_settings.name='Non-Color'; s.wolke.pixels.foreach_set(np.repeat(q[...,None],4,2).astype(np.float32).ravel()); s.wolke.update()
        w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; nt=w.node_tree; nt.nodes.clear(); n=Nt(nt); o=nt.nodes.new('ShaderNodeOutputWorld'); g=n('SeparateXYZ',{0:n('TexCoord',aus='Generated')},aus=2)
        s.himmel=n('Background',{'Color':n.rampe(g,[(.0,(.030,.060,.13)),(.10,(.018,.042,.11)),(.5,(.004,.010,.034))]),'Strength':1.},aus=None); nt.links.new(s.himmel.outputs[0],o.inputs[0]); s.hrampe=[k for k in nt.nodes if k.type=='VALTORGB'][0].color_ramp
        s.mats(); s.innen=[]; s.aussen=[]; s.kulisse()
        q=A([[0,-.5,0],[0,.5,0],[0,.5,1],[0,-.5,1]],float); s.pool={'feuer':[], 'rauch':[], 'strahl':[], 'balken':[]}; s.ix={}
        for k,anz in (('feuer',26),('rauch',18),('strahl',3)):
            for i in range(anz):
                ob=netzobj(f'{k}{i}',q-([0,0,.5] if k!='feuer' else [0,0,0]),[[0,1,2,3]],s.m[k],smooth=False); uv=ob.data.uv_layers.new(name='uv'); uv.data.foreach_set('uv',[0,0,1,0,1,1,0,1]); s.pool[k].append(ob)
                ob.visible_shadow=ob.visible_diffuse=False; ob.visible_glossy=(k=='feuer')
        for i in range(8): s.pool['balken'].append(quader(f'balken{i}',(0,0,0),(1,1,1),s.m['glutholz']))
        s.nf=900; s.fk=netzobj('funken',np.zeros((s.nf*4,3)),np.arange(s.nf*4).reshape(-1,4),s.m['funken'],np.zeros((s.nf*4,3)),False); s.fk.visible_shadow=s.fk.visible_diffuse=False
        s.licht=[]
        for i in range(6):
            l=bpy.data.lights.new(f'l{i}','AREA'); ob=bpy.data.objects.new(f'l{i}',l); sc.collection.objects.link(ob); ob.visible_glossy=(i==5); s.licht.append(ob)
        c=bpy.data.cameras.new('kam'); s.cam=bpy.data.objects.new('kam',c); sc.collection.objects.link(s.cam); sc.camera=s.cam; c.clip_end=600
    def mats(s):
        P=lambda n:n('NewGeometry',aus='Position')
        def feuer(n):
            uv=n('SeparateXYZ',{0:n('TexCoord',aus='UV')},aus=None); u,v=uv.outputs[0],uv.outputs[1]; tx=n('TexImage',aus=None,interpolation='Cubic',extension='CLIP'); tx.image=s.img; rgb=n('SeparateColor',{0:tx.outputs[0]},aus=None); oi=n('ObjectInfo',aus=None); oc=n('SeparateColor',{0:oi.outputs['Color']},aus=None); k=oc.outputs[1]
            T=n.mix(n.m('GREATER_THAN',k,.66),n.mix(n.m('GREATER_THAN',k,.33),rgb.outputs[0],rgb.outputs[1]),rgb.outputs[2]); T=n('RGBToBW',{0:T}); T=n.m('MULTIPLY',T,n('MapRange',{0:v,1:.62,2:.98,3:1.,4:0.},interpolation_type='SMOOTHSTEP')); T=n.m('MULTIPLY',T,n('MapRange',{0:v,1:.0,2:.05,3:.0,4:1.}))
            c=n.rampe(T,[(.05,(.08,.004,.0)),(.28,(.50,.028,.001)),(.55,(1.,.13,.005)),(.82,(1.,.33,.022)),(1.,(1.,.58,.11))]); a=n('MapRange',{0:T,1:.04,2:.55,3:0.,4:.94},interpolation_type='SMOOTHSTEP'); st=n.m('MULTIPLY',oc.outputs[0],n.m('MULTIPLY_ADD',T,1.35,.25))
            return n('MixShader',{0:n.m('MULTIPLY',a,oi.outputs['Alpha']),1:n('BsdfTransparent'),2:n('Emission',{'Color':c,'Strength':st})})
        def rauch(n):
            uv=n('TexCoord',aus='UV'); oi=n('ObjectInfo',aus=None); q=n('SeparateXYZ',{0:uv},aus=None); x=n.m('SUBTRACT',q.outputs[0],.5); y=n.m('SUBTRACT',q.outputs[1],.5); r=n.m('SQRT',n.m('ADD',n.m('MULTIPLY',x,x),n.m('MULTIPLY',y,y)))
            z=n.wert('zeit',0.); v2=lambda s_,a_,vx,vy:n('CombineXYZ',{0:n.m('MULTIPLY_ADD',x,s_,n.m('MULTIPLY_ADD',oi.outputs['Random'],a_,n.m('MULTIPLY',z,vx))),1:n.m('MULTIPLY_ADD',y,s_,n.m('MULTIPLY_ADD',z,vy,n.m('MULTIPLY',oi.outputs['Random'],a_*1.7)))})
            def tx(v): k=n('TexImage',{0:v},aus=None,interpolation='Linear'); k.image=s.wolke; return n('RGBToBW',{0:k.outputs[0]})
            no=n.m('MULTIPLY_ADD',tx(v2(.42,7.3,.02,-.16)),.62,n.m('MULTIPLY',tx(v2(.95,3.1,-.05,-.34)),.38))
            m=n('MapRange',{0:r,1:.5,2:.08,3:0.,4:1.},interpolation_type='SMOOTHSTEP'); d=n('MapRange',{0:no,1:.32,2:.72,3:0.,4:1.},interpolation_type='SMOOTHSTEP'); h=n.m('MULTIPLY_ADD',no,1.7,.15)
            return n('MixShader',{0:n.m('MULTIPLY',n.m('MULTIPLY',m,d),oi.outputs['Alpha']),1:n('BsdfTransparent'),2:n('Emission',{'Color':oi.outputs['Color'],'Strength':h})})
        def strahl(n):
            uv=n('TexCoord',aus='UV'); oi=n('ObjectInfo',aus=None); q=n('SeparateXYZ',{0:uv},aus=None); x=n.m('SUBTRACT',q.outputs[0],.5); y=n.m('SUBTRACT',q.outputs[1],.5); r=n.m('SQRT',n.m('ADD',n.m('MULTIPLY',x,x),n.m('MULTIPLY',y,y))); w=n.m('ARCTAN2',y,x); z=n.wert('zeit',0.)
            no=n('TexNoise',{'Vector':n('CombineXYZ',{0:n.m('COSINE',w),1:n.m('SINE',w)}),'W':n.m('MULTIPLY_ADD',z,.8,oi.outputs['Random']),'Scale':4.5,'Detail':2.},noise_dimensions='4D'); st=n('MapRange',{0:no,1:.42,2:.72,3:.12,4:1.},interpolation_type='SMOOTHSTEP'); f=n('MapRange',{0:r,1:.5,2:.0,3:0.,4:1.}); f=n.m('POWER',f,1.7)
            return n('AddShader',{0:n('BsdfTransparent'),1:n('Emission',{'Color':oi.outputs['Color'],'Strength':n.m('MULTIPLY',n.m('MULTIPLY',st,f),oi.outputs['Alpha'])})})
        def ziegel(ax):
            def f(n):
                p=n('SeparateXYZ',{0:P(n)},aus=None); v=n('CombineXYZ',{0:p.outputs[ax],1:p.outputs[2]}); b=n('TexBrick',{'Vector':v,'Color1':(.20,.062,.038,1),'Color2':(.10,.034,.026,1),'Mortar':(.055,.05,.048,1),'Scale':1.,'Mortar Size':.055,'Brick Width':2.3,'Row Height':.75},aus=None)
                no=n('TexNoise',{'Vector':P(n),'Scale':.35,'Detail':4.}); c=n.mix(.75,b.outputs[0],n.rampe(no,[(.3,(.25,.25,.27)),(.7,(1.15,1.1,1.1))]),'MULTIPLY'); bu=n('Bump',{'Height':b.outputs[1],'Strength':.5,'Distance':.12},invert=True); return n('BsdfDiffuse',{'Color':c,'Normal':bu})
            return f
        def asphalt(n):
            no=n('TexNoise',{'Vector':P(n),'Scale':.16,'Detail':3.}); f=n('TexNoise',{'Vector':P(n),'Scale':5.,'Detail':2.}); nass=n('MapRange',{0:no,1:.42,2:.60,3:0.,4:1.},interpolation_type='SMOOTHSTEP'); bu=n('Bump',{'Height':f,'Strength':.35,'Distance':.05})
            c=n.mix(nass,(.050,.053,.062,1),(.018,.020,.026,1)); return n('MixShader',{0:n.m('MULTIPLY_ADD',nass,.30,.06),1:n('BsdfDiffuse',{'Color':c,'Normal':bu}),2:n('BsdfGlossy',{'Roughness':.17,'Color':(.8,.85,.95,1),'Normal':bu})})
        def beton(n):
            no=n('TexNoise',{'Vector':P(n),'Scale':.4,'Detail':5.}); c=n.rampe(no,[(.3,(.030,.026,.025)),(.7,(.11,.095,.085))]); return n('MixShader',{0:.10,1:n('BsdfDiffuse',{'Color':c}),2:n('BsdfGlossy',{'Roughness':.28})})
        def holz(n):
            no=n('TexNoise',{'Vector':n('VectorMath',{0:n('TexCoord',aus='Object'),1:(1.,3.5,3.5)},operation='MULTIPLY'),'Scale':.7,'Detail':4.}); return n('BsdfDiffuse',{'Color':n.rampe(no,[(.3,(.05,.026,.014)),(.7,(.22,.12,.055))])})
        def glutholz(n):
            co=n('TexCoord',aus='Object'); vo=n('TexVoronoi',{'Vector':co,'Scale':1.1},feature='DISTANCE_TO_EDGE'); no=n('TexNoise',{'Vector':co,'Scale':.8,'Detail':2.}); r=n('MapRange',{0:vo,1:.09,2:.0,3:0.,4:1.}); e=n.m('MULTIPLY',r,n('MapRange',{0:no,1:.38,2:.6,3:0.,4:1.})); return n('AddShader',{0:n('BsdfDiffuse',{'Color':(.022,.016,.013,1)}),1:n('Emission',{'Color':(1.,.20,.02,1),'Strength':n.m('MULTIPLY',e,n.wert('glut',5.))})})
        def funken(n): c=n('Attribute',aus='Color',attribute_name='col'); return n('Emission',{'Color':c,'Strength':1.})
        ein=lambda c,rg=None:(lambda n:n('BsdfDiffuse',{'Color':(*c,1)}) if rg is None else n('MixShader',{0:.15,1:n('BsdfDiffuse',{'Color':(*c,1)}),2:n('BsdfGlossy',{'Roughness':rg})}))
        lampe=lambda c,e:(lambda n:n('Emission',{'Color':(*c,1),'Strength':e}))
        s.m={k:mat(k,f) for k,f in dict(feuer=feuer,rauch=rauch,strahl=strahl,ziegelY=ziegel(1),ziegelX=ziegel(0),asphalt=asphalt,beton=beton,holz=holz,glutholz=glutholz,funken=funken,gummi=ein((.012,.012,.013),.35),blech=ein((.16,.17,.19),.3),dunkel=ein((.02,.024,.034)),fensterw=lampe((1.,.62,.28),2.2),fensterk=lampe((.35,.55,1.),.8),laterne=lampe((1.,.70,.38),30.)).items()}
        s.zeitk=[s.m[k].node_tree.nodes['zeit'] for k in('rauch','strahl')]
    def kulisse(s):
        m=s.m; r=np.random.default_rng(21); q=quader; a,i=s.aussen,s.innen
        a.append(q('strasse',(100,0,-.5),(200,300,1),m['asphalt'])); a.append(q('bord',(62,0,-.12),(.8,300,.5),m['beton']))
        for y in(-1,1): a.append(q('fassade',(-1,y*24,16),(2,30,32),m['ziegelY'])); a.append(q('pfeiler',(.4,y*9.7,9.4),(1.4,1.4,18.8),m['ziegelY']))
        a.append(q('sturz',(-1,0,27),(2,18.2,18-8),m['ziegelY'])); a.append(q('traeger',(.35,0,20),(1.5,21.5,2.),m['blech'])); a.append(q('sims',(.2,0,32.5),(3.4,80,1.2),m['dunkel']))
        for y,h,b in((-52,58,26),(-80,44,28),(50,70,22),(78,52,30)):
            a.append(q('haus',(-8,y,h/2),(12,b,h),m['dunkel']))
            for zz in np.arange(12,h-5,7.5):
                for yy in np.arange(y-b/2+4,y+b/2-2,6.):
                    if r.random()<.30: a.append(q('fe',(-1.9,yy,zz),(.2,2.4,3.8),m['fensterw' if r.random()<.6 else 'fensterk']))
        for y in np.arange(-150,151,26):                                                                           # Strassenseite gegenueber
            h=r.uniform(45,95); a.append(q('haus2',(95,y,h/2),(14,24,h),m['dunkel']))
            for zz in np.arange(8,h-5,8):
                for yy in np.arange(y-9,y+10,6.):
                    if r.random()<.34: a.append(q('fe2',(87.8,yy,zz),(.2,2.6,4.),m['fensterw' if r.random()<.6 else 'fensterk']))
        for x,y in((60,-34),(60,22),(12,34),(12,-36)): a.append(zyl('mast',(x,y,20),.45,40,m['dunkel'])); a.append(zyl('lampe',(x,y,40.5),1.3,1.,m['laterne'],12))
        for y,h in((13.6,5.8),(16.6,5.4)): a.append(zyl('tonne',(4.,y,h/2),1.45,h,m['blech'],r2=1.6)); a.append(zyl('deckel',(4.,y,h+.15),1.75,.35,m['blech']))
        for k in range(3): a.append(reifen((4.2,-13.4,.85+1.7*k),m['gummi']))
        # innen
        s.kisten=[]
        i.append(q('boden',(-34,0,-.5),(68,60,1),m['beton'])); i.append(q('decke',(-34,0,20),(68,60,1),m['holz']))
        for y in(-1,1): i.append(q('wand',(-34,y*9.6,10),(68,1,20),m['ziegelX']))
        i.append(q('ende',(-66,0,10),(1,60,20),m['ziegelY']))
        for x in np.arange(-6,-64,-7.5):
            i.append(q('deckbalken',(x,0,18.4),(1.3,19,1.8),m['holz']))
            for y in(-1,1): i.append(q('stuetze',(x,y*8.7,9),(1.2,1.,18),m['holz']))
        for x,y,g in((-13,7.,(4,3,5)),(-20,-7.,(5,3,3.4)),(-28,6.9,(3.4,3,7)),(-36,-6.8,(4,3.2,4.4)),(-44,7,(5,2.8,3))): s.kisten.append(q('kiste',(x,y,g[2]/2),g,m['holz'],(0,0,r.uniform(-.2,.2))))
        for k in range(2): i.append(reifen((-24,-6.2,.85+1.7*k),m['gummi'])); i.append(reifen((-41,6.,.85+1.7*k),m['gummi']))
        s.kisten+=[o for o in i if o.name.startswith('reifen')]; i+=[o for o in s.kisten if o not in i]
        s.versteck=[]                                                                                                  # Kiste vor den Jungen (Latten)
        s.versteck.append(q('latte',(-55.35,1.9,.30),(.2,4.8,.42),m['holz'],(.03,0,0)))
        for y in(-.35,4.15): s.versteck.append(q('pf',(-55.5,y,.45),(.3,.3,.9),m['holz']))
        s.versteck.append(q('tuch',(-58,2,.10),(5,6.4,.3),m['dunkel'])); i+=s.versteck
    # ---- je Bild ----
    def neu(s,t,innen,aussen):
        for o in s.aussen: o.hide_render=not aussen
        for o in s.innen: o.hide_render=not innen
        for k in s.pool: s.ix[k]=0; [setattr(o,'hide_render',True) for o in s.pool[k]]
        for o in s.licht: o.hide_render=True; o.data.energy=0
        s.ixl=0; s.t=t; s.fl=[]; n=int(round(t*24))
        if getattr(s,'nbild',None)!=n:
            s.nbild=n; T=s.T; f=lambda o:T[(n+o)%s.nF].astype(np.float32)/65535*1.3; px=np.stack([f(0),f(83),f(161),np.ones(T.shape[1:],np.float32)],-1); s.img.pixels.foreach_set(px.ravel()); s.img.update()
        for z in s.zeitk: z.outputs[0].default_value=t
    def _karte(s,k,c,b,h,rot=0.,flip=False):
        o=s.pool[k][s.ix[k]]; s.ix[k]+=1; o.hide_render=False; d=Vector(s.cam.location)-Vector(c); 
        if k=='feuer': R=Matrix.Rotation(np.arctan2(d.y,d.x)+rot,3,'Z')
        else: R=d.to_track_quat('X','Z').to_matrix()@Matrix.Rotation(rot,3,'X')
        o.matrix_world=Matrix.Translation(c)@R.to_4x4()@Matrix.Diagonal((1,-b if flip else b,h,1)); return o
    def feuer(s,c,b,h,st=1.,kanal=0,flip=False,a=1.): s._karte('feuer',c,b,h,0,flip).color=(st,kanal/2,0,a)
    def rauch(s,c,g,f,a,rot=0.): s._karte('rauch',c,g,g,rot).color=(*f,a)
    def strahl(s,c,g,f,a): s._karte('strahl',c,g,g).color=(*f,a)
    def balken(s,c,g,rot=(0,0,0)): o=s.pool['balken'][s.ix['balken']]; s.ix['balken']+=1; o.hide_render=False; o.matrix_world=Matrix.Translation(c)@Euler(rot).to_matrix().to_4x4()@Matrix.Diagonal((*g,1))
    def lampe(s,p,z,e,f,g): 
        o=s.licht[s.ixl]; s.ixl+=1; o.hide_render=False; o.data.energy=max(e,0); o.data.color=f; o.data.size=g; o.location=p; o.rotation_euler=(Vector(z)-Vector(p)).to_track_quat('-Z','Y').to_euler()
    def kam(s,p,z,mm=35,scharf=None,blende=0.,roll=0.,ruck=0.,hoch=.07):
        t=s.t; r=lambda i:np.sin(t*47+i*2.1)*.6+np.sin(t*71+i*4.7)*.4; w=lambda i:np.sin(t*2.1+i*1.7)*.6+np.sin(t*3.3+i)*.4; p=A(p,float); z=A(z,float); d=np.linalg.norm(z-p)
        z=z+d*(ruck*.030*A([r(0),r(1),r(2)])+.004*A([w(0),w(1),w(2)])); p=p+d*ruck*.012*A([r(3),r(4),r(5)]); s.cam.location=p; q=(Vector(z)-Vector(p)).to_track_quat('-Z','Y'); s.cam.rotation_euler=(q.to_matrix()@Matrix.Rotation(roll+ruck*.02*r(6),3,'Z')).to_euler()
        c=s.cam.data; c.lens=mm; c.shift_y=-hoch; c.dof.use_dof=blende>0; c.dof.focus_distance=np.linalg.norm(A(scharf if scharf is not None else z)-p); c.dof.aperture_fstop=max(blende,.001); bpy.context.view_layer.update()
    # Funken: geschlossene Formeln, kein Zustand
    def glut(s,n,lo,hi,auf=9.,leben=1.6,seed=1,g=.045,hell=14.,wind=(0,0)):
        r=np.random.default_rng(seed); lo,hi=A(lo,float),A(hi,float); p0=lo+(hi-lo)*r.random((n,3)); ph=r.random(n); lb=leben*r.uniform(.6,1.4,n); sp=auf*r.uniform(.5,1.4,n); w=r.uniform(3,8,(n,2)); a=r.uniform(.15,.8,(n,2)); gr=g*.62*r.lognormal(0,.45,n)
        def ort(t): k=((t/lb+ph)%1)*lb; return p0+np.stack([a[:,0]*np.sin(w[:,0]*t+ph*9)+wind[0]*k,a[:,1]*np.sin(w[:,1]*t+ph*17)+wind[1]*k,sp*k],-1),k/lb
        p,k=ort(s.t); v=np.stack([a[:,0]*w[:,0]*np.cos(w[:,0]*s.t+ph*9)+wind[0],a[:,1]*w[:,1]*np.cos(w[:,1]*s.t+ph*17)+wind[1],sp],-1); f=np.sin(np.pi*k)**.6*(.6+.4*np.sin(s.t*31+ph*50)); s.fl.append((p,v,gr,f*hell))
    def stoss(s,t0,p,n=120,kraft=16.,seed=5,g=.05,hell=20.,richt=(0,0,.7),leben=.9):
        k=s.t-t0
        if k<0 or k>leben*1.3: return
        r=np.random.default_rng(seed); d=N(r.normal(0,1,(n,3)))+A(richt); d[:,2]=np.abs(d[:,2])*.9; v0=d*kraft*r.uniform(.25,1.1,(n,1)); lb=leben*r.uniform(.5,1.2,n); dr=2.6; q=(1-np.exp(-dr*k))/dr; x=A(p)+r.normal(0,.4,(n,3))+v0*q; x[:,2]=np.abs(x[:,2]-13*k*k*.5); v=v0*np.exp(-dr*k); v[:,2]-=13*k; s.fl.append((x,v,g*.7*r.lognormal(0,.4,n),np.clip(1-k/lb,0,1)**.7*hell))
    def ring(s,t0,p,weit=18.,seed=9,n=90,leben=.5):
        """Druckring am Boden: Funken laufen als Kreis nach aussen"""
        k=s.t-t0
        if k<0 or k>leben: return
        r=np.random.default_rng(seed); a=np.linspace(0,2*np.pi,n,endpoint=False)+r.uniform(0,.05,n); d=np.stack([np.cos(a),np.sin(a),0*a],-1); q=weit*(1-np.exp(-5*k))/5; s.fl.append((A(p)+d*q*r.uniform(.94,1.05,(n,1))+A([0,0,1])*r.uniform(0,.35,(n,1)),d*weit*np.exp(-5*k)+1e-3,np.full(n,.035),np.full(n,20*(1-k/leben))))
    def glueh(s,an):
        """Welt-Umschlag: vor dem Drop kalte Nacht, danach gluehender Himmel"""
        e=s.hrampe.elements; F=[(.16,.050,.016),(.11,.032,.012),(.035,.010,.006)] if an else [(.030,.060,.13),(.018,.042,.11),(.004,.010,.034)]
        for q,c in zip(e,F): q.color=(*c,1)
    def fertig(s):
        P=np.zeros((s.nf,4,3),np.float32); C=np.zeros((s.nf,4,3),np.float32); i=0; k=A(s.cam.location)
        for p,v,g,h in s.fl:
            n=min(len(p),s.nf-i); p,v,g,h=p[:n],v[:n],g[:n],h[:n]; b=N(p-k); vp=v-np.einsum('ij,ij->i',v,b)[:,None]*b; l=np.linalg.norm(vp,axis=1); e=N(vp+1e-4); q=np.cross(b,e); lg=np.maximum(g,l*.007)[:,None]; g=g[:,None]
            P[i:i+n]=np.stack([p-e*lg,p-q*g*.8,p+e*lg,p+q*g*.8],1); H=h[:,None]*np.clip(g/lg*1.6,.35,1); C[i:i+n]=(A([1.,.36,.07])*H+A([0,.25,.12])*np.maximum(H-9,0)*.12)[:,None]; i+=n
        setze(s.fk,P.reshape(-1,3)); s.fk.data.color_attributes['col'].data.foreach_set('color',np.concatenate([C,np.ones((s.nf,4,1),np.float32)],-1).ravel())
