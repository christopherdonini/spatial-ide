*Lead-data's draft of Amendment 74 of `governance/forms/kernel/B2-1C-STEP-3-RECOVERY-OFFER-PREREGISTRATION.md`, PR 370 Part 1 at 9bb5f55729408e67536bf1c8e320b0ab515e67a5 (ADV-2026-12-06-15 item 10). Its dispatch is noted at 2026-12-06T05:23:47Z (date -u, the hold note). Filed by the custodian from the agent final message, received before 2026-12-06T05:34:22Z (date -u, the hold note), with the harness's two-space indent removed (22330 bytes, sha256 664385bcb7d4148cbb922d15f0a9dc74a593bee2722b770e5cde38b7c8dd10e1); the agent wrote no record file. Its run from the facts script (ADV-2026-11-26-02): records from 2026-12-06T05:23:42.326Z to 2026-12-06T05:33:16.903Z, the model claude-opus-5-5 only (119 records); tool_use items Glob 4, Grep 92, Read 58 as the script counts them over the records; the script marks 0 calls that read files of the main checkout. No call refused. Its figures and open points went to the advisor as points a to i of the custodian's message and are answered by ADV-2026-12-06-24 (`state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-24-pr-370-amendment-74-two-figures-as-class-8-five-ceilings-the-architect-drafts-three-doc-pairs-item-11-corrected.md`); nothing of it is applied. It is a draft, not a gate verdict.*

---

DRAFT: READY WITH OPEN POINTS — Amendment 74 of governance/forms/kernel/B2-1C-STEP-3-RECOVERY-OFFER-PREREGISTRATION.md, PR 370 Part 1 at 9bb5f557. All 13 Olds stand exactly once. By the estimate, two group figures are passed (kernel product and shell tests), so those figures go to the advisor before the commit.

I ran no shell, no git and no hash. Every search was the Grep tool. "Verbatim" means copied from the read tool's output. Everything else is paraphrase. Line counts before the round come from filed records. Line counts for the round are my estimates.

## Locator table

Each locator gives: the ruling item, the report, the section heading in that report with the pair's ordinal, the file the pair changes, and whether the Old stands once.

| Id | Ruling item | Report | Section heading, pair ordinal | File it changes | Old once? |
|---|---|---|---|---|---|
| L1 | 2 | architect | "## 1. C2: a project's open after the data moved", pair 1 | `protocol/skp/SKP-V0.md` §13.3, at the head | once |
| L2 | 2 | architect | same section, pair 2 | the form: Amendment 2 item 2 C-5's New text (the §2.3 data-state bullet) | once |
| L3 | 3 | reviewer | "### C3: a list with no entries and `more: true` shows nothing.", pair 1 (code) | `frontends/shell/src/project/RecoveryOffer.tsx`, the component's render | once |
| L4 | 3 | reviewer | same section, pair 2 (test) | `frontends/shell/src/project/RecoveryOffer.test.tsx` | once (the two-line Old; its first line also occurs only once) |
| L5 | 4 | reviewer | "### E1: no test above the kernel exercises Recover of a project's record (`opened: null`).", pair 1 | `frontends/shell/src/App.recover.test.tsx`, the file's end | once |
| L6 | 5 | architect | "## 2. E2: a path in a `recover_session` refusal", pair 1 | `protocol/skp/SKP-V0.md` §14.3 | once |
| L7 | 5 | architect | same section, pair 2 (the two-line Old) | `kernel/src/recovery.rs`, module doc | once |
| L8 | 6 | reviewer | "### E3: K-C8 never provokes the refusal that its name and the writer's doc comment describe.", pair 1 | `kernel/src/session_history.rs`, `mod tests`, the file's end | once, at the file's end |
| L9 | 7 | architect | "## 4. D1: SKP-V0 §14.3 "the same judgement as the list's"", pair 1 | `protocol/skp/SKP-V0.md` §14.3, part of a line | once |
| L10 | 7 | architect | same section, pair 2 | the form §2.3, the `recover_session` bullet, part of a line | once |
| L11 | 8 | reviewer | "### D2: the doc comment of `folder_names` states a Windows fact that no test shows.", pair 1 | `kernel/src/recovery.rs`, `folder_names`'s doc | once |
| L12 | 9 | architect | "## 5. F1: Discard's "re-check the listing conditions"", pair 1 | the form: Amendment 4 item 5's `discard_recoverable` New text, part of a line | once |
| L13 | 9 | architect | same section, pair 2 | the form §2.3, the `discard_recoverable` bullet, part of a line | once |

