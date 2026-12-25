import sys,os; from chars import *
FPS=24
DUST=lambda: mat('mote',(.75,.85,.82),.9)
BUB=lambda: mat('bub',(.9,1,1),.02,trans=1,ior=1.0) 
def bubmat():
    m=bpy.data.materials.new('bubble'); m.use_nodes=True; n=m.node_tree.nodes; n.clear(); L=m.node_tree.links
    mx=n.new('ShaderNodeMixShader'); tr=n.new('ShaderNodeBsdfTransparent'); gl=n.new('ShaderNodeBsdfGlossy'); gl.inputs['Roughness'].default_value=.05; lw=n.new('ShaderNodeLayerWeight'); lw.inputs[0].default_value=.35; o=n.new('ShaderNodeOutputMaterial')
    L.new(lw.outputs[1],mx.inputs[0]); L.new(tr.outputs[0],mx.inputs[1]); L.new(gl.outputs[0],mx.inputs[2]); L.new(mx.outputs[0],o.inputs[0]); return m
def corridor(L=26,w=2.7,h=4.2,sag=0):
    """flooded ship passage along +Y, upside down: ceiling lamps on the floor, door frames, pipes, hanging cables"""
    rust=mat('rust',tex='rusty_painted_metal',scale=.32,tint=(.62,.80,.82)); rust2=mat('rust2',tex='rusty_metal_02',scale=.45,tint=(.85,.72,.62)); dark=mat('dk',(.03,.03,.035),.5); wh=mat('wh',(.6,.62,.58),.5,bump=.3)
    box((.2,L,h),(-w/2-.1,L/2-4,0),m=rust); 
    y0,y1,zt,zb=4.95,6.25,1.45,-1.65     # offene Tuer in der rechten Wand
    box((.2,y0+4,h),(w/2+.1,(y0-4)/2,0),m=rust); box((.2,L-4-y1,h),(w/2+.1,(L-4+y1)/2,0),m=rust); box((.2,y1-y0,h/2-zt),(w/2+.1,(y0+y1)/2,(h/2+zt)/2),m=rust); box((.2,y1-y0,h/2+zb),(w/2+.1,(y0+y1)/2,(-h/2+zb)/2),m=rust)
    for yy in (y0,y1): box((.34,.13,zt-zb+.1),(w/2+.04,yy,(zt+zb)/2),m=rust2,bevel=.04)
    for zz in (zt,zb): box((.34,y1-y0+.13,.13),(w/2+.04,(y0+y1)/2,zz),m=rust2,bevel=.04)
    box((.1,4,4.6),(w/2+2.6,5.6,0),m=dark); box((2.6,.1,4.6),(w/2+1.4,7.3,0),m=dark); box((w+.4,L,.2),(0,L/2-4,-h/2-.1),m=rust2); box((w+.4,L,.2),(0,L/2-4,h/2+.1),m=rust2)
    for y in (2.2,7.4,12.6,17.8):      # ribs / bulkheads with oval opening feel
        for x in (-1,1): box((.32,.22,h),(x*(w/2-.08),y,0),m=rust2,bevel=.05)
        box((w,.22,.34),(0,y,h/2-.12),m=rust2,bevel=.05); box((w,.22,.30),(0,y,-h/2+.12),m=rust2,bevel=.05)
        for x in (-1,1):
            for z in range(-4,5): sphere(.035,(x*(w/2-.10),y-.125,z*.42),dark,seg=10)
    for x,z,r in ((-w/2+.2,h/2-.45,.09),(-w/2+.42,h/2-.32,.06),(w/2-.2,h/2-.6,.12),(w/2-.16,-h/2+.5,.07)):
        cyl(r,L,(x,L/2-4,z),(R(90),0,0),rust2 if r>.08 else dark)
    for y,x,l in ((4.2,.45,1.5),(6.0,-.7,1.0),(9.5,.2,1.9),(11,-.5,1.2)):   # cables hanging
        tube([(x,y,h/2),(x+.12,y+.1,h/2-l*.5),(x-.1,y,h/2-l)],.022,dark)
    d=empty('door',(w/2-.20,7.0,-.1)); d.rotation_euler=(0,0,R(9)); box((.08,1.4,3.0),(0,0,0),m=rust2,parent=d,bevel=.04); torus(.24,.035,(-.12,0,0),(0,R(90),0),dark,d); cyl(.05,.2,(-.06,0,0),(0,R(90),0),dark,d)
    # upside-down sign
    t=bpy.data.curves.new('txt','FONT'); t.body='EXIT'; t.size=.34; t.align_x='CENTER'; t.extrude=.004; o=link(bpy.data.objects.new('txt',t)); o.data.materials.append(emi('sg',(.12,.9,.45),.5)); o.location=(-w/2+.03,4.6,.6); o.rotation_euler=(R(90),R(180),R(90)); box((.04,1.0,.42),(-w/2+.0,4.6,.48),m=mat('sgb',(.01,.09,.04),.4),bevel=.02)
