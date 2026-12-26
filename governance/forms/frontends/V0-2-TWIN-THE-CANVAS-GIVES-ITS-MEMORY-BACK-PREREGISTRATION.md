# v0.2 twin 7: the canvas gives its memory back when a file is opened again (full form, node `twin-v0-2-the-canvas-gives-its-memory-back`)

**What a user meets today on `release/v0.2`.** They open a file, then open a file again in the same window. The first map leaves the screen, but the page keeps its canvas and most of the memory behind it. Every further open adds more. Nothing on the screen tells of it.

**What a user meets after this twin.** The same screen. The page no longer holds the canvas that was replaced, and the browser can take its memory back.

**What stays.**
- A canvas that goes before its graphics device has come stays held once that device is made. No run has met this.
- If taking a map down ends in an error (a `finalize` that throws), that canvas stays held, as today. By reading, such an error also takes the whole app off the page, today and after this twin, since the shell has no error boundary: the window stays empty until it is reloaded or the app is closed. No act of a user that leads there was found, and no run has met it.
- What the app holds after the window is reloaded does not change (item 100 of `KNOWN-LIMITATIONS.md`).
- The browser decides when it gives the memory back.

**The piece on main.**
- Pull request 500, node `opening-a-file-again-in-one-window-the-memory-of-the-web-view-grows`, form `governance/forms/frontends/THE-CANVAS-GIVES-ITS-MEMORY-BACK-FULL-PREREGISTRATION.md` ("the piece's form").
- Commits read: 27b8c17558efc60c0f04aa1847a977e46e8658cc and 6906e8d86bfb87943cae9da29b32c915c98d6af3. After them comes one commit that changes a sentence of the comment (ADV-2026-12-26-44 item 6): 44fc376b7d01c9e62b4437a51102314f27d62eb9.
- Merged on main as 8e921792ed36fe50ec16889ea07b78f689facd69. Later commits on main that changed the same lines: none as of 2026-12-26. The custodian fills these two blanks and the base when pull request 500 has merged; the form gates read the draft before that, and each takes a short second look at what the blanks bring (ADV-2026-12-26-47 item 5).

**Authority.** ADV-2026-12-26-20 item 2, approved by the human; ADV-2026-12-24-21 items 5 to 11; ADV-2026-12-26-19; ADV-2026-12-26-25 item 8; ADV-2026-12-26-41 item 6; ADV-2026-12-26-44; ADV-2026-12-26-47; ADV-2026-12-26-51.

**Grounds for Opus (ADV-2026-11-18-02 item 2):** architecture. The repair ends an object of the graphics library that a development build can still be using on the same canvas. §2.2 says why it may on this branch.

**Drafted by** an architect agent, by reading alone. The branch was read at 6e7ac25eef387e93a68d60b56e4b2f43a6f565ec. The architect who gates did not draft it. Committed before any code; append-only once committed.

**Base:** 87a21f463e61c46b0f6d321403766a881bedea76, the tip of `release/v0.2` at the build. The sixth twin has merged there as 87a21f463e61c46b0f6d321403766a881bedea76; it changed a comment of the canvas file and `KNOWN-LIMITATIONS.md`. The words piece on items 117 and 118 changes `KNOWN-LIMITATIONS.md` too: whichever of the two is ready first goes first, the other takes the new tip as its base, and they are not built beside each other.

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
- **C1.** As C1 of the piece's form, §1, with its two exceptions. Shown here by T1 to T3 and by test R1.
- **C2, narrowed from the start** (ADV-2026-12-26-41 item 6). The map on the screen still follows its size, shown in the app on this branch. Its living listener still hears a change of the page's pixel ratio and passes it on, shown here by test R3. *False if* the drawing buffer does not change with the canvas's size, or if a change fired on the page does not reach the living device.
- **C3.** As C3 there. Held here by R2 and mutation MB; T3 looks at it in the app.

May not be said: what the piece's form, §1, and its Amendment 2 bar, the display's scale included; anything about a page zoom on this branch; a number of bytes; anything about speed.

## §2 The change

### §2.1 Product code
The three places of the piece's form, §2.1, at the same places of the branch's mount effect: the variable before `new Deck`, `onDeviceInitialized` after `canvas,`, and the conditional `destroy` between `deck.finalize()` and `deckRef.current = null`. The added lines equal those of main's merged head byte for byte. The branch needs no other line. Main's canvas file differs from the branch's elsewhere too; none of that comes along.

