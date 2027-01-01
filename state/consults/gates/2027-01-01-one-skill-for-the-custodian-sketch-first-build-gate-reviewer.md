VERDICT: PASS WITH NOTES - sketch-first, pull request 560 at da0efb4c9, build gate, reviewer: bytes as in the form yes; diff three files and 394 lines yes; test 6 of 6; changes red 9 of 16; a gap worse than told none, but three that the form does not tell; section 8 met none; blocking findings 0, of them wording alone 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

REPORT PATH: state/consults/gates/2027-01-01-one-skill-for-the-custodian-sketch-first-build-gate-reviewer.md

In "section 8 met none", "met" means that no point that blocks on sight has occurred.

## The eleven answers

**1. The bytes (seen).** At the head, sizes and hashes of all three files equal section 2.1. Against the merge base: 66, 236 and 92 lines added, 394 in all, none removed. Three files, all new, mode 100644, nothing beside them. One commit, with one sign-off line and one model in its trailer, and no address in its text.

**2. The test (seen).** Six of six, once, on copies of the files as git holds them.

**3. The changes (seen).** Each alone, in copies.
- Ten of the twenty. M-1, M-2, M-4, M-7, M-8, M-12, M-13 and M-17 are red, each in the test that section 4 names. M-19 and M-20 are green, as it says.
- Six of mine, new. One is red, in T-1: the base's files are not written for the run at the base.
- Five of mine are green: a run with problems ends with code 0; a sketch that changes nothing is taken; a missing key is taken; the sheet is not written to the file after `--out`; the exact mutations are left out of the sheet.
- `base` with a dash in front, tried with three values: each ends with exit 2, and no file is made or changed.

**4. A dependency (seen): none.** Nor is a lockfile, hook, setting or workflow changed. The script and the test import only Node's own modules, and the test the script.

**5. The permission line (by reading).** It gives what section 2.4 tells, and no more. What is new is its place: every checkout that holds this commit has the page, so a session there can load it by itself. Section 2.4 says both, that a session can load a page by itself and that the path is relative.

**6. The gaps.** The eleven are told rightly at these bytes. They are the bytes I ran at the form gate, and the form on main holds both pairs of my second read. **Three are not told** (N1). I missed them at the form gate.
- **New texts are left out of the sheet (seen).** A new button label of two words, a new message of two words, and a sentence on a line of its own in a `.tsx` file were not listed. Nor were texts in `.html` and `.json`. An old text of two words that a document still held was not named either. The page's step 6 sends new texts to the human's sight, so an author who trusts the list would leave these out.
- **A branch that a started program makes is not seen (seen).** The sketch stood on a branch at the end, with no problem and exit 0. The script looks for a branch only at the start.
- **A filed sheet can turn the cite check red.** An error text with a file and a line number stood in the sheet (seen). `verify-cites.mjs` reads every tracked `.md` file (by reading), and the line may not exist on main.

**7. The test owed.** The command itself: its exit codes 0, 1 and 2, and the file after `--out`. All six tests call `facts` and none calls `main`. It need not come before the five pieces: the sheet names its problems in words, and the custodian reads it. It belongs on the page after the fifth piece, with those I named at the form gate.

**8. What stands beside the files (by reading, but for the checks).**
- The governance workflow runs every `*.test.mjs` under scripts/plan, so the new test runs in CI. That job passed at this head. The workflow's statement that no dependency is added there stays true.
- It does not watch `.claude/skills`. A later change to the page alone starts no governance run. ADV-2026-12-31-86 item 7 already holds that for the human.
- `light-batch.mjs` keeps everything under `.claude/` and the checking scripts out of the light lane. That fits these three.
- `moved-map.mjs` knows `.claude` as a top folder. `verify-quotes.mjs` reads the agents' pages and not the skills' pages.
- I found no count of the scripts or the skills that is now wrong. scripts/plan/README.md does not name this script, and it does not name `records.mjs` or `light-batch.mjs` either.
- `governance/AUTONOMY.md` names no skill.

**9. The pull request's text.** No sentence is untrue. Two things:
- It says that no setting changes, and does not say that the page carries a permission line (N2).
- Its first paragraph is true now and must go when the draft ends.

**10. Section 8 and the predictions.**
- Lines 1 to 5: none has occurred. Line 5 is by reading; in my runs the script wrote nothing else.
- Line 6: none that I can see. CI ran the test file, which the form orders. Whether a session loaded the page I cannot know.
- Line 7: none. The approval was filed before the commit.
- Prediction 1: on Linux the job passed, and I did not see the count of tests. On Windows, the whole command: **not yet seen**.
- Prediction 2: held. I saw five green and one red at the form gate.
- Prediction 3: held.

**11. Posture.**
- (a) docs/09: the pull request changes nothing in what the app exposes, grants or trusts.
- (b) ADR-019, ADR-020: it changes nothing in how the data plane admits a consumer.
- (c) It changes nothing in what the page of the app may call.

What the skill's own page lets a session do is exactly as wide as item 3 of human-22.md accepts for the five pieces: any program that the file names, with no question. It is neither wider nor narrower.

## Findings

None blocks. None widens what runs unasked, and the page is used only after the merge. Both are to be in place before the merge. No file changes.

**N1. Gaps that the form does not tell.** The form is append-only, so this is an amendment.
OLD: None. Append only.
NEW: Append only.

### Amendment 1: three more gaps, after a result was seen

The reviewer's build gate saw these. No file changes. They are read before each use as those of section 2.5.

12. **The sheet's list of new texts is not whole.** It holds only texts of three words or more that stand in quotes or between two tags on one line of a `.rs`, `.ts`, `.tsx`, `.js` or `.mjs` file. A label of one or two words, a text on a line of its own, and every text in `.html`, `.json` or another file are left out, also where the list says "None.". The same holds for an old text that still stands elsewhere. By hand: the author takes the new and the changed texts from the sketch's diff and not from the list.
13. The script looks for a branch only at its start. A branch that a started program makes gives no line. By hand: before the worktree is removed, the custodian reads that it is on no branch.
14. An error in the sheet can hold a file with a line number. `verify-cites.mjs` reads every tracked `.md` file, and that line may not exist on main. By hand: the custodian runs that check on the sheet before the commit that files it.

Also not tested, beside gap 7: the exit codes of the command, the file after `--out`, a sketch that changes nothing, a missing key, and the list of the exact mutations.

If the custodian would rather leave the line "None. Append only." as it stands, the amendment goes under it.

**N2. The pull request's text. Wording alone.**
OLD: No existing file changes, no dependency comes in, and no rule, gate, hook or setting changes.
NEW: No existing file changes, no dependency comes in, and no rule, gate, hook or setting changes. The page carries one permission line: with the page loaded, a session may run the script with no question, and through it, in effect, any program that the sketch's file names. The human accepted that for the five pieces (ADV-2027-01-01-22, item 3); the rule by hand is in section 2.4 of the form.

If N1 is entered, the sentence on what the script does not see ends "stands in section 2.5 of the form and its first amendment."

## What I did not establish

- The whole command of the script tests on Windows, and the count of tests before and after. The order had me run one file.
- Ten of the twenty changes at this head: M-3, M-5, M-6, M-9, M-10, M-11, M-14, M-15, M-16 and M-18. I saw them red at the form gate on the same bytes.
- Anything of cargo or vitest by a run; what a session with the page loaded is asked; what the Guardian does.
- That `verify-cites.mjs` fails on a filed sheet: by reading only.

**State.** The checkout is clean at da0efb4c9. Nothing of mine runs. My copies, scripts, repositories and logs are in the gate's folder `r`.

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
