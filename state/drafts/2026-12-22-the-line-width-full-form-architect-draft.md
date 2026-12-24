LINE WIDTH FORM DRAFTED AT 21cc26f3: draft held 32 of 32 places; default width saved as version 1 yes; claims 9; tests 31; mutations 29; files 47; product lines about 515; test lines about 1,400; files of a new literal 28; strings owed 17; runs before the code 1; one pull request yes; posture docs/09 unchanged, admission unchanged, page calls unchanged; open points 12

Everything here comes from reading at 21cc26f3. Nothing was run. Quotes marked verbatim are copied. All else is paraphrase.

# 1. What I found otherwise than the draft, and what the two pieces ahead change

## 1.1 Against the draft, by symbol

The 32 places I rest on hold. These points differ or were missing.

1. **The files a new literal touches.** The draft says about 83 places. A search for the literal on main, outside `state/` and `governance/`, gives 28 files and 139 occurrences (list in form section 7.3).
2. **`kernel/tests/recovery.rs`, helper `broken()`.** It makes a "later version" record by raising `actions` from 2 to 3. With three registered actions, 3 is the present value, so the helper must go to 4. Two tests rest on it. The draft did not name them.
3. **`check_intent` in `kernel/src/session_history.rs`** looks an action up by name before it looks at the file's `actions`. A width step in a file whose header says 2 would pass this build, while a build that knows two actions refuses it. ADR-036 section 6 says (verbatim) "`actions` counts the actions registered; a reader knows every action up to its own value." The form adds the check.
4. **The header rewrite.** The draft replaces the whole history file. `Adopt`, `cut` and `push` in `kernel/src/recovery.rs` keep one locked handle, opened for reading and writing, for the record's whole life. The form raises the one digit in place through that handle. There is no rename over an open, locked file, and no state in which the file is half replaced. Open point 2.
5. **Files the draft expected to change and that need nothing:** `src-tauri/src/page.rs`, `src-tauri/src/commands.rs` (a comment only), `src-tauri/capabilities/default.json`, `src-tauri/src/publish.rs`, `console/surfaceRegistry.ts`, `workspace/stepRecorder.ts`, `publish/PublishPanel.tsx`, `style/Legend.tsx`.
6. **The width's range needs one rule for a new step.** `style_params` already asks the renderer's `parse` whether a value is admitted. The new step does the same with a version 2 document, so the range is written once for the step and the project file. `REGISTRY` needs its own lower bound for lines read back from disk, because `S::Num` has only an upper one.
7. **`e2e/recover.mjs` has no npm script.** The new suite follows its pattern and gets a script.
8. **`KNOWN-LIMITATIONS.md` item 76's comment** says four style values. With the width there are five.
9. **The human's rows.** The brief names rows T3 and T4. The file of the human's answers at the sitting, block iv, holds T4 and no T3 line. The form rests on T4 alone. Open point 12.
10. **From your lean (item 2 below):** the draft writes version 2 for every line layer. This form writes it only for a width other than 2 px. That changes sentences in all three amendments (item 4).

## 1.2 What pull request 466 changes in this piece's files

| File | What 466 leaves | What this piece must do |
|---|---|---|
| `App.tsx`, `handleRecovered` | An early return first, before any read or write, and a corrected doc comment | Edit only the reduction below it, so that it also applies the new action |
| `App.recover.test.tsx` | The N-1 test turned and new cases | Add one test, touch none of 466's |
| `KNOWN-LIMITATIONS.md` | New item 89 | Take the next free number after it |
| `project/RecoveryOffer.tsx`, `admission/AdmissionPanel.tsx` | Changed | Not touched here |

## 1.3 What the several-features piece changes in this piece's files

| File | What it leaves | What this piece must do |
|---|---|---|
| `canvas/WorkingCanvas.tsx` | A pick pass in place of the single pick, a list in the canvas container, a new prop | Edit only `drawParamsFor` and the two layer-building calls |
| `App.tsx` | The map slot passes the choice line | Edit the style, save, reopen and recover handlers and the Style slot |
| `canvas/highlightLayers.ts`, `canvas/buildLayers.ts` | **Not in its file list** | Free for this piece |
| `KNOWN-LIMITATIONS.md` | Items 36, 38 and 52 changed, one new item; items 35 and 37 read and left | Items 35 and 37 are free for this piece |
| Walkthrough | The next Part letter after AL, and dated notes. Its form says row T3 must stay true | Take the letter after it. T3 is not touched |
| `e2e/README.md`, `package.json` | One entry each | Append one entry each |

One effect is worth naming. Wide lines overlap more, so more features lie under one pointer. That piece's list shows at most 20 and counts what is drawn. Nothing in this piece changes the limit or the 4 px pick radius.

# 2. The default width: yes, a version 1 document

**Answer: yes.** A line layer whose width is 2 px is saved as a version 1 document, byte for byte as today. A width other than 2 px is saved as version 2.

