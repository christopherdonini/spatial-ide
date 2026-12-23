VERDICT: PASS WITH NOTES — own row-number column at 020dacee3; constitution kept; ADR-016 kept; the note all hold (12 clauses of 12); strings 8 of 8 hold; sights clear; §2 holds; an open the refusal misses none; the literal right; posture (a) changes nothing (b) changes nothing (c) changes nothing; ADRs hold; new ADR none — `cut/a-files-own-row-number-column @ 020dacee31f32f575405ec995cdb924a2741f574`

**Correctness: PASS. Evidence: PASS. Documentation: three corrections before the merge (F1 to F3), no re-gate.**

Basis: reading only. I ran nothing. A mutation or test outcome below comes from the worker's log, which I name, or is called a prediction. The checkout was being mutated by the reviewer while I read it (when I opened `engine/src/dataset.rs`, the no-field arm's check was absent, as under M1), so the diff is my authority for every file it touches. I did not read CI. Quotations are marked; everything else is paraphrase.

---

## 1. The constitution

**docs/01: kept.**
- Principle 8 (no black boxes) is repaired. Before, the summary said a feature was identified by row position while the ids were the column's values. Now `own_row_number_column` and `row_position_not_readable` (`engine/src/dataset.rs`) refuse by name and give the reason.
- Principle 7: the refusal compares names already in memory. No statement, read or connection is added in `open_inner` or `admit_identity`.
- Principle 5: typed refusals serve every client alike. The code, the four fields and the candidate list are the ones a client already reads.
- CRS as a type: untouched. No line on CRS admission changes.

**docs/02: kept.** The engine decides (`admit_identity`, `set_aside_outcome`). The kernel's `error_of` (`kernel/src/skp.rs`) passes `identity_source` through and changes only in a comment. The shell reads the refusal (`formFamilyForCode`, `rowPositionOffer`), and its product code changes only in the constant `SKP_VERSION`. Data plane untouched; nothing bulk moves to the control plane.

**docs/05: kept.** It states no rule that this change meets. Nothing is inferred from a name to supply an identity. A name is used only to refuse, which leaves ADR-016 §3's floor for the data doctor intact.

**ADR-006: kept.** An open is not an undoable operation, and no operation changes class.

**ADR-010 rule 2: kept, and restored for these files.** The chain is GPU ordinal, stable feature ID, authoritative f64 coordinate. With ten sevens as ids, one id led to ten features. That file no longer opens on the session tier.

**docs/08:** no claim about speed anywhere in the diff.

**Seam rule: met.** The seam is engine refusal, wire, shell.
- K1 (`kernel/tests/own_row_number_column_skp.rs`) holds the fixture `v0-error-identity_unusable-own-row-number-column.json` to what `SkpHost::open_dataset` answers.
- W1 (`fixtures.test.ts`) runs the shell's own functions on that same fixture.
- P1 reads it as `SkpError`. The interface is the real one.

**Caller rule: met.** No `pub` item is added. Every new function is reached from `open_inner` through `admit_identity`.

**Engine messages state engine facts: met.** S-1 to S-3 give no advice and state no other module's consequence.

## 2. ADR-016 clause by clause

