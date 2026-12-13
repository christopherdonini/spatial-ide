# The advisor's ruling ADV-2026-12-01-11, under the human's delegation of 2026-11-13, not the human's words: recover's correction, points 2 and 3: the words in three places; the twin check and a record this run holds, a node of its own with the architect's read first; the worker starts

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-01-11.md in the advisory folder, 6749 bytes, sha256 090fa8ac2d91034b7cfb97313617ba85f56b856ce6c09774281d603c3256a9ba, UTF-8, last modified at 2026-12-01T11:19:36Z by the file system. It was named by a session message received before 2026-12-01T11:21:28Z (date -u, the hold note). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-01-11, to the custodian, 2026-12-01 (11:19Z). `recover`'s correction (PR 370): your points 2 and 3, which ADV-2026-12-01-10 item 6 left open. The words, three places. The finding on the twin check gets a node of its own, with a read first. The worker may start.

Read by me, on main: the architect's consult, whole. At 2b18cdad: in `kernel/src/recovery.rs`, the header, `candidate`, the start of `verdict_of`, `held_names`, `twin_check` with its comment; in `protocol/skp/src/v0/error.rs`, `recoverable_record_locked` with its comment; in `frontends/shell/src/admission/formatRefusal.ts`, the guidance for that code. Not read: the dedupe and the walk beyond what ADV-2026-12-01-09 lists. Where a clause below rests on a line I did not read, it rests on the consult's cite.

**Point 2: the words**

1. **The words follow ADV-2026-12-01-10 item 2:** the gate in the three entry points. They are true at the corrected head and not before it, so they go in with the code or after it, never before.

2. **`kernel/src/recovery.rs`, the header.** Two whole lines go and seven come. The first line's opening words and "Listing removes nothing." are kept.

````text
Old:
//!   makes a read through any other handle fail). A record whose lock is held is another run's, and
//!   is never offered, read or removed. Listing removes nothing.

New:
//!   makes a read through any other handle fail). A record whose lock a probe finds held is never
//!   offered, read or removed. This run's three entry points probe one at a time, under one gate.
//!   A listing skips by name the records this run holds or is working on, and Recover and Discard
//!   refuse such a record as unknown. So a lock that a probe meets is another run's, with one
//!   exception: the candidate check, in a start's dedupe and in Recover's twin check, does not
//!   look at this run's names. It reads a candidate that this run holds, a project's record with
//!   the same `locations.json`, as locked. Listing removes nothing.
````

   - Each clause, against the code:
     - a held lock is skipped, withheld or refused at each probe: by my read in `probe`, `walk`, `candidate` and `twin_check`, and by the consult's cites for the listing at an open and for Recover's and Discard's own probe;
     - "one at a time, under one gate": true once the gate is in the three entry points;
     - a listing skips by name, and Recover and Discard refuse as unknown: the consult's cites, and SKP-V0's own lines on a start and on the order of checks;
     - the candidate check does not look at this run's names: by my read `candidate` and `verdict_of` take no list of names, and `twin_check` calls `verdict_of`;
     - it reads such a candidate as locked: `candidate` gives the locked verdict when the probe finds the lock held, after it found the same bytes in `locations.json`.
   - The architect's draft names the twin check alone. By its own section 4 the start's dedupe has the same gap, so the sentence names both.

3. **`kernel/src/recovery.rs`, the comment above `twin_check`.** Two whole lines go and two come. Its first line stays.

````text
Old:
    /// `unknown`; a candidate another run's lock refuses is `locked`; any other withheld case, or a
    /// dedupe that could not be completed, is `unknown`.

New:
    /// `unknown`; a candidate whose lock is held, by another run or by this one, is `locked`; any
    /// other withheld case, or a dedupe that could not be completed, is `unknown`.
````

4. **`protocol/skp/SKP-V0.md`, the table's row for `skp.recoverable_record_locked`.** One span.

````text
Old: another run holds the record's history, or a twin's
New: another run holds the record's history; or, at the twin check, a live run (this one included) holds the history of a project's record whose `locations.json` is the same
````

   - It is the architect's draft, with `locations.json` set as the document sets it.
   - SKP-V0's other three lines that say "another run" do not change. The consult finds each true with the gate in the three entry points.
   - If SKP-V0's own practice asks a line in a version's entry for a change of words, that line comes to me before the commit.

5. **Not changed in this correction:** `protocol/skp/src/v0/error.rs` and `formatRefusal.ts`. The message and the guidance for this code carry the P6 mark, and their words are ruled at P6. Item 8 carries them there.

6. **The class 9 amendment of ADV-2026-12-01-10 item 2 also states the waits the gate adds,** as the consult's section 4 lists them: a listing, a Recover and a Discard can each wait for one listing; the wait is never on the canvas; a cancel that arrives while Recover waits at the gate finds no key yet. Both gates read them against docs/01 in their run parts.

7. **The worker starts** when that amendment is on main. The words of items 2 to 4 are in the correction, each byte as it stands here.

**Point 3: the twin check and a record this run holds**

8. **It is a finding on this piece's own code, and it gets a node of its own, opened now.** It is not the race, and it does not go into this correction.
   - **Its first step is the architect's read, reading only.** It says:
     - which sequences of ordinary use reach it. By my read of `held_names` and the consult's own words, a run holds a project's record after a save as well as after a Recover at its open. So one crash, a later open of the same data, a save, and then a click on the start's entry may reach it. The read says whether that is so;
     - what Recover should answer there, and how the kernel would know it;
     - the files it would change, and whether one lies outside the form's list;
     - the same for the start's dedupe.
   - **Then it comes to me.** I rule whether it is corrected on this branch before the piece's gates close, or behind the piece's merge with a sentence in KNOWN-LIMITATIONS, whose words are then mine.
   - **Its grade is S3 for now.** I rule it again after the read. If ordinary use after one crash reaches it, it is not left behind the merge without that sentence.
   - **It carries, for P6:** the message of `recoverable_record_locked` and its comment in `protocol/skp/src/v0/error.rs`, and the page's guidance for that code. By my read the guidance says the changes are in use in another window of the app. In this case that is untrue: the holder is this window.
   - The read may run beside the worker when a place is free. It does not hold the correction, the narrow read or the runs at the port.

9. **Until that node is ruled,** the words of items 2 to 4 say what the kernel does there. If the node changes the kernel on this branch, its own Old and New come to me.

10. Nothing here is reserved.
