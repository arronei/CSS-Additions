# Daily patches

Project Incubator builds the proposals here into Chromium. Every day it publishes a patch for each proposal it
implements, the patch of the day, so you can build a Chromium that runs the proposal natively, without its polyfill,
and run the proposal's conformance tests against it. The patches and their notes live in Project Incubator. This page
says where to find them and how to use them.

Patches for HTML proposals are on the [HTML Additions daily patches](https://arronei.github.io/HTML-Additions/daily-patch/)
page.

## Get a patch

<!-- TODO: arronei: link Project Incubator and its patch naming once it has a URL. -->

The latest patch for each proposal, and the patches for earlier days, will be in Project Incubator, which isn't public
yet. Each patch will come with notes from Project Incubator that say:

- the Chromium revision the patch applies to,
- which parts of the proposal's spec it implements, and which it doesn't yet,
- which of the proposal's tests pass, and
- what changed since the day before.

A patch implements the proposal as its spec was on that day. The spec may have changed since, so check the notes
before reporting a difference between the patch and the spec.

## Build and test it

1. [Check out Chromium](https://www.chromium.org/developers/how-tos/get-the-code/) at the revision the patch notes name.
2. Apply the patch in `src`: `git apply <patch>`.
3. Build Chromium as usual, such as `autoninja -C out/Default chrome`.
4. Put this repository inside a WPT checkout, as described in [Tests](../#tests), and run the proposal's tests against
   your build:

   ```sh
   ./wpt run --binary /path/to/chromium/src/out/Default/chrome chrome css-additions/<proposal>/
   ```

Report problems with a patch to Project Incubator, and problems with a proposal's design or spec in this
repository's [issues](https://github.com/arronei/CSS-Additions/issues).
