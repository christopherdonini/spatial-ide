**A lead, not gate evidence:** by the human's two messages of 2026-12-18 on the second and third batches (`state/directives/2026-12-18-the-humans-message-the-second-batch-of-platform-runs-are-leads-the-wide-decimal-reproduced-g-vi-has-no-node.md`, `state/directives/2026-12-18-the-humans-second-message-on-the-platform-runs-the-wide-decimal-decided-before-the-tag-a-run-an-assessment-one-question.md`) and the advisor's rulings ADV-2026-12-18-35 item 2 (`state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-35-the-second-batch-of-platform-runs-leads-g-vi-gets-a-node-the-wide-decimal-s1-v0-2s-items-104-and-105.md`) and ADV-2026-12-18-37 item 2 (`state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-37-the-wide-decimal-decided-before-the-tag-a-run-at-release-v0-2-and-main-and-the-architects-assessment.md`), these reports are filed as consults in the way of the day's first batch, and no merge, gate or build waits for them; each is a lead.
*Custodian's filing note (2026-12-18): a Claude Platform session's report, filed under that message and that ruling; a reading and not Authority. By ADV-2026-12-18-35 item 8 nothing is ordered on it; its four small differences are one ledger line, S3. It was read for a personal matter before filing (ADV-2026-11-26-07) by a script's screen for the kinds that ruling names and for names, accounts, addresses, paths and figures of the laptop, with every line the screen flagged read, and by a search for the words ADV-2026-12-18-35 item 2 names; one line named the repository owner's account in the clone address the run used; it is masked here to `<owner>` (line 110 of the report as found, the only change to it); none other was a personal matter. Provenance: the human's advisory folder for this project, `PLATFORM-RUNS-2026-12-18/RUN-EXPORT-READ-BACK-2026-12-18.md` (32238 bytes, sha256 6666b3e5d2c4dba7434597c814c0bace72ed0f0f30eefc66e7cc798196d1ac02; modified 2026-12-18T16:34:55Z), named in that folder's INDEX.md as run 6: session sesn_01H4oaudZp8iU8NonKcraEpz, agent spatial-ide-flake-hunter (claude-opus-5-5, effort high), US$ 2.42 of a US$ 8.00 limit, 1295 s active, ended on end_turn; the INDEX.md as it stood at filing: 5663 bytes, sha256 3153571a33e38622d722732437aea8413514a129f7f27190e27546aed4734035, modified 2026-12-18T17:17:15Z, which also names a handoff file written by the Cowork chat, not filed here.*

---

# Run in a sandbox: the export read back and compared by identity, 2026-12-18 (Cowork chat)

Provenance. An independent agent on the Claude Platform (claude-opus-5-5, effort high; agent `spatial-ide-flake-hunter` version 1, system prompt replaced for the session (SYSTEM-OVERRIDE-RUN in REQUESTS.md); this run alone could build and run code, in its own cloud sandbox) cloned the public repository in a fresh cloud sandbox and worked at the commits its first lines name (main was efa079a6 when the first batch of the day started; the report names the commit it checked out). It changed nothing outside its sandbox, pushed nothing, opened nothing. The Cowork chat started the session (sesn_01H4oaudZp8iU8NonKcraEpz) through the platform API at 2026-12-18T15:52Z at the human's request and fetched the agent's final message verbatim; nothing below the rule is edited. The session ended on `end_turn`: cost US$2.42 of a US$8.00 limit, 1295 active seconds, 2 agent message(s) of which the last is filed. The request is in `REQUESTS.md` (run 6). The report below the rule: 31022 bytes, sha256 3a5c53e1e16dd39431104e106dc26cc84738242d18bee073244c49824b7498c4. It is a reading and a lead, not a gate and not a ruling.

---

Commit checked out: `fa36dc4591a1fa8702b176bad8ab2c9d4e14c490` (head of `main`, dated 2026-12-18).

# Does the interactive-map bundle hold what the source holds? Probe results

## Answer
**The main finding did not occur.** In every bundle I exported (run), the repository's verifier said `verified true` (run), and my own reader found the bundle equal to its source:
- the same rows and the same set of ids, with no id missing, extra or in two partitions;
- every attribute value the same, compared bit for bit, including NaN and -0.0;
- every coordinate bit-identical. The largest absolute difference is 0.

I found no bundle that differs from its source in a way the manifest leaves unsaid.

These things do differ, and most of them are stated somewhere:
- **Columns left out without a name.** The command-line tool carries only the columns named in `--attributes`, and none if the flag is absent. Columns left out are not named anywhere in the manifest.
- **The id's type changes.** It goes from int64 in the source to UInt64 in the bundle; the values do not change. The manifest says UInt64.
- **The page shows -0.0 as "0".** The bundle stores -0.0 exactly; only the page's display drops the sign.
- **Refusals carry no code.** They print a message and exit with status 1.

Details follow.

