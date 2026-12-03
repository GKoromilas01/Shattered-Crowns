"""Render the baked low-poly and original textured worker with identical lighting."""
import bpy
import math
from mathutils import Vector, Matrix
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'assets/v095/worker-pilot'
bpy.ops.wm.open_mainfile(filepath=str(OUT / 'worker-color-transfer.blend'))
scene = bpy.context.scene
low = bpy.data.objects['WoodlandWorker']
high = bpy.data.objects['OwnerOriginalHigh']
high.hide_set(False)
high.hide_render = False
high.location.x = .85
low.location.x = -.85
material = high.data.materials[0]
principled = next(n for n in material.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
output = next(n for n in material.node_tree.nodes if n.type == 'OUTPUT_MATERIAL')
material.node_tree.links.new(principled.outputs[0], output.inputs['Surface'])

world = bpy.data.worlds.new('Studio')
world.use_nodes = True
world.node_tree.nodes['Background'].inputs[0].default_value = (.08, .08, .08, 1)
world.node_tree.nodes['Background'].inputs[1].default_value = .7
scene.world = world

def aim(obj, point):
    obj.rotation_euler = (Vector(point) - obj.location).to_track_quat('-Z', 'Y').to_euler()

for name, location, energy, size in [('Key', (-3, -4, 4), 450, 4), ('Fill', (3, -2, 1.5), 220, 3)]:
    data = bpy.data.lights.new(name, 'AREA')
    data.energy = energy
    data.shape = 'DISK'
    data.size = size
    obj = bpy.data.objects.new(name, data)
    scene.collection.objects.link(obj)
    obj.location = location
    aim(obj, (0, 0, 0))
data = bpy.data.cameras.new('Camera')
camera = bpy.data.objects.new('Camera', data)
scene.collection.objects.link(camera)
camera.location = (0, -6, .05)
aim(camera, (0, 0, -.05))
data.type = 'ORTHO'
data.ortho_scale = 3.2
scene.camera = camera

label_mat = bpy.data.materials.new('Labels')
label_mat.use_nodes = True
nodes = label_mat.node_tree.nodes
emission = nodes.new('ShaderNodeEmission')
emission.inputs['Color'].default_value = (.85, .85, .85, 1)
label_mat.node_tree.links.new(emission.outputs[0], nodes.get('Material Output').inputs[0])
for x, text in [(-.85, '4,480 triangles'), (.85, '865,204 triangles')]:
    curve = bpy.data.curves.new('Label', 'FONT')
    curve.body = text
    curve.align_x = 'CENTER'
    curve.size = .115
    obj = bpy.data.objects.new(text, curve)
    scene.collection.objects.link(obj)
    obj.location = (x, -.2, -1.15)
    obj.rotation_euler = (math.pi / 2, 0, 0)
    obj.data.materials.append(label_mat)
scene.render.engine = 'CYCLES'
scene.cycles.device = 'CPU'
scene.cycles.samples = 32
scene.cycles.use_denoising = False
scene.render.resolution_x = 1100
scene.render.resolution_y = 900
scene.render.resolution_percentage = 100
scene.render.image_settings.file_format = 'PNG'
bpy.context.view_layer.update()
original = {obj: obj.matrix_world.copy() for obj in [low, high]}
for name, rotation in [('front', 0), ('back', math.pi)]:
    for obj in [low, high]:
        location = original[obj].translation
        obj.matrix_world = Matrix.Translation(location) @ Matrix.Rotation(rotation, 4, 'Z') @ Matrix.Translation(-location) @ original[obj]
    bpy.context.view_layer.update()
    scene.render.filepath = str(OUT / ('comparison-' + name + '.png'))
    bpy.ops.render.render(write_still=True)
print('RENDERS COMPLETE', flush=True)
