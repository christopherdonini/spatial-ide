**A lead, not gate evidence:** by the human's message of 2026-12-18 (`state/directives/2026-12-18-the-humans-message-four-platform-runs-of-2026-12-18-are-leads-check-run-4-against-known-limitations-and-the-plan.md`) and the advisor's ruling ADV-2026-12-18-31, item 2 (`state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-31-four-platform-runs-are-leads-items-102-and-103-drafted-by-the-architect-the-gate-waits-for-them.md`), the four reports of that day are filed as consults, and no merge, gate or build waits for them; each is a lead.
*Custodian's filing note (2026-12-18): a Claude Platform session's report, filed under that message and that ruling; a reading and not Authority. By the human's message it is checked against KNOWN-LIMITATIONS and the plan; by ADV-2026-12-18-31 the node `engine-decoders-hand-on-an-empty-geometry-as-a-row-with-no-shape` is graded S2 until lead-data's reading after the tag (item 5), and the architect's draft of items 102 and 103 used it only to know where to look (item 6; `state/consults/2026-12-18-docs-only-piece-after-the-sitting-on-release-v0-2-items-102-and-103-architect-draft.md`). It was read for a personal matter before filing (ADV-2026-11-26-07) by a script's screen for the kinds that ruling names and for names, accounts, addresses, paths and figures of the laptop, with every line the screen flagged read; one line named the repository owner's account in the clone address the run used; it is masked here to `<owner>` (line 94 of the report as found, the only change to it); none other was a personal matter. Provenance: the human's advisory folder for this project, `PLATFORM-RUNS-2026-12-18/RUN-UNUSUAL-GEOPARQUET-FILES-2026-12-18.md` (28194 bytes, sha256 1163a40f22a42ec76ef33aba5876a27dbd8506a336e644db56a7ab10d14c0e77; modified 2026-12-18T15:39:03Z), named in that folder's INDEX.md (as it stood at filing: 3894 bytes, sha256 c639ea7739460c72838980df2799a054a864100050b18002d0d86854495c653d; modified 2026-12-18T16:34:57Z; it also lists a second batch of the same day, runs 5 to 8, not filed here) as run 4: session sesn_01Y1R7Z7eoZc2xBeZTVFLAXf, agent spatial-ide-flake-hunter (claude-opus-5-5, effort high), US$ 2.12 of a US$ 10.00 limit, 986 s active, ended on end_turn.*

---

# Run in a sandbox: unusual GeoParquet files through the engine, 2026-12-18 (Cowork chat)

Provenance. An independent agent on the Claude Platform (claude-opus-5-5, effort high; agent `spatial-ide-flake-hunter` version 1, system prompt replaced for the session (SYSTEM-OVERRIDE-RUN in REQUESTS.md); this run alone could build and run code, in its own cloud sandbox) cloned the public repository in a fresh cloud sandbox and worked at the commits its first lines name (main was 45c65d22 when the run started). It changed nothing outside its sandbox, pushed nothing, opened nothing. The Cowork chat started the session (sesn_01Y1R7Z7eoZc2xBeZTVFLAXf) through the platform API at 2026-12-18T15:12Z at the human's request and fetched the agent's final message verbatim; nothing below the rule is edited. The session ended on `end_turn`: cost US$2.12 of a US$10.00 limit, 986 active seconds, 2 agent message(s) of which the last is filed. The request is in `REQUESTS.md` (run 4). The report below the rule: 27043 bytes, sha256 e99d55a340d034b2792c7a8e8efb02a9afb1c9f9413c64b9f9cc48f3b6eceec3. It is a reading and a lead, not a gate and not a ruling.

---

I checked out `efa079a6a9a5566a1b7321b197acbb871fe9bf23`, the head of main.

# How the engine treats unusual GeoParquet files: run results

## Summary

I built the engine with cargo, wrote 14 files with pyarrow and drained 27 queries through the engine. Nothing panicked, nothing hung and no error came back that was not a refusal. The probe test passed: 1 test, 0 failed.

Four findings:

