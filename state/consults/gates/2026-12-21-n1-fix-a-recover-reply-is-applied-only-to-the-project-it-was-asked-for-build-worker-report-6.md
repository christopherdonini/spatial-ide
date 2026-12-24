N-1 MAIN-IN: PUBLISHED 512de8fcf1701aabfe88754dc9f0faeac56463c7; checks a PASS b PASS c PASS; byte check heading EQUAL text EQUAL; verify-mutation exit 0; cites exit 0; test-claims exit 0; floors held yes

Step 1: HEAD was 7ff976b46c0d6f2b2a8a6af7614f677164d9a586 with an empty porcelain. After `git fetch origin`, `PASS origin/main 41ae429aefae4345db0ff7578dc73db5d97c4960` was printed from its comparison. Both floors were above (same awk floor check as before, run before and after).

## Step 2: the merge
`git -C D:/wt/n1-build merge --signoff --no-edit origin/main` exited 0, with no conflict. The log is `D:/wt-data/n1-build/w/w-58-merge.log`. The tool cut the file list when I printed it, so these are its first and last lines. The 44-line stat in between lists files other than the piece's six, which the diff comparison in check b covers:
```text
Auto-merging KNOWN-LIMITATIONS.md
Merge made by the 'ort' strategy.
 KNOWN-LIMITATIONS.md                               |    2 +-
 engine/src/geoarrow.rs                             |   54 +-
 ...
 create mode 100644 state/drafts/github-release-body-v0.2.0.md
 create mode 100644 state/drafts/tag-message-v0.2.0.md
merge exit=0
```
`git log -1 --format='%H %P%n%B'` at HEAD:
```text
512de8fcf1701aabfe88754dc9f0faeac56463c7 7ff976b46c0d6f2b2a8a6af7614f677164d9a586 41ae429aefae4345db0ff7578dc73db5d97c4960
Merge remote-tracking branch 'origin/main' into cut/n1-fix-a-recover-reply-is-applied-only-to-the-project-it-was-asked-for

Signed-off-by: <user>
```
That `Signed-off-by` line was added by `--signoff` from git config. I typed none.

## Step 3: checks (`D:/wt-data/n1-build/w/w-59-mainin-checks.mjs`, run once)
Output, whole:
```text
PASS a: HEAD's parents in order: 7ff976b46c0d6f2b2a8a6af7614f677164d9a586 41ae429aefae4345db0ff7578dc73db5d97c4960
merged side: 40348 bytes; 6 paths:
  KNOWN-LIMITATIONS.md
  frontends/shell/src/App.recover.test.tsx
  frontends/shell/src/App.tsx
  frontends/shell/src/admission/AdmissionPanel.tsx
  frontends/shell/src/project/RecoveryOffer.test.tsx
  frontends/shell/src/project/RecoveryOffer.tsx
piece side: 40348 bytes; 6 paths:
  KNOWN-LIMITATIONS.md
  frontends/shell/src/App.recover.test.tsx
  frontends/shell/src/App.tsx
  frontends/shell/src/admission/AdmissionPanel.tsx
  frontends/shell/src/project/RecoveryOffer.test.tsx
  frontends/shell/src/project/RecoveryOffer.tsx
PASS b: piece's diff unchanged by the merge: 40348 against 40348 bytes, equal true
PASS c: item 89 against 7ff976b4: heading lines found 1 and 1; three lines equal true; bytes 5899 and 5899
PASS c: item 31 against 41ae429a: heading lines found 1 and 1; three lines equal true; bytes 6331 and 6331
ALL CHECKS PASS
checks exit=0
```
Script, whole:
```js
// Main-in checks a, b, c. Every PASS or FAIL line is printed from its comparison. No file is edited.
import { execFileSync } from "node:child_process";
const WT = "D:/wt/n1-build";
const git = (...a) => execFileSync("git", ["-C", WT, ...a], { encoding: "buffer", maxBuffer: 256 * 1024 * 1024 });
const gits = (...a) => git(...a).toString("utf8");
const P = "7ff976b46c0d6f2b2a8a6af7614f677164d9a586";
const M = "41ae429aefae4345db0ff7578dc73db5d97c4960";
const BASE = "d9be1ca76ab973c70daa66c7f5312f914088828f";
let bad = 0;
const line = (ok, label, detail) => { if (!ok) bad++; console.log(`${ok ? "PASS" : "FAIL"} ${label}: ${detail}`); };

// a
const parents = gits("rev-list", "--parents", "-n", "1", "HEAD").trim().split(" ").slice(1);
line(parents.length === 2 && parents[0] === P && parents[1] === M, "a: HEAD's parents in order", parents.join(" "));

// b
const strip = (buf) => Buffer.from(buf.toString("utf8").split("\n").filter((l) => !l.startsWith("index ")).join("\n"), "utf8");
const d1 = strip(git("diff", M, "HEAD"));
const d2 = strip(git("diff", BASE, P));
const n1 = gits("diff", "--name-only", M, "HEAD").trim().split("\n");
const n2 = gits("diff", "--name-only", BASE, P).trim().split("\n");
console.log(`merged side: ${d1.length} bytes; ${n1.length} paths:\n  ${n1.join("\n  ")}`);
console.log(`piece side: ${d2.length} bytes; ${n2.length} paths:\n  ${n2.join("\n  ")}`);
line(d1.equals(d2) && n1.length === 6 && n2.length === 6, "b: piece's diff unchanged by the merge", `${d1.length} against ${d2.length} bytes, equal ${d1.equals(d2)}`);

// c
function three(commit, prefix) {
  const ls = gits("show", `${commit}:KNOWN-LIMITATIONS.md`).split("\n");
  const idx = ls.map((l, i) => (l.startsWith(prefix) ? i : -1)).filter((i) => i >= 0);
  return { n: idx.length, lines: idx.length === 1 ? ls.slice(idx[0], idx[0] + 3) : null };
}
for (const [prefix, ref, name] of [["89. ", P, "item 89 against 7ff976b4"], ["31. ", M, "item 31 against 41ae429a"]]) {
  const h = three("HEAD", prefix), r = three(ref, prefix);
  const eq = h.lines !== null && r.lines !== null && h.lines.join("\n") === r.lines.join("\n");
  line(h.n === 1 && r.n === 1 && eq, `c: ${name}`, `heading lines found ${h.n} and ${r.n}; three lines equal ${eq}; bytes ${h.lines ? Buffer.byteLength(h.lines.join("\n")) : "n/a"} and ${r.lines ? Buffer.byteLength(r.lines.join("\n")) : "n/a"}`);
}
console.log(bad === 0 ? "ALL CHECKS PASS" : `${bad} CHECK(S) FAILED`);
process.exit(bad === 0 ? 0 : 1);
```

