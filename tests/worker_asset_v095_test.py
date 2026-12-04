import importlib.util
import json
import struct
import unittest
from pathlib import Path
import numpy as np

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location('prepare', ROOT / 'scripts/prepare-worker-v095.py')
prepare = importlib.util.module_from_spec(spec)
spec.loader.exec_module(prepare)


class WorkerAssetTest(unittest.TestCase):
    def test_prepared_worker_keeps_geometry_color_and_all_owner_motions(self):
        original, _ = prepare.read_glb(ROOT / 'assets/v095/incoming/woodland_worker_animated.glb')
        result, binary = prepare.prepare()
        self.assertEqual(result['meshes'], original['meshes'])
        self.assertEqual(result['materials'], original['materials'])
        self.assertEqual(result['skins'], original['skins'])
        names = {a['name'] for a in result['animations']}
        self.assertTrue({'Running','Walking','shoot_bow','harvest_crop','harvest_cut','harvest_sickle','Idle_02','chop','mine','Carry_Heavy_Object_Walk','Heavy_Hammer_Swing'} <= names)
        for animation in result['animations']:
            for channel in animation['channels']:
                target = channel['target']
                self.assertLess(target['node'], len(result['nodes']))
                sampler = animation['samplers'][channel['sampler']]
                output = prepare.accessor(result, binary, sampler['output'])
                self.assertTrue(np.isfinite(output).all())
                if animation['name'] in ['Idle_02','Idle_7','chop','mine','Carry_Heavy_Object_Walk','Heavy_Hammer_Swing']:
                    self.assertEqual(target['path'], 'rotation')
                if result['nodes'][target['node']].get('name') == 'mixamorig:Hips' and target['path'] == 'translation':
                    self.assertLess(float(np.ptp(output[:,0])), 1e-5)
                    self.assertLess(float(np.ptp(output[:,2])), 1e-5)

    def test_binary_geometry_views_are_unchanged(self):
        original, before = prepare.read_glb(ROOT / 'assets/v095/incoming/woodland_worker_animated.glb')
        result, after = prepare.prepare()
        for mesh in original['meshes']:
            for primitive in mesh['primitives']:
                for index in [primitive['indices'], *primitive['attributes'].values()]:
                    a = original['accessors'][index]
                    v = original['bufferViews'][a['bufferView']]
                    start = v.get('byteOffset', 0)
                    self.assertEqual(before[start:start+v['byteLength']], after[start:start+v['byteLength']])

if __name__ == '__main__':
    unittest.main()