1. **An empty geometry stops a query with no area, and no item describes this.** The three kinds are POLYGON EMPTY, a polygon of three empty rings, and MULTIPOLYGON EMPTY. The first such row (id 10) ends the stream with `engine.wkb`, and **none** of the 950 ordinary rows arrives. That includes ids 0–9, which come before that row. The refusal names no row and no count. KNOWN-LIMITATIONS.md has no item for empty polygons or multipolygons: item 31 names only an empty Point and lines that are too short (KNOWN-LIMITATIONS.md:409 @ efa079a, read).
2. **Two fixtures produced the covering-value fault**, so I did not measure it further:
   - In the files whose odd rows have a NULL covering struct, a query with an area leaves the 50 odd rows out, and nothing says so.
   - With all-NaN covering members, a query with an area reads the 50 empty rows anyway. The stream then stops on them, and 0 of the 950 ordinary rows arrive. The stop is a refusal.
   - With a box written xmin > xmax, a polygon that crosses the 180° meridian is left out of the window east of 179.5°, and nothing says so.
3. **A `geo` key containing bare `NaN` or `Infinity` tokens refuses the whole file at open**, as `engine.geo_metadata`, even though the tokens are only in the optional `bbox` member. No KNOWN-LIMITATIONS item covers this.
4. **Z polygons:** with `geometry_types` declared `["Polygon"]`, the file opens, but every query stops at the first row with `engine.wkb` and delivers 0 rows. That holds for ISO WKB type 1003 and for EWKB with the Z and SRID flags.

## How I ran it (all ran unless marked read)

- **Build (ran):** `cargo test -p spatial-engine --test multipolygon_stream --no-run`. It ran cold and finished. The DuckDB C++ compile was most of it. Sandbox time is not a product figure.
- **Pattern followed (read):** `engine/tests/multipolygon_stream.rs:35-47 @ efa079a` (write, then `Dataset::open`), `:118` (`drain`, which loops `next_into` to `None`) and `:207` (`drain_to_refusal`).
- **Writer:** pyarrow 26.0.1 for every file. I did not use GDAL or geopandas.
- **CRS:** EPSG:2056, the in-tree `engine/tests/data/epsg2056.projjson` that `fixture.rs:45` loads; it is `CrsMode::DeclaredLv95`. Case (e) uses OGC:CRS84 in degrees, the same text as `fixture.rs:1006-1014 @ efa079a`. The engine admits it; the run showed `degrees: true`.
- **File layout:** each file has 1,000 rows with unique int64 ids, and every file has a `bbox` struct covering. In the mixed files the odd rows are ids 10, 30, …, 990.
- **Area query (LV95):** [2599990, 1199990, 2604010, 1202510], which contains every ordinary square.
- **Refusal codes:** the test sees `EngineError` variants. I mapped them to codes by reading `kernel/src/skp.rs:2330`, `:2334` and `:2432 @ efa079a`: `Wkb` is `engine.wkb` and `GeoMetadata` is `engine.geo_metadata`.

**Cases I dropped because an item already describes them (read, not run):**
- A NULL geometry in (b), and (c), the file where every geometry is NULL. Item 31 (KNOWN-LIMITATIONS.md:409) already says what both kinds of query do with a null geometry, and item 90 (:630) covers its box.
- A file declaring `"Polygon Z"`. Item 31 says it is refused at open. I ran (f) declared `["Polygon"]` instead.
- A file with no covering. This was excluded by the task (item 9).

## Results (ran)

