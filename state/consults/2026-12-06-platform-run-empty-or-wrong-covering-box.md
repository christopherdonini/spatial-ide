**A lead, not gate evidence:** by the human's message before block (vi), item 2, these reports are filed as consults when they are there, and no merge, gate or build waits for them; by the advisor's ruling ADV-2026-12-06-09, item 1, each is a lead.
*Custodian's filing note (2026-12-06): a Claude Platform session's report, filed under the human's message (`state/directives/2026-12-06-the-humans-message-before-block-vi-the-builds-and-fixtures-six-more-platform-runs-and-lab-leads.md`, item 2) and ADV-2026-12-06-09, item 1 (`state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-09-the-humans-six-platform-reports-of-2026-12-06-five-read-and-placed-the-sixth-read-later.md`); a reading and not Authority. It was read for a personal matter before filing (ADV-2026-11-26-07) by a script's screen for the kinds that ruling names and for names, accounts and paths, with every line the screen flagged read; none was a personal matter. Provenance: the human's advisory folder for this project, `PLATFORM-RUNS-2026-12-06/RUN-EMPTY-OR-WRONG-COVERING-BOX-2026-12-06.md` (23203 bytes, sha256 1e38606df7a31b62f3f5ea87abd08e209e5426d6f87bcc1332d30c7be2e11d2e; modified 2026-12-06T01:22:07Z), named in that folder's INDEX.md (2866 bytes, sha256 c9d08a588b1b567018fbbfea967705fef9bf448d9c94873c707dad1fb5f7c19f) as run 2: session sesn_016a2UBNbuQwupGcxzpBmBQ3, agent spatial-ide-flake-hunter (claude-opus-5-5, effort high), US$ 1.82, 808 s active, ended on end_turn. Main was at 4c949646 and release/v0.2 at 7402b645 when the runs started (INDEX.md); the commits it read are those its own first lines name. The file's own provenance paragraph comes first under its title; below the rule the file is unchanged, byte for byte, but for one span: in its line 102 the repository owner's account name is written `<owner>`, as this repository's records mask it; the size and sha256 above are of the file as received. The advisor has read it whole and graded the fault it reports (ADV-2026-12-06-09, item 3); this project's own probe is the form's evidence, and this run is the method's lead. Its 17 rooted path:line cites all hold on main by my script's count, by line bounds; what they point to on main may differ from the commits it read.*

---

# Run in a sandbox: rows with an empty or wrong covering box, 2026-12-06 (Cowork chat)

Provenance. An independent agent on the Claude Platform (claude-opus-5-5, effort high; agent `spatial-ide-flake-hunter` version 1, system prompt replaced for the session (SYSTEM-OVERRIDE-RUN in REQUESTS.md); this run alone could build and run code, in its own cloud sandbox) cloned the public repository in a fresh cloud sandbox and worked at the commits its first lines name (main was 4c949646 when the run started). It changed nothing outside its sandbox, pushed nothing, opened nothing. The Cowork chat started the session (sesn_016a2UBNbuQwupGcxzpBmBQ3) through the platform API at 2026-12-06T00:34Z at the human's request and fetched the agent's final message verbatim; nothing below the rule is edited. The session ended on `end_turn`: cost US$1.82 of a US$10.00 limit, 808 active seconds, 2 agent message(s) of which the last is filed. The request is in `REQUESTS.md` (run 2). The report below the rule: 22055 bytes, sha256 f520149134ff77ecb1473b63f1bbc5892f9cbc5f51ed477f4c35e9a37ab5834b. It is a reading and a lead, not a gate and not a ruling.

---

I checked out commit `4c949646322a764027067607f58af2e5a981dc32` (head of `main`, 2026-12-05 20:02:52 +0100).

# Covering lead: settled by running it

**The lead holds for both cases.** In every case below the file opens, the boxed query loses the damaged rows, the stream still ends as a normal completion, and nothing the kernel returns says rows were left out.

