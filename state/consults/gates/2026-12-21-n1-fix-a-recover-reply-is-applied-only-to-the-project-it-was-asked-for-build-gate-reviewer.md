VERDICT: FAIL — N-1 fix at d7872a71; own bounds check OK; ceilings held; sights clear; item 89 bytes equal; doc comment 10 of 10 signed; item 89 14 of 15 signed; note 3 the start offer first; R2 as predicted; R3 green; mutations 6 of 6 as named; recorded mutations hold; amendments resolved; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: cut/n1-fix-a-recover-reply-is-applied-only-to-the-project-it-was-asked-for @ d7872a710a723791f53d63f0b012f7ce35467396 (BASE d9be1ca76ab973c70daa66c7f5312f914088828f; main read at c92ba27c2bb08a7d6c4f65610878c7b034185439).

The FAIL has one cause. I cannot sign one clause of item 89 ("so this is rare"). §2.y says a clause the gate cannot sign stops the piece and goes to the advisor. The code, the tests, all eight runs and both amendments are closed. Exact replacement words are given under the findings.

## Check 1: the form's bounds (my own script, run once)

Floor at the start: "/c above floor", "/d above floor".

The script, D:/wt-data/n1-gate-1221/r/r-01-bounds.mjs, whole:
```js
// r-01: the form's bounds at the gate range BASE...HEAD, every pass line printed from its comparison.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import crypto from "node:crypto";

const REPO = "D:/wt/n1-build";
const MAIN = "D:/wt/read-main-c92ba27c";
const BASE = "d9be1ca76ab973c70daa66c7f5312f914088828f";
const HEAD = "d7872a710a723791f53d63f0b012f7ce35467396";
const git = (...args) => execFileSync("git", ["-C", REPO, ...args], { encoding: "utf8", maxBuffer: 256 * 1024 * 1024 });
const sha = (s) => crypto.createHash("sha256").update(Buffer.from(s, "utf8")).digest("hex");
const bytes = (s) => Buffer.byteLength(s, "utf8");
let ok = true;
const fail = (m) => { ok = false; console.log("FAIL " + m); };

const head = git("rev-parse", "HEAD").trim();
console.log(`HEAD ${head} vs ${HEAD}: ${head === HEAD ? "EQUAL" : "DIFFERS"}`);
if (head !== HEAD) fail("HEAD differs");

// 1. Files and ceilings (section 7).
const ceilings = {
  "frontends/shell/src/App.tsx": 30,
  "frontends/shell/src/project/RecoveryOffer.tsx": 30,
  "frontends/shell/src/admission/AdmissionPanel.tsx": 12,
  "frontends/shell/src/App.recover.test.tsx": 130,
  "frontends/shell/src/project/RecoveryOffer.test.tsx": 8,
  "KNOWN-LIMITATIONS.md": 20,
};
const numstat = git("diff", "--numstat", `${BASE}...${HEAD}`).trim().split("\n").map((l) => l.split("\t"));
let total = 0;
for (const [a, r, f] of numstat) {
  const n = Number(a) + Number(r);
  total += n;
  const c = ceilings[f];
  if (c === undefined) { fail(`file ${f} has no ceiling row`); continue; }
  console.log(`ceiling ${f}: ${a}+${r}=${n} vs at most ${c}: ${n <= c ? "within" : "OVER"}`);
  if (n > c) fail(`over ${f}`);
}
console.log(`ceiling total: ${total} over ${numstat.length} files vs at most 230 over 6: ${total <= 230 && numstat.length <= 6 ? "within" : "OVER"}`);
if (total > 230 || numstat.length > 6) fail("total over");
const planned = Object.keys(ceilings).filter((f) => !numstat.some((row) => row[2] === f));
console.log(`planned files not in the diff: ${planned.length}${planned.length ? " " + planned.join(", ") : ""}`);

// 2. Sight 3.
const names = git("diff", "--name-only", `${BASE}...${HEAD}`).trim().split("\n");
const forbidden = names.filter((f) => /^(kernel|engine|protocol)\//.test(f) || /src-tauri\//.test(f) || /capabilities\//.test(f));
console.log(`sight 3: kernel/engine/protocol/src-tauri/capabilities paths in the diff: ${forbidden.length}: ${forbidden.length === 0 ? "clear" : "HIT " + forbidden.join(", ")}`);
if (forbidden.length) fail("sight 3");

// 3. Sight 1.
const diffAll = git("diff", "-U0", `${BASE}...${HEAD}`);
const added = diffAll.split("\n").filter((l) => l.startsWith("+") && !l.startsWith("+++"));
const marks = added.filter((l) => /\bfails\b|\bskip\b|\btodo\b|\.skip\(|\.todo\(|\.fails\(/i.test(l));
console.log(`sight 1: added lines naming fails, skip or todo: ${marks.length}: ${marks.length === 0 ? "clear" : "HIT"}`);
marks.forEach((l) => console.log("  " + l.slice(0, 200)));
if (marks.length) fail("sight 1 added");
const testHead = git("show", `${HEAD}:frontends/shell/src/App.recover.test.tsx`);
const t1Name = "N-1: a Recover reply for a project's record that lands after a second open is admitted leaves that open's filter and style as they were and issues no query under the record's filter";
const t1Lines = testHead.split("\n").filter((l) => l.includes(`it("${t1Name}"`));
console.log(`sight 1: T1's it line found ${t1Lines.length} time(s); carries fails: ${t1Lines.some((l) => /fails/.test(l)) ? "YES" : "no"}`);
if (t1Lines.length !== 1 || t1Lines.some((l) => /fails/.test(l))) fail("sight 1 T1");
const anyMarkInFile = testHead.split("\n").filter((l) => /\{\s*fails:\s*true\s*\}|it\.skip|it\.todo|it\.fails/.test(l)).length;
console.log(`sight 1: expected-failure, skip or todo marks in App.recover.test.tsx at HEAD: ${anyMarkInFile}`);
if (anyMarkInFile) fail("sight 1 marks in file");

// 4. Sight 8: KNOWN-LIMITATIONS.
const klHead = git("show", `${HEAD}:KNOWN-LIMITATIONS.md`);
const kl = klHead.split("\n");
const i89 = kl.findIndex((l) => l.startsWith("89. "));
const i88 = kl.findIndex((l) => l.startsWith("88. "));
const i90 = kl.findIndex((l) => l.startsWith("90. "));
let iComment = -1;
for (let i = i89 + 1; i < kl.length; i += 1) { if (/^\s*<!--/.test(kl[i])) { iComment = i; break; } }
let iCommentEnd = iComment;
while (iCommentEnd >= 0 && !kl[iCommentEnd].includes("-->")) iCommentEnd += 1;
console.log(`item 89: heading at file line ${i89 + 1}; comment lines ${iComment + 1} to ${iCommentEnd + 1}; item 88 at ${i88 + 1}, item 90 at ${i90 + 1}; order 88<89<90: ${i88 < i89 && i89 < i90 ? "YES" : "NO"}`);
if (!(i88 < i89 && i89 < i90) || iComment < 0) fail("item 89 placement");
const klDiff = git("diff", "-U0", `${BASE}...${HEAD}`, "--", "KNOWN-LIMITATIONS.md").split("\n");
let removed = 0; const addedAt = [];
for (const l of klDiff) {
  const m = /^@@ -\d+(?:,(\d+))? \+(\d+)(?:,(\d+))? @@/.exec(l);
  if (m) {
    removed += m[1] === undefined ? 1 : Number(m[1]);
    const start = Number(m[2]); const count = m[3] === undefined ? 1 : Number(m[3]);
    for (let k = 0; k < count; k += 1) addedAt.push(start + k);
  }
}
const inside = (n) => n >= i89 + 1 && n <= iCommentEnd + 1;
const outside = addedAt.filter((n) => !inside(n));
const outsideNonBlank = outside.filter((n) => kl[n - 1].trim() !== "");
console.log(`sight 8: KNOWN-LIMITATIONS lines removed ${removed}; lines added ${addedAt.length}, at ${addedAt.join(",")}; added outside item 89 and its comment: ${outside.length} (${outside.map((n) => n + "=" + JSON.stringify(kl[n - 1])).join(" ")}), of them non-blank: ${outsideNonBlank.length}`);
if (removed !== 0 || outsideNonBlank.length !== 0) fail("sight 8 lines");
// Item 89 as section 2.y states: from the 89. line up to its comment; prefix and indentation removed; heading, then text joined with single spaces.
const itemLines = kl.slice(i89, iComment).map((l, k) => (k === 0 ? l.replace(/^89\. /, "") : l).replace(/^\s+/, ""));
const heading = itemLines[0];
const text = itemLines.slice(1).join(" ");
const dir = `${MAIN}/state/directives`;
const r15 = fs.readdirSync(dir).filter((f) => f.startsWith("2026-12-21-advisor-ruling-adv-2026-12-21-15-"));
console.log(`ruling 15 files found: ${r15.length}`);
const r15Text = fs.readFileSync(`${dir}/${r15[0]}`, "utf8");
const fences = (t) => { const out = []; const re = /^````text\n([\s\S]*?)\n````$/gm; let m; while ((m = re.exec(t)) !== null) out.push(m[1]); return out; };
const f15 = fences(r15Text);
console.log(`ruling 15 four-backtick text fences: ${f15.length}; each one line: ${f15.every((f) => !f.includes("\n")) ? "YES" : "NO"}`);
const [H, X] = f15;
const stated = [...r15Text.matchAll(/(\d+) bytes with its line feed, sha256 ([0-9a-f]{64})/g)].map((m) => ({ bytes: Number(m[1]), sha: m[2] }));
console.log(`fence H with LF: ${bytes(H + "\n")} bytes vs stated ${stated[0].bytes}: ${bytes(H + "\n") === stated[0].bytes ? "EQUAL" : "DIFFERS"}; sha256 ${sha(H + "\n")} vs stated ${stated[0].sha}: ${sha(H + "\n") === stated[0].sha ? "EQUAL" : "DIFFERS"}`);
console.log(`fence X with LF: ${bytes(X + "\n")} bytes vs stated ${stated[1].bytes}: ${bytes(X + "\n") === stated[1].bytes ? "EQUAL" : "DIFFERS"}; sha256 ${sha(X + "\n")} vs stated ${stated[1].sha}: ${sha(X + "\n") === stated[1].sha ? "EQUAL" : "DIFFERS"}`);
console.log(`item 89 heading (${bytes(heading)} bytes) vs fence H (${bytes(H)} bytes): ${heading === H ? "EQUAL" : "DIFFERS"}`);
console.log(`item 89 text (${itemLines.length - 1} line(s), ${bytes(text)} bytes) vs fence X (${bytes(X)} bytes): ${text === X ? "EQUAL" : "DIFFERS"}`);
if (heading !== H || text !== X) fail("item 89 bytes");
// No sentence of ADV-2026-12-17-07 item 3's fence in the file (a sentence that fence X or H also holds is listed apart).
const r07 = fs.readdirSync(dir).filter((f) => f.startsWith("2026-12-17-advisor-ruling-adv-2026-12-17-07-"));
const f07 = fences(fs.readFileSync(`${dir}/${r07[0]}`, "utf8"));
console.log(`ruling 17-07 files found: ${r07.length}; four-backtick text fences: ${f07.length}`);
const sentences = f07.flatMap((f) => f.replace(/^\*\*|\*\*$/g, "").split(/(?<=\.)\s+/)).filter((s) => s.length > 0);
const klFlat = kl.map((l) => l.replace(/^\s+/, "")).join(" ");
const present = sentences.filter((s) => klFlat.includes(s));
const presentShared = present.filter((s) => H.includes(s) || X.includes(s));
const presentOwn = present.filter((s) => !(H.includes(s) || X.includes(s)));
console.log(`sight 8: 17-07 item 3 sentences ${sentences.length}; found in KNOWN-LIMITATIONS at HEAD ${present.length}; of them also in fence H or X (item 89's own words) ${presentShared.length}; found and not item 89's words: ${presentOwn.length}`);
presentShared.forEach((s) => console.log("  shared with item 89: " + s));
presentOwn.forEach((s) => console.log("  HIT: " + s));
const klBase = git("show", `${BASE}:KNOWN-LIMITATIONS.md`).split("\n").map((l) => l.replace(/^\s+/, "")).join(" ");
const presentAtBase = sentences.filter((s) => klBase.includes(s));
console.log(`control: 17-07 item 3 sentences found at BASE: ${presentAtBase.length}`);
if (presentOwn.length) fail("17-07 words landed");
// Item 89's comment: no line number; the names section 2.y lists.
const comment = kl.slice(iComment, iCommentEnd + 1).join("\n");
const lineNums = comment.match(/[A-Za-z0-9_)\]]:\d/g) ?? [];
console.log(`item 89 comment: line-number patterns (a name, then a colon and a digit): ${lineNums.length}`);
if (lineNums.length) fail("comment line number");
const needs = [
  "ADV-2026-12-21-15", `state/directives/${r15[0]}`,
  "governance/forms/frontends/N-1-FIX-A-RECOVER-REPLY-IS-APPLIED-ONLY-TO-THE-PROJECT-IT-WAS-ASKED-FOR-PREREGISTRATION.md",
  t1Name,
  "N-1's fix: while another open is in flight, a project's offer cannot start Recover, and the record is not asked for",
  "N-1's fix: while the start offer's Recover is opening, a project's offer cannot start Recover",
  "N-1's fix: when the other open is refused, the project's Recover can be clicked again",
  "a_projects_record_recovered_then_its_open_closed_is_not_offered_at_a_reopen_in_the_run_and_is_removed_at_a_normal_end",
  "handleRecovered", "frontends/shell/src/App.tsx", "StepRecorder::adopt_bound", "StepRecorder::push", "held_names", "kernel/src/recovery.rs",
  "StepRecorder::reopened", "StepRecorder::end_session", "kernel/src/session_history.rs",
];
for (const n of needs) { const has = comment.includes(n); console.log(`item 89 comment names ${n.length > 90 ? n.slice(0, 90) + "..." : n}: ${has ? "YES" : "NO"}`); if (!has) fail("comment lacks " + n); }

