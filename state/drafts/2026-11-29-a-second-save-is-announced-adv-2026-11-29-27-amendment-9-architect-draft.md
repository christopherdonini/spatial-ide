*Filed by the custodian: the hand-back of the architect's draft of the one amendment to A's form that ADV-2026-11-29-27 item 5 orders, read at main dbd115b1e26b039e8fa60fb89d6a2607f8a5f6e2 in the read checkout D:/wt/read-1129ac and at the exports in D:/wt-data/a-amend-1129. It is not in force until the advisor rules it. Two things the draft says are owed before filing were done by the custodian's script: Amendment 8 item 3's block, lines 141 to 171 of frontends/shell/e2e/conditions.mjs at 38e9209db45d9b00063b2801381554d57f330fa7 joined with LF and a final newline, has sha256 bafadedc8a3576d73ba23f4c8a84a3c8ec753927f971a7e128390a3a19f821eb, equal to Amendment 8 item 3's; and PR A's head 4caf319d is 4caf319de88ca663ee791d64b8d107fcaa7696f7. The span hashes of the record cites are left to the filing of the ruled amendment. The architect (claude-opus-5-5) was dispatched as logged at 2026-11-29T23:03:07Z (the same dispatch line names it) and received at 2026-11-29T23:14:05Z (date -u). By the facts script, its records run from 2026-11-29T23:02:59Z to 2026-11-29T23:12:48Z, 76 on claude-opus-5-5; its calls: Glob 12, Read 52, Grep 34, SubagentHandback 1; none of its calls names the main checkout as its starting folder. Its hand-back is below as received, with the harness indent removed; nothing is masked by the custodian. 21307 bytes, sha256 620651d27313a4e2bbc9fcd13b84a4d7494c4ce51d50fedee9e49127ed9d17a7. Its words are the architect's.*

---

A AMENDMENT DRAFT (ADV-2026-11-29-27 item 5): (b) yes; (d) kept; item 3 watcher after step 2's write
Reviewed: cut/a-second-save-is-announced @ 38e9209db45d9b00063b2801381554d57f330fa7. I also read the code at T 6ccd00d011b9765504c9e088c1354f530827491f, at PR A d6c2daf69eb500027197945f5a4302f0508e0f69 and at PR A's head 4caf319d (I could not read its full id: the worktree's gitdir is under the main checkout). Records were read at main dbd115b1e26b039e8fa60fb89d6a2607f8a5f6e2.

````text
## Amendment 9 — 2026-11-30 — the architect's draft, under ADV-2026-11-29-27 item 5: the run at T, read; §5's prediction on C-E2's other checks is class 2; PR A's corrected C-E2 comes in by the merge; E-A1's block kept

*Written after the run at T's outcome was seen. Not in force until the advisor rules it (ADV-2026-11-29-27 item 5). Nothing above is edited. Code is cited at the commit named beside it. None of those commits is on main, so each cite carries its commit and no hash (round 25, item 2). PR A's head is 4caf319d; its full id is filled from git before filing. Main's records are cited @ dbd115b1e26b039e8fa60fb89d6a2607f8a5f6e2, and each span's sha256 is computed by script before filing, because the drafter had no shell. Rulings are cited by id and item, and this form by section, amendment and item. A clause marked [judgment] is the architect's. Nothing here is reproduced text. "The report" is state/consults/gates/2026-11-29-a-second-save-is-announced-e-a1-runs-tester-second-dispatch.md @ dbd115b1.*

1. **(a) Class 2: a wrong prediction.** Two predictions in §5 are wrong: the third Predicted bullet, in its clause that every other C-E2 check passes, and the fourth Predicted bullet, that at T every C-E2 check outside E-A1 passes. The cause is ADV-2026-11-29-27 item 2. At T the save answers two notices, and C-E2's own checks at frontends/shell/e2e/conditions.mjs:135, :136, :176, :183 and :185 @ 6ccd00d0 fail on that count alone, as they did at d6c2daf6 (milestone 5's Amendment 26, C-E2-1; state/consults/2026-11-29-shell-migration-milestone-5-pr-a-rows-c-e1-and-c-e2-reviewer-read.md:44-49 @ dbd115b1).
   - §9a's Runs bullet on how the run at T must end carries the same prediction. It is read under this class 2, not as a further one [judgment].
   - I5 fired (ADV-2026-11-29-27 item 1). Neither §5 nor §9a is edited.

