VERDICT 542: PASS WITH NOTES, blocking findings 0; VERDICT 543: PASS WITH NOTES, blocking findings 0 (542 is cut/the-rotations-belong-to-the-ledgers-round @ 2a2a7b6ec432250703c5107dc9fcbe8b57d80c3a; 543 is cut/the-bug-report-form-says-what-the-apps-wording-can-hold @ 48690455256245dcd38df65e1146dd282fd355da)

REPORT PATH: state/consults/gates/2026-12-31-three-notes-in-autonomy-and-one-field-of-the-bug-report-form-build-gates-reviewer.md

| | Correctness | Evidence | Documentation |
|---|---|---|---|
| 542 | PASS | PASS | nothing that must be fixed before the merge; one optional clarification (N1) |
| 543 | PASS | PASS | nothing that must be fixed before the merge; one optional addition (N3) |

Both worktrees were at the named heads and clean, at the start and at the end. **One CI run of 542 was still pending when I looked (answer 10).**

# 542, the three notes in AUTONOMY

**1. The words and the place: hold, by my own script.**
- The three notes equal the trial report's word for word. The one difference is "each week" for "each Monday" in the note of section 33, and those words stood there exactly once.
- Each note stands at the end of its line: section 33 (ii), section 34 (iii), section 35 (iii). The line count is unchanged and exactly three lines differ.
- With the notes taken out, the file equals main's at 3cf8fa0dd byte for byte. There is no carriage return.

**2. Each clause against the rule and the script.**

Section 33:

| Clause | Finding |
|---|---|
| The step also belongs to the ledger's round | True. "Also" leaves the human's words standing, which put the script at the start of a session. It takes nothing from the step. |
| Before the first records commit of each week | True, and it fits the human's rule on Monday. `isDue` in rotate-cut-state.mjs compares the newest archive with this week's Monday, 00:00 UTC. A Monday with no records commit leaves the script due on Tuesday, and the note then brings the run. "Each Monday" would have missed it. When the week starts is not said (N1). |
| Before any other records commit while over 150 KB | True. The script's limit is 153,600 bytes, strictly over, read from HEAD. On a clean tree that is the file itself. |
| Run while the tree is clean; it then says whether it is due | True, given the step's own condition that main is level with origin. Off main, not level, or with a tracked change, it refuses with exit 2. Untracked filings do not hinder it. |
| The two conditions are unchanged | True. No script changed. |
| No hook runs the script | True. `.claude/settings.json` names none of the three, and neither does any workflow. |

Section 34 (iii):

| Clause | Finding |
|---|---|
| Once the missed rotation is done | True, and it can be checked: the newest archive of that list is of 2026-10-20. Before then the session-start step holds unchanged. The date and the round of the missed rotation stand only in ADV-2026-12-31-48 item 5, which the note names (N2). |
| Before the first records commit of each month, with `--dry-run`, clean tree | True and runnable. The dry run makes the same three refusals: a tracked change, HEAD not level, a file not the one on origin/main. |
| The rest of this step applies | True. The obligation rows, the four checks on both trees and exit 3 all stay ordered. If a row needs a records commit first, that is no contradiction: only the dry run must come before the first one. |
| Conditions unchanged, the one on 150 KB included | True. A list that passes the size in mid-month is met only at a session's start. ADV-2026-12-31-74 item 3 accepts that. |

Section 35 (iii):

| Clause | Finding |
|---|---|
| After the two scripts, with their commits pushed | True and needed. This script refuses unless HEAD equals its upstream and PLAN.yaml equals origin/main's. |
| `--dry-run` says whether it is due, and (iv) applies | True. It says "not due", "nothing to move", or prints the rows. (iv) is what must happen before the real run. |
| The condition is unchanged | True, and singular is right: this script has no size condition. |

**The order in a first round of both the month and the week works:**
1. The ledger's script, its commit, push, then the flush commit and push.
2. The list's dry run, rows, real run, checks, commit and push.
3. The summaries' dry run, then the same.

Only the note of section 35 speaks of pushed commits. For section 34 the order comes from the step's own opening words, and the script refuses if the push was forgotten. No wrong order can write anything. Running at a session's start and again in the round is harmless, because the second run says "not due".

