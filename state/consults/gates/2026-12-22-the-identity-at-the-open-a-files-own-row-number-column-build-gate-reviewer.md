VERDICT: PASS WITH NOTES — own row-number column at 020dacee3; own bounds check OK; ceilings over 1; sights clear; ruled texts 9 of 9 equal; clauses 35 of 35 signed; C1's falsifier in the model 0; the literal skp/0.19, right; R1 as predicted; head green; mutations 9 of 9 as named; posture (a) changes nothing (b) changes nothing (c) changes nothing
Reviewed: cut/a-files-own-row-number-column @ 020dacee31f32f575405ec995cdb924a2741f574
REPORT PATH: state/consults/gates/2026-12-22-the-identity-at-the-open-a-files-own-row-number-column-build-gate-reviewer.md
OPUS GROUNDS: hard reviews (ADV-2026-11-18-02 item 2).

**No Correctness or Evidence finding, so nothing blocks.** Before the merge: one doc comment to correct (F1), and three record matters (F2 to F4). Two suggestions (F5, F6).

Notes on this report:
- The scripts are in the annex. I typed them into this message; the files in D:/wt-data/p1-gate-1222/r are authoritative, and their sha256 is given.
- "9 of 9" ruled texts means 8 texts in 9 places: the `set_aside_file_id` sentence stands in two.
- "Clauses 35 of 35" is my own split, given in check 4.

---

## Check 1. The form's bounds

Command: `node D:/wt-data/p1-gate-1222/r/r-01-bounds.mjs > D:/wt-data/p1-gate-1222/r/r-01-bounds.txt`, exit 0, run once.

Output, cut by me: the EQUAL lines are grouped by sight here. The whole is `r-01-bounds.txt`, 14755 bytes, sha256 8f37af6d932d817f9e826ac0ee4eaf6b41b7d1ec26a546b7210d1964ff4cdb74.

```
WITHIN | engine/src/dataset.rs | 176 of 220
WITHIN | engine/src/error.rs | 25 of 40
WITHIN | engine/src/identity.rs | 3 of 10
OVER | engine/tests/own_row_number_column.rs | 551 of 420 by 131
WITHIN | engine/tests/lod_tier_builder.rs | 12 of 30
WITHIN | engine/README.md | 8 of 14
WITHIN | kernel/src/skp.rs | 4 of 8
WITHIN | kernel/tests/own_row_number_column_skp.rs | 162 of 180
WITHIN | protocol/skp/src/v0/commands.rs | 3 of 6
WITHIN | protocol/skp/tests/data/v0-error-identity_unusable-own-row-number-column.json | 10 of 10
WITHIN | frontends/shell/src/skp/__tests__/fixtures.test.ts | 15 of 24
WITHIN | docs/adr/ADR-016-stable-feature-identity-admission.md | 8 of 16
WITHIN | KNOWN-LIMITATIONS.md | 4 of 14
WITHIN | mod.rs, fixtures.rs and SKP-V0.md together | 103 of 116
WITHIN | conformance fixtures and README | 146 of 150
WITHIN | request fixtures | 24 of 24
WITHIN | shell types.ts and four tests | 36 of 40
EQUAL | files outside both tables | got [] | want []
EQUAL | files | got 37 | want 37
WITHIN | total | 1290 of 1322
RULED TEXTS EQUAL 9 of 9 places (8 texts, the sentence in two places)
COMPARISONS THAT DIFFER 0; CEILINGS OVER 1
```

Sights the script judges, all EQUAL:
- **1:** no Cargo, lock, workflow or release file changed; the head is on this branch only.
- **8:** `pub` lines and `EngineError` are unchanged but for the literal. `kernel/src/skp.rs`, `engine/src/identity.rs` and `commands.rs` are unchanged but for comment lines.
- **9:** no string literal of the base is gone or changed in `dataset.rs`, `error.rs`, `identity.rs` or the kernel's `skp.rs`.
- **11:** the one shell product file is `types.ts`, and only its constant changed.
- **12:** no assertion outside §4 changed.
- **13:** ADR-016's old bytes begin the new file; the blob of `engine/tests/session_identity.rs` is the same.
- **15:** one commit, 6e6634335, changes the carried literal, with all 15 carrier fixtures in it.

