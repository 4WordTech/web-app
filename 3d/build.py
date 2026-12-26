"""blender -b --factory-startup -P 3d/build.py -- <scene[,scene]> [--samples N] [--scale 0.5] [--out DIR]"""
import sys, os, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *
import kit
A = sys.argv[sys.argv.index('--')+1:]
def opt(k, d): return type(d)(A[A.index(k)+1]) if k in A else d
SAMPLES, SCALE, OUT = opt('--samples', 128), opt('--scale', 1.0), opt('--out', os.path.join(HERE, 'renders'))
def shot(name, **k):
    res = k.pop('res', (1200, 1200)); camera(res=(int(res[0]*SCALE), int(res[1]*SCALE)), **k); render(os.path.join(OUT, name), SAMPLES)

# ---------------------------------------------------------------- the stack
W, D = 3.2, 2.1
def corner(p, z, h=.1):
    for x in (-1, 1):
        for y in (-1, 1): cyl(.07, h, steel(), (x*(W/2-.14), y*(D/2-.14), z), .01, p, n=48)

def l_cloud(p):
    slab(W, D, .36, navy(), r=.12, bevel=.02, parent=p)
    slab(W-.1, D-.1, .02, alu(), (0, 0, .36), .1, .006, p)
    for i in range(26): slab(.045, .012, .2, black(), (-W/2+.36+i*.066, -D/2-.002, .08), .004, 0, p)
    for i in range(6): cyl(.018, .012, led() if i % 3 else ledw(), (W/2-.75+i*.09, -D/2+.002, .24), 0, p, (90, 0, 0), 24)
    slab(.42, .02, .05, black(), (W/2-.52, -D/2-.001, .1), .008, 0, p)
    for i in range(18): slab(.012, .05, .2, black(), (W/2+.001, -D/2+.35+i*.083, .08), .004, 0, p)
    for x in range(5):
        for y in range(3): slab(.38, .36, .035, navy(), (-1.0+x*.5, -.52+y*.52, .38), .04, .008, p)
    corner(p, .38)

def drum(p, x, y, n=3, r=.23, hot=()):
    for k in range(n):
        cyl(r, .1, cobalt() if k in hot else white(), (x, y, .07+k*.125), .016, p)
        if k < n-1: cyl(r*.9, .03, steel(), (x, y, .165+k*.125), .003, p)

def l_data(p):
    slab(W, D, .07, alu(), r=.12, bevel=.012, parent=p)
    for i, x in enumerate((-1.02, -.34, .34, 1.02)):
        drum(p, x, -.42, 3, hot=((1,), (), (0, 1, 2), ())[i]); drum(p, x, .42, 3, hot=((), (2,), (), (0,))[i])
    corner(p, .07, .36)

def l_api(p):
    slab(W, D, .08, white(), r=.12, bevel=.012, parent=p)
    slab(.86, .86, .1, alu(), (0, 0, .08), .06, .014, p); slab(.62, .62, .03, cobalt(), (0, 0, .18), .04, .008, p); logo(.4, .012, white(), (0, 0, .21), p, bevel=.002)
    for s in (-1, 1):
        for i in range(7):
            y = -.36+i*.12
            slab(.5+abs(i-3)*.05, .026, .012, alu(), (s*(.72+abs(i-3)*.025), y, .08), .01, .003, p)
            if i % 2 == 0: slab(.2, .15, .09, navy() if i % 4 else cobalt(), (s*(1.12+abs(i-3)*.03), y, .08), .02, .008, p)
        for i in range(9): slab(.026, .2, .012, alu(), (-.4+i*.1, s*.56, .08), .01, .003, p)
        slab(1.1, .2, .12, rubber(), (0, s*.8, .08), .03, .01, p)
        for i in range(14): slab(.03, .12, .01, steel(), (-.46+i*.071, s*.8, .2), .004, 0, p)
    corner(p, .08, .14)

def l_logic(p):
    slab(W, D, .07, navy(), r=.12, bevel=.012, parent=p)
    picture(W-.12, D-.12, 'code', (0, 0, .0715), (0, 0, 1, 1), p, r=.08); 

