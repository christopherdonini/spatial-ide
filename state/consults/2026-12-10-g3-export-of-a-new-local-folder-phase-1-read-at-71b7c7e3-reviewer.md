# G3, the export of a new local folder: the reviewer's read of phase 1 at 71b7c7e3, alone, before phase 2 (ADV-2026-12-10-09 item 2)

*Filed by the custodian. The final message of the reviewer (Opus) that read phase 1 of G3 alone, by ADV-2026-12-10-09 item 2 (`state/directives/2026-12-10-advisor-ruling-adv-2026-12-10-09-pr-372-one-words-commit-of-four-pairs-g3-phase-1-read-alone-before-phase-2.md`); it is a read and no gate verdict; by the facts script its first call was at 2026-12-10T04:37:11.150Z and its last at 2026-12-10T04:47:26.300Z, on claude-opus-5-5 alone, its calls Bash 135, Read 18, SubagentHandback 1; the 66 calls the script lists under the main checkout as the Bash tool's starting folder are not a command into it. Received before 2026-12-10T04:48:31Z (date -u, the hold note) and saved by the Write tool with the harness indent removed (19251 bytes, sha256 684837eeafb043463a65f45ba088c7cdcc594b7a59a139d10288437d3c7ad8c3). Nothing is changed. This script ran its count once more, with the same figures. The custodian read its findings 1 and 2 in the code at that commit, and both hold by reading; neither was run.*

---

PHASE 1 READ: posture, none seen outside the eight points; product +652/-1030, tests +866/-712; can go: 17 lines; phase 2 ceiling: product 700, tests 1250; findings: 10

cut/g3-export-of-a-new-local-folder @ 71b7c7e301e54b9c33ebf92e1ae8614b10c63c31, against 5cf18082e38dbfcf8f3bd1fae72b7f3ef4b73f65. This is a read, with no PASS or FAIL. I ran no cargo command. Every judgement on code and tests is by reading. Nothing below is a verbatim quote unless marked; the rest is paraphrase.

REPORT PATH: state/consults/2026-12-10-g3-export-of-a-new-local-folder-phase-1-read-at-71b7c7e3-reviewer.md

Short names: `publish.rs` and `commands.rs` are the files under frontends/shell/src-tauri/src; `rv` is D:/wt-data/g3-read-1210/rv.

## 1. Section 2, section 8 and the rows

**Section 2 as amended**

| Clause | Borne out by | Result |
|---|---|---|
| K-a | `PinlessFacts`, `preflight_pinless` in kernel/src/publish/mod.rs; used by `compose_summary`, which the summary and the export both call | HOLDS |
| K-b | `ApprovalRoute::ShellPicker`, written `"shell-picker"`, in kernel/src/permission/audit/record.rs; key set unchanged | HOLDS |
| K-c | `plain_route` (S-13) and the `ApprovalRefused` with `shell-picker` arm (S-17) in kernel/src/permission/audit/reader.rs | HOLDS |
| H-a | `binding_publish_summary`, `summary`, `compose_summary`, `digest_summary` (five length-prefixed fields, no source hash), `summary_destination` | HOLDS. The composition runs on `spawn_blocking`. The viewer files are read before it, in `export_inputs`, as the base did. |
| H-b step 1 | `binding_publish_export`, `EXPORT_PICKER_TITLE`; the picker's answer is only passed on | HOLDS |
| H-b step 2 | `resolve_destination`, then `NameTaken`, in `export_with_progress` | HOLDS; see finding 2 |
| H-b step 3 | the digest comparison in `export_with_progress`; a mismatch refuses nothing there | HOLDS |
| H-b step 4 | `run_export`, `run_exclusive`, `ensure_pinned_with_progress`; one token under `prepare_cancel_key` | HOLDS |
| H-b step 5 | the grant mint, `EXPORT_GRANT_LIFETIME` (60 s) | HOLDS in ordinary use; see finding 1 |
| H-b step 6 | `AuditLog::open_for`, `boundary::execute`, `ShellPickerApproval`; `SummaryChanged` or `NameRefused` | HOLDS |
| H-c | `binding_publish_export_e2e_destination` calls the same `run_export`; debug-only at its definition and at its handler entry | HOLDS |
| H-d | `binding_publish_cancel`, behaviour unchanged | HOLDS |
| H-e | `display_path`, `AuditLog::path()` | HOLDS |
| H-f | pending attempts, TTL, typed phrase and the prepare/execute commands are gone from `publish.rs`, `commands.rs` and lib.rs | HOLDS |

