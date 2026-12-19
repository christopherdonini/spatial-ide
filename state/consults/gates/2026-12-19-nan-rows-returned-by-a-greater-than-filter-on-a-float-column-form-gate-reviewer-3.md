VERDICT: PASS WITH NOTES — the NaN containment form at 6b1e309c with Amendments 1 to 3, attempt 3: amendment bytes equal; own findings closed 7 of 8 (the Architecture note in part); other gate's items true and buildable 4 of 4; own items differ 2 (neither changes what the item says); ceilings 2,322 adds up; R2 runs as written; form consistent; cites clean; amendments proposed 1; words-only findings 1; posture (a) changes nothing (b) changes nothing (c) changes nothing (d) list complete; check's statement changes nothing; decision 3 yes — reviewed (detached checkout) @ 6b1e309ccbc23ddcc6b0691da0a276c07fde6490

**Summary:** nothing blocks. Amendment 3 closes E5 and D7 to D12. The architect's items 1 to 3 and the advisor's item 8 are true of the code and can be built. That includes item 2's reason and both batch bounds, checked against `flush`, `produce`, `stream_inner` and `BatchStream`.

Two notes stay open, and neither blocks:
- **D13 (Documentation, words only, must be fixed before the merge).** T9's bound does not say it must also hold for the rows T9's filter returns on main, and R2 runs T9 there.
- **Architecture note.** By reading, 480 for `engine/src/stream.rs` is still at risk.

All my files are in D:/wt-data/nanform-gate3-1219/r (r-01 to r-28). I changed no file in the checkout and made no commit.

## Step 1. The bytes
Script `r-01-step1-bytes.mjs`, output `r-02-step1-out.txt`, exit 0, FAILS=0.

| Check | Result |
|---|---|
| Lines 1–446 against the ruling's figures (446 lines, 48574 bytes) | equal: 446 lines, 48574 bytes |
| Lines 1–446 against the form at HEAD~1 (git show) | equal: 48574 bytes, sha256 7e0b1b20ec9627596760631316e29aec10276b748ca5f43b633a308f58539e2d |
| The fence against the ruling's own figures (20 lines, 3374 bytes) | equal: 20 lines, 3374 bytes |
| The form's tail against the fence | equal |
| The form after, whole, as 466 lines | equal |

- **The fence.** It is ruling lines 25–44, strictly between the two lines that are exactly four backticks (lines 24 and 45). Its sha256 is 98044f1229bb10558342a3b6272907551d304933b72c2e06e5fe9d627bf1ed8c.
- **The tail.** It runs from form line 447, the empty line before `### Amendment 3`, to the end: 3374 bytes, the same sha256 as the fence.
- **The form after.** 466 lines, 51948 bytes, LF only, no CR, ending in LF. It equals lines 1–446 followed by the fence. Its sha256 is 7d84cbed8a18804a3f47ffbd1a904d5753956fa68bb8e8c10b04843c3e61ce52.