- **(b) covering NULL:** a box that contains every geometry delivered 900 of 1,000 rows. All 100 rows with a NULL covering were missing.
- **(c) covering moved away:** the same box also delivered 900. All 100 moved rows were missing.
- **(c) covering shrunk inward:** the full box delivered all 1,000. A thin box that touches the polygons but not their shrunk coverings lost them: 36 of 40 delivered, all 4 damaged rows in that area missing.
- **Query with no box:** delivered all 1,000 rows for every file.

Everything below marked "ran" was run in my sandbox, and both runs gave the same output. Everything marked "read" was read in the source at the commit above.

## What I ran

- **Build (ran):** `cargo build -p spatial-kernel --lib` finished, including the bundled DuckDB. The scratch kernel test then compiled and ran.
- **Files (ran).** The in-tree fixture writer cannot write a NULL covering: its bbox fields are declared non-nullable (`engine/src/fixture.rs:817-824`), and `GeometryMode::RowsWithBounds` takes plain `[f64; 4]` values (`engine/src/fixture.rs:508-514`). It *can* write a wrong covering, because it writes bounds "as given; they are not checked against the rows". So I used two writers:
  - **Python with pyarrow 26.0.1 (main set):** `int64` `id`, WKB polygons, the EPSG:2056 PROJJSON from `engine/tests/data/epsg2056.projjson`, and a covering pointing at the `bbox` struct. Files:
    - `a-control`
    - `b-null-struct`: the whole bbox value NULL
    - `b2-null-fields`: the struct present, all four fields NULL
    - `c-moved`: covering moved 1,000,000 m east
    - `c2-shrunk`: covering shrunk 10 m inward on each side
  - **In-tree writer, as a cross-check:** `t-a-control`, `t-c-moved` and `t-c2-shrunk`. Note that their `id` is `UInt64`, not `int64`, because that is what the writer's `NativeUnique` mode produces.
  - The damaged rows are the 100 ids where `id % 10 == 3` (3, 13, 23 … 993). The generator also writes them to `bad_ids.json`.
- **Driving the kernel (ran).** I followed `kernel/tests/typed_terminal_codes.rs:114` (`the_data_plane_terminal_a_real_redeemed_stream_produces_carries_its_typed_code`): `SkpHost::viewport_query` mints a ticket, `EngineSourceFactory::ticket_only` redeems it, and the test drains `BatchSource::next_into` to its terminal. Open and describe follow `kernel/tests/describe_crs_unit.rs:41-63` (`SkpHost::open_dataset` + `SkpHost::describe`).
- **Queries:**
  - "full box": `[E_LO-1000, N_LO-1000, E_LO+10000, N_LO+10000]`, which contains every geometry.
  - "row-0 strip": an extra query, added because a shrunk covering still falls inside the full box. It is a strip across the bottom edge of grid row 0 that touches all 40 of that row's polygons (ids 0–39) and none of the shrunk coverings.

## Results (ran)

All 8 files were **admitted** by `open_dataset`; there were no refusals.

| file | query | rows expected | rows delivered | of the 100, missing | terminal |
|---|---|---|---|---|---|
| a-control | no box | 1000 | 1000 | 0 | completed, no error |
| a-control | full box | 1000 | 1000 | 0 | completed, no error |
| b-null-struct | no box | 1000 | 1000 | 0 | completed, no error |
| b-null-struct | full box | 1000 | **900** | **100** | completed, no error |
| b2-null-fields | no box | 1000 | 1000 | 0 | completed, no error |
| b2-null-fields | full box | 1000 | **900** | **100** | completed, no error |
| c-moved | no box | 1000 | 1000 | 0 | completed, no error |
| c-moved | full box | 1000 | **900** | **100** | completed, no error |
| c2-shrunk | no box | 1000 | 1000 | 0 | completed, no error |
| c2-shrunk | full box | 1000 | 1000 | 0 | completed, no error |
| t-a-control | no box / full box | 1000 | 1000 | 0 | completed, no error |
| t-c-moved | no box | 1000 | 1000 | 0 | completed, no error |
| t-c-moved | full box | 1000 | **900** | **100** | completed, no error |
| t-c2-shrunk | no box / full box | 1000 | 1000 | 0 | completed, no error |
| *row-0 strip, both controls* | strip | 40 | 40 | 0 of 4 | completed, no error |
| *row-0 strip, b, b2, c-moved, c2-shrunk, t-c-moved, t-c2-shrunk* | strip | 40 | **36** | **4 of 4** (3, 13, 23, 33) | completed, no error |

