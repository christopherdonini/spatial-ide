VERDICT: FAIL — the NaN containment form at 19efcae9 with Amendment 1: quotations equal 7 of 7; figures hold 22 of 25; test rows decidable 13 of 13; mutations caught 9 of 9; red-first holds; gaps declared; ceilings fit; amendment not; R6 filters admitted; span right; cites clean; amendments proposed 1; posture (a) changes nothing (b) changes nothing (c) changes nothing (d) not; check's statement changes nothing; decision 3 yes — reviewed main @ b0135594f536f04ceee171864431eebc7df06edf

All my files are in D:/wt-data/nanform-gate-1219/r (r-01 to r-50). No file in the checkout was changed.

## Steps

**Step 1. Quotations.** Script `r-22-step1-quotes.mjs`, output `r-23-step1-out.txt`, exit 0, FAILS=0.
- §2.1, SET text: EQUAL. It matches the cost run's bullet beginning "- SET texts, verbatim:", which lies inside THE AREA AND THE STATEMENTS.
- §2.1, RESET text: EQUAL.
- §2.6, the three strings: EQUAL against ADV-2026-12-19-19 item 2 point 5.
- D-17: all 15 cells (p50, p95 and the scan rows for A to E) and "n=31" are EQUAL to the report's TABLE and MEASUREMENT 3. (The column's label is a separate Evidence finding, E3.)
- Amendment 1: EQUAL. The fence of ADV-2026-12-19-22 recomputes to 14 lines, 2246 bytes, sha256 9fb629dbd00aacdd6b6d9e8376143444f76dcf0c5c9c8aafa0d81d5df5c35ecf. The form's tail from the empty line before `## Amendments` is byte-equal to it: 2246 bytes, the same sha256. From the `## Amendments` line on, it equals the fence minus its first byte (2245 bytes).