```
// Step 1: form lines 1-446 vs the ruling's figures and vs the form at the parent commit; the form's tail from the empty line before "### Amendment 3" vs the ruling's fence; the form after, whole, as 466 lines.
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
const R = 'D:/wt/read-main-6b1e309c/';
const F = 'governance/forms/engine/NAN-ROWS-UNDER-A-FLOAT-FILTER-DECIDED-ROW-BY-ROW-FULL-PREREGISTRATION.md';
const RUL = 'state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-26-the-nan-containments-form-gates-attempt-2-both-fail-one-amendment-3-the-stream-sources-ceiling-raised.md';
const form = readFileSync(R + F);
const rul = readFileSync(R + RUL);
const sha = b => createHash('sha256').update(b).digest('hex');
let fails = 0;
function rep(name, ok, detail) { console.log((ok ? 'EQUAL   ' : 'DIFFERS ') + name + ' :: ' + detail); if (!ok) fails++; }
const nl = []; for (let i = 0; i < form.length; i++) if (form[i] === 0x0a) nl.push(i);
console.log('form: bytes=' + form.length + ' newlines=' + nl.length + ' last byte LF=' + (form[form.length - 1] === 0x0a) + ' CR=' + form.filter(b => b === 0x0d).length);
const first446 = form.subarray(0, nl[445] + 1);
console.log('form lines 1-446: bytes=' + first446.length + ' sha256=' + sha(first446));
const rs = rul.toString('utf8');
const m = rs.match(/(\d+) lines, (\d+) bytes/g);
console.log('ruling "N lines, M bytes" figures: ' + JSON.stringify(m));
const before = rs.match(/byte for byte: (\d+) lines, (\d+) bytes/);
rep('form lines 1-446 line count vs ruling (form before)', Number(before[1]) === 446, 'ruling=' + before[1] + ' taken=446');
rep('form lines 1-446 bytes vs ruling (form before)', Number(before[2]) === first446.length, 'ruling=' + before[2] + ' computed=' + first446.length);
const parent = execFileSync('git', ['-C', R, 'show', 'HEAD~1:' + F], { timeout: 60000 });
console.log('parent form: bytes=' + parent.length + ' sha256=' + sha(parent));
rep('form lines 1-446 vs form at HEAD~1', Buffer.compare(parent, first446) === 0, 'parent bytes=' + parent.length + ' first446 bytes=' + first446.length);
const rl = rs.split('\n');
const fi = rl.map((l, i) => l === '````' ? i : -1).filter(i => i >= 0);
console.log('ruling lines exactly four backticks: ' + JSON.stringify(fi.map(i => i + 1)));
const fenceText = rl.slice(fi[0] + 1, fi[1]).join('\n') + '\n';
const fence = Buffer.from(fenceText, 'utf8');
const fenceLines = fi[1] - fi[0] - 1;
console.log('fence: lines=' + fenceLines + ' bytes=' + fence.length + ' sha256=' + sha(fence));
const ff = rs.match(/beginning with its empty line: (\d+) lines, (\d+) bytes/);
rep('fence lines vs ruling item 4', Number(ff[1]) === fenceLines, 'ruling=' + ff[1] + ' computed=' + fenceLines);
rep('fence bytes vs ruling item 4', Number(ff[2]) === fence.length, 'ruling=' + ff[2] + ' computed=' + fence.length);
const idx = form.indexOf(Buffer.from('\n\n### Amendment 3\n'));
const tail = form.subarray(idx + 1);
const startLine = form.subarray(0, idx + 1).filter(b => b === 0x0a).length + 1;
console.log('form tail from the empty line before ### Amendment 3: starts at line ' + startLine + ' bytes=' + tail.length + ' sha256=' + sha(tail));
rep('form tail == fence', Buffer.compare(tail, fence) === 0, 'tail bytes=' + tail.length + ' fence bytes=' + fence.length);
rep('form lines 1-446 + fence == form', Buffer.compare(Buffer.concat([first446, fence]), form) === 0, 'concat=' + (first446.length + fence.length) + ' form=' + form.length);
rep('form after has 466 lines, ends LF', nl.length === 466 && form[form.length - 1] === 0x0a, 'newlines=' + nl.length);
console.log('form after whole: sha256=' + sha(form));
console.log('FAILS=' + fails);
process.exit(fails ? 1 : 0);
```

## Step 2. My attempt-2 findings
| Id | State | What closes it |
|---|---|---|
| E5 | closed | Item 1. On main, T10's assertion on the fact is left out with T1, T6, T11 and T12, and is recorded as not compiling. §4, §5 and Amendment 2 item 6 are read of T10 without that assertion, and M11 catches it in R4. On main, `Dataset` has no such field and engine/src has no `isnan`, `disabled_optimizers` or NaN fact (`r-26`: matches=0). |
| D7 | closed | Item 4. At 6b1e309c the comment that names the span sits between `.prepare(sql)` and the `SQL_PREPARED` mark in `produce` (`r-26`). |
| D8 | closed | Item 5. |
| D9 | closed | Item 6. |
| D10 | closed | Item 7. |
| D11 | closed | Item 3. |
| D12 | closed | Item 2's last sentence. It is stronger than my words: it counts batches "under its filter" and gives the plus-one bound, which is right for a consumer that takes no batch (step 3). |
| Architecture note (stream.rs ceiling) | closed in part | Item 8 raises the ceiling from 360 to 480. By reading it is still at risk (step 5). |

