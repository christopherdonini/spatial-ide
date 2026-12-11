# The advisor's ruling ADV-2026-12-10-16, under the human's delegation of 2026-11-13, not the human's words: the identity route at 50a6b0f5, N-1 corrected in the code with a test, two sentences of KNOWN-LIMITATIONS, two comment pairs

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-10-16.md in the advisory folder, 6693 bytes, sha256 b9bddbe66ec42b4f51b6cf759f874e14313df2d41076dfda55cb8eeb054f86e2, UTF-8, last modified at 2026-12-10T08:43:48Z by the file system. It was named by a session message received before 2026-12-10T08:44:14Z (date -u, the hold note). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-10-16, to the custodian, 2026-12-10 (08:43Z). The identity route at 50a6b0f5 after its confirming read: N-1 is corrected in the code with a test, F-1 gets two sentences of KNOWN-LIMITATIONS, F-2 gets two comment pairs. One worker commit, then the merge of main, then one narrow read.

Read by me, at 50a6b0f5: `frontends/shell/src/admission/AdmissionPanel.tsx` from its form-family type to the end of `runAdmitPath`, and by search its two uses of the identity form; `IdentityDeclarationForm.tsx` by search, for what it shows when its list is empty; the titles of the tests in `AdmissionPanel.test.ts`; item 3 of `KNOWN-LIMITATIONS.md`. In the form: section 1, section 2 item 4 (a) to (e) with Amendment 4's replacement in (d), and rows S-1 to S-4 as Amendment 2 has them. My ADV-2026-12-05-40, whole. Not read: the reviewer's confirming read, which is not filed and sits in your scratchpad; I rule from your account of it and from my own read of the code. Not read: `App.tsx`, and the test bodies.

1. **The confirming read.** I read it when it is filed. If it differs from your account in N-1, F-1 or F-2, it comes back to me before the worker starts. N-2 and N-3 are nothing, by your account; I take that when I have read them.

2. **N-1 is true by my own read, and the code is corrected.** The refused arm of `runAdmitPath` takes the prior family from a refused state alone. A declaration made from the offer starts from `opening`, so a refusal whose code starts no family leaves no form. The form's section 1 and its section 2 item 4 (e) say otherwise. The code changes; the two clauses of the form stand.
   - **The condition.** In the refused arm, when the state before is an `opening` that holds `resume` and the run's options carry a declaration, the prior family is the identity family. Those two clauses and no other.
   - `nextFormFamily` is not changed. So `engine.crs_assertion_conflict` still gives no form, and a code that starts a family of its own still wins. The line that gives a reopen no form is not changed.
   - The list of candidates is not carried over. By my read the form draws no list when it is given none and says nothing of it, and the free text stays. The amendment names this as it is.

3. **The test.** One new test in `AdmissionPanel.test.ts`, through `runAdmitPath` with stub deps, as S-4 does. Three cases, each refused with `engine.query`:
   - (i) a declaration from the offer of a session-tier admission under a CRS assertion: the end state is `refused`, the family is identity, and the options hold the assertion and the declaration;
   - (ii) a plain open of the same file from that admission, which holds `resume` and carries no declaration: no family;
   - (iii) the same declaration run from `idle`, where no admission is held: no family.
   - Three mutations, each run by the worker and recorded as a dated line: the whole condition removed, and (i) fails at the family; the declaration clause removed, and (ii) fails; the `resume` clause removed, and (iii) fails. A mutation whose case does not fail comes to me, and nothing is written to match.
   - S-4 is not changed and passes. No sleep, retry, longer timeout or skip.

4. **F-1: the behaviour stays, and item 3 of KNOWN-LIMITATIONS says it.** The words are mine under the delegation. Two pairs in `KNOWN-LIMITATIONS.md`; by my script each Old stands once at 50a6b0f5.

Old:

````text
the app offers to declare an identity column beside the Open buttons. Declaring opens the file again:
````

New:

````text
the app offers to declare an identity column beside the Open buttons. The offer stands until the next open. If that open is of another file or of a project and ends without opening it, the file stays on the map without the offer; opening the file again brings the offer back. Declaring opens the file again:
````

Old, in the comment under the paragraph:

````text
(ADV-2026-11-23-26 item 2, D4), not the human's;
````

New:

````text
(ADV-2026-11-23-26 item 2, D4; the two sentences on how long the offer stands are ADV-2026-12-10-16 item 4), not the human's;
````

5. **F-2: two pairs in `AdmissionPanel.tsx`,** as you give them. By my script each Old stands once.

Old:

````text
(a declaration started from that offer)
````

New:

````text
(a declaration started from that offer, or the same file opened again)
````

Old:

````text
A declaration from the session-tier offer was cancelled:
````

New:

````text
A declaration from the session-tier offer, or an open of the same file again, was cancelled:
````

   The worker writes the comment of the new condition. It says what the condition does and which code is the case, and it does not say that anybody has seen such a refusal.

6. **The amendment comes first.** It is headed as a declaration before code on a finding of the reviewer's read, with no class. It holds:
   - the condition, the test with its three cases, the three mutations and the failure predicted for each;
   - its own figures for the commit's lines, product and test apart; over them the worker stops;
   - that S-4 pins `engine.identity_unusable` alone, and that at 50a6b0f5 the two clauses of the form were true for that code only. The closing amendment records this as class 2;
   - that no run of the real app shows a declaration refused with another code. The clause rests on S-4 and the new test, at the level of `runAdmitPath`.

7. **The order.** One worker commit with the condition, the test, the two pairs of item 4 and the two of item 5, and nothing else. Then the worker merges main in. Then the reviewer's narrow read of both, alone:
   - it runs the host tests and the three mutations;
   - it reads the new sentences of item 4 clause by clause against the code, for an open of another file and of a project that is refused, cancelled, or ends at the reopen's question or at data not found, and it says for each whether the file stays on the map. A clause that does not hold comes to me unreworded;
   - it reads the three comments clause by clause;
   - it gives the posture sentences in so many words at the new head, because the piece's own diff has changed.
   No second read by the architect: the commit makes the code do what the form the architect gated already says, on one module, with nothing on the wire.
   After it the turn goes on as ADV-2026-11-30-12 has it: E-1's series once at the merged head, section 7's count again with these lines, one amendment, the pull request, the merge request.

8. Nothing here is reserved. The commit is page code and words: no command, no capability file, nothing of `docs/09` and nothing of how the data plane admits a consumer.