def beam(parent,loc,target,e=2600,spot=26,col=(1,.93,.78),size=.05,blend=.35):
    l=light('SPOT',loc,e,col,size,parent,spot=spot,blend=blend); return l
def look_at_track(o,tgt):
    c=o.constraints.new('TRACK_TO'); c.target=tgt; c.track_axis='TRACK_NEGATIVE_Z'; c.up_axis='UP_Y'; return c

# ------------------------------------------------------------------ S1: hand in the beam (POV)
def s1():
    s=reset(); setup(s,samples=28); water(.075,amb=(.002,.012,.016),size=60); corridor()
    sk=mat('cskin',(.15,.060,.032),.42,sss=.12,coat=.2)
    H=hand('h',sk,1.0,1,arm=3.4); H.scale=(.5,)*3; T=empty('tgt',(.35,5.6,.35))
    # limp hand drifting out from behind the right door frame, palm half up
    H.rotation_mode='XYZ'
    for f,loc,rot in ((0,(1.12,5.62,.02),(8,8,66)),(20,(1.02,5.58,.08),(2,16,70)),(50,(.96,5.55,.03),(8,6,74)),(95,(.92,5.55,.08),(2,14,70))): key(H,f,loc,rot)
    for f,c,w in ((0,.30,(-38,0,10)),(26,.20,(-24,0,-6)),(55,.32,(-40,0,8)),(95,.22,(-26,0,0))): pose(H,c,.15,.12,w,(-.06,0,.05,.10),frame=f)
    c=camera(30,2.4,T); key(c,0,(-.50,2.75,.20)); key(c,95,(-.20,4.35,.10)); look_at_track(c,T); key(T,0,(.55,5.6,.05)); key(T,14,(.72,5.6,.0)); key(T,95,(.70,5.6,-.02))
    wobble(c,'location',0,.12,22,1); wobble(c,'location',2,.14,27,2)
    B=empty('bt',(-1.0,6,1.6)); l=beam(c,(.25,.45,.1),None,900,34); look_at_track(l,B)
    for f,p in ((0,(.70,5.6,-.02)),(5,(.98,5.6,-.14)),(10,(.80,5.6,-.06)),(95,(.78,5.6,-.05))): key(B,f,p)
    light('AREA',(0,14,1.5),220,(.10,.55,.60),2,rot=(R(100),0,0)); light('AREA',(.4,3,2.0),16,(.2,.7,.75),1.5)
    motes(1500,((-1.3,1.3),(4.1,9),(-1.9,1.9)),DUST(),1,.002,.005,(.05,-.10,.05),110)
    bubbles([(2,(-.35,4.4,-.8),7,.035,.12,1.5),(24,(.1,4.6,-.9),8,.035,.14,1.5)],bubmat()); return 0,42
