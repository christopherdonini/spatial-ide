# G-N1, the filter-scope sentence: the reviewer's build gate at fee4d2f9

*Filed by the custodian. The report of the reviewer's build gate of G-N1, attempt 1, at the build head fee4d2f9, draft PR 411 (node:strings-g-n1-filter-scope-sentence@build-gate-reviewer). By the facts script its first call was at 2026-12-14T14:05:52.699Z and its last at 2026-12-14T14:12:17.262Z, on claude-opus-5-5 alone, its calls Bash 64, Read 18, Grep 12, SubagentHandback 1; its 32 calls the facts script lists as in the main checkout are all by the shell's starting folder only (via cwd), none naming a main path; the brief named the worktree by full path. Received before 2026-12-14T14:13:08Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (15857 bytes, sha256 219a7e68edf1ebaab318c72963098bdd52cf4d6019774f2180af824437da4e92). Nothing is changed.*

*Gate-log row 1117 (state/gate-log.json).*

---

G-N1 BUILD AT fee4d2f965f60de6d0af23ed742aba251125a125, REVIEWER: PASS WITH NOTES; N1 byte-equal: 2 of 2; other News byte-equal: 6 of 6; clauses untrue: 0; 6 files, 44 lines; M-N1 as the form: yes; posture: docs/09 changes nothing, ADR-019/020 changes nothing, page calls changes nothing; findings: 2, of which before the merge: 2

Reviewed: cut/strings-g-n1-filter-scope-sentence @ fee4d2f965f60de6d0af23ed742aba251125a125 (base e5d7d14ffd7486611bd74b093fd6db3ee87993b6, tests b59884d1404a616ce9f1314adaf0a40711cc0b33).

Preconditions. All three passed, each run in the foreground with rc printed. Outputs are in D:/wt-data/gn1-g1-1214/rv.
- r-01-head.txt: HEAD is fee4d2f9…, rc=0.
- r-02-lsremote.txt: the remote branch is at fee4d2f9…, rc=0.
- r-03-status.txt: porcelain is 0 bytes, rc=0.

## Items 1 to 13

**1. N1, byte for byte.** Script r-13-bytes.mjs, output r-13-bytes.out, rc=0, every line PASS.
- The form's §0.1 New fence equals the approved draft's item 2 first fence: 92 B, ASCII, no `"` or `\`, no mark.
- `publish.rs` `FILTER_SCOPE_SENTENCE` is declared once and equals N1. N1 occurs once in the file. The literal line is 99 columns.
- `types.ts` `FILTER_SCOPE_SENTENCE` is declared once and equals N1. N1 occurs once in the file.
- The new test's literal equals N1.
- The old phrase occurs 0 times in all five product and doc files.

Clauses against the code at H. C1 is "This export uses the map extent, not your filter." C2 is "It can include features your filter hides."
- **S1 (a summary is shown, Current view, filter on).**
  - C1 is true. `PublishScope::to_query` builds the ViewportBbox query with `filter: None`. The click sends `answer.inputs` with `summary_digest` (`handleExportClick`). `export_with_progress` recomposes the summary, and its `digest_summary` covers `row_scope`, which carries the box. The box is `getViewBox` (`App.tsx` `viewBox.get`).
  - C2 is true: `filter: None`.
- **S2 (the page's echo, no summary yet).** C1 is true of the export the next summary describes, and the button is disabled while `summary === null`. C2 is true.
- **S3 (Current view disabled).** C1 cannot say: declared gap D-1, ruled by ADV-2026-12-05-55 item 2. No export can run there: the button is disabled when `scope === "current" && currentDisabled`. C2 is true.
- **S4 (a refused summary).** Both clauses are true, and nothing runs.
- **S5 (the map moves during a run).** Both clauses are true. The row-scope line's case is D-3, on its own node.
- **S6 (the filter changes after the summary).** Both clauses are true. `summaryInputsKey` holds only the flag, so `scopeRefusal` refuses the click and nothing is exported.
- **S7 (a map of width or height 0).** C1 cannot say (not judged; D-2). C2 is true.
- **S8 (the debug seam).** Debug-only (`import.meta.env.DEV`, `#[cfg(debug_assertions)]`): D-4.
- No clause is untrue, so invalidator 3 is not met.

