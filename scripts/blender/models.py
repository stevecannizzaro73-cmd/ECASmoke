"""Modèles Blender des bâtiments d'ECASmoke.

    pip install bpy==5.3.1        (Python 3.13)
    python scripts/blender/models.py scripts/blender/scenario-02.json SORTIE.blend

Modélise le mobilier (tailles de meubles.json, relevées dans tous les scénarios), les ouvrants et les escaliers,
puis écrit src/models3d.js et un .blend avec cette bibliothèque et le bâtiment du scénario donné.
Un modèle sert aussi aux tailles voisines (écart de moins de 15 %) : la vue 3D l'ajuste aux cotes du plan.
Repère des modèles : celui de la vue 3D, x à droite, y en haut, z vers le bas du plan, mètres.
"""
import base64, json, math, random, struct, sys
from pathlib import Path
import bpy, bmesh  # bpy en premier : il rend bmesh disponible
from mathutils import Matrix, Vector
from mathutils.bvhtree import BVHTree

ROOT = Path(__file__).resolve().parents[2]
COLOURS = {  # couleur, rugosité ; reprises telles quelles par la vue 3D
    "fabric": ("#a9b0b5", 1), "cushion": ("#c9805a", 1), "pale": ("#dedad2", 1), "linen": ("#f7f6f3", 1), "duvet": ("#8ea3b4", 1),
    "oak": ("#c69c6d", .6), "walnut": ("#8a6244", .6), "cellar": ("#8a5a36", .7), "lacquer": ("#f1f0ec", .45), "stone": ("#5d6166", .35), "black": ("#1d2024", .25),
    "steel": ("#a9b0b7", .35), "ceramic": ("#ffffff", .18), "leaf": ("#5f8a4e", .8), "leafDark": ("#476f3d", .8), "pot": ("#d9d3c8", .8), "soil": ("#4c3d31", 1),
    "rug": ("#d9d2c5", 1), "rugEdge": ("#b3a995", 1), "shade": ("#fbf3e2", .9), "concrete": ("#c9ccd0", .9), "nosing": ("#8b9197", .8),
    "screen": ("#14171b", .12), "state": ("#da1b28", .5), "glass": ("#a9cfe6", .1),
}
app = lambda v: Vector((v[0], -v[2], v[1]))      # vue 3D -> Blender
back = lambda v: (v[0], v[2], -v[1])             # Blender -> vue 3D


class Model:
    """Pièces nommées par matière ; chaque pièce est un objet Blender avec ses modificateurs."""
    def __init__(self, name):
        self.name, self.parts = name, []
        self.collection = bpy.data.collections.new(name); bpy.data.collections["Bibliothèque"].children.link(self.collection)

    def mesh(self, material, verts, faces, bevel=0, seg=1, smooth=True, subdiv=0):
        data = bpy.data.meshes.new(self.name); data.from_pydata([app(v) for v in verts], [], faces)
        solid = bmesh.new(); solid.from_mesh(data); bmesh.ops.recalc_face_normals(solid, faces=solid.faces); solid.to_mesh(data); solid.free()
        if smooth: data.shade_smooth()
        data.materials.append(bpy.data.materials[material])
        item = bpy.data.objects.new(f"{self.name} {material}", data); self.collection.objects.link(item)
        if bevel:
            m = item.modifiers.new("Chanfrein", "BEVEL"); m.width = bevel; m.segments = seg; m.limit_method = "ANGLE"; m.harden_normals = True
        if subdiv:
            m = item.modifiers.new("Arrondi", "SUBSURF"); m.levels = m.render_levels = subdiv
        self.parts.append((material, item)); return item

    def box(self, material, x, z, y, w, d, h, r=.006, seg=1, turn=None):
        """Coin bas (x, y, z), largeur w, profondeur d, hauteur h. turn : rotation autour du centre."""
        v = [(x + i * w, y + j * h, z + k * d) for i in (0, 1) for j in (0, 1) for k in (0, 1)]
        if turn:
            c = Vector((x + w / 2, y + h / 2, z + d / 2)); v = [tuple(turn @ (Vector(p) - c) + c) for p in v]
        r = min(r, w / 2.1, d / 2.1, h / 2.1)
        return self.mesh(material, v, [(0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)], r, seg)

    def soft(self, material, x, z, y, w, d, h, r=.05, turn=None): return self.box(material, x, z, y, w, d, h, r, 3, turn)

    def lathe(self, material, profile, x=0, z=0, sides=16, closed=True):
        """Solide de révolution ; profile : [(rayon, hauteur), ...] de bas en haut."""
        v = [(x + r * math.cos(2 * math.pi * i / sides), y, z + r * math.sin(2 * math.pi * i / sides)) for r, y in profile for i in range(sides)]
        f = [(a * sides + i, (a + 1) * sides + i, (a + 1) * sides + (i + 1) % sides, a * sides + (i + 1) % sides) for a in range(len(profile) - 1) for i in range(sides)]
        if closed: f += [tuple(range(sides)), tuple(reversed(range((len(profile) - 1) * sides, len(profile) * sides)))]
        item = self.mesh(material, v, f)
        m = item.modifiers.new("Arêtes", "EDGE_SPLIT"); m.split_angle = math.radians(40)
        return item

    def rod(self, material, a, b, r, sides=8):
        A, B = Vector(a), Vector(b); d = (B - A).normalized(); u = d.orthogonal().normalized(); w = d.cross(u)
        ring = [(u * math.cos(2 * math.pi * i / sides) + w * math.sin(2 * math.pi * i / sides)) * r for i in range(sides)]
        v = [tuple(p + o) for p in (A, B) for o in ring]
        item = self.mesh(material, v, [(i, (i + 1) % sides, sides + (i + 1) % sides, sides + i) for i in range(sides)] + [tuple(reversed(range(sides))), tuple(range(sides, 2 * sides))])
        m = item.modifiers.new("Arêtes", "EDGE_SPLIT"); m.split_angle = math.radians(60)
        return item

    def ellipsoid(self, material, c, r, sides=16, rings=8, low=-1):
        prof = [(max(.02, math.cos(a)) , math.sin(a)) for a in [(-math.pi / 2 if low < 0 else 0) + (math.pi if low < 0 else math.pi / 2) * i / rings for i in range(rings + 1)]]
        v = [(c[0] + r[0] * p * math.cos(2 * math.pi * i / sides), c[1] + r[1] * y, c[2] + r[2] * p * math.sin(2 * math.pi * i / sides)) for p, y in prof for i in range(sides)]
        f = [(a * sides + i, (a + 1) * sides + i, (a + 1) * sides + (i + 1) % sides, a * sides + (i + 1) % sides) for a in range(rings) for i in range(sides)]
        return self.mesh(material, v, f + [tuple(range(sides)), tuple(reversed(range(rings * sides, (rings + 1) * sides)))])