**The comment** is main's, with the sentence of ADV-2026-12-26-44 item 6: "Left: a canvas that goes before its Deck was given a device stays held once its device is made." Read clause by clause, it is true on the branch, since the versions, strict mode and the effect are the same. Its last sentence names section 5 of a form that is on main only. It gives a name and not a path, the run it asks for is the right one here too, and the branch's test files already name forms that are only on main. So it stays as it is, and the product lines have no difference from main's.

### §2.2 Why it may end the context on this branch
A second `Deck` on the same canvas is given the same context (fact 9). That happens on a development build, in strict mode and when the development server replaces the module. In both, the canvas is still in the page when the first cleanup runs, so `!canvas.isConnected` withholds the `destroy`. At a real end react-dom has taken the element out before it runs this cleanup. Fact 3, the effect's kind and the version of react-dom are the same on the branch, so the reasoning of the piece's form, §2.1, holds unchanged. R2 and mutation MB hold it here, and T3 looks at it in the app.

### §2.3 Cases
The fourteen cases of the piece's form, §2.2, come out the same, by reading. For case 3, `isOpenInFlight` bars the open buttons during an open on this branch too. It does not bar a second file picker while the first is up, since no open runs yet and `binding_pick_file` gives the picker no parent window; so by reading two opens can run at once, and case 3 then needs both to be admitted within the time in which the library loads its device code. For case 10, the re-pick timer and the coalesced render are cancelled in an effect declared earlier in the file.

### §2.4 Words, as proposals; the advisor rules them after both build gates

**Item 116 of `KNOWN-LIMITATIONS.md` is narrowed to what is left** (ADV-2026-12-26-47 item 1). It keeps its number and its line at column 0. Every sentence of its title and its paragraph describes the fault, its way round or its runs, and goes. In their place, as proposed:

> 116. **A map that is replaced before its graphics have started can stay in memory until the window is reloaded or the app is closed.**
>     This was read in the code and met in no run. It needs another open, of the same file or of a different one, to replace the map before that map has been given its graphics device.

Its source comment is written anew, as proposed:

> <!-- The advisor's wording under the human's delegation of 2026-11-13, not the human's words, ordered in ADV-2026-12-26-47 (item 1) and ruled in ____ on the architect's draft (governance/forms/frontends/V0-2-TWIN-THE-CANVAS-GIVES-ITS-MEMORY-BACK-PREREGISTRATION.md, section 2.4, on main). Read and not run, with @deck.gl/core 9.3.9 and @luma.gl/core and @luma.gl/webgl 9.3.6: a map taken down before its Deck was given a device hands over no context, so the cleanup in frontends/shell/src/canvas/WorkingCanvas.tsx ends nothing; once that device is made, the library's listener on the page's pixel ratio holds its context, its device and its canvas. That Deck drew nothing there. The listener belongs to the page and goes with it. The app's own process after a reload is item 100's subject. Each open mints a new handle and the canvas is keyed on it, so the same file opened again replaces the map too. A map whose taking down ends in an error also stays held; it is no item, since nothing that causes it is known and, by reading, the whole app then goes from the window. -->

**The second case that stays,** a map whose taking down ends in an error, is in no item. Both form gates say that it is no fault that the branch is known to hold in the sense of ADV-2026-12-17-05 item 2, which the human approved: nothing that causes such an error is known, and by reading a user would then meet an empty window, not held memory. The head of this form says it.

The item's words are the advisor's; no sentence of the human's changes. The advisor fences them after both build gates, from their clause tables.

**What follows it.** By the draft of the words piece, items 117 and 118 each have a line of their own at column 0. The narrow read of the words says that item 116 and the items after it show under their own numbers. If 117 stands there without such a line, that is a finding for the advisor.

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

When `release/v0.2` is later merged into main, main's text stands. Item 116 does not go there. The test file is then on both sides with the two differences of §4, so that merge meets a conflict there: main's version stands, and so does main's canvas file.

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

**In the app.** The build is `npm run build:measure`, at the base and at the head, each in its own target folder. The driver is a copy of the one main's runs used (sha256 15881310511acc2c7165872cb3f2d1516df03739fa4a521d76a5642c4006d42a), in its mode `size`, which has no change of the pixel ratio. Its changes, and no other: the paths; the header comment, which still described modes it no longer has; and the address, printed, of every request that fails and of every answer with a status of 400 or more (a 404 is an answer and not a failed request). The report prints the whole difference and both hashes, and both build gates read them.