The page part of section 2 is phase 2. The words of S-1, S-7, S-11, S-13, S-17 and S-24 match the form as amended, compared by eye.

**Section 8**

| Item | State |
|---|---|
| 1 | Not judged from the tree (a matter of commit order) |
| 2 to 7 | Kept. boundary.rs, approval.rs and the `DestinationExists` checks are unchanged. |
| 8 | Broken by `with_registered_cancel` (already ruled). Older cases are in part 5. |
| 9 | A question: finding 9 |
| 10 | Open until phase 2: the three new commands have no class B row yet |
| 11 | Kept in the host |
| 12 | Not touched by phase 1 |
| 13 | Kept (R4, R10) |
| 14 | Phase 2; the ADR-024 note is not written yet |
| 15 | Kept to the letter; see finding 1 |

**Rows K1 to K5 and R1 to R12**
- Each test asserts its row, and each recorded mutation would fail that test.
- R3 fails at its first assertion, the outcome. The form's row predicted the audit line count. That is a deviation for the amendment.
- R11's recorded mutation goes by the ruling; its replacement follows the findings.

## 2. The count

Command: `node D:/wt-data/g3-read-1210/rv/r-02-count.mjs D:/wt/g3 5cf18082e38dbfcf8f3bd1fae72b7f3ef4b73f65 71b7c7e301e54b9c33ebf92e1ae8614b10c63c31`. Its output is rv/r-03-count.txt.

**Rule of the split**
- It reads `git diff -U0 --no-renames` and checks each file against git's numstat. All 11 files are equal.
- A file under a `tests/` folder is all test.
- In a source file, a line is test if it lies in an item directly under a `#[cfg(test)]` line, from that attribute to the item's closing brace at the same indent. This is how the tests inside `publish.rs` are told from product lines.
- Added lines are judged in the head text, removed lines in the base text.

| File | Product | Tests |
|---|---|---|
| commands.rs | +129/-268 | 0 |
| lib.rs | +11/-13 | 0 |
| publish.rs | +451/-735 | +715/-710 |
| audit/log.rs | +3/-1 | 0 |
| audit/reader.rs | +21/-5 | +51/-0 |
| audit/record.rs | +11/-0 | +56/-0 |
| permission/grant.rs | +2/-2 | 0 |
| kernel publish/ceilings.rs | +5/-4 | 0 |
| kernel publish/mod.rs | +19/-2 | 0 |
| kernel/tests/publish.rs | 0 | +43/-1 |
| kernel/tests/publish_identity_tier.rs | 0 | +1/-1 |
| **All, 11 files** | **+652/-1030** | **+866/-712** |

- The sum is +1518/-1742.
- Added product lines: 441 code, 202 comment, 9 blank. Removed product lines: 528 code, 464 comment, 38 blank. Of the added test lines, 128 are comments.

| Against section 7 (phase 1 alone) | Ceiling | Phase 1 |
|---|---|---|
| Product added | 450 | 652, over by 202 |
| Product removed | 1600 | 1030, within |
| Tests added | 850 | 866, over by 16 |
| Tests removed | 500 | 712, over by 212 |
| Files | 48 | 11 |

## 3. What can go, and what was not foreseen

**What can go.** I applied each removal to a copy of `publish.rs` in rv and read git's numstat against the base. No copy was compiled.

| What | Added product lines saved | Why nothing claimed rests on it | How sure |
|---|---|---|---|
| A. `with_registered_cancel` with its doc (31 lines) | 9 | Ruled. The key-gone test moves to `run_exclusive`. | Sure |
| B. `RunningPublishes::insert` with its doc (8 lines) | 2 | Its one product caller is A. Three tests use it and can use `try_insert`. | Sure |
| C. `ShellPickerApproval::new` | 4 | A struct literal at its one product caller does the same. R6's test changes too. | Sure |
| D. `Authority` and the shared-set fallback | 2 | This is finding 1's fix. The file gets 30 lines shorter, mostly older lines. | Fairly sure; it changes behaviour on a path no test reaches, so it needs a compile and the host tests |
| **Total** | **17** | | |

