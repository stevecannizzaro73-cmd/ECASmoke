"""Voiture du foyer des parkings, modélisée avec Blender.

    pip install bpy==5.3.1        (Python 3.13)
    python scripts/blender/car.py [SORTIE.blend]

Écrit src/car3d.js : maillages des versions conventionnelle et électrique, regroupés par matière.
Repère : celui de la vue 3D, x à droite, y en haut, avant de la voiture vers -z, en mètres.
"""
import base64, json, math, struct, sys
from pathlib import Path
import bpy, bmesh  # bpy en premier : il rend bmesh disponible
from mathutils import Vector, Matrix
from mathutils.bvhtree import BVHTree
from mathutils.geometry import delaunay_2d_cdt
from mathutils.interpolate import poly_3d_calc

ROOT = Path(__file__).resolve().parents[2]
AXLES, WHEEL, TRACK = (-1.32, 1.30), .325, .79


def spline(points):
    """Courbe monotone par morceaux (Fritsch-Carlson) : douce et sans dépassement."""
    xs, ys = zip(*points); n = len(xs)
    d = [(ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i]) for i in range(n - 1)]
    m = [d[0]] + [0 if d[i - 1] * d[i] <= 0 else 2 * d[i - 1] * d[i] / (d[i - 1] + d[i]) for i in range(1, n - 1)] + [d[-1]]
    def at(x):
        x = min(max(x, xs[0]), xs[-1]); i = min(n - 2, max(k for k in range(n) if xs[k] <= x))
        h = xs[i + 1] - xs[i]; t = (x - xs[i]) / h
        return (2*t**3 - 3*t*t + 1) * ys[i] + (t**3 - 2*t*t + t) * h * m[i] + (3*t*t - 2*t**3) * ys[i + 1] + (t**3 - t*t) * h * m[i + 1]
    return at


def make(name, verts, faces, smooth=True):
    data = bpy.data.meshes.new(name); data.from_pydata([tuple(v) for v in verts], [], faces)
    b = bmesh.new(); b.from_mesh(data); bmesh.ops.remove_doubles(b, verts=b.verts, dist=1e-5); bmesh.ops.recalc_face_normals(b, faces=b.faces); b.to_mesh(data); b.free()
    if smooth: data.shade_smooth()
    item = bpy.data.objects.new(name, data); bpy.context.scene.collection.objects.link(item)
    return item


def modify(item, kind, **values):
    m = item.modifiers.new(kind, kind)
    for key, value in values.items(): setattr(m, key, value)
    return m


def evaluated(item):
    bpy.context.view_layer.update()
    return item.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh()


def rings(name, rows):
    """Peau formée d'anneaux horizontaux, fermée en bas par une face et en haut par un point."""
    n = len(rows[0]); verts = [p for row in rows for p in row]
    faces = [(a * n + i, a * n + (i + 1) % n, (a + 1) * n + (i + 1) % n, (a + 1) * n + i) for a in range(len(rows) - 1) for i in range(n)]
    return make(name, verts, faces + [tuple(range(n))])


AROUND = 88
def outline(width, front, rear, power_front, power_rear):
    """Rectangle arrondi vu de dessus ; les points se resserrent dans les angles."""
    points = []
    for i in range(AROUND):
        a = 2 * math.pi * (i + .5) / AROUND; c, s = math.cos(a), math.sin(a)
        p = power_front if s < 0 else power_rear; mid = .1
        points.append((math.copysign(abs(c) ** (2 / p), c) * width, mid + math.copysign(abs(s) ** (2 / p), s) * ((mid - front) if s < 0 else (rear - mid))))
    return points


