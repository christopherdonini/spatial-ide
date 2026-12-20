cut/item-90-area-comparisons-a-row-whose-stored-box-holds-nan @ e70f4ef32307f608c7cefd01faa2b5e866ac35e0 — VERDICT: PASS WITH NOTES — item 90 at e70f4ef3; own bounds check OK; ceilings held; sights clear; -12 item 4 neither; R6 as the form; words 1 untrue, 0 cannot say; draft -11 1 untrue, 0 cannot say; posture (a) changes-nothing (b) changes-nothing (c) changes-nothing; ADRs hold

Mapped onto AUTONOMY §22:
- **Correctness:** closed.
- **Evidence:** closed for blocking. Three notes, Ev-1 to Ev-3; Ev-1 is owed at the merge check.
- **Documentation:** seven must-fix findings before the merge, Doc-1 to Doc-7. None blocks.

Every fence and draft sentence below is the advisor's wording (ADV-2026-12-20-14; draft ADV-2026-12-20-11), not the human's. Every comment is the worker's. So under §31 each replacement is applied with no re-gate. Doc-7 is the exception: that text has already been put to the human (ADV-2026-12-20-12), so it goes to the advisor first.

All nine checks were done whole, inside the budget. The parts read only in part are named under "Files read".

## Check 1. Own bounds script

Commands run:
- `timeout 300 node D:/wt-data/i90-gate-1220/r/r-01-bounds.mjs | head -c 2000000 > D:/wt-data/i90-gate-1220/r/r-02-bounds-output.txt`, exit 0, `RESULT ALL-PASS`.
  - Script: 12248 bytes, sha256 6fd28980ebeedafa77177d2ebb5edd0d59383954197dddd5f5b319a47f60ce9a.
  - Output: 5401 bytes, sha256 953ddb9d54ad1641ec39c58eb4e50c6277749b26daa1a5976eeb18a28c21a3dd.

