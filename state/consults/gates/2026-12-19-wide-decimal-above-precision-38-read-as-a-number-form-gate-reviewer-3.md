VERDICT: PASS — the wide-decimal containment form at 4f0a6c61, attempt 3: Amendment 2 bytes equal; own attempt-2 finding closed; Doc1 closed; Doc2 closed; labels right; new untrue none; posture (a) changes nothing (b) changes nothing (c) changes nothing (d) list complete — reviewed: detached main @ 4f0a6c6160c778b67d2e421573ba9e46ab1401c6

I found no Correctness, Evidence or Documentation finding. Amendment 2 is the ruling's fence, byte for byte. Its three items close my C1, Doc1 and Doc2 against the code at the checkout. Every code site my attempt-2 report cited still says, at 4f0a6c61, what I cited it for, and at the same line numbers as at ee638476.

## 1. The byte check

Script `D:/wt-data/wd-att3-1219/a3-bytes.mjs`, written by a quoted here-document. The whole text as written:

````
// Attempt-3 byte check: ADV-2026-12-19-07's fence against the form's text from "### Amendment 2" to its end.
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const ROOT = 'D:/wt/read-main-4f0a6c61/';
const RULING = ROOT + 'state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-07-the-wide-decimals-containment-amendment-2-in-the-reviewers-words-a-narrow-third-attempt-of-both-form-gates.md';
const FORM = ROOT + 'governance/forms/engine/WIDE-DECIMAL-ABOVE-PRECISION-38-SET-ASIDE-BY-NAME-FULL-PREREGISTRATION.md';
const CLAIM_LINES = 9, CLAIM_BYTES = 1975;
const CLAIM_SHA = '3945dfded7875f9fef3a378f5c3ff9fbd915370c364b38f04ba831601a68a8f7';

const sha = (b) => createHash('sha256').update(b).digest('hex');
let fails = 0;
const check = (name, ok, detail) => { if (!ok) fails++; console.log(`${ok ? 'PASS' : 'FAIL'} ${name}: ${detail}`); };

const rBuf = readFileSync(RULING);
const fBuf = readFileSync(FORM);
check('ruling has no CR byte', !rBuf.includes(0x0d), `CR present = ${rBuf.includes(0x0d)}`);
check('form has no CR byte', !fBuf.includes(0x0d), `CR present = ${fBuf.includes(0x0d)}`);

// Byte offsets of each line start, from the raw buffer.
function lineStarts(buf) {
  const starts = [0];
  for (let i = 0; i < buf.length; i++) if (buf[i] === 0x0a && i + 1 < buf.length) starts.push(i + 1);
  return starts;
}
function lineAt(buf, starts, k) {
  const s = starts[k];
  let e = buf.indexOf(0x0a, s);
  if (e === -1) e = buf.length;
  return buf.subarray(s, e).toString('utf8');
}

// The ruling's fence: lines strictly between the first line that is exactly four backticks and the next.
const rs = lineStarts(rBuf);
const FENCE = '````';
let a = -1, b = -1;
for (let k = 0; k < rs.length; k++) {
  if (lineAt(rBuf, rs, k) === FENCE) { if (a === -1) a = k; else { b = k; break; } }
}
check('ruling fence found', a !== -1 && b !== -1, `opening line ${a + 1}, closing line ${b + 1}`);
const fence = rBuf.subarray(rs[a + 1], rs[b]);
const fenceLines = b - a - 1;

// The form from the line "### Amendment 2" to its end.
const fs_ = lineStarts(fBuf);
const hits = [];
for (let k = 0; k < fs_.length; k++) if (lineAt(fBuf, fs_, k) === '### Amendment 2') hits.push(k);
check('form has exactly one line "### Amendment 2"', hits.length === 1, `count ${hits.length}, at line ${hits.map((h) => h + 1).join(',')}`);
const i = hits[0];
const tail = fBuf.subarray(fs_[i]);
const tailLines = tail.toString('utf8').split('\n').length - (tail[tail.length - 1] === 0x0a ? 1 : 0);

