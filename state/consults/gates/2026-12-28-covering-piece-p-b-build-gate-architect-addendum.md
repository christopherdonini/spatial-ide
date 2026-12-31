ADDENDUM to the architect's gate of covering P-B at 82ac49b3f: read whole 6 of 6; answers changed F9 (its node), and one statement added on row 5 of §2.6; verdict stands; posture (b) changes nothing; beyond the approved member nothing; new findings 2, blocking 0

`cut/covering-unplaced-rows @ 82ac49b3fd410454d32e8b2d3887a4fb6fc03bcf`. Everything here is by reading; I ran nothing. Unless a line is in quotation marks, it is paraphrase.

## 1 to 6

**1. ADR-019 and ADR-020: read whole, yes (HEAD).**
- ADR-019 bears on the piece. The query is validated on the control plane before anything is minted; one single-use ticket that expires is minted; the socket redeems it by its handle alone; a pending ticket already holds a Stream lease. The statement goes that same way, as one more ticket under the same ceilings.
- ADR-019's status is still Proposed, so I cite it for what is built, not as binding.
- ADR-020 is Accepted. It fixes the exact origin that the host declares, the session's token, and no wildcard. The piece touches none of these.
- No answer changes.

**2. The form's Amendments 1 and 2: read whole, yes (MAIN).**
- Reading on to the end after the share for the count, the giving way, and the log lines are in the code as ordered.
- The session log line `candidate-unplaced-rows-cancel-rejected` is in neither amendment's list. My first report already named it.
- Amendment 2 orders that Q4 on BA be called a worst case. `frontends/shell/RESULTS.md` says that the frame times were not taken at rest and stand as a worst case.
- Amendment 1 orders both build gates to open docs/09, ADR-019 and ADR-020. For this gate that is now done.
- No answer changes.

**3. The rulings: all seven read whole, yes (MAIN).**
- ADV-2026-12-22-21, -35, -40 and -42: no answer changes.
- ADV-2026-12-24-32 item 2, and -51 item 8: whichever piece lands second takes the first load out of row 5 of the form's §2.6, and a gate reads it. **Added, since my first report did not say it by name:** done. The code is `hasCoveringFailure: failedCoveringTerminals.size > 0 || unplaced.kind === "failed",`. A tile's failure or the statement's sets it; the first load's does not.
- ADV-2026-12-24-51 also confirms the text of ADR-028's note that F1 rests on. F1 stands.
- ADV-2026-12-24-53 item 4: **F9 changes in one part.** I had said that the point should have a node. It has one, and the advisor rules it once both pieces stand. New words for F9:

  > The statement's failure tells no cause on the strip or in Problems, only in the session log, and each later plan reads the file again. By ADV-2026-12-24-53 item 4 a node already keeps the first point, and the advisor rules it now that both pieces stand. No new node is needed. The same node should also take the second point: asking again after a failure that cannot change.

  What the screen shows for that failure, as that item asks this gate to say: at rest, the general sentence that part of this view failed to load, with no code and no message.

**4. ADR-010 rules 5, 6 and 7: read whole, yes (HEAD).**
- Rule 5: the held rows are a cache built from the file. They are let go at a new filter and at a session's end, no transaction waits on them, and a row that is no longer held is not claimed as complete. Kept.
- Rule 6: the share, the row limit and the lease composition are declared. Kept.
- Rule 7: a failure is both visible (the sentence) and persisted (the session log), and it is asked again at the next plan. Kept. F9 is about how much the screen tells, not a breach of this rule.
- No answer changes.

**5. The branch against main at PBASE, the product lines: read whole, yes** (engine/src, kernel/src, protocol/data-plane, protocol/skp, `client.ts`, `types.ts`; also the README hunks of the engine and the data plane).
- I compared them with §2.1 to §2.6 of P-A's form. **There is no line that neither form orders.**
- Three places that could look unordered are ordered:
  - the `counted` flag and its failure by name: P-A §2.5;
  - `compact_attribute_retention` with a projection: P-A §2.2;
  - the lease dropped at the limit: P-A §2.2.
