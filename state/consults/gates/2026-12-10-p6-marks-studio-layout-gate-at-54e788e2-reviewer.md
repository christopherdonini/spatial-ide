# The six marks of StudioLayout.tsx: the reviewer's gate at 54e788e2: PASS WITH NOTES, two notes on words

*Filed by the custodian. The gate of the reviewer (Opus) on the piece; by the facts script its first call was at 2026-12-10T12:03:38.650Z and its last at 2026-12-10T12:08:29.810Z, on claude-opus-5-5 alone, its calls Bash 62, SubagentHandback 1; the 31 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-10T12:09:30Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (11574 bytes, sha256 688a0e97d84512972c1e22587f3c1112c35370970fc613821d999d9e06d73ac4). Nothing is changed. The facts script counts most calls twice (ledger 1210k).*

*The custodian's check: the six failing lines are in the reviewer's own logs, one for each mutation, and its typecheck log ends with exit 0. D-1 and D-2 went to the advisor before any of their words is committed.*

---

VERDICT: PASS WITH NOTES: cut/p6-marks-studio-layout @ 54e788e2b65e8377da7c194246bd7c6972202657: six strings lose their mark and its space and nothing else, and the new test catches each mark if it comes back. No Correctness, Evidence or Architecture finding; two Documentation findings, words only.

Everything below is paraphrase unless it is marked verbatim.

## The checks

**1. Scope and size: holds.**
- The diff from d05e51dd4809f3932bbbd119a6b2a4f40949359e is exactly two files.
  - `frontends/shell/src/layout/StudioLayout.tsx`: 6 inserted, 6 deleted.
  - `frontends/shell/src/layout/StudioLayout.words.test.tsx`: 71 inserted.
- That is 83 changed lines of the 90 allowed, 12 of them in the source file.

**2. The bytes: hold.** By my script g-01-bytes.mjs, which takes the pairs from the form itself:
- The form is the same at base and head.
- Each Old stands once at the base and not at all at the head. Each New stands once at the head, on the line where its Old stood, and equals its Old without the mark and one space.
- `StudioLayout.tsx` at the head equals its base bytes with the six pairs applied. It is 102 bytes shorter, which is 6 times 17.
- The marks go from 6 to 0.
- The file's sha256 at the head is 367aa40a31f1ee56ab998c8fa7acc5e0d0e530d9f39cadac526b4f3ff1ffccce.

**3. The rest of the shell: one document row becomes untrue (D-1).**
- By git grep outside state/ and governance/, no test, e2e suite, script or document still expects one of the six with its mark. The only hits for the marked strings are the new test's own dated lines. One more hit, in `ToolSwitch.tsx`, is another string (the tool entry with its key).
- The suites and tests I found reach these elements by class, id or `aria-controls`. The e2e selectors on `aria-label` name the regions, not the six strings.
- No comment in `StudioLayout.tsx` speaks of the mark. The comments on P6 labels in `actionRegistry.ts`, `contributions.ts` and `statusItems.ts` are about other strings and stay true.
- Row U10 of `frontends/shell/MANUAL-WALKTHROUGH.md` says of these strings that each starts with the mark. The form's fact that no document compares or quotes one of the six is literally so, because U10 describes them without quoting them. Its search therefore missed the row.

**4. The test: holds.**
- It renders the real `StudioLayout` with empty slots. It has no mock, sleep, retry, longer timeout or skip.
- Each string is compared whole, by `toBe` or by `toEqual` on the full list of three toggle texts. A missing element fails too, because its label would be undefined or the list would differ.
- The loop of row 182 cannot pass empty, because the check before it requires at least one `.inspector-empty`.
- Each comparison fails on its own, as check 5 shows.
- The seven dated lines carry the failing lines of the worker's logs. My script compared them; they leave out only vitest's trailing note on Object.is equality.
- One sentence of the header claims slightly too much (D-2).
- A limit, not a finding: row 183 expects the Ctrl labels, as the form declares. Where `currentPlatform` reads "mac", `shortcutLabel` gives the other form and row 183 would fail. The shell's CI job runs on windows-2022.

