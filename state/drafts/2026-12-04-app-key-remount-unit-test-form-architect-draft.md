*The architect's draft of the form for the PLAN node `app-key-remount-unit-test`, read at main `b1d9214b6591cb9463d239b97839baa54c4a8d08` in a detached read checkout. Filed by the custodian from the agent's final message, received before 2026-12-04T20:23:05Z (date -u, the hold note), with the harness's two-space indent removed and otherwise byte for byte; the agent wrote no file. Its one open point, OP-1, went to the advisor, and ADV-2026-12-04-37 (`state/directives/2026-12-04-advisor-ruling-adv-2026-12-04-37-the-architects-open-point-the-shell-ci-log-has-one-pass-line-per-file-two-facts-more-the-form-may-commit.md`) answered it. The form is committed as `governance/forms/frontends/APP-KEY-REMOUNT-UNIT-TEST-PREREGISTRATION.md`: its text is the block fenced as markdown below, byte for byte, followed by its Amendment 1, which carries ADV-2026-12-04-37. Before this filing the custodian checked by script, at main `2371235273963c52ff2f6743467e80928f633bcc`, which holds the same blobs of the files the form reads as `b1d9214b`: each passage the form marks verbatim in F1, F3, F4 and F5, against the file it names; the readers of the two lists (R1 and R8 alone); the ten tests, none skipped, todo or run alone; the anchors section 2 names; the locked versions of react, react-dom and vitest; the shell CI job's name; the ignored generated folder; and the drafter's count of section 2's blocks (2, 8, 1, 14 and 5 lines, with one blank line after the test: 31 in, 1 out). One check of the custodian's own failed and is not the draft's: the line `key={admitted.dataset}` stands twice in `App.tsx`, as Amendment 1 records.*

---

AKR FORM DRAFT: governance/forms/frontends/APP-KEY-REMOUNT-UNIT-TEST-PREREGISTRATION.md; LINES: 32 changed in the test file (31 inserted, 1 deleted; declared budget 40); OPEN POINTS: 1 (OP-1, below: I could not tell from the tree whether the shell CI job's vitest 5.0.1 default reporter prints the name of a test that passes. The form stops the work before the gate if the log lacks it. It does not touch ruling item 2); READ AT: main @ b1d9214b6591cb9463d239b97839baa54c4a8d08 (detached read checkout)

**OP-1.** Ruling item 7 needs the new test's line in the log of the PR's shell CI job. That job runs `npm run verify`, which runs `vitest run` with no reporter flag. Vitest is locked at 5.0.1, and the tree I read does not show whether its default reporter lists a test that passes. No `node_modules` is installed, so I could not read the reporter's source. The form has the worker check this on the first CI run. If the line is missing, the work goes to the advisor, and no file outside the Scope changes to make the line appear. This does not conflict with ruling item 2. Item 2 holds on main, by F1, F2 and F6.

**Section 1 facts and where they are** (stated in full as F1 to F11 in the form below):
- The stand-in's effect: in `App.layout.test.tsx`, inside the `vi.mock("./canvas/WorkingCanvas", ...)` factory, `MockWorkingCanvas`. The dependency list is `[props.dataset]`. The effect pushes the handle to `mounted`, and its cleanup pushes it to `unmounted`. Ruling item 2 holds.
- The tests that read the two lists: R1 reads both. R8 reads `unmounted` once, with the message "a refused open unmounts nothing". R6 reads neither list.
- R1: its steps; its three unmessaged assertions after the second open; and its RECORDED MUTATION comment, which covers a different mutation (the StudioLayout `<main>` key).
- The module comment's sentence (the doc comment at the top of the file), byte-copied in F4.
- `App.tsx`: the `"region.map"` slot of `App`'s `slots`, inside `drawnViews.map`. The element `<WorkingCanvas` with `key={admitted.dataset}`, and the "Keyed on the dataset handle" comment above it.
- The product side of a second open: `workspaceState.ts`'s `admit` rebinds the single view.
- The render: no StrictMode, React 18.3.1, no vitest setup file.
- The `beforeEach` resets.
- The siblings: `App.command.test.tsx`'s stand-in has no cleanup.
- Run prerequisites: the test needs `src/generated/NOTICE.txt`, which is gitignored and imported through `NoticesPanel`.

````markdown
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
````

**Files read** (all in the read checkout at b1d9214b, except the ruling):
- `D:/wt-data/akr/ref/ADV-2026-12-04-36.md`, whole.
- `frontends/shell/src/App.layout.test.tsx`, whole.
- `frontends/shell/src/App.tsx`, in part:
  - a search for `WorkingCanvas`, `drawnViews`, `StrictMode`, `dispatch(` and `NoticesPanel`;
  - the opening of `App` (the `workspace`, `drawnViews`, `view` and `admitted` lines);
  - `handleAdmitted` and the start of `handleReopened`;
  - the `slots` from `"region.layers"` to `"attention.canvasRefusal"`, the whole `"region.map"` slot and its `<WorkingCanvas>` element included.
- `frontends/shell/src/workspace/workspaceState.ts`, the module comment to `selectClosable`.
- `frontends/shell/src/bootstrap.tsx`, whole.
- The canvas stand-ins of `App.selection.test.tsx`, `App.workspace.test.tsx` and `App.command.test.tsx`: search hits for the effect and the reads of the lists, plus the `App.command.test.tsx` stand-in's opening lines.
- `frontends/shell/package.json`, whole; `frontends/shell/vitest.config.ts`, whole.
- `frontends/shell/package-lock.json`, the `react`, `react-dom` and `vitest` entries.
- `frontends/shell/tsconfig.json`, the `include` line; the root `.gitignore`, the `generated` line.
- `frontends/shell/scripts/buildViewerFirst.mjs`, whole; `frontends/shell/scripts/generateNotice.mjs`, from the end of its header comment to the end of the file.
- `.github/workflows/product-ci-shell.yml`, the `shell` job, plus a search of `.github/workflows/` for shell, viewer and `verify-mutation`.
- `scripts/plan/verify-mutation.mjs`: the header, and the name-window search.
- `governance/PLAN.yaml`, the node `app-key-remount-unit-test`.
- `state/directives/2026-10-11-open-11-a-piece-f-opens-ported-notices-required.md`, whole.
- `governance/forms/kernel/INVALIDATE-GENERATION-CLAUSE-OBSERVED-BY-A-TEST-PREREGISTRATION.md`, whole.
- `governance/AUTONOMY.md`, §21a to §22.
- `scripts/plan/forms-layout.mjs`, whole; a listing of `governance/forms/frontends/`.
- Piece f's form and its architect's finding A were not read.

REPORT PATH: state/drafts/2026-12-04-app-key-remount-unit-test-form-architect-draft.md

No call was refused.
