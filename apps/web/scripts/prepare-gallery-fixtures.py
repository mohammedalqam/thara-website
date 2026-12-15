"""Private original-photo derivatives, no retouching or invented detail. Requires Pillow."""
import hashlib
import json
import os
from pathlib import Path
from PIL import Image, ImageOps

if os.environ.get("THARA_PREVIEW_ONLY") != "1":
    raise SystemExit("Only authorized in private preview: THARA_PREVIEW_ONLY=1")
repo = Path(__file__).resolve().parents[3]
dest = repo / "apps/web/public/preview-media"
dest.mkdir(parents=True, exist_ok=True)
rows = [("threshold", "IMG_4597.webp", .48), ("passage", "IMG_4621.webp", .54),
        ("gathering", "IMG_4623.webp", .57), ("rest", "IMG_4614.webp", .58),
        ("detail", "IMG_6883.webp", .44)]
manifest = {"status": "private-owner-authorized-fixtures-not-A", "retouching": False, "images": []}
for key, name, focal_y in rows:
    source = repo / "assets" / name
    original = ImageOps.exif_transpose(Image.open(source)).convert("RGB")
    variants = []
    for suffix, size, quality, budget in [
        ("1440", (1440, 960), 84, 250000), ("960", (960, 640), 84, 250000),
        ("800", (800, 1000), 83, 150000), ("480", (480, 600), 83, 150000),
        ("thumb", (96, 72), 80, 20000),
        ("expanded", (1350, 1800), 88, 800000),
    ]:
        image = original.copy()
        if suffix == "expanded":
            image.thumbnail(size, Image.Resampling.LANCZOS)
        else:
            image = ImageOps.fit(image, size, Image.Resampling.LANCZOS, centering=(.5, focal_y))
        path = dest / f"gallery-{key}-{suffix}.webp"
        image.save(path, "WEBP", quality=quality, method=6)
        data = path.read_bytes()
        if len(data) > budget:
            raise SystemExit(f"Budget exceeded: {path.name} {len(data)} > {budget}")
        variants.append({"file": path.name, "width": image.width, "height": image.height,
                         "bytes": len(data), "budget": budget, "sha256": hashlib.sha256(data).hexdigest()})
    manifest["images"].append({"id": key, "source": name, "sourceSha256": hashlib.sha256(source.read_bytes()).hexdigest(),
                               "original": list(original.size), "focal": [.5, focal_y], "variants": variants})
target = repo / "docs/thara/evidence/r07"
target.mkdir(parents=True, exist_ok=True)
(target / "gallery-media-manifest.json").write_text(json.dumps(manifest, indent=2) + "\n")
print(json.dumps({"images": len(rows), "variants": sum(len(i["variants"]) for i in manifest["images"]),
                  "bytes": sum(v["bytes"] for i in manifest["images"] for v in i["variants"])}))