def l_ui(p):
    slab(W, D, .08, alu(), r=.12, bevel=.014, parent=p); slab(W-.05, D-.05, .006, black(), (0, 0, .079), .1, .002, p)
    picture(W-.12, (W-.12)*.625, 'pay', (0, 0, .0866), (0, 0, 1, 1), p, r=.06)

def l_cover(p):
    slab(W, D, .045, cover(), r=.12, bevel=.012, parent=p)

LAYERS = [(l_cloud, .47), (l_data, .44), (l_api, .23), (l_logic, .08), (l_ui, .1), (l_cover, .045)]
def stack(e, use=range(6), gap=.74, spin=0):
    """e=1 fully exploded, e=0 assembled. Expands around its own centre."""
    g = empty('stack', rot=(0, 0, spin)); z = 0; ps = []
    use = list(use)
    for n, i in enumerate(use):
        f, h = LAYERS[i]; p = empty('l%d' % i, (0, 0, z), parent=g); f(p); ps.append((p, z)); z += h + gap*e*(.55 if i == 4 else 1)
    for p, z0 in ps: p.location.z = z0 - z/2
    return g, ps, z

def ease(t): return t*t*(3-2*t)
def hero():
    N = opt('--frames', 48); a, b = opt('--from', 0), opt('--to', N)
    g, ps, zt = stack(1); studio(1.25, False, 0); cam = camera(az=33, el=29, res=(int(1100*SCALE), int(1375*SCALE)), margin=1.04)
    for i in range(a, b):
        t = i/(N-1); z = 0; zs = []
        for n, (p, _) in enumerate(ps):
            # layers settle from the bottom up, slightly overlapped
            k = 1-ease(min(1, max(0, (t*1.5-n*.1)))); zs.append(z); z += LAYERS[n][1] + .74*k*(.55 if n == 4 else 1)
        for (p, _), q in zip(ps, zs): p.location.z = q-z/2
        g.rotation_euler.z = math.radians(-14+26*ease(t))
        render(os.path.join(OUT, 'hero', '%03d' % i), SAMPLES)

def labels():
    """Project each layer's right-hand corner through the hero camera, so HTML labels can track it."""
    import json; from bpy_extras.object_utils import world_to_camera_view as proj
    N = opt('--frames', 48); g, ps, zt = stack(1); cam = camera(az=33, el=29, res=(1100, 1375), margin=1.04); bpy.context.view_layer.update(); rows = []
    for i in range(N):
        t = i/(N-1); z = 0; row = []; a = math.radians(-14+26*ease(t)); zs = []
        for n in range(len(ps)):
            k = 1-ease(min(1, max(0, (t*1.5-n*.1)))); zs.append(z); z += LAYERS[n][1] + .74*k*(.55 if n == 4 else 1)
        for n in (4, 3, 2, 1, 0):
            best = max((proj(bpy.context.scene, cam, Vector((x*math.cos(a)-y*math.sin(a), x*math.sin(a)+y*math.cos(a), zs[n]-z/2+.05))) for x in (-W/2, W/2) for y in (-D/2, D/2)), key=lambda v: v.x)
            row.append([round(best.x*100, 1), round((1-best.y)*100, 1)])
        rows.append(row)
    json.dump(rows, open(os.path.join(HERE, 'renders', 'hero-labels.json'), 'w'))

def stage(name, use, e, gap=.5):
    reset(); stack(e, use, gap, 0); studio(1.25, False, 0); shot(name, az=33, el=26, res=(1000, 1000))
def stages():
    stage('stage-1', [4], 0); stage('stage-2', [1, 2, 3], 1); stage('stage-3', range(6), .55); stage('stage-4', range(6), 0)
def tiers():
    stage('tier-1', [4, 5], .7); stage('tier-2', [2, 3, 4, 5], .7); stage('tier-3', range(6), .7)

# ---------------------------------------------------------------- devices
def phone(p, img, screen=True):
    w, h = 1.5, 3.12
    slab(w, h, .16, alu(), r=.25, bevel=.035, parent=p, seg=5); slab(w-.045, h-.045, .008, black(), (0, 0, .158), .23, .003, p)
    if screen: picture(w-.11, h-.11, img, (0, 0, .1672), (0, 0, 1, 1), p, r=.2)
    slab(.34, .085, .002, black(), (0, h/2-.17, .1675), .042, 0, p)
    slab(.018, .3, .05, steel(), (w/2+.004, .45, .055), .008, .004, p)
    for y in (.75, .4): slab(.018, .22, .05, steel(), (-w/2-.004, y, .055), .008, .004, p)
    return w, h

