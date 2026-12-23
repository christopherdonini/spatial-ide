CRS REFUSAL WITH A SECOND KEY, FORM DRAFTED AT ae73a95a: the human's text unchanged yes; way one sentence of engine facts added to the `detail` of the refusal, so it stands in the message, in its brackets, and in the `detail` field, wherever the refusal is shown; the other key's CRS named to the user no; cases in the rule table 31, untrue today 14, silent today 5; wire changes none (the value of an existing text field gets longer, no new field, no new literal); form class full; strings owed 4; tests 11; mutations 9; files 8; product lines about 45; test lines about 330; documents that become untrue 0 (1 sentence of KNOWN-LIMITATIONS and 1 code comment become incomplete); posture (a) docs/09: changes nothing (b) data plane admission: changes nothing (c) commands and `capabilities/`: changes nothing; needs the human no, if the gates agree that filling the `({detail})` slot of their text is not touching it (open point 1); open points 8

All paths below are relative to D:/wt/read-main-ae73a95a. Nothing was run; every outcome is a PREDICTION.

## What I found otherwise than the node and the two-keys form say

1. **A second refusal does the same harm.** `EngineError::FormatDefaultContradicted` (first key without `crs`, version 1.0.0 or 1.1.0, coordinates outside the degrees domain) also says "the file declares no CRS", ends in "Assert the CRS this file is actually in to open it", and `formFamilyForCode` in `frontends/shell/src/admission/AdmissionPanel.tsx` opens the same form for it. Limit L3 of the two-keys form does not name it. The node's title covers it. I put it in scope.
2. **`CrsUndeclared` leaves `open_inner` at two places,** not one: the early return on `undeclared_detail`, and `crs::admit`. With item 1 there are three exits. `GeoMeta::parse` of the first key stands before all three, and the two-keys form puts its compare right after that parse. Nothing has to move.
3. **The two-keys record cannot carry this alone.** `differs_in` lists `crs` also where one key has `crs: null` and the other has no `crs`; neither gives a CRS. The engine needs one more internal fact.
4. **`{detail}` is a slot in the human's own fence** (state/directives/2026-10-10-docs-lane-slot-2-order-reaim-answers-strike-crs-wording.md item 5). The byte test in `engine/src/error.rs` builds its error through `crs::admit(None, None, None)`, so a sentence added in `open_inner` leaves that test unedited.
5. **An untruth with one key only, outside this node.** A `crs` that is a text, for example "EPSG:2056", is read by `GeoMeta::parse` as `CrsKeyState::ExplicitNull`, and the file is refused as declaring none. No node was found for it in what I read. Open point 5.
6. **On point 13:** the smaller change, one sentence in `detail`, is what is drafted. It closes the S2. It takes the full form only because a new sentence reaches the user.

-----
# A refusal that says the file declares no CRS tells of the second `geo` key: full preregistration

Path: governance/forms/engine/A-REFUSAL-THAT-SAYS-NO-CRS-TELLS-OF-THE-SECOND-GEO-KEY-PREREGISTRATION.md

- **Authority:** PLAN node `a-refusal-says-the-file-declares-no-crs-while-its-second-geo-key-does`; ADV-2026-12-23-08 item 7 (graded S2, placed straight behind the two-keys piece); ADV-2026-12-23-11 items 5 to 7; ADV-2026-12-23-19 items 4 to 12.
- **Needs the human: yes, before the merge,** for the string as it is then shown (section 9).
- **Drafted by** lead-data on the custodian's brief, by reading at main ae73a95a0121617d225f36feaa63d8793d08cfef.
- **Base:** main after the two-keys piece (`two-geo-keys-that-differ-open-on-the-first-and-the-app-says-so`) has merged. "Today" below means that base.
- **Committed before any code.** Append-only once committed. An amendment made after any outcome was seen says so in its first line.
- **Full form:** new user-visible behaviour crosses a bound of `governance/AUTONOMY.md` §21c, although the piece is small.

## §0. Disclosure

