"""Blender: transfer owner-created Sentinel color to its existing low-poly mesh.
Run: blender -b -t 4 --python scripts/bake-worker-pilot.py
"""
import bpy
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
INCOMING = ROOT / 'assets/v095/incoming'
OUT = ROOT / 'assets/v095/worker-pilot'
OUT.mkdir(parents=True, exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)


def load(name):
    before = set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=str(INCOMING / name))
    objects = list(set(bpy.data.objects) - before)
    meshes = [o for o in objects if o.type == 'MESH']
    assert len(meshes) == 1, (name, len(meshes))
    return meshes[0]


high = load('woodland_sentinel_textured.glb')
low = load('woodland_sentinel_low_poly.glb')
high.name = 'OwnerOriginalHigh'
low.name = 'WoodlandWorker'
source_mat = high.data.materials[0]
source_bsdf = next(n for n in source_mat.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
base_input = source_bsdf.inputs['Base Color']
assert base_input.is_linked, 'Original is missing a color texture'
color_node = base_input.links[0].from_node
assert color_node.type == 'TEX_IMAGE'
source_image = color_node.image
print('SOURCE', source_image.size[:], 'triangles', len(high.data.polygons), flush=True)

# Emission baking transfers colors without baking lights, shadows or normal detail.
nodes = source_mat.node_tree.nodes
output = next(n for n in nodes if n.type == 'OUTPUT_MATERIAL')
emission = nodes.new('ShaderNodeEmission')
source_mat.node_tree.links.new(color_node.outputs['Color'], emission.inputs['Color'])
source_mat.node_tree.links.new(emission.outputs[0], output.inputs['Surface'])

target_mat = low.data.materials[0]
target_mat.name = 'WoodlandWorker_Material'
target_mat.use_nodes = True
nodes_low = target_mat.node_tree.nodes
bsdf_low = next(n for n in nodes_low if n.type == 'BSDF_PRINCIPLED')
color = bpy.data.images.new('WoodlandWorker_Color', width=1024, height=1024, alpha=False)
color.colorspace_settings.name = 'sRGB'
target = nodes_low.new('ShaderNodeTexImage')
target.image = color
nodes_low.active = target
for o in bpy.context.selected_objects:
    o.select_set(False)
high.select_set(True)
low.select_set(True)
bpy.context.view_layer.objects.active = low
scene = bpy.context.scene
scene.render.engine = 'CYCLES'
scene.cycles.device = 'CPU'
scene.cycles.samples = 1
scene.render.bake.use_selected_to_active = True
scene.render.bake.cage_extrusion = .015
scene.render.bake.max_ray_distance = .08
scene.render.bake.margin = 12
bpy.ops.object.bake(type='EMIT')
color.filepath_raw = str(OUT / 'worker-color.jpg')
color.file_format = 'JPEG'
scene.render.image_settings.quality = 92
color.save()
target_mat.node_tree.links.new(target.outputs['Color'], bsdf_low.inputs['Base Color'])

# Preserve the low-poly normal map, reducing its resolution for a crowded RTS.
normal_input = bsdf_low.inputs['Normal']
normal_image = None
if normal_input.is_linked:
    normal_node = normal_input.links[0].from_node
    if normal_node.type == 'NORMAL_MAP' and normal_node.inputs['Color'].is_linked:
        normal_tex = normal_node.inputs['Color'].links[0].from_node
        normal_image = normal_tex.image
        normal_image.scale(1024, 1024)
        normal_image.filepath_raw = str(OUT / 'worker-normal.png')
        normal_image.file_format = 'PNG'
        normal_image.save()
        # glTF importer keeps original packed bytes; discard those after resizing.
        if normal_image.packed_file:
            normal_image.unpack(method='REMOVE')
        normal_image.reload()

# Keep the character's cloth/leather non-metallic. No extra generated artwork.
bsdf_low.inputs['Metallic'].default_value = 0
bsdf_low.inputs['Roughness'].default_value = .85
bsdf_low.inputs['Alpha'].default_value = 1
target_mat.surface_render_method = 'DITHERED'
target_mat.use_backface_culling = False
high.hide_render = True
high.hide_set(True)
high.select_set(False)
low.select_set(True)
bpy.context.view_layer.objects.active = low
bpy.ops.export_scene.gltf(filepath=str(OUT / 'woodland-worker-colored.glb'), export_format='GLB', use_selection=True,
                          export_animations=False, export_image_format='AUTO', export_yup=True)
scene.render.bake.use_selected_to_active = False
bpy.ops.wm.save_as_mainfile(filepath=str(OUT / 'worker-color-transfer.blend'))
(OUT / 'bake-settings.json').write_text(json.dumps({
    'source': 'woodland_sentinel_textured.glb', 'target': 'woodland_sentinel_low_poly.glb',
    'method': 'selected-to-active emission color bake', 'color_size': 1024, 'normal_size': 1024,
    'cage_extrusion': .015, 'max_ray_distance': .08, 'samples': 1, 'margin': 12,
    'note': 'Meshy low-poly geometry preserved; only transferred original colors and resized normal map. No rig/animation yet.'
}, indent=2) + '\n')
print('BAKE COMPLETE', OUT, flush=True)