2. **(b) E-A1's red at T shows H0: yes.**
   - **Side by side.** The twelve C-E2 lines outside E-A1 at T (the report :38-41 and :45-52) have the same names and readings as the twelve at d6c2daf6 (state/consults/2026-11-29-shell-migration-milestone-5-pr-a-rows-c-e1-and-c-e2-at-d6c2daf6-tester-report.md:81-92 @ dbd115b1): the same five FAIL lines and the same seven PASS lines. The run at T adds only E-A1's three lines (the report :42-44).
   - **The strip's top at T.**
     - Before the second save, the top was SAVED_NOTICE's line. The save notices, in DOM order, are SAVED_NOTICE's and then MARK_WITHHELD_NOTICE's (the report :40), and the strip comes before Activity in the DOM (milestone 5's Amendment 26, C-E2-2). The withheld notice is S-3's one more (the report :41).
     - After the second save, the top was SAVED_NOTICE's line again, read from the strip itself (conditions.mjs:162 @ 6ccd00d0; the report :43).
     - From step 2 on, the top was session ended (the report :45).
   - **Both failed checks are H0's reading.**
     - The held strip element is still connected (the report :42; conditions.mjs:145, :152-160 @ 6ccd00d0).
     - The strip's text after the second save equals step 1's line (the report :43; conditions.mjs:140, :161-166 @ 6ccd00d0).
     - Neither check reads the count of notices, so the second notice that stands does not enter them [judgment, from conditions.mjs:138-167 @ 6ccd00d0].
   - **The third check passed as predicted:** no `.condition-occurrences` stands (the report :44). §4's E-A1 entry predicts red at the first two checks only.
   - **The second save reached the store** [judgment, by reading].
     - The hook awaits the save and answers not-asked after it (frontends/shell/src/App.tsx:1484-1488 @ 38e9209d; A does not change App.tsx, §1). The suite awaits the first save before the second (conditions.mjs:129, :147 @ 6ccd00d0), so the saver's in-flight drop does not apply (§0.1, the saver).
     - A refused answer or one with no view would have shown words other than those the strip showed (§0.1; the report :43).
     - An answer that is not null is dispatched (App.tsx:2249-2257 @ 38e9209d).
   - **PR 365's head does not bear on this** [judgment].
     - PR 365's eight files since 2095a7ac (Amendment 3 item 3) hold none of ConditionView.tsx, conditions.ts, StudioLayout.tsx, ProblemsTab.tsx and saveProject.ts.
     - Its App.tsx regions are the Colour-by effect, `issueQueryRef` and the canvas reset (governance/forms/frontends/COLOUR-BY-REFILL-KEEPS-THE-VIEW-PREREGISTRATION.md:258 @ dbd115b1). They are not the save site or the strip's top (App.tsx:2237-2259 and :2541 @ 38e9209d).
     - T, which holds PR 365's head, changed none of C-E2's twelve readings outside E-A1.
   - **What would refute it.** Each needs a read and no app start:
     - (1) the two temp folders kept under ADV-2026-11-29-27 item 8 show no write at the second save's time. This counts only if the kernel writes there at every confirmed save, which was not read here;
     - (2) a hunk of `git diff 2095a7ac 639a96cc -- frontends/shell/src/App.tsx` falls inside the save site or the strip's top render;
     - (3) a strip-scoped reading before the second save that is not SAVED_NOTICE's line.
   - **So,** under ADV-2026-11-29-27 item 5 (b): the run at T stands as A's red run, and no second run at T is made.

