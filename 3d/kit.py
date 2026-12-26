"""Shared Blender kit: brand materials, studio light, bevelled primitives, camera and render."""
import bpy, bmesh, math, os, re
from mathutils import Vector, Matrix
HERE = os.path.dirname(os.path.abspath(__file__))
MAT = {}

def lin(h):
    h = h.lstrip('#'); c = [int(h[i:i+2], 16)/255 for i in (0, 2, 4)]
    return tuple(x/12.92 if x <= .04045 else ((x+.055)/1.055)**2.4 for x in c) + (1,)

def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True); MAT.clear()

def mat(name, color, metal=0, rough=.4, trans=0, ior=1.5, coat=0, emit=None, power=0, grain=0, spec=.5):
    if name in MAT: return MAT[name]
    m = bpy.data.materials.new(name); nt = m.node_tree
    b = next(n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED')
    def s(k, v): b.inputs[k].default_value = v
    s('Base Color', color); s('Metallic', metal); s('Roughness', rough); s('Transmission Weight', trans)
    s('IOR', ior); s('Coat Weight', coat); s('Coat Roughness', .12); s('Specular IOR Level', spec)
    if emit: s('Emission Color', emit); s('Emission Strength', power)
    if grain:  # bead-blasted micro texture
        n = nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 260; n.inputs['Detail'].default_value = 3
        tc = nt.nodes.new('ShaderNodeTexCoord'); nt.links.new(tc.outputs['Object'], n.inputs['Vector'])
        bu = nt.nodes.new('ShaderNodeBump'); bu.inputs['Strength'].default_value = grain; bu.inputs['Distance'].default_value = .004
        nt.links.new(n.outputs[0], bu.inputs['Height']); nt.links.new(bu.outputs[0], b.inputs['Normal'])
    MAT[name] = m; return m

def alu():      return mat('alu', (.80, .815, .84, 1), 1, .27, grain=.18)
def steel():    return mat('steel', (.62, .64, .67, 1), 1, .16)
def navy():     return mat('navy', lin('#141d30'), .55, .36, grain=.15)
def rubber():   return mat('rubber', lin('#0B1220'), 0, .55)
def cobalt():   return mat('cobalt', lin('#0047AB'), .1, .42, grain=.08, spec=.3)
def white():    return mat('white', (.86, .875, .9, 1), 0, .32, coat=.25)
def black():    return mat('black', (.004, .005, .008, 1), 0, .25)
def glass():    return mat('glass', (.95, .975, 1, 1), 0, .03, 1, 1.46)
def frost():    return mat('frost', (.9, .945, 1, 1), 0, .28, 1, 1.4)
def bluglass(): return mat('bluglass', (.12, .36, .95, 1), 0, .06, 1, 1.46)
def led():      return mat('led', lin('#0047AB'), emit=lin('#1c68ff'), power=1.5, spec=.1)
def cover():    return mat('cover', (1, 1, 1, 1), 0, .0, 1, 1.12)
def ledw():     return mat('ledw', (1, 1, 1, 1), emit=(1, 1, 1, 1), power=3)

def image_mat(img, strength=1.04):
    k = 'img_' + img
    if k in MAT: return MAT[k]
    m = bpy.data.materials.new(k); nt = m.node_tree
    b = next(n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED')
    t = nt.nodes.new('ShaderNodeTexImage'); t.image = bpy.data.images.load(os.path.join(HERE, 'screens', img + '.png'), check_existing=True)
    b.inputs['Base Color'].default_value = (.004, .004, .006, 1); b.inputs['Roughness'].default_value = .22
    b.inputs['Specular IOR Level'].default_value = .16
    nt.links.new(t.outputs['Color'], b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value = strength
    MAT[k] = m; return m

def link(ob, parent=None):
    bpy.context.scene.collection.objects.link(ob)
    if parent: ob.parent = parent
    return ob

def empty(name='grp', loc=(0, 0, 0), rot=(0, 0, 0), parent=None):
    e = bpy.data.objects.new(name, None); e.location = loc; e.rotation_euler = [math.radians(a) for a in rot]
    return link(e, parent)

def finish(ob, bevel, seg=3):
    for p in ob.data.polygons: p.use_smooth = True
    if bevel:
        b = ob.modifiers.new('bevel', 'BEVEL'); b.width = bevel; b.segments = seg; b.limit_method = 'ANGLE'
        b.angle_limit = math.radians(40); b.harden_normals = True
    return ob

def prism(pts, h, m, loc=(0, 0, 0), rot=(0, 0, 0), bevel=.01, parent=None, name='prism', seg=3):
    """Extrude a 2D outline upward from z=0."""
    me = bpy.data.meshes.new(name); bm = bmesh.new()
    f = bm.faces.new([bm.verts.new((x, y, 0)) for x, y in pts]); f.normal_update()
    if f.normal.z > 0: f.normal_flip()
    r = bmesh.ops.extrude_face_region(bm, geom=[f], use_keep_orig=True)
    bmesh.ops.translate(bm, verts=[v for v in r['geom'] if isinstance(v, bmesh.types.BMVert)], vec=(0, 0, h))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); bm.free()
    ob = bpy.data.objects.new(name, me); me.materials.append(m); ob.location = loc
    ob.rotation_euler = [math.radians(a) for a in rot]; link(ob, parent); return finish(ob, bevel, seg)

def rrect(w, d, r, n=10):
    r = min(r, w/2-1e-4, d/2-1e-4); out = []
    for cx, cy, a0 in ((w/2-r, d/2-r, 0), (-w/2+r, d/2-r, 90), (-w/2+r, -d/2+r, 180), (w/2-r, -d/2+r, 270)):
        for i in range(n+1):
            a = math.radians(a0 + 90*i/n); out.append((cx+r*math.cos(a), cy+r*math.sin(a)))
    return out

def slab(w, d, h, m, loc=(0, 0, 0), r=.06, bevel=.012, parent=None, rot=(0, 0, 0), seg=3):
    return prism(rrect(w, d, r), h, m, loc, rot, bevel, parent, 'slab', seg)

def frame(w, d, h, t, m, loc=(0, 0, 0), r=.1, bevel=.01, parent=None, rot=(0, 0, 0)):
    """Rounded rectangular ring."""
    o, i = rrect(w, d, r), rrect(w-2*t, d-2*t, max(r-t, .01)); n = len(o)
    me = bpy.data.meshes.new('frame'); bm = bmesh.new()
    V = [[bm.verts.new((x, y, z)) for x, y in ring] for ring, z in ((o, 0), (o, h), (i, h), (i, 0))]
    for a in range(4):
        for k in range(n):
            bm.faces.new((V[a][k], V[a][(k+1) % n], V[(a+1) % 4][(k+1) % n], V[(a+1) % 4][k]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); bm.free(); me.materials.append(m)
    ob = bpy.data.objects.new('frame', me); ob.location = loc; ob.rotation_euler = [math.radians(a) for a in rot]
    link(ob, parent); return finish(ob, bevel)

def cyl(r, h, m, loc=(0, 0, 0), bevel=.012, parent=None, rot=(0, 0, 0), n=96):
    return prism([(r*math.cos(2*math.pi*i/n), r*math.sin(2*math.pi*i/n)) for i in range(n)], h, m, loc, rot, bevel, parent, 'cyl')

def screw(loc, parent=None, r=.045, rot=(0, 0, 0)):
    e = empty('screw', loc, rot, parent); cyl(r, .022, steel(), parent=e, bevel=.006, n=48)
    cyl(r*.5, .003, black(), (0, 0, .0205), 0, e, n=6)

def picture(w, d, img, loc=(0, 0, 0), crop=(0, 0, 1, 1), parent=None, rot=(0, 0, 0), r=.0, strength=1.04):
    """Flat image. crop is x0,y0,x1,y1 in image space with the origin top left."""
    pts = rrect(w, d, max(r, .001)); me = bpy.data.meshes.new('pic'); me.from_pydata([(x, y, 0) for x, y in pts], [], [list(range(len(pts)))])
    uv = me.uv_layers.new(name='UV'); x0, y0, x1, y1 = crop
    for l in me.loops:
        x, y = pts[l.vertex_index]; uv.data[l.index].uv = (x0+(x/w+.5)*(x1-x0), 1-(y0+(.5-y/d)*(y1-y0)))
    me.materials.append(image_mat(img, strength)); ob = bpy.data.objects.new('pic', me); ob.location = loc
    ob.rotation_euler = [math.radians(a) for a in rot]; return link(ob, parent)

def cable(points, r, m, parent=None):
    cu = bpy.data.curves.new('cable', 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = r; cu.bevel_resolution = 8; cu.resolution_u = 32
    s = cu.splines.new('BEZIER'); s.bezier_points.add(len(points)-1)
    for p, c in zip(s.bezier_points, points): p.co = c; p.handle_left_type = p.handle_right_type = 'AUTO'
    cu.materials.append(m); return link(bpy.data.objects.new('cable', cu), parent)

def logo_outline():
    """Real 4wordtech mark, read from the approved SVG. Returns outlines centred on 0 with height 1."""
    svg = open(os.path.join(HERE, '..', 'public', 'brand', 'logo-mark.svg')).read()
    d = re.search(r' d="([^"]+)"', svg).group(1); loops = []; pts = []
    for c, a in re.findall(r'([MCLZ])([^MCLZ]*)', d):
        v = [float(x) for x in re.findall(r'-?\d+\.?\d*', a)]
        if c == 'M': pts = [(v[0], v[1])]
        elif c == 'L': pts += list(zip(v[::2], v[1::2]))
        elif c == 'C':
            for i in range(0, len(v), 6):
                p0, p1, p2, p3 = pts[-1], v[i:i+2], v[i+2:i+4], v[i+4:i+6]
                for k in range(1, 5):
                    t = k/4; u = 1-t
                    pts.append(tuple(u**3*p0[j]+3*u*u*t*p1[j]+3*u*t*t*p2[j]+t**3*p3[j] for j in (0, 1)))
        elif c == 'Z': loops.append(pts); pts = []
    out = []
    for l in loops:
        q = [((x-341)/790, (438-y)/790) for x, y in l]; clean = [q[0]]
        for p in q[1:]:
            if math.dist(p, clean[-1]) > .004: clean.append(p)
        if math.dist(clean[0], clean[-1]) < .004: clean.pop()
        out.append(clean)
    return out

def logo(size, h, m, loc=(0, 0, 0), parent=None, rot=(0, 0, 0), bevel=.01):
    e = empty('logo', loc, rot, parent)
    for l in logo_outline():
        cu = bpy.data.curves.new('logo', 'CURVE'); cu.dimensions = '2D'; cu.fill_mode = 'BOTH'
        cu.extrude = max(h/2-bevel, .001); cu.bevel_depth = bevel; cu.bevel_resolution = 3; cu.offset = -bevel
        s = cu.splines.new('POLY'); s.points.add(len(l)-1); s.use_cyclic_u = True
        for p, (x, y) in zip(s.points, l): p.co = (x*size, y*size, 0, 1)
        cu.materials.append(m); ob = link(bpy.data.objects.new('logo', cu), e); ob.location.z = h/2
    return e

def area(loc, target, size, power, color=(1, 1, 1), sy=None):
    l = bpy.data.lights.new('area', 'AREA'); l.shape = 'RECTANGLE'; l.size = size; l.size_y = sy or size; l.energy = power; l.color = color
    o = link(bpy.data.objects.new('area', l)); o.location = loc
    o.rotation_euler = (Vector(target)-Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); return o

def studio(scale=1, floor=True, z=0, key=1):
    """Soft key from upper left, long strip on the right, cool rim behind."""
    w = bpy.data.worlds.new('w'); bpy.context.scene.world = w; nt = w.node_tree
    bg = next(n for n in nt.nodes if n.type == 'BACKGROUND')
    tc = nt.nodes.new('ShaderNodeTexCoord'); sx = nt.nodes.new('ShaderNodeSeparateXYZ'); cr = nt.nodes.new('ShaderNodeValToRGB')
    nt.links.new(tc.outputs['Generated'], sx.inputs[0]); mr = nt.nodes.new('ShaderNodeMapRange'); mr.inputs['From Min'].default_value = -1
    nt.links.new(sx.outputs['Z'], mr.inputs['Value']); nt.links.new(mr.outputs[0], cr.inputs[0]); nt.links.new(cr.outputs[0], bg.inputs['Color'])
    e = cr.color_ramp.elements; e[0].position = .3; e[0].color = (.10, .115, .15, 1); e[1].position = .85; e[1].color = (.78, .82, .9, 1)
    bg.inputs['Strength'].default_value = .62
    s = scale; t = (0, 0, z)
    area((-4*s, -3*s, 6*s+z), t, 4*s, 420*s*s*key)
    area((5*s, -1.5*s, 3*s+z), t, 1*s, 150*s*s*key, sy=6*s)
    area((1*s, 6*s, 4*s+z), t, 5*s, 230*s*s*key, (.86, .92, 1), sy=1.5*s)
    if floor:
        bpy.ops.mesh.primitive_plane_add(size=60*s); p = bpy.context.object; p.is_shadow_catcher = True

def camera(az=35, el=28, lens=85, res=(1200, 1200), margin=1.06, objs=None, roll=0):
    sc = bpy.context.scene; sc.render.resolution_x, sc.render.resolution_y = res; sc.render.resolution_percentage = 100
    c = bpy.data.cameras.new('cam'); c.lens = lens; c.clip_end = 500; o = link(bpy.data.objects.new('cam', c)); sc.camera = o
    a, e = math.radians(az), math.radians(el); dirv = Vector((math.sin(a)*math.cos(e), -math.cos(a)*math.cos(e), math.sin(e)))
    q = (-dirv).to_track_quat('-Z', 'Y'); o.rotation_euler = q.to_euler(); bpy.context.view_layer.update()
    dg = bpy.context.evaluated_depsgraph_get(); co = []
    for ob in objs or [x for x in sc.objects if x.type in ('MESH', 'CURVE') and not x.is_shadow_catcher]:
        ev = ob.evaluated_get(dg); co += [ev.matrix_world @ Vector(v) for v in ev.bound_box]
    loc, _ = o.camera_fit_coords(dg, [x for v in co for x in v]); ctr = sum(co, Vector())/len(co)
    o.location = loc; o.location += dirv*((loc-ctr).length*(margin-1)); return o

def render(path, samples=128, denoise=True):
    sc = bpy.context.scene; r = sc.render; r.engine = 'CYCLES'; cy = sc.cycles
    pr = bpy.context.preferences.addons['cycles'].preferences
    for t in ('OPTIX', 'CUDA'):
        try:
            pr.compute_device_type = t; pr.refresh_devices() if hasattr(pr, 'refresh_devices') else pr.get_devices()
            ds = [d for d in pr.devices if d.type == t]
            if ds:
                for d in pr.devices: d.use = d.type == t
                cy.device = 'GPU'; break
        except Exception as ex: print('device', t, ex)
    cy.samples = samples; cy.use_adaptive_sampling = True; cy.adaptive_threshold = .02; cy.use_denoising = denoise
    cy.denoiser = 'OPENIMAGEDENOISE'; cy.max_bounces = 12; cy.transmission_bounces = 10; cy.transparent_max_bounces = 12
    cy.caustics_reflective = cy.caustics_refractive = False; cy.sample_clamp_indirect = 6; cy.blur_glossy = .5
    r.film_transparent = True; cy.film_transparent_glass = True; cy.film_transparent_roughness = .1; r.use_persistent_data = True
    sc.view_settings.view_transform = 'Khronos PBR Neutral'; sc.view_settings.exposure = 0
    r.image_settings.file_format = 'PNG'; r.image_settings.color_mode = 'RGBA'; r.image_settings.color_depth = '8'
    r.filepath = path; bpy.ops.render.render(write_still=True)
