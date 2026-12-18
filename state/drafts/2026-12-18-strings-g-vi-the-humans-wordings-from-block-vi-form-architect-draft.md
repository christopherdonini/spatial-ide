**A draft, not a form and not gate evidence:** the architect's draft of the full form for strings group G-VI, the human's wordings from block (vi), which ADV-2026-12-18-35 item 3 orders, by reading alone, at main d88b47cf and release/v0.2 728a6fbe in two reader worktrees. It goes to the advisor before any form is committed; its open points are the advisor's, and what cannot be told goes to the human as one question in the advisor's words.
*Custodian's filing note (2026-12-18): the architect's hand-back, whole, as it arrived (32121 bytes, sha256 a9159a979c1d40cbdc819dfc491ffd9e182636f34e01da2b1405db04e3a4ba8a); a fresh architect, ad0f7fcba6e6d04bd, claude-opus-5-5 alone by the facts script, with no call on the main checkout. No pull request was open at the brief's writing (gh).*

---

G-VI FORM DRAFTED AT d88b47cf: strings 5; splits told 4, not told 1; places of old words on main 16, on release/v0.2 15, not the string's own test 9; files 13; lines about 240; tests 8; mutations 7; wire text changes yes; posture (a) unchanged (b) unchanged (c) unchanged (d) reaches; open points 12

Read at: main d88b47cf2ef880ce85b87e45f9ad9de38285a507 (D:/wt/read-main-d88b47cf) and release/v0.2 728a6fbe47d19fb21bea694fc8aff7cdf1886c32 (D:/wt/read-v02-728a6fbe), both as the brief names them. I ran no git command to confirm either commit. Every "verbatim" span below is copied from what the Read tool showed me. The build's byte-copy script is what proves a byte claim (round 15 (c): the tool's own commit is not known to me).

