import bpy, math, os, random
from mathutils import Vector, Matrix, Euler
A=os.environ.get('TEXTUREN','texturen/')  # siehe README.md
R=math.radians
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s=bpy.context.scene; s.render.engine='CYCLES'; return s
def link(o,parent=None):
    bpy.context.scene.collection.objects.link(o)
    if parent: o.parent=parent
    return o
def empty(name,loc=(0,0,0),parent=None):
    o=bpy.data.objects.new(name,None); link(o,parent); o.location=loc; return o
# ---------- material
def mat(name,col=(.5,.5,.5),rough=.5,metal=0,emit=0,ecol=None,sss=0,tex=None,scale=1,tint=None,coat=0,bump=0,bscale=30,trans=0,ior=1.45,mixc=None):
    m=bpy.data.materials.new(name); m.use_nodes=True; n=m.node_tree.nodes; l=m.node_tree.links; b=n.get('Principled BSDF')
    I=b.inputs; I['Base Color'].default_value=(*col,1); I['Roughness'].default_value=rough; I['Metallic'].default_value=metal
    I['Coat Weight'].default_value=coat; I['Coat Roughness'].default_value=.15; I['Transmission Weight'].default_value=trans; I['IOR'].default_value=ior
    if sss: I['Subsurface Weight'].default_value=sss; I['Subsurface Radius'].default_value=(.08,.03,.015); I['Subsurface Scale'].default_value=.6
    if emit: I['Emission Color'].default_value=(*(ecol or col),1); I['Emission Strength'].default_value=emit
    if tex:
        tc=n.new('ShaderNodeTexCoord'); mp=n.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(scale,)*3; l.new(tc.outputs['Object'],mp.inputs[0])
        def im(s,cs):
            t=n.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(A+tex+'_'+s+'.jpg',check_existing=True); t.projection='BOX'; t.projection_blend=.25
            t.image.colorspace_settings.name=cs; l.new(mp.outputs[0],t.inputs[0]); return t
        d=im('diff','sRGB')
        if tint:
            x=n.new('ShaderNodeMix'); x.data_type='RGBA'; x.blend_type='MULTIPLY'; x.inputs[0].default_value=1; x.inputs[7].default_value=(*tint,1); l.new(d.outputs[0],x.inputs[6]); l.new(x.outputs[2],I['Base Color'])
        else: l.new(d.outputs[0],I['Base Color'])
        l.new(im('rough','Non-Color').outputs[0],I['Roughness'])
        nm=n.new('ShaderNodeNormalMap'); nm.inputs[0].default_value=1.0; l.new(im('nor_gl','Non-Color').outputs[0],nm.inputs[1]); l.new(nm.outputs[0],I['Normal'])
    elif bump:
        nz=n.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value=bscale; nz.inputs['Detail'].default_value=6; bp=n.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=bump; bp.inputs['Distance'].default_value=.02
        tc=n.new('ShaderNodeTexCoord'); l.new(tc.outputs['Object'],nz.inputs[0]); l.new(nz.outputs[0],bp.inputs['Height']); l.new(bp.outputs[0],I['Normal'])
        if mixc:
            r=n.new('ShaderNodeMix'); r.data_type='RGBA'; r.inputs[6].default_value=(*col,1); r.inputs[7].default_value=(*mixc,1); rp=n.new('ShaderNodeMapRange'); rp.inputs[1].default_value=.45; rp.inputs[2].default_value=.62; l.new(nz.outputs[0],rp.inputs[0]); l.new(rp.outputs[0],r.inputs[0]); l.new(r.outputs[2],I['Base Color'])
    return m
def emi(name,col,s):
    m=bpy.data.materials.new(name); m.use_nodes=True; n=m.node_tree.nodes; n.clear(); e=n.new('ShaderNodeEmission'); e.inputs[0].default_value=(*col,1); e.inputs[1].default_value=s; o=n.new('ShaderNodeOutputMaterial'); m.node_tree.links.new(e.outputs[0],o.inputs[0]); return m
