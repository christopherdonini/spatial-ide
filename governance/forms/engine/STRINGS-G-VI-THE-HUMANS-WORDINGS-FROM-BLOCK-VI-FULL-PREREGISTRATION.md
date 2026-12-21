# G-VI: the human's wordings from block (vi) — the mixed-kinds refusal (engine, on the wire), the batch encoding message and the picking-limit message (shell). Full-form preregistration

**PLAN node:** `strings-g-vi-the-humans-wordings-from-block-vi` (lane engine).

**Authority, by id and path; cited by item, never by line, except where a line is named in words.**
- The human's answers, block (vi): `state/directives/2026-12-06-the-humans-answers-at-the-sitting-block-vi.md` ("block (vi)"). P7(b)/T6(b) are its lines 37 to 40; P7(c)/T6(d) are its lines 47 to 51.
- ADV-2026-12-18-52, the draft's twelve points ruled: `state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-52-the-g-vi-forms-twelve-open-points-ruled-main-only-behind-v0-2-and-the-wide-decimal.md` ("the ruling"). The advisor's ruling under the delegation, not the human's words.
- ADV-2026-12-06-40 items 1, 3 and 4: `state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-40-the-strings-pieces-the-seven-groups-and-their-order-span-checks-before-each-form-and-the-twins-after-each-merge.md`.
- ADV-2026-12-18-35 item 3 and ADV-2026-12-07-05 items 2 and 8, by id.
- ADR-034 Decision 7 (`docs/adr/ADR-034-geometry-type-admission-and-geoarrow-encoding-selection.md`).
- ADV-2026-12-21-08: the twelve points taken as entered, the order rule, point 10's two texts as its fences A and B, and the build's first step: `state/directives/2026-12-21-advisor-ruling-adv-2026-12-21-08-g-vi-the-twelve-points-taken-the-order-rule-stands-point-10-in-fences-a-and-b.md`. The advisor's ruling under the delegation, not the human's words. It is always cited by its id, never as "the ruling".

**Grounds:** architecture (ADV-2026-11-18-02 item 2 (b)): one strings group, part of it the engine's message on the wire.

**Drafted by:** the architect agent (Opus 5.5), from its drafts `state/drafts/2026-12-18-strings-g-vi-the-humans-wordings-from-block-vi-form-architect-draft.md` and `state/drafts/2026-12-21-strings-g-vi-the-humans-wordings-from-block-vi-form-with-the-twelve-points-architect.md`, with ADV-2026-12-18-52 and ADV-2026-12-21-08 entered.

**Read at:** main d274603b6d5875df81dde83413f98f32f042f15e and `release/v0.2` 514f9e11f640ec9a53b3dcfa6528020263ee4bed. Every Old, symbol and test name below is as it stands at d274603b.

**Base:** main at this form's commit. Main only: no twin (the ruling, item 8).

**Order** (ADV-2026-12-21-08 item 7): (1) the reviewer alone gates this form, reading fences A and B of ADV-2026-12-21-08 with it; (2) this form is committed; (3) the custodian's span check runs at its commit; (4) the build, whose first step is §0.4. No code before steps 1 to 3.

**Append-only:** after its commit this form changes only by amendments appended to §11.

**Not carried:**
- The NaN string (block (vi) line 49) keeps N6's words as main has them (`engine/src/wkb.rs`, `PointBuilder::push_wkb`). This form does not touch `wkb.rs`, PE-4 or any data-plane terminal (the ruling, item 1).
- The `[P6 placeholder]` mark on the six `wkb.rs` messages the human kept stays. Lifting it is the plan line graded S3, after the tag, which is outside this form (the ruling, item 5).
- No twin on `release/v0.2` (the ruling, item 8).

---

## §0 Disclosure

