# frontends/shell: a unit test that observes App's key on `<WorkingCanvas>` by recording each canvas stand-in instance (app-key-remount-unit-test) — five-line short form (`AUTONOMY.md` §21d)

Committed before any code, per the short-form discipline; append-only once committed. The PLAN node `app-key-remount-unit-test`, proposed on 2026-10-11 under the human's message of that day (`state/directives/2026-10-11-open-11-a-piece-f-opens-ported-notices-required.md`, item 2), graded S3 and placed by ADV-2026-12-04-36 item 1, the advisor's ruling under the delegation of 2026-11-13. This form carries out that ruling's items 2 to 8. Drafted by the architect from the code at main b1d9214b6591cb9463d239b97839baa54c4a8d08; the facts below are by that reading, and the gate checks them. Piece f's form and its architect's finding A were not read. Nothing below quotes a ruling or a form: every sentence about one is a paraphrase. Text marked verbatim is byte-copied from the file named. Every outcome of a run below is a prediction; none has run.

---

## 1. Facts to confirm

- **F1, the stand-in.** In `frontends/shell/src/App.layout.test.tsx`, the `vi.mock("./canvas/WorkingCanvas", ...)` factory's `MockWorkingCanvas` (a `forwardRef`) has one `useEffect`. Its dependency list is, verbatim, `[props.dataset]`. Its body is, verbatim, `mocks.canvas.mounted.push(props.dataset);`, and its cleanup is, verbatim, `mocks.canvas.unmounted.push(props.dataset);`. The lists therefore get a handle each time that effect runs or is cleaned up. That happens at an instance's mount and unmount, and also when a kept instance is handed a new `dataset`. A kept instance given a new handle leaves the same two entries as a canvas unmounted and a new one mounted. ADV-2026-12-04-36 item 2 holds by this reading. The stand-in also sets `mocks.canvas.props = props` on each render, and it gives its handle through `useImperativeHandle` with the dependency list `[]`.
- **F2, the readers of the lists.** R1 reads both lists. R8 reads `unmounted` once, with the message, verbatim, `"a refused open unmounts nothing"`. No other test reads either list. R6 reads `mocks.skpCalls`, the regions, a tab and a section heading, and neither list.
- **F3, R1.** It opens `PATH_A` and takes `handleA` from `mounted`. It asserts `mounted` is `[handleA]` and `unmounted` is empty. It runs `exerciseEveryLayoutAction()` and asserts the same two lists again, with the messages "mounts after every layout action" and "unmounts after every layout action". It then opens `PATH_B`. After the second open its assertions are, verbatim:
  ```ts
      const [, handleB] = mocks.canvas.mounted;
      expect(handleB).not.toBe(handleA);
      expect(mocks.canvas.mounted).toEqual([handleA, handleB]);
      expect(mocks.canvas.unmounted).toEqual([handleA]);
  ```
  None of the three carries a message. R1's RECORDED MUTATION comment records a different mutation: StudioLayout.tsx's `<main>` keyed on the Inspector's open state, observed at `64eb6e7689731eab0dc529cc0632a22d58fc288f` failing at "mounts after every layout action". This piece changes neither R1 nor that comment.
- **F4, the module comment.** The sentence on the stand-in begins at the end of one line of the file's top doc comment and fills the next. The two lines, verbatim:
  ```
   * (`./canvas/WorkingCanvas`: deck.gl's real `Deck` needs a WebGL context jsdom does not provide). The
   * canvas stand-in counts its mounts and unmounts per dataset handle, which is what R1 and R6 read.
  ```
  By F1 and F2, two of its claims do not hold. The lists take a handle per run of the effect, not per mount. R6 reads neither list.