def legs(m, w, d, h, material="oak", inset=.05, r=.02, top=None):
    for sx in (-1, 1):
        for sz in (-1, 1):
            a = (sx * (w / 2 - inset), h, sz * (d / 2 - inset)); m.rod(material, (a[0] + sx * .012, 0, a[2] + sz * .012), a, r)


def furniture(m, kind, w, d, plant=False):
    X, Z = -w / 2, -d / 2
    if kind == "rug":
        m.box("rugEdge", X, Z, 0, w, d, .010, .003); m.box("rug", X + .07, Z + .07, .004, w - .14, d - .14, .010, .003)
    elif kind == "bed":
        m.soft("walnut", X, Z, .0, w, .07, 1.0, .02); m.box("walnut", X + .02, Z + .06, .10, w - .04, d - .08, .18, .012)
        for sx in (X + .08, -X - .14): m.box("black", sx, -Z - .2, 0, .06, .06, .1)
        m.soft("linen", X + .05, Z + .08, .27, w - .10, d - .13, .22, .05)
        m.soft("duvet", X + .005, Z + d * .36, .30, w - .01, d * .64 - .01, .235, .06); m.soft("linen", X + .003, Z + d * .33, .33, w - .006, .22, .22, .05)
        for x in (X + .09, .03): m.soft("linen", x, Z + .12, .47, w / 2 - .12, .40, .13, .06, Matrix.Rotation(-.22, 3, "X"))
        m.soft("cushion", -.22, Z + .42, .50, .44, .13, .28, .06, Matrix.Rotation(-.5, 3, "X"))
    elif kind in ("sectional", "sofa"):
        D = min(d, .85); n = 3 if w > 2 else 2; arm = .15
        m.soft("fabric", X, Z, .10, w, D, .20, .03)
        for sx in (X, -X - arm): m.soft("fabric", sx, Z, .10, arm, D, .48, .05)
        m.soft("fabric", X + .02, Z, .12, w - .04, .17, .66, .06)
        cw = (w - 2 * arm) / n
        for i in range(n):
            deep = d - .17 if kind == "sectional" and i == 0 else D - .16
            m.soft("fabric", X + arm + i * cw + .004, Z + .16, .28, cw - .008, deep, .17, .045)
            m.soft("fabric", X + arm + i * cw + .006, Z + .13, .42, cw - .012, .17, .38, .06, Matrix.Rotation(-.14, 3, "X"))
        if kind == "sectional": m.soft("fabric", X + arm, Z + .2, .10, cw, d - .2, .19, .03)
        m.soft("cushion", X + arm + .04, Z + .27, .46, .40, .12, .36, .055, Matrix.Rotation(-.35, 3, "X"))
        m.soft("pale", -X - arm - .44, Z + .27, .46, .40, .12, .36, .055, Matrix.Rotation(-.35, 3, "X"))
        for x in (X + .1, -X - .1):
            for z in (Z + .1, Z + D - .1): m.rod("black", (x, 0, z), (x, .11, z), .018)
    elif kind == "armchair":
        legs(m, w, d, .14, "walnut", .09); m.soft("pale", X, Z, .12, w, d, .18, .05)
        for sx in (X, -X - .12): m.soft("pale", sx, Z, .14, .12, d, .44, .05)
        m.soft("pale", X + .01, Z, .14, w - .02, .17, .68, .07); m.soft("pale", X + .125, Z + .15, .28, w - .25, d - .16, .17, .055)
        m.soft("cushion", -.19, Z + .2, .44, .38, .11, .32, .05, Matrix.Rotation(-.3, 3, "X"))
    elif kind == "counter":
        fridge, top = .53, .90; run = w - fridge; n = 5; cw = run / n
        m.box("black", X + .01, Z, 0, run - .01, d - .05, .10, .002); m.box("lacquer", X, Z, .10, run, d - .02, .76, .003)
        m.box("stone", X, Z, .86, run, d + .01, .04, .006); m.box("lacquer", X, Z, .90, run, .012, .45, .002)
        for i in range(n):
            m.box("lacquer", X + i * cw + .004, -Z - .022, .11, cw - .008, .02, .735, .004)
            m.box("steel", X + i * cw + .06, -Z - .002, .775, cw - .12, .014, .014, .004)
        for i in (0, 1, 3, 4): m.box("lacquer", X + i * cw + .003, Z, 1.42, cw - .006, .32, .62, .006)
        m.box("steel", X + 2 * cw + .01, Z, 1.50, cw - .02, .34, .06, .006); m.box("steel", X + 2 * cw + cw / 2 - .12, Z, 1.55, .24, .24, .49, .006)
        sx = X + .16; m.box("steel", sx, -.19, .892, .48, .36, .012, .004); m.box("black", sx + .03, -.16, .896, .42, .30, .010, .004)
        m.rod("steel", (sx + .24, .90, Z + .05), (sx + .24, 1.18, Z + .05), .012); m.rod("steel", (sx + .24, 1.17, Z + .05), (sx + .24, 1.17, Z + .22), .010)
        hx = X + 2 * cw + cw / 2 - .28; m.box("screen", hx, -.20, .895, .56, .38, .010, .003)
        for x, z, r in ((.15, -.09, .085), (.41, -.09, .07), (.15, .09, .07), (.41, .09, .085)): m.lathe("steel", [(r, .9052), (r, .9062)], hx + x, z, 20); m.lathe("screen", [(r - .007, .9058), (r - .007, .9070)], hx + x, z, 20)
        m.box("lacquer", -X - fridge + .004, Z, .02, fridge - .004, d - .03, 1.83, .008)
        for y, h in ((.06, 1.10), (1.18, .65)): m.box("lacquer", -X - fridge + .008, -Z - .032, y, fridge - .012, .03, h, .008); m.box("steel", -X - fridge + .035, -Z - .002, y + h * (.55 if y < 1 else .08), .016, .02, .34, .005)
    elif kind == "wardrobe" and w > 2:  # buffet bas du séjour
        m.box("oak", X, Z, .12, w, d, .60, .006); n = 6; cw = w / n
        for i in range(n): m.box("lacquer", X + i * cw + .008, -Z - .004, .135, cw - .016, .016, .57, .004); m.box("walnut", X + i * cw + (cw - .05 if i % 2 == 0 else .03), -Z + .012, .40, .018, .012, .10, .003)
        for x in (X + .15, 0, -X - .15): m.box("black", x - .02, Z + .04, 0, .04, d - .08, .12, .003)
        y = .72
        for i, (bw, bh) in enumerate([(.03, .22), (.04, .19), (.025, .24), (.035, .20), (.03, .17)]): m.box(["duvet", "cushion", "linen", "walnut", "pale"][i], X + .3 + i * .042, Z + .03, y, bw, .14, bh, .003)
        m.lathe("ceramic", [(.05, y), (.075, y + .08), (.06, y + .17), (.03, y + .22), (.038, y + .25)], .5, 0, 16)
    elif kind == "wardrobe":
        m.box("lacquer", X, Z, .06, w, d - .02, 1.94, .005); m.box("black", X + .01, Z, 0, w - .02, d - .05, .07, .002); n = max(2, round(w / .5)); cw = w / n
        for i in range(n): m.box("lacquer", X + i * cw + .003, -Z - .022, .07, cw - .006, .02, 1.92, .004); m.box("steel", X + i * cw + (cw - .04 if i % 2 == 0 else .025), -Z - .002, .9, .014, .018, .30, .005)
    elif kind == "table":
        m.box("oak", X, Z, .715, w, d, .035, .012, 2); legs(m, w - .05, d - .05, .72, "oak", .06, .024); m.box("oak", X + .1, Z + .1, .65, w - .2, d - .2, .066, .004)
        if plant:
            m.lathe("ceramic", [(.05, .75), (.065, .80), (.045, .90), (.05, .92)], 0, 0, 16); foliage(m, .12, .92, .16, 12)
    elif kind == "coffee":
        m.box("oak", X, Z, .37, w, d, .035, .015, 2); legs(m, w, d, .38, "black", .08, .014); m.box("walnut", X + .07, Z + .06, .15, w - .14, d - .12, .02, .006)
        m.box("duvet", X + .18, -.1, .405, .22, .16, .025, .003, turn=Matrix.Rotation(.3, 3, "Y")); m.lathe("ceramic", [(.04, .405), (.09, .435), (.11, .46)], .22, .03, 20)
    elif kind == "chair":
        for x in (X + .035, -X - .035): m.rod("oak", (x, 0, -Z - .03), (x, .43, -Z - .05), .016); m.rod("oak", (x, 0, Z + .02), (x * .95, .84, Z + .03), .016)
        m.soft("pale", X + .01, Z + .02, .42, w - .02, d - .02, .045, .02); m.soft("oak", X + .03, Z + .015, .64, w - .06, .025, .19, .01)
    elif kind in ("tv", "console"):
        m.box("oak", X, Z, .10, w, d, .32, .006); n = max(2, round(w / .5)); cw = w / n
        for i in range(n): m.box("lacquer", X + i * cw + .006, -Z - .006, .115, cw - .012, .016, .29, .004)
        for x in (X + .1, -X - .1): m.box("black", x - .02, Z + .05, 0, .04, d - .1, .10, .003)
        s = min(w * .84, 1.25); m.box("black", -s / 2, -.02, .50, s, .035, s * .56, .008); m.box("screen", -s / 2 + .012, .012, .512, s - .024, .006, s * .56 - .024, .002)
        m.box("black", -.16, -.09, .42, .32, .18, .012, .004); m.box("black", -.03, -.02, .43, .06, .025, .09, .004)
    elif kind == "nightstand":
        legs(m, w, d, .14, "walnut", .05, .014); m.box("oak", X, Z, .13, w, d, .36, .008)
        for y in (.145, .315): m.box("lacquer", X + .015, -Z - .004, y, w - .03, .014, .155, .004); m.box("steel", -.05, -Z + .009, y + .1, .10, .012, .012, .003)
        m.lathe("steel", [(.055, .49), (.055, .50), (.010, .505), (.010, .62)], 0, -.02, 14); m.lathe("shade", [(.085, .60), (.06, .76)], 0, -.02, 16)
    elif kind == "shower":
        m.box("ceramic", X, Z, 0, w, d, .06, .012, 2); m.lathe("steel", [(.045, .0605), (.045, .0635)], 0, 0, 16)
        for z in (Z + .005, ): m.box("steel", -X - .03, z, .06, .03, .02, 1.94, .003)
        m.box("steel", -X - .03, -Z - .025, .06, .03, .02, 1.94, .003); m.box("steel", -X - .03, Z, 1.98, .03, d, .025, .003); m.box("glass", -X - .02, Z + .02, .07, .008, d - .04, 1.91, 0)
        m.rod("steel", (X + .05, .95, Z + .06), (X + .05, 2.05, Z + .06), .011); m.rod("steel", (X + .05, 2.05, Z + .06), (X + .30, 2.05, Z + .26), .010); m.lathe("steel", [(.10, 2.02), (.10, 2.035), (.02, 2.05)], X + .30, Z + .26, 20)
        m.box("steel", X + .02, Z + .03, 1.05, .18, .05, .045, .012)
    elif kind == "wc":
        cw = min(w, .40); m.box("ceramic", -cw / 2, Z, .42, cw, .17, .40, .03, 3); m.box("steel", -.045, Z + .05, .82, .09, .05, .008, .003)
        for y, s, h in ((.0, .62, .30), ): m.lathe("ceramic", [(.13, 0), (.12, .12), (.15, .28), (.185, .38), (.19, .41)], 0, 0, 20)
        m.ellipsoid("ceramic", (0, .33, Z + .40), (.19, .09, .27), 20, 6); m.ellipsoid("ceramic", (0, .425, Z + .42), (.195, .028, .28), 20, 5)
    elif kind == "sink":
        m.box("oak", X + .01, Z, .42, w - .02, d - .02, .36, .005); m.box("lacquer", X + .015, -Z - .024, .43, w - .03, .016, .34, .004); m.box("steel", X + .15, -Z - .008, .70, w - .30, .014, .014, .004)
        m.box("ceramic", X, Z, .78, w, d, .07, .015, 3); m.ellipsoid("pale", (0, .852, .03), (w * .32, .006, d * .32), 20, 4)
        m.rod("steel", (0, .85, Z + .045), (0, .97, Z + .045), .013); m.rod("steel", (0, .965, Z + .045), (0, .955, Z + .15), .010); m.box("glass", X + .03, Z, 1.15, w - .06, .012, .75, .004); m.box("steel", X + .02, Z, 1.14, w - .04, .010, .77, .004)
    elif kind == "lamp":
        m.lathe("black", [(.13, 0), (.13, .018), (.015, .025)], 0, 0, 20); m.rod("black", (0, .02, 0), (0, 1.38, 0), .011); m.lathe("shade", [(w * .5, 1.28), (w * .36, 1.58)], 0, 0, 24)
    elif kind == "plant":
        r = min(w, d) / 2; m.lathe("pot", [(r * .48, 0), (r * .70, .30), (r * .74, .32), (r * .66, .32), (r * .62, .27)], 0, 0, 20); m.lathe("soil", [(r * .6, .26), (r * .63, .285)], 0, 0, 16)
        foliage(m, r, .28, .75, 26)


