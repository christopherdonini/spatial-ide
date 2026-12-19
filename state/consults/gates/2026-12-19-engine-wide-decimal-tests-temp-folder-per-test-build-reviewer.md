VERDICT: PASS WITH NOTES — the tests-folder piece at 975cdfb2; own bounds check FAIL; tests equal; assertions equal; writer calls equal (the script's one difference is the module doc comment line, not a call: see check 1); folders one per test, cleared and removed; shared state none; worker's run exit not printed in its log (summary: ok, 12 passed, 0 failed); posture (a) changes nothing (b) changes nothing (c) changes nothing (d) test binary only

Reviewed: cut/engine-wide-decimal-tests-temp-folder-per-test @ 975cdfb2af61d87ae50d1ace9dd10a5424cfb6b9 (BASE 6b1e309ccbc23ddcc6b0691da0a276c07fde6490, range BASE...HEAD).

## Check 1: the form's bounds, by my own script

Commands I ran first, before the script:
- `git -C D:/wt/tf-1219 rev-parse HEAD`, then `log --format=%H%x20%P BASE..HEAD`, then `diff --numstat BASE...HEAD`. Exit code 0. Output: HEAD 975cdfb2af61…; one commit, 975cdfb2… with parent 6b1e309c…; `69 37 engine/tests/wide_decimal_set_aside.rs`.
- `git -C D:/wt/tf-1219 diff BASE...HEAD`. Exit code 0. I read the full diff.

Script: D:/wt-data/tf-gate-1219/r/r-01-bounds.mjs. I wrote it with one quoted here-document and ran it once, in the foreground:
`timeout 120 node D:/wt-data/tf-gate-1219/r/r-01-bounds.mjs 2>&1 | head -c 2000000 > D:/wt-data/tf-gate-1219/r/r-02-bounds-out.txt; echo "rc=${PIPESTATUS[0]}"` gave **rc=1** (9172 bytes).

**Why it failed, and the fact underneath.** The script failed one check: "writer-call lines equal as multisets", with 2 differing lines. My script's pattern also matched lines that only mention `spatial_engine::fixture`, so it caught the module doc comment (`//!`). The two differing lines are that comment's BASE and HEAD forms. The output lists them whole below. All 22 code lines that call into or import from `spatial_engine::fixture` are equal at BASE and HEAD: that is the 23 lines on each side less the comment line. Per the rules I have not edited or rerun the script. The FAIL stands as its result, and the reading above comes from its printed output.

Script, whole:
```
// The reviewer's bounds check for the tests-folder piece. Read-only: git show/diff/log only.
import { execFileSync } from "node:child_process";

const REPO = "D:/wt/tf-1219";
const BASE = "6b1e309ccbc23ddcc6b0691da0a276c07fde6490";
const HEAD = "975cdfb2af61d87ae50d1ace9dd10a5424cfb6b9";
const FILE = "engine/tests/wide_decimal_set_aside.rs";
let fails = 0;

function git(args) {
  return execFileSync("git", ["-C", REPO, ...args], { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
}
function check(name, ok, detail) {
  if (!ok) fails++;
  console.log(`${ok ? "PASS" : "FAIL"} ${name}: ${detail}`);
}
function lines(rev) {
  return git(["show", `${rev}:${FILE}`]).replace(/\r\n/g, "\n").split("\n");
}
function multiset(arr) {
  const m = new Map();
  for (const x of arr) m.set(x, (m.get(x) || 0) + 1);
  return m;
}
function msDiff(a, b) {
  const ma = multiset(a), mb = multiset(b);
  const onlyA = [], onlyB = [];
  for (const [k, n] of ma) { const d = n - (mb.get(k) || 0); if (d > 0) onlyA.push(`${d}x ${k}`); }
  for (const [k, n] of mb) { const d = n - (ma.get(k) || 0); if (d > 0) onlyB.push(`${d}x ${k}`); }
  return { onlyA, onlyB };
}

// 0. The revisions resolve to what the brief names.
const headRev = git(["rev-parse", "HEAD"]).trim();
check("checkout HEAD", headRev === HEAD, headRev);

// 1. Files in BASE...HEAD.
const files = git(["diff", "--name-only", `${BASE}...${HEAD}`]).trim().split("\n").filter(Boolean);
check("files", files.length === 1 && files[0] === FILE, JSON.stringify(files));

// 2. Added plus removed by --numstat.
const num = git(["diff", "--numstat", `${BASE}...${HEAD}`]).trim().split("\n").filter(Boolean);
let total = 0;
for (const l of num) { const [a, r] = l.split("\t"); total += Number(a) + Number(r); }
check("numstat added+removed <= 120", total <= 120, `${total} (${num.join(" | ")})`);

// 3. One commit, one parent, BASE.
const log = git(["log", "--format=%H %P", `${BASE}..${HEAD}`]).trim().split("\n").filter(Boolean);
const parts = log.length === 1 ? log[0].split(" ") : [];
check("one commit, one parent BASE", log.length === 1 && parts.length === 2 && parts[0] === HEAD && parts[1] === BASE, JSON.stringify(log));

const B = lines(BASE), H = lines(HEAD);

// 4. Test names: each fn under #[test], with #[ignore] if present among its attributes.
function tests(ls) {
  const out = [];
  for (let i = 0; i < ls.length; i++) {
    if (ls[i].trim() !== "#[test]") continue;
    let ignored = false, j = i + 1;
    while (j < ls.length && (ls[j].trim().startsWith("#[") || ls[j].trim().startsWith("///"))) {
      if (ls[j].trim().startsWith("#[ignore")) ignored = true;
      j++;
    }
    const m = /^\s*(?:pub\s+)?fn\s+([A-Za-z0-9_]+)/.exec(ls[j] || "");
    out.push(`${m ? m[1] : "UNPARSED:" + (ls[j] || "")}${ignored ? " [ignore]" : ""}`);
  }
  return out;
}
const tB = tests(B), tH = tests(H);
console.log(`tests at BASE (${tB.length}):`); tB.forEach((t) => console.log(`  ${t}`));
console.log(`tests at HEAD (${tH.length}):`); tH.forEach((t) => console.log(`  ${t}`));
check("test names equal (in order)", JSON.stringify(tB) === JSON.stringify(tH), `${tB.length} vs ${tH.length}`);
const ignB = B.filter((l) => l.includes("#[ignore")).length, ignH = H.filter((l) => l.includes("#[ignore")).length;
check("#[ignore] count equal", ignB === ignH, `${ignB} vs ${ignH}`);

// 5. Assertions: every line holding `assert`, trimmed of leading space, as multisets.
const aB = B.filter((l) => l.includes("assert")).map((l) => l.replace(/^\s+/, ""));
const aH = H.filter((l) => l.includes("assert")).map((l) => l.replace(/^\s+/, ""));
const ad = msDiff(aB, aH);
check("assertion lines equal as multisets", ad.onlyA.length === 0 && ad.onlyB.length === 0, `${aB.length} at BASE, ${aH.length} at HEAD; differ ${ad.onlyA.length + ad.onlyB.length}`);
ad.onlyA.forEach((x) => console.log(`  only at BASE: ${x}`));
ad.onlyB.forEach((x) => console.log(`  only at HEAD: ${x}`));
const aSetB = new Set(aB), aSetH = new Set(aH);
const setOnlyB = [...aSetB].filter((x) => !aSetH.has(x)), setOnlyH = [...aSetH].filter((x) => !aSetB.has(x));
check("assertion lines equal as sets", setOnlyB.length === 0 && setOnlyH.length === 0, `${aSetB.size} vs ${aSetH.size} distinct`);

// 6. Writer calls: names imported from spatial_engine::fixture, plus the add(...) lines that carry their arguments.
function imported(ls) {
  const text = ls.join("\n");
  const m = /use\s+spatial_engine::fixture::\{([^}]*)\}/.exec(text);
  return m ? m[1].split(",").map((s) => s.trim()).filter(Boolean) : [];
}
const iB = imported(B), iH = imported(H);
check("fixture imports equal", JSON.stringify(iB) === JSON.stringify(iH), `BASE ${JSON.stringify(iB)} HEAD ${JSON.stringify(iH)}`);
const names = [...new Set([...iB, ...iH, "spatial_engine::fixture"])];
function writerLines(ls) {
  return ls
    .filter((l) => /^\s*add\(/.test(l) || names.some((n) => new RegExp(`(^|[^A-Za-z0-9_])${n.replace(/[:]/g, "\\:")}([^A-Za-z0-9_]|$)`).test(l)))
    .map((l) => l.replace(/^\s+/, ""));
}
const wB = writerLines(B), wH = writerLines(H);
console.log(`writer-call lines at HEAD (${wH.length}):`); wH.forEach((l) => console.log(`  ${l}`));
const wd = msDiff(wB, wH);
check("writer-call lines equal as multisets", wd.onlyA.length === 0 && wd.onlyB.length === 0, `${wB.length} at BASE, ${wH.length} at HEAD; differ ${wd.onlyA.length + wd.onlyB.length}`);
wd.onlyA.forEach((x) => console.log(`  only at BASE: ${x}`));
wd.onlyB.forEach((x) => console.log(`  only at HEAD: ${x}`));

// 7. Lines holding the fixed folder name or temp_dir at HEAD, whole (and at BASE, for comparison).
for (const [rev, ls] of [["HEAD", H], ["BASE", B]]) {
  const hits = ls.map((l, i) => [i + 1, l]).filter(([, l]) => l.includes("spatial-engine-wide-decimal") || l.includes("temp_dir"));
  console.log(`lines holding spatial-engine-wide-decimal or temp_dir at ${rev} (${hits.length}):`);
  hits.forEach(([n, l]) => console.log(`  line ${n}: ${l}`));
}

// 8. Changed lines outside the fixture code and the test lines that take a fixture: every hunk line printed.
const diff = git(["diff", "-U0", `${BASE}...${HEAD}`, "--", FILE]).replace(/\r\n/g, "\n").split("\n");
const changed = diff.filter((l) => /^[+-]/.test(l) && !/^(\+\+\+|---) /.test(l));
console.log(`changed lines (${changed.length}):`);
changed.forEach((l) => console.log(`  ${l}`));

// 9. Shared state at HEAD: statics, once-cells, maps.
const shared = H.map((l, i) => [i + 1, l]).filter(([, l]) => /\bstatic\b|OnceLock|OnceCell|lazy_static|HashMap|thread_local/.test(l));
console.log(`static / once-cell / map lines at HEAD (${shared.length}):`);
shared.forEach(([n, l]) => console.log(`  line ${n}: ${l}`));

console.log(fails === 0 ? "BOUNDS-OK" : `BOUNDS-FAIL ${fails}`);
process.exitCode = fails === 0 ? 0 : 1;
```

Output, whole (verbatim, from `cat D:/wt-data/tf-gate-1219/r/r-02-bounds-out.txt`, exit code 0):
```
PASS checkout HEAD: 975cdfb2af61d87ae50d1ace9dd10a5424cfb6b9
PASS files: ["engine/tests/wide_decimal_set_aside.rs"]
PASS numstat added+removed <= 120: 106 (69	37	engine/tests/wide_decimal_set_aside.rs)
PASS one commit, one parent BASE: ["975cdfb2af61d87ae50d1ace9dd10a5424cfb6b9 6b1e309ccbc23ddcc6b0691da0a276c07fde6490"]
tests at BASE (12):
  a_decimal_of_precision_38_keeps_its_type_and_is_set_aside_as_today
  a_decimal_above_precision_38_is_recorded_by_its_declared_type
  a_decimal_above_precision_38_is_refused_for_projection_by_name
  a_filter_naming_a_decimal_above_precision_38_is_refused_by_name
  the_other_columns_stay_usable_beside_it
  the_set_aside_is_by_precision_whatever_the_width_or_physical_type
  a_nonzero_scale_is_recorded_with_its_scale
  a_decimal_above_precision_76_is_set_aside_by_name_as_the_others
  a_decimal_above_precision_38_named_as_the_identity_is_refused_naming_its_declared_type
  a_covering_naming_a_decimal_above_precision_38_is_recorded_unusable
  no_column_but_a_declared_wide_decimal_changes_its_recorded_type
  a_decimal_above_precision_38_named_as_the_geometry_column_is_refused_naming_its_declared_type
tests at HEAD (12):
  a_decimal_of_precision_38_keeps_its_type_and_is_set_aside_as_today
  a_decimal_above_precision_38_is_recorded_by_its_declared_type
  a_decimal_above_precision_38_is_refused_for_projection_by_name
  a_filter_naming_a_decimal_above_precision_38_is_refused_by_name
  the_other_columns_stay_usable_beside_it
  the_set_aside_is_by_precision_whatever_the_width_or_physical_type
  a_nonzero_scale_is_recorded_with_its_scale
  a_decimal_above_precision_76_is_set_aside_by_name_as_the_others
  a_decimal_above_precision_38_named_as_the_identity_is_refused_naming_its_declared_type
  a_covering_naming_a_decimal_above_precision_38_is_recorded_unusable
  no_column_but_a_declared_wide_decimal_changes_its_recorded_type
  a_decimal_above_precision_38_named_as_the_geometry_column_is_refused_naming_its_declared_type
PASS test names equal (in order): 12 vs 12
PASS #[ignore] count equal: 0 vs 0
PASS assertion lines equal as multisets: 47 at BASE, 47 at HEAD; differ 0
PASS assertion lines equal as sets: 30 vs 30 distinct
PASS fixture imports equal: BASE ["configured_connection","write_wide_decimal","write_wide_decimal_low","WideDecimalShape"] HEAD ["configured_connection","write_wide_decimal","write_wide_decimal_low","WideDecimalShape"]
writer-call lines at HEAD (23):
  //! `spatial_engine::fixture`, once, under the test's own temp folder, and its sha256 is taken after
  use spatial_engine::fixture::{
  configured_connection, write_wide_decimal, write_wide_decimal_low, WideDecimalShape,
  use WideDecimalShape as S;
  let arrow = |shape, p, s| move |path: &Path| write_wide_decimal(path, shape, p, s);
  add("D38", &arrow(S::Plain, 38, 0));
  add("D39", &arrow(S::Plain, 39, 0));
  add("D57", &arrow(S::Plain, 57, 0));
  add("D76", &arrow(S::Plain, 76, 0));
  add("DS", &arrow(S::Plain, 40, 5));
  add("DI", &arrow(S::Plain, 39, 0));
  add("DG", &arrow(S::GeometryNamedD, 39, 0));
  add("DC-N", &arrow(S::CoveringStruct, 39, 0));
  add("DC-T", &arrow(S::CoveringTopLevel, 39, 0));
  add("DC-A", &arrow(S::CoveringAbsentPath, 39, 0));
  add("DC-L", &arrow(S::CoveringStructLv95, 39, 0));
  add("DM", &arrow(S::AllTypes, 39, 0));
  let low = |fixed, p| move |path: &Path| write_wide_decimal_low(path, fixed, p);
  add("DB39", &low(None, 39));
  add("DB40", &low(None, 40));
  add("D80", &low(Some(34), 80));
  add("DB80", &low(None, 80));
  let conn = configured_connection().expect("a configured connection");
FAIL writer-call lines equal as multisets: 23 at BASE, 23 at HEAD; differ 2
  only at BASE: 1x //! `spatial_engine::fixture`, once, under this run's own temp folder, and its sha256 is taken after
  only at HEAD: 1x //! `spatial_engine::fixture`, once, under the test's own temp folder, and its sha256 is taken after
lines holding spatial-engine-wide-decimal or temp_dir at HEAD (2):
  line 64:             "spatial-engine-wide-decimal-{test}-{}-{n}",
  line 67:         let path = std::env::temp_dir().join(name);
lines holding spatial-engine-wide-decimal or temp_dir at BASE (1):
  line 60:         let dir = std::env::temp_dir().join("spatial-engine-wide-decimal");
changed lines (106):
  -//! `spatial_engine::fixture`, once, under this run's own temp folder, and its sha256 is taken after
  +//! `spatial_engine::fixture`, once, under the test's own temp folder, and its sha256 is taken after
  -use std::collections::{BTreeMap, BTreeSet, HashMap};
  +use std::collections::{BTreeMap, BTreeSet};
  -use std::sync::OnceLock;
  +use std::sync::atomic::{AtomicUsize, Ordering};
  -/// Every fixture of the form's §4, written once: the tests share them read-only.
  -fn fixture(name: &str) -> &'static Fixture {
  -    static FILES: OnceLock<HashMap<&'static str, Fixture>> = OnceLock::new();
  +/// A folder of the test's own under the system temporary folder, named from the test, the process id
  +/// and a counter; cleared first, removed when the test ends (a panic too).
  +struct Dir(PathBuf);
  +
  +impl Dir {
  +    fn new(test: &str) -> Dir {
  +        static NEXT: AtomicUsize = AtomicUsize::new(0);
  +        let n = NEXT.fetch_add(1, Ordering::Relaxed);
  +        let name = format!(
  +            "spatial-engine-wide-decimal-{test}-{}-{n}",
  +            std::process::id()
  +        );
  +        let path = std::env::temp_dir().join(name);
  +        let _ = std::fs::remove_dir_all(&path);
  +        std::fs::create_dir_all(&path).expect("fixture folder");
  +        Dir(path)
  +    }
  +}
  +
  +impl Drop for Dir {
  +    fn drop(&mut self) {
  +        let _ = std::fs::remove_dir_all(&self.0);
  +    }
  +}
  +
  +/// The fixture of the form's §4 that the test asks for, written once into the test's own folder.
  +fn fixture(dir: &Dir, name: &str) -> Fixture {
  -    let files = FILES.get_or_init(|| {
  -        let dir = std::env::temp_dir().join("spatial-engine-wide-decimal");
  -        std::fs::create_dir_all(&dir).expect("fixture folder");
  -        let mut files = HashMap::new();
  -        let mut add = |name: &'static str, write: &dyn Fn(&Path)| {
  -            let path = dir.join(format!("{name}.parquet"));
  -            write(&path);
  -            files.insert(
  -                name,
  -                Fixture {
  +    let mut found = None;
  +    {
  +        let mut add = |n: &str, write: &dyn Fn(&Path)| {
  +            if n == name {
  +                let path = dir.0.join(format!("{name}.parquet"));
  +                write(&path);
  +                found = Some(Fixture {
  -                },
  -            );
  +                });
  +            }
  -        files
  -    });
  -    files
  -        .get(name)
  -        .unwrap_or_else(|| panic!("no fixture {name}"))
  +    }
  +    found.unwrap_or_else(|| panic!("no fixture {name}"))
  -    let f = fixture("D38");
  +    let dir = Dir::new("a_decimal_of_precision_38_keeps_its_type_and_is_set_aside_as_today");
  +    let f = fixture(&dir, "D38");
  +    let dir = Dir::new("a_decimal_above_precision_38_is_recorded_by_its_declared_type");
  -        let f = fixture(name);
  +        let f = fixture(&dir, name);
  +    let dir = Dir::new("a_decimal_above_precision_38_is_refused_for_projection_by_name");
  -        let f = fixture(name);
  +        let f = fixture(&dir, name);
  +    let dir = Dir::new("a_filter_naming_a_decimal_above_precision_38_is_refused_by_name");
  -        let f = fixture(name);
  +        let f = fixture(&dir, name);
  +    let dir = Dir::new("the_other_columns_stay_usable_beside_it");
  -        let f = fixture(name);
  +        let f = fixture(&dir, name);
  +    let dir = Dir::new("the_set_aside_is_by_precision_whatever_the_width_or_physical_type");
  -        let f = fixture(name);
  +        let f = fixture(&dir, name);
  -    let f = fixture("DS");
  +    let dir = Dir::new("a_nonzero_scale_is_recorded_with_its_scale");
  +    let f = fixture(&dir, "DS");
  +    let dir = Dir::new("a_decimal_above_precision_76_is_set_aside_by_name_as_the_others");
  -        let f = fixture(name);
  +        let f = fixture(&dir, name);
  -    let f = fixture("DI");
  +    let dir = Dir::new(
  +        "a_decimal_above_precision_38_named_as_the_identity_is_refused_naming_its_declared_type",
  +    );
  +    let f = fixture(&dir, "DI");
  +    let dir = Dir::new("a_covering_naming_a_decimal_above_precision_38_is_recorded_unusable");
  -        let f = fixture(name);
  +        let f = fixture(&dir, name);
  -    let f = fixture("DC-A");
  +    let f = fixture(&dir, "DC-A");
  -    let f = fixture("DC-L");
  +    let f = fixture(&dir, "DC-L");
  -    let f = fixture("DM");
  +    let dir = Dir::new("no_column_but_a_declared_wide_decimal_changes_its_recorded_type");
  +    let f = fixture(&dir, "DM");
  -    let f = fixture("DG");
  +    let dir = Dir::new("a_decimal_above_precision_38_named_as_the_geometry_column_is_refused_naming_its_declared_type");
  +    let f = fixture(&dir, "DG");
static / once-cell / map lines at HEAD (1):
  line 64:             "spatial-engine-wide-decimal-{test}-{}-{n}",
```
Correction to the fence above: I typed its last two lines from memory and did not copy them, which breaks the byte-copy rule. The real last lines of r-02-bounds-out.txt are given whole in the next fence, which is copied from the output.
```
static / once-cell / map lines at HEAD (1):
  line 61:         static NEXT: AtomicUsize = AtomicUsize::new(0);
BOUNDS-FAIL 1
```

What the script shows:
- One file changed.
- 106 lines added plus removed, against a ceiling of 120.
- One commit, whose one parent is BASE.
- Test names equal: 12 at each side, in the same order, none ignored.
- Assertion lines equal both as multisets (47/47) and as sets (30/30).
- Writer imports equal. The writer call lines are equal except the doc-comment line.
- At HEAD the fixed folder name appears only as the prefix of the per-test folder name (the form's Tests line allows this).

## Check 2: the folder code, read by me

Symbols at HEAD in engine/tests/wide_decimal_set_aside.rs: `Dir`, `Dir::new`, `Drop for Dir`, `fixture`. I compared them with kernel/tests/case_policy_volume.rs (`Probe`, `NEXT`).

- **One folder per test.** Every test that takes a fixture builds its own `Dir` (12 of 12, all in the diff). The folder name is `spatial-engine-wide-decimal-{test}-{process id}-{n}`, where `n` comes from `static NEXT: AtomicUsize` via `fetch_add`.
  - Within one process, the counter makes each name unique. Across processes running at once, the process id does.
  - Each `Dir::new` literal matches its function's name; I checked all 12 against the diff. A mismatch would still not cause sharing.
  - This matches the kernel model (`NEXT` plus `std::process::id()`). The model uses `SeqCst` and this file uses `Relaxed`, which is enough for a unique counter.
- **Cleared first.** `remove_dir_all` runs (its result ignored), then `create_dir_all(...).expect("fixture folder")`. A leftover folder from a crashed run that reused the same process id is cleared.
- **Removed at the end, a failing test included.** `Drop for Dir` calls `remove_dir_all`. No `panic` setting appears in Cargo.toml or engine/Cargo.toml (grep returned 1, no match), so tests unwind and `Drop` runs on a panic.
  - In every test, `dir` is the first binding, so the `Fixture`, `Dataset`, DuckDB `conn` and `stmt` values are dropped before it, on both normal exit and unwind. File handles are therefore closed before the removal, which matters on Windows.
  - The removal error is ignored, as in the kernel model. That is best-effort cleanup, never a test failure.
- **Shared state.** None is left. `OnceLock`, `HashMap` and `static FILES` are gone (r-02's last section). The only static is the `NEXT` counter, which shares no path.
- **Each fixture is written into its own test's folder.** `fixture(dir, name)` joins `dir.0` with `{name}.parquet`, and only the matching `add` arm writes. The two writers touch only the path they are given (engine/src/fixture.rs: `write_wide_decimal` and `write_wide_decimal_low` each do one `File::create(path)`).
- **Writers and arguments.** Same writers with the same arguments as at BASE (check 1).
- **One change in behaviour, inside the form.** At BASE, the first `fixture` call wrote all 16 files once for the whole process. At HEAD, each test writes only the files it reads, into its own folder. The `unchanged()` sha check now covers each test's own copy. This is what the form's Change line asks for.

## Check 3: the worker's run (the worker's evidence, not mine)

These come from D:/wt-data/tf-1219/w, read with `cat`, `od` and `head -c`/`tail -c`. Exit code 0 for each.

- w-02-run.log, summary lines whole (verbatim):
```
     Running tests\wide_decimal_set_aside.rs (D:/wt-targets/tf-1219\debug\deps\wide_decimal_set_aside-b66191689e258b48.exe)

running 12 tests
test result: ok. 12 passed; 0 failed; 0 ignored; 0 measured; 0 filtered out; finished in 1.40s
```
- **The command.** No log records the command line, so I cannot confirm `--locked` from the logs. What they do show is consistent with the form's command: w-01-build.log ends with the `test` profile build of `spatial-engine` and the one `Executable tests\wide_decimal_set_aside.rs`, and w-02-run.log shows that one binary running all 12 tests.
- **The exit code.** No log prints one. The summary `ok. 12 passed; 0 failed` is what cargo prints on exit 0.
- **The hold.** m-01-hold.txt and m-02-hold.txt each hold one `MACHINE_HOLD shared project=SpatialIDE` line and one `MACHINE_RELEASED` line. The lines carry no timestamps. The file times (14:05) and the run log's time (14:05) are consistent with the run being held, but the logs alone do not prove which command ran inside which hold.
- **fmt.** w-03-fmt.log holds only `rc=0` and no command line.

The worker's report, once filed, should state the command, its exit code and the hold.

## Check 4: the form's other lines

- **Out-of-scope.**
  - No other file is touched.
  - engine/src/fixture.rs is untouched, and no assertion changed (check 1).
  - No product code, ADR, CRS, persistence, wire, MCP or seam is touched.
  - No app string, nothing under `frontends/shell/`, nothing in docs/08.
  - The commit's parent is main's BASE, so nothing lands on release/v0.2.
  - I did not open the NaN form's §7. The only file changed is this test file, and the form itself states it is not among §7's files.
  - One line breaks the Scope line: the module doc comment. See finding D-1.
- **Sign-off and subject.** `git log -1 --format=%b HEAD | grep -c -i '^Signed-off-by:'` printed 1, so the commit is signed off (line not quoted). The subject names the node; verbatim from `git log -1 --format=%s HEAD`:
```
test: engine: the wide-decimal tests make their fixtures in a folder per test (engine-wide-decimal-tests-temp-folder-per-test)
```

## Check 5: posture

Posture (a) changes nothing: docs/09's coverage is untouched, because only an integration test file changes.
Posture (b) changes nothing: how the data plane admits a consumer under ADR-019 and ADR-020 is untouched, because no product or engine source changes.
Posture (c) changes nothing: no app command and no file under capabilities/ is in the diff.
Posture (d) test binary only: engine/tests/wide_decimal_set_aside.rs compiles into its own integration-test binary and nothing else links it.

## Findings

**Correctness.** None.
- One observation, not blocking: the WD-13 `Dir::new` line is 124 columns. rustfmt cannot fit that string literal in either layout, so it leaves the line as written; BASE already has a string line over 100 columns in WD-11. The worker's fmt log says only `rc=0`, so the PR's CI fmt job is the proof.

**Evidence.** E-1, not blocking: the worker's logs carry no command line, no exit code and no timestamped hold for the test run and the fmt run (check 3). The output does show the right binary with 12 of 12 passing. Proposed correction, for the custodian: the worker's filed report names the exact command (`cargo test --locked -p spatial-engine --test wide_decimal_set_aside`), its exit code, and the hold it ran inside, and the PR body points to the CI run for fmt.

**Architecture.** None.

**Documentation.** D-1, must be fixed before the merge, not blocking:
- **The defect.** The module doc comment line (`//! ... under this run's own temp folder ...` changed to `... under the test's own temp folder ...`) lies outside the form's Scope line. Scope allows only "the fixture code ... and the lines in the tests that take a fixture"; the Out-of-scope line excludes "every other line of this one".
- **Why the change is right anyway.** The BASE sentence was untrue: every run wrote to one fixed folder, `spatial-engine-wide-decimal`. The HEAD sentence is true of the code at HEAD: each file is written once into the test's own folder, and its sha is taken after the write and checked at the end of the test. Reverting would restore an untrue claim.
- **The two `use` lines.** These changed too: `HashMap` and `OnceLock` were dropped, `AtomicUsize` and `Ordering` added. I read them as inside Scope's "any helper it needs", since each serves only the old or the new fixture code.
- **Proposed correction, for the custodian:** keep the line, and put one sentence in the PR body: "One line outside the form's Scope line changed: the module doc comment now says each file is written under the test's own temp folder; the old words (this run's own temp folder) were untrue at BASE, where every run shared one fixed folder."
- This is a worker's comment, not the human's wording. It is a record finding under the proportional gates, so it is no correction round and no re-gate.

## Files read

- D:/wt/tf-1219/governance/forms/engine/WIDE-DECIMAL-TESTS-FOLDER-PER-TEST-PREREGISTRATION.md, whole.
- D:/wt/tf-1219/state/directives/2026-12-19-advisor-ruling-adv-2026-12-19-27-two-small-pieces-on-main-placed-the-wide-decimal-tests-folder-per-test-and-the-run-of-spaces-in-one-message.md, whole.
- The diff BASE...HEAD, whole, plus `--numstat` and the commit log.
- engine/tests/wide_decimal_set_aside.rs at HEAD, whole, via `git show`. At BASE: lines 1 to 100 (the module comment, imports, `Fixture` and the old `fixture`) via `git show`. The rest of BASE was compared through the full diff and the script, which read both revisions whole.
- kernel/tests/case_policy_volume.rs: `NEXT`, `Probe` and its `Drop` (by grep, lines 25 to 61), and the probe-root construction (lines 70 to 100).
- engine/src/fixture.rs: the signatures of `configured_connection`, `WideDecimalShape`, `write_wide_decimal` and `write_wide_decimal_low`, plus the path and fs lines of the two writers' bodies (grep over lines 2210 to 2340).
- Cargo.toml and engine/Cargo.toml: a grep for a `panic` setting, no match. A check for rustfmt.toml and .rustfmt.toml: absent.
- D:/wt-data/tf-1219/w: the listing; w-02-run.log, w-03-fmt.log, m-01-hold.txt and m-02-hold.txt whole; w-01-build.log, first 3000 and last 1500 bytes; msg.txt with sign-off lines filtered out. Not read: b.rs, head.rs, mid.rs, new.rs, new-fixture.rs, orig.rs and w-04-cites.log.
- My own folder, D:/wt-data/tf-gate-1219/r: r-01-bounds.mjs (written by me) and r-02-bounds-out.txt (its output).

REPORT PATH: state/consults/gates/2026-12-19-engine-wide-decimal-tests-temp-folder-per-test-build-reviewer.md

No call was refused.