## Build and setup (run)
- **Built:** `cargo build --release -p spatial-kernel --bins` finished, cold DuckDB build included. Then `cargo build --release -p spatial-kernel --example verify-bundle`. The verifier is `kernel/examples/verify-bundle.rs` @ fa36dc4.
- **Viewer packages:** `npm ci` in `renderer/bundle-viewer`, for its own `apache-arrow` and `esbuild`.
- **Sources:** all written by **pyarrow 26.0.1, `pyarrow.parquet.write_table`** (snappy compression).
  - int64 `id`, a `bbox` covering struct, WKB Polygon geometry.
  - CRS: the in-tree LV95 PROJJSON `engine/tests/data/epsg2056.projjson`, the same file the fixtures use (`engine/src/fixture.rs:45` @ fa36dc4). The grid origin is E_LO/N_LO (`engine/src/fixture.rs:67-68`).
  - `geo` metadata in the same shape as the fixture's (`engine/src/fixture.rs:1075-1105`).
- **My reader:** the bundle is `manifest.json` plus `data/part-NNNNN.arrows` (`kernel/src/bundle/mod.rs:59-71`). Each partition is one Arrow IPC *stream* (`framing: "arrow-ipc-stream-per-partition"`, `kernel/src/publish/mod.rs:1297-1308`). My reader decodes them with `pyarrow.ipc.open_stream`, not the repository's reader, and re-checks each partition's sha256 and byte count against the manifest.
- **Style and viewer:** the style uses fixed colours, with no column matched. The viewer folder is a stub, in the same shape as the one `kernel/tests/publish_cli.rs:97-107` uses.

## Cases dropped or already settled (one line each)
- **A filter in the export:** settled by KNOWN-LIMITATIONS item 8 and `kernel/tests/publish.rs:560`. Not run.
- **The current view in the app:** item 42. Not run; the command-line tool has `--bbox` only.
- **The viewer's ceilings, and the page cutting the 100 kB string to 512 characters:** item 5 (MAX_ATTRIBUTE_DISPLAY_CHARS) and `renderer/bundle-viewer/src/render.ts:408`. Not counted as a difference.
- **The app carrying at most one attribute column:** item 59, about the app and not the command-line tool. Not run in the app.
- **Ids ascending across partitions:** `kernel/tests/publish.rs:1173`. I confirmed it anyway (run).
- **Two exports byte-identical except `build-info.json`:** `kernel/tests/publish.rs:284` and `:391`. I confirmed it anyway (step 4, run).
- **Covering boxes that are wrong or missing:** item 90. Not run.
- **KNOWN-LIMITATIONS.md was not read whole.** It is 342,683 characters. To save cost I read the list of every item, and in full the export-related ones: 5, 6, 8, 30–32, 42, 47, 51, 59, 66 and 90, plus 3 and 9 in part. Something in the items I skimmed could bear on this.

## Results (all run)

| source (writer: pyarrow) | scope / flags | exported or refused | rows src → bundle | ids missing / extra / dup | values changed | geometry | verifier | stated in manifest |
|---|---|---|---|---|---|---|---|---|
| (a) control, 1,000 rows | whole, `--attributes i64,f64,s,b` | exported, exit 0, 1 partition | 1000 → 1000 | 0 / 0 / 0 | 0 of 4,000 | bit-exact, max diff 0 | verified true | yes |
| (a) control | whole, no `--attributes` | exported | 1000 → 1000 | 0 / 0 / 0 | the 4 attribute columns are not carried | bit-exact | verified true | **no**: the omitted columns are named nowhere |
| (b) attributes, 10 rows | whole, all 4 attributes | exported | 10 → 10 | 0 / 0 / 0 | 0 (see note) | bit-exact | verified true | yes |
| (c1) ids: 0, 1, 2^53−1, 2^53, 2^53+1, 2^53+3, 2^62+1, 2^63−2, 2^63−1, 123456789012345678; int64 attribute `big` beyond ±2^53 | whole, `--attributes big` | exported | 10 → 10 | 0 / 0 / 0 | 0 | bit-exact | verified true | yes: `id_js_exact: false`, id type `UInt64` |
| (c2) ids 5, −1, 7 | whole | **refused**, exit 1, no code printed: `refused: \`id\` cannot serve as stable feature identity — holds a negative value (-1); identity is carried as u64 and a negative source value cannot widen into it without changing the value` | 3 → none | – | – | – | – | message only |
| (d) date32, timestamp (tz), decimal128(10,2), utf8 | no `--attributes` | exported | 5 → 5 | 0 / 0 / 0 | d, ts, dec, s not carried | bit-exact | verified true | **no**: omitted columns not named |
| (d) | `--attributes d` | **refused**, exit 1: `refused: \`d\` cannot be published as an attribute — type is Date32, which is not in the admissible set for a published attribute (utf8, boolean, the 8/16/32/64-bit integers, float64). Nothing is cast, widened or stringified to make a column fit; a conversion the caller did not ask for is the silent conversion docs/01 principle 8 forbids` | – | – | – | – | – | message |
| (d) | `--attributes ts` | **refused**, exit 1: same text, with `type is Timestamp(µs, "UTC")` | – | – | – | – | – | message |
| (d) | `--attributes dec` | **refused**, exit 1: same text, with `type is Decimal128(10, 2)` | – | – | – | – | – | message |
| (e) 20,000 rows, ids shuffled, 10 row groups | whole, `--attributes i64,s` | exported, **3 partitions** (7841 / 7825 / 4334 rows) | 20000 → 20000 | 0 / 0 / 0 | 0 of 40,000 | bit-exact | verified true | yes: `ordering: identity-ascending`, partition rule in `format` |
| (f) control | `--bbox` cutting through polygons (2600015,1200015,2600095,1200095) | exported | 9 boxes meet it, 1 wholly inside → **9** | 0 / 0 / 0 | 0 | bit-exact | verified true | yes: `filter.kind: covering-bbox-intersects` plus the box |
| (f) control | box touching 4 polygons at their corners only | exported | 4 → **4** | 0 / 0 / 0 | 0 | bit-exact | verified true | yes (same rule) |
| (f) control | box touching 2 polygons along an edge only | exported | 2 → **2** | 0 / 0 / 0 | 0 | bit-exact | verified true | yes |
| (f) control | box that selects nothing | exported, exit 0: **0 partitions**, `data.rows: 0`, empty `data/` | 0 → 0 | – | – | – | verified true | yes (`rows: 0`) |
| (f) control | whole | exported | 1000 → 1000 | 0 / 0 / 0 | 0 | bit-exact | verified true | yes: `filter.kind: whole-file` |
| (g) 20 polygons, 1–2 holes, full-precision float64 vertices, clockwise shells on odd rows | whole | exported | 20 → 20 | 0 / 0 / 0 | – | **bit-exact, max diff 0**; same ring count, ring order, vertex order and orientation; no ring added or reversed | verified true | yes |