None of these still blocks.

## Step 3. The architect's items and item 8
Symbol reads, all exit 0:
- `r-03-symbols.sh` → `r-04`
- `r-05-pool-symbols.sh` → `r-06`
- `r-25-main-absence.sh` → `r-26`
- direct reads of `stream_inner`, `produce` (whole), `flush` (whole), `BatchStream` with `next_into`, `next_into_timeout` and `Drop`, and the producer closure's terminal block, in engine/src/stream.rs.

**Item 1 (all but "recorded as not compiling"): true, and can be built.**
- The accessor of §2.3 is new, and main has none (`r-26`). So T10 with the fact assertion does not compile on main.
- Without that assertion T10 needs only what main already has:
  - a stream through `stream_with_cancel`;
  - `Dataset::connections` (dataset.rs) and an `Admission` lease;
  - `physical_id`;
  - a `current_setting` query.
- Same physical id on main: `ConnectionPool::acquire` takes from the idle list by `idle.pop()`, and `release_healthy` pushes back (`r-06`). The Admission lease therefore gets the connection the finished stream returned.
- M11 (a completed check's fact is never stored): T10 still finishes, and the undo runs. Only the read of the fact (absent, not true) fails. So M11 turns T10 red by that assertion, in R4, where the accessor exists.

**Item 2: true of the code; both bounds make the terminal the same in every order.**
- *"`flush` checks the token before its send and not after":* true. `flush` reads `cancel.is_cancelled()` before `tx.send`. The send's only error path is `.map_err(|_| EngineError::Cancelled)`, which covers a receiver that is gone, not a cancel.
- *"`produce` returns `Ok` after its last flush":* true. After `Ok(None) => break`, the `StreamEnd` flush is followed by `Ok(())` with no further check.
- *Every other flush is followed by a check before any further send:* the per-row check, the loop-top check, or the next flush's own check. So only a producer blocked in the final send can escape a cancel.
- *What `Ok` means after that:* `stream_inner`'s closure decides `Ok(()) => lease.release_healthy()`, and the terminal is the drop of `tx`. `next_into` never reads the token.
- *A precision, not a finding:* the sentence's "ends its stream `Ok`" holds for a consumer that keeps receiving after its cancel, as T9 and T12 do. A consumer that drops the stream instead ends it `Cancelled` through the failed send. The bounds cover both cases.
- *T9, "plus two":* `sync_channel(MAX_QUEUED_BATCHES)` holds 2 batches. Once the consumer has taken one batch, the producer can have queued 2 more and be blocked holding a fourth: 4 = MAX+2. With at least 5 batches, the held batch is not the last, so the terminal is `Cancelled` and the lease is dropped in every order.
- *Time-budget cuts:* an early cut of batch 0 can only add batches, never remove them. Each later batch starts no later and has the same target, so the count cannot drop below the bound.
- *T12 part (i), "plus one":* the consumer takes no batch, so the producer can have at most 2 queued and 1 held: 3 = MAX+1. With at least 4 batches the stream ends `Cancelled`.
  - A cancel before or inside the SET, the check, or the execute ends `Cancelled` through the pre-prepare check, `classify`, or `execute_guarded`'s step 2.
  - So "in every order" holds, the connection is discarded on the `Err` arm, and the fact is absent or true.
- *Gap (D13, words only):* T9 is also run green on main in R2. On main, without the setting, the file's statistics can drop rows that hold NaN from what its filter returns (§3 change 1). So T9's batch count on main can be lower than after the change, and the bound must hold there too.

**Item 3 (all but its last words): true, and can be built.**
- Only engine, kernel and frontends/shell/src-tauri depend on `spatial-engine` (`r-08`). renderer/Cargo.toml names it only in a comment that says "Never `spatial-engine`" (`r-10`).
- The kernel's lib and its `slice-host` bin, and the shell's lib and its main, each have a unit-test harness that links the engine.

**Item 8: true; whether it fits is at risk (Architecture, step 5).**
- The sum is right.
- Its reason (the unit tests need a GeoParquet writer of their own) still holds. No fixture function takes float values per row group.

## Step 4. My own items as taken
Script `r-20-step4-own-items.mjs`, output `r-21-step4-out.txt`, exit 0.
- Equal byte for byte: item 4 (my 2), item 5 (my 3), item 6 (my 4), item 7 (my 5).
- Item 1, the words "recorded as not compiling on main": taken. Mine read "and recorded as not compiling on main"; the amendment reads "and is recorded as not compiling on main". This does not change what the item says.
- Item 3's last words: mine read "T1, T6, T9, T10, T11 and T12 and takes the path"; the amendment reads "T1, T6 and T9 to T12 and takes the path". It is the same set of tests and does not change what the item says.
- My item 7 (the T12 bound) was replaced by the architect's sentence in item 2. My "as T9's does" would now be wrong, since T9's bound is plus two, so the replacement is right.

```
// Step 4: my attempt-2 proposed items against the Amendment 3 items the ruling's item 2 gives to the reviewer, byte for byte, with the differing spans.
import { readFileSync } from 'node:fs';
const R = 'D:/wt/read-main-6b1e309c/';
const mine = readFileSync(R + 'state/consults/gates/2026-12-19-nan-rows-returned-by-a-greater-than-filter-on-a-float-column-form-gate-reviewer-2.md', 'utf8');
const form = readFileSync(R + 'governance/forms/engine/NAN-ROWS-UNDER-A-FLOAT-FILTER-DECIDED-ROW-BY-ROW-FULL-PREREGISTRATION.md', 'utf8');
const myFence = mine.split('## Amendment proposed (exact text, appended after Amendment 2')[1].split('```\n')[1];
const items = t => { const o = {}; for (const l of t.split('\n')) { const m = l.match(/^(\d+)\. (.*)$/); if (m) o[m[1]] = m[2]; } return o; };
const my = items(myFence);
const a3 = items(form.split('\n### Amendment 3\n')[1]);
console.log('my items found: ' + Object.keys(my).join(',') + '; A3 items found: ' + Object.keys(a3).join(','));
function diff(label, x, y) {
  if (x === y) { console.log('EQUAL   ' + label); return; }
  let i = 0; while (i < x.length && i < y.length && x[i] === y[i]) i++;
  const xm = x.slice(i), ym = y.slice(i);
  let j = 0; while (j < xm.length && j < ym.length && xm[xm.length - 1 - j] === ym[ym.length - 1 - j]) j++;
  console.log('DIFFERS ' + label + ' at offset ' + i);
  console.log('   mine only: [' + xm.slice(0, xm.length - j) + ']');
  console.log('   A3 only:   [' + ym.slice(0, ym.length - j) + ']');
}
for (const [m, a] of [['2', '4'], ['3', '5'], ['4', '6'], ['5', '7']]) diff('mine ' + m + ' vs A3 item ' + a, my[m], a3[a]);
const m6 = my['6'], a33 = a3['3'];
diff('mine 6 whole vs A3 item 3 whole', m6, a33);
diff('mine 6 last clause vs A3 item 3 last clause', m6.slice(m6.lastIndexOf(';') + 2), a33.slice(a33.lastIndexOf(';') + 2));
const phrase = 'recorded as not compiling on main';
console.log('phrase in mine 1: ' + my['1'].includes(phrase) + '; in A3 item 1: ' + a3['1'].includes(phrase));
const ctx = (s) => { const k = s.indexOf(phrase); return s.slice(Math.max(0, k - 60), k + phrase.length + 1); };
console.log('   mine 1 context: [' + ctx(my['1']) + ']');
console.log('   A3 1 context:   [' + ctx(a3['1']) + ']');
const a32 = a3['2']; const lastSent = a32.slice(a32.indexOf('T12 part (i)'));
diff('mine 7 vs A3 item 2 T12 sentence', my['7'], lastSent);
```

## Step 5. The ceilings
Script `r-18-step5-ceilings.mjs`, output `r-19-step5-out.txt`, exit 0. Three PASS lines:
- computed 2322 over 9 files against the stated 2322 over 9;
- the ruling's item 3, 2,322 over 9;
- Amendment 2's 2,202 plus (480 − 360) = 2322.

The final ceilings:

| File | Ceiling |
|---|---|
| `engine/src/stream.rs` | 480 |
| `engine/src/dataset.rs` | 40 |
| `engine/tests/nan_filter_rows.rs` | 1000 |
| `engine/tests/nan_filter_cost.rs` | 450 |
| `kernel/tests/nan_filter_rows_skp.rs` | 260 |
| `kernel/RESULTS.md` | 60 |
| `KNOWN-LIMITATIONS.md` | 12 |
| ADR-021 | 8 |
| `engine/src/trace.rs` | 12 |

**Does 480 fit?** At risk, by reading. This is an estimate, not a measurement.
- The tests in stream.rs's test module run 13 to 136 lines each, about 56 lines typical (`r-17`).
- The arrow-rs GeoParquet writers in two engine tests take about 58 and 130 lines (`r-15`).
- T1, T6, T9, T10, T11 and T12 (in two parts), with a writer and helpers, come to about 450–500 lines.
- The production change (two constants, the float-column function, three steps and the check in `produce`, the undo in `stream_inner`, the comment edits) comes to about 150–200 lines in this file's comment style.
- My estimate is about 600–700 against 480. An overrun is class 8 under §7, so I propose no figure; it is the advisor's to raise or leave.

```
// Step 5: the nine files' ceilings read from section 7, Amendment 1 item 2, Amendment 2 item 15 and Amendment 3 item 8; their sum against the stated 2,322 over 9, and against the ruling's item 3.
import { readFileSync } from 'node:fs';
const R = 'D:/wt/read-main-6b1e309c/';
const form = readFileSync(R + 'governance/forms/engine/NAN-ROWS-UNDER-A-FLOAT-FILTER-DECIDED-ROW-BY-ROW-FULL-PREREGISTRATION.md', 'utf8');
const rul = readFileSync(R + 'state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-26-the-nan-containments-form-gates-attempt-2-both-fail-one-amendment-3-the-stream-sources-ceiling-raised.md', 'utf8');
const s7 = form.split('\n## §7. Ceilings\n')[1].split('\n## §8.')[0];
const ceil = new Map();
for (const l of s7.split('\n')) { const m = l.match(/^\| `([^`]+)`[^|]*\| (\d[\d,]*) \|$/); if (m) ceil.set(m[1], Number(m[2].replace(/,/g, ''))); }
console.log('section 7 rows: ' + JSON.stringify([...ceil]));
const a1 = form.split('\n### Amendment 1\n')[1].split('\n### Amendment 2\n')[0];
const a1m = a1.match(/`(engine\/src\/trace\.rs)` joins §7 with a ceiling of (\d+)/);
ceil.set(a1m[1], Number(a1m[2]));
console.log('Amendment 1 item 2 adds: ' + a1m[1] + ' ' + a1m[2]);
const a2 = form.split('\n### Amendment 2\n')[1].split('\n### Amendment 3\n')[0];
const i15 = a2.split('\n15. ')[1];
const sets = [...i15.matchAll(/`([^`]+)` (\d[\d,]*)[;.]/g)].map(m => [m[1], Number(m[2].replace(/,/g, ''))]);
console.log('Amendment 2 item 15 sets: ' + JSON.stringify(sets));
for (const [f, v] of sets) { if (!ceil.has(f)) console.log('NOT IN TABLE: ' + f); ceil.set(f, v); }
const a3 = form.split('\n### Amendment 3\n')[1];
const i8 = a3.split('\n8. ')[1];
const s8 = [...i8.matchAll(/`([^`]+)` reads (\d[\d,]*)[;.]/g)].map(m => [m[1], Number(m[2].replace(/,/g, ''))]);
console.log('Amendment 3 item 8 sets: ' + JSON.stringify(s8));
for (const [f, v] of s8) { if (!ceil.has(f)) console.log('NOT IN TABLE: ' + f); ceil.set(f, v); }
const st = i8.match(/Total ([\d,]+) over (\d+) files/);
const stated = Number(st[1].replace(/,/g, '')), statedF = Number(st[2]);
let sum = 0; for (const [f, v] of ceil) { console.log('final ' + f + ' ' + v); sum += v; }
const ok = sum === stated && ceil.size === statedF;
console.log((ok ? 'PASS' : 'FAIL') + ' Amendment 3 item 8 total: computed ' + sum + ' over ' + ceil.size + ' files vs stated ' + stated + ' over ' + statedF);
const rt = rul.match(/total ([\d,]+) over (\d+) files/);
const ok2 = Number(rt[1].replace(/,/g, '')) === sum && Number(rt[2]) === ceil.size;
console.log((ok2 ? 'PASS' : 'FAIL') + ' ruling item 3 total: stated ' + rt[1] + ' over ' + rt[2] + ' vs computed ' + sum + ' over ' + ceil.size);
const a2tot = i15.match(/Total ([\d,]+) over (\d+) files/);
const delta = 480 - 360;
const ok3 = Number(a2tot[1].replace(/,/g, '')) + delta === sum;
console.log((ok3 ? 'PASS' : 'FAIL') + ' Amendment 2 total ' + a2tot[1] + ' plus (480 - 360) = ' + (Number(a2tot[1].replace(/,/g, '')) + delta) + ' vs computed ' + sum);
process.exit(ok && ok2 && ok3 ? 0 : 1);
```

## Step 6. The form read whole with Amendment 3
**Consistent.** No sentence of the form, or of Amendments 1 and 2, is left untrue or in conflict:
- Item 1 squares §4's T10 row, §5's predictions and Amendment 2 item 6 with Amendment 2 item 2.
- Item 2 replaces Amendment 2 item 14's "plus one" for T9; that item's "so the cancel lands before the producer ends" now holds.
- Items 4 to 7 correct Amendment 2's items 10, 4 and 5 and §6's R4 row. Their quoted spans are the ones I byte-checked in attempt 2, and the place item 4 names holds at 6b1e309c (`r-26`).
- Item 8 changes one ceiling, with no conflict.

**R2 runs as written on main.**
- engine/tests/nan_filter_rows.rs and kernel/tests/nan_filter_rows_skp.rs use only public API that main has.
- The test module, with T1, T6, T11, T12 and T10's fact assertion left out, needs only items main has: its own writer, `stream_with_cancel`, `connections()`, `physical_id`, `ConnectionFacts`, and a `current_setting` query.

The one gap is D13 (T9's bound on main's rows). It is words only and does not stop R2 from being run.

**The order is unchanged.** Amendment 3 adds no step, and the ruling's item 5 says nothing is built before both gates pass.

## Step 7. The cites
- **Paths.** Script `r-23-step7-paths.mjs`, output `r-24-step7-paths-out.txt`, exit 0. Amendment 3 names 4 paths, all present: the two gate reports of attempt 2, `frontends/shell/src-tauri` and `engine/src/stream.rs`. missing_unmarked=0.
- **verify-cites.** `timeout 600 node scripts/plan/verify-cites.mjs` in the checkout, tool timeout 600000, output `r-22-verify-cites.txt`.
  - The tool moved it to the background; I read only my log, after the completion notice.
  - It printed: "verify:cites PASS — every rooted (in-tree) path:line reference across 6020 file(s) resolves. (310 loose reference(s) advised above.)"
  - No line names the form, the ruling or the gate reports (count 0).
  - The notice gave exit code 0 for the whole command. The tool's own exit code went to the tool's saved output, which I did not open (departure 1).
- **verify-quotes.** `timeout 600 node scripts/plan/verify-quotes.mjs`, tool timeout 600000, output `r-27-verify-quotes.txt`, exit code in `r-28-verify-quotes-exit.txt`: exit=0.
  - It was moved to the background, and I read the log after the notice.
  - It printed: "verify:quotes PASS — 459 checked, 427 verified, 30 baselined, 2 advisory, 0 baseline entry errors, 0 hash-reference errors (2 hash-baselined), 0 hash-baseline entry errors, 988 ruling cites resolved, 0 ruling-cite errors."
  - No line names the form (count 0).

```
// Step 7: every path-like token Amendment 3 names exists in the checkout, or is marked new in the form.
import { readFileSync, existsSync } from 'node:fs';
const R = 'D:/wt/read-main-6b1e309c/';
const form = readFileSync(R + 'governance/forms/engine/NAN-ROWS-UNDER-A-FLOAT-FILTER-DECIDED-ROW-BY-ROW-FULL-PREREGISTRATION.md', 'utf8');
const a3 = form.split('\n### Amendment 3\n')[1];
const re = /(?:^|[\s`(])((?:governance|state|engine|kernel|frontends|protocol|renderer|capabilities|docs)\/[A-Za-z0-9_.\/-]*[A-Za-z0-9_]|KNOWN-LIMITATIONS\.md)/g;
const seen = new Set();
for (const m of a3.matchAll(re)) seen.add(m[1]);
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