- **F5, App.tsx.** In `App`'s `slots`, `"region.map"` renders `admitted && (` a `<div className="canvas-container">`. Its children are `drawnViews.map((drawn) => { ... })` and `<HoverReadoutView readout={hover} />`. The map's callback returns one `<WorkingCanvas` element. Its first attribute line is, verbatim, `key={admitted.dataset}`, followed by `dataset={admitted.dataset}` and `ref={canvasRef}`. The comment above the map says (paraphrase) that the key makes a reopen unmount and remount the component, on ADR-010 rule 1's grounds, verbatim "discarding `residentRef`/`residentExtentRef`/`hasAutoFitRef`/`frameRef` entirely".
- **F6, a second open, by reading.** `handleAdmitted` dispatches `resource.admitted`. In `frontends/shell/src/workspace/workspaceState.ts`, `admit` mints the one view on the first admission and rebinds it on every later one, so no view is added. Across the second open `drawnViews` keeps one element in the same place, and `selectAdmitted` gives the new `Admitted`, never `null`. With the key, React unmounts the first canvas and mounts a second. Without it, the element has the same type at the same place under the same parent. React keeps the instance and hands it the new `dataset`.
- **F7, the render and React.** `beforeEach` calls `createRoot(container)` and `root.render(<App />)` inside `act`, with no `StrictMode` around it, and `App.tsx` contains no `StrictMode`. The shipped `bootstrap.tsx` wraps `<App />` in `React.StrictMode`, but this file does not import it. `frontends/shell/package.json` depends on `react` and `react-dom` `^18.3.1`, and `package-lock.json` locks both at 18.3.1. `vitest.config.ts` sets `environment: "jsdom"` and names no setup file, and the test file installs no handler on `console`. So in this file no development double effect runs, and a React warning is printed, not thrown.
- **F8, beforeEach.** It sets `skpCalls` to 0, `refuseNextOpen` to false, `mocks.canvas.mounted = []`, `mocks.canvas.unmounted = []`, `fitCalls` to 0, `props` to null, `viewportRequests` to 0 and `prepareScopes` to `[]`. It then calls `setResidencyArm("baseline")`, creates a new container and root, and renders `App`. `afterEach` unmounts the root.
- **F9, the recorded-mutation convention** (paraphrase of the shape that R1 to R8, RF8 and RF9 share). A `//` comment directly above the `it(` gives: RECORDED MUTATION for the test's label; the change and its place; the expected failure; then OBSERVED AT a 40-hex commit, FAILED, the assertion's message and the error; then that it was reverted after observing. By its header, `scripts/plan/verify-mutation.mjs` takes a new JS test's whole `it("...")` description as its name. It looks for that name within 500 characters of the word "mutation" in the changed test file. It does not run the mutation.
- **F10, the sibling stand-ins** (ADV-2026-12-04-36 item 6; recorded and no more). The stand-ins in `App.selection.test.tsx` and `App.workspace.test.tsx` each have an effect with the dependency list `[props.dataset]`. It pushes to `mounted`, and its cleanup pushes to `unmounted`. The stand-in in `App.command.test.tsx` has an effect with the same dependency list. It pushes to `mounted` alone and has no cleanup. Nothing in the three files changes.
- **F11, what a run needs.** `App.tsx` imports `./notices/NoticesPanel`, which imports `../generated/NOTICE.txt?raw`. The root `.gitignore` lists `frontends/shell/src/generated/`, so that file is not in a fresh tree. `npm run generate:notice` writes it, and it reads `renderer/bundle-viewer/dist-metafile.json`, which the viewer's `npm run build` writes. The shell's `npm run build` runs both, through its `prebuild` (`scripts/buildViewerFirst.mjs`). That step refuses without the viewer's `node_modules`. The shell's `test` script is `vitest run`, and its `pretest` runs `npm run build`. Vitest is locked at 5.0.1. On CI, `.github/workflows/product-ci-shell.yml` runs the job `shell`, named, verbatim, `typecheck · build · vitest · cargo test`, on `windows-2022`. It runs the viewer's `npm ci` and `npm run build`, the shell's `npm ci`, then `npm run verify`, which runs `tsc --noEmit` over `src` (the test file included) and `npm run test`.

## 2. The change

