Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-22-49, written 2026-12-22 at 23:01Z. The line width control: the three amendments' texts again, S9 again, and the other strings as fences. It replaces the three fences of ADV-2026-12-22-41 item 4 and the fence S9 of its item 5; the rest of that ruling stands.

Read by me, on main at 46ec6f02: of the architect's joined list, its table of the ruled strings, the part "Proposed strings" whole with each clause table, the table of contradictions, and its six points for me; of the reviewer's narrow read, its first lines, its topic 2 on the strings and topic 3 on the amendments whole, its posture lines, its answers to the architect's four points and its four points for me; in KNOWN-LIMITATIONS on main, by search, the sentences of items 35, 37 and 65 that the proposals keep; in the code on main, by search, how the Style tab prints the style text and the comment that names whose words the reopen notices are. Not read: the forty-five pairs and the reviewer's eight; the rest of both papers; the committed form.

1. The narrow read ends PASS WITH NOTES: forty-five pairs accepted, eight corrections of its own, none blocking. The form stands committed with them.

2. The three amendments, again. The narrow read finds three clauses of my fences untrue, and I take its finding on each:
   - ADR-017 Amendment 1, the Context: the human's answer T4 does not ask that the width be saved. The reviewer's sentence replaces mine.
   - ADR-036 Amendment 5, the Context: the same, for saved and recorded. The sentence is mine after the reviewer's: it gives the saving to my ruling and the recording to the amendment itself.
   - ADR-022 Amendment 3, a Consequence: a publish does not refuse a version 2 style by name whatever the data. The reviewer's sentence replaces it.
   Nothing else in the three texts changes. Each fence is the text between its two lines of three backticks, with no line break at its end.

ADR-017, Amendment 1, 3030 bytes, sha256 62db699ecdb20f402e1eacbb2e2afbe5b57aa4dbe43802ae7f979c987328ccc3:

```
## Amendment 1 — style version 2: a line's width and a point's radius (2026-12-22)

**Status:** Accepted by the advisor's rulings ADV-2026-12-22-22 and ADV-2026-12-22-41, under the delegation of 2026-11-13.

**Context.** Section 5a's version 1 styles polygons only and has no place for a line's width or a
point's radius. The human asked for a line width that is set per layer, seen on the map at once, and independent of the outline width (T4). ADV-2026-12-22-06, item 5, has it saved with the project. Section 3 says evolution proceeds by incrementing the version.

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

ADR-022, Amendment 3, 2754 bytes, sha256 d8255996a817a6c5bf3245272ad7f831ff4a8f83666ad233d8f31286535a9797:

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

**Consequences.** The publish guarantee of the Consequences holds for version 1. A style of version 2 is never published: with a polygon file it is refused by name; a line or a point file is refused there before its style is read, by its geometry. An older build refuses a
project that holds version 2 and leaves its file unchanged; it opens a project whose line width is
the default as before. Consequence (a) stands: nothing is undone, and no UI implies undo.

**What this does not decide.** Style version 2 in a bundle; a control for the point radius; several
layers; a style by category for a size; the lineage file.
```

ADR-036, Amendment 5, 2682 bytes, sha256 f89a939f92080261dd91b9e26e28d1d31ec087d8674d96f5f396777a37b90569:

