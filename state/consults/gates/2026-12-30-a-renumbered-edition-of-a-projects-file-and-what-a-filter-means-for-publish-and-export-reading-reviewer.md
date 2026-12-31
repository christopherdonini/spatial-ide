READ: question 1 — things that name a feature 5 (by id 5, by row 0), silent changes of meaning 5; question 2 — operations read 2, the rule kept 1, in part 1, not kept 0; question 3 — complete before the end of the stream yes, the click's facts true 5 of 6; question 4 — case B true in part; findings 11, already in the limitations list 0; at fbece3da2

REPORT PATH: state/consults/gates/2026-12-30-a-renumbered-edition-of-a-projects-file-and-what-a-filter-means-for-publish-and-export-reading-reviewer.md

Read, not run. The checkout was clean before and after. The floor script gave exit 0 first and last.

# Question 1. A renumbered edition

**What names a feature.** "By id" means that stored text can hold a feature's key value. Nothing stores a row.

| # | Stored thing | Written | Read |
|---|---|---|---|
| 1 | Project: the filter's text | `Workspace.filter`, kernel/src/project/file.rs:82; built by `workspaceOf` in saveProject.ts | `handleReopened`, frontends/shell/src/App.tsx:1293 |
| 2 | Project: each filter card's text | `Workspace.clauses`, same | same, through `combineClauses` |
| 3 | Project: Colour by, a column and up to 64 values | `toStyleDocument`, frontends/shell/src/style/document.ts:163 | `readStyleDocument`, same file:232 |
| 4 | Session record: `filter.apply` | `prepare`, kernel/src/session_history.rs:696 | `handleRecovered`, App.tsx:1332 |
| 5 | Session record: `style.set` with a match | `style_params`, session_history.rs:726 | same |

Three more things do not name a feature:
- The declared identity column (project and record header) names a column. It decides which numbers are ids.
- The saved view is a coordinate system, a centre and a zoom.
- A selection, the inspected feature and the pin are never saved. The save says so (`SELECTION_NOTICE`).

**What the reopen compares.** `DatasetRef::check` (kernel/src/dataset_ref.rs:321) compares:
- file size, modification time, footer length and footer hash;
- the asserted coordinate system;
- the declared identity column's name.

It does not compare columns, row count, bounds or ids.

| Outcome | Words on screen |
|---|---|
| Nothing differs | none |
| Something differs | "The project opened with the current data. The data differs from what the project recorded when it was saved.", then the parts that differ (reopenNotices.ts:39) |
| The same, after choosing a file | "The project opened with the file you chose, and it records that file's place when you save it. That file differs from what the project recorded when it was saved.", then the parts |
| The Colour by column is gone | "Colour by was not restored because the column {column} is no longer available for colouring. …" |
| A filter's column is gone | opens with an empty map and a refusal (item 95) |
| The identity column is absent where declared, or holds a null, a negative or a repeated value | the open is refused, `IdentityUnusable` |

**Survives unharmed.** The view, one-colour style, and any filter or colour on a column whose values did not change. If only the row order changed, everything saved survives, because nothing saved names a row.

**Would silently change its meaning.** In each case the project was saved over the old edition, then the file was replaced. The screen says at most the general sentence above. No line names the filter, the colours or the ids.

| # | Saved | The file became | Now untrue |
|---|---|---|---|
| M1 | a filter or card `id = 37` | 37 is another feature | "Applied: id = 37" shows another feature |
| M2 | a filter naming two ids | one id is gone | the filter reads as two and draws one |
| M3 | Colour by on a text key | the keys were given out anew | colours sit on other features, or fall to Other |
| M4 | a declared identity column, or the file's own `id` | the column is there, renumbered; or `id` is gone | ids mean other features; or features are known by row position |
| M5 | an unsaved session with a filter or colours on a key | renumbered before Recover | as M1 to M3 |

Two conditions remove even the general sentence:
- **After a save.** Each save rebuilds the recorded file facts from the file now open (`DatasetRef::linked`, kernel/src/project/mod.rs:352). The next open finds no difference.
- **When no compared fact differs, or one was not taken** (item 19 gives that limit for the open session).

**Recovery of an unsaved session.**

| Case | Compared | Said |
|---|---|---|
| Offered at start, not in a project | the record's header against the file (`adopt_new`, kernel/src/recovery.rs:1074) | "[P6 placeholder] {file} has changed since then: {components}." |
| Offered after a project opens | nothing by Recover itself (`adopt_bound`, recovery.rs:1133) | only the reopen's sentence, already standing |

A recovered filter whose column is still there is applied whole in both.

**The two-ids case (adv-39 item 5).**
- The reopen says only that the file differs. Nothing compares the members of a filter with the data, and `id IN (3, 7)` stays valid with 7 gone.
- In the same window the sentence stays after a save. Its route ends only at the next open (`reopen-notice`, frontends/shell/src/conditions/conditions.ts:52).
- After a save and a second open it is gone.

A run would have to show four things:
1. The sentence at the first open, with the filter shown whole and one feature drawn.
2. No line naming the missing id.
3. The sentence still in Problems after Save.
4. No sentence at the second open.