3. **ADV-2026-11-29-27 item 3: the watcher's line comes after step 2's write, and the item does not fall.**
   - **The suite's order at T:** step 1's checks (conditions.mjs:133-136 @ 6ccd00d0); step 1b (:138-167), whose wait on the held element runs to WAIT_TIMEOUT_MS, 60000 ms (:40, :150-160); step 2's write (:171); then the pan and the wait for session ended (:173-174).
   - **The suite's clock.** Step 1's save folder is named by the suite's clock before the first save: 1795992015131 ms (the report :80; conditions.mjs:127 @ 6ccd00d0).
     - Step 1b starts its wait only after the page's clock has passed the next whole second (:142-144).
     - At T the element stayed connected (the report :42), so the wait ran to its bound. The write is therefore no earlier than 1795992076000 ms [judgment: the suite and the page read one machine clock].
   - **The session log.** Its one warn line is at 1795992076172 ms (the report :64). Before it there is nothing but pool polls after the first look's tiles (the kept session log, lines 53-114; evidence, not Authority).
   - **The last page read before the write** (conditions.mjs:161-164 @ 6ccd00d0) found a `.save-notice` with the alert role as the strip's top (the report :42-43). Session ended, which takes the top over the notices (the report :45), was not yet shown then.
   - **Named, not blocking:** a case inside one request round trip, in which the log line is written before the DOM shows the raise.

4. **(c) What the run at P needs.**
   - **Why A cannot end green at 38e9209d:** the five checks stand at conditions.mjs:138, :139, :179, :186 and :188 @ 38e9209d (ADV-2026-11-29-27 item 5 (c)).
   - **The way in:** the merge commit that Amendment 3 item 4 orders, of PR A's settled head into this branch, with the reviewer's narrow read (Amendment 2 item 1), once PR A's rows have run at that head (ADV-2026-11-29-27 item 6).
   - **PR A's head may still move.**
     - At 4caf319d its C-E2 is Amendment 26's (conditions.mjs:132-138, :147, :154-157 @ 4caf319d).
     - Its narrow read and its rows are still to come (milestone 5's Amendment 30 item 8). A finding on a code line moves the head before the rows, and the one words commit of Amendment 30 item 7 moves it after them.
     - A merges the head the rows ran at, or that words commit if it comes before A's merge [judgment]. A later move comes in by another merge with a narrow read (§9a, Base).
   - **Taken by git with no hand** [judgment, from the two diffs of conditions.mjs since d6c2daf6]:
     - PR A's step 2 count, its step 3 rows check, its import, `OUT_DIR`, `noticeText` and its `finally` (conditions.mjs:147, :154-155 @ 4caf319d);
     - A's `isSavedLine` (conditions.mjs:85-86 @ 38e9209d).
     - PR A's rows check reads SAVED_NOTICE's words by `includes`, so A's time in brackets passes it (:155 @ 4caf319d).
   - **Needs a hand:**
     - **The header:** line 5 and the step lines (:5, :12-14 @ 38e9209d against :5, :12-15 @ 4caf319d). Both sides' words are kept, step 1b included.
     - **Step 1, the read:** PR A's `saved` and `withheld` by `noticeText` (:132-133 @ 4caf319d), joined with A's wait predicate by `isSavedLine` (:135 @ 38e9209d). PR A's `includes(saved)` (:134 @ 4caf319d) cannot match a line that ends with the time (frontends/shell/src/project/saveProject.ts:49, :123 @ 38e9209d), so at P that wait would end VOID [judgment].
     - **Step 1, the notices check:** exactly two notices. The first is a saved line by `isSavedLine`. The second is MARK_WITHHELD_NOTICE's words, which carry no time (saveProject.ts:124 @ 38e9209d). It joins :137 @ 4caf319d with :138 @ 38e9209d.
     - **Step 1, the S-3 line:** PR A's, as it stands (:138 @ 4caf319d).
     - **Step 3, the check that each `.save-notice` is once in the DOM:** exactly two. The first equals step 1b's second line and is a saved line. The second is MARK_WITHHELD_NOTICE's words. It joins :157 @ 4caf319d with :188 @ 38e9209d, where Amendment 7 item 2's class 9 stands.
     - **The e2e README's C-E2 entry** (frontends/shell/e2e/README.md:929 at both heads; the build worker's words, :927). Step 1 states both the time and the withheld-mark notice, with S-3 at 1. Step 1b's words stay. Step 2 states S-3 at 2. Step 3 states the two `.save-notice` rows. Step 4 states the save notices.
   - **No new class** [judgment]. Each line made by hand is PR A's ruled expectation joined with A's time form, which §4 places at P in steps 1 and 3. None adds a check. The narrow read checks each line against those two sources.
   - **§7** [judgment]. After the merge, §7 counts by its first-parent sum, which does not see the lines resolved in the merge commit. The closing amendment names them by `git show --remerge-diff <merge> -- frontends/shell/e2e/conditions.mjs frontends/shell/e2e/README.md`, and the narrow read reads them.
   - **Before the run at P** [judgment]: §9's suites that start no app pass at the merge's head, as Amendment 3 item 3 had them at the base.
   - **The run at P** is made at A's head after the merge. E-A1 is predicted green there, and so is every C-E2 check [judgment].
   - **To the advisor before that run** [judgment]: if PR A's C-E2 is not green at its settled head, or if ADV-2026-11-29-13 item 6's S3 node changes the second notice before the run at P, the reading of this item does not hold.