# Carrosserie basse : largeur et longueur selon la hauteur, puis capot bombé.
shoulder = spline([(-2.14, .69), (-1.95, .745), (-1.5, .835), (-.95, .915), (0, .945), (1.2, .965), (1.9, .955), (2.14, .93)])
under = spline([(-2.14, .235), (-1.75, .19), (1.75, .2), (2.14, .27)])
side = spline([(0, .835), (.08, .872), (.3, .893), (.52, .884), (.74, .9), (.86, .896), (1, .868)])
nose = spline([(0, -2.05), (.1, -2.11), (.35, -2.15), (.6, -2.135), (.85, -2.085), (1, -2.02)])
tail = spline([(0, 2.03), (.12, 2.09), (.35, 2.14), (.62, 2.125), (.85, 2.085), (1, 2.05)])
def body_rows():
    rows = []
    for t in (0, .03, .08, .16, .25, .35, .45, .55, .64, .7, .74, .78, .84, .9, .95, .985, 1):
        rows.append([(x, under(z) + (shoulder(z) - under(z)) * t, z) for x, z in outline(side(t), nose(t), tail(t), 4.6, 5.2)])
    edge = outline(side(1), nose(1), tail(1), 4.6, 5.2)
    for s, up in ((.985, .010), (.965, .0165), (.93, .023), (.87, .031), (.78, .040), (.65, .049), (.5, .056), (.33, .061), (.16, .064), (.0, .065)):
        rows.append([(x * s, shoulder(.1 + (z - .1) * s) + up, .1 + (z - .1) * s) for x, z in edge])
    return rows


# Habitacle : pare-brise et lunette inclinés, toit bombé qui descend vers l'arrière.
half = spline([(0, .815), (.25, .785), (.6, .715), (.88, .645), (1, .600)])
screen = spline([(0, -1.05), (.3, -.79), (.6, -.50), (.85, -.235), (.95, -.1), (1, .0)])
hatch = spline([(0, 1.995), (.2, 1.94), (.45, 1.82), (.7, 1.685), (.88, 1.57), (1, 1.45)])
fall = spline([(-1.1, 1), (.3, 1), (1, .975), (1.6, .90), (2, .9)])
def cabin_rows():
    low, high = .885, 1.425; rows = []
    for t in (0, .08, .18, .3, .42, .54, .66, .76, .84, .9, .95, .98, 1):
        rows.append([(x, low + (high - low) * t * (1 - (1 - fall(z)) * t), z) for x, z in outline(half(t), screen(t), hatch(t), 4.2, 5.5)])
    edge = outline(half(1), screen(1), hatch(1), 4.2, 5.5)
    for s, up in ((.97, .013), (.93, .024), (.86, .035), (.75, .046), (.6, .056), (.42, .063), (.2, .068), (.0, .069)):
        rows.append([(x * s, low + (high - low) * fall(.72 + (z - .72) * s) + up, .72 + (z - .72) * s) for x, z in edge])
    return rows


class Hull:
    """Peau de référence sur laquelle on projette vitres, joints, phares et baguettes."""
    def __init__(self, item):
        mesh = evaluated(item); self.verts = [v.co.copy() for v in mesh.vertices]; self.normals = [v.normal.copy() for v in mesh.vertices]
        self.faces = [tuple(p.vertices) for p in mesh.polygons]; self.tree = BVHTree.FromPolygons(self.verts, self.faces)
    def normal(self, point):
        at, _, face, _ = self.tree.find_nearest(point); return self.blend(at, face)
    def hit(self, origin, direction):
        at, _, face, _ = self.tree.ray_cast(origin, direction)
        return None if at is None else (at, self.blend(at, face))
    def blend(self, at, face):
        ids = self.faces[face]; weights = poly_3d_calc([self.verts[i] for i in ids], at)
        return sum((self.normals[i] * w for i, w in zip(ids, weights)), Vector()).normalized()


def rounded(points, radius, steps=4):
    out, n = [], len(points)
    for i in range(n):
        p = Vector(points[i]); a = Vector(points[i - 1]) - p; b = Vector(points[(i + 1) % n]) - p
        r = min(radius, a.length * .45, b.length * .45); a, b = p + a.normalized() * r, p + b.normalized() * r
        out += [tuple(a.lerp(p, t / steps).lerp(p.lerp(b, t / steps), t / steps)) for t in range(steps + 1)]
    return out