Two more facts from these runs:
- In every lossy run, the missing ids were exactly the damaged ids in the query's area. No other row was missing, and there were no duplicates and no extra rows.
- "Completed, no error" means `next_into` returned `None`, the clean end (`kernel/src/lib.rs:685-688`).

## Where the rows are lost (read)

- **The predicate:** `engine/src/stream.rs:1709`, which is `"{xmin} <= ? AND {xmax} >= ? AND {ymin} <= ? AND {ymax} >= ?"`, built at `engine/src/stream.rs:1706-1714`.
  - The kernel reaches it this way: `kernel/src/lib.rs:280` calls `stream_with_cancel`, which uses `IndexUse::Off` (`engine/src/stream.rs:928`).
  - The values are bound at `engine/src/stream.rs:1815-1825`.
  - A comparison against NULL is not true, so the row is dropped. A covering that does not contain its geometry fails the same test.
  - The same comparison appears on the non-product paths at `engine/src/stream.rs:1608`, `:1626` and `:1681`.
- **Why the open accepts it:** `judge_covering` (`engine/src/dataset.rs:1562-1615`, called at `:443`) checks only that the covering paths resolve. It never looks at values or nullability, and a covering that resolves is kept as usable (`engine/src/dataset.rs:589-593`).

## Could a client find out? (ran, plus read)

No. Nothing in `describe` or in what the kernel returns from a stream lets a client tell.

- **`describe.covering_bbox`** was `true` for every file. It is only `ds.covering().is_some()` (`kernel/src/skp.rs:2072`).
- **Extent** is always "not-established-at-open" (`kernel/src/skp.rs:2075-2078`).
- **Sanity** came back as level `none` for all 8 files, with the reason "no format rule was applied, so nothing about the coordinates was assumed and there is nothing to convict" (ran).
- **The schema's `nullable` flag** read `true` for `bbox` in every file, the controls included, and also for `id` even where the file declares it non-null. So that flag does not tell a NULL covering from a good one (ran).
- **Row counts:** `row_count` (1000) counts the file, not the stream. Under a box, the stream gives the client no count of rows left out (read: `total_batches` returns `None`, `kernel/src/lib.rs:712-714`).

## KNOWN-LIMITATIONS.md

The file is 567 lines and about 266 KB. I read every item's heading, keyword-searched the whole file for covering, null and bbox, and read items 9, 22, 31, 41 and 53 in full. I did not read every line of the long HTML comment blocks word by word.

**No item covers these cases.** Closest:
- **Item 31** (`KNOWN-LIMITATIONS.md:405`) says a boxed stream "reads only the rows whose `covering.bbox` values meet that area". It names a NULL covering only for a row whose geometry is also null. It does not cover a valid geometry with a NULL covering (b), or a covering that does not contain its geometry (c).
- **Item 9** (`:118-123`) covers a covering that is missing or names a column the file does not have.
- **Item 22** (`:315-322`) covers what the sanity check can and cannot show; it does not compare coverings with geometry.
- `protocol/skp/SKP-V0.md:1112` defines `covering_bbox` by whether the path can be addressed, not by its values.

## Not done

- No format-default-CRS file (where the sanity check would read the covering statistics).
- No row-group-pruned or index paths (they are experimental and not the product path).
- No files with more than one row group.

## Commands I ran