## Step 8. Posture and the two readings
- (a) docs/09, apart from the check's statement: changes nothing. The SET and the RESET are engine-written constants, and `CONFIGURE_SQL`, the admission parser and the three admission stages are untouched (§8 item 2). Amendment 3 changes only tests, words and one ceiling.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing. No file under protocol/ or kernel/src changes, and there is no new ticket, frame or field. I did not open ADR-019 or ADR-020.
- (c) What the page may call (the app's commands, the files under `capabilities/`): changes nothing. No shell file is in §7, and `viewport_query`'s shape is unchanged.
- (d) §9's list, as Amendments 2 and 3 read it: list complete. It now names every executable and test binary that links the engine (`r-08`, `r-10`):
  - the product and integration binaries Amendment 2 item 9 names;
  - every integration-test binary of the three crates;
  - the unit-test binaries of the engine, the kernel and the shell.

  There are no benches. The doc comments hold only `text` blocks, so no doc test is compiled. The renderer and the protocol crates do not depend on the engine. The shell's lib is also built as a `staticlib` and a `cdylib` (`r-11`); these are library artifacts, not binary targets in cargo's sense, so I count the list complete as a list of binaries.
- **The check's statement: changes nothing.** docs/09's section "Predicate admission (control-plane filter parsing)" bounds caller-authored predicate text reaching a statically linked parser that fetches no extension at run time.
  - The NaN check is engine-written. Its only part taken from the caller is a column name that admission matched exactly to a file-schema field, and `quote_ident` quotes it.
  - `isnan` sits in the engine's own statement, not in the caller's predicate.
  - With autoload and autoinstall off (`CONFIGURE_SQL`), a missing function fails at bind and fetches nothing.
- **ADR-021 decision 3: yes.** Decision 3 makes a future second dialect take its own version string rather than silently change what `duckdb-expr/0` means. The piece changes no text, no parse, no admission and no WHERE string. It makes DuckDB's own ordering hold where statistics shortcuts contradicted it (57/57 under both names in the deciding probe), so it is not a second dialect.

## Findings
**Correctness:** none (no code exists yet).

**Evidence:** none.

**Architecture (does not block):** 480 for `engine/src/stream.rs` is still at risk, by a reading estimate of about 600–700 lines (step 5, `r-15`, `r-17`). An overrun is class 8, and nothing is proposed.

**Documentation (must be fixed before the merge; does not block):**
- **D13, words only.** Amendment 3 item 2 bounds T9's batches "under its filter", but R2 also runs T9 on main and expects it green (§4, Amendment 2 item 6).
  - On main, without the setting, the file's statistics can drop rows that hold NaN from what the filter returns (§3 change 1: on S2, `f > 0` gave [3,4,5] where DuckDB's ordering gives [2,3,4,5]).
  - So main's batch count can be lower than the change's. At 4 batches or fewer, T9 on main can end `Ok` by the race item 2 names; its connection is then returned, and T9 turns red on main by timing alone.
  - It rests on step 3 (item 2, T9) and `flush`, `produce` and `stream_inner` as read.
  - This is not the human's wording; it is the gates' words as the advisor chose them. Proposed Amendment 4 item 1 below. It goes to the advisor as words and needs no fourth attempt.

