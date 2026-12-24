"""Writes the image-rendering filter reftests and their references.

Each reference is computed as the spec's Resampling section says. box, bilinear, bicubic, and lanczos use Pillow's
Image.resize() on 32-bit float images (mode "F"), which uses the same kernels, widening, and edge rule, and keeps full
precision between its two passes. Colors are converted to the interpolation color space and premultiplied by alpha
first, and converted back, clamped, and rounded last. nearest-neighbor is computed directly; see nearest().

    pip install pillow
    python image-rendering/tests/support/generate.py
"""

import base64
import io
import math
import pathlib
import random

from PIL import Image

TESTS = pathlib.Path(__file__).resolve().parent.parent
SPEC = 'https://arronei.github.io/CSS-Additions/image-rendering/spec/'
FILTERS = {'nearest-neighbor': Image.NEAREST, 'box': Image.BOX, 'bilinear': Image.BILINEAR,
           'bicubic': Image.BICUBIC, 'lanczos': Image.LANCZOS}


def to_linear(v):
    return v / 12.92 if abs(v) <= 0.04045 else math.copysign(((abs(v) + 0.055) / 1.055) ** 2.4, v)


def to_gamma(v):
    return v * 12.92 if abs(v) <= 0.0031308 else math.copysign(1.055 * abs(v) ** (1 / 2.4) - 0.055, v)


def pixels(image):
    get = getattr(image, 'get_flattened_data', None) or image.getdata
    return list(get())