The overrun is class 8: F2. §7 was not edited, which is right.

## Check 2. The change against the form

**§2, by symbol**
- **§2.1: as the form says.**
  - `own_row_number_column` takes the first of `case_matches` over `file.children`, so it sees the file's own names, top level only.
  - `row_position_not_readable` is the one builder of the refusal, with the source from `IdSource::SessionOrdinal.as_envelope_value()`.
  - `admit_identity` and `set_aside_outcome` take `file: &NameNode`.
  - The no-field arm checks after the `Mapped` refusal and before `new_session_ordinal`.
  - `set_aside_outcome` checks after it builds the list without `id`.
  - S-2 and S-3 come from `read_under` and `held_but_read_under`; every name is rendered by `render_visible_escape`.
- **§2.2:** the new `Display` arm in `error.rs` is guarded on the session value; the old arm's form is unchanged. No variant or field is new.
- **§2.3:** `identity.rs` changes in comments only.
- **§2.4:** the order of refusals is as written (check 3, 0 differences).
- **§2.5:** the outcomes are as written (check 3, 0 differences).
- **§2.6:** the literal, the fixtures, the entry and the paragraph of §1 (check 5).
- **§2.7:** no shell product code changes but the literal. `rowPositionOffer` needs `column` `id` and `identity_source` `file:id`, so it gives no offer beside the new value. `formFamilyForCode` gives the identity form at a direct open. `runAdmitPath` sets the family to `null` when `options.reopen` is present.

**The two questions**
- Does any open reach the check that §2 says does not? **No.** A usable `id`, or a declared column, returns before it. An unusable `id` reaches it only through a set-aside open, as §2.1 orders. One doc comment says otherwise: F1.
- Is any open that §2 says is refused served? **No.**

**Sights by reading**
- **2:** no new statement, read or connection. The check compares names already in memory (U1).
- **3:** DuckDB's own row-number option is asked for nowhere in `engine/src` or `kernel/src`.
- **4:** neither type nor values are consulted by the check (O3).
- **5:** as the first question above.
- **6:** the compare runs on the names before renaming (O2, O4).
- **7:** the refusal never carries `file:id`; one builder, one source.
- **10:** the only new operator strings are S-1 to S-3 and the frame `refused: {detail}`.
- **14:** no speed claim.

