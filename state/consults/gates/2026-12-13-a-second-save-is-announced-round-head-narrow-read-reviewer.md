# PR 373 at de88ad90: the reviewer's one narrow read at the round's head

*Filed by the custodian. The report of the reviewer (Opus, by its agent definition), the one narrow read of ADV-2026-12-13-20 item 5 step 4 (`state/directives/2026-12-13-advisor-ruling-adv-2026-12-13-20-pr-373-its-merge-of-main-the-two-hand-changes-the-route-and-its-order-with-the-reload-keys.md`), with ADV-2026-12-06-12 item 14 and the form's Amendment 16 item 4, at the time ADV-2026-12-13-21 item 3 sets; by the facts script its first call was at 2026-12-13T17:45:58.357Z and its last at 2026-12-13T17:53:40.526Z, on claude-opus-5-5 alone, its calls Bash 94, Read 2, SubagentHandback 1; the 47 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-13T17:55:26Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (16257 bytes, sha256 da12b7b565e9389342fb272296aefb8b2259d627a505dff3cbee7956fd091bb4). Nothing is changed. Its row in `state/gate-log.json` is row 1109 (node `a-second-save-is-announced`, reviewer, attempt 3). On the read's first limit: the custodian compared the two New texts of its own message that ADV-2026-12-13-20 item 3 rules on, byte for byte, with the walkthrough at de88ad90; each stands there once, in row AI5 (138 and 139 bytes). The piece's next steps wait for the reload keys to merge (ADV-2026-12-13-21 item 3).*

---

PR 373 NARROW READ AT de88ad90, REVIEWER: PASS; nine paths yes; R1/R2 as ruled; S1/S2 as ruled; bare saved line elsewhere none; dependency/lockfile/workflow none; A's own diff only (i)-(iii); E1 as item 1; records as logged; older true of the code; posture (a) changes nothing (b) changes nothing (c) changes nothing — cut/a-second-save-is-announced @ de88ad90

I reviewed cut/a-second-save-is-announced @ de88ad90473571cb99f954f611102bd6623ee11e, with main at 43e38f0a027b1cad0c977086dd032dceae0ef9b3.

**Start checks** (all passed)
- **The ref folder.** One node script (rv/f-01-sizes.js) named all eight files by full path. All eight match SIZES.txt in size and sha256. It printed "8 listed; 8 checked; 0 mismatch" and exited 0.
- **The read worktree.** HEAD is de88ad90473571cb99f954f611102bd6623ee11e and porcelain is empty.
- **The main read worktree.** HEAD is 43e38f0a027b1cad0c977086dd032dceae0ef9b3 and porcelain is empty.
- **The remote.** `ls-remote origin refs/heads/cut/a-second-save-is-announced` printed de88ad90473571cb99f954f611102bd6623ee11e.

**1. The merge of main** (rv/f-02, f-03, f-05)
- **The merge's parents.** 22796037's parents are 478d2222b947… and f1f6210ce30d…. `merge-base --all` gives 84de1443 and f64fac32, which is two bases, as item 4 says.
- `git diff --numstat M 22796037`, whole:
  ```
  3	3	frontends/shell/MANUAL-WALKTHROUGH.md
  1	1	frontends/shell/e2e/README.md
  39	5	frontends/shell/e2e/conditions.mjs
  46	4	frontends/shell/src/App.conditions.test.tsx
  9	3	frontends/shell/src/App.save.test.tsx
  38	0	frontends/shell/src/conditions/ConditionView.test.tsx
  4	2	frontends/shell/src/conditions/ConditionView.tsx
  89	11	frontends/shell/src/project/saveProject.test.ts
  11	4	frontends/shell/src/project/saveProject.ts
  ```
  These are exactly item 4's nine paths, and no other.
- `git diff --numstat M H`, whole:
  ```
  4	4	frontends/shell/MANUAL-WALKTHROUGH.md
  1	1	frontends/shell/e2e/README.md
  39	5	frontends/shell/e2e/conditions.mjs
  48	5	frontends/shell/src/App.conditions.test.tsx
  9	3	frontends/shell/src/App.save.test.tsx
  77	0	frontends/shell/src/conditions/ConditionView.test.tsx
  4	2	frontends/shell/src/conditions/ConditionView.tsx
  89	11	frontends/shell/src/project/saveProject.test.ts
  11	4	frontends/shell/src/project/saveProject.ts
  ```
  Every path is one of the nine.
- **R1 is as item 1 rules.** `git show --cc 22796037` (f-03) has conflict hunks only in the walkthrough and `App.conditions.test.tsx`.
  - AF3a is the branch's line.
  - AF4, AF5 and AF6 are main's lines.
  - By f-05: main's AF3a equals 84de1443's (true), and the branch's AF6 equals 84de1443's (true).
