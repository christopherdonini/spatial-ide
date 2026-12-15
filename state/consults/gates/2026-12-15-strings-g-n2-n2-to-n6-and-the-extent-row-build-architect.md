# The strings piece G-N2 (N2 to N6 and the Extent row at A3): the architect's build gate at 3dc446a6: BLOCK (D-1, cannot say)

*Filed by the custodian. The architect's build gate (Opus) of the build 3dc446a6cda8a38d1b6fafe7c923bc6a36bff1a1 on the branch cut/strings-g-n2-n2-to-n6-and-the-extent-row (draft PR 421), under the form `governance/forms/frontends/G-N2-N2-TO-N6-AND-THE-EXTENT-ROW-PREREGISTRATION.md` (§9). By the facts script its first call was at 2026-12-15T08:45:02.943Z and its last at 2026-12-15T08:53:10.652Z, on claude-opus-5-5 alone, its calls Read 74, Grep 82, SubagentHandback 1; the script lists no call into the main checkout. Received before 2026-12-15T08:54:05Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (17034 bytes, sha256 b7b7d624fd317c81d982bcffa4e19a3fc3c47bd7ac6e0e726a9d5ea09311ee58). Its D-1 finding goes to the advisor unreworded (§5, invalidator 2; ADV-2026-12-15-03 item 2).*

---

G-N2 BUILD AT 3dc446a6cda8a38d1b6fafe7c923bc6a36bff1a1, ARCHITECT: BLOCK; clauses untrue: 0; D-1 reach in ordinary use: cannot say; Extent last clause: true; N6 outside the engine: none; posture: docs/09 changes nothing, ADR-019/020 changes nothing, page calls changes nothing; findings: 3, of which before the merge: 3 — cut/strings-g-n2-n2-to-n6-and-the-extent-row @ 3dc446a6cda8a38d1b6fafe7c923bc6a36bff1a1

**Verdict by AUTONOMY §22.**
- **Correctness:** closed, apart from the D-1 edge. No clause is untrue in a case shown to be reachable.
- **Evidence: BLOCK.** I cannot say whether ordinary use reaches D-1. Under the form's §5 invalidator 2, "cannot say" means N2 does not merge as it stands, and the finding goes to the advisor without new words. I propose no words for N2 (finding 1). Finding 2 belongs with it. Finding 3 is a count in the record.
- **Documentation:** nothing beyond findings 1 to 3.

## 1. Each clause of the six strings at H
App.tsx, clickEffect.ts, commandDraft.ts, WorkingCanvas.tsx, candidateArmSession.ts and every kernel file are unchanged at H (round.diff touches the 12 files of §7 only). So every clause below was read against the code that lands.

**N2**
- (a) "An export of the open dataset was running when this open was asked for": **true** for a run of the dataset on the map. `confirmOpen` asks only while `exportRunsRef.current.size !== 0`, and `handleExportRunning` binds the run to `admittedDatasetRef.current`. **Cannot say** in the D-1 edge (item 2).
- (b) "Keep exporting, and the new dataset is not opened": **true**. `answerOpenAsk(false)` leads to `ask.answer(false)`, and `runAdmitPath` returns null before any `setState`.
- (c) "an export still running is asked to stop": **true**. `run.cancel()` is called over the ask's runs and the runs still standing.
- (d) "the new dataset is opened if its open is admitted": **true** (`runAdmitPath`).
- (e) "the dataset it replaces is closed once the export has ended": **true** outside the edge. In `workspaceState.ts`, `admit` drops the view consumer, the export's consumer is released in `ended.then`, and `selectClosable` then picks the dataset. **Cannot say** in the D-1 edge (finding 2).

**N3**
- Navigate, "a click on a feature inspects it, unless a feature is pinned": **true**. In `clickEffect`, the pinned pick is kept when a feature is pinned; otherwise `inspect.set` is dispatched.
- Select, "a click on a feature applies the mode to the selection": **true**. Outside Navigate, `clickEffect` always dispatches `selection.apply` with the mode.

**N4**
- "No command matches that": **true**. `resolveDraft` returns `unknown-command` for two drafts: a `/word` plus text where no entry that takes a condition has that word, and a `/word` that no entry's word starts with.
- "Type ? for the list": **true**. A draft starting with `?` gives `help`, and an empty query matches every entry.

**N5**
- "It was not sent to the session history": **true**. `enqueue` reports and returns when `waiting.length >= MAX_PENDING_STEP_RECORDS`.
- "${report.waiting} earlier changes are still waiting to be sent or answered": **true**. `waiting` holds the head that is in flight until its call settles, plus the steps not yet sent.

