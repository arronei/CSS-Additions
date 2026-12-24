// Computes what image-rendering's filters must draw, from the formulas of the spec's Resampling section, for the manual
// test page and the native demo. It draws nothing on a page's images: it isn't a polyfill. A page compares the
// browser's own drawing with the image this makes.
//
//   const image = SpecReference.image(16, 16, (x, y) => [r, g, b, a]);   // { width, height, data, url }
//   SpecReference.resample(image, { width, height, filter, space })      // the same, `width` x `height` device pixels
//   SpecReference.difference(live, image)  // HTML: `live` (an element, as HTML) minus a reference image, made 32
//                                          // times brighter: black, or nearly, where they differ by at most 1, as
//                                          // the spec allows.
//   SpecReference.css(n)                   // n device pixels, as a CSS length
//
// Sections are anchors in https://arronei.github.io/CSS-Additions/image-rendering/spec/.
(() => {
  'use strict';

  const sinc = (x) => (x === 0 ? 1 : Math.sin(Math.PI * x) / (Math.PI * x));
  const kernels = { // #kernel
    box: (x) => (x > -0.5 && x <= 0.5 ? 1 : 0),
    bilinear: (x) => Math.max(0, 1 - Math.abs(x)),
    bicubic(x) {
      const d = Math.abs(x);
      if (d < 1) return 1.5 * d ** 3 - 2.5 * d ** 2 + 1;
      return d < 2 ? -0.5 * d ** 3 + 2.5 * d ** 2 - 4 * d + 2 : 0;
    },
    lanczos: (x) => (Math.abs(x) < 3 ? sinc(x) * sinc(x / 3) : 0),
  };

  // #one-axis: for each of m device pixels, the image pixels it uses and their weights. The image has n pixels and fills
  // the m device pixels, so device pixel i's center is at (2i + 1)n / 2m, which stays exact when it falls on an edge. A
  // kernel's x is also one division of whole numbers, so that it is exactly 0.5 where box's interval ends.
  function axis(n, m, filter) {
    return Array.from({ length: m }, (_, i) => {
      const p = ((2 * i + 1) * n) / (2 * m);
      if (filter === 'nearest-neighbor') return [[Math.min(n - 1, Math.floor(p)), 1]];
      const s = Math.max(1, n / m);
      const taps = [];
      let sum = 0;
      for (let j = Math.max(0, Math.floor(p - 3 * s - 1)); j < Math.min(n, p + 3 * s + 1); j++) {
        const weight = kernels[filter](((2 * j + 1) * m - (2 * i + 1) * n) / (2 * Math.max(n, m)));
        if (weight) taps.push([j, weight]);
        sum += weight;
      }
      return taps.map(([j, weight]) => [j, weight / sum]);
    });
  }

  const toLinear = (v) => (Math.abs(v) <= 0.04045 ? v / 12.92 : Math.sign(v) * ((Math.abs(v) + 0.055) / 1.055) ** 2.4);
  const toGamma = (v) => (Math.abs(v) <= 0.0031308 ? v * 12.92 : Math.sign(v) * (1.055 * Math.abs(v) ** (1 / 2.4) - 0.055));
  const spaces = { // [from sRGB, to sRGB]
    srgb: [(v) => v, (v) => v],
    'srgb-linear': [toLinear, toGamma],
  };

  function withURL(width, height, data) {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    canvas.getContext('2d').putImageData(new ImageData(data, width, height), 0, 0);
    return { width, height, data, url: canvas.toDataURL() };
  }

  function image(width, height, paint) {
    const data = new Uint8ClampedArray(width * height * 4);
    for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) data.set(paint(x, y), (y * width + x) * 4);
    return withURL(width, height, data);
  }

  function resample(source, { width, height, filter, space = 'srgb' }) { // #resampling
    const [into, back] = spaces[space];
    const { width: w, height: h, data } = source;
    const pixels = new Float64Array(w * h * 4);
    for (let i = 0; i < pixels.length; i += 4) { // Step 1.
      const alpha = data[i + 3] / 255;
      for (let c = 0; c < 3; c++) pixels[i + c] = into(data[i + c] / 255) * alpha;
      pixels[i + 3] = alpha;
    }
    const rows = new Float64Array(width * h * 4);
    axis(w, width, filter).forEach((taps, x) => { // Step 2.
      for (let y = 0; y < h; y++) {
        for (const [j, weight] of taps) for (let c = 0; c < 4; c++) rows[(y * width + x) * 4 + c] += weight * pixels[(y * w + j) * 4 + c];
      }
    });
    const out = new Uint8ClampedArray(width * height * 4);
    axis(h, height, filter).forEach((taps, y) => { // Step 3.
      for (let x = 0; x < width; x++) {
        const sum = [0, 0, 0, 0];
        for (const [j, weight] of taps) for (let c = 0; c < 4; c++) sum[c] += weight * rows[(j * width + x) * 4 + c];
        const alpha = Math.min(1, Math.max(0, sum[3])); // Step 4.
        if (alpha === 0) continue;
        const color = sum.slice(0, 3).map((v) => Math.min(1, Math.max(0, back(v / alpha)))); // Step 5.
        out.set([...color, alpha].map((v) => Math.round(255 * v)), (y * width + x) * 4);
      }
    });
    return withURL(width, height, out);
  }

  // Device pixels, as a CSS length. A page that uses this is right until the device pixel ratio changes.
  const css = (n) => `${n / devicePixelRatio}px`;

  function difference(live, reference) {
    const size = `width: ${css(reference.width)}; height: ${css(reference.height)}`;
    return `<div style="position: relative; display: inline-block; vertical-align: top; ${size}; background: black; isolation: isolate; filter: brightness(32); overflow: hidden">
      <img alt="" src="${reference.url}" style="position: absolute; left: 0; top: 0; ${size}; image-rendering: pixelated">
      <div style="position: absolute; left: 0; top: 0; mix-blend-mode: difference; line-height: 0">${live}</div></div>`;
  }

  window.SpecReference = { image, resample, difference, css };
})();
