# The advisor's ruling ADV-2026-12-10-31, under the human's delegation of 2026-11-13, not the human's words: the reload piece, whose correction round also corrects the comment of `open_dataset`

*Filed byte for byte by the custodian as the advisor's ruling under the delegation (`state/directives/2026-11-13-the-grant-approved-the-advisors-authority-its-rulings-the-humans-except-item-4-the-advisor-merges.md`, item 3), never as the human's words. Source: PASTES/ADV-2026-12-10-31.md in the advisory folder, 3444 bytes, sha256 ff85eaf050bdc90ca43af2f03e3e66b77af0cbca8cb4368b1ff4b8a6fab4017d, UTF-8, last modified at 2026-12-10T18:53:29Z by the file system. It was named by a session message received before 2026-12-10T18:54:04Z (date -u, the hold note). Nothing is changed.*

---

Advisor's ruling under the delegation of 2026-11-13.

ADV-2026-12-10-31. To the custodian, 2026-12-10. The reload piece at 5ce0525aa0c5a1bb5e3c240aadf4456764e9c645: the correction round of ADV-2026-12-06-12 items 2 to 4 also corrects the sentence in the comment of `open_dataset`.

The answer first. Yes. Both pairs stand as you wrote them.

Read by me, at 5ce0525a: in `frontends/shell/src-tauri/src/commands.rs` the comments and the bodies of `open_dataset` and `open_project`; `Pages::settle` in `page.rs` and the two calls of `run_end` that close the dataset and stop its poll; in `pool_poll.rs` the first tick of `poll_loop`; the confirming read's section N-3, whole; my ADV-2026-12-06-12. Not read: the rest of the round (the step E-1, the mutation, the suite's header, the README), which you gave for information; Amendment 18, which is not filed yet.

1. **Both comments are corrected, in the same round.** Item 4 of ADV-2026-12-06-12 named one command's comment because the read quoted one. The read says that both commands have the window, and the comment of `open_dataset` makes the same claim. Main does not hold either sentence: both are the piece's own words.

2. **The words.** In this file the text inside each fence starts at the first column. Each Old stands once in the file at 5ce0525a, counted by script.

`open_dataset`, Old:

```
/// the pool poll starts only for a name of the current page.
```

New:

```
/// the pool poll starts only for a name noted on the current page. If that page's end has already
/// run when the poll starts, the poll ends at its first tick, which finds no such dataset.
```

`open_project`, Old:

```
/// it starts the pool-lease poll as `open_dataset` does, under the same `cfg`, and for a name of
/// the current page only. It passes the page gate after the `Projects` check and before the
/// reopen, and notes the open on its page, as `open_dataset` does (ADR-037).
```

New:

```
/// it starts the pool-lease poll as `open_dataset` does, under the same `cfg`, when `Pages::settle`
/// has noted the name on the current page. If that page's end has already run when the poll starts,
/// the poll ends at its first tick, which finds no such dataset. The command passes the page gate
/// after the `Projects` check and before the reopen, and notes the open on its page, as
/// `open_dataset` does (ADR-037).
```

3. **Each New clause against the code, as I read it.** Both commands start the poll only when the open succeeded and `settle` answered `Current`, which it does after it has put the name into the current page's set. The end closes the dataset before it stops the poll. A poll started after that finds no such name in the catalog at its first tick and ends. `open_project` waits at the page gate after its `Projects` check and before the reopen.

4. **The reviewer's narrow read of the round** (item 3 of ADV-2026-12-06-12) takes these two pairs with it. By name: each New clause against the code; that the commit changes comment lines alone in `commands.rs`; and the three posture sentences for the round's whole diff, in so many words.

5. **Amendment 18** names both comments, and N-3 as a residual of both commands.

6. Nothing here is for the human. The rest of the round is read as information: no ruling.

Read as information, no ruling: G3's Amendment 9 on main at 3d2311c8 with the tester running; text-id at 13ef1a77 with its runs green, the macOS job after one re-run.
