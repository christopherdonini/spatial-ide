*Filed by the custodian from the advisor's file ADV-2027-01-01-39 (1389 bytes, sha256 40330d8d136ee8375f972615910b9044306d7f4c0c27b6564e5bcd1cf7018d45). One word of its first line, a first name, is masked as <user>. It waits for the human's word: nothing of it is in force.*

Draft for <user>'s approval.

To the custodian, 2027-01-01.

1. The piece "a save over a changed file leaves the time stamp out" has stopped again: the architect's review of the build ended BLOCK, the fifth without a pass in all. The reviewer's review of the same build passed. Neither finds a fault in the code, and both find my approved texts, the amendment of ADR-036 and the note in docs/09, word for word and true.

2. What blocks is wording alone. The protocol document says in two places that the time stamp is left out after an open whose check named a difference. That holds for `open_project` only. `recover_session`, where the kernel opens the data itself, gives such a check too, sets no mark, and the save writes the time. Limitation 132 already says that case rightly.

3. It may go on once more. In both places "After an open whose `check` named" becomes "After an `open_project` whose `check` named", and row AS1 of the walkthrough is corrected, in one commit of words. No line of code changes. The architect reads the changed lines once and gives a verdict.

4. The advisor rules what is left: the words of the walkthrough row, the limitation for the button that can be out of sight, and which of the runs that the plan asked for are still made.

5. If a gate ends without a pass on this piece again, it stops and comes back to me.

6. The stop rule itself stays as it is.