**Notes on the cases**
- **(b) attributes:** all of these came through bit for bit:
  - NULLs in every attribute column, and `''` beside NULL;
  - characters outside the basic plane (U+1F600, U+1D11E, U+20000) and a combining sequence;
  - a 100,000-character string;
  - NaN, -0.0, ±inf, 5e-324 and the largest float64;
  - the int64 minimum and maximum.
- **(c) ids on the page:** I ran the viewer's own `parseManifest` and `decodePartition` (`renderer/bundle-viewer/src/manifest.ts`, `src/partition.ts`) under Node, without a browser. Every id beyond 2^53 kept its value as a `bigint`; the ids are a `BigUint64Array` (`src/partition.ts:48`). The int64 attribute beyond ±2^53 also kept its value: it is shown through `bigint.toString()` (`src/partition.ts:76`). For example, id 9007199254740993 came out as "9007199254740993" and `big` −9223372036854775808 as "-9223372036854775808".
- **(d) timestamp zone:** my writer was given `tz=Europe/Zurich`, but the engine's message names `"UTC"`. I did not look into which layer changed it. Nothing was exported.
- **(e) partition size:** a partition is cut at **1 MiB** (`PUBLISH_PARTITION_TARGET_BYTES`, `engine/src/stream.rs:131`) or at **8,192 rows** (`PUBLISH_PARTITION_ROWS`, `engine/src/stream.rs:171`), whichever comes first, "cut-before-append". The manifest states all three values (`kernel/src/publish/mod.rs:1304-1306`). Here the byte limit was reached first.
- **(f) which rows are in:** a row is in when its **stored covering box intersects the box, edges and corners included**. It is not required to lie wholly inside. The test is `feature.xmin <= view.xmax AND feature.xmax >= view.xmin …` (`engine/src/stream.rs:1626`, `:1816`). The manifest records the rule as `covering-bbox-intersects` (`kernel/src/bundle/mod.rs:462`).

## Step 4: the control exported twice (run)
`diff -r` and per-file sha256 agree on every file except **`build-info.json`**. That file differs only in `started_at`, `finished_at`, `build_millis` and `content_hash_millis`. The manifest, partition, style and viewer files are byte-identical.

`build-info.json` is not listed in the manifest's hashes, and its own note says it is "excluded from the determinism assertion". This matches `kernel/tests/publish.rs:391`.

Anyone who compares bundles by hash must leave `build-info.json` out, or hash the manifest alone. The manifest lists every other file's hash.

## Differences the bundle does not state

1. **Columns not requested are dropped and not named.**
   - **What happens:** the command-line tool carries no attribute column unless `--attributes` names it. The default is an empty list (`kernel/src/bin/publish-bundle.rs:240`). In the bundles from source (a) without the flag and source (d) without the flag, the source's other columns are named nowhere in the manifest; I searched its text for each name. The manifest's `schema` and `projection` list only what is carried.
   - **Covered in KNOWN-LIMITATIONS?** Partly. Item 59 says this for the app (at most one column, the one Colour by uses). I found no item about the command-line tool.