def product():
    g = empty(rot=(82, 0, 0), loc=(0, 0, .13)); o = empty(loc=(0, 1.56, 0), parent=g); w, h = phone(o, 'book'); iw, ih = w-.11, h-.11
    # interface pieces lifted off the screen, cut from the real design
    for x0, y0, x1, y1, z in ((.045, .085, .955, .25, .5), (.045, .262, .955, .352, .85), (.045, .374, .955, .57, 1.2), (.069, .8905, .931, .9575, .7)):
        a, b = (x1-x0)*iw, (y1-y0)*ih; c = ((x0+x1)/2-.5)*iw, (.5-(y0+y1)/2)*ih; last = y0 > .8
        slab(a+.02, b+.02, .006, mat('ghost', lin('#dfe6f0'), rough=.5), (c[0], c[1], .168), .04, 0, o)
        slab(a+.09, b+.09, .045, cobalt() if last else white(), (c[0], c[1], z), .06, .012, o)
        picture(a, b, 'book', (c[0], c[1], z+.0462), (x0, y0, x1, y1), o, r=.04)
    slab(1.3, .8, .12, alu(), (0, .12, 0), .1, .025)
    studio(1.15); shot('product', az=-40, el=17, res=(1250, 1350))

def backend():
    def unit(z, y=0, hot=False):
        p = empty(loc=(0, y, z)); slab(3.6, 2.6, .42, navy(), r=.03, bevel=.012, parent=p); slab(3.4, 2.3, .01, steel(), (0, .08, .421), .02, .002, p)
        for i in range(8):
            x = -1.42+i*.35
            slab(.32, .05, .3, alu(), (x, -1.32, .06), .02, .008, p); slab(.24, .02, .12, black(), (x, -1.352, .19), .008, 0, p)
            slab(.2, .05, .03, cobalt() if hot and i in (2, 3) else steel(), (x, -1.37, .1), .01, .006, p)
            cyl(.014, .01, led() if (i*3+int(z*9)) % 4 else ledw(), (x+.12, -1.342, .335), 0, p, (90, 0, 0), 20)
        for s in (-1, 1): slab(.14, .06, .42, alu(), (s*1.87, -1.29, 0), .02, .01, p); [screw((s*1.87, -1.32, k), p, .036, (90, 0, 0)) for k in (.1, .32)]
        cyl(.07, .03, cobalt() if hot else steel(), (1.52, -1.31, .2), .008, p, (90, 0, 0)); slab(.2, .02, .07, black(), (1.5, -1.31, .06), .008, 0, p)
        for i in range(14):
            for j in range(3): slab(.12, .03, .006, black(), (-1.45+i*.223, .75+j*.12, .431), .012, 0, p)
    unit(0); unit(.47); unit(.94, -.95, True); unit(1.41)
    for x in (-1.98, 1.98):
        for y in (-1.2, 1.2): slab(.08, .12, 2.05, steel(), (x, y, -.06), .015, .008)
    studio(1.35); shot('backend', az=30, el=26, res=(1500, 1100))

def data():
    slab(3.7, 1.7, .16, alu(), r=.1, bevel=.02); slab(3.5, 1.5, .012, navy(), (0, 0, .155), .07, .004)
    for i, h in enumerate((.7, 1.1, .9, 1.55, 1.3, 2.25)):
        x = -1.4+i*.56; k = i == 5
        slab(.4, .8, h, cobalt() if k else (glass() if i % 2 else frost()), (x, 0, .167), .05, .018); slab(.46, .86, .02, steel(), (x, 0, .166), .06, .005)
    pts = [(-1.4+i*.56, -.0, h) for i, h in enumerate((1.05, 1.45, 1.25, 1.9, 1.66, 2.6))]
    for a, b in zip(pts, pts[1:]): cable([a, tuple((u+v)/2 for u, v in zip(a, b)), b], .016, steel())
    for p in pts:
        bpy.ops.mesh.primitive_uv_sphere_add(radius=.06, location=p, segments=48, ring_count=24); o = bpy.context.object
        o.data.materials.append(cobalt() if p is pts[-1] else steel()); [setattr(f, 'use_smooth', True) for f in o.data.polygons]
    studio(1.15); shot('data', az=-28, el=20, res=(1300, 1100))