Script, whole:
```
// r-01: the reviewer's own bounds check for item 90's build gate. Read-only: git show / git diff only.
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";

const REPO = "D:/wt/i90-build-1220";
const MAIN = "D:/wt/read-main-87b8b16e";
const MAIN_REV = "87b8b16e340e7c97e9cb2cdef0360692e97b6675";
const BASE = "cb861719c4c6825e0b8808fe700f181a13b47e73";
const HEAD = "e70f4ef32307f608c7cefd01faa2b5e866ac35e0";
const WORDS = "7861444b382df6f6abe86dae14cffab1cbd6713a";
const WORDS_PARENT = "3987712cf8d3240a9fa472a9f8165ea7a40bbc07";
const DOCS = "e70f4ef32307f608c7cefd01faa2b5e866ac35e0";
const RULING = "state/directives/2026-12-20-advisor-ruling-adv-2026-12-20-14-item-90s-r6-taken-as-run-the-words-for-known-limitations-90-and-105-and-the-adr-021-note-in-five-fences.md";
const KL = "KNOWN-LIMITATIONS.md";
const ADR = "docs/adr/ADR-021-row-filter-on-viewport-query.md";

let fails = 0;
function line(ok, text) {
  if (!ok) fails++;
  console.log((ok ? "PASS " : "FAIL ") + text);
}
function git(dir, args, buf) {
  return execFileSync("git", ["-C", dir, ...args], {
    timeout: 60000,
    maxBuffer: 64 * 1024 * 1024,
    encoding: buf ? "buffer" : "utf8",
  });
}
const sha = (b) => createHash("sha256").update(b).digest("hex");

// ---- 0. the range
const mb = git(REPO, ["merge-base", BASE, HEAD]).trim();
line(mb === BASE, "merge-base(BASE, HEAD) = " + mb + " expected " + BASE);
const mbMain = git(REPO, ["merge-base", MAIN_REV, HEAD]).trim();
line(mbMain === BASE, "merge-base(main 87b8b16e, HEAD) = " + mbMain + " expected " + BASE);
const commits = git(REPO, ["rev-list", BASE + ".." + HEAD]).trim().split("\n");
line(commits.length === 7, "commits in BASE..HEAD = " + commits.length + " expected 7");

// ---- 1. ceilings (section 7, with Amendment 1 item 2)
const ceil = {
  "engine/src/stream.rs": 450,
  "engine/src/trace.rs": 12,
  "engine/tests/nan_box_area_rows.rs": 800,
  "kernel/tests/nan_box_area_rows_skp.rs": 600,
  "kernel/tests/nan_box_area_cost.rs": 500,
  "kernel/RESULTS.md": 120,
  "KNOWN-LIMITATIONS.md": 12,
  "docs/adr/ADR-021-row-filter-on-viewport-query.md": 10,
};
const numstat = git(REPO, ["diff", "--numstat", BASE + "..." + HEAD]).trim().split("\n");
let total = 0;
const files = [];
for (const r of numstat) {
  const [a, d, f] = r.split("\t");
  files.push(f);
  const n = Number(a) + Number(d);
  total += n;
  const c = ceil[f];
  line(c !== undefined && n <= c, "ceiling " + f + ": +" + a + " -" + d + " = " + n + " of " + (c === undefined ? "NONE (file outside section 7)" : c));
  if (f === ADR) line(Number(d) === 0, "ADR-021 removed lines = " + d + " expected 0");
}
line(files.length <= 8, "files changed = " + files.length + " of 8 in section 7");
line(total <= 2504, "total = " + total + " of 2504");
const adrBase = git(REPO, ["show", BASE + ":" + ADR], true);
const adrHead = git(REPO, ["show", HEAD + ":" + ADR], true);
line(adrHead.subarray(0, adrBase.length).equals(adrBase), "ADR-021 at BASE is a byte prefix of ADR-021 at HEAD (appended only)");

// ---- 2. sights 1 and 2
const forbidden = [/(^|\/)Cargo\.toml$/, /(^|\/)Cargo\.lock$/, /^protocol\//, /^renderer\//, /^frontends\//,
  /^engine\/src\/dataset\.rs$/, /^engine\/src\/predicate\.rs$/, /^engine\/src\/pool\.rs$/,
  /^engine\/src\/fixture\.rs$/, /^engine\/src\/layout\.rs$/, /^kernel\/src\//];
const hit = files.filter((f) => forbidden.some((re) => re.test(f)));
line(hit.length === 0, "sights 1 and 2: files of the list changed = " + hit.length + (hit.length ? " " + hit.join(",") : ""));

// diff helper: content lines of -U0 diff for a path
function diffLines(range, path) {
  const out = git(REPO, ["diff", "-U0", range, "--", path]);
  const plus = [], minus = [], hunks = [];
  for (const l of out.split("\n")) {
    if (l.startsWith("+++") || l.startsWith("---")) continue;
    if (l.startsWith("@@")) { hunks.push(l); continue; }
    if (l.startsWith("+")) plus.push(l.slice(1));
    else if (l.startsWith("-")) minus.push(l.slice(1));
  }
  return { plus, minus, hunks };
}
const R = BASE + "..." + HEAD;

// ---- 3. sight 14: trace.rs doc-comment lines only
const tr = diffLines(R, "engine/src/trace.rs");
const trBad = [...tr.plus, ...tr.minus].filter((l) => !/^\s*\/\/\//.test(l));
line(trBad.length === 0, "sight 14: trace.rs changed lines " + (tr.plus.length + tr.minus.length) + ", not doc-comment = " + trBad.length);
// sight 9: no new trace mark
const trConst = tr.plus.filter((l) => /\bconst\b/.test(l));
line(trConst.length === 0, "sight 9: new const lines in trace.rs = " + trConst.length);

// all rust files in the range
const rsFiles = files.filter((f) => f.endsWith(".rs"));
let pubAdded = [], markAdded = [], assertRemoved = [], removedRs = [];
for (const f of rsFiles) {
  const d = diffLines(R, f);
  for (const l of d.plus) {
    if (/^\s*pub(\([^)]*\))?\s/.test(l)) pubAdded.push(f + ": " + l.trim());
    if (/trace::mark\(/.test(l)) markAdded.push(f + ": " + l.trim());
  }
  for (const l of d.minus) {
    removedRs.push(f + ": " + l.trim().slice(0, 110));
    if (/assert/.test(l)) assertRemoved.push(f + ": " + l.trim());
  }
}
line(pubAdded.length === 0, "sight 7: added lines declaring a pub item = " + pubAdded.length + (pubAdded.length ? " | " + pubAdded.join(" | ") : ""));
line(markAdded.length === 0, "sight 9: added trace::mark( calls = " + markAdded.length + (markAdded.length ? " | " + markAdded.join(" | ") : ""));
line(assertRemoved.length === 0, "sight 13: removed .rs lines holding assert = " + assertRemoved.length);
console.log("INFO removed .rs lines in the range: " + removedRs.length);
for (const r of removedRs) console.log("INFO   - " + r);

// ---- 4. sight 3: build_sql untouched
function fnBody(rev, path, re) {
  const ls = git(REPO, ["show", rev + ":" + path]).split("\n");
  const start = ls.findIndex((l) => re.test(l));
  if (start < 0) return { start: -1, end: -1, text: null };
  let end = start;
  while (end < ls.length && ls[end] !== "    }") end++;
  return { start: start + 1, end: end + 1, text: ls.slice(start, end + 1).join("\n") };
}
const reB = /^\s*(pub(\(crate\))?\s+)?fn build_sql\(/;
const bB = fnBody(BASE, "engine/src/stream.rs", reB);
const bH = fnBody(HEAD, "engine/src/stream.rs", reB);
line(bB.text !== null && bB.text === bH.text, "sight 3: build_sql text at BASE (lines " + bB.start + "-" + bB.end + ") equals HEAD (lines " + bH.start + "-" + bH.end + "), sha256 " + (bB.text ? sha(bB.text).slice(0, 16) : "none") + " / " + (bH.text ? sha(bH.text).slice(0, 16) : "none"));
const st = diffLines(R, "engine/src/stream.rs");
let inside = 0;
for (const h of st.hunks) {
  const m = /^@@ -(\d+)(?:,(\d+))? /.exec(h);
  const s = Number(m[1]);
  const n = m[2] === undefined ? 1 : Number(m[2]);
  const lo = n === 0 ? s + 1 : s; // insertion after line s
  const hi = n === 0 ? s : s + n - 1;
  if (n === 0 ? (s >= bB.start && s < bB.end) : (hi >= bB.start && lo <= bB.end)) inside++;
}
line(inside === 0, "sight 3: stream.rs hunks (" + st.hunks.length + ") touching build_sql's BASE lines " + bB.start + "-" + bB.end + " = " + inside);

// ---- 5. sight 6
function constLine(rev, name) {
  return git(REPO, ["show", rev + ":engine/src/stream.rs"]).split("\n").filter((l) => l.startsWith("const " + name + ":"));
}
for (const n of ["FLOAT_FILTER_SET", "FLOAT_FILTER_RESET"]) {
  const a = constLine(BASE, n), b = constLine(HEAD, n);
  line(a.length === 1 && b.length === 1 && a[0] === b[0], "sight 6: " + n + " line at BASE equals HEAD byte for byte (" + a.length + "/" + b.length + " lines)");
}
const area = constLine(HEAD, "AREA_SETTING_SET");
const lit = area.length === 1 ? /disabled_optimizers = '([^']*)'/.exec(area[0]) : null;
const names = lit ? lit[1].split(",").map((s) => s.trim()) : [];
line(area.length === 1 && names.length === 1 && names[0] === "statistics_propagation", "sight 6: AREA_SETTING_SET names " + JSON.stringify(names));
line(constLine(BASE, "AREA_SETTING_SET").length === 0, "AREA_SETTING_SET absent at BASE");

// ---- 6. sight 11: commit 7861444b equals the fences of ADV-2026-12-20-14 as filed on main
const rul = git(MAIN, ["show", MAIN_REV + ":" + RULING]).split("\n");
const fences = [];
const stated = [];
for (let i = 0; i < rul.length; i++) {
  const m = /^Fence ([A-E]) \((\d+) lines?, (\d+) bytes, sha256 ([0-9a-f]{64})\):$/.exec(rul[i]);
  if (m) stated.push({ id: m[1], lines: Number(m[2]), bytes: Number(m[3]), sha: m[4] });
  if (rul[i] === "```text") {
    let j = i + 1;
    const body = [];
    while (rul[j] !== "```") { body.push(rul[j]); j++; }
    fences.push(Buffer.from(body.join("\n") + "\n", "utf8"));
    i = j;
  }
}
line(fences.length === 5 && stated.length === 5, "fences parsed = " + fences.length + ", stated sizes = " + stated.length);
for (let k = 0; k < 5; k++) {
  const f = fences[k], s = stated[k];
  const nl = f.toString("utf8").split("\n").length - 1;
  line(f.length === s.bytes && sha(f) === s.sha && nl === s.lines, "fence " + s.id + ": " + f.length + " bytes, " + nl + " lines, sha256 " + sha(f) + " against the ruling's " + s.bytes + "/" + s.lines + "/" + s.sha);
}
const [A, B, C, D, E] = fences;
const wf = git(REPO, ["show", "--format=", "--name-only", WORDS]).trim().split("\n").sort();
line(JSON.stringify(wf) === JSON.stringify([KL, ADR].sort()), "commit 7861444b changes " + JSON.stringify(wf));
line(git(REPO, ["rev-parse", WORDS + "^"]).trim() === WORDS_PARENT, "7861444b's parent is 3987712c");
const klP = git(REPO, ["show", WORDS_PARENT + ":" + KL]).split("\n");
const klW = git(REPO, ["show", WORDS + ":" + KL], true);
const i90 = klP.findIndex((l) => l.startsWith("90. **"));
const i105 = klP.findIndex((l) => l.startsWith("105. **"));
const ok90 = klP[i90 + 2].startsWith("    *Found ") && klP[i90 + 3].startsWith("    <!--") && klP[i90 + 4] === "";
const ok105 = klP[i105 + 2].startsWith("    <!--") && klP[i105 + 3] === "";
line(i90 >= 0 && i105 > i90 && ok90 && ok105, "item 90 bold line at index " + i90 + " (body, Found, comment, blank); item 105 bold line at " + i105 + " (body, comment, blank)");
const strip = (b) => b.toString("utf8").replace(/\n$/, "");
const exp = [];
for (let i = 0; i < klP.length; i++) {
  if (i === i90 + 1) { exp.push(strip(A)); continue; }
  if (i === i105 + 1) { exp.push(strip(C)); continue; }
  exp.push(klP[i]);
  if (i === i90 + 3) exp.push(strip(B));
  if (i === i105 + 2) exp.push(strip(D));
}
const expBuf = Buffer.from(exp.join("\n"), "utf8");
line(expBuf.equals(klW), "KNOWN-LIMITATIONS at 7861444b equals the parent with A for item 90's body, B after its comment, C for item 105's body, D after its comment (" + expBuf.length + " / " + klW.length + " bytes)");
const adrP = git(REPO, ["show", WORDS_PARENT + ":" + ADR], true);
const adrW = git(REPO, ["show", WORDS + ":" + ADR], true);
line(Buffer.concat([adrP, E]).equals(adrW), "ADR-021 at 7861444b equals its parent followed by fence E (" + (adrP.length + E.length) + " / " + adrW.length + " bytes)");
line(git(REPO, ["show", HEAD + ":" + KL], true).equals(klW) && adrHead.equals(adrW), "KNOWN-LIMITATIONS and ADR-021 at HEAD equal 7861444b");
line(git(REPO, ["show", WORDS_PARENT + ":" + KL], true).equals(git(REPO, ["show", BASE + ":" + KL], true)) && adrP.equals(adrBase), "KNOWN-LIMITATIONS and ADR-021 at 3987712c equal BASE (7861444b is their only change)");

