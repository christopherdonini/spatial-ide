VERDICT: PASS WITH NOTES — N-1 narrow read at 7c82ff31; scope as ordered; heading EQUAL text EQUAL; comment as ordered; App.tsx as D-1; X2 clauses 20 hold, 1 do not, 0 cannot say; other changes none — cut/n1-fix-a-recover-reply-is-applied-only-to-the-project-it-was-asked-for @ 7c82ff311968fc378c43483cd55acc523d7a416d

Nothing blocks. The one X2 clause that does not hold is a timing case inside the one `recover_session` round trip. Under AUTONOMY §31 it is named for the source comment and does not block. The same gap is in the architect's paragraph, which item 89's comment now carries (finding N-D1). Both texts are the advisor's to rule on: ruling item 4 took the paragraph as it stands, and §8 sight 8 says only the advisor words item 89. Words for both are below.

Floor at the start: /c above floor; /d above floor (exit 0). Checkout D:/wt/n1-build is at HEAD 7c82ff311968fc378c43483cd55acc523d7a416d, with an empty porcelain at the start and at the end.

## Check 1: scope (n-01, run once)

`node D:/wt-data/n1-gate-1221/n/n-01-scope.mjs > …/n-01-scope.out 2>&1` gave exit=0. Output, whole:
```text
PASS one commit in range: 1 commit(s): 7c82ff311968fc378c43483cd55acc523d7a416d
files changed:
  KNOWN-LIMITATIONS.md: removed 2, added 2
  frontends/shell/src/App.tsx: removed 1, added 1
PASS files are exactly KNOWN-LIMITATIONS.md and App.tsx: KNOWN-LIMITATIONS.md, frontends/shell/src/App.tsx
PASS KNOWN-LIMITATIONS.md line count unchanged: 652 against 652
PASS one line starts '89. ' at 7c82ff31: 1
PASS item 89's heading line is at the same index at both commits: 637 and 637 (0-based; file line 638)
PASS item 89's heading line is unchanged: equal true
PASS KNOWN-LIMITATIONS.md changed lines are exactly the two after the heading: changed indices [638,639] against [638,639]
PASS first changed line is item 89's text line (four-space indent, not a comment): starts "    Opening a projec"
PASS second changed line is item 89's comment line: starts "    <!-- T" ends " -->"
PASS line after the comment is the next item or blank (item boundary): ""
PASS App.tsx line count unchanged: 2818 against 2818
PASS App.tsx exactly one changed line: 1 (file line 1323)
PASS the changed App.tsx line is a comment line: "   * p"
PASS the doc block containing it precedes handleRecovered: block lines 1320-1326; next: "  const handleRecovered = useCallback(     (next: Admitted | null, recovery: Rec"
SCOPE AS ORDERED
```
Script n-01, whole:
```js
// n-01: scope of the one commit d7872a71..7c82ff31, every pass line printed from its comparison.
import { execFileSync } from "node:child_process";
const REPO = "D:/wt/n1-build";
const A = "d7872a710a723791f53d63f0b012f7ce35467396";
const B = "7c82ff311968fc378c43483cd55acc523d7a416d";
const git = (...args) => execFileSync("git", ["-C", REPO, ...args], { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
let bad = 0;
const line = (ok, label, detail) => { if (!ok) bad++; console.log(`${ok ? "PASS" : "FAIL"} ${label}: ${detail}`); };

const commits = git("rev-list", `${A}..${B}`).trim().split("\n").filter(Boolean);
line(commits.length === 1 && commits[0] === B, "one commit in range", `${commits.length} commit(s): ${commits.join(",")}`);

const numstat = git("diff", "--numstat", A, B).trim().split("\n").filter(Boolean).map(l => l.split("\t"));
console.log("files changed:");
for (const [add, del, f] of numstat) console.log(`  ${f}: removed ${del}, added ${add}`);
const files = numstat.map(r => r[2]).sort();
line(JSON.stringify(files) === JSON.stringify(["KNOWN-LIMITATIONS.md", "frontends/shell/src/App.tsx"]), "files are exactly KNOWN-LIMITATIONS.md and App.tsx", files.join(", "));

// Line-level comparison by file content at both commits.
function changedLines(path) {
  const a = git("show", `${A}:${path}`).split("\n");
  const b = git("show", `${B}:${path}`).split("\n");
  const out = { lenA: a.length, lenB: b.length, idx: [] };
  if (a.length !== b.length) return out;
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) out.idx.push(i);
  out.a = a; out.b = b;
  return out;
}

const kl = changedLines("KNOWN-LIMITATIONS.md");
line(kl.lenA === kl.lenB, "KNOWN-LIMITATIONS.md line count unchanged", `${kl.lenA} against ${kl.lenB}`);
const hIdx = kl.b ? kl.b.findIndex(l => l.startsWith("89. ")) : -1;
const hIdxA = kl.a ? kl.a.findIndex(l => l.startsWith("89. ")) : -1;
const count89 = kl.b ? kl.b.filter(l => l.startsWith("89. ")).length : -1;
line(count89 === 1, "one line starts '89. ' at 7c82ff31", `${count89}`);
line(hIdx === hIdxA && hIdx >= 0, "item 89's heading line is at the same index at both commits", `${hIdxA} and ${hIdx} (0-based; file line ${hIdx + 1})`);
line(kl.a && kl.a[hIdx] === kl.b[hIdx], "item 89's heading line is unchanged", `equal ${kl.a && kl.a[hIdx] === kl.b[hIdx]}`);
const expectedKL = [hIdx + 1, hIdx + 2];
line(JSON.stringify(kl.idx) === JSON.stringify(expectedKL), "KNOWN-LIMITATIONS.md changed lines are exactly the two after the heading", `changed indices ${JSON.stringify(kl.idx)} against ${JSON.stringify(expectedKL)}`);
const textB = kl.b[hIdx + 1], commB = kl.b[hIdx + 2];
line(textB.startsWith("    ") && !textB.startsWith("    <!--"), "first changed line is item 89's text line (four-space indent, not a comment)", `starts ${JSON.stringify(textB.slice(0, 20))}`);
line(commB.startsWith("    <!-- ") && commB.endsWith(" -->"), "second changed line is item 89's comment line", `starts ${JSON.stringify(commB.slice(0, 10))} ends ${JSON.stringify(commB.slice(-4))}`);
const nextB = kl.b[hIdx + 3];
line(/^\d+\. /.test(nextB) || nextB === "" , "line after the comment is the next item or blank (item boundary)", JSON.stringify(nextB.slice(0, 40)));

const app = changedLines("frontends/shell/src/App.tsx");
line(app.lenA === app.lenB, "App.tsx line count unchanged", `${app.lenA} against ${app.lenB}`);
line(app.idx.length === 1, "App.tsx exactly one changed line", `${app.idx.length} (file line ${app.idx.map(i => i + 1).join(",")})`);
// Is that line inside handleRecovered's doc comment? Find the doc block containing it and the declaration after it.
if (app.idx.length === 1) {
  const i = app.idx[0];
  let s = i; while (s > 0 && !app.b[s].includes("/**")) s--;
  let e = i; while (e < app.b.length && !app.b[e].includes("*/")) e++;
  const decl = app.b.slice(e + 1, e + 4).join(" ");
  line(app.b[i].trimStart().startsWith("*"), "the changed App.tsx line is a comment line", JSON.stringify(app.b[i].slice(0, 6)));
  line(/handleRecovered/.test(decl), "the doc block containing it precedes handleRecovered", `block lines ${s + 1}-${e + 1}; next: ${JSON.stringify(decl.slice(0, 80))}`);
}
console.log(bad === 0 ? "SCOPE AS ORDERED" : `SCOPE NOT AS ORDERED (${bad} failing line(s))`);
process.exitCode = bad === 0 ? 0 : 1;
```
Before writing the script I ran three read-only previews (`git log --oneline`, `git diff --numstat` and `git diff -U0 | cut -c1-200` over the same range). They agree with the output above.

