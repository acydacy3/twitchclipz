# Bringt die Katze aus katze.py nach Blender (Netze + Haarkurven) und stellt sie je Bild neu.
import bpy, numpy as np
from mathutils import Matrix
from katze import *
A=np.array
def mat(name,bau,**kw):
    m=bpy.data.materials.new(name); m.use_nodes=True; nt=m.node_tree; nt.nodes.clear(); out=nt.nodes.new('ShaderNodeOutputMaterial'); n=Nt(nt); s=bau(n); nt.links.new(s,out.inputs[0])
    for k,v in kw.items(): setattr(m,k,v)
    return m
class Nt:
    """Kurzschrift fuer Knoten: n('Mix',{eingang:wert oder Buchse},art) -> Knoten"""
    def __init__(s,nt): s.nt=nt
    def __call__(s,typ,ein={},aus=0,**kw):
        k=s.nt.nodes.new('ShaderNode'+typ)
        for a,b in kw.items(): setattr(k,a,b)
        for a,b in ein.items():
            i=k.inputs[a]
            if isinstance(b,bpy.types.NodeSocket): s.nt.links.new(b,i)
            else: i.default_value=b
        return k.outputs[aus] if aus is not None else k
    def m(s,op,a,b=0.,c=0.,cl=False): return s('Math',{0:a,1:b,2:c},operation=op,use_clamp=cl)
    def mix(s,f,a,b,t='MIX'): return s('MixRGB',{0:f,1:a,2:b},blend_type=t)
    def rampe(s,f,pts,ip='LINEAR'):
        k=s.nt.nodes.new('ShaderNodeValToRGB'); s.nt.links.new(f,k.inputs[0]); e=k.color_ramp.elements; k.color_ramp.interpolation=ip
        while len(e)<len(pts): e.new(.5)
        for q,(p,c) in zip(e,pts): q.position=p; q.color=(*c,1) if len(c)==3 else c
        return k.outputs[0]
    def wert(s,name,v): k=s.nt.nodes.new('ShaderNodeValue'); k.name=name; k.outputs[0].default_value=v; return k.outputs[0]
def netzobj(name,v,f,mt,col=None,smooth=True):
    me=bpy.data.meshes.new(name); f=np.asarray(f); me.vertices.add(len(v)); me.vertices.foreach_set('co',np.asarray(v,np.float32).ravel()); k=f.shape[1]
    me.loops.add(f.size); me.loops.foreach_set('vertex_index',f.ravel().astype(np.int32)); me.polygons.add(len(f)); me.polygons.foreach_set('loop_start',np.arange(0,f.size,k,dtype=np.int32)); me.polygons.foreach_set('use_smooth',np.full(len(f),smooth))
    me.update(calc_edges=True); me.materials.append(mt)
    if col is not None: a=me.color_attributes.new('col','FLOAT_COLOR','POINT'); a.data.foreach_set('color',np.c_[col,np.ones(len(col))].astype(np.float32).ravel())
    ob=bpy.data.objects.new(name,me); bpy.context.scene.collection.objects.link(ob); return ob