**Not taken:** the reviewer's pair under "### D1: SKP §14.3 step (3) says "the same judgement as the list's", but Recover judges with `at_open` false.". The architect's L9 stands for that line (ruling item 7).

**First 60 characters of each Old.** Each block is verbatim, byte-copied from the report.

L1:
```
- **Listing removes nothing and never opens the data.** `fou
```
L2:
```
the data's state, from metadata alone (OPEN-1 (C)): `std::fs
```
L3 (2 leading spaces):
```
  if (listed === null || listed.entries.length === 0) return
```
L4: the first 57 characters are the Old's whole first line, shown below (4 leading spaces). The 58th is its LF. The 59th and 60th are the two spaces that begin the next line, `  });`.
```
    expect(texts(".recovery-more")).toEqual([MORE_TEXT]);
```
L5 (4 leading spaces):
```
    expect(texts(".reopen-notice")).toEqual([CHANGED_TEXT.re
```
L6 (the 60th character is a space):
```
- **No reply carries a path.** A refusal names the record's 
```
L7 (the 60th character is a space). The report gives each Old line indented four spaces and wrapped in backticks; the text below is without the indent and the backticks:
```
//! - **No reply carries a path.** The data's place is read 
```
L8 (8 leading spaces):
```
        let absolute = std::path::absolute(&at).expect("an a
```
L9:
```
the read of the history and the same judgement as the list's
```
L10:
```
validates the record name and re-checks the listing conditio
```
L11:
```
/// root that is there and cannot be read gives the error `re
```
L12 (the whole Old, 54 characters):
```
3. lock and read, and re-check the listing conditions;
```
L13 (the whole Old, 51 characters):
```
validates and re-checks the record, takes the lock,
```

**The searches I used.**
- For each Old: one Grep (ripgrep) over the one named file. The pattern was the whole Old, regex-escaped, with ASCII apostrophes.
  - For an Old that is one line or part of a line, I printed only the matches.
  - For a multi-line Old, I searched in multiline mode, with each line end matched as `\r?\n`.
  - Head files were searched in D:/wt/recov. Form pairs were searched in the form at MAIN, D:/wt/read-1206e.
- I also searched both reports for the opening of each Old. The report bytes I searched match the head's and the form's, including the ASCII apostrophes.
- Because the pattern allowed an optional CR, my searches do not prove the line ends are LF. The reviewer's rc-01 reported every file LF.
- The custodian's script is the byte check.

## Olds not found once

None.

## 1. The kernel change of item 2, as a row (lead-data's draft)

The architect's §1 describes this change but gives no code text and no test text. So the code and the test are the worker's to write; below is the architect's description in paraphrase.

- **Row id:** K-C49. The highest kernel row on the form is K-C48 (Amendment 58 item 5). Mutation ids follow M-K43 to M-K48.
- **The change, in `kernel/src/recovery.rs`:**
  - The at-open arm of `StepRecorder::list_recoverable` marks its judged record as an open's.
  - `entry` then gives `RecoverableData::Found {}` for `Say::Offer` at an open, with no `metadata` call.
  - The start arm is unchanged.
  - `entry`'s doc comment changes by one clause. No report gives that clause (open point 6).
- **What stays untouched:**
  - No `pub` item and no wire state is added.
  - `kernel/src/project/mod.rs` is not edited (§8 item 6, §5 I8).
  - The record's `locations.json` is not rewritten (architect §1; ADV-2026-12-05-51 item 1).
  - No shell file changes: `entryOf` already maps `found` to R-S6 with Recover.
  - No existing test changes. By the architect, both `NotFound` assertions in `kernel/tests/recovery.rs` are on the start arm.
- **Files:** `kernel/src/recovery.rs`, `kernel/tests/recovery_crash.rs`, and `protocol/skp/SKP-V0.md` §13.3 (L1). The form's C-5 takes L2, through this amendment.
- **The words:** L1 and L2, copied by the script from the architect's report. R-S5's words do not change, and it then shows at a start only (ruling item 2).

| Id | Test | Mutation | Fails |
|---|---|---|---|
| K-C49 | `a_projects_record_whose_data_moved_is_offered_as_found_at_the_reopen_that_relinked_it` (`kernel/tests/recovery_crash.rs`; the name is lead-data's draft). Paraphrase of architect §1: it reuses K-C19's harness. Crash in `project` mode; move `data/parcels.parquet` to another folder; reopen through `open_project_command` with `relink` set to the new path. Assert `list(Some(&handle))` gives one entry with `RecoverableData::Found {}`. Assert `recover(&hex, Some(&handle))` is accepted with `opened` null. It drives the real seam `open_project` → `reopened()` → `list_recoverable(handle)` → `recover_session`. | **M-K49:** the at-open entry's state taken from the record's own place again (architect §1) | K-C49, at the entry's state |

- **Red at H1:** by behaviour. At H1 the record's own place is gone, so `entry` gives `NotFound` (architect §1). It is committed and run red at a named commit before its code.
- **Unrun:** this row has no text in any report.

## 2. The new rows

Shell rows follow S-12 (the highest S row is S-12a/S-12b, Amendment 61). Shell mutation ids follow M-S12.

| Id | Test | Mutation | Fails |
|---|---|---|---|
| K-C49 | C2's test, as in section 1 | M-K49 | K-C49 |
| S-13 | C3's test: `an_empty_list_with_more_shows_the_footer` (`RecoveryOffer.test.tsx`). Its text is locator L4's New, the reviewer's, **unrun**. | **M-S13:** the offer returns null on an empty list whatever `more` says, which is L3's Old restored (the reviewer's comment) | S-13, at the `.recovery-more` assertion: no footer shows |
| S-14 | E1's reviewer test: `recover_of_a_projects_record_applies_the_steps_to_the_open_and_records_none` (`App.recover.test.tsx`). Its text is locator L5's New, the reviewer's, **unrun**. | **M-S14:** in `handleRecovered`, the `next === null` arm's `void applyFilterWith(...)` line removed (the reviewer's comment; see open point 4) | S-14: the last request carries no recovered filter |
| S-15 | E1's second test (lead-data's draft; **no text in any report, unrun**): `a_refused_recovered_filter_of_a_projects_record_is_shown_and_stays_the_views_filter` (`App.recover.test.tsx`). Reopen as S-14 does, with a recover reply that has `opened` null and a `filter.apply` step. The stream manager's mock refuses that filter's request with the mocked client's `SkpCallError` (open point 8). Assert: a `viewport-refusal` condition is raised for the open, by the route the reopen's first look takes; the view's active filter is the recovered one; `mocks.recorded` is `[]`. No new string. | **M-S15:** the refusal not raised, i.e. the project's-record arm does not report its query's outcome (ruling item 4) | S-15, at the condition assertion |
| K-C50 | E3's test: `the_records_locations_writer_refuses_a_path_over_the_stores_bound` (`kernel/src/session_history.rs`, unit). Its text is locator L8's New, the reviewer's, **unrun**. | **M-K50:** `locations_file` writing the path lossily on the store writer's refusal (the reviewer's) | K-C50, at `expect_err` |

**E1's code (lead-data's paraphrase of architect §3 and ruling item 4; no report gives code text, so the text is the worker's):**
- In `frontends/shell/src/App.tsx`, `handleRecovered`, the `next === null` arm commits the recovered filter as the view's active filter, as the unsaved arm does. No step is recorded.
- It then reports the filter's query through `reportViewportOutcome(issueViewportQuery(...), ...)`, the route the reopen's first look uses. A refusal then raises the `viewport-refusal` condition that the other two arms raise.
- `applyFilterWith` is no longer called there.

**Red at H1, and the rows that rest on their mutations:**
- S-13 is red at H1 by behaviour: the offer returns null, so no footer shows.
- S-15 is red at H1 by behaviour: `handleRecovered` drops `applyFilterWith`'s refused outcome, so no condition is raised (reviewer's E1; architect §3).
- S-14 and K-C50 pin behaviour that already exists at H1, so they pass there. Each rests on its mutation alone, observed at the round's head: applied, run, recorded by name with its commit, then reverted. This is an exception to §4's heading rule, declared before the code, as Amendment 10 item 4 declared one.

## 3. The class (item 10)

- **C2's kernel change, K-C49, and L1 and L2:** class 9. What `list_recoverable`'s reply says at a project's open changes (`not-found` becomes `found` for an offered record), and a row is added.
- **S-13 with C3's code (L3):** class 9. A row is added. No reply changes.
- **S-14:** class 9. A row is added.
- **S-15 with E1's code:** class 9. A row is added, and the page's handling of a project's Recover changes. No reply changes.
- **K-C50:** class 9. A row is added.
- **L6, L7, L9 to L13 (E2, D1, D2, F1):** words only. No row is added and no reply changes, so item 10 does not make them class 9. Their class is the custodian's to name; this draft names none.

## 4. The two ceilings

**How the form counts.**
- The command is §2.11's, with Amendment 2 N-8's exclusions: `git diff --numstat 97e2156d...<head>`, insertions plus deletions (Amendment 22 item 2; Amendment 32 item 5).
- An edit of a line Part 1 added does not change a count. An edit of a line that was there before Part 1 adds two (Amendment 32 item 5).
- Passing a figure is class 8, recorded before the code that passes it (Amendment 10 item 6). §7 is never edited.
- A count that would pass a figure goes to the advisor before the commit (ADV-2026-12-01-18 item 2).
- **Which two:** I take them to be the two the architect names (§1): kernel product and kernel tests. Open point 3 covers that reading.

**Kernel product.** Figure 1,620 (Amendment 62 item 3).
- Before the round, at 9bb5f557: 1,607 with `store.rs`'s 2 lines (Amendment 71 item 4), or 1,605 on the three-file list (reviewer's run part, §5).
- The round, estimated:
  - C2 in `recovery.rs`: about +6 (range +3 to +10);
  - L7: +2 (2 lines out, 4 in, in a file Part 1 added);
  - L11: 0 (3 lines out, 3 in);
  - L8, i.e. K-C50: +14. The New is 18 lines for a 4-line Old, in a file that was there before Part 1. Unit tests count in this group (Amendment 22 item 2).
  - Total: about +22 (range +19 to +26).
- After: 1,607 + 22 = **1,629** (range 1,626 to 1,633), or 1,605 + 22 = 1,627 (range 1,624 to 1,631). **Passed** by about 9 (or about 7).

**Kernel tests.** Figure 1,510.
- Before the round: 1,454 (Amendment 63 item 2). The reviewer's run part §5 gives the same at 8a6ab2d3. 9bb5f557 changed only SKP-V0 (Amendment 70 item 3).
- The round: K-C49, about +40 (range +35 to +50). K-C19 alone is 39 lines.
- After: 1,454 + 40 = **1,494** (range 1,489 to 1,504). Within, by about 16.

**The other groups the round touches:**
- **Shell tests**, figure 550 (Amendment 62 item 3).
  - Before: 503 by §2.11's list, or 521 on the larger count.
  - The round: S-13 +8 (10-line New for a 2-line Old), S-14 +31 (34-line New for a 3-line Old), S-15 about +30 (range +25 to +40, with the harness lines). About +69 in all.
  - After: **about 572** by the list, or **about 590** on the larger count. **Passed.**
- **Shell product**, figure 528. Before 399. The round: L3 is 0; E1's code about +4. After about 403. Within.
- **Protocol**, figure 335. Before 327 (Amendment 70 item 3). L1, L6 and L9 each replace a line Part 1 added, so +0. After 327.
- **Part 1 as a whole:** 5,200 lines and 47 files (Amendment 21 item 2).
  - ADV-2026-12-01-18 item 2 moves the totals, but no moved figure is stated.
  - Before: 5,497 lines over 46 files at 8a6ab2d3 (reviewer's run part, §5), unchanged at 9bb5f557.
  - The round: about +135 (range +119 to +163), so **about 5,632 lines over 46 files**. No file is added.

## 5. The declared gap (item 11)

Declared gap: whether a record's dataset can differ from the reopen's in ordinary use is not known. Such a record is offered at the project's open and then refused at Recover, and this correction neither adds nor removes that case. (Open point 7.)

## 6. The order of landing (item 10)

1. This amendment is appended (ADV-2026-12-06-15 item 10, first bullet; ADV-2026-12-05-51 item 6). It holds every pair, copied by the script from the filed reports, plus the rows, the class and the ceiling counts. No section is edited in place.
2. The commits, on Part 1's line from 9bb5f557, hold these corrections and nothing else (item 10, second bullet; Amendment 10 item 5). The red rows are run at a named commit first; then the code and the words.
3. Both gates read the round, each with its three posture sentences for the round as a whole (item 10, third bullet; ADV-2026-12-05-51 item 6). A "changes" or a "cannot say" goes to the human.
4. Part 2 is dispatched on the round's head, which is Part 1's head (item 10, fourth bullet). It goes with the message ADV-2026-12-05-41 item 4 asks for, which carries F1's amendment and the note on D1 for Part 2 (ADV-2026-12-05-51 item 6).

## 7. E3's condition (item 6)

On Windows, the long path may be refused before the store's writer is reached, by `std::path::absolute` in `locations_file`. If so, K-C50's `starts_with` assertion prints the detail. The worker reports what the assertion showed, changes nothing in the row, and the row comes back to the advisor.

## Open points (none chosen)

1. **Blocking before the commit: kernel product.** The estimate is about 1,629 against 1,620. By ADV-2026-12-01-18 item 2 the new figure is the advisor's, before the commit. By Amendment 10 item 6, class 8 is recorded before the code.
2. **Blocking before the commit: shell tests.** The estimate is about 572 (or about 590) against 550. Same rule as point 1.
3. **Which "two ceilings".**
   - Architect §1 names kernel product at 950 and kernel tests at 1,510. 950 is Amendment 10 item 6's first figure; the form now has 1,620 (Amendment 62 item 3).
   - Part 1's 5,200 lines are already passed at 8a6ab2d3, and the moved total is not stated anywhere.
4. **S-14's mutation and E1's code.** M-S14 names the `void applyFilterWith(...)` line, which E1's code takes out.
   - If M-S14 is observed before that code lands, the comment in S-14 becomes untrue once it does.
   - If it is observed after, the line it names no longer exists.
   - What M-S14 is once E1's code is in is the advisor's to say. Whether S-14 still passes under the new route is unrun.
5. **The two reviewer test texts say "(the row's id is the form's)"** in their RECORDED MUTATION comments. Copied byte for byte, the code keeps that phrase instead of S-13 and S-14. Filling in the ids would change the report's bytes.
6. **Doc text that C2 makes untrue at an open, with no pair in either report:**
   - `RecoverableData`'s doc in `protocol/skp/src/v0/commands.rs` ("by `metadata` alone");
   - `RecoverableData`'s doc in `frontends/shell/src/skp/types.ts` ("by its metadata alone");
   - `entry`'s doc in `kernel/src/recovery.rs`, where the architect says one clause changes but gives no text.
   - By ADV-2026-12-05-40 item 3, words come to the advisor first, as Old and New.
7. **Item 11's "neither adds nor removes".**
   - At H1, a record whose own place is gone is `not-found`: R-S5, with Discard only.
   - After C2 it is `found` and offered with Recover. If its header's dataset differs, `bindable` refuses it as `…_not_for_this_open` (Amendment 2 C-1's New).
   - So for a record whose own place is gone, the correction may turn a Discard-only entry into one that is offered and then refused. The architect says the case is neither added nor removed, and the ruling adopts that.
8. **S-15 needs a harness change.** The `requestViewport` mock in `App.recover.test.tsx` always resolves `issued`. Refusing one request means editing mock lines that S-4 to S-6 share. §5 I3 counts an existing test edited outside §4. No report gives this text.
9. **The gates' scope.**
   - ADV-2026-12-05-51 item 6: the reviewer reads all of the round, and the architect reads C2 and E1.
   - ADV-2026-12-06-15 item 10: both gates read the round, with posture sentences for the round as a whole.
10. **C3's change at a start** shows the heading R-S1 over an empty list, with R-S7's footer. No new string is needed. Neither report read what the page then shows.
11. **For Part 2's message.**
    - §2.7's bullet "a `not-found` entry offers Discard only;", §9's OP-R4 and item 76's draft "cannot be found" bullet all stay true at a start.
    - After C2, a record whose data moved and was found again by the reopen's relink shows R-S6 with Recover at a project's open.
    - Part 2 must also keep the D1 words in §14.3 true (architect §4).
12. **How the script should extract the pairs.**
    - The architect's Olds are inline spans that themselves contain backticks.
    - L7 is two lines, each indented four spaces and wrapped in backticks.
    - The reviewer's pairs are in fences, with the code's own indentation.

## Files read

At D:/wt/read-1206e (MAIN):
- `kernel/README.md`: the heading list, and the Owner's index section whole.
- `engine/README.md`: the heading list, and the Owner's index section whole.
- `state/directives/2026-12-06-advisor-ruling-adv-2026-12-06-15-...`: whole.
- `state/consults/2026-12-05-b2-piece-1c-step-3-recovery-offer-recommendation-on-the-confirming-read-architect.md`: whole, plus searches for its Olds.
- `state/consults/gates/2026-12-05-b2-piece-1c-step-3-recovery-offer-confirming-read-of-the-independent-review-at-9bb5f557-reviewer.md`: whole, plus searches.
- ADV-2026-12-05-51, ADV-2026-12-05-41 and ADV-2026-12-05-40 (item 7 included): each whole.
- `state/directives/2026-12-01-advisor-ruling-adv-2026-12-01-18-...`: whole.
- `state/consults/gates/2026-12-01-b2-piece-1c-step-3-recovery-offer-part-1-build-gate-reviewer-run-part.md`: the end of §4 and §5, plus one search.
- The form:
  - the heading list;
  - the title through §10's head;
  - Amendment 2 from its head into C-7;
  - Amendment 4, the end of item 4 and item 5;
  - Amendment 10 through the note's head;
  - Amendments 21 to 24;
  - Amendment 31 item 4's table;
  - Amendment 32 whole;
  - Amendments 54 to 73;
  - searches for row ids, mutation ids, class 9, the ceilings and each form Old.
- `docs/PREREGISTRATION-TEMPLATE.md`: searches for "class" only.
- `.claude/agents/architect.md`: two searches (caller rule, mutation).
- `governance/**/*.md`: one search for uses of class 9 (first 10 hits).

At D:/wt/recov (HEAD 9bb5f557):
- `kernel/src/recovery.rs`: `Judged` through `entry`; `list_recoverable` and the head of `discard_recoverable`; searches.
- `kernel/src/session_history.rs`: `locations_file` through the head of `reader_accepts`; the file's end; searches.
- `kernel/tests/recovery_crash.rs`: from the start through K-C19.
- `protocol/skp/SKP-V0.md`: searches only.
- `protocol/skp/src/v0/commands.rs`: `RecoverableData`, plus a search.
- `frontends/shell/src/App.tsx`: `handleRecovered`; the head of `reportViewportOutcome`; searches.
- `frontends/shell/src/App.recover.test.tsx`: from the start to S-4's comment, plus searches.
- `frontends/shell/src/project/RecoveryOffer.tsx`: the render, plus searches.
- `frontends/shell/src/project/RecoveryOffer.test.tsx`: searches only.
- `frontends/shell/src/skp/types.ts`: a search only.

REPORT PATH: state/drafts/2026-12-06-b2-piece-1c-step-3-recovery-offer-amendment-74-lead-data-draft.md (I wrote no file; the sha256 is the custodian's, at filing.)

No call was refused.