**Sources**
- The two-keys form, governance/forms/engine/TWO-GEO-KEYS-THAT-DIFFER-THE-APP-SAYS-SO-FULL-PREREGISTRATION.md: its record, its fixture helper `write_with_geo_keys`, its limit L3.
- The code named in §2, read at the commit above. The two-keys piece's code was not read: it is not on that commit.
- The reuse lookup the custodian ran, in the records folder of this piece as `reuse.txt`: "No prior art recorded for "missing crs prompt". Research it before planning an implementation." It says the same for "geoparquet metadata validation" and "coordinate reference system refusal". Nothing is copied from another project.

**Known from runs of others:** DuckDB 1.5.5, given a user's own `geo` key, wrote two keys, the user's first (two-keys form §0, D1).

**Not known:** how often such a file has a first key without a usable CRS. The app was not run on such a file.

**Corrected by the custodian, 2026-12-23, before filing.** The drafter had also written here that it is not known whether DuckDB's own key then carries a `crs`. The engine run of 2026-12-22 (state/consults/2026-12-22-a-file-duckdb-writes-with-the-users-own-geo-key-one-engine-run-tester-report.md) says something on it:
- In the five files where DuckDB 1.5.5 wrote its own key (D0 to D4), that key had no `crs`, although the coordinates are metres.
- The four of them that were refused (D0, D2, D3, D4) met `FormatDefaultContradicted`. None met `CrsUndeclared`.
- So no run has shown DuckDB writing a second key with a `crs` behind a first key without one. What it writes for a geometry column whose type carries a CRS is not known.

**Whose words the two refusals are, added by the custodian, 2026-12-23, from the record.**
- **`CrsUndeclared`:** the human's wording, by state/directives/2026-10-10-docs-lane-slot-2-order-reaim-answers-strike-crs-wording.md, item 5. The human merged it as pull request 206, by state/directives/2026-10-11-rulings-205-c1-item-39-pieces-d-e-merge-206.md, item 5. **It was sat:** the human's answer on walkthrough row P6 holds the whole message and its `detail`, by state/directives/2026-12-06-the-humans-answers-at-the-sitting-block-vi.md. The answer gives no judgement on the words.
- **`FormatDefaultContradicted`:** the engine's text, from commit 92d87f18e of 2026-09-10. The custodian found no record in which the human worded it. **It was sat too:** row P6 again, the whole message and its `detail`, by state/directives/2026-12-16-the-humans-answers-at-the-sitting-of-2026-12-16-r1-and-the-rows-left-of-block-vi.md. Again no judgement on the words.
- **What follows, by the advisor's word of 2026-12-23:** a sentence inside the `({detail})` slot changes how such a string is shown, so the string with that sentence goes to the human in one short draft before the piece merges. It stops neither the form nor the build. Section 9 says so.

**Hypotheses**
- H1. The compare of the two-keys piece stands after the first key's parse and before all three exits of §2.2. Discriminator: E1 to E3.
- H2. A `geo` value whose own `bbox` is in metres, with no `crs` at version 1.1.0, ends in `FormatDefaultContradicted` at level `metadata`. By reading `sanity_check`. Discriminator: E3's first run on the base.

No measurement is made, so the drive confound does not arise.

## §1. What this form may and may not claim

**May claim**
- C1. Where the open is refused because the first `geo` key gives no usable CRS, and another key that can be used declares one, the refusal says that another key gives one.
- C2. Where another key cannot be used, the same refusal says that, and that it may give one.
- C3. The human's text around `{detail}` is the same bytes as before.
- C4. No file that opened is refused, and no file that was refused opens.

**May not claim**
- Which key is right, which CRS the other key gives, or that it was checked against the data.
- That the other key speaks of the same geometry column.
- That silence means that no key names a CRS in some form (L1).
- Anything about speed or about the release branch.

**Falsifier:** a file refused by one of the two refusals of §2.1, with another key that can be used and declares a CRS, whose message does not say so; or a file with one `geo` key whose message changed; or any text from another key in a refusal.

