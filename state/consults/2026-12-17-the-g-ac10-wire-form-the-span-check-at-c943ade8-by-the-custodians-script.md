# The G-AC10 wire form: the span check at c943ade8 by the custodian's script

*The custodian's span check of `governance/forms/protocol/G-AC10-WIRE-REFUSALS-13-TO-20-PREREGISTRATION.md`, its Order step 2 and its section 0.3, read only, run on main at the form's own commit c943ade863a73eb2f14e8adc8f27a17c46036cde. The script takes each Old block of the form, finds it whole in the file the form names, and looks for its most telling line in every tracked file at that commit outside state/, governance/, site/ and spikes/. In the printed lines a backtick is shown as a single quote. Result: clean. A consult: no gate-log row.*

## The output, whole

````text
Old blocks found in the form: 9 (expected 9: wordings 13 to 20 and the X17 comment).

- Form line 67: the Old in `engine/src/attributes.rs`, 6 line(s): found 1 time(s) whole at c943ade8.
  - Its line `"refused: '{column}' is named twice in the declared projection"` is in 1 file(s) outside state/, governance/, site/ and spikes/: engine/src/attributes.rs. As the form names it.

- Form line 87: the Old in `engine/src/attributes.rs`, 4 line(s): found 1 time(s) whole at c943ade8.
  - Its line `"refused: '{column}' is the geometry column; it already travels as GeoArrow"` is in 1 file(s) outside state/, governance/, site/ and spikes/: engine/src/attributes.rs. As the form names it.

- Form line 105: the Old in `engine/src/attributes.rs`, 5 line(s): found 1 time(s) whole at c943ade8.
  - Its line `"refused: '{column}' is this dataset's identity column; it already travels as \` is in 1 file(s) outside state/, governance/, site/ and spikes/: engine/src/attributes.rs. As the form names it.

- Form line 125: the Old in `engine/src/attributes.rs`, 5 line(s): found 1 time(s) whole at c943ade8.
  - Its line `"refused: '{}' is not addressable — {detail}",` is in 1 file(s) outside state/, governance/, site/ and spikes/: engine/src/attributes.rs. As the form names it.

- Form line 164: the Old in `engine/src/attributes.rs`, 10 line(s): found 1 time(s) whole at c943ade8.
  - Its line `"refused: '{}' is not a column this dataset carries (it has: {}",` is in 1 file(s) outside state/, governance/, site/ and spikes/: engine/src/attributes.rs. As the form names it.

- Form line 198: the Old in `kernel/src/skp.rs`, 2 line(s): found 1 time(s) whole at c943ade8.
  - Its line `"refused: an empty projection ('columns: []') is not admitted; the wire's own \` is in 1 file(s) outside state/, governance/, site/ and spikes/: kernel/src/skp.rs. As the form names it.

- Form line 212: the Old in `engine/src/attributes.rs`, 5 line(s): found 1 time(s) whole at c943ade8.
  - Its line `"refused: the declared projection names {saw} column(s), over the declared ceiling \` is in 1 file(s) outside state/, governance/, site/ and spikes/: engine/src/attributes.rs. As the form names it.

- Form line 231: the Old in `engine/src/attributes.rs`, 8 line(s): found 1 time(s) whole at c943ade8.
  - Its line `write!(f, "refused: '{column}' is {arrow_type} — {detail}")` is in 1 file(s) outside state/, governance/, site/ and spikes/: engine/src/attributes.rs. As the form names it.

- Form line 362: the Old in `kernel/src/skp.rs`, 3 line(s): found 1 time(s) whole at c943ade8.
  - Its line `// operator-visible-text rule (RULED 2026-09-16, round 7, item 1). The former text told` is in 1 file(s) outside state/, governance/, site/ and spikes/: kernel/src/skp.rs. As the form names it.

- `ColumnNameNotAddressable` outside state/, governance/, site/ and spikes/: 6 file(s): engine/src/attributes.rs, engine/tests/b1_projection_hostile_names.rs, kernel/src/skp.rs, kernel/tests/publish.rs, kernel/tests/skp_projection.rs, protocol/skp/SKP-V0.md. The six files section 0.3 names.
- Error fixtures `protocol/skp/tests/data/v0-error-projection_*.json` at c943ade8: 8.

RESULT: clean. Every Old is found whole once where the form names it, and its line nowhere else outside the excluded folders.
````

## The script, whole