// 5. Amendment 1 item 2 and Amendment 2 item 2: comment lines of App.recover.test.tsx only.
for (const c of ["7c650fc7f40f4c27527c3a20afd64a7a2660ce27", "d7872a710a723791f53d63f0b012f7ce35467396"]) {
  const files = git("show", "--name-only", "--format=", c).trim().split("\n");
  const body = git("show", "-U0", "--format=", c).split("\n").filter((l) => (l.startsWith("+") && !l.startsWith("+++")) || (l.startsWith("-") && !l.startsWith("---")));
  const nonComment = body.filter((l) => !l.slice(1).trim().startsWith("//"));
  const parents = git("rev-list", "--parents", "-n", "1", c).trim().split(" ").length - 1;
  console.log(`commit ${c.slice(0, 8)}: parents ${parents}; files ${files.length} (${files.join(", ")}); changed lines ${body.length} (+${body.filter((l) => l.startsWith("+")).length} -${body.filter((l) => l.startsWith("-")).length}); not a comment line: ${nonComment.length}: ${files.length === 1 && files[0] === "frontends/shell/src/App.recover.test.tsx" && nonComment.length === 0 ? "comment lines of App.recover.test.tsx only" : "OTHER"}`);
  if (!(files.length === 1 && files[0] === "frontends/shell/src/App.recover.test.tsx" && nonComment.length === 0)) fail("amendment commit " + c);
}

