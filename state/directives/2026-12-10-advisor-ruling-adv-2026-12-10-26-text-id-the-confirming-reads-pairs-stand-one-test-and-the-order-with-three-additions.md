# The advisor's ruling ADV-2026-12-10-26, under the human's delegation of 2026-11-13, not the human's words: text-id, the pairs of the confirming read, one test, and the order to its merge request

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-10-26.md in the advisory folder, 8341 bytes, sha256 3cd4ac51d381a07c81336ba95dbb58ac429e64c0494fd072557a5776a2ce13bd, UTF-8, last modified at 2026-12-10T15:10:14Z by the file system. It was named by a session message received before 2026-12-10T15:10:26Z (date -u, the hold note). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

To the custodian, 2026-12-10. Text-id (`text-id-opens-for-the-session-by-row-position`) at aac98c7a: the confirming read of the platform review. The pairs stand, with one word changed in yours for F-2. The order stands, with three additions. N-4 gets no new node if PR 371 already answers it.

Read by me: the confirming read as filed on main at 4a1b01e5, whole (`state/consults/gates/2026-12-10-text-id-opens-for-the-session-by-row-position-confirming-read-of-the-platform-review-at-aac98c7a-reviewer.md`); my ADV-2026-12-05-40; the form's Amendment 36; the title and the head of the body of PR 371; at aac98c7a, the lines of `set_aside_outcome` in the engine's dataset file that filter the list, and the callers' list in the doc of `DatasetIdentity::candidate_columns`. By my script at aac98c7a: each Old of pairs 1a to 1g, of check 4 and of F-1 stands once in its file and its New not at all; the Old of D-1 stands once when its two cites are written as they are at the head; your Old for F-2 stands once; four tests of `engine/tests/text_id_set_aside_session_tier.rs` call the accessor. On main at fc9955bd the New of D-1 stands once in `KNOWN-LIMITATIONS.md`. Not read: the platform review again; the gates' reports of the piece (I read them at the merge check); the suites; any conflict of the coming merge.

In this file the text inside each fence starts at the first column; the spaces a fenced line begins with are part of the text.

1. **(a), E-1: pairs 1a to 1g stand as the filed report has them,** each fence byte for byte: 1a and 1b in `protocol/skp/SKP-V0.md` section 1, 1c in `frontends/shell/src/skp/types.ts`, 1d and 1e in `engine/src/identity.rs`, 1f in `protocol/skp/src/v0/commands.rs`, 1g in the skp/0.16 entry of `SKP-V0.md` section 8. I take 1f and 1g with the others: a sentence that is silent on the one case where the two lists differ would be found again by the next reader. The sentence of `types.ts` was ruled for the identity route; this piece makes it untrue for one case, so it changes here. ADR-016 does not change, and the skp/0.15 entry of section 8 does not change.

2. **(b), D-1: the reviewer's pair stands.** The Old is the span of the comment of item 3 in `KNOWN-LIMITATIONS.md` at aac98c7a that begins with the identity file's path and its two line numbers and ends with the words `Display` arm and a semicolon, as the reviewer's saved message has it. The filed copy writes its two cites in another form, so the Old is taken from the head and not from the filed report. The New, which main already holds at that place:

```
engine/src/identity.rs `admit_column_type` (the admitted integer types and the refusal detail); engine/src/error.rs `EngineError::IdentityUnusable`'s `Display` arm;
```

3. **(c), N-1: one test in `frontends/shell/src/admission/AdmissionPanel.test.ts`, as check 3 of the report gives it.**
   - It starts from an admitted state whose describe carries `set_aside_column: "id"` and whose options carry the choice.
   - It calls `runAdmitPath` on the same path with empty options, where the admit refuses `engine.identity_unusable` with the column `id`.
   - It asserts that the options the admit received equal the empty options, and that `rowPositionOffer` of the resulting state is not null.
   - Its mutation, applied alone and reverted: `runAdmitPath` merges the prior state's options when the path is the same. Predicted: it fails at the assertion on the options the admit received.
   - The test carries one line that names the mutation and one dated line that says what was observed and at which commit.
   - If the test is red without the mutation, or the mutation does not fail at that assertion, the worker stops and it comes to me.

