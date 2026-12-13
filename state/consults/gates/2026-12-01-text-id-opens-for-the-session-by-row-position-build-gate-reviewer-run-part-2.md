*Filed by the custodian: the hand-back of the reviewer's build gate of the node `text-id-opens-for-the-session-by-row-position`, its second run part (the form `governance/forms/frontends/TEXT-ID-OPENS-FOR-THE-SESSION-BY-ROW-POSITION-PREREGISTRATION.md`; ADV-2026-12-01-02 item 6; ADV-2026-12-01-04 item 5), at aac98c7a7381588874d9500be9945b487f4674fb, read in D:/wt/textid with main's records at f055d47a in D:/wt/read-1201m. Its first run part is `state/consults/gates/2026-12-01-text-id-opens-for-the-session-by-row-position-build-gate-reviewer-run-part.md`; the architect's second is `state/consults/gates/2026-12-01-text-id-opens-for-the-session-by-row-position-build-gate-architect-run-part-2.md`. The reviewer (claude-opus-5-5) was dispatched as logged at 2026-12-01T07:56:44Z, and its report was received before 2026-12-01T08:08:44Z (date -u, the hold note). By the facts script, its records run from 2026-12-01T07:56:37Z to 2026-12-01T08:00:02Z, 54 on claude-opus-5-5; its calls: Bash 50, Read 10, SubagentHandback 1; 25 of its calls name the main checkout only as the shell's starting folder, and 1 names it only in its final message, which says it opened nothing there. Its hand-back is below as received, with the harness indent removed; nothing is masked by the custodian. 15003 bytes, sha256 d110ca6f5c466831436f6b1fe74074d245acf54c32f4b0e1382c59c9be872f7f. Its words are the reviewer's.*

---

RUN PART 2: text-id at aac98c7a (reviewer): PASS WITH NOTES; E-1 settled; E-2 settled; runs bear out; words commit as ruled; CI all success; posture (a) changes nothing (b) changes nothing (c) changes nothing; findings 1 — cut/text-id-opens-for-the-session-by-row-position @ aac98c7a7381588874d9500be9945b487f4674fb

I read the code in D:/wt/textid at aac98c7a, and main's records in D:/wt/read-1201m at f055d47aa411a77d7933bb4ae47f11c8350916bf. Everything below is paraphrase unless it is marked verbatim. Line numbers are in `frontends/shell/e2e/admission-remediation.mjs` at aac98c7a unless another file is named. Rulings are cited by id and item.

**Start and end checks.**
- `git rev-parse HEAD` printed aac98c7a7381588874d9500be9945b487f4674fb.
- The branch was cut/text-id-opens-for-the-session-by-row-position.
- `git status --porcelain` printed 0 lines at the start and at the end.
- I ran no git write, wrote no file and ran nothing heavy. I opened nothing under C:/dev/spatial-ide, no transcript and no temp file.

## 1. The correction and the E-N1 commit

**What changed, by git.** `git log 00159bd8..HEAD` lists three commits: 8acd4015 (27 lines in, 10 out), 4fa563aa (10 in, 0 out), both in the .mjs file, and aac98c7a (1 in, 1 out, README). No product source changed:
- `git diff --stat 00159bd8 aac98c7a -- docs frontends/shell/src-tauri protocol frontends/shell/src` is empty.
- `AdmissionPanel.tsx` is blob dc21f9b6 at 8acd4015, at 4fa563aa and at aac98c7a. That is the `index dc21f9b6..` in all three mutation diffs.

**E-1 is settled.** (a)'s check reads the refused panel's form, (d)'s check asserts that no declaration form is shown, and each can now fail.
- **The helper.** `underPanel` (:690) counts under `.admission-panel`. The old `noCandidates`, which read the admitted-state `.admission-declare-identity`, is gone.
- **(a), :697-699, meets ADV-2026-12-01-02 item 3.**
  - :697 waits, with a 10 s harness bound, for `.identity-declaration-form` under the panel, and :698 fails by name.
  - Only then does :699 require 0 `.identity-declaration-candidate` under the panel.
  - It can fail: M-a is red at :698 (ts2-28 line 15). The candidate half reads the same class that MAP' finds live in a refused state (ts2-15 and e1n-07, line 13).
- **(d), :720-722, meets item 3.**
  - :720-721 wait, with a bound and a named failure, for the choice's button.
  - Only then does :722 require 0 `.identity-declaration-form` under the panel.
  - It can fail: M-d is red at :722 (ts2-24 line 15).

