Read: the branch in its worktree by git alone, and main at 34fa8d3b499af474684ebbe5cec83cdd24def642 in the read checkout D:/wt/read-1129x, read only. This is the custodian's filing note, 2026-11-29: the identity route, the branch cut/identity-declaration-route-for-session-tier: the reviewer's narrow read of 50a6b0f50830ad44d533fed6d8acec914b11f45e against the form's Amendment 16, with ADV-2026-11-29-20 item 3 read clause by clause and the posture said again (its items 4 and 5). Dispatched at 2026-11-29T21:22:05Z and received at 2026-11-29T21:29:19Z; its run from the facts script only (ADV-2026-11-26-02): 2026-11-29T21:21:57Z to 2026-11-29T21:27:20Z, 59 records on claude-opus-5-5; Bash 60, Read 8, SubagentHandback 1; main-checkout calls: 30, each only as the shell's starting folder. It is no gate verdict and takes no gate-log row.

Below the rule, the reviewer's report as handed back (saved by Write with the harness's indent removed; 14632 bytes, sha256 05b8520acdcdf4502751e4e935c5aee0962a613d49fd3e314e3a75077fba69ee), byte for byte.

---

NARROW READ: 50a6b0f5 against Amendment 16: held; item 3 holds clause by clause; posture (a) changes nothing (b) changes nothing (c) changes nothing; findings 1
cut/identity-declaration-route-for-session-tier @ 50a6b0f50830ad44d533fed6d8acec914b11f45e (code read by git in D:/wt/idr; records read at main 34fa8d3b499af474684ebbe5cec83cdd24def642 in D:/wt/read-1129x; worker logs in D:/wt/idr-logs/wk-1129)

Everything below is paraphrase unless it is marked verbatim. Line cites point into 50a6b0f5 unless they name another commit. This is a narrow read. It gives no gate verdict and takes no gate-log row.

**Starting state.** HEAD is 50a6b0f50830ad44d533fed6d8acec914b11f45e. Its parent is 7fa66a68a811cc20e09bf3251d0cb34d422fc81e. `git status --porcelain` is empty. The read checkout is at 34fa8d3b499af474684ebbe5cec83cdd24def642. I made no git write, wrote no file, and ran no build, test or app. Every byte comparison ran in node over `git show` output and the filed files' bytes.

## 1. The commit's shape
Numstat, verbatim:
```
1	1	frontends/shell/MANUAL-WALKTHROUGH.md
6	1	frontends/shell/src/admission/AdmissionPanel.tsx
1	1	frontends/shell/src/skp/types.ts
```
- That is 3 files, 8 lines added and 3 removed, which matches Amendment 17 item 1.
- `git diff --name-only 7fa66a68 50a6b0f5` over `frontends/shell/src-tauri`, `protocol`, `engine` and `kernel` lists 0 files.
- **No changed line in the .ts or .tsx file is code.**
  - In `AdmissionPanel.tsx`, the added lines 220-224 sit inside the `/** … */` doc of `openLivenessText` (215-227).
  - The changed line 374 sits inside the `/** … */` doc above `DECLARE_IDENTITY_LABEL` (373-375).
  - In `types.ts`, the changed line 147 sits inside the `/** … */` doc of `candidate_columns` (146-149).

## 2. The four changes, by byte
For each file, I rebuilt it from the 7fa66a68 blob plus the filed change. In all three files the result is the 50a6b0f5 blob byte for byte. The sha256 values of the blobs match the worker's after-hashes in wk-01.log:
- AdmissionPanel.tsx: 752377d3…
- types.ts: 621ea8f8…
- MANUAL-WALKTHROUGH.md: 7f015b52…

