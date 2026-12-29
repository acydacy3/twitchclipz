# render.py CACHE ZIEL still 0.3,1.8 [proben] | bild VON BIS SCHRITT [proben]   -> PNG 540 breit je Teilbild
import sys,time,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from szenen import *
def start(cache,proben=5):
    bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene; r=sc.render; r.engine='CYCLES'; c=sc.cycles; c.device='CPU'; c.samples=proben; c.use_adaptive_sampling=False; c.use_denoising=True; c.denoiser='OPENIMAGEDENOISE'; c.denoising_quality='FAST'; c.denoising_input_passes='RGB_ALBEDO_NORMAL'
    c.max_bounces=2; c.diffuse_bounces=1; c.glossy_bounces=1; c.transparent_max_bounces=40; c.sample_clamp_indirect=3; c.sample_clamp_direct=8; c.seed=7; c.use_light_tree=False; sc.cycles_curves.shape='RIBBONS'; r.use_persistent_data=True; r.threads_mode='FIXED'; r.threads=int(os.environ.get('FAEDEN','4'))
    sc.view_settings.view_transform='AgX'; sc.view_settings.look='AgX - Medium High Contrast'; r.image_settings.file_format='PNG'; r.image_settings.compression=15; return Film(cache)
def main():
    cache,ziel,art=sys.argv[1:4]; os.makedirs(ziel,exist_ok=True); a=sys.argv[4:]
    if art=='still': T=[int(round(float(x)*24)) for x in a[0].split(',')]; pr=int((a+[5])[1])
    else: T=list(range(*map(int,a[:3]))); pr=int((a+[5])[3])
    f=start(cache,pr); r=bpy.context.scene.render
    for n in T:
        t=n/24
        for fn,o,h in f.bild(t):
            z=f'{ziel}/{n:04d}_{o}.png'
            if art!='still' and os.path.exists(z): continue
            t0=time.time(); fn(t); b=time.time()-t0; r.resolution_x=540; r.resolution_y=round(h/2); r.filepath=z[:-4]+'.tmp.png'; bpy.ops.render.render(write_still=True); os.replace(z[:-4]+'.tmp.png',z); print(f'BILD {n} {fn.__name__} stellen {b:.1f} gesamt {time.time()-t0:.1f}',flush=True)
main()
