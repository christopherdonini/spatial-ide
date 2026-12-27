VERDICT: PASS WITH NOTES — the first batch of the light lane at cdce580aa, reviewer: items IN 7 of 8, OUT 4; words equal 8 of 8; untrue clauses 1; lines 49 in 9 files; posture (a) changes nothing (b) changes nothing (c) changes nothing.

Reviewed: cut/light-lane-batch-1 @ cdce580aa51874a6d2d20b4be4535b53ab6e42f8, base 5f579778d. The tree was clean at the start and at the end.

**Correctness:** one finding, the words of one clause in item 4. The code is not in question. Under the standing form the item is taken out and the batch does not fail.
**Evidence:** none.
**Documentation, must fix before the merge:** none. Two older leads are listed near the end; neither belongs to an item here.

## What holds for every item
- **Kind (1).** Items 1 to 7 are comments and item 8 is a document that sets no rule. None is one of the ten.
- **Behaviour (2).** By my script over the diff, 35 lines changed in the eight source files. 34 are comment lines, one is item 1's empty line, and none is anything else.
- **Words (3).** My script applies the ruled text to each commit's parent and compares the whole file with the commit. All eight are equal, each OLD is found once, and a tampered control was caught.
- **What reads these files.** These tests and scripts walk or name the source files:
  - `h6_the_engine_module_names_no_transport`, `the_engine_source_reads_a_users_file_through_one_spelling`, the two sole-caller scans and the shell's cut-2 scan skip comment lines.
  - `cfg-boundary.mjs` blanks comments first. Its test plants a line in `predicate.rs` at the first public item, wherever that stands.
  - `noCoordinateLeak.test.ts` does read comments, `limits.ts` among them, but only for access to a `coordinate` property. The new line holds none.
  - `citationIntegrity.test.mjs` does not take in `admission-remediation.mjs`.
  - `verify-cites` and `verify-quotes` read source text as text. Both pass.
  - No workflow runs clippy or `cargo doc`, and I found no docs lint set in the tree.

## Item 1, `kernel/src/permission/approval.rs`, dd036347c: IN
1. A comment.
2. Seven lines added, none removed. It is not a doc comment: six plain `//` lines after the module doc, then one empty line. No compiler, linter or test reads it otherwise than as text. Three dated records of 2026-12-18 hold the old file's hash; they describe that day's file, and no check compares them.
3. Equal. The file has the ruling's result hash, 9aa92f21….
4. True, clause by clause:
   - "picked in the shell's Save dialog" stands once in the module doc, under the heading named.
   - The command exists in the shell's `commands.rs` under `#[cfg(debug_assertions)]`.
   - It takes `destination: String` from the page and sets `picked = Some(PathBuf::from(destination))`, where `binding_publish_export` puts the dialog's answer.
   - Both call `publish::run_export`, and the e2e command opens no dialog.
   - The attribute stands on the function and on its entry in `generate_handler!`, so a build with it off does not hold the command.
5. **IN.** Nothing leans on it.

## Item 2, `engine/tests/lod_tier_builder.rs`, 8e0864aaf: IN
1. A comment.
2. Plain `//` lines above `#[test]`. No compiler, linter or test reads them otherwise than as text.
3. Equal.
4. True:
   - "the one function" is `read_parquet_file_only`. `probe_schema` uses it for the Arrow export and for `DESCRIBE`, so without the option both list `year`.
   - `check_names_align` runs straight after the probe and refuses unequal counts as `InternalInconsistency`. `admit_identity` is not reached.
   - The test accepts only `IdentityUnusable`, so the refusal lands in `Err(other)`.
   - It was also seen in a run on the v0.2 branch. The build gate of 2026-12-06 (v0-2-open-path-hive-key, reviewer), under M6, records a footer of 3 columns against a probe of 4, and says "T-D fails at its `Err(other)` arm". I did not run it on main.
5. **IN.** Nothing leans on it.

