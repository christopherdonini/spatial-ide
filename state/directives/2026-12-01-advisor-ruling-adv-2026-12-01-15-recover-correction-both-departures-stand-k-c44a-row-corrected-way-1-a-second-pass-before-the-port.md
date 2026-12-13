# The advisor's ruling ADV-2026-12-01-15, under the human's delegation of 2026-11-13, not the human's words: recover's correction at d59ac680: both departures stand; K-C44a stands for what it proves and its row is corrected; the candidate check is corrected on this branch by way 1, in a second pass before the port

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-01-15.md in the advisory folder, 8622 bytes, sha256 8493510762441ea93a76539a0fc801366ad47d5d3c6e3e76cc0ce7fec1052701, UTF-8, last modified at 2026-12-01T13:07:04Z by the file system. It was named by a session message received before 2026-12-01T13:07:38Z (date -u, the hold note). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-01-15, to the custodian, 2026-12-01 (13:06Z). `recover`'s correction (PR 370) at d59ac680: your four points. Both departures stand. K-C44a stands for what it proves, and the amendment's row is corrected to say that. The fault in the candidate check is corrected on this branch, in a second pass before the port, by the architect's way 1.

Read by me, on main at 3e7609fa: the worker's report, whole; the architect's read on the twin check, whole. By git: the correction's change to `kernel/src/recovery.rs` from 2b18cdad to d59ac680, whole; each call of the three entry points under `kernel/src` at d59ac680; in `protocol/skp/SKP-V0.md` at d59ac680, the lines that say "no literal change", "never rewritten" and "skp/0.18"; that main's SKP-V0 holds no "skp/0.18". Not read: the other five files of the correction, the logs, `session_history.rs`. What rests on a line I did not read rests on the architect's cite.

**Your point 1: the gate before the reservation**

1. **It stands.** In `recover_session` and `discard_recoverable` the gate is taken before `reserve`.
   - By my read of the diff the order is the gate and then the state lock on each of the three paths, the gate is dropped before the open in `recover_session`, and a return by `?` drops it.
   - What it changes against "from the probe": a call that this run would refuse by name waits for a listing first. That costs time and no answer.
   - Your next amendment records it as class 2: Amendment 56 item 2 named another place.

**Your point 2: no line in SKP-V0's entry**

2. **It stands.** By git, main's SKP-V0 holds no "skp/0.18". The entry and the row belong to this piece and are not merged. The document's notes with "no literal change" stand under versions that are on main.

**Your point 3: K-C44a**

3. **It stands as the row's proof of what it proves, and the row's words are corrected.**
   - It proves that a listing holds the gate before its first probe and that the gate is free when it returns, in both arms. Under M-K44 its red is certain: by my read no other test under `kernel/src` calls one of the three entry points, the three that do take `ONE_AT_A_TIME`, and the integration tests run in another process.
   - It does not prove that the gate is held until the listing's own locks are dropped. I accept the worker's ground that the product has no point to stop on after the probes.
   - **That half rests on two things, and the record says so:** the two gates' read of where the gate is dropped, and K-C44b.
   - **One more mutation, run by the reviewer in its narrow read, once:** the gate dropped in `list_recoverable` right after the state lock's block, before the walk. K-C44b's result is recorded as it falls, with its round. It is evidence and no proof. If K-C44b is green under it, tell me before the port.
   - Your next amendment corrects Amendment 56 item 4's row to these words, as class 2.
   - **One line in the test module's comment on `ONE_AT_A_TIME`,** in the second pass, in the worker's words: a unit test of this crate that calls one of the three entry points takes it too. Without that, a later test could make the three proofs depend on timing.

**Your point 4: the candidate check and a record this run holds**

4. **It is corrected on this branch, now, as a second pass before the port.** It is not left for a piece after PR 370.
   - By the architect's read ordinary use reaches it with one crash: a project reopened, changed and saved, and then a click on the start's entry. The refusal says the changes are in use in another window, which is untrue. After a reload of the page the entry is gone and the footer says more sessions are kept. The read names the harm: a user misled by that guidance may press Discard.
   - My own sequence in ADV-2026-12-01-11 item 8 was too wide. It is reached when both opens are reopens of the same project, and not by a plain open of the data.
   - The correction is small, in files the form already lists, with no change on the wire, and its tests are red today for certain.

