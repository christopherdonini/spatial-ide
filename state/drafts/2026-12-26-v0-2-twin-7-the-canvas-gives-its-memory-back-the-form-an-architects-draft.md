V0.2 TWIN 7, THE FORM, DRAFT 1: the twin holds on the branch yes; facts holding 9 of 9; tests 4, mutations 5; files 3, lines in all 203; item 116 goes whole; other places that change 0; questions for the advisor 4

~~~~
# v0.2 twin 7: the canvas gives its memory back when a file is opened again (full form, node `twin-v0-2-the-canvas-gives-its-memory-back`)

**What a user meets today on `release/v0.2`.** They open a file, then open a file again in the same window. The first map leaves the screen, but the page keeps its canvas and most of the memory behind it. Every further open adds more. Nothing on the screen tells of it.

**What a user meets after this twin.** The same screen. The page no longer holds the canvas that was replaced, and the browser can take its memory back.

**What stays.**
- A canvas that goes before its graphics device has come stays held once that device is made. No run has met this.
- If taking a map down ends in an error (a `finalize` that throws), that canvas stays held, as today. No run has met this either.
- What the app holds after the window is reloaded does not change (item 100 of `KNOWN-LIMITATIONS.md`).
- The browser decides when it gives the memory back.

**The piece on main.**
- Pull request 500, node `opening-a-file-again-in-one-window-the-memory-of-the-web-view-grows`, form `governance/forms/frontends/THE-CANVAS-GIVES-ITS-MEMORY-BACK-FULL-PREREGISTRATION.md` ("the piece's form").
- Commits read: 27b8c17558efc60c0f04aa1847a977e46e8658cc and 6906e8d86bfb87943cae9da29b32c915c98d6af3. After them comes one commit that changes a sentence of the comment (ADV-2026-12-26-44 item 6): ____.
- Merged on main as ____. Later commits on main that changed the same lines: ____. The custodian fills these blanks before the form gates.

**Authority.** ADV-2026-12-26-20 item 2, approved by the human; ADV-2026-12-24-21 items 5 to 11; ADV-2026-12-26-19; ADV-2026-12-26-25 item 8; ADV-2026-12-26-41 item 6; ADV-2026-12-26-44.

**Grounds for Opus (ADV-2026-11-18-02 item 2):** architecture. The repair ends an object of the graphics library that a development build can still be using on the same canvas. §2.2 says why it may on this branch.

**Drafted by** an architect agent, by reading alone. The branch was read at 6e7ac25eef387e93a68d60b56e4b2f43a6f565ec. The architect who gates did not draft it. Committed before any code; append-only once committed.

**Base:** ____, the tip of `release/v0.2` once the sixth twin has merged, and once the words piece on items 117 and 118 has merged if that one goes first. Both change `KNOWN-LIMITATIONS.md`, and the sixth twin also changes a comment of the canvas file. This twin is built beside neither.

**v0.2.0 is neither tagged nor released.** No word of this piece says that v0.2.0 as released has the fault, or that a later build repairs it.

The words "canvas file", "mount effect", "context" and "listener" are used as the piece's form defines them.

## §0 The facts on the branch

The nine facts of the piece's form, §0, read again. The branch's lockfile gives the versions main has: `@deck.gl/core` 9.3.9, `@luma.gl/core` and `@luma.gl/webgl` 9.3.6, react and react-dom 18.3.1, vitest 5.0.1, jsdom 25.0.1. Facts 4 to 9 were therefore read in main's installed copy of the same versions.

| # | On the branch | Shown by |
|---|---|---|
| 1 | holds | `App.tsx`: `key={admitted.dataset}` on `WorkingCanvas`. The kernel mints the handle at each open, here in `open_under` of `kernel/src/skp.rs` |
| 2 | holds | the mount effect: a `useEffect` with empty dependencies and one `new Deck`; its cleanup is `deck.finalize()`, then `deckRef.current = null`. No device or context is named |
| 3 | holds | `bootstrap.tsx`: `React.StrictMode` |
| 4 | holds | the `WebGLDevice` constructor ends with `_startObservers()`; `CanvasObserver.start` and `_refreshDevicePixelRatio` |
| 5 | holds | `CanvasObserver.stop`, `CanvasSurface._stopObservers`, `CanvasSurface.destroy`; the library's one call of `destroy` on a context is in the `WebGLDevice` constructor |
| 6 | holds | `Deck.finalize` sets `_canvasContext` to null and calls no `destroy` on it |
| 7 | holds | `CanvasSurface.destroy`, guarded by `destroyed`; the late callbacks return |
| 8 | holds | `Deck._setDevice` calls `onDeviceInitialized`, and returns before that once `finalize` has run |
| 9 | holds | `_reuseDevices: true` in `Deck`; the reuse path of the `WebGLDevice` constructor; `createCanvasContext` throws |

