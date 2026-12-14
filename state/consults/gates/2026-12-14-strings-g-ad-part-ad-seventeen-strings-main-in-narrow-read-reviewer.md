# G-AD, the Part AD strings: the reviewer's narrow read of the main-in at 5483ddee

*Filed by the custodian. The report of the reviewer's narrow read of G-AD's main-in, attempt 3 (its form gate was attempt 1 and its build gate attempt 2), under ADV-2026-12-12-25 items 4 and 8, at the merged head 5483ddee, draft PR 412 (node:strings-g-ad-part-ad-seventeen-strings@main-in-narrow-read-reviewer). By the facts script its first call was at 2026-12-14T16:17:04.269Z and its last at 2026-12-14T16:21:25.286Z, on claude-opus-5-5 alone, its calls Bash 40, Read 12, SubagentHandback 1; the 20 entries the facts script lists as in the main checkout are all by the shell's starting folder only. Received before 2026-12-14T16:22:19Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (14530 bytes, sha256 5ef2ba2000b8367d550e5d64aacb30627659bdb0e7be3d05c38411c7012e8664). The report has no REPORT PATH line: its path is the brief's. Nothing is changed.*

*Gate-log row 1120 (state/gate-log.json).*

---

PR 412 MAIN-IN READ AT 5483ddee, REVIEWER: PASS WITH NOTES; git's own merge yes; lines by hand none; brings main's paths only yes; the piece's six paths unchanged yes; walkthrough holds together yes; ids twice by the merge none; strings as at A yes; posture (a) changes nothing (b) changes nothing (c) changes nothing — cut/strings-g-ad-part-ad-seventeen-strings @ 5483ddee0e6fb124369788a2b225f4005adab67c

Verdict by AUTONOMY §22: Correctness: none. Evidence: none. Documentation: none. One note on CI (question 7): two required jobs were still pending when I finished. ADV-2026-12-12-25 item 5 (paraphrase) asks for green CI at the merged head before the merge request.

## Start checks
- **Ref files** (f-01-sizes.js, exit 0). ruling-25.md is 5620 bytes, sha d0e9bd45…; build-reviewer.md is 20400 bytes, sha 1c9f12d2…; mainin-report.md is 1770 bytes, sha 45d08d46…. All three match SIZES.txt ("ALL-MATCH").
- **The worktree.**
  - `rev-parse HEAD` printed 5483ddee0e6fb124369788a2b225f4005adab67c (rc 0).
  - `status --porcelain` printed nothing (rc 0).
  - `ls-remote` printed 5483ddee0e6fb124369788a2b225f4005adab67c for refs/heads/cut/strings-g-ad-part-ad-seventeen-strings (rc 0).

## 1. Git's own merge (f-02-q1.out)
- `rev-parse H^1 H^2 H^{tree}` gives:
  - 525fa076fbcc25e18b0c53b1c45a5ac485150a9a (A);
  - 867516937268c4d04e25ec9f841d0c5c28acede3 (M);
  - 05a0243bebd7fba4a41e2eb2e99c59812a2edecf.
- `merge-base A M` gives 3d57414bca60c8604c54478fc82e53f7a8e423c7, which is B.
- `merge-tree --write-tree A M` prints one tree id and nothing else: 05a0243bebd7fba4a41e2eb2e99c59812a2edecf (rc 0). It equals H's tree.
- **No line that neither parent has.** `git diff-tree --cc H` prints only the commit id and no hunk. Separately, H's walkthrough equals `git merge-file -p A B M` byte for byte (f-17).

