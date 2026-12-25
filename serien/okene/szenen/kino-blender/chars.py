from lib import *
def eye(parent,loc,r,look=(0,0),skin=None,iris=(.09,.04,.02)):
    """eyeball facing -Y with lids; returns dict"""
    e=empty('eye',loc,parent); w=mat('eyew',(.92,.92,.9),.12,coat=1); b=sphere(r,(0,0,0),w,e,seg=40)
    p=empty('pup',(0,0,0),e); p.rotation_euler=(R(look[1]),0,R(look[0]))
    sphere(r*.56,(0,-r*.70,0),mat('iris',iris,.2,coat=1),p,scale=(1,.62,1)); sphere(r*.33,(0,-r*.93,0),mat('pup',(0,0,0),.05,coat=1),p,scale=(1,.4,1))
    sphere(r*.10,(-r*.2,-r*1.02,r*.24),emi('gl',(1,1,1),3),p,seg=12)
    out={'e':e,'p':p}
    if skin:
        for k,s in (('up',1),('lo',-1)):
            l=sphere(r*1.09,(0,0,0),skin,e,seg=40); me=l.data
            import bmesh; bm=bmesh.new(); bm.from_mesh(me); bmesh.ops.delete(bm,geom=[v for v in bm.verts if v.co.z*s<-.001],context='VERTS'); bm.to_mesh(me); bm.free()
            sd=l.modifiers.new('s','SOLIDIFY'); sd.thickness=r*.08; out[k]=l
    return out
def diver(face=True):
    """stylised commercial diver; helmet centre at origin, looks to -Y"""
    D={}; root=empty('diver'); H=empty('helm',(0,0,0),root); D['root']=root; D['head']=H
    yel=mat('yel',(.95,.42,.02),.28,coat=.8,bump=.12,bscale=9,mixc=(.80,.30,.015)); brass=mat('brass',(.86,.55,.2),.22,1); blk=mat('rub',(.018,.02,.024),.42,bump=.15,bscale=60); red=mat('suit',(.72,.075,.025),.5,bump=.25,bscale=26); stl=mat('steel',(.6,.62,.64),.25,1)
    D['m']=dict(yel=yel,brass=brass,blk=blk,red=red,stl=stl)
    shell=sphere(1,(0,.05,.0),yel,H,scale=(1,1.04,1.03),seg=64)
    # opening
    cut=cyl(.70,1.2,(0,-1.0,-.02),(R(90),0,0)); cut.hide_render=True; cut.parent=H
    b=shell.modifiers.new('c','BOOLEAN'); b.object=cut; b.operation='DIFFERENCE'
    sphere(.93,(0,.12,0),mat('inner',(.03,.03,.035),.7),H,scale=(1,.98,1),seg=48).modifiers.new('c','BOOLEAN').object=cut
    ring=empty('ring',(0,-.74,-.02),H); ring.rotation_euler=(R(90),0,0); torus(.70,.095,(0,0,0),(0,0,0),brass,ring); torus(.60,.035,(0,0,.05),(0,0,0),blk,ring); bolts(.70,12,.035,ring,stl,.09)
    g=bpy.data.materials.new('glass'); g.use_nodes=True; n=g.node_tree.nodes; n.clear(); mx=n.new('ShaderNodeMixShader'); tr=n.new('ShaderNodeBsdfTransparent'); gl=n.new('ShaderNodeBsdfGlossy'); gl.inputs['Roughness'].default_value=.03; fr=n.new('ShaderNodeFresnel'); fr.inputs[0].default_value=1.35; o=n.new('ShaderNodeOutputMaterial'); L=g.node_tree.links; L.new(fr.outputs[0],mx.inputs[0]); L.new(tr.outputs[0],mx.inputs[1]); L.new(gl.outputs[0],mx.inputs[2]); L.new(mx.outputs[0],o.inputs[0]); tr.inputs[0].default_value=(.86,.97,.98,1)
    sphere(.68,(0,-.70,-.02),g,H,scale=(1,.32,1),seg=48)
    if face:
        sk=mat('skin',(.72,.42,.29),.5,sss=.3); fc=sphere(.66,(0,.02,-.06),sk,H,scale=(.92,.80,1.06),seg=48)
        D['eyes']=[eye(H,(x,-.42,.07),.185,(0,0),sk,(.05,.16,.2)) for x in (-.23,.23)]
        sphere(.10,(0,-.56,-.12),sk,H,scale=(.9,1,1.05)); hair=mat('hair',(.10,.05,.025),.7)
        D['brows']=[]
        for x in (-1,1):
            br=empty('brow',(x*.23,-.52,.33),H); cyl(.036,.27,(0,0,0),(0,R(90),0),hair,br,bevel=.03); D['brows'].append(br)
        D['mouth']=sphere(.12,(0,-.53,-.38),mat('mouth',(.12,.015,.015),.4),H,scale=(1,.35,.22))
    # lamp on top, side valves, hoses
    lamp=empty('lamp',(0,-.62,1.02),H); cyl(.2,.46,(0,0,0),(R(90),0,0),blk,lamp,bevel=.04); cyl(.215,.1,(0,-.22,0),(R(90),0,0),stl,lamp,bevel=.02); D['lens']=cyl(.17,.03,(0,-.275,0),(R(90),0,0),emi('lens',(1,.90,.70),7),lamp); box((.12,.3,.22),(0,.05,-.16),(0,0,0),blk,lamp); D['lamp']=lamp
    for x in (-1,1):
        v=empty('v',(x*.98,-.05,-.25),H); v.rotation_euler=(0,R(90*x),0); cyl(.2,.16,(0,0,0),(0,0,0),brass,v,bevel=.03); cyl(.12,.26,(0,0,.1),(0,0,0),stl,v,bevel=.02)
        tube([(x*1.05,-.1,-.35),(x*1.12,-.45,-.75),(x*.6,-.72,-.98),(x*.2,-.78,-.92)],.065,blk,H)
    cyl(.24,.24,(0,-.80,-.86),(R(75),0,0),stl,H,bevel=.05)
    torus(.80,.13,(0,.08,-.93),(0,0,0),brass,H)
    # body
    B=empty('body',(0,.1,-1.0),root); D['body']=B; sphere(1.0,(0,.08,-.85),red,B,scale=(1.12,.80,1.15),seg=48); 
    for x in (-1,1): sphere(.42,(x*.98,.05,-.35),red,B,scale=(1,1,1)); box((.17,.08,1.7),(x*.52,-.70,-.75),(R(-4),0,0),blk,B,.03)
    box((1.5,.06,.16),(0,-.78,-.95),(0,0,0),blk,B,.03); torus(.98,.10,(0,.08,-1.62),(0,0,0),blk,B)
    for x in (-.38,.38): cyl(.33,1.9,(x,.98,-.7),(0,0,0),mat('tank',(.75,.77,.78),.3,.6),B,bevel=.14)
    return D