**On the branch and not on main:** nothing that makes a second `Deck` or a second canvas, and no mount effect that ends otherwise. The shell's product code has one `new Deck` and one `<canvas>`.

The worker reads the nine again at the base and compares the installed versions with the lockfile. A fact that does not hold stops the piece.

**Runs of record on the branch's code,** at 18036c1ea63847358e701efe11908581c5249877: `state/consults/2026-12-26-the-memory-from-open-to-open-a-release-build-and-what-the-page-keeps-tester-report.md`. After four opens of one file the page held 4 contexts, 4 canvases and 4 listeners. With the three earlier listeners taken away by hand, 1 context and 1 canvas were left.

## §1 Claims

May be said of the branch when §4 and §5 hold:
- **C1.** As C1 of the piece's form, §1, with its two exceptions.
- **C2, narrowed from the start** (ADV-2026-12-26-41 item 6). The map on the screen still follows its size, shown in the app on this branch. Its living listener still hears a change of the page's pixel ratio and passes it on, shown here by test R3. *False if* the drawing buffer does not change with the canvas's size, or if a change fired on the page does not reach the living device.
- **C3.** As C3 there.

May not be said: what the piece's form, §1, and its Amendment 2 bar, the display's scale included; anything about a page zoom on this branch; a number of bytes; anything about speed.

## §2 The change

### §2.1 Product code
The three places of the piece's form, §2.1, at the same places of the branch's mount effect: the variable before `new Deck`, `onDeviceInitialized` after `canvas,`, and the conditional `destroy` between `deck.finalize()` and `deckRef.current = null`. The added lines equal those of main's merged head byte for byte. The branch needs no other line. Main's canvas file differs from the branch's elsewhere too; none of that comes along.

**The comment** is main's, with the sentence of ADV-2026-12-26-44 item 6: "Left: a canvas that goes before its Deck was given a device stays held once its device is made." Read clause by clause, it is true on the branch, since the versions, strict mode and the effect are the same. Its last sentence names section 5 of a form that is on main only. It gives a name and not a path, the run it asks for is the right one here too, and the branch's test files already name forms that are only on main. So it stays as it is, and the product lines have no difference from main's.

### §2.2 Why it may end the context on this branch
A second `Deck` on the same canvas is given the same context (fact 9). That happens on a development build, in strict mode and when the development server replaces the module. In both, the canvas is still in the page when the first cleanup runs, so `!canvas.isConnected` withholds the `destroy`. At a real end react-dom has taken the element out before it runs this cleanup. Fact 3, the effect's kind and the version of react-dom are the same on the branch, so the reasoning of the piece's form, §2.1, holds unchanged. R2 and mutation MB hold it here, and T3 looks at it in the app.

### §2.3 Cases
The fourteen cases of the piece's form, §2.2, come out the same, by reading. For case 3, `isOpenInFlight` bars the open buttons during an open on this branch too. For case 10, the re-pick timer and the coalesced render are cancelled in an effect declared earlier in the file.

### §2.4 Words, as proposals; the advisor rules them after both build gates

**Item 116 of `KNOWN-LIMITATIONS.md` goes whole:** its line at column 0, title, paragraph and source comment, with the one empty line that parts it from its neighbour. Every sentence describes the fault, its way round or its runs. No sentence stays for the canvas that goes before its device has come. A person hardly meets that case, no run has, it does not add up from open to open, and main names it in the code and gives it no item (ADV-2026-12-26-25 item 2). The number 116 is not given again. The item's words are the advisor's; no sentence of the human's changes.

**What follows it.** The line at column 0 belongs to item 116 and goes with it. By the draft of the words piece, items 117 and 118 each have a line of their own at column 0, so each keeps its number whatever stands before it. The narrow read of the words says that the last items show under their own numbers. If 117 stands there without such a line, that is a finding for the advisor.

**Every other place on the branch that speaks of memory:**

| Place | What it speaks of | After the twin |
|---|---|---|
| `KNOWN-LIMITATIONS.md`, item 100, the sentence that begins "In one test run on a development build" | the app's own process, after reloads | true: another process, another act. Untouched |
| item 100, the rest | what the app holds after a reload | true. Untouched |
| `KNOWN-LIMITATIONS.md`, the item on the style | the style is held in memory | true |
| `README.md`, `QUICKSTART.md` | nothing on this memory | no change |
| `frontends/shell/MANUAL-WALKTHROUGH.md` | the limit for attributes, and state kept in memory | true |
| the canvas file's remarks on a finalized `Deck` | `deckRef` is null by then | true |