| Clause | Against the code that lands |
|---|---|
| §1, no synthesis, no fallback | Kept. A file's column no longer passes as a row position |
| §2, `id` is the one form recognised undeclared | Kept. `lookup` of `id` runs first, as before |
| §3, declared, never inferred | Kept. An own `file_row_number` column is never adopted as identity on its name; it can be declared (O6) |
| §4, value-preserving and deterministic | Unchanged |
| §5, uniqueness over mapped values | Unchanged for `file:id` and `mapped:`. The session tier's claim of uniqueness by construction is **kept better**: it was false for these files |
| §6, provenance recorded | **Kept better**: `source` and `statement` are now true of every file that opens on this tier |
| §7, width | Unchanged. Text and negative values that failed every stream are now refused at the open |
| Settled block, candidate list in the refusal | Kept: `candidate_identity_columns(schema)`, schema order, unranked |
| Amendment 1 item 1, pair of generation and physical ordinal read via `file_row_number` | **Kept better.** Its text says the reading is verified, never assumed; the open now checks the one condition under which the name is not the position |
| Amendment 1 items 2 and 3 | Untouched |
| Amendment 1 item 4 | Not built, not claimed |
| Amendment 1 item 5, partitioned source | Kept: refused before `admit_identity` |
| Amendment 1 item 6, native and mapped unchanged | Kept. The check sits after the `Mapped` refusal and is unreachable from a found column. The message changes only for a declared name no column is read under, which was untrue |
| Note 2026-11-09 | Untouched |
| Amendment 2 | Kept: `describe.identity.candidate_columns` unchanged |
| Note 2026-11-23 | Kept |
| Note 2026-11-26 | Kept: same function, same list |
| Amendment 3 D1, the caller's explicit choice | Kept |
| D2, order and refusals by name | Kept: declaration beside it, no `id`, native check with scan, then `set_aside_outcome`. A serving `id` is still refused as serving (O9). The new refusal comes last |
| D3, D4, D5 | Kept for each open that is admitted |
| D6, reopen offers the choice again | Kept. For such a file the choice is then refused; the note's second paragraph covers it |
| Consequences, candidate list less the set-aside column | Kept, in the refusal too (O8 at the candidates) |

D3 says such an open is the session tier with nothing else changed. Refusing where that tier cannot be served is a consequence of Amendment 1 item 1, not a change to a Decision. No finding.

## 3. The note as appended

The text in the diff matches ADV-2026-12-22-38 item 3 by reading. It is appended after the last line; nothing above it changes.

| # | Clause (paraphrase) | Judgement | Under it |
|---|---|---|---|
| 1 | Its heading and italic line: the advisor's words, nothing above changed | holds | the diff's one hunk in the ADR |
| 2 | Amendment 1 item 1 identifies such a feature by physical row position, read under that name | holds | ADR text; `IdSource::SessionOrdinal`, `FILE_ROW_NUMBER_COLUMN` |
| 3 | With an own column of that name in any letter case, a read returns the column | holds | tester's run (form §0); base run R1; for two spellings, O2 and O4 |
| 4 | DuckDB's own row-number option refuses such a file | holds | tester's probe (form §0). No code of the piece uses the option |
| 5 | The session tier does not serve it | holds | the no-field arm; O1 |
| 6 | Refused whatever the type or values | holds | no type or value is read in `own_row_number_column`; O3, seven files |
| 7 | The user can declare a column, that one included | holds | O4, O6 |
| 8 | If it passes the checks every declared column passes | holds | O6, second file, repeated values |
| 9 | Same for a set-aside open once D2's checks refused the `id` | holds | `set_aside_outcome`; O8, K2 |
| 10 | Carries the Note 2026-11-26 list | holds | `candidate_identity_columns`; O1, O3 |
| 11 | Less the set-aside column when that choice was made | holds | the filter on `ID_COLUMN`; O8, mutation M10 |
| 12 | A serving `id` or a passing declared column opens as before | holds | O5; the order in `admit_identity` |

**The loose phrase,** "no admissible identity" (quoted). Read strictly, it could take in a file with an unusable `id` and no choice. That file is not identified by row position; it is refused on `file:id`. The phrase is loose and not untrue: Amendment 2's Context already describes the tier in nearly the same words, and the note's second paragraph separates the set-aside open. The code follows the tighter reading, so nobody is misled about what opens. Ruling 38 item 3 stands.

## 4. Strings and documents

**S-1: holds.** `row_position_not_readable`. True for every file that reaches it. `{own}` is unescaped, which is harmless: it equals the name ignoring ASCII case, so it can hold no other character.

**S-2: holds, both forms.** `held_but_read_under`, `HeldFor::Declared`. It is reached only when no resident field has the declared name and the file holds it byte for byte. The last clause is then true.

**S-3: holds, both forms.** `HeldFor::SetAside`, under the same two conditions for `id`.

For S-2 and S-3 the one-column forms are asserted by O10 and O11. The several-column forms are read by me and asserted by no test (L8 says so; see F2).

**S-4** (KNOWN-LIMITATIONS item 106), sentence by sentence:

