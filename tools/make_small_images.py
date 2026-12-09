"""Make lighter copies of the work photos for phones and normal screens.

For every src/images/works/<name>.jpg this writes src/images/works/sm/<name>.webp
(longest side 1200px, WebP quality 75), unless it already exists.
The site uses the small copy when it exists and falls back to the original.
Run from the repository root:  python3 tools/make_small_images.py
"""
import glob
import os

from PIL import Image

SRC = "src/images/works"
OUT = os.path.join(SRC, "sm")
os.makedirs(OUT, exist_ok=True)
made = 0
for path in sorted(glob.glob(os.path.join(SRC, "*.jpg"))):
    out = os.path.join(OUT, os.path.splitext(os.path.basename(path))[0] + ".webp")
    if os.path.exists(out):
        continue
    im = Image.open(path).convert("RGB")
    im.thumbnail((1200, 1200), Image.LANCZOS)
    im.save(out, "WEBP", quality=75, method=6)
    made += 1
print(f"made {made} small images")