- With A to D the file goes from 3490 to 3415 lines. The product count becomes +635/-1088.
- **Moved, not new:** `compose_published_columns` changed place, and all but one line of it is unchanged. Put back before `compose_summary`, it takes 18 more off both sides: +617/-1070. This changes the count only.
- **Comments, an estimate:** about 15 to 25 added lines repeat each other across the module doc, the docs of `export_with_progress` and `run_export`, and the two command docs.
- **Looked at and left:** a helper for the tail the two export commands share saves nothing once its own signature is counted.
- Phase 1 stays over the 450 ceiling even with all of this.

**What the estimate did not foresee** (added product lines, from rv/r-09-regions.txt)

| Cause | Lines |
|---|---|
| `export_with_progress`: the old prepare and execute bodies rewritten as one | 104 |
| Three command signatures, argument lists and docs, with `export_inputs`, in `commands.rs` | 124 |
| The summary type, outcome, digest and composition | 78 |
| `run_export`, so that the command and the seam share every step after the picker | 53 |
| `ExportInputs`, so that both calls build the same request | 48 |
| `ExportOutcome` with nine variants, and `display_path` | 47 |
| `compose_published_columns`, moved | 18 |

- Across all causes, 202 added lines are comments. Many were rewritten only because they named removed symbols.
- **Tests:** Amendment 1 item 30 keeps and re-points every test whose property survives. Those rewrites count on both sides, which explains most of the 712 removed.

## 4. What phase 2 needs (estimates)

These rest on my reading of the page files, the suites and the documents at this head, and on the form's rows. They are not measured.

| Part | Added | Removed |
|---|---|---|
| **Product, the page** | **450 to 670** | **880 to 1120** |
| PublishPanel.tsx (782 lines) | 260 to 380 | 260 to 400 |
| PublishDialog.tsx | 0 | 333 |
| client.ts, types.ts | 110 to 155 | 130 to 190 |
| styles.css | 20 to 40 | 80 to 100 |
| surfaceRegistry.ts, e2e-test-surface.ts, App.tsx, OpenDuringExportAsk.tsx, recorder.ts | 64 to 93 | 70 to 100 |
| **Unit tests and surface test** | **505 to 800** | **580 to 790** |
| PublishPanel.test.ts (P1 to P8) | 250 to 400 | 150 to 230 |
| PublishDialog.test.ts | 0 | 236 |
| client.test.ts | 60 to 90 | 60 to 90 |
| App.selection.test.tsx (P9, RB7, RB8, RB12a to RB12g) | 170 to 260 | 110 to 180 |
| The other App tests, surfaceRegistry.test.ts | 25 to 50 | 25 to 50 |
| **e2e suites** | **255 to 415** | **395 to 545** |
| publish.mjs (APPROVED′, TAKEN′, CHANGED′, FILTERED′) | 180 to 280 | 230 to 320 |
| exportElapsed.mjs and its test | 0 | up to 90 |
| colour, console, export-view, selection, command-bar | 75 to 135 | 75 to 135 |
| **Documents** | **110 to 205** | **85 to 155** |

**Ceilings I propose for phase 2**

| | Added | Removed |
|---|---|---|
| Product | 700 | 1200 |
| Tests, e2e included | 1250 | 1400 |
| Documents, counted apart | 220 | 170 |

- Section 7 does not say where documents count. Please name it.
- **Files:** phase 2 touches about 35 to 37, so the piece comes to 46 to 48 of 48. Fixing findings 4 and 5 can add up to five files outside that list. The ceiling would then be passed.
- **The largest uncertainty is P3, P4 and P8.** They assert that `publishExport` was called once. PublishPanel.test.ts renders static markup only today, so they need a mounted panel or an extracted function.
- **export-view.mjs:** its `ROW_SCOPE` pattern is anchored at `row scope:`, so it must take both S-24's words and its visible mark.
- **QUICKSTART.md:** section 6 describes the v0.1.0 dialog. Whether it changes depends on whether it speaks for v0.1.0 or for main.

## 5. `pub` items with no product caller

The scan is rv/r-10-pub.mjs, output rv/r-11-pub.txt. I checked colliding method names by hand.

| Item | Where | Phase 1's doing? | Callers |
|---|---|---|---|
| `with_registered_cancel` | publish.rs | Yes, left without a caller | One test |
| `ensure_pinned` | publish.rs | No, older | One test |
| `publish_unguarded` | kernel/src/publish/mod.rs | No, older | Tests only |
| `GrantSet::len` | kernel/src/permission/grant.rs | No, older | Tests only |
| `GrantSet::is_empty` | same | No, older | None found |
| `PublishGrant::operation` | same | No, older | None found |
| `PublishGrant::granted_at_wall` | same | No, older | None found |