# ---------- mesh
def _fin(o,m,parent,smooth=True,name=None):
    if m: o.data.materials.append(m)
    if parent: o.parent=parent
    if smooth: o.data.polygons.foreach_set('use_smooth',[True]*len(o.data.polygons))
    if name: o.name=name
    return o
def sphere(r=1,loc=(0,0,0),m=None,parent=None,scale=(1,1,1),seg=40,rot=(0,0,0)):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r,segments=seg,ring_count=seg//2); o=bpy.context.object; o.scale=scale; o.location=loc; o.rotation_euler=rot; return _fin(o,m,parent)
def cyl(r=1,h=1,loc=(0,0,0),rot=(0,0,0),m=None,parent=None,v=40,bevel=0,r2=None):
    if r2 is None: bpy.ops.mesh.primitive_cylinder_add(radius=r,depth=h,vertices=v)
    else: bpy.ops.mesh.primitive_cone_add(radius1=r,radius2=r2,depth=h,vertices=v)
    o=bpy.context.object; o.location=loc; o.rotation_euler=rot; _fin(o,m,parent)
    b=o.modifiers.new('b','BEVEL'); b.width=bevel or min(r,h)*.06; b.segments=3; b.limit_method='ANGLE'; return o
def torus(R_,r,loc=(0,0,0),rot=(0,0,0),m=None,parent=None):
    bpy.ops.mesh.primitive_torus_add(major_radius=R_,minor_radius=r,major_segments=56,minor_segments=14); o=bpy.context.object; o.location=loc; o.rotation_euler=rot; return _fin(o,m,parent)
def box(s=(1,1,1),loc=(0,0,0),rot=(0,0,0),m=None,parent=None,bevel=.02):
    bpy.ops.mesh.primitive_cube_add(size=1); o=bpy.context.object; o.scale=s; bpy.ops.object.transform_apply(location=False,rotation=False,scale=True); o.location=loc; o.rotation_euler=rot; _fin(o,m,parent,False)
    if bevel: b=o.modifiers.new('b','BEVEL'); b.width=bevel; b.segments=3
    return o
def tube(pts,r,m,parent=None,res=12):
    c=bpy.data.curves.new('t','CURVE'); c.dimensions='3D'; c.bevel_depth=r; c.bevel_resolution=4; c.resolution_u=res; s=c.splines.new('BEZIER'); s.bezier_points.add(len(pts)-1)
    for p,q in zip(s.bezier_points,pts): p.co=q; p.handle_left_type=p.handle_right_type='AUTO'
    c.materials.append(m); o=bpy.data.objects.new('tube',c); return link(o,parent)
def bolts(R_,n,r,axis_parent,m,z=0):
    for i in range(n):
        a=i/n*math.tau; sphere(r,(R_*math.cos(a),R_*math.sin(a),z),m,axis_parent,seg=12)
# ---------- stylised hand (capsules on bones -> voxel remesh -> clay)
FING=[('i',-.33,.44,.115),('m',-.11,.50,.12),('r',.11,.46,.115),('p',.32,.36,.10)]
def capsule(verts,faces,vg,g,a,b,r1,r2,n=16,k=5):
    a,b=Vector(a),Vector(b); d=(b-a).normalized(); u=d.orthogonal().normalized(); w=d.cross(u); st=len(verts); rings=[]
    for j in range(k+1):
        th=-math.pi/2+math.pi/2*j/k; rings.append((a+d*r1*math.sin(th),r1*math.cos(th)))
    for j in range(k+1):
        th=math.pi/2*j/k; rings.append((b+d*r2*math.sin(th),r2*math.cos(th)))
    for c,r in rings:
        for i in range(n):
            t=i/n*math.tau; verts.append(c+(u*math.cos(t)+w*math.sin(t))*max(r,1e-4)); vg.append(g)
    for j in range(len(rings)-1):
        for i in range(n): faces.append((st+j*n+i,st+j*n+(i+1)%n,st+(j+1)*n+(i+1)%n,st+(j+1)*n+i))
    faces.append(tuple(st+i for i in range(n))[::-1]); e=st+(len(rings)-1)*n; faces.append(tuple(e+i for i in range(n)))
