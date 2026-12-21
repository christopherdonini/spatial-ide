G-VI FORM AT d274603b: points entered 12 of 12, not as written 0; strings 4; places of old words on main 17, on release/v0.2 16, not the string's own test 11; moved since d88b47cf 0; files 11; lines about 380; tests 7; mutations 8; wire text changes yes; posture (a) unchanged (b) unchanged (c) unchanged (d) reaches; open points 2

Read at: main @ d274603b6d5875df81dde83413f98f32f042f15e (D:/wt/read-main-d274603b) and release/v0.2 @ 514f9e11f640ec9a53b3dcfa6528020263ee4bed (D:/wt/read-v02-514f9e11), both as the brief names them. I ran no command and no git command, so neither commit is confirmed by me. Every span marked verbatim is copied from what the Read tool showed. The byte-copy script at the form's commit is what proves a byte claim, and it adds the span hashes (round 12 (b)). I cannot compute hashes here.

Labels. The draft called the strings S1 to S5. **S1** is Polygon with Point, **S2** is Polygon with LineString, **S1/2-P** is the advisor's pattern for every other mixed set, **S4** is the batch encoding message and **S5** is the picking limit. The NaN Point string, which point 1 drops, is called "the NaN string". This is so that it is never confused with **the plan line graded S3** of point 5.

---

## 1. The twelve points, entered

| pt | lands in (form §) | the form's words that carry it | not as written |
|---|---|---|---|
| 1 | Header "Not carried"; §0.2 | "The NaN string keeps N6's words as main has them (`engine/src/wkb.rs`, `PointBuilder::push_wkb`). This form does not touch `wkb.rs`, PE-4 or any data-plane terminal (ADV-2026-12-18-52 item 1)." | none |
| 2 | §0.2 S1, S2, S1/2-P; §2.1; §2.2 | The human's lines 38 and 39 are verbatim. The ruling's two templates are verbatim and marked as the advisor's. The fill rules are paraphrased from item 2. | none. One corner is named: a worded set declared in the other order (open point 1). |
| 3 | §0.2 S4; §2.2 | The human's two sentences are verbatim from line 50. The advisor's sentence is verbatim from the ruling's fenced line under item 3 and marked as the advisor's. `{x}` and `{y}` are filled by `JSON.stringify`, as today. A missing key renders `undefined`, as today (D-3). | none |
| 4 | §0.2 S5; §2.2 | The human's two sentences are verbatim from line 51. The ceiling is rendered from `DECKGL_PICK_INDEX_CEILING` with a fixed comma every three digits and no locale. `{n}` is plain digits. The source comment names that ordinary use does not reach the message, and names the arm. | none |
| 5 | Header "Not carried" | "The `[P6 placeholder]` mark on the six kept `wkb.rs` messages stays. Lifting it is the plan line graded S3, which is outside this form (ADV-2026-12-18-52 item 5)." | none |
| 6 | §0.2; §5.2 | "`geo metadata: ` stays. The human's sentences replace the detail only. `wkb: ` is not touched, because the NaN string is not in this form." | none |
| 7 | §0.3 | "No product file on main or on `release/v0.2` holds the human's sentences. The walkthrough on `release/v0.2` holds them in the result logs of P7(b), P7(c), T6(b) and T6(d) (ADV-2026-12-18-52 item 7)." | none |
| 8 | Header "Base"; §5.5 D-6 | "Main only, no twin node. `release/v0.2` keeps its Olds. Telling the human for the release notes is the advisor's (item 8)." | none |
| 9 | §4.2 | A-P2 is renamed `a_polygon_and_point_set_is_refused_in_the_humans_words` and A-L2 is renamed `a_polygon_and_linestring_set_is_refused_in_the_humans_words`, as the draft proposed. If `verify-test-claims` fails on a filed form that names an old name, that old name stays and the test's doc says why. By Grep, no file under `governance/forms/` names either old name. | none. The other sets move to an added third test, so that the second name stays true. |
| 10 | §2.5 | The Old and New of report item 4, applied as the advisor approves. | none |
| 11 | §9 | "The form gate is the reviewer alone. Both build gates, full." | none |
| 12 | §2.1, last paragraph | The ruling's reading, recorded in paraphrase. The ADR is not edited. | none |

The human's words the form copies, verbatim from `state/directives/2026-12-06-the-humans-answers-at-the-sitting-block-vi.md`:
- line 38: `- This geometry column declares both Polygon and Point. This version cannot read polygons and points from the same column.`
- line 39: `- This geometry column declares both Polygon and LineString. This version cannot read polygons and lines from the same column.`
- line 50, the cell's text after its separator: `This batch reports geometry encoding {x}; the file was opened with encoding {y}. The map did not draw the batch because it could not safely interpret its geometry. Keep the supported encodings in the technical detail.`
- line 51, the cell's text after its separator: `This batch contains {n} points and geometry parts in total. The map can identify at most 16,777,215 per batch, so this batch was not drawn. This makes clear that the batch, not necessarily the entire file, was refused.`

The advisor's words, verbatim from ADV-2026-12-18-52 (`state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-52-…-wide-decimal.md`). These are the advisor's, not the human's:
- item 2, two names: `This geometry column declares both {A} and {B}. This version cannot read {kinds} from the same column.`
- item 2, three or more names: `This geometry column declares {names}. This version cannot read {kinds} from the same column.`
- item 3, the fenced line, which begins with one space: ` The shell reads {the five encodings, joined as today}.`

---

## 2. Span check at d274603b (ADV-2026-12-06-40 item 3)

**Method.** Grep, excluding `state/`, `governance/`, `site/`, `spikes/`, `node_modules/` and `target/`. The terms were:
- old-word terms: `mix polygonal`, `one kind per geometry column`, `MIXED_KINDS`, `mixed-kinds`, `mixed_kinds`, `names geometry encoding`, `guessed nesting`, `pick ordinals (`, `24-bit picking ceiling`, `refused, not rendered`;
- class names: `UnexpectedEncodingError`, `PickCeilingExceeded`;
- the New's own words: `declares both Polygon`, `This batch reports geometry encoding`, `The map can identify at most`.

**Main: 17 places.** Each is marked **[product]**, **[own test]** or **[other]**. "Moved" compares with the draft's places by symbol and verbatim Old. The draft gave no line numbers, so a line shift cannot be told (R-9).

