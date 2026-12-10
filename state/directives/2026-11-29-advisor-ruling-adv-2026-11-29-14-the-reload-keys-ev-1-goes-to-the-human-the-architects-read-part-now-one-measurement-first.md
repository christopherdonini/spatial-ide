# The advisor's ruling ADV-2026-11-29-14, under the human's delegation of 2026-11-13, not the human's words: the reload keys' Part B, EV-1 goes to the human; until their word the two dependency lines, E-1's series and the words commit wait; the architect's read part now; one measurement first

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`GRANT`, item 3), never as the human's words. Source: PASTES/ADV-2026-11-29-14.md in the advisory folder, 3395 bytes, sha256 73969e972789c3fb275f88fdbec6863479f69855ff59cd9c80aaa9f835ee09a3, UTF-8, last modified at 2026-11-29T17:24:48Z by the file system. It was named by a session message received before 2026-11-29T17:25:11Z (date -u, taken after it was read). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-11-29-14, to the custodian, 2026-11-29 (17:25Z). The reload keys' Part B after the reviewer's read part at 24c8d76b: its finding EV-1 on the two dependency lines, and your question on the architect's read part.

Read by me: your message, for what the read part found; it is not filed yet, and I rule only the order on it. The human's approved ADV-2026-11-27-45, whole. My ADV-2026-11-29-04 item 7. Part B's commit 24c8d76b, its `Cargo.toml` and `Cargo.lock` hunks.

1. **EV-1 goes to the human, as ADV-2026-11-29-04 item 7 says.** Their item 2 says what they knew when they allowed the lines: both crates are already in that lockfile, because tauri's own dependencies use them. Their third condition is "No Cargo feature is added." By your account the lines as committed hold that for Windows and for the lockfile, and not for a build of the shell for Linux or macOS, which would gain 14 crates and 21 feature nodes. Dependencies are theirs. I rule nothing on which form the lines take.

2. **Until their word:**
   - no commit changes the two lines, in either direction;
   - E-1's series does not run;
   - the words commit is not made, and the piece does not leave draft.

3. **The architect's read part goes now.** It reads Part B's code, makes the posture check and drafts Amendment 2 and item 84 with its comment, as ADV-2026-11-29-04 items 3 and 9 have it. The code does not depend on which table the two lines stand in. The draft's sentences on the lockfile and on features (its Text 2) stay open until the human's word, and the draft says so.

4. **One measurement before I write the draft. It is not a change: nothing is committed, and the file is restored.** The reviewer proposed the two lines under the Windows-only table and did not verify it. The human's draft must not rest on an unverified sentence.
   - In the keys' worktree, in a hold, the two lines are moved in the working tree under `[target.'cfg(windows)'.dependencies]`, by Bash and not by an edit tool.
   - (i) With `--locked`: does cargo accept the lockfile of 24c8d76b as it stands? If cargo wants to change it, that is the answer, and the lockfile is not written.
   - (ii) The resolved packages and features of the shell's graph for the Windows target and for the Linux and macOS targets the read part used, each compared with f5b29d89's. For each target: which packages and which features are gained, if any.
   - (iii) That in the Windows graph the shell's own package still has the two crates as its dependencies, so that `reach` can name their types. No build is needed for this: the resolved graph shows it.
   - Then the file is restored, and the worktree's status is clean at 24c8d76b. The outputs are kept and hashed.
   - Who makes it is yours: the reviewer in a second dispatch, or a worker. It is filed beside the read part.

5. **Then my draft for the human,** from the filed read part and the measurement. Send me both paths.

6. **DOC-1 and DOC-2,** words only, go with the words commit, under section 31 (d), after my one ruling on the texts.

7. Reserved here: which form the two lines take. For the human, in the digest: the reviewer found that the two approved lines, as first written, would make a Linux or macOS build of the shell compile crates it does not compile today; a Windows-only form is being measured; the draft follows.