**Reason.** Lines are drawn 2 px wide today, and a version 1 document on a line layer means exactly that picture. Version 2 for the same picture would add nothing, and every older build that has project files would refuse the project. With the lean, only a project whose width really changed is refused, and that is a project the older build could not draw truly.

**Every path that follows:**

| Path | What happens |
|---|---|
| Width never changed | Version 1 saved, same bytes as today. Older builds open it |
| Changed, then changed back to 2 | Two steps are recorded, the second to 2. The save writes version 1. The width it means is 2, so it equals the recorded one and the saved-here mark is written |
| A version 1 document of a line layer read today | Drawn at 2 px, whatever width the app held just before. The next save is version 1 unless the user changes the width |
| The history's step for a change to the default | Recorded like any other: `style.set-line-width` with 2. A step says what the user did, and leaving it out would leave the earlier width as the last one |
| The project's comparison for unsaved changes (`differs`) | A document without `line_width` counts as 2. Without this rule the changed-back case would withhold the mark, and after a crash the app would offer changes that are already saved |
| An older build | Opens every project at 2 px. Refuses the whole project at any other width and leaves the file as it is |
| An older build and the crash record | Not improved by the lean. Every record says three actions, so a build of main before this piece offers only Discard. ADV-2026-12-22-22 item 2 accepted that cost |

**Reasons against, and why they do not win:**

- **The version now depends on a value, not on the geometry alone.** A project's version number can go up and down with a slider. This is harmless: each file states its own version, and each version is read whole.
- **2 px becomes a meaning of the format.** If the shell's default changed later, old projects would change appearance. So the default must not live in the shell alone. The form puts it in the format, once in each language, and the shared vector holds both to 2. This is the one real cost. It exists already: every version 1 line project saved so far means 2 px.
- **One style can have two spellings:** version 1, and a hand-written version 2 with `2.0`. The reader takes both and the writer writes only the first. Nothing hashes a project's style, so nothing breaks.

# 3. The form

**Path:** `governance/forms/frontends/LINE-WIDTH-CONTROL-IN-THE-STYLE-TAB-PREREGISTRATION.md`

**Reason:** the plan node's lane is the shell, what the human receives is a shell control, and the largest part of the product lines is there. Forms that crossed modules and raised the literal already stand in that folder (the two forms on a text id). `governance/forms/renderer/` holds only forms about the viewer and the renderer crate.

````markdown
# Line width control in the Style tab: preregistration (full form)

**Status:** draft for the advisor. No code before both form gates, the strings and the amendments' texts are ruled.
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
| the same, item 4 | What an older build no longer opens, and that nothing is lost | String S15 |
| the same, item 5, as changed by ADV-2026-12-22-29, item 2 | No form names a protocol number | Section 2.4: the next one free on main at the last main-in before the merge |
| the same, item 6 | The posture list and each gate's sentence | Section 9.2 |
| the same, item 7 | Publish and export unchanged but for one refusal's words; run R2 is part of the piece | Claim C9, test 13, run R2 |
| the same, item 8 | The three amendments' texts are the advisor's to rule after the form gates | Section 10.1 |
| the same, item 9 | The branch is cut after 466 and several-features | "Written on" above |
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
| D-4 | `renderer/tests/data/style-agreement.json` is read by one Rust test file, the viewer's script test and the shell's `document.test.ts`. |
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
| H-3 | One write of one digit at the start of a locked file, then a flush, leaves a readable file whenever the process ends | Test 9, for a killed process. A power cut is not claimed |
| H-4 | A line at 64 px with a casing, and its joins, look right | Run R5, a walkthrough row |

### 0.3 Reuse index

To be pasted by the custodian from `tools/reuse.mjs`, byte for byte, before the form gates. Suggested queries: `line width`, `style`, `symbology`, `project file`, `layer style`.

### 0.4 Where this piece meets the two ahead of it

| Place | Piece | Rule |
|---|---|---|
| `App.tsx`, `handleRecovered` | 466 | Its early return stays the first statement. Only the reduction beneath it changes |
| `App.recover.test.tsx` | 466 | One test added; none of 466's edited |
| `App.tsx`, the map slot | several-features | Not touched here |
| `canvas/WorkingCanvas.tsx` | several-features | Only `drawParamsFor` and the calls that build the drawn and highlight layers |
| `canvas/highlightLayers.ts`, `canvas/buildLayers.ts` | several-features | Not in its file list. If its merge changed them, stop S-1 |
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

## 2. The change, by file and symbol

### 2.1 The format, in both languages

**`renderer/src/style.rs`**

- `STYLE_VERSION` stays 1 and stays the version a bundle carries. A second constant names version 2.
- New public constants: `DEFAULT_LINE_WIDTH` 2.0, `MIN_SIZE` 1.0, `MAX_SIZE` 64.0. Each needs a product caller outside its file, or is private.
- `StyleDocument` gains `geometry`, one of `Polygon`, `Line { width }`, `Point { radius }`. Two methods: `style_version()`, and `line_width()`, which gives the line's width or the default.
- `parse` admits version 1 as today and version 2 by the grammar of section 3. The four shared values go through the same code for both versions.
- `to_canonical_json` writes the version and the geometry the document has.
- The two sentences that say "style v0" and the version refusal change their words: S4 to S7.