# ------------------------------------------------------------------ S1b: diver close-up, reacts, beam reflection
def s1b():
    s=reset(); setup(s,samples=30); water(.07,amb=(.003,.016,.02),size=50); corridor()
    D=diver(); r=D['root']; r.location=(0,6,0); E=D['eyes']
    key(r,0,(0,6.05,-.05),(4,-3,-14)); key(r,60,(.03,5.8,.05),(-1,2,4)); key(D['head'],0,rot=(0,0,-8)); key(D['head'],26,rot=(3,0,8)); key(D['head'],60,rot=(-2,3,12))
    keylids(E,0,.30); keylids(E,12,.30); keylids(E,15,1,1); keylids(E,18,.02,-.05); keylids(E,60,.0,0)
    look(E,-18,0,0); look(E,-18,0,13); look(E,14,-6,19); look(E,17,-4,60)
    for i,b in enumerate(D['brows']): key(b,0,rot=(0,(8 if i else -8),0)); key(b,14,rot=(0,(8 if i else -8),0)); key(b,20,loc=(b.location.x,b.location.y,.40),rot=(0,(12 if i else -12),0))
    c=camera(48,2.0,E[1]['e']); key(c,0,(.55,1.2,-.35)); key(c,60,(.30,1.75,-.18)); aimt=empty('a',(0,6,-.02)); look_at_track(c,aimt)
    l=beam(D['lamp'],(0,-.32,0),None,420,30); tt=empty('t',(1.0,-3.2,-.4)); look_at_track(l,tt); key(tt,0,(-1.8,-2,.2)); key(tt,20,(1.6,-1.5,-.7)); key(tt,60,(1.4,-1.5,-.6))
    # face light inside helmet (real helmets have none: motivated as bounce)
    light('AREA',(.0,-.62,-.52),3.2,(1,.82,.6),.35,D['head'],rot=(R(155),0,0)); aim(light('AREA',(1.15,3.3,.9),46,(1,.74,.42),.5),(0,6,.1)); aim(light('AREA',(-1.1,3.6,-1.2),14,(.2,.8,.9),.6),(0,6,-.3)); aim(light('AREA',(-1.0,8.6,1.6),260,(.08,.6,.75),1.0),(0,6,.3))
    motes(1300,((-1.3,1.3),(2.9,9),(-1.9,1.9)),DUST(),2,.0025,.007,(.02,-.12,.05),80)
    bubbles([(2,(.45,4.7,-.7),9,.09,.22,1.9),(20,(-.45,4.7,-.7),12,.10,.25,2.0),(44,(.4,4.6,-.6),9,.09,.25,1.9)],bubmat(),5); return 0,62
