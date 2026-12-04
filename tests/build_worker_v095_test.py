import importlib.util
import unittest
from pathlib import Path

ROOT=Path(__file__).resolve().parents[1]
spec=importlib.util.spec_from_file_location('build95',ROOT/'scripts/build-v095.py')
build=importlib.util.module_from_spec(spec)
spec.loader.exec_module(build)

class WorkerBuildTest(unittest.TestCase):
    def test_staff_is_render_data_only_and_snapshot_is_patched_once(self):
        source='window.sc73.frame(ctx,{W,H,buildings,nodes,units,sites:scConstructionSites})'
        result=build.patch_staff(source)
        self.assertIn('farmStaff:',result)
        self.assertIn('employment.byId.get(b.id)',result)
        self.assertIn('cityPaused:',result)
        with self.assertRaises(ValueError):build.patch_staff(source+source)
        with self.assertRaises(ValueError):build.patch_staff('unexpected')

if __name__=='__main__':unittest.main()
