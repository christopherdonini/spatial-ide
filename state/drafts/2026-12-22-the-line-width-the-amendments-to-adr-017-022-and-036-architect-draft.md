LINE WIDTH AMENDMENTS DRAFTED AT 3e6e5ffc: the consult holds in the code no: in seven places, listed in item 1 (the main one: an older build with Recover offers only Discard for any history this build leaves); places that touch a style's version 32; format: version 2 for line and point; step: new action; file version of the session history stays (`actions` rises from 2 to 3); SKP literal rises; ADR-017 yes, ADR-022 yes, ADR-036 yes, another none (SKP-V0.md, a specification, takes its section 8 entry); publish or export sends or says otherwise no; before bundle v2 possible; pieces 1; files about 32 plus the mechanical literal renames; lines about 1000; posture docs/09 changes nothing, admission changes nothing, page calls changes nothing (two requests' values and two files' shapes named apart in item 9); open points 14

This is a draft by reading alone at 3e6e5ffc862afa50e9c2ad81409e646ba5bf553b. No test, build or command was run. Spans marked verbatim are copied byte for byte. Everything else that restates a document is a paraphrase.

---

## 1. The reading first

### 1.1 What the consult's Part B has otherwise

Its main line holds: the constant, the casing, the need for a new action, no undo, the size of the piece. Seven points are otherwise.

1. **An older build and the history.**
   - The consult says an older build keeps the new step byte for byte. The reader does: `session_history.rs`, `check_intent`.
   - The product offers no Recover, though. `recovery.rs`, `judge`, answers `CannotBeOffered{LaterVersion}` for any header whose `actions` is above its own `ACTIONS`. `header_object` writes `ACTIONS` in every header.
   - So once this piece registers a third action, a build of today's main offers only Discard for **every** crash record the new build leaves. That includes a polygon session with no width step in it.
2. **An adopted older record keeps `actions` 2.** `adopt_new` and `adopt_bound` cut the file and continue it, and the header is not rewritten. A width step appended there would sit under `actions` 2, which ADR-036 section 3 has a reader refuse. The piece must rewrite the header (item 4).
3. **`renderer/style-ts/src/style.ts` need not change, and should not.** The bundled viewer is built from it, so an edit changes the viewer's bytes and the hashes in every manifest. A second module that only the shell imports avoids that.
4. **`App.tsx`, `handleRecovered`, reduces only `style.set` steps.** A new action would be dropped without a word unless it is added there.
5. **Reset on a layer that is not a line** would record a width step the kernel refuses, unless Reset leaves the width alone there.
6. **Files the consult's list lacks:** `project/saveProject.ts` (its input has no geometry), `project/openProject.ts`, `workspace/workspaceState.ts`, `canvas/WorkingCanvas.tsx`, `kernel/src/project/mod.rs` (`differs`).
7. **`CompiledStyle::manifest_json` has no caller.** The manifest takes the constant `STYLE_VERSION` in `publish/mod.rs`, `build_manifest`.

**A finding beside the piece.** ADR-017 section 3's status note says the unknown-key rule is enforced on both sides. `Style.parse` in TypeScript does not refuse unknown keys, ranges, colour spellings or a missing fallback; Rust does. Every product path goes through Rust, so nothing wrong reaches a user. The new TypeScript module refuses unknown keys itself. The old one is left as it is (open point 13).

### 1.2 Every place that touches a style's document or its version

"v1" and "v2" are style versions.