# ------------------------------------------------------------------ S2: wreck, upside down, scale
def wreck():
    G=empty('ship'); red=mat('hull',tex='rusty_painted_metal',scale=.16,tint=(1.0,.23,.16)); wht=mat('sup',tex='rusty_painted_metal',scale=.2,tint=(.92,.95,.92)); blk=mat('blk',tex='rusty_metal_02',scale=.2,tint=(.33,.36,.42)); br=mat('prop',(.62,.38,.13),.35,1,bump=.3); dark=mat('dk',(.01,.015,.02),.3)
    # hull loft, keel up. x = length (bow +x)
    N=34; M=18; V=[];F=[]
    for i in range(N+1):
        u=i/N; x=-8+16.6*u; bw=2.9*(1-max(0,(u-.55)/.45)**2.1)*(1-.10*max(0,(.18-u)/.18)); kz=2.6-1.0*max(0,(.20-u)/.20)**1.4-.5*max(0,(u-.8)/.2)**2
        for j in range(M+1):
            v=-1+2*j/M; a=abs(v); y=bw*math.copysign(min(1,a*1.25)**.9,v) if a<.8 else math.copysign(bw,v); z=kz-(kz)*max(0,(a-.62)/.38)**1.15 if a>.62 else kz-.35*(a/.62)**2*.8
            if a>.62: z=(kz-.28)*(1-((a-.62)/.38))-.0
            V.append((x+(.9*max(0,u-.8)/.2*(1-z/2.6)),y,z))
    for i in range(N):
        for j in range(M): k=i*(M+1)+j; F.append((k,k+1,k+M+2,k+M+1))
    me=bpy.data.meshes.new('hull'); me.from_pydata(V,[],F); me.materials.append(red); h=link(bpy.data.objects.new('hull',me),G); h.modifiers.new('s','SUBSURF').render_levels=1; so=h.modifiers.new('t','SOLIDIFY'); so.thickness=.12; me.polygons.foreach_set('use_smooth',[True]*len(me.polygons))
    box((14.5,.20,.42),(-.2,0,2.55),m=red,parent=G,bevel=.06)                       # keel
    tube([(-8,2.95,.18),(0,3.0,.2),(5,2.5,.24),(8.6,.4,.5)],.17,blk,G); tube([(-8,-2.95,.18),(0,-3.0,.2),(5,-2.5,.24),(8.6,-.4,.5)],.17,blk,G)
    box((5.6,4.2,1.7),(1.8,0,-1.0),(R(0),0,0),wht,G,.12); box((3.4,3.4,1.3),(2.4,0,-2.35),(0,R(3),0),wht,G,.12)    # superstructure, crushed into sand
    for x in (.2,1.3,2.4,3.5,4.2): 
        for sd in (-1,1): cyl(.27,.12,(x,sd*2.11,-.9),(R(90),0,0),blk,G); cyl(.2,.16,(x,sd*2.12,-.9),(R(90),0,0),dark,G)
    for sd in (-1,1):
        cyl(.13,2.2,(-6.6,sd*1.25,1.75),(0,R(90),0),blk,G); p=empty('prop',(-7.75,sd*1.25,1.75),G); cyl(.2,.4,(0,0,0),(0,R(90),0),br,p,bevel=.08); torus(1.0,.12,(0,0,0),(0,R(90),0),blk,p)
        for k in range(4):
            b=empty('b',(0,0,0),p); b.rotation_euler=(R(90*k+20*sd),0,0); sphere(.42,(0,0,.5),br,b,scale=(.12,.62,1),rot=(0,0,R(32)))
        box((.75,.12,1.6),(-8.35,sd*1.25,1.8),(0,R(-6),0),red,G,.05)
    # tyres = tug
    for x in (-5,-3,-1,5.2):
        for sd in (-1,1): torus(.34,.14,(x,sd*(3.05 if x<5 else 2.55),.55),(R(90),0,R(0)),mat('ty',(.012,.012,.014),.7,bump=.2),G)
    G.rotation_euler=(R(7),R(-2),R(0)); return G
def seabed(seed=2):
    n=110; V=[];F=[]; from mathutils import noise
    for i in range(n+1):
        for j in range(n+1):
            x,y=(i/n-.5)*90,(j/n-.5)*90; V.append((x,y,.55*noise.noise((x*.12,y*.12,seed))+.12*noise.noise((x*.6,y*.6,1))+.03*math.sin(x*5+3*noise.noise((x*.2,y*.2,3)))))
    for i in range(n):
        for j in range(n): k=i*(n+1)+j; F.append((k,k+n+1,k+n+2,k+1))
    me=bpy.data.meshes.new('sand'); me.from_pydata(V,[],F); me.materials.append(mat('sand',tex='coast_sand_01',scale=.12,tint=(.75,.80,.72))); me.polygons.foreach_set('use_smooth',[True]*len(me.polygons)); return link(bpy.data.objects.new('sand',me))