| file | query | open | expected | delivered | missing ids by kind | terminal | said? |
|---|---|---|---|---|---|---|---|
| a_control | no area | admitted | 1000 | 1000 | none | ended | n/a |
| a_control | area | admitted | 1000 | 1000 | none | ended | n/a |
| b_polygon_empty_nullcov | no area | admitted | 1000 | 0 | ordinary 950 (all); polygon_empty 50 (10,30,…,990) | error `engine.wkb`: "wkb: polygon with zero rings" | refusal; no row or count named |
| b_polygon_empty_nullcov | area | admitted | 950 | 950 | none (the 50 odd rows were not read) | ended | **not said** (covering-value fault) |
| b_polygon_empty_nancov | no area | admitted | 1000 | 0 | ordinary 950; polygon_empty 50 | error `engine.wkb`: "wkb: polygon with zero rings" | refusal |
| b_polygon_empty_nancov | area | admitted | 950 | 0 | ordinary 950 | error `engine.wkb`: same message | refusal (NaN rows read: covering-value fault) |
| b_three_empty_rings_nullcov | no area | admitted | 1000 | 0 | ordinary 950; three_empty_rings 50 | error `engine.wkb`: "wkb: ring 0 has 0 positions; a closed ring needs at least 4" | refusal |
| b_three_empty_rings_nullcov | area | admitted | 950 | 950 | none (odd rows not read) | ended | **not said** (covering-value fault) |
| b_three_empty_rings_nancov | no area | admitted | 1000 | 0 | ordinary 950; three_empty_rings 50 | error `engine.wkb`: same message | refusal |
| b_three_empty_rings_nancov | area | admitted | 950 | 0 | ordinary 950 | error `engine.wkb`: same message | refusal (covering-value fault) |
| b_multipolygon_empty_nullcov | no area | admitted (`geoarrow.multipolygon`) | 1000 | 0 | ordinary 950; multipolygon_empty 50 | error `engine.wkb`: "wkb: [P6 placeholder] MultiPolygon with zero parts" | refusal |
| b_multipolygon_empty_nullcov | area | admitted | 950 | 950 | none (odd rows not read) | ended | **not said** (covering-value fault) |
| b_multipolygon_empty_nancov | no area | admitted | 1000 | 0 | ordinary 950; multipolygon_empty 50 | error `engine.wkb`: same message | refusal |
| b_multipolygon_empty_nancov | area | admitted | 950 | 0 | ordinary 950 | error `engine.wkb`: same message | refusal (covering-value fault) |
| d_geo_bbox_nan_tokens | none | **refused** `engine.geo_metadata`: "geo metadata: \`geo\` is not JSON: expected value at line 1 column 2165" | n/a | n/a | n/a | n/a | refusal |
| d_geo_bbox_infinity_tokens | none | **refused** `engine.geo_metadata`: "geo metadata: \`geo\` is not JSON: invalid number at line 1 column 2166" | n/a | n/a | n/a | n/a | refusal |
| d_geo_bbox_nulls | no area | admitted | 1000 | 1000 | none | ended | n/a |
| d_geo_bbox_nulls | area | admitted | 1000 | 1000 | none | ended | n/a |
| e_antimeridian_box_xmin_gt_xmax | no area | admitted (CRS84, degrees) | 1000 | 1000 | none | ended | n/a |
| e_antimeridian_box_xmin_gt_xmax | area [-0.5,-0.5,8.5,5.5] | admitted | 950 | 950 | none | ended | n/a |
| e_antimeridian_box_xmin_gt_xmax | window [179.6,-90,180,90] | admitted | 50 | 0 | crosses_180 50 (10,…,990) | ended, 0 batches | **not said** (covering-value fault) |
| e_antimeridian_box_minus180_180 | no area / area / window | admitted | 1000 / 950 / 50 | 1000 / 950 / 50 | none | ended | n/a |
| f_z_iso_1003 | no area, and area | admitted (declared `["Polygon"]`) | 1000 | 0 | ordinary 1000 (all) | error `engine.wkb`: "wkb: [P6 placeholder] WKB geometry type 1003 met; this open's encoding, geoarrow.polygon, reads WKB type 3 (Polygon) only" | refusal |
| f_z_ewkb_srid | no area, and area | admitted | 1000 | 0 | ordinary 1000 | error `engine.wkb`: "wkb: EWKB flags (SRID/Z/M) present; a geometry-embedded CRS or a third dimension is refused rather than dropped" | refusal |

**What else the engine reported (ran):**
- Every admitted file reported `identity().verified_rows() = 1000` and sanity level `none` ("no format rule was applied…").
- `describe` reads those same values for its row count (`kernel/src/skp.rs:2084-2088`, read). So `describe` reports 1000 rows even where 0 were delivered. I read the kernel code but did not run it.
- After every refusal, the next `next_into` returned `None`.
- The stream's `rows_generated` counter always equalled the rows delivered. Nothing in the stream counts rows that were not delivered.

## Where rows are lost or kept, and the deciding line (read)