## 2. What the merge brings in
**`git diff --numstat A H`**, whole (f-03-numstat-AH.out):
```
2	2	KNOWN-LIMITATIONS.md
6	0	docs/adr/ADR-024-class-3-permission-boundary-and-first-exposure.md
2	2	frontends/shell/MANUAL-WALKTHROUGH.md
6	9	frontends/shell/src-tauri/src/publish.rs
5	0	frontends/shell/src/publish/PublishPanel.test.ts
4	6	frontends/shell/src/publish/types.ts
8	8	governance/CUSTODIAN-QUEUE.json
2	2	governance/CUSTODIAN-QUEUE.md
22	5	governance/PLAN.yaml
19	0	governance/forms/frontends/G-N1-FILTER-SCOPE-SENTENCE-PREREGISTRATION.md
36	7	site/data/plan.json
4	2	site/index.html
11	6	state/CUT-STATE.md
147	0	state/consults/gates/2026-12-14-strings-g-ad-part-ad-seventeen-strings-build-architect.md
34	0	state/consults/gates/2026-12-14-strings-g-ad-part-ad-seventeen-strings-build-reviewer-stop.md
228	0	state/consults/gates/2026-12-14-strings-g-ad-part-ad-seventeen-strings-build-reviewer.md
92	0	state/consults/gates/2026-12-14-strings-g-ad-part-ad-seventeen-strings-build-worker-report.md
103	0	state/consults/gates/2026-12-14-strings-g-ad-part-ad-seventeen-strings-e2e-tester-report.md
150	0	state/consults/gates/2026-12-14-strings-g-n1-filter-scope-sentence-build-architect.md
204	0	state/consults/gates/2026-12-14-strings-g-n1-filter-scope-sentence-build-reviewer.md
92	0	state/consults/gates/2026-12-14-strings-g-n1-filter-scope-sentence-e2e-tester-report.md
32	0	state/consults/merge-checks/PR-411-fee4d2f965f6.md
21	0	state/directives/2026-12-14-advisor-ruling-adv-2026-12-14-09-g-ad-the-reviewers-build-gate-stopped-on-a-refused-call-the-stop-filed-the-second-start-has-the-advisors-word.md
472	0	state/drafts/2026-12-14-the-filter-scope-sentence-g-n1-twin-on-release-v0-2-architect-draft.md
5	1	state/gate-log.json
```
- **Only paths main changed.** Every one of these 25 paths is in `git diff --name-only B M` (f-04-names-BM.out, 25 paths). The two lists are equal as sets.
- **The 24 paths other than the walkthrough.** For each, `rev-parse H:<path>` equals `rev-parse M:<path>` (f-08-q2q3.js, output f-09-q2q3.out, exit 0): every row reads "inBM H==M", and the script ends "ALL-OK".
- **The walkthrough, the one shared path** (f-10-wt-diff-AH.out, f-11-wt-diff-MH.out, f-16-walkthrough.js, f-17-walkthrough.out, exit 0).
  - **`git diff A H`** is one hunk, @@ -337,14 +337,14 @@. It replaces rows G8 and G16 of Part G with main's text. That is main's G-N1 change: the Current view filter sentence is now the human's words, and G16's sight list is adjusted to match.
  - **`git diff M H`** is two hunks, @@ -2184,7 +2184,7 @@ and @@ -2197,8 +2197,8 @@. They replace Part AH's lead paragraph line and rows AH7 and AH8 with A's text.
  - **The two sides do not meet.** B..A has hunks at B lines 2187 and 2200–2201; B..M has hunks at B lines 340 and 347. They do not overlap or touch.
  - **Rebuilt by hand.** B with A's hunks gives A; B with M's hunks gives M; B with both gives H. All three are true, byte for byte.
  - **A's lines are kept at H as A has them.** Each of the three lines A changed (the AH lead, AH7, AH8) stands at H once, equal to A's.
  - **Main's lines are kept at H as M has them.** Each of the two lines main changed (G8, G16) stands at H once, equal to M's.
  - **The file holds together as words.**
    - Every row is whole: it starts with "| " and ends with " |", and each changed row keeps B's cell count, 5 and 5.
    - The Part/row-id sequence at H, 368 rows in the file's own order, equals A's, M's and B's.
    - The line count is 2297 at B, A, M and H.
    - No sentence reads one side's text against the other's. Main's text is about the publish filter sentences (Part G); A's is about the reopen refusal lines (Part AH). Neither names the other's rows or strings.

## 3. The piece's own diff, unchanged
- **`git diff --name-only M H`**, whole (f-06-names-MH.out):
  - frontends/shell/MANUAL-WALKTHROUGH.md
  - frontends/shell/e2e/admission-remediation.mjs
  - frontends/shell/e2e/reopen.mjs
  - frontends/shell/src/project/reopenNotices.test.ts
  - frontends/shell/src/project/reopenNotices.ts
  - frontends/shell/src/project/saveProject.ts

  These are the six paths of `git diff --name-only B A` (f-05), equal as sorted lists.
- **Blobs** (f-09). For each of the five non-walkthrough paths, H's blob equals A's ("H==A:true").
- **Diffs byte-equal** (f-09). `git diff B A -- <path>` and `git diff M H -- <path>` are byte-equal for all five: 1464, 1293, 972, 13882 and 3511 bytes.
- **The walkthrough's diffs.** They differ only in the `index` line, which carries the blob ids (f-29-wt-BA.diff, f-30-wt-MH.diff, compared in f-31-wt-diffdiff.out):
```
< index eb9b1944b..56bc46d9c 100644
> index f0001f607..4f745d3c6 100644
```
  A's own hunks, @@ headers included, are the same lines in both.

