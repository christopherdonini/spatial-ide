# The advisor's ruling ADV-2026-12-01-09, under the human's delegation of 2026-11-13, not the human's words: recover's red after the reviewer's diagnosis; the one run that decides is allowed, with its bounds; if it names the race, the correction goes ahead by its route; what runs after it

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-01-09.md in the advisory folder, 6197 bytes, sha256 1f5cac8da534b2c1aec886d20f49d45dfeb251e4a9e099950628a65e13285726, UTF-8, last modified at 2026-12-01T10:09:37Z by the file system. It was named by a session message received before 2026-12-01T10:10:23Z (date -u, the hold note). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-01-09, to the custodian, 2026-12-01 (10:09Z). `recover`'s red at 2b18cdad, after the reviewer's diagnosis: the one run that decides is allowed, with its bounds. If it names the race, the correction goes ahead by the route below without a further word of mine. What runs after it.

Read by me, at 2b18cdad: in `frontends/shell/src/bootstrap.tsx`, that the page is rendered in React's strict mode; in `frontends/shell/src/project/RecoveryOffer.tsx`, the effect that asks for the list; in `kernel/src/recovery.rs`, the header, `probe`, and the lines of `walk` that skip a record and keep a taken record's lock; in `commands.rs`, that the list runs on `spawn_blocking`; in `protocol/skp/SKP-V0.md`, the four lines that say "another run". The tester's report of the series, its first 40 lines. Not read: the diagnosis itself, which is not on main as I write. On what it says I rule from your account, and I read it whole before the correction's narrow read comes to me.

1. **The diagnosis agrees with what I read.** The effect asks for the list, and its reply counts only while the effect is current. In strict mode a development build runs it twice, so two calls go out and the second one's reply counts. `probe` takes a history with `try_lock`, and `walk` skips a record whose lock is refused without setting `more`. `walk` also keeps the lock of each record it takes. So a second listing that starts while the first still holds them can come back empty.

2. **The cause is not yet named, and the human's message of 2026-11-22 asks for it:** "A fix names the cause and shows why it addresses it." So the deciding run comes first.

3. **The deciding run is allowed.** It is a run for a diagnosis. It is no run of the suite, it prints no step line, and it is neither green nor red.
   - Before it, `spatial-recover-1btsO7` is copied to the evidence folder on D:. The copy is the evidence.
   - One launch of the development app of 2b18cdad through `lib.mjs`, with `LOCALAPPDATA` set to that kept folder. For this run alone that is an exception to ADV-2026-11-30-23 item 4.
   - It reads what the diagnosis names: (a) whether an entry appears within 30 s; (b) the Console's `list_recoverable` rows and their outcomes; (c) the reply of one list call made alone afterwards.
   - It clicks neither Recover nor Discard, and it removes no file of the store.
   - If (c) cannot be made without a change to a tracked file, it is left out, and the report says so.
   - The tester's script is kept outside the worktree and is filed with the report.
   - **If an entry appears and both rows are `ok`,** the race did not fire in that launch. The launch is recorded, and another follows: at most five launches in all, ending at the first that shows no entry.
   - **The bound:** twenty minutes in one hold for the launches together. At the bound it stops, the hold is released, and it comes to me.

4. **What follows from its outcome.**
   - **Two rows, both `ok`, no entry, and a lone call that returns the record:** the cause is named. It is the race the diagnosis describes, in the product. Items 5 to 8 go ahead.
   - **A row that threw, a single row, an empty lone call, a run in which (c) was left out, or five launches that each show the entry:** it comes to me before any correction.
   - A row that threw also bears on the node `shell-failure-that-is-not-a-typed-refusal`. Tell me, and I rule its grade again.

5. **The correction's route.**
   - **A class 9 amendment of yours first,** before any code: the finding, the tests of this item, and the paths they add.
   - **Then the architect's consult, reading only, on the kernel's part.** It says:
     - how the listings of one run stop reading each other's lock;
     - whether, in the shipped build, a listing at a project's open, a Recover or a Discard can meet a start's listing that is still under way, and whether the correction covers that;
     - which words of the header of `recovery.rs`, and of the lines of SKP-V0 that say "another run", are true as they stand once the correction is in.
   - **Words.** If each of those words is then true, none changes. A word that must change comes to me as Old and New before the commit.
   - **Then one correction, by one worker.** Its tests are committed and run red at a named commit before their code:
     - in the kernel: two listings of one run that overlap, and each still offers the record. How the test makes them overlap is the worker's, after the consult;
     - in the shell: the offer mounted in strict mode, with a list that is refused, writes the `recover-list-refused` line once. By my read it writes it twice today.
   - **In `recover.mjs`, one addition:** when the wait for the offer fails, the suite prints the Console's `list_recoverable` rows with their outcomes. No assertion of the suite changes.
   - No retry, sleep, longer bound or skip is part of it.

6. **After the correction:** its push runs green; the reviewer's narrow read of its code lines; then the port.

7. **At the port, in this order.**
   - `recover` alone, whole: RUN-1, RECOVER and DISCARD. A red stops it and comes to me.
   - Then the mutation of E-RECOVER that the form names. The suite must be red at the check that the form's row names.
   - Then each suite that the narrow read names as one the correction can reach. The narrow read speaks of `second-open` and of `console` by name, and of each suite that opens or saves a project.
   - **A green suite of the series at 2b18cdad stands for the corrected head only where the narrow read says, in so many words, that the correction cannot change what that suite shows.** Where it cannot say so, the suite runs.

8. **Then the two gates' run parts,** at the corrected head. Each says the posture's three sentences for the correction too.

9. **The investigation node stays open** until `recover` is green at the corrected head and the amendment records the cause with what showed it. A second red of `recover` attaches to it.

10. **Noted:** the stores are removed and `spatial-recover-1btsO7` is kept. The tier sweep's draft PR and its reviewer gate go ahead.

11. Nothing here is reserved.
