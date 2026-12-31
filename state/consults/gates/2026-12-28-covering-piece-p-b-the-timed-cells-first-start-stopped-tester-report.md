*The tester's report on the first start of the timed cells, filed by the custodian as it came. The path it names is kept for the last report. No cell ran.*

STOPPED at writing the series scripts, before any cell: a refusal. cells ended 0 of 16; at their limit none; first connection failed 0; panic lines 0, others 0. No hold was taken, no app was started and nothing of mine runs.
REPORT PATH: state/consults/gates/2026-12-27-covering-piece-p-b-the-suites-and-the-timed-runs-tester-report.md

**The refusal, whole, verbatim.** It was returned by the Write tool to two calls sent together, for `D:/wt-data/pb-runs-1227/cells/series.sh` and `D:/wt-data/pb-runs-1227/cells/check.sh`, the same text to each:

"spatial-guardian: refused, because the path cannot be placed."

My inference, not tested: the folder `cells` did not exist, because I had not made it before the Write. I did not make it afterwards, retry, or write the files another way. That is my fault in the order of my calls.

**Time matters.** The stop was at about 01:31Z on 2026-12-28. Your order says the last quiet reading begins no later than 2026-12-28T02:30:00Z. A restart needs your word, and possibly a new last start time.

**Something else you need to know before a restart.** My context was compacted earlier, and I no longer hold the text of your original brief's steps 8 to 10, or of THE APP, THE MACHINE, LIMITS and THE LAST REPORT. What I kept is the constraints (machine, refusals, waits, quoting, app log folder). I may not open my transcript, so I cannot recover the rest. Please send steps 8 and 9 and the last report's first line with a restart, or name a file in my folder that holds them.

**Done before the stop (reads only)**
- Form at `origin/main`: sha256 ce6e8a16bed83bef60578a82fbbcadea7ba2e270dfff61d1dc1db5e2a10e144e, as you gave it. I read Amendment 7 whole, and sections 5 to 7.
- Head worktree: 5448f47b039726bc2f545e1bff4ae296d1d19b54, status empty. `git diff --name-only` from f646f76c1 gives `frontends/shell/e2e/unplaced-rows-timing.mjs` alone.
- Exes: I did not re-check them in this turn. The head exe matched cd26dbe9... in the BA trial's checks at about 23:33Z. `check.sh` would have checked both.
- Q2 share: the file is `D:/wt/pa-build-1222/target/fixtures/manual-walkthrough/unplaced-share.parquet`, 61,900,317 bytes, modified 2026-12-27T16:33:18Z, sha256 09bd05bcd5a5a8e671cf3ec30324c44902410905688f5fbfe947241a7e4b3269. I did not make it and hold no recorded hash for it. Please say whether it is the file to use.
- One full status read, outside any hold and not part of the series procedure, only to learn the output's format: "reading quiet=False average=22.9% peaks-over-25=21 samples=60 others=none since-last-end=945s because: average 22.9% not under 10%; 21 samples above 25% (at most 5)". Holds none, bookings none. The machine hash check before it passed.

**Plan for a restart, not run and not tested**
- One script that makes its folders and does the whole series: the quiet wait, the hold, the four conditions before each later cell (printed from their comparisons), and the end of the series after the stops you listed.
- Sixteen cells in your order, each in its own folder with `--out`, `-Minutes` 150.
- For "the only hold is mine" it would match the hold line by my `-What` text and then keep that line's pid.

No results-table line was written, and there is no measurement to hand to a gate.

**Model:** claude-sonnet-5-6, no override. The one handoff is the compaction named above.

**Refusals:** one, quoted above (spatial-guardian, on the two Write calls).