### 0.1 Conventions
- "Verbatim" marks text copied byte for byte from the named source. Everything else is the architect's words: paraphrase where it reports, proposal where it says what the build does.
- The build worker copies every New into code and tests **by script** from the filed block (vi) and the filed rulings (ADV-2026-12-18-52; fences A and B of ADV-2026-12-21-08), never from this form. Each span below marked verbatim was compared byte for byte with its source by the reviewer's form-gate script, and is pinned here: sha256 of the whole cited lines, LF, at main d274603b6d5875df81dde83413f98f32f042f15e. The decodeBatch class doc's Old is a sub-line span and carries its two lines' hash.
  - `state/directives/2026-12-06-the-humans-answers-at-the-sitting-block-vi.md:37-40 @ d274603b6d5875df81dde83413f98f32f042f15e sha256:5546186d0dda8009c513cbc91ceb7ee41881e8c0ae5b64c9c0c3af9ceb3a0892`
  - `state/directives/2026-12-06-the-humans-answers-at-the-sitting-block-vi.md:38 @ d274603b6d5875df81dde83413f98f32f042f15e sha256:4d4170d43c157f275325443a42105d7c26a5189e2dd9f3dbaf5413a35a9438f8`
  - `state/directives/2026-12-06-the-humans-answers-at-the-sitting-block-vi.md:39 @ d274603b6d5875df81dde83413f98f32f042f15e sha256:c26562d97d8f360483b33a5d2c3e9223d3ef8efd73606955ec23da7ec8b8aa56`
  - `state/directives/2026-12-06-the-humans-answers-at-the-sitting-block-vi.md:47-51 @ d274603b6d5875df81dde83413f98f32f042f15e sha256:49b40aa07efe52fd2540c9ecd5c351dd85f85a8f4f4976a865b5574ed415f2fd`
  - `state/directives/2026-12-06-the-humans-answers-at-the-sitting-block-vi.md:50 @ d274603b6d5875df81dde83413f98f32f042f15e sha256:65b169afea7922042c4b03c1526b3e8cd772d733eeb8f2fbb6ee0c65edbd8024`
  - `state/directives/2026-12-06-the-humans-answers-at-the-sitting-block-vi.md:51 @ d274603b6d5875df81dde83413f98f32f042f15e sha256:fa597a7eb477499bdd0fa6a2fbf4cdee3ac8fcf792815d6227f647b5f6d36a8a`
  - `state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-52-the-g-vi-forms-twelve-open-points-ruled-main-only-behind-v0-2-and-the-wide-decimal.md:12 @ d274603b6d5875df81dde83413f98f32f042f15e sha256:3c273d25fd1e53de8963ec558c2210fb894d39d7d9eb65ab837b988b067b5013`
  - `state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-52-the-g-vi-forms-twelve-open-points-ruled-main-only-behind-v0-2-and-the-wide-decimal.md:18 @ d274603b6d5875df81dde83413f98f32f042f15e sha256:a67b661560851523827187c4876176983562495f945b9cae795fff70d4708f8d`
  - `state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-52-the-g-vi-forms-twelve-open-points-ruled-main-only-behind-v0-2-and-the-wide-decimal.md:28 @ d274603b6d5875df81dde83413f98f32f042f15e sha256:8e212d8783041d3ae858e0a4b77a09a67a835fe77fad4e984115df04d18395d8`
  - `state/directives/2026-12-17-the-humans-message-design-direction-for-map-studio-the-finder-prototype-as-reference-panels-history-command-bar-three-rules-a-finishing-pass.md:20-22 @ d274603b6d5875df81dde83413f98f32f042f15e sha256:9fa7a0b394f516593bfa10c2ffda7b998805c0a880f6501389ea19f5a36f92c9`
  - `engine/src/geoarrow.rs:135-142 @ d274603b6d5875df81dde83413f98f32f042f15e sha256:fc2b758ecdc1979d1ea9645a8a122f7618be4002321c88e392f19248401e954a`
  - `engine/src/geoarrow.rs:162-174 @ d274603b6d5875df81dde83413f98f32f042f15e sha256:3949b7b48a8af8869fb6d778605d5186c72be9ee6c495b3fe0e4b77f09d2c15b`
  - `engine/src/geoarrow.rs:190-191 @ d274603b6d5875df81dde83413f98f32f042f15e sha256:351847bafad9fb5b0be6337465f1bd4ff5776a0d2e96d637fc3e056a165c90cf`
  - `frontends/shell/src/canvas/decodeBatch.ts:51-71 @ d274603b6d5875df81dde83413f98f32f042f15e sha256:85849aa544822874d470f2a966ffaf8ff74a47f367c032c14187368eb8061840`
  - `frontends/shell/src/canvas/decodeBatch.ts:55-56 @ d274603b6d5875df81dde83413f98f32f042f15e sha256:e7ab9917be543558054e398611c359e9c2faef5affe2c270590f1a6a6a5462ec`
  - `frontends/shell/src/canvas/limits.ts:101-109 @ d274603b6d5875df81dde83413f98f32f042f15e sha256:cfe979dc1963a3f4f692a551713b8f1d32598e0aa0f13898af6c0809b2185a04`
  - `kernel/tests/manual_walkthrough_fixtures.rs:318-319 @ d274603b6d5875df81dde83413f98f32f042f15e sha256:7af45c9950fcf5a0cb4f0c0cc19fdb783cb3c07bce47dcac1ade7f363ddc861b`
  - `kernel/tests/manual_walkthrough_fixtures.rs:417-418 @ d274603b6d5875df81dde83413f98f32f042f15e sha256:6a2b7b8a0686d6d7b52009ecb56884db65f2880cc38cd430da5c781e96618329`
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
  - A worded set declared in the other order (`["Point","Polygon"]`, `["LineString","Polygon"]`) renders the pattern, the names in the file's order: `declares both Point and Polygon`, `declares both LineString and Polygon`. This is the advisor's reading, not the human's words (ADV-2026-12-21-08 item 2; D-5).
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
  - No product file on either tree holds the human's sentences. The walkthrough on `release/v0.2` holds them in the result logs of P7(b), P7(c), T6(b) and T6(d) (the ruling, item 7).