- **D-1: same.**
  - The architect's run part §5 D-1 Old occurs once at 7fa66a68 (line 369) and 0 times at 50a6b0f5. Its New occurs 0 times at 7fa66a68 and once at 50a6b0f5 (line 374).
  - Line 374 at 50a6b0f5 equals line 369 at 7fa66a68 with only the Old replaced by the New.
  - The reviewer's D-1 pair (the longer Old that begins `the human's; …`) gives the same result: its Old 1 → 0 and its New 0 → 1.
- **D-2: same, once the markdown escapes are removed.**
  - The filed New (architect run part line 88), byte-copied, verbatim: `(\`SKP-V0.md\` §8's skp/0.15 entry), in schema order, unranked, with nothing preselected`. It holds two backslashes.
  - With each backslash-backtick turned into a backtick, it reads, verbatim: ``(`SKP-V0.md` §8's skp/0.15 entry), in schema order, unranked, with nothing preselected``.
  - That un-escaped New occurs once at 50a6b0f5 and 0 times at 7fa66a68. The raw form with backslashes occurs 0 times at 50a6b0f5. The Old goes from 1 to 0.
  - Line 147 at 50a6b0f5 equals line 147 at 7fa66a68 with only the Old replaced by the un-escaped New. The file's line equals that text.
- **AG4: same.**
  - ADV-2026-11-29-20 item 1 Old: 1 at 7fa66a68, 0 at 50a6b0f5. Its New: 0 at 7fa66a68, 1 at 50a6b0f5, on row AG4 at line 2116.
  - The whole walkthrough at 50a6b0f5 equals 7fa66a68 with that one replacement.
- **The comment: same.**
  - The anchor line, ending `named plainly rather than left to read as an ordinary, cheap re-open.`, occurs once, at line 219.
  - Lines 220-224 equal the five lines of item 3's fence byte for byte, unbroken and with no reflow. The worker did not use the leave to break the lines anew.
  - Each of the five lines occurs exactly once in the file.
  - Line 225 begins ` * - anything else in flight`.
  - This is an insertion, so there is no Old to remove. The only Olds are D-1's and D-2's, and each is gone.

## 3. Item 3, clause by clause, against the code at 50a6b0f5
Code: `engine/src/dataset.rs`, `engine/src/identity.rs` and `frontends/shell/src/admission/AdmissionPanel.tsx`.

1. **"One case is named here and blocks nothing (AUTONOMY section 31 (c))": holds.**
   - Code: `governance/AUTONOMY.md:541 @ 34fa8d3b499af474684ebbe5cec83cdd24def642 sha256:a923ae7c19002ff6408e2cf3c6df25327d2687a7bef1652bedce9e2545dbb340`. That line is item (c) inside §31's byte-copied block (530-547). It says that a case needing timing inside one request round trip does not block, and that it is named and recorded in the source comment.
   - The cite names that item.
   - It would be refuted if §31 had no (c), or if its (c) were about something else.
2. **"the engine refuses a declared name that the file does not have": holds.**
   - Code: `dataset.rs:1984-2004`. When no field matches and the source is `IdSource::Mapped`, it returns `IdentityUnusable` with detail "the file has no such column".
   - It would be refuted if a Mapped miss fell through to the session-tier `Ok` at 2008.
3. **"a name that nothing can address": holds.**
   - Code: `dataset.rs:2019-2025`. `not_addressable_for_field(field)` (in `addressability.rs:101`) returns `IdentityUnusable`.
   - It would be refuted if that check sat after the scan, or were absent.
4. **"and a column that is not an integer": holds.**
   - Code: `dataset.rs:2028` calls `identity::admit_column_type`. At `identity.rs:340-360` that function admits only `is_admitted_integer_type` (325-331, the eight integer widths) and refuses every other type.
   - It would be refuted if a non-integer type could pass 2028.
5. **"each before any scan (`engine/src/dataset.rs`, `admit_identity`)": holds.**
   - Code: all three refusals return inside `admit_identity` (1961-2106), at 1998, 2019 and 2028.
   - Each comes before the scan's statement is composed (`let sql = format!(…)`, 2045-2050) and before the guarded scan (2063-2069), where the `IDENTITY_VERIFICATION_SCANS` counter is bumped at 2066.
   - It would be refuted by any of the three after 2045.
   - Note, not a finding. Before `admit_identity` (called at 565), the open's `sanity_check` (531-539; doc at 1184-1193) can read a capped sample of the covering bbox columns of the first row group. That happens only under a format-rule CRS with no footer bbox.
     - I read "scan" here, and in "scans nothing" below, as the paragraph sets it: ADR-016's whole-file uniqueness scan, named at line 217.
     - At that reading the clause holds. Under an absolute reading of "scans nothing", that sample read would be the one counter-case.
     - I propose no words.
6. **"When such an open is still in flight after `OPEN_LIVENESS_DELAY_MS`, the line shows for an open that scans nothing": holds.**
   - Code:
     - `OPEN_LIVENESS_DELAY_MS = 200` (136).
     - The effect at 542-551 sets `showOpenLiveness` false. When `openCancelKey(state)` (148-152) is non-null, which happens only while an open is in flight, it arms `setTimeout(() => setShowOpenLiveness(true), OPEN_LIVENESS_DELAY_MS)`. It clears that timer whenever the key changes.
     - 553 shows `openLivenessText(state)` only when `showOpenLiveness` is true.
     - `openLivenessText` (228-234) returns the declared-column string whenever the in-flight options carry `identity`.
     - A declaration's options always carry `identity`. For the offer this is `declarationOptions`, 197-199. For a refused-state resubmit it is `pendingOptions`, 203-207.
   - So an open that the engine refuses at 1998, 2019 or 2028, and that is still in flight at 200 ms, shows the "whole file" line with no uniqueness scan run.
   - It would be refuted if the timer were not keyed to the in-flight open, or if the string depended on anything other than `options.identity`.
7. **"It shows only while that one open is in flight": holds.**
   - Code: `inFlightOptions` (203-207) returns null unless the state is `opening`, or `refused` with `inFlight`. `openLivenessText` returns null on null (230), so the line is not rendered with nothing in flight (553, 584-589).
   - The timer is reset for each new `cancel_key` (544-551). A later open does not inherit an earlier open's elapsed time.
   - It would be refuted by any non-in-flight state for which `openLivenessText` gives a string.
8. **The ruling's listed clauses:**
   - (i) "the three refusals stand in `admit_identity` before the statement of the scan is composed": holds, as in 5.
   - (ii) "the line is set by a timer of `OPEN_LIVENESS_DELAY_MS` on the open in flight": holds (549, keyed at 542 and 551).
   - (iii) "with nothing in flight `openLivenessText` gives no line": holds (229-230).

No clause of the ruled text is at fault.

## 4. Nothing else changed
- No other line in the three files changed. Each file at 50a6b0f5 equals its 7fa66a68 blob with exactly the filed change applied (section 2).
- No other file changed.
- **The commit changes no test assertion.**
  - No test file is in the diff.
  - The liveness string, `DECLARE_IDENTITY_LABEL` and `DECLARE_IDENTITY_FIRST_LINE` are unchanged.
  - By git grep, no test or e2e file holds the replaced texts.
- Line cites into `AdmissionPanel.tsx` outside the records: the only one is `MANUAL-WALKTHROUGH.md:955` → `AdmissionPanel.tsx:27`, which is above the insertion.
- `types.ts` gains no line, so the code-comment cites into it (`:89`, `:92`, `:93-99`, `:100`, `:124`) do not move.
- The run parts' line cites into `AdmissionPanel.tsx` above 219 are pins at 7fa66a68, the head those parts name. At 50a6b0f5, lines after 219 sit 5 lower. The pin is authoritative for those reports.

## 5. The posture at 50a6b0f5 (ADV-2026-11-29-20 item 5; ADV-2026-11-29-06 item 2)
- **(a) docs/09: changes nothing.** The 7fa66a68..50a6b0f5 delta is doc-comment and walkthrough text only. It touches no network access, grant, credential, log, telemetry, socket or SQL composition. `dataset.rs` is unchanged.
- **(b) ADR-019 and ADR-020: changes nothing.** No file under `protocol/`, `kernel/` or `engine/` changes. No ticket, token, origin or data-plane file changes.
- **(c) What the page may call: changes nothing.**
  - There is no file under `frontends/shell/src-tauri/` (commands or `capabilities/`).
  - No import line or call changes. The only `.ts`/`.tsx` lines changed are inside doc comments (section 1).
- **The two run parts' answers still hold.** Their reasons rest on code and file lists at 7fa66a68, and this commit adds no code line and no file to either.

## 6. The worker's two notes
- **D-2's backslash removal is inside Amendment 16 by reading.**
  - Item 4 orders "the architect's D-2". The only reading under which that New is a TypeScript comment that names `SKP-V0.md` is the one with the markdown escapes removed. That reading is the architect's own reason ("in this file '§8' names no document") and its clause check (`SKP-V0.md:1186`).
  - Neither Amendment 16 nor the ruling says so, and the commit message says every New was byte-copied (see F-1).
  - Separately: wk-01.mjs read the filed texts from `D:/wt/read-1129w`, not read-1129x. My comparison against 34fa8d3b gives the same bytes.
- **wk-02.log bears out that `npm run verify` passed.**
  - Line 3 is the `&&` chain. Its last step is `npm run test:s5d-verdict`, and that step ran to its end with no failures. An `&&` chain reaches its last step only when every earlier step exited 0.
  - The summary lines, verbatim:
    - ` Test Files  132 passed (132)`
    - `      Tests  1683 passed (1683)`
    - `== 76 passed, 0 failed ==` (residency-trace)
    - `== 30 passed, 0 failed ==` (citation-integrity)
    - `ℹ pass 5` / `ℹ fail 0` (export-elapsed)
    - `ℹ pass 7` / `ℹ fail 0` (s5d-verdict)
  - The log does not carry npm's own exit code. That rests on the worker's background-task notice, as the worker says.
- **The tree tested was the committed tree.**
  - wk-02.log was written at 21:45:58 +0100. The commit is at 21:46:49 +0100.
  - wk-01.log (21:41:17) records after-hashes equal to the committed blobs of all three files, and the porcelain is empty now.
- **The other logs**, from the files only:
  - wk-03.log shows `ℹ tests 623`, `ℹ pass 623` and `ℹ fail 0` (verbatim).
  - wk-04.log ends `verify:test-claims PASS — all 901 claimed test(s) across 293 file(s) exist or are planned, superseded or withdrawn (17 planned, 16 superseded, 17 withdrawn, advisory).` (verbatim).
  - I did not read the push runs. Their success is the custodian's report.

## 7. Light checks
Nothing ran: no build, test, suite or app.

## Findings
**F-1. Documentation (record), must-fix before the merge; its correction changes no code.**
- The filed D-2 New carries two markdown backslash escapes that the commit drops. The commit message says, verbatim, `Every Old, New and comment line byte-copied by script from the filed files.`
- So a byte comparison of the filed D-2 New against `types.ts:147` gives "differs" unless the escapes are named.
- The text to add is a new record sentence, so there is no Old in any file. Proposed words, mine and not the human's, for an item in the closing amendment: "D-2's New as filed (architect run part, §5 D-2) carries a backslash before each of its two inner backticks, as markdown escapes; commit 50a6b0f5 sets it with both backslashes removed, and `frontends/shell/src/skp/types.ts:147` @ 50a6b0f5 equals that text byte for byte."

There is no Architecture, Correctness or Evidence finding.

Files:
- D:/wt/idr/frontends/shell/src/admission/AdmissionPanel.tsx
- D:/wt/idr/frontends/shell/src/skp/types.ts
- D:/wt/idr/frontends/shell/MANUAL-WALKTHROUGH.md
- D:/wt/idr/engine/src/dataset.rs
- D:/wt/idr/engine/src/identity.rs
- D:/wt/read-1129x/governance/forms/frontends/IDENTITY-DECLARATION-ROUTE-FOR-SESSION-TIER-PREREGISTRATION.md
- D:/wt/read-1129x/state/directives/2026-11-29-advisor-ruling-adv-2026-11-29-20-the-identity-route-ag4-takes-the-architects-words-the-liveness-line-stands-its-case-named-in-the-comment.md
- D:/wt/read-1129x/state/directives/2026-11-29-advisor-ruling-adv-2026-11-29-06-every-build-gate-says-the-security-posture-sentence-addenda-for-pieces-gated-before-pr-367-waits.md
- D:/wt/read-1129x/state/consults/gates/2026-11-29-identity-declaration-route-for-session-tier-build-gate-architect-run-part.md
- D:/wt/read-1129x/state/consults/gates/2026-11-29-identity-declaration-route-for-session-tier-build-gate-reviewer-run-part.md
- D:/wt/read-1129x/governance/AUTONOMY.md
- D:/wt/idr-logs/wk-1129/wk-01.mjs
- D:/wt/idr-logs/wk-1129/wk-01.log
- D:/wt/idr-logs/wk-1129/wk-02.log
- D:/wt/idr-logs/wk-1129/wk-03.log
- D:/wt/idr-logs/wk-1129/wk-04.log
