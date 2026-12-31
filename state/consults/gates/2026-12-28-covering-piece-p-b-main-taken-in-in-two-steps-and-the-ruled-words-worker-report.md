COVERING P-B, MAIN IN AND THE RULED WORDS: head 257ac9452666d91d3fb3b686933ddc340e6380e3; commits 5; main's files equal yes; branch's files kept yes; comment-only yes; cites 0; quotes 0; test claims 0; typecheck 0; tests 974/0; words commits 116 lines; published yes

**Merge commits and comparisons** (merge base b88cc0939e7b4c249d25e55308f7b49c285687fb)
- Abort first: afterwards HEAD was 82ac49b3fd410454d32e8b2d3887a4fb6fc03bcf, on cut/covering-unplaced-rows, status empty.
- First: 499589364e5aa9ee0458729996e4e45d31ab782e (main 4e023913a). Branch files 111 before and after, same list, 0 differing from 82ac49b3f. Main files 849, 0 differing. No path on both sides; nothing unstaged.
- Second: d6a38c623703d9568db0777ee3d458c822d22f2f (main 47bc22f073c652e1ebfb1de013283708ba53e972). Branch files 111, same list, 0 differing from 82ac49b3f. Main files 1289 against the merge base, 0 differing. No path on both sides; nothing unstaged.
- The hook passed all five commits.

**Numstat**
- 499589364: 849 files, +33370, -107 (against first parent, totals only).
- d6a38c623: 448 files, +4294, -53 (the same).
- 9e60ca49246fe5bc85323ce1f81a1373cddfb04f: KNOWN-LIMITATIONS.md 16/13; docs/README.md 1/1; ADR-028 8/0; ADR-038 4/0; MANUAL-WALKTHROUGH.md 1/1; frontends/shell/RESULTS.md 17/2; kernel/README.md 10/5.
- 011a8d356245eb88e7fe63e3a4414474fb193329: KNOWN-LIMITATIONS.md 4/2.
- 257ac9452: console.mjs 1/1; tileGridConstants.ts 1/1; candidateArmSession.ts 8/6; residencyStatus.ts 5/3; types.ts 1/1; tileViewportStreamManager.ts 2/1.

**Appended records:** each ADR file equals its old content, a blank line, the ruled text and one line break (checked by script).

**Step 3c, ADR-028.** A note stands under each date and is the one described, so nothing was corrected.
- 2026-12-27: the note on a tile cut at the render budget, with that heading ending; it compares the protected tiles' sum, and its reopen condition has the budget-sentence clause.
- 2026-12-24: the note on a failed first look.
- 2026-12-25: the note on the cause of a failed load.
- "This note" is the 2026-12-22 note on unplaced rows, at the end of the file. The quoted sentence matches it.

**Step 6 (listed, nothing changed)**
1. ADR-038's appended note: "The two sentences of the status line that begin ..." Only one sentence of the Status line begins so. The other one's two claims are stated again as still holding.
2. docs/README.md, ADR-038 row: "until that piece is merged nothing in the app asks for it" still reads as present; only the added pointer says otherwise.
3. kernel/README.md, admission paragraph: new words say "in that moment this class can refuse"; further on, "puts the residual refusal back in reach" reads as if it were now out of reach.
4. KNOWN-LIMITATIONS item 31: "Nothing is skipped and no row is counted as unread" stands, and the new last sentence excepts from it and says "It counts the row".
5. Item 56: "so up to four" is followed by "the map has one more stream". The new sentence also repeats item 127's sentence on the four connections.
6. The load paragraph: "The case that can still be refused is item 56's" is followed at once by "there is one more".
7. Item 107: the new sentence follows "Item 31 names the empty Point and the empty LineString", so its "such a row" can read as those two alone. The next sentence's "such a row" now comes after the exception.
8. frontends/shell/RESULTS.md: "On P they are above the target at the base as at the head" leans on a base cell that only "Two further readings" gives, and that part says the same again. "Against docs/08" says no base cell stands beside it "in this series".
9. Same section: "No other panic line" leans on the interrupt lines having been called panic lines, and they were not.
10. residencyStatus.ts, the hasCoveringFailure comment: after the new cause, "failedCoveringTerminals set, recorded by ... onTerminal callback alone" reads as covering the unplaced-row failure too. The code ORs it in separately.
11. residencyStatus.ts, the `settled` comment: the parenthesis after "at this event's own emission site" explains only the over-budget case, not the new one.
12. candidateArmSession.ts, standingWithinBudgetComplete: the closing "record of whether the complete, \"not loaded\" or failure sentence is standing" leaves out the new over-budget case.
13. candidateArmSession.ts, hasOutstandingWork: "EITHER ... OR" now has a third term.
14. tileViewportStreamManager.ts, notifySessionEnded: the lead still speaks of the first look's sink alone ("a third stream sink"). Its line cite into candidateArmSession.ts (1277-1412) is old.
15. console.mjs: the unchanged line above the new one says the shell's client sends `null` for columns; types.ts says callers pass the projection set.

**Checks**
- verify-cites 0; verify-quotes on the four files 0; verify-test-claims 0. None failed, so no line-shift finding.
- `git diff --check 82ac49b3f HEAD` exit 2: three trailing-whitespace lines in one main file, state/consults/gates/2026-12-27-covering-piece-p-b-the-short-trial-on-ba-a-second-time-lines-of-the-logs.md. The same output comes from main alone (b88cc0939 to 47bc22f07), and the words commits (d6a38c623 to HEAD) give 0. Left.
- Shared hold: machine files as on record, floor held, released. typecheck 0; vitest on the four folders 57 files, 974 passed, 0 failed.
- Comment check: TypeScript 5.6.3 scanner, six files, code tokens equal and every changed line inside a comment.

**Pre-gate self-check:** callers named in the new comments were checked by grep (only candidateArmSession.ts passes `true` to viewportQuery). No user-facing app message or test changed.

**State:** status empty; 82ac49b3f..257ac9452 pushed without force; the pull request untouched.

**Departures**
- Five commits, not four, because main came in as two merges.
- The step 7 checks first passed 180 s and moved to the background, with their exit codes in the task output, which I did not read. I ran the four checks again from a script that logs the codes.
- Merge numstats are given as totals.

Observed model: Sonnet 5.6 (claude-sonnet-5-6), no override known. No context handoff; one mid-task message from the custodian.

REPORT PATH: state/consults/gates/2026-12-28-covering-piece-p-b-main-taken-in-in-two-steps-and-the-ruled-words-worker-report.md

Refusals: none in this run; the first run's one refusal, from git commit's hook, was in whole "aborted" / "error: commit refused -- the profile-path scan aborted."

---

*Filed by the custodian on 2026-12-28, ledger 1228m, whole, as the worker gave it (sha256 of the text above (6476 bytes, sha256 6724c0b9d714f453869b9c307d0e9b0ccede9c1c0d6a39734189a687a5a74160)).*
