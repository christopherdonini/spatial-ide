VERDICT: FAIL — the limitations of main after the merge at 0de8eeedb, reviewer: files 2 of 2; fences equal 12 of 12; places true 11 of 12; item 107 a sentence of the human's beside it no; citations misled 0; blocking findings 1; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: pull request 510 @ 0de8eeedb6b3274043b4b72793cf6aaa130e4907, one commit on d56b604570511be21a4533e2729716274a2e7334.

**By class.**
- **Correctness:** one finding, F1. One clause of the new paragraph under item 9 is untrue of ordinary use. I signed that clause in my read of the draft, so the miss is mine.
- **Evidence:** nothing.
- **Documentation:** one must-fix, D1.

F1 is a wording block (`governance/AUTONOMY.md` §31). The words are the advisor's, not the human's, and exact words are below. Once the advisor rules them they go in with no re-gate.

## 1. The bytes

My script is D:/wt-data/docs13-1227/r/gate.mjs. It builds the texts from the draft, C1 to C6 and item 3 of the ruling, all read at HEAD. Result: PASS, exit 0.
- **Files:** two and no third. Numstat is 60 and 15 for the list, 1 and 1 for the walkthrough.
- **Papers:** the draft and the read have the two hashes that the ruling names.
- **Old texts:** each stood once at MAIN.
- **New texts:** 12 of 12 equal their fences. These are the opening, the heading with its paragraph, the paragraph under item 9, seven items, row N9 and the sentence in item 107.
- **Everything else:** with the changes undone, both files are MAIN's byte for byte.
- **Tampered controls:** all three failed with exit 1. They were one word in item 126, one mark in item 1 and one space in row N8.

## 2. Each changed place at HEAD

**What merged since my read of 57427238:**
- **Pull request 507:** the README only.
- **Pull request 505, the cut-area repair:** `WorkingCanvas.tsx`, `limits.ts`, `candidateArmSession.ts`, `renderTrace.ts`, tests, a note in ADR-028, walkthrough row K3.
- **Pull request 508, the bundle check, merged after the cut:** `admit_bundle_format` in `kernel/src/publish/mod.rs`, a comment in `engine/src/attributes.rs`, a test, a note in ADR-023.

None of it makes a sentence untrue. At HEAD, `engine/` and `kernel/` are unchanged since my read. F1 was there before all three.

| Place | True | Read at HEAD |
|---|---|---|
| Opening | yes | Nothing merged changes what it says of the app; the file it names is under `governance/`; ten "On main" paragraphs stand in the first part |
| Heading, paragraph | yes | Both branch names occur in the items |
| Item 9, paragraph | **no**, one clause | F1. The rest holds: `encoding_for_declared_types`, `build_sql`, `logMintRefused` |
| 94 | yes | Marked strings in all four files named, and in many more |
| 95 | yes | `handleReopened`, `writeMark`, `endMarkIssued`; `FilterPanel`; `onCameraChange` answers `no-frame`; `applyFilter` asks with no area |
| 98 | yes | Below |
| 101 | yes | `build_sql`, `mintAndStart`, `logMintRefused`, `isFillComplete`; `applyFilter`'s catch reads the last view reported |
| 103 | yes | `GeoMeta::parse`, `parse_bbox_member` |
| 107, new sentence | yes | `EWKB_FLAGS` is tested before the type in each of the five decoders of `engine/src/wkb.rs`; each refusal speaks of EWKB flags |
| 123 | yes | `check_repeated_members` is called in `GeoMeta::parse` on the file's own text; the paths for pasted text are unchanged |
| 126 | yes | `reissueUnrestricted`, `onBatch` and `onTerminal` in `issueUntiledQuery`, `relinquishFill`, `applyFilter` |
| Row N9 | yes | It quotes the new heading; items 19 to 23 are unchanged |

**Item 98 with the cut-area repair.**
- **What the repair changes:** when the over-budget flag stays up. A cut area in view now keeps it up only while the protected areas hold 0.9 of the budget (`HEADROOM_REFETCH_FRACTION`, `protectedVertices`).
- **What it leaves alone:** `planTileEviction`, `evictTile`, `lostIds`, `isTilePartial` and the protection of the first load. A lost row still does not count as a cut.
- **The clause on putting the new ask off** still holds. A plan under the flag skips new areas when `hasHeadroom` is false, and a full queue drops them.

**Item 123 and the opening:** the repair touches nothing they say. The list is now rightly silent on the release's item 117.

**Pull request 508:** no changed place speaks of the column types a bundle carries. Neither file of this pull request is in it.

## Finding F1, blocking, for the advisor

**Fault.** The paragraph under item 9 says of a file with no usable covering that what is refused is each request the map makes for the tiles of a view. An export with **Current view** chosen is refused too, and that is the Export section's default scope.

**Route, by reading, not run:**
1. `PublishPanel` starts at the scope "current".
2. `PublishScope::to_query` in `frontends/shell/src-tauri/src/publish.rs` sends an area.
3. The summary and `preflight_pinless_parts` do not look at the covering, so the button is offered.
4. After the Save picker and the hash of the source, `run_inner` calls `stream_for_publish`. That reaches `build_sql`, which returns `NoCoveringBbox`.
5. `RefusalBlock` shows the refusal in the Export section.

No sentence of the list says this. A user with a projected Polygon file and no covering meets it by ordinary use.

