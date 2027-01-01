VERDICT: FAIL — what the session log can hold is said, at 33cc0880a, reviewer: blocking findings 2

cut/what-the-session-log-can-hold-is-said @ 33cc0880af2c21689a47b366be00d5946196681c

REPORT PATH: state/consults/gates/2026-12-31-what-the-session-log-can-hold-is-said-build-gate-reviewer.md

Both blocking findings are words of one item of KNOWN-LIMITATIONS. They are the advisor's words, not the human's. My replacement words are below under M1 and M2. By AUTONOMY section 31 the worker enters what the advisor rules, with no re-gate. The bug-report form passes as it stands. M3 and M4 are Documentation: must be fixed before the merge, but they do not block.

I read the code. I started no app, opened no log and built nothing.

## 1. The limitation item, clause by clause

| Clause | Finding | Where in the code |
|---|---|---|
| It holds more than the app's own words | True | every row below |
| In ordinary use, the bounds of the features read | True. The line is `candidate-grid-frame-established`, written when the grid freezes, with the exact bounds. `candidate-first-look-view-planned` adds the view box. | `ingestAndMaybeEstablishFrame` and the look's `onTerminal`, `residency/candidateArmSession.ts`; the arm is the shipped default, `DEFAULT_RESIDENCY_ARM` in `residency/residencyArm.ts` |
| When a file cannot be read, its full path | True. The engine's own message carries the path. DuckDB's message for a damaged file does too, as row M-2 of `engine/ADMISSION-RESULTS.md` records. The messages with no path ("descriptor open") come after DuckDB has already read the file. | `open_inner` in `engine/src/dataset.rs`; `SourceDescriptor::of` in `engine/src/descriptor.rs`; `admitDataset` |
| It can contain the account's name | True for a file under the user's profile | the same |
| An open, a reopen or a recover is refused: the log gets the message | True for every typed refusal of the three. A reopen's and a recover's message is written as the block shows it: hidden characters replaced, cut at 1,024 units. | `admitDataset`; `admitProject` in `project/openProject.ts`; `admitRecovered` in `project/RecoveryOffer.tsx` |
| **A filter is refused: the log gets the message** | **Untrue in the ordinary case. M1.** A refused Apply writes `candidate-look-refused`: the code and whether a filter was set, and by design never the message. | `endRefusedLook` in `residency/candidateArmSession.ts`; `applyFilter` in `App.tsx` |
| The message can name a column | True | `IdentityUnusable`, `engine/src/error.rs`; `UnknownColumn`, `engine/src/predicate.rs` |
| A value from the file | True: the smallest negative id; four bounds that contradict the default CRS | the identity check and `convict_or_record`, `engine/src/dataset.rs` |
| **Or a name that the user typed** | **Too narrow. M1.** | `bind_admit` and `parse_and_children`, `engine/src/predicate.rs` |
| Only the session token is removed from a line | True in ordinary use; one exception for the source comment (M4) | `append_redacted` in `state.rs`; `Session::redact` |
| Nothing sends the log anywhere | True of the app. No command returns the log's text, the shell has no network or updater dependency, and the page's one socket is the local data plane. | `lib.rs`, `commands.rs` and `Cargo.toml` of the shell; `streaming/adapterWs.ts` |
| **Nothing deletes an old one** | True of the app. **Too broad as written. M2.** | no removal in the shell outside tests |
| Each start of the app adds a file | True. The name holds the start's second, so two starts within one second share a file (for the comment). | `SessionLog::open` |
| Read the lines before you share them | Advice; right | |

**The four filter lines:**

| When | Line | What is written |
|---|---|---|
| A first look or an Apply is refused | `candidate-look-refused` | the code alone |
| The app's own recovery after a refused Apply is refused too | `filter-recovery-failed` | the message |
| The request for unplaced rows is refused | `candidate-unplaced-rows-refused` | code and message |
| A tile's request is refused | `tile-stream-mint-refused` | code and all fields, not the message |

The Table's own refusal (`refuse` in `table/tableSource.ts`) writes no line when it is typed. The last three lines are reached without special timing, for example after a Recover, or a reopen followed by a refused Apply, when the saved filter no longer fits the data.

**Why "a name" is too narrow.** For a filter that does not parse or bind, the refusal carries DuckDB's whole text. No line of this code limits it to a name. `zone < 1` on a text column takes that path (row C25 of `engine/tests/filter_type_admission.rs`). Text in double quotes is also read as a column name and written back whole. How much of a filter DuckDB quotes is the open run of the ruling's item 7. Until then the narrow claim has no support, and the bug-report form already says "text".

