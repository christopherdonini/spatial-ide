VERDICT: PASS WITH NOTES — the bundle check names its list at 671cc37e0, architect: beyond the approved piece nothing; no bundle admitted today is refused true, none refused today is admitted true; what an export sends unchanged; paths that miss a check 0; clauses of the note untrue 0 of 15, of the doc 0 of 12; other sentences made untrue 0; claims that may be said 5 of 5; stops met none; blocking findings 0; posture (a) changes nothing (b) changes nothing (c) changes nothing
Reviewed: cut/the-bundle-check-names-its-list @ 671cc37e0c4628879e165a76bf5ab9e093e0e72a (base eacdd1c3b)

I read; I ran nothing. Every test result below is the worker's and is a lead until the reviewer repeats it. "By reading" means just that.

## 1. Beyond the approved piece: nothing

- `admit_bundle_format` (kernel/src/publish/mod.rs): one arm added first, naming 13 types and returning `Ok`. The last arm changes from `Ok(())` to `Err` with `not_publishable(column, ty)`. The dictionary, `Float32` and `Date32` arms are unchanged. This is section 2 of the form exactly.
- The doc of that function: the ruled words, nothing else.
- engine/src/attributes.rs: one line of the doc of `not_publishable`, a comment alone. No engine code changes.
- No new string, field, command, permission, dependency, `pub` item or wire form. No byte of an existing refusal text changes.
- The rest is tests and the note at the end of ADR-023.

## 2. The two sentences

**(a) No bundle admitted today is refused: true at the head.**
**(b) None refused today is admitted: true at the head.**

The gate is `resolve_projection`, ending in `admit_attribute_type`. It has no code change. The check is `admit_bundle_format`. In `preflight_pinless_parts` the check runs over the fields that the gate returned, so it sees only what the gate admitted.

| Row of the form's table | Gate, before and after | Check before | Check after | End to end |
|---|---|---|---|---|
| Utf8, Boolean, 8 integers, Float64 (11) | admits | Ok | Ok, named | admitted, both |
| LargeUtf8, Utf8View (2) | refuses, last arm | Ok | Ok, named | refused, both |
| Float32 | admits | refuses | refuses, same arm | refused, both |
| Date32 | admits | refuses | refuses, same arm | refused, both |
| Dictionary over a type of row 1 or Float32 | admits (`is_admitted_scalar`) | refuses | refuses, same arm | refused, both |
| Dictionary over a date or any other | refuses | refuses | refuses | refused, both |
| The other 25 | refuses, last arm | Ok | refuses | refused, both |

- Only the last row changes in the check, from yes to no, so (b) holds.
- The gate already refuses every type of that row before the check is asked, so (a) holds.
- I counted 41 variants in arrow-schema 58.4.0, and the table covers all of them.
- A user meets the same bytes as before, because the gate speaks first.

## 3. Can anything that an export sends change?

**No. Nothing that an export sends can change.** The check returns a yes or a refusal and builds no part of a bundle. The partitions, the manifest, the sidecar and the viewer are made from the gate's own `AdmittedProjection`, which this piece does not touch. The set of requests that pass is the same (answer 2). Nothing here goes to the human on this ground.

## 4. Every way to publish