def s2():
    s=reset(); setup(s,samples=30); water(.030,(.10,.40,.46),(.30,.76,.82),(.006,.034,.044),.5,120); sb=seabed(); sb.location=(0,0,-3.15); G=wreck(); G.location=(0,0,-.35); G.rotation_euler=(R(9),R(-3),R(28))
    D=diver(False); r=D['root']; r.scale=(.42,)*3; key(r,0,(-3.6,-7.3,3.9),(-55,0,-28)); key(r,110,(-2.6,-4.9,1.35),(-62,6,-30))
    sphere(.78,(0,.02,-.02),mat('gdk',(.02,.04,.05),.1),D['head'])
    suit=D['m']['red']
    for x in (-1,1):   # simple legs + fins, arms
        g=empty('leg',(x*.42,.1,-2.5),r); key(g,0,rot=(18*x,0,0));
        for k in range(1,12): key(g,k*10,rot=(18*x*(-1)**k,0,0))
        cyl(.34,1.9,(0,0,-.8),(0,0,0),suit,g,r2=.42,bevel=.05); sphere(.33,(0,0,-1.75),suit,g); box((.62,.09,1.4),(0,.05,-2.5),(R(6),0,0),D['m']['blk'],g,.04)
        a=empty('arm',(x*1.05,0,-1.35),r); a.rotation_euler=(R(-58),0,R(8*x)); cyl(.27,1.5,(0,0,-.6),(0,0,0),suit,a,bevel=.05); sphere(.28,(0,0,-1.4),D['m']['blk'],a)
    tube([(0,1.0,-.2),(.6,3.2,3),(-1,5,9),(1.5,6,22),(0,4,40)],.075,mat('umb',(.9,.75,.08),.5),r)
    l=beam(D['lamp'],(0,-.32,0),None,16000,30,size=.08); tt=empty('t',(-.6,-1.4,.6)); look_at_track(l,tt); key(tt,0,(-3.2,-2.5,1.0)); key(tt,60,(1.6,-1.6,-.6)); key(tt,110,(2.4,-1.2,-1.0))
    # surface light shafts from above
    sun=light('SPOT',(6,5,26),150000,(.35,.85,.90),.6,spot=44,blend=1); aim(sun,(0,0,0)); light('AREA',(-6,-14,14),3800,(.20,.70,.80),12,rot=(R(42),0,R(-20))); aim(light('SPOT',(14,16,16),90000,(.10,.55,.72),2.5,spot=60,blend=1),(0,0,0))
    at=empty('a',(0,0,.2)); c=camera(33,5.6,None); key(c,0,(-12.5,-23.5,11.0)); key(c,104,(-8.2,-23.0,1.2)); key(at,0,(-.9,0,2.6)); key(at,104,(-.7,0,2.2)); look_at_track(c,at)
    motes(1700,((-9,9),(-13,5),(-3,11)),DUST(),4,.006,.016,(.15,.0,.08),120)
    bubbles([(f,(-3.2,-6.4,3.2),9,.11,.3,2.6) for f in (3,38,74)],bubmat(),8); return 0,104