| Run | Where | What | Prediction |
|---|---|---|---|
| T1 | the base, once | opens A, A, B, A; a forced collection and the rest; the counts; then the window made larger | contexts 4, canvases 4, listeners 4; the canvas's `width` and `height` change |
| T2 | the head, once | the same | 1, 1, 1; they change; at each reading, here as in T1, they are the canvas's client size times the ratio that the page reads, within one pixel |
| T3 | the head, a development build, once | the same | 1, 1, 1; the canvas follows |
| T4 | the head, once each | `e2e:regression` and `e2e:reopen`, unedited | pass |

**What makes a run invalid, not failed**
- T1 does not show 4, 4, 4. Then the instrument does not see the fault, and no count at the head is read.
- In T1 the canvas does not follow the window. Then T2 and T3 say nothing about the size.
- An open does not answer `admitted`, or `residentCounts` is not above 0 before the next open.
- The window is lost or reloaded within a life, or the driver attached to an app it did not start.
- For T4: a fixture is missing, or a suite attached to an app it did not start. The suites read `.parquet` files in the main checkout's `target/fixtures/manual-walkthrough`: `100k-happy-path`, `multipolygon-f1`, `point-p1`, `line-l1`, `no-crs-refused`, `absent-crs-contradicted`, `no-id-column` and `string-id-refused` for `e2e:regression`, `filter-zoned` for `e2e:reopen`.
- A run ends at its time limit, or before all three counts and both readings of the size are printed.

An invalid run is reported and goes to the advisor. It is not made again without a word from there.

**Learned from main's runs**
- Each open of file A waited to the driver's limit of 120 seconds, before and after the repair. That is expected here and no finding.
- At file B the wait can end before every feature is there. The counts do not depend on it.
- The development build is started once before T3, to build and warm up.
- On this branch `e2e/lib.mjs` hands the app the caller's environment and makes no store of its own, as main's now does. So `LOCALAPPDATA` is set to a fresh folder of the run for T1, T2, T3 and `e2e:regression`; `e2e:reopen` sets its own. The regression suite then says that the tiles' mint outcomes were not evaluated; that is information and no failure.
- On main it printed a 404 before the first open, without an address. Such an error before the first open is reported with its address and is no stop. An error from the first open on is a stop.
- The regression suite leaves its app running. It is ended before the next start.

**Why fewer runs than on main are enough.** Main made two lives at its head on the measure build; this form makes one. The product lines are main's byte for byte and the libraries have the same versions. The counts are whole numbers and not measurements, and main's two lives gave the same ones. T3 is a second life at the head. T1 stays, because the head's counts may be read only where the same instrument has seen the fault in this tree.

**Not repeated: the emulated change of the pixel ratio** (ADV-2026-12-26-41 item 6).

**Not repeated: the run at a page zoom** (ADV-2026-12-26-44). Main's run is invalid: the ratio that the page reads did not move at the base (Amendment 4 of the piece's form). So nothing here rests on it. The lines and the library versions are the same. In the mode the app uses, the buffer is set from the watcher of the canvas's size alone, as both build gates on main signed, and the change of size in T1 to T3 exercises that watcher. No claim here speaks of a zoom.

**What the runs cannot show:** as the piece's form, §5, and: that the buffer follows a zoom or the display's scale on this branch.

**No Rust file changes.** The Rust workflow, which holds the macOS job, starts on files of the kernel, the engine, the renderer, the protocol and Cargo. This twin has none of them. So the job does not start, nothing is waited for, ADV-2026-12-22-16 is not needed, and nobody says that macOS was green. If it starts, that is a stop: a file is in the range that should not be. The shell workflow starts, with its two jobs on Windows, and so do the three that have no path filter: the sign-off check, the exposure scan and the check of the ported notices. All are green at the head that merges.

**A notices test past its limit** (ADV-2026-12-25-14 items 1 to 4). Known on this branch for five files under `frontends/shell/src/notices/`: `duckdbAmalgamation.test.ts`, `noticeByteIdentity.test.ts`, `noticeDeterminism.test.ts`, `portedNotices.test.ts` and `spdxTokenisation.test.ts`. If one passes its limit with no assertion failed, the agent does not stop. It reports the test, its time and what else ran, and runs the later steps of `verify` one by one. Each case is a finding and goes to the advisor. No limit is raised, and nobody runs the suite again to have a green run. An assertion that fails, or a time-out of any other test, is a stop.

