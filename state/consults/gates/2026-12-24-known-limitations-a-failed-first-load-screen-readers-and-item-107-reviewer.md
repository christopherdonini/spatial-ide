VERDICT: PASS WITH NOTES — the three limitation texts at 800654a0d, the narrow gate; texts equal the fences 7 of 7; other lines main's yes; cross-references right 15 of 17 (2 right in part); item 113 true 29 of 29 clauses (1 incomplete), made untrue by 466 0; comment clauses signed 27 of 30; F1 closed yes; posture (a) changes nothing (b) changes nothing (c) changes nothing; findings 5, blocking 0
Reviewed: `cut/known-limitations-a-failed-first-load @ 800654a0d171292c199961480d8990756c322883`, base `214af36f96c80408f59e087b3fa559ce34ffe05f`.
REPORT PATH: state/consults/gates/2026-12-24-known-limitations-a-failed-first-load-screen-readers-and-item-107-reviewer.md

By class: Correctness 0, Evidence 0, Documentation 5. D0 to D3 are must-fix before the merge, D4 to the advisor. All wording is the advisor's, none the human's. All paths below are under D:/wt/klthree-1224.

## Check 1, the bytes: right (check1.mjs, ALL OK, rc=0)
- `KNOWN-LIMITATIONS.md` is the only file that differs (19 added, 5 removed). The ruling is the same at base and head.
- Fences: 107 is 4259 bytes, 113 is 4373, 114 is 1787, 113 with 114 is 6162, each at its stated sha256. Item 56's four are 59, 95, 76 and 412 bytes.
- Main's file plus the seven fences equals the head byte for byte (404841 bytes, sha256 89d4d70b067a99dcd40ddd0453e2e97c407de06a7c69e0839166312be3804ef5).
- No number stands twice. 113 then 114 are last, with one empty line before each. A changed byte is seen (control).

## Check 2, the references
- Right: 56 to 113; 107 to 31 (three times), 113, 54, 65, 32 and 8; 113 to 56, 77, 107 (three times) and 31.
- Right in part: 113 to 23, twice. Item 23 says that a watched change ends the session and that the strip says so. It does not name a lost watch, nor say that the file must be opened again. Item 57 says both (D3).

## Check 3, item 113 against the code
All 29 clauses hold, READ in the code; no app was run.
- One clause is incomplete: when the map's first load runs. `handleRecovered` in `App.tsx`, with no colour column to read and a recovered filter, also calls `issue(null, null, activeFilterRef.current)`. This was so before 466 (D4).
- Pull request 466 changes `App.tsx`, `AdmissionPanel.tsx`, `RecoveryOffer.tsx` and tests. It changes no kernel, engine or `src-tauri` file.
- The point on a project: `Projects::open_project` takes the lock after `release_ended`, and a held lock gives `OpenElsewhere`. True, untouched by 466.
- "changes that were not saved are lost": `list_recoverable` skips this run's own records, and `end_session` drops them. 466's early return in `handleRecovered` (`askedFor !== admittedDatasetRef.current`) only drops a late reply; it brings nothing back. True.
  - A corner older than 466: changes left by an earlier crash, offered and not yet answered, are offered again at the project's next open (item 89).
- "The next pan or zoom takes the sentence away": `handleViewportChange` clears `failedCoveringTerminals`, and `emitResidencyStatus` then replaces the sentence. True.

## Check 4, the three comments
**Item 113's comment: 14 of 17 signed.** Signed: whose wording; where ruled; the architect's paper; the reviewer's read; the read commit; the first quoted sentence the human's; the human's phrase in the second; neither changed; Cancel after an Apply or a Clear; the project opens again after the session's end; the unsaved changes kept in the kernel's record; the further sentence and its advice; "Showing all features in view" can stay; the repair replaces three points.