1. **An empty geometry stops a query with no area, and the rows before it are lost too.**
   - The decoders refuse at `engine/src/wkb.rs:99` (zero rings), `:129` (a ring with fewer than 4 positions) and `:202` (MultiPolygon with zero parts) @ efa079a.
   - The stream ends at `engine/src/stream.rs:2042` (`pending.builder.push_wkb(wkb)?;`), and the batch being built, ids 0–9 here, is never sent. That second point is my reading, consistent with the 0 batches measured.
   - **KNOWN-LIMITATIONS: no item.** Item 31 (:409) names only an empty Point and lines that are too short. PLAN has a *proposed* node `engine-decoders-hand-on-an-empty-geometry-as-a-row-with-no-shape` (governance/PLAN.yaml:10538, read).
2. **NULL or NaN covering in a query with an area, and the xmin > xmax antimeridian box:** this is the covering-value fault, decided at `engine/src/stream.rs:1707-1714`. It is KNOWN-LIMITATIONS item 90 (:629-630). I did not measure it further.
3. **Bare `NaN` or `Infinity` in the `geo` bbox member refuses the whole file**, decided at `engine/src/geoparquet.rs:373-374` (serde_json rejects the tokens). It is said, but by a refusal. **KNOWN-LIMITATIONS: no item.** PLAN.yaml:9584 lists a lead about "two metadata keys that are not valid JSON"; I have not established whether it is this case.
   - When the bbox member holds nulls, `parse_bbox_member` (`geoparquet.rs:478-486`) gives no box and the file reads normally.
4. **Z polygons declared `["Polygon"]` lose every row.** The deciding lines are `wkb.rs:91` (type 1003) and `wkb.rs:84` (EWKB flags), then `stream.rs:2042`. It is said, by a refusal. Item 31 covers rows of a type the encoding does not read only in general terms, and does not name the EWKB-flag refusal.

## Gaps
- I did not run `describe` through the kernel; what it would say comes from reading the code.
- I did not test what the app shows on screen.
- Every file holds one row group, because pyarrow's default writes 1,000 rows as one.
- I did not write a NULL covering on the antimeridian rows.

## Commands (all ran)
```
git clone https://github.com/<owner>/spatial-ide /work && git -C /work rev-parse HEAD
pip install pyarrow
cd /work && cargo test -p spatial-engine --test multipolygon_stream --no-run
python3 /work/probe/gen_unusual_geoparquet.py /work/probe/files /work
cd /work && RUST_BACKTRACE=1 PROBE_DIR=/work/probe/files timeout 1500 cargo test -p spatial-engine --test probe_unusual_geoparquet -- --nocapture --test-threads=1
```
Nothing was committed or pushed.

Files are in /mnt/session/outputs:
- `gen_unusual_geoparquet.py`
- `probe_unusual_geoparquet.rs`
- `report.jsonl` (the raw results)
- `manifest.json`

=== FILE: probe/gen_unusual_geoparquet.py ===
#!/usr/bin/env python3
# SPDX-License-Identifier: AGPL-3.0-or-later
"""Generator for the unusual-GeoParquet probe (sandbox measurement, not part of the product).

Writer: pyarrow (pyarrow.parquet.write_table) for every file. No GDAL, no geopandas.
Each file: unique int64 `id`, WKB `geometry`, a `bbox` struct covering declared in `geo`.
Writes <out>/<case>.parquet and <out>/manifest.json (the queries and the ids each expects).
"""
import json, math, struct, sys, pathlib
import pyarrow as pa
import pyarrow.parquet as pq

OUT = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else "/work/probe/files")
REPO = pathlib.Path(sys.argv[2] if len(sys.argv) > 2 else "/work")
OUT.mkdir(parents=True, exist_ok=True)

# The CRS the in-tree fixtures declare by default: engine/src/fixture.rs LV95_PROJJSON
# (include_str!("../tests/data/epsg2056.projjson")), CrsMode::DeclaredLv95.
LV95 = json.loads((REPO / "engine/tests/data/epsg2056.projjson").read_text())
# OGC:CRS84 exactly as fixture.rs crs84(UNIT_DEGREE_STRING, UNIT_DEGREE_STRING, ID_CRS84) writes it.
CRS84 = {"type": "GeographicCRS", "name": "WGS 84 (CRS84)",
         "coordinate_system": {"subtype": "ellipsoidal", "axis": [
             {"name": "Geodetic longitude", "abbreviation": "Lon", "direction": "east", "unit": "degree"},
             {"name": "Geodetic latitude", "abbreviation": "Lat", "direction": "north", "unit": "degree"}]},
         "id": {"authority": "OGC", "code": "CRS84"}}