**`renderer/src/compiled.rs`:** `compile` refuses a document whose version is not 1, right after `parse`, with a `StyleError` case of its own. The publish code stays `publish.style`.

**`renderer/style-ts/src/style-sized.ts`, new.** It reads version 2's own parts strictly: the version, the geometry, the key sets, the size as a literal in range. It hands the four shared members to `Style.parse` as a version 1 document. It holds the default and the range. Its product caller is the shell's `readStyleDocument`. **`style.ts` is not changed and the viewer does not import the new module.**

**The agreement vector, new: `renderer/tests/data/style-agreement-v2.json`.** Four parts, each read by both sides unless said:

1. `default_line_width`;
2. admitted rows: a document, its geometry, its size, its canonical text (the text is compared in Rust only; the shell compares parsed values, because the shell never canonicalizes);
3. refused rows, only for faults version 2 itself introduces: polygon under version 2; a size missing; the other geometry's size; a `match` on a size; a size of 0.5, of 64.5, or that is text; an unknown key at each level; version 3;
4. shell rows: a style state and a layer kind, with the document the shell must produce. Rust must accept each document.

### 2.2 The protocol

`protocol/skp/src/v0/commands.rs`: `StepIntent` gains `StyleSetLineWidth`, named `style.set-line-width` on the wire, with `{"width":{"value":<number>,"unit":"px"}}`. Unknown members are refused. `RecoverSessionResponse.steps` can now hold six keys. The doc comments that say "the same two actions" and five keys are corrected. **No command, no code and no other member is added.**

### 2.3 The kernel

**`kernel/src/session_history.rs`**

- `ACTIONS` 3. `REGISTRY` gains the action, kind `style`, with its lower and upper bound.
- `prepare`: refused with `skp.style_value_not_admitted` unless the dataset's encoding is `LineString` or `MultiLineString`. The value is checked by the renderer's `parse` on a version 2 line document, as `style_params` does today. No dependency field is named.
- `Reached` gains the line width.
- `check_intent` refuses a registered action whose number is above the file's own `actions`.

**`kernel/src/recovery.rs`**

- `KeptIntents.intents` has six places; the width is the last. `fill_of` does not change.
- A new step after `cut` and before `push`, in both `adopt_new` and `adopt_bound`. It reads the header line through the locked handle. If `actions` is below `ACTIONS`, it writes the header again at offset 0 with `ACTIONS`. It requires that the new line is canonical, is accepted by the reader, and has **the same byte length**; otherwise it refuses with `skp.session_history_unwritable` and changes nothing. Then it flushes and seeks to the end. The text of a failure is S12, because the present text speaks of the cut.
- A compile-time assertion that `ACTIONS` has one digit, so that whoever registers the tenth action meets this rule.

**`kernel/src/project/mod.rs`**, `differs`: a reached line width is compared with the document's `line_width()`, so a document without one counts as 2. `file.rs` needs no change.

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
| `canvas/buildLayers.ts` | `ResolvedDrawParams.lineWidth`. The line is drawn at it, the casing at it plus twice the outline width. `LINE_WIDTH_PX` and its comment go. `POINT_RADIUS_PX` stays 4 |
| `canvas/highlightLayers.ts` | On a line, the width plus 1, and plus 5 beneath: 3 and 7 at the default, as today. Polygons and points keep 3 and 7 |
| `canvas/WorkingCanvas.tsx` | `drawParamsFor` carries the width; the highlight call is given it |

**Carry-over.** Opening another line file without a project keeps the width, as it keeps the other four values, and records no step. Opening a project sets the width its style means, which is 2 for any version 1 document.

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

Every member is required. Unknown keys are refused at every level. The other geometry's size is an unknown key. A `match` on a size is an unknown key. `"polygon"` under version 2 is refused.

**A line:**

```
{"style_version":2,"layer":{"geometry":"line","fill_color":{"literal":"#4285f4"},"fill_opacity":{"literal":0.8},"outline_color":{"literal":"#000000"},"outline_width":{"literal":1.0},"line_width":{"literal":5.0}}}
```

**A point:**

```
{"style_version":2,"layer":{"geometry":"point","fill_color":{"literal":"#4285f4"},"fill_opacity":{"literal":0.8},"outline_color":{"literal":"#000000"},"outline_width":{"literal":1.0},"point_radius":{"literal":4.0}}}
```

