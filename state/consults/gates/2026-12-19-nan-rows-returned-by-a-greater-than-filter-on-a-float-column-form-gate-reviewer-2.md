VERDICT: FAIL — the NaN containment form at 38f05f84 with Amendments 1 and 2, attempt 2: amendment bytes equal; own findings closed 10 of 10; other gate's items true and buildable 6 of 9; own items differ 3 (none changes what the item says); ceilings 2,202 adds up; form not; cites clean; amendments proposed 1; posture (a) changes nothing (b) changes nothing (c) changes nothing (d) not; check's statement changes nothing; decision 3 yes — reviewed (detached checkout) @ 38f05f84f445e6a2dfa88cb509b0a105f4e13be3

**Why it fails:** one Evidence finding, E5. Amendment 2 item 2 (my own word) adds a check of the stored NaN fact to T10. That check needs an accessor that does not exist on main. Item 6 and §4/§5 still say T10 is run green on main in R2, so R2 cannot be run as written. Everything else is Documentation (fix before the merge, not blocking) or Architecture (not blocking).

All files are in D:/wt-data/nanform-gate2-1219/r (r-01 to r-26). No file in the checkout was changed and nothing was committed.

## Step 1. The bytes
Script `r-01-step1-bytes.mjs`, output `r-02-step1-out.txt`, exit 0, FAILS=0.
- **Lines 1–412 against the ruling's figures:** equal. The ruling gives 412 lines and 42433 bytes; computed 412 and 42433. The ruling states no sha256 for the form before the amendment (the script found no 64-hex string in it). The computed sha256 is 6a316519da684ba3c33620a8e09c652f65bc620b29a60755e617b5c667e404eb.
  - Script `r-03-step1b-parent.sh`, output `r-04-step1b-out.txt`, exit 0: the form at HEAD~1 equals HEAD's lines 1–412 (same sha256). The commit adds 34 lines to the form and removes none.
- **The tail against the fence:** equal. The fence is ruling lines 26–59, strictly between the two lines that are exactly four backticks (lines 25 and 60): 34 lines, 6141 bytes, sha256 574197556483c9d3ef0762efd09b1bc2de7530e1a1967e4d0215197bbb283edc. The form's tail from the empty line before `### Amendment 2` (form line 413) has the same bytes and sha256. The ruling states only the line count ("34 lines, by script"), and that matches; it states no bytes or sha256 for the fence.
- **The form after, whole:** 446 lines, LF only, no CR, 48574 bytes, sha256 7e0b1b20ec9627596760631316e29aec10276b748ca5f43b633a308f58539e2d. It equals lines 1–412 followed by the fence.

