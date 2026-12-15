# The strings piece G-N2 (N2 to N6 and the Extent row at A3): the reviewer's build gate at 3dc446a6: BLOCK (D-1, cannot say)

*Filed by the custodian. The reviewer's build gate (Opus) of the build 3dc446a6cda8a38d1b6fafe7c923bc6a36bff1a1 on the branch cut/strings-g-n2-n2-to-n6-and-the-extent-row (draft PR 421), under the form `governance/forms/frontends/G-N2-N2-TO-N6-AND-THE-EXTENT-ROW-PREREGISTRATION.md` (§9). By the facts script its first call was at 2026-12-15T08:45:02.906Z and its last at 2026-12-15T08:56:10.904Z, on claude-opus-5-5 alone, its calls Bash 100, Read 36, Grep 12, SubagentHandback 1; the script lists calls naming the main checkout: {"cwd":50}. Received before 2026-12-15T08:57:10Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (18398 bytes, sha256 720fc3983a9d3030ae3e3c5f0989dd0703070a0e25551dd7d1b81f126a606cb4). Its D-1 finding goes to the advisor unreworded (§5, invalidator 2; ADV-2026-12-15-03 item 2).*

---

G-N2 BUILD AT 3dc446a6cda8a38d1b6fafe7c923bc6a36bff1a1, REVIEWER: BLOCK; byte check: 5 of 5 steps; clauses untrue: 0; D-1 reach in ordinary use: cannot say; Extent last clause: true; N6 outside the engine: none; 12 files, 76 lines; mutations as the form: 6 of 6; posture: docs/09 changes nothing, ADR-019/020 changes nothing, page calls changes nothing; findings: 2, of which before the merge: 2 — cut/strings-g-n2-n2-to-n6-and-the-extent-row @ 3dc446a6cda8a38d1b6fafe7c923bc6a36bff1a1

**Why BLOCK.** The only blocking finding is D-1, finding 1 below. The form's §5 D-1 and invalidator 2 (ADV-2026-12-15-03 item 2) say that a "cannot say" from either build gate means N2 does not merge as it stands, and that the finding goes to the advisor unreworded. I propose no words for N2. The wording-blocks paragraph does not cover this case either: strings the app shows stay under P6, and item 2 forbids other words. Everything else in the build passes.

Preflight (r-01-preflight.txt, exit 0): HEAD is H, the remote branch is at H, and the porcelain is empty.

## 1. The byte check, my own (r-07-bytecheck.mjs → r-08-bytecheck.log, exit 1; r-10-dscomment.mjs → r-11-dscomment.log, exit 0; r-46-fences45.mjs → r-47-fences45.log, exit 0)

- **Step 1: pass.**
  - The sitting script at the base, at H and at 1b044372 is byte-equal: 228034 bytes, sha256 98fc2927…502bf.
  - Each item (N2, N3, N4, N5, N6, Extent) has exactly one `Replacement words:` line, at lines 157, 170, 174, 180, 185 and 244. N3 has two spans.
  - Counts: N2 312, Navigate 61, Select 55, N4 45, N5 115, N6 86, Extent 264. The only code point above U+007F is one U+2014, in Extent.
  - The sha256 of all seven equals the worker's table.
- **Step 2: pass.** All of these equal their New:
  - the `<p>` and `<dd>` JSX text, with no `{`;
  - both `TOOLS` click literals;
  - the template, which has no mark and equals the Old minus the mark;
  - `COMMAND_UNKNOWN_NOTE` parsed as JSON;
  - the N5 template text;
  - the N6 literal, which is on one line with no backslash.
