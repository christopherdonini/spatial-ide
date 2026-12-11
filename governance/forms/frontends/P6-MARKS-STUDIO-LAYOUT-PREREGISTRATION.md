# frontends/shell: the six strings of `StudioLayout.tsx` lose their P6 mark (p6-marks-studio-layout) — five-line short form (`AUTONOMY.md` §21d)

*Committed by the custodian before any code, per the short-form discipline; append-only once committed. Drafted by the custodian at main c64200f3d894d24f0d3473fff6b22ad6e34e00d0. Everything below is paraphrase unless it is marked verbatim; each verbatim span is byte-copied by script from main at that commit. Rulings are cited by id and item; each is the advisor's under the delegation of 2026-11-13, not the human's words.*

## The five lines

Authority: the human's block (v) answer, which moved the table's rows 182 to 187 to set A, read by ADV-2026-12-06-06 item 3 as their yes to each string as it stands without its mark (named for the human to overturn); ADV-2026-12-06-10 item 2, the six rows of this file as a second piece; ADV-2026-12-10-20 items 1 to 3, the six pairs on main, the piece's shape and its merge on its own (`state/directives/2026-12-10-advisor-ruling-adv-2026-12-10-20-the-six-marks-of-studiolayout-the-pairs-a-test-of-its-own-and-a-merge-on-its-own.md`).
Scope: `frontends/shell/src/layout/StudioLayout.tsx` and the new file `frontends/shell/src/layout/StudioLayout.words.test.tsx`, 2 files; declared line budget 90, of which 12 in the source file. Over it the worker stops.
Change: on each of the six lines the mark `[P6 placeholder]` and the one space after it go, and no other character changes.
Tests+mutation: one new test renders the real `StudioLayout` as a plain build ships it and compares each of the six strings whole. M-182 to M-187: the mark is put back on one of the six lines alone; the test must fail at that string, as the table below predicts; then it is reverted, with the file's sha256 equal to the one before. Each run is a dated line at the test. Seen before the commit.
Out-of-scope: no ADR, no security posture, no wire or MCP surface, no stated guarantee; no CRS, persistence or seam; no wording beyond the mark; every other marked string of the shell.

## The six pairs, by script at the base: each Old verbatim, each New its Old without the mark and the space after it

- **Row 182,** Old, then New:

```
    <p className="inspector-empty">[P6 placeholder] Nothing to show until a dataset is on the map.</p>
    <p className="inspector-empty">Nothing to show until a dataset is on the map.</p>
```

- **Row 183,** Old, then New:

```
                {`[P6 placeholder] ${entry.label} (${shortcutLabel(entry.chord, platform)})`}
                {`${entry.label} (${shortcutLabel(entry.chord, platform)})`}
```

- **Row 184,** Old, then New:

```
      {splitter("layers", "x", 1, sizes.layersWidth, "[P6 placeholder] Resize Layers")}
      {splitter("layers", "x", 1, sizes.layersWidth, "Resize Layers")}
```

- **Row 185,** Old, then New:

```
      <section className="attention-strip" aria-label="[P6 placeholder] Attention" hidden={!attentionHasItems && attentionOthers === 0}>
      <section className="attention-strip" aria-label="Attention" hidden={!attentionHasItems && attentionOthers === 0}>
```

- **Row 186,** Old, then New:

```
      {splitter("inspector", "x", -1, sizes.inspectorWidth, "[P6 placeholder] Resize Inspector")}
      {splitter("inspector", "x", -1, sizes.inspectorWidth, "Resize Inspector")}
```

- **Row 187,** Old, then New:

```
      {splitter("activity", "y", -1, sizes.activityHeight, "[P6 placeholder] Resize Activity")}
      {splitter("activity", "y", -1, sizes.activityHeight, "Resize Activity")}
```

Five of the six are the bytes of the listing filed on 2026-12-06 (`state/consults/2026-12-06-the-twenty-strings-of-adv-2026-12-06-06-their-old-and-new-by-script-and-the-branches-custodian-listing.md`). Row 185's line has had another hidden condition since PR 372.

## The test and the predicted failures

One test. It names the row in each comparison's message, in the order of the rows. It has no sleep, retry, longer timeout or skip. These predictions are declared before the test exists.

| Run | Compared, whole | Predicted |
|---|---|---|
| the code of the base, before the change (red first) | row 182, the first compared | fails at row 182 |
| the change | all six | passes |
| M-182 | the text of each `.inspector-empty`: `Nothing to show until a dataset is on the map.` | fails at row 182 |
| M-183 | the texts of the three `.top-bar-toggle` buttons: `Layers (Ctrl+B)`, `Inspector (Ctrl+I)`, `Activity (Ctrl+J)` | fails at row 183 |
| M-184 | the label of the Layers splitter: `Resize Layers` | fails at row 184 |
| M-185 | the label of `.attention-strip`: `Attention` | fails at row 185 |
| M-186 | the label of the Inspector splitter: `Resize Inspector` | fails at row 186 |
| M-187 | the label of the Activity splitter: `Resize Activity` | fails at row 187 |

A mutation that does not fail at its string goes to the advisor, and nothing is written to match it.

## The facts at the base

