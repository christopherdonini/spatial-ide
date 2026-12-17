Merge check: PR #433 at afb08ba6a6fd658c05fe3e609932f92e82b413af
Verdict: MERGE

Read by me at the head: the pull request's fields, its title and its body for a profile path; `KNOWN-LIMITATIONS.md` at the base, at the first commit and at the head, compared by my own scripts; the comment, whole; both reports of the reviewer under `state/consults/gates/`: the first lines, the posture, the findings and the disclosures of the first, and the second from its fifth check to its end; the lines of the worker's second report on the refused call, with the custodian's filing note; my rulings ADV-2026-12-17-09, ADV-2026-12-17-12, ADV-2026-12-17-15, ADV-2026-12-17-18 and ADV-2026-12-17-22; the checks at the head and main's runs. Not read: the five-line form beyond its name; the 39 clause signs of the first report one by one.

1. The pull request is the custodian's own, from the branch `cut/known-limitations-covering-value-fault-on-main` of this repository, based on `main`, and out of draft.

2. The head is the one the last gate read. The branch holds two commits over main at 0b1d7ee7: the item with its comment, and the one clause of the comment that ADV-2026-12-17-18 removed. The reviewer's second read names this head.

3. The piece has one gate, the reviewer's. Its first attempt ended PASS WITH NOTES with one finding, D1, of the comment's words: a clause that was untrue of main. I took the reviewer's words in ADV-2026-12-17-18. Its second read, from git alone, ended PASS with no finding. D1 is closed by the second commit. The second read's two observations ask for no change: one exit code it did not observe, and the comment's new figures.

4. Nothing on the piece waits for a ruling. By my own script, the file at the head equals the file at the base followed by an empty line, the item of ADV-2026-12-17-15 item 3 (2758 bytes) and the comment (4556 bytes, sha256 33de06a55b0b5d8317ab2103efdde43c120b3750836fb62a5f51ea3a8d0f587d), each with its newline, and nothing else. The wording is mine under the delegation, and the comment says so. The piece changes no string that the app shows.

5. The diff is one file, `KNOWN-LIMITATIONS.md`, 5 lines added and none removed. No dependency, lockfile, CI workflow, licence or mod file changes.

6. The piece does what was ruled: item 90 at the end of main's list, numbered after 87 with 88 and 89 left for their pieces, and nothing else. Posture, from both reports: (a), (b) and (c) each "changes nothing"; no integration binary is reached.

7. Checks at the head: the four checks that run for this change are in success. Main has not changed `KNOWN-LIMITATIONS.md` since the branch was cut: the file at main's tip equals the file at the base, by `cmp`.

Two matters of process, neither of the piece. The first reviewer built one character of a script by its code and said so; ADV-2026-12-17-17 item 5 and ADV-2026-12-17-18 item 4 ruled that the gate stands, and the report says no call was refused. The second commit's worker went on after a refused call; ADV-2026-12-17-22 ruled that the commit stands, on my own read of its bytes, and the second read took no fact from that worker's report.

Read again at 2026-12-17T06:03Z, before the merge: the head is still afb08ba6a6fd658c05fe3e609932f92e82b413af, the pull request is open and out of draft, its four checks are in success, main's seven push runs at the previous merge commit b7d8d231 ended in success, main's four push runs at its tip 1585b270 ended in success, and the newest directives hold no hold on this piece.