**Clause checks for the proposed words:**
- "R2 observes T9 green on main": §4's T9 row ("Main: green") and Amendment 2 item 6.
- "main's statistics can leave rows that hold NaN out of what its filter returns": §0 D-15, and §3 change 1's S2 example.
- "holds for the rows its filter returns on main as well as after the change": item 2's bound counts batches, and the count depends on the rows returned, which differ between main and the change.

No byte of the human's or the advisor's was found different.

## Amendment proposed (exact text, to append after Amendment 3; it goes to the advisor before any commit)
```

### Amendment 4

Made after the reviewer's form gate, attempt 3, and before any code; no build, run or mutation outcome has been seen. A declaration before any code; no class of the template's list is claimed. The finding and the words are the reviewer's (state/consults/gates/2026-12-19-nan-rows-returned-by-a-greater-than-filter-on-a-float-column-form-gate-reviewer-3.md); none is the human's or the advisor's.

1. T9's bound (Amendment 3 item 2) holds for the rows its filter returns on main as well as after the change, since R2 observes T9 green on main and main's statistics can leave rows that hold NaN out of what its filter returns.
```

## Other scripts (all in my folder, read-only, each exit 0)
- `r-03-symbols.sh` → `r-04`: symbols in stream.rs, dataset.rs and trace.rs.
- `r-05-pool-symbols.sh` → `r-06`: pool `acquire` and `idle.pop`, `connections()`, the test-module functions.
- `r-07-targets.sh` → `r-08`: manifests, targets, test folders and doc fences.
- `r-09-renderer.sh` → `r-10`: the renderer manifest and the workspace members.
- `r-11-shell-lib.txt`: the shell's `[lib]` crate types.
- `r-12-writers.sh` → `r-13` and `r-14-writer-span.sh` → `r-15`: writer sizes.
- `r-16-sizes.sh` → `r-17`: test spans.
- `r-25-main-absence.sh` → `r-26`: no NaN fact on main; the comment's place in `produce`.

