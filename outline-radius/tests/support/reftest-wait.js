// For the outline-radius reftests that draw text in Ahem. Load it in the <head> of a page whose root has
// class="reftest-wait": once Ahem has loaded and two frames have been drawn, the class comes off and the page is
// captured.
'use strict';
document.addEventListener('DOMContentLoaded', async () => {
  await document.fonts.load('20px Ahem');
  await document.fonts.ready;
  for (let i = 0; i < 2; i++) await new Promise((resolve) => requestAnimationFrame(() => resolve()));
  document.documentElement.classList.remove('reftest-wait');
});
