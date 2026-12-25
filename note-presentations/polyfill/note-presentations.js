// Polyfill for the note presentations proposal. See ../spec/index.bs.
//
// The proposal styles the note element, which is an HTML proposal, so it needs a polyfill of that element too.
// note-element.js, beside this file, is this proposal's own copy of one: it holds the numbering, calls, and
// placement of notes, with sidenotes and popover notes behind a switch. This file turns the switch on and loads it.
// Load this file with a plain <script>, and keep the two files side by side.
//
// Copyright (c) 2026 Arron Eicholz. BSD 3-Clause License: https://github.com/arronei/CSS-Additions#license-and-credit
(() => {
  'use strict';
  if (CSS.supports('float', 'sidenote')) return;
  window.notePresentationsPolyfill = true;
  const own = document.currentScript;
  const url = new URL('note-element.js', own.src).href;
  if (document.readyState === 'loading') {
    // Written into the page, so that it runs before the scripts after this one, as this one does.
    const nonce = own.nonce ? ` nonce="${own.nonce}"` : '';
    document.write(`<script src="${url}"${nonce}><\/script>`);
  } else {
    const script = document.createElement('script');
    script.src = url;
    own.after(script);
  }
})();
