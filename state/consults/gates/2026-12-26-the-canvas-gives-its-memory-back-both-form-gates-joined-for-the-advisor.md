THE CANVAS GIVES ITS MEMORY BACK: both form gates joined, with item 116

REPORT PATH: state/consults/gates/2026-12-26-the-canvas-gives-its-memory-back-both-form-gates-joined-for-the-advisor.md

Both gates end PASS WITH NOTES. By both: the call stands in the right place and in the right order; no living map is harmed; no redesign, no note at an ADR; the count of living contexts is the proof that item 6 of ADV-2026-12-26-19 asks for; posture (a), (b) and (c) change nothing. Every outcome in both reports is a prediction by reading, but for what the two runs of record show. Nothing was built or run.

The reports: `state/consults/gates/2026-12-26-the-canvas-gives-its-memory-back-form-gate-reviewer.md` (two points block, both words, in four of its 16 pairs) and `state/consults/gates/2026-12-26-the-canvas-gives-its-memory-back-form-gate-architect.md` (five blocking of 14 pairs). The form with the pairs of both taken in: `state/drafts/2026-12-26-the-canvas-gives-its-memory-back-form-joined-after-both-form-gates.md` (26416 bytes, sha256 4c54dbdbf547aa1648e29e8c2ada842ad909f44cf6a1add9094e561f2ef62fed). Two blanks stand in it: the base, and the number of your ruling.

## 1. How the pairs on the form were joined

A script checked all 28 (14 of each gate): each old text stands once in the draft. Fourteen places are named by one gate alone and take that gate's text. Seven are named by both, and one text was made of each:
- **C1:** the architect's sentence, which waits for the browser's collection, with the reviewer's two excepted cases of section 2.3 in place of the architect's one.
- **Why the condition holds** (section 2.1): the architect's text. From the reviewer: where react-dom 18.3.1 removes the element and where it runs the cleanup, and that a `useLayoutEffect` would run before the removal.
- **The table of cases:** the reviewer's rows for a refused or cancelled open and for the window's reload. The row for a lost graphics context joins both texts and says that no test and no run shows it.
- **The driver:** the architect's numbered list, "these changes and no other". From the reviewer: the count of features after each open, and the page's errors.
- **Row A3:** the architect's, with the reviewer's way to make the window larger. Both ask for one more forced collection before the listeners are counted.
- **Between two opens:** the reviewer's hook `residentCounts` must answer more than 0 features, and the architect's quiet wait must have ended. The architect asked for the status line instead. I took the hook because it is a count, and a measure build registers it.
- **The place:** the architect's text of item 2 of ADV-2026-12-26-21, with its line for the main-in of later pieces, and the reviewer's clause on a piece that moves the mount effect.

Three changes are mine, each so that the form agrees with itself: the list of what the comment in the code says now names the `useEffect` and case 3, which sections 2.1, 2.3 and 8 ask of it; the list of what the runs cannot show now names a `finalize` that throws; and one line under the base names both gates and has the blank for your ruling.

## 2. For your ruling on the form

1. **The joined form** as it stands.
2. **Case 3 stays, named and not repaired:** a canvas that goes before its device has come. Both gates say yes. The architect adds that no node is needed.
3. **The test imports `@luma.gl/core`,** which the lockfile installs and `package.json` does not name. The reviewer says yes: naming it would be a change of a dependency, which your ruling bars. The architect does not object.
4. **The driver stays outside the repository.** The reviewer says yes, if the tester's report prints its whole difference as well as both hashes. The joined text says that both build gates read the difference; I put the printing into the tester's brief.
5. **A later version of the map library.** A `Deck` that no longer hands over its device would bring the fault back with green unit tests. What guards against it is the comment in the code, which orders the run again after any change of version. The architect proposes nothing more, and neither do I.

After your word the form is committed with its node's gate line. The base is filled after the piece on a Cancel and a move has merged; no code before that.

## 3. For your ruling: item 116 of the release branch

The human has approved that v0.2 says it (ADV-2026-12-26-20). The reviewer signs each clause of the text below against the branch at bad0096c2 and the two reports. Two clauses of the draft were not borne and are replaced here: the even steps are said of the release settings alone, and the two runs on them can no longer be read as twelve opens in one window. The reviewer also adds Open project to what was not tried, and "the web view's processes" where the comment named none. The text has 2688 bytes, sha256 db20a2ce0a18bb715b19d64a5cb4c27d76a86794ea5a29bf8e1eac7f390510ab.

```
<!-- A line at column 0, so that item 116 starts its own list and renders as 116 (as for item 42, PR #215 gate 1, D-2). -->
116. **Each time a file is opened in a window that already shows one, the app holds more memory than before.**
    To meet this, open a file and then, without closing the app, open a file again in the same window. The map of the earlier file goes from the screen, but the part of the app that draws its window keeps much of the memory that map used. In the test runs, of up to eight opens in one window, every further open added more: on a build made with the release settings about as much as the one before, on a development build in less even steps. Nothing on the screen tells of it. Closing the app and starting it again frees the memory. This was seen on 2026-12-26 on Windows, with the same file each time: opened eight times on the development build, and, on the build made with the release settings, which had the app's test hooks left in, eight times in one run of the app and four times in another. In those runs a test hook opened the file, not the file dialog. By reading the code, the same happens when the next file is a different one, when a file is chosen in the dialog, and when a project is opened with Open project. Not tried: the build that the installer puts on a computer, a different file, the file dialog, Open project, and what happens when the computer runs short of memory.
    <!-- The advisor's wording under the human's delegation of 2026-11-13, not the human's words, ruled in ADV-2026-12-26-19 (item 5) on the architect's draft (state/consults/2026-12-26-the-canvas-gives-its-memory-back-the-form-and-item-116-architect-draft.md, on main) with the reviewer's change of words. By run, on builds of release/v0.2 at 18036c1e: the growth of the web view's two processes, its steps (even on the release settings, less even on the development build), the unchanged status line, and the low memory of a new start (state/consults/2026-12-26-the-memory-from-open-to-open-a-release-build-and-what-the-page-keeps-tester-report.md, and for the development build state/consults/2026-12-26-the-memory-of-the-app-from-open-to-open-tester-report.md, both on main). By reading alone: that a different file, the file dialog and Open project take the same path (WorkingCanvas is keyed on the dataset handle in App.tsx, and each open mints a new one). The holder is the map library's listener on the page's pixel ratio, one for each canvas. In the runs in which the window was reloaded before each open, the web view's processes did not grow from open to open; the app's own process is item 100's subject. No number of bytes is given, on purpose. -->
```

One clause was not borne when the reviewer read, only because the architect's draft was not yet on main. It is there since ledger 1226m. By the reviewer, no sentence of another item, of QUICKSTART.md or of the walkthrough on the branch reads untrue beside this one.

It goes onto the branch in the words piece, with item 115 and the sentence for item 100. The number of the ruling in its comment is that of ADV-2026-12-26-19; if you fence the text under a new number, name the one the comment should carry.

---

**The custodian's paper for the advisor's ruling.**

---

**The custodian's paper for the advisor's ruling.**