def cook():
    """stylised cook; head centre at origin, looks to -Y"""
    C={}; root=empty('cook'); H=empty('chead',(0,0,0),root); C['root'],C['head']=root,H
    sk=mat('cskin',(.23,.10,.055),.46,sss=.18,coat=.12); C['skin']=sk; hair=mat('chair',(.008,.007,.007),.85,bump=.9,bscale=45)
    fuse([sphere(1,(0,.02,.05),None,None,scale=(.90,.90,1.0)),sphere(.74,(0,-.10,-.45),None,None,scale=(1.0,.98,.86)),sphere(.30,(-.42,-.52,-.34)),sphere(.30,(.42,-.52,-.34)),sphere(.16,(0,-.92,-.14),scale=(1.3,1,.9)),sphere(.085,(-.16,-.92,-.18)),sphere(.085,(.16,-.92,-.18))],sk,H,.045,16)
    h=sphere(1.0,(0,.12,.22),hair,H,scale=(.925,.90,.90),seg=64); 
    for x in (-1,1): sphere(.2,(x*.90,.05,-.08),sk,H,scale=(.45,.8,1.15)); 
    C['eyes']=[eye(H,(x,-.70,.13),.25,(0,0),sk) for x in (-.33,.33)]
    C['brows']=[]
    for x in (-1,1):
        b=empty('b',(x*.34,-.86,.42),H); cyl(.055,.36,(0,0,0),(0,R(90),0),hair,b,bevel=.05); C['brows'].append(b)
    C['mouth']=sphere(.2,(0,-.865,-.52),mat('cm',(.16,.02,.02),.35),H,scale=(1,.32,.3)); C['teeth']=box((.24,.06,.06),(0,-.905,-.465),(0,0,0),mat('te',(.9,.88,.82),.25),H,.02); lip=mat('lip',(.26,.09,.06),.35,coat=.3); C['lip']=torus(.2,.042,(0,-.875,-.52),(R(90),0,0),lip,H); C['lip'].scale=(1,.35,1)
    B=empty('cb',(0,.1,-1.0),root); C['body']=B; fuse([cyl(.40,1.1,(0,0,-.05)),sphere(1.05,(0,.05,-1.25),scale=(1.15,.72,1.0)),sphere(.45,(-1.15,.05,-.95)),sphere(.45,(1.15,.05,-.95)),sphere(.5,(-.6,.02,-.62),scale=(1.3,.8,.6)),sphere(.5,(.6,.02,-.62),scale=(1.3,.8,.6))],sk,B,.06,14)
    return C

def lids(E,up,lo=.12):
    """up: 0 = weit offen, 1 = zu"""
    for e in E:
        if 'up' in e: e['up'].rotation_euler=(R(-62+62*up),0,0); e['lo'].rotation_euler=(R(48-48*lo),0,0)
def keylids(E,f,up,lo=.12):
    lids(E,up,lo)
    for e in E:
        for k in ('up','lo'): e[k].keyframe_insert('rotation_euler',frame=f)
def look(E,x,z,f=None):
    for e in E:
        e['p'].rotation_euler=(R(z),0,R(x))
        if f is not None: e['p'].keyframe_insert('rotation_euler',frame=f)
