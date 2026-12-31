# Daily patches

[Web Platform Incubator (WPI)](https://github.com/arronei/web-platform-incubator) writes patches for the proposals here, so you
can build a browser that runs a proposal natively, without its polyfill, and run the proposal's tests against it. Each
patch lives with its proposal, in the proposal's `patch/` folder. This page says how the patches are made and how to
use them.

Patches for HTML proposals are on the [HTML Additions daily patches](https://arronei.github.io/HTML-Additions/daily-patch/)
page.

## Patches are provided as is

The patches are experiments. **They come with no guarantee that they build, work correctly, or are secure.** They are
written and reviewed by AI, not by a browser's own reviewers. Use them in a separate test build, not in the browser you rely
on or in a product.

## Get a patch

Each proposal on the [home page](../) that has a patch links to the patch's own page. It says:

- the browser revision the patch was made against,
- whether it has been built and tested, and how each check went,
- which parts of the proposal it implements, and which it doesn't yet,
- how to apply it, build it, and turn it on, and
- what changed since the last version.

A few proposals don't have a patch yet, and the ones still being drafted won't get one until their design settles.

## Choose a patch

A proposal can have several patches: three for Chromium today, and others for other browsers as they're written. The
**Download** menu on the proposal's card on the [home page](../) lists them.

### Chromium

The three Chromium patches add the same feature. They differ in how it's turned on:

| Patch | How to turn it on | Checks |
| --- | --- | --- |
| CSS Additions flag | Set **Enable CSS Additions** to Enabled in `chrome://flags`. This is the one to use if you just want to try a proposal. | Tested, with the results on the patch's page |
| Experimental features flag | Set **Experimental Web Platform features** to Enabled in `chrome://flags`. That's Chromium's own flag, and it turns on Chromium's other experimental features too. | Not tested |
| No flag | Nothing to turn on: the feature is always on. This is for a browser that wants the change without a flag. | Not tested |

A script makes the last two from the first one, each time that one changes. They're compiled now and then, but the test
results are only for the first.

### Firefox

No CSS proposal has a Firefox patch yet. When one does, the feature will have its own preference in `about:config`.

### Safari

There are no patches for Safari yet.

## What "daily" means

WPI looks for new and changed proposals every day, but not every patch changes, or is built, every day.
Go by the date and browser revision shown with each patch:

- **Written, not built or tested yet**: the patch is published as soon as it's written. It may not compile. This is
  also what a patch says after it has been updated for a changed spec, until it is built again.
- **Last verified**: the patch was built and tested on that date, on the browser revision shown. It isn't a promise that
  the patch is free of bugs, or that it applies to a newer version of the browser.

A patch implements the proposal as its spec was when the patch was written. The spec may have changed since, so check
the patch's page before reporting a difference between the two. The
[health page](https://arronei.github.io/web-platform-incubator/) shows where every patch stands, and WPI's
[quality gates](https://github.com/arronei/web-platform-incubator#quality-gates) say what the checks cover and what they
don't.

## Build and test it in Chromium

The patch's page has these steps with its own revision and flag filled in. They're for the patch behind the CSS Additions
flag. For the other two, the file's name and how to turn the feature on are different. In short:

1. [Check out Chromium](https://www.chromium.org/developers/how-tos/get-the-code/). A first build takes hours and needs
   about 100 GB of disk.
2. In `src`, start a branch at the revision the patch's page names, and sync:

   ```sh
   git fetch origin <revision>
   git checkout -b try-patch <revision>
   gclient sync
   ```

3. Apply the patch:

   ```sh
   git am -3 path/to/<proposal>.patch
   ```

   To apply several CSS Additions patches together, use
   [`apply-patches.py`](https://github.com/arronei/web-platform-incubator/blob/main/tools/apply-patches.py), which handles
   patches that add to the same spot in a file. Choose patches made against the same revision:

   ```sh
   python3 path/to/apply-patches.py path/to/first.patch path/to/second.patch
   ```

4. Build Chromium:

   ```sh
   autoninja -C out/Default chrome
   ```

5. Turn the feature on. In your build, open `chrome://flags`, set **Enable CSS Additions** to Enabled, and restart. That
   turns on every CSS Additions patch you applied.
6. Open the proposal's demo, or run its tests from a checkout of this repository, with the runtime flag the patch's page
   names. [Tests](../tests/) says more about running them:

   ```sh
   CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=<flag> node tools/run-tests.mjs <proposal>
   ```

## Report a problem

Report problems with a patch, or with a proposal's design or spec, in this repository's
[issues](https://github.com/arronei/CSS-Additions/issues). For a patch, put "patch" and the proposal's name in the title,
and say which of the patches it is and which browser revision you used.