def ai():
    random.seed(4); slab(4, 4, .1, navy(), r=.12, bevel=.015)
    slab(1.7, 1.7, .09, rubber(), (0, 0, .1), .05, .012); slab(1.45, 1.45, .13, alu(), (0, 0, .19), .1, .03); logo(.8, .02, cobalt(), (0, 0, .318), bevel=.003)
    for q in range(4):
        g = empty(rot=(0, 0, 90*q))
        for i in range(11):
            u = -.7+i*.14; s = (i-5)*.07; L = .32+.05*abs(5-i); lit = i in (2, 5, 8) or (q == 1 and i in (4, 6)); m = led() if lit else steel()
            # out from the package, fan at an angle, then run to a pad
            P = [(u, -.85), (u, -.85-L), (u+s, -.85-L-abs(s)-.05), (u+s, -1.8)]
            for (x0, y0), (x1, y1) in zip(P, P[1:]):
                l = math.dist((x0, y0), (x1, y1)); slab(l+.02, .026, .012, m, ((x0+x1)/2, (y0+y1)/2, .1), .012, 0, g, (0, 0, math.degrees(math.atan2(y1-y0, x1-x0))))
            cyl(.045, .016, m, (u+s, -1.8, .1), .004, g, n=32)
        for i, x in enumerate((1.3, 1.52)):
            slab(.13, .24, .1, (white(), alu())[i % 2], (x, -1.36, .1), .015, .01, g); [slab(.135, .04, .102, steel(), (x, -1.36+k, .1), .01, .004, g) for k in (-.1, .1)]
    for x in (-1.82, 1.82):
        for y in (-1.82, 1.82): screw((x, y, .1), r=.075)
    studio(1.2); shot('ai', az=38, el=36, res=(1300, 1100))

def design():
    slab(3.8, 2.7, .2, alu(), r=.16, bevel=.028, seg=4)
    def well(w, d, x, y, r): frame(w+.05, d+.05, .02, .025, steel(), (x, y, .19), r+.02, .005); slab(w, d, .004, rubber(), (x, y, .2), r, 0)
    well(1.0, .5, -1.15, .8, .25); slab(.96, .46, .02, cobalt(), (-1.15, .8, .204), .23, .006); cyl(.2, .13, white(), (-.92, .8, .22), .03)
    well(1.0, .5, .05, .8, .25); cyl(.2, .13, alu(), (-.18, .8, .204), .03)
    well(2.35, .12, -.52, .12, .06); slab(1.45, .1, .02, cobalt(), (-.96, .12, .204), .05, .005); cyl(.17, .16, alu(), (-.24, .12, .21), .03); cyl(.1, .01, steel(), (-.24, .12, .368), .003)
    slab(1.55, .56, .12, cobalt(), (-.92, -.75, .2), .12, .035, seg=5)
    cyl(.44, .06, steel(), (1.3, .52, .2), .015); cyl(.36, .3, alu(), (1.3, .52, .25), .04); slab(.035, .2, .008, cobalt(), (1.3, .7, .548), .015, .002)
    for i in range(31):
        a = math.radians(-135+i*9); slab(.05 if i % 5 else .09, .012, .003, navy(), (1.3-.55*math.sin(a), .52+.55*math.cos(a), .2), .004, 0, rot=(0, 0, math.degrees(a)+90))
    for i in range(3): slab(.26, .26, .05, (navy(), cobalt(), white())[i], (1.22+(i-0)*.0+.0, -.35-i*.36, .2), .06, .015)
    ar = [(0, 0), (0, -1.0), (.235, -.79), (.385, -1.12), (.53, -1.055), (.385, -.735), (.70, -.71)]
    prism([(x*1.05, y*1.05) for x, y in ar], .16, white(), (-.42, -.42, .5), (12, -14, 8), .03, seg=4); prism([(x*.9+.05, y*.9-.09) for x, y in ar], .02, cobalt(), (-.42, -.42, .665), (12, -14, 8), .006)
    studio(1.15); shot('design', az=-30, el=42, res=(1300, 1150))

