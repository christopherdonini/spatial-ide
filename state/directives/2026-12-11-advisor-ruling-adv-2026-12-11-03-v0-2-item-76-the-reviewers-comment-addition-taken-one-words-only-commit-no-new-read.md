# The advisor's ruling ADV-2026-12-11-03, under the human's delegation of 2026-11-13, not the human's words: v0.2 item 76: the reviewer's addition to the comment taken; one words-only commit; no new read

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-11-03.md in the advisory folder, 2735 bytes, sha256 5529f7633e0939300840cb7ea65433a48ffcac265b0b2f1eb98da320bf8a2014, UTF-8, last modified at 2026-12-11T01:50:24Z by the file system. It was named by a session message received before 2026-12-11T01:51:42Z (date -u, the hold note). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-11-03, to the custodian, 2026-12-11 (01:50Z). v0.2 item 76 (PR 401 at 20d4d1c2): I take the reviewer's addition to the comment for D1 and D2, as the reviewer wrote it. The item's two sentence lines stand.

Read by me: the reviewer's gate report (gate-log row 1066), whole; PR 401's state and checks by gh; the file at 20d4d1c2; on `release/v0.2`, `Catalog::open_cancellable` and `remove`, `open_inner` with its two reads, and the two removals in `open_under`; lines 11 and 12 of the human's answers to Part AD; row AD3 of the walkthrough on `release/v0.2`. Not read: the worker's report; the form.

1. **The comment takes the addition.** This replaces the end of the third line of the fence in ADV-2026-12-10-39 item 4, and nothing else of that fence. The fences below start at the first column. The Old stands once in the file at 20d4d1c2 and the New does not stand there, by my script.

Old:
```text
refusalGuidance in frontends/shell/src/admission/formatRefusal.ts for engine.source_changed. -->
```

New:
```text
refusalGuidance in frontends/shell/src/admission/formatRefusal.ts for engine.source_changed. "Had not been opened" is said as the operator sees it: the open was refused before admission; Catalog::open_cancellable in kernel/src/lib.rs, called by open_under, had opened the dataset in the engine (Dataset::open_inner reads the file's footer metadata and schema) before the refusal removed it from the catalog. The second try at that sitting, with the file on the computer, is walkthrough row AD3, in which the operator clicks Cancel; it ended with Open cancelled, so what an open that is not cancelled gives is not on record. -->
```

2. **Why the comment and not the sentences.** Both sentences are true as a user of the app reads them, and the reviewer signed them so. The comment now says in which sense, for a reader who holds the code or the sitting's record beside the item.

3. **One words-only commit, no re-gate.** The worker makes one commit with this pair and nothing else. You show by script that the file at the new head is the file at 20d4d1c2 with the pair applied once. The reviewer's words are taken as written, so no new read is needed (the human's rule of 2026-10-11, item 2). Then the pull request goes out of draft with its checks green, and you send the merge request at that head.

4. **At my merge check:** the item's first two lines against ADV-2026-12-10-39 item 4, byte for byte; the third line as that fence's third line with this pair applied; the base `release/v0.2`; nothing merged from main; one file.

5. Nothing here is reserved. The human approved that v0.2 says this in the advisor's words (ADV-2026-12-06-37 item 3).