## Byte check (`w-54-bytecheck-x3.mjs`, unchanged, run once)
```text
item 89 spans 2 lines before its comment; text lines: 1
heading: EQUAL (138 bytes against 138)
text: EQUAL (1467 bytes against 1467)
exit=0
```

## The three checks (each in the foreground from the worktree root; logs `w-61`, `w-62` and `w-63` in D:/wt-data/n1-build/w)
```text
verify-mutation exit=0
  ok   frontends/shell/src/App.recover.test.tsx:643 — js test "N-1's fix: when the other open is refused, the project's Recover can be clicked again"
verify:mutation PASS — all 4 new test(s) have a recorded mutation naming them.
```
That ran with `--base 41ae429aefae4345db0ff7578dc73db5d97c4960 --head HEAD`.
```text
verify:cites PASS — every rooted (in-tree) path:line reference across 6212 file(s) resolves. (325 loose reference(s) advised above.)
verify-cites exit=0
```
```text
verify:test-claims PASS — all 1388 claimed test(s) across 397 file(s) exist or are planned, superseded or withdrawn (15 planned, 67 superseded, 17 withdrawn, advisory).
verify-test-claims exit=0
```

## Step 4: publish
The push was its own call, `7ff976b46..512de8fcf`. Then `git ls-remote origin` for the branch printed `512de8fcf1701aabfe88754dc9f0faeac56463c7	refs/heads/cut/n1-fix-a-recover-reply-is-applied-only-to-the-project-it-was-asked-for`, the same as HEAD. The porcelain is empty and both floors held after the run. I did not touch the pull request.

Disclosures: I edited no file in this step, and git alone made the merge. I ran no build, test or app launch, so there were no holds and no processes of mine left over. The `verify-test-claims` and `verify-cites` advisory lines before the last lines are about files outside this piece.

REPORT PATH: state/consults/gates/2026-12-21-n1-fix-a-recover-reply-is-applied-only-to-the-project-it-was-asked-for-build-worker-report-6.md

No call was refused.

---

The custodian's note, not the worker's words: one line of this report is masked. The worker quoted the merge commit's sign-off line whole, with a name and an address; the custodian put `<user>` in their place, as this repository is public. Nothing else differs from the report as it arrived. The branch's head on the remote was read by git ls-remote at filing and equals the head this report gives; its parents are 7ff976b4 and 41ae429a, in that order, and the merge base of the two is d9be1ca7. By the custodian's own comparison, with every line beginning `index ` left out, the diff from 41ae429a to the merge equals the diff from d9be1ca7 to 7ff976b4, and the diff from 7ff976b4 to the merge equals the diff from d9be1ca7 to 41ae429a: neither side's change was altered by the merge. By the facts script, the worker is claude-sonnet-5-5 alone, and every call of the worker into the main checkout, over its six rounds, was a Bash call whose working folder was the main checkout. The main-in follows the standing rule of ADV-2026-12-12-25 item 8: main had changed `KNOWN-LIMITATIONS.md`, one of the piece's paths, since the merge base. The reviewer's narrow read of the merge follows.
