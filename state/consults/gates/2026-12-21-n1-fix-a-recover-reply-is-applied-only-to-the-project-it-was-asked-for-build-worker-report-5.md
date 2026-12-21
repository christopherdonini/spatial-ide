N-1 BUILD: PUBLISHED 7ff976b46c0d6f2b2a8a6af7614f677164d9a586; byte check heading EQUAL text EQUAL; verify-mutation exit 0; cites exit 0; test-claims exit 0; floors held yes

Branch: cut/n1-fix-a-recover-reply-is-applied-only-to-the-project-it-was-asked-for. HEAD is 7ff976b46c0d6f2b2a8a6af7614f677164d9a586, on top of 7c82ff311968fc378c43483cd55acc523d7a416d. The porcelain was empty at the start and the end.
`git ls-remote origin` for the branch printed `7ff976b46c0d6f2b2a8a6af7614f677164d9a586	refs/heads/cut/n1-fix-a-recover-reply-is-applied-only-to-the-project-it-was-asked-for`, the same as HEAD.
The push was its own call. I did not touch the pull request.

Commit trailer note: the commit has `Signed-off-by` (from `-s`) and `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>`. It has no `Claude-Session` line. The attribution reminder asking for that line arrived after I had committed, and I did not amend a published commit.

## Step 1
HEAD was 7c82ff31, the porcelain was empty, and both floors were above (same awk floor check as before, run before and after).

## Step 2: the commit
One file changed, `KNOWN-LIMITATIONS.md`: 2 insertions and 2 deletions, which are item 89's text line and its comment line. The heading line is untouched.
- (a) The text line is now four spaces plus fence X3. Before use the script checked fence X3 at deda5939: exactly one line, 1468 bytes with the line feed, sha256 0401709507a843a760c33e0484c99d387a4cb4d9407b4966b05f8db79e447f71. Both matched the stated figures.
- (b) The naming insertion was placed directly after the -24 path and its `)`.
- (c) The reviewer's span was replaced by the reviewer's words. Each of the three N-D1 fences held exactly one line.
- (d) The reviewer's appended sentence was inserted before the closing ` -->`.
- Each old text was checked to occur exactly once in its line, and the comment line has exactly one `-->`.

The script is `D:/wt-data/n1-build/w/w-51-narrow-read-changes.mjs`, whole at the end of this report. Its output, whole:
```text
PASS fence X3 figures found: Fence X3: one line, 1468 bytes with its line feed, sha256 0401709507a843a760c33e0484c99d38
PASS fence X3 holds exactly one line: 1 line(s)
PASS fence X3 bytes: 1468 against stated 1468
PASS fence X3 sha256: 0401709507a843a760c33e0484c99d387a4cb4d9407b4966b05f8db79e447f71 against stated 0401709507a843a760c33e0484c99d387a4cb4d9407b4966b05f8db79e447f71
PASS fence X2 holds exactly one line: 1 line(s)
PASS finding N-D1 found once: at index 373
PASS the span's fence holds exactly one line: 1 line(s)
PASS the new words' fence holds exactly one line: 1 line(s)
PASS the appended sentence's fence holds exactly one line: 1 line(s)
PASS KNOWN-LIMITATIONS.md holds no CR: 
PASS item 89's text line (fence X2) occurs once: 1
PASS the comment line begins '    <!-- ' and ends ' -->': line index 639
PASS anchor for the naming insertion occurs once in the comment line: 1
PASS the span occurs once in the comment line: 1
PASS the comment line holds no '-->' before its end: 1
PASS the inserted words hold no '-->': 
written: KNOWN-LIMITATIONS.md (item 89's text line and comment line)
exit=0
 KNOWN-LIMITATIONS.md | 4 ++--
 1 file changed, 2 insertions(+), 2 deletions(-)
```

