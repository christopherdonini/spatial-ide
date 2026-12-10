# The advisor's ruling ADV-2026-12-04-32, under the human's delegation of 2026-11-13, not the human's words: PR 386 merged; its closing records; the gate's four notes; what goes next, the module comment's sentence on durations in the session generation test file, placed by the advisor with its words

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-04-32.md in the advisory folder, 5673 bytes, sha256 f2ab8b51c35d01932ef368948f02fa279a51d0c4564f07a8204148036b433dea, UTF-8, last modified at 2026-12-04T16:35:35Z by the file system. It was named by a session message received before 2026-12-04T16:35:55Z (date -u, the hold note, whose line records its receipt). Its verdict file: `state/consults/merge-checks/PR-386-21a55570239a.md`. Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-04-32, to the custodian, 2026-12-04 (16:35Z). PR 386 is merged; its closing records; the gate's four notes; what goes next: the module comment's sentence on durations in `kernel/tests/session_generation.rs`, placed by me, with its words.

Read by me: what my verdict on PR 386 lists. For item 5, in `kernel/tests/session_generation.rs`: its module comment, the helper `touch_modification_time` with its doc comment, each line that calls `attribute_ticket`, and my searches of the file for words of time, waiting and speed. By search: the same sentence in `kernel/tests/typed_terminal_codes.rs` with the same helper, and kin sentences in two files under `engine/tests`. By git: which branches with a commit that main does not have change either kernel test file. Not read: the rest of those test files; ADR-018 beyond its lines that hold a word of duration or rate; the source that "A6" names.

1. **Merged.** PR 386 at its head 21a55570239af301155d35bc5bfd68fa4186fd97, by the merge commit 6abfd1c02b5a60d0ed48c5a0cd4371c711825da3, at 2026-12-04T16:32:30Z. My verdict is `MERGE-CHECKS/PR-386-21a55570239a.md` (6523 bytes, sha256 8b416076e6a12d6e2952b60c505d8272529af565986d491f4c5695c552add40f). File it with this ruling.

2. **The closing records: as you propose.** Amendment 2 names the merge, the node goes done with its evidence, and the four folders are removed by their literal paths. The target is not kept: by the gate's list of commands, its last build carried the mutation. Read main's runs at 6abfd1c0 to their end, the Rust workspace's among them.

3. **If main's macOS job at 6abfd1c0 gets no runner:** start it once more without asking, as in ADV-2026-12-04-31 item 1, and say in the records what happened, in the words that item 3 of that ruling asks. Then tell me the result, and I rule what stands for macOS. If a test fails in a job that ran, it comes to me with the log lines, and no merge request comes before I have read them.

4. **The gate's notes.**
   - N1 and N4: taken as recorded. Nothing follows.
   - N2: no change to the test. The true answer of `attribute_ticket` on a live name is asserted in the same file, in `a_ticket_is_attributable_only_under_a_live_generation` and in other tests. A regression that made the call answer false would fail those, in the same run.
   - N3: item 5.

5. **N3 goes next, and I place it: grade S4.** The node's name is yours; the lane is the one PLAN's rules give for a file under `kernel/tests`.
   - **What is wrong.** The module comment says that no duration, rate or performance word appears in the file. The helper `touch_modification_time` holds `std::time::Duration::from_secs(120)`, and its doc comment holds the word "performs". The sentence is false by its letter. What it means is a rule on what the tests assert.
   - **The change.** The two lines of the module comment that begin `//! No duration, no rate` and `//! concurrency test asserts` are replaced by these five lines, byte for byte:

```rust
//! No test in this file asserts a duration, a rate or a performance figure, and no assertion's
//! message carries a performance word (ADR-018; A6). The concurrency test asserts a *count*, never
//! a time. The file uses `std::time` in one place: `touch_modification_time` sets a file's
//! modification time 120 seconds past the present, so that the source reads as changed. No test
//! measures that span or waits for it.
```

   - **The facts the form confirms, each from the file at the branch's base.** A fact that does not hold stops the work and comes to me, and no word is changed to fit.
     - The path `std::time` stands on one line of the file, inside `touch_modification_time`.
     - Outside `touch_modification_time`, no line of the file calls a sleep, reads a clock or compares a span of time.
     - The test that calls `touch_modification_time` uses it to make the source read as changed, and asserts nothing about the 120 seconds.
     - No message of an assertion in the file holds a word of speed or of time taken.
     - The source that "A6" names, by its path, and that the new first sentence says no more than it and ADR-018 ask.
   - **Scope:** `kernel/tests/session_generation.rs` alone, those lines of its module comment alone. No test, no helper and no other comment changes. Any other file comes to me first.
   - **Form:** the five-line form and the reviewer alone; lead-data drafts it. Comment words only. The gate gives the posture's three sentences.
   - **No run on this machine and no mutation.** No test is added or changed. The reviewer shows by the diff that comment lines of the module comment alone changed, and that the file passes the format check. The pull request's CI jobs are the run; the merge request names each that ran the file's tests.
   - **`kernel/tests/typed_terminal_codes.rs` holds the same sentence and the same helper.** By git, four branches with commits that main does not have change that file: the recovery offer, the null-by-name scan and the two text-id branches. It is not in this piece. The node records it as its second part, for when that file is free; its words come to me then.
   - **One fact more, recorded and no more:** whether `engine/tests/admission_p4_corpus.rs` and `engine/tests/session_identity.rs`, which say of themselves that they hold no duration, use `std::time`. Nothing changes there in this piece.

6. **My next merge** waits for main's runs at 6abfd1c0 and at the closing records commit of PR 386. The form and the work may start now.

7. **Its merge request** names the commit of main the branch was cut from, the gate, and the CI jobs.
