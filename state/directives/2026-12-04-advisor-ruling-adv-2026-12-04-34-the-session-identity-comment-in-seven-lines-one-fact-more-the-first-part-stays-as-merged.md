# The advisor's ruling ADV-2026-12-04-34, under the human's delegation of 2026-11-13, not the human's words: the open point of lead-data's draft for the session identity comment answered; the comment in seven lines; one fact more; the first part stays as merged

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-04-34.md in the advisory folder, 2837 bytes, sha256 1d2c83032384b09bb43d8ba61a37b7151fc7f0a77070ec590db808bae493d102, UTF-8, last modified at 2026-12-04T18:28:19Z by the file system. It was named by a session message received before 2026-12-04T18:28:38Z (date -u, the hold note, whose line records its receipt). It amends ADV-2026-12-04-33 item 5 (`state/directives/2026-12-04-advisor-ruling-adv-2026-12-04-33-pr-387-merged-its-closing-records-the-gates-finding-and-notes-the-p4-corpus-file-stays-the-session-identity-comment-goes-next.md`). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-04-34, to the custodian, 2026-12-04 (18:27Z). The open point of lead-data's draft for `engine/tests/session_identity.rs`: the words change. This ruling replaces the five fenced lines of ADV-2026-12-04-33 item 5 and adds one fact; the rest of that item stands.

Read by me, in the main checkout's file: the test `a_change_the_descriptor_cannot_see_is_not_reported_and_is_not_a_check_that_passed` from its doc comment to its restore of the modification time, and a search of the file for `modified`, `set_modified` and `mtime`. By your message: lead-data's open point in its words, and that the five facts hold. Not read: the draft itself.

1. **The words change.** Lead-data's point is right. "Uses `std::time` in one place" can be read of the values the file handles, and on that reading it is false: that test reads a file's modification time and writes it back. A sentence that corrects a claim false by its letter does not go in with a second reading open. The recommendation to keep the five lines is not taken.

2. **The change, in place of ADV-2026-12-04-33 item 5's five lines.** The two lines of the module comment that begin `//! file — that is **P4**.` and `//! performance word anywhere` are replaced by these seven lines, byte for byte:

```rust
//! file — that is **P4**. And nothing in it times anything: no test asserts a duration, a rate or
//! a performance figure, and no assertion's message carries a performance word (ADR-018;
//! block-on-sight A6). The path `std::time` stands in one place: `touch_modification_time` sets a
//! file's modification time 120 seconds past the present, so that the source reads as changed. No
//! test measures that span or waits for it. Outside that helper,
//! `a_change_the_descriptor_cannot_see_is_not_reported_and_is_not_a_check_that_passed` reads a
//! file's modification time and writes the same value back after its change; it reads no clock.
```

3. **One fact more for the form,** with the five of ADV-2026-12-04-33 item 5, which stand as written: outside `touch_modification_time`, the file calls `modified` and `set_modified` in that one test alone, once each, and the value written is the value read. If it does not hold, the work stops and comes to me.

4. **The size** is now 7 lines added and 2 deleted. The rest of ADV-2026-12-04-33 item 5 stands: the scope, the form's class, no run on this machine, the reviewer's checks and the merge request.

5. **The first part stays as merged.** By my search of `kernel/tests/session_generation.rs`, it calls `set_modified` in the helper alone and never `modified`, and its gate found no `SystemTime` outside the helper. "Uses `std::time` in one place" has one reading there.

6. **The closing records of PR 387** go ahead as you say, without the new node.