- **R2 is as item 1 rules.** Main's C-A8 block (the RECORDED and OBSERVED 12f326aa lines and the `it`) comes first, then the branch's A-A1 block (M-A1 and M-A3 records and the `it`).
- **No hand-made line.** The combined diff has no "++" line. By f-05, the result has 0 lines in either file that neither parent has (walkthrough 2297 lines, test 628 lines).

**2. S1 and S2** (d8d76864; rv/f-06, f-07, f-27)
- **The C-A8 line is item 2's New.** The one changed line in d8d76864 equals the line in ruling-20 item 2's text block, 151 bytes, byte for byte (f-07: "equal item 2 New: true", at d8d76864 and at H). No bare `.toBe(SAVED_NOTICE)` top check is left.
  - This agrees with main-in-report.md ("fallback no, none").
  - The blob at d8d76864 also matches that report's hand script (41484 bytes, sha256 d7b54fa7…; f-27 true).
- **Row AI5.** Main's AI5 holds each Old once. H's AI5 equals main's AI5 with exactly two in-place replacements, compared as bytes (f-07: "main AI5 with the two replacements == H AI5 (bytes): true"). Each replacement inserts the AF3a phrase (f-07: "AF3a@478d2222 holds the phrase: true").
  - The walkthrough blob at d8d76864 matches the main-in report's hand script (417450 bytes, sha256 d8a43cb0…; f-27 true).
  - Limit: ruling-20 item 3 does not reproduce its New texts ("as you give them"). I therefore could not compare against item 3's own bytes; see "paths needed".
- **Nothing else.** d8d76864 changes those two lines only: numstat 1/1 on each of its two files.

**3. The bare saved line** (rv/f-08 to f-12)
- **Files read**, at H and at MAIN:
  - the walkthrough, `frontends/shell/MANUAL-WALKTHROUGH.md`;
  - every e2e suite under `frontends/shell/e2e` and the shell's test files under `frontends/shell/src`, by grep for the saved line's words, `SAVED_NOTICE`, `save-notice` and `saveNotice`.
- **At H, nothing gives the bare line as what a save shows.**
  - Walkthrough rows AD1, AE2, AF3a and AI5 (both places) give the saved line with its time.
  - The tests C-A6, C-A8, App.save, saveProject.test and `conditions.mjs` (the `isSavedLine` check) all expect the timed line.
  - The only bare words left are the constant itself and older OBSERVED AT record lines, which record past runs and check nothing.
- **At MAIN, the bare line is the shipped product's own line.** AD1, AE2, AF3a, AI5, C-A6, C-A8, App.save and saveProject.test give it bare. All of these are rows and tests the piece rewrites, and at H none is bare. No other row or check names it.
- **The advisor's statement is true at H** for `project.mjs`, `admission-remediation.mjs` and `conditions-baseline.mjs`:
  - `project.mjs` reads the save notices only into an error message (`readFolder`). Its NOTICE-S18 step checks that S18's untimed text is there once; it is never the first line.
  - `admission-remediation.mjs` reads them only into an error message (TEXTID-C1).
  - `conditions-baseline.mjs` uses `.save-notice` only to exclude notices from its refusal count and to tag row owners.
- No file under `docs/` and none under `governance/` other than this piece's form holds the saved line's words.

**4. Dependencies** (rv/f-13)
- `git diff --name-only MAIN...H` (merge base f1f6210c), whole:
  ```
  frontends/shell/MANUAL-WALKTHROUGH.md
  frontends/shell/e2e/README.md
  frontends/shell/e2e/conditions.mjs
  frontends/shell/src/App.conditions.test.tsx
  frontends/shell/src/App.save.test.tsx
  frontends/shell/src/conditions/ConditionView.test.tsx
  frontends/shell/src/conditions/ConditionView.tsx
  frontends/shell/src/project/saveProject.test.ts
  frontends/shell/src/project/saveProject.ts
  ```
- None of package.json, package-lock.json, Cargo.toml, Cargo.lock, `.github/` or `capabilities/` is in it (the filter grep exited 1).
- Main has not changed `frontends/shell` since M.

**5. A's own diff** (rv/f-14 to f-18, f-26)
- **Classification.** Script f-17 classified every hunk of `git diff -U0 478d2222 H` over the nine paths, then f-18 resolved what f-17 flagged:
  - Walkthrough: 50 hunks. 49 are (i). One is (i) beside (ii): the AI5 hunk sits next to main's lines.
  - e2e README: 22 hunks, all (i).
  - `conditions.mjs`: 1 hunk, (i). It is main's exit-code comment line 20.
  - `App.conditions.test.tsx`: 1 hunk, made of (i) main's C-A8 block, (ii) S1 and (iii) the C2 line.
  - `ConditionView.test.tsx`: 2 hunks, both (iii): C1, and C2's four record lines.
  - `saveProject.test.ts`: 1 hunk, (i): main's `skp/0.14` to `skp/0.18`.
