VERDICT: PASS WITH NOTES — cut/strings-g-ac10-wire-refusals-13-to-20 @ 1e9180f1b05d569bbd6eedba19684741fbc5f07c; files 13 of 16; lines 343 (ceiling 300, class 8 recorded); bytes equal; clauses hold 19 of 19; comments true; doc line agrees; U+0000 outside not_addressable none; fixtures equal; mutations as recorded 10 of 10; clippy by ADV-2026-12-18-01 holds; checks before the lease unchanged; detail shown yes; rules kept; posture (a) changes nothing (b) changes nothing (c) changes nothing (d) reaches the shell app (frontends/shell/src-tauri, through the Tauri viewport_query command) and the engine and kernel cargo integration-test binaries

BASE = c943ade863a73eb2f14e8adc8f27a17c46036cde, HEAD = 1e9180f1b05d569bbd6eedba19684741fbc5f07c, R = 66fdad7cbc59f4aac582b7764e14bda57cde5614. All my files are in D:/wt-data/gac10wire-gate-1218/r. Every command below printed its exit code in the same call.

## Check 0, the checkout
`git -C D:/wt/gac10wire rev-parse HEAD` gave rc=0:
```
1e9180f1b05d569bbd6eedba19684741fbc5f07c
```

## Check 1, files and ceiling
`git diff --numstat BASE...HEAD` gave rc=0. `git log --format=%H BASE..HEAD` gave rc=0. `git merge-base BASE HEAD` gave rc=0. The awk total is mine.
```
127	30	engine/src/attributes.rs
2	0	engine/tests/b1_projection_hostile_names.rs
6	6	kernel/src/skp.rs
153	1	kernel/tests/skp_projection.rs
2	0	protocol/skp/SKP-V0.md
1	1	protocol/skp/tests/data/v0-error-projection_column_duplicated.json
1	1	protocol/skp/tests/data/v0-error-projection_column_is_geometry.json
1	1	protocol/skp/tests/data/v0-error-projection_column_is_identity.json
1	1	protocol/skp/tests/data/v0-error-projection_column_name_not_addressable.json
1	1	protocol/skp/tests/data/v0-error-projection_column_unknown.json
1	1	protocol/skp/tests/data/v0-error-projection_empty_list.json
1	1	protocol/skp/tests/data/v0-error-projection_too_many_columns.json
1	1	protocol/skp/tests/data/v0-error-projection_type_not_admitted.json
1e9180f1b05d569bbd6eedba19684741fbc5f07c
c943ade863a73eb2f14e8adc8f27a17c46036cde
files=13 ins=298 del=45 total=343
```
- There is one commit, and the merge base is BASE.
- The 13 files are exactly the 13 that the form's §7 lists. None is under `frontends/` or `protocol/data-plane/`.
- 343 lines is over the 300 of Amendment 2 item 4. The overrun is recorded as class 8 in Amendment 3 item 3 and in the build commit message. §7's line still reads 240 at R, so it was not edited to match.
- Nothing in the diff goes beyond the form's purpose. The non-message lines are:
  - the variant's two members, with their docs;
  - the `..` patterns in the `From` impl and in `projection_error_of`;
  - N-1a's two pattern lines;
  - the `SkpError` import;
  - the three tests;
  - the dated note.
- Every fixture changes on its `"message"` line only.

## Check 2, the bytes (my script; the worker's script was not run)
Two commands exported the head blobs into r-22-blobs, rc=0 for each: `git show HEAD:<fixture>` for each of the eight fixtures, and the same for `kernel/tests/skp_projection.rs`. `git show HEAD:engine/src/attributes.rs`, `HEAD:kernel/src/skp.rs` and the ADV-2026-12-15-07 file at R were exported to r-11, r-16 and r-20.

