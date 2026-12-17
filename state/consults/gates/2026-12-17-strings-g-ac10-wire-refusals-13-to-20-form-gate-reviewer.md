VERDICT: FAIL — the G-AC10 wire form at c943ade8 (main @ c943ade863a73eb2f14e8adc8f27a17c46036cde; records at main @ 674b0696f9a401f656d56b83b336b6790d95e9ec); form equals draft yes; Olds found 9 of 9; News equal 8 of 8; clauses hold 19 of 19; 16 settled holds; rulings carried departures 1; design claims not; tests buildable yes; named tests exist 14 of 15; fixtures and note agree; ceiling fits; rules equal, untouched; OP-1 as stated; posture (a) changes nothing (b) changes nothing (c) changes nothing (d) reaches

The gate fails on one finding, E-1: the mutation M-16 cannot be run as the form writes it. The fix is Amendment 1 item 1 below. The form is the architect's wording, not the human's, so under AUTONOMY §31 the worker can apply those words without a re-gate. Separately, the advisor has to hear the reading of ADV-2026-12-15-07 item 9 (finding A-1) before the build starts.

## Check 1. The form equals the draft

Commands, every exit code 0:
- `mkdir -p D:/wt-data/gac10w-formgate-1217/r`
- `git -C D:/wt/read-main-1217c show <F>:governance/forms/protocol/G-AC10-WIRE-REFUSALS-13-TO-20-PREREGISTRATION.md > r-01-form.md`. Size: 685 lines, 44832 bytes.
- `git show <Z>:state/drafts/2026-12-17-g-ac10-wire-refusals-13-to-20-form-architect-draft.md > r-02-draft.md`. Size: 744 lines, 49365 bytes. The markers `=== FORM BEGINS ===` and `=== FORM ENDS ===` each occur once.
- `node r-05-check1.mjs > r-05-check1.log`

```js
import fs from 'node:fs';
import crypto from 'node:crypto';
const R = 'D:/wt-data/gac10w-formgate-1217/r/';
const form = fs.readFileSync(R + 'r-01-form.md');
const draft = fs.readFileSync(R + 'r-02-draft.md');
const s = draft.toString('utf8');
const b = '=== FORM BEGINS ===\n';
const e = '\n=== FORM ENDS ===\n';
const i = s.indexOf(b); const j = s.indexOf(e);
if (i < 0 || j < 0 || s.indexOf(b, i + 1) >= 0 || s.indexOf(e, j + 1) >= 0) { console.log('MARKERS NOT UNIQUE'); process.exit(2); }
const between = Buffer.from(s.slice(i + b.length, j + 1), 'utf8');
const h = (x) => crypto.createHash('sha256').update(x).digest('hex');
console.log('form bytes', form.length, 'sha256', h(form));
console.log('between bytes', between.length, 'sha256', h(between));
console.log('CR in form', form.includes(13), 'CR in draft', draft.includes(13));
console.log(Buffer.compare(form, between) === 0 ? 'EQUAL' : 'DIFFER');
```
```text
form bytes 44832 sha256 d5bdfc72c05f8aa27d375df90543f0cf99abb38f3caa7e5fad71ba650a3eacf9
between bytes 44832 sha256 d5bdfc72c05f8aa27d375df90543f0cf99abb38f3caa7e5fad71ba650a3eacf9
CR in form false CR in draft false
EQUAL
```

The form says it was read at 85f2124d. Between 85f2124d and F, `git log` (exit 0) shows two docs commits, and `git diff --stat 85f2124d F -- engine kernel protocol frontends` (exit 0) is empty. From F to Z, `git diff --stat` (exit 0) touches records only. `git diff --quiet F Z -- <form> engine kernel protocol frontends` returned exit 0, so neither the form nor the code changed.

## Check 2. The Olds, and the span check recomputed