def setze(ob,v): ob.data.vertices.foreach_set('co',np.asarray(v,np.float32).ravel()); ob.data.update()
def gitter(a,b): i=np.arange(a*b).reshape(a,b); return np.stack([i[:-1,:-1],i[1:,:-1],i[1:,1:],i[:-1,1:]],-1).reshape(-1,4)
M_={}
def materialien():
    if M_: return M_
    def haut(n): c=n('Attribute',aus='Color',attribute_name='col'); return n('BsdfDiffuse',{'Color':n.mix(1.,c,(.55,.5,.48,1),'MULTIPLY')})
    def fell(n):
        c=n('Attribute',aus='Color',attribute_name='col'); nn=n('Attribute',aus='Vector',attribute_name='fn'); hi=n('HairInfo',aus=None); lauf=hi.outputs['Intercept']; zuf=hi.outputs['Random']
        h=n.m('MULTIPLY',n.m('MULTIPLY_ADD',n.m('POWER',lauf,.7),.75,.42),n.m('MULTIPLY_ADD',zuf,.45,.78)); c=n.mix(1.,c,n('CombineColor',{0:h,1:h,2:h}),'MULTIPLY')
        d=n('BsdfDiffuse',{'Color':c,'Normal':nn}); t=n('BsdfTranslucent',{'Color':c,'Normal':nn}); g=n('BsdfAnisotropic',{'Color':n.mix(.5,c,(.6,.6,.6,1)),'Roughness':.45,'Normal':nn})
        return n('MixShader',{0:.07,1:n('MixShader',{0:.22,1:d,2:t}),2:g})
    def auge(n):
        co=n('TexCoord',aus='Object'); s=n('SeparateXYZ',{0:co},aus=None); x,y,z=s.outputs
        p=n.wert('pupille',.5); w=n.m('MULTIPLY_ADD',p,.52,.05); r=n.m('SQRT',n.m('ADD',n.m('MULTIPLY',y,y),n.m('MULTIPLY',z,z)))
        e=n.m('SQRT',n.m('ADD',n.m('POWER',n.m('ABSOLUTE',n.m('DIVIDE',y,w)),2.),n.m('POWER',n.m('ABSOLUTE',n.m('DIVIDE',z,.60)),2.)))
        pup=n('MapRange',{0:e,1:.93,2:1.04,3:0.,4:1.}); w2=n.m('ARCTAN2',z,y); fas=n('TexNoise',{0:n('CombineXYZ',{0:n.m('MULTIPLY',w2,5.),1:n.m('MULTIPLY',r,2.)}),'Scale':3.2,'Detail':3.})
        iris=n.rampe(n.m('ADD',r,n.m('MULTIPLY',n.m('SUBTRACT',fas,.5),.22)),[(.15,(.75,.62,.08)),(.45,(.55,.62,.10)),(.70,(.16,.34,.07)),(.84,(.035,.075,.02)),(.93,(.01,.01,.01))])
        iris=n.mix(n.m('MULTIPLY',n.m('SUBTRACT',fas,.42),1.6,cl=True),iris,(.9,.85,.35,1),'MULTIPLY')
        c=n.mix(pup,(.002,.002,.002,1),iris); b=n('BsdfDiffuse',{'Color':c}); lk=n('Emission',{'Color':c,'Strength':n.wert('augenlicht',.25)}); g=n('BsdfGlossy',{'Roughness':.03,'Color':(1,1,1,1)})
        return n('MixShader',{0:n.m('MULTIPLY_ADD',n('Fresnel',{'IOR':1.45}),1.3,.03),1:n('AddShader',{0:b,1:lk}),2:g})
    def nase(n): return n('BsdfPrincipled',{'Base Color':(.55,.20,.17,1),'Roughness':.32,'Subsurface Weight':.0})
    def ohr(n): c=n('Attribute',aus='Color',attribute_name='col'); d=n('BsdfDiffuse',{'Color':c}); return n('MixShader',{0:.35,1:d,2:n('BsdfTranslucent',{'Color':n.mix(.5,c,(.9,.25,.12,1))})})
    def haar(n): return n('BsdfDiffuse',{'Color':(.9,.88,.84,1)})
    for k,f in dict(haut=haut,fell=fell,auge=auge,nase=nase,ohr=ohr,haar=haar).items(): M_[k]=mat(k,f)
    return M_

