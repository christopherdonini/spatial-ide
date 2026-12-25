VERDICT: PASS WITH NOTES — dates shown, step 1, at 8fcd5c480, reviewer: own bounds check OK (one line failed on a file name I mistyped, one line is finding D1; both under checks 1 and 3); fenced texts equal yes; the human's sentence the same bytes at 3 of 3; literal whole in one commit yes; §2 built as ordered yes; days checked against a second way 3,652,059, wrong 0; a dictionary over dates can reach the engine no; red on the base as named yes; mutations 13 of 13 as named; suites exit 0; tests that lost what they guard 0; untrue clauses 4 (all the worker's words; six older sentences became untrue besides); sights clear; blocking findings 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: cut/dates-shown-step-1 @ 8fcd5c480080df3eedf08aefd1b15ecb15669922, range 750fc688f0e2302a767e6d4f37349dbe66d6e705...HEAD, 9 commits, 51 files.
Outputs r-NN and hold notes m-NN are in D:/wt-data/dates1-bgate-1224/r. Correctness: none. Evidence: none. Documentation: D1 to D7, to be fixed in the same pull request before the merge, words only, no re-gate.

## 1. Bounds
`node r-02-bounds.mjs`, exit 0, run once and not edited after it. Lines are printed from their comparisons. Bounds: 41 passed, 1 failed.
- **The failed line is mine.** I asked for `docs/09_Security.md`; the file is `docs/09_Security_and_Privacy.md`. My "empty diff" line for that name therefore proves nothing. Another line does: the files changed under docs/ are exactly ADR-021 and ADR-023, so docs/09 is unchanged.
- **Files:** none outside §2, §3.2 and §7; none the form names is left unchanged. No merge commit in the range.
- **Product:** 158 (attributes.rs 82, predicate.rs 9, stream.rs 6, publish/mod.rs 15, values.ts 42, selection.ts 4), plus 4 in comments of kernel/src/skp.rs and types.ts, so 162. Ceiling 170, stop 200.
- **Tests:** 872. Ceiling 1,000, stop 1,200.
- **Documents:** 76. Ceiling 130.
- **The literal's commit 121ace4cf:** 244. Ceiling 350.
- **Whole:** 1354, and the parts add up to it. The worker's figure for tests is 891, 19 more than mine; I did not trace the difference, and both are inside the ceiling.
- **`ignore` or `skip` added:** one, the generator for run A2.
- **No** lockfile, workflow, Cargo.toml, package.json or `capabilities/` file.
- **Empty diffs:** protocol/data-plane, FeatureTab.tsx, TableTab.tsx, decodeBatch.ts, StylePanel.tsx, projection.ts, ADR-017, frontends/shell/src-tauri whole, renderer whole, App.nameInFile.test.tsx.

## 2. Texts
Same script, 23 passed, 0 failed.
- **Fences:** ADR-023's note (1005 bytes), ADR-021's note (341), the sentence for a day outside (62) and item 112 with its comment (8559) stand byte for byte where they belong. The three hashed ones have the ruling's hashes.
- **ADRs:** each is BASE's bytes, then heading, authority line and fence, and nothing else.
- **KNOWN-LIMITATIONS.md:** rebuilt from BASE with item 112 and the one sentence of item 46 (80 bytes to 211, hash as ruled), it equals HEAD byte for byte. Item 46 is a commit of its own.
- **The human's sentence:** the same bytes in the Display, the kernel's test and the wire fixture; equal to the form's item 2 and to the approved draft. The old ending is gone everywhere outside the records.

## 3. The literal
Same script, 7 passed, 1 failed; the failed line is finding D1.
- `skp/0.21` at BASE and on MAIN today, `skp/0.22` at HEAD, so 0.22 is the next free one.
- Rust, TypeScript and all 15 fixtures that speak it moved in 121ace4cf. No fixture and no test still speaks 0.21.
- The refused future version is now `skp/0.23`, row `any-version-skp_0_23`, code `skp.version_unsupported`.
- **Left at the old one and not history:** six sentences of protocol/skp/SKP-V0.md (D1).

