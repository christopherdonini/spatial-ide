VERDICT: PASS — cut/docs-only-piece-after-the-sitting-on-release-v0-2 @ cb2da3fd0af4b4e6a2c2e19b5ecf484a9dbca54b: the fourth commit replaces item 100's first sentence with ADV-2026-12-18-39's span, byte for byte, and changes nothing else; attempt 3 at cb2da3fd0af4b4e6a2c2e19b5ecf484a9dbca54b, the same reviewer resumed; own byte check OK; result at -39 item 4's figures yes; numbers (i) holds (ii) holds; one sentence of item 100 and nothing else yes; new sentence as its answer yes; the record establishes which line no; D1 closed; D2 closed; posture (a) unchanged (b) unchanged (c) unchanged (d) reaches none

All text below is paraphrase unless it is marked verbatim. Commit ids are given in full where they matter; short ids are prefixes of: fd0eb20ded37647cf2f9832a3c2434c075263533, cb2da3fd0af4b4e6a2c2e19b5ecf484a9dbca54b, BASE 7f366ca6c2423c1c96e935acf405cc5b39f17f74.

## Preconditions (one command each; every output saved in D:/wt-data/docsonly-gate-1218/r)

| Command | Exit | Output | Saved to (bytes, sha256) |
|---|---|---|---|
| `git -C D:/wt/docsonly rev-parse HEAD > D:/wt-data/docsonly-gate-1218/r/r-40-piece-head.txt 2>&1` | 0 | `cb2da3fd0af4b4e6a2c2e19b5ecf484a9dbca54b` (as expected) | r-40-piece-head.txt (41 B, 3f857af0af221fbb19be4194f1871aa3a84f04f9f322f040c3bc13dd07bc81cd) |
| `git -C D:/wt/docsonly status --porcelain > D:/wt-data/docsonly-gate-1218/r/r-41-piece-status.txt 2>&1` | 0 | empty; the checkout is clean | r-41-piece-status.txt (0 B, e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855) |
| `git -C D:/wt/read-main-96c59237 rev-parse HEAD > D:/wt-data/docsonly-gate-1218/r/r-42-records-head.txt 2>&1` | 0 | `96c592371eca120f47837ef99630ea82dd46278c` (as expected) | r-42-records-head.txt (41 B, 8987ee544119b4326036406e0e467c0c4d56c7d5c6ff6ee43106321b4374bfcf) |

**Ruling against message.** I read ADV-2026-12-18-39 whole (35 lines, 4083 B) and the form's Amendment 6 whole (`governance/forms/root/V0-2-DOCS-ONLY-PIECE-AFTER-THE-SITTING-PREREGISTRATION.md`, the "Amendment 6" section). Neither differs from the message on what this attempt reads. The message's six items are the ruling's item 7, in the same order, and Amendment 6 item 4 restates the same list.

## Check 1. What the commit changes, by my own command

**Numstat.**
- Command: `git -C D:/wt/docsonly diff --numstat fd0eb20ded37647cf2f9832a3c2434c075263533 cb2da3fd0af4b4e6a2c2e19b5ecf484a9dbca54b > D:/wt-data/docsonly-gate-1218/r/r-43-numstat-fd0eb20d-cb2da3fd.txt 2>&1`
- Exit code: 0.
- Output, verbatim: `1	1	KNOWN-LIMITATIONS.md`
- Saved: r-43 (25 B, sha256 954e8261986eb55bf605fbc33d7cf990c2ac67b650cf5d94d23150974e3a1f40).

**Whole diff.**
- Command: `git -C D:/wt/docsonly diff fd0eb20ded37647cf2f9832a3c2434c075263533 cb2da3fd0af4b4e6a2c2e19b5ecf484a9dbca54b > D:/wt-data/docsonly-gate-1218/r/r-44-diff-fd0eb20d-cb2da3fd.txt 2>&1`
- Exit code: 0.
- Saved: r-44 (13 lines, 4397 B, sha256 809d6a04fc6d5561c1f48ffc31f902d50ec938cf37f239d0caecc15990d2c670).
- Shape (paraphrase): one hunk, `@@ -638,7 +638,7 @@`. One line goes out and one comes in: line 641, the first body line of item 100. The surrounding lines are context: item 99's comment, item 100's head line, item 100's comment and item 101's head line.