class Puppe:
    def __init__(s,k):
        s.k=k; d=k.d; m=materialien(); n=k.name; s.obs=[]; rng=np.random.default_rng(k.seed+7)
        s.koerper=netzobj(n+'_k',d['v'],d['f'],m['haut'],d['vc']); s.kopf=netzobj(n+'_h',d['kv'],d['kf'],m['haut'],d['kc']*.9)
        # Augen
        s.augen={}
        u,v=np.meshgrid(np.linspace(0,np.pi,33),np.linspace(0,2*np.pi,49),indexing='ij'); kug=np.stack([np.cos(u),np.sin(u)*np.cos(v),np.sin(u)*np.sin(v)],-1).reshape(-1,3); fk=gitter(33,49)
        ma=m['auge'].copy(); s.augmat=ma
        for q in 'LR': s.augen[q]=netzobj(n+'_a'+q,kug,fk,ma)
        # Nase
        nv,nf,_=k.netz(lambda p:k.smin(k.dist(p,[(0,A([.655,.028,-.062]),A([.655,-.028,-.062]),.034,.034,1),(0,A([.662,0,-.07]),A([.650,0,-.115]),.036,.018,1)]),40),[.55,-.12,-.2],[.75,.12,.02],.008); s.nv=nv; s.nase=netzobj(n+'_n',nv,nf,m['nase'])
        # Ohren
        U,Vv=np.meshgrid(np.linspace(-1,1,17),np.linspace(0,1,17),indexing='ij'); s.ou,s.ov=U.ravel(),Vv.ravel(); fo=gitter(17,17); s.ohr=[]
        for y in (1,-1):
            c=k.farbe(A([[.0,y*.33,.42]]),True)[0]; ci=A([.50,.24,.19]); col=np.r_[np.tile(c*.8,(289,1)),ci*(.35+.65*ss(0,.5,s.ov))[:,None]]
            s.ohr.append((y,netzobj(f'{n}_o{y}',np.zeros((578,3)),np.r_[fo,fo+289],m['ohr'],col)))
        # Lider
        P,T=np.meshgrid(np.linspace(0,np.pi,25),np.linspace(0,1,13),indexing='ij'); s.lp,s.lt=P.ravel(),T.ravel(); s.lider=[]; fl=gitter(25,13)
        for q in 'LR':
            for ob in (True,False):
                y=1 if q=='L' else -1; c=k.farbe(A([[.42,y*.25,.27 if ob else -.02]]),True)[0]; rand=ss(.12,.05,s.lt)[:,None]; col=np.where(rand>0,c*(1-rand)+A([.012,.01,.01])*rand,c)
                s.lider.append((q,ob,netzobj(f'{n}_l{q}{ob}',np.zeros((325,3)),fl,m['haut'],col/A([.55,.5,.48])*.9)))
        # Haare: Koerper, Kopf, Ohren, Lider
        no=5200 if not k.kind else 3000; s.ohrh=[]; cols=[d['fc'],d['hc']]; fnn=[d['fn'],d['hn']]
        for y in (1,-1):
            c=k.farbe(A([[.0,y*.33,.42]]),True)[0]; ou,ov=rng.uniform(-1,1,no),rng.uniform(0,1,no)**1.2*.97; inn=rng.random(no)<.20; ou=np.where(inn,np.sign(ou)*rng.uniform(.45,.98,no),ou); ov=np.where(inn,ov*.6,ov); L=np.where(inn,rng.uniform(.16,.34,no),rng.uniform(.09,.16,no))
            s.ohrh.append((y,ou,ov,inn,L,rng.normal(0,1,(no,2)))); cols.append(np.where(inn[:,None],A([.72,.62,.54])*.9,c)); 
        nl=2600; s.lidh=[]
        for q,ob,_ in s.lider:
            y=1 if q=='L' else -1; c=k.farbe(A([[.42,y*.25,.27 if ob else -.02]]),True)[0]; s.lidh.append((q,ob,rng.uniform(.03,.97,nl)*np.pi,rng.uniform(.07,.75,nl),rng.normal(0,.03,(nl,1)))); r=ss(.16,.08,s.lidh[-1][3])[:,None]; cols.append(c*(1-.75*r))
        cols=np.concatenate(cols).astype(np.float32); s.nh=len(cols); s.cols=cols
        hc=bpy.data.hair_curves.new(n+'_fell'); hc.add_curves([4]*s.nh); s.haar=bpy.data.objects.new(n+'_fell',hc); bpy.context.scene.collection.objects.link(s.haar); hc.materials.append(m['fell'])
        a=hc.attributes.new('col','FLOAT_COLOR','CURVE'); a.data.foreach_set('color',np.c_[cols,np.ones(s.nh)].astype(np.float32).ravel()); hc.attributes.new('fn','FLOAT_VECTOR','CURVE')
        s.rad=np.tile(A([1.,.95,.7,.18]),(s.nh,1))*.0068; ra=hc.attributes.get('radius') or hc.attributes.new('radius','FLOAT','POINT'); s.ra=1.
        s.wh=bpy.data.hair_curves.new(n+'_bart'); s.wh.add_curves([6]*len(d['wh'])); s.who=bpy.data.objects.new(n+'_bart',s.wh); bpy.context.scene.collection.objects.link(s.who); s.wh.materials.append(m['haar']); s.wh.attributes.get('radius') or s.wh.attributes.new('radius','FLOAT','POINT')
        s.obs=[s.koerper,s.kopf,s.nase,s.haar,s.who,*s.augen.values(),*[o for _,o in s.ohr],*[l[2] for l in s.lider]]
    def zeig(s,an):
        for o in s.obs: o.hide_render=not an
    def russ(s,m):
        c=s.cols*(1-m[:,None])+A([.028,.024,.022])*m[:,None]; s.haar.data.attributes['col'].data.foreach_set('color',np.c_[c,np.ones(s.nh)].astype(np.float32).ravel())
    def stelle(s,p,Rw=np.eye(3),tw=(0,0,0),sc=1.):
        k=s.k; o=k.stellen(p,Rw,np.array(tw,float),sc); kf=o['kf']
        if 'zug' in p:                                              # Nackenfalte wird ins Maul gezogen
            zi,st=p['zug']; d=(zi-o['nack'])*st
            for q in ('v','fr'): o[q]=o[q]+np.exp(-(np.linalg.norm(o[q]-o['nack'],axis=-1,keepdims=True)/(.34*sc))**2)*d
        setze(s.koerper,o['v']); setze(s.kopf,o['kv']); setze(s.nase,kf(s.nv)); Rk=o['kopf'][0]
        P=[o['fr'],o['hr']]; F=[o['fn'],o['hn']]; fa=p.get('ohr',(0,0)); bl=p.get('zu',(0,0))
        for (y,ob),(y2,ou,ov,inn,L,z) in zip(s.ohr,s.ohrh):
            f=fa[0] if y>0 else fa[1]; a=k.ohr(y,f,s.ou,s.ov,.022); b=k.ohr(y,f,s.ou,s.ov,-.004); setze(ob,kf(np.r_[a,b])); q=[]
            for t in (0,.33,.66,1.):
                aus=k.ohr(y,f,np.clip(ou+z[:,0]*.05*t,-1.05,1.05),np.minimum(ov+L*t,1.12)*1.,.024+.035*t+z[:,1]*.008*t); inn_=k.ohr(y,f,ou*(1-.55*t),ov+L*t*1.2,-.01-.10*t+.06*t*t); q.append(np.where(inn[:,None],inn_,aus))
            q=np.stack(q,1); P.append(kf(q.reshape(-1,3)).reshape(q.shape)); e=.03; nn=np.cross(k.ohr(y,f,np.clip(ou,-.9,.9)+e,ov*.9)-k.ohr(y,f,np.clip(ou,-.9,.9)-e,ov*.9),k.ohr(y,f,ou,ov*.9+e)-k.ohr(y,f,ou,ov*.9-e))*-1
            nn=N(nn)*np.sign((N(nn)@A([1,0,0.])).mean())*-1; F.append(np.where(inn[:,None],-nn,nn)@Rk.T)
        for q,ob,o_ in s.lider: z_=bl[0] if q=='L' else bl[1]; v,_=k.lid(q,ob,z_,s.lp,s.lt); setze(o_,kf(v))
        for q,ob,ph,t0,z in s.lidh:
            z_=bl[0] if q=='L' else bl[1]; w=[]; 
            for t in (0,.33,.66,1.): v,dn=k.lid(q,ob,z_,ph+z[:,0]*t,t0+.16*t,.002+.016*t*(t0+.2)); w.append(v)
            w=np.stack(w,1); P.append(kf(w.reshape(-1,3)).reshape(w.shape)); F.append(dn@Rk.T)
        P=np.concatenate(P); h=s.haar.data; h.position_data.foreach_set('vector',P.astype(np.float32).ravel()); h.attributes['fn'].data.foreach_set('vector',np.concatenate(F).astype(np.float32).ravel()); h.attributes['radius'].data.foreach_set('value',(s.rad*sc*s.ra*(1.25 if k.kind else 1)).astype(np.float32).ravel()); h.update_tag()
        s.wh.position_data.foreach_set('vector',o['wh'].astype(np.float32).ravel()); s.wh.attributes['radius'].data.foreach_set('value',np.tile(A([.0045,.0042,.004,.0032,.002,.001])*sc,len(o['wh'])).astype(np.float32)); s.wh.update_tag()
        bk=p.get('blick',(0,0)); 
        for q,ob in s.augen.items():
            y=1 if q=='L' else -1; c,r=o['auge'][q]; R=Rk@rz(y*.13+bk[0])@ry(bk[1]+.02); ob.matrix_world=Matrix([[*(R[i]*r*1.),c[i]] for i in range(3)]+[[0,0,0,1]])
        nt=s.augmat.node_tree.nodes; nt['pupille'].outputs[0].default_value=p.get('pup',.55); nt['augenlicht'].outputs[0].default_value=p.get('glimm',.12)
        return o