**Seam (my definition's item 8).** Engine to wire: `error_of` passes `column`, `detail`, `candidate_columns` and `identity_source` through. K1 and K2 start from a real file and end at the `SkpError`; P1 and W1 read the same fixture bytes. Every new item is private and has a product caller.

## Check 3. My own model

Command: `node D:/wt-data/p1-gate-1222/r/r-02-model.mjs > D:/wt-data/p1-gate-1222/r/r-02-model.txt`, exit 0, run once.

```
files 6510; opens 68499
  declared -> opens mapped: 11103
  declared -> refused S-2: 5004
  declared -> refused negative: 630
  declared -> refused no-such-column: 13662
  declared -> refused null: 630
  declared -> refused repeats: 6240
  declared -> refused type: 11700
  no choice -> opens file:id: 1488
  no choice -> opens session-ordinal:file_row_number: 234
  no choice -> refused S-1: 2184
  no choice -> refused repeats: 1302
  no choice -> refused type: 1302
  set aside -> opens session-ordinal:file_row_number: 252
  set aside -> refused S-1: 2352
  set aside -> refused S-3: 1674
  set aside -> refused aside-with-declaration: 6510
  set aside -> refused id-serves: 1488
  set aside -> refused no-id-to-set-aside: 744
C1's falsifier, session tier while the top level holds the name: 0
session tier while a read of the name binds a column: 0
C5, refused with a usable id or a good declared column: 0
another end than sections 2.4 and 2.5 give: 0
S-1 without the session value, or another cause with it: 0
a set-aside refusal or open that lists id: 0
a renamed column that takes the name though the file has none: 0
```

The file ends with four example lines, left out here; the whole is 1987 bytes, sha256 6a0d1dd364082b3a8e96c77b03d9160bca3b7560712fdce3582c66aa945455bd.

Limits of the model: DuckDB's renaming rule in it is my own model of that rule, and the "as built" side is my reading of the code. O4, O10 and O11 hold the renames for real files.

## Check 4. The ruled texts, clause by clause

The clauses below are paraphrase; the bytes are held by check 1.

**S-1 (3 of 3 hold)**
1. The file holds a column of its own of that spelling: `own_row_number_column`; O1, O2, O4.
2. A read of the name returns that column in place of the row position: the tester's report, streams of the file's own values.
3. So the file cannot be identified by row position: O1, O3.

**S-2 (3 of 3 hold)**
1. The file holds the declared name.
2. The column is read under the other name or names: `read_under`; O10.
3. So the declared name does not read it: the arm is reached only when no resident field has that name; O10.

The plural form is by reading only (L8).

**S-3 (3 of 3 hold):** the same three for `id`, set-aside arm (b); O11. The plural form is by reading only (L8).

**S-4, what a user reads (9 of 9 hold)**
1. *Heading: such a file does not open by row position.* Holds: O1, O8.
2. *What item 3 says.* Holds: it is item 3's "On `main`" paragraph.
3. *A file that also has the column, in capitals or not, is an exception to both and is refused whatever the column holds, because the app reads the row position under that name.* Holds: O1, O2, O3, O8.
4. *The app then asks you to declare an identity column.* Holds at a direct open, and after a refused row-position choice: `formFamilyForCode`, `nextFormFamily`. The exception, a reopen, is stated in sentence 7.
5. *You can declare that column too, if of an admitted integer type with no negative, missing or repeated value.* Holds: O6, and the native checks in `admit_identity`.
6. *With an `id` that cannot serve, the app still offers row position and then refuses.* Holds: `rowPositionOffer` on the first refusal; O8 and K2 for the second. The two in sequence are by reading (L8).
7. *A project saved earlier over such a file with no declared column is refused when you open it, and no form is shown there.* Holds by reading: `runAdmitPath` gives `null` for the family of a reopen. When the `id` is unusable, the row-position offer comes first and is then refused, as sentence 6 says.
8. *Open the file itself, declare a column and save a project again.* Holds by reading: a direct open shows the form, and a save after it records the declaration. It needs a column that passes, as sentence 5 says.
9. *Unsaved changes an earlier version left over such a file, opened with no declared column, cannot be recovered.* Holds by reading: `adopt_new` in `kernel/src/recovery.rs` opens with the recorded identity (none) and `set_aside_file_id: false`, so the open is refused.

"Such a file" in sentences 7 and 9 refers to the files of sentence 3, with no `id` or an unusable one. A project over a file whose own `id` serves still opens (O5), and the item does not say otherwise.

**S-5, the protocol entry (9 of 9 hold)**
1. One new value and three message changes; no command, member, code or field: sight 8, `Display`.
2. The third value, beside the two others: K1, P1.
3. Why the engine refused, any letter case: O1, O2.
4. `column` is the file's own spelling: O2, O4.
5. `candidate_columns` leaves out `id` on a set-aside: O8, K2.
6. The message is `refused: ` and the detail with that value, and unchanged with the others: the guarded arm; O1, K1.
7. S-2's change of message: O10.
8. The fourth fact of `engine.identity_set_aside_refused`: O11.
9. For a client: `rowPositionOffer`, W1. The §1 block is brought current, and `protocol/data-plane/` has an empty diff (no such file among the 37).

**The sentence in SKP-V0 §1 and in `commands.rs` (2 of 2 hold)**
1. The choice is refused as `engine.identity_unusable` once the `id` has been refused: `set_aside_outcome`; O8. An `id` that serves is still answered as serving: O9.
2. Because a read of the name returns the column: as S-1.

**S-6 (1 of 1 holds):** `engine/README.md`, Identity: refused by name; O1, O2.

**The note for ADR-016 (5 of 5 hold)**
1. A read of the name returns the column, in any letter case A to Z; DuckDB's option refuses such a file: the tester's report gives the Binder Error.
2. The session tier does not serve it, whatever type or values: O1, O3.
3. The user can declare a column, that one included, if it passes: O5, O6.
4. The same after a set-aside, once the checks have refused the `id`, with the list less the column set aside: O8, O9.
5. A file whose `id` serves, or whose declared column passes, opens as before: O5.

No clause goes to the advisor.

## Check 5. The literal

- **Next after main's:** main at 46ec6f02 has `skp/0.18`; the head has `skp/0.19`. Right.
- **Every file carrying it:** no constant and no fixture at the head holds the old literal. The next-version fixture moved to `skp/0.20`.
- **Mentions that name the version that brought a command are unchanged,** found in: shell `commands.rs`, `surfaceRegistry.ts`, `client.ts` and `types.ts`; protocol `commands.rs`, `mod.rs`, the README, `fixtures.rs` and SKP-V0's history lines.
- **"docs/04 rule 3": I cannot sign it under that name.** `docs/04_AI_and_MCP.md` on main has a "Rule zero" and no numbered rule 3, and I found no cite of one in the docs, protocol, engine, kernel or shell sources searched. What I can sign:
  - docs/04's rule zero: the change adds no surface.
  - The repository's own mechanics: one literal bumped once, with its fixtures, in one commit, `==` unchanged.
- The custodian checks the literal and item number 106 again at the merge. Both are right against 46ec6f02.

## Check 6. My runs

Every cargo command is one of the two narrow forms of the brief with PREFIX in full. The first three are the brief's own commands; the rest are in the annex scripts. Five holds were taken and released; no exit code 96 to 99 came.

| Log | What | Exit |
|---|---|---|
| r-03 | HEAD, engine file, 11 passed (O1 to O11) | 0 |
| r-04 | HEAD, `--lib` three tests, 3 passed | 0 |
| r-05 | HEAD, kernel file, 2 passed (K1, K2) | 0 |
| r-06 | R1: engine 101, kernel 101 | script 0 |
| r-12 | nine mutations | script 0 |

**R1.** The three files at the base's bytes; the script printed no difference from the base for them. Compared by `r-08-compare.mjs`, exit 0:

```
O1 red as predicted a_file_with_its_own_row_number_column_and_no_id_is_refused_on_the_session_tier
O2 red as predicted the_compare_ignores_letter_case_and_the_refusal_gives_the_files_own_spelling
O3 red as predicted every_type_and_value_in_that_column_is_refused_alike
O4 red as predicted two_columns_differing_only_in_case_are_refused_and_each_is_declared_by_the_name_it_is_read_under
O5 green as predicted a_usable_id_or_another_declared_column_beside_it_opens_as_before
O6 green as predicted the_column_itself_can_be_declared_and_its_own_values_are_the_ids
O7 green as predicted a_longer_name_or_a_name_inside_a_struct_is_not_the_column
O8 red as predicted setting_aside_the_id_of_such_a_file_is_refused_too
O9 green as predicted setting_aside_an_id_that_serves_is_still_refused_as_serving
O10 red as predicted a_declared_name_read_under_another_name_is_refused_with_that_name
O11 red as predicted setting_aside_an_id_read_under_another_name_is_refused_with_that_name
K1 red as predicted the_row_number_refusal_reaches_the_wire_as_the_fixture_and_a_declared_column_opens
K2 red as predicted the_row_number_refusal_of_a_set_aside_open_reaches_the_wire
tests in the log not in the files: 0
NOT AS PREDICTED 0
```

Restored after it: porcelain empty, `diff --exit-code HEAD` exit 0.

**Nine mutations.** Each edit exit 0; after each restore the porcelain was empty and the diff exit was 0. Test exits were 101 as expected.

A slip in my own check, reported and not run again: for M1 and M15 I expected my anchor count to be 1 and it was 2, because the 12-space anchor text also occurs inside the 16-space line of `set_aside_outcome`. The edit itself was anchored on the whole multi-line form of the no-field arm, and the changed lines below show the right place each time.

**M1**: as predicted. Red: O1 at "the open is refused", O2, O3, O4, U1, K1. Green: O5 to O11, K2.
```
-        if let Some(own) = own_row_number_column(file) {
-            return Err(row_position_not_readable(
-                own,
-                identity::candidate_identity_columns(schema),
-            ));
-        }
```
**M3**: as predicted. Red: O8 at the set-aside open, K2. All others green.
```
-            if let Some(own) = own_row_number_column(file) {
-                return Err(row_position_not_readable(own, candidates));
-            }
+            let _ = file;
```
**M4**: as predicted. Red: O5 at its plain open, O6, O2 and O4 at the declared open, O8 at the plain open, O9 at the variant, K1 at the declared open, K2 at the plain open. Green: O1, O3, O7, O10, O11.
```
+    if let Some(own) = own_row_number_column(file) {
+        return Err(row_position_not_readable(own, identity::candidate_identity_columns(schema)));
+    }
```
**M5**: as predicted. Red: O6 at its first open, O2 at the declared open. All others of the engine file green.
```
+    if let (Some(own), Some(d)) = (own_row_number_column(file), declared.as_ref()) {
+        if d.column.eq_ignore_ascii_case("file_row_number") {
+            return Err(row_position_not_readable(own, identity::candidate_identity_columns(schema)));
+        }
+    }
```
**M8**: as predicted, with one more red. Red: O9 at the variant; also O8 at the candidates, because my inserted check gives the unfiltered list. The worker saw and recorded the same.
```
+        if let Some(own) = own_row_number_column(file) {
+            return Err(row_position_not_readable(own, identity::candidate_identity_columns(schema)));
+        }
```
**M10**: as predicted. Red: O8 at the candidates.
```
-                .filter(|c| c != ID_COLUMN)
```
**M12**: as predicted. Red: O10 at `Key`.
```
-            let detail = if read.is_empty() {
+            let detail = if true {
```
**M15**: as predicted. Red: U1, with `Query` ("identity scan prepare: IO Error: No files found").
```
+        run_identity_scan(
+            conn,
+            &format!(
+                "SELECT count(*), count(*), count(*), count(*), count(*) FROM {}",
+                read_parquet_file_only(&format!("'{}'", duckdb_literal_path(path).replace('\'', "''")))
+            ),
+        )?;
```
**M18** (`engine/src/lod.rs`): as predicted. Red: `an_identity_with_no_column_of_its_own_in_the_file_is_refused_and_no_tier_is_written`, at the words.
```
-    if identity.is_session_ordinal() {
+    if false && identity.is_session_ordinal() {
```

Largest log: 32176 bytes.

## Check 7. The worker's other runs, read from its logs

- **Whole runs:** engine 0 (601 passed, 0 failed, 22 ignored). Kernel 0 (634 passed, 0 failed, 52 ignored). Protocol 0 (67 passed; P1 and `skp_version_is_skp_0_19` among them).
- **Shell:** build 0, typecheck 0, test 0 (1790 passed and 1 expected fail of 1791; W1 among them).
- **Lint and record checks:** fmt 0, clippy 0; cites, quotes, test-claims and mutation checks all PASS.
- **The other twelve mutations,** each at 968a198b8, tree clean after:
  - M2: O2. M6: O7 (a). M7: O7 (b). M11: O1, K1. M14: O11. M16: O4. M17: O3. M19: P1, K1. M21: O2.
  - M9: O1, O2, O3, O4, O8, K1, K2.
  - M13: O10, O11, O2.
  - M20: W1 and three existing offer tests.
  - Every test §4 names is red. M9 and M13 fail at other assertions than §4 names: F4.
- **Departures.** The whole engine run predates commit 5, which changes one deprecated setter in the new engine test file. My r-03 ran that file at the head, 11 passed. No departure weakens the evidence. One sentence of the worker's report is untrue: F3.

## Check 8. The tests' power

| Claim | Goes red if untrue | Shown by |
|---|---|---|
| C1 | O1, O2, O4 | M1, M2, M16 |
| C2 | O3 | M17 |
| C3 | O1; O8, K2 | M1; M3 |
| C4 | U1 | M15 |
| C5 | O5, O6, O9 | M4, M5, M8 |
| C6 | O10, O11, O2 | M12, M13, M14 |
| C7 | K1, P1, W1 | M9, M11, M19, M20 |

C7's half on a reopen and on Recover is held by reading only.

Cases a user can meet that no test holds, each named in the form:
- **L1, L8:** the panel's two refusals one after the other.
- **L2, L8:** a reopen, and a Recover, over such a file.
- **L8:** the plural forms of S-2 and S-3; a U+0000 name in S-2; `publish-bundle` on such a file; the app's own run. By reading, `publish-bundle` opens with `Dataset::open(..)?`, so it ends with the refusal before anything is written.
- **L9:** a picked integer `id` stays picked after the row-position choice and is refused again if declared.
- **L5:** a column equal to the row positions is refused; O1 to O3 hold the general case only.
- **L6:** letter case outside ASCII.

L3 (`ID` then `id`), L4 (a declared name read as another column) and L7 (reads no cancel reaches) are unchanged behaviour. I found no such case that the form leaves out.

## Check 9. Posture and the three rules

- **Posture (a):** changes nothing. docs/09 is untouched, no new caller text reaches SQL, and the engine and extension settings are untouched.
- **Posture (b):** changes nothing. No file of the data plane, and no ticket, frame or origin, is in the diff (ADR-019, ADR-020).
- **Posture (c):** changes nothing. No command, request member or `capabilities/` file changes. The third value of `identity_source` is a string in a field the page already receives, and it withholds an offer rather than granting a call.
- **Posture (d):** the change is product code, so it reaches every integration test binary that opens a dataset, among them `own_row_number_column`, `lod_tier_builder` and the kernel's new file. It adds no test-only hook. The whole engine and kernel runs are green.
- **Three rules:** §9's word holds at the head. The one shell product change is the literal; a user sees a refusal and the form that already exist.

---

## Findings

**Correctness: none. Evidence: none. Architecture: none.**

**Documentation: fixed before the merge, none blocks**

**F1. One sentence of the doc comment of `admit_identity` (`engine/src/dataset.rs`) is untrue.** Worker's wording, not the human's. The last sentence of the paragraph on the refused session tier reads (verbatim, part of a whole line):
```
/// value. A usable or unusable `id` and a declared column never reach it.
```
An unusable `id` does reach the check on a set-aside open, in `set_aside_outcome` (O8, M3). The same paragraph says so two sentences earlier. Replacement for that sentence:
```
A declared column never reaches it, nor does a column read as `id`, usable or not, on an open without the choice.
```
Clauses against the code:
- *A declared column never reaches it:* the `Mapped` refusal returns before the check when no field matches; a matched field leaves the arm; with the choice, arm (a) refuses first. True.
- *Nor does a column read as `id`, on an open without the choice:* a resident field `id` leaves the no-field arm, and its refusals return from the checks below it. True.
- *Usable or not:* both cases follow the same path. True.

By the wording rule the worker applies it with no re-gate, and the PR body lists it.

**F2. The §7 overrun is to be recorded as class 8** in the form's closing amendment: `engine/tests/own_row_number_column.rs`, 551 of 420, over by 131. The §7 line stays as it is.

**F3. One statement of the worker's report must not be carried into the PR body.** It says the plural forms of S-2 and S-3 are asserted exactly by O10 and O11. Those tests assert the one-column forms only. Proposed words: "The plural forms of S-2 and S-3 are equal to the ruling by a comparison of their templates; no test covers them (L8)."

**F4. M9 and M13 failed at other assertions than §4 names.** Under M9, O1 fails at the message and not at the member. Under M13, O10 fails at `Key` and not at `KEY`, and O11 is red too. The test comments record this truthfully; the closing amendment carries it, together with M8's extra red O8.

**Suggestions, nothing untrue**

**F5.** In `protocol/skp/SKP-V0.md`, six sentences now compare against `skp/0.19`, but their lists of §8 entries stop at `skp/0.18`. Earlier bumps appended theirs. Words: in the three long lists, "`skp/0.17`, `skp/0.18` and `skp/0.19` entries"; in the three short ones, "§8's `skp/0.18` and `skp/0.19` entries".

**F6.** In `kernel/src/skp.rs`, the comment in `error_of` begins with `skp/0.17` and then names the third value, which came with `skp/0.19`. Insert "from `skp/0.19`," before "a third value". The "Last verified at" line of `engine/README.md` was not brought current, as the worker says.

---

## Annex. Scripts

sha256:
- r-01-bounds.mjs 972b305bb77a50d75f452ad12c591f4746b4f057ca4426271c070201262f3150
- r-02-model.mjs 62e4331a331f7ec39b3584f11a4f86a1262d4904a529b000fd60e62aa2e852a8
- r-06-r1.sh 9fca2a904e8ab32c2ffb901076bcaff62a7dbcb87121734133b74fcdd2b9c5b1
- r-08-compare.mjs bdba780ca8cad5e0053e3d255dbe292cbd98f0563b8eb42c0006e2dd9a84a116
- r-09-m15.pl bf6e4ce9d0c6477c921345a128ebbb771a1181799cb76a5edd6daf35a651b037
- r-10-mutations.sh 62cfad35122ebede03b8cca043a4010c8a7b3695c08976aa6cf3a5100798d66f
- r-12-mutations.log 06fb670e003ad2354e6d7a34f9451dc8d7f30bbee5d01b24d9a3aed2e735f67b

`r-09-mutations.sh` was a first form that never ran: its M15 edit wrote the single quote as an escape, so I moved that edit to a plain file. `r-11-m15-preview.txt` is the preview of it, made outside the tree.

**The two longest scripts, r-01-bounds.mjs (15103 bytes) and r-02-model.mjs (7869 bytes), are not reproduced here,** which departs from "scripts whole". Copy them from the folder by script; a retyped copy of that length would be less sure than the file and its hash. What they do:
- **r-01** reads the diff by `git diff --numstat` and the caps from the form's §7. It compares comment-stripped sources and string literals at the base and the head. It takes the eight fences of ruling 38, checks each against the size and hash the ruling gives, then compares the tree's text with each.
- **r-02** builds files from sets of `id`, `ID` and the column's three spellings with six kinds of value, in three orders. It runs my reading of the code beside an oracle written from §2.4 and §2.5.

r-06-r1.sh:
```
# R1: the new engine and kernel test files over the base's three engine sources.
echo "product files that differ from the base:"
git -C D:/wt/p1-build-1222 diff --stat c10de44766b329f2b0715d677d84e19b9b3cceea -- engine/src/dataset.rs engine/src/error.rs engine/src/identity.rs
echo "end of the list"
echo "=== engine"
TMP=D:/wt-data/p1-gate-1222/tmp TEMP=D:/wt-data/p1-gate-1222/tmp CARGO_TARGET_DIR=D:/wt-targets/p1-build-1222 CARGO_BUILD_JOBS=16 RUST_TEST_THREADS=16 timeout 5400 cargo test --locked --manifest-path D:/wt/p1-build-1222/Cargo.toml -p spatial-engine --test own_row_number_column
echo "engine exit $?"
echo "=== kernel"
TMP=D:/wt-data/p1-gate-1222/tmp TEMP=D:/wt-data/p1-gate-1222/tmp CARGO_TARGET_DIR=D:/wt-targets/p1-build-1222 CARGO_BUILD_JOBS=16 RUST_TEST_THREADS=16 timeout 5400 cargo test --locked --manifest-path D:/wt/p1-build-1222/Cargo.toml -p spatial-kernel --test own_row_number_column_skp
echo "kernel exit $?"
exit 0
```

r-10-mutations.sh, the edits only. Around each, the script counts the anchor by `grep -c -F`, prints `git diff -U0 HEAD`, runs the narrow tests with PREFIX in full, restores by `git show HEAD:<path> >`, and prints the porcelain and the exit of `diff --exit-code HEAD`:
```
M1  perl -0777 -pe 's/\n        if let Some\(own\) = own_row_number_column\(file\) \{\n            return Err\(row_position_not_readable\(\n                own,\n                identity::candidate_identity_columns\(schema\),\n            \)\);\n        \}\n/\n/ or die "no anchor"'
M3  perl -0777 -pe 's/\n            if let Some\(own\) = own_row_number_column\(file\) \{\n                return Err\(row_position_not_readable\(own, candidates\)\);\n            \}\n/\n            let _ = file;\n/ or die "no anchor"'
M10 perl -0777 -pe 's/\n                \.filter\(\|c\| c != ID_COLUMN\)\n/\n/ or die "no anchor"'
M12 perl -0777 -pe 's/(\n            let read = read_under\(file, schema, &column\);\n            let detail = if )read\.is_empty\(\) \{\n/$1true {\n/ or die "no anchor"'
M18 perl -0777 -pe 's/\n    if identity\.is_session_ordinal\(\) \{\n/\n    if false && identity.is_session_ordinal() {\n/ or die "no anchor"'
```
M4, M5, M8 and M15 insert the lines shown in check 6 before `if set_aside_file_id {`, before the native call, and before the check in the no-field arm. The tests run were: M1 engine, lib, kernel; M3 and M4 engine, kernel; M5, M8, M10 and M12 engine; M15 lib; M18 the tier test.

## Files read

**Main (D:/wt/read-main-46ec6f02)**
- Whole: the form; rulings ADV-2026-12-22-18, -29 and -38; the narrow read's reviewer report.
- In part: the joined list's architect report; the two form gates' reports (searched for asks on the build); the tester's report on the engine probe (searched); docs/04 (nearly whole); ADR-004 (searched); SKP-V0; PLAN.yaml, the queue and merge checks (searched for "integration binary").

**The piece (D:/wt/p1-build-1222)**
- Whole: the diff but the literal-only fixtures; both new test files; the new fixture; `identity.rs` but its last test lines; ADR-016; `RowPositionChoice.tsx`.
- In part: `dataset.rs`, `error.rs`, `lod.rs`, `kernel/src/skp.rs`, `kernel/src/recovery.rs`, `kernel/src/lib.rs`, `publish-bundle.rs`, `AdmissionPanel.tsx`, `IdentityDeclarationForm.tsx`, `openProject.ts`, `reopenNotices.ts`, KNOWN-LIMITATIONS items 3 and 106, `engine/README.md`, `SKP-V0.md`.

**The leads:** the worker's report (its long lines cut), and the logs named in check 7.

## End state

```
porcelain:
end
diff exit 0
020dacee31f32f575405ec995cdb924a2741f574
/c above floor
/d above floor
```
Nothing of mine still runs. Departures: some read-only commands ran in the same step as the launch of a background run, and the two scripts above are cited by hash and not reproduced.

No call was refused.

---

*Custodian's filing note (2026-12-23): the reviewer's build gate of names piece 1, as it arrived, its lines without the two-space indent the message frame adds (29542 bytes, sha256 c67ae6f48831627536b6d587a422f07c052faf29829beb089ca603efbab377ce). The two scripts it does not reproduce are filed beside it, copied from its folder; their hashes are the ones it gives.*
