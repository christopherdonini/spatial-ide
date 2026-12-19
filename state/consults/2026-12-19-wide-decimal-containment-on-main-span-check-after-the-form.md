**A consult, not gate evidence:** the span check of the wide-decimal containment's form, run by the custodian after the form's commit and before the form gates, as the form's section "The span check" orders.

*Custodian's filing note: run on 2026-12-19 at main 5dab44953ae761cbf8d37c41e01a5bb4cc87d356, read only (git and gh). The script and its output follow whole; the output file is 3109 bytes, sha256 0ac06d695e9785982735d3e261589327410a6f822fcaf979b01cecbaff79d837; the script is 2712 bytes, sha256 95100594b68d4acd7041fbc697b607df4176ec9f99e9780234a366ec240d604c. Each hit goes to the advisor before the form gates.*

---

## What it found

- **Open pull requests:** one, pull request 455 (the version piece, against `release/v0.2`); it names none of the watched files. Pull request 454, which the form expected among the hits while open, merged before the check ran.
- **Remote branches:** 24 whose diff from `origin/main` names a watched file. The custodian's reading of each, by `git merge-base --is-ancestor` and gh:
  - 21 are contained in `origin/release/v0.2` (the branch itself, its merged pieces, and `pr-413`). Each names `KNOWN-LIMITATIONS.md` or `engine/src/dataset.rs` through the branch's own commits, which come to main only by the one merge after the tag (the human's message of 2026-11-26).
  - `cut/version-fields-0-2-0-on-release-v0-2` (pull request 455) is not yet in `release/v0.2`; it names the same two files only through its base, `release/v0.2`, and its own commit changes five files under `frontends/shell/`, none watched.
  - `cut/b1-close-nul-names`: its pull request 143 merged into main on 2026-09-29; the branch's commits are not ancestors of main, so its old diff still names `engine/src/dataset.rs` and `engine/src/fixture.rs`.
  - `cut/e2e-launched-app-webview-data-folder`: no pull request; its node ended unmerged by ADV-2026-12-04-10. Its diff names `frontends/shell/e2e/README.md`.
- **Branch errors:** none.

## The script

