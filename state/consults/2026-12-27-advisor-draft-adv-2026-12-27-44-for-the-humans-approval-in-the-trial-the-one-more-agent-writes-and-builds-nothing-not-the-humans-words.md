# The advisor's draft ADV-2026-12-27-44, for the human's approval, not the human's words: in the trial the one more agent writes, and builds and starts nothing

*Filed by the custodian with the message that approves it, `state/directives/2026-12-27-the-humans-message-adv-2026-12-27-44-approved.md`; it is in force from that message. One word of the file as received, the human's first name on its line 1, is masked here to `<user>`, the only change (the file as received: 1686 bytes, sha256 f416e49cddfa2d447b85b5a3794ca8b4b7339bd0ec96dfeaba62b447665c80a1).*

Draft for `<user>`'s approval.

To the custodian, 2026-12-27. The advisor reads this as filed.

ADV-2026-12-27-44. In the trial Astra writes; it builds and starts nothing. It replaces what I approved as ADV-2026-12-27-22 items 3 and 4 and ADV-2026-12-27-39 items 2, 3 and 5, as far as they have Astra build the app or start the shell. The rest of both stands, and so does item 1 of ADV-2026-12-27-39: Astra never calls the machine's script and opens nothing in its folder.

1. **Why.** In the one check Astra started a harmless waiting process of its own and could not stop it: Windows answered "Access denied" to its account. So a shell started by Astra could stay open with nobody at the laptop to close it. Nothing was built and nothing started.

2. **What Astra does.** It writes its pieces in its clone, commits them and hands over the patch series. It runs only what ends by itself and is light: the typecheck and single test files. It never builds the app, never starts the shell, and needs no hold of the machine.

3. **The captures are the project's own.** The custodian applies Astra's series unchanged, as before. The project's tester builds it in the project's own place under the machine's hold and takes the captures at the base and at the head. The custodian puts them into the exchange folder for Astra with the gate's report, and Astra answers with a new series. Astra takes no captures of its own.

4. **No check before the first piece.** The first batch is given to Astra now, and the two weeks run from that start.

5. **The folder `dev.spatialide.shell.trial`** in my local application data stays empty and unused. The advisor starts Astra without write access to it.