ADR-015 is not changed. Decision 6 ("No guessing, no default, no fallback, at any point.") stands: no key is taken in place of the first and nothing offers to. The note of ADV-2026-12-23-11 item 5 stays true word for word.

## §2. The change

### 2.1 The rule

**The first key,** where the open ends in one of the two refusals:

| | First key | Refusal | `detail` today |
|---|---|---|---|
| R1 | no `crs`, version 1.0.0 or 1.1.0, coordinates outside the degrees domain | `engine.format_default_contradicted` | the level and the bbox that convicted |
| R2 | no `crs`, another version | `engine.crs_undeclared` | the version, and that no format rule is taken from it |
| R3 | `crs: null` | `engine.crs_undeclared` | "no `geo` metadata CRS on the primary geometry column" |
| R4 | `crs` that is no object, for example a text | `engine.crs_undeclared` | as R3 |

**The second key,** for each of R1 to R4 (24 cases). All are refused today and all stay refused. Today none says anything of the other key.

| | Second key | Cases | Today's "declares no CRS" | Added after |
|---|---|---|---|---|
| K1 | declares a CRS the engine can read, same geometry column | 4 | untrue of the file | S-1 S-2 |
| K2 | declares one, for another geometry column | 4 | untrue of the file | S-1 S-2 |
| K3 | declares one the engine cannot use (its axis order cannot be read), so the key cannot be used | 4 | untrue of the file | S-1 S-3 |
| K4 | cannot be used for another reason (no JSON, no UTF-8, its geometry column missing, an entry given twice with unequal values) | 4 | silent: a key was set aside unread | S-1 S-3 |
| K5 | declares none, or is equal to the first | 4 | true | nothing |
| K6 | gives its `crs` as a text | 4 | silent; a limit (L1), not counted | nothing |

**The first key, not in this refusal** (4 cases, nothing changes)

| | First key | Today and after |
|---|---|---|
| N1 | no `crs`, version 1.0.0 or 1.1.0, coordinates inside the domain or none to judge | opens as OGC:CRS84; the row of the two-keys piece tells |
| N2 | a `crs` object without an id | opens, `(definition-only)`; as N1 |
| N3 | a `crs` object whose axis order cannot be read | `engine.axis_order_unestablished`. It speaks of a definition the file has, so it is not untrue |
| N4 | its geometry column missing in `columns` | `engine.geo_metadata`. It says nothing of a CRS |

**Three keys** (3 cases, each alike for R1 to R4 and counted once). The rule is "at least one of the others", not "the second".

| Others | Today | Added after |
|---|---|---|
| one gives a CRS, one gives none | untrue | S-1 S-2 |
| one cannot be used, one gives none | silent | S-1 S-3 |
| one gives a CRS, one cannot be used | untrue | S-1 S-2 S-3 |

Sum: 31 cases. Untrue today 14 (K1, K2, K3 and two with three keys). Silent today 5 (K4 and one with three keys).

### 2.2 Where it is found and where it is said

`open_inner` in `engine/src/dataset.rs` parses the first key and then, after the two-keys piece, compares the others. This piece adds:

1. **One internal fact** on `OtherGeoKeys`: whether any other key that parsed has `declared_crs.is_some()`. It is `pub(crate)`, is no part of `describe`, and is not derived from `differs_in`. Its product caller is item 2.
2. **One function** that makes the addition from the record: `None` where neither that fact nor `some_unusable` holds, else S-1 with S-2, S-3 or both. Its product caller is item 3.
3. **One function** that takes an `EngineError` and that addition, and appends it to the `detail` of `CrsUndeclared` and `FormatDefaultContradicted`. Every other variant passes through as it came. `open_inner` calls it at three exits: the return on `undeclared_detail`, the `?` of `crs::admit`, and the `?` of `sanity_check`.

The record is never `None` where the addition is owed: a first key without a CRS and another with one differ in `crs`.