**Commit message** (read with `git log --format='%H %P%n%s%n%b' -1 cb2da3fd…`, with any line holding `@` or a sign-off filtered out by grep; exit 0).
- Parent: fd0eb20d.
- Subject, verbatim: "docs: KNOWN-LIMITATIONS on release/v0.2: item 100 names both lines seen at the sitting (ADV-2026-12-18-39)"

**The script.**
- D:/wt-data/docsonly-gate-1218/r/r-45-fourth.cjs: 7908 B, sha256 5134ce410290519bf9ba41695e6904edd82f01c6c724245ff0c75b6a4c10125a.
- Written once by a quoted here-document (`cat > … <<'EOF'`; exit 0) and run once.
- It is self-contained: it does not require r-23 and defines REC as D:/wt/read-main-96c59237 itself.
- Given whole, verbatim:

```
// Gate attempt 3: the fourth commit cb2da3fd alone, against ADV-2026-12-18-39 as filed. Read-only: git show/diff, file reads.
'use strict';
const { execFileSync } = require('child_process');
const fs = require('fs');
const crypto = require('crypto');
const REPO = 'D:/wt/docsonly';
const REC = 'D:/wt/read-main-96c59237';
const BASE = '7f366ca6c2423c1c96e935acf405cc5b39f17f74';
const H3 = 'fd0eb20ded37647cf2f9832a3c2434c075263533';
const H4 = 'cb2da3fd0af4b4e6a2c2e19b5ecf484a9dbca54b';
const A39 = 'state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-39-d1-and-d2-closed-by-one-change-to-item-100-a-fourth-commit-the-reviewers-reading-of-it.md';
let fails = 0, passes = 0;
function res(ok, msg) { console.log((ok ? 'PASS ' : 'FAIL ') + msg); if (ok) passes++; else fails++; }
function info(msg) { console.log('INFO ' + msg); }
function git(args) { return execFileSync('git', ['-C', REPO, ...args], { maxBuffer: 1 << 28 }).toString('utf8'); }
function show(rev, p) { return git(['show', rev + ':' + p]); }
function sha(s) { return crypto.createHash('sha256').update(Buffer.from(s, 'utf8')).digest('hex'); }
function nlines(s) { return (s.match(/\n/g) || []).length; }
function bytes(s) { return Buffer.byteLength(s, 'utf8'); }
function count(hay, needle) { let n = 0, i = 0; if (!needle) return -1; while ((i = hay.indexOf(needle, i)) !== -1) { n++; i += needle.length; } return n; }
function nums(t) { return t.split('\n').map((l, i) => { const m = l.match(/^(\d+)\. \*\*/); return m ? [+m[1], i + 1] : null; }).filter(Boolean); }
function asc(a) { return a.every((v, i) => i === 0 || v > a[i - 1]); }
function firstDiff(a, b) {
  const x = a.split('\n'), y = b.split('\n');
  for (let i = 0; i < Math.max(x.length, y.length); i++) if (x[i] !== y[i]) return `line ${i + 1}`;
  return 'none';
}
try {
  const rt = fs.readFileSync(REC + '/' + A39, 'utf8');
  res(!rt.includes('\r'), 'ruling has no CR');
  const rl = rt.split('\n');
  function fence(a, b) {
    const open = rl[a - 2], close = rl[b];
    if (!/^`{3,}(text|markdown)?$/.test(open) || !/^`{3,}$/.test(close)) throw new Error(`fence bounds ${a}-${b}`);
    return rl.slice(a - 1, b).join('\n');
  }
  const oldSpan = fence(12, 12), newSpan = fence(18, 18);
  const m2 = rl[8].match(/\((\d+) line, (\d+) bytes, sha256 ([0-9a-f]{64})\)/);
  const m3 = rl[14].match(/\((\d+) line, (\d+) bytes, sha256 ([0-9a-f]{64})\)/);
  const m4 = rl[20].match(/by my script: (\d+) lines, (\d+) bytes, sha256 ([0-9a-f]{64})\. The head's file is (\d+) lines, (\d+) bytes, sha256 ([0-9a-f]{64})\./);
  if (!m2 || !m3 || !m4) throw new Error('ruling figures not parsed');
  res(bytes(oldSpan) === +m2[2] && sha(oldSpan) === m2[3] && oldSpan.split('\n').length === +m2[1], `span out: ${oldSpan.split('\n').length} line, ${bytes(oldSpan)} bytes, sha256 ${sha(oldSpan)} vs ruled ${m2[1]}/${m2[2]}/${m2[3]}`);
  res(bytes(newSpan) === +m3[2] && sha(newSpan) === m3[3] && newSpan.split('\n').length === +m3[1], `span in: ${newSpan.split('\n').length} line, ${bytes(newSpan)} bytes, sha256 ${sha(newSpan)} vs ruled ${m3[1]}/${m3[2]}/${m3[3]}`);
  const k3 = show(H3, 'KNOWN-LIMITATIONS.md'), k4 = show(H4, 'KNOWN-LIMITATIONS.md');
  info(`fd0eb20d KL: ${nlines(k3)} lines, ${bytes(k3)} bytes, sha256 ${sha(k3)}, CR ${k3.includes('\r')}`);
  info(`cb2da3fd KL: ${nlines(k4)} lines, ${bytes(k4)} bytes, sha256 ${sha(k4)}, CR ${k4.includes('\r')}`);
  res(nlines(k3) === +m4[4] && bytes(k3) === +m4[5] && sha(k3) === m4[6], `fd0eb20d KL at the ruling's "head's file" figures ${m4[4]}/${m4[5]}/${m4[6]}`);
  res(count(k3, oldSpan) === 1, `span out found in fd0eb20d file: ${count(k3, oldSpan)}`);
  res(count(k3, newSpan) === 0, `span in absent from fd0eb20d file: ${count(k3, newSpan)}`);
  const composed = k3.replace(oldSpan, () => newSpan);
  info(`composed: ${nlines(composed)} lines, ${bytes(composed)} bytes, sha256 ${sha(composed)}`);
  res(composed === k4, `(a) cb2da3fd KL equals fd0eb20d KL with ADV-39's span out replaced by its span in, byte for byte; first diff ${firstDiff(composed, k4)}`);
  res(nlines(k4) === +m4[1] && bytes(k4) === +m4[2] && sha(k4) === m4[3] && !k4.includes('\r'), `(b) cb2da3fd KL ${nlines(k4)}/${bytes(k4)}/${sha(k4)} vs ADV-39 item 4 ${m4[1]}/${m4[2]}/${m4[3]}, no CR ${!k4.includes('\r')}`);
  res(count(k4, newSpan) === 1 && count(k4, oldSpan) === 0, `at cb2da3fd: span in ${count(k4, newSpan)}, span out ${count(k4, oldSpan)}`);
  // which lines differ, and in which item
  const a = k3.split('\n'), b = k4.split('\n');
  const diffs = []; for (let i = 0; i < Math.max(a.length, b.length); i++) if (a[i] !== b[i]) diffs.push(i);
  info(`differing lines (1-based): ${diffs.map(i => i + 1).join(' ')}`);
  res(diffs.length === 1, `exactly one line differs: ${diffs.length}`);
  if (diffs.length === 1) {
    const i = diffs[0]; let j = i; while (j >= 0 && !/^\d+\. \*\*/.test(a[j])) j--;
    info(`that line's item head (line ${j + 1}): ${JSON.stringify(a[j].slice(0, 60))}`);
    res(j >= 0 && a[j].startsWith('100. **'), 'the differing line lies in item 100');
    const p = a[i].indexOf(oldSpan);
    res(p >= 0 && a[i].slice(0, p) + newSpan + a[i].slice(p + oldSpan.length) === b[i], 'the line differs only by the span: the bytes before and after it are unchanged');
    info(`bytes before the span on that line: ${JSON.stringify(a[i].slice(0, p))}; the span ends with ${JSON.stringify(oldSpan.slice(-1))}; the next bytes: ${JSON.stringify(a[i].slice(p + oldSpan.length, p + oldSpan.length + 22))}`);
    res(/^ +$/.test(a[i].slice(0, p)) && oldSpan.endsWith('.') && a[i].slice(p + oldSpan.length).startsWith(' A reload'), 'the span out is the line\'s first sentence, whole: indent before it, its full stop at its end, the next sentence after one space');
    res(/^ +<!--/.test(a[i + 1]) && a[i + 1] === b[i + 1], 'the item\'s comment line follows and is unchanged');
  }
  // (c) ADV-33 item 6
  const bK = show(BASE, 'KNOWN-LIMITATIONS.md');
  const bn = nums(bK).map(x => x[0]), hn0 = nums(k4), hn = hn0.map(x => x[0]);
  const expect = bn.concat([91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 101, 102, 103]);
  info(`cb2da3fd numbers (${hn.length}): ${hn.join(' ')}`);
  res(JSON.stringify(hn) === JSON.stringify(expect), `(c)(i) numbers in file order = BASE's in the same order followed by 91..103: ${JSON.stringify(hn) === JSON.stringify(expect)}`);
  const mid = k4.split('\n').map((l, i) => (l === '## In v0.2.0, since v0.1.0' ? i + 1 : 0)).filter(Boolean);
  if (mid.length !== 1) throw new Error('middle heading count ' + mid.length);
  const before = hn0.filter(x => x[1] < mid[0]).map(x => x[0]), after = hn0.filter(x => x[1] > mid[0]).map(x => x[0]);
  info(`middle heading at line ${mid[0]}; before ${before.length}, after ${after.length}`);
  res(asc(before) && asc(after), `(c)(ii) ascending before the middle heading ${asc(before)}, after it ${asc(after)}`);
  // (d)
  for (const f of ['README.md', 'QUICKSTART.md']) { const x = show(H3, f), y = show(H4, f); res(x === y, `(d) ${f} at cb2da3fd equals at fd0eb20d: ${x === y}`); }
  const names = git(['diff', '--name-only', H3, H4]).trim().split('\n');
  res(JSON.stringify(names) === JSON.stringify(['KNOWN-LIMITATIONS.md']), `files changed fd0eb20d..cb2da3fd: ${names.join(', ')}`);
  res(git(['rev-parse', H4 + '^']).trim() === H3, 'parent of cb2da3fd is fd0eb20d');
  // (e)
  const ns = git(['diff', '--numstat', `${BASE}...${H4}`]).trim().split('\n').map(l => l.split('\t'));
  info(`numstat BASE...cb2da3fd: ${ns.map(x => x.join(' ')).join(' | ')}`);
  res(ns.length === 3, `files in BASE...cb2da3fd: ${ns.length}`);
  for (const [ad, de, f] of ns) if (f === 'KNOWN-LIMITATIONS.md') res(+ad <= 110 && +de <= 30, `(e) KNOWN-LIMITATIONS.md over BASE...cb2da3fd: ${ad} added ${de} removed; at most 110/30`);
} catch (e) { res(false, 'exception ' + e.message); }
console.log(`SUMMARY passes ${passes} fails ${fails}`);
process.exitCode = fails ? 1 : 0;
```

**The run.**
- Command: `node D:/wt-data/docsonly-gate-1218/r/r-45-fourth.cjs > D:/wt-data/docsonly-gate-1218/r/r-46-fourth-output.txt 2>&1`
- Exit code: 0.
- Saved: r-46 (32 lines, 2877 B, sha256 820ee137c43cfc5c2b178b7522d9ad7adcf23e400badf16e1851223e129c3ca2).
- Output, whole and verbatim:

```
PASS ruling has no CR
PASS span out: 1 line, 165 bytes, sha256 9d56690803ed9d02f1f50b72517e016ae18f36f7d625e353a678700db3685b08 vs ruled 1/165/9d56690803ed9d02f1f50b72517e016ae18f36f7d625e353a678700db3685b08
PASS span in: 1 line, 336 bytes, sha256 d6bd70b187f4fdb848bb15576a3f5d5ae55d50bb04ae67b835e3409f399140d8 vs ruled 1/336/d6bd70b187f4fdb848bb15576a3f5d5ae55d50bb04ae67b835e3409f399140d8
INFO fd0eb20d KL: 654 lines, 313472 bytes, sha256 d640e1ac6d0e63ab26bc3a469ac2ab148f3a6dfe11fbc1f7524851ae1643a733, CR false
INFO cb2da3fd KL: 654 lines, 313643 bytes, sha256 f8a3c96c8b922929c927a65987c0d55b5ecd4fed46a1112d175738ff50bd9610, CR false
PASS fd0eb20d KL at the ruling's "head's file" figures 654/313472/d640e1ac6d0e63ab26bc3a469ac2ab148f3a6dfe11fbc1f7524851ae1643a733
PASS span out found in fd0eb20d file: 1
PASS span in absent from fd0eb20d file: 0
INFO composed: 654 lines, 313643 bytes, sha256 f8a3c96c8b922929c927a65987c0d55b5ecd4fed46a1112d175738ff50bd9610
PASS (a) cb2da3fd KL equals fd0eb20d KL with ADV-39's span out replaced by its span in, byte for byte; first diff none
PASS (b) cb2da3fd KL 654/313643/f8a3c96c8b922929c927a65987c0d55b5ecd4fed46a1112d175738ff50bd9610 vs ADV-39 item 4 654/313643/f8a3c96c8b922929c927a65987c0d55b5ecd4fed46a1112d175738ff50bd9610, no CR true
PASS at cb2da3fd: span in 1, span out 0
INFO differing lines (1-based): 641
PASS exactly one line differs: 1
INFO that line's item head (line 640): "100. **After the window is reloaded, the project it held sta"
PASS the differing line lies in item 100
PASS the line differs only by the span: the bytes before and after it are unchanged
INFO bytes before the span on that line: "    "; the span ends with "."; the next bytes: " A reload starts the w"
PASS the span out is the line's first sentence, whole: indent before it, its full stop at its end, the next sentence after one space
PASS the item's comment line follows and is unchanged
INFO cb2da3fd numbers (87): 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 29 42 44 85 17 18 19 20 21 22 23 24 25 26 27 28 30 31 32 33 34 35 36 37 38 39 40 41 45 46 47 51 52 53 54 55 56 57 58 59 60 61 62 64 65 66 67 68 69 70 71 72 73 74 75 76 77 88 91 92 93 94 95 96 97 98 99 100 101 102 103
PASS (c)(i) numbers in file order = BASE's in the same order followed by 91..103: true
INFO middle heading at line 261; before 20, after 67
PASS (c)(ii) ascending before the middle heading true, after it true
PASS (d) README.md at cb2da3fd equals at fd0eb20d: true
PASS (d) QUICKSTART.md at cb2da3fd equals at fd0eb20d: true
PASS files changed fd0eb20d..cb2da3fd: KNOWN-LIMITATIONS.md
PASS parent of cb2da3fd is fd0eb20d
INFO numstat BASE...cb2da3fd: 98 27 KNOWN-LIMITATIONS.md | 133 108 QUICKSTART.md | 58 47 README.md
PASS files in BASE...cb2da3fd: 3
PASS (e) KNOWN-LIMITATIONS.md over BASE...cb2da3fd: 98 added 27 removed; at most 110/30
SUMMARY passes 22 fails 0
```

Every PASS line is printed from the comparison beside it. (a) through (e) all hold.
- **(a)** cb2da3fd's KNOWN-LIMITATIONS.md equals fd0eb20d's file with ADV-39's outgoing span replaced by its incoming span, byte for byte. Both spans were read from the filed ruling's fences.
- **(b)** The result is 654 lines, 313643 B, sha256 f8a3c96c…, which equals ADV-39 item 4's figures. fd0eb20d's file equals the ruling's "head's file" figures.
- **(c)** Both number assertions hold.
  - (i) The numbers equal BASE's in file order, followed by 91..103.
  - (ii) They ascend on each side of "## In v0.2.0, since v0.1.0" (line 261): 20 numbers before it, 67 after.
- **(d)** README.md and QUICKSTART.md are unchanged from fd0eb20d.
- **(e)** Over BASE...cb2da3fd, KNOWN-LIMITATIONS.md has 98 added and 27 removed, within 110/30. There are still three files.

**In so many words: the commit changes one sentence of item 100 and nothing else.**
- It changes one file, KNOWN-LIMITATIONS.md, and one line, 641.
- Item 100's head is on line 640.
- On that line only the span differs. The span out is the line's first sentence, whole, between the indent and " A reload starts…".
- Item 100's comment line and every other byte are unchanged.

## Check 2. The new sentence against the human's answer at AD2 of 2026-11-26

**Source.** The answer is filed in `state/directives/2026-11-26-the-humans-block-i-answers-typed-in-the-advisors-session-ad1-to-ad4-and-the-stop-one-personal-span-withheld.md`, as AD2 of that answer. The result log carries the same answer: the AD2 row of 2026-11-26, condensed in my r-08.

**The answer, verbatim excerpt:** "I saw a line about changed data when i didn't restart the app but i just CTRL+R. Also i saw the line, the project is already opened or something similar."

**The new span, verbatim** (ADV-39's fence, equal to line 641's first two sentences by (a)): "At the sitting of 2026-11-26 the operator pressed Ctrl+R instead of closing and starting the app, and saw a line about changed data and a line that the project was already open, or words like it. Which of the app's lines the first of the two was, and what brought it, has not been established; the rest of this item is about the second."

Each clause, checked:

| Clause (paraphrase) | Against | Holds |
|---|---|---|
| Ctrl+R instead of closing and starting the app | "didn't restart the app but i just CTRL+R" | yes |
| Saw a line about changed data | "I saw a line about changed data" | yes; this is the half that was missing at fd0eb20d |
| And a line that the project was already open, or words like it | "Also i saw the line, the project is already opened or something similar" | yes |
| Which app line the first was, and what brought it, has not been established | The record, check 3 | yes |
| The rest of the item is about the second | Item 100's lines at cb2da3fd | yes. "changed" appears in item 100 only in this first sentence (grep of lines 640–642). The rest of the item covers the reload, the held project, and the `skp.project_open_elsewhere` refusal with its "already open" message. |

The sentence says neither more nor less than the answer. Its one addition is the not-established clause, which is a statement about the record, not about what the human saw, and check 3 proves it true.

## Check 3. What the record establishes about which line it was

**It does not.** Nothing in the record establishes which of the app's lines the "line about changed data" was. The sentence's "has not been established" is true.

What I read for this:

1. **The architect's read, whole for its part on Finding B.** `state/consults/2026-11-26-part-ad-findings-a-b-c-architect-read.md`, section "Finding B — after Ctrl+R, a line about changed data and a line that the project is already open".
   - It names two candidates and calls them candidates:
     - S10, the reopen's changed-file check (`openProject.ts` `changedFileNotice` / `relinkedFileNotice`);
     - the session-ended block carrying `engine.source_changed`'s message.
   - It calls the order of events an inference "not observed".
   - Its subsection is headed, verbatim: "**Which line showed: only the sitting's evidence or a run can tell.**"
2. **ADV-2026-11-26-06 item 5:** it records the line and gives the advisor's "My reading, not checked".
3. **ADV-2026-11-26-09, whole:** the session log may be read, and the reading is to be filed as a consult record.
   - My search of main's `state/consults` for `origin-self-check` found no reading of the 2026-11-26 sitting's log.
   - The reload piece's records mention the log only as a copy to be made. These are the form `governance/forms/frontends/RELOAD-ENDS-THE-OLD-PAGES-OPENS-PREREGISTRATION.md`, the lead-data draft and the form gate, grepped for the log, changed data, S10 and `source_changed`.
4. **`state/consults/2026-12-18-docs-only-piece-after-the-sitting-on-release-v0-2-items-99-to-101-architect-draft.md`** (grep). It says, verbatim: "The record does not settle which line it was or why, and the head's code does not settle it without a run."
5. **`governance/PLAN.yaml`, `governance/CUSTODIAN-QUEUE.json` and `state/CUT-STATE.md`** (grep). Each carries ADV-39 item 10's lead as open: "which line about changed data the human saw at AD2 of 2026-11-26 after a reload".
6. **`frontends/shell/MANUAL-WALKTHROUGH.md`** (grep): only the AD2 row's instruction to record whether such a line appeared.
7. **My second report, check 4:** item 76 may be about it, but the answer does not give the line's words.

Other files that git grep found for "about changed data" are not read beyond their names. Three were filed before the sitting (2026-11-21 and 2026-11-24), so they cannot record an event of 2026-11-26: the P5 words draft report, ADV-2026-11-21-06, and `state/drafts/sitting-script-2026-11-24.md`. The fourth, `state/consults/gates/2026-12-18-…-build-reviewer-3.md`, is my own second report.

Nothing goes to the advisor under this item.

## Check 4. D1 and D2

**D1: closed.** D1 was that item 100's sitting sentence omitted "a line about changed data". The sentence now names that line beside the already-open line (check 2).

**D2: closed.** D2 was that no item names the line. Item 100 now names it, and says that which line it was, and what brought it, has not been established (true, check 3). ADV-39 item 1 rules that one change closes both, and the record leaves nothing stronger available to say.

## Check 5. Which checks of the second report carry

**The diff.** r-44 (the command and figures are given in check 1). Its only effect is line 641 of KNOWN-LIMITATIONS.md, the first sentence of item 100. No code file is in it.

| Second report's check | Does the diff touch what it read? | Carries or read again |
|---|---|---|
| 1 Bytes | Yes, line 641 only | Read again: (a) and (b) above prove cb2da3fd's file is fd0eb20d's, which check 1 proved, with one ruled span replaced. Every other byte carries. |
| 2 Clauses of 99–103 and the item 9 sentence | Item 100 clause 1 only | Clause 1 is read again in checks 2 and 3. Items 99, 101, 102 and 103, the item 9 sentence, and item 100 clauses 2–11 carry. Their text is unchanged, and no code changed, so their code answers stand. |
| 3 Sitting sentences | Item 100's sentence | Read again in check 2: now holds. Items 99 and 101 carry. Total 3 of 3. |
| 4 Fault rows | No; item numbers are unchanged ((c)(i)) | Carries: 13 rows, each with an item. The part-row gap it named ("line about changed data" named by no item) is now named by item 100. |
| 5 QUICKSTART "first vertex" | No; QUICKSTART unchanged ((d)) | Carries |
| 6 Item 7 reading (the twelve marked statements, `surfaceRegistry.ts`) | No; no code changed | Carries |
| 7 Which first checks carry | No. The first report's quoted-string check is untouched because the new span holds no backtick or italic quote. Items 68 and 98 and QUICKSTART are untouched. | Carries |
| 8 Posture | No (see check 6) | Carries; restated below |

## Check 6. Posture

- Posture (a), what docs/09 covers: changes nothing.
- Posture (b), how the data plane admits a consumer (ADR-019/020): changes nothing.
- Posture (c), what the page may call (commands, capabilities/): changes nothing.
- Posture (d), integration binaries: reaches none.

The diff is still of the three root Markdown files (KNOWN-LIMITATIONS.md, QUICKSTART.md and README.md); BASE...cb2da3fd lists exactly these three. Since fd0eb20d it changes KNOWN-LIMITATIONS.md alone, by one line. No code or config changed, so the first report's basis stands: no build reads these files and no bundle ships them.

## Findings

**Correctness:** none.

**Evidence:** none.
- Every byte and figure equals the ruling's.
- The change is one sentence of item 100.
- The new sentence says what the answer says.
- Nothing in the record establishes which line it was.
- So nothing goes to the advisor under the message's four conditions.

**Architecture:** none.

**Documentation:** none.

Two notes. Neither is a finding, neither blocks, and neither asks for a word to change:
- **Note A.** The human's answer ties the changed-data line to Ctrl+R in so many words, and adds the already-open line with "Also". The sentence places both after Ctrl+R.
  - This follows the answer's own sequence, ADV-2026-11-26-06 item 5 and the architect's read.
  - That framing was in the fd0eb20d sentence too, and the second report's check 3 accepted it.
  - I record it only so that the reading is visible.
- **Note B.** "the first of the two" refers to the first line named in the sentence, not to which line appeared first. The sentence claims no order of appearance, which matters because the architect's read infers the refusal plausibly came first.

## Commands of this phase (each exit 0 unless stated)

1. The three precondition commands (table above).
2. `cat -n` of ADV-2026-12-18-39, piped through `cut -c1-2000`, with `wc -l -c`: 35 lines, 4083 B.
3. `ls D:/wt/read-main-96c59237/governance/forms/ | grep -i 'docs-only-piece-after-the-sitting'`: rc=1, no output, because the form is in a subfolder.
4. `git -C D:/wt/read-main-96c59237 grep -l -F -e 'Amendment 6' 96c59237… -- governance/forms state | cut … | grep -i -E 'docs-only|sitting' | head`: found the form under `governance/forms/root/`.
5. Of the form: `wc -l -c` (124 lines, 23119 B), a `grep -n` of its headings, and `sed -n` of the "Amendment 6" section, read whole.
6. The numstat into r-43 and the diff into r-44 (check 1). Then `cut -c1-300` of r-44 (my own diff file, read at its first 300 columns), and the commit's `git log`, with any line holding `@` or a sign-off filtered out.
7. The script: written by a quoted here-document (r-45), run once (r-46), r-46 read with `cut -c1-400`.
8. `wc -c` and `sha256sum` of r-40 to r-43, r-45 and r-46, in one loop with absolute paths and no cd. In the same call, `git ls-tree` of `state/consults` at 96c59237, grepped for the architect's read.
9. The architect's read: `wc` (157 lines, 18622 B), a `grep -n` of its headings, and `sed -n` of the "Finding B" section, read whole.
10. `git grep -l -i -E 'line about changed data|about changed data'` at 96c59237: 17 files.
11. ADV-2026-11-26-09, read whole with `cat`, `fold` and `cut`.
12. `git ls-tree` of `state/consults` grepped for session-log readings, and `git grep -l 'ADV-2026-11-26-09'`.
13. A grep of the reload piece's form, the lead-data draft and the form gate for the log, changed data, S10 and `source_changed`.
14. A grep of PLAN.yaml, CUT-STATE.md, CUSTODIAN-QUEUE.json, the 12-17 gate reviewer report and MANUAL-WALKTHROUGH.md for "about changed data".
15. `git grep -l 'origin-self-check'` in `state/consults` at 96c59237.
16. `git show` of the human's block (i) answers file at 96c59237, grepped for the AD2 answer.
17. `grep -n` of my own r-30 for checks 3 to 6. It printed lines 95, 96, 133 and 135.
18. The filed second report: `wc`, a `grep -n` of its headings, and `sed -n` of checks 2 (its start) to 8.
19. `git show` of KNOWN-LIMITATIONS.md at cb2da3fd, lines 640–642 by `sed -n`, grepped for "changed", "already open", backticks and asterisks.
20. A grep of the 12-18 architect draft for "changed data".

## Files read

**Whole:**
- `state/directives/2026-12-18-advisor-ruling-adv-2026-12-18-39-d1-and-d2-closed-by-one-change-to-item-100-a-fourth-commit-the-reviewers-reading-of-it.md`
- `state/directives/2026-11-26-advisor-ruling-adv-2026-11-26-09-the-sittings-session-log-may-be-read-read-only-the-onedrive-run-not-placed.md`
- r-44 and r-46 in my folder.

**In part:**
- `governance/forms/root/V0-2-DOCS-ONLY-PIECE-AFTER-THE-SITTING-PREREGISTRATION.md`: its headings, and the "Amendment 6" section whole.
- `state/consults/2026-11-26-part-ad-findings-a-b-c-architect-read.md`: its headings, and the "Finding B" section whole.
- `state/consults/gates/2026-12-18-docs-only-piece-after-the-sitting-on-release-v0-2-build-reviewer-3.md`: its headings, and checks 2 (its start) to 8.
- KNOWN-LIMITATIONS.md at fd0eb20d and cb2da3fd: whole by the script; lines 640–642 by grep.
- README.md and QUICKSTART.md at fd0eb20d and cb2da3fd: compared whole by the script.
- KNOWN-LIMITATIONS.md at BASE: numbered heads, by the script.
- By grep only:
  - `state/directives/2026-11-26-the-humans-block-i-answers-typed-in-the-advisors-session-ad1-to-ad4-and-the-stop-one-personal-span-withheld.md`, the AD2 answer;
  - `governance/forms/frontends/RELOAD-ENDS-THE-OLD-PAGES-OPENS-PREREGISTRATION.md`;
  - `state/drafts/reload-ends-the-old-pages-opens-form-input-lead-data.draft.md`;
  - `state/consults/gates/2026-11-26-reload-ends-the-old-pages-opens-form-gate-architect.md`;
  - `governance/PLAN.yaml`, `state/CUT-STATE.md` and `governance/CUSTODIAN-QUEUE.json`;
  - `state/consults/gates/2026-12-17-sitting-result-logs-second-piece-on-release-v0-2-gate-reviewer.md`;
  - `frontends/shell/MANUAL-WALKTHROUGH.md`;
  - `state/consults/2026-12-18-docs-only-piece-after-the-sitting-on-release-v0-2-items-99-to-101-architect-draft.md`;
  - my r-30, four lines.
- From the phase-3 notes: ADV-2026-11-26-06 item 5, as quoted in my second report's record.

REPORT PATH: state/consults/gates/2026-12-18-docs-only-piece-after-the-sitting-on-release-v0-2-build-reviewer-4.md

No call was refused.