```
// Step 1: the form's lines 1-412 against the ruling's figures; the form's tail from the empty line before "### Amendment 2" against the ruling's fence; the form after, whole, as 446 lines.
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
const R = 'D:/wt/read-main-38f05f84/';
const form = readFileSync(R + 'governance/forms/engine/NAN-ROWS-UNDER-A-FLOAT-FILTER-DECIDED-ROW-BY-ROW-FULL-PREREGISTRATION.md');
const rul = readFileSync(R + 'state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-24-the-nan-containments-form-gates-attempt-1-both-fail-one-amendment-2-three-ceilings-a-sentence-corrected.md');
const sha = b => createHash('sha256').update(b).digest('hex');
let fails = 0;
function rep(name, ok, detail) { console.log((ok ? 'EQUAL   ' : 'DIFFERS ') + name + ' :: ' + detail); if (!ok) fails++; }
const nl = []; for (let i = 0; i < form.length; i++) if (form[i] === 0x0a) nl.push(i);
console.log('form: bytes=' + form.length + ' newlines=' + nl.length + ' last byte is LF=' + (form[form.length - 1] === 0x0a) + ' CR count=' + form.filter(b => b === 0x0d).length);
const first412 = form.subarray(0, nl[411] + 1);
console.log('form lines 1-412: bytes=' + first412.length + ' sha256=' + sha(first412));
const rs = rul.toString('utf8');
const m = rs.match(/(\d+) lines, (\d+) bytes/);
console.log('ruling figure for the form before: ' + (m ? m[0] : 'NONE'));
const shaInRuling = rs.match(/[0-9a-f]{64}/g);
console.log('sha256 strings in the ruling: ' + JSON.stringify(shaInRuling));
rep('form lines 1-412 lines vs ruling', Number(m[1]) === 412, 'ruling=' + m[1] + ' computed=412 (lines taken)');
rep('form lines 1-412 bytes vs ruling', first412.length === Number(m[2]), 'ruling=' + m[2] + ' computed=' + first412.length);
const rl = rs.split('\n');
const fi = rl.map((l, i) => l === '````' ? i : -1).filter(i => i >= 0);
console.log('ruling lines that are exactly ````: ' + JSON.stringify(fi.map(i => i + 1)));
const fenceText = rl.slice(fi[0] + 1, fi[1]).join('\n') + '\n';
const fence = Buffer.from(fenceText, 'utf8');
console.log('fence: lines=' + (fi[1] - fi[0] - 1) + ' bytes=' + fence.length + ' sha256=' + sha(fence));
const fm = rs.match(/(\d+) lines, by script/);
console.log('ruling statement of fence: ' + (fm ? fm[0] : 'NONE'));
rep('fence lines vs ruling item 5', fm && Number(fm[1]) === fi[1] - fi[0] - 1, 'ruling=' + (fm && fm[1]) + ' computed=' + (fi[1] - fi[0] - 1));
const idx = form.indexOf(Buffer.from('\n\n### Amendment 2\n'));
const tail = form.subarray(idx + 1);
console.log('form tail from the empty line before ### Amendment 2: bytes=' + tail.length + ' sha256=' + sha(tail) + ' starts at form line ' + (form.subarray(0, idx + 1).filter(b => b === 0x0a).length + 1));
rep('form tail == fence', Buffer.compare(tail, fence) === 0, 'tail bytes=' + tail.length + ' fence bytes=' + fence.length);
rep('form lines 1-412 + fence == form', Buffer.compare(Buffer.concat([first412, fence]), form) === 0, 'concat bytes=' + (first412.length + fence.length) + ' form bytes=' + form.length);
rep('form after has 446 lines', nl.length === 446 && form[form.length - 1] === 0x0a, 'newlines=' + nl.length);
console.log('form after whole: sha256=' + sha(form));
console.log('FAILS=' + fails);
process.exit(fails ? 1 : 0);
```
```
#!/bin/bash
# Step 1b: the form at the amendment commit's parent against lines 1-412 at the checkout; the commit's own change to the form.
R=D:/wt/read-main-38f05f84
F=governance/forms/engine/NAN-ROWS-UNDER-A-FLOAT-FILTER-DECIDED-ROW-BY-ROW-FULL-PREREGISTRATION.md
p=$(timeout 60 git -C $R show HEAD~1:$F | sha256sum | cut -c1-64)
c=$(timeout 60 git -C $R show HEAD:$F | sed -n '1,412p' | sha256sum | cut -c1-64)
pb=$(timeout 60 git -C $R show HEAD~1:$F | wc -c)
echo "parent form bytes=$pb sha256=$p"
echo "HEAD form lines 1-412 sha256=$c"
if [ "$p" = "$c" ]; then echo "EQUAL parent form == HEAD lines 1-412"; else echo "DIFFERS parent form vs HEAD lines 1-412"; fi
echo "numstat of HEAD~1..HEAD:"
timeout 60 git -C $R diff --numstat HEAD~1 HEAD
echo "HEAD subject: $(timeout 60 git -C $R log -1 --format=%s HEAD)"
[ "$p" = "$c" ]
```

