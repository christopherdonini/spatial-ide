READ: dates filtered, step 2, the second amendment: the sentence goes to item 112, clauses 5 of 5 true; docs named 5 missing; the draft to be changed, 7 pairs; stop 5 unmet; the human's nothing; posture changes nothing yes

REPORT PATH: state/consults/2026-12-26-dates-filtered-step-2-second-amendment-architect-read.md

Read at main c3dbb857 (tree `read-main-c3dbb857`), by reading alone.

## 1. The sentence

**Place: item 112**, whose shown text is the advisor's. This step edits that item already; the shown words of item 58 are the human's and stay. It goes between these two sentences (verbatim): "Item 58 says how many columns are shown." and "A file can also hold dates or times as plain whole numbers without that mark; those are shown, as numbers (item 111)."

**Words (for `<SENTENCE>`):**
> A date column counts among them, so in a file with more than 32 columns that can be shown it can take one of the 32 places and leave a later column out. A column left out is not offered in Colour by either, and a saved project that colours by it opens in one fill colour, with a line that says Colour by was not restored.

| Clause | True | Shown by |
|---|---|---|
| a date column counts among the 32 | yes | `admit_attribute_type` admits `Date32`; `describe_dataset` sets `projectable` from `admit_projection_column`; `projectionFor` keeps the rows with `projectable` |
| it can take a place and leave a later column out | yes | `describe_dataset` walks `file_schema().fields()` in order; `projectionFor` filters, then `slice(0, ATTRIBUTE_PROJECTION_MAX)`, which is 32. Geometry and identity columns are not counted (`check_geometry_and_identity`) |
| a column left out is not offered in Colour by | yes | `colourColumns` in `App.tsx` holds the projected names alone; `StylePanel` then keeps those that `admitsMatchKeyType` takes (text) |
| a saved project that colours by it opens in one fill colour | yes | `handleReopened` gives `projectionFor(…)` to `reopenApply`; `readStyleDocument` finds the column missing, sets `fillMatch: null` and the default fill, and keeps the rest of the style |
| a line says so | yes | `reopenApply` adds `colourByNotRestoredNotice`; `handleReopened` raises it as `reopen-notice` |

**What the app shows,** `COLOUR_BY_NOT_RESTORED` in `frontends/shell/src/project/reopenNotices.ts`, verbatim: "Colour by was not restored because the column {column} is no longer available for colouring. The rest of the saved style was applied. If you save now, the style shown will replace the saved style."

**For the source comment of item 112, at its end:**
> The two sentences on the 32 places are the architect's, ordered by the advisor. Code, by symbol: admit_projection_column in engine/src/attributes.rs and describe_dataset in kernel/src/skp.rs (a date column is projectable, in file order); projectionFor and ATTRIBUTE_PROJECTION_MAX in frontends/shell/src/attributes/projection.ts (the first 32); colourColumns in frontends/shell/src/App.tsx and candidates in frontends/shell/src/style/StylePanel.tsx (Colour by offers the text columns among them); handleReopened in App.tsx, reopenApply in frontends/shell/src/project/openProject.ts, readStyleDocument in frontends/shell/src/style/document.ts and COLOUR_BY_NOT_RESTORED in frontends/shell/src/project/reopenNotices.ts (the fill and the line). Rests on reading alone; no file with more than 32 such columns was opened. Not spelled out: handleRecovered in App.tsx applies recovered style steps without this check.

## 2. The docs