5. **The way is the architect's way 1.** In a start's dedupe and in Recover's twin check, this run's names are read after the `<hex>` names, and a project's record this run holds is no candidate: it is not probed and not read.
   - What it gives up, by the read: a twin that this run holds is not seen. A crash or a failed removal inside a save's move can leave one. The same changes could then be recovered a second time. Both gates judge that in their run parts.
   - Way 2 is not taken: it holds the state lock across a read.

6. **The route of the second pass.**
   - A class 9 amendment of yours first: way 1, its rows and their mutations, and the places of item 7.
   - One worker, on the head that the reviewer's narrow read of d59ac680 leaves. The tests are committed and run red at a named commit before their code:
     - from the real shape the read gives, three runs with the real save and the real project open: Recover of the start's entry is accepted where it is refused as locked today;
     - a second start's list in that third run, standing for a reload, lists the record with `more` false where it is withheld today;
     - each with its mutation: the names not removed from the candidates.
   - K-C27 keeps its assertion. If a call in it must change its text because `dedupe` takes one more argument, that is no changed assertion.
   - Then the code, with the words of item 7 in the same commit or the next.
   - Then the reviewer's narrow read of the pass.
   - **The port runs once, at the head that holds both passes,** as ADV-2026-12-01-09 item 7 and ADV-2026-12-01-10 item 4 have it. Nothing runs at the port at d59ac680.

7. **The words under way 1, three places.** Each Old is what stands at d59ac680.

````text
kernel/src/recovery.rs, the header: four whole lines go and four come.
Old:
//!   refuse such a record as unknown. So a lock that a probe meets is another run's, with one
//!   exception: the candidate check, in a start's dedupe and in Recover's twin check, does not
//!   look at this run's names. It reads a candidate that this run holds, a project's record with
//!   the same `locations.json`, as locked. Listing removes nothing.

New:
//!   refuse such a record as unknown. The candidate check, in a start's dedupe and in Recover's
//!   twin check, reads this run's names after the `<hex>` names and takes a project's record this
//!   run holds for no twin, without probing it. A twin that this run holds, which a crash or a
//!   failed removal inside a save's move can leave, is then not seen. Listing removes nothing.
````

````text
kernel/src/recovery.rs, the comment above twin_check: two whole lines go and two come.
Old:
    /// `unknown`; a candidate whose lock is held, by another run or by this one, is `locked`; any
    /// other withheld case, or a dedupe that could not be completed, is `unknown`.

New:
    /// `unknown`; a project's record this run holds is no candidate; a candidate whose lock is held
    /// is `locked`; any other withheld case, or a dedupe that could not be completed, is `unknown`.
````

````text
protocol/skp/SKP-V0.md, the row for skp.recoverable_record_locked: one span.
Old: or, at the twin check, a live run (this one included) holds the history
New: or, at the twin check, another run holds the history
````

   - They are the architect's drafts with two changes of mine. The header no longer says that a lock a probe meets is another run's: the read itself names a listing that runs while this run takes a record. And "only" is gone from the clause on what leaves such a twin.
   - **These words describe way 1 as ruled, not code I have read.** If the code does not meet a clause, the clause comes to me before the words are committed.
   - **SKP-V0's lines on a start and on the order of checks.** By the read, way 1 makes each untrue for a twin that this run holds. The worker gives an Old and a New for each sentence it finds so, with its check against the code. They come to me before they are committed.

8. **The node `recovery-candidate-check-reads-this-runs-record-as-locked` closes with the second pass.** What it carried for P6 goes to the P6 list: the message of `recoverable_record_locked` and its comment, the page's guidance for that code, and the read's note that at the twin check the message's "was not read" is untrue.

9. **Noted:** an open node names its branch and not its pull request. The removal of two gated pieces' build output on D: is under the human's message of 2026-11-29, item 2.

10. Nothing here is reserved.
