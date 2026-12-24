"""Writes the image-rendering reftests whose references Pillow can't make, and generate.py's, which it imports.

generate.py makes the first tests, with Pillow. The tests here need other color spaces, offsets, transforms, or images
that a property other than `src` draws, so spec_model.py computes their references directly from the spec's formulas.
Before anything is written, check_model() makes sure that it agrees with Pillow wherever Pillow computes the same thing.

The media files that need an encoder (noise.webm, stripes.jpg, and oriented.jpg) are committed, and are made again only
with --media, because another version of the encoder writes other bytes. noise.webm needs ffmpeg.

    pip install pillow
    python image-rendering/tests/support/generate_more.py [--media]
"""

import base64
import html
import io
import math
import random
import struct
import subprocess
import sys
import tempfile
import zlib
from fractions import Fraction as F
from pathlib import Path

from PIL import Image, ImageOps

import spec_model as model
from generate import ENLARGE, FILTERS, SHRINK, SPEC, TESTS, WIDE, data_url, holes, noise, pixels, stripes
from generate import resample as pillow_resample

SUPPORT = TESTS / 'support'


# --- Images ----------------------------------------------------------------------------------------------------------

def rows_of(image):
    flat, w = pixels(image.convert('RGBA')), image.width
    return [flat[i:i + w] for i in range(0, len(flat), w)]


def to_image(rows):
    image = Image.new('RGBA', (len(rows[0]), len(rows)))
    image.putdata([tuple(math.floor(v + 0.5) for v in color) for row in rows for color in row])
    return image


def scaled(image, size, name, space='srgb', offset=(0, 0), count=None, scale=None, image_space='srgb'):
    """`image` drawn at `size` device pixels with a filter. `offset` is where its first edges are, `count` is how many
    device pixels to compute, and `scale` overrides the scale factors."""
    rx, ry = scale or (F(size[0], image.width), F(size[1], image.height))
    across, down = count or size
    return to_image(model.resample(rows_of(image), model.axis(image.width, rx, name, across, offset[0]),
                                   model.axis(image.height, ry, name, down, offset[1]), space, image_space))


def check_model():
    for source, size in ((SHRINK, (10, 10)), (ENLARGE, (20, 20)), (noise(8, 24, 5), (20, 10))):
        for name in FILTERS:
            for space in ('srgb', 'srgb-linear'):
                a, b = pixels(scaled(source, size, name, space)), pixels(pillow_resample(source, size, name, space))
                worst = max(abs(p - q) for m, n in zip(a, b) for p, q in zip(m, n))
                assert worst <= 1, f'{name} in {space}: the model and Pillow differ by {worst}'


def chunk(kind, data):
    return struct.pack('>I', len(data)) + kind + data + struct.pack('>I', zlib.crc32(kind + data))


def png(image, *chunks):
    """A PNG, with extra chunks after its IHDR."""
    buffer = io.BytesIO()
    image.save(buffer, 'PNG', optimize=True)
    data = buffer.getvalue()
    return data[:33] + b''.join(chunks) + data[33:]


def url_of(data, kind='image/png'):
    return f'data:{kind};base64,' + base64.b64encode(data).decode('ascii')


# Coding-independent code points: Display P3 primaries, the sRGB curve, RGB, full range.
P3 = chunk(b'cICP', bytes([12, 13, 0, 1]))


def apng(frames, delay_ms):
    """An animation that plays once and stays on its last frame."""
    def data(image):
        raw = b''.join(b'\0' + bytes(v for color in row for v in color) for row in rows_of(image))
        return zlib.compress(raw, 9)
    w, h = frames[0].size
    out = [b'\x89PNG\r\n\x1a\n', chunk(b'IHDR', struct.pack('>IIBBBBB', w, h, 8, 6, 0, 0, 0)),
           chunk(b'acTL', struct.pack('>II', len(frames), 1))]
    sequence = 0
    for i, frame in enumerate(frames):
        out.append(chunk(b'fcTL', struct.pack('>IIIIIHHBB', sequence, w, h, 0, 0, delay_ms, 1000, 0, 0)))
        sequence += 1
        if i == 0:
            out.append(chunk(b'IDAT', data(frame)))
        else:
            out.append(chunk(b'fdAT', struct.pack('>I', sequence) + data(frame)))
            sequence += 1
    return b''.join(out + [chunk(b'IEND', b'')])


def muted(size, seed, low=40, high=216):
    """Noise without the darkest and brightest values, where a small error in a conversion becomes a large one."""
    rand = random.Random(seed)
    image = Image.new('RGBA', (size, size))
    image.putdata([(*(rand.randrange(low, high) for _ in range(3)), 255) for _ in range(size * size)])
    return image


def extremes(size, seed):
    """Noise whose channels are all 0 or 255, where a sharpening filter overshoots the most."""
    rand = random.Random(seed)
    image = Image.new('RGBA', (size, size))
    image.putdata([(*(rand.choice((0, 255)) for _ in range(3)), 255) for _ in range(size * size)])
    return image


def alphas(size, seed, color=(0, 0, 0)):
    rand = random.Random(seed)
    image = Image.new('RGBA', (size, size))
    image.putdata([(*color, rand.randrange(256)) for _ in range(size * size)])
    return image


# --- Media files -----------------------------------------------------------------------------------------------------

def black_and_white(size, seed):
    """Noise of only black and white. Every conversion of a video's color to RGB, whatever transfer function the browser
    takes the file to have, gives exactly 0 and 255 for them, where it could change a gray."""
    rand = random.Random(seed)
    image = Image.new('RGBA', (size, size))
    image.putdata([(v, v, v, 255) for v in (rand.choice((0, 255)) for _ in range(size * size))])
    return image


