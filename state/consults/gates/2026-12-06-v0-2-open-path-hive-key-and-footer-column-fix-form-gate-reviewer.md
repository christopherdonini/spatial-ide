*The reviewer's form gate for the PLAN node `v0-2-open-path-hive-key-and-footer-column-fix`, attempt 1, at main `d4bf02f075301d293873a1647e5119cf65690486` (node:v0-2-open-path-hive-key-and-footer-column-fix@form-gate-reviewer), read only in the same three read checkouts, with light scripts in its own folder D:/wt-data/v02fix-fg-rev, no build or run, and no git command that writes. Its dispatch noted at 2026-12-06T04:06:54Z (the hold note). Filed by the custodian from the agent's final message, received at or before 2026-12-06T04:18:50Z (date -u, the hold note), with the harness's two-space indent removed; the agent wrote no file. Its run, by the facts script (ADV-2026-11-26-02): records from 2026-12-06T04:06:42.356Z to 2026-12-06T04:17:26.711Z, 85 on claude-opus-5-5; Bash 90, Read 6 only; 45 Bash calls that the facts script marks as naming the custodian's live checkout by their working folder only (via cwd, the harness's start folder), none by a path. Nothing in this report is applied: its amendment words went to the advisor beside the other gate's (ADV-2026-11-27-10 item 2), and the advisor rules every item in one ruling after reading both reports whole; nothing is appended to the form before that ruling.*

---

VERDICT: FAIL — main @ d4bf02f075301d293873a1647e5119cf65690486 (the form's commit): three words-only defects in the form block code. (C-1) If the worker copies T-D's text byte for byte, as the form directs, rust-fmt.yml goes red. (E-1) T-D's RECORDED MUTATION clause is untrue at the head. (E-2) §5's "exactly" prediction for M6 does not say which tests the run covers, and by reading it fails if the lib tests run. The amendment below closes all three. Everything else checked holds: 10 of 13 hunks apply as-is, T-D fits the branch, item 85's bytes and the E8 quote match their sources, and the ceiling holds.

## Check 1: the edits as applied
Script: D:/wt-data/v02fix-fg-rev/c1-apply-edits.mjs, exit 1. Exit 1 means differences exist, which is expected. Output is in c1-out.txt and the rebuilt text in c1-built.md.
- The script parses E1 to E26 and applies each one. Every Old and Anchor was found exactly once.
- For E14 it copies the single line of the ADV-2026-12-05-42 item 5 fence into the draft's second-comment line, before ` -->`. The copied line is 334 bytes and begins with a space.
- It drops the draft's first four lines, and everything from the blank line before "## Files read" to the end.
- It then diffs the result against the form, line by line. E14's line came out byte-equal to the form, with no difference.

Every difference, given whole. "built" is the draft with E1 to E26 applied; "form" is the committed form.
1. form line 11 replaces built line 11. Built: `  - None of the three rulings is filed on main yet. They are cited by ruling and item.` Form: `  - The three rulings are filed on main: ` followed by the three paths of ADV-2026-12-05-32, -33 and -37 under state/directives/ (all three exist at d4bf02f0). **The header does not name this change**: its "How this form was made" line lists only the fills of ADV-2026-12-05-42 items 8 and 10 and the Rule (00) line. The edits' "Not carried without a decision", item 3, left this line to the custodian. See finding D-1.
2. form line 15, the Rule (00) fill. The header names it.
3. form lines 20 and 21, added: the two custodian lines "Where lead-data read" (item 10) and "How this form was made". The header names them.
4. form line 140 replaces built line 138. `<IGNORE_SOURCE>` became the branch file at 7402b645, "the one `ignore` value that its sixteen ... attributes share". `<TIMESTAMP_SOURCE>` became main's T-D at 3debf439, "the third argument of T-D's `IdentityDeclaration::new`". These are item 8 fills.
5. form line 148: the ignore placeholder filled with `"boundary: application directories and free space (engine/src/app_dirs.rs, engine/src/lod.rs); deferred by engine/LOD-PREREGISTRATION.md Amendment 8(a)"`. Item 8.
6. form line 157: the timestamp placeholder filled with `"2026-12-03T00:00:00Z"`. Item 8.
7. form line 295 replaces built line 293 (`- Free before dispatch: \`<D_FREE_MB_BEFORE>\`.`). The form has: 51,915 MB at 2026-12-06T03:53:32Z, plus a sentence the custodian added. That sentence says the figure is below 40,960 + 6,058 + 7,378 (= 54,396), so rebuildable output is removed first under the human's directive on D: of 2026-11-29 (the file exists), and the tester takes df again. This is item 8, but it goes beyond the figure.
8. form line 300 replaces built line 298: `` `<D_FREE_MB_BEFORE>` minus the drops above, as they fall `` became "The free space the tester reads before the first run, minus the drops above as they fall". Item 8.

## Check 2: the as-is claim (§0.1, §2.1, §2.2)
Script: D:/wt-data/v02fix-fg-rev/c2-apply-check.sh, exit 0. For each of PR 381's files, `git -C D:/wt/read-1205s diff 3debf439^1 3debf439 -- <f>` is piped into `git -C D:/wt/read-1205r apply --check`. The parent check of 3debf439 is e1eced01. The three error lines are rewritten so that no path is followed by a colon and a digit.

| # | File | apply --check exit | First error line |
|---|---|---|---|
| 1 | KNOWN-LIMITATIONS.md | 1 | error: patch failed, KNOWN-LIMITATIONS.md, at its line 232 |
| 2 | engine/src/dataset.rs | 0 | none |
| 3 | engine/src/index.rs | 0 | none |
| 4 | engine/src/layout.rs | 0 | none |
| 5 | engine/src/lod.rs | 1 | error: patch failed, engine/src/lod.rs, at its line 1813 |
| 6 | engine/src/stream.rs | 0 | none |
| 7 | engine/src/trace.rs | 0 | none |
| 8 | engine/tests/admission_format_semantics.rs | 0 | none |
| 9 | engine/tests/admission_property_campaign.rs | 0 | none |
| 10 | engine/tests/b1_projection_hostile_names.rs | 0 | none |
| 11 | engine/tests/covering_case_collision.rs | 0 | none |
| 12 | engine/tests/lod_tier_builder.rs | 1 | error: patch failed, engine/tests/lod_tier_builder.rs, at its line 1912 |
| 13 | engine/tests/read_parquet_file_only_scan.rs | 0 | none |

This matches the form: 10 of 13 apply as-is, trace.rs among them; lod.rs gets no change; lod_tier_builder.rs is adapted (§2.3); KNOWN-LIMITATIONS.md is handled by §2.4.

Supporting commands:
- `git diff --stat e1eced01 7402b645` over the nine "identical" files gives empty output, exit 0.
- `git cat-file -e e1eced01:engine/tests/read_parquet_file_only_scan.rs` gives exit 128. The file is absent at the fix's base and on the branch, so "new on both sides" holds.
- The trace.rs base-to-branch diff is the `CANCELLATION_REQUESTED` doc comment only (3 lines become 2). That matches §0.1 row 5.
- `grep -c identity_file_index` on the branch's lod.rs gives 0.

## Check 3: T-D against the branch (§2.3)
Scripts:
- D:/wt-data/v02fix-fg-rev/c3-td.mjs, exit 0.
- D:/wt-data/v02fix-fg-rev/c3c-helpers.mjs, exit 0. An earlier c3b-helpers.mjs died with a regex SyntaxError because the shell collapsed its backslashes. I deleted it from my folder and replaced it with c3c.

Each name T-D uses, by path and symbol. BRANCH means D:/wt/read-1205r at 7402b645.
- **`scratch_dir`**: `fn scratch_dir(name: &str) -> PathBuf` in engine/tests/lod_tier_builder.rs.
- **`dense_circle`**: `fn dense_circle(cx: f64, cy: f64, r: f64, n: usize)` in the same file.
- **`write_source`**: `fn write_source(path: &Path, geo_key: &str, rings: &[(u64, Vec<Vec<[f64; 2]>>)])` in the same file. It creates the parent folder itself.
- **`geo_key`**: `fn geo_key(crs_json: &str) -> String` in the same file.
- **`lv95_definition`**: `fn lv95_definition() -> String` in the same file.
- **Same text on both sides**: all of these helpers, and `test_bbox_fields`, are byte-equal on BRANCH and FIX (c3c). engine/src/crs_catalog.rs and engine/src/wkb.rs are the same at e1eced01 and 7402b645.
- **`CancelToken`**: imported (`use spatial_engine::cancel::CancelToken;`). `pub fn new()` is in engine/src/cancel.rs. Note that cancel.rs differs heavily between the fix's base and the branch; `new` exists on both.
- **`Dataset::open_cancellable`**: in engine/src/dataset.rs, taking `(path: impl AsRef<Path>, assertion: Option<CrsAssertion>, declared_identity: Option<IdentityDeclaration>, cancel: &CancelToken, connections: PoolConfig)`. T-D's arguments `(&d, None, Some(skip), &cancel, PoolConfig::default())` fit it.
- **`PoolConfig::default`**: `impl Default for PoolConfig` in engine/src/pool.rs, re-exported from engine/src/lib.rs as `pub use pool::{..., PoolConfig, ...}`.
- **`IdentityDeclaration`**: `pub mod identity` in lib.rs. `pub struct IdentityDeclaration` has the public fields `column`, `by`, `at` and `skip_uniqueness_check: bool`. `pub fn new(column: impl Into<String>, by: impl Into<String>, at: impl Into<String>)` sets `skip_uniqueness_check: false`. So the struct-update `{ skip_uniqueness_check: true, ..IdentityDeclaration::new(...) }` compiles by reading.
- **`EngineError::IdentityUnusable`**: in engine/src/error.rs, with fields `column`, `detail` and `candidate_columns`. `{ detail, .. }` fits it, and the enum has a Display impl for `{other}`.
- **`the_second_run_half_of_the_two_runs_test`**: present once, and it is the last fn in the file, so "appended after it" means the end of the file.
- **The detail**: `admit_identity`'s declared arm on BRANCH gives `"the file has no such column"`. dataset.rs, identity.rs and error.rs are identical between e1eced01 and 7402b645.

Imports: BRANCH lacks **both** added imports. `use spatial_engine::identity::IdentityDeclaration;` and `use spatial_engine::PoolConfig;` each appear 0 times.

Bytes:
- The 16 `cfg_attr(not(windows), ignore = ...)` attributes in BRANCH's file share one `ignore` value, and T-D's value is byte-equal to it.
- T-D's timestamp `"2026-12-03T00:00:00Z"` is byte-equal to the third argument of FIX's T-D `IdentityDeclaration::new`.
- **Layout, though: BRANCH's 16 attributes are rustfmt's four-line form. The form gives T-D's as one line of 188 bytes** (finding C-1).

Form's T-D compared with FIX's T-D, by reading:
- **Same path**: `<scratch>/lod-id-D/year=2024/source.parquet`.
- **Same rings**: 23 circles, `dense_circle(2_600_000.0 + i as f64 * 47.0, 1_200_000.0, 22.0, 144)`.
- **Same schema and values**:
  - `id` UInt64 non-null with values i + 0;
  - `bbox` as a struct of four Float64;
  - `geometry` as Binary;
  - the same geo key, writer properties and SNAPPY compression.
- **Same parquet version**: 58.4.0 in both lockfiles.
- **Differences**: FIX goes through `identity_source` and `write_source_with_ids`, while the form builds the rings inline and calls the branch's `write_source`. FIX's rings and attribute are in rustfmt layout and the form's are not.
- "Reproduce the bytes" is true by reading. It was not run.

## Check 4: item 85 (§2.4, §8 item 8)
Script: D:/wt-data/v02fix-fg-rev/c4-item85.mjs, exit 0. A first run gave exit 1 because my script tested the wrong line index (6 instead of 7). I fixed it with an anchored sed and re-ran.
- The form's fence holds 9 lines, and the ninth is blank.
- Lines 1 to 7 and line 9 are byte-equal to FIX's KNOWN-LIMITATIONS.md from the column-0 comment, which is found once.
- Line 8, the second comment, equals FIX's line with the ruling's one fence line inserted immediately before its only ` -->`. The ruling has one ````text fence, of one line.
- The line after the nine in FIX is `## On main since v0.1.0 — not in any release yet`.

Placement on BRANCH:
- The branch has no line starting `85. `.
- Its lines 222 to 230 are byte-equal to FIX's lines 222 to 230: item 44's column-0 comment, item 44, its comment, a blank, the 2026-11-16 paragraph, its comment, a blank.
- Its line 231 is the heading.
- Under §2.4's words, the nine lines go between the branch's blank line after the 2026-11-16 paragraph's comment and the heading "On main since v0.1.0 — not in any release yet", where FIX has them.

## Check 5: the ceilings (§7)
Script: D:/wt-data/v02fix-fg-rev/c5-ceiling.mjs, exit 0.

| File | PR 381 numstat (+/−) | PR 381 total | Carried total |
|---|---|---|---|
| KNOWN-LIMITATIONS.md | +3 −3 | 6 | 9 (nine lines inserted; the sentence sits inside a line) |
| engine/src/dataset.rs | +69 −10 | 79 | 79 |
| engine/src/index.rs | +5 −2 | 7 | 7 |
| engine/src/layout.rs | +4 −2 | 6 | 6 |
| engine/src/lod.rs | +7 −6 | 13 | 0 |
| engine/src/stream.rs | +10 −6 | 16 | 16 |
| engine/src/trace.rs | +1 −1 | 2 | 2 |
| engine/tests/admission_format_semantics.rs | +68 −0 | 68 | 68 |
| engine/tests/admission_property_campaign.rs | +24 −6 | 30 | 30 |
| engine/tests/b1_projection_hostile_names.rs | +119 −2 | 121 | 121 |
| engine/tests/covering_case_collision.rs | +193 −13 | 206 | 206 |
| engine/tests/lod_tier_builder.rs | +69 −13 | 82 | 28 (2 imports, 1 blank line, 25 lines of T-D as laid out in the form) |
| engine/tests/read_parquet_file_only_scan.rs | +65 −0 | 65 | 65 |

- PR 381 totals 701. The carried change is 12 files and 637 lines, against the form's estimate of about 649 and its ceiling of 800.
- In rustfmt layout (C-1), T-D grows by about 11 lines (the attribute +3, the rings +6, and probably the `let d` chain +2), giving about 648. That is still under 800.
- This form's §7 gives one total ceiling, not one per file as the model form's §7 did. That is not a defect I can tie to a rule.

## Check 6: the mutations (§4)
Script: D:/wt-data/v02fix-fg-rev/c6-tscan.mjs, exit 0. A first run died with a SyntaxError because the shell collapsed a backslash; I fixed it with an anchored sed.

The script ports T-SCAN's counting rule from FIX's read_parquet_file_only_scan.rs and runs it over the branch's engine/src as it stands after the hunks. It takes dataset.rs, stream.rs, index.rs and layout.rs from FIX, because those four are equal at base and branch.
- **T-SCAN**: exactly one line is counted, in dataset.rs, `format!("read_parquet({arg}, hive_partitioning = 0)")`. Every other `read_parquet(` line is a comment line (dataset.rs, layout.rs, stream.rs, trace.rs) or sits in a test module. So §4's reading holds.
- **M6**: `read_parquet_file_only` exists after the hunks (dataset.rs, `pub(crate)`). The named tests go red by reading, as the fix's gate recorded: 11 red across five files. T-D goes red on the branch too, but **not by the route its comment states**. FIX's `open_inner` calls `probe_schema` (which uses `read_parquet_file_only`), then `read_file_names` (the footer), then `check_names_align`, and only later `admit_identity`. Under M6 the probe gains `year`, so m = 4 and n = 3. `check_names_align` (`m != n`) refuses `InternalInconsistency`, and T-D fails at its `Err(other)` arm. The open does not succeed (E-1).
- **M6 and the SQL-TEXT tests**: the three SQL-TEXT tests in stream.rs's test module assert `FROM read_parquet(?, hive_partitioning = 0)` in `build_sql`'s text. Under M6 they would also go red if run, but §4's M6 row does not name them (E-2). The fix's gate ran M6 over five integration files only (its run r-32).
- **M8**: S6 is in `SpatialIndex::build_observed` (FIX index.rs, `crate::dataset::read_parquet_file_only(&format!(`); S7 and S8 are in layout.rs. Spelling any of them inline without the option adds a counted line, so T-SCAN goes red, and only T-SCAN, by reading.
- **M10, M11**: no target on the branch; dropped, as the form says.

## Check 7: the byte-copies and quotes
Scripts: D:/wt-data/v02fix-fg-rev/c7-quotes.mjs, exit 0; c4 and c3 as above.

| Span | Source | Result |
|---|---|---|
| §0.5 (E8) quote | the first bullet of item 3 in state/directives/2026-12-06-the-humans-message-before-block-vi-...md | byte-equal to the whole bullet text; occurs once |
| §6.2 session-log text | BRANCH frontends/shell/e2e/regression.mjs | present, once |
| §0.3 "where the pull request's own CI does not run them" | ADV-2026-12-05-32 item 8 | present |
| R1 "Finished ... 12m 58s" (an elision) | the build worker report | present |
| R6 "12m 59s" | the R6 tester report | present |
| The heading "On main since v0.1.0 — not in any release yet" and the title "Known limitations — Spatial IDE v0.1.0" | BRANCH KNOWN-LIMITATIONS.md | both present |
| The e2e README section "The store of a launched app (scratch store)" | main | present |
| `"the file has no such column"` | BRANCH dataset.rs | present |
| §0.2's paraphrase of `column_index`'s detail | BRANCH lod.rs; the format string is `column \`{name}\` is not in the source schema` | labelled paraphrase, and faithful |
| T-D's ignore text and timestamp | as in check 3 | byte-equal |
| The nine lines and the fence sentence | as in check 4 | byte-equal |

No `path:digit` token is in the form; the only word:digit matches are inside timestamps.

## Check 8: §5 and §8
§5:
- Each prediction is stated before any outcome and is checkable at a gate, except two:
  - **M6/M8 "exactly"** names no test scope (E-2).
  - **"renders item 85 as 85"** names no instrument (D-4).
- The Governance CI prediction is deferred correctly to an amendment.
- Invalidators and the Falsification are checkable. The Falsification does not fire: dataset.rs is identical at e1eced01 and 7402b645.

§8:
- Items 1 to 12, 14 and 15 can be enforced by diff, script or reading. Item 13 rests on the run reports.
- **Gap**: nothing blocks an as-is file whose text differs from PR 381's hunk. Item 11 catches only additions. Nothing blocks a T-D that departs from §2.3 beyond layout (D-3).

## Check 9: Posture (ADV-2026-11-29-06 item 2), on the change as declared
Read: the branch's docs/09, all 63 lines.

Posture (a): changes nothing. No capability grant, local socket, telemetry or predicate-admission code is in the change: no kernel/src, frontends/, capabilities/ or Cargo path, and engine/src/predicate.rs is untouched. The statement a filter is composed into (`Dataset::build_sql`) keeps the filter's text in its WHERE unchanged, and its FROM becomes `read_parquet(?, hive_partitioning = 0)`, which reads the file's own columns only. The campaign oracle's FROM rule follows that two-child shape, as on main.

Posture (b): changes nothing. No protocol/ or kernel/src path is in the change, so ticket minting, `TAG_START` handling and origin admission are untouched.

Posture (c): changes nothing. No frontends/, Tauri command or capabilities/ path is in the change, and §8 item 6 blocks one.

## Findings

**C-1 (Correctness). Must be fixed before code. Words only (a form amendment).**
- **Where**: §2.3's T-D text.
- **What is wrong**: the attribute line is 188 bytes on one line. The branch's 16 attributes, and FIX's own T-D, are in rustfmt's four-line form. The `.map(|i| (i, dense_circle(...)))` line is laid out differently from FIX's rustfmt-checked `identity_source`, whose rings expression is the same at the same indent.
- **Why it blocks**: §0.3 runs rust-fmt.yml (`cargo fmt --all -- --check`), and §2.3 says "The worker copies from the form". A byte-for-byte copy fails that check.
- **The form's own claim**: §2.3's "carries the ignore attribute ... byte for byte" holds only of the value, not of the attribute.

**E-1 (Evidence). Must be fixed before code. Words only.**
- **Where**: T-D's comment, "→ the open succeeds and this test fails".
- **What is wrong**: this is untrue at the head by reading (check 6). Under M6, `check_names_align` refuses `InternalInconsistency` before `admit_identity` runs.
- **What still holds**: T-D still goes red, so §4's M6 row stands.
- **On main**: FIX's T-D carries the same clause. That is a lead for main, outside this piece, for the advisor.

**E-2 (Evidence). Must be fixed before code, since it is a prediction. Words only.**
- **Where**: §5's "M6 and M8 turn red exactly the tests named in §4".
- **What is wrong**: the run's scope is not given. By reading, M6 also turns the three SQL-TEXT tests red, and §4's M6 row omits them. The filed run of the fix covered five integration files.

**D-1 (Documentation). Must be fixed before the merge. Words only.** The header's "How this form was made" line does not name the custodian's rewrite of the Authority bullet on the three rulings (check 1, difference 1). Its claim that the revision-1 edits read "only four files" leaves out SIZES.txt, which the edits' own Reads line names.

**D-2 (Documentation). For the advisor; I do not choose a reading.**
- **The sentence**: ADV-2026-12-05-42 item 5's sentence in item 85's second comment, "the files and the commit that this comment and the comment above it name are on `main` and not in this branch's tree".
- **Reading (i)**: "the files" are the records (the fix's form, consults and drafts, all absent at 7402b645), and "the commit" is a0bbab20. On that reading it is true.
- **Reading (ii)**: everything the two comments name. On that reading it is untrue:
  - engine/src/dataset.rs, kernel/src/skp.rs, frontends/shell/src/filter/FilterPanel.tsx, Cargo.lock and the other code files named are in the branch's tree;
  - b391e43622056324c56d35cc33065305140a8415, the v0.1.0 tag the first comment names, is an ancestor of 7402b645;
  - 9770826330b7 and a0bbab20 are not;
  - the comments name three commits, while the sentence says "the commit".
- **Why I give no words**: §8 item 8 binds the sentence's bytes to the fence, so a change needs the advisor's own words.

**D-3 (Documentation). Must be fixed before the merge; better before code. Words only.** §8 has no item for an as-is file whose diff departs from PR 381's, or for a T-D that departs from §2.3 beyond layout. Item 5 of the amendment below adds one.

**D-4 (Documentation). Must be fixed before the merge. Words only.** §5's render prediction names no instrument. Item 6 of the amendment below names one.

**Old strings.** Each Old below was checked by D:/wt-data/v02fix-fg-rev/c10-olds.mjs (exit 0) and occurs exactly once in the form. The form is append-only, so the fix is this §10 amendment, given whole. The custodian assigns its number; it goes to the advisor before any commit.

````text
## Amendment <n> — 2026-12-06 — the reviewer's form-gate words: T-D's layout and its mutation clause, M6's run, §8 item 16, the header; made before any code, build or run

Made before any code, build or run, on the reviewer's form gate of this form at d4bf02f075301d293873a1647e5119cf65690486; no outcome has been seen.

1. **T-D's layout (§2.3).** The worker copies §2.3's T-D text as items 1 and 2 leave it, adds the two imports, then runs `cargo fmt --all` with the toolchain rust-fmt.yml pins. A layout change rustfmt alone makes is not a departure from §2.3; no token changes, and the ignore value and the timestamp stay byte-equal to their sources. Two layouts are given from rustfmt-checked twins (the branch's sixteen tier-test attributes; main's `identity_source` at 3debf439):
   - Old:
     `#[cfg_attr(not(windows), ignore = "boundary: application directories and free space (engine/src/app_dirs.rs, engine/src/lod.rs); deferred by engine/LOD-PREREGISTRATION.md Amendment 8(a)")]`
     New:
     ```
     #[cfg_attr(
         not(windows),
         ignore = "boundary: application directories and free space (engine/src/app_dirs.rs, engine/src/lod.rs); deferred by engine/LOD-PREREGISTRATION.md Amendment 8(a)"
     )]
     ```
   - Old:
     `        .map(|i| (i, dense_circle(2_600_000.0 + i as f64 * 47.0, 1_200_000.0, 22.0, 144)))`
     New:
     ```
             .map(|i| {
                 (
                     i,
                     dense_circle(2_600_000.0 + i as f64 * 47.0, 1_200_000.0, 22.0, 144),
                 )
             })
     ```
   With the first, §2.3's "carries the ignore attribute the branch's tier tests carry, byte for byte" holds of the whole attribute.
2. **T-D's mutation clause.** Old:
   `// \`engine/src/dataset.rs\` → the open succeeds and this test fails.`
   New:
   ```
   // `engine/src/dataset.rs` → the schema probe lists a `year` column the footer lacks, so
   // `check_names_align` refuses the open `InternalInconsistency` and this test fails at its
   // `Err(other)` arm.
   ```
   R4 records the arm T-D fails at.
3. **M6 and M8: the run and §5.** M6 is run over b1_projection_hostile_names.rs, covering_case_collision.rs, admission_format_semantics.rs, lod_tier_builder.rs and read_parquet_file_only_scan.rs; M8 over read_parquet_file_only_scan.rs. §5's "M6 and M8 turn red exactly the tests named in §4" is read over those runs. By reading, M6 also turns red the three SQL-TEXT tests in stream.rs's test module, which assert `hive_partitioning = 0` in `build_sql`'s text; they are outside the M6 run and the prediction does not count them.
4. **The header.** The custodian's "How this form was made" line also covers the Authority bullet naming the three rulings' filed paths, which replaced the draft's bullet saying they were not yet filed (the edits' "Not carried without a decision", item 3). The revision-1 edits read SIZES.txt beside the four files copied from main (the edits' Reads line).
5. **§8 item 16.** A file of the ten as-is whose diff against `origin/release/v0.2` is not PR 381's diff for that file (`3debf439^1` to `3debf439`), hunk headers aside; T-D other than §2.3's text as items 1 and 2 leave it, rustfmt's layout aside.
6. **§5's render prediction.** The build gate reads item 85's rendering in the pull request's rendered view of KNOWN-LIMITATIONS.md at the head.
````

Clause check of the words in item 2:
- "the schema probe lists a `year` column": `probe_schema` reads through `read_parquet_file_only("?")`, so with the option removed DuckDB's hive auto-detection adds `year`. That is the fault this piece fixes, and CC-6 went red on main for it.
- "the footer lacks": `read_file_names` reads the footer, which has 3 names.
- "`check_names_align` refuses ... `InternalInconsistency`": m = 4, n = 3, `m != n`. It is called in `open_inner` before `admit_identity`.
- "fails at its `Err(other)` arm": T-D's match handles only `IdentityUnusable`, so any other error reaches `Err(other) => panic!`.
- Who wrote it: this is not the human's wording. It is the text of T-D in a lead-data and custodian form.

Item 1's "probably +2" for the `let d` chain rests on rustfmt's default chain width (the chain is 64 characters, over the default 60). It was not run, so the amendment leaves that line to rustfmt.

## Files read
**MAIN (D:/wt/read-1206c @ d4bf02f0):**
- The form, whole.
- The filed draft, whole.
- The revision-1 edits, whole.
- ADV-2026-12-05-32, ADV-2026-12-05-33, ADV-2026-12-05-42 and ADV-2026-12-06-16, each whole.
- The human's message before block (vi): item 3 only, by grep.
- The model form: §4, §7 and §8.
- The fix's build-gate reviewer report at 4a099740: the M6 and T-D rows and the run table, by grep and sed.
- The build worker report and the R6 tester report, by script for two strings.
- frontends/shell/e2e/README.md, by script for one heading.
- docs/PREREGISTRATION-TEMPLATE.md, by grep.
- The list of files in state/directives for 2026-11-29.

**BRANCH (D:/wt/read-1205r @ 7402b645):**
- engine/tests/lod_tier_builder.rs: head, imports, helpers, the last tests.
- engine/src: lib.rs exports; identity.rs `IdentityDeclaration`; dataset.rs `open_cancellable` and `admit_identity`; pool.rs `PoolConfig`; error.rs `IdentityUnusable`; cancel.rs `new`; lod.rs `column_index`.
- KNOWN-LIMITATIONS.md, by script.
- frontends/shell/e2e/regression.mjs, by script.
- .github/workflows/rust-fmt.yml, whole; product-ci-rust.yml, by grep.
- docs/09_Security_and_Privacy.md, whole.
- Cargo.lock, by grep.
- The engine/src tree, by script, for T-SCAN.

**FIX (D:/wt/read-1205s @ 3debf439):**
- PR 381's diff, per file.
- engine/tests/lod_tier_builder.rs: imports, `write_source`, `write_source_with_ids`, `identity_source`, T-D and the tests around it.
- engine/tests/read_parquet_file_only_scan.rs, whole.
- engine/src/dataset.rs: `open_inner`'s order, `probe_schema`, `check_names_align`, `read_parquet_file_only`.
- engine/src/stream.rs: SQL-TEXT.
- index.rs and layout.rs, by script.
- KNOWN-LIMITATIONS.md, by script.
- Cargo.lock, by grep.

**Scripts** (all in D:/wt-data/v02fix-fg-rev; TMP and TEMP set to D:/wt-data/v02fix-fg-rev/tmp; each run under timeout 120):

| Script | Exit | Notes |
|---|---|---|
| c1-apply-edits.mjs | 1 | differences exist, as expected; output c1-out.txt, c1-built.md |
| c2-apply-check.sh | 0 | per-file results in the check 2 table; patches in c2/ |
| c3-td.mjs | 0 | |
| c3c-helpers.mjs | 0 | c3b-helpers.mjs had a SyntaxError and was deleted |
| c4-item85.mjs | 0 | after one fix by sed |
| c5-ceiling.mjs | 0 | |
| c6-tscan.mjs | 0 | after one fix by sed |
| c7-quotes.mjs | 0 | |
| c10-olds.mjs | 0 | |

No git command that writes was run, and no cargo, npm or gh command.

**df -m at the start:** /c 486679 total, 436190 used, 50490 MB available (90%). /d 476923 total, 425115 used, 51809 MB available (90%).

REPORT PATH: state/consults/gates/2026-12-06-v0-2-open-path-hive-key-and-footer-column-fix-form-gate-reviewer.md

No call was refused.