Not signed:
1. "a Cancel pressed before the load's request is granted leaves the "Reopen the file" sentence standing": untrue for a user. The button and Jobs show only while `isScanInFlight(scanState)`, and `handleCancelScan` returns otherwise. `syncScanLiveness` raises the scan only once `untiledStreamHandle` is set, which is after the grant. If an earlier look still runs, Cancel finds that look's handle and "Filling stopped" stands instead. Only a test's direct `relinquishFill()` reaches the case.
2. "a move too small to make a plan does not take the second quoted sentence away": untrue. No move is too small.
   - The interactive handler in `WorkingCanvas.tsx` calls `reportViewport` on every view-state tick, with no threshold, and the debounce runs the last box.
   - `onCameraChange` answers other than `planned` only when stopped, when the session ended, or when there is no frame. The second sentence needs a frame.
   - I read this against my colleague's own record too: its row 21 says only "a very small move may not", and names no threshold.
3. "no clause was seen in the running app": true of that read, too wide as written. The refusal of a project already open in the window was seen in the real app: step R4 of `e2e/reopen.mjs`, PASS in `state/consults/2026-11-29-colour-by-refill-keeps-the-view-series-at-b6f021ee-tester-report.md`.

**Item 114's comment: 10 of 10 signed.** The build at 2e3cb4a0 is on `release/v0.2`, whose item 93 tells the same fact. The human's filed answer is that Narrator did not read the status. 32 elements have the role status or alert and none has `aria-live`, counted at 096831fba and at the head. The search is recorded in the PLAN node.

**Item 56's added sentence: 3 of 3 signed.**

## Check 5, item 107
- F1 is closed. Its New words stand whole and its Old is gone. The code bears them out: `MultiLineStringBuilder::push_part` calls `read_line`, which refuses fewer than two positions.
- N1, N2, N4 and N5 are taken; N3 as pair C-2 changed it; N6 moved out by C-5; N7 not taken.
- The pointer to 113 does help. 113 says that opening again does not make the row readable and that a filter can keep it out, and 107 says which filter.