def write_media():
    # Columns of black and white, one pixel wide, in blocks that are all alike, so the file is small.
    columns = Image.new('L', (1024, 1024))
    columns.putdata([255 * (x % 2) for _ in range(1024) for x in range(1024)])
    columns.save(SUPPORT / 'stripes.jpg', quality=100, optimize=True)
    # 16 by 8 pixels of data that orientation 6 turns a quarter to the right.
    rand = random.Random(11)
    data = Image.new('L', (16, 8))
    data.putdata([rand.randrange(256) for _ in range(128)])
    exif = Image.Exif()
    exif[0x0112] = 6
    data.save(SUPPORT / 'oriented.jpg', quality=100, exif=exif)
    with tempfile.TemporaryDirectory() as folder:
        black_and_white(24, 12).convert('RGB').save(f'{folder}/frame.png')
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-loop', '1', '-i', f'{folder}/frame.png', '-frames:v', '10',
                        '-c:v', 'libvpx-vp9', '-lossless', '1', '-pix_fmt', 'yuv420p', '-colorspace', 'smpte170m',
                        '-fflags', '+bitexact', '-flags:v', '+bitexact', str(SUPPORT / 'noise.webm')], check=True)


# --- Pages -----------------------------------------------------------------------------------------------------------

PAGE = '''<!doctype html>
<html{wait}>
<meta charset="utf-8">
<title>image-rendering: {title}</title>
{head}<style>
  body {{ margin: 0; background: white; }}
{css}</style>
<body>
{body}
</html>
'''


def css_lines(css):
    return ''.join(f'  {line}\n' for line in css.strip().splitlines()) if css else ''


def at(url, x=10, y=10, style='', attributes=''):
    return f'<img alt="" src="{url}" {attributes}style="position: absolute; left: {x}px; top: {y}px{"; " + style if style else ""}">'


def reftest(name, title, claim, anchor, body, reference=None, css='', reference_css='', most=1, area=None, ref=None, wait=False):
    """Writes a reftest and, unless `ref` names another test's, its reference. `most` is the largest difference allowed
    in a channel; None allows none. settle.js removes the reftest-wait class after the load event, or, on a page with
    `wait`, when the page's own script calls settle()."""
    ref = ref or f'{name}-ref.html'
    anchors = anchor if isinstance(anchor, tuple) else (anchor,)
    head = ''.join(f'<link rel="help" href="{SPEC}#{a}">\n' for a in anchors)
    head += f'<link rel="match" href="image-rendering-{ref}">\n'
    head += f'<meta name="assert" content="{html.escape(claim, quote=True)}">\n'
    if most is not None:
        head += f'<meta name="fuzzy" content="maxDifference=0-{most};totalPixels=0-{area}">\n'
    head += f'<script src="support/settle.js"{" data-called" if wait else ""}></script>\n'
    pages = {f'image-rendering-{name}.html': PAGE.format(
        wait=' class="reftest-wait"', title=html.escape(title), head=head, css=css_lines(css), body=body)}
    if reference is not None:
        pages[f'image-rendering-{ref}'] = PAGE.format(
            wait='', title=html.escape(title) + ', reference', head='', css=css_lines(reference_css), body=reference)
    for file, text in pages.items():
        (TESTS / file).write_text(text, encoding='utf-8', newline='\n')
        print(file)


if '--media' in sys.argv:
    write_media()
check_model()

shrink_url = data_url(SHRINK)
enlarge_url = data_url(ENLARGE)
BOX_SHRINK = 'box-shrink-ref.html'  # SHRINK, 8 by 8, with box, at 10, 10.

# --- The filters (#one-axis) and the steps (#resampling) ------------------------------------------------------------

reftest('box-uneven', 'box at 2/3',
        'Shrunk to 2/3, box averages the image pixels whose centers are in the half-open interval of the kernel: pixels '
        '0 and 1 for the first device pixel and pixel 2 alone for the second, as in the spec\'s example, not an area average.',
        ('one-axis', 'example-box-uneven'),
        at(shrink_url, style='width: 16px; height: 16px; image-rendering: box'),
        at(data_url(scaled(SHRINK, (16, 16), 'box'))), area=256)

tall = noise(8, 24, 5)
reftest('mixed-scale', 'enlarged on one axis and shrunk on the other',
        'Each axis has its own scale factor: an 8 by 24 image drawn at 20 by 10 is interpolated with the kernel\'s own width '
        'across and with a widened kernel down.',
        ('resampling', 'one-axis'),
        ''.join(at(data_url(tall), x, 10, f'width: 20px; height: 10px; image-rendering: {f}')
                for x, f in ((10, 'box'), (40, 'bilinear'), (70, 'bicubic'), (100, 'lanczos'))),
        ''.join(at(data_url(scaled(tall, (20, 10), f)), x) for x, f in ((10, 'box'), (40, 'bilinear'), (70, 'bicubic'), (100, 'lanczos'))),
        area=800)

contrast = extremes(8, 6)
reftest('full-precision', 'nothing is clamped or rounded between the two passes',
        'With lanczos and bicubic, an image of 0s and 255s overshoots in the horizontal pass. The overshoot is kept for the '
        'vertical pass, and only the final color is clamped.',
        'resampling',
        at(data_url(contrast), 10, 10, 'width: 20px; height: 20px; image-rendering: lanczos')
        + at(data_url(contrast), 40, 10, 'width: 20px; height: 20px; image-rendering: bicubic'),
        at(data_url(scaled(contrast, (20, 20), 'lanczos'))) + at(data_url(scaled(contrast, (20, 20), 'bicubic')), 40),
        area=800)