## 4. Product lines against §2
| Order | There |
|---|---|
| 2.1 `Date32` in the first arm of `admit_attribute_type`; `is_admitted_scalar` without it | yes |
| 2.1 `not_publishable`, one text | yes: one definition, four product callers; the text stands once in product code |
| 2.1 4-byte arm of `attr_row_bytes` | yes |
| 2.2 `Date32` arm in `filterable_column_type`, after the dictionaries and before the gate | yes |
| 2.3 `Date32` arm in `admit_bundle_format`; the last arm still lets the rest through, and says so | yes |
| 2.4 Display, `detail` with its mark kept, literal | yes |
| 2.5 kind `date` with `days`; `isReadableAttributeType`; `readCell` by `BigInt`; `dateText` not exported, called once, whole-number arithmetic; `cellBytes` 8 | yes |

Nothing in the product code that the form does not order.

## 5. Breaking the claims
Hold m-03, exit 0: r-31 (engine, 7 probes) and r-32 (shell, 6 probes). Probes are kept as `p/zz_gate_probe.rs` (11045 bytes, sha256 e00aa1b9df5c7d687dd6053f5b1a3e3dc9052f44b7a4230d0ba21dc8e660609e) and `p/zzGateProbe.test.ts` (7364 bytes, sha256 53dea857e031d9119595007767a9cbe0db4902e2b89db5648d06723f19c6ae94).

**C1 holds.**
- All 3,652,059 days, by the shown text of the product, against a calendar walked day by day (my own leap rule and month lengths): 0 wrong. Against the ISO text of `Date`: 0 wrong.
- Those ISO texts hash to d7c24b285cbf62c9a1b945b76a09c87c9309f11966505c37db0bd95d757a817b. DuckDB's own text of the same days (0001-01-01 to 9999-12-31) has the same hash (`node r-33-hash.mjs`, exit 0). That is the form's own falsifier for C1.
- Vitest did not print the probe's console lines of passing tests. The zeros come from its assertions, and the counts are recomputed by r-33.

**C2 holds.**
- 450,294 days outside, 5,000 in a row at each of the four edges among them: every one the sentence, 0 wrong.
- 4,082,722 stored days written as Arrow IPC and read back through the library and `readRow`, every day inside and a walk over the 32-bit range with both ends: 0 wrong.
- A column with only missing dates, from the file through the engine and separately through the real `decodeBatch`: every cell the marker.
- A row map reads the right rows.

**C3 holds.** Eight filter forms on `d` (comparison, `IS NULL`, `IS NOT NULL`, `AND` with a good clause, `=` text, `d = d`, `NOT`) were refused with today's text or, for `"D"`, as an unknown column. `d > DATE '2024-01-01'` and `year(d) = 2024` are refused earlier, as `CAST` and as a function call. `zone = 'a'` is admitted.

**C4 holds.** T6, T7 and M5 for the bundle. Colour by takes text only, and the tester saw `d` left out.

**C5 holds.**
- A timestamp, one with UTC and a time of day beside a date keep their refusals.
- A `Date64` column written by arrow-rs arrives as `Int64` and is shown as a number, as item 112's comment says.

**More than 32 columns.** 40 can be shown; 32 with a date among them are admitted; 33 are refused by the ceiling. In the shell a date at place 32 is taken and the text column after it drops out, as the form discloses.

**Named like the id.** A file whose only `id` is a date is refused at open as an identity. Beside a real `id`, columns written `ID`, `Id`, `id_1` and `id ` open, and their days arrive whole.

**A dictionary over dates (ruling item 3): no. No source that the engine opens can hand it a dictionary over dates.**
- The engine opens Parquet only, and takes its types from DuckDB's Arrow export.
- I wrote a file whose Arrow column is `Dictionary(Int32, Date32)`. arrow-rs reads it back as that type; the engine opens it as plain `Date32`, holds no dictionary in its schema, and shows its days, correctly.
- DuckDB exports dictionaries for ENUM only. In the forms I tried, an ENUM over dates is a syntax error or came back as `Int64`.
- So the refusal is a guard on the type, not a case a user can meet. A file written that way is shown as dates.