`crs::admit`, `format_semantics`, `sanity_check`, `convict_or_record` and the `Display` texts are not edited. The doc comments of the two variants in `engine/src/error.rs` say what `detail` can also hold. No check moves and none is added, so no file changes sides.

### 2.3 The ways weighed

| Way | Cost | Who approves | A client that is not the shell |
|---|---|---|---|
| **A. A sentence in `detail`. Default.** | about 45 product lines, engine only | the two gates; the advisor for the strings | reads it in `message` and in `fields.detail`; no fact by name |
| B. A new member of the error's `fields` | A's cost, a new literal, its fixtures, the shell's words | the same, and the wire is touched | has a fact by name; its `message` stays as it is |
| C. A line in the CRS form | B's cost and shell code | as B | learns nothing beyond B's member; a reopen, Recover and the command line show no form, so nothing there |
| D. Another `Display` text | few lines; breaks the byte test and e2e constants | the human | as A |

A is the only way that reaches every place with no new field and leaves the human's text alone. Its price: a program must read words to learn the fact.

### 2.4 How much is said

That another key gives a CRS, not which.

| | What the user could do wrong |
|---|---|
| Only that it gives one | type from memory all the same; or give up, because the app does not show the value. They need another tool to read it |
| Also which | copy it into the form at once, although nobody vouches for it, it can belong to another geometry column, and the first key may be the right one |

In front of a form with one field for exactly this value, the name works as an offer without a preview. ADR-015 leaves proposing a CRS to a data doctor, with a preview. The two-keys form also keeps every text of another key off the wire (its block on sight 3). No button takes the other key.

### 2.5 The strings

S-1 to S-4 are proposals. Each form gate says of every clause true or not for each case of 2.1, and the advisor fences them after the gates, S-4 anew in place of the text of ADV-2026-12-23-11. S-1 to S-3 state engine facts and give no advice ("Engine messages state engine facts; owners state consequences.").

- **S-1:** ``; the file has {n} `geo` keys and only the first counts``
- **S-2:** `; at least one other gives a CRS for the geometry column it names`
- **S-3:** `; at least one other cannot be used and may give a CRS`

Whole, for R3 with K1:

```
refused: the file declares no CRS and none was asserted by the caller (no `geo` metadata CRS on the primary geometry column; the file has 2 `geo` keys and only the first counts; at least one other gives a CRS for the geometry column it names). GeoParquet's OGC:CRS84 default is applied only when the crs key is absent in a file of version 1.0.0 or 1.1.0; otherwise assert a CRS to open the file (docs/05, no silent conversion)
```

| Clause | K1 | K2 | K3 | K4 | Three keys |
|---|---|---|---|---|---|
| "the file has {n} `geo` keys" | true | true | true | true | true; {n} is the record's `keys` |
| "only the first counts" | true | true | true | true | true; the rule of the ADR-015 note |
| "at least one other gives a CRS" | true | true | not said | not said | said where one that can be used does |
| "for the geometry column it names" | true | true, and the hint that it can be another | not said | not said | true |
| "at least one other cannot be used" | not said | not said | true | true | said where one cannot |
| "and may give a CRS" | not said | not said | true; it does | true; the engine does not know | true |

In K5 and K6 nothing is said, so no clause can be untrue there.

- **S-4,** for KNOWN-LIMITATIONS: §2.8.

### 2.6 The wire

No shape changes. The error object keeps `code`, `message` and `fields` with the one member `detail`; no field, code, member of `describe`, fixture or protocol literal changes. `detail` and `message` each grow by S-1 and S-2, S-3 or both: the engine's own words and one count, so the growth is bounded. No text of the file is added.

### 2.7 Where it is seen

| Place | How the refusal gets there | After |
|---|---|---|
| Direct open, and each new try from the form | `runAdmitPath`, `RefusalBlock`, then `CrsAssertionForm` | in the message and again in the `detail` field, above the form |
| Reopen of a project | `Projects::open_project` keeps the engine's message (`open_error_of`) | the same block, no form, as today |
| Recover | `RecoveryOffer` with `RefusalBlock`, no form | as the reopen |
| Console rows | the refusal whole | longer text |
| `publish-bundle` and `slice-host` | the error leaves `main` by `?` | the engine's error, with its `detail` |
| Any other SKP client | `error_of` | `message` and `fields.detail` |