see_through = holes(8, 7)
reftest('alpha-clamp', 'alpha is clamped before the color is divided by it',
        'With lanczos, alpha overshoots 1 and undershoots 0 between opaque and transparent pixels. It is clamped to the '
        'range 0 to 1, the color is divided by the clamped alpha, and a pixel whose alpha is 0 is transparent black.',
        'resampling',
        at(data_url(see_through), 10, 10, 'width: 20px; height: 20px; image-rendering: lanczos')
        + at(data_url(see_through), 40, 10, 'width: 20px; height: 20px; image-rendering: bicubic; background: black'),
        at(data_url(scaled(see_through, (20, 20), 'lanczos')))
        + at(data_url(scaled(see_through, (20, 20), 'bicubic')), 40, style='background: black'),
        most=2, area=800)

centers = noise(33, 35, 8)
reftest('nearest-neighbor-centers', 'nearest-neighbor with centers close to pixel edges',
        'Drawn at 100 by 64, a 33 by 35 image has device pixels whose centers are 1/200 and 1/128 of an image pixel from an '
        'edge between two image pixels, farther than the 1/256 the spec allows for, so each must show the pixel it falls in.',
        ('one-axis', 'precision'),
        at(data_url(centers), style='width: 100px; height: 64px; image-rendering: nearest-neighbor')
        + at(data_url(centers), 130, 10, 'width: 100px; height: 64px; image-rendering: box'),
        # Both axes enlarge the image, so box is the same as nearest-neighbor.
        at(data_url(scaled(centers, (100, 64), 'nearest-neighbor')))
        + at(data_url(scaled(centers, (100, 64), 'nearest-neighbor')), 130), most=None)

reftest('unscaled', 'an image at its own size',
        'An image drawn at its own size, with its pixels on device pixels, isn\'t scaled, and shows its own pixels with every '
        'filter keyword. The first image is shrunk with box, to show that the filter keywords are in effect.',
        ('scaled', 'resampling'),
        at(shrink_url, style='width: 8px; height: 8px; image-rendering: box')
        + ''.join(at(shrink_url, 40 + 30 * i, 10, f'image-rendering: {f}')
                  for i, f in enumerate([*FILTERS, 'lanczos in srgb-linear'])),
        at(data_url(scaled(SHRINK, (8, 8), 'box'))) + ''.join(at(shrink_url, 40 + 30 * i) for i in range(6)), area=3520)

fraction = F('2.55')
reftest('fractional-size', 'an image whose drawn size isn\'t a whole number of device pixels',
        'The steps apply as written to any scale: an 8 by 8 image with scale(2.55) is 20.4 device pixels wide, so its scale '
        'factor is 2.55, not the 2.5 or 2.625 of a whole size, and a 24 by 24 image with scale(0.35) has a factor of 0.35. Only '
        'pixels the image covers whole are shown.', ('one-axis', 'scale-factor', 'transforms'),
        ''.join(f'<div class="clip" style="left: {x}px; width: {n}px; height: {n}px"><img alt="" src="{data_url(image)}" '
                f'style="transform: scale({scale}); image-rendering: {f}"></div>'
                for x, n, image, scale, f in ((10, 20, ENLARGE, 2.55, 'nearest-neighbor'), (40, 20, ENLARGE, 2.55, 'bicubic'),
                                              (70, 8, SHRINK, 0.35, 'lanczos'))),
        at(data_url(scaled(ENLARGE, (20, 20), 'nearest-neighbor', scale=(fraction, fraction))))
        + at(data_url(scaled(ENLARGE, (20, 20), 'bicubic', scale=(fraction, fraction))), 40)
        + at(data_url(scaled(SHRINK, (8, 8), 'lanczos', scale=(F('0.35'), F('0.35')))), 70),
        css='.clip { position: absolute; top: 10px; overflow: hidden; }\n'
            '.clip img { position: absolute; left: 0; top: 0; transform-origin: 0 0; }', area=864)

half = {f: scaled(SHRINK, (24, 24), f, offset=(F(1, 2), F(1, 2))) for f in ('nearest-neighbor', 'bicubic')}
reftest('unaligned', 'an image at its own size, half a pixel off',
        'An image at its own size whose pixels don\'t line up with device pixels is scaled: moved by half a pixel each way, '
        'nearest-neighbor shows the second of the two pixels whose edge each center is on, and bicubic blends 4 pixels on '
        'each axis. Only pixels the image covers whole are shown.',
        ('scaled', 'one-axis'),
        ''.join(f'<div class="clip" style="left: {x}px"><img alt="" src="{shrink_url}" style="image-rendering: {f}"></div>'
                for x, f in ((10, 'nearest-neighbor'), (40, 'bicubic'))),
        ''.join(f'<div class="clip" style="left: {x}px"><img alt="" src="{data_url(half[f])}"></div>'
                for x, f in ((10, 'nearest-neighbor'), (40, 'bicubic'))),
        css='.clip { position: absolute; top: 10px; width: 20px; height: 20px; overflow: hidden; }\n'
            '.clip img { position: absolute; left: -2px; top: -2px; transform: translate(0.5px, 0.5px); }',
        reference_css='.clip { position: absolute; top: 10px; width: 20px; height: 20px; overflow: hidden; }\n'
                      '.clip img { position: absolute; left: -2px; top: -2px; }', area=800)

# --- The in clause (#property) ---------------------------------------------------------------------------------------

