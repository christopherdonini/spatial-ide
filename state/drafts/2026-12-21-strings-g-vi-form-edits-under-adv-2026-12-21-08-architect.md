G-VI FORM EDITS FOR ADV-2026-12-21-08: edits 17; form first line "# G-VI: the human's wordings from block (vi) — the mixed-kinds refusal (engine, on the wire), the batch encoding message and the picking-limit message (shell). Full-form preregistration"; form last line "(Opens empty.)"

These 17 edits turn section 3 into the form to commit. The form's text is the content between the line ````markdown and the closing ```` in section 3 of the filed draft. Its first line is `# G-VI: the human's wordings from block (vi) — the mixed-kinds refusal (engine, on the wire), the batch encoding message and the picking-limit message (shell). Full-form preregistration`. Its last line is `(Opens empty.)`, under `## §11 Amendments`.

**Before you apply them, two things:**
- **The ruling must be on main first.** EDIT 1 makes ADV-2026-12-21-08 the form's Authority, so the ruling has to be filed on main before the form's commit. Nothing tracked may cite an untracked file as Authority.
- **EDIT 4 fixes a fault of mine.** Section 3's Append-only line names §10, but the amendments section is §11.

**What else the edits change:**
- **The places list.** The form now names each of the 17 places itself (EDIT 7), as ADV-2026-12-06-40 item 3 requires. It used to point at the report.
- **The extra test case.** I added `["LineString","Polygon"]` to test 3 (EDIT 12), so the ruled order rule is tested for lines as well as points.

I read no file for this task: every OLD is copied from my own hand-back. If any OLD does not match the filed copy once, the script stops.

EDIT 1
```
- ADR-034 Decision 7 (`docs/adr/ADR-034-geometry-type-admission-and-geoarrow-encoding-selection.md`).
```
```
- ADR-034 Decision 7 (`docs/adr/ADR-034-geometry-type-admission-and-geoarrow-encoding-selection.md`).
- ADV-2026-12-21-08: the twelve points taken as entered, the order rule, point 10's two texts as its fences A and B, and the build's first step: `state/directives/2026-12-21-advisor-ruling-adv-2026-12-21-08-g-vi-the-twelve-points-taken-the-order-rule-stands-point-10-in-fences-a-and-b.md`. The advisor's ruling under the delegation, not the human's words. It is always cited by its id, never as "the ruling".
```

EDIT 2
```
**Drafted by:** the architect agent (Opus 5.5), from its draft `state/drafts/2026-12-18-strings-g-vi-the-humans-wordings-from-block-vi-form-architect-draft.md`, with the ruling entered.
```
```
**Drafted by:** the architect agent (Opus 5.5), from its drafts `state/drafts/2026-12-18-strings-g-vi-the-humans-wordings-from-block-vi-form-architect-draft.md` and `state/drafts/2026-12-21-strings-g-vi-the-humans-wordings-from-block-vi-form-with-the-twelve-points-architect.md`, with ADV-2026-12-18-52 and ADV-2026-12-21-08 entered.
```

EDIT 3
```
**Order:** (1) this form is committed; (2) the custodian's span check runs at its commit; (3) the reviewer alone gates this form; (4) the build. No code before steps 1 to 3.
```
```
**Order** (ADV-2026-12-21-08 item 7): (1) the reviewer alone gates this form, reading fences A and B of ADV-2026-12-21-08 with it; (2) this form is committed; (3) the custodian's span check runs at its commit; (4) the build, whose first step is §0.4. No code before steps 1 to 3.
```

EDIT 4
```
**Append-only:** after its commit this form changes only by amendments appended to §10.
```
```
**Append-only:** after its commit this form changes only by amendments appended to §11.
```

EDIT 5
```
- The build worker copies every New into code and tests **by script** from the filed block (vi) and the filed ruling, never from this form. The custodian's filing script adds each reproduced span's hash at this form's commit.
```
```
- The build worker copies every New into code and tests **by script** from the filed block (vi) and the filed rulings (ADV-2026-12-18-52; fences A and B of ADV-2026-12-21-08), never from this form. The custodian's filing script adds each reproduced span's hash at this form's commit.
```

