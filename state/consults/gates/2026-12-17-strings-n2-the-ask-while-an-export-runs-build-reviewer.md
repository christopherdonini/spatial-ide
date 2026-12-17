VERDICT: PASS WITH NOTES — cut/strings-n2-the-ask-while-an-export-runs @ dc0116f0ee7751a64903cac8e7d913253afe8828; files 4 of 4; lines 16 of 40; bytes equal; item and comment equal; placement as ruled; numbers ascend; clauses of 88 35 of 36 hold; N2 at HEAD holds; M-N2 as recorded; rules kept; posture (a) changes nothing (b) changes nothing (c) changes nothing (d) changes

Nothing blocks. There is one Documentation finding (D-1 below): the bold first sentence of item 88 says the ask's first sentence and last clause "are then untrue" without the condition the body gives, that no export of the second dataset is running. The words are the advisor's and are ruled byte for byte, so the advisor rules the fix. Exact words are under Findings.

BASE = 831cac7aad31b6f204500a2d0427af76a3e23f78. G = 3dc446a6cda8a38d1b6fafe7c923bc6a36bff1a1. My folder is D:/wt-data/n2main-1217/r.

## Check 1. Files and ceiling

Command: `git -C D:/wt/n2main diff --numstat BASE...HEAD > r-01-numstat.txt` (rc=0)
```
4	0	KNOWN-LIMITATIONS.md
1	1	frontends/shell/MANUAL-WALKTHROUGH.md
2	0	frontends/shell/src/App.selection.test.tsx
5	3	frontends/shell/src/feature/OpenDuringExportAsk.tsx
```
Commands: `git log --format=%H BASE..HEAD` (rc=0) and `git merge-base BASE HEAD` (rc=0)
```
dc0116f0ee7751a64903cac8e7d913253afe8828
```
```
831cac7aad31b6f204500a2d0427af76a3e23f78
```
Command: `git log -1 --format='%H %P%n%s' HEAD` (rc=0)
```
dc0116f0ee7751a64903cac8e7d913253afe8828 831cac7aad31b6f204500a2d0427af76a3e23f78
fix: N2, the ask while an export runs, takes back the human's words on main, with its rare case as KNOWN-LIMITATIONS item 88 (ADV-2026-12-16-05)
```
Result: the form's four files and no others. 16 changed lines against a ceiling of 40. 0 deletions in KNOWN-LIMITATIONS.md. One commit, whose parent is BASE. BASE is the form's own commit (r-05 output below), so "at or after this form's commit" holds. I saved the whole diff to r-01-diff.txt (rc=0, 67 lines) and read all of it.

## Check 2. The bytes (r-02-bytes.mjs, rc=0)