# ------------------------------------------------------------------ S3: the two hands (Creation-of-Adam gap) + S4 the grab
GRAB=62      # frame of contact inside this shot
def s3():
    s=reset(); setup(s,samples=30); water(.060,amb=(.002,.012,.016),size=40); 
    corridor(); 
    P=empty('scene',(.12,5.6,0)); P.scale=(.55,)*3; sk=mat('cskin',(.15,.060,.032),.42,sss=.12,coat=.2); gl=mat('glove',(.95,.36,.015),.38,bump=.2,bscale=50,coat=.3); bk=mat('gbk',(.02,.022,.026),.4); su=mat('suit',(.75,.085,.03),.5,bump=.3,bscale=26)
    A=hand('koch',sk,1.0,1,arm=3.2); A.parent=P; G=hand('taucher',gl,1.20,-1,arm=.5); G.parent=P
    sl=empty('sl',(0,0,0),G); cyl(.40,3.0,(0,-1.95,0),(R(90),0,0),su,sl,bevel=.1); torus(.40,.075,(0,-.46,0),(R(90),0,0),mat('cuff',(.9,.6,.2),.25,1),sl); torus(.42,.05,(0,-1.0,0),(R(90),0,0),bk,sl)
    # local frame: cook comes from right (points -x), diver from left (points +x); both roughly horizontal, portrait -> diagonal
    g=GRAB
    M=lambda r: Euler([R(x) for x in r]).to_matrix()
    grab=((g,(.70,0,.10),(-6,-8,84)),(g+4,(.62,0,-.02),(-6,-10,83)),(g+9,(.74,0,.12),(-6,-8,85)),(g+16,(.68,0,.04),(-6,-8,84)),(94,(.66,0,.03),(-6,-8,84)))
    for f,loc,rot in ((0,(1.62,.25,.50),(-24,-18,76)),(24,(1.52,.2,.42),(-20,-12,80)),(g-12,(1.48,.2,.46),(-24,-14,78)),(g-4,(1.46,.2,.62),(-4,-12,80)))+grab: key(A,f,loc,rot)
    for f,c,w,t in ((0,.30,(-30,0,0),.15),(24,.22,(-22,0,0),.1),(g-12,.28,(-28,0,0),.1),(g-4,.0,(16,0,0),-.25),(g-1,.05,(10,0,0),-.2),(g+1,.60,(-10,0,0),.7),(g+4,.66,(-12,0,0),.85),(94,.66,(-12,0,0),.85)): pose(A,c,t,.14 if f<g else .05,w,(-.05,0,.04,.08),frame=f)
    gr=(20,14,-16)
    def grip(loc,rot): return Vector(loc)+M(rot)@Vector((0,.78,-.36))-M(gr)@Vector((0,.40,0))
    e=grip(*grab[0][1:]); key(G,0,e+Vector((-.45,-2.1,-1.05)),(28,10,-14)); key(G,g-12,e+Vector((-.03,-.30,-.16)),(23,12,-15)); key(G,g-1,e+Vector((0,-.10,-.10)),gr)
    for f,l,r in grab: key(G,f+(1 if f==g else 0),grip(l,r),gr)
    for f,c in ((0,.42),(g-12,.12),(g-1,.06),(g+3,-.05),(g+10,.16),(94,.20)): pose(G,c,.15,.22,(-6,0,0),frame=f)
    c=camera(46,2.8,P); key(c,0,(-.10,1.75,.10)); key(c,g-1,(-.10,2.55,-.02)); key(c,g+2,(-.06,2.85,-.02)); key(c,g+8,(-.06,2.45,.0)); key(c,130,(-.06,2.2,.02)); aa=empty('a',(.10,5.6,-.02)); look_at_track(c,aa)
    wobble(c,'location',0,.03,20,1)
    # shake after hit: extra keys on aim target
    key(aa,g-1,(.10,5.6,-.02))
    for k,(x,z) in enumerate(((.16,.12),(-.13,-.10),(.09,.09),(-.06,-.05),(.03,.02),(0,0))): key(aa,g+1+k*2,(.10+x*.6,5.6,-.02+z*.6))
    l=light('SPOT',(-1.05,3.0,1.3),600,(1,.92,.76),.06,spot=36,blend=.5); t=empty('t',(.25,5.6,.0)); look_at_track(l,t)
    for f,e in ((0,480),(g-1,560),(g,1500),(g+3,200),(g+5,950),(g+8,350),(g+12,640),(130,580)): l.data.energy=e; l.data.keyframe_insert('energy',frame=f)
    aim(light('SPOT',(-.2,10.5,1.95),650,(.07,.62,.72),.5,spot=95,blend=1),(0,5.6,-.2)); aim(light('AREA',(.9,3.6,-1.5),12,(.15,.65,.7),.8),(0,5.6,0))
    motes(1500,((-1.3,1.3),(3.9,9),(-2,2)),DUST(),6,.0015,.0045,(.04,-.02,.05),140)
    bubbles([(g,(.0,5.45,-.05),30,.05,.42,1.2),(g+3,(.2,5.4,.05),18,.03,.5,1.0),(g+20,(-.5,5.2,-.8),14,.045,.24,1.3),(g+38,(-.45,5.2,-.85),10,.045,.24,1.3)],bubmat(),11); return 0,118
