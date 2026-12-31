# Proposal stages

Each proposal in CSS Additions is at one of three stages, or archived. The stages are a simpler take on the
[TC39 process](https://tc39.es/process-document/): they say how far a proposal has got toward a standard, not whether
it will ship. Every proposal is at stage 0 unless the
[README](https://github.com/arronei/CSS-Additions#readme) says otherwise.

| Stage | Status | Entrance criteria | Purpose |
| --- | --- | --- | --- |
| 0 | Proposal | • A folder in this repository with a README that explains the problem and the solution<br>• A spec in Bikeshed<br>• A polyfill and a demo<br>• Conformance tests in web-platform-tests format<br>• A row in the README, an entry with a picture in `_data/proposals.yml`, and a row in `tests/README.md` | Write the idea down in enough detail to discuss, try, and test. Nobody else has agreed to anything. |
| 1 | Under consideration | • Everything for stage 0<br>• An issue or proposal filed with the [group that would own it](#where-proposals-go)<br>• The group has responded: a reply from an editor or chair, a label, or a place on an agenda<br>• The README row links to that discussion | Find out whether a standards group wants to solve the problem, and change the design based on what it says. The design may change a lot. |
| 2 | Complete | • Everything for stage 1<br>• The group has taken over the work, such as an editor's draft in [w3c/csswg-drafts](https://github.com/w3c/csswg-drafts) or a resolution to add it to an existing spec, or the change has landed in a standard<br>• The tests are in [web-platform-tests](https://github.com/web-platform-tests/wpt), or in a pull request to it | Nothing more happens here. The spec here stays as a record and points to where the work continues. |
| -1 | Archived | • It's no longer relevant, it turned out not to be a good idea, a better one replaced it, or a group decided not to pursue it<br>• It's on the [archive page](../archive/), with the date, the reason, and the last version<br>• Its spec and README say that it's archived | Keep the idea and the reasons it stopped. Its patch is no longer built, tested or updated. It can go back to stage 0 or 1 if the reasons change, such as a new use case or a group's change of mind. |

A proposal can skip a stage, such as one that goes straight to a group that adopts it.

## Where proposals go

Stage 1 needs a discussion in the group that owns the part of the platform the proposal changes. Most proposals touch
more than one: file in the group that owns the main feature, and link from there to the others.

| What the proposal changes | Group | Where to file |
| --- | --- | --- |
| CSS properties, values, selectors, pseudo-elements, at-rules, and media features | CSS Working Group | [w3c/csswg-drafts issues](https://github.com/w3c/csswg-drafts/issues), with the spec's short name in the title, such as `[css-display-4]`. |
| CSSOM and Houdini APIs, such as Typed OM and worklets | CSS-TAG Houdini Task Force | [w3c/css-houdini-drafts issues](https://github.com/w3c/css-houdini-drafts/issues) |
| The parts, states, and styling of form controls and other components | Open UI | [openui/open-ui issues](https://github.com/openui/open-ui/issues) |
| How the feature is exposed to accessibility APIs | ARIA Working Group | [w3c/aria issues](https://github.com/w3c/aria/issues) and [w3c/core-aam issues](https://github.com/w3c/core-aam/issues) |
| A new API with no group yet | WICG | [WICG/proposals issues](https://github.com/WICG/proposals/issues) |

## Moving a proposal

1. Check the entrance criteria for the next stage.
2. In the [README](https://github.com/arronei/CSS-Additions#readme), move the proposal's row to a section for that
   stage, and add the section above the stage 0 groups if it's the first. The stage sections go most advanced first, in
   the order 2, 1, 0. Archived proposals have their [own page](../archive/). From stage 1, the table has a Discussion column that links to
   the issue in each group. For the home page, add `stage` and `discussion` to its entry in
   [_data/proposals.yml](https://github.com/arronei/CSS-Additions/blob/main/_data/proposals.yml).
3. Update the stage line under the title of the proposal's README, and from stage 1 link the discussion:
   `**Stage 1: Under consideration** at [CSS Working Group](https://github.com/w3c/csswg-drafts/issues/…). [What the stages mean](../process/)`

## Archiving a proposal

One command in [Web Platform Incubator (WPI)](https://github.com/arronei/web-platform-incubator) does all of it, in a checkout of this
repository with nothing uncommitted. It needs Python 3 and [Bikeshed](https://speced.github.io/bikeshed/):

```sh
python3 path/to/web-platform-incubator/tools/archive-proposal.py <proposal> --repo . --reason "Why it stopped." --replaced-by <proposal or URL>
```

- Leave out `--replaced-by` when nothing replaces it.
- It moves the proposal's card to the closed Archived section at the end of the home page, takes it out of the README and
  the tests page, and adds it to the [archive page](../archive/). It marks its
  spec, README and patch pages as archived, and commits. Check the commit, then push it, or add `--push`.
- The folder stays where it is, so links to it keep working. The commit that held its last version is recorded.
- The daily run then leaves the patch alone, and the [health page](https://arronei.github.io/web-platform-incubator/) shows
  its last results under Archived.

To bring a proposal back, revert that commit. Keep the line `No-Design-Change: true` in the message, so that its patch
isn't marked as out of date.