```js
// r-02: read-only byte checks for the N2 gate. Usage: node r-02-bytes.mjs
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
const R = 'D:/wt/n2main';
const H = 'dc0116f0ee7751a64903cac8e7d913253afe8828';
const B = '831cac7aad31b6f204500a2d0427af76a3e23f78';
const G = '3dc446a6cda8a38d1b6fafe7c923bc6a36bff1a1';
const show = (c, p) => execFileSync('git', ['-C', R, 'show', c + ':' + p], { maxBuffer: 1 << 28 });
const blob = (c, p) => execFileSync('git', ['-C', R, 'rev-parse', c + ':' + p], { encoding: 'utf8' }).trim();
const sha = (b) => crypto.createHash('sha256').update(b).digest('hex');
const count = (hay, needle) => { let n = 0, i = -1; while ((i = hay.indexOf(needle, i + 1)) >= 0) n++; return n; };
console.log('G resolves to ' + execFileSync('git', ['-C', R, 'rev-parse', '3dc446a6'], { encoding: 'utf8' }).trim());
// A. blobs
for (const p of ['frontends/shell/src/feature/OpenDuringExportAsk.tsx', 'frontends/shell/src/App.selection.test.tsx']) {
  const h = blob(H, p), g = blob(G, p);
  console.log('A ' + p + ': HEAD ' + h + ' 3dc446a6 ' + g + ' -> ' + (h === g ? 'EQUAL' : 'DIFFER'));
}
// B. W11
const W = 'frontends/shell/MANUAL-WALKTHROUGH.md';
const wh = show(H, W).toString('utf8').split('\n');
const wb = show(B, W).toString('utf8').split('\n');
const wg = show(G, W).toString('utf8').split('\n');
const rowsOf = (t) => t.map((l, i) => [l, i]).filter(([l]) => l.startsWith('| W11 |'));
const rh = rowsOf(wh), rb = rowsOf(wb), rg = rowsOf(wg);
console.log('B W11 rows: HEAD ' + rh.length + ' BASE ' + rb.length + ' 3dc446a6 ' + rg.length);
console.log('B W11 at HEAD equals 3dc446a6 row: ' + (rh.length === 1 && rg.length === 1 && rh[0][0] === rg[0][0]) + '; row sha256 HEAD ' + sha(rh[0][0]) + ' 3dc446a6 ' + sha(rg[0][0]));
let other = wh.length === wb.length && rh[0][1] === rb[0][1];
if (other) for (let i = 0; i < wh.length; i++) if (i !== rh[0][1] && wh[i] !== wb[i]) { other = false; console.log('B differs at line index ' + i); }
console.log('B walkthrough lines HEAD ' + wh.length + ' BASE ' + wb.length + '; every other line equal to BASE: ' + other);
// C. item and comment, as section 6 of the consult's first script takes them, from HEAD
const A = 'state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-05-n2-a-new-item-at-the-end-of-mains-list-in-lead-datas-words-five-line-form-the-reviewer-alone.md';
const a = show(H, A).toString('utf8').split('\n');
const f0 = a.indexOf('```'), f1 = a.indexOf('```', f0 + 1);
const item = a.slice(f0 + 1, f1).join('\n');
console.log('C item bytes ' + Buffer.byteLength(item) + ' sha256 ' + sha(item) + ' lines ' + (f1 - f0 - 1));
const D = 'state/drafts/2026-12-16-known-limitations-n2-rare-case-on-main-lead-data-draft.md';
const d = show(H, D).toString('utf8').split('\n');
const ci = d.findIndex((l) => l.startsWith('Proposed source comment, in the file'));
if (ci < 0 || d[ci + 1] !== '```') throw new Error('comment fence');
const ce = d.indexOf('```', ci + 2);
const raw = d.slice(ci + 2, ce).join('\n');
console.log('C placeholder count ' + count(raw, '<the advisor\'s ruling>'));
const comment = raw.replace('<the advisor\'s ruling>', 'ADV-2026-12-16-05 item 1');
console.log('C comment bytes ' + Buffer.byteLength(comment) + ' sha256 ' + sha(comment) + ' lines ' + (ce - ci - 2));
// Is the comment fence the draft's LAST fence?
const fences = d.map((l, i) => [l, i]).filter(([l]) => l.startsWith('```')).map(([, i]) => i);
console.log('C draft fence lines (0-based) ' + fences.join(',') + '; comment fence open ' + (ci + 1) + ' close ' + ce + '; is last fence: ' + (fences[fences.length - 1] === ce));
console.log('C item sha equals consult: ' + (sha(item) === 'b852ecf4e81a8e292f36e3835358a40f88a18028757b54f036199fdb4a30eec3') + '; comment sha equals consult: ' + (sha(comment) === 'eb50bc4fa8d9ee938a363132cae6f051ba5b6701800b29ade8bdf6356072cdf7'));
const KL = 'KNOWN-LIMITATIONS.md';
const kh = show(H, KL).toString('utf8');
const kb = show(B, KL).toString('utf8');
console.log('C item in KL at HEAD: ' + count(kh, item) + ' time(s); comment: ' + count(kh, comment) + ' time(s); item+newline+comment+newline+newline: ' + count(kh, item + '\n' + comment + '\n\n'));
console.log('C item in KL at BASE: ' + count(kb, item) + '; comment at BASE: ' + count(kb, comment));
// D. removing the inserted lines gives BASE
const blk = item + '\n' + comment + '\n\n';
const at = kh.indexOf(blk);
const removed = kh.slice(0, at) + kh.slice(at + blk.length);
console.log('D KL at HEAD minus item, comment and one empty line equals BASE: ' + (removed === kb) + '; HEAD bytes ' + Buffer.byteLength(kh) + ' BASE bytes ' + Buffer.byteLength(kb) + ' block bytes ' + Buffer.byteLength(blk));
// E. placement
const kl = kh.split('\n');
const nums = [];
kl.forEach((l, i) => { const x = l.match(/^(\d+)\. \*\*/); if (x) nums.push([+x[1], i]); });
const i87 = nums.find((x) => x[0] === 87)[1], i88 = nums.find((x) => x[0] === 88)[1], i90 = nums.find((x) => x[0] === 90)[1];
console.log('E line numbers (1-based): 87 at ' + (i87 + 1) + ', 88 at ' + (i88 + 1) + ', 90 at ' + (i90 + 1));
for (let i = i87; i <= i90; i++) console.log('E ' + (i + 1) + ': ' + JSON.stringify(kl[i].slice(0, 70)) + (kl[i].length > 70 ? ' ...(' + kl[i].length + ' chars)' : ''));
// F. ascend: the list that holds 88
// find the list's start: walk back from 88 to the first numbered line after the last heading
let hi = i88; while (hi >= 0 && !kl[hi].startsWith('#')) hi--;
console.log('F heading above 88 at line ' + (hi + 1) + ': ' + JSON.stringify(kl[hi]));
let nextH = i88; while (nextH < kl.length && !kl[nextH].startsWith('#')) nextH++;
const list = nums.filter(([, i]) => i > hi && i < nextH).map((x) => x[0]);
let asc = true; for (let i = 1; i < list.length; i++) if (list[i] <= list[i - 1]) asc = false;
console.log('F list from line ' + (hi + 2) + ' to ' + nextH + ': ' + list.length + ' items, first ' + list[0] + ' last ' + list[list.length - 1] + '; ascend: ' + asc);
console.log('F numbers: ' + list.join(','));
const listB = nums.filter(([n, i]) => true).map((x) => x[0]);
let ascAll = true; for (let i = 1; i < listB.length; i++) if (listB[i] <= listB[i - 1]) ascAll = false;
console.log('F whole file ascends: ' + ascAll + '; headings in file: ' + kl.filter((l) => l.startsWith('#')).length);
```
Output (r-02-out.txt; node rc=0, cat rc=0):
```
G resolves to 3dc446a6cda8a38d1b6fafe7c923bc6a36bff1a1
A frontends/shell/src/feature/OpenDuringExportAsk.tsx: HEAD d102c108c8754caa1977777057b24e5cf8cfc467 3dc446a6 d102c108c8754caa1977777057b24e5cf8cfc467 -> EQUAL
A frontends/shell/src/App.selection.test.tsx: HEAD 3e0eee578dfba1289f5e453f710024b586c29396 3dc446a6 3e0eee578dfba1289f5e453f710024b586c29396 -> EQUAL
B W11 rows: HEAD 1 BASE 1 3dc446a6 1
B W11 at HEAD equals 3dc446a6 row: true; row sha256 HEAD 4523ad452e8280421fcfabfbf8e1351aac7877b59b9ff8bb8767d2709218feec 3dc446a6 4523ad452e8280421fcfabfbf8e1351aac7877b59b9ff8bb8767d2709218feec
B walkthrough lines HEAD 2344 BASE 2344; every other line equal to BASE: true
C item bytes 1302 sha256 b852ecf4e81a8e292f36e3835358a40f88a18028757b54f036199fdb4a30eec3 lines 2
C placeholder count 1
C comment bytes 2619 sha256 eb50bc4fa8d9ee938a363132cae6f051ba5b6701800b29ade8bdf6356072cdf7 lines 1
C draft fence lines (0-based) 13,15,61,64,68,70; comment fence open 68 close 70; is last fence: true
C item sha equals consult: true; comment sha equals consult: true
C item in KL at HEAD: 1 time(s); comment: 1 time(s); item+newline+comment+newline+newline: 1
C item in KL at BASE: 0; comment at BASE: 0
D KL at HEAD minus item, comment and one empty line equals BASE: true; HEAD bytes 340469 BASE bytes 336545 block bytes 3924
E line numbers (1-based): 87 at 621, 88 at 625, 90 at 629
E 621: "87. **A Save picker left open across a reload of the page exports noth" ...(128 chars)
E 622: "    An export opens a Save picker. If the app's page is reloaded while" ...(525 chars)
E 623: "    <!-- The advisor's wording under the human's delegation of 2026-11" ...(1669 chars)
E 624: ""
E 625: "88. **An open asked for before an export cancelled by the previous ope" ...(180 chars)
E 626: "    You open a second dataset while an export of the first is running," ...(1121 chars)
E 627: "    <!-- The advisor's wording under the human's delegation of 2026-11" ...(2619 chars)
E 628: ""
E 629: "90. **A feature whose stored bounding box is missing, damaged or does " ...(172 chars)
F heading above 88 at line 243: "## On main since v0.1.0 — not in any release yet"
F list from line 244 to 633: 64 items, first 17 last 90; ascend: true
F numbers: 17,18,19,20,21,22,23,24,25,26,27,28,30,31,32,33,34,35,36,37,38,39,40,41,45,46,47,51,52,53,54,55,56,57,58,59,60,61,62,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,86,87,88,90
F whole file ascends: false; headings in file: 2
```
Results:
- Both blobs equal G's.
- W11 equals G's row, and every other walkthrough line equals BASE's.
- The item (2 lines) and the comment (1 line) each stand once. Their bytes and sha256 equal the consult's output and the ruling's item 1.
- KL at HEAD, less the block, equals BASE.
- The placement is as ruled.
- The list that holds 88 (the "On main since v0.1.0" list) ascends from its start. The whole file does not ascend, because it holds two lists (the v0.1.0 list starts again at 1). That is expected and is not this piece's doing.

## Check 3. Item 88 and its comment against the code at HEAD

Code I read (copied to r-03-*):
- App.tsx: `ExportRun`, `exportRunsRef`, `handleExportRunning`, `confirmOpen`, `answerOpenAsk`, `handleAdmitted` with its `setAdmitted` dispatch of `resource.admitted`, the close effect over `selectClosable(workspace)`, the `[admitted]` effect's view consumer, and the mounts of AdmissionPanel, RecoveryOffer, OpenDuringExportAsk and JobsTab.
- workspaceState.ts: `admit`, `workspaceReducer`, `selectClosable`.
- AdmissionPanel.tsx: `runAdmitPath`, `admitPath`, `requestPick`.
- PublishPanel.tsx: `ExportRunReport`, `cancelControlVisible`, `settleExportOutcome`, `runExport`.
- jobs.ts: `jobsFrom`.
- publish.rs: `run_export`, `prepare_cancel_key`, `RunningPublishes`, `run_exclusive`.
- commands.rs: `binding_publish_export`.

A product grep (r-03-consumers.txt) shows `consumer.acquired` is dispatched only in `handleExportRunning` (key `export-<n>`) and in the `[admitted]` effect (the view id). So a dataset's consumers are its view and its export runs, and nothing else.

r-03-spans.mjs (rc=0):
```js
// r-03-spans: N2 at HEAD, the ask's <p> joined across its source lines, and the two spans item 88 quotes.
import { execFileSync } from 'node:child_process';
const R = 'D:/wt/n2main';
const H = 'dc0116f0ee7751a64903cac8e7d913253afe8828';
const show = (c, p) => execFileSync('git', ['-C', R, 'show', c + ':' + p], { maxBuffer: 1 << 28 }).toString('utf8');
const count = (hay, needle) => { let n = 0, i = -1; while ((i = hay.indexOf(needle, i + 1)) >= 0) n++; return n; };
const ask = show(H, 'frontends/shell/src/feature/OpenDuringExportAsk.tsx');
const m = ask.match(/<p className="open-during-export-text">\n([\s\S]*?)\n\s*<\/p>/);
const N2 = m[1].split('\n').map((l) => l.trim()).join(' ');
console.log('N2 at HEAD: ' + N2);
const kl = show(H, 'KNOWN-LIMITATIONS.md').split('\n');
const i = kl.findIndex((l) => l.startsWith('88. **'));
const body = kl[i + 1];
const quotes = [...body.matchAll(/"([^"]+)"/g)].map((x) => x[1]);
for (const q of quotes) console.log('item 88 quotes [' + q + ']: in N2 ' + count(N2, q) + ' time(s)');
const sentences = N2.split(/(?<=\.) /);
console.log('N2 first sentence equals quote 1: ' + (sentences[0] === quotes[0]) + '; N2 ends with quote 2 + ".": ' + N2.endsWith(quotes[1] + '.'));
const test = show(H, 'frontends/shell/src/App.selection.test.tsx');
console.log('N2 as a whole string in the test at HEAD: ' + count(test, '"' + N2 + '"'));
```
```
N2 at HEAD: An export of the open dataset was running when this open was asked for. Keep exporting, and the new dataset is not opened. Cancel the export and go on, and an export still running is asked to stop and the new dataset is opened if its open is admitted; the dataset it replaces is closed once the export has ended.
item 88 quotes [An export of the open dataset was running when this open was asked for.]: in N2 1 time(s)
item 88 quotes [the dataset it replaces is closed once the export has ended]: in N2 1 time(s)
N2 first sentence equals quote 1: true; N2 ends with quote 2 + ".": true
N2 as a whole string in the test at HEAD: 1
```

**Item 88.** In what follows, A is the first dataset, B the second and C the third.
- I1. "An open asked for before an export cancelled by the previous open has ended asks about that export again": **holds**. `handleExportRunning` deletes a run from `exportRunsRef` only in `report.ended.then`. `confirmOpen` asks whenever `exportRunsRef.current.size !== 0`.
- I2. "and the question's first sentence and last clause are then untrue": **does not hold as worded**. It holds only under I7's condition. With an export of B also running (I8), `confirmOpen` still asks, and both clauses are then true (see K16). Finding D-1.
- I3. Second dataset opened after Cancel the export and go on: **holds**. `runAdmitPath` awaits `confirmOpen`, and `answerOpenAsk(true)` calls `ask.answer(true)`. Then `handleAdmitted` runs, and `setAdmitted` dispatches `resource.admitted`.
- I4. "The export has been asked to stop": **holds**. `answerOpenAsk(true)` calls `run.cancel()`, which is `publishCancel(prepareCancelKey(datasetHandle))` from `runExport`.
- I5. "the app treats it as running until it has ended": **holds**, by the same `ended.then` as I1.
- I6. "it stays listed in Jobs until then": **holds**. `setExportJobs` filters the run out only in `ended.then`, and `jobsFrom` lists every `exportJobs` entry.
- I7. A third open in that time, with no export of B running, brings the same question: **holds**. `confirmOpen` checks only the size of `exportRunsRef`. AdmissionPanel's `requestPick` is gated only by `isOpenInFlight(state)`, and RecoveryOffer reaches the same `confirmOpen`.
- I8. The condition can be reached either way, so an export of B can run beside A's: **holds**. `binding_publish_export` passes `prepare_cancel_key(&dataset_handle)`, and `run_exclusive` refuses only when that same key is registered.
- I9. Quote 1 is byte-equal to N2's first sentence: **holds** (r-03-spans).
- I10. The first sentence is untrue because the export is A's and B is on the map: **holds**. `handleExportRunning` binds `resource = admittedDatasetRef.current` (A) when the run is reported. `handleAdmitted` then writes B to `admittedDatasetRef`, and `admit` moves the view to B. `ExportRun` carries no dataset, so `confirmOpen` cannot compare.
- I11. On Cancel the export and go on with C opened, B is closed as soon as C has opened: **holds**. `admit` filters the view id out of B's consumers, and B has no export consumer under I7's condition. The close effect over `workspace.resources` then runs `selectClosable`, `closeDataset(B)` and `resource.closed` on the commit that admits C.
- I12. "and not once the export has ended, as the question's last clause ... says": **holds**. Quote 2 is byte-equal to N2's last clause (r-03-spans).
- I13. On Keep exporting, C is not opened: **holds**. `answerOpenAsk(false)` leads to `ask.answer(false)`, and `runAdmitPath` returns null before any `setState`.
- I14. "the second stays on the map": **holds**. Nothing is dispatched.
- I15. "the earlier request to stop the export is not taken back": **holds**. `answerOpenAsk(false)` calls nothing, `cancelChosen` stays true, and no un-cancel path exists in src.
- I16. Whichever is chosen, A is closed when its export has ended: **holds**. `ended.then` dispatches `consumer.released` for A. A's view consumer has been gone since B's admission, so `selectClosable` then returns A.
- I17. "This is read from the code.": **holds**. No run or test is claimed.

The two clauses of N2 that the item says become untrue are its first sentence and its last clause. They are the right two. In the case, "Keep exporting, and the new dataset is not opened" stays true (I13). "an export still running is asked to stop" stays true: A's run is in the union in `answerOpenAsk` and its `cancel()` is called again. "the new dataset is opened if its open is admitted" stays true.

The case is reachable as told, given an export that takes time to end after the cancel (K17). The ruling keeps any word on how often it happens out of scope.

**The comment.**
- K1. The advisor's wording, ruled in ADV-2026-12-16-05 item 1 on lead-data's draft: **holds** (the ruling file, item 1).
- K2. The cited directive, approved draft and form exist at HEAD: **holds** (`git cat-file -e`; r-08-paths.txt). "Placed by ADV-2026-12-15-10 item 6" agrees with the ruling's item 7.
- K3. "The edge is D-1 ..., read by both build gates": **holds**. The architect's gate has section 2 "N2's edge, D-1" and finding 2 "D-1 understates the edge". The reviewer's gate has section 3 "N2's edge, D-1: cannot say".
- K4. "The bold first sentence and the line break after it are this file's form for an item": **holds**. Items 87 and 90 have the same form.
- K5. The question is `OpenDuringExportAsk`: **holds**. It is mounted where `asking` is set.
- K6. `confirmOpen` asks whenever `exportRunsRef` holds a run and never compares datasets: **holds**.
- K7. `handleExportRunning` binds each run to `admittedDatasetRef.current` when the run is reported: **holds**.
- K8. It removes the run from `exportRunsRef` and `exportJobs` and releases the consumer only when `ended` resolves: **holds**.
- K9. `answerOpenAsk(true)` marks the ask's runs and the standing ones and cancels each: **holds**.
- K10. `answerOpenAsk(false)` calls none and withdraws nothing: **holds**.
- K11. `admit` moves the one view to the new dataset: **holds**. `drawOrder[0]` is rebound.
- K12. The dataset on the map, with no export, is left with no consumer: **holds**.
- K13. The close effect closes each dataset that `selectClosable` returns, at once: **holds**.
- K14. The dataset whose export is ending keeps that consumer until `ended` resolves: **holds**.
- K15. `run_exclusive` keys a run by its dataset: **holds**. The key is `prepare_cancel_key(dataset_handle)`.
- K16. With an export of the dataset on the map running, the first sentence is true and the last clause holds for that dataset: **holds**. Both runs are cancelled, and B keeps its export consumer until its `ended` resolves.
- K17. Nothing bounds how long an export takes to end after the stop request: **holds**. There is no timer in `settleExportOutcome`, in `handleExportRunning` or around `run_export`'s `spawn_blocking`. `EXIT_DRAIN_CEILING` applies only at exit.
- K18. A late cancel in a large export is not measured: **holds**. The reviewer's gate, section 3, lists it as unmeasured.
- K19. During the Save picker a cancel finds no token, and whether the window takes input then is not settled: **holds**. `binding_publish_export` awaits `save_file` before `run_export` reaches `run_exclusive`'s `try_insert`. `cancelControlVisible`'s doc says the same. The architect's "Paths needed" and the reviewer's section 3 leave the modality open.

Tally: I = 16 of 17 hold, K = 19 of 19 hold, 35 of 36 in all.

## Check 4. N2 and the restored comment at HEAD

Commands: `git diff --stat G HEAD -- frontends/shell/src` (rc=0), `git log --oneline G..HEAD -- frontends/shell/src` (rc=0) and `git merge-base --is-ancestor G HEAD` (rc=0). The stat lists 22 files. Among product files:
- App.tsx: 4 lines changed.
- attributes/values.ts, canvas/HoverReadoutView.tsx, canvas/decodeBatch.ts, canvas/tileIngest.ts, canvas/tileResidentSet.ts, feature/FeatureTab.tsx, residency/candidateArmSession.ts, residency/residencyStatus.ts.
- Not in the list: OpenDuringExportAsk.tsx, ToolSwitch.tsx, workspace/, admission/, publish/, project/ and jobs/.

Command: `git diff G HEAD -- App.tsx workspace admission publish feature/OpenDuringExportAsk.tsx project jobs` (rc=0). The only hunk is App.tsx's `ATTRIBUTES_NOT_HELD_TEXT` and its doc comment (AC10 wording 5). None of the symbols N2 or its header comment describe has changed since G: `confirmOpen`, `answerOpenAsk`, `handleExportRunning`, `admit`, `selectClosable`, the close effect, `runAdmitPath`, the `region.layers` mount beneath AdmissionPanel, and the two buttons with no timer.

The FeatureTab.tsx and HoverReadoutView.tsx hunks (r-04-diff-ft.txt) are AC10 strings and touch nothing of W11's N2 or N3 clause. ToolSwitch.tsx is unchanged.

N2's clauses and the header comment of `OpenDuringExportAsk.tsx`, which says the line is the human's sitting words, N2, approved with ADV-2026-12-06-14 item 4, hold at HEAD as they did at G.

## Check 5. M-N2 as recorded

`cat` of w-07-mutation.log (rc=0):
```
sha256 before b7c6a77aac40e36bd945a233e847c8d29ee2a9bcfee560b9a0a46b28f311d47e
LINES BEFORE:
<p className="open-during-export-text">
        An export of the open dataset was running when this open was asked for. Keep exporting, and the new dataset is not opened. Cancel the export
        and go on, and an export still running is asked to stop and the new dataset is opened if its open is admitted; the dataset it replaces is
        closed once the export has ended.
      </p>
