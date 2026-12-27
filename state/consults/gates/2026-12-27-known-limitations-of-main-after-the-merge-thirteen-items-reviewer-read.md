KNOWN LIMITATIONS OF MAIN, REVIEWER: signed with corrections; clauses read 77, untrue 2, not settled 1; symbols missing 0; items that must come after all 0; contradictions 0; corrections 6, blocking 2.

REPORT PATH: state/consults/gates/2026-12-27-known-limitations-of-main-after-the-merge-thirteen-items-reviewer-read.md

Reviewed: main at 5742723809a09763f5572c82398b99e7ff45a5f0 (pull request 506's head) and the release at 6e98e0326e2c995f2cd5625776c9ea294eb216de. Everything was read, nothing was run but two search scripts and one symbol check of my own. All NEW texts are the advisor's wording by their comments; the human's one sentence, under item 9, is true and stays.

**Verdict by class.** Correctness: two untrue clauses, C1 (item 98) and C2 (item 101). With those words applied, I sign all eleven places. Evidence: nothing blocks. Documentation: C3 to C6.

## Corrections

**C1, blocking, item 98.** The draft says that a feature kept with the first load can also go from the map while it lies in the view. That is not so in ordinary use. `handleViewportChange` in `candidateArmSession.ts` passes the first load as `extraProtectedKeys` whenever its extent meets the planned view, and `protectionSetFor` in `WorkingCanvas.tsx` then protects it. Only a first load that lies wholly outside the view is let go.
OLD
```
and last of what the first load brought. A feature kept with one of these can go from the map with it,
```
NEW
```
and last of what the first load brought, if all of that lies outside the view too. A feature kept with an area outside the view can go from the map with it,
```
Clause check:
- The order: `planTileEviction`, reserved keys last.
- "If all of that lies outside": `extraProtectedKeys`, `protectionSetFor`.
- "Kept with an area": `idOwner`, then `evictTile`.

**C2, blocking, item 101.** "One the app cannot use" is wider than the code.
- A covering that lacks an edge, or whose edge is not a list of names, is refused at the open with `engine.geo_metadata` (`parse_covering` in `geoparquet.rs`). Item 53 does not say so.
- A covering that names a text column is not marked unusable by `judge_covering`, so its refusal would not carry `engine.no_covering_bbox`.

OLD
```
So does a file that declares one the app cannot use, such as one naming a column the file does not contain, except where item 53 says that the open is refused.
```
NEW
```
So does a file whose `covering.bbox` names a column the file does not contain, except where item 53 says that the open is refused.
```
Clause check:
- `judge_covering` gives `CoveringFinding::Absent` and the open goes on.
- The item 53 cases return an error there.
- The two other unusable coverings are said elsewhere: decimals above 38 in item 104, U+0000 in item 53.

If the v0.2.0 list has the same sentence, it has the same fault. I did not compare the two word for word.

**C3, comment of item 98, goes with C1.**
OLD
```
orders the areas, the first load's last;
```
NEW
```
orders the areas, the first load's last, and handleViewportChange in frontends/shell/src/residency/candidateArmSession.ts protects the first load (extraProtectedKeys, read by protectionSetFor in frontends/shell/src/canvas/WorkingCanvas.tsx) while its extent meets the planned view; not covered: the short wait between a move and its plan, and a first load that alone passes the budget;
```

**C4, item 101, not blocking.** A view can ask for more tiles than the Console keeps entries for (item 67), so a user may count fewer entries than tiles.
OLD
```
with an entry for each tile asked for, and in the app's session log.
```
NEW
```
with an entry for each tile asked for, of which it keeps the newest (item 67), and in the app's session log.
```

**C5, the opening, not blocking.** The file no longer stands at the root; it is under `governance/`.
OLD
```
`RELEASE-0.1.md` Amendments 15–18). For what holds
```
NEW
```
`governance/RELEASE-0.1.md` Amendments 15–18). For what holds
```

**C6, item 107 of main, not blocking.** One clause of the release's item 102 is said by no item of main (answer 3). One sentence to add to item 107, after its second sentence:
```
A row whose geometry is written in the EWKB form with a third dimension, a measure or a coordinate system of its own stops it too, and the refusal speaks of the EWKB flags.
```
Clause check: each of the five decoders in `engine/src/wkb.rs` tests `EWKB_FLAGS` first and returns `EngineError::Wkb`. The comment I found with item 107 gives the advisor's wording; check that before the sentence is added.

## 1. Each NEW text, clause by clause

| Place | Clause | Holds | Symbol |
|---|---|---|---|
| Item 9 | Five geometry types read; title and first refusal are v0.1.0's | true | `encoding_for_declared_types` |
| | Items 31 and 32 say the rest | true | items 31, 32 |
| | What is refused is each tile request | true | `build_sql`: only inside the branch for an area |
| | Shows in the Console, not on the map | true | `logMintRefused`; the recorder's `resolveRefused` |
| | At most 10,000 rows | true | `UNTILED_FIRST_LOOK_ROW_LIMIT` |
| 94 | Some text begins with the mark | true | four files named, and more |
| | Put on strings the operator had to see | true | item 31's comment |
| | Many carry it, some left on purpose | true | same; the refusals of `wkb.rs` |
| | Says nothing of file or data | true | fixed text in the code |
| 95 | Cause: saved filter, or a card that is on | true | `handleReopened` |
| | Opens; first request refused; map empty | true | same; item 85 |
| | Code, and message naming the column | true | `filter_unknown_column` in `skp.rs` |
| | The Filter section's line | true | `FilterPanel` |
| | A pan or zoom loads nothing | true | `onCameraChange` answers `no-frame` |
| | Three ways to fill the map | true, each | `applyFilter` sends no area; `endMarkIssued` |
| 98 | One copy, with the load that brought it first | true | `idOwner` |
| | Areas outside the view go first, the farthest first | true | `planTileEviction` |
| | A feature kept with the first load can go though in view | **untrue** | C1 |
| | The same for one kept with an area outside | true | `evictTile`, `lostIds` |
| | Status line does not claim all features | true | `isTilePartial`, `isFillComplete` |
| | The next pan or zoom asks again | true | `isTileWhole`, read by the plan |
| | Put off by the budget or by waiting areas | true | the over-budget flag; the queue's bound |
| 101 | No covering: it opens | true | `judge_covering` returns nothing |
| | So does any covering the app cannot use | **untrue** | C2 |
| | First request not refused, at most 10,000 rows | true | no area in it |
| | Every tile request refused, with the code | true | `build_sql`; `skp.rs` |
| | Console and log; not map, strip or Problems | true | `logMintRefused`, then `onTileDropped`, which reports no failure |
| | A pan or zoom brings no more | true | same |
| | The status sentence on areas not loaded | true | `isFillComplete` |
| | Apply or Clear asks again; a small result comes whole | true | `applyFilter`, same limit |
| | **A refused filter after a pan or zoom can leave it empty** | true | below |
| | A usable covering is not refused this way | true | `build_sql` |
| 103 | Bare `NaN` or `Infinity`: refused, code, "not JSON" | true | `GeoMeta::parse` |
| | Layers region shows it | true | `AdmissionPanel` |
| | **The Console lists it as refused** | true | `resolveRefused` sets the outcome, `ConsolePanel` prints it with the refusal |
| | `null` in `bbox` reads as absent | true | `parse_bbox_member` |
| | Numbers, or no `bbox`: not refused for it | true | same |
| 123 | Pasted text, the later entry wins, no message | true | `open_inner`, `coordinate_unit_from_definition`; `check_repeated_members` is called on the file's text alone |
| | Offered for a file with no system the app can use | true | `CrsAssertionForm`, two refusal codes |
| | The advice | true | the form offers both routes |
| 126 | A change starts a load and does not stop the last | true | `reissueUnrestricted` |
| | Can be refused; code in the Filter section; old filter stays | true | `acquire`; `FilterPanel`'s refusal block |
| | Map already emptied; asked once more; fills by itself | true | `applyFilter`'s catch |
| | **Second refusal: stays empty; wait, then pan or zoom** | true | a frame is set, so the view is planned |
| | **Before the first load ended: only a new change helps** | true | `no-frame` |
| | Replaced load not shown, not stopped by Cancel | true | `onBatch`, `relinquishFill` |
| Opening | Not a release; the link; lists differ; numbers differ | true | the merge paper; the link has QUICKSTART's form |
| | Two parts; where to look for main | true | one second-level heading; eight "On `main`" notes in items 1 to 16 |
| | No line says how fast the app is | true | time words searched: only waits and file units |
| Heading | Both clauses on v0.2.0; the two branch names | true | items 90 and 105; both names occur |
| N9 | Heading quoted; items 19 to 23 in the row's order | true | the five subjects match |

**Item 101, the refused filter, traced.** `reissueUnrestricted` empties the map before the request. The catch in `applyFilter` then asks for the earlier filter over `getLastViewportBbox()`. After a pan or a zoom that is an area, so it is refused for want of a covering. Before any pan it is empty, and the recovery works. The sentence says exactly that.

## 2. The comments

By script, all 39 symbol and file pairs I listed from the comments (C1's two included) exist where named, and by reading each does what its comment says. Notes, none blocking:
- **94:** four files are named; many more hold marked strings. "Among others" would be right, and `engine/src/wkb.rs` is where the operator left marks.
- **101, not settled:** "on a build for version 0.2". The human's answer of 2026-12-06 (block vi, P5) supports the rest: something was drawn, and the error was in the Console alone. I did not check which build it was.
- **101:** "writes the session log alone" is loose, since that write is itself a Console entry (item 67). Harmless in a comment.
- **126:** after a *refused* change, the last accepted load still runs and Cancel does stop it. The sentence speaks only of a replaced load, so it holds. Worth a clause in the comment.

## 3. The six that do not come

- **96:** repaired. `onKeyDown` in `CommandBar.tsx` returns when its draft is behind the newest one.
- **97:** repaired. `handleViewportChange` plans once more in the branch `plannedUnderFlag && fits`.
- **102:** said by items 107 and 113, but for its clause on EWKB rows. Item 31 speaks of Z and M names at the open and of rows of another type, not of these flags. It needs one sentence (C6), not an item.
- **118:** repaired in both halves. `relinquishFill` calls `cancelViewportDebounce` first, and a first load that ends cleanly after a Cancel now plans the view. The architect's narrow case (a zoom animation still running after the press) needs timing: name it in the record, no item.
- **122:** said by item 107, third to sixth sentences.
- **125:** repaired. A failed first load no longer enters `failedCoveringTerminals`; item 113 says what the line then says.

## 4. The items the ruling does not name

- **115:** the v0.2.0 list has no item 115. Nothing to answer.
- **116:** true of main by reading: the cleanup in `WorkingCanvas.tsx` ends a context only when the map had been given one. No item of main says it. ADV-2026-12-26-47 item 1 rules that it does not go to main.
- **117:** true of main at this commit by reading: an area cut at the budget sets the over-budget flag again while it is in view. No item of main says it. If its repair is not merged when this list lands, main's list is silent on a fault that QUICKSTART tells v0.2.0's users of. For the advisor.
- **119:** not true of main as worded; item 108 says what holds.
- **120:** said by item 109, with item 53.
- **121:** not true of main as worded, since dates are shown and can be filtered; items 111 and 112 say what holds.
- **124:** about test runs of the release branch's development builds. I found nothing that ties it to main, and no item of main says it.

## 5. Contradictions

None. Compared: items 9, 31, 53, 56, 64, 67, 68, 85, 90, 104, 107, 108, 109, 111, 112 and 113, and QUICKSTART. Two near ones:
- QUICKSTART says that without a covering the view cannot be queried and that this is refused. Item 101 agrees and adds the first 10,000 rows. QUICKSTART speaks of v0.2.0 and links that list.
- Item 113 says that following the advice to pan or zoom does not always help. Item 101 says the same of its own case.

## 6. The reader

- **Could be taken wrongly:** only C1, C2 and C4. A suggestion for 95: it does not say where the refusal shows; by item 85 it is the attention strip, and Dismiss removes it without filling the map.
- **Figures:** the only one is 10,000, and its source is `UNTILED_FIRST_LOOK_ROW_LIMIT`.
- **Memory and display scale:** no word on either in any NEW text.
- **The next free number:** 127 is right. 115 was used by neither list, but skipping it does no harm.

## Files read, in part unless said

- D:/wt-data/docs13-1227/architect-draft.md, whole.
- In D:/wt/read-merge506-57427238:
  - `KNOWN-LIMITATIONS.md`, `QUICKSTART.md`, `frontends/shell/MANUAL-WALKTHROUGH.md` (row N9)
  - under `frontends/shell/src`: `App.tsx`; `filter/FilterPanel.tsx`; `canvas/WorkingCanvas.tsx`, `canvas/tileIngest.ts`, `canvas/tileResidentSet.ts`; `residency/candidateArmSession.ts`, `residency/residencyStatus.ts`; `streaming/tileViewportStreamManager.ts`; `admission/CrsAssertionForm.tsx`, `admission/AdmissionPanel.tsx`; `console/recorder.ts`, `console/ConsolePanel.tsx`; by search `CommandBar.tsx`, `Legend.tsx`, `FeatureTab.tsx`, `surfaceRegistry.ts`
  - under `engine/src`: `dataset.rs`, `geoparquet.rs`, `geoarrow.rs`, `stream.rs`, `pool.rs`, `crs.rs`, `wkb.rs`; and `kernel/src/skp.rs`
  - under `state`: the merge paper, ADV-2026-12-26-47, ADV-2026-12-27-04 and -05, the human's block vi answers of 2026-12-06 (by search)
- In D:/wt/read-v02-6e98e032: `KNOWN-LIMITATIONS.md`.
- My scripts, in D:/wt-data/docs13-1227/r: `list.mjs`, `item.mjs`, `check.mjs`. No file of either checkout was changed.

No call was refused.

---

**Filed by the custodian as the reviewer gave it, unchanged.**
