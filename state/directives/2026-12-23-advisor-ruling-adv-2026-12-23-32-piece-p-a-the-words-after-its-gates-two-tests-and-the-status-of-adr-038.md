Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-23-32. The covering fix, piece P-A: the words after its two build gates, two tests more, the lease after a cancel, and the status of ADR-038. It adds to ADV-2026-12-23-26, -28 and -29, and replaces the ceiling of the tests given by message.

Read by me, at d63d2fc16f000b4e95a81e3792bd8de5541dc799: in the engine's stream file, both doc comments of the outcome, the place where it is recorded, and the producer thread's block; in the kernel, the source's end and its completion, and that the pump is the one caller of the completion; ADR-038 on the branch, whole; item 3 of ADR-018 on main; in P-A's form, section 9 on posture and the record of the human's word on ADV-2026-12-22-13. Not read: the two build gate reports, which are not on main. Their verdicts, their words and their answers are taken here from the custodian's message. I read both reports on main before the merge check and compare every fence below with them; a fence that does not equal the report it names comes back to me.

Each fence is the text between two lines of three backticks, with no line break at its end.

1. The verdicts. Both build gates ended PASS WITH NOTES at that head, by the custodian's account: no blocking finding, the human's four terms held, ADR-038's nine clauses held, posture as the form says and as the human's word on ADV-2026-12-22-13 covers.

2. The doc of the outcome, two places, in the architect's words. The reviewer's say the same, and by my reading of the code both are true. The worker sets each as a doc comment and breaks its lines as the formatter asks; the words and their order do not change.

On the field, 309 bytes, sha256 785aa87f08972fb2da68065a36673920cd6ed7d339e5f4aa55ae2a2d59db5f83:

```
What the unplaced-rows statement stated: set on the producer thread just before `produce` returns `Ok` in counted mode. `None` on every other stream, and where `produce` returned an error. A source found changed after that leaves it set: the stream then ends with that error, and no completion is asked of it.
```

On the method, 281 bytes, sha256 30834de7031460dc0788811248b9be1d48b45296bc2b050fcd7d0e01a59fb2e1:

```
What the unplaced-rows statement stated when its read finished, or `None` (every other stream, and a read that ended in an error). It may be set on a stream that then ends as source-changed. Product caller: `kernel`'s `EngineSource::completion`, which is asked only at a clean end.
```

The kernel's source also reads the outcome in its own clean end, before the pump asks for the completion. The reviewer says in its narrow read of item 6 whether "Product caller" is whole with that. If not, its sentence comes to me.

3. "Lease held". The reviewer's sentence goes into both sections of the kernel's results file, 162 bytes, sha256 9120d394626477bd954ace60e95a41b11a15335a4b434252e2ca77fd6a854fa9:

```
The rows printed as 'lease held' give the time from the entry called, or from the end of the stream, to the lease given back; neither is the time a lease is held.
```

The printed rows stay as the log's bytes, and the test's printed row name does not change: the test would otherwise print other than the log on record.

4. The cancel's longest time. The architect's sentence goes into the results section, 159 bytes, sha256 c48bb366f15bc2b63ad9f4dd9d3ad3f0a25946372cf1fa32b2352a77557eddb6:

```
The test did not print the longest of the 20 cancel trials, so it is not recorded here (ADR-018, item 3). No docs/08 verdict is taken from the two cancel rows.
```

No run is made for it. ADR-018 item 3 says that the maximum is always reported, so this is a departure from it, and the closing amendment records it as class 2. From now on every timed cell of this group prints its longest trial beside p50 and p95; P-B's Amendment 2 says so for its runs.

5. The lease after a cancel. Both gates answer yes on one path, and so it came to me, as ADV-2026-12-23-26 item 7 asked. What I ordered in ADV-2026-12-23-29 item 3 holds for the engine's part only; I wrote there that the gates' answer holds where it differs from mine, and it does. Nothing more is wanted of P-A's code. The record says, in the gates' words and beside both lease figures: the lease is back before the engine's own consumer sees the terminal; the data plane answers a cancel frame at once, and the producer may then still hold the lease; a request made at once after it can be refused at its ticket for want of a connection when the other leases are taken; this is so for a tile today and is not new with this piece; the two figures of the first series are the nineteenth of twenty values and bound the engine's part alone. P-B's Amendment 2 carries the same, and its reworded run Q3 prints every refusal of a tile for want of a connection; one such refusal comes to me. A proposed node takes what the shell does and shows when a request is refused so; I grade it when P-B's amendment and its two reads are with me.

6. The two tests nobody has. Both go into P-A, where the code and the claim are: the row limit met with projected columns, and an unreadable row through the stream for publish, which claim C8 covers. The ceiling of the tests, 3,500 lines by my message, is 3,560 for these two; the closing amendment records it with the rest of class 8. Each is written with its mutation, seen red and recorded as the form has it. They are not rows of P-B's Amendment 2, and P-B stays inside its own ceilings. A test that is red at the head stops the piece and comes to me: on the publish path it would be a fault of an export.
   The order: one worker commit of words (items 2 to 5, and the words the custodian names as needing no question); one worker commit of the two tests; then the closing amendment. Then the reviewer reads the final head narrowly, as a gate with a verdict at that head: every fence against the branch, the two tests and their mutations, the suite green. The architect is not asked again, since no product line changes.

7. ADR-038 is accepted. Its status line becomes, 668 bytes, sha256 132e030579517a9a134a276393c4d4a3ff4734501776eb2edbd48ffd33fcb3de:

```
**Status:** Accepted 2026-12-23, by the advisor's ruling ADV-2026-12-23-32 under the human's delegation of 2026-11-13. The words are the architect's; none of them are the human's. Two things stand beside this acceptance. No reader of code 6 exists in the shell yet: it comes with the piece that makes the shell ask for the statement, and until that piece is merged nothing in the app asks for it. And a tile asked for beside one running statement gave its first batch later, by more than the declared comparison allows, on two files of three (`kernel/RESULTS.md`); whether a client lets the statement run beside tiles is the client's to settle and is not decided here.
```

The line "Drafted by" and the rest of the ADR stay as they are. The acceptance holds from the commit that carries this line. The reviewer's narrow read of item 6 says of each of its clauses true or not at the final head.

8. The merge. P-A may merge before P-B. The three conditions of ADV-2026-12-23-26 item 8 stand: the first is checked by the reviewer's narrow read, the second is met by item 7, the third when P-B's Amendment 2 is committed. Before the merge request the branch takes main in.

Nothing here goes to the human. It is in the day's digest.

Work this ruling orders: the two worker commits and the closing amendment of item 6; the reviewer's narrow read at the final head; the sentence on the longest trial in P-B's Amendment 2, and the two test rows taken out of it; the proposed node of item 5; both build gate reports on main before the merge request.
