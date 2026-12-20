VERDICT: PASS WITH NOTES — the cites piece at bea1c3dd; own bounds check OK; files 8 of 8; +18/-16; comment lines only yes; cites right item 12 of 12; line numbers left none; other words changed none; worker's fmt exits not attributable (five logs read `rc=0` and none names its command); worker's verify-cites exit 0; posture (a) changes nothing (b) changes nothing (c) changes nothing (d) comments only; three rules untouched

Reviewed: cut/skp-line-cites-outside-close-races @ bea1c3ddc87e878643809e7d7ea04dd17ea38547 (BASE d986d82c64535ff7926e96991824ff201c7d23ca; gate range BASE...HEAD).

There are no blocking findings, and none in Correctness or Evidence. Two Documentation findings (D1 and D2, under Findings) are to be fixed before the merge.

## Check 1: the form's bounds, by my own script

Script: D:/wt-data/skpcites-gate-1220/r/r-01-bounds.mjs. I wrote it with one quoted here-document, ran it once in the foreground (`timeout 120 node … | head -c 2000000 > D:/wt-data/skpcites-gate-1220/r/r-02-bounds.out`), and it exited 0. The script, whole:

```
// r-01: the reviewer's own bounds check for skp-line-cites-outside-close-races.
import { execFileSync } from "node:child_process";
const REPO = "D:/wt/skpcites-1220";
const BASE = "d986d82c64535ff7926e96991824ff201c7d23ca";
const HEAD = "bea1c3ddc87e878643809e7d7ea04dd17ea38547";
const git = (...a) => execFileSync("git", ["-C", REPO, ...a], { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
let fails = 0;
const line = (ok, msg) => { if (!ok) fails++; console.log((ok ? "PASS " : "FAIL ") + msg); };

// 0. HEAD is the piece
const headNow = git("rev-parse", "HEAD").trim();
line(headNow === HEAD, `checkout HEAD ${headNow} vs expected ${HEAD}`);

// 1. files
const SCOPE = [
  "engine/tests/admission_p4_corpus.rs",
  "frontends/shell/src-tauri/src/lib.rs",
  "frontends/shell/src-tauri/src/pool_poll.rs",
  "frontends/shell/src/App.tsx",
  "frontends/shell/src/streaming/liveTicketSet.ts",
  "frontends/shell/src/streaming/tileViewportStreamManager.test.ts",
  "frontends/shell/src/streaming/tileViewportStreamManager.ts",
  "kernel/tests/no_generation_in_persisted_artifacts.rs",
];
const files = git("diff", "--name-only", `${BASE}...${HEAD}`).split("\n").filter(Boolean);
const extra = files.filter((f) => !SCOPE.includes(f));
const missing = SCOPE.filter((f) => !files.includes(f));
line(extra.length === 0 && missing.length === 0, `files in range ${files.length}; outside Scope ${extra.length} [${extra.join(", ")}]; Scope files untouched ${missing.length} [${missing.join(", ")}]`);

// 2. numstat
let add = 0, del = 0;
for (const r of git("diff", "--numstat", `${BASE}...${HEAD}`).split("\n").filter(Boolean)) {
  const [a, d] = r.split("\t");
  add += Number(a); del += Number(d);
}
line(add <= 30 && del <= 30, `numstat +${add}/-${del} against budget +30/-30`);

// 3. commits
const commits = git("log", "--format=%H %P", `${BASE}..${HEAD}`).split("\n").filter(Boolean);
const parts = commits.length === 1 ? commits[0].split(" ") : [];
line(commits.length === 1 && parts.length === 2 && parts[0] === HEAD && parts[1] === BASE, `commits in BASE..HEAD ${commits.length}; first commit ${parts[0] || "-"} parents [${parts.slice(1).join(" ")}]`);

// 4. comment lines only
const u0 = git("diff", "-U0", `${BASE}...${HEAD}`);
let cur = null;
const counts = { rsPlus: 0, rsMinus: 0, tsPlus: 0, tsMinus: 0, nonComment: 0 };
const hunks = [];
let h = null;
for (const l of u0.split("\n")) {
  if (l.startsWith("diff --git ")) { cur = null; h = null; continue; }
  if (l.startsWith("+++ ")) { cur = l.slice(6); continue; }
  if (l.startsWith("--- ")) continue;
  if (l.startsWith("@@")) { h = { file: cur, header: l, minus: [], plus: [] }; hunks.push(h); continue; }
  if (!h) continue;
  if (l.startsWith("+") || l.startsWith("-")) {
    const body = l.slice(1);
    const t = body.trimStart();
    const isRs = cur.endsWith(".rs");
    const ok = isRs ? t.startsWith("//") : (t.startsWith("//") || t.startsWith("*") || t.startsWith("/**"));
    if (!ok) { counts.nonComment++; console.log(`  non-comment line in ${cur}: ${l}`); }
    const key = (isRs ? "rs" : "ts") + (l[0] === "+" ? "Plus" : "Minus");
    counts[key]++;
    (l[0] === "+" ? h.plus : h.minus).push(body);
  }
}
line(counts.nonComment === 0, `comment lines: rs added ${counts.rsPlus}, rs removed ${counts.rsMinus}, ts added ${counts.tsPlus}, ts removed ${counts.tsMinus}, non-comment ${counts.nonComment}`);

// 5. the twelve old cites at BASE on their line, absent at HEAD
const CITES = [
  [1, "frontends/shell/src/App.tsx", 715, "kernel/src/skp.rs:1136"],
  [2, "frontends/shell/src/App.tsx", 755, "kernel/src/skp.rs:731"],
  [3, "frontends/shell/src/App.tsx", 1761, "candidateArmSession.ts:311"],
  [4, "frontends/shell/src/streaming/tileViewportStreamManager.ts", 982, "kernel/src/skp.rs:797-803"],
  [5, "frontends/shell/src/streaming/tileViewportStreamManager.test.ts", 1725, "kernel/src/skp.rs:797-803"],
  [6, "frontends/shell/src/streaming/liveTicketSet.ts", 77, "tileViewportStreamManager.ts:316`/`:324"],
  [7, "frontends/shell/src-tauri/src/pool_poll.rs", 12, "kernel/src/skp.rs:317-319"],
  [8, "frontends/shell/src-tauri/src/lib.rs", 135, "AI_DEVELOPMENT.md:147"],
  [9, "frontends/shell/src-tauri/src/lib.rs", 435, "AI_DEVELOPMENT.md:147"],
  [10, "frontends/shell/src-tauri/src/lib.rs", 518, "constructed at `:271`"],
  [11, "engine/tests/admission_p4_corpus.rs", 417, "kernel/src/skp.rs:1073-1077"],
  [12, "kernel/tests/no_generation_in_persisted_artifacts.rs", 8, "kernel/src/skp.rs:259"],
];
const atBase = {}, atHead = {};
for (const [n, f, ln, old] of CITES) {
  atBase[f] ??= git("show", `${BASE}:${f}`).split("\n");
  atHead[f] ??= git("show", `${HEAD}:${f}`);
  const onLine = (atBase[f][ln - 1] || "").includes(old);
  const inHead = atHead[f].includes(old);
  line(onLine && !inHead, `cite ${n}: "${old}" on BASE line ${ln} of ${f}: ${onLine}; anywhere in HEAD file: ${inHead}`);
}

// 6. words of each changed comment, markers and line breaks set aside
const strip = (s) => {
  let t = s.trim();
  for (const m of ["//!", "///", "//", "/**", "*/", "*"]) { if (t.startsWith(m)) { t = t.slice(m.length); break; } }
  if (t.endsWith("*/")) t = t.slice(0, -2);
  return t.trim();
};
const words = (arr) => arr.map(strip).join(" ").split(/\s+/).filter(Boolean);
// predicted: the cite alone (removed words -> added words), from the form's Scope and the worker's account
const PRED = {
  "frontends/shell/src/App.tsx@715": ["(`kernel/src/skp.rs:1136`),", "(`terminal_detail_of` in `kernel/src/skp.rs`),"],
  "frontends/shell/src/App.tsx@755": ["`kernel/src/skp.rs:731`'s", "`kernel/src/skp.rs`'s"],
  "frontends/shell/src/App.tsx@1761": ["(`candidateArmSession.ts:311`,", "(`candidateArmSession.ts`,"],
  "frontends/shell/src/streaming/tileViewportStreamManager.ts@982": ["(`kernel/src/skp.rs:797-803`),", "(`viewport_query_mint`'s `require_live` in `kernel/src/skp.rs`),"],
  "frontends/shell/src/streaming/tileViewportStreamManager.test.ts@1725": ["(`kernel/src/skp.rs:797-803`).", "(`viewport_query_mint`'s `require_live` in `kernel/src/skp.rs`)."],
  "frontends/shell/src/streaming/liveTicketSet.ts@77": ["(`tileViewportStreamManager.ts:316`/`:324`).", "(`tileViewportStreamManager.ts`)."],
  "frontends/shell/src-tauri/src/pool_poll.rs@12": ["(`kernel/src/skp.rs:317-319`)", "(`kernel/src/skp.rs`)"],
  "frontends/shell/src-tauri/src/lib.rs@135": ["`AI_DEVELOPMENT.md:147`).", "`AI_DEVELOPMENT.md`)."],
  "frontends/shell/src-tauri/src/lib.rs@435": ["`AI_DEVELOPMENT.md:147`,", "`AI_DEVELOPMENT.md`,"],
  "frontends/shell/src-tauri/src/lib.rs@518": ["constructed at `:271`;", "from `setup()`'s `SkpHost::new`;"],
  "engine/tests/admission_p4_corpus.rs@417": ["`kernel/src/skp.rs:1073-1077`.", "the `class` match in `describe_dataset` in `kernel/src/skp.rs`."],
  "kernel/tests/no_generation_in_persisted_artifacts.rs@8": ["(`kernel/src/skp.rs:259`)", "(`kernel/src/skp.rs`)"],
};
const seen = new Set();
for (const hk of hunks) {
  const start = Number(/^@@ -(\d+)/.exec(hk.header)[1]);
  const end = start + hk.minus.length - 1;
  const key = Object.keys(PRED).find((k) => { const [f, ln] = k.split("@"); return f === hk.file && Number(ln) >= start && Number(ln) <= end; });
  const a = words(hk.minus), b = words(hk.plus);
  let p = 0; while (p < a.length && p < b.length && a[p] === b[p]) p++;
  let s = 0; while (s < a.length - p && s < b.length - p && a[a.length - 1 - s] === b[b.length - 1 - s]) s++;
  const rem = a.slice(p, a.length - s).join(" "), ad = b.slice(p, b.length - s).join(" ");
  console.log(`  hunk ${hk.file} ${hk.header.trim()}: BASE words ${a.length}, HEAD words ${b.length}`);
  console.log(`    removed words: ${rem}`);
  console.log(`    added words:   ${ad}`);
  if (!key) { line(false, `hunk ${hk.file} ${hk.header.trim()} holds no cite of the twelve`); continue; }
  seen.add(key);
  line(rem === PRED[key][0] && ad === PRED[key][1], `${key}: difference is the cite alone (predicted "${PRED[key][0]}" -> "${PRED[key][1]}")`);
}
line(seen.size === 12 && hunks.length === 12, `hunks ${hunks.length}; cites matched to a hunk ${seen.size} of 12`);

// 7. line numbers in added lines
for (const hk of hunks) for (const pl of hk.plus) {
  const m = pl.match(/[A-Za-z_./]*:\d+(-\d+)?|`:\d+`/g);
  if (m) console.log(`  line-number-like text in an added line of ${hk.file}: ${m.join(", ")}`);
}
let left = 0;
for (const k of Object.keys(PRED)) if (/:\d/.test(PRED[k][1])) left++;
line(left === 0, `line numbers in the twelve new cite texts: ${left}`);

console.log(fails === 0 ? "BOUNDS-OK" : `BOUNDS-FAIL ${fails}`);
process.exit(fails === 0 ? 0 : 1);
```

