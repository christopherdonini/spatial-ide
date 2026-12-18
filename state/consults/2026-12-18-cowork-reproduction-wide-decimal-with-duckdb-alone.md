**A lead, not gate evidence:** by the human's two messages of 2026-12-18 on the second and third batches (`state/directives/2026-12-18-the-humans-message-the-second-batch-of-platform-runs-are-leads-the-wide-decimal-reproduced-g-vi-has-no-node.md`, `state/directives/2026-12-18-the-humans-second-message-on-the-platform-runs-the-wide-decimal-decided-before-the-tag-a-run-an-assessment-one-question.md`) and the advisor's rulings ADV-2026-12-18-35 item 2 (`state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-35-the-second-batch-of-platform-runs-leads-g-vi-gets-a-node-the-wide-decimal-s1-v0-2s-items-104-and-105.md`) and ADV-2026-12-18-37 item 2 (`state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-37-the-wide-decimal-decided-before-the-tag-a-run-at-release-v0-2-and-main-and-the-architects-assessment.md`), these reports are filed as consults in the way of the day's first batch, and no merge, gate or build waits for them; each is a lead.
*Custodian's filing note (2026-12-18): a reproduction's report, filed under that message and that ruling; a reading and not Authority. A reproduction by the Cowork chat itself, not a platform run, named in the folder's INDEX.md under its own heading. It is filed as it stands at filing, at the figures ADV-2026-12-18-37 item 2 gives for it after its part added that afternoon. By ADV-2026-12-18-35 item 6 and ADV-2026-12-18-37 items 3 and 4 it is a lead: the project's own run at the bundled engine and the architect's reading decide. It was read for a personal matter before filing (ADV-2026-11-26-07) by a script's screen for the kinds that ruling names and for names, accounts, addresses, paths and figures of the laptop, with every line the screen flagged read, and by a search for the words ADV-2026-12-18-35 item 2 names; none was a personal matter. Provenance: the human's advisory folder for this project, `PLATFORM-RUNS-2026-12-18/REPRO-WIDE-DECIMAL-DUCKDB-2026-12-18.md` (13929 bytes, sha256 83ff75d4dab9c222912a43d98eb7c45266c266463aeac57ce222f0900b73fe34; modified 2026-12-18T17:10:21Z), named in that folder's INDEX.md under the heading A reproduction by the Cowork chat itself, not a platform run (no platform cost); the INDEX.md as it stood at filing: 5663 bytes, sha256 3153571a33e38622d722732437aea8413514a129f7f27190e27546aed4734035, modified 2026-12-18T17:17:15Z, which also names a handoff file written by the Cowork chat, not filed here.*

---

# Reproduction: a wide Parquet decimal read by DuckDB alone, 2026-12-18 (Cowork chat)

Provenance. Run by the Cowork chat (Fable) in its own cloud sandbox on 2026-12-18 at about 16:50Z, after run 5 of this folder (`RUN-UNUSUAL-COLUMN-TYPES-2026-12-18.md`) reported that a decimal256 column comes back with wrong values. Independent of that run: another machine, a script written afresh, no engine and no repository code. It uses DuckDB's Python package 1.5.5, taken to be the DuckDB that `libduckdb-sys 1.10505.0` carries (the version in `Cargo.lock` at the tag v0.1.0, on `release/v0.2` at 7f366ca6 and on main at 23048f31, by reading), and pyarrow 26.0.1 as the writer. It is a lead, not a gate and not a ruling.

What it shows. A decimal column of precision 38 or less is read as DECIMAL with right values. A decimal of precision 39 or more is read as DOUBLE, and its values are wrong at every fixed length tried that is not a multiple of 8 bytes (17, 19, 21, 25 and 26 bytes: precisions 39, 45, 50, 58 and 60): at precision 50 (21 bytes) the value 1 reads as 16777216, which is 2 to the power 24. At 24 bytes (precisions 56 and 57) and at 32 bytes (precisions 75 and 76) the values read right. An equality filter on -500 finds 0 of 1 rows in the wrong cases; a filter for values above zero happens to count right here because the wrong values keep their sign.

What it does not show. Nothing here ran the engine, the application or a released build. That the engine admits such a column rests on reading only: the column types come from DuckDB's schema probe (`engine/src/dataset.rs`, `probe_schema`, `SELECT * ... LIMIT 0`) and Float64 is among the admitted attribute types (`engine/src/attributes.rs`), at all three commits named above. One writer only (pyarrow). Whether DuckDB's packaged build and the build `libduckdb-sys` compiles behave alike was not established.

## The script (sha256 b35ad6c9727bdf80c5c1310d80a18f240d3f3c4caba0d221a2a549ae0a155ebf)

