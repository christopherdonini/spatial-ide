# N2's open point 1, by the custodian's script (ADV-2026-12-16-05 item 2)

*The custodian's check, read only, run at main 4ac3b194 before N2's five-line form (`governance/forms/frontends/STRINGS-N2-THE-ASK-WHILE-AN-EXPORT-RUNS-PREREGISTRATION.md`). Two scripts and their outputs follow, byte for byte. The first answers open point 1; the second shows how W11's row at 3dc446a6 and at main differ. Nothing was changed.*

## The first script

````js
// Piece guard: check-n2-op1-1217 (written fresh by Write). Read only. N2's open point 1 (ADV-2026-12-16-05 item 2) and the piece's starting facts.
// Usage: node it <main-commit>
import fs from 'node:fs';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
const [MAIN] = process.argv.slice(2);
if (!/^[0-9a-f]{40}$/.test(MAIN || '')) throw new Error('usage');
const R = 'C:/dev/spatial-ide';
const G = '3dc446a6cda8a38d1b6fafe7c923bc6a36bff1a1';
const LV = 'e690db923ad928abeed27efdb3837d8402e7a178';
const show = (c, p) => execFileSync('git', ['-C', R, 'show', c + ':' + p], { maxBuffer: 1 << 28 });
const blob = (c, p) => execFileSync('git', ['-C', R, 'rev-parse', c + ':' + p], { encoding: 'utf8' }).trim();
const sha = (b) => crypto.createHash('sha256').update(b).digest('hex');
const count = (hay, needle) => { let n = 0, i = -1; while ((i = hay.indexOf(needle, i + 1)) >= 0) n++; return n; };
const out = [];
const say = (s) => { out.push(s); console.log(s); };
say('main ' + MAIN);
// 1. N2 at 3dc446a6: the draft's fence, as G-N2's form §0.1 has it, against the product file, joined across its source lines.
const D = 'state/drafts/2026-12-16-known-limitations-n2-rare-case-on-main-lead-data-draft.md';
const d = show(MAIN, D).toString('utf8').split('\n');
const k = d.indexOf('**N2 as 3dc446a6 holds it.** Verbatim, from the form\'s fence:');
if (k < 0 || d[k + 1] !== '```' || d[k + 3] !== '```') throw new Error('draft N2 fence');
const N2 = d[k + 2];
say('N2 (draft fence) bytes ' + Buffer.byteLength(N2) + ' sha256 ' + sha(N2));
const ask = show(G, 'frontends/shell/src/feature/OpenDuringExportAsk.tsx').toString('utf8');
const m = ask.match(/<p className="open-during-export-text">\n([\s\S]*?)\n\s*<\/p>/);
if (!m) throw new Error('ask p');
const joined = m[1].split('\n').map((l) => l.trim()).join(' ');
say('N2 at 3dc446a6, the ask\'s line joined across its source lines: ' + (joined === N2 ? 'EQUAL to the draft fence' : 'DIFFERS'));
const test = show(G, 'frontends/shell/src/App.selection.test.tsx').toString('utf8');
say('N2 at 3dc446a6 in App.selection.test.tsx, as a whole string: ' + count(test, '"' + N2 + '"') + ' time(s)');
// 2. The KL item's two quoted spans stand in N2.
const S1 = 'An export of the open dataset was running when this open was asked for.';
const S2 = 'the dataset it replaces is closed once the export has ended';
say('span 1 in N2: ' + count(N2, S1) + '; span 2 in N2: ' + count(N2, S2));
// 3. W11's span: 3dc446a6's (w11-old) and the advisor's (w11-new), by the N2-leaves worker's reference files.
const o = fs.readFileSync('D:/wt-data/gn2-rev-1215/ref/w11-old.txt');
const n = fs.readFileSync('D:/wt-data/gn2-rev-1215/ref/w11-new.txt');
say('w11-old bytes ' + o.length + ' sha256 ' + sha(o) + '; w11-new bytes ' + n.length + ' sha256 ' + sha(n));
for (const [c, name] of [[G, '3dc446a6'], [LV, 'e690db92'], [MAIN, 'main']]) {
  const w = show(c, 'frontends/shell/MANUAL-WALKTHROUGH.md');
  say('MANUAL-WALKTHROUGH.md at ' + name + ': w11-old ' + count(w, o) + ', w11-new ' + count(w, n));
}
// 4. The two files: main's blobs against the leaves commit's and 3dc446a6's.
for (const p of ['frontends/shell/src/feature/OpenDuringExportAsk.tsx', 'frontends/shell/src/App.selection.test.tsx']) {
  const bm = blob(MAIN, p), bl = blob(LV, p), bg = blob(G, p);
  say(p + ': main ' + bm + (bm === bl ? ' = ' : ' != ') + 'e690db92; 3dc446a6 ' + bg);
}
// 5. KNOWN-LIMITATIONS at main: where item 88 goes.
const kl = show(MAIN, 'KNOWN-LIMITATIONS.md').toString('utf8').split('\n');
const nums = [];
kl.forEach((l, i) => { const x = l.match(/^(\d+)\. \*\*/); if (x) nums.push([+x[1], i]); });
const tail = nums.slice(-5).map((x) => x[0]).join(', ');
say('KNOWN-LIMITATIONS at main, the last five item numbers: ' + tail + '; item 88 present: ' + nums.some((x) => x[0] === 88));
let asc = true; for (let i = 1; i < nums.length; i++) if (nums[i][0] <= nums[i - 1][0]) asc = false;
say('item numbers ascend through the file: ' + asc);
const i87 = nums.find((x) => x[0] === 87)[1], i90 = nums.find((x) => x[0] === 90)[1];
const between = kl.slice(i87 + 1, i90);
say('lines between item 87 and item 90: ' + between.length + '; comment lines (<!--) among them: ' + between.filter((l) => l.trim().startsWith('<!--')).length + '; the last before item 90 is empty: ' + (kl[i90 - 1] === ''));
// 6. The item and its comment as ADV-2026-12-16-05 item 1 rules them.
const A = 'state/directives/2026-12-16-advisor-ruling-adv-2026-12-16-05-n2-a-new-item-at-the-end-of-mains-list-in-lead-datas-words-five-line-form-the-reviewer-alone.md';
const a = show(MAIN, A).toString('utf8').split('\n');
const f0 = a.indexOf('```'), f1 = a.indexOf('```', f0 + 1);
const item = a.slice(f0 + 1, f1).join('\n');
say('item (ruling fence) bytes ' + Buffer.byteLength(item) + ' sha256 ' + sha(item) + (sha(item) === 'b852ecf4e81a8e292f36e3835358a40f88a18028757b54f036199fdb4a30eec3' ? ' = the ruling' : ' != the ruling'));
const ci = d.findIndex((l) => l.startsWith('Proposed source comment, in the file'));
if (ci < 0 || d[ci + 1] !== '```') throw new Error('comment fence');
const ce = d.indexOf('```', ci + 2);
const raw = d.slice(ci + 2, ce).join('\n');
if (count(raw, '<the advisor\'s ruling>') !== 1) throw new Error('placeholder');
const comment = raw.replace('<the advisor\'s ruling>', 'ADV-2026-12-16-05 item 1');
say('comment (draft last fence, placeholder filled) bytes ' + Buffer.byteLength(comment) + ' sha256 ' + sha(comment) + (sha(comment) === 'eb50bc4fa8d9ee938a363132cae6f051ba5b6701800b29ade8bdf6356072cdf7' ? ' = the ruling' : ' != the ruling'));
say('RESULT: ' + ((joined === N2 && count(N2, S1) === 1 && count(N2, S2) === 1) ? 'N2 stands at 3dc446a6 as the draft relies on it' : 'N2 DIFFERS'));
````

