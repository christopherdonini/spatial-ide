VERDICT: PASS WITH NOTES — G-VI at 3e4356bd (cut/strings-g-vi-the-humans-wordings-from-block-vi @ 3e4356bd54b4713a9acda086ab0b7babf2a8c9a5); constitution kept; ADRs hold; §2.1 all hold; §0.4 holds; comments 1 (A-L2's test record); §2.5 1 untrue (the form's path, in both texts); sights clear; posture (a) changes nothing (b) changes nothing (c) changes nothing; wire holds; new ADR none

No Correctness or Evidence finding blocks this piece. There are two Documentation findings, and both must be fixed before the merge (part 8). The bytes are proved by the reviewer's own byte check, not by this report (ADV-2026-12-21-17 items 3 and 4). I compared by reading only.

## 1. The constitution

- **docs/01, no JSON on a data hot path: kept.** In `frontends/shell/src/canvas/decodeBatch.ts`, `UnexpectedEncodingError`'s constructor still calls `JSON.stringify` on the two encoding slots, as it did at BASE. It runs once, when `decodeBatch` refuses a batch, and builds a client-local `Error` whose text rides the `SinkPoisoned` detail. No data-plane frame or batch body is JSON. The other docs/01 non-negotiables (cancellation, CRS, undo classes, perf claims) are not touched: only message text changes.
- **docs/02, docs/04, docs/10: kept (sight 5 clear).**
  - Numstat names no file in `kernel/src`, `protocol/`, `engine/src/error.rs` or `engine/src/wkb.rs`.
  - In `engine/src/geoarrow.rs`, `encoding_for_declared_types` keeps its order of checks: first the outside-set refusal, then Point, Polygon, polygonal, LineString, line, and last the mixed refusal. Only `mixed_kinds_detail`, `GeometryKind::label` and one doc bullet change.
  - In `kernel/src/skp.rs`, `error_of` still maps `EngineError::GeoMetadata(_)` to `("geo_metadata", vec![])`, with `message = e.to_string()`. Code and fields do not change, and the `geo metadata: ` prefix stays.
  - The control plane carries one prose string, as before. MCP is not touched.
- **docs/09: kept, and slightly improved.** The mixed-kinds message used to echo the file's declared list as `{types:?}` (the file's own case variants). It now holds only the five fixed spellings from `READABLE_GEOMETRY_TYPES`, so less file-borne text can reach an operator or AI context (docs/09, "Prompt injection from data"). The outside-set refusal still echoes `{types:?}`; it is unchanged and outside this piece.

## 2. ADR-034 Decision 7 and other ADRs

