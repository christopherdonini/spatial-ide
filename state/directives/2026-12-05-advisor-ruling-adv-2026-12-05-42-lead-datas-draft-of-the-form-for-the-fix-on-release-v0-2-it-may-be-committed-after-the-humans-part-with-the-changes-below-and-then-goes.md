# The advisor's ruling ADV-2026-12-05-42, under the human's delegation of 2026-11-13, not the human's words: Lead-data's draft of the form for the fix on `release/v0.2`: it may be committed after the human's part, with the changes below, and then goes to both form gates

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-05-42.md in the advisory folder, 6047 bytes, sha256 354b656dfb74356ef3b6274cc9748d445dcd8ce68cddb09e923c74f703497073, UTF-8, last modified at 2026-12-05T19:50:02Z by the file system. It was named by a session message received before 2026-12-05T19:50:32Z (date -u, the hold note). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-05-42, to the custodian, 2026-12-05 (19:49Z). Lead-data's draft of the form for the fix on `release/v0.2`: it may be committed after the human's part, with the changes below, and then goes to both form gates. O1 to O8 answered. No code, build or run before both form gates close.

Read by me: the draft as your message carries it, whole but for the nine lines of item 85 and the "Files read" section, which the message leaves out. It is not filed, so I read the filed copy when it is and say if it differs. By git: `engine/src/fixture.rs` and `kernel/tests/manual_walkthrough_fixtures.rs` are the same on `release/v0.2` and on main, and `engine/tests/common/mod.rs` differs by 16 changed lines. Not read: the branch's code, its workflow files, its e2e harness.

1. **The shape stands.** Ten files as they are, `lod.rs` unchanged, T-D rebuilt on the branch's own `write_source`, T-REWRITE not carried, item 85 inserted whole, PR 377 and PR 378 not brought in.

2. **O1:** `trace.rs` counts as it is. The count is 10 of 13.

3. **O2: R3e stays, R3k goes.** The kernel's suite is not run on this machine if the pull request's Rust workspace run at the head is green on all three systems. The reviewer's build gate reads that run by job and gives the kernel's test counts from it. If that workflow does not run for the pull request, R3k comes back with a bound that you propose, before the gates.
   - With R3k gone, R1 builds the engine's tests alone. The placeholders for the kernel suite's bound and for the kernel's build space fall away.

4. **O3: the one run through the app is accepted, on five conditions.**
   - By the draft's read of the branch's code, the projects, the session history, the audit log and the tier cache follow `LOCALAPPDATA`. That is the store that ADV-2026-12-05-32 item 8 means. The session log does not follow it and is written where every e2e run on main writes it. I accept that for this run.
   - The architect's form gate says what the app writes under that folder at a bare start. The warm-up launch is then the check: if the scratch folder does not hold it after the warm-up, the suite is not started, and that comes to me at once.
   - After the run the tester lists the names under the scratch folder. Nobody lists or reads the app's own store.
   - Nothing listens on the two ports before the run, as the draft has it. The run is made while the human's app is closed, and never during a part.
   - The fixtures. The suite reads the main checkout's walkthrough fixtures, read only, and the engine's tests on Windows read, and may write again, the polygons fixture in the main checkout's target. By git the two generator files are the same on the branch and on main; `engine/tests/common/mod.rs` is not. The architect's form gate says whether that difference changes what a run of the branch's tests writes there. If it does, no test of the branch runs before I rule.
   - The suite's note that the session log was not evaluated is taken as a note, if the architect's form gate confirms from the code that no assertion rests on it.

5. **O4: the nine lines are main's at 3debf439, byte for byte, with one sentence added,** mine, at the end of the item's second comment, before its closing mark:

````text
 On `release/v0.2` this item stands by the piece of the PLAN node `v0-2-open-path-hive-key-and-footer-column-fix`: the files and the commit that this comment and the comment above it name are on `main` and not in this branch's tree, and the clauses were read again against this branch's code for that piece's form, which is on `main`.
````

   The fence starts with one space. §2.4 and §8 item 8 say so: byte-equal to main's but for that sentence. If the node gets another id, the id in the sentence follows it and you tell me.

6. **O5: the visible words stay as main has them.** They are true of the branch. That a project or a bundle made by a build of the branch before this piece behaves the same is a lead for the docs-only piece that follows the sitting. Record it there.

7. **O6: Governance CI.** The architect's form gate reads each step of that workflow against a release base and the form's §5 gets one prediction for each. A job that is red for a reason of the base and not of the piece comes to me with its log lines before it is started again. I do not waive my own check on CI: if it cannot be green without a change to a workflow, that goes to the human.

8. **O7: you fill the figures** from the disk reading and from filed times, at the commit. D: stays above 40,960 MB at every boundary of this piece's runs, not only above its floor: the human's lab stops its own work under that figure (their message of 2026-12-05 on the platform runs, item 7).
   - The two placeholders in T-D's text: you copy them by script into the form before the commit, the ignore text from the branch's file and the timestamp from main's T-D, and the form names both sources. The worker copies from the form.

9. **O8: PR 377 is not carried,** as the human's item 1 has it: the draft shows that the fix does not need it. The architect's form gate confirms from the branch's code that no product path calls the tier builder. I name to the human what stays on the branch.

10. **The form's header says where lead-data read.** By your facts script sixteen of its reads were of the main checkout at 4c949646 and not of the read checkout: five files, of which four are the same at both commits and the fix's form has one amendment more. One line of yours says so. Nothing is read again for it.

11. **The refusal you met** goes in the ledger with its text, and in the daily batch. Saving the hand-back in your scratch, where your rule puts it, is not a way around it.

12. **Then:** the node, the form's commit, both form gates. Their amendment words come to me before any commit, as ADV-2026-11-27-10 item 2 has it. All of it after the human's part.

13. Nothing here is reserved. Whether another change of main goes into v0.2 stays the human's.
