SIGNED — the release texts of v0.2.0, second draft, seven sentences: clauses true 30 of 30, untrue 0, not borne 0; sentences that say more than their item 0; the boxes fault in an item no

Reviewed: `release/v0.2 @ 87a21f463e61c46b0f6d321403766a881bedea76`, with the documents in folder b as they will stand. The draft's size and sha256 are as you gave them. Everything here is by reading.

- `git diff` from 6e7ac25e to 87a21f46 is empty for engine, kernel, protocol and Cargo.lock. So what my first report read in the engine still holds.
- The pointers to items 119 to 124 hold once the words piece merges with those numbers.
- One thing outside the seven needs the advisor before the tag: the branch's README line (answer 3).

## 1. The seven sentences

| No. | Clauses | Verdict | Against its item |
|---|---|---|---|
| C3a | 1 | true | says less than item 2 |
| C3b | 2 | true | says the same as item 2 |
| E119 | 6 | true | says less than item 119 |
| E120 | 6 | true | as wide as the title of item 120, wider than its second sentence; see below |
| E121 | 6 | true | says less than item 121 |
| E122 | 4 | true | says less than item 122 with item 102 |
| N22 | 5 | true | says the same as item 124 |

**C3a and C3b**
- A file of version 1.0.0 or 1.1.0 that declares EPSG:4326 opens. Item 2's paragraph on v0.2.0 says so.
- "One" can only mean a file of those versions, as the sentence before it has it. That is the limit item 2 sets.
- The exception belongs only to a file with no `crs` key. In `sanity_check` (engine/src/dataset.rs), `convicts` is true only where the format's default gave the CRS. Item 22 says the same. The old joined sentence could be read otherwise; these two cannot.
- "v0.1.0 refused both." is unchanged and still fits the two sentences before it.

**E119**
- **Two texts:** `geo_from_kv` takes the first. Case N1-b opened on the column `geom_far` in EPSG:3857.
- **The same entry twice:** `GeoMeta::parse` keeps the later one. Cases N2-a and N2-b show it.
- **"take another coordinate reference system than the one meant":** borne by a run. In N2-a the column stayed `geometry` and the system became EPSG:3857.
- **"or leave features out":** borne by a run. In N2-a the boxes taken were those of `bbox_far`. Ten rows came without an area, and none came for the area where the written shapes lie.
- **"with no message":** each of those reads ended clean.
- What the map shows is by reading. Item 119 says that the app was not run; the notes leave it out.

**E120**
- **Values:** in case N3-b the name `name_1` gave the second `name` column's values, while the file's own `name_1` holds others. Case N6-a shows the same for names that differ in case.
- **"uses those values":**
  - **An `id`:** borne by a run. In N6-b a declared `Key_1` took the values of `Key`.
  - **A filter:** by reading. `namespace_admit` matches the changed names.
  - **A colour:** by reading. `admit_projection_column` matches the same names.
- **Wider or not:** the sentence leaves out that the file must also hold a column of its own under the changed name. "Can" carries that, and the item's title leaves it out as well. So I do not count it as saying more than its item.
- **Optional, closer words:** "Where two columns of a file have the same name, or names that differ only in the case of the letters A to Z, the app shows the later one under a changed name; if the file holds a column of its own under that name, the values shown there can be another column's, with no message, and a filter, a colour or an `id` that you set by that name uses those values (item 120)."

**E121**
- **"a column that the app reads as dates, times of day or timestamps":** right. `admit_attribute_type` judges the type the engine reads, not the file's mark. It has no arm for the three, and `filterable_column_type` asks the same function.
- **"a duration, a date or a time that the file stores as a plain whole number":** each of the three is borne by a run of main's engine.
  - **A duration:** in four units, each delivered as Int64 and equal to what was written.
  - **A date:** the 64-bit date came as Int64.
  - **A time:** the time of day in seconds came as Int32, and the timestamp in seconds as Int64.
- **"with nothing to say what it counts":** the dates report says the number is handed on with no unit and no mark (paraphrase). The shell half is by reading.
- For this release all of it is by reading. The type rules differ from main's at those runs only in two text types.

**E122**
- **"stops each request of the map that reads it":** item 122 says it. Run Z showed the stop for a MultiPolygon with an empty part, a MultiLineString with an empty part and one with no part. engine/src/wkb.rs is the same file as in that run.
- **"other features can be missing from the map too":** holds by item 102. The rows after the refused row are not read, and the rows read since the last part was sent are not sent. Item 122 sends the reader to item 102 for this. In run Z no row came before the stop.
- "Too" is right, since the shape itself is not drawn either.
- A MultiPoint is refused when the file is opened if the file declares it, and stops the stream if it does not (item 31). So "a shape made of several parts" is not too wide.

