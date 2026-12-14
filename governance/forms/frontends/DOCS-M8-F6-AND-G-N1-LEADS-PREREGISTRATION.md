# The docs lane: walkthrough row M8 gets a dated sentence, F6 and its family, and G-N1's three leads (docs-m8-f6-and-g-n1-leads) — five-line short form (`AUTONOMY.md` §21d)

*Committed by the custodian before any change, per the short-form discipline; append-only once committed. Drafted by the custodian at main 2c7194bacaa8c93092a65e82cedca240e4d577ee. Everything below is paraphrase unless it is marked verbatim. Every Old and New below is byte-copied by script: the advisor's from ADV-2026-12-14-12, filed in this form's own commit, and the architect's from its draft, filed on main at 2a6fa1669676f20d0d09cb2bfbb0b349b4705cd7. Rulings are cited by id and item; each is the advisor's under the delegation of 2026-11-13, not the human's words.*

## The five lines

Authority: ADV-2026-12-14-12 items 1 to 10 (`state/directives/2026-12-14-advisor-ruling-adv-2026-12-14-12-docs-lane-m8-a-dated-sentence-f6-places-3-4-7-leads-i-to-iii-in-five-line-form-reviewer-alone.md`), on the architect's draft (`state/drafts/2026-12-14-the-docs-lanes-next-form-m8-and-f6-architect-draft.md`). M8 gets one dated sentence in the advisor's words, and the cell is not rewritten (item 1). Places 3 and 4 (F6 and its family) and place 7 in `source-watch-idle.mjs` go in, in the architect's words (items 2 and 3). G-N1's build architect's leads (i), (ii) and (iii) join (items 4 to 6). The class is the five-line form and the reviewer alone, with no form gate (item 7; ADV-2026-11-16-06 item 2 (b)). There is no twin (item 8). The docs lane takes M8 and F6 under ADV-2026-12-14-01 item 3, ADV-2026-12-13-22 item 5 and ADV-2026-12-13-28 item 6.
Scope: five files: `frontends/shell/MANUAL-WALKTHROUGH.md`, `frontends/shell/e2e/source-watch-idle.mjs`, `frontends/shell/e2e/README.md`, `frontends/shell/src-tauri/src/publish.rs` and `KNOWN-LIMITATIONS.md`. The ceiling is at most 40 changed lines over at most 5 files (item 7), counted by `git diff --numstat origin/main...HEAD`; the custodian's estimate is 21 (2, 9, 2, 4 and 4, in that order). Over it the worker stops. An overrun is class 8, and this line is never edited to match.
Change: the eight changes of the texts below, by script. Each Old is found exactly once in its file at the branch's base and replaced once, byte for byte, or the sentence is placed where its text says. No other byte of any file changes. In the two dated sentences, `<date>` is the UTC date of the build commit, from `date -u +%F` on that day; `<piece>` is `docs-m8-f6-and-g-n1-leads`.
Tests+mutation: none; comments and words only. No line that runs changes in any `.mjs` or `.rs` file. The checks are the ruling's (item 9): the cite check in the foreground before the gate (ADV-2026-12-12-27 item 6); in `frontends/shell`, `npm ci` and `npm run verify`; `node --check` and the ASCII scan of `source-watch-idle.mjs`; the pull request's CI. No e2e series is run, since no line of a suite that runs changes.
Out-of-scope: any line that runs; places 2, 5 and 6, which stay (item 2); M8's first two cells and every word its third cell holds now; Part G's rows and every result log; N1, S-26, S-24, `OUTCOME_SUMMARY` and every other string the app shows; item 8 beyond the lead (iii) span and the sentence appended to its comment; `types.ts`, `export-view.mjs`, `source-changed.mjs` and `lib.mjs`; release/v0.2 (item 8); no ADR, CRS, persistence, wire, MCP surface, seam, command or file under `capabilities/`; no node for the behaviour behind lead (iii) (item 6).

## The texts, verbatim, byte-copied by script