- **The custodian's script runs it again at this form's commit.** It names any open branch that changes a line holding these words.
- A place §0.3 does not name is added by a class 9 amendment before any code of it. A branch that changes one of these strings goes to the advisor (ADV-2026-12-06-40 item 4).

### 0.4 The build's first step (ADV-2026-12-21-08 item 6)
- Before any other build work, the worker reads the pick-index count behind `DECKGL_PICK_INDEX_CEILING` (16,777,215). The reading is done in the deck.gl version that the shell's lockfile pins, as installed by `npm ci`, at `encodePickingColor` and `decodePickingColor`. The count is the number of datum indices, counted from 0, that `encodePickingColor` encodes to a colour which `decodePickingColor` decodes back to the same index.
- The worker's record gives the version, the file, the symbols and the count.
- **Stop:** if the count is other than 16,777,215, the build stops at this step. No code is written, and the finding goes to the advisor.

---

## §1 What the piece may and may not claim

**May claim**, once its gates pass:
- the mixed-kinds refusal reads in the human's words for the two sets they worded, and in the advisor's pattern for every other mixed set;
- S4 reads in the human's two sentences followed by the advisor's;
- S5 reads in the human's two sentences;
- no code, field, check or order of checks changed.

**May not claim:**
- that an operator reaches S4 or S5 in ordinary use (D-1);
- that S5's figure holds for any deck.gl other than the one the shell's lockfile pins (§0.4; D-2);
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
| S4 "The map did not draw the batch" | `decodeBatch` throws before any `ResidentBatch` exists. `pushTileBatch` (candidate) and `pushBatch` (baseline) decode before any add, and `adapterWs.ts` ends the stream `SinkPoisoned`. The attribute table's source (`frontends/shell/src/table/tableSource.ts`, `add`) also decodes through `decodeBatch`; there the refused batch is the table's own, which the map never draws (D-8). |
| S4 "because it could not safely interpret its geometry" | The class doc's reason: a batch walked at the wrong nesting depth is misread with no error. |
| S4 (the advisor's) "The shell reads {five}." | `decodeBatch` admits exactly the five `ENCODING_*` values. |
| S5 "This batch contains {n} points and geometry parts in total" | `{n}` is `partCount`: polygon parts, line parts or points. |
| S5 "The map can identify at most 16,777,215 per batch" | `checkPickCeiling` refuses `> DECKGL_PICK_INDEX_CEILING` (16_777_215), once per batch. The deck.gl basis is in the constant's doc (D-2). |
| S5 "so this batch was not drawn" | Baseline (dev only): `ResidentSet.addBatch` refuses before the add, and `WorkingCanvas`' catch returns 0 and reports it. Candidate: `buildLayers` throws inside `render()` before `deck.setProps`. |

- **Round 7 rule.** S1, S2 and S1/2-P state engine facts. S5 states the canvas's own consequence, and so does S4 on the map's two paths. On the table's path S4 states the map's consequence for a batch the table refused (D-8); ordinary use reaches neither path (D-1).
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
- The class doc's last sentence. Old, verbatim: `The text is a P6 placeholder (the human's wording at P6, ADR-034` / ` * Acceptance item 6) and states the shell's own fact only.` New (the architect's words): `Its first two sentences are the human's own wording at their sitting (block (vi), P7(c) and T6(d)); the third, which lists the encodings, is the advisor's (ADV-2026-12-18-52 item 3), not the human's. It states the shell's own fact only. A batch that names no encoding renders \`undefined\` in the first slot. Ordinary use does not reach this message: the engine fixes the encoding at open, and every batch carries it (\`engine/src/envelope.rs\`). The attribute table's source (\`frontends/shell/src/table/tableSource.ts\`) decodes its own stream's batches through this same check, so this message can also be the table's refusal; there the batch is the table's, which the map never draws.`

