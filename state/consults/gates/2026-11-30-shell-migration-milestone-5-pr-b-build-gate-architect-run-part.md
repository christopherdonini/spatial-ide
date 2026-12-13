*Filed by the custodian: the hand-back of the architect's build gate of milestone 5's PR B, its run part (ADV-2026-11-27-42 item 6; the form's Amendment 19 item 5 and Amendment 45 item 2), at c903e6b359c9877d22825530daf95a15ab8babc3, the merge commit that took PR A's head 260d81f1 in, read in D:/wt/m5b and at main e2c19ef36bca874fa765238daf222d6ad0c0cc67 in the read checkout D:/wt/read-1130g. Its read part is filed at `state/consults/gates/2026-11-28-shell-migration-milestone-5-pr-b-build-gate-architect.md`. The architect (claude-opus-5-5) was dispatched as logged at 2026-11-30T22:08:41Z and its hand-back was received before 2026-11-30T22:23:18Z (date -u, the hold note). By the facts script, its records run from 2026-11-30T22:08:34Z to 2026-11-30T22:15:31Z, 112 on claude-opus-5-5; its calls: Grep 66, Read 68, Glob 10, SubagentHandback 1; none of its calls names the main checkout. Its hand-back is below as received, with the harness indent removed; nothing is masked by the custodian. 12786 bytes, sha256 3e86659144616c7a2498f3a8c88404f9e1f5591b17aec3bb8b1249cd15aec475. Its words are the architect's.*

---

RUN PART: PR B at c903e6b3 (architect): PASS WITH NOTES; read-part findings settled; §9 stands; items 81-83 met; series bears out; posture (a) changes nothing (b) changes nothing (c) changes nothing; findings 1 — cut/shell-migration-milestone-5-pr-b @ c903e6b359c9877d22825530daf95a15ab8babc3

How I read it: I read the code in D:/wt/m5b at c903e6b3 and the records in D:/wt/read-1130g at main e2c19ef3. The locators and logs are in D:/wt-data/m5b. I have no shell, so I ran nothing and wrote nothing. The locator hashes are not recomputed (I cannot hash). I checked the contents instead:
- The numstat locator's 19 rows add up to 1,108, the same total the merge worker's step 6 gives.
- In the two diff locators, every product, test and KNOWN-LIMITATIONS blob has the same `index` line before and after the merge. Only the walkthrough and the e2e README blobs differ, and PR B's own `+` lines in both are identical.
- No file I read showed a mutation (App.tsx:2690, JobsTab.tsx:20, App.tsx:1316, contributions.ts:43-47, conditions.ts:220-227).

Verdicts under §22: Correctness none, Evidence none, Documentation 1 (must-fix before the merge).

## 1. The read part's findings at the head

Each pair from my read part is at the head:
- **E-1:** App.jobs.test.tsx:245.
- **E-2.1:** e2e/jobs.mjs:122.
- **E-2.2:** jobs.mjs:146. The removed Void line is gone.
- **E-2.3:** jobs.mjs:149.
- **The exit-comment pair** is jobs.mjs:16. The **README pair** is e2e/README.md:945, inside the Jobs spec that begins at :937. Both carry my clauses with the reviewer's E-1 (4195e92c) built on top. I accept that the reviewer's E-1 supersedes my words: it closes the class my E-2 named (exit 2 masking a FAIL, jobs.mjs:185).
- **D-2:** KNOWN-LIMITATIONS.md:577, with the reviewer's D-2 beside it.
- **D-3:** MANUAL-WALKTHROUGH.md:2088 (AF5).
- **D-4:** :2089 (AF6).
- **D-5a:** :2075.
- **D-5b:** :2077.
- **D-6a and D-6b:** jobs.ts:12-13. **D-6c:** jobs.test.ts:8.
- **D-7:** conditions.ts:89.

**D-1** stays for the closing amendment, as Amendment 20 item 3 gives it and beside Amendment 23 item 3. It is widened in finding N-1 below.

**What changed since the read part:**
- J-E1 and J-E2 are now run and green at c903e6b3 (hs-20-jobs.log:3-12; hs-20-rc.txt rc=0). This discharges the seams my read part left to "the second part".
- Nothing since changes any other answer. 4195e92c touches only e2e test code and words. 2aa41daf touches item 83's text and comment only. The merge brings only PR A's five files.
- The entry-32 passage that the code marks verbatim (App.tsx:2287-2288, moved whole) stays named as not this piece's (Amendment 20 item 5). I again found no matching span under governance/ at e2c19ef3.

## 2. §9's architect line at c903e6b3

Every answer from my read part stands. They rest on product blobs that are byte-identical across the merge.

**§8:**
- Items 1 and 2: the numstat has 19 files, all in PR B's Scope. There is no lockfile, src-tauri, capabilities, protocol, kernel, engine, residency, streaming or skp path.
- Item 3: conditions.ts:220-227.
- Item 4: `raise` and `replaceBatch` are unchanged (conditions.ts:138-203).
- Item 5: C-E2's line on `.canvas-session-ended` once and each `.save-notice` once (hs-13).
- Item 6: JobsTab.tsx:20 and :37.
- Item 7: App.tsx:2409, :2690 and :1306.
- Item 8: jobs.ts:46-68. At J-E2 the rows show no digit (hs-20:7-8).
- Item 9: unchanged.
- Items 10 and 11: as ruled.
- Item 12: J-A1 and J-A2 are from the real App and the real `ExportRunReport` (PublishPanel.tsx:38-39, 404-405, 518-519).
- Item 13: App 155 is carried as class 8 by Amendments 15 item 8, 19 item 3, 20 item 3 and 43 item 3. §7 is unedited. No record calls a verify-mutation run an observation. The OBSERVED lines name full commit ids.
- Items 14 and 15: unchanged.

**The plan's §2 rules:**
- Rule 1: the move of handleCancelScan (App.tsx:2272-2341) is byte for byte.
- Rules 3, 4, 5, 7, 10 and 11: unchanged. The package.json diff is one script line.

**The plan's §9 against C-U2 to C-U5 and C-R1, with the urgency-3 order:** `ordered` (conditions.ts:220-227) changes only the order within urgency 3. C-E1 and C-E2 are each 12/12 at the head (hs-13 and hs-14 line 20).

**ADR-006:** `exportJobs` is App view state (App.tsx:1289). The Jobs Cancel only calls the run's existing `publishCancel`. The export stays class 3.

**ADR-010 rule 1:** no message is added.

**ADR-018 and ADR-021:** a true answer stays at Cancelling (jobs.ts:67). FilterPanel's Cancel stays (FilterPanel.tsx:121).

**The seams of §2.5:**
- Seam 4 is proven from the real App by J-A1 and in the real app by J-E1 (hs-20:3-6). The session log shows the relinquish took the real path (hs-20-session…log:22).
- Seam 5 is proven by J-A2 and by J-E2 (hs-20:7-9).

**Discharge claims:**
- Amendment 45 item 1's "27 green, both instruments exit 0, none failed or VOID" resolves: the 29 files hs-09-rc.txt to hs-37-rc.txt all read rc=0, and no hs-*.log holds a FAIL or VOID line.
- I found no verbatim quote of the human's words in PR B's lines.

## 3. KNOWN-LIMITATIONS items 81 to 83 at the head

**Item 81, both clauses: met.**
- `jobsFrom` (jobs.ts:41-44) lists the scan only while `isScanInFlight` (App.tsx:2690), plus `exportJobs`.
- `exportJobs` is written at App.tsx:1306 and cleared at :1316.
- No job is made at an open, save or reopen.

**Item 82: met.**
- `ExportRow` holds its own state (JobsTab.tsx:14-25).
- PublishPanel's `cancelRequested` is set only by `requestPrepareCancel` (PublishPanel.tsx:223-238, 725-727).
- `answerOpenAsk` calls `run.cancel()` directly (App.tsx:1350).

**Item 83: every clause met, read with ADV-2026-11-28-06 and ADV-2026-11-28-07.**
- The ended session, then the oldest refusal, then a notice: urgency first, and urgency 2 by `seq` (conditions.ts:226).
- The three kinds, the kind raised last first, and each kind in its raise order: conditions.ts:221-226. `replaceBatch` mints new seqs (conditions.ts:187-203).
- After a save, the save's first line: ordinal order through `seq`. C-E2 at the head shows exactly this, with the top a `.save-notice` reading SAVED and one more (the series report's suite 5 lines).
- A refusal or notice raised while the places are full: conditions.ts:155 (the clause of ADV-2026-11-28-07 item 3).
- The button counts the listed others: App.tsx:939-940, 2346 and 2688, over the same `visibleConditions`.
- While urgency 1 or 2 stands, a save's lines show only in Problems, and an equal-length save changes nothing in the strip: urgency sort plus `replaceBatch`.
- No clause goes to the advisor.