## Its output

````text
main 4ac3b1946d536cdd1418f61b5e53786b06eb1d30
N2 (draft fence) bytes 312 sha256 af9a42f5a990b19443890e4381713c8072e6279c577ff37aad2e8e38c22838c3
N2 at 3dc446a6, the ask's line joined across its source lines: EQUAL to the draft fence
N2 at 3dc446a6 in App.selection.test.tsx, as a whole string: 1 time(s)
span 1 in N2: 1; span 2 in N2: 1
w11-old bytes 154 sha256 dc29bee81d949d7196e2f4eefcc46bb5f6946b83f2b35c2eff057312905d92e7; w11-new bytes 371 sha256 22767030eaef68db155305dde5cf4bc92e6e6001eb6107d36aa99be607350d1b
MANUAL-WALKTHROUGH.md at 3dc446a6: w11-old 1, w11-new 0
MANUAL-WALKTHROUGH.md at e690db92: w11-old 0, w11-new 1
MANUAL-WALKTHROUGH.md at main: w11-old 0, w11-new 0
frontends/shell/src/feature/OpenDuringExportAsk.tsx: main 0959c22cbdcb5983967051118de87664b694745c = e690db92; 3dc446a6 d102c108c8754caa1977777057b24e5cf8cfc467
frontends/shell/src/App.selection.test.tsx: main ff294e513ac2e8554a53c079c95433f69707ec50 = e690db92; 3dc446a6 3e0eee578dfba1289f5e453f710024b586c29396
KNOWN-LIMITATIONS at main, the last five item numbers: 83, 84, 86, 87, 90; item 88 present: false
item numbers ascend through the file: false
lines between item 87 and item 90: 3; comment lines (<!--) among them: 1; the last before item 90 is empty: true
item (ruling fence) bytes 1302 sha256 b852ecf4e81a8e292f36e3835358a40f88a18028757b54f036199fdb4a30eec3 = the ruling
comment (draft last fence, placeholder filled) bytes 2619 sha256 eb50bc4fa8d9ee938a363132cae6f051ba5b6701800b29ade8bdf6356072cdf7 = the ruling
RESULT: N2 stands at 3dc446a6 as the draft relies on it
````