def foliage(m, r, y, height, count):
    """Feuilles courbées partant du centre ; tirage fixe pour un résultat identique à chaque exécution."""
    rng = random.Random(7)
    for k, material in enumerate(("leaf", "leafDark")):
        v, f = [], []
        for i in range(k, count, 2):
            a = i * 2.39996; tilt = .25 + .95 * (i / count); L = height * (1.05 - .45 * i / count) * rng.uniform(.9, 1.05); wide = L * .13
            # une feuille ne sort jamais de l'encombrement du plan
            reach = min(r * .98, L * math.sin(tilt)); side = (-math.sin(a), math.cos(a)); at = len(v)
            for s, wd in ((0, .15), (.3, .8), (.6, 1), (.85, .6), (1, .05)):
                out = reach * s ** 1.25; h = y + L * math.cos(tilt * .8) * (s - .22 * s * s * tilt)
                for e in (-1, 1): v.append((math.cos(a) * out + side[0] * wide * wd * e * .5, h + .012 * wd, math.sin(a) * out + side[1] * wide * wd * e * .5))
            for j in range(4): q = at + 2 * j; f += [(q, q + 1, q + 3, q + 2)]
        item = m.mesh(material, v, f); s = item.modifiers.new("Épaisseur", "SOLIDIFY"); s.thickness = .002