- **Step 3: pass.** All seven test literals match, and each sits inside its named test.
- **Step 4: pass.** I searched the twelve files at H for the span check's eight Old fragments, the template mark and the four Old comment spans: no hits.
- **Step 5: pass.**
  - The advisor's three texts and the architect's two (the DescribeSummary text with Amendment 1's sentence replaced, which occurs once) are each in their file exactly once, with comment markers and line breaks read as one space.
  - The W11 and AB11 New spans are present byte for byte, each ending its row. Neither Old span remains.
  - r-47: all five advisor fences are byte-equal to the worker's t-files, at 197, 166, 221, 155 and 269 bytes.
- **Why r-08's exit is 1.** The one FAIL in r-08 is an extra check of my own, not one of §4.5's steps: "the DescribeSummary JSX comment is exactly the amended text". My script took the file's first JSX comment, the ADR-034 one at line 33. r-10 targets the Extent comment and passes: exact text, and it sits directly before `<dt>Extent</dt>`.
- **The worker's logs.**
  - w-10b agrees with mine, step by step and hash by hash.
  - Why w-10 failed: its step-5 check looked for t-wkb-comment.txt, which starts with `// `, inside a stream where line breaks and leading `//` markers had already been collapsed into spaces. The file's text was never at fault.
  - w-09-bytecheck.mjs as it stands is the script that wrote w-10b. Its wkb line slices off the leading 3 bytes, and its label "(its leading // marker read as a comment marker)" is exactly w-10b's line. w-10's label is the older chk() form.
- **Two caveats on w-09.** Its N5 Old fragment includes the closing backtick, so it would not catch the test-file Old; my fragment does, and finds none. It also read the uncommitted tree before the commit; my run is at H.

## 2. Each clause of the six strings, against H

App.tsx, clickEffect.ts, commandDraft.ts, stepRecorder.ts logic, WorkingCanvas.tsx and candidateArmSession.ts are unchanged by H.

**N2:**
- (a) True for a run of the dataset on the map, in `confirmOpen` (`exportRunsRef.current.size`) and `handleExportRunning`. Cannot say for D-1 (item 3).
- (b) True: `answerOpenAsk(false)`, and `runAdmitPath` returns before its first `setState`.
- (c) True: `answerOpenAsk(true)` calls `run.cancel()` over the ask's runs and the standing ones.
- (d) True: `runAdmitPath` calls `onAdmitted` only on an admitted outcome.
- (e) True: the `report.ended.then` callback in `handleExportRunning` dispatches `consumer.released`, and `selectClosable` (workspaceState.ts) closes only a resource with no consumer left.

**N3:**
- Navigate: true (`clickEffect`, the `kept` branch versus `inspect.set`).
- Select: true (`clickEffect` always dispatches `selection.apply` with the mode).

**N4:**
- Both clauses true. `resolveDraft` gives `unknown-command` in two places, `?` gives help, and `noteFor` maps `unknown-command` to `COMMAND_UNKNOWN_NOTE`.

**N5:**
- Both clauses true. `enqueue` reports `not-sent` at `waiting.length >= MAX_PENDING_STEP_RECORDS`, and `waiting` holds the in-flight head until its call settles (`drain`).

**N6:**
- "a Point with a NaN coordinate was met": true (`push_wkb`, `x.is_nan() || y.is_nan()`).
- The parenthesis: cannot say from the code. This is D-2, declared.

**Extent:**
- (a) True: the kernel's describe builder in skp.rs sets basis "not-established-at-open" with value None.
- (b) True: `pushBatch` and `pushTileBatch` fit once (`hasAutoFitRef`).
- (c) True. It names only some cases (D-3).
  - `applyFilter` calls `resetFitForNewGeneration` on an issued outcome.
  - `reissueUnrestricted` resets the fit.
  - The Colour by `keepCamera` case is App.tsx's own comment.
- (d) True: `applyView` sets `hasAutoFitRef`.
- (e) True; see item 4.

**Untrue clauses: 0.**

## 3. N2's edge, D-1: cannot say

- **What keeps the run in the list.** In App.tsx `handleExportRunning`, the only removal is `exportRunsRef.current.delete(id);` inside `report.ended.then`. `answerOpenAsk` only sets `cancelChosen` and calls `run.cancel()`; nothing removes the run at the choice.
- **What its end waits for.**
  - In PublishPanel.tsx `runExport`, `ended` is `settleExportOutcome(send())`, which is the return of `binding_publish_export` (src-tauri commands.rs).
  - After the cancel, `run_export`'s blocking body returns only when `export_with_progress` (src-tauri publish.rs) returns.
  - That happens once the kernel sees the token: `CancelWatch::check` in kernel publish/mod.rs `run_inner`, the polls of `verify_by_rehash`, `pin_content_observed` and the stream. Then `publish_prepared` runs `Staging::remove` (`remove_dir_all` over every staged partition), the boundary writes its outcome record, and the answer crosses back over IPC.
  - The kernel declares the window unbounded: one `write_all`, `File::create` and `sync_all` each unbounded (`PUBLISH_WRITE_CHUNK_BYTES` doc). `Staging::remove`'s comment calls removal "the largest known term between the acknowledgement and the return".
  - Measured figures (kernel/RESULTS.md): cancel() to boundary return is 22 to 33 ms after about 100 partitions (C2 to C4). Historically there was a 418.321 ms p95 during writing and a 3,920.251 ms sort-window sample, both on earlier code.
  - Unmeasured: a cancel late in a large export, where thousands of staged partitions must be removed, and a `sync_all` stall. The fifth section saw a 999.924 ms inter-partition maximum.
  - The Save picker is opened with `set_parent(&window)`. I take it to be modal to the window on Windows, so no open can be asked while it stands. I did not read the plugin.
- **Can a person ask for another open in that time? Yes, once B's admission ends.**
  - `confirmOpen` checks only `exportRunsRef.current.size` and never compares the run's dataset with the open one.
  - AdmissionPanel gates Open and `/open` only on its own `isOpenInFlight`.
  - RecoveryOffer's `recover` (null project) calls `runAdmitPath` with `confirmOpen` after one click, with no picker and no gate on AdmissionPanel.
  - Every open path calls `confirmOpen`: `handlePick`, `handleProjectPick`, `handleRelink`, the remediation re-entries and `recover`.
- **So:** the edge is reached when A's cancel-to-`ended` time exceeds B's admission plus a person's next request (a Recover click at the least). Both race from the same moment, inside `answerOpenAsk`.
  - Under the measured figures A ends long before.
  - At the unmeasured scale, many-thousand-file removal or a sync stall, nothing in the code bounds it.
  - This is not timing inside one request round trip, and it needs no dev switch or instrumented build.
  - I cannot say that ordinary use cannot reach it, and I cannot show that it can.
- **What would settle it:** the interval from `cancel()` to `ended` for an export cancelled late in a large bundle on the Windows rig, against a small dataset's admission time.

Invalidator 2 applies.

## 4. The Extent row's last clause: true

No describe, SKP or Tauri command gives a dataset's extent: the describe builder's comment says no `Dataset::bounds()` accessor exists, and `ExportOutcome::Success` carries no bounds.

The manifest's `bounds` (kernel bundle/mod.rs, built in publish/mod.rs `run_inner` by `union(bounds, info.xy_bounds)`, `bounds_basis` "computed-over-published-rows") is a by-product of an export, over the rows that export wrote, under its row scope and filter. It is written into the bundle and never returned to the app as the dataset's extent.

One caveat: a whole-file, unfiltered export's manifest shows the bounds of all rows written, readable in the bundle viewer. That is an export's record, not an extent operation.

## 5. D-2 and D-3

- **D-2:** no. The parenthesis states WKB's convention for an empty Point. It does not say that the refused Point is empty, so it is not untrue for a single NaN coordinate.
- **D-3:** no. Clause (c) does not say "only", and each case it names holds on both arms for an issued Apply (`applyFilter`). The unnamed cases are in the comment.

## 6. The comments and the walkthrough spans: every clause true

- **OpenDuringExportAsk:** `N2: yes` is at line 8 of the block (ii) file, ADV-2026-12-06-14 item 4 names N2, and the labels are unchanged.
- **ToolSwitch:** `N3: yes`, item 4, and the two `TOOLS` click strings.
- **CommandBar:** every other constant, `commandFieldMore`, the `aria-label` and the `placeholder` keep their mark (r-24); `N4: yes`.
- **wkb:** the `||` test and the `Err` return. The parenthesis is D-2.
- **DescribeSummary, as amended:** each clause holds against `limits.ts`/`residencyArm.ts` (candidate is the default and the switch is dev-gated), `applyFilter`'s catch re-issue and its issued reset, `reissueUnrestricted`, `handleRecovered`, the Colour by `keepCamera`, and the auto-fit's need for an extent. Its "Not covered" sentence is true.
- **W11 New:** true.
- **AB11 New:** true; `ClauseCards.tsx`'s constants all keep their mark (r-43).

No replacement words are needed.

## 7. N6 outside the engine: none

Searched by git grep at H, outside engine/, state/, governance/, site/ and spikes/ (r-31, r-32), for: "NaN coordinate", "WKB's empty Point", "empty-Point", "empty Point", "a Point with a NaN", "is_nan", "placeholder] a Point", "engine.wkb", "wkb: " and "NaN".

The only hits outside the engine:
- walkthrough P7 and KNOWN-LIMITATIONS item 31, both declared in §2.6;
- unrelated NaN code;
- doc mentions of the `engine.wkb` code.

No test, fixture or code holds or matches the old text or the mark.

## 8. The ceiling

From `git -C D:/wt/gn2 diff --numstat B H` (r-02): 12 files, all among §7's twelve; +54 −22, 76 lines, within 130.

The worker's first line says +61/−15. That is wrong: its own per-file list sums to +54/−22. The total of 76 is right.

## 9. Declared unchanged, and the places

- **Declared unchanged:** none changed. App.tsx, WorkingCanvas.tsx, candidateArmSession.ts, clickEffect.ts, commandDraft.ts, kernel, protocol, capabilities, KNOWN-LIMITATIONS and e2e are absent from the diff. `push_wkb` changes only in its literal and comment.
- **Every hunk is a §2 place,** plus the import of `COMMAND_UNKNOWN_NOTE`, which the §4.2 test needs.
- **§2.6 keeps:** unchanged. A3, P7, W3, KNOWN-LIMITATIONS and the recorded observations are not in the diff.
- **Marks (r-36):** exactly the seven marked lines were removed, and no mark was added except the AB11 New, which carries one as the advisor's text does.

## 10. The tests and the mutations

- **Tests:**
  - RB12a gains one assertion, with its RECORDED MUTATION line.
  - RC-UNKNOWN and the Extent test are new, each with a RECORDED MUTATION line and no commit id.
  - The ToolSwitch `toContain` checks become whole-string `toBe`; the R2 literal and the PE-4 `assert_eq!` change.
  - No other assertion changed.
- **Mutations (w-18, w-20, w-21, w-19-*; r-33):** each "before" sha256 equals the blob at H, and "after" equals "before".
  - M-N2 fails at App.selection.test.tsx line 949, the new assertion; RB12b, c, e and f pass.
  - M-N3 fails at ToolSwitch.test.tsx line 71, Select's `toBe`; the other two named tests pass.
  - M-N4 fails at App.command.test.tsx line 307; RC8, RC8 case b and UC1 pass.
  - M-N5 fails at R2's `toBe`, line 62; the other test passes.
  - M-EXT fails at DescribeSummary.test.tsx line 71; the four named tests pass.
  - M-N6 fails at the PE-4 `assert_eq!`, wkb.rs line 1071; `each_unreadable_point_row_is_a_typed_refusal_naming_what_was_met` passes (226 passed, 1 failed).
  - All six are as the form says.
- **The worker's runs (r-34):**
  - w-13: `npm run verify` rc=0, vitest 141 files and 1765 tests passed, the node suites passed.
  - w-14: cargo test rc=0, 545 passed and 0 failed over 63 result lines.
  - w-08 and w-15 (fmt): 0 bytes each.
  - w-17 (cites): PASS, rc=0.
- **The worker's checks (r-35):** w-12 and w-12b differ only on the porcelain check. w-11 as it stands uses `trimEnd()`, which matches the stated fix: `trim()` had eaten the first porcelain line's leading space, so `slice(3)` misread the path.
- **verify-mutation:** no record calls a `verify-mutation` run an observation of a mutation (r-37).
- **Timing:** the worker's verify and cargo runs predate the commit and carry no tree hash. My byte check and CI are at H.

## 11. Suites, e2e README, P7 and KNOWN-LIMITATIONS

All are out of the piece, and none is made untrue (r-29, r-30, r-44, r-45). No suite or README line holds any of the six strings or matches their mark.

P7's (c) still lists the NaN refusal among the strings to read as `[P6 placeholder]`. Its expected column says each string stays a placeholder "until" its wording is recorded, so it is history of that sight, not untrue.

## 12. CI (r-38-prchecks.txt; `gh pr checks 421` exit 8, pending)

Every check is on H, by `gh run view` in r-39. The push run and the PR run are listed separately:

| check | push run | PR run |
|---|---|---|
| L1 cargo test macOS | pass | pending |
| L1 cargo test ubuntu-24.04 | pass | pass |
| cargo fmt --check | pass | pass |
| cargo test windows-latest | pass | pending |
| cfg boundary | pass | pass |
| ported-notices | pass | pass |
| tauri build NSIS | pass | pass |
| test · verify:plan · queue/site drift | pass | pass |
| typecheck · build · vitest · cargo test | pass | pass |
| every commit is signed off | — | pass |
| no profile path in the range | — | pass |

Run URLs are under github.com/<owner>/spatial-ide.

## 13. Block-on-sight (§8)

None seen.

## 14. Posture (r-40)

- (a) docs/09: changes nothing.
- (b) ADR-019 and ADR-020: changes nothing. N6's text goes through the existing String detail; no protocol or kernel file changed.
- (c) Page calls: changes nothing. No command and no file under `capabilities/` changed.

## 15. Findings

1. **N2, D-1: cannot say (item 3).**
   - Place: OpenDuringExportAsk.tsx's N2 text against App.tsx `confirmOpen`, `handleExportRunning` and `answerOpenAsk`.
   - Class: Evidence.
   - Must be answered before the merge: yes. Invalidator 2 applies, and the finding goes to the advisor unreworded.
   - Words only: no. No words are proposed.
2. **The worker report's first line says +61/−15; the numstat is +54/−22.**
   - Place: the worker report's first line (state/consults/gates/2026-12-15-strings-g-n2-n2-to-n6-and-the-extent-row-build-worker-report.md).
   - Class: Documentation.
   - Fix before the merge: yes, by an appended correction.
   - Words only: yes.

## Scripts and outputs

All are in D:/wt-data/gn2-g1-1215/rv: r-01 to r-47, as named above.

## Every file read

**In D:/wt/gn2:**
- The form, whole.
- The sitting script, by script.
- ADV-2026-12-15-03.
- The span check at 4a517459.
- The block (ii) and block (iii) directives, by grep.
- The ADV-2026-12-06-14 draft, items 4 and 6.
- frontends/shell/src: App.tsx in parts; PublishPanel.tsx in parts; publish/client.ts by grep; AdmissionPanel.tsx in parts; RecoveryOffer.tsx in parts; workspaceState.ts in parts; clickEffect.ts; stepRecorder.ts; CommandBar.tsx and commandDraft.ts by grep; ClauseCards.tsx by grep; WorkingCanvas.tsx, candidateArmSession.ts, residencyArm.ts and limits.ts by grep; skp/types.ts in parts.
- frontends/shell/src-tauri: commands.rs and publish.rs, in parts.
- kernel: src/publish/mod.rs and src/bundle/mod.rs in parts; src/skp.rs in parts; RESULTS.md excerpts.
- engine/src/cancel.rs, by grep.
- The protocol describe fixture, by grep.
- bundle-viewer main.ts and manifest.ts, by grep.
- MANUAL-WALKTHROUGH.md rows and Part heading; KNOWN-LIMITATIONS.md by grep; e2e by git grep; docs/09 head.

**Also:**
- D:/wt-data/gn2-g1-1215/ref: all four files.
- The worker's w-03, w-06, w-07, w-08, w-09, w-10, w-10b, w-11, w-12, w-12b, w-13, w-14, w-15, w-16, w-17, w-18, w-19-*, w-20 and w-21, and its t-*.txt texts.

## Paths needed and not given

None. The dialog plugin's source would settle the picker's modality; I did not open it.

## Departures from the brief

- One command (r-31) began with `cd /d/wt/gn2 2>/dev/null;`, against "no cd". It was harmless: every git call used `-C`.
- I made extra read-only `gh run view --json` calls (r-39) to confirm each CI run's head commit.
- My first line appends `<branch> @ <commit id>`, per Round 25 item 2.

REPORT PATH: state/consults/gates/2026-12-15-strings-g-n2-n2-to-n6-and-the-extent-row-build-reviewer.md

No call was refused.