*S1, S2 and S1/2-P (one product site):*
1. [product] `engine/src/geoarrow.rs`: `MIXED_KINDS_DRAFT`, `MIXED_KINDS_SPAN`, `mixed_kinds_detail`, `GeometryKind::label`, and the last bullet of `encoding_for_declared_types`' doc. **Changes.** Not moved.
2. [own test] `engine/tests/geometry_admission.rs`: the `RULED` constant in A-P2 (`a_set_that_mixes_kinds_is_refused_with_the_rulings_placeholder_detail`) and in A-L2 (`a_set_that_mixes_kinds_names_the_kinds_present_in_the_ruled_order`), and their docs. **Changes** (§4.2). A-P1's doc also says "whose detail then reads `mix point types`". That is a dated observation record and stays. Not moved.
3. [other] `kernel/tests/manual_walkthrough_fixtures.rs`: the docs of `generate_the_declared_polygon_and_point_fixture` and `generate_the_declared_polygon_and_linestring_fixture` ("mixed-kinds `[P6 placeholder]` detail"). These become untrue. **Changes** (§2.3). Not moved.
4. [other] `frontends/shell/MANUAL-WALKTHROUGH.md`, Part P row P7, (b) and (c) (names `MIXED_KINDS_DRAFT`). The row stays as written; the dated note of report item 4 qualifies it. Not moved.
5. [other] The same file, Part T row T6, (b) and (d). Handled as place 4. Not moved.
6. [other] The same file, the dated note of 2026-10-07 under Part P's result log ("the new `[P6 placeholder]` strings"). It is a dated record, true of its date, and stays. Not moved.
7. [other] `KNOWN-LIMITATIONS.md` item 31, its visible text ("its own detail naming the kinds present: this build reads one kind per geometry column"). These are the human's words. They stay true: the new detail names the kinds present, and "cannot read … from the same column" is the same fact. Unchanged (point 10). Not moved.
8. [other] `KNOWN-LIMITATIONS.md` item 31, its comment ("The new operator strings it describes are `[P6 placeholder]` text …"). This becomes partly untrue. **Old and New in report item 4.** Not moved.

*S4:*

9. [product] `frontends/shell/src/canvas/decodeBatch.ts`: the `UnexpectedEncodingError` constructor, and its class doc ("The text is a P6 placeholder …"), which becomes untrue. **Changes.** Not moved.
10. [own test] `frontends/shell/src/canvas/decodeBatch.test.ts`, SH-2: `toMatch(/^\[P6 placeholder\]/)` and the "names all five" loop. **Changes.** Not moved.
11. [other] `frontends/shell/src/canvas/WorkingCanvas.tsx`, the doc of the `geometryEncoding` prop ("rather than walking it at a guessed nesting depth"). It describes the check, stays true, and stays. Not moved.
12. [other] Walkthrough Part S row S4, which names `UnexpectedEncodingError` and `PickCeilingExceeded` among "the other new `[P6 placeholder]` strings". It stays; report item 4's note covers it. Not moved.

*S5:*

13. [product] `frontends/shell/src/canvas/limits.ts`: the `PickCeilingExceeded` constructor. **Changes.** The doc of `DECKGL_PICK_INDEX_CEILING` ("refused and not rendered") stays true and stays. Not moved.
14. [own test] `frontends/shell/src/canvas/limits.test.ts`, "PickCeilingExceeded names the ceiling in its message": `toContain(String(DECKGL_PICK_INDEX_CEILING))`, which is `16777215`, fails against the grouped New. **Changes.** Not moved.
15. **[other: a test that matches on old text]** `frontends/shell/src/canvas/WorkingCanvas.wiring.test.tsx`, C-K2. Verbatim: `    expect(onCanvasRefusal.mock.calls[0][1], "the message is the class's own").toContain("24-bit picking ceiling");`. **Changes** (§4.2). Not moved.
16. [other] `frontends/shell/CANCELLATION-FACTS.md` ("the **24-bit picking ceiling declared**"). It quotes ADR-010, not the string, and stays. Not moved.
17. [other] `docs/adr/ADR-010-render-frames-origins-boundaries.md`, its header line ("24-bit picking ceiling"). It is an accepted ADR, immutable, not the string, and stays. The draft did not list it; it holds no Old of the message.

**Class names only, no old words, all unchanged:** `App.tsx` (the `handleCanvasCeilingRefusal` doc), `App.test.ts`, `canvas/residentSet.ts`, `canvas/residentSet.test.ts`, `canvas/buildLayers.test.ts`, `instrument/residencyInstrument.ts`, `residency/candidateArmSession.test.ts` and `streaming/viewportStreamManager.ts`. The draft named some of these; whether the others are new since d88b47cf cannot be told without a reader at d88b47cf (R-9).

**Nowhere:** no e2e suite under `frontends/shell/e2e/`, no fixture or passage under `protocol/`, and no shell product code matches any Old. `engine.geo_metadata` has no special case in the shell. `SKP-V0.md` names the code only, with no message (its §5 note).

**release/v0.2 @ 514f9e11: 16 places.** The same symbols and files as main's places 1 to 14, 16 and 17:
- P7 and T6, the S4 row and the 2026-10-07 note are in its walkthrough;
- KL item 31 and its comment are in its `KNOWN-LIMITATIONS.md`;
- there is no C-K2: place 15 is absent, and nothing in `WorkingCanvas.wiring.test.tsx` matches.

Also on the branch: its walkthrough holds the human's **New** sentences, byte-copied into the result logs of P7(b), P7(c), T6(b) and T6(d) (point 7). These are not Olds. No product file on either tree holds them.

**Not the string's own test (product sites excluded): 11 on main** (places 3 to 8, 11, 12 and 15 to 17); 10 on the branch.
- Place 15 is the only test or code that matches old text. The form changes it.
- The form changes places 3 and 8. Place 8's Old and New go to the advisor.
- Places 4, 5 and 12 stay as written, qualified by the dated note.
- Places 6, 7, 11, 16 and 17 stay, each named.

**Not covered:** which open branch or PR changes a line holding these words. I cannot list branches (R-6).

---

## 3. The form, whole

**Path:** `governance/forms/engine/G-VI-THE-HUMANS-WORDINGS-FROM-BLOCK-VI-PREREGISTRATION.md`

````markdown
# G-VI: the human's wordings from block (vi) — the mixed-kinds refusal (engine, on the wire), the batch encoding message and the picking-limit message (shell). Full-form preregistration

**PLAN node:** `strings-g-vi-the-humans-wordings-from-block-vi` (lane engine).

**Authority, by id and path; cited by item, never by line, except where a line is named in words.**
- The human's answers, block (vi): `state/directives/2026-12-06-the-humans-answers-at-the-sitting-block-vi.md` ("block (vi)"). P7(b)/T6(b) are its lines 37 to 40; P7(c)/T6(d) are its lines 47 to 51.
- ADV-2026-12-18-52, the draft's twelve points ruled: `state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-52-the-g-vi-forms-twelve-open-points-ruled-main-only-behind-v0-2-and-the-wide-decimal.md` ("the ruling"). The advisor's ruling under the delegation, not the human's words.
- ADV-2026-12-06-40 items 1, 3 and 4: `state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-40-the-strings-pieces-the-seven-groups-and-their-order-span-checks-before-each-form-and-the-twins-after-each-merge.md`.
- ADV-2026-12-18-35 item 3 and ADV-2026-12-07-05 items 2 and 8, by id.
- ADR-034 Decision 7 (`docs/adr/ADR-034-geometry-type-admission-and-geoarrow-encoding-selection.md`).

**Grounds:** architecture (ADV-2026-11-18-02 item 2 (b)): one strings group, part of it the engine's message on the wire.

**Drafted by:** the architect agent (Opus 5.5), from its draft `state/drafts/2026-12-18-strings-g-vi-the-humans-wordings-from-block-vi-form-architect-draft.md`, with the ruling entered.

**Read at:** main d274603b6d5875df81dde83413f98f32f042f15e and `release/v0.2` 514f9e11f640ec9a53b3dcfa6528020263ee4bed. Every Old, symbol and test name below is as it stands at d274603b.