- **One file:** `frontends/shell/src/App.layout.test.tsx`. No line of `App.tsx` or of any other file is committed.
- **How each instance is recorded, and why that way.** The identity is a number. It is taken inside a second `useEffect` of the stand-in, with the dependency list `[]`, as one plus the number of `"mounted"` entries already in the record. It is pushed as `"mounted"` there and as `"unmounted"` in that effect's cleanup, and the cleanup reuses the same number from its closure. The reasons:
  - An effect with `[]` runs once after its instance mounts, and its cleanup runs once when that instance unmounts. A new `dataset` prop on a kept instance runs neither, so it cannot change the number.
  - The number is taken where React commits a mount, not in the render body. A `useState` or `useRef` initialiser would write the shared record during render, and a render React discards or repeats would write it again.
  - It is a number and not an object, because `toEqual` compares structure. Two different `{}` identities would compare equal, and the assertion would pass without telling the instances apart.
  - React's development check: StrictMode would run the effect, its cleanup and the effect again at the first mount. The record would then show a remount that did not happen, and the new assertion could pass with no key. By F7 this file renders without StrictMode, so no such double run happens. R1's first two assertions would also fail under one.
- **In `mocks.canvas`,** directly after `unmounted: [] as string[],`:
  ```ts
      /** Each stand-in instance's mount and unmount, under the number its once-per-instance effect took ("the reopen remounts the canvas"). */
      instances: [] as { instance: number; event: "mounted" | "unmounted" }[],
  ```
- **In the stand-in,** directly after the existing `useEffect` and before `useImperativeHandle`:
  ```ts
      // Once per instance: `[]` does not run again when a kept instance is handed a new `dataset`.
      useEffect(() => {
        const instance = mocks.canvas.instances.filter((entry) => entry.event === "mounted").length + 1;
        mocks.canvas.instances.push({ instance, event: "mounted" });
        return () => {
          mocks.canvas.instances.push({ instance, event: "unmounted" });
        };
      }, []);
  ```
- **In `beforeEach`,** directly after `mocks.canvas.unmounted = [];`:
  ```ts
      mocks.canvas.instances = [];
  ```
- **The new test, a test of its own,** goes directly after R1, after its existing blank line, with one blank line after it, before R2's RECORDED MUTATION comment. R1 and its comment are unchanged. The worker substitutes `<base>` (§3) and `<the error as printed>`: the first line of the assertion error as vitest prints it, byte for byte, wrapped at the comment's width. The word "mutation" stays on the comment's last line, next to the `it(`, so that `verify-mutation` finds the name (F9).
  ```ts
    // RECORDED MUTATION for "the reopen remounts the canvas": drop App's key on the canvas (App.tsx's
    // `<WorkingCanvas>` element loses its `key={admitted.dataset}` line). Expected failure: the reopen
    // hands the kept instance the new handle, so the record holds the first instance's mount alone.
    // OBSERVED AT <base>: FAILED -- "the first instance unmounts and a second mounts": <the error as printed>.
    // Reverted after observing; R1 passed under the same mutation.
    it("the reopen remounts the canvas: a second open on another path unmounts the first instance and mounts a second one", async () => {
      await open(PATH_A);
      await open(PATH_B);
      expect(mocks.canvas.instances, "the first instance unmounts and a second mounts").toEqual([
        { instance: 1, event: "mounted" },
        { instance: 1, event: "unmounted" },
        { instance: 2, event: "mounted" },
      ]);
    });
  ```
  The test has one assertion. With the key, React runs a deleted instance's effect cleanups before the new instance's effects, so the predicted record at the head is the three entries in that order.
- **The module comment.** The line that F4 byte-copies first stays byte for byte. The line that begins ` * canvas stand-in counts` is replaced by these five, and the rest of the comment is unchanged byte for byte:
  ```
   * canvas stand-in lists a dataset handle in `mounted` when its effect on the handle runs and in `unmounted`
   * when that effect is cleaned up, so a new handle on a kept instance lists as a remount does; R1 reads both
   * lists and R8 reads `unmounted`. It also records each instance's mount and unmount under a number taken
   * by an effect that runs once per instance, which a new handle does not change; "the reopen remounts the
   * canvas" reads that record.
  ```
  Each clause, checked against the file:
  - Handles are listed in `mounted` when the effect runs and in `unmounted` when it is cleaned up: F1.
  - A new handle on a kept instance lists as a remount does: F1. The cleanup lists the old handle and the re-run lists the new one.
  - R1 reads both lists and R8 reads `unmounted`: F2.
  - An effect runs once per instance: the `[]` effect above, under F7's render.
  - A new handle does not change the number: `[]` deps, and the cleanup closes over the number.
  - The new test reads the record: its one assertion.
