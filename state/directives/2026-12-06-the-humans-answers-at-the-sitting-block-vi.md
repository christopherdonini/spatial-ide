# The human's answers at the sitting, block (vi)

*Filed by the custodian through a script from the message as it reached this session, pasted in this session. It is not byte-copied from a user record or a queue record: that would mean opening the session's transcript, which ADV-2026-11-26-02 item 2 and the human's message at this session's start forbid, so it carries no receive time from one. It was received before 2026-12-06T22:42:14Z (date -u, taken after it was read). It was read for a personal matter before filing (ADV-2026-11-26-07), and none was found. Its text is the copy the custodian saved by the Write tool when it was read (7415 bytes, sha256 ed45cbb1f3ee9f726603c39be72dcd07eadde0727b94cc782652d8b803cbb70e). It reached the session as pasted text, the whole message; its spacing in the two tables is as the copy holds it. One span is masked at filing: the OS user name in a local log path, written `<user>` (the standing rule for records); the filed text after the mask is 7410 bytes, sha256 8bf51cad0ef7178e7a2c8be8f7802ee2777c9e19f9a1da9326e617a00ba20df0.*

---

Reset Line: stands, eventhough the last actions should be at the top ideally, i shouldn't be scrolling all the way down to find the last action
P3: allright
P4: publish.geometry_encoding_not_publishable
[P6 placeholder] refused: a version-1 bundle carries the geoarrow.polygon encoding only, and this dataset's encoding is geoarrow.point
P5: There's a line rendered. Error just in the Console: engine.no_covering_bbox
refused: viewport filter needs a covering bbox column (the file's `geo` metadata declares no covering.bbox); this slice has no spatial index (docs/07 open gate)

detail
the file's `geo` metadata declares no covering.bbox
P6: engine.crs_undeclared
refused: the file declares no CRS and none was asserted by the caller (no `geo` metadata CRS on the primary geometry column). GeoParquet's OGC:CRS84 default is applied only when the crs key is absent in a file of version 1.0.0 or 1.1.0; otherwise assert a CRS to open the file (docs/05, no silent conversion)

detail
no `geo` metadata CRS on the primary geometry column
This records a CLAIM you are making about this file's coordinate reference system -- recorded with who asserted it and when. Nothing is saved: reopening this file will ask you to assert again.

Pick a pinned definition
CH1903+ / LV95 (EPSG:2056)
Full definition
WGS 84 / Pseudo-Mercator (EPSG:3857)
Full definition

P1 degrees: baseSpan=0.8005154172768005

T3: allright
T5: publish.geometry_encoding_not_publishable
[P6 placeholder] refused: a version-1 bundle carries the geoarrow.polygon encoding only, and this dataset's encoding is geoarrow.linestring, clear

P7(a) / T6(a) — GeometryCollection: keep. The sitting log records engine.geo_metadata. The sentence names what the file declares and all five types the engine actually reads: Polygon, MultiPolygon, Point, LineString, and MultiLineString. That makes it clear the reader has a limitation, not that the file is necessarily damaged.

P7(b) / T6(b) — mixed kinds: my wording.
- This geometry column declares both Polygon and Point. This version cannot read polygons and points from the same column.
- This geometry column declares both Polygon and LineString. This version cannot read polygons and lines from the same column.
For T6(b), the kinds named by the current refusal are “polygonal and line types.” I prefer the replacements because they say exactly which combination failed without implying that every pair of geometry types is forbidden.

T6(c) — declared-linestring.parquet: distinguish the recorded result from your own sighting. An [earlier local sitting log (line 5272)](C:/Users/<user>/AppData/Local/dev.spatialide.shell/logs/session-1796511443.log:5272) records this first-load error:
engine.wkb: wkb: [P6 placeholder] WKB geometry type 1 met; this open's encoding, geoarrow.linestring, reads WKB type 2 (LineString) only

In plain English: the file declares lines, but the reader encountered a point. I also verified that this fixture has no covering bounding box. If your own window showed engine.no_covering_bbox instead, report that code and message for your sitting. The two errors describe different problems; don’t substitute the earlier log for what you saw.

P7(c) / T6(d) — source-only messages: Keep the EWKB flags, unexpected WKB type, trailing bytes, minimum two positions, zero parts, and wrong part type messages. I’d change these three:
Message    Suggested wording
Point with a NaN coordinate    Use the N6 correction: A Point with a NaN coordinate was encountered. WKB writes an empty Point with NaN coordinates. One NaN is enough to trigger the error; it does not prove the point was empty.
Batch encoding mismatch    This batch reports geometry encoding {x}; the file was opened with encoding {y}. The map did not draw the batch because it could not safely interpret its geometry. Keep the supported encodings in the technical detail.
Picking limit    This batch contains {n} points and geometry parts in total. The map can identify at most 16,777,215 per batch, so this batch was not drawn. This makes clear that the batch, not necessarily the entire file, was refused.


[Known limitations (line 404)](D:/wt/sit-v02/KNOWN-LIMITATIONS.md:404):
Item    My reading
31    Honest. It distinguishes a file refused at open from a bad row that stops an already-open stream.
32    Honest. Being able to draw a dataset does not mean v0.2 can publish it. Even an all-polygon file can be refused if its declaration is missing.
33    Honest. The polygon-only restriction is on building levels of detail, not on opening or drawing points and lines.
34    Honest. Overlapping parts of an invalid MultiPolygon are drawn separately; the app does not claim to repair them.
35    Honest. Point symbols have a fixed 4 px radius at every zoom.
36    Honest as a limitation. A pile can yield the topmost point rather than a list. Your P2 request to see all candidates still stands.
37    Honest as a limitation. The line itself stays 2 px wide; changing the casing is not the same as changing the line width. Your T4 request still stands.
38    Honest as a limitation. The 4 px tolerance can identify a line near the pointer, but at a crossing the topmost line can win. It doesn’t promise to know which line you meant.
40    Stands. The important distinction is explicit: a successful reopen clears the selection; a refused open leaves it alone. The selection is not saved.

V2: It filled by itself
V3: resizing the splitter does not fill by itself

W2: Pretty straghtforward beside replace, what's replace doing?
W3: I mean, I didn't know what to expect, but there's not much difference in the tab between inspection and selection, it should be thought out better, it's useful for sure but we need to better differentiate
w4: is allright
w5: allright
w6: allright
w7: allright
w8: no, i didn't expect that. it's allright
w8a: everything is clear and allright. The export was not cancelled: it finished before the cancel could stop it. The bundle was written to:

C:\dev\spatial-ide\target\fixtures\manual-walkthrough\asddasdsa
w9: [P6 placeholder] The selection ended: 2 selected features were dropped, because a dataset was opened.
w10: allright
w10a: yes it did, everything allright
W11: Keep the other strings and Console rows. For the export question and tool hints, reword so they are true, using the advisor’s N2 and N3 wording.
z1: everything allright, no the map didn't change, it always open on the same zoom and spot, no matter before opening the same file
z3: WTF is narrator? anyway no, it didn't read the status
z4: no it didn't

AA2: that entry is under x2, it's kinda hidden, everything else feels a bit noise, like 256 viewport_query. we might discuss this.
aa3 aa4: there are 553 folders, and the newest one is from 30 of november ????

Ab1: allright
ab2: it's clear
ab3: it's clear
ab4: it0's clear
ab4a: it disorient, don't re fit it
ab5: allright
ab6: it's allright, though we might decide to let the use turn the card off there cause at the end if he wanted to filter like that he still needs to go and turn off that card and then insert again the filtering sentence
ab7: what's it doing beside changing the focus with tab, shift tab?
ab8: allright
ab9: it's clear and expected.
ab10 ab11: allright

part r: Hmmm… can't reach this page
localhost refused to connect.
Try:

Checking the connection
Checking the proxy and the firewall
ERR_CONNECTION_REFUSED