````js
// Piece guard: span-wire-zzb (written fresh by Write). The custodian's span check of the G-AC10 wire form at its commit, read only.
// Usage: node it <commit>   (prints the consult body; exit 0 if clean, 1 if not)
import { execFileSync } from 'node:child_process';
const C = process.argv[2];
if (!/^[0-9a-f]{40}$/.test(C || '')) throw new Error('usage');
const R = 'C:/dev/spatial-ide';
const g = (...a) => execFileSync('git', ['-C', R, ...a], { encoding: 'utf8', maxBuffer: 1 << 28 });
const show = (p) => g('show', C + ':' + p);
const FREL = 'governance/forms/protocol/G-AC10-WIRE-REFUSALS-13-TO-20-PREREGISTRATION.md';
const form = show(FREL).split('\n');
const out = [];
let clean = true;
const say = (s) => out.push(s);
// The Old blocks: a line starting "- Old, verbatim" or "  Its Old, verbatim" or "- Old:" followed by a fenced text block indented two spaces.
const olds = [];
for (let i = 0; i < form.length; i++) {
  const l = form[i];
  if (!/^(- Old, verbatim|- Old, verbatim whole lines|- The X17 comment changes\. Its Old, verbatim)/.test(l)) continue;
  let j = i + 1;
  while (j < form.length && form[j] !== '  ```text') j++;
  let k = j + 1;
  while (k < form.length && form[k] !== '  ```') k++;
  if (j >= form.length || k >= form.length) throw new Error('fence after line ' + (i + 1));
  const body = form.slice(j + 1, k).map((x) => (x.startsWith('  ') ? x.slice(2) : x)).join('\n') + '\n';
  const file = /kernel\/src\/skp\.rs/.test(l) || /X17/.test(l) ? 'kernel/src/skp.rs' : 'engine/src/attributes.rs';
  olds.push({ at: i + 1, file, body });
}
say('Old blocks found in the form: ' + olds.length + ' (expected 9: wordings 13 to 20 and the X17 comment).');
if (olds.length !== 9) clean = false;
const EXCL = /^(state|governance|site|spikes)\//;
for (const o of olds) {
  const src = show(o.file);
  const n = src.split(o.body).length - 1;
  const lines = o.body.split('\n').filter((x) => x.trim() !== '');
  // the most distinctive line: the longest line holding a double quote, else the longest line
  const q = lines.filter((x) => x.includes('"'));
  const pick = (q.length ? q : lines).reduce((a, b) => (b.trim().length > a.trim().length ? b : a)).trim();
  let hits = [];
  try { hits = g('grep', '-F', '-l', '-e', pick, C, '--').trim().split('\n').filter(Boolean).map((h) => h.slice(C.length + 1)); } catch { hits = []; }
  const outside = hits.filter((h) => !EXCL.test(h));
  const ok = n === 1 && outside.length === 1 && outside[0] === o.file;
  if (!ok) clean = false;
  say('');
  say('- Form line ' + o.at + ': the Old in `' + o.file + '`, ' + lines.length + ' line(s): found ' + n + ' time(s) whole at ' + C.slice(0, 8) + '.');
  say('  - Its line `' + pick.replace(/`/g, "'") + '` is in ' + outside.length + ' file(s) outside state/, governance/, site/ and spikes/: ' + (outside.join(', ') || 'none') + '. ' + (ok ? 'As the form names it.' : 'NOT as the form names it.'));
}
// ColumnNameNotAddressable, the six files of section 0.3.
const six = ['engine/src/attributes.rs', 'engine/tests/b1_projection_hostile_names.rs', 'kernel/src/skp.rs', 'kernel/tests/publish.rs', 'kernel/tests/skp_projection.rs', 'protocol/skp/SKP-V0.md'];
let cn = [];
try { cn = g('grep', '-F', '-l', '-e', 'ColumnNameNotAddressable', C, '--').trim().split('\n').filter(Boolean).map((h) => h.slice(C.length + 1)).filter((h) => !EXCL.test(h)); } catch { cn = []; }
const same = cn.length === six.length && six.every((f) => cn.includes(f));
if (!same) clean = false;
say('');
say('- `ColumnNameNotAddressable` outside state/, governance/, site/ and spikes/: ' + cn.length + ' file(s): ' + cn.join(', ') + '. ' + (same ? 'The six files section 0.3 names.' : 'NOT the six files section 0.3 names.'));
// The eight fixtures exist.
const fx = g('ls-tree', '--name-only', C, 'protocol/skp/tests/data/').split('\n').filter((f) => /v0-error-projection_.*\.json$/.test(f));
say('- Error fixtures `protocol/skp/tests/data/v0-error-projection_*.json` at ' + C.slice(0, 8) + ': ' + fx.length + '.');
if (fx.length !== 8) clean = false;
say('');
say(clean ? 'RESULT: clean. Every Old is found whole once where the form names it, and its line nowhere else outside the excluded folders.' : 'RESULT: NOT clean; to the advisor before the build.');
console.log(out.join('\n'));
process.exit(clean ? 0 : 1);
````