Output (`exit=0`), whole, verbatim from D:/wt-data/skpcites-gate-1220/r/r-02-bounds.out:

```
PASS checkout HEAD bea1c3ddc87e878643809e7d7ea04dd17ea38547 vs expected bea1c3ddc87e878643809e7d7ea04dd17ea38547
PASS files in range 8; outside Scope 0 []; Scope files untouched 0 []
PASS numstat +18/-16 against budget +30/-30
PASS commits in BASE..HEAD 1; first commit bea1c3ddc87e878643809e7d7ea04dd17ea38547 parents [d986d82c64535ff7926e96991824ff201c7d23ca]
PASS comment lines: rs added 8, rs removed 8, ts added 10, ts removed 8, non-comment 0
PASS cite 1: "kernel/src/skp.rs:1136" on BASE line 715 of frontends/shell/src/App.tsx: true; anywhere in HEAD file: false
PASS cite 2: "kernel/src/skp.rs:731" on BASE line 755 of frontends/shell/src/App.tsx: true; anywhere in HEAD file: false
PASS cite 3: "candidateArmSession.ts:311" on BASE line 1761 of frontends/shell/src/App.tsx: true; anywhere in HEAD file: false
PASS cite 4: "kernel/src/skp.rs:797-803" on BASE line 982 of frontends/shell/src/streaming/tileViewportStreamManager.ts: true; anywhere in HEAD file: false
PASS cite 5: "kernel/src/skp.rs:797-803" on BASE line 1725 of frontends/shell/src/streaming/tileViewportStreamManager.test.ts: true; anywhere in HEAD file: false
PASS cite 6: "tileViewportStreamManager.ts:316`/`:324" on BASE line 77 of frontends/shell/src/streaming/liveTicketSet.ts: true; anywhere in HEAD file: false
PASS cite 7: "kernel/src/skp.rs:317-319" on BASE line 12 of frontends/shell/src-tauri/src/pool_poll.rs: true; anywhere in HEAD file: false
PASS cite 8: "AI_DEVELOPMENT.md:147" on BASE line 135 of frontends/shell/src-tauri/src/lib.rs: true; anywhere in HEAD file: false
PASS cite 9: "AI_DEVELOPMENT.md:147" on BASE line 435 of frontends/shell/src-tauri/src/lib.rs: true; anywhere in HEAD file: false
PASS cite 10: "constructed at `:271`" on BASE line 518 of frontends/shell/src-tauri/src/lib.rs: true; anywhere in HEAD file: false
PASS cite 11: "kernel/src/skp.rs:1073-1077" on BASE line 417 of engine/tests/admission_p4_corpus.rs: true; anywhere in HEAD file: false
PASS cite 12: "kernel/src/skp.rs:259" on BASE line 8 of kernel/tests/no_generation_in_persisted_artifacts.rs: true; anywhere in HEAD file: false
  hunk engine/tests/admission_p4_corpus.rs @@ -417 +417 @@ fn refusal_code(e: &EngineError) -> String {: BASE words 5, HEAD words 11
    removed words: `kernel/src/skp.rs:1073-1077`.
    added words:   the `class` match in `describe_dataset` in `kernel/src/skp.rs`.
PASS engine/tests/admission_p4_corpus.rs@417: difference is the cite alone (predicted "`kernel/src/skp.rs:1073-1077`." -> "the `class` match in `describe_dataset` in `kernel/src/skp.rs`.")
  hunk frontends/shell/src-tauri/src/lib.rs @@ -135 +135 @@ fn refuse_to_start_before_log<R: tauri::Runtime>(app: &tauri::App<R>, message: &: BASE words 5, HEAD words 5
    removed words: `AI_DEVELOPMENT.md:147`).
    added words:   `AI_DEVELOPMENT.md`).
PASS frontends/shell/src-tauri/src/lib.rs@135: difference is the cite alone (predicted "`AI_DEVELOPMENT.md:147`)." -> "`AI_DEVELOPMENT.md`).")
  hunk frontends/shell/src-tauri/src/lib.rs @@ -435 +435 @@ pub fn run() {: BASE words 9, HEAD words 9
    removed words: `AI_DEVELOPMENT.md:147`,
    added words:   `AI_DEVELOPMENT.md`,
PASS frontends/shell/src-tauri/src/lib.rs@435: difference is the cite alone (predicted "`AI_DEVELOPMENT.md:147`," -> "`AI_DEVELOPMENT.md`,")
  hunk frontends/shell/src-tauri/src/lib.rs @@ -518,3 +518,3 @@ pub fn run() {: BASE words 26, HEAD words 26
    removed words: constructed at `:271`;
    added words:   from `setup()`'s `SkpHost::new`;
PASS frontends/shell/src-tauri/src/lib.rs@518: difference is the cite alone (predicted "constructed at `:271`;" -> "from `setup()`'s `SkpHost::new`;")
  hunk frontends/shell/src-tauri/src/pool_poll.rs @@ -12 +12 @@: BASE words 5, HEAD words 5
    removed words: (`kernel/src/skp.rs:317-319`)
    added words:   (`kernel/src/skp.rs`)
PASS frontends/shell/src-tauri/src/pool_poll.rs@12: difference is the cite alone (predicted "(`kernel/src/skp.rs:317-319`)" -> "(`kernel/src/skp.rs`)")
  hunk frontends/shell/src/App.tsx @@ -715,3 +715,3 @@ export function sessionEndReasonOf(code: string): SessionEndReason {: BASE words 27, HEAD words 29
    removed words: (`kernel/src/skp.rs:1136`),
    added words:   (`terminal_detail_of` in `kernel/src/skp.rs`),
PASS frontends/shell/src/App.tsx@715: difference is the cite alone (predicted "(`kernel/src/skp.rs:1136`)," -> "(`terminal_detail_of` in `kernel/src/skp.rs`),")
  hunk frontends/shell/src/App.tsx @@ -755 +755 @@ export function handleSessionEnded(: BASE words 9, HEAD words 9
    removed words: `kernel/src/skp.rs:731`'s
    added words:   `kernel/src/skp.rs`'s
PASS frontends/shell/src/App.tsx@755: difference is the cite alone (predicted "`kernel/src/skp.rs:731`'s" -> "`kernel/src/skp.rs`'s")
  hunk frontends/shell/src/App.tsx @@ -1761 +1761 @@ export default function App() {: BASE words 11, HEAD words 11
    removed words: (`candidateArmSession.ts:311`,
    added words:   (`candidateArmSession.ts`,
PASS frontends/shell/src/App.tsx@1761: difference is the cite alone (predicted "(`candidateArmSession.ts:311`," -> "(`candidateArmSession.ts`,")
  hunk frontends/shell/src/streaming/liveTicketSet.ts @@ -77 +77 @@ export function isSessionEndedTerminal(terminal: Terminal): boolean {: BASE words 7, HEAD words 7
    removed words: (`tileViewportStreamManager.ts:316`/`:324`).
    added words:   (`tileViewportStreamManager.ts`).
PASS frontends/shell/src/streaming/liveTicketSet.ts@77: difference is the cite alone (predicted "(`tileViewportStreamManager.ts:316`/`:324`)." -> "(`tileViewportStreamManager.ts`).")
  hunk frontends/shell/src/streaming/tileViewportStreamManager.test.ts @@ -1725 +1725,2 @@ describe("TileViewportStreamManager on a source-changed terminal (boundary 4)",: BASE words 12, HEAD words 15
    removed words: (`kernel/src/skp.rs:797-803`).
    added words:   (`viewport_query_mint`'s `require_live` in `kernel/src/skp.rs`).
PASS frontends/shell/src/streaming/tileViewportStreamManager.test.ts@1725: difference is the cite alone (predicted "(`kernel/src/skp.rs:797-803`)." -> "(`viewport_query_mint`'s `require_live` in `kernel/src/skp.rs`).")
  hunk frontends/shell/src/streaming/tileViewportStreamManager.ts @@ -982 +982,2 @@ export class TileViewportStreamManager {: BASE words 11, HEAD words 14
    removed words: (`kernel/src/skp.rs:797-803`),
    added words:   (`viewport_query_mint`'s `require_live` in `kernel/src/skp.rs`),
PASS frontends/shell/src/streaming/tileViewportStreamManager.ts@982: difference is the cite alone (predicted "(`kernel/src/skp.rs:797-803`)," -> "(`viewport_query_mint`'s `require_live` in `kernel/src/skp.rs`),")
  hunk kernel/tests/no_generation_in_persisted_artifacts.rs @@ -8 +8 @@: BASE words 6, HEAD words 6
    removed words: (`kernel/src/skp.rs:259`)
    added words:   (`kernel/src/skp.rs`)
PASS kernel/tests/no_generation_in_persisted_artifacts.rs@8: difference is the cite alone (predicted "(`kernel/src/skp.rs:259`)" -> "(`kernel/src/skp.rs`)")
PASS hunks 12; cites matched to a hunk 12 of 12
  line-number-like text in an added line of frontends/shell/src-tauri/src/pool_poll.rs: kernel/src/lib.rs:181
PASS line numbers in the twelve new cite texts: 0
BOUNDS-OK
```