No product path writes the point form. It is admitted here because ADV-2026-12-22-06, item 5, asks that the format hold its place, so that a radius control needs no third version.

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
| version 2 point | any | Written by hand only. The existing "saved style cannot be displayed" path, nothing applied |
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
| 5 | `a_line_width_outside_one_to_sixty_four_is_refused_and_no_line_is_written`, same file | 0.5, 64.5, 0, -1 refused; 1 and 64 recorded | red |
| 6 | `a_step_line_above_the_files_own_actions_or_with_a_width_below_one_is_refused`, unit, `kernel/src/session_history.rs` | A width line under `actions` 2; a width of 0.5 under 3 | red |
| 7 | `a_crashed_line_width_is_recovered_beside_the_other_kept_values`, `kernel/tests/recovery.rs` | Two outline widths and two line widths recorded: the reply holds the last of each | red |
| 8 | `recovering_a_record_of_two_actions_raises_only_its_actions_value`, same file | The header differs in that one value, every kept line is the same bytes, the next width step is accepted by the reader. Free and project records | red |
| 9 | `a_crash_after_the_raised_header_and_before_the_next_step_leaves_a_record_that_is_offered_again`, `kernel/tests/recovery_crash.rs` | A child process recovers an `actions` 2 record and is killed before a step | red |
| 10 | `a_saved_line_width_equal_to_the_recorded_one_gets_the_mark_and_another_withholds_it`, `kernel/tests/project_save.rs` | Recorded 5, saved 5: mark. Recorded 5, saved 6: none. Recorded 5, saved as version 1: none | red |
| 11 | `a_line_width_recorded_back_to_two_saves_as_version_one_and_gets_the_mark`, same file | Recorded 5 then 2; a version 1 document saved | red |
| 12 | `a_version_two_line_style_saves_and_reopens_with_its_bytes_unchanged`, `kernel/tests/project_reopen.rs` | Save, reopen, compare the style member | red |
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
| `LW-O1: a reopened line width is applied, and a width left out is said once`, `project/openProject.test.ts` | The reply's shape as the kernel gives it | red |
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
| Helper `broken()`, `kernel/tests/recovery.rs`, used by the two tests on a record that cannot be offered | It raises 3 to 4 in place of 2 to 3 |
| Any kernel test that spells the header this build writes with `actions` 2 | 2 becomes 3. Hand-made headers that stand for an older record stay |
| "the union is exactly section 2.4's nine names …", `workspace/viewTransitions.test.ts` | One more sample, one more name in the list, and the title says so |
| Full `StyleState` literals: `canvas/WorkingCanvas.test.ts`, `workspace/viewTransitions.test.ts`, `workspace/workspaceState.test.ts`, `style/document.test.ts` | `lineWidth: 2` added |
| `canvas/buildLayers.test.ts`: `LINE_WIDTH_PX` and `ResolvedDrawParams` literals | The constant's new home; `lineWidth` added. Every expected number stays |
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

**Declared without a mutation:** the end-to-end suite; the compile-time assertion on one digit; the conformance rows of test 14 beyond its own name.

## 6. The proof from the real shape, and the runs

### 6.1 The end-to-end suite

`frontends/shell/e2e/line-width.mjs`, script `e2e:line-width`, on the pattern of `recover.mjs`: its own scratch data folder, the suites' own launch, port 5180. **One window size**: no claim depends on the size. Fixture: `line-l1.parquet`; for E10 a polygon fixture the suites already have.

Drawn width is measured by `capturePixels` on one region across the fixture's first line, at one held view in which no other line enters the region. Counts are compared as ratios. **They are no measure of speed.**

Bounds: port free 60 s, mount 90 s, rows 30 s, every other wait 30 s, the whole suite 20 minutes. The log is bounded at 5 MB.

| Step | Does | Must see |
|---|---|---|
| E1 | Opens the line file, notes the view, opens the Style tab | The control, at 2. The view equal to the one noted |
| E2 | Outline width 0. Counts the region | Count A, above zero |
| E3 | Sends `input` with 10, no `change` | Count B between 3 and 7 times A |
| E4 | Commits 10, then outline width 3 | Line width still 10. Count between 1.3 and 1.9 times B |
| E5 | Turns the wheel over the closed control, over the panel, up and down | The width, the outline width and the view unchanged |
| E6 | Saves to a folder | The style is version 2, `line_width` 10.0 |
| E7 | Stops the app, reads the history, starts again, reopens the project | One `style.set-line-width` step with 10 for one edit, `actions` 3. After the reopen: control 10, count within a fifth of E4's |
| E8 | Commits 6, ends the app without saving, starts again, reopens, takes Recover | Control 6. No second step for the same change |
| E9 | Commits 2, saves | The style is version 1, `"polygon"` |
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

### 7.1 Product, 18 files

| File | Lines |
|---|---|
| `renderer/src/style.rs` | 110 |
| `renderer/src/compiled.rs` | 8 |
| `renderer/style-ts/src/style-sized.ts` (new) | 75 |
| `protocol/skp/src/v0/commands.rs` | 22 |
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
| **Sum** | **513. Ceiling 620** |

### 7.2 Tests and documents