def integrations():
    c = empty(loc=(-1.6, -.3, 0), rot=(0, 0, 14)); slab(1.75, 1.1, .07, navy(), r=.1, bevel=.014, parent=c)
    slab(.27, .21, .012, steel(), (-.58, .12, .069), .04, .004, c); [slab(.27, .006, .001, black(), (-.58, .12+k, .0815), .002, 0, c) for k in (-.04, .04)]
    for i in range(4):
        for j in range(4): slab(.05, .055, .008, white(), (-.68+i*.31+j*.064, -.2, .069), .012, .003, c)
    logo(.3, .012, white(), (.6, .33, .069), c, bevel=.002)
    b = empty(loc=(.15, 1.15, 0)); slab(1.7, 1.05, .22, cobalt(), r=.3, bevel=.05, parent=b, seg=5); prism([(-.5, -.3), (-.1, -.46), (-.58, -.82)], .212, cobalt(), (0, 0, 0), bevel=.03, parent=b)
    for i in range(3): cyl(.09, .04, white(), (-.36+i*.36, 0, .21), .015, b)
    d = empty(loc=(1.5, -.45, 0))
    for k in range(3): cyl(.62, .27, alu() if k != 1 else navy(), (0, 0, k*.32), .035, d); k < 2 and cyl(.56, .06, steel(), (0, 0, .265+k*.32), .004, d)
    for k in range(3): cyl(.022, .012, led(), (-.1+k*.1, -.612, .45), 0, d, (90, 0, 0), 24)
    def plug(loc, rot, p=None): e = empty(loc=loc, rot=rot); slab(.3, .2, .1, alu(), (0, 0, -.05), .04, .018, e); slab(.12, .13, .07, rubber(), (-.2, 0, -.035), .03, .012, e); slab(.1, .14, .05, steel(), (.18, 0, -.025), .01, .004, e)
    plug((-.7, .0, .06), (0, 0, 196)); plug((.05, .5, .1), (0, 0, 80)); plug((.8, -.7, .09), (0, 0, 12))
    cable([(-.47, .06, .06), (-.2, -.1, .05), (-.05, -.75, .045), (.2, -.98, .045), (.44, -.84, .06), (.58, -.75, .088)], .042, rubber())
    cable([(-.05, -.75, .05), (.1, -.35, .05), (.0, .05, .07), (.012, .27, .098)], .042, rubber()); cyl(.13, .1, alu(), (-.05, -.77, 0), .02)
    studio(1.2); shot('integrations', az=-14, el=38, res=(1400, 1100))

def window(missing=False):
    g = empty(rot=(78, 0, 0), loc=(0, 0, .12)); w, h = 3.6, 2.5
    o = empty(parent=g, loc=(0, h/2, 0)); frame(w, h, .2, .09, alu(), (0, 0, 0), .16, .02, o); slab(w-.16, .3, .16, navy(), (0, h/2-.24, .02), .03, .01, o)
    for i in range(3): cyl(.045, .03, (cobalt(), white(), steel())[i], (-w/2+.27+i*.16, h/2-.24, .175), .01, o, n=40)
    slab(1.7, .14, .02, rubber(), (.12, h/2-.24, .175), .07, .006, o); slab(w-.2, h-.55, .02, frost(), (0, -.18, .03), .03, .004, o)
    for i, (x, y, a, b) in enumerate(((-.86, .32, 1.56, .86), (.82, .32, 1.6, .86), (-1.13, -.66, 1.02, .9), (0, -.66, 1.08, .9), (1.13, -.66, 1.0, .9))):
        if i == 1:
            frame(a, b, .03, .02, steel(), (x, y, .05), .05, .005, o); slab(a-.04, b-.04, .004, black(), (x, y, .046), .04, 0, o)
            if not missing:
                p = empty(loc=(x+.12, y+.1, .85), rot=(10, 16, -4), parent=o); slab(a-.06, b-.06, .09, cobalt(), r=.05, bevel=.018, parent=p); logo(.42, .02, white(), (0, 0, .088), p, bevel=.003)
                for sx in (-.68, .68):
                    for sy in (-.31, .31): cyl(.018, .55, steel(), (x+sx, y+sy, .05), .004, o, n=24)
            continue
        slab(a, b, .08, glass() if i % 2 else white(), (x, y, .05), .05, .016, o)
        if i in (0, 2):
            for k in range(3): slab((.9, .7, .45)[k]*a*.8, .05, .008, navy() if k == 0 else steel(), (x-a/2+.1+(.9, .7, .45)[k]*a*.4, y+b/2-.18-k*.13, .129), .02, .003, o)
        if i == 4: [slab(.1, .15+k*.12, .03, cobalt() if k == 3 else steel(), (x-.27+k*.18, y-.32+(.15+k*.12)/2, .125), .015, .006, o) for k in range(4)]
    slab(2.2, 1.0, .09, alu(), (0, -.12, 0), .1, .02); slab(3.0, .16, .1, steel(), (0, -.14, .07), .03, .012)
    studio(1.2); shot('missing' if missing else 'support', az=26, el=16, res=(1300, 1150))
