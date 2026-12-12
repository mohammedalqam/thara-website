"""Generate the homepage WebP crops from the sources in src/home-media.json."""

import json
from pathlib import Path

from PIL import Image, ImageOps

root = Path(__file__).resolve().parents[1]
assets = root / "assets"
output = assets / "home-2027"
output.mkdir(parents=True, exist_ok=True)
media = json.loads((root / "src/home-media.json").read_text(encoding="utf-8"))

for name, crop in media["images"].items():
    with Image.open(assets / crop["source"]) as source:
        image = ImageOps.exif_transpose(source).convert("RGB")
        image = ImageOps.fit(image, tuple(crop["size"]), Image.Resampling.LANCZOS,
                             centering=tuple(crop["center"]))
        image.save(output / f"{name}.webp", quality=crop.get("quality", 81), method=6)

share_dir = assets / "share-2027"
share_dir.mkdir(exist_ok=True)
cover = media["images"]["hero-wide"]
with Image.open(assets / cover["source"]) as source:
    image = ImageOps.exif_transpose(source).convert("RGB")
    share = ImageOps.fit(image, (1200, 630), Image.Resampling.LANCZOS, centering=tuple(cover["center"]))
    share.save(share_dir / "thara.jpg", quality=83, optimize=True, progressive=True)