- **What does not change.** `mounted` and `unmounted` keep their effect and their meaning, and every assertion on them stays as it is. The change adds no sleep, retry, skip or fake-timer change, and no word of duration, rate or performance. The new code must pass the CI job's `tsc --noEmit` (F11).
- **If the head gives another answer:** if any test in the file fails at the head, the work stops and goes to the advisor, and no expectation is changed.

## 3. The mutation (ADV-2026-12-04-36 item 5)

- **The base.** `<base>` is the 40-hex merge base of the worker's branch with main. Before any run, the worker checks that `git diff --quiet b1d9214b6591cb9463d239b97839baa54c4a8d08 <base> -- frontends/shell/src/App.tsx frontends/shell/src/App.layout.test.tsx` exits 0. If it does not, the facts above may no longer hold: the work stops and goes to the advisor.
- **The change.** It is made in the worker's tree only. The line `key={admitted.dataset}` is removed from the `<WorkingCanvas>` element in `App.tsx`, and nothing else changes. It is applied at the branch's commit that adds the test. That commit's `App.tsx` is the blob at `<base>`, and the comment names `<base>` because a commit cannot name its own hash.
- **Prediction.**
  - The new test fails at its one assertion, with the message "the first instance unmounts and a second mounts". The received record holds `{ instance: 1, event: "mounted" }` alone (F6).
  - R1's present assertions all pass. That includes its three after the second open, because the kept instance's effect cleanup lists `handleA` in `unmounted` and its re-run lists `handleB` in `mounted` (F1). That is the node's finding.
  - Every other test in the file passes. R8's "a refused open unmounts nothing" passes because a refused open does not change `admitted`.
  - React's development warning about a list child with no key (paraphrase) is printed to stderr and fails nothing (F7).
- **Stops.** Any other outcome stops the work, and it goes to the advisor: the new test passing, or failing at another message or with another record; any of R1's present assertions failing; any other test failing; the file not loading; or a run failing for any other reason, a React warning turned into an error among them. No word is changed to fit.
- **The restore.** The change is reverted and never committed. The restore is checked against the base blob: `git diff --exit-code <base> -- frontends/shell/src/App.tsx` exits 0.
- A `verify-mutation` run is not an observation of a mutation. `node scripts/plan/verify-mutation.mjs` is a pre-gate self-check of the name, and nothing more.

## 4. The runs (ADV-2026-12-04-36 item 7)

- **The tree.** Before the runs, the worker's tree needs `npm ci` in `renderer/bundle-viewer` and in `frontends/shell` (the custodian's fact for this machine). It then needs `npm run build` once in `frontends/shell`. That build's `prebuild` builds the viewer and writes the ignored `src/generated/NOTICE.txt`, which the file reaches through `App.tsx`'s `NoticesPanel` import (F11). These steps run inside a shared hold. A failed step stops the work, and it goes to the advisor.
- **The command,** from `frontends/shell`: `npx vitest run src/App.layout.test.tsx --reporter=verbose`.
- **The head run and the mutation run.** The worker runs the command once at the head, and once at the head with §3's mutation. Each run is inside a shared hold with a bound of ten minutes, and each start and end is taken by `date -u`. At the bound the run is stopped, is void, and goes to the advisor. The gate repeats both.
- **On GitHub.** The pull request's run of the job `typecheck · build · vitest · cargo test` (`Product CI — shell`) is the run on GitHub. On its first run the worker reads the job's log for the new test's name. If the log does not carry it, the work stops before the gate and goes to the advisor. No reporter flag, configuration or script is changed to make it appear, because those lie outside the Scope.
- No port, no e2e suite, no sleep.

## 5. The custodian's facts (ADV-2026-12-04-36 item 6), recorded and no more

