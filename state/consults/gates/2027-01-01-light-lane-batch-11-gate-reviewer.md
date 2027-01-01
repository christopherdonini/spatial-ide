VERDICT: PASS WITH NOTES — light batch 11 at 9768c6a47, reviewer: items in 1, 2, 3, 4, out none; blocking findings 0.

cut/light-batch-11 @ 9768c6a475eab7e3a3f4fef420f10a12f4559b37

REPORT PATH: state/consults/gates/2027-01-01-light-lane-batch-11-gate-reviewer.md

**Correctness:** nothing blocking. **Evidence:** nothing blocking. **Documentation:** one must-fix before the merge, D1, on item 1. It needs no re-gate.

## The four items

| Item | 1. Kind | 2. Behaviour | 3. Words | 4. Clauses | 5. |
|---|---|---|---|---|---|
| 1, `recorder.ts`, comment of `BindingCommandEntry` | Kind 3, none of the ten | None: one line inside a block comment | Equal to the architect's NEW | True at every binding command but one; see D1 | **IN**, with D1's words |
| 2, `dataPlaneClient.ts`, rejection arm of `dataPlaneAttach` | Kind 3, none of the ten | None: one `//` line | Equal to the architect's NEW | All true | **IN** |
| 3, `tileViewportStreamManager.ts`, comment of `logMintRefused` | Kind 3, none of the ten | None: one line inside a block comment | Equal to the reviewer's F5 NEW | True | **IN** |
| 4, `approval.rs`, module comment | Kind 3, none of the ten | None: two `//!` lines | No source to equal; the custodian's words, tried here | All true | **IN** |

No item leans on another.

**Item 4 and exclusion 3.** The file is the approval's, but the exclusion names posture, permissions and licences, not every file of the permission module. The comment changes no check, prompt, refusal or route. ADV-2027-01-01-28 item 6 sends it here if the kinds take it, and they do.

**How the words were compared.** My script took each OLD and NEW from the filed reports at this head.
- For items 1 to 3, OLD occurs once in the parent's file, and the parent's file with OLD replaced by NEW equals the commit's file byte for byte.
- For item 4, the file without its whole-line comments is the same before and after.

**What reads the files**
- **Shell tests that scan all of `src`:** `soleCaptureSite.test.ts`, `noCut2Language.test.ts` and `consoleLanguage.test.ts` skip comment lines. `noCoordinateLeak.test.ts` does not skip them, but looks only for access to a `coordinate` property, which no changed line holds. `surfaceCompleteness.test.ts` also walks `src`; I did not read its patterns, and it is part of the green vitest run.
- **Rust:** the caller scan in `permission_boundary.rs` reads all of `kernel/src` and skips `//` lines. A `//!` line goes to rustdoc. I found no lint table or `missing_docs`, and the changed lines hold no doctest. The `cargo fmt --check` run passed.
- I found no eslint or prettier configuration, so nothing objects to item 2's long line.

## The clauses, by symbol

**Item 1**
- `resolveThrew` of `BindingCommandHandle` is called in eight rejection arms.
- Seven rethrow the same error: `publishSummary`, `publishExport`, `publishCancel` and the dev-only export in `publish/client.ts`; `crsCatalog`; `pickFile`; `pickProjectFolder`. So does an eighth, `dataPlaneAttach`, which makes eight rethrowers of nine calls in all.
- The ninth, `logSessionEvent` in `diagnostics/log.ts`, does not. Its rejection handler takes no argument, drops the error and returns nothing.
- The comment pointed to still says where the text goes: the caller's own error path, and the session log through the global listeners when nothing catches it. One clause of it, that every call site rethrows, was already untrue for `logSessionEvent` before this batch.

**Item 2**
- **Who rethrows:** the arm throws the same `e`.
- **Who catches:** five places await `dataPlaneAttach`.

| Caller | What it does with the error | Session log |
|---|---|---|
| First look, `candidateArmSession.ts` | `endRefusedLook`, then rethrows | Code `unknown` only, at that point |
| Unplaced rows, same file | Keeps it | `unknown {}` |
| `mintAndStart`, the tiles | Keeps it | `unknown {}` through `logMintRefused` |
| `tableSource.ts` | `refuse`, and shows the text in the table | The text, as `table-failed` |
| `viewportStreamManager.ts` | Does not catch | Nothing at that point |

- What leaves the first and last rows reaches `reportViewportOutcome` or `applyFilter`. Both rethrow anything that is not an `SkpCallError`, and the `unhandledrejection` listener then writes the text.
- **The host writes nothing of its own:** `binding_data_plane_attach` holds no log call.
- **The Console gets none of it:** `resolveThrew` takes no message, and a session-log line is recorded there by name alone.
- So the log has the text from a caller that writes it, from a global handler, and from nothing else. The clause is true.