No other public page points to item 116. No walkthrough row, no ADR note and no row of docs/08 is added, for the reasons of the piece's form, §2.6.

When `release/v0.2` is later merged into main, main's text stands. Item 116 does not go there.

### §2.5 The human's three rules (2026-12-17)
- Opening a tool never moves the map: not touched; no line writes the camera.
- Scrolling never changes a control that is not open: not touched.
- An operation says beside its button which records it uses: no operation is touched.

## §3 Fixtures
- **File A,** `H.parquet`, sha256 d87b65d811481e0d3ad764bc19fe91fe67af5f3237ce1dd254039825e2199f41.
- **File B,** `polygons-100k.parquet`, sha256 9ecd79242ac7d99e09f1989c8c124fd53dcd697689546ec6013949f806ca6043, the copy main's runs used.
- Neither is in the repository. A missing file or another hash stops the run. Both hashes are taken before the first run and after the last.
- **Portability:** no branch by system. macOS and Linux are not run in the app.

## §4 Tests and mutations

**The file** `frontends/shell/src/canvas/WorkingCanvas.release.test.tsx` comes from main's merged head, with two named differences:
1. Its header names this form beside the piece's, as the branch's other test files do.
2. The lines "OBSERVED at" are made afresh on the branch, with the branch's commit. None is copied from main.

**It fits the branch, by reading.** It uses no helper of the repository. It imports `DEFAULT_STYLE_STATE`, `ENCODING_POLYGON` and the component, and all three are there under those names. The callbacks it leaves out are called only for a batch or a change of size, and the stand-in `Deck` sends neither. The branch's `vitest.config.ts` has one project, runs in jsdom and takes in `*.test.tsx`. The lockfile puts `@luma.gl/core` at the top of `node_modules`; no package file changes. No existing test's stand-in for `Deck` names `onDeviceInitialized`.

**On the branch's code before the change,** by a walk through it: R1 red (one listener stands after the unmount); R2 red by its second half; R3 red (two listeners stand); R4 green. No red is a set-up line.

**Mutations:** MA to ME as the piece's form, §4.3, defines them, with the same reds. MA: R1, R2, R3. MB: R2. MC: R1. MD: R3 and R2, and R1 by its set-up line. ME: R4. Each is made on the branch, run with vitest alone, seen red at a line that is no set-up, recorded with its message, its changed line and the commit, and taken back. One that stays green stops the piece. A `verify-mutation` run is not an observation.

No existing test is edited. One that turns red is a stop.

## §5 Runs, predictions, stops

**By script, before the gates:** the added lines of the canvas file equal those of main's merged head, and the test file differs from main's only as §4 names. Then the new test file, the whole shell suite, the type check and `npm run verify`, and the records' checks from the root. `verify-cites` is run by hand, since the governance workflow does not start on `KNOWN-LIMITATIONS.md`.

**In the app.** The build is `npm run build:measure`, at the base and at the head, each in its own target folder. The driver is a copy of the one main's runs used (sha256 15881310511acc2c7165872cb3f2d1516df03739fa4a521d76a5642c4006d42a), in its mode `size`, which has no change of the pixel ratio. Its changes, and no other: the paths; the header comment, which still described modes it no longer has; and the address of any request that fails, printed. The report prints the whole difference and both hashes, and both build gates read them.

| Run | Where | What | Prediction |
|---|---|---|---|
| T1 | the base, once | opens A, A, B, A; a forced collection and the rest; the counts; then the window made larger | contexts 4, canvases 4, listeners 4; the canvas's `width` and `height` change |
| T2 | the head, once | the same | 1, 1, 1; they change by the same rule as in T1 |
| T3 | the head, a development build, once | the same | 1, 1, 1; the canvas follows |
| T4 | the head, once each | `e2e:regression` and `e2e:reopen`, unedited | pass |

**What makes a run invalid, not failed**
- T1 does not show 4, 4, 4. Then the instrument does not see the fault, and no count at the head is read.
- In T1 the canvas does not follow the window. Then T2 and T3 say nothing about the size.
- An open does not answer `admitted`, or `residentCounts` is not above 0 before the next open.
- The window is lost or reloaded within a life, or the driver attached to an app it did not start.
- For T4: a fixture is missing.

