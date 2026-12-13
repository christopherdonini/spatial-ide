# The human's message to the advisor of 2026-12-05, typed in the advisor's session, not in the custodian's: four pieces of research and two checks

*The human's own words, typed in the advisor's session; they did not come through the custodian's session. Filed as ADV-2026-12-05-13 item 1 asks (`state/directives/2026-12-05-advisor-ruling-adv-2026-12-05-13-the-humans-message-filed-four-governance-nodes-none-before-the-tag-two-checks.md`), from the fence of the advisor's file for this message in the advisory folder, 4214 bytes, sha256 67eddd6f1038af4608d8f82b8114d84e85c059c68955f140c518b728d1a2c5dc, last modified at 2026-12-05T10:16:37Z by the file system. The advisor typed the message over from its session and read it against the message; no script copied it. Everything inside the fence below is the human's, byte for byte from the advisor's fence (3881 bytes, sha256 ff2ae9cace7e49624def198a4def76d5df4fe4f795ec291bb52b3e2395e2de8e); nothing outside it is. It approves no draft by its id.*

```text
To the advisor, 2026-12-05.

Four pieces of research and two checks, from Anthropic's recent posts and Claude Code's changelog. All are reports first: nothing is built, installed or changed from them without its own placement. None takes slot 1 or holds up the v0.2 release; place them in the governance lane after what is queued there.

1. Weakened assertions in the shell migration's tests. A read-only consult.
- Scope: the tests that the shell migration's milestones 1 to 5 (governance/forms/frontends/SHELL-MIGRATION-MILESTONE-1 to 5) deleted, moved or rewrote, as far as merged.
- Method: pair each old test with its successor at their commits, and compare what each asserts. Look for an exact value turned into a presence or truthy check, an assertion or case dropped, a tolerance widened, a timeout lengthened, a skip or todo added, and a fake replacing the real producer (gate ruling 7).
- Output: each pair classed weakened, equivalent or strengthened, with both paths at their commits, and a proposed node for each weakened one. The consult changes no test.
- Second part: from the gate reports since 2026-10-11 (state/consults/gates/), the finding classes that repeat on two or more pieces, and for each one whether a lint rule, a CI grep or a test helper could catch it before a gate does. A list only. A check that needs a new tool installed in CI is mine.

2. A stress loop for the kernel. Research only, a consult.
- Propose three to five invariants in plain words for my approval, for example: a save that reports success reopens identically; a file is either fully drawn or says it is not; cancel always gives control back within a set time. They are product promises, so they are mine.
- The way in without the app window (the kernel's test harnesses, slice-host, the SKP host), and the faults it would inject: huge, broken and truncated files, a cancel mid-load, a process killed mid-save, a full disk.
- Where it would run: a cloud session or a CI runner, never the shared laptop. A budget estimate in hours and money. Which fixes the loop may make itself (easy to undo, inside tests and harnesses) and which come to us as proposals.
- The list of bad files the corpus must contain. I will have my Gemini lab build the corpus from that list.
- Nothing runs before I approve the invariants and the budget.

3. /code-review before the gates, as an observing trial.
- On the next five gated product pieces, after the worker's hand-back and before the gates are dispatched, the custodian runs /code-review <PR number> at effort high. Never --fix, --comment or ultra. No REVIEW.md is added for the trial.
- The gates do not see its output and review as now. Its findings are filed as a consult for each piece.
- After the gates, each finding is marked: found by both; found only by /code-review, then checked as real or not; or found only by the gates.
- After five pieces, one consult with those counts and the time and usage it cost. Whether it becomes a standing step is yours to rule.

4. Two audits, after the custodian runs Claude Code 2.1.337 (harness-audit needs 2.1.335 or later).
- In the custodian's session, once, at a quiet moment: /claude-api harness-audit in the repository, covering scripts/hooks/, tools/mods/spatial-guardian/, .claude/agents/ and CLAUDE.md; then /claude-api prompt-audit.
- Report only: the output is filed as a consult, and no proposed diff is applied. You sort the proposals. Anything touching the Guardian, a mod or a setting is mine; the rest you place or drop.

5. Two checks.
- If the custodian or you ever see a message from the other session held, tell me, and I will choose Always deliver for the two of you.
- Before the next platform run I ask for, check that none of the three platform agents is set to Claude Sonnet 4.5 (retired on 2026-11-30) or to Opus 4.8's fast mode (removed). If one is, tell me before the run.
```
