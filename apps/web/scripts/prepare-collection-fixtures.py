"""R13 private preview only. Historical originals are not approved final property media."""
import os
from pathlib import Path
from PIL import Image, ImageOps

if os.environ.get("THARA_PREVIEW_ONLY") != "1":
    raise SystemExit("Set THARA_PREVIEW_ONLY=1 for an authorized private preview.")
repo = Path(__file__).resolve().parents[3]
dest = repo / "apps/web/public/preview-media"
dest.mkdir(parents=True, exist_ok=True)
rows = [
    ("featured", "IMG_4597.webp", (16, 10), (4, 5), .48),
    ("reef", "IMG_4623.webp", (4, 3), (4, 3), .57),
    ("anaqa", "IMG_4601.webp", (3, 4), (4, 5), .50),
    ("hudoo", "IMG_4596.webp", (16, 9), (4, 3), .48),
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
        path = dest / f"collection-{key}-{width}.webp"
        for quality in (85, 82, 79, 76, 73, 70):
            cropped.save(path, "WEBP", quality=quality, method=6)
            if path.stat().st_size <= budget:
                break
        else:
            path.unlink(missing_ok=True)
            raise SystemExit(f"Budget not met without lowering quality further: {path.name}")
        print(f"{path.name}: {cropped.width}x{cropped.height}, {path.stat().st_size} bytes")