An invalid run is reported and goes to the advisor. It is not made again without a word from there.

**Learned from main's runs**
- Each open of file A waited to the driver's limit of 120 seconds, before and after the repair. That is expected here and no finding.
- At file B the wait can end before every feature is there. The counts do not depend on it.
- The development build is started once before T3, to build and warm up.
- On main it printed a 404 before the first open, without an address. Such an error before the first open is reported with its address and is no stop. An error from the first open on is a stop.
- The regression suite leaves its app running. It is ended before the next start.

**Why fewer runs than on main are enough.** Main made two lives at its head on the measure build; this form makes one. The product lines are main's byte for byte and the libraries have the same versions. The counts are whole numbers and not measurements, and main's two lives gave the same ones. T3 is a second life at the head. T1 stays, because the head's counts may be read only where the same instrument has seen the fault in this tree.

**Not repeated: the emulated change of the pixel ratio** (ADV-2026-12-26-41 item 6).

**Not repeated: the run at a page zoom** (ADV-2026-12-26-44). This form rests on main's. The lines and the library versions are the same. In the mode the app uses, the buffer is set from the watcher of the canvas's size alone, as both build gates on main signed, and the change of size in T1 to T3 exercises that watcher. No claim here speaks of a zoom. If main's run differs between its base and its head, the piece stops on main, and this twin waits.

**What the runs cannot show:** as the piece's form, §5, and: that the buffer follows a zoom or the display's scale on this branch.

**No Rust file changes.** The Rust workflow, which holds the macOS job, starts on files of the kernel, the engine, the renderer, the protocol and Cargo. This twin has none of them. So the job does not start, nothing is waited for, ADV-2026-12-22-16 is not needed, and nobody says that macOS was green. If it starts, that is a stop: a file is in the range that should not be. The shell workflow, on Windows, is green at the head that merges.

**A notices test past its limit** (ADV-2026-12-25-14 items 1 to 4). Known on this branch for five files under `frontends/shell/src/notices/`: `duckdbAmalgamation.test.ts`, `noticeByteIdentity.test.ts`, `noticeDeterminism.test.ts`, `portedNotices.test.ts` and `spdxTokenisation.test.ts`. If one passes its limit with no assertion failed, the agent does not stop. It reports the test, its time and what else ran, and runs the later steps of `verify` one by one. Each case is a finding and goes to the advisor. No limit is raised, and nobody runs the suite again to have a green run. An assertion that fails, or a time-out of any other test, is a stop.

**Stops, to the advisor:** a count at the head above 1; a living map that does not follow its size; an error at a replacement; a failed suite; the need for another product line, another change of main, a string or a dependency.

## §6 Instruments
All assertions, no measurement: vitest, the counts and the canvas's size of §5, and the checks from the root. No hook or switch is added to the app. Figures of memory are not taken.

## §7 Files and sizes, added plus removed, from the base

| File | Expected | At most |
|---|---|---|
| `frontends/shell/src/canvas/WorkingCanvas.tsx` | 12, of them 5 of code | 14, of them 5 of code |
| `frontends/shell/src/canvas/WorkingCanvas.release.test.tsx`, new | 186 | 195 |
| `KNOWN-LIMITATIONS.md` | 5 | 8 |
| **In all, 3 files** | **203** | **217** |

An overrun is recorded as class 8 and this table is not edited. **Stop** at a sixth line of product code, a second product file, a fourth file, or 230 lines in all.

## §8 Block on sight
The twelve items of the piece's form, §8, its item 5 in the sense of that form's Amendment 2. And:
1. A product line that differs from main's merged head, or any other change of main's canvas file.
2. The test file differing from main's beyond the two places of §4, or an observed line copied from main.
3. Any part of item 116, or a pointer to it, left on the branch; its number given again; a word of item 100, 117 or 118 changed.
4. A word that v0.2.0 as released has the fault; a number of bytes in a public text.
5. A claim about the pixel ratio in the app, a page zoom or the display's scale on this branch.
6. The pull request's body without the two cases that stay.
7. A file outside §7's table.