- **Marks in the file:** 6, once on each of the six lines. After the piece: none.
- **No test, suite or document** compares or quotes one of the six, by search at main outside `state/`, `governance/` and `site/`.
- **Held branches:** no unmerged cut branch has a commit of its own, merges left out, that changes `StudioLayout.tsx`. Two change `StudioLayout.test.tsx` (milestone 5's PR B and the scale display), so the new test is in a file of its own. If the piece cannot be green without a change to a file that a held branch changes, it stops and goes to the advisor before a commit.

## The checks, the class and the claims

- **The shell's own checks.** At the head, in a fresh worktree on D: whose output stays on D:, each in a shared hold: `npm ci` in `renderer/bundle-viewer` and in `frontends/shell`; then `npm run verify` in `frontends/shell`. On a non-zero exit the work stops and goes to the advisor.
- **The class:** the five-line form and the reviewer alone (ADV-2026-12-10-20 item 2).
- **Budget:** 30 minutes, the node's.
- **May claim:** that the six strings show without the mark, each as its New gives it, and that a test compares them.
- **May not claim:** any change of wording beyond the mark; anything on the strings left in set B; any duration, rate or performance.
- **Posture** (ADV-2026-11-29-06 item 2). The custodian's reading of the paths: no `protocol/`, `kernel/`, `engine/`, `src-tauri/` or `capabilities/` path, no command, nothing on the data plane. The reviewer gives the three sentences. A "changes" or a "cannot say" brings the piece to the human.
- **The merge** is on its own, after the gate, CI and the advisor's merge check (ADV-2026-12-10-20 item 3). The piece is for main; whether it goes into v0.2 is the human's (its item 4).
- **The merge request** carries: the `Product CI — shell` run by its id, with its conclusion; the commit of main the branch was cut from; the six new lines, byte-copied from the head; the reviewer's gate, by its path and gate-log row.

## Amendment 1 — 2026-12-10 — the custodian's: class 3, after the gate and before the words are committed: one comment line of the test, and row U10 of the walkthrough (ADV-2026-12-10-21 items 1 to 4)

*Outcomes of the piece were seen before this was written: the test, its six mutations and the checks at 54e788e2b65e8377da7c194246bd7c6972202657 (`state/consults/2026-12-10-p6-marks-studio-layout-worker-report.md`), and the reviewer's gate there, PASS WITH NOTES, gate-log row 1055 (`state/consults/gates/2026-12-10-p6-marks-studio-layout-gate-at-54e788e2-reviewer.md`). Neither change below exists in the branch yet. Everything above is not edited.*

1. **The ground of the piece,** beside ADV-2026-12-06-06 item 3: the human approved ADV-2026-12-06-14 after that ruling (`state/directives/2026-12-06-the-humans-message-adv-2026-12-06-32-14-and-11-approved-the-toolchain-stays-the-results-of-labs-10-and-11-as-leads-for-the-advisor.md`; the text approved: `state/consults/2026-12-06-advisor-draft-adv-2026-12-06-14-for-the-humans-approval-on-all-the-strings-of-the-sitting-so-far-not-the-humans-words.md`). Its item 4 says of the twenty strings of block (v) that they go in "without their mark". The six are among the twenty. The Authority line above did not name that message.
2. **The test's header** (the gate's D-2, with the advisor's words and not the reviewer's), in `frontends/shell/src/layout/StudioLayout.words.test.tsx`. Old, then New, each one line with its leading space:

````text
 * The six strings of `StudioLayout` that the human approved as they stand are shown as approved, with no draft mark.
````

````text
 * The six strings of `StudioLayout` are among the twenty strings of block (v), which go in "without their mark" by item 4 of the human's approved ADV-2026-12-06-14; they have no draft mark.
````

3. **Row U10 of `frontends/shell/MANUAL-WALKTHROUGH.md`** (the gate's D-1, with the reviewer's pair) says of the six strings that each starts with the mark, and this piece makes that untrue. The walkthrough becomes the piece's third file. Its ground is item 6 of the human's approved message, which covers the walkthrough rows that hold the old words; that row U10 is such a row is the advisor's reading, named to the human. The superseded span, then the New:

````text
Each starts with `[P6 placeholder]`: the three toggle labels in the top bar, the empty-Inspector text, the Export section's one-line purpose, the three splitter labels, the attention strip's landmark name, the watcher item in the status bar, and the statements of the seven new layout rows in the Console
````

````text
Each starts with `[P6 placeholder]`: the Export section's one-line purpose, the watcher item in the status bar, and the statements of the seven new layout rows in the Console
````

   The row's other words and its empty result log stay.
4. **The search that missed the row.** "The facts at the base" says that no document compares or quotes one of the six. That search looked for the strings as they are written. Row U10 describes them by their place and quotes none, so the search did not find it.
5. **The size:** three files, and 85 changed lines of the 90.
6. **The order:** one commit with the two pairs and nothing else, and no read after it; then the merge request. The advisor compares both pairs by script.
7. **v0.2:** item 7 of the human's approved message places these strings in v0.2, as a piece against `release/v0.2`, with the other string groups and not now. That answers what "The merge" above left to the human.

The ruling: `state/directives/2026-12-10-advisor-ruling-adv-2026-12-10-21-the-six-marks-d-2-in-other-words-and-row-u10-g3-the-prediction-for-filtered-corrected-before-the-run.md`.
