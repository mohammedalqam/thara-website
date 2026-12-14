"""Measure WCAG text contrast under exact browser-rendered glyph coverage.

Input captures use the current layout, an all-white media underlay, and one
magenta text mask per selector. White gives the highest possible luminance
behind the dark reading field; property-image pixels are never inferred.
"""

import json
import math
import os
from pathlib import Path

from PIL import Image

output = Path(os.environ.get("EVIDENCE_DIR", "/workspace/work/r04-refinement/evidence"))
data = json.loads((output / "contrast-regions.json").read_text())
results = []


def luminance(rgb):
    channels = [value / 255 for value in rgb]
    linear = [
        value / 12.92 if value <= 0.04045 else ((value + 0.055) / 1.055) ** 2.4
        for value in channels
    ]
    return sum(value * weight for value, weight in zip(linear, [0.2126, 0.7152, 0.0722]))


def contrast(first, second):
    first, second = luminance(first), luminance(second)
    return (max(first, second) + 0.05) / (min(first, second) + 0.05)


for viewport in data:
    width, height = viewport["width"], viewport["height"]
    base = Image.open(output / f"contrast-white-{width}.png").convert("RGB")
    masks = {
        selector: Image.open(output / f"contrast-mask-{width}-{index}.png").convert("RGB")
        for index, selector in enumerate(viewport["selectors"])
    }
    for region in viewport["regions"]:
        x, y, w, h = (region["rect"][key] for key in ["x", "y", "w", "h"])
        scores = []
        mask = masks[region["selector"]]
        for yy in range(max(0, math.floor(y)), min(height, math.ceil(y + h))):
            for xx in range(max(0, math.floor(x)), min(width, math.ceil(x + w))):
                background, ink = base.getpixel((xx, yy)), mask.getpixel((xx, yy))
                magenta = [255, 0, 255]
                channel = max(range(3), key=lambda i: abs(magenta[i] - background[i]))
                delta = magenta[channel] - background[channel]
                if not delta:
                    continue
                alpha = (ink[channel] - background[channel]) / delta
                matches_mask = all(
                    abs(ink[i] - (background[i] + alpha * (magenta[i] - background[i]))) < 4
                    for i in range(3)
                )
                # Avoid counting non-text/background noise as glyph coverage.
                if 0.1 < alpha <= 1.03 and matches_mask:
                    scores.append(contrast(region["foreground"], background))
        measured = min(scores) if scores else None
        results.append({
            "width": width,
            "selector": region["selector"],
            "text": region["text"],
            "minimumRequired": region["minimum"],
            "measuredMinimum": measured,
            "inkPixels": len(scores),
            "pass": bool(scores) and measured >= region["minimum"],
        })

report = {
    "method": (
        "Browser-rendered worst-white underlay, exact magenta glyph masks at CSS1x; "
        "WCAG nominal foreground vs background under actual ink, >10% coverage. "
        "Large>=24px threshold3, small4.5. All frames bounded by white; "
        "no sampled property frames needed."
    ),
    "results": results,
}
(output / "refinement-contrast-results.json").write_text(
    json.dumps(report, ensure_ascii=False, indent=2) + "\n"
)
failures = [region for region in results if not region["pass"]]
print(f"Measured {len(results)} regions; failures: {failures}")
assert not failures, "Contrast gate failed"