5. **(d) E-A1's block: kept.**
   - **What the hash covers.** Amendment 8 item 3's sha256 is over conditions.mjs:141-171 @ 38e9209d, from the line starting `  // 1b.` to the line before `  // 2. The write`.
   - **The hash is not recomputed here, because the drafter had no shell.**
     - The diff of conditions.mjs from 6ccd00d0 to 38e9209d has no hunk inside the block (:138-168 @ 6ccd00d0 against :141-171 @ 38e9209d). That agrees with Amendment 8 item 3.
     - The recompute is owed before filing: `git show 38e9209d:frontends/shell/e2e/conditions.mjs | sed -n '141,171p' | sha256sum`, against bafadedc8a3576d73ba23f4c8a84a3c8ec753927f971a7e128390a3a19f821eb.
   - **The merge can keep the block byte for byte** [judgment].
     - PR A changes no line inside it.
     - Every name the block reads stands at 4caf319d: `afterSave` (:134), `folder` (:128), `WAIT_TIMEOUT_MS` (:41), `sleep` (:49), `Void` (:51), `record` (:53) and `waitFor` (:58).
     - With two notices, `saveNotices[0]` is still the strip's SAVED_NOTICE line, and the strip holds one `.save-notice` (milestone 5's Amendment 26, C-E2-1 and C-E2-2).
   - **The conflict.** Git puts the block inside one conflict with step 1's checks, because PR A changes the two lines above it [judgment]. The hand takes the block as it stands. The narrow read recomputes the hash at the merge commit between the same two anchors. If it equals Amendment 8 item 3's, nothing is owed.
   - **If it does not equal it:**
     - The change is recorded by its class, and a run on the changed text at a commit that holds no fix is owed (§9a, Runs).
     - That commit is a merge of PR A's settled head into T 6ccd00d0, with the changed block and PR A's C-E2 as they stand, and without P's lines in steps 1 and 3, since T holds no fix [judgment]. Its predicted end is red at E-A1's not-connected and differs checks only.
     - Its ref, and how it is reached from main, go to the advisor before it is made.

6. **The order** stays as ADV-2026-11-29-27 item 6 gives it: this amendment, ruled and filed; then PR A's rows; then A's merge of PR A's head, with its narrow read; then the run at P. Amendment 6 item 3's run part reads the run at T as this amendment's item 2 reads it.

Read the last amendment first.
````

## Reasons by item

**(a)** §5 has two predictions about C-E2 outside E-A1: the third Predicted bullet's last clause, and the fourth bullet. §9a's Runs bullet ("every other C-E2 check passes") says the same thing again. I read it under the same class 2 so that no third class is opened. The ruling names only the two in §5.