**2. The other News, byte for byte.** Same script (r-13); all PASS, 6 of 6:
- KNOWN-LIMITATIONS item 8 equals the form's §2.3 New (1024 B). It holds N1 once.
- The rows sentence: the second fence of ADV-01 item 2 equals the form's fence. It occurs once in item 8, and the replaced first fence is absent.
- The appended comment sentence: Amendment 1's fence equals ADV-04 item 4's fence. With its placeholders filled, it occurs once, right after "publish.rs. " and before " -->".
- G8's New and G16's New each equal ADV-01 item 4's fences. Each occurs once in its own row, and each Old is absent.
- The ADR-024 note: ADV-04 item 1's fence equals Amendment 2's fence. It holds two `<date>`, both filled with 2026-12-14, and it is the file's tail.

Script r-14-spans.mjs (output r-14-spans.out, rc=0, all PASS) checks each changed file at H against B with the form's Old→New applied:
- `publish.rs` and `types.ts` each equal B with their two replacements applied: the doc comment and the literal.
- The walkthrough equals B with the G8 and G16 replacements applied.
- KNOWN-LIMITATIONS equals B with item 8's Old→New and the appended sentence applied.
- ADR-024 at H is B's bytes followed by "\n", the filled note and "\n".

Clauses checked against the code:
- **Item 8.**
  - "does not send one" and "unfiltered" are true: `to_query` has `filter: None` / `ViewportQuery::all()`.
  - "With Current view chosen and a filter applied … shows the sentence" is true. The host arm is `filter_scope_sentence` ViewportBbox with `filter_active`, rendered by `PublishControls`. The echo is the `summary === null && filterActive && scope === "current"` branch.
  - "another sentence, marked [P6 placeholder]" is true: `WHOLE_FILE_FILTER_SENTENCE`.
  - The row-scope words are true: `row_scope_sentence`, WholeFile arm.
  - "under Whole dataset, all of them" is true: `ViewportQuery::all()`, no filter.
  - "those whose bounding box meets the extent given in the summary's row-scope line" is true.
    - `engine/src/stream.rs` `Dataset::build_sql` compares closed: xmin <= ?, xmax >= ?, ymin <= ?, ymax >= ?.
    - The row-scope line prints the same four f64 values.
    - `digest_summary` binds them to the export.
  - "bundle_version 2 … does not exist yet" is unchanged.
- **The appended sentence.**
  - The provenance clauses are true: ADV-2026-12-06-14 item 2; ADV-2026-12-12-08 item 2 for OPEN-5 (a); ADV-2026-12-05-55 item 8 ("Item 8's words are mine to rule there"); ADV-2026-12-14-01 item 2.
  - "of the sitting of 2026-12-05" cannot say: no file I read states the sitting's date. The words come from the form's approved New, and no finding is raised.
- **G8's New.** True. `summary.filter_scope` is rendered after `summary.row_scope` in `PublishControls`, and the sentence has no mark. "your own words" is true per the approval.
- **G16's New.** True. The only marked filter sentence left is `WHOLE_FILE_FILTER_SENTENCE`.
- **The ADR-024 note.**
  - "no longer holds the text it held" is true.
  - "holds … N1 … with no mark" is true at H.
  - "'discharged verbatim' … no longer describes it" is true: Decision, the `binding_publish_prepare` bullet.
  - "with a filter active under Current view, the export's summary says in words that the filter is not what is exported" is true: `filter_scope_sentence`.
  - "stays Proposed" is true: the Status line.
- **The `publish.rs` doc comment.**
  - "reaches the summary only under … condition" is true: `compose_summary` → `filter_scope_sentence`, and the only arm that returns the constant is ViewportBbox with `filter_active`.
  - "pin test … keeps the two equal" is true: the pin test's `collapsed` assertion.
  - The provenance clauses are as for the appended sentence.
- **The `types.ts` doc comment.**
  - Its new first sentence is as for the host's comment.
  - The kept echo condition matches `PublishControls`.
  - The Whole dataset clause and the pin clause are true.

**3. `<date>` and `<piece>`.** r-13: no placeholder is left in any changed file.
- The date is 2026-12-14 in all three places: the KNOWN-LIMITATIONS comment, the ADR heading and the ADR note line.
- That matches the worker's date.txt (2026-12-14) and the UTC date of H's commit (2026-12-14T14:44:33+01:00).
- `<piece>` is strings-g-n1-filter-scope-sentence.

**4. ADR-024.** r-14: H is B's 30256 bytes whole, plus the note as the tail (31081 B). Numstat is 6/0. No line is deleted.

**5. The ceiling.** r-04-log-numstat.txt and r-30-numstat-sum.txt: 6 files, 25 added and 19 removed, 44 lines in total, within 100.
- The files are `publish.rs`, `types.ts`, `PublishPanel.test.ts`, `KNOWN-LIMITATIONS.md`, `MANUAL-WALKTHROUGH.md` and ADR-024.
- ADR-024 is the seventh file allowed by Amendment 2, committed at e5d7d14f before T. The README is not present. No class 8.