| # | File and symbol | With version 1 today | With version 2 |
|---|---|---|---|
| 1 | `renderer/src/style.rs`, `parse` | Checks root keys, then the version, then the layer; refuses any version but 1 | Admits 1 and 2, with geometry and size member by version; refuses 3 and above |
| 2 | same, `StyleDocument` | Four members, no geometry, no version | Gains the geometry and its size, so no caller can lose them |
| 3 | same, `to_canonical_json` | Always writes 1 and `polygon` | Writes the document's own version, geometry and size |
| 4 | same, `match_column`, `case_values` | Walk the four members | Unchanged: a size has no match |
| 5 | `renderer/src/compiled.rs`, `compile` | Compiles for a bundle and for the match-column check | Refuses any version but 1 (item 5) |
| 6 | same, `CompiledStyle::manifest_json` | Writes the constant; no caller | Unchanged |
| 7 | `renderer/style-ts/src/style.ts`, `Style.parse` | Refuses any version but 1 | Unchanged, byte for byte |
| 8 | `renderer/bundle-viewer/src/manifest.ts` | Reads the `style_version` integer | Unchanged |
| 9 | `renderer/bundle-viewer/src/main.ts` | Calls `Style.parse`; shows its refusal | Unchanged: refuses 2 with today's words |
| 10 | `renderer/tests/data/style-agreement.json` and its readers | Pins v1 in both languages | A second vector file for v2, read by a Rust test and a shell test |
| 11 | `kernel/src/publish/mod.rs`, `preflight_pinless_parts` | Calls `compile` after the encoding check | Unchanged; carries the new refusal as `publish.style` |
| 12 | same, `build_manifest` | Writes `STYLE_VERSION` | Unchanged; true because `compile` yields v1 only |
| 13 | `kernel/src/bundle/mod.rs`, the manifest's style block | Writes `style_version` | Unchanged |
| 14 | `kernel/examples/verify-bundle.rs` | Compares the manifest's version with the document's | Unchanged |
| 15 | `kernel/src/bin/publish-bundle.rs`, `--style` | Reads a file and hands it on | Unchanged; a v2 file is still refused |
| 16 | `frontends/shell/src-tauri/src/publish.rs`, `style_attributes` | Reads the match column, best effort | Unchanged |
| 17 | `kernel/src/project/file.rs`, `style_document` and the writer | `style::parse`, then demands the canonical form | Same code; admits v2 through `parse` |
| 18 | `kernel/src/project/mod.rs`, `workspace_of` | Parses the style of `save_project` | Same code |
| 19 | same, `opened_of` | Gives the style back in canonical form | Same code |
| 20 | same, `differs` | Compares each property a step set with the saved style | Compares the line width too; a document with no `line_width` differs from a reached width |
| 21 | `kernel/src/session_history.rs`, `style_params` | Wraps one value in a v1 polygon document and parses it | Unchanged for `style.set`; the new action wraps its width in a v2 line document |
| 22 | same, `REGISTRY`, `check_intent`, `Reached` | Two actions, five properties | Third action; `Reached` gains the width |
| 23 | `kernel/src/recovery.rs`, `fill_of`, `key_of`, `KeptIntents` | v1 wrapper for a fill; five keys | `fill_of` unchanged; a sixth key |
| 24 | `protocol/skp/src/v0/commands.rs`, `style` of save and open | Any JSON object, documented as section 5a's | Shape unchanged; the doc comment widens |
| 25 | `style/document.ts`, `toStyleDocument`, `StyleDocumentV0` | Always v1 `polygon` | Stays the v1 producer; a second producer writes v2 for a line |
| 26 | same, `readStyleDocument` | Null unless 1 and `polygon` | Also reads v2, given the layer's geometry |
| 27 | same, `parseStyleState`, `resolveDrawParameters`, `toResolvedDrawParams` | `Style.parse` over the v1 spelling | Unchanged for the four; the width is passed beside them |
| 28 | `style/StylePanel.tsx`, the shown document | Shows v1 | Shows v2 for a line; must be told the geometry |
| 29 | `publish/PublishPanel.tsx` | Sends the v1 document | Unchanged: keeps the v1 producer |
| 30 | `project/saveProject.ts` | Saves v1 whatever the geometry | Saves v2 for a line, v1 otherwise |
| 31 | `project/openProject.ts` | Null gives the default style with `STYLE_NOT_APPLIED_NOTICE` | Reads v2; the notice stays for what it cannot read |
| 32 | `style/Legend.tsx`; `canvas/WorkingCanvas.tsx`, `drawParamsFor` | Resolve through the v1 spelling | Legend unchanged; the canvas also passes the width |

`App.tsx` (`handleReopened`, `handleRecovered`, `handleStyleChange`, `handleStyleCommit`), `workspace/viewTransitions.ts`, `canvas/buildLayers.ts` and `canvas/highlightLayers.ts` carry style values but no document. They change, and are counted in item 8.

---

## 2. The format

### 2.1 Grammar

```text
{"style_version":2,
 "layer":{"geometry":"line",
   "fill_color":<colour value>, "fill_opacity":<number value>,
   "outline_color":<colour value>, "outline_width":<number value>,
   "line_width":<size value>}}

{"style_version":2,
 "layer":{"geometry":"point",
   "fill_color":<colour value>, "fill_opacity":<number value>,
   "outline_color":<colour value>, "outline_width":<number value>,
   "point_radius":<size value>}}

<size value> = {"literal": <number>}
```

- Every member shown is required, in that order. There is no default inside the document.
- The four shared members keep section 5a's spelling, ranges and match form. At most one match stands in the whole document, and only on one of those four.
- `line_width`: CSS pixels, 1 to 64 inclusive, a fraction allowed. In canonical form 2 is written `2.0`.
- `point_radius`: CSS pixels, 1 to 64 inclusive, a fraction allowed. The range is my proposal (open point 3). Today's drawn radius is 4.
- A size is a literal only. A `match` there is an unknown key.
- Unknown keys are refused at every level: the root, `layer`, each value object, a match and a case. `line_width` in a point document, `point_radius` in a line document, and either one in a version-1 document are unknown keys.
- The root keys stay `style_version` and `layer`. This matters: `parse` checks the root's keys before the version, so an older build gives its version refusal and not an unknown-key refusal.
- `polygon` under version 2 is refused, so that one style has one spelling and one hash.