```
// The wide-decimal containment form's span check (its section "The span check"): every open pull request whose
// changed files include a §7 file or the form's path; every remote branch whose origin/main...origin/<b> diff names one.
// Usage: node it <out-file>. Read-only: git and gh only.
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
const OUT = process.argv[2];
if (!OUT || fs.existsSync(OUT)) throw new Error('out');
const R = 'C:/dev/spatial-ide';
const FORM = 'governance/forms/engine/WIDE-DECIMAL-ABOVE-PRECISION-38-SET-ASIDE-BY-NAME-FULL-PREREGISTRATION.md';
const run = (cmd, args) => execFileSync(cmd, args, { cwd: R, encoding: 'utf8', maxBuffer: 1 << 28, timeout: 120000 });
// The §7 files, read from the committed form itself.
const form = fs.readFileSync(R + '/' + FORM, 'utf8');
const sec = form.slice(form.indexOf('\n## §7. Ceilings\n'), form.indexOf('\n## §8. Block on sight\n'));
const files = [...sec.matchAll(/^\| `([^`]+)`(?: \(new\))? \| \d+ \|$/gm)].map((m) => m[1]);
if (files.length !== 8) throw new Error('§7 rows ' + files.length);
const watch = new Set([...files, FORM]);
const lines = [];
const out = (s) => { lines.push(s); };
out('main ' + run('git', ['rev-parse', 'origin/main']).trim());
out('watched ' + [...watch].join(' '));
// Open pull requests.
const prs = JSON.parse(run('gh', ['pr', 'list', '--state', 'open', '--limit', '200', '--json', 'number,headRefName,baseRefName,isDraft']));
out('open prs ' + prs.length);
let hitsPr = 0;
for (const p of prs) {
  const f = JSON.parse(run('gh', ['pr', 'view', String(p.number), '--json', 'files'])).files.map((x) => x.path);
  const h = f.filter((x) => watch.has(x));
  out(`pr ${p.number} base ${p.baseRefName} head ${p.headRefName} files ${f.length} hits ${h.length ? h.join(' ') : '-'}`);
  if (h.length) hitsPr++;
}
// Remote branches.
const refs = run('git', ['for-each-ref', '--format=%(refname:short)', 'refs/remotes/origin']).split('\n').filter((x) => x && x !== 'origin/HEAD' && x !== 'origin/main' && x !== 'origin');
out('remote branches ' + refs.length);
let hitsBr = 0, errs = 0;
for (const b of refs) {
  let f;
  try { f = run('git', ['diff', '--name-only', 'origin/main...' + b]).split('\n').filter(Boolean); }
  catch (e) { out(`branch ${b} ERROR ${String(e.message).split('\n')[0]}`); errs++; continue; }
  const h = f.filter((x) => watch.has(x));
  if (h.length) { out(`branch ${b} hits ${h.join(' ')}`); hitsBr++; }
}
out(`SUMMARY open prs with hits ${hitsPr}; branches with hits ${hitsBr}; branch errors ${errs}`);
fs.writeFileSync(OUT, lines.join('\n') + '\n', { flag: 'wx' });
console.log(lines.filter((l) => !l.startsWith('pr ') || !l.endsWith('hits -')).join('\n'));
```

## Its output

```
main 5dab44953ae761cbf8d37c41e01a5bb4cc87d356
watched engine/src/dataset.rs engine/src/fixture.rs engine/tests/wide_decimal_set_aside.rs kernel/tests/wide_decimal_set_aside_skp.rs kernel/tests/manual_walkthrough_fixtures.rs frontends/shell/e2e/wide-decimal.mjs frontends/shell/e2e/README.md KNOWN-LIMITATIONS.md governance/forms/engine/WIDE-DECIMAL-ABOVE-PRECISION-38-SET-ASIDE-BY-NAME-FULL-PREREGISTRATION.md
open prs 1
pr 455 base release/v0.2 head cut/version-fields-0-2-0-on-release-v0-2 files 5 hits -
remote branches 342
branch origin/cut/b1-close-nul-names hits engine/src/dataset.rs engine/src/fixture.rs
branch origin/cut/docs-only-piece-after-the-sitting-on-release-v0-2 hits KNOWN-LIMITATIONS.md engine/src/dataset.rs
branch origin/cut/e2e-launched-app-webview-data-folder hits frontends/shell/e2e/README.md
branch origin/cut/known-limitations-covering-value-fault-on-release-v0-2 hits KNOWN-LIMITATIONS.md engine/src/dataset.rs
branch origin/cut/known-limitations-item-104-wide-decimal-on-release-v0-2 hits KNOWN-LIMITATIONS.md engine/src/dataset.rs
branch origin/cut/known-limitations-n1-accepted-case-on-release-v0-2 hits KNOWN-LIMITATIONS.md engine/src/dataset.rs
branch origin/cut/sitting-result-logs-on-release-v0-2 hits KNOWN-LIMITATIONS.md engine/src/dataset.rs
branch origin/cut/sitting-result-logs-second-piece-on-release-v0-2 hits KNOWN-LIMITATIONS.md engine/src/dataset.rs
branch origin/cut/strings-3-and-19-twin-on-release-v0-2 hits KNOWN-LIMITATIONS.md engine/src/dataset.rs
branch origin/cut/strings-ac10-wording-5-twin-on-release-v0-2 hits KNOWN-LIMITATIONS.md engine/src/dataset.rs
branch origin/cut/strings-block-v-the-twenty-marks-twin-on-release-v0-2 hits KNOWN-LIMITATIONS.md engine/src/dataset.rs
branch origin/cut/strings-g-ac10-shell-wordings-twin-on-release-v0-2 hits KNOWN-LIMITATIONS.md engine/src/dataset.rs
branch origin/cut/strings-g-ac10-wire-refusals-twin-on-release-v0-2 hits KNOWN-LIMITATIONS.md engine/src/dataset.rs
branch origin/cut/strings-g-ad-twin-on-release-v0-2 hits KNOWN-LIMITATIONS.md engine/src/dataset.rs
branch origin/cut/strings-g-n1-twin-on-release-v0-2 hits KNOWN-LIMITATIONS.md engine/src/dataset.rs
branch origin/cut/strings-g-n2-twin-on-release-v0-2 hits KNOWN-LIMITATIONS.md engine/src/dataset.rs
branch origin/cut/strings-g-st-twin-on-release-v0-2 hits KNOWN-LIMITATIONS.md engine/src/dataset.rs
branch origin/cut/strings-g-y4-twin-on-release-v0-2 hits KNOWN-LIMITATIONS.md engine/src/dataset.rs
branch origin/cut/strings-n2-twin-on-release-v0-2 hits KNOWN-LIMITATIONS.md engine/src/dataset.rs
branch origin/cut/v0-2-known-limitations-item-76-online-only-first-open hits KNOWN-LIMITATIONS.md engine/src/dataset.rs
branch origin/cut/v0-2-open-path-hive-key-and-footer-column-fix hits KNOWN-LIMITATIONS.md engine/src/dataset.rs
branch origin/cut/version-fields-0-2-0-on-release-v0-2 hits KNOWN-LIMITATIONS.md engine/src/dataset.rs
branch origin/pr-413 hits KNOWN-LIMITATIONS.md engine/src/dataset.rs
branch origin/release/v0.2 hits KNOWN-LIMITATIONS.md engine/src/dataset.rs
SUMMARY open prs with hits 0; branches with hits 24; branch errors 0
```

## The classification

```
origin/cut/b1-close-nul-names in-main=no in-v02=no
origin/cut/docs-only-piece-after-the-sitting-on-release-v0-2 in-main=no in-v02=yes
origin/cut/e2e-launched-app-webview-data-folder in-main=no in-v02=no
origin/cut/known-limitations-covering-value-fault-on-release-v0-2 in-main=no in-v02=yes
origin/cut/known-limitations-item-104-wide-decimal-on-release-v0-2 in-main=no in-v02=yes
origin/cut/known-limitations-n1-accepted-case-on-release-v0-2 in-main=no in-v02=yes
origin/cut/sitting-result-logs-on-release-v0-2 in-main=no in-v02=yes
origin/cut/sitting-result-logs-second-piece-on-release-v0-2 in-main=no in-v02=yes
origin/cut/strings-3-and-19-twin-on-release-v0-2 in-main=no in-v02=yes
origin/cut/strings-ac10-wording-5-twin-on-release-v0-2 in-main=no in-v02=yes
origin/cut/strings-block-v-the-twenty-marks-twin-on-release-v0-2 in-main=no in-v02=yes
origin/cut/strings-g-ac10-shell-wordings-twin-on-release-v0-2 in-main=no in-v02=yes
origin/cut/strings-g-ac10-wire-refusals-twin-on-release-v0-2 in-main=no in-v02=yes
origin/cut/strings-g-ad-twin-on-release-v0-2 in-main=no in-v02=yes
origin/cut/strings-g-n1-twin-on-release-v0-2 in-main=no in-v02=yes
origin/cut/strings-g-n2-twin-on-release-v0-2 in-main=no in-v02=yes
origin/cut/strings-g-st-twin-on-release-v0-2 in-main=no in-v02=yes
origin/cut/strings-g-y4-twin-on-release-v0-2 in-main=no in-v02=yes
origin/cut/strings-n2-twin-on-release-v0-2 in-main=no in-v02=yes
origin/cut/v0-2-known-limitations-item-76-online-only-first-open in-main=no in-v02=yes
origin/cut/v0-2-open-path-hive-key-and-footer-column-fix in-main=no in-v02=yes
origin/cut/version-fields-0-2-0-on-release-v0-2 in-main=no in-v02=no
origin/pr-413 in-main=no in-v02=yes
origin/release/v0.2 in-main=no in-v02=yes
```