**6. Declared unchanged: none changed.** r-14 and r-25-posture.txt:
- The bodies of `to_query`, `filter_scope_sentence`, `row_scope_sentence`, `digest_summary`, `compose_summary` and `export_with_progress` are identical.
- `WHOLE_FILE_FILTER_SENTENCE` is identical.
- The row-scope words are identical, inside `row_scope_sentence`.
- Row M8 is identical.
- No change in `PublishPanel.tsx` (echo condition, `summaryInputsKey`, panel states), `App.tsx`, `commands.rs`, `capabilities/`, `tauri.conf.json`, kernel, engine or protocol.

**7. The places.** r-14's whole-file equalities prove that every hunk is a §2 place, plus the test hunk of §4.2. The recorded observations are unchanged:
- `publish.rs` is B plus only the two replacements, so the RECORDED MUTATION comment over the current-view host test is unchanged.
- `e2e/export-view.mjs` is not in the diff, so its Observed lines for EV2 and EV4 are unchanged.

**8. The tests and the mutation.** r-20-wlogs.txt, r-21-wlogs2.txt, r-22-verify-summary.txt, r-28-vm-and-diffs.txt.
- tests.diff (sha256 equal to my B..T diff) is the only test change: 5 added lines. T..H touches no test.
- **Red first:** w-08-red.log, rc=1. 1 failed and 55 passed; only the new test failed, with AssertionError at its `toBe` (line 228). The received value was the Old.
- **Green:** w-10-green.log, rc=0, 56 of 56.
- **M-N1:** w-14-mutation.mjs restores each literal from B's own text. w-14-mutation.out records head fee4d2f9 and the same sha256 before and after for both files.
  - w-14a: rc=1, and only the new test fails, at line 228. The pin test, U12 and the panel test sit in that file's 55 passing tests.
  - w-14b: rc=0, `the_current_view_scope_carries_the_filter_scope_sentence_only_with_a_filter_active` ok, after a recompile.
  - w-14c: rc=0, `the_whole_dataset_scope_carries_the_whole_file_filter_sentence_only_with_a_filter_active` ok.
  - This is as §4.3 predicts.
- **Verify:** w-12-verify.log, rc=0. Vitest: 141 files and 1763 tests passed. The node suites have 0 failures.
- **Cargo:** w-13-cargo-test.log, rc=0. 129 passed, and `sole_caller_scan` 2 passed.
- The worker's green, verify and cargo runs predate the H commit by up to 5 minutes, on the uncommitted tree. CI's Product CI — shell at H succeeded (item 10), which covers vitest and cargo test at H.
- `verify-mutation` appears 0 times in the worker report, the diff, both commit messages and the PR body.

**9. The e2e README is out of the piece.** No sentence of it is made untrue by H (r-17, r-18).
- The export-view entry's "matched whole against the human's wording" becomes accurate for N1 with this piece.
- The publish entry asserts S-26 and null only.
- `readFilterScopeSentence`'s regex captures the one-line literal.
- Invalidator 5 is not met.

**10. CI.** r-23-pr-checks.txt (rc=8: some checks pending at read time) and r-24-run-heads.txt. Every run listed is at fee4d2f9.
- tauri build (NSIS, build-only, no signing): pending in run 49304455361; pass in run 49300803500 (4m41s).
- typecheck · build · vitest · cargo test: pending in run 49304455361; pass in run 49300803500 (5m5s).
- test · verify:plan · queue/site drift: pending (its run 49304455106 later read completed success); pass in run 49300803451.
- cargo fmt --check: pass (twice).
- cfg boundary (PORTABILITY R2): pass (twice).
- every commit is signed off: pass.
- ported-notices: pass (twice).
- no profile path in the range: pass.

**11. Block-on-sight: none seen.**
- Order (r-29-order.txt): form cafa0e65 → span check filed → form gate 90bc2276 → amendments e5d7d14f → T → H.

**12. Posture.**
- (a) docs/09 (Security and Privacy): changes nothing.
- (b) the data plane's admission of a consumer (ADR-019, ADR-020): changes nothing. No kernel, engine or protocol file changed.
- (c) the page's calls: changes nothing. No command, `commands.rs` or `capabilities/` file changed.

**13. Findings.**