saturated = muted(16, 9)
for space, title, values in (
        ('display-p3', 'Display P3', ['display-p3']), ('display-p3-linear', 'linear-light Display P3', ['display-p3-linear']),
        ('a98-rgb', 'A98 RGB', ['a98-rgb']), ('prophoto-rgb', 'ProPhoto RGB', ['prophoto-rgb']),
        ('rec2020', 'Rec. 2020', ['rec2020']), ('lab', 'CIE Lab', ['lab']), ('oklab', 'Oklab', ['oklab']),
        ('xyz', 'CIE XYZ', ['xyz', 'xyz-d50', 'xyz-d65'])):
    reftest(f'space-{space}', f'box in {space}',
            f'"in {space}" blends colors in {title}, converted as CSS Color 4 says: each device pixel is the average of a 2 '
            'by 2 block of image pixels in that space, converted back to sRGB.',
            ('valdef-image-rendering-in-rectangular-color-space', 'interpolation-color-space'),
            ''.join(at(data_url(saturated), 10 + 20 * i, 10, f'width: 8px; height: 8px; image-rendering: box in {v}')
                    for i, v in enumerate(values)),
            ''.join(at(data_url(scaled(saturated, (8, 8), 'box', v)), 10 + 20 * i) for i, v in enumerate(values)),
            area=64 * len(values))

reftest('space-no-blend', 'a color space has no effect when nothing is blended',
        'The color space of the in clause has no effect when nothing is blended: with nearest-neighbor, and with box when '
        'enlarging, each device pixel is the color of one image pixel. The last image is shrunk with box in srgb-linear, to '
        'show that the in clause is in effect.',
        'valdef-image-rendering-in-rectangular-color-space',
        ''.join(at(enlarge_url, 10 + 30 * i, 10, f'width: 20px; height: 20px; image-rendering: {v}')
                for i, v in enumerate(['nearest-neighbor in srgb-linear', 'nearest-neighbor in lab', 'box in srgb-linear', 'box in oklab']))
        + at(data_url(stripes(16)), 130, 10, 'width: 8px; height: 8px; image-rendering: box in srgb-linear'),
        ''.join(at(data_url(scaled(ENLARGE, (20, 20), 'nearest-neighbor')), 10 + 30 * i) for i in range(4))
        + '<div style="position: absolute; left: 130px; top: 10px; width: 8px; height: 8px; background: rgb(188, 188, 188)"></div>',
        area=1664)

rand = random.Random(15)
glass = Image.new('RGBA', (24, 24))
glass.putdata([(*(rand.randrange(256) for _ in range(3)), rand.randrange(64, 256)) for _ in range(24 * 24)])
reftest('space-alpha', 'partly transparent pixels in another color space',
        'A color is converted to the interpolation color space first and premultiplied by its alpha after that, and divided by '
        'the alpha before it is converted back. Converting colors that are already premultiplied gives other colors wherever '
        'alpha is between 0 and 1.', ('resampling', 'interpolation-color-space'),
        ''.join(at(data_url(glass), x, 10, f'width: 8px; height: 8px; image-rendering: box in {v}')
                for x, v in ((10, 'srgb-linear'), (30, 'oklab')))
        + at(data_url(glass), 50, 10, 'width: 36px; height: 36px; image-rendering: bilinear in srgb-linear'),
        at(data_url(scaled(glass, (8, 8), 'box', 'srgb-linear'))) + at(data_url(scaled(glass, (8, 8), 'box', 'oklab')), 30)
        + at(data_url(scaled(glass, (36, 36), 'bilinear', 'srgb-linear')), 50), most=2, area=1424)

hint_css = '''.clip { position: absolute; top: 10px; width: 16px; height: 16px; overflow: hidden; }
.clip img { position: absolute; left: -8px; top: -8px; width: 32px; height: 32px; }'''
for name, first in (('hint-smooth-linear', ['smooth', 'high-quality']), ('hint-auto-linear', ['auto'])):
    values = [(f'{v} in srgb-linear', 188) for v in first] + [(f'{v} in srgb', 128) for v in first]
    reftest(name, f'{" and ".join(first)} blend in the space of the in clause',
            f'With {" and ".join(first)}, the browser chooses the filter, but it must blend in the given space. One-pixel rows of '
            'black and white shrunk to half, away from the edges, average to rgb(188, 188, 188) in linear light and to '
            'rgb(128, 128, 128) in sRGB, with any filter that blends the pixels on both sides of a center alike.',
            'valdef-image-rendering-in-rectangular-color-space',
            ''.join(f'<div class="clip" style="left: {10 + 30 * i}px"><img alt="" src="{data_url(stripes(64))}" '
                    f'style="image-rendering: {v}"></div>' for i, (v, _) in enumerate(values)),
            ''.join(f'<div class="clip" style="left: {10 + 30 * i}px; background: rgb({g}, {g}, {g})"></div>'
                    for i, (_, g) in enumerate(values)),
            css=hint_css, reference_css=hint_css.splitlines()[0], most=2, area=256 * len(values))

checks = Image.new('RGBA', (16, 16))
checks.putdata([(255, 0, 0, 255) if (x + y) % 2 else (0, 255, 0, 255) for y in range(16) for x in range(16)])
wide = {space: scaled(checks, (8, 8), 'box', space, image_space='display-p3') for space in ('srgb', 'srgb-linear')}
reftest('wide-gamut', 'a Display P3 image',
        'Image pixels are converted to the interpolation color space without clamping, blended, and converted back to the '
        'image\'s own color space. The red and green of a Display P3 image, averaged in sRGB, are a darker color than '
        'sRGB\'s red and green averaged. nearest-neighbor shows the image\'s own colors, color managed.',
        ('resampling', 'faithful'),
        at(url_of(png(checks, P3)), 10, 10, 'width: 8px; height: 8px; image-rendering: box')
        + at(url_of(png(checks, P3)), 30, 10, 'width: 8px; height: 8px; image-rendering: box in srgb-linear')
        + at(url_of(png(ENLARGE, P3)), 50, 10, 'width: 20px; height: 20px; image-rendering: nearest-neighbor'),
        at(url_of(png(wide['srgb'], P3))) + at(url_of(png(wide['srgb-linear'], P3)), 30)
        + at(url_of(png(scaled(ENLARGE, (20, 20), 'nearest-neighbor'), P3)), 50), most=2, area=528)