# ------------------------------------------------------------------ S5: diver shock (post-hit cutaway)
def s4():
    s=reset(); setup(s,samples=30); water(.07,amb=(.003,.016,.02),size=50); corridor(); D=diver(); r=D['root']; E=D['eyes']
    key(r,0,(0,5.3,0),(0,0,4)); key(r,5,(0,6.1,.15),(-14,4,-4)); key(r,14,(.05,5.95,.08),(-8,-3,2)); key(r,50,(0,5.8,.05),(-4,2,0))
    keylids(E,0,-.18,-.35); keylids(E,50,-.12,-.3); look(E,6,-10,0); look(E,-4,-10,5); look(E,3,-12,9); look(E,0,-12,50)
    for e in E: key(e['e'],0,scale=1); key(e['e'],4,scale=1.18); key(e['e'],12,scale=1.10)
    for i,b in enumerate(D['brows']): key(b,0,loc=(b.location.x,b.location.y,.44),rot=(0,(16 if i else -16),0))
    m=D['mouth']; key(m,0,scale=(.6,.35,.3)); key(m,5,scale=(.95,.35,1.05)); key(m,50,scale=(.8,.35,.8))
    c=camera(42,2.0,E[1]['e']); key(c,0,(.0,1.7,-.15)); key(c,50,(.0,2.5,-.1)); a=empty('a',(0,6,-.05)); look_at_track(c,a)
    for k,(x,z) in enumerate(((.14,.1),(-.1,-.1),(.07,.06),(-.04,-.03),(0,0))): key(a,1+k*2,(x,6,-.05+z))
    beam(D['lamp'],(0,-.32,0),None,260,34).rotation_euler=(R(62),0,0)
    light('AREA',(0,-.62,-.52),4.2,(1,.82,.6),.35,D['head'],rot=(R(155),0,0)); aim(light('AREA',(-1.15,3.4,1.0),70,(1,.70,.38),.5),(0,6,.1)); aim(light('AREA',(1.1,3.6,-1.2),16,(.2,.8,.9),.6),(0,6,-.3)); aim(light('AREA',(1.0,8.6,1.6),280,(.08,.6,.75),1.0),(0,6,.3))
    motes(1300,((-1.3,1.3),(3.2,9),(-1.9,1.9)),DUST(),9,.0025,.007,(.02,-.1,.1),80)
    bubbles([(0,(.5,4.5,-.8),26,.12,.55,2.6),(3,(-.5,4.5,-.8),26,.12,.55,2.6),(20,(.4,4.5,-.7),14,.1,.4,2.2)],bubmat(),21); return 0,40