```
## Amendment 5 — the line width: a third action, and style version 2 in the project file (2026-12-22)

**Status:** Accepted by the advisor's rulings ADV-2026-12-22-22 and ADV-2026-12-22-41, under the delegation of 2026-11-13.

**Context.** The human asked for a line width control (T4). ADV-2026-12-22-06, item 5, has the width saved with the project, and this amendment has a committed change of it recorded as the other style values are. `style.set` has a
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

3. S9, again, so that it is exact when a saved colour rule is left out at the same reopen:

S9, 139 bytes, sha256 7afb16b995bf2c1e044de7631298d069d36fc685b7042d85c715353cc2e38b71:

```
The saved line width was not applied because this layer is not a line layer. If you save now, the style shown will replace the saved style.
```

4. The other strings. They are the architect's proposals, which the narrow read found true clause by clause, with the reviewer's words where it gave any: text 2 of S7, S12, one sentence of S15, and the spelling the panel shows in S16 and S17. Names in braces are filled by the code; in S16 and S17, the Part's letter and the date are written in by the worker.

S4, 131 bytes, sha256 dc321f28b1f8f5cc98f49c82aeb4f533afb9aea9a66797210ff4e944f59d3cbe:

```
style: `style_version` is {found}; this build implements versions 1 and 2, and refuses any other rather than reading it best-effort
```

S5, 103 bytes, sha256 dda37d5e91794488842afcc3d9527845ea19dd6d7e9456542354c2a8e115d1cf:

```
style: the value at {at} must be "line" or "point" in style version 2; polygons are styled by version 1
```

S6, 85 bytes, sha256 d2f95fa41db714aa27fd83f77ed05dc1c6f5a5b36d209bf498b81735950dacad:

```
style: the value at {at} must be one plain number from 1 to 64; a size takes no match
```

S7, text 1, 146 bytes, sha256 3ca359547e956f4e80c4ba61dcb2e0deb34006ab1610e5b19fedd41bfabb6a03:

```
style: `{key}` at {at} names {c}, which a style deliberately does not have. Refused rather than ignored, so a style is never silently half-applied
```

S7, text 2, 53 bytes, sha256 3a10110f4707d69fef80ce0fd5f21dc10f049c06e267a6cb83955da387e3cab5:

```
style: `{key}` is not a key this build admits at {at}
```

S7, text 3, 201 bytes, sha256 3bad33e65ef528ceed3fb4f0e40b72dc5a6eef6ddbbccc2ce6483d05e60f3b82:

```
style: match column `{column}` is {found}; a style matches on text columns only. Matching on a float would decide equality on a value that rarely compares equal, and would be wrong in a way nobody sees
```

S7, text 4, 57 bytes, sha256 dfabfbc8b28669888b4873b41fd06c896c2dfdf6b41fe13a7703920f4f25a99b:

```
the string "polygon" — style version 1 is polygons only
```

S7, text 5, 49 bytes, sha256 1386b8a8ecace90ecfbf0effdaa3c214f6f58d889e9485336a9cec0121f0ad63:

```
a string — a style matches on text columns only
```

S7, text 6, 150 bytes, sha256 9b23914d767a99f6872ce1e45a372e438ce5ed9e96504ac9b56f71f5e985a8f1:

```
style: `{key}` is required at {at} and is absent. A style has no defaults for missing keys — a fallback nobody declared is a decision nobody can see
```

S7, text 7, 74 bytes, sha256 606bdaa970e94474aab2088980805b7ee3f4efb7919800e1098ce8dcfd5a4064:

```
style: `{found}` at {at} is not a colour; a style spells colours `#rrggbb`
```

S7, text 8, 116 bytes, sha256 59f3039e22a9d0f6f3b08c3568825eb88bbe391850581c7ae5001327636a2910:

```
style: a style admits literals plus **one** categorical match; there is one at {first_at} and another at {second_at}
```

S8, 72 bytes, sha256 e5f3f3c01ae7c31aa0727e62b56e95ca62db99a2c4d5d1b1869238ca553cd969:

```
style: `style_version` is {found}; a bundle carries style version 1 only
```

S10, the detail in the unchanged frame, 59 bytes, sha256 c99d530a5d77cb7e057255b555229390220e7bcc6673defb9eeb2adbddabe257:

```
a line width of {value} is outside the range 1 to 64 pixels
```

S11, the detail in the unchanged frame, 87 bytes, sha256 de1d077ac4072f497b3819e50740fb9021d8934b4ffbcf7885c965765f3ab6a9:

```
a line width is recorded only for a line layer, and this layer's geometry is {geometry}
```

S12, 131 bytes, sha256 4eb980abbe003a5ebdb046b198398c6c6f9601d53fb053bf42dea41c66195e4f:

```
These unsaved changes were not recovered, because the header of their record could not be updated. They are offered again. {detail}
```

S13, KNOWN-LIMITATIONS item 37, whole, 1072 bytes, sha256 fcd1283d8e94b54b8e66a85a3531697e61c5f35ef5520371356acb55d779a22c:

```
37. **A line layer has one width, in pixels, and a published bundle does not carry it.**
    A line is drawn 2 CSS pixels wide unless another width, from 1 to 64, is set with Line width in the Style tab. The width is the same at every zoom and for the whole layer. Lines have rounded joins and caps and take the style's fill colour and opacity. The width is saved with a project. No bundle carries it, because a line layer cannot be published. The Style tab shows the style as text; for a line at a width other than 2 pixels, that text is refused if you give it to `publish-bundle`. A style outline width above 0 draws a casing beneath the line, in the style's outline colour, as wide as the line plus twice the outline width. With a fill opacity below 1 the casing shows through the line, and where lines cross they are drawn darker. Each batch's casing is drawn beneath that batch's lines, so where lines from two batches cross, a later batch's casing can draw over an earlier batch's line. The style text says polygon for a line at 2 pixels and line at any other width.
