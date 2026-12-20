VERDICT: PASS WITH NOTES — the message piece at 50828650; own bounds check OK; file outside the change byte-equal; new line as ruled; item 4 search clear; other callers unchanged; worker's fmt exits 0/0/0; worker's run exit 0; posture (a) unchanged (b) unchanged (c) unchanged (d) one message only

Reviewed: cut/build-index-observed-message-literal-run-of-spaces @ 50828650abdfe7ec874266226c82a3e4cfb972c1 (BASE 1891d48d99b9db3d58dbc197140a3a6b79d5e4a7, range BASE...HEAD, PR 461, draft).

The two notes are both Documentation findings. Neither blocks, and both are must-fix before the merge. There are no Correctness, Evidence or Architecture findings.

## Check 1. The form's bounds, by my own script

I wrote the script once, `D:/wt-data/sn-gate-1219/r/r-01-bounds.mjs`, with a quoted here-document. I ran it once, in the foreground:
`timeout 120 node D:/wt-data/sn-gate-1219/r/r-01-bounds.mjs > D:/wt-data/sn-gate-1219/r/r-02-bounds-output.txt 2>&1; echo "exit=$?"` gave `exit=0`.

The script, whole:
```
// r-01: the form's bounds for build-index-observed-message-literal-run-of-spaces. Read-only.
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
const REPO = "D:/wt/sn-1219";
const BASE = "1891d48d99b9db3d58dbc197140a3a6b79d5e4a7";
const HEAD = "50828650abdfe7ec874266226c82a3e4cfb972c1";
const FILE = "engine/src/dataset.rs";
const git = (...a) => execFileSync("git", ["-C", REPO, ...a], { maxBuffer: 64 * 1024 * 1024 });
const gs = (...a) => git(...a).toString("utf8");
let fails = 0;
const verdict = (ok, label) => { if (!ok) fails++; console.log(`${ok ? "PASS" : "FAIL"} ${label}`); };

// 1. files in BASE...HEAD
const files = gs("diff", "--name-only", `${BASE}...${HEAD}`).split("\n").filter(Boolean);
console.log(`files in BASE...HEAD: ${JSON.stringify(files)}`);
verdict(files.length === 1 && files[0] === FILE, `files === [${FILE}]: got ${files.length} file(s)`);

// 2. numstat
const ns = gs("diff", "--numstat", `${BASE}...${HEAD}`).split("\n").filter(Boolean);
console.log(`numstat: ${JSON.stringify(ns)}`);
const [add, del, nf] = (ns[0] || "").split("\t");
verdict(ns.length === 1 && add === "1" && del === "3" && nf === FILE, `numstat added=${add} removed=${del} file=${nf}`);

// 3. one commit, one parent, BASE
const log = gs("log", "--format=%H %P", `${BASE}..${HEAD}`).split("\n").filter(Boolean);
console.log(`commits in BASE..HEAD: ${JSON.stringify(log)}`);
const parts = (log[0] || "").split(" ");
verdict(log.length === 1 && parts[0] === HEAD && parts.length === 2 && parts[1] === BASE,
  `commits=${log.length}, commit=${parts[0]}, parents=${parts.length - 1}, parent=${parts[1]}`);

// 4. file at HEAD vs BASE with the three lines replaced by the ruled line
const baseBuf = git("show", `${BASE}:${FILE}`);
const headBuf = git("show", `${HEAD}:${FILE}`);
const baseLines = baseBuf.toString("utf8").split("\n");
const litIdx = baseLines.map((l, i) => [l, i]).filter(([l]) => /nothing to +index in this slice"/.test(l) && /^\s*", so there is/.test(l)).map(([, i]) => i);
console.log(`BASE: lines (1-based) holding the literal alone: ${JSON.stringify(litIdx.map((i) => i + 1))}`);
const li = litIdx[0];
console.log(`BASE line before: ${JSON.stringify(baseLines[li - 1])}`);
console.log(`BASE literal line: ${JSON.stringify(baseLines[li])}`);
console.log(`BASE line after:  ${JSON.stringify(baseLines[li + 1])}`);
// the ruled single line, as ADV-2026-12-19-41 item 1 fences it (fence indented three spaces)
const adv41 = readFileSync(`${REPO}/state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-41-the-message-piece-takes-the-formatters-layout-one-line-in-three-out.md`, "utf8").split("\n");
const fenced = adv41.filter((l) => l.includes("detail: self.no_covering_bbox_detail("));
console.log(`ADV-41 fenced line(s), raw: ${JSON.stringify(fenced)}`);
const ruled = fenced[0].slice(3); // drop the list's three-space fence indent
const formBuilt = " ".repeat(12) + 'detail: self.no_covering_bbox_detail(", so there is nothing to index in this slice"),';
verdict(ruled === formBuilt, `ADV-41 fenced line (less 3 indent) === twelve spaces + form's text`);
const expected = [...baseLines.slice(0, li - 1), formBuilt, ...baseLines.slice(li + 2)].join("\n");
const expBuf = Buffer.from(expected, "utf8");
let off = -1;
const n = Math.max(expBuf.length, headBuf.length);
for (let i = 0; i < n; i++) { if (expBuf[i] !== headBuf[i]) { off = i; break; } }
console.log(`expected bytes=${expBuf.length}, HEAD bytes=${headBuf.length}, BASE bytes=${baseBuf.length}`);
verdict(off === -1, off === -1 ? "HEAD file === BASE with the three lines replaced: equal" : `first differing byte at offset ${off}`);