# ------------------------------------------------------------------ S6: air pocket, the cook
def s5():
    s=reset(); setup(s,samples=24); s.cycles.transmission_bounces=6
    w=bpy.data.worlds.new('w'); s.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.004,.010,.012,1)
    rust=mat('rust',tex='rusty_painted_metal',scale=.30,tint=(.70,.86,.86)); rust2=mat('r2',tex='rusty_metal_02',scale=.4,tint=(.9,.75,.62)); dark=mat('dk',(.02,.02,.022),.5)
    box((9,.2,7),(0,4.2,1.4),m=rust); box((.2,9,7),(-3.4,0,1.4),m=rust); box((.2,9,7),(3.4,0,1.4),m=rust); box((9,9,.2),(0,0,3.05),m=rust2)
    for x in (-2.2,-.4,1.4): box((.22,9,.32),(x,0,2.85),m=rust2,bevel=.04)
    cyl(.13,9,(-2.7,0,2.45),(R(90),0,0),rust2); cyl(.08,9,(2.6,0,2.5),(R(90),0,0),dark); tube([(1.9,2.5,3),(2.0,2.4,2.2),(1.8,2.5,1.5)],.03,dark)
    # upside-down washbasin & tiles hint
    # water surface
    n=150; V=[];F=[]
    for i in range(n+1):
        for j in range(n+1): V.append(((i/n-.5)*6.8,(j/n-.5)*13-2.2,0))
    for i in range(n):
        for j in range(n): k=i*(n+1)+j; F.append((k,k+n+1,k+n+2,k+1))
    me=bpy.data.meshes.new('wat'); me.from_pydata(V,[],F); wm=mat('wat',(.006,.075,.085),.05,trans=.25,ior=1.33,emit=.10,ecol=(.01,.28,.30)); me.materials.append(wm); wo=link(bpy.data.objects.new('wat',me)); me.polygons.foreach_set('use_smooth',[True]*len(me.polygons))
    a1=wo.modifiers.new('w1','WAVE'); a1.height=.13; a1.width=.55; a1.narrowness=2.6; a1.speed=.05; a1.time_offset=-60; a1.falloff_radius=4.5
    a2=wo.modifiers.new('w2','WAVE'); a2.height=.05; a2.width=.32; a2.narrowness=4; a2.speed=.035; a2.start_position_x=2.2; a2.start_position_y=-2; a2.time_offset=-80
    C=cook(); r=C['root']; E=C['eyes']
    key(r,0,(0,.4,-1.35),(6,0,0)); key(r,9,(0,.35,.98),(-10,0,0)); key(r,17,(0,.35,.72),(-2,2,0)); key(r,36,(0,.33,.86),(-3,-2,0)); key(r,70,(0,.33,.76),(0,1,0))
    keylids(E,0,1,1); keylids(E,8,1,1); keylids(E,12,.05,0); keylids(E,34,.08,.05); keylids(E,36,1,1); keylids(E,39,.02,-.1); keylids(E,70,.0,-.05)
    look(E,0,14,0); look(E,-10,4,14); look(E,8,0,26); look(E,0,-4,38); look(E,0,-3,70)
    for i,b in enumerate(C['brows']): key(b,0,rot=(0,(8 if i else -8),0)); key(b,14,loc=(b.location.x,b.location.y,.52),rot=(0,(16 if i else -16),0)); key(b,70,loc=(b.location.x,b.location.y,.50),rot=(0,(14 if i else -14),0))
    m=C['mouth']; L=C['lip']; 
    for f,z,x in ((0,.2,.7),(8,.3,.7),(12,1.15,.95),(20,.7,.9),(30,.95,.9),(42,.45,1.15),(70,.5,1.25)): key(m,f,scale=(x,.32,z)); key(L,f,scale=(x,.32*0+z*1.0,1))
    c=camera(40,2.2,E[1]['e']); key(c,0,(.35,-6.6,.62)); key(c,70,(.12,-5.3,.78)); a=empty('a',(0,.3,.62)); look_at_track(c,a); wobble(c,'location',2,.05,30,2)
    # diver lamp from below/left: gold against teal
    l=light('SPOT',(-2.3,-3.0,.75),620,(1,.84,.58),.18,spot=62,blend=.8); aim(l,(0,.3,.9)); light('AREA',(2.4,2.4,1.9),95,(.10,.62,.75),1.4,rot=(R(-70),0,R(35))); aim(light('AREA',(-.8,-3.2,-.9),30,(.16,.75,.72),1.6),(0,.3,.7)); light('AREA',(-1.2,3.4,2.5),30,(1,.6,.3),.8,rot=(R(-50),0,0))
    # droplets
    dm=mat('drop',(.7,.9,.92),.03,trans=.9,ior=1.33); rnd=random.Random(4)
    for i in range(70):
        a=rnd.random()*math.tau; sp=rnd.uniform(.5,1.9); vz=rnd.uniform(1.6,4.6); o=sphere(rnd.uniform(.015,.05),(0,0,0),dm,seg=10); f0=5+rnd.random()*4
        key(o,0,scale=0); key(o,f0-1,scale=0); key(o,f0,scale=1)
        for k in range(0,34,3): t=k/24; key(o,f0+k,loc=(math.cos(a)*(.7+sp*t),.3+math.sin(a)*(.7+sp*t),.1+vz*t-4.9*t*t))
        linear(o)
    return 0,72
SH=dict(s1=s1,s1b=s1b,s2=s2,s3=s3,s4=s4,s5=s5)
if __name__=='__main__':
    n=sys.argv[1]; out=sys.argv[2]; os.makedirs(out,exist_ok=True); a,b=SH[n](); s=bpy.context.scene
    if len(sys.argv)>4 and sys.argv[4]!='-': s.render.resolution_percentage=int(sys.argv[4])
    if len(sys.argv)>5: s.cycles.samples=int(sys.argv[5])
    b={'s1':42,'s1b':60,'s2':102,'s3':94,'s4':32,'s5':72}[n]
    fr=range(a,b) if sys.argv[3]=='all' else [int(x) for x in sys.argv[3].split(',')]
    import time
    for f in fr:
        p=f'{out}/{n}_{f:04d}.png'
        if sys.argv[3]=='all' and os.path.exists(p): continue
        t=time.time(); s.frame_set(f); s.render.filepath=p; bpy.ops.render.render(write_still=True); print('T',n,f,round(time.time()-t,1),flush=True)