### 1. M8, in `frontends/shell/MANUAL-WALKTHROUGH.md`: the advisor's sentence (ADV-2026-12-14-12 item 1)

Where: the one line that begins `| M8 `, which ends with `summary. |`. Before that line's final ` |`, one space and then the sentence below, with `<date>` filled. Nothing else of the row changes.

````text
**Dated <date>:** on that later build the summary is read with the Export section open (Part G's G1 and G2). A filter is still not carried, and with a filter active the summary carries a filter sentence below its row-scope sentence (G8). Part G's G3 is now the Save picker step, and the outcome sentence is in G2.
````

### 2. Place 3, `newestSessionLog` (F6), in `frontends/shell/e2e/source-watch-idle.mjs`: the architect's words (item 2)

Old:
````text
/** `source-changed.mjs`'s own helper, byte-identical. */
````

New:
````text
/** `source-changed.mjs`'s own helper but for its last field: this one returns `sourceWatchLines`,
 * whose pattern matches every line that file's `sourceChangedLines` pattern does and also
 * `dataset_session_ended` and `coverage.lost`. */
````

### 3. Place 4, `waitForMountReady`, in the same file: the architect's words (item 2)

Old:
````text
/** `source-changed.mjs`'s own mount-readiness gate, byte-identical. */
````

New:
````text
/** `source-changed.mjs`'s own mount-readiness gate, but for its error message, which here ends after
 * the `last` value and leaves out that file's closing hint to rebuild the shell. */
````

### 4. Place 7, the header comment near the file's top, in the same file: the architect's words (item 3)

Old:
````text
// that file's own top note ("`lib.mjs` carries every primitive it calls, byte-identical").
````

New:
````text
// that file's own note in its S2 step ("`lib.mjs` carries every primitive it calls, byte-identical").
````

### 5. Lead (i), the "Export view spec" paragraph of `frontends/shell/e2e/README.md`: the advisor's words (item 4)

Old:
````text
and each prompt's sentence is matched whole against the human's wording.
````

New:
````text
and each of the two sentences is matched whole: the row scope line against the pattern the suite holds for it, and the filter sentence against the literal the suite reads from `publish.rs`.
````

### 6. Lead (ii), the doc of `PublishScope::filter_scope_sentence` in `frontends/shell/src-tauri/src/publish.rs`: the architect's words (item 5), "payload" becoming "summary" twice

Old:
````text
    /// The payload's `filter_scope`: [`FILTER_SCOPE_SENTENCE`] for the current view with a filter
    /// active, [`WHOLE_FILE_FILTER_SENTENCE`] for the whole file with a filter active, and `None`
    /// without a filter. Decided here, beside [`Self::row_scope_sentence`], so one payload's
    /// two scope sentences come from one `PublishScope`. It changes what is shown, not what is
    /// published: [`Self::to_query`] sends no filter under either scope.
````

New:
````text
    /// The summary's `filter_scope`: [`FILTER_SCOPE_SENTENCE`] for the current view with a filter
    /// active, [`WHOLE_FILE_FILTER_SENTENCE`] for the whole file with a filter active, and `None`
    /// without a filter. Decided here, beside [`Self::row_scope_sentence`], so one summary's
    /// two scope sentences come from one `PublishScope`. It changes what is shown, not what is
    /// published: [`Self::to_query`] sends no filter under either scope.
````

### 7. Lead (iii), item 8 of `KNOWN-LIMITATIONS.md`: the architect's span, standing as the advisor's words (item 6)

Old:
````text
With **Whole dataset** chosen and a filter applied, it shows another sentence, marked **[P6 placeholder]**,
````

New:
````text
With **Whole dataset** chosen and a filter applied, the summary, when one is shown, carries another sentence, marked **[P6 placeholder]**,
````

### 8. Item 8's comment: the advisor's sentence (item 6)

Where: the comment line under item 8 that begins `   <!-- Revised 2026-10-10 (drift sweep area E, finding 8)` and ends with ` -->`. Before that ` -->`, one space and then the sentence below, with `<date>` and `<piece>` filled.

````text
Revised <date> by <piece>: the Whole dataset sentence is now said of the summary when one is shown, because a refused summary shows none. The changed words are the advisor's (ADV-2026-12-14-12 item 6), not the human's.
````

## The facts at main's head, checked by script at 2c7194bacaa8c93092a65e82cedca240e4d577ee

- M8: one line begins `| M8 `, at line 904, and it ends with `summary. |`.
- place 3: the Old stands once in `frontends/shell/e2e/source-watch-idle.mjs`, at line 130, and the New does not stand in the file.
- place 4: the Old stands once in `frontends/shell/e2e/source-watch-idle.mjs`, at line 219, and the New does not stand in the file.
- place 7: the Old stands once in `frontends/shell/e2e/source-watch-idle.mjs`, at line 35, and the New does not stand in the file.
- lead (i): the Old stands once in `frontends/shell/e2e/README.md`, at line 764, and the New does not stand in the file.
- lead (ii): the Old stands once in `frontends/shell/src-tauri/src/publish.rs`, at line 116, and the New does not stand in the file.
- lead (iii): the Old stands once in `KNOWN-LIMITATIONS.md`, at line 116, and the New does not stand in the file.
- Item 8's comment: one line begins with the words of the comment's first sentence, at line 118 (item 8 is at line 116 and holds the lead (iii) Old), and it ends with ` -->`, its only `-->`.
- `frontends/shell/e2e/source-watch-idle.mjs` holds no byte above 0x7F, and neither do the three News for it.

Line numbers are leads only.

## The checks, the class and the claims

- **The worker's checks by script,** at the head, before the push:
  - `git diff --numstat origin/main...HEAD` gives the five files and at most 40 changed lines;
  - each file at the head equals the base's file with its changes above made, and nothing else;
  - `node --check` on `source-watch-idle.mjs` exits 0, and the file holds no byte above 0x7F;
  - the cite check exits 0, in the foreground;
  - `npm ci` and `npm run verify` in `frontends/shell` exit 0;
  - every commit is signed off.
- **The class:** the five-line form and the reviewer alone (item 7). No form gate.
- **The reviewer** (item 9):
  - checks each clause of each New against the code, by symbol; for places 3, 4 and 7 it compares `source-watch-idle.mjs` and `source-changed.mjs` itself;
  - says that no line that runs changed in any `.mjs` or `.rs` file;
  - gives the three posture sentences in so many words, because a `src-tauri/` path is in the diff.
  A clause it finds untrue goes to the advisor with its words before any commit of them.
- **Posture** (ADV-2026-11-29-06 item 2). The custodian's reading of the paths: one `src-tauri/` path, where only a doc comment changes; no command, no file under `capabilities/`, nothing on the data plane. The reviewer gives the three sentences for docs/09, for how the data plane admits a consumer (ADR-019, ADR-020) and for what the page is allowed to call. A "changes" or a "cannot say" brings the piece to the advisor.
- **Budget:** 60 minutes, the node's.
- **Gate range:** `origin/main...HEAD`. The pull request holds no record: the form, the gate report and the ledger stay on main.
- **May claim:** that M8 records, in a dated sentence, how the step reads on the later build; that the two changed comments of `source-watch-idle.mjs` say what differs from `source-changed.mjs`, and place 7 says where the quoted note stands; that the e2e README says how each export-view sentence is matched; that the doc of `filter_scope_sentence` names the summary; that item 8's Whole dataset clause is said of the summary when one is shown.
- **May not claim:** any change to a line that runs; any change to a string the app shows; anything of release/v0.2; any run, step result, duration or measurement.
- **The final merge of release/v0.2 into main** (item 10): item 8 and its comment take main's text, whole; M8, the e2e README and the suite's comments are changed on main only.
- **The merge** is the advisor's (ADV-2026-11-26-21 item 1), after the gate, the pull request's CI and the advisor's merge check. The merge request carries the pull request's CI by run id and conclusion, the commit of main the branch was cut from, and the reviewer's gate by its path and gate-log row.
