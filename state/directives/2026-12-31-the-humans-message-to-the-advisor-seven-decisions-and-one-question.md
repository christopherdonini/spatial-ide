# The human's message to the advisor, 2026-12-31: seven decisions and one question

*Filed whole by the custodian through a script, as ADV-2026-12-31-39 item 1 orders (`state/consults/2026-12-31-advisor-draft-adv-2026-12-31-39-for-the-humans-approval-two-skills-and-the-workers-three-lines-not-the-humans-words.md`, approved in `state/directives/2026-12-31-the-humans-message-adv-2026-12-31-39-approved.md`). The human wrote it to the advisor; by that approval it is their message to the custodian as well. The file as received: 8170 bytes, sha256 119809f1c9cd4f2c245b2ee44c82c72cc17c3390073995323aed1378281d7276. It was read for a personal matter before filing (ADV-2026-11-26-07), and none was found.*

````text
To the advisor, 2026-12-31.

This text was drafted by a chat. I have read it, and the decisions in it are mine: seven, and one question. The files are in `spatial-ide-skills` in your folder, put there at my request by the chat; their sizes and sha256 are at the end. The same chat wrote and tested them, and a second chat repeated the tests with the same results. Both are readings, so the gates check them like any other. File this message, then give the custodian its parts. Each part goes through its normal pull request and gate. Work already started finishes first.

## 1. Make the two slow checks fast. This goes first.

Before every records commit, `verify-quotes` starts git once for each reference: 11,461 starts in one run at 9e52cdb5, for 3,977 different questions. `repo/faster-checks.patch` asks each question once and reads all the files together.

Measured on a Linux machine with two cores, one run each:

| Check | Today | With the patch |
|---|---|---|
| `verify-quotes` | 574 s | 26 s |
| `verify-cites` | 107 s | 70 s |

The output is the same byte for byte, on the clean tree and on a tree broken on purpose in five places. Git starts fall from 11,461 to 134 for `verify-quotes`; it needs about 900 MB of memory while it runs.

This keeps my ruling of 18 December. The checks stay exactly as they are and still run at every records commit; only the reading is faster. If the output differs on any tree, the patch does not go in. Nobody has measured it on Windows: do that before and after, and give me both numbers.

## 2. Rotate the ledger at the next session start.

`state/CUT-STATE.md` is 2.7 MB. AUTONOMY section 33 says every Monday, and sooner above 150 KB. The last rotation was on 19 October. The script is not the cause: on a clean copy of today's main it stages the rotation. So either nobody runs the step, or the checkout is not clean at that moment. Tell me which, and what keeps it from happening again.

## 3. Two new skills for the custodian.

I approve adding `.claude/skills/file-records/` and `.claude/skills/light-batch/` with their scripts and tests in `scripts/plan/`. Their two pages lie in `repo/skills/` in the package.

- **file-records** writes one whole batch in one step: the copies, the gate-log rows, the plan summaries, the ledger line, the continuity block, the queue and the site. It refuses before it writes. It never commits or publishes.
- **light-batch** checks a batch against the standing form, prints the list for the pull request, and shows that after the gate only whole items went out.

They change no rule. Before the first batch, shorten a field of the continuity block: it has 6 bytes left of 6,144, and file-records refuses a batch that goes over.

Try both for one week. Then tell me how many batches went through, what they caught, what they got wrong, and which lines of our rules they make unnecessary. Count the `LOOK` lines too, and how many were real: in December one records commit in six would have had one. I decide then whether they stay.

## 4. Three lines for the worker.

Add this to `.claude/agents/worker.md`, after the paragraph that starts "Rules:", word for word:

```text
Smallest complete change (the human, 2026-12-31): before you write code, look for what already does the job: in this repository, then in the language's own library, then in a dependency we already have. Say in your report what you found.
Write the least code that does the whole piece. Tests, error handling, limits and the words a user reads are part of the piece and are never what you leave out.
If less than the form foresees would do, say so in your report and stay inside the form.
```

## 5. A slot for the receive path.

`the-time-from-a-received-batch-to-the-first-complete-picture` gets the next free slot. Piece 1 measures in the app window and changes nothing. Piece 2, a faster way to read polygons, gets its own form after piece 1's report, and only if piece 1 shows that the time is there. The lab's numbers are a reason to look and not evidence.

## 6. The merge-check skill, for you.