## The second script

````js
// Piece guard: w11-diff-1217 (written fresh by Write). Read only. W11's row at 3dc446a6 against main's, by common prefix and suffix.
import { execFileSync } from 'node:child_process';
const [MAIN] = process.argv.slice(2);
const R = 'C:/dev/spatial-ide';
const row = (c) => {
  const t = execFileSync('git', ['-C', R, 'show', c + ':frontends/shell/MANUAL-WALKTHROUGH.md'], { encoding: 'utf8', maxBuffer: 1 << 28 }).split('\n');
  const r = t.filter((l) => l.startsWith('| W11 |'));
  if (r.length !== 1) throw new Error('rows ' + r.length + ' at ' + c);
  return r[0];
};
const a = row('3dc446a6cda8a38d1b6fafe7c923bc6a36bff1a1');
const b = row(MAIN);
let p = 0; while (p < a.length && a[p] === b[p]) p++;
let s = 0; while (s < a.length - p && s < b.length - p && a[a.length - 1 - s] === b[b.length - 1 - s]) s++;
console.log('row bytes 3dc446a6 ' + Buffer.byteLength(a) + ', main ' + Buffer.byteLength(b) + '; equal ' + (a === b));
console.log('common prefix ' + p + ' chars, common suffix ' + s + ' chars');
console.log('3dc446a6 middle: ' + JSON.stringify(a.slice(p, a.length - s)));
console.log('main middle: ' + JSON.stringify(b.slice(p, b.length - s)));
console.log('context before: ' + JSON.stringify(a.slice(Math.max(0, p - 60), p)));
````

## Its output

````text
main 4ac3b1946d536cdd1418f61b5e53786b06eb1d30
row bytes 3dc446a6 761, main 1027; equal false
common prefix 606 chars, common suffix 20 chars
3dc446a6 middle: "e ask's line and the tool switch's two click lines carry the replacement words the human said yes to at the sitting of 2026-12-05 (N2, "
main middle: "ree clauses of the ask's [P6 placeholder] line are untrue in ordinary use and are to be read at this sitting: its still-running clause (untrue once the run ends while the ask stands), and its new-dataset-opened clause and its open-dataset-closed clause (each untrue for a refused open). The tool switch's two click lines carry the replacement words the human said yes to at the sitting of 2026-12-05 ("
context before: "ed wording (Amendment 8, item 1) and are read again here. Th"
````

**Correction (2026-12-17, N-1 of the reviewer's gate, `state/consults/gates/2026-12-17-strings-n2-the-ask-while-an-export-runs-build-reviewer.md`).** The first line of the second script's output, `main 4ac3b1946d536cdd1418f61b5e53786b06eb1d30`, was written by the command that ran that script, not by the script; the rest of that output is the script's. The first script prints its own such line.
