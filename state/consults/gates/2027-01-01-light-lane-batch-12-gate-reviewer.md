VERDICT: PASS WITH NOTES — light batch 12 at da951ce64, reviewer: items in 1, 2, 3, 4, 5, 6, out none; blocking findings 0.

cut/light-batch-12 @ da951ce644ac159850cb15477eed8cd050f1ecbc

REPORT PATH: state/consults/gates/2027-01-01-light-lane-batch-12-gate-reviewer.md

**Correctness:** nothing blocking. **Evidence:** nothing blocking, but the shell's CI run had not ended when I read it (see below). **Documentation:** three pairs to enter before the merge, two in item 2 and one in item 3. None needs another read of mine.

The order's size and hash equal yours.

## The six items

| Item | 1. Kind | 2. Behaviour | 3. Words | 4. Clauses | 5. |
|---|---|---|---|---|---|
| 1, `BindingCommandEntry` | Kind 3, none of the ten | None | The architect's sentence with D1, word for word; only the line breaks differ | True for all nine binding commands | **IN**; leans on item 2 |
| 2, `BindingCommandHandle` | Kind 3, none of the ten | None | The custodian's, no source | Two clauses do not hold everywhere: pairs A and B | **IN with A and B** |
| 3, `publishSummary`, `publishCancel` | Kind 3, none of the ten | None | Equal to the architect's in both places | True at `publishSummary`; one clause unclear at `publishCancel`: pair C | **IN with C** |
| 4, `crsCatalog` | Kind 3, none of the ten | None | Equal to the architect's | True | **IN** |
| 5, `pickFile` | Kind 3, none of the ten | None | Equal to the architect's | True | **IN** |
| 6, `liveTicketSet.ts` | Kind 3, none of the ten | None | The range dropped, nothing else | True | **IN** |

Item 1 leans on item 2. If item 2 came out, the comment that item 1 points to would again say that every call site rethrows.

**No behaviour changes.** By my script, every changed line is a comment line. The lines that are not comments are the same before and after in each commit, and each block comment ends on the same line as before.

**What reads the files.** `soleCaptureSite.test.ts`, `noCut2Language.test.ts` and `consoleLanguage.test.ts` skip comment lines. `noCoordinateLeak.test.ts`, `surfaceCompleteness.test.ts` and the import scans also read source, but no changed line holds a coordinate access, a host call or an import. I know of no linter configuration for the shell.

## The pairs

None of these is the human's wording. Each item may go in with its pair without another read of mine.

**Pair A, item 2.** The caught value is not always a JavaScript `Error`. `binding_pick_file`, `binding_pick_project_folder` and the publish summary return their failure as plain text on the host, and the page then receives a bare string.
OLD: `` `Error` in scope where it calls this method ``
NEW: `error in scope where it calls this method`

**Pair B, item 2.** Some callers have no error path of their own: `CrsAssertionForm`, and the handlers that call `pickFile`.
OLD: `reaches the caller's own error path.`
NEW: `is handed to the caller.`
Clause check: each of the eight arms throws the same value, so its caller is handed it whether or not it looks. The comment's last sentence already says what happens when nothing catches it.

**Pair C, item 3, at `publishCancel` only.** The panel's `requestExportCancel` writes this very text with `console.error`, so "the console does not" can be read as untrue there. The Console meant is the app's own.
OLD: `the console does not,`
NEW: `the action console does not,`
Clause check: `resolveThrew` takes no message, so the action console has none of it. The same line stands in `publishSummary`, where it is right as it is, so place this pair by function.

## The call sites of item 2

There are nine calls of `recordNamed("binding-command", …)` outside the tests.

| Call site | Error in scope | Handed on unchanged | Where the text then goes |
|---|---|---|---|
| `publishSummary` | Yes | Yes | `askSummary` catches it and shows it as a refusal, unless a later ask replaced it. Not in the log |
| `publishExport` | Yes | Yes | `settleExportOutcome` catches it; the panel shows it. Not in the log |
| `publishCancel` | Yes | Yes | Two callers, see item 3. Not in the log |
| The dev-only export in `publish/client.ts` | Yes | Yes | As `publishExport` |
| `crsCatalog` | Yes | Yes | See item 4 |
| `pickFile` | Yes | Yes | See item 5 |
| `pickProjectFolder` | Yes | Yes | At a save, the notice shows it and the log does not have it. At Open project nothing catches it, so the global listener logs it |
| `dataPlaneAttach` | Yes | Yes | As in my batch 11 report: the log has the text from `table-failed` or the global listener |
| `logSessionEvent` | No, its handler takes none | No | Dropped |