2. **The id type changes from Int64 to UInt64.**
   - **What happens:** the values are unchanged, and the manifest `schema` says `id: UInt64`. Nothing records that the source held Int64. The engine stores ids as u64; its own refusal text says so (`engine/src/dataset.rs:2187`).
   - **Covered in KNOWN-LIMITATIONS?** Item 3 says identity "widens into u64".
3. **The page shows -0.0 as "0".**
   - **What happens:** the bundle holds -0.0 exactly. The page's display function makes the string with `String(v)`, which drops the sign (`renderer/bundle-viewer/src/partition.ts:77`). I saw this in Node, not in a browser.
   - **Covered in KNOWN-LIMITATIONS?** I found no item.
4. **Refusals print no code.**
   - **What happens:** the tool prints only `[publish] {e}` and exits with status 1 (`kernel/src/bin/publish-bundle.rs:182`). The attribute refusals are wrapped as code `publish.engine` (`kernel/src/publish/error.rs:302`), but that code is not printed. The negative-id refusal comes from `Dataset::open` (`publish-bundle.rs:529`), before any publish code runs, so it has no publish code at all.
   - **Covered in KNOWN-LIMITATIONS?** Not as an item I read.

## Not covered
- The app and its "Export interactive map…" path were not run; only `publish-bundle` was.
- The viewer page was not run in a browser; only its decoding modules ran under Node.
- No source had null geometries or wrong covering boxes (item 90 covers those).
- The ten row groups in (e) changed nothing I could see.

## Commands I ran
```
git clone https://github.com/<owner>/spatial-ide /spatial-ide   # HEAD fa36dc4
cd /spatial-ide && cargo build --release -p spatial-kernel --bins
cargo build --release -p spatial-kernel --example verify-bundle
pip install pyarrow shapely ; (cd renderer/bundle-viewer && npm ci --no-audit --no-fund)
python3 /work/gen_sources.py /work/src /spatial-ide/engine/tests/data/epsg2056.projjson
bash /work/run_all.sh
bash /work/compare_all.sh
cd /spatial-ide/renderer/bundle-viewer && cp /work/viewer_decode.mjs probe_viewer_decode.tmp.mjs \
  && node probe_viewer_decode.tmp.mjs /work/out/c1_whole big && node probe_viewer_decode.tmp.mjs /work/out/b_whole \
  && rm probe_viewer_decode.tmp.mjs
diff -r /work/out/a_whole /work/out/a_whole_twice
```
I pushed nothing and opened nothing. The audit log was kept in the sandbox (`SPATIAL_IDE_AUDIT_LOG=/work/logs/audit.jsonl`). The scripts and every comparison, verifier and refusal log are also in `/mnt/session/outputs/` (logs under `logs/`).

=== FILE: gen_sources.py ===
#!/usr/bin/env python3
"""Make GeoParquet sources for the export probe. Writer: pyarrow.parquet.write_table (pyarrow version printed).
Usage: python3 gen_sources.py <outdir> <projjson path>
"""
import json, math, struct, sys, os, random, datetime, decimal
import pyarrow as pa, pyarrow.parquet as pq

OUT = sys.argv[1]; PROJ = json.load(open(sys.argv[2]))
os.makedirs(OUT, exist_ok=True)
E0, N0 = 2_600_000.0, 1_200_000.0   # engine/src/fixture.rs:67-68
CELL, SIDE = 40.0, 30.0

def wkb_polygon(rings):
    b = bytearray(struct.pack('<BII', 1, 3, len(rings)))
    for r in rings:
        b += struct.pack('<I', len(r))
        for x, y in r:
            b += struct.pack('<dd', x, y)
    return bytes(b)

def square(x0, y0, s):
    return [(x0, y0), (x0 + s, y0), (x0 + s, y0 + s), (x0, y0 + s), (x0, y0)]

def cell_rings(k, cols=40):
    cx, cy = k % cols, k // cols
    return [square(E0 + cx * CELL, N0 + cy * CELL, SIDE)]

def bbox_of(rings):
    xs = [p[0] for r in rings for p in r]; ys = [p[1] for r in rings for p in r]
    return {'xmin': min(xs), 'ymin': min(ys), 'xmax': max(xs), 'ymax': max(ys)}

BBOX_T = pa.struct([('xmin', pa.float64()), ('ymin', pa.float64()), ('xmax', pa.float64()), ('ymax', pa.float64())])

