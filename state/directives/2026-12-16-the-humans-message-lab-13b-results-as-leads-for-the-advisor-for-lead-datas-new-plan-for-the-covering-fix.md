# The human's message: the results of Lab 13b, as leads for the advisor, for lead-data's new plan for the covering fix

*Filed by the custodian through a script from the message as it reached this session. It is not byte-copied from a user record or a queue record: that would mean opening the session's transcript, which ADV-2026-11-26-02 item 2 and the human's message at this session's start forbid, so it carries no receive time from one. It was received before 2026-12-16T22:03:41Z (date -u, taken after it was read). It was read for a personal matter before filing (ADV-2026-11-26-07), and none was found. Its text is the copy the custodian saved by the Write tool when it was read (2997 bytes, sha256 4375f472f78fa3803e20b25da796f78ef42bc0493de8fd0b0bc9cff350450ea2), with no final newline; the session showed it whole as text pasted into the message. The lab facts are leads (the human's word of 2026-11-26): nothing of a lab folder is copied into the repository, and nobody of this project reads one. They go to the advisor, who says what of them lead-data's added sections under ADV-2026-12-16-51 take.*

---

My lab's results of Lab 13b, as leads for the advisor, for lead-data's new plan for the covering fix. Nothing of a lab folder is copied into the repository. Report and results: D:\dev\labs\covering-boxes-in-the-wild (REPORT_13B.md, logs\lab13b_results.json). Writers: GeoPandas 1.2.1, GDAL 3.13.3 (Parquet driver, WRITE_COVERING_BBOX=YES), DuckDB spatial 1.5.6 (its own COPY, and a struct of ST_XMin and the others), geoparquet-io 1.8.0, geoarrow-pyarrow 0.3.0. Every stored geometry was little-endian.

- POINT EMPTY (ADV-2026-12-16-09 item 3): every writer stored the same 21 bytes, 0101000000000000000000f87f000000000000f87f. None wrote it big-endian or with other bits.
- Its box: four NULL members in a struct that is not NULL (GeoPandas, the DuckDB struct); a NULL struct (GDAL, geoparquet-io); [+inf, +inf, -inf, -inf] (geoarrow). No NaN member.
- A NaN member in a box was written by GDAL alone, and only for a Point with one NaN coordinate: [8.0, NaN, 8.0, NaN]. For that same point GeoPandas wrote [8.0, NULL, 8.0, NULL], the DuckDB struct [8.0, +1.7976931348623157e308, 8.0, -1.7976931348623157e308], geoparquet-io a NULL struct, geoarrow [8.0, +inf, 8.0, -inf]. Its geometry was the same 21 bytes in every writer: 01010000000000000000002040000000000000f87f. This is the "one bad point" of ADV-2026-12-16-51.
- POLYGON EMPTY and GEOMETRYCOLLECTION EMPTY: 9 bytes in every writer (010300000000000000 and 010700000000000000), with the boxes of POINT EMPTY.
- The three shapes of ADV-2026-12-16-14 item 3, as real writers store them:
  - a MultiPolygon of two empty parts: 27 bytes in every writer;
  - a Polygon of three empty rings: 21 bytes in GDAL, DuckDB, geoparquet-io and geoarrow, so the same length as a Point; GeoPandas wrote it as POLYGON EMPTY, 9 bytes;
  - a MultiPoint holding one empty Point: 30 bytes in every writer.
  Their boxes: four NULL members (GeoPandas), a NULL struct (GDAL, geoparquet-io), [+inf, +inf, -inf, -inf] (geoarrow), and from the DuckDB struct +1.7976931348623157e308 for both minima and -1.7976931348623157e308 for both maxima, which is finite and inverted.
- GDAL's box members are 32-bit floats, written outward: POINT (8.5 47.3) has the box [8.5, 47.29999923706055, 8.5, 47.30000686645508]. Unless it is named, GDAL calls the column geometry_bbox.
- A file in which every geometry is NULL (ADV-2026-12-16-14 item 5), 100 rows: GeoPandas wrote 100 structs with four NULL members; GDAL, geoparquet-io and geoarrow wrote 100 NULL structs; each with geometry_types [] and the covering named. DuckDB wrote no geo key at all. No writer left the covering column NULL over rows that have a geometry.
- Not valid JSON in the geo key: GDAL can leave a literal NaN in the file's bbox after a Point with a NaN coordinate; geoarrow wrote [Infinity, Infinity, -Infinity, -Infinity] for the file with no geometry. What the open says of such a file is not known.
- GDAL's antimeridian row behaves as the others': returned for 178 to 180, missed for 179.2 to 179.8.