**Base:** main at this form's commit. Main only: no twin (the ruling, item 8).

**Order:** (1) this form is committed; (2) the custodian's span check runs at its commit; (3) the reviewer alone gates this form; (4) the build. No code before steps 1 to 3.

**Append-only:** after its commit this form changes only by amendments appended to §10.

**Not carried:**
- The NaN string (block (vi) line 49) keeps N6's words as main has them (`engine/src/wkb.rs`, `PointBuilder::push_wkb`). This form does not touch `wkb.rs`, PE-4 or any data-plane terminal (the ruling, item 1).
- The `[P6 placeholder]` mark on the six `wkb.rs` messages the human kept stays. Lifting it is the plan line graded S3, after the tag, which is outside this form (the ruling, item 5).
- No twin on `release/v0.2` (the ruling, item 8).

---

## §0 Disclosure

### 0.1 Conventions
- "Verbatim" marks text copied byte for byte from the named source. Everything else is the architect's words: paraphrase where it reports, proposal where it says what the build does.
- The build worker copies every New into code and tests **by script** from the filed block (vi) and the filed ruling, never from this form. The custodian's filing script adds each reproduced span's hash at this form's commit.
- Code shapes "after the build" are layout, not quotation.

### 0.2 The strings

**S1 and S2: the mixed-kinds refusal** (`engine/src/geoarrow.rs`, `mixed_kinds_detail`, reached from `encoding_for_declared_types`' last `else` as `EngineError::GeoMetadata`; on the wire, `engine.geo_metadata` with no fields, through `kernel/src/skp.rs` `error_of`, whose `message` is the `Display`, `geo metadata: {detail}`).

- Old, verbatim, `engine/src/geoarrow.rs`:

  ```text
  /// **[P6 placeholder]** The refusal of a set that mixes readable kinds, as the ruling drafted it
  /// (question round 62, item 2; byte-copied from the ruling's draft by script). The bracketed
  /// `<declared list>` is replaced by the declared list, rendered as `{:?}` renders it.
  const MIXED_KINDS_DRAFT: &str = "geometry_types [<declared list>] mix polygonal and point types; this engine reads one kind per geometry column";

  /// The span of [`MIXED_KINDS_DRAFT`] that names the kinds. It is replaced, at run time, by the kinds
  /// present in the declared set (question round 63, OPEN-2); the draft's own bytes are not edited.
  const MIXED_KINDS_SPAN: &str = "polygonal and point";
  ```
  ```text
  fn mixed_kinds_detail(types: &[String]) -> String {
      let present: Vec<&str> = GeometryKind::IN_ORDER
          .iter()
          .filter(|k| types.iter().any(|t| kind_of(t) == Some(**k)))
          .map(|k| k.label())
          .collect();
      format!(
          "[P6 placeholder] {}",
          MIXED_KINDS_DRAFT
              .replace(MIXED_KINDS_SPAN, &join_phrase(&present))
              .replace("[<declared list>]", &format!("{types:?}"))
      )
  }
  ```
- New S1, verbatim from block (vi) line 38, the text after `- `: `This geometry column declares both Polygon and Point. This version cannot read polygons and points from the same column.`
- New S2, verbatim from block (vi) line 39, the text after `- `: `This geometry column declares both Polygon and LineString. This version cannot read polygons and lines from the same column.`
- Line 40 of block (vi) is the human's reason, not a string.
- **S1/2-P, every other set that mixes kinds: the advisor's pattern, not the human's words.** Verbatim from the ruling, item 2:
  - two names: `This geometry column declares both {A} and {B}. This version cannot read {kinds} from the same column.`
  - three or more: `This geometry column declares {names}. This version cannot read {kinds} from the same column.`
- **Fill (the ruling, item 2, paraphrased):**
  - The names are the declared types, each written as `READABLE_GEOMETRY_TYPES` spells it, each once after case folding, in the order the file first declares them.
  - `{names}` is joined by `join_phrase` ("A, B and C").
  - `{kinds}` is the kinds present, as `polygons`, `points` and `lines`, in that order, joined the same way.
  - No file text reaches the message beyond those five spellings.
  - For a file declaring `["Polygon","Point"]` or `["Polygon","LineString"]` in that order, in any case, the pattern renders S1 or S2 byte for byte.
  - A worded set declared in the other order (`["Point","Polygon"]`) renders the pattern: `declares both Point and Polygon` (D-5).
- **The prefix `geo metadata: ` stays.** The human's sentences replace the detail only (the ruling, item 6).

**S4: the batch encoding message** (`frontends/shell/src/canvas/decodeBatch.ts`, `UnexpectedEncodingError`; shell-local, it reaches the Console, the condition and the session log as a `SinkPoisoned` terminal's detail).

- Old, verbatim:

  ```text
  /**
   * A batch whose `geometry_encoding` is not the encoding this open fixed (`describe.geometry
   * .encoding`), or is none of the five encodings this shell reads. Refused rather than walked: a
   * multipolygon batch read as polygon rings is walked one nesting level short, misread, with no error
   * raised (ADR-034 Consequences). The text is a P6 placeholder (the human's wording at P6, ADR-034
   * Acceptance item 6) and states the shell's own fact only.
   */
  export class UnexpectedEncodingError extends Error {
    constructor(
      public readonly batchEncoding: string | undefined,
      public readonly expectedEncoding: string
    ) {
      super(
        `[P6 placeholder] batch schema names geometry encoding ${JSON.stringify(batchEncoding)}; this open's ` +
          `encoding is ${JSON.stringify(expectedEncoding)}, and the shell reads ${ENCODING_POLYGON}, ` +
          `${ENCODING_MULTIPOLYGON}, ${ENCODING_POINT}, ${ENCODING_LINESTRING} and ` +
          `${ENCODING_MULTILINESTRING} -- refusing rather than walking the batch at a guessed nesting depth`
      );
      this.name = "UnexpectedEncodingError";
    }
  }
  ```
- New, sentences 1 and 2, verbatim from block (vi) line 50 (the cell's text after its separator, up to the space before `Keep`): `This batch reports geometry encoding {x}; the file was opened with encoding {y}. The map did not draw the batch because it could not safely interpret its geometry.` Sentence 3 of the cell is an instruction.
- Then the advisor's sentence, verbatim from the ruling's fenced line under item 3, beginning with one space: ` The shell reads {the five encodings, joined as today}.`
- Slots:
  - `{x}` is `JSON.stringify(batchEncoding)` and `{y}` is `JSON.stringify(expectedEncoding)`, as today. A batch with no key renders `undefined` (D-3).
  - The list is `${ENCODING_POLYGON}, ${ENCODING_MULTIPOLYGON}, ${ENCODING_POINT}, ${ENCODING_LINESTRING} and ${ENCODING_MULTILINESTRING}`, as today.

**S5: the picking limit** (`frontends/shell/src/canvas/limits.ts`, `PickCeilingExceeded`, thrown by `checkPickCeiling`; shell-local).

- Old, verbatim:

  ```text
  export class PickCeilingExceeded extends Error {
    constructor(public readonly pickOrdinalCount: number) {
      super(
        `[P6 placeholder] batch has ${pickOrdinalCount} pick ordinals (polygon parts, line parts or points), above the declared ` +
          `24-bit picking ceiling of ${DECKGL_PICK_INDEX_CEILING} (ADR-010 rule 6) -- refused, not rendered`
      );
      this.name = "PickCeilingExceeded";
    }
  }
  ```
- New, sentences 1 and 2, verbatim from block (vi) line 51 (the cell's text after its separator, up to the space before `This makes`): `This batch contains {n} points and geometry parts in total. The map can identify at most 16,777,215 per batch, so this batch was not drawn.` Sentence 3 is the reason (ADV-2026-12-07-06 item 14).
- Slots:
  - `{n}` is `${pickOrdinalCount}`, plain digits.
  - `16,777,215` is `DECKGL_PICK_INDEX_CEILING`, rendered by a module-private helper in `limits.ts` with a comma every three digits, fixed and never `toLocaleString` (the ruling, item 4). The helper is not exported; its one caller is the constructor.

### 0.3 The span check
- **At d274603b** (the architect's Grep, outside `state/`, `governance/`, `site/`, `spikes/`):
  - 17 places on main and 16 on `release/v0.2`, each named in §2.
  - No product file on either tree holds the human's sentences. The walkthrough on `release/v0.2` holds them in the result logs of P7(b), P7(c), T6(b) and T6(d) (the ruling, item 7).
- **The custodian's script runs it again at this form's commit.** It names any open branch that changes a line holding these words.
- A place §2 does not name is added by a class 9 amendment before any code of it. A branch that changes one of these strings goes to the advisor (ADV-2026-12-06-40 item 4).

---

## §1 What the piece may and may not claim

**May claim**, once its gates pass:
- the mixed-kinds refusal reads in the human's words for the two sets they worded, and in the advisor's pattern for every other mixed set;
- S4 reads in the human's two sentences followed by the advisor's;
- S5 reads in the human's two sentences;
- no code, field, check or order of checks changed.

**May not claim:**
- that an operator reaches S4 or S5 in ordinary use (D-1);
- that S5's number was re-read from deck.gl (D-2);
- that `release/v0.2` carries any of it.

---

## §2 Clauses, places and comments

### 2.1 Each clause checked against the code at d274603b

| clause | true because (file, symbol) |
|---|---|
| S1/S2 "This geometry column declares both {A} and {B}" | `Dataset` open passes the primary column's `geo.geometry_types` to `encoding_for_declared_types` (`engine/src/dataset.rs`). The names are those members, in readable spelling, first-declared order. |
| S1/S2 "This version cannot read {kinds} from the same column" | The last `else` of `encoding_for_declared_types` refuses exactly the sets whose members span more than one `GeometryKind`. `{kinds}` are the kinds present. |
| S1/2-P "declares {names}" | As above, for three or more distinct names. |
| S4 "This batch reports geometry encoding {x}" | `{x}` is the batch's `geometry_encoding` schema metadata (`decodeBatch`). With no key it renders `undefined` (D-3). |
| S4 "the file was opened with encoding {y}" | `{y}` is `expectedEncoding`, the open's `describe.geometry.encoding` (`WorkingCanvas`, the `geometryEncoding` prop). |
| S4 "The map did not draw the batch" | `decodeBatch` throws before any `ResidentBatch` exists. `pushTileBatch` (candidate) and `pushBatch` (baseline) decode before any add, and `adapterWs.ts` ends the stream `SinkPoisoned`. |
| S4 "because it could not safely interpret its geometry" | The class doc's reason: a batch walked at the wrong nesting depth is misread with no error. |
| S4 (the advisor's) "The shell reads {five}." | `decodeBatch` admits exactly the five `ENCODING_*` values. |
| S5 "This batch contains {n} points and geometry parts in total" | `{n}` is `partCount`: polygon parts, line parts or points. |
| S5 "The map can identify at most 16,777,215 per batch" | `checkPickCeiling` refuses `> DECKGL_PICK_INDEX_CEILING` (16_777_215), once per batch. The deck.gl basis is in the constant's doc (D-2). |
| S5 "so this batch was not drawn" | Baseline (dev only): `ResidentSet.addBatch` refuses before the add, and `WorkingCanvas`' catch returns 0 and reports it. Candidate: `buildLayers` throws inside `render()` before `deck.setProps`. |

- **Round 7 rule.** S1, S2 and S1/2-P state engine facts. S4 and S5 state the canvas's own consequence. No message states another module's consequence.
- **ADR-034 Decision 7 (the ruling, item 12, recorded here as the form's reading).** "Engine facts only" and the bar on another module's consequence bind the mixed-kinds text, and the human's sentences keep both. "And the readable set" describes the refusal of a type outside that set. For a mixed set every declared type is in the readable set, and the text need not list it. The ADR is not edited.

### 2.2 Product files

**`engine/src/geoarrow.rs`**
- Remove `MIXED_KINDS_DRAFT` and `MIXED_KINDS_SPAN` and their docs.
- `GeometryKind::label` returns `"polygons"`, `"points"` and `"lines"`. Its doc stays true.
- `mixed_kinds_detail`:
  - collect the distinct readable spellings in first-declared order;
  - collect the kinds present in `IN_ORDER`;
  - render `This geometry column declares both {A} and {B}. This version cannot read {kinds} from the same column.` for two names, and the `{names}` form otherwise.
  - No `[P6 placeholder]`. No new `pub` item.
- New doc (the architect's words): `/// The refusal of a declared set that mixes readable kinds (ADR-034 Decision 7), stating engine facts only. For a file that declares ["Polygon","Point"] or ["Polygon","LineString"], in that order, this is the human's own wording at their sitting (block (vi), P7(b) and T6(b)); for every other set that mixes kinds it follows the same pattern in the advisor's words, not the human's (ADV-2026-12-18-52 item 2): the declared names as the readable set spells them, each once, in the order the file first declares them, and the kinds present as polygons, points and lines, in that order. ADR-034 Decision 7's words "and the readable set" describe the refusal of a type outside that set; this text need not list it (ADV-2026-12-18-52 item 12).`
- `encoding_for_declared_types`' last doc bullet:
  - Old, verbatim: `/// - a set that mixes kinds (polygonal, point, line) is refused as \`EngineError::GeoMetadata\` with` / `///   the ruling's own detail ([\`MIXED_KINDS_DRAFT\`], its kinds span from [\`mixed_kinds_detail\`]).`
  - New: `/// - a set that mixes kinds (polygonal, point, line) is refused as \`EngineError::GeoMetadata\` with` / `///   [\`mixed_kinds_detail\`]'s text.`