## Checks 2 and 3: bytes and the two comment changes (n-02, run once)

`node D:/wt-data/n1-gate-1221/n/n-02-bytes-and-comments.mjs > …/n-02-bytes-and-comments.out 2>&1` gave exit=0 (the output file is 2922 bytes). Output, whole:
```text
PASS both rulings hold no CR at main: checked
PASS fence H label occurs once: 1
PASS fence H stated figures parsed: {"bytes":139,"sha":"bfd237942028533f74adfdef67bc0e693ea4d0e1d198d2edfd792c6e6c155125"}
PASS fence H body is one line with its LF: 1 line(s)
PASS fence H bytes against stated: 139 against 139
PASS fence H sha256 against stated: bfd237942028533f74adfdef67bc0e693ea4d0e1d198d2edfd792c6e6c155125 against bfd237942028533f74adfdef67bc0e693ea4d0e1d198d2edfd792c6e6c155125
PASS fence X2 label occurs once: 1
PASS fence X2 stated figures parsed: {"bytes":1444,"sha":"2a1b210495e8c508d743ce8db7eca50571cee3bcd4fb380f0f3f99f58219d142"}
PASS fence X2 body is one line with its LF: 1 line(s)
PASS fence X2 bytes against stated: 1444 against 1444
PASS fence X2 sha256 against stated: 2a1b210495e8c508d743ce8db7eca50571cee3bcd4fb380f0f3f99f58219d142 against 2a1b210495e8c508d743ce8db7eca50571cee3bcd4fb380f0f3f99f58219d142
PASS KNOWN-LIMITATIONS.md at 7c82ff31 holds no CR: checked
PASS text line has exactly four leading spaces and is not the comment: "    Open"
PASS the line after the text line is the comment: "    <!-- "
heading: EQUAL — item 139 bytes sha256 bfd237942028533f74adfdef67bc0e693ea4d0e1d198d2edfd792c6e6c155125; fence H 139 bytes sha256 bfd237942028533f74adfdef67bc0e693ea4d0e1d198d2edfd792c6e6c155125 (both with one LF)
text: EQUAL — item 1444 bytes sha256 2a1b210495e8c508d743ce8db7eca50571cee3bcd4fb380f0f3f99f58219d142; fence X2 1444 bytes sha256 2a1b210495e8c508d743ce8db7eca50571cee3bcd4fb380f0f3f99f58219d142 (both with one LF)
PASS old comment line located at d7872a71: index 639
PASS old comment holds the -15 item 4 reference with its path once: 1
PASS architect's report has one line beginning '> Not covered, AUTONOMY section 31:': 1
PASS new comment begins with the old text up to and including the -15 reference: true
PASS new comment ends with one space, the architect's paragraph (first two chars off), then ' -->': true
PASS between the two insertions the old text is unchanged: true
insertion 1 (221 bytes): , with its text corrected by fence X2 of ADV-2026-12-21-24 (state/directives/2026-12-21-advisor-ruling-adv-2026-12-21-24-n-1-both-build-gates-taken-fence-x2-replaces-fence-x-and-the-reviewers-words-for-the-parentheses.md)
PASS insertion 1 names ADV-2026-12-21-24 and its path as filed: true true
PASS old line + exactly the two insertions rebuilds the new line: true (old 2644 B, new 3718 B, para 852 B)
PASS the paragraph holds no closing comment marker: true
PASS the -24 path resolves at main: true
PASS D-1 holds two one-line text fences: 2
D-1 old: (`openInFlight`) (the filter becomes
D-1 new: (`openInFlight`); where they apply (the filter becomes
PASS App.tsx differs on one line: 1
PASS D-1 old words occur once on the old line: 1
PASS old line with D-1 old->new is the new line, nothing else: true
PASS old words gone from App.tsx at 7c82ff31: 0
ALL CHECKS PASS
```
Script n-02, whole:
```js
// n-02: checks 2 and 3 of the narrow read. Written fresh; every PASS/FAIL, EQUAL/DIFFER line is printed from its comparison.
// Texts are taken as raw bytes from git blobs (git show <commit>:<path>), never from a working tree.
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
const MAIN = "D:/wt/read-main-25853c09";
const MAINC = "25853c09845694fc57aac2813cc1735d16017420";
const BR = "D:/wt/n1-build";
const A = "d7872a710a723791f53d63f0b012f7ce35467396";
const B = "7c82ff311968fc378c43483cd55acc523d7a416d";
const R15 = "state/directives/2026-12-21-advisor-ruling-adv-2026-12-21-15-the-fix-for-n-1-the-architects-second-read-finding-taken-the-forms-commit-and-the-words-of-item-89.md";
const R24 = "state/directives/2026-12-21-advisor-ruling-adv-2026-12-21-24-n-1-both-build-gates-taken-fence-x2-replaces-fence-x-and-the-reviewers-words-for-the-parentheses.md";
const ARCH = "state/consults/gates/2026-12-21-n1-fix-a-recover-reply-is-applied-only-to-the-project-it-was-asked-for-build-gate-architect.md";
const REV = "state/consults/gates/2026-12-21-n1-fix-a-recover-reply-is-applied-only-to-the-project-it-was-asked-for-build-gate-reviewer.md";
const blob = (repo, rev, path) => execFileSync("git", ["-C", repo, "show", `${rev}:${path}`], { maxBuffer: 64 * 1024 * 1024 });
const sha = (buf) => createHash("sha256").update(buf).digest("hex");
const NL = Buffer.from("\n");
let bad = 0;
const out = (ok, label, detail) => { if (!ok) bad++; console.log(`${ok ? "PASS" : "FAIL"} ${label}: ${detail}`); };

// ---- Fence extraction by byte offsets: from the label line, the next "````text\n" opener and the next "\n````\n" closer.
function fence(buf, label) {
  const lab = Buffer.from(`\n${label}: one line, `);
  const li = buf.indexOf(lab);
  const nLab = (() => { let n = 0, p = -1; while ((p = buf.indexOf(lab, p + 1)) !== -1) n++; return n; })();
  const labEnd = buf.indexOf(NL, li + 1);
  const labLine = buf.subarray(li + 1, labEnd).toString("utf8");
  const m = /one line, (\d+) bytes with its line feed, sha256 ([0-9a-f]{64})\.$/.exec(labLine);
  const open = Buffer.from("\n````text\n");
  const oi = buf.indexOf(open, labEnd);
  const start = oi + open.length;
  const close = Buffer.from("````\n");
  const ci = buf.indexOf(close, start);
  const body = buf.subarray(start, ci); // includes the content line's own LF
  return { nLab, labLine, stated: m ? { bytes: Number(m[1]), sha: m[2] } : null, body, start, ci };
}

const r15 = blob(MAIN, MAINC, R15);
const r24 = blob(MAIN, MAINC, R24);
out(!r15.includes(Buffer.from("\r")) && !r24.includes(Buffer.from("\r")), "both rulings hold no CR at main", "checked");
const H = fence(r15, "Fence H");
const X2 = fence(r24, "Fence X2");
for (const [name, f] of [["H", H], ["X2", X2]]) {
  out(f.nLab === 1, `fence ${name} label occurs once`, `${f.nLab}`);
  out(f.stated !== null, `fence ${name} stated figures parsed`, JSON.stringify(f.stated));
  const lines = f.body.toString("utf8").split("\n");
  out(lines.length === 2 && lines[1] === "", `fence ${name} body is one line with its LF`, `${lines.length - 1} line(s)`);
  out(f.stated && f.body.length === f.stated.bytes, `fence ${name} bytes against stated`, `${f.body.length} against ${f.stated && f.stated.bytes}`);
  out(f.stated && sha(f.body) === f.stated.sha, `fence ${name} sha256 against stated`, `${sha(f.body)} against ${f.stated && f.stated.sha}`);
}

// ---- Item 89 at 7c82ff31.
const kl = blob(BR, B, "KNOWN-LIMITATIONS.md");
out(!kl.includes(Buffer.from("\r")), "KNOWN-LIMITATIONS.md at 7c82ff31 holds no CR", "checked");
const klLines = kl.toString("utf8").split("\n");
const hi = klLines.findIndex(l => l.startsWith("89. "));
const headLine = klLines[hi], textLine = klLines[hi + 1], commLine = klLines[hi + 2];
out(textLine.startsWith("    ") && !textLine.startsWith("     ") && !textLine.trimStart().startsWith("<!--"), "text line has exactly four leading spaces and is not the comment", JSON.stringify(textLine.slice(0, 8)));
out(commLine.startsWith("    <!--"), "the line after the text line is the comment", JSON.stringify(commLine.slice(0, 9)));
const headBuf = Buffer.concat([Buffer.from(headLine.slice(4), "utf8"), NL]);
const textBuf = Buffer.concat([Buffer.from(textLine.slice(4), "utf8"), NL]);
const hEq = headBuf.equals(H.body);
console.log(`heading: ${hEq ? "EQUAL" : "DIFFER"} — item ${headBuf.length} bytes sha256 ${sha(headBuf)}; fence H ${H.body.length} bytes sha256 ${sha(H.body)} (both with one LF)`);
const tEq = textBuf.equals(X2.body);
console.log(`text: ${tEq ? "EQUAL" : "DIFFER"} — item ${textBuf.length} bytes sha256 ${sha(textBuf)}; fence X2 ${X2.body.length} bytes sha256 ${sha(X2.body)} (both with one LF)`);
if (!hEq) bad++; if (!tEq) bad++;

// ---- Check 3a: item 89's comment line, d7872a71 against 7c82ff31.
const klA = blob(BR, A, "KNOWN-LIMITATIONS.md").toString("utf8").split("\n");
const hiA = klA.findIndex(l => l.startsWith("89. "));
const commA = klA[hiA + 2];
out(commA.startsWith("    <!--") && commA.endsWith(" -->"), "old comment line located at d7872a71", `index ${hiA + 2}`);
const anchor = `ADV-2026-12-21-15 item 4 (${R15})`;
const nAnchor = commA.split(anchor).length - 1;
out(nAnchor === 1, "old comment holds the -15 item 4 reference with its path once", `${nAnchor}`);
const cut = commA.indexOf(anchor) + anchor.length;
const O1 = commA.slice(0, cut);
const O2body = commA.slice(cut, commA.length - " -->".length);
const archLines = blob(MAIN, MAINC, ARCH).toString("utf8").split("\n");
const paraCands = archLines.filter(l => l.startsWith("> Not covered, AUTONOMY section 31:"));
out(paraCands.length === 1, "architect's report has one line beginning '> Not covered, AUTONOMY section 31:'", `${paraCands.length}`);
const para = paraCands[0].slice(2);
const tail = ` ${para} -->`;
out(commLine.startsWith(O1), "new comment begins with the old text up to and including the -15 reference", `${commLine.startsWith(O1)}`);
out(commLine.endsWith(tail), "new comment ends with one space, the architect's paragraph (first two chars off), then ' -->'", `${commLine.endsWith(tail)}`);
const middle = commLine.slice(O1.length, commLine.length - tail.length);
out(middle.endsWith(O2body), "between the two insertions the old text is unchanged", `${middle.endsWith(O2body)}`);
const ins1 = middle.slice(0, middle.length - O2body.length);
console.log(`insertion 1 (${Buffer.byteLength(ins1)} bytes): ${ins1}`);
out(ins1.includes("ADV-2026-12-21-24") && ins1.includes(R24), "insertion 1 names ADV-2026-12-21-24 and its path as filed", `${ins1.includes("ADV-2026-12-21-24")} ${ins1.includes(R24)}`);
const rebuilt = O1 + ins1 + O2body + tail;
out(rebuilt === commLine, "old line + exactly the two insertions rebuilds the new line", `${rebuilt === commLine} (old ${Buffer.byteLength(commA)} B, new ${Buffer.byteLength(commLine)} B, para ${Buffer.byteLength(para)} B)`);
out(!para.includes("-->"), "the paragraph holds no closing comment marker", `${!para.includes("-->")}`);
const pathExists = (() => { try { blob(MAIN, MAINC, R24); return true; } catch { return false; } })();
out(pathExists, "the -24 path resolves at main", `${pathExists}`);

// ---- Check 3b: App.tsx, D-1's old words to D-1's new words.
const rev = blob(MAIN, MAINC, REV).toString("utf8");
const d1s = rev.indexOf("**D-1.");
const d1e = rev.indexOf("**Notes, none blocking", d1s);
const d1 = rev.slice(d1s, d1e);
const fences = [...d1.matchAll(/```text\n([^\n]*)\n```/g)].map(m => m[1]);
out(fences.length === 2, "D-1 holds two one-line text fences", `${fences.length}`);
const [oldW, newW] = fences;
console.log(`D-1 old: ${oldW}`);
console.log(`D-1 new: ${newW}`);
const appA = blob(BR, A, "frontends/shell/src/App.tsx").toString("utf8").split("\n");
const appB = blob(BR, B, "frontends/shell/src/App.tsx").toString("utf8").split("\n");
const diffIdx = appA.map((l, i) => (l !== appB[i] ? i : -1)).filter(i => i >= 0);
out(diffIdx.length === 1 && appA.length === appB.length, "App.tsx differs on one line", `${diffIdx.length}`);
const la = appA[diffIdx[0]], lb = appB[diffIdx[0]];
const nOld = la.split(oldW).length - 1;
out(nOld === 1, "D-1 old words occur once on the old line", `${nOld}`);
out(la.replace(oldW, newW) === lb, "old line with D-1 old->new is the new line, nothing else", `${la.replace(oldW, newW) === lb}`);
out(appB.join("\n").split(oldW).length - 1 === 0, "old words gone from App.tsx at 7c82ff31", `${appB.join("\n").split(oldW).length - 1}`);

console.log(bad === 0 ? "ALL CHECKS PASS" : `${bad} FAILING LINE(S)`);
process.exitCode = bad === 0 ? 0 : 1;
```

