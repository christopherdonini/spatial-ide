# The strings piece G-N2 (strings-g-n2-n2-to-n6-and-the-extent-row): the architect's first draft of the full form, at main 4a517459

*Filed by the custodian. The architect's report (Opus), a draft and no ruling, read in a worktree at main 4a5174594b4d3d6f80239a972a0ab7684463a44b. By the facts script its first call was at 2026-12-15T04:00:19.128Z and its last at 2026-12-15T04:11:07.030Z, on claude-opus-5-5 alone, its calls Read 109, Grep 164, SubagentHandback 1; the script lists no call into the main checkout. Received before 2026-12-15T04:12:26Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (24918 bytes, sha256 cd7a6e41a1d6ab67595ba6366c419f645d25538ae3dfb09b1c78eefbfd0b8906). Its quoted Old lines, its New texts and the human's lines are checked by script in the span check beside it (`state/consults/2026-12-15-the-strings-piece-g-n2-the-span-check-at-4a517459-by-the-custodians-script.md`). Its departures are in its own words under its heading for them. Its open points go to the advisor once, with the span check, before any form is committed (ADV-2026-12-06-40 item 3; ADV-2026-12-12-08 item 1).*

---

G-N2 DRAFT AT 4a517459: strings 6; untrue clauses 0; places on main 12; open points 6; full form: yes; split: no