The script, whole:
```
// Step 1: byte comparisons of the texts the form marks verbatim, and Amendment 1 against its fence.
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
const R = 'D:/wt/read-main-b0135594/';
const form = readFileSync(R + 'governance/forms/engine/NAN-ROWS-UNDER-A-FLOAT-FILTER-DECIDED-ROW-BY-ROW-FULL-PREREGISTRATION.md');
const cost = readFileSync(R + 'state/consults/2026-12-19-nan-containment-cost-run-tester-report.md', 'utf8');
const r19 = readFileSync(R + 'state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-19-the-nan-containments-form-the-draft-taken-its-ten-open-points-ruled-how-it-becomes-the-form.md', 'utf8');
const r22 = readFileSync(R + 'state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-22-the-nan-containments-form-its-three-open-points-the-span-check-and-amendment-1.md');
const formS = form.toString('utf8');
let fails = 0;
function rep(name, ok, detail) { console.log((ok ? 'EQUAL   ' : 'DIFFERS ') + name + (detail ? ' :: ' + detail : '')); if (!ok) fails++; }
const sec21 = formS.split('### §2.1')[1].split('### §2.2')[0];
const formTicks = [...sec21.matchAll(/`([^`]+)`/g)].map(m => m[1]);
const costBullet = cost.split('\n').find(l => l.startsWith('- SET texts, verbatim:'));
const costTicks = [...costBullet.matchAll(/`([^`]+)`/g)].map(m => m[1]);
console.log('form 2.1 spans: ' + JSON.stringify(formTicks));
console.log('cost bullet spans: ' + JSON.stringify(costTicks));
rep('2.1 SET text', formTicks[0] === costTicks[0], 'form=' + formTicks[0] + ' | source=' + costTicks[0]);
rep('2.1 RESET text', formTicks[1] === costTicks[2], 'form=' + formTicks[1] + ' | source=' + costTicks[2]);
const secHead = cost.split('\n').some(l => l === 'THE AREA AND THE STATEMENTS');
const iHead = cost.indexOf('\nTHE AREA AND THE STATEMENTS\n'), iNext = cost.indexOf('\nENGINE CHECKS\n'), iB = cost.indexOf(costBullet);
rep('2.1 source bullet lies in section THE AREA AND THE STATEMENTS', secHead && iHead < iB && iB < iNext, 'head=' + iHead + ' bullet=' + iB + ' next=' + iNext);
const fence = formS.split('### §2.6')[1].split('```\n')[1];
const formStrings = fence.split('\n').filter(s => s.length);
const p5 = r19.split('\n').find(l => l.includes('5. The phase words are mine'));
const srcStrings = [...p5.matchAll(/"([^"]+)"/g)].map(m => m[1]).filter(s => s.startsWith('float filter'));
console.log('form 2.6 strings: ' + JSON.stringify(formStrings));
console.log('ruling point 5 strings: ' + JSON.stringify(srcStrings));
for (let i = 0; i < 3; i++) rep('2.6 string ' + (i + 1), formStrings[i] === srcStrings[i] && formStrings.length === 3, 'form=' + formStrings[i] + ' | source=' + srcStrings[i]);
const d17rows = formS.split('\n').filter(l => /^\| [A-E] \|/.test(l)).map(l => l.split('|').map(s => s.trim()));
const tab = cost.split('\nTABLE\n')[1].split('\nMEASUREMENT 3')[0].split('\n').filter(l => /^\| [A-F]′? \|/.test(l)).map(l => l.split('|').map(s => s.trim()));
const m3 = cost.split('\nMEASUREMENT 3, per configuration\n')[1].split('\nTHE current_setting')[0];
const scanRows = { A: m3.split('A (S′, no setting):')[1].match(/\| ([\d,]+) rows \|/)[1], B: m3.split('B and C (')[1].match(/\| ([\d,]+) rows \|/)[1], D: m3.split('D (S, no setting):')[1].match(/\| ([\d,]+) rows \|/)[1], E: m3.split('E (S, both):')[1].match(/\| ([\d,]+) rows \|/)[1] };
scanRows.C = scanRows.B;
for (const r of d17rows) {
  const cfg = r[1]; const t = tab.find(x => x[1] === cfg);
  rep('D-17 ' + cfg + ' p50', r[3] === t[6], 'form=' + r[3] + ' | TABLE=' + t[6]);
  rep('D-17 ' + cfg + ' p95', r[4] === t[7], 'form=' + r[4] + ' | TABLE=' + t[7]);
  rep('D-17 ' + cfg + ' scan rows', r[5] === scanRows[cfg], 'form=' + r[5] + ' | MEASUREMENT 3=' + scanRows[cfg]);
}
rep('D-17 n=31', /n=31 each/.test(cost) && /n=31 each/.test(formS), '');
const r22s = r22.toString('utf8');
const a = r22s.indexOf('````\n') + 5; const b = r22s.lastIndexOf('````');
const fenceBytes = Buffer.from(r22s.slice(a, b), 'utf8');
const fenceSha = createHash('sha256').update(fenceBytes).digest('hex');
const fenceLines = fenceBytes.toString('utf8').split('\n').length - 1;
console.log('fence: lines=' + fenceLines + ' bytes=' + fenceBytes.length + ' sha256=' + fenceSha);
rep('fence matches the ruling item 5 figures', fenceLines === 14 && fenceBytes.length === 2246 && fenceSha === '9fb629dbd00aacdd6b6d9e8376143444f76dcf0c5c9c8aafa0d81d5df5c35ecf', '');
const i = form.indexOf(Buffer.from('\n## Amendments\n'));
const tail = form.subarray(i);
const tailSha = createHash('sha256').update(tail).digest('hex');
console.log('form tail from the line before ## Amendments: bytes=' + tail.length + ' sha256=' + tailSha);
rep('Amendment 1 (form tail incl. its preceding empty line) == fence', Buffer.compare(tail, fenceBytes) === 0, '');
const fromHeading = form.subarray(i + 1);
const fenceFromHeading = fenceBytes.subarray(1);
rep('form from line ## Amendments to end == fence from its second line', Buffer.compare(fromHeading, fenceFromHeading) === 0, 'bytes=' + fromHeading.length);
console.log('FAILS=' + fails);
process.exit(fails ? 1 : 0);
```

**Step 2. Figures and facts, row by row.** Read from the code (`r-09`, `r-10`, `r-11`, `r-12`, `r-13`, `r-14`, `r-15`, `r-16`, `r-24`) and from the reports (`r-01`, `r-23`, `r-24`, `r-25`). 22 of 25 rows hold.
- **D-1 to D-16 hold, 16 rows.**
  - D-1: `format!("({})", f.sql_text())`, followed by `AND` and the box.
  - D-3: `verify` is `SELECT 1`, drained; `Drop` discards.
  - D-4: idle connections are one `Vec` used by `pop`/`push`; the stream class has 4 slots.
  - D-7: in `flush`, a failed `tx.send` becomes `Cancelled`.
  - D-10: the pool doc names libduckdb-sys 1.10505.0, `core_functions` and v1.5.5.
  - D-11: `mark` returns early unless enabled.
  - D-13: ids start at 0, row id takes `[id % len]` of each list, and each FilterWitness float list holds one NaN.
  - D-14: the deciding probe's section 7 aggregate shows both=57/57, equal_IEEE=34, fp=48, sp=47, and all nine readings after RESET are `""`. File C has `min=none max=none`.
  - D-15: the statistics probe's reading — "The statistics leave NaN out."
  - D-16: holds as a sight read. At the checkout's origin/main, after the wide decimal merged, such a column is recorded as `Decimal256` (`r-37`).
- **D-17: differs (E3).** The figures are equal, but the column "Rows the scan read" does not hold for A and D. Those are the scan operator's row counts after the filters pushed into it, and the report says row groups read are "not shown".
- **§3 change 1: both figures hold.** On S2, `f > 0` gives none [3-5] and both [2-5]. On S1, `NOT (f > 0)` gives none [1-3] and both [1,3].
- **§3, "the cost in words":**
  - Bullet 1, "markedly later": holds.
  - Bullet 2: differs (E2). It holds at the p50 (C 128841 against B 130342) but not at the p95 (C 162596 against B 157358).
  - Bullet 3: differs in part (E3). "read every row" holds for B and C (100,000). "without the setting read only the area's rows" does not: A's 12,494 rows are the rows in the area that pass the filter, not the area's 25,108, and the rows read are not shown.
  - Bullet 4, "first batch only": holds.
- **T2's "14 S cases": holds.** The none-aggregate's "NOT equal A" list has 14 S cases plus N.
- **K1's group: holds by reading.** In FilterWitness, id 4 holds -inf and id 5 holds NaN. With row_group_rows 2 they share a group, and the arrow-rs writer leaves NaN out of the stored largest value (D-15).

**Step 3. Test rows.** Script `r-26-step3-names.sh`, output `r-27-step3-out.txt`, exit 0.
- Each of the 13 names is absent from the tree's `*.rs` files.
- The three new files do not exist yet.
- Every existing path the form names exists. `spec_s` is present in kernel/tests/first_batch_factorial.rs.

```
#!/bin/bash
# Step 3: no test name of section 4 already exists in the tree; no new file exists yet.
R=D:/wt/read-main-b0135594
fails=0
for n in s1_to_s7_rows_follow_duckdbs_ordering_under_every_probed_filter a_file_of_six_row_groups_keeps_nan_rows_by_duckdbs_ordering a_float32_column_is_contained_as_a_float64_one a_nan_free_float_column_keeps_its_rows a_duckdb_copy_written_file_gives_the_same_rows a_filter_naming_no_float_column_is_unchanged the_row_by_row_setting_names_are_accepted_by_the_bundled_duckdb the_nan_check_finds_nan_left_out_of_statistics_and_in_a_group_with_none a_cancelled_stream_under_the_setting_never_returns_its_connection the_next_lease_on_the_same_connection_does_not_carry_the_setting the_setting_is_decided_only_by_a_float_column_that_holds_nan a_cancel_before_the_nan_check_completes_stores_nothing a_float_filter_on_a_column_holding_nan_returns_duckdbs_ordering_through_viewport_query; do
  c=$(timeout 60 git -C $R grep -c -F "$n" -- '*.rs' | wc -l)
  if [ "$c" = "0" ]; then echo "ABSENT in *.rs: $n"; else echo "PRESENT in *.rs ($c files): $n"; fails=$((fails+1)); fi