**5. My runs, each in a shared hold: hold.**
- **The new test at the head:** exit 0, 1 file and 1 test passed.
- **The six mutations:** one line changed each time, vitest exit 1 each time, and the sha256 was the head's after each. Each fails at its own row, as the form's table predicts. The failing lines, verbatim:
```
M-182  AssertionError: row 182: expected '[P6 placeholder] Nothing to show unti…' to be 'Nothing to show until a dataset is on…' // Object.is equality
M-183  AssertionError: row 183: expected [ …(3) ] to deeply equal [ 'Layers (Ctrl+B)', …(2) ]
M-184  AssertionError: row 184: expected '[P6 placeholder] Resize Layers' to be 'Resize Layers' // Object.is equality
M-185  AssertionError: row 185: expected '[P6 placeholder] Attention' to be 'Attention' // Object.is equality
M-186  AssertionError: row 186: expected '[P6 placeholder] Resize Inspector' to be 'Resize Inspector' // Object.is equality
M-187  AssertionError: row 187: expected '[P6 placeholder] Resize Activity' to be 'Resize Activity' // Object.is equality
```
  (The M- prefix on each line is mine.)
- **`npm run typecheck`:** exit 0.
- After the runs, HEAD is unchanged and the porcelain is empty.

**6. The worker's runs: hold.**
- Red first: exit 1, failing at row 182.
- The green run: exit 0, 1 test passed.
- The six mutations: exit 1 each, each at its own row, and restored to the same sha256 as above.
- `npm run verify`, run after the dated lines were written: exit 0, with vitest at 135 files and 1702 tests passed. The later node suites report no failure.
- None of the three departures weakens this:
  - **shell:true** adds only a deprecation warning. My script ran vitest without a shell and got the same six failures.
  - **The non-empty check** makes row 182 stronger.
  - **The report that describes the test file:** I read the file itself.

**7. CI at the head,** at my last read:

| Run id | Workflow | Status | Conclusion |
|---|---|---|---|
| 48541384755 | Product CI — shell | completed | success |
| 48541384563 | Ported notices | completed | success |
| 48541935452 | DCO sign-off | completed | success |
| 48541935345 | Ported notices | completed | success |
| 48541935327 | Exposure scan | completed | success |
| 48541935399 | Product CI — shell | in progress | none yet |

The merge request needs the conclusion of 48541935399.

**8. The posture.**

