VERDICT: PASS WITH NOTES — the bundle check names its list at 671cc37e0, reviewer: bounds OK; a bundle admitted today refused no; one refused today admitted no; list equals ADR-017 section 4 yes; clauses untrue 0; mutations red as named 3 of 3; own mutations caught 4 of 4; blocking findings 0; posture (a) changes nothing (b) changes nothing (c) changes nothing
Reviewed: cut/the-bundle-check-names-its-list @ 671cc37e0c4628879e165a76bf5ab9e093e0e72a (product and tests d48fc5ea9; base eacdd1c3b)

REPORT PATH: state/consults/gates/2026-12-27-the-bundle-check-names-its-list-build-gate-reviewer.md

Correctness: nothing. Evidence: nothing. Documentation: one item (D1), to be fixed before the merge, no re-gate.

"0 clauses untrue" counts the check's doc and the ADR-023 note. D1 is in the doc of a test, outside both.

## 1. Bounds (my script `bounds.js`)

| | Found | Ceiling |
|---|---|---|
| Files | 4, the four the form names | 4 |
| Product lines, the engine comment counted | 33 | 45 |
| Test lines, added plus removed | 304 | 340 |
| Document lines | 8 | 20 |

- No lockfile, workflow, Cargo.toml, `protocol/`, manifest, viewer or ADR-017 is in the diff.
- ADR-023 is only appended to: the base's bytes are a whole prefix of the head's.
- In the product part of `kernel/src/publish/mod.rs`, everything outside the check and its doc is byte-equal to the base.
- The engine's diff is one comment line, as the form words it.
- Commit 2 changes comment lines and the ADR only.
- Main at 677b4485c has not touched these four files or `Cargo.lock` since the base.

## 2. The two sentences

**No bundle admitted today is refused.** Every attribute type the gate `admit_attribute_type` admits at HEAD:

| The gate admits | Check at base | Check at HEAD |
|---|---|---|
| Utf8, Boolean, Int8 to Int64, UInt8 to UInt64, Float64 (11) | passes | passes, named |
| Float32 | refuses | refuses, arm byte-equal |
| Date32 | refuses | refuses, arm byte-equal |
| Dictionary over one of the 12 types of `is_admitted_scalar` | refuses | refuses, arm byte-equal |

The check changed its answer only for the 25 variants of the form's last row. The gate refuses each of them first, in every unit and zone.

**None refused today is admitted.** The only passing arm at HEAD holds 13 names, and all 13 passed at the base. The gate's code is unchanged. `LargeUtf8` and `Utf8View` are still refused by the gate.