| Files | Lines |
|---|---|
| `renderer/tests/data/style-agreement-v2.json` and `renderer/tests/style_agreement_v2.rs` (new) | 180 |
| Kernel: `tests/session_history.rs` 90, `tests/recovery.rs` 75, `tests/recovery_crash.rs` 40, `tests/project_save.rs` 70, `tests/project_reopen.rs` 40, `tests/publish.rs` 40, and unit tests 32 in product files | 387 |
| Protocol: one new wire fixture 14, and rows in `fixtures.rs`, `requests-accept.json`, `refusals-at-deserialize.json` 69 | 83 |
| Shell tests: `document` 95, `viewTransitions` 20, `workspaceState` 1, `buildLayers` 45, `highlightLayers` 45, `WorkingCanvas` 25, `StylePanel` 70, `openProject` 30, `App.recording` 35, `App.recover` 35, `App.reopen` 35, `App.workspace` 30, and `saveProject` 20 | 486 |
| `e2e/line-width.mjs` 260, `package.json` 1, `e2e/README.md` 10 | 271 |
| **Sum of tests** | **1,407. Ceiling 1,700** |
| Documents: ADR-017, ADR-022, ADR-036, `KNOWN-LIMITATIONS.md`, the walkthrough | about 190, no ceiling; `SKP-V0.md` about 45 more, counted with the literal's files |

**47 files:** 18 product, 24 test, 5 documents. The files that carry the literal and are not among these are counted in 7.3 only.

### 7.3 The literal's files, by search at 21cc26f3: 28, with 139 occurrences

`SKP-V0.md`; `protocol/skp/src/v0/commands.rs`, `mod.rs`; `protocol/skp/tests/fixtures.rs`; the conformance `README.md`, `requests-accept.json`, `refusals-at-deserialize.json`, `refusals-any-layer.json`; twelve wire fixtures; and in the shell `src-tauri/src/commands.rs`, `skp/client.ts`, `client.test.ts`, `types.ts`, `surfaceRegistry.ts`, `saveProject.test.ts`, `admitDataset.test.ts`, `RefusalBlock.test.tsx`. Two of them (`commands.rs` of the protocol, `types.ts`) are in 7.1 already.

Mentions that tell history stay as they are. The fixture for a future version moves one up. **The search is made again on the day**: another piece may have moved the literal first. These lines are outside both ceilings, and the commit holds nothing else.

### 7.4 Above a ceiling

Work stops at S-7. The worker reports the count and the reason. The advisor rules before more is written. Tests are not dropped to stay under.

## 8. Strings

The words are the advisor's, in one fence after the form gates. Until then the code holds a marked placeholder. **None is written by the worker.**

| | Place | Purpose |
|---|---|---|
| S1 | Style tab | The control's label and unit |
| S2 | Style tab, when a colour by category is on | That the width holds for the whole layer |
| S3 | Style tab, optional | How the line's width and the outline's differ |
| S4 | Kernel and renderer refusal | An unknown style version, now that two are known |
| S5 | the same | A geometry version 2 does not admit |
| S6 | the same | A size outside its range, or not a plain number |
| S7 | the same | The two present sentences that say "style v0" |
| S8 | Publish refusal | A version 2 style cannot be published |
| S9 | Reopen notice | The saved line width was left out because the layer is not a line |
| S10 | `record_step` refusal | A width out of range |
| S11 | `record_step` refusal | A width on a layer that is not a line |
| S12 | Recover refusal | The record's header could not be raised, so it was not recovered |
| S13 | `KNOWN-LIMITATIONS.md` item 37 | Lines are no longer a fixed width. Title and text |
| S14 | the same, item 35 | What it says of the style document's place for a radius |
| S15 | the same, a new item | Which projects an older build no longer opens, that nothing is lost, and that it offers only Discard for a crash record |
| S16 | Walkthrough | The rows of the new Part |
| S17 | Walkthrough | A dated note at T1 and T4: true at the default width |

**Whose wording stands now, by the record in each item's own comment:**

| Item | Whose | Change here |
|---|---|---|
| 4 | First part the human's. In the "On `main`" paragraph the second sentence is the human's by approval; the rest is the advisor's | None |
| 32 | A draft for the human's sight | None |
| 35 | A draft for the human's sight, not the human's words | S14 |
| 37 | A draft for the human's sight, not the human's words | S13, whole |
| 76 | The advisor's | None in the text. Its comment says four style values: it becomes five |

S8 is an engine message and says only what the engine found. S9 is the shell's own.

## 9. Gates and posture

### 9.1 Block on sight

- A protocol number named anywhere before the literal's commit.
- A version 2 document written for a polygon, a point, or a line at 2 px.
- `renderer/style-ts/src/style.ts` or any file of `renderer/bundle-viewer/src` changed.
- A second place that states the default width or the range in one language.
- A header raised without the equal-length check, or after a step is appended.
- A `pub` item, option or parameter without a product caller, except the point form of section 3.1.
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

**The author's view, for each gate to confirm or deny in so many words:** a third action does not change what the page may call. The page may already record a style change and save a style. The new action records one more number of the same kind, in the same store, under the same class, and the reply holds nothing. **How it differs from piece P-A's new member:** that member makes `viewport_query` start a kind of read it did not do before, and the end of the read carries facts it did not carry. The new action reads no data and returns none.