| Caller | Road | Gate, then check |
|---|---|---|
| Shell, summary: `compose_summary` | `publish::preflight_pinless` → `preflight_pinless_parts` | yes |
| Shell, export: `export_with_progress` | `publish::preflight`, then `boundary::execute`, which runs `preflight` again | yes, twice |
| Command line: kernel/src/bin/publish-bundle.rs | `boundary::execute` | yes |
| Approval path: `boundary::execute` | `preflight` first; approval and `publish_prepared` later, on the preflight's own result | yes |
| `publish_unguarded` (tests; the shell's sole_caller_scan.rs asserts the shell never names it) | `preflight` → `publish_prepared` | yes |

- `PublishPreflight` is built in one place, `preflight`. Its projection is private and `publish_prepared` needs one, so no road can skip either check.
- `stream_for_publish` has one product caller, the publish run itself.
- A search for `PublishRequest`, `publish_unguarded`, `stream_for_publish` and `publish_prepared` under examples, benches, bin and project folders finds only publish-bundle.rs. There is no replay path.
- Paths that ask the gate and not the check: 0. Check before gate: 0. Neither: 0.

## 5. The list

The 13 names equal ADR-017 section 4 as it stands. I read the whole ADR; no amendment, corrigendum or note changes that list.

Other places that must agree:
- `attr_row_bytes` (engine/src/stream.rs) has a size for all 13, and for `Float32` and `Date32` for the live path. It decides no admission.
- The bundle viewer reads `arrow_type` as a string (manifest.ts) and holds no list of types.
- The manifest writes the type's own name and holds no list.
- `check_match_key_type` territory (renderer/src/compiled.rs and style-ts/src/style.ts) names the three text types for a style's match key. It is a narrower question and agrees.
- The bracket list in the text of `not_publishable` does not name the two large text types. That is true of what publish accepts today.

## 6. The clause table

**The note at ADR-023 (15 clauses)**

| Clause (paraphrase) | At the head | By |
|---|---|---|
| Appended while the ADR is Proposed | true | Status line |
| Authority: the three rulings, not the human's words | true | -13 item 6, -20, -22 |
| No line above is edited | true | diff: 8 added, 0 removed |
| Implementation path | true | the form exists there |
| 1. The check names the closed list's types | true | first arm |
| 1. and refuses every other | true | four other arms, all `Err` |
| 1. The last clause of item 2 of 2026-12-25 no longer holds | true | last arm |
| 1. The words before it stand: both places by name | true as the colon limits it; see D2 | `filterable_column_type` follows the gate, so a new type enters the filter unless it is considered |
| 2. An unnamed type stays out, also when admitted for display | true | last arm; `Date32`, `Float32` today |
| 2. To carry it takes a new bundle version | true | ADR-017 section 3, Corrigendum 3 |
| 2. The two large text types are on the list, not admitted for display | true | first arm; `admit_attribute_type` |
| 2. so no bundle carries them today | true | gate refuses first |
| 3. No type a user can publish changes | true | answer 2 |
| 3. No text a user can meet changes | true | gate speaks first, same bytes |
| 3. ADR-017 is not edited | true | not in the range |

**The doc of `admit_bundle_format` (12 clauses)**

| Clause (paraphrase) | At the head | By |
|---|---|---|
| Admits exactly the closed list, named in the first arm | true | first arm |
| Refuses every other type | true | other arms |
| Dictionary and `Float32` with the texts above | true | their arms |
| A date and any unnamed type with `not_publishable`'s text | true | last two arms |
| Admission stays the one function | true | `admit_attribute_type` unchanged |
| Called after `resolve_projection` | true | `preflight_pinless_parts` |
| A column is published only when both admit it | true of the columns it is asked about; see D4 | the loop over the projection |
| The two large text types are on the list | true | first arm |
| `resolve_projection` refuses them today | true | gate's last arm |
| An unnamed type stays refused, also when admitted for display | true | last arm |
| One more takes a new bundle version first | true | ADR-017 section 3 |
| then this arm and the written lists in the tests | true | N1, N2 |

**Equal to the fenced words?** Both equal, by reading, line breaks aside. The one blank of the note is filled with 2026-12-27. The engine's comment line is equal too.

**The worker's point on the citation.** The doc's citation is right, and it is enough. Section 3 of ADR-017 holds the rule for growth by a new version. Corrigendum 3 names a type because it closes an exception to that rule, and it then sends the reader back to section 3 "without exception". The note cites both, which is also right. No change is needed.

## 7. Words elsewhere

Searches in docs, engine, kernel, protocol, renderer and frontends: `admit_bundle_format`, "bundle check", "bundle-format check", "bundle format check"; "let(s) through", "admits nothing else", "does not name"; and in the READMEs, KNOWN-LIMITATIONS and docs: "closed list", "published attribute", bundle beside column or attribute type.

- ADR-023, Note 2026-12-25 item 2: its last clause becomes untrue, and the new note says so. No other sentence is made untrue.
- ADR-023, Note 2026-11-23 item 4 (the bundle-format check untouched): a dated statement about that piece; stands.
- SKP-V0 section 9.5 names the `Date32` arm, which stays: true.
- KNOWN-LIMITATIONS items 59 and 112: they speak of what the app exports, not of the check: true.
- engine/README.md (only publish preflight refuses `Float32`, dictionaries and dates, of a projection's columns): true.
- engine/src/attributes.rs: the doc of `admit_attribute_type`, the new line of `not_publishable` and the comment at the shared texts: true.
- `AttributeMode::FilterWitness` says it has no caller in the shipped build: still true with N3.
- No form for times of day or timestamps exists: a file search by name and a search of governance for the two likely slugs found none.
- Older than this piece: see D5.

## 8. The proof

| Claim | Carried by | May be said |
|---|---|---|
| C1 | N1 | yes |
| C2 | the table, N1, N3; the gate's code is unchanged | yes |
| C3 | the call order; T6, T7, the order test and the unedited text tests | yes |
| C4 | N2 with M4 (a) and (b) | yes, with the limits it states |
| C5 | answer 3; the golden partition test is unedited | yes |

- The helper reaches every variant: 41 numbers in a match with no last arm, 55 samples, and an assertion that 0 to 40 are all seen.
- N2 fails for an author who admits a type and forgets the bundle, naming the type with its unit and zone.
- No list in N1, N2 or N3 is built from the function under test. N1's 13 names, the 25 variants and the refusal text are written out; N2's two lists are too.
- The worker reports N1 red and N2 and N3 green on the base, and all six mutation runs red as predicted. By reading, each prediction follows from the code.

What a later author can still get past the tests:
- one precision, width, nested child or named zone: C4 and the helper's comment say so;
- a dictionary over one more value type, since there is one dictionary sample: only loosely covered by C4's "one nested type";
- a new library variant given a number but no sample: the build stops, but the assertion on 0 to 40 would still pass. The helper's comment tells the author to add the sample;
- a type put into N2's refused list without real thought.

In every one of these the check still refuses the type. The fault this piece closes, an export without a decision, does not come back.

## 9. docs/01 and the ADRs

- Principle 8 of docs/01 (no black boxes) is served: a type is refused by name and nothing is converted. No principle asks for more here.
- ADR-006: publish stays class 3 and approval is untouched. No performance claim is made, so docs/08 asks nothing.
- The cross-module seam (kernel calls the engine's `not_publishable`) uses the function as it is, and it already had this caller. N3 goes from a real file to preflight.
- A dated note at the end of ADR-023 is the right place: the clause that became untrue stands there, and the ADR is Proposed.
- ADR-017 needs no line. It already holds the closed list and the version rule; the code now follows it. It is Accepted and is not edited.

## 10. Sections 5, 7 and 8 of the form

**Stops of the form:** an export's bytes change: not met. A golden or other publish assertion edited: not met. A second product file beyond the one comment line, or a fifth file: not met. A hard stop of section 7: not met. A ruled clause untrue: not met, with D2 told to the advisor. Clippy refuses the `Date32` arm: not met, by the worker's run.

**Invalidators:** none met.

| | Count | Ceiling | Hard stop |
|---|---|---|---|
| Files | 4 | 4 | 5 |
| Product lines | 33 | 45 | 60 |
| Test lines | 304 | 340 | 400 |
| Document lines | 8 | 20 | 30 |

**Blocks on sight:** wrong or missing name in the arm: no. A last arm returning `Ok`: no. Check before the gate or skipped: no. A changed byte or a new string: no. An edit of a closed place: no. A list built from the function under test: no. A prediction written as an observation: no; the two dated lines at T6 and T7 say they are by reading and not run.

## 11. The human's three rules of 2026-12-17

- An operation says which records it will use, beside its button: not touched. The export dialog and its summary are the same.
- Scrolling does not change a closed control: not touched. No control is in the range.
- Opening a tool does not move the map: not touched. No tool or map code is in the range.

## 12. Posture

Posture (a): changes nothing. docs/09's local-first rule, its grants, and publish as its own approved capability stay as they are. One refusal is added behind a gate that already refuses the same types.
Posture (b): changes nothing. No origin, token, socket or ticket of the data plane is touched (ADR-019, ADR-020).
Posture (c): changes nothing. The page's calls, its commands and the capabilities folder are not in the range.

## Findings

None blocks. None is the human's wording.

**D1. Documentation, must be fixed before the merge.** kernel/src/publish/mod.rs, the doc of `the_bundle_check_admits_adr_017_section_4s_closed_list_and_no_other_type`. The worker's words, copied:

```
    /// The 25 types that neither the check nor the projection gate has ever carried are refused with
    /// the whole text, written out here and not built from `not_publishable`.
```

This is untrue of the check: until this piece it let all 25 through, which is why the test is red on the base. Replacement:

```
    /// The 25 types that the check does not name and the projection gate refuses, in 39 samples, are
    /// refused with the whole text, written out here and not built from `not_publishable`.
```

Clause check: not named by the check (none of its first four arms); refused by the gate (last arm of `admit_attribute_type`); 39 samples (the test asserts it); whole text written out (the `format!` in the test). All true. The worker applies it with no new gate.

**D2. Documentation, to the advisor before the merge request.** ADR-023, the new note, item 1, last sentence. It is true as its colon limits it. A reader can also take "the words before that clause" as all of item 2 of 2026-12-25, which begins by keeping dates out of the filter. ADR-021's Note 2026-12-26, item 2, already ended that part, so nothing on main is left wrong. These are the advisor's fenced words, so I offer and do not order. Replacement for that sentence:

> The sentence that this clause ends stands without it: a later admission has to be considered in both places by name. The part of item 2 that keeps a date out of the filter is read with ADR-021's Note 2026-12-26.

Clause check: both places (`filterable_column_type` follows the gate; the check refuses until a type is named): true. The filter part (ADR-021's note, item 2): true.

**D3. Documentation, must be fixed before the merge.** The form's `Base:` line is still blank at the head, although it says it is filled in before the first code commit. Section 10 is append only, so one amendment there closes it:

> Amendment 1, 2026-12-27. The base is eacdd1c3b0bd77cdd2fea063bf29c127fb999e51, main with step 2 of dates merged. The line was not filled in before the first code commit.

The form is counted apart from the ceilings. The code's base is the right one: step 2 of dates is on it.

**D4. Documentation, optional, to the advisor.** The doc of `admit_bundle_format` says "a column is published only when both admit it". The identity and geometry columns are in every bundle and are never asked of this function. In its place the sentence reads right, and the note says "attribute column". If the advisor wants it exact: "so an attribute column is published only when both admit it". The words were mine at the form gate.

**D5. Documentation, older than this piece, no fix ordered here.** The doc and one comment of `admit_bundle_format_refuses_a_dictionary_column_with_todays_admit_attribute_type_text` say that the live gate would itself refuse the value type `Date32`. Since step 1 of dates the gate admits `Date32` and refuses the dictionary over it. The form keeps that test unedited, so it is for a later words piece.

## For the advisor, in one place

1. D2: keep the sentence of the note, or take the replacement.
2. D4: keep the doc's clause, or take the two added words.
3. D5: whether a later words piece takes it.
4. The citation of ADR-017 section 3 alone in the doc is right and enough.

## Read

- In full: the diff, numstat, log and worker's report; the form; ADR-017, ADR-023, docs/01, docs/09; the rulings -13 (item 6), -20 and -22 and both form gates.
- In part: `admit_bundle_format`, its callers, the publish run and the tests in kernel/src/publish/mod.rs; `execute` in boundary.rs; the shell's publish.rs; the gate and `not_publishable` in attributes.rs; `attr_row_bytes`; `filterable_column_type`; `FilterWitness`; the changed tests in skp_projection.rs; the last two notes of ADR-021; SKP-V0 section 9.5; KNOWN-LIMITATIONS 59 and 112; the attributes part of engine/README.md; the node in PLAN.yaml; the `DataType` enum of arrow-schema 58.4.0.
- By search only: the bundle viewer's manifest.ts, kernel/src/bundle/mod.rs, publish-bundle.rs.
- Not read: the worker's run logs, the renderer's tests, ADR-019 and ADR-020 beyond their status lines.

REPORT PATH: state/consults/gates/2026-12-27-the-bundle-check-names-its-list-build-gate-architect.md

No call was refused.

---

**Filed by the custodian as the architect gave it, unchanged. Its finding D3 is answered by Amendment 1 of the form on main, which named the base before any code; the branch was cut before that amendment.**