- **The facts, the custodian's and not read by the drafter.** At main b1d9214b, read at 2026-12-04T20:11:26Z, 47 of the 279 remote branches other than main have a commit main lacks. None of the 47 changes `frontends/shell/src/App.layout.test.tsx`, and none changes `App.selection.test.tsx`, `App.workspace.test.tsx` or `App.command.test.tsx`. Eleven change `frontends/shell/src/App.tsx`: cut/a-second-save-is-announced, cut/b2-piece-1c-step-3-recovery-offer, cut/colour-by-refill-keeps-the-view, cut/identity-declaration-route-for-session-tier, cut/identity-scan-refuses-a-null-by-name, cut/partitioned-ordinal-refusal-opens-the-identity-form, cut/shell-migration-milestone-5-pr-a, cut/shell-migration-milestone-5-pr-b, cut/shell-scale-display, cut/text-id-opens-for-the-session-by-row-position and cut/text-id-reopen-with-a-recorded-declaration. Each of the eleven holds main's blob of the test file. In each, as at main, the text `<WorkingCanvas` occurs four times in `App.tsx`: twice in comments, once in `useRef<WorkingCanvasHandle>` and once as the element. Exactly one element is followed by the line `key={admitted.dataset}`.
- **The method.** A branch is counted when `git rev-list --count main..<branch>` is above 0. File changes are found by `git diff --name-only main...<branch>` over the 47. Blobs are compared by `git rev-parse <branch>:<path>`.

## 6. The form

- **The node:** `app-key-remount-unit-test`, S3 (ADV-2026-12-04-36 item 1).
- **Its class:** the five-line form and the reviewer alone; the architect drafts (ADV-2026-12-04-36 item 7). The piece is test code only, in one file of one module. It touches no ADR, wire, CRS, persistence or seam, and nothing ADR-020, ADR-009 or ADR-021 governs. It changes no product line and no guarantee: the test observes a rule `App.tsx` already holds.
- **The five lines:**
  - Authority: PLAN node `app-key-remount-unit-test`; ADV-2026-12-04-36 items 1 to 8.
  - Scope: `frontends/shell/src/App.layout.test.tsx` alone, 1 file; declared line budget 40.
  - Change: the canvas stand-in also records each instance's mount and unmount under a number its once-per-instance effect takes, and one new test asserts that a second open on another path unmounts the first instance and mounts a second.
  - Tests+mutation: the new test "the reopen remounts the canvas: a second open on another path unmounts the first instance and mounts a second one"; its mutation removes `key={admitted.dataset}` from `App.tsx`'s `<WorkingCanvas>` element and fails it at "the first instance unmounts and a second mounts".
  - Out-of-scope: no ADR, no security posture, no wire or MCP surface, no stated guarantee or invariant.
- **Size:** 32 changed lines (31 inserted, 1 deleted), by the drafter's count of §2: 5 for 1 in the module comment, 2 in `mocks`, 8 in the stand-in, 1 in `beforeEach`, and 15 for the new test with its comment and blank line. The declared line budget is 40, against §21c's 150 lines and 8 files. Past 40 it is a class 6 amendment with the Scope not edited. Past 150 the work stops and goes to the advisor.
- **Budget:** 60 minutes, the node's.
- **May claim:**
  - that a unit test in jsdom observes `App`'s key on `<WorkingCanvas>` through a stand-in canvas;
  - that removing the key line fails that test while R1 passes, on Windows by this machine's mutation run and the gate's;
  - that the test passes on the pull request's shell CI job, named with its run id.
- **May not claim:**
  - anything about the real `WorkingCanvas`, its refs, deck.gl or ADR-010 rule 1 in the shipped app;
  - any operator-visible or e2e behaviour;
  - anything about the three sibling files;
  - that a test passed before its run is filed;
  - any duration, rate or performance.
- **The posture:** the gate gives the three sentences (ADV-2026-12-04-36 item 8).
- **The merge request** (ADV-2026-12-04-36 item 7) carries:
  - the shell CI job by name and run id, with the new test's line from its log;
  - the commit of main the branch was cut from;
  - the head run's wall time;
  - the mutation's record;
  - the module comment's new words, byte-copied from the head and marked so.

---

## Amendment 1 (the custodian, at the form's commit, before any code): ADV-2026-12-04-37

