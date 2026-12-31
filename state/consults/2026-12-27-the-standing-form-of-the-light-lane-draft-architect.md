DRAFT: the standing form of the light lane: may enter 7 kinds, never 10, batch at most 300 lines and 12 files, one gate; cases tested 3, entering 1; holes found 14, left open 4.

Read at b4b10b39, by reading alone. Everything is paraphrase except the two fences inside the form marked as ADV-2026-12-18-47's words. I copied those by eye, so the custodian checks them by script before the commit.

## 1. The form

Path: `governance/forms/root/LIGHT-LANE-STANDING-FORM.md`. The name leaves out PREREGISTRATION on purpose: `verify-test-claims.mjs` and `verify-mutation.mjs` pick forms by that word, and this form names no test.

`````markdown
# The light lane: its one standing form

*Ruled by the advisor in <ruling id>. For work on main. Every batch travels under this form and has no form of its own. It rests on ADV-2026-12-18-42 item 2 with the human's additions, and on ADV-2026-12-18-47 items 2 to 4.*

## What may enter: these seven kinds and nothing else

1. **Document.** Words of a document that sets no rule.
2. **Limitation or walkthrough.** Ruled words in `KNOWN-LIMITATIONS.md` or a walkthrough. No step and no recorded verdict changes.
3. **Comment.** A comment that no compiler, linter or test reads.
4. **String of the app.** A ruled text, byte for byte, in place of the text there now: same place, same condition, same inserted values.
5. **Text on the wire.** The same, for a message's text alone. Its code, fields and structure stay. A document that quotes the old text changes with it.
6. **Test.** A new test of what the product does today. No product line changes. If it pins a known fault, its name says so.
7. **Look.** Colour, spacing, type and the like of the shell.

## What never enters

1. A changed product line that is not one of the seven, and any piece graded S1.
2. An ADR, docs/01, a budget of docs/08, or a standing rule: AUTONOMY, AI_DEVELOPMENT, PRECEDENTS, CLAUDE.md, an agent's definition, a form, this form.
3. Security posture, permissions or licences: docs/09, SECURITY.md, an allowlist, a licence or notice text.
4. A code, field, literal, order or limit on the wire, or the `<code>: ` in front of a message.
5. A sentence of the human's, unless they typed the new one. Any release text.
6. Words that promise more or less than the code does today, or give a figure with no measurement behind it.
7. A dependency, lockfile, workflow, build or test setting, hook, checking script or fixture.
8. An old test changed, skipped or removed, except the old text in the test of the string itself. A product item made visible only for a test.
9. A look that hides, shows, reorders or covers anything, changes the size of the map or of a control's clickable area, or changes a colour that tells one state from another. The map's own drawing. The published page.
10. A merge of another line of work, a conflict solved by hand, or anything for a release branch.

**In doubt, an item is not of the lane.**

## How a batch is made

- One branch from main, one pull request. At most 8 items, 300 lines added plus removed, 12 files. One item: at most 150 lines and 8 files. Captures and generated files do not count.
- **One item, one commit.** No commit holds two items.
- It touches no path of a piece in work or waiting for its merge. With an item of kind 5 it is the one piece that touches the wire.
- Look items travel in a batch of their own. A batch with an item of Astra's holds Astra's items only.
- **The body lists each item:** number, kind, files, commit, and the ruling that holds its words. Where no words are ruled, the plan line. For a look item it also says how each of the human's three rules of 2026-12-17 is kept.
- **Tests are declared before code.** For each: its name, what it proves, and the one change to the product that turns it red. The list is the message of an empty first commit. The red change also stands as a comment beside the test.
- Before the gate: CI green, and `verify-cites` and `verify-quotes` exit 0.

## The one gate: the reviewer reads the batch once

**For each item, from its own diff, five answers:**
1. It is of its kind, and none of the ten.
2. It changes no behaviour, and how the diff shows that.
3. Its words equal the ruling's, byte for byte, at the place the ruling names.
4. Every clause is true of the code at this head, and nothing beside it now reads untrue. A clause signed in a filed report is not read again if the code it rests on is unchanged.
5. **IN** or **OUT**, with the reason, and which items lean on it.

**For a test item:** the reviewer makes the red change, sees the test fail by name, and puts it back.

**For a wire item,** ADV-2026-12-18-47 item 3 binds:

```text
For each item that changes the text of a message on the wire, the reviewer searches the code and the tests for the old text and gives the result in its report. Where anything other than the test of the string itself matches on it, the item is not of the lane: it is taken out and travels in the class it has today.
```

The search takes the whole text and each fixed part between inserted values, in every client and app script. A string of the app gets the same search.

**For a look item,** ADV-2026-12-18-47 item 2 binds:

```text
For each styling item of a batch the tester captures the running shell at the batch's base and at its head, on the surfaces the item changes. The captures are the project's own run, under the machine's hold, and are filed with the batch. The reviewer reads them and says so for each styling item. A styling item without its captures is taken out of the batch.
```

Both captures show the same window size, file and state, and each state the item changes. The tester gives the map's width and height in both.

**Once for the batch:** every changed line belongs to a listed item; the bounds hold; the three posture sentences, on docs/09, on how the data plane admits a consumer, and on what the page may call; the verdict.

## An item taken out

It is taken out by one revert of its commit, with any item that leans on it, and goes its own way. The rest goes on with no second gate. A script shows that the new head is the reviewed head less those commits. If a look item leaves a surface that another shares, that surface is captured again and the reviewer looks again.

## What stops the whole batch

- a changed line that belongs to no item, or a bound passed;
- a posture sentence that does not say "changes nothing";
- an item that does not come out cleanly;
- a check that stays red after the item at fault is out;
- an S1 found on the way, which goes to the advisor at once.

A stopped batch is a FAIL. An item taken out is not.

## The advisor's merge check

This form and the body's list are "the form's list". The advisor checks that:
1. the files changed are the files listed;
2. each item left in has its filed ruling or plan line, and its IN;
3. each item out leaves no line;
4. after the reviewed head stand only reverts and a clean merge of main, read by the reviewer if main touched a path of the batch;
5. the search results and captures are there;
6. CI is green at the final head.

## What is recorded, once

- **The body:** the list with the reviewer's answer beside each item.
- **The gate report,** whole, with any captures.
- **One row in `state/gate-log.json`,** with the field `taken_out`: the number of items the reviewer took out, 0 if none.
- **The plan lines** of merged items closed on the pull request's number.

No form, no amendment and no closing amendment.
`````