If a gate finds a change, or cannot say there is none, the piece goes to the human before any code.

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

ADR-017 Amendment 1, ADR-022 Amendment 3, ADR-036 Amendment 5, each appended at the end of its file from the advisor's fence. If another piece took one of these numbers first, the next free one. No existing line of the three is touched.

### 10.2 The other documents

- **`protocol/skp/SKP-V0.md`:** section 8, a new version entry; 10.2, the shape and the sentence that closes the set; 10.3, the geometry check; 10.4, the row of `skp.style_value_not_admitted`; 11.2 and 12.2, the style member; 14.2, the steps; and the literal where it stands.
- **`KNOWN-LIMITATIONS.md`:** S13, S14, S15; item 76's comment.
- **Walkthrough:** the next free Part letter after several-features' Part: the control and the default; a wide line; line width against outline; the ends of the range (R5); save and reopen; recover; Reset; no control on polygons and points. Rows T1 and T4 are not edited: they stay true at 2 px. The note S17 goes under the result log.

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

None yet.
````

# 4. The three amendments' texts

Each: **proposed, the advisor's words.** `<date>` is filled at the append.

## 4.1 ADR-017

```text
## Amendment 1 — style version 2: a line's width and a point's radius (<date>)

**Status:** Proposed.

**Context.** Section 5a's version 1 styles polygons only and has no place for a line's width or a
point's radius. The human asked for a line width that is set per layer, saved, and independent of
the outline width (T4). Section 3 says evolution proceeds by incrementing the version.

**Decision.**

1. `style_version` 2 is defined. It styles lines and points. Version 1's document is unchanged and
   stays the only version for polygons; a reader refuses `"polygon"` under version 2.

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
6. Where a project applies a version-1 document to a line layer (ADR-022 Amendment 3), the line is
   2 CSS pixels wide. This is a meaning of the format. A change of it needs a new version.
7. A bundle at `bundle_version` 1 carries style version 1 only. A publish given any other version
   refuses it before anything is written.

**Consequences.** A reader of version 1 refuses a version-2 document by its version, because the
root keys are the same. A later match on a size needs a further version. A line of 2 pixels can be
spelled in either version; a reader admits both, and ADR-022 says which one a project's writer
writes. No bundle, manifest, hash or viewer changes.

**What this does not decide.** Whether and how a bundle carries style version 2; how the bundle
viewer draws a line or a point; partitions for those geometries; `bundle_version` 2; a control or a
step for the point radius.
```

**Changed against the draft:** item 1 says "Version 1's document"; item 6 is new (the 2 px meaning); the draft's item 6 is now 7; one sentence on the two spellings joins the Consequences.

## 4.2 ADR-022

```text
## Amendment 3 — style version 2 in the shell and the project (<date>)

**Status:** Proposed.

**Context.** Decision 1 makes section 5a's document the project's style model and says any future
version 2 must consider both consumers, the bundle and the working canvas. ADR-017 Amendment 1
defines version 2 for lines and points. A bundle carries neither geometry today.

**Decision.**

1. The project's style model is ADR-017's style document in the versions the build implements, now
   1 and 2. A line layer whose width is not 2 CSS pixels is written with version 2. Every other
   layer is written with version 1: a polygon layer, a line layer at 2 pixels, and a point layer
   until a point radius can be set in the app.
2. The two implementations stay two. Version 2 in TypeScript lives in the same package,
   `renderer/style-ts`, as a module of its own that reads the size and hands the shared members to
   the version-1 reader. The bundle viewer does not import it.
3. Version 2 has its own agreement vector, read by both implementations. It also holds the default
   width of ADR-017 Amendment 1, item 6, which each implementation states once.
4. The working canvas takes a line's width from the style.
5. A version-1 document on a line layer is drawn at that default, as it was when it was saved,
   whatever width the app held before.
6. A committed change of the line width is persisted as one step of the action ADR-036 Amendment 5
   registers, a change back to the default included, and in the project file as part of the style
   document. This extends the grants of Amendments 1 and 2 to version 2, for those two stores only.
7. A Reset records one step per property it changes, the line width included on a line layer. On
   any other layer it neither changes nor records the line width.

**Consequences.** The publish guarantee of the Consequences holds for version 1. A style of version
2 is refused at a publish by name; its geometry is refused there already. An older build refuses a
project that holds version 2 and leaves its file unchanged; it opens a project whose line width is
the default as before. Consequence (a) stands: nothing is undone, and no UI implies undo.

**What this does not decide.** Style version 2 in a bundle; a control for the point radius; several
layers; a style by category for a size; the lineage file.
```

**Changed against the draft:** item 1's writer rule; item 3 adds the default to the vector; item 4 loses "the shell's and not the document's"; item 5 adds the last clause; item 6 names the change back; the Consequences say what an older build still opens.

## 4.3 ADR-036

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
2. A steps file stays at `version` 1. Its `actions` is 3 in every file this version writes. A
   reader refuses a registered action whose number is above the file's own `actions`.
