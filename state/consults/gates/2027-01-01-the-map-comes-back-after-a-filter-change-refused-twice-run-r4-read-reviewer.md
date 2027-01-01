VERDICT: PASS - run R4 of the empty map at 117209188, reviewer's reading: looks 2.3 and 2.5 are whole before the cancel reached them; section 6 point 5 is not met

REPORT PATH: state/consults/gates/2027-01-01-the-map-comes-back-after-a-filter-change-refused-twice-run-r4-read-reviewer.md

**1. The two looks.** Times are the last six digits of the run's milliseconds, for order only. Press and socket: `r4.json`. Poll and line: the session log.

| | 2.3 | 2.5 |
|---|---|---|
| poll: connection in use | 698780 | 705813 |
| press | 699188 | 706733 |
| poll: active 0, live 2, idle 2 | 699781 | 706829 |
| new look's socket made | 700993 | 708404 |
| "superseded" Completed line | 701021 | 708404 |

- The cancel's arrival in the kernel is not recorded. It was asked before the new look's request, so before the new socket. The code decides the rest.
- `produce` in `engine/src/stream.rs` returns a cancelled error if it sees the cancel before its end. That error is queued and ends the stream as ProducerFailed.
- A cancel that meets a batch waiting for credit goes to `discard_queued` in `adapter_ws.rs`, which never gives Completed.
- So Completed means the whole look was produced before the cancel took effect, and every batch was sent.
- No connection was still held. The producer gives it back before its clean end. The polls agree: live stayed at 2, while a cancelled connection is discarded.
- The page was behind: it read the end only after the change, hence "superseded".
- Not told: whether production ended just before or just after the press.

**2. Change 2.4.** The code foresaw this end; the form did not name its words. Production had ended cleanly (poll 703801: active 0, live 2, idle 2), but a batch still waited for credit when the cancel came, so it was discarded. `discard_queued` names this case, and a test in `protocol/data-plane/tests/candidate_a.rs` covers it: `an_owner_cancel_on_a_source_that_then_ends_without_failure_is_a_producer_failed_terminal_with_no_credit_granted`. The form's "not Completed" and ProducerFailed hold; its `engine.cancelled` does not. The text stands only in the session log.

**3. A stopped look that went on working.** Nothing shows one. All 12 cancels were answered "requested", each asked before the next look. Each look has one end line. No poll read more than one connection in use (77 polls, one each second, so a shorter overlap is not excluded).

**4. C1.** It stands as written; no OLD and NEW. It speaks of the order of asking, and all 12 show it. For the closing record, a fact beside R4's row, the form unchanged: nine ended `engine.cancelled`, one by discard after production had ended, two whole before the cancel took effect.

**5. Another run.** None is needed. Nine looks were stopped while producing. Two limits to state: set 1's looks ended before each press, so it tested no cancel; and R4 met no refusal, so it shows nothing about W2.

Finding: Documentation, does not block: record 2.3, 2.4 and 2.5 as in point 4.

I ran two small reading scripts from my gate folder. The checkout is clean at 1172091880b467af7ab67173505a08a6092f0655.

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