**What follows for the order of the project pieces.**
- `reopened-project-starts-from-its-saved-filter` neither needs this nor makes it worse. It concerns the mark a save writes.
- `reopened-project-lost-before-a-save-is-offered-as-that-project` does depend on it. A record's header is made from the file open when the first step is recorded (session_history.rs:321). For a project reopened over a new edition, that is already the new edition. Recover would then find no difference while it applies the project's old filter and colours. Its form must compare with the project file's own facts as well. So the renumbering question is best settled before that form, or inside it.
- Any cure must act at the reopen or before the first save, because the save removes the only trace.

# Question 2. A filter, and what Publish sends

There is one export, "Export interactive map…", with two scopes. No other format exists: the command list in frontends/shell/src-tauri/src/lib.rs holds only the publish commands. The console's copy button copies console text, not features.

**Rows sent.** `PublishScope::to_query`, frontends/shell/src-tauri/src/publish.rs:94. No scope carries a filter.

| Condition | Whole dataset | Current view |
|---|---|---|
| Filter applied | every row | rows whose stored box meets the map's extent |
| Filter typed, not applied | the same | the same |
| A card off | the same | the same |
| Map shows part of the data | every row | that extent, including features the map did not load |

**Words before the press** (`PublishControls`, frontends/shell/src/publish/PublishPanel.tsx:610).

| | Whole dataset | Current view |
|---|---|---|
| Rows | "row scope: the whole file — every row the dataset contains" | "[P6 placeholder] row scope: the map's extent when this export's summary was taken (…) — not the whole file" |
| Filter in force | "[P6 placeholder] your filter is not applied to this export: the rows it hides on the map are exported too" | "This export uses the map extent, not your filter. It can include features your filter hides." |
| Filter only typed, or every card off | none (`filterActive`, App.tsx:2795) | none |
| Selection | "[P6 placeholder] The selection is not used. The export covers the row scope chosen above." | the same |
| Count | none | none |

With some cards on, the filter counts as in force. The button is off until the summary is shown. If the view or the filter changes after that, the export is refused and says why.

**Words after, both scopes:** "Exported.", with Rows and Partitions. The scope and the filter are not repeated. When the outcome could not be audited, no row count is shown.

**The rule.**

| Operation | Verdict | Why |
|---|---|---|
| Whole dataset | in part | It says which records. The count is known: `describe.row_count` holds it (kernel/src/skp.rs:2113), the Layers panel shows it as "Row count", and the export's own ceiling check reads the same number (`predicted_features`, kernel/src/publish/ceilings.rs:173). The panel does not say it. |
| Current view | kept | It says which records. The count is not known then, and nothing claims one. |

**Limitations items that already say one of these:**
- 8: the filter is never sent, with both sentences.
- 5 and 6: the ceilings, and a predicted count in a refusal.
- 90: features left out of Current view by their stored box.
- 107: an unreadable row stops an export, and an export does not use the filter.
- 42: an earlier fault of the area sent, retired on main.

None says that the known count is not shown.

# Question 3. The resident set and the click

**Complete before the stream ends: yes.** `isTileComplete` (frontends/shell/src/canvas/tileResidentSet.ts:140) is true after the first untrimmed batch. Its one product caller is `isTileCompleteInCandidateSet` (WorkingCanvas.tsx:1916). That is read in three places in candidateArmSession.ts, and each is paired with the stream's end:

| Reader | Pairing |
|---|---|
| `isTileWhole`:692, for `isFillComplete` | false first while any tile is tracked (:757), and `tilesEndedShort` |
| `isTileWhole`, for planning | a tracked tile is skipped first (tileViewportStreamManager.ts:626) |
| `shownViewIsPlanned`:700 | read only after `lookDeliveredAll`, set at a Completed end (:1594) |
| `unplacedRowLost`:1688 | read only once the answer has ended (:1783) |

No fault follows today. The doc comment, ready to enter in place of the present one:

```
  /** True iff `tileKey` is resident (`isTileResident`) and not partial (`isTilePartial`): nothing it has delivered so far was cut, and no row it lost is missing from the map.
   *
   * **It does not say that the tile's stream has ended.** It is true from the first batch that was not trimmed, while more batches are still to come, because this class knows no streams. A tile whose stream failed after such a batch, or that a Cancel stopped, reads complete here too. A caller that needs "everything this tile's box holds is here" must also read the stream's end. In `candidateArmSession.ts`, `isTileWhole` adds the tiles whose latest stream ended short, `isFillComplete` answers false first while any tile is tracked, the first look's key is read only after `lookDeliveredAll`, and the unplaced rows' key only once their answer has ended. Planning (`tileViewportStreamManager.ts`) skips a tracked tile first.
   *
   * False for a tile that was never ingested: a caller that must tell "missing" from "partial" reads `isTileResident` or `isTilePartial`. */
```

**The node's facts.**