## 6. Runs
The engine and protocol suites ran per package; CI gives the kernel no extra feature.

| Run | Exit | Result |
|---|---|---|
| engine, `cargo test --locked -p spatial-engine --features fixture --no-fail-fast` (r-01) | 0 | 630 passed, 0 failed, 22 ignored |
| kernel, `cargo test --locked --no-fail-fast -p spatial-kernel` (r-05) | 0 | 643 passed, 0 failed, 57 ignored |
| protocol, `cargo test --locked --no-fail-fast -p spatial-skp` (r-06) | 0 | 69 passed |
| shell, `npm run verify` (r-07) | 0 | 1907 passed in 153 files |

`admission_p4_corpus` was built by the engine suite and its one test was ignored; it did not execute.

**Red on the base** (r-10 to r-15, hold m-04). One departure from the brief: attributes.rs, predicate.rs, stream.rs and publish/mod.rs hold the new tests inside, so BASE's files would have removed them. I took those four from 6f9ebf992. `r-03-tests-commit.mjs` shows that their product part is BASE's byte for byte. Their tests are HEAD's, comments and layout apart, except stream.rs, where T3's text was changed later in baf555170. values.ts and selection.ts are BASE's.
- **Green:** T2, T6.
- **Red:** T1, T3 (left 9, right 5), T4, T5, T7, T8, T9, T10, T11, T12, and `every_live_projection_refusal_equals_its_committed_error_fixture`.
- Nothing else red. Restored; porcelain empty; diff exit 0.

**Mutations** (r-20, r-21-M1 to M13, hold m-05). Each anchor was found exactly once. After each, porcelain empty and `diff --exit-code HEAD` 0.

| | Changed line | Red | As named |
|---|---|---|---|
| M1 | `D::Date32` out of the first arm | T1, T4, T5 | yes |
| M2 | `D::Date32` into `is_admitted_scalar` | T1, and three older dictionary tests of attributes.rs | yes, and more |
| M3 | the `Date32` block out of `filterable_column_type` | T2; `a_filter_refusal_for_a_still_refused_type_keeps_todays_reason_byte_for_byte` (it gets the placeholder text) | yes |
| M4 | `Date32Array` out of the 4-byte arm | T3, left 9 | yes |
| M5 | the arm out of `admit_bundle_format` | T7 (`Ok(())`), T6 | yes |
| M6 | the sentence's old ending | `every_live_projection_refusal_equals_its_committed_error_fixture` | yes |
| M7 | `Math.abs(days) + 719468` | T8 (day -1 reads 1970-01-02), T11 | yes, and T11 |
| M8 | `+ fl(doe / 36524)` out | T8 (1900-02-29) | yes |
| M9 | the range line out | T9 (`-5877641-06-23`) | yes |
| M10 | `days: raw as number` | T10, T11 | yes |
| M11 | the `isDate` clause out | T10, T11 | yes |
| M12 | `String(value.days)` | T8, T9, T11 | yes |
| M13 | `date` out of the 8-byte kinds | T12 | yes |

M7's T11 is in line with the form, which names T8, T11 and M7 together at its fourth sight.

## 7. The tests of §3.2
None lost what it guards. Every assertion taken out has its counterpart:
- **Refused column:** where a test needs a type that is refused, a `Decimal128(10, 2)` column stands in the date's place, with the same assertion. The two lists of attributes.rs changed as ordered.
- **Projectable now:** `!projectable("d32")`, `notProjected: ["d32"]` and the e2e line naming `d32` turned into their opposites, which is what the piece does. The e2e now also asserts that the line does not name `d32`.
- **The case with a handle of its own** (`every_live_projection_refusal…`) uses that handle's own lease and ticket.
- **Left unedited, as the form says:** App.nameInFile.test.tsx has an empty diff; the byte-for-byte filter test gained a dated comment only.

