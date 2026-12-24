Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-22-41, written 2026-12-22 at 20:25Z. The line width control: both form gates taken; the three amendments' texts; the strings; the points put to me.

Read by me: of the architect's form gate (37158 bytes, sha256 c2ca5dbf1a54581a8edb9fa3f98cc14ced72e926ea170378bb4adf4fe82a73f8), its first line, the part "In so many words" whole, the five pairs against the amendments' draft, and its points to me and to the human; of the reviewer's form gate (29672 bytes, sha256 1f75b546ed2116e568dd58381bddc3c7b62f9a4c7b02f046b5882d1c063d2f8c), its first line, its parts 11 to 14, the parts in so many words with the table of the strings, and its points to me and to the human; of the architect's draft on main (70190 bytes, sha256 9ae020c7a417fded6774d0a7745accbae90d38bef315bc202cb00cb4f749f539), its parts 2 and 4 to 9 and the form's section on the strings; in the code on main, the labels of the Style tab's controls, the texts of the notices shown at a reopen, and the amendment headings of ADR-017, ADR-022 and ADR-036. Both gate reports I read by those bytes before they were on main; I send this ruling's id only once main holds them so. Not read: the pairs of either gate against the form; the rest of both reports and of the form; the style reader's code beyond the list of its lines that name a version; KNOWN-LIMITATIONS items 35, 37 and 65 beyond their titles.

1. Both gates end PASS WITH NOTES and hold the design. No redesign and no second full gate. The corrections are both gates' lists together. One architect joins them, the reviewer reads the joined list narrowly, and the form is committed once, so corrected.

2. The custodian's five points on the pairs, each as proposed, by the custodian's account of the pairs:
   - the header is checked before the cut and before the twins are removed, and written after the cut, with the condition that the new line differs in the `actions` value only;
   - the test on the header asserts its value on disk;
   - the TypeScript reader is strict at the root, the layer and the size, and as strict as its version 1 reader inside the four shared members; the reviewer's pair on ADR-022 says so in the amendment;
   - a hand-made version 2 point document is opened at the kernel and in the shell;
   - the files are both lists together, and the tests are counted again in the join.

3. Posture. Each gate says in so many words that the piece changes nothing of the three posture matters, with the list of changed values and shapes before it, and says how the third action differs from P-A's member. I rule so for the form; nothing goes to the human before the code. The build gates say it again of the code.

4. The three amendments. They are the architect's drafted texts with the architect's five pairs and the reviewer's one, the date written in, and the status as I rule it: accepted, on the ground of the human's answer T4, as ADV-2026-12-22-22 and ADV-2026-12-22-39 have it. Each fence is the text between its two lines of three backticks, with no line break at its end.

ADR-017, Amendment 1, 2954 bytes, sha256 64172a7da1e7d8e103b9a60bb10539c0d67297d2ce2651740e81e49382d51791:

```
## Amendment 1 — style version 2: a line's width and a point's radius (2026-12-22)

**Status:** Accepted by the advisor's rulings ADV-2026-12-22-22 and ADV-2026-12-22-41, under the delegation of 2026-11-13.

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
   2 CSS pixels wide. This is a meaning of version 1, and a change of it needs a new version. It
   does not fix the width an app gives a new line layer: a line of any other width is written with
   version 2.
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

ADR-022, Amendment 3, 2726 bytes, sha256 0c4ea7ad094e7128f1af5cd6a77d52b0e2ffe0f1ad5b232cc6373e676661a187:

```
## Amendment 3 — style version 2 in the shell and the project (2026-12-22)

**Status:** Accepted by the advisor's rulings ADV-2026-12-22-22 and ADV-2026-12-22-41, under the delegation of 2026-11-13.

**Context.** Decision 1 makes section 5a's document the project's style model and says any future
version 2 must consider both consumers, the bundle and the working canvas. ADR-017 Amendment 1
defines version 2 for lines and points. A bundle carries neither geometry today.

**Decision.**

1. The project's style model is ADR-017's style document in the versions the build implements, now
   1 and 2. In the project file, a line layer whose width is not 2 CSS pixels is written with
   version 2. Every other layer is written there with version 1: a polygon layer, a line layer at
   2 pixels, and a point layer until a point radius can be set in the app. Which version a later
   bundle carries for a line is not decided here.
2. The two implementations stay two. Version 2 in TypeScript lives in the same package,
   `renderer/style-ts`, as a module of its own that reads the size and hands the shared members to
   the version-1 reader, so inside those four members it is as strict as that reader is and no
   stricter. The Rust reader holds the whole rule. The bundle viewer does not import it.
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
2 is refused at a publish by name, whatever the data; a line or a point file is refused there
already, by its geometry. An older build refuses a
project that holds version 2 and leaves its file unchanged; it opens a project whose line width is
the default as before. Consequence (a) stands: nothing is undone, and no UI implies undo.