console.log(ok ? "BOUNDS-OK" : "BOUNDS-FAIL");
process.exit(ok ? 0 : 1);
```
The run command was `node D:/wt-data/n1-gate-1221/r/r-01-bounds.mjs > D:/wt-data/n1-gate-1221/r/r-02-bounds.out 2>&1`. The exit code was rc=0. The output, r-02-bounds.out, whole:
```text
HEAD d7872a710a723791f53d63f0b012f7ce35467396 vs d7872a710a723791f53d63f0b012f7ce35467396: EQUAL
ceiling KNOWN-LIMITATIONS.md: 4+0=4 vs at most 20: within
ceiling frontends/shell/src/App.recover.test.tsx: 69+7=76 vs at most 130: within
ceiling frontends/shell/src/App.tsx: 9+5=14 vs at most 30: within
ceiling frontends/shell/src/admission/AdmissionPanel.tsx: 7+1=8 vs at most 12: within
ceiling frontends/shell/src/project/RecoveryOffer.test.tsx: 3+3=6 vs at most 8: within
ceiling frontends/shell/src/project/RecoveryOffer.tsx: 17+7=24 vs at most 30: within
ceiling total: 132 over 6 files vs at most 230 over 6: within
planned files not in the diff: 0
sight 3: kernel/engine/protocol/src-tauri/capabilities paths in the diff: 0: clear
sight 1: added lines naming fails, skip or todo: 0: clear
sight 1: T1's it line found 1 time(s); carries fails: no
sight 1: expected-failure, skip or todo marks in App.recover.test.tsx at HEAD: 0
item 89: heading at file line 638; comment lines 640 to 640; item 88 at 634, item 90 at 642; order 88<89<90: YES
sight 8: KNOWN-LIMITATIONS lines removed 0; lines added 4, at 638,639,640,641; added outside item 89 and its comment: 1 (641=""), of them non-blank: 0
ruling 15 files found: 1
ruling 15 four-backtick text fences: 2; each one line: YES
fence H with LF: 139 bytes vs stated 139: EQUAL; sha256 bfd237942028533f74adfdef67bc0e693ea4d0e1d198d2edfd792c6e6c155125 vs stated bfd237942028533f74adfdef67bc0e693ea4d0e1d198d2edfd792c6e6c155125: EQUAL
fence X with LF: 1134 bytes vs stated 1134: EQUAL; sha256 a1dffc40cfeedf1085ed75dd69ecd6d35d28632ea552840844a23c3b18ca5c32 vs stated a1dffc40cfeedf1085ed75dd69ecd6d35d28632ea552840844a23c3b18ca5c32: EQUAL
item 89 heading (138 bytes) vs fence H (138 bytes): EQUAL
item 89 text (1 line(s), 1133 bytes) vs fence X (1133 bytes): EQUAL
ruling 17-07 files found: 1; four-backtick text fences: 2
sight 8: 17-07 item 3 sentences 10; found in KNOWN-LIMITATIONS at HEAD 3; of them also in fence H or X (item 89's own words) 3; found and not item 89's words: 0
  shared with item 89: Opening a project can offer its unsaved changes back, with Recover.
  shared with item 89: The project's own file is not touched, but its offered changes count as recovered: they are not offered again when the project is opened again in that run, and they are removed when the app is closed normally.
  shared with item 89: The other file has to finish opening during the one call that Recover makes, so this is rare.
control: 17-07 item 3 sentences found at BASE: 0
item 89 comment: line-number patterns (a name, then a colon and a digit): 0
item 89 comment names ADV-2026-12-21-15: YES
item 89 comment names state/directives/2026-12-21-advisor-ruling-adv-2026-12-21-15-the-fix-for-n-1-the-architect...: YES
item 89 comment names governance/forms/frontends/N-1-FIX-A-RECOVER-REPLY-IS-APPLIED-ONLY-TO-THE-PROJECT-IT-WAS-A...: YES
item 89 comment names N-1: a Recover reply for a project's record that lands after a second open is admitted lea...: YES
item 89 comment names N-1's fix: while another open is in flight, a project's offer cannot start Recover, and th...: YES
item 89 comment names N-1's fix: while the start offer's Recover is opening, a project's offer cannot start Reco...: YES
item 89 comment names N-1's fix: when the other open is refused, the project's Recover can be clicked again: YES
item 89 comment names a_projects_record_recovered_then_its_open_closed_is_not_offered_at_a_reopen_in_the_run_and...: YES
item 89 comment names handleRecovered: YES
item 89 comment names frontends/shell/src/App.tsx: YES
item 89 comment names StepRecorder::adopt_bound: YES
item 89 comment names StepRecorder::push: YES
item 89 comment names held_names: YES
item 89 comment names kernel/src/recovery.rs: YES
item 89 comment names StepRecorder::reopened: YES
item 89 comment names StepRecorder::end_session: YES
item 89 comment names kernel/src/session_history.rs: YES
commit 7c650fc7: parents 1; files 1 (frontends/shell/src/App.recover.test.tsx); changed lines 6 (+6 -0); not a comment line: 0: comment lines of App.recover.test.tsx only
commit d7872a71: parents 1; files 1 (frontends/shell/src/App.recover.test.tsx); changed lines 2 (+1 -1); not a comment line: 0: comment lines of App.recover.test.tsx only
BOUNDS-OK
exit=0
```
Notes on these results:
- **The 17-07 sentences:** three sentences of the ADV-2026-12-17-07 item 3 fence are in the file. Each is also a sentence of fence X, the advisor's words for item 89. No sentence belonging to 17-07 alone has landed. The control at BASE found none.
- **The blank line:** the one line added outside item 89 is the blank line that separates items, which is layout.

Other commands in this check:
- `git log --format=%H%x20%P%x20%s BASE..HEAD` (rc=0) lists five commits, each a single-parent child of the one before: d5ecda40, b76c4a0e, f716a6f0, 7c650fc7, d7872a71.
- `git merge-base BASE HEAD` gives BASE.
- `git diff --numstat BASE...HEAD` (rc=0) lists the six files above.

## Check 2: the change against the form (read by symbol)

**§2, item by item:**
- **(a) holds.** `RecoveryOffer`'s `onRecovered` Props type has the fourth parameter `askedFor: string | null`. In `recover`, the project arm calls `onRecovered(null, outcome.recovery, entry.file, projectDataset)`. The start arm's `onAdmitted` passes `null`.
- **(b) holds.** The first statement of `handleRecovered` is the return the form names (quoted under M1 in check 5). It comes before the reads of `workspaceRef` and before any write.
- **(c) holds.** `AdmissionPanel` has the required prop `onOpenInFlightChange`. A `useEffect` on `openInFlight = isOpenInFlight(state)` calls it.
- **(d) holds.** Both props are required, with no `?`:
  - the start of `recover`'s project arm returns early on `openInFlight`;
  - Recover's `disabled` is `!idle || (projectDataset !== null && openInFlight)`;
  - an own-state report effect calls `onOpenInFlightChange(ownOpenInFlight)`.
- **(e) holds.** `App` keeps the state pair `panelOpenInFlight` and `startOfferOpenInFlight`:
  - the panel and the start instance pass their setters to the two report props;
  - the project instance gets `openInFlight={panelOpenInFlight || startOfferOpenInFlight}` and `onOpenInFlightChange={() => undefined}`, so it writes neither boolean;
  - the start instance gets `openInFlight={false}`.
- **(f) holds.** The doc comment carries the New words exactly (check 3). The file comment of `RecoveryOffer.tsx` reads "(`admission/AdmissionPanel.tsx`)".

**§8, the sights asked for:**
- **2, clear.** The guard compares only `askedFor` with `admittedDatasetRef.current`, and it is the first statement. The only write to `admittedDatasetRef` is in `handleAdmitted`.
- **4, clear.** A filtered read of the product diff (rc=0) changed no string literal. The only string-bearing line changed is the Recover button's `disabled` attribute; `RECOVER_LABEL` is unchanged.
- **5, clear.**
  - Discard keeps `disabled={!idle}`.
  - The start instance's Recover condition reduces to `!idle`, because `projectDataset` is null.
  - `confirmOpen` is not in the diff (the grep for it hit only a context line).
  - No wait on Recover is added.
- **6, clear.**
  - Every new prop is required. Each has its product caller in `App`'s JSX (`AdmissionPanel`, and both `RecoveryOffer` instances).
  - tsc is green (R3).
  - The project instance writes neither boolean.
- **7, clear.** The first-look and baseline-arm clauses stand, reworded only as §2.x gives them.
- **10, clear.** The guard returns with no `logSessionEvent` and no `dispatchConditions`. `admitRecovered` logs nothing on `applied`.

**Note 3 of ADV-2026-12-21-15 item 3:** in `App`'s `region.layers` slot, `<RecoveryOffer projectDataset={null} …/>` is still rendered before the project instance. The start offer comes first.

**What the tests prove:**
- **T1** asserts five outcomes after the late reply, and M1 turns it red:
  - no recorded step;
  - Q's "Applied" line;
  - no not-applied line;
  - an unchanged style;
  - no query under `zone = 'a'`.
- **T2 and T4** prove the panel-to-offer seam from the panel's real `runAdmitPath` state: M3 turns both red.
- **T3** proves the start-offer seam and the separation of the two booleans: M4 and M6 turn it red.
- **T4** proves the report after a refusal: M5 turns it red.
- **Three declared gaps stay unobserved:**
  - the early return in `recover` (jsdom does not click a disabled button);
  - the report of a remediation resubmit (`refused` with `inFlight`);
  - the "an instant before the click" and export-ask orders, which item 89 says are read from the code.

## Check 3: the doc comment of `handleRecovered`, clause by clause (§2.x New words, as built)

The line at HEAD carries span 1 and span 2 of the New words in place. The worker's script checked the old line's sha256 before replacing it; I read both spans at HEAD in the App.tsx diff above.
- **D1 holds.** "whose steps apply to the open on the map only while it is the open they were asked for (`askedFor`, read against `admittedDatasetRef`)". The guard in `handleRecovered` makes it so; T1 observes it, and M1 turns T1 red.
- **D2 holds.** "a reply that lands after another open is admitted applies nothing". The guard returns before `commit`, `writeMark`, `issueQueryRef`, `styleTransitions` and `dispatchConditions`. T1 asserts no filter, no not-applied mark, no style change, no query and no recorded step.
- **D3 holds.** "the offer does not enable Recover while an open is in flight (`openInFlight`)". This rests on Recover's `disabled` in `RecoveryOffer`, the report effects in `AdmissionPanel` and `RecoveryOffer`, and `App`'s OR of the two booleans. Every open in the shell goes through `AdmissionPanel`'s `runAdmitPath` or the start offer's (grep: `admitDataset(`, `admitProject(` and `recoverSession(` have no other callers). T2, T3 and T4 observe it; M2, M3 and M4 turn them red. The render-to-effect gap is named in D4.
- **D4 holds, by reading.** "when another open is admitted before the reply lands, having started before Recover's click while the offer had not yet shown it in flight". The report is a passive effect, so the offer shows the open only after the effect runs. An open waiting on the export ask is not in flight, because `runAdmitPath` awaits `confirmOpen` before its first `setState`.
- **D5 holds.** "or after the click and inside Recover's call". Recover does not gate the panel's Open controls or the start offer. T1 is that order.
- **D6 holds.** "a reply the kernel gave after binding the project's record to that project's open is dropped".
  - In `StepRecorder::recover_session`, the project arm goes to `adopt_bound`, which replies only after `cut` and after `push` has set `open.bound` and pushed the `Record`.
  - `admitRecovered` returns `applied` only when `opened === null`.
  - The guard drops the reply.
- **D7 holds.** "so the record is not offered again in the run". `held_names` excludes it in `list_recoverable`'s project branch, and `StepRecorder::reopened` binds a later reopen to it. Test K observes it at "not offered at the project's next reopen in this run".
- **D8 holds.** "and a normal end removes it". `StepRecorder::end_session` does it; K observes it at "removed at a normal end".
- **D9 holds, by reading.** "the first look of the open on the map, answered after this query's refusal, can clear that refusal". In `reportViewportOutcome`, the resolved arm, when `forDataset === admittedDatasetRef.current` and no session has ended, dispatches `ownerClear` on route `viewport-refusal`.
- **D10 holds.** "nor the baseline arm, a dev-only switch, whose 120 ms throttle can leave this query unissued". The words are unchanged from BASE. `VIEWPORT_QUERY_MIN_INTERVAL_MS` is 120, and `residencyArm.ts`'s file comment says the switch's hook registrations are DEV-gated.

10 of 10 are signed. On the doubled parentheses, my words for the custodian are under finding D-1.

## Check 4: item 89, clause by clause (fences H and X of ADV-2026-12-21-15, as entered; the bytes are equal per check 1)

- **H holds.** "can be lost when another file reaches the map during the one call that Recover makes, and nothing says so". T1 observes the drop; K observes the record's life.
- **X1 holds.** "Opening a project can offer its unsaved changes back, with Recover." Observed by `a_reopen_asks_for_its_projects_record`.
- **X2 holds.** "The offer does not enable Recover while another file is opening." The offer is the project's offer, through `openInFlight`. T2 and T3 observe it; X3 names the exceptions.
- **X3 holds.** "The loss is still possible where the offer cannot show the other open in time" in three cases:
  - an instant before the click: by reading the effect timing;
  - waiting for the export answer: by reading `runAdmitPath`, which awaits `confirmOpen` before its first `setState`;
  - after the click: T1.
- **X4 holds.** "If that file is on the map before Recover's reply arrives, the app drops the reply". T1 observes it.
- **X5 holds.** "the offered changes are applied to neither file". T1 observes Q's side. P's side is by reading: P's offer is unmounted, the close effect closes P, and the guard writes nothing.
- **X6 holds, by reading.** "and nothing says so". The guard and the `applied` arm write no log and raise no condition. T1 sees no not-applied line and no notice change.
- **X7 holds, by reading.** "The project's own file is not touched". `adopt_bound` touches only the record (`remove_twins`, `cut`, `push`) and the recorder's state.
- **X8 holds.** "not offered again when the project is opened again in that run". This is `held_names` and `StepRecorder::reopened`; K observes it. K drives recover-then-close, which is the kernel's sequence in the residual: the kernel does not see the page's drop.
- **X9 holds.** "removed when the app is closed normally". `StepRecorder::end_session`; K observes it.
- **X10 holds, by reading.** "If the other open is refused or cancelled … nothing is lost". `runAdmitPath`'s refused and cancelled arms never call `onAdmitted`, so `admittedDatasetRef` is unchanged and the reply applies to P. T4 observes that P stays on the map after a refusal and that Recover is enabled again.
- **X11 holds, by reading.** "or the file reaches the map only after the reply, nothing is lost". The reply applies to P before Q is admitted. What becomes of P's record after the user's own open of Q is the ordinary path (form §4 K).
- **X12 holds.** "The other file has to finish opening during the one call that Recover makes". The guard fires only on an admission between the click and the reply, and P's offer is gone after any earlier admission.
- **X13 cannot say.** "so this is rare". No evidence in the piece measures how often either order is reached, or how long a `recover_session` call takes. The form's §1 says the piece may not claim "how often either order is reached" or "any duration", and §6 is assertions only. See finding E-1.
- **X14 holds.** "The dropped reply, in the order where the other file is opened after the click, and what then becomes of the offered changes are observed by test; the other orders are read from the code." This is T1 and K.

14 of 15 are signed. The item's comment names everything §2.y lists and has no line number (check 1).

## Check 5: my runs (each once, each in its own shared hold, from D:/wt/n1-build/frontends/shell)

The hold notes m-01 to m-10 each hold one MACHINE_HOLD (affinity FFFF) and one MACHINE_RELEASED. m-09 has one MACHINE_WAITING line before its hold. No exit code from 96 to 99, and every command started after its hold.

**R3:**
- **Two files at HEAD** (r-03): `Test Files  2 passed (2)`, `Tests  29 passed (29)`, rc=0. T1, T2, T3 and T4 are each ✓. As predicted.
- **Whole `npx vitest run`** (r-04): `Test Files  144 passed (144)`, `Tests  1793 passed (1793)`, rc=0.
- **`npx tsc --noEmit`** (r-07): no output, rc=0.

**R2** (r-08). The BASE bytes of App.tsx, RecoveryOffer.tsx and AdmissionPanel.tsx were written by three `git show BASE:<path> >` commands, each rc=0. `git diff --quiet BASE --` over the three files gave rc=0.
- **Result:** `Tests  4 failed | 25 passed (29)`, rc=1. As predicted, and nothing else failed:
  - T1, at "the second open's filter is untouched by the late reply", received `[ 'Applied: zone = \'a\'' ]`;
  - T2, at "Recover cannot be clicked while another open is in flight";
  - T3, at "the project's Recover cannot be clicked while the start offer's open is in flight";
  - T4, at "Recover cannot be clicked while another open is in flight".
- **Restore:** three `git show HEAD:<path> >` commands, each rc=0; then the porcelain was empty and `git diff --exit-code HEAD` gave diff_exit=0.

**The six mutations.** Before each, `grep -c -F` found each target text once. After each, the porcelain was empty and `git diff --exit-code HEAD` gave 0.

- **M1** (r-09 diff, r-10 log): 1 failed, 28 passed, rc=1. As predicted: T1 fails at "the second open's filter is untouched by the late reply", with `Applied: zone = 'a'` received.
```text
-      if (next === null && askedFor !== admittedDatasetRef.current) return;
```
- **M2** (r-11, r-12): 3 failed, 26 passed, rc=1. As predicted: T2, T3 and T4 each fail at their first disabled assertion. T1 passes.
```text
-      if (openInFlight) return;
-              <button type="button" className="recovery-recover" disabled={!idle || (projectDataset !== null && openInFlight)} onClick={() => void recover(entry)}>
+              <button type="button" className="recovery-recover" disabled={!idle} onClick={() => void recover(entry)}>
```
- **M3** (r-13, r-14): 2 failed, 27 passed, rc=1. As predicted: T2 fails, and T4 fails at its first disabled assertion. T3 passes.
```text
-  useEffect(() => {
-    onOpenInFlightChange(openInFlight);
-  }, [openInFlight, onOpenInFlightChange]);
```
- **M4** (r-15, r-16; in RecoveryOffer): 1 failed, rc=1. As predicted: T3 fails at its disabled assertion.
```text
-  useEffect(() => {
-    onOpenInFlightChange(ownOpenInFlight);
-  }, [ownOpenInFlight, onOpenInFlightChange]);
```
- **M5** (r-17, r-18): 1 failed, 28 passed, rc=1. As predicted: T4 fails at "Recover can be clicked again after the other open is refused", with `[ true ]` against `[ false ]`. T1, T2 and T3 pass.
```text
+    if (state.kind === "refused") return;
```
- **M6** (r-19, r-20): 1 failed, rc=1. As predicted: T3 fails at its disabled assertion, with `expected false to be true`.
```text
-            {admitted && projectOffer === admitted.dataset && <RecoveryOffer key={projectOffer} projectDataset={projectOffer} confirmOpen={confirmOpen} onRecovered={handleRecovered} openInFlight={panelOpenInFlight || startOfferOpenInFlight} onOpenInFlightChange={() => undefined} />}
+            {admitted && projectOffer === admitted.dataset && <RecoveryOffer key={projectOffer} projectDataset={projectOffer} confirmOpen={confirmOpen} onRecovered={handleRecovered} openInFlight={panelOpenInFlight || startOfferOpenInFlight} onOpenInFlightChange={setStartOfferOpenInFlight} />}
```
Every log is under 20 MB; the largest, r-08, is 18639 bytes.

## Check 6: the recorded mutations

**The worker's logs at b76c4a0e.** Each mutation named above a test was red against that test:
- **T1:** M1 (w-22) ✗.
- **T2:** M2 (w-23) ✗ and M3 (w-24) ✗, each at the first disabled assertion.
- **T3:** M2 (w-23), M4 (w-25) and M6 (w-27), each ✗ at the disabled assertion.
- **T4:** M2 (w-23) and M3 (w-24) ✗ at the first disabled assertion; M5 (w-26) ✗ at "Recover can be clicked again after the other open is refused".

**That those logs were at b76c4a0e.** The logs do not record a commit inside them. I place them by two facts:
- Their file times, 09:04:25 to 09:06:24 +0100, fall between b76c4a0e's commit time (08:52:40) and f716a6f0's (09:07:24).
- The index lines of the worker's diff-M1 to diff-M6 show the product blobs 315f5ccf9, fa6cfff80 and 3b8537773. These equal the blobs at d5ecda40, at b76c4a0e and at HEAD (`git rev-parse`).

My own runs of the same mutations agree test by test.

**M1 at d5ecda40 (Amendment 1 item 3).** w-12-m1-pre.log is dated 08:52:27, before b76c4a0e's commit at 08:52:40. It ran App.recover.test.tsx alone: `Tests  1 failed | 17 passed (18)`, rc=1. T1 was ✗ at "the second open's filter is untouched by the late reply", with `Applied: zone = 'a'`. w-13-fill.mjs then wrote that line into T1's OBSERVED AT text. This matches T1's comment at HEAD.

**Amendment 2.**
- **T4's comment says the same.** Its first line is unchanged. The second line's text after the new prefix "RECORDED MUTATION M2, M3 and M5, " is the old second line's text with nothing changed (the commit's -1/+1 in the diff above).
- **The window holds.** My script r-05-window.mjs (run with node, rc=0, exit=0) reads MUTATION_WINDOW from scripts/plan/verify-mutation.mjs at main c92ba27c. The tool is byte-equal at HEAD (`git diff --quiet c92ba27c HEAD -- scripts/plan/verify-mutation.mjs`, rc=0). The script applies `hasMutationMention`'s own slice. It also runs at 7c650fc7 as a control, where it reproduces the miss.

The script, whole:
```js
// r-05: Amendment 2 -- for each new test's name, at HEAD and at 7c650fc7 (control), the nearest "mutation" before the name and the check's own predicate on its window
// (hasMutationMention's slice in scripts/plan/verify-mutation.mjs at main c92ba27c2bb08a7d6c4f65610878c7b034185439, MUTATION_WINDOW read from that file).
import { execFileSync } from "node:child_process";
import fs from "node:fs";
const tool = fs.readFileSync("D:/wt/read-main-c92ba27c/scripts/plan/verify-mutation.mjs", "utf8");
const W = Number(/const MUTATION_WINDOW = (\d+);/.exec(tool)[1]);
console.log(`MUTATION_WINDOW read from the tool: ${W}`);
const names = [
  "N-1: a Recover reply for a project's record that lands after a second open is admitted leaves that open's filter and style as they were and issues no query under the record's filter",
  "N-1's fix: while another open is in flight, a project's offer cannot start Recover, and the record is not asked for",
  "N-1's fix: while the start offer's Recover is opening, a project's offer cannot start Recover",
  "N-1's fix: when the other open is refused, the project's Recover can be clicked again",
];
let ok = true;
for (const rev of ["7c650fc7f40f4c27527c3a20afd64a7a2660ce27", "d7872a710a723791f53d63f0b012f7ce35467396"]) {
  const text = execFileSync("git", ["-C", "D:/wt/n1-build", "show", `${rev}:frontends/shell/src/App.recover.test.tsx`], { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
  names.forEach((name, k) => {
    const idx = text.indexOf(name);
    const lo = Math.max(0, idx - W);
    const hi = Math.min(text.length, idx + name.length + W);
    const inWindow = /mutation/i.test(text.slice(lo, hi));
    const before = text.slice(0, idx);
    const last = before.toLowerCase().lastIndexOf("mutation");
    console.log(`${rev.slice(0, 8)} T${k + 1}: name at ${idx}; nearest "mutation" before it ${last < 0 ? "none" : idx - last} chars before; the check's predicate on its window: ${inWindow ? "TRUE" : "FALSE"}`);
    if (rev.startsWith("d7872a71") && !inWindow) ok = false;
  });
}
console.log(ok ? "WINDOW-OK at HEAD" : "WINDOW-FAIL at HEAD");
process.exit(ok ? 0 : 1);
```
Output (r-06-window.out):
```text
MUTATION_WINDOW read from the tool: 500
7c650fc7 T1: name at 35099; nearest "mutation" before it 449 chars before; the check's predicate on its window: TRUE
7c650fc7 T2: name at 38695; nearest "mutation" before it 352 chars before; the check's predicate on its window: TRUE
7c650fc7 T3: name at 40410; nearest "mutation" before it 440 chars before; the check's predicate on its window: TRUE
7c650fc7 T4: name at 42232; nearest "mutation" before it 530 chars before; the check's predicate on its window: FALSE
d7872a71 T1: name at 35099; nearest "mutation" before it 449 chars before; the check's predicate on its window: TRUE
d7872a71 T2: name at 38695; nearest "mutation" before it 352 chars before; the check's predicate on its window: TRUE
d7872a71 T3: name at 40410; nearest "mutation" before it 440 chars before; the check's predicate on its window: TRUE
d7872a71 T4: name at 42265; nearest "mutation" before it 299 chars before; the check's predicate on its window: TRUE
WINDOW-OK at HEAD
exit=0
```

## Check 7: the worker's runs (each exit code read from the last line of its log)

**Before and around the product commit:**
- **R1** (w-09): `Tests  1 failed | 14 passed (15)`; T1 failed with "Expect test to fail"; rc=1. As predicted.
- **e2e at the base:** w-05 `node e2e/recover.mjs` rc=0 (RUN-1, RECOVER and DISCARD PASS). w-06 `npm run e2e:reopen` rc=0 (R1 to R10, E-CHANGED and E-REFUSED PASS).
- **e2e at the head**, after w-18's build: w-19 rc=0 and w-20 rc=0, with the same rows PASS. None is red at the head.
- **R2** (w-11): 4 failed, 25 passed, rc=1, with the same four assertions as mine.
- **R3:** w-15 29/29 rc=0; w-16 144 files and 1793 tests rc=0; w-17 rc=0.

**The item 89 byte check** (w-29): heading EQUAL (138 bytes), text EQUAL (1133 bytes), exit=0. My r-02 agrees.

**The checks after each round:**
- **Round 1, at f716a6f0:**
  - verify-cites (w-31): exit=0;
  - verify-test-claims (w-33): exit=0;
  - verify-mutation (w-32): exit=1, T2 to T4 MISS. This is the stop that Amendment 1 records.
- **Round 2, at 7c650fc7:** verify-mutation (w-36) exit=1, T4 MISS. This is the stop that Amendment 2 records. Amendment 1 item 4 then stopped everything else, as the second report says.
- **Round 3, at d7872a71:**
  - verify-mutation (w-39): exit=0, "PASS — all 4 new test(s)";
  - verify-cites (w-40): exit=0;
  - verify-test-claims (w-41): exit=0;
  - the two files (w-42): 29 passed, rc=0.

**The departures in the three reports:**
- **They do not touch the evidence:**
  - R2's base files were staged by checkout and then restored, with the diff check at 0;
  - the machine status calls hit their timeout;
  - the awk read in round 2;
  - the T4 layout chosen in round 3.
- **The item 89 layout:** the text is one unwrapped line, as items 88 and 90 are. §2.y says to lay the item out as its neighbours are, and the byte check joins lines.
- **One record note:** worker report 1's "Item 89 layout" bullet presents, in quotation marks, words it ascribes to the ruling. ADV-2026-12-21-15 item 4's words are "wrapped by the worker at the file's width". This misquotes the advisor, not the human, in a filed report outside the diff. It is a note and does not bear on the evidence.

## Check 8: both amendments, clause by clause

**Amendment 1:**
1. **Resolved.** w-32's last line equals the line the amendment quotes, by reading, and T1 ok with T2 to T4 MISS matches. Cause: §4 orders the comment on T1 only.
2. **Resolved.**
   - At HEAD, the comments name T2 with M2 and M3; T3 with M2, M4 and M6; and T4 with M2, M3 and M5.
   - Each names b76c4a0edd94f9b8edfe19245f2b756e86055f63 and the logs Amendment 1 lists: w-23 and w-24 for T2; w-23, w-25 and w-27 for T3; w-23, w-24 and w-26 for T4.
   - 7c650fc7 holds the 6 comment lines alone (r-02).
3. **Resolved.** M1 is in T1's comment at d5ecda40, and it was red again at b76c4a0e (check 6).
4. **Resolved.** The mutation check exited 1 a second time; the build stopped and went to the advisor (ADV-2026-12-21-21).
5. **Resolved.** This report reads the amendment, and check 6 is the log check.

**Amendment 2:**
1. **Resolved.** w-36 matches the quoted line by reading, and my r-06 control reproduces the cause: T4 at 530 characters, beyond the window of 500.
2. **Resolved.** The second line now begins RECORDED MUTATION, each line names the mutations it records, the content is unchanged, and the change is one comment-only commit.
3. **Resolved.** The four checks exit 0 at d7872a71 (check 7). The push is in report 3, and the custodian read the remote head.
4. **Resolved.** This report reads both amendments.

## Check 9: posture and the form's statements

- **Posture (a):** changes nothing. There is no capability, command, data path or file in docs/09's sense: the diff is three shell page files, two test files and one record item.
- **Posture (b):** changes nothing. No consumer, origin or stream is added. A dropped reply issues no `viewport_query`, and the ADR-019 and ADR-020 admission is untouched.
- **Posture (c):** changes nothing. No call, command or `capabilities/` path is in the diff (sight 3 is clear). `recover_session` and the one `viewport_query` are now made on fewer occasions.
- **Posture (d):** the change reaches no integration binary. The diff changes no Rust source and no `src-tauri` file, only the shell page's TypeScript and a record.
- **Three rules:** the form's section holds at HEAD.
  - The first rule is not engaged: no operation or button text is added, and R-S6 is unchanged.
  - The second is kept: no scroll handler, and Recover's enabled state follows only an open's in-flight state.
  - The third is kept: no tool and no camera call is added.

## Findings (sorted by AUTONOMY §22's verdicts)

### Correctness

None.

### Evidence

**E-1 (blocks, by the form's §2.y). Item 89 clause X13, "so this is rare", cannot be signed.**
- **Evidence:** the item 89 text in KNOWN-LIMITATIONS.md at HEAD (fence X of ADV-2026-12-21-15 item 4).
- **Why:**
  - It is a claim about how often something happens, and nothing in the piece measures that.
  - The form's §1 forbids claiming "how often either order is reached" and "any duration".
  - §6 is assertions only, and §8 sight 9 blocks a claim beyond §1.
- **Status:** this is the only unsigned clause; the code's Correctness and Evidence are otherwise closed.
- **Whose words:** the sentence is the advisor's wording, ruled under the delegation of 2026-11-13. It is not the human's.
- **Why the advisor must rule:** §8 sight 8 requires item 89's words to come from the advisor and to match the ruling byte for byte. So the advisor rules a new fence X, then the worker enters it and runs the byte check again.
- **Words proposed for the advisor**, in place of the sentence "The other file has to finish opening during the one call that Recover makes, so this is rare.":
```text
The other file has to finish opening during the one call that Recover makes; how often that happens is not measured.
```
- **Each clause checked against the code:**
  - "The other file has to finish opening during the one call that Recover makes": holds. `handleRecovered`'s guard fires only when `handleAdmitted` has moved `admittedDatasetRef` between the call and its reply, and an earlier admission unmounts P's offer.
  - "how often that happens is not measured": holds. The form's §6 is assertions only, and no run in §5 measures a frequency or a duration.
- **What an operator can observe:** nothing tells them how often the loss happens. That is why the claim cannot rest on the app.

### Architecture

**A-1 (does not block; no change required).** The project instance's `onOpenInFlightChange={() => undefined}` in `App` is a new function on every render. Its report effect in `RecoveryOffer` therefore runs again on every render of that offer and calls a no-op. This is harmless, and the tests and mutations depend on it only through §2 (e), which it meets.

### Documentation (each must be fixed before the merge)

**D-1. The doubled parentheses in `handleRecovered`'s doc comment.**
- **Where:** App.tsx, doc comment of `handleRecovered`, at "(`openInFlight`) (the filter becomes".
- **Words for the custodian:** under ADV-2026-12-21-18 item 6, the worker applies these with no further gate, and the PR body lists them. The comment is not the human's wording. Replace the text:
```text
(`openInFlight`) (the filter becomes
```
  with:
```text
(`openInFlight`); where they apply (the filter becomes
```
- **Clause check:** "where they apply" refers to the steps once the guard has passed, which is the only path to the transitions the parenthesis describes. No other claim changes, and the parenthesis still closes at "unissued)".

**Notes, none blocking:**
- The same project reopened again while Recover is in flight is also "another open", and the guard drops its reply too. The doc comment's "another open" covers this case; item 89's "another file" does not name it. ADV-2026-12-21-09 item 6 places that lead outside this piece.
- The worker's misquote of ADV-2026-12-21-15 in its first report (check 7) is a record outside the diff.

## Files read

**In MAIN, whole:**
- the form, with Amendments 1 and 2;
- the rulings ADV-2026-12-21-09, -13, -15, -18 and -21, and ADV-2026-12-17-07;
- the build worker reports 1, 2 and 3, with their filing notes;
- the form-gate reviewer's second read.

**In MAIN, in part:**
- the form-gate architect's report (a grep for "build");
- the architect's second read, lines 1 to 40;
- the form-gate reviewer's report, lines 70 to 100;
- scripts/plan/verify-mutation.mjs (its window lines and lines 230 to 250).

**In the checkout D:/wt/n1-build:**
- **Whole:**
  - frontends/shell/src/project/RecoveryOffer.tsx;
  - frontends/shell/src/App.recover.test.tsx (lines 1 to 599, and the rest through the diff).
- **In part:**
  - RecoveryOffer.test.tsx: its first 60 lines, its three renders through the diff, and a grep;
  - App.tsx: the state declarations, `handleAdmitted`, `handleReopened`, `handleRecovered` and its comment, `reportViewportOutcome`, the `region.layers` JSX, and greps;
  - AdmissionPanel.tsx: `State`, `CANCELLED_REFUSAL_CODE`, `isOpenInFlight`, `runAdmitPath`, and the `AdmissionPanel` body through its e2e hook;
  - layout/StudioLayout.tsx (a grep);
  - residency/residencyArm.ts (a grep);
  - kernel/src/recovery.rs: `held_names`, `list_recoverable`, `reserve`, `recover_session`, `adopt_bound`, `bindable` and `push`;
  - kernel/src/session_history.rs: `reopened`, `end_session` and the context around them;
  - kernel/tests/recovery.rs: the N-1 test and the test before it;
  - KNOWN-LIMITATIONS.md: the diff and item 89's comment;
  - each commit, by `git show` and `git diff`.

**Leads, read only, in D:/wt-data/n1-build/w:**
- w-21-apply.sh and diff-M1.txt to diff-M6.txt, whole;
- w-13-fill.mjs, whole;
- by grep or tail: w-05, w-06, w-09, w-11, w-12, w-15, w-16, w-17, w-19, w-20, w-22 to w-27, w-29, w-31 to w-33, w-36 and w-39 to w-42;
- the file times by stat.

**My own outputs** are in D:/wt-data/n1-gate-1221/r: r-01 to r-20 and m-01 to m-10.

## At the end

Floor:
```text
/c above floor
/d above floor
```
- `git -C D:/wt/n1-build status --porcelain`: empty (porc_rc=0).
- `git -C D:/wt/n1-build diff --exit-code HEAD`: diff_exit=0.

No call was refused.

---

*Custodian's filing note (2026-12-21): the reviewer's build gate on N-1, whole as it arrived, its lines without the two-space indent the message frame adds (47727 bytes, sha256 5082d979458fc2227c033fed33faa3c5e23763341e1c3e4fadfd321055fac031). The reviewer a3ff121b58083cff6, claude-opus-5-5 alone by the facts script, its calls from 2026-12-21T09:48:25Z to 2026-12-21T10:02:36Z; the main checkout appears only as the shell's working folder (92 calls). The custodian read the test count and the last line of each of its run logs in its folder D:/wt-data/n1-gate-1221/r, and each agrees with the report; each of its ten hold notes holds one hold. The text its finding D-1 gives as OLD occurs 1 time(s) in `frontends/shell/src/App.tsx` at d7872a710a723791f53d63f0b012f7ce35467396. The custodian's check of its fences against that folder's 30 files and that file: 255 non-empty lines in 14 fences: 250 appear byte for byte as whole lines of those files, and 5 in none of them. Its finding E-1 stops the piece by the form's §2.y and goes to the advisor, with the architect's finding on clause X5 and both gates' words for the doubled parentheses. Its verdict is FAIL.*