OLD
```
what is refused is each request the map makes for the tiles of a view, and that refusal shows in the Console, not on the map; the map draws at most 10,000 of the file's rows (item 101).
```
NEW
```
what is refused is each request for one area of the file. Each request the map makes for the tiles of a view is one, and that refusal shows in the Console, not on the map. An export with **Current view** chosen is another, and that refusal shows in the Export section. The map draws at most 10,000 of the file's rows (item 101).
```
Clause check:
- "Each request for one area": `build_sql` raises the refusal only inside its branch for an area. The first load, the Table and Colour by send none.
- "The map's requests, in the Console": `logMintRefused`, as before.
- "An export with Current view": the route above. A file refused earlier for another reason (item 32, for example) is refused in the Export section too, so the clause holds there.
- "At most 10,000": `UNTILED_FIRST_LOOK_ROW_LIMIT`, unchanged.

**Its comment then needs two changes.** The advisor adds the new ruling's id.

OLD
```
with "On `main`" for its first words, ruled for main in ADV-2026-12-27-15.
```
NEW
```
with "On `main`" for its first words and with its words on what is refused written anew for main, ruled for main in ADV-2026-12-27-15.
```
OLD
```
only for a request with an area; no_covering_bbox_detail in engine/src/dataset.rs;
```
NEW
```
only for a request with an area; for an export, PublishScope::to_query in frontends/shell/src-tauri/src/publish.rs and run_inner in kernel/src/publish/mod.rs, which calls stream_for_publish; no_covering_bbox_detail in engine/src/dataset.rs;
```
Each OLD stands once at HEAD, by script.

**Two notes:**
- The list at the tag v0.2.0 has the same clause, word for word. I did not trace the release's code. This piece may not touch that list; the advisor may want it known.
- The human's sentence under item 9 is true and stays.

## Finding D1, documentation, must be fixed before the merge

The opening says that each line carries its source in a comment. The new sentence of item 107 has none: its comment names neither the ruling nor the code.

OLD
```
The sentence on the attention strip and Problems was ruled in ADV-2026-12-25-04. -->
```
NEW
```
The sentence on the attention strip and Problems was ruled in ADV-2026-12-25-04. The sentence on the EWKB form was ruled in ADV-2026-12-27-15 (item 2); where the code does this: EWKB_FLAGS in engine/src/wkb.rs, which each of the five decoders tests before it reads the type. -->
```

## Suggestions, not required

- **Item 101** could say the same of the export. After "it asks for the tiles of the new view, and each is refused the same way." add this sentence:
```
An export with **Current view** chosen asks for one area too, and is refused; an export with **Whole dataset** chosen is not refused for this.
```
- **`engine/README.md`**, its "Declared limits" line, could add 101, 103 and 123.

## 3. Item 107

No sentence of the human's stands beside the new one. The comment opens with the advisor's wording and the words "not the human's words". It then gives the title and the sentences on empty geometries, the first load, the Table, an export and a filter to the advisor, and the sentence on the attention strip to another ruling of the advisor's. So the new sentence need not wait.

## 4. The numbers and the lines

- **Live files** (code, tests, `docs/`, README, QUICKSTART, workflows, `scripts/`): none cites one of the seven as an item of the list for something else, and none cites a line of the list.
- **Same numbers, other things:** entries 95, 98 and 101 in the agent definitions, the ADR index, the walkthrough and comments of `WorkingCanvas.tsx` are entries of the decisions ledger and are named so. Not misleading.
- **PLAN, the queue, forms and `state/`:** every cite of the seven that I read means the v0.2.0 list or this piece. Each number keeps its subject from that list, so such a cite lands on the right subject. Not misleading.
- **Lines that moved:** only forms cite lines of the list. Many name a commit and stay right. The others are in closed forms that record older trees. I did not resolve each one.
- **The old heading** is quoted now only in forms and records. No link uses it as an anchor.
- **README and QUICKSTART** link the list at the tag, so the new title does not touch them.

Places that mislead: 0.

## 5. Posture

(a) docs/09: changes nothing.
(b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.
(c) What the page may call, its commands and `capabilities/`: changes nothing.

**The two checks at HEAD:**
- `node scripts/plan/verify-quotes.mjs KNOWN-LIMITATIONS.md`: exit 0, PASS. It resolved 14 ruling cites and checked 0 quotes, so it proves little of the words; my script does that.
- `node scripts/plan/verify-cites.mjs --files KNOWN-LIMITATIONS.md`: exit 0, PASS, 1 file.

The first and last run of floor.sh: exit 0 each.

## Files read, in part unless said

- **The diff,** whole; the form, the ruling, the draft and my earlier read, whole; `lay-docs13.mjs`, whole.
- **`frontends/shell/src`:** `App.tsx`, `canvas/WorkingCanvas.tsx`, `canvas/tileIngest.ts`, `canvas/tileResidentSet.ts`, `canvas/limits.ts`, `residency/candidateArmSession.ts`, `streaming/tileViewportStreamManager.ts`, `filter/FilterPanel.tsx`, `publish/PublishPanel.tsx`; by search `residencyStatus.ts`, `tableSource.ts`, `Legend.tsx`, `FeatureTab.tsx`, `surfaceRegistry.ts`.
- **`frontends/shell/src-tauri/src/publish.rs`.**
- **`engine/src`:** `stream.rs`, `dataset.rs`, `geoparquet.rs`, `geoarrow.rs`, `wkb.rs`.
- **`kernel/src/publish`:** `mod.rs`, `error.rs`; and the diff of pull request 508.
- **`KNOWN-LIMITATIONS.md`** at HEAD, at MAIN and at the tag v0.2.0.
- **My scripts** are in D:/wt-data/docs13-1227/r. The checkout is unchanged.

REPORT PATH: state/consults/gates/2026-12-27-known-limitations-of-main-after-the-merge-gate-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
