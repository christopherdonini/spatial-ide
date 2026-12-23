VERDICT: PASS WITH NOTES — lead A, narrow read of the words: files 4 of 4; code lines changed 0; the item equal to its fence yes, the comment's sentence yes; clauses of the item true 10 of 10; places right 5 of 5; findings of the gates still open 0; sentences of the closing amendment untrue 3; checks green 14 of 20 (6 still running, 0 red); posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: `cut/a-failed-tile-is-asked-for-again @ d03e9ce5195f693cb1ee0b5fd414181b5fb15bfc`

REPORT PATH: state/consults/gates/2026-12-23-a-failed-tile-stream-lead-a-the-words-narrow-read-reviewer.md

**What the merge waits for**
- Nothing in the two commits blocks, and the branch needs no new commit.
- The closing amendment, still a draft, needs the four corrections below (three untrue sentences, one omission). A fifth is optional. None of these words is the human's, so no re-gate is needed.
- Six check entries were still running at 04:23Z. The custodian reads their end.

Correctness: none. Evidence: none. Documentation: C-1 to C-4, in the closing draft only.

# 1. The merge commit

My script `n1.mjs` ended with 0 failed comparisons, exit 0. It shows:
- The parents are e732a01f3 and b47de7625 (MAIN), and the head's parent is the merge.
- Against MAIN the piece's nine files differ and no other, at the merge and at the head.
- `KNOWN-LIMITATIONS.md` at the merge is MAIN's 364154 bytes, an empty line, then the piece's item with `106.` changed to `107.` and nothing else.
- Of the piece's files, only that one differs between e732a01f3 and the merge.
- Every file that differs between e732a01f3 and the merge is one that main changed. Apart from `KNOWN-LIMITATIONS.md`, each has MAIN's bytes.