## 4. Ids that stand twice (f-18-ids-spans.js, output f-19-ids-spans.out, exit 0)
- **Walkthrough row ids.** By letters plus digits, the script lists "E4 x2, P1 x2" at A, at M and at H alike (266 distinct ids each).
  - **P1:** it stands twice at A, M and H: Part P (degrees), row P1, and Part P (points), row P1 (f-22). It is in both parents, so it is not the merge's. ADV-2026-12-12-25 item 4 names it as main's.
  - **E4:** not a real doubling. My regex's word boundary also matched row "E4.5 (new)". f-22 shows that "| E4 |" itself stands once.

  Same counts in both parents: no id stands twice because of the merge.
- **KNOWN-LIMITATIONS item numbers.** None stands twice at A, M or H (82 items each). KL at H equals M's blob (f-09).

## 5. The strings at the merged head
- **The code paths.** H's blobs equal A's for all five non-walkthrough paths of the piece (f-09, f-19). That covers every literal and doc comment the form names in reopenNotices.ts and saveProject.ts, the test literal, reopen.mjs's two literals, and admission-remediation.mjs's constant.
- **The literals checked anyway** (f-19), with Amendment 4 step 1's shape: one line, parsed as JSON, compared with §0.1's New fence read from the form at M.
  - Strings 1, 2, 4, 5, 6, 7, 9, 10, 12, 15, S-8, 18, 20, 21, 23 and 25 each stand on one line at H and equal their New; strings 4 and 5 equal one space plus the New. "constants equal New at H: 16 of 16".
  - admission-remediation.mjs `ENGINE_REFUSAL_NOTICE` equals New 15.
- **Strings 3 and 19.** `RELINKED_FILE` and `WORKSPACE_TEXT` stand at H as at M and as at B (f-19), as main has them.
- **The walkthrough spans at H against A** (f-19). Each span's New was taken from the form's fence at M:
  - **AH7 step:** New at B 0, A 1, M 0, H 1; Old at B 1, A 0, M 1, H 0.
  - **AH7 expected:** New 0/1/0/1; Old 4/3/4/3. The three left are rows AF6, AG6 and AI8, which stay (Amendment 3 item 2).
  - **AH8 expected:** New 0/1/0/1; Old 1/0/1/0.
  - **Part AH lead (Amendment 2):** New 0/1/0/1; Old 1/0/1/0.
  - **Whole rows.** Rows AF6, AG6, AI8, AH7 and AH8, and the Part AH lead line, each stand once at H and equal A's byte for byte.
  - **The human's sentences inside.** New 15 stands once in AH7 and once in AH8 at H; New S-8 stands once in AH7.
- **Old text brought in by the merge** (f-20-olds-in-merge.js, f-21, f-22). In the lines main adds, the only Old fragments of the strings are in this piece's own filed gate records:
  - state/consults/gates/2026-12-14-strings-g-ad-part-ad-seventeen-strings-build-worker-report.md;
  - state/consults/gates/2026-12-14-strings-g-ad-part-ad-seventeen-strings-build-architect.md;
  - state/consults/gates/2026-12-14-strings-g-ad-part-ad-seventeen-strings-e2e-tester-report.md.

  These are records, which §2.5 names as staying. No product, test, KL or walkthrough line brought in by the merge holds an Old. The e2e README's blob is the same at H as at A.

## 6. The posture (f-23-posture.out, f-24-codeshape.js, output f-25-codeshape.out, exit 0)
- **M...H is the piece's own diff.** The merge base of M and H is M, so M...H is the piece's six paths, with 39 added and 32 removed, and the same diffs as B..A (question 3).
- **Only words change in the code files.** In the .ts and .mjs files, the changed lines are 25 comment lines, 34 one-line string constants and 6 test or suite literal lines; no other line changes.
- **The three posture answers:**
  - (a) docs/09, security and privacy: changes nothing.
  - (b) how the data plane admits a consumer (ADR-019, ADR-020): changes nothing.
  - (c) what the page may call, the app's commands and `capabilities/`: changes nothing. No src-tauri path is in the range.
- **What the range does not add.** It adds no network access, no listening socket, no change to how the data plane admits a consumer, no file under `capabilities/`, and no dependency.
- **`git diff --name-only M...H`:** the same six paths as in question 3. It holds no package.json, package-lock.json, Cargo.toml or Cargo.lock, and nothing under .github/ ("none").
- **Against the build gate.** These three answers equal the build gate's: its section 12 gives "changes nothing" three times.

