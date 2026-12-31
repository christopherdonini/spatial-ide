VERDICT: PASS WITH NOTES — the host registers what the client sends at df4b43c25, reviewer: blocking findings 0

REPORT PATH: state/consults/gates/2026-12-31-the-host-registers-what-the-client-sends-build-gate-reviewer.md

Reviewed: cut/the-host-registers-what-the-client-sends @ df4b43c25515d14520e68cb3e0d262ec4420b2cd

- Correctness: none.
- Evidence: none.
- Documentation, must fix before the merge: none. Five comment places can go in a later light batch (answer 5).

## 1. The patch is applied as given: yes

- I wrote out the diff from the form's commit (2e2312baf) to df4b43c25. It is 2843 bytes with sha256 0a034b92b468295fe60fd68216f356c0d70d1c88bc1b8d9bb7bceddff95c098b, and `cmp` finds it identical to the patch file, byte for byte.
- That commit changes one file, `frontends/shell/src/console/surfaceCompleteness.test.ts`. The commit before it adds the form alone, so the form stood first.
- **Class:** right. AUTONOMY section 40 (iii) names tests for the five-line form and the reviewer alone. I read the `Out-of-scope` line first: no product line changes, and no category of (ii) is touched.
- **Scope:** right. One file.
- **Count:** 22 added and 1 removed, 23 of at most 40.
- **One correction to my brief:** the helper decides for four tests, not five: the three older ones in the block on the host's own list, and the first new one. The form and the pull request say three older tests, which is right.

## 2. The helper, `deriveHandlerListFromLibRs`

I ran the helper's own three expressions, taken from the committed test file, over variants of the real `lib.rs`. As committed it reads 20 entries, 11 of them not `binding_`.

**A live entry hidden.** The tests go red, so this is the safe direction.

| Case | What the helper does | In today's list? |
|---|---|---|
| `//` inside an attribute's string, entry on the same line | the entry is lost | No. The one attribute is a cfg without a string, on its own line |
| The same, entry on the next line | read correctly | No |
| An opening `/*` in an attribute's string, a real block comment later | the entries between are lost | No |
| A line comment that holds `])` | the block ends there and all later entries are lost | No. This is the older block search, unchanged by the patch |
| An entry without `commands::` | missed; the doc comment says so | No |

**A dead entry kept.** The tests stay green, so this is the unsafe direction.

| Case | What the helper does | In today's list? |
|---|---|---|
| Nested block comment, entry after the inner close | the dead entry counts | No block comment stands in the list |
| Nested block comment, entry before the inner close | the dead entry is dropped, correctly | No |
| A cfg that is never true, or a debug-only cfg | the entry counts; the doc comment says cfg is not evaluated | Only the e2e seam entry has one, and that is intended |
| A whole earlier list inside a block comment | the dead list is read instead of the live one | No. `generate_handler!` stands once in the file |
| A second `invoke_handler` further down | only the first list is read | No |

**Read correctly:**
- a commented-out line;
- a trailing comment that names a command;
- a block comment across two entries (both dropped);
- `/*` inside a line comment, with or without a later close;
- `//` inside a block comment, with a live entry after it.

Each unsafe case was already there before the patch, when every commented-out entry counted. The patch only narrows them, and none can occur in the list as it is written today.

**The helper's doc comment:** nothing in it became false, but it is incomplete. It does not say that comments are taken out. The new comment inside the function says so. That comment's first sentence, that only live entries count, is wider than the code in two cases. The cfg case is stated in the doc comment above it. The nested comment is stated nowhere. No operator can observe either, so I do not block on it.

## 3. The two new tests

**They hold what their names say,** at the level of names in source text. The worker's two mutation logs and diffs are consistent with each other and with the code, so I did not repeat them.

My own trials, each made alone in the tree, run, and taken back with an empty status after it:

| Trial | Result |
|---|---|
| A. `commands::binding_pick_file,` commented out in the host's list | Red: only the older test that every class-B row is registered. The helper's change also strengthens an older test |
| B. The helper reads comments again, and `viewport_query` is commented out | All 16 green. So the first recorded mutation needs the helper's new line |
| C. An extra `commands::ghost,` in the host's list | Red: only the first new test |
| D. One letter dropped from the event's name in `publish/client.ts` | Red: only the second new test |
| E. Both emit calls in `commands.rs` send a plain string `"publish://other"` | All 16 green (blind spot) |
| F. The client's cancel sends `cancel_all` through `call<CancelResponse>(...)`, with the old call left in a comment | All 16 green (blind spot) |
| G. `viewport_query` under `#[cfg(debug_assertions)]` | All 16 green (blind spot) |

**What they cannot see:**
- **A command registered elsewhere:** a second handler list, or a plugin's own commands.
- **A command absent from a release build** (trial G). The doc comment states this limit.
- **A client that sends through a form other than `call("name"`.** Examples are a type argument, single quotes, or a name held in a variable. If the host still lists the old command and no comment names it, the test goes red. If a comment still names it, it stays green (trial F).
- **Comments on the client's side.** The client's reader does not take comments out, so a commented-out `call("...")` counts as sent. The two sides are not treated alike.
- **An emit or a listen by a plain string** (trial E). Today both emits and the one listen use the constant.
- **The shape of a request, an answer or the event's payload.** Only names are compared.