**(b) Yes.** At d6c2daf6 C-E2 ran 12 checks: 7 PASS and 5 FAIL. At T the same 12 lines come back with identical names and details (report :38-41 and :45-52 against PR A's report :81-92), plus E-A1's three.

E-A1's two failures read things that do not depend on the count of notices:
- `held.isConnected`, where `held` is scoped to `.attention-strip` (T :145);
- the strip-scoped top text (T :162).

So the five failures caused by the second notice and E-A1's two are independent. The second notice is the "1 more" (report :41). It never takes the top: both notices have urgency 3 and SAVED is raised first (Amendment 26, C-E2-2). The DOM order (strip before Activity, Amendment 26) makes `saveNotices[0]` the strip's element.

One possibility could make the red vacuous: the second save dispatching nothing. I ruled it out by reading (the hook's await, the saver's paths, the words shown), and I named a check by reading that would refute it. That check needs no app start.

PR 365's bearing is my judgment. It rests on PR 365's form's declared App.tsx regions, not on its actual diff since 2095a7ac, which I could not run. That diff is named as a refuter.

Verbatim, from the report :42 (`state/consults/gates/2026-11-29-a-second-save-is-announced-e-a1-runs-tester-second-dispatch.md:42` @ dbd115b1): `FAIL  E-A1: the held save line is no longer connected, and the strip's top .save-notice carries the alert role  ::  the held element connected: true; the top's role "alert"`

**Item 3: the watcher's line is after the write.** I give three grounds:
- **The bound.** By the suite's order the write cannot come before 1795992076000 ms. The watcher's line is 172 ms after that.
- **The last read.** The page read made immediately before the write (no await between T :164 and :171 other than the synchronous sha256) still found the save notice on top. Session ended outranks a notice (report :45), so the session had not ended in the DOM by then.
- **Nothing earlier.** The session log shows nothing at step 1's time (about 1795992015 s) except pool polls (kept session log, lines 53-55). So S-3's "1 more" at step 1 can only be the second notice, as the advisor's item 3 says.

An inference I did not use in the draft: at d6c2daf6 there was no step 1b. There the save folder `save-1795969851314` (first-dispatch report :24) and the warn line at 1795969851407 (PR A's report :97) are 93 ms apart, which suggests the watcher answers a write within about 100 ms. I also inferred that this folder belongs to that run.

**(c)** I worked out the conflict map from the two diffs of conditions.mjs since d6c2daf6, assuming the merge base is d6c2daf6. PR 365 touches neither suite nor the C-E2 README line, so the merge base does not matter for these two files.

Git conflicts where both sides change the same or adjacent lines:
- the header (:5 and :12-15);
- :131-132 (PR A's `noticeText`, adjacent to A's wait predicate);
- :135-136 plus the block insertion;
- :154 at d6c2daf6;
- README :929.

The rest merges cleanly.

The step 1 wait predicate matters most. If PR A's `includes(saved)` won, the run at P would end VOID, not FAIL.

The README entry is a worker's line, not the human's (README :927). My suggested words for the worker, which the narrow read checks and which bind nothing:

…and checks that the strip's top is a `.save-notice` whose line begins with the owner's saved notice and ends with a time in brackets as `HH:MM:SS` (matched by its form, never by a literal time), then its withheld-mark notice, and S-3 at 1. Step 1b then saves again [A's words unchanged]… It then touches the copy's mtime (its sha256 unchanged) and pans, and checks that the top is session ended with S-3 at 2, that S-3 opens Activity on the Problems tab, that Problems lists the top row (S-10) and the two `.save-notice` rows, that `.canvas-session-ended` and each `.save-notice` are in the DOM once, and that no viewport-refusal or stream-terminal condition stands. It reopens the copy; once the reopen is admitted it waits, within the suite's bound, for session ended and the save notices to go, fails if any still stands at that bound, and then checks that Problems shows S-4, failing on any other reading.

I checked each clause against the merged code:
- the time on the first line: `isSavedLine` on the merged step 1 check;
- the withheld notice second, with no time: saveProject.ts:124 @ 38e9209d;
- S-3 at 1, then at 2: :138 and :147 @ 4caf319d;
- the two rows: :155 @ 4caf319d;
- each notice once: the merged :157/:188;
- the save notices go at the reopen: step 4 is unchanged.

**(d)** I could not recompute the hash: I had Read, Grep and Glob only. The block is byte-identical between T and A's head by the diff, and the diff of PR A since d6c2daf6 does not touch it. Every identifier the block uses exists at 4caf319d. So the merge can keep it, provided the conflict is resolved by taking the block verbatim. The hash recompute at the merge commit is the proof, and it is owed to a script. The contingency commit (PR A's head merged into T) is my design. Whether it can be reached from main is left to the advisor.

**Findings outside the draft (records):**
- The brief places PR A's three files under `state/consults/gates/`. On main at dbd115b1 they are at `state/consults/2026-11-29-shell-migration-milestone-5-pr-a-rows-c-e1-and-c-e2-{at-d6c2daf6-tester-report,reviewer-read,amendment-architect-draft}.md`.
- The suite log export (ea-13 line 1) carries an OS user name unmasked. The report masks it.

## Files read, with lines
- D:/wt/read-1129ac/state/directives/2026-11-29-advisor-ruling-adv-2026-11-29-27-…-the-architect-amends-first.md, whole (1-41)
- D:/wt/read-1129ac/governance/forms/frontends/A-SECOND-SAVE-IS-ANNOUNCED-PREREGISTRATION.md, whole (1-579): Amendments 8 back to 1, §0-§9c
- D:/wt/read-1129ac/state/consults/gates/2026-11-29-a-second-save-is-announced-e-a1-runs-tester-second-dispatch.md, 1-95; …-first-dispatch.md, 1-97
- D:/wt/read-1129ac/state/consults/2026-11-29-shell-migration-milestone-5-pr-a-rows-c-e1-and-c-e2-at-d6c2daf6-tester-report.md, 1-120
- D:/wt/read-1129ac/state/consults/2026-11-29-shell-migration-milestone-5-pr-a-rows-c-e1-and-c-e2-reviewer-read.md, 1-60 and by search (94)
- D:/wt/read-1129ac/state/consults/2026-11-29-shell-migration-milestone-5-pr-a-rows-c-e1-and-c-e2-amendment-architect-draft.md, by search (7-136)
- D:/wt/read-1129ac/governance/forms/frontends/SHELL-MIGRATION-MILESTONE-5-PREREGISTRATION.md, 2255-2423 (Amendments 26-30)
- D:/wt/read-1129ac/state/directives/2026-11-26-advisor-ruling-adv-2026-11-26-24-….md, whole; …/2026-11-29-advisor-ruling-adv-2026-11-29-13-….md, whole
- D:/wt/read-1129ac/state/consults/gates/2026-11-27-a-second-save-is-announced-build-gate-reviewer-read-part.md, 90-101 and by search
- D:/wt/read-1129ac/governance/forms/frontends/COLOUR-BY-REFILL-KEEPS-THE-VIEW-PREREGISTRATION.md, by search (App.tsx lines; 258); RECENTRE-STALL-THREE-OBSERVATIONS-PREREGISTRATION.md, by search (122-124)
- D:/wt-data/a-amend-1129/index.txt; conditions-at-T-6ccd00d0.mjs, whole; conditions-at-A-head-38e9209d.mjs, 1-200; conditions-at-PR-A-head-4caf319d.mjs, 120-159 and by search (41-58); diff-d6c2daf6-to-T.diff, diff-T-to-A-head.diff and diff-PR-A-d6c2daf6-to-head.diff, whole; README-at-A-head-38e9209d.md and README-at-PR-A-head-4caf319d.md, 918-931; ea-13-conditions-T.log, whole; ea-15-session-session-1795992006.log, whole; d6c2daf6-full.txt
- D:/wt/a2save/frontends/shell/src/project/saveProject.ts, whole @ 38e9209d; D:/wt/a2save/frontends/shell/src/App.tsx, 902-914, 1478-1494, 2237-2266, 2541
- D:/wt/m5a/.git (it points into the main checkout, so I did not follow it)
