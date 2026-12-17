V0.2 PART 1: 11 items; 6 on the branch (PLAN-recorded merge; branch text not grepped for most); 0 in work; 3 not started; 2 not read

Status: partial. I ran out of turns. The human-message and advisor-draft cross-reading was not done. The REPORT PATH file did not exist when I tried to read it (the task said to write no file).

Method note: "on the branch" below rests on PLAN.yaml node summaries that record a merge into release/v0.2, which is a reported claim. I did not independently verify it, except where a branch line is quoted. The branch grep I ran covered KNOWN-LIMITATIONS.md only.

| item | state | evidence | PLAN node | approval file |
|---|---|---|---|---|
| Result logs | not read | The PLAN grep found "result log" at several lines. I did not open any of them and did not identify the v0.2 node. | not read | not read |
| Docs-only piece | not read | The PLAN grep found a "docs-only" title (Engine and kernel module docs, one docs-only piece). The summary was not read, so its link to release/v0.2 is unknown. | possibly the node titled "Engine and kernel module docs brought current, one docs-only piece" (id not captured) | not read |
| Covering fault's KNOWN-LIMITATIONS piece | not started | The PLAN node has status proposed and evidence null. The branch list ends at item 76 in my grep: the last numbered line was verbatim "76. **The first open of an online-only file can be refused, in words that are not true of an open.**". Item 77 was not found. | known-limitations-covering-value-fault-on-release-v0-2 | The summary says the human approved ADV-2026-12-16-12: state/directives/2026-12-16-the-humans-message-adv-2026-12-16-12-approved-a-plan-search-for-proposed-nodes-and-labs-12-and-13-as-leads.md. The summary says the draft is state/consults/2026-12-16-advisor-draft-adv-2026-12-16-12-for-the-humans-approval-the-covering-fault-into-known-limitations-in-v0-2-by-a-piece-of-its-own-not-the-humans-words.md. The summary also says merge waits for the human's word. |
| Fix of the pull request named by ADV-2026-12-03-29 (PR 381 fix, carried by PR 396) | on the branch (PLAN-recorded) | The node status is done with evidence {pr: 396}. The branch was not grepped for a line. | v0-2-open-path-hive-key-and-footer-column-fix | The human's second message of 2026-12-05 (state/directives/2026-12-05-the-humans-second-message-adv-2026-12-03-29-and-adv-2026-12-05-14-approved.md) did not contain "v0.2" or "release/v0.2". I did not read it further. |
| Strings group G-N1 (PR 413, covers N1 and KNOWN-LIMITATIONS item 8) | on the branch (PLAN-recorded) | The summary says PR 413 merged into release/v0.2 as 76893056 at 803a5f6e. | strings-g-n1-twin-on-release-v0-2 | The draft ADV-2026-12-06-14 is state/consults/2026-12-06-advisor-draft-adv-2026-12-06-14-for-the-humans-approval-on-all-the-strings-of-the-sitting-so-far-not-the-humans-words.md. The human's approval of it is probably state/directives/2026-12-06-the-humans-message-adv-2026-12-06-32-14-and-11-approved-the-toolchain-stays-the-results-of-labs-10-and-11-as-leads-for-the-advisor.md, which I did not confirm. |
| Strings group G-AD (PR 414; the summary says strings 3 and 19 wait on the human) | on the branch (PLAN-recorded) for the G-AD twin | The summary says PR 414 merged into release/v0.2 as 072ca75f at e76f4d73. | strings-g-ad-twin-on-release-v0-2 | Same ADV-2026-12-06-14 files as the row above. |
| Strings group G-Y4 (PR 418) | on the branch (PLAN-recorded) | The summary says PR 418 merged into release/v0.2 as 53067778 at 092dbd63. | strings-g-y4-twin-on-release-v0-2 | Same ADV-2026-12-06-14 files as above. |
| Strings group G-N2 (PR 424; N3 to N6 and the Extent row, without N2) | on the branch (PLAN-recorded) | The summary says PR 424 merged into release/v0.2 as 25ab5a28 at 093f9ea1. That id matches the branch tip named in the task. | strings-g-n2-twin-on-release-v0-2 | Same ADV-2026-12-06-14 files as above. |
| W1 and W2 (G-ST twin, PR 408; the status line's words C-1, C-2, W1 and W2) | on the branch (PLAN-recorded) | The node status is done with evidence {pr: 408}. I did not read its summary and did not grep the branch. | strings-g-st-twin-on-release-v0-2 | Form: governance/forms/frontends/G-ST-TWIN-ON-RELEASE-V0-2-PREREGISTRATION.md. Human approval file not read. |
| N1 accepted case (KNOWN-LIMITATIONS item 8, case B9 and L1; limitation 68's sentences not separately located) | on the branch (PLAN-recorded) | The summary says PR 423 merged into release/v0.2 as fd2ab120 at 6a28b42a. In the branch KNOWN-LIMITATIONS.md, line 540 reads verbatim "68. **A filter change made while the previous data load is finishing can leave the new view unfilled until you pan or zoom, and the status line can still say that all features in view are shown.**". I do not know whether this is the "limitation 68" the ruling means. | known-limitations-n1-accepted-case-on-release-v0-2 | The summary names the human's acceptance as ADV-2026-12-14-13 (draft: state/consults/2026-12-14-advisor-draft-adv-2026-12-14-13-for-the-humans-approval-n1-and-case-b9-on-release-v0-2-n1-goes-in-as-approved-the-case-into-known-limitations.md). The human's answer file was not located. |
| AC10 wordings with wording 5 | not started | The PLAN node has status proposed and evidence null. The summary says "the twin of PR 427 into release/v0.2, a node of its own after the merge on main... No slot yet." | strings-ac10-wording-5-twin-on-release-v0-2 | The summary cites the texts of ADV-2026-12-16-20. The human's approval file was not located. |
| Any other the records hold | not read | I did not read the 57 PLAN lines that mention release/v0.2 or release-v0-2 beyond the nodes above. | not read | not read |

Count note: the header's 6 on the branch are the 6 rows marked "on the branch". The items are the 12 table rows minus the final "any other" row, which gives 11. The 3 not started are the covering fault, AC10 wording 5 and the proposed nodes; the 2 not read are result logs and the docs-only piece. N2 and strings 3 and 19 are folded into the G-N2 and G-AD rows. The counts are therefore not exact.

Contradiction or flag: the G-AD node summary (paraphrase) says "strings 3 and 19 wait on the human". The task lists strings 3 and 19 as named and approved. I did not read why they wait.

Files read:
- C:/dev/spatial-ide/governance/PLAN.yaml, lines 8698-8711 and the node blocks at 9008-9021, 9059-9074, 9093-9108, 9127-9142, 9178-9193, 9229-9244, 9467-9482 and 9501-9516. I also grepped it for status lines, evidence, release/v0.2 and docs-only.
- D:/wt/read-v02table-1216/KNOWN-LIMITATIONS.md, grepped for items 8 and 68 to 77 only.
- The directive file names were globbed (state/directives).
- I grepped the human's messages for "v0.2" and found no match in the messages named adv-2026-12-1x. A broader grep hit mostly rulings, and its output was truncated.

Not read: all advisor drafts' item text, the human-message bodies, the PLAN result-log nodes, and the branch for the other items' lines. Those are the 2 "not read" items plus the approval files marked not read.

REPORT PATH: state/consults/2026-12-16-v0-2-where-it-stands-part-1-approved-for-the-branch-evidence-reader.md

No call was refused.