E_LO, N_LO = 2_600_000.0, 1_200_000.0  # fixture.rs E_LO / N_LO
N = 1000
NAN = float("nan")

def is_odd(i):  # 50 odd rows of 1000, spread through the file: ids 10, 30, ..., 990
    return i % 20 == 10

# ---- WKB encoders (little endian) ----
def ring_bytes(ring, z=False):
    b = struct.pack("<I", len(ring))
    for p in ring:
        b += struct.pack("<ddd", p[0], p[1], 0.0 if len(p) < 3 else p[2]) if z else struct.pack("<dd", p[0], p[1])
    return b
def wkb_polygon(rings, type_code=3, z=False, srid=None):
    head = b"\x01" + struct.pack("<I", type_code)
    if srid is not None:
        head += struct.pack("<I", srid)
    return head + struct.pack("<I", len(rings)) + b"".join(ring_bytes(r, z) for r in rings)
def wkb_multipolygon(polys):
    return b"\x01" + struct.pack("<II", 6, len(polys)) + b"".join(wkb_polygon(p) for p in polys)
POLYGON_EMPTY = b"\x01" + struct.pack("<II", 3, 0)
THREE_EMPTY_RINGS = b"\x01" + struct.pack("<II", 3, 3) + struct.pack("<III", 0, 0, 0)
MULTIPOLYGON_EMPTY = b"\x01" + struct.pack("<II", 6, 0)

def square(x, y, s):
    return [[x, y], [x + s, y], [x + s, y + s], [x, y + s], [x, y]]