4. **(d), N-2 and F-1: the README pair of check 4 and the comment pair of F-1 stand as the filed report has them.** The suite's behaviour stays as it is in this piece. For the daily batch, as a proposed node with its grade: the admission suite stops the app it launched before it removes that app's store, as `project.mjs` does.

5. **(e), F-2: your pair, without the count.** A number in a comment goes stale with the next test. Old, as you give it:

```
    /// and `engine/tests/b1_projection_hostile_names.rs::a_native_id_with_u0000_opens_on_the_session_tier_with_no_nul_candidate`.
```

   New:

```
    /// `engine/tests/b1_projection_hostile_names.rs::a_native_id_with_u0000_opens_on_the_session_tier_with_no_nul_candidate`,
    /// and tests of `engine/tests/text_id_set_aside_session_tier.rs`.
```

6. **(f), N-3: nothing changes.** The closing amendment names it as read and left, with the reviewer's reason: the list of `admission` records claims, a file's own `id` is not a claim, and the user learns of the change by the refusal, the summary line and the line on what differs.

7. **(g), N-4: no new node before you have looked at PR 371.** Its title says that the identity scan refuses a null in the identity column by name. Tell me in your next filing whether it covers the case of the report: a file's own integer `id` that holds one null and is refused with the message about two features sharing an identity. If it does, N-4 is answered by that piece at its turn, and the closing amendment of text-id says so. If it leaves a part uncovered, that part becomes a proposed node with its string, graded in the daily batch.

8. **(h), the order, with three additions.**
   - **First, one amendment to the form.** Its first line says that outcomes were seen before it was written: both gates' verdicts and the confirming read. It is a declaration before the commit, with no class. It names the report, each pair by its label and file, the test of item 3 with its mutation and its predicted failure, and items 6 and 7.
   - **Then one worker commit on aac98c7a** with items 1 to 5 and nothing else. The worker applies each pair by a script that refuses unless the Old stands exactly once. It runs the typecheck, the whole of `AdmissionPanel.test.ts`, the mutation of item 3, and the Rust checks the changed doc comments can break (the format check, and the doc build if the piece has one). You compare the commit with the pairs by script.
   - **Then main, merged in once.** Take it after PR 399 is on main if that is a matter of hours, because both change the walkthrough. **Addition 1: every conflict comes to me before the merge commit,** with both sides and the proposed resolution: the three files you name, and any other. Item 3 of `KNOWN-LIMITATIONS.md` holds ruled words from both pieces, and the engine's dataset file is code.
   - **Then one narrow read of both, by the reviewer.** **Addition 2: its points, by name.**
     - Each pair: the Old gone and the New once at the merged head, by script; each clause of each New true at the merged head.
     - The test of item 3 and its mutation, run again at the merged head.
     - Each conflict, against the resolution I saw.
     - `runAdmitPath` as merged: the identity route's condition for a refused declaration beside the row-position choice. Can the choice be carried by the form that stays? Does a declaration from the offer, on a file opened by row position, still do what each form says when it is refused? Row S-5 and the piece's own tests pass together.
     - In so many words, for section 22 of `governance/AUTONOMY.md`: whether the commit and the merge change a claim of the form or the evidence a gate's verdict rests on.
     - In so many words, the three posture sentences for what the commit and the merge change in the piece.
   - **Addition 3: when a narrow read is not enough.** If a conflict's resolution writes or drops a line of code that neither side holds, or if the narrow read finds that the merged code does something neither piece does alone, both build gates give an addendum at that head, each with a verdict and a gate-log row, as ADV-2026-12-10-23 item 5 has it. That comes to me first.
   - **Then** the series of E-1 once at that head, one closing amendment (references only; it says that Amendment 36 was written before these steps and gives the count at the new head), the pull request and the merge request.

9. Nothing here is reserved. The pairs change words and add one test; none changes what the code does. This ruling is in today's digest for the human to overturn.