def hand(name,m,fat=1.0,side=1,arm=2.6,vox=.028,nails=None):
    """Hand along +Y, palm facing -Z. returns armature. side=-1 mirrors the thumb."""
    V,F,G=[],[],[]; bones={}
    ad=bpy.data.armatures.new(name); ao=link(bpy.data.objects.new(name,ad)); bpy.context.view_layer.objects.active=ao; bpy.ops.object.mode_set(mode='EDIT')
    def bone(n,h,t,p=None):
        b=ad.edit_bones.new(n); b.head=h; b.tail=t; b.roll=0
        if p: b.parent=ad.edit_bones[p]
        b.align_roll((0,0,1)); bones[n]=1
    bone('wrist',(0,-.0,0),(0,.75,0)); bone('fore',(0,0,0),(0,-arm,0))
    f=fat
    capsule(V,F,G,'fore',(0,-arm,0),(0,-.05,0),.36*f,.235*f,24)
    for x,_x in ((-.27,0),(-.09,0),(.09,0),(.26,0)): capsule(V,F,G,'wrist',(x*.62,.12,0),(x*1.1,.74,.02),.18*f,.155*f)
    capsule(V,F,G,'wrist',(-side*.0-.0,.3,-.06),(0,.55,-.05),.2*f,.18*f)
    for n,x,L,r in FING:
        x*=side; y=.80-abs(x)*.22; segs=[L*.95,L*.68,L*.52]; p='wrist'; yy=y; rr=r*f
        for i,s in enumerate(segs):
            bn=n+str(i); bone(bn,(x,yy,.02),(x,yy+s,.02),p); capsule(V,F,G,bn,(x,yy,.02),(x,yy+s,.02),rr*(1.04-.07*i),rr*(.98-.08*i)); p=bn; yy+=s
    d=Vector((-side*.72,.62,-.12)).normalized(); s=Vector((-side*.2,.2,-.05)); capsule(V,F,G,'t0',s-d*.05,s+d*.34,.17*f,.145*f)
    bone('t0',s,s+d*.34,'wrist'); capsule(V,F,G,'t1',s+d*.34,s+d*.66,.14*f,.125*f); bone('t1',s+d*.34,s+d*.66,'t0'); capsule(V,F,G,'t2',s+d*.66,s+d*.92,.125*f,.105*f); bone('t2',s+d*.66,s+d*.92,'t1')
    bpy.ops.object.mode_set(mode='OBJECT')
    me=bpy.data.meshes.new(name+'m'); me.from_pydata(V,[],F); me.update(); o=link(bpy.data.objects.new(name+'m',me),ao)
    for g in bones:
        vg=o.vertex_groups.new(name=g); vg.add([i for i,x in enumerate(G) if x==g],1,'REPLACE')
    a=o.modifiers.new('a','ARMATURE'); a.object=ao
    r=o.modifiers.new('r','REMESH'); r.mode='VOXEL'; r.voxel_size=vox; r.use_smooth_shade=True
    sm=o.modifiers.new('s','SMOOTH'); sm.factor=.6; sm.iterations=9
    me.materials.append(m)
    for b in ao.pose.bones: b.rotation_mode='XYZ'
    ao['side']=side
    return ao