```

S14, KNOWN-LIMITATIONS item 35, whole, 549 bytes, sha256 9c4da14652437d70de4a2ba68ff4a20a2fac61f8302388ab414811a4e35e84ed:

```
35. **Points are drawn as fixed-radius symbols, styled with the polygon style's fill and outline.**
    A point is drawn as a circle with a radius of 4 CSS pixels at every zoom. The radius is a fixed constant of the shell: the style panel cannot change it. The style format has a place for a point's radius, but the app does not write it. The style's fill colour and opacity fill the circle, and a style outline width above 0 gives it an outline in the style's outline colour and width. The style the app writes for a point layer still says polygon.
```

S15, a new item in KNOWN-LIMITATIONS, at the next free number when the branch last takes main in, 715 bytes, sha256 10c9054882ba211d24458e878f0a0f8f2dd7d5451251ae5a6012ce51d9a04879:

```
**An older version of the app does not open a project whose line layer has a width other than 2 pixels, and it cannot recover changes this version leaves after a crash.**
    Here an older version is one that can open projects, from before Line width was added to the Style tab. It refuses to open such a project, does not save over it, and leaves its file unchanged. Projects of polygons, of points, and of lines at 2 pixels still open there. To open such a project there, open it in this version, set Line width to 2 and save it again. After a crash of this version, an older version that offers unsaved changes back offers only Discard for them, whatever the changes are. Discard removes them from this computer.
```

KNOWN-LIMITATIONS item 65, its last two sentences, 316 bytes, sha256 cdeb70aab71777f680bc606ef3b840994b70d29677cc4cc1c8b8004c98332b36:

```
A feature in a batch the map keeps without the chosen column (item 51) draws as Other, whatever its value, until that batch is replaced. Opening a file ends Colour by: the map is drawn in the one fill colour again, and that colour, the fill opacity, the outline colour, the outline width and the line width are kept.
```

S16, the rows of the walkthrough's new Part, 1504 bytes, sha256 80b6800ed8c9b2b4499d22bc1356f9bbc9421338db60e984e82efd975c3a22d0:

```
| # | Step | Expected outcome |
|---|---|---|
| {P}1 | Open L-1 and note the view. Open the Style tab and its Style disclosure. | Line width is shown, at 2 px. The map has not moved. |
| {P}2 | Drag Line width to 10 and let go. | The lines widen while you drag and stay at 10 px. The text at the bottom of the panel now says `"geometry": "line"`. |
| {P}3 | Set Line width to 20. Select a line, then inspect the same line. | The highlight is a band slightly wider than the line, and it covers the line's own colour. Record whether you can still tell the selected line from the others. |
| {P}4 | Clear the selection. Set Outline width to 3, then change Line width to 5 and back to 20. | An outline shows on both sides of each line. Outline width stays 3 while the line changes. |
| {P}5 | With Outline width at 3, set Line width to 1, 2, 5, 20 and 64 in turn. | Each line is drawn at that width with its outline. Record how the joins and the ends look at 1 and at 64, and whether the range suits you. |
| {P}6 | Set Line width to 10, save the project, close the app, start it and open the project. | Line width is 10 px, and the lines are drawn so. |
| {P}7 | Open L-1 again as a file, set Line width to 6, end the app as a crash as Part AI does, start it again and choose Recover. | L-1 opens with Line width at 6 px. |
| {P}8 | Choose Reset to default. | Line width is 2 px again, with the other values at their defaults. |
| {P}9 | Open a polygon file, then a point file. | Neither shows Line width. |
```

S17, the dated note under Part T's result log, 524 bytes, sha256 4990f0c725df04cdbaf00965581da4a8523c5c7029b7f841863b24db150d4db3:

```
**Dated note, {date} (the Line width control; appended under this result log, not edited into T1 or T4).** What T1 and T4 observe is true while Line width is 2 px, its default. At another width the lines are drawn at that width, and the outline of T4 is the line's width plus twice the outline width. T4 gives as its reason that the style document has no line geometry yet. That no longer holds: the text at the bottom of the panel says `"geometry": "polygon"` for a line at 2 px and `"geometry": "line"` at any other width.
```

   - Both build gates check every fence of items 2 to 4 against the code, clause by clause. A clause found untrue comes back to me before the merge.

5. The notice O-18 is the human's wording. Where a saved colour rule and a saved line width are both left out at one reopen, its sentence that the rest of the saved style was applied is not exact. That goes to the human in one short draft before the merge, and the merge waits for their word; no code and no gate waits. The build gates give me the case from the code: which notices show, in which order, each whole.

6. One more case in the test of the panel holds when S2 shows and where S3 stands.

7. The form takes one amendment before any code: the sizes and hashes of the fences of items 2 to 4, the case of item 6, and the waiting line of item 5.

8. Items 35 and 37 are texts the human read at the sitting and judged honest; they are not the human's words. The day's entry shows the human the new texts.

Work this ruling orders: the form's amendment of item 7. The branch is cut as ADV-2026-12-22-39 item 5 has it.
