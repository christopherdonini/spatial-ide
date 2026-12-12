# The advisor's ruling ADV-2026-12-10-17, under the human's delegation of 2026-11-13, not the human's words: G3 after the narrow read of d6f3ba6c, no grant is built for another folder, test R16, the words, the order

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-10-17.md in the advisory folder, 7112 bytes, sha256 c32bbb38cb36597e1a3342a727503dc23f42f8f5a5638ca89ba9ee4addaf3344, UTF-8, last modified at 2026-12-10T10:39:32Z by the file system. It was named by a session message received before 2026-12-10T10:40:03Z (date -u, the hold note). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-10-17, to the custodian, 2026-12-10 (10:39Z). G3 after the reviewer's narrow read of d6f3ba6c: way (a) for item 15; R16, with its assertions listed; the pairs as the reviewer wrote them, on a condition; your order without a separate narrow read, on two conditions.

Read by me: your message; the commit d6f3ba6c, its whole diff; `export_with_progress` at d6f3ba6c, whole, with its doc comment; R13 at d6f3ba6c, whole; in the kernel's `grant.rs` at d6f3ba6c: `DestinationScope`, `resolve_destination`, `PublishGrant::new`, and `GrantSet` from its start to the scope check inside `find`; in the form: section 2 H-b, section 8 item 15 as Amendment 1 adds it, and Amendment 5 whole; the reviewer's narrow read of 66b0a9fb as filed, whole (it agrees with your account of its findings 1, 2 and 4, on which ADV-2026-12-10-14 rests); the worker's report of the host commit as filed, whole. Not read: the reviewer's narrow read of d6f3ba6c. It is not filed, and it lies in a folder I do not open. So I have not read the code in its part 2, pair A, pair B and its companion in its part 3, or the pairs of its findings 3, 5, 6 and 7. I rule on those from your account, under the conditions of items 3 and 5.

1. **Item 15: way (a). No grant is built for another folder.**
   - Section 8 item 15 reads: "An export grant minted with any scope other than `DestinationScope::exact` of the destination step 2 resolved." It is block-on-sight. I do not rule that a grant built and dropped is not minted: that would narrow a block-on-sight item on the grant by a reading, when the code can meet it as written.
   - In `export_with_progress` the scope of where the path leads now is computed first and compared with `DestinationScope::Exact` of the destination step 2 resolved. `PublishGrant::new` is called only when the two are equal. When they differ no grant is built, and everything else the call does stays as it is at d6f3ba6c: the audit log is opened, the critical section finds nothing, the call-local set is empty, and the boundary refuses at its grant step with its intent and outcome records.
   - R13's assertions stay as they are at d6f3ba6c, the last one included. Its doc, the comment at its last assertion and its mutation line are written for the code as this commit leaves it.
   - R13's mutation is run again: the comparison removed, so that the grant is always built and added. Predicted to fail at the assertion that the shared set is empty, 1 against 0, with every assertion before it passing.
   - Step 5 of the function's doc and the comment above the critical section take the reviewer's pair B and its companion, under item 3.

2. **R16: yes.**
   - The case is R13's, with one grant put into the shared set before the call. That grant covers the export's own dataset name and content hash at the destination in the other folder, which is where the picked path leads after the swap.
   - It asserts, in this order: R13's three assertions that the swap happened; the outcome is `Refused`; nothing is written in the folder that was picked, and nothing in the other folder; the two records, intent and outcome, with the outcome refused and the error kind that R13 asserts; the shared set holds one grant, the one put in.
   - Its mutation is the fallback put back: with the call-local set empty, the boundary is handed the shared set. Predicted to fail at the outcome assertion: `Success`, with the bundle in the other folder.
   - Why R13 alone no longer catches that mutation, by my reading of d6f3ba6c and not by a run of mine: in R13's case the shared set is empty at the critical section, so a fallback has nothing to hand over.
   - No sleep, no retry and no skip. R16's lines count in phase 2's figures.

3. **The words: the reviewer's, as written, on one condition.** This covers the pair at RC9 (finding 3), the pairs of findings 5 and 6, the two doc sentences of finding 7 in the variant for way (a), and pair B with its companion.
   - I have not read them. The worker checks each clause of each New against the code and the logs as its commit leaves them. A clause that does not hold comes to me with the reviewer's words. The worker rewords nothing alone.
   - The line at RC9 names the commit the mutation was observed over and says that the reviewer's run observed it. If the reviewer's New does not, tell me before the commit.
   - The report is filed in the commit that files Amendment 6. I read it there. The worker does not wait for that read. If I find a clause that does not hold, I say so before the build gates, and it is one words commit.

4. **Finding 3, the record.** Yes to the new ledger line. The filed report and your note on it are not edited.
   - Amendment 6 records it as it happened. The first worker's line said that the mutation failed. That worker's own log of the run shows a pass. The second worker changed the line to say that the mutation survives, from that log. The reviewer ran the recorded mutation at d6f3ba6c, and it failed with the message of the first line.
   - Why the log shows a pass is the reviewer's inference from file times. It is written as an inference.

5. **The order: yours, without a separate narrow read, on two conditions.**
   - Amendment 6 comes first. It is headed as a declaration before code on a gate's finding, and takes no class. It declares: way (a) as item 1 has it; R16 with its assertions, its mutation and the predicted failure; R13's mutation again with its predicted failure; the pairs, each by name. It records, as it happened, that the host commit of Amendment 5 still built a grant with the other folder's scope and dropped it, that its worker said so in its own report, and that the reviewer's finding 1 holds item 15 not met as written there.
   - Then one worker commit: way (a), R16, and the pairs in their files, with nothing else in it. Part B follows in its own commits.
   - First condition: the worker runs R13's and R16's mutations, each alone, by the test's exact name, and writes each as a dated line at its test. If either does not fail where predicted, the worker stops before part B, and it comes to me.
   - Second condition: the reviewer's build gate is told, by name, to repeat R13's and R16's mutations at the head it gates; to list again every return of `export_with_progress` after the comparison, and say for each whether the shared set holds a grant of that call; to say for item 15, in so many words, whether any call can build an export grant with a scope other than the exact scope of the destination step 2 resolved; and to read the pairs of item 3 clause by clause. The architect's build gate takes item 15, the sentence of section 2 H-b, this commit and R16 by name, beside the five effects.

6. **The ceilings of phase 2 stay as they are:** product 700 added and 1200 removed, tests with e2e 1250 added and 1400 removed. Over them the worker stops, and it comes to me.

7. Nothing here is reserved. The change is toward what the form already says, and what the user gets in this case does not change. It is named in the digest.
