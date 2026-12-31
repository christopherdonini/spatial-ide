ITEM 126, ONE SENTENCE: clauses hold 5 of 6; enter as drafted: no; my own words: below.

REPORT PATH: state/consults/gates/2026-12-31-item-126-one-sentence-tried-before-its-entry-reviewer.md

The order's sha256 matches. Code read at 764ee54a4 (with 535's cure) and b638665dc (without it). The number "two" fails: reports on main tell of three runs.

**1. "Two runs ... have met both refusals": FAILS. The number is three.**
- **The held run (E3), 764ee54a4:** both. Its log has two `candidate-look-refused` lines and one `filter-recovery-failed`; the Console shows two refused `viewport_query`.
- **The second red recover launch, b638665dc:** both. Its `filter-recovery-failed` line says that the re-issue "after a refused Apply also failed". The Apply's own code is not in the log.
- **E2 at the base, 2026-12-30, the same suite, build f14569999:** both. The build worker's report of `the-page-cancels-a-stream-whose-connection-failed` says "2 refused (the fifth and the filter recovery)". I have that report only, not the run's files. The test had made four loads fail, and that build kept their places. They no longer ran on the page, so it is not quite the item's case, but the drafted sentence does not exclude it.
- **The first red recover launch, cdaef9060:** one only. The Apply was refused; the request for the earlier view was accepted and completed.
- **Others:** E2 at its head was not refused. The third covering probe (2026-12-27) met two refusals, reported with two refused tile requests, not as an Apply. I searched `state/consults` for the code, the log line's name and the refusal's words, and found no fourth. A report that uses none of these would escape that.

**2. "both refusals": holds.** They are the item's two: the change, and the filter before asked for once more. In the recover run no filter was set before, so the second request was for the unfiltered view.

**3. "held open by the test itself, where the filter before stayed in force": holds.** Four data connections went to a port that never answers, with no event on any. They came from the open and three Applies. After the refusal the panel read `Applied: id >= 0`, with `id >= 1` in the field. The Console has three `record_step` rows, none for the refused change.

**4. "loads that ran by themselves, right after a file was opened": holds.**
- It was a file, not a project, and the launch's first step: `openPath`, then one Apply. No Recover came before.
- The file's first load had just completed. The Apply came after the tile plan, and both refusals were back within 282 ms of it. That was 1,033 ms after the log's first connection line. The log has no line for the open itself.
- The loads were map tiles that the app had started.

**5. "a build that still asked for map tiles it no longer needed": holds.** In that build `clearAll` cancels running tiles while the queue is still full. In the run, -1:6 and -1:7 were asked for and given up, so two needless requests. That they caused the refusal is my reading, not a logged fact; the clause does not claim it.

**6. "Neither run looked at the map": holds.** E3 took one picture, of the Filter panel alone, and read the status line (none was there). The recover suite failed waiting for the Console's row; it takes no picture, and its report names none.

**7. The whole, for a user who knows no code**
- **Map seen empty:** no, the last sentence prevents that.
- **Cannot happen after 535:** it leans that way. One run is put down to the test and the other to an older build, so a reader may think ordinary use is now safe. By reading, it is not: other loads can still fill the places (535's form, section 5). E3 itself ran on a build with the cure.
- **How many changes:** the item speaks of several. In the recover run one was enough, and the draft does not say so.

**8. The item's other sentences: they stay true.** The heading, "changed several times", is narrower than the recover run but not false. "The map has been emptied" and "stays empty" still rest on the code. The ways out were tried in none of these runs. Lines 772 to 774 hold only a numbering comment, so the source comment that is to name the ruling has to be added.

**My words**

OLD
```
Found by reading the code; met in no run.
```
NEW
```
Found by reading the code, and then met by tests in the app's window. In one run the test itself held the earlier loads open: both requests were refused, and the filter before stayed in force. In another, the filter was changed only once, right after a file was opened and while its map was still loading: both requests were refused there too. That build still asked for map tiles it no longer needed. The app no longer does this, but a change can still be refused while enough other loads run. Neither run looked at the map.
```

**Tried the same way**
- "met by tests": all three runs were tests. "In one run" and "In another" claim no total, so E2 does not make them untrue.
- "both requests": as clause 2. The held run: as clause 3.
- "changed only once": the suite presses Apply once before the wait that failed.
- "while its map was still loading": tiles had been planned, one was still being requested when the Apply came, and all four connections were in use during the exchange.
- "That build still asked": as clause 5.
- "The app no longer does this": at 764ee54a4 `clearAll` empties the queue before it cancels. True on main only once 535 has merged.
- "can still be refused": by reading, for ordinary use; E3 shows it at 764ee54a4 with held loads.
- "Neither run": the two just described; as clause 6.

**Limits.** I ran no app, test or build, and changed nothing.

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