class Car:
    def __init__(self): self.groups = {}
    def put(self, material, verts, normals, tris):
        v, n, t = self.groups.setdefault(material, ([], [], [])); base = len(v)
        v += [Vector(p) for p in verts]; n += [Vector(q) for q in normals]; t += [tuple(base + i for i in tri) for tri in tris]

    def item(self, material, item, matrix=None, skin=None):
        mesh = evaluated(item); mesh.calc_loop_triangles(); matrix = matrix or Matrix(); turn = matrix.to_3x3().inverted().transposed(); flip = matrix.determinant() < 0
        seen, verts, normals, tris, inside = {}, [], [], [], []
        for tri in mesh.loop_triangles:
            ids = []
            if skin and skin.normal(tri.center).dot(tri.normal) < .6: inside.append([matrix @ mesh.vertices[v].co for v in tri.vertices]); continue
            for loop in tri.loops:
                v = mesh.loops[loop].vertex_index; q = mesh.corner_normals[loop].vector
                if skin:  # après la découpe des roues, on garde le galbe de la peau entière
                    smooth = skin.normal(mesh.vertices[v].co); q = smooth if smooth.dot(tri.normal) > .6 else q
                key = (v, *(round(c, 2) for c in q))
                if key not in seen: seen[key] = len(verts); verts.append(matrix @ mesh.vertices[v].co); normals.append((turn @ q).normalized())
                ids.append(seen[key])
            tris.append(ids[::-1] if flip else ids)
        self.put(material, verts, normals, tris)
        for a, b, c in inside: self.put("trim", (a, b, c), [(b - a).cross(c - a).normalized()] * 3, [(0, 1, 2)])  # passages de roue

    def project(self, material, hull, frame, flat, tris, lift):
        origin, right, up, way = frame; found = [hull.hit(origin + right * a + up * b, way) for a, b in flat]
        keep = [t for t in tris if all(found[i] for i in t)]; used = sorted({i for t in keep for i in t}); new = {i: k for k, i in enumerate(used)}
        verts = [found[i][0] + found[i][1] * lift for i in used]; normals = [found[i][1] for i in used]; out = []
        for t in keep:
            a, b, c = (verts[new[i]] for i in t); s = tuple(new[i] for i in t)
            out.append(s if (b - a).cross(c - a).dot(normals[s[0]]) > 0 else s[::-1])
        self.put(material, verts, normals, out)

    def patch(self, material, hull, frame, points, lift=.003, step=.07):
        n = len(points); xs, ys = zip(*points); edge = []
        for i in range(n):
            a, b = Vector(points[i]), Vector(points[(i + 1) % n]); k = max(1, math.ceil((b - a).length / step)); edge += [a.lerp(b, j / k) for j in range(k)]
        m = len(edge); inner = []
        for i in range(1, math.ceil((max(xs) - min(xs)) / step)):
            for j in range(1, math.ceil((max(ys) - min(ys)) / step)):
                p = Vector((min(xs) + i * step, min(ys) + j * step)); inside = False
                for k in range(m):
                    a, b = edge[k], edge[(k + 1) % m]
                    if (a.y > p.y) != (b.y > p.y) and p.x < (b.x - a.x) * (p.y - a.y) / (b.y - a.y) + a.x: inside = not inside
                if inside and min((p - q).length for q in edge) > step * .45: inner.append(p)
        v, _, f, *_ = delaunay_2d_cdt(edge + inner, [(i, (i + 1) % m) for i in range(m)], [], 1, 1e-6)
        self.project(material, hull, frame, [tuple(p) for p in v], [tuple(t) for t in f], lift)

    def ribbon(self, material, hull, frame, points, width, lift=.002, step=.05, closed=False):
        path = []
        for a, b in zip(points, points[1:] + (points[:1] if closed else [])):
            a, b = Vector(a), Vector(b); k = max(1, math.ceil((b - a).length / step)); path += [a.lerp(b, j / k) for j in range(k)]
        if not closed: path.append(Vector(points[-1]))
        n, flat = len(path), []
        for i, p in enumerate(path):
            d = (path[(i + 1) % n] if closed or i < n - 1 else p) - (path[i - 1] if closed or i else p); d.normalize(); q = Vector((-d.y, d.x)) * width / 2
            flat += [tuple(p + q), tuple(p - q)]
        tris = []
        for i in range(n if closed else n - 1):
            a, b, c, e = 2 * i, 2 * i + 1, 2 * ((i + 1) % n), 2 * ((i + 1) % n) + 1; tris += [(a, b, c), (b, e, c)]
        self.project(material, hull, frame, flat, tris, lift)