def write(name, ids, ringsets, attrs, row_group_size=None):
    """attrs: list of (name, pa.Array)"""
    cols = [pa.array(ids, pa.int64()), pa.array([bbox_of(r) for r in ringsets], BBOX_T)]
    names = ['id', 'bbox']
    for n, a in attrs:
        cols.append(a); names.append(n)
    cols.append(pa.array([wkb_polygon(r) for r in ringsets], pa.binary())); names.append('geometry')
    xs = [p[0] for rs in ringsets for r in rs for p in r]; ys = [p[1] for rs in ringsets for r in rs for p in r]
    geo = {'version': '1.1.0', 'primary_column': 'geometry', 'columns': {'geometry': {
        'encoding': 'WKB', 'geometry_types': ['Polygon'], 'crs': PROJ,
        'covering': {'bbox': {'xmin': ['bbox', 'xmin'], 'ymin': ['bbox', 'ymin'], 'xmax': ['bbox', 'xmax'], 'ymax': ['bbox', 'ymax']}},
        'bbox': [min(xs), min(ys), max(xs), max(ys)]}}}
    schema = pa.schema([pa.field(n, c.type, nullable=(n not in ('id', 'bbox', 'geometry'))) for n, c in zip(names, cols)],
                       metadata={b'geo': json.dumps(geo).encode()})
    t = pa.Table.from_arrays(cols, schema=schema)
    path = os.path.join(OUT, name + '.parquet')
    pq.write_table(t, path, row_group_size=row_group_size or len(ids), compression='snappy')
    print(name, len(ids), 'rows', pq.ParquetFile(path).metadata.num_row_groups, 'row groups', path)

# (a) control: 1000 rows; int64, float64, utf8, bool
n = 1000
write('a_control', list(range(1, n + 1)), [cell_rings(k) for k in range(n)], [
    ('i64', pa.array([k * 7 - 3000 for k in range(n)], pa.int64())),
    ('f64', pa.array([k / 7.0 for k in range(n)], pa.float64())),
    ('s', pa.array(['v%04d' % k for k in range(n)], pa.string())),
    ('b', pa.array([k % 2 == 0 for k in range(n)], pa.bool_())),
])

# (b) attributes: NULLs in every attribute column; '' beside NULL; astral chars; ~100 kB string; NaN, -0.0
big = ('abcdefghij' * 10_000)  # 100,000 chars, ASCII, no credential words
s_vals = [None, '', 'plain', '\U0001F600 grin', '\U0001D11E clef \U00020000', big, None, '', 'z', 'e\u0301']
f_vals = [None, float('nan'), -0.0, 0.0, float('inf'), float('-inf'), 5e-324, 1.7976931348623157e308, None, 0.1]
i_vals = [None, 0, -1, 2**31, None, -2**63, 2**63 - 1, 1, None, 42]
b_vals = [None, True, False, None, True, False, None, True, False, None]
nb = len(s_vals)
write('b_attrs', list(range(1, nb + 1)), [cell_rings(k) for k in range(nb)], [
    ('i64', pa.array(i_vals, pa.int64())), ('f64', pa.array(f_vals, pa.float64())),
    ('s', pa.array(s_vals, pa.string())), ('b', pa.array(b_vals, pa.bool_())),
])

# (c1) ids: zero, near int64 max, beyond 2^53; an int64 attribute beyond 2^53
c_ids = [0, 1, 2**53 - 1, 2**53, 2**53 + 1, 2**53 + 3, 2**62 + 1, 2**63 - 2, 2**63 - 1, 123456789012345678]
c_attr = [2**53 + 1, -(2**53) - 1, 2**63 - 1, -2**63, 9007199254740993, 0, 1, -1, 2**60 + 7, 123456789012345679]
write('c1_ids', c_ids, [cell_rings(k) for k in range(len(c_ids))], [('big', pa.array(c_attr, pa.int64()))])
# (c2) ids: a negative id among ordinary ones
write('c2_negative_id', [5, -1, 7], [cell_rings(k) for k in range(3)], [])

# (d) types beyond the basic ones
nd = 5
write('d_types', list(range(1, nd + 1)), [cell_rings(k) for k in range(nd)], [
    ('d', pa.array([datetime.date(2020, 1, 1) + datetime.timedelta(days=k) for k in range(nd)], pa.date32())),
    ('ts', pa.array([datetime.datetime(2021, 6, 1, 12, 0, k, tzinfo=datetime.timezone.utc) for k in range(nd)], pa.timestamp('us', tz='Europe/Zurich'))),
    ('dec', pa.array([decimal.Decimal('1234.56') + k for k in range(nd)], pa.decimal128(10, 2))),
    ('s', pa.array(['x%d' % k for k in range(nd)], pa.string())),
])

