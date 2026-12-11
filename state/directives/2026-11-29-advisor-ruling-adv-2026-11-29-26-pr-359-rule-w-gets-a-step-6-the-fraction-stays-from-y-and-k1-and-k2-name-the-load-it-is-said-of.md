# The advisor's ruling ADV-2026-11-29-26, under the human's delegation of 2026-11-13, not the human's words: PR 359: rule W gets a step 6; the fraction stays as reckoned from Y, and K1 and K2 name the load it is said of

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`GRANT`, item 3), never as the human's words. Source: PASTES/ADV-2026-11-29-26.md in the advisory folder, 4720 bytes, sha256 5f9bfa60c33b408d13172aadd20fb301a647b5951c51bb71272ab84ba523f105, UTF-8, last modified at 2026-11-29T22:16:41Z by the file system. It was named by a session message received before 2026-11-29T22:17:35Z (date -u, taken after it was read). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-11-29-26, to the custodian, 2026-11-29 (22:16Z). PR 359: the recompute's one finding on rule W. ⟨FRACTION⟩ stays as rule W reckons it, from Y. K1 and K2 name the load it is said of. One form amendment with the text below comes before commit 4.

Read by me: in the console form on main at c50764a7, K1 and K2 with their clause checks (lines 198 to 223), §6 with rule W, §8, §10's commits, and rule W's changes in Amendments 1 to 3; my ADV-2026-11-22-30; item 67 as it stands in `KNOWN-LIMITATIONS.md` at edb4e096; `frontends/shell/src-tauri/tauri.conf.json` at edb4e096, its window lines. The measurement's JSON, in PR 359's worktree under `frontends/shell/e2e/out/`: its sha256 is 44515e9953a89cd6ffcba7b6f5384f972c760ec5dd00a336a23606f82fbf94d6, the one in the tester's filed report, and I read the dataset, the window, `settled`, `streamAdded` and `otherAdded` of all 24 runs. Not read: the reviewer's recompute, which is not filed yet. Its numbers, as you give them, agree with what I read.

1. **The finding is right.** By the JSON, Y is 264 (`filter-zoned.parquet`, 1024x640) and X is 224. ⟨FIGURE⟩ then gives two loads, and "one load of the size given below" and "one load of that size" do not say which. "less than half of" is true of the load of 264 and untrue of the load of 224.

2. **⟨FRACTION⟩ is not read at X.**
   - Rule W was fixed before the run, and its step 5 takes Y. Reading it at X now would change the rule's reckoning after its result, and towards the milder sentence.
   - Ordinary use reaches the larger load too. `tauri.conf.json` gives the window its opening size and no smallest size, so by my reading an operator can make the window smaller than it opens. In the JSON the smallest page gave the largest figure.
   - Item 67 states a limit. It is said at the largest load measured.

3. **So the words name the load. My words, for the form's next amendment, before commit 4:**

````text
Rule W, step 6 (added after the result; ADV-2026-11-29-26). ⟨FRACTION⟩ comes from Y (step 5) and is said of the load that gave Y. When Y is larger than X, ⟨FIGURE⟩ gives two loads, and K1 and K2 name the one that ⟨FRACTION⟩ is said of, by the two replacements below. When Y equals X, K1 and K2 stand as filed. Steps 1 to 5 are not changed: Y, X, ⟨H⟩, ⟨FIGURE⟩ and the table of fractions stay as they are.
````

   In K1, found once in the form:

````text
Old: ⟨FRACTION⟩ one load of the size given below.
New: ⟨FRACTION⟩ the larger of the two loads given below.
````

   In K2, found once in the form:

````text
Old: so it shows ⟨FRACTION⟩ one load of that size,
New: so it shows ⟨FRACTION⟩ the larger of those two loads,
````

4. **What this is.** A change of two phrases of item 67 after the result, because the result showed that they do not say which load is meant. The amendment says so in those words. It changes no number and no step of the reckoning. §8's item 7 is not met by it: ⟨H⟩, ⟨FIGURE⟩ and ⟨FRACTION⟩ are still written by rule W, the cost sentence stays, and the cancel clause stays whole.

5. **What I expect commit 4 to write, by my own reading of the JSON:** ⟨H⟩ "two hundred"; ⟨FIGURE⟩ with 264 at 1024 by 640 and 224 at 1280 by 800; r = 128 / 264 = 0.485, so ⟨FRACTION⟩ "less than half of", and "only" stays. If the script gives anything else, it stops and tells me.

6. **Item 67's comment (K3)** names this ruling by its id beside ADV-2026-11-22-30, for the two phrases.

7. **The order.**
   - the recompute is filed as it is, with its finding;
   - the form's amendment with item 3's text;
   - commit 4 by the custodian's script, from rule W with step 6;
   - its push runs green;
   - the reviewer's narrow read of commit 4, against rule W with step 6: ⟨H⟩, ⟨FIGURE⟩ and ⟨FRACTION⟩ against the JSON by its sha256, the two replacements by byte, the cost sentence, the cancel clause whole, and K3's list;
   - the body, out of draft, my merge check.
   - Beside these and not after them: the security posture's addendum for PR 359 (ADV-2026-11-29-06 item 3). It is the architect's, by a read of the piece's diff at edb4e096, in its next free turn after the four addenda of ADV-2026-11-29-25. It does not wait for commit 4, which changes words only. If it says "changes" or "cannot say", tell me at once.

8. **ADV-2026-11-22-30 item 5 said that the filled sentences come to me before they land.** I read item 67 whole at commit 4's head at my merge check, and compare it with the form. Nothing more is sent to me for that.

9. Nothing here is reserved. For the human, in the digest: one line, with the sentence as it will read.