def block(w, h, d, bevel, segments=2, smooth=True):
    v = [(i * w / 2, j * h / 2, k * d / 2) for i in (-1, 1) for j in (-1, 1) for k in (-1, 1)]
    item = make("bloc", v, [(0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)], smooth)
    modify(item, "BEVEL", width=bevel, segments=segments, harden_normals=True); return item


def lathe(profile, sides, angle=35):
    """Révolution autour de x ; profile : [(x, rayon)]."""
    v = [(x, r * math.cos(2 * math.pi * i / sides), r * math.sin(2 * math.pi * i / sides)) for x, r in profile for i in range(sides)]
    item = make("tour", v, [(a * sides + i, a * sides + (i + 1) % sides, (a + 1) * sides + (i + 1) % sides, (a + 1) * sides + i) for a in range(len(profile) - 1) for i in range(sides)])
    modify(item, "EDGE_SPLIT", split_angle=math.radians(angle)); return item


def wheel(car):
    R = WHEEL
    tyre = lathe([(-.09, .2), (-.1, .235), (-.1, .285), (-.085, .312), (-.06, R), (.06, R), (.085, .312), (.1, .285), (.103, .25), (.096, .222)], 40, 70)
    rim = lathe([(.096, .224), (.104, .222), (.102, .208), (.07, .2), (-.02, .195)], 40, 30)
    well = lathe([(-.02, .2), (-.02, .0)], 24); disc = lathe([(.0, .15), (.012, .15), (.012, .05)], 28)
    hub = lathe([(.05, .05), (.083, .042), (.088, .03), (.088, .0)], 18)
    spoke = make("rayon", [(x, y, z) for y, w, x0, x1 in ((.03, .030, .05, .085), (.12, .021, .055, .088), (.212, .030, .065, .099)) for x, z in ((x0, -w), (x1, -w * .72), (x1, w * .72), (x0, w))],
        [(a + i, a + (i + 1) % 4, a + 4 + (i + 1) % 4, a + 4 + i) for a in (0, 4) for i in range(4)] + [(0, 1, 2, 3), (8, 9, 10, 11)], False)
    modify(spoke, "BEVEL", width=.004, segments=1)
    for material, item in (("tyre", tyre), ("rim", rim), ("trim", well), ("disc", disc), ("rim", hub)): car.item(material, item)
    for i in range(5): car.item("rim", spoke, Matrix.Rotation(2 * math.pi * i / 5, 4, "X"))


