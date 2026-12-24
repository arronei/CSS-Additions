"""The spec's Resampling section, computed directly from its formulas, with exact fractions for positions.

https://arronei.github.io/CSS-Additions/image-rendering/spec/#resampling
Color conversions are the ones in CSS Color 4, https://drafts.csswg.org/css-color-4/#color-conversion-code.
"""

import math
from fractions import Fraction as F

HALF = F(1, 2)


# --- Resampling along one axis (#one-axis) ---------------------------------------------------------------------------

def sinc(x):
    return 1.0 if x == 0 else math.sin(math.pi * x) / (math.pi * x)


def kernel(name, x):
    d = abs(x)
    if name == 'box':
        return 1.0 if -HALF < x <= HALF else 0.0
    if name == 'bilinear':
        return float(1 - d) if d < 1 else 0.0
    if name == 'bicubic':
        d = float(d)
        if d < 1:
            return 1.5 * d ** 3 - 2.5 * d ** 2 + 1
        return -0.5 * d ** 3 + 2.5 * d ** 2 - 4 * d + 2 if d < 2 else 0.0
    if name == 'lanczos':
        return sinc(float(x)) * sinc(float(x) / 3) if d < 3 else 0.0
    raise ValueError(name)


def weights(n, r, name, p):
    """[(pixel index, normalized weight)] for the device pixel whose center is at `p`, in image pixels."""
    if name == 'nearest-neighbor':
        return [(min(max(math.floor(p), 0), n - 1), 1.0)]
    c, s = p - HALF, max(F(1), 1 / F(r))
    taps = [(j, w) for j in range(n) if (w := kernel(name, (j - c) / s))]
    total = sum(w for _, w in taps)
    return [(j, w / total) for j, w in taps]


def axis(n, r, name, count, offset=0):
    """The weights of `count` device pixels, for an image whose first edge is `offset` device pixels after the first."""
    return [weights(n, r, name, (i + HALF - F(offset)) / F(r)) for i in range(count)]


# --- Color spaces ----------------------------------------------------------------------------------------------------

def times(m, v):
    return [sum(a * b for a, b in zip(row, v)) for row in m]


def inverse(m):
    (a, b, c), (d, e, f), (g, h, i) = m
    det = a * (e * i - f * h) - b * (d * i - f * g) + c * (d * h - e * g)
    return [[(e * i - f * h) / det, (c * h - b * i) / det, (b * f - c * e) / det],
            [(f * g - d * i) / det, (a * i - c * g) / det, (c * d - a * f) / det],
            [(d * h - e * g) / det, (b * g - a * h) / det, (a * e - b * d) / det]]


def to_linear(v):
    return v / 12.92 if abs(v) <= 0.04045 else math.copysign(((abs(v) + 0.055) / 1.055) ** 2.4, v)


def to_gamma(v):
    return v * 12.92 if abs(v) <= 0.0031308 else math.copysign(1.055 * abs(v) ** (1 / 2.4) - 0.055, v)


def power(gamma):
    return (lambda v: math.copysign(abs(v) ** gamma, v)), (lambda v: math.copysign(abs(v) ** (1 / gamma), v))


PROPHOTO = (lambda v: v / 16 if abs(v) <= 16 / 512 else math.copysign(abs(v) ** 1.8, v),
            lambda v: v * 16 if abs(v) < 1 / 512 else math.copysign(abs(v) ** (1 / 1.8), v))
SRGB_CURVE = (to_linear, to_gamma)
NO_CURVE = (lambda v: v, lambda v: v)
D50 = [0.3457 / 0.3585, 1.0, (1.0 - 0.3457 - 0.3585) / 0.3585]
D65_TO_D50 = [[1.0479297925449969, 0.022946870601609652, -0.05019226628920524],
              [0.02962780877005599, 0.9904344267538799, -0.017073799063418826],
              [-0.009243040646204504, 0.015055191490298152, 0.7518742814281371]]
SRGB = [[506752 / 1228815, 87881 / 245763, 12673 / 70218],
        [87098 / 409605, 175762 / 245763, 12673 / 175545],
        [7918 / 409605, 87881 / 737289, 1001167 / 1053270]]
P3 = [[608311 / 1250200, 189793 / 714400, 198249 / 1000160],
      [35783 / 156275, 247089 / 357200, 198249 / 2500400],
      [0, 32229 / 714400, 5220557 / 5000800]]
A98 = [[573536 / 994567, 263643 / 1420810, 187206 / 994567],
       [591459 / 1989134, 6239551 / 9945670, 374412 / 4972835],
       [53769 / 1989134, 351524 / 4972835, 4929758 / 4972835]]
REC2020 = [[63426534 / 99577255, 20160776 / 139408157, 47086771 / 278816314],
           [26158966 / 99577255, 472592308 / 697040785, 8267143 / 139408157],
           [0, 19567812 / 697040785, 295819943 / 278816314]]