reftest('inherited-from-parent', 'box, only on the parent',
        'image-rendering is inherited: an img with no image-rendering of its own is drawn with its parent\'s filter keyword.',
        'property', f'<div style="image-rendering: box">{at(shrink_url, style="width: 8px; height: 8px")}</div>',
        ref=BOX_SHRINK, area=64)

# --- Which images (#images) ------------------------------------------------------------------------------------------

BOX = 'position: absolute; left: 10px; top: 10px; width: 8px; height: 8px; image-rendering: box'
for name, what, body in (
        ('input-image', 'an input type=image', f'<input type="image" alt="" src="{shrink_url}" style="{BOX}">'),
        ('object', 'an object that shows an image', f'<object type="image/png" data="{shrink_url}" style="{BOX}"></object>'),
        ('video-poster', 'a video\'s poster', f'<video poster="{shrink_url}" style="{BOX}"></video>')):
    reftest(name, f'box on {what}', f'A filter keyword applies to {what}.', 'images', body, ref=BOX_SHRINK, area=64)

video = black_and_white(24, 12)
VIDEO = '''<video muted playsinline preload="auto" src="support/noise.webm" style="{0}; width: 8px; height: 8px; image-rendering: box"></video>
<video muted playsinline preload="auto" src="support/noise.webm" style="{1}; width: 36px; height: 36px; image-rendering: bicubic"></video>
<script>
  // Shows the first frame, paused, and waits until it has been drawn.
  Promise.all([...document.querySelectorAll('video')].map(async (video) => {{
    if (video.readyState < 2) await new Promise((resolve) => video.addEventListener('loadeddata', resolve, {{ once: true }}));
    video.currentTime = 0.1;
    await new Promise((resolve) => video.addEventListener('seeked', resolve, {{ once: true }}));
  }})).then(() => settle());
</script>'''.format('position: absolute; left: 10px; top: 10px', 'position: absolute; left: 30px; top: 10px')
reftest('video', 'a paused video\'s frame',
        'A filter keyword applies to a video\'s frame, after it is converted to RGB, shrunk with box and enlarged with bicubic. '
        'Every frame of support/noise.webm is the same black and white noise, stored without loss.',
        ('images', 'motion', 'faithful'), VIDEO,
        at(data_url(scaled(video, (8, 8), 'box'))) + at(data_url(scaled(video, (36, 36), 'bicubic')), 30),
        most=2, area=1360, wait=True)

reftest('canvas', 'box on a canvas',
        'A filter keyword applies to a canvas element\'s bitmap when it is drawn at a size other than its own.', 'images',
        f'''<canvas width="24" height="24" style="{BOX}"></canvas>
<script>
  (async () => {{
    const image = new Image();
    image.src = '{shrink_url}';
    await image.decode();
    document.querySelector('canvas').getContext('2d').drawImage(image, 0, 0);
    settle();
  }})();
</script>''', ref=BOX_SHRINK, area=64, wait=True)

box_shrink = data_url(scaled(SHRINK, (8, 8), 'box'))
reftest('svg-image', 'box on the SVG image element',
        'A filter keyword applies to the SVG image element, set in a style sheet or with the image-rendering presentation '
        'attribute, and the scale factor includes the SVG\'s viewBox.', ('images', 'scale-factor'),
        f'''<svg width="100" height="50" style="position: absolute; left: 0; top: 0"><image href="{shrink_url}" x="10" y="10" width="8" height="8" style="image-rendering: box"/></svg>
<svg width="100" height="50" viewBox="0 0 300 150" style="position: absolute; left: 30px; top: 0"><image href="{shrink_url}" x="30" y="30" width="24" height="24" image-rendering="box"/></svg>''',
        at(box_shrink) + at(box_shrink, 40), area=128)

tile = scaled(ENLARGE, (20, 20), 'lanczos')
reftest('background-repeat', 'each tile of a repeated background is resampled on its own',
        'The neighbors of a pixel in a tile of a repeated background come only from that tile, so tiles are all alike and '
        'don\'t blend into each other at their edges.', 'resampling',
        f'<div style="position: absolute; left: 10px; top: 10px; width: 60px; height: 40px; image-rendering: lanczos; background: url({enlarge_url}) 0 0 / 20px 20px"></div>',
        ''.join(at(data_url(tile), 10 + 20 * x, 10 + 20 * y) for y in range(2) for x in range(3)), area=2400)

large = scaled(SHRINK, (30, 30), 'lanczos')
reftest('background-crop', 'part of a background image',
        'A background image that is larger than its box is resampled whole: the pixels that aren\'t shown are still '
        'neighbors of the ones that are.', 'resampling',
        f'<div style="position: absolute; left: 10px; top: 10px; width: 10px; height: 10px; image-rendering: lanczos; background: url({shrink_url}) -7px -9px / 30px 30px no-repeat"></div>',
        at(data_url(large.crop((7, 9, 17, 19)))), area=100)


def border_image(source, slice_, width, inner, name):
    """border-image: url() slice_ fill stretch, with each of the nine slices resampled on its own."""
    middle = source.width - 2 * slice_
    out = Image.new('RGBA', (inner + 2 * width,) * 2)
    from_ = ((0, slice_), (slice_, middle), (slice_ + middle, slice_))
    to = ((0, width), (width, inner), (width + inner, width))
    for (sy, sh), (dy, dh) in zip(from_, to):
        for (sx, sw), (dx, dw) in zip(from_, to):
            out.paste(scaled(source.crop((sx, sy, sx + sw, sy + sh)), (dw, dh), name), (dx, dy))
    return out