def build(electric):
    car = Car(); body = rings("Carrosserie", body_rows()); cabin = rings("Habitacle", cabin_rows()); hull, top = Hull(body), Hull(cabin)
    cutter = [lathe([(.45, .0), (.45, .372), (1.2, .372), (1.2, .0)], 48) for _ in range(4)]
    for item, (s, z) in zip(cutter, [(s, z) for s in (-1, 1) for z in AXLES]):
        item.modifiers.clear(); item.matrix_world = Matrix.Translation((0, WHEEL + .01, z)) @ Matrix.Diagonal((s, 1, 1, 1)); item.hide_render = True
        modify(body, "BOOLEAN", object=item, operation="DIFFERENCE", solver="EXACT")
    modify(body, "EDGE_SPLIT", split_angle=math.radians(50))
    car.item("paint", body, skin=hull); car.item("paint", cabin)
    Y, Z = Vector((0, 1, 0)), Vector((0, 0, 1)); X = Vector((1, 0, 0))
    front, back, above = (Vector((0, 0, -4)), X, Y, Z), (Vector((0, 0, 4)), X, Y, -Z), (Vector((0, 3, 0)), X, Z, -Y)
    floor = block(1.4, .1, 3.7, .03)
    car.item("trim", floor, Matrix.Translation((0, .25, 0)))
    for s in (-1, 1):
        flank = (Vector((s * 3, 0, 0)), Z, Y, Vector((-s, 0, 0)))          # coordonnées (z, hauteur)
        corner = lambda fore: (Vector((s * 2.2, 0, fore * 4)), X, Y, Vector((-s * .36, 0, -fore)).normalized())
        for z in AXLES:
            arc = [(z + .387 * math.cos(a), WHEEL + .01 + .387 * math.sin(a)) for a in (math.radians(-17 + 214 * i / 28) for i in range(29))]
            car.ribbon("trim", hull, flank, arc, .042, .006)
        car.ribbon("trim", hull, flank, [(AXLES[0] + .39, .255), (AXLES[1] - .39, .262)], .1, .006)
        # Vitrage latéral : encadrement noir, puis trois vitres.
        belt = lambda z: .955 + .018 * (z + .8)
        roofline = spline([(-.9, 1.0), (-.62, 1.155), (-.3, 1.292), (0, 1.352), (.4, 1.372), (.9, 1.352), (1.25, 1.306), (1.5, 1.235), (1.66, 1.12)])
        glass = lambda a, b, m, foot=0: [(a + foot, belt(a) + m), (b, belt(b) + m)] + [(b - (b - a) * i / 10, roofline(b - (b - a) * i / 10) - m) for i in range(11)]
        frame = [(-.69, belt(-.69))] + [(z, belt(z)) for z in (0, .8, 1.5, 1.62)] + [(1.66 - (1.66 + .68) * i / 22, roofline(1.66 - (1.66 + .68) * i / 22)) for i in range(23)]
        car.patch("trim", top, flank, frame, .004, .04)
        for a, b in ((-.64, .36), (.44, 1.14), (1.19, 1.6)): car.patch("glass", top, flank, rounded(glass(a, b, .018), .025, 3), .007, .05)
        car.ribbon("chrome", top, flank, [(z, belt(z) - .004) for z in (-.86, -.3, .3, .9, 1.62)], .012, .008)
        # Portes, trappe, poignées, rétroviseur.
        door = lambda *p: car.ribbon("gap", hull, flank, list(p), .008, .0015, .04)
        door((-.80, .93), (-.84, .78), (-.83, .5), (-.76, .33)); door((.40, .95), (.41, .6), (.40, .33)); door((-.76, .33), (.88, .33))
        door((1.17, .965), (1.15, .82), (1.0, .68), (.9, .52), (.88, .33))
        flap = rounded([(1.42, .79), (1.58, .79), (1.58, .9), (1.42, .9)], .03)
        car.ribbon("gap", hull, flank, flap, .006, .0015, .04, True)
        for z in (.18, .98):
            p, _ = hull.hit(Vector((s * 3, .845, z)), Vector((-s, 0, 0))); grip = block(.02, .024, .19, .008); car.item("paint", grip, Matrix.Translation(p + X * s * .014))
            car.patch("gap", hull, flank, rounded([(z - .08, .825), (z + .08, .825), (z + .08, .865), (z - .08, .865)], .018), .001)
        shell = block(.2, .135, .11, .05, 3); car.item("paint", shell, Matrix.Translation((s * .945, 1.03, -.66)) @ Matrix.Rotation(s * .18, 4, "Y"))
        foot = block(.12, .03, .06, .01, 1); car.item("trim", foot, Matrix.Translation((s * .84, .965, -.66)))
        # Phares : optique sombre, projecteurs et feu de jour. Feux arrière.
        lens = [(.50, .60), (.80, .625), (.98, .69), (.99, .735), (.78, .715), (.52, .665)]
        if electric: lens = [(.46, .635), (.80, .65), (1.0, .70), (1.0, .735), (.78, .712), (.46, .675)]
        put = lambda material, points, lift, fore=-1, step=.05: car.patch(material, hull, corner(fore), [(s * a, b) for a, b in points], lift, step)
        # Le repère d'angle part de x = 2,2 : l'abscisse donnée est celle visée sur la carrosserie.
        aim = lambda points, fore=-1: [(a - 2.2 + .36 * (4 - 2.05), b) for a, b in points]
        put("lens", aim(rounded(lens, .02)), .003)
        car.ribbon("light", hull, corner(-1), [(s * (a - 2.2 + .36 * 1.95), b - .012) for a, b in ((.53, lens[5][1]), (.78, lens[4][1]), (.96, lens[3][1]))], .013, .005, .03)
        for a, r in ((.62, .024), (.73, .024)):
            y = .637 if not electric else .66; car.patch("light", hull, corner(-1), [(s * (a - 2.2 + .36 * 1.95) + r * math.cos(k * math.pi / 8), y + (a - .6) * .1 + r * (.62 if electric else .9) * math.sin(k * math.pi / 8)) for k in range(16)], .005)
        rear = [(.44, .80), (.72, .775), (.97, .80), (1.0, .865), (.74, .875), (.44, .855)]
        put("lens", aim(rounded(rear, .02)), .003, 1); put("lamp", aim(rounded([(.46, .815), (.72, .795), (.96, .815), (.97, .85), (.74, .86), (.46, .842)], .015)), .005, 1)
        car.patch("trim", hull, front, rounded([(s * .58, .30), (s * .76, .33), (s * .74, .47), (s * .64, .45)], .03), .006, .03)
        car.ribbon("gap", hull, above, [(s * .735, -.9), (s * .725, -1.4), (s * .69, -1.8), (s * .60, -1.985)], .008, .0015)
        car.ribbon("gap", top, back, [(s * .66, 1.0), (s * .6, 1.2), (s * .55, 1.36)], .008, .0015)
        car.ribbon("gap", hull, back, [(s * .70, .93), (s * .71, .7), (s * .69, .52)], .008, .0015)
        car.ribbon("trim", top, above, [(s * .565, -.02), (s * .575, .7), (s * .55, 1.38)], .022, .003)
    # Pare-brise, lunette, calandre, plaques.
    for way, points, size in ((front, [(-.715, .945), (.715, .945), (.57, 1.357), (-.57, 1.357)], .05), (back, [(-.615, 1.045), (.615, 1.045), (.52, 1.337), (-.52, 1.337)], .06)):
        car.patch("glass", top, way, rounded(points, size), .004, .045); car.ribbon("trim", top, way, rounded(points, size), .034, .006, .03, True)
    for s in (-1, 1): car.ribbon("gap", top, front, [(s * .05, .962), (s * .3, .985), (s * .62, .972)], .012, .006)  # essuie-glaces
    y0, y1 = (top.hit(Vector((0, 3, z)), Vector((0, -1, 0)))[0].y for z in (1.3, 1.44)); slope = math.atan2(y0 - y1, .14)
    spoiler = block(1.0, .035, .26, .016, 3); car.item("paint", spoiler, Matrix.Translation((0, y1 - .022, 1.47)) @ Matrix.Rotation(slope, 4, "X"))
    car.ribbon("gap", hull, above, [(-.60, -1.985), (0, -2.005), (.60, -1.985)], .008, .0015)
    car.ribbon("gap", hull, back, [(-.69, .52), (0, .51), (.69, .52)], .008, .0015)
    car.patch("trim", hull, front, rounded([(-.5, .29), (.5, .29), (.56, .43), (-.56, .43)], .03), .006, .045)
    for y in (.325, .36, .395): car.ribbon("disc", hull, front, [(-.48, y), (.48, y)], .006, .009, .06)
    if electric:
        car.ribbon("light", hull, front, [(-.46, .663), (0, .668), (.46, .663)], .010, .003); car.ribbon("lamp", hull, back, [(-.44, .828), (.44, .828)], .026, .004)
    else:
        car.patch("trim", hull, front, rounded([(-.44, .575), (.44, .575), (.47, .66), (-.47, .66)], .03), .003)
        for y in (.598, .618, .638): car.ribbon("chrome", hull, front, [(-.44, y), (.44, y)], .005, .006, .1)
        pipe = lathe([(0, .0), (.005, .026), (.07, .03), (.07, .035), (0, .035)], 16)
        for x in (.47, .57): car.item("chrome", pipe, Matrix.Translation((x, .275, 2.075)) @ Matrix.Rotation(-math.pi / 2, 4, "Y"))
    for z, y in ((front, .62 if not electric else .60), (back, .895)):
        car.patch("chrome", hull, z, [(.045 * math.cos(k * math.pi / 10), y + .034 * math.sin(k * math.pi / 10)) for k in range(20)], .009)
    car.patch("plate", hull, front, rounded([(-.26, .455), (.26, .455), (.26, .56), (-.26, .56)], .012), .012); car.patch("plate", hull, back, rounded([(-.26, .62), (.26, .62), (.26, .73), (-.26, .73)], .012), .008)
    car.patch("trim", hull, back, rounded([(-.68, .28), (.68, .28), (.62, .41), (-.62, .41)], .04), .006, .045)
    for s in (-1, 1): car.patch("lamp", hull, back, rounded([(s * .5, .45), (s * .68, .46), (s * .68, .485), (s * .5, .475)], .01), .004)
    return car


