// Helpers for the tests of screen-capture and of protected evaluation, in system-media-queries/screen-capture/tests and
// system-media-queries/privacy-protections/tests: what a document sees, and captures of the tab. Load after
// /resources/testharness.js and support/media-queries.js, and after testdriver.js for capture_test(). A manual test loads it
// without them, for Beacon and CapturedFrame only.
'use strict';

const ACTIVE = '(screen-capture: active)';
const NONE = '(screen-capture: none)';

// The documents to look into: the page's own origin, so that a test can read everything, with and without script.
const DOCUMENTS = [
  ['a document', {}],
  ['a document without script', { sandbox: 'allow-same-origin' }],
];

// What a document says about screen-capture. It fails the calling subtest where the feature isn't known, and where the
// document sees anything but the observable value, none.
function assert_sees_none(win, where) {
  assert_true(win.matchMedia(NONE).matches, `${where}: ${NONE} is known, and matches (Screen Capture, #feature)`);
  assert_false(win.matchMedia(ACTIVE).matches, `${where}: ${ACTIVE} is known, and never matches (Screen Capture, #feature)`);
  assert_true(win.matchMedia(`not ${ACTIVE}`).matches, `${where}: ${ACTIVE} is false, not unknown`);
  assert_false(win.matchMedia('(screen-capture)').matches, `${where}: none is false in a boolean context (Screen Capture, #feature)`);
}

// Adds a frame with one of the DOCUMENTS' attributes, and proves that it knows the feature.
async function add_document(t, attributes, body, style = '') {
  const frame = await add_frame(t, { width: 600, height: 300, ...attributes },
    `<!doctype html><title>frame</title><style>body { margin: 8px; } ${style}</style>${body}<script>document.documentElement.className = 'script';<\/script>`);
  const win = frame.contentWindow;
  assert_equals(win.document.documentElement.className === 'script', !attributes.sandbox, 'precondition: whether script runs in the frame');
  assert_sees_none(win, 'precondition: the frame');
  return win;
}

const next_frame = (win = window) => new Promise((resolve) => win.requestAnimationFrame(resolve));

// ---- Captures of this tab ----

// The runner must accept a capture of this tab: README.md says how. Where it doesn't, or gives a stream that doesn't show
// this page, the result is PRECONDITION_FAILED: it says nothing about the user agent.
const NO_CAPTURE = 'precondition: the test runner lets getDisplayMedia() capture this tab (see system-media-queries/screen-capture/tests/README.md)';
// Only for Chromium's own test runner, content_shell, which otherwise draws no new frames for a capture to show.
window.testRunner?.setAnimationRequiresRaster?.(true);
const after = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// A strip of black and white squares that encodes a number, so that a captured frame says which state of the page it shows.
// All captures of a page share one.
const SQUARE = 16;
const START = [1, 0, 1, 1, 0]; // Then six squares for the number.
const BITS = [32, 16, 8, 4, 2, 1];
class Beacon {
  constructor() {
    this.number = 0;
    this.strip = document.createElement('div');
    this.strip.style.cssText = 'position: fixed; left: 0; top: 0; z-index: 2147483646; pointer-events: none; display: flex';
    this.next();
  }
  next() {
    this.number = (this.number + 1) % 64;
    const bits = [...START, ...BITS.map((bit) => (this.number & bit ? 1 : 0))];
    this.strip.replaceChildren(...bits.map((bit) => {
      const square = document.createElement('i');
      square.style.cssText = `width: ${SQUARE}px; height: ${SQUARE}px; background-color: ${bit ? 'white' : 'black'}; forced-color-adjust: none`;
      return square;
    }));
  }
  // The number that a captured frame shows, or null if it doesn't show this page at the frame's scale. Each square is read
  // near its edges too: at a wrong scale, they are in another square.
  static read(frame) {
    const bits = [];
    for (let i = 0; i < START.length + BITS.length; i++) {
      const seen = new Set();
      for (const [x, y] of [[0.5, 0.5], [0.2, 0.2], [0.8, 0.2], [0.2, 0.8], [0.8, 0.8]]) {
        const pixel = frame.pixel((i + x) * SQUARE, y * SQUARE);
        if (!pixel) return null;
        const [r, g, b] = pixel;
        const light = (r + g + b) / 3;
        if (light > 80 && light < 175) return null;
        seen.add(light > 127 ? 1 : 0);
      }
      if (seen.size > 1) return null;
      bits.push(...seen);
    }
    if (bits.slice(0, START.length).join() !== START.join()) return null;
    return bits.slice(START.length).reduce((number, bit) => number * 2 + bit, 0);
  }
}

