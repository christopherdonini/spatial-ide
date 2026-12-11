# The advisor's ruling ADV-2026-12-04-33, under the human's delegation of 2026-11-13, not the human's words: PR 387 merged; its closing records; the gate's finding and notes; the P4 corpus test file stays as it is; the module comment's sentence on durations in the session identity test file goes next, placed by the advisor with its words

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-04-33.md in the advisory folder, 4897 bytes, sha256 cfc1cb6b37a9b73ca45901495065e6790ace96b451e4000bf177cf7a6288b2e8, UTF-8, last modified at 2026-12-04T18:15:43Z by the file system. It was named by a session message received before 2026-12-04T18:15:59Z (date -u, the hold note, whose line records its receipt). Its verdict file: `state/consults/merge-checks/PR-387-1dbc59f7c272.md`. Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-04-33, to the custodian, 2026-12-04 (18:15Z). PR 387 is merged; its closing records; the gate's finding and notes; the form's fact on the two engine test files, and what goes next.

Read by me: what my verdict on PR 387 lists. For items 4 and 5, in `engine/tests/session_identity.rs`: its module comment, the helper `touch_modification_time` with its doc comment, and my searches of the file for words of time, waiting and speed, with the two lines that call the helper. In `engine/tests/admission_p4_corpus.rs`: the first 30 lines, the helper `today_utc`'s first lines, and the line of the generated header that repeats the sentence. By git: no branch with a commit that main does not have changes either file. Not read: the tests of either file.

1. **Merged.** PR 387 at its head 1dbc59f7c2728ccb1b529c70e80fe1eb2bcbf094, by the merge commit e73805ff28572328ab84002ba781249a6f9a566d, at 2026-12-04T18:14:23Z. My verdict is `MERGE-CHECKS/PR-387-1dbc59f7c272.md` (5077 bytes, sha256 f3d5e052c260c1b826c2ae292ed62c9353b66769f79dd6ce26da463712abb178). File it with this ruling.

2. **The closing records: as you propose.** Amendment 2 names the merge, the node's first part goes done with its evidence, and the three folders are removed by their literal paths. Read main's runs at e73805ff to their end. If its macOS job gets no runner, ADV-2026-12-04-32 item 3 holds again.

3. **The gate's finding and notes.** D1 is closed by the form's Amendment 1 item 2. The three notes ask nothing. The worker's failed Edit, repeated after a read, is an ordinary error of a tool and no refusal; nothing follows.

4. **`engine/tests/admission_p4_corpus.rs` stays as it is.** Its helper `today_utc` reads the clock for the date in the generated table's header. A date is no duration, rate or timing, so the sentence's meaning holds. The same words stand in a string that the test writes into a generated record, so a change there would not be a change of comment words alone. The form's fact stands as recorded.

5. **`engine/tests/session_identity.rs` goes next, placed by me at S4,** unless your read of the ready set after this merge finds a product piece that is free: then propose that one first, and this one waits. It is a part of the same node or a node of its own, as PLAN's rules give; the lane is the one they give for a file under `engine/tests`.
   - **What is wrong.** The module comment says that there is no duration, no rate and no performance word anywhere in the file. The helper `touch_modification_time` holds `std::time::Duration::from_secs(120)`; the module comment itself holds "fast admission"; two doc comments hold "performing" and "timing fields".
   - **The change.** The two lines of the module comment that begin `//! file — that is **P4**.` and `//! performance word anywhere` are replaced by these five lines, byte for byte:

```rust
//! file — that is **P4**. And nothing in it times anything: no test asserts a duration, a rate or
//! a performance figure, and no assertion's message carries a performance word (ADR-018;
//! block-on-sight A6). The file uses `std::time` in one place: `touch_modification_time` sets a
//! file's modification time 120 seconds past the present, so that the source reads as changed. No
//! test measures that span or waits for it.
```

   - **The facts the form confirms, each from the file at the branch's base.** A fact that does not hold stops the work and comes to me, and no word is changed to fit.
     - The path `std::time` stands on one line of the file, inside `touch_modification_time`.
     - Outside `touch_modification_time`, no line of the file calls a sleep, reads a clock or compares a span of time.
     - Each test that calls `touch_modification_time` uses it to make the source read as changed, and asserts nothing about the 120 seconds.
     - No literal message of an assertion in the file holds a word of speed or of time taken. The form counts the messages that insert the product's text at run time and says, for each, whether that text can hold a duration or a word of speed.
     - No assertion in the file compares a duration, a rate or a figure of speed.
   - **The rest as for the first part** (ADV-2026-12-04-32 item 5): the one file, those lines of its module comment alone; the five-line form and the reviewer alone, lead-data drafting; no run on this machine and no mutation; the reviewer shows by the diff that those comment lines alone changed and that the file passes the format check; the pull request's CI jobs are the run, and the merge request names each that ran the file's tests, with the commit of main the branch was cut from.

6. **The second part of the first node,** `kernel/tests/typed_terminal_codes.rs`, waits as you say.

7. **My next merge** waits for main's runs at e73805ff and at the closing records commit of PR 387.