**How my way of taking each text differs from the worker's** (from D:/wt-data/n1-build/w/w-46-bytecheck-x2.mjs, read after my script was written):
- **Where the rulings come from.** The worker read the -15 ruling and KNOWN-LIMITATIONS.md from the branch's working tree (readFileSync), and the -24 ruling from git at 07ee2209. I read both rulings as git blobs at main 25853c09 and the item as a git blob at 7c82ff31. My script also checks that neither text holds a CR.
- **How each fence is found.** The worker took fences by their position (a regex over every fence in the file: the first two of -15, the only one of -24). I took each fence by its own label line ("Fence H:" or "Fence X2:"), then by the opener and closer after that line, sliced by byte offsets.
- **What is compared.** The worker compared the strings without the LF and printed no sha256. I compared Buffers with one LF each, printed both sha256s, and also checked each fence against the figures its ruling states. The worker had checked those figures for X2 in w-43, not in the byte check.
- **How item 89's lines are taken.** The worker took the lines from the one starting `89. ` up to the comment and joined the text lines with spaces (form §2.y). I took the heading and the single text line by index and removed exactly four spaces, after checking there were exactly four.

The two ways agree: heading EQUAL, text EQUAL.

**Check 3, the architect's paragraph read against the code:** see check 4 (P1 to P7) and finding N-D1.