**What this does not decide.** Style version 2 in a bundle; a control for the point radius; several
layers; a style by category for a size; the lineage file.
```

ADR-036, Amendment 5, 2548 bytes, sha256 5a77658a2f6c605070c1a2743ca4b92f7f9317837124203803acb54fc7837394:

```
## Amendment 5 — the line width: a third action, and style version 2 in the project file (2026-12-22)

**Status:** Accepted by the advisor's rulings ADV-2026-12-22-22 and ADV-2026-12-22-41, under the delegation of 2026-11-13.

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
   none of its step lines, is changed. Whether the new header can be written in the old one's place
   is checked before the record is changed at all. If it cannot, or if the write fails, the record
   is not continued.
4. Amendment 1 item 1's `style` member holds an ADR-017 style document of version 1 or 2, as
   ADR-022 Amendment 3 item 1 says. The project file stays at `version` 1. This is an exception to
   section 3's general rule, for this member only: the style document carries its own version, and
   a reader refuses the project file when it does not implement that version.
5. When a saved-here mark is decided, a line width the steps reach is compared with the width the
   document means: its `line_width`, or 2 where it has none.

**Consequences.** A build that registers two actions keeps a file with `actions` 3 byte for byte and
does not offer to recover it, whatever its steps are. A build that does not implement style version
2 refuses the whole project file and does not write over it. No published operation gains a member.

**What this does not decide.** An action for a point's radius; undo; a lineage writer; an export's
copy of its steps.
```

   - Each is appended in the piece's own pull request and lands with its merge. Both build gates check each clause against the code. A clause found untrue comes back to me before the merge.

5. The strings of the Style tab and of the reopen notice, mine. Names in braces are filled by the code.

S1, the label, 10 bytes, sha256 9df01aeb5263e945a4052a77c18021dac373db404dc42530744d46c42767c53a:

```
Line width
```

S1, the value shown beside the control, 10 bytes, sha256 e78d00790b002498d5e77d11521274d626d01a434c54ebfc27db3b58f1804acf:

```
{width} px
```

S2, 63 bytes, sha256 42e9b61179aee334510aede79459eb8171c9784491b29a98069650ef368b377a:

```
The line width applies to the whole layer, not to one category.
```

S3, 94 bytes, sha256 bd40e253fff49bce137337d39bd7be89f0490037ee88b47342006ff359b2bf55:

```
Line width sets the line itself. Outline width sets how much outline shows on each side of it.
```

S9, 180 bytes, sha256 e0515da63af27741233bdcea747257aef7733042224b692321f6cb1bf0c9358a:

```
The saved line width was not applied because this layer is not a line layer. The rest of the saved style was applied. If you save now, the style shown will replace the saved style.
```

6. The other strings. The architect proposes the words of each in the joined list's paper, from the code and the items before them, with a table clause by clause; the narrow read fills that table, true or not, with the reviewer's own words where not. I rule them as fences from those two papers. Until then the code holds a marked placeholder; the form's commit and the worker do not wait for the fences, the merge request does. What each says:
   - S4, S5, S6, S10: the facts both gates' tables give.
   - S7: all eight texts the architect lists. Each keeps what it says today and names no version wrongly.
   - S8: the engine's fact only: the version found, and that a bundle carries version 1. That the document the Style tab shows for a line of another width cannot be given to the publish command is said in S13, not here.
   - S11: the frame of the refusal is not reworded. The detail says that a line width is recorded only for a line layer and names the layer's geometry.
   - S12: that the record's header could not be updated, that the record was not recovered and is offered again, and which call failed. It does not say that nothing changed.
   - S13: item 37, whole: a width from 1 to 64 pixels, 2 by default, the same at every zoom; not carried by a bundle, with the sentence of S8's point; it keeps what it says of casings.
   - S14: item 35: the radius is still fixed and has no control; the format has a place for it that the app does not write.
   - S15: a new item: which projects an older build no longer opens, and that it leaves the file unchanged; that saving again at the default width makes the project open there again; that an older build offers only Discard for any crash record this build leaves, whatever the record holds, and that Discard there removes the record. It does not say that nothing is lost.
   - Item 65: its last two sentences, which are mine, name the line width among what is kept when another file is opened.
   - S16 and S17: the walkthrough's new rows, one of them on a selected and inspected wide line, and the dated note on T1 and T4.

7. Two limits are named in the form, each on a node: a width carried onto another line file is not recorded as a step, so a crash before the next commit loses it, as the four other values do today; and a highlight on a very wide line hides the line's colour. The rare case of the architect's point 8 gets a source comment and no code.

8. S13 and S14 change texts the human read at the sitting and judged honest. They are not the human's words, so they are mine to rule; the day's entry shows the human the new texts once they are fenced.

9. The order stands as ADV-2026-12-22-39 item 5 has it.

Work this ruling orders: the architect's joined list for the line width, with the proposed words of item 6; the reviewer's narrow read; the form's one commit.