**Every path that publishes meets the gate, then the check:**
- The check has one product call, in `preflight_pinless_parts`, straight after `resolve_projection`. It uses the source types that admission carried.
- `preflight_pinless_parts` is called by `preflight_pinless` (the app's summary) and by `preflight`.
- `preflight` is called by the app's export, by `boundary::execute` (app and `publish-bundle`), and by `publish_unguarded` (tests).
- `PublishPreflight` is built only in `preflight`. `publish_prepared` takes nothing else, and it is the only way to `write_partition`.
- `AdmittedProjection` is built only in `admit_projection`.
- `stream_for_publish` is public, but its one product caller is the publish run. All its other callers are engine tests, and it writes no bundle.

## 3. The list

- The first arm holds the 13 names of ADR-017 section 4, in the same order. My script compared them name by name.
- The `Date32` arm is kept. The three old refusal arms are byte-equal to the base.
- The last arm calls `not_publishable(column, ty)`. This is the function the gate's own last arm and its conversion for publish use, so the bytes are the same. There is no new string and one `Ok(())`.

## 4. The tests

- **N1 holds C1.** Its 13 names are written out. The text's fixed words are written out and not built from `not_publishable`; only the type's name is formatted. The refused samples are 39, which is 55 less the 13 carried and the 3 with other texts, and the test asserts that number.
- **N2 holds C4 within the limits C4 states.** It asks the gate itself, and both lists (11 and 3) are written out. The message prints the type with its unit and zone.
- **N3 holds its part of C2.** It opens a real file, asserts the eleven types from the opened schema, and goes through `preflight_pinless`. This is the end-to-end test from the real shape. The new last arm cannot be reached from a file, because the gate speaks first; the form says so.
- **The set of 55 is whole.** `Cargo.lock` holds one arrow-schema, 58.4.0. The helper's match has no last arm and compiles, so no variant is missing. All numbers 0 to 40 are asserted seen. I checked by eye that the units are whole: four time units with and without a zone, four durations, three intervals, and the two valid units each of Time32 and Time64. The compiler does not force the units.
- **T6:** one dated comment line added and nothing else. **T7:** one dated comment line added; its loose words and second half are gone, as the form orders; its first half is unchanged. No other existing assertion changed.

## 5. The clauses

By script, the doc equals the form's words and the note equals the ruling's words with the date filled in. The date is the commit's own.

**The doc of the check**

| Clause (paraphrased) | True | Ground |
|---|---|---|
| admits exactly the types of the closed list | yes | first arm; N1 |
| they are named in the first arm | yes | first arm |
| refuses every other type | yes | the four other arms; N1, N2 |
| a dictionary and `Float32` with the texts above | yes | their arms; the doc's earlier sentence |
| a date and any unnamed type with `not_publishable`'s text | yes | `Date32` arm, last arm |
| admission stays the one function | yes | only `admit_projection` builds the projection |
| `preflight_pinless_parts` calls this after `resolve_projection` | yes | read; my O4 turns red |
| published only when both admit it | yes | answer 2 |
| the two large text types are on the list | yes | ADR-017 section 4 |
| `resolve_projection` refuses them today | yes | the gate's last arm |
| an unnamed type stays refused here, also when displayed | yes | M4a: the check still refuses `Date64` |
| one more takes a new bundle version first (ADR-017, section 3) | yes | below |
| then this arm and the written lists of the module's tests | yes | N1 and N2 would be red otherwise |

**The worker's point: the doc is true as it stands.** Section 3 says that additive evolution goes by raising the version. Adding a name to section 4's closed list is such an addition, so section 3 carries the rule by itself. Corrigendum 3 only ends the exceptions: it says that no further change of key, type or nested member is available at version 1, and that section 3 then governs without exception. Adding it to the doc would be optional. I do not ask for it.

**The note in ADR-023**

| Clause (paraphrased) | True | Ground |
|---|---|---|
| heading and authority line | yes | the three rulings exist; the status is Proposed |
| no line above is edited | yes | byte prefix |
| the implementation path | yes | the form stands there on main |
| 1: names the closed list's types, refuses every other | yes | as above |
| 1: the last clause of item 2 of the Note 2026-12-25 no longer holds | yes | last arm |
| 1: the words before it stand, both places by name | yes | the filter and the check each decide; N2 forces the decision |
| 2: an unnamed attribute type stays out of version 1, also when displayed | yes | the check runs on every attribute column |
| 2: carrying it takes a new version (section 3, Corrigendum 3) | yes | both read |
| 2: the two large text types are listed, not displayed, in no bundle today | yes | the gate; Note 2026-11-23 |
| 3: no publishable type changes | yes | answer 2 |
| 3: no text a user can meet changes | yes | the gate speaks first; the arms are byte-equal |
| 3: ADR-017 is not edited | yes | not in the diff |

The engine's comment line is true too: three calling functions, and for the kernel the date arm and the last arm.

## 6. Runs

**Mine**, in one shared hold by one script (`r/series.sh`, `r/mutate.js`, logs beside them). The floor held before and after. Exit 0.

HEAD: module tests 13 passed; `skp_projection` 19 passed.

After each mutation the file was checked out again (exit 0) and porcelain was empty. HEAD was unchanged at the end.

| | Changed line | Red tests and message |
|---|---|---|
| M1 | last arm to `_ => Ok(())` | N1: "the types the bundle check lets through" |
| M3 | `\| D::Boolean` removed from the first arm | N1, same message; N2: "admitted for display and carried"; N3: refused at column `flag` |
| M4a | `\| D::Date64` added to the gate's first arm | N2: "Date64 is admitted for display and is in neither list of this test" |
| O1 (mine) | `\| D::Timestamp(…Microsecond, None)` added to the named arm: one unit only | N1; its left list ends with that timestamp |
| O2 (mine) | new arm `D::Dictionary(_, value) if **value == D::Utf8 => Ok(())` after the named arm | N1, N2 and the dictionary text test ("got Ok(())") |
| O3 (mine) | the loop that calls the check removed | T6 and the live `Float32` test: preflight goes on to the style error |
| O4 (mine) | the loop moved before `resolve_projection`, types from `file_schema()` | the order test: left "f32", where "nope" is expected |

O5, a confirmation and not counted: the `Date32` arm removed. All 13 and all 19 stay green. The dated lines at T6 and T7, which say this by reading, are now also run.

**Reused from the worker's logs.** The suites ran before commit 1, on files whose sha256 equal d48fc5ea9's (I recomputed the three).

| Run | Does the log bear out the report |
|---|---|
| kernel: 81 targets, 648 passed, 0 failed, 57 ignored | yes |
| engine: 72 targets, 644 passed, 0 failed, 22 ignored | yes |
| renderer: 4 targets, 34 passed, 0 failed | yes |
| fmt, exit 0 | yes |
| clippy at head and base: the same located lines; the kept `Date32` arm not refused | yes |
| R0: N1 red on the base; its list shows the 25 types let through | yes |
| M2, M4b, M5 | yes: red tests and messages as reported; engine suite green under M4a, one engine test red under M4b |
| verify-mutation, cites, test-claims, quotes: exit 0 | yes |

## 7. Section 8 and the stops

| Sight | |
|---|---|
| a wrong or missing name in the arm | clear |
| a last arm that returns `Ok` | clear |
| the check asked too early or skipped | clear |
| a changed byte in a refusal, or a new string | clear |
| an edit of ADR-017, `bundle_version`, manifest, viewer, `protocol/`, other engine code, or a line above the note | clear |
| a list in N1 or N2 built from the function under test | clear |
| a prediction written as an observation | clear: the OBSERVED lines match the logs |

No stop of section 6 was met. No byte of an export changes. No golden was edited, and no publish assertion outside T7. There is no fifth file and no hard stop. No ruled clause is untrue. Clippy did not refuse the arm.

## 8. What the user sees and what an export sends

**Neither can change.** The gate refuses the 25 types first, with the same error and bytes as before. The check returns only yes or a refusal. Partitions, manifest, sidecar and viewer are built elsewhere, from the admitted projection.

## 9. Posture

- (a) docs/09: changes nothing. Publish stays its own capability and its class-3 approval is untouched. The only addition is a refusal behind the gate.
- (b) ADR-019 and ADR-020: changes nothing. No ticket, origin, token or socket is touched.
- (c) What the page may call: changes nothing. No command and no `capabilities/` file is touched.

## Findings

**Blocking:** none.

**D1, Documentation, must be fixed before the merge.** The doc of N1 in `kernel/src/publish/mod.rs` says that the check has never carried the 25 types. Until this piece the check let all 25 through, and that is the fault being closed; R0's log shows it. These are the worker's own words, not the human's or the advisor's. Comment only, so the worker applies them with no re-gate.

OLD
```
    /// The 25 types that neither the check nor the projection gate has ever carried are refused with
    /// the whole text, written out here and not built from `not_publishable`.
```
NEW
```
    /// The 25 types that are not on that list and that the projection gate refuses today are refused
    /// with the whole text, written out here and not built from `not_publishable`.
```
Clause check: "not on that list" is ADR-017 section 4 against the test's `matches!`. "The gate refuses today" is the last arm of `admit_attribute_type`. "The whole text, written out" is the test's `format!`.

**Suggestions, nothing asked**
- The helper's doc lists what has one sample each: precision, width, a nested child. A dictionary's value type also has one sample. No leak follows, because the check refuses every dictionary.
- Two older recorded mutations, at the dictionary test and at the live `Float32` test, still speak of a fall through to `_ => Ok(())`. The form leaves them as dated observations. I agree.

**Not checked:** the text and CI of pull request 508, since no network call was allowed.

## Files read

- In D:/wt/dates2-build-1224: the whole diff; `kernel/src/publish/mod.rs` (the check, preflight, the publish run, its tests); `kernel/src/permission/boundary.rs` in part; `kernel/tests/skp_projection.rs` in part; `engine/src/attributes.rs`; `engine/src/stream.rs` in part; ADR-017 sections 3 and 4 and Corrigendum 3; ADR-023 from its Note 2026-11-23 to the end; SKP-V0 section 9.5 in part; `engine/README.md` in part.
- In D:/wt/read-main-677b4485: the form with Amendment 1, whole; ADV-2026-12-25-20 and -22; both form gates, their first 150 lines each, with the verdicts and clause tables but not every pair.
- The worker's report, scripts and logs.
- My scripts and logs: D:/wt-data/bundlecheck-bgate-1227/r

No call was refused.

---

**Filed by the custodian as the reviewer gave it, unchanged.**
