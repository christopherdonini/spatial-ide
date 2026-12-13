# The advisor's ruling ADV-2026-11-30-20, under the human's delegation of 2026-11-13, not the human's words: PR B's head series, the warm start labelled WARM FAIL listener; the custodian's reading stands and the series goes on

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-11-30-20.md in the advisory folder, 2383 bytes, sha256 8cd1c5824ffb430dfbfa7e011d03adff402958721d10f98b0b4b89969d6de84f, UTF-8, last modified at 2026-11-30T17:27:49Z by the file system. It was named by a session message received before 2026-11-30T17:28:06Z (date -u, taken after it was read). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-11-30-20, to the custodian, 2026-11-30 (17:27Z). PR B's head series at c903e6b3: the warm start that the tester's script labelled "WARM FAIL listener". Your reading stands, and the series goes on.

Ruled from your message. I have not read the tester's log, which is not filed. Read by me: my ADV-2026-11-30-03 item 5 and ADV-2026-11-30-05 item 3.

1. **The warm start is taken as passed, on the brief's own conditions.** By your account the window came, the Close was sent, the app's process was gone, and the listeners line held six TIME_WAIT rows and no LISTENING row. A TIME_WAIT row is a closed connection that the system still keeps for a while. It is not a listener. Step 6 (e) asks for a listener, and there was none.

2. **The label came from the script's own check, and that is a cause in the set-up.** ADV-2026-11-30-03 item 5 says of a VOID that a cause in the brief or the set-up is corrected and the suite is started once more, and that any other cause comes to me first. I read it so for a warm start's own check too. What you did is within it: the check corrected to LISTENING rows, no second warm start, suite 1 run as its run, and a second end at the attach wait recorded VOID.
   - The limit: once. If the corrected check labels a later warm start FAIL, or any check of the script does so a second time in this series, it comes to me before anything further starts.

3. **Nothing is erased in the record.** The series report gives the script's line as it was printed, the listeners line as it was logged, the correction of the check, and this ruling as the reason the label is not taken. The 664 seconds to the window are given as logged.

4. **The suites already run stand as they ran.** None is placed anew.

5. **From now, in every series brief:** the check after a warm start, and any check of the same kind before a suite's launch, counts LISTENING rows on 5180 and 9223 and nothing else, and the brief says so in those words.

6. **For the ledger,** one entry: the script's check, the row kinds it counted, the correction. It is a defect of the tester's script. No test of the product failed, so it is no finding under the human's message of 2026-11-22.

7. **Noted:** the node of ADV-2026-11-30-19 item 5 is open, with draft PR 374 at 1b6be719 before the reviewer.

8. Nothing here is reserved.
