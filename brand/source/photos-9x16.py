"""KreativID, 9:16 photo slides for TikTok photo mode and Snapchat: turns the kit images into 1080 x 1920 slides that TikTok's buttons and caption leave readable.

Usage: python photos-9x16.py <social dir>
  <social dir>: brand/social. Reads posts/*.png (4:5) and stories/*.png (9:16), writes photos-9x16/.
Needs Pillow (pip install pillow).

Each image is laid on a 1080 x 1920 canvas filled with its own background colour (every kit image has a plain
one-colour border, so the join cannot be seen). Its content is scaled down if needed and centred in the box that
TikTok leaves free: x 70 to 880 (the buttons take the right-hand side) and y 230 to 1460 (tabs at the top,
caption and account name at the bottom). Snapchat Stories can use these slides too.
"""
import sys
from pathlib import Path

from PIL import Image, ImageChops

W, H = 1080, 1920
BOX = (70, 230, 880, 1460)  # left, top, right, bottom


def background(im):
    """The most common colour of the image's 6-pixel border."""
    w, h = im.size
    counts = {}
    for box in ((0, 0, w, 6), (0, h - 6, w, h), (0, 0, 6, h), (w - 6, 0, w, h)):
        for n, c in im.crop(box).getcolors(1 << 20):
            counts[c] = counts.get(c, 0) + n
    return max(counts, key=counts.get)


def fit(src, dst):
    im = Image.open(src).convert('RGB')
    bg = background(im)
    diff = ImageChops.difference(im, Image.new('RGB', im.size, bg)).convert('L').point(lambda v: 255 if v > 12 else 0)
    left, top, right, bottom = diff.getbbox()
    bw, bh = right - left, bottom - top
    s = min(1.0, (BOX[2] - BOX[0]) / bw, (BOX[3] - BOX[1]) / bh)
    scaled = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
    # put the centre of the content on the centre of the free box
    cx, cy = (BOX[0] + BOX[2]) / 2, (BOX[1] + BOX[3]) / 2
    ox = round(cx - (left + bw / 2) * s)
    oy = round(cy - (top + bh / 2) * s)
    canvas = Image.new('RGB', (W, H), bg)
    canvas.paste(scaled, (ox, oy))
    canvas.save(dst, optimize=True)
    return s, (round(ox + left * s), round(oy + top * s), round(ox + right * s), round(oy + bottom * s))


def main():
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    social = Path(sys.argv[1])
    out = social / 'photos-9x16'
    out.mkdir(parents=True, exist_ok=True)
    for folder in ('posts', 'stories'):
        for src in sorted((social / folder).glob('*.png')):
            name = src.name if folder == 'posts' else f'story-{src.name}'
            s, content = fit(src, out / name)
            print(f'{name}: scale {s:.2f}, content {content}')


if __name__ == '__main__':
    main()