1. **PR 411 body, the paragraph "The head is fee4d2f9.", and the worker report's first line.**
   - The problem: both give "23 lines added and 21 removed" (worker: "+23/-21"). Numstat B..H gives 25 added and 19 removed. The total of 44 and the ceiling claim stand.
   - Class: Documentation. Fix before the merge. Words only.
   - The worker report is a filed record, so the PR body and the closing amendment cite the numstat instead. Replacement words (not the human's wording) for the PR body: "6 files, 25 lines added and 19 removed, within the form's ceiling of 100."
   - Clause check: 2+6+2+6+5+4 = 25; 2+0+2+9+0+6 = 19; 6 files (r-30).
2. **PR 411 body, the "The new test" and "Checks" paragraphs.**
   - The problem: they put each run at a commit ("at b59884d1 it failed", "at fee4d2f9 the file is green", "Checks at fee4d2f9"). The worker report does not, and the logs predate both commits:
     - red at 14:38:49, before T's commit at 14:39:08;
     - green at 14:39:29, verify at 14:42 and cargo at 14:44, all before H's commit at 14:44:33.
   - Only M-N1 was run at fee4d2f9.
   - Class: Documentation. Fix before the merge. Words only.
   - Replacement words (not the human's wording):
     - "on the tree the tests commit b59884d1 holds, before that commit, it failed before the change";
     - "on the tree the change commit fee4d2f9 holds, before that commit, the file is green, 56 of 56; CI's shell run at fee4d2f9 passed";
     - "Checks, by the worker's report, run on the tree fee4d2f9 holds before that commit:".
   - Clause check: log mtimes and commit times (r-04, r-19), plus CI run 49300803500 at fee4d2f9, success (r-24).

Open item, not a finding: §4.4's `export-view.mjs` run in the piece's series has not been run yet. The PR body lists it as still to come.

## Every file read

D:/wt/gn1 at H:
- governance/forms/frontends/G-N1-FILTER-SCOPE-SENTENCE-PREREGISTRATION.md (whole)
- frontends/shell/src-tauri/src/publish.rs (`FILTER_SCOPE_SENTENCE` to `compose_summary`, `export_with_progress` head)
- frontends/shell/src/publish/types.ts (the doc comment and the literal)
- frontends/shell/src/publish/PublishPanel.tsx (`SummaryInputs` to `runExportWithDestination`, `PublishControls`)
- frontends/shell/src/publish/PublishPanel.test.ts (the pin describe)
- frontends/shell/src/App.tsx (the `PublishPanel` element, by grep)
- engine/src/stream.rs (`build_sql`, the bbox comparisons)
- docs/adr/ADR-024-class-3-permission-boundary-and-first-exposure.md (status line, Decision bullet, headings, note)
- docs/09_Security_and_Privacy.md (head)
- frontends/shell/e2e/README.md (the export-view and publish entries)
- frontends/shell/e2e/export-view.mjs (header, `readFilterScopeSentence`)
- KNOWN-LIMITATIONS.md and MANUAL-WALKTHROUGH.md (via scripts and diffs)
- state/consults/2026-12-06-advisor-draft-adv-2026-12-06-14-…md
- state/directives/2026-12-14-advisor-ruling-adv-2026-12-14-01-…md
- state/directives/2026-12-14-advisor-ruling-adv-2026-12-14-04-…md
- state/directives/2026-12-05-advisor-ruling-adv-2026-12-05-55-…md (item list)
- state/directives/2026-12-12-advisor-ruling-adv-2026-12-12-08-…md (by grep)

D:/wt-data/gn1-g1-1214/ref: SIZES.txt, numstat.txt, tests.diff, worker-report.md. round.diff was checked by sha256 against my own B..H diff (equal).

D:/wt-data/gn1-1214/w: w-08, w-10, w-11-checks.out, w-12 (summary lines and tail), w-13 (by grep), w-14-mutation.mjs, w-14-mutation.out, w-14a, w-14b, w-14c, date.txt, c1.msg, c2.msg, and the folder listing with m-* lines filtered from display. No m-* file was opened.

## Paths needed and not given

None.

## Departures from the brief

- I ran `gh run view` on each CI run id (r-24) and `gh pr view 411` (r-31), beyond `gh pr checks`. Both are read-only.
- I edited my own script r-13-bytes.mjs once with `sed -i` before its first run, to correct its fence line offsets. Its output file was written once.
- The harness saved the display of r-05's long output to a tool-results file under <profile>. I did not open it.
- The listing of D:/wt-data/gn1-1214/w showed the m-* file names before my grep filtered them from display. None was read.

REPORT PATH: state/consults/gates/2026-12-14-strings-g-n1-filter-scope-sentence-build-reviewer.md

No call was refused.
