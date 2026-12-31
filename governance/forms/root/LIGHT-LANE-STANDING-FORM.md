# The light lane: its one standing form

*Ruled by the advisor in ADV-2026-12-27-08. For work on main. Every batch travels under this form and has no form of its own. It rests on ADV-2026-12-18-42 item 2 with the human's additions, and on ADV-2026-12-18-47 items 2 to 4.*

## What may enter: these seven kinds and nothing else

1. **Document.** Words of a document that sets no rule.
2. **Limitation or walkthrough.** Ruled words in `KNOWN-LIMITATIONS.md` or a walkthrough. No step and no recorded verdict changes.
3. **Comment.** A comment that no compiler, linter or test reads.
4. **String of the app.** A text the human has already worded, entered byte for byte, in place of the text there now: same place, same condition, same inserted values. The advisor rules it before it is entered.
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
9. A look that changes what a control does, what is shown or where the pointer acts. So it never hides, shows, reorders or covers anything, changes the size of the map or of a control's clickable area, or changes a colour that tells one state from another. The map's own drawing. The published page.
10. A merge of another line of work, a conflict solved by hand, or anything for a release branch.

**In doubt, an item is not of the lane.**

## How a batch is made

- One branch from main, one pull request. At most 8 items, 300 lines added plus removed, 12 files. One item: at most 150 lines and 8 files. Captures and generated files do not count.
- **One item, one commit.** No commit holds two items.
- It touches no path of a piece in work or waiting for its merge. With an item of kind 5 it is the one piece that touches the wire.
- Look items travel in a batch of their own. An item of Astra's is look-only, and its batch holds Astra's items and no others. Its brief is the study's piece, as the advisor rules it, and this form. Its captures are also taken as ADV-2026-12-18-43 item 5 has them. A piece of Astra's that is more than look-only keeps its own form and its class's gates.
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

Filed in the repository, at the batch's base and at its head, under both themes: every capture taken at 1366 x 768, the close-ups of controls and of keyboard focus among them, the comparison of the boxes, and the tester's page that says what each file shows. Pictures with equal bytes are filed once, with a list of the names that share them. Captures at a second window size and enlarged copies stay outside, and a filed list gives each of their names with its hash. A fault seen only at the second size is a finding like any other, and its capture is filed too.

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

The advisor's merge check is unchanged: its seven checks stand as they are. For a batch, this form and the body's list are "the form's list". Within those checks the advisor reads that:
1. the files changed are the files listed;
2. each item left in has its filed ruling or plan line, and its IN;
3. each item out leaves no line;
4. after the reviewed head stand only the reverts of items taken out. Where main is taken in after the reviewed head, the new head is read as the standing rules have it for any piece;
5. the search results and captures are there;
6. CI is green at the final head.

## What is recorded, once

- **The body:** the list with the reviewer's answer beside each item.
- **The gate report,** whole, with any captures.
- **One row in `state/gate-log.json`,** with the field `taken_out`: the number of items the reviewer took out, 0 if none.
- **The plan lines** of merged items closed on the pull request's number.

No form, no amendment and no closing amendment.