(The `kernel/src/lib.rs` cite in pool_poll.rs is out of scope and was on the same changed line at BASE. Check 5 shows it is unchanged.)

My own reads before the script, each with rc=0:
- `git rev-parse HEAD` gave bea1c3dd….
- `git log --format=%H%x20%P BASE..HEAD` gave one line, bea1c3dd… with parent d986d82c….
- `git diff --numstat BASE...HEAD`: 1/1 admission_p4_corpus.rs, 5/5 lib.rs, 1/1 pool_poll.rs, 5/5 App.tsx, 1/1 liveTicketSet.ts, 2/1 tileViewportStreamManager.test.ts, 2/1 tileViewportStreamManager.ts, 1/1 no_generation_in_persisted_artifacts.rs.
- `git diff BASE...HEAD`: I read it whole. It holds 12 hunks and every one is a comment line.

## Check 2: each of the twelve, on its own

How I found each writing commit: `git blame -l -L n,n BASE -- <file>`, then a check that the cite text is absent from that commit's parent (`git show <c>^:<file> | grep -cF`). The count at the parent was 0 for all eleven distinct commits, so each blame commit is the commit that wrote the cite. The author column of the blame output is shown as <user>.

```
a955beeb292b5cc7d2635272b849ec68cf16ad1e (<user> 2026-09-17 07:09:00 +0200 715)  * (`kernel/src/skp.rs:1136`), and `formatTerminalRefusal` is what splits it, so no machine
7734b2903b9b67811b71feead6a506abd9fdb874 (<user> 2026-09-22 22:58:55 +0200 755)  * `kernel/src/skp.rs:731`'s `DatasetHandle::mint()`) -- so a stale generation's `forDataset` can
572bb917d93dd759196be47ddd218762abae1810 (<user> 2026-11-14 14:55:59 +0100 1761)           // (`candidateArmSession.ts:311`, the `startCandidateArmSession` comment). Matched on `.skpError.
1176a4833298df8023407659f47470cfc185870f (<user> 2026-09-17 12:54:45 +0200 982)       // this dataset's session (`kernel/src/skp.rs:797-803`), and that refusal lands here -- where
1176a4833298df8023407659f47470cfc185870f (<user> 2026-09-17 12:54:45 +0200 1725)    * check has already ended this dataset's session (`kernel/src/skp.rs:797-803`). On this arm that
a955beeb292b5cc7d2635272b849ec68cf16ad1e (<user> 2026-09-17 07:09:00 +0200 77)  * `isRetryableRefusal` already sets (`tileViewportStreamManager.ts:316`/`:324`). The message's wording
b3a25b62e4d8da00386f52f37b831eb7929855ec (<user> 2026-09-07 01:34:55 +0200 12) //! `SkpHost::catalog()` (`kernel/src/skp.rs:317-319`) -> `Catalog::get(name)` (`kernel/src/lib.rs:181`,
ed016406aafa924a0dbe96cb890cf9cebc973834 (<user> 2026-09-08 12:07:49 +0200 135) /// inside Tauri's `setup()`" mechanic, `AI_DEVELOPMENT.md:147`).
ed016406aafa924a0dbe96cb890cf9cebc973834 (<user> 2026-09-08 12:07:49 +0200 435)             // Tauri's setup()" mechanic, `AI_DEVELOPMENT.md:147`, named for exactly this history).
da9fd5b73eeb11eb981563b3155f5bf816a41d8b (<user> 2026-09-17 01:21:41 +0200 518)                 // answered as an expired ticket. `host` is the `SkpHost` constructed at `:271`;
df31363d1fdfa6075566c347d62e6b54599de917 (<user> 2026-09-18 23:25:40 +0200 417) /// same three variants is `kernel/src/skp.rs:1073-1077`.
fa373f237ebfa9a3af8a5eb622fc439fa758fa5a (<user> 2026-09-18 15:14:49 +0200 8) //! `dataset_session_generation` (`kernel/src/skp.rs:259`) is kernel-authoritative, in-memory state
```

**Cite 1** (App.tsx; written at a955beeb). The cited line, from `git show a955beeb:kernel/src/skp.rs`:
```
pub fn terminal_detail_of(e: &EngineError) -> String {
```
- The cite meant `terminal_detail_of`. The new words name it.
- At HEAD it is still `pub fn terminal_detail_of` in kernel/src/skp.rs, with the same `"<code>: <display>"` format body.
- **Right item.**

**Cite 2** (App.tsx; written at 7734b290). The cited line, from `git show 7734b290:kernel/src/skp.rs`:
```
        let handle = DatasetHandle::mint();
```
- At the writing commit this line is the `DatasetHandle::mint()` call inside `SkpHost::open_dataset`. The comment already named `DatasetHandle::mint()`.
- At HEAD the product call is in `SkpHost::open_attempt`. The path to it is `open_dataset` → `open_under` → `open_attempt`.
- The other `DatasetHandle::mint()` in skp.rs at HEAD is inside test code: the test fn `after_cancelling_a_ticket_whose_source_changed_the_next_viewport_query_refuses_by_name`, after `#[cfg(test)] mod tests`.
- The `mint` function itself is defined in protocol/skp/src/v0/handles.rs. The comment speaks of skp.rs's call, so it stays right.
- **Right item.**

**Cite 3** (App.tsx; written at 572bb917). The cited line, from `git show 572bb917:frontends/shell/src/residency/candidateArmSession.ts`:
```
 * for a refused initial query -- `reissueUnrestricted`'s own promise rejects with the real
```
- This line is inside the doc comment of `startCandidateArmSession`. The comment already said "the `startCandidateArmSession` comment".
- At HEAD that doc comment still carries the same sentence, directly above `export function startCandidateArmSession` in candidateArmSession.ts.
- **Right item.**

**Cites 4 and 5** (tileViewportStreamManager.ts and its test; written at 1176a483, a commit that fixed stale cites in place). The cited lines, from `git show 1176a483:kernel/src/skp.rs`, inside `pub fn viewport_query(`:
```
        if self.generations.live_or_mint(&dataset_name).is_none() {
            return Err(error_of(&EngineError::SourceChanged {
                detail: "{this dataset's session ended when its source was observed to have \
                         changed}"
                    .to_string(),
            }));
        }
```
- This was the live-generation check, inline in `viewport_query`. It refused with `engine.source_changed` before anything was built.
- At HEAD, `SkpHost::viewport_query` is three steps: `viewport_query_resolve`, then `viewport_query_mint`, then `viewport_query_attribute`.
- `viewport_query_mint` opens with `require_live(&self.generations, dataset_name)?;`, before `build_viewport_query`. It keeps the same preceding comment block ("A ticket is refused under an invalidated generation, before anything is built").
- `require_live` is a free `pub(crate) fn`. Its doc reads, verbatim:
  ```
  /// The live check `viewport_query` and `record_step` (`session_history`) share: one function, so
  ```
- For an ended session with `ObservedChange` it returns `EngineError::SourceChanged` with the same detail string.
- It is the same check, factored out: `viewport_query` reaches it through its call to `self.viewport_query_mint(...)`.
- "`viewport_query_mint`'s `require_live`" reads as the call site in `viewport_query_mint`, which is accurate.
- The worker's account (the check moved from `viewport_query` into `viewport_query_mint`) holds.
- **Right item, both.**

**Cite 6** (liveTicketSet.ts; written at a955beeb). The cited lines, from `git show a955beeb:frontends/shell/src/streaming/tileViewportStreamManager.ts`:
```
const RETRYABLE_ENGINE_CODE = "engine.connections_exhausted";
```
```
function isRetryableRefusal(err: unknown): boolean {
```
- The comment already named `RETRYABLE_ENGINE_CODE` and `isRetryableRefusal`.
- At HEAD both are still in tileViewportStreamManager.ts.
- **Right item.**

**Cite 7** (pool_poll.rs; written at b3a25b62). The cited lines, from `git show b3a25b62:kernel/src/skp.rs`:
```
    pub fn catalog(&self) -> Arc<Catalog> {
        self.catalog.clone()
    }
```
- The comment already named `SkpHost::catalog()`.
- At HEAD it is `pub fn catalog` inside `impl SkpHost` in kernel/src/skp.rs.
- **Right item.**

**Cites 8 and 9** (src-tauri lib.rs; written at ed016406). At that commit AI_DEVELOPMENT.md was at the repository root (`git ls-tree` at ed016406). The cited line, from `git show ed016406:AI_DEVELOPMENT.md`:
```
- **Never block or pump inside Tauri's `setup()` (added 2026-09-08, the human's ruling on
```
- Both comments already named the "Never block or pump inside Tauri's `setup()`" mechanic.
- At HEAD the mechanic is in governance/AI_DEVELOPMENT.md: `git grep` finds its bullet in that file.
- governance/MOVED.tsv maps `AI_DEVELOPMENT.md` to `governance/AI_DEVELOPMENT.md`.
- **Right item, both.**

**Cite 10** (src-tauri lib.rs; written at da9fd5b7). The `:271` is a same-file cite. From `git show da9fd5b7:frontends/shell/src-tauri/src/lib.rs`, inside `.setup(|app| {`:
```
            let host = Arc::new(SkpHost::new(catalog.clone(), tickets.clone()));
```
- At HEAD, in `run()`'s `.setup(|app| {` closure: `let host = Arc::new(SkpHost::new(catalog.clone(), tickets.clone(), watch_arm, session_end_tx).with_open_retry_trace(...))`.
- No other `let host` lies between it and `serve(DataPlaneConfig {`, whose `ticket_only(catalog, tickets, host.generations())` the comment annotates. The only other `let host = SkpHost::new(` is inside `#[cfg(test)] mod tests`.
- So the `SkpHost` the comment speaks of is the one `setup()`'s `SkpHost::new` makes.
- **Right item.**

**Cite 11** (admission_p4_corpus.rs; written at df31363d). The cited lines, from `git show df31363d:kernel/src/skp.rs`, inside `fn describe_dataset(ds: &Dataset) -> DescribeResponse {`:
```
            js_exact: identity.js_exact(),
            class: match identity.source() {
                spatial_engine::IdSource::File => "native",
                spatial_engine::IdSource::Mapped { .. } => "mapped",
                spatial_engine::IdSource::SessionOrdinal => "session-ordinal",
```
- The range starts one line early, but it plainly meant the three-arm `class` match.
- At HEAD the same match is inside `describe_dataset` in kernel/src/skp.rs; the enclosing fn was checked by awk.
- **Right item.**

**Cite 12** (no_generation_in_persisted_artifacts.rs; written at fa373f23). The cited line, from `git show fa373f23:kernel/src/skp.rs`:
```
/// `forget_dataset` and `attributed_ticket_count`. `dataset_session_generation` is the **term of art** this
```
- The line is in `GenerationRegistry`'s doc comment, the sentence that defines the term. The comment already names `dataset_session_generation`, and `GenerationRegistry` on its next line.
- At HEAD the same sentence is in the doc comment above `pub struct GenerationRegistry` in skp.rs.
- **Right item.**

**Tally: 12 of 12 right item, 0 wrong, 0 cannot say.**

## Check 3: no line number left, no other word changed

- In the twelve new cite texts there are 0 line numbers in any form (script line "line numbers in the twelve new cite texts: 0").
- The only line-number text in any added line is pool_poll.rs's out-of-scope `kernel/src/lib.rs` cite, which was already on that line at BASE.
- No old cite string survives anywhere in its HEAD file (the cite 1–12 lines of the script).
- Outside the cites no comment word changed. All 12 hunks pass "difference is the cite alone", and that includes the four rewrapped hunks (App.tsx near `handleSessionEnded`'s doc, lib.rs `serve` comment, tileViewportStreamManager.ts, the test).
- Observation, not a finding: two rewraps leave a short ragged line (tileViewportStreamManager.ts "and that refusal lands here -- where"; the test's "`kernel/src/skp.rs`). On this arm that").
- Observation, not a finding: lib.rs's rewrapped line starting "// `SkpHost::new`;" is 101 columns. There is no rustfmt.toml at HEAD (`git ls-tree` found none), so rustfmt's defaults neither wrap comments nor fail on them. The BASE pool_poll.rs line was already 104.

## Check 4: the worker's runs (the worker's, not mine)

The logs are in D:/wt-data/skpcites-1220/w and I read them as leads.

- **Format checks.**
  - w-03.log, w-04.log, w-05.log, w-07.log and w-08.log each hold only `rc=0`, with no other output.
  - w-02.log holds `A` and then `rc=0`.
  - No log and no script in the folder names its command, working directory or tree state. The two scripts there, w-01.sh and w-12.sh, are cite-presence checks.
  - So I cannot tell from the logs which of these are `cargo fmt --all -- --check` at root or in src-tauri, at BASE, before the commit or at HEAD. Six such runs were asked for; five command-less `rc=0` logs exist. See finding D1.
- **Comment check** (check-comments.mjs; two runs, by order and timestamps apparently before the commit and at HEAD). w-06.log and w-09.log are each, verbatim:
  ```
  added 18 removed 16 non-comment 0 files out of scope 0
  COMMENTS-ONLY: PASS
  rc=0
  ```
- **Cite presence.** w-01.log reports all 12 present at BASE; w-12.log reports all 12 gone at HEAD. Both agree with my script.
- **verify-cites** (w-13.log). Exit `rc=0`. Last two lines, verbatim:
  ```
  verify:cites PASS — every rooted (in-tree) path:line reference across 6089 file(s) resolves. (312 loose reference(s) advised above.)
  rc=0
  ```
  None of the 312 advisories is in the eight files. The only App.tsx hits are pins in a 2026-11-03 consult. The log does not name the commit it ran at; its timestamp follows w-12, the HEAD check.

## Check 5: the form's other lines

- No file outside the eight appears in the diff. `git diff --stat BASE HEAD -- frontends/shell/src-tauri/src/origin.rs kernel/src/skp.rs` is empty (rc=0), so origin.rs and skp.rs are unchanged.
- pool_poll.rs's `kernel/src/lib.rs` and `engine/` cites have the same counts at BASE and HEAD (1/1, 1/1, 2/2), and the hunk there is line 12 only.
- No line outside the comments changed (check 1).
- Commit subject, verbatim:
  ```
  docs: comments: stale line cites repointed by item, with no line number (skp-line-cites-outside-close-races)
  ```
  It names the node, and the commit carries one sign-off line (counted, not quoted).
- The form's one verbatim quote, "repointed by item, with no line", matches its source byte for byte: GENERATION-CLOSE-RACES-FOLLOWUPS-PREREGISTRATION.md, Amendment 1, item 1, second sub-bullet, read at BASE.
- The form is within §21c's limits: 8 files and 34 lines.
- The Out-of-scope line names no §21a category as touched.

## Check 6: posture

Posture (a): changes nothing. docs/09's coverage is untouched; the diff is comment lines in eight files and touches no security surface.
Posture (b): changes nothing. No data-plane, protocol, ADR-019 or ADR-020 admission code changed; the `serve(DataPlaneConfig …)` hunk in lib.rs is comment lines only.
Posture (c): changes nothing. No Tauri command, `invoke_handler` or `capabilities/` file is in the diff.
Posture (d): comments only. Every added and removed line is a `//`, `///`, `//!`, `*` or `/**` comment line, so no binary changes in more than its comments.

## Check 7: the three rules

- Rule 1 (an operation names its records beside its button): holds untouched. No UI code or string changed; App.tsx's changes are two doc-comment lines and one line comment.
- Rule 2 (scrolling never changes a control that is not open): holds untouched, because no handler or control code changed.
- Rule 3 (opening a tool never moves the map): holds untouched, because no tool-opening or map code changed.

## Findings

**Correctness:** none.

**Evidence:** none.

**Architecture:** none.

**Documentation (must fix before the merge; does not fail the gate):**

**D1. The worker's format-check runs cannot be attributed from its logs.**
- What I found: the form's Tests+mutation line names `cargo fmt --all -- --check` exits 0 at the build head. The worker's w-02 to w-05, w-07 and w-08 logs carry only `rc=0` (and an `A`) and name no command, directory or tree state (check 4).
- My own reasoning, not a run: no rustfmt.toml exists at HEAD, and no added Rust line has trailing whitespace. Under rustfmt's defaults comment text is not reformatted, so exit 0 is expected.
- Correction, exact words for the worker's report (or the PR body if the report cannot): "Format checks: w-0N.log is `<command>` run in `<directory>` at `<BASE | the working tree before the commit | bea1c3dd>`, exit `<n>`", one line per log, w-02 to w-05, w-07 and w-08.
- If a log cannot be named that way, use instead: "The format check at bea1c3dd is PR 462's CI rustfmt job, run `<id>`, conclusion `<success>`."
- If neither can be supplied, the fmt claim stands unproven and becomes an Evidence finding.

**D2. The form's Authority line credits the docs-audit note with adding the two lib.rs cites; that note names no node for them.**
- The Authority line says "Two notes of 2026-11-05 add three cites to the node", and includes item 1 of the docs-audit note's "Kin outside `docs/`" section.
- That item (state/consults/2026-11-05-docs-audit-task-c-unpinned-cites-triage-architect.md, section "Kin outside `docs/`", item 1) says the node holds lib.rs only for its skp.rs cites and that no PLAN node names this cite.
- What adds the two cites to this node is the node's own PLAN.yaml summary NOTE of 2026-11-05, which cites that item.
- The routing is real and the scope is unaffected; only the attribution is off.
- The form is append-only. Correction, exact words for one appended line on the form: "Authority, corrected: the docs-audit note's Kin outside `docs/` item 1 finds lib.rs's two `AI_DEVELOPMENT.md` cites and names no node for them; the node's PLAN.yaml NOTE of 2026-11-05 adds them here, citing that item."

**Observations (no class, nothing owed):**
- Cites 8 and 9 now read "`AI_DEVELOPMENT.md`'s "…" mechanic, `AI_DEVELOPMENT.md`". The repeat is redundant, and the bare path predates the move to governance/ (MOVED.tsv maps it). The form required only the line number to go here.
- The 101-column and ragged rewraps noted under check 3.

## Files read

- D:/wt/skpcites-1220/governance/forms/kernel/SKP-LINE-CITES-OUTSIDE-CLOSE-RACES-PREREGISTRATION.md (whole)
- `git diff BASE...HEAD` (whole), with `--numstat` and `-U0` (in my script)
- At BASE:
  - governance/forms/kernel/GENERATION-CLOSE-RACES-FOLLOWUPS-PREREGISTRATION.md: section C6's opening, and Amendment 1 item 1
  - state/consults/2026-11-05-drift-sweep-areas-a-b-triage-architect.md: A11, and the routing lines naming the node
  - state/consults/2026-11-05-docs-audit-task-c-unpinned-cites-triage-architect.md: its heading map, "Kin outside `docs/`" items 1–3, and Proposal item 4
  - governance/PLAN.yaml: the `skp-line-cites-outside-close-races` node
  - governance/MOVED.tsv: the AI_DEVELOPMENT.md row
- At the writing commits:
  - kernel/src/skp.rs at a955beeb, 7734b290, 1176a483, b3a25b62, df31363d and fa373f23 (the cited ranges with context, and the enclosing fn)
  - frontends/shell/src/residency/candidateArmSession.ts at 572bb917 (the cited range)
  - frontends/shell/src/streaming/tileViewportStreamManager.ts at a955beeb (the cited range)
  - AI_DEVELOPMENT.md at ed016406 (around the cited line)
  - frontends/shell/src-tauri/src/lib.rs at da9fd5b7 (around the cited line, and `SkpHost::new`/`generations` greps)
- At HEAD:
  - kernel/src/skp.rs: `viewport_query`, `viewport_query_resolve`, `viewport_query_mint`, `require_live`, `catalog`, `terminal_detail_of`, `describe_dataset`'s `class` match, `GenerationRegistry`'s doc sentence, the `DatasetHandle::mint()` calls, the test-module markers
  - frontends/shell/src-tauri/src/lib.rs: `.setup` host construction, the `serve` block, the fn and test-module map
  - candidateArmSession.ts: `startCandidateArmSession`'s doc
  - tileViewportStreamManager.ts: `RETRYABLE_ENGINE_CODE` and `isRetryableRefusal` (grep)
  - governance/AI_DEVELOPMENT.md (grep for the mechanic)
  - DatasetHandle `mint` definitions (grep across *.rs)
  - the rustfmt.toml search
- The commit message of bea1c3dd (sign-off excluded)
- Worker folder D:/wt-data/skpcites-1220/w:
  - whole: w-01.sh, w-01.log, w-02.log to w-10.log, w-12.sh, w-12.log, check-comments.mjs
  - in part: w-11.log (head and tail), w-13.log (head, tail, and greps), msg.txt (first 400 bytes, sign-off and email lines filtered)
- My files:
  - D:/wt-data/skpcites-gate-1220/r/r-01-bounds.mjs
  - D:/wt-data/skpcites-gate-1220/r/r-02-bounds.out

All checks 1 to 7 were made whole.

REPORT PATH: state/consults/gates/2026-12-20-skp-line-cites-outside-close-races-build-reviewer.md

No call was refused.

---

*Custodian's filing note (2026-12-20): the reviewer's build gate, attempt 1, the only gate of this five-line piece, whole as it arrived, its lines without the two-space indent the message frame adds (36670 bytes, sha256 a04bb54cc70c05704af467f38af09dff644aca8992b95f715a3c5ab7984cad31). The reviewer aab7d93cc37a8812c, claude-opus-5-5 alone by the facts script, Bash only, its calls from 2026-12-20T08:02:09Z to 2026-12-20T08:09:50Z; the main checkout appears only as the shell's working folder (41 calls). The custodian's check of its excerpts against its folder D:/wt-data/skpcites-gate-1220/r (its 2 files), the worker's logs w-06.log and w-13.log, the cited files at the 9 commits its blame names, skp.rs at the piece and the piece's subject: 238 non-empty lines in 14 plain fences: 226 appear byte for byte as whole lines of those files, and 12 in none of them (the blame lines carry its <user> mask). Its findings, both Documentation and neither blocking: D1 is answered by the CI runs the worker's filing note names and PR 462's body; D2's words are appended to the form as its Amendment 1 at ledger 1220t.*