3. A record continued by a build that registers more actions than the record's header names is given
   the build's own `actions` before any further step is appended. Nothing else of its header, and
   none of its step lines, is changed. If that cannot be done, the record is not continued.
4. Amendment 1 item 1's `style` member holds an ADR-017 style document of version 1 or 2, as
   ADR-022 Amendment 3 item 1 says. The project file stays at `version` 1: the style document
   carries its own version, and a reader refuses one it does not implement.
5. When a saved-here mark is decided, a line width the steps reach is compared with the width the
   document means: its `line_width`, or 2 where it has none.

**Consequences.** A build that registers two actions keeps a file with `actions` 3 byte for byte and
does not offer to recover it, whatever its steps are. A build that does not implement style version
2 refuses the whole project file and does not write over it. No published operation gains a member.

**What this does not decide.** An action for a point's radius; undo; a lineage writer; an export's
copy of its steps.
```

**Changed against the draft:** item 2 gains the reader's rule; item 3 says nothing else changes and what follows a failure; item 4 points to ADR-022 for the writer's rule; item 5 counts an absent width as 2 where the draft made it differ.

**For both gates to weigh:** ADR-036 section 3 says (verbatim) "Everything else needs a `version` increment." Item 4 reads the style member as a document with its own version, so the project file's `version` stays 1. The effect for an older build is a refusal either way. The difference is that at `version` 1 it refuses only the projects that hold version 2.

# 5. The posture

| Matter | Verdict | Reason |
|---|---|---|
| docs/09 | **Changes nothing** | No network, no new file location, no grant, no credential, no class 3 effect. The width goes into two stores the kernel already writes. A style read from a project file is still parsed strictly and stays untrusted input |
| Admission of a data-plane consumer (ADR-019, ADR-020) | **Changes nothing** | The piece opens no stream, mints no ticket and names no origin. A style change asks for no data |
| What the page may call | **Changes nothing** | No command is added or removed and no `capabilities/` file changes. The set of values `record_step` accepts is wider by one: a number the user set, stored where the page may already store four style values. It reads nothing and returns nothing |

The difference from piece P-A: its new member makes an existing command do a new kind of read and return new facts. The human kept that kind of change for themselves (ADV-2026-11-26-21 item 4). This one does neither. The form asks each gate to say so in its own words, and sends the piece to the human if one cannot.

# 6. Size

**One pull request, fully gated.** About 515 product lines, 1,400 test lines and 47 files, plus 26 more files that change only by the literal.

I looked for a split and found none that leaves every part with a caller:

- **Format first:** a version 2 reader and a third action that nothing writes.
- **Control first, unsaved:** the width would be lost at a save, against the ruling that it is saved from the start.
- **The header step first:** it does nothing while two actions are registered.

The commits are ordered so a gate can read the piece in parts: format, kernel, drawing, control, proof, documents, literal.

# 7. The order with the other pieces of today

| Piece | Shared files | What it means here |
|---|---|---|
| Leads B and C | `WorkingCanvas.tsx` | Other parts of the file. They go first |
| Lead A | `e2e/README.md`, `package.json` | Appended entries. First |
| Row 34, choice 1 | `WorkingCanvas.tsx` | Other parts. First |
| Several-features, 466 | Item 1 | Must be on main before the branch is cut |
| Covering fix, P-A with P-B | `protocol/skp`, `SKP-V0.md`, `client.ts`, `WorkingCanvas.tsx`, `KNOWN-LIMITATIONS.md` item 40, the walkthrough | Changes `protocol/`. Not at the same time |
| Names group, piece 1 | `protocol/skp`, perhaps a new value and a literal | Changes `protocol/`. Not at the same time |

**The one-protocol rule.** This piece takes the slot from its dispatch until its merge. P-A waits for the human's word on the draft ADV-2026-12-22-13, so this piece can go before it if it is ready first. Whichever merges first takes the lower number, and the other makes the literal's search again. The forms do not depend on that order.

# 8. What a reading cannot settle

| Question | Settled by |
|---|---|
| Does the v0.2 candidate refuse a version 2 project and leave the file alone | R1, before the code |
| Do the viewer's bytes stay the same | R2 |
| Does the raised header survive a killed process | Test 9 |
| Is the drawn width what the control says, and does the wheel leave it alone | E3 to E5 |
| Do 1 px and 64 px with a casing look right | R5, by the human |
| Does a range control show a hand-written width such as 2.5 well | The worker, by one look; see open point 9 |
| Did several-features leave `highlightLayers.ts` alone in the end | The worker's first check at dispatch (stop S-1) |
| The reuse index | The custodian's run of the tool |

# 9. Open points for the advisor

1. **2 px as a meaning of the format.** The lean needs it: ADR-017 Amendment 1 item 6. **Default: yes.**
2. **The header raised in place, one digit, in place of the whole file rewritten.** The draft's way was taken by your item 2; this changes how, not what. **Default: in place**, refused if the length would differ.
3. **The reader refuses an action above the file's own `actions`.** Not in the draft. A few lines, and it makes section 6's sentence true. **Default: in the piece.**
4. **Should the kernel, at a save, refuse a version 2 line style for a dataset that is not a line, or for 2 px.** The page cannot send either, and version 1 on a line is not checked today. **Default: no check.**
5. **A hand-written version 2 with `2.0` is read.** **Default: read; the next save writes version 1.**
6. **Who accepts the three amendments.** Amendments 1 and 2 of ADR-022, the grants this one extends, are marked as the human's. ADR-036's Amendment 4 has your words under the delegation. **Default: your ruling under the delegation, resting on T4, with the status line saying so. If you hold that the grant is the human's, the acceptance waits for their word and the code with it.**
7. **The point form in the reader with no writer.** It rests on ADV-2026-12-22-06 item 5. No radius control has a form yet, so this is an exception to the caller rule that needs your sentence. **Default: you confirm it by item; otherwise the point form leaves the code and stays in the amendment's text.**
8. **The help line S3.** **Default: in,** because the human named the confusion himself in T4.
9. **The control's step.** **Default: 1 px.** A finer width written by hand is drawn and shown exactly, though the slider's knob may sit at the nearest whole number.
10. **R5 before the code.** **Default: no, a walkthrough row.**
11. **Where S15 stands.** **Default: an item of its own,** because it speaks of saved files, not of how lines are drawn.
12. **Row T3.** The rulings and the brief name T3 beside T4. The file of answers has no T3 line. **Default: the form cites T4 only, and the custodian says where T3's words are, if there are any.**

# Files read

**Papers in `D:/wt-data/width-form-1222/a`, whole:** `adv-22.md`, `adv-29.md`, `form-several-features.md`.

**In the reader worktree `D:/wt/read-main-21cc26f3`, whole:** the architect's draft of the amendments; `docs/02_Architecture.md`, `docs/04_AI_and_MCP.md`, `docs/09_Security_and_Privacy.md`; ADR-017, ADR-022, ADR-036; `renderer/src/style.rs`; `renderer/style-ts/src/style.ts`; `renderer/tests/data/style-agreement.json`; `renderer/bundle-viewer/scripts/style-agreement.test.mjs`; `frontends/shell/src/style/document.ts`, `style/StylePanel.tsx`, `workspace/viewTransitions.ts`, `project/saveProject.ts`.

**In part or by search:**
- Records: docs/01; ADR-006; ADR-019 and ADR-020 (headings and matching lines); ADR-028 (headings); `docs/PREREGISTRATION-TEMPLATE.md`; the consult's Parts B and C; ADV-2026-12-22-06; ADV-2026-12-17-39; the human's messages of 2026-12-06 and 2026-12-17; the draft ADV-2026-12-22-13; the forms of NaN rows, N-1, leads A, B and C, row 34 choice 1, and P-A and P-B; `governance/AUTONOMY.md` sections 21a and 21c; `governance/PLAN.yaml`; `KNOWN-LIMITATIONS.md` items 4, 32, 35, 37, 76; the walkthrough's Part T and its last Parts.
- Renderer and engine: `renderer/src/compiled.rs`; `renderer/tests/*.rs` that read the vectors; `engine/src/fixture.rs`; the engine's GeoArrow encoding.
- Kernel: `session_history.rs`, `recovery.rs`, `project/mod.rs`, `project/file.rs`, `project/store.rs`, `publish/mod.rs`, `publish/error.rs`, and the kernel tests this form names.
- Protocol: `commands.rs`, `mod.rs`, `SKP-V0.md`, the fixtures and the conformance rows.
- Shell: `App.tsx`, `WorkingCanvas.tsx`, `buildLayers.ts`, `highlightLayers.ts`, `decodeBatch.ts`, `openProject.ts`, `workspaceState.ts`, `stepRecorder.ts`, `skp/types.ts`, `skp/client.ts`, `PublishPanel.tsx`, `Legend.tsx`, `surfaceRegistry.ts`, `e2e-test-surface.ts`; `src-tauri` `page.rs`, `commands.rs`, `publish.rs`, `capabilities/default.json`; the shell tests named; `e2e/recover.mjs`, `package.json`.

`docs/01`, the consult and `SKP-V0.md` were read by section and search in the parts this form rests on, not end to end.

REPORT PATH: state/drafts/2026-12-22-the-line-width-full-form-architect-draft.md

No call was refused.

---

*Filed by the custodian as the architect's draft, for the advisor and not a form in force. It came as the agent's final message on 2026-12-22, saved without the two-space indent the message frame adds (69624 bytes, sha256 962f0f0547114f426e9d4fc415e845dbb02334a80977feb7db4d950a8c2f0129). The custodian's answer to its open point 12: T3 is a row of the walkthrough (frontends/shell/MANUAL-WALKTHROUGH.md, the row on two parts of one feature); the file of the human's answers for block (iv) holds no answer to it, so there are no words of the human's to cite.*
