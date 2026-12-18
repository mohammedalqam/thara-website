"""Generate only private preview derivatives for R15; no original is modified."""
import os
from pathlib import Path
from PIL import Image, ImageOps

if os.environ.get("THARA_PREVIEW_ONLY") != "1":
    raise SystemExit("Authorized private preview only: THARA_PREVIEW_ONLY=1")
repo = Path(__file__).resolve().parents[3]
dest = repo / "apps/web/public/preview-media"
dest.mkdir(parents=True, exist_ok=True)
sources = {
    "gathering": ("IMG_4623.webp", .62), "room": ("IMG_4614.webp", .60),
    "kitchen": ("IMG_4622.webp", .60), "arches": ("IMG_4601.webp", .57),
    "threshold": ("IMG_4597.webp", .48), "water": ("IMG_4600.webp", .63),
    "courtyard": ("IMG_4596.webp", .55),
}
# Exact recipe hero/story/detail derivatives, deduplicated.
recipes = [
    ("gathering", (16, 9), (4, 3)), ("room", (3, 4), (3, 4)),
    ("gathering", (16, 10), (16, 10)), ("room", (4, 3), (4, 3)),
    ("kitchen", (4, 3), (4, 3)), ("arches", (3, 4), (4, 5)),
    ("threshold", (3, 4), (3, 4)), ("water", (4, 3), (4, 3)),
    ("courtyard", (4, 3), (4, 3)),
]

def original(key):
    name, y = sources[key]
    with Image.open(repo / "assets" / name) as opened:
        return ImageOps.exif_transpose(opened).convert("RGB"), y

def save(image, target, budget, compact=False):
    qualities = (85, 82, 79, 76, 73, 70, 67, 64, 61, 58) if compact else (85, 82, 79, 76, 73, 70)
    for quality in qualities:
        image.save(target, "WEBP", quality=quality, method=6)
        if target.stat().st_size <= budget:
            print(f"{target.name}: {image.size}, {target.stat().st_size} bytes")
            return
    target.unlink(missing_ok=True)
    raise SystemExit(f"Budget unmet: {target.name}")

def variants(key, prefix, desktop, mobile, compact=False, album=False):
    image, y = original(key)
    targets = (
        [(1440, desktop, 210000), (960, desktop, 125000), (640, desktop, 80000), (800, mobile, 100000), (480, mobile, 65000)]
        if compact else [(1440, desktop, 250000), (960, desktop, 250000), (800, mobile, 150000), (480, mobile, 150000)]
    )
    if album:
        targets = [(1440, desktop, 185000), (960, desktop, 95000), (640, desktop, 65000), (800, mobile, 80000), (480, mobile, 50000)]
    for width, ratio, budget in targets:
        size = (width, round(width * ratio[1] / ratio[0]))
        crop = ImageOps.fit(image, size, Image.Resampling.LANCZOS, centering=(.5, y))
        save(crop, dest / f"{prefix}-{width}.webp", budget, compact=compact)

for key, desktop, mobile in recipes:
    prefix = f"detail-r15-{key}-{desktop[0]}x{desktop[1]}-{mobile[0]}x{mobile[1]}"
    variants(key, prefix, desktop, mobile, compact=key in ("arches", "threshold", "water"))
for key in sources:
    prefix = f"r15-gallery-{key}"
    variants(key, prefix, (3, 2), (4, 5))
    image, y = original(key)
    thumb = ImageOps.fit(image, (96, 72), Image.Resampling.LANCZOS, centering=(.5, y))
    save(thumb, dest / f"{prefix}-thumb.webp", 20000)
    image.thumbnail((1440, 1920), Image.Resampling.LANCZOS)
    save(image, dest / f"{prefix}-expanded.webp", 600000)

# B04 only: true 4:3 derivatives (not an extra crop of C/D gallery media).
for key in ("gathering", "room", "kitchen"):
    variants(key, f"r15-b-gallery-{key}", (4, 3), (4, 3))

# C-V04: V10 horizontal desktop frame; preserve native portrait on small screens.
for key in ("arches", "threshold", "water"):
    variants(key, f"r15-c-gallery-{key}", (4, 3), (3, 4), compact=True)

# D-only derivatives: preserve existing B/C assets even for unverified shared originals.
for key, desktop, mobile in (("courtyard", (4,3), (4,3)), ("room", (3,4), (3,4)), ("kitchen", (4,3), (4,3))):
    prefix = f"detail-r15-d-{key}-{desktop[0]}x{desktop[1]}-{mobile[0]}x{mobile[1]}"
    variants(key, prefix, desktop, mobile, compact=True, album=True)
for key in ("courtyard", "kitchen", "room"):
    variants(key, f"r15-d-gallery-{key}", (4,3), (4,3), compact=True, album=True)
