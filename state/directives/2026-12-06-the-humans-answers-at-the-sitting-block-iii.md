# The human's answers at the sitting, block (iii)

*Filed by the custodian through a script from the message as it reached this session, typed in this session. It is not byte-copied from a user record or a queue record: that would mean opening the session's transcript, which ADV-2026-11-26-02 item 2 and the human's message at this session's start forbid, so it carries no receive time from one. It was received before 2026-12-06T00:04:00Z (date -u, taken after it was read). It was read for a personal matter before filing (ADV-2026-11-26-07), and none was found. Its text is the copy the custodian saved by the Write tool when it was read (9654 bytes, sha256 7972a9a4666ff5137608b2ee2679da78228d09c469ec05d2730eb00fc658c7af).*

---

A3: yes
a7: the layer is back into frame, "Showing 19106 features — the farthest areas of this view are not drawn, to stay within the render budget. Zoom in to see more detail. Filling is paused until the next pan or zoom."
L1: Showing all 10160 features in view, the wait was quick, and i saw when it finished loading by the status sentence
L2: Filling stopped — showing 10160 features already loaded; the rest of this view was not loaded. I'm not so sure about the 10160, it's the same number you see at the loading's first view.
L5: [P6 placeholder] source watch: watching, the map did not fill at all, it stopped with most of it empty. Showing 19106 features — the farthest areas of this view are not drawn, to stay within the render budget. Zoom in to see more detail. Filling is paused until the next pan or zoom. (ii)
G3: my felt verdict: the destination was clear. I had just chosen the folder, so typing its name again felt unnecessary. “Class 3 — irreversible” made me think I was publishing online or doing something I couldn’t undo. What I was actually doing was creating a local folder I can delete.

I want the normal flow to be: show me **what will be exported**, let me **choose where it goes**, and let the picker’s **Export here** button finish the job. Ask for the folder name once. If the destination already exists, don’t silently overwrite it; ask me to choose another name.