**E-2 is settled.** (b)'s "chosen, it opens" is shown by (b)'s own reads.
- `choose("(b)", true)` (:733) first expands the Console and waits for `aria-expanded` to read "true", with a bound and a named failure (:658-667). It then reads `known` (:668) and clicks (:669).
- It then waits up to `CLOSE_ROW_TIMEOUT_MS` for a new `close_dataset` row at `ok` whose request is not in `known`, and fails by name (:670-679). Only after that does it read the summary (:681).
- **Why that row shows the open.** The dupkey refusal at :729 opens no handle. The only close the click can cause is App's close of the replaced resource (App.tsx:1689-1694), which runs after a commit that replaces the admitted dataset. So if (b)'s choice does not open, :678 is red, and the summary read after it is (b)'s own.
- **E-N1 is closed by 4fa563aa** (ADV-2026-12-01-03 item 4). :660-666 are the helper's :232-238 except for the message prefix and "click". `readConsoleRows` (:205-218) and `openAnotherAndWaitForClose` (:229-260) are unchanged.
- **The residual,** that `aria-expanded` does not prove the live rows are on the page, needs timing inside one CDP round trip. ADV-2026-12-01-03 item 2 accepts it, and it does not block (AUTONOMY §31).

No assertion is removed or loosened. The doc comment (:629, :633-635) and the pass note (:742) claim only what these lines check. D-R1 at :635 is the architect's ruled text and is settled.

## 2. The narrow reads

Neither read changes what I say of the head.
- **The read at 8acd4015.** Its order proofs and its mutation lines (AdmissionPanel.tsx :712 for (a), :393 for (d)) are borne out:
  - The hunk headers in ts2-27 and ts2-23 (`@@ -709`, `@@ -390`, three context lines each) put the changed lines at :712 and :393.
  - The six mutation files in D:/wt-data/textid/mut-1201 hash to Amendment 27's values (`sha256sum`).
  - Its E-N1 is closed by 4fa563aa.
- **The read at 4fa563aa.** Its scope and stand-for claims hold. One count in it is wrong: its item 2 gives "7 steps" after `TEXTID'`. Each log has 6, at lines 16-21. The byte-equality it claims is unaffected. The architect's D-N1 row, under ADV-2026-12-01-04 item 6, already covers this count.

## 3. The five runs

Steps are counted as ADV-2026-12-01-04 item 6 has them: thirteen in each run, `TEXTID'` and the twelve others. A grep of each log for step lines found 13 bracketed step lines, at lines 9-21, with `TEXTID'` at line 15.

| Run | Head (from the before file) | Log | rc | `TEXTID'` | The twelve others |
|---|---|---|---|---|---|
| E-1 | 8acd4015 (ts2-01 line 1) | ts2-15 | 0 | PASS | 12 PASS |
| M-25 | 8acd4015 | ts2-20 | 1 | FAIL | 12 PASS |
| M-d | 8acd4015 | ts2-24 | 1 | FAIL | 12 PASS |
| M-a | 8acd4015 | ts2-28 | 1 | FAIL | 12 PASS |
| E-1 | 4fa563aa (e1n-01 line 1) | e1n-07 | 0 (tester report) | PASS | 12 PASS |

The `TEXTID'` lines at line 15, verbatim:
- M-25: `[TEXTID'] FAIL (10205ms): TEXTID' (a): the choice was not offered within 10s (last: null)`
- M-d: `[TEXTID'] FAIL (5983ms): TEXTID' (d): the reopen's refusal opened a declaration form; only the choice is offered`
- M-a: `[TEXTID'] FAIL (10217ms): TEXTID' (a): the refusal's declaration form was not on the page within 10s (last count: 0)`

**§4 and §5 at 4fa563aa.** E-1 bears out §4's rows (a) to (d), form lines 206-209. Its pass note at e1n-07 line 15 is the return string at :742, and every check before that return passed. §5's "red for its named reason" is borne out for M-25, whose §4 red is no button.

**Each mutation run is red at the check it was made to turn red.**
- M-25 is red at :653 (choose (a)). This meets ADV-2026-12-01-02 item 7's condition for D-R2.
- M-d is red at :722.
- M-a is red at :698.
- In each, the six steps before `TEXTID'` passed.

**The runs stand for aac98c7a.**
- The .mjs file is byte-equal from 4fa563aa to aac98c7a: `git diff --numstat 4fa563aa aac98c7a` lists only README.md.
- `AdmissionPanel.tsx` is byte-equal at all three heads.
- M-25 and M-a fail before the guard at :658. M-d meets that guard only as a false default.
- README line 963 is not executed. `npm run verify` passed with it (d-02-verify.log: 132 test files passed, 1697 tests passed, no error line), and so did CI at aac98c7a.

## 4. The words commit aac98c7a

