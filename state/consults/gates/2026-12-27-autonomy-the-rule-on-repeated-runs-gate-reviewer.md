VERDICT: PASS WITH NOTES — the rule on repeated runs in AUTONOMY at 1cf243bf4, reviewer: files 1 of 1, lines 4 plus 3 of 10; places equal 4 of 4; the human's sentence equal yes; places that say otherwise 0; citations by line moved 0; blocking findings 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: cut/autonomy-the-rule-on-repeated-runs @ 1cf243bf4d8e0411971ff7b238ddecec89ac32b4, against its parent 20d18dce924449383e5b95fadeef71635142f610.

Correctness: closed. Evidence: closed. Documentation: one finding on the form's own words (D1). Two notes for the advisor (A1, A2). None blocks.

## The six answers

**1. Is every line the base's, but for the four places? Yes.**
- `prove.mjs` takes the seven fences from the form as committed and applies them to BASE's file. The result equals HEAD's file byte for byte.
- Each OLD stood once at BASE. Each new text stands once at HEAD and nowhere at BASE.
- Two tampered controls differ: one changed letter in the quoted sentence, and one added space outside the four places.
- Numstat is 4 added and 3 removed, 7 of 10, in one file. Three lines of section 40 change in place, and one is added at the end.
- The form is the same at BASE and HEAD.

**2. Is the sentence the human's, and does nothing around it change it? Yes to both.**
- The sentence is 320 bytes. It stands byte for byte in the draft that the human approved, ADV-2026-12-27-09, item 2 (`state/consults/`).
- It is not in the filed approval, which holds only the two approval lines (D1).
- It also stands byte for byte in the human's own directive of 2026-11-16, item 2. So "in the human's own words" is true at the source too.
- W1's lead calls it a standing rule. The approved item 2 says the same.
- W2's addition names the right text and item. It says who worded the bullet and adds no condition.

**3. Do W3 and W4 go beyond the two notes? No.** Both equal the fences of N1 and N2 byte for byte, and ADV-2026-12-27-31 item 1 rules them.
- **W3, full today and no longer full: yes, as N1 intends.** Example: a routine fix in one module, in code that a stated guarantee covers, where the guarantee stays as it is. Read literally, today's (ii) makes it full. With W3 it falls under (iii), the five-line form and the reviewer alone.
- **W3, the other way round: none found.** A change to a stated guarantee was already inside the old words.
- **W3 against its source:** the list of ADV-2026-11-16-06 item 2 (a), which section 40 carries on, names no guarantee at all. So (ii) stays wider than its source. The matters named beside it (wire, CRS, concurrency, cancellation, undo, security, persistence) still make a piece full by themselves. "In doubt, a piece is full" stays. See A1 for one edge.
- **W4:** no agent's model changes. "In particular:" is how ADV-2026-11-18-02 item 2 opens the same list. The four grounds and the list are untouched.

**4. Does another place of AUTONOMY say something against (vii)? No.** Five places could be read so by someone in a hurry:
- **Section 22, carrying verdicts forward.** It lets a verdict stand at a later revision after a semantic check, while (vii) speaks of the exact commit. They cover different things: section 22 is about verdicts, (vii) about a run that a reviewer reuses. Both hold together.
- **Section 11 and "CI is the full run for each commit".** Section 11 says that `product-ci-shell.yml` has a `paths` filter, so some commits get no shell run. The rule says where the full run belongs, not that every workflow starts each time. See A2.
- **Section 15, the drill.** It has a full suite on the laptop, from a clean clone. That is one exercise done once, not a piece's run.
- **Section 15a, the junction of `target/` and the copy of the fixture on D.** One path could look like one shared build folder. The section describes where the folders live and does not tell two workers to share one.
- **Section 33, Part B, item 2.** It says how heavy runs are held and briefed. It asks for no full suite before the final candidate.

These agree outright: section 40 (v), one series report at the final candidate; section 14, one mutation for each new test, which is a focused run; section 33, Part B, item 3, which files a failing log before any re-run.