EDIT 6
```
  - A worded set declared in the other order (`["Point","Polygon"]`) renders the pattern: `declares both Point and Polygon` (D-5).
```
```
  - A worded set declared in the other order (`["Point","Polygon"]`, `["LineString","Polygon"]`) renders the pattern, the names in the file's order: `declares both Point and Polygon`, `declares both LineString and Polygon`. This is the advisor's reading, not the human's words (ADV-2026-12-21-08 item 2; D-5).
```

EDIT 7
```
  - 17 places on main and 16 on `release/v0.2`, each named in §2.
```
```
  - 17 places on main and 16 on `release/v0.2`, each named in the table below.

| # | place (file, symbol or section) | kind | under this form |
|---|---|---|---|
| 1 | `engine/src/geoarrow.rs`: `MIXED_KINDS_DRAFT`, `MIXED_KINDS_SPAN`, `mixed_kinds_detail`, `GeometryKind::label`, the last bullet of `encoding_for_declared_types`' doc | product | changes (§2.2) |
| 2 | `engine/tests/geometry_admission.rs`: A-P2 and A-L2, their `RULED` constants and docs | own test | changes (§4.2); A-P1's dated observation record stays |
| 3 | `kernel/tests/manual_walkthrough_fixtures.rs`: the docs of `generate_the_declared_polygon_and_point_fixture` and `generate_the_declared_polygon_and_linestring_fixture` | other | changes (§2.3) |
| 4 | `frontends/shell/MANUAL-WALKTHROUGH.md`, Part P row P7, (b) and (c) | other | not edited; fence A qualifies it (§2.5) |
| 5 | the same file, Part T row T6, (b) and (d) | other | not edited; fence A qualifies it (§2.5) |
| 6 | the same file, the dated note of 2026-10-07 under Part P's result log | other | stays: a dated record |
| 7 | `KNOWN-LIMITATIONS.md` item 31, its visible text | other | stays: the human's words, still true |
| 8 | `KNOWN-LIMITATIONS.md` item 31, its comment | other | one sentence replaced by fence B (§2.5) |
| 9 | `frontends/shell/src/canvas/decodeBatch.ts`: `UnexpectedEncodingError`, constructor and class doc | product | changes (§2.2) |
| 10 | `frontends/shell/src/canvas/decodeBatch.test.ts`, SH-2 | own test | changes (§4.2) |
| 11 | `frontends/shell/src/canvas/WorkingCanvas.tsx`, the doc of the `geometryEncoding` prop | other | stays: describes the check, still true |
| 12 | `frontends/shell/MANUAL-WALKTHROUGH.md`, Part S row S4 | other | not edited; fence A qualifies it (§2.5) |
| 13 | `frontends/shell/src/canvas/limits.ts`: `PickCeilingExceeded`'s constructor | product | changes (§2.2); `DECKGL_PICK_INDEX_CEILING`'s doc stays |
| 14 | `frontends/shell/src/canvas/limits.test.ts`, "PickCeilingExceeded names the ceiling in its message" | own test | changes (§4.2) |
| 15 | `frontends/shell/src/canvas/WorkingCanvas.wiring.test.tsx`, C-K2 (a test matching old text) | other | changes (§4.2) |
| 16 | `frontends/shell/CANCELLATION-FACTS.md` ("24-bit picking ceiling declared") | other | stays: quotes ADR-010 |
| 17 | `docs/adr/ADR-010-render-frames-origins-boundaries.md`, its header line | other | stays: an accepted ADR |

  - On `release/v0.2` the places are 1 to 14, 16 and 17. Place 15 is absent there.
  - Class names only, no old words, all unchanged: `App.tsx`, `App.test.ts`, `canvas/residentSet.ts`, `canvas/residentSet.test.ts`, `canvas/buildLayers.test.ts`, `instrument/residencyInstrument.ts`, `residency/candidateArmSession.test.ts` and `streaming/viewportStreamManager.ts`, all under `frontends/shell/src/`.
  - No e2e suite, nothing under `protocol/`, and no shell product code holds an Old.
```

EDIT 8
```
- A place §2 does not name is added by a class 9 amendment before any code of it. A branch that changes one of these strings goes to the advisor (ADV-2026-12-06-40 item 4).
```
```
- A place §0.3 does not name is added by a class 9 amendment before any code of it. A branch that changes one of these strings goes to the advisor (ADV-2026-12-06-40 item 4).

### 0.4 The build's first step (ADV-2026-12-21-08 item 6)
- Before any other build work, the worker reads the pick-index count behind `DECKGL_PICK_INDEX_CEILING` (16,777,215). The reading is done in the deck.gl version that the shell's lockfile pins, as installed by `npm ci`, at `encodePickingColor` and `decodePickingColor`.
- The worker's record gives the version, the file, the symbols and the count.
- **Stop:** if the count is other than 16,777,215, the build stops at this step. No code is written, and the finding goes to the advisor.
```