done
for f in engine/tests/nan_filter_rows.rs engine/tests/nan_filter_cost.rs kernel/tests/nan_filter_rows_skp.rs; do
  if [ -e "$R/$f" ]; then echo "EXISTS (form says new): $f"; fails=$((fails+1)); else echo "NEW as the form says: $f"; fi
done
for f in engine/src/stream.rs engine/src/dataset.rs engine/src/trace.rs kernel/RESULTS.md KNOWN-LIMITATIONS.md docs/adr/ADR-021-row-filter-on-viewport-query.md engine/tests/connection_reuse.rs engine/tests/filter_composition.rs engine/tests/cancel_execute_window.rs engine/tests/filter_type_admission.rs kernel/tests/skp_filter_cancellation.rs kernel/tests/first_batch_factorial.rs kernel/src/lib.rs kernel/src/publish/mod.rs kernel/src/session_history.rs engine/src/cancel.rs engine/src/pool.rs engine/src/predicate.rs engine/src/fixture.rs engine/src/layout.rs kernel/src/main.rs kernel/src/bin/publish-bundle.rs frontends/shell/src-tauri; do
  if [ -e "$R/$f" ]; then echo "PATH EXISTS: $f"; else echo "PATH MISSING: $f"; fails=$((fails+1)); fi
