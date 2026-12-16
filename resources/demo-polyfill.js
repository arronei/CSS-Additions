// Loads a demo's polyfill and shows, in a badge in the corner, whether the browser's own implementation or the
// polyfill is running. Add ?polyfill=off to the demo's address to skip the polyfill, so a browser build with the
// feature shows its own behavior, and a browser without it shows that it doesn't work. Use it in place of the
// polyfill's <script> (the same file is in HTML-Additions and CSS-Additions; keep them identical):
//
//   <script src="../../resources/demo-polyfill.js" data-polyfill="x.js"
//           data-native="'x' in HTMLElement.prototype"></script>
//
// data-polyfill: the polyfill's scripts, relative to the demo, separated by spaces. They load in order, before the
//   rest of the page, as the <script> elements they replace did.
// data-native: a JavaScript expression that is true when the browser implements the feature, the same check the
//   polyfill makes before it steps aside. It runs before the polyfill loads. Leave it out when a page can't tell.
(() => {
  'use strict';
  const script = document.currentScript;
  const params = new URLSearchParams(location.search);
  const off = params.get('polyfill') === 'off';

  let native = null;
  if (script.dataset.native) {
    try { native = !!Function(`"use strict"; return (${script.dataset.native});`)(); } catch { native = false; }
  }

  // document.write keeps the polyfill synchronous, so the page's own scripts after this one still see it.
  if (!off) {
    for (const src of (script.dataset.polyfill || '').split(/\s+/).filter(Boolean)) {
      document.write(`<script src="${src.replace(/[&"<]/g, (c) => `&#${c.charCodeAt(0)};`)}"><\/script>`);
    }
  }

  const [state, text] =
    native === true ? ['native', 'Native: this browser implements the feature' + (off ? '' : ', so the polyfill steps aside')] :
    native === false && !off ? ['polyfill', 'Polyfill: this browser doesn’t implement the feature'] :
    native === false ? ['missing', 'Polyfill off: this browser doesn’t implement the feature, so the demo won’t work'] :
    off ? ['missing', 'Polyfill off'] : ['polyfill', 'Polyfill on'];
  if (off) params.delete('polyfill'); else params.set('polyfill', 'off');
  const toggle = `${location.pathname}${params.size ? `?${params}` : ''}${location.hash}`;

  const show = () => {
    const badge = document.createElement('aside');
    badge.setAttribute('aria-label', 'Polyfill status');
    badge.dataset.state = state;
    badge.attachShadow({ mode: 'open' }).innerHTML = `<style>
      :host { all: initial; position: fixed; inset: auto 12px 12px auto; z-index: 2147483647; max-width: min(28em, calc(100vw - 24px));
        padding: 6px 10px; border-radius: 6px; font: 13px/1.4 system-ui, sans-serif; color: #1f2328;
        background: #fff8c5; border: 1px solid #d4a72c; box-shadow: 0 2px 8px rgb(0 0 0 / .15); }
      :host([data-state=native]) { background: #dafbe1; border-color: #4ac26b; }
      :host([data-state=missing]) { background: #ffebe9; border-color: #ff8182; }
      a { color: #0969da; margin-inline-start: .5em; white-space: nowrap; }
    </style><span></span><a></a>`;
    badge.shadowRoot.querySelector('span').textContent = text + '.';
    const link = badge.shadowRoot.querySelector('a');
    link.href = toggle;
    link.textContent = off ? 'Turn the polyfill on' : 'Turn the polyfill off';
    document.body.append(badge);
  };
  if (document.body && document.readyState !== 'loading') show();
  else document.addEventListener('DOMContentLoaded', show);
})();
