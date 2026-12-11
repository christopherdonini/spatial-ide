# text-id-opens-for-the-session-by-row-position: the reviewer's narrow read of the E-N1 commit 4fa563aa (ADV-2026-12-01-03 item 5)

*Filed by the custodian from the reviewer's final message, below the rule, with the two-space indent the harness adds removed. Nothing is changed. The reviewer (claude-opus-5-5) was dispatched as logged at 2026-12-01T06:21:59Z, and its message was received before 2026-12-01T06:32:24Z (date -u, the hold note). By the facts script, its records run from 2026-12-01T06:21:16Z to 2026-12-01T06:23:33Z, 26 on claude-opus-5-5; its calls: Bash 30, SubagentHandback 1; 15 of its calls name the main checkout only as the shell's starting folder, and its final message names it once, to say it opened nothing there. 7167 bytes, sha256 c2ce3531bf200e3b21118f879c24744a5875f7de3bd55195ad43bd4dc011933f. This read is no gate verdict and takes no gate-log row. Its words are the reviewer's.*

---

NARROW READ: text-id's commit 4fa563aa (reviewer): holds. Reviewed cut/text-id-opens-for-the-session-by-row-position @ 4fa563aa4d3131813de5146d8e8a784a05f151c1, parent 8acd4015624bd32d2c58f652795d22e09039427e. This is not a gate verdict.

**1. Does the commit stay within item 4? Yes.**
- **Scope.** `git diff --numstat 8acd4015 4fa563aa` shows `10 0 frontends/shell/e2e/admission-remediation.mjs`. That is one file, ten insertions, no deletions. No product source changes (`git diff --stat 8acd4015 4fa563aa -- frontends/shell/src` is empty).
- **Where the lines are.** `git blame` at 4fa563aa gives this commit only lines 658–667. Two byte-diffs confirm the rest is unchanged:
  - old 1–657 equals new 1–657;
  - old 658–end equals new 668–end.
- **Untouched code.** `readConsoleRows` (:205–220) and `openAnotherAndWaitForClose` (:229–261) are not changed.
- **What the step now does at (b)** (`choose("(b)", true)`, :733), before the click at :669:
  - :660 calls `readConsoleRows`, which expands the Console.
  - :661–665 wait with `waitForCondition` for `.console-disclosure` `aria-expanded` to read `"true"`, with a 10_000 ms bound.
  - :666 fails the step by name if that bound runs out: `TEXTID' ${stepId}: the Console never expanded within 10s, so the closes before the click could not be read (…)`.
  - Only then does :668 read `known`. :668 is unchanged; it was :658 at the parent.
