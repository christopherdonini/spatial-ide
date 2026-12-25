THE BUNDLE CHECK NAMES ITS LIST: both form gates joined

REPORT PATH: state/consults/gates/2026-12-25-the-bundle-check-names-its-list-both-form-gates-joined-for-the-advisor.md

Both gates end PASS WITH NOTES on the draft as corrected after ADV-2026-12-25-20, with one blocking matter, the same in both, closed by their own pairs. Neither asks for another design. By both, in so many words: no bundle admitted today is refused after; none refused today is admitted after; nothing an export sends can change; posture (a), (b) and (c) change nothing. By neither is anything the human's.

The reports: state/consults/gates/2026-12-25-the-bundle-check-names-its-list-form-gate-architect.md and state/consults/gates/2026-12-25-the-bundle-check-names-its-list-form-gate-reviewer.md. The form with the pairs of both taken in: state/drafts/2026-12-25-the-bundle-check-names-its-list-form-joined-after-both-form-gates.md (19724 bytes, sha256 a458f58a5cb6603b53d2943044e282773eb520e8170b1e739816768dee748977). It is a draft; nothing of it is committed as a form.

## 1. How the pairs were joined

The architect gives 16 pairs, the reviewer 15. All 31 were checked by a script: each old text stands once in the draft. Where both name one place, one text was made:
- **C4:** the reviewer's words; the architect gave no pair for that line.
- **The helper of the tests:** the architect's, 55 samples over the 41 kinds, with every unit, and with and without a zone where a kind has one. From the reviewer: the one dictionary sample is over a kind the gate admits, because N2 needs it.
- **N1, N2, M4 (in two runs), the table of ways, the comments:** the architect's. The reviewer's say the same in other words.
- **N3:** the architect's eleven columns, one of each kind a bundle carries. From the reviewer: the test has a valid style of its own, because the test file holds none.
- **The run of the suites:** joined; both say that no workflow runs clippy, so the form no longer says CI uses it.
- **The size of the tests:** the two gates differ. The architect estimates that the new samples fit under the ceiling of 180 lines. The reviewer wrote the pieces out by hand and counts about 280, added plus removed, against a stop of 220. The joined form takes the reviewer's 280, 340 and 400, because a count stands behind them.

## 2. For your ruling: the note at the end of ADR-023

One clause of the draft's note is untrue by each gate, and not the same one. The architect: "unless that list changes" is untrue, because version 1 gains no type; ADR-017 says: "No further schema change — key, type, or nested member — is available at `bundle_version` 1." The reviewer: "a type that the list does not name" is too wide, because the geometry column of every bundle is of a nested kind that is not on the list and is never asked of the check. The text below takes both. It is the architect's, with the reviewer's subject in item 2; two phrases are mine, to follow the file: the last sentence of item 1 repeats the note's own words, and item 2 says "such a type".

```
## Note ____ (Proposed; its words ruled by the advisor under the delegation of 2026-11-13) — the bundle check names its list

*Appended while this ADR is Proposed. Authority: the advisor's rulings ADV-2026-12-25-13, item 6, ADV-2026-12-25-20 and ____, under the human's delegation of 2026-11-13, not the human's words. No line above is edited. Implementation: `governance/forms/kernel/THE-BUNDLE-CHECK-NAMES-ITS-LIST-PREREGISTRATION.md`.*

1. The bundle check (`admit_bundle_format`) names the types of the closed list in section 4 of ADR-017 and refuses every other type. The last clause of item 2 of the Note 2026-12-25, that the bundle check lets through a type it does not name, no longer holds. The words before that clause stand: a later admission has to be considered in both places by name.
2. An attribute column of a type that the list does not name stays out of a version-1 bundle, also when that type is admitted for display. To carry such a type takes a new bundle version (ADR-017, section 3 and Corrigendum 3). `LargeUtf8` and `Utf8View` are on the list and are not admitted for display (Note 2026-11-23), so no bundle carries them today.
3. No type that a user can publish changes, and no text that a user can meet. ADR-017 is not edited.
```

The clause that item 1 ends, as it stands: "A later admission has to be considered in both places by name: the bundle check lets through a type it does not name."

**Advice:** this text.

## 3. For your ruling: the doc of the check

From "Admits (returns `Ok`) for every other type" to the end of that doc. The architect's words, which avoid both the untrue clause ("until the format's own list changes") and the word the reviewer calls untrue ("above", of a function that stands in another crate):

```
Admits exactly the types of ADR-017 section 4's closed list, named in the first arm, and refuses every other type: a dictionary and `Float32` with the texts above, a date and any type it does not name with the text of `not_publishable`. Admission stays the one function: `preflight_pinless_parts` calls this after `resolve_projection`, so a column is published only when both admit it. `LargeUtf8` and `Utf8View` are on the list, and `resolve_projection` refuses them today. A type the list does not name stays refused here, also when it is admitted for display. To carry one more takes a new bundle version first (ADR-017, section 3), then this arm and the written lists in this module's tests.
```

**Advice:** this text. "To carry one more" speaks of a type the list does not name, as the sentence before it does.

## 4. For your ruling: a fourth file, one comment in the engine

ADV-2026-12-25-20 item 2 keeps the arm for dates for the drafter's reason, that the engine's docs stay true with it. By both gates one of them does not: the doc of `not_publishable` lists its callers and names for the kernel only the arm for dates, and the new last arm calls it too. Both advise one comment line in `engine/src/attributes.rs`:

```
`kernel/src/publish`'s `admit_bundle_format`'s arms for dates and for every type it does not name.
```

**Advice:** yes. The joined form allows that one line and no other change under `engine/`; its files become 4, ceiling 4, stop 5. The other way is to leave the list one short and say so.

## 5. For your ruling: beside this piece, step 2 of dates

**5a. Three docs of `engine/src/attributes.rs` that step 2 makes untrue.** The reviewer finds that the form of step 2 does not name them: the module's doc; the doc of `admit_attribute_type`, which says of the filter and of the bundle check that they "each keep dates out by name, so a later admission has to be considered in both places."; and the list of callers in the doc of `not_publishable`, which names the filter's arm for dates. Section 2.7 of that form speaks of the last one, as a caller that goes, and asks the worker only to name the callers in the report. **Advice:** the amendment that step 2 needs before its first code names the three docs as part of its scope, comment lines only, their words fenced with the others after its build gates. This piece then puts its one line on what step 2 leaves.

**5b. When does the node of dates close?** Step 2's node depends on the node `dates-times-and-timestamps-are-neither-shown-nor-filtered`, whose gate line is the form of step 1 and whose title also names times of day and timestamps. ADV-2026-12-25-20 item 5 gives the new node what is left "once step 2 of dates has merged". If the old node stays open until then, step 2 waits in the plan on a node that waits on step 2. **Advice:** when pull request 491 has merged and main's checks are green, the old node is done with that pull request as its evidence, and the new node takes over times of day and timestamps on that day. No order of work changes.

## 6. What follows your word

The form is committed with the texts of 2 and 3 in it and its node's gate line. Nothing is built before step 2 of dates is on main.

---

**The custodian's paper, made by a script from the two gate reports and the code they read. It holds no ruling.**