**3. What one custodian would do, reading only sections 33 to 35.** I ran the scripts' own `isDue` for these moments with today's archives and sizes.

*Friday 2027-01-01*
1. Ledger: this week's first records commit is past, and the last rotation was today. The ledger was 26,154 bytes at main, so no run is asked. A run would say "not due". If the file passes 150 KB, they run it first.
2. The two monthly scripts, if the missed rotations are not done: the two notes are not yet in force. A session that starts that day still meets the old step, and both are due. In a running session the text orders nothing. The custodian must open ADV-2026-12-31-48 to learn "by 2027-01-04" and "a round of its own". This is the one real choice left.
3. If a missed rotation was done on 31 December (UTC), its note is in force and the script is due again on Friday. That is a second rotation within a day, and it is what the human's rule for the first of the month says.

*Monday 2027-01-04*
1. Before the first records commit, on a clean tree level with origin, they run the ledger's script. It is due. Then the rotation commit, push, flush commit and push.
2. If the missed rotations were done between 1 and 4 January, they count for January too, and both scripts say "not due" until 1 February.
3. If they are not done, they are owed that day by the ruling, each in a round of its own. The text of the sections alone does not say so.

They would do the right thing on both days, given that they follow the reference in the note.

# 543, one field of the bug-report form

**4. The words: hold, by my own script.**
- The new file equals main's with the one old line replaced by the report's block, character for character.
- A YAML parser reads both files and finds one difference: the description of "What happened vs. what you expected". The new value begins with the whole old value.
- It is folded as the next field's is. Both end in one newline.

**5. Each clause against the app: all true.**

| Clause | One place where it reaches the screen |
|---|---|
| Full path of a file, with the account's name | `LayersRow` in `frontends/shell/src/layout/regionParts.tsx` shows `path_display`. Also the unreadable-file refusal in `engine/src/dataset.rs`, through `RefusalBlock` in `AdmissionPanel.tsx`. |
| Names of columns | The unusable-identity refusal in `engine/src/error.rs`, and the text for a column read under another name in `engine/src/predicate.rs`, shown by `FilterPanel.tsx`. |
| Values from the data | The negative id in `engine/src/dataset.rs`, and the four bounds in `convict_or_record` in the same file. |
| Text you typed | The unknown-column text in `engine/src/predicate.rs`, and the "Applied:" line in `FilterPanel.tsx`. |
| This issue is public | True of the repository, by CLAUDE.md. |

**A further kind: the full path of a folder (N3).** `PublishPanel.tsx` shows the finished bundle's path. The refusal `project_folder_holds_project` in `protocol/skp/src/v0/error.rs` holds the folder's path. Both can carry the account's name. The field's list is therefore true but not complete. Its last sentence covers it in general terms.

I searched for the session token, the machine's name and the account's name on its own. I found none that ordinary use puts on the screen.

**6. Agreement and plainness.**
- The field names the same four kinds as the session-log field and item 133: path with account name, column names, values, typed text. None promises less than another.
- The log field adds an example (coordinates) and "read the lines", which suits a paste. Item 133 adds the session token, which concerns the log only.
- The text is plain to a stranger. "Your account" could for a moment be read as the GitHub account, but the words on the path settle it, and the next field says it the same way.

# Both

**7. The forms.**
- **Class: right for both.** AUTONOMY section 40 (iii) covers wording of documents outside the light lane. The light lane's list shuts AUTONOMY out by name, so the five-line form is the right one for 542. Neither piece touches anything in 40 (ii): 543 is advice to a reporter, not a redaction mechanism or a permission. ADV-2026-12-31-74 items 4 and 6 rule the class too.
- **Scope: right.** 542 is one file and 6 changed lines of at most 6. 543 is one file and 6 of at most 8.
- **Out-of-scope lines: true.** No category of section 21a is touched.
- **No test owed: right for both.** One hook test reads AUTONOMY, but only three headings' text, not these lines. I found no program that reads the bug-report form by name. The general scans of CI read it like any text.
- **Committed before the change: yes in the history.** Each form is the first of two commits. The two commits of each piece lie two or three seconds apart, so the times prove the order and no more.

**8. Security posture.**

542:
- docs/09: changes nothing.
- How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.
- What the page of the app may call: changes nothing.

543:
- docs/09: changes nothing.
- How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.
- What the page of the app may call: changes nothing.