## 8. Clause tables

**Fenced texts: every clause true.**

| Text, clause | Shown by |
|---|---|
| ADR-023 (1): admitted and emitted as `Date32`; the next admission section 2 names; nothing converted; text by both places; outside, a sentence, never a date | T1, T4, T5, S1 to S3, M9, T11; section 2's "declared next admission" |
| ADR-023 (2): out of filter, Colour by and export; both refuse by name; one admission function; the bundle check lets through what it does not name | T2, T6, T7, A2; `admit_bundle_format`'s last arm |
| ADR-023 (3): other kinds refused; a dictionary over dates refused | P4, T1, M2 |
| ADR-021: left out by name as a dictionary is; code and text as before; no new code; item 1 read less `Date32` | T2, M3, P7 |
| The sentence for a day outside | S2; day zero is 1970-01-01 (S1) |
| Item 112, title and first paragraph: kinds shown; date shown, not filtered; sentence outside; times and timestamps neither | A2, P4, P7, S2 |
| – the 96-bit form | second run named in its comment; not repeated by me |
| – Feature tab names the column without type or reason; Table silent; Colour by offers none; @ lists all three | `unprojectedLine`, `TableTab`, `admitsMatchKeyType`, `fieldOptions` (read); A2 for the date |
| – `d > '2024-01-01'` refused with name and type; a literal or function for its form, without the name | P7 |
| – nothing of a refused filter is applied; the earlier one stays | `applyFilter`, `changeClauses` (read) |
| Item 112, second paragraph: features untouched; `id` the exception | P3, P4; `build_sql` |
| Item 112, third paragraph: rewriting as text or number; what is lost; sorting of text | reading, as its own comment says |
| Item 112, comment: every symbol exists and does what is said; the two added sentences | read; T8; `dateText` in values.ts |
| "the app was not run on these files" (Confirmed 2026-12-24) | true of those files; the added sentence is owed after R3 |
| The human's list of types (the human's words) | P4, T1; decimal refused in the fixture test |
| Item 46 (approved by the human): refused by name; unless refused first for its form; that message names no column | P7 |

**The worker's words.**

| Text | Result |
|---|---|
| SKP-V0, "the literal the host compares today is `skp/0.22`" | true (`SKP_VERSION`) |
| §7.3 note: left out by name; `reason` the old text; no new code | true (T2) |
| §7.3 note: a predicate that references one is refused `skp.filter_column_not_filterable` | **untrue** for two forms (D3) |
| §8 entry: no new member, command, request member or code | true |
| §8 entry: "One value and one message change." | **untrue**: the admission and `detail` change too, as its own bullets say (D4) |
| §8 entry: `projectable`, `viewport_query`, message and `detail`, data plane empty | true |
| §8 entry: a filter naming a date column is refused with that code | **untrue** for the same two forms (D3) |
| §8 entry, mechanics: three conformance files and README, twelve request fixtures, fixtures.rs, TypeScript literal, four shell tests, renumbering | true, counted in 121ace4cf |
| §9.3 and both §9.5 notes | true (T1, T5, T6, T7) |
| AC1, AC2 | true: A1 green, order and values; the line names `bbox` |
| README of the suites: seven columns, oracle's text, line without `d32` | true: A1; the assertions of attributes.mjs |
| engine/README.md "Attributes": admitted, emitted, dictionary exception, publish and filter refuse | true |
| – "shown as year, month and day" | not said: a day outside the years 1 to 9999 (D5) |
| Doc comments of attributes.rs, predicate.rs, publish/mod.rs, skp.rs, types.ts, selection.ts, attributeBatchIpc.ts, fixture.rs, v0/mod.rs | true; one slip of grammar (D7) |
| values.ts, `readCell`: exact for every 32-bit day; dividing gives the day back | true (S3) |
| – "so the product stays below 2 to the power 48" | **untrue** as it reads (D2) |

