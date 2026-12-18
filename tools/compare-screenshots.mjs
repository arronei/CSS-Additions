// Compares two PNG screenshots for the reftests in run-tests.mjs.
//
// Two screenshots look the same when no place in them differs by more than a tolerance, where a place is three
// pixels side by side and its color is their average. Averaging allows text to sit a fraction of a pixel to one side,
// which happens when one page styles a run of text in pieces and the other styles it whole. A wrong color, missing
// text, or anything that has moved by a pixel or more still shows.
import { inflateSync } from 'node:zlib';

// Per channel, of 255. Text that sits a fraction of a pixel apart differs by up to 24 in the highlight reftests, and
// a wrong token color by 99 or more.
const TOLERANCE = 48;

// Decodes an 8-bit, non-interlaced PNG, which is what Chrome's screenshots are.
function decode(png) {
  let width, height, channels;
  const parts = [];
  for (let offset = 8; offset < png.length;) {
    const length = png.readUInt32BE(offset);
    const type = png.toString('latin1', offset + 4, offset + 8);
    const body = png.subarray(offset + 8, offset + 8 + length);
    if (type === 'IHDR') {
      width = body.readUInt32BE(0);
      height = body.readUInt32BE(4);
      channels = { 0: 1, 2: 3, 4: 2, 6: 4 }[body[9]];
      if (body[8] !== 8 || !channels || body[12]) throw new Error('The screenshot is in a PNG format this script does not read.');
    } else if (type === 'IDAT') {
      parts.push(body);
    }
    offset += 12 + length;
  }
  const raw = inflateSync(Buffer.concat(parts));
  const stride = width * channels;
  const data = Buffer.alloc(stride * height);
  for (let y = 0; y < height; y++) {
    const filter = raw[y * (stride + 1)];
    const from = y * (stride + 1) + 1;
    const row = y * stride;
    for (let x = 0; x < stride; x++) {
      const left = x >= channels ? data[row + x - channels] : 0;
      const up = y ? data[row - stride + x] : 0;
      const upLeft = y && x >= channels ? data[row - stride + x - channels] : 0;
      let predicted = 0;
      if (filter === 1) predicted = left;
      else if (filter === 2) predicted = up;
      else if (filter === 3) predicted = (left + up) >> 1;
      else if (filter === 4) {
        const p = left + up - upLeft;
        const [a, b, c] = [Math.abs(p - left), Math.abs(p - up), Math.abs(p - upLeft)];
        predicted = a <= b && a <= c ? left : b <= c ? up : upLeft;
      }
      data[row + x] = raw[from + x] + predicted;
    }
  }
  return { width, height, channels, data };
}

// The number of places where the two differ, and the largest difference found. A place is three pixels side by side,
// and its color is their average.
function differences(a, b) {
  const { width, height, channels } = a;
  let count = 0;
  let largest = 0;
  for (let y = 0; y < height; y++) {
    for (let x = 1; x < width - 1; x++) {
      const at = (y * width + x) * channels;
      let worst = 0;
      for (let c = 0; c < channels; c++) {
        const sumA = a.data[at + c - channels] + a.data[at + c] + a.data[at + c + channels];
        const sumB = b.data[at + c - channels] + b.data[at + c] + b.data[at + c + channels];
        worst = Math.max(worst, Math.abs(sumA - sumB) / 3);
      }
      if (worst > TOLERANCE) count++;
      largest = Math.max(largest, worst);
    }
  }
  return { count, largest };
}

// Takes two base64 PNGs. Returns { same, exact, pixels }: whether they look the same, whether every pixel is equal,
// and in how many places they differ.
export function compareScreenshots(first, second) {
  if (first === second) return { same: true, exact: true, pixels: 0 };
  const a = decode(Buffer.from(first, 'base64'));
  const b = decode(Buffer.from(second, 'base64'));
  if (a.width !== b.width || a.height !== b.height || a.channels !== b.channels) {
    return { same: false, exact: false, pixels: Math.max(a.width * a.height, b.width * b.height) };
  }
  const { count } = differences(a, b);
  return { same: count === 0, exact: false, pixels: count };
}

// WPT's reftest comparison, for run-tests.mjs in CSS-Additions, where reftests give their tolerance with
// <meta name="fuzzy">. Takes two base64 PNGs. Returns { maxDifference, pixels }: the largest difference in any color
// channel of any pixel, of 255, and how many pixels differ at all. Images of different sizes differ everywhere.
export function pixelDifferences(first, second) {
  if (first === second) return { maxDifference: 0, pixels: 0 };
  const a = decode(Buffer.from(first, 'base64'));
  const b = decode(Buffer.from(second, 'base64'));
  if (a.width !== b.width || a.height !== b.height || a.channels !== b.channels) {
    return { maxDifference: 255, pixels: Math.max(a.width * a.height, b.width * b.height) };
  }
  let maxDifference = 0;
  let pixels = 0;
  for (let at = 0; at < a.data.length; at += a.channels) {
    let worst = 0;
    for (let c = 0; c < a.channels; c++) worst = Math.max(worst, Math.abs(a.data[at + c] - b.data[at + c]));
    if (worst) pixels++;
    maxDifference = Math.max(maxDifference, worst);
  }
  return { maxDifference, pixels };
}