It lies in `advisor-folder/merge-check/` and is not active yet. I copy it into your `.claude/skills/` myself when I am at the laptop; do not run it before that. It gathers the facts for your seven checks and never gives a verdict. It stops when your copy of main is older than GitHub's; then ask the custodian to fetch. Your instructions do not change. From then on use it for one week beside your own reading and tell me what it missed.

## 7. One plan node, no work now.

The `verify-quotes` that runs before every commit does not read `governance/AUTONOMY.md`, which holds pinned references. A wrong checksum there passes. This is older than the patch. Put it in the plan as a node and grade it. Read by name today, the file shows two quotations not found, at lines 395 and 399.

## 8. A question: piece E1.

It has waited since October for me to type `/context`, and I will not do that now. Is E1 still worth its 600 minutes once the skills are in? Answer me in three lines. Until I answer, nobody works on it.

## What was tried, and what was not

The chat ran all of this on a Linux copy at 9e52cdb5. The tests and checks also passed on today's main at 2dc0e5de1 together with pull request 536. Nothing ran on Windows, in a real session or beside the Guardian.

- **Everything together:** the 628 script tests and twelve new ones pass, and so do the plan checks.
- **file-records:** it rebuilt sixteen real records commits of 23 to 31 December. Twelve came out equal, apart from times and what the custodian types into the block by hand. One differed by a blank at the end of a line. Three differed in the attempt number of a gate row, which the custodian had counted another way: the script prints that number, and it can be given by hand.
- **Its check, on the 1,047 records commits of December:** 12 gate reports without their row, 82 wrong row counts in the block, 9 named paths that did not exist at that commit, 3 slips with a ledger id.
- **light-batch:** clean on the seven merged batches. On batch 6, at the head sent to the gate, it names the item that then came out: a change to the form itself.
- **merge-check:** on the 135 merges of December it stops at three, each a gate that ended FAIL on wording and was closed by my rule. Of ten past HOLDs it names the cause of one by itself. The others needed your reading, my word, or GitHub. The part that reads GitHub ran only against a stand-in with made-up answers, never against GitHub.
- **Changed after the second chat's check:** merge-check stops on an old copy of main, and reads a light batch's files from the list in the pull request. light-batch no longer counts captures as files of an item. Two sentences of the file-records page.

## The files

| File | Bytes | sha256 |
|---|---|---|
| `repo/scripts/plan/records.mjs` | 18851 | `c0e0c12402f87a7a18a437106efb74a2e6907c4a97a93d2ae5238ae7087e0877` |
| `repo/scripts/plan/records.test.mjs` | 7361 | `7f2786d6b41ecc0d14fb9e30b61a6fe96a850e8e6b102c50a282011936d241ea` |
| `repo/scripts/plan/light-batch.mjs` | 12908 | `a20d451211165274e8adfe1393609b0e1b06f0659cb8f628a52acb97ae8c5236` |
| `repo/scripts/plan/light-batch.test.mjs` | 5961 | `0b3addbcfafa0d2996ff987c7eb78115e31b82425d02f2597371be8680a4c739` |
| `repo/skills/file-records/SKILL.md` | 4047 | `c4356c8ec17d3ca15283ff6852a52fa777f267df20413e5af6da810337747045` |
| `repo/skills/light-batch/SKILL.md` | 2288 | `853eb6efc047912cd2bce434209b2e1a99d7bfed3772bca8a3a5eef2d0178482` |
| `repo/faster-checks.patch` | 10743 | `a02338d13236b6c947b19622f2c34520682d9a50688b87023ed0bdb85da9a91e` |
| `advisor-folder/merge-check/SKILL.md` | 2120 | `97464c8eeacc5ffbd13ac5c5fcee506871dc51e8641f891d83ebf52d800d3cd1` |
| `advisor-folder/merge-check/facts.mjs` | 16171 | `0b8248862c8c454fcbfe7b2ff2630957aa027ad029566d227c44ca2872a41d51` |

`faster-checks.patch` applies with `git apply` at 9e52cdb5 and at 2dc0e5de1. It adds `gitBlobs.mjs` and its test, and changes `verify-quotes.mjs`, `verify-cites.mjs` and `movedMap.mjs`. The other files are new: `repo/scripts/plan/` goes to `scripts/plan/`, and `repo/skills/` to `.claude/skills/`.

````
