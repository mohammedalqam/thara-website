"""R19: reproduce the exact recorded original R12 derivatives; fail closed on drift."""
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
    ImageOps.fit(image,tuple(row["size"]),Image.Resampling.LANCZOS).save(path,"WEBP",quality=81,method=5)
    row["r19_bytes"]=path.stat().st_size
    row["r19_sha256"]=hashlib.sha256(path.read_bytes()).hexdigest()
    row["exact_match"]=row["r19_bytes"]==row["bytes"] and row["r19_sha256"]==row["sha256"]
    if not row["exact_match"]: raise SystemExit(f"Original derivative mismatch: {row['asset']}")
    print("EXACT",row["asset"],row["r19_sha256"])
(out/"r19-home-fixtures.json").write_text(json.dumps(rows,indent=2))