def door_leaf(m, w, h):
    """Battant articulé en x = 0, vers les x négatifs. Couleur d'état sur toute la menuiserie."""
    L = w - .1; H = h - .08; y = .04; 
    mid = y + H * .46  # deux panneaux en retrait entre les traverses
    for a, b in ((y + .11, mid), (mid + .10, y + H - .11)): m.box("state", -L + .11, -.014, a, L - .22, .028, b - a, 0)
    for a, b in ((y, .11), (y + H - .11, .11), (mid, .10)): m.box("state", -L + .11, -.024, a, L - .22, .048, b, .003)
    for x in (-L, -.11): m.box("state", x, -.024, y, .11, .048, H, .003)
    for s in (-1, 1):
        x = -L + .055; m.box("steel", x - .02, .026 if s > 0 else -.034, .93, .04, .008, .20, .003); m.rod("steel", (x, 1.05, s * .03), (x, 1.05, s * .075), .009); m.rod("steel", (x - .005, 1.05, s * .07), (x + .12, 1.05, s * .07), .009)
    for z in (.3, h - .35): m.rod("steel", (0, z, .024), (0, z + .1, .024), .009)


def door_frame(m, w, h, t):
    """Cadre : embrasure et chambranles des deux faces d'un mur d'épaisseur t."""
    for x in (-w / 2, w / 2 - .04): m.box("state", x, -t / 2 - .004, 0, .04, t + .008, h, .003)
    m.box("state", -w / 2, -t / 2 - .004, h - .04, w, t + .008, .04, .003)
    for z in (-t / 2 - .016, t / 2): 
        for x in (-w / 2 - .05, w / 2 - .015): m.box("state", x, z, 0, .065, .016, h + .05, .004)
        m.box("state", -w / 2 - .05, z, h - .015, w + .1, .016, .065, .004)