## Check 6, posture
- (a) docs/09: changes nothing. (b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing. (c) What the page may call, or `capabilities/`: changes nothing. The diff is one text file.

## Findings, as exact pairs (each Old stands exactly once, by script)
D0 to D2 stand in an HTML comment that no user sees, so I class them Documentation. If the advisor counts a comment as a claim of a limit, they are Correctness by wording; the words and the route are the same, with no re-gate.

**D0**, item 113's comment. Clause check: the read's own record says its only run was on the engine alone.
```
Old: made in the code of main at 096831fba; no clause was seen in the running app. The first quoted
New: made in the code of main at 096831fba; that read did not run the app. The first quoted
```
**D1**, item 113's comment.
```
Old: the map has loaded nothing since the open; a Cancel pressed before the load's request is granted leaves the "Reopen the file" sentence standing; once the app
New: the map has loaded nothing since the open; once the app
```
**D2**, item 113's comment.
```
Old: would be offered only after a crash; a move too small to make a plan does not take the second quoted sentence away. A further
New: would be offered only after a crash. A further
```
**D3**, item 113's text, two places. Clause check: item 57 names the lost watch and the new open.
```
Old: does the attention strip say so (item 23), and then the status bar does not.
New: does the attention strip say so (items 23 and 57), and then the status bar does not.
```
```
Old: and that the file must be opened again (item 23).
New: and that the file must be opened again (items 23 and 57).
```
**D4**, item 113's text, for the advisor. The sentence is true as far as it goes, and the case needs a Recover after a crash. Clause check: the call in check 3.
```
Old: and again after an Apply, a Clear or a change to a filter card, and in the Colour by case
New: and again after an Apply, a Clear, a change to a filter card or a Recover that brings a filter back to an open project, and in the Colour by case
```

## Scripts, in D:/wt-data/klthree-1224/r
- `check1.mjs`, 5844 bytes, sha256 98cdaa02140549e4d076648d9629268ff23113d228e7b4c8e714a2d446bcd61f
- `refs.mjs`, 865 bytes, c8bf4ec9193da19fc7fcb502bb874d7656121c04abbb97ad7cc0b6beda886f40 (prints the items)
- `f1.mjs`, 3752 bytes, 47bbfc76fc946b52d467f2eb3ec1233452e3c8afd334743f2a240f8f03b1cc39
- `pairs.mjs`, 1597 bytes, 7f88cc17d0575066b8de0b89ecb49ddec2ef2ed49c711e0f8a9f724c6b511710 (D1 to D4, ALL OK, rc=0)
- `pair6.mjs`, 598 bytes, 033bc509f9e5491a0fc368056e934e1ee0ce5da518bc8a139dae3f1b15323c97 (D0; it prints the label D3; OK, rc=0)
- `pair5.mjs`, 602 bytes, 431f6b2aaf9f7450d6e6d1a31eeabd9b0f5a9460605720d6a4eb402face443b5 (an earlier wording of D0, not proposed)

`refs.mjs`, whole:
```
import { execFileSync } from "node:child_process";
const t = execFileSync("git", ["-C", "D:/wt/klthree-1224", "show", "800654a0d:KNOWN-LIMITATIONS.md"], { maxBuffer: 1 << 28 }).toString("utf8").split("\n");
const starts = t.map((l, i) => [/^(\d+)\. /.exec(l), i]).filter((x) => x[0]).map((x) => [+x[0][1], x[1]]);
const text = (n) => { const k = starts.findIndex((s) => s[0] === n); const e = k + 1 < starts.length ? starts[k + 1][1] : t.length; return t.slice(starts[k][1], e).filter((l) => !/^\s*<!--/.test(l) && l.trim() !== "" ).join("\n"); };
for (const n of process.argv.slice(2).map(Number)) console.log(text(n).slice(0, 5200) + "\n=====");
if (process.argv.length === 2) for (const n of [56, 107, 113, 114]) console.log(n, "names", [...new Set([...text(n).matchAll(/items? (\d+)(?: and (\d+))?/g)].flatMap((m) => [m[1], m[2]]).filter(Boolean))].join(","));
```

**A check that failed.** `f1.mjs` ended `FAILED 1`, rc=1, on this line: `FAIL N3: new in item 107 false, old there false`. The script expected N3's words as first proposed; pair C-2 later changed their tail, and C-2's words stand in the file. The fault is the script's expectation. It was not edited. Its other lines were ok.

## Files read
- `KNOWN-LIMITATIONS.md`; the piece's form; rulings ADV-2026-12-24-14, -18, -32 and -33, and ADV-2026-12-17-21 item 3.
- Records: the reviewer's read of the three texts, the reviewer's read of item 107, the architect's failed-first-look paper; by search, the Narrator reading, run Z's table, the sittings' answers and tables, repair A's form and gates, the PLAN node, the e2e reports.
- Under `frontends/shell/src`: `residency/candidateArmSession.ts` and its test (parts), `residency/residencyStatus.ts`, `streaming/tileViewportStreamManager.ts` (parts), `streaming/debounce.ts`, `App.tsx` (parts), `canvas/WorkingCanvas.tsx` (parts), `filter/FilterPanel.tsx`, `admission/formatRefusal.ts`, `layout/regionParts.tsx` (part). Also `frontends/shell/e2e/reopen.mjs` (parts).
- `kernel/src/project/mod.rs`, `kernel/src/recovery.rs`, `kernel/src/session_history.rs`, `engine/src/wkb.rs` (parts).

## Departures
- **Scripts not all given whole.** The brief asks for my scripts whole. The 16,000-character limit does not hold them, so one is whole and the others are given by path, size and sha256.
- Three outputs were longer than the tool shows. Each was cut and rerun; no saved copy was opened.
- Item 93 was read with `git show` of `origin/release/v0.2`, inside the same checkout's repository.
- My context was summarised once during this gate. The results of checks 1, 2, 5 and most of 3 are carried from before it; the script outputs were not rerun after it.
- The checkout is unchanged: `git status --short` is empty. No build, test, app or hold was run.

No call was refused.

---

*Filed by the custodian as it arrived, (11373 bytes, sha256 dac1d5d9c98bcc97937250702cd52ee6704f8c5e23bbc8a7c5dd60d758037a8f). The custodian's script finds each of its six old texts once, all in item 113. The words are the advisor's, so nothing is changed before the advisor has ruled.*