**Stops, to the advisor:** a count at the head other than 1 (a 0 says that the map on the screen lost its watcher, or that the instrument does not see it); a living map that does not follow its size; an error at a replacement; a failed suite; the need for another product line, another change of main, a string or a dependency.

## §6 Instruments
All assertions, no measurement: vitest, the counts and the canvas's size of §5, and the checks from the root. No hook or switch is added to the app. Figures of memory are not taken.

## §7 Files and sizes, added plus removed, from the base

| File | Expected | At most |
|---|---|---|
| `frontends/shell/src/canvas/WorkingCanvas.tsx` | 12, of them 5 of code | 14, of them 5 of code |
| `frontends/shell/src/canvas/WorkingCanvas.release.test.tsx`, new | 186 | 195 |
| `KNOWN-LIMITATIONS.md` | 6 | 8 |
| **In all, 3 files** | **204** | **217** |

An overrun is recorded as class 8 and this table is not edited. **Stop** at a sixth line of product code, a second product file, a fourth file, or 230 lines in all.

## §8 Block on sight
The twelve items of the piece's form, §8, its item 5 in the sense of that form's Amendment 2. And:
1. A product line that differs from main's merged head, or any other change of main's canvas file.
2. The test file differing from main's beyond the two places of §4, or an observed line copied from main.
3. A sentence of item 116 as it stood before this twin left on the branch; its number changed, or its line at column 0 gone; a word of item 100, 117 or 118 changed.
4. A word that v0.2.0 as released has the fault; a number of bytes in a public text.
5. A claim about the pixel ratio in the app, a page zoom or the display's scale on this branch.
6. The pull request's body without the two cases that stay.
7. A file outside §7's table.

## §9 Order and gates
1. After pull request 500 has merged, the custodian fills the blanks of the header, compares main's merged head with 6906e8d86, and names every difference in what this form takes.
2. **Form gates, narrow, both:** §0, §2, §4, §5 and §7, on the draft before that merge; once the blanks are filled, each takes one short second look at what they bring (ADV-2026-12-26-47 item 5). Then the advisor.
3. The form is committed on main before any code, with its base in it.
4. **One worker.** Commits: the change and the tests; the observed lines; the words, once ruled.
5. **T1 to T4,** by the tester. Then **both build gates** over `origin/release/v0.2...HEAD`. Each says whether a product line is not main's, goes through §8 item by item, and reads the table of §2.4 against the head.
6. The advisor rules the words. They go in as one commit of words only, which the reviewer reads narrowly.
7. A closing amendment on main: references and hashes.
8. **The pull request's body** says, near its top:
   - what a user meets now, in the words of this form's head;
   - the two cases that stay, that the second is in no item of `KNOWN-LIMITATIONS.md` since nothing that causes it is known, and that the browser decides when it gives the memory back;
   - that what the app holds after a reload does not change (item 100);
   - that item 116 is narrowed to a map that is replaced before its graphics have started, and what it said before;
   - that the counts are of canvases, contexts and listeners, and that no amount of memory and no speed is claimed;
   - that the app was run on Windows alone, on builds with the test hooks, with the opens made by a hook and not by the file dialog;
   - that how the map follows a page zoom or the display's scale was not looked at on this branch.
9. The merge is a merge commit into `release/v0.2`, on the advisor's check. Nothing is merged from main into the branch.
10. The custodian searches the texts for the tag and the release notes for this fault and for item 116, and tells the advisor what it finds.

**Operator:** no row; there is nothing to see.

**Posture, expected; both gates confirm in their own words:** (a) docs/09: changes nothing. (b) The data plane's admission of a consumer (ADR-019, ADR-020): changes nothing. (c) What the page may call, its commands and `capabilities/`: changes nothing.

## §10 Amendments
*Opens empty; append-only.*

### Amendment 1, 2026-12-26 (the order beside the words piece, by ADV-2026-12-26-53 item 6; no result of this piece was read before it)
- **Changed:** the last sentence of the header's line **Base**. The words piece (`governance/forms/root/V0-2-THE-WORDS-ON-THE-FAULTS-IT-HOLDS-PREREGISTRATION.md`) and this twin are built side by side. Authority: `state/directives/2026-12-26-advisor-ruling-adv-2026-12-26-53-the-words-of-release-v0-2-items-117-to-126-and-the-order-for-the-tag.md`, item 6.
- **What this piece does for it:** its change, its tests, its runs and its build gates stay on the base that the header names and touch no document. Before its commit of words, the branch takes in the tip of `release/v0.2`, with the words piece on it, by a merge commit; nothing of main is taken in. Its gates read the range from `release/v0.2`.
- **The narrow read of the words** (§9 step 6) then also reads that merge: what it brings, and that it changes no line of the canvas file or of its tests.
- Nothing else changes: §2, §4, §5, §7 and §8 stand.