- **The three flagged hunks are (i).** f-17 flagged three removed lines (two in the README, one in `conditions.mjs`) because each counts as A's relative to one merge base. f-18 shows each of them stands in the other base on main's line, and each added line is in main's change since a base. So no hunk is outside (i) to (iii), and the architect has no difference to read.
- **Unchanged from 478d2222, apart from (i):**
  - `ConditionView.tsx` (3f60291c) and `saveProject.ts` (461daabb) have the same blob at 478d2222 and at H.
  - `App.save.test.tsx` is also unchanged (d9ea4cc0).
  - `conditions.mjs` differs from 478d2222 only by main's one comment line, which is (i).
- A's own changes survive whole: M..22796037 equals A's numstat on six paths. The README, `conditions.mjs` and walkthrough counts are smaller only by lines main already holds (f-26).

**6. E1 and "older"** (rv/f-19 to f-22)
- **C1 is item 1's pair.**
  - It adds 35 lines inside CV-K1's `it`, after its line 214 (the "which carries the alert role" assertion) and before its closing line.
  - The kept half comes first: `conditionOn("session-ended", 1)` and `(…, 2)`. It asserts the same id, `occurrences` 2 and the same node.
  - The new-element half runs through the real `conditionsReducer`: opened R, then a raise on `session-ended` (target resource, `ordinal: null`, generation R); then opened "ds_r2" and the same raise with the same display. This is the shape App raises (App.tsx, the `dispatchConditions` raise on route "session-ended").
  - It asserts a new id, an equal first display, the held element not connected, another element, and a `[role="alert"]` inside it.
  - The three messages are byte for byte item 1's, verbatim: "session ended: the same id raised again keeps its element", "session ended: the held element is gone from the document", "session ended: the strip holds another element".
- **C1 changes nothing else of CV-K1.** The `it`'s name, both existing halves and its records are untouched: C1 is a pure insertion, numstat 35/0, one file.
- **C2's records equal the logs** (f-21, comparing the record lines with the logs as bytes):
  - M-A8, M-A9 and C-A8 each have: commit true, test name equal true, assertion text equal true. The record then adds a period as the line's sentence separator, as the existing M-A1 and M-A2 lines do.
  - Each line ends with "Reverted after observing.", and none has "Also failed". Each log has exactly one FAIL and one "×" line.
  - The RECORDED MUTATION lines' test names equal the log's. The `it` names in both files equal the logs' names.
  - The C-A8 line carries "(2026-12-13)" after the commit.
- **The C-A8 line ends with ruling-24 item 4's sentence**, 133 bytes, followed by " Reverted after observing." (byte comparison true). It claims no "Also failed".
- **Each mutation is the one named.** By the reports:
  - M-A8 removes the key from the `canvas-session-ended` root alone (item 1 (d)).
  - M-A9 makes the key `${condition.id}:${condition.occurrences}` on that root alone (item 1 (e)).
  - C-A8's mutation orders urgency 3 by `seq` alone in `ordered` (item 3), and its second start ran in ruling-24 item 2's form. The log shows `vitest run src/App.conditions.test.tsx` with no pretest.
  - The logs hold no diff, but the failures land where each mutation predicts (f-22): M-A8 at the test file's line 246 at C1 (the held-element assertion), M-A9 at line 224 (the kept-half assertion), C-A8 at `App.conditions.test.tsx` line 534 at C1 (S1's line). The received 'The saved view was not a' is 24 characters, as predicted.
- **"older" is true of the code.** At H, `ordered` sorts by urgency first. Urgency 1 (session-ended) and urgency 2 (canvas-ceiling, stream-terminal, viewport-refusal) therefore always precede a save's line (urgency 3), whatever their `seq`. Within urgency 3 the route with the newest first raise leads.
  - Item 2 (b)'s three conditions are exact: the cap in `raise`, urgency 1 or 2 standing, and another urgency-3 route first raised later.
  - `attentionOf` takes `ordered(list)[0]`.
  - §0.1's Order (`ordered` at 478d2222 was urgency then `seq`), the §1 May-not-claim line and OPEN-A6's title read as item 2 (a) says.
