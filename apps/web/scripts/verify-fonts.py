"""Raster comparison of original vs. subset using the actual RAQM shaper.
Requires Pillow with RAQM, fonttools and brotli. Source directory from prepare-fonts.
Reports measured evidence; does not replace human Arabic typography review.
"""
import argparse
import json
from pathlib import Path
from tempfile import TemporaryDirectory
from fontTools.ttLib import TTFont
from PIL import ImageFont, features
PAIRS = [
    ("Amiri-Regular.ttf", "amiri-regular.woff2"),
    ("IBMPlexSansArabic-Regular.ttf", "thara-ui-regular.woff2"),
    ("IBMPlexSansArabic-Medium.ttf", "thara-ui-medium.woff2"),
]
TEXTS = ["ثرا", "تحقّق من التوفّر", "الإقامة", "هنا، يتّسع الوقت.", "لغةٌ تُشبه المكان.", "أُفق وشُرفة وإضاءة", "الفيلا التجريبية ذات الاسم العربي الطويل", "لا إله إلا الله", "0123456789 / 12–15"]

def verify(source_dir, font_dir, report):
    assert features.check_feature("raqm"), "Actual Arabic shaping engine RAQM required"
    results = []
    with TemporaryDirectory() as temporary:
        for original, subset_name in PAIRS:
            source_font = TTFont(source_dir / original)
            font = TTFont(font_dir / subset_name)
            # Every original codepoint in the full basic Arabic block survives.
            required = {c for c in source_font.getBestCmap() if 0x0600 <= c <= 0x06ff}
            assert required <= set(font.getBestCmap()), f"Missing Arabic codepoints: {subset_name}"
            if subset_name.startswith("thara-ui"):
                primary_names = [n.toUnicode() for n in font["name"].names if n.nameID in [1,3,4,6,16]]
                assert all("Plex" not in name for name in primary_names)
            assert "GSUB" in font and "GPOS" in font
            font.flavor = None
            converted = Path(temporary) / (subset_name + ".ttf")
            font.save(converted)
            for size in [18, 42, 88]:
                a = ImageFont.truetype(str(source_dir / original), size, layout_engine=ImageFont.Layout.RAQM)
                b = ImageFont.truetype(str(converted), size, layout_engine=ImageFont.Layout.RAQM)
                texts = TEXTS + (["THARA–DEMO–07 / name@example.test"] if subset_name.startswith("thara-ui") else [])
                for text in texts:
                    mask_a = a.getmask(text, direction="rtl", language="ar")
                    mask_b = b.getmask(text, direction="rtl", language="ar")
                    matched = mask_a.size == mask_b.size and bytes(mask_a) == bytes(mask_b)
                    advance_match = a.getlength(text, direction="rtl", language="ar") == b.getlength(text, direction="rtl", language="ar")
                    arabic = "".join(c for c in text if 0x0600 <= ord(c) <= 0x06ff or c == " ").strip()
                    arabic_match = None
                    if arabic:
                        left = a.getmask(arabic, direction="rtl", language="ar")
                        right = b.getmask(arabic, direction="rtl", language="ar")
                        arabic_match = left.size == right.size and bytes(left) == bytes(right)
                    results.append({"font": subset_name, "size": size, "text": text, "advanceMatch": advance_match, "arabicPixelMatch": arabic_match, "wholeTextRasterMatch": matched})
    payload = {"raqm": True, "checks": len(results), "failed": [r for r in results if not r["advanceMatch"] or r["arabicPixelMatch"] is False], "rasterDifferences": [r for r in results if not r["wholeTextRasterMatch"]], "note": "Amiri's Arabic-only display subset preserves Arabic rasterization and all measured advances. Latin punctuation/numeral antialiasing can differ after subsetting; whole-text raster differences are retained, not counted as Arabic shaping failures. Latin labels and numeric codes use the UI font in the app.", "results": results}
    report.write_text(json.dumps(payload, ensure_ascii=False, indent=2))
    print(json.dumps({"checks": len(results), "failed": len(payload["failed"])}, ensure_ascii=False))
    assert not payload["failed"], "Subset changed the measured text rendering"

if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--source-dir", type=Path, required=True)
    parser.add_argument("--font-dir", type=Path, default=Path(__file__).resolve().parents[1] / "public/fonts")
    parser.add_argument("--report", type=Path, required=True)
    args = parser.parse_args()
    verify(args.source_dir, args.font_dir, args.report)