def pose(ao,curl=.2,thumb=.2,spread=0.0,wrist=(0,0,0),per=(0,0,0,0),frame=None):
    """curl 0 = straight, 1 = fist"""
    P=ao.pose.bones; sd=ao['side']
    for k,(n,x,L,r) in enumerate(FING):
        c=curl+per[k]
        for i,am in enumerate((78,95,62)): P[n+str(i)].rotation_euler=(-R(am*c),0,R(-x*sd*spread*60) if i==0 else 0)
    P['t0'].rotation_euler=(-R(35*thumb),R(55*thumb*sd),R(-30*thumb*sd)); P['t1'].rotation_euler=(-R(45*thumb),0,0); P['t2'].rotation_euler=(-R(50*thumb),0,0)
    P['wrist'].rotation_euler=[R(a) for a in wrist]
    if frame is not None:
        for b in P: b.keyframe_insert('rotation_euler',frame=frame)
# ---------- light / camera / water
def light(kind,loc,e,col=(1,1,1),size=1,parent=None,rot=(0,0,0),spot=40,blend=.4):
    d=bpy.data.lights.new(kind,kind); d.energy=e; d.color=col
    if kind=='SPOT': d.spot_size=R(spot); d.spot_blend=blend; d.shadow_soft_size=size
    elif kind=='AREA': d.size=size
    else: d.shadow_soft_size=size
    o=link(bpy.data.objects.new(kind,d),parent); o.location=loc; o.rotation_euler=rot; o.visible_camera=False; o.visible_transmission=False; return o
def aim(o,target,frame=None,roll=0):
    q=(Vector(target)-o.location).to_track_quat('-Z','Y'); o.rotation_mode='QUATERNION'; o.rotation_quaternion=q@Euler((0,0,R(roll))).to_quaternion()
    if frame is not None: o.keyframe_insert('rotation_quaternion',frame=frame); o.keyframe_insert('location',frame=frame)
def camera(lens=35,fstop=2.8,focus=None):
    c=bpy.data.cameras.new('cam'); c.lens=lens; c.sensor_fit='VERTICAL'; c.sensor_height=36; o=link(bpy.data.objects.new('cam',c)); bpy.context.scene.camera=o
    if focus: c.dof.use_dof=True; c.dof.aperture_fstop=fstop; c.dof.focus_object=focus
    return o
def water(density=.06,col=(.10,.42,.45),absorb=(.35,.75,.78),amb=(.004,.02,.024),aniso=.45,size=60):
    w=bpy.data.worlds.new('w'); bpy.context.scene.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(*amb,1); w.node_tree.nodes['Background'].inputs[1].default_value=1
    m=bpy.data.materials.new('water'); m.use_nodes=True; n=m.node_tree.nodes; n.clear(); v=n.new('ShaderNodeVolumePrincipled'); v.inputs['Color'].default_value=(*col,1); v.inputs['Absorption Color'].default_value=(*absorb,1); v.inputs['Density'].default_value=density; v.inputs['Anisotropy'].default_value=aniso
    o=n.new('ShaderNodeOutputMaterial'); m.node_tree.links.new(v.outputs[0],o.inputs['Volume']); b=box((size,)*3,m=m,bevel=0); b.name='waterbox'; b.display_type='WIRE'; return b
def motes(n,bounds,m,seed=1,rmin=.004,rmax=.012,drift=(0,0,.05),frames=100,fps=24):
    """floating silt: one mesh, linear drift by keyframe"""
    rnd=random.Random(seed); V,F=[],[]
    for i in range(n):
        c=Vector([rnd.uniform(a,b) for a,b in bounds]); r=rnd.uniform(rmin,rmax)*(1.5 if rnd.random()<.03 else 1); s=len(V)
        for d in ((1,0,0),(-1,0,0),(0,1,0),(0,-1,0),(0,0,1),(0,0,-1)): V.append(c+Vector(d)*r*rnd.uniform(.6,1.4))
        F+=[(s,s+2,s+4),(s+2,s+1,s+4),(s+1,s+3,s+4),(s+3,s,s+4),(s+2,s,s+5),(s+1,s+2,s+5),(s+3,s+1,s+5),(s,s+3,s+5)]
    me=bpy.data.meshes.new('motes'); me.from_pydata(V,[],F); me.materials.append(m); o=link(bpy.data.objects.new('motes',me))
    o.keyframe_insert('location',frame=0); o.location=[d*frames/fps for d in drift]; o.keyframe_insert('location',frame=frames); linear(o); return o
