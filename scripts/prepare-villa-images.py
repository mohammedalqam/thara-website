"""Generate responsive, metadata-free detail gallery previews with Pillow."""

import json
import subprocess
from collections import defaultdict
from pathlib import Path

from PIL import Image, ImageOps

root = Path(__file__).resolve().parents[1]
assets = root / "assets"
output = assets / "villas-2027"
output.mkdir(parents=True, exist_ok=True)
share_dir = assets / "share-2027"
share_dir.mkdir(exist_ok=True)
villas = json.loads(subprocess.check_output([
    "node", "--input-type=module", "-e",
    'import { villas } from "./src/public-villas.js"; console.log(JSON.stringify(villas));',
], cwd=root))

photos = {photo["file"] for villa in villas for photo in villa["photos"]}
cover_slugs = defaultdict(list)
for villa in villas:
    if villa["photos"]:
        cover_slugs[villa["photos"][0]["file"]].append(villa["slug"])
for file in sorted(photos):
    with Image.open(assets / file) as source:
        base = ImageOps.exif_transpose(source).convert("RGB")
        stem = Path(file).stem
        preview = ImageOps.fit(base, (640, 480), Image.Resampling.LANCZOS, centering=(.50, .48))
        preview.save(output / f"{stem}-preview.webp", quality=78, method=6)
        if cover_slugs[file]:
            wide = ImageOps.fit(base, (1120, 700), Image.Resampling.LANCZOS, centering=(.50, .44))
            wide.save(output / f"{stem}-wide.webp", quality=81, method=6)
            share = ImageOps.fit(base, (1200, 630), Image.Resampling.LANCZOS, centering=(.50, .44))
            for slug in cover_slugs[file]:
                share.save(share_dir / f"{slug}.jpg", quality=83, optimize=True, progressive=True)