**N6**
- "a Point with a NaN coordinate was met": **true** (`x.is_nan() || y.is_nan()` in `PointBuilder::push_wkb`).
- "(WKB writes an empty Point with NaN coordinates)": **cannot say from the code** (D-2, item 4). It states an engine fact and no other module's consequence.

**The Extent row**
- (a) "not established at open": **true**. In kernel/src/skp.rs, the describe builder sets `basis: "not-established-at-open"` and `value: None`.
- (b) "the map fits itself to the first features that arrive after an open": **true**. `hasAutoFitRef` is one-shot in `pushBatch` and `pushTileBatch`.
- (c) "and again after an Apply or a Clear": **true**.
  - On the candidate arm, `reissueUnrestricted` calls `canvas?.resetFitForNewGeneration(options)` before its first await. Only the `sessionEnded` latch returns earlier, and then no features arrive.
  - `applyFilter` also resets on an issued outcome.
  - The clause names only some cases (D-3).
- (d) "a reopened project shows the view it was saved with, when that view applies": **true**. `applyView` sets `hasAutoFitRef` to true.
- (e): **true** (item 3).

## 2. N2's edge, D-1
**What keeps such a run in the app's list after its cancel.**
- `exportRunsRef` loses a run only in the `report.ended.then` callback of `handleExportRunning` in App.tsx.
- `answerOpenAsk(true)` only sets `cancelChosen` and calls `run.cancel()`.

**What its end waits for.**
- `ended` is `settled.then(...)` in `PublishPanel.runExport`, where `settled = settleExportOutcome(send())`. That is the outcome of the `binding_publish_export` invoke, and `ended` never rejects.
- On the host, `binding_publish_export` in commands.rs first awaits the native Save picker's answer. Only then does `publish::run_export` register the `CancelToken`, through `run_exclusive`.
- `run.cancel()` is `publishCancel(prepareCancelKey(handle))`, which answers false and stops nothing while no token is registered.
- With a token registered, the export stops at its next check:
  - the pin's own check;
  - the polling inside `verify_by_rehash`;
  - `watch.check()` in the partition loop and its poll slices;
  - the check before each file of the redaction scan.
- For that last window, the kernel's own comment says, verbatim: `one file's read and scan: not bounded in time` (kernel/src/publish/mod.rs, `run_inner`, the comment above `redaction::first_undeclared_findings`).
- After the check comes the unwind: staging removal and the audit record's fsync (the doc of `CancelWatch`). Then the command answers.

**Whether a person can ask for another open in that time: yes.** Nothing in the code prevents it.
- AdmissionPanel refuses a new pick only while its own open is in flight (`isOpenInFlight(state)`). A pick can start as soon as B's admission ends.
- The session `RecoveryOffer` (`projectDataset={null}`) gates its Recover button only on its own `busy` and its own state. One click reaches `confirmOpen`, with no picker.

**Reach in ordinary use: cannot say.**
- This is not a window inside one request round trip: B's admission, several round trips, must end before A's run ends. It is not a dev-only switch either.
- To reach the edge, A's span from cancel to `ended` must outlast B's admission plus one click. No code bounds that span and no measurement I read gives it.
- One lead is unresolved. While the Save picker is open, a cancel finds no token and stops nothing. The picker is given the app window as its parent (`set_parent(&window)`). Whether the page still takes input while it is open is a platform behaviour that the repository's code does not settle.
  - If the page takes input, A's run stands for the whole picker plus the whole export.
  - The edge would then be reachable in ordinary use.
- Under invalidator 2, N2 does not merge as it stands. No words are proposed.

## 3. The Extent row's last clause
**True.**
- skp.rs's describe comment states that no `Dataset::bounds()` accessor exists on the engine.
- No SKP command or describe field gives a dataset's extent.
- The publish `bounds` is the union of the partitions that export wrote (`run_inner`'s `union`), for that export's rows and scope. It is recorded in the bundle's manifest and in the kernel's `PublishOutcome`.
- The shell's `ExportOutcome::Success` does not carry it (publish.rs, `export_with_progress`).
- So it is a field of an export's output, not an operation that gives a dataset's extent.

## 4. D-2 and D-3
- **D-2: no.** The parenthesis states a convention of the WKB format and claims nothing about what this app does, so no use of the app can make it untrue. Its truth about the format is outside the code (D-2 stands as declared).
- **D-3: no.**
  - The clause does not say "only", so the extra refits do not make it untrue: a filter card change, a refused Apply's re-issue, and a Recover of a project's record that holds a filter.
  - On the candidate arm, I found no Apply or Clear after which arriving features do not refit.
  - The baseline arm is dev-only and is named in the comment.

## 5. Comments and walkthrough spans at H
All clauses are true.
- **`DescribeSummary.tsx` comment, as amended by Amendment 1**, clause by clause:
  - the A3 line and ADV-2026-12-06-14 item 4: true (block (iii) holds `A3: yes`; item 4 names the Extent row at A3);
  - "third clause names an Apply and a Clear": true;
  - the candidate arm is the default: true;
  - a card change refits: true (`handleApplyFilter` leads to `applyFilterWith`, `issueQueryRef`, `reissue` and `reissueUnrestricted`);
  - a refused Apply's re-issue refits: true (`applyFilter`'s catch calls `requestViewport` again);
  - a Recover of a project's record refits: true (`handleRecovered` calls `issue(null, null, …)` with no options);
  - Colour by keeps the camera: true (`{ keepCamera: true }` in the Colour-by `attempt`);
  - an Apply that no feature with a geometry matches leaves the camera: true;
  - "Not covered": true.
- **`wkb.rs` comment**: "either coordinate" is the `||`; the parenthesis is D-2's; "refused" is the `Err`.
- **The advisor's three comment texts**: true. `N2: yes`, `N3: yes` and `N4: yes` are in the block (ii) file dated 2026-12-05. The labels are unchanged. Every other operator string in `CommandBar.tsx` keeps its mark, `commandFieldMore`, `aria-label` and `placeholder` among them.
- **W11 New**: true. **AB11 New**: true.
- No clause of the architect's two comments is untrue, so no §31 words are needed.

## 6. N6 outside the engine
**None** in code, tests or fixtures.
- **What I searched:**
  - Grep over the whole of D:/wt/gn2, which respects .gitignore, for `NaN coordinate|WKB's empty Point|empty-Point` and for `a Point with a|WKB writes|placeholder\] a Point` (state/ excluded);
  - engine/tests for `NaN|P6 placeholder`;
  - frontends/shell/e2e for the strings' selectors and Old fragments.