done
c=$(timeout 60 git -C $R grep -c -E 'fn spec_s\b' -- kernel/tests/first_batch_factorial.rs | wc -l); echo "spec_s in first_batch_factorial.rs: files=$c"
echo "FAILS=$fails"
exit $fails
```

The rows:
- **engine/tests/nan_filter_rows.rs** (new): T2, T3, T4, T5, T7, T8.
- **engine/src/stream.rs's test module:** T1, T6, T9, T10, T11, T12.
- **kernel/tests/nan_filter_rows_skp.rs** (new): K1.

All 13 are decidable as written, with these caveats:
- T2's row-limit case states no comparison rule (Documentation, proposed item 11).
- T9 does not bound its file's size, so the cancel may land after the producer has ended (proposed item 11).
- T12 is decidable but cannot fail under the defect it guards (E1).

File shapes:
- **S1 to S7:** defined in the deciding probe's test file (`specs()`, in its section 2) and its section 4 FILE lines. Values per group are listed; point x=2600000+id, y=1200000+id.
- **S3 shape:** that file's S3, a Float32 column.
- **S5 shape:** that file's S5 (group 0 all NaN, with no min or max).
- **File C:** the probe's section 4 `C-WRITE-SQL (2048 rows a group)` statement.
- **S′:** the cost run's "S AND S′" section — spec_s fields, `AttributeMode::MultiType`, written by `write_geoparquet_cancellable`.
- **Filter-witness spec:** engine/src/fixture.rs `FILTER_WITNESS_F32` and `FILTER_WITNESS_F64`, with `[id % len]` and ids from 0.
- **The six-group file (T3):** described in the form by its groups' kinds only. The worker writes the values; the expected rows come from the DuckDB-ordering model, so the row stays decidable.
- **T6's S5-shaped control:** "with no NaN" leaves group 0's replacement values to the worker; any non-NaN values decide it.

**Step 4. Mutations.** All nine name a test, and by my reading each named row fails under its mutation:
- M1: T2, T3 and K1 lose the NaN rows.
- M2 and M3: the probe's aggregate lists S2 `f > 0` as unequal under statistics_propagation alone, and S1 `f > 0` as unequal under filter_pushdown alone.
- M4: T10's lease pops the same physical connection (the idle `Vec` is used by `pop`/`push`, and the default pool reuses connections), so `current_setting` is non-empty.
- M5: T9 — predicted. It rests on `verify` succeeding on a connection interrupted mid-stream; R4 observes it.
- M6: T2, K1, and T6 where the mutation is in the check.
- M7: T6's control or T11, depending on where it is applied; one of them catches it.
- M8: T4.
- M9: T2. Planning happens at execute, because the path is a bound parameter.

Planned behaviour that no row or mutation reaches and that is not on the declared list:
- (i) The stored fact being reused. §2.3's "When it is stored" and §3's "pays the check once per open file and column": a "never store" mutation changes no row or assertion (E4).
- (ii) The RESET of §2.4 step 4: removing it changes no row (E4).
- (iii) A cancel during the check storing false: no mutation targets it, and T12 accepts false (E1).

**Step 5. Red first: holds.**
- T2, T3, T4 and K1 are red on main. Main runs no setting. The probe's "AGG engine check (no setting): compared=47 equal=47" shows that the engine's own stream reproduces the unequal rows. T3's group with values below 0 and a NaN is pruned, as S2's group 0 is.
- T5, T7 and T8 are green on both. T7's file C is all "A" with no setting.
- T9 and T10 are green on main: an `Err` drops the lease, the idle `pop` gives the same id back, and main makes no setting.
- T1, T6, T11 and T12 name new private items (the constants, the check, the decision function, the fact map), so they do not compile on main.

**Step 6. Gaps and invalidators.**

Declared gaps:
- §5's six gaps and Amendment 1 item 3's f32 gap are declared.
- Each has a reason except "the app is not run", which has none (Documentation, proposed item 9).
- Only the f32 gap (ADV-2026-12-19-22 item 3) and §4's failed-step-4 RESET (ADV-2026-12-19-22 item 1) cite a ruling. The others carry a reason without a ruling cite.

Invalidators, and how the build gate can check each mechanically:
1. T1's control: T1's assertion in R2/R3 output.
2. T5 red after the change: R3 output.
3. An existing test changes its outcome: there is no main whole-suite baseline in R1 to R5, so this is only checkable against main's CI at the build's merge base (proposed item 10).
4. A file outside §7, a dependency, a lockfile change or a new `pub`:
   - `git diff --name-only origin/main...HEAD` against §7 plus trace.rs;
   - `Cargo.toml`/`Cargo.lock` absent from that list;
   - added lines matching `^\+.*\bpub\b` other than `pub(crate)`.
5. K1's shape needs a change to engine/src/fixture.rs: the name list.
6. R6 cannot give a NaN column: R6's report count.

§8's sights:
- Items 1, 2, 6, 7 and 9, and Amendment 1's trace.rs sight, by diff and grep. For the trace.rs sight, `git diff -U0 origin/main...HEAD -- engine/src/trace.rs` lines starting `+` or `-` must all match `^[+-]\s*///`.
- Item 5 by `git grep` of the check's callers.
- Item 8 by added `trace::mark(` lines.
- Items 10 and 12 by byte comparison and diff hunks.
- Items 3, 4 and 11 partly by reading: build_sql's hunks; that the SET constant has its one caller in `produce`, reached by publish only with no filter (D-9); prose claims.

**Step 7. Ceilings.** Script `r-38-step7-ceilings.mjs`, output `r-39-step7-out.txt`, exit 0.
- §7 adds up: computed 1730 over 8 files, stated 1730 over 8.
- Amendment 1's total adds up: computed 1742 over 9, stated 1742 over 9.
- Content risk (Architecture, non-blocking):
  - stream.rs's 300 holds the production change plus six unit tests and the NaN files they write.
  - nan_filter_cost.rs's 300 compares with the cost run's own harness of 631 lines (its test-file fence).
  - nan_filter_rows.rs's 750 compares with the deciding probe's matrix file of 1311 lines, now under four query shapes.
  - Under §7 an overrun is class 8, so there is no correction now.
  - trace.rs's 12 is enough for clauses appended to the docs of `SPAN_STATEMENT_PREPARE` and `PRODUCER_STARTED` without re-wrapping.