### 2.2 What the members mean, by geometry

| Member | Polygon (v1) | Line (v2) | Point (v2) |
|---|---|---|---|
| fill | The area | The line's own colour and opacity | The circle's area |
| outline colour, width | The stroke | The casing beneath: `outline_width` px showing on each side, so it is drawn at `line_width` + 2 × `outline_width`; 0 draws none | The circle's stroke; 0 draws none |
| size | None | The line's width, independent of the casing | The circle's radius |

### 2.3 Examples

Polygon, which stays version 1:

```json
{"style_version":1,"layer":{"geometry":"polygon","fill_color":{"literal":"#4285f4"},"fill_opacity":{"literal":0.35},"outline_color":{"literal":"#000000"},"outline_width":{"literal":1.5}}}
```

Line:

```json
{"style_version":2,"layer":{"geometry":"line","fill_color":{"literal":"#4285f4"},"fill_opacity":{"literal":0.8},"outline_color":{"literal":"#000000"},"outline_width":{"literal":1.0},"line_width":{"literal":5.0}}}
```

Point:

```json
{"style_version":2,"layer":{"geometry":"point","fill_color":{"literal":"#4285f4"},"fill_opacity":{"literal":0.8},"outline_color":{"literal":"#000000"},"outline_width":{"literal":1.0},"point_radius":{"literal":4.0}}}
```

### 2.4 Which version a writer writes

| Layer | Writes | Why |
|---|---|---|
| Polygon | 1 | Version 1 says all of it. An older build keeps reading the project, and a bundle needs version 1 |
| Line | 2, always, even at 2 px | The document then says `line` and holds its width. A version that depended on the value would make one layer's file switch versions |
| Point | 1, as today | No control exists, so a point writer would have nothing to say. The reader admits it already (open point 4) |

---

## 3. Compatibility

"Main before" is main at 3e6e5ffc. "New" is the build with this piece.

| Build | On | What happens, by symbol | What the user reads |
|---|---|---|---|
| New | v1, polygon layer | `style::parse`, `readStyleDocument`; all as today | Nothing new |
| New | v1 saved for a line layer | The four values apply; the width is the default 2, not one carried from the layer before. The map looks as it did when saved. The next Save writes v2 | Nothing |
| New | v1 saved for a point layer | As today, radius 4 | Nothing |
| New | v2 line, line layer | `parse`, `opened_of`, the v2 module, `readStyleDocument` | Nothing |
| New | v2 line, layer now another geometry (a re-link) | The four shared values apply; the width does not | A possible notice, without words here (open point 7) |
| New | v2 point | Read; the four values apply; the radius is not applied, because no layer takes it from the style. The next Save writes v1 and drops it | **A silent loss if it could occur.** No build writes this, so only a hand-made file reaches it. My default is to show the existing `STYLE_NOT_APPLIED_NOTICE` route and apply nothing (open point 4) |
| New | version 3 or above | `parse` refuses; the project is not opened | Kernel refusal plus `REOPEN_REFUSAL_NOTICE` |
| Main before | v2 project file | `file.rs`, `style_document`: `UnsupportedVersion`, carried as `skp.project_file_refused`, path `$.workspace.style`. The whole project is refused. A save over that folder is refused too (`SaveFailure::FileRefused`). Nothing is lost | The kernel's refusal; then, verbatim: "The project was not opened in this window." |
| Main before | v1 project saved by New (polygon, point) | Opens | Nothing |
| Main before | History left by New, **any** session | `judge`: later version; the steps are kept, never applied | `LATER_VERSION_TEXT`, with Discard only. Discard, if pressed, removes the steps |
| Main before | A bundle New published | Unchanged: `style_version` 1 | Nothing |
| v0.2 candidate | v2 project file | By its forms it has save, open and `record_step`, and the project refusal is the same as main's. The branch's code was not read. **Marked: run R1** | Expected as main's, not confirmed |
| v0.2 candidate | History left by New | By its forms it has no recovery commands, so it neither offers nor clears the record. A project's record left by another run should leave an open unbound: its steps go to a record of its own, and the saved-here mark is withheld. **Marked: run R1** | Expected: nothing |
| v0.2 candidate | A bundle | Unchanged | Nothing |
| v0.1.0 | v2 project, history | It predates project files, `record_step` and line layers. No route opens either file | Nothing |
| v0.1.0 | A bundle | Unchanged | Nothing |
| A published viewer, any age | A v2 `style.json` | `Style.parse` refuses, state `style-unsupported-version`. No product path writes such a bundle | Today's words |

**The cost, plainly.** A line project saved by the new build does not open in main before the piece or, as expected, in the v0.2 candidate. A crash record of the new build, of any geometry, cannot be recovered by main before the piece.

---

## 4. The step

