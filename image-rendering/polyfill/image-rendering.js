// Polyfill for the image-rendering filter keywords: https://arronei.github.io/CSS-Additions/image-rendering/spec/
//
// Browsers drop `image-rendering: box`, so this script copies every image-rendering declaration in the page's style
// sheets to a custom property, --image-rendering, which inherits as image-rendering does. A script can't change how
// the browser scales an image, so for each <img> whose --image-rendering names a filter, the script resamples the
// image itself, with the spec's filters, to the device pixels it covers. It shows the result as the <img>'s
// background, one bitmap pixel to one device pixel, and moves the <img>'s own image out of its box, where the
// browser's `overflow: clip` for images hides it.
//
// TODO: arronei: only <img> elements, in the document and not in shadow roots. Background images, videos, and
// canvases are scaled by the browser as before.
// TODO: arronei: images are resampled on the main thread when they load or change size, at most once a frame. A large
// image with lanczos can take a moment. A worker would keep the page responsive.
// TODO: arronei: transforms and zoom aren't part of the scale, and an image's box is assumed to start on a device
// pixel. Both are true of most images.
// TODO: arronei: `in` blends in srgb, srgb-linear, xyz, xyz-d50, xyz-d65, and oklab. display-p3, a98-rgb,
// prophoto-rgb, rec2020, and lab blend in srgb, with a console warning.
//
// Copyright (c) 2026 Arron Eicholz. BSD 3-Clause License: https://github.com/arronei/CSS-Additions#license-and-credit
(() => {
  'use strict';

  const FILTERS = new Set(['nearest-neighbor', 'box', 'bilinear', 'bicubic', 'lanczos']);
  const HINTS = new Set(['auto', 'smooth', 'high-quality', 'pixelated', 'crisp-edges']);
  const SPACES = new Set(['srgb', 'srgb-linear', 'display-p3', 'a98-rgb', 'prophoto-rgb', 'rec2020', 'lab', 'oklab',
    'xyz', 'xyz-d50', 'xyz-d65']);
  // The filter used for a hint keyword with `in`, where the spec lets the browser choose. pixelated and crisp-edges
  // are left to the browser.
  const HINT_FILTER = { auto: 'bilinear', smooth: 'bilinear', 'high-quality': 'lanczos' };

  // ---------------------------------------------------------------------------------------------------------------
  // Values

  // { keyword, space, hasSpace } for a valid image-rendering value, or null.
  function parse(value) {
    const m = /^\s*([a-z-]+)(?:\s+in\s+([a-z0-9-]+))?\s*$/i.exec(value);
    if (!m) return null;
    const keyword = m[1].toLowerCase();
    const space = (m[2] || 'srgb').toLowerCase();
    if (!FILTERS.has(keyword) && !HINTS.has(keyword)) return null;
    if (!SPACES.has(space)) return null;
    return { keyword, space, hasSpace: Boolean(m[2]) };
  }

  // { filter, space } for an element whose image-rendering is drawn by this script, or null.
  function chosen(style) {
    const value = parse(style.getPropertyValue('--image-rendering'));
    if (!value) return null;
    const filter = FILTERS.has(value.keyword) ? value.keyword : value.hasSpace && HINT_FILTER[value.keyword];
    return filter ? { filter, space: value.space } : null;
  }

  // ---------------------------------------------------------------------------------------------------------------
  // Resampling, as the spec's Resampling section says

  const sinc = (x) => (x === 0 ? 1 : Math.sin(Math.PI * x) / (Math.PI * x));
  const KERNELS = {
    box: [0.5, (x) => (x > -0.5 && x <= 0.5 ? 1 : 0)],
    bilinear: [1, (x) => Math.max(0, 1 - Math.abs(x))],
    bicubic: [2, (x) => {
      x = Math.abs(x);
      return x < 1 ? 1.5 * x ** 3 - 2.5 * x ** 2 + 1 : x < 2 ? -0.5 * x ** 3 + 2.5 * x ** 2 - 4 * x + 2 : 0;
    }],
    lanczos: [3, (x) => (Math.abs(x) < 3 ? sinc(x) * sinc(x / 3) : 0)],
  };

  // For each of `count` device pixels along an axis of `n` image pixels: the first image pixel it uses, and the
  // weights of that pixel and the ones after it. Device pixel i's center is at image position (i + 0.5 - offset) / scale.
  function taps(n, count, scale, offset, filter) {
    const out = [];
    for (let i = 0; i < count; i++) {
      const p = (i + 0.5 - offset) / scale;
      const nearest = Math.min(n - 1, Math.max(0, Math.floor(p)));
      if (filter === 'nearest-neighbor') {
        out.push([nearest, [1]]);
        continue;
      }
      const [support, kernel] = KERNELS[filter];
      const s = Math.max(1, 1 / scale);
      const c = p - 0.5;
      const first = Math.max(0, Math.ceil(c - support * s));
      const last = Math.min(n - 1, Math.floor(c + support * s));
      const weights = [];
      let sum = 0;
      for (let j = first; j <= last; j++) {
        const w = kernel((j - c) / s);
        weights.push(w);
        sum += w;
      }
      out.push(sum ? [first, weights.map((w) => w / sum)] : [nearest, [1]]);
    }
    return out;
  }

  // Color conversions, from sRGB-encoded values in 0..1. Every linear-light space gives the same result as
  // srgb-linear, because filtering and the conversion between them are both linear, and nothing is clamped between.
  const toLinear = (v) => (Math.abs(v) <= 0.04045 ? v / 12.92 : Math.sign(v) * ((Math.abs(v) + 0.055) / 1.055) ** 2.4);
  const toGamma = (v) => (Math.abs(v) <= 0.0031308 ? v * 12.92 : Math.sign(v) * (1.055 * Math.abs(v) ** (1 / 2.4) - 0.055));
  const LINEAR = new Set(['srgb-linear', 'xyz', 'xyz-d50', 'xyz-d65']);
  const SPACE = {
    srgb: [(c) => c, (c) => c],
    linear: [(c) => c.map(toLinear), (c) => c.map(toGamma)],
    oklab: [
      (c) => {
        const [r, g, b] = c.map(toLinear);
        const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
        const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
        const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
        return [0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s,
          1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s,
          0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s];
      },
      ([L, a, b]) => {
        const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
        const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
        const s = (L - 0.0894841775 * a - 1.2914855480 * b) ** 3;
        return [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
          -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
          -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s].map(toGamma);
      },
    ],
  };
  let warned = false;
  function conversions(space) {
    if (space === 'srgb' || space === 'oklab') return SPACE[space];
    if (LINEAR.has(space)) return SPACE.linear;
    if (!warned) console.warn(`image-rendering polyfill: "in ${space}" blends in srgb.`);
    warned = true;
    return SPACE.srgb;
  }

  // Resamples an ImageData-like { width, height, data } to an ImageData of `width` x `height` device pixels.
  // `scaleX` and `scaleY` are the scale factors, and `offsetX` and `offsetY` are where the image's first edge is, in
  // device pixels from the output's first edge.
  function resample(source, { width, height, filter, space = 'srgb', scaleX, scaleY, offsetX = 0, offsetY = 0 }) {
    const { width: w, height: h, data } = source;
    const [into, back] = conversions(space);
    const px = new Float64Array(w * h * 4);
    for (let i = 0; i < data.length; i += 4) {
      const a = data[i + 3] / 255;
      const c = into([data[i] / 255, data[i + 1] / 255, data[i + 2] / 255]);
      px[i] = c[0] * a;
      px[i + 1] = c[1] * a;
      px[i + 2] = c[2] * a;
      px[i + 3] = a;
    }
    const tx = taps(w, width, scaleX, offsetX, filter);
    const ty = taps(h, height, scaleY, offsetY, filter);

    const mid = new Float64Array(width * h * 4); // Rows first, at full precision.
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < width; x++) {
        const [first, weights] = tx[x];
        const o = (y * width + x) * 4;
        for (let k = 0; k < weights.length; k++) {
          const i = (y * w + first + k) * 4;
          const wk = weights[k];
          mid[o] += wk * px[i];
          mid[o + 1] += wk * px[i + 1];
          mid[o + 2] += wk * px[i + 2];
          mid[o + 3] += wk * px[i + 3];
        }
      }
    }

    const out = new ImageData(width, height);
    const acc = [0, 0, 0, 0];
    for (let y = 0; y < height; y++) {
      const [first, weights] = ty[y];
      for (let x = 0; x < width; x++) {
        acc.fill(0);
        for (let k = 0; k < weights.length; k++) {
          const i = ((first + k) * width + x) * 4;
          for (let ch = 0; ch < 4; ch++) acc[ch] += weights[k] * mid[i + ch];
        }
        const a = Math.min(1, Math.max(0, acc[3]));
        if (!a) continue; // Transparent black.
        const c = back([acc[0] / a, acc[1] / a, acc[2] / a]);
        const o = (y * width + x) * 4;
        for (let ch = 0; ch < 3; ch++) out.data[o + ch] = Math.round(255 * Math.min(1, Math.max(0, c[ch])));
        out.data[o + 3] = Math.round(255 * a);
      }
    }
    return out;
  }

  if (CSS.supports('image-rendering', 'box')) {
    window.ImageRenderingFilters = { update() {}, resample };
    return;
  }

  // ---------------------------------------------------------------------------------------------------------------
  // Images

  const MARK = 'data-image-rendering-polyfill';
  const sheet = new CSSStyleSheet();
  // In a constructed style sheet, which the rewriting below doesn't read, so its image-rendering isn't copied.
  sheet.replaceSync(`img[${MARK}] {
    object-position: -99999px -99999px !important;
    background-image: var(--image-rendering-bitmap) !important;
    background-size: var(--image-rendering-size) !important;
    background-position: var(--image-rendering-position) !important;
    background-repeat: no-repeat !important;
    background-origin: content-box !important;
    background-clip: content-box !important;
    image-rendering: pixelated !important;
  }`);
  document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];

  const sources = new Map(); // URL -> Promise of its ImageData, or of null if it can't be read
  const shown = new WeakMap(); // <img> -> { key, url } of the bitmap it shows
  const pending = new WeakMap(); // <img> -> the key of the bitmap being made for it

  // The image's own pixels, at its full size, oriented. Fetching gives the real pixels of a srcset image, which
  // naturalWidth reports at its density-corrected size. A cross-origin image without CORS can't be read.
  function pixelsOf(url) {
    if (!sources.has(url)) {
      sources.set(url, (async () => {
        try {
          const bitmap = await createImageBitmap(await (await fetch(url)).blob());
          const canvas = new OffscreenCanvas(bitmap.width, bitmap.height);
          const context = canvas.getContext('2d', { willReadFrequently: true });
          context.drawImage(bitmap, 0, 0);
          return context.getImageData(0, 0, bitmap.width, bitmap.height);
        } catch {
          return null; // Not readable, or an SVG image, which isn't scaled.
        }
      })());
    }
    return sources.get(url);
  }

  // Splits on spaces that aren't inside parentheses.
  const tokens = (value) => value.match(/(?:[^\s(]|\([^)]*\))+/g) || [];

  // An object-position component, as an offset into `free` CSS pixels.
  function offset(value, free) {
    const calc = /^calc\(\s*([-\d.e]+)%\s*([+-])\s*([-\d.e]+)px\s*\)$/i.exec(value);
    if (calc) return (free * calc[1]) / 100 + (calc[2] === '-' ? -1 : 1) * calc[3];
    if (value.endsWith('%')) return (free * parseFloat(value)) / 100;
    if (value.endsWith('px')) return parseFloat(value);
    return free / 2;
  }

  // Where the image is drawn in the content box, in CSS pixels, from object-fit and object-position.
  function placement(img, style) {
    const px = (name) => parseFloat(style[name]) || 0;
    let width = px('width');
    let height = px('height');
    if (style.boxSizing === 'border-box') {
      width -= px('paddingLeft') + px('paddingRight') + px('borderLeftWidth') + px('borderRightWidth');
      height -= px('paddingTop') + px('paddingBottom') + px('borderTopWidth') + px('borderBottomWidth');
    }
    const w0 = img.naturalWidth;
    const h0 = img.naturalHeight;
    let dw = width;
    let dh = height;
    if (style.objectFit !== 'fill') {
      const contain = Math.min(width / w0, height / h0);
      const k = { contain, cover: Math.max(width / w0, height / h0), none: 1 }[style.objectFit] ?? Math.min(1, contain);
      dw = w0 * k;
      dh = h0 * k;
    }
    const [x = '50%', y = '50%'] = tokens(style.objectPosition);
    return { width, height, x: offset(x, width - dw), y: offset(y, height - dh), dw, dh };
  }

  // The device pixels along one axis whose centers fall in the drawn image and in the content box: the first one, how
  // many, and where the image's first edge is from the first one.
  function span(start, size, box, dpr) {
    const first = Math.max(0, Math.ceil(start * dpr - 0.5));
    const end = Math.min(Math.ceil(box * dpr - 0.5), Math.ceil((start + size) * dpr - 0.5));
    return { first, count: Math.max(0, end - first), offset: start * dpr - first };
  }

  function clear(img) {
    const was = shown.get(img);
    if (!was) return;
    img.removeAttribute(MARK);
    for (const name of ['--image-rendering-bitmap', '--image-rendering-size', '--image-rendering-position']) {
      img.style.removeProperty(name);
    }
    URL.revokeObjectURL(was.url);
    shown.delete(img);
  }

  async function render(img) {
    // Read the author's object-position, not the one this script sets.
    const marked = img.hasAttribute(MARK);
    if (marked) img.removeAttribute(MARK);
    const style = getComputedStyle(img);
    const use = chosen(style);
    const url = img.currentSrc;
    const place = use && img.complete && img.naturalWidth && url && placement(img, style);
    if (marked) img.setAttribute(MARK, '');
    if (!place || place.dw <= 0 || place.dh <= 0) {
      pending.delete(img);
      return clear(img);
    }

    const dpr = devicePixelRatio;
    const key = [url, use.filter, use.space, dpr, place.width, place.height, place.x, place.y, place.dw, place.dh]
      .join(' ');
    if (shown.get(img)?.key === key || pending.get(img) === key) return;
    pending.set(img, key);
    clear(img); // The browser draws the image while it changes, as the spec allows.
    const current = () => pending.get(img) === key;

    const source = await pixelsOf(url);
    if (!current()) return;
    const across = span(place.x, place.dw, place.width, dpr);
    const down = span(place.y, place.dh, place.height, dpr);
    const scaleX = (place.dw * dpr) / (source?.width ?? 1);
    const scaleY = (place.dh * dpr) / (source?.height ?? 1);
    const exact = scaleX === 1 && scaleY === 1 && Number.isInteger(across.offset) && Number.isInteger(down.offset);
    // Leave an image this script can't read, or one that isn't scaled, which the browser draws exactly, to the browser.
    if (!source || exact || !across.count || !down.count) return pending.delete(img);

    const result = resample(source, {
      width: across.count, height: down.count, filter: use.filter, space: use.space,
      scaleX, scaleY, offsetX: across.offset, offsetY: down.offset,
    });
    const canvas = new OffscreenCanvas(result.width, result.height);
    canvas.getContext('2d').putImageData(result, 0, 0);
    const bitmap = URL.createObjectURL(await canvas.convertToBlob());
    if (!current()) return URL.revokeObjectURL(bitmap); // A newer render replaced this one.
    pending.delete(img);
    shown.set(img, { key, url: bitmap });
    img.style.setProperty('--image-rendering-bitmap', `url("${bitmap}")`);
    img.style.setProperty('--image-rendering-size', `${across.count / dpr}px ${down.count / dpr}px`);
    img.style.setProperty('--image-rendering-position', `${across.first / dpr}px ${down.first / dpr}px`);
    img.setAttribute(MARK, '');
  }

  let frame = 0;
  const schedule = () => (frame ||= requestAnimationFrame(() => {
    frame = 0;
    for (const img of document.images) render(img);
  }));

  const resized = new ResizeObserver(schedule);
  const watched = new WeakSet();
  function watch() {
    for (const img of document.images) {
      if (!watched.has(img)) resized.observe(img);
      watched.add(img);
    }
  }
  addEventListener('load', schedule, { capture: true }); // Each <img> that loads, or loads a new srcset candidate.
  let resolution;
  (function watchResolution() {
    resolution = matchMedia(`(resolution: ${devicePixelRatio}dppx)`);
    resolution.addEventListener('change', () => {
      watchResolution();
      schedule();
    }, { once: true });
  })();

  // ---------------------------------------------------------------------------------------------------------------
  // Copying image-rendering to --image-rendering

  // A declaration that hasn't been copied yet: not --image-rendering, not in @supports (...), and not already followed
  // by its copy.
  const DECLARATION =
    /(^|[\s;{])image-rendering(\s*:\s*)([^;}!]*?)(\s*!\s*important)?\s*(?=;|}|$)(?!;\s*--image-rendering)/gi;
  const USES = /image-rendering/i;

  // What the browser can use: a hint keyword without `in`, or the value as written, which it drops if it's new.
  function forBrowser(value) {
    const parsed = parse(value);
    return parsed && HINTS.has(parsed.keyword) ? parsed.keyword : value;
  }
  const copy = (text) => text.replace(DECLARATION, (all, before, colon, value, important = '') =>
    `${before}image-rendering${colon}${forBrowser(value)}${important}; --image-rendering: ${value}${important}`);

  const written = new WeakMap(); // <style> -> the text this script wrote
  const taken = new WeakSet(); // <link> elements already read

  async function rewrite(el) {
    if (el instanceof HTMLStyleElement) {
      if (written.get(el) === el.textContent || !USES.test(el.textContent)) return;
      const text = copy(el.textContent);
      written.set(el, text);
      if (text !== el.textContent) el.textContent = text;
    } else if (el.href && !taken.has(el)) {
      taken.add(el);
      let text;
      try {
        text = await (await fetch(el.href)).text();
      } catch {
        return; // A cross-origin style sheet without CORS can't be read.
      }
      if (!USES.test(text)) return;
      const style = document.createElement('style');
      style.media = el.media;
      style.textContent = copy(text)
        .replace(/url\(\s*(['"]?)([^'")]+)\1\s*\)/gi, (all, q, url) => `url(${q}${new URL(url, el.href).href}${q})`);
      written.set(style, style.textContent);
      el.after(style);
      el.disabled = true;
    }
    schedule();
  }

  function update() {
    document.querySelectorAll('style, link[rel~="stylesheet" i]').forEach(rewrite);
    for (const el of document.querySelectorAll('[style*="image-rendering" i]')) {
      const text = el.getAttribute('style');
      const next = copy(text);
      if (next !== text) el.setAttribute('style', next);
    }
    watch();
    schedule();
  }

  // The marker attribute is this script's own, and toggling it isn't a change to the page.
  new MutationObserver((mutations) => {
    if (mutations.some((m) => m.attributeName !== MARK)) update();
  }).observe(document, { childList: true, subtree: true, characterData: true, attributes: true });
  addEventListener('DOMContentLoaded', update);

  window.ImageRenderingFilters = {
    // Re-read the style sheets and style attributes, for example after script sets a style attribute.
    update,
    // The spec's resampling, for an ImageData. Useful for a canvas, and for checking this script.
    resample,
  };

  update();
})();