## Item 3, `kernel/src/publish/mod.rs`, ed6b466d5: IN
1. A comment.
2. The first place is a doc comment on a test function. No compiler, linter or test reads it otherwise than as text: no code fence, no link and no doctest is added. The second place is a plain comment inside the test.
3. Equal, both places.
4. True:
   - The live gate, `admit_attribute_type`, returns `Date32` as itself.
   - It admits a dictionary only if `is_admitted_scalar(value)` holds, and that list leaves `Date32` out. `Dict(Int8, Date32)` falls to `not_publishable`.
   - `a_date_is_admitted_as_itself_and_a_dictionary_over_dates_is_not` pins both.
   - `admit_bundle_format` refuses by its `D::Dictionary(_, _)` arm and never calls the live gate.
5. **IN.** Nothing leans on it.

## Item 4, `engine/src/predicate.rs`, 41bb5d83b: OUT
1. A comment. It meets number 6 of the ten in one clause.
2. A doc comment on a private function. No compiler, linter or test reads it otherwise than as text: no fence, no new link, no doctest.
3. Equal.
4. Clause by clause, against `structural_admit` and the architect's signed clauses of 2026-12-26. Before this commit, `predicate.rs` and the two Cargo files were unchanged since the commit he signed.
   - **"was not walked either": true** (signed b). `date_cast_text` demands `type_info` null, and the date test admits `main.date` and `memory.main.date`, so the name is not in the tree.
   - **"is not dropped": true.** The date test gets a binder refusal for `nosuch.date` and for `nosuchcat.main.date`.
   - **"looks up no function for it": true** (signed d).
   - **"the library looks it up among its types at the bind": untrue as written.** "It" is the schema or catalogue name. Signed clause c says only that the library looks the name up when it binds; "among its types" is new.
     - By section 2 of the same report, the name is first asked of the attached databases, then used as the place to look. Among the types the library looks for `date`.
     - For `nosuchcat.main.date` the lookup ends at the databases with `Catalog … does not exist!`, and no type is looked at.
     - An ordinary filter reaches this case. The comment sits on a docs/09 boundary, and the architect warns that a later piece which attaches a database must look at this again. "Among its types" hides that step.
   - Nothing else beside it reads untrue.
5. **OUT.** Nothing leans on it, and no later commit touches the file, so one revert takes it out cleanly.

This is not the human's wording. Better words:

```text
OLD
/// the bind and at the scan. A schema or catalogue name before `date` in a cast, as in
/// `CAST('2024-03-15' AS main.date)`, was not walked either, and is not dropped: the library
/// looks it up among its types at the bind, and looks up no function for it. This function must
/// never run on text stage 1 has not approved.
NEW
/// the bind and at the scan. A schema or catalogue name before `date` in a cast, as in
/// `CAST('2024-03-15' AS main.date)`, was not walked either, and is not dropped: the library
/// looks it up when it binds, to find a type `date` under it, and looks up no function for it.
/// This function must never run on text stage 1 has not approved.
```

| Clause of NEW | Shown by |
|---|---|
| looks it up when it binds | signed c |
| to find a type `date` under it | signed d, the one lookup is for `CatalogType::TYPE_ENTRY`; docs/09's note of 2026-12-26 says "under it" too |
| looks up no function for it | signed d |
| the last sentence | unchanged |

The widest new line is 95 characters. The standing form and ADV-2026-12-27-25 item 3 send the item out and back to the advisor. Whether these words may go in on this branch instead is the advisor's to say.

## Item 5, `kernel/src/permission/audit/normalize.rs`, c645308f9: IN
1. A comment. It quotes no posture text any more and changes none.
2. A module doc comment. No compiler, linter or test reads it otherwise than as text: the link to `super::log` was there before and is unchanged, and no fence is added.
3. Equal.
4. True:
   - Section 13 of ADR-017 says "No local filesystem path, username, machine identifier or credential appears anywhere in a bundle", across two lines. The comment names the same four things.
   - docs/09 holds neither "usernames" nor "identifiers", searched with its lines joined.
   - Note, no change needed: ADR-017's later corrigendum lets a declared copyright line carry a name, and its note of 2026-10-28 says the product's check is narrower than section 13's sentence. The comment states section 13's rule, not the check, so it stays true.