reftest('border-image', 'each slice of a border image is resampled on its own',
        'A filter keyword applies to a border image, and each slice\'s neighbors come only from that slice. The corners are '
        'shrunk, the edges are shrunk on one axis and enlarged on the other, and the middle is enlarged.', 'images',
        f'<div style="position: absolute; left: 10px; top: 10px; width: 20px; height: 20px; border: 4px solid; border-image: url({shrink_url}) 8 fill / 4px stretch; image-rendering: bicubic"></div>',
        at(data_url(border_image(SHRINK, 8, 4, 20, 'bicubic'))), area=784)

veil = alphas(24, 10)
reftest('mask-image', 'a mask image is resampled before it is used as a mask',
        'A filter keyword applies to a mask image. The box\'s black shows through the resampled alpha.', 'images',
        f'<div style="{BOX}; background: black; mask: url({data_url(veil)}) 0 0 / 8px 8px no-repeat"></div>',
        at(data_url(scaled(veil, (8, 8), 'box'))), most=2, area=64)

reftest('list-style-image', 'box on a list marker',
        'A filter keyword on a list item applies to its marker image, which image-set() with 3x draws at a third of its size.',
        'images', '<ul><li></li></ul>', '<ul><li></li></ul>',
        css=f'ul {{ position: absolute; left: 10px; top: 10px; margin: 0; padding: 0; image-rendering: box; list-style: inside image-set(url({shrink_url}) 3x); }}',
        reference_css=f'ul {{ position: absolute; left: 10px; top: 10px; margin: 0; padding: 0; list-style: inside url({box_shrink}); }}', area=64)

reftest('content', 'box on images in the content property',
        'A filter keyword applies to an image that content puts in an element, and to one in a pseudo-element.', 'images',
        '<div class="replaced"></div><div class="before"></div>', '<div class="replaced"></div><div class="before"></div>',
        css=f'.replaced {{ position: absolute; left: 10px; top: 10px; width: 8px; height: 8px; image-rendering: box; content: url({shrink_url}); }}\n'
            '.before { position: absolute; left: 30px; top: 10px; line-height: 0; }\n'
            f'.before::before {{ image-rendering: box; content: image-set(url({shrink_url}) 3x); }}',
        reference_css=f'.replaced {{ position: absolute; left: 10px; top: 10px; content: url({box_shrink}); }}\n'
                      '.before { position: absolute; left: 30px; top: 10px; line-height: 0; }\n'
                      f'.before::before {{ content: url({box_shrink}); }}', area=128)

shapes = url_of(b'<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12"><rect width="12" height="12" fill="#fc0"/>'
                b'<circle cx="6" cy="6" r="4.5" fill="#06c"/><path d="M1 11L11 1" stroke="#000"/></svg>', 'image/svg+xml')
GRADIENT = 'position: absolute; left: 80px; top: 10px; width: 60px; height: 40px; background: linear-gradient(30deg, #f06, #0cf) 0 0 / 7px 9px'
reftest('no-pixels', 'SVG images and gradients have no pixels to resample',
        'A filter keyword has no effect on an SVG image, which is drawn at the size it is shown, or on a gradient. The first '
        'image is shrunk with box, to show that the filter keywords are in effect.', 'images',
        at(shrink_url, 150, 10, 'width: 8px; height: 8px; image-rendering: box')
        + at(shapes, 10, 10, 'width: 60px; height: 60px; image-rendering: nearest-neighbor')
        + f'<div style="{GRADIENT}; image-rendering: nearest-neighbor"></div>',
        at(box_shrink, 150) + at(shapes, 10, 10, 'width: 60px; height: 60px') + f'<div style="{GRADIENT}"></div>', area=64)


def svg_with(url, style):
    return url_of(f'<svg xmlns="http://www.w3.org/2000/svg" width="8" height="8"><image href="{url}" width="8" height="8"{style}/></svg>'.encode(), 'image/svg+xml')


reftest('svg-raster', 'a raster image inside an SVG image',
        'A raster image inside an SVG image is scaled with the value that applies inside the SVG document: the first has box '
        'there and nearest-neighbor on the page\'s img, and the second has no value there, so the page\'s nearest-neighbor '
        'doesn\'t reach it.', 'images',
        at(svg_with(shrink_url, ' style="image-rendering: box"'), 10, 10, 'image-rendering: nearest-neighbor')
        + at(svg_with(shrink_url, ''), 30, 10, 'image-rendering: nearest-neighbor'),
        at(box_shrink) + at(svg_with(shrink_url, ''), 30), area=64)

# --- The whole image, and the scale factor (#resampling, #terms) -----------------------------------------------------

part = scaled(SHRINK, (30, 30), 'lanczos')
reftest('object-view-box', 'object-view-box',
        'An image cropped by object-view-box is resampled as a whole: 16 of 24 pixels drawn at 20 device pixels, with the '
        'pixels outside the view box as neighbors.', ('resampling', 'scale-factor'),
        at(shrink_url, style='width: 20px; height: 20px; object-view-box: inset(4px); image-rendering: lanczos'),
        at(data_url(part.crop((5, 5, 25, 25)))), area=400)