**What main changed since the base cb9498560, under frontends/ and kernel/**

| File | Change |
|---|---|
| `frontends/shell/src/skp/types.ts` | `SKP_VERSION` from 0.18 to 0.19; the only product line |
| `frontends/shell/src/admission/RefusalBlock.test.tsx` | the version string in test data |
| `frontends/shell/src/admission/admitDataset.test.ts` | the version string in test data |
| `frontends/shell/src/project/saveProject.test.ts` | the version string in test data |
| `frontends/shell/src/skp/client.test.ts` | the version string in test data |
| `frontends/shell/src/skp/__tests__/fixtures.test.ts` | one new test for the row-number refusal |
| `kernel/src/skp.rs` | a comment |
| `kernel/tests/own_row_number_column_skp.rs` | a new test file |

**Does the piece rest on any of it? No.**
- The piece's test file and suite name no protocol version, and no `skp/0.18` is left in frontends, kernel or `protocol/skp/src`.
- Beneath them, `engine/src/dataset.rs` now refuses a file that has its own column named `file_row_number`. The fixture has no such column: `engine/src/fixture.rs` does not contain the name, and the generator writes no attribute column.
- `engine/src/stream.rs` and `engine/src/wkb.rs` are unchanged, so E1 and E2 still speak for the head.
- Main has moved on to 49b59e4a9 since, in records only (state, governance, site).

# 2. The commit of words

- It changes four files: `KNOWN-LIMITATIONS.md`, `frontends/shell/e2e/README.md`, `candidateArmSession.ts` and `candidateArmSession.failedTile.test.tsx`.
- In the two source files, 15 changed lines are all comments. The one statement among them, `tilesEndedShort.clear();`, is unchanged before its end comment.
- No string, test or code line changed. `git diff --check` exits 0.

# 3. The item and its comment

- The item equals its fence (821 bytes, hash as ruled). The comment ends with its fence (188 bytes, hash as ruled).
- Nothing above the item changed.
- Number 107 is the next free one; MAIN's highest is 106.

| Clause (paraphrased) | True | By |
|---|---|---|
| Rows before the unreadable one can be missing | yes | `produce`: the error returns with `pending` unsent |
| Item 31 names rows that stop a stream | yes | item 31; no full list is claimed |
| A row cut short stops it too | yes | the "truncated" refusal in `wkb.rs`, reached by `push_wkb`; E1 (a) |
| An area's rows are sent in batches | yes | `flush` in the row loop |
| Rows collected for the next batch are not sent | yes | the same early return |
| A readable feature can be missing for lying in the same area | yes | follows from the two rows above |
| At rest, in view, within budget, the quoted sentence shows | yes | `settledState`; `emitResidencyStatus`, where the over-budget branch comes first |
| A later pan or zoom asks again | yes | `isTileWhole` as the manager's `isTileResident`; the comment names the exceptions |
| Not shown while the area loads | yes | the flag set in the failure branch, then `candidate-fill-progress` at the plan |
| It comes back when the same row stops it again | yes | `onTerminal`, then `emitResidencyStatus` |

The comment's last sentence is also true. `onCameraChange` cuts candidates to `capacity`, and skips them when the over-budget flag stands and `headroomDespiteOverBudget` is false.

# 4. The five places

Each equals its new text byte for byte. Together they are the whole change of their three files.

| Place | True | By |
|---|---|---|
| W1, three places set the flag | yes | exactly three assignments to `true`; `settledState` needs `hasPlanned` for each |
| W2, the clear in `reissueUnrestricted` | yes, but it repeats itself | `clearAllTiles` in the same function; see N-1 |
| W3, the exception in `relinquishFill` | yes | the guard on `markTilePartial` |
| W4, the order of the comments | yes | M13 stands 370 characters and M2 180 before F1's `it(` |
| W5, the README entry | yes | `attachRefusal` throws, so exit 1; `launched: false` gives exit 2; an error caught in `main` gives exit 2 |

On W4, the worker counted 365 and 175 characters. Both counts are within 500.

**N-1, a nit, not owed.** W2 says "every tile is let go here" twice. The fault is in `pairs.json`: the architect's words were meant for the whole comment, and the pair replaced only its end. The sentence is true and not worth a new commit. If the line is touched again:
- OLD: `// every tile is let go here and a clean end deletes the key: every tile is let go here, so no failure stands in the new generation; this also bounds the set`
- NEW: `// every tile is let go here, so no failure stands in the new generation; this also bounds the set`

# 5. What the gates asked for

| Finding | Closed by |
|---|---|
| Architect 1 and 3; reviewer D-4 | the item and its comment |
| Architect 2; D-1 | W1 |
| Architect 4 | W2 |
| D-5 | W3 |
| D-3 | W4 |
| D-2; the architect's note on exit code 2 | W5 |
| Architect 5; D-6 | the closing draft |
| E-1, E-2 | check 3 completed |
| E-3 | the proposed node, on main in `governance/PLAN.yaml` |

Neither closed nor taken in: none. One further gap was named by neither gate, C-1 below.

**The closing draft, by bullet**

| Bullet | Result |
|---|---|
| The size | true: 854, nine files, 931; every file within its own ceiling |
| R5 | true. I ran `verify-mutation` at d03e9ce51 against MAIN: exit 1, the one miss named, 13 found |
| Two mutations | each sentence true, but an omission: C-1 |
| E1 | true but for the sentence on the debug port: C-2 |
| A limit of the repair | the first sentence true, the last untrue as written: C-3 |
| The search of the model | true; "but for one" should say one kind: C-5, optional |
| The words after the gates | untrue in its last clause: C-4 |
| Main taken in | true |
| The gates | true; the three filed reports have the same text as the copies I was given |

For <NARROW>: PASS WITH NOTES, with this report's path.

**Corrections**

**C-1.** §4.4 of the form asks that any other failure be recorded by name. The draft does this for M11 and not for M10. The worker's log of M10 shows ten red tests, and §4.4 names three of them.
- OLD: `M11 turns F4, F5, F6 and F9 red too.`
- NEW: `M10 turns F1, F2, F3, F4, F6, F9 and F10 red too, and M11 turns F4, F5, F6 and F9.`

**C-2.** With either of the two store words set, the exit is 2.
- OLD: ``An app already on the debug port ends the run in exit 1, not 2; `frontends/shell/e2e/README.md` says so now.``
- NEW: ``An app already on the debug port ends the run in exit 1, and in exit 2 only when one of the two store words is set; `frontends/shell/e2e/README.md` says so now.``

**C-3.** A second camera change can also come while the stream still runs, and the queue or the budget can hold the ask back.
- OLD: `The next one does.`
- NEW: `The first one over that area after the stream has failed does, unless the queue's limit or the over-budget flag holds it back.`

**C-4.** The README's clause on another error that ends the run stands in neither gate's words, only the matter does. The commit also changed the part of the item's comment that names the rulings.
- OLD: ``each in the words of one of the two build gates (``
- NEW: ``the ruling's texts byte for byte and the rest from the findings of the two build gates; the item's comment names the second ruling too (``

**C-5, optional.** That kind holds 142 alarms, not one.
- OLD: `but for one, which is older than this piece`
- NEW: `but for one kind, which is older than this piece`

# 6. The checks

Read at 2026-12-23 04:23Z; `headRefOid` is d03e9ce51. There are 20 entries. The pull request is a draft and mergeable.

| Check | Entries | Conclusion |
|---|---|---|
| every commit is signed off | 1 | success |
| no profile path in the range | 1 | success |
| test · verify:plan · queue/site drift | 2 | success |
| ported-notices | 2 | success |
| typecheck · build · vitest · cargo test | 2 | success |
| cargo fmt --check (workspace and src-tauri) | 2 | success |
| cfg boundary (PORTABILITY R2) | 2 | success |
| tauri build (NSIS, build-only, no signing) | 2 | success |
| cargo test --workspace (windows-latest) | 2 | **running** |
| L1 portable correctness (ubuntu-24.04) | 2 | **running** |
| L1 portable correctness (macos-latest) | 2 | **running** |

None is red, and no macOS job was cancelled. I saw none missing, but I compared with no list of required checks.

# 7. Posture

- (a) docs/09: changes nothing.
- (b) how the data plane admits a consumer (ADR-019, ADR-020): changes nothing.
- (c) what the page may call, its commands or `capabilities/`: changes nothing.

# Files read

- **Given:** `ruling.md`, `pairs.json`, `gate-architect.md`, `gate-reviewer.md`, `check3.md`, `worker.md` and `closing.md`, whole.
- **In the piece's checkout:** the commit of words, whole, and `broken-row.mjs`, whole. In part: `candidateArmSession.ts`, `tileViewportStreamManager.ts`, `residencyStatus.ts`, `lib.mjs`, `stream.rs`, `wkb.rs`, item 31, the test file's comments, the generator and `verify-mutation.mjs`. Main's changes under frontends, `kernel/src` and `engine/src`.
- **From main's objects, through that checkout:** the form from §4 to its amendments, the build worker's report, and the proposed node.
- **The build worker's logs:** M10 and M11, and two lines of their summary.

**Not read:** the rest of the branch's diff, the note for ADR-028, ADV-2026-12-22-33 and -37, main's changes in the engine's new tests and in the protocol's fixtures, and the logs of the checks.

# Departures

- I ran `verify-mutation` once at the head. It is a text check that only reads git, and one sentence of the closing draft rests on it. Its exit 1 is the one the draft records.
- I wrote two files in `D:/wt-data/leada-words-1223/r/w`: `n1.mjs`, and `form.md`, a copy of the form from main for reading.
- One git call named a revision that does not exist. It printed nothing and changed nothing.

No call was refused.

---

*Custodian's filing note (2026-12-23): the reviewer's narrow read of the merge commit and the commit of words, filed whole (11611 bytes, sha256 6a7c03549256d74e38c63bc2ace0952c0f0b28cc98e7beecd9d774e148f4f850).*