- **Nothing on the branch changed for item 2.** `conditions.ts` has the same blob at M, H and MAIN (4a0d3bb3; f003c54c at 478d2222, the merge brought main's), and it is not among the nine paths. The form is not in MAIN...H.

**7. The posture** (ruling-11-29-06 item 2; rv/f-23; `docs/09_Security_and_Privacy.md` read whole)
- **(a) What docs/09 covers: changes nothing.** The difference adds a local clock reading (`saveTimeText`) to the save notice shown on the page, plus a React key on the two condition roots. Nothing is logged, sent, granted or stored beyond what was there before.
- **(b) How the data plane admits a consumer: changes nothing.** No kernel, protocol or data-plane file is in the difference.
- **(c) What the page is allowed to call: changes nothing.**
  - No `App.tsx` change and no new command.
  - The e2e suite only calls the existing `e2eSaveProjectToFolder` hook a second time, and `page.evaluate(() => Date.now())`.
  - No file under `capabilities/`.
- In so many words: the difference adds no network access, no listening socket, no change to how the data plane admits a consumer, no file under `capabilities/` and no dependency.

**8. CI** (rv/f-24, f-25)
- The PR's head is de88ad90473571cb99f954f611102bd6623ee11e, a draft against main. Every run listed for the branch is at de88ad90, completed, success.
- `gh pr checks 373` at 2026-12-13T17:51:29Z, all pass, none running:
  ```
  every commit is signed off	pass	16s	https://github.com/<owner>/spatial-ide/actions/runs/49142103361/job/151169178833
  no profile path in the range	pass	23s	https://github.com/<owner>/spatial-ide/actions/runs/49142103305/job/151169178391
  ported-notices	pass	9s	https://github.com/<owner>/spatial-ide/actions/runs/49142099530/job/151169167442
  ported-notices	pass	11s	https://github.com/<owner>/spatial-ide/actions/runs/49142103434/job/151169178736
  tauri build (NSIS, build-only, no signing) / tauri build (NSIS, build-only, no signing)	pass	4m29s	https://github.com/<owner>/spatial-ide/actions/runs/49142099527/job/151169167962
  tauri build (NSIS, build-only, no signing) / tauri build (NSIS, build-only, no signing)	pass	3m44s	https://github.com/<owner>/spatial-ide/actions/runs/49142103407/job/151169179342
  typecheck · build · vitest · cargo test	pass	5m5s	https://github.com/<owner>/spatial-ide/actions/runs/49142099527/job/151169167754
  typecheck · build · vitest · cargo test	pass	4m24s	https://github.com/<owner>/spatial-ide/actions/runs/49142103407/job/151169179070
  ```

**Findings**
- **Correctness:** none.
- **Evidence:** none.
- **Documentation:** none.
- **Limits of this read**, which are not findings:
  1. Item 3's New texts are not in the given material. The AI5 comparison is against main's row with the two replacements, the AF3a phrase, and the main-in report's hash, all of which agree.
  2. The round logs hold the test output only, not the applied diff or the commit. The mutation's form and the observed commit rest on the round reports. The failing assertion lines at C1 agree with them.

**Files read**
- In D:/wt-data/a2save-nr-1213/ref: SIZES.txt, ruling-20.md, ruling-24.md, ruling-06-12.md, ruling-11-29-06.md, am18.md, main-in-report.md, round-report-1.md, round-report-2.md (all whole).
- In D:/wt-data/a2save-round-1213/w: r-05a-ma8.log, r-05b-ma9.log, r-05c-ca8.log, r-05c2-ca8.log.
- At H:
  - `frontends/shell/src/conditions/ConditionView.test.tsx` (its first 252 lines, which include all of CV-K1);
  - `ConditionView.tsx` (lines 40 to 75);
  - `conditions.ts` (lines 40 to 240);
  - `docs/09_Security_and_Privacy.md` (whole; the same at MAIN);
  - parts of `e2e/project.mjs` and `e2e/admission-remediation.mjs`;
  - grep hits across the shell's e2e suites, tests and walkthrough.
- At MAIN: the form, its §0.1, §1 May-not-claim list, OPEN-A6, and the same greps.
- Git objects: 478d2222, f1f6210c, 22796037, d8d76864, 05bca4e0, de88ad90, 84de1443, f64fac32, 43e38f0a.
- My files are in D:/wt-data/a2save-nr-1213/rv, f-01 to f-27, with the subfolders f-04-blobs, f-16-diffs and f-18-blobs.

**Paths needed and not given**
- The source of ADV-2026-12-13-20 item 3's New texts: the custodian's message to the advisor, or ADV-2026-11-26-25 item 3's filing. I did not look for either.

**Departures**
- I did not save f-01's output to a file; it is printed above.
- For question 8 I wrote the unmasked `gh pr checks` output to rv/f-24-raw.txt, masked it into f-24-q8-checks.txt, and removed the raw file in the same call, so that no owner name stays on disk.
- The walkthrough is under `frontends/shell`, not under `docs` or `governance`; I named the file I read.
- The harness kept two large tool outputs (the f-08 and f-14 listings) in its own results folder under <profile>. I did not open them; my copies are in rv.
- I used the Read tool once, on `docs/09_Security_and_Privacy.md`.
- I ran `gh pr view` and `gh run list` read-only to confirm the head of the checks.

No call was refused.