**`frontends/shell/src/canvas/limits.ts`**
- The constructor renders §0.2 S5.
- The comma helper is module-private.
- A doc above the class (Old: none; New, the architect's words): `/** Both sentences are the human's own wording at their sitting (block (vi), P7(c) and T6(d)). The ceiling is rendered from \`DECKGL_PICK_INDEX_CEILING\` with a comma every three digits, fixed, never the machine's locale (ADV-2026-12-18-52 item 4). Ordinary use does not reach this message: a batch is bounded by the data plane's \`MAX_FRAME_BYTES\` (16 MiB), far below this many parts. On the baseline arm (dev only) \`ResidentSet.addBatch\` refuses the batch before adding it, so it is not drawn, and the message reaches \`onCanvasRefusal\`; on the candidate arm \`buildLayers\` throws inside \`render()\` before any layer update, and the message does not reach \`onCanvasRefusal\`. */`

### 2.3 Test-file comments
**`kernel/tests/manual_walkthrough_fixtures.rs`**

- Change 1. Old, verbatim: `/// \`["Polygon", "Point"]\`, and the open is refused as \`engine.geo_metadata\` with the mixed-kinds` / `/// \`[P6 placeholder]\` detail (ruled in question round 62, item 2). The rows are P-1's points: the`. New: `/// \`["Polygon", "Point"]\`, and the open is refused as \`engine.geo_metadata\` with the mixed-kinds` / `/// detail in the human's words (block (vi), P7(b); strings group G-VI). The rows are P-1's points: the`.
- Change 2. Old, verbatim: `/// refused as \`engine.geo_metadata\` with the mixed-kinds \`[P6 placeholder]\` detail, its span naming` / `/// the kinds present (polygonal and line; question round 63, OPEN-2). The rows are L-1's lines: the`. New: `/// refused as \`engine.geo_metadata\` with the mixed-kinds detail in the human's words (block (vi),` / `/// T6(b); strings group G-VI), naming the kinds present (polygons and lines). The rows are L-1's lines: the`.

### 2.4 Places that stay, each with its reason
- §0.3's places 6, 7, 11, 16 and 17, and the class-name mentions §0.3 lists.
- The rows S4, P7 and T6 are not edited (§2.5).
- `GeometryKind::IN_ORDER` and its doc.
- The first refusal of `encoding_for_declared_types` (decision 4's sighted wording).
- Every `wkb.rs` text.
- `engine/src/error.rs`' `Display`.
- `kernel/src/skp.rs`.

### 2.5 The walkthrough and KNOWN-LIMITATIONS (the ruling, item 10; ADV-2026-12-21-08 items 3 and 4)
- **The dated note is fence A of ADV-2026-12-21-08, unchanged.**
  - Where it goes: it is appended as one paragraph, after a blank line, under Part T's result log in `frontends/shell/MANUAL-WALKTHROUGH.md`, after the line `- **T6:**` and before `## Part U`.
  - The date: the worker fills its date slot with the build commit's date (`date -u +%F`) and changes nothing else.
  - Rows S4, P7 and T6 are not edited.
- **The comment of item 31 takes fence B of ADV-2026-12-21-08.**
  - What changes: in `KNOWN-LIMITATIONS.md`, item 31, the `<!-- … -->` comment under it, the one sentence that begins `The new operator strings it describes are` and ends `(ADR-034 Acceptance item 6).` is replaced by fence B.
  - Nothing else in that line changes. Its history clauses and its hash pins stay.
- Both texts are copied by script from the filed ruling, never from this form (§4.4 (g)).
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
   - `["LineString","Polygon"]`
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
7. **C-K2** (`WorkingCanvas.wiring.test.tsx`, the test "C-K2: a pick ceiling reaches onCanvasRefusal with pick-ceiling, and a vertex ceiling with vertex-ceiling"; titles and recorded-mutation comments unchanged). Its `toContain("24-bit picking ceiling")` on the pick refusal's message becomes a `toContain` of `The map can identify at most 16,777,215 per batch, so this batch was not drawn.`; its `toContain("MAX_RESIDENT_VERTICES")` stays.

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

A script in a file reads block (vi) lines 38, 39, 50 and 51, the ruling's three fenced lines, and fences A and B of ADV-2026-12-21-08. It prints EQUAL or DIFFER with the byte counts for each of these:
- (a) tests 1 and 2's literals and test 4's messages after `geo metadata: `, against lines 38 and 39 after `- `;
- (b) test 3's literals, against the ruling's templates with their slots filled;
- (c) `mixed_kinds_detail`'s fixed spans, against the templates span by span;
- (d) S4's and S5's template literals, span by span, against the cells' sentences 1 and 2 (each cell is cut where its next sentence begins, found by the script) and against the advisor's fenced line;
- (e) tests 5 to 7's literals, with their slot values;
- (f) any `[P6 placeholder]` left in the three product sites;
- (g) the dated note as appended, with its date slot excepted, against fence A of ADV-2026-12-21-08 as filed; and the replacing sentence of item 31's comment against fence B of the same ruling.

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
- D-2: "16,777,215" rests on the count §0.4 reads in the deck.gl that the shell's lockfile pins. Any deck.gl update reopens it.
- D-3: S4 with no `geometry_encoding` key renders `undefined` in `{x}` ("filled as today", the ruling, item 3). Not reached in ordinary use.
- D-4: on the candidate arm, S5 does not reach `onCanvasRefusal`.
- D-5: a worded set declared in the other order (Point before Polygon, or LineString before Polygon) renders the advisor's pattern, with the names in the file's order. This is the advisor's reading, not the human's words (ADV-2026-12-21-08 item 2).
- D-6: `release/v0.2` keeps its Olds. No twin.
- D-7: session logs already written keep the old text.
- D-8: the attribute table's source (`frontends/shell/src/table/tableSource.ts`, `add`) decodes its own stream's batches through `decodeBatch`, so S4 can be the table's refusal. There the human's second sentence of S4 describes a batch the map never draws. The human's sentences are not reworded: the gap is recorded here and in the class doc (§2.2), and goes to the advisor. Not reached in ordinary use (D-1).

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
3. A byte outside a slot that differs from block (vi), from the ruling's fenced lines, or from fences A and B of ADV-2026-12-21-08 (fence A's date slot excepted).
4. The advisor's pattern or sentence presented as the human's. A comment saying more or other than whose words they are.
5. Any change to `wkb.rs`, `engine/src/error.rs`, `kernel/src/skp.rs`, `protocol/`, a code, a field or the admission order.
6. A `[P6 placeholder]` left on S1, S2, S4 or S5, or one lifted from any other string.
7. An edit to a walkthrough row, or to item 31's visible words.
8. A `pub` or exported item added. The comma helper is module-private.
9. A record that calls a `verify-mutation` run an observation of a mutation.
10. An overrun of §7 not recorded as class 8, or §7's line edited to match.
11. A test-text span on an unmerged branch pinned by hash at a branch commit, or named without its commit id.
12. A quote of the human's words marked verbatim that differs from its filed source.

---

## §9 Gates
- **Form gate: the reviewer alone** (the ruling, item 11). It:
  - reads §2.1 at the form's base;
  - reads fences A and B of ADV-2026-12-21-08 with the form (its item 7);
  - checks, by script, the twelve points as entered and every span marked verbatim (its item 1).
- **Span check:** the custodian's script, at this form's commit, before the build.
- **Build gates: the architect's and the reviewer's, both full** (the ruling, item 11). Each:
  - checks every clause of §2.1 against the code that lands;
  - checks §0.4's record, the §4.4 output, the §4.3 records, test 4 against the real `SkpHost::open_dataset`, and §2.2's and §2.3's comments;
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
  - A saved project holds none of them: `ProjectFile` holds the project, the dataset, its lineage and the workspace (the filter, the clauses, the style and the view), and no message (`kernel/src/project/file.rs`).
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

### Amendment 1

Made after both build gates were read, on the advisor's ruling ADV-2026-12-21-22 (`state/directives/2026-12-21-advisor-ruling-adv-2026-12-21-22-g-vi-the-forms-path-in-fences-a-and-b-corrected-fences-a2-and-b2-replace-them.md`); none of it is the human's words. The two gates' reports are filed at `state/consults/gates/2026-12-21-g-vi-the-humans-wordings-from-block-vi-build-gate-architect.md` and `state/consults/gates/2026-12-21-g-vi-the-humans-wordings-from-block-vi-build-gate-reviewer.md`.

1. The finding. Fences A and B of ADV-2026-12-21-08, whose bytes §2.5 and §4.4 (g) bind, name this form by a path at which no file exists. Both build gates found it: the architect as F-A, the reviewer as D-1.
2. The fences. From this amendment, the walkthrough's dated note follows fence A2 of ADV-2026-12-21-22 in place of fence A, and the comment under KNOWN-LIMITATIONS item 31 follows fence B2 in place of fence B. Each differs from the fence it replaces only in that path, which is now this form's own. Wherever this form compares those two texts with fence A or fence B, it compares them with fence A2 or fence B2.
3. The commit. The same build worker replaces the path in both texts in one commit, by script from that ruling. It then runs the byte check again for those two texts against fences A2 and B2. A DIFFER stops the work and goes to the advisor, and the check is not edited. The reviewer gives that commit a narrow read and makes its own comparison.
4. The same commit adds one doc line to `a_polygon_and_linestring_set_is_refused_in_the_humans_words`, beyond the sentence §4.2 adds to its kept record. The words are the architect's, from finding F-B of its build gate report. They are applied with no further gate and listed in the pull request's body (ADV-2026-12-21-22 item 5).

### Amendment 2

Made after the results were seen, on the advisor's ruling ADV-2026-12-21-23 (`state/directives/2026-12-21-advisor-ruling-adv-2026-12-21-23-strings-group-g-vi-the-second-rounds-stop-at-the-mutation-check.md`), beside Amendment 1. It records a deviation with its reason; no line above it is edited.

1. **The check's exit and its lines.**
   - In the second round, after commit ccd65386881ea70a5780a9ae2db1bd86e159f846 (Amendment 1 item 3), `node scripts/plan/verify-mutation.mjs --base 99ac127a2064990b634bd252e4bc71ea26da0b74 --head HEAD` exited 1. The worker predicted 0, from the custodian's brief.
   - The worker stopped there, before the format check and before publishing (`state/consults/gates/2026-12-21-g-vi-the-humans-wordings-from-block-vi-build-worker-report-2.md`).
   - The check's last line, verbatim:

```text
verify:mutation FAIL — 2 of 4 new test(s) have no recorded mutation naming them.
```

   - Above that line the check printed one MISS line for each of two new tests: `every_other_set_that_mixes_kinds_follows_the_advisors_pattern` in the engine's geometry-admission tests, and `a_mixed_kind_open_is_refused_on_the_wire_in_the_humans_words` in the kernel's new mixed-kinds refusal tests.
   - Both MISS lines are quoted whole in the worker's report 2, named above and filed with this amendment, and in its log w-57-mutation.log. They are not repeated here because each names its test's file and line on the branch. One of the two files is not yet on main, and the cite check on main reads each such pair as a cite.

2. **The cause.** The two tests named are new in the first round's commit 3e4356bd54b4713a9acda086ab0b7babf2a8c9a5, not in ccd65386. §4.3 orders each mutation's observation in the report and orders no recorded-mutation comment on the new tests. The check needs a comment naming each new test. No workflow runs the check, and the pull request's checks were green at 3e4356bd.

3. **What ADV-2026-12-21-23 item 2 orders, and what was done.**
   - The same worker made one more commit: a recorded-mutation comment above each of the two tests. Each comment names the first round's mutations that turned that test red, with each one's log. They are comments only, with no assertion or product line changed, laid out inside the check's window of the test's name.
   - Then the mutation check, the cite check, the test-claims check and the format check ran once each. Any exit other than 0 would have stopped the worker.
   - Done at 6b1d7342eae659adf74c8411cab99374ed422e2a and published with ccd65386 (`state/consults/gates/2026-12-21-g-vi-the-humans-wordings-from-block-vi-build-worker-report-3.md`). These are the worker's account. The reviewer resolves them in its narrow read, which covers both commits of the second round and checks, from the first round's logs, that each mutation named above a test was red against it (ADV-2026-12-21-23 item 5).
   - ADV-2026-12-21-23 item 6 places one proposed tooling node on the plan, after the tag.

### Amendment 3 — two test names the form renamed (class 1, a reference and its hash only)

1. governance/forms/engine/STRINGS-G-VI-THE-HUMANS-WORDINGS-FROM-BLOCK-VI-FULL-PREREGISTRATION.md:297 @ 07ee2209b743e50c5b6fbd18aab50b97de9b75c8 sha256:51215da688fc5f814051708596987b4f611114f22159c095cf7030077731523f is superseded: the test it names was renamed by this form's own list, at its item 1, to `a_polygon_and_point_set_is_refused_in_the_humans_words`, in engine/tests/geometry_admission.rs.
2. governance/forms/engine/STRINGS-G-VI-THE-HUMANS-WORDINGS-FROM-BLOCK-VI-FULL-PREREGISTRATION.md:301 @ 07ee2209b743e50c5b6fbd18aab50b97de9b75c8 sha256:a30dc330974e4e9b82379c1e459f28c647e704cfd9e020d86aad53cce4c5fb3a is superseded: the test it names was renamed by this form's own list, at its item 2, to `a_polygon_and_linestring_set_is_refused_in_the_humans_words`, in engine/tests/geometry_admission.rs.