Words of the human are named "the human's". Everything else is my own (the architect's) words: paraphrase where I report something, and a proposal where I say what the build does.

---

## 1. The strings

The source is the human's filed answers, `state/directives/2026-12-06-the-humans-answers-at-the-sitting-block-vi.md`, called "block (vi)" below. P7(c)/T6(d) is a two-column table. The filing note says its spacing is as the copy holds it. Each cell below is the text after the column separator. The build script must find the separator's bytes itself (§5, R-5).

**S1. Mixed kinds, Polygon and Point (P7(b)).**
- The human's line, verbatim (block (vi), line 38): `- This geometry column declares both Polygon and Point. This version cannot read polygons and points from the same column.`
- **String:** both sentences after `- `. **Reason:** line 40 (below). **Split: told.**
- **Place:** `engine/src/geoarrow.rs`, `mixed_kinds_detail` (built from `MIXED_KINDS_DRAFT` and `MIXED_KINDS_SPAN`). It is reached from `encoding_for_declared_types`, its last `else` arm, as `EngineError::GeoMetadata`. On the wire that is `engine.geo_metadata` with no fields (`kernel/src/skp.rs`, the error-code table's `GeoMetadata` arm).
- **Old, verbatim:**
  ```text
  const MIXED_KINDS_DRAFT: &str = "geometry_types [<declared list>] mix polygonal and point types; this engine reads one kind per geometry column";
  ```
  ```text
      format!(
          "[P6 placeholder] {}",
          MIXED_KINDS_DRAFT
              .replace(MIXED_KINDS_SPAN, &join_phrase(&present))
              .replace("[<declared list>]", &format!("{types:?}"))
      )
  ```
- The message on the wire today, by my reading of `impl Display for EngineError`: `geo metadata: ` followed by that detail.

**S2. Mixed kinds, Polygon and LineString (T6(b)).**
- The human's line, verbatim (block (vi), line 39): `- This geometry column declares both Polygon and LineString. This version cannot read polygons and lines from the same column.`
- **String:** both sentences. **Reason:** line 40. **Split: told.**
- **Place and Old:** as S1. The span `polygonal and point` is replaced at run time by `polygonal and line`.
- **The reason for S1 and S2**, verbatim (block (vi), line 40): `For T6(b), the kinds named by the current refusal are “polygonal and line types.” I prefer the replacements because they say exactly which combination failed without implying that every pair of geometry types is forbidden.`
- The evidence-reader's table agrees that line 40 is a reason.

**S3. A Point with a NaN coordinate (P7(c)/T6(d)).**
- The human's cell, verbatim (block (vi), line 49): `Use the N6 correction: A Point with a NaN coordinate was encountered. WKB writes an empty Point with NaN coordinates. One NaN is enough to trigger the error; it does not prove the point was empty.`
- **Split: NOT told.** Three readings, for the advisor (open point 1):
  - (R-a) The string is `A Point with a NaN coordinate was encountered. WKB writes an empty Point with NaN coordinates.` The third sentence is the reason, and `Use the N6 correction:` is an instruction.
  - (R-b) The string is all three sentences after the colon.
  - (R-c) `Use the N6 correction` is the instruction, and N6 as main already holds it is the string, so this string does not change. The words that follow would then be the human's rendering of N6. Since the sitting, G-N2 (PR 421, node done) has put N6's New on main, and its twin (PR 424) has put it on release/v0.2. At the sitting the build still showed the pre-N6 placeholder.
- **Place:** `engine/src/wkb.rs`, `PointBuilder::push_wkb`, the `x.is_nan() || y.is_nan()` branch. It is `EngineError::Wkb`, shown as `wkb: {d}`, with the code `engine.wkb`. `skp::terminal_detail_of` carries it into the data-plane terminal's detail string.
- **Old, verbatim:**
  ```text
              return Err(EngineError::Wkb(
                  "a Point with a NaN coordinate was met (WKB writes an empty Point with NaN coordinates)".into(),
              ));
  ```

**S4. Batch encoding mismatch (P7(c)/T6(d)).**
- The human's cell, verbatim (block (vi), line 50): `This batch reports geometry encoding {x}; the file was opened with encoding {y}. The map did not draw the batch because it could not safely interpret its geometry. Keep the supported encodings in the technical detail.`
- **String:** sentences 1 and 2. **Sentence 3** is an instruction, neither string nor reason. **Split: told.** Where sentence 3 can land is open point 3.
- **Place:** `frontends/shell/src/canvas/decodeBatch.ts`, the `UnexpectedEncodingError` constructor. It is shell-local, not on the wire. P7(c) and T6(d) name this symbol. The engine's own `EncodingMismatch` (`encoding mismatch: claimed …`) is a different message and is not this string.
- **Old, verbatim:**
  ```text
      super(
        `[P6 placeholder] batch schema names geometry encoding ${JSON.stringify(batchEncoding)}; this open's ` +
          `encoding is ${JSON.stringify(expectedEncoding)}, and the shell reads ${ENCODING_POLYGON}, ` +
          `${ENCODING_MULTIPOLYGON}, ${ENCODING_POINT}, ${ENCODING_LINESTRING} and ` +
          `${ENCODING_MULTILINESTRING} -- refusing rather than walking the batch at a guessed nesting depth`
      );
  ```

**S5. Picking limit (P7(c)/T6(d)).**
- The human's cell, verbatim (block (vi), line 51): `This batch contains {n} points and geometry parts in total. The map can identify at most 16,777,215 per batch, so this batch was not drawn. This makes clear that the batch, not necessarily the entire file, was refused.`
- **String:** sentences 1 and 2. **Reason:** sentence 3. **Split: told by ruling.** ADV-2026-12-07-06 item 14, verbatim: "For the picking-limit message the last sentence of the cell is taken as the reason, not the string; G-VI's draft says so, and it is in the one question that goes back to the human if they must be asked anything."
- **Place:** `frontends/shell/src/canvas/limits.ts`, the `PickCeilingExceeded` constructor, thrown by `checkPickCeiling`. Shell-local.
- **Old, verbatim:**
  ```text
      super(
        `[P6 placeholder] batch has ${pickOrdinalCount} pick ordinals (polygon parts, line parts or points), above the declared ` +
          `24-bit picking ceiling of ${DECKGL_PICK_INDEX_CEILING} (ADR-010 rule 6) -- refused, not rendered`
      );
  ```

**Each clause checked against the code at d88b47cf (paraphrase).**
- **S1 and S2.**
  - "declares both Polygon and Point/LineString": true for the two walkthrough fixtures. Their declared sets are exactly `["Polygon","Point"]` and `["Polygon","LineString"]` (`kernel/tests/manual_walkthrough_fixtures.rs`, `generate_the_declared_polygon_and_point_fixture` and `generate_the_declared_polygon_and_linestring_fixture`).
  - "cannot read polygons and points/lines from the same column": true. `encoding_for_declared_types` refuses every set whose members span more than one `GeometryKind`.
  - The code also refuses sets the human did not word: point with line; all three kinds; sets of three or more members; MultiPolygon or MultiLineString members; names in another case. `engine/tests/geometry_admission.rs` A-L2 exercises each of these (open point 2).
- **S3.**
  - "A Point with a NaN coordinate was encountered": true (the `||` test).
  - "WKB writes an empty Point with NaN coordinates": cannot say from the code. It is a WKB convention, G-N2's declared gap D-2.
  - "One NaN is enough to trigger the error": true (`||`).
  - "it does not prove the point was empty": true of the test's logic. This clause is in the string only under R-b.
- **S4.**
  - `{x}` is `batchEncoding`, the batch's `geometry_encoding` metadata. When the key is missing, today's fill renders `undefined` (open point 3).
  - `{y}` is `expectedEncoding`, the open's `describe.geometry.encoding`: true.
  - "did not draw the batch": true. `decodeBatch` throws before any layer is built. `pushBatch` re-throws. `adapterWs.ts` turns it into a `SinkPoisoned` terminal and sends a cancel. The string does not say that the stream stops; that is an omission, not an untruth.
  - "because it could not safely interpret its geometry": the shell's own reason, true.
  - Ordinary use does not reach S4: the engine fixes the encoding at open.
- **S5.**
  - `{n}` is `partCount`: polygon parts, points or line parts. "points and geometry parts" is true as their union.
  - "at most 16,777,215 per batch": `DECKGL_PICK_INDEX_CEILING` is `16_777_215`, and the check is `>`, once per batch. Behind it stands deck.gl's own count, which only a read of deck.gl can settle (§5, R-1).
  - "so this batch was not drawn": true on the baseline arm (`WorkingCanvas` `pushBatch`'s catch returns 0, and `handleCanvasCeilingRefusal` cancels the stream). The baseline arm is dev-only.
  - On the candidate arm (the default), `pushTileBatch` never throws it. Only `buildLayers` (called from `render()`) does, and then no layer update happens. The message does not reach `onCanvasRefusal` there.
  - Ordinary use cannot reach S5 at all. A batch is bounded by `MAX_FRAME_BYTES`, 16 MiB (`protocol/data-plane/src/server.rs`), far below 16,777,215 parts. Under the wording-blocks rule this does not block; it is named in S5's source comment.
- **Round 7, "Engine messages state engine facts; owners state consequences":**
  - S1, S2 and S3 state engine facts.
  - S4 and S5 state the canvas owner's own consequence ("not drawn").
  - No defect.

## 2. What they keep (unchanged by this form)

**The GeometryCollection sentence (P7(a)/T6(a), "keep").** `engine/src/geoarrow.rs`, `encoding_for_declared_types`, the first `Err`. It renders `readable_set_phrase()`, unmarked. Unchanged.

**The six source messages (block (vi) line 47).** All are in `engine/src/wkb.rs`:
1. **EWKB flags:**
   - `PointBuilder::push_wkb`;
   - `LineStringBuilder::decode`;
   - `MultiLineStringBuilder::decode` (type code, and a part's "carries EWKB flags").
2. **Unexpected WKB type:**
   - `PointBuilder::push_wkb` (a type other than 1);
   - `LineStringBuilder::decode` (a type other than 2);
   - `MultiLineStringBuilder::decode`'s `other` arm.
3. **Trailing bytes:** the same three builders ("after the point", "after the linestring", "after the geometry").
4. **Minimum two positions:** `read_line` ("… a line needs at least 2").
5. **Zero parts:** `MultiLineStringBuilder::decode` ("MultiLineString with zero parts").
6. **Wrong part type:** `MultiLineStringBuilder::decode` ("… a part must be WKB type 2 (LineString)").

The form changes none of these, and none of their `[P6 placeholder]` marks (open point 5). The same classes of message in `MultiPolygonBuilder::push_wkb` are not named by P7(c) or T6(d), and this form does not touch them.

**W11** belongs to G-N2: `governance/forms/frontends/G-N2-N2-TO-N6-AND-THE-EXTENT-ROW-PREREGISTRATION.md` and node `strings-g-n2-n2-to-n6-and-the-extent-row` (done, PR 421), with its twin (done, PR 424). N2 went to its own piece (`strings-n2-the-ask-while-an-export-runs`, done, PR 443). G-VI carries none of W11.

## 3. Span check (ADV-2026-12-06-40 item 3)

Method: Grep over each tree, leaving out `state/`, `governance/`, `site/` and `spikes/` (named separately where they matter). Search terms: `mix polygonal`, `one kind per geometry column`, `MIXED_KINDS`, `mixed-kinds`, `NaN coordinate`, `names geometry encoding`, `guessed nesting depth`, `pick ordinals (`, `24-bit picking ceiling`, `refused, not rendered`, `UnexpectedEncodingError`, `PickCeilingExceeded`. The custodian's script must run this check again at the form's commit.

**main, 16 places.** Marked **[product]** for the string's own site, **[own test]** for its own test, and **[other]** for everything else.

*S1 and S2 (one Old):*
1. [product] `engine/src/geoarrow.rs`: `MIXED_KINDS_DRAFT`, `MIXED_KINDS_SPAN`, `mixed_kinds_detail`, `GeometryKind::label`, and the docs of `encoding_for_declared_types`.
2. [own test] `engine/tests/geometry_admission.rs`:
   - `a_set_that_mixes_kinds_is_refused_with_the_rulings_placeholder_detail` (A-P2), its `RULED` constant;
   - `a_set_that_mixes_kinds_names_the_kinds_present_in_the_ruled_order` (A-L2), its `RULED` constant;
   - the docs of A-P1 and A-L1 (comments).
3. [other] `kernel/tests/manual_walkthrough_fixtures.rs`: the doc comments of the two mixed-kind fixture generators ("the mixed-kinds `[P6 placeholder]` detail"). They become untrue. Change them.
4. [other] `frontends/shell/MANUAL-WALKTHROUGH.md`:
   - row P7 (b), and (c) naming `MIXED_KINDS_DRAFT`;
   - row T6 (b), and (d);
   - the dated note under the P7 result log ("the new `[P6 placeholder]` strings").
   - P7(b)'s and T6(b)'s expected text ("starts with `[P6 placeholder]`") becomes untrue for a later sitting. Old/New go to the advisor (open point 10).
5. [other] `KNOWN-LIMITATIONS.md` item 31.
   - The visible sentence ("its own detail naming the kinds present: this build reads one kind per geometry column") stays true for S1 and S2. For the other sets it depends on open point 2.
   - Its comment calls the detail a `[P6 placeholder]` and says "The new operator strings it describes are `[P6 placeholder]` text". That becomes partly untrue. Old/New go to the advisor.

*S3:*

6. [product and own test] `engine/src/wkb.rs`: the literal, the comment above it, and the test module's `a_point_with_a_nan_in_either_coordinate_is_refused` (PE-4).
7. [other] walkthrough P7(c) ("a NaN coordinate"). It names a sight and stays, as G-N2 §2.6 read it.
   - Near match, named: KL item 31's "An empty Point (WKB's NaN coordinates)" is the human's KL wording, not N6, and stays true under every reading.

*S4:*

8. [product] `frontends/shell/src/canvas/decodeBatch.ts`: the constructor, and the class doc ("The text is a P6 placeholder …"), which becomes untrue.
9. [own test] `frontends/shell/src/canvas/decodeBatch.test.ts`, SH-2: `toMatch(/^\[P6 placeholder\]/)` and `toContain(read) // names all five`. The second depends on open point 3.
10. [other] `frontends/shell/src/canvas/WorkingCanvas.tsx`, the `geometryEncoding` prop doc ("rather than walking it at a guessed nesting depth"). It describes the check and stays true.
11. [other] walkthrough rows S4, P7(c) and T6(d), naming `UnexpectedEncodingError`. They name sights and stay.

*S5:*

12. [product] `frontends/shell/src/canvas/limits.ts`: the constructor.
13. [own test] `frontends/shell/src/canvas/limits.test.ts`, "PickCeilingExceeded names the ceiling in its message": `toContain(String(DECKGL_PICK_INDEX_CEILING))`, that is `16777215`. It fails if the New renders `16,777,215`.
14. **[other, a test matching on the old text, must change]** `frontends/shell/src/canvas/WorkingCanvas.wiring.test.tsx`, C-K2, verbatim:
    `    expect(onCanvasRefusal.mock.calls[0][1], "the message is the class's own").toContain("24-bit picking ceiling");`
15. [other] walkthrough rows S4, P7(c) and T6(d), naming `PickCeilingExceeded`. They stay.
16. [other] `frontends/shell/CANCELLATION-FACTS.md`, the quoted "24-bit picking ceiling declared". It quotes ADR-010, not the string, and stays.

Also named, and unchanged:
- `docs/adr/ADR-034…` Decision 7 (accepted, immutable; open point 12);
- `buildLayers.ts`'s "16,777,215 by construction" comment;
- `App.test.ts`'s ceiling tests (they match a vertex message, not S5);
- `buildLayers.test.ts` and `residentSet.test.ts` (class only).

No e2e suite under `frontends/shell/e2e/`, no fixture under `protocol/`, and no `SKP-V0.md` passage holds any Old. No shell product code matches on any of these texts (`engine.geo_metadata` and `engine.wkb` have no special case in `frontends/shell/src`).

**release/v0.2 at 728a6fbe, 15 places.**
- The same symbols and files as main's places 1 to 13 and 15 to 16. KL item 31 is in the same file.
- No C-K2: `WorkingCanvas.wiring.test.tsx` exists there without the `24-bit picking ceiling` match.
- `wkb.rs` there already holds N6's New (from the G-N2 twin).
- **Also on the branch:** its `MANUAL-WALKTHROUGH.md` holds the human's new sentences, S1 to S5 and the reasons, byte-copied into the result logs of P7(b), P7(c), T6(b) and T6(d), twice over. These are New words, not Old (open point 7).

**Not the string's own test: 9 on main.** These are places 3, 4, 5, 7, 10, 11, 14, 15 and 16. Only place 14 is code or a test that matches on the old text, and the form changes it. The form changes places 3 and 5's comment, and brings 4 and 5 to the advisor as Old/New. Places 7, 10, 11, 15 and 16 stay, each named.

**Unsaid:** I cannot list branches or PRs, so which open branch changes a line holding these words is not covered (§5, R-6).

## 4. The form, as a draft

- **Path:** `governance/forms/engine/G-VI-THE-HUMANS-WORDINGS-FROM-BLOCK-VI-PREREGISTRATION.md`. The node `strings-g-vi-the-humans-wordings-from-block-vi` is in the engine lane.
- **Base:** main at the form's commit. No twin (ADV-2026-12-18-35 item 3).
- **Order:** the form is committed after the advisor's word; then the custodian's span check at that commit; then the form gate; then the build.

**Scope, 13 files (11 under R-c, which drops 3 and 7):**
1. `engine/src/geoarrow.rs`: the S1/S2 text in place of the draft and span mechanism, with its docs.
2. `engine/tests/geometry_admission.rs`: A-P2 and A-L2.
3. `engine/src/wkb.rs`: S3's literal, its comment and PE-4. Under R-a or R-b only.
4. `kernel/tests/manual_walkthrough_fixtures.rs`: two doc comments.
5. `kernel/tests/<new>.rs`: the end-to-end test for S1/S2. I name no file; the form names it.
6. `kernel/tests/<existing data-plane terminal test file>.rs`: the S3 terminal test. My guess is `typed_terminal_codes.rs`, which I have not read; the form names the file it checks. Under R-a or R-b only.
7. `frontends/shell/src/canvas/decodeBatch.ts`.
8. `frontends/shell/src/canvas/decodeBatch.test.ts`.
9. `frontends/shell/src/canvas/limits.ts`.
10. `frontends/shell/src/canvas/limits.test.ts`.
11. `frontends/shell/src/canvas/WorkingCanvas.wiring.test.tsx`.
12. `KNOWN-LIMITATIONS.md`: item 31's comment, if the advisor rules it.
13. `frontends/shell/MANUAL-WALKTHROUGH.md`: a dated note under P7 and T6, if the advisor rules it. The rows themselves are not edited.

Not changed: `SKP-V0.md`, every fixture, `protocol/data-plane/`, and any version literal (a `message` is not a field; §4 item 13).

**Lines:** about 240 (ins + del). Engine about 110, kernel about 70, shell about 50, documents about 10. Proposed ceiling: 300 lines over 15 files. An overrun is class 8, and the §7 line is never edited to match.

**Tests (8; 6 under R-c):**
1. `a_polygon_and_point_set_is_refused_in_the_humans_words`. It replaces A-P2; the name choice is open point 9. It opens through `Dataset::open` and asserts that the detail equals S1, and the Display equals `geo metadata: ` followed by S1.
2. `a_polygon_and_linestring_set_is_refused_in_the_humans_words`. It replaces A-L2, and covers the other sets as the advisor rules on open point 2.
3. PE-4 `a_point_with_a_nan_in_either_coordinate_is_refused`: `assert_eq!` against S3's New. Under R-a or R-b.
4. Kernel, new: `a_mixed_kind_open_is_refused_on_the_wire_in_the_humans_words`. It covers the engine→kernel→SKP seam from the real shape: `SkpHost::open_dataset` on files written with the two fixtures' declared sets, asserting `SkpError` whole (code `engine.geo_metadata`, `message`, no fields).
5. Kernel, new: `a_nan_point_row_ends_the_stream_with_the_humans_words_in_the_terminal_detail`. It asserts `engine.wkb: wkb: ` followed by S3's New. Under R-a or R-b.
6. SH-2: one equality with S4's New for the multipolygon-under-polygon case.
7. limits "PickCeilingExceeded names the ceiling in its message": an equality with S5's New, and `16,777,215` pinned.
8. C-K2: its `toContain` becomes S5's New span.

The byte check: a script reads block (vi) lines 38, 39 and 49 to 51 and takes each string span as the advisor rules it. It compares, printing EQUAL or DIFFER with byte counts, the product literals (format strings span by span) and every test literal. Nothing is typed by hand.

**Mutations (7), each observed at the build commit.** A `verify-mutation` run is never called an observation (Round 25 item 2).
- M-1: Polygon with Point gives the Old detail. Tests 1 and 4 fail.
- M-2: Polygon with LineString gives S1's kind words. Tests 2 and 4 fail.
- M-3: the `geo metadata: ` prefix dropped. Test 4 fails.
- M-4: S3 restored to N6. Tests 3 and 5 fail (R-a or R-b).
- M-5: S4's Old restored. Test 6 fails.
- M-6: S5's Old restored. Tests 7 and 8 fail.
- M-7: S5's ceiling rendered without grouping. Test 7 fails.

**Runs before the commit:**
- The engine tests (`geometry_admission`, the `wkb` unit tests) and the kernel tests named above;
- Vitest on the three canvas test files, and the shell's typecheck;
- `cargo fmt --check`;
- clippy read against the base, as the AC10 wire form's Amendments 3 and 4 read it (four logs);
- the byte-check script;
- the seven mutations;
- `verify-cites`, `verify:quotes` and `verify-test-claims`, with the node done first.

**Runs after the commit:** CI green at the head the gates read; the span check at the form's commit, before the build; the paths check before the merge request.

**Budget:** 180 worker-minutes.

**Gates:** the full form. The form gate is as the advisor rules (open point 11; precedent: the reviewer alone, ADV-2026-12-15-07 item 21). Both build gates, the architect's and the reviewer's, since S1, S2 and S3 are engine messages.

**The three rules,** verbatim, lines 20 to 22 of `state/directives/2026-12-17-the-humans-message-design-direction-for-map-studio-the-finder-prototype-as-reference-panels-history-command-bar-three-rules-a-finishing-pass.md`:
```text
- An operation says which records it will use, and how many when that is known, beside its button.
- Scrolling never changes a control that is not open.
- Opening a tool never moves the map.
```
1. **Not touched.** Only the text of two shell error classes changes. No operation, button or count changes.
2. **Not touched.** No scroll handler or control changes.
3. **Not touched.** No tool or camera code changes.

**Posture:**
- (a) **docs/09: changes nothing.** S1 and S2's slots can only hold declared names that `kind_of` matched to a readable name, ignoring ASCII case, so no file-controlled text beyond the five names reaches the message. S4 keeps `JSON.stringify`. S5 is a number. S3 has no slot.
- (b) **Data-plane admission, ADR-019 and ADR-020: changes nothing.** S3's text rides the terminal's existing detail string with no schema change, and `protocol/data-plane/` has an empty diff.
- (c) **The page's calls, commands and `capabilities/`: changes nothing.**
- (d) **Integration binary: reaches.** The engine's changed sources compile into the shell app (Tauri) and the kernel's binaries, and into the engine and kernel test binaries this piece changes.

**Wire:**
- S1 and S2 change the `message` of the SKP `engine.geo_metadata` refusal of a dataset open. No fixture holds it.
- Under R-a or R-b, S3 changes the data-plane terminal detail `engine.wkb: wkb: …`.
- S4 and S5 are shell-local. They reach the Console, the condition and the session log.
- **A saved project holds none of them.** `ProjectFile` (`kernel/src/project/file.rs`) is the dataset, lineage, filter, clauses, style and view.
- **A bundle holds none of them.** A mixed set never opens, and a point dataset is refused at publish before any row is read.
- Session logs already on disk keep the old text as written. The publish audit log records publish outcomes only.
- Whether a recovery record holds refusal text is not settled by reading (§5, R-3).

## 5. What a reading cannot settle

- **R-1.** deck.gl's exact pick-index count behind "16,777,215". No `node_modules` exist in the reader. Settled by reading `encodePickingColor`/`decodePickingColor` in the locked deck.gl version in a worktree after `npm ci`.
- **R-2.** What an operator sees for S1 to S3 in the shipped app (the prefix included). Settled by opening the two walkthrough fixtures and a NaN-row point file in a built app, or by the next sitting. S4 and S5 are not reachable in ordinary use; the unit tests settle them.
- **R-3.** Whether `kernel/src/session_history.rs` or `recovery.rs` stores an open's refusal text. Settled by reading those files, or by a run that opens a mixed-kind file and then reads the record folder.
- **R-4.** The bytes of the cell separator in block (vi)'s table, and the byte-equality of every verbatim span above. Settled by the build's byte-check script.
- **R-5.** The clippy baseline at the form's base. Settled by the four-log run.
- **R-6.** Open branches and PRs that change a line holding these words. Settled by the custodian's branch and PR listing at the form's commit.

## 6. Open points for the advisor

1. **S3's split is not told.** The readings are R-a, R-b and R-c (§1). By ADV-2026-12-18-35 item 3 it goes to the human as one question.
2. **S1 and S2 word two declared sets only.** The code also refuses point with line, all three kinds, three or more members, Multi\* members and other cases. Three ways to read this:
   - (i) a template filled with the declared names and the human's kind nouns;
   - (ii) the human's sentences only for exactly `["Polygon","Point"]` and `["Polygon","LineString"]`, with every other set keeping today's placeholder;
   - (iii) a wording from the human for the other sets.

   Inside (i): the declared order versus a fixed order, and the noun for MultiPolygon and MultiLineString.
3. **S4's sentence 3 has no place in today's code.** A data-plane terminal becomes `{code: "stream-failed", message, fields: []}` (`formatTerminalRefusal`), and `UnexpectedEncodingError` has no detail. Three readings:
   - (i) a detail added. That is a code change beyond a string, touching `adapterWs.ts`/`formatTerminalRefusal.ts`.
   - (ii) the list stays in the message;
   - (iii) the list goes to the session log only.

   Also open: how `{x}` and `{y}` are filled (quoted as today, or bare), and the missing-key fill, which renders `undefined` today. SH-2's "names all five" assertion follows the choice.
4. **S5: `16,777,215` as a literal, or rendered from `DECKGL_PICK_INDEX_CEILING` with fixed grouping.** The not-drawn clause rests on the dev-only baseline arm, and ordinary use cannot reach S5 (§1). It is named in the source comment, and the advisor confirms.
5. **Whether "keep" lifts `[P6 placeholder]` from the six kept messages.** The walkthrough rows say every string stays a placeholder until the human gives a wording or "keep". ADV-2026-12-07-05 item 2 says they stay as they are. This form changes none of them.
6. **The prefixes `geo metadata: ` and `wkb: ` stay.** This is the form's reading, following ADR-034's reading of decision 4's wording. The human's sentences replace the detail only.
7. **ADV-2026-12-18-35 item 3's search sentence.** It says neither main nor `release/v0.2` holds the human's sentences. By my search, `release/v0.2`'s `MANUAL-WALKTHROUGH.md` holds them in four result-log entries. No product file holds them.
8. **ADV-2026-12-07-05 item 8 and ADV-2026-12-18-35 item 3 both speak to v0.2's strings from block (vi).** Item 8 says the human is asked once, at this draft. Item 3 says v0.2 ships as it is and a twin needs the human's naming. Which one shapes the question to the human is the advisor's to say.
9. **Renaming A-P2 and A-L2.** Their names say "placeholder" and "ruled order", and points and lines forms may name them in backticks (`verify-test-claims`). Rename, or keep the names with the claims pinned.
10. **Old/New words.** The walkthrough's P7 and T6 expected texts (a dated note, not a row edit) and KL item 31's comment need Old/New under ADV-2026-12-06-40 item 3. Are they drafted now or at the form's commit?
11. **The form gate:** the reviewer alone, or both.
12. **ADR-034 Decision 7** reads "The text states engine facts only: the declared types and the readable set", and its last bullet covers a mixed-kinds set. S1 and S2 name two declared types and no readable set. Round 62's draft already left out the readable set. Is the ADR read as binding the mixed-kinds text? The ADR is not edited either way.

---

**Files read (whole unless a part is named):**
- **Rulings and the human's answers:**
  - `state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-35-…-104-and-105.md`
  - `state/directives/2026-12-07-advisor-ruling-adv-2026-12-07-05-…-g-vi-and-one-table.md`
  - `state/directives/2026-12-07-advisor-ruling-adv-2026-12-07-06-…-marks-on-block-vi.md`
  - `state/directives/2026-12-06-the-humans-answers-at-the-sitting-block-vi.md`
  - `state/directives/2026-12-16-the-humans-answers-at-the-sitting-of-2026-12-16-r1-and-the-rows-left-of-block-vi.md`
  - `state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-40-…-twins-after-each-merge.md`
  - `state/consults/2026-12-07-block-vi-answers-table-evidence-reader.md`
  - `state/directives/2026-12-17-the-humans-message-design-direction-…-a-finishing-pass.md` (lines 1 to 29)
- **Model forms:**
  - `governance/forms/protocol/G-AC10-WIRE-REFUSALS-13-TO-20-PREREGISTRATION.md`
  - `governance/forms/frontends/G-AC10-SHELL-WORDINGS-1-TO-4-AND-7-TO-12-PREREGISTRATION.md` (header to §1)
  - `governance/forms/frontends/G-N2-N2-TO-N6-AND-THE-EXTENT-ROW-PREREGISTRATION.md` (N6 passages, by search)
- **Main, documents:**
  - `frontends/shell/MANUAL-WALKTHROUGH.md`: rows S4, P7 and T6, the P7 dated note, and the fixture-table lines
  - `KNOWN-LIMITATIONS.md`: item 31 and its comment, and search hits
  - `docs/adr/ADR-034-…md`: lines 30 to 104, and search
  - `governance/PLAN.yaml`: the G-N2 and G-VI nodes, by search
- **Main, engine:**
  - `engine/src/geoarrow.rs`: lines 1 to 330
  - `engine/src/wkb.rs`: lines 1 to 510, 985 to 1014 and 1040 to 1084
  - `engine/src/error.rs`: search
  - `engine/tests/geometry_admission.rs`: lines 60 to 622
- **Main, kernel:**
  - `kernel/src/skp.rs`: lines 2270 to 2390
  - `kernel/tests/manual_walkthrough_fixtures.rs`: lines 300 to 460
  - `kernel/src/project/file.rs`: search
- **Main, shell:**
  - `frontends/shell/src/canvas/decodeBatch.ts`: lines 1 to 240
  - `frontends/shell/src/canvas/decodeBatch.test.ts`: lines 178 to 249
  - `frontends/shell/src/canvas/limits.ts`: whole
  - `frontends/shell/src/canvas/limits.test.ts`: whole
  - `frontends/shell/src/canvas/WorkingCanvas.tsx`: lines 110 to 244, 546 to 555, 1360 to 1397 and 1500 to 1579
  - `frontends/shell/src/canvas/WorkingCanvas.wiring.test.tsx`: lines 595 to 634
  - `frontends/shell/src/canvas/buildLayers.ts`: lines 425 to 464
  - `frontends/shell/src/App.tsx`: lines 640 to 709
  - `frontends/shell/src/App.test.ts`: lines 548 to 587
  - `frontends/shell/src/streaming/adapterWs.ts`: lines 55 to 144
  - `frontends/shell/src/streaming/formatTerminalRefusal.ts`: search with context
- **Main, protocol:** `protocol/data-plane/src/server.rs`: search
- **release/v0.2:**
  - `frontends/shell/MANUAL-WALKTHROUGH.md`: lines 1810 to 1872 and 1960 to 1999
  - search hits in `engine/`, `kernel/tests/manual_walkthrough_fixtures.rs`, `frontends/shell/`, `KNOWN-LIMITATIONS.md` and `docs/adr/ADR-010…`

REPORT PATH: state/drafts/2026-12-18-strings-g-vi-the-humans-wordings-from-block-vi-form-architect-draft.md

No call was refused. One Grep returned "Path does not exist" for `frontends/shell/node_modules/@deck.gl/core/dist` in the main reader. That was an error, not a refusal.