EDIT 9
```
- that S5's number was re-read from deck.gl (D-2);
```
```
- that S5's figure holds for any deck.gl other than the one the shell's lockfile pins (§0.4; D-2);
```

EDIT 10
```
- §0.3's places 6, 7, 11, 16 and 17 and the class-name mentions, as report §2 gives them.
```
```
- §0.3's places 6, 7, 11, 16 and 17, and the class-name mentions §0.3 lists.
```

EDIT 11
```
### 2.5 The walkthrough and KNOWN-LIMITATIONS (the ruling, item 10)
- The dated note under Part T's result log, and the item 31 comment's sentence, are applied with the words the advisor approves, as drafted in the architect's report of 2026-12-21 item 4. They are filed with this form.
```
```
### 2.5 The walkthrough and KNOWN-LIMITATIONS (the ruling, item 10; ADV-2026-12-21-08 items 3 and 4)
- **The dated note is fence A of ADV-2026-12-21-08, unchanged.**
  - Where it goes: it is appended as one paragraph, after a blank line, under Part T's result log in `frontends/shell/MANUAL-WALKTHROUGH.md`, after the line `- **T6:**` and before `## Part U`.
  - The date: the worker fills its date slot with the build commit's date (`date -u +%F`) and changes nothing else.
  - Rows S4, P7 and T6 are not edited.
- **The comment of item 31 takes fence B of ADV-2026-12-21-08.**
  - What changes: in `KNOWN-LIMITATIONS.md`, item 31, the `<!-- … -->` comment under it, the one sentence that begins `The new operator strings it describes are` and ends `(ADR-034 Acceptance item 6).` is replaced by fence B.
  - Nothing else in that line changes. Its history clauses and its hash pins stay.
- Both texts are copied by script from the filed ruling, never from this form (§4.4 (g)).
```

EDIT 12
```
   - `["Point","Polygon"]`
```
```
   - `["Point","Polygon"]`
   - `["LineString","Polygon"]`
```

EDIT 13
```
- (f) any `[P6 placeholder]` left in the three product sites.
```
```
- (f) any `[P6 placeholder]` left in the three product sites;
- (g) the dated note as appended, with its date slot excepted, against fence A of ADV-2026-12-21-08 as filed; and the replacing sentence of item 31's comment against fence B of the same ruling.
```

EDIT 14
```
- D-2: "16,777,215" rests on `limits.ts`' doc reading of deck.gl 9.3.7, not re-read here.
```
```
- D-2: "16,777,215" rests on the count §0.4 reads in the deck.gl that the shell's lockfile pins. Any deck.gl update reopens it.
```

EDIT 15
```
- D-5: a worded set declared in the other order renders the advisor's pattern (open point 1 of the architect's report of 2026-12-21).
```
```
- D-5: a worded set declared in the other order (Point before Polygon, or LineString before Polygon) renders the advisor's pattern, with the names in the file's order. This is the advisor's reading, not the human's words (ADV-2026-12-21-08 item 2).
```

EDIT 16
```
- **Form gate: the reviewer alone** (the ruling, item 11). It reads §2.1 at the form's base.
```
```
- **Form gate: the reviewer alone** (the ruling, item 11). It:
  - reads §2.1 at the form's base;
  - reads fences A and B of ADV-2026-12-21-08 with the form (its item 7);
  - checks, by script, the twelve points as entered and every span marked verbatim (its item 1).
```

EDIT 17
```
  - checks the §4.4 output, the §4.3 records, test 4 against the real `SkpHost::open_dataset`, and §2.2's and §2.3's comments;
```
```
  - checks §0.4's record, the §4.4 output, the §4.3 records, test 4 against the real `SkpHost::open_dataset`, and §2.2's and §2.3's comments;
```

REPORT PATH: state/drafts/2026-12-21-strings-g-vi-form-edits-under-adv-2026-12-21-08-architect.md

No call was refused.
