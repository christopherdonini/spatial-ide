VERDICT: PASS WITH NOTES — dates shown, step 1, the words and main taken in, narrow read at 4d9f1a0c0, reviewer: words as ruled 16 of 16; code lines changed by hand 0; item 112 clauses signed 9 of 9; the piece's change the same yes; meeting places agree 11 of 11; literal skp/0.22 in every place yes; size 1393 lines in 52 files; still open 8; posture (a) changes nothing (b) changes nothing (c) changes nothing. Read: cut/dates-shown-step-1 @ 4d9f1a0c0e4a759fcb4c69870dacd4e80f7360ff

REPORT PATH: state/consults/gates/2026-12-25-dates-shown-step-1-the-words-and-main-taken-in-narrow-read-reviewer.md

## What blocks
Correctness: none. Evidence: none.

Documentation, to be fixed before the merge request; no code line, no re-gate:

**N1. The product part is over its ceiling, and nobody has recorded it (class 8).**
- The ruled comment words took the product part from 162 to 187 lines, counted as my build gate counted it. The form's section 7 sets a ceiling of 170 and a hard stop of 200.
- The parts at H:

| File | Lines |
|---|---|
| attributes.rs | 88 |
| predicate.rs | 19 |
| stream.rs | 6 |
| publish/mod.rs | 19 |
| values.ts | 42 |
| selection.ts | 4 |
| the form's six product files | 178 |
| comments in kernel/src/skp.rs, types.ts and commands.rs | 2, 2, 5 |

- All 25 added lines are comments that ADV-2026-12-25-13 ordered. The form says that an overrun is class 8 and that its table is never edited to match.
- The form at 07e96a76 has no amendment. The worker's report gives the total and compares nothing with the ceilings.
- `protocol/skp/src/v0/commands.rs` is new to the piece since G and is not one of the form's six product files. Section 7 also makes "a seventh product file apart from the literal's own" a hard stop, which goes to the advisor. Pair 4c ordered this comment, so I do not call it a breach. The amendment should name the file and that order.

**N2. Item 112's source comment has one older clause that is no longer true.**
- It says "Rests on reading alone: every sentence on the window". The new sentence on the Table's cell rests on the tester's run in the app, and that run also showed other sentences for a date column.
- This is the advisor's wording, not the human's. It can go in the same commit as the sentence after R3.
- Replace `every sentence on the window;` with: `every sentence on the window, but for what the run of the app showed on a date column (its text, the sentence for a day outside the years and where it is cut, Colour by, the list after @, and a refused comparison: <path of R3's report>);`
- Each part was seen in the tester's run A2 at 8fcd5c480. R3 has to show them again.

**N3. The new words of 3a and 3b leave out one ordinary case.**
- `namespace_admit` checks the columns in the order they appear and stops at the first bad one. So `zzz = 1 AND d > '2024-01-01'` is refused as `skp.filter_unknown_column`, for `zzz`. That is neither a refusal for its form nor `skp.filter_column_not_filterable` for the date.
- Read in the code, not run. A condition whose other column is unknown or is the geometry does the same. So does a date column named `id` beside a declared identity (`skp.filter_identity_alias_ambiguous`).
- The words are the advisor's, taken from my build gate, so the gap is mine. They are not the human's.
- In SKP-V0.md, section 7.3's note and the "Unchanged in outcome" bullet of section 8, replace `unless it is refused first for its form,` with `unless it is refused first for another reason,`.
- Checked against `AdmittedPredicate::admit`: the form is checked first, then the names in order, then the date's own refusal. With "another reason" the sentence holds in every order.
- Item 46 speaks of its own case and stays.