def window_frame(m, w, h, t):
    for x in (-w / 2, w / 2 - .05): m.box("state", x, -.04, 0, .05, .08, h, .004)
    for y in (0, h - .05): m.box("state", -w / 2, -.04, y, w, .08, .05, .004)
    m.box("lacquer", -w / 2 - .04, -t / 2 - .05, -.03, w + .08, t / 2 + .01, .03, .006); m.box("lacquer", -w / 2 - .02, .03, -.03, w + .04, t / 2 + .02, .03, .006)


def window_leaf(m, w, h):
    """Vantail gauche, articulé en x = 0, vers les x positifs."""
    L = w / 2 - .055; y = .045; H = h - .09
    for x in (0, L - .055): m.box("state", x, -.028, y, .055, .056, H, .006)
    for a in (y, y + H - .055): m.box("state", .05, -.028, a, L - .10, .056, .055, .006)
    m.box("glass", .05, -.006, y + .05, L - .10, .012, H - .10, 0)


def slide(m):
    """Porte coulissante, 1 m de large et 2 m de haut, centrée : ascenseur, monte-voitures, porte coupe-feu."""
    for x in (-.5, .004): m.box("state", x, -.022, .04, .496, .044, 1.92, .004)
    for x in (-.45, .05):
        for z in (-.027, .021): m.box("state", x, z, .12, .40, .006, 1.76, .003)


def garage(m):
    """Porte sectionnelle de 1 x 1, suspendue sous y = 0 ; la vue 3D règle la largeur et la hauteur."""
    for i in range(5):
        m.box("state", -.5, -.02, -(i + 1) * .2, 1, .04, .194, .003)
        for z in (-.026, .018): m.box("state", -.48, z, -(i + 1) * .2 + .04, .96, .008, .115, .003)


def fence(m):
    """Lame verticale de cave, 2 m de haut, et lisse horizontale de 1 m."""
    m.box("cellar", -.035, -.011, .03, .07, .022, 1.97, .002)


def fence_rail(m): m.box("cellar", -.5, .011, 0, 1, .03, .07, .002)


def straight_stairs(m, width=4.0, depth=2.0, rise=1.71, n=9):
    """Volée schématique de stairs() dans view3d.js, la marche haute au nord."""
    run, step = depth / n, rise / n; a, b = -width / 2, width / 2; prof = [(depth / 2, 0)]
    for k in range(n): z = depth / 2 - k * run; prof += [(z, (k + 1) * step), (z - run, (k + 1) * step)]
    prof.append((-depth / 2, 0)); c = len(prof)
    m.mesh("concrete", [(x, y, z) for x in (a, b) for z, y in prof], [tuple(range(c)), tuple(reversed(range(c, 2 * c)))] + [(i, c + i, c + (i + 1) % c, (i + 1) % c) for i in range(c)], smooth=False)
    for k in range(n): m.box("nosing", a + .02, depth / 2 - k * run - .045, (k + 1) * step - .004, width - .04, .04, .008, .002)
    for x in (a + .05, b - .05):
        pts = [(x, (k + 1) * step, depth / 2 - (k + .5) * run) for k in range(0, n, 2)]
        m.rod("walnut", (x, pts[0][1] + .95, pts[0][2]), (x, pts[-1][1] + .95, pts[-1][2]), .024, 10)
        for q in pts: m.rod("black", q, (x, q[1] + .94, q[2]), .011, 6)


def skylight_frame(m, s):
    for w, d, x, z in ((s, .08, -s / 2, -s / 2), (s, .08, -s / 2, s / 2 - .08), (.08, s, -s / 2, -s / 2), (.08, s, s / 2 - .08, -s / 2)): m.box("state", x, z, 0, w, d, .20, .008)


