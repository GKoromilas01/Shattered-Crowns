"""Prepare the owner's animated worker, sharing existing work/idle rotations only.
No mesh, skin, image or material regeneration. Output uses the owner's new rig.
"""
import copy
import json
import struct
from pathlib import Path
import numpy as np

ROOT = Path(__file__).resolve().parents[1]


def read_glb(path):
    data = path.read_bytes()
    magic, version, length = struct.unpack_from('<4sII', data)
    assert magic == b'glTF' and version == 2 and length == len(data)
    size = struct.unpack_from('<I', data, 12)[0]
    return json.loads(data[20:20+size]), bytearray(data[28+size:])


def accessor(gltf, binary, index):
    a = gltf['accessors'][index]
    v = gltf['bufferViews'][a['bufferView']]
    dtype = {5126:'<f4',5125:'<u4',5123:'<u2'}[a['componentType']]
    width = {'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}[a['type']]
    assert not v.get('byteStride'), 'Unexpected interleaved animation data'
    return np.frombuffer(binary, dtype=dtype, count=a['count']*width,
                         offset=v.get('byteOffset',0)+a.get('byteOffset',0)).reshape(-1,width)


def prepare():
    gltf, binary = read_glb(ROOT / 'assets/v095/incoming/woodland_worker_animated.glb')
    source, source_binary = read_glb(ROOT / 'assets/v073/people/worker_rigged.glb')
    # Keep body height/bending but stop root translation walking out of its holder.
    for animation in gltf['animations']:
        for ch in animation['channels']:
            if ch['target']['path'] != 'translation':
                continue
            node = gltf['nodes'][ch['target']['node']]
            if node.get('name') != 'mixamorig:Hips':
                continue
            values = accessor(gltf, binary, animation['samplers'][ch['sampler']]['output'])
            bind = node.get('translation', [0,0,0])
            values[:,0] = bind[0]
            values[:,2] = bind[2]
            del values  # Release NumPy's bytearray view before appending clip buffers.
    target_nodes = {n.get('name'):i for i,n in enumerate(gltf['nodes'])}
    copied = {}
    def copy_accessor(index):
        if index in copied:
            return copied[index]
        a = copy.deepcopy(source['accessors'][index])
        v = source['bufferViews'][a['bufferView']]
        while len(binary) % 4:
            binary.append(0)
        start = v.get('byteOffset',0)
        new_view = copy.deepcopy(v)
        new_view.update(buffer=0, byteOffset=len(binary))
        binary.extend(source_binary[start:start+v['byteLength']])
        a['bufferView'] = len(gltf['bufferViews'])
        gltf['bufferViews'].append(new_view)
        result = len(gltf['accessors'])
        gltf['accessors'].append(a)
        copied[index] = result
        return result
    wanted = {'Idle_02','Idle_7','chop','mine','Carry_Heavy_Object_Walk','Heavy_Hammer_Swing'}
    for animation in source['animations']:
        if animation['name'] not in wanted:
            continue
        result = {'name':animation['name'], 'channels':[], 'samplers':[]}
        for ch in animation['channels']:
            target = ch['target']
            if target['path'] != 'rotation':
                continue  # source translations are centimetres; new rig uses metres.
            name = source['nodes'][target['node']].get('name')
            if name not in target_nodes:
                continue
            sampler = copy.deepcopy(animation['samplers'][ch['sampler']])
            sampler['input'] = copy_accessor(sampler['input'])
            sampler['output'] = copy_accessor(sampler['output'])
            result['channels'].append({'sampler':len(result['samplers']), 'target':{'node':target_nodes[name], 'path':'rotation'}})
            result['samplers'].append(sampler)
        assert result['channels'], animation['name']
        gltf['animations'].append(result)
    gltf['buffers'][0]['byteLength'] = len(binary)
    return gltf, binary


def write_glb(path, gltf, binary):
    raw = json.dumps(gltf,separators=(',',':')).encode()
    raw += b' ' * (-len(raw) % 4)
    binary += b'\0' * (-len(binary) % 4)
    data = struct.pack('<4sII',b'glTF',2,28+len(raw)+len(binary))
    data += struct.pack('<II',len(raw),0x4e4f534a)+raw
    data += struct.pack('<II',len(binary),0x004e4942)+binary
    path.parent.mkdir(parents=True,exist_ok=True)
    path.write_bytes(data)


if __name__ == '__main__':
    gltf, binary = prepare()
    path = ROOT / 'assets/v095/people/woodland_worker_rigged.glb'
    write_glb(path,gltf,binary)
    print(json.dumps({'bytes':path.stat().st_size,'clips':[a['name'] for a in gltf['animations']]}))
