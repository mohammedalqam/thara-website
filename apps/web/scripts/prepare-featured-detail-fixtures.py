"""Prepare private R14 photo variants. Source images are not verified as A."""
import os
from pathlib import Path
from PIL import Image, ImageOps

if os.environ.get("THARA_PREVIEW_ONLY") != "1":
    raise SystemExit("Authorized private preview only: THARA_PREVIEW_ONLY=1")
repo = Path(__file__).resolve().parents[3]
dest = repo / "apps/web/public/preview-media"
dest.mkdir(parents=True, exist_ok=True)
rows = [
    ("a-hero", "IMG_4604.webp", (16, 10), (4, 5), .56),
    ("a-living", "IMG_4622.webp", (4, 3), (4, 3), .59),
    ("a-room", "IMG_4610.webp", (3, 4), (3, 4), .56),
    ("a-water", "IMG_4600.webp", (4, 3), (4, 3), .63),
]
for key, filename, desktop, mobile, y in rows:
    with Image.open(repo / "assets" / filename) as opened:
        original = ImageOps.exif_transpose(opened).convert("RGB")
    for width, ratio, budget in [
        (1440, desktop, 250000), (960, desktop, 250000),
        (800, mobile, 150000), (480, mobile, 150000),
    ]:
        size = (width, round(width * ratio[1] / ratio[0]))
        cropped = ImageOps.fit(original, size, Image.Resampling.LANCZOS, centering=(.5, y))
        target = dest / f"detail-{key}-{width}.webp"
        for quality in (85, 82, 79, 76, 73, 70):
            cropped.save(target, "WEBP", quality=quality, method=6)
            if target.stat().st_size <= budget:
                break
        else:
            target.unlink(missing_ok=True)
            raise SystemExit(f"Budget unmet: {target.name}")
        print(f"{target.name}: {cropped.size}, {target.stat().st_size} bytes")
