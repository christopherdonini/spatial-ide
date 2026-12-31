VERDICT: PASS WITH NOTES — the drop-path test at e2a007da3, architect: E4 held yes; claims more than the product promises no; a route left with no test none; documents now untrue 1; blocking findings 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

Reviewed: cut/the-drop-path-test-is-ordered-by-the-producer @ e2a007da3, by reading alone.

**1. E4: held.**
- The name is the same. So are the closing assertions: one event with reason ObservedChange, then none for 200 ms.
- E4 asks for one event on the drop path. ADR-035 Decision 3 defines that path as `EngineSource`'s `Drop`; it does not require that nothing was read.
- Only `Drop` can end this session. There is no watcher and no later query, and the test never takes the terminal. The worker's M-1 agrees.
- Both orders follow from the code. The third send cannot finish before the first take, which comes after the change of the file. `record_source_changed` runs before the mark `PRODUCER_FINISHED`. One batch stays queued, so the terminal has a free slot.
- The batch count does not depend on time: this route uses `BatchSizePolicy::default()`, which is `SizeOnly`.

**2. No more than the product promises.**
- The doc limits the claim to a drop after the producer has finished, and says `Drop` stays a best effort before that. This matches `end_session_if_source_changed`, `Drop for EngineSource`, kernel/README.md and ADR-035's "A change nobody has ended emits nothing". No guarantee is made or taken away.
- One document is now untrue: SOURCE-WATCHER-PREREGISTRATION.md, section 4, still places E1 to E4 in `kernel/tests/session_end_event.rs` (N1).
- The PLAN node's title and two older kernel forms also name the old place, but as dated history. ADR-035 and kernel/README.md stay true.

**3. No longer covered: nothing to record.**
- What goes is a redeemed source, dropped with no batch taken, whose producer finished alone. `Drop` reads only the recorded finding, never how much was taken, so it is the same product route.
- With no batch taken, nothing in the test can hold the producer back until the file is changed. That is the race this piece removes.
- Pending sources that are dropped keep E5 and E7 in `kernel/src/skp.rs`.

**4. Resting on trace marks: in keeping.**
- docs/08 says nothing of traces. ADR-018 governs cancellation figures, and this test derives none. Its 60 s only turns a hang into a named failure.
- ADR-004 Amendment 4 is kept: nothing reaches the wire. The limit of one traced stream per run is kept by the test's own process.
- The mark is not a product promise, but its place is now something a test needs: after the record of the change. `slice_budgets.rs` already relies on it as the last stamp.
- This is half said in the engine. The comment at the stamp in `engine/src/stream.rs` says its position matters and that the post-check lies inside that window. It does not say a test needs the mark after the record. If it moved above the record, this test would fail only now and then (N2).

**5. Posture.**
- (a) docs/09: changes nothing.
- (b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing. The test redeems a ticket through the existing factory.
- (c) What the page may call: changes nothing.
- The diff has two files, both under `kernel/tests`.

**Findings**
- **N1, Documentation, before the merge, does not block.** The place of E4 in SOURCE-WATCHER-PREREGISTRATION.md, section 4. Settled by one appended, dated line there; no line above it is edited, and no re-gate is needed. Words: "E4 is in `kernel/tests/session_end_drop_path.rs` since the piece THE-DROP-PATH-TEST-IS-ORDERED-BY-THE-PRODUCER; section 4's sentence on where E1 to E4 are is read with this line." Not the human's wording. Checked: the test is in that file and gone from the old one.
- **N2, a node or a light-lane line, not this piece** (its form bars product lines), does not block. Settled by one comment at the `PRODUCER_FINISHED` stamp: "It also stays below `record_source_changed`: `kernel/tests/session_end_drop_path.rs` drops its source at this mark and expects the change to be recorded." Checked against both files.
- **N3, for information, nothing to do.** E1's doc still lists E4 among the tests that fail under E1's mutation. By reading that holds, since `Drop` reaches the same `SessionInvalidator::end_generation`. The report shows no run of that mutation on the new test; the doc words it as expected, not observed.

**Not checked**
- I ran nothing. The 20 green runs and the three mutations are the worker's; M-1 is the reviewer's to repeat.
- I rest on no CI test row: they still run at this head. So I say nothing of macOS or Linux results, and the node does not close on this read.
- I took the checkout's commit from its folder name. Its test file matches diff.txt.
- Not verified: the sizes, hashes and line counts in the worker's report.

REPORT PATH: state/consults/gates/2026-12-30-the-drop-path-test-ordered-by-the-producer-gate-architect.md
No call was refused.

---

*Filed by the custodian as the architect gave it, unchanged.*
