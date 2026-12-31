A SAVED PROJECT OVER A RENUMBERED FILE, at 088745ee7: runs done 6 of 6; a saved filter showed another feature yes; saved colours sat on other features yes; a line named the filter, the colours or an id as doubtful no; the general sentence stood at the first reopen 12 of 12; it stood after a save yes; it stood at the reopen after a save no; a missing id was named no; windows lost 0.

REPORT PATH: state/consults/gates/2026-12-31-a-saved-project-over-a-renumbered-file-the-runs-tester-report.md

Observed model: claude-sonnet-5-6. No override seen. No context handoff. Debug app, DEV server, one machine.

**The general sentence** (S): "The project opened with the current data. The data differs from what the project recorded when it was saved. File differences: <x>."
12 of 12 is M1a, M1b, M2, M3, M4a, M4b, twice each. M5 shows another sentence, after Recover.

**Places.** 20 squares of 80 m, rows A (north) to D, columns 1 (west) to 5, EPSG:2056. E1: id 1..20 in row order, code K01..K20. E2 (id/code):
A1 8/K04, A2 9/K05, A3 10/K06, A4 11/K07, A5 12/K08
B1 13/K09, B2 14/K10, B3 15/K11, B4 16/K12, B5 17/K13
C1 18/K14, C2 19/K15, C3 20/K16, C4 1/K17, C5 2/K18
D1 3/K19, D2 4/K20, D3 5/K01, D4 6/K02, D5 7/K03
E1 for comparison: A1 1..5, B1 6..10, C1 11..15, D1 16..20. E3 is E1 without C4 (id 14). E4 is E1 without column `id`. `zone` stays with its place.

| Run | Saved over E1, then edition | What the screen said at reopen | Polygons by place, E1 then after |
|---|---|---|---|
| M1a | filter `id = 8` typed, Apply; E2 | "Applied: id = 8", card "id = 8" on; S with "mtime" | B3 then **A1** alone; A1 reads "id 8", code K04 |
| M1b | card made by `/filter id = 8`; E2 | same as M1a | B3 then **A1** alone |
| M2 | `id IN (8, 14)`; E3 | "Applied: id IN (8, 14)", card on; S with "size, mtime, footer-hash"; Row count 19 | B3, C4 then **B3** alone |
| M3 | Colour by `code`, K01, K05, K08, K14, K20; E2 | legend unchanged (five keys, "No value", "Other"); S with "mtime" | K01, K05, K08, K14, K20 on A1, A5, B3, C4, D5, then on **D3, A2, A5, C1, D2**; all others grey "Other" |
| M4a | identity `id` declared; E2 | Identity "mapped:id — verified-at-open-full-file"; S with "mtime" | all 20 both times. Click B3: id 8 then **15**; A1: id 1 then **8** |
| M4b | nothing declared; E4 | see below; S with "size, mtime, footer-length, footer-hash" | all 20 both times. Click B3: id 8 then **7**; A1: id 1 then **0** |

In no run did a line call the filter, a card, the colours or an id doubtful. All reopens answered `admitted`.

**After M1, M2 and M3, same window**
1. After Save: **in the strip, no**. The strip reads "The project was saved. (time)" and "1 more in Problems". **In Problems, yes**, S whole. The map is as before. The save rewrote the file's recorded facts (M2: size 7552 to 7440 and another footer hash; all: new mtime). The filter text and colour match stayed.
2. Open once more (another file opened in between): **no line says the data has changed**. The strip is hidden, Problems reads "No problems for the dataset on the map." The same wrong polygons and colours are drawn.

**M2 besides.** No line at any time says that 14 is gone, or how many of the named ids were found. "14" stands only inside the filter's own text (card and Applied line). Row count reads "19 (identity-uniqueness-scan-full-file)".

**M4b besides**
- Identity: "session-ordinal:file_row_number — by-construction-within-generation", with "this dataset has no admissible identity column, so features are identified for this session only, by their position in the file. The identity does not survive this open, a reopen, or a change to the source, and it is never saved or published. Declare an identity column to get an identity that does."
- Feature page at B3: "id 7 @ (2600200.000, 1200200.000)", code K08, zone industrial. No `id` field.
- Filter `id = 8`: "skp.filter_unknown_column", "refused: `id` is not a column this dataset carries". All 20 stay drawn.

**M5** (two separate unsaved sessions; app tree killed; E2 put in place; restart; Recover)