## Files read
- **In the checkout:**
  - the form, whole;
  - ADV-2026-12-19-26, whole;
  - my attempt-2 report, whole;
  - the architect's attempt-2 report, by grep, for item 2's reason, item 1 and item 3;
  - docs/09's section "Predicate admission (control-plane filter parsing)";
  - ADR-021 decision 3, by grep.
- **Code:**
  - engine/src/stream.rs: `stream_inner` (whole closure), `produce` (whole), `flush` (whole), `BatchStream` with `next_into`, `next_into_timeout` and `Drop`, `MAX_QUEUED_BATCHES`, and the test module by grep;
  - engine/src/dataset.rs: the `Dataset` struct's fields, and `connections` by grep;
  - engine/src/pool.rs: `acquire` and `release_healthy`, by grep;
  - engine/src/trace.rs: `PRODUCER_STARTED`, `SQL_PREPARED` and `SPAN_STATEMENT_PREPARE`, by grep;
  - the manifests of engine, kernel, frontends/shell/src-tauri, renderer and the root workspace;
  - engine/tests/stream_fetch_overflow.rs and engine/tests/admitted_integer_overflow.rs, by grep for writer spans.

## Departures
1. verify-cites: the tool moved my command to the background before the echo of its exit code reached my folder. That echo went to the tool's saved output, which I did not open. The completion notice gave exit 0 for the command, and my log ends in the PASS line.
2. To settle posture (d), T10's buildability on main and the 480 estimate, I read a few things beyond the symbols named: pool.rs `acquire`, the renderer and shell manifests, and two engine tests' writer spans. All reads were read-only.
3. Both checks were moved to the background by the tool after 180 s. I waited for each completion notice and read only my own logs.

REPORT PATH: state/consults/gates/2026-12-19-nan-rows-returned-by-a-greater-than-filter-on-a-float-column-form-gate-reviewer-3.md

No call was refused.
