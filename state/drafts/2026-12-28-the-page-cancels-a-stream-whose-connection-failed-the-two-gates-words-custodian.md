# The two form gates of the piece that cancels a failed stream: where their words differ

By the custodian, 2026-12-28, for the advisor (ADV-2026-11-27-10 item 2: two gates' different words for one place go to the advisor).

The form: state/drafts/2026-12-28-the-page-cancels-a-stream-whose-connection-failed-form-draft-4-after-its-gates-custodian.md. Everything in it that differs from the text the gates read comes from one of the two reports; the places below hold the custodian's choice between them.

**The gates.** Architect: FAIL, three blocking findings, all words, none the human's; "once they stand in an amendment before code, I see no need for a second gate". Reviewer: PASS WITH NOTES, nothing blocking. Both: the place is right, no place of a stream is missing, the three postures change nothing.

## 1. `TICKET_TTL`, section 2.5

- Architect: with no such call the ticket stays until its dataset is closed or the process ends, and it keeps its lease for as long as its producer has not ended.
- Reviewer: with no such call the ticket keeps its lease until its producer has ended, its dataset's session has ended or been closed, or the process ends.
- **In draft 4: the reviewer's.** The architect's leaves out the end of a session by the file watcher, which cancels the ticket too (`SessionInvalidator::end_generation`).

## 2. Claim C3

- Architect: a stream that `startStream` gave up itself (a decode failure, a poisoned sink) gets no such cancel.
- Reviewer: one that `abandonStream` ended gets none; one the page had cancelled before its connection failed gets a second, which stops nothing.
- **In draft 4: both, joined,** with "does no harm" for "stops nothing": by the architect's answer 3 the second cancel can be the one that arrives first, and then it is the one that stops the stream. C1 says "once by this change".

## 3. The gaps, section 5

- Architect: a connection that neither opens nor fails; a stream that the data plane ends by a frame before it redeems the ticket, as at its ceiling on streams.
- Reviewer: the same second gap, with its three occasions named; not the first gap.
- **In draft 4: both,** and one sentence that the gap is left on purpose. Closing it would go against C3 and block on sight 1. Is it right to leave it?

## 4. The comment of `startStream`, section 2.5

- Architect: the first clause is untrue, since a decode failure also ends a stream with no end frame and gets no cancel. Reviewer: true once built.
- **In draft 4: the architect's words.**

## 5. The note on ADR-019, the advisor's words, not touched

- Both gates: the note quotes "An unredeemed ticket is swept and its slot freed"; Decision 5 has a small "an".
- The reviewer alone: the last sentence names what such a ticket waits for as a call, the close of its dataset or the end of the process. The end of the dataset's session by the file watcher frees it as well. The architect read every clause as true.

## 6. The questions

1. The words of 1 to 4: as they stand in draft 4?
2. The note of 5: which words?
3. The architect's FAIL is on words alone. Is it closed under AUTONOMY section 31 once the ruled words stand, with no second gate?
4. The kernel's own timer: ADV-2026-12-27-65 item 3 left it to the form's architect. The answer is now in section 2: not in this piece, a node of its own if it is wanted. Shall I open that node, or does it wait until a run meets one of the gaps?