## 1. The words
- **As ruled:** all 16 pairs, counted at G, W and H with comment marks and line breaks taken out. Each new text stands as often as the old one did.
- **Old texts left:** only where a new text contains the old one, and in the doc of `namespace_admit`, where the paper leaves it.
- **Nothing else changed:** with the pairs undone, eight of the ten files equal G. The other two are the test files, which differ only by the two moved lines of 1c and the two comment lines of 2c.
- **Item 112's two lines:** 1904 and 4942 bytes, and both hashes as ruled.
- **Read in place:** every changed sentence reads as one with its neighbours. All are true at H but for the case in N3.
  - 2a: 2^31 times 84,375 is below 2^48, so the product is exact.
  - 2b: `not_publishable` has exactly the four callers named.
  - 2c: the quoted message is the one the test asserts, and M6 was red in my build gate.
  - 4b to 4g match `admit_attribute_type`, `filterable_column_type` and `admit_bundle_format`.

**No code line after the build gates.** After 8fcd5c480 no line of code was changed by hand, in W or in the merge. In W all 35 changed lines in code files are comments. The literal and its fixtures were not touched either. The merge has no line that stands in neither parent.

**Item 112, clause by clause**

| Clause | True at H | What shows it |
|---|---|---|
| The Table cuts that sentence at its cell's edge | yes | `.table-grid-cell` (hidden overflow, one line, ellipsis); run A2: 160 px wide, 401 to 429 px needed; no widening |
| the Feature tab shows it whole | yes | `.feature-attribute-value` wraps anywhere; seen in A2 for both ends of the range |
| A date before 15 October 1582 is written in today's calendar carried back | yes | `dateText`, taken from H by my script and compared with a second calculation on all 577,735 days from year 1 to 14 October 1582: 0 differ. Days before year 1 are the sentence's case, said two sentences earlier |
| as the database library inside the app writes it | yes | my build gate's comparison of all 3,652,059 days; T4 for seven; values.ts has changed since only in a comment |
| so a source that keeps the calendar used before that day can give another day for it | yes | the day shown as 1582-10-14 is 4 October 1582 in the older calendar. "can" is right: from 1 March 200 to 28 February 300 both give the same day. By calculation; no such file was run |
| Comment: both sentences were ruled in ADV-2026-12-25-13 | yes | its section 5 |
| after both build gates (two paths) | yes | both files stand in the tree of H |
| the first is the architect's | yes | the architect's report, same words |
| the second the architect's with its last clause in the advisor's words | yes | the architect's ends "so an old source can give another day for it"; only that clause differs |

## 2. The merge
- The parents are W and M, and the merge base is 750fc688f.
- The piece's added and removed lines are the same before and after. Main's are the same on W's side too.
- With context lines kept, two context lines differ: the start of item 113, and `UnknownColumn` in predicate.rs. Main changed both beside the piece's hunks.
- No line of H is missing from both parents.

## 3. The meeting places
1. **KNOWN-LIMITATIONS.md: agree.** Against main only items 46 and 112 differ; 96 items, no number twice. Items 107, 109 and 113 say nothing of dates. Item 109's list of places that give the shown name alone stays true for a date column.
2. **engine/src/predicate.rs: agree.**
   - Example: the file holds a date column `d` that the app shows as `d_1`, and no column is shown as `d`. A condition that names `d` is refused as `skp.filter_unknown_column`, with both names. It never reaches the date arm.
   - A condition that names `d_1` is refused as `skp.filter_column_not_filterable`, with the date's old text.
   - Both are right by SKP-V0 sections 7.3 and 7.5 and by items 109 and 112. The user who follows the first message meets the second. Read, not run: no test joins the two.