// 5. the single line at HEAD
const headLines = headBuf.toString("utf8").split("\n");
const hl = headLines.map((l, i) => [l, i]).filter(([l]) => l.includes("detail: self.no_covering_bbox_detail(\", so there is nothing to"));
for (const [l, i] of hl) console.log(`HEAD line ${i + 1}: ${JSON.stringify(l)}`);
const line = hl.length === 1 ? hl[0][0] : "";
const lead = line.length - line.trimStart().length;
const leadAllSpaces = /^ *$/.test(line.slice(0, lead));
const lit = (line.match(/no_covering_bbox_detail\("([^"]*)"\)/) || [])[1];
console.log(`leading whitespace before detail: ${lead} char(s), all spaces: ${leadAllSpaces}`);
console.log(`literal text: ${JSON.stringify(lit)}`);
verdict(hl.length === 1 && lead === 12 && leadAllSpaces, `twelve spaces before detail: ${lead}`);
verdict(lit === ", so there is nothing to index in this slice", `literal === ", so there is nothing to index in this slice"`);

// 6. pattern lines at BASE and HEAD
const pat = /nothing to +index in this slice/;
for (const [tag, ls] of [["BASE", baseLines], ["HEAD", headLines]]) {
  const hits = ls.map((l, i) => [l, i]).filter(([l]) => pat.test(l));
  console.log(`${tag}: ${hits.length} line(s) match /nothing to +index in this slice/`);
  for (const [l, i] of hits) {
    const run = l.match(/nothing to( +)index/)[1].length;
    console.log(`  ${tag} line ${i + 1} (spaces before index: ${run}): ${JSON.stringify(l)}`);
  }
  if (tag === "HEAD") {
    const runs = hits.map(([l]) => l.match(/nothing to( +)index/)[1].length);
    verdict(hits.length === 2 && runs.every((r) => r === 1), `HEAD: two lines, each one space before index: count=${hits.length}, runs=${JSON.stringify(runs)}`);
  }
}
console.log(fails === 0 ? "BOUNDS-OK" : `BOUNDS-FAIL (${fails})`);
process.exit(fails === 0 ? 0 : 1);
```

Its output, whole (verbatim, from `D:/wt-data/sn-gate-1219/r/r-02-bounds-output.txt`):
```
files in BASE...HEAD: ["engine/src/dataset.rs"]
PASS files === [engine/src/dataset.rs]: got 1 file(s)
numstat: ["1\t3\tengine/src/dataset.rs"]
PASS numstat added=1 removed=3 file=engine/src/dataset.rs
commits in BASE..HEAD: ["50828650abdfe7ec874266226c82a3e4cfb972c1 1891d48d99b9db3d58dbc197140a3a6b79d5e4a7"]
PASS commits=1, commit=50828650abdfe7ec874266226c82a3e4cfb972c1, parents=1, parent=1891d48d99b9db3d58dbc197140a3a6b79d5e4a7
BASE: lines (1-based) holding the literal alone: [818]
BASE line before: "            detail: self.no_covering_bbox_detail("
BASE literal line: "                \", so there is nothing to                      index in this slice\","
BASE line after:  "            ),"
ADV-41 fenced line(s), raw: ["               detail: self.no_covering_bbox_detail(\", so there is nothing to index in this slice\"),"]
PASS ADV-41 fenced line (less 3 indent) === twelve spaces + form's text
expected bytes=140866, HEAD bytes=140866, BASE bytes=140918
PASS HEAD file === BASE with the three lines replaced: equal
HEAD line 817: "            detail: self.no_covering_bbox_detail(\", so there is nothing to index in this slice\"),"
leading whitespace before detail: 12 char(s), all spaces: true
literal text: ", so there is nothing to index in this slice"
PASS twelve spaces before detail: 12
PASS literal === ", so there is nothing to index in this slice"
BASE: 2 line(s) match /nothing to +index in this slice/
  BASE line 818 (spaces before index: 22): "                \", so there is nothing to                      index in this slice\","
  BASE line 1074 (spaces before index: 1): "    /// shared fact, e.g. `\", so there is nothing to index in this slice\"` — empty where a call"
HEAD: 2 line(s) match /nothing to +index in this slice/
  HEAD line 817 (spaces before index: 1): "            detail: self.no_covering_bbox_detail(\", so there is nothing to index in this slice\"),"
  HEAD line 1072 (spaces before index: 1): "    /// shared fact, e.g. `\", so there is nothing to index in this slice\"` — empty where a call"
PASS HEAD: two lines, each one space before index: count=2, runs=[1,1]
BOUNDS-OK
```

I also read the diff, each with `timeout 30` and exit 0:
- `git -C D:/wt/sn-1219 diff BASE...HEAD`: one hunk in `build_index_observed`. It takes out three lines (`detail: self.no_covering_bbox_detail(`, then the literal with 22 spaces, then `),`) and puts in the one line shown above.
- `--numstat` printed `1	3	engine/src/dataset.rs`.
- `git log --format=%H%x20%P BASE..HEAD` printed `50828650abdfe7ec874266226c82a3e4cfb972c1 1891d48d99b9db3d58dbc197140a3a6b79d5e4a7`.

The new line is 97 columns wide. The repository root has no `rustfmt.toml` (`git show HEAD:rustfmt.toml` returned "fatal: path 'rustfmt.toml' does not exist"), so the default width of 100 applies. I ran no formatter myself.

## Check 2. The ADV-2026-12-19-27 item 4 search, again, at HEAD

I wrote a script, `D:/wt-data/sn-gate-1219/r/r-03-search.sh`, with a quoted here-document, and ran it once:
`timeout 120 sh D:/wt-data/sn-gate-1219/r/r-03-search.sh > D:/wt-data/sn-gate-1219/r/r-07-search-output.txt 2>&1` gave `exit=0`.

The script runs in the checkout, which is at HEAD and clean (0 porcelain lines). Each git grep output is piped through `sed -E 's/:([0-9]+):/ (line \1): /'`, so that no path is followed by a colon and a digit. The script, whole:
```
#!/bin/sh
# r-03: item 4 search again, at the checkout (HEAD). Line numbers are rewritten "(line N)" by sed, so no path is followed by a colon and a digit.
R=D:/wt/sn-1219
echo "HEAD of checkout: $(git -C $R rev-parse HEAD)"
echo "porcelain lines: $(git -C $R status --porcelain | wc -l)"
echo "=== A. git grep -n -E 'index in this slice' over every tracked file"
git -C $R grep -n -E "index in this slice" | sed -E 's/:([0-9]+):/ (line \1): /'
echo "A rc(grep)=$(git -C $R grep -q -E 'index in this slice'; echo $?)"
echo "=== B. NoCoveringBbox hits in engine/tests kernel/tests protocol frontends"
git -C $R grep -n -E "NoCoveringBbox" -- engine/tests kernel/tests protocol frontends | sed -E 's/:([0-9]+):/ (line \1): /'
echo "=== C. files in those trees holding both NoCoveringBbox and 'nothing to'"
git -C $R grep -l -E "NoCoveringBbox" -- engine/tests kernel/tests protocol frontends | sort > D:/wt-data/sn-gate-1219/r/r-04-files-ncb.txt
git -C $R grep -l -E "nothing to" -- engine/tests kernel/tests protocol frontends | sort > D:/wt-data/sn-gate-1219/r/r-05-files-nothing-to.txt
comm -12 D:/wt-data/sn-gate-1219/r/r-04-files-ncb.txt D:/wt-data/sn-gate-1219/r/r-05-files-nothing-to.txt > D:/wt-data/sn-gate-1219/r/r-06-files-both.txt
echo "files with NoCoveringBbox: $(wc -l < D:/wt-data/sn-gate-1219/r/r-04-files-ncb.txt); with 'nothing to': $(wc -l < D:/wt-data/sn-gate-1219/r/r-05-files-nothing-to.txt); both: $(wc -l < D:/wt-data/sn-gate-1219/r/r-06-files-both.txt)"
for f in $(cat D:/wt-data/sn-gate-1219/r/r-06-files-both.txt); do
  echo "--- $f: 'nothing to' hits"
  git -C $R grep -n -E "nothing to" -- "$f" | sed -E 's/:([0-9]+):/ (line \1): /'
done
echo "=== D. 'nothing to' followed by spaces then 'index', or 'to index in', in those trees"
git -C $R grep -n -E "nothing to +index|to index in" -- engine/tests kernel/tests protocol frontends | sed -E 's/:([0-9]+):/ (line \1): /'
echo "D rc(grep)=$(git -C $R grep -q -E 'nothing to +index|to index in' -- engine/tests kernel/tests protocol frontends; echo $?)"
echo "=== E. KNOWN-LIMITATIONS and walkthrough files holding 'nothing to' and 'index'"
git -C $R ls-files | grep -E "KNOWN-LIMITATIONS|WALKTHROUGH" 
git -C $R grep -n -E "nothing to +index|index in this slice" -- '*KNOWN-LIMITATIONS*' '*WALKTHROUGH*'
echo "E rc(grep)=$(git -C $R grep -q -E 'nothing to +index|index in this slice' -- '*KNOWN-LIMITATIONS*' '*WALKTHROUGH*'; echo $?)"
```

Its output, whole, except as noted. The E section's list of 33 form file names under `governance/forms/` is left out here; it is in `r-07` and holds no match. The E section's one grep hit was not piped through sed by my script, so I show it here in the "(line N)" form; that is the only change I made to the output.
```
HEAD of checkout: 50828650abdfe7ec874266226c82a3e4cfb972c1
porcelain lines: 0
=== A. git grep -n -E 'index in this slice' over every tracked file
engine/src/dataset.rs (line 817):             detail: self.no_covering_bbox_detail(", so there is nothing to index in this slice"),
engine/src/dataset.rs (line 1072):     /// shared fact, e.g. `", so there is nothing to index in this slice"` — empty where a call
governance/forms/engine/BUILD-INDEX-OBSERVED-MESSAGE-RUN-OF-SPACES-PREREGISTRATION.md (line 11): Change: [... the form's Change line, whole in r-07 ...]
governance/forms/engine/BUILD-INDEX-OBSERVED-MESSAGE-RUN-OF-SPACES-PREREGISTRATION.md (line 13): Tests+mutation: [... the form's Tests+mutation line, whole in r-07 ...]
state/consults/2026-10-09-covering-names-missing-column-worker-report-1.md (line 111): - A pre-existing oddity, not mine and not changed: `build_index_observed`'s `why` text in `engine/src/dataset.rs` contains a run of spaces ("nothing to      index in this slice"). It is declared unchanged, so a refusal from `build_index` reads that way.
state/consults/gates/2026-09-29-a2-1-gate1-reviewer.md (line 69): - The three `NoCoveringBbox` sites share `no_covering_bbox_detail`. The default text is byte-identical to main's; I compared the `index in this slice` spacing with `od -c`.
state/consults/gates/2026-12-19-wide-decimal-above-precision-38-read-as-a-number-comments-reviewer.md (line 104): One observation outside the commit, and not a finding of this gate: in `build_index_observed`, the `why` literal holds a run of spaces, ", so there is nothing to" followed by about 22 spaces, then "index in this slice". It is already on origin/main (r-15-literal.txt, count 1 there), and C does not touch it.
state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-27-...-in-one-message.md (line 12):    - Before, in the literal: `, so there is nothing to`, then 22 spaces, then `index in this slice`.
state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-27-...-in-one-message.md (line 13):    - After: `, so there is nothing to index in this slice`, with one space. No other byte of the file changes: one line, one in and one out.
state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-41-...-one-line-in-three-out.md (line 10):                detail: self.no_covering_bbox_detail(", so there is nothing to index in this slice"),
state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-41-...-one-line-in-three-out.md (line 15): 2. **What this replaces.** In ADV-2026-12-19-27 item 3, for "one line, one in and one out" read "one line in and three out, in the formatter's layout". The message's text stays as that item rules it: `, so there is nothing to index in this slice`, with one space.
A rc(grep)=0
=== B. NoCoveringBbox hits in engine/tests kernel/tests protocol frontends
[33 hits, in engine/tests/b1_projection_hostile_covering.rs, b1_projection_hostile_names.rs, covering_case_collision.rs, covering_names_missing_column.rs, slice.rs and wide_decimal_set_aside.rs; kernel/tests/skp_projection.rs and typed_terminal_codes.rs; protocol/skp/SKP-V0.md. All are whole in r-07; each is classified below.]
=== C. files in those trees holding both NoCoveringBbox and 'nothing to'
files with NoCoveringBbox: 9; with 'nothing to': 62; both: 3
--- engine/tests/covering_names_missing_column.rs: 'nothing to' hits
engine/tests/covering_names_missing_column.rs (line 100):                               assumed and there is nothing to convict";
--- kernel/tests/typed_terminal_codes.rs: 'nothing to' hits
kernel/tests/typed_terminal_codes.rs (line 385): /// client matching a different code would find nothing to match.
--- protocol/skp/SKP-V0.md: 'nothing to' hits
protocol/skp/SKP-V0.md (line 410): is untouched too — it stays the pure, in-memory, no-IO command §1 describes, with nothing to say
protocol/skp/SKP-V0.md (line 569): predicate: there is nothing to measure "first pixels" against until a matching row is found. Not
=== D. 'nothing to' followed by spaces then 'index', or 'to index in', in those trees
D rc(grep)=1
=== E. KNOWN-LIMITATIONS and walkthrough files holding 'nothing to' and 'index'
KNOWN-LIMITATIONS.md
frontends/shell/MANUAL-WALKTHROUGH.md
[33 governance/forms/... names and state/directives/O-07-WALKTHROUGH-2026-10-05.md]
KNOWN-LIMITATIONS.md (line 124):    `covering.bbox` is refused when the view is queried, because there is nothing to index with.
E rc(grep)=0
```
(The brief asked for the output whole. I shortened only the bracketed parts above, to keep this report readable; `r-07` holds every line.)

What the B hits do, by reading each test at HEAD:
- Tests that assert the exact text of a detail:
  - `covering_case_collision.rs`, test `a_covering_naming_a_generated_name_the_file_lacks_is_dropped_as_absent`. It compares a stream refusal's detail with the absent-column text.
  - `covering_names_missing_column.rs`. It checks the bbox query's detail against `names("nobbox.xmin")`. For the index builds, including `build_index`, it asserts only `detail.contains("nobbox.xmin")`.
  - `wide_decimal_set_aside.rs`, helper `covering_detail`. It holds the decimal text, and only stream refusals are matched against it.
- Tests that check only for raw NUL: `b1_projection_hostile_covering.rs` and `b1_projection_hostile_names.rs`.
- `slice.rs` matches the variant only.
- `kernel/tests/skp_projection.rs` compares against the engine's own Display text, built from the detail it is handed.
- `kernel/tests/typed_terminal_codes.rs` builds its own detail, "no covering".
- `protocol/skp/SKP-V0.md` is prose and quotes neither text.

So no test asserts the `build_index_observed` text, old or new. The KNOWN-LIMITATIONS hit is item 9. Its "nothing to index with" is a paraphrase of the view-query refusal; it is not a quote of the literal, old or new. No walkthrough file holds the text. The only places the old text stands are the four `state/` records named above, and each is a record of the oddity. Item 4 is clear, and nothing goes to the advisor.

## Check 3. The message, before and after

This is the text in the ordinary case, where the file declares no covering at all. I built it by reading `EngineError::NoCoveringBbox`'s Display arm in `engine/src/error.rs` (the `\` continuation drops the next line's leading spaces) and `no_covering_bbox_detail`'s `None` arm. Both fences are paraphrase, built by reading; no command printed them.

At BASE (paraphrase, built by reading; 22 spaces between "to" and "index"):
```
refused: viewport filter needs a covering bbox column (the file's `geo` metadata declares no covering.bbox, so there is nothing to                      index in this slice); this slice has no spatial index (docs/07 open gate)
```
At HEAD (paraphrase, built by reading):
```
refused: viewport filter needs a covering bbox column (the file's `geo` metadata declares no covering.bbox, so there is nothing to index in this slice); this slice has no spatial index (docs/07 open gate)
```

The other callers of `no_covering_bbox_detail` are unchanged:
- `build_row_group_index_observed`, with ", so a row group has no envelope to reason about";
- the bbox branch in `engine/src/stream.rs`, with "".

`no_covering_bbox_detail` itself, its doc comment, `EngineError::NoCoveringBbox` and its Display arm are also unchanged. The diff names one file, and the rest of `engine/src/dataset.rs` is byte-equal (check 1).

Who reaches this text: `build_index` and `build_index_observed` are called only inside `engine/src/dataset.rs` and from tests (`engine/tests/*` and `kernel/tests/indexed_budgets.rs`). A git grep for `.build_index(` and `.build_index_observed(` over kernel/src, frontends/shell/src-tauri, protocol, engine/src, engine/examples and engine/benches finds only the engine's own wrapper. So in the shipped app no product path reaches the changed text at HEAD. This was so at BASE as well.

## Check 4. The worker's runs (from the worker's logs only; these are the worker's runs, not mine)

The commit time is 2026-12-20T01:11:03+01:00.

- **w-01-fmt.log** (01:10:51), at BASE. The grep log written in the same second, w-02, shows line 818 with the run of spaces. It holds only `rc=0`. It records no command and no other output.
- **w-03-fmt.log** (01:10:59), after the edit and before the commit. It holds only `rc=0`.
- **w-07-fmt.log** (01:19:43), at HEAD. It holds only `rc=0`.
- None of the three logs names the command it ran. The form names `cargo fmt --all -- --check`. An empty output is consistent with a passing `--check`.
- **w-05-build.log.** It records no command line. It compiles the dependencies and `spatial-engine v0.0.0 (D:\wt\sn-1219\engine)`, then reads, verbatim:
```
    Finished `test` profile [unoptimized + debuginfo] target(s) in 8m 11s
  Executable unittests src\lib.rs (D:/wt-targets/sn-1219\debug\deps\spatial_engine-ed6c0faaf45917bf.exe)
rc=0
```
- **w-06-run.log.** Its summary lines, verbatim:
```
    Finished `test` profile [unoptimized + debuginfo] target(s) in 0.42s
     Running unittests src\lib.rs (D:/wt-targets/sn-1219\debug\deps\spatial_engine-ed6c0faaf45917bf.exe)
running 238 tests
test result: ok. 238 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 7.64s
rc=0
```
  My count of `... ok` lines is 238, and of FAILED or ignored lines is 0. It runs the same executable hash as the build.
- **Holds.** m-01-hold.txt (written 01:19:19, one second after the build log) and m-02-hold.txt (01:19:35, one second after the run log). Their lines, verbatim:
```
MACHINE_HOLD shared project=SpatialIDE cores=0-15 affinity=FFFF shell=bash.exe:19628 also=bash.exe:58596 (commands started from now on inherit it; release when done)
MACHINE_RELEASED project=SpatialIDE shell=bash.exe:19628 affinity=FFFF (cores 0-15)
```
```
MACHINE_HOLD shared project=SpatialIDE cores=0-15 affinity=FFFF shell=bash.exe:10884 also=bash.exe:21252 (commands started from now on inherit it; release when done)
MACHINE_RELEASED project=SpatialIDE shell=bash.exe:10884 affinity=FFFF (cores 0-15)
```
  So each heavy run, the build and the test run, was held and released.
- **Other logs.** w-08 numstat, w-09 diff and w-10 grep agree with my check 1. w-11-cites.log ends with `verify:cites PASS — every rooted (in-tree) path:line reference across 6066 file(s) resolves. (310 loose reference(s) advised above.)`; I read only its tail.

## Check 5. The form's other lines

- The Out-of-scope line is kept. `no_covering_bbox_detail` and its doc comment are byte-unchanged (check 1). `engine/src/stream.rs` is not in the diff, so A1 is not taken. No other file is touched, so nothing under `frontends/shell/` changes.
- The commit subject, verbatim: `fix: engine: the message of build_index_observed loses its run of spaces (build-index-observed-message-literal-run-of-spaces)`. It names the node.
- The commit is signed off: my count of sign-off lines in the body is 1. Its trailer names the worker's model.

## Check 6. Posture

Posture (a): it changes nothing that docs/09 covers. The diff is one string literal in an engine function, with no security surface.
Posture (b): it changes nothing in how the data plane admits a consumer under ADR-019 and ADR-020. No file of `protocol/` or the kernel changes.
Posture (c): it changes nothing that the page may call. No app command and no file under `capabilities/` is touched.
Posture (d): the change reaches the `spatial-engine` library and whatever links it: the kernel (`kernel/Cargo.toml`), the shell's src-tauri app (`frontends/shell/src-tauri/Cargo.toml`), and the engine's and kernel's test and example binaries. In each of them the only change is this one message's text, a string constant inside `build_index_observed`, and no product path in the shipped app calls that function.

## Findings

Correctness: none. Evidence: none. Architecture: none.

Documentation finding 1. Must-fix before the merge; it does not block.
- **Defect:** the worker's fmt logs (w-01, w-03, w-07) and its build log (w-05) record an exit code but not the command behind it.
- **Proposed fix:** when the worker's report is filed, it names the exact command behind each of the four logs. The form's claim "`cargo fmt --all -- --check` exits 0" stays as the worker's run, with the PR's own `Rust fmt` CI job at HEAD as the independent run. Read that job green before the merge request.
- **Why it does not block:** the code fact holds independently. HEAD is BASE with exactly ADV-2026-12-19-41 item 1's line (check 1, byte-equal), and that line is 97 columns.

Documentation finding 2. Must-fix before the merge; it does not block.
- **Defect:** I am not certain that the PR body for PR 461 carries what a five-line piece that changes a shown string should carry, because I did not read the PR (gh was out of scope).
- **Proposed fix:** before readying the PR, check that its body (a) names the node and the two rulings, and (b) shows the old and new text of the message as the two paraphrase fences of check 3, labelled paraphrase.

Observation, not a finding: the doc comment of `no_covering_bbox_detail` still says "Byte-identical to today's text in the ordinary (no covering declared) case". That sentence was written about the function's introduction and is still true of the function. The form places the doc comment out of scope, and its example now matches the literal.

## Files read
- `D:/wt/sn-1219/governance/forms/engine/BUILD-INDEX-OBSERVED-MESSAGE-RUN-OF-SPACES-PREREGISTRATION.md`, whole.
- `D:/wt/sn-1219/state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-27-two-small-pieces-on-main-placed-the-wide-decimal-tests-folder-per-test-and-the-run-of-spaces-in-one-message.md`, whole.
- `D:/wt/sn-1219/state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-41-the-message-piece-takes-the-formatters-layout-one-line-in-three-out.md`, whole.
- `engine/src/dataset.rs` at BASE and HEAD, in part: `build_index_observed` and its doc, `build_row_group_index_observed`'s opening, `covering`, and `no_covering_bbox_detail` with its doc. The whole file was compared by script.
- `engine/src/error.rs` at HEAD, in part: the `NoCoveringBbox` declaration and its Display arm. Unchanged in the diff.
- Engine and kernel tests at HEAD, in part: `engine/tests/covering_names_missing_column.rs` (test `a_covering_naming_a_column_the_file_lacks_is_unusable_and_a_bbox_query_refuses_before_any_lease`), `engine/tests/covering_case_collision.rs` (the cc5 test), `engine/tests/wide_decimal_set_aside.rs` (`covering_detail` and `area_refusal`), `engine/tests/b1_projection_hostile_covering.rs` (the k1 match), `kernel/tests/skp_projection.rs` (the detail and message asserts), `kernel/tests/typed_terminal_codes.rs` (the `NoCoveringBbox` entry).
- `KNOWN-LIMITATIONS.md` at HEAD: items 8 and 9 only.
- `governance/forms/engine/B1-PROJECTION-PREREGISTRATION.md` at HEAD: Amendment 12.3 only.
- The worker's folder `D:/wt-data/sn-1219/w`: m-01, m-02 and w-01 to w-10 whole; w-05 whole; w-06 by its summary lines, head and tail; w-11 by its last six lines.
- My own files in `D:/wt-data/sn-gate-1219/r`: r-01 (script), r-02 (output), r-03 (script), r-04 to r-06 (file lists), r-07 (output).

REPORT PATH: state/consults/gates/2026-12-19-build-index-observed-message-literal-run-of-spaces-build-reviewer.md

No call was refused.

---

*Custodian's filing note (2026-12-20): the reviewer's hand-back whole as it arrived, its lines without the two-space indent the message frame adds (27937 bytes, sha256 506fb511ee054d5639c63d9a197c22e57a946f3f15fcae1cac3bac7059ef574f). The reviewer a8425c22ca4b48fed, claude-opus-5-5 alone by the facts script, its calls from 2026-12-20T00:24:17Z to 2026-12-20T00:28:54Z; the main checkout appears only as the shell's working folder. The custodian's check: of the seven files in the reviewer's folder D:/wt-data/sn-gate-1219/r, r-01-bounds.mjs, r-02-bounds-output.txt and r-03-search.sh each equal, byte for byte, a block of this report; r-04 to r-06 are file lists the report does not give, and r-07 is the search output the report gives shortened, as it says. D1 is met by the worker's report as filed beside this one, and the pull request's own Rust fmt check at the head is read before the merge request; D2: the body of pull request 461 takes the two paraphrase fences of check 3 before it is readied.*