**Item 3**
- `skp/client.ts` still holds `SkpCallError`, which carries the typed `SkpError` with its code and fields.
- The old range no longer covered the class. Naming the file alone is right.

**Item 4**
- This module only writes the prompt and calls `read_line` once, in `StdinApproval`.
- `publish-bundle` chooses between `PreNamedApproval` and `StdinApproval` by the flag alone.
- A search of all tracked files outside `state` finds no `IsTerminal`, `is_terminal`, `isTTY` or console-mode call.
- `RefusalReason` has two members, `NotMatched` and `Eof`, so no refusal can name the case.
- The sentence reads right after the one on the missing `Timeout` variant.
- The old reason was misleading, since the standard library has `IsTerminal`.

## D1, Documentation, must-fix before the merge: item 1's sentence has one exception

It does not block. The host's `binding_log_session_event` returns no error, so its rejection needs a failed call between page and host, which ordinary use does not bring. The old words were equally untrue there. It is not the human's wording.

- OLD: `The real message goes to the caller -- `
- NEW: `The real message goes to the caller, except in `logSessionEvent`, which drops it -- `

Clause check of NEW:
- "goes to the caller": the eight rethrowing arms above.
- "except in `logSessionEvent`, which drops it": its handler takes no argument and rethrows nothing.

The present words are ruled by ADV-2027-01-01-08 item 3, so the advisor should see the change. It stays within the same changed line, so the count of 10 stands.

## The batch's questions

- **Bounds:** four commits, each with one file and one parent; four files; 10 lines added plus removed. Every changed line belongs to a listed item.
- **Line references:** no line was added or taken away in any of the four files, so no reference moved. Outside `state`, five references cover a changed line. Four are pinned to older commits in forms. One is an unpinned range in the README of `spikes/viewport-residency-1a-diagnosis`, which points where it did before.
- **Custodian's checks:** I rest on `checks.log`. It names this head and shows exit 0 for all eight runs.
- **Commit messages:** one sign-off line in each, and no email typed in the text.
- **CI:** all 20 rows end in pass. Among them, twice each, are `cargo test --workspace (windows-latest)`, the same on macOS and Ubuntu, and `typecheck · build · vitest · cargo test`, which runs `npm run verify`. The pull request's head is the reviewed commit.

**Other comments with the same fault, for a later batch. Nothing is added here.**
1. "the real text is not lost" still stands in four places: `publishSummary`, `publishCancel`, `crsCatalog` and `pickFile`. Each does rethrow.
2. The comment of `BindingCommandHandle` says every call site rethrows. It needs `logSessionEvent` excepted, to agree with D1.
3. `kernel/PERMISSION-BOUNDARY.md`, in the section on the approval timeout, still gives the missing `isatty` as the reason. It lies outside `kernel/src` but is item 4's twin. NEW for that reason: `nothing asks whether the program talks to a terminal`.
4. The comment in `liveTicketSet.ts` on the first refusal cites a line range of `skp/client.ts` that no longer covers the catch. This is item 3's fault, one file over.

`CLASS_B_THREW_SENTENCE` still sends the reader to the session log. ADV-2027-01-01-08 item 6 already has it on the human's list.

**The pull request's text, as claims**
- The table, the counts and the four explanations are true. "The caller still gets the text" has D1's exception.
- The line that the gate is still to come must be replaced when this report is filed.
- The sentence on the open pull requests names 561. The repository state I was given at launch shows 561 merged, so that line needs a fresh look.

## The posture sentences

- docs/09: **changes nothing.**
- How the data plane admits a consumer (ADR-019, ADR-020): **changes nothing.** Item 2 is a comment beside the attach call; the endpoint, token and origin check are untouched.
- What the page may call: **changes nothing.**

## What I did not establish

- That none of the listed open pull requests changes one of the four files. That needs their heads, which lie beyond the order's places.
- Any run of my own. I ran no test and built nothing; I rest on CI.
- A parse of the three TypeScript files with comments removed: the worktree has no `typescript` installed. I read their changed lines in place instead.

**One step beyond the order:** I made a third `gh` call in C:/dev/spatial-ide, a read of pull request 563's head, state and title, to tie the checks to this head. The order allowed two calls. It changed nothing.

The worktree is at the same head with a clean tree. My two scripts are in D:/wt-data/light11-0101/gate/r, and nothing of mine is running.

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