// One captured frame. Positions are CSS pixels in this page's viewport. In a capture of the tab, the viewport starts at the top left.
// With `anywhere`, for a manual test, the frame can also be of a window or a screen that shows this page.
class CapturedFrame {
  constructor(video, { anywhere = false } = {}) {
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const context = canvas.getContext('2d', { willReadFrequently: true });
    context.drawImage(video, 0, 0);
    this.image = context.getImageData(0, 0, canvas.width, canvas.height);
    // The captured pixels in a CSS pixel. A capture can show more than the viewport, in a runner whose window is larger than
    // the page. It can also be scaled down to fit a limit: then it is narrower than the viewport, and only its larger areas of
    // one color can be read.
    const whole = [devicePixelRatio, 1].filter((scale) => canvas.width >= innerWidth * scale - 1);
    this.number = null;
    this.left = this.top = 0; // Where the viewport is, in captured pixels.
    for (this.scale of [...whole, canvas.width / innerWidth]) {
      this.number = Beacon.read(this);
      if (this.number !== null) break;
    }
    this.scaled = !whole.includes(this.scale);
    if (anywhere && this.number === null) this.locate();
  }
  // Looks for the strip at any place and scale. Its first five squares are a light one, a dark one, two light ones, and a dark one.
  // The page can show its own capture too, so the largest strip counts.
  locate() {
    const { width, height, data } = this.image;
    const light = (column, row) => {
      const at = (row * width + column) * 4;
      return data[at] + data[at + 1] + data[at + 2] > 381;
    };
    let best = null;
    for (let row = 1; row < height; row += 3) {
      const edges = []; // The columns where light and dark meet.
      for (let column = 1; column < width; column++) if (light(column, row) !== light(column - 1, row)) edges.push(column);
      edges.push(width);
      for (let i = 0; i + 3 < edges.length; i++) {
        const [dark, white, next, end] = edges.slice(i, i + 4);
        const square = (next - dark) / 3;
        if (light(dark, row) || square < 4 || Math.abs(white - dark - square) > 1.5 || end - next < square - 1.5 || (best && square / SQUARE <= best.scale + 0.1)) continue;
        const middles = [dark - square / 2, dark + square / 2, white + square, next + square / 2].map(Math.floor);
        if (middles[0] < 0 || middles[3] >= width) continue;
        let top = row;
        while (top > 0 && middles.map((column) => light(column, top - 1)).join() === 'true,false,true,false') top--;
        // The width of three squares gives the scale only roughly.
        for (let step = 0; step <= 20; step++) {
          this.scale = (square + (step % 2 ? -1 : 1) * Math.ceil(step / 2) * 0.04) / SQUARE;
          this.left = dark - this.scale * SQUARE;
          this.top = top;
          const number = Beacon.read(this);
          if (number === null) continue;
          best = { scale: this.scale, left: this.left, top, number };
          break;
        }
      }
    }
    if (best) Object.assign(this, best);
    else this.left = this.top = 0;
  }
  pixel(x, y) {
    const { width, height, data } = this.image;
    const column = Math.floor(this.left + x * this.scale);
    const row = Math.floor(this.top + y * this.scale);
    if (column < 0 || row < 0 || column >= width || row >= height) return null;
    const at = (row * width + column) * 4;
    return [data[at], data[at + 1], data[at + 2]];
  }
  visible_pixel(x, y) {
    const pixel = this.pixel(x, y);
    // The assertion only when it fails: the harness keeps a record of each one, and pixels() reads many pixels.
    if (!pixel) assert_implements_optional(false, `${NO_CAPTURE}, in a window that shows an 800 by 600 page: ${Math.round(x)}, ${Math.round(y)} isn't in the capture`);
    return pixel;
  }
  // The pixels of an element's box in this page, one for each CSS pixel, or of the box of an element inside `frame`. In a capture
  // that is scaled down, the same thin line or letter gets different pixels at different places, so boxes can't be compared.
  pixels(element, frame = null) {
    assert_implements_optional(!this.scaled, `${NO_CAPTURE}, at its full size: a CSS pixel has ${this.scale.toFixed(3)} captured pixels, and the device pixel ratio is ${devicePixelRatio}`);
    const box = element.getBoundingClientRect();
    const outer = frame?.getBoundingClientRect() ?? { x: 0, y: 0 };
    const list = [];
    for (let y = 0; y < Math.floor(box.height); y++) {
      for (let x = 0; x < Math.floor(box.width); x++) list.push(this.visible_pixel(outer.x + box.x + x + 0.5, outer.y + box.y + y + 0.5));
    }
    return list;
  }
  center(element, frame = null) {
    const box = element.getBoundingClientRect();
    const outer = frame?.getBoundingClientRect() ?? { x: 0, y: 0 };
    return this.visible_pixel(outer.x + box.x + box.width / 2, outer.y + box.y + box.height / 2);
  }
}