- Phase 1 added no new `pub` item without a caller.
- **The replacing insert has no product caller left** once `with_registered_cancel` goes, so it goes too.
- **Commands the page does not call yet:** `binding_publish_summary`, `binding_publish_export`, and in debug builds `binding_publish_export_e2e_destination`. The page still calls `binding_publish_cancel`.

## 6. Posture, an early word

I see no change outside the eight points. These effects are declared in section 2 or in the human's eleven items, but the eight points do not spell them out:
- The page now gets the audit log's path as it is, with the home folder in it. The base gave the normalized form (H-e).
- Page script can read the grantor (the OS user name), and the source hash if already pinned, with no human act (H-a).
- The cancel key can be computed from the dataset handle. The base's execute used an unguessable attempt id.
- The approving click now comes before the pin, so before the source hash is known. The pin has no time bound, and the 60 s grant starts after it.
- A second export of the same dataset is refused while one runs.

## Findings

1. **Correctness, low. Fix before phase 2.** `export_with_progress`, the grant mint and the `Authority::Shared` fallback.
   - `DestinationScope::exact(&resolved)` resolves the parent folder again, after the pin.
   - Suppose another process replaces the real parent folder by a junction at the same path during the pin. The grant then names the new target, while `facts` names the old one. The lookup misses, the boundary gets the shared set, resolves to the new target and passes.
   - The export lands somewhere step 2 did not resolve, with the shared mutex held throughout. The grant is left in the set until a later export prunes it.
   - The page cannot cause this, and a retargeted junction in the picked path is still refused.
   - Fix: removal D. The boundary reads a call-local set only, and an empty set refuses with a record pair.
2. **Correctness, low. Fix before phase 2 or note it.** The taken-name check in `export_with_progress`.
   - It looks at the resolved path, which has the verbatim prefix. The kernel looks at the picked path.
   - For a picked `parcels.` where `parcels` exists, the check passes. The kernel then refuses and leaves a record pair, against posture point 3.
   - Whether the picker returns such a name is unknown (gap D-2); the debug seam can send it.
   - Fix: also check `picked.exists()`.