**`frontends/shell/src/canvas/decodeBatch.ts`**
- The constructor renders §0.2 S4.
- The class doc's last sentence. Old, verbatim: `The text is a P6 placeholder (the human's wording at P6, ADR-034` / ` * Acceptance item 6) and states the shell's own fact only.` New (the architect's words): `Its first two sentences are the human's own wording at their sitting (block (vi), P7(c) and T6(d)); the third, which lists the encodings, is the advisor's (ADV-2026-12-18-52 item 3), not the human's. It states the shell's own fact only. A batch that names no encoding renders \`undefined\` in the first slot. Ordinary use does not reach this message: the engine fixes the encoding at open, and every batch carries it (\`engine/src/envelope.rs\`).`

**`frontends/shell/src/canvas/limits.ts`**
- The constructor renders §0.2 S5.
- The comma helper is module-private.
- A doc above the class (Old: none; New, the architect's words): `/** Both sentences are the human's own wording at their sitting (block (vi), P7(c) and T6(d)). The ceiling is rendered from \`DECKGL_PICK_INDEX_CEILING\` with a comma every three digits, fixed, never the machine's locale (ADV-2026-12-18-52 item 4). Ordinary use does not reach this message: a batch is bounded by the data plane's \`MAX_FRAME_BYTES\` (16 MiB), far below this many parts. On the baseline arm (dev only) \`ResidentSet.addBatch\` refuses the batch before adding it, so it is not drawn, and the message reaches \`onCanvasRefusal\`; on the candidate arm \`buildLayers\` throws inside \`render()\` before any layer update, and the message does not reach \`onCanvasRefusal\`. */`

### 2.3 Test-file comments
**`kernel/tests/manual_walkthrough_fixtures.rs`**

- Change 1. Old, verbatim: `/// \`["Polygon", "Point"]\`, and the open is refused as \`engine.geo_metadata\` with the mixed-kinds` / `/// \`[P6 placeholder]\` detail (ruled in question round 62, item 2). The rows are P-1's points: the`. New: `/// \`["Polygon", "Point"]\`, and the open is refused as \`engine.geo_metadata\` with the mixed-kinds` / `/// detail in the human's words (block (vi), P7(b); strings group G-VI). The rows are P-1's points: the`.
- Change 2. Old, verbatim: `/// refused as \`engine.geo_metadata\` with the mixed-kinds \`[P6 placeholder]\` detail, its span naming` / `/// the kinds present (polygonal and line; question round 63, OPEN-2). The rows are L-1's lines: the`. New: `/// refused as \`engine.geo_metadata\` with the mixed-kinds detail in the human's words (block (vi),` / `/// T6(b); strings group G-VI), naming the kinds present (polygons and lines). The rows are L-1's lines: the`.

### 2.4 Places that stay, each with its reason
- §0.3's places 6, 7, 11, 16 and 17 and the class-name mentions, as report §2 gives them.
- The rows S4, P7 and T6 are not edited (§2.5).
- `GeometryKind::IN_ORDER` and its doc.
- The first refusal of `encoding_for_declared_types` (decision 4's sighted wording).
- Every `wkb.rs` text.
- `error.rs`' `Display`.
- `kernel/src/skp.rs`.

### 2.5 The walkthrough and KNOWN-LIMITATIONS (the ruling, item 10)
- The dated note under Part T's result log, and the item 31 comment's sentence, are applied with the words the advisor approves, as drafted in the architect's report of 2026-12-21 item 4. They are filed with this form.
- Item 31's visible words are the human's and do not change.

---

## §3 Fixtures and the wire document
- No fixture changes. No `protocol/` file changes.
- `SKP-V0.md` is unchanged: `message` is not a field, and no member, code or key changes (§4 item 13 of that file).

---

## §4 Tests and mutations

### 4.1 Tests that stay, unchanged
A-P1, A-L1, F-5 (`an_absent_key_is_multipolygon_with_no_declaration_and_a_non_string_member_is_refused`), every `wkb.rs` test, C-K1, and the vitest ceiling tests in `buildLayers.test.ts` and `residentSet.test.ts` (class only).

### 4.2 Tests changed and added (7)

The engine tests are in `engine/tests/geometry_admission.rs`, opened through the file path the product opens. The other sets come out of the second test's name and into an added third, so that the second name stays true.

1. **`a_polygon_and_point_set_is_refused_in_the_humans_words`** (renamed from `a_set_that_mixes_kinds_is_refused_with_the_rulings_placeholder_detail`, A-P2).
   - `["Polygon","Point"]` and `["POLYGON","point"]`: the detail equals New S1.
   - The open's own `EngineError` displays `geo metadata: ` followed by New S1.
   - Its RECORDED MUTATION record stays, with one sentence added: "Renamed by G-VI; the record above names the test as it then stood."
2. **`a_polygon_and_linestring_set_is_refused_in_the_humans_words`** (renamed from `a_set_that_mixes_kinds_names_the_kinds_present_in_the_ruled_order`, A-L2).
   - `["Polygon","LineString"]` and `["polygon","LINESTRING"]`: the detail equals New S2.
   - Its record stays, with the same added sentence.
3. **`every_other_set_that_mixes_kinds_follows_the_advisors_pattern`** (added). Each detail is asserted whole:
   - `["Point","Polygon"]`
   - `["Point","LineString"]`
   - `["MultiLineString","Polygon"]`
   - `["MultiPolygon","Point","LineString"]`
   - `["MultiLineString","point","Polygon"]`
   - `["Polygon","polygon","Point"]`, which equals New S1, because each name counts once.
4. **`a_mixed_kind_open_is_refused_on_the_wire_in_the_humans_words`** (added; new file `kernel/tests/mixed_kinds_open_refusal_skp.rs`). This is the seam test from the real shape.
   - It writes the two walkthrough fixtures' specs (`DeclaredTypes::Json` of `["Polygon","Point"]` with P-1's rows, and of `["Polygon","LineString"]` with L-1's rows) by `spatial_engine::fixture::write_geoparquet`.
   - It opens each through `SkpHost::open_dataset` (the same call the Tauri `open_dataset` command makes), built as `kernel/tests/skp_admission_remediation.rs` builds its host.
   - It asserts the `SkpError` whole: `code` `engine.geo_metadata`, `message` `geo metadata: ` followed by New S1 or S2, and `fields` empty.
5. **SH-2** (`decodeBatch.test.ts`, title unchanged). The `toMatch(/^\[P6 placeholder\]/)` and the "names all five" loop become two equalities:
   - multipolygon under polygon: New S4 with `"geoarrow.multipolygon"` and `"geoarrow.polygon"`;
   - the untagged batch: New S4 with `undefined` and `"geoarrow.polygon"`.
6. **"PickCeilingExceeded names the ceiling in its message"** (`limits.test.ts`, title unchanged). Equality with New S5 for `DECKGL_PICK_INDEX_CEILING + 5` (`{n}` = `16777220`).
7. **C-K2** (`WorkingCanvas.wiring.test.tsx`, title and recorded-mutation comments unchanged). Its `toContain` becomes `The map can identify at most 16,777,215 per batch, so this batch was not drawn.`

Point 9's condition: if `verify-test-claims` fails on a filed form that names an old name, that old name stays and the test's doc says why.

### 4.3 Mutations (8), each observed at the build commit

Method: apply the mutation at the build commit, run the named tests, record each failure by test name at its assertion with the commit id, revert, and show `git status --porcelain` clean. A `verify-mutation` run is never recorded as an observation of a mutation (Round 25 item 2).

| M | mutation | tests expected to fail |
|---|---|---|
| M-1 | `mixed_kinds_detail` back to its Old | 1, 2, 3, 4 |
| M-2 | the kind nouns back to `polygonal`/`point`/`line` | 1, 2, 3, 4 |
| M-3 | names as the file writes them, not the readable spelling | 1 (the case variant), 2 (the case variant), 3 |
| M-4 | names in readable-set order, not first-declared order | 3 (`["Point","Polygon"]`) |
| M-5 | no de-duplication ("each once") | 3 (`["Polygon","polygon","Point"]`) |
| M-6 | S4 back to its Old | 5 |
| M-7 | S4 without the advisor's sentence | 5 |
| M-8 | S5's ceiling rendered without grouping (`${DECKGL_PICK_INDEX_CEILING}`) | 6, 7 |

### 4.4 The byte check by script

A script in a file reads block (vi) lines 38, 39, 50 and 51 and the ruling's three fenced lines. It prints EQUAL or DIFFER with the byte counts for each of these:
- (a) tests 1 and 2's literals and test 4's messages after `geo metadata: `, against lines 38 and 39 after `- `;
- (b) test 3's literals, against the ruling's templates with their slots filled;
- (c) `mixed_kinds_detail`'s fixed spans, against the templates span by span;
- (d) S4's and S5's template literals, span by span, against the cells' sentences 1 and 2 (each cell is cut where its next sentence begins, found by the script) and against the advisor's fenced line;
- (e) tests 5 to 7's literals, with their slot values;
- (f) any `[P6 placeholder]` left in the three product sites.

Every line must read EQUAL. The output goes in the PR body.

### 4.5 No e2e series
No suite asserts any Old or New. The CI suites run as on every PR.

---

## §5 Predictions, declared unchanged, invalidators, falsification, gaps

**5.1 Predictions:**
- every test of §4.1 and §4.2 passes at the build head;
- each mutation fails its named tests;
- every §4.4 line reads EQUAL.

**5.2 Declared unchanged:**
- every SKP code and field;
- the `geo metadata: ` and `wkb: ` prefixes;
- the admission order;
- `wkb.rs`;
- `protocol/`;
- the walkthrough rows and item 31's visible words;
- every Tauri command and `capabilities/`.

**5.3 Invalidators** (each stops the build until answered):
- I-1: the span check at this form's commit finds a place §2 does not name (class 9 before any code of it), or a branch that changes one of these strings (to the advisor).
- I-2: a gate finds a clause untrue. It is handled as `governance/AUTONOMY.md` §31 has it. The human's sentences are never reworded by a worker.
- I-3: a posture sentence other than "changes nothing" for (a) to (c). It goes to the advisor.
- I-4: an Old at the build's base differs from §0.2.
- I-5: `verify-test-claims` fails on an old name (§4.2).

**5.4 Falsification:**
- a DIFFER;
- a mutation that leaves its tests green;
- test 4 failing;
- an overrun of §7 not recorded as class 8.

**5.5 Declared gaps:**
- D-1: ordinary use does not reach S4 (the engine fixes the encoding per open and every batch carries it) or S5 (`MAX_FRAME_BYTES`, 16 MiB, in `protocol/data-plane/src/server.rs`). The unit tests are their only proof.
- D-2: "16,777,215" rests on `limits.ts`' doc reading of deck.gl 9.3.7, not re-read here.
- D-3: S4 with no `geometry_encoding` key renders `undefined` in `{x}` ("filled as today", the ruling, item 3). Not reached in ordinary use.
- D-4: on the candidate arm, S5 does not reach `onCanvasRefusal`.
- D-5: a worded set declared in the other order renders the advisor's pattern (open point 1 of the architect's report of 2026-12-21).
- D-6: `release/v0.2` keeps its Olds. No twin.
- D-7: session logs already written keep the old text.

---

## §6 Instruments
- `cargo test` for the engine and kernel tests named.
- Vitest and `npm run verify` for the shell.
- `cargo fmt --check`.
- `cargo clippy --workspace --all-targets -- -D warnings`. If the base run itself fails on files the piece does not touch, the four-log comparison of the G-AC10 wire form's Amendments 3 and 4 applies.
- The §4.4 script.
- `git diff --numstat $(git merge-base origin/main HEAD) HEAD`.
- `verify-cites`, `verify:quotes` and `verify-test-claims` (the node done first). These are a floor, not the proof.

---

## §7 Declared values and ceilings
- **Ceiling: at most 460 changed lines over at most 11 files.** The form and the custodian's records are not counted. An overrun is class 8, and this line is never edited to match.
- **Count:** insertions plus deletions by `git diff --numstat $(git merge-base origin/main HEAD) HEAD`, read at a named commit.
- **Files and estimate:**

  | file | about |
  |---|---|
  | `engine/src/geoarrow.rs` | 55 |
  | `engine/tests/geometry_admission.rs` | 170 |
  | `kernel/tests/mixed_kinds_open_refusal_skp.rs` (new) | 75 |
  | `kernel/tests/manual_walkthrough_fixtures.rs` | 8 |
  | `frontends/shell/src/canvas/decodeBatch.ts` | 16 |
  | `frontends/shell/src/canvas/decodeBatch.test.ts` | 18 |
  | `frontends/shell/src/canvas/limits.ts` | 22 |
  | `frontends/shell/src/canvas/limits.test.ts` | 6 |
  | `frontends/shell/src/canvas/WorkingCanvas.wiring.test.tsx` | 2 |
  | `KNOWN-LIMITATIONS.md` (item 31's comment line) | 2 |
  | `frontends/shell/MANUAL-WALKTHROUGH.md` (the dated note) | 2 |
  | **total** | **about 376** |

- **Budget:** 200 worker-minutes.

---

## §8 Block-on-sight
1. Code before this form's commit, its span check and its form gate.
2. A New typed by hand, or copied from this form or a ruling, and not by script from the filed source.
3. A byte outside a slot that differs from block (vi) or from the ruling's fenced lines.
4. The advisor's pattern or sentence presented as the human's. A comment saying more or other than whose words they are.
5. Any change to `wkb.rs`, `error.rs`, `kernel/src/skp.rs`, `protocol/`, a code, a field or the admission order.
6. A `[P6 placeholder]` left on S1, S2, S4 or S5, or one lifted from any other string.
7. An edit to a walkthrough row, or to item 31's visible words.
8. A `pub` or exported item added. The comma helper is module-private.
9. A record that calls a `verify-mutation` run an observation of a mutation.
10. An overrun of §7 not recorded as class 8, or §7's line edited to match.
11. A test-text span on an unmerged branch pinned by hash at a branch commit, or named without its commit id.
12. A quote of the human's words marked verbatim that differs from its filed source.

---

## §9 Gates
- **Form gate: the reviewer alone** (the ruling, item 11). It reads §2.1 at the form's base.
- **Span check:** the custodian's script, at this form's commit, before the build.
- **Build gates: the architect's and the reviewer's, both full** (the ruling, item 11). Each:
  - checks every clause of §2.1 against the code that lands;
  - checks the §4.4 output, the §4.3 records, test 4 against the real `SkpHost::open_dataset`, and §2.2's and §2.3's comments;
  - says for §2.5's texts whether any sentence became untrue.
  The reviewer also checks §7.
- **Posture, in so many words from each build gate:** "changes nothing", "changes" with where, or "cannot say". The form predicts:
  - (a) docs/09: **changes nothing.** The message holds only the five fixed spellings, where it held the declared list's case variants of them. S4 keeps `JSON.stringify`. S5 is numbers.
  - (b) The data plane's admission of a consumer (ADR-019, ADR-020): **changes nothing.** `protocol/data-plane/` has an empty diff. S4 rides the client-local `SinkPoisoned` detail, never sent.
  - (c) The page's calls, its commands and `capabilities/`: **changes nothing.**
  - (d) Integration binary: **reaches.** `engine/src/geoarrow.rs` compiles into the kernel and into the shell app (`frontends/shell/src-tauri`, whose `open_dataset` command calls `SkpHost::open_dataset`), and into the engine's and the kernel's test binaries. The shell's changes compile into the page bundle the app ships.

  Any (a) to (c) other than "changes nothing" goes to the advisor before the merge request.
- **Wire:**
  - The `message` of the SKP `engine.geo_metadata` refusal of `open_dataset`, and of a project reopen whose open it refuses, changes. No fixture holds it.
  - S4 and S5 are shell-local.
  - A saved project holds none of them: `ProjectFile` is the dataset, lineage, filter, clauses, style and view.
  - A bundle holds none of them: a mixed set never opens.
- **Checks before the gates:**
  - §6;
  - the R6 preparation for Vitest (`npm ci` where it is missing in the shell and in `renderer/bundle-viewer`, then the shell's `npm run build`);
  - CI green at the head the gates read;
  - `verify-cites`.
- **ADV-2026-12-06-14 item 6:** the piece goes in on main ahead of held pieces. Before the merge request the custodian lists the open branches that change these strings or files.
- **Paths check** before the merge request.

---

## §10 The three rules (ADV-2026-12-17-39 item 4)

Verbatim, lines 20 to 22 of `state/directives/2026-12-17-the-humans-message-design-direction-for-map-studio-the-finder-prototype-as-reference-panels-history-command-bar-three-rules-a-finishing-pass.md`:

```text
- An operation says which records it will use, and how many when that is known, beside its button.
- Scrolling never changes a control that is not open.
- Opening a tool never moves the map.
```

1. **Not touched.** Only the text of two shell error classes changes. No operation, button or count changes.
2. **Not touched.** No scroll handler or control changes.
3. **Not touched.** No tool or camera code changes. Neither class moves the map.

Both build gates read this section.

---

## §11 Amendments
(Opens empty.)
````

**Line count:** about 376 changed lines, against a ceiling of 460 over 11 files (§7).

**Tests:** 7 (§4.2). Two are renamed (point 9) and two are added. Three are shell edits, two of them with unchanged titles.

**Mutations:** 8 (§4.3).

**Runs before the commit:** §6 and §9's checks.

**Runs after the commit:**
- the custodian's span check at the form's commit;
- the form gate;
- after the build: CI, both build gates, and the paths check.

**Outside the scope:** the plan line graded S3 of point 5.

---

## 4. The Old and New of point 10 (the architect's words; neither text is the human's)

### 4a. The walkthrough's dated note
`frontends/shell/MANUAL-WALKTHROUGH.md`, Part T ("lines: the L-1 and ML-1 fixtures …"), its Result log. The note is appended after the line `- **T6:**`, before `## Part U`.

**Old:** none. It is a new note. These row spans, which it qualifies, stay as written:
- Part P row P7, verbatim: `(b) The detail starts with \`[P6 placeholder]\`. For each string in (b) and (c) the log records either the wording you want in its place, or "keep". Until then every one stays a placeholder, and none ships as settled wording.`
- Part T row T6, verbatim: `(b) The detail starts with \`[P6 placeholder]\`; record the kinds it names.`
- Part S row S4, verbatim: `For each string, the log records either the wording you want in its place, or "keep". Until then every one stays a placeholder, and none ships as settled wording.`

**New** (one paragraph, after a blank line):

> **Dated note, <the build commit's date, date -u +%F> (strings group G-VI, `governance/forms/engine/G-VI-THE-HUMANS-WORDINGS-FROM-BLOCK-VI-PREREGISTRATION.md`; appended under this result log, not edited into S4, P7 or T6).** From that piece's merge, three of the strings that rows S4, P7 and T6 read as `[P6 placeholder]` text carry wordings and no mark: the mixed-kinds detail (`engine/src/geoarrow.rs`, `mixed_kinds_detail`, in place of `MIXED_KINDS_DRAFT`) is the human's wording from their sitting answers, block (vi), for a file that declares `["Polygon","Point"]` or `["Polygon","LineString"]` in that order, and the advisor's pattern (ADV-2026-12-18-52 item 2) for any other set that mixes kinds; `UnexpectedEncodingError` (`frontends/shell/src/canvas/decodeBatch.ts`) is the human's two sentences followed by one sentence of the advisor's that lists the five encodings the shell reads (ADV-2026-12-18-52 item 3); and `PickCeilingExceeded` (`frontends/shell/src/canvas/limits.ts`) is the human's two sentences. The Point row refusal for a NaN coordinate already reads in N6's words, from piece `strings-g-n2-n2-to-n6-and-the-extent-row`. The other row refusals of `engine/src/wkb.rs` that P7(c) and T6(d) name keep their `[P6 placeholder]` mark: the human kept their words at the sitting, and lifting the mark is a piece of its own (ADV-2026-12-18-52 item 5). The other strings S4 names are not changed by that piece. So, on a build after that merge, the detail of P7(b) and T6(b) does not start with `[P6 placeholder]`: it is the wording above, after the `geo metadata: ` prefix. None of these wordings is on `release/v0.2`.

Each clause checked against the code:
- "three of the strings … carry wordings and no mark": §0.2 and §8 item 6.
- "in that order": §0.2's fill rule. If open point 1 is ruled the other way, drop these three words.
- NaN in N6's words: `wkb.rs` `PointBuilder::push_wkb`, and PE-4's literal at d274603b.
- "other row refusals … keep their mark": `wkb.rs`' `[P6 placeholder]` literals at d274603b, untouched (§5.2).
- "after the `geo metadata: ` prefix": `error.rs` `Display` and `skp.rs` `error_of`.
- "None … on `release/v0.2`": point 8.

### 4b. The comment of KNOWN-LIMITATIONS item 31
`KNOWN-LIMITATIONS.md`, item 31, the `<!-- … -->` comment under it. Only one sentence of that single-line comment changes. Its history clauses ("… for the mixed-kind detail, a `[P6 placeholder]` the human sights at P6 …", "… also a `[P6 placeholder]`") stay, as records of what each cut put in. The hash pins in the line are at e0a4810d, into other files, and are not touched.

**Old**, verbatim, a sub-line span of the comment's line: `The new operator strings it describes are \`[P6 placeholder]\` text and the human's at P6 (ADR-034 Acceptance item 6).`

**New:**

> Of the operator strings it describes, from strings group G-VI (governance/forms/engine/G-VI-THE-HUMANS-WORDINGS-FROM-BLOCK-VI-PREREGISTRATION.md) the mixed-kind detail is the human's wording at their sitting (block (vi), P7(b) and T6(b)) for a file that declares `["Polygon","Point"]` or `["Polygon","LineString"]`, and the advisor's pattern (ADV-2026-12-18-52 item 2) for any other set that mixes kinds; the empty Point's refusal is N6's wording (ADV-2026-12-18-52 item 1); the refusal for a type outside the readable set is ADR-034 Decision 4's sighted wording; and the `engine/src/wkb.rs` refusals for a row of a type the encoding does not read and for a line with fewer than two positions are still `[P6 placeholder]` text, which the human kept at their sitting (block (vi), P7(c) and T6(d)).

Each clause checked against the code:
- mixed-kind detail: §0.2.
- N6: `wkb.rs` at d274603b, no mark.
- Decision 4's wording: `encoding_for_declared_types`' first `Err`, no mark.
- "still `[P6 placeholder]`": the `WKB geometry type … met` literals and `read_line`'s "a line needs at least 2" literal carry the mark at d274603b.
- The null-geometry refusal (`engine/src/stream.rs`) carries no mark and is not named.

Item 31's visible words are the human's and do not change.

---

## 5. What a reading cannot settle

- **R-1.** deck.gl's own pick-index count behind 16,777,215. There is no `node_modules` in the reader. Settled by reading `encodePickingColor`/`decodePickingColor` in the locked deck.gl after `npm ci`.
- **R-2.** What an operator sees for S1 and S2 in the shipped app, the prefix included. Settled by opening the two walkthrough fixtures in a built app (a later sitting). Test 4 settles the wire.
- **R-3.** Whether any kernel record folder stores an open's refusal text. Grep finds no `.message` use in `kernel/src/session_history.rs` or `kernel/src/recovery.rs`. Settled by a run that opens a mixed-kind file and then reads the record folder.
- **R-4.** Byte equality of every verbatim span here, the cell separator's bytes, and the hashes. Settled by the byte-copy script and `verify:quotes` at the form's commit.
- **R-5.** Whether `clippy -D warnings` passes at the base. Settled by the base run (§6).
- **R-6.** Open branches and PRs that change these lines. Settled by the custodian's listing at the form's commit.
- **R-7.** Whether `verify-test-claims` reads backticked names in `.rs` doc comments. The renamed tests' kept records name the old names. Settled by the run with the node done; point 9's fallback applies.
- **R-8.** Bare line cites elsewhere into `MANUAL-WALKTHROUGH.md` past Part T's result log, or into KNOWN-LIMITATIONS item 31's line, that the note or the edit would shift or break. Settled by `verify-cites` before the gates.
- **R-9.** Line-level moves since d88b47cf, and whether the class-name mentions not in the draft are new. There is no reader at d88b47cf. By symbol and verbatim Old, none of the strings' places moved.

---

## 6. Open points for the advisor

1. **A worded set declared in the other order.** Item 2 says the human's sentences hold "for the two declared sets the human worded". It also says the names go "in the order the file first declares them". So a file declaring `["Point","Polygon"]` renders `This geometry column declares both Point and Polygon. …`: the pattern, not the human's sentence. The form enters the order rule as written (§0.2, D-5). The alternative is the human's order for either declared order, at the cost of the order rule. Which holds is the advisor's to say.
2. **The PLAN node's title** still reads "the three source messages they reword". After item 1 it is two, S4 and S5, with the mixed-kinds pair besides. This is a record fix, for the custodian's commit with the form, not this form's text.

---

**Files read** (whole unless a part is named):
- **Main @ d274603b, rulings and the human's answers:**
  - the draft `state/drafts/2026-12-18-strings-g-vi-…-architect-draft.md`
  - ADV-2026-12-18-52
  - `state/directives/2026-12-06-the-humans-answers-at-the-sitting-block-vi.md`
  - `state/directives/2026-12-16-the-humans-answers-at-the-sitting-of-2026-12-16-r1-and-the-rows-left-of-block-vi.md`
  - ADV-2026-12-06-40
  - `state/directives/2026-12-17-the-humans-message-design-direction-…-a-finishing-pass.md`, lines 15 to 26
- **Model forms:**
  - `governance/forms/protocol/G-AC10-WIRE-REFUSALS-13-TO-20-PREREGISTRATION.md`
  - `governance/forms/frontends/G-AC10-SHELL-WORDINGS-1-TO-4-AND-7-TO-12-PREREGISTRATION.md`: lines 1 to 47 and 300 to 449, and its headings by search
  - the `governance/forms/engine/` and `governance/forms/*/G-*` listings
  - `governance/PLAN.yaml`: the G-VI node, by search
- **Engine:**
  - `engine/src/geoarrow.rs`: lines 60 to 229, and searches
  - `engine/tests/geometry_admission.rs`: lines 300 to 622, and searches
  - searches of `engine/src/error.rs`, `engine/src/dataset.rs`, `engine/src/envelope.rs`, `engine/src/wkb.rs` and `engine/src/stream.rs`
- **Kernel:**
  - `kernel/src/skp.rs`: lines 1140 to 1179, 2250 to 2359, 2420 to 2447 and 2800 to 2859, and searches
  - `kernel/tests/manual_walkthrough_fixtures.rs`: lines 305 to 434
  - `kernel/tests/skp_admission_remediation.rs`: lines 1 to 84, and a search
  - searches of `kernel/tests/watch_support/mod.rs`, `kernel/src/session_history.rs` and `kernel/src/recovery.rs`, and the `open_dataset` counts across `kernel/tests`
- **Shell:**
  - `frontends/shell/src/canvas/decodeBatch.ts`: lines 36 to 75 and 188 to 227
  - `frontends/shell/src/canvas/decodeBatch.test.ts`: lines 176 to 251
  - `frontends/shell/src/canvas/limits.ts` (whole)
  - `frontends/shell/src/canvas/limits.test.ts` (whole)
  - `frontends/shell/src/canvas/WorkingCanvas.wiring.test.tsx`: lines 55 to 79 and 590 to 634
  - `frontends/shell/src/canvas/WorkingCanvas.tsx`: lines 228 to 241, 546 to 575, 1360 to 1399, 1510 to 1584 and 1748 to 1777, and searches
  - `frontends/shell/src/canvas/buildLayers.ts`: lines 436 to 455
  - searches of `frontends/shell/src/streaming/` and `frontends/shell/src-tauri/src/`
  - `frontends/shell/MANUAL-WALKTHROUGH.md`: line 393, lines 1641 to 1667 and 1688 to 1801, and searches
- **Documents and protocol:**
  - `KNOWN-LIMITATIONS.md`: lines 414 to 423, and searches
  - `docs/adr/ADR-034-…md`: lines 90 to 101, and a search
  - a search of `docs/`
  - searches of `protocol/data-plane/src/server.rs` and `protocol/`
- **Searches across the tree:** the Grep counts and matches of report §2.
- **release/v0.2 @ 514f9e11:**
  - `frontends/shell/MANUAL-WALKTHROUGH.md`: lines 1846 to 1871, and searches
  - a search of `KNOWN-LIMITATIONS.md`
  - a search of `frontends/shell/src`
  - the tree-wide Grep counts

REPORT PATH: state/drafts/2026-12-21-strings-g-vi-the-humans-wordings-from-block-vi-form-with-the-twelve-points-architect.md

No call was refused.