(Verdict, under §22: no Correctness or Evidence block. The head 4a517459 is the brief's commit, read in D:/wt/read-gn2-1215. I ran no git command, so it is not confirmed by git. Every "line N" below is a line at that read.)

## Section 0. The strings

Common facts, for all six blocks:
- **The filed answers.** The human's answers for N2 to N6 are in `state/directives/2026-12-05-the-humans-answers-at-the-sitting-of-2026-12-05-block-ii.md`, lines 8 to 12. Each reads, verbatim, `N<n>: yes`.
- **The Extent row's answer.** It is in block (iii), the file `state/directives/2026-12-06-the-humans-answers-at-the-sitting-block-iii.md`. I did not open that file. The evidence-reader's part 2 places "A3: yes" at its line 7 (see open point 6).
- **The source of the New words.** Every New below is byte-copied from `state/drafts/sitting-script-2026-11-24.md`, the script that sitting read. The brief named the 10-23 script. The two scripts' words are the same for N2, N4, N5 and N6. They differ only in N3's Select line (open point 1). Only the 11-24 script has the Extent row.
- **Marks.** Per OPEN-5 (a) (ADV-2026-12-12-08 item 2, already answered), a "yes" settles a string with no mark. So the New text is the script's words without their leading `[P6 placeholder] `. The span check's script removes that prefix and nothing else.
- **Apostrophes and quotes.** None of the six New texts holds an apostrophe or a double quote. N6's Old holds one U+0027 ("WKB's"), and the New has none. The Extent New holds one dash. I read it as U+2014, as main's Old has it, but did not check the code point; the span check's script states it.

### N2, the ask (`frontends/shell/src/feature/OpenDuringExportAsk.tsx`, `OpenDuringExportAsk`, `<p className="open-during-export-text">`)

**Old, lines 40 and 41, verbatim.** It is JSX text across a line break, so it renders joined by one space:
```text
        [P6 placeholder] An export of the open dataset is still running. Keep exporting, and the new dataset is not opened. Cancel the export and go on, and the
        export is asked to stop and the new dataset is opened; the open dataset is closed once the export has ended.
```

**New, verbatim from `state/drafts/sitting-script-2026-11-24.md`, line 157.** The full line holds the prefix `[P6 placeholder] `, which goes. The New is:
```text
An export of the open dataset was running when this open was asked for. Keep exporting, and the new dataset is not opened. Cancel the export and go on, and an export still running is asked to stop and the new dataset is opened if its open is admitted; the dataset it replaces is closed once the export has ended.
```

Span fragments, verbatim (each on one source line, no mark):
- `An export of the open dataset is still running.`
- `export is asked to stop and the new dataset is opened; the open dataset is closed once the export has ended.`

### N3, the tool hints (`frontends/shell/src/feature/ToolSwitch.tsx`, `TOOLS`; the template in the line that renders each tool's hint)

**Old, lines 22 and 23, verbatim:**
```text
  { tool: "navigate", action: "tool.navigate", click: "a click inspects the feature." },
  { tool: "select", action: "tool.select", click: "a click changes the selection, by the mode." },
```

**The template, line 85, verbatim:**
```text
              {`[P6 placeholder] ${entry.label} (${entry.bareKey?.letter.toUpperCase()}): ${click}`}
```

**New, verbatim from `state/drafts/sitting-script-2026-11-24.md`, line 170:**
- Navigate: `a click on a feature inspects it, unless a feature is pinned.`
- Select: `a click on a feature applies the mode to the selection.`

The 10-23 script, line 362, gives a second candidate for Select, verbatim: `a click on a feature changes the selection, by the mode.` That makes **open point 1**. I choose nothing.

The template's mark goes under OPEN-5 (a), as follows:
- The labels are the human's, per ToolSwitch.tsx line 18.
- The key letter is a fact.
- The click lines are now settled.

Span fragments, verbatim: `click: "a click inspects the feature."` · `click: "a click changes the selection, by the mode."`

### N4 (`frontends/shell/src/command/CommandBar.tsx`, `COMMAND_UNKNOWN_NOTE`)

**Old, line 37, verbatim:**
```text
export const COMMAND_UNKNOWN_NOTE = "[P6 placeholder] No command has that name. Type ? for the list.";
```

**New, verbatim from `state/drafts/sitting-script-2026-11-24.md`, line 174.** The prefix goes:
```text
No command matches that. Type ? for the list.
```

Span fragment, verbatim: `No command has that name. Type ? for the list.`

### N5 (`frontends/shell/src/workspace/stepRecorder.ts`, `noticeText`)

**Old, line 85, verbatim:**
```text
    : `${applied} It was not sent to the session history: ${report.waiting} earlier changes are still waiting to be sent.`;
```

**New, verbatim from `state/drafts/sitting-script-2026-11-24.md`, line 180.** It has no mark. It replaces the template tail after `${applied} `:
```text
It was not sent to the session history: ${report.waiting} earlier changes are still waiting to be sent or answered.
```

`${report.waiting}` is the code's own interpolation, present in the Old. It is not a placeholder mark.

Span fragment, verbatim: `earlier changes are still waiting to be sent.`

### N6 (`engine/src/wkb.rs`, `PointBuilder::push_wkb`)

**Old, line 303, verbatim:**
```text
                "[P6 placeholder] a Point with a NaN coordinate (WKB's empty Point) was met".into(),
```

**New, verbatim from `state/drafts/sitting-script-2026-11-24.md`, line 185.** The prefix goes:
```text
a Point with a NaN coordinate was met (WKB writes an empty Point with NaN coordinates)
```

The New holds no `"` and no `\`, so it is a plain Rust literal.

Span fragment, verbatim: `a Point with a NaN coordinate (WKB's empty Point) was met`

### The Extent row at A3 (`frontends/shell/src/admission/DescribeSummary.tsx`, `DescribeSummary`, the `<dd>` after `<dt>Extent</dt>`)

**Old, lines 53 and 54, verbatim.** It is JSX text, rendered joined by one space. It is unmarked:
```text
          not established at open — the canvas fits to features as they stream in (a
          dataset-extent operation is not part of this build)
```

**New, verbatim from `state/drafts/sitting-script-2026-11-24.md`, line 244:**
```text
not established at open — the map fits itself to the first features that arrive after an open, and again after an Apply or a Clear; a reopened project shows the view it was saved with, when that view applies (a dataset-extent operation is not part of this build)
```

Span fragment, verbatim. It sits within line 53; the line break falls after `(a`: `the canvas fits to features as they stream in`

## Section 1. Each clause of each New against main's code

Untrue: none. Two clauses are "cannot say" (N2 (a)'s edge and N6's parenthesis). One clause is true but names only some of the cases (Extent (c)). They are named below for the advisor (ADV-2026-12-12-08 item 3). No words are proposed.

### N2

| clause | verdict | file and symbol |
|---|---|---|
| (a) "An export of the open dataset was running when this open was asked for" | **True** for a run of the dataset on the map. **Cannot say** for one edge, below. | `App.tsx` `confirmOpen` asks only while `exportRunsRef.current.size !== 0`; `handleExportRunning` binds the run to `admittedDatasetRef.current`. |
| (b) "Keep exporting, and the new dataset is not opened" | True | `answerOpenAsk` answers false; `AdmissionPanel` `runAdmitPath` returns `null` before any state change. |
| (c) "an export still running is asked to stop" | True. It claims nothing of runs already ended. | `answerOpenAsk` calls `run.cancel()` over the ask's runs and the standing ones. |
| (d) "the new dataset is opened if its open is admitted" | True: a refused open admits nothing. | `runAdmitPath` |
| (e) "the dataset it replaces is closed once the export has ended" | True | `workspaceState.ts` `admit` drops the view consumer; the export consumer is released when `ended` resolves; then `selectClosable` and `closeDataset` in `App.tsx`. |

The edge in (a), named for the advisor:
- `exportRunsRef` keeps a run until its `ended` resolves.
- Suppose a "Cancel the export and go on" has replaced dataset A with B, and A's run has not ended yet. A further open asked in that window shows the ask. The run is A's, not the open dataset B's.
- How long that window lasts was not measured (open point 2).
- The ask is also shown for a Recover of an earlier session (`RecoveryOffer.tsx` `recover`, through `runAdmitPath`). That is still "this open", so it stays true.

### N3 (the 11-24 words)

**Navigate, "a click on a feature inspects it, unless a feature is pinned": true.**
- `feature/clickEffect.ts` `clickEffect` keeps the pin when one is set.
- Otherwise it sets the inspected feature (`inspect.set`).
- A click on nothing, below the pick resolution, or after the session ended is not a click on a feature. Both scripts read it that way.

**Select, "a click on a feature applies the mode to the selection": true.**
- `clickEffect` always dispatches `selection.apply` with the mode on a feature click.
- `workspace/selection.ts` `applySelectionMode` applies it. Its no-change cases (replace on the sole member, add when present, remove when absent) and the ceiling refusal are outcomes of applying the mode, so they make no clause untrue.
- The 10-23 candidate "changes the selection" would be untrue in those no-change cases.

### N4

"No command matches that": true.
- `command/commandDraft.ts` `resolveDraft` returns `unknown-command` in two cases: for a `/word` followed by text when no entry that takes a condition has that word, and when no entry's word starts with the text.
- `CommandBar.tsx` `noteFor` shows `COMMAND_UNKNOWN_NOTE` for `unknown-command`.

"Type ? for the list": true. `?` resolves to the help listing every entry (`resolveDraft`).

### N5

"was not sent to the session history": true. The report fires when `waiting.length >= MAX_PENDING_STEP_RECORDS` (`stepRecorder.ts`).

"${report.waiting} earlier changes are still waiting to be sent or answered": true.
- `waiting` holds the head, which has been sent and awaits its answer, and the rest, which are unsent.
- At the ceiling the count is 64.

### N6

"a Point with a NaN coordinate was met": true. The test is `x.is_nan() || y.is_nan()` (`PointBuilder::push_wkb`, line 300).

"(WKB writes an empty Point with NaN coordinates)": **cannot say from the code.** It is a format fact about WKB, which no code here proves (the 11-24 script's task 5 says the same). It no longer calls every NaN Point empty, so the Old's over-reach is gone.

Under the Round 7 ruling's operator-text rule, it states an engine fact and no other module's consequence.

### Extent

(a) "not established at open": true. Describe gives `extent: { basis: "not-established-at-open", value: null }` (`kernel/src/skp.rs`, the describe builder; C1).

(b) "the map fits itself to the first features that arrive after an open": true.
- `WorkingCanvas` remounts per dataset with `hasAutoFitRef` false.
- `pushBatch` and `pushTileBatch` fit once, to the first batch that has an extent.
- Clause (d) names the saved-view exception.

(c) "and again after an Apply or a Clear": **true, but it names only some of the cases.**
- `App.tsx` `applyFilter` calls `resetFitForNewGeneration` on an issued outcome only.
- A change of filter card that the app sends, and a refused Apply's re-issue, also leave the canvas waiting to fit (`resetFitForNewGeneration`'s doc).
- A refused Apply by itself does not refit.
- Colour by keeps the camera.
- The sentence does not say "only" (open point 3).

(d) "a reopened project shows the view it was saved with, when that view applies": true. `applyView` sets `hasAutoFitRef`; `VIEW_NOT_APPLIED` covers the other case (`reopenNotices.ts`).

(e) "a dataset-extent operation is not part of this build": true. No describe or command path gives an extent.

## Section 2. The places G-N2 changes

### Product

| place | change |
|---|---|
| `OpenDuringExportAsk.tsx` | the two-line text becomes the N2 New. The JSX text may wrap; the byte check reads the rendered `textContent`. |
| `ToolSwitch.tsx` | lines 22 and 23 become the N3 New; the template on line 85 loses `[P6 placeholder] `. |
| `CommandBar.tsx` | line 37's literal becomes `"No command matches that. Type ? for the list."` |
| `stepRecorder.ts` | the line 85 tail |
| `engine/src/wkb.rs` | the line 303 literal |
| `DescribeSummary.tsx` | the Extent `<dd>` |

### Comments that become untrue

The Old of each is verbatim. The New of each is a draft in the architect's words, not the human's, and each clause is checked.

**`OpenDuringExportAsk.tsx`, line 11.**
- Old: `Its explanatory line is a P6 placeholder; the two labels are the form's.`
- New: `Its explanatory line was approved at the sitting of 2026-12-05 (N2); the two labels are the form's.`
- Check: the block-ii line `N2: yes`, and the labels are unchanged. True.

**`ToolSwitch.tsx`, line 18.**
- Old: `the lines are P6 placeholders.`
- New: `the two click lines were approved at the sitting of 2026-12-05 (N3).`
- Check: the block-ii line `N3: yes`. True.

**`CommandBar.tsx`, line 22, its last sentence.**
- Old: `Every operator string is a P6 placeholder.`
- New: `` Every operator string is a P6 placeholder except `COMMAND_UNKNOWN_NOTE`, approved at the sitting of 2026-12-05 (N4). ``
- Check: lines 32 to 41, 205 and 206 keep the mark. True.

**`wkb.rs`, line 301.**
- Old: `// WKB's empty-Point convention. It is refused, never drawn, dropped or skipped.`
- New (open point 4): `// A NaN in either coordinate (WKB writes an empty Point with NaN coordinates). It is refused, never drawn, dropped or skipped.`
- Check: "either coordinate" matches the `||` test, and "refused" matches the `Err` return. The rest is main's, unchanged.

### Tests that pin the strings now

- **`ToolSwitch.test.tsx`,** "states in one line what a click does in each tool, and each button points at its own line": both hint literals change.
  - Its RECORDED MUTATION comment (lines 63 to 66) is a record at a commit and stays.
- **`stepRecorder.test.ts`,** the R2 `toBe` (line 62): the literal becomes `"Filter applied. It was not sent to the session history: 64 earlier changes are still waiting to be sent or answered."`.
- **`wkb.rs`,** `a_point_with_a_nan_in_either_coordinate_is_refused` (PE-4).
  - Its `starts_with("[P6 placeholder] ")` fails once the mark goes. It becomes an equality with the N6 New for all four cases.
  - Its doc (lines 1054 to 1060) records an observation and stays.
- **No test pins N2, N4 or the Extent row.**

### Tests the piece adds or changes

- **N4,** `App.command.test.tsx`: a new test. Enter on `/zzz`, and on `/layers x`, shows `.command-note` equal to `COMMAND_UNKNOWN_NOTE`, and that constant equals the New. This test is added so that the string's place has a test.
- **N2,** `App.selection.test.tsx`: RB12a gains one assertion that the `.open-during-export-text` text equals the N2 New.
- **Extent,** `DescribeSummary.test.tsx`: one assertion that `rows()`'s `Extent` equals the New.

### Stay, with the reason

- **`App.selection.test.tsx`,** lines 370 to 373: the name of test RB2, and a recorded mutation. Neither is the N3 string.
- **`console/surfaceRegistry.ts`,** line 359: the `mode.set` console statement, another string.
- **`engine/tests/point_stream.rs`,** S-P2: its mark assertion is for the type refusals, not NaN.
- **`App.command.test.tsx`** and **RB12a to RB12g:** they pin the ask by class.

### N6: does the engine's text reach the page or the wire?

It reaches both. All of the following is paraphrase of the code:
- `EngineError::Wkb(d)` displays as `wkb: {d}`.
- `kernel/src/skp.rs` `error_of` gives it the code `engine.wkb`.
- `terminal_detail_of` puts code and message into the data-plane terminal detail, which is an existing String with no schema change.
- On the shell side, `formatTerminalRefusal` strips the `engine.<code>: ` prefix.
- On the baseline arm, `App.tsx` `onFailureTerminal` raises the condition `stream <kind>: wkb: …`, and `tableSource.ts` sets the Table's refusal.
- On the candidate arm, a tile terminal is only logged (`candidateArmSession.ts` `onTerminal`).

No fixture or suite holds the NaN text.

### Suites

No suite under `frontends/shell/e2e/` holds any G-N2 Old. My search over every tracked path outside `state/` and `governance/` returned only the hits named above. `selection.mjs` E-ASK uses the ask's classes. Per the human's 2026-10-31 direction (item 4), as the 11-03 draft's OPEN-7 recommended, E-ASK runs at the build head.

### Walkthrough (`frontends/shell/MANUAL-WALKTHROUGH.md`)

Rows are edited in place, and no result log is touched. These are not the human's wording.

**W11, line 1886, its last sentence.**
- Old, verbatim: `Three [P6 placeholder] strings are untrue in ordinary use and are to be read at this sitting: the ask's still-running clause (untrue once the run ends while the ask stands), the ask's new-dataset-opened clause (untrue for a refused open) and the tool switch's click-inspects clause (untrue while a feature is pinned).`
- New (draft): `The ask's line and the tool switch's two click lines carry the words approved at the sitting of 2026-12-05 (N2, N3), with no mark.`
- Check: true after the piece.

**AB11, line 2001, expected outcome.**
- Old, verbatim: `Record the wording you approve or replace. Every one starts with [P6 placeholder] except the command labels and words, and stays a placeholder until then.`
- New (draft): `Record the wording you approve or replace. Every one starts with [P6 placeholder] except the command labels and words and the line for an unknown command (approved at the sitting of 2026-12-05, N4), and stays a placeholder until then.`
- Check: AB11 lists "an unknown command", which is N4. After the piece it alone of those lines has no mark. True.

**Stay:**
- A3, line 162: it quotes the row's start, which stays.
- P7, line 1697: it names "a NaN coordinate" only.

### KNOWN-LIMITATIONS

None changes. Item 31 is the human's wording ("An empty Point (WKB's NaN coordinates)"). It does not quote N6 and stays true. The lines at 224, 443 and 447 hold no Old and stay true.

### Mutations

| id | module | mutation | caught by |
|---|---|---|---|
| M-N2 | shell | the N2 Old restored | RB12a's new text assertion |
| M-N3 | shell | the 10-23 Select words in `TOOLS` | the ToolSwitch hint test |
| M-N4 | shell | the N4 Old restored | the new App.command test |
| M-N5 | shell | ` or answered` dropped | R2 |
| M-EXT | shell | the Extent Old restored | the new DescribeSummary assertion |
| M-N6 | engine | `(WKB's empty Point)` restored in the literal | PE-4's equality |

Each mutation is observed at the build commit (Round 25 item 2). No `verify-mutation` run is called an observation.

### Estimate and shape

- **Size:** 12 files, about 80 to 95 changed lines.
- **Proposed ceiling:** 130 lines over 12 files.
- **The 12 files:** the 6 product files, the 5 test files (ToolSwitch.test, stepRecorder.test, App.command.test, App.selection.test, DescribeSummary.test) and the walkthrough. `wkb.rs` holds its own test.
- **One piece.** ADV-2026-12-06-40 item 2 makes it a full form across the engine and the shell, and main gives no reason to split it.

## Section 3. Security posture

- **docs/09:** changes nothing. Text only; no input, file or privilege path changes.
- **ADR-019 and ADR-020, how a consumer is admitted:** changes nothing. The N6 text rides the existing terminal String, with no schema and no consumer path change, and nothing crosses MCP (docs/10).
- **The page's commands and `capabilities/`:** changes nothing. No command or capability file is touched.

All three are expected readings. I did not open docs/09, ADR-019, ADR-020 or `capabilities/`. The build gates confirm.

## Section 4. The twin

`release/v0.2` is expected to hold the same six Olds. The evidence-reader's part 2 read the same hits at 2e3cb4a0, and the custodian's table says "same files and hits as main". I did not read release/v0.2.

Its W11 and AB11 rows, and its code for the Extent clauses (saved view, card change), must be checked on that branch's own code. ADV-2026-12-14-13's KNOWN-LIMITATIONS item, which is on v0.2 only, overlaps at file level only. The twin is its own node after the merge (ADV-2026-12-06-40 item 5).

## Section 5. Open points

1. **N3, the Select words.**
   - Place: `ToolSwitch.tsx` `TOOLS`.
   - Choices: (a) the 11-24 words "applies the mode to the selection"; (b) the 10-23 words "changes the selection, by the mode".
   - Recommend (a): it is the script the 2026-12-05 sitting read, and (b) is untrue in `applySelectionMode`'s no-change cases.
2. **N2 (a)'s edge: a run of a replaced dataset still ending.**
   - Place: `App.tsx` `exportRunsRef` and `confirmOpen`.
   - Choices: (a) the build gate establishes whether ordinary use reaches it; if not, name it in the ask's source comment; if so, it goes to the human through the advisor; (b) take it to the human now.
   - Recommend (a).
3. **Extent (c) names only some cases** (a card change sent, a refused Apply's re-issue, no refit for a refused Apply or for Colour by).
   - Choices: (a) name them in `DescribeSummary.tsx`'s source comment; (b) leave them unnamed.
   - Recommend (a). The words would be the worker's, read at the gate.
4. **The `wkb.rs` source comment at line 301.**
   - Choices: (a) the drafted rewording in section 2; (b) keep it.
   - Recommend (a): the Old comment calls a one-NaN Point "WKB's empty-Point convention", the same over-reach as N6's Old.
5. **W11 and AB11 New words, and the three header comments.**
   - Choices: (a) adopt the drafts in section 2; (b) the advisor's own words.
   - Recommend (a).
6. **The Extent row's authority.**
   - The brief places it with the block (ii) answers, but its "yes" is in block (iii), which I did not open.
   - Recommend: the form cites the block-iii file's A3 line by its prefix, and the custodian's span check confirms it by script.

## Files read

All in D:/wt/read-gn2-1215.

**Directives and records:**
- the 2026-12-05 block-ii answers;
- ADV-2026-12-06-40, ADV-2026-12-12-08, ADV-2026-12-12-07 and ADV-2026-12-06-34 (its filed directive);
- the ADV-2026-12-06-14 draft;
- the custodian's strings table (2026-12-06);
- the evidence-reader's part 2;
- `state/drafts/sitting-script-2026-10-23.md`;
- `state/drafts/sitting-script-2026-11-24.md`;
- `state/consults/2026-11-03-sitting-wording-n1-to-n7-pieces-architect-draft.md`;
- the advisor drafts ADV-2026-12-14-02, -07 and -13;
- `governance/forms/frontends/G-Y4-CURRENT-VIEW-REASON-PREREGISTRATION.md`, for the form's shape.

**Code, read in full or by narrowed Grep:**
- shell feature, command and workspace: `feature/OpenDuringExportAsk.tsx`, `feature/ToolSwitch.tsx`, `feature/ToolSwitch.test.tsx`, `feature/clickEffect.ts`, `command/CommandBar.tsx`, `command/commandDraft.ts`, `command/commandDraft.test.ts`, `workspace/stepRecorder.ts`, `workspace/stepRecorder.test.ts`, `workspace/selection.ts`, `workspaceState.ts`;
- shell admission, canvas and the rest: `admission/DescribeSummary.tsx`, `admission/DescribeSummary.test.tsx`, `canvas/WorkingCanvas.tsx`, `App.tsx`, `App.selection.test.tsx`, `App.command.test.tsx`, `App.save.test.tsx`, `console/surfaceRegistry.ts`, `RecoveryOffer.tsx`, `FilterPanel.tsx`, `AdmissionPanel.tsx`, `reopenNotices.ts`, `tableSource.ts`, `candidateArmSession.ts`;
- engine and kernel: `engine/src/wkb.rs`, `engine/src/error.rs`, `engine/src/stream.rs`, `engine/src/envelope.rs`, `engine/src/lod.rs`, `engine/tests/point_stream.rs`, `kernel/src/skp.rs`;
- documents and suites: `frontends/shell/MANUAL-WALKTHROUGH.md`, `KNOWN-LIMITATIONS.md`, `frontends/shell/e2e/selection.mjs`.

## Paths needed and not given

- `state/directives/2026-12-06-the-humans-answers-at-the-sitting-block-iii.md`: the Extent row's "yes".
- docs/09, ADR-019, ADR-020 and `capabilities/`: for the posture.
- release/v0.2: the twin.
- Whether an `OpenDuringExportAsk` or `CommandBar` unit-test file exists. I did not look.

## Departures from the brief

- I read `state/drafts/sitting-script-2026-11-24.md`, which was not named, because it is the script that was sat.
- I read code beyond the named files while following the strings' paths ("what you need to follow from there"): `kernel/src/skp.rs`, `App.tsx`, `WorkingCanvas.tsx`, `workspaceState.ts`, `workspace/selection.ts`, `RecoveryOffer.tsx` and `FilterPanel.tsx`.
- Two Grep results were too large and the tool saved them under the profile folder. I did not open them and narrowed the searches instead.
- I ran no git command, so the head is the brief's.

REPORT PATH: state/drafts/2026-12-15-g-n2-n2-to-n6-and-the-extent-row-architect-draft.md

No call was refused.