- **New action**, proposed name `style.set-line-width` (open point 5). `kind` `style`; effect: workspace mutation (ADR-006 class 2).
- **`params`:** `{"width":{"value":<number>,"unit":"px"}}`, 1 to 64. This is ADR-036 section 6's quantity form.
- **Collapse key:** (the action, `lineWidth`, the layer). Wide collapse: yes. `dependencies` names no field.
- **Why not a sixth property of `style.set`:** that changes the closed shape of a registered action. ADR-036 section 3 then demands a `version` increment, and an older build would refuse the whole file instead of keeping the step.
- **The file's versions:** `version` stays 1; `actions` goes from 2 to 3. The literal goes from `skp/0.18` to `skp/0.19`, because `record_step` and the reply of `recover_session` gain a value. The SKP-V0.md entries for 0.10 to 0.13 are the precedent.
- **`record_step` refuses** as `skp.style_value_not_admitted`, property `lineWidth`, when the width is outside the range or the open is not a line.
- **The range in the reader:** `S::Num(max)` checks from 0 only. A lower bound of 1 needs one more shape in the table.
- **Recover in this build:** the last width among the kept steps is applied with the other style values, through `styleTransitions`. No step is recorded.
- **Continuing an older record:** when Recover adopts a record whose `actions` is below 3, the header is rewritten with 3 before any later step. The rewrite is a whole-file replacement, as `copy_under` does it. No step line changes. Recover is the only path found that continues another run's record.
- **Recover in an older build:** not offered (item 3).
- **One edit, one step:** each tick of the slider draws through `onChange`. The native `change` event records one step through `onCommit`.
- **Reset:** on a line layer, one step per property that differs from the default, the width included. On any other layer the width is neither changed nor recorded.
- **No action for a point radius:** nothing would call it.

---

## 5. Publish and export

1. Nothing a publish or an export sends, writes or says changes.
2. A line or point file is refused before its style is read: `preflight_pinless_parts` gives `GeometryEncodingNotPublishable`.
3. The test is `a_line_encoded_dataset_refuses_at_preflight_by_name_before_any_pin_or_write`.
4. For a polygon file the app still sends the version-1 document, made by the same function, `toStyleDocument`.
5. The bundle's style file, its hash, the manifest and the approval's text stay as they are.
6. The approval shows the style's hash only, and that hash does not change.
7. The bundle viewer's source is not touched, so its files and hashes should stay the same. Run R2 confirms it.
8. The export of data carries no style.
9. A version-2 style can reach a publish by one route only: a file given by hand to `publish-bundle --style`.
10. Today that is refused before anything is written, under the code `publish.style`. It stays refused, under the same code.
11. The refusal moves from `parse` to `compile`, because the project file must now read version 2.
12. The sentence of that one refusal needs new words, since it says which versions the build implements. They are left open.
13. One new test must hold lines 9 to 11: a version-2 style with a polygon file, refused, with no file written.

---

## 6. The amendments

Three drafts. Each is appended at the end of its ADR and rewrites nothing above it. `<date>` is the day of acceptance.

### 6.1 ADR-017

```text
## Amendment 1 — style version 2: a line's width and a point's radius (<date>)

**Status:** Proposed.

**Context.** Section 5a's version 1 styles polygons only and has no place for a line's width or a
point's radius. The human asked for a line width that is set per layer, saved, and independent of
the outline width (T4). Section 3 says evolution proceeds by incrementing the version.

**Decision.**

1. `style_version` 2 is defined. It styles lines and points. Version 1 is unchanged and stays the
   only version for polygons; a reader refuses `"polygon"` under version 2.

       {"style_version":2,
        "layer":{"geometry":"line",
          "fill_color":<colour value>, "fill_opacity":<number value>,
          "outline_color":<colour value>, "outline_width":<number value>,
          "line_width":{"literal":<number>}}}

       {"style_version":2,
        "layer":{"geometry":"point",
          "fill_color":<colour value>, "fill_opacity":<number value>,
          "outline_color":<colour value>, "outline_width":<number value>,
          "point_radius":{"literal":<number>}}}

2. Members stand in that order and all are required. Unknown keys are refused at every level. A
   size member of the other geometry is an unknown key.
3. `line_width` and `point_radius` are CSS pixels, each in [1, 64], a double under section 2's
   grammar. Each is a literal only.
4. The four shared members keep section 5a's spelling, ranges, match form and resolution, and the
   rule of at most one match in the document.
5. Meaning. Line: the fill is the line; the outline is a casing beneath it that shows
   `outline_width` pixels on each side, so it is drawn `line_width` + 2 x `outline_width` wide.
   Point: the fill is the circle, the outline its stroke, `point_radius` its radius. An outline
   width of 0 draws none.
6. A bundle at `bundle_version` 1 carries style version 1 only. A publish given any other version
   refuses it before anything is written.

**Consequences.** A reader of version 1 refuses a version-2 document by its version, because the
root keys are the same. A later match on a size needs a further version. No bundle, manifest,
hash or viewer changes.

**What this does not decide.** Whether and how a bundle carries style version 2; how the bundle
viewer draws a line or a point; partitions for those geometries; `bundle_version` 2; a control or a
step for the point radius.
```