## 4. The series

**J-E1, against the J-E1 row and the §3 row as Amendment 2 amends them, and Amendment 15 item 7, step by step:**
1. The candidate arm is read back (jobs.mjs:155-156; no VOID).
2. The filter Apply starts the scan.
3. The row stands with S-8, and the filter's Cancel stands (hs-20:3). S-8 shows alone, as Amendment 15 item 6 predicted for the shipped arm.
4. Cancel from Jobs: the row and the filter's Cancel are gone (hs-20:4).
5. The status is the owner's relinquished statement (hs-20:5).
6. `.scan-incomplete` stays absent for 3000 ms (hs-20:6).

H6 is untested, as declared (it is neither confirmed nor refuted).

**J-E2 and H4, step by step:**
1. The prepare is started through the destination hook and not awaited (jobs.mjs:137).
2. The row stands with S-9 (hs-20:7).
3. Cancel gives S-11, with Cancel enabled again (hs-20:8).
4. The row leaves at the prepare's end, and S-7 reads (hs-20:9).

H4 is borne out by its preregistered discriminator, S-11. Limit: the run cannot tell `false` from a rejection, because `requestExportCancel` (jobs.ts:61-67) treats both alike. The Console's `binding_publish_cancel` row (client.ts:97-107) would separate them, and it was not read. That `false` is the answer rests on reading PublishPanel.tsx:449-453. See N-1.

