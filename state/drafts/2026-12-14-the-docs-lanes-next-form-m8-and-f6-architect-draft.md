# The docs lane's next form (walkthrough row M8, F6 and its family, G-N1's three leads): the architect's draft

*Filed by the custodian. The report of the architect (Opus), the draft of the docs lane's next form under ADV-2026-12-14-01 item 3, ADV-2026-12-13-22 item 5 and ADV-2026-12-13-28 item 6, with G-N1's three leads offered as open points; by the facts script its first call was at 2026-12-14T18:21:26.184Z and its last at 2026-12-14T18:29:15.671Z, on claude-opus-5-5 alone, its calls Grep 40, Read 42, SubagentHandback 1; none into the main checkout. Received before 2026-12-14T18:30:38Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (28994 bytes, sha256 f00c4b2eca44d9f814b64fdacf2811c3f015ca78d5cb3025e0ba96a35afb2cc4). Nothing is changed. A draft, not a gate verdict. It goes to the advisor once before any form is committed; no PLAN node is made for it before the ruling.*

---

DOCS LANE FORM DRAFTED AT main 686e8f91: places 10; untrue clauses 9; files 5; lines about 21; open points 10
Read at: main @ 686e8f914d1b4972c2b629d816e6af561bfecf6f (D:/wt/read-twin-gad-1214, read only), with release/v0.2 @ 4c7f9dd553866f8291b9780634bd23f614168ed1 (D:/wt/read-twin-gn1-1214) read for the fact in §4 only. I ran no git command, so both commits are the brief's.

The architect's draft. It is not the human's words and not the advisor's. Every New below is my wording unless I say otherwise. Every Old marked verbatim was copied from my Read output at the commit above, and the filing script copies it again from the file and counts it once.

---

# Docs lane: walkthrough row M8, F6 and its family, and G-N1's three leads (preregistration draft)

## Header

- **Authority.**
  - ADV-2026-12-14-01 item 3: M8's Old and New go to the advisor in the docs lane's next form, with F6.
  - ADV-2026-12-13-22 item 5 and ADV-2026-12-13-28 item 6: F6 goes to the docs lane.
  - The G-N1 build architect's leads (i) to (iii) (`state/consults/gates/2026-12-14-strings-g-n1-filter-scope-sentence-build-architect.md`, "Leads"; G-N1 form Amendment 3 item 8). The advisor has not yet ruled whether they join this piece (open points 6 to 8).
  - PLAN node: for the custodian to name.
- **Grounds.** Architecture (ADV-2026-11-18-02 item 2 (b)). I have to judge whether each clause is true against main's publish, export and e2e code.
- **Base.** Main at the form's commit. Every place below was read at 686e8f91. Product code is unchanged since then, according to the brief.
- **Order.** Form on main, then the gates of §9, then the build. No code comes before the form.

## §1. May and may not claim

- **May claim:**
  - M8 describes main's export flow.
  - Each changed comment in `source-watch-idle.mjs` states what differs from `source-changed.mjs`.
  - The doc of `filter_scope_sentence` names the summary, not a payload.
  - If ruled in: the e2e README's export-view sentence and KNOWN-LIMITATIONS item 8's Whole dataset clause are true at the refused-summary case.
- **May not claim:**
  - any change to code that runs: every `.mjs` and `.rs` change is a comment line;
  - any change to N1, S-26, S-24, OUTCOME_SUMMARY or any other string the app shows;
  - any change to Part G's rows, to M8's header cell, or to any result log;
  - anything about release/v0.2 (no twin is drafted);
  - any run or measurement.

## §2. The places

### Place 1. `frontends/shell/MANUAL-WALKTHROUGH.md`, row M8, its third cell (Expected outcome)