class Capture {
  static refused = '';
  // Call it from a user activation. Resolves once the capture has given a frame that shows this page.
  static async start({ onframe } = {}) {
    assert_implements_optional(!Capture.refused, Capture.refused); // Don't wait again for each subtest.
    const capture = new Capture();
    document.documentElement.append((Capture.beacon ??= new Beacon()).strip);
    // The size asks for a capture that isn't scaled down. In Chromium, a tab that is smaller than this size is drawn at up to
    // twice its resolution while it's captured: that changes devicePixelRatio and fires resize events, whatever the page's
    // style is. In content_shell the tab is as large as the page, so there the test asks for exactly that size.
    const [width, height] = window.testRunner ? [innerWidth, innerHeight].map((size) => Math.ceil(size * devicePixelRatio)) : [4096, 4096];
    const button = test_driver.bless('start a capture of this tab', () => {
      const stream = navigator.mediaDevices.getDisplayMedia({
        video: { displaySurface: 'browser', resizeMode: 'none', width: { ideal: width }, height: { ideal: height }, cursor: 'never' },
        preferCurrentTab: true, selfBrowserSurface: 'include', surfaceSwitching: 'exclude',
      });
      return stream.then((value) => ({ value }), (error) => ({ error }));
    });
    const { value: stream, error } = await Promise.race([button, after(8000).then(() => ({ error: 'no answer to getDisplayMedia()' }))]);
    if (!stream) Capture.refused = `${NO_CAPTURE}: ${error}`;
    assert_implements_optional(!!stream, Capture.refused);
    capture.stream = stream;
    const video = capture.video = document.createElement('video');
    video.muted = true;
    video.srcObject = stream;
    if (onframe) {
      const each = () => {
        onframe(new CapturedFrame(video));
        video.requestVideoFrameCallback(each);
      };
      video.requestVideoFrameCallback(each);
    }
    await Promise.race([video.play(), after(5000)]);
    try {
      await capture.frame();
    } catch (error) {
      Capture.refused = error.message; // Another try would wait as long, and end the same way.
      throw error;
    }
    return capture;
  }
  // Resolves with a captured frame that was painted after this call. One that isn't is never returned, however slow the
  // capture is.
  async frame() {
    const numbers = new Set();
    // The beacon changes several times, because a capture that has only started may miss the first change, and a page that
    // doesn't change gives no new frames.
    for (let i = 0; i < 32; i++) {
      Capture.beacon.next();
      numbers.add(Capture.beacon.number);
      for (let j = 0; j < 8; j++) {
        await after(30);
        if (!this.video.videoWidth) continue;
        const frame = new CapturedFrame(this.video);
        if (numbers.has(frame.number)) return frame;
      }
    }
    assert_implements_optional(false, `${NO_CAPTURE}: the captured frames don't show this page`);
  }
  // The color at a position inside a frame that has only just loaded. Until a frame has painted for the first time, a capture shows this
  // page's white background there.
  async pixel_in_frame(x, y) {
    let pixel;
    for (let i = 0; i < 20; i++) {
      pixel = (await this.frame()).visible_pixel(x, y);
      if (Math.min(...pixel) < 200) break;
    }
    return pixel;
  }
  stop() {
    this.stream.getTracks().forEach((track) => track.stop());
  }
}

// A subtest that runs while the tab is captured. It gets one capture that all of the file's subtests share, unless it
// asks for its own. First it proves that the feature is known, so that it fails in a browser without the feature.
let shared = null;
function capture_test(body, name, { own = false } = {}) {
  promise_test(async (t) => {
    assert_true(query_is_known(ACTIVE), `precondition: ${ACTIVE} is known`);
    if (own) {
      await body(t);
      return;
    }
    shared ??= Capture.start();
    await body(t, await shared);
  }, name);
}
async function start_own_capture(t, options) {
  const capture = await Capture.start(options);
  t.add_cleanup(() => capture.stop());
  return capture;
}

// ---- Colors ----

const RED = 'rgb(255, 0, 0)';
const GREEN = 'rgb(0, 160, 0)';
const BLUE = 'rgb(0, 0, 255)';
const text_of = ([r, g, b]) => `rgb(${r}, ${g}, ${b})`;
// Whether a captured pixel is closer to `color` than to any of the others: video formats change colors a little.
function assert_captured_color(pixel, color, others, message) {
  const distance = (name) => Math.hypot(...name.match(/\d+/g).map((value, i) => value - pixel[i]));
  const nearest = [color, ...others].sort((a, b) => distance(a) - distance(b))[0];
  assert_equals(nearest, color, `${message}; captured ${text_of(pixel)}, which is nearest to`);
}
