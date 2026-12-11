# The advisor's draft ADV-2026-12-05-36, for the human's approval, not the human's words and not in force: the invariants and the budget of a stress loop for the kernel

*Filed by the custodian AS A DRAFT, as ADV-2026-11-26-22 item 1 orders (`state/directives/2026-11-26-advisor-ruling-adv-2026-11-26-22-what-goes-to-the-human-is-one-draft-draft-d-taken-as-standing-rules-the-sittings-checkout-a-worktree-on-d.md`), and as ADV-2026-12-05-37 item 7 names it (`state/directives/2026-12-05-advisor-ruling-adv-2026-12-05-37-three-platform-reports-read-the-two-consult-nodes-done-leads-to-nodes-and-a-read-two-drafts-for-the-human.md`). It is written in the human's voice for their approval. It is not their words, it is not approved, and nothing in it is acted on until the human approves it in the custodian's session. Source: PASTES/ADV-2026-12-05-36.md in the advisory folder, 2748 bytes, sha256 a8e19412450675e0f73db0bdbc65882ddddd324ded432a97cb515bbf29a347a3, last modified at 2026-12-05T19:15:51Z, received before 2026-12-05T19:19:52Z (date -u, the hold note). Below the rule, the draft byte for byte.*

---

Draft for Chris's approval.

To the custodian, 2026-12-05. The advisor reads this as filed and places it. On the consult for a stress loop for the kernel, item 2 of my message to the advisor of 2026-12-05, run on the platform that day. I approve the invariants and the budget below. They are what the loop tests for. They are not a claim about any release until a run of the loop shows them.

1. **The invariants.**
   1. When the app says a project is saved, opening it again gives the same filter, style and view on the same data. If a save fails or the app dies during it, the project I had is still whole. The session history is not part of this promise.
   2. A file is either fully drawn, or the app says it is not and says why. "Fully" is for the area, the filter and the limit that were asked for.
   3. Cancel gives control back within 5 seconds, during an open, a draw, a reopen or a publish. The 5 seconds are the loop's first alarm, not a budget of `docs/08`. The loop reports what it sees, and I set the figure again after the first nights.
   4. No file, however broken or large, crashes or freezes the app: it opens, or it is refused with a reason that names what is wrong.
   5. The app never changes a file I open, and anything it stops writing halfway, by a cancel, a crash or a full disk, is never left looking finished.

2. **Where it runs, and the budget.** On GitHub's runners for the runs, and in a cloud session for reading the results. Never on the laptop. One calibration run of at most 2 runner-hours, then seven nights of at most 8 runner-hours each, on Linux and Windows. For reading the results: at most seven cloud sessions of at most US$10 each. If GitHub bills the runner time, at most US$40 more. The cap is US$110 in all. At a cap the loop stops and the advisor tells me.

3. **The workflow.** One new workflow file for the loop, started by hand or on a nightly schedule. It installs nothing beyond what the existing Rust workflow installs: no `strace` and no other new tool on the runner. Its text comes to me as a draft before it is committed.

4. **What the loop may change by itself:** new files `kernel/tests/stress_*.rs`, under `kernel/tests/stress/` and `engine/tests/stress_*.rs`, and its own scratch output. Everything else comes as a proposal: product code, an existing test, a manifest or lockfile, a workflow, a script, a document.

5. **The corpus.** My lab builds it from the consult's list of bad files. Nobody of this project reads the lab's folder. How the files reach a runner is a draft the advisor brings me.

6. **Before anything runs,** the loop is a piece like any other, placed by the advisor, with a form and its gates, and my message of 2026-11-23 applies to it. Nothing here places it.