**Old, verbatim** (the whole third cell, between the cell separators):
````text
Reopen `100k-happy-path.parquet` (M4's own dataset — a fresh open, since M7 moved on to `polygons-100k.parquet`) and reapply M6's style if you want the published bundle to carry it. A filter is not carried: with M5's filter applied, the dialog says so (G8). Click **Export interactive map…**, pick a destination, and read the approval dialog in full (Part G's G3). The shaded plain-language sentence names the concrete outcome exactly as G3 describes (e.g. *"This will create a folder named … containing the selected rows as one or more data partitions, the interactive viewer page, and a manifest."*). Type the destination's own final path component and confirm; the dialog closes to a quiet **"Exported."** summary (G5), no duration anywhere. **Dated 2026-12-10:** the above records the packaged v0.1.0 build, which had the dialog. On the build after piece `g3-export-of-a-new-local-folder` the same step reads the summary's outcome sentence before any click (Part G's G2), has no dialog or typed phrase, and ends, after the Save picker's accept (G5), at the same quiet **"Exported."** summary.
````

**Clause by clause against main:**
- "Reopen … a fresh open, since M7 moved on": this is Part M's own order (M4, M7), so it is not a claim about code. It stands.
- "reapply M6's style if you want…": an instruction. Whether a reopen keeps the style: cannot say, because `App.tsx` was not given. The words are conditional and harmless.
- "A filter is not carried": **true**. `PublishScope::to_query` sets `filter: None` (publish.rs).
- "with M5's filter applied, the dialog says so (G8)": **untrue**.
  - Main has no dialog. With a filter active the summary carries the sentence, from `compose_summary` → `filter_scope_sentence`, drawn after `.publish-row-scope` in `PublishControls`.
  - The dated note does not cover this clause.
  - Whether M5's filter is still active after M8's fresh open: cannot say (`App.tsx` not given).
- "Click Export interactive map…, pick a destination, and read the approval dialog in full (Part G's G3)": **untrue**.
  - Main has no approval dialog. G3 on main is the Save picker step.
  - The summary is read before the click (G2).
- "The shaded plain-language sentence names the concrete outcome exactly as G3 describes": **untrue**, because the outcome sentence is G2's, not G3's.
  - "shaded": cannot say. A `.publish-outcome-summary` rule exists in `styles.css`, which was not given and not opened.
  - The retained spans of the "e.g." quote match `OUTCOME_SUMMARY` once its line continuation is collapsed.
  - The elision removes "in the Save picker,", the qualifier of "named".
- "Type the destination's own final path component and confirm": **untrue**. Nothing is typed. `ShellPickerApproval.picked_phrase` is `boundary::confirmation_phrase(&resolved)`, which comes from the picker's answer.
- "the dialog closes to a quiet "Exported." summary (G5), no duration anywhere":
  - "dialog closes" is **untrue**.
  - "quiet "Exported."" is true: `PublishControls`' `succeeded` block has the headline `Exported.` and auto-opens nothing.
  - "no duration" is true: the block shows Rows, Partitions and Details, and `build_millis` is left out.
- **The dated note:**
  - It answers the dialog, the typed phrase, the G2 outcome sentence and the end state for a build after G3.
  - It does not answer the filter clause. The custodian's reading holds.
  - "before any click" is loose. The section is opened with a click on **▸ Export**. The summary comes before any click on **Export interactive map…**.
- **Count.** As written, 5 untrue clauses on main. Read with the dated note, 1 stays uncovered (the filter clause).
- **Rests on others' words, no change proposed:**
  - G8's N1 span is the advisor's words (ADV-2026-12-14-01 item 4), and N1 is the human's.
  - G2, G3 and G5 are cited by row only.
  - M8's first cell (entry 53's ruling) and its second cell stay. Part M's preamble says that M8 to M11 carry that ruling in their headers.

