"""R05 private art-directed derivatives. Original pixels only; no retouch/generation."""
import hashlib
import json
import os
from pathlib import Path
from PIL import Image, ImageOps

if os.environ.get('THARA_PREVIEW_ONLY') != '1':
    raise SystemExit('Private preview opt-in required')
root = Path(__file__).resolve().parents[3]
output = Path(os.environ.get('THARA_MEDIA_OUT', root / 'apps/web/public/preview-media'))
output.mkdir(parents=True, exist_ok=True)
variants = [
    # slot, source, filename, output size, crop center (normalized)
    ('H03-place-wide', 'IMG_6885.webp', 'place-rf-wide-1440.webp', (1440, 900), (.50, .44)),
    ('H03-place-wide', 'IMG_6885.webp', 'place-rf-wide-960.webp', (960, 600), (.50, .44)),
    ('H03-place-wide', 'IMG_6885.webp', 'place-rf-mobile-780.webp', (780, 975), (.50, .45)),
    ('H03-place-wide', 'IMG_6885.webp', 'place-rf-mobile-576.webp', (576, 720), (.50, .45)),
    ('H03-place-detail', 'IMG_6884.webp', 'place-detail-480.webp', (480, 640), (.28, .38)),
    ('H03-place-detail', 'IMG_6884.webp', 'place-detail-320.webp', (320, 427), (.28, .38)),
]
records = []
for slot, source_name, name, size, center in variants:
    source = root / 'assets' / source_name
    original = ImageOps.exif_transpose(Image.open(source)).convert('RGB')
    w, h = original.size
    # Detail isolates the real umbrella and its meeting with the wall.
    scale = .56 if 'detail' in slot else 1
    cw, ch = w * scale, w * scale * size[1] / size[0]
    if ch > h:
        ch, cw = h * scale, h * scale * size[0] / size[1]
    left = max(0, min(w - cw, center[0] * w - cw / 2))
    top = max(0, min(h - ch, center[1] * h - ch / 2))
    crop = tuple(round(v) for v in (left, top, left + cw, top + ch))
    target = output / name
    original.crop(crop).resize(size, Image.Resampling.LANCZOS).save(target, 'WEBP', quality=83, method=6)
    records.append({
        'slot': slot, 'source': 'assets/' + source_name,
        'sourceSha256': hashlib.sha256(source.read_bytes()).hexdigest(),
        'sourceSize': [w, h], 'crop': crop, 'file': name,
        'width': size[0], 'height': size[1], 'bytes': target.stat().st_size,
        'sha256': hashlib.sha256(target.read_bytes()).hexdigest(),
    })
manifest = {
    'phase': 'R05-REFINEMENT', 'status': 'temporary-preview',
    'location': 'Jericho, owner-confirmed in current R05 reply',
    'permission': 'Owner explicitly confirmed permitted use of IMG_6884.webp and IMG_6885.webp',
    'villaIdentity': 'unassigned; no attribution to A/B/C/D',
    'edits': 'original pixel crop and resize only; no replacement, retouch, filters or generated property details',
    'variants': records,
}
(output / 'place-media-manifest.json').write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + '\n')
print([(r['file'], r['bytes']) for r in records])
