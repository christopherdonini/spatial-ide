# The human's message: ADV-2026-12-06-32, ADV-2026-12-06-14 and ADV-2026-12-06-11 approved; the Rust toolchain 1.100.0 stays installed; the results of labs 10 and 11 as leads for the advisor

*Filed by the custodian through a script from the message as it reached this session. It is not byte-copied from a user record or a queue record: that would mean opening the session's transcript, which ADV-2026-11-26-02 item 2 and the human's message at this session's start forbid, so it carries no receive time from one. It was received before 2026-12-06T08:57:48Z (date -u, taken after it was read). It was read for a personal matter before filing (ADV-2026-11-26-07), and none was found. Its text is the copy the custodian saved by the Write tool when it was read (2934 bytes, sha256 3e07ac285d1ac4e2edac447f40c8cc1b42dba733a205a40fa113bb607be54de8). The human pasted it whole as their own message. The three drafts it approves are filed at `state/consults/2026-12-06-advisor-draft-adv-2026-12-06-32-for-the-humans-approval-whether-the-sitting-folder-is-built-again-and-whether-a-part-is-held-again-not-the-humans-words.md` (in the same commit), `state/consults/2026-12-06-advisor-draft-adv-2026-12-06-14-for-the-humans-approval-on-all-the-strings-of-the-sitting-so-far-not-the-humans-words.md` and `state/consults/2026-12-06-advisor-draft-adv-2026-12-06-11-for-the-humans-approval-on-g3-the-export-of-a-new-local-folder-not-the-humans-words.md`. ADV-2026-12-06-32 is approved without the word keep. The words of string 15 in ADV-2026-12-06-14 item 2, its second bullet, are changed by the human's next message, filed at `state/directives/2026-12-06-the-humans-message-for-string-15-of-adv-2026-12-06-14-other-words.md`. The toolchain line answers the question of ADV-2026-12-06-26 item 1 and ADV-2026-12-06-30 item 7. The lab results are leads, as ADV-2026-12-06-01 item 1 has it: nothing of a lab folder is read by this project or copied into the repository; the custodian sent the lab text, as typed, to the advisor.*

---

approved ADV-2026-12-06-32
approved ADV-2026-12-06-14
approved ADV-2026-12-06-11

The Rust toolchain 1.100.0 stays installed.

My lab's results, as leads for the advisor. Nothing of a lab folder is copied into the repository.

Lab 10, the open of an online-only file. Report and raw events: D:\dev\labs\onedrive-hydration. One machine: Windows 10 Pro 22H2 build 19045.6466, OneDrive 26.213.1101.0009, personal account, Files On-Demand on. Files of 400 KB, 30 MB and 150 MB in a test folder of my OneDrive, deleted afterwards.
- Fact 5 of my consult: a read of the footer alone (5,080 bytes) left the whole 30 MB file local before it returned, 3 of 3; the same was seen at 150 MB. 43 B was not measured.
- Fact 6: each bring-back raised exactly one "modified" record on a watch with the product's three filters, 29 of 29 runs, although size, last-write time, creation time and file id did not change. The lab puts it to the allocated size going from 0 to full under the size filter. In 26 runs the record came before the read returned, in 3 runs 0.1 to 0.3 ms after. None came between 1 ms and 60 s after. Idle against syncing was not run as a pair.
- Facts 7 and 8: file brought back first, then the lab waited until the attributes showed it local, then armed, then read: no record in 3 of 3, during the read and for 60 s after. The read was pyarrow's, not the engine's.
- For option A this means: the silent order had one step more than "read, then arm". It waited for the online-only mark to go. Arming at the moment the read returns is not shown to be silent.
- Not measured: facts 4, 9 and 10. 36 runs were planned and 29 are in the table; the report explains one missing run, and the 150 MB rows of the two metadata reads are not there.

Lab 11, the corpus: 169 entries at D:\dev\labs\bad-files-corpus (REPORT.md, manifest.json, generator scripts). Readers were pyarrow 26.0.1 and DuckDB 2.0.1 only; what the product does with each file is not known.
- Covering boxes, DuckDB on 1,000 polygons: 100 boxes NULL gives 900 of 1,000 for a box that encloses everything; all boxes zero gives 0; boxes swapped (xmin > xmax) or shrunk inward by 40% give 1,000 of 1,000 for the enclosing box but 13 of 18 in a part of the extent. A test over the whole extent does not see the swapped and the shrunk class; a part of the extent does.
- Four more files that a reader opens with wrong values: two geo keys that disagree; duplicate keys inside the geo JSON; two columns both named name (DuckDB renames the second to name_1, pyarrow refuses); a data page with a wrong checksum, accepted by both readers by default.
- For limits: 256 MiB of key-value metadata, which DuckDB opens and pyarrow refuses; 2,148,000,000 rows in a 99 MB file; a 188 KB file that unpacks to 4 GB; a 100 GB sparse file; bad geometry bytes in the last row of 100,000, which DuckDB refuses and pyarrow reads. The large ones are generator-only; the lab keeps the scripts.