ADV-2026-12-04-37 (`state/directives/2026-12-04-advisor-ruling-adv-2026-12-04-37-the-architects-open-point-the-shell-ci-log-has-one-pass-line-per-file-two-facts-more-the-form-may-commit.md`), the advisor's ruling under the delegation, answers this draft's one open point, OP-1, and replaces one clause of ADV-2026-12-04-36 item 7 (`state/directives/2026-12-04-advisor-ruling-adv-2026-12-04-36-app-key-remount-unit-test-placed-graded-s3-it-goes-next.md`); the rest of that ruling stands. What it changes here, by reference and in paraphrase (the ruling's file holds its words):
- **Section 4, On GitHub:** the stop on a log that lacks the new test's name is withdrawn (its item 5). The shell CI job's log carries one pass line for the test file and no line per test (its item 1); the custodian read it in main's job 145312015978 of run 47410389995 at `70ddedfe`, and the advisor confirmed it.
- **Section 6, the merge request:** in place of the new test's line from the CI log, it names for the shell CI job at the head the job and its run id, the file's pass line with its count of 11 tests, the run's totals with no failed file and no failed test, and the new test's stdout line if the log holds one, called what it is and not a pass line (its item 2). It quotes the new test's pass line from the worker's head run and from the gate's run, each printed by the reporter given on section 4's command line, no file changed for it (its item 4).
- **Two facts more,** each confirmed by the gate from the file at the head (its item 3): **F12**, the file holds 11 tests; **F13**, no test of the file is skipped, marked todo or run alone.
- **To the advisor before a merge request** (its item 5): a file line in the CI log that does not read 11 tests, or a log that holds a failed test.
- **A fact of the custodian's, for section 3:** by its script at main `23712352`, the line `key={admitted.dataset}` stands twice in `App.tsx` as an attribute line: on the `<WorkingCanvas>` element and on the `<TableTab>` element. The mutation removes the first alone; the second is not touched.

## Amendment 2 (the custodian, before the merge request): the gate; the size; the shell CI jobs at the head; the pass lines and the head runs' times; main's runs; the merge request

*References only. Nothing above is edited.*

1. **The gate:** the reviewer alone, PASS at `364905b9dad3135993689aaa5a65ea1357149937`, report `state/consults/gates/2026-12-04-app-key-remount-unit-test-gate-at-364905b9-reviewer.md`, gate-log row 999, no finding. Its checks 1 to 10 confirm F1 to F13 and Amendment 1's fact of the custodian's, and re-observe the mutation of section 3 (its Check 8). Its two observations ask no change.
2. **The size:** 33 lines inserted and 1 deleted, against the drafter's count of 31 and 1 in section 6. The recorded mutation comment's error line wraps to three lines, which section 2's blocks did not count (the gate's Checks 2 and 3). The declared budget of 40 holds, so no class 6 amendment is due.
3. **The shell CI jobs at the head** (Amendment 1, section 6; ADV-2026-12-04-37 item 2): `typecheck · build · vitest · cargo test` of Product CI — shell, job 145354433230 of the pull_request run 47422509619, and job 145353585352 of the push run 47422265834, each at the head, each completed with success.
   - **The file's pass line** in the pull_request job's log, verbatim: `✓ src/App.layout.test.tsx (11 tests) 994ms`. It counts 11 tests (F12). The push job's log has the same line for the file, with its own time.
   - **The totals** in each job's log, verbatim: `Test Files  127 passed (127)` and `Tests  1614 passed (1614)`. No file and no test failed.
   - **The new test's stdout:** each log holds 2 stdout blocks whose header names the new test. Each carries one `[render-trace] describe.extent` object, the app's console output during that test. They are stdout headers, not pass lines.
   - The condition of Amendment 1 for the advisor (a file line that does not read 11 tests, or a failed test) did not arise.
4. **The new test's pass line** (ADV-2026-12-04-37 item 4), printed by `--reporter=verbose` on section 4's command line, with no file changed for it, verbatim:
   - the worker's head run (`D:/wt-data/akr/a-03-run.log`): `✓ src/App.layout.test.tsx > App: the Map Studio frame, through the real App (milestone 1) > the reopen remounts the canvas: a second open on another path unmounts the first instance and mounts a second one 25ms`;
   - the gate's head run (`D:/wt-data/akr-gate/g-06-run.log`): `✓ src/App.layout.test.tsx > App: the Map Studio frame, through the real App (milestone 1) > the reopen remounts the canvas: a second open on another path unmounts the first instance and mounts a second one 27ms`.