```
// Step 7: the section 7 table's total, and Amendment 1 item 2's total, computed from the rows.
import { readFileSync } from 'node:fs';
const form = readFileSync('D:/wt/read-main-b0135594/governance/forms/engine/NAN-ROWS-UNDER-A-FLOAT-FILTER-DECIDED-ROW-BY-ROW-FULL-PREREGISTRATION.md', 'utf8');
const s7 = form.split('\n## §7. Ceilings\n')[1].split('\n## §8.')[0];
const rows = s7.split('\n').filter(l => /^\| `[^`]+`/.test(l)).map(l => { const c = l.split('|').map(s => s.trim()); return { file: c[1], ceil: Number(c[2]) }; });
for (const r of rows) console.log('row ' + r.file + ' ' + r.ceil);
const sum = rows.reduce((a, r) => a + r.ceil, 0);
const stated = s7.match(/\*\*Total\*\* \| \*\*([\d,]+) over (\d+) files\*\*/);
const statedN = Number(stated[1].replace(/,/g, '')), statedF = Number(stated[2]);
console.log('computed: ' + sum + ' over ' + rows.length + ' files; stated: ' + statedN + ' over ' + statedF + ' files');
const ok1 = sum === statedN && rows.length === statedF;
console.log((ok1 ? 'PASS' : 'FAIL') + ' section 7 total: computed ' + sum + '/' + rows.length + ' vs stated ' + statedN + '/' + statedF);
const am = form.split('\n### Amendment 1\n')[1];
const add = Number(am.match(/joins §7 with a ceiling of (\d+)/)[1]);
const amTot = am.match(/§7's total reads ([\d,]+) over (\d+) files/);
const amN = Number(amTot[1].replace(/,/g, '')), amF = Number(amTot[2]);
const ok2 = sum + add === amN && rows.length + 1 === amF;
console.log((ok2 ? 'PASS' : 'FAIL') + ' Amendment 1 total: computed ' + (sum + add) + '/' + (rows.length + 1) + ' vs stated ' + amN + '/' + amF);
process.exit(ok1 && ok2 ? 0 : 1);
```

**Step 8. Amendment 1, read with the form.**
- **Item 1** settles §2.4. It leaves untrue, in the failed-RESET case only (which no test reaches): §1's "keeps today's plan", §2.3's last bullet, and §5's second falsification (D1). It does not change the order.
- **Item 2** settles §2.7. No conflict.
  - §5 invalidator 4 now admits trace.rs.
  - `SPAN_STATEMENT_PREPARE`'s doc says "the only segment a prepared-statement-reuse lever can remove", and `PRODUCER_STARTED`'s doc says "conn.prepare()'s own cost" (`r-13`). Both fall under the item's "any other doc comment" clause.
  - It does not change the order.
- **Item 3** settles §6. No conflict, and it does not change the order. Admission:
  - `area > 4980.356077036669` on S′ is admitted, by evidence: the cost run's "S AND S′" section says admission "kept it".
  - `"f64" > 1` on the filter-witness file is admitted, by reading, not run:
    - stage 1 collects a quoted `COLUMN_REF` as its single name (`walk_expr`, `r-08`);
    - stage 2 matches "f64" exactly to a Float64 field, with surrogate DOUBLE;
    - stage 3 binds DOUBLE > integer to BOOLEAN;
    - the type walk admits the same shape in `f64 + f64 > 0` and `f32 = 16777217` (`r-05`);
    - quoted names such as `"id" > 3` are in the admission campaign's corpus.
- **Item 4** settles the span check. No conflict, and it does not change the order.

**Step 9. Span checks.**
- Script `r-31-step9-ancestry.sh`, output `r-32-step9-out.txt`, exit 1. 22 of 23 rows agree. The wide decimal row disagrees only because the checkout's origin/main moved after the checkout.
- Script `r-33-step9b.sh`, output `r-34-step9b-out.txt`, exit 0. 3166d3ae4320 is not an ancestor of 19efcae9, e5d437cd or b0135594, so both records' classifications are right at their own mains.
- A fact for the custodian: the checkout's origin/main is 32ef1ae29, "Merge pull request #457 from <owner>/cut/wide-decimal-above-precision-38-read-as-a-number". The wide decimal has therefore merged since the checkout (dataset.rs +230/-30, KNOWN-LIMITATIONS.md +3/-0). At that origin/main, D-2's `lease_for_stream`, D-12's `pin` and `open_inner`, and D-16 still read as the form has them (`r-37`).
- The first record lists no open pull request, while the second lists #457 as a draft. Without gh I cannot say whether #457 was open at the first run. Nothing turns on it, because step 3a caught the branch.

```
#!/bin/bash
# Step 9: each span-check record's branch classification, by merge-base --is-ancestor exit codes on the checkout's own remote refs.
R=D:/wt/read-main-b0135594
G="timeout 60 git -C $R"
anc() { $G merge-base --is-ancestor "$1" "$2"; local s=$?; case $s in 0) echo yes;; 1) echo no;; *) echo "ERR$s";; esac; }
st1=$(anc origin/main origin/main); st2=$(anc origin/main origin/main~1)
echo "self-test: origin/main of itself=$st1 (want yes); origin/main of origin/main~1=$st2 (want no)"
[ "$st1" = yes ] && [ "$st2" = no ] || { echo SELFTEST-FAIL; exit 2; }
echo "origin/main=$($G rev-parse origin/main) origin/release/v0.2=$($G rev-parse origin/release/v0.2) HEAD=$($G rev-parse HEAD)"
echo "HEAD is ancestor of origin/main: $(anc HEAD origin/main); origin/main ancestor of HEAD: $(anc origin/main HEAD)"
echo "form commit 19efcae9 on HEAD: $(anc 19efcae9aa7231f11dd0bf25439b29c3970f6fdc HEAD); amendment e5d437cd on HEAD: $(anc e5d437cd5d8f61b62f02a919aced7b9c6fbac86b HEAD)"
mism=0
while read -r name sha12 recm recr; do
  full=$($G rev-parse -q --verify "origin/$name" 2>/dev/null)
  if [ -z "$full" ]; then echo "NO LOCAL REF: $name"; mism=$((mism+1)); continue; fi
  headmatch=$([ "${full:0:12}" = "$sha12" ] && echo same || echo "differs(${full:0:12})")
  m=$(anc "$sha12" origin/main); r=$(anc "$sha12" origin/release/v0.2)
  ok=$([ "$m" = "$recm" ] && [ "$r" = "$recr" ] && echo AGREES || echo DISAGREES)
  [ "$ok" = AGREES ] || mism=$((mism+1))
  echo "$ok $name @ $sha12 (local head $headmatch): main $m (record $recm); release/v0.2 $r (record $recr)"