A reopen or a Recover ends in this refusal only where the saved open carried no assertion, for example after the file was changed.

**Screen reader:** the block has `role="alert"`, and the form stands after it. The addition is read inside the message, before the form is reached, and again in the `detail` field, as `detail` is read twice today.

**After the user typed a CRS,** the file opens and the two-keys row shows "The first key gives no CRS the app can use; another may give one." in K1 and K2, and "At least one other key cannot be used by the app." in K3 and K4. Both agree with S-2 and S-3; the refusal is the more definite in K1 and K2, because it knows that a key gives one. Nothing is owed there.

**The human's three rules of 2026-12-17:** no operation, no scrolling control and no tool is added or changed, and the map does not move. No shell product code changes.

### 2.8 Documents

- **KNOWN-LIMITATIONS,** the item ADV-2026-12-23-11 item 7 fences. Its sentence "When the first key gives no reference system the app can use, the file can be refused with the message that it declares none, although another key declares one." stays true and becomes incomplete. It is the advisor's text, and a new fence is theirs. S-4, a proposal in its place: "When the first key gives no reference system the app can use, the file can be refused with the message that it declares none. Where another key gives one, or cannot be used, the message says so in brackets. It does not say which reference system the other key gives, and it says nothing where that key gives it as a text."
- **KNOWN-LIMITATIONS item 2** and the ADR-015 note stay true.
- **`engine/README.md`,** the owner's index: a pointer to E1 on the typed refusals line, and this form's path. Pointers only.
- L3 of the two-keys form is a record and is not edited.

## §3. Fixtures

Made in the test by `write_with_geo_keys` of `engine/src/fixture.rs` (added by the two-keys piece): the `geo` values are given as texts in order, over ten rows in EPSG:2056. No file is added to the tree and no helper is new. R1's file has a first key of version 1.1.0, without `crs`, whose own `bbox` is in metres. N1's file has the same key with a `bbox` inside the degrees domain.

## §4. Tests and mutations

New file `engine/tests/a_refusal_tells_of_the_second_geo_key.rs`, all through the public `Dataset::open` or `Dataset::open_with_asserted_crs`. Every outcome is a PREDICTION.

| | Test | Asserts | On the base |
|---|---|---|---|
| E1 | `a_null_crs_beside_a_key_that_gives_one_says_so_in_the_refusal` | R3 with K1: `CrsUndeclared`, `detail` whole, message whole as the fence of 2.5 | red |
| E2 | `an_unpinned_version_beside_a_key_that_gives_a_crs_says_so` | R2 with K1: `detail` is today's text, then S-1 S-2 | red |
| E3 | `a_contradicted_default_beside_a_key_that_gives_a_crs_says_so` | R1 with K1: `FormatDefaultContradicted`, `detail` is today's text, then S-1 S-2 | red |
| E4 | `a_crs_given_as_a_text_beside_a_key_that_gives_one_says_so` | R4 with K1, as E1 | red |
| E5 | `nothing_is_added_where_no_other_key_gives_a_crs` | R3 with an equal key; with a key without `crs`; with one that differs in `bbox` only; with a `crs` as a text: `detail` is today's, byte for byte | green |
| E6 | `another_key_that_cannot_be_used_is_told_of` | R3 with K3, and with K4 (no JSON): S-1 S-3, no S-2 | red |
| E7 | `with_three_keys_any_other_key_counts` | none then gives; gives then none; unusable then none; gives then unusable: the additions of 2.1, with 3 as the count | red |
| E8 | `a_key_for_another_geometry_column_is_told_of_without_its_name` | R3 with K2 (`geom_far`): S-1 S-2; neither that column's name nor the CRS identifier in the message | red |
| E9 | `no_file_changes_sides` | R3 with K1 and an assertion opens as caller-asserted; N1 opens as OGC:CRS84; N4 is refused with today's message; a first key that declares a CRS beside one that does not opens | green |