Posture (a): what docs/09 covers: changes nothing.
Posture (b): how the data plane admits a consumer (ADR-019 and ADR-020): changes nothing.
Posture (c): what the page may call (the app's commands and `frontends/shell/src-tauri/capabilities/`): changes nothing.

The ground for all three: the diff is five text literals, one template string and one test file. It touches no command, capability, socket, origin, token, ticket, grant or log.

## The findings

**Correctness:** none. **Evidence:** none. **Architecture:** none.

**D-1, Documentation, words only: walkthrough row U10 becomes untrue at this merge.**
- **Place:** `frontends/shell/MANUAL-WALKTHROUGH.md`, Part U, row U10. Its result log is empty, so an operator may still run it. They would look for a mark on strings that no longer have one, and read that those strings stay placeholders.
- **Before the merge:** the gap must be declared on this form, in its closing amendment. The row itself should not change in this pull request without the advisor's word, for two reasons:
  - The file is outside the form's Scope, and eight unmerged cut branches change it by commits of their own.
  - For the same conflict in the status-line piece, ADV-2026-12-06-10 item 3 left the walkthrough to the words piece of ADV-2026-12-06-02 item 6 and had the form declare the gap.
- **Proposed words for that later piece.** They drop the six, so the row's expected outcome is true again of the strings left. At the head those still carry the mark: the Export purpose in `PublishPanel.tsx`, the watcher item in `statusItems.ts`, and the seven layout rows in `surfaceRegistry.ts`. The Old stands once in the file.

Old:
```
Each starts with `[P6 placeholder]`: the three toggle labels in the top bar, the empty-Inspector text, the Export section's one-line purpose, the three splitter labels, the attention strip's landmark name, the watcher item in the status bar, and the statements of the seven new layout rows in the Console
```
New:
```
Each starts with `[P6 placeholder]`: the Export section's one-line purpose, the watcher item in the status bar, and the statements of the seven new layout rows in the Console
```

**D-2, Documentation, words only: the test's header states the human's approval more strongly than the record does.**
- **Place:** `frontends/shell/src/layout/StudioLayout.words.test.tsx`, first sentence of the header comment. To be fixed before the merge.
- **The record:** the human's answer moved rows 182 to 187 to Set A. That this is their yes to each string as it stands is the advisor's reading, named for the human to overturn (ADV-2026-12-06-06 item 3; the form's Authority line says the same).
- The sentence is the worker's, not the human's wording, so these words can be applied with no re-gate. The Old stands once in the file.

Old:
```
 * The six strings of `StudioLayout` that the human approved as they stand are shown as approved, with no draft mark.
```
New:
```
 * The six strings of `StudioLayout` that the human moved to set A, read as their yes to each as it stands (ADV-2026-12-06-06 item 3), have no draft mark.
```
- **Clause check:**
  - The move is in the human's filed answer.
  - The reading is in item 3 of that ruling.
  - "Have no draft mark" is what the test compares.
- The test's title also says "approved". I leave it, because the dated lines quote the title and the corrected header explains the word.
- The change is one comment line for one, so the 83 changed lines stay 83.

## Files read, in the checkout at the head
- **Whole:**
  - the form, and the form of the earlier fourteen-row marks piece;
  - the rulings ADV-2026-12-10-20, ADV-2026-12-06-06, ADV-2026-12-06-10 and ADV-2026-11-29-06;
  - the human's block (v) answer;
  - the diff, `StudioLayout.tsx` and `StudioLayout.words.test.tsx`;
  - `contributions.ts`, `vitest.config.ts`, `docs/09_Security_and_Privacy.md` and `capabilities/default.json`.
- **In part:**
  - ADR-019 (its first 70 lines) and ADR-020 (its first 140 lines);
  - `actionRegistry.ts`, `regionParts.tsx`, `StudioLayout.test.tsx`, `vite.config.ts` and `package.json`;
  - `MANUAL-WALKTHROUGH.md` (Part U, row W11 and grep hits) and the two marks nodes of `PLAN.yaml`;
  - by grep: ADV-2026-11-21-16, ADV-2026-12-06-02, the earlier piece's gate report, `KNOWN-LIMITATIONS.md`, the e2e suites and the shell's CI workflow.
- **The worker's logs in D:/wt-data/marks6-1210/w:** the red and green logs, the scripts, the mutation summary and the install and build logs. Of the six mutation logs I read the result lines, and of the verify log the script, count and exit lines and its end. Of the hold files I took only a count of matching lines.

## Commands run
- **Git, all read only with --no-optional-locks:** rev-parse, status, branch, diff, show, grep, log, for-each-ref. Each check gave its result.
- **Shell reads:** cat, sed, grep, ls, sha256sum. One call that printed the worker's logs ended with exit 1, because its last command was a grep count of zero; its output was complete for what I used, and I read the cut part again.
- **g-01-bytes.mjs:** exit 0, ending OK.
- **`npx vitest run src/layout/StudioLayout.words.test.tsx`:** exit 0 (g-02-head.log).
- **g-03-mut.mjs, the six mutations:** exit 0 for the script, vitest exit 1 for each (g-03-mut.log and g-03-M-182.log to g-03-M-187.log).
- **`npm run typecheck`:** exit 0 (g-04-typecheck.log). Its pre-step rebuilt ignored output only.
- **g-05-olds.mjs, the count of each proposed Old:** exit 0. Both Olds above stand once. A third candidate stood three times, and I do not propose it.
- **`gh run list` at the head,** twice: exit 0.
- **The three holds:** each was granted, and no exit code 96 to 99 came back.
- **Not run:** `npm run verify`, cargo, tauri, the app and any e2e suite.

**df -m, available:**

| | Start | End |
|---|---|---|
| /c | 47003 | 47000 |
| /d | 64317 | 64168 |

REPORT PATH: state/consults/gates/2026-12-10-p6-marks-studio-layout-gate-at-54e788e2-reviewer.md

No call was refused.