The commit's diff is too long to reproduce whole. The tool cut its single-line comment at 3000 characters. The text line's change is exact: the only difference between the removed and the added text line is the six words "took the record" becoming "checked that the project was still open", so "before the kernel took the record" is now "before the kernel checked that the project was still open". For the comment line, the diff is the three insertions and replacements the script printed:
- After the -24 ruling's `)`: `, and again by fence X3 of ADV-2026-12-21-25 (state/directives/2026-12-21-advisor-ruling-adv-2026-12-21-25-n-1-the-narrow-read-taken-n-d1-closed-in-the-reviewers-words-fence-x3-replaces-fence-x2.md), with the reviewer's words in the part after "Not covered"`
- The span replaced with: `reaches the kernel before StepRecorder::adopt_bound in kernel/src/recovery.rs looks for that open in the catalog, adopt_bound refuses at that look (skp.unknown_dataset);`
- Before the closing ` -->`: one space and `A close that reaches the kernel after that look and before StepRecorder::push does not refuse: close_dataset in kernel/src/skp.rs leaves the recorder's opens as they were, so StepRecorder::bindable and StepRecorder::push still pass, the kernel replies with the steps, and handleRecovered drops that reply as in the item's first order.`

## Step 3: byte check (`w-54-bytecheck-x3.mjs`, run once)
It is `w-46-bytecheck-x2.mjs` with two lines changed. The RULING24 path became the -25 ruling's path, and the commit it is read from became deda5939cbbedc546f8252df906bfa1425594cf2. Fence H is unchanged. This is the diff of the two files:
```text
9,10c9,10
< const RULING24 = "state/directives/2026-12-21-advisor-ruling-adv-2026-12-21-24-n-1-both-build-gates-taken-fence-x2-replaces-fence-x-and-the-reviewers-words-for-the-parentheses.md";
< const r24 = execFileSync("git", ["-C", "D:/wt/n1-build", "show", "07ee2209b743e50c5b6fbd18aab50b97de9b75c8:" + RULING24], { encoding: "utf8" });
---
> const RULING24 = "state/directives/2026-12-21-advisor-ruling-adv-2026-12-21-25-n-1-the-narrow-read-taken-n-d1-closed-in-the-reviewers-words-fence-x3-replaces-fence-x2.md";
> const r24 = execFileSync("git", ["-C", "D:/wt/n1-build", "show", "deda5939cbbedc546f8252df906bfa1425594cf2:" + RULING24], { encoding: "utf8" });
```
The copy script is `w-53-mkcopy.mjs`. It first checked that each of its three anchors occurred exactly once in the original, and it changed nothing else. Output:
```text
item 89 spans 2 lines before its comment; text lines: 1
heading: EQUAL (138 bytes against 138)
text: EQUAL (1467 bytes against 1467)
exit=0
```

## The three checks (each from the worktree root, in the foreground; logs `w-55`, `w-56` and `w-57` in D:/wt-data/n1-build/w)
verify-mutation, last lines:
```text
  ok   frontends/shell/src/App.recover.test.tsx:549 — js test "N-1: a Recover reply ... issues no query under the record's filter"
  ok   frontends/shell/src/App.recover.test.tsx:600 — js test "N-1's fix: while another open is in flight, a project's offer cannot start Recover, and the record is not asked for"
  ok   frontends/shell/src/App.recover.test.tsx:621 — js test "N-1's fix: while the start offer's Recover is opening, a project's offer cannot start Recover"
  ok   frontends/shell/src/App.recover.test.tsx:643 — js test "N-1's fix: when the other open is refused, the project's Recover can be clicked again"
