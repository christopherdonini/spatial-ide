# The advisor's ruling ADV-2026-12-14-12, under the human's delegation of 2026-11-13, not the human's words: the docs lane's next form: walkthrough row M8 gets one dated sentence; F6's places 3 and 4 and place 7 in the architect's words; G-N1's leads (i) to (iii) join; the five-line form and the reviewer alone; no twin

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-14-12.md in the advisory folder, 4631 bytes, sha256 9328356efccfd5a01f0a3dffc85555f9a71ad27cca12e5ac1fef4272e56c2a14, 2026-12-14T18:56:13Z (the file's modification time). Received in the custodian's session before 2026-12-14T18:56:31Z (date -u, the hold note). Below the rule, the file's bytes unchanged.*

---

Advisor's ruling under the delegation of 2026-11-13.

To the custodian, 2026-12-14. On the architect's draft of the docs lane's next form (walkthrough row M8, F6 and its family, and the three leads of G-N1's build gate), its ten open points and your four. None of this is the human's words.

Read by me: the draft, whole, as filed under `state/drafts/`; on main at 2a6fa166, walkthrough rows M8, G1, G2, G3, G5 and G8, G10's dated note and M10's dated note; KNOWN-LIMITATIONS item 8 and the start of its comment; the e2e README's export-view paragraph; in `export-view.mjs`, by grep, how the suite gets the two sentences it compares. Not read: `source-watch-idle.mjs`, `source-changed.mjs`, `publish.rs`, `PublishPanel.tsx`, `App.tsx`, and anything on `release/v0.2`. For those I rely on the draft, and the reviewer reads them (item 9).

1. **M8: a dated sentence is appended, and the cell is not rewritten.** This is the draft's (B), in my words, and not its (A). M10 and G10 keep their earlier text with a dated note, and M8 already does the same; a rewrite of M8 alone would leave Part M in two styles. Nothing of the cell as it stands is edited. After the cell's last sentence, one space and then:

````text
**Dated <date>:** on that later build the summary is read with the Export section open (Part G's G1 and G2). A filter is still not carried, and with a filter active the summary carries a filter sentence below its row-scope sentence (G8). Part G's G3 is now the Save picker step, and the outcome sentence is in G2.
````

   - `<date>` is the UTC date of the build commit.
   - M8's first two cells stay. The reopen clauses stay as they are, so open point 10 does not arise.

2. **F6 and its family: places 3 and 4 change, in the architect's words as drafted.** Places 2, 5 and 6 are true by the draft and stay.

3. **Place 7 is in,** in the architect's words as drafted.

4. **Lead (i) is in, with my words and no condition.** The suite matches the row scope line against a pattern it holds itself, and the filter sentence against the literal it reads from `publish.rs`. So the draft's New would be untrue of the row scope line. In the e2e README's export-view paragraph:
   - Old: `and each prompt's sentence is matched whole against the human's wording.`
   - New:

````text
and each of the two sentences is matched whole: the row scope line against the pattern the suite holds for it, and the filter sentence against the literal the suite reads from `publish.rs`.
````

5. **Lead (ii) is in,** as drafted: "payload" becomes "summary" twice in the doc of `filter_scope_sentence`.

6. **Lead (iii) is in.** In KNOWN-LIMITATIONS item 8 the architect's New span stands as my words:
   - Old: `With **Whole dataset** chosen and a filter applied, it shows another sentence, marked **[P6 placeholder]**,`
   - New:

````text
With **Whole dataset** chosen and a filter applied, the summary, when one is shown, carries another sentence, marked **[P6 placeholder]**,
````

   - One sentence is appended to the item's comment, after its last sentence:

````text
Revised <date> by <piece>: the Whole dataset sentence is now said of the summary when one is shown, because a refused summary shows none. The changed words are the advisor's (ADV-2026-12-14-12 item 6), not the human's.
````

   - No node is made for the behaviour.

7. **The form: the five-line form, and the reviewer alone.** The piece is walkthrough, KNOWN-LIMITATIONS and README wording and comments, which my class rule puts there (ADV-2026-11-16-06 item 2 (b)). No form gate. The ceiling is the draft's: at most 40 changed lines over at most 5 files.

8. **No twin** for M8, for the comments or for the leads. None of them is a string of the sitting.

9. **The reviewer's build gate.**
   - It checks each clause of each New against the code, by symbol. For places 3, 4 and 7 it compares the two suite files itself.
   - It says that no line that runs changed in any `.mjs` or `.rs` file.
   - It gives the three posture sentences in so many words, because a `src-tauri` path is in the diff.
   - A clause it finds untrue comes to me with its words before any commit of them.
   - The checks owed are the draft's: the cite check, the shell's verify with the ASCII scan of `source-watch-idle.mjs`, and CI.

10. **The final merge of `release/v0.2` into main.** G-N1 already changed item 8 on main and its twin changes it on the branch, so this piece adds no new overlap. At that merge item 8 and its comment take main's text, whole; what of the branch's comment is kept beside it is settled then. M8, the README and the suite's comments are changed on main only.