## §9 Order and gates
1. After pull request 500 has merged, the custodian fills the blanks of the header, compares main's merged head with 6906e8d86, and names every difference in what this form takes.
2. **Form gates, narrow, both:** §0, §2, §4, §5 and §7. Then the advisor.
3. The form is committed on main before any code, with its base in it.
4. **One worker.** Commits: the change and the tests; the observed lines; the words, once ruled.
5. **T1 to T4,** by the tester. Then **both build gates** over `origin/release/v0.2...HEAD`. Each says whether a product line is not main's, goes through §8 item by item, and reads the table of §2.4 against the head.
6. The advisor rules the words. They go in as one commit of words only, which the reviewer reads narrowly.
7. A closing amendment on main: references and hashes.
8. **The pull request's body** says, near its top:
   - what a user meets now, in the words of this form's head;
   - the two cases that stay, and that the browser decides when it gives the memory back;
   - that what the app holds after a reload does not change (item 100);
   - that item 116 comes out, and why no sentence of it stays;
   - that the counts are of canvases, contexts and listeners, and that no amount of memory and no speed is claimed;
   - that the app was run on Windows alone, on builds with the test hooks, with the opens made by a hook and not by the file dialog;
   - that how the map follows a page zoom or the display's scale was not looked at on this branch.
9. The merge is a merge commit into `release/v0.2`, on the advisor's check. Nothing is merged from main into the branch.
10. The custodian searches the texts for the tag and the release notes for this fault and for item 116, and tells the advisor what it finds.

**Operator:** no row; there is nothing to see.

**Posture, expected; both gates confirm in their own words:** (a) docs/09: changes nothing. (b) The data plane's admission of a consumer (ADR-019, ADR-020): changes nothing. (c) What the page may call, its commands and `capabilities/`: changes nothing.

## §10 Amendments
*Opens empty; append-only.*
~~~~

**Can the twin be made without another change of main?** Yes. The three places stand in the branch's mount effect as they do on main, and nothing the lines rest on is missing.

**Notes of main's two build gates that bear on this branch, and where the form takes them**
- The reviewer's check 11: §0 and §4. The props the test leaves out do no harm here, and one vitest project is enough.
- The architect's section 9: §0, §2.3, §2.4 and §5.
- The architect's D-1, the new sentence of the comment: §2.1.
- The reviewer's E2 and E3: §5, "Learned from main's runs".
- The reviewer's D1 concerns Amendment 2 only; the narrowed C2 here does not use that sentence.

**Questions for the advisor**
1. **Does item 116 go whole?** I recommend yes. If you want a sentence for the case that stays, item 116 could keep this in place of its title and paragraph:
   "116. **A map that is replaced before its graphics have started can stay in memory until the window is reloaded or the app is closed.** This was read in the code and met in no run. It needs a second file to be open before the first map has been given its graphics device."
   Clause check: with no device handed over, `canvasContext` is null and nothing is destroyed; the watchers start when the device is made; the listener belongs to the page, so it goes with the page.
2. **Does the twin rest on main's run at a page zoom?** I recommend yes, for the reasons in §5. That run's result is not in yet, so the form makes the twin wait if it differs between base and head.
3. **Is one life of the measure build at the head enough, beside one on the development build?** I recommend yes. A second would only repeat whole numbers that main's two lives already gave alike.
4. **Does the comment keep main's words where it names a form that is on main only?** I recommend yes. Adding "on main" would make one product line differ from main's, and the branch's test files already name forms that are not there.

**Not read, or read only in part**
- The integrity values of the libraries: I compared versions only. That the integrity is the same too is the reviewer's report on the four heads.
- The installed libraries: `canvas-observer.js` whole; `canvas-surface.js`, `webgl-device.js` and `deck.js` by search. Not opened: react-dom, `webgl-canvas-context.js` and the type files. For those I rest on the two build gates.
- The branch's `App.tsx`, `bootstrap.tsx` and `AdmissionPanel.tsx`, by search. Its `README.md`, `QUICKSTART.md` and walkthrough only by a search for memory, reload, the pixel ratio, graphics contexts and item 116.
- The driver itself: I know it from the difference printed in the tester's report. That file B opens on the branch is a prediction; I found no run of it there.
- The fifth twin's form, the texts for the tag, and the ruling on items 117 and 118. Of the draft for those two I read only the lines that a search printed.
- I made about 65 calls, over the bound of about 45. The last ones checked the library, the test's fit to the branch, and the lines at column 0.

REPORT PATH: state/drafts/2026-12-26-v0-2-twin-7-the-canvas-gives-its-memory-back-the-form-an-architects-draft.md

No call was refused. One call returned an error that was no refusal: a Read of the branch's `KNOWN-LIMITATIONS.md` over the size limit, made again with a line range.

---

**A draft, not a form in force: filed by the custodian as the architect gave it, unchanged. Its blanks are filled once pull request 500 has merged and the base on release/v0.2 is known; no code is written before both form gates and the advisor's word.**