## Check 4: fence X2 clause by clause

**4a. The architect's clause check (its §5) against fence X, clause by clause:**
- **H: agree.** It is unchanged, and T1 and K observe it.
- **X1: agree.** `a_reopen_asks_for_its_projects_record` in App.recover.test.tsx observes it.
- **X2: agree.** In RecoveryOffer.tsx, `RecoveryOffer`'s Recover `disabled` includes `projectDataset !== null && openInFlight`, and `recover`'s project arm opens with `if (openInFlight) return`. `App` passes `panelOpenInFlight || startOfferOpenInFlight` to it. T2, T3 and T4 observe it.
- **X3: agree.** `AdmissionPanel` reports through a passive `useEffect` on `isOpenInFlight(state)`. `runAdmitPath` awaits `deps.confirmOpen()` before its first `deps.setState`. The panel's controls read only the panel's own state.
- **X4: agree, including the note.** T1's held reply has `opened: null`, so `admitRecovered` returns `check: null`, and the absence of R-S4 is not observed.
- **X5: agree that the project's file is not touched, and that the clause holds for every reply given after binding. Partly disagree on the sub-case.**
  - I agree that a page close reaching the kernel early makes `adopt_bound` refuse, and that it can arrive while the call waits on `GATE`.
  - But a close can refuse **only at `adopt_bound`'s first check** (`self.host.catalog().get(handle)` is none, which gives `skp.unknown_dataset`).
  - `SkpHost::close_dataset` in kernel/src/skp.rs changes the watches, the generations, the tickets and the catalog. It has no reference to `StepRecorder` (a count of 0 matches in skp.rs).
  - The host command `close_dataset` in src-tauri commands.rs adds only `pages.forget` and `Projects::release_ended`, which changes only `Projects`' `saved` list.
  - `StepRecorder::bindable` and `StepRecorder::push` read only `State.opens` and `State.records`, and nothing ever removes an `Open` from `State.opens` (`State::open` only pushes).
  - So "bindable fails, or push returns false" (paraphrase) cannot be caused by the close. A close that lands **after the catalog check and before `push`** leaves `push` succeeding. The record is bound, the reply is `applied`, and `handleRecovered` drops it.