**5. Does any citation by line now point at other text? No.**
- `cites.mjs` reads every tracked file at both commits: 1496 matches in 406 files, the same set at BASE and HEAD. The patterns are wide and also catch some lines of other files.
- For none of them does the cited text differ between BASE and HEAD.
- Three matches lie at or past the changed lines. Their numbers, 1468 to 1471 and 1907, are beyond the end of AUTONOMY, so they cannot be lines of it.
- No line above the end moved. The only new line is the last.

**6. The three posture sentences.**
- (a) docs/09: changes nothing.
- (b) How the data plane admits a consumer: changes nothing.
- (c) What the page may call: changes nothing.

## The checks

| Check | Exit | Result |
|---|---|---|
| `verify-cites`, AUTONOMY alone | 0 | PASS over 1 file |
| `verify-test-claims` | 0 | PASS, 1506 claims |
| `forms-layout` | 0 | PASS, 412 forms |
| `verify-quotes`, HEAD | 1 | two quotes not found, in Appendices A2 and A |
| `verify-quotes`, BASE | 1 | the same two, compared byte for byte, and no other |

Two earlier tries at BASE's quotes ended 0 and count for nothing. The first read a copy outside the tree, which finds its own quotes in the tracked file. The second ran from the wrong working folder. The valid run used a local copy of the repository at BASE, inside my folder.

## Findings

**D1. Documentation, does not block. The form, "The checks, the gate and the claims", first bullet.**
- It says the sentence stands byte for byte in the filed approval. It stands in the draft that the approval approves.
- The form is append-only, so the closing amendment carries the correction. Whole words for it: "The sentence in quotation marks stands byte for byte in item 2 of the draft ADV-2026-12-27-09, which the filed approval approves, and in item 2 of the human's directive of 2026-11-16; the approval itself does not repeat it."
- AUTONOMY's own words need no change for this.

**A1. For the advisor, does not block. Section 40 (ii), W3.**
- "a change to a stated guarantee or invariant" leaves open a piece that states a guarantee for the first time, because nothing stated is being changed. "In doubt, a piece is full" catches it today, so nothing is let out with certainty.
- N1 did not name this edge. The words were mine, and they are laid as ruled.
- If the advisor wants it plain, the whole phrase would be: "a change to a stated guarantee or invariant, or a new one; what". This can wait for the next docs piece.

**A2. For the advisor, does not block. The human's sentence, "CI is the full run for each commit".**
- The Rust and shell workflows start only for the paths they list. A commit outside those paths gets no such run.
- I propose no change: the sentence is the human's. A reviewer who relies on CI for a commit should check that the run exists.

## Read and run

- **Whole:** the diff and the commit message; the form; the human's approval; the draft ADV-2026-12-27-09; ADV-2026-12-27-27 and ADV-2026-12-27-31; the narrow read; the human's directive of 2026-11-16; AUTONOMY sections 21, 22, 25, 36, 37, 39 and 40, and section 33 Part B.
- **In part:** AUTONOMY sections 0 to 2, 6a, 7 to 15a, 33 Part A and 38, with a search of the whole file for runs, suites, build folders and test data; ADV-2026-11-16-06; ADV-2026-11-18-02 item 2; the filed ADV-2026-12-18-42; the piece's PLAN node; the trigger lines of the workflows.
- **Not read:** the pull request, its body and its CI (no network).
- **Mine, in D:/wt-data/vii-1227/r:** `prove.mjs`, `cites.mjs`, the logs, and `b`, the local copy of the repository at BASE, which can be removed. The checkout is unchanged, with a clean status at the end. Nothing of mine still runs. `floor.sh` gave exit 0 first and last.

REPORT PATH: state/consults/gates/2026-12-27-autonomy-the-rule-on-repeated-runs-gate-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged, (8124 bytes, sha256 9c39834e522d825387511d2200114bafe3baf77256479dc13b40a4be99c047ad).*