`node r-07-check2.mjs > r-07-check2.log`, exit 0.
```js
// Read only. Recomputes the span check at F with an independent extraction.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
const F = 'c943ade863a73eb2f14e8adc8f27a17c46036cde';
const g = (...a) => execFileSync('git', ['-C', 'D:/wt/read-main-1217c', ...a], { encoding: 'utf8', maxBuffer: 1 << 28 });
const form = fs.readFileSync('D:/wt-data/gac10w-formgate-1217/r/r-01-form.md', 'utf8').split('\n');
const olds = [];
for (let i = 0; i < form.length; i++) {
  if (form[i].trim() !== '```text') continue;
  let k = i + 1; while (form[k].trim() !== '```') k++;
  let p = i - 1; while (form[p].trim() === '') p--;
  const intro = form[p];
  if (/Old/.test(intro)) {
    const ind = form[i].indexOf('`');
    const body = form.slice(i + 1, k).map((x) => x.slice(ind)).join('\n') + '\n';
    const file = /kernel\/src\/skp\.rs|ProjectionEmptyList|X17/.test(intro) ? 'kernel/src/skp.rs' : 'engine/src/attributes.rs';
    olds.push({ line: p + 1, intro: intro.slice(0, 70), file, body });
  }
  i = k;
}
console.log('Old blocks: ' + olds.length);
const tracked = g('ls-tree', '-r', '--name-only', F).split('\n').filter(Boolean)
  .filter((p) => !/^(state|governance|site|spikes)\//.test(p) && !/node_modules|\/target\//.test(p));
const cache = new Map();
const blob = (p) => { if (!cache.has(p)) { try { cache.set(p, g('show', F + ':' + p)); } catch { cache.set(p, ''); } } return cache.get(p); };
let allOk = true;
for (const o of olds) {
  const src = blob(o.file);
  const n = src.split(o.body).length - 1;
  const lines = o.body.split('\n').map((x) => x.trim()).filter((x) => x.length > 25);
  const elsewhere = new Set();
  for (const l of lines) {
    const hits = tracked.filter((p) => p !== o.file && /\.(rs|ts|tsx|md|json|mjs|js|toml)$/.test(p) && blob(p).includes(l));
    hits.forEach((h) => elsewhere.add(h + ' <- ' + l.slice(0, 50)));
  }
  const ok = n === 1;
  if (!ok) allOk = false;
  console.log(`form line ${o.line} [${o.file}] found whole ${n} time(s); long lines elsewhere: ${elsewhere.size ? [...elsewhere].join(' | ') : 'none'}`);
}
console.log(allOk ? 'ALL FOUND ONCE' : 'NOT ALL FOUND ONCE');
```
```text
Old blocks: 9
form line 67 [engine/src/attributes.rs] found whole 1 time(s); long lines elsewhere: none
form line 87 [engine/src/attributes.rs] found whole 1 time(s); long lines elsewhere: none
form line 105 [engine/src/attributes.rs] found whole 1 time(s); long lines elsewhere: protocol/skp/tests/data/v0-error-projection_column_is_identity.json <- `id`, and a second identity-shaped column is two n
form line 125 [engine/src/attributes.rs] found whole 1 time(s); long lines elsewhere: engine/src/error.rs <- crate::addressability::render_visible_escape(colum | engine/src/predicate.rs <- crate::addressability::render_visible_escape(colum
form line 164 [engine/src/attributes.rs] found whole 1 time(s); long lines elsewhere: none
form line 198 [kernel/src/skp.rs] found whole 1 time(s); long lines elsewhere: protocol/skp/tests/data/v0-error-projection_empty_list.json <- no-projection value is `columns: null`",
form line 212 [engine/src/attributes.rs] found whole 1 time(s); long lines elsewhere: none
form line 231 [engine/src/attributes.rs] found whole 1 time(s); long lines elsewhere: none
form line 362 [kernel/src/skp.rs] found whole 1 time(s); long lines elsewhere: none
ALL FOUND ONCE
```
- **The lines found elsewhere are expected.** Two are the committed fixtures, which carry the Old messages. The third is the generic line `render_visible_escape(column)`.
- **My result agrees with the custodian's "RESULT: clean".**
- **`ColumnNameNotAddressable` sites.** `git grep` at F (exit 0) finds it outside the four excluded folders in exactly the six files §0.3 names. Every construction or pattern site is one the form plans to change, or one that already ends in `..`:
  - `engine/src/attributes.rs`: the `Display` arm, the `From` arm and the construction in `check_geometry_and_identity`.
  - `engine/tests/b1_projection_hostile_names.rs`: N-1a's pattern has no `..`. The other two patterns already have `..`.
  - `kernel/src/skp.rs`: `projection_error_of`.
  - The other three files mention it in comments or docs only.

## Check 3. The News, the preamble, the advisor's sentence and the attribution

`node r-11-check3.mjs > r-11-check3.log`, exit 0.
```js
// Read only. Compares the form's quoted News, preamble, advisor sentence and attribution with their sources.
import fs from 'node:fs';
const R = 'D:/wt-data/gac10w-formgate-1217/r/';
const form = fs.readFileSync(R + 'r-01-form.md', 'utf8').split('\n');
const b3 = fs.readFileSync(R + 'r-04-blockiii.md', 'utf8').split('\n');
const adv = fs.readFileSync(R + 'r-10-adv1507.md', 'utf8').split('\n');
const fenceAfter = (re) => {
  const i = form.findIndex((l) => re.test(l));
  if (i < 0) return null;
  let j = i + 1; while (form[j].trim() !== '```text') j++;
  let k = j + 1; while (form[k].trim() !== '```') k++;
  const ind = form[j].indexOf('`');
  return { at: i + 1, text: form.slice(j + 1, k).map((x) => x.slice(ind)).join('\n') };
};
const names = (s) => [...s].filter((c) => c.codePointAt(0) > 0x7f).map((c) => 'U+' + c.codePointAt(0).toString(16).toUpperCase().padStart(4, '0'));
let eq = 0;
for (let n = 13; n <= 20; n++) {
  const f = fenceAfter(new RegExp('^- New ' + n + ', verbatim from block \\(iii\\)\'s line ' + (56 + 2 * n) + ':'));
  const src = b3[56 + 2 * n - 1];
  const same = f && f.text === src;
  if (same) eq++;
  console.log(`New ${n}: form line ${f && f.at}, source line ${56 + 2 * n}, form bytes ${f ? Buffer.byteLength(f.text) : '-'}, source bytes ${Buffer.byteLength(src)}: ${same ? 'EQUAL' : 'DIFFER'}; code points above U+007F: ${names(src).join(' ') || 'none'}`);
}
console.log('News equal: ' + eq + ' of 8');
const pre = fenceAfter(/^- The human's preamble on the AC10 line, verbatim from block \(iii\)'s line 56:/);
console.log('Preamble: ' + (pre.text === b3[55] ? 'EQUAL' : 'DIFFER') + ' (' + Buffer.byteLength(pre.text) + ' vs ' + Buffer.byteLength(b3[55]) + '); above U+007F: ' + (names(b3[55]).join(' ') || 'none'));
const as = fenceAfter(/^  Verbatim from that ruling's fenced line under item 10:/) || fenceAfter(/Verbatim from that ruling's fenced line under item 10:/);
const i10 = adv.findIndex((l) => /^10\. \*\*Point 6/.test(l));
let a = i10 + 1; while (adv[a] !== '```') a++;
const advLine = adv[a + 1];
console.log('Advisor sentence: ' + (as && as.text === advLine ? 'EQUAL' : 'DIFFER') + ' (' + (as && Buffer.byteLength(as.text)) + ' vs ' + Buffer.byteLength(advLine) + '); above U+007F: ' + (names(advLine).join(' ') || 'none'));
const i20 = adv.find((l) => /^20\. /.test(l));
const w20 = i20.slice(i20.indexOf('`') + 1, i20.lastIndexOf('`'));
const formAttr = form.filter((l) => l.includes("the human's own wording at their sitting"));
for (const l of formAttr) {
  const m = l.match(/\/\/ (the human's own wording at their sitting[^`]*?)(`|$)/);
  console.log('Attribution in form: ' + (m ? (m[1] === w20 ? 'EQUAL to item 20' : 'DIFFER: ' + JSON.stringify(m[1])) : 'no comment form on this line') );
}
console.log('item 20 words bytes ' + Buffer.byteLength(w20) + '; above U+007F: ' + (names(w20).join(' ') || 'none'));
```
```text
New 13: form line 78, source line 82, form bytes 82, source bytes 82: EQUAL; code points above U+007F: U+201C U+201D
New 14: form line 96, source line 84, form bytes 121, source bytes 121: EQUAL; code points above U+007F: U+201C U+201D
New 15: form line 115, source line 86, form bytes 98, source bytes 98: EQUAL; code points above U+007F: U+201C U+201D
New 16: form line 135, source line 88, form bytes 216, source bytes 216: EQUAL; code points above U+007F: U+201C U+2400 U+201D U+201C U+201D
New 17: form line 179, source line 90, form bytes 102, source bytes 102: EQUAL; code points above U+007F: U+201C U+201D
New 18: form line 205, source line 92, form bytes 103, source bytes 103: EQUAL; code points above U+007F: none
New 19: form line 222, source line 94, form bytes 69, source bytes 69: EQUAL; code points above U+007F: none
New 20: form line 244, source line 96, form bytes 214, source bytes 214: EQUAL; code points above U+007F: U+201C U+201D
News equal: 8 of 8
Preamble: EQUAL (116 vs 116); above U+007F: none
Advisor sentence: EQUAL (55 vs 55); above U+007F: none
Attribution in form: EQUAL to item 20
Attribution in form: EQUAL to item 20
item 20 words bytes 87; above U+007F: none
```
- **The code points above U+007F, by name:**
  - U+201C is LEFT DOUBLE QUOTATION MARK.
  - U+201D is RIGHT DOUBLE QUOTATION MARK.
  - U+2400 is SYMBOL FOR NULL. It appears in New 16 only.
- **The attribution occurs twice.** One is §2.2's comment for attributes.rs, the other is in the X17 New fence. Both equal item 20's words.
- **The form's other quoted spans** each matched once at F by `grep -c -F` (exit 0, count 1 each):
  - the walkthrough's row AC10;
  - the walkthrough's result-log line;
  - the `ColumnUnknown` comment;
  - the `ColumnIsIdentity` doc;
  - the lod test's "a tier read from the file's own `file_row_number`".

## Check 4. The clauses, by symbol at F

| # | verdict | evidence |
|---|---|---|
| 13a | holds | In `attributes::admit_projection` pass 2, `seen.contains(&name)` refuses `ColumnDuplicated` at the second occurrence. |
| 13b | holds | An instruction. A list without the repeat passes that branch. |
| 14a | holds | `check_geometry_and_identity` refuses when `name == geometry_column`. `stream.rs` `build_sql` always selects `"{source_column} AS {id}, {geom}"`. |
| 14b | holds | An instruction. |
| 15a | holds (native, mapped) | `Dataset::admit_projection` passes `identity().source().source_column()`. `IdSource::source_column` is `id`, the mapped column, or `FILE_ROW_NUMBER_COLUMN`. `build_sql` reads `{source_column} AS {id}`. The first arm's guard is `column == id_column`. The session-tier corner is D-5 below. |
| 15b | holds | An instruction. |
| 16a | holds | By design, sentence 1 shows only when `column` holds U+0000. `addressability::render_visible_escape` writes the six characters `\u0000`. |
| 16b | holds | `dataset::probe_schema` names the resident field by DESCRIBE's `bound_name`. |
| 16c | holds | `probe_schema` sets `EXPORTED_NAME_KEY` to the Arrow export name only where it differs from DESCRIBE's name. `not_addressable_for_field` passes that name on as `NotAddressableFact::exported`. |
| 16d | holds | `NotAddressableFact::render` says this in both of its arms. `check_geometry_and_identity` refuses before any statement runs, and before `build_viewport_query`'s lease. |
| 17a | holds | Pass 1's `file_schema.iter().find(...)` falls back to `ColumnUnknown`. `file_schema` is `probe_schema`'s output, which carries DESCRIBE's names. `id` is taken first. |
| 17b | holds under ADV-2026-12-15-07 item 2 | `known_columns` holds every `file_schema` name. `kept` is the names without a comma, each escaped. |
| 18a | holds | `skp.rs` `build_viewport_query` refuses `Some(names) if names.is_empty()` as `ProjectionEmptyList`. |
| 18b | holds | `None => None` means no projection. SKP-V0.md §9.3 says `columns: null` is unchanged and carries no `attribute_columns`. |
| 19a | holds | `saw: names.len() as u64`. |
| 19b | holds | `limit: MAX_PROJECTED_ATTRIBUTES as u64`, which is 32, checked before pass 1. |
| 20a | holds | `type_check` sets `arrow_type: field.data_type().to_string()`. |
| 20b | holds | `type_check` maps the error of `admit_attribute_type` to `TypeNotAdmitted`. No other construction site exists outside tests. |
| 20c | holds | `admit_attribute_type` and `is_admitted_scalar` admit exactly the types named. Plain `Utf8` export is pinned by `the_product_configured_connection_exports_text_as_plain_utf8`, using `exported_zone_field`. |

The advisor's sentence holds. `omitted` is `known_columns.len() - kept.len()`, and `known_columns_wire_field` uses the same comma filter.

**§0.4, the settlement of 16: holds.**
- Each grounding symbol is as the form says. `probe_schema` sets the key only where the names differ at a position. It refuses with `InternalInconsistency` when the two reads have different lengths.
- N-15 (`the_schema_probe_classifies_by_position_and_keeps_duckdbs_own_renames`) asserts metadata exactly at the U+0000 positions, across cases c01 to c06, c15, o1 and o2. It asserts none for `C2` (c07) or the `_1` renames (c14).
- The three-arm design makes each sentence true in every arm by construction. "Not reached" for the other two arms is bounded by the cases those tests try, which D-1, D-2 and I-1 declare.
- One wording point: the variant's doc says "truncated" without naming U+0000. The b1 module doc and the SKP-V0 §9.5 note do name it.

**D-4: holds.** A list that names a field three times does include it twice.

**D-5: cannot say. To the advisor.**
- The question is whether `"file_row_number" AS "id"` reads a file's own `file_row_number` column on the session tier.
- The only evidence is the recorded-mutation comment above `an_identity_with_no_column_of_its_own_in_the_file_is_refused_and_no_tier_is_written`, in `engine/tests/lod_tier_builder.rs`. That comment is about the LOD tier build, not about `build_sql`.
- Ordinary use cannot reach it. `check_geometry_and_identity` makes `file_row_number` not projectable there, and the shell's `projectionFor` sends only projectable names.
- The Old text makes the same claim today.

## Check 5. The rulings carried

ADV-2026-12-15-07: items 1, 2, 4, 6, 8, 10, 11, 12, 14, 15, 16, 17, 18, 20, 21, 22, 23, 24 and 25 are carried, each by the section that cites it. ADV-2026-12-17-53 item 4 is carried: the form is full, the reviewer alone gates it, and it starts first. ADV-2026-12-06-40 items 1, 3, 4 and 5 are carried: the Base, §0.3, §9.6 and §9.7.

**One departure, item 9: the advisor must hear it.**
- The first draft's open point 5 (`state/drafts/2026-12-15-g-ac10-wordings-and-kernel-refusals-architect-draft.md`, its open points, item 5) offered two choices: "carry `NotAddressableFact` on the variant, or the exported name and a U+0000 flag". Its recommendation was "carry the fact".
- Item 9 ruled "the variant carries the fact".
- The form carries `exported`, finds U+0000 from `column`, and drops `nul_offset`. In effect that is the second choice, the one not taken.
- The form says so openly in §0.2 ("This is the form's reading") and in the draft's Departures. I class it as Architecture (A-1).

## Check 6. The design claims

- **Crate-private: holds.** `engine/src/lib.rs` declares `pub(crate) mod addressability`. `NotAddressableFact` is `pub(crate) struct` with `pub(crate)` fields. `ProjectionError` is `pub` in `pub mod attributes`.
- **The lint: cannot say by run.** I compiled nothing. On my reading of the documented `private_interfaces` rule, a `pub(crate)` type on a field of a public variant is "more private than the item".
- **"-D warnings fails the build": not true of the build of record at F.**
  - `git grep` for `-D warnings`, `RUSTFLAGS`, `private_interfaces` and `[lints` over the workflows, the three manifests, `.cargo` and the two crates' `lib.rs`: exit 1, no match.
  - `git grep warnings` in `.github/workflows`: exit 1, no match.
  - `git grep` for crate-level `#![deny`, `#![warn` or `#![forbid` in the engine, kernel and skp sources: exit 1, no match.
  - `.cargo/config.toml` has no rustflags. CI runs `cargo build --workspace --tests --locked` and `cargo test --workspace --locked`, with no clippy.
  - The clause holds only for the form's own §6 instrument. Finding D-2.
  - The second reason the form gives, that a `pub` struct would have "no product caller outside the crate", is not the caller rule as written. The rule counts any product caller, and a caller inside the crate is one.
- **Block-on-sight 14: holds.** The field `exported` has a product caller: the `Display` arm, which `projection_error_of` renders through `e.to_string()`.

## Check 7. The test plan

- **§3.2 is buildable.**
  - `kernel/Cargo.toml`'s dev-dependency is `spatial-engine` with `features = ["fixture"]`.
  - `engine/src/lib.rs` declares `#[cfg(feature = "fixture")] pub mod fixture`.
  - `write_hostile_names(path, id_name, cols: &[HostileColumn])` is `pub`, and `kernel/tests/skp_projection.rs` already imports it.
  - `SkpError` derives `Clone, Debug, PartialEq, Serialize, Deserialize`.
  - The third dataset's file order is `id, geometry, area, zone`, so `known_columns` is the fixture's `id,geometry,area,zone`. The form's `&[area, zone]` is shorthand for two `HostileColumn`s; their types do not matter for this case.
  - Every other fixture's `fields` equals what the multitype or hostile dataset sends live. That covers the `d32` Date32 detail, `id_column` `id`, and the raw `nu\0l`.
- **§4.1 names: 12 of 12 exist,** found with `node r-21-names.mjs`, exit 0 (script and output below). `every_new_projection_error_fixture_round_trips` is in the file the form names, `protocol/skp/tests/fixtures.rs`. The Vitest title exists in `frontends/shell/src/skp/__tests__/fixtures.test.ts`.
- **Across the form, 14 of 15 backticked test names exist.** The absent one is §3.2's `every_live_projection_refusal_equals_its_committed_error_fixture`, which is backticked and marked "(new)". Finding D-3.
- **§4.2's new names are not backticked.**
- **No current test asserts any of the eight texts.**
  - Searching the Old fragments outside the excluded folders finds them only in product code and the eight fixtures.
  - Two tests read the fixtures, and neither asserts `message`: the Vitest test checks keys, `column` and `detail`, and `every_new_projection_error_fixture_round_trips` checks the JSON round trip.
  - N-1a's assertions still hold under the New, through the escaped name and the escaped list.
- **§4.3: M-13 to M-15 and M-17 to M-20 would fail the tests named.**
- **M-16 cannot be run as written. Finding E-1.** Restoring the Old arm restores its pattern `{ column, detail }`. Once the variant has `exported`, that pattern does not compile, so the run would record a build error, not the tests failing.

```js
// Read only. Every backticked snake_case name in the form with three or more underscores, and where it is defined at F.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
const F = 'c943ade863a73eb2f14e8adc8f27a17c46036cde';
const g = (...a) => { try { return execFileSync('git', ['-C', 'D:/wt/read-main-1217c', ...a], { encoding: 'utf8', maxBuffer: 1 << 28 }); } catch (e) { return e.stdout || ''; } };
const form = fs.readFileSync('D:/wt-data/gac10w-formgate-1217/r/r-01-form.md', 'utf8');
const names = new Set();
for (const m of form.matchAll(/`([a-z][a-z0-9_]*)`/g)) if ((m[1].match(/_/g) || []).length >= 3) names.add(m[1]);
for (const n of [...names].sort()) {
  const out = g('grep', '-n', '-E', '(fn|const|static) ' + n + '\\b', F, '--', '*.rs');
  const hits = out.split('\n').filter(Boolean).map((l) => l.slice(F.length + 1).replace(/:(\d+):.*/, ' (line $1)'));
  console.log(n + ' => ' + (hits.length ? hits.join('; ') : 'NOT DEFINED AS fn/const AT F'));
}
for (const n of ['every_live_projection_refusal_equals_its_committed_error_fixture', 'the_not_addressable_message_shows_only_the_sentences_that_apply', 'the_unknown_field_message_states_the_names_left_out_for_a_comma']) {
  const out = g('grep', '-n', n, F, '--');
  const backticked = form.includes('`' + n + '`');
  console.log('NEW ' + n + ': at F ' + (out.trim() ? 'FOUND ' + out.split('\n').filter(Boolean).length + ' line(s)' : 'absent') + '; backticked in form: ' + backticked);
}
const vt = g('grep', '-n', '-F', 'a projection_column_name_not_addressable refusal carries column and detail (skp/0.7)', F, '--', 'frontends/shell/src/skp/__tests__/fixtures.test.ts');
console.log('VITEST title: ' + (vt.trim() ? vt.trim().replace(F + ':', '') : 'NOT FOUND'));
```

Output below. I left out its last line, the Vitest hit: it would print a path followed by a colon and a line number, which the cite rule forbids. That line reported the title found in `fixtures.test.ts`. The "FOUND" counts for the new names are hits in `state/` records (the draft and the form), not in code.
```text
a_nul_in_a_column_name_is_refused_by_admission_before_any_stream_opens => engine/tests/b1_projection_hostile_names.rs (line 332)
a_nul_in_a_name_renders_as_a_visible_escape_in_every_engine_message_and_detail => engine/tests/b1_projection_hostile_names.rs (line 392)
a_projection_naming_a_nul_named_column_is_refused_synchronously_typed_and_pre_mint => kernel/tests/skp_projection.rs (line 725)
an_identity_with_no_column_of_its_own_in_the_file_is_refused_and_no_tier_is_written => engine/tests/lod_tier_builder.rs (line 1921)
check_geometry_and_identity => engine/src/attributes.rs (line 451)
describe_projectable_agrees_with_viewport_query_admission_for_every_column => kernel/tests/skp_projection.rs (line 1120)
each_projection_refusal_is_its_own_variant => engine/src/attributes.rs (line 713)
every_live_projection_refusal_equals_its_committed_error_fixture => NOT DEFINED AS fn/const AT F
every_new_projection_error_fixture_round_trips => protocol/skp/tests/fixtures.rs (line 371)
every_projection_refusal_is_synchronous_typed_and_pre_mint => kernel/tests/skp_projection.rs (line 387)
every_projection_refusal_matches_its_committed_error_fixture_shape => kernel/tests/skp_projection.rs (line 592)
known_columns_wire_field => engine/src/attributes.rs (line 288)
not_addressable_for_field => engine/src/addressability.rs (line 101)
projectable_and_admission_agree_on_a_nul_named_column => kernel/tests/skp_projection.rs (line 1255)
the_count_ceiling_is_checked_before_any_name_is_resolved => engine/src/attributes.rs (line 744)
the_multi_failure_order_is_count_then_names_then_per_column_rules => engine/src/attributes.rs (line 790)
the_reserved_id_refusal_states_the_reserved_name_on_the_wire_and_keeps_publishs_text => engine/src/attributes.rs (line 1028)
the_schema_probe_classifies_by_position_and_keeps_duckdbs_own_renames => engine/tests/b1_projection_hostile_names.rs (line 812)
viewport_query_build_error_of => kernel/src/skp.rs (line 1895)
NEW every_live_projection_refusal_equals_its_committed_error_fixture: at F FOUND 6 line(s); backticked in form: true
NEW the_not_addressable_message_shows_only_the_sentences_that_apply: at F FOUND 4 line(s); backticked in form: false
NEW the_unknown_field_message_states_the_names_left_out_for_a_comma: at F FOUND 4 line(s); backticked in form: false
```

## Check 8. The fixtures and the wire document: agree

**§3.1.** The eight fixtures (read with `git show`, exit 0) each carry their message on a single `"message"` line.
- 16's message line writes `nu\\u0000l`. Its `fields.column` keeps the raw escape `nu\u0000l`.
- The shell loads these same files through `FIXTURE_DIR`, so there is no copy of them under `frontends/`.

**§3.3.** "No new version" agrees with SKP-V0.md §4 in its own words.
- Item 13, verbatim: "any field change is a new version string, not a tolerant reader." No member of `SkpError` changes.
- Item 3 ends, verbatim: "the literal the host compares today is `skp/0.18`."
- §9.5's sentence that the refusal's own `message` states the omission stays true.

## Check 9. The ceiling: fits, but the estimate is tight

- 13 files, against a ceiling of 16.
- The estimate is about 229 lines, against 240.
- By my count, the `attributes.rs` arms at about 80 lines and `skp.rs` at about 12 are plausible.
- The two engine tests look low at 35. Five whole-message assertions, plus construction, a doc comment and the usual recorded-mutation comments, come to roughly 45 to 65 lines.
- The kernel test at 80 is plausible to low, given eight cases, a third dataset and eight long literals.
- An overrun is possible. The form records any overrun as class 8.

## Check 10. The three rules: equal, untouched

- `git show F:<design message> | sed -n 20,22p` against form lines 659 to 661: `sha256sum` and `cmp`, exit 0.
- The `grep -P` that followed exited 2 on the locale. I re-ran it as `LC_ALL=C grep -c '[^ -~]'`: count 0, exit 1, so no non-ASCII bytes.
```text
9fa7a0b394f516593bfa10c2ffda7b998805c0a880f6501389ea19f5a36f92c9 *D:/wt-data/gac10w-formgate-1217/r/r-33-src.txt
9fa7a0b394f516593bfa10c2ffda7b998805c0a880f6501389ea19f5a36f92c9 *D:/wt-data/gac10w-formgate-1217/r/r-33-fence.txt
cmp_rc=0
191 D:/wt-data/gac10w-formgate-1217/r/r-33-src.txt
```
The hash equals the brief's. The piece as planned touches none of the three rules: there is no file under `frontends/`, no control, no scroll handler and no camera change.

## Check 11. OP-1: as stated

- `surfaceRegistry.ts` has `{ class: "A", command: "viewport_query", lane: "stream" }`.
- In `ConsolePanel.tsx`, `ConsoleRow`'s class-a case renders `<RefusalBlock refusal={formatRefusal(vm.refusal)} …/>` when the outcome is refused.
- `formatRefusal` maps every entry of `error.fields`. `RefusalBlock` renders every `[key, value]` as a `dt`/`dd` pair, `detail` included.
- `ConditionView`'s viewport refusal body shows `display.refusal.code`, then the message, and nothing else.
- `projectionFor` sends only `projectable` names, at most `ATTRIBUTE_PROJECTION_MAX` (32), and `null` when there are none. So D-6 holds.

## Check 12. Posture

Posture (a): changes nothing. docs/09's Posture, Capability grants, Threats, Local listening sockets, Predicate admission and Telemetry sections are untouched; data-borne names already stood in these messages, and the visible escape is kept.
Posture (b): changes nothing. Nothing in the ticket mint, the data plane or `protocol/data-plane/` changes, every refusal stays before any lease and mint, and ADR-019's Context and ADR-020's origin admission are not reached.
Posture (c): changes nothing. Neither `frontends/shell/src-tauri/src/commands.rs` nor `frontends/shell/src-tauri/capabilities/default.json` changes; the page calls the same `viewport_query` command and reads a different `message` string.
Posture (d): reaches. The changed engine and kernel sources are compiled into the shell app (`spatial-ide-shell`, through `viewport_query`) and into those crates' cargo integration-test binaries, two of whose files the piece changes. Neither `slice-host` nor `publish-bundle` names `viewport_query`, and publish's texts are unchanged.

## Findings

**E-1. Evidence. Blocks. §4.3, M-16.**
- The variant gains `exported` (§0.2), so the Old arm's first line, `Self::ColumnNameNotAddressable { column, detail } => write!(`, fails with a missing-field pattern error.
- As written, M-16 would record a compile failure, not the named tests failing.
- Correction: Amendment 1 item 1. These are form words, not the human's, so under §31 the worker applies them with no re-gate.

**A-1. Architecture. To the advisor. The build should wait for the answer.**
- The form's reading of ADV-2026-12-15-07 item 9 is a departure from it (check 5).
- I propose no words for it.

**D-5 corner. Cannot say. To the advisor,** as the form's own notes provide. It is not reachable in ordinary use.

**OP-1. Reported as stated.** The ruling is the advisor's.

**Documentation findings, all must-fix before the merge:**
- **D-1.** §2.2's 16-arm comment states a limit flatly: "its Arrow export differs from DESCRIBE only at U+0000". It should name the evidence. Amendment 1 item 5 gives the words.
- **D-2.** §0.2's "-D warnings fails the build" is not true of the build of record at F, and its caller-rule reason misstates the rule (check 6). Amendment 1 item 3.
- **D-3.** §3.2 backticks a test name that does not exist at F. Amendment 1 item 2.
- **D-4.** §9.4 folds the integration-binary question into (c) and predicts "changes nothing", while its own reading has the messages reaching the app binary. Amendment 1 item 4.
- **D-5.** §2.1 row 16d cites only `render()`'s exported-arm words. Amendment 1 item 6.
- **D-6.** §2.5 says "item 85's comment". The quote is in item 85's prose. Amendment 1 item 7.

**Suggestion. Evidence-light, does not block.**
- Add M-16b: emit sentence 1 unconditionally. It should fail `the_not_addressable_message_shows_only_the_sentences_that_apply` in the arm with no U+0000.
- Add M-17b: write the "Available fields" sentence even when `kept` is empty. It should fail `the_unknown_field_message_states_the_names_left_out_for_a_comma`.
- The arm selection is the piece's only new logic. A mutation that only restores the Old does not prove the tests catch a wrong selection.

**Proposed amendment, appended to §11, exact text:**

```text
### Amendment 1 — the form gate, attempt 1 (the reviewer's words, not the human's)

1. §4.3, M-16: the variant gains `exported` (§0.2), so the Old arm's first line, `Self::ColumnNameNotAddressable { column, detail } => write!(`, does not compile at the build commit. M-16 restores the Old's format string and its two arguments only, in an arm whose pattern is `Self::ColumnNameNotAddressable { column, detail, .. }`, and its record says so. The other seven mutations restore their Olds as §0.2 quotes them.
2. §3.2 writes `every_live_projection_refusal_equals_its_committed_error_fixture` in backticks. No test of that name exists at c943ade8; it is the name the build adds, as §4.2 writes it.
3. §0.2's "and `-D warnings` fails the build" does not hold of the build of record at c943ade8: no `[lints]` table, `rustflags`, crate-level `deny`, clippy step or `-D warnings` exists in `Cargo.toml`, `engine/Cargo.toml`, `kernel/Cargo.toml`, `.cargo/config.toml`, `engine/src/lib.rs` or `.github/workflows/`. The conflict fails §6's `cargo clippy -D warnings` instrument; the build of record was not compiled at the form gate. The caller rule counts a product caller inside the crate, so the choice between the struct and its members goes to the advisor under ADV-2026-12-15-07 item 9.
4. §9.4: each build gate gives (d), whether the change reaches an integration binary, as a sentence of its own. The form predicts "reaches": the engine's and the kernel's changed sources are compiled into the shell app, where the messages reach the page through the Tauri `viewport_query` command, and into those crates' cargo integration-test binaries, two of whose files the piece changes (§2.3).
5. §2.2, 16's arm comment, its New replaced: `// Sentences 2 and 3 alone, or 1 and 3 alone, are not reached by the files the engine's tests write (N-15, the hostile_names_* tests): on those names the pinned DuckDB's Arrow export differs from DESCRIBE only at U+0000; see the G-AC10 wire form, §0.4.`
6. §2.1, row 16d: `render()` states the fact in both of its arms, in its exported arm as "no SELECT list built from either name can be trusted to reach it" and in its U+0000 arm as "no SQL statement can address an identifier carrying it" (each the text the arm renders).
7. §2.5: the filter message that KNOWN-LIMITATIONS quotes stands in item 85's paragraph beginning "**On `main` (not the v0.1.0 artifact above).**", not in a comment.
```

**Clause check of these words against the code at F:**
- **Item 1.** The New pattern needs `exported` or `..`, because `ProjectionError` matches have no wildcard and the Old arm binds only `column` and `detail`.
- **Item 3.** The searches of check 6 all exited 1 with no match. `product-ci-rust.yml` runs build and test only.
- **Item 4.** `commands.rs` names `viewport_query`. The kernel and engine tests are their crates' integration binaries.
- **Item 5.** N-15's cases carry the key exactly at the U+0000 positions. The `hostile_names_*` names round-trip; a key there would make admission refuse them.
- **Item 6.** The arm texts render across `\` continuations from `NotAddressableFact::render`.
- **Item 7.** The paragraph is in item 85's body, outside `<!-- -->`.

None of these sentences is the human's wording.

## Files read, at F unless marked Z

- The form, whole.
- The architect's draft, at Z, whole.
- The span check at c943ade8, at Z, whole.
- Block (iii): lines 50 to 100, and line 56 whole.
- ADV-2026-12-15-07, whole.
- ADV-2026-12-17-53, whole.
- ADV-2026-12-06-40, whole.
- ADV-2026-12-17-39: item 4, and the text around it.
- The design message: lines 20 to 22.
- The first draft: the lines matching the fact design and its open point 5.
- The span check at 3155382e: its header and its open-PR section.
- `engine/src/attributes.rs`, whole.
- `engine/src/addressability.rs`, whole.
- `engine/src/dataset.rs`: `probe_schema`, `read_parquet_file_only`, `admit_identity`'s session arm.
- `engine/src/stream.rs`: `admit_projection`, `build_sql`'s head.
- `engine/src/identity.rs`: `IdSource::source_column`, `FILE_ROW_NUMBER_COLUMN`.
- `engine/src/fixture.rs`: `write_hostile_names`, `HostileColumn`.
- `engine/src/lib.rs`: the module list.
- `engine/Cargo.toml` and `kernel/Cargo.toml`, whole.
- The root `Cargo.toml`, by grep.
- `.cargo/config.toml`, by grep.
- `engine/tests/b1_projection_hostile_names.rs`: the module doc, N-1a, N-15, and the list of tests.
- `engine/tests/lod_tier_builder.rs`: the D-5 test and its comment.
- `engine/tests/large_utf8_and_utf8_view_admission.rs`, by grep.
- `kernel/src/skp.rs`: `ViewportQueryBuildError` through `build_viewport_query`.
- `kernel/tests/skp_projection.rs`: the helpers, X9, and greps.
- `protocol/skp/src/v0/error.rs`: the head.
- `protocol/skp/tests/fixtures.rs`: `every_new_projection_error_fixture_round_trips`.
- `protocol/skp/SKP-V0.md`: §4 items 3 and 13, and §9.
- The eight fixtures, whole.
- `frontends/shell/src/skp/__tests__/fixtures.test.ts`: the loader and the S-1 test.
- `frontends/shell/src/console/surfaceRegistry.ts`, by grep.
- `frontends/shell/src/admission/RefusalBlock.tsx`, whole.
- `frontends/shell/src/console/ConsolePanel.tsx`: `ConsoleRow`.
- `frontends/shell/src/admission/formatRefusal.ts`: `formatRefusal`.
- `frontends/shell/src/conditions/ConditionView.tsx`, by grep.
- `frontends/shell/src/attributes/projection.ts`: `projectionFor`.
- `KNOWN-LIMITATIONS.md`: the lines around item 85.
- `frontends/shell/MANUAL-WALKTHROUGH.md`, by grep.
- `.github/workflows/product-ci-rust.yml`, by grep, and the workflow list.
- `docs/09_Security_and_Privacy.md`: its headings, and its sections from the start through "To be specified".
- ADR-019: Status and Context.
- ADR-020: Status and Context.
- `frontends/shell/src-tauri/capabilities/`: the listing.

All my scripts and logs are in D:/wt-data/gac10w-formgate-1217/r (r-01 to r-46).

REPORT PATH: state/consults/gates/2026-12-17-strings-g-ac10-wire-refusals-13-to-20-form-gate-reviewer.md

No call was refused.