def shades(car, ground=0):
    """Ombre de contact : part du ciel visible depuis chaque sommet, sol compris."""
    verts, tris = [], []
    for v, _, t in car.groups.values(): base = len(verts); verts += v; tris += [tuple(base + i for i in k) for k in t]
    base = len(verts); verts += [Vector(p) for p in ((-9, ground, -9), (9, ground, -9), (9, ground, 9), (-9, ground, 9))]; tris += [(base, base + 1, base + 2), (base, base + 2, base + 3)]
    tree = BVHTree.FromPolygons(verts, tris); golden = math.pi * (3 - math.sqrt(5)); rays = 48
    def at(p, n):
        u = n.orthogonal().normalized(); w = n.cross(u); free = 0
        for i in range(rays):
            r = math.sqrt((i + .5) / rays); a = i * golden; d = u * (r * math.cos(a)) + w * (r * math.sin(a)) + n * math.sqrt(1 - r * r); free += tree.ray_cast(p + n * .012, d, .7)[0] is None
        return free / rays
    return {k: [at(p, n) for p, n in zip(v, q)] for k, (v, q, _) in car.groups.items()}


def main():
    blob, models, cars = bytearray(), {"common": [], "wheel": []}, {}
    for name in ("conventional", "electric"):
        bpy.ops.wm.read_factory_settings(use_empty=True); car = build(name == "electric"); shade = shades(car)
        cars[name] = {k: (v, n, t, shade[k]) for k, (v, n, t) in car.groups.items()}; models[name] = []
        print(name, sum(len(g[0]) for g in cars[name].values()), "sommets", sum(len(g[2]) for g in cars[name].values()), "triangles")
        if len(sys.argv) > 1: bpy.ops.wm.save_as_mainfile(filepath=str(Path(sys.argv[1]).with_suffix("")) + f"-{name}.blend")
    def pack(v, n, t, shade):
        out = b"".join(struct.pack("<3h", *(round(c * 10000) for c in p)) for p in v) + b"".join(struct.pack("<3H", *tri) for tri in t)
        return out + b"".join(struct.pack("<3b", *(round(c * 127) for c in q)) for q in n) + bytes(round(255 * s) for s in shade)
    def store(model, material, group):
        while len(blob) % 2: blob.append(0)
        models[model].append([material, len(blob), len(group[0]), len(group[2]) * 3]); blob.extend(pack(*group))
    same = lambda a, b: len(a[0]) == len(b[0]) and a[2] == b[2] and all((p - q).length < 1e-5 for p, q in zip(a[0], b[0]))
    for material, group in cars["conventional"].items():
        other = cars["electric"].get(material)
        if other and same(group, other): store("common", material, group); cars["electric"].pop(material)
        else: store("conventional", material, group)
    for material, group in cars["electric"].items(): store("electric", material, group)
    # Une seule roue, centrée sur son axe : la vue 3D la pose quatre fois.
    one = Car(); wheel(one); shade = shades(one, -WHEEL)
    for material, (v, n, t) in one.groups.items(): store("wheel", material, (v, n, t, shade[material]))
    (ROOT / "src" / "car3d.js").write_text("// Généré par scripts/blender/car.py avec Blender. Ne pas modifier à la main.\n"
        f"var ECASmokeCar = {{\nmodels: {json.dumps(models, separators=(',', ':'))},\nwheels: {json.dumps([[s * TRACK, WHEEL, z] for s in (-1, 1) for z in AXLES])},\ndata: \"{base64.b64encode(blob).decode()}\"\n}};\n", encoding="utf-8")
    print(len(blob), "octets", [(k, m[0], m[2]) for k in models for m in models[k]])


main()
