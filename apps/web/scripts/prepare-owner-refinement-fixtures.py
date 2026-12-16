"""Private owner preview derivatives; no source photo or unrelated derivative is changed."""
import os
from pathlib import Path
from PIL import Image, ImageOps

if os.environ.get("THARA_PREVIEW_ONLY") != "1":
    raise SystemExit("Authorized private preview only")
repo = Path(__file__).resolve().parents[3]
dest = repo / "apps/web/public/preview-media"
dest.mkdir(parents=True, exist_ok=True)
for key, filename, y in [("architecture","IMG_4596.webp",.48), ("method","IMG_6884.webp",.52)]:
    with Image.open(repo / "assets" / filename) as opened:
        image = ImageOps.exif_transpose(opened).convert("RGB")
    for width, ratio, budget in [(1440,(3,2),180000),(960,(3,2),95000),(640,(3,2),65000),(800,(4,5),80000),(480,(4,5),50000)]:
        crop = ImageOps.fit(image,(width,round(width*ratio[1]/ratio[0])),Image.Resampling.LANCZOS,centering=(.5,y))
        target = dest / f"detail-owners-r16-{key}-{width}.webp"
        for quality in (85,82,79,76,73,70,67,64,61,58):
            crop.save(target,"WEBP",quality=quality,method=6)
            if target.stat().st_size <= budget:
                break
        else:
            target.unlink(missing_ok=True)
            raise SystemExit(f"Budget unmet: {target.name}")
        print(f"{target.name}: {crop.size}, {target.stat().st_size} bytes")
