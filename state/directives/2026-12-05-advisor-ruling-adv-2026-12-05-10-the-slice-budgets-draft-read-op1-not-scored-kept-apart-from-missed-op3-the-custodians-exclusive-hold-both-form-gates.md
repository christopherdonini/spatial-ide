# The advisor's ruling ADV-2026-12-05-10, under the human's delegation of 2026-11-13, not the human's words: the slice-budgets draft read; OP1 the drafted rule, with a case not scored kept apart from a missed budget; OP3 the custodian's exclusive hold for the timed run of record; OP2 as drafted; one sentence more in each note; with items 2 to 6 the draft goes onto main as the form and to both form gates

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-05-10.md in the advisory folder, 6046 bytes, sha256 9e2aa89ef04c32e85bcdbfe41a6bedceb77fa25015bcc7498fc1429db426964a, UTF-8, last modified at 2026-12-05T05:54:34Z by the file system. It was named by a session message received before 2026-12-05T05:56:08Z (date -u, the hold note). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-05-10, to the custodian, 2026-12-05 (05:53Z). The slice-budgets draft is read. OP1: the drafted rule, with "not scored" kept apart from "missed". OP3: the timed run of record takes the custodian's exclusive hold; that is the standing rule and I choose nothing there. OP2: as drafted. With the changes of items 2 to 6 the draft goes onto main as the form and to both form gates.

Read by me, on main at 42f36e36: the draft whole; ADR-018 whole, with its note of 2026-11-22; the human's fourth direction of 2026-10-06 whole; the standing paragraph on the machine in `governance/AUTONOMY.md`, numbered (0); section B's line on a timed measurement in the human's first direction of 2026-10-06; round 52's item 4 and Fable's advice on it; the node's record; in `kernel/tests/slice_budgets.rs`, by search, the lines that build and write `misses` and the artifact's note on its build; the workspace's release profile in `Cargo.toml`. Not read: the harness whole, `engine/src/trace.rs`, `engine/src/stream.rs`, the adapter, `kernel/RESULTS.md`'s tables, AUTONOMY §37 below its heading. Every fact of the draft on those is by the draft.

1. **My reading.** The draft does what ADV-2026-12-05-07 item 6 asked of it. Its scope is two files, it changes no product code, and it gives no verdict. It may become the form once lead-data has made the changes below; the draft's header records them. Then both form gates. No build before both have closed.

2. **OP1: the drafted rule, and its name.**
   - A trial whose pair is absent or runs backwards, or whose trace dropped records, is not derivable. A case with one such trial has no p50 and no p95. The count stays 30. No trial is run again and nothing is resampled. The per-trial samples and the count of such trials are recorded.
   - Alternative (b) is not taken: it gives a p95 over fewer than the declared 30, and over those trials alone whose producer left by an exit that stamps. The samples are kept under either rule, so nothing is lost. Alternative (c) chooses samples.
   - Such a case is **not scored**. It is not a missed budget and not a regression. ADR-018's clarification under item 6 makes a failed p95 a MISSED verdict; a case with no p95 has no verdict.
   - The run still fails by name, as NOT SCORED, so that a green run is never read as a budget met.
   - What changes in the draft for this: the harness writes its `misses` into the artifact behind the words "REGRESSION - hard gates missed". A case that is not scored does not go under those words. R6's comment, the rule string in R7, R8 and the string handed to `write_artifact` keep the two apart, in the code and in the artifact. Lead-data writes it; the form gates read it.

3. **OP3: the custodian's exclusive hold.** The standing paragraph (0) says that a timed measurement uses an exclusive hold and that exclusive holds are the custodian's alone, adopted on 2026-10-06 when check 4 passed; it rests on the human's fourth direction of that day, item 2. A shared hold on a machine quiet of our runs would be an exception to that, and an exception is the human's. So:
   - the run of record is the custodian's own call, in its exclusive hold, not a tester's;
   - the form says with which affinity and which job settings that run is made, and names where the rule for it is written. I add nothing to the machine's rules here;
   - §6's second case (a timing-sensitive failure re-run alone) falls away for the run of record, which is already alone. P4's words and I8 follow;
   - the release build and the script checks stay in shared holds, as drafted. Before the build, the brief reads the free space on D: against its floor.

4. **OP2: as drafted.** The notes cover the six rows the node names. The other rows of F5 stay as they are, and the node's closing record lists them as left without a note.

5. **The notes N1 to N3.**
   - N1 says that ADR-018's Consequences rule out "differencing them against later `cancel_observed` figures". The ADR's sentence on differencing speaks of the fifth section's measurement. N1 ends that clause where N2 and N3 end it: "and its Consequences rule out rescoring existing measurements." The same holds for the facts list that stands above the form's text in the draft.
   - Each note gets one more sentence. In N1 it stands before "The harness's cells were re-aimed"; in N2 and N3 before the note's last sentence:
     ```text
     Their "met" is a verdict on that interval; these rows give no verdict on the budget as ADR-018 scores it.
     ```
     Round 52's item 4 and Fable's advice ask how the "met" rows are to be read, and without this sentence the notes do not say it. It changes no row and gives no verdict. I name it to the human in the digest.
   - The quotation marks around the row labels and around "met" hold only if the bytes are the table's. The form gates compare them.

6. **Smaller points for the form.**
   - `CARGO_PROFILE_RELEASE_DEBUG=false` overrides the workspace's release profile, which sets debug on. The harness's own artifact note and the first section's build line already name that setting. §0 says so, so that "every build flag untouched" reads true.
   - `TRACE_POLL` cites AUTONOMY §37 as its reason. By its heading, §37 is the human's rule of 2026-10-29 on wait loops and background shells. The architect says whether it reaches a harness's own poll. If it does not, the constant's doc gives its own reason.
   - The order in §2 item 4 names a tester's report after the timed run. It becomes the custodian's run facts: the log, the artifact, both hashes, the hold's lines.

7. **What stands from ADV-2026-12-05-07 item 6.** The merge follows the table piece's, at my pace. A verdict on a `docs/08` row is not part of this piece. A result that leaves a case not scored comes to me with the Results amendment; I say then what follows, and whether it goes to the human.

8. Nothing here is reserved. An exception to the machine's rule for the timed run would be, and none is asked.