### Amendment 2, 2026-12-26 (class 9, a scope addition: one clause of the branch's README, by ADV-2026-12-26-54 items 4 and 5; no result of this piece was read before it)
- **Added to the commit of words:** `README.md`, the paragraph that begins "That is the whole claim." and no other line. Its clause on the faults that v0.2.0 is known to hold gives way to the words fenced in `state/directives/2026-12-26-advisor-ruling-adv-2026-12-26-54-the-release-texts-three-answers-and-one-clause-of-the-branchs-readme.md`, item 4, and the paragraph is wrapped again. No other word of it changes.
- **§2's row on `README.md`** still holds for this piece's own fault: the clause speaks of another one, the bounding-box columns stored as wide decimals, which the release notes name.
- **§7:** `README.md`, expected 9, at most 11. The stop at a fourth file moves to a fifth; the stop at 230 lines in all stands.
- **The narrow read of the words** signs the clause against the release texts as they then stand (`state/consults/2026-12-26-the-release-texts-of-v0-2-0-the-second-draft-as-adv-2026-12-26-54-leaves-it.md`, or what follows it).
- **At the later merge of the branch into main** this clause does not go there: main's `README.md` stands (item 6).
- Nothing else changes.

### Amendment 3, 2026-12-26 (class 9, a scope addition: five comment lines in `KNOWN-LIMITATIONS.md`, by ADV-2026-12-26-56 item 2; run T1 at the base is read, nothing at a head of this piece)
- **Added to the commit of words:** in `KNOWN-LIMITATIONS.md`, one comment line at column 0 directly before each of items 29, 30, 64, 88 and 91, as `state/directives/2026-12-26-advisor-ruling-adv-2026-12-26-56-the-numbers-that-known-limitations-shows-on-a-rendered-page.md`, item 1, gives it, with the item's own number in both places. On a rendered page a list keeps its own count, and without these lines 41 of the 103 items show under another number. No sentence and no item's text changes.
- **§7:** `KNOWN-LIMITATIONS.md`, expected 11, at most 13. The stop at 230 lines in all stands.
- **The narrow read of the words** shows by a script's count that every item of the file renders with its own number.
- Nothing else changes.

### Amendment 4, 2026-12-26 (the closing amendment, budget overrun, §7 not edited (class 8), three lines; pull request 504 at `3c69dd54e0d2faa9a57140e946fea53fe55e2bb5`)

No code and no test changes with this amendment. Each file is inside its row of §7, as amendments 2 and 3 leave them. The row "In all" is over its ceiling by three lines, 220 of 217: those amendments moved the files' rows and not that one (ADV-2026-12-26-58 item 6), and ADV-2026-12-26-59 and -60 add one changed line.