console.log(`fence: ${fenceLines} lines, ${fence.length} bytes, sha256 ${sha(fence)}`);
console.log(`form tail: ${tailLines} lines, ${tail.length} bytes, sha256 ${sha(tail)}`);
check('fence lines equal the ruling\'s 9', fenceLines === CLAIM_LINES, `${fenceLines} vs ${CLAIM_LINES}`);
check('fence bytes equal the ruling\'s 1975', fence.length === CLAIM_BYTES, `${fence.length} vs ${CLAIM_BYTES}`);
check('fence sha256 equals the ruling\'s', sha(fence) === CLAIM_SHA, `${sha(fence)} vs ${CLAIM_SHA}`);
check('fence ends in one newline', fence[fence.length - 1] === 0x0a && fence[fence.length - 2] !== 0x0a, `last byte 0x${fence[fence.length - 1].toString(16)}, byte before 0x${fence[fence.length - 2].toString(16)}`);
check('form tail sizes equal the fence', tail.length === fence.length, `${tail.length} vs ${fence.length}`);
check('form tail sha256 equals the fence', sha(tail) === sha(fence), `${sha(tail)} vs ${sha(fence)}`);
check('form tail equals the fence byte for byte', Buffer.compare(tail, fence) === 0, `Buffer.compare = ${Buffer.compare(tail, fence)}`);

const prev1 = lineAt(fBuf, fs_, i - 1);
const prev2 = lineAt(fBuf, fs_, i - 2);
check('form line before "### Amendment 2" is empty', prev1 === '', `line ${i} length ${Buffer.byteLength(prev1)}`);
check('form line before that is not empty', prev2 !== '', `line ${i - 1} length ${Buffer.byteLength(prev2)}`);

console.log(fails === 0 ? 'ALL PASS' : `FAILS: ${fails}`);
process.exitCode = fails === 0 ? 0 : 1;
````

Log `D:/wt-data/wd-att3-1219/a3-bytes.log`, whole:

```
PASS ruling has no CR byte: CR present = false
PASS form has no CR byte: CR present = false
PASS ruling fence found: opening line 24, closing line 34
PASS form has exactly one line "### Amendment 2": count 1, at line 516
fence: 9 lines, 1975 bytes, sha256 3945dfded7875f9fef3a378f5c3ff9fbd915370c364b38f04ba831601a68a8f7
form tail: 9 lines, 1975 bytes, sha256 3945dfded7875f9fef3a378f5c3ff9fbd915370c364b38f04ba831601a68a8f7
PASS fence lines equal the ruling's 9: 9 vs 9
PASS fence bytes equal the ruling's 1975: 1975 vs 1975
PASS fence sha256 equals the ruling's: 3945dfded7875f9fef3a378f5c3ff9fbd915370c364b38f04ba831601a68a8f7 vs 3945dfded7875f9fef3a378f5c3ff9fbd915370c364b38f04ba831601a68a8f7
PASS fence ends in one newline: last byte 0xa, byte before 0x22
PASS form tail sizes equal the fence: 1975 vs 1975
PASS form tail sha256 equals the fence: 3945dfded7875f9fef3a378f5c3ff9fbd915370c364b38f04ba831601a68a8f7 vs 3945dfded7875f9fef3a378f5c3ff9fbd915370c364b38f04ba831601a68a8f7
PASS form tail equals the fence byte for byte: Buffer.compare = 0
PASS form line before "### Amendment 2" is empty: line 515 length 0
PASS form line before that is not empty: line 514 length 289
ALL PASS
exit=0
```

Amendment 2 equals the ruling's fence byte for byte. It follows one empty line, after a line that is not empty.

## 2. My attempt-2 finding C1: closed by Amendment 2 item 1

Each clause, checked against the code at 4f0a6c61:

- **"opened without a caller's assertion"**: holds.
  - With no assertion, `open_inner` refuses an absent-key file whose version is not pinned, as `CrsUndeclared`. This is the `assertion.is_none()` block over `semantics.undeclared_detail`.
  - So without an assertion, such a file opens only through `format_semantics`'s `CrsKeyState::Absent` pinned arm. That arm gives `CrsProvenance::FormatDefault` and `RULE_CRS_ABSENT_DEFAULT`.
  - `sanity_check` then gets a rule, and the new arm can be reached.
- **"is no longer judged from that covering's statistics or sample"**: holds as the form places §2.4's arm. That is the `covering_finding` match in `sanity_check`, which comes before `covering_statistics` and `covering_sample`. I re-checked the order of those three only; the arm itself is not code yet.
- **"no `bbox` member … NotChecked with the advisor's reason"**: holds.
  - The `if let Some(bbox) = geo.bbox` branch is not taken.
  - The `let Some(covering) = geo.covering` guard finds the covering.
  - The `covering_finding` match is reached.
- **"where it carries one, the level is read from that member, as today"**: holds. The `geo.bbox` branch returns through `convict_or_record` before the covering is read. Unchanged.
- **"Opened under a caller's assertion, its level is NotChecked with "no format rule was applied…", as today"**: holds.
  - `open_inner`'s R-C6 match admits an assertion over a `FormatDefault` file.
  - When the version is not pinned, `semantics.crs_provenance` is None and `crs::admit` takes the assertion.
  - Either way, the provenance match records `CrsSource::CallerAsserted` as `CrsProvenance::Asserted`. Nothing between that match and the `sanity_check(` call changes `crs_provenance`: the only re-stamp is the `FormatDefault` → `recorded_as_format_rule` one, and it touches `crs`, not the provenance.
  - In `sanity_check`, `CrsProvenance::Asserted => None` makes `rule` None, so it returns NotChecked with the "no format rule was applied…" text before the `geo.bbox` branch and the covering.
  - The piece does not touch those lines.
- **§5's fifth declared change**: holds. "holding such a covering," appears once in Amendment 1 item 2's §5 sentence. With the replacement, it reads that such a file "opened without a caller's assertion" gets the advisor's reason. That is the same condition as the §1 bullet.
- **The Proof sentence**: holds as written. `open_inner` (R-C6) and `sanity_check` (the `Asserted` early return) say what it states.

**The code my attempt-2 report cited, at 4f0a6c61:**
- **`open_inner`:** the `CrsUndeclared` return, the R-C6 admissibility match and the `CallerAsserted` → `Asserted` arm are unchanged, at the same lines as at ee638476.
- **`sanity_check`:** unchanged. These are the rule match and early return, the `geo.bbox` branch, the covering guard, the `covering_finding` match, `covering_statistics` and `covering_sample`, at the same lines.
- **`format_semantics`:** unchanged. These are the Absent arm, pinned (`FormatDefault`, `RULE_CRS_ABSENT_DEFAULT`) and not pinned (`undeclared_detail`), and the `RULE_COORDINATE_AXIS_ORDER` arm.
- **`PINNED_SPEC_VERSIONS`:** unchanged, still `["1.0.0", "1.1.0"]`.
- **`GeoMeta::parse`:** see item 3.
- **`check_geometry_column`:** see item 3.

**The architect's C-2, where it bears on mine.** The architect proposed "opened under the format's absent-key default and not under a caller's assertion". The words that landed say "opened without a caller's assertion". At this code the two mean the same, because of the first clause above. The architect's §5 text replaced the first sentence whole; Amendment 2 replaces one phrase and gives the same condition. I find nothing of C-2 that Amendment 2 leaves open. The architect's own attempt 3 judges it.

## 3. Doc1, fixture DG's `columns` entry: closed by Amendment 2 item 2