None of these is claimed by the tests' names, the form or the pull request.

`verify-mutation` over the range: exit 0, both new tests have a recorded mutation that names them.

## 4. Documents

- **Counts:** a search of tracked files found no record that counts this file's tests.
- **Line cites:** the ones I read stand in older forms and in state records of earlier work. The two in the forms that I saw whole are historical: one is pinned at an older commit, the other reports a run at that head. Neither is a claim about the file now.
- **ADR-027, decision 4** says the build fails when a command in the handler list has no registry row. Before this patch that was tested for `binding_` commands alone. Now a non-`binding_` command is tied to the registry through the client's list. The sentence is truer than before and needs no edit.
- **Rust test T-1 in `commands.rs`** checks three of the eleven commands in the same list. It overlaps, does not conflict, and stays right.
- **The pull request's body:** I checked each sentence against the diff, the logs and my trials, and all are right as of its writing. One must change after this gate: that the gate has not read it yet.

## 5. The worker's three remarks

None is owed in this piece. All three are right, and all fit one later light batch, so the patch stays as given. Suggested words:

1. **"seven" and "an eighth", older than the patch.** Leave the number out, so that it cannot go stale again.
   - In the file's header: "The seven SKP command" becomes "The SKP command".
   - At `deriveSkpCommandSetFromClient`: "The seven SKP command names" becomes "The SKP command names", and "If an eighth command is ever added" becomes "If a command is ever added".
   - The same stale count stands in `frontends/shell/src/skp/client.ts`, in the comment inside `call`: "which of the seven commands" becomes "which of the commands". The worker did not name this one.
2. **The header does not name the two comparisons.** Incomplete, not wrong. Add at its end: "Two comparisons with the host's source stand here too: its handler list against the commands the client sends, and the name of the publish progress event on both sides."
   - Clause check: the first is the test on the eleven commands, the second is the test on the event name.
3. **The helper's doc comment does not say that commented-out entries are passed over.** Incomplete, not wrong. Add at its end: "Comments are taken out of the block before it is read, so a commented-out entry does not count. A block comment inside another is taken out only up to the first close, so an entry after that close would still count."
   - Clause check: the first sentence is trial A and the worker's first mutation, the second is my nested-comment case.

These are my words, not the human's wording.

## 6. The security posture

- docs/09: this change changes nothing.
- How the data plane admits a consumer (ADR-019, ADR-020): this change changes nothing.
- What the page of the app may call: this change changes nothing, since the host's list is read by a test and not edited.

## 7. The commit messages

Both commits: one sign-off line, one co-author line with a model in it, and no at-sign outside those trailers.

## 8. CI

Seen once. The branch's published head, as this worktree knows it, is df4b43c25. The runs exist, and some checks are listed twice because two runs each cover them.

- **Ended, pass:** cfg boundary (PORTABILITY R2), twice; ported-notices, twice; every commit is signed off; no profile path in the range.
- **Not ended when I looked:** "test · verify:plan · queue/site drift", twice; "typecheck · build · vitest · cargo test", twice; "tauri build (NSIS, build-only, no signing)", twice.
- None had failed. The merge still needs the pending ones to end green.

## Notes

- N1. The client's reader counts a commented-out `call("...")` as sent. Giving it the same treatment as the host's list would close trial F's comment half. That is a code change for a later piece, not owed here.
- N2. The pull request's sentence on the gate needs its update before the merge.

## Not established

- The end of the pending CI jobs.
- Whether another test of the shell, such as `skp/client.test.ts`, would turn red on trials E, F or G. I ran only this one file.
- Whether any trial compiles in Rust or passes the type check. They were read as text only.
- That the command list `gh` printed belongs to df4b43c25 by its own words. It prints no commit id, and I matched it by the branch's published head.
- The full text of each line cite in the state records. I read them cut to a fixed width.

## Files read

- D:/wt/two-checks-1231/frontends/shell/src/console/surfaceCompleteness.test.ts (whole)
- D:/wt/two-checks-1231/governance/forms/frontends/THE-HOST-REGISTERS-WHAT-THE-CLIENT-SENDS-PREREGISTRATION.md (whole)
- D:/wt-data/two-checks-1231/in/adv-2026-12-31-56.md and two-checks-corrected.patch (whole)
- D:/wt-data/two-checks-1231/logs: both mutation diffs, the four vitest logs, the type check after the change, and the end of verify-test-claims
- In part, under D:/wt/two-checks-1231: `lib.rs` (the handler list), `commands.rs` (T-1) and matching lines of `publish.rs`, in frontends/shell/src-tauri/src; `skp/client.ts`, `publish/client.ts` and `console/surfaceRegistry.ts`, in frontends/shell/src; docs/adr/ADR-027-action-console-and-display-truth.md; governance/AUTONOMY.md, sections 21d and 40
- The pull request's body and its checks, once each

My scripts and seven trial logs are in D:/wt-data/two-checks-1231/r, 36 KB in all. The tree is clean at df4b43c25, and nothing of mine runs.

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