reftest('clip', 'a clipped image',
        'An image that overflow or clip-path clips is resampled as a whole: the pixels that aren\'t shown are still neighbors.',
        'resampling',
        f'<div style="position: absolute; left: 10px; top: 10px; width: 10px; height: 10px; overflow: hidden"><img alt="" src="{shrink_url}" style="position: absolute; left: -5px; top: -5px; width: 30px; height: 30px; image-rendering: lanczos"></div>'
        + at(shrink_url, 25, 5, 'width: 30px; height: 30px; clip-path: inset(5px 15px 15px 5px); image-rendering: lanczos'),
        at(data_url(part.crop((5, 5, 15, 15)))) + at(data_url(part.crop((5, 5, 15, 15))), 30), area=200)

reftest('object-fit-contain', 'object-fit: contain',
        'The scale factor is the one object-fit gives: a 24 by 12 image contained in an 8 by 8 box is drawn at 8 by 4.',
        'scale-factor', at(data_url(WIDE), style='width: 8px; height: 8px; object-fit: contain; image-rendering: bicubic'),
        at(data_url(scaled(WIDE, (8, 4), 'bicubic')), 10, 12), area=32)

reftest('zoom', 'zoom', 'The scale factor includes zoom: a 24 by 24 image in a 16 by 16 box with zoom: 0.5 is drawn at 8 by 8.',
        'scale-factor', at(shrink_url, 20, 20, 'width: 16px; height: 16px; zoom: 0.5; image-rendering: box'),
        ref=BOX_SHRINK, area=64)

reftest('transform-scale', 'a scaling transform',
        'The scale factor includes transforms, the element\'s own and its ancestors\': a 24 by 24 image with scale(0.5) in a box '
        'with scale(calc(2 / 3)) is drawn at 8 by 8, resampled once from the image\'s own pixels.', ('scale-factor', 'transforms'),
        f'<div style="position: absolute; left: 10px; top: 10px; transform-origin: 0 0; transform: scale(calc(2 / 3))"><img alt="" src="{shrink_url}" style="display: block; transform-origin: 0 0; transform: scale(0.5); image-rendering: box"></div>',
        ref=BOX_SHRINK, area=64)

# --- Transforms (#transforms) ----------------------------------------------------------------------------------------

NEAREST_20 = scaled(ENLARGE, (20, 20), 'nearest-neighbor')
reftest('rotate-90', 'a quarter turn',
        'A rotated image is resampled on the image\'s own axes and then turned, so after a quarter turn a center on the edge '
        'between two image pixels still shows the second of them in the image\'s order, and lanczos is the same as unturned.',
        'transforms',
        at(enlarge_url, 10, 10, 'width: 20px; height: 20px; transform: rotate(90deg); image-rendering: nearest-neighbor')
        + at(enlarge_url, 40, 10, 'width: 20px; height: 20px; transform: rotate(90deg); image-rendering: lanczos'),
        at(data_url(NEAREST_20.transpose(Image.Transpose.ROTATE_270))) + at(data_url(tile.transpose(Image.Transpose.ROTATE_270)), 40),
        area=800)

for name, title, source, box, size, value, transform, claim in (
        ('rotate', 'rotated by 30 degrees', ENLARGE, (40, 40), (40, 40), 'nearest-neighbor', 'rotate(30deg)',
         'An 8 by 8 image rotated by 30 degrees is resampled with nearest-neighbor to 40 by 40, the size its scale factors '
         'give, and that result is turned with bilinear.'),
        ('rotate-shrink', 'shrunk and rotated by 30 degrees', noise(96, 96, 13), (32, 32), (32, 32), 'lanczos', 'rotate(30deg)',
         'A 96 by 96 image drawn at 32 by 32 and rotated by 30 degrees is shrunk with lanczos, which widens, before it is '
         'turned with bilinear.'),
        ('skew', 'skewed', ENLARGE, (32, 32), (32, 40), 'nearest-neighbor', 'matrix(1, 0, 0.75, 1, 0, 0)',
         'The scale factor on each axis is the length that the mapping gives one image pixel along that axis: with a skew '
         'that makes the vertical axis 1.25 times as long, an 8 by 8 image in a 32 by 32 box is resampled to 32 by 40.'),
        ('perspective', 'with perspective', SHRINK, (48, 48), (24, 48), 'nearest-neighbor', 'perspective(200px) rotateY(60deg)',
         'With perspective, the scale factors are measured at the center of the image: turned by 60 degrees, a 24 by 24 image '
         'in a 48 by 48 box is resampled to 24 by 48, and that result is drawn with bilinear.')):
    place = f'width: {box[0]}px; height: {box[1]}px; transform: {transform}'
    reftest(name, title, claim, 'transforms',
            at(data_url(source), 30, 30, f'{place}; image-rendering: {value}'),
            # The spec's step 3 draws the resampled image, which is already the right size, with bilinear.
            '<!-- The image as step 2 leaves it, at a scale factor of 1, drawn through the same transform with bilinear. -->\n'
            + at(data_url(scaled(source, size, value)), 30, 30, f'{place}; image-rendering: bilinear'), area=box[0] * box[1] * 2)



def turned(image, degrees, window):
    """The middle `window` by `window` device pixels of `image`, turned about its center, with each device pixel
    interpolated between the 4 pixels around its center: the spec's step 3."""
    rows, size, angle = rows_of(image), image.width, math.radians(degrees)
    out = []
    for y in range(window):
        line = []
        for x in range(window):
            dx, dy = x + 0.5 - window / 2, y + 0.5 - window / 2
            px = dx * math.cos(angle) + dy * math.sin(angle) + size / 2 - 0.5
            py = -dx * math.sin(angle) + dy * math.cos(angle) + size / 2 - 0.5
            i, j = math.floor(px), math.floor(py)
            line.append(tuple(sum(rows[j + b][i + a][ch] * (1 - abs(px - i - a)) * (1 - abs(py - j - b))
                                  for a in (0, 1) for b in (0, 1)) for ch in range(4)))
        out.append(line)
    return to_image(out)


