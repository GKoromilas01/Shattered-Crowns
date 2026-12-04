"""Validate the converted owner asset, independently of Blender's export report."""
import io
import json
import struct
from pathlib import Path
import numpy as np
from PIL import Image

root = Path(__file__).resolve().parents[1]
path = root / 'assets/v095/worker-pilot/woodland-worker-colored.glb'
data = path.read_bytes()
magic, version, length = struct.unpack_from('<4sII', data)
assert magic == b'glTF' and version == 2 and length == len(data)
json_length = struct.unpack_from('<I', data, 12)[0]
gltf = json.loads(data[20:20 + json_length])
binary = data[28 + json_length:]
triangles = sum(gltf['accessors'][p['indices']]['count'] // 3 for mesh in gltf['meshes'] for p in mesh['primitives'])
assert triangles == 4480, triangles
material = gltf['materials'][0]
assert 'baseColorTexture' in material['pbrMetallicRoughness']
color_image = gltf['textures'][material['pbrMetallicRoughness']['baseColorTexture']['index']]['source']
images = []
for i, image in enumerate(gltf['images']):
    view = gltf['bufferViews'][image['bufferView']]
    start = view.get('byteOffset', 0)
    raw = binary[start:start + view['byteLength']]
    decoded = Image.open(io.BytesIO(raw)).convert('RGB')
    assert max(decoded.size) <= 1024, (image.get('name'), decoded.size)
    if i == color_image:
        values = np.asarray(decoded).astype(np.int16)
        colored = (values.max(axis=2) - values.min(axis=2) > 8).mean()
        assert colored > .1, colored
    images.append({'name': image.get('name'), 'size': decoded.size, 'bytes': len(raw)})
assert len(data) < 2 * 1024 * 1024, len(data)
print(json.dumps({'triangles': triangles, 'bytes': len(data), 'images': images, 'color_pixel_fraction': round(float(colored), 3)}, indent=2))