- **The commits,** on the base `87a21f463e61c46b0f6d321403766a881bedea76`: 385cc81d3 the repair and its tests; 55c3d8134 the lines of the observed mutations; 87e5c1e31 the tip of `release/v0.2`, `fffcfb9e8b6d6f5147782959b85dafe3ef40c486`, taken in by Amendment 1; 68ae24aa9 the ruled words; 4fe10fb94 and 3c69dd54e the opening of `KNOWN-LIMITATIONS.md`, twice. Both build gates read the range up to 55c3d8134.
- **The size,** added plus removed, against that tip: the canvas file 12 of 14, five lines of code; the test file 186 of 195; `KNOWN-LIMITATIONS.md` 13 of 13; `README.md` 9 of 11; in all 220 lines in 4 files, where the stop is 230.
- **The words.** ADV-2026-12-26-58 (`state/directives/2026-12-26-advisor-ruling-adv-2026-12-26-58-the-seventh-v0-2-twin-the-words-of-item-116-after-both-build-gates.md`) fences item 116 of `KNOWN-LIMITATIONS.md` and its source comment from both build gates' clause tables, with two changes of the architect's and one of the reviewer's. The clause of `README.md` is ADV-2026-12-26-54's, the five comment lines are ADV-2026-12-26-56's. The opening of `KNOWN-LIMITATIONS.md` said that its second part holds the known faults, all of them, which was untrue. ADV-2026-12-26-59 (`state/directives/2026-12-26-advisor-ruling-adv-2026-12-26-59-the-opening-of-the-known-limitations.md`) excepted one, and that was untrue too, since items 104 and 105 stand in the first part. ADV-2026-12-26-60 (`state/directives/2026-12-26-advisor-ruling-adv-2026-12-26-60-the-opening-of-the-known-limitations-once-more.md`) fences what stands now: the sentence claims no complete list. The comment under the opening, which names ADV-2026-12-17-49, is not changed.
- **The gates.** Architect: PASS WITH NOTES (`state/consults/gates/2026-12-26-v0-2-twin-7-the-canvas-gives-its-memory-back-build-gate-architect.md`). Reviewer: PASS WITH NOTES (`state/consults/gates/2026-12-26-v0-2-twin-7-the-canvas-gives-its-memory-back-build-gate-reviewer.md`). No finding of theirs blocked. The reviewer's narrow read of the merge and of the words at 68ae24aa9: PASS WITH NOTES (`state/consults/gates/2026-12-26-v0-2-twin-7-the-canvas-gives-its-memory-back-words-narrow-read-reviewer.md`), its one note, C-1, being the opening. At 4fe10fb94: FAIL, on the words of that one sentence alone, F-1 (`state/consults/gates/2026-12-26-v0-2-twin-7-the-canvas-gives-its-memory-back-the-opening-narrow-read-reviewer.md`). At 3c69dd54e, which closes it: PASS, the sentence is true (`state/consults/gates/2026-12-26-v0-2-twin-7-the-canvas-gives-its-memory-back-the-opening-second-narrow-read-reviewer.md`).
- **The runs.** The ground, the head and the five mutations: the build worker's report (`state/consults/gates/2026-12-26-v0-2-twin-7-the-canvas-gives-its-memory-back-build-worker-report.md`). T1 at the base, 4, 4 and 4: the tester's first report (`state/consults/gates/2026-12-26-v0-2-twin-7-the-canvas-gives-its-memory-back-the-app-part-1-tester-report.md`). T2 and T3 at 55c3d8134, 1, 1 and 1 each, and T4, both suites passed: the tester's second report (`state/consults/gates/2026-12-26-v0-2-twin-7-the-canvas-gives-its-memory-back-the-app-part-2-tester-report.md`). No start met a stop of §5, and the window stood to the end of each. After the words: the three reports of the words (`state/consults/gates/2026-12-26-v0-2-twin-7-the-canvas-gives-its-memory-back-words-worker-report.md`, `state/consults/gates/2026-12-26-v0-2-twin-7-the-canvas-gives-its-memory-back-the-opening-worker-report.md`, `state/consults/gates/2026-12-26-v0-2-twin-7-the-canvas-gives-its-memory-back-the-opening-second-worker-report.md`). The app was not run again, since only words changed.
- **One address is missing.** In T3 the development page logged one 404 before the first open. §5 asks for its address; the driver's listener was attached too late to catch it. It is no stop by §5, and the run is counted.
- **Not run:** macOS and Linux; a page zoom or the display's scale; the file dialog. No amount of memory and no speed was measured.
- **The five notice files of ADV-2026-12-25-14:** one time-out, in the suite of 68ae24aa9 on the laptop, beside a records gate: `noticeDeterminism.test.ts`, 34526 ms against its limit of 30000, no assertion failed, not run again. The advisor holds it as a finding under the node `the-notice-determinism-test-runs-past-its-own-time-limit`. The suite passed whole at 55c3d8134. It was not run on the laptop after 68ae24aa9, since only the opening changed; the shell workflow ran it at 3c69dd54e, and it is green.
- **At the later merge of `release/v0.2` into main** main's canvas file and test file stand (ADV-2026-12-26-51), item 116 and the changed lines of the opening do not go there (ADV-2026-12-26-60 item 5), and main's `README.md` stands (ADV-2026-12-26-54 item 6).
- **The checks at the head.** All 6 jobs are green, those of the shell workflow's own run for the pull request among them; the push itself started no run of it, since it changed a document only. No macOS job is owed, since no Rust, Cargo or workflow file changes. The runs: DCO sign-off (pull_request) 52012987665; Exposure scan (pull_request) 52012987659; Ported notices (pull_request) 52012987678; Ported notices (push) 52012982987; Product CI — shell (pull_request) 52012987715.