def nearest(image, size):
    """nearest-neighbor, with exact integer arithmetic: pixel floor((i + 0.5) * n / m). Pillow's NEAREST uses fixed-point
    coordinates, and when a center falls exactly on a pixel edge it can pick the pixel before."""
    (w, h), (m, k) = image.size, size
    source = pixels(image.convert('RGBA'))
    result = Image.new('RGBA', size)
    result.putdata([source[((2 * y + 1) * h // (2 * k)) * w + (2 * x + 1) * w // (2 * m)]
                    for y in range(k) for x in range(m)])
    return result


def resample(image, size, filter, space='srgb'):
    """The spec's result of drawing `image` at `size` device pixels, with no offset."""
    if filter == 'nearest-neighbor':
        return nearest(image, size)
    into, back = (to_linear, to_gamma) if space == 'srgb-linear' else (lambda v: v, lambda v: v)
    channels = [[], [], [], []]
    for r, g, b, a in pixels(image.convert('RGBA')):
        alpha = a / 255
        for i, v in enumerate((r, g, b)):
            channels[i].append(into(v / 255) * alpha)
        channels[3].append(alpha)
    out = []
    for values in channels:
        plane = Image.new('F', image.size)
        plane.putdata(values)
        out.append(pixels(plane.resize(size, FILTERS[filter])))
    result = []
    for r, g, b, a in zip(*out):
        a = min(1, max(0, a))
        if not a:
            result.append((0, 0, 0, 0))
            continue
        color = [math.floor(255 * min(1, max(0, back(v / a))) + 0.5) for v in (r, g, b)]
        result.append((*color, math.floor(255 * a + 0.5)))
    image = Image.new('RGBA', size)
    image.putdata(result)
    return image


def noise(width, height, seed):
    rand = random.Random(seed)
    image = Image.new('RGBA', (width, height))
    image.putdata([(rand.randrange(256), rand.randrange(256), rand.randrange(256), 255)
                   for _ in range(width * height)])
    return image


def stripes(size):
    """One-pixel rows of black and white. Averaged in linear light they are rgb(188, 188, 188), and in sRGB 128."""
    image = Image.new('RGBA', (size, size))
    image.putdata([(255, 255, 255, 255) if y % 2 else (0, 0, 0, 255) for y in range(size) for _ in range(size)])
    return image


def holes(size, seed):
    """Opaque colors on a checkerboard, and between them transparent pixels whose colors must not show."""
    rand = random.Random(seed)
    image = Image.new('RGBA', (size, size))
    image.putdata([(rand.randrange(256), rand.randrange(256), rand.randrange(256), 255 if (x + y) % 2 else 0)
                   for y in range(size) for x in range(size)])
    return image


def data_url(image):
    buffer = io.BytesIO()
    image.save(buffer, 'PNG', optimize=True)
    return 'data:image/png;base64,' + base64.b64encode(buffer.getvalue()).decode('ascii')


SHRINK = noise(24, 24, 1)
ENLARGE = noise(8, 8, 2)
WIDE = noise(24, 12, 3)

# name: (title, assert, source, value, size, reference image, spec anchor, reference name, extra CSS, markup)
CASES = {}


def case(name, title, claim, source, value, size, expected, anchor='resampling', ref=None, css='', markup=None):
    CASES[name] = dict(title=title, claim=claim, source=source, value=value, size=size, expected=expected,
                       anchor=anchor, ref=ref or f'{name}-ref.html', css=css, markup=markup)


for name, source, size, how in [
    ('nearest-neighbor-shrink', SHRINK, (8, 8), 'shrunk to a third takes the pixel each device pixel\'s center falls in, and blends nothing'),
    ('nearest-neighbor-enlarge', ENLARGE, (20, 20), 'enlarged 2.5 times repeats pixels two or three times, and blends nothing'),
    ('box-shrink', SHRINK, (8, 8), 'shrunk to a third averages each 3 by 3 block of pixels'),
    ('box-enlarge', ENLARGE, (20, 20), 'enlarged 2.5 times is the same as nearest-neighbor'),
    ('bilinear-enlarge', ENLARGE, (24, 24), 'enlarged 3 times interpolates with a triangle filter'),
    ('bilinear-shrink', SHRINK, (10, 10), 'shrunk to 10/24 widens the triangle filter, so every pixel counts'),
    ('bicubic-enlarge', ENLARGE, (24, 24), 'enlarged 3 times uses the Catmull-Rom cubic'),
    ('bicubic-shrink', SHRINK, (10, 10), 'shrunk to 10/24 widens the Catmull-Rom cubic'),
    ('lanczos-enlarge', ENLARGE, (20, 20), 'enlarged 2.5 times uses a 3-lobe Lanczos filter'),
    ('lanczos-shrink', SHRINK, (10, 10), 'shrunk to 10/24 widens the 3-lobe Lanczos filter'),
]:
    filter = name.rsplit('-', 1)[0]
    case(name, f'{filter}, {name.rsplit("-", 1)[1]}', f'An image with image-rendering: {filter} {how}.',
         source, filter, size, resample(source, size, filter), anchor='one-axis')

case('srgb-linear', 'box in srgb-linear', 'Black and white rows shrunk to half with "box in srgb-linear" average in '
     'linear light, to rgb(188, 188, 188), not to the darker rgb(128, 128, 128) of sRGB.',
     stripes(16), 'box in srgb-linear', (8, 8), resample(stripes(16), (8, 8), 'box', 'srgb-linear'), anchor='resampling')

case('premultiplied', 'bilinear with transparent pixels', 'Enlarging with bilinear blends colors premultiplied by '
     'alpha, so the colors of transparent pixels don\'t show.',
     holes(6, 4), 'bilinear', (18, 18), resample(holes(6, 4), (18, 18), 'bilinear'), anchor='resampling')

cover = resample(WIDE, (16, 8), 'lanczos')
case('object-fit-cover', 'lanczos with object-fit: cover', 'An image cropped by object-fit: cover is resampled as a '
     'whole, so pixels cut off at the sides are still neighbors of the ones shown.',
     WIDE, 'lanczos', (8, 8), cover.crop((4, 0, 12, 8)), css='object-fit: cover;')

case('background', 'box on a background image', 'A filter keyword applies to background images, not only to img.',
     SHRINK, 'box', (8, 8), None, ref='box-shrink-ref.html', anchor='property',
     markup=lambda url: f'<div style="position: absolute; left: 10px; top: 10px; width: 8px; height: 8px; '
                        f'image-rendering: box; background: url({url}) 0 0 / 8px 8px no-repeat"></div>')

case('inherited', 'box, inherited', 'image-rendering is inherited, so a filter keyword on a parent applies to an img '
     'in it.', SHRINK, 'box', (8, 8), None, ref='box-shrink-ref.html', anchor='property',
     markup=lambda url: f'<div style="image-rendering: box"><img alt="" src="{url}" style="position: absolute; '
                        f'left: 10px; top: 10px; width: 8px; height: 8px"></div>')

TEST = '''<!doctype html>
<html class="reftest-wait">
<meta charset="utf-8">
<title>image-rendering: {title}</title>
<link rel="help" href="{spec}#{anchor}">
<link rel="match" href="{ref}">
<meta name="assert" content="{claim}">
{fuzzy}<script src="support/settle.js"></script>
<style>
  body {{ margin: 0; background: white; }}
  img {{ position: absolute; left: 10px; top: 10px; width: {w}px; height: {h}px; image-rendering: {value}; {css}}}
</style>
<body>
{markup}
'''

REF = '''<!doctype html>
<meta charset="utf-8">
<title>image-rendering: {title}, reference</title>
<style>
  body {{ margin: 0; background: white; }}
  img {{ position: absolute; left: 10px; top: 10px; }}
</style>
<body>
<img alt="" src="{url}">
'''

EXACT = {'nearest-neighbor-shrink', 'nearest-neighbor-enlarge', 'box-enlarge'}

for name, c in CASES.items():
    w, h = c['size']
    url = data_url(c['source'])
    # Rounding allows a difference of 1. With transparency, the reference is also premultiplied when it's decoded.
    most = 2 if name == 'premultiplied' else 1
    fuzzy = '' if name in EXACT else f'<meta name="fuzzy" content="maxDifference=0-{most};totalPixels=0-{w * h}">\n'
    markup = c['markup'](url) if c['markup'] else f'<img alt="" src="{url}">'
    (TESTS / f'image-rendering-{name}.html').write_text(TEST.format(
        title=c['title'], spec=SPEC, anchor=c['anchor'], ref=f'image-rendering-{c["ref"]}', claim=c['claim'],
        fuzzy=fuzzy, w=w, h=h, value=c['value'], css=c['css'] and c['css'] + ' ', markup=markup),
        encoding='utf-8', newline='\n')
    if c['expected'] is not None:
        (TESTS / f'image-rendering-{c["ref"]}').write_text(REF.format(title=c['title'], url=data_url(c['expected'])),
                                                           encoding='utf-8', newline='\n')
    print(f'image-rendering-{name}.html')
