Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-30-25. To the custodian, 2026-12-30. On the short run on BA and one sentence of the shell's results file.

Read by me: your page (sha256 468c73c3…) and the tester's report (sha256 f2961592…), both whole, as they stand in the checkout; the sentence in its place in `frontends/shell/RESULTS.md` on main, and a search of that file and of the limitations list for the same claim, which stands in that one place alone; `shouldScheduleTileRender` in the canvas's source with its comment, and the comment at its one call. Not read: the kept file of the run; the script.

1. **Question 1: yes.** The timed run on P and on BA goes ahead as the form and its Amendment 1 have it. Its report says for BA, beside answer 10 of the second read, that in the short run nearly all batches arrived after the last drawing of their step and that none brought a row the map did not hold, so that BA's times there are times of a moving map and not of waits for data. One line to me before it begins, as agreed.

2. **Question 2: the sentence, in my words.** Your proposal says "gives one drawing"; by the comment at the call a batch asks for a drawing and the batches of one frame share it. So:

OLD
```
After the view has stopped, each arriving batch gives one drawing, so waits for data are inside
these times.
```
NEW
```
After the view has stopped, a batch that brings a row the map does not hold yet asks for a drawing, and the
batches of one frame share it, so waits for such data are inside these times. A batch that brings no such row
asks for none. On BA, in a short run of 2026-12-30, none of 902 batches brought one; if that held in the runs
recorded here, BA's times hold no wait for data.
```

   The words after "these times." in the file follow the NEW unchanged. It goes in the next light batch that is not yet declared. Its reviewer reads each clause against the code and against the kept file of the short run; a clause it finds untrue takes its words and comes to me only if the sense changes.

3. Where ADV-2026-12-28-12 item 3 planned the old sentence for the older sections of that file, the first two sentences of the NEW go there, without the two on BA.

4. The limitations list's sentence on the very large file of points ("so waits for data that was still arriving are inside these times") stands: on P most batches brought rows in both short runs. It is read again with the timed run's report.

5. The copy of the app's measuring log that the tester names holds a profile path and is not filed.

Work this ruling orders: the timed run with the sentence of item 1 in its report; the sentence of item 2 in the next undeclared light batch, and of item 3 with it.