def lv95_square(i):
    return square(E_LO + (i % 40) * 100.0, N_LO + (i // 40) * 100.0, 50.0)
def box_of(ring):
    xs = [p[0] for p in ring]; ys = [p[1] for p in ring]
    return {"xmin": min(xs), "ymin": min(ys), "xmax": max(xs), "ymax": max(ys)}
LV95_AREA = [E_LO - 10.0, N_LO - 10.0, E_LO + 40 * 100.0 + 10.0, N_LO + 25 * 100.0 + 10.0]

def geo_json(crs, types, bbox_member=None, allow_nan=False):
    col = {"encoding": "WKB", "geometry_types": types, "crs": crs,
           "covering": {"bbox": {"xmin": ["bbox", "xmin"], "ymin": ["bbox", "ymin"],
                                 "xmax": ["bbox", "xmax"], "ymax": ["bbox", "ymax"]}}}
    if bbox_member is not None:
        col["bbox"] = bbox_member
    return json.dumps({"version": "1.1.0", "primary_column": "geometry", "columns": {"geometry": col}},
                      allow_nan=allow_nan)

BBOX_T = pa.struct([pa.field(k, pa.float64()) for k in ("xmin", "ymin", "xmax", "ymax")])
def write(name, ids, geoms, boxes, geo):
    t = pa.table({"id": pa.array(ids, pa.int64()),
                  "geometry": pa.array(geoms, pa.binary()),
                  "bbox": pa.array(boxes, BBOX_T)})
    t = t.replace_schema_metadata({"geo": geo})
    pq.write_table(t, OUT / f"{name}.parquet")

manifest = []
def case(name, kinds, queries, note):
    manifest.append({"file": f"{name}.parquet", "writer": f"pyarrow {pa.__version__}", "note": note,
                     "kind": kinds, "queries": queries})

def lv95_queries(kinds):
    allids = list(range(N))
    ordinary = [i for i in allids if kinds[i] == "ordinary"]
    return [{"name": "no-area", "bbox": None, "expected": allids},
            {"name": "area-all-ordinary", "bbox": LV95_AREA, "expected": ordinary}]

# (a) control
ids = list(range(N))
geoms = [wkb_polygon([lv95_square(i)]) for i in ids]
boxes = [box_of(lv95_square(i)) for i in ids]
write("a_control", ids, geoms, boxes, geo_json(LV95, ["Polygon"]))
kinds = ["ordinary"] * N
case("a_control", kinds, lv95_queries(kinds), "1000 ordinary polygons, covering right")

# (b) 950 ordinary + 50 odd rows, two covering variants each
ODD = {
    "polygon_empty": (POLYGON_EMPTY, ["Polygon"], False),
    "three_empty_rings": (THREE_EMPTY_RINGS, ["Polygon"], False),
    "multipolygon_empty": (MULTIPOLYGON_EMPTY, ["MultiPolygon"], True),
}
for kind, (odd_wkb, types, multi) in ODD.items():
    for cov in ("nullcov", "nancov"):
        g, b, k = [], [], []
        for i in ids:
            if is_odd(i):
                g.append(odd_wkb)
                b.append(None if cov == "nullcov" else {"xmin": NAN, "ymin": NAN, "xmax": NAN, "ymax": NAN})
                k.append(kind)
            else:
                sq = lv95_square(i)
                g.append(wkb_multipolygon([[sq]]) if multi else wkb_polygon([sq]))
                b.append(box_of(sq))
                k.append("ordinary")
        name = f"b_{kind}_{cov}"
        write(name, ids, g, b, geo_json(LV95, types))
        case(name, k, lv95_queries(k), f"950 ordinary + 50 {kind}, covering {'NULL struct' if cov == 'nullcov' else 'all-NaN members'}")

# (d) geo metadata: bare NaN / Infinity tokens in the bbox member (not valid JSON), and nulls
grid = [E_LO, N_LO, E_LO + 40 * 100.0, N_LO + 25 * 100.0]
for name, member, allow in (("d_geo_bbox_nan_tokens", [NAN, NAN, NAN, NAN], True),
                            ("d_geo_bbox_infinity_tokens", [-math.inf, -math.inf, math.inf, math.inf], True),
                            ("d_geo_bbox_nulls", [None, None, None, None], False)):
    geo = geo_json(LV95, ["Polygon"], member, allow)
    write(name, ids, geoms, boxes, geo)
    snippet = geo[geo.index('"bbox": ['):][:60]
    case(name, kinds, lv95_queries(kinds), "control rows; geo bbox member written as " + snippet)

# (e) CRS84 degrees: 950 small squares near (0..8, 0..5); 50 polygons crossing 180
def crs84_square(i):
    return square((i % 40) * 0.2, (i // 40) * 0.2, 0.1)
def crossing(i):
    y = 10.0 + (i // 20) * 0.5
    return [[179.8, y], [-179.8, y], [-179.8, y + 0.25], [179.8, y + 0.25], [179.8, y]]
for name, xbox in (("e_antimeridian_box_xmin_gt_xmax", (179.8, -179.8)),
                   ("e_antimeridian_box_minus180_180", (-180.0, 180.0))):
    g, b, k = [], [], []
    for i in ids:
        if is_odd(i):
            r = crossing(i); g.append(wkb_polygon([r]))
            bb = box_of(r); bb["xmin"], bb["xmax"] = xbox
            b.append(bb); k.append("crosses_180")
        else:
            r = crs84_square(i); g.append(wkb_polygon([r])); b.append(box_of(r)); k.append("ordinary")
    write(name, ids, g, b, geo_json(CRS84, ["Polygon"]))
    crossers = [i for i in ids if k[i] == "crosses_180"]
    case(name, k, [
        {"name": "no-area", "bbox": None, "expected": ids},
        {"name": "area-all-ordinary", "bbox": [-0.5, -0.5, 8.5, 5.5], "expected": [i for i in ids if k[i] == "ordinary"]},
        {"name": "window-east-of-179.5", "bbox": [179.6, -90.0, 180.0, 90.0], "expected": crossers},
    ], f"950 squares near 0,0 + 50 polygons crossing 180 (vertices at +179.8 and -179.8), covering x as {xbox}")

# (f) Z polygons: ISO WKB 1003, and EWKB Z|SRID (0xA0000003, SRID 2056), declared ["Polygon"]
def zring(i):
    return [[p[0], p[1], 400.0] for p in lv95_square(i)]
for name, enc in (("f_z_iso_1003", lambda i: wkb_polygon([zring(i)], 1003, z=True)),
                  ("f_z_ewkb_srid", lambda i: wkb_polygon([zring(i)], 0xA0000003, z=True, srid=2056))):
    write(name, ids, [enc(i) for i in ids], boxes, geo_json(LV95, ["Polygon"]))
    case(name, kinds, lv95_queries(kinds), "1000 polygons with Z, geometry_types declared [\"Polygon\"]")

(OUT / "manifest.json").write_text(json.dumps(manifest, indent=1))
print(f"wrote {len(manifest)} files to {OUT}")
=== END ===

=== FILE: engine/tests/probe_unusual_geoparquet.rs ===
// SPDX-License-Identifier: AGPL-3.0-or-later
//! Sandbox probe (not a product test): how the engine treats unusual GeoParquet that ordinary writers
//! produce. Files and expectations come from `probe/gen_unusual_geoparquet.py` (pyarrow) via its
//! `manifest.json`. Pattern followed: `engine/tests/multipolygon_stream.rs` — `Dataset::open`, then
//! `Dataset::stream` drained with `next_into` to its terminal (its `drain` and `drain_to_refusal`).
//!
//! Run: PROBE_DIR=/work/probe/files cargo test -p spatial-engine --test probe_unusual_geoparquet \
//!        -- --nocapture --test-threads=1
//! It asserts nothing about the engine; it records. It fails only if a case panics or hangs, so that
//! such a case cannot pass silently.

use std::collections::{BTreeMap, BTreeSet};
use std::io::Cursor;
use std::sync::mpsc;
use std::time::Duration;

use arrow::array::{Array, UInt64Array};
use serde_json::{json, Value};
use spatial_engine::stream::Bbox;
use spatial_engine::{Dataset, EngineError, ViewportQuery};

const LIMIT: Duration = Duration::from_secs(120);

fn variant(e: &EngineError) -> String {
    let d = format!("{e:?}");
    d.split(|c| c == '(' || c == ' ' || c == '{').next().unwrap_or("").to_string()
}

fn ids_of(buf: &[u8]) -> Vec<u64> {
    let mut r = arrow::ipc::reader::StreamReader::try_new(Cursor::new(buf), None).expect("ipc");
    let mut out = Vec::new();
    while let Some(b) = r.next() {
        let b = b.expect("decodes");
        let a = b.column(0).as_any().downcast_ref::<UInt64Array>().expect("ids");
        out.extend((0..a.len()).map(|i| a.value(i)));
    }
    out
}

/// Drain one query to its terminal: ids delivered, terminal state, whether a call after an error
/// still returned anything, and the stream's own row counter.
fn drain(ds: &Dataset, q: &ViewportQuery) -> Value {
    let mut s = match ds.stream(q) {
        Ok(s) => s,
        Err(e) => {
            return json!({"terminal": "refused-at-stream-start", "variant": variant(&e),
                          "message": e.to_string(), "delivered": []})
        }
    };
    let (mut ids, mut buf, mut batches) = (Vec::new(), Vec::new(), 0u64);
    loop {
        match s.next_into(&mut buf) {
            Some(Ok(_info)) => {
                batches += 1;
                ids.extend(ids_of(&buf));
                buf.clear();
            }
            Some(Err(e)) => {
                let after = s.next_into(&mut buf);
                return json!({"terminal": "error", "variant": variant(&e), "message": e.to_string(),
                    "after_error": match after { None => "None".to_string(),
                        Some(Ok(_)) => "a batch".to_string(), Some(Err(e2)) => format!("another error: {e2}") },
                    "batches": batches, "delivered": ids,
                    "rows_generated": s.stats().rows_generated.load(std::sync::atomic::Ordering::SeqCst)});
            }
            None => {
                return json!({"terminal": "ended", "batches": batches, "delivered": ids,
                    "rows_generated": s.stats().rows_generated.load(std::sync::atomic::Ordering::SeqCst)})
            }
        }
    }
}

fn run_case(dir: &str, case: &Value, tx: &mpsc::Sender<Value>) {
    let file = case["file"].as_str().unwrap();
    let kinds: Vec<String> =
        case["kind"].as_array().unwrap().iter().map(|k| k.as_str().unwrap().to_string()).collect();
    let ds = match Dataset::open(format!("{dir}/{file}")) {
        Ok(ds) => ds,
        Err(e) => {
            tx.send(json!({"file": file, "open": "refused", "variant": variant(&e),
                           "message": e.to_string()})).unwrap();
            return;
        }
    };
    let adm = ds.admission();
    tx.send(json!({"file": file, "open": "admitted",
        "crs": ds.crs().identifier(), "encoding": ds.geometry_encoding().as_str(),
        "declared_types": ds.declared_geometry_types(),
        "identity_verified_rows": ds.identity().verified_rows(),
        "sanity_level": adm.map(|a| a.sanity_level.as_str()),
        "sanity_reason": adm.map(|a| a.sanity_reason.clone()),
        "degrees": ds.is_geographic_degrees_instance()})).unwrap();
    for q in case["queries"].as_array().unwrap() {
        let vq = match q["bbox"].as_array() {
            None => ViewportQuery::all(),
            Some(b) => {
                let f: Vec<f64> = b.iter().map(|v| v.as_f64().unwrap()).collect();
                ViewportQuery::viewport(
                    Bbox { xmin: f[0], ymin: f[1], xmax: f[2], ymax: f[3] },
                    ds.crs().identifier(),
                )
            }
        };
        let mut r = drain(&ds, &vq);
        let expected: BTreeSet<u64> =
            q["expected"].as_array().unwrap().iter().map(|v| v.as_u64().unwrap()).collect();
        let delivered: Vec<u64> =
            r["delivered"].as_array().unwrap().iter().map(|v| v.as_u64().unwrap()).collect();
        let dset: BTreeSet<u64> = delivered.iter().copied().collect();
        let mut missing: BTreeMap<String, Vec<u64>> = BTreeMap::new();
        for id in expected.difference(&dset) {
            missing.entry(kinds[*id as usize].clone()).or_default().push(*id);
        }
        let mut extra: BTreeMap<String, Vec<u64>> = BTreeMap::new();
        for id in dset.difference(&expected) {
            extra.entry(kinds[*id as usize].clone()).or_default().push(*id);
        }
        let mut odd_delivered: BTreeMap<String, usize> = BTreeMap::new();
        for id in &dset {
            *odd_delivered.entry(kinds[*id as usize].clone()).or_default() += 1;
        }
        r["delivered"] = json!(delivered.len());
        r["duplicates"] = json!(delivered.len() - dset.len());
        r["file"] = json!(file);
        r["query"] = q["name"].clone();
        r["expected"] = json!(expected.len());
        r["missing_by_kind"] = json!(missing);
        r["extra_by_kind"] = json!(extra);
        r["delivered_by_kind"] = json!(odd_delivered);
        tx.send(r).unwrap();
    }
}

#[test]
fn probe_unusual_geoparquet() {
    let dir = std::env::var("PROBE_DIR").unwrap_or_else(|_| "/work/probe/files".to_string());
    let manifest: Value =
        serde_json::from_str(&std::fs::read_to_string(format!("{dir}/manifest.json")).unwrap())
            .unwrap();
    let mut out = Vec::new();
    let mut failures = Vec::new();
    for case in manifest.as_array().unwrap() {
        let (tx, rx) = mpsc::channel();
        let (d, c) = (dir.clone(), case.clone());
        let h = std::thread::spawn(move || run_case(&d, &c, &tx));
        loop {
            match rx.recv_timeout(LIMIT) {
                Ok(v) => {
                    println!("{v}");
                    out.push(v);
                }
                Err(mpsc::RecvTimeoutError::Disconnected) => {
                    if let Err(p) = h.join() {
                        let msg = p.downcast_ref::<String>().cloned()
                            .or_else(|| p.downcast_ref::<&str>().map(|s| s.to_string()))
                            .unwrap_or_default();
                        let v = json!({"file": case["file"], "PANIC": msg});
                        println!("{v}");
                        failures.push(v.clone());
                        out.push(v);
                    }
                    break;
                }
                Err(mpsc::RecvTimeoutError::Timeout) => {
                    let v = json!({"file": case["file"], "HANG": "no result within 120 s"});
                    println!("{v}");
                    failures.push(v.clone());
                    out.push(v);
                    break; // the thread is left behind; the process ends with the test
                }
            }
        }
    }
    let lines: Vec<String> = out.iter().map(|v| v.to_string()).collect();
    std::fs::write(format!("{dir}/report.jsonl"), lines.join("\n") + "\n").unwrap();
    assert!(failures.is_empty(), "panics or hangs: {failures:?}");
}
=== END ===