// ---- 7. commit e70f4ef3: only //! lines, only the two test files
const df = git(REPO, ["show", "--format=", "--name-only", DOCS]).trim().split("\n").sort();
line(JSON.stringify(df) === JSON.stringify(["engine/tests/nan_box_area_rows.rs", "kernel/tests/nan_box_area_rows_skp.rs"]), "commit e70f4ef3 changes " + JSON.stringify(df));
const dd = git(REPO, ["show", "--format=", "-U0", DOCS]);
let changed = 0, bad = [];
for (const l of dd.split("\n")) {
  if (l.startsWith("+++") || l.startsWith("---") || l.startsWith("@@") || l.startsWith("diff ") || l.startsWith("index ")) continue;
  if (l.startsWith("+") || l.startsWith("-")) {
    changed++;
    if (!/^[+-]\/\/!/.test(l)) bad.push(l);
  }
}
line(bad.length === 0, "commit e70f4ef3: changed lines " + changed + ", not //! = " + bad.length + (bad.length ? " | " + bad.join(" | ") : ""));

console.log("RESULT " + (fails === 0 ? "ALL-PASS" : fails + " FAIL"));
process.exit(fails === 0 ? 0 : 1);
```

The output, whole except for the 17 INFO lines that list the removed `.rs` lines. Those are summarised after the block.
```
PASS merge-base(BASE, HEAD) = cb861719c4c6825e0b8808fe700f181a13b47e73 expected cb861719c4c6825e0b8808fe700f181a13b47e73
PASS merge-base(main 87b8b16e, HEAD) = cb861719c4c6825e0b8808fe700f181a13b47e73 expected cb861719c4c6825e0b8808fe700f181a13b47e73
PASS commits in BASE..HEAD = 7 expected 7
PASS ceiling KNOWN-LIMITATIONS.md: +4 -2 = 6 of 12
PASS ceiling docs/adr/ADR-021-row-filter-on-viewport-query.md: +8 -0 = 8 of 10
PASS ADR-021 removed lines = 0 expected 0
PASS ceiling engine/src/stream.rs: +372 -17 = 389 of 450
PASS ceiling engine/src/trace.rs: +5 -0 = 5 of 12
PASS ceiling engine/tests/nan_box_area_rows.rs: +760 -0 = 760 of 800
PASS ceiling kernel/RESULTS.md: +43 -0 = 43 of 120
PASS ceiling kernel/tests/nan_box_area_cost.rs: +248 -0 = 248 of 500
PASS ceiling kernel/tests/nan_box_area_rows_skp.rs: +431 -0 = 431 of 600
PASS files changed = 8 of 8 in section 7
PASS total = 1890 of 2504
PASS ADR-021 at BASE is a byte prefix of ADR-021 at HEAD (appended only)
PASS sights 1 and 2: files of the list changed = 0
PASS sight 14: trace.rs changed lines 5, not doc-comment = 0
PASS sight 9: new const lines in trace.rs = 0
PASS sight 7: added lines declaring a pub item = 0
PASS sight 9: added trace::mark( calls = 0
PASS sight 13: removed .rs lines holding assert = 0
INFO removed .rs lines in the range: 17
PASS sight 3: build_sql text at BASE (lines 1463-1769) equals HEAD (lines 1466-1772), sha256 42f39e2da9f270a6 / 42f39e2da9f270a6
PASS sight 3: stream.rs hunks (17) touching build_sql's BASE lines 1463-1769 = 0
PASS sight 6: FLOAT_FILTER_SET line at BASE equals HEAD byte for byte (1/1 lines)
PASS sight 6: FLOAT_FILTER_RESET line at BASE equals HEAD byte for byte (1/1 lines)
PASS sight 6: AREA_SETTING_SET names ["statistics_propagation"]
PASS AREA_SETTING_SET absent at BASE
PASS fences parsed = 5, stated sizes = 5
PASS fence A: 4624 bytes, 1 lines, sha256 a00a0aacc74bf65cb4ce44769013fbc42ea6b3c46b277afdbc9b716bbfbd9fab against the ruling's 4624/1/a00a0aacc74bf65cb4ce44769013fbc42ea6b3c46b277afdbc9b716bbfbd9fab
PASS fence B: 2417 bytes, 1 lines, sha256 f1621260e026e16b532fdab3328a46f18783c70ae99e5493f87eb2ba08abe868 against the ruling's 2417/1/f1621260e026e16b532fdab3328a46f18783c70ae99e5493f87eb2ba08abe868
PASS fence C: 2368 bytes, 1 lines, sha256 8c2843cc87185237d1dab19be443209aea3923f7484ec9a10314e4d6f690829c against the ruling's 2368/1/8c2843cc87185237d1dab19be443209aea3923f7484ec9a10314e4d6f690829c
PASS fence D: 1117 bytes, 1 lines, sha256 4a236019a68571d15e9e9f63b65042f9f55a88964676a361a47fcd2087f028d1 against the ruling's 1117/1/4a236019a68571d15e9e9f63b65042f9f55a88964676a361a47fcd2087f028d1
PASS fence E: 2065 bytes, 8 lines, sha256 02fc21e641c7b647061c7eda8f62a0410293aec04ead801af2acf3846d5e107b against the ruling's 2065/8/02fc21e641c7b647061c7eda8f62a0410293aec04ead801af2acf3846d5e107b
PASS commit 7861444b changes ["KNOWN-LIMITATIONS.md","docs/adr/ADR-021-row-filter-on-viewport-query.md"]
PASS 7861444b's parent is 3987712c
PASS item 90 bold line at index 637 (body, Found, comment, blank); item 105 bold line at 642 (body, comment, blank)
PASS KNOWN-LIMITATIONS at 7861444b equals the parent with A for item 90's body, B after its comment, C for item 105's body, D after its comment (362084 / 362084 bytes)
PASS ADR-021 at 7861444b equals its parent followed by fence E (32184 / 32184 bytes)
PASS KNOWN-LIMITATIONS and ADR-021 at HEAD equal 7861444b
PASS KNOWN-LIMITATIONS and ADR-021 at 3987712c equal BASE (7861444b is their only change)
PASS commit e70f4ef3 changes ["engine/tests/nan_box_area_rows.rs","kernel/tests/nan_box_area_rows_skp.rs"]
PASS commit e70f4ef3: changed lines 13, not //! = 0
RESULT ALL-PASS
```
The 17 removed lines are all in `engine/src/stream.rs`:
- 13 are comment or doc lines, on `FloatFilter`, `setting_live`, `prepare_float_filter`, `Dataset::float_filter`, `FLOAT_FILTER_SET` and `produce`.
- 4 are the old step-4 code of `prepare_float_filter` (the `if … all(Some(false)) && RESET.is_ok() { setting_live.set(false) }`). This is replaced by the new step 4.

Other commands in this check, each with rc 0:
- `git log` / `numstat` over BASE...HEAD;
- `git rev-parse` of the `engine/src/stream.rs` blob at 63f8b9f3 and at HEAD: both are 482abe43a3ab2df30c4d5a505e1051ea714c3da6;
- the harness blob at fafe33bc and at HEAD: both have sha256 0ece8062…e4446.

## Check 2. The change against the form

**§2.1 to §2.3 hold.**
- `AREA_SETTING_SET` names only `statistics_propagation`.
- `FloatFilter.area` is set from `q.bbox.is_some()` in `Dataset::float_filter`. That is the same value that opens `build_sql`'s area arm, and `build_sql` is byte-equal to BASE.
- `prepare_float_filter` covers cases (a) to (d) as its doc lists them:
  - (c) sets the flag only after the SET succeeds. Its error goes through `classify` with `AREA_SETTING_PHASE` "area setting".
  - (d) at step 4 runs `AREA_SETTING_SET` in place of the RESET, as `let _ =`, and leaves `setting_live` set. A failure leaves both names in force, which fence D discloses.

**§2.4 holds on Amendment 2 item 8's reading.** `AREA_SETTING_SET` runs inside `produce` before the prepare, between `PRODUCER_STARTED` and `SQL_PREPARED`.

**There is one SET-and-undo path.** In `stream_inner`'s producer closure:
- an `Ok` outcome runs RESET when `setting_live` is set (a failed RESET drops the lease, which discards it), then `release_healthy`;
- `Err(_) => drop(lease)` discards the lease. That covers a cancel before prepare, a dropped receiver (`tx.send` fails, so `Cancelled`) and a prepare error.

**No other engine path builds SQL from a query's area.** The only `q.bbox` reads are `float_filter`, `build_sql` and `stream_inner`'s capture. Every stream entry calls `stream_inner`: `stream_with_cancel`, `stream_for_publish`, `stream_projected_with_cancel` and the four experimental streams. `stream_inner` calls `produce`, which calls `prepare_float_filter`.

**Caller rule (seam): holds.** The product callers are:
- `open_engine_stream` (kernel/src/lib.rs, the map) calls `stream_with_cancel` / `stream_projected_with_cancel`;
- `run_inner` (kernel/src/publish/mod.rs) calls `stream_for_publish`;
- `PublishScope::to_query` (frontends/shell/src-tauri/src/publish.rs) gives `bbox: Some`, `bbox_crs: None`, `limit: None`, `filter: None`;
- publish-bundle's `--bbox` gives the same shape plus `limit`.

K2, K5 and the R6 harness start from that real shape. No `pub` item was added (sight 7), and no trace mark was added (sight 9).

**Other code checks.**
- JSON: none on a data path.
- CRS: none touched.
- Float precision: the R6 area's edges (2.6e6, 1.2e6) are bound as f64.
- No `unwrap` on a fallible product path. The tests' `expect` calls are test code.

**Comment truth (Amendment 2 item 8: "each made true for a statement with an area"):**
- These are true: the docs of `FLOAT_FILTER_SET`, `FLOAT_FILTER_RESET`, `AREA_SETTING_SET`, the `FloatFilter` fields `area` and `setting_live`, `prepare_float_filter`, and the trace.rs lines.
- Two are not: see Doc-2 and Doc-3.

## Check 3. The tests' power and the R4 mutation table

**All nine hand mutations turned their named tests red, as Amendment 5 / 6 name them.** I read each diff and log in D:/wt-data/i90-build-1220, w2-20 to w2-37. Each diff applies to blob 482abe43, which is the same blob as HEAD.

| Mutation | Tests turned red |
|---|---|
| M1 (as `area: false`) | E6, E7, E8, K4, K5, U2 |
| M2 | U1, U2, E3 |
| M3 | E8 stream 1, U2 (d) NaN-free unknown |
| M4 | E8 stream 2, U2 (c) learned |
| M5 | U3, U2 (three (c) cases) |
| M6 | T11, U2 |
| M7 | U2, E5, T2 |
| M8 | U4 |
| M9 | U5 |

M9's log shows DuckDB's refusal text verbatim: `float filter setting: Invalid Input Error: Cannot change configuration option "disabled_optimizers" - the configuration has been locked`.

**U5:**
- U5 was written, and Amendment 2 item 2's stop was not taken. U5 is green at R3 (w2-16).
- U5 reaches case (c) through `SET lock_configuration = true`, not step 4. That fits fence D / fence E's "which no test reaches".

**The test model is independent of the code under test.** E1 to E9 derive their expected rows from a `meets` model that applies NaN-above-every-number to the four comparisons, not from the engine.

**Round 25:** these are hand mutations, and no record calls a `verify-mutation` run an observation.

## Check 4. The runs against the predictions, and -12 item 4

**R2** at 892c19b9 (w2-08 to w2-13):
- Red: E6, E7, E8, K4, K5, U2 (4 cases) and U5.
- Green: E1 to E5, E9, K1 to K3, U3 and U4.

This is as Amendments 5 and 6 predict. Invalidators 1, 2, 8 and 9 did not fire (K2 and K3 green on main; E1, E2, E4, E9, K1 and K2 green).

**R3** (w2-16, w2-17), all new tests ok, rc 0:

| Crate | ok lines | passed | failed |
|---|---|---|---|
| engine | 67 | 588 | 0 |
| kernel | 75 | 631 | 0 |

**ADV-2026-12-20-12 item 4, by name:**
- Condition 1: K5 and K4 are green at R3 with the change in place.
- Condition 2: no run shows such a row delivered by a Current-view export or a viewport query after the change.

Verdict: **neither** condition fired.

## Check 5. R6

`D:/wt-data/i90-gate-1220/r/r-03-r6-figures.mjs`:
- 3714 bytes, sha256 53b870d9bea12994fa894f57102591dcc0eb856aebe623914a9018d68e4f09f2.
- It recomputes median and p95 (nearest rank), min and max from the TRIAL lines of D:/wt-data/i90-r6-1220 r-35-series1 to r-35-series4. It compares them with the logs' FIG lines and with the RESULTS.md table at HEAD.
- Run as `timeout 300 node … > r-04-r6-figures-output.txt`, exit 0, `RESULT ALL-PASS`. The output is 4541 bytes, sha256 47a2a751d104cf4f235e4262edf9401e5cf1a69b793f91e371955976853c1cef.

Script, whole:
```
// r-03: recompute R6's turn-2 figures from the tester's series logs and compare them with
// kernel/RESULTS.md at HEAD. Read-only.
import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";

const D = "D:/wt-data/i90-r6-1220";
const REPO = "D:/wt/i90-build-1220";
const HEAD = "e70f4ef32307f608c7cefd01faa2b5e866ac35e0";
const series = [[1, "before"], [2, "after"], [3, "before"], [4, "after"]];
const meas = ["stream_first_batch_ms", "stream_drain_ms", "export_whole_ms", "export_build_millis"];
const key = { stream_first_batch_ms: "first_batch_ms", stream_drain_ms: "drain_ms", export_whole_ms: "export_whole_ms", export_build_millis: "build_millis" };
let fails = 0;
const line = (ok, t) => { if (!ok) fails++; console.log((ok ? "PASS " : "FAIL ") + t); };
const rank = (s, p) => s[Math.max(1, Math.ceil((p * s.length) / 100)) - 1];

const results = execFileSync("git", ["-C", REPO, "show", HEAD + ":kernel/RESULTS.md"], { encoding: "utf8", maxBuffer: 64 * 1024 * 1024, timeout: 60000 });
const start = results.indexOf("## Item 90, R6");
line(start >= 0, "the entry's heading found in kernel/RESULTS.md at HEAD");
const entry = results.slice(start);
const table = {};
for (const l of entry.split("\n")) {
  const m = /^\| (\d) \| (before|after) \| (\w+) \| ([\d.]+) \| ([\d.]+) \| ([\d.]+) \| ([\d.]+) \|$/.exec(l);
  if (m) table[m[1] + "/" + m[3]] = { build: m[2], v: [m[4], m[5], m[6], m[7]] };
}
line(Object.keys(table).length === 16, "entry table rows = " + Object.keys(table).length);

for (const [n, b] of series) {
  const log = readFileSync(D + "/r-35-series" + n + "-" + b + ".log", "utf8").split(/\r?\n/);
  const compiling = log.filter((l) => /^\s*Compiling /.test(l)).length;
  console.log("INFO series " + n + " " + b + ": Compiling lines " + compiling + "; Running line: " + (log.find((l) => /Running /.test(l)) || "none").trim());
  const sLine = log.find((l) => l.startsWith("S path="));
  console.log("INFO series " + n + " " + b + ": " + (sLine || "no S line"));
  const area = log.find((l) => l.startsWith("AREA "));
  console.log("INFO series " + n + " " + b + ": " + (area || "no AREA line"));
  const trials = log.filter((l) => l.startsWith("TRIAL "));
  const warm = log.filter((l) => l.startsWith("WARMUP "));
  line(trials.length === 31 && warm.length === 1, "series " + n + " " + b + ": TRIAL lines " + trials.length + ", WARMUP lines " + warm.length);
  const rows = [...trials, ...warm].map((l) => /stream_rows=(\d+)/.exec(l)[1] + "/" + /export_features=(\d+)/.exec(l)[1]);
  const distinct = [...new Set(rows)];
  line(distinct.length === 1 && distinct[0] === "25108/25108", "series " + n + " " + b + ": rows (i)/(ii) in every line " + JSON.stringify(distinct));
  line(log.some((l) => l.trim() === "rc=0"), "series " + n + " " + b + ": log ends rc=0");
  for (const m of meas) {
    const vals = trials.map((l) => Number(new RegExp(" " + key[m] + "=([\\d.]+)").exec(l)[1])).sort((a, c) => a - c);
    const mine = [rank(vals, 50), rank(vals, 95), vals[0], vals[vals.length - 1]].map((x) => x.toFixed(3));
    const fig = log.find((l) => l.startsWith("FIG " + m + " "));
    const fm = fig ? /median=([\d.]+) p95=([\d.]+) min=([\d.]+) max=([\d.]+)/.exec(fig).slice(1, 5) : null;
    const t = table[n + "/" + m];
    const ok = fm && t && t.build === b && JSON.stringify(mine) === JSON.stringify(fm) && JSON.stringify(mine) === JSON.stringify(t.v);
    line(ok, "series " + n + " " + b + " " + m + ": recomputed " + mine.join("/") + "; FIG " + (fm ? fm.join("/") : "none") + "; entry " + (t ? t.build + " " + t.v.join("/") : "none"));
  }
}
console.log("RESULT " + (fails === 0 ? "ALL-PASS" : fails + " FAIL"));
process.exit(fails === 0 ? 0 : 1);
```

**Results:**
- All 16 rows match the logs and the entry.
- Each series has 31 TRIAL lines and 1 WARMUP line. Rows are 25108/25108 in every line. Each log ends rc=0 and has no Compiling lines.
- The AREA line is `xmin=2600000 ymin=1206320 xmax=2606340 ymax=1212660`. That equals `ViewId::FarQuarter`'s box in kernel/tests/first_batch_factorial.rs for a 317-column grid (top 1212660, edge 6340).
- The script printed "no S line" only because the line has a "test cost_series ... " prefix. A grep found `S path=… bytes=151629665 sha256=fe61e704…`, which equals the reference in state/consults/2026-12-19-nan-containment-cost-run-tester-report.md (its Size line; 3 hash matches).

**The harness and the entry:**
- The harness bytes equal 0ece8062 at fafe33bc and at HEAD.
- The entry holds turn-2 figures only.
- It claims nothing against docs/08 ("Nothing is claimed"). No unmeasured perf claim appears in the added code lines (searched for cost / faster / budget / docs/08 / latency).
- Amendment 7 records the second machine turn.

R6 is as the form says. Documentation findings: Doc-4 and Doc-5.

## Check 6. The advisor's words (ADV-2026-12-20-14), five fences, clause by clause at HEAD

### Fence A (item 90's body). The new sentences hold.

1. "On `main`, a feature whose stored smallest x or smallest y is not a number is left out of every such area."
   - **Holds.** Under `statistics_propagation` off, `build_sql`'s comparison `xmin <= area.xmax` is kept, and DuckDB orders NaN above every number. Shown by E1, E2, E4 and E9, and by K1, K2, K4 and K5.
2. "The engine has DuckDB make every query that has an area with one step of its planning, `statistics_propagation`, turned off; …"
   - **Holds.** Cases (c) and (d) both turn it off, and no other path carries an area (check 2).
   - "stayed in the query for every area tried" rests on the trial's way-3 plans, made outside the engine's stream (Ev-3).
3. "… passes the comparison of that value, and that part is as it was …"
   - **Holds.** E3 is green both at R2 (before) and at R3 (after). The "left out of an area it lies in, which no run has shown" clause is honest.
4. The sentence on a filter decided row by row.
   - **Holds, with a note.** E5 shows id 14 delivered under the filter. The without-filter half on that file is shown only under M7 (w2-33). E3 shows it on another file.
5. "the only such files exported were ones with a value that is not a number as a stored smallest x, through the kernel and not the app"
   - **Holds.** K2, K3 and K5 use ids 3 and 15, whose smallest x is NaN. The trial exported K's file for three areas.
6. "Before this change on `main` … for every other area it was left out, also where it lies in the area."
   - **Holds on the tested files** (the trial's W rule; K5 red at R2). It is qualified by sentence 8.
7. "So an export of the Current view made before the change can carry such a feature where one made after it … does not, and the records of the two bundles name the same operation and the same extent."
   - **Holds.** K5 is red at R2 and green at R3, and K5 reads the manifest's operation and extent.
8. "What is said here … rests on … small files of at most four groups of rows … v1.5.5 …"
   - **Holds.** Cargo.lock has libduckdb-sys 1.10505.0.
9. "The v0.2 branch does not have this change, and the change is in no release."
   - **Holds.**

**Pre-existing sentences of item 90:** unchanged by the piece, and still true at HEAD. The piece adds no message; frontends are untouched.

### Fence B (item 90's comment). One clause is untrue.

The clause "K3 with the Whole dataset's, each bundle's manifest read for its operation and extent" is untrue for K3. `kernel/tests/nan_box_area_rows_skp.rs`'s K3 reads only the manifest's kind `Some("whole-file")`; there is no extent. K2 and K5 read the operation and the extent (their assertions "the manifest must record the extent").

The not-covered list holds, step-4 failure included. → **Doc-1.**

### Fence C (item 105's sentence). Holds.

"A filter whose floating-point columns all hold no NaN in the open file is not decided row by row: its query with no area is made as before, and its query with an area is made as item 90 says …"
- No area: case (b)'s step-4 RESET.
- With an area: cases (c) and (d)'s step 4.

The step-4 failure, where both names stay and the filter is decided row by row, is the exception fence D discloses.

### Fence D (item 105's comment). Holds.

E4 and E8 are each two streams of one area: the first makes the check, the second finds the fact. The U-tests read the connection's setting. The cited symbols exist.

### Fence E (the ADR-021 Note of 2026-12-20). Holds.

- **Item 1:**
  - "Every stream statement that carries an area runs with … `statistics_propagation`, set before … undone or the connection discarded … (libduckdb-sys 1.10505.0, v1.5.5)": holds (check 2).
  - "A statement that the Note 2026-12-19, item 1, puts under both names stays under both": holds. That item covers a column that holds NaN, which stays under `FLOAT_FILTER_SET`.
  - The reason sentence holds on the files tested, as it says. "With it off, such a row is delivered for no area" follows from the kept comparison and the NaN ordering.
- **Item 2:**
  - "holds from this Note on for a statement with no area": holds.
  - "whether it finds the column's fact or makes the check itself": holds, as case (c) and case (d) step 4 respectively.
  - "where the setting made after that check fails, which no test reaches, it runs under both names": holds. U5 reaches case (c), not step 4.
- **Item 3:**
  - "A statement with an area that made no setting before now makes one more statement … before its prepare … and one more after it where it ends without error, the undo": holds for case (c), which made no setting before.
  - Case (d) made a setting before, so it falls outside the subject. Its step 4 swaps RESET for `AREA_SETTING_SET` (same count before the prepare) and adds the closing RESET.
  - "one file of 100,000 features and one area with a warm file cache": holds (`FEATURES = 100_000`; one warm-up per series).

## Check 7. Draft ADV-2026-12-20-11, sentence by sentence at HEAD

### Item 1, its lead sentence and the seven bullets

| Sentence | Verdict |
|---|---|
| Lead: "I take the change to the export as the piece's form declares it …" | Holds |
| B1: "It concerns a file …" | Holds |
| B2, sentence 1: "Today … carries such a feature only when the view meets the stored box of every feature …" | Holds on the tested files (trial W; R2) |
| B2, sentence 2: "It then carries every feature of the file … whether or not the view holds them." | Holds (every stored box meets the view, so the plan drops the comparisons) |
| B2, sentence 3: "For every other view it leaves the feature out, even when the view holds it." | Holds (K5 red at R2) |
| B3, sentence 1: "After the fix … does not carry such a feature, whatever the view." | Holds (kept comparison, NaN ordering; K2 and K5 green at R3) |
| B3, sentence 2: "So an export that carries such a feature today …" | Holds |
| B4: "Both rest on small files of at most four row groups … Files written by other programs are not tested." | Holds |
| B5, sentence 1: "… largest x or largest y is carried and left out as today." | Holds (E3 green before and after; the plan for that case is unchanged) |
| B5, sentence 2: "That part belongs to a later piece." | Holds as the advisor's statement of the plan |
| B6: "An export of the Whole dataset carries every such feature, before and after." | Holds (no area, so no setting; K3 green at R2 and R3) |
| B7, sentence 1: "`publish-bundle` with `--bbox` does as the Current view, and without it as the Whole dataset." | Holds (kernel/src/bin/publish-bundle.rs builds `bbox: Some(b), bbox_crs: None, limit` or `bbox: None`) |
| B7, sentence 2: "Given `--limit` as well … the lowest ids first, in either case, so with `--bbox` a feature the fix leaves out can make room for the next id." | Holds (`StreamPlan::for_publish` uses `RowOrdering::ByIdentityAscending`; `build_sql` emits `ORDER BY {source_column} ASC` then `LIMIT n`) |

### Items 2 to 4

| Sentence | Verdict |
|---|---|
| Item 2, sentence 1: "Nothing in the app says that a feature was added or left out, before or after." | Holds (no message added; no frontends change) |
| Item 2, sentence 2: "KNOWN-LIMITATIONS item 90 takes new words … they say what item 3 below says." | Holds (fence A sentence 7) |
| Item 3: "Two bundles … can hold different features under the same record." | **Untrue on its words** (Doc-7) |
| Item 4, sentence 1: "… run on 2026-12-20, on today's code." | Holds |
| Item 4, sentence 2: "One such file was exported through the kernel for three views." | Holds (trial report: `area_of` over three areas for K) |
| Item 4, sentence 3: "The other cases went through the engine's area query … or through a statement of the same shape run outside the engine; that statement is the only way the fix's setting was tried, since the fix is not yet built." | Holds at its date (note: at HEAD the fix is built and was run at R3) |
| Item 4, sentence 4: "The app itself was not run." | Holds |
| Item 4, sentence 5: "The piece's form had predicted … found that it does not, and the words above are corrected from that." | Holds (Amendments 4 and 5) |
| Item 4, sentence 6: "The piece's tests run the export again, before and after the fix." | Holds (K2 and K5 at R2 and R3) |
| Item 4, sentence 7: "If they show otherwise, the build stops and it comes back to me before the piece merges." | Holds (invalidators 2, 8 and 9; none fired) |

On item 3: `kernel/src/bundle/mod.rs`'s `Manifest` carries `rows`, `bundle` (the bundle's hash), `bounds` and `software`, and these differ between the two bundles. What is the same is the `operation`, with its extent.

## Check 8. Departures (each against the evidence I rely on)

**Build worker 1:**
- It read worker.md from C:/dev/spatial-ide, and its fetch and `worktree add` wrote into the main .git. These are process departures; they do not touch the branch's bytes, which I read by hash.
- It rewrote U2's table with python. These are test lines only, and U2 at HEAD is the U2 that M3 to M7 turned red.

**Build worker 2:**
- The R4 filters were substrings. This could only run more tests; I checked each named test's line in the logs.
- M1 was made as `area: false`. That is a fair form of "the area does not reach the setting", and it turned the area tests red.
- The module docs were left stale. e70f4ef3 fixed them, apart from Doc-6.

**R6 turn 1:** a status call exited 124, and the WB build ran after a cd. No turn-1 figure is in the entry.

**R6 turn 2:**
- `git commit -s`: every commit in the range, and main's last five, carry a sign-off line, so this is main's practice and not a typed line. No address is quoted here.
- Series 3 and 4 were checked against the turn-1 line after the fact. My r-03 recomputation covers all four series.

**Words worker:**
- The first commit attempt failed, with no effect.
- The module-doc prose is the worker's own (Doc-6).

**Trial run, departures 1 to 14:** way 3 used a statement outside the engine plus a bound copy. That touches fence A's "stayed in the query for every area tried" (Ev-3). It is disclosed in fence B's evidence line and in draft -11 item 4. The others do not touch evidence I rely on.

## Check 9. Posture, ADRs, the three rules

- **(a) docs/09 predicate admission: changes nothing.** pool.rs (`CONFIGURE_SQL`), predicate.rs and `build_sql` are unchanged (sights 1, 2 and 3). The constants reach no caller text.
- **(b) SKP and the data plane: changes nothing.** No protocol/ or kernel/src file changed.
- **(c) The shell: changes nothing.** No frontends file changed.
- **(d) As the form says.** The shell app, slice-host and publish-bundle `--bbox` reach the change through `stream_inner`, and the test binaries link it.
- **ADRs: hold.** The only ADR change is ADR-021's appended Note, byte-equal to fence E, and BASE is a byte prefix of HEAD. No ADR text was rewritten.
- **The three rules:** no frontends/shell file was changed, so none applies.
- **Round 25:**
  - §7: no overrun, so class 8 does not arise.
  - No scope addition on a standing rule.
  - No test-text span is pinned at a branch commit.
  - No five-line form.

## Findings

**Correctness:** none.

**Evidence (none blocks):**
- **Ev-1 (owed at the merge check, not blocking this gate).** Amendment 2 item 7 has the PR body name the CI run of the frontends/shell/src-tauri Rust tests, which link the change (posture (d)). It is not visible to this gate; the merge check resolves it.
- **Ev-2 (note).** The R3 logs (w2-16, w2-17) do not name their commit. I infer 63f8b9f3 from the timing. The code under test is byte-equal to HEAD: the stream.rs blob is 482abe43 at both, and later commits change only a new harness, records and `//!` lines (r-01, items 6 and 7).
- **Ev-3 (note).** Fence A's "the four comparisons … then stayed in the query for every area tried" rests on plans of a literal statement and a bound copy run outside the engine's stream (trial way 3). No plan of the engine's own prepared statement exists. Fence B names the trial as its evidence, so the sentence is not hidden.

**Documentation (each must-fix before the merge):**

- **Doc-1. Fence B, the K3 clause (KNOWN-LIMITATIONS item 90's second comment; the advisor's words).**
  - Replace "K3 with the Whole dataset's, each bundle's manifest read for its operation and extent)" with "K3 with the Whole dataset's; K2's and K5's manifests read for their operation and extent, K3's for its operation)".
  - Clause check: K2 and K5 assert "the manifest must record the extent" and the operation `covering-bbox-intersects`; K3 asserts the kind `Some("whole-file")` only.
  - Fence B's hash then changes, so the ruling's fence and the branch go to the advisor together.

- **Doc-2. `Dataset::float_filter`'s doc in engine/src/stream.rs (the worker's).**
  - Replace "so that a statement with an area also runs under `AREA_SETTING_SET`." with "so that a statement with an area also runs with `statistics_propagation` off: under `AREA_SETTING_SET`, or under `FLOAT_FILTER_SET` where a named float column holds NaN or the setting after the check fails."
  - Clause check: `prepare_float_filter` cases (c) and (d); step 4 `let _ =`.