done <<'LIST'
(the 23 rows of the two records' steps 3a and 3b: name, 12-hex head, recorded main ancestry, recorded release/v0.2 ancestry)
LIST
echo "trace.rs numstat origin/main...origin/release/v0.2: $($G diff --numstat origin/main...origin/release/v0.2 -- engine/src/trace.rs)"
echo "trace.rs numstat origin/main...wide decimal branch: [$($G diff --numstat origin/main...origin/cut/wide-decimal-above-precision-38-read-as-a-number -- engine/src/trace.rs)]"
echo "wide decimal branch files touching section 7 paths: $($G diff --name-only origin/main...origin/cut/wide-decimal-above-precision-38-read-as-a-number -- engine/src/stream.rs engine/src/dataset.rs engine/src/trace.rs KNOWN-LIMITATIONS.md kernel/RESULTS.md docs/adr/ADR-021-row-filter-on-viewport-query.md | tr '\n' ' ')"
echo "MISMATCHES=$mism"
exit $mism
```
(The LIST here-document in my file holds the 23 rows themselves, copied from the two records. I shortened it above for length; the file in my folder is whole.)

```
#!/bin/bash
# Step 9b: the wide decimal branch against each record's own main, and what origin/main holds past the checkout.
R=D:/wt/read-main-b0135594
G="timeout 60 git -C $R"
anc() { $G merge-base --is-ancestor "$1" "$2"; local s=$?; case $s in 0) echo yes;; 1) echo no;; *) echo "ERR$s";; esac; }
for base in 19efcae9aa7231f11dd0bf25439b29c3970f6fdc e5d437cd5d8f61b62f02a919aced7b9c6fbac86b b0135594f536f04ceee171864431eebc7df06edf; do
  echo "3166d3ae4320 ancestor of ${base:0:12}: $(anc 3166d3ae4320 $base)"
