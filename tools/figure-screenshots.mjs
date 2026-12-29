// Regenerates a spec's images, <proposal>/spec/images/*.png, from <proposal>/polyfill/figures.html.
//
// Usage:  node tools/figure-screenshots.mjs <proposal>…
//
// Needs Node 22 or later and Chrome; see chrome.mjs. Each element with class "shot" on that page becomes one image,
// at 2x, in the light color scheme. Its id is "shot-" and the image's name. A page that draws something in script sets
// document.documentElement.dataset.ready when it is done, and has class "wait" on <html> until then.
// The script prints each image's CSS size, which is what the width and height attributes in index.bs should be.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { launchChrome, sleep } from './chrome.mjs';

const proposals = process.argv.slice(2).map((name) => name.replace(/[\\/]+$/, ''));
if (!proposals.length) {
  console.error('Usage: node tools/figure-screenshots.mjs <proposal>…');
  process.exit(1);
}

const chrome = await launchChrome();
const { send, evaluate } = chrome;

try {
  await send('Emulation.setDeviceMetricsOverride', { width: 800, height: 2400, deviceScaleFactor: 2, mobile: false });
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: 'light' }] });
  await send('Page.enable');

  for (const proposal of proposals) {
    const root = new URL(`../${proposal}/`, import.meta.url);
    const out = fileURLToPath(new URL('spec/images/', root));
    await send('Page.navigate', { url: new URL('polyfill/figures.html', root).href });
    await sleep(1500);
    for (let i = 0; !await evaluate(`!document.documentElement.matches('.wait:not([data-ready])')`); i++) {
      if (i === 50) throw new Error(`${proposal}/polyfill/figures.html didn't finish drawing.`);
      await sleep(200);
    }

    const shots = await evaluate(`[...document.querySelectorAll('.shot')].map((shot) => {
      const r = shot.getBoundingClientRect();
      return { name: shot.id.replace(/^shot-/, ''), x: r.x, y: r.y, width: r.width, height: r.height };
    })`);
    if (!shots.length) throw new Error(`${proposal}/polyfill/figures.html has no .shot elements.`);
    mkdirSync(out, { recursive: true });
    for (const { name, ...clip } of shots) {
      const { data } = await send('Page.captureScreenshot', { format: 'png', clip: { ...clip, scale: 1 } });
      writeFileSync(join(out, `${name}.png`), Buffer.from(data, 'base64'));
      console.log(`${proposal}/spec/images/${name}.png  ${Math.round(clip.width)}x${Math.round(clip.height)}`);
    }
  }
} finally {
  await chrome.close();
}