| Fact | Verdict |
|---|---|
| The limitations list did not hold it | true |
| Every click that finds nothing shows "Last click: no feature there." | true while the session stands (FeatureTab.tsx:116) |
| In Navigate with nothing pinned it clears the inspected feature | true (clickEffect.ts:51) |
| It records a row | in part: only when an inspected feature was there to clear |
| Whether or not the view has finished loading | true: `handleClickPick` (App.tsx:2252) reads no fill state |
| While a filter is replaced, a feature can be missing from the drawing | true: the map is cleared first (`reissueUnrestricted`) |

**Which reading says that the fill is complete.** `currentSettledState()` answering `settled-complete` (candidateArmSession.ts:794). It reads `isFillComplete`, no waiting camera change and no running first load. The App receives it as the status that shows "Showing all features in view." The App's own `viewComplete` cannot serve: on the shipped arm the scan state is only issued, reset or cancelled, never complete.

**The sentence, ready to enter as an item of its own:**

> If you click a place whose features are not loaded yet, or were not loaded, the Feature tab says *"Last click: no feature there."* although the file can hold a feature there, and in Navigate the click also clears the inspected feature unless it is pinned; click again once the status bar says *"Showing all features in view."*

| Clause | Checked |
|---|---|
| not loaded yet | a pick reads only what is drawn (`resolveClickPick`, clickPick.ts:45) |
| or were not loaded | the same after a Cancel, a full render budget or a failed load |
| the line | FeatureTab.tsx:116 |
| Navigate, inspected, pinned | clickEffect.ts:51 |
| the status words | residencyStatus.ts, `residencyStatusText` |

# Question 4. Case B

| Clause | Verdict | Symbol |
|---|---|---|
| The next open, with no save, opens the chosen file | true | `locations.json` is written inside the open, kernel/src/project/mod.rs:864; read by `data_at`:1148 |
| A second folder, "The same project", reads the same record | true | `Place::Same` keeps the identity |
| "A copy" is looked up through the original's record, then gets its own | true | :775 and :857 |
| The first open must have been closed, or the lock refuses | true for the same project, **untrue for a copy** | the lock is on `identity`, new for a copy (:784) |
| The notice if the file differs, nothing if not | true | `reopenApply`, openProject.ts:141 |
| If the write fails, the data is closed and the open refused | true | :869 |
| `project.spatial` is rewritten only by the answer `copy` | true | :797 |
| A re-link with `copy` writes only the new identity's record | true | `identity_dir`:791 |
| No way to choose another once the record names a file that exists | true | `relinkOffer`, AdmissionPanel.tsx:164 |

A chosen file that the engine refuses is not recorded, because the write comes after the open.

**The sentence, ready to enter as its own item, next to 73, which is case A only:**

> When a project's file does not hold the place of its data, as when the data is outside the project folder, and you choose another data file for it, this computer keeps your choice as soon as the project opens, saved or not, and from then on Open project opens that file and offers no other while a file is at that place; if it was the wrong file, close the app, move or rename that file, open the project again, and choose the right one when the app says that the data file was not found.

| Clause | Checked |
|---|---|
| outside the project folder | `judge`, kernel/src/project/resolver.rs:66; also a link, or a path the file cannot spell |
| keeps your choice as soon as it opens | mod.rs:864 |
| offers no other while a file is there | `relinkOffer`: only after not found, or a refused place in the project file |
| move or rename, then not found | `data_at`:1172, `NotFound` only |
| the choice is then offered | AdmissionPanel.tsx:689 |

"Close the app" is my caution. Only a run shows whether Windows allows the rename while the file is open here. I found no way inside the app.

# Findings

No grade is given.

| # | Case | Untrue or missing | What settles a doubt |
|---|---|---|---|
| F1 | M1 | No line says that a saved filter or card may now mean other features | a run over a renumbered file |
| F2 | M2 | No line says that a member is gone | the four-step run above |
| F3 | M3 | No line says that saved colours may sit on other features | a run with a text key |
| F4 | `id` gone, none declared | The check names only file differences: it compares declared columns, and both sides are none. Item 95 holds only the empty map when the filter names `id` | a run; the Identity line should change |
| F5 | Reopen, Save, reopen | The save removes the only trace of the change | the same run, second open |
| F6 | The second project node | Recover would compare with a header made from the new edition and say nothing | its form names both comparisons, with a test |
| F7 | Whole dataset | The known count is not said. The comment on `OUTCOME_SUMMARY` in publish.rs says that no count is known yet, which is untrue for the whole file | the code settles it |
| F8 | Either scope, with a selection | The summary says "containing the selected rows", under a line saying that the selection is not used | the code settles it |
| F9 | The click | The same line shows on a view that settled incomplete. The cure's words "still loading" would be untrue there; the form needs a second case | a run: Cancel, then click an empty place |
| F10 | `isTileComplete` | Its comment does not say that the stream may still run | the comment above |
| F11 | Case B, "A copy" | The page's clause on the lock is untrue for a copy | the code settles it |

Also confirmed: in case B the notice "it records that file's place when you save it" is not the whole truth, since the place is already recorded at the open. The advisor has this already (adv-39 item 1), so it is not counted.

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