- `GeoMeta::parse` reads `root.columns[primary_column]`. Where that entry is missing, it refuses with `EngineError::GeoMetadata` and the text below (verbatim, byte-copied from the format string): "`geo.columns.{primary_column}` missing, but it is named as the primary column".
- `open_inner` calls `GeoMeta::parse` well before `check_geometry_column`. So without `columns.d`, DG would be refused at parse, on main and after the build, and WD-13 would stay red for the wrong reason.
- With `columns.d` copied from D39's `columns.geometry` entry, parse reads its encoding, `geometry_types`, CRS state, `bbox` member and covering from that copy, exactly as for D39. The open then goes on through the encoding, CRS-admission and axis checks as D39 does, to `check_names_align` and `check_geometry_column`.
- `check_geometry_column` gives `EngineError::Source` with the text "geometry column `{geometry_column}` is {}; WKB must be a binary column" (verbatim, the format string). On main that names `Float64`, which is WD-13's red. After M15's placement it names the recorded type.
- The item's paraphrase, "refuses a `primary_column` with no `columns` entry before `check_geometry_column` runs", is true of the code.

## 4. Doc2, the WD-5 sentence: closed by Amendment 2 item 3

- **"DI's open is refused (WD-10)"**: WD-10's row asserts only that DI is refused `IdentityUnusable`, its detail beginning "type is Decimal256(39, 0);".
- **"`k` is asserted for DC-N and DC-T by WD-11 (i) and (ii)"**: WD-11's row ends (i) and (ii) with "`k` usable".
- **"no row asserts the other columns of DC-A or DC-L"**:
  - WD-11 (iii) asserts only DC-A's `Absent` texts for `ymin`.
  - WD-11 (iv) asserts DC-L's open, `covering()`, the `NoCoveringBbox` detail and the sanity reason, and nothing on its other columns.
  - A search of the whole form for DI, DC-N, DC-T, DC-A and DC-L finds them only in:
    - the P0-5 row;
    - the fixture table;
    - the WD-10 and WD-11 rows;
    - Amendment 1 item 5's WD-5 bullet;
    - Amendment 2 item 3.
  - No other test row names them.

The sentence holds against the rows.

## 5. Amendment 2's labels: right

- **Item 1, class 5, narrowed by both gates:** right.
  - It narrows a claim, the same class Amendment 1 item 2 carried for the same sentences.
  - Both gates found the gap: the architect's C-2 and my C1.
- **Item 2, class 4, as Amendment 1 item 5:** right. It is a detail of a test fixture added under that class-4 item.
- **Item 3, class 5, narrowed by a gate:** right, as ADV-2026-12-19-07 item 2 rules it. It narrows what the form says the rows assert; my attempt-2 proposal of class 3 was the wrong label.
- The header names both attempt-2 reports and the read commit ee6384769716b315c3cc7f0ba56c2427f72a0621. It says the words are the reviewer's and none is the human's.
- Items 1 and 2 are word for word my attempt-2 items 1 and 2, compared by reading, not by script. Item 3 differs from my proposal only in its label.

## 6. Anything new made untrue: none

- §1's fourth bullet, as replaced, has three sentences, and each holds under item 2's checks. Under an assertion the covering is never judged at all, because the early return comes first, so "no longer judged … opened without a caller's assertion" implies nothing false about the asserted case.
- §5's fifth declared change, as replaced:
  - Its second sentence, "Where today it is refused as `FormatDefaultContradicted` …", still holds. It is conditional, and only the non-asserted case can be refused today, since the asserted case returns before conviction.
  - Its third sentence, on widths that read right, is unaffected.
- The replacement phrase is found only in Amendment 1 item 2's §5 text. That text replaced the original §5 line whole, so the target is unambiguous.
- The WD-5 bullet's first sentence is untouched.

## 7. Posture

Amendment 2 changes words, a fixture's metadata and nothing of the product code.