```
git clone https://github.com/<owner>/spatial-ide && cd spatial-ide   # at 4c949646…
pip install pyarrow
cargo build -p spatial-kernel --lib
python3 scratch/gen_covering_fixtures.py "$PWD" "$PWD/target/fixtures/covering-lead"
cargo test -p spatial-kernel --test scratch_covering_lead -- --nocapture
```

Optional: `COVERING_LEAD_DIR=<dir>` points the test at another folder of generated files. I pushed nothing; the two new files exist only in my sandbox clone. Copies are in `/mnt/session/outputs/`, together with `run-output.txt`, which holds the OPEN and RESULT lines of the second run.

=== FILE: scratch/gen_covering_fixtures.py ===
#!/usr/bin/env python3
# Scratch generator for the covering-NULL / covering-wrong lead. Not part of the repository.
# Writes GeoParquet 1.1.0 files with 1,000 square polygons (WKB), a unique int64 `id`,
# the EPSG:2056 PROJJSON the in-tree fixture writer also uses, and a declared covering
# bbox struct column. Usage: python3 gen_covering_fixtures.py <repo-root> <out-dir>
import json, struct, sys, pathlib
import pyarrow as pa
import pyarrow.parquet as pq

repo = pathlib.Path(sys.argv[1])
out = pathlib.Path(sys.argv[2])
out.mkdir(parents=True, exist_ok=True)

E_LO, N_LO, CELL, COLS, N = 2_600_000.0, 1_200_000.0, 40.0, 40, 1000
# The 100 rows each damaged file damages: every id with id % 10 == 3.
BAD = [i for i in range(N) if i % 10 == 3]
assert len(BAD) == 100