LINES AFTER:
<p className="open-during-export-text">
        [P6 placeholder] An export of the open dataset is still running. Keep exporting, and the new dataset is not opened. Cancel the export and go on, and the
        export is asked to stop and the new dataset is opened; the open dataset is closed once the export has ended.
      </p>
vitest exit code 1
RESTORED sha256 b7c6a77aac40e36bd945a233e847c8d29ee2a9bcfee560b9a0a46b28f311d47e equal
(node:77216) [DEP0190] DeprecationWarning: Passing args to a child process with shell option true can lead to security vulnerabilities, as the arguments are not escaped, only concatenated.
(Use `node --trace-deprecation ...` to show where the warning was created)
rc=0
```
From w-07-mutation-vitest-full.log, whole lines. I left out one line, the stack location line, because it is a path followed by a colon and digits; r-05 checks it below.
```
 ❯ src/App.selection.test.tsx (33 tests | 1 failed) 3014ms
     × RB12a: Keep exporting opens nothing, leaves the handle unchanged, closes nothing and queues nothing, and the export reaches its outcome 45ms
      Tests  1 failed | 32 passed (33)
 FAIL  src/App.selection.test.tsx > App: tools, the click, the selection and the inspection (milestone 2, phase B), through the real App > RB12a: Keep exporting opens nothing, leaves the handle unchanged, closes nothing and queues nothing, and the export reaches its outcome