- **Doc-3. `produce`'s comment above `prepare_float_filter(conn, path, cancel, float)?;` (the worker's).**
  - Replace "`AREA_SETTING_SET` when the statement carries an area and that setting is not made; nothing at all otherwise." with "with `AREA_SETTING_SET` in place of that RESET when the statement carries an area; `AREA_SETTING_SET` alone when the statement carries an area and that setting is not made; nothing at all otherwise."
  - Clause check: case (d) at step 4, then case (c), then case (a).
  - Doc-2 and Doc-3 are comment lines inside stream.rs's ceiling (389 of 450).

- **Doc-4. kernel/RESULTS.md, item 90's R6 entry (the worker's).**
  - The entry quotes the form's §2.4 second sentence, "For every stream with an area, `AREA_SETTING_SET` falls between …", with no reading. Amendment 2 item 8 narrows it, and the bare sentence is untrue for case (d) with a NaN column.
  - Add after the quote: "Amendment 2 item 8 reads it: for every stream with an area under which `AREA_SETTING_SET` runs (§2.3, case (c), and case (d) at step 4)."
  - Clause check: the form's Amendment 2 item 8; `prepare_float_filter`.

- **Doc-5. kernel/tests/nan_box_area_cost.rs carries no SPDX header.** It is the only kernel test file without one.
  - Add the header line its sibling `kernel/tests/nan_box_area_rows_skp.rs` carries.
  - This changes the harness's sha256 from 0ece8062. The R6 entry should then name fafe33bc as the commit its harness ran at, the pin being authoritative for the run. The advisor may instead rule the gap recorded.