def support(): window()
def missing(): window(True)

def mark():
    g = empty(rot=(84, 0, 0), loc=(0, 0, 1.52)); logo(3, .62, alu(), (0, 0, 0), g, bevel=.035); logo(2.86, .02, cobalt(), (0, 0, .612), g, bevel=.004)
    studio(1.3, False, 1.5); shot('mark', az=32, el=14, res=(1200, 1300))

def laptop():
    slab(3.9, 2.65, .13, alu(), r=.18, bevel=.03, seg=5); slab(3.45, 1.32, .004, rubber(), (0, .42, .129), .06, 0)
    for r, n in enumerate((14, 14, 13, 12)):
        w = 3.38/n
        for i in range(n): slab(w-.035, .205, .03, navy(), (-1.69+w*(i+.5), .93-r*.245, .128), .03, .008)
    for x, w in ((-1.45, .45), (-.97, .42), (0, 1.42), (1.0, .45), (1.47, .42)): slab(w-.03, .205, .03, navy(), (x, -.05, .128), .03, .008)
    slab(1.35, .82, .004, steel(), (0, -.78, .128), .06, .002); slab(1.33, .8, .004, alu(), (0, -.78, .1295), .055, .001)
    g = empty(loc=(0, 1.3, .12), rot=(106, 0, 0)); o = empty(loc=(0, 1.27, -.06), parent=g); slab(3.9, 2.5, .07, alu(), r=.16, bevel=.02, parent=o); slab(3.84, 2.44, .004, black(), (0, 0, .069), .13, .001, o)
    picture(3.7, 2.3125, 'pay', (0, 0, .0745), parent=o, r=.05); cyl(.05, 3.1, navy(), (-1.55, 1.31, .11), .01, rot=(0, 90, 0))
    studio(1.35); shot('work-payflow', az=-24, el=20, res=(1700, 1250))

def tablet():
    g = empty(loc=(0, 0, .2), rot=(62, 0, 0)); o = empty(loc=(0, 1.3, 0), parent=g)
    slab(3.7, 2.72, .11, navy(), r=.2, bevel=.025, parent=o, seg=5); slab(3.65, 2.67, .004, black(), (0, 0, .109), .18, .001, o); picture(3.45, 2.464, 'care', (0, 0, .1145), parent=o, r=.05)
    slab(2.6, .5, .1, alu(), (0, -.02, 0), .1, .02); slab(1.5, 1.8, .06, alu(), (0, .9, 0), .1, .015)
    cyl(.06, 2.6, white(), (-.6, -1.1, .06), .02, rot=(0, 90, 12)); cyl(.0605, .1, cobalt(), (1.6, -.63, .06), .004, rot=(0, 90, 12))
    studio(1.3); shot('work-careloop', az=20, el=24, res=(1600, 1250))

def phones():
    a = empty(loc=(-.85, .25, .0), rot=(68, 0, 12)); o = empty(loc=(0, 1.56, 0), parent=a); phone(o, 'book')
    b = empty(loc=(1.0, -.35, .0), rot=(68, 0, -10)); o = empty(loc=(0, 1.56, 0), parent=b); phone(o, 'done')
    slab(1.5, .9, .1, navy(), (-.85, .45, 0), .1, .02, rot=(0, 0, 12)); slab(1.5, .9, .1, alu(), (1.0, -.15, 0), .1, .02, rot=(0, 0, -10))
    studio(1.25); shot('work-stackly', az=6, el=16, res=(1500, 1350))

for s in A[0].split(','): reset(); globals()[s]()
