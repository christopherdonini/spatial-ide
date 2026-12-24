VERDICT: PASS WITH NOTES — two geo keys that differ, narrow read of the repair at 09eaa10c; items 1 to 4 in place; M7 as the form writes it red for its test; mutations made as written 16 of 16; engine 9 passed, shell 13; lines outside the ruling 0; findings of the build gate answered 7 of 8; posture untouched.

Reviewed: `cut/two-geo-keys-that-differ-the-app-says-so @ 09eaa10cfad1996c0d7c220b9148f222f0a20a5e`, range 35c3108a8a1e6707089436383eacdd2978410c40..HEAD.

REPORT PATH: state/consults/gates/2026-12-24-two-geo-keys-that-differ-the-app-says-so-the-repair-narrow-read-reviewer.md

**In short.** My FAIL of the build gate is closed: F-A, F-B and F-C are repaired, and nothing blocks. The eighth finding, F-H, is the set of rows owed in the closing amendment, open by design. One small new finding (N-1) is in a test comment outside the repair, which my build gate missed.

# Check 1. The range, whole

Two commits, eight files, 19 insertions and 39 deletions. My script takes each file at H, applies only the ruling's changes, and compares the result with HEAD. All eight are equal byte for byte, so **no line lies outside the ruling**.

| File | What changed | Item |
|---|---|---|
| `engine/src/geoparquet.rs` | `GeoFact::as_str` out | 1 |
| `engine/src/dataset.rs` | the label M7b in the closing comment | 1 |
| `engine/tests/two_geo_keys_that_differ.rs` | `{fact:?}` in E2, the M7 line, the label M7b | 1 |
| `describeSummaryText.test.ts` | test and constant out; W6 | 1 |
| `protocol/skp/SKP-V0.md` | W5; W1 to W4 in six places | 2, 4 |
| `kernel/tests/two_geo_keys_skp.rs` | W7 | 3 |
| `engine/README.md`, `kernel/README.md` | the commit named | 4, README rows |

# Check 2. Item 1

**The function.** It is gone. Neither `GeoFact::as_str` nor `fact.as_str` occurs anywhere in the tracked tree, governance and state included. The kernel still maps `GeoFact` by its own match.

**The engine test.** Each of the seven facts is still named in its file name and in every message.
- The spelling is now the `Debug` form: `e2-PrimaryColumn` where it was `e2-primary_column`. Both gates asked for this form.
- The seven file names stay distinct, also without regard to case. The asserted values are unchanged.

**The shell test.** The test, its constant and the comment's clause are gone from `describeSummaryText.test.ts`. The row's label is held in `frontends/shell/src/admission/DescribeSummary.test.tsx`, unchanged since H:
- It has its own `S6_LABEL`, apart from the module's `OTHER_GEO_KEYS_LABEL`.
- `geoRow` looks the rendered row up by that label, so another label makes "the row stands with the new fixture, …" red.
- "no row where the member is null or absent, …" checks its absence and its place.

**M7.** Made as the form writes it ("go on to the next key"). The changed lines, from m7.diff, in `geo_from_kv`:
```
-            return String::from_utf8(v.clone())
-                .map_err(|e| EngineError::GeoMetadata(format!("`geo` is not UTF-8: {e}")));
+            if let Ok(t) = String::from_utf8(v.clone()) {
+                if crate::geoparquet::GeoMeta::parse(&t).is_ok() {
+                    return Ok(t);
+                }
+            }
+            continue;
```
- m7.log: 8 passed, 1 failed. The red test is E6, `a_first_key_that_cannot_be_used_is_refused_beside_a_sound_second`, and it alone.
- The reason is the right one. The panic is `the file opened on its second key`, which is what E6 guards against.

**The labels.** The change that ran under the number M7 is now M7b in both comments (`dataset.rs` and the engine test). The only M7 left for this piece is the new line.

**Does any comment say a test was seen red that was not?** No. I read every recorded-mutation comment of the piece against the worker's report and my build gate's runs. N-1 is a miscount, not a false red.

