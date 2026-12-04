import importlib.util,unittest,re
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
spec=importlib.util.spec_from_file_location('b',ROOT/'scripts/build-v097.py');b=importlib.util.module_from_spec(spec);spec.loader.exec_module(b)
class NarrowPatchTest(unittest.TestCase):
 def test_work_audio_is_exactly_thirty_percent_quieter_at_all_distances(self):
  source='music.gain.value=.5;if(near<.6)return;const nn=1;vol=.3*nn*nn+.02;g.gain.value=.342*nn*nn+.018;voice=true'
  patched=b.patch_audio(source)
  self.assertTrue(patched.startswith('music.gain.value=.5;'));self.assertTrue(patched.endswith(';voice=true'))
  vol=re.search(r'vol=(.*?);',patched)[1];sample=re.search(r'g.gain.value=(.*?);',patched)[1]
  workZoom=1
  for nn in [0,.25,.5,1]:
   self.assertAlmostEqual(eval(vol),(.3*nn*nn+.02)*.7)
   self.assertAlmostEqual(eval(sample),(.342*nn*nn+.018)*.7)
  with self.assertRaises(ValueError):b.patch_audio(patched)
 def test_legacy_camera_guard_leaves_existing_handlers_intact(self):
  old="if(e.button!==2||e.target.closest('button,input,select,textarea'))return;start();if(!drag||e.pointerId!==drag.id)return;move();"
  patched=b.patch_legacy_camera(old)
  self.assertEqual(patched.replace('if(window.sc73?.enabled()){window.scRightDragDistance=0;return;}','').replace('window.sc73?.enabled()||',''),old)
  self.assertEqual(patched.count('window.sc73?.enabled()'),2)
 @unittest.skipUnless(Path('/workspace/deliverables/shattered-crowns-0.96/index.html').exists() and Path('/workspace/deliverables/shattered-crowns-0.97/index.html').exists(),'Standalone integration check requires the owner0.96/0.97 artifacts')
 def test_built_game_keeps_all_unrelated_blocks(self):
  before=Path('/workspace/deliverables/shattered-crowns-0.96/index.html').read_text();after=Path('/workspace/deliverables/shattered-crowns-0.97/index.html').read_text()
  for sid in ['sc47Media','sc73People','sc73Game','sc50OpeningStoryModule','sc62FirstScenes','sc96Captions','sc94Performance','sc63Proverbs']:
   self.assertEqual(b.b.script_content(before,sid).replace('0.96.0','0.97.0'),b.b.script_content(after,sid),sid)
if __name__=='__main__':unittest.main()