## Step 2. My attempt-1 findings
| Id | State | What closes it |
|---|---|---|
| E1 | closed | Item 1. Part (i) asserts "absent or true, never false" on a file whose NaN is only in its last row group. Part (ii) makes a cancel land inside the check every time. M10 is caught by part (ii) (step 3). |
| E2 | closed | Item 7 (median no later, 95th percentile later). |
| E3 | closed | Item 8, and the ruling's item 3 corrects the advisor's sentence I named. |
| E4 | closed | Item 2 (M11 covers reuse of the stored fact) and item 4 (step 4's RESET declared). Item 4's reason is overbroad: new finding D8. |
| D1 | closed | Item 5. Further sentences in the same case remain: new finding D9. |
| D2 | closed | Item 9 (make-fixture and slice-host). Another gap in the list: new finding D11. |
| D3 | closed | Item 11. |
| D4 | closed | Item 12. |
| D5 | closed | Item 13. |
| D6 | closed | Item 14 for T9. The same bound is missing for T12 part (i), which is new: D12. |

None still blocks. My attempt-1 Architecture note on the ceilings is closed in part by item 15; `engine/src/stream.rs` stays at risk (step 5).

## Step 3. The architect's items and item 15
Symbol reads: `r-05`/`r-06`, `r-09`/`r-10`, `r-07`/`r-08`, `r-13` to `r-18`. The ruling's item 2 gives the architect: item 1 part (ii) and M10, items 3, 4, 5, 6, 9 and 10, and item 8's last sentence. Item 15 is the advisor's. That makes 9 items; 6 are true and buildable.

**Item 1 (ii) and M10: true and buildable.**
- `crate::cancel::test_support` exists. It is `pub(crate) mod test_support`, under `#[cfg(test)]`, in engine/src/cancel.rs (`r-10`).
- `run_scan_hook` exists as `pub(crate) fn run_scan_hook()`. It takes a thread-local hook out and calls it once. `install_scan_hook` installs the hook.
- Both precedents call it under `#[cfg(test)]`, on the line before the call (`r-10`):
  - in `run_identity_scan` (engine/src/dataset.rs), between `conn.prepare` and `stmt.query`;
  - in `SpatialIndex::scan` (engine/src/index.rs), between `prepare` and `query_arrow`. `scan` is the function `build_observed` runs through `execute_guarded`, so "the precedent of `build_observed`" holds through that call.
- The hook is thread-local, so calling the check "on the test's own thread" is what makes it fire.
- **A cancel there lands inside the check.** The hook runs at the `run_scan_hook` call, which sits inside the check function between its prepare and its query.
  - If prepare, hook and query are inside the guarded closure (as both precedents have them): `execute_guarded` step 4 turns an `Ok` into `Guarded::Cancelled`, or an interrupted query gives `Guarded::Err`, which `classify` reads as `Cancelled` because the token is cancelled.
  - If the prepare were outside the guard: the guard's step 2 returns `Guarded::Cancelled`.
  - Either way the call ends `Cancelled`, every time, whether or not the token is attached.
- **M10 turns T12 red through part (ii).** The check never ends `Guarded::Ok` there. Under M10 false is stored, which part (ii)'s "neither true nor false" refuses.
- `Guarded::Ok` exists: `pub(crate) enum Guarded<T, E>` has `Ok(T)`, `Err(E)` and `Cancelled`.
- No new `pub` item, and cancel.rs is not touched.
- `crate::fixture::configured_connection` gives the test a configured connection; the engine's dev-dependency on itself enables the `fixture` feature (`r-16`).
- Not a finding: the hook should only cancel. If it also called `is_executing()`, as the precedent does, the caller list in that instrument accessor's doc in cancel.rs would be left incomplete, and cancel.rs is outside §7.

**Item 3: true and buildable.**
- `produce` returns `Result<()>`. A private out-value can give the producer closure "SET made and no RESET succeeded"; the closure holds `lease.connection()` until `release_healthy`.
- The drain claim is true: `read_kv_metadata` collects `query_map` in full, and `probe_schema` runs `arrow.for_each(drop)`.

**Item 4: buildable; not true as written (D8).** "Its removal changes no row" fails for a file whose stored boxes hold NaN. Without step 4, the first stream's statement runs under the setting, and §2.10's item 90 fact applies to it. Item 5 says the same of the failed-RESET case.

**Item 5: true for what it lists.** The list is incomplete (D9).

**Item 6: unbuildable as written once read with item 2 (E5).** Item 2 makes T10 read the dataset's fact through the new `pub(crate)` accessor (§2.3), which main lacks. So T10 cannot be compiled, let alone run green, on main with only T1, T6, T11 and T12 left out.

**Item 8's last sentence: true.** No claim rests on the rows the statement without the setting read.

**Item 9: true; the list is not complete (D11).**
- Grep of every tracked Cargo.toml, spikes included (`r-07`/`r-08`): only kernel/Cargo.toml and frontends/shell/src-tauri/Cargo.toml depend on `spatial-engine`.
- Their targets: `slice-host` (kernel/src/main.rs), publish-bundle, the examples time-open and verify-bundle, the engine example make-fixture, the shell's binary, plus test binaries.
- `slice-host` uses `EngineSourceFactory::with_connection_reports`, which is the Raw path. `StreamParams` (kernel/src/params.rs) has no filter field. It reaches `stream_inner` through `open_engine_stream` with `filter` absent.
- publish-bundle builds `ViewportQuery { filter: None }`.
- The shell's `viewport_query` reaches the stream through `SkpHost` and `EngineSourceFactory::ticket_only`.
- Product callers of the stream entry points (grep): `open_engine_stream` (kernel/src/lib.rs) and `stream_for_publish` from kernel/src/publish/mod.rs. There are no others.
- What the list leaves out: the unit-test binaries (lib/bin `#[cfg(test)]` harnesses) of the three crates. The engine's runs T1, T6 and T9–T12 and takes the path.

**Item 10: true about the docs; wrong about one comment's place (D7).**
- `PRODUCER_STARTED`'s doc (trace.rs) says "from `conn.prepare()`'s own cost ([`SPAN_STATEMENT_PREPARE`])". `SQL_PREPARED`'s doc says "What `conn.prepare()` costs here is settled by [`SPAN_STATEMENT_PREPARE`]" (`r-06`). Both are true as the item describes them.
- The place: in `produce` the second comment naming the span sits between `conn.prepare` (stream.rs line 1805 at 38f05f84) and the `SQL_PREPARED` mark (line 1811). It is above the mark, not "below" it.

**Item 15: adds up** (step 5).

## Step 4. My own items as taken
Script `r-21-step4-own-items.mjs`, output `r-22-step4-out.txt`, exit 0.
- Equal byte for byte: item 2 (mine 2), item 7 (mine 4), item 11 (mine 8), item 12 (mine 9), item 13 (mine 10).
- Differ, without changing what the item says:
  - **Item 1.** Part (i) is my words. M10 is the architect's, "does not end `Guarded::Ok`", which covers my "cancel or an error". This was the ruling's choice.
  - **Item 8.** It adds ", as ADV-2026-12-19-24 item 3 reads it" and the architect's last sentence.
  - **Item 14.** My ";" between T2 and T9 is a ". ".
- Items 5 and 9 replace my 6 and 7 with the architect's words, as the ruling's item 2 says. My item 3 was not taken; item 4 replaces it.

```
// Step 4: my attempt-1 proposed items against the Amendment 2 items the ruling's item 2 gives to the reviewer, byte for byte, with the first differing offset.
import { readFileSync } from 'node:fs';
const R = 'D:/wt/read-main-38f05f84/';
const mine = readFileSync(R + 'state/consults/gates/2026-12-19-nan-rows-returned-by-a-greater-than-filter-on-a-float-column-form-gate-reviewer.md', 'utf8');
const form = readFileSync(R + 'governance/forms/engine/NAN-ROWS-UNDER-A-FLOAT-FILTER-DECIDED-ROW-BY-ROW-FULL-PREREGISTRATION.md', 'utf8');
const myFence = mine.split('## Amendment proposed (exact text, to append after Amendment 1)')[1].split('```\n')[1];
const items = t => { const o = {}; for (const l of t.split('\n')) { const m = l.match(/^(\d+)\. (.*)$/); if (m) o[m[1]] = m[2]; } return o; };
const my = items(myFence);
const a2 = items(form.split('\n### Amendment 2\n')[1]);
const pairs = [['1', '1'], ['2', '2'], ['4', '7'], ['5', '8'], ['6', '5'], ['7', '9'], ['8', '11'], ['9', '12'], ['10', '13'], ['11', '14']];
for (const [m, a] of pairs) {
  const x = my[m], y = a2[a];
  if (x === y) { console.log('EQUAL   mine ' + m + ' == A2 item ' + a); continue; }
  let i = 0; while (i < x.length && i < y.length && x[i] === y[i]) i++;
  const inMine = x.slice(i), inA2 = y.slice(i);
  let j = 0; while (j < inMine.length && j < inA2.length && inMine[inMine.length - 1 - j] === inA2[inA2.length - 1 - j]) j++;
  console.log('DIFFERS mine ' + m + ' vs A2 item ' + a + ' at offset ' + i);
  console.log('   mine only: [' + inMine.slice(0, inMine.length - j) + ']');
  console.log('   A2 only:   [' + inA2.slice(0, inA2.length - j) + ']');
}
const mine3 = my['3'];
console.log('mine 3 (not taken; A2 item 4 is the architect\'s): ' + mine3);
```

## Step 5. Ceilings
Script `r-19-step5-ceilings.mjs`, output `r-20-step5-out.txt`, exit 0.
- PASS: computed 2202 over 9 files against the stated 2,202 over 9.
- PASS: against the ruling's item 4 total as well.
- Final ceilings: stream.rs 360, dataset.rs 40, nan_filter_rows.rs 1000, nan_filter_cost.rs 450, nan_filter_rows_skp.rs 260, RESULTS.md 60, KNOWN-LIMITATIONS.md 12, ADR-021 8, trace.rs 12.

Whether a ceiling is short (Architecture, not blocking; by reading, an estimate):
- **`engine/src/stream.rs` 360 is still at risk.** It holds the production change and all six unit tests (T12 now in two parts, T10's addition). The test module also needs its own arrow-rs GeoParquet writer:
  - no fixture function takes per-group float values (`r-18`);
  - in FilterWitness, NaN comes back every seventh id (`FILTER_WITNESS_F64` has 7 entries), so it cannot give T12 part (i)'s "NaN only in its last row group".
  An overrun is class 8 under §7, so nothing is proposed.
- The others look adequate:
  - nan_filter_rows.rs at 1,000, against the probe's 1311-line matrix file;
  - nan_filter_cost.rs at 450, against the cost run's 631-line harness;
  - dataset.rs at 40 for a field, its initialisation and one accessor;
  - trace.rs at 12 for three doc clauses.
- M10 and M11 add no file lines; they are R4 runs.

```
// Step 5: the nine files' ceilings read from section 7, Amendment 1 item 2 and Amendment 2 item 15; their sum against the stated 2,202 over 9.
import { readFileSync } from 'node:fs';
const form = readFileSync('D:/wt/read-main-38f05f84/governance/forms/engine/NAN-ROWS-UNDER-A-FLOAT-FILTER-DECIDED-ROW-BY-ROW-FULL-PREREGISTRATION.md', 'utf8');
const s7 = form.split('\n## §7. Ceilings\n')[1].split('\n## §8.')[0];
const ceil = new Map();
for (const l of s7.split('\n')) { const m = l.match(/^\| `([^`]+)`[^|]*\| (\d[\d,]*) \|$/); if (m) ceil.set(m[1], Number(m[2].replace(/,/g, ''))); }
console.log('section 7 rows: ' + JSON.stringify([...ceil]));
const a1 = form.split('\n### Amendment 1\n')[1].split('\n### Amendment 2\n')[0];
const a1m = a1.match(/`(engine\/src\/trace\.rs)` joins §7 with a ceiling of (\d+)/);
ceil.set(a1m[1], Number(a1m[2]));
console.log('Amendment 1 item 2 adds: ' + a1m[1] + ' ' + a1m[2]);
const a2 = form.split('\n### Amendment 2\n')[1];
const i15 = a2.split('\n15. ')[1];
const sets = [...i15.matchAll(/`([^`]+)` (\d[\d,]*)[;.]/g)].map(m => [m[1], Number(m[2].replace(/,/g, ''))]);
console.log('Amendment 2 item 15 sets: ' + JSON.stringify(sets));
for (const [f, v] of sets) { if (!ceil.has(f)) console.log('NOT IN TABLE: ' + f); ceil.set(f, v); }
const st = i15.match(/Total ([\d,]+) over (\d+) files/);
const stated = Number(st[1].replace(/,/g, '')), statedF = Number(st[2]);
let sum = 0; for (const [f, v] of ceil) { console.log('final ' + f + ' ' + v); sum += v; }
const ok = sum === stated && ceil.size === statedF;
console.log((ok ? 'PASS' : 'FAIL') + ' item 15 total: computed ' + sum + ' over ' + ceil.size + ' files vs stated ' + stated + ' over ' + statedF);
const rul = readFileSync('D:/wt/read-main-38f05f84/state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-24-the-nan-containments-form-gates-attempt-1-both-fail-one-amendment-2-three-ceilings-a-sentence-corrected.md', 'utf8');
const r4 = rul.split('\n4. ')[1].split('\n5. ')[0];
const rt = r4.match(/total ([\d,]+) over (\d+) files/);
const ok2 = Number(rt[1].replace(/,/g, '')) === sum && Number(rt[2]) === ceil.size;
console.log((ok2 ? 'PASS' : 'FAIL') + ' ruling item 4 total: stated ' + rt[1] + ' over ' + rt[2] + ' vs computed ' + sum + ' over ' + ceil.size);
process.exit(ok && ok2 ? 0 : 1);
```

## Step 6. The form read whole with Amendment 2
**Not consistent.**
- **E5:** item 2 against item 6, §4's T10 "Main: green", and §5's "T9 and T10 are green on both".
- **D9:** item 5 does not name three more sentences that hold only outside the failed-RESET case:
  - §3's first bullet after the narrowing, "keeps today's plan";
  - §3's list of what the advisor's Note needs, "that columns with no NaN are untouched";
  - §5's declared unchanged, "the rows of every stream outside §2.10's In list". The item-90 rows can change in that case, as item 5 itself says.
- **D10:** §6's R4 row still reads "M1 to M9" now that M10 and M11 exist.
- **D8** and **D7:** item 4 and item 10, as in step 3.

What holds:
- **Item 5's scope is right as stated.** The failed-RESET stream is the one product case outside the In list that runs under the setting. A name missing from `file_schema` fails at the check's bind, before any statement runs.
- **Item 8's correction of ADV-2026-12-19-16 item 2** leaves the following true: §3 change 2, §3's "reads the whole file for each area", and §5's "each tile reads the whole file". "Every row of the file came out of the scan" (100,000 rows for B, C and E in the cost run's MEASUREMENT 3, `r-12`) implies the whole file was read. D-17's header is read through item 8.
- **Item 7:** checked against the TABLE lines in `r-12`: B p50 130342 against C 128841; B p95 157358 against C 162596.
- **The order is unchanged.** Item 6 sits inside R2. The ruling's item 6 (branch cut from main after 32ef1ae2) agrees with §11.

## Step 7. Cites
- Script `r-23-step7-paths.mjs`, output `r-24-step7-paths-out.txt`, exit 0. Amendment 2 names 9 paths: 7 exist, and the 2 new files are marked new in §7. missing_unmarked=0.
- `timeout 600 node scripts/plan/verify-cites.mjs` in the checkout (tool timeout 600000), output `r-25-verify-cites.txt`, exit 0. It printed "verify:cites PASS — every rooted (in-tree) path:line reference across 6010 file(s) resolves. (310 loose reference(s) advised above.)". No line names the form, the ruling or the gate reports (count 0).
- `timeout 600 node scripts/plan/verify-quotes.mjs` (tool timeout 600000), output `r-26-verify-quotes.txt`. The tool moved it to the background after 180 s; I read the log only after its completion notice (exit 0). It printed "verify:quotes PASS — 459 checked, 427 verified, 30 baselined, 2 advisory, 0 baseline entry errors, 0 hash-reference errors (2 hash-baselined), 0 hash-baseline entry errors, 988 ruling cites resolved, 0 ruling-cite errors." No line names the form (count 0).

```
// Step 7: every path-like token Amendment 2 names exists in the checkout, or is marked new somewhere in the form.
import { readFileSync, existsSync } from 'node:fs';
const R = 'D:/wt/read-main-38f05f84/';
const form = readFileSync(R + 'governance/forms/engine/NAN-ROWS-UNDER-A-FLOAT-FILTER-DECIDED-ROW-BY-ROW-FULL-PREREGISTRATION.md', 'utf8');
const a2 = form.split('\n### Amendment 2\n')[1];
const re = /(?:^|[\s`(])((?:governance|state|engine|kernel|frontends|protocol|renderer|capabilities)\/[A-Za-z0-9_.\/-]*[A-Za-z0-9_]|KNOWN-LIMITATIONS\.md|docs\/adr\/[A-Za-z0-9_.-]+)/g;
const seen = new Set();
for (const m of a2.matchAll(re)) seen.add(m[1]);
let bad = 0;
for (const p of seen) {
  const ex = existsSync(R + p);
  const markedNew = form.split('\n').some(l => l.includes(p) && /\(new/.test(l));
  const v = ex ? 'EXISTS' : (markedNew ? 'NEW (marked new in the form)' : 'MISSING');
  if (v === 'MISSING') bad++;
  console.log(v + ' ' + p);
}
console.log('paths=' + seen.size + ' missing_unmarked=' + bad);
process.exit(bad ? 1 : 0);
```

The read-only grep scripts behind steps 3 and 5, each with exit 0, are in my folder whole:
- `r-05-span-mentions.sh` → `r-06`
- `r-07-dependents.sh` → `r-08`
- `r-09-symbols.sh` → `r-10`
- `r-11-costrun-grep.sh` → `r-12`
- `r-13-test-helpers.sh` → `r-14`
- `r-15-fixture-feature.sh` → `r-16`
- `r-17-fixture-fns.sh` → `r-18`

## Step 8. Posture and the two readings
- (a) docs/09, apart from the check's statement: changes nothing. The SET and RESET are engine-written constants; `CONFIGURE_SQL`, the admission parser and the three admission stages are untouched (§8 item 2). Amendment 2 adds only test, doc and wording items.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing. No file under protocol/ or kernel/src changes (§8 item 2), and there is no new ticket, frame or field (§8 item 7). I did not open ADR-019 or ADR-020.
- (c) What the page may call (the app's commands, `capabilities/`): changes nothing. No shell file is in §7, and `viewport_query`'s shape is unchanged.
- (d) §9's list as Amendment 2 item 9 reads it: not complete. It omits the unit-test binaries of the engine, the kernel and frontends/shell/src-tauri; the engine's takes the path (D11, `r-08`).
- **The check's statement: changes nothing.** The section "Predicate admission (control-plane filter parsing)" bounds caller-authored predicate text reaching a statically linked parser that does no runtime extension fetch.
  - The check is engine-written.
  - Its only caller-derived part is a column name that admission matched exactly to a file-schema field; `quote_ident` quotes it.
  - `isnan` is in the engine's own statement, not in the caller's predicate.
  - Autoload and autoinstall stay off (`CONFIGURE_SQL`), so a missing function fails at bind and fetches nothing.
- **ADR-021 decision 3: yes.** No text, parse, admission or WHERE string changes. The piece makes DuckDB's own ordering hold (57/57 under both names in the deciding probe); it does not change what `duckdb-expr/0` means.

## Findings
**Correctness:** none (no code exists).

**Evidence (blocking):**
- **E5.** Amendment 2 items 2 and 6, read together, make R2 unbuildable for T10. Item 2 adds a read of the dataset's fact, through the new `pub(crate)` accessor of §2.3, to T10. Item 6 still says T10 is observed green on main with only T1, T6, T11 and T12 left out, and §4/§5 predict "T10 green on main". With the fact read in it, T10 does not compile on main. Rests on the form's Amendment 2 items 2 and 6, §4's T10 row and §5's predictions. Blocks. Fix: proposed item 1.

**Architecture (not blocking):** `engine/src/stream.rs` 360 is at risk (step 5, `r-14`, `r-18`).

**Documentation (must be fixed before the merge, not blocking).** None of these is the human's wording; each is the gates' words as the advisor chose them. A worker or the advisor applies the replacement words below, with no re-gate, after the advisor sees them.
- **D7.** Item 10 places the second comment of `produce` "below the `SQL_PREPARED` mark"; it is between `conn.prepare` (1805) and that mark (1811) (`r-06`). Proposed item 2.
- **D8.** Item 4's "Its removal changes no row" is untrue for a file whose stored boxes hold NaN (§2.10's item 90 fact, and item 5). Proposed item 3.
- **D9.** Item 5's list leaves out §3 "keeps today's plan", §3 "that columns with no NaN are untouched", and §5's declared unchanged rows outside the In list. Proposed item 4.
- **D10.** §6's R4 row says "M1 to M9". Proposed item 5.
- **D11.** Item 9's list leaves out the unit-test binaries (`r-08`). Proposed item 6.
- **D12.** T12 part (i) has no file bound. A file of three or fewer batches lets the producer end `Ok` before the cancel, which makes "terminal `Cancelled`" and "connection discarded" depend on thread scheduling. This is the race item 14 closed for T9. Proposed item 7.

**Clause checks for the proposed words:**
- Item 2: line 1805 `.prepare(sql)`, the comment at lines 1807–1810, the mark at line 1811 (`r-06`).
- Item 3: §2.10's item 90 fact, and Amendment 2 item 3's undo, which runs whenever the SET was made and no RESET succeeded.
- Item 4: each quoted span is byte-copied from §3 and §5 as committed at 38f05f84.
- Item 5: §6's R4 row; M10 and M11 in Amendment 2 items 1 and 2.
- Item 6: `r-08`; T1, T6 and T9–T12 are in engine/src/stream.rs's test module (§4).
- Item 7: `MAX_QUEUED_BATCHES` is 2 and the channel is `sync_channel(MAX_QUEUED_BATCHES)` (stream.rs `stream_inner`). With four or more batches and the consumer reading none, the producer blocks on a send, so it cannot end before the cancel.

## Amendment proposed (exact text, appended after Amendment 2; it goes to the advisor before any commit, ADV-2026-11-27-10 item 2)
```

### Amendment 3

Made after the reviewer's form gate, attempt 2, and before any code; no build, run or mutation outcome has been seen. A declaration before any code; no class of the template's list is claimed. The findings and the words are the reviewer's (state/consults/gates/2026-12-19-nan-rows-returned-by-a-greater-than-filter-on-a-float-column-form-gate-reviewer-2.md); none is the human's or the advisor's.

1. R2 for T10. T10's assertion that the dataset's fact for `f` reads true (Amendment 2 item 2) names the new accessor, so for the run on main it is left out of the test module with T1, T6, T11 and T12 (Amendment 2 item 6) and recorded as not compiling on main; the rest of T10 is observed green there. §4's "Main: green" for T10 and §5's prediction that T10 is green on both read so.

2. Amendment 2 item 10's last sentence reads: §2.7's comment of `produce` is both comments there that name that span: the one above the `PRODUCER_STARTED` mark and the one between `conn.prepare` and the `SQL_PREPARED` mark.

3. Amendment 2 item 4's second sentence reads: Its removal changes no row of a file whose stored boxes hold no NaN, and on any other file only the rows §2.10's item 90 fact names, and leaves no setting on a later lease, since item 3's undo then runs; only that first statement's plan would show it, and no test here reads a plan.

4. The sentences Amendment 2 item 5 says hold except in the case of a failed step-4 RESET also include: §3's "keeps today's plan", after the narrowing; §3's "that columns with no NaN are untouched", among what the advisor's Note needs; and §5's "the rows of every stream outside §2.10's In list", among the declared unchanged, where in that case only the rows §2.10's item 90 fact names can change.

5. §6's R4 runs M1 to M11, one rebuild and one narrow test run each.

6. §9 posture (d), as Amendment 2 item 9 reads it, also names the unit-test binaries of the engine, the kernel and frontends/shell/src-tauri; the engine's runs T1, T6, T9, T10, T11 and T12 and takes the path.

7. T12 part (i)'s file gives more batches than `MAX_QUEUED_BATCHES` plus one, as T9's does (Amendment 2 item 14), so the cancel lands before the producer ends.
```
No byte of the human's or the advisor's was found different.

## Files read
- **In the checkout:**
  - the form, whole;
  - ADV-2026-12-19-24, whole;
  - my attempt-1 report, whole;
  - the architect's attempt-1 report: by grep, plus its proposed amendment;
  - the cost run's report: by grep (`r-12`);
  - docs/09's "Predicate admission" section;
  - the ADV-2026-11-29-06 ruling: its item 2 lines only.
- **Code:**
  - engine/src/cancel.rs: `execute_guarded`, `test_support`, `is_executing`, `attach`/`detach`;
  - engine/src/dataset.rs: `read_kv_metadata`, `probe_schema`, `admit_identity`'s guarded scan, `run_identity_scan`, and the identity-scan hook test;
  - engine/src/index.rs: `build_observed`'s guard call, `scan`;
  - engine/src/stream.rs: `stream_inner`, `produce`, `quote_ident`, the top of `flush`, plus symbols by grep (`ViewportQuery::all`, `stream_for_publish`, `ConnectionFacts`, `MAX_QUEUED_BATCHES`, the test module);
  - engine/src/trace.rs: event and span docs, lines 404–523;
  - engine/src/lib.rs: the fixture gate;
  - engine/src/fixture.rs: public functions by grep;
  - engine/Cargo.toml, kernel/Cargo.toml, frontends/shell/src-tauri/Cargo.toml, and the root Cargo.toml's workspace section;
  - kernel/src/params.rs: `StreamParams`;
  - kernel/src/lib.rs: `open_engine_stream`, `AdmissionMode`, the factory constructors;
  - kernel/src/main.rs, kernel/src/bin/publish-bundle.rs, and the examples' and shell's sources: by grep.

## Departures
1. The ruling states no sha256 for the form before the amendment, and no bytes or sha256 for the fence. Step 1 compares the figures it does state (412 lines and 42433 bytes; 34 lines) and adds a byte comparison with the form at HEAD~1.
2. To settle the item-9 list and T10's or T12's buildability, I read a few symbols beyond those the brief names: kernel/src/params.rs, kernel/src/lib.rs's factory, engine/src/index.rs `scan`, engine/src/lib.rs, and the manifests. All read-only.
3. The tool moved verify-quotes to the background; I read its log only after the completion notice.

REPORT PATH: state/consults/gates/2026-12-19-nan-rows-returned-by-a-greater-than-filter-on-a-float-column-form-gate-reviewer-2.md

No call was refused.