5. **IN.** Nothing leans on it.

## Item 6, `frontends/shell/src/canvas/limits.ts`, 953f9405f: IN
1. A comment.
2. A JSDoc comment. No compiler, linter or test reads it otherwise than as text: no tag is added, and `noCoordinateLeak.test.ts`, which does scan it, has nothing to match.
3. Equal.
4. True:
   - The shell's lockfile has 9.3.9 for `@deck.gl/core` and `@deck.gl/layers`.
   - The G-VI worker of 2026-12-21 encoded and decoded every index from 0 to 16777219 with 9.3.9 and counted 16777215. Both build gates name that count and version, and the reviewer's copies the function from the 9.3.9 file.
   - The constant is `16_777_215`.
5. **IN.** Nothing leans on it.

## Item 7, `origin.rs` and `admission-remediation.mjs`, b30c0c1d8: IN
1. A comment in two files, one item as ruled.
2. The first is a module doc comment: no compiler, linter or test reads it otherwise than as text, and no link or fence is added. The second is a plain comment inside a function. `checkDevOriginConsistency.mjs` and `checkOriginEventName.mjs` read neither file.
3. Equal, both places.
4. True:
   - `governance/AI_DEVELOPMENT.md` holds "Never block or pump inside Tauri's `setup()`", added 2026-09-08, the day the module doc gives for its own rewrite.
   - `is_x_first` matches `EastingNorthing` and `LongitudeLatitude`.
   - **"always" holds.** The commit that created `crs.rs`, 3413fd0d7 of 2026-08-05, already has that line, and it is the only commit that touches it.
   - The Display text that the test expects names both orders.
5. **IN.** Nothing leans on it.

## Item 8, `kernel/README.md`, cdce580aa: IN
1. A document that sets no rule.
2. Prose only. No code names or reads this README; the governance checks read it as text.
3. Equal: `governance/MOVED.tsv` applied to the parent gives the committed file byte for byte, so no other byte changed. 42 paths at 47 places.
4. True: all 42 new paths stand in the tree, and none of the map's old paths is left. All 51 distinct form paths now in the file exist, and none carries a line number.
5. **IN.** Nothing leans on it.

## Once for the batch
- **Lines and bounds:** eight commits, no merge, no commit with two items. Nine files, 31 added and 18 removed. Every changed line belongs to its item.
- **Pieces in work:** no path is shared with pull requests 474, 469, 477, 493, 511 or 512.
- **Posture:**
  - (a) docs/09: changes nothing. The file is not touched.
  - (b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing. `origin.rs` changes in one comment line.
  - (c) What the page may call: changes nothing. No command, handler entry or capability is touched.
- **Checks:** `verify-cites` exit 0. `verify-quotes` exit 0 on its second run: 512 checked, 480 verified, 0 errors. Its first run gave no result (exit 124): my own 580-second limit stopped it while it ran beside the other check. The second run was the same check, alone and without that limit.
- **Commit messages:** each has one sign-off line and Claude Sonnet 5.6 in the trailer. No other line holds an email.
- **CI:** all 20 checks on pull request 513 are green. The last ones finished while I was reading, not before the gate began.

## Leads, older than this batch
- In `kernel/src/publish/mod.rs`, the recorded mutation above the dictionary test says the type "falls through to `_ => Ok(())`". Since pull request 508 the last arm of `admit_bundle_format` refuses. The next test has a dated note on this; this one has none.
- In `admission-remediation.mjs`, the comment above item 7's words still points by line into `engine/src/error.rs`, and the `Display` arm no longer stands there. The draft leaves out only the edit of `error.rs` itself.

## Not checked
- I ran no build, test or app, and did not make item 2's mutation on main.
- I did not read the bundled library's source for item 4; I rest on the architect's filed read and on the rows of the date test.
- I did not load deck.gl; I rest on the G-VI records.
- I did not make the revert of item 4.

My scripts and logs are in D:/wt-data/light1-1227/gate.

REPORT PATH: state/consults/gates/2026-12-27-light-lane-batch-1-gate-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