- **X6: agree.**
- **X7: agree.** Its "so this is rare" is gone in X2.
- **X8: agree.**
- **The comment's completeness: agree.** n-02 shows that the rest of the comment is unchanged.

**4b. X2, sentence by sentence** (each clause in paraphrase; code at 7c82ff31):

| # | Clause | Verdict | By |
|---|---|---|---|
| C1 | A project's open offers its changes back with Recover | HOLDS | `RecoveryOffer` project arm; `list_recoverable` (recovery.rs) with a dataset; the test `a_reopen_asks_for_its_projects_record` |
| C2 | The offer does not enable Recover while another file is opening | HOLDS | `RecoveryOffer` `disabled` and the early return; T2, T3, T4 |
| C3 | Open started an instant before the click | HOLDS, read from the code | the passive `useEffect` in `AdmissionPanel` and `RecoveryOffer`; one render before `App`'s flag reaches the prop |
| C4 | Open waiting on the export question | HOLDS, read from the code | `runAdmitPath` awaits `confirmOpen` before its first `setState`, so `isOpenInFlight` is false |
| C5 | Open started after the click | HOLDS | the panel is not gated by the offer; T1 |
| C6 | File on the map before the reply: the changes are applied to neither file | HOLDS | the `handleRecovered` guard returns before any write (T1, Q's side); in the refused order nothing is applied (`recover` refused arm) |
| C7 | Where the kernel had counted them, the app drops the reply | HOLDS | `handleRecovered`: `next === null && askedFor !== admittedDatasetRef.current` returns; T1 |
| C8 | ...and nothing says so | HOLDS, read from the code | the guard returns before `dispatchConditions` or any log; `admitRecovered` logs nothing for `applied`; T1 sees no not-applied line |
| C9 | Not offered again in that run | HOLDS | `held_names` covers `state.records`; `list_recoverable` skips the record; `StepRecorder::reopened`; K |
| C10 | Removed at a normal close | HOLDS | `StepRecorder::end_session`; K |
| C11 | Where the app closed the project before the kernel took the record, Recover is refused | **DOES NOT HOLD in one sub-window** (§31, does not block) | if "took the record" means bound (the architect's source says "binds"), a close after `adopt_bound`'s catalog check and before `push` does not refuse: `push` passes, and C7 to C10 follow instead. If it means the start of `recover_session`'s own work (the reservation and the `probe` lock), the clause holds. Words below. |
| C12 | The refusal goes to an offer no longer shown | HOLDS, read from the code | the close effect over `selectClosable` runs only after Q's `resource.admitted`, which unmounts P's offer (`projectOffer === admitted.dataset` is false); `recover` calls `setShown` on the unmounted offer |
| C13 | One line goes to the session log | HOLDS, read from the code | `admitRecovered` calls `logSessionEvent("recover-refused", …)` once; `recoverSession` in skp/client.ts logs nothing |
| C14 | The changes are offered again when the project is next opened | HOLDS, read from the code | a refusal at the catalog check comes before `cut` and `push`; the `Reservation` drop and the dropped `File` release the reservation and the lock; the next reopen's `list_recoverable` does not find the record in `held_names` and judges it with `at_open` |
| C15 | The project's own file is not touched in either case | HOLDS, read from the code | `adopt_bound` touches only `remove_twins` (`unsaved-` folders in the store root), `cut` (the record's history) and `push` (memory); the close touches only the catalog and the `Projects.saved` list; `saveProject` is called only from App's save handler |
| C16 | A refused or cancelled other open loses nothing | HOLDS, read from the code | `runAdmitPath`'s refused and cancelled arms never call `onAdmitted`, so the ref is unchanged and the guard passes for P; T4 observes only that Recover is enabled again |
| C17 | A file that reaches the map only after the reply loses nothing | HOLDS, read from the code | the reply applies to P before Q's admission. Note: P's record then follows K's ordinary recover-then-close path, as for any Recover followed by another open (form §4 K) |
| C18 | The other file has to finish opening during the one Recover call | HOLDS | the guard fires only when `handleAdmitted` moved the ref between the click and the reply; an earlier admission unmounts P's offer |
| C19 | How often is not measured | HOLDS | form §6 is assertions only; n-03 below: the only frequency word in the added lines is this clause's own "often"; the removed line held "rare" |
| C20 | The dropped reply after a post-click open, and what then becomes of the changes, are observed by test | HOLDS | T1 ("N-1: a Recover reply for a project's record that lands after a second open is admitted leaves that open's filter and style as they were and issues no query under the record's filter", frontends/shell/src/App.recover.test.tsx) observes the drop; K (`a_projects_record_recovered_then_its_open_closed_is_not_offered_at_a_reopen_in_the_run_and_is_removed_at_a_normal_end`, kernel/tests/recovery.rs) observes the record's life |
| C21 | The other orders are read from the code | HOLDS | see below |

**C21 in detail.** No test drives any other order:
- **The page.** No test in App.recover.test.tsx names `confirmOpen`, an export, `engine.cancelled` or the reopen cancel (0 matches). T2 and T3 cover the prevented case, not a loss. T4 has no Recover in flight when the other open is refused.
- **The kernel.** No test in kernel/tests/recovery.rs refuses `recover_session` because of a closed open: no match for `unknown_dataset`. Its only `close_dataset` is K's, after the recover. K-C42 in recovery.rs's own tests closes first, but it calls the null-dataset adopt body directly, not `adopt_bound`.

**The two orders of ruling item 2:**
- **The refused order** (close before the bind; C11 to C14): holds when the close lands before `adopt_bound`'s catalog check. It does not hold for the sub-window between that check and `push`.
- **The counted order** (C7 to C10): holds, observed by T1 and K.
- **The project's file:** not touched in either order (C15).
- No clause needed a run.

**The architect's paragraph as placed in the comment** (P1 to P7, paraphrase):
- **P1. The reply can be a refusal:** HOLDS.
- **P2. A close that reaches the kernel before `recover_session` binds makes `adopt_bound` refuse:** DOES NOT HOLD for a close between the catalog check and `push` (§31).
- **P3. The parenthesis "bindable fails, or push returns false":** not reachable by a close (see 4a X5).
- **P4. `handleRecovered` is not called; `recover` passes the refusal to an offer no longer shown:** HOLDS.
- **P5. One `recover-refused` line:** HOLDS.
- **P6. Not bound, so offered again at the next reopen:** HOLDS.
- **P7. The last sentence:** HOLDS. It names "the item's clause that the offered changes count as recovered" (paraphrase), whose wording in X2 is now "counted them as recovered" (paraphrase). It still resolves.

n-03, `node D:/wt-data/n1-gate-1221/n/n-03-frequency-words.mjs > …/n-03-frequency-words.out 2>&1`, gave exit=0. Output, whole:
```text
added line 1 (1448 B): 1 match(es) ["often"]
added line 2 (3719 B): 0 match(es) []
added line 3 (1686 B): 0 match(es) []
removed line 1: 1 match(es) ["rare"]
removed line 2: 0 match(es) []
removed line 3: 0 match(es) []
added lines carrying "how often that happens is not measured": 1
frequency-word matches across added lines: 1
```
Script n-03, whole:
```js
// n-03: does any changed line of the commit claim a frequency? Counts of frequency words in each added line, printed from the match.
import { execFileSync } from "node:child_process";
const git = (...a) => execFileSync("git", ["-C", "D:/wt/n1-build", ...a], { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
const diff = git("diff", "-U0", "d7872a710a723791f53d63f0b012f7ce35467396", "7c82ff311968fc378c43483cd55acc523d7a416d");
const added = diff.split("\n").filter(l => l.startsWith("+") && !l.startsWith("+++"));
const removed = diff.split("\n").filter(l => l.startsWith("-") && !l.startsWith("---"));
const re = /\b(rare|rarely|seldom|often|frequent\w*|unlikely|likely|common\w*|usually|always|never|almost|occasional\w*)\b/gi;
let n = 0;
added.forEach((l, i) => { const m = l.match(re) || []; n += m.length; console.log(`added line ${i + 1} (${Buffer.byteLength(l)} B): ${m.length} match(es) ${JSON.stringify(m)}`); });
removed.forEach((l, i) => { const m = l.match(re) || []; console.log(`removed line ${i + 1}: ${m.length} match(es) ${JSON.stringify(m)}`); });
const measured = added.filter(l => /how often that happens is not measured/.test(l)).length;
console.log(`added lines carrying "how often that happens is not measured": ${measured}`);
console.log(`frequency-word matches across added lines: ${n}`);
```

## Check 5: nothing else

- No assertion, product line, test or string the app shows changed. n-01 shows only item 89's text and comment lines and one doc-comment line of `handleRecovered`.
- Nothing in the commit is outside ADV-2026-12-21-24 items 3 to 5: the X2 text (item 3), the comment's -24 reference and paragraph (item 4), and D-1's words (item 5).
- Other changes: none.

## Findings (AUTONOMY §22)

### Correctness
None blocking. The X2 C11 sub-window is a case of timing inside one request round trip. Under AUTONOMY §31 and the wording-blocks paragraph it is named, not blocked, and N-D1 carries its words. Code at 7c82ff31: unchanged from d7872a71 apart from one comment line.

### Evidence
None. The bytes, the comment changes and D-1 are proved by n-01 and n-02.

### Documentation (must be fixed before the merge; routed to the advisor, because ruling item 4 took the paragraph as it stands and form §8 sight 8 says only the advisor words item 89)

**N-D1. Item 89's comment, the architect's paragraph, its second sentence.** It is not the human's wording.
- **The span to replace,** byte-copied from item 89's comment line at 7c82ff31 (equal to the architect's report line, by n-02), quoted:
```text
reaches the kernel before recover_session binds the record, StepRecorder::adopt_bound in kernel/src/recovery.rs refuses (its catalog check or bindable fails, or StepRecorder::push returns false);
```
- **Proposed words in its place** (mine, paraphrase of no source):
```text
reaches the kernel before StepRecorder::adopt_bound in kernel/src/recovery.rs looks for that open in the catalog, adopt_bound refuses at that look (skp.unknown_dataset);
```
- **Proposed words to append** after the paragraph's last sentence, before ` -->` (mine):
```text
A close that reaches the kernel after that look and before StepRecorder::push does not refuse: close_dataset in kernel/src/skp.rs leaves the recorder's opens as they were, so StepRecorder::bindable and StepRecorder::push still pass, the kernel replies with the steps, and handleRecovered drops that reply as in the item's first order.
```
- **Each clause checked against the code:**
  - The catalog look is `adopt_bound`'s first check, `self.host.catalog().get(handle.as_str()).is_none()`, which returns `SkpError::unknown_dataset`.
  - `SkpHost::close_dataset` removes the name at its step 4 (`catalog.remove`) and does not reference `StepRecorder`.
  - `bindable` reads `state.opens` and `state.records` only, and `push` re-checks only `bindable`.
  - On an `applied` reply after Q's admission, `recover` calls `onRecovered(null, …, projectDataset)`, and the guard in `handleRecovered` returns.
