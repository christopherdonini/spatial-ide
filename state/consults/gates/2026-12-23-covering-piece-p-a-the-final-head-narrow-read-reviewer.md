VERDICT: PASS WITH NOTES — covering P-A, the final head c17a51f84; product lines changed 0; test lines 3,542 of 3,560; fences 6 of 6 places; ADR-038 status clauses true 7 of 7; "Product caller" not whole; places that tell the series and not the loop 1 (the pull request's body; none in the tree); mutations red as named 2 of 2; suites green; closing amendment untrue sentences 5; terms 4 of 4
Reviewed: `cut/covering-unplaced-rows @ c17a51f8450b97a3afd0823be074d2946a116b52`. Model: claude-opus-5-6.

**By AUTONOMY §22**
- **Correctness:** none.
- **Evidence:** none.
- **Documentation, all must-fix before the merge, none blocking:** D1 to D8 below. None of these sentences is the human's wording. D1 is the architect's words, fenced by a ruling, so it goes to the advisor. For the rest, the worker or the custodian applies my words with no re-gate, and the PR body lists them.
- **Still open before the merge request:** two macOS checks (answer 8).

| No. | Where | Defect, in short |
|---|---|---|
| D1 | `engine/src/stream.rs`, doc of `StreamStats::unplaced_rows_outcome` | names one of three product readers (answer 4) |
| D2 | `kernel/RESULTS.md`, the lease paragraph | "does not wait for it" is untrue on one path; the paragraph's heading (answer 3) |
| D3 | PR body, evidence on the timed series | tells the series and not the loop (answer 6) |
| D4 | PR body, "the next piece" | the consumer is not named (answer 9) |
| D5 | PR body, "At most 100,000 rows are read" | the limit counts rows handed to the decoder (answer 3) |
| D6 | `closing.md` | five untrue or over-claiming sentences (answer 9) |
| D7 | `closing.md` | the departure from the form's merge rule is missing (answer 9) |
| D8 | `closing.md` | the PLAN node is not named; one id is wrong; the checks need today's facts (answer 9) |

## 1. The range

- **No product line changed.** 14 changed lines lie under the two `src` folders, all in `engine/src/stream.rs`, and all are doc comments. With comment lines taken out, that file is identical at d63d2fc16 and at the head.
- **Files of the two commits:**
  - The words commit touches `docs/README.md`, ADR-038, `engine/README.md`, `engine/src/stream.rs`, `kernel/RESULTS.md`, `kernel/tests/unplaced_rows_skp.rs` and `protocol/skp/SKP-V0.md`.
  - The tests commit touches only `engine/tests/unplaced_rows_statement.rs`.
- **Size from b1d236b34:** tests 3,542 with the JSON fixtures and 3,321 without; product 593 of 750; files 67 of 72. The same script gives the gate's own figures at d63d2fc16.
- **The merge commit** has the parents 1c0ecb986 and b1d236b34. It changes no file of the piece at all.
  - My script expected "none but the form", as the brief and `closing.md` say, so it printed one FAIL (exit 1). I report that as it is and did not run it again.
  - The form is one and the same blob at d63d2fc16, 1c0ecb986, b1d236b34 and the head. The fault is in the sentence, not in the branch (D6, item 1).
  - The merge brought in no Rust or cargo file. Under the code folders it brought four shell files: `WorkingCanvas.tsx`, `candidateArmSession.ts` and two tests.

## 2. The fences

By script, 6 of 6 places, byte for byte:
- All five fences have their ruled size and hash.
- The field's doc and the method's doc each equal their fence whole.
- "Lease held" stands once in each of the two results sections.
- "Cancel longest" stands once, in the first section.
- ADR-038's status line equals its fence, and it is the only line of the ADR that changed.

## 3. The other words

- **K3's doc** (`unplaced_rows_with_an_area_are_refused_by_name_before_any_ticket`): true. `active_leases` sums all three classes. `viewport_query_mint` opens the leased stream before it mints the ticket, so a pending ticket would hold a lease.
- **SKP-V0 §1, the shape:** true. The names, order and types match `ViewportQueryRequest` and `Filter` in `protocol/skp/src/v0/commands.rs`.
- **SKP-V0 §1, the limit:** true. The code takes the smaller of the engine's limit and the request's, and checks `rows_to_decoder >= limit`. No vertex bound exists.
- **D5.** The PR body says "At most 100,000 rows are read", which is looser than the code: rows with no geometry are read and not counted towards the limit. Words: "At most 100,000 rows are handed to the decoder, and a stop there is said."
- **The lease paragraph:** true but for one clause.
  - The order in `stream_inner`, the immediate answer to a CANCEL frame, the refusal at the ticket, the 19th of 20 and the upper bounds all hold.
  - **D2.** The clause at fault is "The shell cancels a stream by the control plane's `cancel` and does not wait for it". The tile manager, the untiled session stream and the Table do not wait. `ViewportStreamManager.supersedeCurrent` does wait for the command's answer. That answer does not wait for the producer, so the conclusion stands.
  - Words: "The shell cancels a stream by the control plane's `cancel` and does not wait for the stream to end, so the same refusal can meet it there."
  - Checked against the code: every manager cancels by `skpCancel`; none waits for the terminal; the producer may still hold the lease when the answer comes.
- **The paragraph's heading:** "The lease figures, in the test's own words." now covers text that is not the test's. Words: "**The lease figures.**"
- **The panic-line sentence:** true as written, "By the code". The log line stands after the last row of (a) and before the first of (b). `first_batch_at` drops the tile's stream after its first batch, and the fetch catches the panic.
- **The owner's index** (`engine/README.md`) **and the generated ADR index:** both right. ADR-038 is among the accepted ones and no longer among the proposed.

## 4. "Product caller": not whole

Three places in product code read the outcome:
1. **The engine's own producer thread,** in `stream_inner`. `stopped_at_the_limit` decides there whether the lease is dropped or given back. Neither gate nor the ruling named this reader.
2. **`EngineSource::next_into`** in `kernel`, at its clean end. A counted stream with no outcome becomes a named failure.
3. **`EngineSource::completion`,** asked only after `next_into` gave `None`.

The caller rule is met, so this does not block. **D1,** for the advisor. Proposed words in place of the last sentence of the method's doc:

"Product callers: the producer thread in this file, which drops the lease where the row limit was reached; and `kernel`'s `EngineSource`, in `next_into` at its clean end and in `completion`, which is asked only after that."

- Checked: each clause is one of the three readers above.
- The rest of both fences is true. The outcome is set just before `Ok`, the check on the source comes after it, and nothing clears it. A changed source then ends the stream with its error, and no completion is asked.
- New words need a new fence. They change comment lines only.

## 5. ADR-038's status line: 7 of 7 true

1. **Accepted, by whom and under what:** by ADV-2026-12-23-32 item 7, under the delegation the line names. I took the delegation's date from the ruling and did not find its own file by name.
2. **Whose words:** the text is the architect's, as both gates found.
3. **No reader of code 6 in the shell:** true. In `frontends/shell/src/streaming/wire.ts`, `TERMINAL_KINDS` ends at index 5. Code 6 is an unknown terminal code there and malformed.
4. **Nothing in the app asks for it:** true. `viewportQuery` in `client.ts` sends `unplaced_rows: false`, and there is no other product sender.
5. **The tile's first batch comes later on two files of three:** true. The rule is met on P and BF and not on S.
6. **What is not decided:** true.
7. **What it takes from the measurement:** it claims no more than `kernel/RESULTS.md` holds.

## 6. The loop told where the series is told

- **Told:**
  - both sections of `kernel/RESULTS.md`;
  - the timed test's module text, the comment above the cell and the printed row name;
  - the form's Amendment 2 with its corrections;
  - `closing.md`.
- The form's §4 and §6 keep their preregistered words and are corrected by the amendment. That is right for an append-only record.
- **Not told, one place: D3,** the PR body. It says the series "stands whole" and then speaks only of one running statement. Words, after "stands whole in `kernel/RESULTS.md`.":

"In its four cells of a tile beside the statement, the test started the statement again and again, not once as the form says; the form's comparison was met in three of them, and the stop stands as met. A second run used one statement started with the tile."

## 7. The two test cases and their mutations

Each mutation was one anchored edit (one anchor line found). Each was reverted at once, and the tree was equal to HEAD and clean after each.

| | Changed line in `produce` | Test, by exact name | Red with |
|---|---|---|---|
| M23 | removed: `pending.push_attr_run(&chunk_attrs, run_start, row);` in the arm `if rows_to_decoder >= limit {` | `the_row_limit_stops_the_unplaced_rows_and_says_so_and_a_file_of_exactly_the_limit_does_not` | ``the stream ended with Some(EncodingMismatch { claimed: "attribute `name` has 3 row(s)", found: "2 row(s)" })`` |
| M24 | `Err(EngineError::Wkb(_)) if unplaced_rows_limit.is_some() => {` made `Err(EngineError::Wkb(_)) if unplaced_rows_limit.is_some() \|\| report_bounds => {` | `every_other_stream_still_stops_at_a_row_it_cannot_read` | `the publish entry: None` |

- **Same words as the worker's report.** Each case goes red for its named fault. M24 touches only the publish plan, the one plan with `report_bounds: true`, and the three earlier streams of that test stay green.
- **The case with projected columns crosses the chunks: yes, observed.** A temporary print, reverted at once, showed for the file of 100,001 named rows: 49 chunks (48 of 2,048 rows and one of 1,697), 7 batches, 100,000 rows handed over, one attribute. The four small cases are one chunk each.
- **A limit to record, not a defect:** M23 turns the test red in the small case, and the test stops there. So the crossing case is not itself seen red. By reading it would be: the last chunk's 1,696 rows would lack their run. No mutation covers the runs of the earlier chunks.

## 8. Green at this head

All in one hold, at c17a51f84. The floor held at the start and at the end, and the tree was clean at the end.

| Run | Result |
|---|---|
| engine's whole suite | rc 0; 71 result lines, 628 passed, 0 failed, 24 ignored |
| kernel target `unplaced_rows_skp` | rc 0; 5 passed |
| `cargo fmt --all -- --check` | rc 0 |
| clippy, `-p spatial-engine --tests` | rc 0; 9 warning lines, as in the worker's log |

- **Shell,** from the worker's log with main taken in: type check, build and tests rc 0; 147 files, 1,826 passed, 1 expected fail.
- **The PR's checks** at 2026-12-23T22:53:29Z: 18 passed, 2 pending, none failed.
  - Both pending are the macOS entry of the Rust workspace, one for the push and one for the pull request.
  - The push's macOS job had first ended cancelled. GitHub's note says "The job was not acquired by Runner of type hosted even after multiple attempts". Both now stand queued again.
  - So macOS has not run at this head yet. The merge request waits for both.

## 9. `closing.md`, sentence by sentence

**D6, five untrue or over-claiming sentences:**

1. **"no path of the piece changed by it but this form, whose text on main holds the branch's."** Untrue (answer 1). Words: "no file of the piece changed by it; this form already had the same bytes on main and on the branch."
2. **"The figures of (c) and (d) stand in the same section, with the sentence that both are near zero"**. Untrue of the first figure of (c), entry called to lease given back. Words: "The figures of (c) and (d) stand in the same section, with the sentence that the second figure of (c) and the figure of (d) are near zero by the order of the code and time the asking loop."
3. **"and does not wait for it"**, in the bullet on the lease after a cancel. The same fault as D2. Words: "and does not wait for the stream to end".
4. **"The test states it and does not assert it."** The test's text says only that the statement runs on a second handle. It says nothing of a database in memory or of the pool's limit. Words: "The test says only that the statement runs on a second handle, and asserts nothing about the pool; `kernel/RESULTS.md` says that the limit is not exercised."
5. **"The line in the log of the second run came from a tile's stream on P"**. This is given as a fact, and it is a reading of the code and the log's order. Words: "By the code and its place in the log, the line in the log of the second run came from a tile's stream on P, cancelled after its first batch."

**D7, a departure that is missing.** The form says in §2.9 that the pull request stays a draft until P-B's gates pass and merges only whole, and that P-A does not merge if P-B is given up. §8 sight 10 and the merge order of §10 say the same. ADV-2026-12-23-32 item 8 lets P-A merge first. An amendment that says it carries the departures must carry this one. Bullet to add:

"- **The merge order (class 2, ADV-2026-12-23-32 item 8).** §2.9, §8 sight 10 and §10 say that P-A merges only together with P-B. P-A may now merge before it. Until P-B merges, the member's true value, the counted end and the engine's entry stand on main with no caller in the shell. Their consumer is piece P-B, node `covering-shell-half-the-file-statements-rows-held-across-views-and-the-count-shown`, gated by `governance/forms/frontends/COVERING-UNPLACED-ROWS-HELD-AND-THE-COUNT-SHOWN-FULL-PREREGISTRATION.md`. The sentence that P-A does not merge if P-B is given up can no longer be kept once P-A is merged; P-B given up then goes to the advisor."

The last clause proposes a rule, so the advisor's word is needed for it or the clause is left out.

**D4,** the same matter in the PR body, which says only "the next piece". The round-8 exemption asks that the PR body and PLAN name the consumer. PLAN does. Words, at the end of "What a user sees": "The consumer is piece P-B, PLAN node `covering-shell-half-the-file-statements-rows-held-across-views-and-the-count-shown`, under its own committed form."

**D8, smaller corrections:**
- **"A proposed PLAN node takes what the shell does and shows then."** Name it: "PLAN node `a-request-refused-for-want-of-a-connection-what-the-shell-does-and-shows`, graded S3 by ADV-2026-12-23-35 item 6, takes what the shell does and shows then."
- **"in the test of claim U9"**: U9 is a test, not a claim. Words: "in test U9".
- **"Checks at c17a51f84"**: add "At c17a51f84 the reviewer ran the engine's whole suite, the kernel target `unplaced_rows_skp`, format, and clippy on the engine's tests, all green, and saw M23 and M24 red again." Then add the state of the two macOS checks at filing.

**The other sentences hold,** against the reports, the commits and the code. Among them:
- the size;
- the range;
- the two corrections of the timed test (fd813345d and 73de59225);
- the loop since 291101fb3;
- the figures of the second run;
- the unit test and section 11 of the third worker report;
- the nine tests that no mutation names;
- ADR-018 item 3;
- P-B's Amendment 2 at 2245ef6b4, whose Y21 has every timed cell print its longest trial;
- the four terms;
- ADR-038's commit.

## 10. The four terms, and posture

1. **No command is added or removed:** holds.
2. **No file under `capabilities/` changes:** holds. None of the 67 files lies there or under `src-tauri/`.
3. **The member reaches only rows of a file already open, under the same filter checks:** holds. The mint checks that the dataset is live, then refuses the member beside an area, then runs the same admission of filter and columns, then opens the statement.
4. **Nothing changes in who may connect to the data channel or how a consumer is admitted:** holds. No session, origin or server admission code is in the range.

**Posture:**
- **(a) docs/09:** changes nothing.
- **(b) ADR-019 and ADR-020:** changes nothing.
- **(c) the page's calls:** changes. `viewport_query` carries one more member, `unplaced_rows` (`ViewportQueryRequest`, `types.ts`, `client.ts`, always `false` today), and can be refused as `skp.unplaced_rows_with_bbox`. No command and no capability is new.

REPORT PATH: state/consults/gates/2026-12-23-covering-piece-p-a-the-final-head-narrow-read-reviewer.md

No call was refused.

---

*Filed by the custodian: the reviewer's read of the last head of piece P-A, narrowly, as a gate with a verdict (ADV-2026-12-23-32 items 6 and 8), whole, as it arrived (16399 bytes, sha256 0938a172a4f33639cbcc6f103e3b99f5b9272594a4d184ddaadd95a43af023da). Its bullet D7 is not taken: ADV-2026-12-23-39 withdraws the leave to merge first, so there is no departure to record. The rest is applied: in the branch at e9c8459ba, in the pull request's text, and in the closing amendment of the form.*