Script r-23-bytecheck.mjs, whole:
```js
// Reviewer's own byte check (form section 4.4), reads files only, prints to stdout.
import fs from 'node:fs';
const O = 'D:/wt-data/gac10wire-gate-1218/r/';
const B = O + 'r-22-blobs/';
const lines = (p) => fs.readFileSync(p, 'utf8').split('\n');
const blk = lines(O + 'r-02-blockiii.md');
const NEW = {};
for (let n = 13; n <= 20; n++) {
  const l = blk[56 + 2 * n - 1];
  if (!l.startsWith(n + '. `')) throw new Error('line ' + (56 + 2 * n) + ' is not wording ' + n);
  let v = l.slice(l.indexOf('`') + 1, l.lastIndexOf('`'));
  if (n === 16) v = v.split('\u2400').join('\\u0000');
  NEW[n] = v;
}
const b = (s) => Buffer.byteLength(s, 'utf8');
const out = [];
const cmp = (tag, src, got, want) => {
  out.push(`${got === want ? 'EQUAL' : 'DIFFER'} ${tag} source=${src} got_bytes=${b(got)} want_bytes=${b(want)}`);
  if (got !== want) { out.push('  got : ' + JSON.stringify(got)); out.push('  want: ' + JSON.stringify(want)); }
};
// Rust string-literal reader over a line range (1-based, inclusive); skips // comment tails.
function rustLiterals(path, from, to) {
  const ls = lines(path);
  const text = ls.slice(from - 1, to).map((l, i) => ({ l, n: from + i }));
  const res = [];
  let i = 0;
  const src = text.map((t) => t.l).join('\n');
  const lineAt = (pos) => from + src.slice(0, pos).split('\n').length - 1;
  while (i < src.length) {
    const c = src[i];
    if (c === '/' && src[i + 1] === '/') { while (i < src.length && src[i] !== '\n') i++; continue; }
    if (c === '\'' ) { // char literal or lifetime: skip a char literal only
      const m = /^'(\\.|[^\\'])'/u.exec(src.slice(i));
      if (m) { i += m[0].length; continue; }
      i++; continue;
    }
    if (c === '"') {
      const start = i; let s = ''; i++;
      while (src[i] !== '"') {
        if (src[i] === '\\') {
          const e = src[i + 1];
          if (e === '\n') { i += 2; while (/[ \t\n]/.test(src[i])) i++; continue; }
          if (e === 'n') s += '\n'; else if (e === 't') s += '\t'; else if (e === '0') s += '\0';
          else if (e === '\\') s += '\\'; else if (e === '"') s += '"'; else if (e === '\'') s += '\'';
          else if (e === 'u') { const m = /^\\u\{([0-9a-fA-F]+)\}/.exec(src.slice(i)); s += String.fromCodePoint(parseInt(m[1], 16)); i += m[0].length; continue; }
          else throw new Error('escape ' + e);
          i += 2; continue;
        }
        s += src[i]; i++;
      }
      i++;
      res.push({ line: lineAt(start), s });
      continue;
    }
    i++;
  }
  return res;
}
// (a) fixtures
const stem = { 13: 'column_duplicated', 14: 'column_is_geometry', 15: 'column_is_identity', 16: 'column_name_not_addressable', 17: 'column_unknown', 18: 'empty_list', 19: 'too_many_columns', 20: 'type_not_admitted' };
for (let n = 13; n <= 20; n++) {
  const f = 'v0-error-projection_' + stem[n] + '.json';
  cmp(`(a) ${n}`, f + ' message', JSON.parse(fs.readFileSync(B + f, 'utf8')).message, NEW[n]);
}
// (b) kernel test literals
const kt = B + 'skp_projection.rs';
const ktl = lines(kt);
const fstart = ktl.findIndex((l) => l.startsWith('fn every_live_projection_refusal_equals_its_committed_error_fixture()')) + 1;
let fend = fstart; while (ktl[fend - 1] !== '}') fend++;
out.push(`kernel test function lines ${fstart}..${fend}`);
let last = null; const pairs = [];
for (const lit of rustLiterals(kt, fstart, fend)) {
  if (lit.s.startsWith('v0-error-projection_')) last = lit.s;
  else if (lit.s.startsWith('refused: ')) pairs.push([last, lit]);
}
out.push(`kernel test refused literals: ${pairs.length}`);
const byStem = Object.fromEntries(Object.entries(stem).map(([n, s]) => ['v0-error-projection_' + s, Number(n)]));
for (const [st, lit] of pairs) cmp(`(b) ${byStem[st]}`, `skp_projection.rs line ${lit.line} (${st})`, lit.s, NEW[byStem[st]]);
// (c) the 18 product literal
const skp = lines(O + 'r-16-skp.rs');
const s18from = skp.findIndex((l) => l.startsWith('fn viewport_query_build_error_of')) + 1;
const l18 = rustLiterals(O + 'r-16-skp.rs', s18from, s18from + 14).filter((x) => x.s.startsWith('refused: '));
out.push(`skp.rs refused literals in viewport_query_build_error_of: ${l18.length}`);
for (const x of l18) cmp('(c) 18', `kernel/src/skp.rs line ${x.line}`, x.s, NEW[18]);
// (d) product format strings in Display for ProjectionError
const at = O + 'r-11-attributes.rs';
const atl = lines(at);
const dfrom = atl.findIndex((l) => l.startsWith('impl std::fmt::Display for ProjectionError')) + 1;
let dto = dfrom; while (atl[dto - 1] !== '}') dto++;
out.push(`Display impl lines ${dfrom}..${dto}`);
const lits = rustLiterals(at, dfrom, dto);
for (const x of lits) out.push(`  literal line ${x.line}: ${JSON.stringify(x.s)}`);
const find = (pre) => { const m = lits.filter((x) => x.s.startsWith(pre)); if (m.length !== 1) throw new Error('want one literal for ' + pre + ', got ' + m.length); return m[0]; };
const slot = (s, pairs2) => { let r = s; for (const [a, z] of pairs2) { if (!r.includes(a)) throw new Error('slot ' + a + ' not in ' + r); r = r.replace(a, z); } return r; };
let x;
x = find('refused: the attribute list includes'); cmp('(d) 13', 'attributes.rs line ' + x.line, x.s, slot(NEW[13], [['“zone”', '“{column}”']]));
x = find('refused: “{column}” is already included as the feature geometry'); cmp('(d) 14', 'attributes.rs line ' + x.line, x.s, slot(NEW[14], [['“geometry”', '“{column}”']]));
x = find('refused: “{column}” is already included as the feature ID'); cmp('(d) 15', 'attributes.rs line ' + x.line, x.s, slot(NEW[15], [['“id”', '“{column}”']]));
x = find('refused: {saw}'); cmp('(d) 19', 'attributes.rs line ' + x.line, x.s, slot(NEW[19], [['33', '{saw}'], ['32', '{limit}']]));
x = find('refused: “{column}” has type'); cmp('(d) 20', 'attributes.rs line ' + x.line, x.s, slot(NEW[20], [['“d32”', '“{column}”'], ['Date32', '{arrow_type}']]));
// 16, span by span
const s1 = find('the field name “{}”'), s2 = find('DuckDB recognizes'), s3 = find('The app cannot'), pre16 = find('refused: {}');
const want16 = slot(NEW[16], [['“nu\\u0000l”', '“{}”'], ['“nu”', '“{}”']]);
const want16spans = want16.split(/(?<=\.) (?=[A-Z])/); // 'refused: the field ...' | 'DuckDB ...' | 'The app ...'
out.push(`16 New split into ${want16spans.length} sentences`);
cmp('(d) 16 prefix', 'attributes.rs line ' + pre16.line, pre16.s.replace('{}', ''), 'refused: ');
cmp('(d) 16 s1', 'attributes.rs line ' + s1.line, 'refused: ' + s1.s, want16spans[0]);
cmp('(d) 16 s2', 'attributes.rs line ' + s2.line, s2.s, want16spans[1]);
cmp('(d) 16 s3', 'attributes.rs line ' + s3.line, s3.s, want16spans[2]);
// joiner is one space: sentences.join(" ") - check the literal " " exists in the arm
out.push(`16 joiner literal " " present: ${lits.some((y) => y.s === ' ')}`);
// 17, span by span
const a17 = find('refused: this dataset has no field named'), b17 = find(' Available fields'), c17 = find(' Not listed');
const want17 = slot(NEW[17], [['“nope”', '“{}”'], ['id, geometry, area, zone', '{}']]);
const i17 = want17.indexOf(' Available fields');
cmp('(d) 17 s1', 'attributes.rs line ' + a17.line, a17.s, want17.slice(0, i17));
cmp('(d) 17 s2', 'attributes.rs line ' + b17.line, b17.s, want17.slice(i17));
out.push(`17 list joiner literal ", " present: ${lits.some((y) => y.s === ', ')}`);
// (e) the advisor's sentence
const adv = lines(O + 'r-20-adv-1215-07.md');
const fenceLine = adv[50];
cmp('(e) 17 advisor', 'ADV-2026-12-15-07 line 51 vs attributes.rs line ' + c17.line, c17.s.replace(/^ /, ''), fenceLine);
out.push(`(e) advisor literal begins with exactly one space: ${c17.s.startsWith(' ') && !c17.s.startsWith('  ')}`);
// (f) extra: the engine tests' literals against New 16 and New 17 with slots
const tfrom = atl.findIndex((l) => l.includes('fn the_not_addressable_message_shows_only_the_sentences_that_apply')) + 1;
const tl = rustLiterals(at, tfrom, atl.length).filter((y) => y.s.startsWith('refused: '));
for (const y of tl) out.push(`  engine test literal line ${y.line}: bytes=${b(y.s)} ${JSON.stringify(y.s)}`);
cmp('(f) 16 engine test full', 'attributes.rs line ' + tl[0].line, tl[0].s, NEW[16]);
cmp('(f) 16 engine test s1+s3', 'attributes.rs line ' + tl[1].line, tl[1].s, want16spans[0].replace('“{}”', '“nu\\u0000l”') + ' ' + want16spans[2]);
cmp('(f) 16 engine test s2+s3', 'attributes.rs line ' + tl[2].line, tl[2].s, 'refused: ' + want16spans[1].replace('“{}”', '“ab”') + ' ' + want16spans[2]);
cmp('(f) 17 engine test list+advisor', 'attributes.rs line ' + tl[3].line, tl[3].s, NEW[17] + ' ' + fenceLine.replace('{omitted}', '1'));
cmp('(f) 17 engine test empty list', 'attributes.rs line ' + tl[4].line, tl[4].s, NEW[17].slice(0, NEW[17].indexOf(' Available')) + ' ' + fenceLine.replace('{omitted}', '1'));
for (let n = 13; n <= 20; n++) out.push(`New ${n} bytes=${b(NEW[n])}`);
console.log(out.join('\n'));
```
`node r-23-bytecheck.mjs > r-24-bytecheck.out` gave rc=0. The output, without the 15 "literal line" echo lines and the 5 "engine test literal" echo lines (they list the literals the script found):
```
EQUAL (a) 13 source=v0-error-projection_column_duplicated.json message got_bytes=76 want_bytes=76
EQUAL (a) 14 source=v0-error-projection_column_is_geometry.json message got_bytes=115 want_bytes=115
EQUAL (a) 15 source=v0-error-projection_column_is_identity.json message got_bytes=92 want_bytes=92
EQUAL (a) 16 source=v0-error-projection_column_name_not_addressable.json message got_bytes=213 want_bytes=213
EQUAL (a) 17 source=v0-error-projection_column_unknown.json message got_bytes=96 want_bytes=96
EQUAL (a) 18 source=v0-error-projection_empty_list.json message got_bytes=97 want_bytes=97
EQUAL (a) 19 source=v0-error-projection_too_many_columns.json message got_bytes=63 want_bytes=63
EQUAL (a) 20 source=v0-error-projection_type_not_admitted.json message got_bytes=208 want_bytes=208
kernel test function lines 719..861
kernel test refused literals: 8
EQUAL (b) 18 source=skp_projection.rs line 784 (v0-error-projection_empty_list) got_bytes=97 want_bytes=97
EQUAL (b) 19 source=skp_projection.rs line 790 (v0-error-projection_too_many_columns) got_bytes=63 want_bytes=63
EQUAL (b) 17 source=skp_projection.rs line 796 (v0-error-projection_column_unknown) got_bytes=96 want_bytes=96
EQUAL (b) 14 source=skp_projection.rs line 802 (v0-error-projection_column_is_geometry) got_bytes=115 want_bytes=115
EQUAL (b) 15 source=skp_projection.rs line 808 (v0-error-projection_column_is_identity) got_bytes=92 want_bytes=92
EQUAL (b) 13 source=skp_projection.rs line 814 (v0-error-projection_column_duplicated) got_bytes=76 want_bytes=76
EQUAL (b) 20 source=skp_projection.rs line 820 (v0-error-projection_type_not_admitted) got_bytes=208 want_bytes=208
EQUAL (b) 16 source=skp_projection.rs line 826 (v0-error-projection_column_name_not_addressable) got_bytes=213 want_bytes=213
skp.rs refused literals in viewport_query_build_error_of: 1
EQUAL (c) 18 source=kernel/src/skp.rs line 1903 got_bytes=97 want_bytes=97
Display impl lines 214..325
EQUAL (d) 13 source=attributes.rs line 287 got_bytes=80 want_bytes=80
EQUAL (d) 14 source=attributes.rs line 265 got_bytes=115 want_bytes=115
EQUAL (d) 15 source=attributes.rs line 272 got_bytes=98 want_bytes=98
EQUAL (d) 19 source=attributes.rs line 221 got_bytes=71 want_bytes=71
EQUAL (d) 20 source=attributes.rs line 296 got_bytes=219 want_bytes=219
16 New split into 3 sentences
EQUAL (d) 16 prefix source=attributes.rs line 321 got_bytes=9 want_bytes=9
EQUAL (d) 16 s1 source=attributes.rs line 310 got_bytes=75 want_bytes=75
EQUAL (d) 16 s2 source=attributes.rs line 316 got_bytes=79 want_bytes=79
EQUAL (d) 16 s3 source=attributes.rs line 320 got_bytes=50 want_bytes=50
16 joiner literal " " present: true
EQUAL (d) 17 s1 source=attributes.rs line 247 got_bytes=50 want_bytes=50
EQUAL (d) 17 s2 source=attributes.rs line 251 got_bytes=22 want_bytes=22
17 list joiner literal ", " present: true
EQUAL (e) 17 advisor source=ADV-2026-12-15-07 line 51 vs attributes.rs line 256 got_bytes=55 want_bytes=55
(e) advisor literal begins with exactly one space: true
EQUAL (f) 16 engine test full source=attributes.rs line 1115 got_bytes=213 want_bytes=213
EQUAL (f) 16 engine test s1+s3 source=attributes.rs line 1119 got_bytes=133 want_bytes=133
EQUAL (f) 16 engine test s2+s3 source=attributes.rs line 1123 got_bytes=139 want_bytes=139
EQUAL (f) 17 engine test list+advisor source=attributes.rs line 1140 got_bytes=144 want_bytes=144
EQUAL (f) 17 engine test empty list source=attributes.rs line 1144 got_bytes=100 want_bytes=100
New 13 bytes=76
New 14 bytes=115
New 15 bytes=92
New 16 bytes=213
New 17 bytes=96
New 18 bytes=97
New 19 bytes=63
New 20 bytes=208
```
`cat w-30-bytecheck.out`, whole:
```
EQUAL (a) 13 fixture protocol/skp/tests/data/v0-error-projection_column_duplicated.json vs block (iii) line 82 [76 bytes vs 76 bytes]
EQUAL (a) 14 fixture protocol/skp/tests/data/v0-error-projection_column_is_geometry.json vs block (iii) line 84 [115 bytes vs 115 bytes]
EQUAL (a) 15 fixture protocol/skp/tests/data/v0-error-projection_column_is_identity.json vs block (iii) line 86 [92 bytes vs 92 bytes]
EQUAL (a) 16 fixture protocol/skp/tests/data/v0-error-projection_column_name_not_addressable.json vs block (iii) line 88 [213 bytes vs 213 bytes]
EQUAL (a) 17 fixture protocol/skp/tests/data/v0-error-projection_column_unknown.json vs block (iii) line 90 [96 bytes vs 96 bytes]
EQUAL (a) 18 fixture protocol/skp/tests/data/v0-error-projection_empty_list.json vs block (iii) line 92 [97 bytes vs 97 bytes]
EQUAL (a) 19 fixture protocol/skp/tests/data/v0-error-projection_too_many_columns.json vs block (iii) line 94 [63 bytes vs 63 bytes]
EQUAL (a) 20 fixture protocol/skp/tests/data/v0-error-projection_type_not_admitted.json vs block (iii) line 96 [208 bytes vs 208 bytes]
EQUAL (b) 13 kernel test literal for v0-error-projection_column_duplicated vs block (iii) line 82 [76 bytes vs 76 bytes]
EQUAL (b) 14 kernel test literal for v0-error-projection_column_is_geometry vs block (iii) line 84 [115 bytes vs 115 bytes]
EQUAL (b) 15 kernel test literal for v0-error-projection_column_is_identity vs block (iii) line 86 [92 bytes vs 92 bytes]
EQUAL (b) 16 kernel test literal for v0-error-projection_column_name_not_addressable vs block (iii) line 88 [213 bytes vs 213 bytes]
EQUAL (b) 17 kernel test literal for v0-error-projection_column_unknown vs block (iii) line 90 [96 bytes vs 96 bytes]
EQUAL (b) 18 kernel test literal for v0-error-projection_empty_list vs block (iii) line 92 [97 bytes vs 97 bytes]
EQUAL (b) 19 kernel test literal for v0-error-projection_too_many_columns vs block (iii) line 94 [63 bytes vs 63 bytes]
EQUAL (b) 20 kernel test literal for v0-error-projection_type_not_admitted vs block (iii) line 96 [208 bytes vs 208 bytes]
EQUAL (c) 18 kernel/src/skp.rs literal vs block (iii) line 92 [97 bytes vs 97 bytes]
EQUAL (d) 13 ColumnDuplicated format string vs block (iii) line 82 with placeholders [80 bytes vs 80 bytes]
EQUAL (d) 14 ColumnIsGeometry format string vs block (iii) line 84 with placeholders [115 bytes vs 115 bytes]
EQUAL (d) 15 ColumnIsIdentity { column, id_column } if format string vs block (iii) line 86 with placeholders [98 bytes vs 98 bytes]
EQUAL (d) 19 TooManyColumns format string vs block (iii) line 94 with placeholders [71 bytes vs 71 bytes]
EQUAL (d) 20 TypeNotAdmitted format string vs block (iii) line 96 with placeholders [219 bytes vs 219 bytes]
EQUAL (d) 16 ColumnNameNotAddressable spans (3 fixed spans, 2 slots) vs block (iii) line 88 [210 bytes vs 210 bytes]
EQUAL (d) 16 arm joins sentences with one space after the prefix "refused: " [4 bytes vs 4 bytes]
EQUAL (d) 17 ColumnUnknown head + list sentence vs block (iii) line 90 with placeholders [72 bytes vs 72 bytes]
EQUAL (e) advisor sentence in 17 arm (after one space) vs ADV-2026-12-15-07 fenced line 51 (item 10) [56 bytes vs 56 bytes]
ALL EQUAL
```
Comparison, line by line:
- Rows (a) 13 to 20, (b) 13 to 20, (c) 18, and (d) 13, 14, 15, 19 and 20: same verdict and the same byte counts on both sides.
- (d) 16: the worker joins the three fixed spans (210 bytes). I compare the prefix and each sentence separately (9, 75, 79 and 50 bytes), and every one is EQUAL.
- (d) 17: the worker's 72 bytes equal my 50 + 22.
- (e): the worker counts the leading space (56 bytes); I strip it (55 bytes) and check separately that there is exactly one space.
- Every line is EQUAL on both sides. My (f) lines go beyond §4.4: the five engine-test literals are also EQUAL to the human's words, with the slots filled and the advisor's sentence where it applies.

## Check 3, the clauses of §2.1 at HEAD (all signed by symbol)
| # | Signed | What I read |
|---|---|---|
| 13a | holds | `admit_projection` pass 2: `seen.contains(&name)` refuses `ColumnDuplicated` at the second occurrence. |
| 13b | holds | An instruction. Without the repeat, the same pass goes on. |
| 14a | holds | `check_geometry_and_identity`: `name == geometry_column`. `Dataset::build_sql` always selects the geometry column. |
| 14b | holds | An instruction. |
| 15a | holds | First arm guard `column == id_column`. `Dataset::admit_projection` passes `identity().source().source_column()`, and `build_sql` aliases that column `AS "id"`. D-5 stays declared. |
| 15b | holds | An instruction. |
| 16a | holds | The `Display` arm pushes sentence 1 on `nul_offset.is_some()`. `nul_offset` is `bound.find('\0')` in `addressability::not_addressable`, and the bound name is `column`'s bytes (`check_geometry_and_identity` takes both from `field.name()`). |
| 16b | holds | `probe_schema` names each field by DESCRIBE's name. |
| 16c | holds | `if let Some(exported)`. `probe_schema` sets `EXPORTED_NAME_KEY` only where the export name differs. |
| 16d | holds | `NotAddressableFact::render` states non-addressability in both arms. The check runs in `check_geometry_and_identity`, before any statement. |
| 17a | holds | `admit_projection` pass 1, `ColumnUnknown`, takes `id` first. |
| 17b | holds | `known_columns` is every `file_schema` name. `kept` is those without a comma, escaped. |
| 18a | holds | `build_viewport_query`: `Some(names) if names.is_empty()` gives `ProjectionEmptyList`. |
| 18b | holds | `columns: None => None`. `ViewportQueryRequest.columns: Option<Vec<String>>`. |
| 19a | holds | `saw: names.len()`. |
| 19b | holds | `limit: MAX_PROJECTED_ATTRIBUTES` (32), checked before pass 1. |
| 20a | holds | `type_check`: `arrow_type: field.data_type().to_string()`. |
| 20b | holds | `type_check`'s `map_err` on `admit_attribute_type`. |
| 20c | holds | `admit_attribute_type` and `is_admitted_scalar` admit `Utf8`, `Boolean`, `Int8`..`Int64`, `UInt8`..`UInt64`, `Float32`, `Float64`, and a `Dictionary` over those. That `LargeUtf8` and `Utf8View` are never exported rests on the test file `engine/tests/large_utf8_and_utf8_view_admission.rs`, which `admit_attribute_type`'s doc names; I found the file and `exported_zone_field` by ls-tree and grep. |

The advisor's sentence also holds: `omitted = known_columns.len() - kept.len()`, with the same `!c.contains(',')` filter as `known_columns_wire_field`.

Result: 19 of 19.

## Check 4, the comments of §2.2, Amendment 1 item 5 and Amendment 3 item 2
Script r-70-comments.mjs, whole:
```js
// Checks the comments of form section 2.2 (with Amendment 1 item 5 and Amendment 3 item 2) against the code at head. Reads files only.
import fs from 'node:fs';
const O = 'D:/wt-data/gac10wire-gate-1218/r/';
const at = fs.readFileSync(O + 'r-11-attributes.rs', 'utf8').split('\n');
const sk = fs.readFileSync(O + 'r-16-skp.rs', 'utf8').split('\n');
const form = fs.readFileSync(O + 'r-01-form.md', 'utf8');
const fl = form.split('\n');
const tick = (line) => { const m = /`(\/\/[^`]*)`/.exec(line); return m ? m[1] : null; };
const where = (lines, text) => lines.map((l, i) => (l.trim() === text ? i + 1 : 0)).filter(Boolean);
const report = (name, lines, text) => { const w = where(lines, text); console.log(`${name}: ${w.length} exact line(s) at ${w.join(', ') || 'none'} | ${Buffer.byteLength(text)} bytes`); return w; };
const impl = tick(fl.find((l) => l.includes('Above the `impl` (New, the architect')));
report('impl comment (2.2)', at, impl);
const item20 = tick(fl.find((l) => l.includes('Inside each changed arm, on its own line')));
const w20a = report('item 20 line in attributes.rs', at, item20);
const w20k = report('item 20 line in skp.rs', sk, item20);
const c17 = tick(fl.find((l) => l.includes("In 17's arm, one line is added after")));
report("17's added line", at, c17);
const a1i5 = tick(fl.find((l) => l.startsWith("5. §2.2, 16's arm comment, its New replaced")));
report("16's arm comment (Amendment 1 item 5)", at, a1i5);
const old16 = tick(fl.find((l) => l.includes("In 16's arm (New, the architect's words)")));
report("16's arm comment as first drafted in 2.2 (superseded)", at, old16);
// X17 New block: the four lines in the fenced block after 'Its New is item 20'
const xi = fl.findIndex((l) => l.includes("Its New is item 20's line, verbatim"));
const xs = fl.findIndex((l, i) => i > xi && l.trim() === '```text');
const xe = fl.findIndex((l, i) => i > xs && l.trim() === '```');
const xnew = fl.slice(xs + 1, xe).map((l) => l.slice(2));
const ks = sk.findIndex((l) => l === xnew[0]);
const kblock = sk.slice(ks, ks + xnew.length);
console.log(`X17 New block (${xnew.length} lines) at skp.rs line ${ks + 1}: ${kblock.every((l, i) => l === xnew[i]) ? 'EQUAL' : 'DIFFER'}`);
console.log(`X17 Old 'never an instruction' still in skp.rs: ${sk.some((l) => l.includes('never an instruction'))}`);
// variant doc sentence
const ds = fl.find((l) => l.includes('one doc sentence is appended, in the architect'));
const docSentence = /"(`exported`[^"]*)"/.exec(ds)[1];
const vi = at.findIndex((l) => l.includes('/// `exported` is the name DuckDB'));
const vjoined = at.slice(vi, vi + 3).map((l) => l.replace(/^\s*\/\/\/ ?/, '')).join(' ');
console.log(`variant doc sentence at line ${vi + 1}: ${vjoined === docSentence ? 'EQUAL' : 'DIFFER'}`);
// nul_offset doc line (Amendment 3 item 2)
const a3 = fl.find((l) => l.startsWith('2. **The doc line for `nul_offset`**'));
const nd = /`(\/\/\/[^`]*)`/.exec(a3)[1];
const ni = report('nul_offset doc line (Amendment 3 item 2)', at, nd);
console.log(`line after the nul_offset doc line: ${JSON.stringify(at[ni[0]])}`);
// arms holding the item 20 line: name the arm head preceding each
for (const n of w20a) { let j = n - 2; while (j > 0 && !/^\s*Self::/.test(at[j])) j--; console.log(`  item 20 line ${n} sits in arm: ${at[j].trim()}`); }
```
rc=0. Output:
```
impl comment (2.2): 1 exact line(s) at 213 | 179 bytes
item 20 line in attributes.rs: 7 exact line(s) at 218, 228, 262, 269, 284, 293, 305 | 90 bytes
item 20 line in skp.rs: 1 exact line(s) at 1898 | 90 bytes
17's added line: 1 exact line(s) at 235 | 103 bytes
16's arm comment (Amendment 1 item 5): 1 exact line(s) at 306 | 253 bytes
16's arm comment as first drafted in 2.2 (superseded): 0 exact line(s) at none | 172 bytes
X17 New block (4 lines) at skp.rs line 1898: EQUAL
X17 Old 'never an instruction' still in skp.rs: false
variant doc sentence at line 201: EQUAL
nul_offset doc line (Amendment 3 item 2): 1 exact line(s) at 208 | 111 bytes
line after the nul_offset doc line: "        nul_offset: Option<usize>,"
  item 20 line 218 sits in arm: Self::TooManyColumns { limit, saw } => {
  item 20 line 228 sits in arm: Self::ColumnUnknown {
  item 20 line 262 sits in arm: Self::ColumnIsGeometry { column } => {
  item 20 line 269 sits in arm: Self::ColumnIsIdentity { column, id_column } if column == id_column => {
  item 20 line 284 sits in arm: Self::ColumnDuplicated { column } => {
  item 20 line 293 sits in arm: Self::TypeNotAdmitted {
  item 20 line 305 sits in arm: Self::ColumnNameNotAddressable {
```
Script r-72-item20.mjs, whole:
```js
// Item 20's backticked span in ADV-2026-12-15-07 against the code's attribution line. Reads files only.
import fs from 'node:fs';
const O = 'D:/wt-data/gac10wire-gate-1218/r/';
const adv = fs.readFileSync(O + 'r-20-adv-1215-07.md', 'utf8').split('\n');
const l = adv.find((x) => x.startsWith('20. '));
const span = /`([^`]*)`/.exec(l)[1];
const at = fs.readFileSync(O + 'r-11-attributes.rs', 'utf8').split('\n');
const n = at.filter((x) => x.trim() === '// ' + span).length;
console.log(`item 20 span ${Buffer.byteLength(span)} bytes; attributes.rs lines equal to '// ' + span: ${n}`);
```
rc=0:
```
item 20 span 87 bytes; attributes.rs lines equal to '// ' + span: 7
```
Each comment checked for truth:
- The impl comment's phrase "arms marked AC10" matches the seven marked arms. The second identity arm is unmarked and keeps its text. True.
- The 16-arm comment is the form gate's own words; its premise rests on N-15, which passes in w-10 (line 377). True.
- The X17 New is true by ADV-2026-12-15-07 item 12.
- The untouched comments beside the changed strings stay true: the `ColumnUnknown` "superset" comment, `C-c`, the `ColumnIsGeometry` doc, the `ColumnIsIdentity` doc, and 12.1(e) and 12.1(f).

**Doc line against the struct doc:**
- `NotAddressableFact`'s doc, at HEAD in `engine/src/addressability.rs`, says in paraphrase: the byte offset of the first U+0000 in the bound name, where it carries one.
- The member's line adds "as the engine's fact gives it", and the value is `fact.nul_offset`, which is `bound.find('\0')`.
- They **agree**. The line sits directly above `nul_offset`.

## Check 5, Amendment 2 item 1
r-30-nulpatterns.txt was written with a quoted here-document, rc=0. It holds these spellings, one per line: `\0`, `\u{0}`, `\u{0000}`, `\x00`, `U+0000`, `\u0000`, `from_u32(0)`, `from(0u8)`.

`git grep -n -F -f r-30-nulpatterns.txt HEAD -- <the changed files>` gave rc=0, with 91 hits across the changed files, mostly lines that existed before the piece. The per-file count, by awk:
```
      8 engine/src/attributes.rs
     52 engine/tests/b1_projection_hostile_names.rs
      1 kernel/src/skp.rs
     21 kernel/tests/skp_projection.rs
      6 protocol/skp/SKP-V0.md
      3 protocol/skp/tests/data/v0-error-projection_column_name_not_addressable.json
```
To find the hits that are the piece's own lines, I ran r-87-nuladded.mjs, whole:
```js
// Lists every added line of the piece's diff that spells U+0000, by file. Reads files only.
import fs from 'node:fs';
const O = 'D:/wt-data/gac10wire-gate-1218/r/';
const pats = fs.readFileSync(O + 'r-30-nulpatterns.txt', 'utf8').split('\n').filter(Boolean);
const d = fs.readFileSync(O + 'r-07-diff.txt', 'utf8').split('\n');
let file = null, n = 0;
for (const l of d) {
  if (l.startsWith('+++ b/')) { file = l.slice(6); continue; }
  if (l.startsWith('+') && !l.startsWith('+++')) {
    if (pats.some((p) => l.includes(p))) { n++; console.log(`${file} | ${l.slice(1).trim()}`); }
  }
}
console.log(`added lines spelling U+0000: ${n}`);
const tests = d.filter((l) => l.startsWith('+') && /contains\(|\.find\(|== '\\0'|is_some_and/.test(l));
console.log(`added lines calling contains/find/is_some_and or comparing to a NUL char: ${tests.length}`);
for (const l of tests) console.log(`  ${l.slice(1).trim()}`);
```
rc=0:
```
engine/src/attributes.rs | /// The byte offset of the first U+0000 in the bound name, where it carries one, as the engine's fact gives it.
engine/src/attributes.rs | // Sentences 2 and 3 alone, or 1 and 3 alone, are not reached by the files the engine's tests write (N-15, the hostile_names_* tests): on those names the pinned DuckDB's Arrow export differs from DESCRIBE only at U+0000; see the G-AC10 wire form, §0.4.
engine/src/attributes.rs | "the field name “{}” contains a hidden null character (U+0000).",
engine/src/attributes.rs | built("nu\0l", Some("nu"), Some(2)),
engine/src/attributes.rs | "refused: the field name “nu\\u0000l” contains a hidden null character (U+0000). DuckDB recognizes the full name but reports it as “nu” in its Arrow output. The app cannot reliably select the intended field."
engine/src/attributes.rs | built("nu\0l", None, Some(2)),
engine/src/attributes.rs | "refused: the field name “nu\\u0000l” contains a hidden null character (U+0000). The app cannot reliably select the intended field."
kernel/tests/skp_projection.rs | name: "nu\0l",
kernel/tests/skp_projection.rs | vec!["nu\u{0}l".to_string()],
kernel/tests/skp_projection.rs | "refused: the field name “nu\\u0000l” contains a hidden null character (U+0000). DuckDB recognizes the full name but reports it as “nu” in its Arrow output. The app cannot reliably select the intended field.",
protocol/skp/tests/data/v0-error-projection_column_name_not_addressable.json | "message": "refused: the field name “nu\\u0000l” contains a hidden null character (U+0000). DuckDB recognizes the full name but reports it as “nu” in its Arrow output. The app cannot reliably select the intended field.",
added lines spelling U+0000: 11
added lines calling contains/find/is_some_and or comparing to a NUL char: 0
```
- **In so many words:** no line of the piece outside `not_addressable` tests a name for U+0000. The 11 added lines are doc comments, message text and test inputs. The `Display` arm decides sentence 1 on `nul_offset.is_some()`.
- `render_visible_escape` does test for U+0000, but only to render the name. It is in `addressability`, it existed before the piece, and no line of the piece adds it.
- The variant carries `column`, `detail`, `exported` and `nul_offset`. In `check_geometry_and_identity` they are built as `field.name().clone()` (the same bytes as the fact's `bound`), `fact.render()`, `fact.exported.clone()` and `fact.nul_offset`.
- Sentence 1 shows when `nul_offset` is `Some`, sentence 2 when `exported` is `Some`, and sentence 3 always.

## Check 6, the fixtures and §3.2's test
- **They parse.** All eight fixtures parse: my check 2 (a) ran `JSON.parse` on each and compared its `message`.
- **They equal the live message.** Each `message` equals New n, and so equals the kernel test's literal for that case. In w-11 the live comparison passes:
  - line 989 is `test every_live_projection_refusal_equals_its_committed_error_fixture ... ok`;
  - line 988 is X9's `... ok`.
- **What the test compares.** `SkpError`, in `protocol/skp/src/v0/error.rs`, derives `PartialEq` over `code`, `message` and `fields`, and `#[serde(deny_unknown_fields)]`. The test's first `assert_eq!(live, fixture, ...)` therefore compares the message.
- **It would fail if a fixture's message differed.** The ten mutation logs show it failing at that assertion with only the message differing.
- **Fields are unchanged.** The fixtures' `fields` lines are unchanged in the diff.

## Check 7, the mutations as recorded
- **No record comment at HEAD.** `grep -n "RECORDED MUTATION\|M-1[3-9]\|M-20\|mutation" r-07-diff.txt` gave rc=1, no hit. No record comment exists at HEAD, and the build commit message carries none. The record I read is the worker report's table (at 43243fa0) together with the logs; see finding D2.
- **The script.** I read the worker's script w-09-mut.mjs whole and did not run it.
  - It counts a run as FAILED AS PREDICTED only when the exit is non-zero and exactly one `test ... FAILED` line names the expected test. A compile error therefore cannot pass.
  - M-16 restores the Old format string with `{ column, detail, .. }` (Amendment 1 item 1).
  - M-16b replaces `if nul_offset.is_some() {` with `if true {`.
  - M-17b replaces `if !kept.is_empty() {` with `if true {`.
- **The base file matches HEAD.** `sha256sum` of the head blobs and of the worktree files gave rc=0:
```
e18b8803205d0d11c29ed90eebd87c63ac081d2a2f13caa2a7953474985cfe34 *D:/wt-data/gac10wire-gate-1218/r/r-11-attributes.rs
17c0f91a93965fdf929488669612a4845555fbfceb7881541515f25e9bba93aa *D:/wt-data/gac10wire-gate-1218/r/r-16-skp.rs
e18b8803205d0d11c29ed90eebd87c63ac081d2a2f13caa2a7953474985cfe34 *D:/wt/gac10wire/engine/src/attributes.rs
17c0f91a93965fdf929488669612a4845555fbfceb7881541515f25e9bba93aa *D:/wt/gac10wire/kernel/src/skp.rs
```
  These are the "before" and "after (SAME)" hashes in every mutation log, so each mutation was made against HEAD's bytes.
- **Assertion line numbers.** HEAD's assertion lines in the engine tests are 1113, 1117, 1121, 1138 and 1142 (r-44). In the kernel test, `assert_eq!(live, fixture, ...)` is at line 842.
- **The ten logs.** Whole lines quoted from each, with paraphrase in brackets. Each log was read whole:
```
M-13: run cargo test -p spatial-kernel --locked --test skp_projection every_live_projection_refusal_equals_its_committed_error_fixture
M-13: failing tests: test every_live_projection_refusal_equals_its_committed_error_fixture ... FAILED
M-13:   | assertion `left == right` failed: v0-error-projection_column_duplicated: the live refusal must equal the committed fixture
M-13: FAILED AS PREDICTED
rc=0
M-14: failing tests: test every_live_projection_refusal_equals_its_committed_error_fixture ... FAILED
M-14:   | assertion `left == right` failed: v0-error-projection_column_is_geometry: the live refusal must equal the committed fixture
M-14: FAILED AS PREDICTED
rc=0
M-15: failing tests: test every_live_projection_refusal_equals_its_committed_error_fixture ... FAILED
M-15:   | assertion `left == right` failed: v0-error-projection_column_is_identity: the live refusal must equal the committed fixture
M-15: FAILED AS PREDICTED
rc=0
M-16: failing tests: test every_live_projection_refusal_equals_its_committed_error_fixture ... FAILED
M-16:   | assertion `left == right` failed: v0-error-projection_column_name_not_addressable: the live refusal must equal the committed fixture
M-16: failing tests: test attributes::tests::the_not_addressable_message_shows_only_the_sentences_that_apply ... FAILED
M-16:   | assertion `left == right` failed
M-16: FAILED AS PREDICTED
rc=0
M-17: failing tests: test every_live_projection_refusal_equals_its_committed_error_fixture ... FAILED
M-17:   | assertion `left == right` failed: v0-error-projection_column_unknown: the live refusal must equal the committed fixture
M-17: failing tests: test attributes::tests::the_unknown_field_message_states_the_names_left_out_for_a_comma ... FAILED
M-17:   | assertion `left == right` failed
M-17: FAILED AS PREDICTED
rc=0
M-18: failing tests: test every_live_projection_refusal_equals_its_committed_error_fixture ... FAILED
M-18:   | assertion `left == right` failed: v0-error-projection_empty_list: the live refusal must equal the committed fixture
M-18: FAILED AS PREDICTED
rc=0
M-19: failing tests: test every_live_projection_refusal_equals_its_committed_error_fixture ... FAILED
M-19:   | assertion `left == right` failed: v0-error-projection_too_many_columns: the live refusal must equal the committed fixture
M-19: FAILED AS PREDICTED
rc=0
M-20: failing tests: test every_live_projection_refusal_equals_its_committed_error_fixture ... FAILED
M-20:   | assertion `left == right` failed: v0-error-projection_type_not_admitted: the live refusal must equal the committed fixture
M-20: FAILED AS PREDICTED
rc=0
M-16b: failing tests: test attributes::tests::the_not_addressable_message_shows_only_the_sentences_that_apply ... FAILED
M-16b:   |   left: "refused: the field name “abc” contains a hidden null character (U+0000). DuckDB recognizes the full name but reports it as “ab” in its Arrow output. The app cannot reliably select the intended field."
M-16b: FAILED AS PREDICTED
rc=0
M-17b: failing tests: test attributes::tests::the_unknown_field_message_states_the_names_left_out_for_a_comma ... FAILED
M-17b:   |   left: "refused: this dataset has no field named “nope”. Available fields: . Not listed: 1 field name(s) containing a comma."
M-17b: FAILED AS PREDICTED
rc=0
```
  - [Paraphrase.] Every kernel panic names `kernel/tests/skp_projection.rs` at line 842, the `live == fixture` assertion.
  - The engine panics name `engine/src/attributes.rs` lines 1094 (M-16), 1133 (M-17), 1121 (M-16b) and 1142 (M-17b). M-16 and M-17 count lines in the mutated file, where the shorter Old arm shifts lines up by 19 and 6. M-16b and M-17b keep the line count, so 1121 and 1142 are HEAD's third assertion of the 16 test and second assertion of the 17 test. Those are the arms the mutations break.
  - Each record names the test and the assertion that failed, and each log ends `rc=0` after FAILED AS PREDICTED. Result: 10 of 10. No `verify-mutation` run is claimed, so §8 item 8 is not touched.

## Check 8, clippy by ADV-2026-12-18-01's reading
Script r-50-clippy.mjs, whole. The run I quote is r-85-clippy-b.mjs. r-85 was made from r-50 by one `sed` that changes only the `key:` template from `${file}:${line}:${col}` to `${file} line ${line} col ${col}`; that `sed` and the r-85 run each gave rc=0.
```js
// Reviewer's clippy reading by ADV-2026-12-18-01 (form Amendment 4 item 1). Reads four logs, prints.
import fs from 'node:fs';
const W = 'D:/wt-data/gac10wire-build-1217/w/';
const logs = {
  base_deny: 'w-02-base-clippy.log',
  base_nodeny: 'w-03-base-clippy-nodeny.log',
  head_deny: 'w-13-head-clippy.log',
  head_nodeny: 'w-14-head-clippy-nodeny.log',
};
const changed = new Set(['engine/src/attributes.rs', 'engine/tests/b1_projection_hostile_names.rs', 'kernel/src/skp.rs', 'kernel/tests/skp_projection.rs', 'protocol/skp/SKP-V0.md']);
function findings(name) {
  const ls = fs.readFileSync(W + logs[name], 'utf8').split(/\r?\n/);
  const out = [];
  for (let i = 0; i < ls.length; i++) {
    const m = /^(warning|error): (.*)$/.exec(ls[i]);
    if (!m) continue;
    const arrow = /^\s*--> (\S+):(\d+):(\d+)$/.exec(ls[i + 1] || '');
    if (!arrow) continue; // summary lines carry no location
    let lint = null;
    for (let j = i + 2; j < Math.min(ls.length, i + 40); j++) {
      const u = /index\.html#([a-z_]+)/.exec(ls[j]);
      if (u) { lint = u[1]; break; }
      if (/^(warning|error): /.test(ls[j])) break;
    }
    const file = arrow[1].replace(/\\/g, '/');
    out.push({ lint, file, line: arrow[2], col: arrow[3], text: m[2], key: `${lint} | ${file}:${arrow[2]}:${arrow[3]} | ${m[2]}` });
  }
  return out;
}
const F = Object.fromEntries(Object.keys(logs).map((k) => [k, findings(k)]));
for (const k of Object.keys(logs)) {
  console.log(`== ${k} (${logs[k]}): ${F[k].length} finding(s)`);
  for (const f of F[k]) console.log(`  ${f.key}`);
}
const baseUnion = new Set([...F.base_deny, ...F.base_nodeny].map((f) => f.key));
let notInBase = 0;
for (const k of ['head_deny', 'head_nodeny']) for (const f of F[k]) if (!baseUnion.has(f.key)) { notInBase++; console.log(`NOT IN BASE (${k}): ${f.key}`); }
console.log(`head findings not in either base log: ${notInBase}`);
const setOf = (a) => new Set(a.map((f) => f.key));
const bn = setOf(F.base_nodeny), hn = setOf(F.head_nodeny);
const same = bn.size === hn.size && [...bn].every((x) => hn.has(x));
console.log(`nodeny base set == nodeny head set: ${same} (base ${bn.size}, head ${hn.size})`);
const dupes = (a) => a.length - setOf(a).size;
console.log(`duplicate keys: base_nodeny ${dupes(F.base_nodeny)}, head_nodeny ${dupes(F.head_nodeny)}`);
const inChanged = [...new Set([...F.base_deny, ...F.base_nodeny].filter((f) => changed.has(f.file)).map((f) => f.key))];
console.log(`base findings in a file the piece changes: ${inChanged.length}`);
for (const k of inChanged) console.log(`  ${k}`);
const headDenyNotInBaseDeny = F.head_deny.filter((f) => !setOf(F.base_deny).has(f.key));
console.log(`head -D findings not in base -D log: ${headDenyNotInBaseDeny.length}`);
for (const f of headDenyNotInBaseDeny) console.log(`  ${f.key} | in base nodeny: ${bn.has(f.key)}`);
```
Output, without the two duplicate 13-line listings (they are identical to the 13 below):
```
== base_deny (w-02-base-clippy.log): 2 finding(s)
  manual_range_contains | renderer/src/canonical.rs line 303 col 20 | manual `!Range::contains` implementation
  doc_lazy_continuation | renderer/src/style.rs line 10 col 5 | doc list item without indentation
== base_nodeny (w-03-base-clippy-nodeny.log): 13 finding(s)
  manual_range_contains | renderer/src/canonical.rs line 303 col 20 | manual `!Range::contains` implementation
  doc_lazy_continuation | renderer/src/style.rs line 10 col 5 | doc list item without indentation
  enum_variant_names | engine/src/app_dirs.rs line 39 col 5 | variant name ends with the enum's name
  type_complexity | engine/src/dataset.rs line 2269 col 6 | very complex type used. Consider factoring parts into `type` definitions
  single_element_loop | engine/tests/lod_tier_builder.rs line 1929 col 5 | for loop over a single element
  ptr_arg | kernel/src/permission/boundary.rs line 536 col 26 | writing `&PathBuf` instead of `&Path` involves a new object where a slice will do
  needless_borrow | kernel/src/publish/mod.rs line 856 col 67 | this expression creates a reference which is immediately dereferenced by the compiler
  type_complexity | kernel/src/skp.rs line 277 col 10 | very complex type used. Consider factoring parts into `type` definitions
  type_complexity | kernel/src/skp.rs line 1085 col 23 | very complex type used. Consider factoring parts into `type` definitions
  type_complexity | kernel/src/lib.rs line 439 col 10 | very complex type used. Consider factoring parts into `type` definitions
  type_complexity | kernel/src/lib.rs line 514 col 10 | very complex type used. Consider factoring parts into `type` definitions
  needless_borrows_for_generic_args | kernel/tests/partitioned_refusal_offers_no_declaration.rs line 53 col 22 | the borrowed expression implements the required traits
  manual_is_multiple_of | kernel/src/bin/publish-bundle.rs line 149 col 12 | manual implementation of `.is_multiple_of()`
== head_deny (w-13-head-clippy.log): 4 finding(s)
  manual_range_contains | renderer/src/canonical.rs line 303 col 20 | manual `!Range::contains` implementation
  doc_lazy_continuation | renderer/src/style.rs line 10 col 5 | doc list item without indentation
  enum_variant_names | engine/src/app_dirs.rs line 39 col 5 | variant name ends with the enum's name
  type_complexity | engine/src/dataset.rs line 2269 col 6 | very complex type used. Consider factoring parts into `type` definitions
head findings not in either base log: 0
nodeny base set == nodeny head set: true (base 13, head 13)
duplicate keys: base_nodeny 0, head_nodeny 0
base findings in a file the piece changes: 2
  type_complexity | kernel/src/skp.rs line 277 col 10 | very complex type used. Consider factoring parts into `type` definitions
  type_complexity | kernel/src/skp.rs line 1085 col 23 | very complex type used. Consider factoring parts into `type` definitions
head -D findings not in base -D log: 2
  enum_variant_names | engine/src/app_dirs.rs line 39 col 5 | variant name ends with the enum's name | in base nodeny: true
  type_complexity | engine/src/dataset.rs line 2269 col 6 | very complex type used. Consider factoring parts into `type` definitions | in base nodeny: true
```
`diff w-03 w-14` gave rc=1. The only differences are the order of two kernel findings' blocks and the "Finished" time.

w-15-cmp.out, whole:
```
head findings 4+13; base 2+13; not-in-base 0; nodeny base==head true
```
My counts match: 2+13 at the base, 4+13 at the head, 0 not in either base log, and the two no-deny sets equal.

- **The reading holds.** By ADV-2026-12-18-01's reading, as named in Amendment 4 item 1:
  - every finding in either head log stands in at least one of the two base logs, by lint, file and text;
  - the two runs without `-D warnings` hold the same 13 findings.
- **The -D head run stops early.** The head run with `-D warnings` stopped at spatial-renderer and spatial-engine (lib), so it never linted spatial-kernel. The kernel is covered only by the no-deny pair, which is what the reading uses.
- **Base findings in a changed file: yes, two.** Both are `type_complexity` in `kernel/src/skp.rs`, at lines 277 and 1085.
  - They are at the same place and text in base and head, above the piece's two hunks in that file (the hunks begin at 1895 and 1987), and they are not this piece's work.
  - Amendment 4 item 1's "neither is in a file the piece changes" speaks of the two engine findings only. For those it is true (`engine/src/app_dirs.rs`, `engine/src/dataset.rs`).

## Check 9, the worker's other runs
Tails, rc=0:
```
w-10-engine-test.log last: rc=0
w-11-kernel-test.log last: rc=0
w-12-skp-test.log last: rc=0
```
Counts, rc=0:
```
w-11 ok lines: 72
w-10 ok lines: 63
w-12 ok lines: 4
w-31 lines matching rc: 0
w-32 lines matching rc: 0
```
- No log has a `test result:` line other than ok, and no log has a FAILED or panicked line (count 0 in each).
- **verify-cites.** w-31-cites.log holds **no** exit-code line. Its last line, whole:
```
verify:cites PASS — every rooted (in-tree) path:line reference across 5744 file(s) resolves. (308 loose reference(s) advised above.)
```
  In `scripts/plan/verify-cites.mjs` at 1e9180f1, `main()` prints that PASS line only on the path that sets no `process.exitCode` (read in lines 540 to 580). So exit 0 can be inferred, but it was not printed. See finding D4.
- **verify-quotes.** The last lines of w-32-quotes.log, in paraphrase: two hash-baselined advisory entries in `governance/forms/engine/LOD-PREREGISTRATION.md`, then this last line, whole:
```
verify:quotes PASS — 422 checked, 390 verified, 30 baselined, 2 advisory, 0 baseline entry errors, 0 hash-reference errors (2 hash-baselined), 0 hash-baseline entry errors, 987 ruling cites resolved, 0 ruling-cite errors.
```
  The report declares the missing exit code as a departure.
- **Timing.** The test logs carry no commit id. Their mtimes (2026-12-18 00:04 to 00:46 +01:00) fall after the commit (2026-12-17 23:36:05 +01:00) and before the mutation runs, whose before-hashes equal HEAD's blobs. I did not read the PR's CI, because gh is outside my limits; §9.5's green-CI condition is the custodian's to confirm.

## Check 10, in so many words (§9.3)
- **Codes, keys, order and place: unchanged.**
  - The codes and the `fields` keys and values are unchanged: in `projection_error_of` only two patterns gain `..`, and no fixture's `fields` line changes.
  - The order of the checks is unchanged: count, then names, then name, geometry, identity, duplicate, type. `admit_projection`, `check_geometry_and_identity`'s body before the variant and `type_check` are outside the hunks.
  - The place of the checks before any lease or mint is unchanged: `build_viewport_query` is untouched, and the K-2, N-4 and K-5 tests pass in w-11.
- **Detail shown: yes.**
  - `frontends/shell/src/console/ConsolePanel.tsx` renders `<RefusalBlock refusal={formatRefusal(vm.refusal)} ...>`.
  - `RefusalBlock` (`frontends/shell/src/admission/RefusalBlock.tsx`) renders every `[key, value]` of `refusal.fields` as `dt` and `dd`, `detail` included.
  - `surfaceRegistry.ts` has the class-A `viewport_query` row.
  - This is OP-1. It goes to the advisor, and I propose nothing. The piece does not change it; there is no diff under `frontends/`.
- **The §3.3 note** checked by script. r-64-note.mjs, whole:
```js
// Compares the SKP-V0.md dated note at head with the form's section 3.3 template, date slot filled. Reads files only.
import fs from 'node:fs';
const O = 'D:/wt-data/gac10wire-gate-1218/r/';
const form = fs.readFileSync(O + 'r-01-form.md', 'utf8').split('\n');
const doc = fs.readFileSync(O + 'r-65-skpv0.md', 'utf8').split('\n');
const tpl = form.find((l) => l.startsWith('  > **Dated note (<the build commit')).slice(2);
const note = doc.filter((l) => l.startsWith('> **Dated note (2026-12-17; no literal change).**'));
console.log(`notes found: ${note.length}`);
const want = tpl.replace('<the build commit\'s date, date -u +%F>', '2026-12-17');
console.log(`${note[0] === want ? 'EQUAL' : 'DIFFER'} note ${Buffer.byteLength(note[0])} bytes vs template ${Buffer.byteLength(want)} bytes`);
```
  rc=0:
```
notes found: 1
EQUAL note 646 bytes vs template 646 bytes
```
  The commit is 2026-12-17T22:36:05Z, so the date 2026-12-17 is right. SKP-V0.md §4 item 13 says, in paraphrase, that any field change is a new version string. No field of `SkpError` changes and `protocol/skp/src` is untouched, so "no new version" holds from the document's own words.

## Check 11, the three rules
r-60-rules.mjs, whole:
```js
// Compares the form's section 10 fenced block with lines 20 to 22 of the filed message. Reads files only.
import fs from 'node:fs';
const O = 'D:/wt-data/gac10wire-gate-1218/r/';
const msg = fs.readFileSync(O + 'r-61-message.md', 'utf8').split('\n');
const form = fs.readFileSync(O + 'r-01-form.md', 'utf8').split('\n');
const s10 = form.findIndex((l) => l.startsWith('## §10 The three rules'));
const open = form.findIndex((l, i) => i > s10 && l === '```text');
const close = form.findIndex((l, i) => i > open && l === '```');
const block = form.slice(open + 1, close);
const src = msg.slice(19, 22);
console.log(`form section 10 heading at line ${s10 + 1}; fenced block lines ${open + 2}..${close}`);
for (let k = 0; k < 3; k++) console.log(`${block[k] === src[k] ? 'EQUAL' : 'DIFFER'} rule ${k + 1}: form ${Buffer.byteLength(block[k] ?? '')} bytes, message line ${20 + k} ${Buffer.byteLength(src[k] ?? '')} bytes`);
console.log(`block line count ${block.length}`);
```
Exporting the message at R gave rc=0, and the script run gave rc=0:
```
form section 10 heading at line 654; fenced block lines 659..661
EQUAL rule 1: form 98 bytes, message line 20 98 bytes
EQUAL rule 2: form 53 bytes, message line 21 53 bytes
EQUAL rule 3: form 37 bytes, message line 22 37 bytes
block line count 3
```
- Rule 1: **kept**. No operation, button or count changes, and nothing under `frontends/` changes.
- Rule 2: **kept**. No scroll handler or control changes.
- Rule 3: **kept**. No tool or camera code changes, and the refusals stay synchronous and before any mint.

## Check 12, posture
- **(a) docs/09: changes nothing.**
  - No capability grant, threat surface or telemetry changes.
  - Names already stood in these messages.
  - 16 and 17 keep `render_visible_escape`.
  - 13, 14, 15 and 20 print `column` raw, as before. No U+0000 name reaches them, because `check_geometry_and_identity` refuses such a name as 16 first, and 15's pass-1 case is the literal `id`.
- **(b) Data-plane admission (ADR-019, ADR-020): changes nothing.** `protocol/data-plane/` has an empty diff, and the projection checks still precede the mint (`build_viewport_query` is unchanged).
- **(c) What the page may call: changes nothing.** The diff holds no file under `frontends/shell/src-tauri/` or `capabilities/`: the grep over `git diff --name-only BASE...HEAD` gave rc=1, no match.
- **(d) Integration binaries: the change reaches them, as Amendment 1 item 4 predicts.**
  - It reaches the shell app, `frontends/shell/src-tauri`: its `commands.rs` names `viewport_query`, and the engine and kernel crates are compiled into it.
  - It reaches the engine and kernel cargo integration-test binaries, including `b1_projection_hostile_names` and `skp_projection`, which the piece changes.
  - `kernel/src/bin/publish-bundle.rs` links the changed crates, but publish renders through `From<ProjectionError> for EngineError`. Only that impl's patterns change, so its texts do not.

## Findings
**Correctness:** none.

**Evidence:** none. The tests, the mutations, the byte check and clippy are all supported by the logs and my own recomputation.

**Documentation.** None of these blocks. Each must be fixed before the merge, with no re-gate.
- **D1. A test doc comment in the diff.** It is not the human's wording.
  - Where: `kernel/tests/skp_projection.rs`, the doc of `every_live_projection_refusal_equals_its_committed_error_fixture`, the phrase "(X9, above, compares the key sets only)".
  - Why it is wrong: X9 (`every_projection_refusal_matches_its_committed_error_fixture_shape`) also asserts `err.code == fixture_code`.
  - Replace with: `(X9, above, compares the code and the key set of `fields` only)`.
  - Clause check: X9 asserts `code` (✓) and the `fields` key set (✓). It compares no message and no field value (✓ "only"); its remaining assertion is on the hostile fixture file's hash, not on the refusal.
  - The worker applies these words with no re-gate, and the PR body lists them.
- **D2. The mutation record.** No `RECORDED MUTATION` comment was added at HEAD; the file's own convention puts one above X9. The commit message carries none either.
  - The tracked record is the worker report on main at 43243fa0. I could not read the PR body.
  - If the PR body does not already carry it, add these words: `Mutations M-13 to M-20, M-16b and M-17b were observed at 1e9180f1 and are recorded in state/consults/gates/2026-12-17-strings-g-ac10-wire-refusals-13-to-20-build-worker-report.md (main at 43243fa0), section "Mutations at 1e9180f1"; no verify-mutation run was made.`
- **D3. A hash in the worker's report.** This is a record on main, not in the PR, and is for the custodian. Proposed correction:
  - The defect: the report's departure 3 gives sha256 455c6bca8fae3d617eaaa7946f8758eb01d213215311a048b7351986734c60a8 "over the line with its LF". That hash is over the doc line's text without its eight-space indent.
  - The corrected reference: the whole line 208 of `engine/src/attributes.rs` at 1e9180f1, with LF, is sha256 b005eff97c69e09401102713ba15ef659d1108f9d8802e066d048cd24fdc88c3. 1e9180f1 is a branch commit, so the pin needs a commit on main once the piece merges.
  - The proof is r-81-hashvariants.out. Script r-80-hashvariants.mjs, whole:
```js
// Hashes line 208 of attributes.rs at head in several byte forms, to resolve the worker's stated hash. Reads files only.
import fs from 'node:fs';
import { createHash } from 'node:crypto';
const l = fs.readFileSync('D:/wt-data/gac10wire-gate-1218/r/r-11-attributes.rs', 'utf8').split('\n')[207];
const h = (s) => createHash('sha256').update(Buffer.from(s, 'utf8')).digest('hex');
const forms = { 'line+LF': l + '\n', 'line': l, 'line+CRLF': l + '\r\n', 'trimmed': l.trim(), 'trimmed+LF': l.trim() + '\n', 'from ///': l.slice(l.indexOf('///')), 'from ///+LF': l.slice(l.indexOf('///')) + '\n' };
for (const [k, v] of Object.entries(forms)) console.log(`${k}: ${h(v)}`);
console.log('worker stated: 455c6bca8fae3d617eaaa7946f8758eb01d213215311a048b7351986734c60a8');
```
  rc=0:
```
line+LF: b005eff97c69e09401102713ba15ef659d1108f9d8802e066d048cd24fdc88c3
line: 5c4f152653dd6756752c681353306a78322656b847c21831fcb2f3ac7b98b4b0
line+CRLF: e58ace0993664cce6c9875f2182afb7c8f3ce9b47ccb0e916b6e655b745015fa
trimmed: d683149d9a6894b8bc1d13f1ba16bc4e2c70e6e7703c220b107da88c381021f4
trimmed+LF: 455c6bca8fae3d617eaaa7946f8758eb01d213215311a048b7351986734c60a8
from ///: d683149d9a6894b8bc1d13f1ba16bc4e2c70e6e7703c220b107da88c381021f4
from ///+LF: 455c6bca8fae3d617eaaa7946f8758eb01d213215311a048b7351986734c60a8
worker stated: 455c6bca8fae3d617eaaa7946f8758eb01d213215311a048b7351986734c60a8
```
  Also from `sha256sum` (r-79), rc=0:
```
b005eff97c69e09401102713ba15ef659d1108f9d8802e066d048cd24fdc88c3 *-
```
- **D4. The worker's verify-cites claim.** This is a record, for the custodian.
  - The report says "verify-cites printed rc=0 (w-31-cites.log)", but the log holds no exit-code line.
  - Corrected words: `verify-cites ended with its PASS line (w-31-cites.log); the log holds no exit-code line, and in scripts/plan/verify-cites.mjs at 1e9180f1 that line prints only on the path that sets no failing exit code.`

**Out of scope, not a finding:** the `ProjectionError` enum doc still says "six new `skp.projection_*` wire codes". That text was there before the piece and is untouched.

## Files read
**Records at R:**
- the form, whole;
- block (iii): lines 56 and 80 to 97 printed, and the whole file through my script;
- the design-direction message: lines 20 to 22 only;
- ADV-2026-12-15-07, whole;
- ADV-2026-12-17-55, -58 and -59 and ADV-2026-12-18-01: each from line 7 to its end, the ruling's body (the filing header lines 1 to 6 were not read).

**The worker's report** at 43243fa0, whole.

**Worker folder:**
- w-02, w-03, w-13, w-20 to w-29, w-30, w-15-cmp.out and w-09-mut.mjs, whole;
- w-14, by diff against w-03;
- w-10, w-11 and w-12: heads, tails and greps;
- w-31 and w-32: tails and greps;
- a stat listing of the folder.

**Code at HEAD:**
- `engine/src/attributes.rs`: lines 60 to 658 and the two new tests, through greps and scripts;
- `engine/src/addressability.rs`, whole;
- `engine/src/stream.rs`: lines 985 to 1005 and 1424 to 1460;
- `engine/src/dataset.rs`: lines 1150 to 1230;
- `kernel/src/skp.rs`: lines 1880 to 2040;
- `kernel/tests/skp_projection.rs`: lines 580 to 600, 685 to 710 and 840 to 850, plus the new function through my script;
- `protocol/skp/src/v0/error.rs`, around `SkpError`;
- `protocol/skp/src/v0/commands.rs`, by grep;
- `engine/tests/large_utf8_and_utf8_view_admission.rs`, by ls-tree and grep;
- `frontends/shell/src/admission/RefusalBlock.tsx`, whole;
- `frontends/shell/src/console/ConsolePanel.tsx`, `surfaceRegistry.ts` and `frontends/shell/src/admission/formatRefusal.ts`, by grep;
- `frontends/shell/src` (non-test files), by grep for `detail`;
- `protocol/skp/SKP-V0.md`: lines 242 to 250 and 312 to 318, and the note;
- `scripts/plan/verify-cites.mjs`: lines 540 to 580;
- `scripts/plan/verify-quotes.mjs`, by grep;
- the whole diff BASE...HEAD and the build commit message.

REPORT PATH: state/consults/gates/2026-12-18-strings-g-ac10-wire-refusals-13-to-20-build-reviewer.md

No call was refused.