In `kernel/tests/two_geo_keys_skp.rs`:

| | Test | Asserts | On the base |
|---|---|---|---|
| K1 | `the_refusal_that_tells_of_another_key_reaches_the_wire_with_no_new_field` | `SkpHost::open_dataset` on E1's and E3's files: the two codes unchanged; `fields` holds `detail` and nothing else; `message` whole; the second key's CRS identifier nowhere in the serialized error | red |

In `frontends/shell/src/admission/RefusalBlock.test.tsx`:

| | Test | Asserts | On the base |
|---|---|---|---|
| S1 | `the refusal that tells of another geo key is shown whole` | given K1's message and `detail`, the element with `role="alert"` holds both, uncut | green: a guard of the place |

That these codes open the form is held by existing tests in `AdmissionPanel.test.ts` ("engine.crs_undeclared starts the CRS family", and CF1). S1's text is a copy of K1's, and nothing compares the two copies; K1 is the proof of the text.

**Mutations,** each alone, reported with its changed line, then reverted:

| | Mutation | Turns red |
|---|---|---|
| M1 | the addition not applied at the exit of `crs::admit` | E1, E4, E6, E7, E8, K1 |
| M2 | not applied at the return on `undeclared_detail` | E2 |
| M3 | not applied at the exit of `sanity_check` | E3, K1 |
| M4 | the new fact read from the last other key only | E7 |
| M5 | the new fact replaced by "`differs_in` holds `crs`" | E5 |
| M6 | `some_unusable` ignored | E6, E7 |
| M7 | the addition made whenever a record stands | E5 |
| M8 | the CRS identifier put after S-2 | E1, E8, K1 |
| M9 | `RefusalBlock` leaves out the message | S1 |

**Existing tests.** By search, `engine/tests/slice.rs` and `engine/tests/admission_format_semantics.rs` meet these refusals by variant or by a part of the text; `kernel/tests/skp_admission.rs`, `skp_admission_remediation.rs`, `dataset_ref.rs`, `record_step_crs.rs`, the e2e constants and the shell tests use files or texts of one key. Prediction: none is edited. `the_crs_undeclared_message_is_the_human_wording_byte_for_byte` stays unedited and green.

## §5. Predictions, what stays, invalidators

**Predictions:** as §4. The set of files that open is the same.

**Unchanged:** both codes and both `Display` texts; `describe`; the two-keys row; every message for a file with one `geo` key; what the shell does with a refusal; what is drawn and published.

**Limits**
- L1. Where another key gives its `crs` as a text, nothing is said; the engine does not read a text as a CRS. Where the first or only key does so, the refusal still says the file declares none; that is the PLAN node `a-crs-given-as-a-text-is-refused-as-if-the-file-declared-none`, graded S3, and it is not repaired here.
- L2. The refusal does not say which CRS the other key gives, nor whether it is for the same column by name.
- L3. A reopen and a Recover cut a text at 1,024 units. The addition alone does not reach that; a very long version text in R2 could, and then the addition is cut from the message.
- L4. What the two command-line programs print around the error is not settled here.

**Invalidators:** the two-keys piece merges with its compare after one of the three exits, without `write_with_geo_keys`, or without a record that can hold the new fact; or a string is ruled that needs a text of the file. Then the piece stops and the form is amended before code.

**Falsification:** if E9 or the byte test goes red for any reason but the test's own fault, the way itself is wrong and the piece stops.

## §6. Instruments

`cargo test` for the engine (with the `fixture` feature) and the kernel; the shell's vitest; `cargo fmt` and `clippy` as CI runs them; `verify-cites` and `verify-test-claims`. No timing, no e2e series, no launch of the app.

## §7. Declared values and ceilings