## 2. Three real cases

| Case | May it enter? | Saved | Missed |
|---|---|---|---|
| `words-of-v0-2-0-on-an-area-cut-at-the-render-budget` (pull request 503, 76 lines, 3 files) | **No**, by never 10: it was for `release/v0.2`. The same piece on main enters by kinds 1 and 2. | Its own form and, in a batch, its own pull request and merge check. No gate: it had only one. The cost lay in drafting and two signings before the words were ruled. The lane does not touch that. | Its reviewer found that items show other numbers on a rendered page. A reviewer who asks only "is it of the class" would miss that. Answer 4, "nothing beside it now reads untrue", keeps it. |
| `a-comment-of-the-filter-check-says-what-becomes-of-a-schema-name-before-date` | **Yes**, by kind 3, once its words are ruled. They are not yet. | A branch, a pull request and a merge check for one sentence. No gate is saved: by ADV-2026-11-16-06 item 2 (c), a comment whose words come from a ruling has none today. | Nothing, if answer 4 is given. The comment says on what the safety of a filter rests, so an untrue clause would mislead the next builder. |
| `v0-2-merged-into-main-after-the-tag` | **No**, by never 10. Also never 5, where sentences of the human's stand on either side. | Nothing. | Its diff may look like documents alone. Its real question is which side stands at each place, and only rulings settle that. A reader of items would see words that are true and miss a sentence of main's that was lost. |

**What small pieces show in the gate log.** Words equal to their ruling were still untrue:
- `quickstart-on-main-two-places-untrue-of-v0-1-0`, 2026-12-24: one clause of ten.
- `known-limitations-a-duration-without-its-unit-and-dates-not-shown`, the same day: two sentences.
- `known-limitations-first-look-partial-view`, 2026-11-13: a source comment, untrue in two cases a user can reach.

So equal bytes are not enough, and answer 4 is the most important line of the gate.

## 3. The holes

| # | The way in | What shuts it |
|---|---|---|
| 1 | A ruled string put at another place or under another condition | Kind 4; answer 3 |
| 2 | A string that drops or adds an inserted value | Kinds 4 and 5, "same inserted values" |
| 3 | A test or client that matches a fragment of the text | The search by fixed parts |
| 4 | The shell splits a refusal at its first `: ` to get the code (`formatTerminalRefusal.ts`, `formatPublishRefusal.ts`). A search for the old text does not find this. | Never 4 |
| 5 | An app script that finds a button by its words. As I read ADV-2026-11-16-06, app-window tests stay on the laptop, so CI would not go red. | The same search for strings of the app |
| 6 | A comment that a tool reads: a lint switch, a compiled example, source text read by a test. `engine/tests/slice.rs`, `kernel/tests/dataset_ref.rs` and `WorkingCanvas.test.ts` read source files. | Kind 3; CI |
| 7 | Spacing that changes the map's size, and so what it asks for. A layout gate of the past failed on this. | Never 9; the tester's two sizes |
| 8 | A look that hides a warning, or makes two states look alike | Never 9; captures of each state |
| 9 | A "document" that is a rule, or this form changing itself | Never 2 |
| 10 | A document that widens a guarantee or a permission | Never 3 and 6; the posture sentences |
| 11 | A sentence of the human's edited as "wording" | Never 5; answer 3 |
| 12 | An old test loosened beside a new one | Never 8 |
| 13 | A line smuggled between items | One item, one commit; every line belongs to an item |
| 14 | Something added after the gate | The script on the new head; merge check 4 |

