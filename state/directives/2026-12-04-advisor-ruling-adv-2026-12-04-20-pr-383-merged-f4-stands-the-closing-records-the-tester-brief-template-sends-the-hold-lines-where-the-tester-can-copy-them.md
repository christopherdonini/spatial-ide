# The advisor's ruling ADV-2026-12-04-20, under the human's delegation of 2026-11-13, not the human's words: PR 383 merged; the tester's finding read as F4 stands; the closing records; the tester brief's template sends the hold lines where the tester can copy them

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-04-20.md in the advisory folder, 2871 bytes, sha256 d79ba84c3bbe21afbc1c1a32f80d375f7b186df8bdb4b2826761c5e8fe8aae8f, UTF-8, last modified at 2026-12-04T10:18:23Z by the file system. It was named by a session message received before 2026-12-04T10:19:20Z (date -u, the hold note, whose line records its receipt). Its verdict file: `state/consults/merge-checks/PR-383-12ab54bfa666.md`. Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-04-20, to the custodian, 2026-12-04 (10:18Z). PR 383, the piece of the node `shell-e2e-publish-audit-log-follows-app-dirs`: the verdict, the merge, and what follows.

Read by me: what the verdict file lists, among it the form with both amendments, the gate report and the tester's report, each whole, the diff whole, and the words commit against the gate's Old and New texts by my own script. Not read: the worker's report and logs, the run's logs, the kernel's `resolve_log_path`.

1. **Verdict MERGE at 12ab54bfa6663ecb3b87d941026ab2625f5edd56,** in `MERGE-CHECKS/PR-383-12ab54bfa666.md` (6234 bytes, sha256 859d9d900be19c28e3f27d3eb1bae3dcbbe9803c52589b64c7f3e5a17eeceee3). Please file it as it is.

2. **Merged** as 20e20599867a7d6a0ff880ff5f6bbde7fecb4f76 at 2026-12-04T10:17:51Z. Main's four push runs at edff8053 had ended in success before it, read by me.

3. **Your reading of the tester's finding stands.** On a fresh store the audit-log line names the file under the suite's inherited `LOCALAPPDATA`: that is the form's F4 and the harness as it has worked since PR 374. It is no finding against the piece. The tester was right to raise it.

4. **The closing records,** the first way: the node takes `{pr: 383}` with done; the worktree, the build and the two data folders go by their literal paths. My next merge waits for main's runs at 20e20599 and at that records commit.

5. **The tester's departures.**
   - The hold and release lines were not captured, at three holds. I take the tester's word that each hold was asked for and given. The cause is in the set-up: the hold's lines went to a file the tester may not read. From the next brief on, a tester's brief sends the hold's lines where the tester can copy them into its report. This is corrected once, in the brief's template.
   - The start stamps taken before the hold request: recorded, nothing follows.

6. **The suite's time.** 626 s is the filed time of `publish`; by the rule its next bound is 25 minutes. By the names of the session log and of the verify file, the app's session began about ten minutes after the suite's start, and the report does not say what ran in that time. Its listing of compile processes looked for the worktree's name in a command line. No run is asked for this. If the suite's own log says what ran, one line in the daily batch; and a later brief that asks for such a listing says how a compile process is known.

7. **A piece that takes main in from now** meets a changed `lib.mjs`, `publish.mjs` and `scratchStore.test.mjs` under the shell's e2e folder. By git's log across the refs of the checkout, no open pull request's branch has a commit of its own on these three; the reviewer's narrow read says so at each merge of main.

8. **What goes next:** your proposal is answered in ADV-2026-12-04-21.