```python
import decimal, duckdb, pyarrow as pa, pyarrow.parquet as pq, math
D = decimal.Decimal; decimal.getcontext().prec = 100
vals = [D("-500"), D("0"), D("1"), D("2.5"), D("1000000"), D("-0.01"), D("123456789012345678901234567890"), None]
con = duckdb.connect(); con.execute("SET autoinstall_known_extensions=false; SET autoload_known_extensions=false")
print("duckdb", duckdb.__version__, "pyarrow", pa.__version__)
print(f"{'arrow type':22} {'parquet physical':28} {'duckdb type':16} wrong/nonnull  ratio(-500 read / written)   filter x>0 expected/got  filter x=-500 expected/got")
for typ in [pa.decimal128(18, 2), pa.decimal128(38, 2), pa.decimal256(38, 2), pa.decimal256(39, 2), pa.decimal256(45, 2), pa.decimal256(50, 2), pa.decimal256(60, 2), pa.decimal256(76, 2)]:
    scale = typ.scale
    vs = [None if v is None else v.quantize(D(1).scaleb(-scale)) for v in vals if v is None or typ.precision >= 34 or abs(v) < 10**12]
    t = pa.table({"id": pa.array(range(len(vs)), pa.int64()), "x": pa.array(vs, typ)})
    fn = f"d_{typ.bit_width}_{typ.precision}.parquet"; pq.write_table(t, fn)
    col = pq.ParquetFile(fn).schema.column(1); phys = f"{col.physical_type}({col.length})" if col.physical_type == "FIXED_LEN_BYTE_ARRAY" else col.physical_type
    dt = con.execute(f"SELECT typeof(x) FROM read_parquet('{fn}') LIMIT 1").fetchone()[0]
    rows = con.execute(f"SELECT id, x FROM read_parquet('{fn}') ORDER BY id").fetchall()
    wrong = 0; ratio = None
    for (i, got), want in zip(rows, vs):
        if want is None:
            if got is not None: wrong += 1
            continue
        g = D(repr(got)) if isinstance(got, float) else D(str(got))
        ok = math.isclose(float(g), float(want), rel_tol=1e-12, abs_tol=1e-12)
        if not ok: wrong += 1
        if want == D("-500"): ratio = float(g) / -500.0
    exp_gt = sum(1 for v in vs if v is not None and v > 0); got_gt = con.execute(f"SELECT count(*) FROM read_parquet('{fn}') WHERE x > 0").fetchone()[0]
    exp_eq = sum(1 for v in vs if v is not None and v == D("-500")); got_eq = con.execute(f"SELECT count(*) FROM read_parquet('{fn}') WHERE x = -500").fetchone()[0]
    nn = sum(v is not None for v in vs)
    print(f"{str(typ):22} {phys:28} {dt:16} {wrong}/{nn}          {ratio!r:28} {exp_gt}/{got_gt}                    {exp_eq}/{got_eq}")
# show the raw values for one wide case
fn = "d_256_50.parquet"
print("\nprecision 50, written vs read:")
for (i, got), want in zip(con.execute(f"SELECT id, x FROM read_parquet('{fn}') ORDER BY id").fetchall(), [v for v in vals]):
    print("  ", want, "->", got)
```

## Its output, whole (sha256 47ee4f74235de012c4deecb085bb8928cd2073358548d591d713c1c41a436540)

```text
duckdb 1.5.5 pyarrow 26.0.1
arrow type             parquet physical             duckdb type      wrong/nonnull  ratio(-500 read / written)   filter x>0 expected/got  filter x=-500 expected/got
decimal128(18, 2)      FIXED_LEN_BYTE_ARRAY(8)      DECIMAL(18,2)    0/6          1.0                          3/3                    1/1
decimal128(38, 2)      FIXED_LEN_BYTE_ARRAY(16)     DECIMAL(38,2)    0/7          1.0                          4/4                    1/1
decimal256(38, 2)      FIXED_LEN_BYTE_ARRAY(16)     DECIMAL(38,2)    0/7          1.0                          4/4                    1/1
decimal256(39, 2)      FIXED_LEN_BYTE_ARRAY(17)     DOUBLE           5/7          7.2056152886047176e+16       4/4                    1/0
decimal256(45, 2)      FIXED_LEN_BYTE_ARRAY(19)     DOUBLE           5/7          1099489637543.4445           4/4                    1/0
decimal256(50, 2)      FIXED_LEN_BYTE_ARRAY(21)     DOUBLE           5/7          16776880.4557                4/4                    1/0
decimal256(60, 2)      FIXED_LEN_BYTE_ARRAY(26)     DOUBLE           5/7          281469347211121.78           4/4                    1/0
decimal256(76, 2)      FIXED_LEN_BYTE_ARRAY(32)     DOUBLE           0/7          1.0                          4/4                    1/1

precision 50, written vs read:
   -500 -> -8388440227.85
   0 -> 0.0
   1 -> 16777216.0
   2.5 -> 41943040.0
   1000000 -> 16777216000000.0
   -0.01 -> -0.01
   123456789012345678901234567890 -> 2.0712612159265498e+36
   None -> None
```