**9. Commit messages.** Each of the four has one sign-off line, one trailer that names a model and one session line. No other line holds an address.

**10. CI, one reading for each pull request.**
- **542 at its head: not complete when I read it.** Seven runs passed: every commit is signed off; no profile path in the range; cfg boundary (twice); ported-notices (twice); and one "test · verify:plan · queue/site drift". The second run of that last name was still pending. I had one call, so I did not see its end. It must be green before the merge.
- **543 at its head: all eight passed.** They are the same names, the last three twice each.
- No Rust, shell or viewer run is listed, since the paths of these two pieces do not ask for one.

**The two bodies.** Each sentence is true as far as I could test it. The counts of lines, the unchanged first sentence, the form before the change and the parser's result all hold. 543's body says itself that GitHub's own parser is untested.

# Notes

**N1 (542, optional, for the advisor).** The notes of sections 33 and 34 do not say when a week or a month begins. The scripts count from Monday and from the first, both at 00:00 UTC. The machine's clock is an hour ahead of UTC in winter and two in summer. A records commit just after local midnight on a Monday would then count as the week's first. The script would say "not due", and nothing later in that week would bring a run until a session's start or 150 KB. By `isDue`, 23:30 UTC on Sunday is not due and 00:30 UTC on Monday is. A custodian who takes every time from `date -u` does not meet this. Section 35's own line already names 00:00Z.

Words, if wanted. For section 33, in place of "Before the first records commit of each week, and":
```
Before the first records commit of each week, counted from Monday at 00:00 UTC, and
```
For section 34, in place of "Before the first records commit of each month, while":
```
Before the first records commit of each month, counted from its first day at 00:00 UTC, while
```
I tried both against the code: `isDue` in each script builds exactly that moment with `Date.UTC`. Both agree with the human's words on Monday and on the first of each month, and neither changes a condition. The merge need not wait for them.

**N2 (542, no change asked).** Until each missed rotation is done, its date and its place in a round of its own stand only in ADV-2026-12-31-48 item 5. The custodian should have it as an owed item for 2027-01-04, since sections 34 and 35 do not state the date.

**N3 (543, optional, for the advisor).** The path of a folder is not named. Words, in place of "the full path of a file, with the name of your account in it":
```
the full path of a file or folder, with the name of your account in it
```
I tried them: a file's path by `LayersRow`, a folder's path by the two places in answer 5. The session-log field and item 133 say "file" only. I did not read whether the log gets a folder's path, so this would be a change to this field alone. The merge need not wait for it.

# What I did not establish
- The end of the pending run of 542.
- Whether GitHub's parser for issue forms accepts the file.
- Any screen text by running the app; all are read from the code.
- The checks for cites and quotes. By the brief the custodian runs them.
- The three scripts were not run. I ran only their exported `isDue` with set dates.
- Whether ADV-2026-12-31-48 is already filed in the repository, where a later reader of the note would look for it.

# Files read
- In D:/wt/rotnotes-1231:
  - governance/AUTONOMY.md (sections 21, 22, 33 to 35, 39 and 40)
  - the three rotation scripts, and parts of README.md, in scripts/plan
  - part of scripts/hooks/hooks.test.mjs
  - .claude/settings.json (by count) and the triggers of the workflows
  - governance/forms/root/LIGHT-LANE-STANDING-FORM.md
  - the head of state/CUT-STATE.md
  - the piece's form
- In D:/wt/bugfield-1231:
  - .github/ISSUE_TEMPLATE/bug-report.yml and config.yml
  - KNOWN-LIMITATIONS.md (items 130 and 133)
  - parts of engine/src/dataset.rs, error.rs and predicate.rs
  - parts of kernel/src/skp.rs, kernel/src/project/mod.rs and protocol/skp/src/v0/error.rs
  - parts of frontends/shell/src: the refusal block, error banner, origin state, and the filter, publish and layout parts
  - part of frontends/shell/src-tauri/src/lib.rs
  - lines found by search in docs/09, ADR-019 and ADR-020
  - the piece's form
- In D:/wt-data/two-notes-1231/in: all four files.
- My scripts are D:/wt-data/two-notes-1231/r/gate-compare.mjs and gate-yaml.py in the same folder, with the two YAML copies they compare.

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