done
echo "local head of the wide decimal branch: $($G rev-parse origin/cut/wide-decimal-above-precision-38-read-as-a-number)"
echo "its head ancestor of origin/main: $(anc origin/cut/wide-decimal-above-precision-38-read-as-a-number origin/main)"
echo "commits on origin/main past the checkout HEAD (first-parent, oldest last):"
$G log --first-parent --format='%h %ad %s' --date=short b0135594f536f04ceee171864431eebc7df06edf..origin/main | head -40
echo "numstat of section 7 paths and trace.rs, checkout HEAD..origin/main:"
$G diff --numstat b0135594f536f04ceee171864431eebc7df06edf origin/main -- engine/src/stream.rs engine/src/dataset.rs engine/src/trace.rs KNOWN-LIMITATIONS.md kernel/RESULTS.md docs/adr/ADR-021-row-filter-on-viewport-query.md governance/forms/engine/NAN-ROWS-UNDER-A-FLOAT-FILTER-DECIDED-ROW-BY-ROW-FULL-PREREGISTRATION.md
echo done
```
`r-35-merged-dataset.sh` ran `git show origin/main:engine/src/dataset.rs` into `r-36` and grepped it. Its output is `r-37`, exit 0.

**Step 10. Cites.**
- `timeout 600 node scripts/plan/verify-cites.mjs` in the checkout, output `r-28-verify-cites.txt`, exit 0. It printed "verify:cites PASS — every rooted (in-tree) path:line reference across 6000 file(s) resolves. (310 loose reference(s) advised above.)". No advisory line names the form or its sources (`r-29`).
- `timeout 600 node scripts/plan/verify-quotes.mjs`, output `r-30-verify-quotes.txt`. The tool moved it to the background after 180 s; I waited for its completion notice (exit 0). It printed "verify:quotes PASS — 458 checked, 426 verified, 30 baselined, 2 advisory, ... 988 ruling cites resolved, 0 ruling-cite errors." No line names the form.
- Path script `r-40-step10-paths.mjs`, output `r-41`, exit 1. All 44 path-like names exist or are marked new. The four "MISSING" lines are docs/08, docs/09, docs/02 and docs/10: the form cites docs by number, which my pattern read as paths. The check is reported as it ran, not edited.

```
// Step 10: every path-like token the form names (whole file, Amendment 1 included) exists in the checkout, or is marked new.
import { readFileSync, existsSync } from 'node:fs';
const R = 'D:/wt/read-main-b0135594/';
const form = readFileSync(R + 'governance/forms/engine/NAN-ROWS-UNDER-A-FLOAT-FILTER-DECIDED-ROW-BY-ROW-FULL-PREREGISTRATION.md', 'utf8');
const lines = form.split('\n');
const re = /(?:^|[\s`(])((?:governance|state|engine|kernel|docs|frontends|protocol|renderer|capabilities)\/[A-Za-z0-9_.\/-]*[A-Za-z0-9_]|KNOWN-LIMITATIONS\.md)/g;
const seen = new Map();
lines.forEach((l, i) => { for (const m of l.matchAll(re)) { const p = m[1]; if (!seen.has(p)) seen.set(p, { line: i + 1, text: l }); } });
let missingUnmarked = 0;
for (const [p, v] of seen) {
  const ex = existsSync(R + p);
  const markedNew = /\(new/.test(v.text) && v.text.includes(p);
  let verdict = ex ? 'EXISTS' : (markedNew ? 'NEW (marked new on its line)' : 'MISSING');
  if (!ex && !markedNew) {
    const anyNew = lines.some(l => l.includes(p) && /\(new/.test(l));
    verdict = anyNew ? 'NEW (marked new elsewhere in the form)' : 'MISSING';
  }
  if (verdict === 'MISSING') missingUnmarked++;
  console.log(verdict + ' ' + p + ' (first named on form line ' + v.line + ')');
}
console.log('paths=' + seen.size + ' missing_unmarked=' + missingUnmarked);
process.exit(missingUnmarked ? 1 : 0);
```

**Step 11. Posture.**
- (a) docs/09's section "Predicate admission (control-plane filter parsing)", apart from the check's statement: changes nothing. The SET and RESET are constant engine texts, and `CONFIGURE_SQL` and the three admission stages are untouched (§8 item 2 blocks pool.rs and predicate.rs).
- (b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing. There is no protocol/ or ticket change, and §8 items 2 and 7 block one. I did not open ADR-019 or ADR-020.
- (c) What the page may call (the app's commands and `capabilities/`): changes nothing. No shell file is in §7, and `viewport_query`'s request shape is unchanged.
- (d) The list is not complete.
  - The engine's dependents by Grep (`r-17`, `r-18`) are engine, kernel and frontends/shell/src-tauri.
  - The list omits engine/examples/make-fixture.rs, which links the engine without taking the path.
  - `slice-host` runs `produce` only through `StreamParams`, which builds its query from box and limit with no filter (`r-20`, `r-49`, `r-50`; its factory is `with_connection_reports`, so it uses the raw path). It therefore never makes the setting or the check.
- **The check's statement: changes nothing.** The section bounds two things: caller-authored predicate text reaching a statically linked parser, and runtime extension fetch.
  - The check is engine-written.
  - Its only caller-derived part is a column name that `namespace_admit` matched exactly to a file-schema field that passed `filter_surrogate`, which includes the addressability exclusion. `quote_ident` quotes it.
  - `isnan` is a function in the engine's own statement, not in the caller's predicate, so the allowlist's no-function rule is not touched.
  - Autoload and autoinstall stay off (`CONFIGURE_SQL`), so a missing `isnan` fails at bind and fetches nothing.
  - The statement reads only the dataset's own file.
- **ADR-021 decision 3: yes.** Decision 3 guards the dialect identifier against a silent change of what `duckdb-expr/0` means. The piece changes no text, no parse, no admission and no WHERE string (decision 4). It makes DuckDB's own ordering hold, which the probe shows 57/57 under both names. The rows before the piece were not a meaning of the expression: within one file, one group's NaN was dropped and another's kept (the statistics probe's one-line answer).

## Findings

**Correctness:** none. No code exists.

**Evidence (blocking):**
- **E1.** T12 cannot fail under the defect it guards. Its file holds no NaN and its assertion accepts "false". A check ended by a cancel that stores false — which would silently drop NaN rows for the rest of the open — passes T12, and no mutation targets it. Without a fix, §2.3's "nothing is stored" and §5's fourth falsification are unpinned. It rests on the form's §4 T12 and §5; there is no script line. Fix: proposed item 1.
- **E2.** §3's second cost bullet ("no later") holds at the p50 only. It rests on the `r-23` lines "EQUAL D-17 B p95 :: form=157358" and "EQUAL D-17 C p95 :: form=162596". Wording only: proposed item 4.
- **E3.** D-17's "Rows the scan read" and §3's "read only the area's rows" are not what the plans show. It rests on the `r-23` line "EQUAL D-17 A scan rows :: form=12,494", the report's "Row groups read: **not shown**", and its engine check "S′, area + filter | 12494". Wording only: proposed item 5. ADV-2026-12-19-16 item 2 carries the same reading ("read the rows of the area"). That is the advisor's sentence: I name it to the advisor and propose nothing for it.
- **E4.** The reuse of a stored fact, and the RESET of step 4, are reached by no row and no mutation, and are not declared (step 4 (i) and (ii)). Fix: proposed items 2 and 3.

**Architecture (non-blocking):** three ceilings are at risk against their rows (step 7). M5's catch rests on `verify` succeeding after an interrupt; R4 decides it.

**Documentation (must-fix before merge, not blocking):**
- D1: Amendment 1 item 1 against §1, §2.3 and §5 (item 6).
- D2: §9 (d) (item 7).
- D3: §2.10 Out's header says "in engine/src/dataset.rs unless named otherwise", but `Dataset::stream_for_publish` and `ViewportQuery` are in engine/src/stream.rs (`r-16`, `r-10`) (item 8).
- D4: the gap "the app is not run" has no reason (item 9).
- D5: invalidator 3 has no baseline (item 10).
- D6: T2's limit comparison and T9's file size (item 11).

**Wording blocks.** E2 and E3 are wording only; E1 and E4 change test rows, so this gate fails regardless. All sentences in question are the architect's form text, not the human's. Clause checks:
- Item 4:
  - "median no later": C p50 128841 ≤ B p50 130342 (`r-23`).
  - "95th percentile later": 162596 > 157358.
  - "no cost beyond the spread of its trials": B min–max is 111954–163749 and C's is 113694–168488 (the report's TABLE). This matches ADV-2026-12-19-16 item 1's reading.
  - No figure enters §3 (ADV-2026-12-19-19 item 4).
- Item 5:
  - "scan carried no filter, area comparisons included": B's scan line has no `Filters:` block.
  - "every row came out": 100,000 rows, and S′ totals 100000.
  - "only the rows that passed the filter and the area": A 12,494 equals the engine check's 12494.
  - "row groups not shown": MEASUREMENT 3.
  - "cost grows with the file": ADV-2026-12-19-16 item 2.
- Items 6 to 11: each clause is checked against the lines cited with it in the findings above.

## Amendment proposed (exact text, to append after Amendment 1)

```

### Amendment 2

Made after the reviewer's form gate, attempt 1, and before any code; no build, run or mutation outcome has been seen. The findings are the reviewer's; none of the words is the human's or the advisor's.

1. §4, T12, reads: `a_cancel_before_the_nan_check_completes_stores_nothing`: on a file of several row groups whose float column holds NaN only in its last row group, a cancel before the first batch; the terminal is `Cancelled`; the fact is absent or true, never false; the connection is discarded. Main: does not compile. §4's mutations gain M10: a check ended by a cancel or an error stores false; it turns T12 red.

2. §4, T10, gains: after the stream, the dataset's fact for `f` reads true. §4's mutations gain M11: a completed check's fact is never stored; it turns T10 red.

3. §4's list "Declared without a mutation or a test" gains: the RESET of §2.4 step 4 removed, because no row differs and nothing outside the producer reads the setting between step 4 and the statement.

4. §3, the cost in words, second bullet, reads: with the SET and the RESET inside the clock, the median first batch was no later than with them outside and the 95th percentile was later; the run shows no cost of the two statements beyond the spread of its trials.

5. §3, the cost in words, third bullet, reads: with both names, the scan carried no filter, the area comparisons included, and every row of the file came out of it, where without the setting only the rows that passed the filter and the area came out of the scan; the plans do not show which row groups were read; so under the setting a statement's cost grows with the file, not with the view (ADV-2026-12-19-16 item 2). §0, D-17's last column is the rows out of the scan, the plan's count for its scan operator after any filter pushed into it, not the rows read.

6. Read with Amendment 1 item 1: a stream whose step-4 RESET fails runs its statement under the setting although its named float columns are known to hold no NaN; §1's "keeps today's plan", §2.3's last bullet and §5's second falsification hold except in that case, which no test reaches.

7. §9 (d) reads: the shell app (frontends/shell/src-tauri) takes the path; `slice-host` (kernel/src/main.rs) runs `produce` only through `StreamParams`, which carries no filter, so it never makes the setting or the check; `publish-bundle` (kernel/src/bin/publish-bundle.rs), the kernel examples and the engine's example engine/examples/make-fixture.rs link it without taking it; every cargo integration-test binary.

8. §2.10's Out list: `ViewportQuery::all` (item 1) and `Dataset::stream_for_publish` (item 4) are in engine/src/stream.rs.

9. §5's gap "the app is not run" has its reason: the piece changes no shell code (§10), and K1 crosses the kernel seam from `SkpHost`'s `viewport_query`.

10. §5's invalidator 3 is read against main's CI run at the build branch's merge base: every existing test that passes there passes in R3 and R5.

11. T2's row-limit case asserts that the delivered ids are a subset of DuckDB's ordering's ids and number the lesser of the limit and that set's size; T9's file gives more batches than `MAX_QUEUED_BATCHES` plus one, so the cancel lands before the producer ends.
```
These words go to the advisor before any commit (ADV-2026-11-27-10 item 2).

## Files read
- In the checkout:
  - the form, whole;
  - ADV-2026-12-19-22 and ADV-2026-12-19-19, whole;
  - ADV-2026-12-19-16 and ADV-2026-12-19-14, whole (`r-46`);
  - both span-check consults, whole;
  - the cost run's report: the S AND S′ section through MY READING OF THE TABLE, and its test-file fence by line count;
  - the deciding probe's report: sections 3, 4, 5 and 7, and parts of section 2;
  - the statistics probe's report: by grep (`r-25`);
  - the wide decimal form's §8.
- Code:
  - engine/src/stream.rs: `ConnectionFacts`, `stream_inner`, `quote_ident`, `produce`, `classify`, limit lines;
  - engine/src/pool.rs: `CONFIGURE_SQL`, `acquire`, `Lease`, `release_healthy`, `Drop`, `verify`;
  - engine/src/predicate.rs: module doc, `admit`, `walk_expr`, `namespace_admit`, `filterable_column_type`, `filter_surrogate`, `duckdb_type_name`;
  - engine/src/fixture.rs: FilterWitness lists, `area_for`, writer slices;
  - engine/src/trace.rs: the three constants and `mark`;
  - engine/src/cancel.rs: `execute_guarded`;
  - engine/src/dataset.rs: `pin`, `lease_for_stream`, symbols by grep;
  - kernel/src/lib.rs: `AdmissionMode` and the raw path;
  - kernel/src/main.rs: by grep;
  - kernel/tests/skp_filter_cancellation.rs, engine/tests/filter_type_admission.rs and engine/tests/admission_property_campaign.rs: by grep and slices.
- docs/09's predicate-admission section; ADR-021's Decision, Consequences and "What this ADR does not decide"; governance/AUTONOMY.md §21 headings.
- Not read: the architect's writing notes; ADR-019 and ADR-020; the template's full-form section.

## Departures
1. To resolve step 9's one disagreement, I read origin/main past the checkout, read only (git log, diff and show into `r-34` and `r-36`).
2. `r-34` holds the merge commit's subject as git printed it, including the repository owner's name. This report writes it as <owner>.
3. Step 10's path script counted four docs-by-number cites as missing. Reported as it ran, not edited.
4. In this report I shortened the step-9 script's LIST here-document to one line; the file in my folder is whole.
5. verify-quotes was moved to the background by the tool. I read its log only after its completion notice.

REPORT PATH: state/consults/gates/2026-12-19-nan-rows-returned-by-a-greater-than-filter-on-a-float-column-form-gate-reviewer.md

No call was refused.
