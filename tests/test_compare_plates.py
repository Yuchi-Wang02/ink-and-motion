import importlib.util
import pathlib
import unittest

from PIL import Image

source = pathlib.Path(__file__).resolve().parents[1]/"ink-and-motion/scripts/compare_plates.py"
spec = importlib.util.spec_from_file_location("compare_plates", source)
plates = importlib.util.module_from_spec(spec)
spec.loader.exec_module(plates)


class LocalEditTests(unittest.TestCase):
    def test_exact_counts_and_protected_region_leak(self):
        before = Image.new("RGB", (10, 10), "white")
        after = before.copy()
        after.paste("black", (1, 1, 3, 3))
        after.putpixel((9, 9), (0, 255, 255))
        report, _ = plates.inspect(before, after, (0, 0, .5, .5), 24)
        self.assertEqual(report["inside"], {"changed_pixels": 4, "total_pixels": 25, "changed_percent": 16.0})
        self.assertEqual(report["outside"]["changed_pixels"], 1)
        self.assertEqual(report["outside"]["total_pixels"], 75)

    def test_equal_threshold_is_ignored_and_full_box_has_no_outside_rate(self):
        before = Image.new("RGB", (2, 3), (100, 100, 100))
        after = Image.new("RGB", (2, 3), (100, 124, 100))
        report, _ = plates.inspect(before, after, (0, 0, 1, 1), 24)
        self.assertEqual(report["inside"]["changed_pixels"], 0)
        self.assertIsNone(report["outside"]["changed_percent"])

    def test_different_crops_require_alignment(self):
        with self.assertRaises(ValueError):
            plates.inspect(Image.new("RGB",(20,10)), Image.new("RGB",(19,10)), (0,0,1,1), 24)


if __name__ == "__main__":
    unittest.main()