| Sentence (paraphrase) | What the app does | Holds |
|---|---|---|
| Heading | Neither route gives such a file the session tier | yes |
| What item 3 says | A fair restatement of both routes | yes |
| Exception to both, refused whatever it holds, in capitals or not, because the app reads the position under that name | The no-field arm and `set_aside_outcome` | yes |
| The app then asks you to declare | Direct open: `formFamilyForCode` gives `identity`, `IdentityDeclarationForm` shows the candidates, or the typed field alone when there are none. `rowPositionOffer` gives null | yes |
| You can declare that column too, under conditions | The `mapped:` checks; O6 | yes |
| With an unusable `id`, the app still offers row position, then refuses | First refusal is `file:id`, so the offer shows. After the choice the source is the session value, so it is not offered twice | yes |
| Earlier project with no declared column: refused at open, no form there | `Projects::open_project` to `open_under`. The shell's reopen sets no form family. Without `id`: the refusal and no control. With an unusable `id`: today's refusal and the choice, then the new refusal; no form either way | yes |
| Open the file itself, declare, save again | The direct route above | yes |
| Unsaved changes of an earlier version, no declared column, cannot be recovered | `adopt_new` passes the record's identity (none) and no set-aside. `RecoveryOffer` shows the refusal only. The entry stays until discarded | yes |

"Such a file" refers to the files of the item's second sentence, those that would go by row position. A project over a file with a serving `id` beside the column still opens, and the item does not say otherwise.

**KNOWN-LIMITATIONS item 3.** Two of its sentences are now untrue of such a file without S-4 beside them. Quoted in part: "A single file that has no `id` column and no declared mapping opens instead of being refused." and "Chosen, it opens as a file without an `id` column does". S-4 names both as having this exception, so the document as a whole is true. Its statement on the only cases in which a row position stands in for identity stays true. Item 3 is the human's wording, or approved by the human, and rightly is not touched (ruling 38 item 6).

**S-5 (SKP-V0 §8, the `skp/0.19` entry): holds.**
- One value and no command, member, code or field: true of the diff.
- Third value, its meaning, `column`, and `candidate_columns` without `id` under the choice: true.
- "The value is one `describe.identity.source` already has": true, §1 lists it.
- Second message form for that value only: true, the guarded arm of `Display`.
- The held name: true. Several columns are possible; "column is" is a summary, not a limit.
- Fourth fact of `engine.identity_set_aside_refused`: true.
- Client sentence: true (`rowPositionOffer` needs `file:id`).
- §1 brought current in place: true, the added sentence. Empty data-plane diff: true by `numstat.txt`.

**The first-section sentence and the member's doc comment: hold.** Same words in SKP-V0 §1 and `commands.rs`. A set-aside over a file with no `id` read as such meets S-3 or today's words first, which "once the file's own `id` has been refused" allows for.

**S-6 (engine/README, Identity bullet): holds.** "Such a source" is the single-file source with neither identity, and it is refused.

## 5. Block on sight, §8

1. Release branch, Cargo.toml, lockfile, workflow: clear.
2. New statement, read, connection at the open: clear.
3. DuckDB's row-number option: clear.
4. Column values or type read to decide: clear.
5. Check reached with a usable `id` or a declared column: clear.
6. Compare after renaming: clear; it reads `NameNode`.
7. New refusal carrying `file:id`: clear.
8. New variant, code, field, `pub` item: clear. `HeldFor` is a private enum.
9. Changed word in a refusal declared unchanged: clear.
10. A string other than the ruled ones: clear.
11. Shell product code beyond the literal: clear. One line in `types.ts`.
12. Unlisted changed assertion: clear. The tier test is listed; the rest is the literal and the next-version check.
13. Edit above the end of ADR-016, or of `session_identity.rs`: clear.
14. Claim about speed: clear.
15. Literal without every fixture in the same commit: clear, on `log.txt` and the worker's report for commit 6e6634335. I had no per-commit diff.

## 6. §2 against the code that lands

**Every row of §2.5 holds.** I traced each against `admit_identity` and `set_aside_outcome` in the diff. The order of §2.4 holds.

**Can an open end on the session tier while the top level holds the name? No.** A session identity is constructed at two places: the end of the no-field arm, and `set_aside_outcome`. Both sit behind `own_row_number_column`. The routes to them:

| Path | Route | Behind the check |
|---|---|---|
| Direct | `SkpHost::open_dataset`, `open_under`, `open_attempt`, `Catalog::open_cancellable` | yes |
| Set aside | the same, by the setting-aside constructor | yes |
| Reopened project | `Projects::open_project`, `open_under`, with the project's identity | yes |
| Recover | `StepRecorder::adopt_new`, `open_under`; `adopt_bound` opens nothing | yes |
| Inspection and command line | `Dataset::open` in `publish-bundle` and `time-open`; `catalog.open` in `slice-host` | yes |
| A retried attempt | the same path again | yes |

`check_names_align` runs before, so the name tree and the resident schema agree in number. In a set-aside open, the inner call cannot reach the no-field arm, because an `id` was found first.

**Does anything §2 says opens get refused? No.** A longer name, or a name inside a struct, still opens (O7). A usable `id` or a passing declared column never reaches the check.

**Every other reader of the name, for a file whose own column has it and whose identity is another column:**
- `build_sql` selects the identity through `source_column()`: right.
- `identity_alias_ambiguity` and the filter's admission judge on the actual source: right.
- `admit_projection` and `check_geometry_and_identity`: the column is an ordinary attribute, right.
- `identity_file_index` (`lod.rs`): refuses the session ordinal, otherwise finds the source column, right.
- `float_filter`: no use of the name as a position, right.

This is by reading. No test projects or filters such a column (F5).

## 7. The protocol

**docs/04.** docs/04 has no numbered rule 3. Its rules are Rule zero, its guardrails and its permission model, so I judge by those and by SKP-V0's own version clause. Rule zero is kept: an agent gets the same typed refusal as the shell, with the candidates. No permission class changes, and nothing bulk moves.

**The literal is right.** `skp/0.19` is the next after main's `skp/0.18` at 46ec6f02.

**Needed, and rightly taken.** The older licence in SKP-V0 for adding a value without a literal holds only while no external reader exists. The repository is public.

**A client of the version before:** its first call is refused as `skp.version_unsupported`, because the literal is compared with `==`. It never receives the new value. Shell and kernel ship together. If an older shell did read the value, it would show the refusal and the form, and no row-position offer.

**Every place that must carry the literal does:** `mod.rs`, `types.ts`, SKP-V0's current-version places, the twelve request fixtures, the three conformance fixtures and their README, `fixtures.rs`, and the four shell tests. The future-version row moved to `skp/0.20`. The remaining `skp/0.18` mentions are history or name the version that brought the recovery commands.

## 8. The tests

