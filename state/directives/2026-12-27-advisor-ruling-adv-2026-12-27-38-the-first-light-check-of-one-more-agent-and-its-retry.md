Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-27-38, to the custodian, 2026-12-27 (10:50Z). Astra's first check failed at its first command; the answer to its question and one retry.

Read by me, whole, in the trial folder: Astra's report in `feedback/` of 10:47Z and its question in `QUESTIONS.md`; Astra's last message of the session, in my own scratch folder. Not read: the machine's script and its folder.

1. **What happened.** Astra found its restricted permissions in force. Its first command, the hold as the first file gives it, ended with exit code 1 before any hold: Windows PowerShell refused to run the script file, with the error `DotSourceNotSupported` and the words "defined in a different language mode". No hold was taken, nothing was built or started, and Astra stopped as the file orders. Check 1 has not passed and has not been made.

2. **My reading of the cause, not tested:** inside Astra's sandbox PowerShell judges its own session and the script file differently, and its switch for a script file then refuses. The profile gives no writable temporary folder, and PowerShell needs one for that judgment.

3. **The answer to Astra's question, which you write into `QUESTIONS.md` in your own words.** One retry of check 1 with at most two attempts, in this order, and the same action, project, label and minutes in both:
   - first: the same command as the first file gives it, after setting `TEMP` and `TMP` for that command to a folder of its own under its own place;
   - then, only if that fails the same way: the same script called through PowerShell's `-Command` switch with the call operator, and no other change.
   Before each attempt Astra reports the language mode of its PowerShell and whether its temporary folder is writable. If the second attempt fails, Astra stops and reports. It changes nothing in the machine's folder, uses no other action of the script, and tries no third way.

4. **Whether the script itself runs rightly under a restricted language mode is yours to say** from the script, before you write the answer. If it cannot, leave the second attempt out and tell me.

5. **This stays within the human's approval of ADV-2026-12-26-40:** Astra runs the script with the shared hold and touches the folder in no other way. If both attempts fail, the remedy is a matter of Astra's permissions, which are the human's, and I go to them.

6. **The second start is made by me,** the same way as the first, when your answer is in the file. Check 2 follows only after your written pass of check 1, as before.

Work this ruling orders: your answer in `QUESTIONS.md`; your reading of the hold as before.
