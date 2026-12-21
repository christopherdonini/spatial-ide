VERDICT: PASS WITH NOTES — the G-VI form before its commit, reviewer alone: bytes equal; edits applied 17; twelve points entered 12 of 12; verbatim spans equal 17 of 17; fences A and B placed; fence B architect's New plus three words; R-1 doable; deck.gl pinned 9.3.9; 2.1 holds 11 of 11; test rows decidable 7 of 7; mutations caught 8 of 8; red-first holds; ceilings fit; cites clean; three rules said; corrections proposed 12; posture (a) changes nothing (b) changes nothing (c) changes nothing. Reviewed: main @ d2019e3b84aedba203343c08c9a8bfa460430777 (code as at d274603b6d5875df81dde83413f98f32f042f15e), with the uncommitted form D:/wt-data/gvi-fgate-1221/r/form-gvi.md, sha256 f214bab6e4cc22924e0b2368cb12db8d7df7549b473ca3907bae67f01e28e186.

No Correctness or Evidence finding blocks. There are seven Documentation findings, all must-fix before the form's commit, with 12 OLD/NEW pairs. One of them (F-2) goes to the advisor: a form sentence that is untrue only on a path ordinary use cannot reach.

All scripts and outputs are in D:/wt-data/gvi-fgate-1221/r/. The scripts are named below by path, size and sha256; they are not reproduced here (see Departures).

## Steps

**1. The form's bytes.** Script `r-01-rebuild.mjs` (2667 B, sha256 81ddda21…c561), output `r-01-rebuild.out`, exit 0.
- Size is 37628 and sha256 is f214bab6…e186: both PASS. The form has no CR bytes.
- I rebuilt the form from the draft's section 3 (draft lines 99 to 538, 440 lines between the markdown fence lines) and the edit list's 17 OLD/NEW pairs. Each was applied in order, and each OLD occurred exactly once when its turn came (17 PASS).
- The rebuilt text equals the form byte for byte: 37628 B, same sha256.