- **(a) What docs/09 covers: changes nothing.** There is no grant, socket, network, extension, AI-path, parser or telemetry change. One fixture gains a `geo` metadata entry inside a test file the form already lists.
- **(b) How the data plane admits a consumer under ADR-019 and ADR-020: changes nothing.** No ticket, origin or session admission is touched.
- **(c) What the page may call, its commands and `capabilities/`: changes nothing.** No Tauri command, capabilities file or payload shape changes.
- **(d) List complete.** Amendment 2 adds no code path and no binary. The list my attempt-2 report confirmed stands:
  - the shell app (frontends/shell/src-tauri);
  - `slice-host`;
  - `publish-bundle`;
  - kernel/examples time-open and verify-bundle;
  - engine/examples/make-fixture.rs;
  - every cargo integration-test binary of engine, kernel and src-tauri.

  Per this gate's read list, I did not re-read §9 itself.

## 8. Verdict

PASS. The build may start on this gate's side once the architect's attempt 3 also ends PASS or PASS WITH NOTES (ADV-2026-12-19-07 item 4).

## Commands, whole, with exit codes

1. `mkdir -p D:/wt-data/wd-att3-1219 && timeout 30 cat > D:/wt-data/wd-att3-1219/a3-bytes.mjs <<'EOF' … EOF` then `echo rc=$?`. Exit rc=0. The body is the script in item 1.
2. `timeout 120 node D:/wt-data/wd-att3-1219/a3-bytes.mjs 2>&1 | head -c 2000000 > D:/wt-data/wd-att3-1219/a3-bytes.log; echo "exit=${PIPESTATUS[0]}" >> D:/wt-data/wd-att3-1219/a3-bytes.log; timeout 30 cat D:/wt-data/wd-att3-1219/a3-bytes.log`. Exit exit=0.
3. `timeout 30 sed -n '287p' D:/wt/read-main-4f0a6c61/governance/forms/engine/WIDE-DECIMAL-ABOVE-PRECISION-38-SET-ASIDE-BY-NAME-FULL-PREREGISTRATION.md | head -c 4000; echo; echo rc=$?`. Exit rc=0. This printed the WD-11 row, which the Grep tool had cut short.
4. `timeout 30 git -C D:/wt/read-main-4f0a6c61 rev-parse HEAD; echo rc=$?; timeout 30 git -C D:/wt/read-main-4f0a6c61 status --porcelain | head -c 2000; echo rc=$?`. Exit rc=0 and rc=0. HEAD is 4f0a6c6160c778b67d2e421573ba9e46ab1401c6 and the status output was empty.

## Files read, all in D:/wt/read-main-4f0a6c61, with the Read and Grep tools

- **ADV-2026-12-19-07** (state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-07-…): whole.
- **My attempt-2 report** (state/consults/gates/…-form-gate-reviewer-2.md): whole.
- **The architect's attempt-2 report:** a search for "C-2", and its C-2 section with the posture list, up to its file list (lines 100 to 139).
- **The form:**
  - a search of its headings;
  - Amendment 1 (lines 480 to 514), read to see what Amendment 2 replaces;
  - Amendment 2 (lines 516 to 525);
  - §1 "The covering" bullets (lines 159 to 164);
  - §5's declared changes (lines 342 to 351);
  - a search for "The covering", "holding such a covering" and "fifth";
  - a search for WD-10, WD-11, WD-5 and the fixture rows;
  - the WD-11 row whole;
  - a search for every mention of DI, DC-N, DC-T, DC-A and DC-L.
- **engine/src/dataset.rs:**
  - a search for the cited symbols;
  - `open_inner` from its start to the `sanity_check(` call (lines 355 to 585);
  - `sanity_check` whole (lines 1257 to 1396);
  - `check_geometry_column` whole (lines 2329 to 2378);
  - a search for `sanity_check(` with context.
- **engine/src/geoparquet.rs:**
  - a search for the cited symbols;
  - `GeoMeta::parse` (lines 370 to 409);
  - `format_semantics` whole (lines 505 to 594).

## Files written

D:/wt-data/wd-att3-1219/a3-bytes.mjs and D:/wt-data/wd-att3-1219/a3-bytes.log. Nothing in the checkout was changed and nothing was committed.

REPORT PATH: state/consults/gates/2026-12-19-wide-decimal-above-precision-38-read-as-a-number-form-gate-reviewer-3.md

No call was refused.