**The three in `engine/src/attributes.rs`: the draft names each rightly.**
- Module doc: its sentence on the filter and the bundle format becomes untrue for the filter.
- `admit_attribute_type`: "each keep dates out by name" becomes untrue. Its next clause, that a later admission has to be considered in both places, stays true and should stay.
- `not_publishable`: four callers become three (the gate's last arm, `From<ProjectionError> for EngineError`, `admit_bundle_format`). The rest of that doc stays true.

**Named in neither the form nor the draft, and untrue after this step:**
1. `engine/README.md`, paragraph "Attributes", verbatim: "the filter leaves a date out by name too (ADR-021's Note 2026-12-25)".
2. `engine/src/predicate.rs`, module doc, stage 2: "or a `Date32` (both excluded by name)". Form 2.3 names this doc only for the new construct.
3. The same file, doc of `FilterError::ColumnNotFilterable`.
4. The same file, doc of `namespace_admit`.
5. The same file, doc of `filter_surrogate` ("the exclusions of dictionaries and of dates").

**Already covered by the form:** ADR-021's and ADR-023's notes, SKP-V0 §7.3, `date32_for`, item 112, and the comments of the test in section 3. Item 112's source comment also says that `filterable_column_type` "leaves dates and dictionaries out by name"; the worker corrects that too. SKP-V0 §8's `skp/0.22` entry is dated and stays. The docs of `kernel/src/publish` stay true.

**Patterns searched,** over `engine/`, `kernel/`, `protocol/`, `docs/`, `frontends/shell/src` and the root's Markdown: `[Dd]ate32`; `\bd32\b`; `\b[Dd]ates\b`; `[Dd]ate column`; `[Dd]ate literal`; `[Aa] date\b`; `DATE '`; `[Dd]ates?` within 160 characters of `[Ff]ilter` or `predicate`, both orders; `[Ee]xcluded by name`; `[Ll]eft out … by name`; `not_publishable`. Not every pattern ran over every folder; the `Date32` one did.

## 3. The rest of the draft

| Item | Reading |
|---|---|
| Heading | Class 9 is right: work is added before any code. Step 1's own Amendment 1 did the same for one doc comment, under an advisor's ruling. The first line should also say that the results of P1 to P3 were seen (class 1's rule). Section 9 asks for the reports, not for the base |
| 1 | True, clause by clause, against P3's report (36, 32 and 4; `IN` as an optional filter; rows; extensions) |
| 1, stop 5 | **Unmet, as the draft says.** No admitted spelling shows a cast on the column, and no extension was loaded. The casts seen are those of controls K1 and K2. P3 built its filters past admission, which T6 closes |
| 2 | True: both pieces are in the tree I read. The base for counts is another thing (pair 2) |
| 3 | True but incomplete (pair 3) |
| 4 | "step 1's own tests hold the order and the limit" is **untrue**. PA-U1 in `projection.test.ts` holds them, from an earlier piece; none of step 1's T1 to T12 does |
| 5 | Not true as it stands: item 3 alters how "One product file", the prediction, stop 6 and one hard stop of section 7 are read |

What a filter admits: unchanged. Claims: unchanged. Ceilings: figures unchanged, but the product count now takes in a second file. Stops: one reading changes, so it must be said.

I could not open ADV-2026-12-25-22 or the message of the merge; neither is in this tree.

### Pairs

**1, heading.** Old: `it also names the reports and the base, as sections 4 and 9 ask)`
New: `written after the results of P1 to P3 were seen; it also names the three reports, as sections 4 and 9 ask, and the base)`

**2, end of item 2.** Old: `merged at 73832f48f).`
New: `merged at 73832f48f). Counts are still taken from main at the branch's last main-in, as the form's second line says.`

**3, item 3.** Old: `After this step the bundle format alone keeps dates out by name.`
New: `Five more places say it of the filter and are brought current in the same way: the last clause of the paragraph "Attributes" in engine/README.md, which joins the documents of section 2.9 and is counted with them; and in engine/src/predicate.rs the module's doc at stage 2 and the docs of FilterError::ColumnNotFilterable, namespace_admit and filter_surrogate. After this step the bundle format alone keeps a plain date column out by name.`

**4, item 4, authority.** Old: `ordered by the advisor in the message of the merge of pull request 491.`
New: `ordered by the advisor in the message of the merge of pull request 491 (<path of the filed message>). It goes into item 112, whose words are the advisor's; item 58 is not changed.`
Class 9 asks for the path, and it must be a tracked file.

**5, item 4, tests.** Old: `No test is added for it: step 1's own tests hold the order and the limit.`
New: `No test is added for it: PA-U1 in frontends/shell/src/attributes/projection.test.ts holds the order and the limit, and "the style document reads back; a Colour by whose column is gone keeps the rest and says so" in frontends/shell/src/style/document.test.ts holds the Colour by.`

**6, item 5.** Old: `Claims, the admitted node, the strings, the tests and mutations, the predictions, the stops, the ceilings of product and tests, the block-on-sight list.`
New: `Claims, the admitted node, the strings, the tests and mutations (a comment has nothing a mutation could turn red), the stops of section 6 and every figure of section 7. Four places are read with item 3: "One product file" in section 2, the prediction that one product file changes, stop 6, and the hard stop on a second product file. Each excepts engine/src/attributes.rs changed in comment lines alone. One item joins section 8: 16. A code line changed in engine/src/attributes.rs.`

**7, end of item 1.** Old: `is decided above it; the rows are the same.`
New: `is decided above it; the rows are the same. T6's control, CAST(d AS TIMESTAMP), is read from the plan alone and not run: on the file of write_date_column such a comparison ends in a conversion error, because of the extreme stored days (P3, control K2).`

## 4. The human's to decide

Nothing. The construct and its spellings are approved (ADV-2026-12-24-25 item 3, ADV-2026-12-24-49), and this amendment adds comments, one README clause and two sentences in an item the advisor words. No sentence of the human's is changed.

- **docs/09:** this amendment changes nothing. The step's own change stands as the form has it.
- **ADR-019 and ADR-020:** changes nothing.
- **The page's calls:** changes nothing.

No call was refused. One read of `KNOWN-LIMITATIONS.md` was over the size limit and was asked again in smaller parts. One search printed more than the tool shows; its saved copy was not opened, and narrower searches replaced it.

---

**Filed by the custodian as the architect gave it, unchanged. Its seven pairs are applied in the draft beside it, which goes to the advisor before it joins the form.**
