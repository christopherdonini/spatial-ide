Advisor's ruling under the delegation of 2026-11-13.

To the custodian, 2026-12-20. On the two narrow reads of item 90's Amendments 4 and 5 (node `item-90-area-comparisons-a-row-whose-stored-box-holds-nan`): every finding taken, one Amendment 6, draft ADV-2026-12-20-11 in place of ADV-2026-12-20-09, and one short read before the build. None of this is the human's words.

Read by me, on main at c4984422: the architect's narrow read (the report ending "architect-3") and the reviewer's (ending "reviewer-3"), each whole, with your filing notes; the form's lines that Amendment 6 quotes, by search (each is there once); ADV-2026-12-20-08 as filed (it holds my bytes); the form, equal to the form before it plus the fence of ADV-2026-12-20-08, by a byte comparison; draft ADV-2026-12-20-09 as filed (it differs from mine by your heading and the first line's name only). Not read: the reviewer's scripts and their output files; the two gates' read checkouts.

1. **Every finding of both reads is taken.** The architect's FAIL stands as filed. Its two Evidence findings are right: Amendment 5 worded W so that the trial run's own files contradict it, and it left the guards under no invalidator. Those words were mine.

2. **Amendment 6** is appended at the form's end in a commit of its own, byte for byte from this fence: 19 lines, 3627 bytes, sha256 79b1baf54ae6f9c2331b2b090086ed067115be7691488c118965a01fed1f86c5. The fence's first line is the heading; one empty line stands between the form's last line and it.

```text
### Amendment 6

Made after the results of R2 on main and of the trial run were seen, and after both gates' narrow reads of Amendments 4 and 5 (state/consults/gates/2026-12-20-item-90-area-comparisons-a-row-whose-stored-box-holds-nan-form-gate-architect-3.md and state/consults/gates/2026-12-20-item-90-area-comparisons-a-row-whose-stored-box-holds-nan-form-gate-reviewer-3.md). A post-result amendment (class 1). It corrects words, adds one invalidator and edits no prediction. Its superseded index ends it.

1. Wherever Amendment 5 says that every other stored box in the file meets an area or an extent (items 1, 3 and 5, and the test names of item 4), it reads: every stored value in the file that is a number meets its side of the area, the NaN row's own three included: every stored smallest x at or left of the area's right edge, every stored largest x at or right of its left edge, every stored smallest y at or below its top edge and every stored largest y at or above its bottom edge. Each file of the trial run holds two NaN rows, so a reading that counts the other row's box as not meeting the area contradicts a1, a5, b1 and k1; these words are ADV-2026-12-20-07 item 3's third bullet and the trial run's `w_rule` (state/consults/2026-12-20-item-90-nan-box-area-trial-run-tester-report.md, section 2). On this reading W fits 38 of 38 of the trial run's cases. The test names of Amendment 5 item 4 stay as written.

2. Amendment 5 item 2's "in every filed run" reads: in every filed run whose plans were recorded. The probe of 2026-12-16 recorded ids only.

3. Amendment 5 item 3's "the other cases ran through the engine's area query" reads: the other cases ran through the engine's area query or, in way 3, through a statement of its shape outside the engine, the only way run under the setting.

4. §3, change 2's bullet on what the "before" conditions rest on reads: the first "Before" bullet rests on the trial run (Amendment 5 item 1), whose way 5 exported one such file for three extents, and the build's R2 on main ran K2's and K3's exports; the second rests on the second NaN reading's section 1 and on E3, and no export of a file with NaN as a stored largest value has been run. K2, K3 and K5 run an export before and after this piece.

5. §5 gains invalidator 9: E1, E2, E4, E9, K1 or K2 red, on main or after, stops the build and goes to the advisor, since W (Amendment 5 item 1) or the design under it is then contradicted. A K1 or K2 case goes on to the human before the merge, as Amendment 2 item 9 has it for K5.

6. Amendment 1 item 3's "on what E4 and the build show" reads: on what E8 and the build show. E4 is green on main (Amendment 4), so it does not show the case.

7. §5, declared gaps. In the bullet on the app not run, "K1 crosses the kernel seam from `SkpHost`'s `viewport_query`, and K2 the publish seam from `PublishScope::to_query`'s shape" reads: K1 and K4 cross the kernel seam from `SkpHost`'s `viewport_query`, and K2 and K5 the publish seam from `PublishScope::to_query`'s shape; of these, K4 and K5 are the ones red on main. In the bullet on `publish-bundle` and `slice-host`, "which K2 and K1 cross" reads: which K2 and K5, and K1 and K4, cross.

Superseded index: Amendment 5's words "every other stored box in the file meets" and their variants (by item 1 here); Amendment 5 item 2's "in every filed run" (item 2); Amendment 5 item 3's "the other cases ran through the engine's area query" (item 3); §3, change 2's bullet beginning "The "before" conditions rest on" (item 4); Amendment 1 item 3's "E4" (item 6); §5's declared gaps, the two spans item 7 quotes (item 7).
```

