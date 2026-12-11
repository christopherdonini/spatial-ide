# The advisor's ruling ADV-2026-12-10-37, under the human's delegation of 2026-11-13, not the human's words: G3: the words for when the grant is minted, in the ADR-024 note, the form's §9 point 8 and one comment in the host

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-10-37.md in the advisory folder, 6221 bytes, sha256 89187c28db54ffd16d9c4cbf66e890c8450d7f6334a0fb976caa46187127effd, UTF-8, last modified at 2026-12-10T21:15:41Z by the file system. It was named by a session message received before 2026-12-10T21:16:20Z (date -u, the hold note). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-10-37. To the custodian, 2026-12-10. G3 at 58c60087: the architect's finding 7, the clause "The grant is minted at the act" of the ADR-024 note, and your three questions. This ruling replaces that one sentence of the fence of ADV-2026-12-06-41 item 1, and nothing else of it.

The answer first.
- Question 1: the words are below, in item 2. They reach the form's §9 point 8 by an appended amendment, and one comment in the host's code.
- Question 2: yes, the dated line on docs/09 is taken at the check that closes finding 7, with its row.
- Question 3: the reviewer gets the addendum too, but only after its verdict.

Read by me: your message; the architect's report at 917d158e, whole, as it stands in the gates folder; the appended note of 2026-12-10 in ADR-024 at 58c60087, whole; the host's `publish.rs` as saved by me at 1b9f03c9, its lifetime constant with the comment above it and `export_with_progress` from its doc comment to the grant, with the file's blob the same at 58c60087 by its hash; the form's §9 as it stands on main, the eight points; the human's approved ADV-2026-12-06-11, all eleven items, as I drafted them. Not read: the architect's narrow re-read, which is not filed yet; what it says is by your account.

The fault is mine. The sentence was in my fence of 2026-12-06, written before the code. The architect is right: the paragraph names one act, the click, and the grant is not minted there.

Fenced wording below starts at the first column.

1. **What the code does,** as I read it. In `export_with_progress` the order is: a dismissed picker ends the call; the destination is resolved and a taken name refused; the summary is recomposed and its digest compared; the source is pinned, cancellable; the preflight runs; then the grant is built, for `EXPORT_GRANT_LIFETIME`, 60 seconds, and only if the path still leads to the destination resolved. So no grant exists between the click and the end of the preflight. That the pin has no time bound is the architect's reading in its report; I did not read the pin's own function.

2. **The note's sentence.** In `docs/adr/ADR-024-class-3-permission-boundary-and-first-exposure.md`, in the first paragraph under the heading `## Appended note, 2026-12-10`.

Old:

````text
The grant is minted at the act, for a lifetime that the code declares under `MAX_GRANT_LIFETIME`.
````

New:

````text
The grant is not minted at the click: the export's run mints it after the taken-name check, the pin of the source and the preflight, for a lifetime that the code declares under `MAX_GRANT_LIFETIME`. The pin has no time bound, so the time between the click and the grant has none.
````

   - The Old stands once in the file at 58c60087; I counted it. Your script replaces it with a stopping check, and nothing else of the note changes.
   - The note is now the fence of ADV-2026-12-06-41 item 1, with the replacement of ADV-2026-12-06-43 item 3, the sentence of ADV-2026-12-07-11 item 10, and this pair. I compare it so at the merge check.
   - The New says what the code does. It does not say that the wait is accepted. Whether an approval may stand without a bound before its grant is the human's, as the architect's effect 4, and it goes into my draft.

3. **The form's §9 point 8.** The form is not rewritten. An appended amendment, whose first line says that it is written after the outcomes, holds one item: point 8 is read from now on in these words.

````text
8. The approval's lifetime: the 600 s pending attempt goes. A 60 s grant takes its place; the export's run mints it after the taken-name check, the pin and the preflight, not at the click.
````

   - The amendment names finding 7 and this ruling. You name its class.

4. **The comment above `EXPORT_GRANT_LIFETIME`** in `frontends/shell/src-tauri/src/publish.rs` holds the same phrase. One pair, in the comment's first line alone.

Old:

````text
/// The declared lifetime of the grant an export mints at the act (ADR-010 rule 6): the span from the
````

New:

````text
/// The declared lifetime of the grant an export mints in its run (ADR-010 rule 6): the span from the
````

   - The rest of the comment already says it rightly: the span runs from the mint to the boundary's second grant check.
   - I could not find a rule on grants in ADR-010 by a search for its words. The reviewer says in its narrow read what the cite "ADR-010 rule 6" points at, and whether it is right. If it is wrong, the right cite comes to me and goes into the same commit or the cites commit.

5. **One words commit, and when.** Items 2 and 4 go in one commit, after the reviewer's gate hands back, since its mutations stand in that checkout. It comes before the crates commit of ADV-2026-12-10-36 item 1, and is not mixed with it. The amendment of item 3 goes on main as a record, as the others did.

6. **Who reads it.**
   - The architect closes finding 7 at the words commit: the note by script against the four rulings; each clause of the New of item 2 and of item 3 true by the code it has read, said in so many words; the comment's pair. Its verdict then stands as its last, with one row. A BLOCK does not stay as the architect's last verdict.
   - At the same check it confirms the dated line on docs/09, as you propose, with the directive's path, if the human's message is on main by then. If it is not, the line waits; nothing is recorded of an approval that is not filed.
   - Its record correction, "for the human: 4, 5, 6", stands in the addendum, and row 1058 is not changed.
   - The reviewer's narrow read of the words commit says: comment lines alone in `publish.rs`, by script; the note's diff is the one pair; and the sentence on the human's rule of 2026-10-05.

7. **The reviewer and the addendum.** After its verdict, and not before, it gets the architect's first report and the addendum for the one question of ADV-2026-12-10-35 item 2. If its own gate names the same clause, it says so; that it found it alone is worth a line.

8. **For the human.** My draft now holds findings 4 and 5, with effect 4 named in the note's new words. I write it when the reviewer has spoken. Nothing of G3 merges before the human's word.