Put the useful information up front: **current map view or whole dataset; whether my filter is included; which columns are included.** In this example, “Exports features in the current map view. Includes only ID and geometry” tells me more than either hash. Keep hashes and grant details available under Details or in the audit record. Show an ordinary Windows path, without the `\\?\` prefix.

Please treat this as a requested **workflow change**, not another wording pass. If an existing decision requires typed confirmation for a new local export, bring that decision back for review. Keep stronger confirmation for actions with a genuinely different consequence, such as overwriting data or sharing it externally.
G8: Current view, warning in panel and in dialog, whole dataset no warning, every row.

Y0: 8

Y2: apply: xmin 2599779.6096260287, ymin 1199346.3530761313, xmax 2602019.99390408, ymax 1201734.30757609. zoom to layer: xmin 2599779.6096260287, ymin 1199705.8142497868, xmax 2602019.99390408, ymax 1202093.768749745. No, I saw the map move, but I couldn’t tell from the coordinates

Y3: clear: xmin 2599780.0746867373, ymin 1198925.9364673186, xmax 2602019.8486103383, ymax 1201313.2404098392. shrink: xmin 2598333.799937452, ymin 1196025.1225416097, xmax 2606094.2111897524, ymax 1204296.6986069358

Y4: The map hasn’t drawn this file’s data yet. Pan or zoom the map, or choose Whole dataset. Not seen during my run; wording reviewed here.

AC0: 30
AC1: AC1: I found the six fields in the Feature tab, in the expected order, and the long integer was displayed in full. But no, I didn’t find the result understandable. “Area” had no unit, `f32` and `i64` meant nothing to me as field names, and the long `text` value dominated the panel. I could read the values without knowing what they described.

I’d like a separate “Location you clicked” readout with clearly labelled coordinates. For attributes, show units or descriptions when the file supplies them, say when a unit is unknown, and collapse very long text behind “Show full value” with a Copy button.

AC2: The missing zone was marked, and bbox and d32 were listed. I could see that something was missing, but “NULL” and “Not projected” didn’t make the difference clear or explain why those two fields were left out.

AC9: “I didn’t expect the whole attribute table on hover, but I did expect something that tells me what I’m pointing at. An internal ID and a coordinate pair don’t usually do that for me. I’d like to choose one or two hover fields per layer and show pointer coordinates separately when I need them.”

Entry 79 (1): Yes. I accept the Feature tab as the place to inspect a feature’s attributes in v0.2. My AC1 and AC2 feedback on readability still stands. I’d like configurable hover fields as a separate improvement.

Entry 79 (2): Yes. If the engine cannot reliably identify the requested column by name, refuse that column explicitly rather than risk returning values from a different one.

AC3: Feels normal to see the legend there, lasck refinement but yes it kinda does feel like it.

AC4: Not really. I didn’t know which colour to expect when I clicked “One colour.” What I wanted to do was remove “Colour by zone.” I would have looked for that rule in the Style panel and clicked Remove, or switched it off temporarily. I’d expect the fill I had before to show through again.

For the broader design, I want styling to feel like Photoshop’s Layers panel: one data layer, with a stack of visual rules attached to it. The base fill stays visible in the panel as a swatch. Each “Colour by…” rule has a name and an eye toggle. I can hide it to compare, show it again, or remove it without touching the data or losing the styles underneath.

For example, I’d like to keep “Colour by zone” and add “Shade by flood risk” above it, then adjust opacity or try Multiply. Turning flood risk off should give me my zoning map back in one click. That’s the interaction I’m asking for; I’m not asking for blend modes to be built as part of AC4.

AC5: I've tried whole dataset and current view, in both cases nothing shows beside this "not found"

AC6: The scope is perfectly clear
AC7: Yes it's clear
AC8: Yes to both the table status and the console, but what did that cancel stop? Both the table and the rendering. That's not clear, also i didn't know whther i had to use the cancel from the filter or what. 

AC10: 7 stands. My wording for the others follows. For messages with optional parts, show only the parts that apply.

1. `No attribute fields are shown for this dataset.`

2. `This feature’s attributes aren’t available in this view. The app reached its memory limit for attributes.`

3. `Fields not shown in this view: {columns}.` For the count, when present: `Additional fields left out: {n}. The map can show up to 32 attribute fields at a time.`

4. `No value recorded`

5. `Since this dataset was opened, the app reached its memory limit for attributes and could not keep attribute values for some features.`

6. `Inspected the clicked feature using attribute values already loaded with the map. This affects only the current view. No request was sent to the kernel, and there is no equivalent API command.`

7. `Attributes` — stands.

8. `Cannot read this batch safely. Its attribute list is {…}, its fields are {…}, and this view requested {…}. The lists do not match; the app will not guess which field is which from its position.`

9. `Cannot read attribute field {name}: the map does not support its type ({type}).`

10. `Cannot read this attribute value: the map does not support type {type}.`

11. `The app could no longer monitor the source file. The map was cleared, and its features can no longer be identified. Reopen the dataset to continue.`

12. `the app could no longer monitor the source file`

13. `refused: the attribute list includes “zone” twice. Include it only once.`

14. `refused: “geometry” is already included as the feature geometry (GeoArrow). Leave it out of the attribute list.`

15. `refused: “id” is already included as the feature ID. Leave it out of the attribute list.`

16. `refused: the field name “nu␀l” contains a hidden null character (U+0000). DuckDB recognizes the full name but reports it as “nu” in its Arrow output. The app cannot reliably select the intended field.`

17. `refused: this dataset has no field named “nope”. Available fields: id, geometry, area, zone.`

18. `refused: columns cannot be an empty list ([]). To request no attribute fields, use columns: null.`

19. `refused: 33 attribute fields were requested. The maximum is 32.`

20. `refused: “d32” has type Date32, which is not supported for live attribute display. Supported types: UTF-8 text, Boolean, 8/16/32/64-bit integers, Float32, Float64, or a dictionary over one of those types.`

 AC11: file A-02_germany_nrw_epsg25832_openable.parquet, 6 columns. I never opened it before, so I cannot compare with an earlier build. The first view did not feel slow; it renders well.


AC12: file attributes-over-limit.parquet (300,000 squares, made by my lab). The status bar never said that attributes were not held; it read "Showing all 20650 features in view". After Colour by zone and Apply the status was the same and the map was not cleared. After one pan it drew what was missing, with no jump, and it felt natural; the status read "Showing all 31300 features in view" with the view full. After more pans, still full, it read "Showing all 53800 features in view".
Zoomed out to the whole layer: <what the status bar said, and what happened after One colour and Colour by again>.
Wording: the number grows as I pan while the view holds about the same number of features, so it is not the number in view. I want the line to say what is loaded and what is in view, for example "<N> features loaded, <n> of them in view". If we really need what's in view. let's just not say that (what's loaded) equals (what's in view) cause that's not true.
 
 W1: The map couldn’t load data from this file. Reopen the file to try again.

W2: The map couldn’t load data for this view. Pan or zoom to try again.