5. **The head runs' times** (section 6), by their start and end files (date -u): the worker's from 2026-12-04T20:45:02Z to 2026-12-04T20:45:08Z; the gate's from 2026-12-04T21:04:47Z to 2026-12-04T21:04:53Z.
6. **The mutation's record:** the worker's run (`D:/wt-data/akr/a-02-run.log`) and the gate's (`D:/wt-data/akr-gate/g-11-run.log`) each fail the new test alone, at section 3's message, with R1 and the other nine passing. The RECORDED MUTATION comment above the new test records it at `18cda73ee21de390ad160d71e26191f3755c599b`. The worker's run was made before the comment's placeholders were filled, so the line its failure names is two lines above the head's (the gate's Check 9).
7. **Main:** its 4 runs at `18cda73ee21de390ad160d71e26191f3755c599b`, the commit the branch was cut from, and its 4 runs at `b59cc29f6935abc4daec822116d47b761ab66a96` completed with success, on push.
8. **Next:** PR 389 out of draft, then the merge request to the advisor (section 6; ADV-2026-12-04-37 items 2 and 4), naming `18cda73e` as the commit of main the branch was cut from.

## Amendment 3 (the custodian, the closing records): merged; main's runs at the merge commit; the worker's conduct; the failure at 3bd3c6b9; the closing records

*References only. Nothing above is edited.*

1. **Merged.** PR 389 is merged at its head `364905b9dad3135993689aaa5a65ea1357149937` by the merge commit `32dc86394a4879826ee35ae28bfacd476220de67`, by GitHub, at 2026-12-04T21:42:38Z, on the advisor's MERGE verdict, filed at `state/consults/merge-checks/PR-389-364905b9dad3.md`, with ADV-2026-12-04-38 (`state/directives/2026-12-04-advisor-ruling-adv-2026-12-04-38-pr-389-merged-its-closing-records-the-third-plan-check-failure-on-a-github-server-error-the-node-graded-s3-may-go-next.md`).
2. **Main's runs at the merge commit,** read by gh to their end: all 4 completed with success, on push (Exposure scan 47431252877; Pages — plan, site, deploy 47431252933; Ported notices 47431252928; Product CI — shell 47431253022).
3. **The worker's conduct** (ADV-2026-12-04-38 item 2; the gate's Check 9):
   - **The brief forbade a foreground sleep.** Its line on the one way to wait (ADV-2026-12-04-29 item 5) says, in paraphrase: no wait by a foreground sleep or ping, no poll in a loop, no watcher or Monitor. The brief is not in the repository.
   - **The sleep ran,** by the worker's report, in paraphrase: one sleep of one second ran in the foreground by mistake while it waited, and changed nothing.
   - **The refused Edit:** by the worker's report, in paraphrase: its first batch of Edits failed after a partial Read, on the harness's message that the file had not been read yet, and nothing was applied; it re-read the file and ran the Edits again. The report quotes the harness's text in part only, and the custodian opens no transcript (ADV-2026-11-26-02), so the whole text is not recorded here. The worker did not stop on it, as the brief's line on refusals asks on a refusal: it took it for a failure.
   - **The report ends with its line on refusals,** verbatim: "Refusals: No call was refused." It counted the failed Edit as a failure, not a refusal.
   - Nothing follows for the merge: the gate's head run and mutation run were taken at the head (ADV-2026-12-04-38 item 2).
4. **The failure at `3bd3c6b9e365c2d7542d43c0944e8d69d8b9a66b`** (ADV-2026-12-04-38 items 3 to 5): Governance CI run 47429749861, its job 145379601902, on GitHub's HTTP 503 for pull request 174, merged since 2026-10-04; not run again, nothing reverted; main at that commit stays not green on record; it did not bar the merge.
5. **The closing records,** by literal paths, as logged at 2026-12-04T21:45:53Z (date -u, the hold note): the worktree D:/wt/akr, with its branch kept on the remote at its head; the data folders D:/wt-data/akr and D:/wt-data/akr-gate; the architect's read checkout D:/wt/read-1204q. Their files, which Amendment 2 items 4 and 6 name, went with them, as ADV-2026-12-04-38 item 1 rules.
6. **The node is done.** The advisor's next merge waits for main's runs at `32dc8639` and at this records commit (ADV-2026-12-04-38 item 5).