3. **kernel/src/skp.rs: agree.** Main changed the mapping of the unknown column; the piece changed one comment, which is true.
4. **SKP-V0.md: agree.** Main's note stands in 7.5 after the note of 2026-11-05. The piece's notes stand in 7.3, 9.3 and 9.5, and its entry after `skp/0.21`. Neither speaks for the other.
5. **engine/README.md: agree.** Main has the pointer rows, the piece the paragraph on attributes.
6. **MANUAL-WALKTHROUGH.md: agree.** The piece changes AC1 and AC2 only.
7. **e2e/README.md: agree.** The piece changes the attributes entry only.
8. **engine/src/dataset.rs, `name_in_file`: agree.** The name is compared for a refusal only.
9. **A load that fails and says its cause: agree.** `reportableLoadFailure` looks at the kind of end and the code, never at a column's type. A date column changes nothing there.
10. **Main's tests, fixtures and comments: agree.** None uses a date column as a refused one, and none lists the types shown. The new test file for failed loads uses UInt64, Utf8 and Binary.
11. **ADR-028's new note: agree.** It says nothing of columns or types.

## 4. The literal
- `skp/0.22` stands in `SKP_VERSION` in Rust and in TypeScript, in all 12 request fixtures and three conformance files, in the README's last paragraph, in section 4 item 3, and in sections 10.1 to 15.1.
- The refused future version is `skp/0.23`. Main holds `skp/0.21`.
- Sections 7.1 and 9.1 still name `skp/0.1` and `skp/0.6`. They are history, and both point to section 4 item 3.
- Every other `skp/0.21` is history, a mutation's text, or the version since which a member exists.

## 5. The runs
- I ran no suite and did not read CI at H. The worker's counts leave no doubt that made me open the logs.
- The worker counts 1776 diff lines and I count 2960. Mine keep the context, and I did not trace theirs. The result is the same.

## 6. The figures
52 files, 1143 insertions, 250 deletions. By part, counted as at the build gates; the four parts add up to 1393:

| Part | At G | At H | Ceiling |
|---|---|---|---|
| Product | 162 | **187** | 170 (stop 200) |
| Tests and fixtures | 872 | 874 | 1,000 (stop 1,200) |
| Documents | 76 | 88 | 130 |
| The literal | 244 | 244 | 350 |

The 52nd file is commands.rs. The product ceiling is N1.

## 7. What still stands open before the merge request
1. Run R3 at the final head, A1 and A2. The two files and A1's oracle are first written again at that head, with their hashes.
2. The advisor's sentence for the paragraph "Confirmed 2026-12-24", with the day of R3, as a commit of words alone. The form's section 9 says it does not ask for R3 again.
3. N1: the class 8 amendment.
4. N2: the comment's clause, best with item 2 of this list.
5. N3: the two places in SKP-V0.md. If the final head must be the one R3 runs on, these words go in before R3.
6. The form's closing amendment. Its section 10 is still empty.
7. ADV-2026-12-24-37 items 3 and 5 list two points in the digest for the human: a dictionary over dates stays refused, and the sentence for a day outside the years. I found no digest among the records and cannot say whether that is done.
8. CI at the final head. Main has since moved to 07e96a76, in records and site files only, so nothing new meets the piece.

Done and no longer open: the node for the bundle check's closed list, and the note for the next form that moves the literal. Both stand in the plan at 07e96a76.

## 8. Posture
- (a) docs/09: changes nothing.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.
- (c) What the page may call, and capabilities/: changes nothing. Neither commit touches src-tauri, renderer or protocol/data-plane.

## Departures
- My first script, `words.mjs`, printed DIFFERS for two pairs, and I did not edit it. For 3a it had not taken out the `>` marks of the note. For 4e it had counted the two places where the words may stand. A second script, `second.mjs`, settles both.
- `merge.mjs` printed "equal false" for the diff with context. The two context lines under check 2 are the reason.
- The diff of W was longer than the tool shows. I read it again in parts and did not open the saved copy.
- I evaluated `dateText`, taken from H, in a script of mine. That is no test run of the repository.
- The scripts are in D:/wt-data/dates1-narrow-1225/r: words.mjs, second.mjs, merge.mjs, size.mjs, size2.mjs, datetext.mjs. I changed nothing in the checkout.

No call was refused.

---

**Filed by the custodian as the reviewer gave it, unchanged.**
