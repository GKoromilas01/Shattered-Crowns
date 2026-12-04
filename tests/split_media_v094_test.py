import base64
import importlib.util
import tempfile
import unittest
from pathlib import Path

spec = importlib.util.spec_from_file_location('build', Path(__file__).parents[1] / 'scripts/build-v094.py')
build = importlib.util.module_from_spec(spec)
spec.loader.exec_module(build)


class MediaTest(unittest.TestCase):
    def test_external_media_keeps_identical_bytes_and_relative_urls(self):
        payload = b'original owner media\x00\xff'
        media = {'video': {'test': 'data:video/webm;base64,' + base64.b64encode(payload).decode()},
                 'music': {'existing': 'media/music/existing.mp3'}}
        with tempfile.TemporaryDirectory() as d:
            result = build.externalize_media(media, Path(d))
            self.assertEqual(result['video']['test'], 'media/video/test.webm')
            self.assertEqual((Path(d) / result['video']['test']).read_bytes(), payload)
            self.assertEqual(result['music']['existing'], media['music']['existing'])

    def test_invalid_key_cannot_escape_output_directory(self):
        with tempfile.TemporaryDirectory() as d:
            with self.assertRaises(ValueError):
                build.externalize_media({'video': {'../../escape': 'data:video/webm;base64,YQ=='}}, Path(d))

    def test_missing_draw_anchor_aborts_build_instead_of_silently_shipping(self):
        with self.assertRaises(ValueError):
            build.patch_main_loop('<html>unexpected source</html>')

if __name__ == '__main__':
    unittest.main()