**New (my words; the whole third cell):**
````text
Reopen `100k-happy-path.parquet` (M4's own dataset — a fresh open, since M7 moved on to `polygons-100k.parquet`) and reapply M6's style if you want the published bundle to carry it. If M5's filter is not active after the reopen, apply it again (Part E's E2). With the Export section open (the **▸ Export** disclosure in the Inspector's Layer tab, Part G's G1), read the summary in full before clicking **Export interactive map…** (Part G's G2). With a filter active, the summary carries a filter sentence below its row-scope sentence, under **Current view** and under **Whole dataset** alike (Part G's G8 gives both); the export does not carry the filter under either. Its outcome sentence reads *"<OUTCOME_SUMMARY>"* (`OUTCOME_SUMMARY` in `frontends/shell/src-tauri/src/publish.rs`). Then click **Export interactive map…**, give a new folder name in the Save picker and accept it: the accept is the approval, and nothing else is asked — no dialog and no typed phrase (Part G's G3 and G5). The Export section then shows a quiet **"Exported."** summary (G5), with no duration anywhere. **Dated <date>:** until piece `g3-export-of-a-new-local-folder` this step went through an approval dialog with a typed phrase, as on the packaged v0.1.0 build; this row describes the build after it. Entry 53's ruling, in this row's header, was given on that build; whether it carries over to this surface is the human's, at the sitting (Part G's G10, its dated note).
````
- `<OUTCOME_SUMMARY>` is filled by the filing script from the constant, with the Rust line continuation collapsed. On my read it is "[P6 placeholder] This will create a folder named in the Save picker, containing the selected rows as one or more data partitions, the interactive viewer page, and a manifest."
- `<date>` is `date -u +%F` at the build commit.

**Clause check of the New:**
- "If M5's filter is not active… apply it again": an instruction that holds whatever the reopen does.
- "the ▸ Export disclosure in the Inspector's Layer tab": the doc above `PublishPanel` ("Placed in the Export section of the Inspector's Layer tab"), and G1.
- "read the summary … before clicking": a summary is shown only while `answerIsCurrent`. The button is disabled while `summary === null`.
- "With a filter active, the summary carries a filter sentence below its row-scope sentence, under Current view and Whole dataset alike":
  - `filter_scope_sentence` returns N1 for `ViewportBbox` and S-26 for `WholeFile` when `filter_active`.
  - `PublishControls` renders `filter_scope` after `.publish-row-scope`.
  - True whenever a summary is shown. The refused case is place 9.
- "the export does not carry the filter under either": `to_query`.
- "Its outcome sentence reads…": `compose_summary` sets `outcome_summary: OUTCOME_SUMMARY`, and `.publish-outcome-summary` renders it.
- "the accept is the approval… no dialog and no typed phrase": `ShellPickerApproval` and G3's own sentence.
- "quiet "Exported."… no duration": the `succeeded` block, as above.
- "Dated … as on the packaged v0.1.0 build": this rests on M8's own dated note and on G10's dated note. Cannot say against code, because v0.1.0 was not read.
- "whether it carries over … is the human's, at the sitting": G10's dated note says so.

### Places 2 to 6. F6 and its family, `frontends/shell/e2e/source-watch-idle.mjs`

I checked each pair line by line against `source-changed.mjs`. Neither file has a tab, a trailing space or a CR (Grep counts 0), so the Read text is the bytes.

**Place 2, `appProcesses`.** Old, verbatim:
````text
/** `source-changed.mjs`'s own helper, byte-identical -- see that file's doc comment for why
 * ownership is checked by ExecutablePath/creation time, never the command line. */
````
- The body is **byte-identical**: all 22 lines, `function appProcesses() {` to its closing `}`.
- "see that file's doc comment…": true. Its doc says that ownership is checked by `ExecutablePath` (or creation time), not by the command line, and says why.
- **True. No change.**

**Place 3, `newestSessionLog` (F6).** Old, verbatim:
````text
/** `source-changed.mjs`'s own helper, byte-identical. */
````
- **Untrue.** One line differs, the returned object's last field:
  - here: `      sourceWatchLines: lines.filter((l) => /session ended|session-ended|dataset_session_ended|source.changed|coverage.lost/i.test(l)),`
  - in `source-changed.mjs`: `      sourceChangedLines: lines.filter((l) => /source.changed|session-ended|session ended/i.test(l)),`
- Every other line is identical (24 of 25).
- New (my words, ASCII):
````text
/** `source-changed.mjs`'s own helper but for its last field: this one returns `sourceWatchLines`,
 * whose pattern matches every line that file's `sourceChangedLines` pattern does and also
 * `dataset_session_ended` and `coverage.lost`. */
````
- Clause check:
  - "last field": the differing line is the last property before `};`.
  - "matches every line … does": this regex holds all three of that file's alternatives, with the same `i` flag.
  - "and also": the two added alternatives.

**Place 4, `waitForMountReady`.** Old, verbatim:
````text
/** `source-changed.mjs`'s own mount-readiness gate, byte-identical. */
````
- **Untrue.** The error message differs:
  - here, the second template line ends `(last: ${JSON.stringify(last)}).` followed by a backtick, and the call closes;
  - there, it ends `). ` followed by a backtick and ` +`, and a third line follows: `residentCounts absent means the app predates P3b's counts-only hook -- rebuild the shell.`
- Every other line is identical. `MOUNT_READY_TIMEOUT_MS` is 120_000 in both.
- New (my words, ASCII):
````text
/** `source-changed.mjs`'s own mount-readiness gate, but for its error message, which here ends after
 * the `last` value and leaves out that file's closing hint to rebuild the shell. */
````

**Place 5, `statusStack`.** Old, verbatim:
````text
/** The canvas status stack, split the way an operator reads it -- `source-changed.mjs`'s own
 * helper, byte-identical. */
````
- The body is **byte-identical**: all 14 lines, `async function statusStack(page) {` to `}`.
- The first sentence equals that file's doc.
- **True. No change.**

**Place 6, `FIXTURE_100K`.** Old, verbatim (the comment's last line):
````text
// built the app under test (`source-changed.mjs`'s own `FIXTURE_100K`, byte-identical path).
````
- The two `const FIXTURE_100K = …;` lines are **byte-identical**. The clause is **true, no change**.
- The comment's "the same path every sibling driver uses": cannot say, because the other drivers were not read. It is outside F6.

**Place 7 (found on the way, optional; open point 5).** The header comment near the top, Old, verbatim:
````text
// that file's own top note ("`lib.mjs` carries every primitive it calls, byte-identical").
````
- "top note" is **untrue**. The quoted words are in an inline comment inside `source-changed.mjs`'s S2 step (the block that opens `// S2: settle, …`), not in its top note.
- The quoted span matches that comment byte for byte up to the `;`.
- Whether `lib.mjs` does carry them byte-identical: cannot say (`lib.mjs` not given).
- New (my words):
````text
// that file's own note in its S2 step ("`lib.mjs` carries every primitive it calls, byte-identical").
````

### Place 8. Lead (i): `frontends/shell/e2e/README.md`, "Export view spec", its first paragraph

**Old, verbatim** (the span):
````text
and each prompt's sentence is matched whole against the human's wording.
````
- **Cannot say on my own read**, because `e2e/export-view.mjs` was not given.
- The build architect's report finds it untrue for S-24. `row_scope_sentence`'s doc gives the Current view words as "S-24, a marked P6 placeholder (the advisor's words…, not the human's)", which is consistent with that finding.
- N1 is the human's (the G-N1 form, §0.1).
- New (my words, **conditional on the form gate's read of `export-view.mjs`**):
````text
and each prompt's sentence is matched whole against its wording in the app's source.
````
- The form gate confirms this against `export-view.mjs`, or gives words that are true. The G-N1 form §2.5 and §4.4 say that E-CV compares the summary with the literal it reads from `publish.rs`. That supports the New for N1 only.

### Place 9. Lead (ii): `frontends/shell/src-tauri/src/publish.rs`, the doc of `PublishScope::filter_scope_sentence`

**Old, verbatim** (its five lines):
````text
    /// The payload's `filter_scope`: [`FILTER_SCOPE_SENTENCE`] for the current view with a filter
    /// active, [`WHOLE_FILE_FILTER_SENTENCE`] for the whole file with a filter active, and `None`
    /// without a filter. Decided here, beside [`Self::row_scope_sentence`], so one payload's
    /// two scope sentences come from one `PublishScope`. It changes what is shown, not what is
    /// published: [`Self::to_query`] sends no filter under either scope.
````
- **Not untrue, but a stale name.** "payload" names no type in the publish code. The field is `PublishSummary::filter_scope`, set in `compose_summary`.
- The other clauses are true:
  - both arms, and `None` otherwise;
  - `row_scope` and `filter_scope` both come from `inputs.scope` in `compose_summary`;
  - `to_query` has `filter: None`. `ViewportQuery::all()`'s filter rests on the G-N1 gate, because the engine was not read.
- New (my words): the same five lines, with "payload" replaced by "summary" in lines 1 and 3. Each line keeps its length, because both words have 7 characters.
````text
    /// The summary's `filter_scope`: [`FILTER_SCOPE_SENTENCE`] for the current view with a filter
    /// active, [`WHOLE_FILE_FILTER_SENTENCE`] for the whole file with a filter active, and `None`
    /// without a filter. Decided here, beside [`Self::row_scope_sentence`], so one summary's
    /// two scope sentences come from one `PublishScope`. It changes what is shown, not what is
    /// published: [`Self::to_query`] sends no filter under either scope.
````

### Place 10. Lead (iii): `KNOWN-LIMITATIONS.md` (the root file), item 8

- **The behaviour:**
  - Under Whole dataset with a refused summary, no summary is shown (`summary !== null` guards the block).
  - The page's echo needs `scope === "current"`, so no filter sentence shows. The refusal block shows instead.
  - The button is disabled (`summary === null`), so nothing can be exported.
  - Under Current view with a refused summary, the echo shows N1.
- **Does any document state otherwise?**
  - **Yes, item 8.** It states the Whole dataset sentence with no summary condition, and this case is ordinary use: a whole-dataset export of a source over the reader ceilings, such as M10's `parcels-5gb.parquet`.
  - G8 ("the summary carries") and the `types.ts` doc ("the shown summary carries") are conditional, and true.
- Item 8's words are the advisor's (ADV-2026-12-05-55 item 8; ADV-2026-12-14-01 item 2). Its N1 is the human's and is not touched.
- **Old, verbatim** (the span):
````text
With **Whole dataset** chosen and a filter applied, it shows another sentence, marked **[P6 placeholder]**,
````
- New (my words, for the advisor):
````text
With **Whole dataset** chosen and a filter applied, the summary, when one is shown, carries another sentence, marked **[P6 placeholder]**,
````
- Clause check: `compose_summary` → `filter_scope_sentence`'s `WholeFile` arm; `PublishControls` renders it only inside the `summary !== null` block. The following "its row-scope line" then refers to the summary's, which is true.
- **Not a behaviour finding:** with the button disabled, no export exists for a sentence to describe. I propose no node (open point 8).

## §3. Fixtures

None.

## §4. Tests and mutations

- None.
- Each `.mjs` and `.rs` change is a comment, and no assertion reads these comments. A mutation has no subject.

## §5. Declared unchanged · invalidators

**Declared unchanged:**
- every line that runs in `source-watch-idle.mjs` and `publish.rs`;
- every string the app shows;
- Part G's rows;
- M8's first two cells;
- every result log;
- N1, S-26, S-24 and `OUTCOME_SUMMARY`;
- the rest of item 8 and its comment, unless open point 8 adds a dated sentence.

**Invalidators:**
1. The form gate finds place 8's New untrue against `export-view.mjs`. Its words go to the advisor.
2. A gate finds a New clause untrue. The clause goes to the advisor.
3. Any edit touches a line that runs. That is not words: stop.
4. `source-watch-idle.mjs` stops being pure ASCII. Its own header requires ASCII.

## §6. Instruments

None.

## §7. Declared values and ceilings

- **Ceiling:** at most 40 changed lines over at most 5 files, the form excepted. An overrun is class 8, and this line is never edited to match.
- **Counting:** `git diff --numstat` from the merge base, the custodian's records excepted.
- **The 5 files and the estimate:**

| file | lines |
|---|---|
| `frontends/shell/MANUAL-WALKTHROUGH.md` (M8) | 2 |
| `frontends/shell/e2e/source-watch-idle.mjs` (places 3 and 4, and 7 if ruled in) | 9 |
| `frontends/shell/e2e/README.md` (place 8) | 2 |
| `frontends/shell/src-tauri/src/publish.rs` (place 9) | 4 |
| `KNOWN-LIMITATIONS.md` (place 10, and a dated sentence on its comment if ruled) | 2–4 |
| **total** | **~19–21** |

- M8 and F6 alone come to 2 files and about 9–11 lines.

## §8. Block-on-sight

1. Code before the form is on main.
2. Any line that runs changed in a `.mjs` or `.rs` file.
3. A non-ASCII byte in `source-watch-idle.mjs`.
4. Part G's rows, M8's first two cells, or any result log edited.
5. N1, S-26, S-24 or `OUTCOME_SUMMARY` changed.
6. Item 8 changed beyond place 10's span.
7. A quote marked verbatim that differs from its source.

## §9. Gates and checks

- **Gates:** see open point 1.
  - The form gate reads `e2e/export-view.mjs` for place 8, and `App.tsx` for M8's reopen clauses if the advisor wants them stated rather than given as instructions.
  - The build gates check each New clause by symbol.
- **Checks owed:**
  - the cite check (ADV-2026-12-12-27 item 6), since the walkthrough, KNOWN-LIMITATIONS and the e2e README are touched;
  - the shell's `npm run verify`, since a `.mjs` file is touched, plus `node --check` and the ASCII scan from the file's own header on `source-watch-idle.mjs`;
  - CI's Rust fmt and the shell crate's cargo build and tests, since `publish.rs` is touched (comment only);
  - CI's shell run;
  - `verify:quotes` if the form marks anything verbatim.
- **Posture:**
  - (a) docs/09: **changes nothing**. M8 describes the approval and changes nothing about it; the `publish.rs` change is a doc comment.
  - (b) ADR-019 and ADR-020: **changes nothing**.
  - (c) the page's calls (commands, `capabilities/`): **changes nothing**.

## Release/v0.2, the fact (§4 of the brief)

- **M8** is there, at its own row. Its third cell is byte-equal to main's up to and including "no duration anywhere.", and it has **no** "Dated 2026-12-10" note. So the Old differs from main's.
  - On that branch the dialog still stands (ADV-2026-12-14-01 item 7), so its first half may be true there.
  - Cannot say: release/v0.2's publish code was not read.
- **The five comments** are all there with the same text: `appProcesses`, `newestSessionLog`, `waitForMountReady`, `statusStack` (at other line numbers than main's) and `FIXTURE_100K`. Place 7's line is there too.
  - Whether the bodies differ from `source-changed.mjs` there: not read, because it is outside the brief's one question.

## Overlaps with the twins

- **`MANUAL-WALKTHROUGH.md`:**
  - The G-N1 twin changes G8 on release/v0.2, and this piece changes M8 on main.
  - Same file, different rows. The release merge meets both.
  - If release/v0.2's M8 line is unchanged since the merge base, git takes main's M8. Cannot say what the base holds.
- **`publish.rs`:**
  - The G-N1 twin changes `FILTER_SCOPE_SENTENCE` and its doc on release/v0.2. Place 9 changes the doc of `filter_scope_sentence` on main.
  - Same file, separate hunks (about 55 lines apart on main).
  - Whether "payload" is true on release/v0.2, where the dialog stands: cannot say.
- **`KNOWN-LIMITATIONS.md` item 8:** the G-N1 twin changes it on release/v0.2, and place 10 changes the same line on main. **The same line is changed on both sides.** The final merge needs a hand resolution, in words the advisor rules.
- **G-AD's twin** (`reopenNotices.ts`, `saveProject.ts`, `reopenNotices.test.ts`, `e2e/reopen.mjs`): no overlap.
- **`types.ts`:** not touched here.
- **`source-watch-idle.mjs` and the e2e README:** neither twin touches them, by the brief's lists.

## Open points

1. **Form shape.**
   - The forms I read do not name ADV-2026-11-16-06, so I use the brief's paraphrase of its grounds (data-state words).
   - M8's New ("the export does not carry the filter") and place 10 state which data an export holds.
   - **Recommend: the full form, with both gates.**
   - If places 8 to 10 leave the piece and M8 drops that clause, use the five-line form with the reviewer alone. I did not read §21a, so the custodian checks its Out-of-scope line against §21a.
2. **M8 New, A or B.**
   - (A) is the whole third cell above: main only, with one dated history sentence.
   - (B) keeps the first half and its note, and appends one sentence placing the filter sentence in the summary (G8). It also leaves "(Part G's G3)", "exactly as G3 describes" and "(G8)" pointing at rows that now say something else.
   - **Recommend A.** The brief limits the New to main. Part M's result log holds no v0.1.0 M8 result, and its blank row "Re-run after piece g3… (M8 and M10)" waits for main's flow.
3. **M8's header cell** ("publish ships, re-confirmed on the artifact here").
   - It is entry 53's ruling, and Part M's preamble cites it.
   - **Recommend no change.** The New's last sentence points to G10's note.
4. **F6 family.** **Recommend: change only places 3 and 4.** Places 2, 5 and 6 are true as written.
5. **Place 7 ("top note").** It was found on the way and is outside the five.
   - **Recommend: in.** It is one line in the same file, of the same kind, and ASCII.
6. **Lead (i).**
   - **Recommend: in this form**, with the form gate given `e2e/export-view.mjs` to confirm or replace the New.
   - If the advisor does not want a conditional New, use a node of its own in the docs lane.
7. **Lead (ii).** **Recommend: in this form.** It is two words, a comment, and a separate hunk from the twin's.
8. **Lead (iii).**
   - The behaviour needs no node: nothing can be exported. The words are item 8's, the advisor's.
   - **Recommend:** place 10's New goes to the advisor in this form. The advisor rules whether item 8's comment gets a dated "Revised" sentence, as G-N1 appended one. The advisor also rules how the release merge resolves the line that both sides changed.
9. **Twins.**
   - M8's Old on release/v0.2 has no dated note, and the dialog stands there.
   - **Recommend: no twin for M8 or for the comments.** The final merge takes main's lines.
   - If the advisor wants the release walkthrough true at the sitting, that branch's M8 is read against that branch's code first. I could not say for that code.
10. **The reopen clauses of M8.** I wrote them as instructions because `App.tsx` was not given.
    - **Recommend: keep them as instructions.** Otherwise the form gate reads `App.tsx` and states whether a reopen keeps the filter and the style.

---

## Files read
- D:/wt/read-twin-gad-1214:
  - `frontends/shell/MANUAL-WALKTHROUGH.md`: headings by Grep; Part G, from its heading through the end of its coverage table; Part M whole; Part M's run log.
  - `frontends/shell/e2e/source-watch-idle.mjs`: from its header note through the start of `main`, plus Greps.
  - `frontends/shell/e2e/source-changed.mjs`: its fixture constants, `appProcesses` to `waitForMountReady`, `statusStack`, the S2 note, plus Greps (helpers, step labels, tabs, trailing white space).
  - `frontends/shell/e2e/README.md`: the end of the selection entry through the export-view entry, plus Grep.
  - `frontends/shell/src-tauri/src/publish.rs`: from its `use` lines through `export_with_progress`'s approval arm, plus Greps.
  - `frontends/shell/src/publish/PublishPanel.tsx`: `PublishControls`, plus Greps.
  - `frontends/shell/src/publish/types.ts`: the `FILTER_SCOPE_SENTENCE` doc and literal.
  - Greps in `frontends/shell/src/publish` ("payload") and in `frontends/shell/src` (`publish-outcome-summary`, which named `styles.css`; not opened).
  - `KNOWN-LIMITATIONS.md` at the root: item 8 and its correction line.
  - `state/consults/gates/2026-12-14-strings-g-n1-filter-scope-sentence-build-architect.md`, whole.
  - `state/consults/gates/2026-12-13-reload-asking-first-or-off-in-the-installed-build-round-narrow-read-reviewer.md`, whole.
  - `governance/forms/frontends/G-N1-FILTER-SCOPE-SENTENCE-PREREGISTRATION.md`, whole.
  - `state/directives`: ADV-2026-12-14-01, ADV-2026-12-13-22 and ADV-2026-12-13-28, each whole.
- D:/wt/read-twin-gn1-1214:
  - `frontends/shell/MANUAL-WALKTHROUGH.md`: row M8 only.
  - `frontends/shell/e2e/source-watch-idle.mjs`: Grep for "byte-identical", with one line of context.

## Paths needed and not given
- `frontends/shell/e2e/export-view.mjs` (place 8).
- `frontends/shell/src/styles.css` ("shaded").
- `frontends/shell/src/App.tsx` (whether a reopen keeps the filter and the style).
- `frontends/shell/e2e/lib.mjs` (place 7's quoted claim).
- ADV-2026-11-16-06, and AUTONOMY §21a (the form shape).
- release/v0.2's `publish.rs` and `source-changed.mjs` (whether places 3, 4 and 9 are untrue there).
- `engine/src/stream.rs` (`ViewportQuery::all`'s filter, which I took from the G-N1 gate).

## Departures
- The brief's `frontends/shell/KNOWN-LIMITATIONS.md` does not exist (the Read tool said "Path does not exist"). I read the root `KNOWN-LIMITATIONS.md`, which is the path the G-N1 form's §7 names.
- The Grep for the three ruling ids in `state/directives` listed 8 file names, 5 of them other rulings. I opened only the three.
- I read `source-changed.mjs` beyond the five helpers (the S2 note and its step labels) to check place 7. I also grepped `frontends/shell/src` outside `publish/` once, for a class name.
- Place 7 is outside the brief's five. It is offered, not counted as F6.

REPORT PATH: state/drafts/2026-12-14-the-docs-lanes-next-form-m8-and-f6-architect-draft.md

No call was refused.