def skylight_lid(m, s):
    """Coupole articulée en x = 0."""
    for w, d, x, z in ((s + .04, .06, -.02, -s / 2 - .02), (s + .04, .06, -.02, s / 2 - .04), (.06, s, -.02, -s / 2), (.06, s, s - .04, -s / 2)): m.box("state", x, z, 0, w, d, .05, .006)
    n = 8; v = [(s * i / n, .05 + .16 * (1 - (2 * i / n - 1) ** 4) * (1 - (2 * j / n - 1) ** 4), s * j / n - s / 2) for i in range(n + 1) for j in range(n + 1)]
    m.mesh("glass", v, [(i * (n + 1) + j, i * (n + 1) + j + 1, (i + 1) * (n + 1) + j + 1, (i + 1) * (n + 1) + j) for i in range(n) for j in range(n)])


def half_turn(m, width, depth):
    """Un étage d'escalier à demi-tour : mêmes marches, palier et garde-corps que halfTurn() de view3d.js."""
    half, land, steps = 1.5, depth * 1.06 / 3.06, 8; w = width / 2 - .1; run = (depth - land) / steps; rise = half / (steps + 1)
    x0, z0 = -width / 2, -depth / 2; north = z0 + land; second, first = x0 + w / 2, x0 + width - w / 2; south = z0 + depth
    for cx, base, up in ((first, 0, True), (second, half, False)):
        a, b = cx - w / 2, cx + w / 2; z = (lambda i: south - i * run) if up else (lambda i: north + i * run)
        top = [(z(0), base)]
        for i in range(steps): top += [(z(i), base + (i + 1) * rise), (z(i + 1), base + (i + 1) * rise)]
        low = [(z(steps), base + steps * rise - .16), (z(0), base - .02 if up else base - .16)]; prof = top + low; n = len(prof)
        v = [(a, y, q) for q, y in prof] + [(b, y, q) for q, y in prof]
        sides = [tuple(range(n)), tuple(reversed(range(n, 2 * n)))]; rim = [(i, n + i, n + (i + 1) % n, (i + 1) % n) for i in range(n)]
        if not up: sides = [tuple(reversed(f)) for f in sides]; rim = [tuple(reversed(f)) for f in rim]
        m.mesh("concrete", v, sides + rim, smooth=False)
        for i in range(steps): q = z(i); m.box("nosing", a + .02, q - .045 if up else q + .005, base + (i + 1) * rise - .004, w - .04, .04, .008, .002)
        # garde-corps côté jour
        x = a + .03 if up else b - .03; pts = [(x, base + (i + 1) * rise, (z(i) + z(i + 1)) / 2) for i in range(steps)]
        m.rod("walnut", (x, pts[0][1] + .95, pts[0][2]), (x, pts[-1][1] + .95, pts[-1][2]), .024, 10)
        for px, py, pz in pts: m.rod("black", (px, py, pz), (px, py + .94, pz), .009, 6)
        for hgt in (.12, ): m.rod("black", (x, pts[0][1] + hgt, pts[0][2]), (x, pts[-1][1] + hgt, pts[-1][2]), .008, 6)
    m.box("concrete", x0, z0, half - .16, width, land, .16, .004)
    m.rod("walnut", (second + w / 2 - .03, half + .97, north + .1), (first - w / 2 + .03, half + .97, north + .1), .024, 10)


def setup():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    lib = bpy.data.collections.new("Bibliothèque"); bpy.context.scene.collection.children.link(lib)
    for name, (colour, rough) in COLOURS.items():
        mat = bpy.data.materials.new(name); rgb = [int(colour[i:i + 2], 16) / 255 for i in (1, 3, 5)]
        lin = [c / 12.92 if c <= .04045 else ((c + .055) / 1.055) ** 2.4 for c in rgb] + [1]
        node = next(n for n in mat.node_tree.nodes if n.type == "BSDF_PRINCIPLED"); node.inputs["Base Color"].default_value = lin; node.inputs["Roughness"].default_value = rough; mat.diffuse_color = lin
        if name == "steel": node.inputs["Metallic"].default_value = .8
        if name == "glass": node.inputs["Alpha"].default_value = .3


def size(p): return (p["depth"], p["width"]) if p.get("rotated") else (p["width"], p["depth"])
NEAR = (.87, 1.15)
def nearest(names, kind, w, d):
    """Modèle de même sorte dont la taille est voisine : (nom, largeur, profondeur). Même règle que Models.find()."""
    best = None
    for name in names:
        part = name.split(" ")
        if part[0] != kind: continue
        sx, sz = w / float(part[1]), d / float(part[2]); gap = abs(math.log(sx)) + abs(math.log(sz))
        if all(NEAR[0] <= q <= NEAR[1] for q in (sx, sz)) and (best is None or gap < best[3]): best = (name, sx, sz, gap)
    return best


DIRS = []
def directions(n=72):
    if not DIRS:
        for i in range(n):
            u = (i + .5) / n; a = i * 2.39996; r = math.sqrt(u); DIRS.append(Vector((r * math.cos(a), r * math.sin(a), math.sqrt(1 - u))))
    return DIRS


def occlusion(tree, p, n, reach, start=.004):
    q = Vector((0, 0, 1)).rotation_difference(n); hit = 0
    for d in directions():
        got = tree.ray_cast(p + n * start, q @ d, reach)[3]
        if got is not None: hit += 1 - got / reach
    return 1 - hit / len(DIRS)