- **Doc-6. engine/tests/nan_box_area_rows.rs, module doc (the worker's).**
  - Replace "on one open dataset per test, so a later stream runs on a reused connection." with "on one open dataset per file written (`open_file`), so a later stream on that file runs on a reused connection."
  - Clause check: `open_file` writes one file and opens one `Dataset`; E9 calls it once per file.

- **Doc-7. Draft ADV-2026-12-20-11, item 3 (the advisor's words; already put to the human by ADV-2026-12-20-12).**
  - Replace "can hold different features under the same record." with "can hold different features under records that name the same operation and the same extent."
  - Clause check: `Manifest`'s `operation` is the same, as K5 shows; `rows`, `bundle` and `bounds` differ.
  - Whether a corrected text travels to the human is the advisor's ruling.
  - Note, not a finding: item 4's "since the fix is not yet built" is true at its date. Read at HEAD, it is dated.

**Also noted, true:** `FLOAT_FILTER_SET`'s doc ("when its filter names a float column that holds NaN") predates the piece and leaves out the not-yet-known case. It is out of this piece's change.

## Files read

**Whole:**
- **Code and tests** (D:/wt/i90-build-1220 at HEAD):
  - engine/tests/nan_box_area_rows.rs, kernel/tests/nan_box_area_rows_skp.rs, kernel/tests/nan_box_area_cost.rs;
  - the BASE...HEAD diffs of engine/src/stream.rs, engine/src/trace.rs, kernel/RESULTS.md, KNOWN-LIMITATIONS.md and the ADR-021 Note.
- **Form and rulings** (D:/wt/read-main-87b8b16e):
  - governance/forms/engine/NAN-IN-A-STORED-BOX-LEFT-OUT-OF-AN-AREA-FULL-PREREGISTRATION.md, with Amendments 1 to 7;
  - ADV-2026-12-20-14, ADV-2026-12-20-12, ADV-2026-12-20-13;
  - draft ADV-2026-12-20-11 (state/consults).
- **Reports** (state/consults/gates): the build worker's report and report 2, R6 tester report 2, the words worker's report.
- **My files:** r-01, r-02, r-03, r-04.

**In part:**
- **engine/src/stream.rs at HEAD:**
  - constants and `FloatFilter` (from `quote_ident` to `prepare_float_filter`'s doc);
  - `prepare_float_filter`, `produce`'s opening, `Dataset::float_filter`'s doc, the area use in `stream_inner`;
  - `StreamPlan::for_publish`;
  - `build_sql`'s ORDER BY / LIMIT lines;
  - U5's doc.
- **Other code at HEAD:**
  - kernel/src/bin/publish-bundle.rs (bbox and limit lines);
  - kernel/src/bundle/mod.rs (`Manifest` fields);
  - kernel/src/lib.rs (`create_from_raw_params` bbox lines);
  - kernel/tests/first_batch_factorial.rs (`edge`, `FileId::path`, `ViewId::bbox`);
  - the ls-files of kernel/examples, engine/examples, kernel/src/bin.
- **Records and reports on main:**
  - KNOWN-LIMITATIONS item 90's line at HEAD;
  - ADR-021 Note 2026-12-19;
  - R6 tester report 1 (departures section);
  - the trial run report (sections 5 to 6 and 11, plus a grep);
  - the span check before the build gates (head and a grep);
  - the eight form-gate reports (grep for build asks only);
  - the cost-run report state/consults/2026-12-19-nan-containment-cost-run-tester-report.md (grep for S's size and hash);
  - governance/PLAN.yaml (the S2 node's lines);
  - Cargo.lock (duckdb lines).
- **Lead folders:**
  - D:/wt-data/i90-build-1220 w2-08 to w2-13, w2-16, w2-17, w2-20 to w2-37;
  - D:/wt-data/i90-r6-1220 r-27, r-31 to r-37 and the four series logs (by my script).
- **Commit messages:** of the seven commits and main's last five, by count only.

**Not read** (sizes only): ADV-2026-12-19-20, ADV-2026-12-20-01, -03, -04, -06, -07, -08, -10, and the span check after the form. D:/wt-data/i90trial-1220 and D:/wt-data/i90-words-1220 were read through the reports only.

No call was refused.

---

*Custodian's filing note (2026-12-20): the reviewer's build-gate hand-back, attempt 1, whole as it arrived, its lines without the two-space indent the message frame adds (46831 bytes, sha256 f825b3708c91356e468b80016260f16197de96074141550f2e80abbd71160355). Reviewer a10bf920d2055d76f, claude-opus-5-5 alone by the facts script, its calls from 2026-12-20T13:49:13Z to 2026-12-20T14:05:40Z, with the Bash, Read and SubagentHandback tools only. The facts script names the main checkout 78 times: 77 Bash calls whose recorded starting folder is the main checkout, the shell's own, and the hand-back's text once, where it says a build worker read its definition there. The claimed runs were checked by their files in D:/wt-data/i90-gate-1220/r: each of the four is at the size and sha256 the report gives, each written inside the facts window (r-01-bounds.mjs written 2026-12-20T13:52:35Z; r-02-bounds-output.txt written 2026-12-20T13:52:41Z; r-03-r6-figures.mjs written 2026-12-20T13:54:07Z; r-04-r6-figures-output.txt written 2026-12-20T13:54:07Z), and both outputs end RESULT ALL-PASS. Its verdict is PASS WITH NOTES at e70f4ef32307f608c7cefd01faa2b5e866ac35e0. Its Doc-1 is the architect's D2, the same clause of fence B and the same replacement words. Where the two gates read one place differently, the advisor has both before anything is changed: draft ADV-2026-12-20-11 item 3, which the reviewer finds untrue on its words (Doc-7) and the architect finds true read as the manifest's operation record; the comment in `produce` (Doc-3 against D3); and the R6 entry in kernel/RESULTS.md (Doc-4 against D1). Doc-2, Doc-5 and Doc-6 go to the advisor in the same message.*