## 9. The Table's cell
From the tester's report of what was measured in the page; the picture lies in a folder I may not read.
- The cell's text holds the whole sentence. The page draws it cut, with an ellipsis, on one line. The cell is 160 px wide and the sentence needs 401 to 429 px.
- The row stays 24 px high, the cell has no title, and the Table offers no widening. The whole sentence is seen in the Feature tab. Which letters stay visible is not in the report.
- **A cut sentence cannot be read as a date.** Every start of it begins with "Day " and a number, and no part of it has the shape year-month-day. Dates and the marker are whole in the cell.

## 10. §8 and what else became untrue
1. No date in a version-1 bundle: clear (T6, T7, M5).
2. No placeholder text in the window: clear (T2, M3, P7).
3. The Feature tab's sentence: clear (empty diff).
4. One function, whole-number arithmetic, days before 1970: clear (T8, T11, M7, S1).
5. No `Date`, locale or zone: clear (script).
6. Not cast, widened or sent as text or number: clear (T4, T5, P1).
7. No dictionary over dates admitted: clear (T1, M2).
8. The human's sentence: clear.
9. Literal and fixtures in one commit, next free number: clear.
10. No assertion lost: clear.
11. No change to `release/v0.2`, no user words not given: clear.

**What else became untrue.** Searches at HEAD over docs, engine, kernel, protocol, renderer, frontends/shell and KNOWN-LIMITATIONS.md: `date32`, `date column`, `admissible set`, `admitted types`, `utf8, boolean`, `seven columns`, `not projectable`, `compared against.*skp/0\.21`. Found: D1 only.

## 11. The human's three rules
1. A count beside a button of an operation: not touched. The piece adds no operation and no button.
2. Scrolling: not touched. TableTab.tsx and the scrolling code are unchanged, and a row with a date is as high as before.
3. No tool opens and the map does not move by itself: not touched. A date is only text in two places that already existed.

## 12. Posture
Posture (a): docs/09: changes nothing.
Posture (b): the data plane's admission of a consumer (ADR-019, ADR-020): changes nothing. protocol/data-plane is unchanged; a batch may hold one more kind of column.
Posture (c): the page's calls, its commands and capabilities/: changes nothing. src-tauri is unchanged and no command is added.

## Findings
All Documentation; none blocks; all to be fixed before the merge. None of these sentences is the human's wording. No code line changes.

**D1. protocol/skp/SKP-V0.md, the six "Version" sections of the later commands (§10.1 and the like in §11 to §15).** Each says in the present tense that `skp` is compared against `"skp/0.21"`. The host compares `"skp/0.22"`. The document calls itself normative, and the same six were corrected at the last change of the literal.
- In each: `"skp/0.21"` becomes `"skp/0.22"`.
- In each: `` `skp/0.20` and `skp/0.21` entries `` becomes `` `skp/0.20`, `skp/0.21` and `skp/0.22` entries ``.
- Check: `SKP_VERSION`; §8 holds the 0.22 entry.

**D2. values.ts, the comment in `readCell`.** "the product" was just named as the day times 86,400,000, which reaches about 2 to the power 57. The conclusion is right and proven, so I class it as wording; no user sees it.
- Old: `(86,400,000 is 1024 x 84,375, so the product stays below 2 to the power 48)`
- New: `(86,400,000 is 1024 x 84,375, and a 32-bit day times 84,375 stays below 2 to the power 48)`
- Check: 2 to the power 31 times 84,375 is about 1.81e14, below 2.81e14. This is the form's own reason.

**D3. SKP-V0.md, the §7.3 note and the "Unchanged in outcome" bullet of §8.** A date literal or a function is refused first, by another code; the human approved this same correction for item 46.
- Note: `A predicate that references one is refused` becomes `A predicate that references one, unless it is refused first for its form, is refused`
- Bullet: `a filter naming a date column is refused` becomes `a filter naming a date column, unless it is refused first for its form, is refused`
- Check: P7.

**D4. SKP-V0.md, the headline of the 0.22 entry.**
- Old: `One value and one message change.`
- New: `What changes is which columns a projection admits, one value in `describe`, and the text of one refusal.`
- Check: T5; the `projectable` arm; message and `detail` in the fixture.