reftest('rotate-middle', 'the middle of a rotated image',
        'The resampled image is drawn through the rotation with bilinear, not with the filter named, so the hard pixels of '
        'nearest-neighbor keep their size and their edges are smoothed by about one device pixel. The reference is '
        'computed, and shows only the middle, away from the image\'s own edges.', 'transforms',
        f'<div style="position: absolute; left: 38px; top: 38px; width: 24px; height: 24px; overflow: hidden"><img alt="" src="{enlarge_url}" style="position: absolute; left: -8px; top: -8px; width: 40px; height: 40px; transform: rotate(30deg); image-rendering: nearest-neighbor"></div>',
        at(data_url(turned(scaled(ENLARGE, (40, 40), 'nearest-neighbor'), 30, 24)), 38, 38), most=1, area=576)

reftest('flip', 'flipped images',
        'Flipping an image doesn\'t change how it is resampled: a center on the edge between two image pixels shows the second '
        'of them in the image\'s order, and the result is the mirror image of the unflipped one.', ('one-axis', 'transforms'),
        at(enlarge_url, 10, 10, 'width: 20px; height: 20px; transform: scaleX(-1); image-rendering: nearest-neighbor')
        + at(enlarge_url, 40, 10, 'width: 20px; height: 20px; transform: scaleY(-1); image-rendering: nearest-neighbor'),
        at(data_url(NEAREST_20.transpose(Image.Transpose.FLIP_LEFT_RIGHT)))
        + at(data_url(NEAREST_20.transpose(Image.Transpose.FLIP_TOP_BOTTOM)), 40), most=None)

# --- Decoding (#terms, #resampling) ----------------------------------------------------------------------------------

oriented = ImageOps.exif_transpose(Image.open(SUPPORT / 'oriented.jpg'))
reftest('orientation', 'image-orientation is applied first',
        'Image pixels are counted after image-orientation is applied: a JPEG with 16 by 8 pixels of data and an orientation '
        'that turns it to 8 by 16 is resampled in the turned image, so a center on the edge between two pixels shows the '
        'second in that order.', 'image-pixel',
        at('support/oriented.jpg', style='width: 20px; height: 40px; image-rendering: nearest-neighbor')
        + at('support/oriented.jpg', 40, 10, 'width: 20px; height: 10px; image-rendering: bicubic'),
        at(data_url(scaled(oriented, (20, 40), 'nearest-neighbor'))) + at(data_url(scaled(oriented, (20, 10), 'bicubic')), 40),
        most=2, area=1000)

columns = Image.open(SUPPORT / 'stripes.jpg').convert('RGBA')
small = Image.new('RGBA', (64, 64), columns.getpixel((8, 0)))  # Each center is on the edge before an even column.
reftest('decode-size', 'decoding an image at a smaller size doesn\'t change the result',
        'A browser that decodes a large image at a smaller size must still give the result of the whole image. One-pixel '
        'columns of black and white, 1024 by 1024, drawn at 64 by 64 with nearest-neighbor, are all black, where a JPEG '
        'decoded at a smaller size is gray.', 'resampling',
        at('support/stripes.jpg', style='width: 64px; height: 64px; image-rendering: nearest-neighbor'), at(data_url(small)),
        area=4096)

# --- Moving images (#motion) -----------------------------------------------------------------------------------------

reftest('after-transition', 'the exact result after a transition',
        'A browser may use a faster filter while a transition changes the image\'s size, but once the mapping stops changing, '
        'the image is drawn exactly.', 'motion',
        f'''<img alt="" src="{shrink_url}" style="position: absolute; left: 10px; top: 10px; transform-origin: 0 0; transform: scale(2); transition: transform 0.2s linear; image-rendering: box">
<script>
  addEventListener('load', async () => {{
    const img = document.querySelector('img');
    img.getBoundingClientRect();
    const ended = new Promise((resolve) => {{ img.ontransitionend = resolve; }});
    img.style.transform = 'scale(calc(1 / 3))';
    await ended;
    settle();
  }});
</script>''', ref=BOX_SHRINK, area=64, wait=True)

reftest('dynamic', 'the image is drawn again when the value changes',
        'Changing image-rendering from one filter keyword to another, or changing only the color space of its in clause, '
        'draws the image again with the new value.', 'property',
        f'''<img alt="" id="filter" src="{shrink_url}" style="position: absolute; left: 10px; top: 10px; width: 8px; height: 8px; image-rendering: nearest-neighbor">
<img alt="" id="space" src="{data_url(stripes(16))}" style="position: absolute; left: 30px; top: 10px; width: 8px; height: 8px; image-rendering: box">
<script>
  addEventListener('load', () => requestAnimationFrame(() => requestAnimationFrame(() => {{
    document.getElementById('filter').style.imageRendering = 'box';
    document.getElementById('space').style.imageRendering = 'box in srgb-linear';
    settle();
  }})));
</script>''', at(box_shrink) + '<div style="position: absolute; left: 30px; top: 10px; width: 8px; height: 8px; background: rgb(188, 188, 188)"></div>',
        area=128, wait=True)

last = noise(24, 24, 14)
reftest('animated-image', 'the frames of an animated image',
        'Each frame of an animated image is resampled with the filter: an animated PNG that plays once and stops on its second '
        'frame shows that frame shrunk with box.', 'motion',
        f'''<img alt="" src="{url_of(apng([SHRINK, last], 20))}" style="{BOX}">
<script>
  // No event says when an animated image ends. Its frames take 40ms; this waits at least a second.
  addEventListener('load', () => settle(1000));
</script>''', at(data_url(scaled(last, (8, 8), 'box'))), area=64, wait=True)