- **To be named in the comment, per §31:** the sub-window needs the close to land between two steps inside one `recover_session` call.
- **Optional, for X2 C11 (the advisor's words):** replace "before the kernel took the record" (quoted, X2) with "before the kernel checked that the project was still open". Clause check: a close that lands before `adopt_bound`'s catalog check is refused there, before `cut` or `push` changes anything. A close after that check falls under the "counted" sentence.

**Notes (no action):**
- **C17.** In the order where the other open reaches the map after the reply, the record ends as in K's ordinary recover-then-close path. The item's "nothing is lost" (quoted, X2) holds in the item's sense, which is applied to P. This overlaps the lead on a later reopen (ADV-2026-12-21-09 item 6).
- **Worker report 4, its last point.** It names the authors of insertion 1 wrongly. The custodian's note in that report already corrects this; it is outside the diff.

## Files read (whole or in part)

- **MAIN** (D:/wt/read-main-25853c09):
  - state/directives/2026-12-21-advisor-ruling-adv-2026-12-21-24-….md (whole)
  - state/directives/2026-12-21-advisor-ruling-adv-2026-12-21-15-….md (whole)
  - governance/forms/frontends/N-1-FIX-A-RECOVER-REPLY-IS-APPLIED-ONLY-TO-THE-PROJECT-IT-WAS-ASKED-FOR-PREREGISTRATION.md (whole)
  - state/consults/gates/…-build-gate-architect.md (headings; §5 whole, with the paragraph and its clause check)
  - state/consults/gates/…-build-gate-reviewer.md (check 4; findings to the end of D-1 and its notes)
  - state/consults/gates/…-build-worker-report-4.md (whole)
- **The checkout** (D:/wt/n1-build at 7c82ff31):
  - KNOWN-LIMITATIONS.md: item 89, by git show
  - frontends/shell/src/App.tsx: `handleAdmitted`, `handleReopened`, the `handleRecovered` doc comment and body, the close effect, the two `RecoveryOffer` renders
  - frontends/shell/src/workspace/workspaceState.ts: `selectClosable`
  - frontends/shell/src/project/RecoveryOffer.tsx: `admitRecovered`, `Props`, `RecoveryOffer` with `recover`
  - frontends/shell/src/admission/AdmissionPanel.tsx: the report effect; grep for `runAdmitPath`'s `confirmOpen` and `setState`
  - frontends/shell/src/skp/client.ts: `recoverSession`
  - frontends/shell/src/App.recover.test.tsx: the test names, and the tests at the file's end (T1 to T4)
  - frontends/shell/src-tauri/src/commands.rs: `close_dataset`, `recover_session`, `recover_on_page`, `recover_admitted`
  - frontends/shell/src-tauri/src/page.rs: `Pages::forget`
  - kernel/src/recovery.rs: `held_names`, `list_recoverable`, `reserve`, `recover_session`, `remove_twins`, `adopt_bound`, `bindable`, `push`, `CloseOnDrop`, the start of `cut`, the K-C42 test's start
  - kernel/src/session_history.rs: `State`, `State::open`, `reopened`, `end_session`
  - kernel/src/skp.rs: `close_dataset`
  - kernel/src/project/mod.rs: `release_ended`
  - kernel/tests/recovery.rs: K
- **The lead:** D:/wt-data/n1-build/w/w-46-bytecheck-x2.mjs (whole), and the listing of D:/wt-data/n1-build/w and D:/wt-data/n1-gate-1221/r.
- **My own files:** D:/wt-data/n1-gate-1221/n/n-01-scope.mjs and .out, n-02-bytes-and-comments.mjs and .out, n-03-frequency-words.mjs and .out (each under 9 KB by `stat -c %s`).

Floor at the end: /c above floor; /d above floor (exit 0). D:/wt/n1-build: porcelain empty, HEAD 7c82ff311968fc378c43483cd55acc523d7a416d.

No call was refused.

---

*Custodian's filing note (2026-12-21): the reviewer's narrow read of N-1's commit 7c82ff31, ordered by ADV-2026-12-21-24 item 7, whole as it arrived, its lines without the two-space indent the message frame adds (37242 bytes, sha256 7bafdcdb2d132639cef51902df1587b8ba1c649f87937333afc6dfdd6de608ed). The reviewer, claude-opus-5-5 alone by the facts script, its calls from 2026-12-21T11:51:27Z to 2026-12-21T11:59:41Z; the main checkout appears only as the shell's working folder (9 calls). The custodian read the last line of each of its three script outputs in its folder D:/wt-data/n1-gate-1221/n, and each agrees with the report. The span its finding N-D1 quotes occurs 1 time(s) in item 89's comment line at 7c82ff311968fc378c43483cd55acc523d7a416d. The custodian's check of its fences against that folder's 6 files and the two files the commit changes, at its head: 242 non-empty lines in 9 fences: 239 appear byte for byte as whole lines of those files, and 3 in none of them. Its finding N-D1 and its optional words for fence X2's clause C11 go to the advisor, whose words these are by ADV-2026-12-21-24 item 4 and the form's §8 sight 8. Its verdict is PASS WITH NOTES.*