**What stays open:**
1. A new test can pin wrong behaviour that nobody knows is wrong.
2. Captures show only the surfaces and states somebody chose, on Windows alone.
3. A client outside this repository could match on a wire text. No search finds it.
4. One reader can miss an untrue clause that a second would find. A string about a refusal or a part-loaded view has two gates today and gets one here. The human's words allow that; the weekly count of defects that got past is the check on it.

## 4. The page of figures

The field is **`taken_out`**, a whole number, on the batch's row in `state/gate-log.json`. Monday's count is its sum over the week. A row without it is not a batch. By search, `health.mjs` reads its own named fields only, so a new one should not disturb it; I ran nothing. The batch's node name is `light-<date>-<n>`, so the page can also count its merges by kind.

## 5. The words for `governance/AUTONOMY.md`

```markdown
## §39. The light lane, the stop rule and less paper (the human's approval of ADV-2026-12-18-42 with four additions, 2026-12-18; in force by ADV-2026-12-27-02 item 1; appended after §38 so that no line a record cites above it moves)

A paraphrase in the advisor's wording, not a quotation. Where it differs from the approved text, the approved text governs.

- **(i) The light lane.** Pieces that change no behaviour travel in batches under `governance/forms/root/LIGHT-LANE-STANDING-FORM.md`: one branch, one pull request, one gate, the reviewer. That form says what may enter and what never does. For a batch it stands in place of §21d's five lines, and its bounds in place of §21c's. A message's text alone may change on the wire there, and a new test may pin what exists there, without §21a's full gating. All else in §21a stands. In doubt, an item is not of the lane.
- **(ii) The stop rule.** A piece whose gates have ended FAIL three times in all stops. The architect writes one page: why, and whether to split or redesign. The advisor rules once: split, redesigned or dropped. Before the third, a FAIL goes back to the worker with the report. It goes to the advisor only when it bears on ruled words, the form's claim or security posture. An attempt that a tool stopped is not counted.
- **(iii) Questions** go to the advisor together, twice a day. A merge request, an S1, and a refusal by the Guardian or a permission check go at once. Work that waits does not stop the queue.
- **(iv) A ruling** is at most one page: the decision, the exact words where words are ruled, the work it orders. A filing needs no ruling.
- **(v) Records** are committed in batches: at each round, before a merge request for what it rests on, and after a merge. An agent may act on a ruling from the advisor's folder, by its hash, before it is filed. A merge waits for the filing.
- **(vi) Leads from outside** are taken in once a week, in one filing and one ruling. One whose first line says S1 is taken at once.
```

## 6. What I would add, leave out, or have decided

1. **Added:** every clause true at the head; the search for strings of the app too; one item, one commit; look items in their own batch, so that words do not wait for the tester.
2. **The bounds are my choice,** with no measurement behind them: twice §21c's lines, half again its files, and §21c's own figures for one item. Look at them again at the fourth page.
3. **"Where the pointer acts" is my reading:** a control may move with its layout, but its clickable area keeps its size. Read more strictly, almost no change of spacing could enter.
4. **For the human, not for us:** by their words a wrong item leaves the batch, even when the reviewer gives the right words in the same report. Letting the advisor rule that pair in the merge round would save a trip. I kept their words.
5. **Asked of the advisor:** a comment whose words are ruled needs no gate today. Say whether it may still ride in any pull request, or only here. I would allow both.

## Files read

**Whole:** the filed draft of ADV-2026-12-18-42; the human's message of 2026-12-18 approving it; ADV-2026-12-18-47; ADV-2026-12-27-02; the human's messages of 2026-11-16 (both), 2026-11-13 (the grant) and 2026-12-17 (design); ADV-2026-12-17-39; `docs/PREREGISTRATION-TEMPLATE.md`; the form and merge check of pull request 503; `formatTerminalRefusal.ts`; `formatPublishRefusal.ts`.

**In part:** `governance/AUTONOMY.md` (§20 to §25 with its appendices, and the end of §30 to §38); `governance/AI_DEVELOPMENT.md` (search, and its docs-only merge section); ADV-2026-11-16-06 (items 2, 4 and 5); `governance/PLAN.yaml` (the three nodes and this draft's own); `state/gate-log.json` (search, and about forty rows); `engine/src/predicate.rs` (`bind_admit`); `scripts/plan/README.md`, `verify-mutation.mjs`, `verify-test-claims.mjs`, `verify.mjs`, `health.mjs`.

**Two corrections to the brief.** The filler lane's rule is in §36, not §33. I found no section that rules a docs lane: §36 names one and leaves it unchanged.

**Not read:** ADV-2026-12-18-43 (the line on Astra rests on ADV-2026-12-18-47 item 4); the rest of the gate log; the app scripts beyond a search. No test, script or app was run.

REPORT PATH: state/consults/2026-12-27-the-standing-form-of-the-light-lane-draft-architect.md

No call was refused.

---

**Filed by the custodian as the architect gave it, unchanged. The two fences of ADV-2026-12-18-47 in it were compared with the filed directive by script and stand there byte for byte. A draft: it binds nothing until the advisor rules it.**