- One test in kernel/src is beyond P-A's list, `a_counted_stream_that_ends_without_its_count_ends_as_a_failure_never_a_plain_end`. P-A's closing amendment names it, and says that both of P-A's gates accept it.
- One of these lines is no longer true at HEAD: F11.

**6. The bodies of S1 to S17: read whole, yes. Each holds the claim its title makes.**
- They drive the product's own session, tile manager, canvas, status decision and status text. The statement's ends are bytes read by the product's own `FrameDecoder`.
- Replaced by the tests: the SKP calls, the socket, the session log, the instrument counters and deck's `Deck`. The two ceilings are lowered for each test.
- What they do not show, so that nobody leans on them for it:
  - that a row in a real file has no usable box: the engine's tests and E1 carry that;
  - the path from the real socket to the session: E3 carries that;
  - S1's "once" covers one plan and one later move that asks for no tile; S2 carries it over three views;
  - the first conditional batch in S14 runs only under its mutation.
- Their mutations are recorded as red. I ran none.
- No answer changes.

## Posture (b) again: changes nothing

From the text of both ADRs. Who may connect is decided by the origin that the host declares and by the session's token (ADR-020). What a connection may read is decided by a ticket minted on the control plane after the query was validated, used once and soon expired (ADR-019). The statement needs both, exactly as a tile does, and gets no other way in. No query text crosses the data plane. The new terminal code says how a stream ends; it takes no part in who is admitted. The branch changes no session, origin or token code.

**The terms of ADV-2026-12-22-13 item 2, against that text:**
1. No command is added or removed: **holds.** The request is `viewport_query`, the stop is `cancel`, and the socket is attached as before.
2. No file under `capabilities/` changes: **holds.**
3. The member reaches only rows of a file that is already open, under the same filter checks: **holds.** `require_live` stands first, and the filter and the projection are admitted by the same calls before a ticket exists. With an area beside it, the request is refused.
4. Nothing changes in who may connect or how a consumer is admitted: **holds,** by the paragraph above.

## Posture (c): changes, and nothing goes beyond the approved member

**Nothing in what the page may call or send goes beyond the one member that the human approved in ADV-2026-12-22-13.** The page sends `unplaced_rows` as `true` from one place, the session's own request, and as `false` from every other caller. It makes no new call and names no new member. The version text in each request moves with the protocol, as at every change of it. The page also reads the new end with its two facts, which item 1 of that approval accepts by name.

One thing differs from that draft's explanation, though not from its two items: how often the page asks. See F12.

## New findings

**F11. Documentation, must-fix before the merge.** `frontends/shell/src/skp/types.ts`, the doc comment of `unplaced_rows` in `ViewportQueryRequest`, still says "nothing in the shell sends `true` yet". From this piece the session sends it. This is not the human's wording, so it needs no re-gate. Put in place of that clause:

> the session sends `true` in its own request for these rows, and every other request sends `false`

Checked: the one caller with `true` is in `candidateArmSession.ts`; the two stream managers, the first look and the Table give no last argument, and the parameter's default is `false`. I do not have the list in F5 of my first report before me word by word. If this sentence is already one of its eight, F11 is that same item and not a ninth.

**F12. Documentation, for the advisor; no code change and no wait for the merge.** The approved draft explains the fix with the words "reads those rows once for the open file and filter". That holds when the read finishes and its rows stay on the map. It is read again after it gave way to a tile, after a Cancel, after a failure, after a cut by the budget, or when a held row was lost. The form and the advisor's rulings order this, and neither item 1 nor item 2 of the approval sets a number of reads, so every term holds and this does not block. It is named so that the advisor can decide whether to tell the human in one line that "once" means once when nothing interrupts it.

## What stands

Everything else in my first report stands as given: the verdict PASS WITH NOTES with nothing blocking, posture (a) "changes nothing", and F1 to F8 and F10. Nothing in these six readings moves a finding to Correctness or Evidence.

REPORT PATH: state/consults/gates/2026-12-28-covering-piece-p-b-build-gate-architect-addendum.md
No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged: the custodian asked for the reading that the first report names as not done.*
