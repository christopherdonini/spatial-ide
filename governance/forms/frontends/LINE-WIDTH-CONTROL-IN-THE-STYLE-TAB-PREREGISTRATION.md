# Line width control in the Style tab: preregistration (full form)

**Status:** both form gates passed with notes. Corrected once, by ADV-2026-12-22-41 and the one list joined from both gates. No code before this form is committed. Where the words of a string are not yet ruled, the code holds a marked placeholder (section 8.2). The merge request waits for those words; this form's commit and the worker do not.
**File:** `governance/forms/frontends/LINE-WIDTH-CONTROL-IN-THE-STYLE-TAB-PREREGISTRATION.md`
**PLAN node:** `t4-line-width-control-in-the-style-tab`
**Form and gating:** full form, full gating (`governance/AUTONOMY.md` section 21a: amendments to accepted decisions, and an SKP literal; also over section 21c's size).
**Written on:** main at 21cc26f3. **The code it changes is main after pull request 466 and after the several-features piece** (`p2-t2-several-features-under-the-pointer-hover-and-click`). Each place where this piece meets them is named in section 0.4.
**Goes to:** main only.

**Authority**

| Source | What it gives | What became of it here |
|---|---|---|
| The human's answer T4 at the sitting (2026-12-06, block iv) | A Line width control in the Style tab, per layer, seen at once, independent of Outline width; 2 px as the default | The piece |
| ADV-2026-12-22-06, item 5, choices 7 to 10 | Saved with the project from the start; range 1 to 64; the width carries over to another line file; a point's radius gets a place in the format and no control now | Sections 2 and 3 |
| ADV-2026-12-22-22, item 1 | Style version 2 ahead of B3, for a line's width. No bundle carries it | Section 2.1; the refusal in `compile` |
| the same, item 2 | The draft's open points. Three actions in every record. The reader's looser half is not in this piece. The words are the advisor's | Sections 2.3, 8 and "Out of scope" |
| the same, item 3 | Whether the default width is saved as version 1 | Yes: section 3.2 |
| the same, item 4 | What an older build no longer opens, and that nothing is lost | String S15, as ADV-2026-12-22-41, item 6, changes it: S15 does not say that nothing is lost |
| the same, item 5, as changed by ADV-2026-12-22-29, item 2 | No form names a protocol number | Section 2.4: the next one free on main at the last main-in before the merge |
| the same, item 6 | The posture list and each gate's sentence | Section 9.2 |
| the same, item 7 | Publish and export unchanged but for one refusal's words; run R2 is part of the piece | Claim C9, test 13, run R2. A style file given by hand to `publish-bundle --style` can also meet the changed words of S4 to S7; nothing the app sends can |
| the same, item 8 | The three amendments' texts are the advisor's to rule after the form gates | Section 10.1 |
| the same, item 9 | The branch is cut after 466 and several-features | "Written on" above |
| ADV-2026-12-22-39, item 2 | The draft's twelve open points at their defaults: the reader refuses an action above the file's own count (point 3); the three amendments are accepted by the advisor's ruling under the delegation, resting on T4 (point 6); the point form is read though nothing writes one, an exception to the rule that every function has a caller (point 7) | Sections 2.3, 3.1, 9.1 and 10.1 |
| the same, items 3 and 4 | What each gate says in so many words. The seventeen strings are the advisor's | Sections 8 and 9.2 |
| ADV-2026-12-22-41, item 2 | The header is checked before the record is changed and written after the cut; its value on disk is tested; how strict the TypeScript reader is; the hand-made point document; the files are both gates' lists together | Sections 2.1, 2.3, 3.1, 5 and 7 |
| the same, item 3 | Posture: nothing changes, and nothing goes to the human before the code | Section 9.2 |
| the same, item 4 | The texts of the three amendments | Section 10.1 |
| the same, items 5 and 6 | The words of S1, S2, S3 and S9; the facts of every other string | Section 8 |
| the same, item 7 | Two limits, each on a node; a source comment for one rare case | Sections 1.1 and 2.3 |
| the same, item 8 | The day's entry shows the human S13 and S14 | Section 8.2 |
| the same, item 9 | The order stands: the branch is cut after 466 and several-features | "Written on" above; section 10.4 |
| The human's three design rules of 2026-12-17; ADV-2026-12-17-39, item 4 | Each shell form says how it keeps them | Section 9.3 |
| ADR-017, ADR-022, ADR-036 | The format, the one style model, the step record and the project file | Amendments proposed, never rewritten |
| ADR-006 | A style change is a workspace mutation (class 2) | The step's kind. Nothing here is called undoable |

**Out of scope:** a control or a step for a point's radius; style version 2 in a bundle, a manifest or the viewer; a width by category; a width in map units; more than one layer; the looser version 1 reader in TypeScript (its own node, with B3); undo; the lineage writer; any change to the pick radius or to the several-features list.

## 0. Facts, hypotheses, meeting places

### 0.1 Facts, by reading at 21cc26f3

| | Fact |
|---|---|
| D-1 | `renderer/src/style.rs`: `STYLE_VERSION` is 1 and `parse` refuses any other. Geometry must be `"polygon"`. `StyleDocument` is constructed only in `parse`. `to_canonical_json` writes the version and the geometry as constants. |
| D-2 | `renderer/src/compiled.rs`: `compile` calls `parse` first. The kernel's publish calls `compile`. |
| D-3 | `renderer/style-ts/src/style.ts`: `Style.parse` is the TypeScript reader. The bundle viewer and the shell both import it. |
| D-4 | `renderer/tests/data/style-agreement.json` is read by one Rust test file, the viewer's script test and two shell tests, `style/document.test.ts` and `style/matchKeyRule.test.ts`. |
| D-5 | `kernel/src/session_history.rs`: `ACTIONS` is 2 and sizes `REGISTRY`. `header_object` writes it. `check_intent` finds an action by name first and looks at the file's `actions` only for an unknown name. |
| D-6 | The same file: `style_params` asks the renderer's `parse` whether a value is admitted. `prepare` and `Reached::note` match `StepIntent` without a wildcard. |
| D-7 | `kernel/src/recovery.rs`: accepting a record calls `cut` on the locked handle (opened for reading and writing), then `push`. `KeptIntents.intents` has five places. `key_of` matches without a wildcard. |
| D-8 | `kernel/src/project/mod.rs`: `differs` compares what the steps reached with the saved style. `kernel/src/project/file.rs`: `style_document` accepts a style only in its canonical form. |
| D-9 | `Dataset::geometry_encoding()` gives `Polygon`, `MultiPolygon`, `Point`, `LineString` or `MultiLineString`. |
| D-10 | Shell: `style/document.ts` holds `StyleState`, `DEFAULT_STYLE_STATE` (outline width 0), `toStyleDocument` and `readStyleDocument`. The style panel, publish and save all use `toStyleDocument`. |
| D-11 | `canvas/buildLayers.ts`: `LINE_WIDTH_PX` is 2, and the casing is drawn at 2 plus twice the outline width. `canvas/highlightLayers.ts`: 3 px, and 7 px beneath when a feature is both selected and inspected. |
| D-12 | `canvas/WorkingCanvas.tsx`: a style change rebuilds layers from batches already held. `applyStyleChange` takes no query. |
| D-13 | `style/StylePanel.tsx`: each control previews on `input` and commits on `change`. `workspace/viewTransitions.ts`: `styleTransitions` turns a committed style into one transition per changed property. |
| D-14 | A line or point file is refused at publish before its style is read, by its geometry. |
| D-15 | A publish or an export from the app sends a version 1 document or none. A version 2 style can reach a publish only as a file given by hand to `publish-bundle --style`. |

### 0.2 Hypotheses, not facts

| | Hypothesis | Settled by |
|---|---|---|
| H-1 | The v0.2 candidate refuses a version 2 project as main does, and leaves the file as it is | Run R1 |
| H-2 | The built viewer's files are the same bytes before and after | Run R2 |
| H-3 | One write of the header line, equal to the old one but for one digit, at the start of a locked file, then a flush, leaves a readable file whenever the process ends | Test 9, for a process killed after the write. A kill before or during it is argued by reading, not run. A power cut is not claimed |
| H-4 | A line at 64 px with a casing, and its joins, look right | Run R5, a walkthrough row |

### 0.3 Reuse index

Pasted by the custodian from `tools/reuse.mjs`, byte for byte, at this form's commit:

```
$ node tools/reuse.mjs line width
No prior art recorded for "line width". Research it before planning an implementation.
exit 1
$ node tools/reuse.mjs style
capability: style-expressions → maplibre-expr-rs [ADOPT, new dependency: human's word], maplibre-style-spec [ADOPT, new dependency: human's word], vega-expression [CONCEPTUAL], CartoCSS [CONCEPTUAL]   (do-not-reinvent, P1)
exit 0
$ node tools/reuse.mjs symbology
No prior art recorded for "symbology". Research it before planning an implementation.
exit 1
$ node tools/reuse.mjs project file
capability: path-containment → cap-std [PORT], Go [CONCEPTUAL], Rust std [CONCEPTUAL], fs_at [WATCH], libpathrs [WATCH], filepath-securejoin [REJECT]   (worth-owning, P0)
capability: cross-file-save-consistency → git [CONCEPTUAL], blender [CONCEPTUAL], QGIS [REJECT]   (open, P0)
capability: file-association-double-click → Tauri 2 [ADOPT], KiCad [CONCEPTUAL], VS Code [CONCEPTUAL]   (do-not-reinvent, P0)
capability: format-forward-compatibility → nbformat [CONCEPTUAL], KiCad [CONCEPTUAL], OpenLineage [CONCEPTUAL], excalidraw [REJECT]   (worth-owning, P0)
capability: strict-json-reader → serde_json [ADOPT], serde [ADOPT], serde-json-canonicalizer [REJECT]   (worth-owning, P0)
capability: atomic-file-replace → Rust std [ADOPT], Chromium [CONCEPTUAL], rust-atomic-write-file [CONCEPTUAL], git [CONCEPTUAL], tempfile [REJECT], rust-atomicwrites [REJECT]   (worth-owning, P0)
capability: single-instance-open → tauri-plugin-single-instance [WRAP, new dependency: human's word]   (do-not-reinvent, P1)
capability: real-world-line-test-files → Microsoft Road Detections (Source Cooperative mirror) [ADOPT], natural-earth-vector [ADOPT], docs [REJECT]   (open, P0)
capability: static-tile-archives → PMTiles [WATCH], tippecanoe [CONCEPTUAL], qgis2web [CONCEPTUAL]   (open, P2)
exit 0
$ node tools/reuse.mjs layer style
No prior art recorded for "layer style". Research it before planning an implementation.
exit 1
```

### 0.4 Where this piece meets the two ahead of it

| Place | Piece | Rule |
|---|---|---|
| `App.tsx`, `handleRecovered` | 466 | Its early return stays the first statement. Only the reduction beneath it changes |
| `App.recover.test.tsx` | 466 | One test added; none of 466's edited |
| `App.tsx`, the map slot | several-features | Not touched here |
| `canvas/WorkingCanvas.tsx` | several-features | Only `drawParamsFor` and the calls that build the drawn and highlight layers |
| `canvas/highlightLayers.ts`, `canvas/buildLayers.ts` | several-features | Not in its file list. If its merge changed them, stop S-1 |
| `canvas/pickResolution.ts` | several-features | In its file list. Here only the comment of `LINE_PICK_RADIUS_PX` changes, on the file as that piece left it |
| `KNOWN-LIMITATIONS.md` | both | The next free number after theirs. Items 36, 38, 52 and 89 are not touched |
| Walkthrough | several-features | The next free Part letter after its Part. Row T3 is not touched |

## 1. What the piece may and may not claim

| | May claim | Falsified by |
|---|---|---|
| C1 | On a line layer the Style tab has a Line width control, 1 to 64 pixels. Moving it changes the map before it is let go, and asks for no data | `LW-C1`, `LW-P1`, `LW-P2`, step E3 |
| C2 | Line width and Outline width are independent. Changing one never changes the other's value, and the outline is a casing outside the line | `LW-B1`, step E4 |
| C3 | The width is saved with the project and applied when it is opened again | Tests 12, `LW-S1`, `LW-O1`, `LW-A3`, step E7 |
| C4 | A project whose line width is 2 px is saved as before this piece, so a build that opened such projects still does | `LW-D1`, test 11, step E9 |
| C5 | A committed width is one recorded step, and it comes back after a crash with the other kept values | Tests 3 and 7, `LW-T1`, `LW-A1`, `LW-A2`, step E8 |
| C6 | On polygon and point layers the drawing, the saved style and the recorded steps are as before. The control is not shown | `LW-P1`, `LW-P3`, `LW-D1`, `LW-A4`, `LW-H1`, test 4 |
| C7 | The Rust and TypeScript implementations agree on every row of the shared version 2 vector | Tests 1 and 2, `LW-D2` |
| C8 | A record begun by a build with two actions can be continued. Only its `actions` value changes | Tests 8 and 9 |
| C9 | Nothing a publish or an export sends or writes changes | Test 13, `LW-A4`, run R2 |

**May not claim:**

- that a width is part of a published bundle, or that a line layer can be published;
- that a width change can be undone;
- anything about speed, smoothness or how fast the map follows;
- that an older build can open a project whose line width was changed, or recover any crash record this build leaves;
- that a point's radius can be set;
- that the record survives a power cut at the moment the header is raised. Only a killed process is tested;
- anything about macOS or Linux.

### 1.1 Two limits the piece leaves

- **A width carried onto another line file is not recorded as a step.** A crash before the next commit of the width loses it. The other four style values behave the same way today. Node `a-line-width-carried-onto-another-line-file-is-not-recorded-as-a-step`.
- **A highlight on a very wide line hides the line's colour.** The highlight is drawn 1 pixel wider than the line and over it. A walkthrough row looks at it (S16). Node `a-highlight-on-a-very-wide-line-hides-the-lines-colour`.

## 2. The change, by file and symbol

### 2.1 The format, in both languages

**`renderer/src/style.rs`**

- `STYLE_VERSION` stays 1 and stays the version a bundle carries. A second constant names version 2.
- New public constants: `DEFAULT_LINE_WIDTH` 2.0, `MIN_SIZE` 1.0, `MAX_SIZE` 64.0. Each needs a product caller outside its file, or is private.
- `StyleDocument` gains `geometry`, one of `Polygon`, `Line { width }`, `Point { radius }`. Two methods: `style_version()`, and `line_width()`, which gives the line's width or the default.
- `parse` admits version 1 as today and version 2 by the grammar of section 3. The four shared values go through the same code for both versions.
- `to_canonical_json` writes the version and the geometry the document has.
- The version refusal changes its words (S4), and so does every refusal text of this file that names version 0 (S7). S5 and S6 are the texts of faults that are new with version 2. The texts that name version 0 are eight, by reading, and this is the one list of them:
  1. `UnknownKey` with an excluded construct: says "style v0";
  2. `UnknownKey` without one: says "style v0";
  3. `MatchColumnTypeInadmissible`: says "style v0";
  4. the geometry mismatch of `parse`: says "style v0";
  5. the `when` mismatch of `parse_match`: says "style v0";
  6. `MissingKey`: says "v0";
  7. `BadColor`: says "v0";
  8. `MoreThanOneMatch`: says "v0".

  Texts 3 and 4 stay version 1's alone: the match column's type is judged in `compiled.rs`, and version 2 has a geometry text of its own (S5). The other six can be reached from a document of either version. The worker searches the file again before the strings are placed; a ninth text goes to the advisor.

**`renderer/src/compiled.rs`:** `compile` refuses a document whose version is not 1, right after `parse`, with a `StyleError` case of its own. The publish code stays `publish.style`.

**`renderer/style-ts/src/style-sized.ts`, new.** It reads version 2's own parts strictly: the version, the geometry, the key sets, the size as a literal in range. It hands the four shared members to `Style.parse` as a version 1 document. It holds the default and the range. Its product caller is the shell's `readStyleDocument`. **`style.ts` is not changed and the viewer does not import the new module.**

**The agreement vector, new: `renderer/tests/data/style-agreement-v2.json`.** Four parts, each read by both sides unless said:

1. `default_line_width`;
2. admitted rows: a document, its geometry, its size, its canonical text (the text is compared in Rust only; the shell compares parsed values, because the shell never canonicalizes). At least two rows are lines and two are hand-made points, each with its size at 1 and at 64;
3. refused rows, only for faults version 2 itself introduces: polygon under version 2; a size missing; the other geometry's size; a `match` on a size; a size of 0.5, of 64.5, or that is text; an unknown key at the root, in the layer and in the size's value; version 3. No row has a fault inside one of the four shared members: there the TypeScript reader admits what its version 1 reader admits, and Rust refuses more (an unknown key in a value, a match or a case; an opacity above 1). That difference exists today and belongs to the looser reader's own node;
4. shell rows: a style state and a layer kind, with the document the shell must produce. Rust must accept each document.

### 2.2 The protocol

`protocol/skp/src/v0/commands.rs`: `StepIntent` gains `StyleSetLineWidth`, named `style.set-line-width` on the wire, with `{"width":{"value":<number>,"unit":"px"}}`. Unknown members are refused. `RecoverSessionResponse.steps` can now hold six keys. The doc comments that say "the same two actions" and five keys are corrected, and so is the one on `style_value_not_admitted` in `protocol/skp/src/v0/error.rs`, which names `style.set` only. **No command, no code and no other member is added.**

### 2.3 The kernel

**`kernel/src/session_history.rs`**

- `ACTIONS` 3. `REGISTRY` gains the action, kind `style`, with its lower and upper bound.
- `prepare`: refused with `skp.style_value_not_admitted` unless the dataset's encoding is `LineString` or `MultiLineString`; this check comes before the value's. The refusal's `property` is `lineWidth` in both cases. The value is checked by the renderer's `parse` on a version 2 line document, as `style_params` does today. No dependency field is named.
- `Reached` gains the line width.
- `check_intent` refuses a registered action whose number is above the file's own `actions`.

**`kernel/src/recovery.rs`**

- `KeptIntents.intents` has six places; the width is the last. `fill_of` does not change.
- A new step in both `adopt_new` and `adopt_bound`, in two halves. **Before the twins are removed and before `cut`** it reads the header line through the locked handle and, if `actions` is below `ACTIONS`, makes the new header line with `ACTIONS`. It requires that the new line is canonical, is accepted by the reader, has **the same byte length**, and differs from the old one in the `actions` value only; otherwise it refuses with `skp.session_history_unwritable`, and nothing of the record or its twins has changed. **After `cut` and before `push`** it writes the new line at offset 0, flushes and seeks to the end. If that write, flush or seek fails, the call refuses with the same code: the history is then cut to its kept steps, its header may have either value, a project's record has lost its twins, and this build offers it again. When `push` finds that the open can no longer be bound, the refusal is today's and the record is left in the same way, its header raised. The text of a failure of either half is S12, because the present text speaks of the cut. The doc comment of `recover_session` names what each refusal leaves.
- A compile-time assertion that `ACTIONS` has one digit, so that whoever registers the tenth action meets this rule.

**`kernel/src/project/mod.rs`**, `differs`: a reached line width is compared with the document's `line_width()`, so a document without one counts as 2. `file.rs` needs no change. A source comment there names one rare case, and no code is added for it: a recovered width other than 2, on data since replaced by a polygon or a point file, withholds the saved-here mark (ADV-2026-12-22-41, item 7).

### 2.4 The literal

The piece takes the next protocol number free on main when it last takes main in before its merge, in one commit of its own. It names no number here. Until that commit the branch carries main's number.

### 2.5 The shell

| File, symbol | Change |
|---|---|
| `skp/types.ts`, `StepIntent` | The new action |
| `style/document.ts` | `StyleState.lineWidth`, default from the format's constant. A producer that takes the layer's kind: version 2 for a line layer whose width is not 2, else `toStyleDocument`'s result unchanged. `readStyleDocument` takes the kind (section 3.3) and says when a size was left out. `toStyleDocument` itself does not change |
| `workspace/viewTransitions.ts` | The transition, its case in `applyViewTransition`, and its place last in `styleTransitions` |
| `workspace/workspaceState.ts` | One comment about what is kept when another file opens |
| `style/StylePanel.tsx` | A fifth control, on a line layer only: a range from 1 to 64, step 1, class `style-line-width`, its value shown beside it, bound like the other four. `handleReset` sets the default on a line layer and otherwise leaves the held width as it is. The shown document comes from the kind-aware producer |
| `App.tsx` | Passes the layer's kind to the panel, the save and the reopen. `handleRecovered` applies the new action with `style.set` |
| `project/saveProject.ts`, `workspaceOf` | The kind-aware producer |
| `project/openProject.ts`, `reopenApply` | The kind; the notice S9 when a size was left out |
| `project/reopenNotices.ts` | The notice S9, beside the other reopen notices, and whose words it is in the file's own comment |
| `canvas/pickResolution.ts` | The doc comment of `LINE_PICK_RADIUS_PX` only, which says that a line is 2 CSS pixels wide and names `LINE_WIDTH_PX`. The radius stays 4 |
| `canvas/buildLayers.ts` | `ResolvedDrawParams.lineWidth`. The line is drawn at it, the casing at it plus twice the outline width. `LINE_WIDTH_PX` and its comment go. `POINT_RADIUS_PX` stays 4 |
| `canvas/highlightLayers.ts` | On a line, the width plus 1, and plus 5 beneath: 3 and 7 at the default, as today. Polygons and points keep 3 and 7 |
| `canvas/WorkingCanvas.tsx` | `drawParamsFor` carries the width; the highlight call is given it |

**Carry-over.** Opening another line file without a project keeps the width, as it keeps the other four values, and records no step. Opening a project sets the width its style means, which is 2 for any version 1 document. Where the saved width is left out, or the saved style cannot be displayed, the held width becomes the default, never the width held before.

**Publish and Legend** keep `toStyleDocument`, so they never see the width.

## 3. The version 2 document

### 3.1 Grammar

Canonical form: members in this order, no whitespace, numbers by ADR-017 section 2 (a double always carries a fractional digit).

```
document   = {"style_version":2,"layer":line} | {"style_version":2,"layer":point}
line       = {"geometry":"line",  shared,"line_width":size}
point      = {"geometry":"point", shared,"point_radius":size}
shared     = "fill_color":colour,"fill_opacity":number,"outline_color":colour,"outline_width":number
colour, number = as in ADR-017 section 5a, with at most one match in the document
size       = {"literal":n}      n a number, 1 <= n <= 64, CSS pixels
```

Every member is required. Unknown keys are refused at every level. The other geometry's size is an unknown key. A `match` on a size is an unknown key. `"polygon"` under version 2 is refused. Rust holds the whole rule. TypeScript holds it for the root, the layer and the size's value; inside the four shared members it is as loose as its version 1 reader. The kernel reads a project's style first, so no document that Rust refuses reaches the shell from a project.

**A line:**

```
{"style_version":2,"layer":{"geometry":"line","fill_color":{"literal":"#4285f4"},"fill_opacity":{"literal":0.8},"outline_color":{"literal":"#000000"},"outline_width":{"literal":1.0},"line_width":{"literal":5.0}}}
```

**A point:**

```
{"style_version":2,"layer":{"geometry":"point","fill_color":{"literal":"#4285f4"},"fill_opacity":{"literal":0.8},"outline_color":{"literal":"#000000"},"outline_width":{"literal":1.0},"point_radius":{"literal":4.0}}}
```

No product path writes the point form. It is admitted here because ADV-2026-12-22-06, item 5, asks that the format hold its place, so that a radius control needs no third version. ADV-2026-12-22-39, item 2, point 7, makes it the exception to the caller rule (paraphrase): a project a later build saves with a point's radius opens in this build with a notice and is not refused whole.

### 3.2 Which version a writer writes

| Layer | Width | Document |
|---|---|---|
| polygon, point | any width held | version 1, `"polygon"`, as today |
| line | 2 px | version 1, `"polygon"`, as today |
| line | any other from 1 to 64 | version 2, `"line"` |

**Reason.** Version 1 on a line layer already means 2 px. Writing version 2 for the same picture would make older builds refuse projects they can draw. The price is that 2 px becomes a meaning of the format, so it is held once in each implementation and pinned by the vector.

### 3.3 What this build does with a style it reads

| Style | Layer | Result |
|---|---|---|
| version 1 | any | The four values apply. On a line the width is 2 |
| version 2 line | line | All five apply. A `2.0` is accepted; the next save writes version 1 |
| version 2 line | polygon or point, after the data was found again as another file | The four values apply, the width does not, notice S9 shows |
| version 2 point | any | Written by hand, or by a later build. The project opens. The existing "saved style cannot be displayed" path: the saved style is not applied, the default style is. A later save by this build writes that style as version 1, so the radius is then gone from the file |
| version 3 and later | any | The project is refused by the kernel |

## 4. Compatibility

"New" is this build. "Main before" is main just before the merge.

| Reader | Stored thing | What happens | What is said | What is lost |
|---|---|---|---|---|
| New | Version 1 project, any layer | Opens as today; a line at 2 px | Nothing new | Nothing |
| New | Version 2 project, line | Opens at its width | Nothing | Nothing |
| New | History with `actions` 2 | Offered as today. If recovered, its header is raised to 3 | As today | Nothing |
| New | A bundle | Unchanged | Nothing | Nothing |
| Main before | Project of a polygon, a point, or a line at 2 px, saved by New | Opens | Nothing | Nothing |
| Main before | Version 2 project | The whole project is refused. A save over it is refused too | The kernel's refusal, then "The project was not opened in this window." | Nothing: the file is not changed |
| Main before | Any history New leaves | Kept byte for byte. Not recoverable there, whatever its steps are | The existing later-version text, with Discard only | Nothing, unless the user presses Discard |
| Main before | A bundle | Unchanged | Nothing | Nothing |
| v0.2 candidate | Version 2 project | Expected as "Main before". Run R1 | Expected the same | Expected nothing |
| v0.2 candidate | A history New leaves | Expected neither offered nor removed, by its forms. Not run (section 6) | Expected nothing | Expected nothing |
| v0.1.0 | Project file, history | It has neither store | Nothing | Nothing |
| Any published viewer | A version 2 `style.json` made by hand | Refused by its version | The viewer's existing refusal | Nothing |

## 5. Tests

"Base" is the branch point. A test that cannot compile there counts as red. **The names in the first column are binding.**

### 5.1 Rust

| | Test, file | Case and side | Base |
|---|---|---|---|
| 1 | `rust_agrees_with_the_shared_version_two_vector_that_typescript_also_reads`, `renderer/tests/style_agreement_v2.rs` (new) | Default, admitted rows, canonical text, shell rows. Producer side of the format | red |
| 2 | `rust_refuses_every_refused_row_of_the_version_two_vector`, same file | Each refused row, with the place it names | red |
| 3 | `a_line_width_step_is_recorded_on_a_line_dataset_under_three_actions`, `kernel/tests/session_history.rs` | On `line_l1` and `multilinestring_ml1`: the exact line written, `kind` `style`, no field named, header `actions` 3 | red |
| 4 | `a_line_width_step_is_refused_on_a_polygon_and_on_a_point_dataset`, same file | Refused by name; the file's bytes do not change | red |
| 5 | `a_line_width_outside_one_to_sixty_four_is_refused_and_no_line_is_written`, same file | 0.5, 64.5, 0, -1 refused, each with the code `skp.style_value_not_admitted`; 1 and 64 recorded | red |
| 6 | `a_step_line_above_the_files_own_actions_or_with_a_width_below_one_is_refused`, unit, `kernel/src/session_history.rs` | A width line under `actions` 2; a width of 0.5 under 3 | red |
| 7 | `a_crashed_line_width_is_recovered_beside_the_other_kept_values`, `kernel/tests/recovery.rs` | Two outline widths and two line widths recorded: the reply holds the last of each | red |
| 8 | `recovering_a_record_of_two_actions_raises_only_its_actions_value`, same file | The header differs in that one value, every kept line is the same bytes, the next width step is accepted by the reader. Free and project records | red |
| 9 | `a_crash_after_the_raised_header_and_before_the_next_step_leaves_a_record_that_is_offered_again`, `kernel/tests/recovery_crash.rs` | A child process recovers an `actions` 2 record and ends by an abort before a step. On disk the header has `actions` 3 and every other byte is the one it had; then a new run offers the record and recovers the same steps | red (by the header's value; the offer alone is green on the base) |
| 10 | `a_saved_line_width_equal_to_the_recorded_one_gets_the_mark_and_another_withholds_it`, `kernel/tests/project_save.rs` | Recorded 5, saved 5: mark. Recorded 5, saved 6: none. Recorded 5, saved as version 1: none | red |
| 11 | `a_line_width_recorded_back_to_two_saves_as_version_one_and_gets_the_mark`, same file | Recorded 5 then 2; a version 1 document saved | red |
| 12 | `a_version_two_line_style_saves_and_reopens_with_its_bytes_unchanged`, `kernel/tests/project_reopen.rs` | Save, reopen, compare the style member. A second case: a project file of a point dataset whose style is replaced by hand with a version 2 point document reopens, the reply's style member is that document, and the file's bytes do not change | red |
| 13 | `a_version_two_style_is_refused_at_publish_and_nothing_is_written`, `kernel/tests/publish.rs` | A polygon file with a version 2 style: code `publish.style`, the new case by name, no file at the target | red (by the case; it is refused today as an unknown version) |
| 14 | `the_line_width_step_request_round_trips_from_its_wire_fixture`, `protocol/skp/tests/fixtures.rs` | A new wire fixture. Conformance rows beside it: accepted; refused for an unknown unit, an unknown member, no width | red |

### 5.2 Shell

| Test, file under `frontends/shell/src` | Case | Base |
|---|---|---|
| `LW-D1: a line layer at 2 px and every other layer write version 1, and any other line width writes version 2`, `style/document.test.ts` | Each kind at 2 and at 5; the version 1 result deep-equals `toStyleDocument`'s; the vector's shell rows | red |
| `LW-D2: the shell reads the shared version-2 vector as Rust does`, same | The real vector file, admitted and refused rows, the default | red |
| `LW-D3: a version-1 document on a line layer reads as 2 px`, same | The result's width is the vector's default | red |
| `LW-D4: a line width on another geometry is left out and said, and a point document is not read`, same | Section 3.3, rows 3 and 4 | red |
| `LW-T1: a changed line width is one style.set-line-width, last, and applying it gives the new style`, `workspace/viewTransitions.test.ts` | Width alone; width with two others; no change | red |
| `LW-B1: the line and its casing follow the line width, and the outline width moves only the casing`, `canvas/buildLayers.test.ts` | Width 2, 5 and 20 with outline 0 and 3 | red |
| `LW-H1: a highlight is 1 px and 5 px wider than the line, and polygons and points keep 3 and 7`, `canvas/highlightLayers.test.ts` | Width 2 and 20; the other two kinds with 20 held | red |
| `LW-C1: a line width change rebuilds the layers from the held batches and asks for no data`, `canvas/WorkingCanvas.test.ts` | `applyStyleChange` with the real `drawParamsFor` | red |
| `LW-P1: the Line width control is shown on a line layer only`, `style/StylePanel.test.tsx` | Three kinds; range 1 to 64 | red |
| `LW-P2: moving the control previews each value and commits once when it is let go`, same | Three `input` events, one `change` | red |
| `LW-P3: Reset sets a line layer to 2 px and leaves the held width alone on any other`, same | Both | red |
| `LW-S1: a save of a line layer sends the width it is drawn with`, `project/saveProject.test.ts` | Version 2 at 5, version 1 at 2 | red |
| `LW-O1: a reopened line width is applied, and a width left out is said once`, `project/openProject.test.ts` | The reply's shape as the kernel gives it, its style taken from the vector's admitted rows: a line on a line layer, a line on a polygon layer, and a hand-made point, which gives the default style and the existing notice | red |
| `LW-A1: a committed line width is one record_step whose intent is the wire fixture's`, `App.recording.test.tsx` | Reads the fixture file of test 14 | red |
| `LW-A2: a recovered line width is applied with the other kept values and is not recorded again`, `App.recover.test.tsx` | The whole App, on 466's handler | red |
| `LW-A3: a project saved with a line width reopens with that width on the map and in the panel`, `App.reopen.test.tsx` | The whole App | red |
| `LW-A4: a line width carried onto a polygon layer reaches neither the saved style nor the published one`, `App.workspace.test.tsx` | Line at 5, then a polygon file, save and publish | red |

Every new test carries a RECORDED MUTATION comment in the house form, with the observed failure and its commit.

### 5.3 Existing tests that may change, and the only change each may take

| Test or place | Only change |
|---|---|
| "an_unknown_version_is_refused_rather_than_read_best_effort", `renderer/src/style.rs` | Version 2 becomes 3 in its input; supported 1 becomes 2 |
| "an_unregistered_action_under_a_newer_actions_value_is_kept_byte_for_byte_and_refused_otherwise", `kernel/src/session_history.rs` | `actions` 3 becomes 4 |
| "recover_refuses_a_line_out_of_declared_order_or_off_canonical_spelling", same file | Its `header(3)` becomes `header(4)` |
| Helper `broken()`, `kernel/tests/recovery.rs`, used by the two tests on a record that cannot be offered | It raises 3 to 4 in place of 2 to 3 |
| Any kernel test that spells the header this build writes with `actions` 2 | 2 becomes 3. Hand-made headers that stand for an older record stay |
| "the union is exactly section 2.4's nine names …", `workspace/viewTransitions.test.ts` | One more sample, one more name in the list, and the title says so |
| Full `StyleState` literals: `canvas/WorkingCanvas.test.ts`, `workspace/viewTransitions.test.ts`, `workspace/workspaceState.test.ts`, `style/document.test.ts` | `lineWidth: 2` added |
| `canvas/WorkingCanvas.test.ts`: the two expected objects of `setDrawParams` | `lineWidth: 2` added. Every expected number stays |
| `style/document.test.ts`: the calls of `readStyleDocument`, and the one whole result expected of it | The layer's kind, a polygon, in the calls; the new "left out" member, saying no, in the whole result. Every other expected value stays |
| `canvas/recentreBudget.property.test.ts`: the `ResolvedDrawParams` literal `DRAW` | `lineWidth: 2` added |
| `frontends/shell/e2e/recording.mjs`: the check of the history's header | `actions` 2 becomes 3, in the check and in its message |
| `canvas/buildLayers.test.ts`: `LINE_WIDTH_PX`, `ResolvedDrawParams` literals, the calls of `toResolvedDrawParams` and the one whole object expected of it | The constant's new home; `lineWidth: 2` added to the literals and to the expected object; the width given to the calls, if the function takes it. Every expected number stays |
| `canvas/highlightLayers.test.ts`: calls of `buildHighlightLayers` | The width argument, 2. Every expected number stays |
| `style/StylePanel.test.tsx`: `render` calls | The layer's kind, a polygon |
| `project/saveProject.test.ts`, `project/openProject.test.ts`: inputs | The layer's kind added |
| Tests that carry the literal | The literal, in the literal's commit only |

A change to any other existing test, or to an expected value here, is a stop (S-3).

### 5.4 Mutations

"Goes red" is the least set; others may fail too.

| | Mutation | Goes red |
|---|---|---|
| R-1 | `to_canonical_json` writes the size first | 1, 12 |
| R-2 | `MIN_SIZE` is 0 | 2, 5 |
| R-3 | `DEFAULT_LINE_WIDTH` in Rust is 3 | 1, 11 |
| R-4 | `prepare` drops the geometry check | 4 |
| R-5 | The registry's width has no lower bound | 6 |
| R-6 | `check_intent` drops the comparison with the file's `actions` | 6 |
| R-7 | The header is not raised | 8, 9 |
| R-8 | `differs` does not compare the width | 10 |
| R-9 | `key_of` gives the line width outline width's place | 7 |
| R-10 | `header_object` writes 2 | 3 |
| R-11 | `compile` drops the version refusal | 13 |
| R-12 | The wire name is `style.set_line_width` | 14 |
| R-13 | `parse` refuses `"point"` under version 2 | 1, 12 |
| S-m1 | The producer writes version 2 for every line layer | `LW-D1` |
| S-m2 | The TypeScript reader has no upper bound | `LW-D2` |
| S-m3 | A version 1 document reads as width 3 | `LW-D3` |
| S-m4 | The left-out flag is never set | `LW-D4` |
| S-m5 | `styleTransitions` leaves the width out | `LW-T1` |
| S-m6 | The casing is drawn at 2 plus twice the outline width | `LW-B1` |
| S-m7 | The highlight keeps 3 and 7 on a line | `LW-H1` |
| S-m8 | `drawParamsFor` does not pass the width | `LW-C1` |
| S-m9 | The control is shown for every kind | `LW-P1` |
| S-m10 | The control is left out of the list of bound controls | `LW-P2` |
| S-m11 | Reset always sets the default width | `LW-P3` |
| S-m12 | `workspaceOf` uses `toStyleDocument` | `LW-S1` |
| S-m13 | `reopenApply` drops the notice | `LW-O1` |
| S-m14 | `handleStyleCommit` records `style.set` only | `LW-A1` |
| S-m15 | `handleRecovered` reduces `style.set` only | `LW-A2` |
| S-m16 | `handleReopened` passes a polygon's kind | `LW-A3` |
| S-m17 | Publish uses the kind-aware producer with a line's kind | `LW-A4` |

**Declared without a mutation:** the end-to-end suite; the compile-time assertion on one digit; the conformance rows of test 14 beyond its own name. **Declared without a test:** the refusal S12, in both its halves, since no input a user can make reaches the first and the second needs a failing disk; both are read by the merge gates. Also declared without a test: that a line width is kept when another line file is opened (section 2.5, Carry-over); when S2 shows and where S3 stands (section 2.5). The merge gates read these three.

## 6. The proof from the real shape, and the runs

### 6.1 The end-to-end suite

`frontends/shell/e2e/line-width.mjs`, script `e2e:line-width`, on the pattern of `recover.mjs`: its own scratch data folder, the suites' own launch, port 5180. **One window size**: no claim depends on the size. Fixture: `line-l1.parquet`; for E10 a polygon fixture the suites already have.

`line-l1.parquet` is made by `generate_the_line_l1_fixture` in `kernel/tests/manual_walkthrough_fixtures.rs`; the suite stops by name when it is missing.

Drawn width is measured by `capturePixels` on one region across the fixture's first line, at one held view in which no other line enters the region. The region is taller than 24 device pixels, so that the line at 10 with its casing at 16 lies inside it, and it holds neither end of the line. Counts are compared as ratios. **They are no measure of speed.**

Bounds: port free 60 s, mount 90 s, rows 30 s, every other wait 30 s, the whole suite 20 minutes. The log is bounded at 5 MB.

| Step | Does | Must see |
|---|---|---|
| E1 | Opens the line file, notes the view, opens the Style tab | The control, at 2. The view equal to the one noted |
| E2 | Outline width 0. Counts the region | Count A, above zero |
| E3 | Sends `input` with 10, no `change` | Count B between 3 and 7 times A |
| E4 | Commits 10, then outline width 3 | Line width still 10. Count between 1.3 and 1.9 times B |
| E5 | Turns the wheel up and down over the control, first without focus and then with it, and over the panel | The width, the outline width and the view unchanged |
| E6 | Saves to a folder | The style is version 2, `line_width` 10.0 |
| E7 | Stops the app by a kill, as in E8, reads the history, starts again, reopens the project | One `style.set-line-width` step with 10 for one edit, `actions` 3. After the reopen: control 10, count within a fifth of E4's |
| E8 | Commits 6, kills the app's processes without saving, starts again and takes Recover in the offer shown at the start, which opens the data file; then stops the app, by a kill again, and reads the history | Control 6. The history holds one `style.set-line-width` step with 6. It is read after the stop, because a running app holds it locked. The stop is a kill, because a normal close removes the history. The offer is the start's, because a project changed in a later run and not saved counts as a session that never saved (KNOWN-LIMITATIONS item 76) |
| E9 | Starts the app again, reopens the project of E6, commits 2, saves | The style is version 1, `"polygon"` |
| E10 | Opens a polygon file | No Line width control |

### 6.2 The runs

| Run | What | When, by whom | What it stops |
|---|---|---|---|
| R1 | Project half: at the tip of `release/v0.2`, open and save over a hand-made version 2 project, at the kernel | **Before the code.** A tester, in its own worktree, with an uncommitted test file, nothing pushed. The records name no build of that branch, so it is built there: the kernel crate only, no app | If the project opens, or the file changes: stop S-2, and S15 waits |
| R1, history half | The candidate started beside a history with `actions` 3 | Not taken by default: it needs the packaged app, and the branch has no recovery commands. The table says "expected" | Nothing |
| R2 | The built viewer's files hashed before and after the renderer commit, one machine, same toolchain | In the piece, by the worker at that commit; repeated by the reviewer's gate | Any difference: stop S-4 |
| R3 | A process killed between the raised header and the next step | Test 9 | Red: no merge |
| R4 | A drag in the real app: one edit, one step; the wheel changes nothing | Steps E3 to E7 | Red: no merge |
| R5 | Widths 1, 2, 5, 20 and 64 with a casing, by eye | A walkthrough row, by the human | Nothing here. A poor look at the ends is a new ruling on the range |

Regression, one run each by the tester after the last commit: the existing `style`, `recording`, `project`, `reopen` and `selection` suites, and `recover.mjs`. Every run is under the shared machine turn, with a time limit, a log bound, and its audit log under the run's own folder.

### 6.3 Predictions

- **P1.** A polygon project saved before and after the piece from the same state is the same bytes.
- **P2.** A line project at 2 px is the same bytes too.
- **P3.** A raised header differs from the old one in one byte.
- **P4.** The viewer's files hash the same.
- **P5.** No expected pixel number in an existing canvas test changes.

### 6.4 Invalidators

- A count taken while tiles were still arriving. The step waits for the rows and for two equal counts.
- A regression run on another build than the branch's last commit.
- An R1 file that is not in canonical form: it would be refused for that reason and prove nothing. The run first shows that the same file with a version 1 style opens.

### 6.5 Stops

- **S-1.** 466 or several-features merged with a change in `buildLayers.ts`, `highlightLayers.ts` or the body of `handleRecovered` beyond what section 0.4 names.
- **S-2.** R1 shows a file lost, changed or half read.
- **S-3.** An existing test needs a change that section 5.3 does not allow.
- **S-4.** The viewer's bytes change.
- **S-5.** The new header line would have another length than the old one.
- **S-6.** A form gate finds that the page may call more than before, or cannot say. Then the human, before any code.
- **S-7.** The ceiling of section 7 is passed.

On a stop the worker writes what was found, changes nothing more and hands back.

## 7. Files and size

Measured by `git diff --numstat origin/main...HEAD`, added plus removed. This section is not edited after the commit of the form; an overrun is recorded as class 8.

### 7.1 Product, 21 files

| File | Lines |
|---|---|
| `renderer/src/style.rs` | 110 |
| `renderer/src/compiled.rs` | 8 |
| `renderer/style-ts/src/style-sized.ts` (new) | 75 |
| `protocol/skp/src/v0/commands.rs` | 22 |
| `protocol/skp/src/v0/error.rs` (a doc comment) | 1 |
| `kernel/src/session_history.rs` | 45 |
| `kernel/src/recovery.rs` | 45 |
| `kernel/src/project/mod.rs` | 4 |
| `frontends/shell/src/skp/types.ts` | 12 |
| `…/style/document.ts` | 60 |
| `…/style/StylePanel.tsx` | 35 |
| `…/workspace/viewTransitions.ts` | 16 |
| `…/workspace/workspaceState.ts` | 1 |
| `…/App.tsx` | 22 |
| `…/project/saveProject.ts` | 6 |
| `…/project/openProject.ts` | 10 |
| `…/canvas/buildLayers.ts` | 18 |
| `…/canvas/highlightLayers.ts` | 14 |
| `…/canvas/WorkingCanvas.tsx` | 10 |
| `…/project/reopenNotices.ts` | 5 |
| `…/canvas/pickResolution.ts` | 4 |
| **Sum** | **523. Ceiling 620** |

### 7.2 Tests and documents

| Files | Lines |
|---|---|
| `renderer/tests/data/style-agreement-v2.json` and `renderer/tests/style_agreement_v2.rs` (new) | 180 |
| Kernel: `tests/session_history.rs` 90, `tests/recovery.rs` 75, `tests/recovery_crash.rs` 40, `tests/project_save.rs` 70, `tests/project_reopen.rs` 55, `tests/publish.rs` 40, and unit tests 32 in product files | 402 |
| Protocol: one new wire fixture 14, and rows in `fixtures.rs`, `requests-accept.json`, `refusals-at-deserialize.json` 69 | 83 |
| Shell tests: `document` 95, `viewTransitions` 20, `workspaceState` 1, `buildLayers` 45, `highlightLayers` 45, `WorkingCanvas` 25, `recentreBudget.property` 2, `StylePanel` 70, `openProject` 30, `App.recording` 35, `App.recover` 35, `App.reopen` 35, `App.workspace` 30, and `saveProject` 20 | 488 |
| `e2e/line-width.mjs` 260, `e2e/recording.mjs` 4, `package.json` 1, `e2e/README.md` 10 | 275 |
| **Sum of tests** | **1,428. Ceiling 1,700** |
| Documents: ADR-017, ADR-022, ADR-036, `KNOWN-LIMITATIONS.md`, the walkthrough | about 190, no ceiling; `SKP-V0.md` about 45 more, counted with the literal's files |

**52 files:** 21 product, 26 test, 5 documents. The files that carry the literal and are not among these are counted in 7.3 only, and so are the four test files that carry it: the protocol's three and `saveProject.test.ts`.

### 7.3 The literal's files, by search at 21cc26f3: 28, with 139 lines (147 occurrences, by the reviewer's count at bdda7907)

`SKP-V0.md`; `protocol/skp/src/v0/commands.rs`, `mod.rs`; `protocol/skp/tests/fixtures.rs`; the conformance `README.md`, `requests-accept.json`, `refusals-at-deserialize.json`, `refusals-any-layer.json`; twelve wire fixtures; and in the shell `src-tauri/src/commands.rs`, `skp/client.ts`, `client.test.ts`, `types.ts`, `surfaceRegistry.ts`, `saveProject.test.ts`, `admitDataset.test.ts`, `RefusalBlock.test.tsx`. Two of them (`commands.rs` of the protocol, `types.ts`) are in 7.1 already.

Mentions that tell history stay as they are. The fixture for a future version moves one up. **The search is made again on the day**: another piece may have moved the literal first. These lines are outside both ceilings, and the commit holds nothing else.

### 7.4 Above a ceiling

Work stops at S-7. The worker reports the count and the reason. The advisor rules before more is written. Tests are not dropped to stay under.

## 8. Strings

Every word is the advisor's. **None is written by the worker.** The rest of this form names each string by its label.

### 8.1 Ruled: S1, S2, S3 and S9

By ADV-2026-12-22-41, item 5. Each fence is the text between its two lines of three backticks, with no line break at its end. Names in braces are filled by the code.

S1, the label of the control in the Style tab, 10 bytes, sha256 9df01aeb5263e945a4052a77c18021dac373db404dc42530744d46c42767c53a:

```
Line width
```

S1, the value shown beside the control, 10 bytes, sha256 e78d00790b002498d5e77d11521274d626d01a434c54ebfc27db3b58f1804acf:

```
{width} px
```

S2, in the Style tab under the control, on a line layer and only while a colour by category is on, 63 bytes, sha256 42e9b61179aee334510aede79459eb8171c9784491b29a98069650ef368b377a:

```
The line width applies to the whole layer, not to one category.
```

S3, in the Style tab under the control, on a line layer, 94 bytes, sha256 bd40e253fff49bce137337d39bd7be89f0490037ee88b47342006ff359b2bf55:

```
Line width sets the line itself. Outline width sets how much outline shows on each side of it.
```

S9, the reopen notice when the saved width was left out, 180 bytes, sha256 e0515da63af27741233bdcea747257aef7733042224b692321f6cb1bf0c9358a:

```
The saved line width was not applied because this layer is not a line layer. The rest of the saved style was applied. If you save now, the style shown will replace the saved style.
```

### 8.2 To come by fence: the facts of each

By ADV-2026-12-22-41, item 6. The words of each row are the advisor's by a fence that comes before the merge request. Until then the place holds a marked placeholder. No test rests on the words: a test that meets one of these strings names its label. The merge request waits for the fences; this form's commit and the worker do not.

| | Place | Facts it states |
|---|---|---|
| S4 | `renderer/src/style.rs`, the version refusal | The version found; versions 1 and 2 are known |
| S5 | the same file, the geometry under version 2 | Version 2 is for `line` and `point`; a polygon is version 1's |
| S6 | the same file, a size | The member named; a plain number from 1 to 64; no match |
| S7 | the same file, the eight texts listed in section 2.1 | Each keeps what it says today and names no version wrongly |
| S8 | Publish refusal | The engine's fact only: the version found, and that a bundle carries version 1 |
| S10 | `record_step` refusal, the detail | The value and the range |
| S11 | `record_step` refusal, the detail; the frame is not reworded | A line width is recorded only for a line layer; the layer's geometry |
| S12 | Recover refusal | The record's header could not be updated; the record was not recovered and is offered again; which call failed. It does not say that nothing changed |
| S13 | `KNOWN-LIMITATIONS.md` item 37, whole | A width from 1 to 64 pixels, 2 by default, the same at every zoom; not carried by a bundle; the document the Style tab shows for a line of another width cannot be given to the publish command; what the item says of casings is kept |
| S14 | the same, item 35 | The radius is still fixed and has no control; the format has a place for it that the app does not write |
| S15 | the same, a new item | Which projects an older build no longer opens, and that it leaves the file unchanged; that saving again at the default width makes the project open there again; that an older build offers only Discard for any crash record this build leaves, whatever the record holds, and that Discard there removes the record. It does not say that nothing is lost |
| Item 65 | the same, its last two sentences | The line width is named among what is kept when another file is opened |
| S16 | Walkthrough | The rows of the new Part (section 10.2), one of them on a selected and inspected wide line |
| S17 | Walkthrough, a dated note | What T1 and T4 observe is true at the default width; the reason T4 gives, that the style document has no line geometry yet, no longer holds |

**Whose wording stands now, by the record in each item's own comment:**

| Item | Whose | Change here |
|---|---|---|
| 4 | First part the human's. In the "On `main`" paragraph the second sentence is the human's by approval; the rest is the advisor's | None |
| 32 | A draft for the human's sight | None |
| 35 | A draft for the human's sight, not the human's words. The human read it at the sitting (2026-12-06, block vi) and judged it honest | S14 |
| 37 | The same | S13, whole |
| 65 | Its last two sentences are the advisor's, by its comment | It lists what is kept when another file is opened, and the line width is kept too. The advisor gives the words in the same fence as S13 to S15 |
| 76 | The advisor's | None in the text. Its comment says four style values: it becomes five |

S8 is an engine message and says only what the engine found. S9 is the shell's own. S13 and S14 change texts the human read at the sitting and judged honest; they are not the human's words. Once they are fenced, the day's entry shows the human the new texts (ADV-2026-12-22-41, item 8).

## 9. Gates and posture

### 9.1 Block on sight

- A protocol number named anywhere before the literal's commit.
- A version 2 document written for a polygon, a point, or a line at 2 px.
- `renderer/style-ts/src/style.ts` or any file of `renderer/bundle-viewer/src` changed.
- A second place that states the default width or the range in one language.
- A header raised without the equal-length check, or after a step is appended.
- A `pub` item, option or parameter without a product caller, except the point form of section 3.1, by ADV-2026-12-22-39, item 2, point 7. The exception covers reading it. Nothing in the app writes one.
- A test that builds the seam's shape by hand where the vector or the wire fixture exists.
- The word undo in any text about the width; a claim about speed; a worker's own words for S1 to S17.
- An amendment's text in a decision before the advisor's fence.

### 9.2 Posture: the list of ADV-2026-12-22-22 item 6

| What carries a new value | Before | After |
|---|---|---|
| **The request** `record_step`, member `intent` | `filter.apply` or `style.set` | Also `style.set-line-width`: one number from 1 to 64 that the user set |
| **The reply** of `recover_session`, member `steps` | Up to five kept values | Up to six |
| **The project file**, member `workspace.style` | A style document of version 1 | Of version 1 or 2 |
| **The session history** | Header `actions` 2 | 3, and lines of the new action |

No command is added or removed. No member is added to a request. No file under `capabilities/` changes. No stream, path, origin or permission is involved.

**The three matters, with the table above as the list of changed values and shapes.** Both form gates said so in so many words, and ADV-2026-12-22-41, item 3, rules so for this form:

- (a) anything `docs/09` covers: **changes nothing**;
- (b) how the data plane admits a consumer (ADR-019, ADR-020): **changes nothing**;
- (c) what the page may call, its commands or `capabilities/`: **changes nothing**.

**How the third action differs from piece P-A's new member:** P-A's member makes an existing command, `viewport_query`, do a kind of read it did not do, and the end of that read returns facts it did not return. The third action makes an existing command store one more number the user chose, beside the four values it already stores, under the same class. It reads no data, and its reply is the same empty object. `recover_session` later returns only what the page itself recorded.

Nothing goes to the human before the code. Both build gates say the three sentences again of the code. If a build gate finds a change, or cannot say there is none, the piece goes to the human before the merge.

### 9.3 The human's three design rules

Each rule is verbatim from the message of 2026-12-17, item 5.

| Rule | Touched | How it is kept | Held by |
|---|---|---|---|
| "An operation says which records it will use, and how many when that is known, beside its button." | No: a width works on no records and has no button. S2 says it holds for the whole layer | Nothing to do | none needed |
| "Scrolling never changes a control that is not open." | Yes: a new range control in a panel that scrolls | No wheel handler is added. The control changes only by drag or key | Step E5 |
| "Opening a tool never moves the map." | Yes: the control stands in a tab | Opening the tab touches only the panel | Step E1 |

### 9.4 The gates

Form gates: architect and reviewer, on fixed bytes, with the three amendment texts beside the form. Merge gates: architect and reviewer, on one commit, after the tester's runs. The architect reads the seams of section 9.5; the reviewer repeats R2, runs test 13 and mutates at least R-3, R-7, R-8, S-m1 and S-m12.

### 9.5 The seams, each with the interface on the other side

| Seam | Proven from the real shape by |
|---|---|
| The shell's style document and the kernel's `parse` | The vector's shell rows (test 1, `LW-D1`); E6 |
| The shell's step and the kernel's `StepIntent` | One wire fixture (test 14, `LW-A1`); E7 |
| The kernel's reply and the shell's reopen and recover | `LW-O1`, `LW-A2`; E7, E8 |
| The project file and the saved-here mark | Tests 10 and 11 |

## 10. Documents and order

### 10.1 The decisions

The texts are the three fences of ADV-2026-12-22-41, item 4, each with its size and hash there. This form holds no text of them.

| Amendment | Appended at the end of |
|---|---|
| ADR-017, Amendment 1 | `docs/adr/ADR-017-static-bundle-format-and-publish-semantics.md` |
| ADR-022, Amendment 3 | the file of ADR-022 in `docs/adr/` |
| ADR-036, Amendment 5 | the file of ADR-036 in `docs/adr/` |

All three are appended in commit 1 of section 10.3 and land with the piece's merge. Both build gates check each clause against the code; a clause found untrue goes back to the advisor before the merge. If another piece took one of these numbers first, the worker stops there and the advisor gives the next free one, because the texts name each other by number. No existing line of the three is touched.

### 10.2 The other documents

- **`protocol/skp/SKP-V0.md`:** section 8, a new version entry; 10.2, the shape and the sentence that closes the set; 10.3, the geometry check and its place in the order; 10.4, the rows of `skp.style_value_not_admitted` and `skp.session_history_unwritable`; 11.2 and 12.2, the style member; 14.2, the steps; 14.3, the raised header beside the cut, when it is checked, when it is written and what each refusal leaves; and the literal where it stands.
- **`KNOWN-LIMITATIONS.md`:** S13, S14, S15; the last two sentences of item 65; item 76's comment.
- **Walkthrough:** the next free Part letter after several-features' Part (S16): the control and the default; a wide line; a wide line that is selected and inspected; line width against outline; the ends of the range (R5); save and reopen; recover; Reset; no control on polygons and points. Rows T1 and T4 are not edited: what they observe stays true at 2 px. The note S17 goes under Part T's result log.

### 10.3 Commits

1. The three amendments, from the ruled fences.
2. The format in Rust and its vector; `compile`'s refusal; the TypeScript reader. R2 is taken here.
3. The protocol's action, its fixture and rows; the kernel: step, header, recovery, comparison.
4. The shell: state, document, transition, drawing, highlight.
5. The shell: the control, the step, save, reopen, recover.
6. The end-to-end suite.
7. The strings, `SKP-V0.md`, `KNOWN-LIMITATIONS.md`, the walkthrough.
8. Main taken in; then the literal, alone.

At the end of commits 3 to 5 the tree must build and its tests pass. Nothing is merged before commit 8.

### 10.4 Where it stands among other pieces

After pull request 466 and several-features. At most one piece that changes `protocol/` is in work or waiting for its merge at a time, so this one starts when the covering fix's pull request and the first piece of the names group are not in that state.

### 10.5 Closing

The closing amendment is references and hashes: the commits, the gates' files, the runs' files with their hashes, R1's and R2's results, the numstat, the literal taken. It repeats no claim.

## Amendments

### Amendment 1, 2026-12-22 (written with this form's commit, before any code of this piece)

The advisor answered three of the points of the joined list and of its narrow read by message on the same day. The rest comes in one ruling, from the two papers on main.

- **`LW-P1` gains a case.** On a line layer it asserts that S2 shows while a colour by category is on and does not show while it is off, and that S3 stands under the control. Section 5.4 no longer declares those two without a test; it still declares the Carry-over to another line file. One mutation joins the shell's list there: **S-m18**, S2 is shown whenever the control is shown, which turns `LW-P1` red (a prediction). The tests stay 31; the mutations are 31. `StylePanel.test.tsx` may take 12 lines more, so the tests are at most 1,440 lines; the ceiling of 1,700 stands.
- **S9 and the notice O-18.** When a saved colour rule is left out at the same time as the saved width, both notices show, and each says that the rest of the saved style was applied. The advisor gives S9 again so that it is exact alone. O-18 is the human's wording, so the case goes to the human in one short draft, and **the merge request waits for their word on it**; no code and no gate waits. Both build gates state the case exactly for that draft: which two notices show, in which order, each whole.
- **The two limits of section 1.1** stand on their nodes and get no item in `KNOWN-LIMITATIONS.md`.
- **Still to come, before the merge request:** the words of S4 to S8, of S10 to S17 and of the last sentences of item 65; S9 again; and the texts of the three amendments of section 10.1 again, where the narrow read found a clause untrue. No worker appends the three fences of ADV-2026-12-22-41 item 4 before that ruling is on main.

### Amendment 2, 2026-12-22 (before any code of this piece)

By ADV-2026-12-22-49, item 7. The texts are the advisor's fences in `state/directives/2026-12-22-advisor-ruling-adv-2026-12-22-49-the-line-width-the-three-amendments-again-s9-again-and-the-other-strings-as-fences.md`. Each fence is the text between its two lines of three backticks, with no line break at its end.

| Text | Bytes | sha256 |
|---|---|---|
| ADR-017, Amendment 1 | 3030 | 62db699ecdb20f402e1eacbb2e2afbe5b57aa4dbe43802ae7f979c987328ccc3 |
| ADR-022, Amendment 3 | 2754 | d8255996a817a6c5bf3245272ad7f831ff4a8f83666ad233d8f31286535a9797 |
| ADR-036, Amendment 5 | 2682 | f89a939f92080261dd91b9e26e28d1d31ec087d8674d96f5f396777a37b90569 |
| S9 | 139 | 7afb16b995bf2c1e044de7631298d069d36fc685b7042d85c715353cc2e38b71 |
| S4 | 131 | dc321f28b1f8f5cc98f49c82aeb4f533afb9aea9a66797210ff4e944f59d3cbe |
| S5 | 103 | dda37d5e91794488842afcc3d9527845ea19dd6d7e9456542354c2a8e115d1cf |
| S6 | 85 | d2f95fa41db714aa27fd83f77ed05dc1c6f5a5b36d209bf498b81735950dacad |
| S7, text 1 | 146 | 3ca359547e956f4e80c4ba61dcb2e0deb34006ab1610e5b19fedd41bfabb6a03 |
| S7, text 2 | 53 | 3a10110f4707d69fef80ce0fd5f21dc10f049c06e267a6cb83955da387e3cab5 |
| S7, text 3 | 201 | 3bad33e65ef528ceed3fb4f0e40b72dc5a6eef6ddbbccc2ce6483d05e60f3b82 |
| S7, text 4 | 57 | dfabfbc8b28669888b4873b41fd06c896c2dfdf6b41fe13a7703920f4f25a99b |
| S7, text 5 | 49 | 1386b8a8ecace90ecfbf0effdaa3c214f6f58d889e9485336a9cec0121f0ad63 |
| S7, text 6 | 150 | 9b23914d767a99f6872ce1e45a372e438ce5ed9e96504ac9b56f71f5e985a8f1 |
| S7, text 7 | 74 | 606bdaa970e94474aab2088980805b7ee3f4efb7919800e1098ce8dcfd5a4064 |
| S7, text 8 | 116 | 59f3039e22a9d0f6f3b08c3568825eb88bbe391850581c7ae5001327636a2910 |
| S8 | 72 | e5f3f3c01ae7c31aa0727e62b56e95ca62db99a2c4d5d1b1869238ca553cd969 |
| S10, the detail in the unchanged frame | 59 | c99d530a5d77cb7e057255b555229390220e7bcc6673defb9eeb2adbddabe257 |
| S11, the detail in the unchanged frame | 87 | de1d077ac4072f497b3819e50740fb9021d8934b4ffbcf7885c965765f3ab6a9 |
| S12 | 131 | 4eb980abbe003a5ebdb046b198398c6c6f9601d53fb053bf42dea41c66195e4f |
| S13, KNOWN-LIMITATIONS item 37 | 1072 | fcd1283d8e94b54b8e66a85a3531697e61c5f35ef5520371356acb55d779a22c |
| S14, KNOWN-LIMITATIONS item 35 | 549 | 9c4da14652437d70de4a2ba68ff4a20a2fac61f8302388ab414811a4e35e84ed |
| S15, a new item in KNOWN-LIMITATIONS | 715 | 10c9054882ba211d24458e878f0a0f8f2dd7d5451251ae5a6012ce51d9a04879 |
| KNOWN-LIMITATIONS item 65, its last two sentences | 316 | cdeb70aab71777f680bc606ef3b840994b70d29677cc4cc1c8b8004c98332b36 |
| S16, the rows of the walkthrough's new Part | 1504 | 80b6800ed8c9b2b4499d22bc1356f9bbc9421338db60e984e82efd975c3a22d0 |
| S17, the dated note under Part T's result log | 524 | 4990f0c725df04cdbaf00965581da4a8523c5c7029b7f841863b24db150d4db3 |

- **What they replace:** the first three replace the fences of ADV-2026-12-22-41, item 4, and S9 replaces that ruling's S9. S1, S2 and S3 stay as that ruling fences them. No placeholder stays in the code.
- **What the worker writes in:** the names in braces, which the code fills; in S16 and S17 the walkthrough Part's letter and the date; for S15 the next free number when the branch last takes main in.
- **Both build gates** check every fence against the code, clause by clause. A clause found untrue goes back to the advisor before the merge.
- **`LW-P1`:** its case on when S2 shows and where S3 stands is in Amendment 1 and is unchanged.
- **The merge waits for the human's word on the notice O-18,** as Amendment 1 says: at one reopen a saved colour rule and a saved line width can both be left out, and the notice's sentence that the rest of the saved style was applied is then not exact. No code and no gate waits. The build gates give the case from the code: which notices show, in which order, each whole.
