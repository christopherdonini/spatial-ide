VERDICT: PASS WITH NOTES — three lines for the worker at 11c6d086b, reviewer: blocking findings 0

cut/three-lines-for-the-worker @ 11c6d086b5bb05bfbc485533e3424b216e1edda2

REPORT PATH: state/consults/gates/2026-12-31-three-lines-for-the-worker-build-gate-reviewer.md

Correctness: no finding. Evidence: no finding. Documentation: one finding (D1), to be fixed before the merge, with no re-gate. When I read CI, one check at the head was still running; the merge needs its end (answer 7).

**D1 (Documentation, must-fix before the merge). A clause of the form is not true.**
- In its Tests+mutation line, the form gives as the reason for no test that "no program reads the text". Programs do read the file:
  - scripts/plan/verify-quotes.mjs takes every page under .claude/agents into its scan for hash references, and into the text it looks quotations up in.
  - scripts/plan/verify-cites.mjs scans every tracked Markdown file.
  - .github/workflows/governance-ci.yml starts on a change to any agent page.
- The conclusion, that no test is owed, stays right.
- These are not the human's words, so the worker applies the replacement below. The form was committed before the change, so I suggest one line added at its end, not an edit of the line. The PR body lists it.
- Replacement words: "Correction to the Tests+mutation line: no test is owed, since no program acts on what the three lines say. The checks on references and quotations read the file, and the three lines hold neither."
- Clause check:
  - "No program acts on what the three lines say": my search of the scripts, the tools and CI found only the reads above and one path string in a Guardian test.
  - "The checks … read the file": the two scripts named above.
  - "Hold neither": read in the three lines. They have no path with a line, no hash and no quotation marks.

**1. The words and the place: right.** Shown by my own script, r/bytes.mjs; all its checks were OK.
- The three added lines equal the three lines of part 4 of the received message byte for byte. That file has the hash and size you gave.
- The filed copy in state/directives holds the received message whole.
- The lines stand after the paragraph that starts "Rules:" and before the one on cross-module seams, with one empty line on each side.
- With the three lines and one empty line taken out, the file equals the one on main. It has no carriage return.
- The only other file changed is the form, which is new.

**2. The rest of the page: no clash, and no line made needless.**
- **Scope:** the page says "no improvisation past it"; the third line says "stay inside the form". They agree. The new line adds the duty to say when less would do.
- **Size:** "Write the least code" is bounded by "the whole piece" in the same sentence. The page has no size rule of its own. Lines 2 and 3 read together as: build what the form names, and report where less would do.
- **Tests:** the second line says tests are never left out. That agrees with the end-to-end test for a seam and with the self-check that each test reaches its assertion. Nothing in the three lines lets a test be left out.
- **Seams:** looking first in this repository does not replace reading the other side's code or the caller search. Both stay needed.
- **Report:** the Report format paragraph has a limit of about 20 lines and does not name the two new statements (what was found; less would do). The self-check paragraph already adds items the same way, so this is no contradiction. It only makes a tight limit tighter. No change is asked.

**3. Who reads the page: the form is right about worker-high.**
- .claude/agents/worker-high.md says its instructions are the body of worker.md, to be read first and followed as if written there. It adds no rule and removes none, so its file can stay.
- No check, test or script that I found quotes or counts the page's lines. The checks that read the file are in D1. The baseline of the quote check has no entry for an agent page.
- Some filed consults cite the page by line number without a commit. Cites below the insertion now point four lines off. These are dated records and the file only grew, so such a cite still falls inside it.
- governance/AI_DEVELOPMENT.md describes the worker's role without quoting these lines, and stays true.

**4. The form.**
- **Class: right.** Section 40 (iii) does not name agent pages. This is a change of words alone, the nearest case is its docs wording, and nothing in (ii) applies. The PLAN node also names the reviewer's gate. I do not move it to the full form.
- **Scope: right.** Four changed lines, within the six.
- **No test owed: right**, but its reason is not (D1).
- **Out-of-scope line: true.** It touches no ADR, security, wire or guarantee, and no dependency.
- **Order: right.** The form is alone in the first commit, and the change is in the second, its child.

**5. Security posture.**
- docs/09: changes nothing.
- How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.
- What the page of the app may call: changes nothing.
- The piece neither widens nor narrows what an agent may do: the tools, model and effort in the page's header are unchanged, and the lines only add duties of looking and reporting.

**6. The commit messages.** By count, each of the two commits has one sign-off line, one co-author trailer and one model named in it. No other line holds an email address.

**7. CI, as `gh pr checks 538` gave it in my one call.** The full run exists at the head, but one check had not ended.

| Check | Ends |
|---|---|
| every commit is signed off | pass |
| ported-notices | pass, pass |
| cfg boundary (PORTABILITY R2) | pass, pass |
| no profile path in the range | pass |
| test · verify:plan · queue/site drift | pass in one run (52994986773), **pending** in the other (52997470731) |

**The PR body:** I read each sentence as a claim and found none untrue. It does not repeat the clause of D1. "FAIL in all: none" agrees with this gate; I did not read the gate log for it.

**Runs of mine**
- verify-quotes on the two changed files: PASS, 0 hash-reference errors, 0 ruling-cite errors.
- verify-cites on the whole tree: **no result.** It ended with an error of its own, "git blame failed", at a filed gate report of 2026-11-23 on the identity declaration route, which this piece does not touch. I did not run it again. The notice's exit code 0 was that of the last command in my call, not of the check. The same check is a step of the CI job that passed once and was pending once.
- The worktree is unchanged and at the same head after my runs.

**What I did not establish**
- The end of the pending CI run.
- Why git blame failed here.
- How a worker will behave under the new lines; the form's one-week count is for that.
- That no script outside the repository reads the page.

**Files read** (in D:/wt/three-lines-1231 unless said)
- Whole: .claude/agents/worker.md; .claude/agents/worker-high.md; the form; the human's approval of ADV-2026-12-31-39 and the draft it approves; the advisor's rulings 40 and 42; D:/wt-data/three-lines-1231/in/the-humans-message.md.
- In part: governance/AUTONOMY.md (sections 21, 39, 40); governance/AI_DEVELOPMENT.md (the worker mechanics); governance/PLAN.yaml (the node); .github/workflows/governance-ci.yml; scripts/plan/verify-quotes.mjs and its test; verify-cites.mjs; verify-test-claims.mjs.
- By search only: docs/09, ADR-019 and ADR-020.
- My script and log: D:/wt-data/three-lines-1231/r/bytes.mjs and D:/wt-data/three-lines-1231/r/cites.log.

Refusals: no call was refused by a hook or a check.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