def fcs(o):
    a=o.animation_data.action if o.animation_data else None
    if not a: return []
    try: return list(a.fcurves)
    except AttributeError: return [f for ly in a.layers for st in ly.strips for cb in st.channelbags for f in cb.fcurves]
def linear(o):
    for f in fcs(o):
        for k in f.keyframe_points: k.interpolation='LINEAR'
def key(o,frame,loc=None,rot=None,scale=None):
    if loc is not None: o.location=loc; o.keyframe_insert('location',frame=frame)
    if rot is not None: o.rotation_euler=[R(a) for a in rot]; o.keyframe_insert('rotation_euler',frame=frame)
    if scale is not None: o.scale=scale if hasattr(scale,'__len__') else (scale,)*3; o.keyframe_insert('scale',frame=frame)
def wobble(o,path,idx,amp,scale,seed=0,strength=1):
    for f in fcs(o):
        if f.data_path==path and f.array_index==idx:
            m=f.modifiers.new('NOISE'); m.strength=amp; m.scale=scale; m.phase=seed*13.7; return
def bubbles(events,m,seed=3,fps=24):
    """events: (frame,origin,count,rmax,spread,rise)"""
    rnd=random.Random(seed)
    for f0,org,n,rm,sp,rise in events:
        for i in range(n):
            f=f0+rnd.random()*6; r=rm*(.18+.82*rnd.random()**2.2); o=sphere(r,(0,0,0),m,seg=16); p=Vector(org); d=Vector((rnd.uniform(-1,1),rnd.uniform(-1,1),rnd.uniform(-.2,.6)))*sp
            life=30+rnd.random()*30
            key(o,0,scale=0); key(o,f-1,scale=0); key(o,f,loc=p,scale=.3); key(o,f+6,loc=p+d*.7+Vector((0,0,rise*.18)),scale=1); key(o,f+life,loc=p+d*1.4+Vector((rnd.uniform(-.2,.2),rnd.uniform(-.2,.2),rise*life/24)),scale=(1.15,1.15,.9))
def setup(s,res=(720,1280),samples=32,fps=24,exposure=0,look='AgX - Medium High Contrast'):
    s.render.resolution_x,s.render.resolution_y=res; s.render.fps=fps; c=s.cycles; c.samples=samples; c.use_light_tree=True; c.use_adaptive_sampling=True; c.adaptive_threshold=.04; c.use_denoising=True; c.denoiser='OPENIMAGEDENOISE'
    c.max_bounces=5; c.diffuse_bounces=2; c.glossy_bounces=2; c.transmission_bounces=5; c.volume_bounces=0; c.transparent_max_bounces=6; c.caustics_reflective=False; c.caustics_refractive=False; c.sample_clamp_indirect=3
    c.denoising_quality='FAST'; c.denoising_prefilter='FAST'
    s.render.use_persistent_data=True; s.view_settings.view_transform='AgX'
    try: s.view_settings.look=look
    except Exception as e: print(e)
    s.view_settings.exposure=exposure; s.render.image_settings.file_format='PNG'; s.render.use_motion_blur=False

def fuse(objs,m,parent,vox=.05,it=8):
    """merge blobs to one organic clay form"""
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs:
        o.modifiers.clear(); o.select_set(True)
    bpy.context.view_layer.objects.active=objs[0]; bpy.ops.object.transform_apply(location=True,rotation=True,scale=True); bpy.ops.object.join(); o=bpy.context.object
    r=o.modifiers.new('r','REMESH'); r.mode='VOXEL'; r.voxel_size=vox; r.use_smooth_shade=True; s=o.modifiers.new('s','SMOOTH'); s.factor=.6; s.iterations=it; bpy.ops.object.convert(target='MESH'); o=bpy.context.object; o.data.materials.clear(); o.data.materials.append(m); o.parent=parent; return o
