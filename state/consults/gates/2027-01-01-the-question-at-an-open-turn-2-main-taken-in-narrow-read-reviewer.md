VERDICT: PASS WITH NOTES - pull request 555 at e507fd10c, words and main taken in, narrow read, reviewer: the five pairs as given yes; each clause true yes, one with a limit; merge as git gives it but for the named places yes; anything untrue by main no; a change lost unasked by main no; blocking findings 0, of them wording alone 0; posture (a) changes nothing (b) changes nothing (c) changes nothing

Read: `cut/the-question-at-an-open-turn-2 @ e507fd10c5a857ef9025893a526c61b6b2949627`, parents beb023eb8 and bc1e8fcf1. Order checked: 5923 bytes, hash as given.

**1. The words.** By script: the five pairs, taken from the two reports and put into the three files at bb509440b, give the files of beb023eb8 byte for byte. No other file is in that commit.

The limitation's clause ("while the new data is being opened"): **true**, in all four cases.
- No question came: a change made after the place is taken is not asked about and is lost.
- A question stands: the change is read again and asked about, so the clause rightly leaves it out.
- A picker stands: the view is read only after the picker, so the change is asked about.
- The open is sent: not asked about, as the clause says.

The comment of `confirmOpen`:
- A standing question is answered no, its open dropped with no note, and the new one asks: **true**. The older promise gets `false`, the block is cleared, and S6 is set only where the place blocks. The newcomer asks only if it has something to ask, as the sentence goes on to say.
- A save that resolves, or a session that ends, leaves the question standing: **true**. Only `confirmOpen`, `dropOpen` and `answerOpenAsk` end a standing question; the save's reply and `endSession` touch neither it nor its block.
- A reply not yet rendered is not seen and is lost: **true with a limit**. `workspaceRef` is written at a render. The change is not lost if an export's question follows, because the view is then read again, nor if the open is refused. The comment errs towards caution, so I ask for no change. By reading, not provoked.

The header of `PanelQuestion.tsx`: **true**. The two kinds are different components, so the pressed button is gone when the follower is placed. The focus then lies on the page body, and Escape gives it to the map.

**2. The merge.** I joined the two files that both sides changed with `git merge-file`, and compared every other file with the parent that changed it.
- Every file but KNOWN-LIMITATIONS.md is what git gives, the suites' README among them.
- KNOWN-LIMITATIONS.md has two conflicts: the comment of item 113, and the new items at the end. Outside them the head is git's text, except that the two references (items 76 and 113) now say 136.
- Main's item 135 is main's byte for byte. This piece's item is that of beb023eb8 with the number 136.
- The comment of item 113 is main's line whole plus this piece's sentence on S8, and nothing else.
- No line at column 0 is owed before 136. It follows 135 in the same list and counts on by itself, as 128, 129 and 130 do after 127.

**3. What main brought.** Nothing of this piece becomes untrue, nor the other way round.
- The repeated request of pull request 554 (`askRefusedLookAgain`) writes the status line and can end the not-applied mark. It writes no card, no style and no base.
- **The place:** the request is no open and neither takes nor frees it. It can run while a question stands and answers nothing.
- **`confirmOpen`:** a filter change refused twice is never committed, so the view still equals what it was and no question comes for it. A change still being checked is not asked about, as before and as item 136 says.
- **The base:** a reopened project whose first look is refused keeps its filter in view and base alike, so an untouched project is still not asked. After a start's Recover the base stays empty, and the app asks.
- **Items 126, 113 and 136:** each holds beside the others. Item 126's earlier filter, still named as applied, is the one the base comparison sees.
- So I found no change that can now be lost unasked, and no question for no change, that was not so at bb509440b.

**4. The runs.** They still stand.
- Since bcc429ce3 this piece's product code changed in comments alone. Main changed the map session, the status line, one comment of the tile manager, and the kernel's command-line printing. No step of the own suite rests on those lines.
- Main's suite `failed-connection.mjs` opens one file in each run, so it cannot meet the question. `failed-first-look.mjs`, in no log of the runs I saw, clears its filter before it opens again, so it does not meet it either.
- I run no suite again and ask for none. The whole unit run at this head must come from CI.
- My own at this head: `tsc --noEmit` exit 0; eleven test files, 180 tests, all passed. Among them are the question, the place, the panel's block, the recover, reopen and view-shown tests of the app, the refused look and the status line.

**5. The bounds.** Against bc1e8fcf1: 1,713 added and 133 removed, 1,846 of 1,850, in 37 of 37 files. No line of `styles.css`, `look.css`, kernel, engine, `protocol/` or `docs/`.

**6. Posture.**
(a) docs/09: changes nothing. The two commits add no boundary, file or secret.
(b) How the data plane admits a consumer (ADR-019, ADR-020): changes nothing. The piece issues no ticket and alters no limit; the repeated request is main's and goes the same way as any first look.
(c) What the page may call: changes nothing. No command and no capability is added.

**7. What I rest on and do not know.**
- ci.txt was not there when I ended, so I rest on no check at this head.
- I rest on the two gate reports and on the run reports for the app.
- Not established: the joined code in the app's window, and the unrendered reply of answer 1.
- My build gate's findings placed elsewhere by ruling-58.md: N1 and the part of N3 on the empty base go to "a Discard asks first", the rest of N3 to the re-link node, D2 and N2 to Amendment 6, N4 to the next light batch.
- My folder holds about 3.5 MB, over the log bound of 1 MB. Nearly all of it is working copies of KNOWN-LIMITATIONS.md for the merge comparison, not logs.

**Findings**

**W1, Documentation, does not block.** The source comment of item 136 says its words are S10 of the form, ruled in ADV-2026-12-30-40. Its first clause is now the pair D1, ruled afterwards, and the form's S10 still has the old words. The commit rightly held only the five pairs. Change: Amendment 6 names S10's first clause, old and new, with the ruling of ruling-58.md, item 1. No line of this branch need change.

No Correctness, Evidence or Architecture finding. Status empty at the end, HEAD unchanged, nothing of mine running.

REPORT PATH: state/consults/gates/2027-01-01-the-question-at-an-open-turn-2-main-taken-in-narrow-read-reviewer.md

No call was refused.

---

*Filed by the custodian as the reviewer gave it, unchanged.*
