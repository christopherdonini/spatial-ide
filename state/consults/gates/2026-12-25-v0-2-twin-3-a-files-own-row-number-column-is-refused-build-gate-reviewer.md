VERDICT: PASS WITH NOTES — v0.2 twin 3 at 79730ba29, reviewer: own bounds check OK; product lines the piece's or as ordered yes; R1 red as named yes; mutations 8 of 8 as named; R4 as the table yes; ways to an open 5, round the check 0; untrue clauses: the note 0, item 106 1, item 3 0, QUICKSTART 0, engine README 0, SKP-V0 0; sights clear; blocking findings 0; posture (a) changes nothing (b) changes nothing (c) changes nothing
Reviewed: cut/v0-2-a-files-own-row-number-column-is-refused @ 79730ba29d4ade202b73ac7c708282e42d459a9b

The D: floor (exit 95) stopped my first attempt before any run started. Everything below ran after the floor held again, and this report replaces that attempt's.

Two things to fix before the merge, neither blocking: two mutation comments (D-1) and one clause of item 106's proposed words (W-1).

All files named without a path are in `D:/wt-data/twin3-bgate-1224/r`.

## Check 1. The form's bounds: OK
`node r-01-bounds.mjs`, rc=0, `BOUNDS OK`, every pass line PASS.
- 4 commits, no merge, merge base = BASE.
- Lines, of the ceiling: engine/README.md 8/12; dataset.rs 99/125; error.rs 14/24; identity.rs 9/22; engine test 449/460; shell test 16/24; kernel test 108/120; fixture 9/10; protocol fixtures.rs 34/34. Product 122/171, tests 616/648, all 746/861. No class 8 or 9.
- No file outside section 7; the four word files are not in the range. No lock, workflow, Cargo, capabilities, package or conf file. No product file of shell, kernel or protocol. `skp/0.14` at BASE and HEAD.
- No ignore, skip, todo or fails. No unwrap, expect or panic added to product code. No conflict marker, no probe.
- One new visible item, `pub(crate) fn own_row_number_detail`, with two product callers: `row_position_not_readable` in dataset.rs and the `Display` guard in error.rs.
- Strings of product code: none removed; two added, `refused: {detail}` and S-1. S-1 stands whole once, in identity.rs, and its bytes equal main's. The fixture is main's without `identity_source`.

## Check 2. Product lines: the piece's, or ordered
`node r-02-lines.mjs`, rc=0. The twin's own lines are 24 in dataset.rs, 8 in error.rs and 6 in identity.rs. Each has its row:
- the call with `&file_names`, and `admit_identity`'s doc without the set-aside: D1, D2
- `detail: identity::own_row_number_detail(own)`: D5 and section 2.2
- the comment "with one exception (below)": section 2.2, line 2
- the cancel test's and U1's calls with fewer arguments: D1, D3
- U1's OBSERVED lines: new on this branch
- error.rs's arm by equality of `detail`, and the doc's fifth cause: D5
- identity.rs's builder: section 2.2, line 1

## Check 3. Section 2.2a at HEAD, and ways round the check

| # | At HEAD, by symbol | Holds |
|---|---|---|
| D1 | one product call of `admit_identity`, in `open_inner`; the check is once, in the no-field arm | yes |
| D2 | no `set_aside`, `HeldFor`, `identity_source`, `held_but_read` or `declared_decimal` in engine, kernel, protocol or shell | yes |
| D3 | `NameNode` has `name` and `children`; `case_matches` ignores A-to-Z case | yes |
| D4 | `read_parquet_file_only` is the one spelling, with `hive_partitioning = 0`; other hits are test text | yes |
| D5 | three members; the new `Display` arm stands before the old one | yes |
| D6 | `error_of` sends three fields; literal unchanged | yes |
| D7 | SKP-V0.md untouched; its note is owed | yes |
| D8 | `formFamilyForCode` gives `identity`; no `rowPositionOffer` | yes |
| D9 | a reopen gives no form (`options.reopen !== undefined ? null`) | yes |
| D10 | `candidate_identity_columns` lists Int64 and UInt64 only, in schema order, no name with a comma | yes |
| D11 | no command calls `build_tiers`; no `identity_file_index` | yes |
| D12 | "the file has no such column" stands before the new check | yes |
| D13 | item 3 and QUICKSTART still say such a file opens; no item 106; item 107 is there | yes, words owed |
| D14 | ADR-016 ends with Amendment 1 and the Note 2026-11-09 | yes, note owed |
| D15 | `kernel/src/publish/mod.rs` refuses the session tier; `publish-bundle` uses `Dataset::open` | yes |