**Where I find the reading wrong.** Its table is right on each of these lines, and it says that `candidate-look-refused` holds no filter text. The ruling's sentence lost that distinction. The reading also missed the uninstaller (M2).

## 2. The bug-report form, clause by clause

- "This issue is public": true.
- The full path with the account's name in it: true.
- Names of columns: true.
- Values from your data such as coordinates: true.
- Text typed into a filter: true. "Can hold" covers the lines that keep only the code.
- Read and replace before you paste: advice; right.

A person who reads only this field knows what to look for. It names nothing that the log cannot hold. A typed CRS name can also be there; I would not lengthen the text for it.

## 3. Beside the other texts

- **Item 74** (a refused Open project): agrees. It gives the code and the shown message, not the fields.
- **Item 67** (the Console's session-log lines): agrees. It speaks of counts.
- **Items 15, 76, 87, 89, 101, 113 and 127** also name the log. None contradicts the new item.
- **QUICKSTART and README** do not speak of the session log.
- **docs/09** does not name it. Its credential line has no condition, and the item does not contradict it.
- **The comment at `SessionLog`** names one exception to the token clause: the host's origin self-check can write the window's address unredacted. Ordinary use does not reach it. It also says that control and direction characters are replaced, not removed.

## 4. The source comment

Each sentence is true. It names two symbols and leaves out the lines that carry the claims, and the exceptions. M4 gives the words. The report it cites is not tracked at this head. It must be on main before the merge, as must the ruling.

## 5. The form as a form

By my own parse, every key and value but the one description equals main's. The description is one paragraph of 459 characters, in plain ASCII.

- **What I know of GitHub's schema:** a textarea takes a label (required), a description, a placeholder, a value and a render, and the description is a text. Nothing in this one breaks that.
- **What I only believe:** that GitHub has no length limit near this size, and that it draws the backticks as code. Only GitHub's own page shows it.

## 6. The words are the ruling's

Yes, by my script:

- The parsed description is main's, one space, and the words of the ruling's item 3.
- The item, with its number and bold marks out and its two lines joined, equals the words of the ruling's item 4.
- The list without the added lines equals main's byte for byte.

## 7. The form of the piece

- **Class:** right. Section 40 (iii) covers KNOWN-LIMITATIONS and docs wording, five lines, the reviewer alone, as the ruling says.
- **Scope:** 9 changed lines of 12, in two files. With M1 to M4 entered it is 10.
- **Order:** the form is its own commit, before the change.
- **No test is owed:** right. One reason given for it is not exact (note N1).

## 8. The security posture

- docs/09: changes nothing.
- How the data plane admits a consumer (ADR-019, ADR-020): changes nothing.
- What the page of the app may call: changes nothing.

## 9. The commit messages

Two commits. Each has one sign-off line and one trailer that names a model. Neither has an email typed in its text.

## 10. CI, and the pull request

I made the checks call once, as the brief allows, and did not look again. The runs exist at the head.

| Run | State at my reading |
|---|---|
| ported-notices (two runs) | pass, pass |
| cfg boundary (PORTABILITY R2) (two runs) | pass, pass |
| every commit is signed off | pass |
| no profile path in the range | pending |
| test · verify:plan · queue/site drift (two runs) | pending, pending |

The three pending runs must be read green before a merge request.

Pull request 539: each sentence of the body is true at this head. After the corrections, two need a change: the one that both texts are the ruling's words, and the one that the item equals the ruled words. They should name the ruling that takes these.

## Findings

### Correctness (blocking)

**M1, KNOWN-LIMITATIONS item 133, the sentence on refusals**

OLD: `When an open, a reopen, a recover or a filter is refused, the log gets the refusal's message, which can name a column, a value from the file, or a name that the user typed.`

NEW: `When an open, a reopen or a recover is refused, the log gets the refusal's message. When a filter is refused, it can get the refusal's code alone, or the refusal's message or details too. A message or details can hold the name of a column, a value from the file, or text that the user typed.`

Clause check:
- The first sentence: `admitDataset`, `admitProject`, `admitRecovered`.
- The code alone: `endRefusedLook`.
- The message: `applyFilter`'s recovery, `issueUnplacedRows`.
- The details: `logMintRefused`, which writes the fields.
- What they can hold: `error_of` and `filter_error_of` in `kernel/src/skp.rs`, which build message and fields from one error.

**M2, KNOWN-LIMITATIONS item 133, the sentence on sending and deleting**

The code supports "the app deletes none". It does not support "nothing". The Windows build ships an NSIS uninstaller (`tauri.conf.json`). As I know Tauri's template, it offers to delete the application data, and that takes the app's local folder with the logs in it. I know this of Tauri and did not establish it in this tree. The words below are true either way.

OLD: `Nothing sends the log anywhere, and nothing deletes an old one: each start of the app adds a file.`

NEW: `The app does not send the log anywhere and does not delete an old one: each start of the app adds a file.`

Clause check:
- Sending: no route found, as in answer 1.
- Deleting: no removal in the shell outside tests.
- Adding: `SessionLog::open`.

### Documentation (must-fix before the merge, not blocking)

**M3, KNOWN-LIMITATIONS, the line before item 133**

The item follows item 130 in the same list, so a reader sees it numbered 131, and the list already has an item 131. Every other jump in the numbers has a comment line at column 0 to prevent this. By my script, 133 is the only item in the file whose shown number would differ.

OLD: `133. **The app's session log can hold more than the app's own words.**`

NEW, two lines with no blank line between them:

`<!-- A line at column 0, so that item 133 starts its own list and renders as 133 (as for item 42, PR #215 gate 1, D-2). -->`
`133. **The app's session log can hold more than the app's own words.**`

**M4, the source comment of item 133**

OLD: `whose append_redacted takes the exact text of the session token out of the page's lines. -->`

NEW: `whose append_redacted takes the exact text of the session token out of the page's lines. The bounds: candidate-grid-frame-established in frontends/shell/src/residency/candidateArmSession.ts. The path: open_inner in engine/src/dataset.rs. The message of a refused open, reopen and recover: admitDataset, admitProject and admitRecovered. A refused filter: the code alone in endRefusedLook; the message in applyFilter's recovery (frontends/shell/src/App.tsx) and in issueUnplacedRows; the fields in logMintRefused (frontends/shell/src/streaming/tileViewportStreamManager.ts). Not in the item: the host's own lines do not pass through append_redacted, and its origin self-check can write the window's address with the token in it, only after a script has sent the window to such an address; two starts within one second share a file; and what the uninstaller deletes was not read. -->`

If the advisor changes M1 or M2, this comment follows.

## Notes

- **N1.** The form says that no program acts on either text. `scripts/plan/rotate-plan-summaries.mjs` reads KNOWN-LIMITATIONS to see whether an item's number exists, and the record checks scan it. None reads the item's words or the bug-report form, so no test is owed. One clause in the closing is enough.
- **N2.** Outside this scope: the field "What happened vs. what you expected" asks for the app's error text word for word. That text can hold the same full path and typed names, and the warning stands only in the next field. A person who leaves the log field empty may not apply it. This is a question for the advisor.
- **N3.** Of the second piece's four lines, those that write a filter refusal's message or fields decide whether M1's second sentence stays true. That piece must read it again.

## Not established

- What DuckDB's messages quote of a filter.
- What the uninstaller deletes, from its own source.
- How GitHub draws the form.
- The end of the three pending runs.

## Files read

**The piece and its inputs:** the diff and the form; the ruling; the reading; the pull request.

**Page, under `frontends/shell/src`:** `diagnostics/log.ts`, `diagnostics/errorHandlers.ts`, `admission/admitDataset.ts`, `project/openProject.ts`, `project/RecoveryOffer.tsx`, and parts of `App.tsx`, `residency/candidateArmSession.ts`, `residency/residencyArm.ts`, `streaming/tileViewportStreamManager.ts`, `table/tableSource.ts` and `skp/client.ts`.

**Host, under `frontends/shell/src-tauri`:** `src/state.rs`, parts of `src/lib.rs` and `src/commands.rs`, `tauri.conf.json`, `Cargo.toml`, the capabilities.

**Engine, kernel and protocol, in part except the first:** `engine/src/error.rs`, `engine/src/dataset.rs`, `engine/src/descriptor.rs`, `engine/src/predicate.rs`, `engine/src/crs.rs`, `engine/tests/filter_type_admission.rs`, `engine/ADMISSION-RESULTS.md`, `kernel/src/skp.rs`, `protocol/data-plane/src/session.rs`.

**Texts:** `docs/09_Security_and_Privacy.md` whole; `governance/AUTONOMY.md` section 40; KNOWN-LIMITATIONS, QUICKSTART, README and CONTRIBUTING by search.

One slip of mine: a look at the older history of the issue-template folder printed one sign-off line of an old commit into my own output. It is not repeated here.

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