## 7. CI (f-26-prchecks.raw, f-28-prchecks-masked.out; gh exit 8, which is the pending state; f-27-prview.out: head 5483ddee0e6fb124369788a2b225f4005adab67c, draft, OPEN)
```
every commit is signed off	pass	20s	https://github.com/<owner>/spatial-ide/actions/runs/49332314207/job/151804553565	
typecheck · build · vitest · cargo test	pending	0	https://github.com/<owner>/spatial-ide/actions/runs/49332314667/job/151804548903	
no profile path in the range	pass	29s	https://github.com/<owner>/spatial-ide/actions/runs/49332314494/job/151804545769	
ported-notices	pass	9s	https://github.com/<owner>/spatial-ide/actions/runs/49332314493/job/151804546915	
tauri build (NSIS, build-only, no signing) / tauri build (NSIS, build-only, no signing)	pass	3m25s	https://github.com/<owner>/spatial-ide/actions/runs/49332314667/job/151804549883	
typecheck · build · vitest · cargo test	pending	0	https://github.com/<owner>/spatial-ide/actions/runs/49332297532/job/151804494141	
cargo fmt --check (workspace and src-tauri)	pass	20s	https://github.com/<owner>/spatial-ide/actions/runs/49332297399/job/151804493725	
cfg boundary (PORTABILITY R2)	pass	12s	https://github.com/<owner>/spatial-ide/actions/runs/49332297357/job/151804496170	
ported-notices	pass	12s	https://github.com/<owner>/spatial-ide/actions/runs/49332297409/job/151804493032	
tauri build (NSIS, build-only, no signing) / tauri build (NSIS, build-only, no signing)	pass	4m21s	https://github.com/<owner>/spatial-ide/actions/runs/49332297532/job/151804495412	
test · verify:plan · queue/site drift	pass	4m18s	https://github.com/<owner>/spatial-ide/actions/runs/49332297357/job/151804495378	
```
Both "typecheck · build · vitest · cargo test" jobs are still running. Every other check passes.

## Findings
None.

Note, not a finding: CI at H is not yet complete. Under ADV-2026-12-12-25 item 5's sub-point (paraphrase), it must be green before the merge request.

## Files read
- **D:/wt-data/gad-nr-1214/ref:** SIZES.txt, ruling-25.md (whole), build-reviewer.md (whole), mainin-report.md (whole).
- **By git show or rev-parse in D:/wt/read-gad-mainin-1214:**
  - governance/forms/frontends/G-AD-PART-AD-STRINGS-PREREGISTRATION.md at M (§0.1, §2.2 to §2.6, Amendments 1 to 4);
  - frontends/shell/MANUAL-WALKTHROUGH.md at B, A, M and H;
  - KNOWN-LIMITATIONS.md at A, M and H;
  - reopenNotices.ts at B, M and H;
  - saveProject.ts, reopenNotices.test.ts, reopen.mjs and admission-remediation.mjs at H;
  - the diffs and name lists above, and blob ids of the A..H paths and of frontends/shell/e2e/README.md.
- **gh, read-only:** `pr checks 412` and `pr view 412` (head, draft, state).
- **My files,** all in D:/wt-data/gad-nr-1214/rv: f-01 to f-31, including copies of the walkthrough at B, A and M (f-16-wt-B.md, f-16-wt-A.md, f-16-wt-M.md) made for `git merge-file -p`.

## Paths needed and not given
None.

## Departures from the brief
- **gh's repository.** I gave both gh calls `--repo` set to the read worktree's origin URL, so the repository was not resolved from the shell's start folder, which is the main checkout.
- **One extra gh call:** `gh pr view 412 --json headRefOid,isDraft,state`, read-only, to confirm the PR's head.
- **`git merge-file -p` without `-C`.** My script ran it on copies in my folder, with no `-C`. Its process ran in the shell's start folder; merge-file needs no repository and wrote nothing (it printed to stdout).
- **The E4 count.** My id regex counted row "E4.5" as E4. I checked that by a grep in f-22 and report it under question 4 rather than as a doubling.
- **f-22's exit code.** It ended rc 1: the last `&&` chain of its loop was false. Its output was complete.
- I ran no test, build, npm or cargo command, and wrote nothing outside D:/wt-data/gad-nr-1214/rv.

No call was refused.
