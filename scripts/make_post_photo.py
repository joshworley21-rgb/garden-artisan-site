#!/usr/bin/env python3
"""Make a Google-post photo from one of Josh's job photos.

    python3 scripts/make_post_photo.py <photo> <name>

Writes public/assets/posts/<name>.jpg: EXIF (including GPS) stripped, turned
the right way up, longest side 1200px, JPEG quality 82. Prints the path to put
in posts.json as "image". Google only accepts JPG/PNG (10 KB to 5 MB,
at least 250px), which this always meets.
"""
import re
import sys
from pathlib import Path

from PIL import Image, ImageOps

if len(sys.argv) != 3:
    sys.exit(__doc__)
src, name = sys.argv[1], sys.argv[2]
if not re.fullmatch(r'[a-z0-9-]+', name):
    sys.exit('Name must be lowercase letters, numbers and hyphens, e.g. pergola-dec-2026')

out_dir = Path(__file__).resolve().parent.parent / 'public' / 'assets' / 'posts'
out_dir.mkdir(parents=True, exist_ok=True)
out = out_dir / f'{name}.jpg'

img = ImageOps.exif_transpose(Image.open(src)).convert('RGB')
img.thumbnail((1200, 1200))
# A fresh image with only the pixels, so no metadata travels with it.
clean = Image.new('RGB', img.size)
clean.paste(img)
clean.save(out, 'JPEG', quality=82, optimize=True, progressive=True)
print(f'/assets/posts/{name}.jpg  ({img.width}x{img.height}, {out.stat().st_size // 1024} KB)')