3. **Note.** `run_export`: a picker dismissed while an export of the same dataset runs answers `ExportRunning`, not `PickerCancelled`, because the key is taken first. The page would show S-18 after a dismissal.
4. **Architecture, for the advisor.** `getrandom` and `hex` in frontends/shell/src-tauri/Cargo.toml have no use left in that crate, and their comment describes the removed attempt ids. Removing them changes Cargo.toml and probably the lockfile. The worker reports that no Cargo change is allowed in this piece.
5. **Documentation. Fix in phase 2.** Names of removed things remain in:
   - kernel/src/permission/grant.rs: the `remove_matching` doc and a test doc;
   - a test doc in kernel/src/permission/audit/log.rs;
   - kernel/src/publish/error.rs and kernel/tests/typed_terminal_codes.rs (`PrepareOutcome`);
   - the `publish.rs` test docs that name `prepare_with_progress`;
   - frontends/shell/src-tauri/tests/sole_caller_scan.rs (the `execute` function);
   - the doc of `binding_publish_cancel` (`attempt_id` as an attempt's id).
6. **Documentation. Fix before phase 2, with the removals.** The doc of `row_scope_sentence` gives ADV-2026-12-06-43 item 4 as S-24's source; its test's doc does the same. The source is ADV-2026-12-07-13 items 1 and 5.
7. **Evidence, minor. Fix before phase 2.** The recorded mutation M3 on `a_grant_added_while_a_publish_runs_survives_that_publishs_consumption` says C was refused. The last assertion is now a count of the shared set, so the mutation should be observed again and its comment rewritten.
8. **Evidence, minor. In phase 2.** I saw no Rust test that pins these:
   - the pin events from `run_export` carry the key;
   - `bundle_path` and `audit_path` in `Success` are in the shown form;
   - the values of `class_words`, `class_line` and `grantor` in the summary.
9. **Documentation, a question for the advisor.** S-1, S-3, S-7, S-11, S-13 and S-17 have no visible placeholder mark.
   - Section 8 item 9 asks for a marked placeholder. The form's marks paragraph names only S-18, S-22, S-23 and S-24 for the visible prefix.
   - The answer also settles S-6, S-8 and S-12 in phase 2.
10. **Note.** `ExportInputs::new` takes `started_at` before the picker opens, so the bundle's build times include the time the picker stands open. The base took it after the picker, but before the dialog.

**R11's new mutation** (nothing run)
- In `run_exclusive`, replace `if !running.try_insert(key.to_string(), cancel.clone()) { return None; }` by `running.remove(key); let _ = running.try_insert(key.to_string(), cancel.clone());`.
- It is the same fault, a registration that replaces, and it does not need `insert`.
- Predicted failure: R11's first assertion, "the second call must be refused", with the second export returning `Ok(Success { .. })`.

## Where I differ from the worker's report

I wrote my answers to items 1, 2, 5 and 6 into rv/r-18-own-answers.txt before I opened the two files.
- **Count:** the worker's second split has product -1034 and tests -708. Mine has -1030 and -712. The four lines are `PendingAttempts::len` at the base, a `#[cfg(test)]` method inside product code. The added figures agree.
- **Section 8 item 8:** the worker names one exception. Part 5 lists six older items in the touched files.
- **Section 8 item 15:** the worker calls it held. I agree on the letter, but finding 1 is a gap behind it.
- **Not in the worker's report:** findings 1, 2, 3, 5, 6, 7, 8 and 10.
- **Also named by the worker:** the two unused crates and the missing visible marks. It also says older forms claim tests that were removed, so the closing amendment needs a superseded pin. I did not check that.

## Runs, edits and state

**Runs.** No cargo run and no machine hold. My Node scripts finished without an error:
- `r-02-count.mjs`, output r-03-count.txt
- `r-06-pub.mjs`, output r-07-pub.txt. It had a fault, and I relied on nothing from it.
- `r-08-regions.mjs`, output r-09-regions.txt
- `r-10-pub.mjs`, output r-11-pub.txt
- `r-12-trim.mjs`, output r-14-trim.txt
- `r-15-move.mjs`, output r-17-move.txt

I did not record a separate exit code for each. The rest were read-only git, grep, sed and df commands.

**Trial edits in the checkout:** none. The trials were on copies in rv (r-13 and r-16 files).

**At the end:** HEAD is 71b7c7e301e54b9c33ebf92e1ae8614b10c63c31 and the porcelain is empty.

**Free space:**

| | C: | D: |
|---|---|---|
| Start | 47835 MB | 81026 MB |
| End | 47835 MB | 81022 MB |

**Read whole**
- The form with Amendments 1 to 3, and ADV-2026-12-10-09.
- The filed draft of ADV-2026-12-06-11, ADV-2026-12-06-41, -43, ADV-2026-12-07-11, -13 and -14.
- The diffs of kernel/, `commands.rs` and lib.rs; boundary.rs; capabilities/default.json; build.rs; the shell's Cargo.toml.
- PublishPanel.tsx, PublishDialog.tsx, client.ts, OpenDuringExportAsk.tsx, exportElapsed.mjs and its test, e2e/publish.mjs (long lines cut).
- The worker's two files.

**Read in part**
- `publish.rs` at the head: all but part of the viewer resolver and its tests. At the base: the product part and the outline.
- grant.rs, approval.rs, audit/log.rs, normalize.rs, kernel publish/mod.rs, lib.rs, `commands.rs`, sole_caller_scan.rs, types.ts, App.selection.test.tsx.

**Read by search only**
- App.tsx, styles.css, surfaceRegistry.ts and its test, surfaceCompleteness.test.ts, recorder.ts, e2e-test-surface.ts.
- The test names of PublishPanel, client and PublishDialog; the other App tests; the other e2e suites; e2e/README.md; MANUAL-WALKTHROUGH.md.
- KNOWN-LIMITATIONS.md items 5, 8, 42, 59 and 66; README.md; QUICKSTART.md; SKP-V0.md; the end of ADR-024.

**Not read:** the rest of those files, the worker's logs, and any transcript or task output file.

**Departures**
- My context was compacted once during the read. Conclusions from before it come from my own summary; I re-read the main host functions afterwards.
- The harness saved some large command outputs to files of its own. I did not open them, and read the sources again in parts.

REPORT PATH: state/consults/2026-12-10-g3-export-of-a-new-local-folder-phase-1-read-at-71b7c7e3-reviewer.md

No call was refused.