## A second check of the pattern (same sandbox, same versions; values written: 1.00, -500.00, 2.50)

```text
precision 56 bytes 24 [('DOUBLE', [1.0, -500.0, 2.5])]
precision 57 bytes 24 [('DOUBLE', [1.0, -500.0, 2.5])]
precision 58 bytes 25 [('DOUBLE', [7.205759403792794e+16, -3.602807644302359e+19, 1.8014398509481984e+17])]
precision 75 bytes 32 [('DOUBLE', [1.0, -500.0, 2.5])]
```

## Added 2026-12-18 at about 17:10Z: the same reading by exact comparison

Why. The first script above compared values within a tolerance, so "right" there meant close, not equal. This second script compares exactly and includes the adjacent integers 9007199254740992 and 9007199254740993 (2 to the power 53, and one more).

What it shows. Above precision 38 no width is exact. At 24 and 32 bytes, where the first script found the values right, 9007199254740993 is read as 9007199254740992: an equality filter on either number returns two rows where one was written, and five written values become four distinct ones. With two decimal places, 0.10 and 123456789012345678.12 are not kept. A decimal of precision 38 or less is read as DECIMAL and is exact in every case tried. So there are two findings: wrong decoding at the widths that are not a multiple of 8 bytes, and loss of exactness at every width above precision 38.

Why DuckDB does it. Read by a fetch of DuckDB's own source at its tag v1.5.5 (extension/parquet/parquet_reader.cpp, in `ParquetReader::DeriveLogicalType`): when a decimal's precision exceeds `DecimalType::MaxWidth()` the reader returns `LogicalType::DOUBLE`. The line numbers were not confirmed by this chat, and that `MaxWidth()` is 38 was not read in the source; the behaviour above agrees with it.

The file's own precision is available from the statement the engine already uses for names. `parquet_schema` returns it (output below); the engine's `read_file_names` (engine/src/dataset.rs, at a0757390 near line 1493) selects `name, num_children` only, by reading.

### The second script (sha256 b62ca18cf2387658ef2d3a890f072f187569e191783d0f49e5f1d4d88cfb9856)

```python
import decimal, duckdb, pyarrow as pa, pyarrow.parquet as pq
D = decimal.Decimal; decimal.getcontext().prec = 100
con = duckdb.connect(); con.execute("SET autoinstall_known_extensions=false; SET autoload_known_extensions=false")
print("duckdb", duckdb.__version__, "pyarrow", pa.__version__)
A, B = D("9007199254740992"), D("9007199254740993")          # 2^53 and 2^53 + 1
vals = [A, B, D("-500"), D("123456789012345678901234567890"), D("1")]
frac = [D("0.10"), D("123456789012345678.12"), D("9007199254740993.25")]
def exact(got):   # the exact decimal value of what DuckDB returned
    return D(got) if isinstance(got, float) else D(str(got))
print("\n-- integers, scale 0: the value written -> the value read, compared exactly")
for typ in [pa.decimal128(38, 0), pa.decimal256(39, 0), pa.decimal256(56, 0), pa.decimal256(57, 0), pa.decimal256(75, 0), pa.decimal256(76, 0)]:
    fn = f"e_{typ.precision}.parquet"; pq.write_table(pa.table({"id": pa.array(range(len(vals)), pa.int64()), "x": pa.array(vals, typ)}), fn)
    L = pq.ParquetFile(fn).schema.column(1).length
    dt = con.execute(f"SELECT typeof(x) FROM read_parquet('{fn}') LIMIT 1").fetchone()[0]
    rows = [r[0] for r in con.execute(f"SELECT x FROM read_parquet('{fn}') ORDER BY id").fetchall()]
    n_exact = sum(exact(g) == w for g, w in zip(rows, vals))
    eqA = con.execute(f"SELECT count(*) FROM read_parquet('{fn}') WHERE x = 9007199254740992").fetchone()[0]
    eqB = con.execute(f"SELECT count(*) FROM read_parquet('{fn}') WHERE x = 9007199254740993").fetchone()[0]
    dist = con.execute(f"SELECT count(DISTINCT x) FROM read_parquet('{fn}')").fetchone()[0]
    print(f"{str(typ):20} {L:2} bytes  read as {dt:14} exact {n_exact}/{len(vals)}  rows equal to 2^53: {eqA} (written 1)  rows equal to 2^53+1: {eqB} (written 1)  distinct values: {dist} (written {len(vals)})")
    for g, w in zip(rows, vals):
        if exact(g) != w: print(f"      {w} -> {exact(g)}")
print("\n-- two decimal places, at the widths that looked right before")
for typ in [pa.decimal128(38, 2), pa.decimal256(57, 2), pa.decimal256(76, 2)]:
    fn = f"f_{typ.precision}.parquet"; pq.write_table(pa.table({"id": pa.array(range(len(frac)), pa.int64()), "x": pa.array(frac, typ)}), fn)
    dt = con.execute(f"SELECT typeof(x) FROM read_parquet('{fn}') LIMIT 1").fetchone()[0]
    rows = [r[0] for r in con.execute(f"SELECT x FROM read_parquet('{fn}') ORDER BY id").fetchall()]
    print(f"{str(typ):20} read as {dt}")
    for g, w in zip(rows, frac): print(f"      {w} -> {exact(g)}   {'exact' if exact(g) == w else 'NOT exact'}")
```