**D5. engine/README.md, "Attributes".**
- Old: `shown as year, month and day)`
- New: `shown as year, month and day, or for a day outside the years 1 to 9999 as a sentence with its number)`
- Check: S1, S2.

**D6. Recorded mutations.**
- In T4 (engine/tests/live_projection.rs) and T5 (kernel/tests/skp_projection.rs) the line `OBSERVED AT baf555170 (M1…` stands in the middle of the sentence before it. Move it below that sentence's last line.
- M6 has no recorded comment, though §4 of the form asks for one. Above `every_live_projection_refusal_equals_its_committed_error_fixture` add:
  - `// RECORDED MUTATION (M6, DATES-SHOWN-STEP-1-FULL-PREREGISTRATION.md section 4): in the Display of `ProjectionError::TypeNotAdmitted`, put the old ending back. Expected failure: the live refusal differs from the committed fixture.`
  - `// OBSERVED AT 8fcd5c480 (M6, applied alone, run, reverted): red: "v0-error-projection_type_not_admitted: the live refusal must equal the committed fixture".`

**D7. engine/src/attributes.rs, `not_publishable`'s doc.** `and stood once here for its four callers` becomes `and standing once here for its four callers`.

## To the advisor
1. **Dictionary over dates (item 3):** it cannot reach the engine. A file written that way opens as plain dates and is shown so. The notes stay true, since they speak of the Arrow type.
2. **The Table's cell (item 5):** cut after 160 px, never readable as a date, whole in the Feature tab.
3. **Worker's clauses found untrue (item 9):** D2, D3 (two places) and D4, with words above; D1 are older sentences this piece made untrue.
4. **Still owed:** the last main-in. Main has since changed six files of this piece: KNOWN-LIMITATIONS.md, engine/README.md, engine/src/predicate.rs, MANUAL-WALKTHROUGH.md, kernel/src/skp.rs and SKP-V0.md. The form's §9 item 4 then asks for R3 at the final head; the tester's run was at 8fcd5c480. The sentence for item 112 follows that run.

## Files read
- MAIN: the form; ADV-2026-12-24-37; ADV-2026-12-24-16 item 5; ADV-2026-12-24-25; both form gates.
- `a/`: log, diff, numstat, worker-report, app-report.
- Leads: three scripts and the file list of the worker's `w`.
- The checkout: all 51 files of the range by their diff; whole or by symbol the engine, kernel, protocol, shell and renderer sources named above.

**Two small departures:** one listing (`ls -la`, two lines) touched D:/wt-data/dates1-app-1224, and no file there was opened; one `rm` named a file in my tmp that did not exist.

## Floors and tree
- m-01 to m-05: "/c above floor" and "/d above floor" before and after each run; every hold released.
- Final: `git status --porcelain` empty; `git diff --exit-code HEAD` 0; HEAD 8fcd5c480080df3eedf08aefd1b15ecb15669922. Both probe files are out of the tree. Nothing of mine still runs.
- Scripts: r-02-bounds.mjs 15363 bytes, sha256 b3c2e5b637f8924a9524a0821aa096f701ba4db9f9874fce0a51d5b36803f1a1; r-10-red-on-base.sh 2139 bytes, dc90885abc8749cfb607e6bc4d18b64e543b30bfa7647583788946341b303ef7; r-20-mutations.sh 5002 bytes, 9c13fd0b456383810dc17cd0570e0db471b24177a51e3fd878d985493da467e4; r-30-probes.sh 1026 bytes, d65815f045d91cae84f112f801b9079499f08ab9123b3451b84375acff83b85b.

REPORT PATH: state/consults/gates/2026-12-25-dates-shown-step-1-build-gate-reviewer.md

No call was refused.

---

*Filed by the custodian as it arrived, (22572 bytes, sha256 9d84e67921c57b23f7d5236e3bcd3a7ff131f08295c8e698fc5c236ce485e6be). The custodian compared the counts of its four suites with its logs: equal.*
