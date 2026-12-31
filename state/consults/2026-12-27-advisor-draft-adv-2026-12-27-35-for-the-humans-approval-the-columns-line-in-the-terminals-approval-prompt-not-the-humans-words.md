# The advisor's draft ADV-2026-12-27-35, for the human's approval, not the human's words: the columns line in the terminal's approval prompt

*Filed by the custodian with the message that approves it, `state/directives/2026-12-27-the-humans-message-adv-2026-12-27-35-approved.md`; it is in force from that message. One word of the file as received, the human's first name on its line 1, is masked here to `<user>`, the only change (the file as received: 1821 bytes, sha256 7a79855a4465a704e52023951c21c22ccf5b8ecc29ccc46f853a96c49e11512f).*

Draft for `<user>`'s approval.

To the custodian, 2026-12-27.

ADV-2026-12-27-35. The columns line in the terminal's approval prompt: the piece of my directive of 2026-11-12, third message, item 4 (a), option (E).

1. **Yes to the piece.** The approval prompt of `publish-bundle` shows the same line as the app's export summary, and the line is made in one place. My two sentences stay byte for byte.

2. **Yes to the replacement.** In that line, in the app and at the terminal, 79 characters of a column's name are each shown as the replacement character U+FFFD: the control characters (escape, carriage return and line feed among them), the marks that set the direction of text, and the line and paragraph separators. Every other character of a name is written as it is. For these 79 this changes the rule that the line writes a name as it is.

3. **What I accept with it.** Two names that differ only in those characters look the same in the line; the bundle keeps the real names. A name can still mislead: by a sign that looks like a comma, by characters that draw nothing, by right-to-left letters, by words that imitate a row of the prompt, and by a long name that wraps. The form lists these.

4. **Security posture.** The architect finds one change, and I accept it: "The text a person reads before approving a publish at the command line now holds the names of the file's columns, which are untrusted text, with hidden characters replaced; who may publish, what must be typed and what is logged stay the same." The reviewer reads the same facts as no change to what docs/09 requires. Both say that nothing changes in how the data plane admits a consumer, or in what the page may call.

5. The gates of the build give their posture sentences again. If either finds more than item 4 says, the piece comes back to me.