duckdb, arrow and parquet have the same versions on both sides.

- **Entry points, 5:** `Dataset::open`, `open_with_asserted_crs`, `open_with_declared_identity`, `open_with_connections` and `open_cancellable` all go through `open_inner`.
- **Their callers:** `Catalog::open`; `Catalog::open_cancellable`, reached by `SkpHost::open_under` from `open_dataset` and from a project's reopen; and `publish-bundle`.
- **An open that ends as `session-ordinal:file_row_number` over such a file: none found.**

| Way tried | Result |
|---|---|
| Column inside a struct | not matched, rightly (O7) |
| Other letter case, quoted name | refused (O2, R4's F3); the footer's names are compared |
| Renamed at the open | judged before renaming; a rename never makes the bare name |
| Hive keys in folder names | add no column |
| Declared column of that name | its own checks, its own values are the ids (O6) |
| `id` that cannot serve | refused for itself (B1) |
| Tier file, reopen, `publish-bundle` | the same check |

- **A file refused that should open:** none beyond the declared limit, a column whose values equal the row positions.
- **An edge, true as it is:** in a file with `ID` then `id`, the second is read as `id_1`, so no field is named `id`. With the column beside it, the file is refused.

## Check 4. The message
- The arm fires only where `detail` equals `own_row_number_detail(column)`. The one builder makes both from the same `own`, so it cannot miss.
- Every other `detail` of the variant is the engine's own text and none can equal S-1.
- No letter of another refusal changed.
- M11 shows the arm is what gives the message.

## Check 5. My runs
Each in its own hold with the floor check first, and each tree restored (`status after: []`, `restored-rc=0`). My scripts had no fault of their own and were not changed. The comparisons are by `r-03-fails.mjs` and `r-04-r4.mjs`.

**R1**, r-20-r1.log, rc=0. The product files equal BASE's (diff-rc=0). Red: O1, O2, O3, O4, K1, each because the open succeeds. Green: O5, O6, O7, B1, P1, W1. As named.

**The new tests at HEAD**, r-21-head.log, rc=0. All twelve green, and the whole files they stand in.

**Eight mutations**, r-22-mut.log, rc=0. Each anchor was counted first (1 each). After each, the whole engine test file, `dataset::tests` and the whole kernel test file ran.

| Id | Changed lines | Red, and where | As named |
|---|---|---|---|
| M1 | the check's block deleted | O1 to O4, K1 (opens); U1 with `Ok` | yes |
| M2 | `file.children.iter().find(\|n\| n.name == identity::FILE_ROW_NUMBER_COLUMN)` for `case_matches` | O2 at its first file; U1 | yes |
| M4 | the check added at the head of `admit_identity` | O5, O6; O2, O4, K1 at the declared open; B1 | yes |
| M11 | the new `Display` arm deleted | O1 at the message; K1 | yes |
| M15 | a `run_identity_scan` call before the check | U1 with `Query` | yes |
| M17 | `.filter(...)` for an integer column only | O3, an open that succeeds | yes |
| M21 | the check moved before the `Mapped` refusal | O2 at the declared open | yes |
| N2 | `.map(\|_\| identity::FILE_ROW_NUMBER_COLUMN)` | O2 at `column`; U1 at the spelling | yes |

No other test went red.

**R4 on the head**, r-23-r4.log, rc=0. The probe file (sha256 8e96cce4168a7e9be96e61f6efd46660be85801af2c14fecd7972c61694b95bb) was untracked and then removed.
- F0 and F8 open, ids 0 to 9.
- F1, F2, F4 to F7 and APP/A2 give the message with `file_row_number`; F3 gives it with `FILE_ROW_NUMBER`.
- DuckDB's own option on F1 to F7: 6 of 6 lines each are binder errors that name the column, in either spelling.
- A plain read of either spelling on F1 and F3 returns the column's values, ten times 7.
- A1 and A2 have the same hashes as on main.

**R5, the tester's, read as the form asks.** Ground: A1 drew 3008 of 3008, A2 537 of 3008. Head: A2 is refused with the message, the form lists `file_row_number` alone, and declaring it is refused ("4096 rows carry only 1 distinct values"); A1 drew 3008 of 3008. As predicted, neither stop met. R6: admission, regression and selection exit 0.

## Check 6. The suites at HEAD
r-24-suites.log, rc=0.
- `cargo test --locked` over engine, kernel and protocol crate: rc=0, 123 targets, 1099 passed, 0 failed, 68 ignored (none added by the twin).
- `npx vitest run`: rc=0, 126 files, 1603 tests. The notice test did not run past its limit.
- `npx tsc --noEmit`: rc=0.
- From the worker's logs: the other six mutations (M5, M6, M7, M16, M19, N1) red as named; fmt rc=0; `npm run verify` rc=0; cites, quotes and test claims PASS, rc=0. No clippy was run (N-1).

## Check 7. The clause tables

**ADR-016's note, as fenced: 0 untrue.** `node r-06-note.mjs`, rc=0. Heading, italic line and first paragraph are main's; the last paragraph is the last sentence of main's second. 1021 bytes without a final newline, sha256 51a1e7cfebbfebd59eda7d344807d9ddee5db21780bfad2c1703fc821a867666, as ruled.

| Clause (paraphrase) | Result, shown by |
|---|---|
| this is main's note without what it says of Amendment 3 and the Note 2026-11-26, which the branch lacks | true; the branch has neither |
| Amendment 1 item 1 identifies by row position, read as `file_row_number` | true; the amendment |
| a column of that name, in any case, is what a read returns | true; R4 F1, F3 |
| DuckDB's own option refuses such a file | true; R4 F1 to F7 |
| the session tier does not serve it; refused whatever type or values | true; O1 to O3, R4 F1 to F7 |
| the user can declare a column, this one included, if it passes | true; O6, K1 |
| a usable `id` or a passing declared column opens as before | true; O5, O6 |

**Item 106: 1 untrue.**

| Clause (paraphrase) | Result, shown by |
|---|---|
| item 3 says a file with no `id` opens by position | true; item 3 |
| with this column, in capitals or not, refused whatever it holds, for the reason given | true; O2, O3, R4 |
| the app then asks to declare a column | true at a direct open; W1, R5 |
| the list names 64-bit columns only; type a narrower one | true; `candidate_identity_columns`, the form's text field |
| that column too, on those terms | true; O6, R5 |
| no column can serve, no open | true; R5's A2 |
| a project saved with no declared column, whose file has such a column, is refused | **untrue as written; W-1** |
| no form there; open the file, declare, save in another folder | true; `runAdmitPath`, SKP-V0 section 11.3 |
| the old project's filter, style and view are not taken over | true; App.tsx takes `workspace.filter` only from a reopen, and openProject.ts alone reads the style and view |

**Item 3's sentence: true** (O1 to O3, O6). **QUICKSTART's words: true** (capitals are left to item 106). **engine/README.md, one sentence and two pointers: true;** O1 and K1 exist and assert what the rows say.

**SKP-V0's dated note: 0 untrue.** One more cause: O1. Any A-to-Z case: O2, F3. `detail` names column and reason, and `message` is `refused: ` and that `detail`: K1, P1. No code, key or member changed, so the literal stands: check 1, `error_of`.

**Other texts made untrue: none.** KNOWN-LIMITATIONS items 20, 42 to 44, 53 and 85 stand. In the walkthrough, every row that speaks of the session tier, of a file with no `id` or of the declaration form was found by search and read: C2, C3, I4, I8, M10, N1 to N3 and the two summary rows. None opens a file with this column. README.md's general line stays by ADV-2026-12-24-44 item 5.

## Check 8. The amendment, and `verify-mutation`
- **Amendment 1 is right and whole.** The base is as named; its first parent is d1769d5cc11063c04f0d6bf8fdf111ebdc01d922. No named product folder differs from 514f9e11 to BASE. By `git diff --name-only` the two earlier twins changed 14 files, and of section 7's files KNOWN-LIMITATIONS.md alone. `kernel/tests/manual_walkthrough_fixtures.rs` is one of the 14.
- **The two tests:** both have their mutations recorded with OBSERVED lines. I saw O2 red under M1, M2, M4, M21 and N2. W1's under N1 is in the worker's log.
- **Why the script misses them:** the nearest "mutation" stands 525 characters before O2's name and 592 before W1's; its window is 500 (`node r-05-mention.mjs`, rc=0).
- **The smallest change, one word each,** tried in memory with the script's own `hasMutationMention`; both then give true:
  - engine/tests/own_row_number_column.rs, in the comment above O2: `N2: fails at the first` becomes `Mutation N2: fails at the first` (105 characters off). Rewrap that line.
  - frontends/shell/src/skp/__tests__/fixtures.test.ts, in the comment above W1: `// N1: fails at` becomes `// Mutation N1: fails at` (362 off).

## Check 9. Section 8, and the pull request's body

| Sight | |
|---|---|
| 1 other change of main, or section 2.6 | clear (r-02, D2) |
| 2 merge of main, other base | clear |
| 3 literal, variant, code, field, member, `pub` | clear |
| 4 S-1 twice or in other words | clear |
| 5 another refusal's words, or the arm reached by another detail | clear (check 4) |
| 6 new statement, read or connection; the option; type or values read | clear (U1, M15, M17) |
| 7 reached with an `id` or a declared column, or after renaming | clear (M4, M21; `file` is the footer's names) |
| 8 product line of shell, kernel, protocol; SKP-V0.md | clear |
| 9 dependency, lockfile, workflow, version | clear |
| 10 file outside section 7; ADR-016 above its end; the two test files; item 107 | clear |
| 11 changed assertion in an existing test | clear; one call gained an argument |
| 12 OBSERVED copied, or at a wrong commit | clear; all name 64f99626a, the HEAD of the worker's mutation log, and the eight I repeated read the same |
| 13 probe, its files, conflict marker | clear |
| 14 unruled words | clear; none in the range |
| 15 tag message, release notes | clear |
| 16 claim of speed | clear |

**The pull request's body.** I found no draft of it, so I checked section 9 item 6's bullets.
- What a user sees, the branch's fault before the twin, no release has it: true (R1, R4, R5; this checkout has no v0.2 tag, and the brief says v0.2.0 is not tagged or released).
- No column that can serve, no open: true.
- A project over such a file is refused: true, since "such a file" there has no `id`.
- Literal unchanged: true. The declared name read under another name is still refused: true (D12).
- **To be complete, add one line:** such a file is refused even when the column's values equal the row positions, until a column is declared; and `publish-bundle`, which offers no way to declare one, refuses it at the open, where it refused it later before.
- The body must not claim a clippy run.

**Seam, engine to kernel to wire to shell:** the kernel's `error_of` reads the three members the engine gives. K1 starts from a real file and compares with the fixture that P1 and W1 read; R5 shows the whole way in the app.

## Check 10. The human's three rules of 2026-12-17
The words are from item 5 of the message filed on main.
- "An operation says which records it will use, and how many when that is known, beside its button.": **kept.** No button or operation is added or changed.
- "Scrolling never changes a control that is not open.": **kept.** No control is touched.
- "Opening a tool never moves the map.": **kept.** No tool or map move is touched. No product line of the shell is in the range.

## Check 11. Posture
Posture (a): changes nothing. The twin compares names already in memory. No predicate, engine setting or extension changes, and no caller's text newly reaches SQL.
Posture (b): changes nothing. No file of the data plane's admission of a consumer is in the range.
Posture (c): changes nothing. No command, page call or capabilities file is in the range. `open_dataset` keeps its members and opens fewer files.

## Findings
**Correctness:** none. **Evidence:** none. **Architecture:** none.

**Documentation (none blocks):**
- **D-1. The two mutation comments.** Must be fixed before the merge, in check 8's words. Comments only. The form's R7 predicted no miss, so the closing amendment records that two were missed.
- **W-1. Item 106's project clause.** Must be fixed before those words land; they are not in this range.
  - A file that also has a usable `id` opens by it (O5). A project over it saves no declaration, since `mapped_column` in kernel/src/dataset_ref.rs gives one only for `Mapped`. That project reopens and is not refused.
  - Not the human's wording; it is the advisor's (ADV-2026-12-24-44 item 3).
  - Words: "A project that was saved with no declared column, and whose file has such a column and no `id` column, is refused when you open it, and no declaration form is shown there: open the file itself, declare a column and save a project in another folder."
  - Clauses:
    - no declared column: `mapped_column`
    - such a column and no `id`: the no-field arm of `admit_identity`
    - refused at the reopen: `open_under`, the same check
    - no form: `runAdmitPath`
    - another folder: SKP-V0 section 11.3
- **N-1. Clippy.** The form's R2 says "as CI runs it"; no workflow of the branch or of main runs it. Record that in the closing amendment. Optional.
- **N-2. `IdentityUnusable`'s doc in error.rs says "All five are".** A name with U+0000 is a further cause, already uncounted on BASE. Optional: "They are".

## For the advisor, in one place
1. W-1's words for item 106.
2. The other proposed texts are true as they stand: ADR-016's note, item 3, QUICKSTART, engine README, SKP-V0's dated note.
3. D-1: one word in each of two test comments, by the worker.
4. The extra line for the pull request's body (check 9), and N-1's record.

## Files and scripts
**Read whole:** the form with Amendment 1; the piece's form; rulings ADV-2026-12-24-21, -34 and -44; the human's design message of 2026-12-17; both form gates; the worker's and the tester's reports; the twin's whole diff.
**In part or by search:** engine dataset.rs, identity.rs, error.rs; kernel skp.rs, lib.rs, dataset_ref.rs, publish and publish-bundle.rs; the shell's App.tsx, admission and project files; SKP-V0.md, KNOWN-LIMITATIONS.md, ADR-016, QUICKSTART.md, README.md, engine/README.md, the walkthrough; scripts/plan/verify-mutation.mjs; the worker's logs.

Scripts, too long to print here (bytes, sha256):
- r-01-bounds.mjs 8470 38ef8bc4e29af7f830a8796e08c2e07fc54c421f441515821fd12c96fa22d45e
- r-02-lines.mjs 1459 c0ff605d8c3db83f71ba953d4112ff71f5db5cd337ab6755110c7780d0cef9cf
- r-03-fails.mjs 2659 8767b475f2b25978ecb03afd644f232f1deb3ac36b8833337a9a14e9bc3bb25c
- r-04-r4.mjs 1262 2e94b7a127d7215870d43ba1348dc62c6e223f57de26f9c6dfdb6b639c0573b5
- r-05-mention.mjs 1523 54f8d30bb6f8be47816a64d4a9dcba6d86f4bd3b6b418dda439670ff857c35d6
- r-06-note.mjs 1893 a632a3a5cd0c3b8a382e16ace61a0dcb3802da1f197b5bd190f8e591f058e691
- r-10-r1.sh 2071 148c9781644c6fd297cdfc2f23faf1943e68a0bed990ecab8484a136a2aca7ce
- r-11-head.sh 1649 605cb97c41c180be43d4a76e21ffdb5344ea78b92b94a432c9ad39117d550268
- r-12-mut.sh 2627 2b83b8ba3cb846cad0c6ffec9c8d4122d7074848356b469cd42d68cefc566472, with eight r-12-*.sed
- r-13-r4.sh 890 bec1fc5058f1d42de9a11fba33088e25013988b3bde545cdc4aaded40214a92c
- r-14-suites.sh 876 2e202d0a98f06c1617e6c41bb9b4df250b25eaae2691e36903bf3561a633415d

**Floor at the end:** `/c above floor`, `/d above floor`, rc=0; the same before and after every run. **Final tree:** HEAD 79730ba29d4ade202b73ac7c708282e42d459a9b, porcelain empty, `diff --exit-code HEAD` rc=0. All holds released; nothing of mine runs.

REPORT PATH: state/consults/gates/2026-12-25-v0-2-twin-3-a-files-own-row-number-column-is-refused-build-gate-reviewer.md

No call was refused.

---

*Filed by the custodian as it arrived, (19639 bytes, sha256 9798d0d7b7c558d4cc9c07b632c61b2d02f0efc0156e1a03eddc65200518864e).*