- **Same wait as the helper.** Diffed against the helper's :232–238, the new :660–666 differ only in indentation, the `TEXTID' ` prefix and "click" where the helper says "open". The predicate, the bound and the order are the same.
- **Nothing else of the step changes.** The `known` read, the click, the close-row wait (:670–679), the summary, settle and canvas checks, and the return string are byte-equal to the parent.
- **What the guard `if (waitForClose) {` (:658) does for (a) and (d).** (a) at :700 and (d) at :723 call `choose(stepId)` with the default `false`. For them, :658 evaluates one local boolean to false and skips :659–667. It makes no `await`, no page call and no DOM read, and it throws nothing. Its only purpose is to keep the new block out of (a) and (d), the same way :668's ternary and :670's `if` already did at the parent.
  - Taken literally, :658's test is a new line that (a) and (d) execute. In effect it is a no-op for them. I read that as within item 4.
  - The custodian's line in the next amendment should therefore not say that (a) and (d) execute no new line.

**2. Do the three mutation runs at 8acd4015 stand for the new head? Yes.**
- The mutations change only `AdmissionPanel.tsx`, whose bytes are the same at both heads (the source diff is empty). So the app under test is the same.
- **M-25** failed at :653 (`the choice was not offered within 10s`) inside `choose("(a)")`. That is before :658 at both heads, and every line it ran up to there is byte-equal.
- **M-a** failed at the `formShown` check: :688 at the parent, :698 now. That is before `choose("(a)")` is reached. Every line it ran is byte-equal; only the line number moved by 10.
- **M-d** failed at the declaration-form check: :712 at the parent, :722 now. On the way it ran `choose("(a)")` whole and `openAnotherAndWaitForClose` (unchanged). At the new head its path would also evaluate the guard at :658 once, to false, with no effect. No other line it ran differs.
- The failure messages are byte-identical at both heads.
- The 7 steps that ran after `TEXTID'` in each mutation run (old 724–end equals new 734–end) are byte-equal too.
- E-1's pass at 8acd4015 does not stand for the new head, and the route rightly runs E-1 again.

**3. Can (b) now pass without the close of (d)'s open, and is E-N1 closed?**
- **E-N1 is closed.** The gap it named was that `choose` skipped the helper's expansion wait before reading `known` (narrow read at 8acd4015, E-N1). (b) now reads `known` exactly as the helper does: expand, wait for `aria-expanded="true"` with a named bound, then read.
- **What remains is the helper's own limit, not new.** In ConsolePanel.tsx at 4fa563aa:
  - `aria-expanded={expanded}` (:83) is set in the same render that still shows the stale `entries` state (:43, :67).
  - The live list arrives only when the effect's `sync()` → `setEntries(live)` (:45, :51, :59) re-renders.
  - So the `aria-expanded` signal proves the Console is expanded, not that the live rows are on the page.
- **Ordinary use cannot reach it.** The stale-read case still needs React's one deferred re-render to fall between the harness's CDP calls. There are now at least four round trips between the expanding click and the read of `known`: the first `waitForCondition` evaluate plus the three in `readConsoleRows`. Before, there were two. This needs timing inside a single round trip, so it does not block. ADV-2026-12-01-03 item 2 already accepts it.

**4. Posture**
- **(a) docs/09: changes nothing.** Test code only. It reads one DOM attribute and clicks the Console's own disclosure, which the helper already does. No new data, path, log or credential is touched.
- **(b) ADR-019 and ADR-020: change nothing.** No control-plane admission ticket and no data-plane origin admission is touched. The step's opens and their order are unchanged.
- **(c) what the page may call: changes nothing.** No new `window.__SPATIAL_E2E__` hook and no new command. The new lines use only `page.evaluate` over `.console-disclosure`, through `readConsoleRows`, the same way the helper does.

**5. Findings**
- Blocking: none.
- Evidence: none. The residual in item 3 is the helper's own, accepted by ADV-2026-12-01-03 item 2. If it is recorded anywhere, the record should say that the wait is "as the helper waits", not that it proves the live rows are on the page.
- Documentation: none in this commit. The new comment at :659 is accurate.
- Mutations: none run; none is needed for items 1 or 3.

**Departures from the brief**
- Besides `git show`, `git diff` and `git blame`, I read the worktree file at 4fa563aa directly with grep and sed. I also ran `node --check frontends/shell/e2e/admission-remediation.mjs`, which passed. The worktree's HEAD was 4fa563aa throughout.
- Nothing was written in D:/wt/textid or D:/wt/read-1201m. `git status --porcelain` in D:/wt/textid was empty before and after.
- I opened nothing under C:/dev/spatial-ide, no transcript, and no temp-folder file. No hook refused a call.

Files read:
- D:/wt/textid/frontends/shell/e2e/admission-remediation.mjs
- D:/wt/textid/frontends/shell/src/console/ConsolePanel.tsx (at 4fa563aa, via git show)
- D:/wt/read-1201m/state/directives/2026-12-01-advisor-ruling-adv-2026-12-01-03-text-id-e-n1-closed-after-the-four-runs-b-waits-for-the-console-recovery-f3-to-the-s3-node.md
- D:/wt/read-1201m/governance/forms/frontends/TEXT-ID-OPENS-FOR-THE-SESSION-BY-ROW-POSITION-PREREGISTRATION.md (Amendments 27–28)
- D:/wt/read-1201m/state/consults/gates/2026-12-01-text-id-opens-for-the-session-by-row-position-series-2-at-8acd4015-tester-report.md
- D:/wt/read-1201m/state/consults/gates/2026-12-01-text-id-opens-for-the-session-by-row-position-correction-at-8acd4015-reviewer-narrow-read.md