### Its output, whole (sha256 f780e78e21b72850f60557c2eaebb0bec70be0b2af5613d5f3cc19cb07c03c21)

```text
duckdb 1.5.5 pyarrow 26.0.1

-- integers, scale 0: the value written -> the value read, compared exactly
decimal128(38, 0)    16 bytes  read as DECIMAL(38,0)  exact 5/5  rows equal to 2^53: 1 (written 1)  rows equal to 2^53+1: 1 (written 1)  distinct values: 5 (written 5)
decimal256(39, 0)    17 bytes  read as DOUBLE         exact 0/5  rows equal to 2^53: 0 (written 1)  rows equal to 2^53+1: 0 (written 1)  distinct values: 4 (written 5)
      9007199254740992 -> 649037107316853453566312041152512
      9007199254740993 -> 649037107316853453566312041152512
      -500 -> -35956739424926040064
      123456789012345678901234567890 -> 8895999183877727036593250450927607967085756416
      1 -> 72057594037927936
decimal256(56, 0)    24 bytes  read as DOUBLE         exact 3/5  rows equal to 2^53: 2 (written 1)  rows equal to 2^53+1: 2 (written 1)  distinct values: 4 (written 5)
      9007199254740993 -> 9007199254740992
      123456789012345678901234567890 -> 123456789012345677877719597056
decimal256(57, 0)    24 bytes  read as DOUBLE         exact 3/5  rows equal to 2^53: 2 (written 1)  rows equal to 2^53+1: 2 (written 1)  distinct values: 4 (written 5)
      9007199254740993 -> 9007199254740992
      123456789012345678901234567890 -> 123456789012345677877719597056
decimal256(75, 0)    32 bytes  read as DOUBLE         exact 3/5  rows equal to 2^53: 2 (written 1)  rows equal to 2^53+1: 2 (written 1)  distinct values: 4 (written 5)
      9007199254740993 -> 9007199254740992
      123456789012345678901234567890 -> 123456789012345677877719597056
decimal256(76, 0)    32 bytes  read as DOUBLE         exact 3/5  rows equal to 2^53: 2 (written 1)  rows equal to 2^53+1: 2 (written 1)  distinct values: 4 (written 5)
      9007199254740993 -> 9007199254740992
      123456789012345678901234567890 -> 123456789012345677877719597056

-- two decimal places, at the widths that looked right before
decimal128(38, 2)    read as DECIMAL(38,2)
      0.10 -> 0.10   exact
      123456789012345678.12 -> 123456789012345678.12   exact
      9007199254740993.25 -> 9007199254740993.25   exact
decimal256(57, 2)    read as DOUBLE
      0.10 -> 0.1000000000000000055511151231257827021181583404541015625   NOT exact
      123456789012345678.12 -> 123456789012345664   NOT exact
      9007199254740993.25 -> 9007199254740994   NOT exact
decimal256(76, 2)    read as DOUBLE
      0.10 -> 0.1000000000000000055511151231257827021181583404541015625   NOT exact
      123456789012345678.12 -> 123456789012345664   NOT exact
      9007199254740993.25 -> 9007199254740994   NOT exact
```

### `parquet_schema` on three of those files

```text
e_38.parquet [('x', 'FIXED_LEN_BYTE_ARRAY', '16', 'DECIMAL', 38, 0, 'DecimalType(scale=0, precision=38)')]
e_57.parquet [('x', 'FIXED_LEN_BYTE_ARRAY', '24', 'DECIMAL', 57, 0, 'DecimalType(scale=0, precision=57)')]
e_76.parquet [('x', 'FIXED_LEN_BYTE_ARRAY', '32', 'DECIMAL', 76, 0, 'DecimalType(scale=0, precision=76)')]
```
