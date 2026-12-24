# Daily patches

[Project Incubator](https://github.com/arronei/project-incubator) writes Chromium patches for the proposals here, so you
can build a browser that runs a proposal natively, without its polyfill, and run the proposal's tests against it. Each
patch lives with its proposal, in the proposal's `patch/` folder. This page says how the patches are made and how to
use them.

Patches for HTML proposals are on the [HTML Additions daily patches](https://arronei.github.io/HTML-Additions/daily-patch/)
page.

## Patches are provided as is

The patches are experiments. **They come with no guarantee that they build, work correctly, or are secure.** They are
written and reviewed by AI, not by Chromium's reviewers. Use them in a separate test build, not in the browser you rely
on or in a product.

## Get a patch

In the [proposals table](../#stage-0-proposal), the **Patch** column has the links for each proposal that has a patch.
Start with **Info**, the patch's own page. It says:

- the Chromium revision the patch was made against,
- whether it has been built and tested, and how each check went,
- which parts of the proposal it implements, and which it doesn't yet,
- how to apply it, build it, and turn it on, and
- what changed since the last version.

A few proposals don't have a patch yet, and the ones still being drafted won't get one until their design settles.

## What "daily" means

Project Incubator looks for new and changed proposals every day, but not every patch changes, or is built, every day.
Go by the date and Chromium revision shown with each patch:

- **Written, not built or tested yet**: the patch is published as soon as it's written. It may not compile. This is
  also what a patch says after it has been updated for a changed spec, until it is built again.
- **Last verified**: the patch was built and tested on that date, on the Chromium revision shown. It isn't a promise that
  the patch is free of bugs, or that it applies to a newer Chromium.

A patch implements the proposal as its spec was when the patch was written. The spec may have changed since, so check
the patch's page before reporting a difference between the two. The
[dashboard](https://arronei.github.io/project-incubator/) shows where every patch stands, and Project Incubator's
[quality gates](https://github.com/arronei/project-incubator#quality-gates) say what the checks cover and what they
don't.

## Build and test it

The patch's page has these steps with its own revision and flag filled in. In short:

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
   [`apply-patches.py`](https://github.com/arronei/project-incubator/blob/main/tools/apply-patches.py), which handles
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
   names. [Tests](../#tests) says more about running them:

   ```sh
   CHROME=/path/to/chromium/src/out/Default/chrome CHROME_ARGS=--enable-blink-features=<flag> node tools/run-tests.mjs <proposal>
   ```

## Report a problem

Report problems with a patch, or with a proposal's design or spec, in this repository's
[issues](https://github.com/arronei/CSS-Additions/issues). For a patch, put "patch" and the proposal's name in the title,
and say which Chromium revision you used.