- **The one exception** is right: only `logSessionEvent` drops its error.
- **The sentence on the session log** holds for each. I also looked for the host writing these errors itself. It does not: the export commands log only fixed texts that hold no error.
- **The fixed sentence in the Console:** the comment says only that it names the session log, and it does. What that sentence tells the operator is another matter; see lead 1.

## Items 3 to 6 at their own callers

**Item 3**
- `publishSummary` has one caller, `askSummary`, which the suites' hook also uses. It shows the text and writes nothing to the session log.
- `publishCancel` has two callers. The panel's Cancel writes the text with `console.error` and shows nothing of it. The Jobs tab's Cancel catches without looking and shows only that nothing was cancelled.
- "The caller has the real text" holds for both, in the sense that each is handed it.

**Item 4**
- `CrsAssertionForm` has no arm for a failure. The rejection reaches the `unhandledrejection` listener, which writes the text to the session log and shows the banner. The sentence covers that with its global handler.
- The second caller is a hook for the suites, and it hands the promise to whoever called the hook. The sentence holds there too.

**Item 5**
- `pickFile` is called by `handlePick` (Open) and `handleRelink`, both through `takeSlot`. Neither catches, and the buttons start them without waiting, so the global listener writes the text.
- `pickProjectFolder` has no such comment. The line above it says it is recorded as `pickFile` is and rethrown unchanged, which is true. Nothing is owed there.

**Item 6**
- `skp/client.ts` still holds `call`, which throws the `SkpCallError` that the comment means.

## The batch's questions

- **Bounds:** six commits, five files, 30 lines added plus removed, one file in each commit. Every changed line belongs to a listed item.
- **Line references:** none moved. All five files, `recorder.ts` among them, have the same number of lines at base and head. Four references in forms cover a changed line. Three are pinned to older commits; one in the ADR-035 close-races form is not, and it points where it did before.
- **Other comments with the same fault:** I found none in `frontends/shell/src`. The comment above the panel's `requestExportCancel` says the error is logged; that is true of `console.error` only, not of the session log.
- **Custodian's checks:** I rest on `checks.log`. It names this head; the lane's script is clean, and `verify-cites` and `verify-quotes` exit 0.
- **Commit messages:** one sign-off line in each, no email typed in the text.
- **CI had not ended.** Of eight rows, three had passed: `ported-notices` twice and `every commit is signed off`. Five were pending: `typecheck · build · vitest · cargo test` twice, the `tauri build` twice, and `no profile path in the range`. Read their end before the merge, at the head that carries the pairs.

**The pull request's text, as claims**
- The table, the counts and the explanations of items 1 to 6 are true.
- Two lines must change when this report is filed: that the gate has not run, and the "open" cells.

## The posture sentences

- docs/09: **changes nothing.**
- How the data plane admits a consumer (ADR-019, ADR-020): **changes nothing.**
- What the page may call: **changes nothing.**

## Notes for the advisor, older than this batch

1. **The Console's fixed sentence is untrue at more places than the list has.** ADV-2027-01-01-08 item 6 names a failed attach. The session log also lacks the text after a failed summary, export or cancel, and after a failed folder picker at a save. The sentence still tells the operator that the details are there.
2. **The catalogue form keeps its loading line after a failed call.** `CrsAssertionForm` then shows that it is loading for as long as it stands, beside the global banner.

**A correction to my batch 11 report.** Under item 1 it first says that `resolveThrew` is called in eight rejection arms, and that seven rethrow. The right count is nine arms, of which eight rethrow. Its conclusion and D1 stand.

## What I did not establish

- The end of the pending CI runs, and the head they belong to: the permitted call does not print it.
- That none of the four open pull requests changes one of the five files. That needs their heads, beyond the order's places.
- Any run of my own: I ran no test and built nothing.

I made only the two `gh` calls the order allows. The worktree is at the same head with a clean tree. My one script is in D:/wt-data/light12-0101/gate/r, and nothing of mine is running.

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