**2. The twelve points as entered.** Script `r-11-twelve-points.mjs`, output `r-11-twelve-points.out`, exit 1: 31 of 32 anchors found. The one missing anchor is a fault in my script: I typed the anchor without the form's \` escapes. `r-12-item4-anchor.out` (grep -F with the escapes, exit 0) finds it at form line 234. Reading of each item against ADV-2026-12-18-52:
- 1, NaN unchanged and dropped: **entered** (header "Not carried", first bullet). It says "keeps N6's words as main has them" and that the form does not touch `wkb.rs`, PE-4 or any data-plane terminal.
- 2, one template: **entered** (§0.2 S1, S2 and S1/2-P; fill rules; §2.2's new doc says whose words are whose; §4.4 (a) is the byte check). "Each once" is entered as "each once after case folding". That follows from "as the readable set spells it" and is not a departure.
- 3, the S4 sentence: **entered** (§0.2 S4: the advisor's line, which begins with one space; `{x}`/`{y}` filled by `JSON.stringify` as today; a missing key renders `undefined`, D-3; the §2.2 class doc says sentences 1 and 2 are the human's and the third the advisor's).
- 4, S5: **entered** (§0.2 S5: fixed comma grouping, never `toLocaleString`, `{n}` plain digits; the §2.2 limits doc says ordinary use does not reach the message and names the arm on which the batch is not drawn).
- 5, the six kept marks: **entered** (header "Not carried", second bullet: the S3 plan line, after the tag).
- 6, the prefixes stay: **entered** (§0.2 "The prefix `geo metadata: ` stays"; §5.2 lists both prefixes).
- 7: **entered** (§0.3, last bullet, as the ruling corrected it). On main, `git grep` outside `state/` and `governance/` finds none of the human's three sentence openings (see step 6). `release/v0.2` was not read.
- 8, main only, no twin: **entered** (Base; "Not carried", third bullet; D-6; §1's "may not claim").
- 9, rename unless the claims check fails: **entered** (§4.2 tests 1 and 2, "Point 9's condition", I-5). No file under `governance/` names either old name; only `engine/tests/geometry_admission.rs` and `state/` records do (`r-08-names.out`).
- 10, point 10's texts: **entered**, as fences A and B of ADV-2026-12-21-08 (§2.5). Item 31's visible words do not change.
- 11, gates: **entered** (§9: the form gate is the reviewer alone; both build gates are full).
- 12, ADR-034 Decision 7: **entered** (the last paragraph of §2.1; "The ADR is not edited"). The ADR's words read "The text states engine facts only: the declared types and the readable set" (ADR-034 Decision 7, second bullet), which matches the reading.

**3. Every span marked verbatim.**
- `r-03-verbatim.mjs` / `r-03-verbatim.out`, exit 1. This script had two extraction faults of mine: it added a stray backtick to S1 and S2, and its class-doc regex was wrong. It is kept unedited.
- `r-04-verbatim.mjs` / `r-04-verbatim.out` is r-03 with those two faults fixed (the diff was shown before the run). Exit 1: 16 of 17 equal. The one DIFFER is my §10 offset being one line off.
- `r-05-three-rules.mjs` / `r-05-three-rules.out`, exit 0: §10 is EQUAL, at 190 B.

The 17 comparisons, every one EQUAL:
- geoarrow.rs lines 135-142 and 162-174, at d274603b
- New S1 against block (vi) line 38; New S2 against line 39
- ADV-2026-12-18-52's two-name template (its line 12) and its three-name template (its line 18)
- decodeBatch.ts lines 51-71
- S4 sentences 1 and 2 against line 50, cut at " Keep" (the separator is four spaces, bytes 32×4)
- the advisor's S4 sentence against ADV-2026-12-18-52 line 28 (55 B, leading space included)
- limits.ts lines 101-109
- S5 sentences 1 and 2 against line 51, cut at " This makes" (separator four spaces)
- geoarrow.rs lines 190-191, reading the form's \` as a backtick
- the decodeBatch class-doc Old: a unique suffix of line 55, and line 56
- §2.3 Change 1 against manual_walkthrough_fixtures.rs lines 318-319, and Change 2 against lines 417-418
- §10 against lines 20-22 of the 2026-12-17 directive

All three directive sources are byte-identical at d274603b and d2019e3b.

**4. Fences A and B.** Script `r-06-fences.mjs`, output `r-06-fences.out`, exit 0. Diagnostic `r-07-fence-run.mjs` / `.out`, exit 0.
- **Filed bytes:** fence A is 1632 B with sha256 6dcf78b0…, and fence B is 811 B with sha256 a2a56256…. Both PASS against the ruling's own figures.
- **Naming:** the form names fence A by id and fence 5 times and fence B 4 times. r-06's own "longest run" line read FAIL at its 60-character bound. r-07 shows the run is 68 characters of the form's own §0.2 fill-rule phrase (form line 81: `["Polygon","Point"]` … `in that order`), not fence text. The form holds neither fence's words.
- **Fence A's place:** exactly one line begins `- **T6:**` (walkthrough line 1772). It is under Part T's "## Result log" (line 1757), before `## Part U` (line 1774), with only a blank line between: PASS.
- **Date slot:** fence A has exactly one slot, `<the build commit's date, date -u +%F>`, and no `{}` slots. §2.5 says the worker fills it with `date -u +%F` of the build commit and changes nothing else.
- **Fence B's place:** the start words occur once, in KNOWN-LIMITATIONS.md item 31's comment (inside `<!-- … -->`). The sentence runs from `The new operator strings it describes are` to `(ADR-034 Acceptance item 6).` and is one sentence. After the replacement the line keeps one `-->` and no `--` in the comment body.
- **Fence B's derivation:** fence B equals the architect's New in draft section 4b with ` in that order` inserted after `["Polygon","LineString"]`. With those words removed it equals the architect's New: both PASS. Fence A also equals the draft's 4a New unchanged: PASS.
- **§4.4 (g) can compare both texts:**
  - Fence A is appended as one line. A script compares it with the slot taken as `\d{4}-\d{2}-\d{2}`.
  - Fence B is a substring of KL line 419, between the prior sentence and ` The null-geometry sentence`.
- **Fence clauses checked at the base:**
  - The NaN refusal has no mark (wkb.rs, `PointBuilder::push_wkb`'s literal).
  - The "WKB geometry type … met" literals and `read_line`'s "a line needs at least 2" carry `[P6 placeholder]`.
  - The node `strings-g-n2-n2-to-n6-and-the-extent-row` exists in PLAN.yaml.

**5. The other items of ADV-2026-12-21-08.**
- **Item 2:** the order rule is in §0.2 (form line 82), in test 3's cases `["Point","Polygon"]` and `["LineString","Polygon"]`, and in D-5. Each case is decidable from the templates. For example, `["Point","Polygon"]` gives "…declares both Point and Polygon. This version cannot read polygons and points from the same column.": the names follow the file's order, the kinds follow `IN_ORDER`.
- **Item 6:** §0.4's step, record and stop are present and doable once the R6 preparation runs `npm ci`. Script `r-02-deckgl-lock.mjs`, output `r-02-deckgl-lock.out`, exit 0:
  - The lockfile (lockfileVersion 3) pins `@deck.gl/core` 9.3.9 and `@deck.gl/layers` 9.3.9.
  - package.json asks for `^9.3.7`. `limits.ts`' doc says "read from deck.gl 9.3.7 source", so the step is needed.
  - "The count" is not defined in the form (F-3).
  - No node_modules folder was read.

**6. §2.1 at the form's base** (the code read at d2019e3b, which equals d274603b for code):
- S1/S2 "declares both {A} and {B}": **holds**. `dataset.rs` passes `geo.geometry_types` to `encoding_for_declared_types`. `GeoMeta::parse` (geoparquet.rs) reads them from `primary_column`.
- "cannot read {kinds} from the same column": **holds**. Every earlier branch is single-kind, so the last `else` is reached only by readable sets that span kinds.
- S1/2-P "declares {names}": **holds** (as above).
- S4 `{x}`: **holds**. It is `table.schema.metadata.get("geometry_encoding")`, and with no key the template renders `undefined`.
- S4 `{y}`: **holds**. App.tsx passes `admitted.describe.geometry.encoding` to both the canvas and the table source.
- S4 "The map did not draw the batch": **holds** on the map's two paths. These are `pushBatch` and `pushTileBatch`; both decode before any add, and a throw propagates to `adapterWs` `SinkPoisoned`. The row omits a third caller: `tableSource.ts` `add` calls `decodeBatch` for the table's own stream (F-2).
- "because it could not safely interpret its geometry": **holds** (the class doc's reason).
- The advisor's "The shell reads {five}.": **holds**. The admission test in `decodeBatch` is exactly the five `ENCODING_*` values.
- S5 `{n}`: **holds**. It is `partCount = partRows.length`: polygon parts, line parts or points.
- S5 "at most 16,777,215 per batch": **holds** for the code. `checkPickCeiling` refuses `> 16_777_215`, called once per batch in `residentSet.ts` `addBatch` and in `buildLayers.ts`. The deck.gl figure itself is §0.4's to read.
- S5 "so this batch was not drawn": **holds**.
  - Baseline: `addBatch` refuses before the push, and WorkingCanvas' catch reports it through `onCanvasRefusal` and returns 0.
  - Candidate: `buildLayers` throws inside `render()` before `deck.setProps`.

**7. Tests and mutations.**
- **Names:** `r-08-names.out` (exit 0). The four new names and the new file name occur only in `state/drafts/`, nowhere in code.
- **Rows:** all 7 are decidable.
  - Test 4's `SkpError` has exactly `code`, `message` and `fields` (`error_of`).
  - Test 4's seam is real: `SkpHost::open_dataset` is what `frontends/shell/src-tauri/src/commands.rs` `open_dataset` calls. `spatial_engine::fixture::{write_geoparquet, DeclaredTypes::Json, point_p1_rows, line_l1_rows}` are public.
  - Test 7 needs an inference: there are two tests titled "C-K2: …", and the first holds two `toContain` assertions (F-4).
- **Mutations**, each with the tests that catch it:
  - M-1: tests 1, 2, 3 and 4 (all assert the New).
  - M-2: tests 1 to 4.
  - M-3: tests 1 (`["POLYGON","point"]`), 2 (`["polygon","LINESTRING"]`) and 3 (`["MultiLineString","point","Polygon"]`).
  - M-4: test 3 (`["Point","Polygon"]`, also `["LineString","Polygon"]`).
  - M-5: test 3 (`["Polygon","polygon","Point"]`, which gives three names).
  - M-6 and M-7: test 5 (equality).
  - M-8: tests 6 (equality) and 7 (`toContain` with the grouped figure).
  - 8 of 8 are caught.
- **Red first:** holds as written. Every changed or added assertion states a New, so all 7 tests fail against the base. M-1, M-6 and M-8 restore an Old and repeat that at the build commit. This is a reading, not a run.

**8. Gaps, invalidators and ceilings.**
- **Gaps and invalidators**, each checkable at the build gate:
  - D-1 by `MAX_FRAME_BYTES` (`protocol/data-plane/src/server.rs`, `16 * 1024 * 1024`) and the paths read in step 6.
  - D-2 by §0.4's record.
  - D-3 by test 5's untagged case.
  - D-4 by WorkingCanvas `render()`.
  - D-5 by test 3.
  - D-6 by the absence of a twin node.
  - D-7 is a statement.
  - I-1 by the custodian's span output.
  - I-2 and I-3 by the gate reports.
  - I-4 by re-running the r-04 comparison at the build base.
  - I-5 by `verify-test-claims` output.
- **Ceilings:** `r-13-ceiling.mjs` / `r-13-ceiling.out`, exit 0. The table sums to 376, equal to its stated total, against a ceiling of 460 (headroom 84). It lists 11 files against a ceiling of 11, and the files equal exactly what §2.2, §2.3, §2.5 and §4.2 plan. There is no headroom on the file count.
- Paraphrase of my own rough reading, not a count: geoarrow.rs and geometry_admission.rs may each run above their estimates, but the total stays under 460.
- **The limit claim in S5's source comment:** each part needs at least one int32 offset, so a frame of 16 MiB can carry at most about 4.19 million parts, below the ceiling. "Ordinary use does not reach this message" holds.

**9. Cites.**
- `r-09-paths.mjs` / `r-09-paths.out`, exit 1. All 54 named paths exist, and `kernel/tests/mixed_kinds_open_refusal_skp.rs` is marked new. The one problem is that `error.rs` is ambiguous: four tracked files have that name (F-6). The form does not name its own path.
- `timeout 600 node scripts/plan/verify-cites.mjs` was run in the checkout with the tool timeout at 600000. Output `r-10-verify-cites.out`, exit 0. It prints "verify:cites PASS — every rooted (in-tree) path:line reference across 6164 file(s) resolves. (325 loose reference(s) advised above.)"
- What it cannot see: the form, which is untracked. It also checks a bare line cite's existence, not its content. So R-8 of the draft (bare cites such as `MANUAL-WALKTHROUGH.md:1998` in `governance/forms/frontends/COLOUR-BY-REFILL-KEEPS-THE-VIEW-PREREGISTRATION.md`, which fence A's insertion shifts) is not caught by it. That is a build-gate read.
- The span-check terms (`r-14-span-files.out`, exit 0) hit exactly §0.3's main places and class-name files.

**10. The three rules** (§10):
1. Said: "Not touched", because only the text of two shell error classes changes and no operation, button or count does.
2. Said: "Not touched", because no scroll handler or control changes.
3. Said: "Not touched", because no tool or camera code changes.

Both build gates read §10.

**11. Posture.**
- (a) docs/09: **changes nothing.** The mixed-kinds message drops the file's `{:?}` declared list for five fixed spellings, which is less data-borne text. docs/09's grants, threats and telemetry sections are untouched.
- (b) The data plane's admission of a consumer (ADR-019, ADR-020): **changes nothing.** No `protocol/` change; S4 rides the client-local `SinkPoisoned` detail.
- (c) What the page may call: **changes nothing.** No Tauri command or `capabilities/` file changes.

## Findings (all Documentation, must-fix before the form's commit; none blocks)

- **F-1** (r-04, r-05, r-15-pins.out). The form reproduces 17 spans marked verbatim without a pin. §0.1 says the custodian's filing script "adds each reproduced span's hash at this form's commit", but the form is committed byte for byte, so nothing would add the hashes. Fix: C-1, pins at main d274603b, each recomputed by `r-15-pins.sh` (exit 0).
- **F-2** (step 6; `frontends/shell/src/table/tableSource.ts` `add` and its sink's `onBatch` and `terminal` → `formatTerminalRefusal`). §2.1's S4 row and the "Round 7 rule" sentence ("S4 and S5 state the canvas's own consequence. No message states another module's consequence.") omit the table source's call to `decodeBatch`. On that path S4 is the table's refusal and states the map's consequence for a batch the map never draws.
  - This is unreachable in ordinary use: the table and the canvas receive the same `describe.geometry.encoding`, and the engine tags every batch.
  - Under §31 it does not block. It is named for the source comment.
  - The form's sentence is untrue on that path, so it goes to the advisor with my words (C-4). C-3, C-5 and C-6 record the gap.
  - The human's sentences are not reworded.
- **F-3** (r-02). §0.4's "count" is undefined. A worker could read 2^24 and stop falsely. Fix: C-2.
- **F-4** (WorkingCanvas.wiring.test.tsx). Test 7's "its `toContain`" sits among two C-K2 tests and two `toContain` assertions. Fix: C-7.
- **F-5** (`kernel/src/project/file.rs` `ProjectFile`, `Workspace`). §9 Wire lists the fields of `ProjectFile` incompletely; the claim that a saved project holds none of the messages still holds. Fix: C-8.
- **F-6** (r-09). `error.rs` resolves to four files. Fix: C-9a and C-9b.
- **F-7**. §4.4's opening sentence and §8 item 3 omit fences A and B, which §4.4 (g) uses. Fix: C-10 and C-11.

Notes, with no correction proposed:
- The form writes \` for a backtick inside code spans in §2.2 and §2.3. This renders wrongly in Markdown, but it reads unambiguously by script (r-04 compared on that reading).
- The draft's R-2, R-3 and R-8 are not carried into the form. R-8 is a build-gate read; see step 9.
- No byte of the human's or the advisor's was found different.

## Corrections proposed (12 pairs, each OLD a whole line found once in the form)

They are filed exactly in D:/wt-data/gvi-fgate-1221/r/r-16-corrections.txt (10428 B, sha256 8fec97d3…2795). `r-17-apply.mjs` / `r-17-apply.out` (exit 0) shows each OLD occurs once and applies all 12 to a copy, `r-18-form-with-corrections.md` (43058 B, sha256 75681f2a…a3da). The form itself is unchanged. The texts:

C-1 OLD:
```text
- The build worker copies every New into code and tests **by script** from the filed block (vi) and the filed rulings (ADV-2026-12-18-52; fences A and B of ADV-2026-12-21-08), never from this form. The custodian's filing script adds each reproduced span's hash at this form's commit.
```
C-1 NEW:
```text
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
```

C-2 OLD:
```text
- Before any other build work, the worker reads the pick-index count behind `DECKGL_PICK_INDEX_CEILING` (16,777,215). The reading is done in the deck.gl version that the shell's lockfile pins, as installed by `npm ci`, at `encodePickingColor` and `decodePickingColor`.
```
C-2 NEW:
```text
- Before any other build work, the worker reads the pick-index count behind `DECKGL_PICK_INDEX_CEILING` (16,777,215). The reading is done in the deck.gl version that the shell's lockfile pins, as installed by `npm ci`, at `encodePickingColor` and `decodePickingColor`. The count is the number of datum indices, counted from 0, that `encodePickingColor` encodes to a colour which `decodePickingColor` decodes back to the same index.
```

C-3 OLD:
```text
| S4 "The map did not draw the batch" | `decodeBatch` throws before any `ResidentBatch` exists. `pushTileBatch` (candidate) and `pushBatch` (baseline) decode before any add, and `adapterWs.ts` ends the stream `SinkPoisoned`. |
```
C-3 NEW:
```text
| S4 "The map did not draw the batch" | `decodeBatch` throws before any `ResidentBatch` exists. `pushTileBatch` (candidate) and `pushBatch` (baseline) decode before any add, and `adapterWs.ts` ends the stream `SinkPoisoned`. The attribute table's source (`frontends/shell/src/table/tableSource.ts`, `add`) also decodes through `decodeBatch`; there the refused batch is the table's own, which the map never draws (D-8). |
```

C-4 (the untrue sentence; to the advisor) OLD:
```text
- **Round 7 rule.** S1, S2 and S1/2-P state engine facts. S4 and S5 state the canvas's own consequence. No message states another module's consequence.
```
C-4 NEW:
```text
- **Round 7 rule.** S1, S2 and S1/2-P state engine facts. S5 states the canvas's own consequence, and so does S4 on the map's two paths. On the table's path S4 states the map's consequence for a batch the table refused (D-8); ordinary use reaches neither path (D-1).
```
Clause check:
- "S5 … canvas's own": `checkPickCeiling` is called only in `residentSet.ts` and `buildLayers.ts`.
- "S4 on the map's two paths": `pushBatch` and `pushTileBatch` (WorkingCanvas.tsx).
- "table's path": `tableSource.ts` `add` → `decodeBatch`; `onBatch` throw → `adapterWs` `SinkPoisoned` → `terminal` → `formatTerminalRefusal`.
- "neither path": App.tsx passes `describe.geometry.encoding` to both; `engine/src/envelope.rs` tags every batch.
- This is not the human's wording.

C-5 OLD:
```text
- The class doc's last sentence. Old, verbatim: `The text is a P6 placeholder (the human's wording at P6, ADR-034` / ` * Acceptance item 6) and states the shell's own fact only.` New (the architect's words): `Its first two sentences are the human's own wording at their sitting (block (vi), P7(c) and T6(d)); the third, which lists the encodings, is the advisor's (ADV-2026-12-18-52 item 3), not the human's. It states the shell's own fact only. A batch that names no encoding renders \`undefined\` in the first slot. Ordinary use does not reach this message: the engine fixes the encoding at open, and every batch carries it (\`engine/src/envelope.rs\`).`
```
C-5 NEW:
```text
- The class doc's last sentence. Old, verbatim: `The text is a P6 placeholder (the human's wording at P6, ADR-034` / ` * Acceptance item 6) and states the shell's own fact only.` New (the architect's words): `Its first two sentences are the human's own wording at their sitting (block (vi), P7(c) and T6(d)); the third, which lists the encodings, is the advisor's (ADV-2026-12-18-52 item 3), not the human's. It states the shell's own fact only. A batch that names no encoding renders \`undefined\` in the first slot. Ordinary use does not reach this message: the engine fixes the encoding at open, and every batch carries it (\`engine/src/envelope.rs\`). The attribute table's source (\`frontends/shell/src/table/tableSource.ts\`) decodes its own stream's batches through this same check, so this message can also be the table's refusal; there the batch is the table's, which the map never draws.`
```

C-6 OLD:
```text
- D-7: session logs already written keep the old text.
```
C-6 NEW:
```text
- D-7: session logs already written keep the old text.
- D-8: the attribute table's source (`frontends/shell/src/table/tableSource.ts`, `add`) decodes its own stream's batches through `decodeBatch`, so S4 can be the table's refusal. There the human's second sentence of S4 describes a batch the map never draws. The human's sentences are not reworded: the gap is recorded here and in the class doc (§2.2), and goes to the advisor. Not reached in ordinary use (D-1).
```

C-7 OLD:
```text
7. **C-K2** (`WorkingCanvas.wiring.test.tsx`, title and recorded-mutation comments unchanged). Its `toContain` becomes `The map can identify at most 16,777,215 per batch, so this batch was not drawn.`
```
C-7 NEW:
```text
7. **C-K2** (`WorkingCanvas.wiring.test.tsx`, the test "C-K2: a pick ceiling reaches onCanvasRefusal with pick-ceiling, and a vertex ceiling with vertex-ceiling"; titles and recorded-mutation comments unchanged). Its `toContain("24-bit picking ceiling")` on the pick refusal's message becomes a `toContain` of `The map can identify at most 16,777,215 per batch, so this batch was not drawn.`; its `toContain("MAX_RESIDENT_VERTICES")` stays.
```

C-8 OLD:
```text
  - A saved project holds none of them: `ProjectFile` is the dataset, lineage, filter, clauses, style and view.
```
C-8 NEW:
```text
  - A saved project holds none of them: `ProjectFile` holds the project, the dataset, its lineage and the workspace (the filter, the clauses, the style and the view), and no message (`kernel/src/project/file.rs`).
```

C-9a OLD / NEW:
```text
- `error.rs`' `Display`.
```
```text
- `engine/src/error.rs`' `Display`.
```

C-9b OLD / NEW:
```text
5. Any change to `wkb.rs`, `error.rs`, `kernel/src/skp.rs`, `protocol/`, a code, a field or the admission order.
```
```text
5. Any change to `wkb.rs`, `engine/src/error.rs`, `kernel/src/skp.rs`, `protocol/`, a code, a field or the admission order.
```

C-10 OLD / NEW:
```text
A script in a file reads block (vi) lines 38, 39, 50 and 51 and the ruling's three fenced lines. It prints EQUAL or DIFFER with the byte counts for each of these:
```
```text
A script in a file reads block (vi) lines 38, 39, 50 and 51, the ruling's three fenced lines, and fences A and B of ADV-2026-12-21-08. It prints EQUAL or DIFFER with the byte counts for each of these:
```

C-11 OLD / NEW:
```text
3. A byte outside a slot that differs from block (vi) or from the ruling's fenced lines.
```
```text
3. A byte outside a slot that differs from block (vi), from the ruling's fenced lines, or from fences A and B of ADV-2026-12-21-08 (fence A's date slot excepted).
```

With C-5, decodeBatch.ts grows by about two doc lines. That stays within 460 lines and 11 files.

## Scripts and outputs (D:/wt-data/gvi-fgate-1221/r/; bytes, sha256 prefix, exit code)

| script (bytes, sha256) | output (sha256) | exit |
|---|---|---|
| r-01-rebuild.mjs (2667, 81ddda21) | .out (900bbc15) | 0 |
| r-02-deckgl-lock.mjs (909, 4089951b) | .out (14c18a32) | 0 |
| r-03-verbatim.mjs (8804, e8acaa53) | .out (8dd47d2b) | 1, my extraction faults |
| r-04-verbatim.mjs (8822, 6feab337) | .out (7787325e) | 1, my §10 offset |
| r-05-three-rules.mjs (1310, e33f9d66) | .out (60e9ef54) | 0 |
| r-06-fences.mjs (6276, 14022458) | .out (81390b29) | 0 |
| r-07-fence-run.mjs (1034, fd0f73f2) | .out (7676c8aa) | 0 |
| inline git grep loop | r-08-names.out (9e42c0f3) | 0 |
| r-09-paths.mjs (2189, 946e14f9) | .out (ad727a5a) | 1, `error.rs` ambiguous |
| verify-cites | r-10-verify-cites.out (a5e816f4) | 0 |
| r-11-twelve-points.mjs (3933, 5a2a0343) | .out (63c53787) | 1, my anchor's escapes |
| grep -F | r-12-item4-anchor.out (2a41e10c) | 0 |
| r-13-ceiling.mjs (2268, f0447f2d) | .out (ca3c76ca) | 0 |
| git grep -l | r-14-span-files.out (db7b85fa) | 0 |
| r-15-pins.sh (2026, 002fd74e) | .out (d6a86e33) | 0 |
| r-16-corrections.txt (8fec97d3) | input to r-17 | n/a |
| r-17-apply.mjs (1494, 12a5a1ec) | .out (a5bc34e9), and r-18-form-with-corrections.md (75681f2a) | 0 |

## Files read
- **The form:** form-gvi.md.
- **Rulings:**
  - ADV-2026-12-21-08 (whole)
  - ADV-2026-12-18-52 (whole)
  - block (vi) (whole)
  - ADV-2026-12-07-06, item 14 only
  - the ids of ADV-2026-12-07-05, -12-18-35, -12-06-14, -12-17-39, -11-18-02 and -12-06-40, resolved by file name
  - the 2026-12-16 answers file, by search
  - the 2026-12-17 directive, lines 20-22 by script
- **Drafts:** the architect's twelve-points draft (sections 1, 2, 4, 5, 6, and its section 3 by script), and the edit list (whole).
- **Rules:** governance/AUTONOMY.md §21a and §21c (§21b and §21d by heading search); docs/PREREGISTRATION-TEMPLATE.md (the full form and the Round 25 additions).
- **Docs:** docs/09 (posture, threats, telemetry); ADR-034 (lines 86-100).
- **Engine:** geoarrow.rs (lines 80-239); dataset.rs (lines 400-425, by search); geoparquet.rs `GeoMeta::parse`, by search; error.rs, by search; envelope.rs, by search; wkb.rs, by search; fixture.rs, by search; engine/tests/geometry_admission.rs (lines 50-94 and 395-480).
- **Kernel:** skp.rs (`error_of`, `open_dataset`, by search); kernel/tests/manual_walkthrough_fixtures.rs (lines 309-436); kernel/tests/skp_admission_remediation.rs, by search; kernel/src/project/file.rs (lines 60-90).
- **Shell:** limits.ts (whole); decodeBatch.ts (lines 20-320); limits.test.ts (lines 20-60); decodeBatch.test.ts (SH-2); WorkingCanvas.wiring.test.tsx (C-K2); WorkingCanvas.tsx (lines 226-245, 380-400, 735-752, 1360-1400, 1530-1560 and 1745-1840); buildLayers.ts (lines 425-460); residentSet.ts (lines 55-90); tableSource.ts (lines 1-30 and 150-260); commands.rs (lines 83-100); App.tsx, by search.
- **Other files:** MANUAL-WALKTHROUGH.md (lines 1755-1774); KNOWN-LIMITATIONS.md (lines 417-420); the shell's package-lock.json and package.json, by script; protocol/ by search for `MAX_FRAME_BYTES`; PLAN.yaml, by search.

## Departures from the brief
- The scripts are named above by path, size and sha256 and kept whole in my folder, but not reproduced in this report, to keep it within the record cap.
- Three of my checks had faults of my own: r-03, r-04's §10 offset, and r-11's anchor. Each was kept unedited and followed by a new numbered script (r-04, r-05, r-12). r-06's 60-character bound read FAIL on the form's own phrase, and r-07 shows what the run was.
- I wrote r-18, a corrected copy of the form, in my folder only.
- `release/v0.2` was not read, so point 7's branch half is taken as the form states it.
- The git commands ran through the checkout's own git, as the brief's `git -C` allows.

REPORT PATH: state/consults/gates/2026-12-21-g-vi-the-humans-wordings-from-block-vi-form-gate-reviewer.md

No call was refused.