- **Hits outside the engine and the records:** only walkthrough P7 and KNOWN-LIMITATIONS item 31, both docs, both kept by §2.6 (item 9).
- `engine/tests/point_stream.rs`'s mark assertion covers type-3 and type-4 rows only.

## 7. The byte check and the mutations
**The byte check.**
- w-09 runs w-03-texts.mjs, which:
  - compares the sat script at base with the same file at 1b044372, byte-equal (228034 bytes);
  - finds the six `Replacement words:` lines, which must equal the form's leads exactly;
  - cuts the spans and removes a leading mark once;
  - checks the byte counts and the single U+2014;
  - copies the five advisor fences from the ruling and requires each to equal a fence in the form;
  - builds the architect's description comment with Amendment 1's sentence, found exactly once.
- Steps 2 to 5 then compare the product literals, the test literals, the absence of Old fragments, and the comments and walkthrough spans. w-10b: 23 PASS, BYTECHECK ALL PASS.
- **Why w-10 failed.** Step 5's normaliser replaces each line break together with the next line's leading `//` or `*` by one space. That removed the `// ` at the start of the wkb comment in the normalised file, while the text it searched for (the form's fence) still began with `// `. The fix (`slice(3)`) drops only that marker. The worker's explanation holds.
- Step 4 uses the worker's own fragment list, not the span check's. My own Grep at H over frontends/shell and engine for the Old fragments found none in the twelve files.

**The mutations.** All six are as predicted at head 3dc446a6, and every file was restored by sha256.

| id | must-fail test and where it failed | stay-green tests |
|---|---|---|
| M-N2 | RB12a, × at "the ask's line is the sitting script's words" | RB12b, c, e, f ✓ |
| M-N3 | hint test, × at Select's `toBe` | the other two ✓ |
| M-N4 | RC-UNKNOWN, × at its line 307 (the equality with the New) | RC8, RC8 case b, UC1 ✓ |
| M-N5 | R2, × at its `toBe` | R1 ✓ |
| M-EXT | the new test, × at its line 71 | the four tests of main ✓ |
| M-N6 | PE-4 `assert_eq!` panicked at line 1071 of engine/src/wkb.rs (rc 101) | `each_unreadable_point_row_…` ok |

No record calls a verify-mutation run an observation of a mutation.

## 8. Declared unchanged (§5)
None changed.

## 9. Suites, e2e README, walkthrough P7 and KNOWN-LIMITATIONS
- All four are out of the piece.
- None is made untrue by H. The one e2e README hit, "click inspects", describes E-DBLCLICK's behaviour.
- P7 (c) lists the NaN refusal among the strings to read. Its outcome column ends the mark once the human gives the wording, and the human did (N6).
- KNOWN-LIMITATIONS item 31 stays true: the row stops the stream by name.

## 10. Block-on-sight (§8)
**None seen.** On item 5, the bytes equal the sat script's spans. The method used to write the product files rests on the worker's report: no write script was named to me.

## 11. Posture
- **(a) docs/09 (Security and Privacy): changes nothing.** These are string literals and comments; the N6 detail carries no path or user data.
- **(b) ADR-019/020: changes nothing.** No protocol, kernel or terminal-shape change.
- **(c) Page calls: changes nothing.** No Tauri command and no `capabilities/` file changed.

## 12. Findings
1. **D-1 reach: cannot say.**
   - Place: `App.tsx` `handleExportRunning`, `confirmOpen` and `answerOpenAsk`; `PublishPanel.runExport`; commands.rs `binding_publish_export`; publish.rs `run_export`; kernel `run_inner`.
   - Class: Evidence. Before the merge: yes (invalidator 2).
   - Not words only: it goes to the advisor unreworded, and no words are proposed.
2. **D-1 understates the edge.**
   - In the same edge, clause (e) also misstates. B, the replaced dataset, has no export: when a later open replaces it, `selectClosable` closes it at once, before A's export ends.
   - The Old carried the same clause ("the open dataset is closed once the export has ended"), so the piece does not add it.
   - Place: form §5 D-1; `workspaceState.ts` `admit` and `selectClosable`.
   - Class: Evidence, going to the advisor with finding 1. Before the merge: yes. Not words only for the gate; no words are proposed.
3. **The line split in the record is wrong.**
   - worker-report.md line 1 says, verbatim: `+61/-15 over 12 files`. numstat.txt gives 54 insertions and 22 deletions. The total of 76 and the ceiling are unaffected.
   - Class: Evidence (a count the evidence does not support). Before the merge: yes.
   - Words only, and not the human's wording. Replacement words for the PR body and any filed record: "+54/-22 over 12 files (76 changed lines, numstat)". The worker applies them with no re-gate.

**Observations (not findings).**
- w-15-fmt2.log is empty, so the fmt exit code rests on the worker's word. Lines 304 and 1071 of wkb.rs run past 100 columns. CI's Rust fmt run settles this.
- If N2 changes by finding 1, W11's New span follows it.

**Files read.**
- D:/wt-data/gn2-g1-1215/ref/: round.diff, numstat.txt and worker-report.md (whole); SIZES.txt.
- D:/wt-data/gn2-build-1215/w/:
  - w-03-texts.mjs, w-09-bytecheck.mjs, w-10-bytecheck.log, w-10b-bytecheck.log, w-18-mut.mjs, w-20-mut-a.log, w-21-mut-b.log and w-15-fmt2.log (whole);
  - w-19-M-N2, N3, N4, N5, EXT and N6 logs (by Grep).
- D:/wt/gn2, read whole:
  - the form;
  - OpenDuringExportAsk.tsx, clickEffect.ts and stepRecorder.ts.
- D:/wt/gn2, read in part:
  - App.tsx: `applyFilter`, `handleApplyFilter`, `handleRecovered`, the export block, `reissue`;
  - PublishPanel.tsx: `ExportRunReport`, `runExport`;
  - publish/client.ts: `publishExport`, `publishCancel`;
  - commands.rs: `binding_publish_export`, `binding_publish_cancel`;
  - src-tauri publish.rs: `export_with_progress`, `run_export`;
  - kernel/src/publish/mod.rs: `run`, `run_inner`, `CancelWatch`;
  - kernel/src/skp.rs: the describe `extent`;
  - AdmissionPanel.tsx: `handlePick`, `requestPick`;
  - RecoveryOffer.tsx: the component;
  - workspaceState.ts: `admit`, `selectClosable`;
  - candidateArmSession.ts: `reissueUnrestricted`;
  - wkb.rs: `push_wkb`, PE-4;
  - point_stream.rs: S-P2;
  - MANUAL-WALKTHROUGH.md: P7;
  - KNOWN-LIMITATIONS.md: item 31.
- By Grep only: commandDraft.ts, CommandBar.tsx, WorkingCanvas.tsx, the e2e folder and README, the ADV-2026-12-06-14 draft, the block (ii) and (iii) files, and docs/09's title.

**Paths needed and not given.**
- The tauri dialog plugin's source, which settles whether the Save picker is modal. That leaves D-1's picker lead open.
- The worker's script that wrote the product files, which leaves the copy method of §8 item 5 unshown.

**Departures.**
- The first line appends the branch and commit after the brief's form (Round 25 item 2).
- One Grep, over the publish folder with 25 lines of context, overflowed. The harness saved its output to a file under <profile>, and I did not open it.

REPORT PATH: state/consults/gates/2026-12-15-strings-g-n2-n2-to-n6-and-the-extent-row-build-architect.md

No call was refused.