**Is "(head 35c3108a8)" a true record?** Yes, as to the commit; the tree was not clean, and the comment does not say so.
- m7.diff starts at H's blob of `dataset.rs` and already holds the M7b label. So the checkout stood at H with corrections not yet committed. m7.log was written before the repair's commit.
- `geo_from_kv`, `GeoMeta::parse` and E6's body are the same bytes at H and at HEAD. No correction can have touched the result.
- The comment needs no change. One clause in the closing amendment is enough: M7 ran at H with the repair's other corrections in the tree.

# Check 3. Items 2 to 4 and the README rows

`node D:/wt-data/twokeys-narrow-1224/r/n-01-repair.mjs`: exit 0, last line `REPAIR OK`, no FAIL line.

- **W1, W2, W3:** each a whole line, once, in 10.1, 11.1 and 12.1.
- **W4:** a whole line, once in each of 13.1, 14.1 and 15.1. That is three times in the document, as the architect's report orders.
- **W5:** once, at the end of the paragraph on `source.other_geo_keys`.
- **W6:** once, the file's last line.
- **W7:** once, with the line breaks of words.txt.
- **Old sentences:** none of the six is left. The old sentences that W5, W6 and W7 replace are gone too.
- **README rows:** both name `d40b943f3`. At that commit `Dataset::other_geo_keys` stands, and so do both pinned tests, each under `#[test]`:
  - engine: `each_fact_that_differs_is_named_alone`
  - kernel: `describe_of_two_keys_carries_the_fixtures_member_and_no_text_of_the_second`
- Only the two READMEs differ between that commit and HEAD. It is a branch commit. Five of the neighbouring rows' commits that I checked are in the base's history, since main takes merge commits. It must not be squashed away.

# Check 4. P1's comment and the walkthrough

- `protocol/skp/tests/fixtures.rs`: the same blob at H and at HEAD, so P1's comment stands as it was.
- `frontends/shell/MANUAL-WALKTHROUGH.md`: the same blob. Part AN is 2040 bytes, sha256 9c1c2de2b60cf009293ae39f398c252f58a4d902e15a2f3b0fcc83f41345ecf4, as item 8 gives it.

# Check 5. My runs at HEAD, each once, each in a hold

| Command | Result |
|---|---|
| `cargo test --locked -p spatial-engine --test two_geo_keys_that_differ` | 9 passed; 0 failed. The crate compiled anew, so this is the head's code |
| `npx vitest run src/admission/describeSummaryText.test.ts` | Test Files 1 passed (1); Tests 13 passed (13); exit 0 |

# Check 6. The sixteen mutations

"Build gate" is my own report on H. "Worker" is the worker's report on main.

| | As the form writes it | Shown by |
|---|---|---|
| M1 | yes | build gate, my run: E1 red |
| M2 | yes | build gate, my run: E1 red |
| M3 | yes | worker: "bbox left out"; build gate check 6: E2 red |
| M4 | yes: seven differences forced where the bytes differ, which is a compare of texts | build gate, my run: E3 red |
| M5 | yes | build gate, my run: E4 red |
| M6 | worker: no, an `expect` in place of `?`. **My run: yes** | build gate, my run of M6: E5 and E7 red |
| M7 | first run: no (now M7b). **Repair: yes** | m7.diff, m7.log: E6 red |
| M8 | yes | worker; build gate check 6: E7 red |
| M9 | yes | build gate, my run: E8 red |
| M10 | yes | worker; build gate check 6: E9 red |
| M11 | yes | worker; build gate check 6: U1 red |
| M12 | yes | build gate, my run: K1 red |
| M13 | yes | build gate, my run: K2 red |
| M14 | worker: no, a catch-all variant. **My run: yes**, `Vec<String>` | build gate, my run of M14: P1 red, 34 others green |
| M17 | yes | worker; build gate check 6: S-T3 red |
| M24 | yes | worker; build gate check 6: P1 and S-T10 red |

So 16 of 16 now, counting my runs for M6 and M14. **Limit:** for M3, M8, M10, M11, M17 and M24 I did not see the changed lines again, because those diffs lie in a folder closed to me here. These rows rest on the worker's one-line descriptions, which match the form's, and on my build gate, which read the worker's diffs in part and found only M7 replaced without disclosure.