PROPHOTO_D50 = [[0.79776664490064230, 0.13518129740053308, 0.03134773412839220],
                [0.28807482881940130, 0.71183523424187300, 0.00008993693872564],
                [0, 0, 0.82510460251046020]]
# To XYZ D65: each column of the D50 matrix, adapted.
PROPHOTO_MATRIX = [list(row) for row in zip(*[times(inverse(D65_TO_D50), column) for column in zip(*PROPHOTO_D50)])]
XYZ_TO_LMS = [[0.8190224379967030, 0.3619062600528904, -0.1288737815209879],
              [0.0329836539323885, 0.9292868615863434, 0.0361446663506424],
              [0.0481771893596242, 0.2642395317527308, 0.6335478284694309]]
LMS_TO_OKLAB = [[0.2104542683093140, 0.7936177747023054, -0.0040720430116193],
                [1.9779985324311684, -2.4285922420485799, 0.4505937096174110],
                [0.0259040424655478, 0.7827717124575296, -0.8086757549230774]]


def rgb_space(matrix, curve):
    """(to, from) between the space and XYZ D65, for an RGB space whose matrix goes to XYZ D65."""
    back, (decode, encode) = inverse(matrix), curve
    return (lambda xyz: [encode(v) for v in times(back, xyz)]), (lambda c: times(matrix, [decode(v) for v in c]))


def xyz_to_lab(xyz):
    e, k = 216 / 24389, 24389 / 27
    f = [math.cbrt(v) if v > e else (k * v + 16) / 116 for v in (a / b for a, b in zip(times(D65_TO_D50, xyz), D50))]
    return [116 * f[1] - 16, 500 * (f[0] - f[1]), 200 * (f[1] - f[2])]


def lab_to_xyz(lab):
    e, k = 216 / 24389, 24389 / 27
    y = (lab[0] + 16) / 116
    f = [y + lab[1] / 500, y, y - lab[2] / 200]
    v = [a ** 3 if a ** 3 > e else (116 * a - 16) / k for a in f]
    return times(inverse(D65_TO_D50), [a * b for a, b in zip(v, D50)])


# name: (from XYZ D65, to XYZ D65)
SPACES = {
    'srgb': rgb_space(SRGB, SRGB_CURVE),
    'srgb-linear': rgb_space(SRGB, NO_CURVE),
    'display-p3': rgb_space(P3, SRGB_CURVE),
    'display-p3-linear': rgb_space(P3, NO_CURVE),
    'a98-rgb': rgb_space(A98, power(563 / 256)),
    'rec2020': rgb_space(REC2020, power(2.4)),
    'prophoto-rgb': rgb_space(PROPHOTO_MATRIX, PROPHOTO),
    'xyz': (lambda c: list(c), lambda c: list(c)),
    'xyz-d65': (lambda c: list(c), lambda c: list(c)),
    'xyz-d50': (lambda c: times(D65_TO_D50, c), lambda c: times(inverse(D65_TO_D50), c)),
    'lab': (xyz_to_lab, lab_to_xyz),
    'oklab': (lambda c: times(LMS_TO_OKLAB, [math.cbrt(v) for v in times(XYZ_TO_LMS, c)]),
              lambda c: times(inverse(XYZ_TO_LMS), [v ** 3 for v in times(inverse(LMS_TO_OKLAB), c)])),
}


def convert(color, a, b):
    return list(color) if a == b else SPACES[b][0](SPACES[a][1](color))


# --- Resampling (#resampling) ----------------------------------------------------------------------------------------

def resample(rows, horizontal, vertical, space='srgb', image_space='srgb'):
    """Steps 1 to 5. `rows` is a list of rows of (r, g, b, a), 0 to 255; the result is the same, as real numbers."""
    premultiplied = []
    for row in rows:
        line = []
        for *rgb, a in row:  # Step 1.
            alpha = a / 255
            line.append([v * alpha for v in convert([v / 255 for v in rgb], image_space, space)] + [alpha])
        premultiplied.append(line)
    across = [[[sum(w * line[j][ch] for j, w in taps) for ch in range(4)] for taps in horizontal]
              for line in premultiplied]  # Step 2.
    result = []
    for taps in vertical:
        line = []
        for x in range(len(horizontal)):
            *rgb, a = [sum(w * across[j][x][ch] for j, w in taps) for ch in range(4)]  # Step 3.
            a = min(1.0, max(0.0, a))  # Step 4.
            if a == 0:
                line.append((0.0, 0.0, 0.0, 0.0))
                continue
            back = convert([v / a for v in rgb], space, image_space)  # Step 5.
            line.append((*(255 * min(1.0, max(0.0, v)) for v in back), 255 * a))
        result.append(line)
    return result