- **Files, at most 8:** `engine/src/dataset.rs`, `engine/src/geoparquet.rs`, `engine/src/error.rs` (comments only), `engine/tests/a_refusal_tells_of_the_second_geo_key.rs`, `kernel/tests/two_geo_keys_skp.rs`, `frontends/shell/src/admission/RefusalBlock.test.tsx`, `KNOWN-LIMITATIONS.md`, `engine/README.md`. If `OtherGeoKeys` lives in another engine file, that one takes the place of `engine/src/geoparquet.rs`.
- **Lines, insertions and deletions:** product 45 expected, 80 at most; tests 330 expected, 430 at most; documents 15 at most. At a ceiling the worker stops and reports.
- **Runs:** each new test on the base and on the piece; each mutation once; the engine, kernel and shell suites whole once at the end. A red that §4 does not predict stops the piece. A run is repeated only for a named fault of the instrument.
- **Dependencies:** none.

**Security and exposure posture** (the drafter's reading; the gates decide):
- (a) docs/09: **changes nothing.** No file, network or permission is reached that was not. What crosses is the engine's own words and a count.
- (b) Data plane admission (ADR-019, ADR-020): **changes nothing.** The refusal happens at the open, before any stream or ticket.
- (c) What the page may call: **changes nothing.** No command is added or changed, and `capabilities/` is not touched.

## §8. Block on sight

1. Any change to the two `Display` texts, to the byte test, or to `crs::admit`'s `detail`.
2. A CRS, a column name or a parse fault of another key in any refusal.
3. Another key taken, offered, or put into the form.
4. A new member of the error's `fields`, a new code or a new protocol literal.
5. The fact read from `differs_in`.
6. A file that changes sides.
7. Advice to the user in S-1 to S-3.

## §9. Gates

Form: architect and reviewer. Build: architect and reviewer, each saying of every clause of S-1 to S-4 whether it is true, for each case of 2.1. The form gates wait until the two-keys piece is built; lead-data reads this form again against that code before it goes to them. The strings are ruled by the advisor after the form gates.

**The human:** the refusal's text is theirs of 2026-10-10 and the slot is inside their own fence, so a new sentence in it changes what their sentence shows. The advisor brings them the whole string with the new sentence, once for a second key that gives a CRS and once for one that cannot be used, in one short draft before the piece merges. The form gates and the build do not wait for it. This form approves nothing.

## §10. Order, limits and records

Behind the merge of the two-keys piece; it is not started on a branch without it. It shares `engine/src/dataset.rs`, `engine/README.md` and `KNOWN-LIMITATIONS.md` with other pieces, so main is taken in before the build gates. The tests carry their observed mutations as the tree's other tests do. A closing amendment holds references and hashes only.

## Amendments

(none)
-----

## Open points for the advisor, each with my default

**Ruled by ADV-2026-12-23-19:** 1 is not taken by its default, it needs the human before the merge (section 9). 2, 3, 6, 7 and 8 are taken as they stand below. 4: proposals, fenced after the form gates. 5: L1, and its own PLAN node, graded S3.

1. **Is a sentence inside `({detail})` a change of the human's wording?** Default: no. The slot is in their own fence, and R2 already fills it with another text. If yes, the piece needs the human.
2. **Is `engine.format_default_contradicted` in scope?** Default: yes; same harm, same form, one more call site. Without it: minus E3 and M3, half of K1, and about 5 product lines; the S2 would stay open for R1.
3. **Is the other key's CRS named?** Default: no, for the reasons of 2.4. If yes, it is a text of the file on the wire: it needs a bound, a rule for control characters, and block on sight 3 of the two-keys form changed.
4. **S-1 to S-4.** Default: as drafted. S-3's "may give a CRS" is cautious in K3, where the key does give one; saying more would need the parse fault kept.
5. **A `crs` given as a text, with one key** (finding 5). Default: L1 here, and a node of its own for the custodian to propose.
6. **A field by name for programs** (way B). Default: not now; no client needs it by what I read, and it costs a new literal.
7. **S1, the shell test.** Default: keep it as the guard of the place; it is green on the base. It can be dropped, with M9, without loss of proof for the engine.
8. **A walkthrough row for the human.** Default: none; no new control or place, only a longer text. If wanted, one row with a blank result, and a ninth file.

## What a reading cannot settle

- The final shape and home of `OtherGeoKeys` and of `write_with_geo_keys`: the two-keys piece is not on this commit. The line figures rest on its form.
- H1 and H2, and every state on the base.
- What the two command-line programs print around the error (L4).
- How a given screen reader speaks the backticks and the brackets.
- How often such files occur.

## Files read

- **Orders:** ADV-2026-12-23-03, -08 and -11; the human's messages filed 2026-10-10 (docs lane slot 2) and 2026-12-17 (design direction); the PLAN node.
- **Forms:** the two-keys form whole; names piece 2's form as committed; `docs/PREREGISTRATION-TEMPLATE.md`; `.claude/agents/architect.md`; `reuse.txt`.
- **Constitution and records:** ADR-015 whole; `governance/AUTONOMY.md` §21a to §21d; parts of `protocol/skp/SKP-V0.md` (§4, §5) and of `KNOWN-LIMITATIONS.md`; the owner's index of `engine/README.md`, and that of `kernel/README.md` with some long lines not shown.
- **Code, in the parts that matter:** `engine/src/{error,crs,dataset,geoparquet}.rs`; `kernel/src/skp.rs`, `kernel/src/project/mod.rs`, `kernel/src/main.rs`, `kernel/src/bin/publish-bundle.rs`; `frontends/shell/src/admission/{AdmissionPanel,RefusalBlock,CrsAssertionForm}.tsx` and `admitDataset.ts`; `frontends/shell/src/project/openProject.ts` and `RecoveryOffer.tsx`; `ConsolePanel.tsx`; the existing tests named in §4, by search and in part.
- **Folders searched:** `engine/`, `kernel/`, `frontends/shell/`, `protocol/skp/`, `governance/forms/engine/`, `docs/adr/`, `state/directives/`.

## What I did not read

- The code of the two-keys piece and of names piece 2 (not on this commit).
- ADR-016 and ADR-032; of ADR-034 only Decision 3 and a few lines. ADR-019 and ADR-020, docs/01, 04, 05, 09 and 10 were not opened for this draft: posture (a) and (b) rest on what the change does, not on a fresh reading of those texts.
- §12d of `governance/forms/engine/ADMISSION-PREREGISTRATION.md`, so whose wording the contradicted refusal's text is. The draft does not change that text.
- The texts of the walkthrough rows that name the two codes (11 occurrences, counted only).
- The text of the paper and of the run report behind the two-keys form; I cite them through that form.
- The byte sizes of S-1 to S-4 were not counted.

REPORT PATH: state/drafts/2026-12-23-a-refusal-that-says-no-crs-tells-of-the-second-geo-key-form-lead-data-draft.md

No call was refused. Two reads failed on paths that do not exist, and one search result was too long, so I cut the search and ran it again without opening the saved copy.

---

*Custodian's filing note (2026-12-23): lead-data's draft (30701 bytes, sha256 f95dda7f1ae4b1ee925a7eef918ca25b1353f1d388a50f3f9f6c5c9198abb847), with one correction and one addition by the custodian in section 0, both marked as such, ordered by the advisor by message before the filing. As it arrived it had 28677 bytes, sha256 65e56a4052bf0a5ea1995b25268e72dce2e6c614fe002cec155d361040cdb63d; nothing else was changed. It is a draft and binds nothing. The advisor rules its eight open points once it is on main; the two form gates wait until the two-keys piece is built.*

*Custodian's second note (2026-12-23, ledger 1223q): the draft corrected by ADV-2026-12-23-19 items 4 to 11, in seven places, by the custodian: the authority line, the line on the human under it, the last line of section 0, the first lines of section 2.5, limit L1, section 9 and the line under the open points' heading. The bytes and hashes of the note above are those of the draft before these corrections. The form is read again by lead-data against the two-keys code before its gates.*