def square(i):
    x0 = E_LO + (i % COLS) * CELL
    y0 = N_LO + (i // COLS) * CELL
    return (x0 + 5.0, y0 + 5.0, x0 + 35.0, y0 + 35.0)   # true bounds of polygon i

def wkb_polygon(b):
    xmin, ymin, xmax, ymax = b
    ring = [(xmin, ymin), (xmax, ymin), (xmax, ymax), (xmin, ymax), (xmin, ymin)]
    buf = struct.pack('<BII', 1, 3, 1) + struct.pack('<I', len(ring))
    for x, y in ring:
        buf += struct.pack('<dd', x, y)
    return buf

crs = json.loads((repo / 'engine/tests/data/epsg2056.projjson').read_text())
geo = {
    'version': '1.1.0',
    'primary_column': 'geometry',
    'columns': {'geometry': {
        'encoding': 'WKB',
        'geometry_types': ['Polygon'],
        'crs': crs,
        'covering': {'bbox': {'xmin': ['bbox', 'xmin'], 'ymin': ['bbox', 'ymin'],
                              'xmax': ['bbox', 'xmax'], 'ymax': ['bbox', 'ymax']}},
    }},
}

bbox_type = pa.struct([pa.field(n, pa.float64(), nullable=True) for n in ('xmin', 'ymin', 'xmax', 'ymax')])
schema = pa.schema([
    pa.field('id', pa.int64(), nullable=False),
    pa.field('bbox', bbox_type, nullable=True),
    pa.field('geometry', pa.binary(), nullable=False),
], metadata={b'geo': json.dumps(geo).encode()})

def write(name, covering_of):
    ids = list(range(N))
    geoms = [wkb_polygon(square(i)) for i in ids]
    cov = [covering_of(i) for i in ids]
    # cov entry: None (whole struct NULL) or dict (fields may be None)
    bbox = pa.array(cov, type=bbox_type)
    t = pa.table({'id': pa.array(ids, pa.int64()), 'bbox': bbox, 'geometry': pa.array(geoms, pa.binary())}, schema=schema)
    pq.write_table(t, out / f'{name}.parquet')

def right(i):
    b = square(i); return dict(zip(('xmin', 'ymin', 'xmax', 'ymax'), b))

bad = set(BAD)
write('a-control', right)
# (b) the covering NULL for 100 rows: the whole bbox struct value NULL ...
write('b-null-struct', lambda i: None if i in bad else right(i))
# (b') ... and, as a second shape of the same case, the struct present with all four fields NULL.
write('b2-null-fields', lambda i: dict(xmin=None, ymin=None, xmax=None, ymax=None) if i in bad else right(i))
# (c) present but not covering: moved 1,000,000 m east (outside any box around the data).
def moved(i):
    if i not in bad: return right(i)
    b = square(i); return dict(xmin=b[0] + 1e6, ymin=b[1], xmax=b[2] + 1e6, ymax=b[3])
write('c-moved', moved)
# (c') present but not covering: shrunk inward 10 m on every side (still inside the polygon).
def shrunk(i):
    if i not in bad: return right(i)
    b = square(i); return dict(xmin=b[0] + 10, ymin=b[1] + 10, xmax=b[2] - 10, ymax=b[3] - 10)
write('c2-shrunk', shrunk)

(out / 'bad_ids.json').write_text(json.dumps(BAD))
print('wrote', sorted(p.name for p in out.iterdir()))
print('bad ids', len(BAD), BAD[:5], '...', BAD[-3:])
=== END ===

=== FILE: kernel/tests/scratch_covering_lead.rs ===
// SPDX-License-Identifier: AGPL-3.0-or-later
// Scratch test for the covering-NULL / covering-wrong lead (2026-12-05). Not for merge.
//
// Pattern followed: kernel/tests/typed_terminal_codes.rs
// (`the_data_plane_terminal_a_real_redeemed_stream_produces_carries_its_typed_code`):
// `SkpHost::viewport_query` mints a ticket, `EngineSourceFactory::ticket_only` redeems it through
// `SourceFactory::create`, and the terminal is read off the `dyn BatchSource` the data plane drains.
// The open and describe follow kernel/tests/describe_crs_unit.rs (`SkpHost::open_dataset` +
// `SkpHost::describe`). It asserts nothing: it prints what happened, one line per (file, query).
//
// Inputs: the Python-written files in $COVERING_LEAD_DIR (default ../target/fixtures/covering-lead),
// written by scratch/gen_covering_fixtures.py, plus three files this test writes itself through the
// in-tree fixture writer (GeometryMode::RowsWithBounds), which can carry a wrong covering but cannot
// carry a NULL one (its bbox fields are declared non-nullable, fixture.rs bbox_fields()).

mod watch_support;

use std::collections::BTreeSet;
use std::path::PathBuf;
use std::sync::Arc;

use arrow::array::{Array, Int64Array, UInt64Array};
use spatial_data_plane::transport::{OpenRequest, SourceFactory};
use spatial_engine::fixture::{write_geoparquet, FixtureSpec, GeometryMode, E_LO, N_LO};
use spatial_engine::wkb::encode_polygon;
use spatial_kernel::skp::{session_end_channel, SkpHost, StreamRegistry};
use spatial_kernel::{Catalog, EngineSourceFactory, OPERATION};
use spatial_skp::v0::{
    Bbox, DescribeRequest, HexF64, OpenDatasetRequest, ViewportQueryRequest, SKP_VERSION,
};

const N: u64 = 1000;
const COLS: u64 = 40;
const CELL: f64 = 40.0;

fn square(i: u64) -> [f64; 4] {
    let x0 = E_LO + (i % COLS) as f64 * CELL;
    let y0 = N_LO + (i / COLS) as f64 * CELL;
    [x0 + 5.0, y0 + 5.0, x0 + 35.0, y0 + 35.0]
}

fn ring(b: [f64; 4]) -> Vec<[f64; 2]> {
    vec![[b[0], b[1]], [b[2], b[1]], [b[2], b[3]], [b[0], b[3]], [b[0], b[1]]]
}

fn bad_ids() -> Vec<u64> {
    (0..N).filter(|i| i % 10 == 3).collect()
}

fn lead_dir() -> PathBuf {
    std::env::var_os("COVERING_LEAD_DIR").map(PathBuf::from).unwrap_or_else(|| {
        PathBuf::from(env!("CARGO_MANIFEST_DIR")).join("../target/fixtures/covering-lead")
    })
}

/// The in-tree writer's files: id is UInt64 here (IdentityMode::NativeUnique), not Int64.
fn write_in_tree(name: &str, cover: impl Fn(u64) -> [f64; 4]) -> PathBuf {
    let path = lead_dir().join(format!("{name}.parquet"));
    let rows = (0..N).map(|i| (encode_polygon(&[ring(square(i))]), cover(i))).collect();
    write_geoparquet(
        &path,
        &FixtureSpec {
            geometry: GeometryMode::RowsWithBounds(rows),
            with_covering_bbox: true,
            ..Default::default()
        },
    )
    .expect("in-tree fixture writer");
    path
}

fn bbox(b: [f64; 4]) -> Bbox {
    Bbox { xmin: HexF64(b[0]), ymin: HexF64(b[1]), xmax: HexF64(b[2]), ymax: HexF64(b[3]) }
}

fn ids_in(buf: &[u8], out: &mut Vec<u64>) {
    let r = arrow::ipc::reader::StreamReader::try_new(std::io::Cursor::new(buf), None).expect("ipc");
    for b in r {
        let b = b.expect("batch decodes");
        let col = b.column_by_name("id").expect("id column");
        if let Some(a) = col.as_any().downcast_ref::<UInt64Array>() {
            out.extend(a.values().iter().copied());
        } else if let Some(a) = col.as_any().downcast_ref::<Int64Array>() {
            out.extend(a.values().iter().map(|v| *v as u64));
        } else {
            panic!("id column type {:?}", col.data_type());
        }
    }
}

#[test]
fn covering_lead_observation() {
    std::fs::create_dir_all(lead_dir()).unwrap();
    let bad = bad_ids();
    let bad_set: BTreeSet<u64> = bad.iter().copied().collect();

    // In-tree writer files (corroboration of the Python-written ones).
    write_in_tree("t-a-control", square);
    write_in_tree("t-c-moved", |i| {
        let b = square(i);
        if bad_set.contains(&i) { [b[0] + 1e6, b[1], b[2] + 1e6, b[3]] } else { b }
    });
    write_in_tree("t-c2-shrunk", |i| {
        let b = square(i);
        if bad_set.contains(&i) { [b[0] + 10.0, b[1] + 10.0, b[2] - 10.0, b[3] - 10.0] } else { b }
    });

    let files = [
        "a-control", "b-null-struct", "b2-null-fields", "c-moved", "c2-shrunk",
        "t-a-control", "t-c-moved", "t-c2-shrunk",
    ];
    // Queries: (label, bbox, ids the geometry truth puts in the answer).
    let all: BTreeSet<u64> = (0..N).collect();
    let full_box = [E_LO - 1000.0, N_LO - 1000.0, E_LO + 10_000.0, N_LO + 10_000.0];
    // A thin strip through the lower edge band (y 5..6 m into the cell) of grid row 0: it
    // intersects all 40 polygons of row 0 (ids 0..39) and no shrunk covering.
    let strip = [E_LO - 100.0, N_LO + 5.5, E_LO + 1700.0, N_LO + 6.0];
    let row0: BTreeSet<u64> = (0..COLS).collect();
    let queries: Vec<(&str, Option<[f64; 4]>, &BTreeSet<u64>)> =
        vec![("no box", None, &all), ("full box", Some(full_box), &all), ("row-0 strip", Some(strip), &row0)];

    println!("RESULT|file|query|expected|delivered|bad_expected|bad_missing|other_missing|duplicates|terminal");
    for name in files {
        let path = lead_dir().join(format!("{name}.parquet"));
        let catalog = Arc::new(Catalog::new());
        let tickets = StreamRegistry::new();
        let host = SkpHost::new(
            catalog.clone(),
            tickets.clone(),
            watch_support::no_watch_arm(),
            session_end_channel().0,
        );
        let open = host.open_dataset(OpenDatasetRequest {
            skp: SKP_VERSION.to_string(),
            path: path.display().to_string(),
            cancel_key: format!("open-{name}"),
            crs_assertion: None,
            identity: None,
        });
        let open = match open {
            Ok(o) => {
                println!("OPEN|{name}|admitted");
                o
            }
            Err(e) => {
                println!("OPEN|{name}|refused|{}|{}", e.code, e.message);
                continue;
            }
        };
        let d = host
            .describe(DescribeRequest { skp: SKP_VERSION.to_string(), dataset: open.dataset.clone() })
            .expect("describe");
        let bbox_field: Vec<String> = d
            .schema
            .iter()
            .map(|f| format!("{}:{}:nullable={}", f.name, f.arrow_type, f.nullable))
            .collect();
        println!(
            "DESCRIBE|{name}|covering_bbox={}|row_count={:?}/{:?}|sanity={}|{}|extent={}|identity={}/{}|schema={}",
            d.covering_bbox,
            d.row_count.basis,
            d.row_count.value.map(|v| v.0),
            d.sanity.level,
            d.sanity.reason,
            d.extent.basis,
            d.identity.class,
            d.identity.uniqueness,
            bbox_field.join(","),
        );

        for (label, b, expected) in &queries {
            let ticket = host.viewport_query(ViewportQueryRequest {
                skp: SKP_VERSION.to_string(),
                dataset: open.dataset.clone(),
                bbox: b.map(bbox),
                // `null`: "in the dataset's own CRS" (commands.rs ViewportQueryRequest::bbox_crs).
                bbox_crs: None,
                limit: None,
                filter: None,
                columns: None,
            });
            let ticket = match ticket {
                Ok(t) => t,
                Err(e) => {
                    println!("RESULT|{name}|{label}|{}|-|-|-|-|-|refused at viewport_query: {}: {}", expected.len(), e.code, e.message);
                    continue;
                }
            };
            let factory = EngineSourceFactory::ticket_only(catalog.clone(), tickets.clone(), host.generations());
            let (mut source, _cancel) = factory
                .create(&OpenRequest {
                    operation: OPERATION.to_string(),
                    params: ticket.stream.as_str().as_bytes().to_vec(),
                })
                .expect("the ticket redeems into a source");
            let mut buf = Vec::new();
            let mut got = Vec::new();
            let mut meta_rows = 0u64;
            let terminal = loop {
                match source.next_into(&mut buf) {
                    None => break "completed (clean end, no error)".to_string(),
                    Some(Ok(meta)) => {
                        meta_rows += meta.rows;
                        ids_in(&buf, &mut got);
                        buf.clear();
                    }
                    Some(Err(detail)) => break format!("error: {detail}"),
                }
            };
            assert_eq!(meta_rows as usize, got.len());
            let got_set: BTreeSet<u64> = got.iter().copied().collect();
            let dups = got.len() - got_set.len();
            let bad_expected: Vec<u64> = bad.iter().copied().filter(|i| expected.contains(i)).collect();
            let bad_missing: Vec<u64> = bad_expected.iter().copied().filter(|i| !got_set.contains(i)).collect();
            let other_missing = expected.iter().filter(|i| !bad_set.contains(i) && !got_set.contains(i)).count();
            let extra = got_set.iter().filter(|i| !expected.contains(i)).count();
            println!(
                "RESULT|{name}|{label}|{}|{}|{}|{}|{}|{}|{terminal}",
                expected.len(),
                got.len(),
                bad_expected.len(),
                bad_missing.len(),
                other_missing,
                dups,
            );
            if extra > 0 {
                println!("EXTRA|{name}|{label}|{extra} delivered ids outside the expected set");
            }
            if !bad_missing.is_empty() {
                println!("MISSING|{name}|{label}|{:?}", bad_missing);
            }
        }
    }
}
=== END ===
