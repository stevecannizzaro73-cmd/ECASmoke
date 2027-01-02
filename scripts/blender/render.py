"""Image de présentation d'un niveau : python scripts/blender/render.py BATIMENT.blend NIVEAU IMAGE.png [échantillons]"""
import math, sys
from pathlib import Path
import bpy, addon_utils
from mathutils import Vector

blend, level, image, samples = sys.argv[1], int(sys.argv[2]), sys.argv[3], int(sys.argv[4]) if len(sys.argv) > 4 else 64
bpy.ops.wm.open_mainfile(filepath=blend); addon_utils.enable("cycles"); scene = bpy.context.scene; scene.render.engine = "CYCLES"
for c in scene.collection.children:
    if c.name.startswith(("Rez", "Niveau")): c.hide_render = c.name != (f"Niveau R+{level}" if level else "Rez")
base = level * 3
ground = bpy.data.meshes.new("Fond"); ground.from_pydata([(x, y, base - .01) for x, y in ((-200, -200), (200, -200), (200, 200), (-200, 200))], [], [(0, 1, 2, 3)])
paper = bpy.data.materials.new("fond"); next(n for n in paper.node_tree.nodes if n.type == "BSDF_PRINCIPLED").inputs["Base Color"].default_value = (.82, .84, .86, 1); ground.materials.append(paper); scene.collection.objects.link(bpy.data.objects.new("Fond", ground))
sun = bpy.data.lights.new("Soleil", "SUN"); sun.energy = 3.2; sun.angle = .05; sun.color = (1, .94, .85); o = bpy.data.objects.new("Soleil", sun); o.rotation_euler = (math.radians(42), 0, math.radians(215)); scene.collection.objects.link(o)
world = bpy.data.worlds.new("Ciel"); scene.world = world; node = next(n for n in world.node_tree.nodes if n.type == "BACKGROUND"); node.inputs[0].default_value = (.9, .95, 1, 1); node.inputs[1].default_value = .9
cam = bpy.data.cameras.new("Vue"); cam.lens = 60; c = bpy.data.objects.new("Vue", cam); scene.collection.objects.link(c); scene.camera = c
target = Vector((11.5, -6.1, base + .6)); c.location = target + Vector((-.50, -.62, .95)).normalized() * 37; c.rotation_euler = (target - c.location).to_track_quat("-Z", "Y").to_euler()
r = scene.render; r.resolution_x, r.resolution_y, r.resolution_percentage = 1800, 1100, 100; r.filepath = str(Path(image).resolve()); scene.view_settings.view_transform = "AgX"; scene.view_settings.exposure = .25
scene.cycles.samples = samples; scene.cycles.use_denoising = True; scene.cycles.device = "CPU"; scene.cycles.max_bounces = 5
bpy.ops.render.render(write_still=True)