AssertionError: the ask's line is the sitting script's words: expected '[P6 placeholder] An export of the ope…' to be 'An export of the open dataset was run…' // Object.is equality
```
r-05-mutation.mjs (rc=0):
```js
// r-05: read-only checks on the recorded mutation M-N2.
import fs from 'node:fs';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
const R = 'D:/wt/n2main';
const H = 'dc0116f0ee7751a64903cac8e7d913253afe8828';
const B = '831cac7aad31b6f204500a2d0427af76a3e23f78';
const G = '3dc446a6cda8a38d1b6fafe7c923bc6a36bff1a1';
const P = 'frontends/shell/src/feature/OpenDuringExportAsk.tsx';
const T = 'frontends/shell/src/App.selection.test.tsx';
const show = (c, p) => execFileSync('git', ['-C', R, 'show', c + ':' + p], { maxBuffer: 1 << 28 });
const sha = (b) => crypto.createHash('sha256').update(b).digest('hex');
console.log('sha256 of ' + P + ' at 3dc446a6 (blob bytes): ' + sha(show(G, P)));
console.log('sha256 of ' + P + ' at HEAD (blob bytes): ' + sha(show(H, P)));
console.log('sha256 of ' + P + ' in the worktree now: ' + sha(fs.readFileSync(R + '/' + P)));
const log = fs.readFileSync('D:/wt-data/n2main-1217/w/w-07-mutation.log', 'utf8');
const before = log.match(/^sha256 before ([0-9a-f]{64})$/m)[1];
const restored = log.match(/^RESTORED sha256 ([0-9a-f]{64}) equal$/m)[1];
console.log('log before == 3dc446a6 blob sha: ' + (before === sha(show(G, P))) + '; log restored == before: ' + (restored === before));
// the AFTER text equals BASE's <p> content
const re = /(<p className="open-during-export-text">)([\s\S]*?)(<\/p>)/;
const baseP = show(B, P).toString('utf8').match(re)[0];
const afterBlock = log.split('LINES AFTER:\n')[1].split('\nvitest exit code')[0];
console.log('logged AFTER block equals BASE <p> element: ' + (afterBlock === baseP));
const headP = show(H, P).toString('utf8').match(re)[0];
const beforeBlock = log.split('LINES BEFORE:\n')[1].split('\nLINES AFTER:')[0];
console.log('logged BEFORE block equals HEAD <p> element: ' + (beforeBlock === headP));
// mutated file vs HEAD: differences only inside the p
const head = show(H, P).toString('utf8');
const mutated = head.replace(re, (all, a, t, c) => a + baseP.match(re)[2] + c);
const hl = head.split('\n'), ml = mutated.split('\n');
const pStart = hl.findIndex((l) => l.includes('<p className="open-during-export-text">'));
const pEnd = hl.findIndex((l, i) => i > pStart && l.includes('</p>'));
let pre = 0; while (pre < hl.length && hl[pre] === ml[pre]) pre++;
let suf = 0; while (suf < hl.length - pre && suf < ml.length - pre && hl[hl.length - 1 - suf] === ml[ml.length - 1 - suf]) suf++;
console.log('HEAD p element lines ' + (pStart + 1) + '..' + (pEnd + 1) + '; mutated differs from HEAD in HEAD lines ' + (pre + 1) + '..' + (hl.length - suf) + ' (' + (hl.length - suf - pre) + ' lines) -> ' + (pre > pStart && hl.length - suf - 1 < pEnd ? 'inside the p element' : 'NOT inside'));
// BASE file equals mutated? (other than header comment)
// the test: which test holds the mutation comment and the assertion
const t = show(H, T).toString('utf8').split('\n');
const ci = t.findIndex((l) => l.includes('RECORDED MUTATION (M-N2)'));
const ai = t.findIndex((l) => l.includes('"the ask\'s line is the sitting script\'s words"'));
let ti = ci; while (ti >= 0 && !/^\s*(it|test)\(/.test(t[ti])) ti--;
console.log('mutation comment at test line ' + (ci + 1) + '; assertion at line ' + (ai + 1) + '; count of assertion message: ' + t.filter((l) => l.includes('"the ask\'s line is the sitting script\'s words"')).length);
console.log('enclosing test opens at line ' + (ti + 1) + ': ' + t[ti].trim().slice(0, 200));
console.log('comment text: ' + t[ci].trim());
const vt = fs.readFileSync('D:/wt-data/n2main-1217/w/w-07-mutation-vitest-full.log', 'utf8');
console.log('vitest log FAIL line names RB12a: ' + /FAIL\s+src\/App\.selection\.test\.tsx > .* > RB12a:/.test(vt) + '; AssertionError message: ' + /AssertionError: the ask's line is the sitting script's words:/.test(vt) + '; location ' + (vt.match(/src\/App\.selection\.test\.tsx:(\d+):(\d+)/) || [''])[0]);
// form's commit
console.log('form commits: ' + execFileSync('git', ['-C', R, 'log', '--format=%h %cI %s', '--', 'governance/forms/frontends/STRINGS-N2-THE-ASK-WHILE-AN-EXPORT-RUNS-PREREGISTRATION.md'], { encoding: 'utf8' }).trim());
console.log('HEAD commit time: ' + execFileSync('git', ['-C', R, 'log', '-1', '--format=%cI', H], { encoding: 'utf8' }).trim());
```
Output (r-05-out.txt). I left out the "vitest log FAIL line" output line for the same cite rule. In paraphrase, it printed true for the RB12a FAIL line, true for the AssertionError message, and a location of line 949, column 95 of the test file.
```
sha256 of frontends/shell/src/feature/OpenDuringExportAsk.tsx at 3dc446a6 (blob bytes): b7c6a77aac40e36bd945a233e847c8d29ee2a9bcfee560b9a0a46b28f311d47e
sha256 of frontends/shell/src/feature/OpenDuringExportAsk.tsx at HEAD (blob bytes): b7c6a77aac40e36bd945a233e847c8d29ee2a9bcfee560b9a0a46b28f311d47e
sha256 of frontends/shell/src/feature/OpenDuringExportAsk.tsx in the worktree now: b7c6a77aac40e36bd945a233e847c8d29ee2a9bcfee560b9a0a46b28f311d47e
log before == 3dc446a6 blob sha: true; log restored == before: true
logged AFTER block equals BASE <p> element: true
logged BEFORE block equals HEAD <p> element: true
HEAD p element lines 40..44; mutated differs from HEAD in HEAD lines 41..43 (3 lines) -> inside the p element
mutation comment at test line 948; assertion at line 948; count of assertion message: 2
enclosing test opens at line 942: it("RB12a: Keep exporting opens nothing, leaves the handle unchanged, closes nothing and queues nothing, and the export reaches its outcome", async () => {
comment text: // RECORDED MUTATION (M-N2): restore the N2 Old in the `<p className="open-during-export-text">` of OpenDuringExportAsk.tsx. Expected failure: this test, at "the ask's line is the sitting script's words".
form commits: 831cac7aa 2026-12-17T21:44:40+01:00 docs: the wire form's gate filed, FAIL; the shell twin's architect gate and attributes suite filed; N2's five-line form committed with its open-point consult; PR 441's macOS reruns and merge; prefixes; ledger 1217zze
HEAD commit time: 2026-12-17T21:50:57+01:00
```
The "assertion at line 948" in that output is my search hitting the comment line first, because the comment carries the same message. The message stands twice: once in the comment and once in the assertion on the next line, the line the vitest log names.

Results:
- The sha256 before equals G's blob.
- Only lines inside the `<p className="open-during-export-text">` element change, and they put back BASE's text, which is main's text at the form's commit.
- vitest exits 1, with the failure in RB12a at "the ask's line is the sitting script's words". That is the test and the assertion the recorded comment names.
- RESTORED equals the before value.

Other logs, `grep`/`tail` (rc=0):
- w-06-vitest.log:
```
 Test Files  1 passed (1)
      Tests  33 passed (33)
rc=0
```
- w-05-build.log ends with these lines:
```
[32m✓ built in 7.69s[39m
rc=0
```
- w-10-cites.log ends with these lines:
```
verify:cites PASS — every rooted (in-tree) path:line reference across 5752 file(s) resolves. (308 loose reference(s) advised above.)
rc=0
```
- w-11-quotes.log ends with these lines:
```
verify:quotes PASS — 423 checked, 391 verified, 30 baselined, 2 advisory, 0 baseline entry errors, 0 hash-reference errors (2 hash-baselined), 0 hash-baseline entry errors, 987 ruling cites resolved, 0 ruling-cite errors.
rc=0
```
w-08-numstat.log matches r-01. w-01-precheck.log ends "PRECHECK PASSED" and rc=0. w-02-change.log shows every assertion ok and rc=0.

## Check 6. The three rules (r-06-rules.mjs, rc=0)

```js
// r-06: the form's fence of the three rules against lines 20 to 22 of the directive, at HEAD.
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
const R = 'D:/wt/n2main';
const H = 'dc0116f0ee7751a64903cac8e7d913253afe8828';
const show = (c, p) => execFileSync('git', ['-C', R, 'show', c + ':' + p], { maxBuffer: 1 << 28 }).toString('utf8');
const sha = (b) => crypto.createHash('sha256').update(b).digest('hex');
const DIR = 'state/directives/2026-12-17-the-humans-message-design-direction-for-map-studio-the-finder-prototype-as-reference-panels-history-command-bar-three-rules-a-finishing-pass.md';
const FORM = 'governance/forms/frontends/STRINGS-N2-THE-ASK-WHILE-AN-EXPORT-RUNS-PREREGISTRATION.md';
const d = show(H, DIR).split('\n');
const lines = d.slice(19, 22).map((l) => l + '\n').join('');
console.log('directive lines 20-22 sha256 ' + sha(lines) + ' bytes ' + Buffer.byteLength(lines));
console.log('directive in main at BASE too: ' + (show('831cac7aad31b6f204500a2d0427af76a3e23f78', DIR) === show(H, DIR)));
const f = show(H, FORM).split('\n');
const s = f.findIndex((l) => l === '```text');
const e = f.indexOf('```', s + 1);
const fence = f.slice(s + 1, e).map((l) => l + '\n').join('');
console.log('form fence lines ' + (e - s - 1) + ' sha256 ' + sha(fence) + '; equal to directive lines: ' + (fence === lines));
const stated = (f.find((l) => l.includes('lines 20 to 22')) || '').match(/sha256 ([0-9a-f]{64})/);
console.log('form states sha256 ' + (stated ? stated[1] : 'NONE') + '; equal to computed: ' + (stated && stated[1] === sha(lines)));
const ctl = lines.replace('map.', 'map!');
console.log('tampered control sha256 differs: ' + (sha(ctl) !== sha(lines)));
```
```
directive lines 20-22 sha256 9fa7a0b394f516593bfa10c2ffda7b998805c0a880f6501389ea19f5a36f92c9 bytes 191
directive in main at BASE too: true
form fence lines 3 sha256 9fa7a0b394f516593bfa10c2ffda7b998805c0a880f6501389ea19f5a36f92c9; equal to directive lines: true
form states sha256 9fa7a0b394f516593bfa10c2ffda7b998805c0a880f6501389ea19f5a36f92c9; equal to computed: true
tampered control sha256 differs: true
```
The custodian's reading of each rule against the diff:
- **Rule 1, kept.** The only product change is the text inside the `<p>`. Both buttons, their labels and their `onClick` handlers are the context lines of the diff.
- **Rule 2, kept.** No handler, control or style changes. BASE's OpenDuringExportAsk.tsx differs from G's only in the header comment and the `<p>` text (r-01-diff).
- **Rule 3, kept.** No view, camera or fit code is in the diff, and the mount in `region.layers` is unchanged.

## Check 7. Posture

- (a) docs/09: the change **changes nothing**. No capability, grant, threat surface or telemetry is touched. The diff is one JSX text node, a comment, a test assertion and two docs.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): the change **changes nothing**. No admission, data-plane or wire code is in the diff. The `consumer.*` actions it describes are unchanged since G.
- (c) What the page may call: the change **changes nothing**. No file under `frontends/shell/src-tauri/` or `capabilities/` is in the numstat.
- (d) Integration binary: the change **changes** one. It reaches the Spatial IDE shell app through the ask's `<p>` text. That text is built into `../dist`, which tauri.conf.json's `frontendDist` embeds. The test file reaches no binary. KNOWN-LIMITATIONS.md and MANUAL-WALKTHROUGH.md are not among tauri.conf.json's `resources`, which are the bundle-viewer dist, viewer-asset-hashes.json and NOTICE.txt. Whether the header comment survives minification I cannot say without a build, and either way the app shows nothing different. No other binary is reached: the kernel and the bundle viewer are untouched.

## Check 8. Out of scope held

Only the four files changed (check 1). The only string changed is the ask's `<p>` text: the ask's `aria-label` "[P6 placeholder] Open while an export runs" and both labels are unchanged. The only walkthrough line changed is W11's row (check 2B). In KNOWN-LIMITATIONS.md, only item 88 and its comment were added, with no other line changed (check 2D). The only comment changed is the ask's header comment, put back to G's blob. Item 10, the release/v0.2 twin, the e2e suites and the packaged build are untouched.

## Findings

**D-1. Documentation. Does not block; must be fixed before the merge, on the advisor's ruling.**
- Place: KNOWN-LIMITATIONS.md, item 88's bold first sentence (the ruled fence of ADV-2026-12-16-05 item 1).
- The defect: the sentence says that in the case "the question's first sentence and last clause are then untrue", with no condition. With an export of the second dataset also running, both clauses are true:
  - `run_exclusive` keys runs per dataset;
  - `confirmOpen` still asks;
  - `answerOpenAsk(true)` cancels both runs;
  - B keeps its export consumer until its `ended` resolves.

  The body carries the condition ("while no export of the second dataset is running"), and the ruling's item 3 keeps it there. The bold sentence leaves it out.
- These are not the human's words: they are the advisor's, under the delegation. The form and the ruling bind the item byte for byte (1302 bytes, sha256 b852ecf4…), so the advisor has to re-rule item 1's fence. A worker edit alone would break the form's byte check. Alternatively, the advisor holds that the bold sentence is a summary the body qualifies, and that ruling is recorded.
- Exact replacement for the bold first sentence, the rest of the item unchanged:
  `88. **An open asked for before an export cancelled by the previous open has ended asks about that export again, and while no export of the dataset on the map is running, the question's first sentence and last clause are then untrue.**`
- Each clause of the replacement checked against the code:
  - (i) "asks about that export again": `confirmOpen`, `exportRunsRef` and `ended.then` in `handleExportRunning`. Holds.
  - (ii) "while no export of the dataset on the map is running": reachable both ways (`run_exclusive`, `prepare_cancel_key`). It matches the body's condition, since B is the dataset on the map once B is admitted (`handleAdmitted`, `admit`). Holds.
  - (iii) "the question's first sentence ... untrue": the run is bound to A (`handleExportRunning`) and B is on the map. Holds.
  - (iv) "last clause ... untrue": B is closed on C's admission by `admit`, `selectClosable` and the close effect. Holds.
- Nothing in it needs timing inside one request round trip, a dev-only switch or an instrumented build.

**N-1. Outside this piece's range. For the custodian; not this gate's to fail.** The open-point consult says its two scripts' outputs follow "byte for byte". The output under "The second script" opens with the line `main 4ac3b1946d536cdd1418f61b5e53786b06eb1d30`, but the second script as recorded prints no such line: its first `console.log` prints "row bytes ...". The consult is on main at BASE and not in this diff. Every fact this gate relies on from it, I recomputed (checks 2 and 5).

No Correctness or Evidence finding.

## Files read
- Whole: the form; the open-point consult; lead-data's draft at HEAD; the ADV-2026-12-16-05 ruling at HEAD; `frontends/shell/src/feature/OpenDuringExportAsk.tsx` at HEAD; r-01-diff.txt (the whole BASE...HEAD diff); the worker logs w-01, w-02, w-06, w-07-mutation, w-07-mutation-vitest-full, w-08 and w-09, and s-03-mutation.mjs.
- In part:
  - App.tsx at HEAD: `ExportRun`, `handleAdmitted` (its middle part and `setAdmitted`), the export block from `heldProject` to `answerOpenAsk`, the close effect, the start of the `[admitted]` effect, and the mounts by grep.
  - workspaceState.ts: the header comment, `initialWorkspaceState`, `admit`, `endGeneration`, `withResource`, `workspaceReducer`, `selectDrawnViews`, `selectAdmitted`, `selectClosable`.
  - AdmissionPanel.tsx: `AdmitPathDeps`, the start of `runAdmitPath`, the component up to the `openPath` hook.
  - PublishPanel.tsx: `ExportRunEnd`, `ExportRunReport`, `cancelControlVisible`, `settleExportOutcome`, `runExport`.
  - jobs.ts: `jobsFrom`.
  - publish.rs: `run_export`'s doc and body, `prepare_cancel_key`, `RunningPublishes`'s doc, `run_exclusive`.
  - commands.rs: `binding_publish_export`.
  - tauri.conf.json: lines 1 to 60.
  - The two G-N2 build gates: headings and lines by grep.
  - KNOWN-LIMITATIONS.md: items 10, 81 and 82 by grep, and the placement window by script.
  - The tails of w-05, w-10 and w-11.
  - The diff G..HEAD of FeatureTab.tsx and HoverReadoutView.tsx.
  - The listing of the worker's folder.

REPORT PATH: state/consults/gates/2026-12-17-strings-n2-the-ask-while-an-export-runs-build-reviewer.md

No call was refused.
