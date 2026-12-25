// Polyfill for Screen Capture Media Query: https://arronei.github.io/CSS-Additions/system-media-queries/screen-capture/spec/
//
// Needs ../../privacy-protections/polyfill/media-feature-privacy.js, loaded first, which rewrites the @media rules.
// This script defines (screen-capture) there as always protected: rules under it change only paint-only properties.
//
// The actual value is `active` while a getDisplayMedia() capture that this page started includes this document, and
// the document is visible.
//
// Copyright (c) 2026 Arron Eicholz. BSD 3-Clause License: https://github.com/arronei/CSS-Additions#license-and-credit
(() => {
  'use strict';

  // matchMedia() sees the observable value, none, in a browser that supports the feature.
  if (matchMedia('(screen-capture: none)').matches) return;

  const set = MediaFeaturePrivacy.define('screen-capture', {
    values: ['none', 'active'],
    falsy: 'none',
    observable: 'none',
    protected: () => true,
    actual: 'none',
  });

  const tracks = new Set();
  let pinned = null;

  // A capture handle lets this page recognize its own tab in a capture of a browser tab.
  // Without a secure context there is no randomUUID(), and no getDisplayMedia() whose capture needs recognizing.
  const handle = crypto.randomUUID?.() ?? '';
  try {
    navigator.mediaDevices?.setCaptureHandleConfig?.({ handle, permittedOrigins: ['*'] });
  } catch {
    // Only a top-level document can set one. A frame then never recognizes its tab.
  }

  // TODO: arronei: a capture of a window can't be matched to the window this page is in, so any window counts.
  // Captures made by other pages, other apps, and the operating system can't be seen at all.
  function includesThisDocument(track) {
    const surface = track.getSettings().displaySurface;
    if (surface === 'browser') return track.getCaptureHandle?.()?.handle === handle;
    return surface === 'monitor' || surface === 'window';
  }

  function update() {
    for (const track of tracks) if (track.readyState === 'ended') tracks.delete(track);
    const captured = [...tracks].some(includesThisDocument) && document.visibilityState === 'visible';
    set(pinned ?? (captured ? 'active' : 'none'));
  }

  const getDisplayMedia = navigator.mediaDevices?.getDisplayMedia;
  if (getDisplayMedia) {
    navigator.mediaDevices.getDisplayMedia = async function (...args) {
      const stream = await getDisplayMedia.apply(this, args);
      for (const track of stream.getVideoTracks()) {
        tracks.add(track);
        track.addEventListener('ended', update);
        // A page that stops its own track gets no 'ended' event.
        const stop = track.stop;
        track.stop = function () {
          stop.call(this);
          update();
        };
      }
      // The capture handle reaches the capturer a moment after the capture starts.
      update();
      setTimeout(update, 500);
      return stream;
    };
  }

  document.addEventListener('visibilitychange', update);

  window.ScreenCaptureMediaQuery = {
    // Pretend a capture includes the page ('active') or doesn't ('none'), or pass null to follow real captures.
    pretend(value) {
      pinned = value;
      update();
    },
    update: MediaFeaturePrivacy.update,
  };
})();