# (e) order & layout: 20,000 rows, ids shuffled, 10 row groups of 2,000
ne = 20_000
rng = random.Random(20261218)
e_ids = rng.sample(range(1, 10_000_000), ne)
write('e_order', e_ids, [cell_rings(k, cols=200) for k in range(ne)], [
    ('i64', pa.array([i * 3 for i in e_ids], pa.int64())), ('s', pa.array(['r%d' % i for i in e_ids], pa.string()))],
    row_group_size=ne // 10)

# (g) geometry: holes, full-precision coordinates, clockwise exterior, a hole wound the same way as the shell
def fullprec(v, k):
    # a float64 whose low mantissa bits are all used
    return v + (k * 0.1234567890123456789) + math.pi * 1e-7
g_rings = []
for k in range(20):
    x0, y0 = E0 + k * 100, N0
    sh = [(fullprec(x0, 1), fullprec(y0, 2)), (fullprec(x0 + 80, 3), fullprec(y0, 4)), (fullprec(x0 + 80, 5), fullprec(y0 + 80, 6)),
          (fullprec(x0, 7), fullprec(y0 + 80, 8))]
    sh.append(sh[0])
    if k % 2 == 1:
        sh = sh[::-1]                       # clockwise exterior on odd rows
    hole = [(x0 + 20.000000000000004, y0 + 20.1), (x0 + 20.000000000000004, y0 + 40.3), (x0 + 40.70000000000001, y0 + 40.3), (x0 + 40.70000000000001, y0 + 20.1)]
    hole.append(hole[0])
    rings = [sh, hole]
    if k % 3 == 0:
        h2 = [(x0 + 50.5, y0 + 50.5), (x0 + 60.25, y0 + 50.5), (x0 + 60.25, y0 + 60.125), (x0 + 50.5, y0 + 60.125)]
        h2.append(h2[0]); rings.append(h2)
    g_rings.append(rings)
write('g_geometry', list(range(1, 21)), g_rings, [])
print('pyarrow', pa.__version__)
=== END ===

=== FILE: compare.py ===
#!/usr/bin/env python3
"""Read a published bundle off disk with this script's own reader (manifest.json + data/part-NNNNN.arrows,
each an Arrow IPC *stream*, decoded with pyarrow.ipc -- not the repository's reader) and compare it with
its GeoParquet source by identity, row by row.
Usage: python3 compare.py <source.parquet> <bundle dir> [--attrs a,b] [--bbox xmin,ymin,xmax,ymax]
Prints one JSON object.
"""
import sys, json, struct, hashlib, math, os
import pyarrow as pa, pyarrow.parquet as pq, pyarrow.ipc as ipc

args = sys.argv[1:]
src, bdir = args[0], args[1]
attrs, bbox = [], None
if '--attrs' in args: attrs = [a for a in args[args.index('--attrs') + 1].split(',') if a]
if '--bbox' in args: bbox = [float(v) for v in args[args.index('--bbox') + 1].split(',')]

def parse_wkb(b):
    bo = b[0]; e = '<' if bo == 1 else '>'
    (t,) = struct.unpack(e + 'I', b[1:5]); assert t == 3, t
    (nr,) = struct.unpack(e + 'I', b[5:9]); o = 9; rings = []
    for _ in range(nr):
        (n,) = struct.unpack(e + 'I', b[o:o + 4]); o += 4
        r = [struct.unpack(e + 'dd', b[o + 16 * i:o + 16 * i + 16]) for i in range(n)]; o += 16 * n
        rings.append(r)
    return rings

def bits(v):
    return None if v is None else struct.pack('<d', v).hex()

def same(a, b):
    if a is None or b is None: return a is None and b is None
    if isinstance(a, float) and isinstance(b, float): return bits(a) == bits(b)
    return type(a) == type(b) and a == b

# ---- source
t = pq.read_table(src)
srows = {}
for r in t.to_pylist():
    srows[r['id']] = r
src_cols = t.schema.names

def intersects(bb, q):  # inclusive, on the stored covering box
    return bb['xmin'] <= q[2] and bb['xmax'] >= q[0] and bb['ymin'] <= q[3] and bb['ymax'] >= q[1]
def inside(bb, q):
    return bb['xmin'] >= q[0] and bb['xmax'] <= q[2] and bb['ymin'] >= q[1] and bb['ymax'] <= q[3]
if bbox:
    expected = {i for i, r in srows.items() if intersects(r['bbox'], bbox)}
    wholly = {i for i, r in srows.items() if inside(r['bbox'], bbox)}
else:
    expected = set(srows); wholly = set(srows)

# ---- bundle
man_txt = open(os.path.join(bdir, 'manifest.json'), encoding='utf-8').read()
man = json.loads(man_txt)
parts = man['data']['partitions']   # kernel/src/publish/mod.rs build_manifest: data.partitions[]
out = {'source': os.path.basename(src), 'bundle': bdir, 'bbox': bbox, 'attrs_requested': attrs,
       'manifest_rows': man['data']['rows'], 'manifest_filter': man['operation'].get('filter'), 'manifest_ordering': man['operation'].get('ordering'), 'manifest_schema': [c['name'] + ':' + c['arrow_type'] for c in man['schema']], 'partitions': len(parts), 'hash_mismatch': [], 'part_rows': []}
seen = {}; dup = []; brows = {}; schemas = set(); envelopes = []
for p in parts:
    raw = open(os.path.join(bdir, p['path']), 'rb').read()
    h = hashlib.sha256(raw).hexdigest()
    if not str(p.get('content_hash', '')).endswith(h) or p.get('bytes') != len(raw):
        out['hash_mismatch'].append(p['path'])
    rd = ipc.open_stream(pa.BufferReader(raw))
    tb = rd.read_all()
    schemas.add(str(tb.schema.remove_metadata()))
    md = {k.decode(): v.decode() for k, v in (tb.schema.metadata or {}).items()}
    envelopes.append(md)
    out['part_rows'].append([p['path'], p.get('rows'), tb.num_rows, tb.num_columns, len(rd.schema.names)])
    for r in tb.to_pylist():
        i = r['id']
        if i in seen: dup.append([i, seen[i], p['path']])
        seen[i] = p['path']; brows[i] = r
out['bundle_schema'] = sorted(schemas)
out['envelope_keys_part0'] = envelopes[0] if envelopes else None
bcols = [c for c in (tb.schema.names if parts else [])]
geomcol = [c for c in bcols if c not in ('id',) + tuple(attrs)]
out['bundle_columns'] = bcols
out['source_columns'] = src_cols
left_out = [c for c in src_cols if c not in bcols and c != 'bbox']
out['left_out'] = left_out
out['left_out_named_in_manifest'] = {c: ('"%s"' % c) in man_txt for c in left_out}
out['rows_source_total'] = len(srows); out['rows_source_in_scope'] = len(expected)
out['rows_wholly_inside'] = len(wholly); out['rows_bundle'] = len(brows)
out['ids_missing'] = sorted(expected - set(brows))[:20]; out['n_missing'] = len(expected - set(brows))
out['ids_extra'] = sorted(set(brows) - expected)[:20]; out['n_extra'] = len(set(brows) - expected)
out['ids_dup'] = dup[:20]
# order within the bundle
order = [i for p in out['part_rows'] for i in []]
# values
changed = []
for i in sorted(set(brows) & expected):
    s, b = srows[i], brows[i]
    for a in attrs:
        if a not in b: changed.append([i, a, 'column absent']); continue
        if not same(s[a], b[a]):
            sv, bv = s[a], b[a]
            changed.append([i, a, repr(sv)[:80] + (' bits=' + bits(sv) if isinstance(sv, float) else ''),
                            repr(bv)[:80] + (' bits=' + bits(bv) if isinstance(bv, float) else '')])
out['values_changed'] = changed[:30]; out['n_values_changed'] = len(changed)
# geometry
gdiff = 0.0; gnotexact = []; gshape = []
gname = geomcol[0] if geomcol else None
for i in sorted(set(brows) & expected):
    sr = parse_wkb(srows[i]['geometry'])
    g = brows[i][gname]
    br = [[(c['x'], c['y']) if isinstance(c, dict) else (c[0], c[1]) for c in ring] for ring in g]
    if len(sr) != len(br) or any(len(a) != len(b) for a, b in zip(sr, br)):
        gshape.append([i, [len(r) for r in sr], [len(r) for r in br]]); continue
    exact = True
    for ra, rb in zip(sr, br):
        for (x1, y1), (x2, y2) in zip(ra, rb):
            if bits(x1) != bits(x2) or bits(y1) != bits(y2):
                exact = False; gdiff = max(gdiff, abs(x1 - x2), abs(y1 - y2))
    if not exact: gnotexact.append(i)
out['geometry_column'] = gname
out['geom_shape_diff'] = gshape[:10]; out['n_geom_shape_diff'] = len(gshape)
out['geom_not_bit_exact'] = gnotexact[:20]; out['n_geom_not_bit_exact'] = len(gnotexact)
out['geom_max_abs_diff'] = gdiff
# bundle id order (in partition order)
ids_in_order = []
for p in parts:
    raw = open(os.path.join(bdir, p['path']), 'rb').read()
    ids_in_order += ipc.open_stream(pa.BufferReader(raw)).read_all().column('id').to_pylist()
out['bundle_ids_ascending'] = ids_in_order == sorted(ids_in_order)
out['id_type_in_bundle'] = str(tb.schema.field('id').type) if parts else None
print(json.dumps(out, indent=1, default=str))
=== END ===

=== FILE: run_all.sh ===
#!/usr/bin/env bash
# Drive publish-bundle over every source and case; then this probe's reader (compare.py) and the
# repository's verifier (kernel/examples/verify-bundle.rs) over each bundle written.
set -u
REPO=/spatial-ide; W=/work; BIN=$REPO/target/release/publish-bundle; VER=$REPO/target/release/examples/verify-bundle
mkdir -p $W/viewer $W/out $W/logs
printf '<!doctype html><title>t</title>' > $W/viewer/index.html
printf 'export const ok = 1;\n' > $W/viewer/app.js
printf 'stub notice\n' > $W/viewer/NOTICE.txt
cat > $W/style.json <<'EOF'
{"style_version":1,"layer":{"geometry":"polygon","fill_color":{"literal":"#aa3333"},"fill_opacity":{"literal":0.8},"outline_color":{"literal":"#202020"},"outline_width":{"literal":1.0}}}
EOF
export SPATIAL_IDE_AUDIT_LOG=$W/logs/audit.jsonl
run() { # name source [extra args...]
  local name=$1 src=$2; shift 2
  rm -rf $W/out/$name
  $BIN --data $W/src/$src.parquet --style $W/style.json --viewer $W/viewer --out $W/out/$name \
    --viewer-program "Spatial IDE bundle viewer" --viewer-copyright "Copyright (C) 2026 the Spatial IDE contributors" \
    --viewer-license AGPL-3.0-or-later --viewer-notice NOTICE.txt --corresponding-source-url https://example.invalid/spatial-ide \
    --approve $name "$@" > $W/logs/$name.out 2> $W/logs/$name.err
  echo "$name exit=$?" | tee $W/logs/$name.exit
}
C="i64,f64,s,b"
run a_whole a_control --attributes $C
run a_whole_twice a_control --attributes $C
run a_noattrs a_control
run b_whole b_attrs --attributes i64,f64,s,b
run c1_whole c1_ids --attributes big
run c2_whole c2_negative_id
run d_none d_types
run d_date d_types --attributes d
run d_ts d_types --attributes ts
run d_dec d_types --attributes dec
run e_whole e_order --attributes i64,s
run g_whole g_geometry
# scope, on the control grid (cells 40 m apart, squares 30 m wide, from 2600000,1200000)
run f_cut a_control --attributes $C --bbox 2600015,1200015,2600095,1200095
run f_touch a_control --attributes $C --bbox 2600030,1200030,2600040,1200040
run f_touch_edge a_control --attributes $C --bbox 2600030,1200005,2600040,1200025
run f_empty a_control --attributes $C --bbox 2590000,1190000,2590010,1190010
run f_whole a_control --attributes $C
=== END ===

=== FILE: compare_all.sh ===
#!/usr/bin/env bash
# This probe's reader over each bundle, then the repository's verifier.
W=/work; VER=/spatial-ide/target/release/examples/verify-bundle; C=i64,f64,s,b
cmp() { local name=$1 src=$2; shift 2; python3 $W/compare.py $W/src/$src.parquet $W/out/$name "$@" > $W/logs/$name.cmp.json 2> $W/logs/$name.cmp.err; echo "$name compare exit=$?";
  $VER --bundle $W/out/$name > $W/logs/$name.ver 2>&1; echo "$name verifier exit=$?"; }
cmp a_whole a_control --attrs $C
cmp a_whole_twice a_control --attrs $C
cmp a_noattrs a_control
cmp b_whole b_attrs --attrs $C
cmp c1_whole c1_ids --attrs big
cmp d_none d_types
cmp e_whole e_order --attrs i64,s
cmp g_whole g_geometry
cmp f_cut a_control --attrs $C --bbox 2600015,1200015,2600095,1200095
cmp f_touch a_control --attrs $C --bbox 2600030,1200030,2600040,1200040
cmp f_touch_edge a_control --attrs $C --bbox 2600030,1200005,2600040,1200025
cmp f_empty a_control --attrs $C --bbox 2590000,1190000,2590010,1190010
cmp f_whole a_control --attrs $C
=== END ===

=== FILE: viewer_decode.mjs ===
// Run the bundle viewer's own decoding modules (renderer/bundle-viewer/src/manifest.ts parseManifest,
// src/partition.ts decodePartition) under Node, on a bundle on disk, and print what the page would hold.
// Usage (from renderer/bundle-viewer): node /work/viewer_decode.mjs <bundle dir> [matchColumn]
import { readFileSync, mkdtempSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { pathToFileURL } from 'node:url';
import { build } from 'esbuild';
const entry = join(mkdtempSync(join(tmpdir(), 'vd-')), 'entry.mjs');
const { writeFileSync } = await import('node:fs');
const src = process.cwd() + '/src';
writeFileSync(entry, "export { decodePartition } from '" + src + "/partition.ts'; export { parseManifest } from '" + src + "/manifest.ts';\n");
const outfile = entry.replace('entry.mjs', 'mod.mjs');
await build({ entryPoints: [entry], bundle: true, format: 'esm', target: 'es2022', outfile, logLevel: 'silent', nodePaths: [process.cwd() + '/node_modules'] });
const { decodePartition, parseManifest } = await import(pathToFileURL(outfile).href);
const dir = process.argv[2];
const match = process.argv[3] ?? null;
const manifest = parseManifest(readFileSync(join(dir, 'manifest.json'), 'utf8'));
const out = [];
manifest.partitions.forEach((asset, i) => {
  const bytes = new Uint8Array(readFileSync(join(dir, asset.path)));
  const p = decodePartition(asset, i, bytes, manifest, () => 0, match);
  for (let k = 0; k < p.features; k++) {
    const row = { id: p.ids[k].toString(), idType: typeof p.ids[k] };
    for (const a of p.attributes) row[a.name] = a.values[k] === null ? null : (a.values[k].length > 60 ? a.values[k].slice(0, 30) + '...(' + a.values[k].length + ' chars)' : a.values[k]);
    out.push(row);
  }
});
console.log(JSON.stringify({ attributeColumns: manifest.attributeColumns, rows: out }, null, 1));
=== END ===