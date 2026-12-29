# Tests

Each proposal's `tests/` folder holds conformance tests for browsers that implement it. They test the spec, not the
polyfill, and load no polyfill. They're written in [web-platform-tests](https://web-platform-tests.org/) format, so
they can move into WPT as they are:

- `*.https.html` tests need a secure context.
- `*-manual.html` tests are run by a person, and say on the page what to do and what should happen.
- Tests that use `testdriver.js` send trusted input, such as pointer moves and key presses.
- `external-queries/tests/support/answer.py` is a [wptserve](https://web-platform-tests.org/tools/wptserve/docs/)
  handler that answers external queries and records the requests it gets.
- [support/media-queries.js](https://github.com/arronei/CSS-Additions/blob/main/support/media-queries.js) has
  helpers shared by the media query tests.

## Run them without WPT

`tools/run-tests.mjs` runs every automated test in headless Chrome without a WPT checkout. It serves the repository
with a small stand-in for the WPT server, which has pinned copies of the WPT files the tests use, and answers
`answer.py` itself. It needs Node 22 or later and Chrome or Chromium.

```sh
node tools/run-tests.mjs                     # the browser alone; set CHROME to a build with the features
node tools/run-tests.mjs --polyfill          # with each proposal's polyfill, against its polyfill/expected-failures.json
node tools/run-tests.mjs --baseline          # in a stock browser: which subtests pass without the feature
node tools/run-tests.mjs system-media-queries/keyboard   # one proposal, or a file
```

Set `CHROME` to the browser's path and `CHROME_ARGS` to extra arguments, such as `--no-sandbox`. Manual tests are
skipped. [Tools](../tools/#run-testsmjs) says more.

## Run them in web-platform-tests

Put this repository inside a WPT checkout, start its server, and open a test:

```sh
git clone https://github.com/web-platform-tests/wpt
git clone https://github.com/arronei/CSS-Additions wpt/css-additions
cd wpt
./wpt make-hosts-file | sudo tee -a /etc/hosts
./wpt serve
# then open http://web-platform.test:8000/css-additions/<proposal>/tests/<test>.html
```

Or run them in a browser with `./wpt run <browser> css-additions/`.

Manual tests need no WPT server: open one from this site, or from a local copy, and follow what it says.

## Polyfill tests

Each polyfill has its own page of self-checking tests, `polyfill/test.html`. Open one in a browser, or run them all
in headless Chrome:

```sh
node tools/run-polyfill-tests.mjs
```

[Tools](../tools/#run-polyfill-testsmjs) says more. These tests, and a build of every spec, run on each push.

## Each proposal's tests

Each page lists the proposal's test files and what they check. The requirements list says which tests check each
requirement in the spec, and which requirements have no test.

### Media and container queries

| Proposal | Tests | Requirements |
| --- | --- | --- |
| [Date and time media queries](../date-media-queries/) | [Tests](../date-media-queries/tests/) | [What the spec requires](../date-media-queries/tests/REQUIREMENTS.md) |
| [Moon phase, season, and holiday media queries](../astronomy-holiday-media-queries/) | [Tests](../astronomy-holiday-media-queries/tests/) | [What the spec requires](../astronomy-holiday-media-queries/tests/REQUIREMENTS.md) |
| [System media queries: power saving](../system-media-queries/power-saver/) | [Tests](../system-media-queries/power-saver/tests/) | [What the spec requires](../system-media-queries/power-saver/tests/REQUIREMENTS.md) |
| [System media queries: network](../system-media-queries/network/) | [Tests](../system-media-queries/network/tests/) | [What the spec requires](../system-media-queries/network/tests/REQUIREMENTS.md) |
| [System media queries: window focus](../system-media-queries/window-focus/) | [Tests](../system-media-queries/window-focus/tests/) | [What the spec requires](../system-media-queries/window-focus/tests/REQUIREMENTS.md) |
| [System media queries: screen capture](../system-media-queries/screen-capture/) | [Tests](../system-media-queries/screen-capture/tests/) | [What the spec requires](../system-media-queries/screen-capture/tests/REQUIREMENTS.md) |
| [System media queries: keyboard](../system-media-queries/keyboard/) | [Tests](../system-media-queries/keyboard/tests/) | [What the spec requires](../system-media-queries/keyboard/tests/REQUIREMENTS.md) |
| [System media queries: accessibility](../system-media-queries/accessibility-preferences/) | [Tests](../system-media-queries/accessibility-preferences/tests/) | [What the spec requires](../system-media-queries/accessibility-preferences/tests/REQUIREMENTS.md) |
| [System media queries: region](../system-media-queries/regional-preferences/) | [Tests](../system-media-queries/regional-preferences/tests/) | [What the spec requires](../system-media-queries/regional-preferences/tests/REQUIREMENTS.md) |
| [System media queries: platform](../system-media-queries/platform/) | [Tests](../system-media-queries/platform/tests/) | [What the spec requires](../system-media-queries/platform/tests/REQUIREMENTS.md) |
| [System media queries: form factor](../system-media-queries/form-factor/) | [Tests](../system-media-queries/form-factor/tests/) | [What the spec requires](../system-media-queries/form-factor/tests/REQUIREMENTS.md) |
| [System media queries: privacy](../system-media-queries/privacy-protections/) | [Tests](../system-media-queries/privacy-protections/tests/) | [What the spec requires](../system-media-queries/privacy-protections/tests/REQUIREMENTS.md) |
| [External queries](../external-queries/) | [Tests](../external-queries/tests/) | [What the spec requires](../external-queries/tests/REQUIREMENTS.md) |
| [Line count queries](../line-count-queries/) | [Tests](../line-count-queries/tests/) | [What the spec requires](../line-count-queries/tests/REQUIREMENTS.md) |

### Layout and position

| Proposal | Tests | Requirements |
| --- | --- | --- |
| [Fit priority](../fit-priority/) | [Tests](../fit-priority/tests/) | [What the spec requires](../fit-priority/tests/REQUIREMENTS.md) |
| [Grid decoration](../grid-decoration/) | [Tests](../grid-decoration/tests/) | [What the spec requires](../grid-decoration/tests/REQUIREMENTS.md) |
| [Connectors](../connectors/) | [Tests](../connectors/tests/) | [What the spec requires](../connectors/tests/REQUIREMENTS.md) |
| [Position obstacles](../obstacles/) | [Tests](../obstacles/tests/) | [What the spec requires](../obstacles/tests/REQUIREMENTS.md) |
| [Anchoring to the pointer](../pointer-anchor/) | [Tests](../pointer-anchor/tests/) | [What the spec requires](../pointer-anchor/tests/REQUIREMENTS.md) |
| [Relative stacking](../z-index/) | [Tests](../z-index/tests/) | [What the spec requires](../z-index/tests/REQUIREMENTS.md) |

### Images and text

| Proposal | Tests | Requirements |
| --- | --- | --- |
| [Image fallback](../image-fallback/) | [Tests](../image-fallback/tests/) | [What the spec requires](../image-fallback/tests/REQUIREMENTS.md) |
| [Image rendering filters](../image-rendering/) | [Tests](../image-rendering/tests/) | [What the spec requires](../image-rendering/tests/REQUIREMENTS.md) |
| [Copying truncated text](../truncated-text-copy/) | [Tests](../truncated-text-copy/tests/) | [What the spec requires](../truncated-text-copy/tests/REQUIREMENTS.md) |
| [Visually hidden](../visibility-visually-hidden/) | [Tests](../visibility-visually-hidden/tests/) | [What the spec requires](../visibility-visually-hidden/tests/REQUIREMENTS.md) |
| [Hidden until found](../visibility-hidden-until-found/) | [Tests](../visibility-hidden-until-found/tests/) | [What the spec requires](../visibility-hidden-until-found/tests/REQUIREMENTS.md) |
| [Note presentations](../note-presentations/) | [Tests](../note-presentations/tests/) | [What the spec requires](../note-presentations/tests/REQUIREMENTS.md) |

### Tooltips and controls

| Proposal | Tests | Requirements |
| --- | --- | --- |
| [Tooltip pseudo-element](../tooltip-pseudo/) | [Tests](../tooltip-pseudo/tests/) | [What the spec requires](../tooltip-pseudo/tests/REQUIREMENTS.md) |
| [Tooltip templates](../tooltip-template/) | [Tests](../tooltip-template/tests/) | [What the spec requires](../tooltip-template/tests/REQUIREMENTS.md) |
| [Native picker size](../native-picker-size/) | [Tests](../native-picker-size/tests/) | [What the spec requires](../native-picker-size/tests/REQUIREMENTS.md) |
| [Outline radius](../outline-radius/) | [Tests](../outline-radius/tests/) | [What the spec requires](../outline-radius/tests/REQUIREMENTS.md) |

### Interaction

| Proposal | Tests | Requirements |
| --- | --- | --- |
| [Event state](../event-state/) | [Tests](../event-state/tests/) | [What the spec requires](../event-state/tests/REQUIREMENTS.md) |
| [Hit area](../hit-area/) | [Tests](../hit-area/tests/) | [What the spec requires](../hit-area/tests/REQUIREMENTS.md) |
| [Touch action axes](../touch-action-axes/) | [Tests](../touch-action-axes/tests/) | [What the spec requires](../touch-action-axes/tests/REQUIREMENTS.md) |
| [Scroll synchronization](../scroll-sync/) | [Tests](../scroll-sync/tests/) | [What the spec requires](../scroll-sync/tests/REQUIREMENTS.md) |
| [Selection behavior](../selection/) | [Tests](../selection/tests/) | [What the spec requires](../selection/tests/REQUIREMENTS.md) |