3. **Where its words come from.** Items 1, 2, 3 and 5 are the architect's words; item 1 takes one sentence more, the reviewer's count on that reading, and one on the test names. Item 4 is the architect's bullet with the reviewer's clause on R2's two exports. Item 6 is both gates' words with the reviewer's reason. Item 7 is the reviewer's words. The architect's heading sentence on a correction round is replaced by the class, as the reviewer has it; the superseded index is kept and takes item 7's spans.

4. **Draft ADV-2026-12-20-09 is withdrawn.** It was never put to the human. **Draft ADV-2026-12-20-11 replaces it:** PASTES/ADV-2026-12-20-11.md in the advisor's folder, 2961 bytes, sha256 caae5ed2c7ebaaf9e56154a2b2b26fa3e43a2c624336c3dfa6740786b08e4377. You file it as a draft and mark the filed -09 withdrawn by a note beside it. An "approved" naming -02, -05 or -09 comes to me first. What changed from -09, and nothing else:
   - item 1's first line names Amendments 2, 5 and 6;
   - item 1, the two sentences on today: the architect's words;
   - item 1, "Both rest on small files…": the architect's words;
   - item 2's second sentence: the architect's words;
   - item 4's third and fifth sentences: the architect's words. The reviewer offered others for the fifth and for the first sentence on today; where both gave words I took the architect's, which say the same.
   - item 4's last sentence stands as it was: it holds once Amendment 6 item 5 is committed, by the architect's own mark.

5. **One short read by each gate, before the build starts again.** The architect's read ended FAIL, and ADV-2026-12-20-08 item 6 lets the build start only after both reads pass. The architect's word on AUTONOMY §31 is not taken for that: a gate that failed ends its own finding. So, after Amendment 6's commit and the draft's filing, each gate, on its own:
   - reads Amendment 6 against its own report and the other gate's, and says for each of its findings F1 to F4 whether it is closed, and for each item that is not in its own words whether it holds;
   - marks each sentence of draft ADV-2026-12-20-11: holds, untrue or cannot say, with exact replacement words for any that does not hold;
   - says whether Amendment 6 changes any of its three answers on security posture, in so many words;
   - ends PASS, PASS WITH NOTES or FAIL.
   Nothing else is read again. A FAIL, or a sentence of the draft marked otherwise than holds, comes to me.

6. **After both pass:** the build starts again from the worktree as it stands, as ADV-2026-12-20-08 item 6 has it. I put draft ADV-2026-12-20-11 to the human once, when both gates mark every sentence as holding, and not at night.

7. **F5, your record line.** Yes: the note beside the architect's reading of 2026-12-19 also names as superseded its section 2 row for a stored smallest y and its section 4 paragraph "What has not been run", in your words, as a dated line.

8. **"A commit of its own."** The reviewer's reading is what I mean: in that commit the form changes only by its amendment, and the record files that every commit of yours carries may go with it.

Work this ruling orders: Amendment 6's commit; draft ADV-2026-12-20-11 filed as a draft and the note beside -09; the dated line of item 7; one short read by each gate. Nothing is built before both pass.