def evaluate(models):
    """Applique les modificateurs et renvoie, par modèle et matière, sommets uniques, normales et triangles."""
    graph = bpy.context.evaluated_depsgraph_get(); out = {}
    for m in models:
        groups = {}
        for material, item in m.parts:
            ev = item.evaluated_get(graph); me = ev.to_mesh(); me.calc_loop_triangles(); g = groups.setdefault(material, ([], [], [], {}))
            normals = me.corner_normals
            base = len(g[0]); seen = {}
            for t in me.loop_triangles:
                for li in t.loops:
                    vi = me.loops[li].vertex_index; n = normals[li].vector; k = (vi, round(n.x, 2), round(n.y, 2), round(n.z, 2))
                    if k not in seen: seen[k] = len(g[0]); g[0].append(me.vertices[vi].co.copy()); g[1].append(n.copy())
                    g[2].append(seen[k])
            ev.to_mesh_clear()
        out[m.name] = groups
    return out


def export(data, target):
    """Un seul bloc base64 : positions au demi-millimètre, normales sur 8 bits, ombre de contact sur 8 bits."""
    blob, index = bytearray(), {}
    for name, groups in data.items():
        every = [(g[0], g[2]) for k, g in groups.items() if k != "glass"]; verts, tris = [], []
        for v, t in every: base = len(verts); verts += v; tris += [tuple(base + i for i in t[j:j + 3]) for j in range(0, len(t), 3)]
        if not name.startswith(("door", "window", "sky", "halfturn", "slide", "garage", "slat")):
            s = 4; base = len(verts); verts = verts + [Vector(p) for p in ((-s, -s, 0), (s, -s, 0), (s, s, 0), (-s, s, 0))]; tris += [(base, base + 1, base + 2), (base, base + 2, base + 3)]
        tree = BVHTree.FromPolygons(verts, tris); parts = []
        for material, (v, n, t, _) in groups.items():
            while len(blob) % 2: blob.append(0)
            at = len(blob)
            for p in v: blob += struct.pack("<3h", *(round(c * 2000) for c in back(p)))
            for i in t: blob += struct.pack("<H", i)
            for q in n: blob += struct.pack("<3b", *(max(-127, min(127, round(c * 127))) for c in back(q)))
            for p, q in zip(v, n): blob.append(255 if material == "glass" else round(255 * max(.5, occlusion(tree, p, q.normalized(), .5))))
            parts.append([material, at, len(v), len(t)])
        index[name] = parts
    lines = ["// Généré par scripts/blender/models.py avec Blender. Ne pas modifier à la main.",
             "var ECASmokeModels = {", f"colours: {json.dumps({k: list(v) for k, v in COLOURS.items()})},",
             f"index: {json.dumps(index, separators=(',', ':'))},", f'data: "{base64.b64encode(blob).decode()}"', "};", ""]
    target.write_text("\n".join(lines), encoding="utf-8")
    return len(blob), {k: (sum(p[2] for p in v), sum(p[3] for p in v) // 3) for k, v in index.items()}


EXT, INT = .24, .12
def place(piece, lift):
    """Même position, rotation et symétrie que furniture() de view3d.js, en repère Blender."""
    spin = (math.pi / 2 if piece.get("rotated") else 0) + (math.pi if piece.get("flipped") else 0)
    at = Matrix.Translation(app((piece["x"] + piece["width"] / 2, lift, piece["y"] + piece["depth"] / 2)))
    return at @ (Matrix.Diagonal((-1, 1, 1, 1)) if piece.get("mirrored") else Matrix()) @ Matrix.Rotation(-spin, 4, "Z")


def wall_boxes(scene, floor):
    """Murs percés de leurs ouvrants. Renvoie (centre, demi-axes, angle) en repère de la vue 3D."""
    outer = lambda w: w["id"].startswith(("wall-north", "wall-south", "wall-west", "wall-east"))
    for n, w in enumerate(w for w in scene["walls"] if w["floor"] == floor):
        a, b = w["start"], w["end"]; L = math.hypot(b["x"] - a["x"], b["y"] - a["y"]); ux, uy = (b["x"] - a["x"]) / L, (b["y"] - a["y"]) / L; t = (EXT if outer(w) else INT) - n * .0008  # écart infime : deux murs ne partagent jamais une face
        holes = sorted((lambda s: (s - o["width"] / 2, s + o["width"] / 2, o["sill"], o["sill"] + o["height"]))((o["center"]["x"] - a["x"]) * ux + (o["center"]["y"] - a["y"]) * uy) for o in scene["openings"] if o.get("wallId") == w["id"])
        at = -t / 2; spans = []
        for s, e, lo, hi in holes: spans += [(at, s, 0, 2.5), (s, e, 0, lo), (s, e, hi, 2.5)]; at = e
        for s, e, lo, hi in spans + [(at, L + t / 2, 0, 2.5)]:
            if e - s > 1e-3 and hi - lo > 1e-3: yield a["x"] + ux * (s + e) / 2, (lo + hi - (hi == 2.5) * n * .0008) / 2, a["y"] + uy * (s + e) / 2, e - s, hi - lo - (hi == 2.5) * n * .0008, t, math.atan2(uy, ux)


def main(source, blend):
    scene = json.loads(Path(source).read_text(encoding="utf-8")); setup(); models = {}
    def model(name, build, *args):
        if name not in models: models[name] = Model(name); build(models[name], *args)
        return name
    for kind, w, d, *plant in json.loads((Path(__file__).parent / "meubles.json").read_text(encoding="utf-8")):
        if not nearest([n for n in models if " " in n], kind, w, d): model(f"{kind} {w:.2f} {d:.2f}", furniture, kind, w, d, bool(plant))
    # Modèles de base : la vue 3D écarte leurs bords pour atteindre la largeur et la hauteur du plan.
    model("halfturn", half_turn, 2.88, 3.06); model("stairs", straight_stairs)
    model("door", door_leaf, .9, 2.1); model("doorframe", door_frame, .9, 2.1, INT); model("window", window_leaf, 1.6, 1.2); model("windowframe", window_frame, 1.6, 1.2, EXT)
    model("slide", slide); model("garage", garage); model("slat", fence); model("slatrail", fence_rail)
    model("skyframe", skylight_frame, 1); model("skylid", skylight_lid, 1)
    data = evaluate(models.values())

    # Bâtiment entier : instances de la bibliothèque, murs et sols aux cotes du plan.
    root = bpy.context.scene.collection
    def add(parent, name, matrix):
        e = bpy.data.objects.new(name, None); e.instance_type = "COLLECTION"; e.instance_collection = bpy.data.collections[name]; e.matrix_world = matrix; parent.objects.link(e)
    for name, colour in (("mur", "#eceae5"), ("parquet", "#c9a77c"), ("carrelage", "#dfe3e6"), ("béton", "#cfd1d3")):
        COLOURS[name] = (colour, .7); mat = bpy.data.materials.new(name); rgb = [(int(colour[i:i + 2], 16) / 255) ** 2.2 for i in (1, 3, 5)] + [1]; mat.diffuse_color = rgb
        next(n for n in mat.node_tree.nodes if n.type == "BSDF_PRINCIPLED").inputs["Base Color"].default_value = rgb; del COLOURS[name]
    for floor in sorted({r["floor"] for r in scene["rooms"]}):
        level = bpy.data.collections.new(f"Niveau R+{floor}" if floor else "Rez"); root.children.link(level); rooms = [r for r in scene["rooms"] if r["floor"] == floor]; base = min(r["base"] for r in rooms)
        V, F = [], []
        for cx, cy, cz, l, h, t, a in wall_boxes(scene, floor):
            at = len(V); c, s = math.cos(a), math.sin(a)
            V += [(cx + i * l / 2 * c - k * t / 2 * s, cy + j * h / 2, cz + i * l / 2 * s + k * t / 2 * c) for i in (-1, 1) for j in (-1, 1) for k in (-1, 1)]
            F += [tuple(at + i for i in f) for f in ((0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3))]
        me = bpy.data.meshes.new("Murs"); me.from_pydata([app((x, y + base, z)) for x, y, z in V], [], F); me.materials.append(bpy.data.materials["mur"]); level.objects.link(bpy.data.objects.new("Murs", me))
        for r in rooms:
            stair = next((p for p in r["pieces"] if p["kind"] == "halfturn" and p.get("down")), None)
            outline = r["outline"]
            if stair: z = stair["y"] + stair["depth"]; outline = [[x, max(y, z)] for x, y in outline]
            floor_mesh = bpy.data.meshes.new("Sol " + r["name"]); floor_mesh.from_pydata([app((x, base, y)) for x, y in outline], [], [tuple(reversed(range(len(outline))))])
            floor_mesh.materials.append(bpy.data.materials["carrelage" if r["wet"] else "parquet" if any(k in r["name"].lower() for k in ("chambre", "séjour")) else "béton"]); level.objects.link(bpy.data.objects.new(floor_mesh.name, floor_mesh))
            for p in r["pieces"]:
                if p["kind"] == "halfturn":
                    if p.get("up"): add(level, "halfturn", Matrix.Translation(app((p["x"] + p["width"] / 2, base, p["y"] + p["depth"] / 2))))
                    continue
                name, sx, sz, _ = nearest([n for n in models if " " in n], p["kind"], *size(p)); add(level, name, place(p, base) @ Matrix.Diagonal((sx, sz, 1, 1)))
        for o in scene["openings"]:
            if o["kind"] not in ("door", "window") or next(r for r in scene["rooms"] if r["id"] in (o["a"], o["b"]))["floor"] != floor: continue
            w, h = o["width"], o["height"]; t = EXT if None in (o["a"], o["b"]) else INT
            mx = Matrix.Translation(app((o["center"]["x"], base + o["sill"], o["center"]["y"]))) @ Matrix.Rotation(math.atan2(o["normal"]["x"], o["normal"]["y"]), 4, "Z")
            door = o["kind"] == "door"; fit = Matrix.Diagonal((w / (.9 if door else 1.6), t / INT if door else 1, h / (2.1 if door else 1.2), 1)); flat = Matrix.Diagonal((fit[0][0], 1, fit[2][2], 1))
            add(level, o["kind"] + "frame", mx @ fit)
            if door: add(level, "door", mx @ Matrix.Translation(app((w / 2 - .05, 0, 0))) @ flat)
            else: add(level, "window", mx @ Matrix.Translation(app((-w / 2 + .05, 0, 0))) @ flat); add(level, "window", mx @ Matrix.Translation(app((w / 2 - .05, 0, 0))) @ Matrix.Diagonal((-1, 1, 1, 1)) @ flat)
    bpy.context.view_layer.layer_collection.children["Bibliothèque"].exclude = True
    size_, counts = export(data, ROOT / "src" / "models3d.js")
    for k, v in counts.items(): print(f"{k:28} {v[0]:6} sommets {v[1]:6} triangles")
    print("octets", size_, "fichier", (ROOT / "src" / "models3d.js").stat().st_size)
    bpy.ops.wm.save_as_mainfile(filepath=str(Path(blend).resolve()), compress=True)


if __name__ == "__main__": main(*sys.argv[1:3])