**Accepted sentences it changes or narrows, verbatim:**

- Section 5a, extended by a second version:
  > - `style_version` integer, `1` in v1. `layer.geometry` is the string `"polygon"` — v1 styles polygons
  >   only.
- Section 5a, still true of the four, which are now joined by a fifth member in version 2:
  > - Each of the four properties is **exactly one of**:

**Relied on and unchanged, verbatim:** section 3, "Additive evolution proceeds by incrementing the version"; Corrigendum 3, "**This exception is now spent.**" The amendment adds no member to any `bundle_version` 1 object.

### 6.2 ADR-022

```text
## Amendment 3 — style version 2 in the shell and the project (<date>)

**Status:** Proposed.

**Context.** Decision 1 makes section 5a's document the project's style model and says any future
version 2 must consider both consumers, the bundle and the working canvas. ADR-017 Amendment 1
defines version 2 for lines and points. A bundle carries neither geometry today.

**Decision.**

1. The project's style model is ADR-017's style document in the versions the build implements, now
   1 and 2. The layer's geometry decides which one is written: a polygon layer 1; a line layer 2. A
   point layer stays at 1 until a point radius can be set in the app.
2. The two implementations stay two. Version 2 in TypeScript lives in the same package,
   `renderer/style-ts`, as a module of its own that reads the size and hands the shared members to
   the version-1 reader. The bundle viewer does not import it.
3. Version 2 has its own agreement vector, read by both implementations.
4. The working canvas takes a line's width from the style. The default, 2 CSS pixels, is the
   shell's and not the document's.
5. A version-1 document on a line layer is drawn at that default, as it was when it was saved.
6. A committed change of the line width is persisted as one step of the action ADR-036 Amendment 5
   registers, and in the project file as part of the style document. This extends the grants of
   Amendments 1 and 2 to version 2, for those two stores only.
7. A Reset records one step per property it changes, the line width included on a line layer. On
   any other layer it neither changes nor records the line width.

**Consequences.** The publish guarantee of the Consequences holds for version 1. A style of version
2 is refused at a publish by name; its geometry is refused there already. An older build refuses a
project that holds version 2 and leaves its file unchanged. Consequence (a) stands: nothing is
undone, and no UI implies undo.

**What this does not decide.** Style version 2 in a bundle; a control for the point radius; several
layers; a style by category for a size; the lineage file.
```

**Accepted sentences it changes or narrows, verbatim:**

