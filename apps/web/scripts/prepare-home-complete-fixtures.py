"""R19 reproduction of temporary R12 image derivatives from the recorded originals.
Crop coordinates were not archived; use centered crop, not claimed byte-identical.
"""
from PIL import Image, ImageOps
from pathlib import Path
import os,json,hashlib
if os.environ.get("THARA_PREVIEW_ONLY") != "1": raise SystemExit("Private preview only")
root=Path(__file__).resolve().parents[3]
out=root/"apps/web/public/preview-media"
out.mkdir(parents=True,exist_ok=True)
rows=json.loads((root/"docs/thara/evidence/home/assets.json").read_text())
for row in rows:
    image=ImageOps.exif_transpose(Image.open(root/"assets"/row["source"])).convert("RGB")
    path=out/row["asset"]
    ImageOps.fit(image,tuple(row["size"]),Image.Resampling.LANCZOS).save(path,"WEBP",quality=83,method=6)
    row["r19_bytes"]=path.stat().st_size
    row["r19_sha256"]=hashlib.sha256(path.read_bytes()).hexdigest()
(out/"r19-home-fixtures.json").write_text(json.dumps(rows,indent=2))
