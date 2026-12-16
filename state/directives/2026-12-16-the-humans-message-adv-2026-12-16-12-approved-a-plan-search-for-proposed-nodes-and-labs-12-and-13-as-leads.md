# The human's message: ADV-2026-12-16-12 approved, a search of the plan for the proposed nodes of the rulings of 2026-12-05 to 2026-12-07, and Labs 12 and 13 as leads for the advisor

*Filed by the custodian through a script from the message as it reached this session. It is not byte-copied from a user record or a queue record: that would mean opening the session's transcript, which ADV-2026-11-26-02 item 2 and the human's message at this session's start forbid, so it carries no receive time from one. It was received before 2026-12-16T20:34:16Z (date -u, the hold note, taken after it was read). It was read for a personal matter before filing (ADV-2026-11-26-07), and none was found. Its text is the copy the custodian saved by the Write tool when it was read (5218 bytes, sha256 c696e13982f39cb60b567cfdddf81a7fbe685daa39eb3e78ff2ecdd5aa3a304b), with no final newline. The session showed its first part, through the sentence that asks for one line on how many were missing, as text pasted into the message; its first line repeats the approval filed at `state/directives/2026-12-16-the-humans-message-adv-2026-12-15-11-approved.md`. The draft it approves is filed at `state/consults/2026-12-16-advisor-draft-adv-2026-12-16-12-for-the-humans-approval-the-covering-fault-into-known-limitations-in-v0-2-by-a-piece-of-its-own-not-the-humans-words.md`. The lab facts are leads (the human's word of 2026-11-26): nothing of a lab folder is copied into the repository, and nobody of this project reads one. The custodian's search of `governance/PLAN.yaml`, with this commit: one entry the rulings ordered was missing, the second lines fixture of ADV-2026-12-06-05 item 5 (`state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-05-the-humans-message-before-block-vi-it-is-filed-as-typed-with-nothing-withheld-the-two-builds-in-the-sittings-folder-go-ahead-as-you.md`), opened as the proposed node `lines-second-fixture-of-the-contour-like-class` with no slot; for V3, ADV-2026-12-07-06 (`state/directives/2026-12-07-advisor-ruling-adv-2026-12-07-06-amendment-79-of-the-recovery-offer-g3s-four-questions-and-the-marks-on-block-vi.md`) makes a node only if KNOWN-LIMITATIONS item 39 does not say it, no record shows that check made, and it goes to the advisor; every other entry the message names was in the plan, and the nine files of ADV-2026-12-06-34 are its nine `wrong-values-file-` and `limit-file-` nodes.*

---

approved ADV-2026-12-15-11

On the covering-box fault: go ahead as you say. One more check, for you and the advisor. The rulings of 2026-12-05 to 2026-12-07 called several things "a proposed node", and my Cowork check finds no entry in governance/PLAN.yaml for them, by ruling number or by keyword. Search for each and open what is missing, the S2 first:
- ADV-2026-12-06-02 item 5: E-1, "S2 until shown otherwise" (after a paused view, a pan to a view that fits waits for one more pan or zoom). Items 3 and 4: issuing nearest first, and C-3.
- ADV-2026-12-06-02 item 8: the consult for several features under the pointer, and the Line width control (T4).
- ADV-2026-12-06-01 item 12: the leads AC1, AC2, AC4, AC8 and AC9.
- ADV-2026-12-06-05 item 5: the column renamed for its case and the extreme timestamps; the second lines fixture.
- ADV-2026-12-06-17 item 3: a way to try again that keeps the project open.
- ADV-2026-12-06-34: the nine files of my lab (four with wrong values, five for limits).
- ADV-2026-12-07-05 item 5: my seven requests from block (vi). ADV-2026-12-07-06: V3.
Tell me in one line how many were missing. No new rule and no new record: only the entries the rulings already ordered.

approved ADV-2026-12-16-12