- Decision 1, no longer "unchanged" and no longer v0 alone:
  > 1. **Style v0 (ADR-017 §5a's document, unchanged) is the project's style model wherever a style
  >    exists** — not only in a bundle.
- Consequences, narrowed to version 1. It was already untrue in fact for a line or a point layer, whose publish is refused by geometry:
  > - One model, one refusal set, one meaning: a style that renders live in the shell cannot be
  >   refused at publish, and the published bundle's appearance is the working canvas's appearance —
- Consequences, true when written and superseded:
  > - The document shape is unchanged, so ADR-017's spent v1 schema-change exception is untouched.
- Amendment 1, extended to the new action: "a committed style edit is persisted as a `style.set` step in the session history ADR-036 defines (Proposed)."
- Amendment 2, extended to version 2: "the §5a style document is persisted in the project file, in the workspace member ADR-036 defines."

### 6.3 ADR-036

```text
## Amendment 5 — the line width: a third action, and style version 2 in the project file (<date>)

**Status:** Proposed.

**Context.** The human asked for a line width that is saved and recorded (T4). `style.set` has a
closed set of four properties. Section 3 lets a new action raise `actions` alone, while a change of
a registered action's shape raises `version`.

**Decision.**

1. One action is registered:

   | `actions` | Action | `kind` | Effect | `params` | Collapse key | Wide collapse |
   |---|---|---|---|---|---|---|
   | 3 | `style.set-line-width` | `style` | workspace mutation | `{"width":{"value":<number>,"unit":"px"}}`, the number from 1 to 64, as ADR-017 Amendment 1 admits a `line_width` | (`style.set-line-width`, `lineWidth`, the layer) | yes |

   Its `dependencies` name no field. It is recorded only on an open whose geometry is a line; on
   any other it is refused.
2. A steps file stays at `version` 1. Its `actions` is 3 in every file this version writes.
3. A record continued by a build that registers more actions than the record's header names is given
   the build's own `actions` before any further step is appended. Its project, datasets and step
   lines are not changed.
4. Amendment 1 item 1's `style` member holds an ADR-017 style document of version 1 or 2. The
   project file stays at `version` 1: the style document carries its own version, and a reader
   refuses one it does not implement. A line layer is written with version 2.
5. When a saved-here mark is decided, a line width the steps reach is compared with the document's
   `line_width`. A document that has none differs.

**Consequences.** A build that registers two actions keeps a file with `actions` 3 byte for byte and
does not offer to recover it, whatever its steps are. A build that does not implement style version
2 refuses the whole project file and does not write over it. No published operation gains a member.

**What this does not decide.** An action for a point's radius; undo; a lineage writer; an export's
copy of its steps.
```

**Accepted sentences it changes or applies, verbatim:**

- Amendment 1 item 1, widened to two versions, and the geometry now decides which is written: "`style`: an ADR-017 §5a style document, whatever the dataset's geometry, with its members in the order of §5a's canonical form (ADR-022 Amendment 2)."
- Section 6, applied: "`actions` counts the actions registered; a reader knows every action up to its own value." The table gains a row.
- Section 6, extended to the new action: "any other `style.set` step names none."
- Section 3, applied and unchanged: "Each new action increments it."; "Everything else needs a `version` increment."

**The one point to weigh in section 3.** It also says, verbatim, "a change of shape increments the version." I read the `style` member as a document with its own version, so the project file's shape is unchanged. The other reading raises the project file to version 2 and makes older builds refuse **every** new project, polygons included. My default is the first (open point 6).

### 6.4 Another document

- **`SKP-V0.md`** is a specification, not an ADR. It takes a section 8 entry for `skp/0.19` and changes in sections 10.2, 10.4, 11.2, 12.2 and 14.2.
- **ADR-034** needs nothing: its decision that a version-1 bundle carries polygons stands.
- **ADR-028** needs nothing: a line's width changes no cached geometry, only a layer property.

---

## 7. Order against bundle v2

**Style v2 can come first.** The human placed "a line geometry and a width in the style document" with style v2 and wrote B3 beside it (round 63, OPEN-3; round 62, OPEN-3 for the point). The node `briefb-b3-publish-v2` lists partitions, `bundle_version` 2, filtered publish and the replay; it does not name style v2. Taking style v2 out of B3 departs from the bracket in those two rulings, so it is for the human or the advisor to say (open point 1). T4 is the ground.

**What B3 then finds done:** the grammar for line and point; both readers; the second agreement vector; projects that already hold version 2.

**What B3 must not find decided for it:** that a bundle carries style version 2; the manifest's `style_version` other than 1; how the viewer draws a line, a point or a width; whether the viewer imports the second module; the partition for those geometries; the list of additions to `bundle_version` 2.

**What stands in B3's way on purpose:** the refusal in `compile`. B3 lifts it in the same change that defines the carrier.

---

## 8. What the piece will be

**One piece.** Split, the format or the step would land with no caller, which the caller rule forbids. The one member without a producer is `point_radius`. Its consumer is not designed, so the second exemption does not cover it by itself. It rests on the advisor's settled ruling that the radius gets its place now, and the form must name that ruling.

| Files | Product | Test |
|---|---|---|
| `renderer/src/style.rs`, `compiled.rs`, `lib.rs`; second vector; its Rust test | 90 | 120 |
| `renderer/style-ts`, the new module | 60 | 0 (tested from the shell) |
| `protocol/skp/src/v0/commands.rs`, fixtures, `SKP-V0.md` | 45 | 30 |
| `kernel/src/session_history.rs`, `recovery.rs`, `project/mod.rs`; kernel tests | 110 | 170 |
| Shell: `style/document.ts`, `StylePanel.tsx`; `canvas/buildLayers.ts`, `highlightLayers.ts`, `WorkingCanvas.tsx`; `workspace/viewTransitions.ts`, `workspaceState.ts`; `project/saveProject.ts`, `openProject.ts`; `skp/types.ts`; `App.tsx` | 145 | 160 |
| e2e: a line style suite, additions to `recover.mjs` | 0 | 70 |

About 450 product and 550 test lines. The literal `skp/0.18` stands in about 83 files; that rename is mechanical, is counted apart, and moves the version-refusal fixture from 0.19 to 0.20.

**Order of commits:** the accepted amendments; the renderer in both languages with the vector and `compile`'s refusal; the protocol; the kernel; the shell; the e2e, `KNOWN-LIMITATIONS.md` and the walkthrough.

**Tests that must move:** `an_unknown_version_is_refused_rather_than_read_best_effort` uses 2 and must use 3. `an_unregistered_action_under_a_newer_actions_value_is_kept_byte_for_byte_and_refused_otherwise` uses 3 and must use 4. `non_polygon_geometry_is_refused` stays for version 1.

**Drawing:** line `line_width`; casing `line_width` + 2 × outline; highlight widths `line_width` + 1 and `line_width` + 5, equal to today's 3 and 7 at 2 px. The pick radius stays 4 px, unless the several-features piece changes it.

**Gates:** full form and both gates (AUTONOMY sections 21a and 21c: accepted decisions, the protocol, two stored formats).

**End-to-end proof, from the real shape:** open a line file; set 5 px; read the drawn layer's width; save; read `line_width` in `project.spatial`; reopen and read 5 again. Then a version-1 line project opens at 2. Then set a width, end the process, Recover, and read the width.

**The human's three rules on shell forms:**

- *Says which records it uses, beside the control:* touched. It applies to the whole layer, and the panel says so (words open).
- *Scrolling never changes a control that is not open:* touched. A test sends a wheel event over the control and finds the value and the history unchanged.
- *Opening a tool never moves the map:* not touched. The width moves neither the camera nor the layout; the e2e reads the view before and after.

**`KNOWN-LIMITATIONS.md`:** item 37 changes; 35 changes in part; 4 and 76 need a read; 32 and 38 stand.

**Shared files.** With the several-features piece: `App.tsx`, `WorkingCanvas.tsx`, `KNOWN-LIMITATIONS.md`, the walkthrough, and `highlightLayers.ts` if that piece touches it. With pull request 466: `App.tsx`, its tests, `KNOWN-LIMITATIONS.md`. `AdmissionPanel.tsx` and `RecoveryOffer.tsx` are not needed. Branch after both are merged. The piece goes to main, not to the v0.2 release branch.

---

## 9. The posture

| Part | Word | Ground |
|---|---|---|
| docs/09 | **changes nothing** | It has no sentence on a style, a project file or the history. No new path, secret, network call or approval |
| Data plane's admission of a consumer (ADR-019, ADR-020) | **changes nothing** | No stream, ticket, header or consumer is touched; a width change issues no query |
| The page's calls and commands | **changes nothing** | No command added or removed |
| `capabilities/` | **changes nothing** | No entry added; the control uses none |

**Named apart, changed shapes and values:**

- `record_step`'s request admits a third action. `recover_session`'s reply may carry it.
- `style` in `save_project` and `open_project` may be a version-2 document; the member's type does not change.
- `project.spatial`: `workspace.style` may be version 2.
- The session history: `actions` 3, one more action.
- The protocol literal rises.

---

## 10. What a reading cannot settle

| Run | Settles | When |
|---|---|---|
| R1. The v0.2 candidate's build: open a hand-made version-2 project; start it beside a history left with `actions` 3, one free and one of that project | The two marked v0.2 rows | The project half **before the code** (a hand-made file is enough); the rest with the piece |
| R2. Hash the built viewer's `app.js` before and after the new module | That the bundle viewer's bytes stay the same | In the piece, at the renderer commit. If they differ, stop: item 5 is then untrue |
| R3. A continued `actions` 2 record with a width step, ended and recovered again | That the header rewrite holds, under a crash between rewrite and append too | In the piece, a kernel crash test |
| R4. Drag the control over a line layer in the real app; count the steps | One edit, one step; the wheel changes nothing | In the piece, e2e |
| R5. Widths 1, 2, 5, 20 and 64 with a casing, seen by eye | That the ends of the range and rounded joins look right | A probe **before the code**, if the advisor wants the range tested first; otherwise a walkthrough row |

---

## 11. Open points

1. **Style v2 ahead of B3.** Rounds 62 and 63 bracket it with B3. **Default:** ahead, by T4, with a sentence of the human's or the advisor's on the form.
2. **A size is a literal only.** For a match: width by category is a common wish, and a later version costs older builds one more refusal. Against: nothing would draw it, and the viewer's unchanged bytes depend on it. **Default:** literal only.
3. **The radius's range.** **Default:** 1 to 64 px, as the line's.
4. **A point layer's document.** **Default:** written as version 1 until a control exists. The app applies nothing from a version-2 point document and shows `STYLE_NOT_APPLIED_NOTICE`, so no radius is lost unseen.
5. **The action's name.** **Default:** `style.set-line-width`.
6. **The project file's own version.** **Default:** stays 1.
7. **A document whose geometry is not the layer's (after a re-link).** **Default:** the four shared values apply and the size does not. A notice shows only when a size was left out.
8. **`actions` 3 in every header.** The alternative is to write 2 and rewrite the header at the first width step; older builds could then recover sessions without one. It adds a rewrite during live recording and departs from what `header_object` does. **Default:** 3 always, with the cost of item 3 accepted.
9. **`polygon` under version 2.** The brief asked for a polygon example; it is the version-1 document. **Default:** refused under version 2.
10. **The control's step.** The format allows a fraction. **Default:** whole pixels in the control, as the outline width has. A fraction in a file is drawn as written and kept until the user moves the control.
11. **The refusal of version 2 at a publish.** **Default:** in `compile`, a new `StyleError` case, under the code `publish.style`.
12. **The pick radius with a wide line.** **Default:** stays 4 px here; the several-features piece owns picking.
13. **The version-1 TypeScript reader is looser than ADR-017 section 3's note says.** **Default:** not in this piece, because a fix changes the viewer's bytes. File it as a finding, for B3.
14. **Strings a user would read,** by place and purpose, without words:
    - Style tab: the control's label and unit.
    - Style tab: the line beside it that says it applies to the whole layer.
    - Style tab: a help line on width against outline, if wanted.
    - Kernel refusal of a style version, now that two are implemented. The present sentence names one number.
    - Kernel refusals under version 2: a geometry it does not admit; a size outside its range. Two present sentences also say "style v0".
    - Publish refusal of a version-2 style.
    - Reopen notice when a size was left out (open point 7).
    - `KNOWN-LIMITATIONS.md` items 37 and 35, and 4 and 76 if the read finds a need.
    - The walkthrough's row.

    **Default:** the words come with the form, for the human's approval.

---

## Files read

All under `D:/wt/read-main-3e6e5ffc`.

**Whole:**
- docs/01; ADR-006; ADR-017; ADR-022; ADR-036
- state/directives: ADV-2026-12-22-06; ADV-2026-12-17-39; the human's design message of 2026-12-17; the rulings of rounds 62 and 63/64
- state/questions/round-62.md; state/consults/2026-12-22-several-features-under-the-pointer-and-the-line-width-control-architect-consult.md
- renderer/src/style.rs; renderer/src/compiled.rs; renderer/style-ts/src/style.ts; renderer/bundle-viewer/src/render.ts; renderer/bundle-viewer/scripts/style-agreement.test.mjs; renderer/tests/style_shell_agreement.rs; renderer/tests/data/style-agreement.json; renderer/tests/data/shell-emitted-styles.json
- protocol/skp/src/v0/commands.rs; protocol/skp/src/v0/mod.rs
- frontends/shell/src: style/document.ts, style/StylePanel.tsx, style/Legend.tsx, style/styleConstants.ts, workspace/viewTransitions.ts, workspace/workspaceState.ts, workspace/stepRecorder.ts, project/saveProject.ts, project/openProject.ts, project/reopenNotices.ts, canvas/buildLayers.ts, canvas/highlightLayers.ts
- frontends/shell/src-tauri/capabilities/default.json
- the form V0-2-DOCS-ONLY-PIECE-AFTER-THE-SITTING

**In part:**
- kernel/src: session_history.rs, recovery.rs, project/file.rs, project/mod.rs, publish/mod.rs, permission/approval.rs
- frontends/shell/src/App.tsx (the style and admission handlers)
- SKP-V0.md (sections 8 to 14.4); KNOWN-LIMITATIONS.md (items 4, 31 to 38, 76 to 78)
- governance/PLAN.yaml (four nodes); governance/AUTONOMY.md (sections 21 to 22); ADR-028 (candidate design); the human's block (iv) answers, row T4

**By search only:**
- frontends/shell/src: canvas/WorkingCanvas.tsx, skp/types.ts, project/RecoveryOffer.tsx, publish/PublishPanel.tsx, style/document.test.ts
- frontends/shell/src-tauri/src/publish.rs, page.rs; frontends/shell/e2e: style.mjs, recover.mjs, project.mjs, reopen.mjs
- renderer/bundle-viewer/src: main.ts, manifest.ts, failure.ts; renderer/bundle-viewer/scripts/manifest.test.mjs; renderer/tests/style_agreement.rs; .gitignore
- kernel/src: publish/error.rs, publish/viewer_assets.rs, bundle/mod.rs, bin/publish-bundle.rs, skp.rs; kernel/examples/verify-bundle.rs; kernel/tests/publish.rs
- docs/09; ADR-019; ADR-020; ADR-034; governance/RELEASE-0.1.md; state/CUT-STATE.md
- the forms GEOMETRY-LINES, GEOMETRY-POINTS, G-AC10-WIRE-REFUSALS-TWIN and G-N2-TWIN

REPORT PATH: state/drafts/2026-12-22-the-line-width-the-amendments-to-adr-017-022-and-036-architect-draft.md

No call was refused.

---

*Custodian's filing note (2026-12-22): the architect's drafts of the amendments to ADR-017, ADR-022 and ADR-036 for a line's width, with the reading before them, whole as they arrived, their lines without the two-space indent the message frame adds (39546 bytes, sha256 3908efcf891d21a9d5aefa7cbfda45e205fac154c53e3f6bbf9ccbcd1cc0bc7f). Drafts for the advisor by ADV-2026-12-22-06 item 5: nothing is appended to an ADR, no string is worded, and no gate has read them. By reading alone, at 3e6e5ffc. By the draft's own item 5, nothing a publish or an export sends, writes or says changes, but for the sentence of one refusal; whether that is a matter for the human is the advisor's to say.*