**N22**
- **"driven by a script":** true of both runs, at 514f9e11 and at 18036c1ea. Item 124 says it in a sentence of its own.
- **"a later try did not show it again":** true. On 2026-12-26 the window stayed through all 13 starts at 18036c1ea.
- I found no later loss. The PLAN node on main at 94787a71 names only the two cases, and the sixth repair's app run says its window was there throughout.
- "And" in place of a semicolon ties nothing. The sentence gives no count and no cause, and claims no repair.

## 2. The four new bold titles

None says more than its sentence.
- **"A file that describes its geometry twice."** Covers both ways named in the sentence.
- **"Columns with the same name."** Says less. The sentence adds names that differ only in case.
- **"Dates, times and durations."** All three stand in the sentence. It says less on timestamps.
- **"Shapes with an empty part."** Says less. The sentence adds the line shape with no part at all.

## 3. The boxes fault and the README's line

**No item holds it, under these words or others.** The word decimal stands only in items 104 and 105 in 01-KNOWN-LIMITATIONS.md. The nearest items are these:
- **Item 104** has the same cause, but speaks of display and of a filter on such a column. It names no box, no area and no refusal.
- **Item 77** speaks of a stored box that is missing, damaged or does not enclose its feature. Here the stored box is right and the app reads it wrong.
- **Items 2 and 22** tell of the refusal for coordinates outside the range, but not that a file with right boxes can meet it.
- **Items 9 and 101** speak of a file with no usable `covering.bbox`. Here the app takes the covering as usable.

So the approved clause "it is not named in KNOWN-LIMITATIONS" is true. The README's clause "and so are the faults that v0.2.0 is known to hold and does not fix" is untrue in this one case. That clause stands in the advisor's ruling ADV-2026-12-17-34. I found no ruling on the contradiction: ADV-2026-12-26-48 item 1 leaves the boxes in the notes and does not speak of the README.

**The shortest true sentence for an item, from the approved entry's words:**

"On files whose bounding-box columns are decimals of precision 39, a query for an area that held two features by their written boxes found none where the file declared its CRS, EPSG:2056, and the file was refused, as if its coordinates could not be longitude and latitude, where it declared no CRS and its boxes were written within ±180 and ±90; this was seen in a run of the engine built from `main` on 2026-12-18, and was not run on this release, whose engine code for it is the same as that run's by a reading."

| Clause | What shows it |
|---|---|
| boxes of precision 39 | the report of the second start of 2026-12-18, run P0-5, for boxes in a struct and as top-level columns |
| declared EPSG:2056, two features held, none found | the same run: ids 2 and 3 by the written boxes, 0 rows, a normal end; the control with no area gave all five |
| no CRS, boxes within the range, refused | the same run: boxes from 6 to 12 and 45 to 51, both files refused as contradicting the format's default |
| engine built from `main`, 2026-12-18 | the report's head, main at 665a7b5d |
| same engine code by a reading | my comparison by `git diff` and by function in my first report; no engine change since |
| not run on this release | the approved entry; I found no such run |

**What the choice brings with it:**
- **If the item goes in:** the approved clause "and it is not named in KNOWN-LIMITATIONS" becomes untrue. That entry is the human's, so its change needs the human's word. The tag line and "Read first" would then rest only on the notes telling more about faults that the file also names.
- **If it is left out:** the README's line needs a small change to be true. For example: "and so are the faults that v0.2.0 is known to hold and does not fix, save one on bounding-box columns stored as wide decimals, which the release notes name;". This touches no sentence of the notes.
- **If neither is done:** two public texts disagree at the tag, and the README's is the untrue one.

## Departures

- One reading command, on the signing of items 119 to 126, printed more than about 200 lines.
- Some reading commands ran without `timeout 300`. My two scripts, in D:/wt-data/reltexts-1226/r2, ran with it.
- Beyond the named inputs, I read or searched records on main at 94787a71:
  - the PLAN node on the window, and ADV-2026-12-17-34 by search;
  - the reports on the wide decimals, the dates, the lost window and the sixth repair's app run;
  - the run lines of the wrong-values probe, and the approved notes.
- I did not read the seventh repair, or the runs' logs and pictures. For the column-types report and the 2026-12-18 engine comparison I rely on my first reading.
- Nothing was built, run, installed or changed in any checkout.

REPORT PATH: state/consults/gates/2026-12-26-the-release-texts-of-v0-2-0-the-second-draft-seven-sentences-signed-reviewer.md

No call was refused.

---

The custodian's note, not the reviewer's words: filed as handed back. A signing of clauses, not a verdict on a piece. The README's sentence it names is the advisor's; the choice was put to the advisor.


