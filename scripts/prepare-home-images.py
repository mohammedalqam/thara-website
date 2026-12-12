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
        image.save(output / f"{name}.webp", quality=81, method=6)