My lab's results of Labs 12 and 13, as leads for the advisor. Nothing of a lab folder is copied into the repository. Reports and raw results: D:\dev\labs\onedrive-hydration-2 and D:\dev\labs\covering-boxes-in-the-wild. One machine (Windows 10 Pro 22H2 build 19045.6466, OneDrive 26.213.1101.0009); Python, pyarrow and DuckDB, not the engine.

Lab 12, for the piece that tries an open once more (PR 405, KNOWN-LIMITATIONS item 86) and its declared gap. Online-only Parquet files of 400 KB, 30 MB and 150 MB; the product's two watches copied; "the reads" are DuckDB parquet_kv_metadata, parquet_schema, a scan of the id column, then os.stat. 205 of 205 planned runs were made.
- The retry: watch 1 received one "modified" record in 42 of 42 runs, each during parquet_kv_metadata, the first read. Watch 2, armed at once on new handles with no wait, received nothing in 42 of 42. Under sync load (a 200 MB upload in the same folder): 10 of 10 and 0 of 10.
- parquet_kv_metadata left the whole file local before it returned, 7 of 7 over the three sizes. So did parquet_schema (6 of 6) and a plain read of the last 64 KB (7 of 7).
- The grandparent watch received nothing in any run reported.
- The calls made before arming start no download: a handle opened with no access rights followed by GetFinalPathNameByHandleW or GetFileInformationByHandle, GetFileAttributesExW, GetShortPathNameW, os.stat; 0 of 3 each.
- Bring back first, then arm with no wait: no record in 35 of 35. With a wait for the online-only mark to go: no record in 35 of 35, and the mark was gone within 0.15 to 0.66 ms.
- A local file, armed and read 30 times: no record. A file set to "Always keep on this device": no record, 3 of 3.
- New: "Free up space" on a local file while it is watched raised one "modified" record and made the file online-only, 3 of 3, also while a DuckDB connection that had queried it stayed open. With a file handle held open it did nothing, 0 of 3. By rule 5 such a record after admission would end the session as changed, though no byte changed. Not run in the app.
- New: a plain read of an online-only file failed three times with "OSError: [Errno 22] Invalid argument" and worked on a later try. No DuckDB read failed. What the app shows for such a read error at an open is not known.

Lab 13, for the covering form: what ordinary writers store in the covering box. It bears on ADV-2026-12-16-03 item 3, ADV-2026-12-16-09 items 3 and 9, and ADV-2026-12-16-14 item 5.
- Writers: GeoPandas 1.2.1 (write_covering_bbox), DuckDB spatial (a struct of ST_XMin and the others; its own COPY writes no per-row covering at all), geoparquet-io 1.8.0 (add_bbox), geoarrow-pyarrow 0.3.0 (box). GDAL was not measured: the pyogrio wheel has no Parquet driver.
- For a NULL geometry, POLYGON EMPTY, POINT EMPTY and GEOMETRYCOLLECTION EMPTY: GeoPandas and the DuckDB struct write a struct that is not NULL with four NULL members; geoparquet-io writes a NULL struct; geoarrow writes a NULL struct for a NULL geometry and +infinity to -infinity for the three empty ones. No writer wrote four NaN members.
- For a Point with one NaN coordinate: GeoPandas wrote [8.0, NULL, 8.0, NULL]; the DuckDB struct wrote ymin +1.79769e308 above ymax -1.79769e308; geoparquet-io a NULL struct; geoarrow ymin +infinity above ymax -infinity.
- So in these writers a box that is missing or inverted sat only on a row with no geometry, an empty one or a NaN coordinate. In three public files (Overture division_area, one part; Open Buildings CHE; fiboa Switzerland; 3,133,098 rows) no box was NULL, NaN, infinite or inverted.
- xmin above xmax: no writer wrote a polygon that crosses the antimeridian that way. GeoPandas and geoparquet-io stored [-179, 10, 179, 12]. All four writers' files returned that row for a query box of 178 to 180 and missed it, 0 of 3, for 179.2 to 179.8. That is a box of the second kind made by ordinary writers, for data in degrees near 180.
- No writer left the whole covering column NULL.