verify:mutation PASS — all 4 new test(s) have a recorded mutation naming them.
verify-mutation exit=0
```
verify-cites, last line (the advisory lines before it concern files other than this piece's):
```text
verify:cites PASS — every rooted (in-tree) path:line reference across 6178 file(s) resolves. (325 loose reference(s) advised above.)
verify-cites exit=0
```
verify-test-claims, last line (the advisory lines before it concern other forms' withdrawn or pinned claims):
```text
verify:test-claims PASS — all 1384 claimed test(s) across 397 file(s) exist or are planned, superseded or withdrawn (18 planned, 65 superseded, 17 withdrawn, advisory).
verify-test-claims exit=0
```

## Step-2 script, whole (`D:/wt-data/n1-build/w/w-51-narrow-read-changes.mjs`)
```js
// ADV-2026-12-21-25 / Amendment 4: the four changes of the one commit, all in KNOWN-LIMITATIONS.md item 89, and nothing else.
// Each change is an exact replacement whose old text is first checked to occur exactly once in its line; every PASS or FAIL line is printed from its comparison;
// a FAIL stops the script before any write.
import { readFileSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";

const R = "deda5939cbbedc546f8252df906bfa1425594cf2";
const WT = "D:/wt/n1-build";
const show = (p) => execFileSync("git", ["-C", WT, "show", `${R}:${p}`], { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 }).replace(/\r\n/g, "\n");
const count = (hay, needle) => hay.split(needle).length - 1;
let failed = false;
const check = (label, pass, detail) => { console.log(`${pass ? "PASS" : "FAIL"} ${label}: ${detail}`); if (!pass) failed = true; };

const RULING24 = "state/directives/2026-12-21-advisor-ruling-adv-2026-12-21-24-n-1-both-build-gates-taken-fence-x2-replaces-fence-x-and-the-reviewers-words-for-the-parentheses.md";
const RULING25 = "state/directives/2026-12-21-advisor-ruling-adv-2026-12-21-25-n-1-the-narrow-read-taken-n-d1-closed-in-the-reviewers-words-fence-x3-replaces-fence-x2.md";
const READ = "state/consults/gates/2026-12-21-n1-fix-a-recover-reply-is-applied-only-to-the-project-it-was-asked-for-build-narrow-read-reviewer.md";

// the one line between the "````text" line and the "````" line after the line beginning `marker`
function fenceAfter(lines, marker, open, close) {
  const m = lines.findIndex((l) => l.startsWith(marker));
  if (m < 0) return { m, n: 0, line: null };
  const o = lines.findIndex((l, i) => i > m && l === open);
  const c = lines.findIndex((l, i) => i > o && l === close);
  return { m, n: o >= 0 && c > o ? c - o - 1 : 0, line: o >= 0 && c === o + 2 ? lines[o + 1] : null };
}

// fence X3 of -25 and fence X2 of -24
const r25 = show(RULING25).split("\n");
const f3 = fenceAfter(r25, "Fence X3:", "````text", "````");
const stated = /^Fence X3: one line, (\d+) bytes with its line feed, sha256 ([0-9a-f]{64})\.$/.exec(r25[f3.m] ?? "");
check("fence X3 figures found", stated !== null && stated[1] === "1468", r25[f3.m]?.slice(0, 90) ?? "no line");
check("fence X3 holds exactly one line", f3.line !== null, `${f3.n} line(s)`);
const X3 = f3.line;
const x3Bytes = Buffer.byteLength(X3 + "\n", "utf8");
const x3Sha = createHash("sha256").update(X3 + "\n", "utf8").digest("hex");
check("fence X3 bytes", x3Bytes === Number(stated[1]), `${x3Bytes} against stated ${stated[1]}`);
check("fence X3 sha256", x3Sha === stated[2], `${x3Sha} against stated ${stated[2]}`);
const r24 = show(RULING24).split("\n");
const f2 = fenceAfter(r24, "Fence X2:", "````text", "````");
check("fence X2 holds exactly one line", f2.line !== null, `${f2.n} line(s)`);
const X2 = f2.line;

// the reviewer's finding N-D1: three one-line fences
const read = show(READ).split("\n");
const d1 = read.findIndex((l) => l.startsWith("**N-D1."));
check("finding N-D1 found once", d1 >= 0 && read.filter((l) => l.startsWith("**N-D1.")).length === 1, `at index ${d1}`);
const sub = read.slice(d1, d1 + 20);
const span = fenceAfter(sub, "- **The span to replace,**", "```text", "```");
const words = fenceAfter(sub, "- **Proposed words in its place**", "```text", "```");
const app = fenceAfter(sub, "- **Proposed words to append**", "```text", "```");
check("the span's fence holds exactly one line", span.line !== null, `${span.n} line(s)`);
check("the new words' fence holds exactly one line", words.line !== null, `${words.n} line(s)`);
check("the appended sentence's fence holds exactly one line", app.line !== null, `${app.n} line(s)`);
if (failed) { console.log("STOPPED before any write"); process.exit(2); }
const SPAN = span.line, NEWWORDS = words.line, APPEND = app.line;

// KNOWN-LIMITATIONS.md
const KLP = `${WT}/KNOWN-LIMITATIONS.md`;
let kl = readFileSync(KLP, "utf8");
check("KNOWN-LIMITATIONS.md holds no CR", !kl.includes("\r"), "");
const lines = kl.split("\n");
const ti = lines.findIndex((l) => l === `    ${X2}`);
check("item 89's text line (fence X2) occurs once", lines.filter((l) => l === `    ${X2}`).length === 1, `${lines.filter((l) => l === `    ${X2}`).length}`);
const ci = ti + 1;
const comment = lines[ci] ?? "";
check("the comment line begins '    <!-- ' and ends ' -->'", comment.startsWith("    <!-- ") && comment.endsWith(" -->"), `line index ${ci}`);
const ANCHOR = `with its text corrected by fence X2 of ADV-2026-12-21-24 (${RULING24})`;
check("anchor for the naming insertion occurs once in the comment line", count(comment, ANCHOR) === 1, `${count(comment, ANCHOR)}`);
check("the span occurs once in the comment line", count(comment, SPAN) === 1, `${count(comment, SPAN)}`);
check("the comment line holds no '-->' before its end", count(comment, "-->") === 1, `${count(comment, "-->")}`);
check("the inserted words hold no '-->'", !(NEWWORDS + APPEND).includes("-->"), "");
if (failed) { console.log("STOPPED before any write"); process.exit(2); }

const INS = `, and again by fence X3 of ADV-2026-12-21-25 (${RULING25}), with the reviewer's words in the part after "Not covered"`;
let c = comment.replace(ANCHOR, () => ANCHOR + INS);
c = c.replace(SPAN, () => NEWWORDS);
c = c.slice(0, c.length - " -->".length) + " " + APPEND + " -->";
lines[ti] = `    ${X3}`;
lines[ci] = c;
writeFileSync(KLP, lines.join("\n"));
console.log("written: KNOWN-LIMITATIONS.md (item 89's text line and comment line)");
```

Disclosures:
- The byte check's text length is reported as 1467 on both sides, which is fence X3's 1468 bytes minus the line feed. The heading is 138 on both sides.
- The step-2 script has one inert difference from the order's wording. Its new-text safety check rejects any `-->` in the inserted words, which would only have mattered had the reviewer's words held one.
- I committed with `git commit -s -F D:/wt-data/n1-build/w/w-52-msg.txt`. The subject is "docs: item 89's text follows fence X3 of ADV-2026-12-21-25, its comment takes the reviewer's two changes under N-D1 (n1-fix-a-recover-reply-is-applied-only-to-the-project-it-was-asked-for)".
- I ran no tests, builds or app launches in this round, because the order named none and the change is to `KNOWN-LIMITATIONS.md` only. So there were no holds this round and no leftover processes from me.

REPORT PATH: state/consults/gates/2026-12-21-n1-fix-a-recover-reply-is-applied-only-to-the-project-it-was-asked-for-build-worker-report-5.md

No call was refused.

---

The custodian's note, not the worker's words: the branch's head on the remote was read by git ls-remote at filing and equals the head this report gives; its one parent is 7c82ff31, and the commit changes `KNOWN-LIMITATIONS.md` alone. By the custodian's own comparison, that file at the head equals the file at 7c82ff31 with the four changes ADV-2026-12-21-25 orders, byte for byte: item 89's text line is four spaces and fence X3 of that ruling; the comment takes the custodian's naming words and the reviewer's two changes from its finding N-D1, each taken from the filed narrow read; item 89's heading line is unchanged. The report gives the comment's changes in place of the commit's diff whole, which the resume message asked for; the custodian's comparison stands for it. By the facts script, the worker is claude-sonnet-5-5 alone, and every call of the worker into the main checkout, over its five rounds, was a Bash call whose working folder was the main checkout.
