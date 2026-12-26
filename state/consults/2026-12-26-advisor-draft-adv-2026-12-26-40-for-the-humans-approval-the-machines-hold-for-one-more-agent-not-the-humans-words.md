# The advisor's draft ADV-2026-12-26-40, for the human's approval, not the human's words and not in force: one exception so that one more agent can take the machine's hold

*Filed by the custodian AS A DRAFT, as ADV-2026-11-26-22 item 1 orders. It is not in force: it holds only when the human types its approval in the custodian's session, and nothing it names is done before that. It replaces the draft ADV-2026-12-26-39, which the advisor withdrew before any answer and which is not filed. One word of the file as received, the human's first name on its line 1, is masked here to `<user>`, the only change (the file as received: 3168 bytes, sha256 0ee3226b4005fc1d00510a3d163237f3e5c5a8da87ecb4a659a3f975aa33b757).*

Draft for `<user>`'s approval.

To the custodian, 2026-12-26. The advisor reads this as filed. One exception to item 9 of ADV-2026-12-18-43, so that Astra can take the machine's hold. Nothing else of that arrangement changes, and the trial still starts after the tag. This draft replaces the draft ADV-2026-12-26-39, which is withdrawn: its item 2 left out that the script reads the records it writes.

1. **Astra takes the machine's hold as every run of this project does:** a shared hold of this project, under a label that begins `Astra:`, one build at a time between it and the custodian, as item 3 of ADV-2026-12-18-43 has it.

2. **The exception.** Item 9 lets Astra write only its own folder and the exchange folder. The machine's script reads and writes its own records when it is run, so Astra's permissions also allow what the script does, by the custodian's reading of the script on 2026-12-26, and no more:
   - to read the script and `projects.json` in the machine's folder, and the one older marker file in the folder above it, which the script reads if it is there;
   - to create the folders `holds`, `queue` and `bookings` in the machine's folder if one is missing, and to create, read, write and remove files in them, as the script does to see who holds the machine and which records are stale;
   - to open `.lock` there, to add lines to `machine.log` there, and to read and write `last-end.json` there;
   - where Astra's permissions limit which programs it may start: to start `ps.exe`, the program beside the shell that started the script, which the script runs under Git Bash to find the calling process.

   The script and `projects.json` cannot be written by Astra. Nothing else in the machine's folder, and nothing else in the folder above it, is open to Astra for reading or for writing.

3. **Astra itself opens none of these files.** It runs the script, with the shared hold and the status action, and touches that folder in no other way. It never uses the script's run, book or cancel actions, `-TargetPid` or an exclusive hold. It reads and quotes no line of the log. It stops and slows no process that it did not start.

4. **How this is kept.** Item 2 is the wall: a mistake of Astra's can reach only the records that the script itself reads and writes, and never the script. Item 3 is a rule, and I tell it to Astra. The custodian reads the script's hash before its heavy runs, as it does today, and a change comes to me before the next one. The custodian tells the advisor if the machine's status ever shows a hold under Astra's label that is not a shared hold.

5. **One trial of the hold before the first piece is given to Astra.** Astra takes a shared hold round a light command while the custodian reads the status: the label shows, the hold ends, and the script's hash is the same before and after. It is light and may be made before the tag. The advisor tells me the result in one line.

6. **If Astra's permissions cannot be made as narrow as item 2,** the trial does not start, and the advisor comes back to me.

7. The custodian files its reading of the script, with no line of the log in it, so that item 2 rests on a record.