- **It changes only line 963's M-25 sentence.** `git diff --numstat 4fa563aa aac98c7a` gives `1 1 frontends/shell/e2e/README.md`, and `git diff -U0` gives a single hunk, `@@ -963 +963 @@`.
- **Its new text is dr2-new.txt byte for byte, and equals the architect's New.** I checked with a node byte script. dr2-old.txt (130 bytes) occurs once at 4fa563aa and 0 times at aac98c7a. dr2-new.txt (313 bytes) occurs 0 times at 4fa563aa and once at aac98c7a. The README at 4fa563aa with old replaced by new equals aac98c7a's README (true). Both texts equal the Old and New in the architect's second run part §4, with its backtick joins resolved (true and true).
- **Each clause is borne out:**
  - "M-25, the choice not rendered, is the step's own mutation": form §4 line 211, and ts2-19, which puts `false &&` before `rowOffer !== null` around `<RowPositionChoice`.
  - "The build did not run the step": the step-section comment at README :957 and the build worker's record.
  - "the tester's series at 8acd4015 ran it": ts2-01 line 1 gives HEAD 8acd4015, and ts2-15 and ts2-20 are the runs.
  - "under M-25 the step failed at (a), the choice not offered": ts2-20 line 15 (verbatim above), and the series-2 report's first line and table.
  - The cited report is tracked on main (`git ls-files` count 1 at f055d47a). It is evidence, not Authority, and the path carries no line.
- **Nothing else in the README says more than the runs show.** README :959's (a) "no candidate listed", (d) "only the choice offered and no declaration form" and (b) "chosen, opens" are now what :697-699, :720-722 and :670-681 check. They say less than the step does (they omit the form-present half and (b)'s wait), which is not a claim beyond the runs. The new sentence names one M-25 run and does not claim it was the only one.

## 5. My first part's findings

- **E-1:** settled, by 8acd4015 under ADV-2026-12-01-02 item 3 (§1 and §3).
- **E-2:** settled, by 8acd4015 under ADV-2026-12-01-02 item 3 (b) and class 9 per item 4, and by 4fa563aa under ADV-2026-12-01-03 item 4.
- **D-1:** still open, carried by the closing amendment with the architect's D-R3 (ADV-2026-12-01-02 item 7).

