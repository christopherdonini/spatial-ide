# The advisor's draft ADV-2026-12-31-69, for the human's approval, not the human's words: what the session log may hold, first form

*Filed by the custodian as a record. It was never in force and is WITHDRAWN: the draft ADV-2026-12-31-70 stands in its place. One word of the file as received, the human's first name on its line 1, is masked here to `<user>`, the only change (the file as received: 2550 bytes, sha256 7a6c71d2c131df4f39e9e27bf72356565a31dfda6c7fdbfc84685729c00a5df7).*

Draft for `<user>`'s approval.

To the custodian, 2026-12-31.

1. **I decide what the app's session log may hold.** The app's own words, codes, numbers and handles. No text that the user typed, no value from a file, no name of a column and no path. One exception: the text of an error that the app did not expect.

2. **docs/09 gets this section,** after "Local listening sockets", word for word:

   ```
   ## The session log

   The app writes a log of each session into the user's own folder on this computer. The app sends it nowhere and deletes none of the earlier ones.

   **What it may hold.** The app's own words, codes, numbers and handles. It does not hold text that the user typed, a value from a file, the name of a column, or a path. One exception: the text of an error that the app did not expect is written as it came, so that a fault can be found.

   **Not yet kept.** On 2026-12-31 not every line of the log keeps this rule. Until each does, KNOWN-LIMITATIONS says what the log can hold. This paragraph is taken out when a gate has found that every line keeps the rule.

   **Secrets.** The line on credential leakage above is read so: the app removes from its logs the secrets that it holds as secrets, which today is its session token. A password or key that a user types into a filter or another open field is not recognised as a secret; it is typed text, and the rule above covers it.
   ```

   In "To be specified", `Audit-log retention` becomes `Audit-log and session-log retention`.

3. **I know that the Secrets paragraph narrows the line on credential leakage** as it reads today, which has no condition. I accept that: the app cannot recognise a password in a filter.

4. **The lines of a refused open, reopen and recover, and the three lines built like them,** write the code and those fields that hold only numbers or the app's own words. The screen keeps the whole message. I accept what a bug report loses by it: which file, column or value, and for some refusals the cause, unless the reporter gives them.

5. **Every other line of the log is brought to the rule** in pieces with their normal gates. When a gate has found that every line keeps it, the paragraph "Not yet kept" is taken out without a further word of mine.

6. The section goes in as a piece of its own, with the full form and both gates. Each gate tries every clause against the code and gives its three sentences on security posture. A clause that a gate finds untrue, or a change of posture beyond this message, comes back to me through the advisor.