**The urgency-3 order:**
- Amendment 15 item 4 declares no e2e read for PR B. Amendments 16 item 3 and 17 items 4 to 6 place the order's proof in C-U2b and C-A8 alone.
- No suite raises two notice kinds in one open:
  - C-E2 raises only save-notice, so SAVED then WITHHELD is the same under either order. That matches its lines at the head, and AF3a's clauses (ADV-2026-11-30-18 item 4) read the same.
  - C-E1 raises none.
  - project.mjs:274 and :383 and reopen.mjs:297 and :391 read notices across the whole DOM, not by position.
- So the order shows where it was predicted, in the unit tests, and nowhere else. All 26 suites of PR A's series are green at the head (H1; no I3).

**The warm-start label (ADV-2026-11-30-20):** it changes no run.
- No suite ran in the warm start (hs-08-warm.log).
- Suite 1's first launch is the uncounted warm-up. Its counted run is hs-09, with rc=0.

**Suite 16 under PAUSE:** it changes nothing for PR B.
- The pre-check at launch shows no shell exe and no listener (hs-24-pre.txt:4-5).
- The suite ran on its own store and its fixture hash is unchanged (hs-24-project.log:5 and :21).
- Any effect on the other node's run is that node's evidence, not this one's.

**Fixtures:** jobs.mjs does not hash its fixtures per run. §3's before-and-after check for J-E1 and J-E2 rests on the series' whole-folder comparison, hs-01 against step 9, which was identical. That is sufficient because the suite only reads its fixtures.

## 5. Scope and §7

§7 is counted at the head by the numstat locator with `<base>` 260d81f1. The merge base equals that base, so the two-dot and three-dot counts agree. All 19 files are in PR B's Scope (§2.6; Amendment 15 item 5; Amendment 16 item 3).