- **ADR-034 Decision 7: holds, on the reading the form records** (§2.1's last paragraph; ADV-2026-12-18-52 item 12).
  - The new text states engine facts: the declared names, and that one column holds one kind ("This version cannot read {kinds} from the same column").
  - It states no other module's consequence.
  - Decision 7 asks for "the declared types and the readable set". The readable set is not listed. That was already so of the replaced placeholder, so the piece adds no regression. The advisor's reading is recorded in the form and in the `mixed_kinds_detail` doc.
- **ADR-010 rule 6: holds.** `DECKGL_PICK_INDEX_CEILING` stays declared, and `checkPickCeiling` still asserts it at both product sites. Only the refusal's text changes; the old text's "(ADR-010 rule 6)" tag is not required by the rule.
- **ADR-019 and ADR-020:** not reached.
- No ADR Note or amendment is needed, and no new ADR.

## 3. §2.1, clause by clause, against HEAD

1. **S1/S2 "This geometry column declares both {A} and {B}": holds.** `Dataset::open_inner` (`engine/src/dataset.rs`) passes `geo.geometry_types` to `encoding_for_declared_types` before any CRS check, so a mixed file is refused there. `mixed_kinds_detail` collects each readable spelling once (case-insensitive `eq_ignore_ascii_case`, de-duplicated by `names.contains`), in first-declared order. Proved by `a_polygon_and_point_set_is_refused_in_the_humans_words`, `a_polygon_and_linestring_set_is_refused_in_the_humans_words`, `every_other_set_that_mixes_kinds_follows_the_advisors_pattern` and `a_mixed_kind_open_is_refused_on_the_wire_in_the_humans_words`.
2. **"This version cannot read {kinds} from the same column": holds.** Every earlier branch is single-kind, so the last `else` is reached only by readable sets that span two or more `GeometryKind`s. `{kinds}` is `IN_ORDER` filtered by presence, with `label()` giving polygons, points and lines.
3. **S1/2-P "declares {names}": holds.** The `_` arm joins with `join_phrase`. A mixed set always has at least two distinct names, because every member passed the readable check and two kinds need two names. So the arm only ever sees three or more names. Test 3's two three-name rows prove it.
4. **S4 "This batch reports geometry encoding {x}": holds.** `{x}` is `table.schema.metadata.get("geometry_encoding")` in `decodeBatch`. With no key it renders `undefined`, proved by SH-2's untagged equality.
5. **S4 "the file was opened with encoding {y}": holds.** `App.tsx` passes `admitted.describe.geometry.encoding` both as `WorkingCanvas`' `geometryEncoding` and to the table source's options.
6. **S4 "The map did not draw the batch": holds on the map's two paths.** `WorkingCanvas` decodes before any add, at both `decodeBatch` call sites (the baseline `pushBatch` and the candidate `pushTileBatch`). On the third path, `tableSource.ts` `add`, the batch is the table's; this is D-8, recorded in the class doc, ruled by ADV-2026-12-21-12 item 2 and not reached in ordinary use. Under the wording-blocks rule it does not block.
7. **"because it could not safely interpret its geometry": holds.** The check refuses before the batch is walked; the class doc gives the reason.
8. **The advisor's "The shell reads {five}.": holds.** `decodeBatch`'s admission condition is exactly the five `ENCODING_*` constants.
9. **S5 "This batch contains {n} points and geometry parts in total": holds.** `checkPickCeiling(batch.partCount)` is called in `buildLayers` and in `ResidentSet.addBatch`, and `{n}` is plain `${pickOrdinalCount}`.
10. **S5 "The map can identify at most 16,777,215 per batch": holds.** `checkPickCeiling` refuses anything above `16_777_215`. There is one layer per batch, per the constant's sharding note. §0.4 read the count at 9.3.9 (part 4). `withThousandsCommas` uses `String(n)` and a fixed regex, never the locale, and is module-private.
11. **S5 "so this batch was not drawn": holds.**
    - Baseline: `ResidentSet.addBatch` calls `checkPickCeiling` before the add.
    - Candidate: `buildLayers` throws in its batch loop, called from `render()` before `deck.setProps({ layers })`, so no layer update happens.
    - D-4 (on the candidate arm the message does not reach `onCanvasRefusal`) is in the `PickCeilingExceeded` doc.

The Round 7 rule (engine facts versus owners' consequences): S1, S2 and S1/2-P are engine facts. S5 is the canvas's own consequence. S4 is the canvas's own consequence on the map's paths, and D-8 covers the table path, which ordinary use does not reach.

## 4. §0.4's record and §4.4

**§0.4: holds.**
- **What the record names.** `w-05-r1.log` and the worker report's R-1 paragraph give:
  - the version: the lockfile and the installed `@deck.gl/core` are both 9.3.9;
  - the file: `node_modules/@deck.gl/core/dist/lib/layer.js`;
  - the symbols: `Layer.prototype.encodePickingColor` and `decodePickingColor`;
  - the count: 16777215, with the first failing index 16777215;
  - the method: every index from 0 to 16777219 is encoded and decoded, and the indices that come back unchanged are counted.
- **Whether 16,777,215 follows.** The decoder reads a three-channel 8-bit colour, so it has at most 2^24 outputs. No index from 2^24 + 4 up can round-trip, so trying 0 to 2^24 + 3 makes the count exact. The result (0 to 16,777,214 round-trip, 16,777,215 does not) matches a 24-bit colour with one value reserved for "no pick". I did not read deck.gl's source: node_modules is off limits to me. So the formula is inferred; only the count is measured.
- **Note on the file line.** The script prints a constant path. The run took its methods from the module loaded through `dist/index.js` (its "method:" line), not from that file, so the run does not show the file line. This is identification only and does not weaken the count.

**The departure (§4.4 (g)).**
- **The first run.** `w-33-bytecheck.log` reads `DIFFER (g) dated note vs fence A (date slot excepted: 2026-11-05) got=422B want=1631B`. Its other 14 lines are EQUAL and byte-identical to those of `w-34`.
- **The script as it is now.** `w-32-bytecheck.mjs` picks the note with `l.startsWith("**Dated note, ") && l.includes("(strings group G-VI")`.
- **The walkthrough at HEAD.** The first line that begins `**Dated note, ` is line 99 of frontends/shell/MANUAL-WALKTHROUGH.md, dated 2026-11-05. I counted that line by hand at about 394 bytes. Putting the 38-byte slot text in place of its 10-byte date gives about 422 bytes, which matches `got=422B`.
- **What this shows.** The first run's output fits the cause the worker gives: a selector without the G-VI filter matched line 99. No product text was involved.
- **What I cannot say.** The script's first version was edited in place and not kept, so I cannot see whether the filter was the only change.
- **By eye.** Line 1774 matches fence A except for the date `2026-12-21`, and fence B's span in item 31's comment matches fence B. That is not a byte proof; the reviewer's own check is (ADV-2026-12-21-17).

## 5. The comments and the tests

**§2.2's comments (sight 4 clear).**
- **`mixed_kinds_detail` doc: true.** It matches the form's New. It says which sets are the human's (`["Polygon","Point"]` and `["Polygon","LineString"]` in that order, P7(b) and T6(b)) and that every other set is the advisor's pattern, "not the human's". A case variant such as `["POLYGON","point"]` renders the human's bytes, and the doc does not say so. Under `encoding_for_declared_types`' stated case-insensitive comparison that is still "a file that declares" those types, so the doc is not untrue. Observation only.
- **The `encoding_for_declared_types` bullet: true.**
- **`GeometryKind::label` doc ("Fixed text"): stays true.**
- **The `UnexpectedEncodingError` class doc: true.** Sentences 1 and 2 are the human's (block (vi), P7(c) and T6(d), the batch-encoding cell). The third is the advisor's (ADV-2026-12-18-52 item 3), "not the human's". The reachability sentences are the form's New, and D-8 is stated.
- **The `PickCeilingExceeded` doc: true.** "Both sentences are the human's" is correct for block (vi)'s picking-limit cell. The locale clause matches `withThousandsCommas`. The arm clauses match `ResidentSet.addBatch` and `buildLayers`/`render()`. "Ordinary use does not reach this message": each part needs at least one 4-byte offset, so a 16 MiB `MAX_FRAME_BYTES` frame can carry at most about 4.19 million parts, below 16,777,215 (`protocol/data-plane/src/server.rs`, `MAX_FRAME_BYTES`).
- **No comment presents the advisor's pattern or sentence as the human's.**

**§2.3's comments: true.** `generate_the_declared_polygon_and_point_fixture` and `generate_the_declared_polygon_and_linestring_fixture` now say "detail in the human's words (block (vi), P7(b)/T6(b); strings group G-VI)". Test 4 proves those two sets, and the kinds named ("polygons and lines") match S2.

**Test 4 against the real `SkpHost::open_dataset`: holds.**
- It calls `SkpHost::open_dataset(OpenDatasetRequest)` with all six real fields: `skp`, `path`, `cancel_key`, `crs_assertion`, `identity`, `set_aside_file_id`.
- That is the call `frontends/shell/src-tauri/src/commands.rs` `open_dataset` makes, through `spawn_blocking`.
- The host is built as `kernel/tests/skp_admission_remediation.rs` builds its own: `SkpHost::new(Arc<Catalog>, StreamRegistry::new(), watch_support::no_watch_arm(), session_end_channel().0)`.
- The refusal comes back through `open_attempt` as `AttemptRefusal::Other(error_of(&e))`, before admission, so the watch arm does not affect it.
- It asserts `code`, `message` and `fields` whole.
- The fixture helpers it uses (`write_geoparquet`, `FixtureSpec`, `GeometryMode::Rows`, `DeclaredTypes::Json`, `point_p1_rows`, `line_l1_rows`, `E_LO`, `N_LO`) are the engine's public fixture API as it stands.

**§4.3's records (sight 9 clear).**
- The worker report says each mutation was applied, run, recorded by name with the head commit, and reverted, and that "I did not use verify-mutation". No record calls a `verify-mutation` run an observation.
- The line numbers it names in the branch's test files sit under "at head 3e4356bd…", so the commit is named (sight 11 clear). I checked them against the diff's hunk offsets: each is the asserting line.

**A-L2's kept record (Documentation finding, part 8).** In `engine/tests/geometry_admission.rs`, above `a_polygon_and_linestring_set_is_refused_in_the_humans_words`, the RECORDED MUTATION paragraph is still in the present tense: "replace the span with `MIXED_KINDS_SPAN` … A set with a line kind then names the wrong kinds and this test fails by name at the first such set; a polygonal-and-point set still passes, as it must." At HEAD, `MIXED_KINDS_SPAN` no longer exists, and this test holds no polygonal-and-point set. The sentence the form adds ("Renamed by G-VI; the record above names the test as it then stood.") covers the name only. A-P2's kept record stays true of its renamed test.

## 6. §2.5's texts

- **Item 31's visible words: not edited (sight 7 clear).** The only changed line of `KNOWN-LIMITATIONS.md` is the comment line, and its history clauses and hash pins are unchanged. The visible sentence "with its own detail naming the kinds present: this build reads one kind per geometry column" stays true: the new detail names the kinds present.
- **Fence B in the comment: every clause true at HEAD except one.**
  - True: the mixed-kind attribution.
  - True: "the empty Point's refusal is N6's wording". `engine/src/wkb.rs` `PointBuilder::push_wkb` has an unmarked NaN literal.
  - True: the outside-set refusal is the sighted wording.
  - True: the "type the encoding does not read" refusals and `read_line`'s "a line needs at least 2" still carry `[P6 placeholder]`.
  - **Untrue:** the form path it names, `governance/forms/engine/G-VI-THE-HUMANS-WORDINGS-FROM-BLOCK-VI-PREREGISTRATION.md`, does not exist at HEAD or at main f19218cf. A Glob of `governance/forms/engine/*G-VI*` finds only `STRINGS-G-VI-THE-HUMANS-WORDINGS-FROM-BLOCK-VI-FULL-PREREGISTRATION.md`.
- **The walkthrough's dated note (line 1774 at HEAD).**
  - Rows S4, P7 and T6 are not edited (sight 7 clear).
  - True: the rows together name the three strings, and each now carries a wording and no mark.
  - True: the NaN refusal already reads in N6's words.
  - True: the other wkb.rs refusals that P7(c) and T6(d) name keep the mark.
  - True: the other strings S4 names are untouched by the diff.
  - True: P7(b) and T6(b) read the wording after the `geo metadata: ` prefix, as test 4 proves.
  - True: nothing goes to `release/v0.2`, since there is no twin.
  - **Untrue:** the same non-existent form path. Same finding as for fence B.
- **Shifted line cites elsewhere: cannot say.** The note adds 2 lines at line 1774, so any bare cite into MANUAL-WALKTHROUGH.md past that line in another tracked file now points 2 lines off. The form gate named this a build-gate read (its step 9, the draft's R-8). It is outside my read list. `verify-cites` checks only that a cited line exists, not what it holds. This is for the reviewer or the custodian.

## 7. Posture and the form's statements

Posture (a): changes nothing. docs/09's grants, threats and telemetry are untouched. The mixed-kinds message now holds only five fixed spellings in place of the file's case variants. S4 keeps `JSON.stringify` on two encoding strings. S5 is numbers.

Posture (b): changes nothing. `protocol/data-plane/` has an empty diff, and S4 rides the client-local `SinkPoisoned` detail, which is never sent.

Posture (c): changes nothing. No Tauri command, no page call and nothing under `capabilities/` changes.

Posture (d): reaches, as the form reads it. `engine/src/geoarrow.rs` compiles into spatial-kernel and so into the shell app (`frontends/shell/src-tauri`, `commands.rs` `open_dataset` calls `SkpHost::open_dataset`), and into the engine's and the kernel's test binaries. The shell's TypeScript changes go into the page bundle. I did not list other workspace members that link spatial-engine.

Wire: holds.
- The `message` of `engine.geo_metadata` changes for `open_dataset` and for a project reopen whose open it refuses. `code` and `fields` do not.
- No fixture under `protocol/` holds the old or new text: a search for "one kind per geometry column", "geometry_types mix" and "This geometry column declares" finds nothing there.
- A saved project holds no message: `ProjectFile` and `Workspace` in `kernel/src/project/file.rs` have no message member.
- A bundle holds none, because a mixed set never opens.
- S4 and S5 are shell-local.

ADRs: ADR-034 Decision 7 holds on the reading the form records (ADV-2026-12-18-52 item 12), and ADR-010 rule 6 holds. No Note, amendment or new ADR is needed.

Three rules: the form's §10 holds at HEAD.
1. Only the text of two shell error classes and of one engine detail changes. No operation, button or count changes.
2. No scroll handler or control changes.
3. No tool or camera code changes, and neither class moves the map.

## 8. Findings

**Correctness:** none. **Evidence:** none from my reading. The bytes rest on the reviewer's own §4.4 check (ADV-2026-12-21-17 items 3 and 4); the worker's second run is not evidence. **Architecture:** none. No finding needs a new ADR or an amendment.

**Documentation F-A (must fix before the merge; it does not fail the gate).** Places: `frontends/shell/MANUAL-WALKTHROUGH.md`, the dated note under Part T's result log; and `KNOWN-LIMITATIONS.md`, item 31's comment, fence B's sentence. Both name `governance/forms/engine/G-VI-THE-HUMANS-WORDINGS-FROM-BLOCK-VI-PREREGISTRATION.md`, which does not exist at HEAD or at main f19218cf.
- **Whose wording.** Not the human's. It is the architect's (fence A), and the architect's with the advisor's three words (fence B), ruled as fences by ADV-2026-12-21-08 items 3 and 4.
- **Route.** Under `governance/AUTONOMY.md` §31 the worker could apply my words with no re-gate. But the form's §2.5 and §4.4 (g) fix the fence bytes, so the custodian takes the corrected fences to the advisor first. §4.4 (g) then compares against the corrected fences.
- **My words, for both texts:** replace the path `governance/forms/engine/G-VI-THE-HUMANS-WORDINGS-FROM-BLOCK-VI-PREREGISTRATION.md` with `governance/forms/engine/STRINGS-G-VI-THE-HUMANS-WORDINGS-FROM-BLOCK-VI-FULL-PREREGISTRATION.md`, and change no other byte.
- **Clause check.** A Glob of `governance/forms/engine/*G-VI*` finds exactly that file, both in D:/wt/gvi-build at HEAD and in D:/wt/read-main-f19218cf. It is the form whose header names this PLAN node.

**Documentation F-B (must fix before the merge; it does not fail the gate).** Place: `engine/tests/geometry_admission.rs`, the doc of `a_polygon_and_linestring_set_is_refused_in_the_humans_words`, its kept RECORDED MUTATION paragraph (part 5).
- **Whose wording.** Not the human's; it is a test doc. The worker applies my words with no re-gate, and the PR body lists them. It adds one sentence beyond the text §4.2 prescribes, so the PR body names that too.
- **My words:** after the line "/// Renamed by G-VI; the record above names the test as it then stood.", add the doc line `/// The mutation it records was on \`MIXED_KINDS_SPAN\`, which G-VI removed; this test no longer holds a polygonal-and-point set.` (shown here with its backticks escaped).
- **Clause check.** "on `MIXED_KINDS_SPAN`": the paragraph above says so. "which G-VI removed": the diff removes the const from `engine/src/geoarrow.rs`, and a Grep at HEAD finds the name only in this test record. "no longer holds a polygonal-and-point set": the test's two sets are `["Polygon","LineString"]` and `["polygon","LINESTRING"]`.

**Notes (no correction asked in this PR):**
- `DECKGL_PICK_INDEX_CEILING`'s doc in `frontends/shell/src/canvas/limits.ts` says "read from deck.gl 9.3.7 source", but §0.4 read the pinned 9.3.9. It was true when written, and the form's §2.4 keeps it. A later strings or docs line could add "re-read at 9.3.9 by G-VI's §0.4".
- §0.4's record names `dist/lib/layer.js` as a printed constant, not as something the run read (part 4).
- The shifted walkthrough cites after line 1774 are open to the reviewer or the custodian (part 6).

## Files read, whole or in part

- D:/wt-data/gvi-gate-1221/a: diff.txt (whole), numstat.txt (whole), log.txt (whole).
- D:/wt/gvi-build (HEAD):
  - `engine/src/geoarrow.rs`, lines 80 to 229.
  - `engine/src/dataset.rs`, lines 380 to 424.
  - `engine/src/fixture.rs`, by search for the fixture symbols.
  - `engine/src/wkb.rs`, by search for marks and the NaN literal.
  - `engine/tests/geometry_admission.rs`: helpers by search; lines 318 to 341, 404 to 419 and 536 to 555; marks by search.
  - `kernel/src/skp.rs`: `SkpHost::new`, `open_dataset`, `begin_open`, `open_under` and `open_attempt`'s error path (lines 1080 to 1249, with searches); `error_of` (lines 2255 to 2354); `AttemptRefusal`.
  - `kernel/src/project/file.rs`, by search.
  - `kernel/tests/watch_support/mod.rs`, by search.
  - `kernel/tests/skp_admission_remediation.rs`, by search.
  - `protocol/skp/src/v0/commands.rs`, `OpenDatasetRequest`.
  - `protocol/data-plane/src/server.rs`, `MAX_FRAME_BYTES` and the pump call.
  - `protocol/`, searched for the old and new texts.
  - `frontends/shell/src/canvas/decodeBatch.ts`, lines 1 to 140 and 190 to 234.
  - `frontends/shell/src/canvas/limits.ts`, whole.
  - `frontends/shell/src/canvas/WorkingCanvas.tsx`, by search for `buildLayers(` and `setProps(`.
  - `frontends/shell/src/canvas/buildLayers.ts` and `frontends/shell/src/canvas/residentSet.ts`, by search.
  - `frontends/shell/src/App.tsx`, by search.
  - `frontends/shell/src/table/tableSource.ts`, by search.
  - `frontends/shell/src-tauri/src` (`commands.rs`, `lib.rs`, `page.rs`), by search.
  - The shell's test files, by search.
  - `frontends/shell/MANUAL-WALKTHROUGH.md`: rows S4, P7 and T6; lines 1749 to 1778; the `**Dated note, ` lines by search.
  - `KNOWN-LIMITATIONS.md`, item 31 through the diff.
  - Old-phrase searches over the checkout, excluding state, governance, site, spikes and target.
  - A Glob of `governance/forms/engine/*G-VI*`.
- D:/wt-data/gvi-build/w: w-05-r1.mjs, w-05-r1.log, w-32-bytecheck.mjs, w-33-bytecheck.log, w-34-bytecheck.log (all whole).
- D:/wt/read-main-f19218cf:
  - The form, whole.
  - block (vi), whole.
  - ADV-2026-12-18-52, ADV-2026-12-21-08, ADV-2026-12-21-12 and ADV-2026-12-21-17, each whole.
  - The build worker's report, whole.
  - The form gate reviewer's report, whole.
  - ADR-034, lines 86 to 105 and by search.
  - docs/01, docs/02, docs/04, docs/09 and docs/10, by search.
  - A Glob of `governance/forms/engine/*G-VI*`.

No call was refused.

---

*Custodian's filing note (2026-12-21): the architect's build gate on G-VI, whole as it arrived, its lines without the two-space indent the message frame adds (23050 bytes, sha256 c4f3bdeb5f63e27064c0a5e3fbfa12da96ce74ed9394c3b54dfc534007d7c487). The architect a3e8d00398747e39a, claude-opus-5-5 alone by the facts script, Read, Glob and Grep only, its calls from 2026-12-21T09:07:19Z to 2026-12-21T09:14:13Z; no call names the main checkout. Its report holds no plain fence. Its finding F-A, the form's path in fences A and B, is the reviewer's D-1, and ADV-2026-12-21-22 rules it with fences A2 and B2; its finding F-B goes by that ruling's item 5. The custodian checked that fences A2 and B2, with the old path put back, equal fences A and B of `state/directives/2026-12-21-advisor-ruling-adv-2026-12-21-08-g-vi-the-twelve-points-taken-the-order-rule-stands-point-10-in-fences-a-and-b.md`. Its verdict is PASS WITH NOTES.*