**The figure at aac98c7a by item 7's rule.** These are locators for the closing amendment, from §7's counting command with the form, PLAN.yaml, CUSTODIAN-QUEUE.*, site/** and state/** excluded.

| Range | Files | In | Out | Lines |
|---|---|---|---|---|
| 83812fd5..ebf961d3 | 84 | 2313 | 221 | 2534 |
| fc6d4b00..b7a3dae6 | 13 | 164 | 17 | 181 |
| 8acd4015 (its parent to it) | 1 | 27 | 10 | 37 |
| 4fa563aa | 1 | 10 | 0 | 10 |
| aac98c7a | 1 | 1 | 1 | 2 |
| b7a3dae6..00159bd8, the route's merge, not counted | 3 | 8 | 3 | 11 |

- The counted lines are 2534 + 181 + 49 = 2764 against 2,150, which is 614 over. ADV-2026-12-01-02 item 7's 2,715 was the figure at the head of its day. Its last bullet asks for the figure at the final head.
- The distinct files are 85 against 84. The piece's own three commits add no file, because README.md and admission-remediation.mjs are already in the first range. The union of the counted ranges is 85, the same as the first two ranges alone.
- It is class 8, with §7 not edited. Form :229 still reads 1,950 and 80.
- CI at the final head: see §6.

**Commands and their output, summarised:**
- `git rev-parse HEAD`, `git rev-parse --abbrev-ref HEAD`, `git status --porcelain | wc -l`: aac98c7a…, the branch name, 0.
- `git log --oneline 00159bd8..HEAD` and `git diff --stat 00159bd8..HEAD`: 3 commits, 2 files, 38 in and 11 out.
- `git diff 00159bd8..HEAD`: the step and README diff, read whole.
- `git rev-parse <c>:frontends/shell/src/admission/AdmissionPanel.tsx` for the three heads: dc21f9b6 each time.
- `git diff --stat 8acd4015 aac98c7a -- frontends/shell/src frontends/shell/src-tauri protocol engine kernel renderer docs`: empty.
- `git diff --numstat <range> -- . ':!<form>' ':!governance/PLAN.yaml' ':!governance/CUSTODIAN-QUEUE.*' ':!site/**' ':!state/**'` for the four ranges, summed with awk: the table above. The same command, unioned with `sort -u | wc -l`: 85.
- `git diff --numstat <c>^ <c>` for 8acd4015, 4fa563aa and aac98c7a: 27/10, 10/0 and 1/1.
- `grep -n '^\['` and step-line counts on ts2-15, -20, -24, -28 and e1n-07: 13 step lines each; PASS 13/12/12/12/13.
- `cat` of the ts2 rc files: rc 0, 1, 1, 1.
- `grep HEAD` in ts2-01 and e1n-01: 8acd4015… and 4fa563aa…, each with an empty porcelain.
- `sha256sum mut-1201/*`: six hashes equal to Amendment 27 item 2.
- The node byte script over dr2-old.txt, dr2-new.txt, the README at both heads and the architect's report: as in §4.
- `grep` and `tail` of d-02-verify.log and d-03-cites.log: verify passes; the verbatim last line of d-03-cites.log is `verify:cites PASS — every rooted (in-tree) path:line reference across 3809 file(s) resolves. (240 loose reference(s) advised above.)`
- `node --check frontends/shell/e2e/admission-remediation.mjs`: rc 0.
- `gh run list` (§6).
- `git diff --stat 2df8b4ae aac98c7a -- '*.rs' '*.toml' Cargo.lock scripts governance docs`: empty.

## 6. The branch's CI at aac98c7a

I ran `gh run list --branch cut/text-id-opens-for-the-session-by-row-position` (ADV-2026-11-28-10 item 1).
- At aac98c7a: Ported notices (push) 46600506056, completed, success; Product CI — shell (push) 46600506063, completed, success. Nothing is running.
- At 4fa563aa: Product CI — shell 46589563039 and Ported notices 46589563045, both success.
- The Rust and governance workflows last ran at 2df8b4ae, all success. The diff from 2df8b4ae to aac98c7a over `*.rs`, the manifests, scripts, governance and docs is empty, so those runs stand for this tree.

## 7. The posture (ADV-2026-11-29-06)

- **(a) docs/09: changes nothing.**
  - Since 00159bd8, the only changes are harness DOM reads and a click on the Console's own disclosure (:658-667, :690, :697-699, :720-722) and one README sentence.
  - No network access, grant, credential or data-borne action is touched (docs/09:5, :21, :25, :27). The diff over docs is empty.
- **(b) ADR-019 and ADR-020: changes nothing.** The diff over protocol/ and frontends/shell/src-tauri is empty from 00159bd8 to aac98c7a. No ticket or origin path is touched.
- **(c) What the page may call: changes nothing.** The diff over src-tauri (with capabilities) and frontends/shell/src is empty. No command and no `__SPATIAL_E2E__` hook is added. The harness uses existing hooks and `page.evaluate` DOM reads.

## 8. Verdict: PASS WITH NOTES

**Correctness:** none.

**Evidence:** none. E-1 and E-2 are settled. The `aria-expanded` residual is accepted by ADV-2026-12-01-03 item 2 and needs timing inside one CDP round trip.

**Documentation (must fix before the merge):**
- **D-1** (record; no code change). The closing amendment records the §7 overrun as class 8, with §7 not edited: 85 files against 84, and lines by ADV-2026-12-01-02 item 7's rule at the final head. At aac98c7a that is 2764 against 2,150, 614 over, with the route's merge (11 lines) not counted and 8acd4015, 4fa563aa and aac98c7a counted (49 lines).
  - It goes together with the architect's D-R3 and its D-N1 row on the count of thirteen. That row also covers the "7 steps after `TEXTID'`" in my 4fa563aa narrow read and in the tester reports: each log has 6.
  - It is ruled by ADV-2026-12-01-02 item 7, so I propose no words.
  - CI at the final head: 46600506056 and 46600506063, both success.

The words commit lands as ruled, so D-R2 is settled. No heavy check is owed that is not on record.

Files:
- D:/wt/textid/frontends/shell/e2e/admission-remediation.mjs
- D:/wt/textid/frontends/shell/e2e/README.md
- D:/wt/textid/frontends/shell/src/App.tsx
- D:/wt/textid/docs/09_Security_and_Privacy.md
- D:/wt/read-1201m/governance/forms/frontends/TEXT-ID-OPENS-FOR-THE-SESSION-BY-ROW-POSITION-PREREGISTRATION.md
- D:/wt-data/textid/ts2-1201/ts2-15-admission-E1.log, ts2-20-admission-M25.log, ts2-24-admission-Md.log, ts2-28-admission-Ma.log, ts2-19-diff-M25.txt, ts2-23-diff-Md.txt, ts2-27-diff-Ma.txt, ts2-01-before.txt
- D:/wt-data/textid/e1n-1201/e1n-07-admission-E1.log, e1n-01-before.txt
- D:/wt-data/textid/dr2-1201/dr2-old.txt, dr2-new.txt, d-01-apply.mjs, d-02-verify.log, d-03-cites.log
- D:/wt-data/textid/mut-1201/
