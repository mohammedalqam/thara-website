"""Generate private R16 architectural derivatives. Never publish these as work proof."""
import os
from pathlib import Path
from PIL import Image, ImageOps

if os.environ.get("THARA_PREVIEW_ONLY") != "1":
    raise SystemExit("Authorized private preview only: THARA_PREVIEW_ONLY=1")
repo = Path(__file__).resolve().parents[3]
dest = repo / "apps/web/public/preview-media"
dest.mkdir(parents=True, exist_ok=True)

for key, source, y in [
    ("owners-architecture", "IMG_4596.webp", .48),
    ("owners-method", "IMG_6884.webp", .52),
]:
    with Image.open(repo / "assets" / source) as opened:
        image = ImageOps.exif_transpose(opened).convert("RGB")
    for width, ratio, budget in [
        (1440, (3, 2), 250000), (960, (3, 2), 250000),
        (800, (4, 5), 150000), (480, (4, 5), 150000),
    ]:
        target = dest / f"detail-{key}-{width}.webp"
        crop = ImageOps.fit(image, (width, round(width * ratio[1] / ratio[0])), Image.Resampling.LANCZOS, centering=(.5, y))
        for quality in (85, 82, 79, 76, 73, 70):
            crop.save(target, "WEBP", quality=quality, method=6)
            if target.stat().st_size <= budget:
                print(f"{target.name}: {crop.size}, {target.stat().st_size} bytes")
                break
        else:
            target.unlink(missing_ok=True)
            raise SystemExit(f"Budget unmet: {target.name}")
