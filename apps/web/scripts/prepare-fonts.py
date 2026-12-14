"""Reproduce R02 web fonts. Run with fonttools[woff] 4.61.1 and brotli 1.2.1.

python scripts/prepare-fonts.py --source-dir /isolated/path
Downloads pinned, SHA-256-verified OFL sources into source-dir (never runtime).
No site build or user session needs Python or network font access.
"""
import argparse
import hashlib
from pathlib import Path
from urllib.request import urlopen
from fontTools import subset

UPSTREAM = "97b86ff6f36da243cc5de16185f9e82eebec2970"
BASE = f"https://raw.githubusercontent.com/google/fonts/{UPSTREAM}/ofl/"
SOURCES = [
    ("amiri", "Amiri-Regular.ttf", "ab391c4147d054c48976e98322ad0eefe1427aa0e0502a12a4c75d80a70cfcd7", "amiri-regular.woff2"),
    ("ibmplexsansarabic", "IBMPlexSansArabic-Regular.ttf", "6f611412270a132bbac838da9259d4c68569b4175f3b3b8fa3fa36a30b56dab9", "thara-ui-regular.woff2"),
    ("ibmplexsansarabic", "IBMPlexSansArabic-Medium.ttf", "b8363ab9f733dfa4f8e96b8b2102c24b5cf4110fb96d1d3d9a9412f6fb49cf74", "thara-ui-medium.woff2"),
]
UI_FEATURES = ["ccmp", "locl", "isol", "init", "medi", "fina", "rlig", "calt", "liga", "clig", "mark", "mkmk", "curs", "kern", "dist", "rtla", "rtlm", "rclt"]
UI_UNICODE = "0000-00FF,0300-036F,0600-06FF,2000-206F,20A0-20CF,2190-2193,2212,FEFF,FFFD"
DISPLAY_UNICODE = "0020-0040,005B-0060,007B-007E,00A0,0300-036F,0600-06FF,2000-206F,20A0-20CF,2190-2193,2212,FEFF,FFFD"

def build(source_dir, output_dir):
    source_dir.mkdir(parents=True, exist_ok=True)
    output_dir.mkdir(parents=True, exist_ok=True)
    for family, filename, digest, output in SOURCES:
        source = source_dir / filename
        if not source.exists():
            source.write_bytes(urlopen(BASE + family + "/" + filename, timeout=30).read())
        if hashlib.sha256(source.read_bytes()).hexdigest() != digest:
            raise ValueError(f"Unexpected source hash: {filename}")
        options = subset.Options()
        options.flavor = "woff2"
        options.notdef_outline = True
        is_ui = family == "ibmplexsansarabic"
        if is_ui:
            options.layout_features = UI_FEATURES
        font = subset.load_font(str(source), options)
        font.recalcTimestamp = False
        if is_ui:
            # OFL reserved name "Plex": modified web subset gets a distinct
            # internal/distribution name. Outlines and weights remain IBM's.
            style = "Medium" if "Medium" in filename else "Regular"
            replacements = {1: "THARA UI Preview", 2: style, 3: f"THARAUI-R02-{style}", 4: f"THARA UI Preview {style}", 6: f"THARAUI-Preview-{style}", 16: "THARA UI Preview", 17: style, 21: "THARA UI Preview", 22: style}
            for record in font["name"].names:
                if record.nameID in replacements:
                    record.string = replacements[record.nameID].encode(record.getEncoding())
        processor = subset.Subsetter(options=options)
        processor.populate(unicodes=subset.parse_unicodes(UI_UNICODE if is_ui else DISPLAY_UNICODE))
        processor.subset(font)
        target = output_dir / output
        subset.save_font(font, str(target), options)
        print(output, target.stat().st_size, hashlib.sha256(target.read_bytes()).hexdigest())

if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--source-dir", type=Path, required=True)
    parser.add_argument("--output-dir", type=Path, default=Path(__file__).resolve().parents[1] / "public/fonts")
    args = parser.parse_args()
    build(args.source_dir, args.output_dir)