**Base run (the worker's `w-08-r1.log`):** O1, O2, O3, O4, O8, O10, O11, K1 and K2 red; O5, O6, O7 and O9 green. That is P-1.

**Claims.**

| Claim | Under it |
|---|---|
| C1 | O1 to O4, O8, K1, K2 |
| C2 | O3 |
| C3 | O1, O8 |
| C4 | U1, and by reading for the open |
| C5 | O5, O6 |
| C6 | O10, O11. The case where another column is read under the declared name has no test; its code is unchanged |
| C7 | K1, K2, P1, W1. The absence of a form at reopen and Recover is by reading |

**Mutations.** M1 to M19 and M21 reach the tests §4 names, by the worker's `w-19` logs. M20 reddens W1 and the three existing offer tests, by `w-19-M20.log` (4 failed, 72 passed). Where a run differs from §4's prediction, it reaches more tests, or an earlier assertion in the same test:
- M8 also reddens O8. M9 also reddens O2, O3 and O4. M13 also reddens O11.
- M9 fails O1 at the message, before the member. O2, O3, O4 and O8 do fail at `identity_source`, so the member is covered.
- M13 fails O10 at `Key`, not at `KEY`.

All are recorded as observed in the RECORDED MUTATIONS comments. They were run at 968a198b8. The two later commits change comments and the test writer's row-group setter, so the results carry over by reading.

**M18.** The kind of error alone would not have caught the deletion, and the new assertion on the words does. A better test than before.

**Whole runs, from the worker's logs or report:** engine, kernel and protocol exit 0; shell 1790 passed and 1 expected fail (`w-17-shell-test.log`).

**What no test covers, and whether L1 to L9 say it:**
- Several-column forms of S-2 and S-3, a U+0000 name, the panel's two refusals in turn, reopen, Recover, `publish-bundle`, the app's run: L8 says it.
- An own `file_row_number` column projected or filtered as an attribute: **not said** (F5).
- The message text of K2's set-aside answer over the wire is the same `Display` as K1's: no gap of weight.

L1 to L9 are each true at HEAD, by reading. L1's untrue sentence in `ROW_POSITION_EXPLANATION` and L9 have their node.

## 9. The pieces behind this one

- `admit_identity` now has seven arguments, clippy's limit. Pieces 2 and 3 should group arguments, not add an eighth.
- `read_under` returns names already escaped for a message. A piece that needs a name as data must not reuse it.
- `own_row_number_column` judges on `NameNode`, before renaming. If piece 2 changes what a column is read under, this must stay on the file's names.
- L3 (`ID` then `id`) and L4 are left as they are. S-3's condition must be re-read if piece 2 decides which twin is the identity.
- `Display` keys on the `identity_source` string. A new source value needs its own look at that arm.
- P-A takes the literal after this one, moves the future-version row on by one, and renames `skp_version_is_skp_0_19`.

Nothing here makes any of the three wrong.

## 10. Posture and statements

Posture (a), docs/09: changes nothing
Posture (b), the data plane's admission of a consumer (ADR-019, ADR-020): changes nothing
Posture (c), the page's calls, commands and `capabilities/`, with the third value of `identity_source` in view: changes nothing
Posture (d): it reaches integration binaries. The shell app (`frontends/shell/src-tauri`), `slice-host` (`kernel/src/main.rs`), `publish-bundle` and the example `time-open` take the changed open path. Every cargo integration-test binary of the engine and the kernel links it, and two are new. No binary's own code changes. `publish-bundle` now refuses such a file at the open rather than later; no bundle is written in either case.
ADRs: no note beyond this one, no amendment and no new ADR is needed.
Three rules: §9's word holds at HEAD. The only shell product change is the literal, so no operation's choice of records, no control and no map movement changes.

## 11. Findings

None blocks.

**F1. Documentation. Must be done before the merge. The §7 overrun as class 8.**
`engine/tests/own_row_number_column.rs` is 551 lines against 420, 131 over. The totals hold: 1,290 of 1,322 lines, 37 of 37 files. The form's §11 on main says "None." §7 is not edited. Proposed words for the closing amendment:
> Class 8: `engine/tests/own_row_number_column.rs` is 551 lines against §7's 420, by `git diff --numstat` at 020dacee3; the total is 1,290 of 1,322 over 37 of 37 files. §7 is not edited.

**F2. Documentation, of the record. Must not be carried into the pull request's body or the closing amendment.**
The first line of the worker's report says that O10 and O11 assert the several-column forms of S-2 and S-3 exactly. They do not: O10 asserts `s2_one`, O11 asserts `s3_one`, and the test file has no several-column helper. No committed file makes the claim, and L8 says the opposite. If it entered the record it would be an unsupported claim. Words to use instead:
> The one-column forms of S-2 and S-3 are asserted by O10 and O11. The several-column forms are read by both gates and asserted by no test (L8).

The first half of the second sentence needs the reviewer's report to say the same.

**F3. Documentation. Must be fixed before the merge. One untrue sentence in a doc comment.**
Place: `engine/src/dataset.rs`, the doc comment of `admit_identity`. It says, quoted: "A usable or unusable `id` and a declared column never reach it." An unusable `id` that is set aside does reach the check, in `set_aside_outcome`; the same comment's paragraph says so two sentences earlier. These are the worker's words, not the human's, so the custodian's worker applies the replacement with no re-gate and the pull request's body lists it. Exact replacement:
> Without the choice, a file with a column read as `id`, usable or not, never reaches it; an open with a declared column never reaches it.

Clause check:
- Without the choice and with a column read as `id`, `lookup` finds the field, and the no-field arm, where the check stands, is not entered.
- With a declared column that is found, the same. With one that is not found, the `Mapped` refusal returns before the check. With the choice as well, arm (a) refuses first.

**F4. Documentation, optional.** The index line "Last verified at" in `engine/README.md` does not name the commit at which the two new pointers were checked, as earlier pieces did. The line does not claim it, so nothing is untrue. Possible addition at the last main-in:
> ; the Open and admission row's own row-number test and the Typed refusals row's wire test, at 020dacee

**F5. Evidence, a coverage gap, for the record.** No test streams or filters an own `file_row_number` column as an ordinary attribute beside another identity, and L8 does not list it. By reading (part 6) it is right, and no code on that path changes. One line in the closing amendment is enough. If the custodian wants a test, it is a node of its own.

**F6. Documentation, optional.** O10's doc comment predicts M13 at `KEY`; its recorded run, directly below, fails at `Key`. The record is honest as it stands.

**F7. To do at the last main-in.** Recheck that item number 106 and `skp/0.19` are still the next free ones.

**Checked and cleared.** The narrow read left open whether the comments in `error.rs` that say "none of the three" and "All three" of the set-aside refusals become wrong with S-3. They do not. The comment now puts S-3 inside its second case, in brackets, so three cases remain. Its statement on the shell also holds: an `id` read as `id_1` never gives the `file:id` refusal the offer needs. S-5's "fourth fact" counts messages, not these cases.

**Architecture findings:** none. No decision is missing, so no ADR skeleton is drafted.

---

## Files read

**The diff folder, D:/wt-data/p1-gate-1222/a:** diff.txt, numstat.txt, log.txt, worker-report.md, all whole.

**Main, D:/wt/read-main-46ec6f02**
- Whole: the form; rulings ADV-2026-12-22-18, -29 and -38; ADR-016; the four gate reports of this piece (form gate architect, form gate reviewer, the one joined list, its narrow read); the human's message of 2026-12-17 on the design direction; docs/01, 02, 04, 05, 09; ADR-006.
- In part: KNOWN-LIMITATIONS.md (item 3 and its surroundings, the end of the list, item numbers); ADR-010 (rule 2, headings); ADR-019 and ADR-020 (status and headings, by search); `governance/`, one search for "integration binar", which printed lines of PLAN.yaml (cut by the tool) and of nine forms other than this one, to learn how posture (d) is used.

**The piece's checkout, D:/wt/p1-build-1222**
- Whole: `engine/src/identity.rs`; `frontends/shell/src/admission/` AdmissionPanel.tsx, RowPositionChoice.tsx, IdentityDeclarationForm.tsx, formatRefusal.ts; `frontends/shell/src/project/RecoveryOffer.tsx`.
- In part: `engine/src/` dataset.rs, error.rs, predicate.rs, lod.rs, stream.rs, attributes.rs; `kernel/src/` skp.rs, recovery.rs, project/mod.rs; `engine/README.md`.
- By search: `engine/src`; `kernel/src/main.rs`, `kernel/src/bin/publish-bundle.rs`, `kernel/examples/time-open.rs`, session_history.rs; reopenNotices.ts, openProject.ts; the shell's `src-tauri/src`; `protocol/`.
- To disclose: `identity.rs`, `dataset.rs`, `error.rs`, `skp.rs` and `engine/README.md` are files the diff touches. The brief names some of them by symbol, but not `dataset.rs` or `error.rs`. I read them for context only and judged on the diff. One wide search for the literal also printed lines of the checkout's `governance/` and `state/`.

**The worker's logs, D:/wt-data/p1-build-1222/w, as leads:** w-08-r1, w-11-narrow, w-14-proto, w-16-r2-engine, w-16-r2-kernel, w-17-shell-test, w-24-fix, w-19-M1 to M21, w-19-runA and runB, mostly by search; the folder's listing.

**Not done:** CI not read (the custodian does). No per-commit diff was given, so sight 15's "same commit" rests on the log and the worker's report. The time limit was not reached to my knowledge; I have no clock reading to give.

No call was refused.

---

*Custodian's filing note (2026-12-23): the architect's build gate of names piece 1 at 020dacee3, as it arrived, its lines without the two-space indent the message frame adds (26053 bytes, sha256 0241bf0a424c4977e6f7e20f6f4550effc0903c3c5fa9ea527461967ba327d1a). It came without the line that names its path; the custodian filed it here. Its words for the doc comment of admit_identity differ from the reviewer's; the advisor chose the reviewer's.*