# Check 7. Posture

The repair does not touch it: one unused function goes out, and the rest is tests, comments and documents.

# Check 8. What carries forward, and the findings

**Carries forward from my build gate:** the table of 2.3, the clauses of S-6 to S-9, the seam, the sights, the human's three rules, posture, and all mutation runs. The only product code changed is a function no product code called. `kernel/src/skp.rs`, `DescribeSummary.test.tsx` and the protocol tests are the same blobs, and the fixtures and the shell's product files are not in the range.

| Finding | State |
|---|---|
| F-A, `GeoFact::as_str` | answered |
| F-B, M7 not made | answered; the count's correction belongs to the closing amendment |
| F-C, the label test and its record | answered |
| F-D, six old sentences | answered |
| F-E, the closed-set sentence | answered with the architect's words, true in each clause: P1 shows the refusal at deserialize; `types.ts` is a type only |
| F-F, README rows | answered |
| F-G, K1's comment | answered with the architect's words. The two `contains` assertions hold the CRS code and the version; the test does not assert the clause on `geom_far`, which is true by reading |
| F-H, rows owed in the closing amendment | **open, by design** (ruling item 7) |

My three suggestions (tests for rows 15 and 17; E3's one differing case; the double call of `otherGeoKeysText`) were not ordered. They stay suggestions.

**Figures for the closing amendment, at this head:** 1629 of 1527, over by 102 (1481 added, 148 removed), 49 files of 52. `geoparquet.rs` is now 116 of 75, and the two summary tests 116 of 70. The other rows over the table are as in my build gate report.

# Findings

## Correctness
None.

## Evidence
None.

## Documentation

**N-1. Does not block; to be fixed before the merge. Not from the repair: it stood at H and I missed it.**
- `frontends/shell/src/admission/DescribeSummary.test.tsx`, closing comment: "Before the product lines the four tests" is followed by three test names, then "failed as well".
- Four row tests were red in all. The fourth is the one the sentence before already names under M17.
- Not the human's wording. Exact change: `the four tests` → `the three tests`. No re-gate is needed.
- Clause check: my build gate's run on the base's shell files shows those three red, and the M17 test red beside them.

## Nit, no action needed
- `describeSummaryText.test.ts` still introduces its constants as "S-6 and S-7"; with the label gone, S-6's first line is no longer among them.

# Departures

- The first hold's words name both runs, but only the engine test ran under it. The shell test had a hold of its own.
- The engine run's hold lines and floor readings went only to a background task's output, which I may not open. The run could start only after hold code 0 and floor code 0. The second floor reading is therefore unseen; the machine log shows that hold ended. The shell run's hold, both floor readings and release are in my log, all code 0.
- I read the last lines of the machine's own log to confirm that my holds had ended.
- One search printed far more lines than it needed.

# Files read

**Whole:** ruling.md, words.txt, reviewer.md, architect.md; m7.diff, m7.log and the worker's engine, kernel, lib, proto, fmt1 and vitest logs; the range's diff; `D:/wt-data/tools/floor.sh`; the form's section 4 and Amendment 1.
**In part:** the worker's report on main and clippy.log; `engine/src/dataset.rs`, `engine/src/geoparquet.rs`, the engine and kernel tests of the piece, the two summary tests, `protocol/skp/tests/fixtures.rs`; `kernel/src/skp.rs` by search.

**End state:** porcelain empty, diff against HEAD empty, HEAD 09eaa10cfad1996c0d7c220b9148f222f0a20a5e. No log over 20 MB. Nothing of mine still runs.

# Annex. My script

`D:/wt-data/twokeys-narrow-1224/r/n-01-repair.mjs`, sha256 cbed348760e06919b4d9b0abbdecea2aa6dbcbe352d00bc1020c0a9c9ddd9bdf. Typed from the file; the file and its hash count if a character differs.

```js
// The repair rebuilt from H by the ruling's items alone and held against HEAD, byte for byte; the words; the pointers.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
const R = 'D:/wt/twokeys-build-1224';
const BASE = '00c2be8e3f4d5a534025f78ab8f48888a97ba3fb';
const H = '35c3108a8a1e6707089436383eacdd2978410c40';
const N = '09eaa10cfad1996c0d7c220b9148f222f0a20a5e';
const P = 'd40b943f3';
const git = (...a) => execFileSync('git', ['-C', R, ...a], { maxBuffer: 1 << 28 }).toString('utf8');
const show = (rev, p) => git('show', rev + ':' + p);
const count = (h, n) => h.split(n).length - 1;
let bad = 0;
const check = (name, got, want) => {
  const ok = JSON.stringify(got) === JSON.stringify(want);
  if (!ok) bad++;
  console.log((ok ? 'pass' : 'FAIL') + ' | ' + name + ' | got ' + JSON.stringify(got) + ' | want ' + JSON.stringify(want));
};
const once = (text, from, to, what) => { check('anchor once at H: ' + what, count(text, from), 1); return text.replace(from, () => to); };
check('HEAD', git('rev-parse', 'HEAD').trim(), N);
check('porcelain', git('status', '--porcelain'), '');

const W = {};
for (const part of fs.readFileSync('D:/wt-data/twokeys-repair-1224/a/words.txt', 'utf8').replaceAll('\r\n', '\n').split(/^=== /m).slice(1)) {
  const nl = part.indexOf('\n');
  W[part.slice(0, nl).trim()] = part.slice(nl + 1).replace(/\n$/, '');
}
check('seven texts', Object.keys(W), ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7']);

const F = {
  er: 'engine/README.md', ds: 'engine/src/dataset.rs', geo: 'engine/src/geoparquet.rs', et: 'engine/tests/two_geo_keys_that_differ.rs',
  st: 'frontends/shell/src/admission/describeSummaryText.test.ts', kr: 'kernel/README.md', kt: 'kernel/tests/two_geo_keys_skp.rs', skp: 'protocol/skp/SKP-V0.md',
};
check('files of the range', git('diff', '--name-only', H, N).trim().split('\n'), Object.values(F).sort());

// 1. each file rebuilt from H
const same = (k, text) => check('rebuilt from H by the ruling alone equals HEAD: ' + F[k], text === show(N, F[k]), true);
let t = show(H, F.geo);
const a = t.indexOf("\n    pub fn as_str(self) -> &'static str {\n        match self {\n            Self::Version => \"version\",");
const b = t.indexOf('\n    }\n', a) + '\n    }\n'.length;
check('item 1, the function found at H', a > 0 && b > a, true);
same('geo', t.slice(0, a) + t.slice(b));
same('ds', once(show(H, F.ds), 'd026bdbe9: M7 (an unusable key not counted)', 'd026bdbe9: M7b (an unusable key not counted)', 'M7 label, dataset.rs'));
t = show(H, F.et);
t = once(t, '        let f = write(\n            &format!("e2-{}", fact.as_str()),\n            &[Some(&a), Some(other)],\n            0,\n        );\n', '        let f = write(&format!("e2-{fact:?}"), &[Some(&a), Some(other)], 0);\n', 'E2 write');
t = once(t, 'panic!("{}: {e}", fact.as_str())', 'panic!("{fact:?}: {e}")', 'E2 panic');
check('E2 two messages at H', count(t, ', "{}", fact.as_str());'), 2);
t = t.replaceAll(', "{}", fact.as_str());', ', "{fact:?}");');
const m1 = '// mutation M1 fails a_first_key_that_cannot_be_used_is_refused_beside_a_sound_second.\n';
t = once(t, m1, m1 + '// mutation M7 (go on to the next key) fails a_first_key_that_cannot_be_used_is_refused_beside_a_sound_second (head 35c3108a8).\n', 'M7 line');
t = once(t, '// mutation M7 (an unusable key not counted) and M11', '// mutation M7b (an unusable key not counted) and M11', 'M7 label, engine test');
same('et', t);
t = show(H, F.st);
t = once(t, 'const S6_LABEL = "geo keys in the file";\n', '', 'constant');
t = once(t, '\n  it("carries the label of the row and nothing of a file", () => {\n    expect(S6_LABEL).toBe("geo keys in the file");\n  });\n', '', 'label test');
const oldW6 = t.split('\n').filter((l) => l.startsWith('// Recorded mutation: before otherGeoKeysText existed'));
check('old W6 line once', oldW6.length, 1);
same('st', t.replace(oldW6[0], () => W.W6));
t = show(H, F.kt);
const k0 = t.indexOf('/// **K1.**'), k1 = t.indexOf('\n///\n', k0);
same('kt', t.slice(0, k0) + W.W7 + t.slice(k1));
t = show(H, F.skp);
t = once(t, 'The names are a closed set: a client built for `skp/0.21` refuses another.', W.W5, 'W5');
const old = t.split('\n').filter((l) => /compared against `"skp\/0\.20"`/.test(l));
check('six old lines at H', old.length, 6);
let i = 0;
const order = ['W1', 'W2', 'W3', 'W4', 'W4', 'W4'];
same('skp', t.split('\n').map((l) => (/compared against `"skp\/0\.20"`/.test(l) ? W[order[i++]] : l)).join('\n'));
same('er', once(show(H, F.er), "`other_geo_keys` accessor and its pinned test, at this piece's head", '`other_geo_keys` accessor and its pinned test, at ' + P, 'engine README'));
same('kr', once(show(H, F.kr), "`source.other_geo_keys` pin, at this piece's head", '`source.other_geo_keys` pin, at ' + P, 'kernel README'));

// 2. the words at HEAD
const skp = show(N, F.skp);
const sect = (id) => { const s = skp.indexOf('\n### ' + id + ' Version\n'); return skp.slice(s, skp.indexOf('\n### ', s + 5)); };
for (const [id, w] of [['10.1', 'W1'], ['11.1', 'W2'], ['12.1', 'W3'], ['13.1', 'W4'], ['14.1', 'W4'], ['15.1', 'W4']]) check(w + ' a whole line, once, in section ' + id, sect(id).split('\n').filter((l) => l === W[w]).length, 1);
for (const [w, n] of [['W1', 1], ['W2', 1], ['W3', 1], ['W4', 3]]) check(w + ' lines in the document', skp.split('\n').filter((l) => l === W[w]).length, n);
check('W5 once in the document', count(skp, W.W5), 1);
check('W5 ends the paragraph of source.other_geo_keys', skp.split('\n').filter((l) => l.startsWith('**`source.other_geo_keys`') && l.endsWith(W.W5)).length, 1);
check('W6 the last line, once', [count(show(N, F.st), W.W6), show(N, F.st).endsWith(W.W6 + '\n')], [1, true]);
check('W7 once, as given', count(show(N, F.kt), W.W7 + '\n///\n/// Mutation M12'), 1);
const gone = (s, k) => check('gone from ' + F[k] + ': ' + s, count(show(N, F[k]), s), 0);
gone('compared against `"skp/0.20"`', 'skp'); gone('a client built for `skp/0.21` refuses another', 'skp');
gone('and nothing the second key says is in the reply', 'kt'); gone('carries the label of the row', 'st'); gone('S6_LABEL', 'st');
gone("at this piece's head", 'er'); gone("at this piece's head", 'kr'); gone('fact.as_str', 'et');
const grep = (s) => { try { return git('grep', '-n', '-F', s, N).trim().split('\n').length; } catch { return 0; } };
check('GeoFact::as_str named in the tree', grep('GeoFact::as_str'), 0);
check('fact.as_str named in the tree', grep('fact.as_str'), 0);
check('the removed test named in the tree', grep('carries the label of the row and nothing of a file'), 0);

// 3. the README pointers at the commit they name
const at = git('rev-parse', P).trim();
check('the pointers\' commit is an ancestor of HEAD', git('merge-base', at, N).trim(), at);
check('engine accessor there', count(show(at, F.ds), 'pub fn other_geo_keys(&self)'), 1);
const pin = (k, file, fn) => { const l = show(N, F[k]); check('named in ' + F[k] + ': ' + fn, l.includes('`' + file + '::' + fn + '`'), true); check('stands at the commit, a test', count(show(at, file), '#[test]\nfn ' + fn + '()'), 1); };
pin('er', F.et, 'each_fact_that_differs_is_named_alone');
pin('kr', F.kt, 'describe_of_two_keys_carries_the_fixtures_member_and_no_text_of_the_second');
check('between that commit and HEAD the READMEs alone', git('diff', '--name-only', at, N).trim().split('\n'), [F.er, F.kr]);

// 4. untouched
for (const p of ['protocol/skp/tests/fixtures.rs', 'frontends/shell/MANUAL-WALKTHROUGH.md', 'frontends/shell/src/admission/DescribeSummary.test.tsx', 'kernel/src/skp.rs']) check('same blob at H and HEAD: ' + p, git('rev-parse', N + ':' + p), git('rev-parse', H + ':' + p));
const mw = execFileSync('git', ['-C', R, 'show', N + ':frontends/shell/MANUAL-WALKTHROUGH.md'], { maxBuffer: 1 << 28 });
const an = mw.subarray(mw.lastIndexOf('\n## Part AN') + 1);
console.log('Part AN heading: ' + an.toString('utf8').split('\n')[0]);
check('Part AN bytes and sha256', [an.length, createHash('sha256').update(an).digest('hex')], [2040, '9c1c2de2b60cf009293ae39f398c252f58a4d902e15a2f3b0fcc83f41345ecf4']);

// 5. M7's ground: the code it changes, the parser and E6 are the same bytes at H and HEAD; m7.diff starts at H's blob
const cut = (rev, p, s, e) => { const x = show(rev, p), i0 = x.indexOf(s); if (i0 < 0) return 'NOT FOUND'; return x.slice(i0, x.indexOf(e, i0)); };
const eq = (n, p, s, e) => { const x = cut(H, p, s, e); check('same bytes at H and HEAD: ' + n, [x.length > 100, x === cut(N, p, s, e)], [true, true]); };
eq('geo_from_kv', F.ds, 'fn geo_from_kv(', '\n}\n');
eq('GeoMeta::parse', F.geo, 'pub fn parse(', '\n    }\n');
eq('E6', F.et, 'fn a_first_key_that_cannot_be_used_is_refused_beside_a_sound_second()', '\n}\n');
const d = fs.readFileSync('D:/wt-data/twokeys-repair-1224/r/m7.diff', 'utf8');
check('m7.diff starts at the blob of H', git('rev-parse', H + ':' + F.ds).startsWith(/index ([0-9a-f]+)\.\./.exec(d)[1]), true);
check('m7.diff holds the new label already', d.includes('+// Recorded mutation, observed at head d026bdbe9: M7b'), true);
const m7log = fs.readFileSync('D:/wt-data/twokeys-repair-1224/r/m7.log', 'utf8');
check('m7.log, the red tests', [...new Set([...m7log.matchAll(/^test (\S+) \.\.\. FAILED/gm)].map((m) => m[1]))], ['a_first_key_that_cannot_be_used_is_refused_beside_a_sound_second']);

// 6. size at the final head
const num = git('diff', '--numstat', BASE + '...' + N).trim().split('\n').map((l) => l.split('\t'));
const plus = num.reduce((s, x) => s + +x[0], 0), minus = num.reduce((s, x) => s + +x[1], 0);
console.log('size at HEAD against the base: files ' + num.length + ', added ' + plus + ', removed ' + minus + ', sum ' + (plus + minus) + ' of 1527');
for (const p of [F.geo, F.ds, F.et, F.kt, F.skp, F.er, F.kr, F.st, 'frontends/shell/src/admission/DescribeSummary.test.tsx']) { const x = num.find((y) => y[2] === p); console.log('  ' + p + ' ' + (+x[0] + +x[1])); }
console.log(bad === 0 ? 'REPAIR OK' : 'REPAIR FAIL ' + bad);
process.exit(bad === 0 ? 0 : 1);
```

No call was refused.

---

*Filed by the custodian as it arrived, (21828 bytes, sha256 c3fa40497c8b62e331f0cd08185977c32cb7fc836db4fdbc45e250c5e991cac3). One thing is not copied from the message: the script of the annex is taken from the reviewer's own file, at the hash the report gives, since the report says that the file counts. The custodian read the comment that N-1 names on the branch: it says four and lists three, as reported.*