| Group | Lines | Ceiling |
|---|---|---|
| B-P: App.tsx | 155 | 150 (over: class 8, as predicted) |
| B-P: jobs 68, JobsTab 47, contributions 2, surfaceRegistry 2, styles 23, package.json 1 | each within | each within |
| B-T | 550 | 890 |
| B-E | 192 | 480 |
| Amendment 15 item 5's files | 7 | 0 (class 8, as predicted) |
| Amendment 16 item 3's files | 61 | not class 8 (Amendment 17 D-2) |
| **Whole** | **1,108** | 1,942 predicted, at most 1,950 |

- Records: KNOWN-LIMITATIONS 11 of 50, the walkthrough 12 of 120, the e2e README 12 of 40.
- Nothing else passes a ceiling.
- The design did not grow beyond §2.4 and Amendment 16 item 3. The only change since the read part is e2e test code (jobs.mjs:185).

## 6. The posture (ADV-2026-11-29-06)

- **(a) docs/09: changes nothing.**
  - No grant, network or approval path is touched (numstat).
  - The Jobs export Cancel reaches only the existing `publishCancel`, through `report.cancel` (PublishPanel.tsx:404-405 and 518-519). That call records its `binding_publish_cancel` row as the panel's does (client.ts:97). The scan Cancel is the moved function.
  - The class-3 export keeps its approval path.
- **(b) ADR-019 and ADR-020: changes nothing.** No admission or data-plane file is in the numstat. The diff's one `ws://` line is a test mock in App.jobs.test.tsx (diff locator line 415).
- **(c) What the page may call: changes nothing.**
  - No `+` line in the diff holds `invoke(`, `@tauri-apps` or `tauri::command`, and no capabilities file is in it.
  - The page calls only the existing `binding_publish_cancel` and the existing SKP cancel paths: `relinquishFill` and `cancelStream` (App.tsx:2331 and 2340).

## 7. Verdict: PASS WITH NOTES

**N-1 (Documentation; it does not change code; must be in the closing amendment before the merge; not ruled text).** D-1 of Amendment 20 item 3, with Amendment 23 item 3 beside it, goes into the closing amendment by reference and hash only. It adds:
- (i) The count at the final head by §7's command with `<base>` 260d81f1: 1,108 (Amendment 44 item 2).
- (ii) J-E1 and J-E2 discharged at c903e6b3 by the series report's suite 12.
- (iii) Each e2e row's own mutation, recorded as observed or unobserved as the reviewer's run part finds it, and never called observed unless it was applied and run. These are J-E1's and J-E2's mutations, and J-E2 and J-E1 as members of the J-U2 and J-A1 sets.
- (iv) H4 stated as borne out by S-11, with the `false` answer resting on reading, not on the run.

No other finding. No decision is missing, so there is no ADR skeleton.

Files:
- D:/wt/m5b/frontends/shell/e2e/jobs.mjs
- D:/wt/m5b/frontends/shell/src/jobs/jobs.ts
- D:/wt/m5b/frontends/shell/src/jobs/JobsTab.tsx
- D:/wt/m5b/frontends/shell/src/App.tsx
- D:/wt/m5b/frontends/shell/src/conditions/conditions.ts
- D:/wt/m5b/KNOWN-LIMITATIONS.md
- D:/wt/m5b/frontends/shell/MANUAL-WALKTHROUGH.md
- D:/wt/m5b/frontends/shell/e2e/README.md
- D:/wt-data/m5b/rp-1130/locator-numstat-260d81f1-c903e6b3.txt
- D:/wt-data/m5b/hs-1130/hs-20-jobs.log
- D:/wt-data/m5b/hs-1130/hs-20-session-session-1796061838.log
- D:/wt-data/m5b/hs-1130/hs-24-pre.txt
- D:/wt/read-1130g/governance/forms/frontends/SHELL-MIGRATION-MILESTONE-5-PREREGISTRATION.md
