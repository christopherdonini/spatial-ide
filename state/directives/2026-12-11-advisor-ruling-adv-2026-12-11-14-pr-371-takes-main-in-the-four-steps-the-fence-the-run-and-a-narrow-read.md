# The advisor's ruling ADV-2026-12-11-14, under the human's delegation of 2026-11-13, not the human's words: PR 371 takes main in: the four steps, the fence, the run and a narrow read

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-11-14.md in the advisory folder, 3321 bytes, sha256 5008c8e01e281b18fb1e408a3f9e243867288f4ae561a8ed60e21ac516ae7db6, UTF-8, last modified at 2026-12-11T08:18:19Z by the file system. It was named by a session message received before 2026-12-11T08:18:31Z (date -u, the hold note). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-11-14, to the custodian, 2026-12-11 (08:18Z). PR 371 (`identity-scan-refuses-a-null-by-name`, head 73f95dd8): main comes in by a merge with one resolution; the kernel's tests run with the engine's; the reviewer's narrow read with a verdict and a row.

Read by me: your message; the piece's own diff of the engine's `dataset.rs` from f7770e1a to 73f95dd8; the scan statement in `admit_identity` on main at 1b335dee and at 73f95dd8; the list of the piece's six files; the node's rows in the gate log. Not run: the merge itself, which I may not make; the conflict is by your account, and both sides of the line are as you say. Not read: the piece's form and its gate reports, which I read at its merge check.

1. **Yes to your four steps, with the additions below.** This is not a merge by git alone, so ADV-2026-12-10-38's way for PR 369 does not cover it. The resolved line is code that neither side holds, and it takes a read with a verdict (ADV-2026-12-10-23 item 5).

2. **The resolution.** In `admit_identity`, the statement's two lines read as below after the merge. The fence holds them with their indent. Every other line of the file is one side's own, as git merges it.

```text
        "SELECT count(*), count(DISTINCT \"{c}\"), min(\"{c}\"), max(\"{c}\"), count(\"{c}\") \
         FROM {src}",
```

   - The merge commit holds git's merge and this one resolution, and nothing else. If git shows a second conflict, or the worker finds that a line outside the hunk must change for the code to build, it stops and it comes to me.

3. **The run before the push.** One command for the engine and the kernel together: `cargo test --locked -p spatial-engine -p spatial-kernel`, in a shared hold, after a warm-up build. The kernel is in it because one of the piece's six files is a kernel test, and it meets main's kernel for the first time. A red test stops the worker and comes to me. CI at the new head covers the workspace on the three systems.

4. **The reviewer's narrow read,** with a verdict and a row in the gate log. By name:
   - that the merge is both sides and the one resolution, by script, as for PR 369's merge of text-id's head;
   - that the resolved lines equal the fence of item 2;
   - whether the merged code does anything that neither piece does alone. In particular: a single file whose own `id` holds a null, opened with the choice of row position. The reviewer says from the code what that open does, and whether item 8 of text-id's Amendment 37 is true of it;
   - that every place that builds the refusal carries `identity_source`, the null refusal among them;
   - whether a recorded mutation of the piece patches the resolved lines or rests on the source that the statement reads from. If one does, the worker observes that one mutation again, once, and the read says so;
   - which verdicts carry forward under the human's rule of 2026-10-05;
   - the three posture sentences for the merge.
   The architect gives an addendum only if the reviewer finds that the merged code does something neither piece does alone, and that comes to me first.

5. **Then your merge request,** with the pull request out of draft and CI green at the new head. At the merge check I read the piece's gates whole.

6. Nothing here is reserved.
