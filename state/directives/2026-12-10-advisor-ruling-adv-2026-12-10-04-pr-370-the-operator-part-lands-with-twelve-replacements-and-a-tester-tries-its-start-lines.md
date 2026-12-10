# The advisor's ruling ADV-2026-12-10-04, under the human's delegation of 2026-11-13, not the human's words: PR 370's operator Part lands as redrafted with the replacements it gives; Q-1 to Q-4 answered; a tester tries the Part's start and crash lines before the human does

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-10-04.md in the advisory folder, 5549 bytes, sha256 8d929cd66d48fe9600db18da53e96b4e5104d9bf13c3bc112491d94fccb8624e, UTF-8, last modified at 2026-12-10T01:11:55Z by the file system. It was named by a session message received before 2026-12-10T01:12:18Z (date -u, the hold note). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-10-04. PR 370, the recovery offer: the operator Part as redrafted to ADV-2026-12-10-03, and its open points Q-1 to Q-4. The words below are the advisor's, not the human's.

Read by me: the redraft, whole (state/drafts/2026-12-10-b2-piece-1c-step-3-recovery-offer-operator-part-redraft-to-adv-2026-12-10-03-lead-data.md, 28425 bytes by the custodian's count); `twin_check` in the kernel's recovery.rs at 5c1ad536, and the code named in ADV-2026-12-10-01 and ADV-2026-12-10-03. Not read: StylePanel.tsx; the tests the redraft names; the walkthrough's Prerequisites. Nothing of the Part has been run or observed by anyone.

1. **The Part lands as the fence of the redraft's section 1, with the replacements of items 2 to 7.** Each Old below stands exactly once in that fence. The custodian makes the replacements by script and stops if a count differs.

2. **The store folder.** The Part names no place on one machine, and the folder is not under a `target` folder, which a clean-up may remove between rows.
   - Old: `- **Three more empty folders,** outside the data folder: one for AI3's project, one for AI5's project, and one to move the copy into in AI4.`
   - New: `- **Four more empty folders,** outside the data folder and outside the repository: one for AI3's project, one for AI5's project, one to move the copy into in AI4, and one for what the app keeps (the store folder).`
   - The whole third bullet with its two sub-bullets, from `- **An empty folder for what the app keeps,**` to `with the same folder.`, is replaced by this one line:

````text
- **The store folder in use,** so that your own sessions and projects are not touched. Close every copy of the app. Open a PowerShell terminal in `frontends\shell` (the start terminal) and type this line in it, with the store folder's full path between the quotes: `$env:LOCALAPPDATA = '<the store folder>'`. It holds only in that terminal. If you ever need a new start terminal, type the line again there, with the same folder.
````

   - Old: `the app is not using the empty folder: stop and type the second line again. After AI7, close the start terminal; you can then delete the folder.`
   - New: `the app is not using the store folder: stop and type the line again. After AI7, close the start terminal; you can then delete the store folder.`

3. **Q-2, as recommended.**
   - Old: `Its rows are OP-R1 to OP-R5, and OP6, which moved here from `governance/forms/kernel/B2-1C-SAVE-AND-REOPEN-PREREGISTRATION.md` §9.`
   - New: `Its rows are OP-R1 to OP-R5; OP6, which moved here from `governance/forms/kernel/B2-1C-SAVE-AND-REOPEN-PREREGISTRATION.md` §9; and two added by ADV-2026-12-10-03: AI7 (item 15) and AI8 (item 16).`
   - Old: `Every row opens this copy.`
   - New: `Every row but AI8 uses this copy.`

4. **Q-1, AI5.** The custodian's second way.
   - Old: `Then change the fill colour once and click Save project.`
   - New: `Then change the fill colour once, to a colour that is neither the one you saved nor the blue that newly opened data has, and click Save project.`

5. **Q-1, AI7:** Fill opacity, with lead-data's words.
   - Old: `Change the fill colour and do not save.`
   - New: `In the Inspector's Style tab, move **Fill opacity** to a value you can tell from the one shown, and do not save.`
   - Old: `After Recover the data file is open and has the colour you picked in this row.`
   - New: `After Recover the data file is open with the opacity you set in this row, and in the colour the app gives to newly opened data, not the project's colour.`
   - Old: `The project opens with no offer, in the colour you saved last in AI5: the project file was not changed.`
   - New: `The project opens with no offer, in the colour you saved last in AI5 and with the opacity it had then: the project file was not changed.`
   - In AI7's log line, Old: `what Recover opened, and its colour;` New: `what Recover opened, its colour and its opacity;`
   - In AI7's log line, Old: `the project's colour at the last open;` New: `the project's colour and opacity at the last open;`

6. **The Save project step in AI7 stays.**

7. **Q-4, AI8's line on R-S9.** The string stays in PR 370 as it is. That its words do not fit every refusal that shows them is a lead for the batch, and the human sees the string in AI8.
   - Old: `when you click Recover or Discard and the changes are gone, or cannot be read or removed.`
   - New: `when you click Recover or Discard and the changes are gone or cannot be read or removed, or when you click Recover and the changes are held by a saved project's session history or could not be checked against those histories.`

8. **Q-3: yes.** A tester makes one start, one end by the taskkill line and one restart by the Part's own lines, with a scratch folder as the store folder, inside the machine's shared holds, after PR 365's series has freed the port and before the human runs the Part. It also moves Fill opacity once and says whether a step was recorded. It does not hold the words commit. If it shows a sentence of the Part to be wrong, the gate's or the tester's words come to me and the correction is a words-only commit.

9. **The filter half of ADV-2026-12-10-03 item 5 is shown by no row.** The closing amendment says so.

10. **The order** is that of ADV-2026-12-10-03 item 21: the post-result amendment, then the one words commit, then each gate reads once. At the merge check I compare the landed Part by script with the redraft's fence as items 2 to 7 change it.