| Run | Offer before Recover | After Recover | By place |
|---|---|---|---|
| M5a filter `id = 8` | "[P6 placeholder] Unsaved changes from a session that did not close normally" / "[P6 placeholder] parcels.parquet, last change Dec 31, 2026, 8:13 AM" / "Recover", "Discard" (both marked P6) | offer gone; "Applied: id = 8"; strip "[P6 placeholder] parcels.parquet has changed since then: mtime." | B3 then **A1** alone (reads id 8, K04) |
| M5b colours | the same, time 8:17 AM | offer gone; same legend; same strip line | as M3 after |

Before Recover no line says the data changed (strip hidden, no problems). No save was made in M5.

**Two facts beside the question**
- E2 has the same byte size (7552) and footer hash as E1. Only mtime differed in M1, M3, M4a and M5. An edition that keeps the old mtime was not run.
- After a reopen of M1 to M4, the map was drawn at 1 px per metre (80 m squares are 80 px), while the held view and the scale item read the saved zoom (about 1.396 px per metre). Seen in the first-reopen pictures; after a camera move it drew at the held zoom. With a filter, the status then read "Filling has finished for this view — some areas were not loaded; pan or zoom to load them." Not investigated; I did not check it against the limitations list.

**Repeats.** Each pair agrees (times set aside): drawn places and colours, lines, identity, legend, clicks.

**Harness, four failure classes**
1. Product interface: in part. Save, open, camera and the M4a declaration used DEV hooks (no system picker, no declaration form). Filter, `/filter`, Colour by, Recover and map clicks went through the page.
2. Claims point to existing data: `D:/wt-data/ed-1231/facts/<run>-r<n>.json`. No results table in the repo was written.
3. Operator-facing lines: none written.
4. Assertions: the harness records facts and asserts little; all 16 counted runs reached their end with no error. Words were read from page text, colours from screenshot pixels.

**Departures**
- **Problems was read from the page's text with the Activity panel closed, not seen on screen.**
- M1a r1 was a harness trial (its map probe assumed the held zoom). M1a counts r2 and r3.
- Editions made by a throwaway test in `engine/tests/` (the kernel tests have no parquet writer), then removed.
- The camera was set to the whole grid before saving, and moved again after each reopen to read places and click. M1 to M4 "after" pictures are before that move; M5 "after" pictures are after it.
- M3 and M5b: five values were got by filtering to ids 1, 5, 8, 14, 20, applying Colour by, then Clear. Fill opacity set to 1.
- The second Save used the hook, not a click; it answered `not-asked` (saved to the known project).
- The window was set to 1366 x 768 by viewport emulation. The replacement file got a new mtime.
- Not done: no timing; no mtime-preserving replacement; no press of the Save button by mouse.

**Files** (`D:/wt-data/ed-1231/files/`, sha256)
- E1 `e0643a1d5886e8fe031adaedbe79f25a09c393a06a7b76fcb3de34a48fbcb7ac`
- E2 `e4b3241193752295a5a608a8b8024519b5cf9ff1183b8b7a4995bb9a361739bf`
- E3 `dc68e31e05949aa4092893392ae4bdcfa1253a5fb1fd54dc99e11c2f48dba62b`
- E4 `c68a62533f8f3f00d0481b9aab61896eaabd48c9f551e57a8136ae37e2c3955d`

**Pictures** (`D:/wt-data/ed-1231/shots/`), 16, each looked at; they show no name and no profile path (only D: paths): `M1a-r2-`, `M1b-r1-`, `M2-r1-`, `M3-r1-`, `M4a-r1-`, `M4b-r1-`, `M5a-r1-`, `M5b-r1-`, each with `E1.png` and `after.png`. The other pictures there were not looked at.

**Harness:** `D:/wt-data/ed-1231/tmp/run.mjs`; logs in `logs/`.

**Machine.** `e2e/out/app.log` was 0 bytes after every launch, so nothing is said of panic lines. Log folder 28 KB. The checkout is at 088745ee7 and `git status --porcelain` is empty. My background calls have ended and each hold was released. Floors held in every hold.

Holds (UTC, 2026-12-31, begin to release):
- make 06:46:10 to 06:47:48
- M1a trial 06:48:06 to 06:50:43
- M1a r2 06:51:28 to 06:54:04
- M1 to M3 06:54:27 to 07:07:56
- M4, M5 07:08:11 to 07:19:34

No call was refused.

---

*Filed by the custodian as the tester gave it, unchanged.*
